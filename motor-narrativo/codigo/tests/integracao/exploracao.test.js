// v5.33 · P12-D-01: softmax estável com temperatura e invalidez zerada — a escolha exploratória entre opções.
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

const soma = (p) => p.reduce((a, x) => a + x, 0);
describe('exploração', () => {
  it('softmax estável com temperatura e invalidez zerada', () => {
    // NaN, ±infinito e não-números recebem probabilidade 0; negativos são utilidades válidas
    const p = M.softmax([1, NaN, -2, Infinity, -Infinity, 3]);
    expect([p[1], p[3], p[4]]).toEqual([0, 0, 0]); expect(p[2]).toBeGreaterThan(0); expect(soma(p)).toBeCloseTo(1, 12); expect(p[5]).toBeGreaterThan(p[0]);
    // estável: utilidades enormes ou minúsculas não estouram nem dão NaN, e só a diferença importa
    for (const k of [1e308, -1e308, 1e-300]) { const q = M.softmax([k, k - 1, k + 1].map((x) => (Number.isFinite(x) ? x : k))); expect(q.every((x) => Number.isFinite(x) && x >= 0)).toBe(true); expect(soma(q)).toBeCloseTo(1, 9); }
    const a = M.softmax([1, 2, 3]), b = M.softmax([1001, 1002, 1003]); a.forEach((x, i) => expect(x).toBeCloseTo(b[i], 12));
    // temperatura: alta → quase uniforme (explora); baixa → quase só a melhor (aproveita); inválida ou ≤ 0 → 1
    const alta = M.softmax([1, 2, 3], 1e6), baixa = M.softmax([1, 2, 3], 1e-6);
    alta.forEach((x) => expect(x).toBeCloseTo(1 / 3, 4)); expect(baixa[2]).toBeCloseTo(1, 9); expect(baixa[0]).toBe(0);
    for (const T of [0, -1, NaN, Infinity]) expect(M.softmax([1, 2, 3], T)).toEqual(M.softmax([1, 2, 3], 1));
    // tudo inválido: nada a escolher (zeros), e o sorteio devolve -1; lista vazia idem
    expect(M.softmax([NaN, Infinity])).toEqual([0, 0]); expect(M.softmax([])).toEqual([]); expect(M.sortear(M.softmax([NaN, NaN]), Math.random)).toBe(-1);
    // o sorteio nunca escolhe o inválido, e as frequências seguem as probabilidades
    let s = 7; const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    const pr = M.softmax([0, NaN, 1, 2], 1); const cont = [0, 0, 0, 0]; for (let i = 0; i < 20000; i++) cont[M.sortear(pr, rnd)]++;
    expect(cont[1]).toBe(0); cont.forEach((n, i) => expect(n / 20000).toBeCloseTo(pr[i], 1));
    // temperatura menor aproveita mais: a melhor opção é escolhida com mais frequência
    const freq = (T) => { let c = 0; const q = M.softmax([0, 1, 2], T); for (let i = 0; i < 5000; i++) if (M.sortear(q, rnd) === 2) c++; return c; };
    expect(freq(0.3)).toBeGreaterThan(freq(1)); expect(freq(1)).toBeGreaterThan(freq(5));
  });
});
