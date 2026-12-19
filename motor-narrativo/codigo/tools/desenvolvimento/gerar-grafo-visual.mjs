/** Gera GRAFO_TAREFAS.mmd (Mermaid: macrotarefas e correções) e, por gerar-grafo-markdown.mjs, GRAFO_TAREFAS.md (o grafo completo). */
import { writeFileSync } from 'node:fs';
import { carregar, D } from './lib-grafo.mjs';
const { G } = carregar(); const cls = { concluida: 'ok', implementada: 'imp', integrada: 'imp', em_validacao: 'imp', validada: 'imp', em_implementacao: 'and', pendente: 'pen', pronta: 'pen', bloqueada: 'blq', reaberta: 'blq', regressao_detectada: 'blq' };
const id = (x) => x.replace(/-/g, '_');
let m = 'flowchart TD\n  classDef ok fill:#cdeccd,stroke:#3a3;\n  classDef imp fill:#e6f0ff,stroke:#36c;\n  classDef and fill:#fff3cd,stroke:#c90;\n  classDef pen fill:#eee,stroke:#999;\n  classDef blq fill:#fdd,stroke:#c33;\n';
for (const t of G.tarefas) m += `  ${id(t.id)}["${t.id}<br/>${t.titulo.replace(/"/g, "'").slice(0, 48)}"]:::${cls[t.estado] || 'pen'}\n`;
for (const t of G.tarefas) for (const d of t.dependencias) m += `  ${id(d)} --> ${id(t.id)}\n`;
writeFileSync(D + 'GRAFO_TAREFAS.mmd', m);
// GRAFO_TAREFAS.md: o grafo completo (todas as tarefas e campos), pelo gerador dedicado
await import('./gerar-grafo-markdown.mjs');
console.log('ok');
