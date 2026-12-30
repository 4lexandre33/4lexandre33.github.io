import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import * as M from '../../engine/src/index.js';
const RAIZ = new URL('../../', import.meta.url).pathname;
describe('programa BP · fase F', () => {
  it('BP-F01 o motor exporta escreverProcedural, o site tem o modo procedural com temperatura e memória, e o teste do site continua idêntico', () => {
    expect(typeof M.escreverProcedural).toBe('function'); expect(M.CATALOGO_PROCEDURAL.length).toBe(226);
    const t = readFileSync(RAIZ + 'site/index.template.html', 'utf8');
    for (const id of ['prGo', 'prTemp', 'prMemoria', 'prFanfic', 'prRastro', 'prEsquecer']) expect(t).toContain(`id="${id}"`);
    expect(t).toMatch(/M\.escreverProcedural\(f, \{ temperatura/); expect(t).toMatch(/localStorage\.setItem\('mn-memoria-procedural'/);
    expect(t.indexOf('id="procedural"')).toBeLessThan(t.indexOf('id="obra"'));
    if (existsSync(RAIZ + 'site/index.html')) expect(readFileSync(RAIZ + 'site/index.html', 'utf8')).toMatch(/escreverProcedural/);
    expect(readFileSync(RAIZ + 'tools/procedural/escrever.mjs', 'utf8')).toMatch(/escreverProcedural/);
  });
  it('BP-F02 as instruções saem do esquema e o importador aceita movimento válido e recusa o que foge das regras, com o motivo', () => {
    const ins = M.instrucoesMovimentos({ camada: 'nucleo', chaves: ['luta', 'conversa'] });
    expect(ins).toContain('luta: A, B'); expect(ins).toContain('conversa: A, O'); expect(ins).toContain(M.FORMATO_TROCA_MOVIMENTOS); for (const v of ['{objetivo}', '{origem}', '{A.dele}']) expect(ins).toContain(v);
    const r = M.importarMovimentos(JSON.stringify({ formato: M.FORMATO_TROCA_MOVIMENTOS, movimentos: [
      { camada: 'nucleo', chave: 'luta', texto: '{A} e {B} trocaram golpes no meio da praça, sem plateia e sem regras, até que ninguém mais lembrasse como tinha começado.' },
      { camada: 'nucleo', chave: 'luta', texto: '{C} correu para ajudar {A} no meio da briga, sem pensar em nada.' },
      { camada: 'detalhe', chave: 'terror', texto: '{A} ouviu um sussurro {foo} atrás da porta.' },
      { camada: 'voo', chave: 'x', texto: 'Qualquer coisa escrita aqui, com ponto final.' },
      { camada: 'interior', chave: 'medo', texto: '{A} sentiu o medo apertar o peito como uma corda' } ] }));
    expect(r.aceitos.length).toBe(1);
    const mot = r.recusados.map((x) => x.motivos.join(' | ')).join(' || ');
    expect(mot).toMatch(/papel C/); expect(mot).toMatch(/variável desconhecida \{foo\}/); expect(mot).toMatch(/camada desconhecida/); expect(mot).toMatch(/fim de frase/);
    const ficha = { personagens: [{ nome: 'Ana', genero: 'f', papel: 'protagonista' }, { nome: 'Rui', genero: 'm', papel: 'antagonista' }], lugares: ['vila'], objeto: 'chave', cenas: 3, semente: '2' };
    const h = M.escreverProcedural(ficha, { movimentos: r.movimentos }); expect(h.erros).toEqual([]);
    expect(M.reservasDe('luta', { extra: r.movimentos }).nucleo.some((m) => m.id === 'nucleo:luta:x0')).toBe(true);
  });
});
