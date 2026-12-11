/**
 * Léxico grande: mais de 300 mil verbetes do português com classe gramatical e categoria de sentido.
 *
 * Fontes abertas: VERO (Hunspell pt-BR, LGPLv3/MPL) para os verbetes e OpenWordNet-PT
 * (CC BY-SA 4.0) para classe e sentido (as categorias do WordNet: noun.person, verb.motion...).
 * O arquivo fica fora do motor (lexico/lexico.txt) e é carregado uma vez com carregarLexico(texto).
 * Sem ele, o motor continua funcionando só com a biblioteca curada.
 *
 * analisarPalavra(w) acha a palavra mesmo flexionada: "correram" → correr (verbo), "lobas" → lobo,
 * "cavaleiros" → cavaleiro, "fiquei" → ficar, "luzes" → luz.
 */
import { IRREGULARES } from './conjugar.js';

const CLASSES = { V: 'verbo', N: 'substantivo', A: 'adjetivo', J: 'substantivo/adjetivo', R: 'advérbio', P: 'nome próprio' };

let LEX = null;
let SENTIDOS = [];
let NARR = [];
let POR_N3 = null;
let MUNDOS = [];
let STATS = null;
let IRREG = null;
const CACHE = new Map();

/** Rótulo em português de cada categoria de sentido do WordNet. */
export const SENTIDOS_PT = {
  'noun.person': 'pessoa', 'noun.animal': 'animal', 'noun.plant': 'planta', 'noun.artifact': 'objeto feito', 'noun.location': 'lugar',
  'noun.body': 'corpo', 'noun.food': 'comida', 'noun.group': 'grupo', 'noun.substance': 'matéria', 'noun.object': 'coisa natural',
  'noun.event': 'acontecimento', 'noun.act': 'ação', 'noun.time': 'tempo', 'noun.feeling': 'sentimento', 'noun.cognition': 'ideia',
  'noun.communication': 'comunicação', 'noun.attribute': 'qualidade', 'noun.state': 'estado', 'noun.phenomenon': 'fenômeno',
  'noun.possession': 'posse', 'noun.quantity': 'quantidade', 'noun.relation': 'relação', 'noun.shape': 'forma', 'noun.process': 'processo',
  'noun.motive': 'motivo', 'noun.Tops': 'geral',
  'verb.motion': 'movimento', 'verb.contact': 'contato', 'verb.communication': 'fala', 'verb.perception': 'percepção', 'verb.cognition': 'cognição',
  'verb.emotion': 'emoção', 'verb.change': 'mudança', 'verb.social': 'social', 'verb.possession': 'posse', 'verb.creation': 'criação',
  'verb.consumption': 'consumo', 'verb.body': 'corpo', 'verb.competition': 'conflito', 'verb.stative': 'estado', 'verb.weather': 'clima',
  'adj.all': 'qualidade', 'adj.pert': 'relativo a', 'adj.ppl': 'particípio', 'adv.all': 'modo',
};

/** Substantivo concreto → categoria e subtipo do catálogo do mundo. */
export const SENTIDO_PARA_MUNDO = {
  'noun.person': ['personagem', 'sem_nome'], 'noun.animal': ['criatura', 'selvagem'], 'noun.plant': ['natureza', 'planta'],
  'noun.artifact': ['objeto', 'ferramenta'], 'noun.location': ['lugar', 'regiao'], 'noun.body': ['corpo', 'parte'],
  'noun.food': ['objeto', 'comida'], 'noun.group': ['grupo', 'instituicao'], 'noun.substance': ['natureza', 'materia'],
  'noun.object': ['natureza', 'materia'], 'noun.event': ['evento', 'encontro'], 'noun.time': ['tempo', 'periodo'], 'noun.phenomenon': ['natureza', 'fenomeno'],
};

/** Verbo → função do narrador (pista fraca, só onde a biblioteca curada não achou nada). */
export const SENTIDO_PARA_FUNCAO = {
  'verb.perception': 'focalizar.percepcao', 'verb.cognition': 'interiorizar.pensamento', 'verb.emotion': 'interiorizar.emocao',
  'verb.motion': 'representar.movimento', 'verb.contact': 'representar.acao', 'verb.competition': 'representar.acao', 'verb.body': 'representar.gesto',
  'noun.feeling': 'interiorizar.emocao', 'verb.weather': 'descrever.cronografia',
};

/** Verbo → tipo de acontecimento, para verbos que não estão nas listas de acontecimentos. */
export const SENTIDO_PARA_EVENTO = {
  'verb.motion': 'movimento.deslocamento', 'verb.competition': 'conflito.combate', 'verb.contact': 'posse.manipulacao',
  'verb.change': 'mundo.mudanca', 'verb.social': 'relacao.social', 'verb.possession': 'posse.troca', 'verb.creation': 'posse.criacao',
  'verb.consumption': 'vida.consumo', 'verb.body': 'vida.corpo', 'verb.weather': 'mundo.natureza', 'verb.emotion': 'mente.sentimento',
};

