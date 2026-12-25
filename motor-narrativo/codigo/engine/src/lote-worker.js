/**
 * Motor narrativo — MN-L05: geração em lotes duráveis dentro de um Worker (node:worker_threads), com pausa e
 * cancelamento seguros. Pausar deixa o lote corrente terminar e confirmar (manifesto gravado) e para antes do próximo;
 * cancelar mata o Worker na hora, até no meio de uma gravação: como cada lote só vale depois do ponteiro final do
 * manifesto (MN-B04), o que estava pela metade não conta, e a próxima execução — neste ou em outro processo — recomeça
 * do último lote confirmado, sem pular nem repetir capítulo. Só Node; no navegador o equivalente é o Worker do site.
 */
const nodeMod = (m) => import('node:' + m); /* nome em variável: o pacote do navegador não tenta resolver */
/* o endereço do alvo é calculado só ao iniciar (no pacote do navegador, import.meta não existe no carregamento) */
export async function iniciarLoteEmWorker({ dir, opcoes, obra = 'o', tamanho = 2, aoEtapa = null }) {
  const { Worker } = await nodeMod('worker_threads');
  /* com aoEtapa, o Worker espera em cada etapa (Atomics.wait) até o principal decidir: cancelar ali é determinístico, não uma corrida */
  const sinal = aoEtapa ? new Int32Array(new SharedArrayBuffer(4)) : null; const libera = () => { if (sinal) { Atomics.store(sinal, 0, 1); Atomics.notify(sinal, 0); } };
  const w = new Worker(new URL('./lote-worker-alvo.js', import.meta.url), { workerData: { dir, opcoes, obra, tamanho, sinal } }); const lotes = []; let pausar = false; let cancelando = false;
  const terminado = new Promise((ok, falha) => {
    w.on('message', (m) => { if (m.tipo === 'etapa') { aoEtapa?.(m.etapa, m.lote, controle); if (!cancelando) libera(); } if (m.tipo === 'lote') { lotes.push(m.r); if (!m.r.fim && !pausar) w.postMessage({ tipo: 'seguir' }); else if (!m.r.fim) w.postMessage({ tipo: 'parar' }); } if (m.tipo === 'fim') ok({ estado: m.estado, lotes }); });
    w.on('error', falha); w.on('exit', (c) => ok({ estado: c === 0 ? 'saiu' : 'cancelado', codigo: c, lotes }));
  });
  const controle = { pausar() { pausar = true; }, async cancelar() { cancelando = true; await w.terminate(); }, terminado };
  return controle;
}
