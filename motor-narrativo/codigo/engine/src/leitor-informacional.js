// v4.79 · P07-D-01 (seção 66): suspense, curiosidade e surpresa como medidas informacionais separadas, a partir de um
// modelo do que o leitor espera.
//
// O leitor prevê o resultado de cada tentativa de um arco (sim, sim mas, não, não e pior) por uma distribuição que junta
// (a) o que o gênero e a fase do arco fazem esperar — na crise espera-se o pior, no clímax a vitória fica mais provável — e
// (b) o que ele já viu acontecer naquele arco (contagens de Dirichlet, força 4 para a expectativa inicial).
//
//   surpresa(e)  = −log2 P(e | contexto)       com a crença de ANTES do evento; vem junto com a plausibilidade causal
//   suspense     = 1 − e^(−Σ w·H/2,5), H = entropia binária (bits) do sucesso de cada arco ativo, w = tamanho do arco ×
//                  proximidade da resolução: cresce com o que está em jogo e perto de se decidir
//   curiosidade  = entropia das explicações (suspeitos de cada mistério aberto, como o leitor os pesa agora) + metade da
//                  entropia das perguntas de conhecimento (um fato, uma causa; "vai conseguir?" é suspense, não curiosidade)
//
// Não recompensa o improvável: a surpresa fundamentada é a bruta × plausibilidade. v4.80 · P07-D-02: a plausibilidade do
// resultado de uma tentativa é graduada (sustentação no mundo + preparação), e o resultado absurdo — surpresa ≥ 3 bits com
// plausibilidade < 0,35 — é vetado antes de entrar na história (avaliarResultado).
import { exporEstado } from './serializacao.js';

export const RESULTADOS = ['sim', 'simMas', 'nao', 'naoEPior'];
/** O que o leitor espera de uma tentativa em cada fase do arco (antes de ver o que acontece nele). */
export const EXPECTATIVA_FASE = {
  _: { sim: 0.35, simMas: 0.25, nao: 0.28, naoEPior: 0.12 },
  estabelecimento: { sim: 0.3, simMas: 0.25, nao: 0.3, naoEPior: 0.15 }, incidente: { sim: 0.3, simMas: 0.25, nao: 0.3, naoEPior: 0.15 }, comprometimento: { sim: 0.3, simMas: 0.25, nao: 0.3, naoEPior: 0.15 },
  desenvolvimento: { sim: 0.4, simMas: 0.3, nao: 0.22, naoEPior: 0.08 }, complicacao: { sim: 0.25, simMas: 0.25, nao: 0.33, naoEPior: 0.17 },
  escalada: { sim: 0.2, simMas: 0.25, nao: 0.35, naoEPior: 0.2 }, crise: { sim: 0.2, simMas: 0.25, nao: 0.35, naoEPior: 0.2 }, climax: { sim: 0.45, simMas: 0.2, nao: 0.2, naoEPior: 0.15 },
};
const PROXIMIDADE = { estabelecimento: 0.3, incidente: 0.4, comprometimento: 0.5, desenvolvimento: 0.6, complicacao: 0.8, escalada: 1, crise: 1, climax: 1 };
const TAMANHO = { volume: 1.5, arco: 1, subarco: 0.6 };
const CENAS_CONHECIMENTO = new Set(['investigacao', 'segredo', 'percepcao']);
const PERGUNTA_CONHECIMENTO = /\b(descobrir|desvendar|achar|encontrar|investigar|entender|saber|quem|por que|porque|onde|como foi|o que)\b/i;
const K0 = 4; // força da expectativa inicial (em tentativas observadas)
const log2 = (x) => Math.log(x) / Math.LN2;
/** Entropia de Shannon em bits de uma distribuição (normaliza). */
export function entropia(ps) { const s = ps.reduce((a, x) => a + Math.max(0, x), 0); if (!s) return 0; let h = 0; for (const x of ps) { const p = Math.max(0, x) / s; if (p > 0) h -= p * log2(p); } return h; }
/** Surpresa (bits) de um acontecimento de probabilidade p. */
export const surpresaDe = (p) => -log2(Math.max(1e-6, Math.min(1, typeof p === 'number' && !Number.isNaN(p) ? p : 0.5))); /* P15-B-01: probabilidade desconhecida (NaN) = 1 bit */