/** Lê o arquivo do léxico. Devolve as estatísticas. */
export function carregarLexico(texto) {
  const lex = new Map();
  let classe = 'N';
  let prev = '';
  const porClasse = {};
  let comSentido = 0;
  let inferidos = 0;
  let comMundo = 0;
  let versao = 1;
  let comN3 = 0;
  let formasGeradas = 0;
  let formasTotal = 0;
  const linhas = String(texto).split('\n');
  for (const l of linhas) {
    if (!l) continue;
    if (l[0] === '#') {
      if (l.startsWith('#sentidos ')) SENTIDOS = l.slice(10).split(' ').map((s) => s.trim());
      if (l.startsWith('#mundo ')) MUNDOS = l.slice(7).split(' ').map((s) => s.trim());
      if (l.startsWith('#narrativa ')) NARR = l.slice(11).split(' ').map((s) => s.trim());
      if (l.startsWith('#lexico-motor-narrativo ')) versao = parseInt(l.split(' ')[1], 10) || 1;
      if (l.startsWith('#formas ')) formasGeradas = parseInt(l.slice(8), 10) || 0;
      if (l.startsWith('#formas_total ')) formasTotal = parseInt(l.slice(14), 10) || 0;
      continue;
    }
    if (l[0] === '@') { classe = l[1]; prev = ''; continue; }
    const tab = l.indexOf('\t');
    const corpo = tab < 0 ? l : l.slice(0, tab);
    const k = parseInt(corpo[0], 36);
    const w = prev.slice(0, k) + corpo.slice(1);
    prev = w;
    let s = null;
    let mu = null;
    let fl = '';
    let gen = '';
    let n3 = null;
    let n3f = false;
    if (tab >= 0) {
      const campos = l.slice(tab + 1).split('\t');
      // versão 2: flags de afixo, sentido, mundo; versão 1: sentido, mundo
      if (versao >= 2) fl = campos.shift() || '';
      if (campos[0]) { s = SENTIDOS[parseInt(campos[0], 16)] || null; comSentido++; }
      if (campos[1]) mu = MUNDOS[parseInt(campos[1], 16)] || null;
      if (campos[2]) gen = campos[2];
      if (campos[3]) { n3 = NARR[parseInt(campos[3], 16)] || null; if (n3) comN3++; if (campos[3].endsWith('!')) n3f = true; }
    }
    const inf = s && s.endsWith('~');
    if (inf) { s = s.slice(0, -1); inferidos++; }
    const chave = classe === 'P' ? w : w.toLowerCase();
    const ent = { c: classe, s, i: inf || undefined, f: fl || undefined, m: mu || undefined, g: gen || undefined, n: n3 || undefined, nf: n3f || undefined };
    const ja = lex.get(chave);
    if (!ja || classe === 'V') lex.set(chave, ent);
    else if (fl && ja.f !== fl) ja.f = (ja.f || '') + fl; // mesma grafia em duas classes: junta as flags
    if (mu) comMundo++;
    porClasse[classe] = (porClasse[classe] || 0) + 1;
  }
  LEX = lex;
  STATS = { verbetes: lex.size, porClasse, comSentido, sentidoPorDerivacao: inferidos, comLugarNoMundo: comMundo, formasGeradas, formasTotal: formasTotal || formasGeradas, comSubSubtipo: comN3, comGenero: [...lex.values()].filter((e) => e.g).length };
  POR_N3 = null;
  CACHE.clear();
  return STATS;
}

export const lexicoCarregado = () => !!LEX;
export const estatisticasLexico = () => STATS;
/** Para testes: esquece o léxico. */
export function descarregarLexico() { LEX = null; STATS = null; SFX = null; PFX = null; REL = null; VOC = null; CACHE.clear(); }

function irregulares() {
  if (IRREG) return IRREG;
  IRREG = new Map();
  for (const [lema, s] of Object.entries(IRREGULARES)) for (const f of s.split(' ')) if (!IRREG.has(f)) IRREG.set(f, lema);
  return IRREG;
}

// terminação flexionada → terminação do infinitivo
const VERB = [];
const add = (inf, lista) => { for (const s of lista.split(' ')) VERB.push([s, inf]); };
add('ar', 'o as a amos ais am ei aste ou astes aram ava avas ávamos áveis avam ara aras áramos áreis arei arás ará aremos areis arão aria arias aríamos aríeis ariam e es emos eis em asse asses ássemos ásseis assem ar ares armos ardes arem ando ado ada ados adas');
add('er', 'o es e emos eis em i este eu estes eram ia ias íamos íeis iam era eras êramos êreis erei erás erá eremos ereis erão eria erias eríamos eríeis eriam a as amos ais am esse esses êssemos êsseis essem er eres ermos erdes erem endo ido ida idos idas');
add('ir', 'o es e imos is em i iste iu istes iram ia ias íamos íeis iam ira iras íramos íreis irei irás irá iremos ireis irão iria irias iríamos iríeis iriam a as amos ais am isse isses íssemos ísseis issem ir ires irmos irdes irem indo ido ida idos idas');
// mudanças de grafia: fiquei → ficar, cheguei → chegar, comecei → começar, conheço → conhecer, fujo → fugir
const GRAFIA = [['quei', 'car'], ['que', 'car'], ['ques', 'car'], ['quem', 'car'], ['guei', 'gar'], ['gue', 'gar'], ['guem', 'gar'], ['cei', 'çar'], ['ce', 'çar'], ['cem', 'çar'], ['ço', 'cer'], ['ça', 'cer'], ['çam', 'cer'], ['jo', 'ger'], ['ja', 'ger'], ['jo', 'gir'], ['ja', 'gir']];
VERB.sort((a, b) => b[0].length - a[0].length);

const NOME = [
  ['ões', ['ão']], ['ães', ['ão']], ['ãos', ['ão']], ['ais', ['al']], ['éis', ['el', 'il']], ['eis', ['el', 'il']], ['óis', ['ol']], ['uis', ['ul']],
  ['is', ['il']], ['ns', ['m']], ['eses', ['ês']], ['zes', ['z']], ['res', ['r']], ['ses', ['s']], ['s', ['']],
];
const GENERO = [['ã', ['ão']], ['ora', ['or']], ['esa', ['ês']], ['ona', ['ão']], ['eia', ['eu']], ['a', ['o', 'e', '']]];
const GRAU = [['zinho', ['']], ['zinha', ['']], ['zão', ['']], ['inho', ['o', 'e', 'a', '']], ['inha', ['a', 'o', 'e', '']], ['íssimo', ['o', 'e', 'a']], ['íssima', ['a', 'o', 'e']], ['ão', ['o', 'a', '']], ['ona', ['a', 'o']]];

