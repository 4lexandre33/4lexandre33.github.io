// v4.70 · P02-G-02: a mesma obra gerada de uma vez e em lotes, cada lote num processo separado (o salvo passa por um
// arquivo JSON; o armazenamento e o frio ficam em disco). Compara o hash de cada capítulo e grava o registro em
// docs/desenvolvimento/escala/lotes-<N>.json.
// Uso: node tools/escala-lotes.mjs [N=10000] [lote=1000] [semente=lotes]          (as duas corridas, em paralelo)
//      node tools/escala-lotes.mjs --lote <dir> <N> <lote> <semente>                 (um lote; chamado pela própria ferramenta)
//      node tools/escala-lotes.mjs --continua <dir> <N> <semente>                    (a referência contínua)
import { spawn } from 'node:child_process';
import { rmSync, mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import * as M from '../engine/src/index.js';
import { criarFrio, baseArquivo } from '../engine/src/frio.js';
import { VERSAO as VERSAO_MOTOR } from '../engine/src/schema.js';

const opcoesDe = (N, semente) => ({ capitulos: N, semente, palavras: 1000, leve: true, limites: { historicoEmMemoria: 6 } });
const resumo = (hs) => createHash('sha256').update(hs.join('\n')).digest('hex').slice(0, 16);
const abrir = async (dir) => ({ armazenamento: await M.armazenamentoArquivos(dir + '/arm'), frio: criarFrio(await baseArquivo(dir + '/frio.bin')) });

if (process.argv[2] === '--lote') { // um lote: lê o salvo do anterior, gera, grava o próximo salvo e os hashes
  const [dir, N, L, sem] = process.argv.slice(3); const op = opcoesDe(+N, sem);
  const salvo = existsSync(dir + '/salvo.json') ? JSON.parse(readFileSync(dir + '/salvo.json', 'utf8')) : null;
  const t0 = Date.now(); const r = await M.gerarLote(op, { salvo, tamanho: +L, ...(await abrir(dir)), versaoMotor: VERSAO_MOTOR });
  if (r.salvo) writeFileSync(dir + '/salvo.json', JSON.stringify(r.salvo));
  const hs = existsSync(dir + '/hashes.json') ? JSON.parse(readFileSync(dir + '/hashes.json', 'utf8')) : [];
  hs.push(...r.gerados.map((g) => g.hash)); writeFileSync(dir + '/hashes.json', JSON.stringify(hs));
  const info = { de: r.de, ate: r.ate, gerados: r.gerados.length, fim: r.fim, segundos: Math.round((Date.now() - t0) / 1000), salvoMB: r.salvo ? +(JSON.stringify(r.salvo).length / 1e6).toFixed(2) : 0, heapMB: +(process.memoryUsage().heapUsed / 1e6).toFixed(1) };
  console.log(JSON.stringify(info)); process.exit(0);
}
if (process.argv[2] === '--continua') {
  const [dir, N, sem] = process.argv.slice(3); const t0 = Date.now(); const hs = [];
  const it = M.gerarObra({ ...opcoesDe(+N, sem), ...(await abrir(dir)) }); let r;
  while (!(r = it.next()).done) { hs.push(M.hashTexto(r.value.texto)); await new Promise((x) => setTimeout(x, 0)); if (hs.length % 1000 === 0) console.log(JSON.stringify({ continua: hs.length, s: Math.round((Date.now() - t0) / 1000) })); }
  writeFileSync(dir + '/hashes.json', JSON.stringify(hs)); console.log(JSON.stringify({ continua: 'fim', segundos: Math.round((Date.now() - t0) / 1000) })); process.exit(0);
}

const N = +(process.argv[2] || 10000), L = +(process.argv[3] || 1000), SEM = process.argv[4] || 'lotes';
const base = `${tmpdir()}/escala-lotes-${process.pid}`; const DC = base + '/continua', DL = base + '/lotes';
for (const d of [DC, DL]) { rmSync(d, { recursive: true, force: true }); mkdirSync(d, { recursive: true }); }
const eu = fileURLToPath(import.meta.url);
const rodar = (args) => new Promise((ok, falha) => { const p = spawn(process.execPath, [eu, ...args], { stdio: ['ignore', 'pipe', 'inherit'] }); let out = ''; p.stdout.on('data', (b) => { out += b; process.stdout.write(b); }); p.on('exit', (c) => (c === 0 ? ok(out) : falha(new Error('processo saiu com ' + c)))); });
const t0 = Date.now();
const continua = rodar(['--continua', DC, String(N), SEM]);
const lotes = (async () => { const infos = []; for (let k = 0; k * L < N; k++) { const out = await rodar(['--lote', DL, String(N), String(L), SEM]); infos.push(JSON.parse(out.trim().split('\n').at(-1))); } return infos; })();
const [, infos] = await Promise.all([continua, lotes]);
const hc = JSON.parse(readFileSync(DC + '/hashes.json', 'utf8')), hl = JSON.parse(readFileSync(DL + '/hashes.json', 'utf8'));
let dif = -1; for (let i = 0; i < Math.max(hc.length, hl.length); i++) if (hc[i] !== hl[i]) { dif = i + 1; break; }
const registro = { tarefa: 'P02-G-02', versaoMotor: VERSAO_MOTOR, data: new Date().toISOString().slice(0, 10), node: process.version, opcoes: opcoesDe(N, SEM), tamanhoLote: L,
  capitulosContinua: hc.length, capitulosLotes: hl.length, resumoContinua: resumo(hc), resumoLotes: resumo(hl), primeiraDiferenca: dif, iguais: dif === -1 && hc.length === N,
  porLote: infos.map((x, k) => ({ ...x, resumo: resumo(hl.slice(x.de - 1, x.ate)), resumoContinua: resumo(hc.slice(x.de - 1, x.ate)) })), segundos: Math.round((Date.now() - t0) / 1000) };
mkdirSync(new URL('../docs/desenvolvimento/escala/', import.meta.url), { recursive: true });
writeFileSync(new URL(`../docs/desenvolvimento/escala/lotes-${N}.json`, import.meta.url), JSON.stringify(registro, null, 1));
console.log(`${N} capítulos: contínua ${registro.resumoContinua}, ${infos.length} lotes de ${L} ${registro.resumoLotes} — ${registro.iguais ? 'IGUAIS' : 'DIFERENTES a partir do capítulo ' + dif}; ${registro.segundos} s`);
rmSync(base, { recursive: true, force: true });
