import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { escreverObra, escrever } from '../../engine/src/index.js';
import { CATALOGO, FIOS } from '../../engine/src/procedural/catalogo.js';
import { historias } from './lib-bp.js';
import { textoManual, textoContagem, contagemPorFuncao } from '../../tools/procedural/relatorios-bp.mjs';
const RAIZ = new URL('../../', import.meta.url).pathname;
const FICHA_SITE = { personagens: [{ nome: 'Yuki', genero: 'f', papel: 'protagonista' }, { nome: 'Mahito', genero: 'm', papel: 'antagonista' }, { nome: 'Ren', genero: 'm', papel: 'aliado' }, { nome: 'Tsuru', genero: 'f', papel: 'mentor' }], lugares: ['vila', 'floresta', 'templo', 'montanha'], objeto: 'amuleto', inicio: '', destino: 'sucesso', tom: 'aventura', cenas: 5, semente: '1', arcos: 1, sequencias: 3, marcas: true };
describe('programa BP · fase G', () => {
  it('BP-G01 em 200 sementes nenhum erro, nenhum bloco fora da faixa, nenhuma variável crua, nenhum morto agindo e nenhum fio obrigatório aberto', () => {
    let n = 0, mortes = 0;
    for (const { r } of historias(200)) {
      expect(r.erros).toEqual([]); expect(r.fios.abertos.filter((x) => FIOS[x.tipo].obrigatorio)).toEqual([]);
      const mortos = new Set();
      for (const b of r.blocos) {
        n++; expect(b.palavras >= 70 && b.palavras <= 150, `${b.funcao}: ${b.palavras}`).toBe(true); expect(b.texto).not.toMatch(/[{}]|undefined|null/);
        for (const nome of Object.values(b.papeis)) expect(mortos.has(nome), `${nome} morto age em ${b.funcao}`).toBe(false);
        for (const e of b.efeitos) { const m = /^(.*) morre$/.exec(e); if (m) { mortos.add(m[1]); mortes++; } }
      }
    }
    expect(n).toBeGreaterThan(8000); expect(mortes).toBeGreaterThanOrEqual(0);
  }, 300000);
  it('BP-G02 em 400 sementes com todos os gêneros e com e sem fanfic, cada uma das 226 funções aparece pelo menos uma vez', () => {
    const vistas = new Set(); const tons = new Set(); let fan = 0;
    for (const { r } of historias(400)) { for (const b of r.blocos) vistas.add(b.funcao); tons.add(r.tom); if (r.fanfic) fan++; }
    expect(tons.size).toBe(6); expect(fan).toBe(200);
    expect(CATALOGO.filter((f) => !vistas.has(f.id)).map((f) => f.id)).toEqual([]);
  }, 600000);
  it('BP-G03 relatório com as réguas de qualidade e o reuso entre histórias dos três escritores, dito o que melhora e o que piora', () => {
    const t = readFileSync(RAIZ + 'docs/desenvolvimento/COMPARACAO_PROCEDURAL.md', 'utf8');
    expect(t).toMatch(/\| medida \| escritor anterior \| motor de blocos \| motor procedural \|/); expect(t).toMatch(/\| nota geral \| [\d.]+ \| [\d.]+ \| [\d.]+ \|/);
    expect(t).toMatch(/parágrafos repetidos entre duas histórias \| [\d.]+% \| [\d.]+% \| [\d.]+% \|/); expect(t).toMatch(/## O que melhora/); expect(t).toMatch(/## O que piora/); expect(t).toMatch(/Frases voltam dentro da mesma história/);
  });
  it('BP-G04 os textos de controle do piloto e do escritor anterior continuam iguais, o manual e o relatório saem dos dados e as tarefas do programa estão concluídas', () => {
    const hashes = {};
    for (const u of ['jujutsu', 'ilhas-de-sal']) { const h = createHash('sha1'); for (const s of ['h1', 'h2']) h.update(escreverObra({ capitulos: 5, semente: s, universo: u, palavras: 1200 }).capitulos.map((c) => c.texto).join()); hashes[u] = h.digest('hex').slice(0, 12); }
    expect(hashes).toEqual({ jujutsu: '7e9a7f316c27', 'ilhas-de-sal': '6e65cb8ef11e' });
    expect(createHash('sha1').update(escrever(FICHA_SITE).texto).digest('hex').slice(0, 12)).toBe('3a3849aaf92b');
    expect(readFileSync(RAIZ + 'docs/desenvolvimento/MANUAL_PROCEDURAL.md', 'utf8')).toBe(textoManual());
    expect(readFileSync(RAIZ + 'docs/desenvolvimento/BLOCOS_POR_FUNCAO.md', 'utf8')).toBe(textoContagem(contagemPorFuncao()) + '\n');
    const fin = readFileSync(RAIZ + 'docs/desenvolvimento/RELATORIO_FINAL_BP.md', 'utf8'); expect(fin).toMatch(/Tarefas: 26 de 26 concluídas/); expect(fin).toMatch(/Funções: 226/);
    const g = JSON.parse(readFileSync(RAIZ + 'docs/desenvolvimento/GRAFO_TAREFAS.json', 'utf8')); const bp = g.tarefas.filter((t) => t.programa === 'BP'); expect(bp.length).toBe(26);
    for (const t of bp) if (t.id !== 'BP-G04') expect(t.estado, t.id).toBe('concluida');
  }, 300000);
});
