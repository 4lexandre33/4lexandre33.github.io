// Programa MN · MN-P03 (viagem de ida e volta entre mundos com relógios)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

describe('MN-P03', () => {
  it('MN-P03 Rastrear item, habilidade incompatível, custo, tempo local e efeito de retorno', () => {
    const conv = M.criarConversaoEntreUniversos({ regras: [{ id: 'r1', de: 'terra', para: 'fada', poder: 'item:lanterna', vira: 'luz de fada', recurso: 'brilho', custo: 0, autorizadaPor: 'autor' }, { id: 'r2', de: 'terra', para: 'fada', poder: 'nadar', vira: 'nadar', recurso: 'folego', custo: 0, autorizadaPor: 'autor' }] });
    const W = M.criarViagemEntreMundos({ mundos: { terra: { taxa: 1 }, fada: { taxa: 7 } }, conversao: conv, custo: { recurso: 'sementes', valor: 1 } });
    W.criarViajante('ana', { mundo: 'terra', idade: 12, itens: ['lanterna', 'celular', 'doce'], habilidades: ['nadar', 'programar'], recursos: { sementes: 1 } });
    // ida: paga a passagem, a lanterna tem regra (ativa), celular e doce ficam inertes (não somem), programar não existe lá
    const ida = W.viajar('ana', 'fada'); expect(ida.ok).toBe(true); expect(W.ver('ana').recursos.sementes).toBe(0);
    expect(ida.itens.map((i) => [i.nome, i.estado])).toEqual([['lanterna', 'ativo'], ['celular', 'inerte'], ['doce', 'inerte']]);
    expect(ida.habilidades.map((h) => [h.poder, h.estado])).toEqual([['nadar', 'disponivel'], ['programar', 'indisponivel']]);
    // tempo local: 70 dias no mundo das fadas são 10 dias na terra
    W.viver('ana', 70); expect(W.relogio()).toEqual({ terra: 10, fada: 70 }); expect(W.ver('ana').idade).toBe(+(12 + 70 / 365).toFixed(4));
    W.consumir('ana', 'lanterna'); expect(W.consumir('ana', 'celular').ok).toBe(false); // celular inerte não pode ser usado
    // volta: sem semente para pagar, não volta; noutra viagem com duas sementes, volta e o retorno traz os efeitos
    expect(W.viajar('ana', 'terra')).toMatchObject({ ok: false, motivo: expect.stringMatching(/custo da passagem/) });
    const R = M.criarViagemEntreMundos({ mundos: { terra: { taxa: 1 }, fada: { taxa: 7 } }, conversao: conv, custo: { recurso: 'sementes', valor: 1 } });
    R.criarViajante('ana', { mundo: 'terra', idade: 12, itens: ['lanterna', 'celular'], recursos: { sementes: 2 } }); R.viajar('ana', 'fada'); R.viver('ana', 70); R.consumir('ana', 'lanterna'); const volta = R.viajar('ana', 'terra');
    expect(volta.ok).toBe(true); expect(volta.itens.map((i) => [i.nome, i.estado])).toEqual([['lanterna', 'consumido'], ['celular', 'ativo']]); // o celular volta a funcionar em casa; a lanterna gasta fica gasta
    expect(R.relogio().terra).toBe(10); expect(R.ver('ana').idade).toBeGreaterThan(12.19); expect(R.registro.map((x) => [x.de, x.para])).toEqual([['terra', 'fada'], ['fada', 'terra']]);
  });
});
