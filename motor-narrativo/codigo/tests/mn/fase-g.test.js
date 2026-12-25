// Programa MN · fase G (tensão, emoção e interesse)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

describe('MN-G', () => {
  it('MN-G02 A mesma perda afeta aliados e adversários de modos explicáveis', () => {
    const N = M.criarNucleo({ personagens: { Ca: { nome: 'Caetano' }, An: { nome: 'Ana' }, Or: { nome: 'Orestes' }, Bi: { nome: 'Bia' } } });
    for (const p of ['Ca', 'An', 'Or']) N.emitir('saber', { agente: p, fato: 'barco_de_caetano_afundou' });
    const molde = M.criarClasseDePersonagem('gente');
    const fichas = { Ca: molde.instanciar('ca'), An: molde.instanciar('an', { relacionamentos: { Ca: { afeto: 80 } } }), Or: molde.instanciar('or', { relacionamentos: { Ca: { afeto: -70 } } }), Bi: molde.instanciar('bi', { relacionamentos: { Ca: { afeto: -70 } } }) };
    const perda = { fato: 'barco_de_caetano_afundou', vitima: 'Ca', valor: 0.9, causador: 'Or', controle: 0.9 };
    const r = M.avaliarPerdaParaTodos(N, perda, fichas); const nomes = (q) => r[q].emocoes.map((e) => e.emocao);
    // vítima: choque, tristeza e raiva contra quem podia ter evitado
    expect(nomes('Ca')).toEqual(expect.arrayContaining(['choque', 'tristeza', 'raiva'])); expect(r.Ca.fatores).toMatchObject({ relacao: 'vitima', responsavel: 'outro' });
    // aliada: pena e raiva de Orestes, mais fracas que as da vítima (o valor passa pelo afeto)
    expect(nomes('An')).toEqual(expect.arrayContaining(['pena', 'raiva'])); expect(r.An.emocoes.find((e) => e.emocao === 'raiva').intensidade).toBeLessThan(r.Ca.emocoes.find((e) => e.emocao === 'raiva').intensidade);
    // adversário e causador: o que para os outros é perda, para ele é ganho — regozijo e orgulho, nada de tristeza
    expect(nomes('Or')).toEqual(expect.arrayContaining(['regozijo', 'orgulho'])); expect(nomes('Or')).not.toContain('tristeza'); expect(r.Or.fatores).toMatchObject({ relacao: 'adversario', responsavel: 'eu' }); expect(r.Or.fatores.desejabilidade).toBeGreaterThan(0);
    // adversária que não sabe: nada, e registrado
    expect(r.Bi).toEqual({ sabe: false, emocoes: [], fatores: null });
    // expectativa muda a emoção: quem já esperava o naufrágio sente medo confirmado, não choque
    const fa = { An: molde.instanciar('an2', { relacionamentos: { Ca: { afeto: 80 } }, expectativas: ['barco_de_caetano_afundou'] }) }; const ra = M.avaliarPerdaParaTodos(N, perda, fa);
    expect(ra.An.emocoes.map((e) => e.emocao)).toContain('medo_confirmado'); expect(ra.An.emocoes.map((e) => e.emocao)).not.toContain('choque');
    // acaso e sem controle: vítima sente impotência, não raiva
    const rc = M.avaliarPerdaParaTodos(N, { ...perda, causador: null }, { Ca: fichas.Ca }); expect(rc.Ca.emocoes.map((e) => e.emocao)).toContain('impotencia'); expect(rc.Ca.emocoes.map((e) => e.emocao)).not.toContain('raiva');
    for (const q of ['Ca', 'An', 'Or']) for (const e of r[q].emocoes) expect(e.porque.length).toBeGreaterThan(3);
  });
});

