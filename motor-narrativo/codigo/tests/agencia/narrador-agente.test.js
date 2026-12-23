// v5.18 · P18-G-01 (seção 150): o narrador como diretor dramático
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

const op = (descricao, v = {}, extra = {}) => ({ descricao, clareza: 0.5, tensao: 0.5, curiosidade: 0.5, empatia: 0.5, surpresa: 0.5, pagamento: 0.5, tema: 0.5, ritmo: 0.5, voz: 0.5, ...v, ...extra });

describe('o narrador como agente', () => {
  it('objetivos do diretor dramático sobre a experiência do leitor', () => {
    // nove objetivos, em ordem de prioridade; duas restrições
    expect(M.OBJETIVOS_DIRETOR.map((o) => o.id)).toEqual(['clareza', 'tensao', 'curiosidade', 'empatia', 'surpresaJusta', 'pagamento', 'tema', 'ritmo', 'voz']);
    expect([...M.RESTRICOES_DIRETOR]).toEqual(['coerencia_mundo', 'coerencia_personagens']);
    const pesos = M.OBJETIVOS_DIRETOR.map((o, i) => M.pesoDaPrioridade(i)); expect(pesos[0]).toBe(1.4); expect(pesos.at(-1)).toBe(0.6); for (let i = 1; i < pesos.length; i++) expect(pesos[i]).toBeLessThan(pesos[i - 1]);
    // prioridade: o mesmo ganho em clareza vale mais que em voz
    const D = M.criarDiretor();
    const r1 = D.decidir([op('cena explicada', { clareza: 0.9 }), op('cena com estilo', { voz: 0.9 })]);
    expect(r1).toMatchObject({ escolha: 'cena explicada', objetivo: 'clareza' });
    // conflito entre objetivos resolvido pelo deliberador, com o que decidiu e o que foi sacrificado
    const surpresa = op('revelar o traidor agora', { surpresa: 0.95, tensao: 0.8, clareza: 0.3 }); const explicar = op('preparar mais uma cena', { clareza: 0.8, surpresa: 0.4, tensao: 0.5 });
    const r2 = D.decidir([surpresa, explicar]); expect(r2.escolha).toBe('revelar o traidor agora'); expect(r2.sacrificado).toBe('clareza'); expect(r2.motivo).toMatch(/sacrificando a clareza/);
    // o estado do leitor muda as urgências: o leitor confuso pede clareza, e a mesma escolha se inverte
    const r3 = D.decidir([surpresa, explicar], { leitor: { confusao: 0.9 } }); expect(r3).toMatchObject({ escolha: 'preparar mais uma cena', objetivo: 'clareza' }); expect(r3.urgencias[0]).toMatch(/clareza ×2.35: o leitor pode estar perdido/);
    const r4 = D.decidir([op('mais uma conversa', { tensao: 0.3, ritmo: 0.2 }), op('o ataque vem', { tensao: 0.9, clareza: 0.45 })], { leitor: { tensaoParadaHa: 4, repeticao: 0.8 } }); expect(r4.escolha).toBe('o ataque vem');
    expect(M.urgenciasDoDiretor({ promessasVelhas: 3 }).urgencias.pagamento).toBeGreaterThan(1); expect(M.urgenciasDoDiretor({ surpresasSemPreparo: 2 }).urgencias.surpresaJusta).toBeLessThan(1);
    // restrição de coerência nunca quebrada: a opção que fere perde por mais pontos que tenha
    const morto = op('o morto volta a falar', { tensao: 1, surpresa: 1, curiosidade: 1, empatia: 1 }, { viola: ['coerencia_mundo'] });
    const r5 = D.decidir([morto, op('o silêncio no velório', { empatia: 0.7 })]); expect(r5.escolha).toBe('o silêncio no velório'); expect(r5.recusadas[0]).toMatchObject({ descricao: 'o morto volta a falar', viola: ['coerencia_mundo'] }); expect(r5.pontos[1][1]).toBeGreaterThan(r5.pontos[0][1]);
    // com um conferente do mundo, a incoerência é achada sozinha; se todas ferem, o diretor não escolhe nenhuma
    const Dc = M.criarDiretor({ coerencia: (o) => (o.ator === 'Kenji' ? ['coerencia_mundo'] : o.contraTraco && !o.motivo ? ['coerencia_personagens'] : []) });
    const r6 = Dc.decidir([op('Kenji ataca', { tensao: 1 }, { ator: 'Kenji' }), op('Lia trai sem motivo', { surpresa: 1 }, { contraTraco: true }), op('Lia hesita', { empatia: 0.6 })]);
    expect(r6.escolha).toBe('Lia hesita'); expect(r6.recusadas.map((x) => x.viola[0]).sort()).toEqual(['coerencia_mundo', 'coerencia_personagens']);
    const r7 = Dc.decidir([op('Kenji ataca', {}, { ator: 'Kenji' }), op('Lia trai sem motivo', {}, { contraTraco: true })]); expect(r7).toMatchObject({ escolha: null, recusa: 'todas as opções ferem a coerência' });
    expect(Dc.contagem).toMatchObject({ semOpcaoCoerente: 1, recusadasPorCoerencia: 4 });
    // o gênero pode mudar a ordem das prioridades (um suspense põe tensão na frente)
    const Ds = M.criarDiretor({ prioridades: ['tensao', 'curiosidade', 'clareza', 'surpresaJusta', 'empatia', 'pagamento', 'tema', 'ritmo', 'voz'] });
    expect(Ds.decidir([op('explicar o plano', { clareza: 0.85 }), op('cortar no grito', { tensao: 0.85 })]).escolha).toBe('cortar no grito');
    expect(D.decidir([op('explicar o plano', { clareza: 0.85 }), op('cortar no grito', { tensao: 0.85 })]).escolha).toBe('explicar o plano');
    // o narrador não é personagem: não tem valores nem traços na decisão
    expect(D.registro.length).toBe(6); expect(D.contagem.decisoes).toBe(6); expect(D.contagem.porObjetivo.clareza).toBeGreaterThan(0);
  });

  it('as 8 funções do narrador escolhidas por deliberação', { timeout: 900000 }, () => {
    expect(Object.keys(M.FUNCAO_SERVE).sort()).toEqual([...M.FUNCOES_NARRADOR].sort());
    // cada função serve a objetivos do diretor; a deliberação do capítulo explica a distribuição e decide o que o próximo pede
    const D = M.criarDiretor(); const contagem = { representar: 30, enunciar: 20, descrever: 25, interiorizar: 1, estruturar: 8 };
    const leitor = M.leitorDoCapitulo({ contagem, novosNomes: 3, capsSemConflito: 2 }); expect(leitor).toMatchObject({ confusao: 0.75, tensaoParadaHa: 2, repeticao: 0 }); expect(leitor.empatiaBaixa).toBeGreaterThan(0.7);
    const dl = M.deliberarFuncoes(D, { cap: 4, contagem, leitor });
    expect(dl.explica.interiorizar).toMatchObject({ frases: 1, serve: 'empatia' }); expect(dl.explica.representar.serve).toBe('clareza'); /* com o leitor confuso, até a ação serve à clareza */
    expect([...dl.pede].sort()).toEqual([...M.FUNCOES_NARRADOR].sort()); expect(dl.primeiro).toBe(dl.pede[0]); expect(dl.motivo).toMatch(new RegExp('^' + dl.primeiro)); expect(dl.urgencias.length).toBeGreaterThan(0);
    // o leitor com pouca empatia e confuso pede interiorizar ou expor antes de descrever, que já sobrou
    expect(dl.pede.indexOf('descrever')).toBeGreaterThan(Math.min(dl.pede.indexOf('interiorizar'), dl.pede.indexOf('expor')));
    const calmo = M.deliberarFuncoes(M.criarDiretor(), { cap: 4, contagem: { representar: 10, interiorizar: 10, expor: 10 }, leitor: M.leitorDoCapitulo({ contagem: { representar: 10, interiorizar: 10, expor: 10 }, capsSemConflito: 4 }) });
    expect(calmo.pede.indexOf('representar')).toBeLessThan(calmo.pede.indexOf('interiorizar')); expect(calmo.explica.representar.serve).toBe('tensão');
    // na obra: cada capítulo tem a distribuição explicada e o pedido do diretor, com motivo
    const o = M.escreverObra({ capitulos: 6, semente: 'r1', universo: 'jujutsu', palavras: 1500 }); const nd = o.narrador.diretor;
    expect(nd.porCapitulo).toHaveLength(6); for (const c of nd.porCapitulo) { expect(Object.keys(c.explica).length).toBeGreaterThan(3); for (const x of Object.values(c.explica)) expect(M.OBJETIVOS_DIRETOR.map((y) => y.nome)).toContain(x.serve); expect(c.pede).toHaveLength(8); expect(c.motivo.length).toBeGreaterThan(5); }
    expect(nd.contagem.decisoes).toBe(6); expect(Object.values(nd.porCapitulo.at(-1).explica).reduce((a, x) => a + x.parte, 0)).toBeCloseTo(100, 0);
    // não por sorteio: o peso que o autor dá a uma função vira cota cumprida por conta, sempre igual, com o motivo do corte
    const a = M.escreverObra({ capitulos: 3, semente: 'r2', universo: 'jujutsu', palavras: 1500, funcoes: { descrever: 0.2 } }); const b = M.escreverObra({ capitulos: 3, semente: 'r2', universo: 'jujutsu', palavras: 1500, funcoes: { descrever: 0.2 } });
    expect(a.capitulos.map((c) => c.texto)).toEqual(b.capitulos.map((c) => c.texto)); const ct = a.narrador.diretor.cortes; expect(ct.cortou).toBeGreaterThan(0);
    const fr = ct.manteve / (ct.manteve + ct.cortou); expect(fr).toBeGreaterThan(0.02); expect(fr).toBeLessThan(0.08);
    expect(a.narrador.proporcao.descrever).toBeLessThan(M.escreverObra({ capitulos: 3, semente: 'r2', universo: 'jujutsu', palavras: 1500 }).narrador.proporcao.descrever);
    // com o experimento diretorNasFuncoes, o pedido do diretor contém as funções do fim da lista no capítulo seguinte
    const e = M.escreverObra({ capitulos: 4, semente: 'r1', universo: 'jujutsu', palavras: 1500, experimento: { diretorNasFuncoes: true } }).narrador.diretor; expect(e.experimento).toBe(true); expect(e.cortes.cortou).toBeGreaterThan(0); expect(nd.experimento).toBe(false);
  });

  it('nenhuma ação forçada sem motivo', { timeout: 900000 }, () => {
    // o motivo suficiente: fonte deliberada forte, objetivo ativo, ou o papel na trama
    expect(M.motivoSuficiente({ fonte: { fonte: 'interesse', intensidade: 0.7, gatilho: 'quer subir' } })).toMatchObject({ suficiente: true, motivo: 'interesse (quer subir)' });
    expect(M.motivoSuficiente({ fonte: { fonte: 'interesse', intensidade: 0.2 } })).toMatchObject({ suficiente: false, motivo: 'interesse fraca demais (0.20 < 0.4)' });
    expect(M.motivoSuficiente({ fonte: { fonte: 'impulso', intensidade: 0.9, deliberada: false } }).suficiente).toBe(false);
    expect(M.motivoSuficiente({ objetivo: 'controlar o herdeiro' })).toMatchObject({ suficiente: true, motivo: 'quer controlar o herdeiro' });
    expect(M.motivoSuficiente({ papel: 'antagonista' }).suficiente).toBe(true); expect(M.motivoSuficiente({}).suficiente).toBe(false);
    // na obra: três pedidos do autor — um já motivado, um que precisa ser preparado antes, um que nunca ganha motivo
    const pedidos = [
      { cap: 2, quem: 'X', oque: 'ameaçar o protagonista', categoria: 'violencia', categorias: ['violencia', 'politica'], texto: 'Kiyoshi deixou claro que o próximo aviso não seria com palavras.' },
      { cap: 2, quem: 'B2', oque: 'entregar o mapa ao conselho', categoria: 'engano', texto: 'Megumi entregou o mapa ao conselho sem dizer nada a ninguém.', preparacao: { texto: 'Um recado do conselho chegou: soltariam a irmã de Megumi em troca de um favor.', fonte: 'interesse', gatilho: 'prometeram soltar a irmã', por: 'X' } },
      { cap: 2, quem: 'B2', oque: 'atacar o mestre pelas costas', categoria: 'violencia', categorias: ['violencia'], texto: 'Megumi atacou o mestre pelas costas.' },
    ];
    const o = M.escreverObra({ capitulos: 6, semente: 'r1', universo: 'jujutsu', palavras: 1200, pedidos, maxAdiamentos: 2 }); const ia = o.narrador.intencaoAutoral; const texto = o.capitulos.map((c) => c.texto).join('\n');
    const reg = (oque) => ia.registro.filter((r) => r.oque === oque);
    // motivado: acontece no capítulo pedido, com o motivo
    expect(reg('ameaçar o protagonista')).toEqual([expect.objectContaining({ cap: 2, decisao: 'executar' })]); expect(texto).toContain('o próximo aviso não seria com palavras');
    // sem motivo: preparado antes (a cena dá o motivo) e só depois acontece, com o motivo que a preparação deu
    const mapa = reg('entregar o mapa ao conselho'); expect(mapa.map((r) => r.decisao)).toEqual(['preparar', 'executar']); expect(mapa[1].cap).toBeGreaterThan(mapa[0].cap); expect(mapa[1].motivo).toMatch(/interesse \(prometeram soltar a irmã\)/);
    expect(texto.indexOf('soltariam a irmã de Megumi em troca de um favor')).toBeGreaterThan(-1); expect(texto.indexOf('a irmã de Megumi')).toBeLessThan(texto.indexOf('Megumi entregou o mapa'));
    // nunca motivado e sem preparação: adiado até o prazo e abandonado — não acontece
    expect(reg('atacar o mestre pelas costas').map((r) => r.decisao)).toEqual(['adiar', 'adiar', 'desistir']); expect(texto).not.toContain('Megumi atacou o mestre pelas costas');
    // a contagem de ações forçadas é zero
    expect(ia).toMatchObject({ pedidos: 3, executadas: 2, preparadas: 1, desistidas: 1, forcadas: 0 }); expect(ia.pendentes).toEqual([]);
    // a mentira que a trama pede passa pelo mesmo crivo: só mente quem tem motivo, e o motivo fica registrado
    const m = M.escreverObra({ capitulos: 10, semente: 'm3', palavras: 800 }); expect(m.continuidade.mentiras.length).toBe(1);
    expect(m.narrador.intencaoAutoral.registro).toEqual([expect.objectContaining({ oque: 'mentir ao protagonista', decisao: 'executar', motivo: expect.stringMatching(/./) })]); expect(m.narrador.intencaoAutoral.forcadas).toBe(0);
    // benchmark: em várias obras padrão, nenhuma ação forçada
    for (const s of ['r1', 'r2']) expect(M.escreverObra({ capitulos: 8, semente: s, universo: 'jujutsu', palavras: 1000 }).narrador.intencaoAutoral.forcadas).toBe(0);
  });
});

