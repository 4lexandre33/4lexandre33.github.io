/**
 * Motor narrativo — v4.13 · Motor de inferência com justificativa (P03-F, seção 36 da especificação mestra).
 *
 * Fatos são triplas { s, p, o } com estatuto: 'fato' (confirmado), 'inferencia' (concluída por regra), 'hipotese'
 * (suposta por alguém) ou 'possibilidade'. Regras de produção são dados: { id, se: [padrões], entao: padrão, estatuto? },
 * com variáveis `?x`. Encadeamento para frente até o ponto fixo (com limite de iterações), encadeamento para trás com a
 * árvore de prova, e manutenção de verdade: toda conclusão guarda as premissas (ids) de que depende; retirar uma premissa
 * retira, em cascata, só o que dependia dela (e o que ainda tem outra justificativa fica). Conclusão sem premissa é recusada.
 * Uma hipótese nunca vira fato por inferência: o estatuto de uma conclusão é o mais fraco entre as premissas.
 */
const ORDEM = { fato: 3, inferencia: 2, hipotese: 1, possibilidade: 0 };
const fraco = (a, b) => (ORDEM[a] <= ORDEM[b] ? a : b);
const chave = (t) => `${t.s}|${t.p}|${t.o}`;
const ehVar = (x) => typeof x === 'string' && x.startsWith('?');

function unir(padrao, tripla, lig) {
  const r = { ...lig };
  for (const k of ['s', 'p', 'o']) { const v = padrao[k]; if (ehVar(v)) { if (v in r && r[v] !== tripla[k]) return null; r[v] = tripla[k]; } else if (v !== tripla[k]) return null; }
  return r;
}
const val = (x, lig) => (ehVar(x) && x in lig ? lig[x] : x); // variável sem valor continua variável
const instanciar = (padrao, lig) => ({ s: val(padrao.s, lig), p: val(padrao.p, lig), o: val(padrao.o, lig) });

