/** MN-B05 · grava um lote sobre a revisão --base; espera o arquivo --largada existir para começar junto com o outro escritor. */
import { existsSync } from 'node:fs';
const M = await import(new URL('../../engine/src/index.js', import.meta.url).href);
const a = (n) => process.argv[process.argv.indexOf('--' + n) + 1]; const dir = a('dir'); const tag = a('tag');
while (!existsSync(a('largada'))) await new Promise((r) => setTimeout(r, 5));
const A = await M.armazenamentoSqlite(dir + '/o.sqlite');
try { const m = await M.gravarLoteDuravel(A, dir, { obra: 'o', capitulos: [{ numero: 3, titulo: 'T', texto: 'escrito por ' + tag }], eventos: [{ id: 'ev_' + tag, seq: 1000, instante: { cap: 3 } }], revisaoBase: +a('base') }); console.log(JSON.stringify({ ok: true, revisao: m.revisao })); }
catch (e) { console.log(JSON.stringify({ ok: false, codigo: e.codigo, msg: e.message })); }
await A.fechar();
