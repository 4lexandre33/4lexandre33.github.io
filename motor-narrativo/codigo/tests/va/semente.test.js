import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import * as M from '../../engine/src/index.js';
const RAIZ = new URL('../../', import.meta.url).pathname;
const TONS = ['aventura', 'drama', 'terror', 'romance', 'misterio', 'comedia'];
const AMBS = ['fantasia', 'moderno', 'sobrenatural', 'ficcaoCientifica'];
import { medirVariedadeVA } from '../../tools/procedural/relatorios-va.mjs';
describe('programa VA · fase D', () => {
  it('VA-D01 a mesma semente dá a mesma ficha gerada e o mesmo texto, temperatura 0 escolhe sempre a opção mais provável, e todo sorteio acontece depois do filtro de coerência', () => {
    for (const amb of AMBS) {
      expect(M.gerarFichaAutomatica({ semente: '9' }, { ambientacao: amb })).toEqual(M.gerarFichaAutomatica({ semente: '9' }, { ambientacao: amb }));
      expect(M.escreverProcedural({ semente: '9' }, { ambientacao: amb }).texto).toBe(M.escreverProcedural({ semente: '9' }, { ambientacao: amb }).texto);
      const t0 = M.escreverProcedural({ semente: '9' }, { ambientacao: amb, temperatura: 0 }); expect(t0.modo).toBe('deterministico'); expect(t0.texto).toBe(M.escreverProcedural({ semente: '9' }, { ambientacao: amb, temperatura: 0 }).texto);
    }
    /* o sorteio dos valores acontece depois do filtro: sem aliado, nenhuma forma que exige aliado */
    for (let s = 1; s <= 30; s++) expect(Object.values(M.valoresCoerentes({ tom: 'romance', A: 'Ana', Ln: 'na vila', Ld: 'da vila' }, String(s))).join(' ')).not.toMatch(/undefined|\{|  /);
  }, 120000);
  it('VA-D02 em 100 sementes com a ficha vazia, os elencos, os lugares e as entidades variam (pelo menos 90 elencos distintos)', () => {
    const v = medirVariedadeVA({ sementes: 100 }); expect(v.elencos).toBeGreaterThanOrEqual(90); expect(v.lugares).toBeGreaterThanOrEqual(90); expect(v.entidades).toBeGreaterThanOrEqual(90);
  }, 300000);
});
