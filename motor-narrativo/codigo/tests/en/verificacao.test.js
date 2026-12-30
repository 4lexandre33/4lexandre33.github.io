import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { escreverObra, escrever } from '../../engine/src/index.js';
import { medirEntidades, medirEntidadesNoUniverso, medirQualidadeEN, textoComparacao, textoManual, contagemEntidades } from '../../tools/procedural/relatorios-en.mjs';
const RAIZ = new URL('../../', import.meta.url).pathname;
const FICHA_SITE = { personagens: [{ nome: 'Yuki', genero: 'f', papel: 'protagonista' }, { nome: 'Mahito', genero: 'm', papel: 'antagonista' }, { nome: 'Ren', genero: 'm', papel: 'aliado' }, { nome: 'Tsuru', genero: 'f', papel: 'mentor' }], lugares: ['vila', 'floresta', 'templo', 'montanha'], objeto: 'amuleto', inicio: '', destino: 'sucesso', tom: 'aventura', cenas: 5, semente: '1', arcos: 1, sequencias: 3, marcas: true };
describe('programa EN · fase G', () => {
  it('EN-G01 em 300 histórias com entidades de todos os tipos (ficha e One Piece) nenhum erro, nenhum bloco fora da faixa, nenhuma variável crua e nenhuma violação de entidade', () => {
    const m = medirEntidades({ sementes: 240 }); expect(m.historias).toBe(240); expect([m.erros, m.violacoes, m.fora, m.cruas]).toEqual([0, 0, 0, 0]); expect(m.exemplos).toEqual([]);
    const u = medirEntidadesNoUniverso({ sementes: 60 }); expect([u.erros, u.violacoes]).toEqual([0, 0]); expect(u.tipos).toEqual(expect.arrayContaining(['tecnica', 'organizacao', 'grupo', 'objeto'])); expect(u.usos).toBeGreaterThan(100);
  }, 900000);
  it('EN-G02 em 400 sementes com entidades, cada uma das 60 funções novas aparece pelo menos uma vez', () => {
    const m = medirEntidades({ sementes: 400 }); const faltam = Object.entries(m.vezes).filter(([, v]) => v === 0).map(([k]) => k); expect(faltam).toEqual([]); expect(Object.keys(m.vezes).length).toBe(60);
  }, 900000);
  it('EN-G03 sem entidades o texto do procedural é o mesmo da versão anterior, e o relatório compara as réguas com e sem entidades nas mesmas sementes', () => {
    const q = medirQualidadeEN(); expect(readFileSync(RAIZ + 'docs/desenvolvimento/COMPARACAO_ENTIDADES.md', 'utf8')).toBe(textoComparacao(q)); expect(q.sementes).toBe(8);
    expect(JSON.parse(readFileSync(RAIZ + 'docs/desenvolvimento/fontes/en-ab-antes.json', 'utf8')).formato).toBe('en-ab-antes/1'); /* os hashes são conferidos em EN-E02 */
  }, 600000);
  it('EN-G04 manual e relatório final saem dos dados, os pilotos e o escritor anterior continuam com os mesmos hashes, e as 25 tarefas estão concluídas', () => {
    const hashes = {};
    for (const u of ['jujutsu', 'ilhas-de-sal']) { const h = createHash('sha1'); for (const s of ['h1', 'h2']) h.update(escreverObra({ capitulos: 5, semente: s, universo: u, palavras: 1200 }).capitulos.map((c) => c.texto).join()); hashes[u] = h.digest('hex').slice(0, 12); }
    expect(hashes).toEqual({ jujutsu: '7e9a7f316c27', 'ilhas-de-sal': '6e65cb8ef11e' }); expect(createHash('sha1').update(escrever(FICHA_SITE).texto).digest('hex').slice(0, 12)).toBe('3a3849aaf92b');
    expect(readFileSync(RAIZ + 'docs/desenvolvimento/MANUAL_ENTIDADES.md', 'utf8')).toBe(textoManual());
    const fin = readFileSync(RAIZ + 'docs/desenvolvimento/RELATORIO_FINAL_EN.md', 'utf8'); expect(fin).toMatch(/Tarefas: 25 de 25 concluídas/); expect(fin).toMatch(/0 com erro, 0 com violação/); expect(fin).toMatch(/60 de 60 funções novas apareceram/);
    expect(contagemEntidades().length).toBe(60);
    const g = JSON.parse(readFileSync(RAIZ + 'docs/desenvolvimento/GRAFO_TAREFAS.json', 'utf8')); const en = g.tarefas.filter((t) => t.programa === 'EN'); expect(en.length).toBe(25); for (const t of en) if (t.id !== 'EN-G04') expect(t.estado, t.id).toBe('concluida');
  }, 600000);
});