function tenta(w, regras, filtro) {
  for (const [suf, troca] of regras) {
    if (!w.endsWith(suf) || w.length - suf.length < 2) continue;
    const base = w.slice(0, -suf.length);
    for (const t of troca) {
      const cand = base + t;
      const e = LEX.get(cand);
      if (e && filtro(e)) return { lema: cand, e };
    }
  }
  return null;
}

const res = (lema, e, flexao, extra) => ({ ...(e.n ? { narrativa: e.n, ...(e.nf ? { narrativaForte: true } : {}) } : {}), ...(e.g ? { genero: e.g } : {}), lema, classe: CLASSES[e.c], codigo: e.c, sentido: e.s, rotulo: e.s ? SENTIDOS_PT[e.s] || e.s : null, inferido: !!e.i, mundo: e.m || (e.s && !e.i && SENTIDO_PARA_MUNDO[e.s] ? SENTIDO_PARA_MUNDO[e.s].join('.') : null), flexao, ...(extra || {}) });

// terminações de verbo que também são de nome ("luzes", "casa", "porta"): aí o nome ganha
const AMBIGUAS = new Set(['o', 'a', 'as', 'e', 'es', 'em', 'am', 'os', 'ar', 'er', 'ir', 'ara', 'era', 'ira', 'ada', 'ido', 'ida', 'ado', 'idas', 'ados', 'adas', 'idos', 'eis', 'ais', 'amos', 'emos']);

/**
 * Analisa uma palavra (com ou sem flexão). Devolve null se não achar.
 * @returns {{lema, classe, codigo, sentido, rotulo, inferido, flexao}|null}
 */
function analisarHeuristico(palavra) {
  if (!LEX || !palavra) return null;
  const orig = String(palavra);
  const w = orig.toLowerCase().replace(/-(se|me|te|lhe|lhes|nos|vos|o|a|os|as|lo|la|los|las|no|na)$/, '');
  if (/^[A-ZÀ-Ý]/.test(orig) && LEX.has(orig) && LEX.get(orig).c === 'P') return res(orig, LEX.get(orig), 'nome');
  const exato = LEX.get(w);
  if (exato && exato.c !== 'V') {
    // plural registrado como verbete ("espadas"): o singular costuma ter o sentido certo
    if (w.endsWith('s')) { const sing = tenta(w, NOME, (e) => e.c !== 'V' && e.c !== 'P' && (e.s || e.m)); if (sing && (sing.e.m || !exato.s)) return res(sing.lema, sing.e, 'plural'); }
    return res(w, exato, 'lema');
  }
  // verbo irregular
  const irr = irregulares().get(w);
  if (irr && LEX.has(irr)) return res(irr, LEX.get(irr), w === irr ? 'infinitivo' : 'conjugado');
  if (exato) return res(w, exato, 'infinitivo');
  // verbo regular
  const ehV = (e) => e.c === 'V';
  for (const [suf, inf] of GRAFIA) {
    if (w.endsWith(suf) && w.length > suf.length + 1) { const cand = w.slice(0, -suf.length) + inf; if (LEX.get(cand)?.c === 'V') return res(cand, LEX.get(cand), 'conjugado'); }
  }
  const naoV = (e) => e.c !== 'V' && e.c !== 'P';
  for (const [suf, inf] of VERB) {
    if (!w.endsWith(suf) || w.length - suf.length < 2) continue;
    const cand = w.slice(0, -suf.length) + inf;
    const e = LEX.get(cand);
    if (e && e.c === 'V') {
      if (AMBIGUAS.has(suf)) {
        const n = tenta(w, NOME, naoV) || tenta(w, GENERO, naoV) || (w.endsWith('s') ? tenta(w.slice(0, -1), GENERO, naoV) : null);
        if (n) return res(n.lema, n.e, 'plural', { tambemVerbo: cand });
      }
      return res(cand, e, 'conjugado');
    }
  }
  // nome: plural, gênero, grau (até dois passos)
  let r = tenta(w, NOME, naoV);
  if (r) return res(r.lema, r.e, 'plural');
  r = tenta(w, GENERO, naoV);
  if (r) return res(r.lema, r.e, 'feminino');
  for (const [suf] of NOME) {
    if (!w.endsWith(suf)) continue;
    const sing = tenta(w, [[suf, NOME.find((x) => x[0] === suf)[1]]], () => true);
    if (sing) break;
    for (const t of NOME.find((x) => x[0] === suf)[1]) {
      const r2 = tenta(w.slice(0, -suf.length) + t, GENERO, naoV) || tenta(w.slice(0, -suf.length) + t, GRAU, naoV);
      if (r2) return res(r2.lema, r2.e, 'flexionado');
    }
  }
  r = tenta(w, GRAU, naoV);
  if (r) return res(r.lema, r.e, 'grau');
  if (w.endsWith('mente') && w.length > 7) {
    const adj = LEX.get(w.slice(0, -5)) || LEX.get(w.slice(0, -6) + 'o');
    if (adj) return { lema: w, classe: 'advérbio', codigo: 'R', sentido: 'adv.all', rotulo: 'modo', inferido: true, flexao: 'derivado' };
  }
  return null;
}

/** Quantas palavras distintas o motor reconhece (verbetes + formas flexionadas estimadas). */
export function tamanhoDoLexico() {
  if (!STATS) return null;
  const v = STATS.porClasse.V || 0;
  const nomes = (STATS.porClasse.N || 0) + (STATS.porClasse.A || 0) + (STATS.porClasse.J || 0);
  return { ...STATS, formasEstimadas: STATS.verbetes + v * 60 + nomes * 2 };
}


/* ====================== morfologia pelas regras de afixo (Hunspell) ====================== */

let SFX = null; // Map add → regras
let PFX = null;
let MAX_SFX = 0;
let MAX_PFX = 0;
let NREGRAS = 0;

