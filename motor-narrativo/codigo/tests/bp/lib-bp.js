/** Histórias compartilhadas pelos testes do programa BP (geradas uma vez por arquivo). */
import { escreverProcedural } from '../../engine/src/procedural/planejador.js';
import { fichaEmMassa } from '../../tools/blocos/relatorio-final-bl.mjs';
export const TONS6 = ['aventura', 'drama', 'terror', 'romance', 'misterio', 'comedia'];
export const fichaBP = (s) => ({ ...fichaEmMassa(s), tom: TONS6[s % 6] });
export const historias = (n, inicio = 1) => Array.from({ length: n }, (_, i) => { const s = inicio + i; const f = fichaBP(s); return { s, f, r: escreverProcedural(f, { fanfic: s % 2 === 0 ? { origem: 'o mundo de antes', universo: 'aquele mundo' } : false }) }; });
