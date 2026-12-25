#!/usr/bin/env node
/**
 * MN-J02 · vertical de 12 capítulos em lotes duráveis, num mundo livre (mares, relogios) ou piloto (jujutsu, ilhas).
 * Com --queda <lote>:<etapa>, o processo se mata (SIGKILL) nessa etapa — a próxima chamada retoma do último commit.
 *   node tools/mn/vertical.mjs --dir pasta --mundo mares [--capitulos 12] [--tamanho 4] [--palavras 500] [--queda 2:registros]
 */
const RAIZ = new URL('../../', import.meta.url).pathname; const M = await import(RAIZ + 'engine/src/index.js'); const F = await import(RAIZ + 'tools/mn/fixtures.mjs');
const a = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d; };
export const MUNDOS_J02 = { mares: () => ({ pacote: F.pacoteMaresDeVidro(M) }), relogios: () => ({ pacote: F.pacoteCidadeDosRelogios(M) }), jujutsu: () => ({ universo: 'jujutsu' }), ilhas: () => ({ universo: 'ilhas-de-sal' }) };
export const opcoesJ02 = (mundo, { capitulos = 12, palavras = 500 } = {}) => ({ ...MUNDOS_J02[mundo](), semente: 'j02-' + mundo, capitulos, palavras });
if (import.meta.url === `file://${process.argv[1]}`) {
  const dir = a('dir'); const mundo = a('mundo', 'mares'); const queda = a('queda', ''); const A = await M.armazenamentoSqlite(dir + '/obra.sqlite');
  const op = opcoesJ02(mundo, { capitulos: +a('capitulos', 12), palavras: +a('palavras', 500) });
  let r; do { r = await M.gerarLoteDuravel(op, { A, dir, obra: 'o', tamanho: +a('tamanho', 4), gerarObra: M.gerarObra, eventoDoNucleo: M.eventoDoNucleo, aoEtapa: (e, n) => { if (`${n}:${e}` === queda) process.kill(process.pid, 'SIGKILL'); } }); } while (!r.fim);
  console.log(JSON.stringify({ mundo, ate: r.ate, revisao: r.manifesto?.revisao })); await A.fechar();
}
