#!/usr/bin/env node
/**
 * MN-L01 · CLI offline: gera uma obra só com CPU, sem rede, GPU, credenciais ou pesos externos.
 *   node tools/gerar.mjs --saida <pasta> [--universo jujutsu|ilhas-de-sal | --pacote arquivo.json] [--capitulos 3]
 *        [--palavras 1200] [--semente s] [--limites '{"capitulosEmMemoria":2}']
 * Grava um arquivo por capítulo (capitulo-000001.txt) e manifesto.json (opções, versão, hashes, palavras, tempo).
 * Sai com código 2 se a obra não puder ser gerada, com a mensagem do motor.
 */
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
const RAIZ = new URL('../', import.meta.url).pathname;
const M = await import(RAIZ + 'engine/src/index.js');
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d; };
const saida = arg('saida'); if (!saida) { console.error('informe --saida <pasta>'); process.exit(2); }
const op = { semente: arg('semente', 'cli'), capitulos: +arg('capitulos', 3), palavras: +arg('palavras', 1200) };
if (arg('pacote')) op.pacote = JSON.parse(readFileSync(arg('pacote'), 'utf8')); else op.universo = arg('universo', 'jujutsu');
if (arg('limites')) op.limites = JSON.parse(arg('limites'));
// MN-L02/B10: o mesmo caminho de opções do site, do Worker e do modo com modelo
const neg = M.negociarOpcoes(op, { ambiente: 'cli', capacidades: { fs: true, sqlite: true } });
if (neg.erros.length) { console.error('opções recusadas: ' + neg.erros.join('; ')); process.exit(2); }
for (const i of neg.ignoradas) console.error(`aviso: ${i.opcao} ignorada (${i.motivo})`); for (const x of neg.ajustes) console.error(`aviso: ${x.opcao}: ${x.de} → ${x.para} (${x.motivo})`);
Object.keys(op).forEach((k) => delete op[k]); Object.assign(op, neg.opcoes);
mkdirSync(saida, { recursive: true }); const t0 = Date.now(); const caps = [];
try {
  // o texto de cada capítulo vai para o disco ao ser recebido: a CLI é o destino, então pode paginar a RAM
  for (const c of M.gerarObra({ ...op, efemero: true })) { const f = join(saida, `capitulo-${String(c.numero).padStart(6, '0')}.txt`); writeFileSync(f, c.texto); caps.push({ numero: c.numero, arquivo: f.split('/').pop(), palavras: c.palavras, hash: M.hashTexto(c.texto) }); }
} catch (e) { console.error('motor: ' + e.message); process.exit(2); }
const pkg = JSON.parse(readFileSync(RAIZ + 'package.json', 'utf8'));
const { pacote, ...opSemPacote } = op;
writeFileSync(join(saida, 'manifesto.json'), JSON.stringify({ motor: pkg.version, node: process.version, opcoes: { ...opSemPacote, ...(pacote ? { pacote: pacote.manifesto?.id } : {}) }, ambiente: { nome: 'cli', backend: neg.backend, limites: neg.limites, ignoradas: neg.ignoradas, ajustes: neg.ajustes }, capitulos: caps, ms: Date.now() - t0 }, null, 1));
console.log(`${caps.length} capítulo(s) em ${saida} · ${caps.reduce((a, c) => a + c.palavras, 0)} palavras · ${Date.now() - t0} ms`);
