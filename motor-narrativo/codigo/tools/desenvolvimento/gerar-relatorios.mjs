/** Gera AUDITORIA_V4.md, MAPA_INTEGRACOES.md e MATRIZ_RASTREABILIDADE.md a partir do inventário, do grafo e dos requisitos. */
import { writeFileSync } from 'node:fs';
import { carregar, ler, D, FEITOS } from './lib-grafo.mjs';
const I = ler('INVENTARIO.json'); const { G, R, porId } = carregar();
let a = `# Auditoria da versão 4.0 (P00-A)\n\nGerada por \`tools/desenvolvimento/inventario.mjs\` e \`gerar-relatorios.mjs\`.\n\n## Totais conferidos no repositório\n\n| Indicador | Auditoria anterior | Agora |\n|---|---:|---:|\n| Módulos JavaScript | — | ${I.totais.modulos} |\n| Linhas dos módulos | 16.650 | ${I.totais.linhas.toLocaleString('pt-BR')} |\n| Tamanho de obra.js | 175 KB | ${I.totais.obraKB} KB |\n| Módulos no caminho da geração (alcançáveis de obra.js) | — | ${I.totais.naGeracao} |\n\nMódulos fora do caminho da geração (usados pela análise de texto do site, pela API ou sem uso): ${I.totais.foraDaGeracao.join(', ')}.\n\n## Módulos\n\n| Módulo | Linhas | KB | Exportações | Importado por | Na geração | Responsabilidade declarada |\n|---|---:|---:|---:|---:|---|---|\n`;
for (const [m, x] of Object.entries(I.modulos).sort((p, q) => q[1].linhas - p[1].linhas)) a += `| ${m} | ${x.linhas} | ${x.kb} | ${x.exportacoes} | ${x.importadoPor.length} | ${x.naGeracao ? 'sim' : 'não'} | ${x.responsabilidade.replace(/\|/g, '/')} |\n`;
a += `\n## Classificação dos sistemas (seção 2)\n\n| Macrotarefa | Sistema | Classificação na auditoria | Estado atual |\n|---|---|---|---|\n`;
for (const t of G.tarefas.filter((x) => x.tipo === 'macrotarefa')) a += `| ${t.id} | ${t.titulo} | ${t.classificacaoAuditoria} | ${t.estado} |\n`;
writeFileSync(D + 'AUDITORIA_V4.md', a);
let m = '# Mapa de integrações\n\nQuem importa quem (gerado do código).\n\n| Módulo | Importa | É importado por |\n|---|---|---|\n';
for (const [k, x] of Object.entries(I.modulos).sort()) m += `| ${k} | ${x.imports.join(', ') || '—'} | ${x.importadoPor.join(', ') || '—'} |\n`;
writeFileSync(D + 'MAPA_INTEGRACOES.md', m);
let r = '# Matriz de rastreabilidade\n\nRequisito → tarefas → estado → evidências. Gerada do grafo.\n\n| Requisito | Título | Tarefas | Estados | Satisfeito | Evidências |\n|---|---|---|---|---|---|\n';
for (const q of R) { const est = q.tarefas.map((t) => porId.get(t)?.estado); r += `| ${q.id} | ${q.titulo.replace(/\|/g, '/')} | ${q.tarefas.join(', ')} | ${est.join(', ')} | ${est.every((e) => FEITOS.has(e)) ? 'sim' : 'não'} | ${q.tarefas.flatMap((t) => (porId.get(t)?.evidencias || []).map((e) => e.ref)).slice(0, 3).join('; ') || '—'} |\n`; }
writeFileSync(D + 'MATRIZ_RASTREABILIDADE.md', r); console.log('ok');
