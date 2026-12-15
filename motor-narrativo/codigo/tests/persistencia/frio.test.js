// v4.6 · BUG-031: armazenamento frio síncrono (só acréscimo; índice na RAM; checkpoint = índice + tamanho).
import { describe, it, expect } from 'vitest';
import { mkdtempSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import * as M from '../../engine/src/index.js';
import { criarFrio, baseMemoria, baseArquivo } from '../../engine/src/frio.js';

const corre = (o) => { const it = M.gerarObra(o); const hs = []; let r; while (!(r = it.next()).done) hs.push(M.hashTexto(r.value.texto)); return { hs, fim: r.value }; };

describe('armazenamento frio síncrono', () => {
  it('grava, lê, regrava e apaga; o checkpoint corta o arquivo e o índice volta ao instante salvo', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'frio-')); try {
      for (const F of [criarFrio(baseMemoria()), criarFrio(await baseArquivo(join(dir, 'a.bin')))]) {
        F.gravar('ep', 1, { oque: 'treinou no pátio', n: [1, 2] }); F.gravar('ep', 2, { oque: 'ação com acento' });
        expect(F.ler('ep', 1)).toEqual({ oque: 'treinou no pátio', n: [1, 2] }); expect(F.ler('ep', 3)).toBeUndefined();
        const e = F._estado(); const salvo = { indice: new Map(e.pinos.indice), ...e.ler() };
        F.gravar('ep', 3, { oque: 'depois do checkpoint' }); F.gravar('ep', 1, { oque: 'regravado' }); expect(F.ler('ep', 1).oque).toBe('regravado');
        // restauração: índice antigo + corte do arquivo
        e.pinos.indice.clear(); for (const [k, v] of salvo.indice) e.pinos.indice.set(k, v); e.escrever(salvo);
        expect(F.ler('ep', 1).oque).toBe('treinou no pátio'); expect(F.ler('ep', 3)).toBeUndefined(); expect(F.estatisticas().bytes).toBe(salvo.tamanho);
        F.apagar('ep', 2); expect(F.tem('ep', 2)).toBe(false);
      }
    } finally { rmSync(dir, { recursive: true, force: true }); }
  });
  it('obra com janela e frio em arquivo: texto idêntico, episódios e memórias antigas fora da RAM, retomada idêntica com o mesmo arquivo', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'frio-obra-')); try {
      const op = { capitulos: 12, semente: 'frio', palavras: 900, leve: true };
      const a = corre(op);
      const arq = join(dir, 'obra.frio'); let ck = null;
      const b = corre({ ...op, limites: { historicoEmMemoria: 2 }, arquivarHistorico: () => {}, frio: criarFrio(await baseArquivo(arq)), checkpointACada: 8, aoCheckpoint: (c) => { ck = JSON.parse(JSON.stringify(c)); } });
      expect(b.hs).toEqual(a.hs);
      expect(b.fim.observabilidade.episodiosNoFrio).toBeGreaterThan(0);
      expect(JSON.stringify(b.fim.memoria)).toBe(JSON.stringify(a.fim.memoria)); // o resumo lê de volta do frio
      expect(statSync(arq).size).toBeGreaterThan(0); expect(b.fim.observabilidade.frio.tipo).toBe("arquivo");
      // retomada: o arquivo cresceu depois do checkpoint; a restauração corta e segue igual
      const c = corre({ ...op, limites: { historicoEmMemoria: 2 }, arquivarHistorico: () => {}, frio: criarFrio(await baseArquivo(arq)), retomar: ck });
      expect(c.hs).toEqual(a.hs.slice(8));
    } finally { rmSync(dir, { recursive: true, force: true }); }
  }, 240000);
});

describe('v4.18 · índice do frio paginado e checkpoint compacto', () => {
  it('índice em segmentos com filtro de Bloom: regravar, apagar, ausentes e restauração no meio', () => {
    const F = criarFrio(baseMemoria(), { paginaIndice: 32 }); const esperado = new Map();
    for (let i = 0; i < 400; i++) { F.gravar('ep', i, { i }); esperado.set(i, { i }); }
    const e = F._estado(); const salvo = { indice: [...e.pinos.indice], segs: e.pinos.segs.map((s) => ({ ...s })), st: { ...e.pinos.st }, ...e.ler() };
    for (let i = 0; i < 400; i += 7) F.gravar('ep', i, { i, r: 1 }); for (let i = 0; i < 400; i += 11) F.apagar('ep', i);
    for (let i = 0; i < 400; i++) expect(F.ler('ep', i)).toEqual(i % 11 === 0 ? undefined : i % 7 === 0 ? { i, r: 1 } : { i });
    expect(F.ler('ep', 99999)).toBeUndefined(); expect(F.tem('ep', 11)).toBe(false); expect(F.estatisticas().registros).toBe(400 - 37);
    expect(F.estatisticas().segmentosDoIndice).toBeGreaterThan(1); expect(F.estatisticas().segmentosDoIndice).toBeLessThanOrEqual(8); // v4.35: compactação em níveis (antes, um segmento por página do índice: 14)
    // restauração: o índice e os segmentos voltam ao instante salvo
    e.pinos.indice.clear(); for (const [k, v] of salvo.indice) e.pinos.indice.set(k, v); e.pinos.segs.length = 0; e.pinos.segs.push(...salvo.segs); Object.assign(e.pinos.st, salvo.st); e.escrever(salvo);
    for (const [i, v] of esperado) expect(F.ler('ep', i)).toEqual(v); expect(F.estatisticas().registros).toBe(400);
  });
  it('codificador: só objeto compartilhado ganha $id; listas e mapas de objetos simples viram tabela; a volta é idêntica', async () => {
    const { codificar, decodificar } = await import('../../engine/src/serializacao.js');
    const comp = { x: 1 }; const raiz = { eps: [{ a: 1, b: 'x' }, { a: 2, b: 'y' }, { a: 3, c: [1, 2] }, { a: 4, b: 'z' }], m: new Map([['k1', { p: 1 }], ['k2', { p: 2 }], ['k3', { p: 3, q: comp }]]), comp, de: [comp, comp], u: [undefined, NaN, -0] };
    const cod = codificar(raiz); const s = JSON.stringify(cod);
    expect((s.match(/"\$id"/g) || []).length).toBe(1); expect(s).toContain('"$t"'); expect(s).toContain('"$L"');
    const volta = decodificar(JSON.parse(s));
    expect(volta.eps).toEqual(raiz.eps); expect([...volta.m.keys()]).toEqual(['k1', 'k2', 'k3']); expect(volta.m.get('k3').q).toBe(volta.comp); expect(volta.de[0]).toBe(volta.comp); expect(volta.de[1]).toBe(volta.comp);
    expect(Object.keys(volta.eps[2])).toEqual(['a', 'c']); expect(volta.u[0]).toBeUndefined(); expect(Number.isNaN(volta.u[1])).toBe(true); expect(Object.is(volta.u[2], -0)).toBe(true);
  });
});
