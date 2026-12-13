// v4.5 · P02-F: recuperação por índice invertido + poda por blocos = varredura completa (mesmo resultado, menos trabalho).
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

const gerador = (s) => { let h = s >>> 0; return () => { h = (h + 0x6d2b79f5) >>> 0; let t = h; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const PAL = 'farol chuva espada promessa treino templo pista contrato lição herdeiro jardim ponte barco carta ferida cura segredo mentira'.split(' ');
const LUG = ['templo', 'jardim', 'porto', 'colégio'];
const GENTE = ['A', 'B', 'C', 'D'];
const resumo = (r) => r.map((x) => `${x.ep.idx}:${x.R}`).join(' ');

function povoar(MEM, rnd, n) {
  for (let i = 0; i < n; i++) {
    const cap = Math.floor(i / 12) + 1; const dono = GENTE[Math.floor(rnd() * GENTE.length)];
    const pal = Array.from({ length: 2 + Math.floor(rnd() * 4) }, () => PAL[Math.floor(rnd() * PAL.length)]);
    MEM.gravar(dono, { cap, oque: pal.join(' '), lugar: LUG[Math.floor(rnd() * LUG.length)], com: rnd() < 0.5 ? [GENTE[Math.floor(rnd() * 4)]] : [], importancia: +(rnd()).toFixed(2), emo: +(rnd()).toFixed(2), pendente: rnd() < 0.03, resultado: ['sim', 'nao', 'simMas', 'naoEPior'][Math.floor(rnd() * 4)] });
  }
}

describe('recuperação com índice e poda (P02-F)', () => {
  it('dá exatamente o mesmo Top-K da varredura completa (sementes, pesos, filtros e revisões variados)', () => {
    for (const semente of [1, 2, 3, 4, 5, 6]) {
      const rnd = gerador(semente); const MEM = M.criarMemoria(); povoar(MEM, rnd, 1500);
      for (let q = 0; q < 60; q++) {
        const dono = GENTE[q % 4]; const cap = 60 + Math.floor(rnd() * 120);
        const ctx = { cap, texto: Array.from({ length: Math.floor(rnd() * 3) }, () => PAL[Math.floor(rnd() * PAL.length)]).join(' '), lugar: rnd() < 0.5 ? LUG[q % 4] : null, presentes: rnd() < 0.5 ? [GENTE[(q + 1) % 4]] : [], minIdade: rnd() < 0.3 ? 3 : 0, incluirArquivados: rnd() < 0.3 };
        const pesos = rnd() < 0.5 ? M.PESOS_RELEVANCIA : M.PESOS_LEMBRANCA; const limite = 1 + Math.floor(rnd() * 8);
        expect(resumo(MEM.recuperar(dono, ctx, { limite, pesos }))).toBe(resumo(MEM.recuperar(dono, ctx, { limite, pesos, varredura: true })));
        if (rnd() < 0.3) MEM.lembrancaPara(dono, ctx); // revisões mudam a acessibilidade e a cota do bloco
      }
    }
  });
  it('com muitos episódios, pontua uma fração pequena e responde mais rápido que a varredura', () => {
    const rnd = gerador(42); const MEM = M.criarMemoria(); povoar(MEM, rnd, 120000);
    const ctx = { cap: 10000, texto: 'farol' }; // ~1/6 dos episódios têm o termo; os outros só entram se a cota do bloco alcançar o K-ésimo
    let t = performance.now(); for (let i = 0; i < 10; i++) MEM.recuperar('A', ctx); const comIndice = performance.now() - t;
    t = performance.now(); for (let i = 0; i < 10; i++) MEM.recuperar('A', ctx, { varredura: true }); const varrendo = performance.now() - t;
    expect(resumo(MEM.recuperar('A', ctx))).toBe(resumo(MEM.recuperar('A', ctx, { varredura: true })));
    expect(comIndice).toBeLessThan(varrendo / 2);
    console.log(`recuperação entre 120 mil episódios: com índice ${(comIndice / 10).toFixed(1)} ms, varrendo ${(varrendo / 10).toFixed(1)} ms`);
  }, 120000);
});
