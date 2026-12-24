// v5.40 · P09-E-01: Centering — escolha de pronome, nome ou sujeito oculto.
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

const P = { G: { nome: 'Gojo', genero: 'm' }, T: { nome: 'Toji', genero: 'm' }, S: { nome: 'Shoko', genero: 'f' } };
describe('correferência', () => {
  it('Centering: escolha de pronome, nome ou sujeito oculto', () => {
    // as quatro transições
    expect(M.transicaoCentering(['G', 'S'], ['G', 'S']).transicao).toBe('continuar');
    expect(M.transicaoCentering(['G', 'S'], ['S', 'G']).transicao).toBe('reter');
    expect(M.transicaoCentering(['G', 'S'], ['S'], 'G').transicao).toBe('mudanca-suave');
    expect(M.transicaoCentering(['G'], ['T']).transicao).toBe('mudanca-brusca');
    // o que continua no centro, sem rival: oculto; depois de duas elipses, pronome
    expect(M.escolherReferencia('G', { prevCf: ['G', 'S'], curCf: ['G'], P })).toMatchObject({ forma: 'oculto' });
    expect(M.escolherReferencia('G', { prevCf: ['G', 'S'], curCf: ['G'], P, elipsesSeguidas: 2 })).toMatchObject({ forma: 'pronome', motivo: 'limite de elipses seguidas' });
    // Shoko depois de "Gojo ... Shoko": não há rival feminino, pode ser pronome (ela)
    expect(M.escolherReferencia('S', { prevCf: ['G', 'S'], curCf: ['S'], P }).forma).toBe('pronome');
    // referência ambígua evitada: Toji e Gojo no centro anterior → nome, para os dois
    expect(M.escolherReferencia('T', { prevCf: ['G', 'T'], curCf: ['T'], P })).toMatchObject({ forma: 'nome', motivo: 'rival do mesmo gênero no centro anterior (G)' });
    expect(M.escolherReferencia('G', { prevCf: ['G', 'T'], curCf: ['G'], P }).forma).toBe('nome');
    expect(M.escolherReferencia('T', { prevCf: ['G', 'S'], P }).forma).toBe('nome'); // quem volta entra pelo nome
    // avaliação: pronome ambíguo e epíteto repetido penalizados
    const ruim = [
      { cf: ['G', 'T'], refs: { G: 'nome', T: 'nome' } },
      { cf: ['T'], refs: { T: 'pronome' } }, // "Ele" — Gojo ou Toji?
      { cf: ['G'], refs: { G: 'epiteto:o feiticeiro mais forte' } },
      { cf: ['G'], refs: { G: 'epiteto:o feiticeiro mais forte' } }, // de novo, logo em seguida
    ];
    const bom = [
      { cf: ['G', 'T'], refs: { G: 'nome', T: 'nome' } },
      { cf: ['T'], refs: { T: 'nome' } },
      { cf: ['G'], refs: { G: 'epiteto:o feiticeiro mais forte' } },
      { cf: ['G'], refs: { G: 'oculto' } },
    ];
    const r = M.avaliarReferencias(ruim, { P }), b = M.avaliarReferencias(bom, { P });
    expect(r.ambiguas).toEqual([{ frase: 1, ent: 'T', candidatos: ['G', 'T'] }]); expect(r.epitetos).toEqual([{ frase: 3, ent: 'G', epiteto: 'o feiticeiro mais forte', distancia: 1 }]);
    expect(b.ambiguas).toEqual([]); expect(b.epitetos).toEqual([]); expect(r.penalidade).toBeGreaterThan(b.penalidade);
    // epíteto repetido longe (fora da janela) não é penalizado
    const longe = Array.from({ length: 8 }, (_, i) => ({ cf: ['G'], refs: { G: i === 0 || i === 7 ? 'epiteto:o herdeiro' : 'oculto' } }));
    expect(M.avaliarReferencias(longe, { P }).epitetos).toEqual([]);
  });
});
