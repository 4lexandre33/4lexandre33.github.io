import { describe, it, expect } from 'vitest';
import { escolherPonderado, lerMemoriaEntreHistorias, FORMATO_MEMORIA } from '../../engine/src/procedural/memoria.js';
import { escreverProcedural } from '../../engine/src/procedural/planejador.js';
import { historias } from './lib-bp.js';
const H = historias(60);
const F = { personagens: [{ nome: 'Yuki', genero: 'f', papel: 'protagonista' }, { nome: 'Mahito', genero: 'm', papel: 'antagonista' }, { nome: 'Ren', genero: 'm', papel: 'aliado' }], lugares: ['vila', 'floresta'], objeto: 'amuleto', destino: 'sucesso', tom: 'aventura', cenas: 5 };
describe('programa BP · fase D', () => {
  it('BP-D01 nenhum movimento se repete na mesma história enquanto houver outro, e ninguém age antes de ser apresentado', () => {
    let repetidos = 0;
    for (const { r } of H) {
      const apresentados = new Set();
      for (const b of r.blocos) {
        for (const x of b.repetidos) { repetidos++; expect(x.forcado, `${b.funcao}: ${x.id} repetido com outro livre`).toBe(true); }
        if (b.funcao === 'apresentacao') apresentados.add(b.papeis.P);
        for (const [p, nome] of Object.entries(b.papeis)) if (p !== 'A' && !(b.funcao === 'apresentacao' && p === 'P') && !(p === 'P' && nome === b.papeis.A)) expect(apresentados.has(nome), `${nome} age em ${b.funcao} antes de ser apresentad`).toBe(true);
        const usados = new Set(); for (const m of b.movimentos) { expect(usados.has(m)).toBe(false); usados.add(m); }
      }
    }
    expect(repetidos).toBeGreaterThanOrEqual(0);
  });
  it('BP-D02 com a memória entre histórias, o reuso de movimentos entre duas histórias cai em relação ao reuso sem ela, e a memória volta em JSON', () => {
    let sem = 0, com = 0;
    for (let s = 1; s <= 6; s++) {
      const a = escreverProcedural({ ...F, semente: String(s) }); const b0 = escreverProcedural({ ...F, semente: String(s + 50) }); const b1 = escreverProcedural({ ...F, semente: String(s + 50) }, { memoria: JSON.parse(JSON.stringify(a.memoria)) });
      const ua = new Set(a.blocos.flatMap((x) => x.movimentos)); const r = (b) => { const m = b.blocos.flatMap((x) => x.movimentos); return m.filter((x) => ua.has(x)).length / m.length; };
      sem += r(b0); com += r(b1);
      expect(a.memoria.formato).toBe(FORMATO_MEMORIA); expect(b1.memoria.historias).toBe(2); expect(JSON.parse(JSON.stringify(b1.memoria))).toEqual(b1.memoria);
    }
    expect(com).toBeLessThan(sem);
    expect(lerMemoriaEntreHistorias({ formato: 'outro' })).toEqual({ formato: FORMATO_MEMORIA, historias: 0, movimentos: {} });
  }, 120000);
  it('BP-D03 temperatura 0 escolhe sempre o maior peso, a mesma semente dá o mesmo texto e, em muitas sementes, a frequência das escolhas segue os pesos', () => {
    const r0 = () => 0.999; expect(escolherPonderado([1, 5, 2], r0, 0)).toBe(1); expect(escolherPonderado([3, 3, 1], Math.random, 0)).toBe(0); expect(escolherPonderado([0, 0], Math.random, 1)).toBe(-1);
    let a = 1; const rnd = () => { a = (a * 48271) % 2147483647; return a / 2147483647; };
    const c = [0, 0, 0]; for (let i = 0; i < 20000; i++) c[escolherPonderado([1, 2, 7], rnd, 1)]++;
    expect(c[0] / 20000).toBeCloseTo(0.1, 1); expect(c[1] / 20000).toBeCloseTo(0.2, 1); expect(c[2] / 20000).toBeCloseTo(0.7, 1);
    const ficha = { ...F, semente: '9' };
    expect(escreverProcedural(ficha).texto).toBe(escreverProcedural({ ...ficha }).texto);
    expect(escreverProcedural(ficha, { modo: 'deterministico' }).texto).toBe(escreverProcedural(ficha, { temperatura: 0 }).texto);
    expect(escreverProcedural(ficha).texto).not.toBe(escreverProcedural({ ...ficha, semente: '10' }).texto);
    expect(escreverProcedural(ficha, { temperatura: 0 }).modo).toBe('deterministico');
  }, 120000);
});
