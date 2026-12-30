import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { escreverObra, escrever, escreverProcedural } from '../../engine/src/index.js';
import { medirCoerencia, medirQualidade, textoComparacao, textoManual, medirDados, textoAnalise } from '../../tools/procedural/relatorios-uc.mjs';
import { FICHA_PADRAO } from '../../tools/procedural/relatorios-bp.mjs';
import { op, RAIZ_UC } from './lib-uc.js';
const FICHA_SITE = { personagens: [{ nome: 'Yuki', genero: 'f', papel: 'protagonista' }, { nome: 'Mahito', genero: 'm', papel: 'antagonista' }, { nome: 'Ren', genero: 'm', papel: 'aliado' }, { nome: 'Tsuru', genero: 'f', papel: 'mentor' }], lugares: ['vila', 'floresta', 'templo', 'montanha'], objeto: 'amuleto', inicio: '', destino: 'sucesso', tom: 'aventura', cenas: 5, semente: '1', arcos: 1, sequencias: 3, marcas: true };
describe('programa UC · fase F', () => {
  it('UC-F01 em 300 sementes com entradas de One Piece: zero lugar fora da rota, zero personagem fora do lugar, zero regra quebrada, zero marco invalidado citado, zero erro', () => {
    const m = medirCoerencia('one-piece', { sementes: 300, F: op() });
    expect(m.historias).toBe(300); expect(m.erros).toBe(0); expect(m.violacoes).toBe(0); expect(m.exemplos).toEqual([]); expect(m.chegaram).toBe(300);
    expect(Object.keys(m.porEntrada).length).toBe(4);
  }, 600000);
  it('UC-F02 Naruto e Jujutsu Kaisen escrevem pelo cânone sem erro e sem violação de presença', () => {
    for (const id of ['naruto', 'jujutsu-kaisen']) { const m = medirCoerencia(id, { sementes: 40 }); expect(m.historias, id).toBe(40); expect(m.erros, id).toBe(0); expect(m.violacoes, `${id}: ${m.exemplos[0]}`).toBe(0); }
  }, 600000);
  it('UC-F03 o relatório compara as réguas com e sem universo nas mesmas sementes e mostra a diferença; sem universo o texto só muda nas contrações', () => {
    expect(readFileSync(RAIZ_UC + 'docs/desenvolvimento/COMPARACAO_UNIVERSO.md', 'utf8')).toBe(textoComparacao(medirQualidade()));
    const ab = JSON.parse(readFileSync(RAIZ_UC + 'docs/desenvolvimento/fontes/uc-ab-antes.json', 'utf8')); const h = (t) => createHash('sha1').update(t).digest('hex').slice(0, 16);
    for (const [s, hash] of Object.entries(ab.hashTextoSemViajante)) expect(h(escreverProcedural({ ...FICHA_PADRAO, semente: s, destino: ['sucesso', 'fracasso', 'acordo', 'sacrificio'][s % 4] }).texto), `semente ${s}`).toBe(hash);
    let faltavam = 0; for (const [s, x] of Object.entries(ab.comViajante)) { faltavam += x.contracoesQueFaltavam; expect(escreverProcedural({ ...FICHA_PADRAO, semente: s, destino: ['sucesso', 'fracasso', 'acordo', 'sacrificio'][s % 4] }, { fanfic: { origem: 'o Japão de hoje', universo: 'o mundo de Jujutsu Kaisen' } }).texto).not.toMatch(/\b(em|de|por) (o|a) (mundo|Japão)/); }
    expect(faltavam).toBeGreaterThan(0);
  }, 600000);
  it('UC-F04 manual e relatório final saem dos dados, os pilotos e o escritor anterior continuam com os mesmos hashes, e as 23 tarefas estão concluídas', () => {
    const hashes = {};
    for (const u of ['jujutsu', 'ilhas-de-sal']) { const h = createHash('sha1'); for (const s of ['h1', 'h2']) h.update(escreverObra({ capitulos: 5, semente: s, universo: u, palavras: 1200 }).capitulos.map((c) => c.texto).join()); hashes[u] = h.digest('hex').slice(0, 12); }
    expect(hashes).toEqual({ jujutsu: '7e9a7f316c27', 'ilhas-de-sal': '6e65cb8ef11e' });
    expect(createHash('sha1').update(escrever(FICHA_SITE).texto).digest('hex').slice(0, 12)).toBe('3a3849aaf92b');
    expect(readFileSync(RAIZ_UC + 'docs/desenvolvimento/MANUAL_UNIVERSO.md', 'utf8')).toBe(textoManual());
    expect(readFileSync(RAIZ_UC + 'docs/desenvolvimento/ANALISE_COERENCIA_UNIVERSO.md', 'utf8')).toBe(textoAnalise(medirDados(op())));
    const fin = readFileSync(RAIZ_UC + 'docs/desenvolvimento/RELATORIO_FINAL_UC.md', 'utf8'); expect(fin).toMatch(/Tarefas: 23 de 23 concluídas/); expect(fin).toMatch(/0 com erro e 0 com violação de coerência/);
    const g = JSON.parse(readFileSync(RAIZ_UC + 'docs/desenvolvimento/GRAFO_TAREFAS.json', 'utf8')); const uc = g.tarefas.filter((t) => t.programa === 'UC'); expect(uc.length).toBe(23);
    for (const t of uc) if (t.id !== 'UC-F04') expect(t.estado, t.id).toBe('concluida');
  }, 600000);
});
