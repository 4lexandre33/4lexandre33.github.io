// v4.33 · P04-E: memória do leitor — o que a narração contou, repetição sem finalidade e recontextualização
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

const fato = (F, quem = null, estado = 'conhecido') => ({ chave: 'fato:' + F, tipo: 'fato', estado, texto: F, quem });
const o = M.escreverObra({ capitulos: 8, semente: 'leitor', palavras: 900 });

describe('P04-E', () => {
  it('modelo do leitor: fatos conhecidos, sugeridos, pistas e perguntas', () => {
    const a = M.analisarLeitor(o); const L = a.memoria;
    expect(a.frasesComInfo).toBeGreaterThan(80);
    // cada informação narrada fica registrada, com a frase em que o leitor a recebeu
    o.capitulos.forEach((c, k) => c.frases.forEach((f, i) => { for (const u of M.unidadesDaFrase(f, o.nucleoAPI)) { const x = L.unidade(u.chave); expect(x, u.chave).toBeTruthy(); expect(x.primeira.cap * 1000 + x.primeira.i).toBeLessThanOrEqual((k + 1) * 1000 + i); } }));
    // estados: o que se afirmou sem prova é sugerido; o que se viu é conhecido; pista e pergunta
    const N = M.criarNucleo({ personagens: { A: { nome: 'Ana' }, B: { nome: 'Bia' } } }); N.definirInstante({ cap: 1, cena: 0 });
    const m = N.emitir('mentir', { agente: 'B', paciente: 'A', fato: 'o barco afundou', falso: 'o barco partiu' }); const s = N.emitir('saber', { agente: 'A', fato: 'o cofre está vazio' });
    const R = M.criarMemoriaDoLeitor();
    R.narrar(M.unidadesDaFrase({ texto: '— O barco partiu — disse Bia.', tipo: 'fala', ev: [m] }, N), { cap: 1, i: 0 });
    R.narrar(M.unidadesDaFrase({ texto: 'Ana viu que o cofre estava vazio.', tipo: 'acao', ev: [s] }, N), { cap: 1, i: 1 });
    R.narrar(M.unidadesDaFrase({ texto: 'Havia areia molhada no sapato dele.', tipo: 'pista', fonte: 'pista do porto' }, N), { cap: 1, i: 2 });
    R.narrar(M.unidadesDaFrase({ texto: '— Quem abriu a porta?', tipo: 'fala', ato: 'perguntar' }, N), { cap: 1, i: 3 });
    expect(R.unidade('fato:o barco partiu').estado).toBe('sugerido'); expect(R.unidade('fato:o cofre está vazio').estado).toBe('conhecido');
    expect(R.estado()).toMatchObject({ conhecidos: 1, sugeridos: 1, pistas: 1, perguntas: 1 });
    expect(R.unidade('fato:o cofre está vazio').primeira).toEqual({ cap: 1, i: 1 });
  }, 240000);
  it('repetição de informação sem finalidade detectada', () => {
    const L = M.criarMemoriaDoLeitor();
    expect(L.narrar([fato('o mapa é falso', 'Ana')], { cap: 1, i: 0, cena: 0 }).novos).toEqual(['fato:o mapa é falso']);
    const mesmaCena = L.narrar([fato('o mapa é falso', 'Ana')], { cap: 1, i: 3, cena: 0 }).repetidos[0]; expect(mesmaCena.finalidade).toBe('conversa em curso');
    const aprende = L.narrar([fato('o mapa é falso', 'Bia')], { cap: 2, i: 0, cena: 1 }).repetidos[0]; expect(aprende.finalidade).toBe('personagem aprende'); expect(aprende.penalidade).toBe(0);
    const ruim = L.narrar([fato('o mapa é falso', 'Ana')], { cap: 3, i: 5, cena: 2 }); // ninguém aprende, o leitor lembra bem: reexplicação
    expect(ruim.repetidos[0].finalidade).toBeNull(); expect(ruim.penalidade).toBeGreaterThan(0.9);
    const longe = L.narrar([fato('o mapa é falso', 'Ana')], { cap: 400, i: 0, cena: 0 }).repetidos[0]; expect(longe.finalidade).toBe('recontextualização'); expect(longe.penalidade).toBe(0);
    L.narrar([fato('o barco partiu', null, 'sugerido')], { cap: 1, i: 1 }); expect(L.narrar([fato('o barco partiu', null, 'conhecido')], { cap: 2, i: 1 }).repetidos[0].finalidade).toBe('mudança de estado');
    // penalidade maior quanto mais fresca a lembrança
    const P = M.criarMemoriaDoLeitor(); P.narrar([fato('x')], { cap: 1, cena: 0 }); const cedo = P.narrar([fato('x')], { cap: 2, cena: 1 }).penalidade;
    const Q = M.criarMemoriaDoLeitor(); Q.narrar([fato('x')], { cap: 1, cena: 0 }); const tarde = Q.narrar([fato('x')], { cap: 40, cena: 1 }).penalidade; expect(cedo).toBeGreaterThan(tarde);
    // na obra: as reexplicações aparecem com a frase, a primeira narração e a penalidade do capítulo
    const a = M.analisarLeitor(o); expect(a.repeticoes.comFinalidade).toBeGreaterThan(0);
    expect(a.penalidadeTotal).toBeCloseTo(a.porCapitulo.reduce((s, x) => s + x.penalidade, 0), 2);
    for (const e of a.exemplos) { expect(e.desde.cap).toBeLessThanOrEqual(e.cap); expect(o.capitulos[e.cap - 1].frases[e.i].texto).toBe(e.texto); }
    console.log('leitor na obra:', a.repeticoes, 'penalidade', a.penalidadeTotal, a.porCapitulo.map((x) => x.repeticoesSemFinalidade).join(','));
  }, 240000);
  it('informação esquecível e recontextualização', () => {
    const L = M.criarMemoriaDoLeitor();
    L.narrar([{ chave: 'fato:Ana jurou voltar ao farol', tipo: 'fato', estado: 'conhecido', texto: 'Ana jurou voltar ao farol' }], { cap: 1, i: 4 });
    L.narrar([{ chave: 'fato:a chave ficou com Caio', tipo: 'fato', estado: 'conhecido', texto: 'a chave ficou com Caio' }], { cap: 1, i: 9 });
    L.narrar([{ chave: 'fato:a chave ficou com Caio', tipo: 'fato', estado: 'conhecido', texto: 'a chave ficou com Caio' }], { cap: 280, i: 2 }); // reforçado perto do uso
    for (let c = 2; c <= 300; c++) L.narrar([{ chave: 'acontecimento:' + c, tipo: 'acontecimento', estado: 'conhecido', texto: 'treino ' + c }], { cap: c, i: 0 });
    const u = L.usar('fato:Ana jurou voltar ao farol', 301); // 300 capítulos depois: o leitor esqueceu
    expect(u.relembrar).toBe(true); expect(u.lembrete).toMatchObject({ texto: 'Ana jurou voltar ao farol', primeira: { cap: 1, i: 4 }, capitulosDesde: 300 });
    expect(L.usar('fato:a chave ficou com Caio', 301).relembrar).toBe(false); // reforçado: não precisa
    expect(L.usar('fato:Ana jurou voltar ao farol', 10).relembrar).toBe(false); // logo depois: não precisa
    expect(L.planejarLembretes(['fato:a chave ficou com Caio', 'fato:Ana jurou voltar ao farol', 'fato:nunca narrado'], 301).map((x) => x.texto)).toEqual(['Ana jurou voltar ao farol']);
    // depois de relembrado, o fato volta a estar fresco
    L.narrar([{ chave: 'fato:Ana jurou voltar ao farol', tipo: 'fato', estado: 'conhecido', texto: 'Ana jurou voltar ao farol' }], { cap: 301, i: 0 }); expect(L.usar('fato:Ana jurou voltar ao farol', 302).relembrar).toBe(false);
    // o que foi narrado mais vezes e o que importa mais dura mais
    const R = M.criarMemoriaDoLeitor(); R.narrar([{ chave: 'pista:a', tipo: 'pista', estado: 'pista', texto: 'a' }, { chave: 'acontecimento:b', tipo: 'acontecimento', estado: 'conhecido', texto: 'b' }], { cap: 1 });
    expect(R.retencao('pista:a', 60)).toBeGreaterThan(R.retencao('acontecimento:b', 60));
  });
});
