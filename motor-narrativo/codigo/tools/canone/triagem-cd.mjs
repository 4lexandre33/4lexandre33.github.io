#!/usr/bin/env node
// CD-A01: triagem da lista de 38 do pedido, gerada pelos dados (lista em canone/catalogos-cd/lista-38.json, franquias da base, fonte do grafo CD).
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { carregarFranquia, existentesCD, franquiasCD } from './lib-canone.mjs';
import { coberturaFranquia } from '../../engine/src/index.js';
const R = new URL('../../', import.meta.url);
export function triagemCD() {
  const lista = JSON.parse(readFileSync(new URL('canone/catalogos-cd/lista-38.json', R), 'utf8')).titulos;
  const ex = new Set(existentesCD()); const novas = new Set(franquiasCD());
  return lista.map(([titulo, id]) => { const naBase = existsSync(new URL(`canone/franquias/${id}/franquia.json`, R));
    const F = naBase ? carregarFranquia(id) : null; const c = F ? coberturaFranquia(F, { personagensMinimos: 20 }) : null;
    return { titulo, id, situacao: ex.has(id) ? 'já trabalhada' : novas.has(id) ? 'nova neste programa' : 'fora do programa', naBase, personagens: F ? F.personagens.personagens.length : 0, fontes: F ? F.franquia.fontes.length : 0, obras: F ? F.franquia.obras.length : 0, niveis: c ? { A: c.A.ok, B: c.B.ok, R: c.R.ok } : null }; });
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const T = triagemCD(); const n = (s) => T.filter((t) => t.situacao === s).length;
  const linhas = ['# Triagem da lista de 38 (programa CD)', '', 'Gerado por `tools/canone/triagem-cd.mjs` a partir da lista do pedido e dos dados da base. Não edite à mão.', '',
    `Títulos: ${T.length}. Já trabalhados antes do programa: ${n('já trabalhada')}. Novos neste programa: ${n('nova neste programa')}.`, '',
    '| título do pedido | id na base | situação | personagens | fontes | obras | nível A (20) | B | R |', '|---|---|---|---|---|---|---|---|---|',
    ...T.map((t) => `| ${t.titulo} | ${t.id} | ${t.situacao} | ${t.personagens} | ${t.fontes} | ${t.obras} | ${t.niveis ? (t.niveis.A ? 'sim' : 'não') : '-'} | ${t.niveis ? (t.niveis.B ? 'sim' : 'não') : '-'} | ${t.niveis ? (t.niveis.R ? 'sim' : 'não') : '-'} |`), ''];
  writeFileSync(new URL('docs/desenvolvimento/TRIAGEM_CD.md', R), linhas.join('\n')); console.log(JSON.stringify({ titulos: T.length, existentes: n('já trabalhada'), novas: n('nova neste programa') }));
}
