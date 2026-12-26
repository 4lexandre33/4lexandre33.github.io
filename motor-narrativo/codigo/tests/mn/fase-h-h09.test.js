// Programa MN · MN-H09 (contar o corpo final e bloquear entrega curta)
import { describe, it, expect } from 'vitest';
import { mkdtempSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path';
import * as M from '../../engine/src/index.js';
import * as F from '../../tools/mn/fixtures.mjs';

describe('MN-H09', () => {
  it('MN-H09 Todos os capítulos liberados atingem piso escolhido ou retornam diagnóstico sem commit', async () => {
    expect(M.palavrasDoCorpo('Capítulo 3 — O começo\n\nUm dois três.\n\nQuatro.')).toBe(4); expect(M.palavrasDoCorpo('sem título aqui')).toBe(3);
    /* positivo: piloto e mundo livre com piso alcançável — todo capítulo liberado tem corpo ≥ piso, contado no texto final */
    const piloto = M.escreverObra({ universo: 'ilhas-de-sal', semente: 'mn-h09', capitulos: 2, palavras: 1200, piso: 900 });
    for (const c of piloto.capitulos) { expect(c.palavrasCorpo).toBe(M.palavrasDoCorpo(c.texto)); expect(c.palavrasCorpo).toBeGreaterThanOrEqual(900); }
    const livre = M.escreverObra({ pacote: F.pacoteMaresDeVidro(M), semente: 'h09', capitulos: 3, palavras: 500, piso: 400 }); /* desde a v5.71 (Q06) a expansão só entra com função causal ou afetiva */
    for (const c of livre.capitulos) expect(M.palavrasDoCorpo(c.texto)).toBeGreaterThanOrEqual(400);
    /* sem piso nada muda (mesmo texto) */
    expect(M.escreverObra({ pacote: F.pacoteMaresDeVidro(M), semente: 'h09', capitulos: 2, palavras: 500 }).capitulos.map((c) => c.texto)).toEqual(M.escreverObra({ pacote: F.pacoteMaresDeVidro(M), semente: 'h09', capitulos: 2, palavras: 500 }).capitulos.map((c) => c.texto));
    /* negativo: piso que o piloto não alcança — o capítulo curto não sai do gerador, vem o diagnóstico (desde a v5.77 o alvo acompanha o piso e o piloto chega a 3 mil; 20 mil continua fora do alcance) */
    const recebidos = []; let erro = null; try { for (const c of M.gerarObra({ universo: 'jujutsu', semente: 'mn-h09', capitulos: 3, palavras: 1200, piso: 20000 })) recebidos.push(c.numero); } catch (e) { erro = e; }
    expect(recebidos).toEqual([]); expect(erro.codigo).toBe('PISO'); expect(erro.diagnostico).toMatchObject({ capitulo: 1, piso: 20000, planejador: 'piloto' }); expect(erro.diagnostico.faltam).toBe(20000 - erro.diagnostico.palavras); expect(erro.message).toMatch(/Nada foi entregue/);
    /* mundo livre sem material para o piso: o motor para de encher e explica (não repete frase para bater a meta) */
    let e2 = null; try { M.escreverObra({ pacote: F.pacoteMaresDeVidro(M), semente: 'h09', capitulos: 3, palavras: 2000, piso: 2000 }); } catch (e) { e2 = e; }
    expect(e2.codigo).toBe('PISO'); expect(e2.diagnostico.causa).toMatch(/material novo/);
    expect(() => M.escreverObra({ capitulos: 1, piso: -3 })).toThrow(/piso inválido/);
    /* lote durável: piso não alcançado → sem commit (manifesto, capítulos e diário intactos); depois, com piso alcançável, commita */
    const dir = mkdtempSync(join(tmpdir(), 'mn-h09-')); const A = await M.armazenamentoSqlite(join(dir, 'o.sqlite'));
    const ctx = { A, dir, obra: 'o', tamanho: 2, gerarObra: M.gerarObra, eventoDoNucleo: M.eventoDoNucleo };
    await expect(M.gerarLoteDuravel({ semente: 'mn-h09', capitulos: 4, palavras: 1200, piso: 20000 }, ctx)).rejects.toMatchObject({ codigo: 'PISO' });
    expect(await M.lerManifesto(A, 'o')).toBeNull(); expect(await A.get('capitulos', 'o@principal:000000001')).toBeFalsy(); expect((await A.diario.eventos('o', 'principal')).length).toBe(0);
    const r = await M.gerarLoteDuravel({ semente: 'mn-h09', capitulos: 4, palavras: 1200, piso: 900 }, ctx); expect(r).toMatchObject({ de: 1, ate: 2 });
    for (const n of [1, 2]) expect(M.palavrasDoCorpo((await A.get('capitulos', `o@principal:00000000${n}`)).texto)).toBeGreaterThanOrEqual(900);
    await A.fechar();
    expect(M.negociarOpcoes({ piso: 900, capitulos: 2 }, { ambiente: 'cli', capacidades: { fs: true } }).ignoradas).toEqual([]);
  }, 300000);
});
