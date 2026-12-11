// Teste grande: N capítulos (padrão 120) de 5.000+ palavras, com análise completa (forma + narratologia + releitura).
// Uso: node tools/obra-grande.mjs [capitulos=120] [semente=gojo] [pasta]
import { writeFileSync, mkdirSync } from 'node:fs';
import * as M from '../engine/src/index.js';
const n = Number(process.argv[2] || 120), semente = process.argv[3] || 'gojo', pasta = process.argv[4] || null;
const t0 = Date.now();
const obra = M.escreverObra({ capitulos: n, semente });
const tGerar = Date.now() - t0;
const A = M.analisarObra(obra);
// releitura (continuidade) em amostra: 1 a cada 5 capítulos
let avisos = 0, lidas = 0, palavrasLidas = 0; const tipos = {};
for (const c of obra.capitulos.filter((_, i) => i % 5 === 0)) { const r = M.analisar(c.texto, { personagens: obra.personagens, sugestoes: false }); lidas++; palavrasLidas += c.palavras; for (const a of r.continuidade.avisos) { avisos++; tipos[a.tipo] = (tipos[a.tipo] || 0) + 1; } }
A.resumo.releitura = { capitulosLidos: lidas, avisos, porMilPalavras: +(1000 * avisos / palavrasLidas).toFixed(3), tipos };
A.resumo.segundosGerar = +(tGerar / 1000).toFixed(1);
A.resumo.minPalavras = Math.min(...obra.capitulos.map((c) => c.palavras));
console.log(JSON.stringify(A.resumo, null, 1));
if (pasta) {
  mkdirSync(pasta, { recursive: true });
  writeFileSync(`${pasta}/analise.json`, JSON.stringify(A, null, 1));
  writeFileSync(`${pasta}/obra.md`, obra.capitulos.map((c) => c.texto.replace(/^(Capítulo[^\n]*)/, '## $1')).join('\n\n'));
}
