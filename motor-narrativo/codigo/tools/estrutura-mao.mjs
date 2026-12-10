// Teste separado da estrutura: histórias escritas à mão (corpus/estrutura/escrito-a-mao.json), com gabarito em marcas [[nível]].
import { readFileSync } from 'node:fs';
import { analisar, detectarEstrutura, compararEstrutura, carregarLexico, carregarAfixos, carregarRelacoes } from '../engine/src/index.js';
if (process.argv.includes('--lexico')) {
  const L = new URL('../lexico/', import.meta.url);
  carregarLexico(readFileSync(new URL('lexico.txt', L), 'utf8')); carregarAfixos(readFileSync(new URL('afixos.txt', L), 'utf8')); carregarRelacoes(readFileSync(new URL('relacoes.txt', L), 'utf8'));
}
const NIV = ['arco', 'ato', 'seq', 'cena'];
const dados = JSON.parse(readFileSync(new URL('../corpus/estrutura/escrito-a-mao.json', import.meta.url), 'utf8'));
const soma = {};
for (const h of dados.historias) {
  const marcas = []; let texto = '';
  const re = /\[\[(arco|ato|seq|cena)\]\]/g;
  let ult = 0, m;
  while ((m = re.exec(h.texto))) { texto += h.texto.slice(ult, m.index); marcas.push({ pos: texto.length, nivel: m[1] }); ult = m.index + m[0].length; }
  texto += h.texto.slice(ult);
  const r = analisar(texto, { sugestoes: false });
  const cont = { arco: -1, ato: -1, seq: -1, cena: -1 };
  const g = r.frases.map((f) => {
    if (f.tipo === 'quebra' || f.tipo === 'titulo') return null;
    const mk = marcas.filter((x) => x.pos >= f.inicio && x.pos < f.fim + 1 && x.pos <= f.inicio + 1);
    for (const x of mk) { const k = NIV.indexOf(x.nivel); for (let j = k; j < NIV.length; j++) cont[NIV[j]]++; }
    return { ...cont, beat: 0 };
  });
  const est = detectarEstrutura(r);
  const c = compararEstrutura(est, g);
  console.log(`\n${h.titulo} · ${r.frases.length} frases · lidas: ${JSON.stringify(est.contagem)}`);
  for (const nv of NIV) { console.log(`  ${nv.padEnd(5)} gabarito ${c[nv].gabarito} · lidas ${c[nv].lidas} · acertos ${c[nv].acertos} · F1 ${c[nv].f1}%`); const s = (soma[nv] ||= { g: 0, l: 0, a: 0 }); s.g += c[nv].gabarito; s.l += c[nv].lidas; s.a += c[nv].acertos; }
}
console.log('\nTOTAL');
for (const nv of NIV) { const s = soma[nv]; const p = s.l ? s.a / s.l : 0, r = s.g ? s.a / s.g : 0; console.log(`  ${nv.padEnd(5)} precisão ${Math.round(p * 100)}% · cobertura ${Math.round(r * 100)}% · F1 ${Math.round((p + r ? 2 * p * r / (p + r) : 0) * 100)}%`); }
