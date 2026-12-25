/**
 * Qualidade do texto (v1.7): medidas objetivas comparadas a uma faixa de prosa humana.
 *
 * A faixa vem de trechos de 5.000 palavras de romances brasileiros em domínio público
 * (José de Alencar, "O Guarani"; Machado de Assis, "Memórias Póstumas de Brás Cubas"),
 * medidos com estas mesmas funções (tools/faixa-humana.mjs). Só números: nenhum texto
 * desses livros está no motor.
 *
 * Nota de 0 a 100 = média das medidas, cada uma valendo 1 dentro da faixa humana e caindo
 * até 0 conforme se afasta dela; erros de forma e de continuidade descontam à parte.
 */

import { criticar } from './criticos.js';

const PALAVRA = /[\p{L}]+(?:-[\p{L}]+)*/gu;
const VAZIAS = new Set(('a o as os um uma uns umas de da do das dos em na no nas nos por pela pelo pelas pelos para pra com sem sob sobre entre até ' +
  'e ou mas que se como quando onde porque pois já não nem mais menos muito pouco tão também só ainda então lá ali aqui aí ' +
  'ele ela eles elas eu tu você vocês nós me te lhe lhes nos vos seu sua seus suas meu minha meus minhas teu tua dele dela deles delas ' +
  'isso isto aquilo esse essa este esta aquele aquela era foi ser estar estava está tinha ter há havia é são ao aos à às num numa').split(' '));

export function palavras(texto) {
  return (String(texto).toLowerCase().match(PALAVRA) || []);
}

export function frasesDe(texto) {
  return String(texto)
    .replace(/\r/g, '')
    .split(/(?<=[.!?…])\s+(?![—–]\s*\p{Ll})|\n+/u)
    .map((f) => f.replace(/^[\s—–-]+/, '').trim())
    .filter((f) => /\p{L}/u.test(f));
}

/** % de 4-gramas que aparecem mais de uma vez (contando as repetições). */
export function repeticao(ws, n = 4) {
  const m = new Map();
  for (let i = 0; i + n <= ws.length; i++) { const k = ws.slice(i, i + n).join(' '); m.set(k, (m.get(k) || 0) + 1); }
  let rep = 0, tot = 0;
  for (const v of m.values()) { tot += v; if (v > 1) rep += v - 1; }
  return tot ? (100 * rep) / tot : 0;
}

/** Diversidade lexical estável ao tamanho: média de tipos/ocorrências em janelas de 500 palavras. */
export function mattr(ws, janela = 500) {
  if (ws.length <= janela) return new Set(ws).size / Math.max(1, ws.length);
  let soma = 0, n = 0;
  const conta = new Map();
  for (let i = 0; i < ws.length; i++) {
    conta.set(ws[i], (conta.get(ws[i]) || 0) + 1);
    if (i >= janela) { const s = ws[i - janela]; const v = conta.get(s) - 1; if (v) conta.set(s, v); else conta.delete(s); }
    if (i >= janela - 1) { soma += conta.size / janela; n++; }
  }
  return soma / n;
}

