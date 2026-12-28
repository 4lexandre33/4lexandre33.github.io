#!/usr/bin/env node
// CD-F01 e F02: catálogo de mídias dos 38 títulos do pedido e catálogo dos sistemas de poder das 14 franquias novas, montados dos dados.
import { readFileSync, writeFileSync } from 'node:fs';
import { carregarFranquia, franquiasCD } from './lib-canone.mjs';
const R = new URL('../../', import.meta.url); const out = (n, o) => writeFileSync(new URL(`canone/catalogos-cd/${n}.json`, R), JSON.stringify({ formato: 1, ...o }, null, 1) + '\n');
const lista = JSON.parse(readFileSync(new URL('canone/catalogos-cd/lista-38.json', R), 'utf8')).titulos;
export const midiaDe = (F) => F.franquia.obras.map((o) => { const c = F.franquia.continuidades.find((x) => x.id === o.cont) || null;
  return { titulo: o.titulo, tipo: o.tipo, anos: o.anos || null, cont: o.cont, canonicidade: c ? c.canonicidade : null, eventosProprios: F.eventos.eventos.filter((e) => e.cont === o.cont).length,
    semDivergencia: c && c.semDivergenciaRegistrada ? c.semDivergenciaRegistrada : null }; });
out('midias', { descricao: 'todas as obras registradas dos 38 títulos do pedido, cada uma com a continuidade a que pertence', fonte: 'dados das franquias em canone/franquias',
  titulos: lista.map(([titulo, id]) => { const F = carregarFranquia(id); return { titulo, id, fontes: F.franquia.fontes.map((f) => f.id), obras: midiaDe(F) }; }) });
out('sistemas', { descricao: 'sistemas de poder das 14 franquias novas do programa CD, com tipos, fontes e a resposta da regra fonte-do-poder', fonte: 'dados das franquias em canone/franquias',
  franquias: franquiasCD().map((id) => { const F = carregarFranquia(id); const r = F.regras.regras.find((x) => x.id === 'fonte-do-poder');
    return { id, nome: F.franquia.nome, sistemas: F.sistemas.sistemas.map((s) => ({ id: s.id, nome: s.nome, tipos: s.tipos || s.niveis || [], fontes: s.fontes })),
      regraFonteDoPoder: { resposta: r.resposta, sistemas: r.sistemas || [], fontes: r.fontes } }; }) });
console.log('ok');
