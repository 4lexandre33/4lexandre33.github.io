/** Gera GRAFO_TAREFAS.mmd (Mermaid: macrotarefas e correções) e GRAFO_TAREFAS.md (tabela navegável). */
import { writeFileSync } from 'node:fs';
import { carregar, D } from './lib-grafo.mjs';
const { G } = carregar(); const cls = { concluida: 'ok', implementada: 'imp', integrada: 'imp', em_validacao: 'imp', validada: 'imp', em_implementacao: 'and', pendente: 'pen', pronta: 'pen', bloqueada: 'blq', reaberta: 'blq', regressao_detectada: 'blq' };
const id = (x) => x.replace(/-/g, '_');
let m = 'flowchart TD\n  classDef ok fill:#cdeccd,stroke:#3a3;\n  classDef imp fill:#e6f0ff,stroke:#36c;\n  classDef and fill:#fff3cd,stroke:#c90;\n  classDef pen fill:#eee,stroke:#999;\n  classDef blq fill:#fdd,stroke:#c33;\n';
for (const t of G.tarefas) m += `  ${id(t.id)}["${t.id}<br/>${t.titulo.replace(/"/g, "'").slice(0, 48)}"]:::${cls[t.estado] || 'pen'}\n`;
for (const t of G.tarefas) for (const d of t.dependencias) m += `  ${id(d)} --> ${id(t.id)}\n`;
writeFileSync(D + 'GRAFO_TAREFAS.mmd', m);
const fases = [...new Set(G.tarefas.map((t) => t.fase))];
let md = `# Grafo de tarefas\n\nGerado de \`GRAFO_TAREFAS.json\` (${G.tarefas.length} tarefas). Diagrama completo em \`GRAFO_TAREFAS.mmd\`. Estados: ${G.estados.join(', ')}.\n`;
const porTipo = (tp) => G.tarefas.filter((t) => t.tipo === tp).length;
md += `\n${porTipo('macrotarefa')} macrotarefas, ${porTipo('subtarefa')} subtarefas e ${porTipo('correcao')} correções de defeito. Cada tarefa tem descrição, prioridade, requisitos, dependências, invariantes, critérios de aceitação, testes obrigatórios, riscos, migração, rollback e complexidade (seção 6); o detalhe das subtarefas abertas está no fim deste arquivo.\n`;
for (const f of fases) { md += `\n## ${f}\n\n| ID | Tarefa | Prior. | Compl. | Estado | Depende de | Evidências |\n|---|---|---|---|---|---|---|\n`; for (const t of G.tarefas.filter((x) => x.fase === f)) md += `| ${t.id} | ${t.titulo} | ${t.prioridade || '—'} | ${t.estimativaComplexidade ?? '—'} | ${t.estado} | ${t.dependencias.join(', ') || '—'} | ${(t.evidencias || []).map((e) => e.ref).join('; ') || '—'} |\n`; }
md += `\n# Detalhe das subtarefas abertas\n`;
for (const macro of G.tarefas.filter((t) => t.tipo === 'macrotarefa' && t.estado !== 'concluida')) {
  const subs = G.tarefas.filter((t) => t.pai === macro.id && t.tipo === 'subtarefa'); if (!subs.length) continue;
  md += `\n## ${macro.id} · ${macro.titulo}\n\n`;
  for (const t of subs) md += `- **${t.id}** ${t.titulo} _(${t.estado}, ${t.prioridade}, complexidade ${t.estimativaComplexidade})_\n  - aceita quando: ${t.criteriosAceitacao.join('; ')}\n  - teste: \`${t.testesObrigatorios[0]}\`${t.dependencias.length ? `\n  - depende de: ${t.dependencias.join(', ')}` : ''}\n`;
}
writeFileSync(D + 'GRAFO_TAREFAS.md', md); console.log('ok');
