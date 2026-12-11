// Calcula a faixa humana (percentis 10–90) das medidas de qualidade em trechos de 5.000 palavras.
// Uso: node tools/faixa-humana.mjs livro1.txt livro2.txt ...  (textos em domínio público; não ficam no repositório)
import { readFileSync } from 'node:fs';
import { medirTexto } from '../engine/src/qualidade.js';

const trechos = [];
for (const arq of process.argv.slice(2)) {
  let t = readFileSync(arq, 'utf8').replace(/\r/g, '');
  t = t.replace(/^--/gm, '— ').replace(/([^\n])\n(?=[^\n])/g, '$1 '); // quebra de linha da edição ≠ parágrafo
  const ws = t.split(/(\s+)/);
  let buf = [], n = 0;
  for (const w of ws) { buf.push(w); if (/\S/.test(w)) n++; if (n >= 5000) { trechos.push(buf.join('')); buf = []; n = 0; } }
}
const med = trechos.map(medirTexto);
const chaves = ['rep4', 'rep3', 'mattr', 'tamMedio', 'tamVariacao', 'inicioRep', 'inicioMax', 'eco', 'nomes', 'topo10', 'fala'];
const faixa = {};
for (const k of chaves) {
  const v = med.map((m) => m[k]).sort((a, b) => a - b);
  const p = (q) => v[Math.min(v.length - 1, Math.floor(q * v.length))];
  faixa[k] = [+p(0.1).toFixed(4), +p(0.9).toFixed(4)];
}
console.log(trechos.length, 'trechos');
console.log(JSON.stringify(faixa));
