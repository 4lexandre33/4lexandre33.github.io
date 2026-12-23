/**
 * Motor narrativo — v4.31 · P04-B: recuperação associativa híbrida (léxica, semântica, estrutural e causal).
 *
 * Quatro canais pontuam e um quinto nunca depende de nota:
 *  - léxico: BM25 da memória sobre as palavras da consulta (o que já existia);
 *  - expansão: as mesmas palavras mais sinônimos, hipônimos e hiperônimos do OpenWordNet-PT (relacoes.txt), com
 *    profundidade e orçamento limitados; o peso cai a cada passo (sinônimo 0,8 · hipônimo 0,7 · hiperônimo 0,5);
 *  - estrutura: consulta por entidade, predicado (tipo do evento) e papel temático ("quem deu o quê a quem") direto no
 *    núcleo — acha o evento sem nenhuma palavra em comum;
 *  - causal: a partir dos eventos já achados, a ativação se espalha pelas arestas de "por quê" do grafo causal, caindo
 *    pela metade a cada passo, até `passos`;
 *  - obrigatórios: promessas, prazos e segredos abertos (núcleo), episódios pendentes e intenções abertas (memória) —
 *    entram sempre, à parte do ranking, mesmo com nota zero.
 * A fusão normaliza cada canal pelo seu máximo e soma com pesos; `calibrarPesos` escolhe os pesos por MRR em consultas
 * rotuladas. Episódio e evento são o mesmo item quando o episódio aponta o evento (campo `evento`).
 */
import { relacoesDe, relacoesCarregadas } from './lexico-grande.js';

export const PESOS_HIBRIDOS = { lexico: 1, expansao: 0.6, estrutura: 1, causal: 0.4 };
const SO_SIM = { sim: 1, imp: 0, emo: 0, ctx: 0, rec: 0, pend: 0 };
const palavras = (t) => (String(t || '').toLowerCase().match(/[\p{L}]{3,}/gu) || []);

/** Expansão semântica com profundidade e orçamento: termo → peso (o próprio termo vale 1). */
export function expandir(texto, { relacoes = relacoesCarregadas() ? relacoesDe : null, profundidade = 2, orcamento = 40, desambiguar: desamb = null } = {}) {
  const pesos = new Map(); for (const w of palavras(texto)) pesos.set(w, 1);
  if (!relacoes) return pesos;
  /* v5.32 · KB-C-01: com `desambiguar` (kb-conceitos.desambiguar), a palavra polissêmica da consulta só se expande pelo
     sentido mais geral que as outras palavras da consulta apoiam ("vela" com "pavio" não puxa "pano") */
  if (desamb) { const ws = [...pesos.keys()]; const rel0 = relacoes; const escolha = new Map(); for (const w of ws) { const r = rel0(w); if ((r?.G || []).length > 1) { const d = desamb(w, ws.filter((x) => x !== w)); if (d && d.ordem[0].pontos > 0) escolha.set(w, d.sentido); } } if (escolha.size) relacoes = (w) => { const r = rel0(w); const k = String(w).toLowerCase(); return r && escolha.has(k) ? { ...r, G: [escolha.get(k)] } : r; }; }
  let fronteira = [...pesos.keys()];
  for (let d = 0; d < profundidade && fronteira.length && pesos.size < orcamento; d++) {
    const prox = [];
    for (const w of fronteira) {
      const r = relacoes(w); if (!r) continue; const base = pesos.get(w);
      for (const [campo, f] of [['S', 0.8], ['E', 0.7], ['G', 0.5]]) for (const x of r[campo] || []) {
        const k = String(x).toLowerCase(); if (!/^[\p{L}-]{3,}$/u.test(k)) continue;
        const p = +(base * f).toFixed(3); if ((pesos.get(k) || 0) >= p) continue; if (!pesos.has(k) && pesos.size >= orcamento) continue;
        pesos.set(k, p); prox.push(k);
      }
    }
    fronteira = prox;
  }
  return pesos;
}

