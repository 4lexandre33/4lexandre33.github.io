/**
 * Motor narrativo — v5.42 · P09-D-02: gramática ponderada (PCFG) para escolher estruturas.
 * As regras reescrevem categorias até chegar a lugares (SUJ, V, OBJ, ADJ, ADV, LOC, TEMPO), nunca a palavras. As
 * palavras vêm do frame da frase (quem, verbo, objeto…), então a gramática escolhe a ordem e a forma, e nenhuma palavra
 * aparece fora de um lugar. Regra com terminal solto é recusada na criação.
 * As probabilidades são normalizadas por lado esquerdo, e `estimar` as tira de um banco de árvores (máxima
 * verossimilhança, com suavização de Laplace sobre as regras conhecidas).
 * `escolherEstrutura(frame)` pesa as derivações possíveis pela probabilidade e descarta as que pedem um lugar que o
 * frame não preenche. Com `rnd`, sorteia proporcionalmente à probabilidade; sem `rnd`, fica com a mais provável.
 */
export const LUGARES = Object.freeze(['SUJ', 'V', 'OBJ', 'ADJ', 'ADV', 'LOC', 'TEMPO']);
const ehLugar = (x) => LUGARES.includes(x);
export function criarPCFG(regras = []) {
  const R = regras.map((r) => ({ esq: r.esq, dir: [...r.dir], peso: r.peso ?? 1 }));
  const cats = new Set(R.map((r) => r.esq));
  for (const r of R) for (const x of r.dir) if (!ehLugar(x) && !cats.has(x)) throw new Error(`regra ${r.esq} → ${r.dir.join(' ')}: "${x}" não é categoria nem lugar (palavra solta)`);
  const porEsq = {}; for (const r of R) (porEsq[r.esq] ||= []).push(r);
  for (const lista of Object.values(porEsq)) { const t = lista.reduce((s, r) => s + r.peso, 0); for (const r of lista) r.p = r.peso / t; }
  function derivacoes(sim, prof = 0) {
    if (ehLugar(sim)) return [{ folhas: [sim], p: 1, regras: [] }]; if (prof > 8) return [];
    const out = [];
    for (const r of porEsq[sim] || []) {
      let parciais = [{ folhas: [], p: r.p, regras: [`${r.esq} → ${r.dir.join(' ')}`] }];
      for (const x of r.dir) { const sub = derivacoes(x, prof + 1); const nov = []; for (const a of parciais) for (const b of sub) nov.push({ folhas: [...a.folhas, ...b.folhas], p: a.p * b.p, regras: [...a.regras, ...b.regras] }); parciais = nov; }
      out.push(...parciais);
    }
    return out;
  }
  return {
    regras: () => R.map((r) => ({ esq: r.esq, dir: [...r.dir], p: +r.p.toFixed(4) })),
    derivacoes: (sim = 'S') => derivacoes(sim),
    /** probabilidade de uma estrutura (lista de lugares), somando as derivações que a produzem */
    probabilidade(folhas, sim = 'S') { return derivacoes(sim).filter((d) => d.folhas.join(' ') === folhas.join(' ')).reduce((s, d) => s + d.p, 0); },
    escolherEstrutura(frame, { rnd = null, sim = 'S' } = {}) {
      const ok = derivacoes(sim).filter((d) => d.folhas.every((f) => frame[f] != null) && ['SUJ', 'V'].every((x) => !frame[x] || d.folhas.includes(x)) && Object.keys(frame).filter((k) => frame[k] != null).every((k) => d.folhas.includes(k)));
      if (!ok.length) return null; const tot = ok.reduce((s, d) => s + d.p, 0);
      let esc = ok.reduce((m, d) => (d.p > m.p ? d : m)); if (rnd) { let x = rnd() * tot; for (const d of ok) { x -= d.p; if (x <= 0) { esc = d; break; } } }
      const texto = esc.folhas.map((f) => frame[f]).join(' ');
      return { estrutura: esc.folhas, p: esc.p, pRelativa: +(esc.p / tot).toFixed(4), regras: esc.regras, texto: texto.charAt(0).toUpperCase() + texto.slice(1) + '.' };
    },
  };
}
/** Estima as probabilidades a partir de árvores: [{ regras: ['S → SN SV', …] }] ou de listas de regras usadas. */
export function estimarPCFG(arvores = [], { base = [], alfa = 1 } = {}) {
  const cont = new Map(); const chave = (esq, dir) => `${esq} → ${dir.join(' ')}`;
  for (const r of base) cont.set(chave(r.esq, r.dir), { esq: r.esq, dir: r.dir, n: 0 });
  for (const a of arvores) for (const s of a.regras || a) { const [esq, dir] = s.split(' → '); const k = chave(esq, dir.split(' ')); const x = cont.get(k) || { esq, dir: dir.split(' '), n: 0 }; x.n++; cont.set(k, x); }
  return criarPCFG([...cont.values()].map((x) => ({ esq: x.esq, dir: x.dir, peso: x.n + alfa })));
}
