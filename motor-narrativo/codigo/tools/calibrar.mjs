/**
 * Fase 7 · calibração da pontuação multidimensional: gera capítulos, estraga cada um de seis jeitos e mede quanto
 * cada dimensão (e a nota total, e o avaliador antigo) distingue o original do estragado (AUC). Grava os pesos
 * calibrados e as AUCs, com versão, em engine/src/dados/calibracao.js.
 * Uso: node tools/calibrar.mjs [sementes=p,gojo,s5,s6] [capitulos=4]
 */
import { writeFileSync } from 'node:fs';
import * as M from '../engine/src/index.js';
import { calibrar, PESOS_INICIAIS } from '../engine/src/pontuacao.js';
const [, , SEM = 'p,gojo,s5,s6', CAPS = 4] = process.argv;
const caps = [];
for (const s of SEM.split(',')) { const o = M.escreverObra({ capitulos: +CAPS, semente: s, experimento: { semRevisao: true } }); caps.push(...o.capitulos); }
let a = 7; const rnd = () => { a = (a * 16807) % 2147483647; return a / 2147483647; };
const r = calibrar(caps, { rnd, pesos: PESOS_INICIAIS });
// validação fora da amostra: outras sementes, pesos congelados (busca 0)
const val = []; for (const s of ['val1', 'val2', 'val3']) val.push(...M.escreverObra({ capitulos: +CAPS, semente: s, experimento: { semRevisao: true } }).capitulos);
let b = 11; const rnd2 = () => { b = (b * 16807) % 2147483647; return b / 2147483647; };
const rv = calibrar(val, { rnd: rnd2, pesos: r.pesosCalibrados, busca: 0 });
r.validacao = Object.fromEntries(Object.entries(rv.auc).map(([e, x]) => [e, { total: x.total, antigo: x.antigo }]));
const versao = `v1 · ${caps.length} capítulos · sementes ${SEM}`;
writeFileSync(new URL('../engine/src/dados/calibracao.js', import.meta.url), `// gerado por tools/calibrar.mjs: discriminação (AUC) de cada dimensão contra seis estragos; pesos por busca em torno\n// da hipótese inicial maximizando o pior AUC (anti-gaming), com validação fora da amostra\nexport const VERSAO_CALIBRACAO = ${JSON.stringify(versao)};\nexport const PESOS_CALIBRADOS = ${JSON.stringify(r.pesosCalibrados)};\nexport const AUC = ${JSON.stringify(r.auc)};\nexport const OBJETIVO = ${JSON.stringify(r.objetivo)};\nexport const VALIDACAO = ${JSON.stringify(r.validacao)};\n`);
console.log(versao); console.table(r.auc); console.log('validação fora da amostra (pesos calibrados)', r.validacao); console.log('pesos calibrados', r.pesosCalibrados, 'objetivo', r.objetivo);
