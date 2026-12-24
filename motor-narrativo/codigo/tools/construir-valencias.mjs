/**
 * v5.31 · KB-B-01: valência e frames verbais a partir das bases existentes (lexico/combinacoes.txt, contagens de
 * dependências do UD e de Machado de Assis). Para cada um dos verbos mais usados, conta:
 * - quanto ele aparece com objeto direto;
 * - com cada preposição (regência);
 * - com objeto indireto e com predicativo.
 * Daí sai o frame verbal: intransitivo, transitivo direto, transitivo indireto, bitransitivo ou de ligação.
 * Só contagens entram no motor (CLAUDE.md).
 * Uso: node tools/construir-valencias.mjs [quantos=600] → engine/src/dados/valencias.js
 */
import { readFileSync, writeFileSync } from 'node:fs';
const N = Number(process.argv[2] || 600);
const PREPS = new Set(['a', 'de', 'em', 'com', 'para', 'por', 'sobre', 'contra', 'até', 'entre', 'sem']);
const linhas = readFileSync(new URL('../lexico/combinacoes.txt', import.meta.url), 'utf8').split('\n');
const verbos = []; let atual = null;
for (const l of linhas) {
  if (l.startsWith('L\t')) { const [, lema, cls, n] = l.split('\t'); atual = cls === 'V' && /^[a-zà-ú]+r$/.test(lema) ? { lema, n: +n, rel: {} } : null; if (atual) verbos.push(atual); continue; }
  if (atual && l.startsWith('R\t')) { const [, rel, n, , sent = ''] = l.split('\t'); atual.rel[rel] = +n; atual.sent ||= {}; atual.sent[rel] = Object.fromEntries(sent.split(' ').filter(Boolean).map((x) => { const i = x.lastIndexOf(':'); return [x.slice(0, i), +x.slice(i + 1)]; })); }
}
verbos.sort((a, b) => b.n - a.n || a.lema.localeCompare(b.lema));
const r3 = (x) => +x.toFixed(3);
const saida = {};
for (const v of verbos.slice(0, N)) {
  const p = (k) => (v.rel[k] || 0) / v.n;
  const transitivo = r3(p('objeto')); const indireto = r3(p('objeto indireto')); const predicativo = r3(p('predicativo') + p('liga a'));
  /* em/por/durante com complemento de lugar ou tempo é adjunto (circunstância), não regência */
  const adjunto = (prep) => ['em', 'por'].includes(prep) && ((v.sent[`prep:${prep}`]?.['noun.location'] || 0) + (v.sent[`prep:${prep}`]?.['noun.time'] || 0) + (v.sent[`prep:${prep}`]?.['nome próprio'] || 0)) >= 0.35;
  const regencias = Object.entries(v.rel).filter(([k]) => k.startsWith('prep:') && PREPS.has(k.slice(5))).map(([k, n]) => ({ prep: k.slice(5), p: r3(n / v.n) })).filter((x) => x.p >= 0.06 && !adjunto(x.prep)).sort((a, b) => b.p - a.p).slice(0, 3);
  const topo = regencias[0]?.p || 0; const direto = transitivo >= 0.1 && transitivo >= topo * 0.8;
  const frame = predicativo >= 0.15 ? 'ligacao' : direto && (indireto >= 0.008 || regencias.some((x) => x.prep === 'a' && x.p >= 0.1)) ? 'bitransitivo' : direto ? 'transitivo direto' : topo >= 0.12 || regencias.some((x) => x.prep === 'de' && x.p >= 0.08) ? 'transitivo indireto' : 'intransitivo';
  saida[v.lema] = { n: v.n, frame, transitivo, indireto, predicativo, regencias };
}
// v5.47 · P15-A-01: o arquivo é dividido em dois (nenhum arquivo do motor passa de 60 KB); a ordem das chaves se mantém
{ const alvo = process.argv[3] || new URL('../engine/src/dados/valencias.js', import.meta.url).pathname; const alvo2 = alvo.replace(/\.js$/, '-2.js');
  const ks = Object.keys(saida); const meio = Math.ceil(ks.length / 2); const p1 = Object.fromEntries(ks.slice(0, meio).map((k) => [k, saida[k]])), p2 = Object.fromEntries(ks.slice(meio).map((k) => [k, saida[k]]));
  const cab = '// gerado por tools/construir-valencias.mjs a partir de lexico/combinacoes.txt (só contagens) — não editar à mão\n';
  writeFileSync(alvo2, `${cab}export const VALENCIAS_CORPUS_2 = ${JSON.stringify(p2)};\n`);
  writeFileSync(alvo, `${cab}import { VALENCIAS_CORPUS_2 } from './valencias-2.js';\nexport const VALENCIAS_CORPUS = Object.assign(${JSON.stringify(p1)}, VALENCIAS_CORPUS_2);\n`); }
if (!process.argv[3]) console.log(JSON.stringify({ verbos: Object.keys(saida).length, porFrame: Object.values(saida).reduce((a, x) => ({ ...a, [x.frame]: (a[x.frame] || 0) + 1 }), {}) }));
