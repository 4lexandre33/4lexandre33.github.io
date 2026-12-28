// Programa CC · fase A (linha do tempo de jogos de luta).
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { carregarFranquia } from '../../tools/canone/lib-canone.mjs';
import { validarCatalogoJogos, ordemDifereDoLancamento } from '../../tools/canone/lib-jogos.mjs';
const cat = (n) => JSON.parse(readFileSync(new URL(`../../canone/catalogos-cc/${n}.json`, import.meta.url), 'utf8'));
describe('programa CC · fase A', () => {
  it('CC-A01 catálogo de jogos com ordem da história diferente da ordem de lançamento validado; final não canônico recusado como evento da continuidade principal', () => {
    const F = carregarFranquia('street-fighter'); const C = cat('street-fighter');
    expect(validarCatalogoJogos(C, F)).toEqual([]); expect(ordemDifereDoLancamento(C)).toBe(true);
    const ordem = [...C.jogos].sort((a, b) => a.ordemHistoria - b.ordemHistoria).map((j) => j.ano); expect(ordem).toEqual([1987, 1995, 1991, 2008, 2016, 1997, 2023]);
    for (const id of ['king-of-fighters', 'darkstalkers']) expect(validarCatalogoJogos(cat(id), carregarFranquia(id)), id).toEqual([]);
    /* negativo: um final de personagem não canônico posto na continuidade principal */
    const G = JSON.parse(JSON.stringify(F)); G.eventos.eventos.push({ ...G.eventos.eventos.at(-1), id: 'ev-final-de-personagem', naoCanonico: true });
    expect(validarCatalogoJogos(C, G).some((e) => e.includes('final não canônico'))).toBe(true);
    const G2 = JSON.parse(JSON.stringify(F)); G2.eventos.eventos.push({ ...G2.eventos.eventos.at(-1), id: 'ev-final-de-personagem', naoCanonico: true, cont: 'ex' });
    expect(validarCatalogoJogos(C, G2)).toEqual([]);
    const C2 = JSON.parse(JSON.stringify(C)); C2.jogos[0].fontes = ['fonte-inventada']; C2.jogos[1].ordemHistoria = C2.jogos[0].ordemHistoria;
    expect(validarCatalogoJogos(C2, F).length).toBeGreaterThanOrEqual(2);
  });
});
