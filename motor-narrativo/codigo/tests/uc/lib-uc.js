/** Franquias e universos compartilhados pelos testes do programa UC. */
import { readFileSync, readdirSync } from 'node:fs';
import { prepararUniverso } from '../../engine/src/procedural/universo.js';
const RAIZ = new URL('../../', import.meta.url).pathname;
const cache = new Map();
export const franquia = (id) => { if (!cache.has(id)) { const d = `${RAIZ}canone/franquias/${id}/`; const F = {}; for (const f of readdirSync(d)) if (f.endsWith('.json')) F[f.slice(0, -5)] = JSON.parse(readFileSync(d + f, 'utf8')); cache.set(id, F); } return cache.get(id); };
export const op = () => franquia('one-piece');
export const universoOP = (o = {}) => prepararUniverso(op(), { entrada: 'irmao-de-dadan', protagonista: { nome: 'Kaito' }, poder: 'a Mera Mera no Mi', origem: 'o Brasil de 2026', cenas: 5, ...o });
export const RAIZ_UC = RAIZ;
