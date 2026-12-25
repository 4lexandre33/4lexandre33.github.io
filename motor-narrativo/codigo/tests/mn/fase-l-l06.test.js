// Programa MN · MN-L06 (painel e CLI de diagnóstico por obra)
import { describe, it, expect } from 'vitest';
import { execFileSync } from 'node:child_process';
import { mkdtempSync } from 'node:fs'; import { tmpdir } from 'node:os';
import * as M from '../../engine/src/index.js';
const CLI = new URL('../../tools/mn/diagnostico.mjs', import.meta.url).pathname;
const rodar = (args) => { try { return { codigo: 0, saida: execFileSync('node', [CLI, ...args], { stdio: ['ignore', 'pipe', 'ignore'] }).toString() }; } catch (e) { return { codigo: e.status, saida: e.stdout?.toString() || '' }; } };

describe('MN-L06', () => {
  it('MN-L06 Exibir disco restante, último commit, estimativa por lote, gargalo e retomada segura', async () => {
    const dir = mkdtempSync(tmpdir() + '/mn-l06-'); const banco = dir + '/obra.sqlite'; const A = await M.armazenamentoSqlite(banco);
    const op = { semente: 'mn-l06', capitulos: 6, palavras: 400 }; const ctx = { A, dir, obra: 'o', tamanho: 2, gerarObra: M.gerarObra, eventoDoNucleo: M.eventoDoNucleo };
    await M.gerarLoteDuravel(op, ctx); await M.gerarLoteDuravel(op, ctx); await A.fechar(); /* dois lotes confirmados: capítulos 1–4 */
    const t0 = performance.now(); const r = rodar(['--banco', banco, '--dir', dir, '--obra', 'o', '--json']); const ms = performance.now() - t0;
    expect(r.codigo).toBe(0); const d = JSON.parse(r.saida);
    expect(d.disco.livreBytes).toBeGreaterThan(0); expect(d.disco.estado).toBe('ok'); expect(d.disco.capitulosQueCabem).toBeGreaterThan(2);
    expect(d.ultimoCommit).toMatchObject({ revisao: 2, capitulo: 4, comCheckpoint: true }); expect(d.ultimoCommit.quando).toMatch(/^\d{4}-/);
    expect(d.estimativa).toMatchObject({ capitulosRestantes: 2, lotesRestantes: 1 }); expect(d.estimativa.msPorCapitulo).toBeGreaterThan(0); expect(d.estimativa.msPorLote).toBeCloseTo(d.estimativa.msPorCapitulo * 2, 5);
    expect(['gerar', 'gravar'].some((e) => d.gargalo.principal.etapa.startsWith(e))).toBe(true); expect(d.gargalo.gravacao.etapa).toBeTruthy();
    expect(d.retomada).toMatchObject({ segura: true, de: 5 }); expect(d.linhas).toHaveLength(5);
    expect(ms).toBeLessThan(15000); /* custo: abrir o banco e ler manifesto, checkpoint e tempos */
    /* a retomada que o diagnóstico promete funciona: o próximo lote começa no 5 */
    const A2 = await M.armazenamentoSqlite(banco); const prox = await M.gerarLoteDuravel(op, { ...ctx, A: A2 }); expect(prox).toMatchObject({ de: 5, ate: 6, fim: true });
    /* negativos: obra concluída, checkpoint sumido e disco abaixo da margem não são retomada segura (código 3) */
    await A2.fechar(); const fim = rodar(['--banco', banco, '--dir', dir, '--obra', 'o', '--capitulos', '6', '--json']); expect(fim.codigo).toBe(3); expect(JSON.parse(fim.saida).retomada.motivo).toMatch(/concluída/);
    const dir2 = mkdtempSync(tmpdir() + '/mn-l06b-'); const b2 = dir2 + '/obra.sqlite'; const B = await M.armazenamentoSqlite(b2); await M.gerarLoteDuravel(op, { ...ctx, A: B, dir: dir2 });
    const semCk = await B.get('checkpoints', 'o@principal'); expect(semCk).toBeTruthy(); await B.put('checkpoints', 'o@principal', null); await B.fechar();
    const r2 = rodar(['--banco', b2, '--dir', dir2, '--obra', 'o', '--capitulos', '6', '--json']); expect(r2.codigo).toBe(3); expect(JSON.parse(r2.saida).retomada.motivo).toMatch(/não foi encontrado/);
    const r3 = rodar(['--banco', banco, '--dir', dir, '--obra', 'o', '--capitulos', '9', '--margem-mb', String(1e9), '--json']); const d3 = JSON.parse(r3.saida);
    expect(d3.disco.estado).toBe('pausar'); expect(d3.retomada.segura).toBe(false); expect(d3.retomada.motivo).toMatch(/abaixo da margem/);
    /* sem dado, não inventa: o mesmo cálculo do painel do site devolve "desconhecido" e "sem lote medido" */
    const v = M.diagnosticarObra({ totalCapitulos: 10 }); expect(v.disco.estado).toBe('desconhecido'); expect(v.estimativa.msPorCapitulo).toBeNull(); expect(v.linhas[2]).toMatch(/sem lote medido/); expect(v.retomada).toMatchObject({ segura: true, de: 1 });
    const t = M.diagnosticarObra({ totalCapitulos: 100, espacoLivreBytes: 300 * 1024 * 1024, manifesto: { revisao: 3, capitulosAte: 10, checkpoint: true }, lotes: [{ de: 1, ate: 10, msGerar: 900, msGravar: 100, bytes: 10 * 4 * 1024 * 1024 }] });
    expect(t.disco).toMatchObject({ estado: 'insuficiente', capitulosQueCabem: 11 }); expect(t.linhas[0]).toMatch(/não cabe tudo/);
  }, 240000);
});
