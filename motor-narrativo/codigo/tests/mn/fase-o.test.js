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

describe('MN-O04', () => {
  it('MN-O04 Três opções comparáveis, simulação rejeitada não muda fatos, segredos ou sorteios de produção', async () => {
    const { gerador } = await import('../../engine/src/escritor.js');
    const N = M.criarNucleo({ personagens: { L: { nome: 'Lara' }, O: { nome: 'Orestes' }, C: { nome: 'Caetano' } }, epistemicaEstrita: true });
    N.emitir('mover', { agente: 'L', local: 'cais' }); N.emitir('saber', { agente: 'O', fato: 'orestes_furou_o_barco' }); N.emitir('mudar_estado', { objeto: N.pers('L'), atributo: 'moedas', valor: 4 });
    const producao = gerador('obra|producao'); producao(); const estadoRngAntes = producao.estadoRng; const hashAntes = N.exportarEstado().hash; const totalAntes = N.totalEventos();
    const opcoes = [{ nome: 'confrontar', eventos: [{ tipo: 'contar', papeis: { agente: 'O', paciente: 'L', fato: 'orestes_furou_o_barco' } }, { tipo: 'ferir', papeis: { agente: 'O', paciente: 'L' } }] },
      { nome: 'pagar', eventos: [{ tipo: 'mudar_estado', papeis: { objeto: N.pers('L'), atributo: 'moedas', valor: 0 } }] }, { nome: 'fugir', eventos: [{ tipo: 'mover', papeis: { agente: 'L', local: 'farol' } }] }];
    const avaliar = (C) => ({ laraFerida: !!C.estado.fisico?.[C.pers('L')]?.ferido, moedas: C.estado.estado?.[C.pers('L')]?.moedas ?? 0, laraSabe: C.sabe('L', 'orestes_furou_o_barco'), local: C.entidadePorId(C.estado.local[C.pers('L')])?.nome });
    const r = M.simularFuturos(N, opcoes, { avaliar, epistemicaEstrita: true, horizonte: (C, rnd) => { if (rnd() < 2) C.emitir('mudar_estado', { objeto: C.pers('C'), atributo: 'humor', valor: Math.floor(rnd() * 10) }); } });
    expect(r.comparaveis).toBe(true); expect(r.opcoes.map((o) => o.nome)).toEqual(['confrontar', 'pagar', 'fugir']);
    expect(r.opcoes.map((o) => o.metricas)).toEqual([{ laraFerida: true, moedas: 4, laraSabe: true, local: 'cais' }, { laraFerida: false, moedas: 0, laraSabe: false, local: 'cais' }, { laraFerida: false, moedas: 4, laraSabe: false, local: 'farol' }]);
    // nada vazou: fatos, segredo (Lara não sabe), contagem de eventos, hash do núcleo e o gerador de produção
    expect(N.exportarEstado().hash).toBe(hashAntes); expect(N.totalEventos()).toBe(totalAntes); expect(N.sabe('L', 'orestes_furou_o_barco')).toBe(false); expect(producao.estadoRng).toBe(estadoRngAntes);
    expect(N.estado.fisico?.[N.pers('L')]?.ferido ?? false).toBe(false); expect(N.estado.estado[N.pers('L')].moedas).toBe(4);
    // o ensaio é reproduzível pela semente de ensaio, e outra semente de ensaio pode dar outro futuro
    const de = (s) => M.simularFuturos(N, opcoes.slice(2), { avaliar: (C) => ({ humor: C.estado.estado?.[C.pers('C')]?.humor }), sementeEnsaio: s, horizonte: (C, rnd) => C.emitir('mudar_estado', { objeto: C.pers('C'), atributo: 'humor', valor: Math.floor(rnd() * 1000) }) }).opcoes[0].metricas.humor;
    expect(de('e1')).toBe(de('e1')); expect(de('e1')).not.toBe(de('e2'));
  });
});

