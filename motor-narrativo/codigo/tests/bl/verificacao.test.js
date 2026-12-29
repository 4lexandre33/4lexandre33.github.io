import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { escreverComBlocos, escreverObra } from '../../engine/src/index.js';
import { BIBLIOTECA_BLOCOS } from '../../engine/src/blocos/biblioteca.js';
import { fichaEmMassa, relatorioFinalBL } from '../../tools/blocos/relatorio-final-bl.mjs';
import { manualBlocos } from '../../tools/blocos/gerar-manual-blocos.mjs';

const RAIZ = new URL('../../', import.meta.url).pathname;
const HIST = Array.from({ length: 200 }, (_, i) => { const f = fichaEmMassa(i + 1); return { f, r: escreverComBlocos(f) }; });
const POR_ID = new Map(BIBLIOTECA_BLOCOS.map((b) => [b.id, b]));
const palavrasLiterais = (t) => new Set(t.replace(/\{[^}]*\}/g, ' ').toLowerCase().match(/\p{L}+/gu) || []);
const formasDasVariaveis = (t, g) => [...t.matchAll(/(\p{L}*)\{([ABC](?:&[ABC])*):([^|}]*)\|([^}]*)\}(\p{L}*)/gu)].map((m) => m[1] + (g === 'f' ? m[3] : m[4]) + m[5]); // a forma do outro gênero, com o resto da palavra
describe('programa BL · fase E', () => {
  it('BL-E01 em 200 sementes com elencos de nomes curtos e longos, masculinos e femininos, nenhum bloco sai da faixa e nenhuma variável fica sem preencher', () => {
    const nomes = new Set(HIST.flatMap(({ f }) => f.personagens.map((p) => p.nome)));
    expect([...nomes].some((n) => n.split(' ').length >= 3) && [...nomes].some((n) => n.length <= 3)).toBe(true);
    let n = 0;
    for (const { r } of HIST) {
      expect(r.erros).toEqual([]);
      for (const b of r.blocos) { n++; expect(b.palavras >= b.faixa.min && b.palavras <= b.faixa.max, `${b.id}: ${b.palavras}`).toBe(true); expect(b.texto).not.toMatch(/[{}]|undefined|null/); }
    }
    expect(n).toBeGreaterThan(5000);
  });
  it('BL-E02 em 200 sementes nenhuma condição falsa, nenhum morto agindo, nenhum efeito sem registro e nenhuma concordância errada de pronome', () => {
    let mortes = 0;
    for (const { f, r } of HIST) {
      const mortos = new Set();
      for (const b of r.blocos) {
        for (const c of b.condicoes) expect(c.valor, `${b.id} ${c.condicao}`).toBe(true);
        const blk = POR_ID.get(b.id);
        for (const [p, nome] of Object.entries(b.papeis)) if (!blk.papeis?.[p]?.morto) expect(mortos.has(nome), `${nome} morto age em ${b.id}`).toBe(false);
        for (const e of b.efeitos) { const m = /^(.*) morre$/.exec(e); if (m) { mortos.add(m[1]); mortes++; } }
      }
      const E = r.estadoFinal; const efeitos = r.blocos.flatMap((b) => b.efeitos);
      expect(new Set(Object.values(E.pessoas).filter((p) => !p.vivo).map((p) => p.nome))).toEqual(mortos);
      const fatos = new Set(); for (const e of efeitos) { let m = /^passa a valer: (.*)$/.exec(e); if (m) fatos.add(m[1]); m = /^deixa de valer: (.*)$/.exec(e); if (m) fatos.delete(m[1]); }
      expect([...fatos].sort()).toEqual(E.fatos);
      const unico = new Set(f.personagens.map((p) => p.genero));
      if (unico.size === 1) {
        const g = [...unico][0]; const proibidos = g === 'm' ? ['ela', 'dela', 'nela', 'Ela'] : ['ele', 'dele', 'nele', 'Ele'];
        for (const b of r.blocos) {
          const blk = POR_ID.get(b.id); const lit = palavrasLiterais(blk.texto); const palavras = new Set(b.texto.match(/\p{L}+/gu));
          for (const w of [...proibidos, ...formasDasVariaveis(blk.texto, g)].filter((x) => x && !/\s/.test(x))) if (!lit.has(w.toLowerCase())) expect(palavras.has(w), `${b.id}: "${w}" num elenco só ${g === 'm' ? 'masculino' : 'feminino'}`).toBe(false);
        }
      }
    }
    expect(mortes).toBeGreaterThan(0);
  });
  it('BL-E03 relatório com as medidas dos dois escritores na mesma ficha, dito o que melhora e o que piora', () => {
    const t = readFileSync(RAIZ + 'docs/desenvolvimento/COMPARACAO_BLOCOS.md', 'utf8');
    expect(t).toMatch(/\| medida \| escritor anterior \| motor de blocos \|/); expect(t).toMatch(/\| nota geral \| [\d.]+ \| [\d.]+ \|/);
    expect(t).toMatch(/## O que melhora/); expect(t).toMatch(/## O que piora/); expect(t).toMatch(/parágrafos repetidos entre duas histórias/); expect(t).toMatch(/Atenção ao tamanho/);
  });
  it('BL-E04 os textos de controle do piloto continuam iguais, o manual e o relatório saem dos dados e as tarefas do programa estão concluídas', () => {
    const hashes = {};
    for (const u of ['jujutsu', 'ilhas-de-sal']) { const h = createHash('sha1'); for (const s of ['h1', 'h2']) h.update(escreverObra({ capitulos: 5, semente: s, universo: u, palavras: 1200 }).capitulos.map((c) => c.texto).join()); hashes[u] = h.digest('hex').slice(0, 12); }
    expect(hashes).toEqual({ jujutsu: '7e9a7f316c27', 'ilhas-de-sal': '6e65cb8ef11e' });
    expect(readFileSync(RAIZ + 'docs/desenvolvimento/MANUAL_AUTOR_BLOCOS.md', 'utf8')).toBe(manualBlocos());
    expect(readFileSync(RAIZ + 'docs/desenvolvimento/RELATORIO_FINAL_BL.md', 'utf8')).toBe(relatorioFinalBL());
    const g = JSON.parse(readFileSync(RAIZ + 'docs/desenvolvimento/GRAFO_TAREFAS.json', 'utf8'));
    const bl = g.tarefas.filter((t) => t.programa === 'BL'); expect(bl.length).toBe(24);
    for (const t of bl) if (t.id !== 'BL-E04') expect(t.estado, t.id).toBe('concluida');
  }, 300000);
});
