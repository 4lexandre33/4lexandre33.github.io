// Programa MN · MN-J08 (10.000 × 5.000) — projetado a partir do J06 e medido em trecho, não homologado
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
const E = JSON.parse(readFileSync(new URL('../../docs/desenvolvimento/ESCALA_PARCIAL.json', import.meta.url)));
describe('MN-J08', () => {
  it('MN-J08 relatório parcial: reinícios, falha injetada, exportação e marcos medidos; 10.000 projetado', () => {
    expect(E.J08.homologado).toBe(false); expect(E.J08.projecao10000.capitulos).toBe(10000); expect(E.J08.projecao10000.horas).toBeGreaterThan(24);
    const a = E.J08.medidoDeApoio; expect(a.integros).toBe(true); expect(a.reinicios.quedaInjetada.queda).toBe('3:eventos'); expect(a.reinicios.trocasDeProcesso).toBeGreaterThan(2);
    expect(a.exportacao.capitulos).toBe(60); expect(a.marcos.every((m) => m.ok)).toBe(true); expect(a.causasSoltas).toBe(0);
    expect(E.J08.marcosNoJ06.map((m) => m.capitulo)).toEqual([1, 10, 100, 1000]);
  });
});
