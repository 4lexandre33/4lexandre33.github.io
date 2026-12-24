// v5.45 · P16-H-01: benchmark literário por versão contra a prosa humana de referência.
// Uso: node tools/benchmark-literario.mjs  → acrescenta/atualiza a entrada da versão atual em docs/desenvolvimento/BENCHMARK_LITERARIO.json
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import * as M from '../engine/src/index.js';
const raiz = new URL('../', import.meta.url); const versao = JSON.parse(readFileSync(new URL('package.json', raiz), 'utf8')).version;
const H = JSON.parse(readFileSync(new URL('docs/desenvolvimento/validacao/prosa-humana.json', raiz), 'utf8')).trechos;
const faixas = M.faixasHumanas(H);
const textos = []; for (const [u, s] of [['jujutsu', 'bl1'], ['jujutsu', 'bl2'], ['ilhas-de-sal', 'bl3'], ['ilhas-de-sal', 'bl4']]) for (const c of M.gerarObra({ universo: u, capitulos: 4, semente: s, palavras: 1000 })) textos.push(c.texto);
const cmp = M.compararComHumanos(textos, faixas);
const arq = new URL('docs/desenvolvimento/BENCHMARK_LITERARIO.json', raiz);
const doc = existsSync(arq) ? JSON.parse(readFileSync(arq, 'utf8')) : { formato: 'motor-narrativo/benchmark-literario@1', referencia: 'Machado de Assis, 40 trechos de ~1.000 palavras (docs/desenvolvimento/validacao/prosa-humana.json)', faixas, versoes: [] };
doc.faixas = faixas; doc.versoes = doc.versoes.filter((v) => v.versao !== versao); doc.versoes.push({ versao, capitulos: textos.length, ...cmp });
writeFileSync(arq, JSON.stringify(doc, null, 1) + '\n');
console.log(versao, `${cmp.dentro}/${cmp.total} medidas dentro da faixa humana`); for (const [k, v] of Object.entries(cmp.medidas)) console.log(k, v.motor, v.humano, v.dentro, v.lado || '');