/** O que cada marca de afixo do VERO faz com a palavra. */
const FLAG = {
  A: ['flexão', 'plural'], B: ['flexão', 'plural'], C: ['flexão', 'plural'], D: ['flexão', 'gênero e número'], E: ['flexão', 'gênero, número e grau'],
  F: ['flexão', 'feminino'], G: ['flexão', 'gênero, número e grau'], H: ['grau', 'superlativo'], I: ['grau', 'superlativo'],
  J: ['derivação', 'advérbio em -mente', 'advérbio'], K: ['derivação', 'advérbio em -mente', 'advérbio'], L: ['flexão', 'particípio', 'adjetivo'],
  M: ['derivação', 'substantivo em -mento', 'substantivo'], N: ['derivação', 'adjetivo em -tório', 'adjetivo'],
  O: ['grau', 'diminutivo'], P: ['grau', 'diminutivo'], Q: ['grau', 'diminutivo'], R: ['grau', 'diminutivo'], S: ['grau', 'diminutivo'],
  T: ['grau', 'diminutivo'], U: ['grau', 'diminutivo'], 7: ['grau', 'diminutivo'], V: ['grau', 'aumentativo'], W: ['grau', 'aumentativo'], 6: ['grau', 'aumentativo'],
  X: ['derivação', 'substantivo em -idade', 'substantivo'], Y: ['derivação', 'adjetivo em -ante', 'adjetivo'],
  Z: ['derivação', 'substantivo em -ismo', 'substantivo'], 1: ['derivação', 'substantivo em -ismo', 'substantivo'],
  2: ['derivação', 'nome em -ista', 'substantivo/adjetivo'], 3: ['derivação', 'nome em -ista', 'substantivo/adjetivo'],
  4: ['derivação', 'adjetivo em -lógico', 'adjetivo'], 5: ['nome', 'estado brasileiro', 'nome próprio'], 8: ['nome', 'sigla', 'nome próprio'], 9: ['flexão', 'composição'],
  b: ['flexão', 'particípio', 'adjetivo'], j: ['derivação', 'nome em -dor', 'substantivo/adjetivo'],
  k: ['flexão', 'verbo com pronome'], m: ['flexão', 'verbo com pronome'], n: ['flexão', 'verbo com pronome'], o: ['flexão', 'verbo com pronome'],
  p: ['flexão', 'verbo com pronome'], q: ['flexão', 'verbo com pronome'], r: ['flexão', 'verbo com pronome'], s: ['flexão', 'verbo com pronome'], v: ['flexão', 'verbo com pronome'],
};
const CONJ = new Set('acdefghituw'.split(''));

/** Lê as regras de afixo (lexico/afixos.txt, o .aff do VERO). */
export function carregarAfixos(texto) {
  SFX = new Map(); PFX = new Map(); MAX_SFX = 0; MAX_PFX = 0; NREGRAS = 0;
  const cab = {};
  for (const l of String(texto).split('\n')) {
    if (!l || l[0] === '#') continue;
    const p = l.trim().split(/\s+/);
    if (p.length === 4 && /^[YN]$/.test(p[2])) { cab[p[0] + p[1]] = p[2] === 'Y'; continue; }
    if (p.length < 5) continue;
    const [tipo, flag, st, ad, cond] = p;
    const r = { flag, strip: st === '0' ? '' : st, add: ad === '0' ? '' : ad, cross: !!cab[tipo + flag] };
    try { r.cond = cond === '.' ? null : new RegExp(tipo === 'SFX' ? cond + '$' : '^' + cond, 'u'); } catch { continue; }
    const m = tipo === 'SFX' ? SFX : PFX;
    if (!m.has(r.add)) m.set(r.add, []);
    m.get(r.add).push(r);
    if (tipo === 'SFX') MAX_SFX = Math.max(MAX_SFX, r.add.length); else MAX_PFX = Math.max(MAX_PFX, r.add.length);
    NREGRAS++;
  }
  CACHE.clear();
  return { regras: NREGRAS };
}
export const afixosCarregados = () => !!SFX;

function sufixos(w, exigeCross) {
  const out = [];
  for (let L = Math.min(MAX_SFX, w.length - 1); L >= 0; L--) {
    const rs = SFX.get(L ? w.slice(-L) : '');
    if (!rs) continue;
    const base = w.slice(0, w.length - L);
    for (const r of rs) {
      if (exigeCross && !r.cross) continue;
      const stem = base + r.strip;
      if (r.cond && !r.cond.test(stem)) continue;
      const e = LEX.get(stem);
      if (e && e.f && e.f.includes(r.flag)) out.push({ lema: stem, e, flag: r.flag });
    }
  }
  return out;
}

/** Todas as análises possíveis de uma forma (pode ser mais de uma: "casa" é nome e verbo). */
export function analisesDaForma(palavra) {
  if (!LEX || !SFX) return [];
  const w = String(palavra).toLowerCase();
  const out = [];
  const e0 = LEX.get(w);
  if (e0) out.push({ lema: w, e: e0, flag: null });
  for (const a of sufixos(w, false)) out.push(a);
  for (let L = 1; L <= Math.min(MAX_PFX, w.length - 2); L++) {
    const rs = PFX.get(w.slice(0, L));
    if (!rs) continue;
    for (const r of rs) {
      const stem = r.strip + w.slice(L);
      if (r.cond && !r.cond.test(stem)) continue;
      const e = LEX.get(stem);
      if (e && e.f && e.f.includes(r.flag)) out.push({ lema: stem, e, flag: r.flag, prefixo: r.add });
      if (r.cross) for (const a of sufixos(stem, true)) if (a.e.f.includes(r.flag)) out.push({ ...a, prefixo: r.add });
    }
  }
  return out;
}

