#!/usr/bin/env node
// CA-F08: índice das cosmologias — cada franquia do início dos tempos ao depois da obra, lado a lado, gerado só pelos dados.
import { writeFileSync } from 'node:fs';
import { linhaDasEras, listaDe } from '../../engine/src/canone-base.js';
import { listarFranquias, carregarFranquia } from './lib-canone.mjs';
const R = new URL('../../', import.meta.url);
export function indiceCosmologias() {
  return listarFranquias().sort().map((id) => { const F = carregarFranquia(id); const evs = new Map(listaDe(F, 'eventos').map((e) => [e.id, e]));
    const eras = linhaDasEras(F).map((e) => ({ id: e.id, nome: e.nome, ancora: e.ancora, primeiro: evs.get(e.eventos[0])?.titulo ?? null, eventos: e.eventos.length }));
    return { id, nome: F.franquia.nome, planos: (F.cosmologia?.planos || []).map((p) => p.nome), eras }; });
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const I = indiceCosmologias(); const L = ['# Índice das cosmologias', '', 'Gerado por `tools/canone/indice-cosmologias.mjs` a partir de `canone/franquias/`. Não edite à mão.', '', '| Franquia | Antes da obra | Na obra | Depois da obra | Planos |', '|---|---|---|---|---|'];
  const col = (f, a) => f.eras.filter((e) => e.ancora === a).map((e) => e.nome).join(' → ') || '—';
  for (const f of I) L.push(`| ${f.nome} | ${col(f, 'antes-da-obra')} | ${col(f, 'obra')} | ${col(f, 'depois-da-obra')} | ${f.planos.join(', ') || '—'} |`);
  L.push('', '## Início dos tempos de cada franquia', '');
  for (const f of I) { const e = f.eras[0]; L.push(`- **${f.nome}**: ${e.nome}${e.primeiro ? ` — ${e.primeiro}` : ''}`); }
  writeFileSync(new URL('docs/desenvolvimento/INDICE_COSMOLOGIAS.md', R), L.join('\n') + '\n'); writeFileSync(new URL('docs/desenvolvimento/INDICE_COSMOLOGIAS.json', R), JSON.stringify(I, null, 1) + '\n');
  console.log(JSON.stringify({ franquias: I.length, eras: I.reduce((s, f) => s + f.eras.length, 0) }));
}
