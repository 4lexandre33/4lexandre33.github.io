// v5.43 · P11-F-01: calibração com textos reais (Machado de Assis), não só com estragos.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import * as M from '../../engine/src/index.js';
import { avaliarQualidade, MEDIDAS } from '../../engine/src/qualidade.js';
import { CALIBRACAO_HUMANA as C } from '../../engine/src/dados/calibracao-humana.js';

describe('calibração', () => {
  it('calibração com textos reais, não só estragos', () => {
    // conjunto de validação com prosa humana: 40 trechos de ~1.000 palavras dos dez romances, com a origem
    const H = JSON.parse(readFileSync(new URL('../../docs/desenvolvimento/validacao/prosa-humana.json', import.meta.url), 'utf8'));
    expect(H.trechos).toHaveLength(40); expect(new Set(H.trechos.map((t) => t.obra)).size).toBe(10);
    for (const t of H.trechos) { expect(t.palavras).toBeGreaterThanOrEqual(1000); expect(t.arquivo).toMatch(/^romance\/marm\d\d\.txt$/); }
    expect(H.trechos.filter((t) => M.medirDialogoTexto(t.texto).falas >= 3).length).toBeGreaterThanOrEqual(20);
    // validação fora da amostra (metade ímpar dos trechos, sementes h5–h8): os pesos revistos separam melhor humano de motor
    const humB = H.trechos.filter((_, i) => i % 2 === 1).map((t) => t.texto);
    const motorB = []; for (const s of ['h5', 'h6', 'h7', 'h8']) for (const c of M.gerarObra({ capitulos: 3, semente: s, palavras: 1000 })) motorB.push(c.texto);
    const base = (t, o) => avaliarQualidade(t, { semCriticos: true, ...o }).base;
    const antes = M.auc(humB.map((t) => base(t)), motorB.map((t) => base(t))), depois = M.auc(humB.map((t) => base(t, { pesos: C.pesosNaturalidade })), motorB.map((t) => base(t, { pesos: C.pesosNaturalidade })));
    expect(antes).toBe(C.naturalidade.validacao.aucAntes); expect(depois).toBe(C.naturalidade.validacao.aucDepois); // reproduz o arquivo gerado
    expect(depois).toBeGreaterThan(antes + 0.05); // medido: 0,59 → 0,68
    // os pesos de naturalidade e de diálogo foram revistos pela evidência humana (e a soma da naturalidade se mantém)
    const soma = (o) => Object.values(o).reduce((a, b) => a + b, 0); const antigos = Object.fromEntries(Object.entries(MEDIDAS).map(([k, v]) => [k, v.peso]));
    expect(soma(C.pesosNaturalidade)).toBeCloseTo(soma(antigos), 1); expect(C.pesosNaturalidade.mattr).toBeGreaterThan(antigos.mattr); expect(C.pesosNaturalidade.nomes).toBeLessThan(antigos.nomes);
    expect(C.pesosDimensoes.depois.dialogos).toBeLessThan(C.pesosDimensoes.antes.dialogos); // perguntas respondidas não separam humano de motor (AUC ~0,5)
    expect(C.pesosDimensoes.depois.naturalidade).not.toBe(C.pesosDimensoes.antes.naturalidade);
    // achados de diálogo: o motor fala menos e cola narração em quase toda fala
    expect(C.dialogo.proporcaoFalas.humano).toBeGreaterThan(C.dialogo.proporcaoFalas.motor); expect(C.dialogo.comNarracao.motor).toBeGreaterThan(C.dialogo.comNarracao.humano);
    // AUC: definição
    expect(M.auc([3, 4], [1, 2])).toBe(1); expect(M.auc([1], [1])).toBe(0.5); expect(M.auc([1, 2], [3])).toBe(0);
    // por padrão, nada muda: sem pesos, a nota é a de sempre
    expect(avaliarQualidade(humB[0], { semCriticos: true })).toEqual(avaliarQualidade(humB[0], { semCriticos: true, pesos: antigos }));
  }, 300000);
});
