import { describe, it, expect } from 'vitest';
import { readFileSync, statSync } from 'node:fs';
import { listaDe, validarFranquia } from '../../engine/src/canone-base.js';
import { atlasDe } from '../../engine/src/procedural/universo.js';
import { compactar, FRANQUIAS_DO_SITE } from '../../tools/procedural/gerar-universos-site.mjs';
import { UNIVERSOS_PROCEDURAIS } from '../../engine/src/dados/universos-procedurais.js';
import { op, franquia, RAIZ_UC } from './lib-uc.js';
describe('programa UC · fase B', () => {
  it('UC-B01 toda ilha usada pela história tem mar (dentro de East Blue, Paraíso ou Novo Mundo), os quatro mares e a Grand Line existem, e toda afirmação tem fonte', () => {
    const F = op(); const A = atlasDe(F); const L = listaDe(F, 'lugares'); const ids = new Set(L.map((l) => l.id));
    for (const m of ['east-blue', 'north-blue', 'west-blue', 'south-blue', 'grand-line', 'paraiso', 'novo-mundo', 'red-line']) expect(ids.has(m), m).toBe(true);
    const usados = new Set(listaDe(F, 'eventos').map((e) => e.lugar).filter(Boolean));
    for (const l of L.filter((x) => x.tipo === 'ilha' || usados.has(x.id))) if (!['mar', 'regiao'].includes(l.tipo)) expect(['east-blue', 'paraiso', 'novo-mundo'], l.id).toContain(A.zona(l.id));
    for (const l of L) expect(l.fontes?.length, l.id).toBeGreaterThan(0);
    expect(A.zona('vila-moinho')).toBe('east-blue'); expect(A.zona('alabasta')).toBe('paraiso'); expect(A.zona('wano')).toBe('novo-mundo');
  });
  it('UC-B02 cada ilha do atlas alcança a seguinte do caminho canônico, os quatro mares só se ligam à Grand Line pela Reverse Mountain, e o validador recusa liga para lugar inexistente', () => {
    const F = op(); const A = atlasDe(F);
    const ordem = ['vila-moinho', 'cidade-da-base-da-marinha', 'orange-town', 'vila-syrup', 'baratie', 'vila-cocoyasi', 'loguetown', 'reverse-mountain', 'whiskey-peak', 'little-garden', 'ilha-de-drum', 'alabasta', 'jaya', 'water-7', 'thriller-bark', 'sabaody', 'ilha-dos-tritoes', 'punk-hazard', 'dressrosa', 'zou', 'whole-cake', 'wano', 'egghead', 'elbaph'];
    for (let i = 1; i < ordem.length; i++) expect(A.viz.get(ordem[i - 1]).has(ordem[i]), `${ordem[i - 1]} → ${ordem[i]}`).toBe(true);
    for (const m of ['east-blue', 'north-blue', 'west-blue', 'south-blue']) expect([...A.viz.get(m)].filter((x) => A.zona(x) !== m)).toEqual(['reverse-mountain']);
    expect(validarFranquia(F).ok).toBe(true);
    const G = structuredClone(F); G.lugares.lugares.find((l) => l.id === 'baratie').liga = ['nao-existe'];
    const v = validarFranquia(G); expect(v.ok).toBe(false); expect(v.erros.join()).toMatch(/baratie \(liga\): lugar inexistente nao-existe/);
  });
  it('UC-B03 Zoro, Buggy, Usopp, Sanji, Smoker, Arlong e os irmãos de Luffy têm um evento com lugar que os situa, com fonte', () => {
    const E = listaDe(op(), 'eventos'); const L = new Map(listaDe(op(), 'lugares').map((l) => [l.id, l]));
    const situa = (p) => E.find((e) => (e.participantes || []).includes(p) && e.lugar && L.get(e.lugar)?.tipo !== 'mar' && e.fontes?.length);
    for (const p of ['zoro', 'buggy', 'usopp', 'sanji', 'smoker', 'arlong', 'ace', 'sabo', 'curly-dadan', 'garp']) expect(situa(p), p).toBeTruthy();
    expect(E.find((e) => e.id === 'ev-zoro-entra').lugar).toBe('cidade-da-base-da-marinha'); expect(E.find((e) => e.id === 'ev-irmaos').lugar).toBe('reino-de-goa');
  });
  it('UC-B04 o pacote compacto sai do cânone por um gerador, fica abaixo de 60 KB e traz lugares, rotas, eventos, personagens, regras e entradas', () => {
    for (const id of FRANQUIAS_DO_SITE) {
      const arq = `${RAIZ_UC}engine/src/dados/universo-${id}.js`; expect(statSync(arq).size, id).toBeLessThan(60 * 1024);
      expect(UNIVERSOS_PROCEDURAIS[id]).toEqual(compactar(franquia(id)));
      const C = UNIVERSOS_PROCEDURAIS[id]; for (const m of ['lugares', 'eventos', 'personagens', 'regras', 'entradas', 'arcos']) expect(listaDe(C, m).length, `${id} ${m}`).toBeGreaterThan(0);
    }
    expect(UNIVERSOS_PROCEDURAIS['one-piece'].lugares.lugares.filter((l) => l.liga).length).toBeGreaterThan(20);
    expect(readFileSync(`${RAIZ_UC}engine/src/dados/universos-procedurais.js`, 'utf8')).toMatch(/Gerado por tools\/procedural\/gerar-universos-site\.mjs/);
  });
});
