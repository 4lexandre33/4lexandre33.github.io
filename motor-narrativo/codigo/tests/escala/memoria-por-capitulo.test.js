// v4.12 · BUG-031 — quanto cada estrutura cresce por capítulo (medido no checkpoint, com janela de memória e frio)
import { describe, it, expect, beforeAll } from 'vitest';
import { gerarObra } from '../../engine/src/obra.js';
import { hashTexto } from '../../engine/src/memoria.js';

const A = 40, B = 99; const op = { capitulos: B + 1, semente: 'custo', palavras: 1000, leve: true };
let cresc = {}, igual = false;
const medir = () => {
  const tam = {}; const hs = [];
  for (const c of gerarObra({ ...op, limites: { historicoEmMemoria: 6 }, arquivarHistorico: () => {}, checkpointACada: 1, aoCheckpoint: (ck) => { if (ck.meta.capitulo !== A && ck.meta.capitulo !== B) return; const m = {}; for (const [k, v] of Object.entries(ck.dados.$o)) for (const [pk, pv] of Object.entries(v.$o.p.$o)) m[k + '.' + pk] = JSON.stringify(pv).length; tam[ck.meta.capitulo] = m; } })) hs.push(hashTexto(c.texto));
  const ref = []; for (const c of gerarObra(op)) ref.push(hashTexto(c.texto)); igual = ref.join() === hs.join();
  cresc = Object.fromEntries(Object.keys(tam[B]).map((k) => [k, (tam[B][k] - (tam[A][k] || 0)) / (B - A) / 1000])); // KB por capítulo
};
const kb = (...ks) => ks.reduce((a, k) => a + (cresc[k] || 0), 0);

describe('BUG-031: memória por capítulo', () => {
  beforeAll(medir, 900000);
  it('a janela de memória não muda a obra', () => { expect(igual).toBe(true); });
  it('relações temporais fechadas saem da RAM', () => { expect(kb('NUC.relacoes')).toBeLessThan(0.2); expect(kb('NUC.snapshots', 'NUC.violacoes', 'NUC.rejeitados')).toBeLessThan(0.1); /* v4.11: 0,73 + 0,60 */ });
  it('entidades do núcleo de coisas fora de cena vão para o frio', () => { expect(kb('NUC.entidades')).toBeLessThan(0.45); /* v4.11: 1,28; meta 0,3 com porInstancia (0,95, ainda não reduzido) */ });
  it('contagem de uso de moldes com janela e decaimento calibrado', () => { expect(kb('OBRA.usoMolde')).toBeLessThan(1.0); /* v4.11: 1,45; meta: limitado (precisa de A/B) */ });
  it('crescimento total (sem o conteúdo do frio) caiu em relação à v4.11 (15,3 KB/cap)', () => { const t = Object.entries(cresc).filter(([k]) => !k.startsWith('FRIO.')).reduce((a, [, v]) => a + v, 0); expect(t).toBeLessThan(11.5); });
  it('metadados de capítulos, memórias do mundo e planos arquivados', () => { expect(kb('OBRA.capitulos')).toBeLessThan(0.45); expect(kb('NI.ritmo')).toBeLessThan(0.15); /* enche até 60 e para */ expect(kb('MW.vistosBloq')).toBeLessThan(0.05); expect(kb('E.O')).toBeLessThan(0.3); });
});
