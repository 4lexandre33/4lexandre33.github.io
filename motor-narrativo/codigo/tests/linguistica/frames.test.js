// v4.38 · P09-A: frames semânticos — biblioteca com papéis tipados, construções e efeito; herança e composição
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import * as M from '../../engine/src/index.js';

describe('P09-A', () => {
  it('biblioteca de frames com papéis tipados e construções', async () => {
    const todos = M.listarFrames(); expect(todos.length).toBeGreaterThanOrEqual(100);
    for (const f of M.listarFrames({ concretos: false })) expect(M.validarFrame(f), f).toEqual([]);
    // o frame de transferência da seção 83
    const t = M.resolverFrame('transferencia');
    expect(t.papeis).toEqual({ agente: { obrigatorio: true, tipos: ['agente_capaz'] }, tema: { obrigatorio: true, tipos: ['entidade_transferivel'] }, destinatario: { obrigatorio: true, tipos: ['entidade_receptora'] } });
    expect(t.construcoes).toEqual(['agente + verbo + tema + a + destinatario', 'agente + pronome_indireto + verbo + tema']); expect(t.efeitoSemantico).toBe('transferir_posse');
    // cobertura: ações, pensamentos, percepções, relações e comunicação
    const cats = {}; for (const f of todos) { const c = M.resolverFrame(f).categoria; cats[c] = (cats[c] || 0) + 1; }
    for (const c of ['acao', 'pensamento', 'percepcao', 'relacao', 'comunicacao', 'movimento', 'emocao', 'conflito']) expect(cats[c], c).toBeGreaterThanOrEqual(5);
    // instância: tipos e obrigatórios conferidos; a ação do núcleo que realiza o efeito
    const ok = M.instanciarFrame('entregar', { agente: { tipo: 'personagem', nome: 'Ana' }, tema: { tipo: 'objeto', nome: 'a carta' }, destinatario: { tipo: 'personagem', nome: 'Bia' } });
    expect(ok).toMatchObject({ ok: true, acao: 'transferir_propriedade' });
    expect(M.instanciarFrame('entregar', { agente: { tipo: 'objeto' }, tema: { tipo: 'lugar' } }).erros).toEqual(['agente: objeto não serve (aceita agente_capaz)', 'tema: lugar não serve (aceita entidade_transferivel)', 'falta destinatario']);
    expect(M.realizarFrame('entregar', { agente: { nome: 'Ana' }, tema: { nome: 'a carta' }, destinatario: { nome: 'o irmão' } }).texto).toBe('Ana entregou a carta ao irmão.');
    expect(M.frameDoVerbo('furtar')).toBe('roubar');
    // o validador pega frame malformado
    const lib = M.novaBiblioteca(); lib.set('ruim', { frame: 'ruim', pai: 'transferencia', verbos: ['x'], papeis: { tema: { obrigatorio: true, tipos: ['coisa_que_nao_existe'] } }, construcoes: ['agente + verbo + alvo'], efeitoSemantico: 'voar_alto' });
    expect(M.validarFrame('ruim', lib)).toEqual(expect.arrayContaining(['ruim: papel tema com tipo desconhecido coisa_que_nao_existe', 'ruim: construção "agente + verbo + alvo" usa alvo, que não é papel', 'ruim: efeito desconhecido voar_alto']));
    // expansão procedural: sinônimos do léxico, numa cópia da biblioteca (a compartilhada não muda)
    M.carregarLexico(readFileSync(new URL('../../lexico/lexico.txt', import.meta.url), 'utf8')); M.carregarRelacoes(readFileSync(new URL('../../lexico/relacoes.txt', import.meta.url), 'utf8'));
    const { relacoesDe } = await import('../../engine/src/lexico-grande.js');
    const lib2 = M.novaBiblioteca(); const antes = M.resolverFrame('ajudar').verbos.length;
    const novos = M.expandirVerbos('ajudar', relacoesDe, { lib: lib2, limite: 4 });
    expect(novos.length).toBeGreaterThan(0); expect(M.resolverFrame('ajudar', lib2).verbos.length).toBe(antes + novos.length); expect(M.resolverFrame('ajudar').verbos.length).toBe(antes);
    expect(() => M.expandirVerbos('ajudar', () => null)).toThrow(/cópia/);
  });
  it('herança e composição de frames', () => {
    // herança: o especializado herda os papéis do pai e acrescenta/estreita
    const v = M.resolverFrame('vender'); expect(v.linhagem).toEqual(['vender', 'transferencia', 'evento_geral']);
    expect(Object.keys(v.papeis)).toEqual(['agente', 'tema', 'destinatario', 'preco']); expect(v.papeis.preco).toEqual({ obrigatorio: false, tipos: ['dinheiro'] });
    const pg = M.resolverFrame('pagar_f'); expect(pg.papeis.tema.tipos).toEqual(['dinheiro']); expect(M.tipoAceita('entidade_transferivel', 'dinheiro')).toBe(true); expect(M.tipoAceita('dinheiro', 'objeto')).toBe(false);
    expect(M.resolverFrame('roubar').papeis.destinatario.obrigatorio).toBe(false); // o filho torna opcional
    // composição: comprar = pagar + receber; papéis unidos com renomeação, efeitos somados
    const c = M.resolverFrame('comprar'); expect(c.componentes).toEqual(['pagar_f', 'receber']);
    expect(Object.keys(c.papeis).sort()).toEqual(['agente', 'preco', 'tema', 'vendedor']); expect(c.efeitos).toEqual(['pagar', 'transferir_posse']);
    expect(M.realizarFrame('comprar', { agente: { nome: 'Ana' }, tema: { nome: 'um barco' }, vendedor: { nome: 'o pescador' }, preco: { nome: 'as moedas' } }).texto).toBe('Ana comprou um barco do pescador pelas moedas.');
    expect(M.instanciarFrame('comprar', { agente: { tipo: 'personagem' }, tema: { tipo: 'objeto' }, vendedor: { tipo: 'personagem' }, preco: { tipo: 'objeto' } }).erros).toEqual(['preco: objeto não serve (aceita dinheiro)']);
    for (const f of ['trocar', 'sequestrar', 'testemunhar']) { expect(M.resolverFrame(f).componentes.length).toBe(2); expect(M.validarFrame(f)).toEqual([]); }
    // herança em ciclo é recusada
    const lib = M.novaBiblioteca(); lib.set('x1', { frame: 'x1', pai: 'x2', verbos: ['a'] }); lib.set('x2', { frame: 'x2', pai: 'x1', verbos: ['b'] });
    expect(M.validarFrame('x1', lib)[0]).toMatch(/ciclo/);
  });
});
