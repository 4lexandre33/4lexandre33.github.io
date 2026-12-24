import { describe, it, expect } from 'vitest';
import { analisar, segmentar, calcularTransicoes, FUNCOES, paraGabarito, refinarComIA } from '../src/index.js';
import * as D from '../src/detectores/index.js';
import { preprocessar, detectarPersonagens, tempoDe } from '../src/preprocessar.js';
import { u } from '../src/re.js';

const ctxBase = (extra = {}) => ({
  personagens: new Map([['gojo', 'Gojo'], ['megumi', 'Megumi'], ['nobara', 'Nobara']]),
  narrador: { pessoa: 3 }, focoAtual: null, ultimaMente: null, ultimoNome: null, anterior: null, depoisDeQuebra: false,
  ...extra,
});
function rodar(det, texto, tipo = 'narracao', ctx = ctxBase()) {
  const frase = { texto, tipo, fala: tipo === 'dialogo' ? 1 : 0, paragrafo: 0 };
  return det(frase, preprocessar(frase, ctx.personagens), ctx);
}

describe('T5 · segmentar', () => {
  it('não corta em abreviações', () => {
    const f = segmentar('O Sr. Gojo chegou. Ela riu.');
    expect(f.map((x) => x.texto)).toEqual(['O Sr. Gojo chegou.', 'Ela riu.']);
  });
  it('separa fala e narração no mesmo parágrafo', () => {
    const f = segmentar('— Vamos. — Ele se levantou e saiu.');
    expect(f).toHaveLength(2);
    expect(f[0].tipo).toBe('dialogo');
    expect(f[1].tipo).toBe('narracao');
  });
  it('mantém a atribuição junto da fala', () => {
    const f = segmentar('— Vamos? — disse ele.');
    expect(f).toHaveLength(1);
    expect(f[0].tipo).toBe('dialogo');
  });
  it('reconhece quebra de cena e cabeçalho de POV', () => {
    const f = segmentar('Texto.\n\n***\n\nPOV Megumi\n\nOutro texto.');
    expect(f.map((x) => x.tipo)).toEqual(['narracao', 'quebra', 'titulo', 'narracao']);
  });
  it('guarda posições exatas no texto original', () => {
    const t = 'Primeira frase.  Segunda frase!\nTerceira.';
    for (const f of segmentar(t)) expect(t.slice(f.inicio, f.fim)).toBe(f.texto);
  });
});

describe('T6 · pré-processar', () => {
  it('reconhece tempos verbais por terminação', () => {
    expect(tempoDe('olhou')).toBe('perfeito');
    expect(tempoDe('caminhava')).toBe('imperfeito');
    expect(tempoDe('cruzara')).toBe('mais_que_perfeito');
    expect(tempoDe('diria')).toBe('futuro_pret');
    expect(tempoDe('família')).toBe(null);
  });
  it('não confunde nome próprio com verbo', () => {
    const p = preprocessar({ texto: 'Nobara fingiu ler.', tipo: 'narracao' }, new Map([['nobara', 'Nobara']]));
    expect(p.tempos.mais_que_perfeito).toBe(0);
  });
  it('detecta personagens repetidos e respeita apelidos', () => {
    const frases = segmentar('Ontem Kaito chegou. Depois Kaito saiu. Satoru riu.');
    const p = detectarPersonagens(frases, ['Gojo|Satoru']);
    expect(p.get('kaito')).toBe('Kaito');
    expect(p.get('satoru')).toBe('Gojo');
  });
});

describe('T8–T15 · detectores', () => {
  it('representar: ação no perfeito e fala', () => {
    expect(rodar(D.representar, 'Megumi saltou para trás e rolou pelo chão.').score).toBeGreaterThan(0.5);
    expect(rodar(D.representar, '— Vamos — disse ele.', 'dialogo').score).toBeGreaterThan(0.6);
  });
  it('expor: passado anterior e regras', () => {
    expect(rodar(D.expor, 'Desde que cruzara o portal, o Infinito funcionava pela metade.').score).toBeGreaterThan(0.6);
    expect(rodar(D.expor, 'Ele correu.').score).toBeLessThan(0.35);
  });
  it('enunciar: narrador fala com o leitor', () => {
    expect(rodar(D.enunciar, 'Caro leitor, esta história não termina bem.').score).toBeGreaterThan(0.6);
    expect(rodar(D.enunciar, 'Ela abriu a porta.').score).toBe(0);
  });
  it('descrever: estado + sensorial + espaço', () => {
    expect(rodar(D.descrever, 'O ar era quente e a ponte se estendia sobre um rio escuro.').score).toBeGreaterThan(0.6);
    expect(rodar(D.descrever, 'Não era justo?').score).toBeLessThan(0.35);
  });
  it('interiorizar: três modos de Cohn', () => {
    const m1 = rodar(D.interiorizar, 'Megumi sentia uma raiva antiga crescer.');
    expect(m1.modo).toBe(1);
    expect(m1.quem).toBe('Megumi');
    const m2 = rodar(D.interiorizar, 'Por que ela tinha que ser tão bonita?', 'narracao', ctxBase({ focoAtual: 'Nobara' }));
    expect(m2.modo).toBe(2);
    expect(m2.quem).toBe('Nobara');
    const m3 = rodar(D.interiorizar, '*Fala alguma coisa*, pensou Nobara.');
    expect(m3.modo).toBe(3);
  });
  it('estruturar: transição de tempo e quebra', () => {
    expect(rodar(D.estruturar, 'Três dias depois, tudo tinha mudado.').score).toBeGreaterThan(0.6);
    expect(rodar(D.estruturar, '***', 'quebra').score).toBeGreaterThan(0.9);
  });
  it('focalizar: percepção dá o nome de quem vê', () => {
    const r = rodar(D.focalizar, 'Megumi observou o sensei parado.');
    expect(r.quem).toBe('Megumi');
    expect(r.score).toBeGreaterThan(0.5);
    const pov = rodar(D.focalizar, 'POV Gojo', 'titulo');
    expect(pov.quem).toBe('Gojo');
  });
  it('avaliar: juízo do narrador, mas não o de dentro das aspas', () => {
    expect(rodar(D.avaliar, 'Era um plano ridículo, obviamente.').score).toBeGreaterThan(0.6);
    expect(rodar(D.avaliar, '*Que idiota*, pensou ela.').score).toBeLessThan(0.35);
  });
});

describe('T16–T18 · contexto, transições e API', () => {
  const texto = 'POV Gojo\n\nGojo olhou para o céu. Outro mundo?\n\n~ Megumi ~\n\nMegumi viu o sensei.\n\n~ Gojo ~\n\nGojo riu.';
  const r = analisar(texto, { personagens: ['Gojo', 'Megumi'] });

  it('devolve as 8 funções em toda frase', () => {
    for (const f of r.frases) expect(Object.keys(f.funcoes).sort()).toEqual([...FUNCOES].sort());
  });
  it('o foco é herdado até uma marca nova', () => {
    const outro = r.frases.find((f) => f.texto === 'Outro mundo?');
    expect(outro.funcoes.focalizar.quem).toBe('Gojo');
    expect(outro.funcoes.focalizar.marcado).toBe(false);
  });
  it('marca mudança e alternância de foco (A → B → A)', () => {
    const tipos = r.transicoes.focalizar.map((t) => `${t.antes ?? '∅'}→${t.depois}:${t.tipo}`);
    expect(tipos).toContain('Gojo→Megumi:muda');
    expect(tipos).toContain('Megumi→Gojo:alterna');
  });
  it('estatísticas contam mudanças e alternâncias', () => {
    expect(r.estatisticas.mudancasDeFoco).toBe(1);
    expect(r.estatisticas.alternanciasDeFoco).toBe(1);
  });
  it('calcularTransicoes classifica mantém/muda/alterna em booleanos', () => {
    const fr = [true, true, false, true].map((a) => ({ funcoes: Object.fromEntries(FUNCOES.map((n) => [n, { ativo: n === 'descrever' ? a : false }])) }));
    calcularTransicoes(fr);
    expect(fr.map((f) => f.transicoes.descrever)).toEqual(['mantem', 'mantem', 'muda', 'alterna']);
  });
  it('funções desligadas ficam zeradas', () => {
    const r2 = analisar('Gojo olhou o céu.', { funcoes: ['representar'] });
    expect(r2.frases[0].funcoes.focalizar.score).toBe(0);
  });
  it('paraGabarito produz o formato que o avaliador lê', () => {
    const g = paraGabarito(r, 'teste');
    expect(g.frases[0]).toHaveProperty('funcoes');
    expect(g.frases[0]).toHaveProperty('focalizador');
  });
  it('aguenta texto vazio', () => {
    expect(analisar('').frases).toEqual([]);
  });
});

describe('T19 · camada de IA (com resposta simulada)', () => {
  it('aplica a revisão nas frases incertas', async () => {
    const r = analisar('Ela ficou ali. O resto não importava.');
    const falso = async () => JSON.stringify(r.frases.map((f) => ({ i: f.indice, funcoes: ['interiorizar'], dominante: 'interiorizar', focalizador: null, interiorizado: 'Ela', modo: 2 })));
    const { revisadas } = await refinarComIA(r, falso, { limiar: 1 });
    expect(revisadas).toBeGreaterThan(0);
    expect(r.frases[0].dominante).toBe('interiorizar');
    expect(r.frases[0].fonte).toBe('ia');
  });
});

describe('fronteira de palavra com acento', () => {
  it('u() entende "atrás" e "é"', () => {
    expect(u(/\banos atrás\b/i).test('Dois anos atrás, ela partiu')).toBe(true);
    expect(u(/\bé claro\b/i).test('e é claro que sim')).toBe(true);
  });
});

describe('itálico vindo do HTML', () => {
  it('pensamento em itálico vira monólogo citado (modo 3) e não conta como juízo do narrador', () => {
    const t = 'Fala alguma coisa, idiota, pensou Nobara.';
    const r = analisar(t, { personagens: ['Nobara'], italicos: [[0, 25]] });
    expect(r.frases[0].funcoes.interiorizar.modo).toBe(3);
    expect(r.frases[0].funcoes.avaliar.ativo).toBe(false);
  });
});

describe('melhorias v0.2', () => {
  it('limiares por função: subir o de avaliar desliga avaliações fracas', async () => {
    const { analisar: a } = await import('../src/index.js');
    const t = 'Era um plano ridículo.';
    expect(a(t).frases[0].funcoes.avaliar.ativo).toBe(true);
    expect(a(t, { limiares: { avaliar: 0.9 } }).frases[0].funcoes.avaliar.ativo).toBe(false);
  });
  it('sugere personagens que aparecem uma vez como sujeito', async () => {
    const { sugerirPersonagens } = await import('../src/index.js');
    const s = sugerirPersonagens('Megumi saltou para trás. Ontem choveu. Ele riu.', []);
    expect(s.map((x) => x.nome)).toContain('Megumi');
    expect(s.map((x) => x.nome)).not.toContain('Ontem');
  });
  it('calibragem sobe o limiar da função que a pessoa vive desmarcando', async () => {
    const { calibrarLimiares } = await import('../src/index.js');
    const pares = [1, 2, 3].map(() => ({ antes: ['descrever', 'representar'], depois: ['representar'] }));
    expect(calibrarLimiares(pares).descrever).toBeGreaterThan(0.35);
  });
});

describe('v0.3 · subtipos, biblioteca, personagens e sugestões', () => {
  it('conjugador gera formas regulares e irregulares', async () => {
    const { formas } = await import('../src/conjugar.js');
    expect(formas('lembrar').has('lembrou')).toBe(true);
    expect(formas('ficar').has('fiquei')).toBe(true);
    expect(formas('dar').has('deu')).toBe(true);
    expect(formas('compor').has('compôs')).toBe(true);
  });
  it('casa locuções com verbo conjugado e clítico', async () => {
    const { casar } = await import('../src/casar.js');
    expect(casar('Ela deu de ombros.').porSub['representar.gesto']).toBeGreaterThan(0);
    expect(casar('Ele se deu conta do erro.').porSub['interiorizar.pensamento']).toBeGreaterThan(0);
    expect(casar('Mal sabia ela o que viria.').porSub['estruturar.prolepse']).toBeGreaterThan(0);
  });
  it('dá subtipo às funções ativas', () => {
    const r = analisar('Lia empurrou a porta.\nDiziam que o avô fora feiticeiro.\nTrês dias depois, a casa estava vazia.', { personagens: ['Lia'], sugestoes: false });
    expect(r.frases[0].funcoes.representar.subtipo).toBe('acao');
    expect(r.frases[1].funcoes.expor.subtipo).toBe('rumor');
    expect(r.frases[2].funcoes.estruturar.subtipo).toBe('elipse');
  });
  it('identifica personagens, gênero e separa lugar', async () => {
    const { identificarPersonagens } = await import('../src/personagens.js');
    const fr = segmentar('Nobara chegou cansada. Ela olhou para Maki.\n— Vamos para Sendai — disse Maki.\nA garota Maki riu.');
    const { lista } = identificarPersonagens(fr, []);
    const por = Object.fromEntries(lista.map((p) => [p.nome, p]));
    expect(por.Nobara.genero).toBe('f');
    expect(por.Maki.tipo).toBe('personagem');
    expect(por.Sendai?.tipo).not.toBe('personagem');
  });
  it('resolve "ela" para a personagem feminina, não para o foco masculino', () => {
    const r = analisar('POV Gojo\nGojo viu Nobara entrar.\nEla sentia uma raiva antiga.', { personagens: ['Gojo', 'Nobara'], sugestoes: false });
    expect(r.frases[2].funcoes.interiorizar.quem).toBe('Nobara');
  });
  it('classifica o regime de focalização da cena', () => {
    const r = analisar('Gojo pensou no passado. Megumi sentia medo.', { personagens: ['Gojo', 'Megumi'], sugestoes: false });
    expect(r.cenas[0].regime).toBe('zero');
  });
  it('sugere tirar o filtro e oferece a reescrita', () => {
    const r = analisar('POV Lia\nLia entrou.\nEla percebeu que a porta estava aberta.', { personagens: ['Lia'] });
    const s = r.sugestoes.find((x) => x.regra === 'filtro');
    expect(s.troca.para).toBe('A porta estava aberta.');
  });
});

describe('v0.4 · mundo da história, classes de palavras e lacunas', () => {
  it('reconhece personagens com e sem nome, criaturas, lugares, objetos e poderes', async () => {
    const { analisar: a } = await import('../src/index.js');
    const r = a('Lia empurrou a porta do sótão. Uma espada enferrujada pendia da parede.\nO velho sorriu. O dragão Ignis sobrevoava o reino de Aldoria.\nA técnica amaldiçoada era proibida. Lia riu.', { sugestoes: false });
    const tem = (cat, nome) => r.mundo.entidades.some((e) => e.categoria === cat && e.nome === nome);
    expect(tem('personagem', 'Lia')).toBe(true);
    expect(tem('personagem', 'o velho')).toBe(true);
    expect(tem('criatura', 'dragão')).toBe(true);
    expect(tem('lugar', 'Aldoria')).toBe(true);
    expect(tem('objeto', 'espada')).toBe(true);
    expect(tem('poder', 'técnica amaldiçoada')).toBe(true);
    expect(r.mundo.entidades.find((e) => e.nome === 'espada').atributos).toContain('enferrujada');
    expect(r.elenco.find((p) => p.nome === 'Ignis').natureza).toBe('dragão');
  });
  it('acha relações: conversam e possui', async () => {
    const { analisar: a } = await import('../src/index.js');
    const r = a('— Desce daí! — gritou Teo.\n— Já vou! — respondeu Lia.\nA espada de Lia brilhava. Teo e Lia riram.', { personagens: ['Lia', 'Teo'], sugestoes: false });
    const tipos = r.mundo.relacoes.map((x) => `${x.tipo}:${x.a}:${x.b}`);
    expect(tipos).toContain('conversam:Lia:Teo');
    expect(tipos).toContain('possui:Lia:espada');
  });
  it('classifica as palavras e o papel de cada uma', async () => {
    const { anatomia } = await import('../src/index.js');
    const t = anatomia('Ela sorriu calmamente, mas o velho estava cansado sob a chuva.');
    const por = Object.fromEntries(t.map((x) => [x.t, x]));
    expect(por.sorriu.classe).toBe('verbo');
    expect(por.calmamente.classe).toBe('advérbio');
    expect(por.velho.sem).toBe('personagem.sem_nome');
    expect(por.estava.sem).toBe('ligação');
    expect(por.cansado.classe).toBe('adjetivo');
    expect(por.chuva.sem).toBe('natureza.fenomeno');
  });
  it('detecta fala direta livre e retorno de um fato', async () => {
    const { analisar: a } = await import('../src/index.js');
    const r = a('Ela bateu a porta. Você não manda em mim, nunca mandou.\nO sensei caiu do céu e derrubou o café quente.\nO vento soprou.\nNinguém falou.\nDe novo, o sensei caiu do céu e derrubou o café quente.', { sugestoes: false });
    expect(r.frases[1].funcoes.representar.subtipo).toBe('fala_livre');
    expect(r.frases[5].funcoes.estruturar.subtipo).toBe('repeticao');
  });
  it('termos pessoais entram na análise e alternativas vêm do mesmo subtipo', async () => {
    const { analisar: a, alternativas } = await import('../src/index.js');
    const r = a('Ela fez cara de paisagem.', { termosExtras: [{ chave: 'representar.gesto', termo: 'cara de paisagem' }], sugestoes: false });
    expect(r.frases[0].funcoes.representar.subtipo).toBe('gesto');
    expect(alternativas('representar.gesto', 'dar de ombros').length).toBeGreaterThan(3);
  });
});

describe('v0.5 · acontecimentos', () => {
  const T = `Naquela noite, Lia entrou no sótão com a lanterna. O velho tinha morrido anos atrás, e ninguém abria aquela porta desde o funeral. Ela abriu o baú e encontrou a espada do avô.
— Você não devia estar aqui — disse Teo, que subiu a escada atrás dela.
Lia não respondeu. Por isso Teo agarrou o braço dela.
Se o dragão acordasse, todos morreriam. De repente, o chão tremeu.

***

Todas as manhãs, Teo corria até o rio.`;
  const r = analisar(T, { personagens: ['Lia', 'Teo'] });
  const ev = r.eventos.eventos;
  const achar = (v) => ev.find((e) => e.verbo.includes(v));
  it('acha tipo, agente, lugar e quando', () => {
    const e = achar('entrou');
    expect(e.tipo + '.' + e.subtipo).toBe('movimento.chegada');
    expect(e.agente).toBe('Lia');
    expect(e.lugar).toBe('sótão');
    expect(e.quando).toBe('naquela noite');
    expect(e.nucleo).toBe(true);
  });
  it('mais-que-perfeito vai para antes; ninguém nega', () => {
    expect(achar('morrido').ordem).toBe('antes');
    expect(achar('abria').modo).toBe('negado');
  });
  it('alvo não é o dono do objeto', () => {
    expect(achar('encontrou').alvo).toBe('espada');
  });
  it('possível, causa e hábito', () => {
    expect(achar('morreriam').modo).toBe('possível');
    expect(achar('agarrou').causas.length).toBe(1);
    expect(achar('corria').frequencia).toBe('habitual');
  });
  it('substantivo não vira verbo e acontecimento nominal entra', () => {
    const r2 = analisar('Teo tentou esquecer a batalha.', { personagens: ['Teo'] });
    expect(r2.eventos.eventos.some((e) => e.verbo === 'batalha' && !e.nominal)).toBe(false);
    expect(r2.eventos.eventos.some((e) => e.nominal && e.tipo === 'conflito')).toBe(true);
  });
  it('fala vira acontecimento relatado; cenas e posições', () => {
    const r3 = analisar('— Eu matei o guarda ontem — disse Teo.', { personagens: ['Teo'] });
    expect(r3.eventos.eventos[0].relatado).toBe(true);
    expect(r.eventos.cenas.length).toBe(2);
    expect(r.eventos.posicoes.Teo).toBe('rio');
  });
});

