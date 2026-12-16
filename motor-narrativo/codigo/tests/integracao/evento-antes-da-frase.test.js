// v4.25 · BUG-036 — a cena existe como evento antes da primeira frase; cada frase aponta o evento que realiza
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';

const o = M.escreverObra({ capitulos: 4, semente: 'b36', palavras: 1000 });
const N = o.nucleoAPI; const frases = o.capitulos.flatMap((c) => c.frases).filter((f) => f.tipo !== 'quebra');

describe('BUG-036: evento antes da frase', () => {
  it('quase toda frase aponta um evento do núcleo que existe', () => {
    const com = frases.filter((f) => f.ev); expect(com.length / frases.length).toBeGreaterThan(0.9);
    for (const f of com) for (const id of f.ev) expect(N.eventoPorId(id), id).toBeTruthy();
    const origens = new Set(com.map((f) => f.evOrigem)); expect(origens.has('cena')).toBe(true); for (const x of origens) expect(['propria', 'cena', 'plano']).toContain(x); // v4.44: com o fluxo invertido, 'plano' no lugar de 'propria'
  });
  it('o evento da cena é anterior às frases que o realizam (a cena foi planejada antes de ser escrita)', () => {
    for (const f of frases.filter((x) => x.evOrigem === 'propria')) {
      const cena = N.eventos.filter((e) => e.tipo === 'iniciar_cena' && e.instante.cap === N.eventoPorId(f.ev[0]).instante.cap && e.instante.cena === N.eventoPorId(f.ev[0]).instante.cena);
      if (cena.length) expect(cena[0].seq).toBeLessThan(N.eventoPorId(f.ev[0]).seq);
    }
    const ini = N.eventos.filter((e) => e.tipo === 'iniciar_cena'); expect(ini.length).toBeGreaterThan(5);
    for (const e of ini) expect(e.efeitos).toEqual([]); // planejar a cena não muda o mundo
  });
  it('as frases do desfecho realizam o resolver_cena; as de antes, o plano da cena', () => {
    const tipos = new Map(frases.filter((f) => f.evOrigem === 'cena').map((f) => [f.texto, N.eventoPorId(f.ev[0]).tipo]));
    expect(new Set(tipos.values())).toEqual(new Set(['iniciar_cena', 'resolver_cena']));
  });
});
