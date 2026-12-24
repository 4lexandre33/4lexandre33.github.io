// v5.36 · P13-D-01: inventário e objetivos importados de outro universo influenciam as decisões no destino.
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

describe('multiverso', () => {
  it('inventário e objetivos importados influenciam cenas', () => {
    // um viajante de verdade: sai do Jujutsu com uma lanterna a óleo e um celular, e com um objetivo de lá
    const v = M.escreverObra({ capitulos: 1, semente: 'v36', palavras: 500 }).viajante();
    v.inventario = ['lanterna a óleo', 'celular']; v.objetivos = [...v.objetivos, { chave: 'irmã', descricao: 'reencontrar a irmã perdida', escala: 'longo', estado: 'ativo' }];
    const va = M.adaptarViajante(v, M.UNIVERSOS['ilhas-de-sal']);
    expect(va.inventario.find((x) => x.nome === 'celular').funciona).toBe(false); expect(va.inventario.find((x) => x.nome === 'lanterna a óleo').funciona).toBe(true);
    const agente = { tracos: { risco: 0.5, prudencia: 0.6 }, recursos: 0 };
    const opcoes = [
      { descricao: 'esperar a maré baixar na praia', beneficio: 0.45, custo: 0.1, chance: 0.9, risco: 0.1 },
      { descricao: 'entrar na gruta escura atrás da pista', beneficio: 0.8, custo: 0.2, chance: 0.6, risco: 0.25, recursos: 2, usa: ['lanterna a óleo'] },
      { descricao: 'pedir ajuda pelo telefone', beneficio: 0.6, custo: 0.1, chance: 0.6, risco: 0.1, recursos: 2, usa: ['celular'] },
      { descricao: 'seguir o barco que leva órfãos', beneficio: 0.4, custo: 0.3, chance: 0.5, risco: 0.3, serve: 'irmã' },
    ];
    const nota = (ops) => Object.fromEntries(ops.map((o) => [o.descricao, M.avaliarOpcao(o, agente).nota]));
    const sem = M.compararOpcoes(opcoes, agente); const comB = M.opcoesComBagagem(opcoes, va); const com = M.compararOpcoes(comB, agente);
    // sem bagagem, ficar na praia vence; com a lanterna trazida, a gruta passa a ser escolhida — o item decidiu
    const nomeDe = (r) => r.escolha;
    expect(nomeDe(sem)).toBe('esperar a maré baixar na praia'); expect(nomeDe(com)).toBe('entrar na gruta escura atrás da pista');
    expect(comB[1].bagagem).toEqual(['usa lanterna a óleo, trazido de Jujutsu Kaisen'.replace('Jujutsu Kaisen', v.origem.nome)]);
    // o celular não funciona nas Ilhas de Sal: a opção do telefone continua sem recursos
    expect(comB[2].bagagem).toEqual(['celular não funciona aqui']); expect(nota(comB)['pedir ajuda pelo telefone']).toBe(nota(opcoes)['pedir ajuda pelo telefone']);
    // o objetivo trazido pesa na opção que serve a ele
    expect(comB[3].bagagem).toEqual(['serve ao objetivo trazido: irmã']); expect(nota(comB)['seguir o barco que leva órfãos']).toBeGreaterThan(nota(opcoes)['seguir o barco que leva órfãos']);
    // sem viajante, nada muda; as opções originais não são tocadas
    expect(M.opcoesComBagagem(opcoes, null).map(({ bagagem, ...o }) => o)).toEqual(opcoes); expect(opcoes[1].recursos).toBe(2);
  }, 300000);
});
