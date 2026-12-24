// v4.22 · P04-D — epistemologia: proveniência do saber, tipos de crença, revisão com histórico, quem fala só usa o que sabe
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

const N3 = () => { const N = M.criarNucleo({ personagens: { A: { nome: 'Ana' }, B: { nome: 'Bia' }, C: { nome: 'Caio' } } }); M.instalarAcoes(N); N.definirInstante({ cap: 3 }); for (const p of ['A', 'B', 'C']) N.emitir('mover', { agente: p, local: 'sala' }); return N; };

describe('P04-D-01: informação com fonte, evidência, confiança, data e método', () => {
  it('cada saber do núcleo tem os campos, com o método certo para cada origem', () => {
    const N = N3();
    N.emitir('saber', { agente: 'A', fato: 'o cofre está vazio' }, { intencao: 'viu o cofre aberto' });
    M.executarAcao(N, 'explicar', { agente: 'A', paciente: 'B', fato: 'o cofre está vazio' });
    N.emitir('saber', { agente: 'C', fato: 'a senha é 1907', fonte: 'diário', metodo: 'leu', confianca: 0.9 });
    const a = N.saberDe('A', 'o cofre está vazio'), b = N.saberDe('B', 'o cofre está vazio'), c = N.saberDe('C', 'a senha é 1907');
    expect(a).toMatchObject({ metodo: 'testemunhou', confianca: 1, fonte: null, data: 3 }); expect(a.evidencia).toMatch(/^ev_/);
    expect(b).toMatchObject({ metodo: 'ouviu de alguém', confianca: 0.85, data: 3 }); expect(b.fonte).toBe(N.entidade('pers:A'));
    expect(c).toMatchObject({ metodo: 'leu', confianca: 0.9, fonte: 'diário' });
    for (const r of N.todosOsSaberes()) expect(M.validarSaber(r)).toEqual([]);
    expect(N.reconstruir()).toEqual(N.estadoInterno); // a proveniência também sai do histórico
  });
  it('numa obra, todo saber do núcleo passa no validador do contrato', () => {
    const o = M.escreverObra({ capitulos: 3, semente: 'epi', palavras: 1000 }); const todos = o.nucleoAPI.todosOsSaberes();
    expect(todos.length).toBeGreaterThan(5); for (const r of todos) expect(M.validarSaber(r), JSON.stringify(r)).toEqual([]);
  }, 240000);
  it('o validador recusa registro incompleto', () => {
    expect(M.validarSaber({ fonte: null, evidencia: 'ev_1', confianca: 1, data: 1 }).join()).toMatch(/falta metodo/);
    expect(M.validarSaber({ fonte: null, evidencia: null, confianca: 2, data: 1, metodo: 'soube' }).length).toBe(2);
  });
});

describe('P04-D-02: crença, suspeita, hipótese, rumor e mentira distintos', () => {
  it('rumor propagado perde confiança a cada boca', () => {
    const N = N3(); N.emitir('saber', { agente: 'A', fato: 'o duque fugiu' }, { intencao: 'viu' });
    N.emitir('rumor', { agente: 'A', paciente: 'B', fato: 'o duque fugiu' }); N.emitir('rumor', { agente: 'B', paciente: 'C', fato: 'o duque fugiu' });
    const b = N.crencaDe('B', 'o duque fugiu'), c = N.crencaDe('C', 'o duque fugiu');
    expect(b.tipo).toBe('rumor'); expect(b.confianca).toBeCloseTo(0.7, 4); expect(c.confianca).toBeCloseTo(0.49, 4); expect(c.confianca).toBeLessThan(b.confianca);
    expect(N.sabe('C', 'o duque fugiu')).toBe(false); // rumor não é saber
  });
  it('mentira, suspeita e hipótese ficam registradas como tais e não mudam a verdade', () => {
    const N = N3(); const antes = JSON.stringify(N.estadoInterno.saber);
    N.emitir('mentir', { agente: 'A', paciente: 'B', falso: 'o cofre tem ouro', fato: 'o cofre está vazio' });
    M.executarAcao(N, 'suspeitar', { agente: 'C', paciente: 'A', fato: 'Ana mente' });
    N.emitir('rumor', { agente: 'C', paciente: 'B', fato: 'Ana mente', tipoCrenca: 'hipotese' });
    expect(N.crencaDe('B', 'o cofre tem ouro').tipo).toBe('mentira'); expect(N.crencaDe('C', 'Ana mente').tipo).toBe('suspeita'); expect(N.crencaDe('B', 'Ana mente').tipo).toBe('hipotese');
    expect(M.TIPOS_CRENCA).toEqual(expect.arrayContaining(['crenca', 'suspeita', 'hipotese', 'rumor', 'mentira'])); /* MN-D02 acrescentou relato, previsão, negação e intenção */
    expect(M.TIPOS_CRENCA).toEqual(expect.arrayContaining(['relato', 'previsao', 'negacao', 'intencao']));
    expect(JSON.stringify(N.estadoInterno.saber)).toBe(antes); // nenhuma delas virou saber
  });
});

