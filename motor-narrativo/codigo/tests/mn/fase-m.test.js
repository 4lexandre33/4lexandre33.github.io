// Programa MN · fase M (banco local e memória de grande escala)
import { describe, it, expect } from 'vitest';
import { mkdtempSync, writeFileSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import * as M from '../../engine/src/index.js';

describe('MN-M', () => {
  it('MN-M01 Criar, reabrir e migrar base temporária sem rede ou servidor e documentar suporte mínimo', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'mn-m01-')); const arq = join(dir, 'obra.sqlite');
    // criar: esquema 1, escrita e lote atômico
    const A = await M.armazenamentoSqlite(arq); expect(A.migracoesAplicadas).toEqual(M.MIGRACOES_SQLITE.map((m) => m.versao)); expect(A.versaoEsquema()).toBe(M.MIGRACOES_SQLITE.length);
    await A.put('capitulos', '000000001', { texto: 'á é ç' }); await A.lote([{ colecao: 'eventos', chave: 'e1', valor: { t: 1 } }, { colecao: 'eventos', chave: 'e2', valor: { t: 2 } }]);
    await expect(A.lote([{ colecao: 'eventos', chave: 'e3', valor: { t: 3 } }, { colecao: 'eventos', chave: 'e4' }])).rejects.toThrow(/valor ausente/);
    expect(await A.listar('eventos')).toEqual(['e1', 'e2']); // o lote que falhou não deixou e3
    await A.fechar();
    // reabrir em outro processo, sem rede, sem servidor e sem subprocesso: lê o que foi confirmado
    const leitor = join(dir, 'ler.mjs'); writeFileSync(leitor, `const { armazenamentoSqlite } = await import(${JSON.stringify(new URL('../../engine/src/armazenamento.js', import.meta.url).href)}); const A = await armazenamentoSqlite(process.argv[2]); console.log(JSON.stringify({ c: await A.get('capitulos', '000000001'), e: await A.listar('eventos'), m: A.migracoesAplicadas, v: A.versaoEsquema() })); await A.fechar();`);
    const out = JSON.parse(execFileSync(process.execPath, ['--no-warnings', '--import', './tools/mn/sem-rede.mjs', leitor, arq], { encoding: 'utf8', env: { PATH: process.env.PATH } }));
    expect(out).toEqual({ c: { texto: 'á é ç' }, e: ['e1', 'e2'], m: [], v: M.MIGRACOES_SQLITE.length });
    // migrar: uma migração nova roda uma vez, a antiga não repete
    const N0 = M.MIGRACOES_SQLITE.length; const mig2 = [...M.MIGRACOES_SQLITE, { versao: N0 + 1, descricao: 'índice de teste', sql: 'CREATE INDEX IF NOT EXISTS ix_teste ON registros (colecao)' }];
    const B = await M.armazenamentoSqlite(arq, { migracoes: mig2 }); expect(B.migracoesAplicadas).toEqual([N0 + 1]); expect(B.versaoEsquema()).toBe(N0 + 1); await B.fechar();
    const C = await M.armazenamentoSqlite(arq, { migracoes: mig2 }); expect(C.migracoesAplicadas).toEqual([]); await C.fechar();
    // migração quebrada: recusa com o número e não marca como aplicada
    await expect(M.armazenamentoSqlite(arq, { migracoes: [...mig2, { versao: N0 + 2, descricao: 'quebrada', sql: 'CREATE TABLE registros (x)' }] })).rejects.toThrow(new RegExp(`migração ${N0 + 2} \\(quebrada\\)`));
    // a obra usa o SQLite como destino: capítulo que sai da RAM volta com o hash certo depois de reabrir
    const arq2 = join(dir, 'obra2.sqlite'); const D = await M.armazenamentoSqlite(arq2);
    const o = M.escreverObra({ semente: 'mn-m01', capitulos: 3, palavras: 600, limites: { capitulosEmMemoria: 1 }, armazenamento: D }); await o.persistir(); await D.fechar();
    const E = await M.armazenamentoSqlite(arq2); const c1 = await E.get('capitulos', '000000001'); expect(M.hashTexto(c1.texto)).toBe(o.observabilidade.hashes[0]); await E.fechar();
  }, 120000);
  it('MN-M02 Dois ramos com IDs locais iguais permanecem isolados, referência órfã recusada', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'mn-m02-')); const arq = join(dir, 'obra.sqlite'); const A = await M.armazenamentoSqlite(arq); const Dz = A.diario;
    const o = M.escreverObra({ semente: 'mn-m02', capitulos: 2, palavras: 600 }); const N = o.nucleoAPI;
    const evs = []; for (let s = 0, e; (e = N.eventoPorId('ev_' + String(s).padStart(6, '0'))) || s < 3; s++) if (e) evs.push(M.eventoDoNucleo(e)); expect(evs.length).toBeGreaterThan(20);
    await Dz.criarObra('obra-1'); expect(await Dz.anexar('obra-1', 'principal', evs)).toBe(1);
    // ramo que diverge no meio: herda até a divergência e grava eventos próprios com os MESMOS IDs locais
    const k = Math.floor(evs.length / 2); const div = k; /* posição no diário (1..n) */ await Dz.criarRamo('obra-1', 'alt', { pai: 'principal', divergencia: div });
    const alt = evs.slice(k).map((e) => ({ ...e, tipo: 'alterado:' + e.tipo })); await Dz.anexar('obra-1', 'alt', alt);
    const P = await Dz.eventos('obra-1', 'principal'); const Q = await Dz.eventos('obra-1', 'alt');
    expect(P.map((e) => e.tipo)).toEqual(evs.map((e) => e.tipo)); // o principal não viu nada do ramo
    expect(Q.slice(0, k).map((e) => e.tipo)).toEqual(evs.slice(0, k).map((e) => e.tipo)); expect(Q.slice(k).every((e) => e.tipo.startsWith('alterado:'))).toBe(true);
    expect(new Set(Q.map((e) => e.id)).size).toBe(Q.length); expect(Q.map((e) => e.pos)).toEqual(Q.map((_, i) => i + 1));
    // duas obras com IDs iguais também ficam separadas
    await Dz.criarObra('obra-2'); await Dz.anexar('obra-2', 'principal', evs.slice(0, 3)); expect((await Dz.eventos('obra-2', 'principal')).length).toBe(3);
    // referência órfã: causa que não existe no ramo, ramo inexistente, ramo com pai inexistente; nada fica gravado
    const rev = await Dz.revisao('obra-1', 'principal'); const ult = P.at(-1).seq;
    await expect(Dz.anexar('obra-1', 'principal', [{ ...evs[0], id: 'ev_novo', seq: ult + 1, causas: ['ev_inexistente'] }])).rejects.toMatchObject({ codigo: 'ORFA' });
    expect(await Dz.revisao('obra-1', 'principal')).toBe(rev); expect((await Dz.eventos('obra-1', 'principal')).length).toBe(P.length);
    await expect(Dz.anexar('obra-1', 'nao-existe', [evs[0]])).rejects.toMatchObject({ codigo: 'ORFA' });
    await expect(Dz.criarRamo('obra-1', 'b', { pai: 'fantasma', divergencia: 1 })).rejects.toMatchObject({ codigo: 'ORFA' });
    await expect(Dz.anexar('obra-1', 'principal', [{ ...evs[1], seq: ult + 1 }])).rejects.toMatchObject({ codigo: 'DUPLICADO' }); // mesmo ID duas vezes no mesmo ramo
    // causa válida grava o vínculo; projeção por ramo leva a revisão
    await Dz.anexar('obra-1', 'principal', [{ ...evs[0], id: 'ev_efeito', seq: ult + 1, causas: [evs[0].id] }]); expect(await Dz.causasDe('obra-1', 'principal', 'ev_efeito')).toEqual([{ id: evs[0].id, tipo: 'causa' }]);
    await Dz.gravarProjecao('obra-1', 'alt', 'posse', 'ent_1', { dono: 'x' }); expect(await Dz.lerProjecao('obra-1', 'principal', 'posse', 'ent_1')).toBeUndefined(); expect((await Dz.lerProjecao('obra-1', 'alt', 'posse', 'ent_1')).valor).toEqual({ dono: 'x' });
    await A.fechar(); const B = await M.armazenamentoSqlite(arq); expect((await B.diario.eventos('obra-1', 'alt')).length).toBe(Q.length); await B.fechar(); // sobrevive à reabertura
  }, 120000);
  it('MN-M03 Falha em cada etapa deixa manifesto antigo ou novo completo, nunca combinação parcial', async () => {
    const { readFileSync } = await import('node:fs'); const { createHash } = await import('node:crypto');
    const o = M.escreverObra({ semente: 'mn-m03', capitulos: 4, palavras: 600 }); const N = o.nucleoAPI; const todos = []; for (let s = 0; todos.length < N.totalEventos() && s < 1e5; s++) { const e = N.eventoPorId('ev_' + String(s).padStart(6, '0')); if (e) todos.push(M.eventoDoNucleo(e)); } expect(todos.length).toBeGreaterThan(40);
    const porCap = (n) => todos.filter((e) => e.instante.cap === n); const cap = (n) => ({ numero: n, titulo: o.capitulos[n - 1].titulo, texto: o.capitulos[n - 1].texto });
    const loteDe = (a, b) => ({ obra: 'o', capitulos: [cap(a), cap(b)], eventos: [...porCap(a), ...porCap(b)], checkpoint: { capitulo: b }, arquivos: [{ nome: 'frio.bin', conteudo: 'frio até ' + b }] });
    // confere que o manifesto é inteiro: cada capítulo e o checkpoint que cita existem, os eventos batem com a revisão e o arquivo citado tem o hash
    const inteiro = async (A, dir, m) => { for (const n of m.capitulos) expect(await A.get('capitulos', `o@principal:${String(n).padStart(9, '0')}`), `cap ${n}`).toBeTruthy();
      expect((await A.get('checkpoints', 'o@principal')).capitulo).toBe(m.capitulosAte); const evs = await A.diario.eventos('o', 'principal');
      expect(evs.length).toBe(m.capitulos.flatMap(porCap).length); expect(await A.diario.revisao('o', 'principal')).toBe(m.revisaoDiario);
      for (const f of m.arquivos) expect(createHash('sha256').update(readFileSync(join(dir, f.arquivo))).digest('hex')).toBe(f.sha256); };
    for (const etapa of M.ETAPAS_LOTE) {
      const dir = mkdtempSync(join(tmpdir(), 'mn-m03-')); const A = await M.armazenamentoSqlite(join(dir, 'o.sqlite')); await A.diario.criarObra('o');
      const m1 = await M.gravarLoteDuravel(A, dir, loteDe(1, 2)); expect(m1).toMatchObject({ revisao: 1, capitulosAte: 2, capitulos: [1, 2] }); await inteiro(A, dir, m1);
      await expect(M.gravarLoteDuravel(A, dir, loteDe(3, 4), { falharEm: etapa })).rejects.toThrow(`queda simulada em ${etapa}`);
      const m = await M.lerManifesto(A, 'o'); expect(m, etapa).toEqual(m1); await inteiro(A, dir, m); // o antigo, inteiro
      expect(await A.get('capitulos', 'o@principal:000000003'), etapa).toBeUndefined(); // nada do lote que caiu
      expect(await M.arquivosOrfaos(dir, m), etapa).toEqual(['frio.bin.r2']); // a versão nova do arquivo ficou no disco, listada como órfã e não apagada
      const m2 = await M.gravarLoteDuravel(A, dir, loteDe(3, 4)); expect(m2).toMatchObject({ revisao: 2, capitulosAte: 4, capitulos: [1, 2, 3, 4] }); await inteiro(A, dir, m2); // e o novo, inteiro
      expect(await M.arquivosOrfaos(dir, m2)).toEqual(['frio.bin.r1']); /* a versão anterior fica no disco, sem uso, até alguém limpar */ expect(m2.arquivos.map((f) => f.arquivo)).toEqual(['frio.bin.r2']);
      await A.fechar();
    }
  }, 180000);
});
