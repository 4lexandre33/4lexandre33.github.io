// Programa CA · fase F (catálogos e índices)
import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { indiceCosmologias } from '../../tools/canone/indice-cosmologias.mjs';

describe('programa CA · fase F', () => {
  it('CA-F08 índice gerado pelos dados de todas as franquias', () => {
    const I = indiceCosmologias(); expect(I.length).toBeGreaterThanOrEqual(40); /* todas as franquias da base, inclusive as do programa CB */
    const salvo = JSON.parse(readFileSync(new URL('../../docs/desenvolvimento/INDICE_COSMOLOGIAS.json', import.meta.url), 'utf8')); expect(salvo).toEqual(I);
    for (const f of I) { expect(f.eras.length, f.id).toBeGreaterThanOrEqual(2); expect(f.eras[0].ancora, f.id).toBe('antes-da-obra'); expect(f.eras.some((e) => e.ancora === 'obra'), f.id).toBe(true); }
    const md = readFileSync(new URL('../../docs/desenvolvimento/INDICE_COSMOLOGIAS.md', import.meta.url), 'utf8'); for (const f of I) expect(md).toContain(f.nome);
  });
  it('CA-F07 todo termo com forma original e forma em português, e a fonte', () => {
    const raiz = new URL('../../canone/franquias/', import.meta.url); let total = 0;
    for (const d of readdirSync(raiz)) {
      const F = JSON.parse(readFileSync(new URL(`${d}/franquia.json`, raiz), 'utf8')); const fontes = new Set((F.fontes || []).map((x) => x.id));
      const L = JSON.parse(readFileSync(new URL(`${d}/glossario.json`, raiz), 'utf8')).termos; expect(L.length, d).toBeGreaterThanOrEqual(3);
      for (const t of L) { total++; expect(t.termo, `${d}:${t.id}`).toBeTruthy(); expect(t.original, `${d}:${t.id}`).toBeTruthy(); expect(t.fontes?.length, `${d}:${t.id}`).toBeGreaterThan(0); if (fontes.size) for (const f of t.fontes) expect(fontes.has(f), `${d}:${t.id} fonte ${f}`).toBe(true); }
    }
    expect(total).toBeGreaterThan(500);
    const semOriginal = { termo: 'x', fontes: ['f'] }; expect(Boolean(semOriginal.original)).toBe(false);
  });
});

const cat = (n) => JSON.parse(readFileSync(new URL(`../../canone/catalogos/pokemon/${n}.json`, import.meta.url), 'utf8'));
const csvLinhas = (n) => { try { return readFileSync(`/tmp/pokeapi/${n}.csv`, 'utf8').trim().split(/\r?\n/).slice(1); } catch { return null; } };
describe('programa CA · fase F (Pokémon)', () => {
  it('CA-F01 número de espécies igual ao da fonte; cada jogo principal com região, vilões e enredo', async () => {
    const { carregarFranquia } = await import('../../tools/canone/lib-canone.mjs'); const F = carregarFranquia('pokemon');
    const esp = F.especies.especies.filter((e) => e.id.startsWith('pokemon-')); expect(esp).toHaveLength(F.franquia.referencias.catalogos.especies);
    const linhas = csvLinhas('pokemon_species'); if (linhas) expect(esp.length).toBe(linhas.length);
    for (const e of esp) { expect(e.tipos.length, e.id).toBeGreaterThan(0); expect(e.geracao, e.id).toBeGreaterThan(0); expect(e.regiaoDeEstreia, e.id).toBeTruthy(); }
    const formas = cat('formas'); const fl = csvLinhas('pokemon_forms'); if (fl) expect(formas.total).toBe(fl.length);
    const ids = new Set(esp.map((e) => e.id)); for (const f of formas.itens) expect(ids.has(f.especie), f.id).toBe(true);
    const jogos = cat('jogos'); expect(jogos.total).toBeGreaterThanOrEqual(22);
    for (const j of jogos.itens) { expect(j.regiao, j.id).toBeTruthy(); expect(j.enredo.length, j.id).toBeGreaterThan(20); expect(j.fontes.length, j.id).toBeGreaterThan(0);
      if (!j.base) expect(j.viloes.length, j.id).toBeGreaterThan(0); else expect(jogos.itens.some((b) => b.id === j.base), j.id).toBe(true); }
  });
  it('CA-F02 tabela de tipos completa; golpes e habilidades contados contra a fonte', () => {
    const t = cat('tabela-de-tipos'); expect(t.tipos).toHaveLength(18);
    for (const a of t.tipos) for (const b of t.tipos) expect([0, 0.5, 1, 2], `${a}→${b}`).toContain(t.itens[a][b]);
    expect(t.itens.Fire.Water).toBe(0.5); expect(t.itens.Water.Fire).toBe(2); expect(t.itens.Normal.Ghost).toBe(0); expect(t.itens.Dragon.Fairy).toBe(0);
    const g = cat('golpes'); const h = cat('habilidades'); const k = cat('itens-chave');
    const gl = csvLinhas('moves'); if (gl) expect(g.total).toBe(gl.filter((l) => +l.split(',')[0] < 10000).length);
    const hl = csvLinhas('abilities'); if (hl) expect(h.total).toBe(hl.filter((l) => l.endsWith(',1')).length);
    expect(g.total).toBe(g.itens.length); expect(h.total).toBe(h.itens.length); expect(k.total).toBeGreaterThan(100);
    for (const x of g.itens) { expect(x.nome, x.id).toBeTruthy(); expect(t.tipos.concat([null]), x.id).toContain(x.tipo); }
  });
});

