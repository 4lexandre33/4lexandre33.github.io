#!/usr/bin/env node
/** Gera dist/: o userscript completo e o motor sozinho (ESM e IIFE). */
import { build } from 'esbuild';
import { readFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(readFileSync(join(raiz, 'package.json'), 'utf8'));
mkdirSync(join(raiz, 'dist'), { recursive: true });

const meta = `// ==UserScript==
// @name         Motor narrativo — funções do narrador
// @namespace    motor-narrativo
// @version      ${pkg.version}
// @description  Marca, frase a frase, as 8 funções do narrador (representar, expor, enunciar, descrever, interiorizar, estruturar, focalizar, avaliar) e mostra onde o foco muda, se mantém ou alterna.
// @match        https://archiveofourown.org/*
// @match        https://www.spiritfanfics.com/*
// @match        https://spiritfanfics.com/*
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_xmlhttpRequest
// @grant        GM_getResourceText
// @resource     lexico https://4lexandre33.github.io/motor-narrativo/lexico.txt
// @resource     afixos https://4lexandre33.github.io/motor-narrativo/afixos.txt
// @resource     relacoes https://4lexandre33.github.io/motor-narrativo/relacoes.txt
// @connect      api.anthropic.com
// @run-at       document-idle
// @noframes
// ==/UserScript==
`;

await build({
  entryPoints: [join(raiz, 'userscript/src/main.js')],
  bundle: true, format: 'iife', target: 'es2020', charset: 'utf8',
  outfile: join(raiz, 'dist/motor-narrativo.user.js'),
  banner: { js: meta },
  legalComments: 'none',
});
await build({
  entryPoints: [join(raiz, 'engine/src/index.js')],
  bundle: true, format: 'esm', target: 'es2020', charset: 'utf8',
  outfile: join(raiz, 'dist/motor-narrativo.esm.js'),
});
await build({
  entryPoints: [join(raiz, 'engine/src/index.js')],
  bundle: true, format: 'iife', globalName: 'MotorNarrativo', target: 'es2020', charset: 'utf8',
  outfile: join(raiz, 'dist/motor-narrativo.iife.js'),
});
console.log('dist/ pronto');
