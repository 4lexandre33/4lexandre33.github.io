// Programa MN · MN-K02 (comandos escritos de revisão com gramática restrita)
import { describe, it, expect } from 'vitest';
import { mkdtempSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path';
import * as M from '../../engine/src/index.js';

describe('MN-K02', () => {
  it('MN-K02 Comando ambíguo gera prévia e nunca altera fatos automaticamente', async () => {
    /* gramática restrita: o que está fora é recusado com motivo */
    expect(M.interpretarComando('troque "mão esquerda" por "mão direita" na cena c1')).toMatchObject({ ok: true, comando: { acao: 'trocar', de: 'mão esquerda', para: 'mão direita', cena: 'c1' } });
    expect(M.interpretarComando('remova a frase "Ninguém viu." da cena c1').comando).toMatchObject({ acao: 'remover', de: 'Ninguém viu.', cena: 'c1' });
    expect(M.interpretarComando('insira "Chovia." antes de "Lara" na cena c2 na segunda ocorrência').comando).toMatchObject({ acao: 'inserir', novo: 'Chovia.', ancora: 'Lara', posicao: 'antes', ocorrencia: 2 });
    expect(M.interpretarComando('restaure a versão 1 da cena c1').comando).toMatchObject({ acao: 'restaurar', versao: 1, cena: 'c1' });
    expect(M.interpretarComando('deixe a cena mais tensa')).toMatchObject({ ok: false, motivo: expect.stringMatching(/fora da gramática/) });
    expect(M.interpretarComando('troque mão esquerda por mão direita').ok).toBe(false); expect(M.interpretarComando('troque "a" por "b" e "c"').ok).toBe(false);

    const A = await M.armazenamentoSqlite(join(mkdtempSync(join(tmpdir(), 'mn-k02-')), 'o.sqlite')); await A.diario.criarObra('o');
    const t1 = 'Orestes empurrou Lara contra o cais, e ela machucou a mão esquerda. Ninguém viu. Lara não chorou.';
    const t2 = 'Lara remou até a ilha. Nádia esperava no cais. Lara acenou para Nádia.';
    await M.registrarTextoDaCena(A, 'o', 'principal', 'c1', t1, { tipo: 'gerado' }); await M.registrarTextoDaCena(A, 'o', 'principal', 'c2', t2, { tipo: 'gerado' });
    const op = { cenas: ['c1', 'c2'], entidades: ['Lara', 'Orestes', 'Nádia'], declarados: [{ parte: 'mão', lado: 'esquerdo' }] };
    const versoes = async () => [(await M.lerVersoesDaCena(A, 'o', 'principal', 'c1')).length, (await M.lerVersoesDaCena(A, 'o', 'principal', 'c2')).length];

    /* ambíguo — trecho em duas cenas sem dizer qual: só prévia, nada gravado, nem com aprovação */
    const a1 = await M.executarComando(A, 'o', 'principal', 'troque "cais" por "porto"', { ...op, aprovacao: { quem: 'autora' }, ramoNovo: 'x' });
    expect(a1).toMatchObject({ aplicada: false, ambiguo: true }); expect(a1.previa.candidatas).toEqual(['c1', 'c2']); expect(await versoes()).toEqual([1, 1]); expect(await A.diario.revisao('o', 'x')).toBeNull();
    /* ambíguo — várias ocorrências na cena sem dizer qual; prévia mostra o texto proposto da primeira */
    const a2 = await M.executarComando(A, 'o', 'principal', 'troque "Lara" por "a moça" na cena c2', op);
    expect(a2.ambiguo).toBe(true); expect(a2.previa.ambiguidades[0]).toMatch(/aparece 2 vezes/); expect(a2.previa.textoProposto.startsWith('a moça remou')).toBe(true); expect(await versoes()).toEqual([1, 1]);
    /* ambíguo — pronome solto como trecho novo; trecho inexistente; ocorrência que não existe */
    expect((await M.executarComando(A, 'o', 'principal', 'troque "Orestes" por "ele" na cena c1', op)).previa.ambiguidades[0]).toMatch(/pronome solto/);
    expect((await M.executarComando(A, 'o', 'principal', 'remova "barco" da cena c1', op)).previa.ambiguidades[0]).toMatch(/não aparece/);
    expect((await M.executarComando(A, 'o', 'principal', 'troque "Lara" por "Lia" na cena c2 na terceira ocorrência', op)).ambiguo).toBe(true); expect(await versoes()).toEqual([1, 1]);

    /* sem ambiguidade e sem mudar fato: entra como versão nova no mesmo ramo */
    const s1 = await M.executarComando(A, 'o', 'principal', 'troque ", e ela machucou" por "; ela machucou" na cena c1', op);
    expect(s1).toMatchObject({ aplicada: true, tipo: 'superficial', ramo: 'principal' }); expect(await versoes()).toEqual([2, 1]);
    /* sem ambiguidade mas mudando fato: pendente, nada gravado; com aprovação, vai para ramo novo e o original fica */
    const m1 = await M.executarComando(A, 'o', 'principal', 'troque "mão esquerda" por "mão direita" na cena c1', op);
    expect(m1).toMatchObject({ aplicada: false, pendente: true, tipo: 'material' }); expect(m1.mudancas.map((m) => m.tipo)).toContain('corpo-lateralidade'); expect(await versoes()).toEqual([2, 1]);
    const m2 = await M.executarComando(A, 'o', 'principal', 'troque "mão esquerda" por "mão direita" na cena c1', { ...op, aprovacao: { quem: 'autora', motivo: 'continuidade' }, ramoNovo: 'mao-direita' });
    expect(m2).toMatchObject({ aplicada: true, ramo: 'mao-direita', preservado: 'principal' }); expect((await M.lerVersoesDaCena(A, 'o', 'principal', 'c1')).at(-1).texto).toContain('mão esquerda');
    expect((await M.lerVersoesDaCena(A, 'o', 'mao-direita', 'c1')).at(-1).texto).toContain('mão direita');
    /* remover uma frase com fato (quem viu) também fica pendente; todas as ocorrências de nome trocado por outro nome: material */
    expect((await M.executarComando(A, 'o', 'principal', 'remova a frase "Ninguém viu." da cena c1', op)).pendente).toBe(true);
    expect((await M.executarComando(A, 'o', 'principal', 'troque "Lara" por "Nádia" na cena c2 em todas as ocorrências', op)).pendente).toBe(true); expect(await versoes()).toEqual([2, 1]);
    /* restaurar versão que só difere na pontuação: entra sem aprovação, como versão nova */
    const r1 = await M.executarComando(A, 'o', 'principal', 'restaure a versão 1 da cena c1', op); expect(r1).toMatchObject({ aplicada: true, tipo: 'superficial', versao: 3 }); expect((await M.lerVersoesDaCena(A, 'o', 'principal', 'c1')).at(-1).texto).toBe(t1);
    /* no gerador real: o nome do protagonista aparece várias vezes no capítulo — sem dizer qual, só prévia; em todas, mudança de fato pendente */
    const o = M.escreverObra({ universo: 'jujutsu', semente: 'k02', capitulos: 1, palavras: 300 }); const tx = o.capitulos[0].texto; await M.registrarTextoDaCena(A, 'o', 'principal', 'cap1', tx, { tipo: 'gerado' });
    const g1 = await M.executarComando(A, 'o', 'principal', 'troque "Gojo" por "Satoru" na cena cap1', { entidades: ['Gojo', 'Satoru'] }); expect(g1.ambiguo).toBe(true); expect(g1.previa.ocorrencias).toBeGreaterThan(1);
    const g2 = await M.executarComando(A, 'o', 'principal', 'troque "Gojo" por "Satoru" na cena cap1 em todas as ocorrências', { entidades: ['Gojo', 'Satoru'] }); expect(g2.aplicada).toBe(false); expect(g2.pendente).toBe(true);
    expect((await M.lerVersoesDaCena(A, 'o', 'principal', 'cap1')).map((v) => v.texto)).toEqual([tx]);
    await A.fechar();
  }, 120000);
});
