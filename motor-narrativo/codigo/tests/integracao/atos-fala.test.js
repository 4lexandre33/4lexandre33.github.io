// v5.28 · P10-B-01: os 26 atos de fala da seção 92, cada um com conteúdo, intenção, destinatário, interpretações e
// efeitos; cada ato muda o estado da conversa (a promessa cria compromisso, a ameaça cria medo).
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

const SECAO_92 = ['perguntar', 'responder', 'informar', 'solicitar', 'ordenar', 'prometer', 'concordar', 'discordar', 'recusar', 'negociar', 'acusar', 'justificar', 'corrigir', 'mentir', 'provocar', 'consolar', 'ameacar', 'persuadir', 'admitir', 'desviar', 'interromper', 'ensinar', 'explicar', 'revelar', 'encerrar'];

describe('atos de fala', () => {
  it('26 atos de fala com conteúdo, intenção e efeitos', () => {
    expect(M.NOMES_ATOS_DE_FALA).toHaveLength(26);
    for (const a of SECAO_92) expect(M.NOMES_ATOS_DE_FALA, a).toContain(a); // os 25 da seção 92, mais agradecer
    for (const a of M.ATOS_FALA) expect(M.NOMES_ATOS_DE_FALA, `ato do diálogo sem ficha: ${a}`).toContain(a);
    for (const [nome, a] of Object.entries(M.ATOS_DE_FALA)) {
      expect(a.intencao, nome).toBeTruthy(); expect(a.conteudo, nome).toBeTruthy(); expect(a.destinatario, nome).toBeTruthy();
      expect(a.interpretacoes.length, nome).toBeGreaterThanOrEqual(2); expect(a.efeitos.length, nome).toBeGreaterThan(0);
    }
    // cada ato muda o estado — e o estado de entrada não é tocado
    const v = M.estadoDeConversaVazio(); const copia = JSON.stringify(v);
    for (const nome of M.NOMES_ATOS_DE_FALA) {
      const r = M.aplicarAto(v, nome, { falante: 'Gojo', ouvinte: 'Shoko', conteudo: 'a barreira cai à meia-noite', cap: 3 });
      expect(r.recusado, nome).toBeUndefined(); expect(JSON.stringify(r.estado), nome).not.toBe(copia); expect(r.efeitos.length, nome).toBeGreaterThan(0);
    }
    expect(JSON.stringify(v)).toBe(copia);
    // promessa cria compromisso; ameaça cria medo; ordem cria obrigação e a recusa a desfaz
    let e = M.aplicarAto(v, 'prometer', { falante: 'Gojo', ouvinte: 'Shoko', conteudo: 'voltar antes do festival', cap: 2 }).estado;
    expect(e.compromissos).toEqual([{ de: 'Gojo', com: 'Shoko', oque: 'voltar antes do festival', condicional: false, estado: 'aberto', desde: 2 }]); expect(e.relacoes.Shoko.Gojo.confianca).toBe(0.5);
    e = M.aplicarAto(e, 'ameacar', { falante: 'Toji', ouvinte: 'Gojo', conteudo: 'se ficar no caminho, morre', cap: 3 }).estado;
    expect(e.medos.Gojo.Toji).toBe(1); expect(e.relacoes.Gojo.Toji.confianca).toBe(-1);
    e = M.aplicarAto(e, 'ordenar', { falante: 'Yaga', ouvinte: 'Gojo', conteudo: 'escoltar a enteada', cap: 3 }).estado; expect(e.obrigacoes.at(-1)).toMatchObject({ de: 'Gojo', por: 'Yaga', tipo: 'ordem', estado: 'aberta' });
    e = M.aplicarAto(e, 'recusar', { falante: 'Gojo', ouvinte: 'Yaga', cap: 3 }).estado; expect(e.obrigacoes.at(-1).estado).toBe('recusada');
    // a mentira cria crença falsa; a correção a substitui; a pergunta abre e a resposta fecha
    e = M.aplicarAto(e, 'mentir', { falante: 'Geto', ouvinte: 'Gojo', conteudo: { sobre: 'mandante', valor: 'o clã' }, cap: 4 }).estado;
    expect(e.crencas.at(-1)).toMatchObject({ quem: 'Gojo', fonte: 'Geto', verdadeira: false });
    e = M.aplicarAto(e, 'corrigir', { falante: 'Shoko', ouvinte: 'Gojo', conteudo: { sobre: 'mandante', valor: 'Toji' }, cap: 5 }).estado;
    expect(e.crencas.filter((c) => c.quem === 'Gojo' && c.fato?.sobre === 'mandante')).toEqual([expect.objectContaining({ fonte: 'Shoko', verdadeira: true })]);
    e = M.aplicarAto(e, 'perguntar', { falante: 'Shoko', ouvinte: 'Gojo', conteudo: 'quem pagou?', cap: 5 }).estado; expect(e.perguntas.at(-1).estado).toBe('aberta');
    e = M.aplicarAto(e, 'responder', { falante: 'Gojo', ouvinte: 'Shoko', conteudo: 'Toji', cap: 5 }).estado; expect(e.perguntas.at(-1).estado).toBe('respondida');
    // revelar marca o segredo; desviar muda o assunto; encerrar fecha; agradecer cumpre a dívida de quem prometeu
    e = M.aplicarAto(e, 'revelar', { falante: 'Shoko', ouvinte: 'Gojo', conteudo: 'o selo é falso', cap: 6 }).estado; expect(e.crencas.at(-1).segredo).toBe(true);
    e = M.aplicarAto(e, 'desviar', { falante: 'Gojo', ouvinte: 'Shoko', conteudo: 'o tempo', cap: 6 }).estado; expect(e.tema).toBe('o tempo');
    e = M.aplicarAto(e, 'agradecer', { falante: 'Shoko', ouvinte: 'Gojo', cap: 7 }).estado; expect(e.compromissos[0].estado).toBe('cumprido');
    e = M.aplicarAto(e, 'encerrar', { falante: 'Shoko', ouvinte: 'Gojo', cap: 7 }).estado; expect(e.tema).toBeNull(); expect(e.historico.at(-1)).toMatchObject({ ato: 'encerrar', intencao: 'terminar a conversa' });
    // recusa com motivo
    expect(M.aplicarAto(v, 'xingar', { falante: 'a' }).recusado).toBe('ato de fala desconhecido: xingar'); expect(M.aplicarAto(v, 'prometer', {}).recusado).toBe('ato de fala sem falante');
    // o diálogo do motor devolve os efeitos declarados do ato que realizou
    const D = M.criarDialogo({ P: { G: { nome: 'Gojo' } }, rnd: () => 0.5 });
    expect(D.consequencias('prometer').efeitos).toEqual(M.ATOS_DE_FALA.prometer.efeitos); expect(D.consequencias('ameacar')).toMatchObject({ emocao: -0.4, relacao: ['medo', 1], intencao: 'fazer o outro temer uma consequência' });
  });
});
