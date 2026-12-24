/**
 * Motor narrativo — v5.45 · P16-H-01: benchmark literário com prosa humana de referência.
 * `faixasHumanas(trechos)` dá, para cada medida, os percentis 10 e 90 nos trechos de Machado
 * (docs/desenvolvimento/validacao/prosa-humana.json). São usadas as medidas de texto de qualidade.js e as de diálogo
 * de calibracao-humana.js.
 * `compararComHumanos(textos, faixas)` diz, medida a medida, a mediana do motor, se ela cai dentro da faixa humana e,
 * se não cai, para que lado sai. Também dá a fração de medidas dentro da faixa.
 * O relatório por versão vai para docs/desenvolvimento/BENCHMARK_LITERARIO.json (tools/benchmark-literario.mjs), uma
 * entrada por versão do motor, para comparar uma versão com a anterior.
 */
import { medirTexto } from './qualidade.js';
import { medirDialogoTexto } from './calibracao-humana.js';
const MEDIDAS_TEXTO = ['rep4', 'rep3', 'mattr', 'tamMedio', 'tamVariacao', 'inicioRep', 'eco', 'nomes', 'topo10'];
const MEDIDAS_DIALOGO = ['proporcaoFalas', 'tamanhoFala', 'comNarracao'];
const pct = (a, p) => { const b = a.filter((x) => x != null && Number.isFinite(x)).sort((x, y) => x - y); if (!b.length) return null; const i = (b.length - 1) * p; const lo = Math.floor(i), hi = Math.ceil(i); return +(b[lo] + (b[hi] - b[lo]) * (i - lo)).toFixed(3); };
export function medirParaBenchmark(texto) {
  const m = medirTexto(texto); const d = medirDialogoTexto(texto);
  return { ...Object.fromEntries(MEDIDAS_TEXTO.map((k) => [k, m[k]])), ...(d.falas >= 3 ? Object.fromEntries(MEDIDAS_DIALOGO.map((k) => [k, d[k]])) : {}) };
}
export function faixasHumanas(trechos = []) {
  const M = trechos.map((t) => medirParaBenchmark(typeof t === 'string' ? t : t.texto));
  return Object.fromEntries([...MEDIDAS_TEXTO, ...MEDIDAS_DIALOGO].map((k) => { const v = M.map((x) => x[k]); return [k, { p10: pct(v, 0.1), mediana: pct(v, 0.5), p90: pct(v, 0.9), n: v.filter((x) => x != null).length }]; }));
}
export function compararComHumanos(textos = [], faixas) {
  const M = textos.map(medirParaBenchmark); const por = {};
  for (const [k, f] of Object.entries(faixas)) {
    const med = pct(M.map((x) => x[k]), 0.5); if (med == null || f.p10 == null) { por[k] = { motor: med, humano: f, dentro: null }; continue; }
    por[k] = { motor: med, humano: [f.p10, f.p90], dentro: med >= f.p10 && med <= f.p90, lado: med < f.p10 ? 'abaixo' : med > f.p90 ? 'acima' : null };
  }
  const val = Object.values(por).filter((x) => x.dentro != null);
  return { medidas: por, dentro: val.filter((x) => x.dentro).length, total: val.length, fracaoDentro: val.length ? +(val.filter((x) => x.dentro).length / val.length).toFixed(3) : 0 };
}
