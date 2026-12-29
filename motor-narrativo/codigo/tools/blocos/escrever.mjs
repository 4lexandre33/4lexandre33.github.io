#!/usr/bin/env node
/**
 * BL-D04: escreve uma história com o motor de blocos pela linha de comando.
 *   node tools/blocos/escrever.mjs [ficha.json] [--semente 3] [--rastro]
 * Sem ficha, usa a mesma do "Escrever a história" do site.
 */
import { readFileSync } from 'node:fs';
import { escreverComBlocos } from '../../engine/src/index.js';
const args = process.argv.slice(2); const arq = args.find((a) => a.endsWith('.json'));
const FICHA_SITE = { personagens: [{ nome: 'Yuki', genero: 'f', papel: 'protagonista' }, { nome: 'Mahito', genero: 'm', papel: 'antagonista' }, { nome: 'Ren', genero: 'm', papel: 'aliado' }, { nome: 'Tsuru', genero: 'f', papel: 'mentor' }], lugares: ['vila', 'floresta', 'templo', 'montanha'], objeto: 'amuleto', destino: 'sucesso', tom: 'aventura', cenas: 5, semente: '1' };
const ficha = arq ? JSON.parse(readFileSync(arq, 'utf8')) : { ...FICHA_SITE };
const i = args.indexOf('--semente'); if (i >= 0) ficha.semente = args[i + 1];
const r = escreverComBlocos(ficha);
if (r.erro) { console.error(r.erro); process.exit(1); }
if (args.includes('--rastro')) for (const b of r.blocos) console.log(`#${b.ordem} ${b.nomeFuncao} · ${b.id} · ${b.palavras} palavras · ${b.causa.tipo}${b.efeitos.length ? ' · ' + b.efeitos.join('; ') : ''}`);
else console.log(r.texto);
console.error(`\n${r.blocos.length} blocos, ${r.palavras} palavras${r.erros.length ? ', erros: ' + r.erros.join(' | ') : ''}`);
