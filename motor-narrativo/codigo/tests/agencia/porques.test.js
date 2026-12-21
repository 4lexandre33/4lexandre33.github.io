// v4.99 · P18-B-01 (seção 145): toda intenção voluntária tem cadeia de motivos até uma raiz, sem ciclos
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

describe('cadeias de porquês', () => {
  it('toda intenção voluntária com cadeia de motivos até a raiz', { timeout: 900000 }, () => {
    expect(M.RAIZES).toEqual(['valor', 'identidade', 'necessidade', 'instinto', 'pressao']);
    // toda fonte do catálogo tem raiz conhecida
    for (const f of Object.keys(M.FONTES)) expect(M.RAIZES, f).toContain(M.RAIZ_DA_FONTE[f]);
    // a cadeia de um projeto passa pela identidade (SER) e termina na raiz da fonte
    const yaga = { nome: 'Yaga', papel: 'mentor', ser: { formar: 'formar feiticeiros que sobrevivam' } };
    const c = M.construirCadeia({ acao: 'ensinar_alunos', objetivo: { id: 'Y:m0', descricao: 'formar feiticeiros', categoria: 'cuidado', origem: 'meta' }, fonte: { fonte: 'ideologia', gatilho: 'acredita em disciplina' }, agente: yaga });
    expect(c.map((n) => n.nivel)).toEqual(['acao', 'projeto', 'ser', 'raiz']); expect(c.at(-1)).toMatchObject({ tipo: 'valor', descricao: 'acredita em disciplina' });
    expect(M.lerCadeia(c)).toBe('ensinar alunos ← formar feiticeiros ← formar feiticeiros que sobrevivam ← valor: acredita em disciplina');
    expect(M.validarCadeia(c)).toEqual({ ok: true, erros: [] });
    // necessidade do momento: sem SER, raiz em necessidade básica; dever: pressão externa; impulso: instinto
    const n = M.construirCadeia({ acao: 'descansar', objetivo: { id: 'X:nec:fisica', descricao: 'recuperar as forças', categoria: 'descanso', origem: 'necessidade' }, fonte: { fonte: 'necessidade', gatilho: 'o corpo pede descanso' } });
    expect(n.map((x) => x.nivel)).toEqual(['acao', 'sequencia', 'raiz']); expect(n.at(-1).tipo).toBe('necessidade');
    expect(M.construirCadeia({ acao: 'proteger', objetivo: { descricao: 'guardar a vila' }, fonte: { fonte: 'dever', gatilho: 'deve algo a Tomé' } }).at(-1).tipo).toBe('pressao');
    const semFonte = M.construirCadeia({ acao: 'atacar', objetivo: { descricao: 'bater em alguém', categoria: 'violencia' } }); expect(semFonte.at(-1)).toMatchObject({ tipo: 'instinto', fonte: 'impulso' }); expect(M.validarCadeia(semFonte).ok).toBe(true);
    // a validação recusa: sem raiz, ciclo, curta, raiz no meio, nó sem texto
    expect(M.validarCadeia([{ nivel: 'acao', chave: 'a', descricao: 'x' }, { nivel: 'projeto', chave: 'p', descricao: 'y' }]).erros).toContain('não termina numa raiz conhecida');
    expect(M.validarCadeia([{ nivel: 'acao', chave: 'a', descricao: 'x' }, { nivel: 'projeto', chave: 'a', descricao: 'y' }, { nivel: 'raiz', tipo: 'valor', chave: 'r', descricao: 'z' }]).erros.some((e) => e.startsWith('ciclo'))).toBe(true);
    expect(M.validarCadeia([{ nivel: 'raiz', tipo: 'valor', chave: 'r', descricao: 'z' }]).ok).toBe(false);
    expect(M.validarCadeia([{ nivel: 'raiz', tipo: 'valor', chave: 'r0', descricao: 'z' }, { nivel: 'raiz', tipo: 'valor', chave: 'r', descricao: 'z' }]).erros).toContain('raiz no meio da cadeia');
    expect(M.validarCadeia([{ nivel: 'acao', chave: 'a', descricao: '' }, { nivel: 'raiz', tipo: 'valor', chave: 'r', descricao: 'z' }]).ok).toBe(false);
    // ligações do grafo causal, uma por degrau, do tipo motivação ("por que")
    const lg = M.ligacoesMotivacionais(c); expect(lg).toHaveLength(3); expect(lg[0]).toMatchObject({ de: 'acao:ensinar_alunos', para: 'obj:Y:m0', tipo: 'motivacao', le: 'por que' });
    // invariante na obra, em dois universos: zero ações e intenções sem cadeia, zero ciclos, cada raiz conhecida
    for (const [semente, universo] of [['r1', 'jujutsu'], ['r2', 'ilhas-de-sal']]) {
      const o = M.escreverObra({ capitulos: 12, semente, universo, palavras: 1500 }); const q = o.agentes.cadeiasDeMotivos;
      expect(q.verificadas).toBeGreaterThan(50); expect(q.semCadeia).toBe(0); expect(q.ciclos).toBe(0); expect(q.erros).toEqual([]);
      expect(q.profundidadeMedia).toBeGreaterThanOrEqual(2); expect(q.profundidadeMedia).toBeLessThanOrEqual(6);
      for (const r of Object.keys(q.porRaiz)) expect(M.RAIZES).toContain(r); expect(Object.keys(q.porRaiz).length).toBeGreaterThan(2);
      const total = Object.values(q.porRaiz).reduce((a, b) => a + b, 0); expect(total).toBe(q.verificadas);
      for (const a of o.agentes.ultimasAcoes) expect(a.porque, a.acao).toMatch(/ ← (valor|identidade|necessidade básica|instinto|pressão externa): ./);
      for (const u of o.agentes.criteriosDeAvaliacao.ultimas.filter((x) => x.escolha)) expect(u.porque).toMatch(/: ./);
    }
  });
});
