/** MN-B08 · processo limpo: restaura o backup numa pasta nova, continua a geração até o fim e imprime textos, estado, promessas e o fim. */
const RAIZ = new URL('../../', import.meta.url).pathname; const M = await import(RAIZ + 'engine/src/index.js'); const { gerarObra } = await import(RAIZ + 'engine/src/obra.js');
const { readFileSync } = await import('node:fs'); const [arqBackup, dir, capitulos] = process.argv.slice(2);
const A = await M.armazenamentoSqlite(dir + '/obra.sqlite'); const r = await M.restaurarBackup(JSON.parse(readFileSync(arqBackup, 'utf8')), A, dir);
const promessas = await M.situacaoDasObrigacoes(A.diario, 'o', 'principal', { cap: 99 }); const ck = await A.get('checkpoints', 'o@principal');
let x; do { x = await M.gerarLoteDuravel({ semente: 'mn-b08', capitulos: +capitulos, palavras: 600 }, { A, dir, obra: 'o', tamanho: 2, gerarObra, eventoDoNucleo: M.eventoDoNucleo }); } while (!x.fim);
const textos = []; for (const k of await A.listar('capitulos', { prefixo: 'o@principal' })) textos.push((await A.get('capitulos', k)).texto);
console.log(JSON.stringify({ restaurado: r, promessas: promessas.map((p) => [p.id, p.situacao]), rngNoBackup: ck?.rng ?? ck?.estado?.rng ?? null, hashes: textos.map((t) => M.hashTexto(t)), eventos: (await A.diario.eventos('o', 'principal')).length })); await A.fechar();
