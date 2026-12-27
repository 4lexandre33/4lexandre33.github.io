// Programa CA · fase F (catálogos e índices)
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { indiceCosmologias } from '../../tools/canone/indice-cosmologias.mjs';

describe('programa CA · fase F', () => {
  it('CA-F08 índice gerado pelos dados de todas as franquias', () => {
    const I = indiceCosmologias(); expect(I).toHaveLength(40);
    const salvo = JSON.parse(readFileSync(new URL('../../docs/desenvolvimento/INDICE_COSMOLOGIAS.json', import.meta.url), 'utf8')); expect(salvo).toEqual(I);
    for (const f of I) { expect(f.eras.length, f.id).toBeGreaterThanOrEqual(2); expect(f.eras[0].ancora, f.id).toBe('antes-da-obra'); expect(f.eras.some((e) => e.ancora === 'obra'), f.id).toBe(true); }
    const md = readFileSync(new URL('../../docs/desenvolvimento/INDICE_COSMOLOGIAS.md', import.meta.url), 'utf8'); for (const f of I) expect(md).toContain(f.nome);
  });
});
