// Programa CE · fase M (revisão das duas franquias da lista que já estavam na base).
import { describe, it, expect } from 'vitest';
import { existentesCE } from '../../tools/canone/lib-canone.mjs';
import { carregarFranquia } from '../../tools/canone/lib-canone.mjs';
import { coberturaFranquia, validarFranquia } from '../../engine/src/index.js';
/* mesmo critério da revisão do programa CD (tests/cd/revisao.test.js) */
function revisar(id) {
  const F = carregarFranquia(id); const problemas = []; const conts = new Map(F.franquia.continuidades.map((c) => [c.id, c]));
  if (validarFranquia(F).erros.length) problemas.push('validação: ' + validarFranquia(F).erros.join('; '));
  for (const o of F.franquia.obras) { const c = conts.get(o.cont); if (!c) { problemas.push(`obra ${o.id} sem continuidade`); continue; }
    if (c.canonicidade !== 'principal' && !c.semDivergenciaRegistrada && !F.eventos.eventos.some((e) => e.cont === c.id)) problemas.push(`continuidade ${c.id} sem eventos nem nota de divergência`);
    if (c.semDivergenciaRegistrada && !F.franquia.fontes.some((f) => f.id === c.semDivergenciaRegistrada.fonte)) problemas.push(`continuidade ${c.id}: fonte da nota não existe`); }
  if (F.franquia.fontes.length < 3) problemas.push(`só ${F.franquia.fontes.length} fontes`);
  if (!coberturaFranquia(F, { personagensMinimos: 20 }).R.ok) problemas.push('nível R incompleto');
  return problemas;
}
describe('programa CE · fase M', () => {
  it('as duas franquias da revisão', () => { expect(existentesCE()).toEqual(['highschool-of-the-dead', 'fairy-tail']); });
  it('CE-M01 toda obra conhecida registrada como continuidade com eventos ou sem divergência registrada; três ou mais fontes; nível R', () => { expect(revisar('highschool-of-the-dead')).toEqual([]); }, 60000); /* highschool-of-the-dead */
  it('CE-M02 toda obra conhecida registrada como continuidade com eventos ou sem divergência registrada; três ou mais fontes; nível R', () => { expect(revisar('fairy-tail')).toEqual([]); }, 60000); /* fairy-tail */
});
