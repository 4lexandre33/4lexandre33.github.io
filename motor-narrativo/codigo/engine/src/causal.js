/**
 * Fase 5 · grafo causal e consequências em cascata (seções 30 e 31 da especificação v4).
 *
 * Grafo causal sobre o histórico do núcleo. Cada aresta tem um tipo, e só alguns contam como "por quê":
 *  - causa: o evento declarou a causa (campo causas);
 *  - motivacao: o evento persegue um objetivo; a aresta vem de quando o objetivo passou a valer;
 *  - condicao_necessaria: sem o anterior, este não podia acontecer (mover antes de pegar, mentir antes de desmentir,
 *    pegar antes de largar, ferir antes de curar);
 *  - condicao_suficiente: o anterior basta (tentativa bem-sucedida → objetivo concluído);
 *  - consequencia: evento de consequência ou mudança de relação que vem do desfecho;
 *  - explicativa: o personagem soube de algo e depois agiu sobre aquilo.
 * E dois tipos que NÃO são causa e ficam separados: correlacao (mesma cena, agentes diferentes, sem ligação) e
 * coincidencia (agente fora de cena e protagonista no mesmo capítulo, sem caminho entre eles). A antecedência temporal é a
 * própria ordem do histórico. Também acusa causa declarada entre agentes que não tinham como saber um do outro.
 *
 * Cascata: regras ligam um tipo de acontecimento a consequências imediatas ou adiadas; cada consequência vira evento no
 * núcleo (com a causa) e pode disparar outras. Propagação controlada: profundidade máxima, limite por gatilho e por
 * capítulo, deduplicação por regra e alvo numa janela, e nenhuma regra se repete na própria linhagem (sem ciclos).
 */

import { exporEstado, escalarRng } from './serializacao.js';
const POR_QUE = new Set(['causa', 'motivacao', 'condicao_necessaria', 'condicao_suficiente', 'consequencia', 'explicativa', 'dependencia', 'evidencia', 'intencao']);
/** v4.27 · P06-C-01: todos os tipos de ligação (seção 57). Os de "por quê" entram em porQue e caminho; correlação e
 * coincidência ficam à parte; antecedência é a ordem do histórico (consulta `antecedentes`, sem aresta). */
export const TIPOS_LIGACAO = { causa: 'por que', motivacao: 'por que', condicao_necessaria: 'por que', condicao_suficiente: 'por que', consequencia: 'por que', explicativa: 'por que', dependencia: 'por que', evidencia: 'por que', intencao: 'por que', correlacao: 'não causal', coincidencia: 'não causal', antecedencia: 'não causal' };
// dependência: a ação desfaz ou usa o que outra fez com o mesmo objeto (retirar o que foi guardado, devolver o emprestado…)
const DEPENDE = { retirar: ['guardar'], devolver: ['emprestar'], apagar: ['acender'], fechar: ['abrir'], equipar: ['pegar', 'retirar'], transferir_propriedade: ['pegar'] };
const CONDICOES = new Set(['condicao_necessaria', 'condicao_suficiente', 'dependencia']);
const SIGNIFICATIVOS = new Set(['resolver_cena', 'ferir', 'morrer', 'interferir', 'desmentir', 'curar', 'escolher', 'consequencia']);
const palavras = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').split(/[^a-z]+/).filter((w) => w.length >= 5);

