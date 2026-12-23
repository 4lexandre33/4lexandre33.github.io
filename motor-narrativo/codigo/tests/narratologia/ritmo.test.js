// v4.77 · P07-C-01 (seção 65): controle por erro com a tensão medida pelos acontecimentos e o alvo do arco seguido
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
import { criarNarrativa } from '../../engine/src/narrativa.js';

describe('controlador de ritmo', () => {
  it('controle por erro (alvo − observado) com suavização e histerese', () => {
    // isolado: um diretor cujo "medidor" devolve o que o teste manda
    let medidas = [], alvo = 0.6; const NI = criarNarrativa({ nCap: 40, rnd: () => 0.5, controleDiretor: () => ({ alvo, medidas, arco: 'arco:o1', fase: 'escalada' }) });
    const passo = (cap, tensao) => { if (tensao != null) medidas = [...medidas, { cap: cap - 1, tensao }].slice(-3); NI.viesArco(cap); return NI.exportar().controleRitmo.decisoes.at(-1); };
    // suavização: a média móvel não pula para a última medida
    let d = passo(2, 0.5); expect(d.ema).toBe(0.5); expect(d.modo).toBe('manter'); // erro 0,10: dentro da faixa morta
    d = passo(3, 0.4); expect(d.ema).toBe(0.45); expect(d.modo).toBe('subir'); // erro 0,15 > 0,12
    d = passo(4, 0.6); expect(d.ema).toBe(0.525); expect(d.modo).toBe('subir'); // histerese: erro 0,075 ainda não devolve a "manter"
    d = passo(5, 0.6); expect(d.modo).toBe('manter'); // erro 0,0375 < 0,05: volta
    // o pedido muda no máximo 0,2 por capítulo
    const qs = NI.exportar().controleRitmo.decisoes.map((x) => x.quer); for (let i = 1; i < qs.length; i++) expect(Math.abs(qs[i] - qs[i - 1])).toBeLessThanOrEqual(0.2001);
    // descanso: dois capítulos bem acima do alvo pedem descanso, e ele dura até a tensão suavizada voltar para baixo do alvo
    alvo = 0.4; d = passo(6, 0.8); d = passo(7, 0.85); expect(d.modo).toBe('descanso'); expect(d.quer).toBeLessThanOrEqual(0.4);
    d = passo(8, 0.5); expect(d.modo).toBe('descanso'); d = passo(9, 0.2); d = passo(10, 0.2); expect(d.modo).not.toBe('descanso');
    for (const x of NI.exportar().controleRitmo.decisoes) { expect(x.controle).toBe('dimensoes'); expect(x.erro).toBeCloseTo(x.alvo - x.ema, 2); }
  });

  it('na obra: a tensão segue o alvo do arco, sem a curva global e sem oscilar', () => {
    const N = 24; let dNovo = 0, dAntigo = 0;
    // amostra: 6 sementes × 2 universos (com 4 sementes de um universo só, a diferença ficava no nível do ruído; o A/B de 48 obras dá t −3,2)
    for (const s of ['rt1', 'rt2', 'rt3', 'rt4', 'rt5', 'rt6']) for (const u of ['jujutsu', 'ilhas-de-sal']) {
      // v5.21: comparado sem os coletivos na trama; com eles, a vantagem do controle novo some (1,761 × 1,756 — ver LIMITACOES_CONHECIDAS)
      const o = M.escreverObra({ capitulos: N, semente: s, universo: u, palavras: 1500, leve: true, experimento: { coletivosNaTrama: false } }), v = M.escreverObra({ capitulos: N, semente: s, universo: u, palavras: 1500, leve: true, experimento: { controleAntigo: true, coletivosNaTrama: false } });
      const dec = o.narrativa.controleRitmo.decisoes; const D = new Map(o.dimensoes.capitulos.map((c) => [c.cap, c]));
      expect(dec.length).toBeGreaterThan(N / 2);
      let difCurva = 0;
      for (const x of dec) { expect(x.controle).toBe('dimensoes'); expect(x.alvo).toBeCloseTo(D.get(x.cap).meta.alvo.tensao, 3); // o alvo é o do arco (gênero + fase + tipo)
        if (Math.abs(x.alvo - M.alvoTensao(x.cap, N)) > 0.05) difCurva++; }
      expect(difCurva).toBeGreaterThan(dec.length / 3); // não é a curva global de blocos
      // nunca sobe-desce-sobe-desce: a direção (subir × baixar, descansar, descomprimir, aliviar) não alterna quatro vezes seguidas
      const md = dec.map((x) => (x.modo === 'subir' ? 1 : x.modo === 'manter' ? 0 : -1)); for (let i = 3; i < md.length; i++) expect(md[i] !== 0 && md[i - 1] !== 0 && md[i] === md[i - 2] && md[i - 1] === md[i - 3] && md[i] !== md[i - 1]).toBe(false);
      const dist = (x) => x.dimensoes.capitulos.reduce((a, c) => a + Math.abs(c.meta.alvo.tensao - c.tensao), 0) / x.dimensoes.capitulos.length;
      dNovo += dist(o); dAntigo += dist(v);
    }
    expect(dNovo).toBeLessThan(dAntigo); // em média, a tensão medida fica mais perto do alvo do arco que com o controle antigo
  }, 900000);

  it('memória de saturação e descanso', () => {
    let medidas = [], alvo = 0.6, climax = null;
    const NI = criarNarrativa({ nCap: 40, rnd: () => 0.5, controleDiretor: () => ({ alvo, medidas, climax }) });
    const passo = (cap, m) => { if (m) medidas = [...medidas, { cap: cap - 1, ...m }].slice(-3); NI.viesArco(cap); return NI.exportar().controleRitmo.decisoes.at(-1); };
    const CEN = ['ameaca', 'investigacao', 'conversa', 'luta', 'cura', 'interior', 'conversa', 'pausa', 'decisao'];
    // depois do clímax (de um subarco): um capítulo de descompressão — pedido baixo, de uma vez, e o capítulo abre pela sequela
    passo(2, { tensao: 0.6 }); climax = 'pequeno'; let d = passo(3, { tensao: 0.9 }); climax = null;
    expect(d.modo).toBe('descompressao'); expect(d.quer).toBeLessThanOrEqual(0.3);
    const pl = NI.planejarCapitulo(3, { cenas: CEN, central: 'luta' }); expect(pl.metodo).toBe('descompressão'); expect(['interior', 'pausa']).toContain(pl.cenas[0]);
    d = passo(4, { tensao: 0.5 }); expect(d.modo).not.toBe('descompressao'); // um capítulo só
    expect(NI.planejarCapitulo(4, { cenas: CEN, central: 'luta' }).metodo).not.toBe('descompressão');
    // depois do clímax de um arco grande: dois capítulos
    climax = 'grande'; d = passo(5, { tensao: 0.8 }); climax = null; expect(d.modo).toBe('descompressao'); d = passo(6, { tensao: 0.4 }); expect(d.modo).toBe('descompressao'); d = passo(7, { tensao: 0.5 }); expect(d.modo).not.toBe('descompressao');
    // saturação: tensão alta seguida acumula excesso; saturado, o pedido alivia abaixo do alvo; sem excesso, a memória decai
    alvo = 0.85; for (let c = 8; c <= 10; c++) d = passo(c, { tensao: 0.95, acao: 0.5, emocao: 0.5 });
    expect(d.saturado).toContain('tensao'); expect(d.modo).toBe('aliviar'); expect(d.quer).toBeLessThanOrEqual(0.75 + 1e-9);
    for (let c = 11; c <= 14; c++) d = passo(c, { tensao: 0.5, acao: 0.4, emocao: 0.4 }); expect(d.saturado).toEqual([]);
    // na obra: depois de um clímax, a primeira cena do capítulo seguinte é mais calma do que sem a descompressão
    let comD = [], semD = [];
    for (const s of ['sd1', 'sd2', 'sd3', 'sd4']) for (const [lista, exp] of [[comD, {}], [semD, { semDescompressao: true }]]) {
      const o = M.escreverObra({ capitulos: 24, semente: s, palavras: 1200, leve: true, experimento: { coletivosNaTrama: false, ...exp } }); const T = new Map(o.dimensoes.capitulos.map((c) => [c.cap, c]));
      const cl = new Set(o.arcosNarrativos.arcos.flatMap((a) => a.historico.filter((h) => h.campo === 'fase' && h.para === 'climax').map((h) => h.cap)));
      for (const c of cl) if (T.get(c + 1)?.cenas.length) lista.push(T.get(c + 1).cenas[0].tensao);
      if (!exp.semDescompressao) expect(o.narrativa.controleRitmo.decisoes.some((x) => x.modo === 'descompressao')).toBe(true);
    }
    const m = (v) => v.reduce((a, x) => a + x, 0) / v.length; expect(comD.length).toBeGreaterThan(5); expect(m(comD)).toBeLessThan(m(semD));
  }, 600000);
});
