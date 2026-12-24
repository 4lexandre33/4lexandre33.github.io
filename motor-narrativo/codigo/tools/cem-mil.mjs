/**
 * v5.46 · P16-I-01: 100.000+ capítulos com amostragem integral.
 * 1) Modo semântico completo até 100.000 capítulos (só estado: agentes e núcleo), com a tabela de tempo e memória.
 * 2) Obra real em modo leve até N capítulos (padrão 2.000). Os capítulos amostrados são realizados por inteiro e
 *    guardados: texto, palavras, hash e nota de qualidade. A memória é medida a cada 250 capítulos.
 * 3) Impedimentos registrados: o que não foi feito e por quê, com a conta.
 * Grava docs/desenvolvimento/CEM_MIL.json. Uso: node tools/cem-mil.mjs [capitulosComTexto=2000]
 */
import { writeFileSync } from 'node:fs';
import * as M from '../engine/src/index.js';
import { avaliarQualidade } from '../engine/src/qualidade.js';
const N = +(process.argv[2] || 2000); const AMOSTRAS = [1, 10, 100, 500, 1000, 2000].filter((x) => x <= N);
const sem = M.simularEmModoSemantico({ marcos: [10, 100, 1000, 10000, 100000] });
const t0 = performance.now(); const amostras = []; const memoria = []; let n = 0;
for (const c of M.gerarObra({ capitulos: N, semente: 'cem-mil', palavras: 400, leve: true, limites: { historicoEmMemoria: 6 }, arquivarHistorico: () => {} })) {
  n++;
  if (AMOSTRAS.includes(n)) { const q = avaliarQualidade(c.texto); amostras.push({ capitulo: n, titulo: c.titulo, palavras: c.palavras, hash: M.hashTexto(c.texto), nota: q.nota, texto: c.texto }); }
  if (n % 250 === 0) memoria.push({ capitulo: n, heapMB: Math.round(process.memoryUsage().heapUsed / 1e6), msPorCap: +((performance.now() - t0) / n).toFixed(1) });
}
const msPorCap = (performance.now() - t0) / n;
const marginal = memoria.length >= 2 ? ((memoria.at(-1).msPorCap * memoria.at(-1).capitulo) - (memoria[Math.floor(memoria.length / 2) - 1].msPorCap * memoria[Math.floor(memoria.length / 2) - 1].capitulo)) / (memoria.at(-1).capitulo - memoria[Math.floor(memoria.length / 2) - 1].capitulo) : msPorCap;
const horas = (100000 * msPorCap) / 3.6e6;
const impedimentos = [
  { o: 'realizar com texto os 100.000 capítulos numa só obra', porque: `a ${msPorCap.toFixed(0)} ms por capítulo, seriam pelo menos ~${horas.toFixed(1)} h contínuas (e o custo por capítulo cresce, ver abaixo); o ambiente para processos longos em minutos`, feito: `obra real com texto até ${n} capítulos (amostrados por inteiro) e estado semântico até 100.000`, conta: { msPorCap: +msPorCap.toFixed(1), horasEstimadas: +horas.toFixed(1) } },
  { o: 'manter o custo por capítulo constante na obra com texto', porque: `o custo marginal cresce com a obra: ${memoria[0]?.msPorCap} ms/cap no início, ~${marginal.toFixed(0)} ms/cap na segunda metade (até ${n}); algo na geração com texto ainda cresce com o número de capítulos (o estado semântico não cresce: ${sem.tabela.at(-1).estadoKB} KB em 100.000)`, feito: 'registrado para investigação; a memória ficou limitada (heap ≤ ' + Math.max(...memoria.map((m) => m.heapMB)) + ' MB)', conta: { inicioMsPorCap: memoria[0]?.msPorCap, marginalSegundaMetade: +marginal.toFixed(1) } },
  { o: 'realizar por inteiro um capítulo amostrado no ponto 100.000 do modo semântico', porque: 'gerarObra não aceita um estado semântico pronto como ponto de partida (a obra só nasce do capítulo 1 ou de um salvo da própria obra)', feito: 'as amostras com texto vêm da obra real; o modo semântico mede só o estado' },
];
const doc = { formato: 'motor-narrativo/cem-mil@1', geradoEm: new Date().toISOString(), node: process.version, semantico: sem, comTexto: { capitulos: n, msPorCap: +msPorCap.toFixed(1), memoria, amostras }, impedimentos };
writeFileSync(new URL('../docs/desenvolvimento/CEM_MIL.json', import.meta.url), JSON.stringify(doc, null, 1) + '\n');
console.log('semântico', sem.tabela.at(-1)); console.log('com texto', n, msPorCap.toFixed(1), 'ms/cap'); console.table(memoria); console.table(amostras.map(({ texto, ...a }) => a));
