#!/usr/bin/env node
// CE-A01: triagem da lista de 46 do pedido, gerada pelos dados (lista em canone/catalogos-ce/lista-46.json, franquias da base, fonte do grafo CE).
// Títulos com id nulo ficaram fora do programa; o motivo vem de EXCLUIDAS em gerar-fonte-grafo-ce.mjs. Títulos que caem no mesmo id são a mesma franquia.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { carregarFranquia, existentesCE, franquiasCE } from './lib-canone.mjs';
import { EXCLUIDAS } from './gerar-fonte-grafo-ce.mjs';
import { coberturaFranquia } from '../../engine/src/index.js';
const R = new URL('../../', import.meta.url);
export const listaCE = () => JSON.parse(readFileSync(new URL('canone/catalogos-ce/lista-46.json', R), 'utf8')).titulos;
export function triagemCE() {
  const lista = listaCE(); const ex = new Set(existentesCE()); const novas = new Set(franquiasCE()); const fora = new Map(EXCLUIDAS);
  const vezes = new Map(); for (const [, id] of lista) if (id) vezes.set(id, (vezes.get(id) || 0) + 1);
  return lista.map(([titulo, id]) => {
    if (!id) return { titulo, id: null, situacao: 'excluída', motivo: fora.get(titulo) || null, naBase: false, mesmaFranquia: false, personagens: 0, fontes: 0, obras: 0, niveis: null };
    const naBase = existsSync(new URL(`canone/franquias/${id}/franquia.json`, R)); const F = naBase ? carregarFranquia(id) : null;
    const c = F ? coberturaFranquia(F, { personagensMinimos: 1 }) : null;
    return { titulo, id, situacao: ex.has(id) ? 'já trabalhada' : novas.has(id) ? 'nova neste programa' : 'fora do programa', motivo: null, naBase, mesmaFranquia: vezes.get(id) > 1,
      personagens: F ? F.personagens.personagens.length : 0, fontes: F ? F.franquia.fontes.length : 0, obras: F ? F.franquia.obras.length : 0, niveis: c ? { A: c.A.ok, B: c.B.ok, R: c.R.ok } : null };
  });
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const T = triagemCE(); const n = (s) => T.filter((t) => t.situacao === s).length; const ids = new Set(T.filter((t) => t.id).map((t) => t.id));
  const linhas = ['# Triagem da lista de 46 (programa CE)', '', 'Gerado por `tools/canone/triagem-ce.mjs` a partir da lista do pedido e dos dados da base. Não edite à mão.', '',
    `Títulos: ${T.length}. Franquias distintas: ${ids.size}. Já trabalhadas antes do programa: ${n('já trabalhada')}. Títulos de franquias novas: ${n('nova neste programa')}. Excluídos: ${n('excluída')}.`, '',
    'Títulos marcados como mesma franquia caem no mesmo id (por exemplo, Samurai Girls e Samurai After). Nas obras ecchi que ficaram, a base guarda só fatos de enredo, e menores de idade ficam sem descrição física e sem situação sexual.', '',
    '| título do pedido | id na base | situação | mesma franquia | personagens | fontes | obras | A | B | R |', '|---|---|---|---|---|---|---|---|---|---|',
    ...T.map((t) => `| ${t.titulo} | ${t.id || '-'} | ${t.situacao} | ${t.mesmaFranquia ? 'sim' : '-'} | ${t.personagens} | ${t.fontes} | ${t.obras} | ${t.niveis ? (t.niveis.A ? 'sim' : 'não') : '-'} | ${t.niveis ? (t.niveis.B ? 'sim' : 'não') : '-'} | ${t.niveis ? (t.niveis.R ? 'sim' : 'não') : '-'} |`), '',
    '## Excluídos e motivo', '', ...T.filter((t) => t.situacao === 'excluída').map((t) => `- **${t.titulo}**: ${t.motivo}`), ''];
  writeFileSync(new URL('docs/desenvolvimento/TRIAGEM_CE.md', R), linhas.join('\n')); console.log(JSON.stringify({ titulos: T.length, franquias: ids.size, existentes: n('já trabalhada'), novas: n('nova neste programa'), excluidas: n('excluída') }));
}
