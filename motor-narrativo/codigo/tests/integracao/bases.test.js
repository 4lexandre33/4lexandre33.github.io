// KB-A · bases de conhecimento: inventário com origem, licença, cobertura e uso
import { describe, it, expect } from 'vitest';
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import * as M from '../../engine/src/index.js';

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

  it('valência e frames verbais a partir das bases existentes', () => {
    // os 600 verbos mais usados nas bases, cada um com frame, transitividade e regência medidas (só contagens)
    const vs = M.verbosComValencia(); expect(vs.length).toBe(600);
    for (const v of vs) { const x = M.valenciaDe(v); expect(M.FRAMES_VERBAIS).toContain(x.frame); for (const r of x.regencias) expect(r.p === null || (r.p > 0 && r.p <= 1)).toBe(true); }
    const f = (v) => M.valenciaDe(v);
    for (const [v, prep] of [['gostar', 'de'], ['precisar', 'de'], ['pensar', 'em'], ['acreditar', 'em'], ['olhar', 'para'], ['sair', 'de'], ['chegar', 'a']]) { expect(f(v).regencias.map((r) => r.prep), v).toContain(prep); expect(['transitivo indireto', 'bitransitivo'], v).toContain(f(v).frame); }
    for (const v of ['ser', 'estar', 'ficar']) expect(f(v).frame, v).toBe('ligacao');
    for (const v of ['dar', 'pedir', 'entregar']) expect(f(v).frame, v).toBe('bitransitivo');
    expect(f('dormir').frame).toBe('intransitivo'); expect(f('perder').frame).toMatch(/transitivo direto|bitransitivo/);
    // a regência escrita à mão manda; a medida vem junto, com a proporção observada
    expect(f('confiar')).toMatchObject({ fonte: 'curada+corpus', frame: 'transitivo indireto' }); expect(f('confiar').regencias[0]).toMatchObject({ prep: 'em' }); expect(f('confiar').regencias[0].p).toBeGreaterThan(0.1);
    expect(f('lembrar-se').lema).toBe('lembrar'); expect(f('xyzar')).toBeNull();
    // o arquivo gerado declara a fonte e diz que são só contagens; e está no inventário com origem e licença
    expect(readFileSync(new URL('../../engine/src/dados/valencias.js', import.meta.url), 'utf8')).toMatch(/^\/\/ gerado por tools\/construir-valencias.mjs a partir de lexico\/combinacoes.txt \(só contagens\)/);
    const inv = JSON.parse(execFileSync(process.execPath, [RAIZ + 'tools/desenvolvimento/inventario-bases.mjs'], { encoding: 'utf8' })); expect(inv.problemas).toEqual([]);
  });
});