// terminações de cada tempo verbal (para dizer tempo e pessoa de uma forma conjugada e para conjugar)
const PESSOAS = ['1ª do singular', '2ª do singular', '3ª do singular', '1ª do plural', '2ª do plural', '3ª do plural'];
export const TEMPOS = {
  ar: { presente: 'o as a amos ais am', perfeito: 'ei aste ou amos astes aram', imperfeito: 'ava avas ava ávamos áveis avam', 'mais-que-perfeito': 'ara aras ara áramos áreis aram', futuro: 'arei arás ará aremos areis arão', 'futuro do pretérito': 'aria arias aria aríamos aríeis ariam', 'subjuntivo presente': 'e es e emos eis em', 'subjuntivo imperfeito': 'asse asses asse ássemos ásseis assem', 'infinitivo pessoal': 'ar ares ar armos ardes arem', gerúndio: 'ando', particípio: 'ado' },
  er: { presente: 'o es e emos eis em', perfeito: 'i este eu emos estes eram', imperfeito: 'ia ias ia íamos íeis iam', 'mais-que-perfeito': 'era eras era êramos êreis eram', futuro: 'erei erás erá eremos ereis erão', 'futuro do pretérito': 'eria erias eria eríamos eríeis eriam', 'subjuntivo presente': 'a as a amos ais am', 'subjuntivo imperfeito': 'esse esses esse êssemos êsseis essem', 'infinitivo pessoal': 'er eres er ermos erdes erem', gerúndio: 'endo', particípio: 'ido' },
  ir: { presente: 'o es e imos is em', perfeito: 'i iste iu imos istes iram', imperfeito: 'ia ias ia íamos íeis iam', 'mais-que-perfeito': 'ira iras ira íramos íreis iram', futuro: 'irei irás irá iremos ireis irão', 'futuro do pretérito': 'iria irias iria iríamos iríeis iriam', 'subjuntivo presente': 'a as a amos ais am', 'subjuntivo imperfeito': 'isse isses isse íssemos ísseis issem', 'infinitivo pessoal': 'ir ires ir irmos irdes irem', gerúndio: 'indo', particípio: 'ido' },
};
const desfaz = (s) => s.replace(/qu(?=[ei])/, 'c').replace(/gu(?=[ei])/, 'g').replace(/c(?=[ei])$/, 'ç').replace(/ç(?=[oa])/, 'c').replace(/j(?=[oa])/, 'g');

/** Tempo e pessoa de uma forma verbal (null se não souber). */
const IRREG_POS = [['presente', 0], ['presente', 2], ['presente', 5], ['perfeito', 0], ['perfeito', 2], ['perfeito', 5], ['imperfeito', 2], ['imperfeito', 5], ['mais-que-perfeito', 2], ['futuro do pretérito', 2], ['futuro do pretérito', 5], ['gerúndio', null], ['particípio', null], ['infinitivo', null], ['subjuntivo imperfeito', 2]];
const IRREG_POS14 = IRREG_POS.filter((_, j) => j !== 3);
const posDe = (lista) => (lista.length === 15 ? IRREG_POS : lista.length === 14 ? IRREG_POS14 : null);
export function tempoEPessoa(forma, lema) {
  const f = String(forma).toLowerCase().replace(/-.*$/, '');
  if (f === lema) return { tempo: 'infinitivo', pessoa: null };
  const irr = IRREGULARES[lema];
  if (irr) {
    const lista = irr.split(' ');
    const POS = posDe(lista);
    if (POS) {
      const ks = lista.map((x, j) => (x === f ? j : -1)).filter((j) => j >= 0 && POS[j]);
      const k = ks.find((j) => POS[j][1] === 2) ?? ks[0] ?? -1;
      if (k >= 0) { const [tempo, i] = POS[k]; return { tempo, pessoa: i == null ? null : PESSOAS[i], i: i ?? 2 }; }
    }
    // lista curta ou forma fora dela: tenta o paradigma regular ("subiu", "subiam")
  }
  const m = String(lema).match(/^(.*)(ar|er|ir)$/);
  if (!m) return null;
  const [, raiz, conj] = m;
  const raizes = (st) => [st, st.replace(/qu$/, 'c'), st.replace(/gu$/, 'g'), st.replace(/c$/, 'ç'), st.replace(/ç$/, 'c'), st.replace(/j$/, 'g')];
  for (const [tempo, s] of Object.entries(TEMPOS[conj])) {
    const lista = s.split(' ');
    // 3ª pessoa primeiro: na narração "olhava" é quase sempre ele ou ela
    const ordem = lista.length === 6 ? [2, 5, 0, 3, 1, 4] : [0];
    for (const i of ordem) {
      const suf = lista[i];
      if (!f.endsWith(suf)) continue;
      if (raizes(f.slice(0, f.length - suf.length)).includes(raiz)) return { tempo, pessoa: lista.length === 6 ? (lista[0] === lista[2] && i === 2 ? '1ª ou 3ª do singular' : PESSOAS[i]) : null, i };
    }
  }
  if (/(ada|ados|adas|ida|idos|idas)$/.test(f)) return { tempo: 'particípio', pessoa: null };
  return null;
}

/** Conjuga um verbo regular num tempo e pessoa (índice 0–5). Irregular conhecido: devolve null. */
export function conjugar(lema, tempo, i = 2) {
  const m = String(lema).match(/^(.*)(ar|er|ir)$/);
  if (IRREGULARES[lema]) {
    const lista = IRREGULARES[lema].split(' ');
    const POS = posDe(lista);
    if (!POS) return null;
    const k = POS.findIndex(([t, p]) => t === tempo && (p === null || p === i));
    return k >= 0 ? lista[k] : null;
  }
  if (!m) return null;
  const [, raiz, conj] = m;
  const lista = (TEMPOS[conj][tempo] || '').split(' ');
  if (!lista[0]) return null;
  const suf = lista.length === 6 ? lista[i] : lista[0];
  let r = raiz;
  if (conj === 'ar' && /^[eé]/.test(suf)) r = r.replace(/c$/, 'qu').replace(/g$/, 'gu').replace(/ç$/, 'c');
  if (conj !== 'ar' && /^[oa]/.test(suf)) r = r.replace(/c$/, 'ç').replace(/g$/, 'j');
  return r + suf;
}

