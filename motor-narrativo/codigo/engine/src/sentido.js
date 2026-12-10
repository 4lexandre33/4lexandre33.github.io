/**
 * Leitor por protótipos: entende o sentido de uma frase comparando-a com frases-exemplo rotuladas.
 *
 * 1. Vetor de sentido: radicais das palavras de conteúdo (sem nomes próprios), negação ligada ao radical,
 *    conectores, sinais de pergunta e de fala, e — com o léxico carregado — o campo semântico (verb.motion…)
 *    e o radical do primeiro sinônimo de cada verbo.
 * 2. Banco de protótipos: as frases que o escritor sabe escrever (moldes de cada papel) e as frases-modelo
 *    de cada papel, já rotuladas com operação (N1–N11) e papel; mais as correções que o escritor fizer.
 * 3. k vizinhos mais próximos por cosseno com peso TF-IDF; a confiança é a parte dos votos da operação vencedora.
 *
 * Tudo determinístico: o mesmo banco dá sempre a mesma resposta.
 */
import { BEATS, BANCO, gerador } from './escritor.js';
import { MODELOS_PAPEL, VERBOS_OPERACAO } from './camadas-dados.js';
import { conjugar } from './lexico-grande.js';
import { lexicoCarregado, analisarPalavra, relacoesCarregadas, relacoesDe } from './lexico-grande.js';

const PARADAS = new Set('o a os as um uma uns umas de do da dos das em no na nos nas por pelo pela pelos pelas para com sem e ou mas que se ao à aos às lhe lhes me te nos vos ele ela eles elas eu tu você seu sua seus suas meu minha isso isto aquilo este esta esse essa aquele aquela muito mais menos já ainda também só como quando onde porque pois então até sobre entre tão bem foi era é são estava estavam tinha havia'.split(' '));
const NEG = new Set(['não', 'nunca', 'jamais', 'nem', 'ninguém', 'nada']);
const semAcento = (w) => w.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const radical = (w) => semAcento(w.toLowerCase()).replace(/(ssemos|ssem|sse|ram|ria|ava|avam|iam|ia|ou|eu|iu|ar|er|ir|ado|ada|ido|ida|ados|adas|idos|idas|ando|endo|indo|s)$/, '').slice(0, 7);

