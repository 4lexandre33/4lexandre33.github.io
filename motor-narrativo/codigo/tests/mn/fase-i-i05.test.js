// Programa MN · MN-I05 (histórico de edições e exportação por volume)
import { describe, it, expect } from 'vitest';
import { execFileSync } from 'node:child_process';
import { mkdtempSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path';
import * as M from '../../engine/src/index.js';
const IDX = new URL('../../engine/src/index.js', import.meta.url).href;

describe('MN-I05', () => {
  it('MN-I05 Restaurar original e edição, conferir ordem e contagem em novo processo', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'mn-i05-')); const banco = join(dir, 'o.sqlite'); const A = await M.armazenamentoSqlite(banco);
    await M.gerarLoteDuravel({ semente: 'mn-i05', capitulos: 4, palavras: 600 }, { A, dir, obra: 'o', tamanho: 4, gerarObra: M.gerarObra, eventoDoNucleo: M.eventoDoNucleo });
    const pad = (n) => String(n).padStart(9, '0'); const orig = {}; for (const n of [1, 2]) { orig[n] = (await A.get('capitulos', `o@principal:${pad(n)}`)).texto; await M.registrarTextoDaCena(A, 'o', 'principal', `cap${n}`, orig[n], { tipo: 'gerado' }); }
    /* cap. 1: edição superficial e depois restauração do original; cap. 2: edição superficial que fica */
    const ed1 = orig[1].replace(/;/g, ','); const ed2 = orig[2].replace(/;/g, ',') + ' ';
    expect(await M.aplicarEdicao(A, 'o', 'principal', { cena: 'cap1', textoProposto: ed1 })).toMatchObject({ tipo: 'superficial', versao: 2 });
    const rest = await M.restaurarVersao(A, 'o', 'principal', 'cap1', 1, { quem: 'autora' }); expect(rest).toMatchObject({ versao: 3, tipo: 'restauracao', restaura: 1 });
    expect(await M.aplicarEdicao(A, 'o', 'principal', { cena: 'cap2', textoProposto: ed2 })).toMatchObject({ tipo: 'superficial', versao: 2 });
    const h1 = await M.historicoDeEdicoes(A, 'o', 'principal', 'cap1'); expect(h1.map((v) => [v.versao, v.tipo, v.restaura])).toEqual([[1, 'gerado', null], [2, 'superficial', null], [3, 'restauracao', 1]]);
    await expect(M.restaurarVersao(A, 'o', 'principal', 'cap1', 9)).rejects.toThrow(/não existe/);
    const aqui = { atual: await M.exportarVolume(A, 'o', 'principal', { de: 1, ate: 4, versao: 'atual', volume: 'I' }), original: await M.exportarVolume(A, 'o', 'principal', { de: 1, ate: 4, versao: 'original', volume: 'I' }) };
    await A.fechar();
    /* novo processo: o mesmo banco, a mesma exportação */
    const script = `const M = await import(${JSON.stringify(IDX)}); const A = await M.armazenamentoSqlite(${JSON.stringify(banco)}); const r = {}; for (const v of ['atual', 'original']) r[v] = await M.exportarVolume(A, 'o', 'principal', { de: 1, ate: 4, versao: v, volume: 'I' }); r.hist = await M.historicoDeEdicoes(A, 'o', 'principal', 'cap1'); await A.fechar(); console.log(JSON.stringify(r));`;
    const fora = JSON.parse(execFileSync('node', ['--input-type=module', '-e', script], { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim().split('\n').at(-1));
    for (const v of ['atual', 'original']) { expect(fora[v].ordem).toEqual([1, 2, 3, 4]); expect(fora[v].impressao).toBe(aqui[v].impressao); expect(fora[v].palavras).toBe(aqui[v].palavras); expect(fora[v].capitulos).toEqual(aqui[v].capitulos); }
    expect(fora.hist).toEqual(h1);
    /* conferência das contagens e do conteúdo: o original é o texto gerado; o atual tem o cap. 1 restaurado e o cap. 2 editado */
    for (const c of fora.original.capitulos) expect(c.palavras).toBeGreaterThan(0);
    expect(fora.original.texto.split('\n\n').length).toBeGreaterThanOrEqual(4); expect(fora.original.texto.startsWith(orig[1])).toBe(true);
    expect(fora.atual.capitulos.map((c) => c.versao)).toEqual([3, 2, 'lote', 'lote']); expect(fora.atual.texto.startsWith(orig[1])).toBe(true); expect(fora.atual.texto).toContain(ed2);
    expect(fora.atual.impressao).not.toBe(fora.original.impressao); expect(fora.original.palavras).toBe(fora.original.capitulos.reduce((t, c) => t + c.palavras, 0));
  }, 240000);
});