/** Plural simples de um nome (para trocar "espadas" por "lâminas"). */
export function pluralizar(w) {
  if (/ão$/.test(w)) return w.replace(/ão$/, 'ões');
  if (/[rzs]$/.test(w) && !/[ê]s$/.test(w)) return /s$/.test(w) ? w : w + 'es';
  if (/al$/.test(w)) return w.replace(/al$/, 'ais');
  if (/el$/.test(w)) return w.replace(/el$/, 'éis');
  if (/ol$/.test(w)) return w.replace(/ol$/, 'óis');
  if (/il$/.test(w)) return w.replace(/il$/, 'is');
  if (/m$/.test(w)) return w.replace(/m$/, 'ns');
  return w + 's';
}

/** Gera as formas de uma palavra pelas regras de afixo (todas as conjugações, plurais, graus...). */
export function gerarFormas(lema, limite = 400) {
  if (!LEX || !SFX) return [];
  const e = LEX.get(lema);
  if (!e || !e.f) return [lema];
  const out = new Set([lema]);
  for (const rs of SFX.values()) {
    for (const r of rs) {
      if (!e.f.includes(r.flag)) continue;
      if (r.strip && !lema.endsWith(r.strip)) continue;
      if (r.cond && !r.cond.test(lema)) continue;
      out.add(lema.slice(0, lema.length - r.strip.length) + r.add);
      if (out.size >= limite) return [...out];
    }
  }
  return [...out];
}

const ORDEM_CLASSE = { V: 1, N: 2, J: 2, A: 3, R: 4, P: 5 };
function escolher(w, as) {
  // prefere: forma de dicionário, depois flexão sem derivação, depois a de sentido conhecido
  const pluralDe = (a) => a.flag && 'ABCDEG'.includes(a.flag) && w.endsWith('s') && !a.lema.endsWith('s');
  const temPlural = as.some(pluralDe);
  const peso = (a) => {
    let p = (a.flag === null ? 0 : 10) + (a.prefixo ? 5 : 0) + (a.flag && FLAG[a.flag] && FLAG[a.flag][0] === 'derivação' ? 4 : 0) + (a.e.s ? 0 : 1) + (a.e.c === 'P' ? 3 : 0);
    if (a.flag === null && temPlural && w.endsWith('s')) p += 12; // "espadas": o singular "espada" explica melhor
    if (a.flag && CONJ.has(a.flag)) { const tp = tempoEPessoa(w, a.lema); if (!tp || /2ª/.test(tp.pessoa || '')) p += 8; else if (/subjuntivo/.test(tp.tempo)) p += 3; }
    return p;
  };
  return [...as].sort((a, b) => peso(a) - peso(b) || ORDEM_CLASSE[a.e.c] - ORDEM_CLASSE[b.e.c])[0];
}

function descrever(w, a, todas) {
  const info = a.flag ? FLAG[a.flag] : null;
  const ehConj = a.flag && (CONJ.has(a.flag) || (a.flag >= '\uE000' && a.e.c === 'V'));
  let classe = CLASSES[a.e.c];
  if (info && info[2]) classe = info[2];
  if (ehConj || (a.flag && FLAG[a.flag] && FLAG[a.flag][1] === 'verbo com pronome')) classe = 'verbo';
  const flexao = a.flag === null ? (a.e.c === 'V' ? 'infinitivo' : 'lema') : ehConj || FLAG[a.flag]?.[1] === 'verbo com pronome' ? 'conjugado' : info ? info[1] : 'flexionado';
  const tp = classe === 'verbo' ? tempoEPessoa(w, a.lema) : null;
  const traços = {};
  if (tp) { traços.tempo = tp.tempo; if (tp.pessoa) traços.pessoa = tp.pessoa; }
  if (classe !== 'verbo') {
    if (/s$/.test(w) && !/s$/.test(a.lema)) traços.numero = 'plural';
    if (/(a|as|ã|ãs|ora|oras|esa|esas)$/.test(w) && !/(a|ã)$/.test(a.lema)) traços.genero = 'feminino';
    if (info && info[0] === 'grau') traços.grau = info[1];
  }
  if (a.prefixo) traços.prefixo = a.prefixo.replace(/-$/, '');
  // adjetivo registrado no feminino ("cansada"): a forma de dicionário é a masculina
  let lemaFinal = a.lema;
  if (/adjetivo/.test(classe) && /a$/.test(a.lema)) {
    const masc = a.lema.replace(/a$/, 'o');
    const em = LEX.get(masc);
    if (em && (em.c === 'A' || em.c === 'J')) { lemaFinal = masc; traços.genero = 'feminino'; }
  }
  const outras = todas.filter((x) => x !== a && (x.lema !== a.lema || x.e.c !== a.e.c)).map((x) => `${x.lema} (${CLASSES[x.e.c]})`);
  const eFinal = lemaFinal !== a.lema ? LEX.get(lemaFinal) : a.e;
  const r = res(lemaFinal, { ...eFinal, s: eFinal.s || a.e.s }, flexao, { ...(Object.keys(traços).length ? { traços } : {}), ...(outras.length ? { outras: [...new Set(outras)].slice(0, 4) } : {}) });
  r.classe = classe;
  if (classe === 'verbo') r.codigo = 'V';
  if (classe === 'advérbio') r.codigo = 'R';
  if (a.e.c === 'V' && classe !== 'verbo') r.codigo = classe === 'adjetivo' ? 'A' : classe === 'substantivo' ? 'N' : 'J';
  const comoVerbo = todas.find((x) => x.e.c === 'V' && x !== a);
  if (comoVerbo && classe !== 'verbo') r.tambemVerbo = comoVerbo.lema;
  return r;
}

