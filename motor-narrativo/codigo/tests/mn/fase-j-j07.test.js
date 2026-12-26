// Programa MN · MN-J07 (1.000 × 10.000) — medido em parte e não homologado, por decisão do dono
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
const E = JSON.parse(readFileSync(new URL('../../docs/desenvolvimento/ESCALA_PARCIAL.json', import.meta.url)));
describe('MN-J07', () => {
  it('MN-J07 relatório parcial: medido em parte, projetado e não homologado', () => {
    /* sem piso: 100 capítulos reais; com o piso sem bloquear: 30; nenhum rótulo de homologado */
    expect(E.J07.homologado).toBe(false); expect(E.J07.capitulosAbaixoDe10mil).toBe(100); expect(E.J07.mediaPalavras).toBeLessThan(10000);
    expect(E.J07b.capitulosAbaixoDe10mil).toBeGreaterThan(0); expect(E.J07b.mediaPalavras).toBeLessThan(10000);
    expect(E.J07.projecao1000.capitulos).toBe(1000); expect(E.J07.projecao1000.horas).toBeGreaterThan(5);
  });
});
