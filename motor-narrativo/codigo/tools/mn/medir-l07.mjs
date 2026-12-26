#!/usr/bin/env node
/**
 * MN-L07 · custo por capítulo à medida que o histórico cresce. Gera a mesma obra (piloto, palavras 300, capítulos só em
 * disco/efêmeros) N vezes, cada vez num processo novo, e mede a mediana de ms por capítulo nas janelas 1–100 e
 * 1.000–2.000. A razão de cada execução é tardia ÷ inicial; o resultado é a mediana das razões, porque a janela inicial
 * (poucos segundos) varia bastante entre execuções do mesmo código.
 *   node tools/mn/medir-l07.mjs [--execucoes 3] [--capitulos 2000]
 */
const RAIZ = new URL('../../', import.meta.url).pathname;
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d; };
const med = (a) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };
if (process.argv[2] === 'filho') {
  const M = await import(RAIZ + 'engine/src/index.js'); const N = Number(arg('capitulos', 2000)); const ms = []; let t = performance.now();
  for (const c of M.gerarObra({ universo: 'jujutsu', semente: 'l07', capitulos: N, palavras: 300, efemero: true, limites: { capitulosEmMemoria: 2 } })) { const a = performance.now(); ms.push(a - t); t = a; }
  console.log(JSON.stringify({ inicial: med(ms.slice(0, 100)), tardia: med(ms.slice(999, 2000)), heapMB: Math.round(process.memoryUsage().heapUsed / 1048576) }));
} else {
  const { execFileSync } = await import('node:child_process'); const n = Number(arg('execucoes', 3)); const caps = arg('capitulos', '2000'); const ex = [];
  for (let i = 0; i < n; i++) { const r = JSON.parse(execFileSync(process.execPath, ['--no-warnings', new URL(import.meta.url).pathname, 'filho', '--capitulos', caps], { encoding: 'utf8', maxBuffer: 1 << 24 })); r.razao = +(r.tardia / r.inicial).toFixed(3); ex.push(r); console.error(JSON.stringify(r)); }
  console.log(JSON.stringify({ execucoes: ex, razaoMediana: med(ex.map((e) => e.razao)), limite: 1.2, cumpre: med(ex.map((e) => e.razao)) <= 1.2 }));
}
