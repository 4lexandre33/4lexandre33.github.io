// Programa MN · MN-M09 (adaptadores do navegador e intercâmbio com o desktop)
import { describe, it, expect } from 'vitest';
import { mkdtempSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path';
import { IDBFactory } from 'fake-indexeddb';
import * as M from '../../engine/src/index.js';

describe('MN-M09', () => {
  it('MN-M09 Testar round-trip de pacote de obra e falhas de cota e versão em cada backend suportado', async () => {
    // uma obra de verdade, gerada em lotes no desktop (SQLite)
    const { gerarObra } = await import('../../engine/src/obra.js'); const dir = mkdtempSync(join(tmpdir(), 'mn-m09-'));
    const S = await M.armazenamentoSqlite(join(dir, 'o.sqlite')); let x; do { x = await M.gerarLoteDuravel({ semente: 'm09', capitulos: 4, palavras: 500 }, { A: S, dir, obra: 'o', tamanho: 2, gerarObra, eventoDoNucleo: M.eventoDoNucleo }); } while (!x.fim);
    const p0 = await M.exportarPacoteDeObra(S, { obra: 'o' }); expect(p0.registros.length).toBeGreaterThan(4);
    const backends = { memoria: () => M.armazenamentoMemoria(), arquivos: () => M.armazenamentoArquivos(mkdtempSync(join(tmpdir(), 'mn-m09a-'))), indexeddb: () => M.armazenamentoIndexedDB('mn-m09-' + Math.random(), new IDBFactory()), sqlite: () => M.armazenamentoSqlite(join(mkdtempSync(join(tmpdir(), 'mn-m09s-')), 'o.sqlite')) };
    // round-trip: desktop → navegador (IndexedDB) → arquivos → memória → outro SQLite; os registros chegam iguais em cada passo
    let p = p0; for (const nome of ['indexeddb', 'arquivos', 'memoria', 'sqlite']) { const B = await backends[nome](); expect((await M.importarPacoteDeObra(p, B)).registros).toBe(p0.registros.length); p = await M.exportarPacoteDeObra(B, { obra: 'o' }); expect(p.registros.map((r) => [r.chave, r.valor])).toEqual(p0.registros.map((r) => [r.chave, r.valor])); await B.fechar?.(); }
    // falhas, em cada backend: versão mais nova é recusada sem gravar; cota estourada para com diagnóstico
    for (const nome of Object.keys(backends)) {
      const B = await backends[nome](); const novo = { ...p0, formato: 2 }; await expect(M.importarPacoteDeObra(novo, B)).rejects.toMatchObject({ codigo: 'VERSAO' }); expect(await B.listar('capitulos', { prefixo: 'o@' })).toEqual([]);
      const C = M.comCota(B, 3000); const e = await M.importarPacoteDeObra(p0, C).catch((err) => err); expect(e.codigo, nome).toBe('COTA'); expect(e.diagnostico.cota).toBe(3000); expect(e.faltaram).toBeGreaterThan(0);
      const adulterado = structuredClone(p0); adulterado.registros[0].valor.texto += '!'; await expect(M.importarPacoteDeObra(adulterado, await backends[nome]())).rejects.toMatchObject({ codigo: 'IMPRESSAO' }); await B.fechar?.();
    }
    await S.fechar();
  }, 300000);
});
