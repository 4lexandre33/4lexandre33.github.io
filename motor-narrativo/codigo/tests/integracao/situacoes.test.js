// v5.2 · P12-A-01 (seções 103–104): situação = agentes + objetivos + recursos + restrições + conflito (+ informação e consequências)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

describe('composição de situações integrada', () => {
  it('situação = agentes + objetivos + recursos + restrições + conflito', { timeout: 900000 }, () => {
    const U = M.UNIVERSOS.jujutsu; const P = { G: { id: 'G', nome: 'Gojo' }, A: { id: 'A', nome: 'Geto', papel: 'antagonista' }, S: { id: 'S', nome: 'Shoko', papel: 'aliado' }, M: { id: 'M', nome: 'Yaga', papel: 'mentor' } };
    const cand = [
      { id: 'A', nome: 'Geto', papel: 'antagonista', objetivo: { descricao: 'atrair Gojo para o seu lado', categoria: 'politica', origem: 'meta' }, recursos: 2, relG: { hostilidade: 1 }, fonte: { fonte: 'ideologia', intensidade: 0.6 } },
      { id: 'S', nome: 'Shoko', papel: 'aliado', objetivo: { descricao: 'curar quem chega ferido', categoria: 'cuidado', origem: 'meta' }, recursos: 1, relG: { confianca: 4 }, fonte: { fonte: 'habito', intensidade: 0.5 } },
      { id: 'M', nome: 'Yaga', papel: 'mentor', objetivo: null, recursos: 3, relG: {} },
    ];
    const g = { id: 'G', nome: 'Gojo', ferido: false, objetivo: 'dominar o Infinito' };
    const r = M.comporSituacao({ P, U, protagonista: g, candidatos: cand, rnd: () => 0 }); const s = r.situacao;
    // todos os elementos, tirados do estado (não de uma lista de cenas prontas)
    expect(s).toMatchObject({ agentes: ['G', 'A'], agente: 'A', objetivos: { dele: 'atrair Gojo para o seu lado', protagonista: 'dominar o Infinito' }, conflito: 'oposicao', cena: 'politica', valida: true, informacao: 'o protagonista não sabe o que ele quer' });
    expect(s.recursos).toEqual({ A: 2, G: null }); expect(s.restricoes[0]).toMatch(/^só onde dá: /); expect(M.CONSEQ_DO_CONFLITO.oposicao).toContain(s.consequencia); expect(r.tentadas).toBe(2); // sem objetivo, não entra
    // a cena vem do objetivo e do estado: mudar o objetivo muda a cena; o protagonista ferido muda o cuidado em cura
    expect(M.comporSituacao({ P, U, protagonista: g, candidatos: [{ ...cand[0], objetivo: { ...cand[0].objetivo, categoria: 'engano' } }], rnd: () => 0 }).situacao.cena).toBe('segredo');
    const fer = M.comporSituacao({ P, U, protagonista: { ...g, ferido: true }, candidatos: [cand[1]], rnd: () => 0 }).situacao; expect(fer.cena).toBe('cura'); expect(fer.conflito).toBe('cooperacao'); expect(fer.restricoes).toContain('Gojo está ferido');
    expect(M.comporSituacao({ P, U, protagonista: g, candidatos: [{ ...cand[1], relG: { confianca: -2 } }], rnd: () => 0 }).situacao.conflito).toBe('divergencia');
    // restrições: morto não entra; ferido não treina; sem lugar compatível, inválida
    expect(M.comporSituacao({ P: { ...P, A: { ...P.A, vivo: false } }, U, protagonista: g, candidatos: [cand[0]] }).situacao).toBeNull();
    const tr = { ...cand[1], objetivo: { descricao: 'treinar', categoria: 'treino' } }; expect(M.comporSituacao({ P, U, protagonista: { ...g, ferido: true }, candidatos: [tr] }).situacao).toBeNull();
    expect(M.comporSituacao({ P, U: { lugares: [{ nome: 'x', amb: ['mar'] }] }, protagonista: g, candidatos: [cand[0]] }).situacao).toBeNull();
    // novidade: o mesmo outro logo em seguida perde para outro
    const hist = [{ assinatura: 'A|politica|oposicao' }, { assinatura: 'A|politica|oposicao' }];
    expect(M.comporSituacao({ P, U, protagonista: g, candidatos: cand, historico: hist, rnd: () => 0 }).situacao.agente).toBe('S');
    // premissa montada do conflito (experimento), sem modelo fixo de cena
    expect(M.premissaDaSituacao(s, { nomeG: 'Gojo' })).toBe('Geto tinha um plano próprio, atrair Gojo para o seu lado, e Gojo estava no meio dele.');
    // na obra: a conversa genérica vira a cena de uma situação composta; a cena é válida (abre com o outro da situação)
    for (const [semente, universo] of [['r1', 'jujutsu'], ['r2', 'ilhas-de-sal']]) {
      const o = M.escreverObra({ capitulos: 12, semente, universo, palavras: 1500 }); const q = o.continuidade.situacoesCompostas;
      expect(q.usadas).toBeGreaterThan(4); expect(q.usadas).toBeLessThanOrEqual(12); expect(q.narradas).toBe(0); // premissa só no experimento
      const comb = new Set(q.ultimas.map((x) => `${x.agente}|${x.cena}|${x.conflito}`)); expect(comb.size).toBeGreaterThan(2); // sem sequência pronta: combinações variadas
      for (const x of q.ultimas) { expect(Object.values(M.CENA_DA_CATEGORIA).concat('cura')).toContain(x.cena); expect(x.objetivo).toBeTruthy(); expect(x.restricoes.length).toBeGreaterThan(0); expect(x.consequencia).toBeTruthy(); }
      // a cena composta aconteceu com o outro da situação: o nome dele está no capítulo, na maioria das vezes com a cena do tipo composto
      let comCena = 0; for (const x of q.ultimas) { const cap = o.capitulos[x.cap - 1]; expect(cap.texto, `${x.cap} ${x.agente}`).toContain(x.agente); if (cap.frases.some((f) => f.tipo === 'quebra' && f.cena === x.cena)) comCena++; }
      expect(comCena).toBeGreaterThanOrEqual(q.ultimas.length / 2);
      expect(M.escreverObra({ capitulos: 4, semente, universo, palavras: 1200, experimento: { semCenasPorSituacao: true } }).continuidade.situacoesCompostas).toBeNull();
    }
    const comP = M.escreverObra({ capitulos: 6, semente: 'r1', universo: 'jujutsu', palavras: 1500, experimento: { premissaSituacao: true } });
    expect(comP.capitulos.some((c) => c.frases.some((f) => f.fonte === 'situação composta'))).toBe(true);
  });
});
