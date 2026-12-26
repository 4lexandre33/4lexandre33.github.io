// Programa MN · MN-K03 (novas gramáticas e léxico com ablação)
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import * as M from '../../engine/src/index.js';
import { compararLinguagem, CANDIDATOS_LINGUAGEM } from '../../tools/mn/comparar-linguagem.mjs';

describe('MN-K03', () => {
  it('MN-K03 Manter apenas melhorias observáveis sem regressão de estado', () => {
    /* cada candidato é um experimento desligado por padrão e muda o texto quando ligado */
    expect(CANDIDATOS_LINGUAGEM.map((c) => c.flag)).toEqual(['comDicendiAmplo', 'comPronomeDeContinuidade', 'comElipseFrequente']);
    const r = compararLinguagem(M, { universos: ['jujutsu'], calibracao: ['t1'], confirmacao: ['t2'], capitulos: 4, palavras: 500 });
    expect(r.linhas).toHaveLength(6); for (const d of r.decisoes) { expect(typeof d.mantem).toBe('boolean'); expect(d.motivo.length).toBeGreaterThan(0); expect(d).toHaveProperty('defeitosDeEstado'); }
    /* a regra: fica só quem melhora na calibração e nas histórias separadas, sem par pior que −1 e sem piorar o estado */
    for (const d of r.decisoes) if (d.mantem) { expect(d.notaCalibracao).toBeGreaterThan(0); expect(d.notaConfirmacao).toBeGreaterThan(0); expect(d.defeitosDeEstado).toBeLessThanOrEqual(0); }
    /* a comparação completa registrada (2 universos × 3+3 sementes × 20 capítulos): nenhum candidato passou; nada vira padrão */
    const J = JSON.parse(readFileSync(new URL('../../docs/desenvolvimento/COMPARACAO_LINGUAGEM_K03.json', import.meta.url)));
    expect(J.linhas).toHaveLength(36); expect(J.decisoes.filter((d) => d.mantem)).toEqual([]);
    for (const d of J.decisoes) expect(d.motivo).toMatch(/não melhorou|piorou|não mudou/);
    /* desligados, o piloto sai igual (os hashes de controle são conferidos à parte) e o pedido ligado muda só a superfície */
    const a = M.escreverObra({ universo: 'jujutsu', semente: 't3', capitulos: 2, palavras: 500 }); const b = M.escreverObra({ universo: 'jujutsu', semente: 't3', capitulos: 2, palavras: 500, experimento: {} });
    expect(a.capitulos.map((c) => c.texto)).toEqual(b.capitulos.map((c) => c.texto));
  }, 600000);
});
