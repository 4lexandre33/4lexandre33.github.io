// Programa CD · fase A (triagem da lista de 38 títulos do pedido).
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { triagemCD } from '../../tools/canone/triagem-cd.mjs';
import { existentesCD, franquiasCD } from '../../tools/canone/lib-canone.mjs';
const ler = (p) => readFileSync(new URL(`../../${p}`, import.meta.url), 'utf8');
describe('programa CD · fase A', () => {
  it('CD-A01 relatório de triagem gerado pelos dados, cobrindo os 38 títulos sem faltar nenhum', () => {
    const lista = JSON.parse(ler('canone/catalogos-cd/lista-38.json')).titulos; expect(lista).toHaveLength(38);
    expect(new Set(lista.map(([, id]) => id)).size).toBe(38); /* nenhum título repetido nem dois títulos no mesmo id */
    const T = triagemCD(); expect(T.map((t) => t.titulo)).toEqual(lista.map(([t]) => t));
    expect(T.every((t) => t.naBase)).toBe(true); /* depois do programa, todos estão na base */
    expect(T.filter((t) => t.situacao === 'já trabalhada').map((t) => t.id).sort()).toEqual([...existentesCD()].sort());
    expect(T.filter((t) => t.situacao === 'nova neste programa').map((t) => t.id).sort()).toEqual([...franquiasCD()].sort());
    expect(T.find((t) => t.titulo === 'Boku no Hero Academia').id).toBe('my-hero-academia'); /* nome equivalente */
    const md = ler('docs/desenvolvimento/TRIAGEM_CD.md'); for (const [titulo, id] of lista) expect(md).toContain(`| ${titulo} | ${id} |`);
    expect(md).toContain('Títulos: 38. Já trabalhados antes do programa: 24. Novos neste programa: 14.');
  }, 120000);
});
