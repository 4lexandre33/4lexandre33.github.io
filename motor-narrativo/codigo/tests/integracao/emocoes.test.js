// v4.41 · P05-D: emoções em quatro escalas, avaliação OCC com expectativa/controle/responsabilidade, regulação
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

describe('P05-D', () => {
  it('quatro escalas emocionais (emoção, humor, estado, personalidade)', () => {
    const E = M.criarEmocional({ autocontrole: 0 }); E.sentir('medo', 1, 10, 'o naufrágio');
    const r = (cap) => E.ler(cap);
    // intensidade: a emoção começa forte; decaimento e persistência diferentes por escala
    expect(r(10).emocao.medo).toBeGreaterThan(0.9); expect(r(13).emocao.medo ?? 0).toBeLessThan(0.02); // a emoção passa em capítulos
    expect(Math.abs(r(13).humor.valencia)).toBeGreaterThan(0.2); expect(Math.abs(r(40).humor.valencia)).toBeLessThan(0.01); // o humor dura mais
    expect(r(40).estado.estresse).toBeGreaterThan(0.1); expect(r(150).estado.estresse).toBeLessThan(0.01); // o estado, semanas
    expect(r(150).personalidade.neuroticismo).toBe(0.5); // um susto não muda o temperamento
    // transformação lenta: o mesmo medo forte, repetido, move a personalidade aos poucos — e fica registrado
    const F = M.criarEmocional({ autocontrole: 0 }); for (let c = 1; c <= 20; c++) F.sentir('medo', 1, c * 5, 'ameaça');
    expect(F.ler(100).personalidade.neuroticismo).toBeCloseTo(0.58, 2); expect(F.registro.filter((x) => x.tipo === 'personalidade').length).toBe(4);
    expect(F.ler(10000).personalidade.neuroticismo).toBeCloseTo(0.58, 2); // não decai
    // emoção positiva puxa o humor para cima
    const G = M.criarEmocional(); G.sentir('alegria', 0.8, 1); expect(G.ler(1).humor.valencia).toBeGreaterThan(0);
  });
  it('avaliação OCC com expectativa, controle e responsabilidade', () => {
    const perda = { desejabilidade: -0.9 };
    const inesperada = M.avaliarOCC({ ...perda, expectativa: 0.1, responsavel: 'acaso', controle: 0.1 }); const esperada = M.avaliarOCC({ ...perda, expectativa: 0.9, responsavel: 'acaso', controle: 0.1 });
    expect(inesperada[0].emocao).toBe('choque'); expect(esperada.map((x) => x.emocao)).toContain('medo_confirmado'); expect(inesperada[0].intensidade).toBeGreaterThan(esperada.find((x) => x.emocao === 'medo_confirmado').intensidade);
    // o mesmo evento, com a culpa atribuída a outro que podia evitar → raiva; a si mesmo → culpa; a outro sem controle → mágoa
    const nomes = (l) => l.map((x) => x.emocao);
    expect(nomes(M.avaliarOCC({ ...perda, expectativa: 0.2, responsavel: 'outro', controle: 0.9, quem: 'Caio' }))).toContain('raiva');
    expect(nomes(M.avaliarOCC({ ...perda, expectativa: 0.2, responsavel: 'eu', controle: 0.9 }))).toContain('culpa');
    expect(nomes(M.avaliarOCC({ ...perda, expectativa: 0.2, responsavel: 'outro', controle: 0.1, quem: 'Caio' }))).toContain('magoa');
    expect(nomes(M.avaliarOCC({ ...perda, expectativa: 0.2, responsavel: 'acaso', controle: 0.1 }))).toContain('impotencia');
    expect(M.avaliarOCC({ ...perda, expectativa: 0.2, responsavel: 'outro', controle: 0.9, quem: 'Caio' }).find((x) => x.emocao === 'raiva').porque).toBe('Caio podia ter evitado');
    // desejável: esperado → satisfação; inesperado → alegria (mais forte); de outro → gratidão; próprio → orgulho; futuro → esperança/medo
    const bom = { desejabilidade: 0.8 };
    expect(nomes(M.avaliarOCC({ ...bom, expectativa: 0.9 }))[0]).toBe('satisfacao'); expect(nomes(M.avaliarOCC({ ...bom, expectativa: 0.1 }))[0]).toBe('alegria');
    expect(nomes(M.avaliarOCC({ ...bom, expectativa: 0.5, responsavel: 'outro', controle: 0.8 }))).toContain('gratidao'); expect(nomes(M.avaliarOCC({ ...bom, expectativa: 0.5, responsavel: 'eu', controle: 0.8 }))).toContain('orgulho');
    expect(M.avaliarOCC({ desejabilidade: -0.7, expectativa: 0.8, futuro: true })).toEqual([{ emocao: 'medo', intensidade: 0.56, porque: 'pode acontecer (expectativa 0.8)' }]);
    // avaliado e sentido: a emoção certa entra nas escalas
    const E = M.criarEmocional(); for (const x of M.avaliarOCC({ ...perda, expectativa: 0.2, responsavel: 'outro', controle: 0.9 })) E.sentir(x.emocao, x.intensidade, 1);
    expect(Object.keys(E.ler(1).emocao)).toEqual(expect.arrayContaining(['raiva', 'tristeza', 'choque']));
  });
  it('regulação emocional por personagem', () => {
    const contida = M.criarEmocional({ autocontrole: 0.9, tolerancia: 1.5 }); const solta = M.criarEmocional({ autocontrole: 0.1, tolerancia: 1.5 });
    const a = contida.sentir('raiva', 0.8, 1, 'a ofensa'); const b = solta.sentir('raiva', 0.8, 1, 'a ofensa');
    expect(a.expressa).toBeLessThan(b.expressa); expect(a.reprimida).toBeGreaterThan(b.reprimida);
    expect(contida.ler(1).estado.tensao).toBeGreaterThan(solta.ler(1).estado.tensao); // reprime e acumula tensão
    // a tensão se acumula até estourar
    let estouro = null; for (let c = 2; c <= 10 && !estouro; c++) estouro = contida.sentir('raiva', 0.8, c, 'outra provocação').explosao;
    expect(estouro).toBeTruthy(); expect(contida.registro.some((x) => x.tipo === 'explosão')).toBe(true); expect(contida.ler(estouro.cap).estado.tensao).toBe(0);
    expect(contida.ler(estouro.cap).emocao.raiva).toBeGreaterThan(1); // a explosão é maior que qualquer raiva expressa antes
    for (let c = 2; c <= 10; c++) expect(solta.sentir('raiva', 0.8, c).explosao).toBeNull(); // quem expressa não acumula até estourar
    // emoção positiva não é reprimida
    expect(contida.sentir('alegria', 0.5, 20).reprimida).toBe(0);
  });
});