describe('P04-D-03: revisão de crença com histórico', () => {
  it('evidência contrária reduz a confiança e registra a revisão; abaixo de 0,2 a crença é abandonada', () => {
    const N = N3(); N.emitir('mentir', { agente: 'A', paciente: 'B', falso: 'o cofre tem ouro', fato: 'o cofre está vazio' });
    N.definirInstante({ cap: 5 }); N.emitir('evidencia_contraria', { paciente: 'B', fato: 'o cofre tem ouro', peso: 0.5, evidencia: 'pegadas no pó' });
    let r = N.crencaDe('B', 'o cofre tem ouro'); expect(r.confianca).toBeCloseTo(0.3, 4); expect(r.revisoes).toEqual([{ data: 5, evidencia: 'pegadas no pó', de: 0.6, para: 0.3 }]); expect(r.estado).toBe('ativa');
    N.emitir('evidencia_contraria', { paciente: 'B', fato: 'o cofre tem ouro', peso: 0.5 });
    r = N.crencaDe('B', 'o cofre tem ouro'); expect(r.revisoes.length).toBe(2); expect(r.estado).toBe('abandonada'); expect(N.estadoInterno.cre['o cofre tem ouro'] || []).not.toContain(N.entidade('pers:B'));
    expect(N.reconstruir()).toEqual(N.estadoInterno);
  });
});

describe('P04-D-04: personagem não usa o que não sabe', () => {
  it('o crítico epistemológico acusa fala apoiada em fato não adquirido, e só ela', () => {
    const frases = [{ i: 0, tipo: 'fala', quem: 'B', fatoFala: 'a senha é 1907', texto: '— A senha é 1907 — disse Bia.' }, { i: 1, tipo: 'fala', quem: 'A', fatoFala: 'o cofre está vazio', texto: '— Está vazio — disse Ana.' }];
    const sabeFato = (q, f) => q === 'A' && f === 'o cofre está vazio';
    const oc = M.criticarCapitulo({ numero: 1, frases, texto: frases.map((f) => f.texto).join(' ') }, { sabeFato });
    const ep = oc.filter((o) => JSON.stringify(o).includes('EPIST-SABER-NAO-ADQUIRIDO'));
    expect(ep.length).toBe(1); expect(JSON.stringify(ep[0])).toContain('"B"'); // só a fala da Bia, que não sabe a senha
  });
  it('numa obra, nenhuma fala usa fato que o falante não tem (e as falas com fato existem)', () => {
    const o = M.escreverObra({ capitulos: 3, semente: 'epi', palavras: 1200 });
    expect(o.capitulos.flatMap((c) => c.frases).filter((f) => f.fatoFala).length).toBeGreaterThan(0);
    expect(JSON.stringify(o.critica)).not.toContain('EPIST-SABER-NAO-ADQUIRIDO');
  }, 240000);
});
