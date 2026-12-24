// v5.46 · P16-I-01: 100.000+ capítulos com amostragem integral — semântico completo, capítulos amostrados realizados por inteiro, impedimentos registrados.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import * as M from '../../engine/src/index.js';

describe('cem mil capítulos', () => {
  it('100.000+ capítulos com amostragem integral', () => {
    const d = JSON.parse(readFileSync(new URL('../../docs/desenvolvimento/CEM_MIL.json', import.meta.url), 'utf8'));
    // semântico completo até 100.000, com o estado limitado
    expect(d.semantico.maior).toBe(100000); const t = d.semantico.tabela; expect(t.at(-1).capitulos).toBe(100000); expect(t.at(-1).estadoKB).toBeLessThan(t[2].estadoKB * 1.5);
    // capítulos amostrados realizados por inteiro (texto guardado), de 1 a 2.000, com nota e hash conferíveis
    expect(d.comTexto.capitulos).toBe(2000); expect(d.comTexto.amostras.map((a) => a.capitulo)).toEqual([1, 10, 100, 500, 1000, 2000]);
    for (const a of d.comTexto.amostras) { expect(a.palavras).toBeGreaterThan(500); expect(a.nota).toBeGreaterThan(80); expect(M.hashTexto(a.texto)).toBe(a.hash); expect(a.texto).toContain(`Capítulo ${a.capitulo} —`); }
    // memória medida a cada 250 capítulos e limitada
    expect(d.comTexto.memoria).toHaveLength(8); for (const m of d.comTexto.memoria) expect(m.heapMB).toBeLessThan(600);
    // impedimentos registrados, cada um com o que faltou, por quê e o que foi feito no lugar
    expect(d.impedimentos.length).toBeGreaterThanOrEqual(3); for (const i of d.impedimentos) { expect(i.o).toEqual(expect.any(String)); expect(i.porque.length).toBeGreaterThan(20); expect(i.feito).toEqual(expect.any(String)); }
    expect(d.impedimentos.some((i) => /custo marginal cresce/.test(i.porque))).toBe(true); // achado honesto: o custo por capítulo da obra com texto cresce
    // reprodutível: o capítulo 10 amostrado sai igual numa obra nova com as mesmas opções (a obra de 2.000, parada no 10: o plano depende do tamanho)
    let c10; let n = 0; for (const c of M.gerarObra({ capitulos: 2000, semente: 'cem-mil', palavras: 400, leve: true, limites: { historicoEmMemoria: 6 }, arquivarHistorico: () => {} })) { n++; if (n === 10) { c10 = c; break; } }
    expect(M.hashTexto(c10.texto)).toBe(d.comTexto.amostras[1].hash);
  }, 300000);
});
