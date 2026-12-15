// v4.39 · P06-A: planejamento hierárquico em níveis (obra → acontecimento) com contrato por nó, horizonte móvel e
// métodos alternativos com registro do porquê
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

const mundoBom = () => ({ protagonistaFerido: false, aliados: 1, pistas: 1, testemunhas: 1 });

describe('P06-A', () => {
  it('níveis obra → beat com objetivos, restrições e conclusão', () => {
    const P = M.criarPlanejadorHTN({ capitulos: 120, horizonte: 3, mundo: mundoBom });
    expect(M.validarPlanoHTN(P.nos)).toEqual([]);
    const niveis = new Set([...P.nos.values()].map((x) => x.nivel)); for (const n of ['obra', 'saga', 'arco', 'capitulo', 'cena', 'sequencia', 'beat', 'acontecimento']) expect(niveis.has(n), n).toBe(true);
    for (const x of P.nos.values()) { for (const c of ['objetivos', 'restricoes', 'dependencias', 'estado', 'conclusao', 'alternativas', 'orcamento']) expect(x, `${x.id}.${c}`).toHaveProperty(c); expect(x.objetivos.length).toBeGreaterThan(0); expect(x.alternativas.length).toBeGreaterThan(0); }
    // restrição herdada da obra chega ao beat; dependência: cada irmão depende do anterior; conclusão por nível
    const beat = [...P.nos.values()].find((x) => x.nivel === 'beat'); expect(beat.restricoes.map((r) => r.texto)).toContain('a promessa central se paga até o fim');
    const cenas = P.nos.get(P.capitulo(1).id).filhos.map((id) => P.nos.get(id)); expect(cenas[1].dependencias).toEqual([cenas[0].id]); expect(cenas[0].conclusao).toBe('o desfecho registrado');
    expect(P.raiz.orcamento).toEqual({ capitulos: 120 }); expect(P.capitulo(1).orcamento).toEqual({ capitulos: 1, cenas: 3 });
    // o validador pega plano quebrado
    const nos = new Map([...P.nos].map(([k, v]) => [k, structuredClone(v)])); const cap = [...nos.values()].find((x) => x.nivel === 'capitulo'); const arco = nos.get(cap.pai);
    cap.orcamento.capitulos = 99; cap.dependencias.push('cena#inexistente'); cap.conclusao = null; const cena = nos.get(cap.filhos[0]); cena.nivel = 'saga'; cena.estado = 'talvez';
    const e = M.validarPlanoHTN(nos);
    expect(e).toEqual(expect.arrayContaining([`${arco.id}: filhos pedem ${99 + 9} capítulos, o orçamento é 10`, `${cap.id}: depende de cena#inexistente, que não existe`, `${cap.id}: falta conclusao`, `${cena.id}: saga não pode ficar abaixo de capitulo`, `${cena.id}: estado desconhecido talvez`]));
  });
  it('refinamento progressivo com horizonte móvel', () => {
    const P = M.criarPlanejadorHTN({ capitulos: 100000, horizonte: 3, mundo: mundoBom });
    expect(P.detalhados()).toEqual([1, 2, 3]);
    const caps = () => [...P.nos.values()].filter((x) => x.nivel === 'capitulo');
    expect(caps().filter((x) => x.filhos.length).every((x) => x.faixa[0] <= 3)).toBe(true); // além do horizonte, nada detalhado
    expect(caps().length).toBeLessThanOrEqual(10); // só o arco do começo existe até o capítulo; o resto da obra é esboço de saga
    const vivos = []; for (let i = 1; i <= 20000; i++) { P.avancar(); if (i % 1000 === 0) vivos.push(P.vivos()); }
    expect(P.detalhados()).toEqual([20001, 20002, 20003]); expect(P.atual).toBe(20001);
    expect(P.custo.maxPasso - P.custo.minPasso).toBeLessThanOrEqual(3); // custo constante por capítulo (decomposições)
    expect(Math.max(...vivos) - Math.min(...vivos)).toBeLessThanOrEqual(40); // nós vivos não crescem com a obra
    expect(M.validarPlanoHTN(P.nos)).toEqual([]);
    const passado = P.capitulo(20000); expect(passado.estado).toBe('recolhido'); expect(passado.nivel).toBe('saga'); expect(passado.resumo).toMatchObject({ filhos: 10, cenas: 300, beats: 1800 }); // o passado vira resumo e não se replaneja
    const P5 = M.criarPlanejadorHTN({ capitulos: 500, horizonte: 5, mundo: mundoBom }); expect(P5.detalhados()).toEqual([1, 2, 3, 4, 5]);
  });
  it('métodos HTN alternativos por tarefa narrativa', () => {
    // o arco de luta (caps. 21–30): ferido e sem aliado, os dois primeiros métodos são recusados, com o motivo
    const P = M.criarPlanejadorHTN({ capitulos: 100, horizonte: 2, mundo: () => ({ protagonistaFerido: true, aliados: 0, pistas: 0, testemunhas: 1 }) });
    const arco = P.nos.get(P.capitulo(21).pai); expect(arco.tipo).toBe('luta'); expect(arco.metodo).toBe('recuar, treinar e voltar');
    const reg = P.registro.filter((r) => r.no === arco.id).map((r) => [r.metodo, r.resultado, r.motivo]);
    expect(reg).toEqual([['confronto direto', 'recusado', 'o protagonista está ferido'], ['emboscada com aliado', 'recusado', 'sem aliado para a emboscada'], ['recuar, treinar e voltar', 'escolhido', 'primeiro método válido']]);
    expect(P.capitulo(21).tipo).toBe('treino'); expect(P.capitulo(30).tipo).toBe('luta');
    // capítulo de investigação (11): sem pista, interroga quem sabe
    for (let i = 1; i < 11; i++) P.avancar(); const c11 = P.capitulo(11); expect(c11.metodo).toBe('interrogar quem sabe');
    // a execução falha (o informante morreu): o capítulo tenta o próximo método, e o registro diz por quê
    const cena = P.nos.get(c11.filhos[0]); const novo = P.falhar(cena.id, 'o informante morreu');
    expect(novo.metodo).toBe('esperar o próximo movimento'); expect(novo.filhos.map((id) => P.nos.get(id).tipo)).toEqual(['treino', 'percepcao', 'conversa']);
    expect(P.registro.filter((r) => r.no === c11.id).map((r) => [r.metodo, r.resultado])).toEqual([['seguir pistas', 'recusado'], ['interrogar quem sabe', 'escolhido'], ['interrogar quem sabe', 'falhou na execução'], ['seguir pistas', 'recusado'], ['esperar o próximo movimento', 'escolhido']]); // ao replanejar, reavalia as pré-condições
    expect(P.registro.find((r) => r.no === c11.id && r.resultado === 'falhou na execução').motivo).toMatch(/o informante morreu/);
    expect(P.nos.get(novo.filhos[0]).filhos.length).toBe(3); // o novo método já desce até o beat
    // sem alternativa: falha registrada
    const Q = M.criarPlanejadorHTN({ capitulos: 30, horizonte: 1, metodos: { ...M.metodosHTN(), 'capitulo:investigacao': [{ nome: 'só pistas', pre: () => 'nenhuma pista', decompor: () => [] }] }, mundo: () => ({}) });
    for (let i = 1; i < 11; i++) Q.avancar(); expect(Q.capitulo(11).estado).toBe('falhou'); expect(Q.registro.at(-1)).toMatchObject({ resultado: 'sem método', motivo: 'todas as alternativas recusadas' });
    expect(M.validarPlanoHTN(P.nos)).toEqual([]);
  });
});
