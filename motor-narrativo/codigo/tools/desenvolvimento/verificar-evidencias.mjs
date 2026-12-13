/** Confere que cada evidência registrada aponta para um teste que existe. */
import { carregar, evidenciaExiste } from './lib-grafo.mjs';
const { G } = carregar(); let falta = 0; for (const t of G.tarefas) for (const e of t.evidencias || []) if (!evidenciaExiste(e)) { falta++; console.log(`${t.id}: ${e.ref}`); }
console.log(`evidências ausentes: ${falta}`); if (falta) process.exit(1);
