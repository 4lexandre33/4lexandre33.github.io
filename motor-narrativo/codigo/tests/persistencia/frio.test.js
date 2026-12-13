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
