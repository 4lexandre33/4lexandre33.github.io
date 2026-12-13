/** Valida o grafo: dependências inexistentes, ciclos, tarefas sem requisito, concluídas sem evidência ou com dependência aberta. */
import { carregar, ciclos, FEITOS, evidenciaExiste } from './lib-grafo.mjs';
const { G, R, porId } = carregar(); const erros = [], avisos = [];
for (const t of G.tarefas) { for (const d of t.dependencias) if (!porId.has(d)) erros.push(`${t.id}: dependência inexistente ${d}`); if (!t.requisitos?.length) avisos.push(`${t.id}: sem requisito`); if (!G.estados.includes(t.estado)) erros.push(`${t.id}: estado inválido ${t.estado}`);
  if (FEITOS.has(t.estado)) { if (!t.evidencias?.length) erros.push(`${t.id}: concluída sem evidência`); for (const d of t.dependencias) if (!FEITOS.has(porId.get(d)?.estado)) erros.push(`${t.id}: concluída com dependência aberta ${d}`); for (const e of t.evidencias || []) if (!evidenciaExiste(e)) erros.push(`${t.id}: evidência não encontrada ${e.ref}`); } }
for (const c of ciclos(porId)) erros.push('ciclo: ' + c.join(' → '));
for (const r of R) { if (!r.tarefas.length) erros.push(`${r.id}: requisito sem tarefa`); for (const t of r.tarefas) if (!porId.has(t)) erros.push(`${r.id}: tarefa inexistente ${t}`); }
console.log(JSON.stringify({ tarefas: G.tarefas.length, requisitos: R.length, erros: erros.length, avisos: avisos.length }));
for (const e of erros) console.log('ERRO ' + e); for (const a of avisos.slice(0, 20)) console.log('aviso ' + a);
if (erros.length) process.exit(1);
