/**
 * Motor narrativo — v5.43 · P11-F-01: calibração com textos reais, não só com estragos.
 *
 * A calibração antiga só perguntava se cada dimensão distingue o capítulo do motor de uma versão estragada dele. Esta
 * pergunta também se a dimensão distingue prosa humana (os trechos de Machado em
 * docs/desenvolvimento/validacao/prosa-humana.json) de prosa do motor, dando nota maior à humana.
 * - `auc(pos, neg)`: probabilidade de um positivo ter nota maior que um negativo (empate conta meio).
 * - `medirDialogoTexto(texto)`: medidas de diálogo que não dependem de metadados. São elas: a proporção de falas, a
 *   proporção de perguntas respondidas pela fala seguinte, o tamanho médio da fala, a variedade de verbos de elocução e
 *   a parte de falas com narração junto (" — disse ela" ou ", disse ela", o jeito de Machado).
 * - `calibrarComProsaHumana({ humanos, motor, avaliar })` mede a AUC humano × motor de cada medida da naturalidade e de
 *   cada medida de diálogo e revê os pesos: o peso novo é o antigo × (0,5 + 1,5 · max(0, 2·AUC − 1)), renormalizado
 *   para a mesma soma. Medida que não separa humano de motor perde peso; a que separa ganha.
 *   Devolve as AUCs antes e depois e os pesos revistos.
 * Nada fica no módulo; os pesos revistos só valem quando são passados explicitamente (avaliarQualidade(…, { pesos })).
 */
export function auc(pos = [], neg = []) {
  if (!pos.length || !neg.length) return 0.5; let s = 0;
  for (const p of pos) for (const n of neg) s += p > n ? 1 : p === n ? 0.5 : 0;
  return +(s / (pos.length * neg.length)).toFixed(4);
}
const VERBOS_FALA = /\b(disse|respondeu|perguntou|replicou|acudiu|tornou|continuou|murmurou|exclamou|retorquiu|insistiu|concluiu|falou|gritou|sussurrou|explicou|interrompeu|emendou|observou|acrescentou)\b/giu;
export function medirDialogoTexto(texto) {
  const linhas = String(texto).split(/\n+/).map((l) => l.trim()).filter(Boolean); const falas = linhas.map((l, i) => ({ l, i })).filter((x) => /^—/.test(x.l));
  if (!falas.length) return { proporcaoFalas: 0, respondidas: null, tamanhoFala: 0, variedadeVerbos: 0, comNarracao: 0, falas: 0 };
  const perg = falas.filter((f) => /\?/.test(f.l.split(/ — /)[0])); const resp = perg.filter((f) => /^—/.test(linhas[f.i + 1] || ''));
  const verbos = falas.flatMap((f) => (f.l.match(VERBOS_FALA) || []).map((v) => v.toLowerCase()));
  const tam = falas.reduce((s, f) => s + f.l.replace(/ — .*$/, '').split(/\s+/).length - 1, 0) / falas.length;
  return { proporcaoFalas: +(falas.length / linhas.length).toFixed(3), respondidas: perg.length ? +(resp.length / perg.length).toFixed(3) : null, tamanhoFala: +tam.toFixed(2), variedadeVerbos: verbos.length ? +(new Set(verbos).size / verbos.length).toFixed(3) : 0, comNarracao: +(falas.filter((f) => / — \p{Ll}/u.test(f.l) || new RegExp(VERBOS_FALA.source, 'iu').test(f.l)).length / falas.length).toFixed(3), falas: falas.length };
}
const revisar = (antigos, aucs) => { const bruto = Object.fromEntries(Object.entries(antigos).map(([k, p]) => [k, p * (0.5 + 1.5 * Math.max(0, 2 * (aucs[k] ?? 0.5) - 1))])); const s0 = Object.values(antigos).reduce((a, b) => a + b, 0), s1 = Object.values(bruto).reduce((a, b) => a + b, 0) || 1; return Object.fromEntries(Object.entries(bruto).map(([k, v]) => [k, +((v * s0) / s1).toFixed(3)])); };
/**
 * humanos, motor: textos. avaliar(texto, { pesos }) → { base, itens: [{ medida, nota }] } (a naturalidade: avaliarQualidade).
 * pesosAntigos: { medida: peso }.
 */
export function calibrarComProsaHumana({ humanos = [], motor = [], avaliar, pesosAntigos }) {
  const qh = humanos.map((t) => avaliar(t)), qm = motor.map((t) => avaliar(t));
  const nota = (q, k) => q.itens.find((i) => i.medida === k)?.nota ?? 0;
  const aucMedidas = Object.fromEntries(Object.keys(pesosAntigos).map((k) => [k, auc(qh.map((q) => nota(q, k)), qm.map((q) => nota(q, k)))]));
  const pesos = revisar(pesosAntigos, aucMedidas);
  const aucAntes = auc(qh.map((q) => q.base), qm.map((q) => q.base));
  const aucDepois = auc(humanos.map((t) => avaliar(t, { pesos }).base), motor.map((t) => avaliar(t, { pesos }).base));
  // diálogo: só trechos com falas; a direção de cada medida é a dos humanos (mais perto da mediana humana = melhor)
  const dh = humanos.map(medirDialogoTexto).filter((d) => d.falas >= 3), dm = motor.map(medirDialogoTexto).filter((d) => d.falas >= 3);
  const mediana = (a) => { const b = [...a].sort((x, y) => x - y); return b.length ? b[Math.floor(b.length / 2)] : 0; };
  const dialogo = {};
  for (const k of ['proporcaoFalas', 'respondidas', 'tamanhoFala', 'variedadeVerbos', 'comNarracao']) {
    const vh = dh.map((d) => d[k]).filter((x) => x != null), vm = dm.map((d) => d[k]).filter((x) => x != null); const md = mediana(vh);
    dialogo[k] = { humano: +mediana(vh).toFixed(3), motor: +mediana(vm).toFixed(3), auc: auc(vh.map((x) => -Math.abs(x - md)), vm.map((x) => -Math.abs(x - md))) };
  }
  return { aucMedidas, pesos, naturalidade: { aucAntes, aucDepois }, dialogo, amostras: { humanos: humanos.length, motor: motor.length, humanosComFala: dh.length, motorComFala: dm.length } };
}
