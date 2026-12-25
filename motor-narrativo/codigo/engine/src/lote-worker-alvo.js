/** MN-L05 · lado de dentro do Worker: um lote durável por vez; o principal manda seguir ou parar. */
import { parentPort, workerData } from 'node:worker_threads';
import { armazenamentoSqlite } from './armazenamento.js';
import { gerarLoteDuravel } from './lote-duravel.js';
import { gerarObra } from './obra.js';
import { eventoDoNucleo } from './contratos-mn.js';
const { dir, opcoes, obra, tamanho, sinal } = workerData;
const etapa = (e, n) => { if (sinal) Atomics.store(sinal, 0, 0); parentPort.postMessage({ tipo: 'etapa', etapa: e, lote: n }); if (sinal) Atomics.wait(sinal, 0, 0); }; const A = await armazenamentoSqlite(dir + '/obra.sqlite');
const um = async () => { const r = await gerarLoteDuravel(opcoes, { A, dir, obra, tamanho, gerarObra, eventoDoNucleo, aoEtapa: etapa }); parentPort.postMessage({ tipo: 'lote', r: { de: r.de, ate: r.ate, fim: r.fim } }); if (r.fim) { await A.fechar(); parentPort.postMessage({ tipo: 'fim', estado: 'concluido' }); process.exit(0); } };
parentPort.on('message', async (m) => { if (m.tipo === 'seguir') await um(); if (m.tipo === 'parar') { await A.fechar(); parentPort.postMessage({ tipo: 'fim', estado: 'pausado' }); process.exit(0); } });
await um();
