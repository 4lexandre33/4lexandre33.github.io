/** node atualizar-tarefa.mjs <id> <estado> ["arquivo › nome do teste"…] — recusa concluir sem evidência ou com dependência aberta. */
import { carregar, gravar, FEITOS, evidenciaExiste } from './lib-grafo.mjs';
const [, , id, estado, ...evs] = process.argv; const { G, porId } = carregar(); const t = porId.get(id);
if (!t) { console.error('tarefa inexistente ' + id); process.exit(1); } if (!G.estados.includes(estado)) { console.error('estado inválido'); process.exit(1); }
const novas = evs.map((ref) => ({ tipo: 'teste', ref, data: new Date().toISOString().slice(0, 10) })); for (const e of novas) if (!evidenciaExiste(e)) { console.error('evidência não encontrada: ' + e.ref); process.exit(1); }
const ev = [...(t.evidencias || []), ...novas.filter((n) => !(t.evidencias || []).some((x) => x.ref === n.ref))];
if (FEITOS.has(estado)) { if (!ev.length) { console.error('concluir exige evidência'); process.exit(1); } const ab = t.dependencias.filter((d) => !FEITOS.has(porId.get(d)?.estado)); if (ab.length) { console.error('dependências abertas: ' + ab.join(', ')); process.exit(1); } }
t.estado = estado; t.evidencias = ev; gravar('GRAFO_TAREFAS.json', G); console.log(`${id} → ${estado} (${ev.length} evidência(s))`);
