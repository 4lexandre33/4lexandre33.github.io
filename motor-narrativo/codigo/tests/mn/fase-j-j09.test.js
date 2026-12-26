// Programa MN · MN-J09 (matriz final por requisito e evidência)
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { montarMatrizFinal, matrizMarkdown } from '../../tools/mn/matriz-final.mjs';
describe('MN-J09', () => {
  it('MN-J09 Relatório por versão, modo e semente com custos, riscos e falhas remanescentes', async () => {
    const m = await montarMatrizFinal(); expect(m.requisitos.length).toBe(28); for (const r of m.requisitos) expect(['satisfeito', 'satisfeito com dispensa', 'não satisfeito']).toContain(r.estado);
    expect(m.execucoes.length).toBeGreaterThan(15); for (const e of m.execucoes) { expect(e.versao).toMatch(/^5\.\d+/); expect(e.modo.length).toBeGreaterThan(3); expect(e).toHaveProperty('semente'); expect(e).toHaveProperty('custo'); expect(e).toHaveProperty('falhas'); }
    expect(m.execucoes.map((e) => e.modo).join()).toMatch(/1\.000 × 5\.000/); expect(m.riscos.length).toBeGreaterThan(5);
    const md = matrizMarkdown(m); expect(md).toMatch(/## Requisito × evidência/); expect(md).toMatch(/## Por versão, modo e semente/); expect(md).toMatch(/## Riscos e falhas remanescentes/);
    expect(readFileSync(new URL('../../docs/desenvolvimento/MATRIZ_FINAL.md', import.meta.url), 'utf8')).toMatch(/Matriz final do programa MN/);
  });
});