describe('MN-O06', () => {
  it('MN-O06 Encontro após 500 capítulos respeita eventos, recursos e tempo mínimo de viagem', () => {
    const F = M.criarFilaForaDeCena({ rotas: { 'porto>capital': 40, 'capital>ilha': 120, 'porto>ilha': 200 } });
    F.criar('caetano', { local: 'porto', recursos: 300 }); F.criar('orestes', { local: 'capital', recursos: 10 });
    // muitas coisas na fila ao longo de 500 capítulos; nada é processado até alguém perguntar
    for (let c = 10; c <= 500; c += 10) F.agendar('orestes', c, 'ganhar', { valor: 1 }); expect(F.pendentes()).toBe(50);
    expect(F.viajar('caetano', 'capital', { cap: 100 })).toEqual({ ok: true, chega: 140 }); expect(F.onde('caetano').local).toBe('porto'); // ainda não processado
    F.atualizarAte(500); expect(F.pendentes()).toBe(0); expect(F.onde('caetano').local).toBe('capital'); expect(F.onde('orestes').recursos).toBe(60);
    // encontro no capítulo 520 na capital: os dois já estão lá
    expect(F.encontro('caetano', 'orestes', { lugar: 'capital', cap: 520 })).toEqual({ ok: true });
    // encontro na ilha no capítulo 560: a viagem capital → ilha leva 120 capítulos; ninguém chega antes do 620
    const r = F.encontro('caetano', 'orestes', { lugar: 'ilha', cap: 560 }); expect(r.ok).toBe(false); expect(r.motivos).toEqual(['caetano: chega no capítulo 620, depois do 560', 'orestes: chega no capítulo 620, depois do 560']);
    // no capítulo 700 o tempo basta para os dois, mas Orestes não tem recursos para 120 capítulos de viagem
    expect(F.encontro('caetano', 'orestes', { lugar: 'ilha', cap: 700 })).toEqual({ ok: false, motivos: ['orestes: sem recursos para a viagem'] });
    // viagem sem recurso não sai; sem rota, também não
    expect(F.viajar('orestes', 'ilha', { cap: 500 })).toMatchObject({ ok: false, motivo: 'faltam recursos: precisa de 120, tem 60' }); expect(F.viajar('caetano', 'lua', { cap: 500 }).ok).toBe(false);
    // enquanto viaja, ainda não chegou
    F.viajar('caetano', 'ilha', { cap: 500 }); F.atualizarAte(600); expect(F.onde('caetano')).toMatchObject({ local: 'capital', emViagem: { para: 'ilha', chega: 620 } }); F.atualizarAte(620); expect(F.onde('caetano').local).toBe('ilha');
  });
});

describe('MN-O07', () => {
  it('MN-O07 Membro não herda todo segredo da facção, mudança de liderança altera decisões futuras', () => {
    const N = M.criarNucleo({ personagens: { O: { nome: 'Orestes' }, R: { nome: 'Rita' }, T: { nome: 'Tomé' }, Z: { nome: 'Zé' } } }); const F = M.criarFaccoes(N);
    F.criar('guilda', { lider: 'O', metas: { lucro: 1, ordem: 0.5 }, membros: { R: 2 } });
    F.segredo('guilda', 'rota_do_contrabando', 1); F.segredo('guilda', 'o_prefeito_e_socio', 3);
    // quem entra como membro comum aprende só o que o nível permite
    F.entrar('guilda', 'T', 1); expect(N.sabe('T', 'rota_do_contrabando')).toBe(true); expect(N.sabe('T', 'o_prefeito_e_socio')).toBe(false);
    expect(N.sabe('R', 'o_prefeito_e_socio')).toBe(false); expect(F.faccaoSabe('guilda', 'o_prefeito_e_socio')).toBe(true); expect(N.sabe('Z', 'rota_do_contrabando')).toBe(false); // fora da facção, nada
    // decisões: metas da facção pesadas pelos valores do líder
    const molde = M.criarClasseDePersonagem('gente'); const fichas = { O: molde.instanciar('o', { valores: { crueldade: 90, honra: 10 } }), R: molde.instanciar('r', { valores: { crueldade: 10, honra: 90 } }) };
    const opcoes = [{ nome: 'queimar o barco de Lara', serve: { lucro: 1 }, exige: { crueldade: 1 } }, { nome: 'comprar o barco de Lara', serve: { lucro: 0.8, ordem: 0.5 }, exige: { honra: 1 } }];
    const antes = F.decidir('guilda', opcoes, fichas); expect(antes).toMatchObject({ escolha: 'queimar o barco de Lara', lider: 'O' });
    // troca de liderança: Rita assume; a mesma escolha agora sai diferente, e ela passa a saber o que a liderança sabe
    F.trocarLider('guilda', 'R', 20); expect(N.sabe('R', 'o_prefeito_e_socio')).toBe(true);
    expect(F.decidir('guilda', opcoes, fichas)).toMatchObject({ escolha: 'comprar o barco de Lara', lider: 'R' });
    // o passado não é reescrito
    expect(F.ver('guilda').historico.filter((h) => h.tipo === 'decisao').map((h) => [h.lider, h.escolha])).toEqual([['O', 'queimar o barco de Lara'], ['R', 'comprar o barco de Lara']]);
  });
});

