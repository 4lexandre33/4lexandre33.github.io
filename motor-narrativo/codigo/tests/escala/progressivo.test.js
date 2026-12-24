// v5.39 · P16-E-01: escala progressiva em modo semântico (só o estado anda, sem superfície).
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import * as M from '../../engine/src/index.js';

describe('escala progressiva', () => {
  it('escala 10 → 100.000 capítulos em modo semântico', () => {
    // ao vivo: 10 → 10.000 (o trecho de 100.000 fica na tabela registrada pela ferramenta, ~8 s)
    const r = M.simularEmModoSemantico({ marcos: [10, 100, 1000, 10000] }); const T = r.tabela;
    expect(T.map((x) => x.capitulos)).toEqual([10, 100, 1000, 10000]);
    for (const x of T) for (const k of ['ms', 'msPorCapNoTrecho', 'estadoKB']) expect(Number.isFinite(x[k])).toBe(true);
    // tempo linear: o custo por capítulo não cresce com a escala (o último trecho não é mais caro que o de 100 → 1.000, com folga)
    expect(T[3].msPorCapNoTrecho).toBeLessThan(T[2].msPorCapNoTrecho * 3);
    // o estado exportado fica limitado: de 1.000 para 10.000 capítulos ele quase não cresce
    expect(T[3].estadoKB).toBeLessThan(T[2].estadoKB * 1.5); expect(r.vivos).toBe(3);
    // a tabela registrada (tools/escala-semantica.mjs) chega a 100.000 capítulos
    const reg = JSON.parse(readFileSync(new URL('../../docs/desenvolvimento/ESCALA_SEMANTICA.json', import.meta.url), 'utf8'));
    expect(reg.maiorTesteRegistrado).toBeGreaterThanOrEqual(100000); expect(reg.tabela.map((x) => x.capitulos)).toEqual([10, 100, 1000, 10000, 100000]);
    expect(reg.tabela.at(-1).estadoKB).toBeLessThan(reg.tabela[2].estadoKB * 1.5); expect(reg.tabela.at(-1).heapMB).toBeLessThan(512);
    // determinismo do estado: duas rodadas iguais dão o mesmo estado
    const a = M.simularEmModoSemantico({ marcos: [200] }), b = M.simularEmModoSemantico({ marcos: [200] }); expect(a.tabela[0].estadoKB).toBe(b.tabela[0].estadoKB);
  }, 120000);
});