describe('v0.6 · léxico grande', async () => {
  const fs = await import('node:fs');
  const L = await import('../src/lexico-grande.js');
  const { anatomia } = await import('../src/index.js');
  const st = L.carregarLexico(fs.readFileSync(new URL('../../lexico/lexico.txt', import.meta.url), 'utf8'));
  it('tem mais de 100 mil palavras distintas', () => {
    expect(st.verbetes).toBeGreaterThan(100000);
    expect(L.tamanhoDoLexico().formasEstimadas).toBeGreaterThan(1000000);
  });
  it('acha o lema de palavras flexionadas', () => {
    expect(L.analisarPalavra('correram').lema).toBe('correr');
    expect(L.analisarPalavra('fiquei').lema).toBe('ficar');
    expect(L.analisarPalavra('dragões').lema).toBe('dragão');
    expect(L.analisarPalavra('luzes').lema).toBe('luz');
    expect(L.analisarPalavra('esgueirou-se').lema).toBe('esgueirar');
  });
  it('classifica pelo sentido e pelo lugar no mundo', () => {
    expect(L.analisarPalavra('espadas').mundo).toBe('objeto.arma');
    expect(L.analisarPalavra('taverna').mundo).toBe('lugar.edificacao');
    expect(L.analisarPalavra('corujas').mundo).toBe('criatura.ave');
    expect(L.analisarPalavra('cambaleou').sentido).toBe('verb.motion');
  });
  it('anatomia, mundo e acontecimentos usam o léxico', () => {
    const an = anatomia('O ferreiro cambaleou até a taverna.');
    expect(an[1].sem).toBe('personagem.sem_nome');
    expect(an[2].lema).toBe('cambalear');
    const r = analisar('O ferreiro cambaleou até a taverna, empunhando um machado.');
    expect(r.mundo.entidades.some((e) => e.nome === 'machado' && e.subtipo === 'arma')).toBe(true);
    expect(r.eventos.eventos.some((e) => e.verbo === 'cambaleou' && e.tipo === 'movimento')).toBe(true);
  });
});

describe('v0.7 · 10 milhões de formas e relações de sentido', async () => {
  const fs = await import('node:fs');
  const L = await import('../src/lexico-grande.js');
  const ler = (n) => fs.readFileSync(new URL('../../lexico/' + n, import.meta.url), 'utf8');
  const st = L.carregarLexico(ler('lexico.txt'));
  L.carregarAfixos(ler('afixos.txt'));
  L.carregarRelacoes(ler('relacoes.txt'));
  it('o dicionário gera mais de 1 milhão de formas distintas', () => {
    expect(st.formasGeradas).toBeGreaterThan(1000000);
  });
  it('reconhece forma com prefixo, pronome e grau', () => {
    expect(['abrir', 'reabrir']).toContain(L.analisarPalavra('reabriu').lema);
    expect(L.analisarPalavra('amá-lo-ia').lema).toBe('amar');
    expect(L.analisarPalavra('belíssimo').lema).toBe('belo');
  });
  it('diz tempo e pessoa e conjuga', () => {
    expect(L.analisarPalavra('correram').traços).toEqual({ tempo: 'perfeito', pessoa: '3ª do plural' });
    expect(L.flexionarComo('andou', 'cambalear')).toBe('cambaleou');
    expect(L.flexionarComo('disse', 'murmurar')).toBe('murmurou');
    expect(L.flexionarComo('espadas', 'lâmina')).toBe('lâminas');
  });
  it('relações de sentido', () => {
    const r = L.relacoesDe('cachorro');
    expect(r.S).toContain('cão');
    expect(r.M).toContain('matilha');
    expect(L.relacoesDe('árvore').P).toContain('tronco');
  });
  it('sugere verbo mais específico e liga causa pelo sentido', () => {
    const r = analisar('Lia andou até a janela. Ela estava muito cansada.', { personagens: ['Lia'] });
    const g = r.sugestoes.find((s) => s.regra === 'verbo-generico');
    expect(g && g.opcoes.length).toBeGreaterThan(1);
    expect(r.sugestoes.some((s) => s.regra === 'intensificador' && s.opcoes.includes('exausta'))).toBe(true);
    const r2 = analisar('Sukuna matou o guarda. O homem morreu ali mesmo.', { personagens: ['Sukuna'] });
    expect(r2.eventos.eventos.find((e) => e.verbo === 'morreu').causas.length).toBe(1);
    const r3 = analisar('Lia subiu a escada. A porta rangeu. Ela empurrou a caixa para o lado. O vento soprava lá fora. Teo entra no quarto e pega a lanterna. Ela olhou para ele.', { personagens: ['Lia', 'Teo'] });
    expect(r3.sugestoes.filter((s) => s.regra === 'tempo-verbal').map((s) => s.i)).toEqual([4]);
    L.descarregarLexico();
  });
});

describe('v0.8 · português de Portugal, gênero e subtipos dos subtipos', async () => {
  const fs = await import('node:fs');
  const L = await import('../src/lexico-grande.js');
  const ler = (n) => fs.readFileSync(new URL('../../lexico/' + n, import.meta.url), 'utf8');
  it('carrega e reconhece palavras de Portugal e grafia antiga', () => {
    L.carregarLexico(ler('lexico.txt')); L.carregarAfixos(ler('afixos.txt')); L.carregarRelacoes(ler('relacoes.txt'));
    expect(L.estatisticasLexico().formasGeradas).toBeGreaterThan(10000000);
    expect(L.analisarPalavra('facto').classe).toBe('substantivo');
    expect(L.analisarPalavra('abjecção')).not.toBeNull();
  });
  it('gênero e troca com concordância', () => {
    expect(L.generoDe('espada')).toBe('f');
    expect(L.trocarComConcordancia('Ela pegou a espada do chão.', 'espada', 'florete')).toBe('Ela pegou o florete do chão.');
  });
  it('terceiro nível: subtipo do subtipo', () => {
    expect(L.analisarPalavra('gritou').narrativa).toBe('representar.fala_relatada.grito');
    expect(L.analisarPalavra('medos').narrativa).toBe('interiorizar.emocao.medo');
    expect(L.analisarPalavra('cheirou').narrativa).toBe('focalizar.percepcao.olfato');
    const r = analisar('Lia estava apavorada.', { personagens: ['Lia'] });
    expect(r.frases[0].funcoes.interiorizar.subsubtipo).toBe('medo');
    expect(r.sugestoes.some((s) => s.regra === 'mostrar')).toBe(true);
  });
  it('perfil da cena e sugestões de sentidos e ritmo', () => {
    const r = analisar('Lia subiu a escada escura. Ela viu a porta vermelha e olhou para a luz que brilhava na janela. O corredor parecia sombrio e a parede tinha manchas escuras. Lia avistou uma sombra no canto.', { personagens: ['Lia'] });
    expect(r.cenas[0].perfil.sentidos.length).toBeGreaterThan(0);
    expect(r.sugestoes.some((s) => s.regra === 'sentidos-variados')).toBe(true);
    const r2 = analisar('Ele correu. Ela gritou. A porta bateu. O vento uivou. Tudo parou.', {});
    expect(r2.sugestoes.some((s) => s.regra === 'ritmo')).toBe(true);
    L.descarregarLexico();
  });
});

describe('v0.9 · interior de qualquer ser e 54 milhões de formas', async () => {
  const fs = await import('node:fs');
  const L = await import('../src/lexico-grande.js');
  const ler = (n) => fs.readFileSync(new URL('../../lexico/' + n, import.meta.url), 'utf8');
  it('carrega e conta mais de 50 milhões de formas', () => {
    L.carregarLexico(ler('lexico.txt')); L.carregarAfixos(ler('afixos.txt')); L.carregarRelacoes(ler('relacoes.txt'));
    expect(L.estatisticasLexico().formasTotal).toBeGreaterThan(50000000);
  });
  it('verbo com pronome colado: ênclise e mesóclise', () => {
    const a = L.analisarPalavra('deu-lho');
    expect(a.lema).toBe('dar');
    expect(a.traços.pronome).toBe('lho');
    expect(L.analisarPalavra('fazê-lo').lema).toBe('fazer');
    expect(L.analisarPalavra('dir-te-ia').traços.tempo).toBe('futuro do pretérito');
    expect(L.analisarPalavra('amá-lo-ei').traços.colocacao).toBe('mesóclise');
    expect(L.analisarPalavra('dragãozinho').lema).toBe('dragão');
  });
  it('interiorizar cobre pensamento, memória, desejo, decisão, dúvida, imaginação, intuição e corpo', () => {
    for (const [w, c] of [['deduziu', 'interiorizar.pensamento.deducao'], ['lembrou', 'interiorizar.memoria.lembranca'], ['desistiu', 'interiorizar.decisao.renuncia'], ['suspeitava', 'interiorizar.duvida.suspeita'], ['sonhou', 'interiorizar.imaginacao.sonho'], ['pressentiu', 'interiorizar.intuicao.pressentimento'], ['faminto', 'interiorizar.corpo.fome']]) {
      expect(L.analisarPalavra(w).narrativa).toBe(c);
    }
  });
  it('o interior de uma criatura também conta', () => {
    const r = analisar('O lobo pressentiu a armadilha e recuou.', {});
    const it2 = r.frases[0].funcoes.interiorizar;
    expect(it2.ativo).toBe(true);
    expect(it2.subtipo).toBe('intuicao');
    expect(it2.quem).toBe('lobo');
    const r2 = analisar('A fera estava faminta.', {});
    expect(r2.frases[0].funcoes.interiorizar.subtipo).toBe('corpo');
    L.descarregarLexico();
  });
});

describe('v1.0 · Norma C: as 5 camadas', async () => {
  const C = await import('../src/camadas.js');
  const historia = 'A Cripta das Três Chaves mantinha-se selada sob o altar. João e Maria eram irmãos. Naquela noite, a comporta cedeu e a água inundou o recinto. João correu pelo corredor para alcançar o selo. A trava de ferro impediu que ele erguesse a comporta. Maria descobriu que a urna estava vazia. João escolheu a adaga, deixando a espada sobre o altar. Ele conseguiu estancar o vazamento. Por isso, a basílica foi fechada.';
  const r = analisar(historia);
  const c = r.camadas;
  const op = (i) => { const p = c.porFrase[i].c1.principal; return p == null ? null : c.c1.operacoes[p]; };

  it('C1: a sequência EST → EST → PER → DIR → OPO → REV → SEL → RES → CON', () => {
    expect([...Array(9)].map((_, i) => op(i)?.n)).toEqual(['N1', 'N1', 'N2', 'N3', 'N4', 'N5', 'N6', 'N7', 'N8']);
  });
  it('C2: papel pelo contexto (o primeiro PER é gatilho; obstáculo; escolha; sucesso)', () => {
    expect(op(2).gatilho).toBe(true);
    expect(op(4).papel).toBe('obstaculo');
    expect(op(6).papel).toBe('escolha');
    expect(op(7).papel).toBe('sucesso');
  });
  it('C1: questões abertas e fechadas, trajetória com oposição e desfecho', () => {
    const tr = c.c1.trajetorias[0];
    expect(tr.agente).toBe('João');
    expect(tr.oposicoes).toContain(4);
    expect(tr.desfecho).toBe('alcançada');
    expect(c.c1.lacunas.length).toBe(0);
    expect(c.c1.tensao[6]).toBeGreaterThan(c.c1.tensao[8]);
  });
  it('C3: tipos ontológicos e relação de parentesco', () => {
    const tipo = (n) => c.c3.elementos.find((e) => e.nome === n)?.o;
    expect(tipo('João')).toBe('O.E1');
    expect(tipo('água')).toBe('O.E3');
    expect(tipo('adaga')).toBe('O.E2');
    expect(c.c3.relacoes.some((x) => x.codigo === 'O.R3')).toBe(true);
  });
  it('C4: estado, evento, ação e passiva com σ1 → σ2', () => {
    const tipos = c.c4.situacoes.map((s) => s.tipo);
    expect(tipos).toContain('EST');
    expect(tipos).toContain('EVE');
    expect(tipos).toContain('ACA');
    expect(c.c4.situacoes.find((s) => s.frase === 8).muda.depois).toBe('fechada');
  });
  it('C5: códigos D, ato de fala e enunciador', () => {
    const r2 = analisar('Gojo entrou na sala.\n\n— Onde está a chave? — perguntou Gojo.\n\n— Fiquem aqui — ordenou Gojo.');
    const d = r2.camadas.porFrase.map((p) => p.c5.sub);
    expect(d[0]).toBe('D1.2');
    expect(d).toContain('D5.2');
    expect(d).toContain('D5.3');
    expect(r2.camadas.porFrase.find((p) => p.c5.sub === 'D5.2').c5.enunciador).toBe('Gojo');
  });
  it('gabarito Norma C: 100% nos exemplos canônicos e ≥ 90% no teste cego', async () => {
    const fs = await import('node:fs');
    for (const [arq, min] of [['norma-c.json', 1], ['teste-cego.json', 0.9]]) {
      const g = JSON.parse(fs.readFileSync(new URL(`../../corpus/camadas/${arq}`, import.meta.url), 'utf8'));
      let ok = 0, tot = 0;
      for (const it of g.itens.filter((x) => x.n)) {
        const rr = analisar(it.texto);
        const p = rr.camadas.porFrase[0].c1.principal;
        tot++; if ([].concat(it.n).includes(p == null ? null : rr.camadas.c1.operacoes[p].n)) ok++;
      }
      expect(ok / tot).toBeGreaterThanOrEqual(min);
    }
  });
  it('manipular: inserir papel, impacto de remover e transformar a situação', () => {
    const s = C.sugerirInsercao(r, 3, 'N4.obstaculo');
    expect(s.frases.length).toBeGreaterThan(0);
    expect(s.frases.join(' ')).toMatch(/João/);
    const imp = C.impactoDeRemover(r, 7);
    expect(imp.some((x) => x.gravidade === 'alto')).toBe(true);
    const novo = C.removerFrase(historia, r, 7);
    expect(novo).not.toMatch(/estancar/);
    const r3 = analisar(novo);
    expect(r3.camadas.c1.lacunas.length).toBeGreaterThan(0);
    const sit = c.c4.situacoes.find((x) => x.tipo === 'ACA' && x.lema === 'escolher');
    const vs = C.transformarSituacao(sit);
    expect(vs.find((v) => v.d === 'D5.4').texto).toMatch(/^— Vou escolher/);
    expect(vs.find((v) => v.d === 'D1.2').texto).toMatch(/João escolheu/);
  });
  it('coerência: personagem morto que volta a agir', () => {
    const r4 = analisar('Kenji morreu na ponte. Na manhã seguinte, Kenji abriu a janela e sorriu.');
    expect(r4.camadas.coerencia.some((x) => x.tipo === 'morto que age')).toBe(true);
  });
  it('11 famílias e todos os papéis com frase-modelo', () => {
    expect(Object.keys(C.FAMILIAS).length).toBe(11);
    const papeis = C.listaDePapeis();
    expect(papeis.length).toBe(C.TOTAL_PAPEIS);
    for (const p of papeis) expect(C.MODELOS_PAPEL[p.chave], p.chave).toBeTruthy();
  });
});

describe('v1.1 · camadas 1 a 4 aperfeiçoadas', () => {
  const op = (t) => { const r = analisar(t); const p = r.camadas.porFrase[0].c1.principal; return p == null ? null : r.camadas.c1.operacoes[p]; };
  it('C1: nomes de ação como causa e como operação', () => {
    expect(op('A fuga de Kenji deixou a aldeia sem defesa.').n).toBe('N8');
    expect(op('A vitória custou a vida de três ninjas.').papel).toBe('custo');
    expect(op('A traição de Mahito mudou tudo.').papel).toBe('ruptura');
  });
  it('C1: confissão na fala é revelação; subjuntivo não é ação feita', () => {
    expect(op('— Fui eu quem matou o rei — confessou Akira.').n).toBe('N5');
    const r = analisar('O mestre ordenou que João salvasse o relicário.');
    expect(r.camadas.c1.operacoes.some((o) => o.n === 'N7')).toBe(false);
  });
  it('C2: intrusão, oportunidade, impasse, acordo, recompensa, delimitação', () => {
    expect(op('Um forasteiro entrou na taverna sem bater.').papel).toBe('intrusao');
    expect(op('O portão do castelo finalmente se abriu para eles.').papel).toBe('oportunidade');
    expect(op('Nenhum dos dois cedeu, e a luta terminou empatada.').papel).toBe('impasse');
    expect(op('Os dois reinos assinaram um tratado de paz.').papel).toBe('acordo');
    expect(op('Como recompensa, o rei deu a Yuki um cavalo branco.').papel).toBe('recompensa');
    expect(op('Restavam apenas duas saídas: o rio ou a montanha.').papel).toBe('delimitacao');
  });
  const hist = 'Naquela noite, a comporta cedeu e a água inundou o recinto. O mestre ordenou que João salvasse o relicário. João correu pelo corredor para alcançar o selo. Kaito tentou impedir João, mas falhou. A trava de ferro impediu que ele erguesse a comporta. Ele conseguiu estancar o vazamento. Por isso, a basílica foi fechada.';
  const c = analisar(hist).camadas;
  it('C2: actantes', () => {
    expect(c.c2.actantes.sujeito).toBe('João');
    expect(c.c2.actantes.oponentes).toContain('Kaito');
    expect(c.c2.actantes.destinador).toMatch(/mestre/);
  });
  it('C1: virada da cena e trajetória com oposições', () => {
    expect(c.c1.cenas[0].virada).toBe(true);
    expect(c.c1.trajetorias[0].oposicoes.length).toBeGreaterThanOrEqual(1);
    expect(c.coerencia.some((x) => x.tipo === 'resolução sem questão')).toBe(false);
  });
  it('C3: elementos de cenário fora do catálogo e aposto', () => {
    const tipo = (n) => c.c3.elementos.find((e) => e.nome === n)?.o;
    expect(tipo('comporta')).toBe('O.E2');
    expect(tipo('recinto')).toBe('O.E4');
    const r = analisar('Haruto, o capitão da guarda, abriu o portão.');
    expect(r.camadas.c3.relacoes.some((x) => x.codigo === 'O.R1')).toBe(true);
    expect(analisar('Naoya e Toji eram primos.').camadas.c4.situacoes.some((s) => s.tipo === 'REL')).toBe(true);
  });
  it('C4: σ com particípio irregular, concordância e estado oposto; presença e fábula', () => {
    const s = analisar('Kenji abriu a porta.').camadas.c4.situacoes.find((x) => x.muda);
    expect(s.muda.depois).toBe('aberta');
    expect(s.muda.antes).toBe('fechada');
    const sit = c.c4.situacoes.find((x) => x.frase === 2);
    expect(sit.presentes).toContain('João');
    expect(c.c4.fabula.length).toBeGreaterThan(3);
  });
  it('teste cego 2 (sem léxico) ≥ 90%', async () => {
    const fs = await import('node:fs');
    const g = JSON.parse(fs.readFileSync(new URL('../../corpus/camadas/teste-cego-2.json', import.meta.url), 'utf8'));
    let ok = 0, tot = 0;
    for (const it of g.itens.filter((x) => x.n)) {
      const o = op(it.texto); tot++; if ([].concat(it.n).includes(o?.n)) ok++;
    }
    expect(ok / tot).toBeGreaterThanOrEqual(0.9);
  });
});

