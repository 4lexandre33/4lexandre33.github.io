// Programa MN · MN-J05 — preparação (material, formulário e análise). A tarefa só conclui com leitores reais.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import * as M from '../../engine/src/index.js';
import { montarPacoteLeitura, analisarLeitura, testeDoSinal, paginaLeitura, CRITERIOS_LEITURA } from '../../tools/mn/leitura-cega.mjs';

describe('MN-J05 (preparação)', () => {
  it('MN-J05 preparação: pacote cego sem rótulo, chave separada e análise que não decide sem leitores', () => {
    const { pacote, chave } = montarPacoteLeitura(M, { universos: ['jujutsu'], sementes: ['t1'], janelas: [[5, 6], [9, 10]], capitulos: 10, palavras: 300, limite: 400 });
    expect(pacote.itens.length).toBeGreaterThan(0); expect(CRITERIOS_LEITURA.map((c) => c.id)).toEqual(['clareza', 'continuar', 'motivacao', 'surpresa']);
    const txt = JSON.stringify(pacote) + paginaLeitura(pacote); expect(txt).not.toMatch(/dramaturgia|padrao|padrão/); /* nada no que o leitor vê diz qual é qual */
    for (const it of pacote.itens) { expect(it.trechos).toHaveLength(2); expect(it.trechos[0]).not.toBe(it.trechos[1]); expect(it.trechos[0]).toContain('* * *'); expect(new Set([chave[it.id].trecho1, chave[it.id].trecho2])).toEqual(new Set(['padrao', 'dramaturgia'])); }
    /* sem respostas: nada é decidido */
    expect(analisarLeitura([], chave)).toMatchObject({ estado: 'sem leitores', leitores: 0, decisao: expect.stringMatching(/aguardando leitores reais/) });
    /* poucas respostas: insuficiente, mesmo que todas apontem para o mesmo lado (regra de mínimos, não leitores simulados) */
    const id = pacote.itens[0].id; const lado = chave[id].trecho1 === 'dramaturgia' ? 1 : 2;
    const r = analisarLeitura([{ leitor: 'x', avaliacoes: [{ par: id, escolhas: { clareza: lado, continuar: lado, motivacao: 'iguais', surpresa: lado } }, { par: 'zz', escolhas: {} }] }], chave);
    expect(r.estado).toBe('insuficiente'); expect(r.porCriterio.clareza.dramaturgia).toBe(1); expect(r.porCriterio.motivacao.iguais).toBe(1); expect(r.recusadas[0].motivo).toBe('par desconhecido');
    /* teste do sinal: 10 × 0 é significativo; 6 × 4 não */
    expect(testeDoSinal(10, 0)).toBeLessThan(0.01); expect(testeDoSinal(6, 4)).toBeGreaterThan(0.5); expect(testeDoSinal(0, 0)).toBe(1);
    /* o material registrado: 12 pares em dois conjuntos de 6, ~900 palavras por trecho, sem respostas ainda */
    const P = JSON.parse(readFileSync(new URL('../../docs/desenvolvimento/leitura-cega/pacote.json', import.meta.url))); expect(P.itens).toHaveLength(12); expect(P.conjuntos.A).toHaveLength(6);
    for (const it of P.itens) for (const n of it.palavras) { expect(n).toBeGreaterThan(600); expect(n).toBeLessThan(1000); }
    const R = JSON.parse(readFileSync(new URL('../../docs/desenvolvimento/leitura-cega/resultado.json', import.meta.url))); expect(R.estado).toBe('sem leitores');
  }, 300000);
});