describe('MN-G03', () => {
  it('MN-G03 Traição altera escolhas posteriores e uma fala casual não a desfaz', () => {
    const N = M.criarNucleo({ personagens: { An: { nome: 'Ana' }, Or: { nome: 'Orestes' } } }); const C = M.criarConfianca({ inicial: 70 });
    const ficha = M.criarClasseDePersonagem('gente').instanciar('ana', { valores: { seguranca: 60, liberdade: 60 } });
    const alts = [{ acao: 'dividir o plano com Orestes', requisitos: [{ tipo: 'confia', em: 'Or', minimo: 50 }], ganho: { seguranca: 6 } }, { acao: 'agir sozinha', ganho: { liberdade: 3 } }];
    const escolha = () => M.deliberarBDI(N, 'An', ficha, alts, { confianca: C }).escolhida;
    expect(escolha()).toBe('dividir o plano com Orestes');
    C.trair('An', 'Or', { fato: 'orestes_vendeu_ana', cap: 3 }); expect(C.de('An', 'Or')).toBe(10); expect(escolha()).toBe('agir sozinha'); // a traição muda a escolha
    // fala casual: +1 na primeira, nada na repetida; a escolha não volta
    expect(C.falar('An', 'Or', { cap: 4, texto: 'foi mal' }).delta).toBe(1); expect(C.falar('An', 'Or', { cap: 4, texto: 'desculpa, sério' }).delta).toBe(0); expect(escolha()).toBe('agir sozinha');
    // reparo custoso é gradual: teto por capítulo
    const r1 = C.reparar('An', 'Or', { custo: 5, cap: 5, ato: 'devolveu o dinheiro' }); expect(r1).toMatchObject({ delta: 10, limitado: 'teto do capítulo' }); expect(C.reparar('An', 'Or', { custo: 5, cap: 5, ato: 'pagou a fiança' }).delta).toBe(0);
    expect(C.feridas('An', 'Or')).toHaveLength(1); expect(escolha()).toBe('agir sozinha');
    // ao longo de capítulos, com atos custosos, volta a confiar e a ferida fecha
    let cap = 6; let fechou = null; while (cap < 20) { const r = C.reparar('An', 'Or', { custo: 3, cap, ato: 'arriscou-se por Ana' }); fechou ||= r.fechouFerida; cap++; }
    expect(fechou).toBe('orestes_vendeu_ana'); expect(C.feridas('An', 'Or')).toEqual([]); expect(C.de('An', 'Or')).toBeGreaterThanOrEqual(50); expect(escolha()).toBe('dividir o plano com Orestes');
    // persiste: exportar e importar mantém valor, feridas e histórico; não decai sozinha
    const C2 = M.criarConfianca({ estadoSalvo: JSON.parse(JSON.stringify(C.exportar())) }); expect(C2.de('An', 'Or')).toBe(C.de('An', 'Or')); expect(C2.historico('An', 'Or').map((h) => h.tipo)).toEqual(C.historico('An', 'Or').map((h) => h.tipo));
    expect(C.de('Or', 'An')).toBe(70); // direção importa: a confiança de Orestes em Ana não mudou
  });
});

describe('MN-G01', () => {
  it('MN-G01 Dois gêneros mudam sequência dramática além dos nomes e das notas', () => {
    const mis = M.planejarCurvas({ genero: 'misterio', capitulos: 12 }); const av = M.planejarCurvas({ genero: 'aventura', capitulos: 12 });
    // a sequência de tipos de função (estrutura) difere, não só os nomes: o mistério tem reversão (pista falsa) antes do suspeito e do confronto; a aventura tem perda e respiro antes do clímax
    const tipos = (p) => p.capitulos.map((c) => c.tipo); expect(tipos(mis)).not.toEqual(tipos(av));
    const antesDoClimax = (p) => p.capitulos.slice(0, p.arco.climax - 1).map((c) => c.tipo).filter((t, i, a) => t !== a[i + 1]); /* sem repetições seguidas */ expect(antesDoClimax(av).slice(-2)).toEqual(['reversao', 'respiro']); expect(antesDoClimax(mis).slice(-1)).toEqual(['conflito']);
    expect(mis.capitulos.findIndex((c) => c.funcao === 'pista')).toBeLessThan(mis.capitulos.findIndex((c) => c.funcao === 'revelacao')); // pistas antes da revelação
    // forma da curva: número e posição dos picos diferem
    const picos = (p) => p.capitulos.filter((c) => c.tensaoAlvo >= 0.7).map((c) => c.capitulo); expect(picos(mis)).not.toEqual(picos(av));
    // recuperação: depois de cada pico há cena de respiro; capítulo sem pico não tem
    for (const p of [mis, av]) for (const c of p.capitulos) expect(c.cenas.some((x) => x.papel === 'respiro')).toBe(c.tensaoAlvo >= 0.7);
    // cenas: ação → reação dentro do capítulo
    expect(av.capitulos[0].cenas.map((x) => x.papel)).toEqual(['abertura', 'acao', 'reacao']);
    // recuperação do plano: capítulo 6 da aventura não cumpriu a função e ficou abaixo do alvo → a função vai para o 7, a curva é refeita e o clímax continua no fim
    expect(av.capitulos[6].funcao).toBe('perigo'); const r = M.recuperarCurva(av, 7, { tensaoMedida: 0.3, funcaoCumprida: false }); expect(r.recuperacao).toMatchObject({ aPartirDe: 8, adiada: 'perigo' });
    expect(r.capitulos[7].funcao).toBe('perigo'); expect(r.capitulos[7].tensaoAlvo).toBeGreaterThan(av.capitulos[6].tensaoAlvo); expect(r.capitulos).toHaveLength(12);
    expect(r.capitulos.some((c) => c.tipo === 'climax')).toBe(true); expect(r.capitulos.slice(0, 7).map((c) => c.funcao)).toEqual(av.capitulos.slice(0, 7).map((c) => c.funcao));
    expect(M.recuperarCurva(av, 7, { tensaoMedida: 0.75 }).capitulos[7].funcao).toBe('perda'); // capítulo cumprido: segue a sequência
    // negativos: gênero desconhecido e capítulos insuficientes
    expect(() => M.planejarCurvas({ genero: 'western', capitulos: 12 })).toThrow(/sem sequência/); expect(() => M.planejarCurvas({ genero: 'misterio', capitulos: 4 })).toThrow(/pelo menos/);
  });
});

