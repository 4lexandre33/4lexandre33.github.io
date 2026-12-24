// v5.39 · P18-K: dramaturgia — do motivo ao drama.
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

describe('dramaturgia: do motivo ao drama', () => {
  it('conflito nasce de objetivos incompatíveis, com apostas ditas antes', () => {
    const OBJ = [
      { id: 'o1', dono: 'G', descricao: 'proteger a vila', quer: { vila: 'de pé' }, custo: 3 },
      { id: 'o2', dono: 'X', descricao: 'arrasar a vila', quer: { vila: 'em ruínas' } },
      { id: 'o3', dono: 'G', descricao: 'ficar com o selo', recurso: 'selo', exclusivo: true, custo: 2 },
      { id: 'o4', dono: 'A', descricao: 'entregar o selo ao clã', recurso: 'selo' },
      { id: 'o5', dono: 'G', descricao: 'fugir com Shoko', quer: { vila: 'abandonada' }, custo: 2 },
      { id: 'o6', dono: 'A', descricao: 'atravessar o rio', pre: { ponte: 'inteira' } },
      { id: 'o7', dono: 'X', descricao: 'vingar o irmão', oponentes: ['A'] },
      { id: 'o8', dono: 'A', descricao: 'dormir', estado: 'concluido', quer: { vila: 'de pé' } },
    ];
    const C = M.detectarConflitos(OBJ, { mundo: { ponte: 'caída' }, recursos: { G: 5 } });
    const de = (t) => C.filter((c) => c.tipo === t);
    // entre agentes: valores opostos, recurso exclusivo, oposição declarada
    expect(de('entre-agentes').map((c) => c.objetivos.join('+')).sort()).toEqual(['o1+o2', 'o2+o5', 'o3+o4', 'o4+o7', 'o6+o7']); // X × A: o7 contra os dois objetivos ativos de A
    expect(de('entre-agentes').find((c) => c.objetivos.join() === 'o3,o4').motivo).toBe('os dois querem selo, e só um pode ter');
    expect(de('entre-agentes').find((c) => c.objetivos.join() === 'o1,o2').motivo).toBe('vila: um quer "de pé", o outro "em ruínas"');
    expect(de('entre-agentes').some((c) => c.motivo === 'oposição declarada' && c.entre.includes('X') && c.entre.includes('A'))).toBe(true);
    // interno: G quer a vila de pé e abandonada; e os custos dele (3 + 2 + 2) passam do que ele tem (5)
    expect(de('interno').map((c) => c.motivo)).toEqual(['G quer vila = "de pé" e também "abandonada"', 'custam 7 juntos e G só tem 5']);
    // contra o mundo: a ponte caída
    expect(de('contra-o-mundo')).toEqual([{ tipo: 'contra-o-mundo', entre: ['A'], objetivos: ['o6'], motivo: 'precisa de ponte = "inteira", e o mundo tem "caída"' }]);
    // objetivo encerrado não entra em conflito; sem objetivos incompatíveis, não há conflito inventado
    expect(C.some((c) => c.objetivos.includes('o8'))).toBe(false);
    expect(M.detectarConflitos([{ id: 'a', dono: 'G', quer: { x: 1 } }, { id: 'b', dono: 'A', quer: { y: 2 } }])).toEqual([]);
    // apostas ditas antes: a tentativa sem aposta prévia é recusada; a aposta dita depois não vale
    const AP = M.criarApostas();
    expect(AP.tentar('o1', { cap: 3 })).toMatchObject({ ok: false, motivo: 'tentativa sem aposta dita antes' });
    AP.declarar('o1', { perde: 'a casa de Shoko queima se ele falhar', cap: 3, passo: 2 });
    expect(AP.tentar('o1', { cap: 3, passo: 1 })).toMatchObject({ ok: false, motivo: 'a aposta só foi dita depois da tentativa' });
    expect(AP.tentar('o1', { cap: 3, passo: 2 }).ok).toBe(false); // no mesmo instante também não: tem de vir antes
    expect(AP.tentar('o1', { cap: 4, desfecho: 'simMas' })).toEqual({ ok: true, aposta: expect.objectContaining({ perde: 'a casa de Shoko queima se ele falhar' }) });
    AP.declarar('o1', { perde: 'a vila inteira', cap: 6 }); expect(AP.tentar('o1', { cap: 7 }).aposta.perde).toBe('a vila inteira'); // a aposta cresce
    expect(AP.log().filter((x) => x.evento === 'tentativa').map((x) => x.aposta)).toEqual(['a casa de Shoko queima se ele falhar', 'a vila inteira']);
    expect(AP.recusas()).toHaveLength(3); expect(() => AP.declarar('o2', { cap: 1 })).toThrow('aposta sem o que se perde');
  });
});
