// v5.39 · P18-K: dramaturgia — do motivo ao drama.
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

describe('dramaturgia: do motivo ao drama', () => {
  it('conflito nasce de objetivos incompatíveis, com apostas ditas antes', () => {
    const OBJ = [
      { id: 'o1', dono: 'G', descricao: 'proteger a vila', quer: { vila: 'de pé' }, custo: 3 },
      { id: 'o2', dono: 'X', descricao: 'arrasar a vila', quer: { vila: 'em ruínas' } },
      { id: 'o3', dono: 'G', descricao: 'ficar com o selo', recurso: 'selo', exclusivo: true, custo: 2 },
      { id: 'o4', dono: 'A', descricao: 'entregar o selo ao clã', recurso: 'selo' },
      { id: 'o5', dono: 'G', descricao: 'fugir com Shoko', quer: { vila: 'abandonada' }, custo: 2 },
      { id: 'o6', dono: 'A', descricao: 'atravessar o rio', pre: { ponte: 'inteira' } },
      { id: 'o7', dono: 'X', descricao: 'vingar o irmão', oponentes: ['A'] },
      { id: 'o8', dono: 'A', descricao: 'dormir', estado: 'concluido', quer: { vila: 'de pé' } },
    ];
    const C = M.detectarConflitos(OBJ, { mundo: { ponte: 'caída' }, recursos: { G: 5 } });
    const de = (t) => C.filter((c) => c.tipo === t);
    // entre agentes: valores opostos, recurso exclusivo, oposição declarada
    expect(de('entre-agentes').map((c) => c.objetivos.join('+')).sort()).toEqual(['o1+o2', 'o2+o5', 'o3+o4', 'o4+o7', 'o6+o7']); // X × A: o7 contra os dois objetivos ativos de A
    expect(de('entre-agentes').find((c) => c.objetivos.join() === 'o3,o4').motivo).toBe('os dois querem selo, e só um pode ter');
    expect(de('entre-agentes').find((c) => c.objetivos.join() === 'o1,o2').motivo).toBe('vila: um quer "de pé", o outro "em ruínas"');
    expect(de('entre-agentes').some((c) => c.motivo === 'oposição declarada' && c.entre.includes('X') && c.entre.includes('A'))).toBe(true);
    // interno: G quer a vila de pé e abandonada; e os custos dele (3 + 2 + 2) passam do que ele tem (5)
    expect(de('interno').map((c) => c.motivo)).toEqual(['G quer vila = "de pé" e também "abandonada"', 'custam 7 juntos e G só tem 5']);
    // contra o mundo: a ponte caída
    expect(de('contra-o-mundo')).toEqual([{ tipo: 'contra-o-mundo', entre: ['A'], objetivos: ['o6'], motivo: 'precisa de ponte = "inteira", e o mundo tem "caída"' }]);
    // objetivo encerrado não entra em conflito; sem objetivos incompatíveis, não há conflito inventado
    expect(C.some((c) => c.objetivos.includes('o8'))).toBe(false);
    expect(M.detectarConflitos([{ id: 'a', dono: 'G', quer: { x: 1 } }, { id: 'b', dono: 'A', quer: { y: 2 } }])).toEqual([]);
    // apostas ditas antes: a tentativa sem aposta prévia é recusada; a aposta dita depois não vale
    const AP = M.criarApostas();
    expect(AP.tentar('o1', { cap: 3 })).toMatchObject({ ok: false, motivo: 'tentativa sem aposta dita antes' });
    AP.declarar('o1', { perde: 'a casa de Shoko queima se ele falhar', cap: 3, passo: 2 });
    expect(AP.tentar('o1', { cap: 3, passo: 1 })).toMatchObject({ ok: false, motivo: 'a aposta só foi dita depois da tentativa' });
    expect(AP.tentar('o1', { cap: 3, passo: 2 }).ok).toBe(false); // no mesmo instante também não: tem de vir antes
    expect(AP.tentar('o1', { cap: 4, desfecho: 'simMas' })).toEqual({ ok: true, aposta: expect.objectContaining({ perde: 'a casa de Shoko queima se ele falhar' }) });
    AP.declarar('o1', { perde: 'a vila inteira', cap: 6 }); expect(AP.tentar('o1', { cap: 7 }).aposta.perde).toBe('a vila inteira'); // a aposta cresce
    expect(AP.log().filter((x) => x.evento === 'tentativa').map((x) => x.aposta)).toEqual(['a casa de Shoko queima se ele falhar', 'a vila inteira']);
    expect(AP.recusas()).toHaveLength(3); expect(() => AP.declarar('o2', { cap: 1 })).toThrow('aposta sem o que se perde');
  });

  it('escalada por tentativa e desfecho', () => {
    // a distribuição dos desfechos segue a fase do arco (contado em 300 arcos de 10 tentativas)
    const conta = {}; for (let k = 0; k < 300; k++) for (const t of M.planejarEscalada({ tentativas: 10, semente: 'a' + k })) { const c = (conta[t.fase] ||= { sim: 0, simMas: 0, nao: 0, naoEPior: 0, n: 0 }); c[t.desfecho]++; c.n++; }
    const bom = (f) => (conta[f].sim + conta[f].simMas) / conta[f].n;
    expect(bom('apresentacao')).toBeGreaterThan(0.6); expect(bom('agravamento')).toBeLessThan(0.45); expect(bom('crise')).toBeLessThan(0.2);
    expect(bom('apresentacao')).toBeGreaterThan(bom('complicacao')); expect(bom('complicacao')).toBeGreaterThan(bom('agravamento'));
    expect(conta.crise.sim).toBe(0); expect(conta.climax.simMas + conta.climax.nao).toBe(0); // no clímax não há meio termo
    // obstáculos e apostas nunca diminuem até a crise e chegam ao máximo nela
    for (let k = 0; k < 50; k++) {
      const E = M.planejarEscalada({ tentativas: 4 + (k % 9), semente: 'b' + k }); const ic = E.findIndex((t) => t.fase === 'crise');
      for (let i = 1; i <= ic; i++) { expect(E[i].obstaculo).toBeGreaterThanOrEqual(E[i - 1].obstaculo); expect(E[i].aposta).toBeGreaterThanOrEqual(E[i - 1].aposta); }
      expect(E[ic].obstaculo).toBe(Math.max(...E.map((t) => t.obstaculo))); expect(E[ic].aposta).toBe(Math.max(...E.map((t) => t.aposta)));
      expect(E.at(-1).fase).toBe('climax');
    }
    expect(M.planejarEscalada({ semente: 'x' })).toEqual(M.planejarEscalada({ semente: 'x' })); // determinístico pela semente
  });

  it('cena e sequela', () => {
    const S = M.criarCenaESequela();
    expect(S.sequela({ reacao: 'raiva', dilema: 'a', decisao: 'b' })).toMatchObject({ ok: false, motivo: 'sequela sem cena antes' });
    expect(S.cena({ objetivo: 'roubar o selo', conflito: 'o guarda acorda', desfecho: 'naoEPior' }).ok).toBe(true);
    expect(S.cena({ objetivo: 'fugir', conflito: 'x', desfecho: 'sim' })).toMatchObject({ ok: false, motivo: 'cena depois de cena: falta a sequela' });
    expect(S.sequela({ reacao: 'vergonha', dilema: 'contar a Shoko ou esconder' })).toMatchObject({ ok: false });
    expect(S.sequela({ reacao: 'vergonha', dilema: 'contar a Shoko ou esconder', decisao: 'pedir ajuda a Shoko' }).sequela.reageA).toBe('naoEPior');
    expect(S.proximoObjetivo()).toBe('pedir ajuda a Shoko');
    // a decisão vira o objetivo da cena seguinte; trocar sem motivo é recusado, com motivo dito é aceito
    expect(S.cena({ objetivo: 'treinar sozinho', conflito: 'x', desfecho: 'sim' })).toMatchObject({ ok: false, motivo: 'o objetivo da cena devia ser a decisão anterior: "pedir ajuda a Shoko"' });
    expect(S.cena({ objetivo: 'pedir ajuda a Shoko', conflito: 'ela ainda está ferida', desfecho: 'simMas' }).ok).toBe(true);
    S.sequela({ reacao: 'alívio', dilema: 'esperar ou ir já', decisao: 'ir à ilha à noite' });
    expect(S.cena({ objetivo: 'esconder o barco', conflito: 'a maré vira', desfecho: 'sim', trocaPorque: 'a guarda costeira apareceu' }).ok).toBe(true);
    expect(S.sequencia().map((x) => x.tipo)).toEqual(['cena', 'sequela', 'cena', 'sequela', 'cena']); expect(S.recusas()).toHaveLength(4);
  });

  it('arco interno para qualquer universo', () => {
    // elencos fora do piloto: Ilhas de Sal (e qualquer pacote com traços ou metas) — todos com meta ganham arco
    for (const u of Object.keys(M.PACOTES)) for (const p of M.PACOTES[u].personagens || []) {
      if (!(p.metas || []).length && !(p.tracos || []).length) continue; const a = M.arcoInterno(p);
      expect(a.quer && a.crencaFalsa && a.verdade && a.precisa).toBeTruthy(); expect(a.crencaFalsa).not.toBe(a.verdade);
    }
    const tome = M.PACOTES['ilhas-de-sal'].personagens.find((p) => p.nome === 'Tomé'); const a = M.arcoInterno(tome);
    expect(a).toMatchObject({ quer: 'ficar mais forte', crencaFalsa: 'se eu não levar nada a sério, nada me fere', verdade: 'levar a sério quem importa é o que protege', origem: 'traço: debochado' });
    // traço desconhecido: regra geral pela meta
    expect(M.arcoInterno({ nome: 'Iara', tracos: ['sonhadora'], metas: ['achar a mãe'] })).toMatchObject({ crencaFalsa: 'só vou estar bem quando conseguir achar a mãe', origem: 'regra geral (pela meta)' });
    expect(M.arcoInterno({ nome: 'ninguém' })).toBeNull();
    // a crise testa a crença: uma saída a confirma, a outra a abandona
    const c = M.criseDoArco(a); expect(c.testa).toBe(a.crencaFalsa);
    expect(c.opcoes.map((o) => [o.escolha, o.crenca])).toEqual([['quer', 'confirmada'], ['precisa', 'abandonada']]); expect(c.dilema).toContain('Tomé pode ficar mais forte');
  });

  it('oposição com agência', () => {
    const O = M.criarOposicao([
      { id: 'X', objetivo: 'abrir o selo do templo', plano: [{ passo: 'roubar a chave', obtem: 'chave' }, { passo: 'reunir o culto', precisa: ['culto'] }, { passo: 'abrir o selo', precisa: ['chave', 'culto'] }] },
      { id: 'R', objetivo: 'vencer o torneio', plano: [{ passo: 'treinar', precisa: [] }, { passo: 'subornar o juiz', precisa: ['ouro'] }] },
    ]);
    // fora de cena, os planos andam sozinhos
    O.avancar(1); expect(O.estado('X').feito).toEqual(['roubar a chave']); expect(O.estado('R').feito).toEqual(['treinar']);
    // o protagonista dispersa o culto: X replaneja e endurece; o rival não é afetado
    const r = O.reagir({ cap: 2, tira: ['culto'], descricao: 'Gojo dispersou o culto' });
    expect(r).toEqual([{ cap: 2, quem: 'X', evento: 'replanejou', por: 'Gojo dispersou o culto', contra: 'recuperar culto', hostilidade: 2 }]);
    expect(O.estado('X').plano).toEqual(['recuperar culto', 'reunir o culto', 'abrir o selo']);
    O.avancar(2); expect(O.registro().filter((e) => e.cap === 2 && e.quem === 'X').map((e) => e.evento)).toEqual(['replanejou', 'barrado']); // a reação custa um capítulo
    // ação que ajuda sem querer: o rival aproveita
    const O2 = M.criarOposicao([{ id: 'X', objetivo: 'x', plano: [{ passo: 'achar o mapa', obtem: 'mapa' }, { passo: 'ir à ilha' }] }]);
    expect(O2.reagir({ cap: 1, da: ['mapa'], descricao: 'Gojo deixou o mapa na taverna' })[0]).toMatchObject({ evento: 'aproveitou', pulou: 'achar o mapa' });
    O2.avancar(2); expect(O2.registro().at(-1)).toMatchObject({ evento: 'objetivo-cumprido', objetivo: 'x' });
    O.avancar(3); O.avancar(4); O.avancar(5); expect(O.registro().some((e) => e.quem === 'X' && e.evento === 'objetivo-cumprido')).toBe(true);
  });

  it('viradas por condição e clímax pela escolha do protagonista', () => {
    const caps = [
      { cap: 1, conflitos: 0, fortuna: 0.4 }, { cap: 2, conflitos: 1, fortuna: 0.3 }, { cap: 3, compromisso: true, fortuna: 0.2 },
      { cap: 4, fortuna: 0.5 }, { cap: 5, revelacao: { muda: true }, fortuna: 0.6 }, { cap: 6, fortuna: -0.4 },
      { cap: 7, descobre: 'o mestre mentiu', fortuna: -0.6 }, { cap: 8, opcoes: [{ custo: 0 }, { custo: 2 }] }, { cap: 9, opcoes: [{ custo: 1 }, { custo: 3 }] },
      { cap: 10, confronto: true, fortuna: 0.7 },
    ];
    const R = M.detectarViradas(caps);
    expect(Object.fromEntries(Object.entries(R.viradas).map(([k, v]) => [k, v.cap]))).toEqual({ incidente: 2, naoRetorno: 3, pontoMedio: 5, reversao: 6, reconhecimento: 7, crise: 9, climax: 10 });
    expect(R.faltando).toEqual([]); expect(R.viradas.crise.motivo).toBe('toda saída custa'); // o cap. 8 tinha uma saída grátis: ainda não é crise
    // por condição, não por posição: deslocar tudo três capítulos desloca as viradas; sem compromisso, nada depois dele acontece
    const desl = M.detectarViradas(caps.map((c) => ({ ...c, cap: c.cap + 3 }))); expect(desl.viradas.climax.cap).toBe(13);
    const semComp = M.detectarViradas(caps.map(({ compromisso, ...c }) => c)); expect(semComp.faltando).toEqual(['naoRetorno', 'pontoMedio', 'reversao', 'reconhecimento', 'crise', 'climax']);
    // clímax: escolha do protagonista e preparação; coincidência só contra ele
    expect(M.resolverClimax({ cap: 10, escolha: { quem: 'protagonista', o: 'abrir mão do selo' }, recursos: [{ nome: 'a técnica reversa', preparadoEm: 4 }], coincidencias: [{ descricao: 'a ponte cai', efeito: -1 }] })).toEqual({ valido: true, problemas: [] });
    expect(M.resolverClimax({ cap: 10, escolha: { quem: 'mentor' }, recursos: [{ nome: 'a espada', preparadoEm: 10 }], coincidencias: [{ descricao: 'um raio atinge o vilão', efeito: 1 }] }).problemas).toEqual([
      'o clímax não foi resolvido por uma escolha do protagonista', 'sem preparação antes do clímax: a espada', 'coincidência a favor do protagonista: um raio atinge o vilão']);
  });

  it('investimento do leitor e surpresa justa', () => {
    const forte = M.investimentoDoLeitor({ desejo: 'proteger Shoko', porque: 'ela foi a única que ficou', podePerder: ['Shoko', 'a escola'], feridas: ['o pai'], competencias: ['Seis Olhos', 'ironia'], competenciasMostradas: ['Seis Olhos'] });
    const fraco = M.investimentoDoLeitor({ desejo: 'vencer', competencias: ['força'] });
    expect(forte).toMatchObject({ desejo: 1, vulnerabilidade: 0.8, competencia: 0.75, faltas: [] }); expect(forte.total).toBeGreaterThan(fraco.total);
    expect(fraco.faltas).toEqual(['desejo sem porquê', 'nada a perder', 'competência só dita, nunca mostrada']);
    // surpresa justa: pistas antes, nenhuma contra; gratuita: nenhuma pista; desonesta: uma pista anterior desmente
    const ev = { chave: 'mestre-traidor', cap: 9 };
    expect(M.surpresaJusta(ev, [{ cap: 2, aponta: 'mestre-traidor' }, { cap: 5, aponta: 'mestre-traidor' }, { cap: 10, aponta: 'mestre-traidor' }])).toEqual({ justa: true, pistas: [2, 5], contra: [], motivo: 'olhando para trás, as pistas apontavam para ela' });
    expect(M.surpresaJusta(ev, [{ cap: 10, aponta: 'mestre-traidor' }])).toMatchObject({ justa: false, motivo: 'nenhuma pista antes: surpresa gratuita' });
    expect(M.surpresaJusta(ev, [{ cap: 3, aponta: 'mestre-traidor' }, { cap: 6, desmente: 'mestre-traidor' }]).justa).toBe(false);
    // previsibilidade: sempre "sim" é totalmente previsível; a escalada sorteada fica bem abaixo
    expect(M.previsibilidade(['sim', 'sim', 'sim', 'sim'])).toBe(1); expect(M.previsibilidade(['sim'])).toBe(0);
    const media = Array.from({ length: 100 }, (_, k) => M.previsibilidade(M.planejarEscalada({ tentativas: 10, semente: 'p' + k }).map((t) => t.desfecho))).reduce((a, b) => a + b, 0) / 100;
    expect(media).toBeLessThan(0.6); expect(media).toBeGreaterThan(0);
  });

  it('subtramas entrelaçadas que convergem', () => {
    const principal = { tema: 'confiança', valencia: 1, climax: 12, usaNoClimax: ['a carta da mãe'] };
    const R = M.entrelacarSubtramas(principal, [
      { id: 'shoko', tema: 'confiança', valencia: 1, inicio: 3, fim: 12 }, // paralelo, termina no clímax
      { id: 'geto', tema: 'confiança', valencia: -1, inicio: 2, fim: 9, entrega: 'a carta da mãe' }, // contraste, entrega o que o clímax usa
      { id: 'torneio', tema: 'glória', valencia: 1, inicio: 4, fim: 12, ponte: 'o torneio é onde Gojo aprende a pedir ajuda' }, // outro tema com ponte
    ]);
    expect(R.ok).toBe(true); expect(R.subtramas.map((x) => [x.relacao, x.converge])).toEqual([['paralelo', 'termina no clímax'], ['contraste', 'entrega a carta da mãe ao clímax'], ['ponte', 'termina no clímax']]);
    const ruim = M.entrelacarSubtramas(principal, [
      { id: 'pesca', tema: 'comida', valencia: 1, inicio: 1, fim: 5 },
      { id: 'rival', tema: 'confiança', valencia: -1, inicio: 6, fim: 14 },
      { id: 'tio', tema: 'confiança', valencia: 1, inicio: 2, fim: 8, entrega: 'um barco' },
    ]);
    expect(ruim.problemas).toEqual(['pesca: não comenta a principal (tema comida, sem ponte)', 'pesca: não converge no clímax', 'rival: termina depois do clímax', 'tio: não converge no clímax']);
  });
});

