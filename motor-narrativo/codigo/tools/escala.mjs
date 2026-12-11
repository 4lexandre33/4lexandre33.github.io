// Sonda de escala: gera N capítulos um a um e registra, a cada bloco, tempo, memória, novidade e esgotamento.
// Uso: node --expose-gc tools/escala.mjs [N=300] [bloco=25]
import { gerarObra } from '../engine/src/obra.js';
const N = Number(process.argv[2] || 300), B = Number(process.argv[3] || 25);
const it = gerarObra({ capitulos: N, semente: process.argv[4] || 'gojo', leve: true });
const t0 = Date.now(); let tb = t0, k = 0;
const vistos4 = new Set(); const nucleos = new Map(); const titulos = new Set(); const arcos = {};
let bloco = { pal: 0, nov4: 0, tot4: 0, nuc: 0, nucRep: 0, emo: 0, tipos: {} };
while (true) {
  const r = it.next(); if (r.done) break; const c = r.value; k++;
  const w = c.texto.toLowerCase().match(/\p{L}+/gu) || [];
  for (let i = 0; i + 4 <= w.length; i++) { const g = w[i] + ' ' + w[i + 1] + ' ' + w[i + 2] + ' ' + w[i + 3]; bloco.tot4++; if (!vistos4.has(g)) { bloco.nov4++; vistos4.add(g); } }
  for (const f of c.frases) { if (f.tipo === 'nucleo') { bloco.nuc++; const n = (nucleos.get(f.texto) || 0) + 1; nucleos.set(f.texto, n); if (n > 1) bloco.nucRep++; } if (f.tipo === 'emocao') bloco.emo++; }
  bloco.pal += c.palavras; arcos[c.arco || 'piloto'] = (arcos[c.arco || 'piloto'] || 0) + 1;
  for (const t of c.plano) bloco.tipos[t] = (bloco.tipos[t] || 0) + 1;
  if (k % B === 0) {
    globalThis.gc?.();
    const mem = process.memoryUsage().heapUsed / 1e6;
    console.log(JSON.stringify({ ate: k, sPorCap: +((Date.now() - tb) / 1000 / B).toFixed(2), heapMB: +mem.toFixed(0), novos4gramasPct: +(100 * bloco.nov4 / bloco.tot4).toFixed(1), nucleosRepetidosPct: +(100 * bloco.nucRep / Math.max(1, bloco.nuc)).toFixed(1), emocaoPorCap: +(bloco.emo / B).toFixed(1), palPorCap: Math.round(bloco.pal / B), cenas: Object.entries(bloco.tipos).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([t, n]) => t + ':' + n).join(' ') }));
    tb = Date.now(); bloco = { pal: 0, nov4: 0, tot4: 0, nuc: 0, nucRep: 0, emo: 0, tipos: {} };
  }
}
console.log('total', ((Date.now() - t0) / 1000).toFixed(0), 's; arcos:', JSON.stringify(arcos));
