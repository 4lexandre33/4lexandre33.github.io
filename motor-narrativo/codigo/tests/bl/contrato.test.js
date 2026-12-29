import { describe, it, expect } from 'vitest';
import { validarBloco, FUNCOES_BLOCO, FUNCAO_DO_DESFECHO, FAMILIAS, FUNCOES_NARRADOR } from '../../engine/src/blocos/esquema.js';
import { preencher, pessoaCtx, nomeCtx } from '../../engine/src/blocos/variaveis.js';
import { PESOS_DESFECHO } from '../../engine/src/dramaturgia.js';

const TEXTO = 'Texto de teste com {A} e mais palavras para o bloco ser aceito pelo validador do motor.';
const ok = { id: 'teste-ok', funcao: 'tentativa', papeis: { A: { foco: true } }, texto: TEXTO };
describe('programa BL · fase A', () => {
  it('BL-A01 o validador recusa bloco sem função, com faixa de palavras inválida, variável sem papel declarado, efeito ou condição de tipo desconhecido e conexão para função que não existe', () => {
    expect(validarBloco(ok).ok).toBe(true);
    const casos = [
      [{ ...ok, funcao: undefined }, /sem função/],
      [{ ...ok, palavras: { min: 150, max: 70 } }, /faixa de palavras inválida/],
      [{ ...ok, texto: 'Fala de {B} sem papel.' }, /papel B, que o bloco não declara/],
      [{ ...ok, efeitos: [{ explodir: 'A' }] }, /efeito de tipo desconhecido/],
      [{ ...ok, condicoes: [{ lua: 'cheia' }] }, /condição de tipo desconhecido/],
      [{ ...ok, conexoes: ['voar'] }, /conexão para função que não existe/],
      [{ ...ok, texto: 'Valor {inexistente}.' }, /variável desconhecida/],
      [{ ...ok, ramificacoes: [{ funcao: 'sumir' }] }, /ramificação para função que não existe/],
    ];
    for (const [b, rx] of casos) { const v = validarBloco(b); expect(v.ok).toBe(false); expect(v.erros.join(' | ')).toMatch(rx); }
  });
  it('BL-A02 cada função tem família, lugar na cena e sequela e função do narrador dominante, e cada desfecho da escalada do motor tem uma função de bloco', () => {
    for (const [id, f] of Object.entries(FUNCOES_BLOCO)) {
      expect(FAMILIAS, id).toContain(f.familia);
      expect(FUNCOES_NARRADOR, id).toContain(f.narrador);
      expect(f.cenaSequela === null || ['cena', 'sequela'].includes(f.cenaSequela), id).toBe(true);
      for (const g of f.segue) expect(FUNCOES_BLOCO, `${id} → ${g}`).toHaveProperty(g);
    }
    for (const fase of Object.keys(PESOS_DESFECHO)) for (const d of Object.keys(PESOS_DESFECHO[fase])) expect(FUNCOES_BLOCO).toHaveProperty(FUNCAO_DO_DESFECHO[d]);
    expect(['objetivo', 'tentativa', 'obstaculo', 'sim', 'reacao', 'dilema', 'decisao'].map((f) => FUNCOES_BLOCO[f].cenaSequela)).toEqual(['cena', 'cena', 'cena', 'cena', 'sequela', 'sequela', 'sequela']);
  });
  it('BL-A03 nome, pronomes, artigos e contrações saem certos no masculino e no feminino, e variável desconhecida é erro, nunca texto cru', () => {
    const t = '{A} foi {L.ao} cedo; {A.ele} viu {B} {L.no} e {B.ele} já {A.o} esperava, {A:cansado|cansada}. falou {X.do} {A.com}, ao lado {B.dele}. {A&B:Os dois|As duas} ficaram.';
    const c = (ga, gb, gl) => ({ papeis: { A: pessoaCtx({ nome: 'Kim', genero: ga }), B: pessoaCtx({ nome: 'Lee', genero: gb }), L: nomeCtx({ nome: gl === 'f' ? 'vila' : 'templo', genero: gl }), X: nomeCtx({ nome: 'chave', genero: 'f' }, 'objeto') }, valores: {} });
    expect(preencher(t, c('f', 'm', 'f'))).toBe('Kim foi à vila cedo; ela viu Lee na vila e ele já a esperava, cansada. Falou da chave com ela, ao lado dele. Os dois ficaram.');
    expect(preencher(t, c('m', 'f', 'm'))).toBe('Kim foi ao templo cedo; ele viu Lee no templo e ela já o esperava, cansado. Falou da chave com ele, ao lado dela. Os dois ficaram.');
    expect(preencher(t, c('f', 'f', 'm'))).toMatch(/As duas ficaram\.$/);
    expect(() => preencher('Olá {Z}.', c('f', 'm', 'f'))).toThrow(/papel Z/);
    expect(() => preencher('Olá {sorte}.', c('f', 'm', 'f'))).toThrow(/variável desconhecida/);
    expect(() => preencher('Olá {A.voo}.', c('f', 'm', 'f'))).toThrow(/campo "voo"/);
  });
});
