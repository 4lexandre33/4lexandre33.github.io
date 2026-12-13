// P15-B · propriedades numéricas: listas enormes, NaN, infinitos, temperatura degenerada, probabilidade zero para inválidos
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
describe('matemática segura', () => {
  it('máximo e mínimo de 1 milhão de valores sem estourar a pilha', () => { const v = Array.from({ length: 1e6 }, (_, i) => (i * 7919) % 1e6); expect(M.maxDe(v)).toBe(999999); expect(M.minDe(v)).toBe(0); expect(M.maxDe([], 0)).toBe(0); expect(M.maxDe([NaN, 3, Infinity])).toBe(3); });
  it('softmax soma 1, é estável com utilidades enormes e zera inválidos', () => { for (let k = 0; k < 200; k++) { const u = Array.from({ length: 1 + (k % 7) }, (_, i) => (i - 3) * 10 ** (k % 6) ); u[k % u.length] = k % 5 === 0 ? NaN : u[k % u.length]; const p = M.softmax(u, k % 3 === 0 ? 0 : 0.5 + (k % 4)); const s = p.reduce((a, x) => a + x, 0); expect(p.every((x) => x >= 0 && Number.isFinite(x))).toBe(true); if (u.some(Number.isFinite)) expect(s).toBeCloseTo(1, 9); u.forEach((x, i) => { if (!Number.isFinite(x)) expect(p[i]).toBe(0); }); } expect(M.softmax([-Infinity, -Infinity])).toEqual([0, 0]); });
  it('sortear nunca escolhe probabilidade zero e respeita a semente', () => { let a = 5; const rnd = () => { a = (a * 16807) % 2147483647; return a / 2147483647; }; for (let k = 0; k < 500; k++) { const i = M.sortear([0, 0.3, 0, 0.7], rnd); expect([1, 3]).toContain(i); } expect(M.sortear([0, 0], rnd)).toBe(-1); });
  it('normalizar trata lista constante e valores inválidos', () => { expect(M.normalizar([2, 2, 2])).toEqual([0, 0, 0]); expect(M.normalizar([0, NaN, 10])).toEqual([0, 0, 1]); });
});
