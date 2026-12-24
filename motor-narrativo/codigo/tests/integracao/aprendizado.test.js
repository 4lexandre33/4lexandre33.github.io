// v5.36 · P14-A-01: bandits e atualização bayesiana de estratégias — a melhor estratégia medida ganha frequência, e a
// exploração tem limite.
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

const rndDe = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
function simular({ semente = 7, rodadas = 2000, verdade = { lenta: 0.2, direta: 0.5, tensa: 0.8 }, exploracaoMax = 0.2 } = {}) {
  const rnd = rndDe(semente), mundo = rndDe(semente + 1); const B = M.criarBanditDeEstrategias({ estrategias: Object.keys(verdade), rnd, exploracaoMax });
  const hist = []; for (let i = 0; i < rodadas; i++) { const e = B.escolher(); B.atualizar(e, mundo() < verdade[e]); hist.push(e); }
  return { B, hist, x: B.exportar() };
}

describe('aprendizado', () => {
  it('bandits e atualização bayesiana de estratégias', () => {
    const { hist, x } = simular();
    // a melhor estratégia medida ganha frequência: no fim, quase só ela
    const fim = hist.slice(-500); expect(fim.filter((e) => e === 'tensa').length / 500).toBeGreaterThan(0.8);
    expect(hist.slice(0, 100).filter((e) => e === 'tensa').length).toBeLessThan(fim.filter((e) => e === 'tensa').length / 5 + 100); // começa explorando
    expect(x.estrategias.tensa.puxadas).toBeGreaterThan(x.estrategias.direta.puxadas); expect(x.estrategias.direta.puxadas).toBeGreaterThan(0); expect(x.estrategias.lenta.puxadas).toBeGreaterThan(0);
    // atualização bayesiana: a média posterior da estratégia mais usada se aproxima da taxa real
    expect(x.estrategias.tensa.media).toBeCloseTo(0.8, 1); expect(x.estrategias.tensa.a + x.estrategias.tensa.b - 2).toBe(x.estrategias.tensa.puxadas);
    // exploração limitada: a fração de escolhas fora da melhor média não passa do limite
    expect(x.fracaoExploracao).toBeLessThanOrEqual(0.2);
    for (const lim of [0.05, 0.1]) { const r = simular({ exploracaoMax: lim }); expect(r.x.fracaoExploracao).toBeLessThanOrEqual(lim + 1e-9); expect(r.x.contidas).toBeGreaterThan(0); }
    // determinístico com a mesma semente; prior desloca o começo
    expect(simular().hist.join()).toBe(hist.join());
    const P = M.criarBanditDeEstrategias({ estrategias: ['a', 'b'], rnd: rndDe(3), prior: { a: { a: 30, b: 2 } } }); expect(P.melhorMedia()).toBe('a');
    // se a realidade muda (a "tensa" passa a falhar), a evidência nova move a escolha
    const { B } = simular({ rodadas: 600 }); const mundo = rndDe(99); for (let i = 0; i < 3000; i++) { const e = B.escolher(); B.atualizar(e, mundo() < ({ lenta: 0.2, direta: 0.5, tensa: 0.1 })[e]); }
    expect(B.melhorMedia()).toBe('direta');
    expect(() => M.criarBanditDeEstrategias({ estrategias: [] })).toThrow(/sem estratégias/); expect(() => B.atualizar('outra', true)).toThrow(/desconhecida/);
  });
});
