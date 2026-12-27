// Gera engine/src/dados/gatilhos-g0g1.js e gatilhos-g2.js a partir de canone/gatilhos/*.json (catálogo universal embutido no motor).
// Os gatilhos G3/G4 de cada franquia moram em canone/<franquia>/gatilhos.json e são carregados com a franquia.
import { readFileSync, writeFileSync } from 'node:fs';
const R = new URL('../../', import.meta.url).pathname; const L = (n) => JSON.parse(readFileSync(R + `canone/gatilhos/${n}.json`, 'utf8'));
const cab = '/* Gerado por tools/canone/construir-gatilhos.mjs a partir de canone/gatilhos/ — não editar à mão. Texto escrito para o motor. */\n';
const g0 = L('g0'), g1 = L('g1'), g2 = L('g2');
writeFileSync(R + 'engine/src/dados/gatilhos-g0g1.js', cab + `export const GATILHOS_G0 = ${JSON.stringify(g0)};\nexport const GATILHOS_G1 = ${JSON.stringify(g1)};\n`);
writeFileSync(R + 'engine/src/dados/gatilhos-g2.js', cab + `export const GATILHOS_G2 = ${JSON.stringify(g2)};\n`);
console.log(JSON.stringify({ g0: g0.gatilhos.length, g1: g1.gatilhos.length, g2: g2.gatilhos.length }));
