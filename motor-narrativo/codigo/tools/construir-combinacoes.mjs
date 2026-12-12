/**
 * Parte 29 · constrói lexico/combinacoes.txt: com quem cada palavra se combina, por relação,
 * por forma (conjugação) e por sentido do parceiro, com frequência e associação (logDice).
 *
 * Fontes (só contagens; nenhum texto é copiado para o arquivo):
 *  - treebanks Universal Dependencies do português do Brasil (dependências anotadas à mão):
 *    GSD, Porttinari, PetroGold, PUD, DANTEStocks e Bosque (só as frases da Folha, CF*) — CC BY-SA 4.0 / CC BY 4.0;
 *  - obra completa de Machado de Assis (domínio público, corpus "machado" do NLTK): padrões em janela,
 *    com classe, lema e tempo dados pelo léxico do motor.
 *
 * Uso: node tools/construir-combinacoes.mjs <pasta dos treebanks UD> <pasta machado> [saida]
 */
import { readFileSync, readdirSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import * as M from '../engine/src/index.js';

const [, , PASTA_UD, PASTA_MACH, SAIDA = new URL('../lexico/combinacoes.txt', import.meta.url).pathname] = process.argv;
const L = new URL('../lexico/', import.meta.url);
M.carregarLexico(readFileSync(new URL('lexico.txt', L), 'utf8'));
M.carregarAfixos(readFileSync(new URL('afixos.txt', L), 'utf8'));

// ───────── palavras funcionais (o léxico grande é de palavras de conteúdo) ─────────
const FUNC = {};
const fx = (cls, ws) => { for (const w of ws.split(' ')) FUNC[w] = cls; };
fx('artigo', 'o a os as um uma uns umas');
fx('preposição', 'a ante após até com contra de desde em entre para per perante por sem sob sobre trás pra');
fx('pronome', 'eu tu ele ela nós vós eles elas me te se lhe lhes nos vos mim ti si comigo contigo consigo conosco convosco você vocês isso isto aquilo esse essa esses essas este esta estes estas aquele aquela aqueles aquelas meu minha meus minhas teu tua teus tuas seu sua seus suas nosso nossa nossos nossas quem que qual quais cujo cuja algo alguém ninguém nada tudo todo toda todos todas outro outra outros outras mesmo mesma cada');
fx('conjunção', 'e ou mas porém contudo todavia que se porque pois como quando enquanto embora nem logo portanto conforme caso');
fx('número', 'dois duas três quatro cinco seis sete oito nove dez onze doze vinte trinta cem mil milhão primeiro segunda segundo terceiro');
const CONTR = { pelo: ['por', 'o'], pela: ['por', 'a'], pelos: ['por', 'os'], pelas: ['por', 'as'], no: ['em', 'o'], na: ['em', 'a'], nos: ['em', 'os'], nas: ['em', 'as'], do: ['de', 'o'], da: ['de', 'a'], dos: ['de', 'os'], das: ['de', 'as'], ao: ['a', 'o'], aos: ['a', 'os'], 'à': ['a', 'a'], 'às': ['a', 'as'], num: ['em', 'um'], numa: ['em', 'uma'], dum: ['de', 'um'], duma: ['de', 'uma'], dele: ['de', 'ele'], dela: ['de', 'ela'], neste: ['em', 'este'], nesta: ['em', 'esta'], nesse: ['em', 'esse'], nessa: ['em', 'essa'], naquele: ['em', 'aquele'], naquela: ['em', 'aquela'], deste: ['de', 'este'], desta: ['de', 'esta'], desse: ['de', 'esse'], dessa: ['de', 'essa'], daquele: ['de', 'aquele'], daquela: ['de', 'aquela'], pro: ['para', 'o'], pra: ['para', ''] };
const UPOS = { VERB: 'V', AUX: 'V', NOUN: 'N', ADJ: 'A', ADV: 'R', PROPN: 'P', DET: 'D', ADP: 'S', PRON: 'O', NUM: 'U', CCONJ: 'C', SCONJ: 'C' };
const COD_LEX = { V: 'V', N: 'N', A: 'A', J: 'A', R: 'R', P: 'P' };
const CLS_FUNC = { artigo: 'D', 'preposição': 'S', pronome: 'O', 'conjunção': 'C', 'número': 'U' };
const UD_TEMPO = (f) => {
  const g = Object.fromEntries((f || '').split('|').filter((x) => x.includes('=')).map((x) => x.split('=')));
  if (g.VerbForm === 'Inf') return 'infinitivo'; if (g.VerbForm === 'Ger') return 'gerúndio'; if (g.VerbForm === 'Part') return 'particípio';
  if (g.Mood === 'Imp') return 'imperativo'; if (g.Mood === 'Cnd') return 'futuro do pretérito';
  if (g.Mood === 'Sub') return { Pres: 'subjuntivo presente', Imp: 'subjuntivo imperfeito', Fut: 'subjuntivo futuro' }[g.Tense] || null;
  if (g.Mood === 'Ind' || g.VerbForm === 'Fin') return { Pres: 'presente', Past: 'perfeito', Imp: 'imperfeito', Fut: 'futuro', Pqp: 'mais-que-perfeito' }[g.Tense] || null;
  return null;
};
const tempoLex = (w) => M.analisarPalavra(w)?.traços?.tempo || null;

// ───────── contagem ─────────
const C = new Map(); // chave A\tAc\tforma\trel\tB\tBc → [ud, mach]
const add = (a, ac, forma, rel, b, bc, src) => {
  if (!a || !b || a.length > 30 || b.length > 30 || /[\d_]/.test(a + b) && !(ac === 'U' || bc === 'U')) return;
  const k = `${a}\t${ac}\t${forma || ''}\t${rel}\t${b}\t${bc}`; const v = C.get(k) || [0, 0]; v[src]++; C.set(k, v);
};
const INV = { sujeito: 'é sujeito de', objeto: 'é objeto de', 'objeto indireto': 'é objeto indireto de', qualidade: 'qualifica', 'advérbio': 'modifica', predicativo: 'é predicativo de', 'verbo complemento': 'é complemento de', 'liga a': 'ligado por', 'auxiliar de': 'tem auxiliar', determinante: 'determina', 'número': 'conta', 'rege': 'regido por', 'oração': 'oração de', 'coordenação': 'coordenação', 'conjunção': 'introduz' };
const inv = (rel) => (rel.startsWith('prep:') ? 'complemento de (' + rel.slice(5) + ')' : INV[rel] || 'ligado a');
const par = (A, rel, B, src) => {
  add(A.l, A.c, A.c === 'V' ? A.t : '', rel, B.l, B.c, src);
  add(B.l, B.c, B.c === 'V' ? B.t : '', inv(rel), A.l, A.c, src);
};

// treebanks UD
let frasesUD = 0, tokUD = 0;
const lerUD = (arq) => {
  const blocos = readFileSync(arq, 'utf8').split(/\n\s*\n/);
  for (const b of blocos) {
    const linhas = b.split('\n');
    const sid = (linhas.find((l) => l.startsWith('# sent_id')) || '').split('=').pop().trim();
    if (/Bosque/.test(arq) && !/^CF/.test(sid)) continue; // só as frases da Folha (Brasil)
    const T = {};
    for (const l of linhas) {
      if (!l || l[0] === '#') continue; const c = l.split('\t'); if (c.length < 8 || /[-.]/.test(c[0])) continue;
      const forma = c[1].toLowerCase(); let lema = c[2] === '_' ? forma : c[2].toLowerCase();
      const cl = UPOS[c[3]]; if (!cl) continue;
      T[c[0]] = { l: lema, c: cl, f: forma, t: cl === 'V' ? (UD_TEMPO(c[5]) || tempoLex(forma)) : '', h: c[6], d: c[7].split(':')[0], dsub: c[7] };
    }
    frasesUD++;
    const caseDe = {}; for (const [i, t] of Object.entries(T)) if (t.d === 'case' && T[t.h]) (caseDe[t.h] ||= []).push(t.l);
    for (const [i, t] of Object.entries(T)) {
      tokUD++; const h = T[t.h]; if (!h) continue;
      const p = caseDe[i]?.[0];
      switch (t.d) {
        case 'nsubj': par(h, t.dsub.endsWith(':pass') ? 'sujeito (passiva)' : 'sujeito', t, 0); break;
        case 'obj': par(h, 'objeto', t, 0); break;
        case 'iobj': par(h, 'objeto indireto', t, 0); break;
        case 'obl': case 'nmod': par(h, p ? 'prep:' + p : 'adjunto', t, 0); break;
        case 'amod': par(h, 'qualidade', t, 0); break;
        case 'advmod': par(h, 'advérbio', t, 0); break;
        case 'xcomp': par(h, t.c === 'V' ? 'verbo complemento' : 'predicativo', t, 0); break;
        case 'cop': par(t, 'liga a', h, 0); break;
        case 'aux': par(t, 'auxiliar de', h, 0); break;
        case 'det': par(h, 'determinante', t, 0); break;
        case 'nummod': par(h, 'número', t, 0); break;
        case 'case': par(t, 'rege', h, 0); break;
        case 'ccomp': case 'advcl': case 'acl': par(h, 'oração', t, 0); break;
        case 'conj': if (h.c === t.c) par(h, 'coordenação', t, 0); break;
        case 'mark': par(t, 'conjunção', h, 0); break;
      }
    }
  }
};
const arquivos = (d) => readdirSync(d).flatMap((x) => { const p = join(d, x); return statSync(p).isDirectory() ? arquivos(p) : [p]; });
const FONTES_UD = ['GSD', 'Porttinari', 'PetroGold', 'PUD', 'DANTEStocks', 'Bosque'];
for (const f of arquivos(PASTA_UD).filter((p) => p.endsWith('.conllu') && FONTES_UD.some((n) => p.includes('Portuguese-' + n)))) lerUD(f);
console.error('UD:', frasesUD, 'frases', tokUD, 'palavras');

// Machado de Assis: padrões em janela
const info = new Map();
const analisar = (w) => {
  if (info.has(w)) return info.get(w);
  let r;
  if (FUNC[w]) r = { l: w, c: CLS_FUNC[FUNC[w]], t: '' };
  else { const a = M.analisarPalavra(w); r = a && COD_LEX[a.codigo] ? { l: (a.lema || w).toLowerCase(), c: COD_LEX[a.codigo], t: a.codigo === 'V' ? (a.traços?.tempo || '') : '' } : null; }
  if (info.size > 400000) info.clear();
  info.set(w, r); return r;
};
let palM = 0;
const COP = new Set(['ser', 'estar', 'ficar', 'andar', 'parecer', 'continuar', 'permanecer', 'tornar']);
const AUXG = new Set(['estar', 'andar', 'ficar', 'ir', 'vir', 'continuar', 'viver', 'seguir']);
for (const f of PASTA_MACH ? arquivos(PASTA_MACH).filter((p) => p.endsWith('.txt')) : []) {
  const texto = readFileSync(f, 'latin1');
  for (const sent of texto.split(/[.!?;:\n]{1,}\s*/)) {
    const raw = sent.toLowerCase().match(/[a-zà-ÿ]+(?:-[a-zà-ÿ]+)*/g); if (!raw || raw.length < 3) continue;
    const toks = []; for (const w of raw) { if (CONTR[w]) { toks.push({ l: CONTR[w][0], c: 'S', t: '' }); if (CONTR[w][1]) toks.push({ l: CONTR[w][1], c: FUNC[CONTR[w][1]] ? CLS_FUNC[FUNC[CONTR[w][1]]] : 'D', t: '' }); } else toks.push(analisar(w) || { l: w, c: '?', t: '' }); }
    palM += raw.length;
    for (let i = 0; i < toks.length; i++) {
      const a = toks[i], b = toks[i + 1]; if (!b) break;
      // verbo (+ advérbio) + preposição + (artigo/adjetivo) + nome → complemento com preposição
      if (a.c === 'V') {
        let j = i + 1; if (toks[j]?.c === 'R') j++;
        if (toks[j]?.c === 'S') { let k = j + 1; while (k < j + 3 && ['D', 'A', 'O'].includes(toks[k]?.c) && toks[k + 1]?.c === 'N') k++; if (toks[k]?.c === 'N') par(a, 'prep:' + toks[j].l, toks[k], 1); }
        if (b.c === 'R') par(a, 'advérbio', b, 1);
        if (COP.has(a.l) && b.c === 'A') par(a, 'liga a', b, 1);
        if (AUXG.has(a.l) && b.c === 'V' && b.t === 'gerúndio') par(a, 'auxiliar de', b, 1);
        if (b.c === 'D' && toks[i + 2]?.c === 'N' && a.t !== 'particípio') par(a, 'objeto', toks[i + 2], 1);
      }
      if (a.c === 'N' && b.c === 'A') par(a, 'qualidade', b, 1);
      if (a.c === 'A' && b.c === 'N' && i > 0 && toks[i - 1].c === 'D') par(b, 'qualidade', a, 1);
      if (a.c === 'S' && (b.c === 'N' || (b.c === 'D' && toks[i + 2]?.c === 'N'))) par(a, 'rege', b.c === 'N' ? b : toks[i + 2], 1);
    }
  }
}
console.error('Machado:', palM, 'palavras;', C.size, 'combinações distintas');

// ───────── pesos ─────────
const fA = new Map(), fB = new Map();
for (const [k, v] of C) { const [a, ac, , rel, b, bc] = k.split('\t'); const n = v[0] + v[1]; fA.set(a + '\t' + ac + '\t' + rel, (fA.get(a + '\t' + ac + '\t' + rel) || 0) + n); fB.set(b + '\t' + bc + '\t' + rel, (fB.get(b + '\t' + bc + '\t' + rel) || 0) + n); }
const logDice = (n, x, y) => +(14 + Math.log2((2 * n) / (x + y))).toFixed(1);
const sentidoDe = new Map();
const sent = (l, c) => { const k = l + c; if (sentidoDe.has(k)) return sentidoDe.get(k); let s = null; if (['N', 'A', 'V', 'R'].includes(c)) { const a = M.analisarPalavra(l); s = a ? (a.mundo?.startsWith('lugar') ? 'noun.location' : a.mundo?.startsWith('personagem') ? 'noun.person' : a.sentido) : null; } else if (c === 'P') s = 'nome próprio'; sentidoDe.set(k, s); return s; };

// por lema: relações (todas as formas) e por forma (verbos)
const porLema = new Map();
for (const [k, v] of C) {
  const [a, ac, forma, rel, b, bc] = k.split('\t'); const n = v[0] + v[1];
  const e = porLema.get(a + '\t' + ac) || { total: 0, rel: new Map(), forma: new Map() }; porLema.set(a + '\t' + ac, e);
  e.total += n;
  const r = e.rel.get(rel) || new Map(); e.rel.set(rel, r); const x = r.get(b + '\t' + bc) || [0, 0]; x[0] += v[0]; x[1] += v[1]; r.set(b + '\t' + bc, x);
  if (forma) { const fm = e.forma.get(forma) || new Map(); e.forma.set(forma, fm); const rr = fm.get(rel) || new Map(); fm.set(rel, rr); rr.set(b + '\t' + bc, (rr.get(b + '\t' + bc) || 0) + n); }
}
// por sentido do próprio lema (para herdar): sentido|classe → relação → sentido do parceiro e parceiros
const porSent = new Map();
const out = ['#combinacoes-motor-narrativo 1', '#fontes UD_Portuguese GSD+Porttinari+PetroGold+PUD+DANTEStocks (CC BY-SA 4.0 / CC BY 4.0), UD_Portuguese-Bosque só Folha (CC BY-SA 4.0), Machado de Assis (domínio público, NLTK). Só contagens.', `#ud_frases ${frasesUD}`, `#ud_palavras ${tokUD}`, `#machado_palavras ${palM}`];
const MIN = 2, TOP = 12, TOPF = 5;
const FORA = new Set(['oração', 'oração de', 'determinante', 'determina']);
const TOP_REL = { 'regido por': 5, 'coordenação': 5, 'rege': 8, 'complemento de (de)': 8, 'é objeto de': 8, 'é sujeito de': 8, 'qualifica': 8, 'conta': 4, 'número': 4, 'introduz': 4, 'conjunção': 4 };
const NAO_ADJ = new Set(['muito', 'bem', 'mal', 'assim', 'então', 'meio', 'algum', 'tanto', 'só', 'pouco', 'mais', 'menos', 'tudo', 'nada', 'já', 'ainda', 'sempre', 'nunca', 'tão', 'logo']);
let nLemas = 0, nPares = 0;
const lemas = [...porLema.entries()].filter(([k, e]) => e.total >= 6 && /^[a-zà-ÿ-]+\t/.test(k)).sort((a, b) => b[1].total - a[1].total);
for (const [ka, e] of lemas) {
  const [a, ac] = ka.split('\t');
  const linhas = [];
  for (const [rel, m] of [...e.rel.entries()].sort((x, y) => sum(y[1]) - sum(x[1]))) {
    const tot = sum(m); if (tot < 3 || FORA.has(rel)) continue;
    const itens = [...m.entries()].map(([kb, x]) => { const n = x[0] + x[1]; const [b, bc] = kb.split('\t'); return { b, bc, n, ld: logDice(n, fA.get(a + '\t' + ac + '\t' + rel), fB.get(b + '\t' + bc + '\t' + rel)), src: x[0] && x[1] ? 'um' : x[0] ? 'u' : 'm' }; })
      .filter((x) => x.n >= MIN && (x.src !== 'm' || x.n >= 3) && /^[a-zà-ÿ-]+$/.test(x.b) && !((rel === 'liga a' || rel === 'é predicativo de' || rel === 'qualidade') && NAO_ADJ.has(x.b))).sort((x, y) => y.ld - x.ld || y.n - x.n).slice(0, TOP_REL[rel] ?? TOP);
    // distribuição por sentido do parceiro (todos, não só os melhores)
    const ds = new Map(); for (const [kb, x] of m) { const [b, bc] = kb.split('\t'); const s = sent(b, bc) || bc; ds.set(s, (ds.get(s) || 0) + x[0] + x[1]); }
    const sents = [...ds.entries()].sort((x, y) => y[1] - x[1]).filter(([, n], i) => i < 4 || n / tot >= 0.004).map(([s, n]) => `${s}:${(n / tot).toFixed(3)}`).join(' ');
    if (!itens.length && tot < 5) continue;
    linhas.push(`R\t${rel}\t${tot}\t${itens.map((x) => `${x.b}/${x.bc}/${x.n}/${x.ld}/${x.src}`).join(' ')}\t${sents}`);
    nPares += itens.length;
    const sA = sent(a, ac); if (sA) { const kk = sA + '\t' + ac; const ps = porSent.get(kk) || new Map(); porSent.set(kk, ps); const rr = ps.get(rel) || { tot: 0, s: new Map(), b: new Map() }; ps.set(rel, rr); rr.tot += tot; for (const [s, n] of ds) rr.s.set(s, (rr.s.get(s) || 0) + n); for (const x of itens) rr.b.set(x.b + '/' + x.bc, (rr.b.get(x.b + '/' + x.bc) || 0) + x.n); }
  }
  if (!linhas.length) continue;
  out.push(`L\t${a}\t${ac}\t${e.total}\t${sent(a, ac) || ''}`, ...linhas);
  for (const [forma, fm] of e.forma) {
    const fl = []; for (const [rel, rr] of fm) { const it = [...rr.entries()].filter(([, n]) => n >= MIN).sort((x, y) => y[1] - x[1]).slice(0, TOPF); const tot = [...rr.values()].reduce((s, n) => s + n, 0); if (tot >= MIN) fl.push(`${rel}=${tot}=${it.map(([kb, n]) => kb.replace('\t', '/') + '/' + n).join(' ')}`); }
    if (fl.length) out.push(`F\t${forma}\t${fl.join('\t')}`);
  }
  nLemas++;
}
for (const [kk, ps] of porSent) {
  const [s, c] = kk.split('\t'); out.push(`S\t${s}\t${c}`);
  for (const [rel, rr] of [...ps.entries()].sort((x, y) => y[1].tot - x[1].tot).slice(0, 30)) out.push(`R\t${rel}\t${rr.tot}\t${[...rr.b.entries()].sort((x, y) => y[1] - x[1]).slice(0, 12).map(([b, n]) => b + '/' + n + '/0/s').join(' ')}\t${[...rr.s.entries()].sort((x, y) => y[1] - x[1]).slice(0, 6).map(([x, n]) => `${x}:${(n / rr.tot).toFixed(2)}`).join(' ')}`);
}
function sum(m) { let s = 0; for (const x of m.values()) s += Array.isArray(x) ? x[0] + x[1] : x; return s; }
out.splice(5, 0, `#lemas ${nLemas}`, `#pares ${nPares}`, `#sentidos ${porSent.size}`);
writeFileSync(SAIDA, out.join('\n') + '\n');
console.error('gravado', SAIDA, nLemas, 'lemas', nPares, 'pares', porSent.size, 'classes de sentido');
