// Programa MN · MN-Q06 (perfis de 5 mil e 10 mil com orçamento adaptativo)
import { describe, it, expect } from 'vitest';
import { mkdtempSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path';
import * as M from '../../engine/src/index.js';
import * as F from '../../tools/mn/fixtures.mjs';

describe('MN-Q06', () => {
  it('MN-Q06 Expansão tem função causal ou afetiva, falha de piso após revisão bloqueia publicação', async () => {
    expect(M.opcoesDoPerfil('5mil')).toMatchObject({ palavras: 5000, piso: 5000, perfil: '5mil' }); expect(M.opcoesDoPerfil('10mil', { semente: 'x' })).toMatchObject({ palavras: 10000, piso: 10000, semente: 'x' }); expect(() => M.opcoesDoPerfil('20mil')).toThrow(/desconhecido/);
    /* expansão: tudo o que entra além do capítulo-base tem função causal ou afetiva (nada de descrição ou exposição a mais) */
    let comExpansao = 0;
    for (const [pac, sem] of [[F.pacoteMaresDeVidro(M), 'q06'], [F.pacoteCidadeDosRelogios(M), 'q06'], [F.pacoteMaresDeVidro(M), 'h09b']]) {
      const o = M.escreverObra({ pacote: pac, semente: sem, capitulos: 3, palavras: 500, piso: 450 });
      for (const c of o.capitulos) { const a = M.auditarExpansao(c); expect(a.ok, a.semFuncao.join(' | ')).toBe(true); expect(c.palavrasCorpo).toBeGreaterThanOrEqual(450);
        const ex = c.frases.filter((f) => f.expansao); comExpansao += ex.length; for (const f of ex) expect(['descrever', 'perceber', 'expor']).not.toContain(f.movimento);
        for (const f of c.frases.filter((x) => x.funcaoExpansao === 'causal')) expect(f.ev?.length, f.texto).toBeGreaterThan(0); } }
    expect(comExpansao).toBeGreaterThan(0);
    /* perfil de 5 mil no piloto: publicado só o que atinge o piso, contado no texto final */
    const t0 = performance.now(); const o5 = M.escreverObra({ universo: 'jujutsu', semente: 'q06', capitulos: 2, ...M.opcoesDoPerfil('5mil') }); const ms5 = performance.now() - t0;
    for (const c of o5.capitulos) expect(M.palavrasDoCorpo(c.texto)).toBeGreaterThanOrEqual(5000);
    /* piso fora do alcance (desde a v5.77 o piloto chega a 10 mil nestes capítulos; 20 mil não): no lote durável nada é publicado (sem commit) e o diagnóstico diz quanto faltou */
    const dir = mkdtempSync(join(tmpdir(), 'mn-q06-')); const A = await M.armazenamentoSqlite(join(dir, 'o.sqlite'));
    const ctx = { A, dir, obra: 'o', tamanho: 1, gerarObra: M.gerarObra, eventoDoNucleo: M.eventoDoNucleo };
    let erro = null; try { await M.gerarLoteDuravel({ universo: 'jujutsu', semente: 'q06', capitulos: 2, ...M.opcoesDoPerfil('10mil'), piso: 20000 }, ctx); } catch (e) { erro = e; }
    expect(erro?.codigo).toBe('PISO'); expect(erro.diagnostico).toMatchObject({ capitulo: 1, piso: 20000, planejador: 'piloto' }); expect(erro.diagnostico.palavras).toBeGreaterThan(10000);
    expect(await M.lerManifesto(A, 'o')).toBeNull(); expect(await A.get('capitulos', 'o@principal:000000001')).toBeFalsy();
    /* no mundo livre o perfil de 5 mil também é bloqueado, porque não há material novo — e o motor diz isso em vez de encher */
    let e2 = null; try { await M.gerarLoteDuravel({ pacote: F.pacoteMaresDeVidro(M), semente: 'q06', capitulos: 2, ...M.opcoesDoPerfil('5mil') }, { ...ctx, obra: 'livre' }); } catch (e) { e2 = e; }
    expect(e2?.codigo).toBe('PISO'); expect(e2.diagnostico.causa).toMatch(/material novo/); expect(await M.lerManifesto(A, 'livre')).toBeNull();
    await A.fechar(); expect(ms5).toBeLessThan(120000);
  }, 400000);
});
