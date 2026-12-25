// Programa MN · MN-L08 (projeção de custo por perfil e pausa por margem de disco)
import { describe, it, expect } from 'vitest';
import { execFileSync } from 'node:child_process';
import { mkdtempSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path';
import * as M from '../../engine/src/index.js';
const CLI = new URL('../../tools/mn/projetar-custo.mjs', import.meta.url).pathname;
const pad = (n) => String(n).padStart(9, '0');

describe('MN-L08', () => {
  it('MN-L08 Projeção própria para 100, 1.000, 10.000, 50.000 e 100.000 capítulos; com margem de disco abaixo do limite o runner pausa com cursor salvo', async () => {
    /* o ajuste recupera o custo de um perfil conhecido e projeta os cinco tamanhos */
    const am = Array.from({ length: 50 }, (_, i) => ({ cap: i + 1, ms: 80 + 0.5 * (i + 1), bytes: 40000 }));
    const p = M.projetarCusto(am, { perfil: 'teste', espacoLivreBytes: 2 * 1024 ** 3, margemBytes: 256 * 1024 ** 2 });
    expect(p.modelo).toMatchObject({ a: 80, b: 0.5, bytesPorCapitulo: 40000, maiorCapituloMedido: 50 });
    expect(p.linhas.map((l) => l.capitulos)).toEqual([100, 1000, 10000, 50000, 100000]); expect(p.linhas[0].msTotal).toBe(80 * 100 + 0.5 * 100 * 101 / 2);
    expect(p.linhas.map((l) => l.extrapolacao)).toEqual([false, true, true, true, true]); expect(p.linhas.map((l) => l.cabe)).toEqual([true, true, true, false, false]);
    expect(p.capitulosQueCabem).toBe(Math.floor((2 * 1024 ** 3 - 256 * 1024 ** 2) / 40000)); expect(p.resumo[3]).toMatch(/não cabe com a margem/);
    expect(M.ajustarCusto([{ cap: 1, ms: 100 }, { cap: 2, ms: 90 }, { cap: 3, ms: 80 }]).b).toBe(0); /* custo que cai não vira custo negativo */
    expect(() => M.projetarCusto([{ cap: 1, ms: 5 }])).toThrow(/ao menos 2/);
    /* a projeção de cada perfil sai de medidas próprias desta máquina (CLI) */
    const rodar = (perfil) => JSON.parse(execFileSync('node', [CLI, '--perfil', perfil, '--amostra', '12', '--palavras', '300', '--json']).toString());
    for (const perfil of ['padrao', 'leve']) { const r = rodar(perfil); expect(r.perfil).toMatch(perfil); expect(r.modelo.amostras).toBe(11); expect(r.linhas).toHaveLength(5);
      expect(r.modelo.a + r.modelo.b).toBeGreaterThan(0); expect(r.modelo.bytesPorCapitulo).toBeGreaterThan(1000);
      for (let i = 1; i < 5; i++) { expect(r.linhas[i].msTotal).toBeGreaterThan(r.linhas[i - 1].msTotal); expect(r.linhas[i].discoBytes).toBeGreaterThan(r.linhas[i - 1].discoBytes); } }
    expect(() => execFileSync('node', [CLI, '--perfil', 'turbo'], { stdio: 'ignore' })).toThrow();
    /* runner: com o disco abaixo da margem antes do 2º lote, pausa sem gerar e salva o cursor; com espaço, retoma e termina igual */
    const op = { semente: 'mn-l08', capitulos: 6, palavras: 400 }; const GB = 1024 ** 3;
    const dir = mkdtempSync(join(tmpdir(), 'mn-l08-')); const A = await M.armazenamentoSqlite(join(dir, 'o.sqlite'));
    const livres = [10 * GB, 300 * 1024 ** 2]; let chamadas = 0; /* 1º lote com folga; antes do 2º, 300 MB livres para margem de 512 MB */
    const ctx = { A, dir, obra: 'o', tamanho: 2, gerarObra: M.gerarObra, eventoDoNucleo: M.eventoDoNucleo, margemBytes: 512 * 1024 ** 2, espacoLivre: async () => livres[Math.min(chamadas++, livres.length - 1)] };
    const r1 = await M.executarLotesComMargem(op, ctx);
    expect(r1).toMatchObject({ pausado: true, lotes: [{ de: 1, ate: 2 }] }); expect(r1.cursor).toMatchObject({ estado: 'pausada', proximoCapitulo: 3, revisao: 1 }); expect(r1.cursor.motivo).toMatch(/margem de disco/);
    expect(await A.get('cursor', 'o@principal')).toMatchObject({ estado: 'pausada', proximoCapitulo: 3 }); expect((await M.lerManifesto(A, 'o')).capitulosAte).toBe(2); expect(await A.get('capitulos', `o@principal:${pad(3)}`)).toBeFalsy();
    await A.fechar(); const A2 = await M.armazenamentoSqlite(join(dir, 'o.sqlite')); /* outro processo, mesmo banco */
    const r2 = await M.executarLotesComMargem(op, { ...ctx, A: A2, espacoLivre: async () => 10 * GB }); expect(r2).toMatchObject({ pausado: false, concluida: true, lotes: [{ de: 3, ate: 4 }, { de: 5, ate: 6 }] });
    expect(await A2.get('cursor', 'o@principal')).toMatchObject({ estado: 'concluida', proximoCapitulo: null });
    const dirRef = mkdtempSync(join(tmpdir(), 'mn-l08r-')); const B = await M.armazenamentoSqlite(join(dirRef, 'o.sqlite'));
    let x; do { x = await M.gerarLoteDuravel(op, { ...ctx, A: B, dir: dirRef }); } while (!x.fim);
    for (let n = 1; n <= 6; n++) expect((await A2.get('capitulos', `o@principal:${pad(n)}`)).texto).toBe((await B.get('capitulos', `o@principal:${pad(n)}`)).texto);
    await A2.fechar(); await B.fechar();
  }, 300000);
});
