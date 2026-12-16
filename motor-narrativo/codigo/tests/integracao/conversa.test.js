// v4.50 · P10-A: conversação proposicional (seções 90–91) — estado da conversa e resposta sobre o conteúdo perguntado
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
import { gerador } from '../../engine/src/escritor.js';

describe('P10-A', () => {
  it('estado de conversa com proposições e questões abertas', () => {
    const P = { A: { nome: 'Ana' }, B: { nome: 'Bia' } };
    const D = M.criarDialogo({ P, rnd: gerador('conversa') });
    D.abrir({ participantes: ['A', 'B'], assunto: ['tema', 'o barco'], cap: 1 });
    D.registrar('perguntar', 'A', 'B', 'Onde você estava ontem à noite?');
    D.registrar('perguntar', 'A', 'B', 'E quem estava com você?');
    let e = D.estadoConversa();
    expect(e.assunto).toEqual(['tema', 'o barco']); expect(e.abertas.map((q) => [q.id, q.tipo])).toEqual([['q1', 'lugar'], ['q2', 'pessoa']]);
    // a resposta fecha a pergunta mais antiga dirigida a quem fala e diz qual respondeu
    const r1 = D.registrar('responder', 'B', 'A', '— No cais, consertando a vela.');
    expect(r1).toMatchObject({ pergunta: 'q1', tipo: 'lugar', de: 'A', modo: 'responder' });
    const r2 = D.registrar('recusar', 'B', 'A', '— Isso não é da sua conta.'); expect(r2).toMatchObject({ pergunta: 'q2', tipo: 'pessoa', modo: 'recusar' });
    D.registrar('informar', 'A', 'B', '— O barco some amanhã.', { topico: ['tema', 'a viagem'] });
    e = D.estadoConversa();
    expect(e.abertas).toEqual([]); expect(e.respondidas.map((x) => [x.id, x.resposta])).toEqual([['q1', 'responder'], ['q2', 'recusar']]);
    // proposições: quem disse o quê, verdadeira ou não, e a que respondeu
    expect(e.proposicoes.map((p) => [p.de, p.ato, p.responde])).toEqual([['B', 'responder', 'q1'], ['A', 'informar', null]]);
    expect(e.secundarios).toEqual([['tema', 'a viagem']]); expect(e.turnos).toBe(5);
    // resposta sem pergunta pendente responde ao turno anterior do outro
    D.registrar('informar', 'A', 'B', '— Eu vou junto.'); const r3 = D.registrar('responder', 'B', 'A', '— Vai nada.'); expect(r3).toMatchObject({ pergunta: null, tipo: 'turno', texto: '— Eu vou junto.' });
    // numa obra: toda fala de resposta, recusa ou admissão aponta o que responde (BUG-026)
    const o = M.escreverObra({ capitulos: 2, semente: 'conversa', palavras: 1100 });
    const resp = o.capitulos.flatMap((c) => c.frases).filter((f) => f.tipo === 'fala' && /^(responder|admitir|recusar)/.test(f.ato || ''));
    expect(resp.length).toBeGreaterThan(0); for (const f of resp) { expect(f.responde, f.texto).toBeTruthy(); expect(f.responde.texto.length).toBeGreaterThan(3); }
  }, 120000);

  it('resposta sobre o conteúdo perguntado', () => {
    const lugares = ['o cais', 'a casa da tia', 'o farol'];
    const q = 'Onde você estava ontem à noite?';
    expect(M.tipoDePergunta(q)).toBe('lugar'); expect(M.tipoDePergunta('Quem abriu a porta?')).toBe('pessoa'); expect(M.tipoDePergunta('Quando ele volta?')).toBe('tempo');
    expect(M.tipoDePergunta('Por que você fugiu?')).toBe('causa'); expect(M.tipoDePergunta('Você viu o Rui?')).toBe('sim_nao'); expect(M.tipoDePergunta('E aí?')).toBe('vaga');
    // pergunta de lugar recebe lugar…
    const v = M.responderPergunta(q, { verdade: 'o cais', alternativas: lugares }); expect(v).toMatchObject({ modo: 'responder', tipo: 'lugar', conteudo: 'o cais', texto: 'Estava no cais.' });
    // …ou recusa…
    expect(M.responderPergunta(q, { verdade: 'o cais', quer: false })).toMatchObject({ modo: 'recusar', conteudo: null });
    // …ou mentira coerente: outro lugar (nunca a verdade, nunca um tempo ou uma pessoa)…
    const m = M.responderPergunta(q, { verdade: 'o cais', mentir: true, alternativas: lugares, escolher: (l) => l[l.length - 1] });
    expect(m).toMatchObject({ modo: 'mentir', tipo: 'lugar', conteudo: 'o farol', verdadeira: false, texto: 'Estava no farol.' }); expect(m.conteudo).not.toBe('o cais');
    // sem outro lugar para inventar, quem quer mentir recusa
    expect(M.responderPergunta(q, { verdade: 'o cais', mentir: true, alternativas: ['o cais'] }).modo).toBe('recusar');
    // …ou pedido de esclarecimento, quando a pergunta não diz o que quer; ou "não sei"
    expect(M.responderPergunta('E aí?', {}).modo).toBe('esclarecer'); expect(M.responderPergunta(q, { sabe: false }).modo).toBe('desconhece');
    // compatibilidade: um tempo não responde a uma pergunta de lugar
    for (const r of [v, m, M.responderPergunta(q, { quer: false }), M.responderPergunta('E aí?', {})]) expect(M.respostaCompativel(q, r, { valoresDoTipo: lugares })).toBe(true);
    expect(M.respostaCompativel(q, { modo: 'responder', tipo: 'tempo', conteudo: 'ontem' })).toBe(false);
    expect(M.respostaCompativel(q, { modo: 'responder', tipo: 'lugar', conteudo: 'amanhã' }, { valoresDoTipo: lugares })).toBe(false);
  });
});