/** Previsão do leitor para uma tentativa: expectativa da fase + o que ele viu no arco. */
export function prever(fase, contagens = {}) {
  const e = EXPECTATIVA_FASE[fase] || EXPECTATIVA_FASE._; const n = RESULTADOS.reduce((a, r) => a + (contagens[r] || 0), 0);
  return Object.fromEntries(RESULTADOS.map((r) => [r, (K0 * e[r] + (contagens[r] || 0)) / (K0 + n)]));
}

/**
 * v4.80 · P07-D-02: plausibilidade graduada de um resultado (0 a 1). Sustentação no mundo = a probabilidade do resultado
 * no estado atual (a distribuição que o próprio mundo usou para sortear) dividida pela do mais provável; preparação = a
 * história já deu motivo para esse tipo de resultado (inimigo presente, ferimento ou arco em complicação, escalada ou crise
 * para uma falha; aliado presente ou arco em desenvolvimento ou clímax para um sucesso).
 */
export function plausibilidadeResultado(res, dist, { preparado = false } = {}) {
  const max = Math.max(...Object.values(dist)); const razao = max > 0 ? (dist[res] ?? 0) / max : 0;
  return +Math.min(1, 0.15 + 0.85 * razao + (preparado ? 0.3 : 0)).toFixed(3);
}
export const LIMIAR_VETO = { bits: 3, plausibilidade: 0.35 };
/** Absurdo = surpreende muito o leitor E não tem sustentação: improvável sem plausibilidade não é recompensado, é vetado. */
export const absurdo = (bits, plaus) => bits >= LIMIAR_VETO.bits && plaus < LIMIAR_VETO.plausibilidade;

