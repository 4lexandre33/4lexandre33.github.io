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
let MUNDOS = [];
let STATS = null;
let IRREG = null;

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
  const linhas = String(texto).split('\n');
  for (const l of linhas) {
    if (!l) continue;
    if (l[0] === '#') {
      if (l.startsWith('#sentidos ')) SENTIDOS = l.slice(10).split(' ').map((s) => s.trim());
      if (l.startsWith('#mundo ')) MUNDOS = l.slice(7).split(' ').map((s) => s.trim());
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
    if (tab >= 0) {
      const campos = l.slice(tab + 1).split('\t');
      if (campos[0]) { s = SENTIDOS[parseInt(campos[0], 16)] || null; comSentido++; }
      if (campos[1]) mu = MUNDOS[parseInt(campos[1], 16)] || null;
    }
    const inf = s && s.endsWith('~');
    if (inf) { s = s.slice(0, -1); inferidos++; }
    const chave = classe === 'P' ? w : w.toLowerCase();
    if (!lex.has(chave) || classe === 'V') lex.set(chave, mu ? { c: classe, s, i: inf || undefined, m: mu } : { c: classe, s, i: inf || undefined });
    if (mu) comMundo++;
    porClasse[classe] = (porClasse[classe] || 0) + 1;
  }
  LEX = lex;
  STATS = { verbetes: lex.size, porClasse, comSentido, sentidoPorDerivacao: inferidos, comLugarNoMundo: comMundo };
  return STATS;
}

export const lexicoCarregado = () => !!LEX;
export const estatisticasLexico = () => STATS;
/** Para testes: esquece o léxico. */
export function descarregarLexico() { LEX = null; STATS = null; }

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
const GRAU = [['zinho', ['']], ['zinha', ['']], ['inho', ['o', 'e', '']], ['inha', ['a', 'o']], ['íssimo', ['o', 'e']], ['íssima', ['a', 'o']], ['ão', ['o', 'a', '']], ['ona', ['a', 'o']]];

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

const res = (lema, e, flexao, extra) => ({ lema, classe: CLASSES[e.c], codigo: e.c, sentido: e.s, rotulo: e.s ? SENTIDOS_PT[e.s] || e.s : null, inferido: !!e.i, mundo: e.m || (e.s && !e.i && SENTIDO_PARA_MUNDO[e.s] ? SENTIDO_PARA_MUNDO[e.s].join('.') : null), flexao, ...(extra || {}) });

// terminações de verbo que também são de nome ("luzes", "casa", "porta"): aí o nome ganha
const AMBIGUAS = new Set(['o', 'a', 'as', 'e', 'es', 'em', 'am', 'os', 'ar', 'er', 'ir', 'ara', 'era', 'ira', 'ada', 'ido', 'ida', 'ado', 'idas', 'ados', 'adas', 'idos', 'eis', 'ais', 'amos', 'emos']);

/**
 * Analisa uma palavra (com ou sem flexão). Devolve null se não achar.
 * @returns {{lema, classe, codigo, sentido, rotulo, inferido, flexao}|null}
 */
export function analisarPalavra(palavra) {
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
        const n = tenta(w, NOME, naoV) || tenta(w, GENERO, naoV);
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
