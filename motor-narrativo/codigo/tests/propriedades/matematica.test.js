// P15-B · propriedades numéricas: listas enormes, NaN, infinitos, temperatura degenerada, probabilidade zero para inválidos
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
describe('matemática segura', () => {
  it('máximo e mínimo de 1 milhão de valores sem estourar a pilha', () => { const v = Array.from({ length: 1e6 }, (_, i) => (i * 7919) % 1e6); expect(M.maxDe(v)).toBe(999999); expect(M.minDe(v)).toBe(0); expect(M.maxDe([], 0)).toBe(0); expect(M.maxDe([NaN, 3, Infinity])).toBe(3); });
  it('softmax soma 1, é estável com utilidades enormes e zera inválidos', () => { for (let k = 0; k < 200; k++) { const u = Array.from({ length: 1 + (k % 7) }, (_, i) => (i - 3) * 10 ** (k % 6) ); u[k % u.length] = k % 5 === 0 ? NaN : u[k % u.length]; const p = M.softmax(u, k % 3 === 0 ? 0 : 0.5 + (k % 4)); const s = p.reduce((a, x) => a + x, 0); expect(p.every((x) => x >= 0 && Number.isFinite(x))).toBe(true); if (u.some(Number.isFinite)) expect(s).toBeCloseTo(1, 9); u.forEach((x, i) => { if (!Number.isFinite(x)) expect(p[i]).toBe(0); }); } expect(M.softmax([-Infinity, -Infinity])).toEqual([0, 0]); });
  it('sortear nunca escolhe probabilidade zero e respeita a semente', () => { let a = 5; const rnd = () => { a = (a * 16807) % 2147483647; return a / 2147483647; }; for (let k = 0; k < 500; k++) { const i = M.sortear([0, 0.3, 0, 0.7], rnd); expect([1, 3]).toContain(i); } expect(M.sortear([0, 0], rnd)).toBe(-1); });
  it('normalizar trata lista constante e valores inválidos', () => { expect(M.normalizar([2, 2, 2])).toEqual([0, 0, 0]); expect(M.normalizar([0, NaN, 10])).toEqual([0, 0, 1]); });

  it('auditoria de todas as fórmulas listadas na seção 121', async () => {
    const { readFileSync } = await import('node:fs');
    const doc = readFileSync(new URL('../../docs/desenvolvimento/AUDITORIA_MATEMATICA.md', import.meta.url), 'utf8');
    const linhas = doc.split('\n').filter((l) => /^\| [A-ZÁ-Ú]/.test(l) && !l.startsWith('| Categoria')).map((l) => l.split('|').map((x) => x.trim()));
    const CATEGORIAS = ['Probabilidade', 'Pesos', 'Normalização', 'Seleção', 'Ranking', 'Similaridade', 'Relevância', 'Memória', 'Esquecimento', 'Decaimento', 'Emoção', 'Ritmo', 'Tensão', 'Pressão', 'Utilidade', 'Recompensa', 'Penalidade', 'Aprendizado', 'Calibração'];
    expect([...new Set(linhas.map((l) => l[1]))].sort()).toEqual([...CATEGORIAS].sort()); // todas as categorias da seção 121
    for (const l of linhas) expect(l[4].length * l[5].length, l[1]).toBeGreaterThan(0); // cada fórmula com hipóteses e extremos
    const X = [0, -1, 1, 2, NaN, Infinity, -Infinity, 1e300, -1e300, 1e-300, undefined, null, '3'];
    const fin = (v) => typeof v === 'number' && Number.isFinite(v);
    const em = (v, a, b) => fin(v) && v >= a && v <= b;
    let a0 = 7; const rnd = () => { a0 = (a0 * 16807) % 2147483647; return a0 / 2147483647; };
    const CHECKS = {
      chanceDeSucesso: (f) => { for (const p of X) for (const q of X) { expect(em(f(p, { s: q, f: q }, q), 0, 0.97)).toBe(true); } expect(f(0.5, { s: 1e9, f: 0 }, 9)).toBe(0.97); expect(f(0.6, { s: 3, f: 1 }, 2)).toBeCloseTo((1.2 + 3) / 6 + 0.08, 10); },
      surpresaDe: (f) => { for (const p of X) expect(em(f(p), 0, 20)).toBe(true); expect(f(0.5)).toBe(1); expect(f(0)).toBeCloseTo(19.93, 2); },
      pesosDoAgente: (f) => { for (const v of X) for (const w of Object.values(f({ tracos: { risco: v, empatia: v, ambicao: v, prudencia: v } }))) expect(em(w, 0.05, 100)).toBe(true); },
      pesoObjetivo: (f) => { for (const v of X) expect(fin(f({ valor: v, prazo: v, aposta: true }, v, v))).toBe(true); expect(f(null, 1)).toBe(0); },
      normalizar: (f) => { expect(f([2, 2, 2])).toEqual([0, 0, 0]); for (const v of f(X.filter((x) => typeof x === 'number'))) expect(em(v, 0, 1)).toBe(true); expect(f([])).toEqual([]); },
      softmax: (f) => { for (const T of [1, 0, -1, 1e-300, 1e300, NaN]) { const p = f([1e308, -1e308, NaN, 3], T); expect(p.every((x) => em(x, 0, 1))).toBe(true); expect(p.reduce((s, x) => s + x, 0)).toBeCloseTo(1, 9); } expect(f([], 1)).toEqual([]); },
      sortear: (f) => { expect(f([0, 0], rnd)).toBe(-1); expect(f([], rnd)).toBe(-1); for (let i = 0; i < 200; i++) expect(f([NaN, -1, 0, 2, Infinity * 0], rnd)).toBe(3); },
      topK: (f) => { expect(f([3, 1, 2], 0, (a, b) => a - b)).toEqual([]); expect(f([], 3, (a, b) => a - b)).toEqual([]); expect(f([5, 1, 4, 2], 2, (a, b) => b - a)).toEqual([5, 4]); },
      semelhancaForma: (f) => { expect(f('', '')).toBe(1); expect(f('abc', '')).toBe(0); expect(f('a'.repeat(300), 'b'.repeat(300))).toBe(0); expect(em(f('abcd', 'abdc'), 0, 1)).toBe(true); },
      entropia: (f) => { for (const ps of [[], [0, 0], [NaN, 1], [1e308, 1e308], [-1, 1], [Infinity, 1]]) expect(em(f(ps), 0, 64)).toBe(true); expect(f([1, 1])).toBeCloseTo(1, 9); },
      'criarEmocional().ler': () => {}, 'criarEmocional().sentir': () => {},
      criarEmocional: (f) => { const E = f(); for (const v of X) E.sentir('medo', v, v); E.sentir('raiva', 1, 3);
        for (const c of [-1e9, 0, 3, 50, 1e9, NaN]) { const r = E.ler(c); for (const v of [...Object.values(r.emocao), ...Object.values(r.humor), ...Object.values(r.estado)]) expect(fin(v)).toBe(true); for (const v of Object.values(r.emocao)) expect(v).toBeGreaterThanOrEqual(0); }
        expect(E.ler(1e9).emocao).toEqual({}); expect(E.ler(3).emocao.raiva).toBeGreaterThan(E.ler(4).emocao.raiva ?? 0); expect(E.ler(10).emocao.raiva).toBeUndefined(); /* esquecida abaixo de 0,001 */ },
      avaliarOCC: (f) => { for (const v of X) for (const resp of ['eu', 'outro', 'acaso']) for (const e of f({ desejabilidade: v, expectativa: v, controle: v, responsavel: resp, futuro: !!v, quem: 'x' })) expect(fin(e.intensidade)).toBe(true); },
      alvoTensao: (f) => { for (const c of X) for (const n of X) expect(em(f(c, n), 0.1, 0.95)).toBe(true); for (const t of X) for (const w of X) expect(em(f(3, 10, { tensao: t, nivel: 'arco' }, w), 0.1, 0.95)).toBe(true); },
      medirTrecho: (f) => { const r = f({ frases: [], eventos: [], palavras: 0 }); for (const [k, v] of Object.entries(r)) if (!k.startsWith('__')) expect(fin(v), k).toBe(true); },
      avaliarOpcao: (f) => { for (const v of X) { const r = f({ beneficio: v, custo: v, chance: v, risco: v, prazo: v, reputacao: v }, { tracos: { risco: v } }); expect(em(r.nota, 0, 1)).toBe(true); } },
      amostraBeta: (f) => { for (const a of X) for (const b of X) expect(em(f(a, b, rnd), 0, 1)).toBe(true); let m = 0; for (let i = 0; i < 2000; i++) m += f(2, 6, rnd); expect(m / 2000).toBeCloseTo(0.25, 1); },
      pontuarCapitulo: (f) => { const r = f({ frases: [], texto: '' }); expect(em(r.total, 0, 100)).toBe(true); },
      intensidadeBase: (f) => { for (const v of X) for (const w of X) expect(em(f({ intensidade: v, tracos: { risco: w } }, { risco: v }), 0, 1)).toBe(true); },
    };
    for (const l of linhas) {
      const [, nome, arq] = l[2].match(/^`([^`]+)` \(`([^`]+)`\)/) || [];
      expect(nome, l[2]).toBeTruthy(); expect(CHECKS[nome], `extremos de ${nome}`).toBeTruthy();
      const base = nome.replace(/\(\)\..*$/, ''); const mod = await import(`../../engine/src/${arq}`); expect(typeof mod[base], `${base} exportada por ${arq}`).toBe('function');
      CHECKS[base](mod[base]);
    }
  }, 120000);
});

