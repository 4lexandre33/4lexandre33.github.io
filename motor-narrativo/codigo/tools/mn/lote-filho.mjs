/** MN-B04 · gera uma obra em lotes duráveis; com --queda <lote>:<etapa> o processo se mata (SIGKILL) nessa etapa. */
const RAIZ = new URL('../../', import.meta.url).pathname; const M = await import(RAIZ + 'engine/src/index.js'); const { gerarObra } = await import(RAIZ + 'engine/src/obra.js');
const a = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d; };
const dir = a('dir'); const A = await M.armazenamentoSqlite(dir + '/obra.sqlite'); const queda = a('queda', '');
const op = { semente: a('semente', 'b04'), capitulos: +a('capitulos', 6), palavras: +a('palavras', 600) };
let r; do { r = await M.gerarLoteDuravel(op, { A, dir, obra: 'o', tamanho: +a('tamanho', 2), gerarObra, eventoDoNucleo: M.eventoDoNucleo, aoEtapa: (e, n) => { if (`${n}:${e}` === queda) process.kill(process.pid, 'SIGKILL'); } }); } while (!r.fim);
console.log(JSON.stringify(r.manifesto)); await A.fechar();
