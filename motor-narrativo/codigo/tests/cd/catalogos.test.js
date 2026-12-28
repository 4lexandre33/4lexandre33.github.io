// Programa CD · fase F (catálogo de mídias dos 38 títulos e sistemas de poder das 14 franquias novas).
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { carregarFranquia, franquiasCD } from '../../tools/canone/lib-canone.mjs';
const ler = (p) => JSON.parse(readFileSync(new URL(`../../${p}`, import.meta.url), 'utf8'));
describe('programa CD · fase F', () => {
  it('CD-F01 catálogo cobre os 38 títulos; nenhuma obra sem continuidade', () => {
    const lista = ler('canone/catalogos-cd/lista-38.json').titulos; const C = ler('canone/catalogos-cd/midias.json');
    expect(C.titulos.map((t) => t.id)).toEqual(lista.map(([, id]) => id));
    for (const t of C.titulos) { const F = carregarFranquia(t.id); expect(t.obras.length, t.id).toBe(F.franquia.obras.length); expect(t.fontes.length, t.id).toBeGreaterThanOrEqual(3); /* desde a v5.96 os 38 títulos têm três ou mais fontes */
      for (const o of t.obras) { expect(o.canonicidade, `${t.id}/${o.titulo}`).toMatch(/^(principal|secundaria|divergente)$/);
        if (o.canonicidade !== 'principal') expect(o.eventosProprios > 0 || !!o.semDivergencia, `${t.id}/${o.titulo}`).toBe(true); } }
    const total = C.titulos.reduce((n, t) => n + t.obras.length, 0); expect(total).toBeGreaterThan(38 * 2);
  });
  it('CD-F02 cada sistema com níveis ou tipos e fonte, ligado à regra fonte-do-poder', () => {
    const S = ler('canone/catalogos-cd/sistemas.json'); expect(S.franquias.map((f) => f.id).sort()).toEqual([...franquiasCD()].sort());
    for (const f of S.franquias) { const F = carregarFranquia(f.id); const fontes = new Set(F.franquia.fontes.map((x) => x.id));
      expect(f.sistemas.length, f.id).toBeGreaterThan(0);
      for (const s of f.sistemas) { expect(s.tipos.length, `${f.id}/${s.id}`).toBeGreaterThan(0); expect(s.fontes.length).toBeGreaterThan(0); for (const x of s.fontes) expect(fontes.has(x), `${f.id}/${s.id}: ${x}`).toBe(true); }
      expect(f.regraFonteDoPoder.resposta.length, f.id).toBeGreaterThan(10); for (const x of f.regraFonteDoPoder.fontes) expect(fontes.has(x)).toBe(true);
      for (const s of f.sistemas) expect(f.regraFonteDoPoder.sistemas, `${f.id}: regra fonte-do-poder sem o sistema ${s.id}`).toContain(s.id); }
  });
});
