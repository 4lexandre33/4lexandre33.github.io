// Obra longa com análise de sentido (objetivos, conflito, promessas) + forma + releitura.
// Uso: node tools/obra-sentido.mjs [capitulos=120] [semente=gojo] [pasta]
import { writeFileSync, mkdirSync } from 'node:fs';
import * as M from '../engine/src/index.js';
const n = Number(process.argv[2] || 120), semente = process.argv[3] || 'gojo', pasta = process.argv[4] || null;
const t0 = Date.now();
const obra = M.escreverObra({ capitulos: n, semente });
const A = M.analisarObra(obra);
const R = obra.registro;
const pistas = obra.objetivos.mundo.pistas || 0;
let avisos = 0, palavrasLidas = 0;
for (const c of obra.capitulos.filter((_, i) => i % 5 === 0)) { avisos += M.analisar(c.texto, { personagens: obra.personagens, sugestoes: false }).continuidade.avisos.length; palavrasLidas += c.palavras; }
let falas = 0, falasFato = 0; for (const c of obra.capitulos) for (const f of c.frases) if (f.tipo === 'fala') { falas++; if (f.objetivo) falasFato++; }
const diag = {
  segundos: Math.round((Date.now() - t0) / 1000), palavras: obra.palavras, notaForma: A.resumo.notaMedia, notaMinima: A.resumo.notaMinima,
  pistasDistintasAchadas: pistas,
  decisaoLongoRepetida: obra.objetivos.lista.filter((g) => g.chave === 'imperio' || g.descricao.startsWith('construir um lugar')).length,
  antagonista: obra.objetivos.mundo.toji,
  falasComFato: `${falasFato} de ${falas} (${(100 * falasFato / Math.max(1, falas)).toFixed(1)}%)`,
  releituraAvisosPorMil: +(1000 * avisos / palavrasLidas).toFixed(3),
  sentido: { ...A.resumo.sentido, linhaDoTempo: undefined },
  afeto: A.resumo.afeto ? { ...A.resumo.afeto, Q5_obstaculos: { ...A.resumo.afeto.Q5_obstaculos } } : null,
  crencaFinalG: obra.afeto?.motivos?.Gojo?.crencaFinal, humorFinal: obra.afeto?.emocoes?.humorFinal,
};
console.log(JSON.stringify(diag, null, 1));
if (pasta) { mkdirSync(pasta, { recursive: true }); writeFileSync(`${pasta}/analise.json`, JSON.stringify({ diagnostico: diag, linhaDoTempo: A.resumo.sentido.linhaDoTempo, objetivos: obra.objetivos.lista, afeto: obra.afeto, capitulos: A.capitulos }, null, 1)); writeFileSync(`${pasta}/obra.md`, obra.capitulos.map((c) => c.texto.replace(/^(Capítulo[^\n]*)/, '## $1')).join('\n\n')); }
