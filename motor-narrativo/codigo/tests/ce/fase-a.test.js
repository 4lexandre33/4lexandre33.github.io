// Programa CE · fase A (triagem da lista de 46 títulos do pedido).
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { triagemCE, listaCE } from '../../tools/canone/triagem-ce.mjs';
import { existentesCE, franquiasCE } from '../../tools/canone/lib-canone.mjs';
const ler = (p) => readFileSync(new URL(`../../${p}`, import.meta.url), 'utf8');
describe('programa CE · fase A', () => {
  it('CE-A01 relatório de triagem gerado pelos dados, cobrindo as 46 entradas sem faltar nenhuma', () => {
    const lista = listaCE(); expect(lista).toHaveLength(46);
    expect(new Set(lista.map(([t]) => t)).size).toBe(46); /* nenhum título repetido */
    const T = triagemCE(); expect(T.map((t) => t.titulo)).toEqual(lista.map(([t]) => t));
    expect(T.filter((t) => t.id).every((t) => t.naBase)).toBe(true); /* depois do programa, todo título incluído está na base */
    expect([...new Set(T.filter((t) => t.situacao === 'já trabalhada').map((t) => t.id))].sort()).toEqual([...existentesCE()].sort());
    expect([...new Set(T.filter((t) => t.situacao === 'nova neste programa').map((t) => t.id))].sort()).toEqual([...franquiasCE()].sort());
    const fora = T.filter((t) => t.situacao === 'excluída'); expect(fora).toHaveLength(5); expect(fora.every((t) => t.motivo && t.motivo.length > 10)).toBe(true);
    expect(T.find((t) => t.titulo === 'Nekomonogatari: Kuro').id).toBe('monogatari'); /* entra na franquia maior */
    for (const [a, b] of [['AIKa', 'AIKa R-16'], ['Hyakka Ryouran: Samurai Girls', 'Hyakka Ryouran: Samurai After'], ['Manyuu Hikenchou', 'Manyuu Hikenchou Specials']]) expect(T.find((t) => t.titulo === a).id).toBe(T.find((t) => t.titulo === b).id);
    const md = ler('docs/desenvolvimento/TRIAGEM_CE.md'); for (const [titulo] of lista) expect(md).toContain(`| ${titulo} |`);
    expect(md).toContain('Títulos: 46. Franquias distintas: 38. Já trabalhadas antes do programa: 2.');
  }, 120000);
});
