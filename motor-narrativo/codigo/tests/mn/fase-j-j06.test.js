// Programa MN · MN-J06 (1.000 × 5.000 no modo integral)
import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
const ler = (f) => JSON.parse(readFileSync(new URL('../../docs/desenvolvimento/execucoes/j06/' + f, import.meta.url)));
describe('MN-J06', () => {
  it('MN-J06 5 milhões de palavras mínimas, recuperação e auditoria causal por arco', () => {
    const r = ler('resultado.json');
    expect(r.capitulos).toBe(1000); expect(r.perfil).toBe('5mil'); expect(r.integros).toBe(true); expect(r.manifesto.capitulosAte).toBe(1000);
    /* 5 milhões de palavras de corpo no mínimo, nenhum capítulo abaixo de 5 mil */
    expect(r.palavras.total).toBeGreaterThanOrEqual(5_000_000); expect(r.palavras.abaixoDoMinimo).toBe(0); expect(r.palavras.minimoPorCapitulo).toBe(5000);
    /* recuperação: os marcos relidos do armazenamento */
    expect(r.recuperacao.map((x) => x.capitulo)).toEqual([1, 10, 100, 1000]); for (const m of r.recuperacao) { expect(m.ok).toBe(true); expect(m.palavras).toBeGreaterThanOrEqual(5000); }
    expect(r.exportacao.capitulos).toBe(1000); expect(r.exportacao.palavras).toBeGreaterThanOrEqual(5_000_000);
    /* auditoria causal por arco: cada objetivo com seus eventos, as causas desses eventos resolvem no diário */
    expect(r.causal.arcos).toBeGreaterThan(1000); expect(r.causal.causasSoltasEmArcos).toBe(0); expect(r.causal.causasSoltasNoDiario).toBe(0); expect(r.causal.arcosComDesfecho).toBeGreaterThan(0);
    /* o caminho real: lotes duráveis com troca de processo (e quedas por falta de memória retomadas), registrados */
    const sup = readFileSync(new URL('../../docs/desenvolvimento/execucoes/j06/supervisor.jsonl', import.meta.url), 'utf8').trim().split('\n').map((l) => JSON.parse(l)); expect(sup.length).toBeGreaterThan(10);
    expect(existsSync(new URL('../../docs/desenvolvimento/execucoes/j06/mudanca-de-motor.json', import.meta.url))).toBe(true);
  });
});
