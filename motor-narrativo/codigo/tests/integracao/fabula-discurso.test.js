// v4.49 · P08-A: fábula × discurso (seção 73) — ordem, duração, frequência e focalização sem mudar a história
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

// uma pequena história no núcleo: Ana chega ao porto; Rui pega a chave sozinho; Rui fere Ana; Rui volta à chave duas vezes;
// Caio conta a Ana que Rui tinha a chave; Ana decide
function historia() {
  const N = M.criarNucleo({ personagens: { A: { nome: 'Ana' }, R: { nome: 'Rui' }, C: { nome: 'Caio' } } });
  N.definirInstante({ cap: 1, cena: 0, dia: 1, m: 0 }); N.emitir('definir_lugar', { lugar: 'o porto' });
  const [a, r, c] = ['A', 'R', 'C'].map((k) => N.pers(k)); const chave = N.pers('a chave');
  const em = (m, tipo, papeis, test) => { N.definirInstante({ cap: 1, cena: 0, dia: 1, m }); return N.emitir(tipo, papeis, { testemunhas: test }); };
  const ids = {
    chegar: em(480, 'mover', { agente: a, local: 'o porto' }, [a]),
    pegar: em(500, 'pegar', { agente: r, objeto: chave }, [r]),
    largar: em(510, 'largar', { agente: r, objeto: chave }, [r]),
    pegar2: em(520, 'pegar', { agente: r, objeto: chave }, [r]),
    ferir: em(600, 'ferir', { agente: r, paciente: a }, [r, a]),
    contar: em(720, 'contar', { agente: c, paciente: a, fato: 'Rui tinha pegado a chave' }, [c, a]),
    decidir: em(780, 'escolher', { agente: a }, [a]),
  };
  return { N, ids, a, r };
}

describe('P08-A', () => {
  it('ordem, duração e frequência separadas da fábula', () => {
    const { N, ids } = historia(); const fab = M.fabulaDe(N); const h0 = M.hashFabula(fab); const n0 = N.totalEventos();
    expect(fab.map((e) => e.id)).toEqual(Object.values(ids)); // fábula = ordem cronológica
    expect(fab.find((e) => e.id === ids.pegar2).duracaoReal).toBe(80); // até o ferimento
    // versão 1: cronológica, tudo em cena
    const v1 = M.realizarDiscurso(M.planoDeDiscurso(fab), N);
    // versão 2: começa pelo fim (retrospectiva); a chegada em sumário, a troca de mãos da chave em elipse, o ferimento
    // em cena e contado de novo duas vezes (frequência repetitiva)
    const v2 = M.realizarDiscurso(M.planoDeDiscurso(fab, { ordem: 'retrospectiva', duracao: { [ids.chegar]: 'sumario', [ids.largar]: 'elipse' }, frequencia: { [ids.ferir]: 3 } }), N);
    // versão 3: in medias res, e os dois "pegar" contados de uma vez (frequência iterativa)
    const v3 = M.realizarDiscurso(M.planoDeDiscurso(fab, { ordem: 'in_medias_res', iterar: ['pegar'] }), N);
    // a história não mudou: mesma fábula, nenhum evento novo
    expect(M.hashFabula(M.fabulaDe(N))).toBe(h0); expect(N.totalEventos()).toBe(n0);
    // ordem: cronológica × anacrônica
    expect(v1.ordemNarrativa).toEqual([0, 1, 2, 3, 4, 5, 6]); expect(v2.ordemNarrativa[0]).toBe(6); expect(v3.ordemNarrativa[0]).toBe(4);
    expect(v2.unidades[0].anacronia).toBe('prolepse'); expect(v2.unidades.some((u) => u.anacronia === 'analepse')).toBe(true);
    expect(v2.texto).toMatch(/^(Mais tarde|Depois se saberia|No fim)/); expect(v2.texto).toMatch(/(Antes disso|Horas antes|Mais cedo),/);
    // duração: a mesma chegada ocupa menos texto em sumário que em cena; a elipse quase nada
    expect(v2.duracaoTextual[ids.chegar]).toBeLessThan(v1.duracaoTextual[ids.chegar]); expect(v2.unidades.find((u) => u.evento === ids.largar).texto).not.toMatch(/largou/);
    // frequência: o ferimento contado 3 vezes; os dois "pegar" numa frase só
    expect(v2.frequencia[ids.ferir]).toBe(3); expect((v2.texto.match(/Rui feriu Ana/g) || []).length).toBe(3);
    expect(v3.frequencia[ids.pegar]).toBe(1); expect(v3.frequencia[ids.pegar2]).toBe(1); expect(v3.texto).toMatch(/Duas vezes, Rui pegou a chave\./);
    expect(v3.unidades.filter((u) => u.tipo === 'pegar')).toHaveLength(1);
    expect(v1.texto).toContain('Ana chegou ao porto.'); // contração
    expect(() => M.planoDeDiscurso(fab, { ordem: [0, 1] })).toThrow(/cada evento/);
  });

  it('narrar o mesmo acontecimento por duas perspectivas', () => {
    const { N, ids } = historia(); const fab = M.fabulaDe(N); const h0 = M.hashFabula(fab);
    const porAna = M.realizarDiscurso(M.planoDeDiscurso(fab, { focalizador: 'A' }), N);
    const porRui = M.realizarDiscurso(M.planoDeDiscurso(fab, { focalizador: 'R', distancia: 'longe' }), N);
    // mesma fábula, focalizações diferentes
    expect(M.hashFabula(M.fabulaDe(N))).toBe(h0); expect(porAna.texto).not.toBe(porRui.texto);
    // Rui viveu o "pegar" e conta como visto; Ana não viu — só ficaria sabendo depois, porque Caio contou
    expect(porRui.unidades.find((u) => u.evento === ids.pegar).acesso).toBe('visto');
    expect(porAna.unidades.find((u) => u.evento === ids.pegar).acesso).toBe('soube'); expect(porAna.texto).toContain('Ana só ficaria sabendo depois: Rui pegou a chave.');
    // o "largar" ninguém contou a Ana: na versão dela, fica de fora
    expect(porAna.omitidos).toContain(ids.largar); expect(porRui.omitidos).not.toContain(ids.largar);
    // Ana não viu a conversa de... ela viu: estava lá. Rui não estava na conversa com Caio, e ninguém lhe contou
    expect(porRui.omitidos).toEqual(expect.arrayContaining([ids.contar, ids.chegar, ids.decidir]));
    // distância: perto traz percepção; longe, só o fato
    expect(porAna.texto).toContain('Ana viu tudo de perto'); expect(porRui.texto).not.toContain('viu tudo de perto');
    // o mesmo acontecimento (o ferimento) está nas duas versões, contado do mesmo jeito no essencial
    for (const v of [porAna, porRui]) expect(v.unidades.find((u) => u.evento === ids.ferir).texto).toContain('Rui feriu Ana.');
  });
});
