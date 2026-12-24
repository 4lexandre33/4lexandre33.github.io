// v5.46 · P11-E: revisão transacional — eventos confirmados só depois de validar o texto revisado.
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

const P = { G: { nome: 'Gojo', genero: 'm' }, S: { nome: 'Shoko', genero: 'f' } };
const novo = () => { const N = M.criarNucleo({ personagens: P }); N.definirInstante({ cap: 1, cena: 0 }); return N; };
const emitirEventos = (N, r) => { for (const o of r.objetos) N.emitir('pegar', { agente: 'G', objeto: { lugar: 'sala', nome: o } }, { transacional: true }); };
// validação de mentira: contradição = o texto diz que Shoko pegou (o evento é de Gojo)
const validar = (t) => ({ contradicoes: /Shoko pegou/.test(t) ? ['o texto atribui a Shoko uma ação de Gojo'] : [] });

describe('confirmar após validar', () => {
  it('confirmação só depois da revisão', () => {
    const N = novo(); const vistos = []; const rascunho = { texto: 'Shoko pegou a chave e a lanterna.', objetos: ['chave', 'lanterna'] };
    const revisar = (t, c, k) => { vistos.push(N.totalEventos()); return t.replace('Shoko pegou', 'Gojo pegou'); }; // durante a revisão nada foi confirmado ainda
    const r = M.revisarEConfirmar({ nucleo: N, rascunho, emitirEventos, validar, revisar });
    expect(vistos).toEqual([0]); // na hora da revisão, o núcleo ainda não tinha os eventos
    expect(r).toMatchObject({ estado: 'confirmado', texto: 'Gojo pegou a chave e a lanterna.', eventosConfirmados: 2 }); expect(N.totalEventos()).toBe(2);
    expect(r.rodadas.map((x) => x.contradicoes.length)).toEqual([1, 0]);
    // emitir sem transação é recusado (confirmaria antes de validar)
    expect(() => M.revisarEConfirmar({ nucleo: novo(), rascunho, emitirEventos: (N2) => N2.emitir('pegar', { agente: 'G', objeto: { lugar: 'sala', nome: 'x' } }), validar, revisar })).toThrow('emitirEventos precisa emitir com { transacional: true }');
  });
  it('limite de revisão sem aceitar contradição', () => {
    const N = novo(); const planos = [];
    const r = M.revisarEConfirmar({ nucleo: N, rascunho: { texto: 'Shoko pegou a chave.', objetos: ['chave'] }, emitirEventos, validar, revisar: (t) => t + ' Depois descansou.', replanejar: (rasc, c) => { planos.push(c); return { pedir: 'nova cena', motivo: c[0] }; }, orcamento: 2 });
    // fim do orçamento com contradição: não confirma, descarta a transação e replaneja
    expect(r).toMatchObject({ estado: 'replanejar', texto: null, eventosConfirmados: 0, contradicoesRestantes: ['o texto atribui a Shoko uma ação de Gojo'] });
    expect(r.rodadas).toHaveLength(3); expect(N.totalEventos()).toBe(0); expect(planos).toHaveLength(1); expect(r.novoPlano.pedir).toBe('nova cena');
    // a transação descartada não deixa entidade criada para trás: a próxima confirmação começa limpa
    const ok = M.revisarEConfirmar({ nucleo: N, rascunho: { texto: 'Gojo pegou o mapa.', objetos: ['mapa'] }, emitirEventos, validar, revisar: (t) => t });
    expect(ok.estado).toBe('confirmado'); expect(N.totalEventos()).toBe(1);
  });
});