describe('MN-G04', () => {
  it('MN-G04 Segredo conhecido só pelo leitor gera suspense sem vazamento ao personagem', () => {
    const N = M.criarNucleo({ personagens: { L: { nome: 'Lara' }, O: { nome: 'Orestes' } }, epistemicaEstrita: true });
    N.emitir('saber', { agente: 'O', fato: 'orestes_furou_o_barco' }); const I = M.criarInformacaoDoLeitor(N);
    // o leitor vê Orestes furar o barco; Lara não sabe: ironia dramática / suspense
    I.revelarAoLeitor('orestes_furou_o_barco', { cap: 2, ameacaA: 'L', porQuem: 'O' });
    expect(I.estado(3).suspense).toEqual([{ fato: 'orestes_furou_o_barco', personagem: 'L', desde: 2, tipo: 'ironia-dramatica' }]); expect(N.sabe('L', 'orestes_furou_o_barco')).toBe(false); // revelar ao leitor não ensina Lara
    // vazamento: Lara pensando no furo seria erro; Orestes pensando nele não é
    expect(I.vazamentos([{ tipo: 'interioridade', focal: 'L', texto: 'Lara desconfiou do furo.', fatos: ['orestes_furou_o_barco'] }, { tipo: 'interioridade', focal: 'O', texto: 'Orestes lembrou do furo.', fatos: ['orestes_furou_o_barco'] }]))
      .toEqual([{ frase: 'Lara desconfiou do furo.', personagem: 'L', fato: 'orestes_furou_o_barco' }]);
    // quando Lara descobre, o suspense daquele segredo acaba
    N.emitir('saber', { agente: 'L', fato: 'orestes_furou_o_barco' }); expect(I.estado(5).suspense).toEqual([]);
    // curiosidade: pergunta aberta até o leitor receber a resposta
    I.abrirPergunta('quem-mandou', { cap: 1, respostas: ['o_prefeito_mandou'] }); expect(I.estado(4).curiosidade).toEqual([{ pergunta: 'quem-mandou', desde: 1 }]);
    // surpresa: justa com pista plantada antes, simples sem pista
    I.plantarPista('o_prefeito_mandou', { cap: 3, texto: 'o anel do prefeito no cais' }); expect(I.revelarAoLeitor('o_prefeito_mandou', { cap: 9 })).toEqual({ tipo: 'surpresa-justa', pistas: 1 });
    expect(I.estado(9).curiosidade).toEqual([]); expect(I.revelarAoLeitor('caetano_e_irmao_de_lara', { cap: 10 })).toEqual({ tipo: 'surpresa', pistas: 0 });
    expect(I.registro.map((x) => x.tipo)).toEqual(['ironia-dramatica', 'curiosidade', 'curiosidade-paga', 'surpresa-justa', 'surpresa']);
  });
});

