// Programa MN · fase H (linguagem escrita e montagem)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
import { contarIndependente } from '../../tools/mn/contador-independente.mjs';
import { pacoteMaresDeVidro } from '../../tools/mn/fixtures.mjs';

describe('MN-H', () => {
  it('MN-H11 Hifens, numerais, cabeçalhos e diálogos têm regra escrita; dois contadores independentes dão o mesmo número em 50 capítulos', () => {
    // a regra escrita, caso a caso, nos dois contadores
    const casos = [['Título\n\nO guarda-chuva ficou.', 'Título', 3], ['Cap\n— Vem — disse ela.', 'Cap', 3], ['X\n—Vem!', 'X', 1], ['T\n3,5 litros e 1.000 moedas às 12h30 de 2026.', 'T', 9], ['T\n" … "', 'T', 0], ['T\nd\'água fá-lo', 'T', 2], ['T\nfim.\u00a0Outra', 'T', 2]];
    for (const [t, ti, n] of casos) { expect(M.contarPalavrasCorpo(t, ti), t).toBe(n); expect(contarIndependente(t, ti), t).toBe(n); }
    expect(Object.keys(M.REGRA_CONTAGEM)).toEqual(['corpo', 'palavra', 'hifen', 'numeral', 'travessaoSozinho']);
    // 50 capítulos reais: 25 do piloto e 25 de um universo livre
    const caps = [...M.escreverObra({ semente: 'mn-h11', capitulos: 25, palavras: 1000 }).capitulos, ...M.escreverObra({ semente: 'mn-h11', capitulos: 25, palavras: 1000, pacote: pacoteMaresDeVidro(M) }).capitulos];
    expect(caps).toHaveLength(50);
    for (const c of caps) { const a = M.contarPalavrasCorpo(c.texto, c.titulo); expect(a, `cap ${c.numero}`).toBe(contarIndependente(c.texto, c.titulo)); expect(a).toBeGreaterThan(100); }
  }, 240000);
});

describe('MN-H01', () => {
  it('MN-H01 Negação, tentativa e sucesso produzem três leituras distintas', () => {
    const N = M.criarNucleo({ personagens: { A: { nome: 'Ana' } } }); N.emitir('mover', { agente: 'A', local: 'sala' }); N.definirInstante({ cap: 2, cena: 1 });
    const id = N.emitir('pegar', { agente: 'A', objeto: { lugar: 'sala', nome: 'chave' } }); const ev = N.eventoPorId(id);
    const leituras = ['sucesso', 'tentativa', 'negado'].map((r) => M.compilarEvento(N, ev, { resultado: r }));
    const frases = leituras.map((x) => M.lerProposicao(x.principal)); expect(new Set(frases).size).toBe(3);
    expect(frases).toEqual(['Ana pegou chave.', 'Ana tentou pegar chave.', 'Ana não pegou chave.']);
    expect(leituras.map((x) => [x.principal.polaridade, x.principal.modalidade])).toEqual([[true, 'realizado'], [true, 'tentado'], [false, 'negado']]);
    // só o sucesso vira fato no mundo; tentativa, fracasso e negação não
    expect(leituras[0].efeitos).toHaveLength(1); expect(leituras[0].efeitos[0]).toMatchObject({ sujeito: 'chave', predicado: 'dono', valor: 'Ana', modalidade: 'realizado', fonte: id });
    expect(M.validarDominio('Fato', leituras[0].efeitos[0]).ok ?? M.validarDominio('Fato', leituras[0].efeitos[0]).length === 0).toBeTruthy();
    expect(leituras[1].efeitos).toEqual([]); expect(leituras[2].efeitos).toEqual([]); const fr = M.compilarEvento(N, ev, { resultado: 'falha' }); expect(fr.efeitos).toEqual([]); expect(M.lerProposicao(fr.principal)).toBe('Ana tentou pegar chave, sem conseguir.');
    // tempo relativo à narração: narrado de antes (prolepse) vira futuro; narrado de depois, passado
    const fut = M.compilarEvento(N, ev, { narracao: { cap: 1, cena: 0 } }); expect(fut.principal.tempo.relacao).toBe('posterior'); expect(M.lerProposicao(fut.principal)).toBe('Ana vai pegar chave.');
    expect(M.compilarEvento(N, ev, { narracao: { cap: 5, cena: 0 } }).principal.tempo.relacao).toBe('anterior');
    // foco no objeto troca a ordem (voz passiva) sem trocar o fato
    const pas = M.compilarEvento(N, ev, { foco: 'paciente', generos: { chave: 'f' } }); expect(M.lerProposicao(pas.principal)).toBe('Chave foi pega por Ana.'); expect(M.lerProposicao(M.compilarEvento(N, ev, { foco: 'paciente' }).principal)).toBe('Chave foi pego por Ana.'); /* sem gênero informado, masculino (limitação registrada) */ expect(pas.efeitos).toEqual(leituras[0].efeitos);
    expect(() => M.compilarEvento(N, ev, { resultado: 'talvez' })).toThrow(/resultado/);
  });
});

