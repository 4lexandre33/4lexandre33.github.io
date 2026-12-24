/** Progresso por requisitos efetivamente satisfeitos (não por tarefas marcadas) e por fase; grava ESTADO_IMPLEMENTACAO.json. */
import { carregar, gravar, FEITOS, AVANCADOS } from './lib-grafo.mjs';
const { G, R, porId } = carregar(); const porFase = {};
for (const t of G.tarefas) { const f = (porFase[t.fase] ||= { total: 0, concluidas: 0, avancadas: 0 }); f.total++; if (FEITOS.has(t.estado)) f.concluidas++; if (AVANCADOS.has(t.estado)) f.avancadas++; }
const sat = R.filter((r) => r.tarefas.every((t) => FEITOS.has(porId.get(t)?.estado))).length;
const est = { gerado: new Date().toISOString(), requisitos: R.length, requisitosSatisfeitos: sat, progressoPorRequisitos: +(100 * sat / R.length).toFixed(1), tarefas: G.tarefas.length, concluidas: G.tarefas.filter((t) => FEITOS.has(t.estado)).length, porEstado: G.tarefas.reduce((m, t) => ((m[t.estado] = (m[t.estado] || 0) + 1), m), {}), porFase };
// por programa: V6 = especificação mestra v6 (legado), MN = motor procedural local (2026-12-24)
est.porPrograma = {}; for (const prog of [...new Set(G.tarefas.map((t) => t.programa || 'V6'))]) { const ts = G.tarefas.filter((t) => (t.programa || 'V6') === prog); const ids = new Set(ts.map((t) => t.id)); const rs = R.filter((r) => r.tarefas.some((x) => ids.has(x))); const sr = rs.filter((r) => r.tarefas.every((x) => FEITOS.has(porId.get(x)?.estado))).length; est.porPrograma[prog] = { tarefas: ts.length, concluidas: ts.filter((t) => FEITOS.has(t.estado)).length, requisitos: rs.length, requisitosSatisfeitos: sr }; }
gravar('ESTADO_IMPLEMENTACAO.json', est); console.log(JSON.stringify(est));
