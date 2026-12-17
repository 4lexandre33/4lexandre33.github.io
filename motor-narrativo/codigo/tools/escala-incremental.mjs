// v4.68 · P02-G-01: geração incremental longa em modo semântico (leve, janela de 6 capítulos, armazenamento e frio em
// disco), cedendo o laço de eventos a cada capítulo como faz um chamador real. Mede o heap depois de coletar o lixo a cada
// bloco e grava o registro do teste em docs/desenvolvimento/escala/registro-<N>.json.
// Uso: node --expose-gc tools/escala-incremental.mjs [N=10000] [bloco=250] [aquecimento=1000] [semente=escala]
import { rmSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import * as M from '../engine/src/index.js';
import { criarFrio, baseArquivo } from '../engine/src/frio.js';
import { VERSAO as VERSAO_MOTOR } from '../engine/src/schema.js';
if (!globalThis.gc) { console.error('rode com node --expose-gc'); process.exit(1); }
const N = +(process.argv[2] || 10000), B = +(process.argv[3] || 250), AQ = +(process.argv[4] || 1000), SEM = process.argv[5] || 'escala';
const DIR = `${tmpdir()}/escala-incremental-${process.pid}`; rmSync(DIR, { recursive: true, force: true }); mkdirSync(DIR, { recursive: true });
const ARM = await M.armazenamentoArquivos(DIR + '/arm'); const FRIO = criarFrio(await baseArquivo(DIR + '/frio.bin'));
const opcoes = { capitulos: N, semente: SEM, palavras: 1000, leve: true, limites: { historicoEmMemoria: 6 } };
const it = M.gerarObra({ ...opcoes, armazenamento: ARM, frio: FRIO });
const t0 = Date.now(); let k = 0, palavras = 0; const pontos = [];
const medir = async () => { await new Promise((r) => setTimeout(r, 20)); globalThis.gc(); globalThis.gc(); return process.memoryUsage(); };
while (true) {
  const r = it.next(); if (r.done) break; k++; palavras += r.value.palavras;
  await new Promise((res) => setImmediate(res));
  if (k % B === 0) { const m = await medir(); const p = { cap: k, heapMB: +(m.heapUsed / 1e6).toFixed(2), rssMB: +(m.rss / 1e6).toFixed(1), s: Math.round((Date.now() - t0) / 1000) }; pontos.push(p); console.log(JSON.stringify(p)); }
}
const aq = pontos.filter((p) => p.cap >= AQ); const n = aq.length; const mx = aq.reduce((s, p) => s + p.cap, 0) / n, my = aq.reduce((s, p) => s + p.heapMB, 0) / n;
const inclinacao = 1000 * aq.reduce((s, p) => s + (p.cap - mx) * (p.heapMB - my), 0) / aq.reduce((s, p) => s + (p.cap - mx) ** 2, 0);
const est = await ARM.estatisticas();
const registro = { tarefa: 'P02-G-01', versaoMotor: VERSAO_MOTOR, data: new Date().toISOString().slice(0, 10), node: process.version, opcoes, aquecimento: AQ, capitulos: k, palavras,
  segundos: Math.round((Date.now() - t0) / 1000), heapInicialMB: aq[0]?.heapMB, heapFinalMB: pontos.at(-1)?.heapMB, crescimentoMBPor1000: +inclinacao.toFixed(2),
  limiteMBPor1000: 5, dentroDoLimite: inclinacao < 5, armazenamento: est, pontos };
mkdirSync(new URL('../docs/desenvolvimento/escala/', import.meta.url), { recursive: true });
writeFileSync(new URL(`../docs/desenvolvimento/escala/registro-${k}.json`, import.meta.url), JSON.stringify(registro, null, 1));
console.log(`${k} capítulos, ${palavras} palavras, ${registro.segundos} s; heap ${registro.heapInicialMB} → ${registro.heapFinalMB} MB; crescimento depois do aquecimento ${registro.crescimentoMBPor1000} MB por 1.000 capítulos (limite 5)`);
rmSync(DIR, { recursive: true, force: true });