/** Medidas de um texto. */
export function medirTexto(texto) {
  const ws = palavras(texto);
  const fs = frasesDe(texto);
  const tam = fs.map((f) => (f.match(PALAVRA) || []).length).filter((x) => x > 0);
  const media = tam.reduce((a, b) => a + b, 0) / Math.max(1, tam.length);
  const dp = Math.sqrt(tam.reduce((a, b) => a + (b - media) ** 2, 0) / Math.max(1, tam.length));
  // começos de frase: duas primeiras palavras
  const inicio = new Map();
  for (const f of fs) { const k = (f.toLowerCase().match(PALAVRA) || []).slice(0, 2).join(' '); if (k) inicio.set(k, (inicio.get(k) || 0) + 1); }
  const inicioMax = Math.max(0, ...inicio.values());
  const inicioRep = fs.length ? (100 * [...inicio.values()].reduce((a, v) => a + (v > 1 ? v - 1 : 0), 0)) / fs.length : 0;
  // eco: a mesma palavra de conteúdo nas 2 frases seguintes
  let eco = 0, conteudo = 0;
  const conjuntos = fs.map((f) => new Set((f.toLowerCase().match(PALAVRA) || []).filter((w) => w.length > 3 && !VAZIAS.has(w))));
  for (let i = 0; i < conjuntos.length; i++) {
    for (const w of conjuntos[i]) { conteudo++; if (conjuntos[i + 1]?.has(w) || conjuntos[i + 2]?.has(w)) eco++; }
  }
  // nomes próprios no meio da frase, por 100 palavras
  let nomes = 0;
  for (const f of fs) { const t = f.match(PALAVRA) || []; for (let i = 1; i < t.length; i++) if (/^\p{Lu}/u.test(t[i])) nomes++; }
  // frases de diálogo
  const linhas = String(texto).split('\n').filter((l) => l.trim());
  const fala = linhas.filter((l) => /^\s*(—|–|--|-)/.test(l)).length;
  // palavra mais frequente de conteúdo (em % das palavras de conteúdo)
  const freq = new Map();
  for (const w of ws) if (w.length > 3 && !VAZIAS.has(w)) freq.set(w, (freq.get(w) || 0) + 1);
  const totC = [...freq.values()].reduce((a, b) => a + b, 0);
  const topo = [...freq.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10);
  const topo10 = totC ? (100 * topo.reduce((a, [, v]) => a + v, 0)) / totC : 0;
  return {
    palavras: ws.length,
    frases: fs.length,
    rep4: +repeticao(ws, 4).toFixed(2),
    rep3: +repeticao(ws, 3).toFixed(2),
    mattr: +mattr(ws).toFixed(4),
    tamMedio: +media.toFixed(2),
    tamVariacao: +(dp / Math.max(1, media)).toFixed(3),
    inicioRep: +inicioRep.toFixed(2),
    inicioMax,
    eco: +(conteudo ? (100 * eco) / conteudo : 0).toFixed(2),
    nomes: +((100 * nomes) / Math.max(1, ws.length)).toFixed(2),
    fala: +((100 * fala) / Math.max(1, linhas.length)).toFixed(1),
    topo10: +topo10.toFixed(2),
    palavrasTopo: topo.map(([w, v]) => `${w} ${v}`),
  };
}

/**
 * Faixa humana: percentis 10 e 90 de cada medida em trechos de 5.000 palavras
 * (O Guarani vol. 2 e Memórias Póstumas; tools/faixa-humana.mjs). Gerada uma vez; só números.
 */
export const FAIXA_HUMANA = {"rep4":[0.16,0.91],"rep3":[1.19,2.98],"mattr":[0.5589,0.5914],"tamMedio":[13.63,19.83],"tamVariacao":[0.734,0.933],"inicioRep":[8.05,19.19],"inicioMax":[4,14],"eco":[3.31,5.22],"nomes":[1.97,3.91],"topo10":[5.17,10.06],"fala":[15.8,44.2]};

/** Quanto cada medida pesa e qual é a tolerância de leitura (fora da faixa, quanto até zerar). */
export const MEDIDAS = {
  rep4: { peso: 3, nome: 'trechos de 4 palavras repetidos', menorMelhor: true },
  rep3: { peso: 1, nome: 'trechos de 3 palavras repetidos', menorMelhor: true },
  mattr: { peso: 2, nome: 'variedade de vocabulário' },
  tamMedio: { peso: 1, nome: 'tamanho médio das frases' },
  tamVariacao: { peso: 1, nome: 'variação no tamanho das frases' },
  inicioRep: { peso: 1, nome: 'frases começando igual', menorMelhor: true },
  eco: { peso: 1, nome: 'palavras ecoando em frases vizinhas', menorMelhor: true },
  nomes: { peso: 1, nome: 'nomes próprios repetidos' },
  topo10: { peso: 1, nome: 'peso das 10 palavras mais usadas', menorMelhor: true },
};

