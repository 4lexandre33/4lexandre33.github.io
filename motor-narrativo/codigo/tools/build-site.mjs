#!/usr/bin/env node
/** Gera site/index.html: o modelo da página com o motor embutido. */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const modelo = readFileSync(join(raiz, 'site/index.template.html'), 'utf8');
const motor = readFileSync(join(raiz, 'dist/motor-narrativo.iife.js'), 'utf8').replaceAll('</script', '<\\/script');
writeFileSync(join(raiz, 'site/index.html'), modelo.replace('/*MOTOR*/', () => motor));
console.log('site/index.html pronto');
