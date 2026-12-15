// v4.26 · P03-G — inversão do fluxo (experimento.eventoAntes): o evento é decidido e confirmado no núcleo antes da frase
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

const o = M.escreverObra({ capitulos: 4, semente: 'inv-g', palavras: 1000, experimento: { eventoAntes: true } });
const N = o.nucleoAPI; const frases = o.capitulos.flatMap((c) => c.frases);

describe('P03-G-01: cena planejada como eventos antes de qualquer frase', () => {
  it('nenhuma frase gera evento novo: todo evento apontado vem do plano (da frase ou da cena)', () => {
    expect(frases.filter((f) => f.evOrigem === 'propria')).toEqual([]);
    expect(frases.filter((f) => f.evOrigem === 'plano').length).toBeGreaterThan(10);
  });
  it('o plano é validado pelo núcleo: os eventos planejados estão no histórico, sem violação', () => {
    for (const f of frases.filter((x) => x.evOrigem === 'plano')) for (const id of f.ev) { const e = N.eventoPorId(id); expect(e, id).toBeTruthy(); expect(e.violacoes || []).toEqual([]); }
  });
});

describe('P03-G-02: realização textual a partir dos eventos planejados', () => {
  it('cada frase aponta o evento que realiza; eventos sem frase ficam marcados como elípticos', () => {
    const apontados = new Set(frases.flatMap((f) => f.ev || []));
    const elipticos = o.capitulos.flatMap((c) => c.elipticos || []).flatMap((x) => x.eventos);
    for (const id of elipticos) { expect(N.eventoPorId(id)).toBeTruthy(); expect(apontados.has(id)).toBe(false); }
    expect(frases.filter((f) => f.tipo !== 'quebra' && !f.ev).length / frases.length).toBeLessThan(0.1);
  });
});

describe('P03-G-03: verificação de correspondência texto × eventos', () => {
  it('texto que contradiz o evento é rejeitado', () => {
    const ev = { tipo: 'pegar', objetoNome: 'lanterna' };
    expect(M.contradizEvento('Ana largou a lanterna no chão.', ev)).toBe(true);
    expect(M.contradizEvento('Ana pegou a lanterna.', ev)).toBe(false);
    expect(M.contradizEvento('Ana largou a corda.', ev)).toBe(false); // outro objeto
    expect(M.contradizEvento('A vela se apagou.', { tipo: 'acender', objetoNome: 'vela' })).toBe(true);
    expect(M.mencionaEvento('Ana guardou as lanternas.', ev)).toBe(true);
  });
  it('relatório de cobertura por cena: planejados = contados + elípticos', () => {
    for (const c of o.capitulos) { expect(c.coberturaPorCena.length).toBeGreaterThan(0); for (const x of c.coberturaPorCena) expect(x.planejados).toBe(x.contados + x.elipticos); }
    expect(M.coberturaDeEventos({ frases: [{ idxCena: 0, evOrigem: 'plano', ev: ['a', 'b'] }, { idxCena: 1 }], elipticos: [{ cena: 1, eventos: ['c'] }] })).toEqual([{ cena: 0, planejados: 2, contados: 2, elipticos: 0, frases: 1 }, { cena: 1, planejados: 1, contados: 0, elipticos: 1, frases: 1 }]);
  });
});