const FINAIS_OBJ = new Set(['concluido', 'frustrado', 'abandonado', 'impossivel', 'cumpridoPorOutro', 'substituido', 'alterado', 'cancelado', 'cumprido', 'expirado']);
export function criarGrafoCausal(nucleo, { semPoda = false, motivos = null } = {}) {
  const arestas = []; const entrada = new Map(); const saida = new Map(); let lidos = 0;
  const correlacoes = []; const coincidencias = []; const suspeitas = [];
  const ultimoMover = new Map(); const ultimoPegar = new Map(); const ultimaFerida = new Map(); const mentiras = new Map(); const ativouObjetivo = new Map();
  const ultimoNoObjeto = new Map(); const decisao = new Map(); const ativouPorNome = new Map(); const ultimaCena = new Map(); const tentativaOk = new Map(); const saberes = []; const porCena = new Map(); const foraDeCena = new Map(); const cenasG = new Map();
  const ligar = (de, para, tipo, base) => { if (!de || !para || de === para) return; const a = { de, para, tipo, base }; arestas.push(a); (entrada.get(para) || entrada.set(para, []).get(para)).push(a); (saida.get(de) || saida.set(de, []).get(de)).push(a); };
  const FORA = { sig: 0, semCausa: 0, exemplosSemCausa: [], arestas: 0, porTipo: {}, correlacoes: 0, coincidencias: 0, exemplosCoincidencia: [], suspeitas: 0, exemplosSuspeitas: [], ultimoSeq: 0, causasAlemDaJanela: 0 }; // v4.4: o que já saiu da memória
  const porId = new Map(); const idsCap = new Map(); // v4.3: índice por capítulo (doCapitulo sem varrer a obra)
  function atualizar() {
    const evs = nucleo.eventos;
    for (; lidos < evs.length; lidos++) {
      const e = evs[lidos]; porId.set(e.id, e); (idsCap.get(e.instante.cap) || idsCap.set(e.instante.cap, []).get(e.instante.cap)).push(e.id); const p = e.papeis || {}; const k = `${e.instante.cap}:${e.instante.cena}`;
      for (const c of e.causas || []) {
        const ec = porId.get(c); if (!ec && Number(String(c).slice(3)) <= FORA.ultimoSeq) FORA.causasAlemDaJanela++;
        ligar(c, e.id, e.tipo === 'consequencia' ? 'consequencia' : 'causa', 'declarada');
        // causa declarada entre agentes diferentes que não estiveram juntos nem souberam um do outro
        if (ec && ec.agente && e.agente && ec.agente !== e.agente && ec.instante.cap !== e.instante.cap && !(ec.testemunhas || []).includes(e.agente)) suspeitas.push({ de: c, para: e.id, motivo: 'causa declarada sem caminho de conhecimento' });
      }
      if (p.objetivo && e.tipo === 'objetivo' && ['ativo', 'aberto'].includes(p.estado) && !ativouObjetivo.has(p.objetivo)) ativouObjetivo.set(p.objetivo, e.id);
      else if (p.objetivo && e.tipo === 'objetivo' && FINAIS_OBJ.has(p.estado) && !semPoda) ativouObjetivo.delete(p.objetivo); // v4.18 · BUG-031: objetivo encerrado não motiva mais nada
      if (e.tipo === 'objetivo' && ['ativo', 'aberto'].includes(p.estado)) { const nm = nucleo.entidadePorId?.(p.objetivo)?.nome; if (nm && !ativouPorNome.has(nm)) ativouPorNome.set(nm, e.id); }
      if (!p.objetivo && e.tipo !== 'objetivo' && e.intencao && ativouPorNome.has(e.intencao)) ligar(ativouPorNome.get(e.intencao), e.id, 'motivacao', 'objetivo pelo nome');
      if (p.objetivo && e.tipo !== 'objetivo' && ativouObjetivo.has(p.objetivo)) ligar(ativouObjetivo.get(p.objetivo), e.id, 'motivacao', 'objetivo');
      if (e.tipo === 'objetivo' && ['concluido', 'cumprido'].includes(p.estado)) { const r = [...(entrada.get(e.id) || [])]; const tent = tentativaOk.get(p.objetivo); if (tent && !r.length) ligar(tent, e.id, 'condicao_suficiente', 'tentativa bem-sucedida'); }
      if (e.tipo === 'resolver_cena') { for (const kk of ultimaCena.keys()) { if (+kk.slice(0, kk.indexOf(':')) >= e.instante.cap - 2) break; ultimaCena.delete(kk); } /* v4.18 · BUG-031: só a cena do evento é lida */ ultimaCena.set(k, e.id); if (['sim', 'simMas'].includes(p.resultado) && p.objetivo) tentativaOk.set(p.objetivo, e.id); }
      // v4.27 · P06-C-01: dependência (sobre o mesmo objeto), evidência (o evento citado como prova) e intenção (o agente
      // escolheu na cena e agiu em seguida, na mesma cena)
      if (p.objeto && DEPENDE[e.tipo]) { const u = ultimoNoObjeto.get(p.objeto); if (u && DEPENDE[e.tipo].includes(u.tipo)) ligar(u.id, e.id, 'dependencia', `${e.tipo} depende de ${u.tipo}`); }
      if (p.objeto && (DEPENDE[e.tipo] || Object.values(DEPENDE).some((l) => l.includes(e.tipo)))) ultimoNoObjeto.set(p.objeto, { id: e.id, tipo: e.tipo });
      if (typeof p.evidencia === 'string' && /^ev_\d+$/.test(p.evidencia)) ligar(p.evidencia, e.id, 'evidencia', 'evento citado como prova');
      if (e.tipo === 'escolher' && e.agente) decisao.set(e.agente, { id: e.id, k });
      else if (e.agente && SIGNIFICATIVOS.has(e.tipo) && decisao.get(e.agente)?.k === k) { ligar(decisao.get(e.agente).id, e.id, 'intencao', 'escolheu e agiu na mesma cena'); decisao.delete(e.agente); }
      if (e.tipo === 'mover' && e.agente) ultimoMover.set(e.agente, e.id);
      if (e.tipo === 'pegar' && e.agente) { if (ultimoMover.has(e.agente)) ligar(ultimoMover.get(e.agente), e.id, 'condicao_necessaria', 'estar no lugar'); ultimoPegar.set(p.objeto, e.id); }
      if (e.tipo === 'largar' && ultimoPegar.has(p.objeto)) ligar(ultimoPegar.get(p.objeto), e.id, 'condicao_necessaria', 'ter o objeto');
      if (e.tipo === 'ferir' && p.paciente) ultimaFerida.set(p.paciente, e.id);
      if (e.tipo === 'curar' && ultimaFerida.has(p.paciente)) ligar(ultimaFerida.get(p.paciente), e.id, 'condicao_necessaria', 'estar ferido');
      if (e.tipo === 'mentir') mentiras.set(p.fato, e.id);
      if (e.tipo === 'desmentir' && mentiras.has(p.fato)) ligar(mentiras.get(p.fato), e.id, 'condicao_necessaria', 'a mentira existir');
      if (e.tipo === 'mudar_relacao' && /consequência/.test(e.intencao || '')) { const rc = ultimaCena.get(k); if (rc) ligar(rc, e.id, 'consequencia', 'desfecho da cena'); }
      if (e.tipo === 'saber' && e.agente) saberes.push({ id: e.id, agente: e.agente, cap: e.instante.cap, w: palavras(p.fato) });
      else if (e.agente && e.intencao && SIGNIFICATIVOS.has(e.tipo)) {
        const w = new Set(palavras(e.intencao)); if (saberes.length > 400) saberes.splice(0, saberes.length - 400);
        const s = [...saberes].reverse().find((x) => x.agente === e.agente && e.instante.cap - x.cap <= 10 && x.w.some((y) => w.has(y)));
        if (s) ligar(s.id, e.id, 'explicativa', 'soube antes de agir');
      }
      // correlação (mesma cena, agentes diferentes) e coincidência (fora de cena × cena do protagonista no mesmo capítulo)
      if (SIGNIFICATIVOS.has(e.tipo) || e.tipo === 'agir_fora_de_cena') {
        const l = porCena.get(k) || []; for (const o of l) if (o.agente !== e.agente && !caminho(o.id, e.id)) correlacoes.push({ a: o.id, b: e.id }); l.push(e); porCena.set(k, l);
        const cap = e.instante.cap;
        if (e.tipo === 'agir_fora_de_cena') (foraDeCena.get(cap) || foraDeCena.set(cap, []).get(cap)).push(e);
        if (e.tipo === 'resolver_cena') { (cenasG.get(cap) || cenasG.set(cap, []).get(cap)).push(e); for (const f of foraDeCena.get(cap) || []) if (f.papeis?.paciente !== e.agente && !caminho(f.id, e.id)) coincidencias.push({ foraDeCena: f.id, cena: e.id, cap }); }
      }
    }
  }
  /** Existe caminho causal de a até b? (busca para trás a partir de b, só arestas de "por quê", até 6 passos) */
  function caminho(a, b, max = 6) {
    let fronteira = [b]; const visto = new Set([b]);
    for (let d = 0; d < max && fronteira.length; d++) { const prox = []; for (const x of fronteira) for (const ar of entrada.get(x) || []) { if (!POR_QUE.has(ar.tipo)) continue; if (ar.de === a) return true; if (!visto.has(ar.de)) { visto.add(ar.de); prox.push(ar.de); } } fronteira = prox; }
    return false;
  }
  /** Por que este evento aconteceu: a árvore de causas (sem correlação nem coincidência). */
  /** v5.1 · P18-B-03: o porquê de dentro do agente (a cadeia de motivos até a raiz), quando o evento é a ação de um agente. */
  const motivoDe = (id) => { atualizar(); const e = porId.get(id) || nucleo.buscarEvento?.(id); return e && motivos ? motivos(e) : null; };
  function porQue(id, prof = 3) {
    atualizar(); const e = porId.get(id); if (!e) return null;
    const rec = (x, d) => ({ id: x, tipo: porId.get(x)?.tipo, intencao: porId.get(x)?.intencao || null, cap: porId.get(x)?.instante.cap, causas: d <= 0 ? [] : (entrada.get(x) || []).filter((a) => POR_QUE.has(a.tipo)).slice(0, 4).map((a) => ({ relacao: a.tipo, base: a.base, ...rec(a.de, d - 1) })) });
    return rec(id, prof);
  }
  /** v4.27 · antecedência: o que veio antes envolvendo as mesmas entidades, sem ser causa (ordem do histórico). */
  function antecedentes(id, n = 5) {
    atualizar(); const e = porId.get(id); if (!e) return [];
    const ents = new Set([e.agente, ...Object.values(e.papeis || {})].filter((v) => typeof v === 'string' && v.startsWith('ent_')));
    const out = []; for (const x of [...porId.values()].reverse()) { if (out.length >= n) break; if (x.seq >= e.seq || caminho(x.id, id)) continue; if ([x.agente, ...Object.values(x.papeis || {})].some((v) => ents.has(v))) out.push({ id: x.id, tipo: x.tipo, cap: x.instante.cap, relacao: 'antecedencia' }); }
    return out;
  }
  /** Ligações de um evento por tipo: as que chegam (por que) e as que saem (o que ele provocou). */
  const ligacoes = (id) => { atualizar(); return { entrada: (entrada.get(id) || []).map((a) => ({ ...a })), saida: (saida.get(id) || []).map((a) => ({ ...a })) }; };
  /** v4.27 · P06-C-02: as sete perguntas de um acontecimento (seção 57). cascata (opcional) responde as consequências futuras. */
  function perguntas(id, { cascata = null } = {}) {
    atualizar(); const e = porId.get(id) || nucleo.buscarEvento?.(id); if (!e) return null;
    const ent = (entrada.get(id) || []); const sai = (saida.get(id) || []);
    const nome = (x) => (x == null ? null : nucleo.entidadePorId?.(x)?.nome ?? x);
    const ev = (x) => { const y = porId.get(x) || nucleo.buscarEvento?.(x); return y ? { id: y.id, tipo: y.tipo, cap: y.instante.cap, intencao: y.intencao || null } : { id: x }; };
    const quem = e.agente ? nome(e.agente) : e.fonte === 'cascata' ? 'consequência de ' + ((e.causas || []).map((c) => ev(c).tipo).join(', ') || 'outro acontecimento') : e.fonte || null;
    const objetivo = e.papeis?.objetivo ? { id: e.papeis.objetivo, nome: nome(e.papeis.objetivo) } : ent.find((a) => a.tipo === 'motivacao') ? { via: ev(ent.find((a) => a.tipo === 'motivacao').de), intencao: e.intencao || null } : e.intencao ? { intencao: e.intencao } : null;
    const efeitosImediatos = [...sai.filter((a) => POR_QUE.has(a.tipo)).map((a) => ({ relacao: a.tipo, ...ev(a.para) }))];
    for (const x of nucleo.efeitosDe?.(id) || []) if (!efeitosImediatos.some((y) => y.id === x.id)) efeitosImediatos.push({ relacao: 'causa', ...ev(x.id) });
    return {
      evento: ev(id),
      porQue: porQue(id),
      ...(motivos && motivoDe(id) ? { motivo: motivoDe(id) } : {}),
      quem,
      condicoes: ent.filter((a) => CONDICOES.has(a.tipo)).map((a) => ({ relacao: a.tipo, base: a.base, ...ev(a.de) })),
      objetivo,
      mudanca: (e.efeitos || []).map((f) => ({ tipo: f.tipo, sujeito: nome(f.sujeito), objeto: typeof f.objeto === 'string' && f.objeto.startsWith('ent_') ? nome(f.objeto) : f.objeto, valor: f.valor ?? null })),
      efeitos: efeitosImediatos,
      consequencias: cascata ? cascata.futurasDe(id) : [],
      naoCausais: { correlacoes: correlacoes.filter((x) => x.a === id || x.b === id).length, coincidencias: coincidencias.filter((x) => x.cena === id || x.foraDeCena === id).length },
    };
  }
  function exportar() {
    atualizar();
    const sig = [...porId.values()].filter((e) => SIGNIFICATIVOS.has(e.tipo));
    const semCausa = sig.filter((e) => !(entrada.get(e.id) || []).some((a) => POR_QUE.has(a.tipo)));
    const porTipo = arestas.reduce((m, a) => ((m[a.tipo] = (m[a.tipo] || 0) + 1), m), { ...FORA.porTipo });
    return { arestas: FORA.arestas + arestas.length, porTipo, correlacoes: FORA.correlacoes + correlacoes.length, coincidencias: FORA.coincidencias + coincidencias.length, exemplosCoincidencia: [...FORA.exemplosCoincidencia, ...coincidencias].slice(0, 5), significativos: FORA.sig + sig.length, significativosSemCausa: FORA.semCausa + semCausa.length, exemplosSemCausa: [...FORA.exemplosSemCausa, ...semCausa.map((e) => ({ id: e.id, tipo: e.tipo, cap: e.instante.cap, intencao: e.intencao }))].slice(0, 6), causasSuspeitas: FORA.suspeitas + suspeitas.length, exemplosSuspeitas: [...FORA.exemplosSuspeitas, ...suspeitas].slice(0, 5), ...(FORA.ultimoSeq ? { causasAlemDaJanela: FORA.causasAlemDaJanela } : {}) };
  }
  /** Contagens de um capítulo (para os críticos): acontecimentos importantes, quantos sem causa, causas suspeitas. */
  function doCapitulo(cap) {
    atualizar(); const sig = (idsCap.get(cap) || []).map((id) => porId.get(id)).filter((e) => SIGNIFICATIVOS.has(e.tipo));
    const sem = sig.filter((e) => !(entrada.get(e.id) || []).some((a) => POR_QUE.has(a.tipo))).length;
    const sus = suspeitas.filter((x) => porId.get(x.para)?.instante.cap === cap).length;
    return { significativosNoCap: sig.length, semCausaNoCap: sem, suspeitasNoCap: sus };
  }
  /** v4.4 · BUG-031: eventos paginados para fora do núcleo saem do grafo. O que gera texto só consulta o capítulo
   * corrente e causas recentes (as regras de cascata atrasam no máximo alguns capítulos); o resumo final soma o que saiu.
   * Uma causa citada além da janela é contada em `causasAlemDaJanela` (deve ficar 0: a obra exige janela maior). */
  function esquecer(evs) {
    atualizar(); if (!evs.length) return; const ids = new Set(evs.map((e) => e.id)); const caps = new Set();
    for (const e of evs) {
      caps.add(e.instante.cap); porCena.delete(`${e.instante.cap}:${e.instante.cena}`);
      if (SIGNIFICATIVOS.has(e.tipo)) { FORA.sig++; if (!(entrada.get(e.id) || []).some((a) => POR_QUE.has(a.tipo))) { FORA.semCausa++; if (FORA.exemplosSemCausa.length < 6) FORA.exemplosSemCausa.push({ id: e.id, tipo: e.tipo, cap: e.instante.cap, intencao: e.intencao }); } }
      for (const a of entrada.get(e.id) || []) { const l = saida.get(a.de); if (!l) continue; const k = l.indexOf(a); if (k >= 0) l.splice(k, 1); if (!l.length) saida.delete(a.de); } // v4.14 · BUG-031: a aresta sai também da lista de saída da causa (que pode não ser um evento e nunca ser esquecida)
      porId.delete(e.id); entrada.delete(e.id); saida.delete(e.id); FORA.ultimoSeq = Math.max(FORA.ultimoSeq, Number(e.id.slice(3)));
    }
    for (const c of caps) { idsCap.delete(c); cenasG.delete(c); foraDeCena.delete(c); }
    const filtrar = (lista, sai, conta) => { let k = 0; for (const x of lista) { if (sai(x)) conta(x); else lista[k++] = x; } lista.length = k; };
    filtrar(arestas, (a) => ids.has(a.para), (a) => { FORA.arestas++; FORA.porTipo[a.tipo] = (FORA.porTipo[a.tipo] || 0) + 1; });
    filtrar(correlacoes, (x) => ids.has(x.b), () => { FORA.correlacoes++; });
    filtrar(coincidencias, (x) => ids.has(x.cena), (x) => { if (FORA.exemplosCoincidencia.length < 5) FORA.exemplosCoincidencia.push(x); FORA.coincidencias++; });
    filtrar(suspeitas, (x) => ids.has(x.para), (x) => { if (FORA.exemplosSuspeitas.length < 5) FORA.exemplosSuspeitas.push(x); FORA.suspeitas++; });
  }
  return exporEstado({ esquecer, atualizar, porQue, motivoDe, caminho, exportar, doCapitulo, antecedentes, ligacoes, perguntas, arestas, coincidencias, correlacoes }, { arestas, entrada, saida, correlacoes, coincidencias, suspeitas, ultimoNoObjeto, decisao, ultimoMover, ultimoPegar, ultimaFerida, mentiras, ativouObjetivo, ativouPorNome, ultimaCena, tentativaOk, saberes, porCena, foraDeCena, cenasG, porId, idsCap, FORA }, { lidos: [() => lidos, (x) => { lidos = x; }] });
}

