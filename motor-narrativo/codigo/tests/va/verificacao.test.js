import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import * as M from '../../engine/src/index.js';
const RAIZ = new URL('../../', import.meta.url).pathname;
const TONS = ['aventura', 'drama', 'terror', 'romance', 'misterio', 'comedia'];
const AMBS = ['fantasia', 'moderno', 'sobrenatural', 'ficcaoCientifica'];
import { createHash } from 'node:crypto';
import { medirMassaVA, medirComparacaoVA, medirVariedadeVA, textoComparacao, textoManual } from '../../tools/procedural/relatorios-va.mjs';
const FICHA_SITE = { personagens: [{ nome: 'Yuki', genero: 'f', papel: 'protagonista' }, { nome: 'Mahito', genero: 'm', papel: 'antagonista' }, { nome: 'Ren', genero: 'm', papel: 'aliado' }, { nome: 'Tsuru', genero: 'f', papel: 'mentor' }], lugares: ['vila', 'floresta', 'templo', 'montanha'], objeto: 'amuleto', inicio: '', destino: 'sucesso', tom: 'aventura', cenas: 5, semente: '1', arcos: 1, sequencias: 3, marcas: true };
describe('programa VA · fase F', () => {
  it('VA-F01 em 300 histórias geradas do zero: nenhum erro, nenhuma variável crua, nenhum bloco fora da faixa, nenhuma violação de entidade, de valor, de anacronismo ou de léxico', () => {
    const m = medirMassaVA({ por: 75 }); expect(m.historias).toBe(300);
    expect([m.erros, m.cruas, m.fora, m.violacoesEntidade, m.problemasValor, m.anacronismos, m.lexicoAlheio, m.semProcedencia]).toEqual([0, 0, 0, 0, 0, 0, 0, 0]); expect(m.exemplos).toEqual([]);
  }, 900000);
  it('VA-F02 o relatório mostra que a mesma semente repete a história e que sementes diferentes mudam elenco, lugares e entidades', () => {
    const v = medirVariedadeVA({ sementes: 100 }); expect(v.repeteEm10).toBe(10); expect(v.elencos).toBeGreaterThanOrEqual(90);
    const doc = readFileSync(RAIZ + 'docs/desenvolvimento/COMPARACAO_VARIAVEIS.md', 'utf8'); expect(doc).toMatch(/repetiu o texto em 10 de 10/); expect(doc).toMatch(/Elencos distintos: \d+/);
  }, 600000);
  it('VA-F03 o relatório compara as réguas da ficha gerada e da ficha manual nas mesmas sementes, e com auto:false os hashes são os da versão anterior', () => {
    const c = medirComparacaoVA(); const v = medirVariedadeVA(); expect(readFileSync(RAIZ + 'docs/desenvolvimento/COMPARACAO_VARIAVEIS.md', 'utf8')).toBe(textoComparacao(c, v));
    expect(c.hashes.iguais).toBe(c.hashes.total); expect(c.lexico.com.repeticao).toBeLessThan(c.lexico.sem.repeticao); expect(c.lexico.com.recusadosPorEpoca).toBe(0);
    for (const x of Object.values(c.mesma)) expect(x.com).toBeGreaterThanOrEqual(x.sem);
    expect(JSON.parse(readFileSync(RAIZ + 'docs/desenvolvimento/fontes/va-ab-antes.json', 'utf8')).formato).toBe('va-ab-antes/1');
  }, 900000);
  it('VA-F04 manual e relatório final saem dos dados, os pilotos e o escritor anterior continuam com os mesmos hashes, e as 22 tarefas estão concluídas', () => {
    const hashes = {};
    for (const u of ['jujutsu', 'ilhas-de-sal']) { const h = createHash('sha1'); for (const s of ['h1', 'h2']) h.update(M.escreverObra({ capitulos: 5, semente: s, universo: u, palavras: 1200 }).capitulos.map((c) => c.texto).join()); hashes[u] = h.digest('hex').slice(0, 12); }
    expect(hashes).toEqual({ jujutsu: '7e9a7f316c27', 'ilhas-de-sal': '6e65cb8ef11e' }); expect(createHash('sha1').update(M.escrever(FICHA_SITE).texto).digest('hex').slice(0, 12)).toBe('3a3849aaf92b');
    expect(readFileSync(RAIZ + 'docs/desenvolvimento/MANUAL_VARIAVEIS.md', 'utf8')).toBe(textoManual());
    const fin = readFileSync(RAIZ + 'docs/desenvolvimento/RELATORIO_FINAL_VA.md', 'utf8'); expect(fin).toMatch(/Tarefas: 22 de 22 concluídas/); expect(fin).toMatch(/Histórias geradas do zero: 300/); expect(fin).toMatch(/Erros: 0; variáveis cruas: 0/);
    const g = JSON.parse(readFileSync(RAIZ + 'docs/desenvolvimento/GRAFO_TAREFAS.json', 'utf8')); const va = g.tarefas.filter((t) => t.programa === 'VA'); expect(va.length).toBe(22); for (const t of va) if (t.id !== 'VA-F04') expect(t.estado, t.id).toBe('concluida');
  }, 600000);
});
