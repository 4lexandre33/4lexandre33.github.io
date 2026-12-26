// Programa MN · MN-K01 (preferências por gênero e estilo calibradas)
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import * as M from '../../engine/src/index.js';
import { resolverPreferencias, aplicarPreferencias } from '../../engine/src/preferencias-calibradas.js';
import { PREFERENCIAS_CALIBRADAS } from '../../engine/src/dados/preferencias-calibradas.js';

describe('MN-K01', () => {
  it('MN-K01 Ganhos confirmados em histórias separadas das de calibração', () => {
    /* a calibração registrada: candidatos escolhidos nas sementes de calibração e conferidos em sementes separadas */
    const J = JSON.parse(readFileSync(new URL('../../docs/desenvolvimento/CALIBRACAO_PREFERENCIAS_K01.json', import.meta.url)));
    const { calibracao, confirmacao } = J.sementes; expect(calibracao.some((s) => confirmacao.includes(s))).toBe(false);
    expect(J.relatorio.avaliador).toMatch(/Machado/); expect(J.relatorio.generos.length).toBe(2); expect(J.relatorio.estilos.length).toBe(2);
    /* só entra na tabela o que foi confirmado nas histórias separadas (média sobe, nenhum par cai mais de 1, nota padrão não cai) */
    for (const g of J.relatorio.generos) { expect(g.confirmado).toBe(g.calibracao.natural > 0 && g.confirmacao.natural > 0 && g.confirmacao.piorPar > -1 && g.confirmacao.nota >= 0); if (!g.confirmado) expect(J.tabela.porGenero[g.genero]?.dramaturgia ?? null).not.toEqual(g.escolhido); }
    for (const e of J.relatorio.estilos) expect(e.confirmado).toBe(e.calibracao.natural > 0 && e.confirmacao.natural > 0 && e.confirmacao.piorPar > -1 && e.confirmacao.nota >= 0);
    expect({ porGenero: PREFERENCIAS_CALIBRADAS.porGenero, porNarrador: PREFERENCIAS_CALIBRADAS.porNarrador }).toEqual(J.tabela);
    /* o que ganhou na calibração e não se confirmou ficou de fora (o ganho da calibração sozinho não basta) */
    const sobreajuste = J.relatorio.generos.find((g) => g.calibracao.natural > 0 && !g.confirmado); if (sobreajuste) expect(sobreajuste.confirmacao.natural).toBeLessThanOrEqual(0);
    /* o mecanismo: a preferência vale só onde a obra não pediu nada, e muda o texto quando aplicada */
    expect(resolverPreferencias(undefined)).toBeNull(); expect(resolverPreferencias('calibradas')).toBe(PREFERENCIAS_CALIBRADAS); expect(() => resolverPreferencias({ porNarrador: { terceiro: {} } })).toThrow(/narrador desconhecido/);
    const pref = { porGenero: { aventura: { dramaturgia: true } }, porNarrador: { limitado: { conectivoDaRelacao: true } } };
    expect(aplicarPreferencias({ universo: 'x' }, pref, { generoUniverso: 'aventura' })).toMatchObject({ dramaturgia: true, experimento: { conectivoDaRelacao: true } });
    expect(aplicarPreferencias({ dramaturgia: false, experimento: { conectivoDaRelacao: false } }, pref, { generoUniverso: 'aventura' })).toMatchObject({ dramaturgia: false, experimento: { conectivoDaRelacao: false } });
    const op = { universo: 'ilhas-de-sal', semente: 't1', capitulos: 3, palavras: 500 }; const T = (o) => o.capitulos.map((c) => c.texto).join();
    expect(T(M.escreverObra({ ...op, preferencias: { porNarrador: { limitado: { conectivoDaRelacao: true } } } }))).not.toBe(T(M.escreverObra(op)));
    expect(T(M.escreverObra({ ...op, preferencias: 'calibradas' }))).toBe(T(M.escreverObra(op))); /* tabela vazia: nada confirmado, nada muda */
  }, 300000);
});
