/**
 * Fase 6 · constrói engine/src/dados/colocacoes.js a partir de lexico/combinacoes.txt (só contagens):
 * para cada verbo da prosa, os objetos observados com logDice e frequência, e a distribuição de sentidos dos objetos
 * (para julgar combinações inéditas por herança semântica). Também o sentido dos nomes da prosa (pelo léxico).
 * Uso: node tools/construir-colocacoes.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { VERBOS, NOMES, GESTOS } from '../engine/src/prosa.js';
const L = new URL('../lexico/', import.meta.url);
const txt = readFileSync(new URL('combinacoes.txt', L), 'utf8').split('\n');
const verbos = new Set([...VERBOS.map((v) => v.inf), ...GESTOS.map((g) => g.inf)]);
const cabecas = new Set(NOMES.map((n) => n.s.split(' ')[0]));
const COL = {}, SENT = {}, SENT_NOME = {}; let atual = null;
for (const l of txt) {
  const c = l.split('\t');
  if (c[0] === 'L') { atual = c[2] === 'V' && verbos.has(c[1]) ? c[1] : null; if (c[2] === 'N' && cabecas.has(c[1]) && c[4]) SENT_NOME[c[1]] = c[4]; continue; }
  if (c[0] !== 'R' || !atual || c[1] !== 'objeto') continue;
  const pares = {}; for (const p of c[3].split(' ')) { const [w, cl, f, ld] = p.split('/'); if (cl === 'N') pares[w] = [+ld, +f]; }
  COL[atual] = pares; const s = {}; for (const kv of (c[4] || '').split(' ')) { const [k, v] = kv.split(':'); if (k && v) s[k] = +v; } SENT[atual] = s;
}
const out = `// gerado por tools/construir-colocacoes.mjs a partir de lexico/combinacoes.txt (UD português + Machado de Assis; só contagens)\n// COLOCACOES[verbo][objeto] = [logDice, frequência]; SENTIDO_OBJETO[verbo][sentido] = proporção; SENTIDO_NOME[nome] = sentido\nexport const COLOCACOES = ${JSON.stringify(COL)};\nexport const SENTIDO_OBJETO = ${JSON.stringify(SENT)};\nexport const SENTIDO_NOME = ${JSON.stringify(SENT_NOME)};\n`;
writeFileSync(new URL('../engine/src/dados/colocacoes.js', import.meta.url), out);
console.log('verbos com objetos:', Object.keys(COL).length, 'de', verbos.size, '· pares:', Object.values(COL).reduce((s, x) => s + Object.keys(x).length, 0), '· nomes com sentido:', Object.keys(SENT_NOME).length, 'de', cabecas.size, '·', out.length, 'bytes');
