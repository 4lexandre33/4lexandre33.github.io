// CD-H03: relatório final de cobertura do programa CD (níveis A, B, C e R) das 14 franquias novas e das 24 revisadas da lista de 38, com as lacunas, gerado só dos dados
// (canone/franquias, o verificador de consistência, os catálogos do CD e o registro da auditoria). Nenhum número escrito à mão:
// o teste regenera o texto e compara com o arquivo. Uso: node tools/canone/relatorio-final-cd.mjs
import { writeFileSync, readFileSync, existsSync, readdirSync } from 'node:fs';
import { carregarFranquia, franquiasCD, existentesCD, listarFranquias, RAIZ } from './lib-canone.mjs';
import { coberturaFranquia, listaDe } from '../../engine/src/canone-base.js';
import { consistenciaDaBase } from './consistencia.mjs';

export const ARQUIVO_RELATORIO_CD = RAIZ + 'docs/desenvolvimento/RELATORIO_FINAL_CD.md';
const nivel = (n) => (n.ok ? 'sim' : `${n.feitos}/${n.total}`);
const ler = (p) => JSON.parse(readFileSync(RAIZ + p, 'utf8'));

const minimosCD = () => Object.fromEntries(ler('docs/desenvolvimento/fontes/Grafo-Canone-Lista38.json').franquias.map((f) => [f.id, f.personagensMinimos]));

