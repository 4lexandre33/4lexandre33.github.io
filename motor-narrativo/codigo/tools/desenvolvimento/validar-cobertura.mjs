/** Cobertura documental (toda seção e todo requisito têm tarefa) e cobertura efetiva (requisitos com todas as tarefas concluídas). */
import { readFileSync } from 'node:fs';
import { carregar, D, FEITOS } from './lib-grafo.mjs';
const { R, porId } = carregar(); const espec = readFileSync(D + 'ESPECIFICACAO_MESTRA.md', 'utf8');
const secoes = [...espec.matchAll(/^## (\d+)\./gm)].map((m) => +m[1]).filter((n) => n >= 4);
const cobertas = new Set(R.filter((r) => r.id.startsWith('REQ-SEC-')).map((r) => +r.id.slice(8)));
const faltam = secoes.filter((s) => !cobertas.has(s));
const satisfeitos = R.filter((r) => r.tarefas.every((t) => FEITOS.has(porId.get(t)?.estado)));
const parciais = R.filter((r) => !satisfeitos.includes(r) && r.tarefas.some((t) => FEITOS.has(porId.get(t)?.estado)));
console.log(JSON.stringify({ secoes: secoes.length, secoesSemRequisito: faltam, coberturaDocumental: +(100 * (secoes.length - faltam.length) / secoes.length).toFixed(1), requisitos: R.length, satisfeitos: satisfeitos.length, parciais: parciais.length, coberturaEfetiva: +(100 * satisfeitos.length / R.length).toFixed(1) }));
if (faltam.length) process.exit(1);
