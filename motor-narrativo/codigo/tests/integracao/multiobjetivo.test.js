// v5.28 · P11-C-01: seleção lexicográfica — restrições antes de preferências.
// Uma contradição grave (crítico "duro") nunca é compensada por estilo: entre dois candidatos, vence o que viola menos
// restrições duras; a nota de estilo só desempata entre os que violam o mesmo tanto.
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
import { selecionar } from '../../engine/src/revisao.js';

describe('seleção multiobjetivo', () => {
  it('seleção lexicográfica: restrições antes de preferências', () => {
    // a comparação: menos violações duras primeiro; depois a nota
    const c = M.compararLexicografico;
    expect(c({ duras: 0, total: 40 }, { duras: 1, total: 99 })).toBeLessThan(0); // estilo excelente não compensa contradição grave
    expect(c({ duras: 1, total: 99 }, { duras: 2, total: 100 })).toBeLessThan(0);
    expect(c({ duras: 0, total: 70 }, { duras: 0, total: 60 })).toBeLessThan(0); // mesmas restrições: a preferência desempata
    expect(c({ duras: 0, total: 60 }, { duras: 0, total: 60 })).toBe(0);
    // NaN e ausentes não ganham: violação inválida conta como violada, nota inválida como a pior
    expect(c({ duras: NaN, total: 100 }, { duras: 0, total: 10 })).toBeGreaterThan(0); expect(c({ duras: 0, total: NaN }, { duras: 0, total: 10 })).toBeGreaterThan(0);

    // escolher entre candidatos: a lista vem com o motivo da escolha
    const r = M.escolherLexicografico([
      { id: 'brilhante', duras: 1, total: 98, violacoes: ['contradição: Shoko morta voltou a falar'] },
      { id: 'simples', duras: 0, total: 41 },
      { id: 'boa', duras: 0, total: 63 },
      { id: 'pior', duras: 3, total: 100 },
    ]);
    expect(r.melhor.id).toBe('boa'); expect(r.ordem.map((x) => x.id)).toEqual(['boa', 'simples', 'brilhante', 'pior']);
    expect(r.motivo).toBe('sem violações duras; venceu pela nota (63 contra 41)');
    expect(M.escolherLexicografico([{ id: 'a', duras: 2, total: 90 }, { id: 'b', duras: 1, total: 10 }]).motivo).toBe('violou menos restrições duras (1 contra 2)');
    expect(M.escolherLexicografico([])).toEqual({ melhor: null, ordem: [], motivo: 'nenhum candidato' });

    // na seleção de candidatos (revisao.selecionar): avaliar pode devolver { duras, total } e aí a ordem é lexicográfica
    const textos = ['a frase bonita que contradiz', 'a frase simples e certa', 'outra frase certa e melhor'];
    let i = 0; const s = selecionar(() => textos[i++ % 3], (t) => (/contradiz/.test(t) ? { duras: 1, total: 99 } : /melhor/.test(t) ? { duras: 0, total: 60 } : { duras: 0, total: 50 }), { min: 3, max: 3 });
    expect(s.melhor).toBe('outra frase certa e melhor');
    i = 0; expect(selecionar(() => textos[i++ % 3], (t) => t.length, { min: 3, max: 3 }).melhor).toBe('a frase bonita que contradiz'); // número: o comportamento antigo

    // na pontuação de capítulo: com uma contradição dura, a nota tem teto, e a comparação lexicográfica põe o capítulo
    // limpo na frente mesmo quando a nota dele é menor que o teto
    const limpo = { duras: 0, total: 55 }; const sujo = { duras: 1, total: 60 };
    expect(sujo.total).toBeGreaterThan(limpo.total); expect(c(limpo, sujo)).toBeLessThan(0);

    // na revisão: uma edição que tira uma contradição dura é aceita mesmo se a nota cai; uma que cria é recusada
    expect(M.aceitaRevisao({ duras: 1, total: 60 }, { duras: 0, total: 52 })).toBe(true);
    expect(M.aceitaRevisao({ duras: 0, total: 52 }, { duras: 1, total: 60 })).toBe(false);
    expect(M.aceitaRevisao({ duras: 0, total: 52 }, { duras: 0, total: 51 })).toBe(false);
    expect(M.aceitaRevisao({ duras: 0, total: 52 }, { duras: 0, total: 52 })).toBe(true);
  });

  it('fronteira de Pareto entre candidatos válidos', () => {
    const D = ['estilo', 'coerencia', 'ritmo'];
    const C = [
      { id: 'a', duras: 0, estilo: 0.9, coerencia: 0.6, ritmo: 0.5 },
      { id: 'b', duras: 0, estilo: 0.7, coerencia: 0.8, ritmo: 0.6 },
      { id: 'c', duras: 0, estilo: 0.6, coerencia: 0.5, ritmo: 0.4 }, // dominado por a e por b
      { id: 'd', duras: 0, estilo: 0.7, coerencia: 0.8, ritmo: 0.5 }, // dominado por b (igual em dois, pior em um)
      { id: 'e', duras: 1, estilo: 1, coerencia: 1, ritmo: 1 }, // inválido: viola restrição dura, nem entra
    ];
    const F = M.fronteiraDePareto(C, D);
    expect(F.validos.map((x) => x.id)).toEqual(['a', 'b', 'c', 'd']); expect(F.fronteira.map((x) => x.id)).toEqual(['a', 'b']);
    expect(F.dominados.map((x) => [x.candidato.id, x.por.id])).toEqual([['c', 'a'], ['d', 'b']]);
    // a escolha sai sempre da fronteira — candidato dominado nunca é escolhido, quaisquer que sejam os pesos
    for (const pesos of [{}, { estilo: 10 }, { coerencia: 10 }, { ritmo: 10 }, { estilo: 0, coerencia: 0, ritmo: 0 }]) {
      const r = M.escolherNaFronteira(C, D, pesos); expect(['a', 'b']).toContain(r.melhor.id); expect(F.dominados.map((x) => x.candidato.id)).not.toContain(r.melhor.id);
    }
    expect(M.escolherNaFronteira(C, D, { estilo: 10 }).melhor.id).toBe('a'); expect(M.escolherNaFronteira(C, D, { coerencia: 10 }).melhor.id).toBe('b');
    expect(M.escolherNaFronteira(C, D).motivo).toMatch(/^2 na fronteira, 2 dominados descartados/);
    // propriedade: em listas sorteadas, nenhum escolhido é dominado por outro válido
    let s = 5; const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    for (let k = 0; k < 300; k++) {
      const L = Array.from({ length: 2 + (k % 7) }, (_, i) => ({ id: i, duras: rnd() < 0.2 ? 1 : 0, estilo: rnd(), coerencia: rnd(), ritmo: rnd() > 0.95 ? NaN : rnd() }));
      const r = M.escolherNaFronteira(L, D, { estilo: rnd(), coerencia: rnd(), ritmo: rnd() }); if (!r.melhor) continue;
      const v = (x, d) => (Number.isFinite(x[d]) ? x[d] : -Infinity);
      expect(r.validos.some((o) => o !== r.melhor && D.every((d) => v(o, d) >= v(r.melhor, d)) && D.some((d) => v(o, d) > v(r.melhor, d)))).toBe(false);
    }
    expect(M.escolherNaFronteira([], D)).toMatchObject({ melhor: null, motivo: 'nenhum candidato válido' });
  });
});