describe('MN-O08', () => {
  it('MN-O08 Traição evitada por um agente experiente altera estratégia, sem garantir onisciência', () => {
    const N = M.criarNucleo({ personagens: { V: { nome: 'Velha' }, J: { nome: 'Jovem' }, O: { nome: 'Orestes' } }, epistemicaEstrita: true });
    N.emitir('saber', { agente: 'O', fato: 'orestes_vai_trair' }); // o plano de Orestes: ninguém mais sabe
    const molde = M.criarClasseDePersonagem('gente', { valores: { seguranca: 60, lucro: 60 } });
    const velha = molde.instanciar('v', { experiencia: { traicao: 90 }, medos: ['traicao'], autocontrole: 80 }); const jovem = molde.instanciar('j', { experiencia: { traicao: 0 }, autocontrole: 20 });
    const C = M.criarConfianca({ inicial: 40 });
    const alts = [{ acao: 'dividir o tesouro com Orestes', dependeDe: 'O', ganho: { lucro: 8 }, perdaSeTraido: 10 }, { acao: 'levar o tesouro com garantia', ganho: { lucro: 4, seguranca: 3 }, preco: { valor: 1 } }, { acao: 'agarrar tudo agora', impulsiva: true, ganho: { lucro: 6 } }];
    const v = M.escolherComExperiencia(N, 'V', velha, alts, { confianca: C }); const j = M.escolherComExperiencia(N, 'J', jovem, alts, { confianca: C });
    expect(v.escolhida).toBe('levar o tesouro com garantia'); expect(j.escolhida).not.toBe(v.escolhida); // a experiência muda a estratégia
    expect(v.estimativas['dividir o tesouro com Orestes'].probTraicao).toBeGreaterThan(j.estimativas['dividir o tesouro com Orestes'].probTraicao);
    // sem onisciência: a experiente não sabe do plano de Orestes; só estima
    expect(N.sabe('V', 'orestes_vai_trair')).toBe(false); expect(v.estimativas['dividir o tesouro com Orestes'].probTraicao).toBeLessThan(1);
    // e pode errar: diante de um parceiro leal (mesma confiança baixa), ela desconfia do mesmo jeito
    const leal = alts.map((a) => (a.dependeDe ? { ...a, acao: 'dividir com Caetano (leal)', dependeDe: 'C' } : a)); expect(M.escolherComExperiencia(N, 'V', velha, leal, { confianca: C }).escolhida).toBe('levar o tesouro com garantia');
    // confiança alta reduz a estimativa: depois de muitos atos custosos, a experiente aceita dividir
    const C2 = M.criarConfianca({ inicial: 100 }); expect(M.escolherComExperiencia(N, 'V', velha, alts, { confianca: C2 }).estimativas['dividir o tesouro com Orestes'].probTraicao).toBeLessThan(v.estimativas['dividir o tesouro com Orestes'].probTraicao);
  });
});

