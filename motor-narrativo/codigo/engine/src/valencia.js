/**
 * v5.31 · KB-B-01: valência e frames verbais. Junta a regência escrita à mão em `sintaxe.VALENCIA` (que manda quando
 * existe) com a valência medida nas bases (`dados/valencias.js`, gerado de lexico/combinacoes.txt, só contagens).
 * Frames: intransitivo, transitivo direto, transitivo indireto, bitransitivo, ligacao.
 */
import { VALENCIA } from './sintaxe.js';
import { VALENCIAS_CORPUS } from './dados/valencias.js';
export const FRAMES_VERBAIS = Object.freeze(['intransitivo', 'transitivo direto', 'transitivo indireto', 'bitransitivo', 'ligacao']);
/** valenciaDe(lema) → { lema, frame, regencias: [{ prep, p }], transitivo, fonte: 'curada'|'corpus'|'curada+corpus' } | null */
export function valenciaDe(lema0) {
  const lema = String(lema0 || '').replace(/-se$/, ''); const c = VALENCIAS_CORPUS[lema]; const m = VALENCIA[lema];
  if (!c && !m) return null;
  if (!m) return { lema, frame: c.frame, regencias: c.regencias, transitivo: c.transitivo, n: c.n, fonte: 'corpus' };
  const preps = Object.entries(m).filter(([k, v]) => typeof v === 'string' && k !== 'pronominal').map(([, v]) => v);
  const frameM = m.predicativo ? 'ligacao' : m.obj && preps.length ? 'bitransitivo' : m.obj ? 'transitivo direto' : preps.length ? 'transitivo indireto' : (c?.frame ?? 'intransitivo');
  const regencias = [...new Set(preps)].map((prep) => ({ prep, p: c?.regencias.find((x) => x.prep === prep)?.p ?? null }));
  return { lema, frame: frameM, regencias, transitivo: c?.transitivo ?? null, n: c?.n ?? null, fonte: c ? 'curada+corpus' : 'curada', ...(c && c.frame !== frameM ? { frameCorpus: c.frame } : {}) };
}
export const verbosComValencia = () => Object.keys(VALENCIAS_CORPUS);
