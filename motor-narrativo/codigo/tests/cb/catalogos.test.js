// Programa CB · fase F (catálogos de dados: Library of Ohara, mangás, Marvel/DC, Kamen Rider, Harry Potter, Mushoku, Guilty Gear, Matrix, Blade & Soul e Cowboy Bebop).
import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { carregarFranquia } from '../../tools/canone/lib-canone.mjs';
import { eventosDaContinuidade } from '../../engine/src/canone-base.js';

const R = new URL('../../', import.meta.url);
const cat = (n) => JSON.parse(readFileSync(new URL(`canone/catalogos-cb/${n}.json`, R), 'utf8'));
const ids = (F) => new Set(F.franquia.fontes.map((f) => f.id));
const temFonte = (x, validas) => Array.isArray(x.fontes) ? x.fontes.length > 0 && x.fontes.every((f) => validas.has(f)) : validas.has(x.fonte);

describe('programa CB · fase F (catálogos)', () => {
  it('CB-F01 eventos datados com o ano relativo; divergências com as outras fontes marcadas como incertas', () => {
    const C = cat('one-piece-ohara'); const OP = carregarFranquia('one-piece'); const evs = new Set(OP.eventos.eventos.map((e) => e.id));
    expect(C.eventos.length).toBeGreaterThanOrEqual(40);
    for (const e of C.eventos) { expect(typeof e.anosAntes).toBe('number'); expect(e.fontes.length).toBeGreaterThan(0); for (const c of [].concat(e.confereCom || [])) expect(evs.has(c), c).toBe(true); }
    const ordem = C.eventos.map((e) => e.anosAntes); expect(ordem).toEqual([...ordem].sort((a, b) => b - a)); // do passado remoto ao presente
    const div = C.eventos.filter((e) => e.divergencia); expect(div.length).toBeGreaterThanOrEqual(2); for (const e of div) expect(e.incerto).toBe(true);
  });

  it('CB-F02 eventos do mangá nas duas temporadas; o anime continua divergente e marcado', () => {
    const F = carregarFranquia('rosario-vampire'); const obraDoArco = Object.fromEntries(F.arcos.arcos.map((a) => [a.id, a.obra]));
    const porObra = (o) => F.eventos.eventos.filter((e) => e.arco && obraDoArco[e.arco] === o && !e.cont);
    expect(porObra('manga').length).toBeGreaterThanOrEqual(5); expect(porObra('manga-2').length).toBeGreaterThanOrEqual(10);
    const anime = F.franquia.continuidades.find((c) => c.id === 'anime'); expect(anime.canonicidade).toBe('divergente'); expect(anime.divergeDe).toBe('manga');
    expect(F.eventos.eventos.filter((e) => e.cont === 'anime').length).toBeGreaterThanOrEqual(3);
    expect(eventosDaContinuidade(F, 'anime').some((e) => e.id === 'ev-anime-issa')).toBe(true);
  });

  it('CB-F03 nenhuma franquia com mangá conhecido sem a continuidade do mangá, com fonte', () => {
    const C = cat('mangas');
    for (const [id, m] of Object.entries(C.franquias)) {
      if (!m.temManga) continue; const F = carregarFranquia(m.emOutraFranquia || id); const v = ids(F);
      const obra = F.franquia.obras.find((o) => o.tipo === 'manga' || o.tipo === 'manhua'); expect(obra, `${id} sem obra de mangá`).toBeTruthy();
      const cont = F.franquia.continuidades.find((c) => c.id === obra.cont); expect(cont, `${id} sem continuidade do mangá`).toBeTruthy();
      const temEventos = F.eventos.eventos.some((e) => (e.cont || F.franquia.continuidades.find((c) => c.canonicidade === 'principal').id) === cont.id);
      expect(temEventos || !!cont.semDivergenciaRegistrada, `${id}: mangá sem eventos nem ausência de divergência`).toBe(true);
      if (cont.semDivergenciaRegistrada) expect(v.has(cont.semDivergenciaRegistrada.fonte)).toBe(true);
    }
  });

  it('CB-F04 cada era e cada grande evento com ano e fonte; Terras com a continuidade de cada uma', () => {
    const C = cat('marvel-dc-eras');
    for (const id of ['marvel', 'dc']) { const v = ids(carregarFranquia(id));
      const eras = C[id].eras.filter((e) => e.ancora !== 'antes-da-obra'); expect(eras.filter((e) => e.anos).length).toBeGreaterThanOrEqual(eras.length - 2);
      for (const e of C[id].eras) expect(temFonte(e, v)).toBe(true);
      expect(C[id].eventos.length).toBeGreaterThanOrEqual(20); for (const e of C[id].eventos) { expect(e.ano).toBeGreaterThan(1930); expect(temFonte(e, v)).toBe(true); } }
    for (const t of C.terras) { const F = carregarFranquia(t.franquia); expect(F.franquia.continuidades.some((c) => c.id === t.cont), t.terra).toBe(true); expect(ids(F).has(t.fonte)).toBe(true); }
  });

  it('CB-F05 todos os filmes e séries listados na fonte, com ordem e continuidade', () => {
    const { obras } = cat('filmes-marvel-dc'); expect(obras.length).toBeGreaterThanOrEqual(70);
    const grupos = {}; for (const o of obras) { const F = carregarFranquia(o.franquia); expect(F.franquia.continuidades.some((c) => c.id === o.cont), o.titulo).toBe(true); expect(ids(F).has(o.fonte), o.titulo).toBe(true); (grupos[o.franquia + o.cont + o.tipo] ||= []).push(o.ordem); }
    for (const g of Object.values(grupos)) expect(g).toEqual(g.map((_, i) => i + 1));
    expect(obras.filter((o) => o.cont === 'mcu' && o.tipo === 'filme').every((o) => o.fase && o.saga)).toBe(true);
  });

  it('CB-F06 cada série com os Riders principais e os dispositivos, com fonte', () => {
    const { series } = cat('kamen-rider-riders'); const membros = JSON.parse(readFileSync(new URL('canone/grupos/kamen-rider.json', R), 'utf8')).membros;
    expect(Object.keys(series).sort()).toEqual([...membros].sort());
    for (const [id, s] of Object.entries(series)) { const v = ids(carregarFranquia(id)); expect(s.riders.length, id).toBeGreaterThan(0); expect(s.dispositivos.length, id).toBeGreaterThan(0);
      for (const x of [...s.riders, ...s.dispositivos]) expect(temFonte(x, v)).toBe(true); }
  });

  it('CB-F07 catálogos com fonte; regras da magia ligadas às regras do mundo', () => {
    const C = cat('harry-potter'); const v = new Set([...ids(carregarFranquia('harry-potter')), ...C.fontes.map((f) => f.id)]);
    expect(C.casas).toHaveLength(4); for (const k of ['casas', 'feiticos', 'objetos', 'criaturas', 'regrasDaMagia']) { expect(C[k].length).toBeGreaterThan(0); for (const x of C[k]) expect(temFonte(x, v)).toBe(true); }
    const regras = new Set(carregarFranquia('harry-potter').regras.regras.map((r) => r.id)); for (const r of C.regrasDaMagia) expect(regras.has(r.regraDoMundo), r.regraDoMundo).toBe(true);
  });

  it('CB-F08 níveis e escolas completos pela fonte', () => {
    const C = cat('mushoku-tensei'); const v = new Set(C.fontes.map((f) => f.id));
    expect(C.niveis.map((n) => n.nome)).toEqual(['Iniciante', 'Intermediário', 'Avançado', 'Santo', 'Rei', 'Imperador', 'Deus']);
    expect(C.categorias.map((c) => c.categoria)).toEqual(['Ataque', 'Cura', 'Invocação', 'Transferência']);
    expect(C.categorias[0].escolas).toHaveLength(4); expect(C.categorias[1].escolas).toHaveLength(4);
    for (const x of [...C.niveis, ...C.categorias, ...C.regras]) expect(temFonte(x, v)).toBe(true);
    expect(C.estilosDeEspada.estilos).toHaveLength(3); expect(C.racas.length).toBeGreaterThan(0);
  });

  it('CB-F09 cada jogo principal com enredo e elenco, com fonte', () => {
    const C = cat('guilty-gear'); const v = ids(carregarFranquia('guilty-gear'));
    expect(C.jogos.map((j) => j.ano)).toEqual([1998, 2000, 2002, 2007, 2014, 2021]);
    for (const j of C.jogos) { expect(v.has(j.fonte)).toBe(true); expect(j.enredo.length, j.titulo).toBeGreaterThan(0); expect(j.elenco.length).toBeGreaterThan(0); }
    expect(C.antesDosJogos.length).toBe(3);
  });

  it('CB-F10 regras e ciclos com fonte; Animatrix e jogos na linha do tempo', () => {
    const C = cat('matrix'); const v = ids(carregarFranquia('matrix'));
    expect(C.regras).toHaveLength(12); expect(C.ciclos.length).toBeGreaterThanOrEqual(4);
    for (const x of [...C.regras, ...C.ciclos, ...C.obras]) expect(temFonte(x, v)).toBe(true);
    const tipos = C.obras.map((o) => o.tipo).join(' '); expect(tipos).toMatch(/animatrix/); expect(tipos).toMatch(/jogo/);
    expect(C.obras.map((o) => o.ordem)).toEqual(C.obras.map((_, i) => i + 1));
  });

  it('CB-F11 catálogos com fonte, ligados às regras do mundo', () => {
    const C = cat('blade-and-soul-bebop');
    const b = C.bladeAndSoul; const vb = new Set(b.fontes.map((f) => f.id)); expect(b.racas).toHaveLength(4); expect(b.classes.length).toBeGreaterThanOrEqual(10);
    for (const x of [...b.racas, ...b.classes, ...b.escolas, ...b.regrasDoMundo]) expect(temFonte(x, vb)).toBe(true);
    for (const c of b.classes) for (const r of c.racas) expect(['Gon', 'Jin', 'Yun', 'Lyn']).toContain(r);
    expect(b.regrasDoMundo.length).toBeGreaterThan(0);
    const c = C.cowboyBebop; const vc = new Set(c.fontes.map((f) => f.id));
    for (const k of ['lugares', 'organizacoes', 'glossario', 'eventosDoMundo', 'regrasDoMundo']) { expect(c[k].length, k).toBeGreaterThan(0); for (const x of c[k]) expect(temFonte(x, vc)).toBe(true); }
    expect(existsSync(new URL('canone/catalogos-cb/mangas.json', R))).toBe(true);
  });
});