describe('MN-H02', () => {
  it('MN-H02 Toda afirmação material aponta ID e não cria objeto por acidente', () => {
    const N = M.criarNucleo({ personagens: { A: { nome: 'Ana' }, B: { nome: 'Beto' }, C: { nome: 'Caio' } }, epistemicaEstrita: true });
    N.emitir('mover', { agente: 'A', local: 'cais' }); N.emitir('mover', { agente: 'B', local: 'cais' });
    const pega = N.emitir('pegar', { agente: 'A', objeto: { lugar: 'cais', nome: 'chave' }, fato: 'ana_pegou_chave' }); expect(pega).toMatch(/^ev_/); const fala = N.emitir('contar', { agente: 'A', paciente: 'B', fato: 'ana_pegou_chave' }); expect(fala).toMatch(/^ev_/);
    const vocab = ['chave', 'faca', 'lanterna'];
    const boas = [{ tipo: 'fato', texto: 'Ana pegou a chave.', eventos: [pega] }, { tipo: 'fala', texto: '— Peguei a chave — disse Ana a Beto.', eventos: [fala], sobre: [pega], locutor: 'A' },
      { tipo: 'interioridade', texto: 'Beto pensou na chave.', focal: 'B', crenca: 'ana_pegou_chave', eventos: [fala], sobre: [pega] }, { tipo: 'descricao', texto: 'O cais estava vazio, só Ana e Beto.', }];
    const r = M.verificarVinculos(N, boas, { presentes: ['A', 'B'], lugar: 'cais', vocabularioDeObjetos: vocab }); expect(r.erros.map((e) => e.mensagem)).toEqual([]); expect(r.vinculos[0]).toMatchObject({ tipo: 'fato', ids: [pega] });
    expect(r.vinculos.every((v) => v.entidades.length > 0)).toBe(true);
    const cod = (fs, o = {}) => M.verificarVinculos(N, fs, { presentes: ['A', 'B'], lugar: 'cais', vocabularioDeObjetos: vocab, ...o }).erros.map((e) => e.codigo);
    expect(cod([{ tipo: 'fato', texto: 'Ana pegou a chave.' }])).toEqual(['SEM_FONTE', 'FORA_DO_ALCANCE', 'FORA_DO_ALCANCE']); // afirmação material sem ID: nem Ana nem a chave ficam autorizadas
    expect(cod([{ tipo: 'fato', texto: 'Ana pegou a chave.', eventos: ['ev_999999'] }])).toContain('ID_INEXISTENTE');
    expect(cod([{ tipo: 'fato', texto: 'Ana pegou a chave e a faca.', eventos: [pega] }])).toEqual(['OBJETO_ACIDENTAL']); // a faca não existe: criaria objeto
    expect(cod([{ tipo: 'fato', texto: 'Ana pegou a chave na frente de Caio.', eventos: [pega] }])).toEqual(['FORA_DO_ALCANCE']); // Caio existe mas não está no evento
    expect(cod([{ tipo: 'descricao', texto: 'Caio olhava o cais.' }])).toEqual(['FORA_DO_ALCANCE']); // Caio não está presente
    expect(cod([{ tipo: 'interioridade', texto: 'Caio pensou na chave.', focal: 'C', crenca: 'ana_pegou_chave', sobre: [pega] }])).toEqual(['CRENCA_ALHEIA']); // Caio não sabe
    expect(cod([{ tipo: 'fala', texto: '— Oi.', eventos: [fala] }])).toEqual(['SEM_LOCUTOR']); expect(cod([{ tipo: 'boato', texto: 'x' }])).toEqual(['TIPO']);
    expect(cod([{ tipo: 'fala', texto: '— Peguei a chave — disse Ana.', eventos: [fala], locutor: 'A' }])).toEqual(['FORA_DO_ALCANCE']); // fala sem dizer de que acontecimento trata não autoriza a chave
  });
});

