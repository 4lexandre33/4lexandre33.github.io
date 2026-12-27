// CA-H03: relatório final do programa CA, gerado só dos dados (canone/franquias, o verificador de consistência e o registro da
// auditoria). Nenhum número é escrito à mão: o teste regenera o texto e compara com o arquivo. Uso: node tools/canone/relatorio-final-ca.mjs
import { writeFileSync, readFileSync, existsSync } from 'node:fs';
import { listarFranquias, carregarFranquia, RAIZ } from './lib-canone.mjs';
import { coberturaFranquia, listaDe } from '../../engine/src/canone-base.js';
import { consistenciaDaBase } from './consistencia.mjs';

export const ARQUIVO_RELATORIO_CA = RAIZ + 'docs/desenvolvimento/RELATORIO_FINAL_CA.md';
const nivel = (n) => (n.ok ? 'sim' : `${n.feitos}/${n.total}`);

/** Texto do relatório (Markdown), a partir dos dados atuais. */
export function relatorioFinalCA() {
  const FONTE = JSON.parse(readFileSync(RAIZ + 'docs/desenvolvimento/fontes/Grafo-Canone-Animes.json', 'utf8'));
  const minimo = Object.fromEntries(FONTE.franquias.map((f) => [f.id, f.personagensMinimos]));
  const ids = listarFranquias().filter((id) => FONTE.franquias.some((f) => f.id === id)); const linhas = ids.map((id) => { const F = carregarFranquia(id); return { F, c: coberturaFranquia(F, { personagensMinimos: minimo[id] ?? 20 }) }; });
  const soma = (m) => linhas.reduce((s, { F }) => s + listaDe(F, m).length, 0);
  const fontes = linhas.reduce((s, { F }) => s + (F.franquia.fontes || []).length, 0);
  const cons = consistenciaDaBase(ids);
  const aud = existsSync(RAIZ + 'canone/auditoria/auditoria-h01.json') ? JSON.parse(readFileSync(RAIZ + 'canone/auditoria/auditoria-h01.json', 'utf8')) : null;
  const md = ['# Relatório final do programa CA (base canônica)', '',
    `Gerado por \`tools/canone/relatorio-final-ca.mjs\` a partir dos dados. Franquias pedidas: ${FONTE.franquias.length}; com dados: ${ids.length}; no nível A: ${linhas.filter((l) => l.c.A.ok).length}; no nível B: ${linhas.filter((l) => l.c.B.ok).length}; no nível C: ${linhas.filter((l) => !l.c.C.semCatalogo && l.c.C.ok).length} de ${linhas.filter((l) => !l.c.C.semCatalogo).length} com catálogo.`, '',
    `Totais: ${soma('personagens')} personagens, ${soma('eventos')} eventos, ${soma('arcos')} arcos, ${soma('glossario')} termos de glossário, ${soma('gatilhos')} gatilhos próprios, ${soma('entradas')} modos de entrada e ${fontes} fontes citadas.`, '',
    `Consistência temporal e de estado (\`tools/canone/consistencia.mjs\`): ${cons.total} contradições em ${cons.franquias.length} franquias.`, '',
    aud ? `Auditoria por revisor separado (\`canone/auditoria/auditoria-h01.json\`): ${aud.itens.length} afirmações de ${new Set(aud.itens.map((i) => i.franquia)).size} franquias; confirmadas de primeira ${aud.itens.filter((i) => i.veredito === 'confirmada').length}, parciais ${aud.itens.filter((i) => i.veredito === 'parcial').length}, não confirmadas ${aud.itens.filter((i) => i.veredito === 'nao-confirmada').length}, fonte inacessível ${aud.itens.filter((i) => i.veredito === 'fonte-inacessivel').length}; corrigidas depois ${aud.itens.filter((i) => i.correcao).length}.` : 'Auditoria por revisor separado: ainda sem registro.', '',
    '| Franquia | A | B | C | Personagens | Eventos | Arcos | Termos | Continuidades |', '|---|---|---|---|---|---|---|---|---|',
    ...linhas.map(({ F, c }) => `| ${c.nome} | ${nivel(c.A)} | ${nivel(c.B)} | ${c.C.semCatalogo ? '—' : nivel(c.C)} | ${listaDe(F, 'personagens').length} | ${listaDe(F, 'eventos').length} | ${listaDe(F, 'arcos').length} | ${listaDe(F, 'glossario').length} | ${F.franquia.continuidades.length} |`),
    '', '## Lacunas', '', 'O nível C (catálogos contados contra a fonte) só existe para franquias com catálogo; o que falta em cada nível aparece aqui.', '',
    ...linhas.flatMap(({ c }) => { const f = ['A', 'B', 'C'].flatMap((n) => c[n].criterios.filter((x) => !x.ok).map((x) => `${n}: ${x.criterio} (${x.valor} de ${x.alvo === Infinity ? 'sem referência' : x.alvo})`)); return f.length ? [`- **${c.nome}**: ${f.join('; ')}`] : []; }),
    ...(linhas.every(({ c }) => ['A', 'B', 'C'].every((n) => c[n].criterios.every((x) => x.ok))) ? ['nenhuma'] : []),
    '', '## Ainda sem dados', '', ...(FONTE.franquias.filter((f) => !ids.includes(f.id)).map((f) => `- ${f.nome}`).concat(FONTE.franquias.every((f) => ids.includes(f.id)) ? ['nenhuma'] : [])), ''];
  return md.join('\n');
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) { writeFileSync(ARQUIVO_RELATORIO_CA, relatorioFinalCA()); console.log('RELATORIO_FINAL_CA.md gravado'); }
