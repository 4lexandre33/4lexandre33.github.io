#!/usr/bin/env node
/**
 * BP-F01: escreve uma história procedural pela linha de comando.
 *   node tools/procedural/escrever.mjs [ficha.json] [--semente 3] [--tom misterio] [--temperatura 0] [--fanfic] [--memoria mem.json] [--rastro]
 * Com --memoria, lê a memória entre histórias do arquivo (se existir) e grava a nova no mesmo arquivo.
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { escreverProcedural } from '../../engine/src/index.js';
const a = process.argv.slice(2); const val = (k) => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : undefined; };
const FICHA = { personagens: [{ nome: 'Yuki', genero: 'f', papel: 'protagonista' }, { nome: 'Mahito', genero: 'm', papel: 'antagonista' }, { nome: 'Ren', genero: 'm', papel: 'aliado' }, { nome: 'Tsuru', genero: 'f', papel: 'mentor' }], lugares: ['vila', 'floresta', 'templo', 'montanha'], objeto: 'amuleto', destino: 'sucesso', tom: 'aventura', cenas: 5, semente: '1' };
const arq = a.find((x) => x.endsWith('.json') && x !== val('--memoria'));
const ficha = arq ? JSON.parse(readFileSync(arq, 'utf8')) : { ...FICHA };
if (val('--semente')) ficha.semente = val('--semente'); if (val('--tom')) ficha.tom = val('--tom');
const memArq = val('--memoria'); const memoria = memArq && existsSync(memArq) ? JSON.parse(readFileSync(memArq, 'utf8')) : null;
const r = escreverProcedural(ficha, { temperatura: val('--temperatura') != null ? Number(val('--temperatura')) : 1, fanfic: a.includes('--fanfic'), memoria });
if (r.erro) { console.error(r.erro); process.exit(1); }
if (memArq) writeFileSync(memArq, JSON.stringify(r.memoria));
if (a.includes('--rastro')) for (const b of r.blocos) console.log(`#${b.ordem} ${b.escala} · ${b.nomeFamilia} · ${b.funcao} · ${b.palavras}p · ${b.motivo} · ${b.movimentos.join(' + ')}`);
else console.log(r.texto);
console.error(`\n${r.blocos.length} blocos, ${r.palavras} palavras, modo ${r.modo}${r.erros.length ? ', erros: ' + r.erros.join(' | ') : ''}`);