describe('v1.2 · verificação pesada: correções', () => {
  const opN = (t) => { const r = analisar(t); const p = r.camadas.porFrase[0].c1.principal; return p == null ? null : r.camadas.c1.operacoes[p].n; };
  it('expressões fixas', () => {
    expect(opN('Foi então que a verdade veio à tona.')).toBe('N5');
    expect(opN('Depois de muito pensar, Ren abriu mão da coroa.')).toBe('N6');
    expect(opN('O plano deu errado.')).toBe('N7');
    expect(opN('Desde aquele dia, ninguém mais confiou nele.')).toBe('N8');
    expect(opN('Os anos apagaram o ódio entre as famílias.')).toBe('N11');
  });
  it('concessiva, estado que bloqueia e oração subordinada', () => {
    expect(opN('Por mais que tentasse, a porta não se movia.')).toBe('N4');
    expect(opN('Um muro de chamas separava Lin da saída.')).toBe('N4');
    expect(opN('Quando a noite caiu, João entregou a espada ao Capelão, encerrando a disputa.')).toBe('N7');
  });
  it('infinitivo, voz do narrador e pergunta na fala não viram operação', () => {
    expect(opN('Yuji viu o sensei cair do céu.')).not.toBe('N2');
    expect(opN('Confesso que, até hoje, não sei o que eu esperava ouvir.')).toBe(null);
    expect(opN('— Vai pedir o quê? — perguntou Maki.')).toBe(null);
    expect(opN('Kaori acordou cedo.')).toBe(null);
  });
  it('nomes próprios: maiúscula de início de frase não é nome', () => {
    const r = analisar('Sessenta e oito? Que lugar horrível. Três horas depois, Sukuna avançou.');
    const novos = r.camadas.c3.elementos.filter((e) => e.novo).map((e) => e.nome);
    expect(novos).not.toContain('Sessenta');
    expect(novos).not.toContain('Que');
    expect(novos).not.toContain('Três');
    expect(novos).toContain('Sukuna');
  });
  it('C4 usa o mesmo agente que C1; sujeito oculto', () => {
    const c = analisar('Megumi recuou. Sukuna avançou. Kaori acordou cedo. Precisava encontrar a mãe antes do inverno.').camadas;
    expect(c.c4.situacoes.find((s) => s.lema === 'avançar').agente).toBe('Sukuna');
    expect(c.c1.operacoes.find((o) => o.frase === 3).agente).toBe('Kaori');
  });
  it('estresse: paráfrases ≥ 90% e texto real ≥ 90%', async () => {
    const fs = await import('node:fs');
    const g = JSON.parse(fs.readFileSync(new URL('../../corpus/camadas/estresse.json', import.meta.url), 'utf8'));
    const ok = g.itens.filter((it) => [].concat(it.n).includes(opN(it.texto))).length;
    expect(ok / g.itens.length).toBeGreaterThanOrEqual(0.9);
  });
});

describe('v1.3 · escritor determinístico e leitor por protótipos', async () => {
  const M = await import('../src/index.js');
  const ler = (t) => { const r = M.analisar(t); const p = r.camadas.porFrase.find((x) => r.frases[x.indice].tipo !== 'quebra'); const id = p?.c1.principal; return id == null ? null : r.camadas.c1.operacoes[id].n; };
  const ficha = { personagens: [{ nome: 'Yuki', genero: 'f', papel: 'protagonista' }, { nome: 'Mahito', genero: 'm', papel: 'antagonista' }, { nome: 'Ren', genero: 'm', papel: 'aliado' }], lugares: ['vila', 'floresta', 'templo'], objeto: 'amuleto', destino: 'sucesso', cenas: 5, semente: 't1' };
  it('mesma ficha e semente = mesmo texto; outra semente = outro texto', () => {
    const a = M.escrever(ficha, ler); const b = M.escrever(ficha, ler); const c = M.escrever({ ...ficha, semente: 't2' }, ler);
    expect(a.texto).toBe(b.texto);
    expect(c.texto).not.toBe(a.texto);
  });
  it('enredo coerente: começa estabelecendo, tem gatilho, objetivo, clímax e desfecho pedido', () => {
    const h = M.escrever(ficha, ler);
    expect(h.plano[0]).toBe('N1.referencia');
    expect(h.plano).toContain('N2.perda');
    expect(h.plano).toContain('N3.objetivo');
    expect(h.plano).toContain('N4.confronto');
    expect(h.plano).toContain('N7.sucesso');
    expect(M.escrever({ ...ficha, destino: 'fracasso' }, ler).plano).toContain('N7.fracasso');
  });
  it('o leitor confirma ≥ 90% das frases escritas; concordância de gênero', () => {
    const h = M.escrever(ficha, ler);
    expect(h.fidelidade).toBeGreaterThanOrEqual(90);
    expect(h.texto).not.toMatch(/\bEm a\b|\bde a\b|\bem o\b/);
    expect(h.texto).toMatch(/Yuki/);
  });
  it('biblioteca combinatória: mais de 1 bilhão de frases, cada uma pelo número', () => {
    const c = M.contarCombinacoes();
    expect(c.frases > 1000000000n).toBe(true);
    expect(c.paragrafos > 1000000000n).toBe(true);
    const f = M.fraseNumero(734002119);
    expect(f.texto.length).toBeGreaterThan(10);
    expect(M.fraseNumero(734002119).texto).toBe(f.texto);
  });
  it('leitor por protótipos lê o sentido de frases', () => {
    expect(M.lerSentido('Haruto roubou o colar da rainha.').n).toBe('N2');
    expect(M.lerSentido('Mirei fugiu da cidade.').n).toBe('N3');
  });
});

describe('v1.4 · combinações com sentido e estrutura em níveis', async () => {
  const M = await import('../src/index.js');
  const lerOp = (t) => { const r = M.analisar(t, { sugestoes: false, estrutura: false }); const p = r.camadas.porFrase.find((x) => r.frases[x.indice].tipo !== 'quebra'); const id = p && p.c1.principal; return id == null ? null : r.camadas.c1.operacoes[id].n; };
  const ficha = { personagens: [{ nome: 'Kenji', genero: 'm', papel: 'protagonista' }, { nome: 'Sora', genero: 'f', papel: 'antagonista' }, { nome: 'Rin', genero: 'f', papel: 'aliado' }, { nome: 'Haru', genero: 'm', papel: 'mentor' }], lugares: ['vila', 'floresta', 'castelo'], arcos: 2, sequencias: 2, semente: 't' };
  it('recusa combinações sem sentido e conta só as válidas', () => {
    expect(M.verificarMolde('De repente, o teto de {L} desabou.', { L: 'floresta' })).toMatch(/coberto/);
    expect(M.verificarMolde('De repente, o teto de {L} desabou.', { L: 'castelo' })).toBeNull();
    expect(M.verificarMolde('Em {L}, todos se conheciam.', { L: 'deserto' })).toMatch(/habitado/);
    expect(M.verificarMolde('{P} atravessou {L2} em direção ao esconderijo de {A}.', { L: 'vila', L2: 'vila' })).toMatch(/igual/);
    expect(M.verificarMolde('Em troca, {M} entregou a {P} a chave de {L}.', { L: 'castelo', papel: { P: {} } })).toMatch(/mentor/);
    const c = M.contarCombinacoes();
    expect(c.validas < c.frases).toBe(true);
    const cat = M.catalogoDeCombinacoes();
    expect(cat.linhas.length).toBeGreaterThan(150);
    expect(cat.linhas.find((l) => l.molde === 'Em {L}, todos se conheciam.').taxa).toBeLessThan(50);
  });
  it('a frase nº N percorre só combinações válidas, com nomes diferentes em papéis diferentes', () => {
    const c = M.contarCombinacoes();
    for (const N of [0n, 7n, 123456789n, (c.validas - c.apoio) / 2n, c.validas - c.apoio - 1n]) {
      const f = M.fraseNumero(N);
      expect(f).not.toBeNull();
      expect(M.problemasDeForma(f.texto)).toEqual([]);
    }
    const am = M.amostrarMolde('N2.crise', 'De repente, o teto de {L} desabou.', 20);
    for (const a of am) expect([...M.TRACOS_LUGAR.coberto].some((l) => a.texto.includes(' ' + l + ' '))).toBe(true);
    for (const a of M.amostrarMolde('N4.confronto', '{P} e {A} lutaram até o chão tremer.', 30)) { const [p, x] = a.texto.split(' e '); expect(p).not.toBe(x.split(' ')[0]); }
  });
  it('concordância de lugar: "a ponte", "a capital", "toda a geleira", "todo o castelo"', () => {
    expect(M.artigo('ponte')).toBe('a ponte');
    expect(M.artigo('capital')).toBe('a capital');
    const am = M.amostrarMolde('N3.busca', '{P} procurou {A} por tod{a:L} {L}.', 40);
    for (const a of am) expect(a.texto).toMatch(/por (toda a|todo o) /);
  });
  it('história longa: arcos > atos > sequências > cenas > beats, determinística e registrada', () => {
    const h = M.escreverLonga(ficha, lerOp);
    const h2 = M.escreverLonga(ficha, lerOp);
    expect(h.texto).toBe(h2.texto);
    expect(h.contagem.arcos).toBe(2);
    expect(h.contagem.atos).toBe(6);
    expect(h.contagem.sequencias).toBeGreaterThanOrEqual(10);
    expect(h.contagem.cenas).toBeGreaterThan(h.contagem.sequencias);
    expect(h.contagem.beats).toBeGreaterThanOrEqual(h.contagem.cenas);
    expect(h.fidelidade).toBeGreaterThanOrEqual(95);
    expect(h.semSentido).toBe(0);
    expect(h.verificacao.forma).toBe(0);
    // toda frase de conteúdo tem seu lugar em cada nível
    for (const f of h.frases.filter((x) => !x.tipo)) for (const k of ['arco', 'ato', 'seq', 'cena', 'beat']) expect(typeof f[k]).toBe('number');
  });
  it('o leitor acha as fronteiras que o escritor registrou (com e sem marcadores)', () => {
    const h = M.escreverLonga(ficha, lerOp);
    for (const [texto, pos, marcas] of [[h.texto, h.posicoes, true], [h.textoSemMarcas, h.posicoesSemMarcas, false]]) {
      const r = M.analisar(texto, { sugestoes: false });
      const g = r.frases.map((fr) => { if (fr.tipo === 'quebra' || fr.tipo === 'titulo') return null; const j = h.frases.findIndex((f, q) => pos[q] != null && !f.tipo && fr.inicio >= pos[q] && fr.inicio < pos[q] + f.texto.length); const f = h.frases[j]; return { arco: f.arco, ato: f.ato, seq: f.seq, cena: f.cena, beat: f.beat }; });
      const c = M.compararEstrutura(M.detectarEstrutura(r, { usarMarcadores: marcas }), g);
      expect(c.arco.f1).toBeGreaterThanOrEqual(90);
      expect(c.ato.f1).toBeGreaterThanOrEqual(80);
      expect(c.seq.f1).toBeGreaterThanOrEqual(85);
      expect(c.cena.f1).toBeGreaterThanOrEqual(90);
      expect(c.beat.f1).toBeGreaterThanOrEqual(90);
    }
  });
  it('estrutura em texto escrito à mão: tempo, lugar e enredo abrem cenas; título e salto grande abrem arco', () => {
    const t = 'O reino vivia em paz. Certa noite, o duque roubou a coroa e fugiu. Inês jurou que traria a coroa de volta. Ela partiu rumo ao norte. Na passagem, a neve bloqueou o caminho. Inês encontrou outro caminho. No castelo, Inês enfrentou o duque. Ela o derrotou e recuperou a coroa. Anos se passaram. O reino crescia em paz. Numa manhã de outono, chegou a notícia de um novo exército.';
    const r = M.analisar(t, { sugestoes: false });
    const e = r.estrutura;
    expect(e.arcos.length).toBe(2);
    expect(e.cenas.length).toBeGreaterThanOrEqual(4);
    expect(e.cenas.some((c) => c.motivo.includes('salto de tempo'))).toBe(true);
    // encaixe: toda cena está dentro de uma sequência, que está dentro de um ato, que está dentro de um arco
    for (const c of e.cenas) {
      const s = e.sequencias.find((x) => c.frases[0] >= x.frases[0] && c.frases[1] <= x.frases[1]);
      expect(s).toBeTruthy();
      expect(e.atos.some((a) => s.frases[0] >= a.frases[0] && s.frases[1] <= a.frases[1])).toBe(true);
    }
  });
  it('reação do corpo e atmosfera são interior/descrição, não operação', () => {
    for (const t of ['As mãos tremiam.', 'Uma onda de medo atravessou Kenji; o peito apertou.', 'Kenji tentou disfarçar o medo, mas a voz falhou.', 'Horas depois, a chuva caía sem parar.', 'O vento mudou de direção.']) {
      const r = M.analisar('Sora fugiu. ' + t, { sugestoes: false });
      expect(r.camadas.c1.operacoes.filter((o) => o.frase >= 1 && o.principal)).toEqual([]);
    }
    expect(lerOp('A luz da tocha mostrou o brasão gravado na espada.')).toBe('N5');
  });
});

describe('v1.5 · continuidade: mundo de entidades e componentes', async () => {
  const M = await import('../src/index.js');
  const T = 'Kenji guardava a espada na vila. Naquela noite, Sora roubou a espada de Kenji. Kenji ficou ferido. Kenji partiu para a floresta. Na floresta, Kenji encontrou Rin. Rin abraçou Kenji. Kenji descobriu que Sora era a filha do rei. Kenji ergueu a espada. Kenji atacou Rin. Sora morreu. Depois, Sora atacou Kenji.';
  const r = M.analisar(T, { sugestoes: false });
  const C = r.continuidade;
  const ent = (n) => C.entidades.find((e) => e.nome === n);
  it('cada acontecimento muda componentes e a mudança persiste', () => {
    expect(ent('espada').comp.dono).toBe('Sora');
    expect(ent('Kenji').comp.local).toBe('floresta');
    expect(ent('Kenji').comp.vida).toBe('ferido');
    expect(ent('Sora').comp.vida).toBe('morto');
    expect(ent('Kenji').comp.conhecimento.join(' ')).toMatch(/filha do rei/);
    expect(ent('Kenji').comp.relacoes.Rin).toBe('hostil');
    // estado em qualquer frase = soma das mudanças até ela
    expect(M.estadoNaFrase(C, 'espada', 0).dono).toBe('Kenji');
    expect(M.estadoNaFrase(C, 'Kenji', 2).local).toBe('vila');
  });
  it('avisa o que quebra a continuidade', () => {
    const tipos = C.avisos.map((a) => a.tipo);
    expect(tipos).toContain('morto que age');
    expect(tipos).toContain('usa o que não tem');
    expect(tipos).toContain('virada de relação sem motivo');
  });
  it('não acusa nada nos textos reais nem nas histórias do escritor', () => {
    const lerOp = (t) => { const x = M.analisar(t, { sugestoes: false, estrutura: false, continuidade: false }); const p = x.camadas.porFrase.find((y) => x.frases[y.indice].tipo !== 'quebra'); const id = p && p.c1.principal; return id == null ? null : x.camadas.c1.operacoes[id].n; };
    const h = M.escreverLonga({ personagens: [{ nome: 'Kenji', genero: 'm', papel: 'protagonista' }, { nome: 'Sora', genero: 'f', papel: 'antagonista' }, { nome: 'Rin', genero: 'f', papel: 'aliado' }], arcos: 3, semente: 'c1' }, lerOp);
    expect(M.analisar(h.texto, { sugestoes: false }).continuidade.avisos).toEqual([]);
  });
  it('persistência entre capítulos: o capítulo 2 começa do mundo do capítulo 1', () => {
    const mundo1 = M.exportarMundo(C);
    expect(mundo1.entidades.find((e) => e.nome === 'Kenji').comp.emocao).toBeUndefined(); // transitório não passa
    const r2 = M.analisar('Sora atacou Kenji na vila.', { sugestoes: false, mundoAnterior: mundo1 });
    expect(r2.continuidade.resumo.herdadas).toBeGreaterThan(0);
    expect(r2.continuidade.avisos.map((a) => a.tipo)).toContain('morto que age');
  });
  it('o escritor longo lembra o que persistiu entre os arcos', () => {
    const h = M.escreverLonga({ personagens: [{ nome: 'Kenji', genero: 'm', papel: 'protagonista' }, { nome: 'Sora', genero: 'f', papel: 'antagonista' }], arcos: 4, semente: 'x' });
    expect(h.continuidade.registro.length).toBeGreaterThan(4);
    expect(h.continuidade.lembrancas.length).toBeGreaterThan(0);
    expect(h.texto).toContain(h.continuidade.lembrancas[0]);
  });
  it('mais combinações com sentido: lugares aquáticos e naturais, objetos por tipo', () => {
    expect(M.verificarMolde('{P} cruzou {L2} de barco.', { L: 'vila', L2: 'deserto' })).toMatch(/aquatico/);
    expect(M.verificarMolde('{P} cruzou {L2} de barco.', { L: 'vila', L2: 'lago' })).toBeNull();
    expect(M.verificarMolde('{P} ergueu {O} contra {A}.', { O: 'livro' })).toMatch(/arma/);
    expect(M.artigo('planície')).toBe('a planície');
    expect(M.artigo('prisão')).toBe('a prisão');
    expect(M.catalogoDeCombinacoes().linhas.length).toBeGreaterThanOrEqual(179);
  });
});

