// v4.83 · P07-G-01 (seção 71): tema principal e motivos recorrentes pesam nas escolhas, sem obrigar a menção
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
import { criarNarrativa } from '../../engine/src/narrativa.js';
import { PERFIS } from '../../engine/src/perfis-piloto.js';

describe('temas e motivos', () => {
  it('tema principal e motivos influenciam escolhas sem menção forçada', () => {
    // o tema sai do perfil (necessidade e mentira do protagonista); o manifesto pode declarar outro
    const T = M.criarTemas({ perfil: PERFIS.G, rnd: () => 0.5 });
    expect(T.principal).toBe('confianca'); expect(T.secundarios).toEqual(['liberdade', 'poder']);
    expect(M.criarTemas({ perfil: PERFIS.G, declarados: { principal: 'verdade' } }).principal).toBe('verdade');
    expect(T.afinidade('alianca')).toBe(1); expect(T.afinidade('decisao')).toBe(0.5); expect(T.afinidade('luta')).toBe(0.3);

    // planejador: sem fome, nenhuma sugestão; dois capítulos sem cena do tema → a cena alinhada vira um método e ganha a disputa
    T.registrarPlano(1, ['treino', 'pausa', 'interior', 'pausa']);
    expect(T.sugerir(2, ['treino', 'pausa', 'pausa'])).toBeNull(); // um capítulo só: ainda sem fome
    T.registrarPlano(2, ['luta', 'interior', 'conversa']);
    const s = T.sugerir(3, ['investigacao', 'conversa', 'interior', 'interior', 'pausa']);
    expect(s).toEqual({ tipo: 'alianca', peso: 1, tema: 'confianca' });
    expect(T.sugerir(3, ['alianca', 'pausa'])).toBeNull(); // o tema já está no capítulo: nada a acrescentar
    const NI = criarNarrativa({ nCap: 20, rnd: () => 0.5 }); const NJ = criarNarrativa({ nCap: 20, rnd: () => 0.5 });
    const cenas = ['investigacao', 'conversa', 'interior', 'interior', 'pausa', 'pausa'];
    const sem = NI.planejarCapitulo(3, { cenas, central: 'investigacao' }); const com = NJ.planejarCapitulo(3, { cenas, central: 'investigacao', tema: s });
    expect(sem.cenas).not.toContain('alianca'); expect(com.metodo).toBe('tema: alianca'); expect(com.cenas).toContain('alianca');
    expect(com.alternativas.some((a) => a.metodo === 'do arco')).toBe(true); // o método do tema disputou com o do arco
    T.registrarPlano(3, com.cenas, com.metodo); expect(T.fome(4)).toBe(0); expect(T.exportar().metodosTema).toEqual([3]);

    // pensamento: o assunto alinhado ganha peso (mais uma cópia), os outros continuam na lista
    const pens = ['meta', 'identidade', 'poder', 'medo'];
    const pesada = T.pesarPensamentos(pens); for (const x of pens) expect(pesada).toContain(x);
    expect(pesada.filter((x) => x === 'amizade').length).toBe(1); expect(pesada.length).toBe(pens.length + 1);
    expect(M.criarTemas({ perfil: PERFIS.G, declarados: { principal: 'poder' } }).pesarPensamentos(pens).filter((x) => x === 'poder').length).toBe(2);

    // motivo recorrente: só em cena que comporta, espaçado (3 capítulos), sem repetir frase; o polo segue a crença falsa
    const R = M.criarTemas({ perfil: PERFIS.G, rnd: () => 0 });
    expect(R.motivo(1, 'luta', 8, 'Gojo')).toBeNull();
    const m1 = R.motivo(1, 'interior', 8, 'Gojo'); expect(m1.polo).toBe('neg'); R.registrarMotivo(1, 'interior', m1);
    expect(R.motivo(2, 'interior', 8, 'Gojo')).toBeNull(); expect(R.motivo(3, 'pausa', 8, 'Gojo')).toBeNull();
    expect(R.motivo(4, 'conversa', 8, 'Gojo')).toBeNull(); // no meio do diálogo, não
    const m2 = R.motivo(4, 'pausa', 8, 'Gojo'); expect(m2.motivo).not.toBe(m1.motivo); expect(m2.texto).not.toBe(m1.texto); R.registrarMotivo(4, 'pausa', m2); // circula entre as imagens
    const m3 = R.motivo(7, 'interior', 2, 'Gojo'); expect(m3.polo).toBe('pos'); expect(m3.texto).toMatch(/Gojo|ele/);
    expect(M.criarTemas({ perfil: null }).motivo(1, 'interior', 8)).toBeNull();
  });

  it('na obra: o tema aparece pelas escolhas, não por repetição', { timeout: 600000 }, () => {
    for (const universo of ['jujutsu', 'ilhas-de-sal']) {
      const o = M.escreverObra({ capitulos: 12, semente: 't1', universo, palavras: 1200, experimento: { motivoTema: true } });
      const d = M.escreverObra({ capitulos: 12, semente: 't1', universo, palavras: 1200 }); // padrão: tema no plano e no pensamento; motivos desligados
      expect(d.temas.motivos).toEqual([]); expect(d.capitulos.flatMap((c) => c.frases || []).some((f) => /^tema: motivo/.test(f.fonte || ''))).toBe(false);
      const T = o.temas; expect(T.principal.id).toBe('confianca'); expect(T.origem).toBe('perfil'); expect(T.capitulosPlanejados).toBe(12);
      // sem menção forçada: nem todo capítulo trabalha o tema, e a palavra do tema não toma a obra
      expect(T.capitulosComCenaDoTema).toBeGreaterThan(0); expect(T.capitulosComCenaDoTema).toBeLessThan(12);
      const s = M.escreverObra({ capitulos: 12, semente: 't1', universo, palavras: 1200, experimento: { semTema: true } });
      const nPal = (x) => x.capitulos.reduce((a, c) => a + (c.texto.match(/confi/gi) || []).length, 0);
      expect(nPal(o)).toBeLessThanOrEqual(Math.ceil(nPal(s) * 1.5)); // a palavra do tema não se multiplica
      // motivos: no máximo um por capítulo, com três de intervalo, e nunca a mesma frase duas vezes seguidas
      const mf = o.capitulos.flatMap((c, i) => (c.frases || []).filter((f) => /^tema: motivo/.test(f.fonte || '')).map((f) => ({ cap: i + 1, texto: f.texto })));
      expect(mf.length).toBeGreaterThan(0); expect(mf.length).toBe(T.motivos.length);
      for (const m of mf) expect(m.texto).not.toMatch(/confi|solid|sozinh/i); // o motivo mostra; não nomeia o tema
      for (let i = 1; i < mf.length; i++) { expect(mf[i].cap - mf[i - 1].cap).toBeGreaterThanOrEqual(3); expect(mf[i].texto).not.toBe(mf[i - 1].texto); }
      // o pensamento alinhado aparece, mas é minoria
      expect(T.pensamentos.alinhados).toBeGreaterThan(0); expect(T.pensamentos.alinhados / T.pensamentos.total).toBeLessThan(0.35);
      // sem o tema, nada disso acontece
      expect(s.temas).toBeNull(); expect(s.capitulos.flatMap((c) => c.frases || []).some((f) => /^tema:/.test(f.fonte || ''))).toBe(false);
    }
  });
  it('paralelismos e contrastes entre arcos', { timeout: 600000 }, () => {
    const h = (...fs) => fs.map(([cap, para]) => ({ campo: 'fase', cap, para }));
    const arco = (id, dono, tipo, titulo, estado, hist) => ({ id, dono, tipo, titulo, estado, historico: h(...hist) });
    const yaga = arco('a1', 'Gojo', 'relacional', 'conquistar a confiança de Yaga', 'resolvido', [[3, 'incidente'], [3, 'comprometimento'], [5, 'complicacao'], [9, 'escalada'], [12, 'climax'], [13, 'consequencia']]);
    const shoko = arco('a2', 'Gojo', 'relacional', 'conquistar a confiança de Shoko', 'resolvido', [[15, 'incidente'], [16, 'desenvolvimento'], [17, 'escalada'], [18, 'climax'], [19, 'resolucao']]);
    const geto = arco('a3', 'Geto', 'relacional', 'trazer Gojo para o lado dele', 'resolvido', [[4, 'incidente'], [6, 'complicacao'], [8, 'escalada'], [10, 'climax'], [11, 'resolucao']]);
    const kiyo = arco('a4', 'Kiyoshi', 'politico', 'controlar o herdeiro e, com ele, o clã', 'impossivel', [[2, 'incidente'], [14, 'climax'], [15, 'consequencia']]);
    const expor = arco('a5', 'Gojo', 'politico', 'expor o conselheiro diante do conselho', 'resolvido', [[16, 'incidente'], [20, 'climax'], [21, 'resolucao']]);
    const curto = arco('a6', 'Gojo', 'acao', 'fugir', 'resolvido', [[1, 'climax']]);
    // a forma de um arco: passos (abertura, tentativas, aperto, crise, momento decisivo, fecho) e desfecho
    expect(M.formaDoArco(yaga)).toEqual({ passos: 'ADEXF', desfecho: '+' }); expect(M.formaDoArco(kiyo)).toEqual({ passos: 'AXF', desfecho: '-' });
    expect(M.semelhancaForma('ADEXF', 'ADEXF')).toBe(1); expect(M.semelhancaForma('ADEXF', 'AXF')).toBe(0.6); expect(M.semelhancaForma('', 'AXF')).toBe(0);
    const ps = M.detectarParalelos([yaga, shoko, geto, kiyo, expor, curto], { tema: /confia/ });
    const de = (a, b) => ps.find((p) => (p.a === a && p.b === b) || (p.a === b && p.b === a));
    expect(de('a1', 'a2')).toMatchObject({ tipo: 'eco', semelhanca: 1 }); expect(de('a1', 'a2').razoes).toContain('mesmo tema'); // o mesmo dono, a mesma forma
    expect(de('a1', 'a3')).toMatchObject({ tipo: 'espelho', semelhanca: 1 }); // o rival passou pelo mesmo caminho
    expect(de('a4', 'a5')).toMatchObject({ tipo: 'contraste' }); // mesma forma, desfechos opostos
    expect(ps.some((p) => p.a === 'a6' || p.b === 'a6')).toBe(false); // arco curto demais não tem forma para rimar
    expect(de('a2', 'a4')).toBeUndefined(); // tipos e temas diferentes: nada
    expect(ps[0].forca).toBeGreaterThanOrEqual(ps[ps.length - 1].forca);
    expect(M.juntarTitulos('conquistar a confiança de Shoko', 'conquistar a confiança de Yaga')).toBe('conquistar a confiança de Shoko e a de Yaga');

    // o sistema: o par entra na fila quando o segundo arco tem desfecho; a reflexão é do protagonista, uma por arco, espaçada
    const PA = M.criarParalelos({ tema: /confia/, protagonista: 'G', nomeDe: (x) => (x === 'G' ? 'Gojo' : x) });
    const aberto = { ...shoko, estado: 'ativo', historico: shoko.historico.slice(0, 3) };
    PA.observar(17, [yaga, aberto, geto]); const r0 = PA.reflexao(17); expect(r0.par.tipo).toBe('espelho'); // Yaga e Geto já decididos
    PA.registrar(17, r0); expect(PA.reflexao(18)).toBeNull();
    PA.observar(19, [yaga, shoko, geto]); expect(PA.reflexao(19)).toBeNull(); // Yaga já foi contada; e só depois de quatro capítulos
    const P2 = M.criarParalelos({ tema: /confia/, protagonista: 'G', nomeDe: (x) => (x === 'G' ? 'Gojo' : x) });
    P2.observar(19, [yaga, shoko]); const r = P2.reflexao(19);
    expect(r.texto).toBe('Gojo se deu conta de que conquistar a confiança de Shoko e a de Yaga tinham sido, no fundo, a mesma história: o começo desconfiado, as tentativas, o aperto e, por fim, o acerto.');
    P2.registrar(19, r); expect(P2.exportar()).toMatchObject({ total: 1, porTipo: { eco: 1 }, contados: [{ cap: 19, tipo: 'eco', a: 'a1', b: 'a2' }] });

    // na obra: a detecção vale sempre (sem mudar o texto); a reflexão só no experimento, e uma por arco
    for (const universo of ['jujutsu', 'ilhas-de-sal']) {
      const o = M.escreverObra({ experimento: { coletivosNaTrama: false }, capitulos: 24, semente: 'r3', universo, palavras: 1500 });
      expect(o.paralelos.total).toBeGreaterThan(0); expect(o.paralelos.contados).toEqual([]);
      for (const p of o.paralelos.pares) expect(['eco', 'espelho', 'contraste']).toContain(p.tipo);
      expect(o.capitulos.flatMap((c) => c.frases || []).some((f) => /^paralelo/.test(f.fonte || ''))).toBe(false);
      const x = M.escreverObra({ capitulos: 24, semente: 'r3', universo, palavras: 1500, experimento: { coletivosNaTrama: false, reflexaoParalelos: true } });
      const fr = x.capitulos.flatMap((c) => (c.frases || []).filter((f) => /^paralelo entre arcos/.test(f.fonte || '')));
      expect(fr.length).toBe(x.paralelos.contados.length); expect(fr.length).toBeGreaterThan(0);
      const ids = x.paralelos.contados.flatMap((c) => [c.a, c.b]); expect(new Set(ids).size).toBe(ids.length);
    }
  });
});
