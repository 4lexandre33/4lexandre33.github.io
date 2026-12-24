// v5.46 · P11-D: reescrita dramática e estrutural — revisão discursiva (ordem, foco, transições).
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

const P = { G: { nome: 'Gojo', genero: 'm' }, S: { nome: 'Shoko', genero: 'f' }, T: { nome: 'Toji', genero: 'm' } };
const ORIG = ['Gojo entrou na enfermaria com a mão sangrando.', 'Shoko olhou a mão de Gojo e suspirou.', 'Shoko limpou o corte com álcool.', 'Gojo fez uma careta quando o álcool ardeu.', 'Lá fora, Toji esperava encostado no portão.', 'Toji acendeu um cigarro e olhou o portão fechado.'];
describe('reescrita', () => {
  it('revisão discursiva (ordem, foco, transições)', () => {
    const emb = [ORIG[0], ORIG[4], ORIG[2], ORIG[5], ORIG[1], ORIG[3]]; // embaralhado (a primeira frase fica)
    expect(M.coesaoDoParagrafo(emb, P).coesao).toBeLessThan(M.coesaoDoParagrafo(ORIG, P).coesao);
    // reordenado com a causa respeitada (limpar antes da careta; olhar antes de limpar): a coesão medida sobe
    const idx = (t) => emb.indexOf(t); const r = M.reordenarParagrafo(emb, { P, restricoes: [[idx(ORIG[1]), idx(ORIG[2])], [idx(ORIG[2]), idx(ORIG[3])]] });
    expect(r.mudou).toBe(true); expect(r.coesaoDepois).toBeGreaterThan(r.coesaoAntes + 0.3);
    expect(r.frases.indexOf(ORIG[2])).toBeLessThan(r.frases.indexOf(ORIG[3])); expect(r.frases.indexOf(ORIG[1])).toBeLessThan(r.frases.indexOf(ORIG[2]));
    expect(r.frases[0]).toBe(ORIG[0]); expect([...r.frases].sort()).toEqual([...ORIG].sort()); // nada some, nada entra
    // foco por frase e transições bruscas restantes apontadas (a troca para Toji, que precisa de um conectivo)
    expect(r.focos[0]).toBe('G'); expect(r.focos).toContain('T'); expect(r.bruscasRestantes.length).toBeGreaterThanOrEqual(1);
    // sem a restrição, a ordem de maior coesão pode inverter a causa: por isso a restrição existe
    const livre = M.reordenarParagrafo(emb, { P }); expect(livre.coesaoDepois).toBeGreaterThanOrEqual(r.coesaoDepois);
    // o que não se move: fala, marca de tempo e o parágrafo que já está bom
    const comFala = [ORIG[0], '— Dói?', ORIG[4], 'Depois, Shoko riu.', ORIG[1]]; const rf = M.reordenarParagrafo(comFala, { P });
    expect(rf.frases[1]).toBe('— Dói?'); expect(rf.frases[3]).toBe('Depois, Shoko riu.');
    expect(M.reordenarParagrafo(ORIG, { P, restricoes: [[1, 2], [2, 3]] }).mudou).toBe(false);
  });

  it('revisão dramática e estrutural com replanejamento', () => {
    // o planejador de mentira: na 1ª chamada põe conflito, na 2ª dá função; registra o que lhe pediram
    const pedidos = []; const replanejar = (cena, motivos, t) => { pedidos.push(motivos); return t === 1 ? { ...cena, conflito: 'Toji bloqueia a porta' } : { ...cena, funcoes: ['avança o arco de confiança'] }; };
    const E = M.criarEditorDramatico({ replanejar });
    const fraca = { tipo: 'conversa', objetivo: 'convencer Shoko a ajudar', desfecho: 'simMas' };
    const r = E.revisar(fraca);
    // o editor rejeita a cena e pede novo plano até ela ter as peças
    expect(r.aceita).toBe(true); expect(r.tentativas).toBe(2);
    expect(pedidos[0]).toEqual(['sem conflito: nada se opõe ao objetivo', 'sem função na obra: não avança arco, não planta nem paga']);
    expect(pedidos[1]).toEqual(['sem função na obra: não avança arco, não planta nem paga']);
    expect(r.cena).toMatchObject({ conflito: 'Toji bloqueia a porta', funcoes: ['avança o arco de confiança'] });
    // a mesma cena de novo: rejeitada por repetição
    const rep = M.criarEditorDramatico({ replanejar: (c) => c, maxTentativas: 1 }); const boa = { ...r.cena };
    expect(rep.revisar(boa).aceita).toBe(true); const r2 = rep.revisar({ ...boa });
    expect(r2.aceita).toBe(false); expect(r2.motivosEmAberto).toEqual(['cena repetida: mesmo tipo, objetivo e desfecho de uma cena recente']);
    // orçamento acabou sem conserto: devolve com os motivos em aberto (não finge que passou)
    const teimoso = M.criarEditorDramatico({ replanejar: (c) => c, maxTentativas: 2 }); const r3 = teimoso.revisar({ tipo: 'descricao' });
    expect(r3).toMatchObject({ aceita: false, tentativas: 2 }); expect(r3.motivosEmAberto).toHaveLength(4);
    expect(E.registro()[0]).toMatchObject({ aceita: true, tentativas: 2 });
  });
});