describe('MN-O10', () => {
  it('MN-O10 Dois cenários sem roteiro específico geram soluções explicáveis e consequências distintas', () => {
    // um catálogo geral, igual para todos os cenários
    const catalogo = { obter: [
      { maneira: 'comprar {alvo}', tipo: 'negociar', requisitos: [{ tipo: 'recurso', recurso: 'dinheiro', minimo: 5 }], consome: 5, obtem: true, ganho: { seguranca: 4 }, preco: { valor: 2 } },
      { maneira: 'pegar {alvo} pela passagem secreta', tipo: 'mentir', premissa: 'passagem_secreta_ate_{alvo}', obtem: true, ganho: { liberdade: 6 }, risco: { probabilidade: 0.3, perda: 3 } },
      { maneira: 'juntar dinheiro', tipo: 'esperar', obtem: false, ganho: { seguranca: 1 } } ] };
    const cenario = ({ dinheiroAna, dinheiroBia, anaSabe }) => { const N = M.criarNucleo({ personagens: { A: { nome: 'Ana' }, B: { nome: 'Bia' } }, epistemicaEstrita: true });
      N.emitir('mudar_estado', { objeto: N.pers('A'), atributo: 'dinheiro', valor: dinheiroAna }); N.emitir('mudar_estado', { objeto: N.pers('B'), atributo: 'dinheiro', valor: dinheiroBia }); if (anaSabe) N.emitir('saber', { agente: 'A', fato: 'passagem_secreta_ate_mapa' });
      const molde = M.criarClasseDePersonagem('gente', { valores: { liberdade: 70, seguranca: 50 } }); const r = M.simularEmergencia(N, [{ apelido: 'A', ficha: molde.instanciar('a'), objetivo: { tipo: 'obter', alvo: 'mapa' } }, { apelido: 'B', ficha: molde.instanciar('b', { valores: { liberdade: 70, seguranca: 90 } }), objetivo: { tipo: 'obter', alvo: 'mapa' } }], { turnos: 2, catalogo }); return { N, ...r }; };
    // cenário 1: Ana sabe da passagem e é pobre; Bia é rica — Ana chega primeiro pela passagem, Bia compra tarde demais
    const c1 = cenario({ dinheiroAna: 0, dinheiroBia: 9, anaSabe: true });
    // cenário 2: ninguém sabe da passagem, as duas são pobres — ninguém obtém nada, as duas juntam dinheiro
    const c2 = cenario({ dinheiroAna: 0, dinheiroBia: 3, anaSabe: false });
    expect(c1.donoDe).toEqual({ mapa: 'A' }); expect(c1.log.map((x) => [x.quem, x.acao, x.resultado])).toEqual([['A', 'pegar mapa pela passagem secreta', 'conseguiu'], ['B', 'comprar mapa', 'mapa já era de A'], ['B', 'comprar mapa', 'mapa já era de A']]); // chega tarde: o mapa já tem dona e ela não paga
    expect(c2.donoDe).toEqual({}); expect(new Set(c2.log.map((x) => x.acao))).toEqual(new Set(['juntar dinheiro']));
    // soluções explicáveis: cada ação diz a crença que a sustentou e o que não foi considerado
    expect(c1.log[0].explicacao.sustentadaPor).toBe('passagem_secreta_ate_mapa'); expect(c2.log[0].explicacao.naoConsiderou).toContain('pegar mapa pela passagem secreta');
    // consequências distintas no mundo: no 1 o mapa é de Ana (e Bia, que não pagou, segue com o dinheiro); no 2 ninguém tem o mapa
    expect(c1.N.estado.estado[c1.N.pers('B')].dinheiro).toBe(9); expect(c1.donoDe).not.toEqual(c2.donoDe);
  });
});

describe('MN-O09', () => {
  it('MN-O09 Comparar amostra detalhada com seletiva, zero violação de invariantes e custo por nível publicado', async () => {
    const { execFileSync } = await import('node:child_process');
    const r = JSON.parse(execFileSync(process.execPath, ['--no-warnings', 'tools/mn/estresse-personagens.mjs', '--n', '20000', '--caps', '60'], { encoding: 'utf8' }).trim().split('\n').at(-1));
    expect(r.personagens).toBe(20000); expect(r.erroMaterial).toBe(0); expect(r.violacoes).toBe(0); // idade, local, efeitos e obrigações iguais ao regime detalhado
    expect(r.porNivel.seletivo.reduce((a, b) => a + b, 0)).toBe(20000); expect(r.porNivel.detalhado[5]).toBe(20000); expect(r.porNivel.seletivo[0]).toBeGreaterThan(10000); // custo por nível publicado
    expect(r.custoMs.seletivo).toBeLessThan(r.custoMs.detalhado); expect(r.detalhePerdido).toBe(r.porNivel.seletivo[0] + r.porNivel.seletivo[1]); // o erro de aproximação é só de detalhe, e é medido
  }, 300000);
});
