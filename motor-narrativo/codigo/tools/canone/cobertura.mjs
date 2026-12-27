// CA-C03: relatório de cobertura da base canônica (docs/desenvolvimento/COBERTURA_CANONE.md e .json), gerado só dos dados.
import { writeFileSync, readFileSync } from 'node:fs';
import { listarFranquias, carregarFranquia, RAIZ } from './lib-canone.mjs';
import { coberturaFranquia } from '../../engine/src/canone-base.js';
const FONTE = JSON.parse(readFileSync(RAIZ + 'docs/desenvolvimento/fontes/Grafo-Canone-Animes.json', 'utf8'));
const minimo = Object.fromEntries(FONTE.franquias.map((f) => [f.id, f.personagensMinimos]));
const ids = listarFranquias(); const R = ids.map((id) => coberturaFranquia(carregarFranquia(id), { personagensMinimos: minimo[id] ?? 20 }));
const pend = FONTE.franquias.filter((f) => !ids.includes(f.id)).map((f) => f.nome);
const nivel = (n) => (n.ok ? 'completo' : `${n.feitos}/${n.total}`);
const md = ['# Cobertura da base canônica', '', `Gerado por \`tools/canone/cobertura.mjs\` a partir de \`canone/franquias/\`. Franquias com dados: ${R.length} de ${FONTE.franquias.length}.`, '',
  'Níveis: **A** núcleo (o mínimo para a franquia ser usável), **B** aprofundado (elenco nomeado, eventos por arco, continuidades secundárias, glossário), **C** exaustivo (catálogos contados contra a fonte).', '',
  '| Franquia | A | B | C | Personagens | Eventos | Arcos |', '|---|---|---|---|---|---|---|',
  ...R.map((r) => { const F = carregarFranquia(r.id); return `| ${r.nome} | ${nivel(r.A)} | ${nivel(r.B)} | ${r.C.semCatalogo ? '—' : nivel(r.C)} | ${F.personagens.personagens.length} | ${F.eventos.eventos.length} | ${F.arcos.arcos.length} |`; }),
  '', '## Lacunas', '', ...R.flatMap((r) => { const f = ['A', 'B', 'C'].flatMap((n) => r[n].criterios.filter((x) => !x.ok).map((x) => `${n}: ${x.criterio} (${x.valor} de ${x.alvo === Infinity ? 'sem referência' : x.alvo})`)); return f.length ? [`- **${r.nome}**: ${f.join('; ')}`] : []; }),
  '', '## Ainda sem dados', '', pend.length ? pend.map((n) => `- ${n}`).join('\n') : 'nenhuma', ''];
writeFileSync(RAIZ + 'docs/desenvolvimento/COBERTURA_CANONE.md', md.join('\n')); writeFileSync(RAIZ + 'docs/desenvolvimento/COBERTURA_CANONE.json', JSON.stringify({ franquias: R, semDados: pend }, null, 1));
console.log(JSON.stringify({ comDados: R.length, nivelA: R.filter((r) => r.A.ok).length, semDados: pend.length }));
