// Programa MN · MN-J03 (30 capítulos integrais, três sementes por cenário)
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import * as M from '../../engine/src/index.js';
import { validarIntegral, validarObra, relatorioMarkdown } from '../../tools/mn/validar-integral.mjs';

describe('MN-J03', () => {
  it('MN-J03 Relatar por semente falhas, repetições, custos e capítulos bloqueados', async () => {
    /* o relatório tem uma linha por cenário e semente, com as quatro partes */
    const r = await validarIntegral({ M, capitulos: 3, sementes: ['t1', 't2', 't3'], cenarios: ['relogios-realista', 'jujutsu-fantasia'], extra: { palavras: 300 } });
    expect(r.linhas).toHaveLength(6); expect(new Set(r.linhas.map((l) => l.semente))).toEqual(new Set(['t1', 't2', 't3']));
    for (const l of r.linhas) { expect(l.capitulos).toBe(3); expect(l.falhas).toMatchObject({ excecao: null }); expect(typeof l.falhas.errosDeForma).toBe('number'); expect(typeof l.falhas.criticosGraves).toBe('number');
      expect(l.repeticoes).toHaveProperty('rep3'); expect(l.repeticoes).toHaveProperty('frasesRepetidas'); expect(l.custos.ms).toBeGreaterThan(0); expect(l.custos.palavras).toBeGreaterThan(0); expect(Array.isArray(l.bloqueados)).toBe(true); }
    expect(r.linhas.find((l) => l.cenario === 'jujutsu-fantasia').falhas.viradasFaltando).toBeInstanceOf(Array); expect(r.linhas.find((l) => l.cenario === 'relogios-realista').falhas.viradasFaltando).toBeNull();
    const md = relatorioMarkdown(r); expect(md.split('\n').filter((x) => /^\| (relogios|jujutsu)/.test(x))).toHaveLength(6);
    /* capítulo bloqueado: sem material novo, ou corpo abaixo de 40% da mediana; exceção da geração vira linha com o código */
    const curto = 'Palavra '.repeat(30); const longo = 'Ele andou até a porta e parou para ouvir o vento. '.repeat(40);
    const v = validarObra(M, { capitulos: [{ titulo: 'A', texto: longo }, { titulo: 'B', texto: longo, semMaterial: true }, { titulo: 'A', texto: curto }, { titulo: 'C', texto: longo }] }, { ms: 40 });
    expect(v.bloqueados.map((b) => b.capitulo)).toEqual([2, 3, 4]); expect(v.bloqueados[2].motivo).toMatch(/repete material/); expect(v.repeticoes.titulosRepetidos).toBe(1); expect(v.repeticoes.frasesRepetidas).toBeGreaterThan(0);
    const e = await validarIntegral({ M, capitulos: 2, sementes: ['t1'], cenarios: ['relogios-realista'], extra: { piso: -5 } });
    expect(e.linhas[0].falhas.excecao).toMatch(/PISO_INVALIDO/); expect(e.linhas[0].bloqueados[0].motivo).toBe('PISO_INVALIDO'); expect(e.resumo.comExcecao).toBe(1);
    /* a rodada integral registrada: cinco cenários × três sementes × 30 capítulos no tamanho padrão */
    const J = JSON.parse(readFileSync(new URL('../../docs/desenvolvimento/VALIDACAO_J03.json', import.meta.url)));
    expect(J.capitulos).toBe(30); expect(J.linhas).toHaveLength(15); expect(new Set(J.linhas.map((l) => l.cenario)).size).toBe(5);
    for (const l of J.linhas) { expect(l.falhas).toBeDefined(); expect(l.custos.ms).toBeGreaterThan(0); expect(l.bloqueados).toBeDefined(); if (!l.falhas.excecao) { expect(l.capitulos).toBe(30); expect(l.repeticoes).toBeDefined(); } }
  }, 300000);
});