describe('MN-H05', () => {
  it('MN-H05 Pergunta sobre localização recebe lugar conhecido, recusa ou ignorância motivada', () => {
    const N = M.criarNucleo({ personagens: { L: { nome: 'Lara' }, C: { nome: 'Caetano' }, O: { nome: 'Orestes' }, X: { nome: 'Xavier' } }, epistemicaEstrita: true });
    N.emitir('mover', { agente: 'L', local: 'farol' }); N.emitir('saber', { agente: 'C', fato: 'onde:L:farol' });
    const molde = M.criarClasseDePersonagem('gente'); const P = (de, para, quem) => M.responderOnde(N, { pergunta: 'onde', quemPergunta: de, quemResponde: para, alvo: quem }, { fichas, poder: { O: 9, C: 2 } });
    let fichas = { C: molde.instanciar('c'), L: molde.instanciar('l') };
    // sabe e não há motivo contra: responde o lugar conhecido
    expect(P('X', 'C', 'L')).toMatchObject({ modo: 'resposta', conteudo: 'farol', porque: 'soube antes' });
    // não sabe: ignorância motivada, sem inventar lugar
    expect(P('C', 'X', 'L')).toEqual({ pergunta: 'onde', quemPergunta: 'C', quemResponde: 'X', alvo: 'L', modo: 'ignorancia', conteudo: null, porque: 'nunca soube onde está' });
    // protege a amiga de quem é hostil a ela: recusa; se quem pergunta tem poder sobre ele, evasão
    fichas = { C: molde.instanciar('c2', { relacionamentos: { L: { afeto: 80 }, X: { afeto: -60 } } }), L: molde.instanciar('l2', { relacionamentos: { O: { afeto: -90 } } }) };
    expect(P('O', 'C', 'L')).toMatchObject({ modo: 'evasao', conteudo: null, sabe: 'farol' }); expect(P('O', 'C', 'L').porque).toMatch(/protege L.*arriscado/);
    expect(P('X', 'C', 'L')).toMatchObject({ modo: 'recusa', conteudo: null }); expect(P('X', 'C', 'L').porque).toMatch(/não suporta/);
    // desconfiança também recusa
    fichas = { C: molde.instanciar('c3'), L: molde.instanciar('l3') }; const conf = M.criarConfianca({ inicial: 50 }); conf.trair('C', 'X', { fato: 'x_mentiu', cap: 1 });
    expect(M.responderOnde(N, { pergunta: 'onde', quemPergunta: 'X', quemResponde: 'C', alvo: 'L' }, { fichas, confianca: conf }).modo).toBe('recusa');
    // crença desatualizada: Lara foi para o porto; Caetano responde o que crê (farol) e isso fica marcado, nunca a verdade que ele não tem
    N.emitir('mover', { agente: 'L', local: 'porto' }); const d = P('X', 'C', 'L'); expect(d).toMatchObject({ modo: 'resposta', conteudo: 'farol', crencaDesatualizada: true });
    // quem está no mesmo lugar vê: responde o lugar atual
    N.emitir('mover', { agente: 'X', local: 'porto' }); expect(P('C', 'X', 'L')).toMatchObject({ modo: 'resposta', conteudo: 'porto', porque: 'está vendo o alvo' });
    expect(() => M.responderOnde(N, { pergunta: 'por que', quemPergunta: 'C', quemResponde: 'X', alvo: 'L' })).toThrow(/não suportada/);
  });
});

