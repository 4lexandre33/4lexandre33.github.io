// v5.7 · P18-D-01 (seção 147): um só deliberador para personagem, criatura, coletivo e narrador
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

const PESO_PADRAO = 0;
const PLANOS_PADRAO = false;
const tr = (x = {}) => ({ ...Object.fromEntries(M.TRACOS.map((k) => [k, 0.5])), ...x });

describe('deliberação unificada', () => {
  it('deliberador único para personagem, criatura, coletivo e narrador', { timeout: 600000 }, () => {
    expect([...M.TIPOS_DE_AGENTE]).toEqual(['personagem', 'criatura', 'coletivo', 'narrador']);
    const fugir = { descricao: 'fugir pelos fundos', categoria: 'descanso', beneficio: 0.4, custo: 0.1, chance: 0.85, risco: 0.1, reversivel: true, visivel: 0.2, reputacao: -0.3, identidade: [], valores: { lealdade: -1 } };
    const lutar = { descricao: 'enfrentar o guarda', categoria: 'violencia', beneficio: 0.7, custo: 0.5, chance: 0.4, risco: 0.85, reversivel: false, visivel: 0.8, reputacao: 0.3, identidade: ['forte'], valores: { justica: 1 } };
    // personagem: fontes → opções → critérios → escolha com explicação e sacrifício; traços mudam a escolha
    const fontes = [{ fonte: 'medo', intensidade: 0.7, gatilho: 'ameaca', categorias: ['descanso'] }, { fonte: 'dever', intensidade: 0.4, gatilho: 'papelDeDever', categorias: ['violencia'] }];
    const prudente = M.deliberar({ nome: 'Tomé', tracos: tr({ prudencia: 0.95, risco: 0.05 }) }, [fugir, lutar], { fontes });
    expect(prudente.escolha).toBe('fugir pelos fundos'); expect(prudente.ranking[0].fonte).toBe('medo');
    expect(prudente.explicacao).toMatch(/move: medo/); expect(prudente.sacrificio.descricao).toBe('enfrentar o guarda'); expect(prudente.sacrificio.perdeu.length).toBeGreaterThan(5);
    const ousado = M.deliberar({ nome: 'Rafa', tracos: tr({ prudencia: 0.05, risco: 0.95, orgulho: 0.9, impulsividade: 0.9 }), padroes: { justica: 9 }, ser: { forte: 1 } }, [fugir, lutar], { fontes });
    expect(ousado.escolha).toBe('enfrentar o guarda'); expect(ousado.ranking[0].fonte).toBe('dever');
    expect(M.lerDeliberacao(prudente)).toMatch(/^Tomé escolheu fugir pelos fundos, deixando de lado enfrentar o guarda/);
    // criatura: só instinto (não pesa moral, reputação nem identidade)
    const cria = M.deliberar({ nome: 'o lobo', tracos: tr() }, [fugir, lutar], { tipo: 'criatura' });
    expect(Object.keys(cria.avaliacoes[0].criterios).sort()).toEqual(['oportunidade', 'risco', 'sucesso', 'urgencia', 'viabilidade']); expect(cria.escolha).toBe('fugir pelos fundos');
    // narrador: critérios sobre a experiência do leitor, lidos da opção
    const nar = M.deliberar({ nome: 'o narrador' }, [{ descricao: 'resumir a luta', clareza: 0.9, tensao: 0.2, curiosidade: 0.3, empatia: 0.4, surpresa: 0.5, pagamento: 0.3 }, { descricao: 'mostrar a luta golpe a golpe', clareza: 0.7, tensao: 0.9, curiosidade: 0.6, empatia: 0.7, surpresa: 0.5, pagamento: 0.8 }], { tipo: 'narrador' });
    expect(nar.escolha).toBe('mostrar a luta golpe a golpe'); expect(Object.keys(nar.avaliacoes[0].criterios)).toEqual(['clareza', 'tensao', 'curiosidade', 'empatia', 'surpresaJusta', 'pagamento']);
    expect(nar.sacrificio).toMatchObject({ descricao: 'resumir a luta' }); expect(nar.sacrificio.perdeu).toMatch(/clareza/);
    // coletivo: cada membro delibera; a regra (líder, voto, conselho) junta e diz quem queria outra coisa
    const membros = [{ id: 'a', agente: { tracos: tr({ prudencia: 0.95, risco: 0.05 }) } }, { id: 'b', agente: { tracos: tr({ prudencia: 0.9, risco: 0.1 }) } }, { id: 'c', agente: { tracos: tr({ prudencia: 0.05, risco: 0.95, orgulho: 0.9 }), padroes: { justica: 9 }, ser: { forte: 1 } }, peso: 3 }];
    const voto = M.deliberarColetivo({ nome: 'a guilda', regra: 'voto', membros }, [fugir, lutar]);
    expect(voto).toMatchObject({ tipo: 'coletivo', escolha: 'fugir pelos fundos', votos: { 'fugir pelos fundos': 2, 'enfrentar o guarda': 1 } }); expect(voto.contrarios).toEqual([{ id: 'c', queria: 'enfrentar o guarda' }]);
    expect(M.deliberarColetivo({ nome: 'a guilda', regra: 'lider', lider: 'c', membros }, [fugir, lutar]).escolha).toBe('enfrentar o guarda');
    expect(M.deliberarColetivo({ nome: 'a guilda', regra: 'conselho', membros }, [fugir, lutar]).pontos).toBeTruthy();
    expect(() => M.deliberarColetivo({ regra: 'sorteio', membros }, [fugir])).toThrow(/regra coletiva desconhecida/);
    expect(() => M.deliberar({}, [fugir], { tipo: 'coletivo' })).toThrow(/deliberarColetivo/);
    // restrição dura antes de preferência: a que fere dever absoluto não vence por pontos
    const dever = M.deliberar({ nome: 'Tomé', tracos: tr({ prudencia: 0.95 }), deveres: ['nao-abandonar'] }, [{ ...fugir, viola: ['nao-abandonar'] }, lutar]);
    expect(dever.escolha).toBe('enfrentar o guarda'); expect(dever.recusadasPorDever).toEqual([expect.objectContaining({ descricao: 'fugir pelos fundos', viola: ['nao-abandonar'] })]); expect(dever.explicacao).toMatch(/teria mais pontos, mas fere nao-abandonar/);
    // empate vira dilema, com o sacrificado
    const emp = M.deliberar({ tracos: tr() }, [{ descricao: 'A', categoria: 'social' }, { descricao: 'B', categoria: 'social' }]); expect(emp.dilema).toMatchObject({ opcoes: ['A', 'B'], sacrificio: 'B' });
    // com a pressão de fora (base) e pesoCriterios 0, a escolha é a da base: os critérios só explicam
    const so = M.deliberar({ tracos: tr({ prudencia: 0.95 }) }, [fugir, lutar], { base: [0, 1], pesoCriterios: 0 }); expect(so.escolha).toBe('enfrentar o guarda'); expect(so.explicacao).toMatch(/a pressão a favor/);
    // decidirArco, deliberarCena e o diálogo passam por ele, na obra (o texto não muda; com o experimento, os critérios pesam)
    const o = M.escreverObra({ capitulos: 12, semente: 'r1', universo: 'jujutsu', palavras: 1500 }); const d = o.agentes.deliberacao;
    expect(d.porOrigem.arco).toBeGreaterThan(0); expect(d.porOrigem.cena).toBeGreaterThan(0); expect(d.porOrigem.dialogo).toBeGreaterThan(0);
    expect(d.total).toBe(d.porOrigem.arco + d.porOrigem.cena + d.porOrigem.dialogo); expect(d.pesoCriterios).toBe(0); expect(d.comFonte).toBeGreaterThan(0);
    const arco = d.ultimas.find((x) => x.origem === 'arco'); expect(arco.sacrificio).toBeTruthy(); expect(arco.explicacao).toMatch(/pressão/); expect(arco.opcoes.length).toBeGreaterThan(1);
    expect(arco.escolha).toBe('arco de ' + o.agentes.ultimasDecisoesDoProtagonista.at(-1).escolha);
    for (const x of d.ultimas) { expect(x.explicacao.length).toBeGreaterThan(5); expect(x.frase).toMatch(/escolheu/); }
    const ag = M.criarAgentes({ P: { G: { nome: 'G', papel: 'protagonista' }, X: { nome: 'X', papel: 'aliado' } }, semente: 's' });
    const tend = ag.tendenciaResposta('X', 'G'); expect(['responder', 'recusar', 'desviar']).toContain(tend); expect(ag.exportar().deliberacao.porOrigem.dialogo).toBe(1);
    const e = M.escreverObra({ capitulos: 12, semente: 'r1', universo: 'jujutsu', palavras: 1500, experimento: { deliberadorCriterios: 2 } }).agentes.deliberacao; expect(e.pesoCriterios).toBe(2); expect(e.porOrigem.arco).toBeGreaterThan(0);
  });

  it('psicologia multicamadas decidindo na geração', { timeout: 900000 }, () => {
    const P = { G: { nome: 'G', papel: 'protagonista' }, C: { nome: 'Cura', papel: 'aliado' } };
    const perfis = { C: { padroes: { cuidado: 9 }, desejos: {}, ser: {} } };
    const run = (psicologia, tracos) => {
      const ag = M.criarAgentes({ P, perfis, semente: 's', psicologia });
      Object.assign(ag.A.C.tracos, tracos); ag.A.C.necessidades.fisica = 0.75;
      ag.A.C.objetivos.push({ id: 'C:curar', descricao: 'curar quem chega ferido', categoria: 'cuidado', origem: 'meta', estado: 'ativo', falhas: 0, pred: { curados: '>=1' } });
      for (let c = 1; c <= 4; c++) ag.simular(c, { relevantes: ['C'] });
      return ag.exportar();
    };
    // traços e valores (psicologia.js) entram na escolha: quem preza o cuidado e tem empatia vai curar mesmo cansado
    const tr = { empatia: 0.95, prudencia: 0.4, paciencia: 0.4, impulsividade: 0.5 };
    const sem = run(0, tr); const com = run(0.3, tr);
    expect(sem.psicologia.peso).toBe(0); expect(sem.psicologia.avaliacoes).toBeGreaterThan(0); expect(sem.psicologia.mudouEscolha).toBe(0);
    expect(com.psicologia.peso).toBe(0.3); expect(com.psicologia.mudouEscolha).toBeGreaterThan(0);
    const u = com.psicologia.ultimas[0]; expect(u).toMatchObject({ quem: 'Cura', escolha: 'curar quem chega ferido' }); expect(u.porque).toMatch(/valor cuidado/);
    // vieses: a psique do agente tem vieses tirados dos traços (o prudente pesa mais a perda; o paciente fica com o que tem)
    const ps = (t) => { const a = { tracos: { ...Object.fromEntries(M.TRACOS.map((k) => [k, 0.5])), ...t } }; return M.psiqueDoAgente(a, { vieses: { aversaoPerda: 0.3 + 0.5 * ((t.prudencia ?? 0.5) - 0.5), statusQuo: 0.3 + 0.4 * ((t.paciencia ?? 0.5) - 0.5) } }); };
    const op = [{ id: 'arriscar', ganho: 0.8, perda: 0.5 }, { id: 'manter', manter: true }];
    expect(M.decidirPsique(ps({ prudencia: 0.95, paciencia: 0.95 }), op).escolha).toBe('manter');
    expect(M.decidirPsique(ps({ prudencia: 0.05, paciencia: 0.05, ambicao: 0.95 }), op).escolha).toBe('arriscar');
    // conflito interno: o dilema do agente passa por conflitoInterno; uma fonte forte vence a hesitação do prudente
    expect(M.conflitoInterno(ps({ prudencia: 0.9, paciencia: 0.9, impulsividade: 0.1 }), { opcoes: [{ id: 'a', ganho: 0.5 }, { id: 'b', ganho: 0.5 }] }).resolucao).toBe('hesitou');
    expect(M.conflitoInterno(ps({ prudencia: 0.9, paciencia: 0.9, impulsividade: 0.1 }), { opcoes: [{ id: 'a', ganho: 0.5 }, { id: 'b', ganho: 0.5 }], motivacao: 'dever' }).resolucao).toBe('sacrificio');
    // na obra: com o peso escolhido pelo A/B, a psicologia decide e cada mudança fica explicada; sem o experimento, o texto é o de antes
    const o = M.escreverObra({ capitulos: 12, semente: 'r2', universo: 'jujutsu', palavras: 1500, experimento: { psicologia: 0.3 } }).agentes.psicologia;
    expect(o.mudouEscolha).toBeGreaterThan(0); for (const x of o.ultimas) { expect(x.escolha).not.toBe(x.semPsique); expect(x.porque.length).toBeGreaterThan(3); }
    expect(M.escreverObra({ capitulos: 3, semente: 'r2', universo: 'jujutsu', palavras: 1000 }).agentes.psicologia).toMatchObject({ peso: PESO_PADRAO, conflitoNaGeracao: false });
    // o conflito interno decidindo os dilemas da obra (experimento conflitoNaGeracao): cada dilema guarda a resolução da psique
    const ci = M.escreverObra({ capitulos: 24, semente: 'r3', universo: 'jujutsu', palavras: 1000, experimento: { conflitoNaGeracao: true } }).agentes;
    expect(ci.psicologia.conflitoNaGeracao).toBe(true); expect(ci.psicologia.dilemas).toBeGreaterThan(0);
    for (const d of ci.dilemas.filter((x) => x.psique)) { expect(['hesitou', 'sacrificio']).toContain(d.psique.resolucao); if (d.psique.resolucao === 'sacrificio') expect(d.hesitou).toBe(false); }
  });

  it('restrições duras antes de preferências', { timeout: 900000 }, () => {
    // deveres absolutos: os declarados e os valores no máximo (≥ 9)
    expect(M.DEVER_MINIMO).toBe(9);
    expect(M.deveresDe({ padroes: { verdade: 9, piedade: 8, lealdade: 10 }, deveres: ['juramento'] })).toEqual(['juramento', 'lealdade', 'verdade']);
    expect(M.violacoesDe({ valores: { verdade: -1, franqueza: -1 } }, ['verdade'])).toEqual(['verdade']);
    expect(M.violacoesDe({ valores: { verdade: -0.5 } }, ['verdade'])).toEqual([]);
    expect(M.violacoesDe({ viola: ['juramento', 'outro'] }, ['juramento'])).toEqual(['juramento']);
    // no deliberador: a mentira vale muito mais em pontos e mesmo assim perde para quem tem verdade 9
    const mentir = { descricao: 'mentir para o juiz', categoria: 'engano', beneficio: 0.95, custo: 0.05, chance: 0.95, risco: 0.05, valores: { verdade: -1 } };
    const contar = { descricao: 'contar o que viu', categoria: 'social', beneficio: 0.2, custo: 0.6, chance: 0.4, risco: 0.7, valores: { verdade: 1 } };
    const sem = M.deliberar({ tracos: {} }, [mentir, contar], { base: [1, 0] }); expect(sem.escolha).toBe('mentir para o juiz');
    const honesto = M.deliberar({ nome: 'Lia', tracos: {}, padroes: { verdade: 9 } }, [mentir, contar], { base: [1, 0] });
    expect(honesto.escolha).toBe('contar o que viu'); expect(honesto.recusadasPorDever).toEqual([{ descricao: 'mentir para o juiz', viola: ['verdade'], pontos: expect.any(Number) }]);
    expect(honesto.ranking[1].pontos).toBeGreaterThan(honesto.ranking[0].pontos); expect(honesto.explicacao).toMatch(/teria mais pontos, mas fere verdade/);
    // se todas ferem, fica a que mais vale, e isso é dito
    const todas = M.deliberar({ padroes: { verdade: 9 } }, [mentir, { ...contar, valores: { verdade: -1 } }]); expect(todas.todasViolam).toBe(true); expect(todas.explicacao).toMatch(/todas as opções ferem um dever/);
    // nos agentes da obra: o objetivo que fere o dever nunca é escolhido por pontos, e a barrada fica registrada
    const P = { G: { nome: 'G', papel: 'protagonista' }, L: { nome: 'Lia', papel: 'aliado' } };
    const run = (padroes) => {
      const ag = M.criarAgentes({ P, perfis: { L: { padroes, desejos: {}, ser: {} } }, semente: 's' });
      ag.A.L.objetivos.push({ id: 'L:enganar', descricao: 'enganar o vigia', categoria: 'engano', origem: 'meta', estado: 'ativo', falhas: 0, pred: { enganou: true } });
      ag.A.L.objetivos.push({ id: 'L:conversar', descricao: 'conversar com o vigia', categoria: 'social', origem: 'necessidade', estado: 'ativo', falhas: 3, pred: { conversou: true } });
      for (let c = 1; c <= 3; c++) ag.simular(c, { relevantes: ['L'] });
      return ag.exportar();
    };
    const livre = run({ verdade: 2 }); expect(livre.deveres.barradas).toBe(0);
    const presa = run({ verdade: 9 }); expect(presa.deveres.porAgente.Lia).toEqual(['verdade']); expect(presa.deveres.barradas).toBeGreaterThan(0);
    expect(presa.deveres.ultimas[0]).toMatchObject({ quem: 'Lia', barrada: 'enganar o vigia', fere: ['verdade'], ficou: 'conversar com o vigia' }); expect(presa.deveres.ultimas[0].valia).toBeGreaterThan(presa.deveres.ultimas[0].valiaFicou);
    const intencoes = presa.agentes.find((a) => a.nome === 'Lia').ultimosCiclosBDI.map((c) => c.intencao); expect(intencoes).not.toContain('enganar o vigia');
    // empate de critérios vira dilema registrado, com o que foi sacrificado e como desempatou
    const o = M.escreverObra({ capitulos: 24, semente: 'r1', universo: 'jujutsu', palavras: 1000 }).agentes.deveres;
    expect(o.porAgente).toMatchObject({ Gojo: ['liberdade'], Toji: ['contrato'] }); expect(o.empatesDeCriterios).toBeGreaterThan(0);
    for (const d of o.dilemasDeCriterios) { expect(Math.abs(d.notas[0] - d.notas[1])).toBeLessThan(0.01); expect(d.opcoes.length).toBe(2); expect(d.desempate).toBeTruthy(); if (d.escolha) expect(d.sacrificio.length).toBeGreaterThan(0); }
  });

  it('planejador de metas, HTN e replanejamento na geração', { timeout: 900000 }, () => {
    const P = { G: { nome: 'G', papel: 'protagonista' }, L: { nome: 'Lia', papel: 'aliado' } };
    const mk = (planosDeMetas) => { const ag = M.criarAgentes({ P, perfis: { L: { padroes: {}, desejos: {}, ser: {} } }, semente: 's', planosDeMetas }); ag.A.L.objetivos.length = 0; return ag; };
    // falha de plano dispara replanejamento registrado (gatilho acao_fracassou, vocabulário de replanejamento.js);
    // sem plano direto, o método alternativo (HTN) decompõe o objetivo por partes
    const falha = (f) => { const ag = mk(f); const L = ag.A.L; L.objetivos.push({ id: 'L:barco', descricao: 'juntar dinheiro para o barco', categoria: 'trabalho', origem: 'meta', estado: 'ativo', falhas: 0, pred: { recursos: '>=6', barco_pronto: true } }); L.estimativas.trabalhar = { s: 0, f: 40 }; for (let c = 1; c <= 4; c++) ag.simular(c, { relevantes: ['L'] }); return ag.exportar().planos; };
    const sem = falha(false); expect(sem.metasConcorrentes).toBe(false); expect(sem.porMetodo['sem plano']).toBeGreaterThan(0); expect(sem.porGatilho.acao_fracassou).toBeUndefined();
    const com = falha(true); expect(com.porMetodo['por partes: recursos']).toBeGreaterThan(0); expect(com.porGatilho.acao_fracassou).toBeGreaterThan(0); expect(com.falhasQueReplanejaram).toBe(com.porGatilho.acao_fracassou);
    const r = com.ultimos.find((x) => x.gatilho === 'acao_fracassou'); expect(r).toMatchObject({ quem: 'Lia', motivo: 'trabalhar falhou', objetivo: 'juntar dinheiro para o barco' }); expect(r.antes.length).toBeGreaterThan(0); expect(r.depois.length).toBeGreaterThan(0); expect(typeof r.mudou).toBe('boolean');
    for (const g of Object.keys(com.porGatilho)) expect([...M.GATILHOS_REPLANEJAMENTO, 'objetivo_mudou', 'plano_concluido']).toContain(g);
    // metas concorrentes (executor de metas de planejador.js): a meta urgente suspende o plano em curso; ao voltar, retoma o que faltava
    const ag = mk(true); const L = ag.A.L; L.objetivos.push({ id: 'L:juntar', descricao: 'juntar dinheiro', categoria: 'trabalho', origem: 'meta', estado: 'ativo', falhas: 0, pred: { recursos: '>=6' } });
    const vistos = [];
    for (let c = 1; c <= 5; c++) { if (c === 2) { L.necessidades.fisica = 1; L.estado.descansado = false; Object.assign(L.tracos, { disciplina: 0, ambicao: 0, prudencia: 1 }); } ag.simular(c, { relevantes: ['L'] }); vistos.push([L.intencao?.descricao, JSON.stringify(L.suspensos || {})]); }
    expect(vistos[1][0]).toBe('recuperar as forças'); expect(JSON.parse(vistos[1][1])['L:juntar']).toMatchObject({ plano: ['trabalhar', 'trabalhar'], por: 'recuperar as forças' });
    const pl = ag.exportar().planos; expect(pl.suspensos).toBeGreaterThan(0); expect(pl.retomados).toBeGreaterThan(0); expect(pl.porMetodo.retomado).toBeGreaterThan(0);
    expect(pl.ultimos.find((x) => x.metodo === 'retomado').motivo).toMatch(/suspenso desde o capítulo 2 por recuperar as forças/);
    // na obra: sem o experimento, o texto é o de antes e cada replanejamento é registrado; a falha só insiste no mesmo passo
    const o = M.escreverObra({ capitulos: 24, semente: 'r1', universo: 'jujutsu', palavras: 1000 }).agentes.planos;
    expect(o.metasConcorrentes).toBe(PLANOS_PADRAO); expect(o.total).toBeGreaterThan(0); expect(o.falhasQueInsistiram).toBeGreaterThan(0); expect(o.falhasQueReplanejaram).toBe(0);
    const e = M.escreverObra({ capitulos: 24, semente: 'r1', universo: 'jujutsu', palavras: 1000, experimento: { planosDeMetas: true } }).agentes.planos;
    expect(e.falhasQueReplanejaram).toBeGreaterThan(0); expect(e.falhasQueInsistiram).toBe(0);
  });
});
