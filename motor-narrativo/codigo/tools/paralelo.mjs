/**
 * Fase 8 · seção 69: gera várias obras em paralelo com worker_threads (uma semente por tarefa) e confere que o
 * resultado é idêntico ao serial, seja qual for a ordem em que os workers terminam (cada obra depende só da semente;
 * o resultado é ordenado pela semente). Uso: node tools/paralelo.mjs [sementes=p,gojo,s5,s6] [capitulos=4] [workers=2]
 */
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { availableParallelism } from 'node:os';
if (!isMainThread) {
  const M = await import('../engine/src/index.js');
  const o = M.escreverObra(workerData.opcoes);
  parentPort.postMessage({ semente: workerData.opcoes.semente, hashes: o.observabilidade.hashes, palavras: o.palavras });
} else {
  const [, , SEM = 'p,gojo,s5,s6', CAPS = '4', W = String(Math.min(2, availableParallelism()))] = process.argv;
  const sementes = SEM.split(','); const caps = +CAPS; const nW = +W;
  const t0 = Date.now(); const fila = [...sementes]; const res = [];
  await Promise.all(Array.from({ length: nW }, async () => { while (fila.length) { const s = fila.shift(); res.push(await new Promise((ok, erro) => { const w = new Worker(new URL(import.meta.url), { workerData: { opcoes: { capitulos: caps, semente: s } } }); w.once('message', ok); w.once('error', erro); })); } }));
  const tPar = Date.now() - t0; res.sort((a, b) => a.semente.localeCompare(b.semente));
  const M = await import('../engine/src/index.js'); const t1 = Date.now();
  const ser = sementes.map((s) => { const o = M.escreverObra({ capitulos: caps, semente: s }); return { semente: s, hashes: o.observabilidade.hashes }; }).sort((a, b) => a.semente.localeCompare(b.semente));
  const tSer = Date.now() - t1; const iguais = JSON.stringify(ser.map((x) => x.hashes)) === JSON.stringify(res.map((x) => x.hashes));
  console.log(JSON.stringify({ sementes: sementes.length, capitulos: caps, workers: nW, msParalelo: tPar, msSerial: tSer, aceleracao: +(tSer / tPar).toFixed(2), iguaisAoSerial: iguais }));
  if (!iguais) process.exit(1);
}