/** O vetor de sentido de uma frase: Map(traço → peso). */
export function vetorDeSentido(texto, { mascarar = [] } = {}) {
  const v = new Map();
  const add = (k, w = 1) => v.set(k, (v.get(k) || 0) + w);
  const toks = texto.match(/[\p{L}][\p{L}'-]*|[?!—]/gu) || [];
  let neg = false;
  toks.forEach((t, i) => {
    if (t === '?') { add('#pergunta'); return; }
    if (t === '!') { add('#exclamação', 0.5); return; }
    if (t === '—') { add('#fala', 0.5); return; }
    const low = t.toLowerCase();
    if (NEG.has(low)) { neg = true; add('#neg'); return; }
    if (mascarar.includes(t) || (/^[\p{Lu}]/u.test(t) && i > 0)) { add('#nome', 0.3); return; }
    if (PARADAS.has(low) || low.length < 3) return;
    const r = radical(low);
    add('r:' + r);
    if (neg) { add('n:' + r, 1.2); neg = false; }
    if (lexicoCarregado()) {
      const a = analisarPalavra(low);
      if (a && a.sentido) add('s:' + a.sentido, 0.6);
      if (a && /verbo/.test(a.classe || '') && relacoesCarregadas()) {
        const S = relacoesDe(a.lema)?.S;
        if (S && S[0]) add('r:' + radical(S[0]), 0.4);
      }
    }
  });
  return v;
}

let BANCO_P = null;
const IDF = new Map();
/** Monta o banco de protótipos (uma vez). Os slots dos moldes são preenchidos e mascarados. */
export function bancoDePrototipos(extra = []) {
  if (BANCO_P && !extra.length) return BANCO_P;
  const rnd = gerador('prototipos');
  const itens = [];
  const preencherMascarado = (m) => {
    const nomes = [rnd.escolher(BANCO.nomes), rnd.escolher(BANCO.nomes), rnd.escolher(BANCO.nomes), rnd.escolher(BANCO.nomes)];
    const t = m.replace(/\{a:\w\}/g, 'o').replace(/\{ele:\w\}/g, 'ele').replace(/\{P\}/g, nomes[0]).replace(/\{A\}/g, nomes[1]).replace(/\{B\}/g, nomes[2]).replace(/\{M\}/g, nomes[3])
      .replace(/\{O\}/g, 'o ' + rnd.escolher(BANCO.objetos)).replace(/\{L2?\}/g, 'a ' + rnd.escolher(BANCO.lugares));
    return { t, nomes };
  };
  for (const [chave, b] of Object.entries(BEATS)) for (const m of b.moldes) for (let k = 0; k < 3; k++) {
    const { t, nomes } = preencherMascarado(m);
    itens.push({ texto: t, chave, mascarar: nomes });
  }
  for (const [chave, lst] of Object.entries(MODELOS_PAPEL)) for (const m of lst) for (let k = 0; k < 2; k++) {
    const { t, nomes } = preencherMascarado(m);
    itens.push({ texto: t, chave, mascarar: nomes });
  }
  // um protótipo por verbo do léxico de operações, em três tempos
  for (const linha of VERBOS_OPERACAO.trim().split('\n')) {
    const m = linha.match(/^(N\d+)\.(\w+) [\d.]+: (.+)$/);
    if (!m) continue;
    for (const v0 of m[3].trim().split(/\s+/)) {
      const v = v0.replace(/-se$/, '');
      for (const [tempo, p] of [['perfeito', 2], ['imperfeito', 2], ['presente', 2]]) {
        const f = conjugar(v, tempo, p);
        if (!f) continue;
        const nomes = [rnd.escolher(BANCO.nomes), rnd.escolher(BANCO.nomes)];
        itens.push({ texto: `${nomes[0]} ${f} ${rnd() < 0.5 ? nomes[1] : 'o ' + rnd.escolher(BANCO.objetos)}.`, chave: `${m[1]}.${m[2]}`, mascarar: nomes });
      }
    }
  }
  for (const x of extra) itens.push(x);
  const df = new Map();
  for (const it of itens) { it.v = vetorDeSentido(it.texto, { mascarar: it.mascarar || [] }); for (const k of it.v.keys()) df.set(k, (df.get(k) || 0) + 1); }
  IDF.clear();
  for (const [k, d] of df) IDF.set(k, Math.log((itens.length + 1) / (d + 0.5)));
  for (const it of itens) it.norma = normalizar(it.v);
  BANCO_P = itens;
  return itens;
}
function normalizar(v) {
  const out = new Map();
  let s = 0;
  for (const [k, w] of v) { const x = w * (IDF.get(k) ?? 2); out.set(k, x); s += x * x; }
  s = Math.sqrt(s) || 1;
  for (const [k, x] of out) out.set(k, x / s);
  return out;
}

/** Lê o sentido: operação e papel mais prováveis, com confiança e os vizinhos que decidiram. */
export function lerSentido(texto, k = 7) {
  const banco = bancoDePrototipos();
  const q = normalizar(vetorDeSentido(texto));
  if (!q.size) return null;
  const sims = [];
  for (const it of banco) {
    let s = 0;
    for (const [f, x] of q) { const y = it.norma.get(f); if (y) s += x * y; }
    if (s > 0) sims.push([s, it]);
  }
  sims.sort((a, b) => b[0] - a[0]);
  const viz = sims.slice(0, k);
  if (!viz.length) return null;
  const votos = new Map();
  for (const [s, it] of viz) { const n = it.chave.split('.')[0]; votos.set(n, (votos.get(n) || 0) + s); }
  const tot = [...votos.values()].reduce((a, b) => a + b, 0);
  const [n, vn] = [...votos].sort((a, b) => b[1] - a[1])[0];
  const melhorPapel = viz.find(([, it]) => it.chave.startsWith(n + '.'))[1].chave;
  return { n, chave: melhorPapel, papel: melhorPapel.split('.')[1], confianca: Math.round((vn / tot) * 100) / 100, semelhanca: Math.round(viz[0][0] * 100) / 100, vizinhos: viz.slice(0, 3).map(([s, it]) => ({ texto: it.texto, chave: it.chave, s: Math.round(s * 100) / 100 })) };
}
