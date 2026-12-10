// v1.5 · Continuidade: o escritor longo registra o que muda (dono do objeto, vida, relações) e o leitor reconstrói o
// mundo do texto (entidades + componentes). Mede: avisos falsos nas histórias do escritor e nos textos reais, e se o
// leitor chega ao mesmo dono final de cada objeto que o escritor registrou.
// Uso: node tools/continuidade.mjs [--lexico] [--n 12]
import { readFileSync, readdirSync } from 'node:fs';
import { analisar, escreverLonga, carregarLexico, carregarAfixos, carregarRelacoes } from '../engine/src/index.js';
if (process.argv.includes('--lexico')) {
  const L = new URL('../lexico/', import.meta.url);
  carregarLexico(readFileSync(new URL('lexico.txt', L), 'utf8')); carregarAfixos(readFileSync(new URL('afixos.txt', L), 'utf8')); carregarRelacoes(readFileSync(new URL('relacoes.txt', L), 'utf8'));
}
const nArg = process.argv.indexOf('--n');
const N = nArg > 0 ? Number(process.argv[nArg + 1]) : 8;
const lerOp = (t) => { const r = analisar(t, { sugestoes: false, estrutura: false, continuidade: false }); const p = r.camadas.porFrase.find((x) => r.frases[x.indice].tipo !== 'quebra'); const id = p && p.c1.principal; return id == null ? null : r.camadas.c1.operacoes[id].n; };
const norm = (s) => String(s || '').toLowerCase().replace(/^(o|a|os|as) /, '');
let avisos = 0, mud = 0, ok = 0, tot = 0, lemb = 0, ents = 0;
for (let k = 0; k < N; k++) {
  const ficha = { personagens: [{ nome: 'Kenji', genero: 'm', papel: 'protagonista' }, { nome: 'Sora', genero: 'f', papel: 'antagonista' }, { nome: 'Rin', genero: 'f', papel: 'aliado' }, ...(k % 2 ? [{ nome: 'Haru', genero: 'm', papel: 'mentor' }] : [])], tom: ['aventura', 'drama', 'terror', 'romance'][k % 4], arcos: 3 + (k % 2), semente: 'ct' + k };
  const h = escreverLonga(ficha, lerOp);
  lemb += h.continuidade.lembrancas.length;
  const r = analisar(h.texto, { sugestoes: false });
  const C = r.continuidade;
  avisos += C.avisos.length; mud += C.mudancas.length; ents += C.entidades.length;
  for (const a of C.avisos) console.log(`  aviso na história ${k}: ${a.tipo} — ${a.mensagem}`);
  const donos = {};
  for (const m of h.continuidade.registro) if (m.componente === 'dono') donos[m.entidade] = m.depois;
  for (const [o, d] of Object.entries(donos)) { tot++; const e = C.entidades.find((x) => norm(x.nome) === o); if (e?.comp.dono === d) ok++; }
}
let reais = 0;
const pasta = new URL('../corpus/gabarito/', import.meta.url);
for (const f of readdirSync(pasta)) { const j = JSON.parse(readFileSync(new URL(f, pasta), 'utf8')); reais += analisar(j.texto, { sugestoes: false }).continuidade.avisos.length; }
console.log(`${N} histórias longas · ${ents} entidades · ${mud} mudanças lidas · ${lemb} frases de continuidade escritas`);
console.log(`avisos de continuidade (todos seriam falsos): escritor ${avisos} · textos reais ${reais}`);
console.log(`dono final de cada objeto, leitor = escritor: ${ok}/${tot} (${Math.round((ok / tot) * 100)}%)`);
