/**
 * v5.36 · P15-E-01: avaliação de candidatos em workers, determinística.
 *
 * `avaliarEmParalelo(candidatos, { workers })` divide os candidatos em blocos contíguos por índice, avalia cada bloco num
 * worker_thread com a mesma função pura (a nota de qualidade do motor, `avaliarQualidade`), junta as notas na ordem dos
 * índices e escolhe o melhor com desempate determinístico: maior nota; se empatar, o menor índice. O resultado não
 * depende do número de workers nem de qual termina primeiro. Com workers = 1, roda tudo na thread principal.
 */
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { fileURLToPath } from 'node:url';

const MOTOR = new URL('../engine/src/qualidade.js', import.meta.url).href;
const avaliarBloco = async (bloco) => { const { avaliarQualidade } = await import(MOTOR); return bloco.map(([i, t]) => [i, avaliarQualidade(String(t)).nota]); };

if (!isMainThread && workerData?.bloco) { avaliarBloco(workerData.bloco).then((r) => parentPort.postMessage(r)); }

/** escolhe o melhor: maior nota, desempate pelo menor índice */
export function escolherDeterministico(notas) { let b = -1; for (let i = 0; i < notas.length; i++) if (b < 0 || notas[i] > notas[b]) b = i; return b; }

export async function avaliarEmParalelo(candidatos, { workers = 1 } = {}) {
  const pares = candidatos.map((t, i) => [i, t]); const n = Math.max(1, Math.min(workers, pares.length || 1));
  let resultados;
  if (n === 1) resultados = await avaliarBloco(pares);
  else {
    const tam = Math.ceil(pares.length / n); const blocos = []; for (let k = 0; k < pares.length; k += tam) blocos.push(pares.slice(k, k + tam));
    const partes = await Promise.all(blocos.map((bloco) => new Promise((ok, falha) => { const w = new Worker(fileURLToPath(import.meta.url), { workerData: { bloco } }); w.once('message', (r) => { ok(r); w.terminate(); }); w.once('error', falha); })));
    resultados = partes.flat();
  }
  const notas = new Array(candidatos.length); for (const [i, v] of resultados) notas[i] = v; // na ordem dos índices, não na ordem de chegada
  return { notas, melhor: escolherDeterministico(notas), workers: n };
}