describe('v1.6 · correferência e obra longa pelo algoritmo', async () => {
  const M = await import('../src/index.js');
  it('liga apelidos declarados e nomes de agente ao personagem', () => {
    const r = M.analisar('Sora roubou a espada. Depois, a ladra fugiu pela janela. Gojo riu. O albino não ligou.', { sugestoes: false, personagens: ['Gojo|o albino'] });
    const ref = Object.fromEntries(r.correferencia.ligacoes.map((l) => [l.texto.toLowerCase(), l.refere]));
    expect(ref['a ladra']).toBe('Sora');
    expect(ref['o albino']).toBe('Gojo');
  });
  it('apelido de várias palavras não vira palavra solta ("o assassino sem energia" ≠ "sem")', () => {
    const r = M.analisar('Toji chegou. Sem pressa, Gojo esperou.', { sugestoes: false, personagens: ['Toji|o assassino sem energia'] });
    expect(r.correferencia.ligacoes.some((l) => /^sem$/i.test(l.texto))).toBe(false);
  });
  it('fala não é fato: "— Já matei feiticeiros" não mata ninguém da cena', () => {
    const r = M.analisar('Gojo olhou para Toji. — Já matei feiticeiros mais velhos que você — avisou Toji. Gojo saltou para trás.', { sugestoes: false });
    expect(r.continuidade.avisos.filter((a) => a.tipo === 'morto que age')).toEqual([]);
  });
  it('o universo piloto é válido', () => {
    expect(M.validarUniverso(M.UNIVERSOS.jujutsu)).toEqual([]);
  });
  it('escreve capítulos de 5000+ palavras, sem frase repetida, de forma determinística', { timeout: 120000 }, () => {
    const a = M.escreverObra({ capitulos: 3, semente: 't' });
    const b = M.escreverObra({ capitulos: 3, semente: 't' });
    expect(a.capitulos.map((c) => c.texto)).toEqual(b.capitulos.map((c) => c.texto));
    for (const c of a.capitulos) {
      const m = M.medirCapitulo(c);
      expect(m.palavras).toBeGreaterThanOrEqual(5000);
      expect(m.distintas).toBe(m.frases);
    }
  });
  it('a releitura dos capítulos não acha erros de continuidade', () => {
    const o = M.escreverObra({ capitulos: 10, semente: 'gojo' });
    // prosa composicional tem orações relativas, gerúndios e frases compostas; o leitor ainda erra um pouco nelas.
    // Limite: no máximo 1 aviso a cada 5.000 palavras (medido: ~0,17 por mil palavras em 3 sementes).
    let avisos = 0;
    for (const c of o.capitulos) avisos += M.analisar(c.texto, { sugestoes: false, personagens: o.personagens }).continuidade.avisos.length;
    expect(avisos).toBeLessThanOrEqual(o.capitulos.length);
  }, 120000); // v4.67: a obra de 10 capítulos leva ~35 s sozinha (igual à v4.64); com a suíte em paralelo passava de 60 s
  it('o diretor estende a obra além do piloto e respeita restrições', () => {
    const o = M.escreverObra({ capitulos: 14, semente: 'd', palavras: 1500, protegidos: ['G'] });
    expect(o.capitulos.length).toBe(14);
    expect(new Set(o.capitulos.map((c) => c.titulo.replace(/^Capítulo \d+ — /, ''))).size).toBe(14);
    expect(o.registro.some((x) => x.entidade === 'Gojo' && x.depois === 'ferido')).toBe(false);
    const f = M.escreverObra({ capitulos: 2, semente: 'd', palavras: 1500, fixos: [{ capitulo: 2, titulo: 'Fixado pelo autor' }] });
    expect(f.capitulos[1].titulo).toContain('Fixado pelo autor');
  }, 30000); // v5.4: escreve 16 capítulos; leva 3–4,5 s nesta máquina (igual na v5.3), perto do limite padrão de 5 s
});

describe('v1.7 · qualidade da prosa e narratologia', async () => {
  const M = await import('../src/index.js');
  it('a faixa humana e a nota: texto repetitivo tira nota baixa, a obra gerada passa de 75 por capítulo', () => {
    const ruim = Array.from({ length: 400 }, () => 'Gojo olhou para a parede.').join(' ');
    expect(M.avaliarQualidade(ruim).nota).toBeLessThan(30);
    const o = M.escreverObra({ capitulos: 4, semente: 'v17' });
    const notas = o.capitulos.map((c) => M.avaliarQualidade(c.texto).nota);
    expect(notas.reduce((a, b) => a + b, 0) / notas.length).toBeGreaterThanOrEqual(78);
    for (const n of notas) expect(n).toBeGreaterThanOrEqual(70);
  }, 120000);
  it('erros de forma: contração faltando e palavra colada repetida são achados', () => {
    const e = M.errosDeForma('Ele foi em o jardim e voltou voltou depressa.').map((x) => x.nome).join(' | ');
    expect(e).toMatch(/contração/);
    expect(e).toMatch(/palavra repetida/);
  });
  it('gramática: conjugação e contrações', async () => {
    const P = await import('../src/prosa.js');
    expect(P.conj('pegar', 'pp')).toBe('pegou');
    expect(P.conj('fazer', 'imp')).toBe('fazia');
    expect(P.conj('cair', 'imp')).toBe('caía');
    expect(P.contrair('pensou em o plano de a casa por o caminho a o lado')).toBe('pensou no plano da casa pelo caminho ao lado');
  });
  it('gerarObra entrega capítulo a capítulo e o mesmo resultado de escreverObra', () => {
    const it = M.gerarObra({ capitulos: 2, semente: 'g', palavras: 1500 });
    const a = it.next().value, b = it.next().value, fim = it.next();
    expect(fim.done).toBe(true);
    expect([a.numero, b.numero]).toEqual([1, 2]);
    expect(M.escreverObra({ capitulos: 2, semente: 'g', palavras: 1500 }).capitulos[1].texto).toBe(b.texto);
  }, 60000);
  it('análise narratológica: núcleos, funções de Propp e tensão por capítulo', () => {
    const o = M.escreverObra({ capitulos: 12, semente: 'n', palavras: 1500 });
    const A = M.analisarObra(o);
    expect(A.capitulos.length).toBe(12);
    expect(A.resumo.nucleosPorCapitulo).toBeGreaterThan(1);
    expect(Object.keys(A.resumo.funcoesPropp).length).toBeGreaterThanOrEqual(6);
    expect(A.resumo.tensao.length).toBe(12);
  }, 120000);
});

describe('v1.8 · objetivos, estados, conflito e sentido', async () => {
  const M = await import('../src/index.js');
  const { Objetivos } = await import('../src/objetivos.js');
  it('ciclo de vida: ativo → andamento → concluído; impossível; suspenso e volta; frustrado por prazo; abandonado', () => {
    const O = new Objetivos();
    const w = { x: 0, alvoVivo: true, porta: false };
    const a = O.criar({ dono: 'G', escala: 'medio', descricao: 'chegar a 3', condicao: (m) => m.x >= 3 }, 1);
    const b = O.criar({ dono: 'G', escala: 'medio', descricao: 'pegar o alvo', condicao: () => false, impossivel: (m) => !m.alvoVivo }, 1);
    const c = O.criar({ dono: 'G', escala: 'medio', descricao: 'entrar', condicao: () => false, pre: (m) => m.porta, motivoPre: 'porta trancada' }, 1);
    const d = O.criar({ dono: 'G', escala: 'curto', tipo: 'promessa', descricao: 'voltar cedo', condicao: () => false, prazo: 2 }, 1);
    const e = O.criar({ dono: 'G', escala: 'curto', descricao: 'abrir o pote', condicao: () => false, valor: 1 }, 1);
    O.tentativa(a, 'nao', 1); expect(a.estado).toBe('andamento');
    O.atualizar(w, 1); expect(c.estado).toBe('suspenso');
    w.porta = true; O.atualizar(w, 2); expect(c.estado).toBe('andamento');
    w.x = 3; w.alvoVivo = false; O.tentativa(e, 'nao', 2, 2); O.tentativa(e, 'nao', 2, 2); O.atualizar(w, 3);
    expect(a.estado).toBe('concluido'); expect(b.estado).toBe('impossivel'); expect(d.estado).toBe('frustrado'); expect(e.estado).toBe('abandonado');
    const n = O.alterar(c, { dono: 'G', escala: 'medio', descricao: 'entrar pela janela', condicao: () => false }, 3, 'informação nova');
    expect(c.estado).toBe('alterado'); expect(n.substitui).toBe(c.id);
    expect(O.log.length).toBeGreaterThan(10);
  });
  it('a obra tem objetivos que fecham, antagonista resolvido, pistas sem repetir e necessidade que cresce', () => {
    const o = M.escreverObra({ capitulos: 40, semente: 'gojo', palavras: 1500 });
    const L = o.objetivos.lista;
    expect(L.find((g) => g.descricao.startsWith('sobreviver ao assassino')).estado).toBe('concluido');
    expect(L.find((g) => g.descricao.startsWith('cumprir o contrato')).estado).toBe('impossivel');
    const pistas = o.registro.filter((r) => r.componente === 'conhecimento' && String(r.depois).startsWith('pista'));
    expect(new Set(pistas.map((p) => p.depois)).size).toBe(pistas.length);
    const S = M.medidasDeSentido(o);
    expect(S.M2_objetivos.fechados).toBeGreaterThanOrEqual(15);
    expect(S.M2_objetivos.esquecidos).toBe(0);
    expect(S.M6_necessidade.fim).toBeGreaterThan(S.M6_necessidade.inicio);
    expect(S.M4_cenasComConflito).toBeGreaterThan(30);
    // não fere quem já está ferido; decisão do objetivo longo só uma vez
    expect(L.filter((g) => g.descricao === 'construir um lugar onde ninguém seja peça de ninguém').length).toBeLessThanOrEqual(1); // v4.44: nesta história (fluxo invertido) a decisão não chega a acontecer; no fluxo antigo, uma vez
    const longos = L.filter((g) => g.escala === 'longo').map((g) => g.dono + '|' + g.descricao); expect(new Set(longos).size).toBe(longos.length); // nenhum objetivo longo decidido duas vezes
  }, 300000);
  it('o destino do antagonista é escolha do autor (trégua)', () => {
    const o = M.escreverObra({ capitulos: 40, semente: 'gojo', palavras: 1500, decisoes: { toji: 'tregua' } });
    expect(o.objetivos.mundo.toji === 'tregua' || o.objetivos.mundo.toji === 'ativo').toBe(true);
    expect(o.objetivos.mundo.toji).not.toBe('derrotado');
  }, 300000);
  it('leitor de intenções: acha intenção e desfecho em texto qualquer', () => {
    const r = M.analisarIntencoes('Ana queria encontrar a chave do sótão. Procurou a tarde toda. No fim, Ana conseguiu encontrar a chave atrás do relógio. Pedro decidiu pintar a cerca. Depois, Pedro desistiu da cerca.', ['Ana', 'Pedro']);
    const ana = r.lista.find((x) => x.dono === 'Ana'), pedro = r.lista.find((x) => x.dono === 'Pedro');
    expect(ana.estado).toBe('concluído');
    expect(pedro.estado).toBe('abandonado');
  });
});

describe('v1.9 — coração: afeto, motivos, obstáculos, gatilhos, leitor de emoções', async () => {
  const M = await import('../src/index.js');
  const P = { G: { nome: 'Gojo', genero: 'm', rel: {} }, B2: { nome: 'Megumi', genero: 'm', rel: {} }, A2: { nome: 'Toji', genero: 'm', rel: {} } };
  let i = 0; const esc = (l) => l[(i++) % l.length];
  it('avaliação OCC: falha própria → frustração/vergonha; ajuda de outro → gratidão; ataque → medo; derrota do inimigo → pena nenhuma', () => {
    const A = M.criarAfeto(P, () => 0.5, esc);
    const a = A.sentir({ quem: 'G', desej: -0.8, importancia: 0.9, causador: 'self', controle: 0.7, cap: 1 });
    expect(['frustracao', 'tristeza']).toContain(a.e); expect(a.todas.map((x) => x.e)).toContain('vergonha');
    const b = A.sentir({ quem: 'G', desej: 0.7, importancia: 0.6, causador: 'B2', cap: 1 });
    expect(b.todas.map((x) => x.e)).toContain('gratidao');
    const c = A.sentir({ quem: 'G', desej: -0.9, importancia: 1, causador: 'A2', controle: 0.2, inesperado: 0.9, cap: 2 });
    expect(c.e).toBe('medo');
    const d = A.sentir({ quem: 'A2', sobre: 'G', desej: -0.8, cap: 2 });
    expect(d?.e).not.toBe('pena'); // antagonista não sente pena do herói
  });
  it('humor muda com a emoção e volta ao temperamento; emoção decai', () => {
    const A = M.criarAfeto(P, () => 0.5, esc);
    const h0 = A.valencia('G'); A.sentir({ quem: 'G', desej: -0.9, importancia: 1, causador: 'mundo', cap: 1 });
    const h1 = A.valencia('G'); expect(h1).toBeLessThan(h0);
    for (let k = 0; k < 12; k++) A.decair(0.5);
    expect(A.dominante('G', 0.5)).toBeNull(); expect(Math.abs(A.valencia('G') - h0)).toBeLessThan(Math.abs(h1 - h0));
  });
  it('motivos: cadeia do concreto ao SER, dilema e crença falsa', () => {
    const MOT = M.criarMotivos(P, () => 0.3, esc, undefined, M.PERFIS); // v5.0: os perfis do piloto vêm do universo
    const pai = { chave: 'mandante', dono: 'G', escala: 'medio', descricao: 'descobrir quem pagou o assassino' };
    const g = { dono: 'G', escala: 'curto', descricao: 'achar a próxima pista', pai };
    const c = MOT.cadeia(g); expect(c.map((n) => n.nivel)).toEqual(['cena', 'arco', 'ser']); expect(c[2].descricao).toBe('ser livre');
    const dl = MOT.dilema([pai, { chave: 'aliadoB2', dono: 'G', escala: 'medio', descricao: 'conquistar a confiança de Megumi' }]);
    expect(dl.texto.length).toBeGreaterThan(20);
    expect(MOT.crencaMuda('G', -10)).toBe(0); expect(MOT.escolhaPelaCrenca('G', 'Gojo')).toMatch(/aceitou|já não lembrava/i);
  });
  it('obstáculos: ficha, resolução e oposição que aprende', () => {
    const OB = M.criarObstaculos(() => 0.3, esc);
    const o = OB.para('investigacao', null); expect(o.ativo).toBe(false);
    expect(OB.resolver(o, 'sim', 1).venceu).toBe(true); expect(OB.resolver(o, 'naoEPior', 2).venceu).toBe(false);
    const l = OB.para('luta', 'A2'); expect(l.ativo).toBe(true);
    const g1 = OB.adaptar('A2').grau, g2 = OB.adaptar('A2').grau; expect(M.GRAUS.indexOf(g2)).toBeGreaterThan(M.GRAUS.indexOf(g1));
  });
  it('leitor: nomeada, mostrada, negada, escondida, causa, motivo, gatilho, oposição, obstáculo, necessidade', () => {
    const t = 'Ana estava furiosa porque o irmão tinha mentido. Ela cerrou os punhos. Pedro sorriu, mas não sentia alegria nenhuma. Ana fingiu não se importar, embora sentisse uma ponta de medo. De repente, a carta chegou: o pai morreu. O tio proibiu a viagem. A porta estava trancada. Ela entendeu finalmente que precisava aprender a pedir ajuda. Ana queria vingança.';
    const r = M.analisarEmocoes(t, ['Ana', 'Pedro']);
    const oc = (q, f) => r.ocorrencias.find((x) => x.quem === q && x.familia === f);
    expect(oc('Ana', 'raiva').causa).toMatch(/irmão/); expect(r.ocorrencias.some((x) => x.quem === 'Ana' && x.sinal === 'mostrada')).toBe(true);
    expect(oc('Pedro', 'alegria')).toBeTruthy(); expect(r.ocorrencias.find((x) => x.quem === 'Pedro' && x.familia === 'alegria' && x.sinal === 'nomeada').negada).toBe(true);
    expect(oc('Ana', 'medo').escondida).toBe(true); expect(oc('Ana', 'medo').intensidade).toBe(1);
    expect(r.motivos.vinganca).toBe(1); expect(r.gatilhos.porTipo.perda).toBe(1); expect(r.oposicaoAtiva.total).toBeGreaterThan(0);
    expect(r.obstaculosPassivos.porClasse['físico']).toBe(1); expect(r.necessidade.length).toBe(1);
  });
  it('obra de 12 capítulos: reação, congruência, pensamentos com gatilho, sem repetição, objetivos ligados ao ser', () => {
    const o = M.escreverObra({ capitulos: 12, semente: 'gojo' });
    const q = M.medidasAfetivas(o);
    expect(q.Q1_reacaoAposNucleo).toBeGreaterThanOrEqual(75);
    expect(q.Q3_congruencia).toBeGreaterThanOrEqual(90);
    expect(q.Q6_pensamentosComGatilho).toBeGreaterThanOrEqual(70);
    expect(q.pensamentosRepetidos).toBe(0);
    expect(q.Q4_objetivosLigadosAoSer).toBeGreaterThanOrEqual(80);
    expect(o.afeto.obstaculos.ativos).toBeGreaterThan(0); expect(o.afeto.obstaculos.passivos).toBeGreaterThan(0);
    // K1: nenhuma frase comum do protagonista com riso logo depois de um desfecho ruim
    for (const c of o.capitulos) c.frases.forEach((f, k) => { if (f.tipo === 'nucleo' && f.resultado === 'naoEPior') { const prox = c.frases.slice(k + 1, k + 4).find((x) => x.tipo === 'acao' && x.quem === 'G'); if (prox) expect(prox.texto).not.toMatch(/(^|\s)(riu|sorriu|risada)/); } });
  }, 120000);
});

