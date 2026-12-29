/** Motor de blocos — BL-B06: a biblioteca inteira, escrita pelo Claude para o motor (ramificações, conexões e vinculações nos próprios blocos). */
import { BLOCOS_MOLDURA } from './biblioteca-moldura.js';
import { BLOCOS_CENA } from './biblioteca-cena.js';
import { BLOCOS_DESFECHO } from './biblioteca-desfecho.js';
import { BLOCOS_SEQUELA } from './biblioteca-sequela.js';
import { BLOCOS_VIRADAS } from './biblioteca-viradas.js';
export const BIBLIOTECA_BLOCOS = Object.freeze([...BLOCOS_MOLDURA, ...BLOCOS_CENA, ...BLOCOS_DESFECHO, ...BLOCOS_SEQUELA, ...BLOCOS_VIRADAS]);
export const FAMILIAS_DA_BIBLIOTECA = Object.freeze({ moldura: BLOCOS_MOLDURA, cena: BLOCOS_CENA, desfecho: BLOCOS_DESFECHO, sequela: BLOCOS_SEQUELA, viradas: BLOCOS_VIRADAS });