describe('MN-H04', () => {
  it('MN-H04 Dois candidatos plausíveis fazem reaparecer nome ou descrição inequívoca', () => {
    const pessoas = [{ id: 'L', nome: 'Lara', genero: 'f', papel: 'pescadora' }, { id: 'N', nome: 'Nádia', genero: 'f' }, { id: 'C', nome: 'Caetano', genero: 'm' }, { id: 'C2', nome: 'Caetano', genero: 'm', descricao: 'o velho Caetano do farol' }];
    const R = M.criarReferenciador(pessoas, { lugarDoNarrador: 'cais' });
    expect(R.referir('L')).toMatchObject({ forma: 'Lara', porque: 'primeira menção' }); R.frase(['L']);
    expect(R.referir('L')).toMatchObject({ tipo: 'elipse' }); R.frase(['L']); // mesmo sujeito, sem concorrente
    expect(R.referir('L', { funcao: 'objeto' })).toMatchObject({ forma: 'ela', tipo: 'pronome' }); R.frase(['C', 'L'], 'C');
    // entra Nádia: agora há duas mulheres salientes; "ela" seria ambíguo e o nome reaparece
    R.frase(['N']); const r = R.referir('L'); expect(r).toMatchObject({ forma: 'Lara', tipo: 'nome' }); expect(r.porque).toMatch(/ambíguo com Nádia/);
    // Caetano saiu da janela: volta pelo nome; mencionado como objeto e depois sujeito sem concorrente → pronome; depois elipse
    R.frase(['L']); expect(R.referir('C')).toMatchObject({ tipo: 'nome' }); R.frase(['L', 'C'], 'L'); expect(R.referir('C')).toMatchObject({ forma: 'ele', tipo: 'pronome' }); R.frase(['C']); expect(R.referir('C')).toMatchObject({ tipo: 'elipse' });
    // mudança de foco: Lara estava na janela, mas o sujeito anterior era Caetano → nunca elipse
    expect(R.referir('L').tipo).not.toBe('elipse');
    // homônimo: o outro Caetano entra; os dois passam a ser referidos por descrição ou identificação inequívoca
    R.frase(['C2', 'C'], 'C2'); expect(R.referir('C2')).toMatchObject({ forma: 'o velho Caetano do farol', tipo: 'descricao' }); expect(R.referir('C').tipo).toBe('nome'); expect(R.referir('C').forma).toBe('Caetano (C)');
    // dêixis
    expect(R.lugar('cais')).toMatchObject({ forma: 'aqui', tipo: 'deixis' }); expect(R.lugar('farol').forma).toBe('farol');
    expect(() => R.referir('Z')).toThrow(/desconhecida/);
  });
});

