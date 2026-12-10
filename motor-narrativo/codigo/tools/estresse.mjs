/** Verificação pesada: famílias de paráfrase por variação e robustez a transformações automáticas. */
import { readFileSync } from 'node:fs';
import * as M from '../engine/src/index.js';
if (process.argv.includes('--lexico')) {
  const L = new URL('../lexico/', import.meta.url);
  M.carregarLexico(readFileSync(new URL('lexico.txt', L), 'utf8')); M.carregarAfixos(readFileSync(new URL('afixos.txt', L), 'utf8')); M.carregarRelacoes(readFileSync(new URL('relacoes.txt', L), 'utf8'));
}
const opDe = (t) => { const r = M.analisar(t); const p = r.camadas.porFrase.find((x) => r.frases[x.indice].tipo !== 'quebra'); const id = p?.c1.principal; return id == null ? null : r.camadas.c1.operacoes[id]; };
const g = JSON.parse(readFileSync(new URL('../corpus/camadas/estresse.json', import.meta.url), 'utf8'));
const porN = {}, porVar = {}, erros = [];
for (const it of g.itens) {
  const o = opDe(it.texto);
  const ok = [].concat(it.n).includes(o?.n);
  for (const [m, k] of [[porN, it.n], [porVar, it.variacao]]) { m[k] ||= [0, 0]; m[k][1]++; if (ok) m[k][0]++; }
  if (!ok) erros.push(`${it.n} (${it.variacao}) → ${o ? o.n + ' ' + o.papel : '∅'} · ${it.texto}`);
}
const pct = ([a, b]) => `${a}/${b} ${Math.round((a / b) * 100)}%`;
const tot = Object.values(porN).reduce((s, [a, b]) => [s[0] + a, s[1] + b], [0, 0]);
console.log('== Paráfrases:', pct(tot));
console.log('por operação:', Object.entries(porN).map(([k, v]) => `${k} ${pct(v)}`).join(' · '));
console.log('por variação:', Object.entries(porVar).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1]).map(([k, v]) => `${k} ${pct(v)}`).join(' · '));
// robustez: transformações automáticas sobre os exemplos canônicos que o motor acerta
const can = JSON.parse(readFileSync(new URL('../corpus/camadas/norma-c.json', import.meta.url), 'utf8')).itens.filter((x) => typeof x.n === 'string');
const T = {
  'troca de nome': (t) => t.replace(/\bJoão\b/g, 'Takeshi').replace(/\bMaria\b/g, 'Yumi'),
  'pronome sujeito': (t) => t.replace(/^João\b/, 'Ele').replace(/^Maria\b/, 'Ela'),
  'advérbio inserido': (t) => t.replace(/^(\S+ \S+)/, '$1, sem dizer nada,'),
  'oração antes': (t) => 'Quando a noite caiu, ' + t[0].toLowerCase() + t.slice(1),
  'primeira pessoa': (t) => t.replace(/^João (\p{L}+?)(ou|eu|iu)\b/u, (m, r, e) => 'Eu ' + r + (e === 'ou' ? 'ei' : 'i')),
  'dentro de fala': (t) => '— ' + t.replace(/\.$/, '') + ' — contou o velho.',
};
console.log('== Robustez (a operação deveria se manter):');
const quebras = [];
for (const [nome, fn] of Object.entries(T)) {
  let ok = 0, tot2 = 0;
  for (const it of can) {
    const t2 = fn(it.texto); if (t2 === it.texto) continue;
    tot2++; const o = opDe(t2);
    const esperado = nome === 'dentro de fala' ? [it.n, 'N5'] : [it.n];
    if (esperado.includes(o?.n)) ok++; else quebras.push(`${nome}: ${it.n} → ${o ? o.n : '∅'} · ${t2}`);
  }
  console.log(`  ${nome.padEnd(18)} ${ok}/${tot2} ${Math.round((ok / tot2) * 100)}%`);
}
// texto real: gabarito por frase
{
  const { readdirSync } = await import('node:fs');
  const dir = new URL('../corpus/gabarito/', import.meta.url);
  const texto = readdirSync(dir).filter((f) => f.endsWith('.json')).map((f) => JSON.parse(readFileSync(new URL(f, dir), 'utf8')).texto).join('\n\n');
  const r = M.analisar(texto);
  const gt = JSON.parse(readFileSync(new URL('../corpus/camadas/texto-real.json', import.meta.url), 'utf8')).itens;
  let ok = 0, fp = 0, tot = 0;
  for (const it of gt) {
    const f = r.frases.find((x) => x.texto.includes(it.trecho)); if (!f) continue;
    const id = r.camadas.porFrase[f.indice].c1.principal; const n = id == null ? null : r.camadas.c1.operacoes[id].n;
    tot++; if (it.n.includes(n)) ok++; else { if (n && !it.n.includes(null) || n) fp++; erros.push(`real: esperado ${it.n.join('/')} → ${n || '∅'} · ${f.texto.slice(0, 70)}`); }
  }
  const novos = r.camadas.c3.elementos.filter((e) => e.novo);
  console.log(`== Texto real: ${ok}/${tot} ${Math.round((ok / tot) * 100)}% · nomes novos: ${novos.map((e) => e.nome).join(', ') || 'nenhum'}`);
}
if (process.argv.includes('--erros')) { console.log('== Erros de paráfrase'); erros.forEach((e) => console.log('  ✗ ' + e)); console.log('== Quebras de robustez'); quebras.forEach((e) => console.log('  ✗ ' + e)); }
