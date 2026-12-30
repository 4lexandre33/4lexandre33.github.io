import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { textoAnalise, medirDados, PARTIDA } from '../../tools/procedural/relatorios-uc.mjs';
import { op, RAIZ_UC } from './lib-uc.js';
describe('programa UC · fase A', () => {
  it('UC-A01 o documento lista cada recurso usado, cada lacuna de dados medida (lugares sem mar, personagens sem lugar, eventos sem lugar) e a tarefa que a resolve', () => {
    const doc = readFileSync(RAIZ_UC + 'docs/desenvolvimento/ANALISE_COERENCIA_UNIVERSO.md', 'utf8'); const agora = medirDados(op());
    expect(doc).toBe(textoAnalise(agora));
    expect(PARTIDA).toMatchObject({ lugares: 18, lugaresComMar: 3, lugaresComRota: 0, personagensComOrigem: 1 });
    for (const t of ['UC-B01', 'UC-B02', 'UC-B03', 'UC-C04', 'UC-C06', 'UC-D03', 'UC-D05', 'UC-D06']) expect(doc).toContain(t);
    for (const r of ['estadoNoPonto', 'entradas', 'causas', 'validarFranquia', 'sistemas']) expect(doc).toContain(r);
    expect(agora.lugaresComMar).toBeGreaterThan(PARTIDA.lugaresComMar); expect(agora.lugaresComRota).toBeGreaterThan(0); expect(agora.eventosComLugarDeIlha).toBeGreaterThan(PARTIDA.eventosComLugarDeIlha);
  });
});