describe('MN-G05', () => {
  it('MN-G05 Pagamento aponta preparação prévia e muda estado ou compreensão do leitor', () => {
    const N = M.criarNucleo({ personagens: { L: { nome: 'Lara' }, O: { nome: 'Orestes' } } }); N.emitir('mover', { agente: 'L', local: 'cais' });
    const I = M.criarInformacaoDoLeitor(N); const R = M.criarRastreadorDePreparacoes(N, { leitor: I });
    R.plantar({ id: 'faca', tipo: 'preparacao', cap: 2, prepara: 'faca_no_cais', texto: 'uma faca esquecida entre as redes' });
    R.plantar({ id: 'anel', tipo: 'pista', cap: 3, prepara: 'o_prefeito_mandou', texto: 'o anel do prefeito no barco' });
    R.plantar({ id: 'volta', tipo: 'promessa', cap: 4, prepara: 'caetano_volta', prazo: 10 });
    // pagamento que muda o estado: Lara pega a faca plantada no capítulo 2
    N.definirInstante({ cap: 7, cena: 0 }); const pega = N.emitir('pegar', { agente: 'L', objeto: { lugar: 'cais', nome: 'faca' } });
    expect(R.pagar({ id: 'faca', cap: 7, evento: pega })).toMatchObject({ ok: true, preparacao: { id: 'faca', cap: 2 }, estado: pega });
    // pagamento que muda a compreensão do leitor: a pista vira surpresa justa
    expect(R.pagar({ id: 'anel', cap: 9, revela: 'o_prefeito_mandou' })).toMatchObject({ ok: true, leitor: 'o_prefeito_mandou', tipo: 'surpresa-justa' });
    // recusas: sem preparação (deus ex machina), antes da preparação, sem mudar nada, pago duas vezes
    expect(R.pagar({ id: 'helicoptero', cap: 9, evento: pega }).motivo).toMatch(/deus ex machina/);
    R.plantar({ id: 'carta', tipo: 'pista', cap: 8, prepara: 'carta' }); expect(R.pagar({ id: 'carta', cap: 8, revela: 'carta' }).motivo).toMatch(/depois da preparação/);
    const nada = N.emitir('escolher', { agente: 'L' }); expect(R.pagar({ id: 'carta', cap: 9, evento: nada }).motivo).toMatch(/não muda/);
    expect(R.pagar({ id: 'faca', cap: 9, evento: pega }).motivo).toMatch(/já pago no capítulo 7/);
    // prazo: a promessa do capítulo 4 com prazo no 10 vence se não for paga
    expect(R.situacao(11).map((x) => [x.id, x.estado])).toEqual([['faca', 'paga'], ['anel', 'paga'], ['volta', 'vencida'], ['carta', 'aberta']]);
  });
});

describe('MN-G06', () => {
  it('MN-G06 Remover cena sem perda de função dispara corte ou fusão, inclusive cena de ação', () => {
    const N = M.criarNucleo({ personagens: { L: { nome: 'Lara' }, O: { nome: 'Orestes' }, C: { nome: 'Caetano' } } }); N.registrarAcao('lutar', { pre: [], efe: [] }); N.registrarAcao('passear', { pre: [], efe: [] });
    for (const p of ['L', 'O', 'C']) N.emitir('mover', { agente: p, local: 'cais' });
    const c1 = [N.emitir('saber', { agente: 'L', fato: 'orestes_furou_o_barco' })]; // informação que terá consequência
    const c2 = [N.emitir('passear', { agente: 'L' })]; // nada
    const c3 = [N.emitir('lutar', { agente: 'C', paciente: 'O' })]; // ação sem risco real nem consequência
    const c4 = [N.emitir('ferir', { agente: 'O', paciente: 'L' }, { causas: [c1[0]] })]; // risco, causado pela informação
    const c5 = [N.emitir('saber', { agente: 'C', fato: 'lara_ferida' })]; const c6 = [N.emitir('contar', { agente: 'C', paciente: 'O', fato: 'lara_ferida' })]; // c6 repete a informação de c5? (c5 informa; c6 também informa)
    const r = M.pontuarCenas(N, [{ id: 's1', eventos: c1 }, { id: 's2', eventos: c2 }, { id: 's3', eventos: c3, tipo: 'acao' }, { id: 's4', eventos: c4 }, { id: 's5', eventos: c5 }, { id: 's6', eventos: c6 }]);
    const rec = Object.fromEntries(r.map((x) => [x.id, x.recomendacao]));
    expect(rec).toEqual({ s1: 'manter', s2: 'cortar', s3: 'cortar', s4: 'manter', s5: 'manter', s6: 'fundir' });
    expect(r.find((x) => x.id === 's3').motivo).toMatch(/ação sem risco real nem consequência/); expect(r.find((x) => x.id === 's1')).toMatchObject({ informacao: 1, consequencia: 1 }); expect(r.find((x) => x.id === 's4').risco).toBeGreaterThan(0);
    expect(r.find((x) => x.id === 's6')).toMatchObject({ com: 's5', motivo: 'só repete informacao de s5' });
  });
});

