// Programa MN · fase M (banco local e memória de grande escala)
import { describe, it, expect } from 'vitest';
import { mkdtempSync, writeFileSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import * as M from '../../engine/src/index.js';

describe('MN-M', () => {
  it('MN-M01 Criar, reabrir e migrar base temporária sem rede ou servidor e documentar suporte mínimo', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'mn-m01-')); const arq = join(dir, 'obra.sqlite');
    // criar: esquema 1, escrita e lote atômico
    const A = await M.armazenamentoSqlite(arq); expect(A.migracoesAplicadas).toEqual([1]); expect(A.versaoEsquema()).toBe(1);
    await A.put('capitulos', '000000001', { texto: 'á é ç' }); await A.lote([{ colecao: 'eventos', chave: 'e1', valor: { t: 1 } }, { colecao: 'eventos', chave: 'e2', valor: { t: 2 } }]);
    await expect(A.lote([{ colecao: 'eventos', chave: 'e3', valor: { t: 3 } }, { colecao: 'eventos', chave: 'e4' }])).rejects.toThrow(/valor ausente/);
    expect(await A.listar('eventos')).toEqual(['e1', 'e2']); // o lote que falhou não deixou e3
    await A.fechar();
    // reabrir em outro processo, sem rede, sem servidor e sem subprocesso: lê o que foi confirmado
    const leitor = join(dir, 'ler.mjs'); writeFileSync(leitor, `const { armazenamentoSqlite } = await import(${JSON.stringify(new URL('../../engine/src/armazenamento.js', import.meta.url).href)}); const A = await armazenamentoSqlite(process.argv[2]); console.log(JSON.stringify({ c: await A.get('capitulos', '000000001'), e: await A.listar('eventos'), m: A.migracoesAplicadas, v: A.versaoEsquema() })); await A.fechar();`);
    const out = JSON.parse(execFileSync(process.execPath, ['--no-warnings', '--import', './tools/mn/sem-rede.mjs', leitor, arq], { encoding: 'utf8', env: { PATH: process.env.PATH } }));
    expect(out).toEqual({ c: { texto: 'á é ç' }, e: ['e1', 'e2'], m: [], v: 1 });
    // migrar: uma migração nova roda uma vez, a antiga não repete
    const mig2 = [...M.MIGRACOES_SQLITE, { versao: 2, descricao: 'índice de teste', sql: 'CREATE INDEX IF NOT EXISTS ix_teste ON registros (colecao)' }];
    const B = await M.armazenamentoSqlite(arq, { migracoes: mig2 }); expect(B.migracoesAplicadas).toEqual([2]); expect(B.versaoEsquema()).toBe(2); await B.fechar();
    const C = await M.armazenamentoSqlite(arq, { migracoes: mig2 }); expect(C.migracoesAplicadas).toEqual([]); await C.fechar();
    // migração quebrada: recusa com o número e não marca como aplicada
    await expect(M.armazenamentoSqlite(arq, { migracoes: [...mig2, { versao: 3, descricao: 'quebrada', sql: 'CREATE TABLE registros (x)' }] })).rejects.toThrow(/migração 3 \(quebrada\)/);
    // a obra usa o SQLite como destino: capítulo que sai da RAM volta com o hash certo depois de reabrir
    const arq2 = join(dir, 'obra2.sqlite'); const D = await M.armazenamentoSqlite(arq2);
    const o = M.escreverObra({ semente: 'mn-m01', capitulos: 3, palavras: 600, limites: { capitulosEmMemoria: 1 }, armazenamento: D }); await o.persistir(); await D.fechar();
    const E = await M.armazenamentoSqlite(arq2); const c1 = await E.get('capitulos', '000000001'); expect(M.hashTexto(c1.texto)).toBe(o.observabilidade.hashes[0]); await E.fechar();
  }, 120000);
});
