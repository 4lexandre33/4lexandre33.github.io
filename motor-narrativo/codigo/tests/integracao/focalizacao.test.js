// v5.29 · P08-D-01: primeira pessoa e terceira limitada restringem o que é dito: o narrador limitado não revela o que
// o focalizador não sabe; na primeira pessoa, nem o que ele não presenciou.
import { describe, it, expect } from 'vitest';
import { criarFocalizacao } from '../../engine/src/focalizacao.js';

const rnd = () => 0.5;
const SABE = { G: new Set(['a barreira caiu', 'Shoko está ferida']) };
const sabe = (quem, fato) => SABE[quem]?.has(fato) ?? false;

describe('focalização', () => {
  it('primeira pessoa e terceira limitada restringem o que é dito', () => {
    const lim = criarFocalizacao({ narrador: 'limitado', focalizador: 'G', rnd, sabe });
    const pri = criarFocalizacao({ narrador: 'primeira', focalizador: 'G', rnd, sabe });
    const oni = criarFocalizacao({ narrador: 'onisciente', focalizador: 'G', rnd, sabe });
    // o que o focalizador sabe pode ser dito; o que não sabe, não (nem por ele, nem sobre os outros)
    const conhecido = { quem: 'G', tipo: 'acao', revela: 'a barreira caiu' };
    const segredo = { quem: 'X', tipo: 'acao', revela: 'Toji foi contratado pelo clã' };
    for (const F of [lim, pri]) { expect(F.pode(conhecido)).toBe(true); expect(F.pode(segredo)).toBe(false); expect(F.pode({ quem: 'G', tipo: 'fala', revela: ['a barreira caiu', 'o selo é falso'] })).toBe(false); }
    expect(oni.pode(segredo)).toBe(true); // o onisciente pode
    // interior de outro personagem continua barrado nos dois modos limitados
    for (const F of [lim, pri]) expect(F.pode({ quem: 'B', tipo: 'emocao', modo: 'nomeada' })).toBe(false);
    // cena paralela (longe do focalizador): a terceira limitada pode mostrar o que se vê; a primeira pessoa não presenciou
    const paralela = { quem: 'X', tipo: 'acao', paralela: true };
    expect(lim.pode(paralela)).toBe(true); expect(pri.pode(paralela)).toBe(false);
    expect(pri.pode({ ...paralela, relatada: true })).toBe(true); // contaram a ele: pode narrar como relato
    // mas nem a cena paralela revela o que o focalizador não sabe na terceira limitada
    expect(lim.pode({ ...paralela, revela: 'Toji foi contratado pelo clã' })).toBe(false);
    // o motivo de cada barreira fica contado
    const st = pri.exportar ? pri.exportar() : pri.stats; expect(st.porModo).toMatchObject({ desconhecido: 2, ausente: 1 });
    // sem `sabe`, o limitado continua como antes (só barra interior alheio): compatível com a obra
    const antigo = criarFocalizacao({ narrador: 'limitado', focalizador: 'G', rnd });
    expect(antigo.pode(segredo)).toBe(true); expect(antigo.pode({ quem: 'B', tipo: 'emocao', modo: 'nomeada' })).toBe(false);
  });

  it('narrador não confiável com distância controlada', async () => {
    const { criarModeloDoLeitor } = await import('../../engine/src/focalizacao.js');
    // o narrador confiável não afirma o falso
    const conf = criarFocalizacao({ narrador: 'limitado', rnd, confiavel: true }); const m0 = criarModeloDoLeitor();
    expect(conf.afirmar('Toji está morto', { verdadeira: false, modelo: m0 })).toEqual({ aceita: false, motivo: 'narrador confiável não afirma o que é falso' }); expect(m0.crencasDoNarrador).toEqual([]);
    // o não confiável afirma; o falso entra no modelo do leitor como crença dele, não como fato; o verdadeiro entra como fato
    for (const [dist, marca] of [[0.1, null], [0.5, 'ou assim lhe parecia'], [0.9, 'pelo menos era nisso que ele preferia acreditar']]) {
      const F = criarFocalizacao({ narrador: 'primeira', rnd, confiavel: false, distancia: dist }); const m = criarModeloDoLeitor();
      const r = F.afirmar('Toji está morto', { verdadeira: false, modelo: m, cap: 3 }); expect(r).toEqual({ aceita: true, marca, comoFato: false });
      expect(m.crencasDoNarrador).toEqual([{ proposicao: 'Toji está morto', cap: 3, marcada: marca !== null, distancia: dist }]); expect(m.fatos).toEqual([]);
      expect(F.afirmar('a barreira caiu', { verdadeira: true, modelo: m, cap: 3 })).toEqual({ aceita: true, marca: null, comoFato: true }); expect(m.fatos).toEqual([{ proposicao: 'a barreira caiu', cap: 3 }]);
      expect(F.stats.naoConfiavel).toBe(1);
    }
    // a distância controla quanto o texto denuncia: colado no narrador, nenhuma marca (o leitor precisa inferir); longe, ironia explícita
    const perto = criarFocalizacao({ rnd, confiavel: false, distancia: 0 }).afirmar('x', { verdadeira: false }); const longe = criarFocalizacao({ rnd, confiavel: false, distancia: 1 }).afirmar('x', { verdadeira: false });
    expect(perto.marca).toBeNull(); expect(longe.marca).toMatch(/preferia acreditar/);
  });
});

