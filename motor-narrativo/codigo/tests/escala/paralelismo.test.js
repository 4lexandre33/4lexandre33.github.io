// v5.36 · P15-E-01: avaliação de candidatos em workers determinística — mesmo resultado com 1 e N workers; desempate
// determinístico (maior nota, depois menor índice).
import { describe, it, expect } from 'vitest';
import { avaliarEmParalelo, escolherDeterministico } from '../../tools/paralelo.mjs';
import * as M from '../../engine/src/index.js';

describe('paralelismo', () => {
  it('avaliação de candidatos em workers determinística', async () => {
    // candidatos de verdade: frases de uma obra, mais duplicatas (empates garantidos)
    const o = M.escreverObra({ capitulos: 2, semente: 'r1', universo: 'jujutsu', palavras: 700 });
    const frases = o.capitulos.flatMap((c) => c.texto.split(/(?<=[.!?])\s+/)).filter((f) => f.length > 20).slice(0, 60);
    const cands = [...frases, frases[3], frases[7], frases[3]];
    const um = await avaliarEmParalelo(cands, { workers: 1 });
    for (const w of [2, 3, 4]) { const r = await avaliarEmParalelo(cands, { workers: w }); expect(r.workers).toBe(w); expect(r.notas).toEqual(um.notas); expect(r.melhor).toBe(um.melhor); }
    expect(um.notas.every((x) => Number.isFinite(x))).toBe(true);
    // desempate: a duplicata (mesma nota) nunca vence o original de índice menor
    expect(um.notas[cands.length - 3]).toBe(um.notas[3]); expect(escolherDeterministico([5, 9, 9, 1])).toBe(1); expect(escolherDeterministico([7, 7, 7])).toBe(0);
    expect(um.melhor).toBeLessThan(frases.length);
    // mais workers que candidatos, e lista vazia
    expect((await avaliarEmParalelo(cands.slice(0, 2), { workers: 8 })).workers).toBe(2); expect(await avaliarEmParalelo([], { workers: 4 })).toMatchObject({ notas: [], melhor: -1 });
  }, 300000);
});
