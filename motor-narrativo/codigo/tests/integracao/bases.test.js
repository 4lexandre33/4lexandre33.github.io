// KB-A · bases de conhecimento: inventário com origem, licença, cobertura e uso
import { describe, it, expect } from 'vitest';
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';

const RAIZ = new URL('../../', import.meta.url).pathname;
describe('bases de conhecimento (KB)', () => {
  it('inventário das bases com origem, licença e cobertura', () => {
    const r = JSON.parse(execFileSync(process.execPath, [RAIZ + 'tools/desenvolvimento/inventario-bases.mjs'], { encoding: 'utf8' }));
    expect(r.problemas).toEqual([]);
    const inv = JSON.parse(readFileSync(RAIZ + 'docs/desenvolvimento/INVENTARIO_BASES.json', 'utf8'));
    const nomes = inv.bases.map((b) => b.arquivo);
    for (const f of readdirSync(RAIZ + 'lexico').filter((x) => x.endsWith('.txt') && !x.startsWith('LICENCA'))) expect(nomes).toContain('lexico/' + f);
    for (const f of readdirSync(RAIZ + 'engine/src/dados')) expect(nomes).toContain('engine/src/dados/' + f);
    for (const b of inv.bases) { expect(b.origem).not.toBe('NÃO DECLARADA'); expect(b.licenca).not.toBe('NÃO DECLARADA'); expect(b.bytes).toBeGreaterThan(0); }
    // cobertura medida pelo cabeçalho onde existe (formas, frases, palavras do corpus)
    expect(inv.bases.find((b) => b.arquivo === 'lexico/lexico.txt').cobertura.formas).toBeTruthy();
    expect(inv.bases.find((b) => b.arquivo === 'lexico/combinacoes.txt').cobertura.ud_frases).toBeTruthy();
    // as bases grandes são de fato usadas pelo motor
    for (const f of ['lexico/lexico.txt', 'lexico/relacoes.txt', 'lexico/combinacoes.txt', 'lexico/afixos.txt']) expect(inv.bases.find((b) => b.arquivo === f).usadaNoMotor, f).toBe(true);
  });
});
