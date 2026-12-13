/** P00-B · gera REQUISITOS.json, GRAFO_TAREFAS.json e MATRIZ_RASTREABILIDADE.json, preservando estados e evidências. */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { MACRO, BUGS, SECOES, INVARIANTES, INV_TAREFA } from './definicao-grafo.mjs';
const D = new URL('../../docs/desenvolvimento/', import.meta.url).pathname;
const espec = readFileSync(D + 'ESPECIFICACAO_MESTRA.md', 'utf8');
const titulos = Object.fromEntries([...espec.matchAll(/^## (\d+)\. (.+)$/gm)].map((m) => [+m[1], m[2].trim()]));
const anterior = existsSync(D + 'GRAFO_TAREFAS.json') ? JSON.parse(readFileSync(D + 'GRAFO_TAREFAS.json', 'utf8')) : { tarefas: [] };
const ant = new Map(anterior.tarefas.map((t) => [t.id, t]));
const req = [];
for (const [s, ts] of Object.entries(SECOES)) req.push({ id: `REQ-SEC-${String(s).padStart(3, '0')}`, origem: `seção ${s}`, titulo: titulos[s] || `seção ${s}`, tarefas: ts, obrigatorio: true });
for (const [id, d, t] of BUGS) req.push({ id: 'REQ-' + id, origem: 'seção 14', titulo: d, tarefas: ['P01-' + id], obrigatorio: true });
INVARIANTES.forEach((x, i) => req.push({ id: `REQ-INV-${String(i + 1).padStart(2, '0')}`, origem: 'seção 127', titulo: x, tarefas: [INV_TAREFA[i], 'P16-A'], obrigatorio: true }));
const tarefas = [];
const base = (id, extra) => { const a = ant.get(id); return { estado: 'pendente', evidencias: [], ...extra, ...(a ? { estado: a.estado, evidencias: a.evidencias, notas: a.notas } : {}) }; };
for (const [id, titulo, deps, categoria, classificacao, arquivos] of MACRO) tarefas.push(base(id, { id, fase: id.split('-')[0], titulo, categoria, tipo: 'macrotarefa', classificacaoAuditoria: classificacao, dependencias: deps, arquivosAfetados: arquivos, requisitos: req.filter((r) => r.tarefas.includes(id)).map((r) => r.id), subtarefas: BUGS.filter((b) => b[2] === id).map((b) => 'P01-' + b[0]) }));
for (const [id, d, dono] of BUGS) tarefas.push(base('P01-' + id, { id: 'P01-' + id, fase: 'P01', titulo: `Corrigir ${id}: ${d}`, categoria: 'defeito', tipo: 'correcao', dependencias: ['P00-D'], pai: dono, requisitos: ['REQ-' + id], testesObrigatorios: [`tests/adversariais/defeitos-v4.test.js › ${id}`], arquivosAfetados: [] }));
// o pai só conclui depois das correções que lhe pertencem (dependência real)
for (const t of tarefas) if (t.tipo === 'macrotarefa') for (const s of t.subtarefas) if (!t.dependencias.includes(s)) t.dependencias = [...t.dependencias, s];
// requisito → tarefa da correção também é coberto
const G = { versao: 1, gerado: new Date().toISOString(), estados: ['pendente', 'pronta', 'em_implementacao', 'implementada', 'integrada', 'em_validacao', 'validada', 'concluida', 'bloqueada', 'falhou', 'requer_correcao', 'requer_migracao', 'requer_integracao', 'regressao_detectada', 'reaberta'], tarefas };
writeFileSync(D + 'REQUISITOS.json', JSON.stringify({ versao: 1, requisitos: req }, null, 1));
writeFileSync(D + 'GRAFO_TAREFAS.json', JSON.stringify(G, null, 1));
const matriz = req.map((r) => ({ requisito: r.id, titulo: r.titulo, tarefas: r.tarefas, estados: r.tarefas.map((t) => tarefas.find((x) => x.id === t)?.estado || 'inexistente'), evidencias: r.tarefas.flatMap((t) => tarefas.find((x) => x.id === t)?.evidencias || []) }));
writeFileSync(D + 'MATRIZ_RASTREABILIDADE.json', JSON.stringify(matriz, null, 1));
console.log(`requisitos ${req.length} · tarefas ${tarefas.length}`);
