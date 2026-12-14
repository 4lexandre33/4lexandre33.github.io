// v4.8 · P03-B — linguagem universal de ações (seção 33 da especificação mestra)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

const novo = () => { const N = M.criarNucleo({ personagens: { A: { nome: 'Ana' }, B: { nome: 'Bruno' } } }); M.instalarAcoes(N); N.emitir('mover', { agente: 'A', local: 'praça' }); N.emitir('mover', { agente: 'B', local: 'praça' }); return N; };

describe('linguagem universal de ações (P03-B)', () => {
  it('todo operador declara todos os campos da seção 33 e passa no validador', () => {
    expect(M.OPERADORES.flatMap(M.validarOperador)).toEqual([]);
    expect(M.FAMILIAS_ACAO.every((f) => M.OPERADORES.some((o) => o.familia === f))).toBe(true);
    expect(new Set(M.OPERADORES.map((o) => o.categoria))).toEqual(new Set(['primitivo', 'composto', 'parametrizado', 'especializado']));
  });
  it('o validador acusa papel não declarado, efeito desconhecido e composto sem passos', () => {
    const ruim = { ...M.operador('dar'), id: 'x', categoria: 'composto', efe: [{ tipo: 'teletransporte', sujeito: '$fantasma' }] };
    const e = M.validarOperador(ruim).join(' | ');
    expect(e).toMatch(/efeito teletransporte/); expect(e).toMatch(/papel fantasma/); expect(e).toMatch(/composto sem passos/);
  });
  it('o especializado só existe no universo que o declara', () => {
    expect(M.instalarAcoes(M.criarNucleo({}))).not.toContain('expandir_dominio');
    expect(M.instalarAcoes(M.criarNucleo({}), { universo: 'jujutsu' })).toContain('expandir_dominio');
  });
  it('composto executa só os passos necessários e muda a posse no núcleo', () => {
    const N = novo(); expect(M.executarAcao(N, 'pegar_coisa', { agente: 'A', objeto: 'carta' }).ok).toBe(true);
    const r = M.executarAcao(N, 'entregar', { agente: 'A', objeto: 'carta', destinatario: 'B' });
    expect(r.ok).toBe(true); expect(r.eventos).toHaveLength(1); // já tinha a carta: não pega de novo
    expect(N.posseDe ? N.posseDe('carta') : N.estadoInterno.posse.carta).toBe(N.entidade('pers:B'));
  });
  it('pré-condição declarativa (domínio mínimo) que falha vira tentativa fracassada registrada', () => {
    const N = novo(); const r = M.executarAcao(N, 'ensinar', { agente: 'A', paciente: 'B', tema: 'esgrima' });
    expect(r.ok).toBe(false); expect(N.eventoPorId(r.eventos[0]).estadoAcao).toBe('fracassada');
    for (let i = 0; i < 3; i++) M.executarAcao(N, 'estudar', { agente: 'A', tema: 'esgrima' });
    expect(M.executarAcao(N, 'ensinar', { agente: 'A', paciente: 'B', tema: 'esgrima' }).ok).toBe(true);
  });
  it('fracasso por probabilidade aplica os efeitos de fracasso', () => {
    const N = novo(); expect(M.executarAcao(N, 'fugir', { agente: 'A', destino: 'porto' }, { sorte: 0.99 }).ok).toBe(false);
    expect(N.fisicoDe(N.entidade('pers:A')).ferido).toBe(true);
  });
  it('a prévia não emite nem deixa entidade nova para trás', () => {
    const N = novo(); const n0 = N.exportar().entidades;
    expect(N.previa('dar', { agente: 'A', objeto: 'anel', destinatario: 'Zé' })).toContain('portador');
    expect(N.exportar().entidades).toBe(n0); expect(N.exportar().eventos).toBe(2);
  });
  it('realização linguística a partir dos papéis, com variante de universo e papel opcional', () => {
    expect(M.realizarAcao('viajar', { agente: 'Ana', destino: 'Lisboa', instrumento: 'barco' })).toBe('Ana viajou até Lisboa de barco.');
    expect(M.realizarAcao('viajar', { agente: 'Ana', destino: 'Lisboa' })).toBe('Ana viajou até Lisboa.');
    expect(M.realizarAcao('ativar', { agente: 'Yuji', tema: 'a técnica' }, { universo: 'jujutsu' })).toMatch(/energia amaldiçoada/);
  });
  it('planejamento encadeia operadores sem sequência programada à mão', () => {
    const N = novo(); const E = structuredClone(N.estadoInterno); const a = N.entidade('pers:A');
    const plano = M.planejarAcoes(E, (X) => (Number(X.estado[a]?.dominio) || 0) >= 1 && X.posse.espada === a, { candidatos: { agente: [a], objeto: ['espada'], tema: ['esgrima'], destino: ['L:arena'] }, profundidade: 3 });
    expect(plano.map((p) => p.op).sort()).toEqual(['estudar', 'pegar_coisa']);
  });
});
