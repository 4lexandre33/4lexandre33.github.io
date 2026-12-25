// Programa MN · MN-L05 (lotes em Worker, pausa e cancelamento)
import { describe, it, expect } from 'vitest';
import { mkdtempSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path'; import { execFileSync } from 'node:child_process';
import * as M from '../../engine/src/index.js';

const op = { semente: 'mn-l05', capitulos: 8, palavras: 600 };
const textos = async (dir) => { const A = await M.armazenamentoSqlite(join(dir, 'obra.sqlite')); const out = []; for (const k of await A.listar('capitulos', { prefixo: 'o@principal' })) out.push(M.hashTexto((await A.get('capitulos', k)).texto)); const man = await M.lerManifesto(A, 'o'); await A.fechar(); return { out, man }; };
const terminarEmOutroProcesso = (dir) => execFileSync(process.execPath, ['--no-warnings', 'tools/mn/lote-filho.mjs', '--dir', dir, '--semente', op.semente, '--capitulos', String(op.capitulos), '--palavras', String(op.palavras), '--tamanho', '2'], { encoding: 'utf8' });

describe('MN-L05', () => {
  it('MN-L05 Interromper enquanto grava e retomar em outro processo sem pular nem repetir um capítulo', async () => {
    // referência: tudo de uma vez, em outro processo
    const dRef = mkdtempSync(join(tmpdir(), 'mn-l05r-')); terminarEmOutroProcesso(dRef); const ref = await textos(dRef); expect(ref.out).toHaveLength(8);
    // pausa: o lote corrente termina e confirma; para antes do próximo
    const d1 = mkdtempSync(join(tmpdir(), 'mn-l05p-')); const W1 = await M.iniciarLoteEmWorker({ dir: d1, opcoes: op }); W1.pausar(); const p = await W1.terminado;
    expect(p.estado).toBe('pausado'); expect(p.lotes).toEqual([{ de: 1, ate: 2, fim: false }]); expect((await textos(d1)).man.capitulosAte).toBe(2);
    // cancelamento no meio da gravação do segundo lote (depois dos registros, antes do manifesto)
    const d2 = mkdtempSync(join(tmpdir(), 'mn-l05c-')); let cancelado = false;
    const W2 = await M.iniciarLoteEmWorker({ dir: d2, opcoes: op, aoEtapa: (e, n, c) => { if (n === 2 && e === 'eventos' && !cancelado) { cancelado = true; c.cancelar(); } } }); const r2 = await W2.terminado;
    expect(r2.estado).toBe('cancelado'); expect(cancelado).toBe(true); const meio = await textos(d2); expect(meio.man.capitulosAte).toBe(2); // o lote 2 pela metade não conta
    // retoma em outro processo: sem pular nem repetir, e igual à referência
    for (const d of [d1, d2]) { terminarEmOutroProcesso(d); const t = await textos(d); expect(t.out).toEqual(ref.out); expect(t.man.capitulos).toEqual([1, 2, 3, 4, 5, 6, 7, 8]); }
    // sem interrupção, o Worker vai até o fim sozinho
    const d3 = mkdtempSync(join(tmpdir(), 'mn-l05w-')); const r3 = await (await M.iniciarLoteEmWorker({ dir: d3, opcoes: op })).terminado; expect(r3.estado).toBe('concluido'); expect((await textos(d3)).out).toEqual(ref.out);
  }, 300000);
});
