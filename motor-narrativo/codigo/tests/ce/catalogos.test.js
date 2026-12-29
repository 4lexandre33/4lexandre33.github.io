// Programa CE · fase F (catálogo de mídias das 46 entradas e sistemas de poder das 36 franquias novas).
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { carregarFranquia, franquiasCE } from '../../tools/canone/lib-canone.mjs';
const ler = (p) => JSON.parse(readFileSync(new URL(`../../${p}`, import.meta.url), 'utf8'));
describe('programa CE · fase F', () => {
  it('CE-F01 catálogo cobre as 46 entradas; nenhuma obra sem continuidade; cada exclusão com motivo', () => {
    const lista = ler('canone/catalogos-ce/lista-46.json').titulos; const C = ler('canone/catalogos-ce/midias.json');
    expect(C.titulos.map((t) => t.titulo)).toEqual(lista.map(([t]) => t));
    for (const t of C.titulos) { if (t.excluida) { expect(t.motivo && t.motivo.length > 10, t.titulo).toBe(true); continue; }
      const F = carregarFranquia(t.id); expect(t.obras.length, t.id).toBe(F.franquia.obras.length); expect(t.fontes.length, t.id).toBeGreaterThanOrEqual(3);
      for (const o of t.obras) { expect(o.canonicidade, `${t.id}/${o.titulo}`).toMatch(/^(principal|secundaria|divergente)$/);
        if (o.canonicidade === 'divergente') expect(o.eventosProprios, `${t.id}/${o.titulo}`).toBeGreaterThan(0); } }
    expect(C.titulos.filter((t) => t.excluida)).toHaveLength(5);
  });
  it('CE-F02 cada sistema com níveis ou tipos e fonte, ligado à regra fonte-do-poder', () => {
    const S = ler('canone/catalogos-ce/sistemas.json'); expect(S.franquias.map((f) => f.id).sort()).toEqual([...franquiasCE()].sort());
    for (const f of S.franquias) { const F = carregarFranquia(f.id); const fontes = new Set(F.franquia.fontes.map((x) => x.id));
      expect(f.sistemas.length, f.id).toBeGreaterThan(0);
      for (const s of f.sistemas) { expect(s.tipos.length, `${f.id}/${s.id}`).toBeGreaterThan(0); expect(s.fontes.length).toBeGreaterThan(0); for (const x of s.fontes) expect(fontes.has(x), `${f.id}/${s.id}: ${x}`).toBe(true); }
      expect(f.regraFonteDoPoder.resposta.length, f.id).toBeGreaterThan(10); for (const x of f.regraFonteDoPoder.fontes) expect(fontes.has(x)).toBe(true);
      for (const s of f.sistemas) expect(f.regraFonteDoPoder.sistemas, `${f.id}: regra fonte-do-poder sem o sistema ${s.id}`).toContain(s.id); }
  });
});
