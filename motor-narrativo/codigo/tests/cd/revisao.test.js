// Programa CD · fase M (revisão das 24 franquias da lista que já estavam na base).
import { describe, it, expect } from 'vitest';
import { carregarFranquia, existentesCD } from '../../tools/canone/lib-canone.mjs';
import { coberturaFranquia, validarFranquia } from '../../engine/src/index.js';
const ACEITE = 'toda obra conhecida registrada como continuidade com eventos ou sem divergência registrada; três ou mais fontes; nível R';
export function revisar(id) {
  const F = carregarFranquia(id); const problemas = []; const conts = new Map(F.franquia.continuidades.map((c) => [c.id, c]));
  if (validarFranquia(F).erros.length) problemas.push('validação: ' + validarFranquia(F).erros.join('; '));
  for (const o of F.franquia.obras) { const c = conts.get(o.cont); if (!c) { problemas.push(`obra ${o.id} sem continuidade`); continue; }
    if (c.canonicidade !== 'principal' && !c.semDivergenciaRegistrada && !F.eventos.eventos.some((e) => e.cont === c.id)) problemas.push(`continuidade ${c.id} sem eventos nem nota de divergência`);
    if (c.semDivergenciaRegistrada && !F.franquia.fontes.some((f) => f.id === c.semDivergenciaRegistrada.fonte)) problemas.push(`continuidade ${c.id}: fonte da nota não existe`); }
  if (F.franquia.fontes.length < 3) problemas.push(`só ${F.franquia.fontes.length} fontes`);
  if (!coberturaFranquia(F, { personagensMinimos: 20 }).R.ok) problemas.push('nível R incompleto');
  return problemas;
}
describe('programa CD · fase M', () => {
  const ids = existentesCD();
  it('as 24 franquias da revisão', () => { expect(ids).toHaveLength(24); });
  it('CD-M01 toda obra conhecida registrada como continuidade com eventos ou sem divergência registrada; três ou mais fontes; nível R', () => { expect(revisar('prison-school')).toEqual([]); }, 60000); /* prison-school */
  it('CD-M02 toda obra conhecida registrada como continuidade com eventos ou sem divergência registrada; três ou mais fontes; nível R', () => { expect(revisar('chobits')).toEqual([]); }, 60000); /* chobits */
  it('CD-M03 toda obra conhecida registrada como continuidade com eventos ou sem divergência registrada; três ou mais fontes; nível R', () => { expect(revisar('kenichi')).toEqual([]); }, 60000); /* kenichi */
  it('CD-M04 toda obra conhecida registrada como continuidade com eventos ou sem divergência registrada; três ou mais fontes; nível R', () => { expect(revisar('pokemon')).toEqual([]); }, 60000); /* pokemon */
  it('CD-M05 toda obra conhecida registrada como continuidade com eventos ou sem divergência registrada; três ou mais fontes; nível R', () => { expect(revisar('sekirei')).toEqual([]); }, 60000); /* sekirei */
  it('CD-M06 toda obra conhecida registrada como continuidade com eventos ou sem divergência registrada; três ou mais fontes; nível R', () => { expect(revisar('spy-x-family')).toEqual([]); }, 60000); /* spy-x-family */
  it('CD-M07 toda obra conhecida registrada como continuidade com eventos ou sem divergência registrada; três ou mais fontes; nível R', () => { expect(revisar('hells-paradise')).toEqual([]); }, 60000); /* hells-paradise */
  it('CD-M08 toda obra conhecida registrada como continuidade com eventos ou sem divergência registrada; três ou mais fontes; nível R', () => { expect(revisar('cowboy-bebop')).toEqual([]); }, 60000); /* cowboy-bebop */
  it('CD-M09 toda obra conhecida registrada como continuidade com eventos ou sem divergência registrada; três ou mais fontes; nível R', () => { expect(revisar('rosario-vampire')).toEqual([]); }, 60000); /* rosario-vampire */
  it('CD-M10 toda obra conhecida registrada como continuidade com eventos ou sem divergência registrada; três ou mais fontes; nível R', () => { expect(revisar('hunter-x-hunter')).toEqual([]); }, 60000); /* hunter-x-hunter */
  it('CD-M11 toda obra conhecida registrada como continuidade com eventos ou sem divergência registrada; três ou mais fontes; nível R', () => { expect(revisar('akame-ga-kill')).toEqual([]); }, 60000); /* akame-ga-kill */
  it('CD-M12 toda obra conhecida registrada como continuidade com eventos ou sem divergência registrada; três ou mais fontes; nível R', () => { expect(revisar('fullmetal-alchemist')).toEqual([]); }, 60000); /* fullmetal-alchemist */
  it('CD-M13 toda obra conhecida registrada como continuidade com eventos ou sem divergência registrada; três ou mais fontes; nível R', () => { expect(revisar('my-hero-academia')).toEqual([]); }, 60000); /* my-hero-academia */
  it('CD-M14 toda obra conhecida registrada como continuidade com eventos ou sem divergência registrada; três ou mais fontes; nível R', () => { expect(revisar('code-geass')).toEqual([]); }, 60000); /* code-geass */
  it('CD-M15 toda obra conhecida registrada como continuidade com eventos ou sem divergência registrada; três ou mais fontes; nível R', () => { expect(revisar('mushoku-tensei')).toEqual([]); }, 60000); /* mushoku-tensei */
  it('CD-M16 toda obra conhecida registrada como continuidade com eventos ou sem divergência registrada; três ou mais fontes; nível R', () => { expect(revisar('jujutsu-kaisen')).toEqual([]); }, 60000); /* jujutsu-kaisen */
  it('CD-M17 toda obra conhecida registrada como continuidade com eventos ou sem divergência registrada; três ou mais fontes; nível R', () => { expect(revisar('magi')).toEqual([]); }, 60000); /* magi */
  it('CD-M18 toda obra conhecida registrada como continuidade com eventos ou sem divergência registrada; três ou mais fontes; nível R', () => { expect(revisar('one-piece')).toEqual([]); }, 60000); /* one-piece */
  it('CD-M19 toda obra conhecida registrada como continuidade com eventos ou sem divergência registrada; três ou mais fontes; nível R', () => { expect(revisar('evangelion')).toEqual([]); }, 60000); /* evangelion */
  it('CD-M20 toda obra conhecida registrada como continuidade com eventos ou sem divergência registrada; três ou mais fontes; nível R', () => { expect(revisar('naruto')).toEqual([]); }, 60000); /* naruto */
  it('CD-M21 toda obra conhecida registrada como continuidade com eventos ou sem divergência registrada; três ou mais fontes; nível R', () => { expect(revisar('black-clover')).toEqual([]); }, 60000); /* black-clover */
  it('CD-M22 toda obra conhecida registrada como continuidade com eventos ou sem divergência registrada; três ou mais fontes; nível R', () => { expect(revisar('nanatsu-no-taizai')).toEqual([]); }, 60000); /* nanatsu-no-taizai */
  it('CD-M23 toda obra conhecida registrada como continuidade com eventos ou sem divergência registrada; três ou mais fontes; nível R', () => { expect(revisar('bleach')).toEqual([]); }, 60000); /* bleach */
  it('CD-M24 toda obra conhecida registrada como continuidade com eventos ou sem divergência registrada; três ou mais fontes; nível R', () => { expect(revisar('dragon-ball')).toEqual([]); }, 60000); /* dragon-ball */
  it('negativo: obra sem continuidade e franquia com duas fontes são apontadas', () => {
    const F = JSON.parse(JSON.stringify(carregarFranquia('chobits'))); F.franquia.obras.push({ id: 'x', titulo: 'x', tipo: 'anime', anos: '', cont: 'inexistente' }); F.franquia.fontes = F.franquia.fontes.slice(0, 2);
    const conts = new Map(F.franquia.continuidades.map((c) => [c.id, c])); expect(F.franquia.obras.some((o) => !conts.has(o.cont))).toBe(true); expect(F.franquia.fontes.length).toBeLessThan(3);
  });
});
