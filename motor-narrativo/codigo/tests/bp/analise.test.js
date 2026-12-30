import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { ESCALAS, CAMADAS, NARRADOR_DO_NUCLEO, moldesDe, ORDENS } from '../../engine/src/procedural/escalas.js';
import { CATALOGO, POR_ID, FAMILIAS_PROCEDURAIS, EMOCOES_PROCEDURAIS } from '../../engine/src/procedural/catalogo.js';
import { FUNCOES_BLOCO, FUNCOES_NARRADOR } from '../../engine/src/blocos/esquema.js';
const RAIZ = new URL('../../', import.meta.url).pathname;
describe('programa BP · fase A', () => {
  it('BP-A01 o documento de análise mede o ponto de partida (23 de 226 funções, reuso entre histórias, roteiro fixo, sem memória entre histórias) e liga cada lacuna a uma tarefa do grafo', () => {
    const t = readFileSync(RAIZ + 'docs/desenvolvimento/ANALISE_BLOCOS_PROCEDURAIS.md', 'utf8');
    expect(t).toMatch(/\| funções com bloco \| 23 de 226 \|/); expect(t).toMatch(/parágrafos repetidos entre duas histórias \| [\d.]+%/); expect(t).toMatch(/\| roteiro \| fixo/); expect(t).toMatch(/\| memória \| só dentro da história/);
    const tarefas = [...t.matchAll(/BP-[A-G]\d\d/g)].map((m) => m[0]); for (const x of ['BP-A03', 'BP-B08', 'BP-C01', 'BP-C02', 'BP-D01', 'BP-D02', 'BP-D03', 'BP-E02']) expect(tarefas).toContain(x);
    expect(t).toMatch(/## Resultado medido/);
  });
  it('BP-A02 cada escala tem contrato e conferência própria, e cada movimento declara a camada do narrador que ocupa', () => {
    expect(Object.keys(ESCALAS)).toEqual(['arco', 'sequencia', 'bloco', 'movimento', 'variavel']);
    for (const [c, n] of Object.entries(CAMADAS)) expect(FUNCOES_NARRADOR, c).toContain(n);
    for (const n of Object.values(NARRADOR_DO_NUCLEO)) expect(FUNCOES_NARRADOR).toContain(n);
    for (const fam of Object.keys(FAMILIAS_PROCEDURAIS)) { const ms = moldesDe(Number(fam)); expect(ms.length).toBeGreaterThan(0); for (const m of ms) { expect(m).toContain('nucleo'); for (const c of m) expect(CAMADAS).toHaveProperty(c); } }
    for (const o of Object.values(ORDENS)) expect(o).toContain('nucleo');
    expect(moldesDe(3).every((m) => m.includes('perfil'))).toBe(true); expect(moldesDe(5, { ambiente: false, fecho: false }).some((m) => m.includes('ambiente') || m.includes('fecho'))).toBe(false);
  });
  it('BP-A03 as 226 funções do documento estão no catálogo com id único, família, papéis, emoção e efeito, e as 23 do motor de blocos batem com as do catálogo', () => {
    expect(CATALOGO.length).toBe(226); expect(new Set(CATALOGO.map((f) => f.id)).size).toBe(226);
    const porFamilia = {}; for (const f of CATALOGO) { expect(FAMILIAS_PROCEDURAIS).toHaveProperty(String(f.familia)); expect(f.papeis).toMatch(/^[PBCO]*$/); expect(EMOCOES_PROCEDURAIS, f.id).toContain(f.emocao); expect(Array.isArray(f.efeitos)).toBe(true); expect(Number.isInteger(f.tensao)).toBe(true); porFamilia[f.familia] = (porFamilia[f.familia] || 0) + 1; }
    expect(porFamilia).toEqual({ 1: 16, 2: 13, 3: 16, 4: 13, 5: 24, 6: 10, 7: 17, 8: 26, 9: 17, 10: 12, 11: 14, 12: 12, 13: 12, 14: 16, 15: 8 });
    const doMotor = CATALOGO.filter((f) => f.motor).map((f) => f.id).sort(); expect(doMotor).toEqual(Object.keys(FUNCOES_BLOCO).sort());
    const doc = readFileSync(RAIZ + 'docs/desenvolvimento/BLOCOS_POR_FUNCAO.md', 'utf8'); for (const f of CATALOGO) expect(doc).toContain(`| ${f.id} |`);
    expect(POR_ID.luta.papeis).toBe('B');
  });
});
