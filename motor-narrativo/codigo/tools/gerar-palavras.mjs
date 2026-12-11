// Extrai do léxico grande as listas de palavras que os catálogos usam (Parte 24, C4–C7).
// Filtros: palavra simples (só letras), 3–13 letras, gênero conhecido, sentido coerente com a categoria do mundo,
// lista de exclusão para o ruído visto em amostras. Saída: engine/dados/palavras.json
import { readFileSync, writeFileSync } from 'node:fs';
import * as L from '../engine/src/lexico-grande.js';
L.carregarLexico(readFileSync('lexico/lexico.txt', 'utf8'));
const OK = /^[a-zà-úç]{3,13}$/;
const EXCLUIR = new Set('lombada avaria abatis blocausse casamata peristilo casadeoração escarradeira bidê ossário nebulizador joalharia grânulo conta colchete arma pique funda guerrilha mascote manequim grifo moiro guarani necrofilia cleptomania piromania agromania hedonismo'.split(' '));
const COERENTE = {
  objeto: ['noun.artifact', 'noun.object', 'noun.food', 'noun.substance', 'noun.possession', null],
  lugar: ['noun.location', 'noun.artifact', 'noun.object', null],
  personagem: ['noun.person', null], grupo: ['noun.group', 'noun.person', null], criatura: ['noun.animal', 'noun.person', null],
  natureza: ['noun.phenomenon', 'noun.substance', 'noun.plant', 'noun.object', null], evento: ['noun.event', 'noun.act', null], tempo: ['noun.time', null], corpo: ['noun.body', null],
};
const mundo = {}, narr = {}, sent = {};
for (const [w, e] of L.entradasDoLexico()) {
  if (!OK.test(w) || EXCLUIR.has(w)) continue;
  if (e.mundo && e.classe === 'N' && e.genero) {
    const raiz = e.mundo.split('.')[0];
    if ((COERENTE[raiz] || [null]).includes(e.inferido ? null : e.sentido)) (mundo[e.mundo] ||= []).push([w, e.genero]);
  }
  if (e.narrativa) (narr[e.narrativa] ||= []).push([w, e.classe, e.genero || '']);
  if (e.classe === 'N' && e.genero && e.sentido && !e.inferido && ['noun.possession', 'noun.person', 'noun.feeling', 'noun.act', 'noun.cognition', 'noun.communication', 'noun.state', 'noun.attribute'].includes(e.sentido)) (sent[e.sentido] ||= []).push([w, e.genero]);
}
const ord = (o) => Object.fromEntries(Object.entries(o).sort().map(([k, v]) => [k, v.sort((a, b) => a[0].localeCompare(b[0], 'pt'))]));
const out = { versao: 1, fonte: 'lexico/lexico.txt (VERO + OpenWordNet-PT)', mundo: ord(mundo), narrativa: ord(narr), sentido: ord(sent) };
writeFileSync('engine/dados/palavras.json', JSON.stringify(out));
const n = (o) => Object.values(o).reduce((s, v) => s + v.length, 0);
console.log('mundo', n(mundo), 'narrativa', n(narr), 'sentido', n(sent), 'bytes', JSON.stringify(out).length);
console.log(Object.entries(mundo).map(([k, v]) => k + ':' + v.length).join(' '));
