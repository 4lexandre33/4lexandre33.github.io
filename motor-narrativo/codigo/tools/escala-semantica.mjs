// v5.39 · P16-E-01: roda o modo semântico de 10 a 100.000 capítulos e grava a tabela em docs/desenvolvimento/ESCALA_SEMANTICA.json.
import { writeFileSync } from 'node:fs';
import { simularEmModoSemantico } from '../engine/src/escala-semantica.js';
const r = simularEmModoSemantico({ marcos: [10, 100, 1000, 10000, 100000] });
const saida = { formato: 'motor-narrativo/escala-semantica@1', geradoEm: new Date().toISOString(), node: process.version, maiorTesteRegistrado: r.maior, tabela: r.tabela };
writeFileSync(new URL('../docs/desenvolvimento/ESCALA_SEMANTICA.json', import.meta.url), JSON.stringify(saida, null, 2) + '\n');
console.table(r.tabela);
