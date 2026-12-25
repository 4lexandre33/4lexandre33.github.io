// Programa MN · MN-M07 (prova mínima: 1 milhão de eventos e 100 mil capítulos lógicos)
import { describe, it, expect } from 'vitest';
import { mkdtempSync, statSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path';
import * as M from '../../engine/src/index.js';

describe('MN-M07', () => {
  it('MN-M07 Reabrir banco e recuperar cadeia 100000 → 97001 → 121 → 5 e dívida aberta no 5', async () => {
    const arq = join(mkdtempSync(join(tmpdir(), 'mn-m07-')), 'o.sqlite'); let A = await M.armazenamentoSqlite(arq); let D = A.diario; await D.criarObra('o');
    const t0 = Date.now(); const N = 1_000_000; const lote = 20000; let n = 0; const marcos = { 5: 'divida', 121: 'cobranca', 97001: 'vinganca', 100000: 'desfecho' }; const causa = { cobranca: 'divida', vinganca: 'cobranca', desfecho: 'vinganca' };
    for (let b = 0; b < N / lote; b++) { const evs = []; for (let i = 0; i < lote; i++) { n++; const cap = Math.ceil(n / 10); const k = (n - 1) % 10 === 0 ? marcos[cap] : null;
      if (k === 'divida') evs.push({ id: 'divida', tipo: 'prometer', instante: { cap }, participantes: [{ id: 'caetano' }, { id: 'lara' }], causas: [], efeitos: [], papeis: { devedor: 'caetano', credor: 'lara', objeto: 'o barco' }, obrigacao: { janela: { de: 5, ate: null }, disparador: null, prioridade: 1, adiamentosMax: 0 } });
      else if (k) evs.push({ id: k, tipo: k, instante: { cap }, participantes: [{ id: 'caetano' }], causas: [{ id: causa[k], tipo: 'motivo' }], efeitos: [] });
      else evs.push({ id: 'e' + n, tipo: 'viver', instante: { cap }, participantes: [{ id: 'p' + (n % 997) }], causas: [], efeitos: [] }); }
      await D.anexar('o', 'principal', evs); }
    const msGravar = Date.now() - t0; await A.fechar();
    // reabre o banco (outro handle) e recupera a cadeia do capítulo 100000 até o 5, e a dívida aberta
    A = await M.armazenamentoSqlite(arq); D = A.diario; const t1 = Date.now();
    const des = await D.porId('o', 'principal', 'desfecho'); expect(des.instante.cap).toBe(100000);
    const o = await D.origens('o', 'principal', 'desfecho'); expect(o.caminhos).toEqual([['desfecho ←motivo', 'vinganca ←motivo', 'cobranca ←motivo', 'divida']]);
    const caps = await Promise.all(['desfecho', 'vinganca', 'cobranca', 'divida'].map(async (id) => (await D.porId('o', 'principal', id)).instante.cap)); expect(caps).toEqual([100000, 97001, 121, 5]);
    const s = await M.situacaoDasObrigacoes(D, 'o', 'principal', { cap: 100000, devedor: 'caetano' }); expect(s).toEqual([expect.objectContaining({ id: 'divida', aberta: 5, situacao: 'exigivel' })]);
    const msConsultar = Date.now() - t1; expect((await D.porCapitulos('o', 'principal', 50000, 50000)).length).toBe(10); // 100 mil capítulos lógicos, 10 eventos cada
    console.log(JSON.stringify({ eventos: n, capitulos: 100000, msGravar, msConsultar, bytes: statSync(arq).size }));
    expect(msConsultar).toBeLessThan(20000); await A.fechar();
  }, 600000);
});
