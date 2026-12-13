/** Tarefas prontas (todas as dependências concluídas), por prioridade de fase, e o caminho crítico. */
import { carregar, prontas, caminhoCritico } from './lib-grafo.mjs';
const { porId } = carregar(); const p = prontas(porId).sort((a, b) => a.id.localeCompare(b.id));
console.log(`prontas: ${p.length}`); for (const t of p) console.log(`  ${t.id} [${t.estado}] ${t.titulo}`);
const cc = caminhoCritico(porId); console.log(`caminho crítico (${cc.n}): ${cc.c.join(' → ')}`);