/* ---------- pronome átono colado ao verbo (ênclise e mesóclise) ---------- */
const CLUS_RE = '(no-l[oa]s?|vo-l[oa]s?|se-(?:me|te|lhes|lhe|nos|vos)|lh[oa]s?|lhes|lhe|m[oa]s?|t[oa]s?|l[oa]s?|n[oa]s?|me|te|se|nos|vos|[oa]s?)';
const RE_MESO = new RegExp(`^(.+?)-${CLUS_RE}-(ei|ás|á|emos|eis|ão|ia|ias|íamos|íeis|iam)$`);
const RE_ENCL = new RegExp(`^(.+?)-${CLUS_RE}$`);
const SEM_ACENTO = { á: 'a', ê: 'e', ô: 'o', â: 'a' };
const tira = (s) => s.replace(/[áêôâ]$/, (c) => SEM_ACENTO[c]);
const FUNCAO_PRON = (c) => (/^(lhe|lhes)$/.test(c) ? 'objeto indireto' : /^(l|n)?[oa]s?$/.test(c) ? 'objeto direto' : /^(se|me|te|nos|vos)$/.test(c) ? 'reflexivo ou objeto' : 'objeto direto e indireto juntos');
function verboDe(base) {
  const as = analisesDaForma(base).filter((a) => a.e.c === 'V' && (a.flag === null || CONJ.has(a.flag) || a.flag >= '\uE000'));
  if (!as.length) return null;
  const a = escolher(base, as);
  const r = descrever(base, a, as);
  return r.classe === 'verbo' ? r : null;
}
function analisarComPronome(w) {
  let m = w.match(RE_MESO);
  if (m) {
    const [, st, clus, fim] = m;
    const raiz = /^l[oa]s?$/.test(clus) ? tira(st) + 'r' : st;
    const r = verboDe(raiz + fim);
    if (r) return { ...r, flexao: 'conjugado com pronome', traços: { ...(r.traços || {}), pronome: clus, funcaoPronome: FUNCAO_PRON(clus), colocacao: 'mesóclise' } };
  }
  m = w.match(RE_ENCL);
  if (!m) return null;
  const [, st, clus] = m;
  let cands = [st];
  if (/^l[oa]s?$/.test(clus)) cands = [tira(st) + 'r', st + 's', tira(st) + 'z', st.replace(/ô$/, 'ôs'), st.replace(/ô$/, 'ôr'), st + 'r'];
  else if (/^n[oa]s?$/.test(clus) && /(m|ão|õe)$/.test(st)) cands = [st];
  else if (clus === 'nos' && /mo$/.test(st)) cands = [st + 's', st];
  for (const b of cands) {
    const r = verboDe(b);
    if (r) return { ...r, flexao: 'conjugado com pronome', traços: { ...(r.traços || {}), pronome: clus, funcaoPronome: FUNCAO_PRON(clus), colocacao: 'ênclise' } };
  }
  return null;
}

/**
 * Analisa uma palavra (com ou sem flexão). Usa as regras de afixo quando carregadas
 * (reconhece mais de 10 milhões de formas) e, sem elas, regras aproximadas.
 * @returns {{lema, classe, codigo, sentido, rotulo, inferido, mundo, flexao, traços?, outras?, tambemVerbo?}|null}
 */
export function analisarPalavra(palavra) {
  if (!LEX || !palavra) return null;
  const chave = String(palavra);
  if (CACHE.has(chave)) return CACHE.get(chave);
  let r = null;
  if (SFX) {
    if (/^[A-ZÀ-Ý]/.test(chave) && LEX.get(chave)?.c === 'P') r = res(chave, LEX.get(chave), 'nome');
    else {
      const w = chave.toLowerCase();
      let as = analisesDaForma(w);
      // verbo com pronome colado: a análise com o pronome diz tempo, pessoa e função do pronome
      if (w.includes('-') && (!as.length || as.every((x) => x.e.c !== 'V' || x.flag === null || !CONJ.has(x.flag)))) {
        const rp = analisarComPronome(w);
        if (rp) { CACHE.set(chave, rp); return rp; }
      } else if (w.includes('-') && as.length) {
        const rp = analisarComPronome(w);
        if (rp) { CACHE.set(chave, rp); return rp; }
      }
      // pronome colado que o dicionário não prevê: "esgueirou-se"
      if (!as.length && w.includes('-')) as = analisesDaForma(w.replace(/-(se|me|te|lhe|lhes|nos|vos|o|a|os|as|lo|la|los|las|no|na)$/, ''));
      if (as.length) {
        const a = escolher(w, as);
        r = descrever(w, a, as);
        // particípio/flexão de verbo cujo sentido está no infinitivo
        if (!r.sentido && a.e.c === 'V') r.sentido = a.e.s || null;
      }
    }
  }
  if (!r) r = analisarHeuristico(chave);
  // verbo na 2ª pessoa é raro na narração: se as regras aproximadas acham um nome ("vermelhas"), fica o nome
  else if (r.classe === 'verbo' && r.traços && /2ª/.test(r.traços.pessoa || '')) {
    const h = analisarHeuristico(chave);
    if (h && h.classe !== 'verbo') r = h;
  }
  if (CACHE.size > 50000) CACHE.clear();
  CACHE.set(chave, r);
  return r;
}

/* ====================== relações de sentido (OpenWordNet-PT) ====================== */

let REL = null;
let VOC = null;
let RSTATS = null;
const NOMES_REL = { S: 'sinônimos', A: 'antônimos', G: 'mais gerais', E: 'mais específicos', P: 'partes', T: 'faz parte de', M: 'grupo de que faz parte', N: 'membros', C: 'causa ou implica', V: 'parecidos', X: 'sentidos' };
export { NOMES_REL };

