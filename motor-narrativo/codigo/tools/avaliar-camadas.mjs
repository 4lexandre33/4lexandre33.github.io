/** Mede o acerto das 5 camadas no gabarito da Norma C (exemplos canônicos). */
import { readFileSync } from 'node:fs';
import { analisar, carregarLexico, carregarAfixos, carregarRelacoes } from '../engine/src/index.js';
if (process.argv.includes('--lexico')) {
  const L = new URL('../lexico/', import.meta.url);
  carregarLexico(readFileSync(new URL('lexico.txt', L), 'utf8')); carregarAfixos(readFileSync(new URL('afixos.txt', L), 'utf8')); carregarRelacoes(readFileSync(new URL('relacoes.txt', L), 'utf8'));
}

const arq = process.argv.slice(2).find((x) => !x.startsWith('--')) || new URL('../corpus/camadas/norma-c.json', import.meta.url);
const verbose = process.argv.includes('--erros');
const g = JSON.parse(readFileSync(arq, 'utf8'));
const conta = { n: [0, 0], papel: [0, 0], c4: [0, 0], o: [0, 0], el: [0, 0], sigma: [0, 0], d: [0, 0], sub: [0, 0] };
const erros = [];
for (const it of g.itens) {
  const r = analisar(it.texto);
  const c = r.camadas;
  const p = c.porFrase.find((x) => r.frases[x.indice].tipo !== 'quebra') || c.porFrase[0];
  const op = p.c1.principal != null ? c.c1.operacoes[p.c1.principal] : null;
  const marca = (k, ok, obtido) => { conta[k][1]++; if (ok) conta[k][0]++; else erros.push(`${k}: esperado ${JSON.stringify(it[k])}, obtido ${obtido} · ${it.texto}`); };
  if (it.n) marca('n', [].concat(it.n).includes(op?.n), op ? op.n : '∅');
  if (it.papel) marca('papel', op?.papel === it.papel, op?.papel);
  if (it.c4) marca('c4', c.c4.situacoes.some((s) => s.tipo === it.c4), c.c4.situacoes.map((s) => s.tipo).join(',') || '∅');
  if (it.o) {
    const tem = new Set([...c.c3.relacoes.map((x) => x.codigo), ...c.c3.regras.map((x) => x.codigo), ...c.c4.situacoes.map((s) => s.subtipo), ...c.c3.elementos.map((e) => e.o)]);
    marca('o', it.o.every((x) => tem.has(x)), [...tem].join(','));
  }
  if (it.c4all) marca('c4', it.c4all.every((t) => c.c4.situacoes.some((s) => s.tipo === t)), c.c4.situacoes.map((s) => s.tipo).join(',') || '∅');
  if (it.el) for (const [nome, cod] of Object.entries(it.el)) { const e = c.c3.elementos.find((x) => x.nome.toLowerCase().replace(/^(o|a|os|as) /, '') === nome); marca('el', e?.o === cod, `${nome}=${e ? e.o : 'ausente'}`); }
  if (it.sigma) marca('sigma', c.c4.situacoes.some((s) => s.muda && s.muda.depois === it.sigma), c.c4.situacoes.map((s) => s.muda?.depois).join(','));
  if (it.d) marca('d', p.c5.d === it.d, p.c5.d);
  if (it.sub) marca('sub', p.c5.sub === it.sub, p.c5.sub);
}
const NOMES = { n: 'C1 operação', papel: 'C2 papel', c4: 'C4 tipo de situação', o: 'C3 tipo ontológico', el: 'C3 elemento', sigma: 'C4 σ depois', d: 'C5 função D', sub: 'C5 ato de fala' };
let ok = 0, tot = 0;
for (const [k, [a, b]] of Object.entries(conta)) { if (!b) continue; ok += a; tot += b; console.log(`${NOMES[k].padEnd(22)} ${a}/${b}  ${Math.round((a / b) * 100)}%`); }
console.log(`${'Total'.padEnd(22)} ${ok}/${tot}  ${Math.round((ok / tot) * 100)}%`);
if (verbose) for (const e of erros) console.log('  ✗ ' + e);