/** Texto do relatório (Markdown), a partir dos dados atuais. */
export function relatorioFinalCD() {
  const FONTE = ler('docs/desenvolvimento/fontes/Grafo-Canone-Lista38.json'); const minimo = minimosCD();
  const ids = franquiasCD(); const linha = (nova) => (id) => { const F = carregarFranquia(id); return { id, F, nova, c: coberturaFranquia(F, { personagensMinimos: minimo[id] ?? 20 }) }; };
  const linhasNovas = ids.map(linha(true)); const revisadas = existentesCD().map(linha(false)); const linhas = [...linhasNovas, ...revisadas];
  const soma = (m, L = linhasNovas) => L.reduce((s, { F }) => s + listaDe(F, m).length, 0);
  const fontes = linhasNovas.reduce((s, { F }) => s + (F.franquia.fontes || []).length, 0);
  const cons = consistenciaDaBase(listarFranquias());
  const aud = existsSync(RAIZ + 'canone/auditoria/auditoria-cd-h01.json') ? ler('canone/auditoria/auditoria-cd-h01.json') : null;
  const catalogos = readdirSync(RAIZ + 'canone/catalogos-cd').filter((f) => f.endsWith('.json')).sort();
  const grupos = readdirSync(RAIZ + 'canone/grupos').filter((f) => f.endsWith('.json')).map((f) => ler('canone/grupos/' + f)).sort((a, b) => a.id.localeCompare(b.id));
  const matriz = existsSync(RAIZ + 'canone/crossover/compatibilidade-cd.json') ? ler('canone/crossover/compatibilidade-cd.json') : null;
  const novas = linhas.filter((l) => l.nova); const conta = (L, n) => L.filter((l) => (n === 'C' ? !l.c.C.semCatalogo && l.c.C.ok : l.c[n].ok)).length;
  const md = ['# Relatório final do programa CD (lista de 38 animes)', '',
    `Gerado por \`tools/canone/relatorio-final-cd.mjs\` a partir dos dados. Franquias novas do programa CD: ${ids.length}; pedidas: ${FONTE.franquias.length}; na base inteira: ${listarFranquias().length}.`, '',
    `Níveis nas franquias novas do CD: A ${conta(linhasNovas, 'A')}, B ${conta(linhasNovas, 'B')}, C ${conta(linhasNovas, 'C')} de ${linhasNovas.filter((l) => !l.c.C.semCatalogo).length} com catálogo, R (12 regras do mundo) ${conta(linhasNovas, 'R')}. `, '',
    `Franquias da lista que já estavam na base e foram revisadas: ${revisadas.length}; nível A (com o mínimo de 20 personagens) ${conta(revisadas, 'A')}, B ${conta(revisadas, 'B')}, R ${conta(revisadas, 'R')}; com três ou mais fontes ${revisadas.filter((l) => l.F.franquia.fontes.length >= 3).length}.`, '',
    `Totais nas franquias novas: ${soma('personagens')} personagens, ${soma('eventos')} eventos, ${soma('arcos')} arcos, ${soma('glossario')} termos de glossário, ${soma('regras')} respostas de regras do mundo, ${soma('entradas')} modos de entrada e ${fontes} fontes citadas. `, '',
    `Consistência temporal e de estado na base inteira (\`tools/canone/consistencia.mjs\`): ${cons.total} contradições em ${cons.franquias.length} franquias.`, '',
    `Grupos de franquias (\`canone/grupos/\`): ${grupos.map((g) => `${g.nome} (${g.membros.length} membros, ${(g.pontes || []).length} pontes)`).join('; ')}.`, '',
    `Catálogos do CD (\`canone/catalogos-cd/\`): ${catalogos.map((c) => c.replace(/\.json$/, '')).join(', ')}.`, '',
    matriz ? `Matriz de crossover (\`canone/crossover/compatibilidade-cd.json\`): ${matriz.franquias} franquias, ${matriz.pares} pares; converter ${matriz.contagem.converter}, enfraquecer ${matriz.contagem.enfraquecer}, proibir ${matriz.contagem.proibir}.` : 'Matriz de crossover: ainda não gerada.', '',
    aud ? `Auditoria por revisores separados (\`canone/auditoria/auditoria-cd-h01.json\`): ${aud.itens.length} afirmações de ${new Set(aud.itens.map((i) => i.franquia)).size} franquias; confirmadas de primeira ${aud.itens.filter((i) => i.veredito === 'confirmada').length}, parciais ${aud.itens.filter((i) => i.veredito === 'parcial').length}, não confirmadas ${aud.itens.filter((i) => i.veredito === 'nao-confirmada').length}, fonte inacessível ${aud.itens.filter((i) => i.veredito === 'fonte-inacessivel').length}; corrigidas depois ${aud.itens.filter((i) => i.correcao).length}.` : 'Auditoria por revisores separados: ainda sem registro.', '',
    aud?.terceiraFonte ? `Afirmações novas das terceiras fontes, conferidas à parte: ${aud.terceiraFonte.taxa.itens}; confirmadas de primeira ${aud.terceiraFonte.taxa.confirmadas} (${aud.terceiraFonte.taxa.taxaConfirmacao}%), corrigidas ${aud.terceiraFonte.taxa.corrigidas}. Todas as franquias novas têm três ou mais fontes: ${linhasNovas.every((l) => l.F.franquia.fontes.length >= 3) ? 'sim' : 'não'}.` : '', '',
    '| Franquia | Programa | A | B | C | R | Personagens | Eventos | Termos | Continuidades |', '|---|---|---|---|---|---|---|---|---|---|',
    ...linhas.map(({ F, c, nova }) => `| ${c.nome} | ${nova ? 'CD (nova)' : 'revisada'} | ${nivel(c.A)} | ${nivel(c.B)} | ${c.C.semCatalogo ? '—' : nivel(c.C)} | ${nivel(c.R)} | ${listaDe(F, 'personagens').length} | ${listaDe(F, 'eventos').length} | ${listaDe(F, 'glossario').length} | ${F.franquia.continuidades.length} |`),
    '', '## Lacunas', '', 'O que falta em cada nível, por franquia (o nível C só existe para franquias com catálogo).', '',
    ...linhas.flatMap(({ c }) => { const f = ['A', 'B', 'C', 'R'].flatMap((n) => (c[n].criterios || []).filter((x) => !x.ok).map((x) => `${n}: ${x.criterio} (${x.valor} de ${x.alvo === Infinity ? 'sem referência' : x.alvo})`)); return f.length ? [`- **${c.nome}**: ${f.join('; ')}`] : []; }),
    ...(linhas.every(({ c }) => ['A', 'B', 'C', 'R'].every((n) => (c[n].criterios || []).every((x) => x.ok))) ? ['nenhuma'] : []),
    '', '## Pedidas e ainda sem dados', '', ...(FONTE.franquias.filter((f) => !ids.includes(f.id)).map((f) => `- ${f.nome}`).concat(FONTE.franquias.every((f) => ids.includes(f.id)) ? ['nenhuma'] : [])), ''];
  return md.join('\n');
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) { writeFileSync(ARQUIVO_RELATORIO_CD, relatorioFinalCD()); console.log('RELATORIO_FINAL_CD.md gravado'); }
