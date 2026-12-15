// v4.13 · P03-F — motor de inferência com justificativa e manutenção de verdade
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

const T = (s, p, o) => ({ s, p, o });
const genealogia = () => { const I = M.criarInferencia({ regras: [
  { id: 'avo', se: [T('?a', 'pai', '?b'), T('?b', 'pai', '?c')], entao: T('?a', 'avo', '?c') },
  { id: 'ancestral1', se: [T('?a', 'pai', '?b')], entao: T('?a', 'ancestral', '?b') },
  { id: 'ancestralN', se: [T('?a', 'pai', '?b'), T('?b', 'ancestral', '?c')], entao: T('?a', 'ancestral', '?c') },
] }); I.afirmar(T('Kaito', 'pai', 'Satoru')); I.afirmar(T('Satoru', 'pai', 'Rin')); I.afirmar(T('Rin', 'pai', 'Mei')); return I; };

describe('motor de inferência (P03-F)', () => {
  it('regras de produção com encadeamento para frente', () => {
    const I = genealogia(); I.inferir();
    expect(I.consultar(T('Kaito', 'ancestral', '?x')).map((f) => f.o).sort()).toEqual(['Mei', 'Rin', 'Satoru']); // fecho transitivo até o ponto fixo
    expect(I.consultar(T('?a', 'avo', '?c')).length).toBe(2);
    expect(I.inferir()).toEqual([]); // ponto fixo: nada novo
    // regra que gera infinitamente para no limite de iterações
    const L = M.criarInferencia({ maxIteracoes: 5, regras: [{ id: 'cresce', se: [T('?a', 'n', '?x')], entao: T('?x', 'n', '?a') }] }); L.afirmar(T('a', 'n', 'b')); L.inferir(); expect(L.log.iteracoes).toBeLessThanOrEqual(5);
  });
  it('encadeamento para trás para perguntas', () => {
    const I = genealogia(); // sem inferir antes: a prova é construída sob demanda
    const p = I.provar(T('Kaito', 'ancestral', 'Mei')); expect(p.length).toBeGreaterThan(0);
    const prof = (x) => (x.base ? 0 : 1 + Math.max(...x.premissas.map(prof))); expect(prof(p[0])).toBe(3); // Kaito→Satoru→Rin→Mei
    expect(I.provar(T('Mei', 'ancestral', 'Kaito'))).toEqual([]);
    // pergunta da história: quem pode saber do segredo? (quem sabe + quem estava no mesmo lugar)
    const H = M.criarInferencia({ regras: M.REGRAS_BASE }); H.afirmar(T('Yaga', 'sabe', 'o segredo')); H.afirmar(T('Yaga', 'esta_em', 'templo')); H.afirmar(T('Gojo', 'esta_em', 'templo')); H.afirmar(T('Toji', 'esta_em', 'rio'));
    const quem = H.provar(T('?b', 'pode_saber', 'o segredo')).map((x) => x.tripla.s); expect(quem).toContain('Gojo'); expect(quem).not.toContain('Toji');
  });
  it('justificativa, premissas e dependências em cada inferência', () => {
    const I = genealogia(); I.inferir();
    const j = I.justificativa(T('Kaito', 'avo', 'Rin')); expect(j.base).toBe(false); expect(j.premissas[0].regra).toBe('avo');
    expect(j.premissas[0].de.map((x) => `${x.s} ${x.p} ${x.o}`)).toEqual(['Kaito pai Satoru', 'Satoru pai Rin']);
    for (const f of I.fatos.filter((x) => !x.base)) { expect(f.justificativas.length).toBeGreaterThan(0); for (const jj of f.justificativas) expect(jj.premissas.length).toBeGreaterThan(0); }
    const V = M.criarInferencia({ regras: [{ id: 'do_nada', se: [], entao: T('x', 'y', 'z') }] }); V.inferir(); expect(V.consultar(T('x', 'y', 'z'))).toEqual([]); expect(V.log.recusadas).toBeGreaterThan(0); // sem premissa: recusada
  });
  it('manutenção de verdade: retirar premissa retira conclusões', () => {
    const I = genealogia(); I.inferir(); const antes = I.fatos.length;
    const fora = I.retirar(T('Satoru', 'pai', 'Rin'));
    expect(I.consultar(T('Kaito', 'avo', 'Rin'))).toEqual([]); expect(I.consultar(T('Kaito', 'ancestral', 'Mei'))).toEqual([]); // dependiam dela
    expect(I.consultar(T('Kaito', 'ancestral', 'Satoru')).length).toBe(1); expect(I.consultar(T('Rin', 'avo', '?x'))).toEqual([]); // o que não dependia fica
    expect(I.consultar(T('Rin', 'ancestral', 'Mei')).length).toBe(1); expect(fora.length).toBeGreaterThan(1); expect(I.fatos.length).toBeLessThan(antes);
    // conclusão com duas justificativas sobrevive à perda de uma
    const D = M.criarInferencia({ regras: [{ id: 'r1', se: [T('a', 'p', '?x')], entao: T('c', 'q', 'd') }, { id: 'r2', se: [T('b', 'p', '?x')], entao: T('c', 'q', 'd') }] }); D.afirmar(T('a', 'p', 1)); D.afirmar(T('b', 'p', 2)); D.inferir();
    D.retirar(T('a', 'p', 1)); expect(D.consultar(T('c', 'q', 'd')).length).toBe(1); D.retirar(T('b', 'p', 2)); expect(D.consultar(T('c', 'q', 'd'))).toEqual([]);
  });
  it('distinção fato confirmado, inferência, hipótese e possibilidade', () => {
    const I = M.criarInferencia({ regras: [{ id: 'culpa', se: [T('?a', 'estava', 'cena'), T('?a', 'tinha', 'motivo')], entao: T('?a', 'culpado', 'sim') }] });
    I.afirmar(T('Toji', 'estava', 'cena')); I.afirmar(T('Toji', 'tinha', 'motivo'), 'hipotese', 'Gojo suspeita'); I.afirmar(T('Geto', 'estava', 'cena')); I.afirmar(T('Geto', 'tinha', 'motivo'));
    I.inferir();
    expect(I.justificativa(T('Toji', 'culpado', 'sim')).estatuto).toBe('hipotese'); // premissa hipotética: a conclusão também é
    expect(I.justificativa(T('Geto', 'culpado', 'sim')).estatuto).toBe('inferencia'); // concluída de fatos: inferência, nunca "fato confirmado"
    expect(I.justificativa(T('Geto', 'estava', 'cena')).estatuto).toBe('fato');
    // sobre a obra: fatos do núcleo entram como confirmados; crenças, como hipóteses; o que se deduz delas é possibilidade
    const o = M.escreverObra({ capitulos: 6, semente: 'inf', palavras: 1000, leve: true }); const fs = M.fatosDoNucleo(o.nucleoAPI);
    const H = M.criarInferencia({ regras: M.REGRAS_BASE }); for (const f of fs) H.afirmar(f, f.estatuto || 'fato'); H.inferir();
    expect(fs.some((f) => f.p === 'sabe')).toBe(true); expect(H.fatos.filter((f) => f.p === 'pode_saber').every((f) => f.estatuto === 'possibilidade')).toBe(true);
  }, 120000);
});