export function criarInferencia({ regras = [], maxIteracoes = 50 } = {}) {
  const fatos = new Map(); // chave → { id, s, p, o, estatuto, justificativas: [{ regra, premissas: [chaves] }] | null (base) }
  let seq = 0; const R = [...regras]; const log = { iteracoes: 0, conclusoes: 0, recusadas: 0, ciclosEvitados: 0 };

  function afirmar(t, estatuto = 'fato', fonte = null) {
    const k = chave(t); const x = fatos.get(k);
    if (x) { if (!x.base) { x.base = true; x.estatuto = estatuto; x.fonte = fonte; } return x; }
    const f = { id: 'f' + ++seq, ...t, estatuto, base: true, fonte, justificativas: [] }; fatos.set(k, f); return f;
  }
  function concluir(t, regra, premissas) {
    if (!premissas.length) { log.recusadas++; return null; } // sem sustentação: recusada
    const k = chave(t); if (premissas.includes(k)) { log.ciclosEvitados++; return null; } // não se justifica por si mesma
    const est = premissas.map((p) => fatos.get(p).estatuto).reduce(fraco, regra.estatuto || 'inferencia');
    const estF = est === 'fato' ? 'inferencia' : est; // concluído nunca é "fato confirmado"
    const x = fatos.get(k);
    if (x) { if (x.justificativas.some((j) => j.regra === regra.id && j.premissas.join() === premissas.join())) return null; x.justificativas.push({ regra: regra.id, premissas }); if (!x.base && ORDEM[estF] > ORDEM[x.estatuto]) x.estatuto = estF; return null; }
    const f = { id: 'f' + ++seq, ...t, estatuto: estF, base: false, justificativas: [{ regra: regra.id, premissas }] }; fatos.set(k, f); log.conclusoes++; return f;
  }
  /** Encadeamento para frente até o ponto fixo (ou o limite de iterações). Devolve as conclusões novas. */
  function inferir() {
    const novas = [];
    for (let it = 0; it < maxIteracoes; it++) {
      log.iteracoes++; let mudou = false;
      for (const r of R) for (const { lig, prem } of casar(r.se)) { const f = concluir(instanciar(r.entao, lig), r, prem); if (f) { novas.push(f); mudou = true; } }
      if (!mudou) return novas;
    }
    return novas; // limite atingido: para com o que tem (sem laço infinito)
  }
  function casar(padroes, lig = {}, prem = [], i = 0) {
    if (i === padroes.length) return [{ lig, prem }];
    const out = []; for (const [k, f] of fatos) { const l = unir(padroes[i], f, lig); if (l) out.push(...casar(padroes, l, [...prem, k], i + 1)); } return out;
  }
  /** Encadeamento para trás: a tripla (com variáveis) pode ser provada? Devolve as provas (árvores de justificativa). */
  function provar(alvo, prof = 0, visitando = new Set()) {
    if (prof > 8) return [];
    const provas = [];
    for (const f of fatos.values()) { const l = unir(alvo, f, {}); if (l && f.base) provas.push({ tripla: { s: f.s, p: f.p, o: f.o }, estatuto: f.estatuto, base: true, lig: l }); }
    for (const r of R) {
      const ligAlvo = {}; let ok = true; for (const k of ['s', 'p', 'o']) { const v = r.entao[k], a = alvo[k]; if (ehVar(v)) { if (!ehVar(a)) ligAlvo[v] = a; } else if (!ehVar(a) && v !== a) ok = false; }
      if (!ok) continue; const kv = r.id + JSON.stringify(ligAlvo); if (visitando.has(kv)) continue; visitando.add(kv);
      let parciais = [{ lig: ligAlvo, sub: [] }];
      for (const pad of r.se) { const nov = []; for (const pc of parciais) for (const pv of provar(instanciar(pad, pc.lig), prof + 1, visitando)) { const l = unir(pad, pv.tripla, pc.lig); if (l) nov.push({ lig: l, sub: [...pc.sub, pv] }); } parciais = nov; if (!parciais.length) break; }
      visitando.delete(kv);
      for (const pc of parciais) { const t = instanciar(r.entao, pc.lig); provas.push({ tripla: t, estatuto: pc.sub.map((x) => x.estatuto).reduce(fraco, r.estatuto || 'inferencia'), base: false, regra: r.id, premissas: pc.sub }); }
    }
    return provas;
  }
  /** Manutenção de verdade: retira uma premissa base e, em cascata, as conclusões que perderam toda justificativa. */
  function retirar(t) {
    const k = chave(t); const f = fatos.get(k); if (!f) return [];
    if (f.justificativas.length) { f.base = false; f.fonte = null; return []; } // ainda tem justificativa por regra: deixa de ser base, mas fica
    const fora = [k]; fatos.delete(k);
    for (let mudou = true; mudou;) { mudou = false;
      for (const [kk, x] of fatos) { if (x.base) continue; const antes = x.justificativas.length; x.justificativas = x.justificativas.filter((j) => j.premissas.every((p) => fatos.has(p))); if (!x.justificativas.length) { fatos.delete(kk); fora.push(kk); mudou = true; } else if (x.justificativas.length !== antes) mudou = true; } }
    return fora;
  }
  const consultar = (padrao) => [...fatos.values()].filter((f) => unir(padrao, f, {}));
  const justificativa = (t) => { const f = fatos.get(chave(t)); if (!f) return null; return { ...f, premissas: f.justificativas.map((j) => ({ regra: j.regra, de: j.premissas.map((p) => { const x = fatos.get(p); return x && { s: x.s, p: x.p, o: x.o, estatuto: x.estatuto }; }) })) }; };
  return { afirmar, inferir, provar, retirar, consultar, justificativa, regras: R, adicionarRegra: (r) => R.push(r), get fatos() { return [...fatos.values()]; }, log };
}

/** Fatos do núcleo como triplas confirmadas (quem sabe o quê, quem tem o quê, onde está, relações). */
export function fatosDoNucleo(nucleo) {
  const E = nucleo.estadoInterno; const nome = (id) => nucleo.entidadePorId(id)?.nome || id; const out = [];
  for (const [f, ids] of Object.entries(E.saber)) for (const id of ids) out.push({ s: nome(id), p: 'sabe', o: f });
  for (const [obj, dono] of Object.entries(E.posse)) out.push({ s: nome(dono), p: 'tem', o: nome(obj) });
  for (const [p, l] of Object.entries(E.local)) out.push({ s: nome(p), p: 'esta_em', o: nome(l) });
  for (const [f, ids] of Object.entries(E.cre)) for (const id of ids) out.push({ s: nome(id), p: 'cre', o: f, estatuto: 'hipotese' });
  return out;
}
/** Regras de senso comum da história (dados): quem está no mesmo lugar pode ter visto; quem sabe pode contar. */
export const REGRAS_BASE = [
  { id: 'mesmo_lugar', se: [{ s: '?a', p: 'esta_em', o: '?l' }, { s: '?b', p: 'esta_em', o: '?l' }], entao: { s: '?a', p: 'pode_ver', o: '?b' }, estatuto: 'possibilidade' },
  { id: 'pode_contar', se: [{ s: '?a', p: 'sabe', o: '?f' }, { s: '?a', p: 'pode_ver', o: '?b' }], entao: { s: '?b', p: 'pode_saber', o: '?f' }, estatuto: 'possibilidade' },
];
