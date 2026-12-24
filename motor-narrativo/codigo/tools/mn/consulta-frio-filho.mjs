/** MN-B07 · reabre o frio em outro processo e responde às consultas pelo índice */
import { readFileSync } from 'node:fs';
const M = await import(new URL('../../engine/src/index.js', import.meta.url).href);
const [arq, estado, consultas] = process.argv.slice(2); const F = M.criarFrio(await M.baseFrioArquivo(arq)); const I = M.restaurarFrio(F, JSON.parse(readFileSync(estado, 'utf8')));
console.log(JSON.stringify(JSON.parse(readFileSync(consultas, 'utf8')).map((q) => (q.origem ? I.origemDe(q.origem, q.op)?.id ?? null : I.buscar(q).map((e) => e.id)))));