/** Lê lexico/relacoes.txt. */
export function carregarRelacoes(texto) {
  const L = String(texto).split('\n');
  let i = 0;
  while (i < L.length && !L[i].startsWith('#palavras ')) i++;
  const n = parseInt(L[i].split(' ')[1], 10);
  VOC = L.slice(i + 1, i + 1 + n);
  i += 1 + n;
  REL = new Map();
  let total = 0;
  for (let k = i + 1; k < L.length; k++) {
    const l = L[k];
    if (!l) continue;
    const c = l.split('\t');
    REL.set(VOC[parseInt(c[0], 36)], c.slice(1));
    total += c.length - 1;
  }
  RSTATS = { palavras: REL.size, vocabulario: VOC.length };
  return RSTATS;
}
export const relacoesCarregadas = () => !!REL;
export const estatisticasRelacoes = () => RSTATS;

/** Relações de uma palavra (aceita forma flexionada). */
export function relacoesDe(palavra) {
  if (!REL) return null;
  let w = String(palavra).toLowerCase();
  if (!REL.has(w)) { const a = analisarPalavra(palavra); if (a && REL.has(a.lema)) w = a.lema; else return null; }
  const out = { lema: w };
  for (const campo of REL.get(w)) {
    const k = campo[0];
    const v = campo.slice(2);
    out[k] = k === 'X' ? v.split(',') : v.split(',').map((x) => VOC[parseInt(x, 36)]);
  }
  return out;
}

/**
 * Troca uma palavra por outra mantendo a flexão: "andou" + "cambalear" → "cambaleou";
 * "espadas" + "lâmina" → "lâminas". Devolve null se não souber flexionar.
 */
export function flexionarComo(formaOriginal, novoLema) {
  const a = analisarPalavra(formaOriginal);
  if (!a) return novoLema;
  if (a.classe === 'verbo') {
    if (!a.traços || !a.traços.tempo) return a.flexao === 'infinitivo' ? novoLema : null;
    if (a.traços.tempo === 'infinitivo') return novoLema;
    const tp = tempoEPessoa(formaOriginal, a.lema);
    if (!tp) return null;
    return conjugar(novoLema, tp.tempo, tp.i ?? 2);
  }
  let w = novoLema;
  if (a.traços && a.traços.genero === 'feminino' && /o$/.test(w)) w = w.replace(/o$/, 'a');
  if (a.traços && a.traços.numero === 'plural') w = pluralizar(w);
  return w;
}


/** Palavras (forma de dicionário) de um sub-subtipo, para sugerir ("descrever.sensorial.cheiro" → aroma, odor...). */
export function palavrasDe(chave3, n = 12) {
  if (!LEX) return [];
  if (!POR_N3) {
    POR_N3 = new Map();
    for (const [w, e] of LEX) if (e.n && !e.i && /^[a-zà-ÿ]+$/.test(w)) { if (!POR_N3.has(e.n)) POR_N3.set(e.n, []); POR_N3.get(e.n).push(w); }
  }
  const l = POR_N3.get(chave3) || [];
  // estável, mas variado: espalha pela lista
  const out = [];
  const passo = Math.max(1, Math.floor(l.length / n));
  for (let k = 0; k < l.length && out.length < n; k += passo) out.push(l[k]);
  return out;
}

// artigos e determinantes nas duas formas de gênero
const PAR_GENERO = { o: 'a', os: 'as', um: 'uma', uns: 'umas', do: 'da', dos: 'das', no: 'na', nos: 'nas', pelo: 'pela', pelos: 'pelas', ao: 'à', aos: 'às', este: 'esta', estes: 'estas', esse: 'essa', esses: 'essas', aquele: 'aquela', aqueles: 'aquelas', seu: 'sua', seus: 'suas', meu: 'minha', meus: 'minhas', teu: 'tua', teus: 'tuas', nosso: 'nossa', nossos: 'nossas', dele: 'dele', num: 'numa', dum: 'duma' };
const GENERO_INV = Object.fromEntries(Object.entries(PAR_GENERO).flatMap(([m, f]) => [[m, f], [f, m]]));

/** Gênero de um substantivo ("m", "f" ou null), pela forma de dicionário. */
export function generoDe(palavra) {
  const a = analisarPalavra(palavra);
  if (!a) return null;
  if (a.genero) return a.traços && a.traços.genero === 'feminino' && a.genero === 'm' ? 'f' : a.genero;
  return null;
}

/**
 * Troca uma palavra dentro de um texto acertando o artigo antes dela ("a espada" → "o florete").
 * Devolve o texto novo, ou null se a palavra não estiver lá.
 */
export function trocarComConcordancia(texto, de, para) {
  const re = new RegExp(`(^|[^\\p{L}])(${de.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(?![\\p{L}])`, 'u');
  const m = re.exec(texto);
  if (!m) return null;
  const ini = m.index + m[1].length;
  let antes = texto.slice(0, ini);
  const gDe = generoDe(de), gPara = generoDe(para);
  if (gDe && gPara && gDe !== gPara) {
    antes = antes.replace(/([\p{L}]+)(\s+)$/u, (t, art, esp) => {
      const low = art.toLowerCase();
      const novo = GENERO_INV[low];
      if (!novo) return t;
      const caixa = /^[A-ZÀ-Ý]/.test(art) ? novo.charAt(0).toUpperCase() + novo.slice(1) : novo;
      return caixa + esp;
    });
  }
  const casado = /^[A-ZÀ-Ý]/.test(de) ? para.charAt(0).toUpperCase() + para.slice(1) : para;
  return antes + casado + texto.slice(ini + de.length);
}

/** Percorre os verbetes carregados: [palavra, {classe, sentido, mundo, genero, narrativa, inferido}] (para montar catálogos). */
export function* entradasDoLexico() {
  if (!LEX) return;
  for (const [w, e] of LEX) yield [w, { classe: e.c, sentido: e.s || null, mundo: e.m || null, genero: e.g || null, narrativa: e.n || null, inferido: !!e.i }];
}
