// CB-H03: relatório final de cobertura do programa CB (níveis A, B, C e R) de todas as franquias, com as lacunas, gerado só dos dados
// (canone/franquias, o verificador de consistência, os catálogos do CB e o registro da auditoria). Nenhum número escrito à mão:
// o teste regenera o texto e compara com o arquivo. Uso: node tools/canone/relatorio-final-cb.mjs
import { writeFileSync, readFileSync, existsSync, readdirSync } from 'node:fs';
import { carregarFranquia, franquiasCA, franquiasCB, RAIZ } from './lib-canone.mjs';
import { coberturaFranquia, listaDe } from '../../engine/src/canone-base.js';
import { consistenciaDaBase } from './consistencia.mjs';

export const ARQUIVO_RELATORIO_CB = RAIZ + 'docs/desenvolvimento/RELATORIO_FINAL_CB.md';
const nivel = (n) => (n.ok ? 'sim' : `${n.feitos}/${n.total}`);
const ler = (p) => JSON.parse(readFileSync(RAIZ + p, 'utf8'));

/** Mínimo de personagens de cada franquia: o da fonte do CB para as novas, o da fonte do CA para as antigas. */
export function minimosCB() {
  const m = {}; for (const f of ler('docs/desenvolvimento/fontes/Grafo-Canone-Animes.json').franquias) m[f.id] = f.personagensMinimos;
  for (const f of ler('docs/desenvolvimento/fontes/Grafo-Canone-Expansao.json').franquias) m[f.id] = f.personagensMinimos; return m;
}

