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

describe('MN-O05', () => {
  it('MN-O05 Subir e descer de nível preserva idade, localização, agenda, efeitos e obrigações', () => {
    expect(M.NIVEIS_DETALHE).toHaveLength(6); expect(M.nivelPara({ relevancia: 0 })).toBe(0); expect(M.nivelPara({ relevancia: 0.95 })).toBe(5); expect(M.nivelPara({ relevancia: 0.2, urgencia: 0.7 })).toBe(4); // urgência sobe o nível
    expect(M.nivelPara({ relevancia: 0.5 }, [0.6, 0.7, 0.8, 0.9, 0.95])).toBe(0); // limiares configuráveis
    const D = M.criarNiveisDeDetalhe();
    D.criar('caetano', { idade: 30, local: 'cais', cap: 1, capitulosPorAno: 12, agenda: [{ o: 'ir à feira', cap: 4, local: 'feira' }, { o: 'voltar ao farol', cap: 20, local: 'farol' }],
      efeitos: [{ atributo: 'divida', delta: -3, cap: 6 }], obrigacoes: ['prom-barco'], detalhe: { humor: 'ansioso', pensamentos: ['preciso pagar o barco'] } });
    // desce para resumo no capítulo 2 e fica longe da cena até o 14
    const baixo = D.mudar('caetano', 1, 2); expect(baixo.detalhe).toBeNull(); expect(baixo).toMatchObject({ local: 'cais', obrigacoes: ['prom-barco'] });
    D.avancarAte(10); const meio = D.ver('caetano'); expect(meio.local).toBe('feira'); expect(meio.estado.divida).toBe(-3); // agenda cumprida e efeito aplicado mesmo em nível baixo
    // sobe para cena no 14: idade avançou com o tempo, local e agenda coerentes, efeito aplicado uma vez, obrigação mantida
    const alto = D.mudar('caetano', 5, 14); expect(alto.idade).toBe(+(30 + 13 / 12).toFixed(4)); expect(alto.local).toBe('feira'); expect(alto.estado.divida).toBe(-3);
    expect(alto.agenda.map((a) => a.feito ?? false)).toEqual([true, false]); expect(alto.obrigacoes).toEqual(['prom-barco']); expect(alto.detalhe).toMatchObject({ humor: 'ansioso', pensamentos: ['preciso pagar o barco'], reconstruido: true });
    // subir e descer de novo não reaplica efeito nem refaz agenda
    D.mudar('caetano', 0, 15); D.mudar('caetano', 4, 16); expect(D.ver('caetano').estado.divida).toBe(-3); expect(D.registro.filter((x) => x.efeito).length).toBe(1); expect(D.registro.filter((x) => x.cumpriu).length).toBe(1);
    D.avancarAte(21); expect(D.ver('caetano').local).toBe('farol');
    expect(D.porRelevancia('caetano', { relevancia: 0.3 }, 22).nivel).toBe(2);
  });
});

describe('MN-O03', () => {
  it('MN-O03 Cada passo do plano pode ser executado pelos operadores reais, bloqueio provoca reparo', () => {
    const N = M.criarNucleo({ personagens: { L: { nome: 'Lara' }, O: { nome: 'Orestes' } } }); N.emitir('mover', { agente: 'L', local: 'casa' });
    N.registrarAcao('trocar_por_mapa', { pre: [{ tipo: 'vivo', sujeito: '$agente' }, { tipo: 'recurso', sujeito: '$agente', objeto: 'moedas', valor: 3 }], efe: [{ tipo: 'incrementa', sujeito: '$agente', objeto: 'moedas', valor: 3, fator: -1 }] });
    N.registrarAcao('copiar_mapa', { pre: [{ tipo: 'vivo', sujeito: '$agente' }], efe: [] });
    const metodos = {
      'obter mapa': [{ nome: 'comprar', custo: 1, subtarefas: ['ir à feira', { op: 'trocar_por_mapa', papeis: {} }] }, { nome: 'copiar', custo: 5, subtarefas: ['ir ao arquivo', { op: 'copiar_mapa', papeis: {} }] }],
      'ir à feira': [{ nome: 'andar', subtarefas: [{ op: 'mover', papeis: { local: 'feira' } }] }], 'ir ao arquivo': [{ nome: 'andar', subtarefas: [{ op: 'mover', papeis: { local: 'arquivo' } }] }],
    };
    N.emitir('mudar_estado', { objeto: N.pers('L'), atributo: 'moedas', valor: 5 }); const H = M.criarHTN(N, metodos);
    // decomposição até passos primitivos, todos operadores reais do núcleo
    const d = H.decompor('L', 'obter mapa'); expect(d.ok).toBe(true); expect(d.metodo).toBe('comprar'); expect(d.passos.map((p) => p.op)).toEqual(['mover', 'trocar_por_mapa']); expect(d.passos.every((p) => N.previa(p.op, { agente: 'L', ...p.papeis }) !== null)).toBe(true);
    // bloqueio: no caminho, Lara perde as moedas; o passo de comprar é recusado pelo núcleo e o plano é reparado por cópia
    const r = H.executar('L', 'obter mapa', { aoPasso: (p) => { if (p.op === 'trocar_por_mapa') N.emitir('mudar_estado', { objeto: N.pers('L'), atributo: 'moedas', valor: 0 }); } });
    expect(r.ok).toBe(true); expect(r.reparos).toBe(1); expect(r.log.map((x) => x.passo ?? `bloqueio:${x.bloqueio}`)).toEqual(['mover', 'bloqueio:trocar_por_mapa', 'mover', 'copiar_mapa']);
    // vínculo de intenção: cada evento sabe a que objetivo e tarefa servia
    expect(r.log.at(-1).intencao).toBe('obter mapa › obter mapa:copiar › copiar_mapa'); expect(r.log[0].intencao).toBe('obter mapa › obter mapa:comprar › ir à feira:andar › mover');
    // o que já aconteceu não é desfeito: Lara foi à feira antes de ir ao arquivo
    expect(N.eventos.filter((e) => e.tipo === 'mover' && e.papeis.agente === N.pers('L')).map((e) => N.entidadePorId(e.papeis.local).nome)).toEqual(['casa', 'feira', 'arquivo']);
    // busca limitada: estoura e diz; tarefa sem método falha honesta
    const ciclo = { a: [{ nome: 'x', subtarefas: ['a'] }] }; expect(M.criarHTN(N, ciclo, { limite: 20 }).decompor('L', 'a').motivo).toMatch(/limite de 20|nenhum método/); expect(H.decompor('L', 'voar').ok).toBe(false);
  });
});
