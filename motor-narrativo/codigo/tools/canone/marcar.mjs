// Marca uma tarefa CA de franquia (D ou E) como concluída com a evidência do teste gerado. Uso: node tools/canone/marcar.mjs D02 [E02 ...]
import { readFileSync } from 'node:fs'; import { execFileSync } from 'node:child_process';
const R = new URL('../../', import.meta.url).pathname; const F = JSON.parse(readFileSync(R + 'docs/desenvolvimento/fontes/Grafo-Canone-Animes.json', 'utf8'));
for (const id of process.argv.slice(2)) { const t = F.tarefas.find((x) => x.id === id); const arq = id.startsWith('D') ? 'franquias-nucleo' : 'franquias-aprofundamento';
  console.log(execFileSync(process.execPath, [R + 'tools/desenvolvimento/atualizar-tarefa.mjs', 'CA-' + id, 'concluida', `tests/ca/${arq}.test.js › CA-${id} ${t.aceite}`], { encoding: 'utf8', cwd: R + 'tools/desenvolvimento' }).trim()); }