/** Texto do relatório (Markdown), a partir dos dados atuais. */
export function relatorioFinalCB() {
  const FONTE = ler('docs/desenvolvimento/fontes/Grafo-Canone-Expansao.json'); const minimo = minimosCB(); const ca = new Set(franquiasCA());
  const ids = [...franquiasCA(), ...franquiasCB()].sort(); /* escopo do programa CB; programas seguintes têm relatório próprio */ const linhas = ids.map((id) => { const F = carregarFranquia(id); return { id, F, nova: !ca.has(id), c: coberturaFranquia(F, { personagensMinimos: minimo[id] ?? 20 }) }; });
  const soma = (m, L = linhas) => L.reduce((s, { F }) => s + listaDe(F, m).length, 0);
  const fontes = linhas.reduce((s, { F }) => s + (F.franquia.fontes || []).length, 0);
  const cons = consistenciaDaBase(ids);
  const aud = existsSync(RAIZ + 'canone/auditoria/auditoria-cb-h01.json') ? ler('canone/auditoria/auditoria-cb-h01.json') : null;
  const catalogos = readdirSync(RAIZ + 'canone/catalogos-cb').filter((f) => f.endsWith('.json')).sort();
  const grupos = readdirSync(RAIZ + 'canone/grupos').filter((f) => f.endsWith('.json')).map((f) => ler('canone/grupos/' + f)).sort((a, b) => a.id.localeCompare(b.id));
  const matriz = existsSync(RAIZ + 'canone/crossover/compatibilidade-cb.json') ? ler('canone/crossover/compatibilidade-cb.json') : null;
  const novas = linhas.filter((l) => l.nova); const conta = (L, n) => L.filter((l) => (n === 'C' ? !l.c.C.semCatalogo && l.c.C.ok : l.c[n].ok)).length;
  const md = ['# Relatório final do programa CB (expansão da base canônica e regras do mundo)', '',
    `Gerado por \`tools/canone/relatorio-final-cb.mjs\` a partir dos dados. Franquias dos programas CA e CB: ${ids.length} (${novas.length} do programa CB e ${ids.length - novas.length} do programa CA); franquias pedidas pelo CB: ${FONTE.franquias.length}.`, '',
    `Níveis em toda a base: A ${conta(linhas, 'A')}, B ${conta(linhas, 'B')}, C ${conta(linhas, 'C')} de ${linhas.filter((l) => !l.c.C.semCatalogo).length} com catálogo, R (12 regras do mundo) ${conta(linhas, 'R')}. Só nas franquias do CB: A ${conta(novas, 'A')}, B ${conta(novas, 'B')}, R ${conta(novas, 'R')} de ${novas.length}.`, '',
    `Totais: ${soma('personagens')} personagens, ${soma('eventos')} eventos, ${soma('arcos')} arcos, ${soma('glossario')} termos de glossário, ${soma('regras')} respostas de regras do mundo, ${soma('entradas')} modos de entrada e ${fontes} fontes citadas. Nas franquias do CB: ${soma('personagens', novas)} personagens e ${soma('eventos', novas)} eventos.`, '',
    `Consistência temporal e de estado (\`tools/canone/consistencia.mjs\`): ${cons.total} contradições em ${cons.franquias.length} franquias.`, '',
    `Grupos de franquias (\`canone/grupos/\`): ${grupos.map((g) => `${g.nome} (${g.membros.length} membros, ${(g.pontes || []).length} pontes)`).join('; ')}.`, '',
    `Catálogos do CB (\`canone/catalogos-cb/\`): ${catalogos.map((c) => c.replace(/\.json$/, '')).join(', ')}.`, '',
    matriz ? `Matriz de crossover (\`canone/crossover/compatibilidade-cb.json\`): ${matriz.franquias} franquias, ${matriz.pares} pares; converter ${matriz.contagem.converter}, enfraquecer ${matriz.contagem.enfraquecer}, proibir ${matriz.contagem.proibir}.` : 'Matriz de crossover: ainda não gerada.', '',
    aud ? `Auditoria por revisores separados (\`canone/auditoria/auditoria-cb-h01.json\`): ${aud.itens.length} afirmações de ${new Set(aud.itens.map((i) => i.franquia)).size} franquias; confirmadas de primeira ${aud.itens.filter((i) => i.veredito === 'confirmada').length}, parciais ${aud.itens.filter((i) => i.veredito === 'parcial').length}, não confirmadas ${aud.itens.filter((i) => i.veredito === 'nao-confirmada').length}, fonte inacessível ${aud.itens.filter((i) => i.veredito === 'fonte-inacessivel').length}; corrigidas depois ${aud.itens.filter((i) => i.correcao).length}.` : 'Auditoria por revisores separados: ainda sem registro.', '',
    '| Franquia | Programa | A | B | C | R | Personagens | Eventos | Termos | Continuidades |', '|---|---|---|---|---|---|---|---|---|---|',
    ...linhas.map(({ F, c, nova }) => `| ${c.nome} | ${nova ? 'CB' : 'CA'} | ${nivel(c.A)} | ${nivel(c.B)} | ${c.C.semCatalogo ? '—' : nivel(c.C)} | ${nivel(c.R)} | ${listaDe(F, 'personagens').length} | ${listaDe(F, 'eventos').length} | ${listaDe(F, 'glossario').length} | ${F.franquia.continuidades.length} |`),
    '', '## Lacunas', '', 'O que falta em cada nível, por franquia (o nível C só existe para franquias com catálogo).', '',
    ...linhas.flatMap(({ c }) => { const f = ['A', 'B', 'C', 'R'].flatMap((n) => (c[n].criterios || []).filter((x) => !x.ok).map((x) => `${n}: ${x.criterio} (${x.valor} de ${x.alvo === Infinity ? 'sem referência' : x.alvo})`)); return f.length ? [`- **${c.nome}**: ${f.join('; ')}`] : []; }),
    ...(linhas.every(({ c }) => ['A', 'B', 'C', 'R'].every((n) => (c[n].criterios || []).every((x) => x.ok))) ? ['nenhuma'] : []),
    '', '## Pedidas e ainda sem dados', '', ...(FONTE.franquias.filter((f) => !ids.includes(f.id)).map((f) => `- ${f.nome}`).concat(FONTE.franquias.every((f) => ids.includes(f.id)) ? ['nenhuma'] : [])), ''];
  return md.join('\n');
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) { writeFileSync(ARQUIVO_RELATORIO_CB, relatorioFinalCB()); console.log('RELATORIO_FINAL_CB.md gravado'); }