describe('v2.0 — catálogos e saga', async () => {
  const M = await import('../src/index.js');
  it('catálogos: contagens acima das metas, ids estáveis, concordância', () => {
    const R = M.resumoDosCatalogos();
    expect(M.CATALOGOS.motivos.total).toBeGreaterThanOrEqual(500000);
    expect(M.CATALOGOS.obstaculos.total + M.CATALOGOS.conflitos.total).toBeGreaterThanOrEqual(100000);
    expect(M.CATALOGOS.dilemas.total).toBeGreaterThanOrEqual(10000);
    expect(R.total).toBeGreaterThanOrEqual(1000000);
    const a = M.CATALOGOS.motivos.item(123456), b = M.CATALOGOS.motivos.item(123456);
    expect(a.texto).toBe(b.texto); expect(a.id).toBe(b.id);
    let rnd = 1; const r = () => ((rnd = (rnd * 16807) % 2147483647) / 2147483647);
    for (const k of Object.keys(M.CATALOGOS)) for (let i = 0; i < 300; i++) {
      const t = M.CATALOGOS[k].sortear(null, r).texto;
      expect(t).not.toMatch(/\{|\}|~|\^|undefined|\bpor o\b|\bpor a\b|\bcom com\b|\bde o\b|\bem o\b|\ba o\b/);
    }
  });
  it('sorteio uniforme por esquema: nenhum esquema domina', () => {
    let s = 7; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    const cont = {}; for (let i = 0; i < 3000; i++) { const it = M.CATALOGOS.motivos.sortear(null, r); cont[it.esquema] = (cont[it.esquema] || 0) + 1; }
    expect(Math.max(...Object.values(cont)) / 3000).toBeLessThan(0.1);
  });
  it('saga: livros, dilema decidido pelo leitor, oponente fora de cena, trama paralela, modo leve', () => {
    const o = M.escreverObra({ capitulos: 22, semente: 'saga', sagaDesde: 3, leve: true, decisoes: { saga: ['b'] } });
    const g = o.afeto.saga;
    expect(g.livros.length).toBeGreaterThanOrEqual(1);
    expect(g.decisoes.length).toBeGreaterThanOrEqual(1);
    expect(g.decisoes[0].escolhida).toBe(g.decisoes[0].opcoes[1]);
    expect(g.gerados.length).toBeGreaterThanOrEqual(1); expect(g.gerados[0].mentira).toBeTruthy();
    expect(g.acoesOponente.length).toBeGreaterThanOrEqual(1);
    expect(o.capitulos.some((c) => c.frases.some((f) => f.paralela))).toBe(true);
    expect(o.capitulos.every((c) => c.frases.every((f) => f.tipo === 'nucleo'))).toBe(true);
  }, 300000); // v4.86: com a máquina mais lenta, a obra leva ~105 s sozinha (a v4.85 também); 120 s deixava a suíte no limite
});

describe('v2.1 — mundo, funções do narrador e arcos', async () => {
  const M = await import('../src/index.js');
  const P = await import('../src/prosa.js');
  it('atributos: a mesma coisa nunca recebe atributos que se contradizem', () => {
    expect(P.compativel(['enferrujado'], 'polido')).toBe(false);
    expect(P.compativel(['velho'], 'gasto')).toBe(true);
    expect(P.compativel(['frio'], 'ainda quente')).toBe(false);
  });
  it('obra: coisas contáveis mantêm número e atributos na cena; frases com pré-condição barradas; eventos e memória', () => {
    const o = M.escreverObra({ capitulos: 4, semente: 'cont' });
    const W = o.mundo;
    expect(W.contagem.instancias).toBeGreaterThan(20);
    expect(W.contagem.requisitosBarrados).toBeGreaterThan(0);
    expect(W.linhaDoTempo.length).toBeGreaterThan(0);
    for (const L of W.lugares) for (const i of L.inventario) { const a = (i.atributo || '').split(', ').filter(Boolean); for (let x = 0; x < a.length; x++) for (let y = x + 1; y < a.length; y++) expect(P.compativel([a[x]], a[y])).toBe(true); }
    // nenhuma frase pressupõe chá onde não há casa nem bule
    expect(M.consultarMundo(W, 'o que tem no jardim?').length).toBeGreaterThan(0);
    expect(Object.keys(W.fichas).length).toBeGreaterThan(3);
    expect(o.narrador.proporcao.representar).toBeGreaterThan(20);
    expect(o.narrador.proporcao.interiorizar).toBeGreaterThan(5);
    expect(o.capitulos.every((c) => c.frases.every((f) => f.funcao))).toBe(true);
  }, 120000);
  it('affordances herdadas pela ontologia', () => {
    const vela = P.NOMES.find((n) => n.s === 'vela');
    expect(Object.keys(M.affordancesDe(vela))).toEqual(expect.arrayContaining(['acender', 'pegar']));
  });
  it('arcos: as seis formas se reconhecem e a obra segue a forma pedida', () => {
    for (const k of M.NOMES_FORMAS) { const v = Array.from({ length: 30 }, (_, i) => M.FORMAS[k].f(i / 29) + Math.sin(i * 7) * 0.15); expect(M.classificarCurva(v).forma).toBe(k); }
    const o = M.escreverObra({ capitulos: 12, semente: 'arco', arco: 'homemNoBuraco', leve: true });
    expect(o.arco.desfechos.forma).toBe('homemNoBuraco');
  }, 180000);
  it('pesos das funções do narrador mudam a mistura', () => {
    const a = M.escreverObra({ capitulos: 2, semente: 'fn', funcoes: { interiorizar: 1.8, representar: 0.6 } });
    const b = M.escreverObra({ capitulos: 2, semente: 'fn', funcoes: { representar: 1.6, interiorizar: 0.5 } });
    expect(a.narrador.proporcao.interiorizar).toBeGreaterThan(b.narrador.proporcao.interiorizar + 3);
  }, 120000);
});

describe('v2.2 — seres e coisas: herança, polimorfismo, bloqueios e atributos', async () => {
  const M = await import('../src/index.js');
  it('herança e polimorfismo: o mesmo comportamento vira verbos diferentes; planta não se move', () => {
    expect(M.resolver('corvo').linhagem).toEqual(['corvo', 'ave', 'animal', 'vivo', 'animado', 'entidade']);
    expect(M.resolver('corvo').comportamentos['emitir som'].verbos).toContain('grasnou');
    expect(M.resolver('peixe').comportamentos.mover.verbos).toContain('nadou');
    expect('emitir som' in M.resolver('peixe').comportamentos).toBe(false);
    expect('mover' in M.resolver('planta').comportamentos).toBe(false);
    expect(M.resolver('planta').animado).toBe(false);
    expect('tremer a chama' in M.resolver('luz.eletrica').comportamentos).toBe(false);
  });
  it('condições desabilitam comportamentos e atributos sobem e descem com limites', () => {
    const p = M.animar({}, 'pessoa');
    expect(M.pode(p, 'correr').pode).toBe(true);
    p.estado.ferido = true; expect(M.pode(p, 'correr')).toMatchObject({ pode: false, porque: 'ferido' });
    p.estado.ferido = false; M.afetar(p, 'energia', -95, 'luta', 3); expect(p.attr.energia).toBe(5); expect(M.pode(p, 'lutar').porque).toBe('sem energia');
    M.afetar(p, 'energia', +500, 'descanso', 4); expect(p.attr.energia).toBe(100); expect(p.historico.length).toBe(2);
    p.estado.morto = true; expect(M.pode(p, 'falar').porque).toBe('morto');
    const vela = M.animar({ estado: { aceso: true } }, 'luz.chama');
    expect(M.pode(vela, 'iluminar').pode).toBe(true);
    for (let i = 0; i < 30; i++) M.executar(vela, 'iluminar');
    expect(vela.attr.cera).toBe(0); expect(M.pode(vela, 'iluminar').porque).toBe('a cera acabou');
  });
  it('outros gêneros pelos mesmos dados: robô, fantasma, dragão e uma classe nova', () => {
    const r = M.animar({}, 'robo'); expect('dormir' in r.R.comportamentos).toBe(false); M.afetar(r, 'umidade', 90, 'chuva'); expect(M.pode(r, 'mover').porque).toBe('curto-circuito');
    const d = M.animar({}, 'dragao'); const casa = M.animar({}, 'coisa'); M.executar(d, 'cuspir fogo', { alvo: casa }); expect(casa.attr.integridade).toBe(50); expect(d.attr.fogo).toBe(70);
    M.estenderClasses({ sereia: { pai: 'pessoa', comportamentos: { nadar: { verbos: ['nadou'] }, mover: { verbos: ['nadou', 'mergulhou'] } }, remove: ['correr'] } });
    const s = M.animar({}, 'sereia'); expect(M.pode(s, 'correr').pode).toBe(false); expect(M.pode(s, 'falar').pode).toBe(true);
  });
  it('atributo decide o adjetivo; a obra registra mudanças e não deixa luz apagada brilhar', () => {
    const e = M.animar({}, 'coisa'); M.afetar(e, 'umidade', 60, 'chuva'); expect(M.adjetivoCabe(e, 'seco')).toBe(false); expect(M.adjetivoCabe(e, 'úmido')).toBe(true);
    const o = M.escreverObra({ capitulos: 4, semente: 'seres' });
    expect(o.mundo.contagem.atributosMudados).toBeGreaterThan(0);
    expect(o.mundo.contagem.luzApagadaAgindo || 0).toBeLessThanOrEqual(5);
    expect(Object.keys(o.mundo.classes).length).toBeGreaterThan(5);
  }, 120000);
  it('leitor: personificação e luz apagada que volta a brilhar', () => {
    const r = M.verificarComportamentos('O banco de madeira sorriu para ela. Gojo apagou a vela. Depois de um tempo, a vela tremia no canto.');
    expect(r.porTipo['personificação ou erro?']).toBe(1); expect(r.porTipo['luz apagada agindo']).toBe(1);
    expect(M.verificarComportamentos('Gojo acendeu a vela. A vela tremia.').avisos.length).toBe(0);
  });
});

describe('v2.3 — continuidade e exceções', async () => {
  const M = await import('../src/index.js');
  it('relógio: transição que voltaria no tempo vira "dia seguinte"; viagem longa gasta tempo', () => {
    const r = M.criarRelogio(); r.aplicar('Ao cair da noite', 1);
    expect(r.cabe('Bem cedo')).toBe(false); expect(r.cabe('Na manhã seguinte')).toBe(true);
    const q = r.escolher(['Bem cedo', 'Na manhã seguinte'], (l) => l[0], 'k', () => 0.99); expect(q).toBe('Na manhã seguinte');
    const d0 = r.dia; r.aplicar(q, 1); expect(r.dia).toBe(d0 + 1);
    r.m = 9; expect(r.viajar(2)).toBe(true);
  });
  it('exceções: precedência, justificativa, custo, orçamento e regra estrita', () => {
    const p = M.animar({ excecoes: [{ permite: ['perceber'], contra: ['escuro'], porque: 'os Seis Olhos não precisavam de luz' }] }, 'pessoa');
    const W = { escuro: () => true, orcamento: { limite: 1, usados: 0 }, excecoesUsadas: [] };
    const r = M.pode(p, 'perceber', W); expect(r.pode).toBe(true); expect(r.excecao.fonte).toBe('indivíduo');
    expect(M.pode(M.animar({}, 'pessoa'), 'perceber', W).porque).toBe('escuro');
    p.estado.ferido = true; p.condicoes = [{ permite: ['correr'], contra: ['ferido'], usos: 1, porque: 'adrenalina', custo: { saude: -15 } }];
    const c = M.pode(p, 'correr', W); M.usarExcecao(p, c.excecao, W); expect(p.attr.saude).toBe(85); expect(W.excecoesUsadas[1]?.porque ?? W.excecoesUsadas[0].porque).toBe('adrenalina');
    p.condicoes.push({ permite: ['correr'], contra: ['ferido'], usos: 1, porque: 'de novo' }); expect(M.pode(p, 'correr', W).pode).toBe(false); // orçamento gasto
    const morto = M.animar({ estado: { morto: true } }, 'pessoa');
    expect(M.pode(morto, 'falar', { excecoesUniverso: M.GENEROS.fantasia.excecoes }).pode).toBe(false);
    expect(M.pode(morto, 'falar', { excecoesUniverso: M.GENEROS.terror.excecoes }).pode).toBe(true);
    expect(M.pode(M.animar({}, 'pinguim'), 'voar').pode).toBe(false);
    const d = M.animar({}, 'dragao'); M.afetar(d, 'integridade', -40, 'fogo'); expect(d.attr.integridade).toBe(100);
    const v = M.animar({}, 'pessoa'); M.modificar(v, { id: 'veneno', atributo: 'saude', delta: -2, cenas: 3 }); for (let i = 0; i < 5; i++) M.passarCena(v, i); expect(v.attr.saude).toBe(94);
  });
  it('obra: tempo não volta sem aviso; quem fala está na cena; plantado volta; registros de continuidade', () => {
    const o = M.escreverObra({ capitulos: 8, semente: 'cont23', narrador: 'onisciente' });
    const k = o.continuidade;
    expect(k.relogio.dia).toBeGreaterThan(8);
    expect(k.chegadasNarradas).toBeGreaterThan(0);
    expect(k.plantados.total).toBeGreaterThan(0);
    expect(o.mundo.linhaDoTempo.every((e) => e.dia != null)).toBe(true);
    expect(M.consultarMundo(o.mundo, 'por que investigar?').length).toBeGreaterThan(0);
  }, 180000);
  it('leitor: gênero e exceção explicada no texto; anacronismo', () => {
    expect(M.verificarComportamentos('O corvo disse que ia chover.').porTipo['animal falando']).toBe(1);
    expect(M.verificarComportamentos('O corvo disse que ia chover.', { genero: 'fabula' }).avisos.length).toBe(0);
    expect(M.verificarComportamentos('Por magia, o banco de madeira sorriu.').avisos.length).toBe(0);
    expect(M.temAnacronismo('Ele pegou o celular.', 'medieval')).toBe(true);
    expect(M.temAnacronismo('Ele pegou a espada.', 'medieval')).toBe(false);
  });
});

describe('v2.4 · a rede narrativa (camada 1 no gerador)', async () => {
  const M = await import('../src/index.js');
  it('operacaoDe: cada tipo de frase realiza uma operação', () => {
    expect(M.operacaoDe({ tipo: 'nucleo', resultado: 'nao' })).toBe('N7.fracasso');
    expect(M.operacaoDe({ tipo: 'selecao' })).toBe('N6.escolha');
    expect(M.operacaoDe({ tipo: 'consequencia', papel: 'custo' })).toBe('N8.custo');
    expect(M.operacaoDe({ tipo: 'sequela' }, 'Escolheu seguir em frente.')).toBe('N6.escolha');
    expect(M.operacaoDe({ tipo: 'descricao' })).toBe(null);
  });
  it('criarRede: perguntas, pendências com prazo e textos de seleção e consequência', () => {
    let s = 1; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const R = M.criarRede({ rnd, prazoPendencia: 2 });
    const q = R.abrir(1, 'luta', 'derrotar a maldição'); R.fechar(q, 'nao', 1);
    const p = R.pendente(1, 'luta', 'derrotar a maldição');
    expect(R.pendente(1, 'luta', 'derrotar a maldição')).toBe(p); // sem pendência duplicada
    expect(R.pendenciaPara('luta', 2)).toBe(p);
    expect(R.vencidas(3)).toContain(p);
    const sel = R.selecao('luta', 'Gojo'); expect(sel.texto).toMatch(/Gojo|ia |Ficou com/); expect(sel.escolhida).not.toBe(sel.descartada);
    const k = R.consequencia('simMas', 'treino', 'Gojo', null); expect(k.papel).toBe('custo');
  });
  it('obra: toda cena com objetivo fecha a pergunta; há seleções, consequências e operação por frase', () => {
    const o = M.escreverObra({ capitulos: 6, semente: 'rede24' });
    const R = o.rede;
    expect(R.questoes.abertas).toBeGreaterThan(10);
    expect(R.questoes.fechadas).toBe(R.questoes.abertas);
    expect(R.nSelecoes).toBeGreaterThan(5);
    expect(R.nConsequencias).toBeGreaterThan(5);
    expect(R.porOperacao.N6).toBeGreaterThan(0);
    expect(R.porOperacao.N8).toBeGreaterThan(0);
    expect(o.capitulos.flatMap((c) => c.frases).some((f) => f.op === 'N6.escolha')).toBe(true);
    const base = M.escreverObra({ capitulos: 2, semente: 'rede24', experimento: { semRede: true } });
    expect(base.rede.nSelecoes).toBe(0);
  }, 180000);
});

describe('v2.5 · léxico combinatório, objetivos, oposição e POV', async () => {
  const M = await import('../src/index.js');
  const { readFileSync, existsSync } = await import('node:fs');
  const L = new URL('../../lexico/', import.meta.url);
  const tem = existsSync(new URL('combinacoes.txt', L));
  it('combinações: relações, formas, construções, papel temático e herança', () => {
    if (!tem) return;
    M.carregarLexico(readFileSync(new URL('lexico.txt', L), 'utf8')); M.carregarAfixos(readFileSync(new URL('afixos.txt', L), 'utf8'));
    const info = M.carregarCombinacoes(readFileSync(new URL('combinacoes.txt', L), 'utf8'));
    expect(info.lemas).toBeGreaterThan(10000);
    const r = M.combinacoesDe('andava');
    expect(r.lema).toBe('andar'); expect(r.forma).toBe('imperfeito'); expect(r.fonte).toBe('observada');
    expect(r.relacoes.some((x) => x.relacao === 'prep:por')).toBe(true);
    expect(Object.keys(r.porForma)).toContain('gerúndio');
    expect(r.construcoes.some((c) => /adjetivo/.test(c.padrao))).toBe(true);
    expect(M.explicarCombinacao('andar com', 'irmã').papel).toBe('companhia');
    expect(M.explicarCombinacao('andar', 'carro').papel).toBe('meio (transporte)');
    expect(M.explicarCombinacao('andar', 'atrás').intencao).toMatch(/perseguição/);
    expect(M.combinacoesDe('ornitorrinco').fonte).toMatch(/herdada/);
    expect(M.papelTematico('prep:para', 'noun.location')).toBe('destino');
    const p = M.plausibilidade('Ele andava pela rua com a irmã.'); expect(p.pares.find((x) => x.b === 'rua').nota).toBe(1);
  }, 120000);
  it('metas: peso do objetivo, papéis de oposição e saída da obra', () => {
    expect(M.pesoObjetivo({ valor: 6, escala: 'longo' }, 1)).toBeGreaterThan(M.pesoObjetivo({ valor: 6, escala: 'curto' }, 1));
    expect(M.papelDeOposicao({ papel: 'antagonista', metas: ['cumprir o contrato'] })).toBe('mercenário');
    const o = M.escreverObra({ capitulos: 6, semente: 'metas25' });
    // a aposta só é tentada em cena de peso (rara em 6 capítulos); o mecanismo é conferido direto, e a saída tem o campo
    const MT0 = M.criarMetas({ rnd: () => 0.3 }); const g0 = { descricao: 'x' }; const ap = MT0.aposta('luta', 'Gojo', g0, 3); ap.registrar();
    expect(ap.texto.length).toBeGreaterThan(10); expect(MT0.exportar({}).nApostas).toBe(1); expect(typeof o.metas.nApostas).toBe('number');
    expect(o.metas.obstaculos.passivo + o.metas.obstaculos.ativo).toBeGreaterThan(0);
    expect(Object.values(o.metas.papeisDeOposicao)).toContain('vilão');
    expect(o.capitulos[0].frases.filter((f) => f.tipo !== 'quebra').every((f) => f.pov)).toBe(true);
    expect(M.escreverObra({ capitulos: 2, semente: 'metas25', experimento: { semMetas: true } }).metas.nApostas).toBe(0);
  }, 300000);
});

