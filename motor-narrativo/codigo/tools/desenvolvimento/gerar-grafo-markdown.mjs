/**
 * Gera docs/desenvolvimento/GRAFO_TAREFAS.md: o grafo de tarefas INTEIRO em Markdown, sem resumir nada, para ser lido e
 * usado pelo Claude Code. Fonte: GRAFO_TAREFAS.json (tarefas), REQUISITOS.json (requisitos), ESTADO_IMPLEMENTACAO.json
 * (progresso), definicao-grafo.mjs (seções e invariantes), ESPECIFICACAO_MESTRA.md (títulos das fases), PROGRESSO.md e
 * DECISOES_ARQUITETURAIS.md (histórico de alterações do grafo).
 *
 * Cada tarefa aparece exatamente uma vez, com checkbox ([x] = concluída) e TODOS os campos do JSON. O gerador confere
 * isso no fim e falha se alguma tarefa, campo ou requisito ficar de fora.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { carregar, D } from './lib-grafo.mjs';
import { SECOES, INVARIANTES, INV_TAREFA, BUGS } from './definicao-grafo.mjs';

const { G } = carregar();
const REQ = JSON.parse(readFileSync(D + 'REQUISITOS.json', 'utf8')).requisitos;
const EST = JSON.parse(readFileSync(D + 'ESTADO_IMPLEMENTACAO.json', 'utf8'));
const ESPEC = readFileSync(D + 'ESPECIFICACAO_MESTRA.md', 'utf8');
const PROG = readFileSync(D + 'PROGRESSO.md', 'utf8');
const DEC = readFileSync(D + 'DECISOES_ARQUITETURAIS.md', 'utf8');
const pkg = JSON.parse(readFileSync(new URL('../../package.json', import.meta.url), 'utf8'));

const FEITO = new Set(['concluida', 'verificada']);
const por = new Map(G.tarefas.map((t) => [t.id, t]));
const caixa = (t) => (FEITO.has(t.estado) ? '[x]' : '[ ]');
const esc = (s) => String(s ?? '').replace(/\r?\n/g, ' ');
const arr = (x) => (x == null ? [] : Array.isArray(x) ? x : [x]); // alguns campos de lista vêm como texto (uma nota só)
const lista = (L) => (arr(L).length ? arr(L) : null);

// títulos das fases (da especificação mestra; a P18 é a extensão de 2026-12)
const TITULO_FASE = {};
for (const m of ESPEC.matchAll(/^# PARTE [^—]+— FASE (P\d\d): (.+)$/gm)) TITULO_FASE[m[1]] = m[2].trim();
for (const [f, x] of Object.entries((await import('./definicao-mn.mjs')).FONTE.fases)) TITULO_FASE['MN-' + f] = `PROGRAMA MN · ${x.titulo.toUpperCase()} (${x.prioridade})`;
TITULO_FASE.P18 ??= (ESPEC.match(/^# EXTENSÃO 2026-12 · (.+)$/m)?.[1] || 'AGÊNCIA MOTIVACIONAL UNIFICADA').trim();
// seções da especificação por macrotarefa (o inverso de SECOES)
const SECOES_DE = {}; for (const [sec, ids] of Object.entries(SECOES)) for (const id of ids) (SECOES_DE[id] ||= []).push(Number(sec));
const INV_DE = {}; INV_TAREFA.forEach((id, i) => { if (id) (INV_DE[id] ||= []).push(INVARIANTES[i]); });

const CAMPOS = ['id', 'titulo', 'estado', 'tipo', 'fase', 'pai', 'categoria', 'prioridade', 'classificacaoAuditoria', 'estimativaComplexidade', 'descricao', 'dependencias', 'subtarefas', 'requisitos', 'arquivosAfetados', 'invariantes', 'criteriosAceitacao', 'testesObrigatorios', 'riscos', 'migracao', 'rollback', 'evidencias', 'notas'];
const usados = new Set();
function blocoTarefa(t, nivel) {
  usados.add(t.id); const h = '#'.repeat(nivel);
  const linhas = [];
  linhas.push(`${h} ${caixa(t)} ${t.id} · ${esc(t.titulo)}`, '');
  linhas.push(`- ${caixa(t)} **Concluída** — estado: \`${t.estado}\``);
  linhas.push(`- **ID:** \`${t.id}\``);
  linhas.push(`- **Tipo:** ${t.tipo}`);
  linhas.push(`- **Fase:** ${t.fase}${TITULO_FASE[t.fase] ? ` — ${TITULO_FASE[t.fase]}` : ''}`);
  linhas.push(`- **Tarefa-mãe:** ${t.pai ? `\`${t.pai}\`` : '—'}`);
  linhas.push(`- **Categoria:** ${t.categoria ?? '—'}`);
  linhas.push(`- **Prioridade:** ${t.prioridade ?? '—'}`);
  linhas.push(`- **Classificação na auditoria:** ${t.classificacaoAuditoria ?? '—'}`);
  linhas.push(`- **Complexidade estimada:** ${t.estimativaComplexidade ?? '—'}`);
  if (SECOES_DE[t.id]) linhas.push(`- **Seções da especificação mestra:** ${SECOES_DE[t.id].sort((a, b) => a - b).join(', ')}`);
  linhas.push(`- **Descrição:** ${esc(t.descricao) || '—'}`);
  const dep = (L) => L.map((d) => `\`${d}\`${por.get(d) ? ` (${FEITO.has(por.get(d).estado) ? 'concluída' : por.get(d).estado})` : ''}`).join(', ');
  linhas.push(`- **Dependências:** ${lista(t.dependencias) ? dep(t.dependencias) : '—'}`);
  linhas.push(`- **Subtarefas:** ${lista(t.subtarefas) ? t.subtarefas.map((s) => `\`${s}\``).join(', ') : '—'}`);
  linhas.push(`- **Requisitos:** ${lista(t.requisitos) ? t.requisitos.map((r) => `\`${r}\``).join(', ') : '—'}`);
  linhas.push(`- **Arquivos afetados:** ${lista(t.arquivosAfetados) ? t.arquivosAfetados.map((a) => `\`${a}\``).join(', ') : '—'}`);
  linhas.push(`- **Invariantes:** ${lista(t.invariantes) ? '' : '—'}`); for (const i of arr(t.invariantes)) linhas.push(`  - ${esc(i)}`);
  linhas.push(`- **Critérios de aceitação:**`); if (!lista(t.criteriosAceitacao)) linhas[linhas.length - 1] += ' —';
  for (const c of arr(t.criteriosAceitacao)) linhas.push(`  - ${FEITO.has(t.estado) ? '[x]' : '[ ]'} ${esc(c)}`);
  linhas.push(`- **Testes obrigatórios:**`); if (!lista(t.testesObrigatorios)) linhas[linhas.length - 1] += ' —';
  const evid = new Set(arr(t.evidencias).map((e) => e.ref));
  for (const c of arr(t.testesObrigatorios)) linhas.push(`  - ${evid.has(c) ? '[x]' : '[ ]'} \`${esc(c)}\``);
  linhas.push(`- **Riscos:**`); if (!lista(t.riscos)) linhas[linhas.length - 1] += ' —'; for (const r of arr(t.riscos)) linhas.push(`  - ${esc(r)}`);
  linhas.push(`- **Migração:** ${t.migracao == null ? '—' : esc(typeof t.migracao === 'string' ? t.migracao : JSON.stringify(t.migracao))}`);
  linhas.push(`- **Rollback:** ${t.rollback == null ? '—' : esc(typeof t.rollback === 'string' ? t.rollback : JSON.stringify(t.rollback))}`);
  linhas.push(`- **Evidências:**`); if (!lista(t.evidencias)) linhas[linhas.length - 1] += ' —';
  for (const e of arr(t.evidencias)) linhas.push(`  - [x] ${e.tipo ?? 'teste'}: \`${esc(e.ref)}\`${e.data ? ` (${e.data})` : ''}`);
  linhas.push(`- **Notas (correções, alterações, reaberturas, auditoria):**`); if (!lista(t.notas)) linhas[linhas.length - 1] += ' —';
  for (const n of arr(t.notas)) linhas.push(`  - ${esc(n)}`);
  // campos do JSON que este gerador ainda não conhece também entram (nada fica de fora)
  for (const k of Object.keys(t)) if (!CAMPOS.includes(k)) linhas.push(`- **${k}:** ${esc(typeof t[k] === 'string' ? t[k] : JSON.stringify(t[k]))}`);
  linhas.push('');
  return linhas.join('\n');
}

const fases = [...new Set(G.tarefas.map((t) => t.fase))].sort();
const cont = (L) => ({ total: L.length, feitas: L.filter((t) => FEITO.has(t.estado)).length });
let md = '';
md += `# Grafo de tarefas — Motor narrativo (especificação mestra v6)\n\n`;
md += `Arquivo gerado de \`docs/desenvolvimento/GRAFO_TAREFAS.json\` por \`node tools/desenvolvimento/gerar-grafo-markdown.mjs\`. Não edite à mão: mude o grafo com as ferramentas abaixo e gere de novo.\n\n`;
md += `- **Versão do motor:** ${pkg.version}\n- **Versão do grafo:** ${G.versao}\n- **Grafo gerado em:** ${G.gerado}\n- **Tarefas:** ${G.tarefas.length} (${G.tarefas.filter((t) => t.tipo === 'macrotarefa').length} macrotarefas, ${G.tarefas.filter((t) => t.tipo === 'subtarefa').length} subtarefas, ${G.tarefas.filter((t) => t.tipo === 'correcao').length} correções de defeito)\n`;
md += `- **Concluídas:** ${EST.concluidas} de ${EST.tarefas}\n- **Requisitos:** ${EST.requisitos}, satisfeitos ${EST.requisitosSatisfeitos} (${String(EST.progressoPorRequisitos).replace('.', ',')}%)\n`;
md += `- **Por estado:** ${Object.entries(EST.porEstado).map(([k, v]) => `${k} ${v}`).join(' · ')}\n\n`;
md += `## Como usar (Claude Code)\n\n`;
md += `1. Antes de trabalhar: leia \`docs/desenvolvimento/PROGRESSO.md\`, rode \`node tools/desenvolvimento/listar-tarefas-prontas.mjs\` e \`node tools/desenvolvimento/validar-grafo.mjs\`.\n`;
md += `2. Pegue a próxima tarefa pronta pela prioridade (P0 antes de P1…). Uma tarefa está pronta quando todas as dependências estão concluídas.\n`;
md += `3. Implemente; se o texto gerado mudar, faça A/B antes × depois com as mesmas sementes e o mesmo avaliador (critério: melhorar sem piorar).\n`;
md += `4. Rode os testes (\`npx vitest run\`). Conclua com evidência: \`node tools/desenvolvimento/atualizar-tarefa.mjs <id> concluida "<arquivo de teste> › <nome do teste>"\` (a ferramenta recusa concluir sem evidência).\n`;
md += `5. Regenere: \`construir-grafo.mjs\`, \`validar-grafo.mjs\`, \`gerar-relatorios.mjs\`, \`gerar-grafo-visual.mjs\` (gera também este arquivo), \`gerar-pagina-grafo.mjs\`, \`calcular-progresso.mjs\`.\n`;
md += `6. Subtarefas novas entram em \`tools/desenvolvimento/decomposicao.mjs\`; macrotarefas e correções em \`tools/desenvolvimento/definicao-grafo.mjs\`. Defeito aberto fica como \`it.fails\` em \`tests/adversariais/\`.\n\n`;
md += `**Legenda:** \`[x]\` concluída (com evidência de teste) · \`[ ]\` ainda não. Estados possíveis: ${G.estados.map((e) => `\`${e}\``).join(', ')}. Nos critérios, \`[x]\` acompanha a tarefa concluída; nos testes obrigatórios, \`[x]\` indica que o teste está registrado como evidência.\n\n`;

md += `## Sumário por fase\n\n| | Fase | Título | Tarefas | Concluídas |\n|---|---|---|---|---|\n`;
for (const f of fases) { const L = G.tarefas.filter((t) => t.fase === f); const c = cont(L); md += `| ${c.feitas === c.total ? '[x]' : '[ ]'} | [${f}](#fase-${f.toLowerCase()}) | ${TITULO_FASE[f] || '—'} | ${c.total} | ${c.feitas} |\n`; }
md += `\n## Próximas tarefas prontas\n\n`;
const prontas = G.tarefas.filter((t) => !FEITO.has(t.estado) && t.tipo !== 'macrotarefa' && t.dependencias.every((d) => FEITO.has(por.get(d)?.estado))).sort((a, b) => String(a.prioridade).localeCompare(String(b.prioridade)) || a.id.localeCompare(b.id));
for (const t of prontas) md += `- [ ] \`${t.id}\` (${t.prioridade}) ${esc(t.titulo)}\n`;
if (!prontas.length) md += '—\n';

md += `\n# Fases, macrotarefas e subtarefas\n`;
for (const f of fases) {
  const L = G.tarefas.filter((t) => t.fase === f); const c = cont(L);
  md += `\n## Fase ${f}\n\n**${TITULO_FASE[f] || f}** — ${c.feitas} de ${c.total} tarefas concluídas.\n\n`;
  const macros = L.filter((t) => t.tipo === 'macrotarefa');
  for (const m of macros) {
    md += blocoTarefa(m, 3) + '\n';
    const subs = L.filter((t) => t.pai === m.id).sort((a, b) => (m.subtarefas || []).indexOf(a.id) - (m.subtarefas || []).indexOf(b.id) || a.id.localeCompare(b.id));
    for (const s of subs) md += blocoTarefa(s, 4) + '\n';
  }
  const resto = L.filter((t) => !usados.has(t.id));
  if (resto.length) { md += `### Correções de defeito e demais tarefas da fase ${f}\n\n`; for (const t of resto) md += blocoTarefa(t, 4) + '\n'; }
}

// requisitos
md += `\n# Requisitos (${REQ.length})\n\nUm requisito está satisfeito quando todas as tarefas que o cobrem estão concluídas.\n\n`;
for (const r of REQ) {
  const ts = (r.tarefas || []).map((id) => por.get(id)).filter(Boolean); const ok = ts.length > 0 && ts.every((t) => FEITO.has(t.estado));
  md += `- ${ok ? '[x]' : '[ ]'} **${r.id}** (${r.origem}) ${esc(r.titulo)}${r.obrigatorio ? ' — obrigatório' : ''}\n  - tarefas: ${(r.tarefas || []).map((id) => `\`${id}\` ${FEITO.has(por.get(id)?.estado) ? '✓' : `(${por.get(id)?.estado ?? 'inexistente'})`}`).join(', ') || '—'}\n`;
  for (const k of Object.keys(r)) if (!['id', 'origem', 'titulo', 'tarefas', 'obrigatorio'].includes(k)) md += `  - ${k}: ${esc(typeof r[k] === 'string' ? r[k] : JSON.stringify(r[k]))}\n`;
}

// invariantes e defeitos
md += `\n# Invariantes do sistema\n\n`;
INVARIANTES.forEach((inv, i) => { md += `${i + 1}. ${esc(inv)}${INV_TAREFA[i] ? ` — garantida por \`${INV_TAREFA[i]}\`` : ''}\n`; });
md += `\n# Defeitos catalogados (correções)\n\n| | Defeito | Descrição | Macrotarefa | Tarefa de correção | Estado |\n|---|---|---|---|---|---|\n`;
for (const b of BUGS) { const t = por.get('P01-' + b[0]) || G.tarefas.find((x) => x.id.endsWith(b[0])); md += `| ${t && FEITO.has(t.estado) ? '[x]' : '[ ]'} | ${b[0]} | ${esc(b[1])} | ${b[2] ?? '—'} | ${t ? `\`${t.id}\`` : '—'} | ${t?.estado ?? '—'} |\n`; }

// histórico de alterações do grafo
md += `\n# Histórico de alterações do grafo\n\n`;
md += `## Adições, correções, alterações e remoções\n\n`;
md += `- **Remoções:** nenhuma tarefa foi removida do grafo; tarefas que se mostraram incompletas foram reabertas (ver notas abaixo).\n`;
md += `- **Adições:** a fase P18 (agência motivacional unificada, seções 144–154) e as correções BUG-034 a BUG-037 foram acrescentadas depois da construção inicial; ver a reavaliação abaixo e o catálogo de defeitos.\n`;
md += `- **Correções e alterações:** registradas nas notas de cada tarefa (lista completa a seguir) e nas evidências com data.\n\n`;
md += `## Notas de todas as tarefas (ordem do grafo)\n\n`;
for (const t of G.tarefas) if (arr(t.notas).length) { md += `- ${caixa(t)} \`${t.id}\` ${esc(t.titulo)}\n`; for (const n of arr(t.notas)) md += `  - ${esc(n)}\n`; }
md += `\n## Conclusões com evidência, por data\n\n`;
const ev = []; for (const t of G.tarefas) for (const e of arr(t.evidencias)) ev.push({ data: e.data || '—', id: t.id, ref: e.ref, tipo: e.tipo });
ev.sort((a, b) => String(a.data).localeCompare(String(b.data)) || a.id.localeCompare(b.id));
let dataAtual = null; for (const e of ev) { if (e.data !== dataAtual) { dataAtual = e.data; md += `\n### ${dataAtual}\n\n`; } md += `- [x] \`${e.id}\` — ${e.tipo ?? 'teste'}: \`${esc(e.ref)}\`\n`; }
// reavaliações (texto integral do PROGRESSO.md)
const reav = [...PROG.matchAll(/^## Reavaliação[^\n]*\n[\s\S]*?(?=^## )/gm)].map((m) => m[0].trim());
if (reav.length) { md += `\n## Reavaliações do grafo (texto integral de PROGRESSO.md)\n\n`; for (const r of reav) md += r.replace(/^## /, '### ') + '\n\n'; }
// decisões sobre o grafo (texto integral)
const decs = DEC.split('\n').filter((l) => /^\d+\. /.test(l) && /grafo|P18|reavalia|tarefa/i.test(l));
if (decs.length) { md += `## Decisões arquiteturais que mexeram no grafo (texto integral)\n\n`; for (const d of decs) md += d + '\n'; md += '\n'; }

// conferência: nada fica de fora
const faltam = G.tarefas.filter((t) => !usados.has(t.id)).map((t) => t.id);
if (faltam.length) throw new Error('tarefas fora do Markdown: ' + faltam.join(', '));
for (const t of G.tarefas) if (!md.includes(`${t.id} · `)) throw new Error('sem cabeçalho: ' + t.id);
for (const r of REQ) if (!md.includes(`**${r.id}**`)) throw new Error('requisito fora: ' + r.id);
writeFileSync(D + 'GRAFO_TAREFAS.md', md);
console.log(`GRAFO_TAREFAS.md: ${G.tarefas.length} tarefas, ${REQ.length} requisitos, ${md.split('\n').length} linhas, ${(md.length / 1024).toFixed(0)} KB`);
