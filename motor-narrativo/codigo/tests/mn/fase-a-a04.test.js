// Programa MN · MN-A04 (instrumentação por subsistema, no gerador real)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

describe('MN-A04', () => {
  it('MN-A04 Desligar cada subsistema em pares de mesma semente e explicar diferenças de estado, não só texto', () => {
    const opcoes = { capitulos: 4, semente: 'abl', palavras: 900 };
    // mesma semente, nada desligado: nenhuma diferença de estado (a base do par é reproduzível)
    expect(M.diferencasDeEstado(M.escreverObra(opcoes), M.escreverObra(opcoes))).toEqual([]);
    const r = M.ablarExplicando({ escreverObra: M.escreverObra, opcoes }); const par = Object.fromEntries(r.pares.map((p) => [p.flag, p]));
    // a instrumentação da base conta chamadas, decisões, recusas e efeitos
    const b = r.instrumentacaoBase; expect(b.nucleo.chamadas).toBeGreaterThan(0); expect(Object.keys(b.nucleo.efeitos).length).toBeGreaterThan(5); expect(b.escrita.recusas).toBeGreaterThan(0); expect(b.revisao.decisoes).toBeGreaterThan(0);
    // cada desligamento é explicado pelo estado, com o campo que mudou
    const campos = (f) => par[f].diferencasDeEstado.map((d) => d.campo);
    expect(campos('semRevisao')).toContain('revisao.decisoes'); expect(campos('semCritica')).toContain('revisao.decisoes');
    expect(campos('semNucleo')).toContain('nucleo.chamadas'); expect(par.semNucleo.diferencasDeEstado.find((d) => d.campo === 'nucleo.chamadas').sem).toBeLessThan(b.nucleo.chamadas);
    expect(campos('semRelogio')).toContain('agentes.chamadas'); expect(campos('semRede')).toContain('nucleo.efeitos.escolher');
    expect(campos('semNarrativa').length).toBeGreaterThan(0); // muda o estado mesmo quando o texto não muda
    for (const p of r.pares) expect(p.explicacao, p.flag).not.toBe('nenhuma diferença de estado');
    expect(par.semRevisao.explicacao).toMatch(/revisao\.decisoes: \d+ → 0/);
  }, 300000);
});
