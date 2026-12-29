#!/usr/bin/env node
// CE-F01 e F02: catálogo de mídias das 46 entradas do pedido (excluídas com o motivo) e catálogo dos sistemas de poder das 36 franquias novas, montados dos dados.
import { writeFileSync } from 'node:fs';
import { carregarFranquia, franquiasCE } from './lib-canone.mjs';
import { midiaDe } from './gerar-catalogos-cd.mjs';
import { triagemCE } from './triagem-ce.mjs';
const R = new URL('../../', import.meta.url); const out = (n, o) => writeFileSync(new URL(`canone/catalogos-ce/${n}.json`, R), JSON.stringify({ formato: 1, ...o }, null, 1) + '\n');
export function catalogosCE() {
  const midias = { descricao: 'todas as obras registradas das 46 entradas do pedido, cada uma com a continuidade a que pertence; as excluídas trazem o motivo', fonte: 'dados das franquias em canone/franquias',
    titulos: triagemCE().map((t) => t.id ? (() => { const F = carregarFranquia(t.id); return { titulo: t.titulo, id: t.id, mesmaFranquia: t.mesmaFranquia, fontes: F.franquia.fontes.map((f) => f.id), obras: midiaDe(F) }; })()
      : { titulo: t.titulo, id: null, excluida: true, motivo: t.motivo, obras: [] }) };
  const sistemas = { descricao: 'sistemas de poder das 36 franquias novas do programa CE, com tipos, fontes e a resposta da regra fonte-do-poder', fonte: 'dados das franquias em canone/franquias',
    franquias: franquiasCE().map((id) => { const F = carregarFranquia(id); const r = F.regras.regras.find((x) => x.id === 'fonte-do-poder');
      return { id, nome: F.franquia.nome, sistemas: F.sistemas.sistemas.map((s) => ({ id: s.id, nome: s.nome, tipos: s.tipos || s.niveis || [], fontes: s.fontes })),
        regraFonteDoPoder: { resposta: r.resposta, sistemas: r.sistemas || [], fontes: r.fontes } }; }) };
  return { midias, sistemas };
}
if (import.meta.url === `file://${process.argv[1]}`) { const { midias, sistemas } = catalogosCE(); out('midias', midias); out('sistemas', sistemas); console.log('ok'); }