describe('programa CA · fase F (Lord of the Mysteries)', () => {
  it('CA-F06 22 caminhos com sequências 9 a 0', () => {
    const d = JSON.parse(readFileSync(new URL('../../canone/catalogos/lord-of-mysteries/caminhos.json', import.meta.url), 'utf8'));
    expect(d.caminhos).toHaveLength(22); expect(d.caminhos.map((c) => c.numero)).toEqual([...Array(22).keys()].map((i) => i + 1));
    for (const c of d.caminhos) { expect(c.sequencias.map((s) => s.sequencia), c.nome).toEqual([9, 8, 7, 6, 5, 4, 3, 2, 1, 0]); for (const s of c.sequencias) expect(s.nome.length).toBeGreaterThan(0); expect(c.fontes.length).toBeGreaterThan(0); }
    expect(new Set(d.caminhos.map((c) => c.taro)).size).toBe(22);
    expect(d.caminhos[0].sequencias.at(-1).nome).toBe('愚者'); expect(d.divindades.length).toBeGreaterThan(0); expect(d.artefatosSelados.length).toBeGreaterThan(0);
  });
});

describe('programa CA · fase F (poderes)', () => {
  it('CA-F04 cada catálogo com os poderes nomeados da obra principal, dono e regra', async () => {
    const { CATALOGOS_PODER, catalogoDePoderes } = await import('../../tools/canone/catalogos-poderes.mjs');
    expect(Object.keys(CATALOGOS_PODER).sort()).toEqual(['black-clover', 'bleach', 'demon-slayer', 'hunter-x-hunter', 'jojo', 'my-hero-academia', 'naruto', 'one-piece']);
    for (const fid of Object.keys(CATALOGOS_PODER)) {
      const c = catalogoDePoderes(fid); const salvo = JSON.parse(readFileSync(new URL(`../../canone/catalogos/poderes/${fid}.json`, import.meta.url), 'utf8')); expect(salvo).toEqual(c);
      expect(c.total, fid).toBeGreaterThanOrEqual(30); expect(c.regras.length, fid).toBeGreaterThan(0);
      for (const p of c.poderes) { expect(typeof p.nome, `${fid} ${p.dono}`).toBe('string'); expect(p.nome.length).toBeGreaterThan(1); expect(p.dono).toBeTruthy(); expect(p.fontes.length).toBeGreaterThan(0); }
    }
  });
});

describe('programa CA · fase F (Digimon e Yu-Gi-Oh!)', () => {
  const ler = (c, n) => JSON.parse(readFileSync(new URL(`../../canone/catalogos/${c}/${n}.json`, import.meta.url), 'utf8'));
  it('CA-F03 parceiros e evoluções de todas as séries; espécies com nível e atributo', () => {
    const d = ler('digimon', 'parceiros');
    expect(d.series.map((s) => s.id)).toEqual(['adventure', 'adventure-02', 'tamers', 'frontier', 'data-squad', 'fusion', 'app-monsters', 'adventure-2020', 'ghost-game', 'beatbreak']);
    const esp = new Map(d.especies.map((e) => [e.nome, e])); expect(esp.size).toBe(d.especies.length); expect(d.total).toBe(d.especies.length);
    for (const s of d.series) { expect(s.parceiros.length, s.id).toBeGreaterThan(0);
      for (const p of s.parceiros) { expect(p.humano, s.id).toBeTruthy(); expect(p.formas.length, `${s.id} ${p.parceiro}`).toBeGreaterThanOrEqual(1); expect(p.fontes.length).toBeGreaterThan(0); for (const f of p.formas) expect(esp.has(f), `${s.id} ${f}`).toBe(true); } }
    for (const e of d.especies) { expect(e.nivel, e.nome).toBeTruthy(); expect(e.atributo, e.nome).toBeTruthy(); expect(e.fontes.length, e.nome).toBeGreaterThan(0); }
    expect(d.comNivelEAtributo).toBe(d.total);
  });
  it('CA-F05 baralho principal de cada protagonista e rival; regras por série', () => {
    const y = ler('yu-gi-oh', 'series-e-baralhos'); const nomes = (t) => (t ? t.split(/ \/ | e |, /).map((n) => n.replace(/\s*\(.*\)$/, '').trim()).filter(Boolean) : []);
    expect(y.series).toHaveLength(9);
    for (const s of y.series) {
      expect(s.regras.length, s.id).toBeGreaterThan(0); expect(s.fontes.length, s.id).toBeGreaterThan(0);
      for (const n of [...nomes(s.protagonista), ...nomes(s.rival)]) { const b = y.baralhos.find((x) => x.serie === s.id && x.duelista === n); expect(b, `${s.id}: ${n}`).toBeTruthy(); expect(b.baralho.length).toBeGreaterThan(3); expect(b.fontes.length).toBeGreaterThan(0); }
    }
  });
});