describe('MN-H03', () => {
  it('MN-H03 Bateria cobre sujeitos compostos, talvez com subjuntivo e concordância de gênero', () => {
    const L = { nome: 'Lara', genero: 'f' }; const N = { nome: 'Nádia', genero: 'f' }; const C = { nome: 'Caetano', genero: 'm' }; const f = (o) => M.realizarOracaoPT(o).frase;
    const bateria = [
      [{ sujeito: L, verbo: 'abrir', objeto: 'a porta' }, 'Lara abriu a porta.'],
      [{ sujeito: [L, C], verbo: 'abrir', objeto: 'a porta' }, 'Lara e Caetano abriram a porta.'], // sujeito composto → plural
      [{ sujeito: [L, N, C], verbo: 'chegar', objeto: 'o farol' }, 'Lara, Nádia e Caetano chegaram ao farol.'], // regência + contração a + o
      [{ sujeito: ['eu', L], verbo: 'voltar', tempo: 'presente', objeto: 'a casa' }, 'Eu e Lara voltamos para a casa.'], // eu + ela → nós
      [{ sujeito: L, verbo: 'gostar', tempo: 'presente', objeto: 'o mar' }, 'Lara gosta do mar.'], // de + o
      [{ sujeito: C, verbo: 'pensar', objeto: 'a irmã' }, 'Caetano pensou na irmã.'], // em + a
      [{ sujeito: L, verbo: 'abrir', objeto: 'a porta', talvez: true }, 'Talvez Lara abrisse a porta.'], // talvez + passado → subjuntivo imperfeito
      [{ sujeito: [L, C], verbo: 'partir', tempo: 'presente', talvez: true }, 'Talvez Lara e Caetano partam.'], // talvez + presente → subjuntivo presente, plural
      [{ sujeito: [L, N], verbo: 'ficar', predicativo: 'cansado' }, 'Lara e Nádia ficaram cansadas.'], // feminino plural
      [{ sujeito: [L, C], verbo: 'ficar', predicativo: 'cansado' }, 'Lara e Caetano ficaram cansados.'], // misto → masculino plural
      [{ sujeito: N, verbo: 'estar', tempo: 'imperfeito', predicativo: 'calmo', negacao: true }, 'Nádia não estava calma.'],
      [{ sujeito: [L, C], verbo: 'confiar', tempo: 'presente', objeto: 'o Orestes', negacao: true, talvez: true }, 'Talvez Lara e Caetano não confiem no Orestes.'],
    ];
    for (const [o, esperado] of bateria) expect(f(o), esperado).toBe(esperado);
    expect(M.realizarOracaoPT({ sujeito: [L, C], verbo: 'abrir', objeto: 'a porta', talvez: true })).toMatchObject({ modo: 'subjuntivo', concordancia: { pessoa: 5, plural: true, genero: 'm' } });
    // valência: complemento obrigatório ausente é recusado
    expect(() => f({ sujeito: L, verbo: 'gostar' })).toThrow(/exige complemento com "de"/); expect(() => f({ sujeito: L, verbo: 'ficar' })).toThrow(/predicativo/);
  });
});

describe('MN-H07', () => {
  it('MN-H07 Causa posterior ao efeito narrado permanece anterior no tempo do mundo', () => {
    const N = M.criarNucleo({ personagens: { L: { nome: 'Lara' }, O: { nome: 'Orestes' } } }); N.emitir('mover', { agente: 'L', local: 'cais' }); N.emitir('mover', { agente: 'O', local: 'cais' });
    N.definirInstante({ cap: 1, cena: 0 }); const furo = N.emitir('pegar', { agente: 'O', objeto: { lugar: 'cais', nome: 'broca' } });
    N.definirInstante({ cap: 3, cena: 0 }); const afunda = N.emitir('mudar_estado', { objeto: N.pers('L'), atributo: 'barco', valor: 'afundado' }, { causas: [furo] });
    N.definirInstante({ cap: 3, cena: 1 }); const choro = N.emitir('mover', { agente: 'L', local: 'casa' }, { causas: [afunda] });
    const evs = [furo, afunda, choro].map((id) => N.eventoPorId(id)); const instantes0 = JSON.stringify(evs.map((e) => e.instante));
    // começa no naufrágio e volta ao furo (flashback): o furo é contado depois mas continua antes no mundo
    const r = M.planejarRelato(evs, { ordem: 'in_medias_res', foco: afunda }); expect(r.segmentos.map((s) => s.evento)).toEqual([afunda, furo, choro]);
    const f = r.segmentos[1]; expect(f).toMatchObject({ relacao: 'anterior', retrospectivo: true, tempoVerbal: 'mais-que-perfeito', conectivo: 'porque, antes disso,', explica: [afunda] }); expect(f.instante.cap).toBe(1);
    expect(r.segmentos[2]).toMatchObject({ retrospectivo: false, tempoVerbal: 'perfeito' }); // depois do flashback, volta ao presente da história sem retroceder
    expect(M.conferirRelato(evs, r)).toEqual([]); expect(JSON.stringify(evs.map((e) => e.instante))).toBe(instantes0); expect(N.capAtual()).toBe(3); // o relógio do mundo não voltou
    // cronológica: nada retrospectivo; ordem explícita também funciona e é conferida
    expect(M.planejarRelato(evs).segmentos.every((s) => !s.retrospectivo)).toBe(true); expect(M.planejarRelato(evs).segmentos[1].conectivo).toBe('dias depois,');
    const ex = M.planejarRelato(evs, { ordem: [choro, afunda, furo] }); expect(ex.segmentos.filter((s) => s.retrospectivo).map((s) => s.evento)).toEqual([afunda, furo]);
    // negativos: relato que mexe no instante é pego; ordem com evento repetido ou inexistente é recusada
    const adulterado = { segmentos: r.segmentos.map((s) => (s.evento === furo ? { ...s, instante: { cap: 4, cena: 0 } } : s)) }; expect(M.conferirRelato(evs, adulterado)[0]).toMatch(/instante do relato difere/);
    expect(() => M.planejarRelato(evs, { ordem: [furo, furo, choro] })).toThrow(/cada evento uma vez/); expect(() => M.planejarRelato(evs, { ordem: ['x', furo, choro] })).toThrow(/inexistente/);
  });
});

