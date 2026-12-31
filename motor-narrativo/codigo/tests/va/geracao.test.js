import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import * as M from '../../engine/src/index.js';
const RAIZ = new URL('../../', import.meta.url).pathname;
const TONS = ['aventura', 'drama', 'terror', 'romance', 'misterio', 'comedia'];
const AMBS = ['fantasia', 'moderno', 'sobrenatural', 'ficcaoCientifica'];
import { lexicasDe, resolverLexico } from '../../engine/src/procedural/lexico-contextual.js';
import { validarMovimento } from '../../engine/src/procedural/escalas.js';
import { montarBloco, reservasDe } from '../../engine/src/procedural/montagem.js';
import { contarPalavrasCorpo } from '../../engine/src/contagem.js';
import { auditarVersatilidade, TEXTOS_GENERICOS } from '../../tools/procedural/relatorios-va.mjs';
describe('programa VA · fase B', () => {
  it('VA-B01 cada ambientação tem época, gerador de nomes por gênero, tipos de lugar e listas de objetos, veículos, criaturas, espécies, grupos, organizações, entidades, técnicas, eventos, títulos e recursos escritas com palavras próprias, e a ambientação sai da ficha ou do tom', () => {
    const tipos = ['objeto', 'veiculo', 'criatura', 'especie', 'grupo', 'organizacao', 'entidade', 'tecnica', 'evento', 'titulo', 'recurso'];
    for (const amb of AMBS) {
      const A = M.AMBIENTACOES[amb]; expect(['medieval', 'atual', 'futurista']).toContain(A.epoca);
      expect(A.nomes.silabas.length).toBeGreaterThan(5); expect((A.nomes.m || A.nomes.proprios.m).length).toBeGreaterThan(1); expect((A.nomes.f || A.nomes.proprios.f).length).toBeGreaterThan(1);
      expect(new Set(A.lugares.map((l) => l.papel))).toEqual(new Set(['habitado', 'selvagem', 'sagrado', 'passagem']));
      for (const t of tipos) expect(Array.isArray(A.coisas[t]), amb + ' ' + t).toBe(true);
      expect(A.coisas.objeto.length).toBeGreaterThan(3);
    }
    expect(auditarVersatilidade().achados).toEqual([]);
  }, 120000);
  it('VA-B02 a mesma semente dá os mesmos nomes, sementes diferentes dão nomes diferentes, o gênero do nome bate com o pedido e nenhum nome se repete na mesma história', () => {
    const nomes = (s, amb) => M.gerarFichaAutomatica({ semente: s }, { ambientacao: amb }).ficha.personagens;
    for (const amb of AMBS) {
      expect(nomes('7', amb)).toEqual(nomes('7', amb));
      const vistos = new Set(); for (let s = 1; s <= 20; s++) vistos.add(nomes(String(s), amb).map((p) => p.nome).join()); expect(vistos.size).toBeGreaterThan(15);
      for (let s = 1; s <= 30; s++) {
        const ps = nomes(String(s), amb); expect(new Set(ps.map((p) => p.nome.toLowerCase())).size).toBe(4);
        for (const p of ps) { const A = M.AMBIENTACOES[amb]; if (A.nomes.proprios) expect([...A.nomes.proprios[p.genero], p.nome]).toContain(p.nome); if (A.nomes.proprios?.[p.genero]?.includes(p.nome) === false) expect(A.nomes[p.genero].some((fi) => p.nome.toLowerCase().endsWith(fi))).toBe(true); if (!A.nomes.proprios) expect(A.nomes[p.genero].some((fi) => p.nome.toLowerCase().endsWith(fi)), p.nome).toBe(true); }
      }
    }
  });
  it('VA-B03 com a ficha vazia sai protagonista, antagonista, aliado e mentor, três a quatro lugares com papel (habitado, selvagem, sagrado, passagem) e um objeto central com dono ou lugar; o que a ficha traz é mantido', () => {
    for (const amb of AMBS) for (let s = 1; s <= 25; s++) {
      const { ficha, gerado } = M.gerarFichaAutomatica({ semente: String(s) }, { ambientacao: amb });
      expect(ficha.personagens.map((p) => p.papel)).toEqual(['protagonista', 'antagonista', 'aliado', 'mentor']);
      expect(ficha.lugares.length).toBeGreaterThanOrEqual(3); expect(ficha.lugares.length).toBeLessThanOrEqual(4);
      for (const p of gerado.papeisDosLugares) expect(['habitado', 'selvagem', 'sagrado', 'passagem']).toContain(p); expect(gerado.papeisDosLugares[0]).toBe('habitado');
      const central = ficha.entidades.find((e) => e.central); expect(central.nome).toBe(ficha.objeto); expect(central.dono || central.lugar).toBeTruthy();
    }
    const f = { personagens: [{ nome: 'Ana', genero: 'f' }], lugares: ['vila'], semente: '1' };
    const g = M.gerarFichaAutomatica(f, { pedido: true }).ficha; expect(g.personagens).toEqual(f.personagens); expect(g.lugares).toEqual(['vila']); expect(g.objeto).toBeTruthy();
    const completa = { personagens: [{ nome: 'Ana' }], lugares: ['vila'], objeto: 'chave' }; expect(M.gerarFichaAutomatica(completa).ficha).toBe(completa);
  });
  it('VA-B04 as entidades geradas têm tipo permitido pela ambientação, criatura em lugar selvagem, entidade em lugar sagrado, grupo com líder do elenco, técnica com dono, e passam pelo registro sem erro', () => {
    for (const amb of AMBS) for (let s = 1; s <= 25; s++) {
      const { ficha, gerado } = M.gerarFichaAutomatica({ semente: String(s) }, { ambientacao: amb }); const A = M.AMBIENTACOES[amb];
      const lugarDe = (papel) => ficha.lugares[gerado.papeisDosLugares.indexOf(papel)]; const nomes = ficha.personagens.map((p) => p.nome);
      for (const e of ficha.entidades) {
        if (!e.central) expect(A.coisas[e.tipo].some((m) => (m.includes('{N}') ? new RegExp('^' + m.replace('{N}', '.+') + '$').test(e.nome) : m === e.nome)), `${amb} ${e.tipo} ${e.nome}`).toBe(true);
        if (e.tipo === 'criatura') expect(e.lugar).toBe(lugarDe('selvagem'));
        if (e.tipo === 'entidade') { expect(A.temPoder).toBe(true); if (e.lugar) expect(e.lugar).toBe(lugarDe('sagrado')); }
        if (e.tipo === 'tecnica') { expect(A.temPoder).toBe(true); expect(nomes).toContain(e.dono); }
        if (e.tipo === 'grupo') expect(nomes).toContain(e.lider);
      }
      expect(M.registrarEntidades(ficha.entidades, { pessoas: nomes, lugares: ficha.lugares }).erros).toEqual([]);
    }
  });
  it('VA-B05 cada categoria do léxico tem formas para as quatro ambientações e os seis tons, com gênero e número nos substantivos e nos adjetivos, escritas com palavras próprias, e o léxico não cita nenhuma obra', () => {
    let subs = 0;
    for (const c of M.CATEGORIAS_LEXICAS) {
      const C = M.LEXICO[c]; expect(C.padrao?.length, c).toBeGreaterThan(0);
      if (C.classe === 'sub') { subs++; for (const a of AMBS) { expect(C[a]?.length, c + ' ' + a).toBeGreaterThan(0); for (const e of C[a]) { expect(['m', 'f']).toContain(e.g); expect(typeof e.p).toBe('boolean'); } } }
      else for (const t of TONS) { expect(C[t]?.length, c + ' ' + t).toBeGreaterThan(0); if (C.classe === 'adj') for (const e of C[t]) expect(e.m && e.f).toBeTruthy(); }
    }
    expect(subs).toBeGreaterThan(15); expect(new Set(M.CATEGORIAS_LEXICAS.map((c) => M.LEXICO[c].classe))).toEqual(new Set(['sub', 'adj', 'adv', 'loc']));
  });
  it('VA-B06 os movimentos aceitam {~categoria} com as formas de artigo e contração, a palavra escolhida é a mesma na contagem e na montagem, e o validador recusa categoria desconhecida', () => {
    const lex = { ambientacao: 'fantasia', tom: 'drama', chave: 'x#1' };
    expect(resolverLexico('{~relogioParede.o} parou.', {})).toBe('o relógio da parede parou.');
    expect(resolverLexico('{A} encostou a testa {~janela.no} {~@:frio|fria} da janela.', {})).toBe('{A} encostou a testa no vidro frio da janela.');
    const t = resolverLexico('Viu {~montaria.um}, {~via.no} e {~imagemAntiga.o} {~@:caído|caída}.', { lexico: lex }); expect(t).not.toMatch(/[{}~]/);
    const ctx = { papeis: { A: { nome: 'Ana', genero: 'f' }, L: { nome: 'vila', genero: 'f' } }, valores: {}, lexico: lex };
    const R = reservasDe('apresentacao', { tom: 'drama', lexico: true }); const esc = { molde: ['detalhe'], detalhe: R.detalhe.find((m) => m.texto.includes('{~')) };
    const b = montarBloco('apresentacao', esc, ctx); expect(b.palavras).toBe(contarPalavrasCorpo(b.texto)); expect(montarBloco('apresentacao', esc, ctx).texto).toBe(b.texto);
    expect(lexicasDe('{~xyz}').erros.length).toBe(1); expect(validarMovimento('Alguém viu {~xyz} passar pela rua estreita.', { camada: 'detalhe' }).length).toBeGreaterThan(0);
    expect(validarMovimento('Alguém viu {~montaria.um} passar pela rua estreita.', { camada: 'detalhe' })).toEqual([]);
  });
  it('VA-B07 nenhum movimento genérico cita nome de obra, personagem ou lugar de franquia, e as palavras que dependem da época saem do léxico, de modo que o mesmo bloco serve à fantasia, ao moderno, ao sobrenatural e à ficção científica', () => {
    expect(auditarVersatilidade().achados).toEqual([]);
    const fixo = TEXTOS_GENERICOS().join('\n');
    for (const w of ['pão quente e de cavalo cansado', 'O café da esquina', 'Uma fotografia antiga', 'no vidro frio', 'O relógio da parede tinha parado', 'O relógio corria']) expect(fixo).not.toContain(w);
    const um = (amb) => M.escreverProcedural({ semente: '4', tom: 'drama' }, { ambientacao: amb });
    const textos = AMBS.map((a) => um(a)); for (const r of textos) expect(r.erros).toEqual([]);
    expect(M.temAnacronismoVA(textos[0].texto, 'medieval')).toBe(false);
  }, 120000);
});
