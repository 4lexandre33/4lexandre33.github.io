// v4.27 · P02-F-01: Top-K com índice em armazenamento paginado — episódios no frio (campos frios, blocos frios e
// segmentos de quem ficou ocioso): mesmo resultado da varredura, lendo só o resultado e os blocos que a cota manda abrir.
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

const gerador = (s) => { let h = s >>> 0; return () => { h = (h + 0x6d2b79f5) >>> 0; let t = h; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const PAL = 'farol chuva espada promessa treino templo pista contrato lição herdeiro jardim ponte barco carta ferida cura segredo mentira'.split(' ');
const LUG = ['templo', 'jardim', 'porto', 'colégio']; const GENTE = ['A', 'B', 'C', 'D'];
const resumo = (r) => r.map((x) => `${x.ep.idx}:${x.R}:${x.ep.oque}`).join(' | ');

describe('P02-F-01', () => {
  it('recuperação Top-K com índice em armazenamento paginado', () => {
    let consultas = 0, comBloco = 0, hidratacoes = 0;
    for (const semente of [1, 2, 3]) {
      const rnd = gerador(semente); const frio = M.criarFrio(); const cont = {}; const ler0 = frio.ler; frio.ler = (c, k) => { cont[c] = (cont[c] || 0) + 1; return ler0(c, k); };
      const MEM = M.criarMemoria({ frio, normalizacaoFixa: 0.062, capsBlocoFrio: 20 });
      // A é consultado todo capítulo (fica com blocos frios); B, C e D ficam ociosos (os episódios viram segmentos)
      for (let c = 1; c <= 240; c++) {
        MEM.definirTrabalho({ cap: c });
        for (let k = 0; k < 8; k++) { const dono = k < 4 ? 'A' : GENTE[1 + Math.floor(rnd() * 3)];
          MEM.gravar(dono, { cap: c, oque: Array.from({ length: 2 + Math.floor(rnd() * 4) }, () => PAL[Math.floor(rnd() * PAL.length)]).join(' '), lugar: LUG[Math.floor(rnd() * 4)], com: rnd() < 0.5 ? [GENTE[Math.floor(rnd() * 4)]] : [], importancia: +rnd().toFixed(2), emo: +rnd().toFixed(2), pendente: rnd() < 0.02 }); }
        MEM.recuperar('A', { cap: c, texto: PAL[c % PAL.length] }); if (c > 6) MEM.esfriar(c - 6);
      }
      expect(MEM.blocosFrios().blocos).toBeGreaterThan(5);
      for (let q = 0; q < 60; q++) {
        const dono = q % 3 ? 'A' : GENTE[1 + (q % 3)]; const limite = 1 + Math.floor(rnd() * 8); const pesos = rnd() < 0.5 ? M.PESOS_RELEVANCIA : M.PESOS_LEMBRANCA;
        const ctx = { cap: 240, texto: Array.from({ length: Math.floor(rnd() * 3) }, () => PAL[Math.floor(rnd() * PAL.length)]).join(' '), lugar: rnd() < 0.5 ? LUG[q % 4] : null, presentes: rnd() < 0.5 ? [GENTE[(q + 1) % 4]] : [] };
        for (const k of Object.keys(cont)) delete cont[k];
        const a = resumo(MEM.recuperar(dono, ctx, { limite, pesos })); const lidos = { ...cont }; const blocos = MEM.blocosFrios().lidosNaUltimaConsulta;
        // leituras ≤ K (o resultado volta do frio) + blocos visitados (blocos frios abertos e segmentos reidratados)
        const visitados = blocos + (lidos.seg || 0); const total = Object.values(lidos).reduce((s, x) => s + x, 0);
        expect(total, JSON.stringify({ lidos, limite, blocos })).toBeLessThanOrEqual(limite + visitados);
        consultas++; if (blocos) comBloco++; if (lidos.seg) hidratacoes++;
        expect(a).toBe(resumo(MEM.recuperar(dono, ctx, { limite, pesos, varredura: true })));
      }
    }
    expect(comBloco).toBeGreaterThan(0); expect(comBloco).toBeLessThan(consultas); expect(hidratacoes).toBeGreaterThan(0);
  }, 240000);
});