describe('v4.25 · P03-F-05: o crítico não trata hipótese como fato', () => {
  const cap = (txts) => { const frases = txts.map((texto, i) => ({ i, tipo: 'acao', texto })); return { numero: 1, frases, texto: txts.join(' ') }; };
  const morto = (oc) => oc.filter((o) => JSON.stringify(o).includes('CONT-MORTO-TEXTO'));
  it('cada proposição da frase tem estatuto: fato, inferência, hipótese ou possibilidade', () => {
    expect(M.estatutoDe({ texto: 'Rui morreu na ponte.' })).toBe('fato');
    expect(M.estatutoDe({ texto: 'Diziam que Rui morreu na ponte.' })).toBe('hipotese');
    expect(M.estatutoDe({ texto: 'Talvez Rui tenha morrido na ponte.' })).toBe('possibilidade');
    expect(M.estatutoDe({ texto: 'Só podia ser: Rui morreu na ponte.' })).toBe('inferencia');
    expect(M.estatutoDe({ texto: 'Rui morreu.', estatuto: 'hipotese' })).toBe('hipotese'); // o estatuto da frase manda
  });
  it('morte afirmada como fato faz o crítico acusar quem volta a agir; morte suposta, não', () => {
    expect(morto(M.criticarCapitulo(cap(['Rui morreu na ponte.', 'Rui abriu a porta do celeiro.']), {})).length).toBe(1);
    expect(morto(M.criticarCapitulo(cap(['Diziam que Rui morreu na ponte.', 'Rui abriu a porta do celeiro.']), {})).length).toBe(0);
    expect(morto(M.criticarCapitulo(cap(['Ana achava que Rui morreu na ponte.', 'Rui abriu a porta do celeiro.']), {})).length).toBe(0);
  });
  it('o crítico consulta o motor de inferência: o estatuto da proposição nele vence o da frase', () => {
    const I = M.criarInferencia({ regras: [{ id: 'sangue', se: [{ s: '?x', p: 'sangue_na_ponte', o: true }], entao: { s: '?x', p: 'morreu', o: true } }] });
    I.afirmar({ s: 'Rui', p: 'sangue_na_ponte', o: true }, 'hipotese'); I.inferir();
    const estatutoDe = (pr) => I.justificativa({ s: pr.s, p: pr.p, o: true })?.estatuto ?? null;
    expect(estatutoDe({ s: 'Rui', p: 'morreu' })).toBe('hipotese'); // a conclusão herda o estatuto mais fraco
    expect(morto(M.criticarCapitulo(cap(['Rui morreu na ponte.', 'Rui abriu a porta do celeiro.']), { estatutoDe })).length).toBe(0);
    I.afirmar({ s: 'Rui', p: 'morreu', o: true }, 'fato');
    expect(morto(M.criticarCapitulo(cap(['Rui morreu na ponte.', 'Rui abriu a porta do celeiro.']), { estatutoDe })).length).toBe(1);
  });
});
