// v5.29 · P08-E-01: o controle do que o leitor sabe decide as revelações. Um segredo só é narrado quando o plano de
// revelação permite: o mistério depois das pistas suficientes, o segredo planejado depois do capítulo ou da condição.
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
import { criarNarrativa } from '../../engine/src/narrativa.js';

describe('informação do leitor', () => {
  it('controle do que o leitor sabe decide revelações', () => {
    let a = 3; const rnd = () => { a = (a * 16807) % 2147483647; return a / 2147483647; };
    const NI = criarNarrativa({ nCap: 20, rnd });
    // mistério: a verdade fica oculta até todas as pistas verdadeiras terem sido narradas
    NI.criarMisterio({ id: 'mandante', pergunta: 'quem pagou o assassino', verdade: 'X', pistas: [['marca de mão', 'sem energia'], ['recibo', 'dinheiro vivo']], suspeitos: ['X', 'A'] });
    NI.leitor.ocultados.add('mandante');
    expect(NI.podeRevelar('mandante', 3)).toMatchObject({ pode: false, motivo: 'faltam 2 pistas verdadeiras' });
    NI.pista('mandante', 0, 4); expect(NI.podeRevelar('mandante', 5).motivo).toBe('faltam 1 pistas verdadeiras');
    NI.pista('mandante', 1, 6); expect(NI.podeRevelar('mandante', 6)).toMatchObject({ pode: true });
    // segredo com plano: liberado a partir de um capítulo, ou quando uma condição do mundo se cumpre
    NI.planejarRevelacao('selo', { aPartirDe: 10 }); NI.planejarRevelacao('traicao', { condicao: (cap) => cap >= 12 && cap % 2 === 0, descricao: 'depois do confronto' });
    expect(NI.podeRevelar('selo', 9)).toMatchObject({ pode: false, motivo: 'o plano revela a partir do capítulo 10' }); expect(NI.podeRevelar('selo', 10).pode).toBe(true);
    expect(NI.podeRevelar('traicao', 13)).toMatchObject({ pode: false, motivo: 'condição do plano ainda não cumprida: depois do confronto' }); expect(NI.podeRevelar('traicao', 14).pode).toBe(true);
    // o que não é segredo pode ser dito; segredo oculto sem plano nenhum não pode
    expect(NI.podeRevelar('o tempo está bom', 1).pode).toBe(true);
    NI.leitor.ocultados.add('mentira:3'); expect(NI.podeRevelar('mentira:3', 5)).toMatchObject({ pode: false, motivo: 'segredo oculto sem plano de revelação' });
    // depois de revelado (pelo mistério), é conhecido do leitor: pode ser repetido
    expect(NI.revelar('mandante', 'X', 7)).toBeTruthy(); expect(NI.podeRevelar('mandante', 8)).toMatchObject({ pode: true, motivo: 'o leitor já sabe' });
    expect(NI.exportar().leitor.revelacoesBarradas).toBeGreaterThanOrEqual(5);
    // na obra: a explicação das falsas pistas revela o mandante (meta.revela) e passa pelo plano: só sai no capítulo da
    // revelação ou depois, nunca antes das pistas
    const o = M.escreverObra({ capitulos: 30, semente: 'm1', palavras: 1200, leve: true });
    const mm = o.narrativaAPI.NI.misterios.find((m) => m.id === 'mandante');
    expect(mm.revelacaoFinal).toBeTruthy(); const narradas = mm.explicacoes.filter((x) => x.narrada); expect(narradas.length).toBeGreaterThan(0);
    for (const ex of narradas) expect(ex.narrada).toBeGreaterThanOrEqual(mm.revelacaoFinal.cap);
    for (const p of mm.pistasVerdadeiras) expect(p.narrada).toBeLessThanOrEqual(mm.revelacaoFinal.cap);
    expect(o.narrativaAPI.NI.podeRevelar('mandante', mm.revelacaoFinal.cap)).toMatchObject({ pode: true, motivo: 'o leitor já sabe' });
  }, 600000);
});