/**
 * Motor de cascata. regras: [{ id, quando(ev, ctx) → alvo|null, atraso, prob, efeito(ctx, alvo, ev) → { texto?, conhecida? } }]
 * ctx: o que a obra expõe às regras (personagens, agentes, enredo…). As consequências aplicadas viram eventos
 * 'consequencia' no núcleo, com a causa e o papel = id da regra, e passam de novo pelas regras (profundidade + 1).
 */
/** v4.32 · P06-D: dimensões de consequência (seção 58) e o que desfaz cada tipo de gatilho (P06-D-02). */
export const DIMENSOES = ['fisica', 'emocional', 'psicologica', 'relacional', 'social', 'economica', 'politica', 'informacional', 'temporal', 'narrativa'];
const DESFAZ = { ferir: [['curar', 'paciente']], mentir: [['desmentir', 'fato']], pegar: [['largar', 'objeto']], emprestar: [['devolver', 'objeto']], acender: [['apagar', 'objeto']], abrir: [['fechar', 'objeto']], guardar: [['retirar', 'objeto']], guardar_segredo: [['saber', 'fato']] };
export const desfaz = (gat, e) => !!gat && (DESFAZ[gat.tipo] || []).some(([t, papel]) => e.tipo === t && e.papeis?.[papel] != null && e.papeis[papel] === gat.papeis?.[papel] && e.seq > gat.seq);
export function criarCascata({ nucleo, regras, ctx, rnd, profundidadeMax = 3, porGatilho = 3, porCapitulo = 8, janelaDedup = 3 }) {
  let lidos = 0; const pendentes = []; const aplicadas = []; const APC = { n: 0, porRegra: {}, porProf: {} }; const bloqueadas = { profundidade: 0, duplicada: 0, ciclo: 0, limite: 0, cancelada: 0 }; const narrar = []; const canceladas = []; const porDimensao = {};
  const linhagem = new Map(); // evento → { prof, regras: Set }
  const dedup = new Map(); // regra|alvo → cap
  function observar(cap) {
    const evs = nucleo.eventos;
    for (; lidos < evs.length; lidos++) {
      const e = evs[lidos]; const lin = linhagem.get(e.id) || { prof: 0, regras: new Set() }; linhagem.delete(e.id); let n = 0; // v4.18 · BUG-031: a linhagem só é lida quando o evento é observado
      // v4.32 · P06-D-02: o evento desfaz o gatilho de uma consequência ainda pendente? (curar o ferido, desmentir a mentira…)
      for (let i = pendentes.length - 1; i >= 0; i--) { const p = pendentes[i]; if (p.regra.cancelavel === false) continue; const g = p.gat || null; if (g && desfaz(g, e)) { pendentes.splice(i, 1); bloqueadas.cancelada++; canceladas.push({ regra: p.regra.id, alvo: p.alvo, gatilho: p.gatilho, desfeitoPor: e.id, cap, motivo: `${e.tipo} desfez ${g.tipo}` }); if (canceladas.length > 50) canceladas.shift(); } }
      for (const r of regras) {
        let alvo; try { alvo = r.quando(e, ctx); } catch { alvo = null; } if (alvo == null || alvo === false) continue;
        if (lin.prof >= profundidadeMax) { bloqueadas.profundidade++; continue; }
        if (lin.regras.has(r.id)) { bloqueadas.ciclo++; continue; }
        const chave = `${r.id}|${alvo}`; if (dedup.has(chave) && cap - dedup.get(chave) < janelaDedup) { bloqueadas.duplicada++; continue; }
        if (++n > porGatilho) { bloqueadas.limite++; continue; }
        if (r.prob != null && rnd() >= r.prob) continue;
        dedup.set(chave, cap); pendentes.push({ regra: r, alvo, gatilho: e.id, gat: DESFAZ[e.tipo] ? { tipo: e.tipo, seq: e.seq, papeis: { ...e.papeis } } : null, prof: lin.prof + 1, regras: new Set([...lin.regras, r.id]), em: cap + (r.atraso || 0), desde: cap });
      }
    }
  }
  /** Aplica o que venceu (até o limite do capítulo); cada aplicação emite um evento e é observada de novo. */
  function aplicar(cap, { limite = porCapitulo } = {}) { /* P15-D-01: o orçamento pode baixar o limite do capítulo */
    observar(cap); let n = 0;
    for (let guarda = 0; guarda < 4; guarda++) {
      const vence = pendentes.filter((p) => p.em <= cap).map((p, i) => [p, i]).sort((a, b) => (b[0].regra.prioridade || 0) - (a[0].regra.prioridade || 0) || a[1] - b[1]).map(([p]) => p); if (!vence.length) break; // v4.32 · P06-D-02: prioridade (empate: ordem de chegada)
      for (const p of vence) {
        pendentes.splice(pendentes.indexOf(p), 1);
        if (n >= limite) { bloqueadas.limite++; continue; }
        let r = null; try { r = p.regra.efeito(ctx, p.alvo, p, cap) || {}; } catch (err) { r = { erro: String(err.message || err) }; }
        if (r.cancelar) continue;
        n++;
        const dim = r.dimensao || p.regra.dimensao || null;
        const evId = nucleo.emitir('consequencia', { agente: r.agente ?? (ctx.ehPersonagem?.(p.alvo) ? p.alvo : null), papel: p.regra.id, ...(dim ? { dimensao: dim } : {}) }, { intencao: r.descricao || p.regra.descricao || p.regra.id, causas: [p.gatilho], fonte: 'cascata' });
        // v4.32 · P06-D-01: a consequência muda o mundo em sua dimensão — eventos concretos (ferir, mudar_relacao, saber…) com a consequência como causa
        if (evId && Array.isArray(r.emitir)) for (const x of r.emitir) { const id2 = nucleo.emitir(x.tipo, x.papeis || {}, { causas: [evId], fonte: 'cascata', intencao: x.intencao || r.descricao || p.regra.id, ...(x.testemunhas ? { testemunhas: x.testemunhas } : {}) }); if (id2) linhagem.set(id2, { prof: p.prof, regras: p.regras }); }
        if (dim) porDimensao[dim] = (porDimensao[dim] || 0) + 1;
        const ev = evId ? { id: evId } : null;
        if (ev) linhagem.set(ev.id, { prof: p.prof, regras: p.regras });
        aplicadas.push({ cap, regra: p.regra.id, descricao: r.descricao || p.regra.descricao, alvo: p.alvo, prof: p.prof, gatilho: p.gatilho, evento: ev?.id || null, adiada: cap - p.desde }); APC.n++; APC.porRegra[p.regra.id] = (APC.porRegra[p.regra.id] || 0) + 1; APC.porProf[p.prof] = (APC.porProf[p.prof] || 0) + 1; if (aplicadas.length > 40) aplicadas.splice(0, aplicadas.length - 15); // v4.18 · BUG-031: contagens + as últimas
        if (r.texto) narrar.push({ cap, texto: r.texto, regra: p.regra.id, evento: ev?.id || null });
      }
      observar(cap);
    }
  }
  /** v4.27 · P06-C-02: consequências futuras de um evento — agendadas (com o capítulo) e possíveis (regras que casam e ainda não agendaram). */
  const futurasDe = (id) => { const ag = pendentes.filter((p) => p.gatilho === id).map((p) => ({ regra: p.regra.id, alvo: p.alvo, em: p.em, estado: 'agendada', descricao: p.regra.descricao || p.regra.id })); const ev = nucleo.buscarEvento?.(id) || nucleo.eventoPorId?.(id); const aplicadasDe = aplicadas.filter((a) => a.gatilho === id).map((a) => ({ regra: a.regra, alvo: a.alvo, em: a.cap, estado: 'aplicada', evento: a.evento, descricao: a.descricao })); return [...aplicadasDe, ...ag, ...(ev ? regras.filter((r) => !ag.some((x) => x.regra === r.id) && !aplicadasDe.some((x) => x.regra === r.id)).map((r) => { let alvo = null; try { alvo = r.quando(ev, ctx); } catch { alvo = null; } return alvo == null || alvo === false ? null : { regra: r.id, alvo, estado: 'possivel', prob: r.prob ?? 1, descricao: r.descricao || r.id }; }).filter(Boolean) : [])]; };
  const proximaNarracao = (cap) => { const i = narrar.findIndex((x) => x.cap <= cap); return i < 0 ? null : narrar.splice(i, 1)[0]; };
  function exportar() {
    const porRegra = { ...APC.porRegra };
    return { aplicadas: APC.n, porRegra, porProfundidade: { ...APC.porProf }, bloqueadas, pendentes: pendentes.length, ultimas: aplicadas.slice(-15), porDimensao: { ...porDimensao }, canceladas: canceladas.slice(-10) };
  }
  return exporEstado({ observar, aplicar, proximaNarracao, exportar, futurasDe, aplicadas, pendentes, bloqueadas }, { pendentes, aplicadas, APC, bloqueadas, narrar, linhagem, dedup, canceladas, porDimensao }, { lidos: [() => lidos, (x) => { lidos = x; }] });
}
