// funções comuns das ferramentas do grafo de tarefas
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
export const RAIZ = new URL('../../', import.meta.url).pathname; export const D = RAIZ + 'docs/desenvolvimento/';
export const ler = (n) => JSON.parse(readFileSync(D + n, 'utf8'));
export const gravar = (n, o) => writeFileSync(D + n, JSON.stringify(o, null, 1));
export const FEITOS = new Set(['concluida']);
/* tarefa dispensada por decisão registrada do dono: não conta como concluída, mas não impede o requisito nem as dependentes (que deixam de depender dela na definição) */
export const DISPENSADAS = new Set(['dispensada']);
export const RESOLVIDAS = new Set(['concluida', 'dispensada']);
export const AVANCADOS = new Set(['implementada', 'integrada', 'em_validacao', 'validada', 'concluida']);
export function carregar() { const G = ler('GRAFO_TAREFAS.json'); const R = ler('REQUISITOS.json').requisitos; const porId = new Map(G.tarefas.map((t) => [t.id, t])); return { G, R, porId }; }
export function ciclos(porId) { const cor = new Map(); const achados = []; const dfs = (id, pilha) => { cor.set(id, 1); for (const d of porId.get(id)?.dependencias || []) { if (!porId.has(d)) continue; if (cor.get(d) === 1) achados.push([...pilha, id, d].slice(pilha.indexOf(d) >= 0 ? pilha.indexOf(d) : 0)); else if (!cor.get(d)) dfs(d, [...pilha, id]); } cor.set(id, 2); }; for (const id of porId.keys()) if (!cor.get(id)) dfs(id, []); return achados; }
export function prontas(porId) { return [...porId.values()].filter((t) => !FEITOS.has(t.estado) && t.estado !== 'bloqueada' && t.dependencias.every((d) => FEITOS.has(porId.get(d)?.estado))); }
export function evidenciaExiste(ev) { if (ev.tipo !== 'teste') return true; const [arq, nome] = ev.ref.split(' › '); const p = RAIZ + arq.trim(); return existsSync(p) && readFileSync(p, 'utf8').includes(nome.trim()); }
export function caminhoCritico(porId) { const memo = new Map(); const prof = (id) => { if (memo.has(id)) return memo.get(id); const t = porId.get(id); const r = FEITOS.has(t.estado) ? { n: 0, c: [] } : (t.dependencias.map((d) => (porId.has(d) ? prof(d) : { n: 0, c: [] })).sort((a, b) => b.n - a.n)[0] || { n: 0, c: [] }); const v = FEITOS.has(t.estado) ? r : { n: r.n + 1, c: [...r.c, id] }; memo.set(id, v); return v; }; return [...porId.keys()].map(prof).sort((a, b) => b.n - a.n)[0]; }
