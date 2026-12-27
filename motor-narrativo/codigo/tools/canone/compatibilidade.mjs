#!/usr/bin/env node
// CA-G01: matriz de compatibilidade dos sistemas de poder entre franquias, gerada de canone/crossover/familias.json.
// Para cada par ordenado (origem → destino) dá a regra padrão (converter, enfraquecer ou proibir) e o motivo.
import { readFileSync, writeFileSync } from 'node:fs';
import { regraDeConversao } from '../../engine/src/canone-crossover.js';
const raiz = new URL('../../', import.meta.url);
const fam = JSON.parse(readFileSync(new URL('canone/crossover/familias.json', raiz), 'utf8'));
const ids = Object.keys(fam.franquias).sort();
const pares = [];
for (const a of ids) for (const b of ids) if (a !== b) pares.push({ origem: a, destino: b, ...regraDeConversao(fam, a, b) });
const cont = pares.reduce((c, p) => ((c[p.regra] = (c[p.regra] || 0) + 1), c), {});
writeFileSync(new URL('canone/crossover/compatibilidade.json', raiz), JSON.stringify({ formato: 1, geradoDe: 'canone/crossover/familias.json', franquias: ids.length, pares: pares.length, contagem: cont, regras: pares }, null, 1) + '\n');
console.log(JSON.stringify({ franquias: ids.length, pares: pares.length, contagem: cont }));
