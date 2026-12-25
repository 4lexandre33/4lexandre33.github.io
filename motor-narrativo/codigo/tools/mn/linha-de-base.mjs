/**
 * MN-A01 · linha de base: refaz na versão atual os ensaios da auditoria v5.46 (seção "Geração real medida" do prompt)
 * e registra, por capítulo, palavras do corpo, repetição literal de frases, hash e retomada. Compara com a tabela da
 * auditoria e grava docs/desenvolvimento/mn/LINHA_DE_BASE.json. `--casos a,b` roda só alguns casos.
 */
import { writeFileSync, readFileSync, existsSync } from 'node:fs';
import { pacoteMaresDeVidro } from './fixtures.mjs';
const RAIZ = new URL('../../', import.meta.url).pathname;
const M = await import(RAIZ + 'engine/src/index.js');
export const SEMENTE = 'auditoria-546';
// tabela da auditoria: [universo, piso, capítulos, mínimo, média, máximo, atingiram, repetição %]
export const AUDITORIA = {
  'jujutsu-5000': ['jujutsu', 5000, 24, 4896, 5122, 5318, 18, 6.7], 'ilhas-de-sal-5000': ['ilhas-de-sal', 5000, 12, 4863, 5207, 5437, 11, 2.3],
  'jujutsu-10000': ['jujutsu', 10000, 6, 7329, 7682, 8115, 0, 2.2], 'ilhas-de-sal-10000': ['ilhas-de-sal', 10000, 6, 7438, 7715, 7998, 0, 1.8],
  'mares-5000': ['mares', 5000, 12, 1049, 1098, 1210, 0, 86.9], 'mares-10000': ['mares', 10000, 12, 1049, 1098, 1210, 0, 86.9],
};
// regra da auditoria: corpo sem o título, blocos separados por espaço que contêm letra ou número
export const palavrasCorpo = (c) => c.texto.slice(c.titulo.length).split(/\s+/).filter((b) => /[\p{L}\p{N}]/u.test(b)).length;
export function medir(caps) {
  const vistos = new Set(); let rep = 0, tot = 0;
  const por = caps.map((c, i) => { const fr = (c.frases || []).map((f) => (f.texto || '').trim()).filter(Boolean); let r = 0;
    if (i > 0) for (const f of fr) { tot++; if (vistos.has(f)) { r++; rep++; } }
    for (const f of fr) vistos.add(f); return { numero: c.numero, palavras: palavrasCorpo(c), frases: fr.length, repetidas: r, hash: M.hashTexto(c.texto) }; });
  const p = por.map((x) => x.palavras);
  return { por, minimo: Math.min(...p), media: Math.round(p.reduce((a, b) => a + b, 0) / p.length), maximo: Math.max(...p), repeticao: tot ? +(100 * rep / tot).toFixed(1) : 0 };
}
/* desde a v5.67 (MN-H08) o genérico cresce por desenvolvimento; a linha de base continua reproduzindo o comportamento da
   auditoria (semDesenvolvimento), e a diferença está no A/B documentado da H08 (tools/mn/avaliar-generico.mjs) */
export function rodarCaso(id, { historico = true } = {}) {
  const [u, piso, n] = AUDITORIA[id]; const op = { semente: SEMENTE, capitulos: n, palavras: piso, ...(u === 'mares' ? { pacote: pacoteMaresDeVidro(M), ...(historico ? { semDesenvolvimento: true } : {}) } : { universo: u }) };
  const t0 = Date.now(); let ck = null; /* desde a v5.50 (MN-D08) o genérico também tem checkpoint e retomada */
  const o = M.escreverObra({ ...op, checkpointACada: n - 2, aoCheckpoint: (c) => { ck = JSON.stringify(c); } });
  const ms = Date.now() - t0; const m = medir(o.capitulos);
  let retomada;
  { const r = M.escreverObra({ ...op, retomar: JSON.parse(ck) }); const hs = r.capitulos.slice(n - 2).map((c) => M.hashTexto(c.texto)); retomada = { estado: 'executada', capitulos: 2, iguais: hs.filter((h, k) => h === m.por[n - 2 + k].hash).length, checkpointMB: +(ck.length / 1048576).toFixed(2) }; }
  const a = AUDITORIA[id]; const atingiram = m.por.filter((x) => x.palavras >= piso).length;
  const divergencias = [];
  for (const [campo, aud, agora] of [['mínimo', a[3], m.minimo], ['média', a[4], m.media], ['máximo', a[5], m.maximo], ['atingiram o piso', a[6], atingiram], ['repetição %', a[7], m.repeticao]]) if (aud !== agora) divergencias.push({ campo, auditoria546: aud, v547: agora });
  return { id, universo: u, piso, capitulos: n, ms, ...m, atingiram, retomada, divergencias };
}
if (process.argv[1] === new URL(import.meta.url).pathname) {
  const arq = RAIZ + 'docs/desenvolvimento/mn/LINHA_DE_BASE.json';
  const ant = existsSync(arq) ? JSON.parse(readFileSync(arq, 'utf8')) : { casos: {} };
  const sel = process.argv.includes('--casos') ? process.argv[process.argv.indexOf('--casos') + 1].split(',') : Object.keys(AUDITORIA);
  const pkg = JSON.parse(readFileSync(RAIZ + 'package.json', 'utf8'));
  for (const id of sel) { const r = rodarCaso(id); ant.casos[id] = r; console.log(id, JSON.stringify({ ms: r.ms, min: r.minimo, media: r.media, max: r.maximo, atingiram: r.atingiram, rep: r.repeticao, retomada: r.retomada.estado, iguais: r.retomada.iguais, div: r.divergencias.length }));
    writeFileSync(arq, JSON.stringify({ versao: pkg.version, semente: SEMENTE, node: process.version, regraPalavras: 'corpo sem título; blocos separados por espaço com letra ou número', regraRepeticao: 'registros de frase idênticos (aparados) já vistos em capítulo anterior da mesma execução, sobre os registros não vazios do capítulo 2 em diante', ...ant, versao: pkg.version }, null, 1)); }
}
