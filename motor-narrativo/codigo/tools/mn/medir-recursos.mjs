/**
 * MN-L03 · mede uma obra: CPU (usuário e sistema), RSS, heap, memória externa e de buffers, latência por capítulo (p50,
 * p95, máximo), fila de escritas, bytes gravados e tempo por etapa (estado e plano, prosa, revisão, fecho, gravação).
 * A máquina é registrada: as medidas são da máquina de referência onde rodou, não de outra.
 *   node tools/mn/medir-recursos.mjs [--capitulos 12] [--palavras 5000] [--universo jujutsu] [--saida arquivo.json]
 */
import os from 'node:os'; import { mkdtempSync, writeFileSync, rmSync } from 'node:fs'; import { join } from 'node:path';
const RAIZ = new URL('../../', import.meta.url).pathname; const M = await import(RAIZ + 'engine/src/index.js');
export async function medir({ capitulos = 12, palavras = 5000, universo = 'jujutsu', semente = 'mn-l03' } = {}) {
  const dir = mkdtempSync(join(os.tmpdir(), 'mn-l03-')); const A = await M.armazenamentoSqlite(join(dir, 'obra.sqlite'));
  let emVoo = 0, filaMax = 0, bytes = 0, escritas = 0, msGravacao = 0;
  const arm = { ...A, get: A.get, listar: A.listar, async put(c, k, v) { emVoo++; filaMax = Math.max(filaMax, emVoo); const t = performance.now(); try { const s = JSON.stringify(v); bytes += s.length; escritas++; await A.put(c, k, v); } finally { msGravacao += performance.now() - t; emVoo--; } } };
  const mem0 = process.memoryUsage(); const cpu0 = process.cpuUsage(); const t0 = performance.now(); const lat = []; let pico = { rss: mem0.rss, heapUsed: mem0.heapUsed, external: mem0.external, arrayBuffers: mem0.arrayBuffers };
  let r; const it = M.gerarObra({ semente, capitulos, palavras, universo, armazenamento: arm, limites: { capitulosEmMemoria: 2 } }); let tc = performance.now();
  let palavrasGeradas = 0; while (!(r = it.next()).done) { lat.push(performance.now() - tc); palavrasGeradas += M.contarPalavrasCorpo(r.value.texto, r.value.titulo); const m = process.memoryUsage(); for (const k of Object.keys(pico)) pico[k] = Math.max(pico[k], m[k]); await new Promise((s) => setImmediate(s)); tc = performance.now(); }
  const obra = r.value; const tf = performance.now(); await obra.persistir(); const msEspera = performance.now() - tf; const cpu = process.cpuUsage(cpu0); await A.fechar(); rmSync(dir, { recursive: true, force: true });
  const ord = [...lat].sort((a, b) => a - b); const q = (p) => +ord[Math.min(ord.length - 1, Math.floor(p * ord.length))].toFixed(0); const MB = (b) => +(b / 1048576).toFixed(1);
  const f = obra.observabilidade.fases;
  return {
    maquina: { referencia: true, nota: 'medido na máquina onde o comando rodou; não vale como medida de outro computador', cpu: os.cpus()[0]?.model || '?', nucleos: os.cpus().length, memoriaTotalMB: MB(os.totalmem()), node: process.version, plataforma: `${os.platform()} ${os.release()}` },
    obra: { universo, semente, capitulos, palavras, palavrasGeradas },
    cpu: { usuarioMs: Math.round(cpu.user / 1000), sistemaMs: Math.round(cpu.system / 1000) },
    memoriaMB: { rssPico: MB(pico.rss), heapPico: MB(pico.heapUsed), externaPico: MB(pico.external), buffersPico: MB(pico.arrayBuffers), rssInicial: MB(mem0.rss) },
    latenciaCapituloMs: { p50: q(0.5), p95: q(0.95), maximo: +ord.at(-1).toFixed(0), total: Math.round(tf - t0) },
    etapasMs: { estadoEPlano: f.plano, prosa: f.escrita, revisao: f.revisao, fecho: f.fecho, gravacao: Math.round(msGravacao), esperaFinalGravacao: Math.round(msEspera) },
    escrita: { registros: escritas, bytes, bytesPorCapitulo: Math.round(bytes / capitulos), filaMaxima: filaMax },
  };
}
if (process.argv[1] === new URL(import.meta.url).pathname) {
  const a = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d; };
  const r = await medir({ capitulos: +a('capitulos', 12), palavras: +a('palavras', 5000), universo: a('universo', 'jujutsu') });
  const saida = a('saida', RAIZ + 'docs/desenvolvimento/mn/RECURSOS.json'); writeFileSync(saida, JSON.stringify(r, null, 1)); console.log(JSON.stringify(r));
}
