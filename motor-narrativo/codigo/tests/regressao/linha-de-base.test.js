// P00-C · propriedades já corretas na v4.0 que não podem regredir (auditoria: semente "auditoria", 2 capítulos, 1.000 palavras)
import { describe, it, expect } from 'vitest';
import * as M from '../../engine/src/index.js';
const OP = { capitulos: 2, semente: 'auditoria', palavras: 1000 };
describe('linha de base v4.0', () => {
  it('determinismo em execuções isoladas', () => { const a = M.escreverObra(OP), b = M.escreverObra(OP); expect(a.observabilidade.hashes).toEqual(b.observabilidade.hashes); }, 120000);
  it('isolamento entre obras intercaladas', () => { const ref = M.escreverObra(OP).observabilidade.hashes; const i1 = M.gerarObra(OP), i2 = M.gerarObra({ ...OP, semente: 'outra' }); const h = []; let r; i1.next(); i2.next(); i2.next(); while (!(r = i1.next()).done); h.push(...r.value.observabilidade.hashes); expect(h).toEqual(ref); }, 120000);
  it('modo leve produz o mesmo texto', () => { const a = M.escreverObra(OP), b = M.escreverObra({ ...OP, leve: true }); expect(b.capitulos.map((c) => c.texto)).toEqual(a.capitulos.map((c) => c.texto)); }, 120000);
  it('segundo universo disponível', () => { expect(Object.keys(M.UNIVERSOS)).toContain('ilhas-de-sal'); });
});
