// v4.48 · P11-B: válido / inválido / desconhecido / não aplicável em todos os críticos e dimensões (seção 96)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

const cap = (textos, tipo = 'acao') => { const frases = textos.map((t) => (typeof t === 'string' ? { texto: t, tipo } : t)); return { numero: 1, frases, texto: frases.map((f) => f.texto).join(' ') }; };
const ESTADOS = ['valido', 'invalido', 'valido_parcial', 'desconhecido', 'nao_aplicavel'];

describe('P11-B', () => {
  it('válido/inválido/desconhecido/não aplicável em todos os críticos', () => {
    // todo crítico da lista tem resultado e cobertura em todo capítulo
    for (const c of [cap(['Ana saiu.']), cap(['— Quem é você? — perguntou Ana.', '— Ninguém — disse Bia.'], 'fala'), cap([])]) {
      const r = M.criticarCapitulo(c, {});
      for (const k of M.CRITICOS) { expect(ESTADOS, k).toContain(r.resultado[k]); expect(r.cobertura[k]).toHaveProperty('estado'); }
    }
    // sem dados → desconhecido, nunca válido: causal, psicológico, epistemológico, espacial e pendências sem o estado da obra
    const r = M.criticarCapitulo(cap(['Ana saiu.']), {});
    for (const k of ['causal', 'psicologico', 'epistemologico', 'espacial', 'pendencias']) expect(r.resultado[k], k).toBe('desconhecido');
    expect(r.resultado.dialogos).toBe('nao_aplicavel');
    // com os dados, o mesmo crítico passa a válido (ou inválido, se achar)
    const com = M.criticarCapitulo(cap(['Ana saiu.']), { causal: { semCausaNoCap: 0, suspeitasNoCap: 0, eventosNoCap: 3 }, eventosCap: [], tracos: { A: {} } });
    expect(com.resultado.causal).toBe('valido'); expect(com.resultado.espacial).toBe('nao_aplicavel'); // nenhum evento: nada a verificar
    // seção 96: "Ana morreu. Ana comprou pão." não recebe continuidade máxima — é inválida
    const p = M.pontuarCapitulo(cap(['Ana morreu.', 'Ana comprou pão.']), {});
    expect(p.estados.continuidade).toBe('invalido'); expect(p.dimensoes.continuidade.nota).toBeLessThan(100);
    // dimensão sem dados: sem nota (nunca 100) e fora do total; a cobertura diz quanto do peso foi verificado
    expect(p.estados.causal).toBe('desconhecido'); expect(p.dimensoes.causal.nota).toBeNull(); expect(p.estados.dialogos).toBe('nao_aplicavel');
    expect(p.cobertura).toBeGreaterThan(0); expect(p.cobertura).toBeLessThan(1);
    const pesoVerificado = Object.entries(p.pesos).filter(([d]) => p.dimensoes[d].nota != null).reduce((a, [, w]) => a + w, 0) / Object.values(p.pesos).reduce((a, w) => a + w, 0);
    expect(p.cobertura).toBeCloseTo(pesoVerificado, 3);
    // com o grafo causal, a dimensão causal entra no total
    const p2 = M.pontuarCapitulo(cap(['Ana morreu.', 'Ana comprou pão.']), { est: { causal: { significativosNoCap: 4, semCausaNoCap: 1 } } });
    expect(p2.estados.causal).toBe('invalido'); expect(p2.dimensoes.causal.nota).toBeLessThanOrEqual(75); // um acontecimento sem causa: o crítico causal acusa expect(p2.cobertura).toBeGreaterThan(p.cobertura);
    // numa obra real, toda dimensão tem estado; nenhuma desconhecida tem nota
    const o = M.escreverObra({ capitulos: 1, semente: 'cobertura', palavras: 900 }); const q = M.pontuarCapitulo(o.capitulos[0], {});
    for (const [d, x] of Object.entries(q.dimensoes)) { expect(ESTADOS, d).toContain(x.estado); if (['desconhecido', 'nao_aplicavel'].includes(x.estado)) expect(x.nota).toBeNull(); }
  }, 120000);
});