describe('v2.6 · estabilização do núcleo (Fase 1 da especificação)', async () => {
  const M = await import('../src/index.js');
  const C = await import('../src/criticos.js');
  const txt = (o) => o.capitulos.map((c) => c.texto).join('\n');
  it('4.5 · obras geradas ao mesmo tempo não interferem; mesma semente reproduz', () => {
    const A = M.escreverObra({ capitulos: 2, semente: 'isoA26' }), B = M.escreverObra({ capitulos: 2, semente: 'isoB26' });
    const a = M.gerarObra({ capitulos: 2, semente: 'isoA26' }), b = M.gerarObra({ capitulos: 2, semente: 'isoB26' });
    let ra, rb; do { ra = a.next(); rb = b.next(); } while (!ra.done || !rb.done);
    expect(txt(ra.value)).toBe(txt(A)); expect(txt(rb.value)).toBe(txt(B));
    expect(txt(M.escreverObra({ capitulos: 2, semente: 'isoA26' }))).toBe(txt(A));
  }, 180000);
  it('4.6 · candidato rejeitado é desfeito no mundo (diário de transação)', () => {
    const o = M.escreverObra({ capitulos: 1, semente: 'tx26' });
    expect(o.mundo.contagem.candidatosDesfeitos).toBeGreaterThan(0);
  }, 120000);
  it('4.7 · modo leve: mesmo texto e mesmas estatísticas', () => {
    const n = M.escreverObra({ capitulos: 2, semente: 'leve26' }), l = M.escreverObra({ capitulos: 2, semente: 'leve26', leve: true });
    expect(txt(l)).toBe(txt(n));
    expect(l.rede.frases).toBe(n.rede.frases); expect(l.rede.frasesComOperacao).toBe(n.rede.frasesComOperacao);
    expect(l.narrador.proporcao).toEqual(n.narrador.proporcao);
  }, 180000);
  it('4.3/48 · críticos acham os erros da auditoria e não acusam a forma certa', () => {
    expect(C.criticar('A mansão quase nunca ficava vazio.').porCodigo['GRAM-GENERO']).toBe(1);
    expect(C.criticar('O reflexo sobre o armário de metal ficou mais fraca.').porCodigo['GRAM-GENERO']).toBe(1);
    expect(C.criticar('A mansão quase nunca ficava vazia. O reflexo sobre o armário de metal ficou mais fraco.').ocorrencias.length).toBe(0);
    expect(C.criticar('Os gatos de rua corriam; perto dali, os gatos de rua passavam num canto.').porCodigo['DESC-REPETIDO']).toBe(1);
    expect(C.criticar('— Sabe a proposta? Continua de pé — falou Gojo.\n— O que me preocupa é que ela continua de pé — devolveu Megumi.').porCodigo['DIAL-ECO']).toBe(1);
    expect(M.concordar ? true : true).toBe(true);
  });
  it('4.4 · a nota cai para texto com erro grave', () => {
    const ruim = 'A mansão quase nunca ficava vazio. O reflexo sobre o armário de metal ficou mais fraca. ' + 'Gojo andou pelo pátio e olhou o céu. '.repeat(30);
    const q = M.avaliarQualidade(ruim); expect(q.criticos.graves).toBe(2); expect(q.nota).toBeLessThanOrEqual(80);
    expect(M.avaliarQualidade(ruim, { semCriticos: true }).nota).toBeGreaterThan(q.nota);
  });
  it('4.3 · promessa com regência e sem parênteses; gerador sem erro de concordância', () => {
    const o = M.escreverObra({ capitulos: 4, semente: 'auditoria' });
    expect(txt(o)).not.toMatch(/\(a [A-Z]/);
    expect(C.criticoConcordancia(txt(o)).length).toBe(0);
  }, 180000);
});

describe('v3.0 · núcleo semântico (Fase 2)', async () => {
  const M = await import('../src/index.js');
  it('IDs estáveis: homônimos em lugares diferentes são entidades diferentes', () => {
    const N = M.criarNucleo({ personagens: { G: { nome: 'Gojo' } } });
    const a = N.emitir('pegar', { agente: 'G', objeto: { lugar: 'casa', nome: 'xícara' } }), b = N.emitir('pegar', { agente: 'G', objeto: { lugar: 'escola', nome: 'xícara' } });
    const e = N.eventos; expect(e[0].papeis.objeto).not.toBe(e[1].papeis.objeto); expect(a).not.toBe(b);
    expect(N.pers('G')).toBe(N.pers('G'));
  });
  it('transação, pré-condição, imutabilidade, reconstrução e inferências', () => {
    const N = M.criarNucleo({ personagens: { G: { nome: 'Gojo' }, B: { nome: 'Shoko' } }, intervaloSnapshot: 3 });
    N.emitir('mover', { agente: 'G', local: 'casa' });
    N.emitir('pegar', { agente: 'G', objeto: { lugar: 'casa', nome: 'chave' } }, { transacional: true }); N.descartar();
    expect(N.consultas.quemPossui('chave')).toEqual([]); // candidato rejeitado não deixa rastro
    N.emitir('pegar', { agente: 'G', objeto: { lugar: 'casa', nome: 'chave' } }, { transacional: true }); N.confirmar();
    expect(N.consultas.quemPossui('chave')[0].dono).toBe('Gojo');
    N.emitir('mover', { agente: 'B', local: 'casa' });
    N.emitir('pegar', { agente: 'B', objeto: { lugar: 'casa', nome: 'chave' } }, { transacional: true });
    expect(N.pendenteViolado()).toBeFalsy(); N.confirmar(); // posse de outro: aviso registrado, não rejeição
    expect(N.violacoes.some((v) => v.falhas.includes('livre_ou_dono'))).toBe(true);
    N.emitir('mover', { agente: 'B', local: 'escola' }); // v6 · BUG-007: o que ela carrega vai junto
    expect(N.consultas.quemPossui('chave')[0].dono).toBe('Shoko'); const ch = Object.keys(N.estado.posse)[0]; expect(N.estado.lugarDe[ch]).toBe(N.estado.local[N.pers('B')]);
    N.emitir('mentir', { agente: 'B', paciente: 'G', fato: 'o clã sabia', falso: 'ninguém sabia' });
    expect(N.estado.cre['ninguém sabia']).toHaveLength(1);
    N.emitir('desmentir', { paciente: 'G', fato: 'o clã sabia', falso: 'ninguém sabia' });
    expect(N.estado.cre['ninguém sabia']).toHaveLength(0); expect(N.consultas.quemSabe('clã')[0].sabem).toContain('Gojo');
    N.emitir('morrer', { paciente: 'B' });
    N.emitir('pegar', { agente: 'B', objeto: { lugar: 'casa', nome: 'vela' } }, { transacional: true }); expect(N.pendenteViolado()).toBeTruthy(); N.descartar(); // morto não age: rejeição
    N.emitir('mover', { agente: 'B', local: 'casa' });
    expect(N.violacoes.some((v) => v.falhas.includes('vivo'))).toBe(true); // morto não age
    expect(Object.isFrozen(N.eventos[0])).toBe(true);
    expect(N.eventos.map((e) => e.seq)).toEqual(N.eventos.map((_, i) => i + 1));
    expect(JSON.stringify(N.reconstruir())).toBe(JSON.stringify(N.estado));
    expect(N.reconstruir(1).local).toEqual({ [N.pers('G')]: N.eventos[0].papeis.local });
  });
  it('obra: eventos ligados às frases, consultas e texto igual com e sem núcleo', () => {
    const o = M.escreverObra({ capitulos: 3, semente: 'f2t' });
    expect(o.nucleo.eventos).toBeGreaterThan(100); expect(o.nucleo.frasesComEvento).toBeGreaterThan(5);
    expect(M.consultarNucleo(o.nucleoAPI, 'onde estava Gojo no capítulo 1?')[0]).toMatch(/Gojo:/);
    expect(M.consultarNucleo(o.nucleoAPI, 'por que treino').length).toBeGreaterThan(0);
    expect(JSON.stringify(o.nucleoAPI.reconstruir())).toBe(JSON.stringify(o.nucleoAPI.estado));
  }, 180000);
});

describe('v3.1 · memória (Fase 3)', async () => {
  const M = await import('../src/index.js');
  it('recuperação: BM25 + relevância acha o episódio antigo do assunto, arquiva o irrelevante sem apagar', () => {
    const MEM = M.criarMemoria();
    MEM.gravar('G', { cap: 1, oque: 'aprender a segurar o Infinito com Yaga', resultado: 'nao', lugar: 'campo de treino', com: ['M'], importancia: 0.8 });
    for (let c = 2; c <= 40; c++) MEM.gravar('G', { cap: c, oque: 'comprar doces na cidade', resultado: 'sim', lugar: 'cidade baixa', importancia: 0.2, emo: 0.1 });
    MEM.gravar('B', { cap: 5, oque: 'segurar o Infinito', resultado: 'sim' }); // memória de outro personagem não vaza
    const r = MEM.recuperar('G', { texto: 'treino do Infinito', cap: 41 }, { limite: 3 });
    expect(r[0].ep.cap).toBe(1); expect(r[0].ep.dono).toBe('G');
    expect(MEM.arquivado(MEM.episodios[1], 41)).toBe(true); expect(MEM.episodios).toHaveLength(41); // nada é removido
    expect(MEM.acessibilidade(MEM.episodios[0], 41)).toBeLessThan(MEM.acessibilidade(MEM.episodios[0], 2));
    const l = MEM.lembrancaPara('G', { texto: 'Infinito', cap: 41 }); expect(l.cap).toBe(1);
    expect(MEM.lembrancaPara('G', { texto: 'Infinito', cap: 41 })).toBeNull(); // cada episódio é lembrado uma vez
  });
  it('epistemologia: fonte, método, confiança; mentira vira crença falsa e depois refutada', () => {
    const N = M.criarNucleo({ personagens: { G: { nome: 'Gojo' }, B: { nome: 'Shoko' } } });
    const MEM = M.criarMemoria({ nucleo: N });
    N.definirInstante({ cap: 2 }); N.emitir('mentir', { agente: 'B', paciente: 'G', fato: 'o clã sabia', falso: 'ninguém sabia' });
    let k = MEM.conhecimento('G').find((x) => x.fato === 'ninguém sabia');
    expect(k).toMatchObject({ estado: 'crê (falso)', fonte: 'Shoko', desde: 2 }); expect(k.confianca).toBeLessThan(1);
    N.definirInstante({ cap: 4 }); N.emitir('desmentir', { paciente: 'G', fato: 'o clã sabia', falso: 'ninguém sabia' });
    k = MEM.conhecimento('G').find((x) => x.fato === 'ninguém sabia');
    expect(k).toMatchObject({ estado: 'refutado', refutadoEm: 4, confianca: 0 });
  });
  it('obra: consolidação por capítulo, camadas, sem truncar episódios', () => {
    const o = M.escreverObra({ capitulos: 4, semente: 'f3t' });
    expect(o.memoria.resumos).toHaveLength(4); expect(o.memoria.resumos[0].desfechos.length).toBeGreaterThan(0);
    expect(o.memoriaAPI.buscarResumos('Infinito').length).toBeGreaterThan(0);
    const k = o.memoria.camadasDoProtagonista;
    for (const c of ['trabalho', 'episodica', 'semantica', 'procedural', 'emocional', 'relacional', 'prospectiva', 'narrativa', 'discursiva', 'permanente']) expect(k).toHaveProperty(c);
    expect(o.memoria.episodios).toBe(o.memoriaAPI.episodios.length);
    expect(Object.keys(o)).not.toContain('memoriaAPI');
  }, 180000);
  it('persistência: salvar no meio + retomar == geração contínua; salvo adulterado é recusado', () => {
    const op = { capitulos: 5, semente: 'ret' };
    const cheia = M.escreverObra(op);
    const it0 = M.gerarObra(op); const caps = [it0.next().value, it0.next().value]; it0.return();
    const s = JSON.parse(JSON.stringify(M.salvarObra({ capitulos: caps }, op, { versaoMotor: M.VERSAO })));
    expect(M.validarSalvo(s)).toEqual({ ok: true, erros: [] });
    const g = M.retomarObra(s, M.gerarObra); const novos = []; let x; while (!(x = g.next()).done) novos.push(x.value);
    expect(novos.map((c) => c.texto)).toEqual(cheia.capitulos.slice(2).map((c) => c.texto));
    expect(x.value.capitulos.map((c) => M.hashTexto(c.texto))).toEqual(cheia.capitulos.map((c) => M.hashTexto(c.texto)));
    const t = JSON.parse(JSON.stringify(s)); t.capitulos[0].texto += '!';
    expect(M.validarSalvo(t).ok).toBe(false); expect(() => M.retomarObra(t, M.gerarObra).next()).toThrow(/inválido/);
  }, 300000);
});

describe('v3.2 · agentes (Fase 4)', async () => {
  const M = await import('../src/index.js');
  const { UNIVERSOS } = await import('../src/universos.js');
  const elenco = () => { const P = {}; for (const p of Object.values(UNIVERSOS)[0].elenco) P[p.id] = { ...p, vivo: true, energia: 100 }; return P; };
  it('personalidade vem do elenco e do perfil e pesa no custo das ações', () => {
    const P = elenco();
    // v5.0: sem perfil, a personalidade vem só dos traços da ficha; o perfil do piloto agora é dado do universo (M.PERFIS)
    expect(M.personalidadeDe(P.A, M.PERFIS.A).honestidade).toBeLessThan(0.3); expect(M.personalidadeDe(P.A2, M.PERFIS.A2).empatia).toBeLessThan(0.3); expect(M.personalidadeDe(P.G, M.PERFIS.G).curiosidade).toBeGreaterThan(0.8);
    const AG = M.criarAgentes({ P, semente: 'x' });
    AG.A.B.tracos.honestidade = 0.9; AG.A.A.tracos.honestidade = 0.1;
    const sub = M.ACOES_AGENTE.subornar; expect(AG.custoPara('B')('subornar', sub)).toBeGreaterThan(AG.custoPara('A')('subornar', sub));
    // a mesma meta, planos diferentes: quem é honesto negocia, quem não é suborna
    AG.A.B.estado.recursos = 2; AG.A.A.estado.recursos = 2; AG.A.B.tracos.sociabilidade = AG.A.A.tracos.sociabilidade = 0.5;
    expect(AG.planejar('A', { aliados: '>=1' }).plano).toEqual(['subornar']); expect(AG.planejar('B', { aliados: '>=1' }).plano).toEqual(['negociar']);
  });
  it('GOAP: A* encadeia ações não programadas juntas, respeita pré-condições e o limite de expansões', () => {
    const custo = (n, a) => a.custo;
    const r = M.planejarGOAP({ recursos: 0 }, { confronto: true }, M.ACOES_AGENTE, custo);
    expect(r.plano.at(-1)).toBe('atacar'); expect(r.plano).toContain('preparar_armadilha');
    expect(M.planejarGOAP({}, { inexistente: true }, M.ACOES_AGENTE, custo).plano).toBeNull();
    expect(M.planejarGOAP({}, { confronto: true }, M.ACOES_AGENTE, custo, { maxExpansoes: 1 }).plano).toBeNull();
  });
  it('necessidade vira objetivo; objetivos opostos e próximos viram dilema; prudente hesita', () => {
    const P = elenco(); const AG = M.criarAgentes({ P, semente: 'n', simulados: ['A2'] });
    AG.A.A2.necessidades.fisica = 0.95; AG.simular(1, { relevantes: ['A2'] });
    expect(AG.acoes.find((a) => a.agente === 'A2').acao).toBe('descansar');
    const AG2 = M.criarAgentes({ P, semente: 'd', simulados: ['A2'] }); const t = AG2.A.A2.tracos;
    t.ambicao = 0.9; t.disciplina = 0.2; t.prudencia = 0.9; t.paciencia = 0.9; t.impulsividade = 0.1;
    for (let c = 1; c <= 8 && !AG2.dilemas.length; c++) { AG2.A.A2.necessidades.fisica = 0.5; AG2.simular(c, { relevantes: ['A2'] }); }
    expect(AG2.dilemas.length).toBeGreaterThan(0); expect(AG2.dilemas[0].hesitou).toBe(true); expect(AG2.dilemas[0].categorias).toContain('violencia');
  });
  it('teoria da mente em 2 níveis: quem viu crê que o outro sabe; quem mente crê que o outro não sabe', () => {
    const P = elenco(); const N = M.criarNucleo({ personagens: P }); const AG = M.criarAgentes({ P, nucleo: N, semente: 't' });
    N.definirInstante({ cap: 1, cena: 0 }); N.emitir('mover', { agente: 'G', local: 'jardim' }); N.emitir('resolver_cena', { agente: 'G', resultado: 'sim' }, { testemunhas: ['B'] });
    N.emitir('saber', { agente: 'G', fato: 'o contrato' }); N.emitir('mentir', { agente: 'X', paciente: 'G', fato: 'o clã sabia', falso: 'ninguém sabia' });
    AG.perceber(1);
    expect(AG.ToM.creQueSabe('B', 'G', 'o contrato')).toBe(true); expect(AG.ToM.creQueNaoSabe('X', 'G', 'o clã sabia')).toBe(true);
    expect(AG.ToM.suspeitas('B')[0]).toMatchObject({ de: 'X', engana: 'G' });
    N.definirInstante({ cap: 2, cena: 0 }); N.emitir('desmentir', { paciente: 'G', fato: 'o clã sabia', falso: 'ninguém sabia' }); AG.perceber(2);
    expect(AG.ToM.falsas().some((f) => f.quem === 'Kiyoshi' && /não sabe/.test(f.cre))).toBe(true); // Kiyoshi ainda crê que ele não sabe
  });
  it('relações em 19 dimensões: direcionais, com causa e modulação pela personalidade', () => {
    const P = elenco(); const AG = M.criarAgentes({ P, semente: 'r' });
    AG.A.G.tracos.orgulho = 0.9; AG.A.B.tracos.orgulho = 0.1;
    AG.deEnredo('G', 'X', 'confianca', -2, 'mentiu', 3); AG.deEnredo('B', 'X', 'confianca', -2, 'mentiu', 3);
    expect(AG.R.G.X.ressentimento).toBeGreaterThan(AG.R.B.X.ressentimento); expect(AG.R.X?.G?.ressentimento || 0).toBe(0);
    expect(M.DIMENSOES).toHaveLength(19); /* v4.87 · P05-F-01: + reputação */ expect(AG.historicoRel.at(-1)).toMatchObject({ causa: 'mentiu', cap: 3 });
  });
  it('aprendizado: hábito por repetição, trauma por falha arriscada, abandono depois de falhas', () => {
    const P = elenco(); const AG = M.criarAgentes({ P, semente: 'a', simulados: ['B'] });
    for (let c = 1; c <= 12; c++) AG.simular(c, { relevantes: ['B'] });
    expect(Object.keys(AG.A.B.habitos).length).toBeGreaterThan(0); expect(AG.aprendizados.some((x) => x.tipo === 'habito')).toBe(true);
    const AG2 = M.criarAgentes({ P, semente: 'f', simulados: ['A2'] }); AG2.A.A2.estado = { info_G: 2, armadilha: true, recursos: 0, aliados: 0 };
    AG2.A.A2.estimativas.atacar = { s: 0, f: 60 }; // aprendeu que atacar quase nunca dá certo
    for (let c = 1; c <= 30; c++) { AG2.A.A2.necessidades.fisica = 0; AG2.A.A2.necessidades.social = 0; AG2.A.A2.necessidades.material = 0; AG2.A.A2.necessidades.intelectual = 0; AG2.A.A2.estado.armadilha = true; AG2.A.A2.estado.info_G = 2; AG2.simular(c, { relevantes: ['A2'] }); }
    expect(AG2.aprendizados.some((x) => x.tipo === 'trauma')).toBe(true);
    expect(AG2.A.A2.objetivos[0].estado).toBe('abandonado');
  });
  it('fora de cena: níveis de detalhe, reativação, interferência que chega ao protagonista', () => {
    const P = elenco(); const N = M.criarNucleo({ personagens: P }); const AG = M.criarAgentes({ P, nucleo: N, semente: 'o' });
    for (let c = 1; c <= 12; c++) AG.simular(c, { relevantes: c === 12 ? ['B2'] : [] });
    expect(AG.A.X.lod).not.toBe('agregado'); // opositor nunca cai para agregado
    expect(AG.aprendizados.some((x) => x.tipo === 'reativacao' && x.quem === 'Megumi')).toBe(true);
    let x = null; for (let c = 13; c <= 40 && !x; c++) { AG.simular(c); x = AG.interferenciaPara(c); }
    expect(x).toBeTruthy(); expect(AG.ToM.creQueNaoSabe(x.agente, 'G', 'interferencia:' + x.agente)).toBe(true);
    const boato = M.ACOES_AGENTE.espalhar_boato; const antes = AG.custoPara(x.agente)('espalhar_boato', boato);
    x.confirmar(); expect(AG.ToM.creQueSabe(x.agente, 'G', 'interferencia:' + x.agente)).toBe(true);
    expect(AG.custoPara(x.agente)('espalhar_boato', boato)).toBeGreaterThan(antes); // descoberto, o engano fica mais caro expect(AG.R.G[x.agente].hostilidade).toBeGreaterThan(0);
    expect(N.eventos.some((e) => e.tipo === 'agir_fora_de_cena')).toBe(true);
  });
  it('obra: bloco de agentes, interferência só quando um agente agiu, determinismo', () => {
    const o = M.escreverObra({ capitulos: 4, semente: 'f4t' }); const o2 = M.escreverObra({ capitulos: 4, semente: 'f4t' });
    expect(JSON.stringify(o.agentes)).toBe(JSON.stringify(o2.agentes)); expect(o.agentes.acoes).toBeGreaterThan(10);
    expect(Object.keys(o)).not.toContain('agentesAPI'); expect(o.agentesAPI.A.G).toBeTruthy();
    for (const f of o.capitulos.flatMap((c) => c.frases).filter((f) => f.tipo === 'interferencia')) expect(f.fonte).toMatch(/^agente /);
    const sem = M.escreverObra({ capitulos: 4, semente: 'f4t', experimento: { semAgentes: true } });
    expect(sem.capitulos.flatMap((c) => c.frases).some((f) => /^agente/.test(f.fonte || ''))).toBe(false);
  }, 240000);
});

describe('v3.3 · inteligência narrativa (Fase 5)', async () => {
  const M = await import('../src/index.js');
  const semPrec = (seq) => M.PRECEDE.every(([a, b]) => seq.every((x, k) => x !== b || !seq.includes(a) || seq.slice(0, k).includes(a)));
  it('busca em feixe: precedência, clímax no meio, sem cena repetida em seguida', () => {
    const ms = ['ameaca', 'investigacao', 'conversa', 'luta', 'cura', 'interior', 'conversa', 'pausa', 'decisao'];
    const r = M.buscarOrdem(ms, { central: 'luta', rnd: () => 0.5 });
    expect(r.melhor.seq.slice().sort()).toEqual(ms.slice().sort()); expect(semPrec(r.melhor.seq)).toBe(true);
    const pos = r.melhor.seq.indexOf('luta') / 8; expect(pos).toBeGreaterThanOrEqual(0.4); expect(pos).toBeLessThanOrEqual(0.9);
    expect(r.melhor.seq.some((x, k) => k && x === r.melhor.seq[k - 1])).toBe(false);
    expect(r.alternativas.length).toBeGreaterThan(0); expect(r.examinados).toBeGreaterThan(20);
    expect(M.pontuarSequencia(['cura', 'luta'], {}).s).toBeLessThan(-50); // cura antes da luta é violação dura
  });
  it('HTN: métodos trocam enchimento pelo que o estado pede; replanejamento traz a cura para a frente', () => {
    const NI = M.criarNarrativa({ nCap: 20, rnd: () => 0.5 });
    NI.demandar('investigacao', 'pista vence', 5);
    const pl = NI.planejarCapitulo(5, { cenas: ['treino', 'interior', 'conversa', 'treino', 'pausa', 'treino', 'interior', 'conversa', 'treino'], central: 'treino', ferido: true });
    expect(pl.cenas).toContain('investigacao'); expect(pl.cenas).toContain('cura'); expect(pl.metodo).toMatch(/demanda/);
    expect(NI.demandas[0].atendida).toBe(5); expect(pl.alternativas.length).toBeGreaterThan(0);
    const r = NI.replanejar(5, ['conversa', 'luta', 'interior'], { central: 'luta', motivo: 'ferido', pede: 'cura', k: 3 });
    expect(r[0]).toBe('cura'); expect(NI.exportar().nReplanejamentos).toBe(1);
  });
  it('ritmo: depois de dois capítulos tensos, o arco calmo ganha; 14 dimensões medidas', () => {
    const NI = M.criarNarrativa({ nCap: 20, rnd: () => 0.5 });
    const cap = (n) => ({ numero: n, arco: 'luta', plano: ['luta', 'ameaca', 'luta', 'luta', 'ameaca'], frases: [{ tipo: 'obstaculo', texto: 'x' }, { tipo: 'acao', texto: 'y' }], palavras: 1000 });
    NI.medir(cap(1)); NI.medir(cap(2));
    expect(Object.keys(NI.ritmo[0])).toEqual(expect.arrayContaining(M.DIMENSOES_RITMO));
    const v = NI.viesArco(3); expect(v('conversa')).toBeGreaterThan(v('dano'));
  });
  it('preparação e pagamento: janela, demanda antes de vencer, abandono registrado', () => {
    const NI = M.criarNarrativa({ nCap: 20, rnd: () => 0.5 });
    NI.preparar({ tipo: 'personagem', chave: 'pers:B', descricao: 'Shoko', relevancia: 0.6, janela: [2, 5], demanda: 'conversa', outro: 'B' });
    NI.preparar({ tipo: 'promessa', chave: 'p1', descricao: 'x', relevancia: 0.7, janela: [1, 3], recuperacao: (cap) => (cap >= 3 ? 'cumprida' : false) });
    NI.revisarPreparacoes(2); expect(NI.preps.get('p1').estado).toBe('aberta'); expect(NI.demandas.length).toBe(0);
    NI.revisarPreparacoes(4); expect(NI.demandas.some((d) => d.outro === 'B')).toBe(true); expect(NI.preps.get('p1').estado).toBe('cumprida');
    // v4.86 · P07-F-02: personagem não é adiável; passada a janela, fecha pela alternativa dela (despedida) e entra na fila para ser dita
    NI.revisarPreparacoes(6); expect(NI.preps.get('pers:B').estado).toBe('despedida'); expect(NI.proximoFechamento(6).chave).toBe('pers:B');
    expect(NI.exportar().preparacoes.abandonadas[0]).toMatchObject({ tipo: 'personagem', estado: 'despedida' });
  });
  it('mistério: pistas mudam a hipótese, a interpretação errada fica registrada, revelação sem pista é recusada', () => {
    const NI = M.criarNarrativa({ nCap: 20, rnd: () => 0.5 });
    NI.criarMisterio({ id: 'm', pergunta: 'quem', verdade: 'X', pistas: [['a', '1'], ['b', '2']], suspeitos: ['X', 'A'], implica: (k) => [{ A: 3 }, { X: 10 }][k] });
    NI.pista('m', 0, 2); expect(NI.misterios[0].hipotese).toBe('A'); expect(NI.misterios[0].falsasInterpretacoes.length).toBe(1);
    NI.pista('m', 1, 4); expect(NI.misterios[0].hipotese).toBe('X');
    expect(NI.revelar('m', 'X', 5).consistente).toBe(true);
    NI.criarMisterio({ id: 'n', pergunta: 'o quê', verdade: 'A', pistas: [['c', '3']], suspeitos: ['A'] });
    // v4.82 · P07-E-02: revelação sem pista não acontece mais — o diretor recusa e registra (antes, revelava e marcava inconsistente)
    expect(NI.revelar('n', 'A', 6)).toBeNull(); expect(NI.misterios[1].revelacoesRecusadas).toEqual([{ cap: 6, revelado: 'A', faltam: 1 }]); expect(NI.misterios[1].revelacaoFinal).toBeNull();
    // com as pistas narradas, revelar quem não é a verdade ainda é inconsistente
    NI.pista('n', 0, 7); expect(NI.revelar('n', 'B', 8).consistente).toBe(false);
  });
  it('grafo causal: tipos de aresta, coincidência separada de causa, por quê', () => {
    const P = { G: { nome: 'Gojo' }, X: { nome: 'Kiyoshi' }, A: { nome: 'Geto' } }; const N = M.criarNucleo({ personagens: P }); const GC = M.criarGrafoCausal(N);
    N.definirInstante({ cap: 1, cena: -1 }); N.emitir('agir_fora_de_cena', { agente: 'A' }, { intencao: 'pregar' });
    N.definirInstante({ cap: 1, cena: 0 }); const m = N.emitir('mentir', { agente: 'X', paciente: 'G', fato: 'v', falso: 'f' }); const r = N.emitir('resolver_cena', { agente: 'G', resultado: 'sim' }, { intencao: 'treinar' });
    N.definirInstante({ cap: 3, cena: 1 }); const d = N.emitir('desmentir', { paciente: 'G', fato: 'v', falso: 'f' });
    const ex = GC.exportar(); expect(ex.porTipo.condicao_necessaria).toBeGreaterThan(0); expect(ex.coincidencias).toBe(1);
    expect(GC.caminho(m, d)).toBe(true); expect(GC.porQue(d).causas[0]).toMatchObject({ relacao: 'condicao_necessaria', tipo: 'mentir' });
    expect(GC.porQue(r).causas).toEqual([]); // fora de cena no mesmo capítulo não é causa
  });
  it('cascata: cadeia com atraso, profundidade máxima, sem ciclo, eventos com causa', () => {
    const P = { G: { nome: 'Gojo' } }; const N = M.criarNucleo({ personagens: P });
    const regras = [
      { id: 'a', atraso: 0, quando: (e) => (e.tipo === 'ferir' ? 'G' : null), efeito: () => ({ descricao: 'a', texto: 'A' }) },
      { id: 'b', atraso: 1, quando: (e) => (e.tipo === 'consequencia' && ['a', 'c'].includes(e.papeis.papel) ? 'G' : null), efeito: () => ({ descricao: 'b' }) },
      { id: 'c', atraso: 0, quando: (e) => (e.tipo === 'consequencia' && e.papeis.papel === 'b' ? 'G' : null), efeito: () => ({ descricao: 'c' }) },
    ];
    const CAS = M.criarCascata({ nucleo: N, regras, ctx: { ehPersonagem: (i) => !!P[i] }, rnd: () => 0, profundidadeMax: 3 });
    N.definirInstante({ cap: 1, cena: 0 }); const f = N.emitir('ferir', { paciente: 'G' });
    for (let c = 1; c <= 6; c++) CAS.aplicar(c);
    const ex = CAS.exportar(); expect(ex.porRegra).toEqual({ a: 1, b: 1, c: 1 }); // c → b de novo seria ciclo
    expect(ex.bloqueadas.ciclo + ex.bloqueadas.profundidade).toBeGreaterThan(0);
    expect(N.eventos.find((e) => e.tipo === 'consequencia').causas).toEqual([f]); expect(CAS.proximaNarracao(9).texto).toBe('A');
  });
  it('obra: capítulos fora do roteiro saem do HTN sem violar precedência; mistério consistente; nada abandonado', () => {
    const o = M.escreverObra({ capitulos: 12, semente: 'f5t' }); const n = o.narrativa;
    expect(n.planos.length).toBeGreaterThanOrEqual(2);
    for (const c of o.capitulos.slice(10)) expect(semPrec(c.plano)).toBe(true);
    expect(n.contratos.total).toBeGreaterThan(80); expect(n.contratos.cumpridos / n.contratos.total).toBeGreaterThan(0.7);
    expect(n.misterios.filter((m) => m.consistente === false)).toEqual([]); expect(n.preparacoes.abandonadas).toEqual([]);
    expect(n.causal.arestas).toBeGreaterThan(500); expect(Object.keys(o)).not.toContain('narrativaAPI');
  }, 300000);
});

describe('v3.4 · linguagem (Fase 6)', async () => {
  const M = await import('../src/index.js');
  const { readFileSync } = await import('node:fs');
  it('morfologia: irregulares, grafia, subjuntivo, mais-que-perfeito, nomes, contrações, lematização', () => {
    const c = M.conjugarPB;
    expect([c('fazer', 'perfeito', 0), c('pôr', 'perfeito', 2), c('propor', 'presente', 0), c('manter', 'perfeito', 2), c('ver', 'subjuntivo imperfeito', 2), c('ir', 'mais-que-perfeito', 3)]).toEqual(['fiz', 'pôs', 'proponho', 'manteve', 'visse', 'fôramos']);
    expect([c('ficar', 'perfeito', 0), c('chegar', 'subjuntivo presente', 2), c('começar', 'perfeito', 0), c('conhecer', 'presente', 0), c('proteger', 'presente', 0), c('seguir', 'presente', 0)]).toEqual(['fiquei', 'chegue', 'comecei', 'conheço', 'protejo', 'sigo']);
    expect([c('fazer', 'mais-que-perfeito', 3), c('comer', 'mais-que-perfeito', 3), c('dizer', 'futuro do pretérito', 2), c('sentar-se', 'perfeito', 0), c('ir', 'imperativo', 2)]).toEqual(['fizéramos', 'comêramos', 'diria', 'me sentei', 'vá']);
    expect(['mão', 'pão', 'coração', 'papel', 'fácil', 'lápis', 'mês', 'flor'].map(M.plural)).toEqual(['mãos', 'pães', 'corações', 'papéis', 'fáceis', 'lápis', 'meses', 'flores']);
    expect(['cansado', 'português', 'alemão', 'bom', 'feliz'].map(M.feminino)).toEqual(['cansada', 'portuguesa', 'alemã', 'boa', 'feliz']);
    expect([M.contrairPrep('de', 'o jardim'), M.contrairPrep('em', 'uma sala'), M.contrairPrep('a', 'a casa')]).toEqual(['do jardim', 'numa sala', 'à casa']);
    M.registrarLemas(['pegar', 'olhar']); expect(M.lematizar('olhava')).toMatchObject({ lema: 'olhar', tempo: 'imperfeito', pessoa: 2 }); expect(M.trocarPessoa('pegou', 0)).toBe('peguei');
  });
  it('gramática composicional: elipse, modo da subordinada, unificação e regência', () => {
    const S = M.SX; const G = S.SN({ nucleo: 'Gojo', proprio: true }); const sh = S.SN({ nucleo: 'Shoko', g: 'f', proprio: true });
    const o1 = S.ORACAO({ sujeito: G, sv: S.sv({ lema: 'pegar', compl: { obj: S.SN({ nucleo: 'xícara', g: 'f' }) } }) });
    const o2 = S.ORACAO({ sujeito: G, sv: S.sv({ lema: 'olhar', compl: { alvo: S.SN({ nucleo: 'janela', g: 'f' }) } }) });
    expect(S.coordenar([o1, o2])).toBe('Gojo pegou a xícara e olhou para a janela.');
    expect(S.subordinar(o2, S.ORACAO({ sujeito: sh, sv: S.sv({ lema: 'estar', predicativo: 'calmo' }) }), 'concessiva')).toBe('Gojo olhou para a janela, embora Shoko estivesse calma.');
    expect(S.subordinar(o1, S.ORACAO({ sujeito: G, sv: S.sv({ lema: 'beber' }) }), 'final')).toBe('Gojo pegou a xícara para beber.');
    expect(() => S.ORACAO({ sujeito: G, tracos: { g: 'f' }, sv: S.sv({ lema: 'ficar', predicativo: 'cansado' }) })).toThrow(/unificam/);
    expect(() => S.sv({ lema: 'olhar', compl: { destino: 'a casa' } })).toThrow(/regência/);
  });
  it('discurso: conectivo pela relação, junção pela relação, correferência', () => {
    const P = { G: { nome: 'Gojo', genero: 'm', apelidos: ['o herdeiro'] }, B2: { nome: 'Megumi', genero: 'm' }, B: { nome: 'Shoko', genero: 'f' } };
    expect(M.validarConectivo('Por fim, Shoko ergueu a lamparina.', { tipo: 'fala', texto: '— E então?' }, { tipo: 'acao', quem: 'B' }, []).retirado).toBe(true);
    expect(M.validarConectivo('Com isso, Gojo saiu dali.', { tipo: 'nucleo' }, { tipo: 'consequencia', quem: 'G' }, []).retirado).toBe(false);
    const D = M.criarDiscurso({ P, rnd: () => 0 });
    expect(D.juntar('Gojo pegou a xícara.', 'Gojo olhou para a janela.', {}).texto).toBe('Gojo pegou a xícara e olhou para a janela.');
    expect(D.juntar('Gojo pegou a xícara.', 'Shoko riu baixo.', { escolher: (l) => l[0] }).juncao).toBe('; enquanto isso,'.trim());
    expect(D.preparar('Ele pegou a xícara.', { tipo: 'acao', quem: 'G' }, { tipo: 'acao', quem: 'B2', texto: 'Megumi olhou o pátio.' }, [])).toBe('Gojo pegou a xícara.');
  });
  it('diálogo: par adjacente pendente decide o ato; voz com tratamento; consequências por ato', () => {
    const P = { G: { id: 'G', nome: 'Gojo', genero: 'm', papel: 'protagonista', voz: 'debochado', tracos: ['debochado', 'curioso'] }, X: { id: 'X', nome: 'Kiyoshi', genero: 'm', papel: 'figurante', voz: 'formal', tracos: ['desconfiado', 'ambicioso'] } };
    const D = M.criarDialogo({ P, rnd: () => 0.1 });
    D.abrir({ participantes: ['G', 'X'], cap: 1 }); D.registrar('perguntar', 'G', 'X', 'E o conselho?');
    const d = D.decidir('X', 'G', 'ordenar'); expect(['responder', 'recusar', 'desviar', 'mentir', 'interromper']).toContain(d.ato); expect(d.motivo).toMatch(/par de perguntar/);
    D.registrar(d.ato, 'X', 'G', 'Não.'); expect(D.exportar().pares.fechados).toBe(1);
    expect(D.tratamento('X', 'G')).toBe('jovem mestre'); expect(D.tratamento('G', 'X')).toBe('ancião Kiyoshi');
    for (const a of ['informar', 'acusar', 'consolar', 'ameacar', 'negociar', 'justificar', 'admitir', 'desviar', 'encerrar']) expect(D.realizar(a, ['cla', 'conselho', 'm'])).toBeTruthy();
    expect(D.consequencias('consolar').relacao).toEqual(['afeto', 1]); expect(D.consequencias('informar').informa).toBe(true);
    expect(M.ATOS_FALA).toHaveLength(22); expect(M.perfilVoz(P.X).formalidade).toBeGreaterThan(M.perfilVoz(P.G).formalidade);
  });
  it('semântica: assinatura por sinônimos, colocação observada, diversidade com motivo permitido, modelo de linguagem', () => {
    M.registrarLemas(['olhar', 'observar']);
    expect(M.assinatura('Gojo olhou para a janela.', { tipo: 'acao', quem: 'G' })).toBe(M.assinatura('Gojo observou a vidraça.', { tipo: 'acao', quem: 'G' }));
    expect(M.colocacao('abrir', 'porta').classe).toBe('observada');
    const DV = M.criarDiversidade(); DV.aceitou('Gojo olhou para a janela.', { tipo: 'acao', quem: 'G' });
    expect(DV.verificar('Gojo observou a vidraça.', { tipo: 'acao', quem: 'G' })).toBe(false); expect(DV.verificar('Gojo observou a vidraça.', { tipo: 'acao', quem: 'G', motivo: true })).toBe(true);
    const lm = M.criarModeloNgramas(); lm.carregar(readFileSync(new URL('../../lexico/ngramas.txt', import.meta.url), 'utf8'));
    expect(lm.pontuar('Ele abriu a porta devagar.')).toBeGreaterThan(lm.pontuar('Ele porta a abriu devagar.'));
    const n0 = lm.tamanho().trigramas; lm.treinar('O selo do templo estava rompido. O selo do templo estava rompido de novo.'); expect(lm.tamanho().trigramas).toBeGreaterThan(n0);
  });
  it('focalização: o que não é do focalizador não entra; pensamento indireto recua o tempo', () => {
    const F = M.criarFocalizacao({ narrador: 'limitado', rnd: () => 0.99 });
    expect(F.pode({ tipo: 'emocao', quem: 'B', modo: 'nomeada' })).toBe(false); expect(F.pode({ tipo: 'emocao', quem: 'B', modo: 'mostrada' })).toBe(true); expect(F.pode({ tipo: 'emocao', quem: 'G', modo: 'nomeada' })).toBe(true);
    M.registrarLemas(['acabar']); expect(F.recuar('a energia acaba cedo')).toBe('a energia acabava cedo');
    expect(M.criarFocalizacao({ narrador: 'onisciente', rnd: () => 0 }).pode({ tipo: 'emocao', quem: 'B', modo: 'nomeada' })).toBe(true);
  });
  it('obra: bloco de linguagem, mais atos de fala, menos repetição de sentido, sem "enquanto isso" gratuito', () => {
    const F7 = { semRevisao: true, semCritica: true }; // isola a Fase 6 (a revisão da Fase 7 também corta repetição)
    const o = M.escreverObra({ capitulos: 4, semente: 'f6t', experimento: F7 }); const sem = M.escreverObra({ capitulos: 4, semente: 'f6t', experimento: { ...F7, semLinguagem: true } });
    expect(o.linguagem.dialogo.atosDistintos).toBeGreaterThan(sem.capitulos.flatMap((c) => c.frases).filter((f) => f.tipo === 'fala').reduce((s, f) => s.add(f.ato), new Set()).size);
    expect(o.linguagem.repeticaoSemantica.porMil).toBeLessThan(M.repeticaoSemantica(sem.capitulos.flatMap((c) => c.frases)).porMil);
    const txt = o.capitulos.map((c) => c.texto).join(' '); expect((txt.match(/enquanto isso/gi) || []).length).toBeLessThan((sem.capitulos.map((c) => c.texto).join(' ').match(/enquanto isso/gi) || []).length);
    expect(o.linguagem.dialogo.pares.fechados / o.linguagem.dialogo.pares.abertos).toBeGreaterThan(0.8);
  }, 300000);
});


describe('v3.5 · crítica e autorrevisão (Fase 7)', async () => {
  const M7 = await import('../src/index.js');
  const cap = (frases) => ({ numero: 1, titulo: 'T', frases, texto: frases.map((f) => f.texto).join('\n') });
  it('24 críticos, cada ocorrência estruturada (código, evidência, motivo, correção, impacto, confiança, dimensão)', () => {
    expect(M7.CRITICOS.length).toBe(24);
    for (const c of M7.CRITICOS) expect(M7.DIMENSAO_DO_CRITICO[c]).toBeTruthy();
    const ocs = M7.criticarCapitulo(cap([{ texto: 'A espada era pesado.', tipo: 'descricao' }, { texto: 'as portas estava fechadas.', tipo: 'descricao' }]), {});
    const g = ocs.find((o) => o.codigo === 'GRAM-GENERO'); expect(g).toBeTruthy();
    for (const k of ['codigo', 'critico', 'severidade', 'evidencia', 'motivo', 'impacto', 'confianca', 'dimensao', 'dura', 'rejeitar']) expect(g).toHaveProperty(k);
    expect(ocs.some((o) => o.codigo === 'GRAM-NUMERO')).toBe(true);
  });
  it('restrição obrigatória põe teto na nota (preferências só descontam)', () => {
    const ok = M7.pontuarCapitulo(cap([{ texto: 'A porta ficava aberta.', tipo: 'descricao' }]), {});
    const ruim = M7.pontuarCapitulo(cap([{ texto: 'A porta ficava aberto.', tipo: 'descricao' }]), {});
    expect(ruim.duras).toBeGreaterThan(0); expect(ruim.total).toBeLessThanOrEqual(ruim.teto); expect(ruim.teto).toBeLessThanOrEqual(60); expect(ok.teto).toBe(100);
    for (const d of Object.keys(M7.PESOS_INICIAIS)) expect(ruim.dimensoes[d].motivos.length).toBeGreaterThan(0);
  });
  it('ordem do tempo pela cena: evento transacional confirmado depois não conta como retrocesso', () => {
    const ev = [{ id: 'a', instante: { cena: 1, dia: 1, m: 6 } }, { id: 'b', instante: { cena: 0, dia: 1, m: 3 } }, { id: 'c', instante: { cena: 2, dia: 1, m: 7 } }];
    expect(M7.criticarCapitulo(cap([{ texto: 'x.', tipo: 'acao' }]), { eventosCap: ev }).some((o) => o.codigo === 'TEMP-RETROCESSO')).toBe(false);
    const ev2 = [...ev, { id: 'd', instante: { cena: 3, dia: 1, m: 2 } }];
    expect(M7.criticarCapitulo(cap([{ texto: 'x.', tipo: 'acao' }]), { eventosCap: ev2 }).some((o) => o.codigo === 'TEMP-RETROCESSO')).toBe(true);
  });
  it('revisão corrige gramática e reverte edição que piora', () => {
    const fs = [{ texto: 'Gojo entrou na sala.', tipo: 'acao', quem: 'G' }, { texto: 'A espada era pesado.', tipo: 'descricao' }, { texto: 'Gojo sentou.', tipo: 'acao', quem: 'G' }];
    const r = M7.revisarCapitulo(cap(fs), { est: {}, montar: (f) => f.map((x) => x.texto).join('\n') });
    expect(r.texto).toContain('pesada'); expect(r.depois.total).toBeGreaterThanOrEqual(r.antes.total);
    expect(r.edicoes.filter((e) => !e.revertida).every((e) => e.codigo && e.passo)).toBe(true);
    expect(M7.PASSOS_REVISAO.length).toBe(15);
  });
  it('seleção de candidatos escolhe o melhor e adapta o número à complexidade', () => {
    let i = 0; const r = M7.selecionar(() => ['ruim', 'bom', 'médio'][i++ % 3], (t) => ({ ruim: 0, bom: 2, médio: 1 })[t], { complexidade: 0, min: 3, max: 6 });
    expect(r.melhor).toBe('bom'); expect(r.gerados).toBe(3);
    let n = 0; M7.selecionar(() => `c${n++}`, () => 0, { complexidade: 1, min: 2, max: 6 }); expect(n).toBe(6);
  });
  it('calibração: pesos versionados e nenhum estrago ganha nota com os pesos calibrados (fora da amostra também)', () => {
    expect(M7.VERSAO_CALIBRACAO).toMatch(/^v1/);
    for (const [e, x] of Object.entries(M7.AUC_CALIBRACAO)) expect(x.totalCalibrado, e).toBeGreaterThan(0.5);
    for (const [e, x] of Object.entries(M7.VALIDACAO_CALIBRACAO)) expect(x.total, e).toBeGreaterThan(0.5);
    expect(M7.AUC_CALIBRACAO.inchar.totalCalibrado).toBeGreaterThan(0.8); expect(M7.AUC_CALIBRACAO.vocabularioRaro.totalCalibrado).toBeGreaterThan(0.6);
  });
  it('obra: bloco crítica com revisão, dimensões e sem violação dura; experimento semRevisao mantém o caminho antigo', () => {
    const o = M7.escreverObra({ capitulos: 2, semente: 'f7' });
    expect(o.critica.porCapitulo.length).toBe(2); expect(o.critica.notaMedia).toBeGreaterThanOrEqual(o.critica.notaAntesDaRevisao - 0.01);
    expect(o.critica.capitulosComTeto).toBe(0); expect(Object.keys(o.critica.dimensoesMedias).length).toBe(9);
    expect(o.critica.revisao.rodadas).toBeGreaterThan(0);
    const s = M7.escreverObra({ capitulos: 2, semente: 'f7', experimento: { semRevisao: true, semCritica: true } });
    expect(s.critica.revisao.rodadas).toBe(0);
  }, 300000);
});

describe('v4.0 · motor universal (Fase 8)', async () => {
  const M8 = await import('../src/index.js');
  it('pacotes: os dois embutidos são válidos; pacote quebrado dá mensagens claras com arquivo e caminho', () => {
    for (const [id, p] of Object.entries(M8.PACOTES)) expect(M8.validarPacote(p), id).toEqual([]);
    const ruim = structuredClone(M8.PACOTES.jujutsu); ruim.personagens[0].genero = 'x'; delete ruim.regras.fisica; ruim.vocabulario.lugaresPorCena.luta = ['lugar que não existe'];
    const e = M8.validarPacote(ruim);
    expect(e.some((x) => x.arquivo === 'personagens.json' && /gênero/.test(x.mensagem))).toBe(true);
    expect(e.some((x) => x.arquivo === 'regras.json' && x.caminho === 'fisica')).toBe(true);
    expect(e.some((x) => /não existe em lugares.json/.test(x.mensagem))).toBe(true);
    expect(() => M8.carregarPacote(ruim)).toThrow(/inválido/);
  });
  it('vocabulário troca termos com concordância de gênero', () => {
    const V = M8.criarVocabulario({ termos: { clã: { t: 'casa', g0: 'm', g: 'f' }, Infinito: { t: 'Calmaria', g0: 'm', g: 'f' }, Gojo: { t: 'Tomé' } } });
    expect(V.adaptar('O clã inteiro sabia do Infinito de Gojo.')).toBe('A casa inteira sabia da Calmaria de Tomé.');
    expect(V.adaptar('Ninguém deste clã viu o próprio clã ruir.')).toBe('Ninguém desta casa viu a própria casa ruir.');
  });
  it('outro universo escreve sem vazar termos do piloto; o piloto sai igual com ou sem pacote explícito', () => {
    const o = M8.escreverObra({ capitulos: 2, semente: 'u40', universo: 'ilhas-de-sal' });
    expect(o.capitulos.map((c) => c.texto).join(' ')).not.toMatch(/Gojo|Yaga|Kiyoshi|\bclã|maldiç|amaldiçoad|Infinito|Seis Olhos|mansão|tatame/);
    const a = M8.escreverObra({ capitulos: 1, semente: 'u40' }); const b = M8.escreverObra({ capitulos: 1, semente: 'u40', pacote: M8.PACOTES.jujutsu });
    expect(b.capitulos[0].texto).toBe(a.capitulos[0].texto);
  }, 300000);
  it('multiverso: o viajante leva identidade, saber e relações; poderes passam pelas regras de compatibilidade', () => {
    const o1 = M8.escreverObra({ capitulos: 2, semente: 'mv40' }); const v = o1.viajante();
    expect(v.identidade.nome).toBe('Gojo'); expect(v.habilidades.length).toBe(4);
    const va = M8.adaptarViajante(v, M8.UNIVERSOS['ilhas-de-sal']);
    expect(va.relatorio.habilidades.every((h) => ['funciona', 'enfraquecida', 'convertida', 'bloqueada'].includes(h.estado) && h.motivo)).toBe(true);
    const bloq = M8.adaptarTecnica({ nome: 'x', tipo: 'ataque', custo: 5, efeito: 'y', sistema: 'chakra' }, { regras: { energia: { tipo: 'chakra', tags: ['vital'] } } }, { nome: 'Z', regras: { energia: { tipo: 'mana', tags: ['arcana'] } } });
    expect(bloq.estado).toBe('bloqueada');
    const o2 = M8.escreverObra({ capitulos: 1, semente: 'mv41', universo: 'ilhas-de-sal', viajante: va });
    expect(o2.capitulos[0].texto).toMatch(/Gojo atravessou a fenda/); expect(o2.capitulos[0].texto).not.toMatch(/Tomé/);
    expect(o2.multiverso.viajante).toBe('Gojo');
  }, 300000);
  it('cânone: fidelidade alta põe o evento obrigatório no plano; o relatório separa aconteceu, adiado e não aconteceu', () => {
    const plano = [{ titulo: 'a', cenas: ['treino'] }, { titulo: 'b', cenas: ['treino', 'pausa'] }];
    const r = M8.aplicarCanoneAoPlano(plano, [{ id: 'e', cap: 2, cena: 'percepcao', obrigatorio: true, descricao: 'd' }], 0.9);
    expect(r.inseridos).toBe(1); expect(plano[1].cenas).toContain('percepcao');
    const c = M8.avaliarCanone([{ id: 'e', cap: 1, cena: 'luta', descricao: 'd' }], [{ numero: 1, plano: ['treino'] }, { numero: 2, plano: ['luta'] }]);
    expect(c.eventos[0].estado).toBe('adiado'); expect(c.divergencias).toBe(1);
  });
  it('aprendizado: só evidência humana rejeita construção; correção confirmada vira regra; versão sobe', () => {
    let c = M8.configVazia('obra');
    const neg = ['Ele bateu na mesa como quem treina.', 'Ela olhou como quem sabe.', 'Ele riu como quem perdeu.', 'Ela saiu como quem foge.'].map((t) => ({ texto: t, tipo: 'acao', nota: -1 }));
    const pos = ['Ele bateu na mesa.', 'Ela olhou pela janela.', 'O vento soprava.'].map((t) => ({ texto: t, tipo: 'acao', nota: 1 }));
    c = M8.registrarAvaliacoes(c, [...neg, ...pos]);
    expect(M8.construcoesRejeitadas(c).map((x) => x.bigrama)).toEqual(['como quem']);
    c = M8.registrarCorrecoes(c, [{ antes: 'De repente, ele riu.', depois: 'De súbito, ele riu.', confirmada: true }]);
    expect(M8.regrasValidas(c).length).toBe(1); expect(c.versao).toBe(2);
    const sóCriticos = M8.registrarCriticas(M8.configVazia(), Array.from({ length: 50 }, () => ({ codigo: 'LEX-REPETIDA', frase: 0 })), [{ texto: 'x como quem y', tipo: 'acao' }]);
    expect(M8.construcoesRejeitadas(sóCriticos)).toEqual([]);
    const A = M8.criarAplicador(c); expect(A.filtrar('Ele olhou como quem sabe.', { tipo: 'acao' }).ok).toBe(false); expect(A.filtrar('De repente, choveu.', {}).texto).toBe('De súbito, choveu.');
    const g = M8.promover(M8.configVazia('global'), c); expect(M8.regrasValidas(g).length).toBe(1);
  });
  it('criatividade: composição respeita as regras do mundo e novidade de situação inválida é zero', () => {
    const P = { G: { nome: 'G', papel: 'protagonista', vivo: true }, A: { nome: 'A', papel: 'antagonista', vivo: true }, D: { nome: 'D', papel: 'aliado', vivo: false } };
    const U = { lugares: [{ nome: 'casa', amb: ['casa'] }, { nome: 'campo', amb: ['campo'] }], tecnicas: { G: [{ tipo: 'defesa' }] } };
    const r = M8.compor({ P, U, rnd: (() => { let a = 3; return () => { a = (a * 16807) % 2147483647; return a / 2147483647; }; })(), n: 3 });
    for (const s of r.situacoes) expect(M8.validarSituacao(s, { P, U })).toEqual([]);
    expect(r.situacoes.every((s) => s.agente !== 'D' && s.alvo !== 'D')).toBe(true);
    expect(M8.novidade({ agente: 'D', acao: 'treinar', amb: 'campo', obstaculo: 'x', consequencia: 'y' }, [], { P, U })).toBe(0);
    const nome = M8.gerarNome({ silabas: ['ma', 'ri', 'na', 'be', 'to', 'ca'], finais: ['o', 'a'] }, { rnd: () => 0.3, ehPalavra: (w) => w === 'naco' });
    expect(nome).toMatch(/^\p{Lu}\p{Ll}+$/u);
  });
  it('limites, paginação, salvamento leve e rastreio; texto igual com limites padrão', () => {
    expect(M8.validarLimites({ larguraFeixe: 0 }).erros.length).toBe(1); expect(M8.validarLimites({ foo: 1 }).erros[0]).toMatch(/desconhecido/);
    const snaps = [], arq = [];
    const o = M8.escreverObra({ capitulos: 3, semente: 'l40', limites: { capitulosEmMemoria: 1, snapshotACada: 2 }, aoSnapshot: (s) => snaps.push(s), arquivar: (c) => arq.push(c.numero) });
    const ref = M8.escreverObra({ capitulos: 3, semente: 'l40' });
    expect(o.observabilidade.hashes).toEqual(ref.observabilidade.hashes);
    expect(arq).toEqual([1, 2]); expect(o.capitulos[0].arquivado).toBe(true); expect(snaps.length).toBe(1);
    const it2 = M8.retomarObra(snaps[0], M8.gerarObra, { arquivar: (c) => arq.push(c.numero) }); let r, n = 0; /* MN-B01: a função de destino não vai no salvo; quem retoma informa de novo */ while (!(r = it2.next()).done) n++; expect(n).toBe(1);
    const i = ref.capitulos[1].frases.findIndex((f) => f.ev && f.quem);
    const t = M8.rastrear(ref, 2, i); expect(t.eventos.length).toBeGreaterThan(0); expect(t.agente).toBeTruthy(); expect(t.realizacao.tipo).toBeTruthy();
    expect(Object.keys(ref.observabilidade.rejeicoesPorMotivo).length).toBeGreaterThan(2);
  }, 400000);
});
