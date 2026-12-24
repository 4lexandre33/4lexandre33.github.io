// Programa MN · fase O (agentes, simulação seletiva e futuros)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

describe('MN-O', () => {
  it('MN-O01 Duas instâncias com mesma classe têm estados independentes e serializáveis', () => {
    expect(Object.keys(M.CAMPOS_FICHA_MN)).toHaveLength(25);
    const marinheiro = M.criarClasseDePersonagem('marinheiro', { valores: { lealdade: 60, liberdade: 80 }, habilidades: { navegar: 70 }, medos: ['afogar'], relacionamentos: { porto: { confianca: 40 } } });
    const a = marinheiro.instanciar('caetano', { identidade: { nome: 'Caetano' }, desejos: ['abrir uma taverna'] }); const b = marinheiro.instanciar('orestes', { identidade: { nome: 'Orestes' } });
    // independentes: mudar um não muda o outro, nem a classe (mesmo nos objetos aninhados)
    a.alterar('medos', [...a.ler('medos'), 'perder o barco'], 'ev_naufragio'); a.alterar('relacionamentos', { porto: { confianca: 10 } }, 'ev_suborno');
    expect(b.ler('medos')).toEqual(['afogar']); expect(b.ler('relacionamentos').porto.confianca).toBe(40); expect(marinheiro.instanciar('x').ler('medos')).toEqual(['afogar']);
    const r = a.ler('relacionamentos'); r.porto.confianca = 99; expect(a.ler('relacionamentos').porto.confianca).toBe(10); // leitura é cópia
    // serializáveis: ida e volta em JSON devolve o mesmo estado e o histórico com os motivos
    const j = JSON.parse(JSON.stringify(a.exportar())); const a2 = M.importarFicha(j); expect(a2.exportar()).toEqual(a.exportar());
    expect(a2.historico().map((h) => [h.campo, h.motivo])).toEqual([['medos', 'ev_naufragio'], ['relacionamentos', 'ev_suborno']]);
    // validação: faixa, tipo, campo desconhecido, mudança sem motivo
    expect(() => a.alterar('autocontrole', 140, 'x')).toThrow(/0 a 100/); expect(() => a.alterar('medos', 'água', 'x')).toThrow(/lista/); expect(() => a.alterar('poderMagico', 1, 'x')).toThrow(/desconhecido/);
    expect(() => a.alterar('autocontrole', 30)).toThrow(/motivo/); expect(() => M.criarClasseDePersonagem('x', { valores: { honra: 'alta' } })).toThrow(/0 a 100/);
    expect(() => M.importarFicha({ ...j, estado: { ...j.estado, traumas: undefined } })).toThrow(/traumas/);
  });
});

describe('MN-O02', () => {
  it('MN-O02 Mentira, negociação, recusa, espera e confronto explicam requisitos, ganho, risco e preço', () => {
    const N = M.criarNucleo({ personagens: { Ca: { nome: 'Caetano' }, Or: { nome: 'Orestes' } } }); const ca = N.pers('Ca');
    N.emitir('mudar_estado', { objeto: ca, atributo: 'dinheiro', valor: 3 });
    const ficha = M.criarClasseDePersonagem('marinheiro').instanciar('caetano', { valores: { liberdade: 90, lealdade: 40, seguranca: 60 }, autocontrole: 30 });
    const alts = [
      { acao: 'mentir sobre o mapa', tipo: 'mentir', requisitos: [{ tipo: 'sabe', fato: 'mapa_existe' }], ganho: { liberdade: 6 }, risco: { probabilidade: 0.4, perda: 5, descricao: 'ser desmascarado' }, preco: { valor: 1, descricao: 'culpa' } },
      { acao: 'negociar a dívida', tipo: 'negociar', requisitos: [{ tipo: 'recurso', recurso: 'dinheiro', minimo: 5 }], ganho: { seguranca: 5 }, preco: { valor: 2, descricao: 'o dinheiro' } },
      { acao: 'recusar a proposta', tipo: 'recusar', ganho: { lealdade: 3 }, risco: { probabilidade: 0.3, perda: 2, descricao: 'irritar Orestes' } },
      { acao: 'esperar o próximo navio', tipo: 'esperar', ganho: { seguranca: 2 }, preco: { valor: 0.5, descricao: 'tempo' } },
      { acao: 'confrontar Orestes', tipo: 'confrontar', requisitos: [{ tipo: 'vivo' }], ganho: { liberdade: 8, lealdade: 2 }, risco: { probabilidade: 0.6, perda: 8, descricao: 'apanhar' } },
    ];
    expect(alts.map((a) => a.tipo)).toEqual(M.ACOES_SOCIAIS);
    const d = M.deliberarBDI(N, 'Ca', ficha, alts);
    // infactíveis saem antes da conta, com o requisito que faltou: não sabe do mapa; só tem 3 de dinheiro, precisa de 5
    expect(d.infactiveis.map((x) => [x.acao, x.requisitosQueFaltam[0].tipo])).toEqual([['mentir sobre o mapa', 'sabe'], ['negociar a dívida', 'recurso']]);
    // as factíveis têm a conta inteira: requisitos, ganho por desejo (com o peso do valor), risco esperado e preço
    for (const x of d.factiveis) { expect(x.ganhos.length).toBeGreaterThan(0); expect(x.risco).toHaveProperty('custoEsperado'); expect(x.preco).toHaveProperty('valor'); expect(typeof x.utilidade).toBe('number'); }
    const conf = d.factiveis.find((x) => x.acao === 'confrontar Orestes'); expect(conf.ganhos.find((g) => g.desejo === 'liberdade')).toMatchObject({ valor: 8, peso: 0.9, contribui: 7.2 }); expect(conf.risco.descricao).toBe('apanhar');
    expect(d.escolhida).toBe(d.factiveis[0].acao); expect(d.intencao.porque.utilidade).toBe(d.factiveis[0].utilidade);
    // mudar só o que torna uma alternativa factível muda a decisão de forma explicável
    N.emitir('saber', { agente: 'Ca', fato: 'mapa_existe' }); const d2 = M.deliberarBDI(N, 'Ca', ficha, alts);
    expect(d2.factiveis.map((x) => x.acao)).toContain('mentir sobre o mapa'); expect(d2.infactiveis.map((x) => x.acao)).toEqual(['negociar a dívida']);
    // autocontrole alto (menos aversão a risco) muda o peso do risco, e por isso a ordem pode mudar
    const calmo = M.criarClasseDePersonagem('m').instanciar('c2', { valores: { liberdade: 90, lealdade: 40, seguranca: 60 }, autocontrole: 95 });
    expect(M.deliberarBDI(N, 'Ca', calmo, alts).factiveis.find((x) => x.acao === 'confrontar Orestes').risco.custoEsperado).toBeLessThan(conf.risco.custoEsperado);
  });
});
