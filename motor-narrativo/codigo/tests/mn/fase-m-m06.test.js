// Programa MN · MN-M06 (snapshots incrementais, compactação e reconstrução de projeções)
import { describe, it, expect } from 'vitest';
import { mkdtempSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path';
import * as M from '../../engine/src/index.js';

describe('MN-M06', () => {
  it('MN-M06 Comparar replay integral, snapshot mais deltas e restauração de backup sem apagar eventos', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'mn-m06-')); const A = await M.armazenamentoSqlite(join(dir, 'obra.sqlite')); const D = A.diario; await D.criarObra('o');
    const posse = (id, cap, objeto, dono) => ({ id, tipo: 'pegar', instante: { cap }, participantes: [{ id: dono }], causas: [], efeitos: [{ tipo: 'dono', sujeito: objeto, objeto: dono }] });
    const proj = () => M.criarProjecao(D, { obra: 'o', nome: 'posse', inicial: {}, aplicar: (s, e) => { for (const f of e.efeitos || []) if (f.tipo === 'dono') s[f.sujeito] = f.objeto; return s; } });
    const P = proj(); const lote = (de, n) => Array.from({ length: n }, (_, i) => posse(`e${de + i}`, de + i, `obj${(de + i) % 7}`, `p${(de + i) % 5}`));
    await D.anexar('o', 'principal', lote(1, 300)); await P.snapshot(); await D.anexar('o', 'principal', lote(301, 200)); await P.snapshot(); await D.anexar('o', 'principal', lote(501, 57));
    const integral = await P.reconstruir(); const inc = await P.projetar();
    expect(inc.estado).toEqual(integral.estado); expect(inc).toMatchObject({ doSnapshot: 500, aplicados: 57, ate: 557 }); expect(integral.aplicados).toBe(557); // o incremental só aplicou os deltas
    // compactar apaga snapshots antigos, nunca eventos; o resultado continua igual
    expect(await P.compactar()).toEqual({ apagados: 1, restam: 1 }); expect((await D.eventos('o', 'principal')).length).toBe(557); expect((await P.projetar()).estado).toEqual(integral.estado);
    // restauração de backup em processo/armazenamento novo: reconstrói do diário e dá o mesmo estado
    const b = await M.exportarBackup(A, dir, { obra: 'o' }); const A2 = await M.armazenamentoSqlite(join(mkdtempSync(join(tmpdir(), 'mn-m06b-')), 'obra.sqlite')); await M.restaurarBackup(b, A2, join(tmpdir(), `mn-m06c-${process.pid}`));
    const P2 = M.criarProjecao(A2.diario, { obra: 'o', nome: 'posse', inicial: {}, aplicar: (s, e) => { for (const f of e.efeitos || []) if (f.tipo === 'dono') s[f.sujeito] = f.objeto; return s; } });
    expect((await P2.projetar()).estado).toEqual(integral.estado); expect((await P2.reconstruir()).aplicados).toBe(557);
    // snapshot adulterado à mão é pego pela comparação com o replay integral
    const ks = await D.listarProjecoes('o', 'principal', 'posse'); const s = (await D.lerProjecao('o', 'principal', 'posse', ks[0])).valor; s.estado.fantasma = 'ladrão'; await D.gravarProjecao('o', 'principal', 'posse', ks[0], s);
    expect((await P.projetar()).estado).not.toEqual(integral.estado); expect((await P.reconstruir()).estado).toEqual(integral.estado); await A.fechar(); await A2.fechar();
  });
});
