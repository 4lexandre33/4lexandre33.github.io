// v4.23 · P05-B — GOAP/A* sobre os operadores declarativos e o estado do núcleo
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
import { readFileSync } from 'node:fs';

const mundo = () => {
  const N = M.criarNucleo({ personagens: { A: { nome: 'Ana' }, B: { nome: 'Bia' } } }); M.instalarAcoes(N); N.definirInstante({ cap: 1 });
  N.emitir('mover', { agente: 'A', local: 'praca' }); N.emitir('mover', { agente: 'B', local: 'porto' });
  const a = N.entidade('pers:A'), b = N.entidade('pers:B'); const porto = N.estadoInterno.local[b], praca = N.estadoInterno.local[a]; return { N, a, b, porto, praca }; // lugares são entidades do núcleo
};

describe('P05-B-01: GOAP sobre os operadores da linguagem de ações', () => {
  it('planeja com operadores declarativos e o estado do núcleo, e o plano executa de verdade', () => {
    const { N, a, b, porto, praca } = mundo();
    const meta = [{ tipo: 'sabe', sujeito: b, objeto: 'a senha' }];
    const r = M.planejarAEstrela(N.estadoInterno, meta, { candidatos: { agente: [a], paciente: [b], destino: [porto, praca], fato: ['a senha'] } });
    expect(r.motivo).toBe('ok'); expect(r.plano.length).toBe(3); expect(r.plano.at(-1).op).toBe('explicar'); // A precisa saber e estar onde está B (o caminho exato é do planejador)
    for (const p of r.plano) expect(M.executarAcao(N, p.op, p.papeis).ok).toBe(true);
    expect(N.sabe('B', 'a senha')).toBe(true);
  });
  it('sem variáveis do piloto: o planejador só importa a linguagem de ações', () => {
    const fonte = readFileSync(new URL('../../engine/src/planejador.js', import.meta.url), 'utf8');
    expect([...fonte.matchAll(/from '\.\/([\w-]+)\.js'/g)].map((x) => x[1])).toEqual(['acoes']);
    expect(fonte).not.toMatch(/\bP\.G\b|mundo\.toji|Gojo|piloto\b(?! entra)/);
  });
});

describe('P05-B-02: A* com heurística admissível, memoização e poda', () => {
  it('acha o plano de menor custo, não o de menos passos', () => {
    const { N, a } = mundo();
    // dominio 1 por estudar (energia 6) ou por praticar (energia 12): o ótimo em custo é estudar; com custo por passo, tanto faz
    const meta = [{ tipo: 'minimo', sujeito: a, objeto: 'dominio', valor: 2 }];
    const r = M.planejarAEstrela(N.estadoInterno, meta, { candidatos: { agente: [a], tema: ['esgrima'] } });
    expect(r.plano.map((p) => p.op)).toEqual(['estudar', 'estudar']); expect(r.custo).toBe(12);
    const r2 = M.planejarAEstrela(N.estadoInterno, meta, { candidatos: { agente: [a], tema: ['esgrima'] }, custo: (o) => (o.id === 'estudar' ? 50 : 1) });
    expect(r2.plano.map((p) => p.op)).toEqual(['praticar', 'praticar']); expect(r2.custo).toBe(2);
  });
  it('respeita o limite de nós e memoiza a mesma pergunta', () => {
    const { N, a, b, porto, praca } = mundo(); const memo = new Map();
    const meta = [{ tipo: 'sabe', sujeito: b, objeto: 'x' }, { tipo: 'minimo', sujeito: a, objeto: 'dominio', valor: 5 }];
    const cand = { agente: [a], paciente: [b], destino: [porto, praca], fato: ['x'], tema: ['esgrima'] };
    const r = M.planejarAEstrela(N.estadoInterno, meta, { candidatos: cand, limiteNos: 5 }); expect(r.motivo).toBe('limite de nós'); expect(r.expandidos).toBeLessThanOrEqual(5);
    const r1 = M.planejarAEstrela(N.estadoInterno, meta, { candidatos: cand, memo }); const r2 = M.planejarAEstrela(N.estadoInterno, meta, { candidatos: cand, memo });
    expect(r1.motivo).toBe('ok'); expect(r2.memoizado).toBe(true); expect(r2.plano).toEqual(r1.plano);
  });
});

describe('P05-B-03: metas concorrentes e planos interrompidos', () => {
  it('a meta mais urgente interrompe o plano, e o plano interrompido é retomado depois', () => {
    const { N, a, porto, praca } = mundo();
    const X = M.criarExecutorDeMetas(N, (p) => M.executarAcao(N, p.op, p.papeis), { candidatos: { agente: [a], tema: ['esgrima'], destino: [porto, praca] } });
    X.adicionar('dominar', [{ tipo: 'minimo', sujeito: a, objeto: 'dominio', valor: 4 }], 1);
    X.passo(); X.passo(); // dois estudos
    X.adicionar('ir ao porto', [{ tipo: 'esta_em', sujeito: a, objeto: porto }], 5); // chega um chamado urgente
    for (let k = 0; k < 6; k++) X.passo();
    const ev = X.registro.map((x) => x.evento + ':' + x.meta);
    expect(ev).toContain('suspendeu:dominar'); expect(ev.indexOf('cumprida:ir ao porto')).toBeLessThan(ev.indexOf('retomou:dominar'));
    expect(N.estadoInterno.local[a]).toBe(porto); expect(N.estadoInterno.estado[a].dominio).toBe(4); expect(X.metas.every((m) => m.cumprida)).toBe(true);
  });
});

describe('P05-B-04: planos não escritos como sequência', () => {
  it('o agente acha uma cadeia de 4+ operadores que não está escrita em lugar nenhum do código', () => {
    const { N, a, b, porto } = mundo();
    const meta = [{ tipo: 'sabe', sujeito: b, objeto: 'o mapa é falso' }, { tipo: 'portador', sujeito: b, objeto: 'chave' }, { tipo: 'minimo', sujeito: a, objeto: 'dominio', valor: 1 }];
    const r = M.planejarAEstrela(N.estadoInterno, meta, { candidatos: { agente: [a], paciente: [b], destinatario: [b], destino: [porto], fato: ['o mapa é falso'], objeto: ['chave'], tema: ['cartografia'] } });
    expect(r.motivo).toBe('ok'); expect(r.plano.length).toBeGreaterThanOrEqual(4);
    const ops = r.plano.map((p) => p.op); expect(new Set(ops).size).toBeGreaterThanOrEqual(4); expect(ops).toContain('estudar');
    const fonte = ['acoes', 'obra', 'agentes', 'planejador'].map((f) => readFileSync(new URL(`../../engine/src/${f}.js`, import.meta.url), 'utf8')).join('\n');
    expect(fonte.includes(ops.map((o) => `'${o}'`).join(', '))).toBe(false); // a sequência não aparece escrita
    for (const p of r.plano) expect(M.executarAcao(N, p.op, p.papeis).ok).toBe(true);
    expect(N.sabe('B', 'o mapa é falso')).toBe(true); expect(N.estadoInterno.posse.chave).toBe(b);
  });
});