export function criarLeitorInformacional({ janela = 60 } = {}) {
  const visto = {}; // arco (id do objetivo médio ou longo) → contagens de resultados vistos
  const fases = {}; // arco → fase conhecida ao fim do capítulo anterior (o leitor prevê com o que sabia)
  const caps = []; // medidas por capítulo (janela)
  const TOT = { n: 0, surpresas: 0, somaBits: 0, somaPlaus: 0, vetos: 0 };
  const VETOS = []; // os últimos resultados vetados (com motivo)
  const PEND = {}; // plausibilidade graduada dos resultados aceitos no capítulo em curso (objetivo|resultado → [plaus])
  /**
   * v4.80 · P07-D-02: avalia um resultado sorteado antes de ele entrar na história. Devolve o substituto (o resultado mais
   * plausível no mundo) se for absurdo; senão, null. `arco`: arco do objetivo; `preparado`: ver plausibilidadeResultado.
   */
  function avaliarResultado({ cap, arco, objetivo, res, dist, preparado = false, tipo = null }) {
    const P = prever(arco != null ? fases[arco] : null, arco != null ? visto[arco] : {}); const bits = surpresaDe(P[res]); const plaus = plausibilidadeResultado(res, dist, { preparado });
    if (absurdo(bits, plaus)) {
      const sub = Object.entries(dist).sort((a, b) => b[1] - a[1])[0][0]; TOT.vetos++;
      VETOS.push({ cap, arco: arco ?? null, cena: tipo, vetado: res, bits: +bits.toFixed(3), plausibilidade: plaus, substituto: sub, motivo: `surpresa ${bits.toFixed(1)} bits com plausibilidade ${plaus}` }); if (VETOS.length > 40) VETOS.shift();
      const sp = plausibilidadeResultado(sub, dist, { preparado }); (PEND[objetivo + '|' + sub] ||= []).push(sp); return sub;
    }
    (PEND[objetivo + '|' + res] ||= []).push(plaus); return null;
  }
  /**
   * Lê o capítulo `cap`. `arcoDe(evento)` → id do arco do objetivo da tentativa (ou null); `arcos`: os ativos ao fim do
   * capítulo [{ objetivo, fase, nivel }]; `misterios`: os do diretor (suspeitos como o leitor os pesa); `questoes`:
   * as perguntas do leitor; `faseDe(id)`: fase atual de um arco.
   */
  function observar(cap, { eventos = [], arcoDe = () => null, objetivoDe = () => null, arcos = [], misterios = [], questoes = [] } = {}) {
    const surpresas = [];
    const temCausa = (e) => !!(e.causas && e.causas.length);
    for (const e of eventos) {
      if (e.tipo === 'resolver_cena' && RESULTADOS.includes(e.papeis?.resultado)) {
        const a = arcoDe(e); const fase = a != null ? fases[a] : null; const P = prever(fase, a != null ? visto[a] : {});
        const r = e.papeis.resultado; const bits = surpresaDe(P[r]); const pend = PEND[(objetivoDe(e) ?? '') + '|' + r]; const plaus = pend && pend.length ? pend.shift() : temCausa(e) ? 1 : 0.4; // graduada quando o resultado passou pela avaliação
        surpresas.push({ cena: e.instante?.cena ?? null, tipo: 'resultado', resultado: r, arco: a, fase: fase ?? null, p: +P[r].toFixed(3), bits: +bits.toFixed(3), plausibilidade: plaus });
        if (a != null) { const v = (visto[a] ||= {}); v[r] = (v[r] || 0) + 1; }
      } else if (e.tipo === 'desmentir') {
        const bits = 2; surpresas.push({ cena: e.instante?.cena ?? null, tipo: 'desmentido', p: 0.25, bits, plausibilidade: temCausa(e) ? 1 : 0.4 });
      }
    }
    for (const m of misterios) { // revelação: o quanto o leitor apostava no que foi revelado
      if (m.revelacaoFinal?.cap !== cap) continue; const S = m.suspeitos || {}; const tot = Object.values(S).reduce((a, x) => a + x, 0) || 1;
      const p = (S[m.revelacaoFinal.revelado] ?? 0) / tot || 0.05; surpresas.push({ cena: null, tipo: 'revelacao', misterio: m.id, p: +p.toFixed(3), bits: +surpresaDe(p).toFixed(3), plausibilidade: m.consistente ? 1 : 0.4 });
    }
    // suspense: incerteza sobre o sucesso de cada arco ativo, ponderada por tamanho e proximidade da resolução
    let sw = 0, swh = 0; const porArco = [];
    for (const a of arcos) {
      const P = prever(a.fase, visto[a.objetivo]); const ps = P.sim + P.simMas; const h = entropia([ps, 1 - ps]);
      const w = (TAMANHO[a.nivel] ?? 0.6) * (PROXIMIDADE[a.fase] ?? 0.3); sw += w; swh += w * h; porArco.push({ arco: a.objetivo, pSucesso: +ps.toFixed(3), bits: +h.toFixed(3), peso: +w.toFixed(2) });
    }
    const suspenseBits = swh; const suspense = +(1 - Math.exp(-swh / 2.5)).toFixed(3); // soma: mais coisas importantes perto de se decidir = mais suspense
    // curiosidade: entropia das explicações (mistérios abertos já apresentados) + entropia das perguntas abertas
    let hMist = 0; const mist = [];
    for (const m of misterios) { if (m.revelacaoFinal) continue; const S = Object.values(m.suspeitos || {}); if (S.length < 2) continue;
      const apresentado = m.narradaEm != null || (m.pistasVerdadeiras || []).some((p) => p.narrada); if (!apresentado) continue;
      const h = entropia(S); hMist += h; mist.push({ misterio: m.id, bits: +h.toFixed(3), maximo: +log2(S.length).toFixed(3) }); }
    // perguntas abertas: todas entram na entropia registrada; só as de CONHECIMENTO (um fato, uma causa) entram na curiosidade —
    // "vai conseguir?" é pergunta de resultado, isto é, suspense
    let hPerg = 0, nPerg = 0, hConh = 0, nConh = 0;
    for (const q of questoes) { if (q.desfecho) continue; nPerg++; const P = prever(q.arco != null ? fases[q.arco] : null, q.arco != null ? visto[q.arco] : {}); const ps = P.sim + P.simMas; const h = entropia([ps, 1 - ps]); hPerg += h;
      if (CENAS_CONHECIMENTO.has(q.cena) || PERGUNTA_CONHECIMENTO.test(q.pergunta || '')) { hConh += h; nConh++; } }
    const curiosidadeBits = hMist + 0.5 * hConh; const curiosidade = +(1 - Math.exp(-curiosidadeBits / 2)).toFixed(3);
    // surpresa do capítulo: a fundamentada (bits × plausibilidade), a maior e a média
    const fund = surpresas.map((s) => s.bits * s.plausibilidade); const surpresaMax = fund.length ? Math.max(...fund) : 0;
    const surpresa = +(1 - Math.exp(-surpresaMax / 2.5)).toFixed(3);
    for (const a of arcos) fases[a.objetivo] = a.fase;
    for (const k of Object.keys(PEND)) delete PEND[k]; // o que não casou com um evento (cena da saga, resultado alterado depois) não passa de capítulo
    const reg = { cap, suspense, suspenseBits: +suspenseBits.toFixed(3), curiosidade, curiosidadeBits: +curiosidadeBits.toFixed(3), entropiaPerguntas: +hPerg.toFixed(3), perguntasAbertas: nPerg, entropiaConhecimento: +hConh.toFixed(3), perguntasConhecimento: nConh, entropiaMisterios: +hMist.toFixed(3),
      surpresa, surpresaMaxBits: +surpresaMax.toFixed(3), surpresas, arcos: porArco.slice(0, 12), misterios: mist };
    caps.push(reg); if (caps.length > janela) caps.shift();
    TOT.n++; TOT.surpresas += surpresas.length; TOT.somaBits = +(TOT.somaBits + surpresas.reduce((a, s) => a + s.bits, 0)).toFixed(3); TOT.somaPlaus = +(TOT.somaPlaus + surpresas.reduce((a, s) => a + s.plausibilidade, 0)).toFixed(3);
    { const ks = Object.keys(visto); if (ks.length > 300) for (const k of ks.slice(0, ks.length - 300)) { delete visto[k]; delete fases[k]; } }
    return reg;
  }
  /** Surpresa (bits, fundamentada) por cena do capítulo mais recente. */
  const porCena = (reg, cena) => { const xs = reg.surpresas.filter((s) => s.cena === cena).map((s) => s.bits * s.plausibilidade); return xs.length ? Math.max(...xs) : 0; };
  function exportar() {
    return { capitulos: caps.map((c) => ({ ...c, surpresas: c.surpresas.map((s) => ({ ...s })), arcos: c.arcos.map((a) => ({ ...a })), misterios: c.misterios.map((m) => ({ ...m })) })),
      vetos: VETOS.map((v) => ({ ...v })),
      obra: { capitulos: TOT.n, surpresas: TOT.surpresas, vetos: TOT.vetos, bitsMedios: TOT.surpresas ? +(TOT.somaBits / TOT.surpresas).toFixed(3) : 0, plausibilidadeMedia: TOT.surpresas ? +(TOT.somaPlaus / TOT.surpresas).toFixed(3) : 0 } };
  }
  return exporEstado({ observar, exportar, porCena, avaliarResultado, preverArco: (a) => prever(fases[a], visto[a]), ultimo: () => caps[caps.length - 1] ?? null }, { visto, fases, caps, TOT, VETOS, PEND });
}
