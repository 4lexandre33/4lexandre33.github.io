// v1.4 · Catálogo das combinações: para cada molde, quantas frases ele gera (bruto), quantas fazem sentido (válidas),
// por que as outras são recusadas, e uma amostra lida de volta pelo motor (a operação bate?) + checagem de forma.
// Uso: node tools/catalogo.mjs [--lexico] [--amostra 6] [--json saida.json]
import { readFileSync, writeFileSync } from 'node:fs';
import { analisar, catalogoDeCombinacoes, amostrarMolde, problemasDeForma, carregarLexico, carregarAfixos, carregarRelacoes } from '../engine/src/index.js';
if (process.argv.includes('--lexico')) {
  const L = new URL('../lexico/', import.meta.url);
  carregarLexico(readFileSync(new URL('lexico.txt', L), 'utf8')); carregarAfixos(readFileSync(new URL('afixos.txt', L), 'utf8')); carregarRelacoes(readFileSync(new URL('relacoes.txt', L), 'utf8'));
}
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const Q = Number(arg('--amostra', 6));
const lerOp = (t) => { const r = analisar(t, { sugestoes: false }); const p = r.camadas.porFrase.find((x) => r.frases[x.indice].tipo !== 'quebra'); const id = p && p.c1.principal; return id == null ? null : r.camadas.c1.operacoes[id].n; };
const cat = catalogoDeCombinacoes();
let lidas = 0, certas = 0, forma = 0;
const linhas = cat.linhas.map((l) => {
  const am = amostrarMolde(l.beat, l.molde, Q);
  const res = am.map((a) => ({ texto: a.texto, lido: lerOp(a.texto), forma: problemasDeForma(a.texto) }));
  const ok = res.filter((r) => r.lido === l.operacao).length;
  lidas += res.length; certas += ok; forma += res.filter((r) => r.forma.length).length;
  return { ...l, bruto: String(l.bruto), valido: String(l.valido), leitura: Math.round((ok / res.length) * 100), amostra: res };
});
const resumo = { moldes: linhas.length, frasesBrutas: String(cat.brutas), frasesValidas: String(cat.validas), taxaValida: cat.taxa, amostraLida: lidas, leituraCerta: Math.round((certas / lidas) * 100), comProblemaDeForma: forma, moldesComRecusa: linhas.filter((l) => Object.keys(l.recusas).length).length, moldesLeituraBaixa: linhas.filter((l) => l.leitura < 80).map((l) => `${l.beat}: ${l.molde} (${l.leitura}%)`) };
const out = arg('--json', null);
if (out) writeFileSync(out, JSON.stringify({ resumo, linhas }, null, 1));
console.log(JSON.stringify(resumo, null, 1));
