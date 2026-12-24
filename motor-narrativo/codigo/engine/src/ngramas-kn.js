/**
 * Motor narrativo — v5.42 · P09-D-01: n-gramas com Kneser-Ney modificado (Chen e Goodman) para escolher realizações.
 * Ordem configurável (padrão 4), interpolado. Cada ordem tem três descontos (D1, D2, D3+), estimados das próprias
 * contagens: Y = n1/(n1+2·n2), Dk = k − (k+1)·Y·n(k+1)/nk.
 * A ordem mais alta usa contagens reais; as mais baixas usam contagens de continuação (em quantos contextos diferentes
 * a sequência aparece). A base é uniforme sobre o vocabulário mais <unk>, então nenhuma palavra tem probabilidade
 * zero, e a soma sobre o vocabulário é 1.
 * `perplexidade(texto)` mede o modelo num corpus de validação. `melhor(alternativas)` escolhe a realização mais
 * provável. Cada modelo é uma instância própria; nada fica guardado no módulo.
 */
const tok = (s) => s.toLowerCase().replace(/[“”«»]/g, '"').match(/[\p{L}]+(?:-[\p{L}]+)*|[.,;:!?—]/gu) || [];
export const frasesDe = (texto) => texto.split(/(?<=[.!?])\s+|\n+/).map((s) => s.trim()).filter(Boolean);
const add = (m, k, c = 1) => m.set(k, (m.get(k) || 0) + c);
function descontos(contagens) {
  const n = [0, 0, 0, 0, 0]; for (const c of contagens.values()) if (c <= 4) n[c]++;
  if (!n[1] || !n[2]) return [0, 0.5, 0.75, 0.9];
  const Y = n[1] / (n[1] + 2 * n[2]); const d = (k, nk, nk1) => (nk ? Math.max(0.05, Math.min(k, k - (k + 1) * Y * (nk1 / nk))) : 0.75);
  return [0, d(1, n[1], n[2]), d(2, n[2], n[3] || 1), d(3, n[3] || 1, n[4] || 1)];
}
export function criarModeloKN({ ordem = 4 } = {}) {
  const N = Math.max(1, ordem); const top = new Map(); let E = null;
  const marcar = (s) => [...Array(N - 1).fill('<s>'), ...tok(s), '</s>'];
  function preparar() {
    // C[k]: contagens da ordem k (k = N: reais; k < N: continuação N1+(• seq))
    const C = []; C[N] = top;
    for (let k = N - 1; k >= 1; k--) { C[k] = new Map(); for (const key of C[k + 1].keys()) add(C[k], key.split(' ').slice(1).join(' ')); }
    const ctx = [], ctxN = [], D = []; const vocab = new Set();
    for (let k = 1; k <= N; k++) {
      ctx[k] = new Map(); ctxN[k] = [new Map(), new Map(), new Map()];
      for (const [key, c] of C[k]) { const p = key.split(' '); if (k === 1) vocab.add(key); const h = p.slice(0, -1).join(' '); add(ctx[k], h, c); const i = Math.min(c, 3) - 1; ctxN[k][i].set(h, (ctxN[k][i].get(h) || 0) + 1); }
      D[k] = descontos(C[k]);
    }
    E = { C, ctx, ctxN, D, V: vocab.size + 1 };
  }
  const desc = (D, c) => (c <= 0 ? 0 : c >= 3 ? D[3] : D[c]);
  function prob(hist, w) {
    if (!E) preparar(); let p = 1 / E.V;
    for (let k = 1; k <= N; k++) {
      const h = hist.slice(hist.length - (k - 1)).join(' '); const hk = k === 1 ? '' : h; const tot = E.ctx[k].get(hk) || 0; if (!tot) continue;
      const c = E.C[k].get(k === 1 ? w : hk + ' ' + w) || 0; const D = E.D[k];
      const gama = (D[1] * (E.ctxN[k][0].get(hk) || 0) + D[2] * (E.ctxN[k][1].get(hk) || 0) + D[3] * (E.ctxN[k][2].get(hk) || 0)) / tot;
      p = Math.max(c - desc(D, c), 0) / tot + gama * p;
    }
    return p;
  }
  return {
    ordem: N,
    treinar(texto) { let n = 0; for (const s of frasesDe(texto)) { const w = marcar(s); if (w.length < N + 1) continue; n++; for (let i = N - 1; i < w.length; i++) add(top, w.slice(i - N + 1, i + 1).join(' ')); } E = null; return n; },
    /** contagens prontas (formato de lexico/ngramas.txt: "n\tseq\tcontagem"); só a ordem mais alta do modelo é usada */
    carregar(texto) { let n = 0; for (const l of texto.split('\n')) { if (!l || l[0] === '#') continue; const [o, k, c] = l.split('\t'); if (+o === N) { add(top, k, +c); n++; } } E = null; return n; },
    prob: (hist, w) => prob(hist, w),
    logprob(frase) { const w = marcar(frase); let s = 0; for (let i = N - 1; i < w.length; i++) s += Math.log(prob(w.slice(i - N + 1, i), w[i])); return { soma: s, n: w.length - (N - 1) }; },
    pontuar(frase) { const r = this.logprob(frase); return r.soma / Math.max(1, r.n); },
    perplexidade(texto) { let s = 0, n = 0; for (const f of frasesDe(texto)) { const r = this.logprob(f); s += r.soma; n += r.n; } return n ? Math.exp(-s / n) : Infinity; },
    melhor(alternativas) { let m = null, ms = -Infinity; for (const a of alternativas) { if (!a) continue; const x = this.pontuar(a); if (x > ms) { ms = x; m = a; } } return m; },
    descontos: () => { if (!E) preparar(); return Object.fromEntries(E.D.map((d, k) => [k, d && d.slice(1).map((x) => +x.toFixed(3))]).filter(([, d]) => d)); },
    vocabulario: () => { if (!E) preparar(); return E.V - 1; },
  };
}
/** Perplexidade de qualquer modelo com `pontuar` (média de log-prob por palavra, contando o fim da frase). */
export function perplexidadeDe(modelo, texto) { let s = 0, n = 0; for (const f of frasesDe(texto)) { const w = tok(f).length + 1; s += modelo.pontuar(f) * w; n += w; } return n ? Math.exp(-s / n) : Infinity; }
