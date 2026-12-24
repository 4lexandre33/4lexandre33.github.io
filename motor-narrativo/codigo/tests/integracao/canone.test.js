// v5.39 · P13-E-01: eventos canônicos com dependências — alterar um evento recalcula os dependentes; fidelidade configurável.
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

const CANONE = [
  { id: 'despertar', cap: 2, descricao: 'o herdeiro desperta os Seis Olhos', obrigatorio: true },
  { id: 'primeira-maldicao', cap: 4, descricao: 'a primeira maldição', depende: ['despertar'] },
  { id: 'mestre', cap: 6, descricao: 'o mestre aceita treiná-lo', depende: ['primeira-maldicao'] },
  { id: 'fenda', cap: 10, descricao: 'a fenda no ar', depende: ['mestre'], obrigatorio: true },
  { id: 'festival', cap: 5, descricao: 'o festival de inverno' },
];

describe('cânone', () => {
  it('eventos canônicos com dependências', () => {
    expect(M.validarCanone(CANONE)).toEqual([]);
    // adiar recalcula os dependentes, de forma transitiva, mantendo as distâncias; o independente não se mexe
    const a = M.alterarCanone(CANONE, 'primeira-maldicao', { cap: 8, motivo: 'a maldição chega mais tarde' });
    const cap = (r, id) => r.eventos.find((e) => e.id === id).cap;
    expect([cap(a, 'primeira-maldicao'), cap(a, 'mestre'), cap(a, 'fenda'), cap(a, 'festival')]).toEqual([8, 10, 14, 5]);
    expect(a.registro.map((x) => [x.id, x.mudou, x.para])).toEqual([['primeira-maldicao', 'capítulo', 8], ['mestre', 'capítulo', 10], ['fenda', 'capítulo', 14]]);
    expect(a.registro[1].motivo).toBe('depende de primeira-maldicao, que agora acontece no capítulo 8');
    expect(CANONE.find((e) => e.id === 'mestre').cap).toBe(6); // a lista original não muda
    // adiantar sem cruzar ninguém: nada a recalcular
    expect(M.alterarCanone(CANONE, 'mestre', { cap: 5 }).registro).toHaveLength(1);
    // remover com fidelidade alta: os dependentes ficam, marcados como precisando de nova causa
    const alta = M.alterarCanone(CANONE, 'primeira-maldicao', { removido: true }, { fidelidade: 0.9 });
    expect(alta.eventos.find((e) => e.id === 'mestre')).toMatchObject({ precisaNovaCausa: ['primeira-maldicao'] }); expect(alta.eventos.find((e) => e.id === 'mestre').removido).toBeUndefined();
    expect(alta.eventos.find((e) => e.id === 'fenda').precisaNovaCausa).toBeUndefined(); // o mestre continua existindo: a fenda ainda tem causa
    // remover com fidelidade baixa: o dependente cai junto, em cascata — mas o obrigatório nunca cai, fica marcado
    const baixa = M.alterarCanone(CANONE, 'primeira-maldicao', { removido: true }, { fidelidade: 0.2 });
    expect(baixa.eventos.find((e) => e.id === 'mestre').removido).toBe(true); expect(baixa.eventos.find((e) => e.id === 'fenda')).toMatchObject({ precisaNovaCausa: ['mestre'] });
    expect(baixa.eventos.find((e) => e.id === 'fenda').removido).toBeUndefined();
    expect(baixa.registro.map((x) => [x.id, x.mudou])).toEqual([['primeira-maldicao', 'removido'], ['mestre', 'derrubado'], ['fenda', 'precisa de nova causa']]);
    // validação: dependência inexistente, ordem invertida e ciclo são recusados
    expect(M.validarCanone([{ id: 'a', cap: 1, depende: ['x'] }])).toEqual(['a: depende de x, que não existe']);
    expect(M.validarCanone([{ id: 'a', cap: 1, depende: ['b'] }, { id: 'b', cap: 3 }])).toEqual(['a (cap 1) depende de b, que vem depois (cap 3)']);
    expect(M.validarCanone([{ id: 'a', cap: 3, depende: ['b'] }, { id: 'b', cap: 3, depende: ['a'] }])[0]).toMatch(/^ciclo: /);
    expect(M.alterarCanone(CANONE, 'nada', { cap: 1 })).toMatchObject({ ok: false, erros: ['evento desconhecido: nada'] });
    // o pacote real do Jujutsu continua válido (sem dependências declaradas)
    expect(M.validarCanone(M.PACOTES.jujutsu['eventos-canonicos'])).toEqual([]);
  });
});
