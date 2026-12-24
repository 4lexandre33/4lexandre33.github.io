/** Gera docs/desenvolvimento/GRAFO_MN.md: só o programa MN, por fase, com situação na v5.47, vínculos legados e ondas. */
import { writeFileSync } from 'node:fs';
import { carregar, D, prontas, caminhoCritico, FEITOS } from './lib-grafo.mjs';
import { FONTE } from './definicao-mn.mjs';
const { G, R, porId } = carregar();
const MN = G.tarefas.filter((t) => t.programa === 'MN'); const ids = new Set(MN.map((t) => t.id));
const RM = R.filter((r) => r.tarefas.some((x) => ids.has(x)));
const sat = RM.filter((r) => r.tarefas.every((x) => FEITOS.has(porId.get(x)?.estado))).length;
const pr = prontas(porId).filter((t) => ids.has(t.id)).map((t) => t.id); const cc = caminhoCritico(porId).c.filter((x) => ids.has(x));
const caixa = (t) => (FEITOS.has(t.estado) ? '[x]' : '[ ]');
const nOndas = Math.max(...MN.map((t) => t.onda));
let md = `# Grafo de tarefas · Programa MN (motor procedural local)

Gerado de \`GRAFO_TAREFAS.json\` por \`node tools/desenvolvimento/gerar-grafo-mn-markdown.mjs\`. Fonte: \`docs/desenvolvimento/fontes/\` (Prompt-Claude-Motor.md e Grafo-Claude-Motor.json), importada e conferida por \`definicao-mn.mjs\`.

| Indicador | Valor |
|---|---|
| Tarefas | ${MN.filter((t) => FEITOS.has(t.estado)).length} / ${MN.length} concluídas (${MN.filter((t) => t.origem === 'prompt').length} do prompt, ${MN.filter((t) => t.origem === 'reconciliacao').length} acrescentadas) |
| Requisitos | ${sat} / ${RM.length} satisfeitos |
| Prioridades | ${['P0', 'P1', 'P2'].map((p) => `${p}: ${MN.filter((t) => t.prioridade === p).length}`).join(' · ')} |
| Dependências | ${MN.reduce((a, t) => a + t.dependencias.length, 0)} |
| Ondas | ${nOndas} |
| Prontas agora | ${pr.join(', ') || '—'} |
| Caminho crítico (${cc.length}) | ${cc.join(' → ')} |

Uma tarefa só conclui com o aceite do prompt e a definição de concluído (teste positivo e negativo, exercício no gerador real, regressão nos dois modos e custo medido). Um vínculo com o grafo legado indica base a reaproveitar, nunca conclusão.

## Ondas

${Array.from({ length: nOndas }, (_, i) => `- Onda ${i + 1}: ${MN.filter((t) => t.onda === i + 1).map((t) => t.refPrompt).join(', ')}`).join('\n')}

## Requisitos

| Requisito | Título | Tarefas | Satisfeito |
|---|---|---|---|
${RM.map((r) => `| ${r.id} | ${r.titulo} | ${r.tarefas.map((x) => x.replace('MN-', '')).join(', ')} | ${r.tarefas.every((x) => FEITOS.has(porId.get(x)?.estado)) ? 'sim' : 'não'} |`).join('\n')}
`;
for (const [f, x] of Object.entries(FONTE.fases)) {
  const L = MN.filter((t) => t.fase === 'MN-' + f).sort((a, b) => a.refPrompt.localeCompare(b.refPrompt));
  md += `\n## ${f} · ${x.titulo} (${x.prioridade})\n\nÁreas: ${x.areas}. ${L.filter((t) => FEITOS.has(t.estado)).length} de ${L.length} concluídas.\n`;
  for (const t of L) {
    md += `\n### ${caixa(t)} ${t.id} · ${t.titulo}\n\n- **Estado:** ${t.estado} · **Prioridade:** ${t.prioridade} · **Onda:** ${t.onda}${t.origem === 'reconciliacao' ? ' · **acrescentada na reconciliação**' : ''}\n- **Depende de:** ${t.dependencias.map((d) => d.replace('MN-', '')).join(', ') || '—'}\n- **Aceite:** ${t.criteriosAceitacao[0]}\n- **Teste previsto:** \`${t.testesObrigatorios[0]}\`\n- **Base no legado:** ${t.legado.join(', ') || 'sem equivalente'}\n`;
    if (t.notas) md += `- **Situação na v5.47:** ${t.notas}\n`;
    if (t.evidencias?.length) md += `- **Evidências:** ${t.evidencias.map((e) => '`' + e.ref + '`').join('; ')}\n`;
  }
}
writeFileSync(D + 'GRAFO_MN.md', md);
const faltam = MN.filter((t) => !md.includes(`### ${caixa(t)} ${t.id} ·`)); if (faltam.length) { console.error('faltam ' + faltam.map((t) => t.id)); process.exit(1); }
console.log(`GRAFO_MN.md: ${MN.length} tarefas, ${RM.length} requisitos, ${md.split('\n').length} linhas`);
