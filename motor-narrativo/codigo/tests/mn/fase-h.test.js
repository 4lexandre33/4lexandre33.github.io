// Programa MN · fase H (linguagem escrita e montagem)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
import { contarIndependente } from '../../tools/mn/contador-independente.mjs';
import { pacoteMaresDeVidro } from '../../tools/mn/fixtures.mjs';

describe('MN-H', () => {
  it('MN-H11 Hifens, numerais, cabeçalhos e diálogos têm regra escrita; dois contadores independentes dão o mesmo número em 50 capítulos', () => {
    // a regra escrita, caso a caso, nos dois contadores
    const casos = [['Título\n\nO guarda-chuva ficou.', 'Título', 3], ['Cap\n— Vem — disse ela.', 'Cap', 3], ['X\n—Vem!', 'X', 1], ['T\n3,5 litros e 1.000 moedas às 12h30 de 2026.', 'T', 9], ['T\n" … "', 'T', 0], ['T\nd\'água fá-lo', 'T', 2], ['T\nfim.\u00a0Outra', 'T', 2]];
    for (const [t, ti, n] of casos) { expect(M.contarPalavrasCorpo(t, ti), t).toBe(n); expect(contarIndependente(t, ti), t).toBe(n); }
    expect(Object.keys(M.REGRA_CONTAGEM)).toEqual(['corpo', 'palavra', 'hifen', 'numeral', 'travessaoSozinho']);
    // 50 capítulos reais: 25 do piloto e 25 de um universo livre
    const caps = [...M.escreverObra({ semente: 'mn-h11', capitulos: 25, palavras: 1000 }).capitulos, ...M.escreverObra({ semente: 'mn-h11', capitulos: 25, palavras: 1000, pacote: pacoteMaresDeVidro(M) }).capitulos];
    expect(caps).toHaveLength(50);
    for (const c of caps) { const a = M.contarPalavrasCorpo(c.texto, c.titulo); expect(a, `cap ${c.numero}`).toBe(contarIndependente(c.texto, c.titulo)); expect(a).toBeGreaterThan(100); }
  }, 240000);
});