describe('MN-H06', () => {
  it('MN-H06 Troca de interlocutor altera expressão sem trocar fatos ou expor segredo', () => {
    const base = 'O barco afundou perto do farol, e Orestes estava lá'; const fatos = ['barco_afundou', 'orestes_no_farol'];
    const segredos = { C: [{ fato: 'orestes_no_farol', partilhadoCom: ['L'] }] };
    const fala = (ouvinte, relacao, extra = {}) => M.adaptarFala({ base, fatos, falante: 'C', ouvinte, relacao, segredos, ...extra });
    // com a confidente, a fala muda de registro conforme a relação, e os fatos afirmados são sempre os mesmos
    const intima = fala('L', 'intima', { nomeOuvinte: 'Lara' }); const formal = fala('L', 'formal', { nomeOuvinte: 'Lara', generoOuvinte: 'f' }); const hostil = fala('L', 'hostil');
    expect(new Set([intima.texto, formal.texto, hostil.texto]).size).toBe(3); for (const f of [intima, formal, hostil]) expect(f.fatosAfirmados).toEqual(fatos);
    expect(intima.texto).toMatch(/^Lara, olha só/); expect(formal.texto).toMatch(/^Dona Lara/); expect(hostil.texto).toMatch(/E pronto\.$/);
    // ironia: subtexto marcado, fato literal registrado à parte
    const ir = fala('L', 'intima', { ironia: true }); expect(ir.texto).toMatch(/^Ah, claro, que surpresa/); expect(ir).toMatchObject({ subtexto: expect.stringMatching(/ironia/), literal: base, fatosAfirmados: fatos });
    // para quem não partilha o segredo: evasiva, sem dizer o segredo com outras palavras
    for (const r of ['neutra', 'formal', 'hostil']) { const x = fala('O', r); expect(x.evasiva).toBe(true); expect(x.retidos).toEqual(['orestes_no_farol']); expect(x.texto).not.toMatch(/Orestes|farol/); expect(x.fatosAfirmados).toEqual(['barco_afundou']); }
    // sem segredo em jogo, o mesmo conteúdo passa a quem for, só mudando a expressão
    const so = M.adaptarFala({ base: 'O barco afundou', fatos: ['barco_afundou'], falante: 'C', ouvinte: 'O', relacao: 'formal', segredos }); expect(so).toMatchObject({ evasiva: false, fatosAfirmados: ['barco_afundou'] });
  });
});
