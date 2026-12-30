/** Motor procedural — os núcleos das 226 funções, juntos (BP-B03 a BP-B07), com os núcleos a mais das funções frequentes. */
import { NUCLEOS_1 } from './nucleos-1.js';
import { NUCLEOS_2 } from './nucleos-2.js';
import { NUCLEOS_3 } from './nucleos-3.js';
import { NUCLEOS_4 } from './nucleos-4.js';
import { NUCLEOS_5 } from './nucleos-5.js';
import { NUCLEOS_FREQUENTES } from './nucleos-6.js';
import { NUCLEOS_ENTIDADES_1 } from './nucleos-entidades-1.js';
import { NUCLEOS_ENTIDADES_2 } from './nucleos-entidades-2.js';
const base = { ...NUCLEOS_1, ...NUCLEOS_2, ...NUCLEOS_3, ...NUCLEOS_4, ...NUCLEOS_5, ...NUCLEOS_ENTIDADES_1, ...NUCLEOS_ENTIDADES_2 }; /* EN: as 60 funções de entidades */
export const NUCLEOS = Object.freeze(Object.fromEntries(Object.entries(base).map(([k, v]) => [k, Object.freeze([...v, ...(NUCLEOS_FREQUENTES[k] || [])])])));
export const GRUPOS_DE_NUCLEOS = Object.freeze({ B03: NUCLEOS_1, B04: NUCLEOS_2, B05: NUCLEOS_3, B06: NUCLEOS_4, B07: NUCLEOS_5 });
export const GRUPOS_DE_NUCLEOS_ENTIDADES = Object.freeze({ EN1: NUCLEOS_ENTIDADES_1, EN2: NUCLEOS_ENTIDADES_2 });
