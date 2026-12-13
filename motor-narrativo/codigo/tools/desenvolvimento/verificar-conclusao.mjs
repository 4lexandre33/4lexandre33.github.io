/** Só declara conclusão integral se todo requisito obrigatório estiver satisfeito. Sai com código 1 caso contrário. */
import { carregar, FEITOS } from './lib-grafo.mjs';
const { R, porId } = carregar(); const pend = R.filter((r) => r.obrigatorio && !r.tarefas.every((t) => FEITOS.has(porId.get(t)?.estado)));
console.log(pend.length ? `NÃO CONCLUÍDO: ${pend.length} de ${R.length} requisitos obrigatórios pendentes` : 'concluído: todos os requisitos obrigatórios satisfeitos'); if (pend.length) process.exit(1);
