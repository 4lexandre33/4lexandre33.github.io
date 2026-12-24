/**
 * Motor narrativo — v5.39 · P16-E-01: escala em modo semântico.
 * No modo semântico, só o estado anda: agentes, necessidades, objetivos, relações e o núcleo. Não há superfície (texto)
 * nem revisão. Serve para medir até onde o mundo aguenta. `simularEmModoSemantico` percorre os capítulos e, em cada
 * marco pedido, registra o tempo acumulado, o tempo do trecho por capítulo, a memória do processo (quando houver) e o
 * tamanho do estado exportado. Assim sai a tabela de tempo e memória por escala. Cada chamada tem o seu próprio estado.
 */
import { criarAgentes } from './agentes.js';
import { criarNucleo } from './nucleo.js';

export const ELENCO_ESCALA = Object.freeze({ G: { id: 'G', nome: 'Gojo', vivo: true, papel: 'protagonista' }, A: { id: 'A', nome: 'Shoko', vivo: true, papel: 'aliado' }, X: { id: 'X', nome: 'Toji', vivo: true, papel: 'antagonista' } });
export function simularEmModoSemantico({ P = structuredClone(ELENCO_ESCALA), semente = 'escala', marcos = [10, 100, 1000], relevantes = ['G'], comNucleo = true, relogio = () => performance.now() } = {}) {
  const ms = [...new Set(marcos)].sort((a, b) => a - b); const N = comNucleo ? criarNucleo() : null; const AG = criarAgentes({ P, semente, nucleo: N });
  const t0 = relogio(); let tAnt = t0, cAnt = 0; const tabela = [];
  const mem = () => (typeof process !== 'undefined' && process.memoryUsage ? +(process.memoryUsage().heapUsed / 1e6).toFixed(1) : null);
  for (let c = 1, i = 0; i < ms.length; c++) {
    AG.simular(c, { relevantes });
    if (c === ms[i]) { const t = relogio(); tabela.push({ capitulos: c, ms: +(t - t0).toFixed(1), msPorCapNoTrecho: +((t - tAnt) / (c - cAnt)).toFixed(4), heapMB: mem(), estadoKB: +(JSON.stringify(AG.exportar()).length / 1000).toFixed(1) }); tAnt = t; cAnt = c; i++; }
  }
  return { tabela, maior: ms[ms.length - 1], vivos: Object.values(P).filter((p) => p.vivo !== false).length };
}