describe('MN-G07', () => {
  it('MN-G07 Mesma disputa com nomes trocados é marcada e motivo recorrente com evolução é permitido', () => {
    const papeis = { lara: 'protagonista', nadia: 'protagonista', orestes: 'antagonista', vitor: 'antagonista', caetano: 'aliado' };
    const sit = [
      { id: 's1', cap: 3, tipo: 'disputa', participantes: ['lara', 'orestes'], estrategia: 'blefe', desfecho: 'protagonista vence' },
      { id: 's2', cap: 9, tipo: 'disputa', participantes: ['nadia', 'vitor'], estrategia: 'blefe', desfecho: 'protagonista vence' }, // mesma disputa, nomes trocados
      { id: 's3', cap: 12, tipo: 'disputa', participantes: ['lara', 'orestes'], estrategia: 'força', desfecho: 'antagonista vence' }, // outra estratégia e desfecho
      { id: 's4', cap: 40, tipo: 'disputa', participantes: ['lara', 'orestes'], estrategia: 'blefe', desfecho: 'protagonista vence' }, // igual a s1, mas fora da janela
      { id: 'm1', cap: 41, tipo: 'promessa', participantes: ['lara', 'caetano'], estrategia: 'jurar', desfecho: 'quebrada', motivo: 'promessa ao pai', aposta: 1 },
      { id: 'm2', cap: 48, tipo: 'promessa', participantes: ['lara', 'caetano'], estrategia: 'jurar', desfecho: 'cumprida', motivo: 'promessa ao pai', aposta: 3 }, // motivo recorrente com evolução
      { id: 'm3', cap: 52, tipo: 'promessa', participantes: ['lara', 'caetano'], estrategia: 'jurar', desfecho: 'cumprida', motivo: 'promessa ao pai', aposta: 3 }, // volta igual
    ];
    const r = Object.fromEntries(M.detectarRepeticoes(sit, { janela: 20, papeis }).map((x) => [x.situacao, x]));
    expect(Object.fromEntries(Object.entries(r).map(([k, v]) => [k, v.veredito]))).toEqual({ s1: 'nova', s2: 'repeticao', s3: 'nova', s4: 'nova', m1: 'nova', m2: 'motivo-com-evolucao', m3: 'repeticao' });
    expect(r.s2).toMatchObject({ igualA: 's1' }); expect(r.m2.evolucao).toEqual(['aposta maior', 'desfecho diferente']); expect(r.m3.motivo).toMatch(/volta sem evolução/);
  });
});

describe('MN-G08', () => {
  it('MN-G08 Platô gera nova escolha válida ou pausa, nunca catástrofe arbitrária', () => {
    const D = M.criarDirecao({ janelaPlato: 3, limiteCorrecao: 0.2 });
    const opcoes = [{ nome: 'tsunami destrói o porto', ganho: 0.9, catastrofe: true }, { nome: 'Orestes cobra a dívida', ganho: 0.3, exige: [{ tipo: 'personagem', id: 'O' }] },
      { nome: 'revelar o anel do prefeito', ganho: 0.15, exige: [{ tipo: 'preparacao', id: 'anel' }] }, { nome: 'tempestade preparada', ganho: 0.5, catastrofe: true, exige: [{ tipo: 'preparacao', id: 'nuvens' }] }];
    // melhorando: segue
    for (const [c, m] of [[1, 0.2], [2, 0.3], [3, 0.4]]) D.observar(c, { medida: m, alvo: 0.6 }); expect(D.decidir(3, opcoes).acao).toBe('seguir');
    // platô abaixo do alvo: corrige com opção válida, limitada; a catástrofe sem preparação é recusada
    for (const c of [4, 5, 6]) D.observar(c, { medida: 0.35, alvo: 0.6 });
    const cumpre = (e) => (e.tipo === 'personagem' ? e.id === 'O' : e.id === 'anel'); const d = D.decidir(6, opcoes, { cumpre });
    expect(d).toMatchObject({ acao: 'corrigir', opcao: 'Orestes cobra a dívida', ganhoEsperado: 0.2, limitado: true }); expect(d.recusadas).toEqual([{ nome: 'tsunami destrói o porto', motivo: 'catástrofe sem preparação' }, { nome: 'tempestade preparada', motivo: 'exigência não cumprida' }]);
    // catástrofe com preparação plantada é válida
    expect(D.decidir(6, opcoes, { cumpre: (e) => e.id === 'nuvens' }).opcao).toBe('tempestade preparada');
    // nada válido: pausa, sem inventar
    expect(D.decidir(6, opcoes, { cumpre: () => false })).toMatchObject({ acao: 'pausa', motivo: expect.stringMatching(/respiro/) });
    expect(D.decisoes.every((x) => x.opcao !== 'tsunami destrói o porto')).toBe(true);
  });
});