/** Erros de forma que nenhum texto bom deveria ter. */
export function errosDeForma(texto) {
  const t = String(texto);
  const achar = (re, nome) => { const m = t.match(re) || []; return m.length ? [{ nome, n: m.length, exemplo: m[0] }] : []; };
  return [
    ...achar(/\b(em|de|por) (o|a|os|as) (?=\p{L})/giu, 'contração faltando (em o → no, de a → da)'),
    ...achar(/\b(\p{L}{3,}) \1\b/giu, 'palavra repetida colada'),
    ...(() => { // maiúscula depois de vírgula só conta se a palavra aparece minúscula em outro ponto (não é nome próprio)
      const min = new Set((t.match(/(?<![\p{L}])\p{Ll}[\p{L}]*/gu) || []));
      const nomes = new Set((t.match(/(?<=\p{Ll} )\p{Lu}\p{Ll}+/gu) || [])); /* MN-G09: maiúscula no meio da frase, depois de minúscula, é nome ("Severo" o nome × "severo" o adjetivo) */
      const m = [...t.matchAll(/, (\p{Lu}\p{Ll}+)/gu)].filter((x) => min.has(x[1].toLowerCase()) && !nomes.has(x[1]));
      return m.length ? [{ nome: 'maiúscula depois de vírgula', n: m.length, exemplo: m[0][0] }] : [];
    })(),
    ...achar(/\s[,.;:!?]/g, 'espaço antes de pontuação'),
    ...achar(/[,;] *[.!?]/g, 'pontuação dupla'),
    ...achar(/\.\s*—\s*\p{Ll}+ \p{Lu}/gu, 'ponto antes do verbo de fala'),
    ...achar(/ {2,}/g, 'espaço duplo'),
    ...achar(/\b(devagar|com cuidado|em silêncio)\b[^.]{0,40}\b\1\b/gu, 'mesmo advérbio duas vezes na frase'),
  ];
}

function nota1(v, [lo, hi], menorMelhor) {
  if (v >= lo && v <= hi) return 1;
  const larg = Math.max(hi - lo, Math.abs(hi) * 0.15, 1e-6);
  if (menorMelhor && v < lo) return 1; // repetir menos que os humanos não é defeito
  const dist = v < lo ? lo - v : v - hi;
  return Math.max(0, 1 - dist / (2 * larg));
}

/**
 * Nota de qualidade de 0 a 100.
 * @param texto o capítulo
 * @param extras { avisosContinuidade?: number, semCriticos?: boolean, pesos?: { medida: peso } }
 */
export function avaliarQualidade(texto, extras = {}) {
  const m = medirTexto(texto);
  const itens = [];
  let soma = 0, pesos = 0;
  for (const [k, cfg] of Object.entries(MEDIDAS)) {
    const faixa = FAIXA_HUMANA[k];
    const n = nota1(m[k], faixa, cfg.menorMelhor);
    itens.push({ medida: k, nome: cfg.nome, valor: m[k], faixa, nota: +(n * 100).toFixed(0) });
    const pk = extras.pesos?.[k] ?? cfg.peso; /* v5.43 · P11-F-01: pesos revistos com prosa humana, só quando pedidos */ soma += n * pk; pesos += pk;
  }
  const base = (100 * soma) / pesos;
  const erros = errosDeForma(texto);
  const nErros = erros.reduce((a, e) => a + e.n, 0);
  const avisos = extras.avisosContinuidade || 0;
  // v2.6 · 4.4: os críticos (concordância, diálogo, descrição) também descontam; erro grave limita a nota —
  // diversidade e pontuação não compensam um texto com erro de concordância ou diálogo sem resposta
  const cr = extras.semCriticos ? { graves: 0, medias: 0, leves: 0, ocorrencias: [], porCodigo: {} } : criticar(texto);
  const porMil = (1000 * (nErros + 3 * avisos + 3 * cr.graves + cr.medias + 0.3 * cr.leves)) / Math.max(1, m.palavras);
  const desconto = Math.min(60, porMil * 10); // 1 erro a cada 1.000 palavras tira 10 pontos
  let nota = Math.max(0, base - desconto);
  const teto = cr.graves || avisos ? Math.max(40, 90 - 5 * cr.graves - 5 * avisos) : 100;
  nota = Math.min(nota, teto);
  return { nota: +nota.toFixed(1), base: +base.toFixed(1), desconto: +desconto.toFixed(1), teto, medidas: m, itens, erros, avisos, criticos: { porCodigo: cr.porCodigo, graves: cr.graves, medias: cr.medias, leves: cr.leves, exemplos: cr.ocorrencias.slice(0, 12) } };
}
