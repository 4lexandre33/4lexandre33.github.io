/**
 * v4.64 · BUG-034: lê as respostas humanas (docs/avaliacao-humana/respostas/*.json, exportadas pela página), cruza com o
 * gabarito e com as notas automáticas, e grava o resultado em engine/src/dados/validacao-humana.js (VALIDACAO_HUMANA).
 * Sem respostas, grava o estado "sem avaliações humanas". Uso: node tools/avaliacao-humana/analisar.mjs
 */
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import { analisarAvaliacoes, SEM_DADOS_HUMANOS } from '../../engine/src/avaliacao-humana.js';
const D = new URL('../../docs/avaliacao-humana/', import.meta.url); const RD = new URL('respostas/', D);
const ler = (f) => JSON.parse(readFileSync(new URL(f, D), 'utf8'));
const respostas = existsSync(RD) ? readdirSync(RD).filter((f) => f.endsWith('.json')).flatMap((f) => JSON.parse(readFileSync(new URL(f, RD), 'utf8')).respostas || []) : [];
let a = 7; const rnd = () => { a = (a * 16807) % 2147483647; return a / 2147483647; };
const r = respostas.length ? analisarAvaliacoes(respostas, { gabarito: ler('gabarito-h1.json'), automatico: ler('automatico-h1.json'), rnd }) : SEM_DADOS_HUMANOS;
writeFileSync(new URL('../../engine/src/dados/validacao-humana.js', import.meta.url), `// gerado por tools/avaliacao-humana/analisar.mjs — não editar à mão\nexport const VALIDACAO_HUMANA = ${JSON.stringify(r)};\n`);
console.log(r.estado, '·', r.avaliadores, 'avaliadores ·', r.itens, 'trechos ·', r.respostas, 'respostas');
