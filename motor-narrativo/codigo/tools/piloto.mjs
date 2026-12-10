// Piloto da obra longa: gera N capítulos com o algoritmo (sem IA) e mede tudo.
// Uso: node tools/piloto.mjs [capitulos=10] [semente=gojo] [pasta-de-saida]
import { writeFileSync, mkdirSync } from 'node:fs';
import * as M from '../engine/src/index.js';

const n = Number(process.argv[2] || 10);
const semente = process.argv[3] || 'gojo';
const saida = process.argv[4] || null;

const t0 = Date.now();
const obra = M.escreverObra({ capitulos: n, semente });
const tGerar = Date.now() - t0;

const linhas = [];
let avisos = 0;
let repSoma = 0;
for (const c of obra.capitulos) {
  const m = M.medirCapitulo(c);
  const r = M.analisar(c.texto, { personagens: obra.personagens });
  const av = r.continuidade?.avisos || [];
  avisos += av.length;
  repSoma += m.repeticao4gramas;
  linhas.push({
    cap: c.numero,
    titulo: c.titulo.replace(/^Capítulo \d+ — /, ''),
    palavras: m.palavras,
    frases: m.frases,
    distintas: m.distintas,
    rep4: m.repeticao4gramas,
    avisos: av.length,
    elenco: (r.elenco || []).filter((e) => e.tipo === 'personagem').length,
  });
  for (const a of av) console.log(`  cap ${c.numero}: ${a.mensagem}`);
}
console.table(linhas);
console.log(`${obra.capitulos.length} capítulos · ${obra.palavras} palavras · gerados em ${tGerar} ms`);
console.log(`repetição média de 4-gramas: ${(repSoma / obra.capitulos.length).toFixed(1)}% · avisos de continuidade na releitura: ${avisos}`);
console.log(`mudanças registradas no mundo da obra: ${obra.registro.length}`);

if (saida) {
  mkdirSync(saida, { recursive: true });
  for (const c of obra.capitulos) writeFileSync(`${saida}/capitulo-${String(c.numero).padStart(3, '0')}.md`, c.texto.replace(/^(Capítulo[^\n]*)/, '# $1') + '\n');
  writeFileSync(`${saida}/registro.json`, JSON.stringify({ estado: obra.estado, registro: obra.registro }, null, 2));
  console.log(`capítulos salvos em ${saida}`);
}
