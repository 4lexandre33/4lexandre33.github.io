// Programa MN · MN-P08 (caso Lara: transmigração em 12 capítulos e carta no capítulo 900)
import { describe, it, expect } from 'vitest';
import { mkdtempSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path';
import * as M from '../../engine/src/index.js';
import { executarCasoLara } from '../../tools/mn/caso-lara.mjs';

describe('MN-P08', () => {
  it('MN-P08 Os seis momentos da tabela do prompt são conferidos no registro confirmado; a consulta do capítulo 900 funciona depois de reiniciar', async () => {
    const t0 = performance.now(); const r = await executarCasoLara({ banco: join(mkdtempSync(join(tmpdir(), 'mn-p08-')), 'lara.sqlite'), M }); const ms = performance.now() - t0;
    expect(r.momentos.map((m) => m.cap)).toEqual([1, 3, 4, 7, 12, 900]); for (const m of r.momentos) expect(m.confere, `cap. ${m.cap}: ${m.evidencia}`).toBe(true);
    /* cap. 1: o leitor sabe a origem; Nádia só viu o comportamento */
    expect(r.memoria.historia1.porPessoa.D.estatuto).toBe('desconhecia'); expect(r.memoria.leitor1).toContain('origem_cartografa'); expect(r.memoria.transferencia).toMatchObject({ alma: 'cartografa', para: 'corpo-lara', deslocada: 'lara' });
    /* cap. 3: previsão frustrada, funeral proibido com a cadeia, a lembrança da obra intacta */
    expect(r.memoria.funeral).toMatchObject({ ok: false, marco: 'funeral-caetano', cadeia: ['morte-caetano', 'funeral-caetano'] }); expect(r.memoria.lembranca[0].texto).toBe('Caetano morre no naufrágio');
    /* cap. 4: o dito, a crença e o fato em camadas separadas */
    expect(r.memoria.historiaOrigem.porPessoa.D).toMatchObject({ estatuto: 'acreditava_falso', crê: 'ouviu_de_um_pescador', fonte: 'L' }); expect(r.memoria.saberes4).toEqual({ D: false, C: false });
    /* cap. 7: a dívida continua exigível (não vira obediência), a escolha nova tem alternativas e causa na perda */
    expect(r.doDiario.dividaSalvamento.situacao).toBe('exigivel'); expect(r.memoria.explicacao.alternativas.map((a) => a.acao)).toEqual(['aceitar a troca', 'procurar sozinha', 'exigir pela dívida']);
    /* cap. 900, depois de reabrir: evento, testemunha, versão contada e cadeia de transmissão, até a raiz (a lembrança da vida anterior) */
    expect(r.doDiario.carta).toEqual({ tipo: 'escrever_carta', cap: 900, contradiz: 'ouviu_de_um_pescador' });
    expect(r.doDiario.mentira).toMatchObject({ cap: 4, quemDisse: 'Lara', paraQuem: 'Nádia', versaoContada: 'ouviu_de_um_pescador' }); expect(r.doDiario.mentira.testemunhas).toContain('Nádia');
    expect(r.doDiario.transmissao).toEqual(['Lara → Nádia (cap. 4)', 'Nádia → Pedro (cap. 5)', 'Pedro → Nádia (cap. 900)']);
    expect(r.doDiario.cadeiaCausal).toEqual(expect.arrayContaining([r.ids.relato, r.ids.mentira, r.ids.pergunta, r.ids.sinal, r.ids.lembrou])); expect(r.doDiario.raizes).toEqual([r.ids.lembrou]);
    expect(ms).toBeLessThan(20000);
  }, 120000);
  it('MN-P08 negativos: sem divergência o funeral é permitido; quem testemunha uma mentira não aprende a verdade escondida', () => {
    const N = M.criarNucleo({ personagens: { L: { nome: 'Lara' }, D: { nome: 'Nádia' }, C: { nome: 'Caetano' } }, epistemicaEstrita: true }); N.registrarAcao('enterrar', { pre: [], efe: [] }); N.registrarAcao('perguntar', { pre: [], efe: [] });
    const marcos = [{ id: 'morte-caetano', tipo: 'morrer', participantes: ['C'], janela: { cap: 3, ate: 3 } }, { id: 'funeral-caetano', tipo: 'enterrar', participantes: ['D', 'C'], janela: { cap: 5, ate: 6 }, dependencias: ['morte-caetano'] }];
    N.definirInstante({ cap: 3, cena: 0 }); N.emitir('morrer', { paciente: 'C' }); N.definirInstante({ cap: 4, cena: 0 });
    expect(M.guardaCanonica(N, marcos).permite('enterrar', { agente: 'D', paciente: 'C' })).toEqual({ ok: true }); /* a obra seguiu a original: nada a proibir */
    expect(M.guardaCanonica(N, marcos).permite('mover', { agente: 'D' })).toEqual({ ok: true });
    for (const p of ['L', 'D', 'C']) N.emitir('mover', { agente: p, local: 'cais' }); N.emitir('saber', { agente: 'L', fato: 'origem' }, { testemunhas: [] });
    N.emitir('mentir', { agente: 'L', paciente: 'D', fato: 'origem', falso: 'pescador' }); N.emitir('relatar', { agente: 'D', paciente: 'C', fato: 'pescador' }); N.emitir('perguntar', { agente: 'C', paciente: 'L', fato: 'origem' });
    expect([N.sabe('D', 'origem'), N.sabe('C', 'origem'), N.sabe('C', 'pescador')]).toEqual([false, false, false]); expect(N.sabe('L', 'origem')).toBe(true);
  });
});
