// Verificações comuns das fases D e E do programa CA (usadas pelos testes gerados).
import { expect } from 'vitest';
import * as M from '../../engine/src/index.js';
import { listarFranquias, carregarFranquia, validar } from '../../tools/canone/lib-canone.mjs';
const presentes = new Set(listarFranquias());
const cob = (id, min) => M.coberturaFranquia(carregarFranquia(id), { personagensMinimos: min });
export const nucleoPronto = (id, min) => presentes.has(id) && cob(id, min).A.ok;
export const aprofundadoPronto = (id, min) => presentes.has(id) && cob(id, min).B.ok;
export function verificarNucleo(id, min) {
  const F = carregarFranquia(id); expect(validar(F).erros).toEqual([]);
  expect(cob(id, min).A.criterios.filter((x) => !x.ok)).toEqual([]);
  const eras = M.linhaDasEras(F); expect(eras[0].ancora).toBe('antes-da-obra'); expect(eras.some((e) => e.ancora === 'obra')).toBe(true);
  const evs = M.eventosDaContinuidade(F); expect(evs[0].era).toBe(eras.find((e) => e.eventos.length).id);
  const C = M.criarCatalogoGatilhos({ extras: F.gatilhos.gatilhos }); for (const g of F.gatilhos.gatilhos) expect(C.primitivos(g.id).length, g.id).toBeGreaterThan(0);
  for (const e of F.entradas.entradas) expect(e.modos.length).toBeGreaterThan(0);
  const fim = evs.filter((e) => eras.find((x) => x.id === e.era)?.ancora === 'obra').at(-1); const s = M.estadoNoPonto(F, { apos: fim.id });
  expect(Object.values(s.personagens).some((p) => p.vivo)).toBe(true);
}
export function verificarAprofundado(id, min) {
  verificarNucleo(id, min); expect(cob(id, min).B.criterios.filter((x) => !x.ok)).toEqual([]);
}
/** Programa CB: as 12 perguntas das regras do mundo respondidas, cada uma com fonte (nível R da cobertura). */
export const regrasProntas = (id) => presentes.has(id) && cob(id, 1).R.ok;
export function verificarRegras(id) {
  const F = carregarFranquia(id); expect(validar(F).erros).toEqual([]);
  expect(cob(id, 1).R.criterios.filter((x) => !x.ok)).toEqual([]);
  const fontes = new Set(F.franquia.fontes.map((f) => f.id)); for (const r of F.regras.regras) { expect(String(r.resposta).trim().length, r.id).toBeGreaterThan(10); for (const f of r.fontes) expect(fontes.has(f), `${id}/${r.id}: ${f}`).toBe(true); }
}
