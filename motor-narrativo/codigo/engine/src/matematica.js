/**
 * Motor narrativo — v4.1 · utilidades numéricas seguras (P15-B, seção 121).
 * Máximo e mínimo sem espalhar argumentos (Math.max(...lista) estoura a pilha com listas grandes), normalização que
 * trata NaN/infinito/lista vazia, e softmax numericamente estável (seção 107) que dá probabilidade zero a inválidos.
 */
/** P15-B-01: número finito ou o padrão (NaN, ±Infinity e não-número viram `d`). */
export const finito = (x, d = 0) => (typeof x === 'number' && Number.isFinite(x) ? x : d);
/** P15-B-01: finito e dentro de [a, b]; o inválido vira `d` (por padrão, o piso). */
export const prender = (x, a = 0, b = 1, d = a) => Math.max(a, Math.min(b, finito(x, d)));
export function maxDe(lista, vazio = -Infinity) { let m = vazio, achou = false; for (const v of lista) if (Number.isFinite(v) && (!achou || v > m)) { m = v; achou = true; } return m; }
export function minDe(lista, vazio = Infinity) { let m = vazio, achou = false; for (const v of lista) if (Number.isFinite(v) && (!achou || v < m)) { m = v; achou = true; } return m; }
export function normalizar(v) { const f = v.map((x) => (Number.isFinite(x) ? x : 0)); const mn = minDe(f, 0), mx = maxDe(f, 0); return mx - mn < 1e-12 ? f.map(() => 0) : f.map((x) => (x - mn) / (mx - mn)); }
/** Softmax estável: utilidades inválidas (NaN, ±∞ ou marcadas como -Infinity) recebem probabilidade 0; temperatura > 0. */
export function softmax(util, temperatura = 1) {
  const T = Number.isFinite(temperatura) && temperatura > 0 ? temperatura : 1;
  const ok = util.map((u) => Number.isFinite(u)); const m = maxDe(util.filter((_, i) => ok[i]), NaN);
  if (!Number.isFinite(m)) return util.map(() => 0);
  const e = util.map((u, i) => (ok[i] ? Math.exp((u - m) / T) : 0)); const s = e.reduce((a, x) => a + x, 0);
  return s > 0 ? e.map((x) => x / s) : util.map(() => 0);
}
/** Sorteio por probabilidades (já normalizadas), determinístico pelo rnd dado; -1 se nenhuma é positiva. */
export function sortear(probs, rnd) { const s = probs.reduce((a, x) => a + (x > 0 ? x : 0), 0); if (!(s > 0)) return -1; let r = rnd() * s; for (let i = 0; i < probs.length; i++) { if (probs[i] > 0) { r -= probs[i]; if (r <= 0) return i; } } return probs.findLastIndex((x) => x > 0); }
