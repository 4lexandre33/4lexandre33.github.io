// Programa CA · fase B (gatilhos em níveis)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
const L = () => M.catalogoDeGatilhos();
/* gatilhos G3/G4 de exemplo (as franquias reais entram na fase D com os seus) */
const EXTRAS = [
  { id: 'naruto:portador-de-bijuu-morre', nivel: 3, universo: 'naruto', nome: 'o portador de uma besta com caudas morre', def: 'quando o jinchūriki morre, a besta selada nele se solta ou morre junto', pais: ['poder-selado-dentro', 'perda'] },
  { id: 'naruto:morte-de-jiraiya', nivel: 4, universo: 'naruto', nome: 'Jiraiya morre contra Pain', def: 'o mestre de Naruto morre investigando a Akatsuki em Amegakure', pais: ['mestre-se-sacrifica'] },
  { id: 'naruto:massacre-uchiha', nivel: 4, universo: 'naruto', nome: 'massacre do clã Uchiha', def: 'Itachi mata o próprio clã numa noite, poupando o irmão', pais: ['massacre-da-familia', 'traicao-de-amigo'] },
  { id: 'one-piece:execucao-de-ace', nivel: 4, universo: 'one-piece', nome: 'execução de Ace em Marineford', def: 'a Marinha anuncia a execução pública do irmão de Luffy', pais: ['irmao-executado'] },
  { id: 'one-piece:sacrificio-protegendo-o-bando', nivel: 3, universo: 'one-piece', nome: 'um mais velho cai protegendo os jovens do bando', def: 'um pirata veterano se põe entre o inimigo e os mais novos', pais: ['mestre-se-sacrifica'] },
  { id: 'demon-slayer:pilar-cai-em-combate', nivel: 3, universo: 'demon-slayer', nome: 'um Pilar cai protegendo os mais novos', def: 'um dos caçadores mais fortes morre segurando um demônio de alto escalão', pais: ['mestre-se-sacrifica', 'pilares-ou-elite'] },
];
const U = { naruto: { id: 'naruto', generos: ['batalha', 'ninja'], tags: ['energia', 'magia'] }, op: { id: 'one-piece', generos: ['piratas', 'aventura', 'batalha'], tags: [] }, ds: { id: 'demon-slayer', generos: ['cacadores-de-demonios', 'batalha'], tags: [] }, spy: { id: 'spy-x-family', generos: ['espionagem', 'comedia'], tags: [] } };
describe('CA-B', () => {
  it('CA-B01 pai sempre de nível menor, sem ciclo, todo gatilho de nível 1 a 4 chega a um G0', () => {
    expect(M.NIVEIS_GATILHO.map((n) => n.nivel)).toEqual([0, 1, 2, 3, 4, 5]);
    expect(M.validarCatalogoGatilhos([...L(), ...EXTRAS])).toEqual({ ok: true, erros: [] });
    const ciclo = [...L(), { id: 'x:a', nivel: 3, universo: 'x', nome: 'a', def: 'a', pais: ['x:b'] }, { id: 'x:b', nivel: 3, universo: 'x', nome: 'b', def: 'b', pais: ['x:a'] }];
    const e = M.validarCatalogoGatilhos(ciclo).erros.join(); expect(e).toMatch(/não está num nível acima/); expect(e).toMatch(/ciclo|não chega/);
    expect(M.validarCatalogoGatilhos([...L(), { id: 'orfao', nivel: 1, nome: 'o', def: 'o', pais: [] }]).erros.join()).toMatch(/orfao: nível 1 sem pai/);
    expect(M.validarCatalogoGatilhos([...L(), { id: 'y:z', nivel: 4, universo: 'y', nome: 'z', def: 'z', pais: ['inexistente'] }]).erros.join()).toMatch(/pai inexistente/);
    expect(M.validarCatalogoGatilhos([...L(), { id: 'semprefixo', nivel: 4, universo: 'y', nome: 'z', def: 'z', pais: ['perda'] }]).erros.join()).toMatch(/precisa começar por "y:"/);
    expect(() => M.criarCatalogoGatilhos({ extras: [{ id: 'q', nivel: 9, nome: 'q', def: 'q', pais: ['perda'] }] })).toThrow(/inválido/);
  });
  it('CA-B02 pelo menos 16 primitivos, cada um com todos os campos', () => {
    const g0 = L().filter((g) => g.nivel === 0); expect(g0.length).toBeGreaterThanOrEqual(16);
    for (const g of g0) for (const c of ['avaliacoes', 'fontes', 'desejos', 'objetivos', 'conflitos', 'consequencias']) expect(g[c].length, `${g.id}.${c}`).toBeGreaterThan(0);
    for (const g of g0) expect(Object.keys(g.desfechos).sort()).toEqual(['nao', 'naoEPior', 'sim', 'simMas']);
    const semCampo = L().map((g) => (g.id === 'perda' ? { ...g, avaliacoes: [] } : g)); expect(M.validarCatalogoGatilhos(semCampo).erros.join()).toMatch(/perda: primitivo sem avaliacoes/);
    /* os ids dos primitivos que a cadeia narrativa usa existem */
    const ids = new Set(g0.map((g) => g.id)); for (const p of ['perda', 'ameaca', 'encontro', 'revelacao', 'mudancaDeStatus', 'obrigacao', 'privacao', 'oportunidade']) expect(ids.has(p)).toBe(true);
  });
  it('CA-B03 pelo menos 150 gatilhos ligados a G0', () => {
    const C = M.criarCatalogoGatilhos(); const g1 = L().filter((g) => g.nivel === 1); expect(g1.length).toBeGreaterThanOrEqual(150);
    for (const g of g1) { expect(g.pais.every((p) => C.obter(p).nivel === 0), g.id).toBe(true); expect(g.objetivos.length).toBeGreaterThan(0); }
    const h = C.herdar('morte-do-mentor'); expect(h.primitivos).toEqual(expect.arrayContaining(['perda', 'chamado'])); expect(h.avaliacoes).toContain('tristeza'); expect(h.desfechos.naoEPior).toBeTruthy();
  });
  it('CA-B04 pelo menos 120 gatilhos ligados a G1', () => {
    const C = M.criarCatalogoGatilhos(); const g2 = L().filter((g) => g.nivel === 2); expect(g2.length).toBeGreaterThanOrEqual(120);
    for (const g of g2) expect(g.pais.some((p) => C.obter(p).nivel === 1), g.id).toBe(true);
    const generos = new Set(g2.flatMap((g) => g.generos)); for (const x of ['transmigracao', 'reencarnacao', 'isekai', 'insercao', 'regressao', 'crossover', 'batalha', 'mecha', 'horror-sobrevivencia', 'jogo-mortal', 'monstros-parceiros', 'duelo-de-cartas', 'espionagem', 'romance']) expect(generos.has(x), x).toBe(true);
  });
  it('CA-B05 um gatilho G4 de uma franquia vira um G3 ou G4 compatível de outra; nada incompatível é sugerido', () => {
    const C = M.criarCatalogoGatilhos({ extras: EXTRAS });
    expect(C.generalizar('naruto:morte-de-jiraiya')).toEqual(['mestre-se-sacrifica']);
    expect(C.primitivos('naruto:morte-de-jiraiya')).toEqual(expect.arrayContaining(['perda']));
    const t = C.transpor('naruto:morte-de-jiraiya', U.ds); expect(t.via).toBe('mestre-se-sacrifica'); expect(t.candidatos[0]).toBe('demon-slayer:pilar-cai-em-combate');
    const t2 = C.transpor('naruto:morte-de-jiraiya', U.op); expect(t2.candidatos).toContain('one-piece:sacrificio-protegendo-o-bando'); expect(t2.candidatos.every((c) => !c.startsWith('naruto:') && !c.startsWith('demon-slayer:'))).toBe(true);
    /* nada incompatível: num universo de espionagem não aparecem tropos de batalha nem G3/G4 de outros universos */
    const s = C.sugerir({ universo: U.spy, a: 'perda' }); const todos = Object.values(s).flat();
    for (const id of todos) { const g = C.obter(id); if (g.nivel >= 3) expect(g.universo).toBe('spy-x-family'); if (g.nivel === 2) expect(g.generos.some((x) => U.spy.generos.includes(x)), id).toBe(true); }
    expect(C.concretizar('perda', U.naruto)).toContain('naruto:massacre-uchiha');
    expect(C.concretizar('perda', U.op)).not.toContain('naruto:massacre-uchiha');
    const i = C.instanciar('naruto:morte-de-jiraiya', { quem: ['Jiraiya', 'Naruto'], onde: 'Amegakure', quando: { cap: 37 } }); expect(i).toMatchObject({ nivel: 5, de: 'naruto:morte-de-jiraiya', onde: 'Amegakure' });
  });
  it('CA-B06 opção desligada: textos de controle idênticos; ligada: todo evento motivado tem gatilho com nível', async () => {
    const base = { universo: 'jujutsu', semente: 'ca-b06', capitulos: 2, palavras: 1200 };
    const a = M.escreverObra(base); const b = M.escreverObra({ ...base, gatilhosCatalogo: true });
    expect(b.capitulos.map((c) => c.texto)).toEqual(a.capitulos.map((c) => c.texto)); expect(a.gatilhos).toBeUndefined();
    const motivados = b.nucleoAPI.eventos.filter((e) => e.papeis?.objetivo); expect(motivados.length).toBeGreaterThan(0);
    expect(b.gatilhos).toHaveLength(motivados.length);
    const porEv = new Map(b.gatilhos.map((g) => [g.evento, g])); const C = M.criarCatalogoGatilhos();
    for (const e of motivados) { const g = porEv.get(e.id); expect(g, e.id).toBeTruthy(); expect(C.obter(g.gatilho).nivel).toBe(g.nivel); expect(g.nivel).toBeGreaterThanOrEqual(0); expect(g.nivel).toBeLessThanOrEqual(5); }
    /* com os gatilhos da franquia o texto também não muda; sem marco canônico, o registro fica no primitivo (não adivinha) */
    const { carregarFranquia } = await import('../../tools/canone/lib-canone.mjs'); const F = carregarFranquia('jujutsu-kaisen');
    const c = M.escreverObra({ ...base, gatilhosCatalogo: { extras: M.listaDoCanone(F, 'gatilhos') } });
    expect(c.capitulos.map((x) => x.texto)).toEqual(a.capitulos.map((x) => x.texto));
    for (const g of c.gatilhos) expect(g.nivel).toBe(0);
  }, 300000);
});

