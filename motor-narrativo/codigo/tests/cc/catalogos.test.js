// Programa CC · fase F (catálogos de Street Fighter, KOF, Darkstalkers, Kenichi e Baki; mídias das cinco franquias).
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { carregarFranquia, franquiasCC } from '../../tools/canone/lib-canone.mjs';
import { validarCatalogoJogos } from '../../tools/canone/lib-jogos.mjs';
const cat = (n) => JSON.parse(readFileSync(new URL(`../../canone/catalogos-cc/${n}.json`, import.meta.url), 'utf8'));
const ids = (F) => new Set(F.franquia.fontes.map((f) => f.id));
const comFonte = (x, v) => (x.fontes || []).length > 0 && x.fontes.every((f) => v.has(f));
const ligadas = (F, A) => { const conts = new Set(F.franquia.continuidades.map((c) => c.id)); for (const a of A) { expect(conts.has(a.cont), a.titulo).toBe(true); expect(a.eventosProprios.length > 0 || !!a.semDivergencia, a.titulo).toBe(true); } };
describe('programa CC · fase F', () => {
  it('CC-F01 cada jogo principal com lugar na história, enredo e elenco, com fonte; animes, filmes e mangás ligados às continuidades', () => {
    const F = carregarFranquia('street-fighter'); const C = cat('street-fighter'); const v = ids(F);
    expect(C.jogos).toHaveLength(7); expect(validarCatalogoJogos(C, F)).toEqual([]);
    for (const j of C.jogos) { expect(j.enredo.length, j.titulo).toBeGreaterThan(0); expect(j.elenco.length, j.titulo).toBeGreaterThan(2); expect(comFonte(j, v)).toBe(true); }
    for (const c of C.conceitos) expect(comFonte(c, v)).toBe(true); expect(C.conceitos.map((c) => c.termo)).toEqual(expect.arrayContaining(['Hado', 'Satsui no Hado', 'Psycho Power', 'Shadaloo']));
    expect(C.adaptacoes.length).toBeGreaterThanOrEqual(10); ligadas(F, C.adaptacoes); expect(C.adaptacoes.map((a) => a.tipo)).toEqual(expect.arrayContaining(['anime', 'filme', 'manga']));
  });
  it('CC-F02 cada jogo principal com saga, enredo e times, com fonte; ligações com as outras séries da SNK registradas', () => {
    const F = carregarFranquia('king-of-fighters'); const C = cat('king-of-fighters'); const v = ids(F);
    expect(C.jogos).toHaveLength(15); expect(validarCatalogoJogos(C, F)).toEqual([]);
    for (const j of C.jogos) { expect(j.saga, j.titulo).toBeTruthy(); expect(comFonte(j, v)).toBe(true); if (j.enredo.length) expect(j.times.length, j.titulo).toBeGreaterThan(0); else expect(j.saga).toMatch(/sem história/); }
    expect(new Set(C.jogos.map((j) => j.saga))).toEqual(new Set(['Orochi', 'NESTS', 'Ash', 'Nova Era', "dream match, sem história", 'edição especial, sem história', 'sem história']));
    expect(C.ligacoes.map((l) => l.serie)).toEqual(['Fatal Fury', 'Art of Fighting', 'Ikari Warriors', 'Psycho Soldier']); for (const l of C.ligacoes) expect(comFonte(l, v)).toBe(true);
    expect(C.clas.map((c) => c.id)).toEqual(['kusanagi', 'yagami', 'yata']); ligadas(F, C.adaptacoes);
  });
  it('CC-F03 jogos e adaptações com fonte; espécies e casas ligadas às regras do mundo', () => {
    const F = carregarFranquia('darkstalkers'); const C = cat('darkstalkers'); const v = ids(F);
    expect(C.jogos).toHaveLength(3); expect(validarCatalogoJogos(C, F)).toEqual([]); for (const j of C.jogos) expect(comFonte(j, v)).toBe(true);
    expect(C.altosNobres).toHaveLength(3); expect(C.familiasNobres).toHaveLength(7); for (const x of [...C.altosNobres, ...C.familiasNobres, ...C.classes, ...C.especies]) expect(comFonte(x, v)).toBe(true);
    expect(C.especies.length).toBeGreaterThanOrEqual(10); expect(C.regrasDoMundo.map((r) => r.pergunta)).toContain('especies'); ligadas(F, C.adaptacoes);
  });
  it('CC-F04 mestres, organizações e níveis com fonte; divergência do anime marcada', () => {
    const F = carregarFranquia('kenichi'); const C = cat('kenichi'); const v = ids(F);
    expect(C.mestresRyozanpaku).toHaveLength(6); expect(C.novePunhos).toHaveLength(10); expect(C.oitoPunhosRagnarok).toHaveLength(8); expect(C.laminaHachiou.length).toBeGreaterThanOrEqual(7); expect(C.yomi.length).toBeGreaterThanOrEqual(10);
    for (const x of [...C.mestresRyozanpaku, ...C.novePunhos, ...C.laminaHachiou, ...C.yomi, ...C.niveis, ...C.principios]) expect(comFonte(x, v)).toBe(true);
    expect(C.niveis.map((n) => n.nivel)).toEqual(['discípulo', 'expert', 'mestre']);
    for (const a of C.animeMangaComparados) { expect(comFonte(a, v)).toBe(true); for (const e of a.eventos) expect(F.eventos.eventos.find((x) => x.id === e).cont).toBe(a.cont); }
  });
  it('CC-F05 cada saga com ano, enredo e lutas, com fonte; animes ligados às sagas', () => {
    const F = carregarFranquia('baki'); const C = cat('baki'); const v = ids(F); const conts = new Set(F.franquia.continuidades.map((c) => c.id));
    expect(C.sagas.map((s) => s.titulo)).toEqual(['Grappler Baki', 'Baki (New Grappler Baki)', 'Hanma Baki', 'Baki-Dou', 'Bakidou', 'Baki Rahen']);
    for (const s of C.sagas) { expect(s.anos).toMatch(/\d{4}/); expect(s.enredo.length).toBeGreaterThan(0); expect(comFonte(s, v)).toBe(true); for (const a of s.animes) expect(conts.has(a)).toBe(true); }
    expect(C.condenados).toHaveLength(5); expect(C.familiaHanma.length).toBeGreaterThanOrEqual(4); ligadas(F, C.adaptacoes);
  });
  it('CC-F06 nenhuma das cinco franquias com mangá ou anime conhecido sem a continuidade dele, com fonte', () => {
    const C = cat('midias').franquias; expect(Object.keys(C).sort()).toEqual([...franquiasCC()].sort());
    for (const [id, obras] of Object.entries(C)) { const F = carregarFranquia(id); const v = ids(F); expect(obras.length, id).toBeGreaterThan(0);
      for (const o of obras) { expect(F.franquia.continuidades.some((c) => c.id === o.cont), o.titulo).toBe(true); expect(o.eventosProprios > 0 || !!o.semDivergencia, o.titulo).toBe(true); if (o.semDivergencia) expect(v.has(o.semDivergencia.fonte)).toBe(true); } }
    expect(C.kenichi.find((o) => o.cont === 'anime').eventosProprios).toBeGreaterThan(0);
  });
});
