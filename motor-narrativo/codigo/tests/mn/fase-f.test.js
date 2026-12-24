// Programa MN · fase F (planejamento e personagens)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

describe('MN-F', () => {
  it('MN-F01 Planejador explica quando metas são incompatíveis sem inventar saída', () => {
    // final do caso Lara: irmão encontrado, dívida do barco paga, Lara escolhe se revela a origem
    const F = (o) => M.criarFinalAutoral({ final: [{ sujeito: 'irmao', predicado: 'encontrado' }, { sujeito: 'barco', predicado: 'divida_paga' }], derrota: [{ sujeito: 'lara', predicado: 'vivo', valor: false }],
      limites: [{ sujeito: 'caetano', predicado: 'vivo', valor: false, motivo: 'o autor não quer a morte de Caetano' }], irreversiveis: [{ predicado: 'vivo', de: false, para: true, motivo: 'sem ressurreição neste universo' }], ...o });
    expect(F().compatibilidade()).toEqual({ compativel: true, conflitos: [] });
    // incompatível: final que exige o que o limite proíbe, final contraditório, final que é derrota — com a explicação, sem saída inventada
    const c1 = F({ final: [{ sujeito: 'caetano', predicado: 'vivo', valor: false }] }).compatibilidade(); expect(c1.compativel).toBe(false);
    expect(c1.conflitos[0]).toMatchObject({ tipo: 'final_proibido', explicacao: expect.stringMatching(/o autor não quer a morte de Caetano/) });
    const c2 = F({ final: [{ sujeito: 'irmao', predicado: 'encontrado' }, { sujeito: 'irmao', predicado: 'encontrado', valor: false }] }).compatibilidade(); expect(c2.conflitos[0].tipo).toBe('final_contraditorio');
    const c3 = F({ final: [{ sujeito: 'lara', predicado: 'vivo', valor: false }] }).compatibilidade(); expect(c3.conflitos.map((c) => c.tipo)).toEqual(expect.arrayContaining(['final_e_derrota']));
    // num estado do mundo: pendente enquanto possível; impossível quando exige desfazer o irreversível
    const estado = (mundo) => (s, p) => mundo[`${s}.${p}`];
    const vivo = F({ final: [{ sujeito: 'irmao', predicado: 'vivo' }] });
    expect(vivo.avaliar(estado({ 'irmao.vivo': true })).viavel).toBe(true);
    const r = vivo.avaliar(estado({ 'irmao.vivo': false, 'lara.vivo': true }));
    expect(r.viavel).toBe(false); expect(r.finais[0].situacao).toBe('impossivel'); expect(r.diagnostico[0]).toMatch(/sem ressurreição neste universo/);
    // derrota e limite violado entram no diagnóstico; nenhuma condição nova aparece como "solução"
    const r2 = F().avaliar(estado({ 'lara.vivo': false, 'caetano.vivo': false }));
    expect(r2.viavel).toBe(false); expect(r2.diagnostico).toEqual(expect.arrayContaining([expect.stringMatching(/derrota já aconteceu/), expect.stringMatching(/limite autoral violado/)]));
    expect(r2.finais.map((f) => f.condicao)).toEqual(F().final); // o plano não inventou metas
    // estado em que tudo vale: final cumprido
    expect(F().avaliar(estado({ 'irmao.encontrado': true, 'barco.divida_paga': true, 'lara.vivo': true })).finais.every((f) => f.situacao === 'cumprida')).toBe(true);
  });
});
