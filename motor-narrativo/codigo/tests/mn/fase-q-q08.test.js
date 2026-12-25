// Programa MN · MN-Q08 (testes distribuídos entre histórias inéditas, piloto, dois protagonistas e gêneros)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
import { rodarMatriz } from '../../tools/mn/matriz-cenarios.mjs';

describe('MN-Q08', () => {
  it('MN-Q08 Cenário sem magia nem combate não herda portal, técnica ou título residual do piloto', async () => {
    const r = await rodarMatriz({ M });
    expect(r.cenarios.map((c) => c.id)).toEqual(['relogios-realista', 'relogios-terror', 'mares-dois-protagonistas', 'jujutsu-fantasia', 'ilhas-realista']);
    for (const c of r.cenarios) { expect(c.problemas, c.id).toEqual([]); expect(c.capitulos).toBe(3); expect(c.palavras).toBeGreaterThan(0); }
    expect(r.residuo).toEqual(expect.arrayContaining(['Gojo', 'Infinito', 'portal', 'técnica', 'O menino que acordou duas vezes'])); /* o resíduo é tirado de uma obra do piloto */
    expect(r.cenarios.find((c) => c.id === 'mares-dois-protagonistas').focos).toEqual(expect.arrayContaining(['Lara', 'Nádia']));
    /* negativo: o detector acharia resíduo e combate se viessem (texto plantado num cenário sem magia nem combate) */
    const F = await import('../../tools/mn/fixtures.mjs'); const o = M.escreverObra({ pacote: F.pacoteCidadeDosRelogios(M), semente: 'q08-neg', capitulos: 1, palavras: 400 });
    const plantado = { ...o, capitulos: [{ ...o.capitulos[0], titulo: 'Capítulo 1 — O menino que acordou duas vezes', texto: o.capitulos[0].texto + ' Teodora abriu um portal com a técnica do Infinito e golpeou Hélio.' }] };
    const r2 = await rodarMatriz({ M: { ...M, escreverObra: (op) => (op.pacote?.manifesto?.id === 'cidade-dos-relogios' && op.genero === 'realista' ? plantado : M.escreverObra(op)) }, capitulos: 1 });
    const p = r2.cenarios.find((c) => c.id === 'relogios-realista').problemas.join(' | ');
    for (const w of ['portal', 'técnica', 'Infinito', 'O menino que acordou duas vezes', 'golpeou']) expect(p).toContain(w);
    /* estrutura do universo adaptado: chaves de estado com nome do piloto passam para o vocabulário do universo */
    const ilhas = M.escreverObra({ universo: 'ilhas-de-sal', semente: 'q08-k', capitulos: 2, palavras: 600 }); expect(Object.keys(ilhas.mundo?.controle || {})).not.toContain('Infinito'); expect(JSON.stringify(ilhas.mundo)).not.toMatch(/"(toji|geto|megumi)"/);
  }, 400000);
});
