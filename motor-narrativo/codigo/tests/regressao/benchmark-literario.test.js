// v5.45 · P16-H-01: benchmark literário com prosa humana de referência — faixas humanas por medida; relatório por versão.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import * as M from '../../engine/src/index.js';

describe('benchmark literário', () => {
  it('benchmark literário com prosa humana de referência', () => {
    const H = JSON.parse(readFileSync(new URL('../../docs/desenvolvimento/validacao/prosa-humana.json', import.meta.url), 'utf8')).trechos;
    const doc = JSON.parse(readFileSync(new URL('../../docs/desenvolvimento/BENCHMARK_LITERARIO.json', import.meta.url), 'utf8'));
    const versao = JSON.parse(readFileSync(new URL('../../package.json', import.meta.url), 'utf8')).version;
    // faixas humanas por medida (percentis 10 e 90), recalculáveis a partir dos trechos
    const F = M.faixasHumanas(H); expect(doc.faixas).toEqual(F);
    for (const [k, f] of Object.entries(F)) { expect(f.p10, k).toBeLessThanOrEqual(f.mediana); expect(f.mediana, k).toBeLessThanOrEqual(f.p90); expect(f.n, k).toBeGreaterThanOrEqual(20); }
    // relatório comparativo por versão: a versão atual está registrada, junto com a anterior
    const vs = doc.versoes.map((v) => v.versao); expect(vs).toContain(versao); expect(vs.length).toBeGreaterThanOrEqual(2);
    const atual = doc.versoes.find((v) => v.versao === versao); expect(atual.total).toBe(12); expect(atual.fracaoDentro).toBeGreaterThanOrEqual(0.5);
    for (const v of Object.values(atual.medidas)) if (v.dentro === false) expect(['abaixo', 'acima']).toContain(v.lado);
    // a comparação funciona com texto qualquer: os próprios trechos humanos caem dentro da faixa na maioria das medidas
    expect(M.compararComHumanos(H.slice(0, 20).map((t) => t.texto), F).fracaoDentro).toBeGreaterThanOrEqual(0.9);
  });
});
