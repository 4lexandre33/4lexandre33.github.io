// Programa MN · MN-I04 (edição superficial × alteração factual em ramo)
import { describe, it, expect } from 'vitest';
import { mkdtempSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path';
import * as M from '../../engine/src/index.js';

describe('MN-I04', () => {
  it('MN-I04 Alteração material exige aprovação, recalcula dependentes e preserva texto anterior', async () => {
    const A = await M.armazenamentoSqlite(join(mkdtempSync(join(tmpdir(), 'mn-i04-')), 'o.sqlite')); const D = A.diario; await D.criarObra('o');
    const ev = (id, tipo, cap, cena, quem, causas = [], efeitos = []) => ({ id, tipo, instante: { cap, cena }, participantes: quem.map((q) => ({ id: q })), causas, efeitos });
    await D.anexar('o', 'principal', [ev('e1', 'chegar', 1, 0, ['lara']), ev('e2', 'ferir', 1, 1, ['orestes', 'lara'], ['e1'], [{ tipo: 'fisico', sujeito: 'lara', objeto: 'mao_esquerda', valor: 'ferida' }]),
      ev('e3', 'enfaixar', 2, 0, ['nadia', 'lara'], [{ id: 'e2', tipo: 'efeito' }]), ev('e4', 'remar', 3, 0, ['lara'], ['e3'])]);
    const texto = 'Orestes empurrou Lara contra o cais, e ela machucou a mão esquerda. Ninguém viu. Lara não chorou.';
    await M.registrarTextoDaCena(A, 'o', 'principal', 'c1-s1', texto, { tipo: 'gerado' });
    const op = { cena: 'c1-s1', entidades: ['Lara', 'Orestes', 'Nádia'], declarados: [{ parte: 'mão', lado: 'esquerdo' }] };
    /* superficial: paráfrase que preserva os fatos entra no mesmo ramo, a versão anterior fica no histórico */
    const sup = await M.aplicarEdicao(A, 'o', 'principal', { ...op, textoProposto: 'Orestes empurrou Lara contra o cais; ela machucou a mão esquerda. Ninguém viu. Lara não chorou.' });
    expect(sup).toMatchObject({ tipo: 'superficial', aplicada: true, ramo: 'principal', versao: 2, preservada: 1 }); const vs = await M.lerVersoesDaCena(A, 'o', 'principal', 'c1-s1'); expect(vs.map((v) => v.versao)).toEqual([1, 2]); expect(vs[0].texto).toBe(texto);
    /* material sem aprovação: nada muda; vem o relatório com as mudanças e os dependentes recalculados */
    const evs0 = (await D.eventos('o', 'principal')).map((e) => e.id); const proposta = 'Orestes empurrou Lara contra o cais; ela machucou a mão direita. Ninguém viu. Lara não chorou.';
    const novaVersao = ev(undefined, 'ferir', 1, 1, ['orestes', 'lara'], ['e1'], [{ tipo: 'fisico', sujeito: 'lara', objeto: 'mao_direita', valor: 'ferida' }]);
    const pend = await M.aplicarEdicao(A, 'o', 'principal', { ...op, textoProposto: proposta, evento: 'e2', novaVersao, ramoNovo: 'mao-direita' });
    expect(pend).toMatchObject({ tipo: 'material', aplicada: false, pendente: true }); expect(pend.mudancas.map((m) => m.tipo)).toEqual(['corpo-lateralidade']); expect(pend.conflitos).toHaveLength(1);
    expect(pend.previa.dependentes.map((d) => d.id)).toEqual(['e3', 'e4']); expect((await M.lerVersoesDaCena(A, 'o', 'principal', 'c1-s1')).length).toBe(2); expect((await D.eventos('o', 'principal')).map((e) => e.id)).toEqual(evs0); expect(await D.revisao('o', 'mao-direita')).toBeNull();
    /* aprovada: ramo novo com o acontecimento substituído e o texto novo; ramo e texto anteriores intactos */
    const ok = await M.aplicarEdicao(A, 'o', 'principal', { ...op, textoProposto: proposta, evento: 'e2', novaVersao, ramoNovo: 'mao-direita', aprovacao: { quem: 'autora', motivo: 'continuidade com o capítulo 9' } });
    expect(ok).toMatchObject({ tipo: 'material', aplicada: true, ramo: 'mao-direita', preservado: 'principal', aRegenerar: ['e3', 'e4'] });
    expect((await D.eventos('o', 'mao-direita')).map((e) => e.id)).toEqual(['e1', 'e2~retcon']); expect((await D.eventos('o', 'principal')).map((e) => e.id)).toEqual(evs0);
    const vNovo = await M.lerVersoesDaCena(A, 'o', 'mao-direita', 'c1-s1'); expect(vNovo.at(-1)).toMatchObject({ texto: proposta, tipo: 'material', aprovadoPor: 'autora' }); expect(vNovo[0].herdadoDe).toBe('principal#1');
    expect((await M.lerVersoesDaCena(A, 'o', 'principal', 'c1-s1')).at(-1).texto).not.toBe(proposta);
    /* recusa virar promessa, sem acontecimento indicado, também é material: pendente sem aprovação */
    await M.registrarTextoDaCena(A, 'o', 'principal', 'c3-s0', 'Orestes recusou ajudar com o barco.');
    expect(await M.aplicarEdicao(A, 'o', 'principal', { cena: 'c3-s0', textoProposto: 'Orestes prometeu ajudar com o barco.' })).toMatchObject({ tipo: 'material', aplicada: false, pendente: true });
    await expect(M.aplicarEdicao(A, 'o', 'principal', { cena: 'nao-existe', textoProposto: 'x' })).rejects.toThrow(/sem texto/);
    await expect(M.aplicarEdicao(A, 'o', 'principal', { cena: 'c3-s0', textoProposto: 'Orestes prometeu ajudar com o barco.', aprovacao: { quem: 'autora' } })).rejects.toThrow(/ramo novo/);
    /* gerador real: capítulo de uma obra em lote durável, edição só de pontuação é superficial */
    const dir = mkdtempSync(join(tmpdir(), 'mn-i04r-')); const B = await M.armazenamentoSqlite(join(dir, 'o.sqlite'));
    await M.gerarLoteDuravel({ semente: 'mn-i04', capitulos: 2, palavras: 600 }, { A: B, dir, obra: 'o', tamanho: 2, gerarObra: M.gerarObra, eventoDoNucleo: M.eventoDoNucleo });
    const t = (await B.get('capitulos', 'o@principal:000000001')).texto; await M.registrarTextoDaCena(B, 'o', 'principal', 'cap1', t);
    expect(await M.aplicarEdicao(B, 'o', 'principal', { cena: 'cap1', textoProposto: t.replace(/;/g, ',') })).toMatchObject({ tipo: 'superficial', aplicada: true });
    await A.fechar(); await B.fechar();
  }, 240000);
});
