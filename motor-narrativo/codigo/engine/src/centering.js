/**
 * Motor narrativo — v5.40 · P09-E-01: correferência pela teoria do Centering (Grosz, Joshi e Weinstein).
 *
 * Cada frase tem os centros de que fala (Cf), em ordem de proeminência: sujeito, objeto, o resto. O primeiro é o Cp. O
 * Cb da frase é o mais proeminente do Cf anterior que reaparece nela. A transição entre frases é:
 * - CONTINUAR: o Cb se mantém e é o Cp;
 * - RETER: o Cb se mantém, mas não é o Cp;
 * - MUDANÇA SUAVE: o Cb muda e é o Cp;
 * - MUDANÇA BRUSCA: o Cb muda e não é o Cp.
 *
 * Regra de escolha da expressão (`escolherReferencia`): o que continua no centro pode ficar oculto ou virar pronome,
 * desde que nenhum rival do mesmo gênero esteja no Cf anterior. Com rival, ou quando o centro muda, usa-se o nome.
 * Elipse seguida é limitada. `avaliarReferencias` acha pronome ambíguo (dois candidatos do mesmo gênero e o pronome não
 * aponta o Cp anterior) e epíteto repetido numa janela curta ("o mestre de quilha" de novo), com penalidade.
 */
export const TRANSICOES_CENTERING = Object.freeze(['continuar', 'reter', 'mudanca-suave', 'mudanca-brusca']);
export function cbDe(prevCf = [], curCf = []) { return prevCf.find((e) => curCf.includes(e)) ?? null; }
export function transicaoCentering(prevCf, curCf, cbAnterior = undefined) {
  const cb = cbDe(prevCf, curCf); const cp = curCf[0] ?? null; const anterior = cbAnterior === undefined ? prevCf[0] ?? null : cbAnterior;
  if (cb == null) return { cb, cp, transicao: 'mudanca-brusca' };
  const mesmo = anterior == null || cb === anterior;
  return { cb, cp, transicao: mesmo ? (cb === cp ? 'continuar' : 'reter') : cb === cp ? 'mudanca-suave' : 'mudanca-brusca' };
}
const rivais = (ent, prevCf, P) => prevCf.filter((e) => e !== ent && P[e] && P[ent] && P[e].genero === P[ent].genero);
export function escolherReferencia(ent, { prevCf = [], curCf = [], P = {}, elipsesSeguidas = 0, maxElipses = 2, papel = 'sujeito' } = {}) {
  if (!prevCf.includes(ent)) return { forma: 'nome', motivo: 'entidade nova ou que volta: nome' };
  const rv = rivais(ent, prevCf, P);
  if (rv.length && prevCf[0] !== ent) return { forma: 'nome', motivo: `rival do mesmo gênero no centro anterior (${rv.join(', ')})` };
  if (rv.length) return { forma: 'nome', motivo: 'Cp anterior, mas com rival do mesmo gênero: o nome evita a ambiguidade' };
  const { transicao } = transicaoCentering(prevCf, curCf.length ? curCf : [ent]);
  if (transicao === 'continuar' && papel === 'sujeito' && elipsesSeguidas < maxElipses) return { forma: 'oculto', motivo: 'continua no centro, sem rival' };
  return { forma: 'pronome', motivo: transicao === 'continuar' ? 'limite de elipses seguidas' : `transição ${transicao}, sem rival` };
}
export function avaliarReferencias(frases = [], { P = {}, janelaEpiteto = 5 } = {}) {
  const ambiguas = [], epitetos = [], ultimoEpiteto = new Map(); const trans = [];
  frases.forEach((f, i) => {
    const prev = frases[i - 1]?.cf || []; if (i) trans.push(transicaoCentering(prev, f.cf || []).transicao);
    for (const [ent, ref] of Object.entries(f.refs || {})) {
      if (ref === 'pronome' && i) { const cand = prev.filter((e) => P[e]?.genero === P[ent]?.genero); if (cand.length > 1 && prev[0] !== ent) ambiguas.push({ frase: i, ent, candidatos: cand }); }
      if (typeof ref === 'string' && ref.startsWith('epiteto:')) { const ep = ref.slice(8); const ult = ultimoEpiteto.get(ep); if (ult != null && i - ult <= janelaEpiteto) epitetos.push({ frase: i, ent, epiteto: ep, distancia: i - ult }); ultimoEpiteto.set(ep, i); }
    }
  });
  const brusca = trans.filter((t) => t === 'mudanca-brusca').length;
  const penalidade = ambiguas.length * 1 + epitetos.reduce((s, e) => s + (janelaEpiteto + 1 - e.distancia) / janelaEpiteto, 0) + brusca * 0.25;
  return { ambiguas, epitetos, transicoes: trans, penalidade: +penalidade.toFixed(3) };
}