export function criarRecuperacaoHibrida({ memoria, nucleo, grafo = null, relacoes, pesos = PESOS_HIBRIDOS } = {}) {
  const rel = relacoes === undefined ? (relacoesCarregadas() ? relacoesDe : null) : relacoes;
  const chaveEp = (ep) => (ep.evento ? 'ev:' + ep.evento : 'ep:' + ep.idx);

  /** Canal estrutural: eventos por entidade, predicado e papéis (ids, chaves de personagem ou nomes). */
  function porEstrutura(consulta) {
    if (!nucleo || !(consulta.entidade || consulta.predicado || consulta.papeis)) return [];
    const idDe = (v) => nucleo.acharEntidade(v);
    const papeis = Object.entries(consulta.papeis || {}).map(([k, v]) => [k, idDe(v), v]);
    const base = consulta.entidade ? idDe(consulta.entidade) : papeis.find(([, id]) => id)?.[1];
    const evs = base ? nucleo.historicoDaEntidade(base) : nucleo.eventosEntre(1, nucleo.capAtual());
    const out = [];
    for (const e of evs) {
      if (consulta.predicado && ![].concat(consulta.predicado).includes(e.tipo)) continue;
      let casou = 0, total = 0;
      for (const [k, id, bruto] of papeis) { total++; const v = k === 'agente' ? e.agente ?? e.papeis?.agente : e.papeis?.[k]; if (v === id || (id == null && v === bruto)) casou++; }
      if (total && casou < total) continue;
      out.push({ chave: 'ev:' + e.id, evento: e.id, nota: 1 + (consulta.predicado ? 1 : 0) + casou });
    }
    return out;
  }

  /** Canal causal: ativação que se espalha para trás (causas) a partir dos eventos já achados. */
  function porCausa(sementes, passos) {
    if (!grafo) return [];
    const ativ = new Map(); let fronteira = sementes.map(([id, a]) => [id, a]);
    for (let d = 1; d <= passos && fronteira.length; d++) {
      const prox = [];
      for (const [id, a] of fronteira) for (const ar of grafo.ligacoes(id).entrada) {
        if (['correlacao', 'coincidencia'].includes(ar.tipo)) continue;
        const v = a * 0.5; if ((ativ.get(ar.de)?.nota || 0) >= v) continue; ativ.set(ar.de, { nota: v, passos: d, via: id, relacao: ar.tipo }); prox.push([ar.de, v]);
      }
      fronteira = prox;
    }
    return [...ativ].map(([id, x]) => ({ chave: 'ev:' + id, evento: id, ...x }));
  }

  /** Canais obrigatórios: nunca passam pelo ranking. */
  function obrigatorios(dono) {
    const p = nucleo?.pendencias?.() || { promessas: [], prazos: [], segredos: [] };
    const eps = (memoria?.episodios || []).filter((e) => e && e.dono === dono && e.pendente);
    return { promessas: p.promessas, prazos: p.prazos, segredos: p.segredos, episodiosPendentes: eps.map((e) => ({ idx: e.idx, cap: e.cap, oque: e.oque ?? null, evento: e.evento ?? null })), compromissos: memoria?.intencoesAbertas ? memoria.intencoesAbertas(dono).map((x) => ({ id: x.id, oque: x.oque, prazo: x.prazo })) : [] };
  }

  /**
   * consulta: { texto?, entidade?, predicado?, papeis?, cap? }. → { itens: [{ chave, nota, canais }], obrigatorios, expansao }
   * `canais` restringe os canais (para comparar, ex.: ['lexico']).
   */
  function buscar(dono, consulta = {}, { limite = 5, pesos: W = pesos, canais = ['lexico', 'expansao', 'estrutura', 'causal'], passos = 3, profundidade = 2, orcamento = 40 } = {}) {
    const por = { lexico: new Map(), expansao: new Map(), estrutura: new Map(), causal: new Map() };
    const info = new Map(); const pos = (canal, k, nota, extra) => { if (nota <= 0) return; if ((por[canal].get(k) || 0) < nota) por[canal].set(k, nota); if (!info.has(k)) info.set(k, extra); };
    const cap = consulta.cap;
    if (consulta.texto && memoria) {
      if (canais.includes('lexico')) for (const x of memoria.recuperar(dono, { texto: consulta.texto, cap }, { limite: limite * 4, pesos: SO_SIM })) pos('lexico', chaveEp(x.ep), x.comp.sim, { episodio: x.ep.idx, evento: x.ep.evento ?? null, oque: x.ep.oque ?? null });
    }
    const exp = consulta.texto && canais.includes('expansao') ? expandir(consulta.texto, { relacoes: rel, profundidade, orcamento }) : new Map();
    if (exp.size && memoria) {
      const originais = new Set(palavras(consulta.texto));
      const extras = [...exp.keys()].filter((w) => !originais.has(w));
      for (const x of extras.length ? memoria.recuperar(dono, { texto: extras.join(' '), cap }, { limite: limite * 4, pesos: SO_SIM }) : []) {
        const ws = new Set(palavras([x.ep.oque, x.ep.resultado, x.ep.lugar, x.ep.tema].filter(Boolean).join(' ')));
        const melhor = Math.max(0, ...extras.filter((w) => ws.has(w)).map((w) => exp.get(w)));
        pos('expansao', chaveEp(x.ep), melhor * Math.min(1, x.comp.sim || 1), { episodio: x.ep.idx, evento: x.ep.evento ?? null, oque: x.ep.oque ?? null, por: extras.filter((w) => ws.has(w)) });
      }
    }
    if (canais.includes('estrutura')) for (const x of porEstrutura(consulta)) pos('estrutura', x.chave, x.nota, { evento: x.evento });
    if (canais.includes('causal') && grafo) {
      const norm = (m) => { const mx = Math.max(1e-9, ...m.values()); return [...m].map(([k, v]) => [k, v / mx]); };
      const sementes = [...norm(por.lexico), ...norm(por.expansao), ...norm(por.estrutura)].filter(([k]) => k.startsWith('ev:')).map(([k, v]) => [k.slice(3), v]);
      for (const x of porCausa(sementes, passos)) pos('causal', x.chave, x.nota, { evento: x.evento, passos: x.passos, via: x.via, relacao: x.relacao });
    }
    // fusão: cada canal dividido pelo seu máximo, somado com o peso do canal
    const total = new Map(); const canaisDe = new Map();
    for (const [canal, m] of Object.entries(por)) { const mx = Math.max(1e-9, ...m.values()); for (const [k, v] of m) { total.set(k, (total.get(k) || 0) + (W[canal] ?? 0) * (v / mx)); (canaisDe.get(k) || canaisDe.set(k, {}).get(k))[canal] = +(v / mx).toFixed(3); } }
    const itens = [...total].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)).slice(0, limite).map(([k, n]) => ({ chave: k, nota: +n.toFixed(4), canais: canaisDe.get(k), ...info.get(k) }));
    return { itens, obrigatorios: obrigatorios(dono), expansao: [...exp].slice(0, 20) };
  }
  return { buscar, expandir: (t, o) => expandir(t, { relacoes: rel, ...o }), obrigatorios, porEstrutura, porCausa };
}

/** MRR de um conjunto de consultas rotuladas: [{ dono, consulta, relevante: chave }]. */
export function mrr(H, rotuladas, opcoes = {}) {
  let s = 0; for (const q of rotuladas) { const r = H.buscar(q.dono, q.consulta, { limite: 10, ...opcoes }).itens.findIndex((x) => x.chave === q.relevante); s += r < 0 ? 0 : 1 / (r + 1); }
  return +(s / Math.max(1, rotuladas.length)).toFixed(4);
}

/** Calibração: busca em grade os pesos que maximizam o MRR nas consultas de treino (o léxico fica em 1, a escala). */
export function calibrarPesos(H, treino, { grade = [0, 0.25, 0.5, 1, 1.5] } = {}) {
  let melhor = { pesos: PESOS_HIBRIDOS, mrr: mrr(H, treino, { pesos: PESOS_HIBRIDOS }) };
  for (const expansao of grade) for (const estrutura of grade) for (const causal of grade) {
    const pesos = { lexico: 1, expansao, estrutura, causal }; const m = mrr(H, treino, { pesos });
    if (m > melhor.mrr + 1e-9) melhor = { pesos, mrr: m };
  }
  return melhor;
}
