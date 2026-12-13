/**
 * Fase 6 · morfologia do português do Brasil (seção 36: verbos irregulares e particularidades do PB).
 *
 * Verbos: todos os tempos simples do indicativo e do subjuntivo, imperativo, infinitivo pessoal, gerúndio e
 * particípio, nas seis pessoas (você/vocês usam a 3ª). Regras de derivação clássicas: subjuntivo presente a partir
 * da 1ª pessoa do presente; subjuntivo imperfeito, futuro do subjuntivo e mais-que-perfeito a partir da 3ª do plural
 * do perfeito; futuro e futuro do pretérito a partir do infinitivo (com os radicais irregulares far-, dir-, trar-).
 * Ajustes de grafia (ficar → fiquei, chegar → cheguei, começar → comecei, conhecer → conheço, proteger → protejo,
 * seguir → sigo) e uma tabela de irregulares frequentes. Verbos pronominais com próclise, como no PB narrativo.
 * Nomes: plural (inclusive -ão em -ões/-ães/-ãos), feminino de adjetivos, artigos, contrações e pronomes.
 * Lematização reversa: forma → lema, tempo e pessoa.
 */

export const TEMPOS_VERBAIS = ['presente', 'perfeito', 'imperfeito', 'mais-que-perfeito', 'futuro', 'futuro do pretérito', 'subjuntivo presente', 'subjuntivo imperfeito', 'subjuntivo futuro', 'imperativo', 'infinitivo pessoal', 'gerúndio', 'particípio', 'infinitivo'];
const SUF = {
  ar: { presente: 'o as a amos ais am', perfeito: 'ei aste ou amos astes aram', imperfeito: 'ava avas ava ávamos áveis avam' },
  er: { presente: 'o es e emos eis em', perfeito: 'i este eu emos estes eram', imperfeito: 'ia ias ia íamos íeis iam' },
  ir: { presente: 'o es e imos is em', perfeito: 'i iste iu imos istes iram', imperfeito: 'ia ias ia íamos íeis iam' },
};
// irregulares: presente (6), perfeito (6), e o que foge da regra (imperfeito, radical do futuro, particípio, gerúndio, subjuntivo presente)
const IRR = {
  ser: { presente: 'sou és é somos sois são', perfeito: 'fui foste foi fomos fostes foram', imperfeito: 'era eras era éramos éreis eram', subjPres: 'seja sejas seja sejamos sejais sejam', part: 'sido', ger: 'sendo', imper: '- sê seja sejamos sede sejam' },
  estar: { presente: 'estou estás está estamos estais estão', perfeito: 'estive estiveste esteve estivemos estivestes estiveram', subjPres: 'esteja estejas esteja estejamos estejais estejam' },
  ter: { presente: 'tenho tens tem temos tendes têm', perfeito: 'tive tiveste teve tivemos tivestes tiveram', imperfeito: 'tinha tinhas tinha tínhamos tínheis tinham' },
  haver: { presente: 'hei hás há havemos haveis hão', perfeito: 'houve houveste houve houvemos houvestes houveram', subjPres: 'haja hajas haja hajamos hajais hajam' },
  ir: { presente: 'vou vais vai vamos ides vão', perfeito: 'fui foste foi fomos fostes foram', subjPres: 'vá vás vá vamos vades vão', imper: '- vai vá vamos ide vão' },
  vir: { presente: 'venho vens vem vimos vindes vêm', perfeito: 'vim vieste veio viemos viestes vieram', imperfeito: 'vinha vinhas vinha vínhamos vínheis vinham', part: 'vindo', ger: 'vindo' },
  fazer: { presente: 'faço fazes faz fazemos fazeis fazem', perfeito: 'fiz fizeste fez fizemos fizestes fizeram', fut: 'far', part: 'feito' },
  dizer: { presente: 'digo dizes diz dizemos dizeis dizem', perfeito: 'disse disseste disse dissemos dissestes disseram', fut: 'dir', part: 'dito' },
  trazer: { presente: 'trago trazes traz trazemos trazeis trazem', perfeito: 'trouxe trouxeste trouxe trouxemos trouxestes trouxeram', fut: 'trar' },
  poder: { presente: 'posso podes pode podemos podeis podem', perfeito: 'pude pudeste pôde pudemos pudestes puderam' },
  querer: { presente: 'quero queres quer queremos quereis querem', perfeito: 'quis quiseste quis quisemos quisestes quiseram', subjPres: 'queira queiras queira queiramos queirais queiram' },
  saber: { presente: 'sei sabes sabe sabemos sabeis sabem', perfeito: 'soube soubeste soube soubemos soubestes souberam', subjPres: 'saiba saibas saiba saibamos saibais saibam' },
  caber: { presente: 'caibo cabes cabe cabemos cabeis cabem', perfeito: 'coube coubeste coube coubemos coubestes couberam' },
  'pôr': { presente: 'ponho pões põe pomos pondes põem', perfeito: 'pus puseste pôs pusemos pusestes puseram', imperfeito: 'punha punhas punha púnhamos púnheis punham', part: 'posto', ger: 'pondo', fut: 'por' },
  ver: { presente: 'vejo vês vê vemos vedes veem', perfeito: 'vi viste viu vimos vistes viram', part: 'visto' },
  dar: { presente: 'dou dás dá damos dais dão', perfeito: 'dei deste deu demos destes deram', subjPres: 'dê dês dê demos deis deem' },
  ler: { presente: 'leio lês lê lemos ledes leem', perfeito: 'li leste leu lemos lestes leram' },
  crer: { presente: 'creio crês crê cremos credes creem', perfeito: 'cri creste creu cremos crestes creram' },
  rir: { presente: 'rio ris ri rimos rides riem', perfeito: 'ri riste riu rimos ristes riram' },
  sorrir: { presente: 'sorrio sorris sorri sorrimos sorrides sorriem', perfeito: 'sorri sorriste sorriu sorrimos sorristes sorriram' },
  sair: { presente: 'saio sais sai saímos saís saem', perfeito: 'saí saíste saiu saímos saístes saíram', imperfeito: 'saía saías saía saíamos saíeis saíam', part: 'saído' },
  cair: { presente: 'caio cais cai caímos caís caem', perfeito: 'caí caíste caiu caímos caístes caíram', imperfeito: 'caía caías caía caíamos caíeis caíam', part: 'caído' },
  trair: { presente: 'traio trais trai traímos traís traem', perfeito: 'traí traíste traiu traímos traístes traíram', imperfeito: 'traía traías traía traíamos traíeis traíam', part: 'traído' },
  ouvir: { presente: 'ouço ouves ouve ouvimos ouvis ouvem' },
  pedir: { presente: 'peço pedes pede pedimos pedis pedem' },
  medir: { presente: 'meço medes mede medimos medis medem' },
  perder: { presente: 'perco perdes perde perdemos perdeis perdem' },
  valer: { presente: 'valho vales vale valemos valeis valem' },
  dormir: { presente: 'durmo dormes dorme dormimos dormis dormem' },
  sentir: { presente: 'sinto sentes sente sentimos sentis sentem' },
  mentir: { presente: 'minto mentes mente mentimos mentis mentem' },
  seguir: { presente: 'sigo segues segue seguimos seguis seguem' },
  conseguir: { presente: 'consigo consegues consegue conseguimos conseguis conseguem' },
  vestir: { presente: 'visto vestes veste vestimos vestis vestem' },
  servir: { presente: 'sirvo serves serve servimos servis servem' },
  preferir: { presente: 'prefiro preferes prefere preferimos preferis preferem' },
  repetir: { presente: 'repito repetes repete repetimos repetis repetem' },
  subir: { presente: 'subo sobes sobe subimos subis sobem' },
  fugir: { presente: 'fujo foges foge fugimos fugis fogem' },
  cobrir: { presente: 'cubro cobres cobre cobrimos cobris cobrem', part: 'coberto' },
  abrir: { part: 'aberto' }, escrever: { part: 'escrito' }, morrer: { part: 'morto' }, ganhar: { part: 'ganho' }, gastar: { part: 'gasto' }, pagar: { part: 'pago' }, aceitar: { part: 'aceito' }, entregar: { part: 'entregue' }, prender: { part: 'preso' }, acender: { part: 'aceso' }, matar: { part: 'morto' },
  odiar: { presente: 'odeio odeias odeia odiamos odiais odeiam' },
  passear: { presente: 'passeio passeias passeia passeamos passeais passeiam' },
  construir: { presente: 'construo constróis constrói construímos construís constroem' },
  destruir: { presente: 'destruo destróis destrói destruímos destruís destroem' },
  'atribuir': { presente: 'atribuo atribuis atribui atribuímos atribuís atribuem', perfeito: 'atribuí atribuíste atribuiu atribuímos atribuístes atribuíram' },
};
// derivados de irregulares por prefixo (manter, deter, conter, obter, propor, compor, prever, rever, desfazer…)
const PREFIXADOS = [['ter', ['manter', 'deter', 'conter', 'obter', 'reter', 'entreter', 'abster']], ['pôr', ['propor', 'compor', 'dispor', 'expor', 'impor', 'opor', 'repor', 'supor']], ['ver', ['prever', 'rever']], ['fazer', ['desfazer', 'refazer', 'satisfazer']], ['vir', ['convir', 'intervir', 'provir']], ['dizer', ['contradizer', 'desdizer']]];
for (const [base, ds] of PREFIXADOS) for (const d of ds) {
  const pre = d.slice(0, d.length - (base === 'pôr' ? 3 : base.length));
  IRR[d] = Object.fromEntries(Object.entries(IRR[base]).map(([k, v]) => [k, v.split(' ').map((w) => pre + w).join(' ')]));
  if (base === 'ter' || base === 'vir') IRR[d].presente = IRR[d].presente.split(' ').map((w, i) => (i === 1 ? w.replace(/ens$/, 'éns') : i === 2 ? w.replace(/em$/, 'ém') : w)).join(' ');
}
const tipoConj = (lema) => (lema === 'pôr' || (/por$/.test(lema) && IRR[lema]) ? 'er' : lema.slice(-2));
const raiz = (lema) => lema.slice(0, -2);
/** Ajusta a grafia da raiz diante da desinência (c/qu, g/gu, ç/c, c/ç, g/j, gu/g). */
function grafia(r, suf, conj) {
  if (conj === 'ar' && /^[eé]/.test(suf)) return r.replace(/c$/, 'qu').replace(/g$/, 'gu').replace(/ç$/, 'c');
  if (conj !== 'ar' && /^[oaá]/.test(suf)) return r.replace(/gu$/, 'g').replace(/c$/, 'ç').replace(/g$/, 'j');
  return r;
}
const seis = (s) => s.split(' ');

/**
 * Conjuga lema em tempo e pessoa (0–5: eu, tu, ele/você, nós, vós, eles/vocês).
 * Pronominal ("sentar-se") volta com o clítico em próclise: "se sentou", "me sentei".
 */
export function conjugar(lema0, tempo = 'perfeito', pessoa = 2) {
  let lema = String(lema0).trim(); let clitico = null;
  const m = lema.match(/^(.*)-(se|me|te|nos)$/); if (m) { lema = m[1]; clitico = true; }
  const f = formaSimples(lema, tempo, pessoa);
  if (!clitico || f == null) return f;
  const cl = ['me', 'te', 'se', 'nos', 'vos', 'se'][pessoa];
  if (['infinitivo', 'gerúndio', 'particípio', 'infinitivo pessoal'].includes(tempo)) return tempo === 'particípio' ? f : `${cl} ${f}`;
  if (tempo === 'imperativo') return `${f}-${cl}`;
  return `${cl} ${f}`;
}
function formaSimples(lema, tempo, p) {
  const irr = IRR[lema]; const conj = tipoConj(lema); if (!irr && !SUF[conj]) return null; const r = raiz(lema === 'pôr' ? 'por' : lema);
  const futBase = irr?.fut || (lema === 'pôr' ? 'por' : lema);
  if (tempo === 'infinitivo') return lema;
  if (tempo === 'gerúndio') return irr?.ger || (lema === 'pôr' ? 'pondo' : r + { ar: 'ando', er: 'endo', ir: 'indo' }[conj]);
  if (tempo === 'particípio') return irr?.part || r + (conj === 'ar' ? 'ado' : 'ido');
  if (['presente', 'perfeito', 'imperfeito'].includes(tempo)) {
    if (irr?.[tempo]) return seis(irr[tempo])[p];
    const s = seis(SUF[conj][tempo])[p]; return grafia(r, s, conj) + s;
  }
  if (tempo === 'futuro' || tempo === 'futuro do pretérito') {
    return futBase + (tempo === 'futuro' ? seis('ei ás á emos eis ão') : seis('ia ias ia íamos íeis iam'))[p];
  }
  if (tempo === 'subjuntivo presente') {
    if (irr?.subjPres) return seis(irr.subjPres)[p];
    const eu = formaSimples(lema, 'presente', 0); if (!eu) return null; const st = eu.replace(/o$/, '');
    const s = seis(conj === 'ar' ? 'e es e emos eis em' : 'a as a amos ais am')[p];
    return (conj === 'ar' ? grafia(st, s, conj) : st) + s;
  }
  if (['subjuntivo imperfeito', 'subjuntivo futuro', 'mais-que-perfeito'].includes(tempo)) {
    const eles = formaSimples(lema, 'perfeito', 5); if (!eles) return null; const st = eles.replace(/ram$/, '');
    const forte = !!IRR[lema]?.perfeito; // perfeito forte (fizeram, tiveram) acentua com é; o regular de -er, com ê
    const acento = (s0) => s0.replace(/a$/, 'á').replace(/e$/, forte ? 'é' : 'ê').replace(/i$/, 'í').replace(/o$/, 'ô'); // nós/vós levam acento na vogal temática
    if (tempo === 'subjuntivo imperfeito') return (p === 3 || p === 4 ? acento(st) : st) + seis('sse sses sse ssemos sseis ssem')[p];
    if (tempo === 'subjuntivo futuro') return st + seis('r res r rmos rdes rem')[p];
    return (p === 3 || p === 4 ? acento(st) : st) + seis('ra ras ra ramos reis ram')[p];
  }
  if (tempo === 'imperativo') {
    if (irr?.imper) return seis(irr.imper)[p];
    if (p === 1) return formaSimples(lema, 'presente', 1).replace(/s$/, '');
    if (p === 4) return lema.replace(/r$/, 'i');
    return formaSimples(lema, 'subjuntivo presente', p);
  }
  if (tempo === 'infinitivo pessoal') return lema + ['', 'es', '', 'mos', 'des', 'em'][p];
  return null;
}

/** Atalho compatível com a prosa antiga: pp, imp, ger, ppl, impl, part. */
export function conjAntigo(lema, t = 'pp') {
  return { pp: () => conjugar(lema, 'perfeito', 2), imp: () => conjugar(lema, 'imperfeito', 2), ger: () => conjugar(lema, 'gerúndio'), ppl: () => conjugar(lema, 'perfeito', 5), impl: () => conjugar(lema, 'imperfeito', 5), part: () => conjugar(lema, 'particípio'), inf: () => lema }[t]?.() ?? lema;
}

// ───────── nomes ─────────
const PL_AO = { 'mão': 'mãos', 'irmão': 'irmãos', 'cidadão': 'cidadãos', 'cristão': 'cristãos', 'grão': 'grãos', 'órfão': 'órfãos', 'órgão': 'órgãos', 'sótão': 'sótãos', 'pão': 'pães', 'cão': 'cães', 'alemão': 'alemães', 'capitão': 'capitães', 'charlatão': 'charlatães', 'tabelião': 'tabeliães', 'mamão': 'mamões' };
const INVAR = new Set(['lápis', 'ônibus', 'pires', 'tórax', 'vírus', 'atlas', 'óculos', 'tênis', 'cais']);
/** Plural de um nome ou adjetivo (só a palavra). */
export function plural(w) {
  if (!w) return w; const l = w.toLowerCase();
  if (INVAR.has(l)) return w;
  if (PL_AO[l]) return PL_AO[l];
  if (/ão$/.test(l)) return w.replace(/ão$/, 'ões');
  if (l === 'país') return w.replace(/s$/, 'ses');
  if (/[áéêíóô]s$/.test(l)) return w.slice(0, -2) + { á: 'a', é: 'e', ê: 'e', í: 'i', ó: 'o', ô: 'o' }[l.slice(-2, -1)] + 'ses';
  if (/[aeiou]s$/.test(l)) return w; // paroxítona em -s: invariável
  if (/[rz]$/.test(l)) return w + 'es';
  if (/al$/.test(l)) return w.replace(/al$/, 'ais'); if (/el$/.test(l)) return /[áéíóú]/.test(l.slice(0, -2)) ? w.replace(/el$/, 'eis') : w.replace(/el$/, 'éis');
  if (/ol$/.test(l)) return w.replace(/ol$/, 'óis'); if (/ul$/.test(l)) return w.replace(/ul$/, 'uis');
  if (/il$/.test(l)) return /[áéíóú]/.test(l.slice(0, -2)) ? w.replace(/il$/, 'eis') : w.replace(/il$/, 'is');
  if (/m$/.test(l)) return w.replace(/m$/, 'ns');
  if (/x$/.test(l)) return w;
  return w + 's';
}
const FEM_INV = /(e|l|z|m|ista|ar|or[^a]?)$/;
/** Feminino de um adjetivo (aceita locução: só a primeira palavra muda). */
export function feminino(adj) {
  const [w, ...resto] = String(adj).split(' '); const tail = resto.length ? ' ' + resto.join(' ') : '';
  const especiais = { mau: 'má', bom: 'boa', judeu: 'judia', europeu: 'europeia', ateu: 'ateia', plebeu: 'plebeia', cru: 'crua', nu: 'nua', são: 'sã', vão: 'vã', 'alemão': 'alemã', 'chorão': 'chorona', 'brincalhão': 'brincalhona', 'trabalhador': 'trabalhadora', 'falador': 'faladora', 'acolhedor': 'acolhedora', 'sedutor': 'sedutora', 'encantador': 'encantadora' };
  if (especiais[w]) return especiais[w] + tail;
  if (/o$/.test(w)) return w.replace(/o$/, 'a') + tail;
  if (/ês$/.test(w)) return w.replace(/ês$/, 'esa') + tail;
  if (/ão$/.test(w)) return w.replace(/ão$/, 'ã') + tail;
  if (/eu$/.test(w)) return w.replace(/eu$/, 'eia') + tail;
  if (/dor$/.test(w)) return w + 'a' + tail;
  if (FEM_INV.test(w)) return w + tail;
  return w + tail;
}
/** Concorda um adjetivo com gênero ('m'|'f') e número (true = plural). */
export function concordarAdj(adj, g = 'm', pl = false) {
  const base = g === 'f' ? feminino(adj) : adj; if (!pl) return base;
  const [w, ...resto] = base.split(' '); return [plural(w), ...resto].join(' ');
}

// ───────── artigos, contrações, pronomes ─────────
export function artigo(def, g, pl) { return def ? (g === 'f' ? (pl ? 'as' : 'a') : (pl ? 'os' : 'o')) : (g === 'f' ? (pl ? 'umas' : 'uma') : (pl ? 'uns' : 'um')); }
const CONTRACOES = {
  de: { o: 'do', a: 'da', os: 'dos', as: 'das', um: 'de um', uma: 'de uma', ele: 'dele', ela: 'dela', eles: 'deles', elas: 'delas', este: 'deste', esta: 'desta', esse: 'desse', essa: 'dessa', aquele: 'daquele', aquela: 'daquela', isso: 'disso', isto: 'disto', aquilo: 'daquilo', aqui: 'daqui', ali: 'dali' },
  em: { o: 'no', a: 'na', os: 'nos', as: 'nas', um: 'num', uma: 'numa', uns: 'nuns', umas: 'numas', ele: 'nele', ela: 'nela', eles: 'neles', elas: 'nelas', este: 'neste', esta: 'nesta', esse: 'nesse', essa: 'nessa', aquele: 'naquele', aquela: 'naquela', isso: 'nisso', isto: 'nisto', aquilo: 'naquilo' },
  a: { o: 'ao', a: 'à', os: 'aos', as: 'às', aquele: 'àquele', aquela: 'àquela', aquilo: 'àquilo' },
  por: { o: 'pelo', a: 'pela', os: 'pelos', as: 'pelas' },
};
/** Junta preposição e a primeira palavra do sintagma quando o português contrai ("de o jardim" → "do jardim"). */
export function contrairPrep(prep, sn) {
  const [w, ...resto] = String(sn).split(' '); const c = CONTRACOES[prep]?.[w.toLowerCase()];
  return c ? [c, ...resto].join(' ') : `${prep} ${sn}`;
}
export const PRONOMES = {
  reto: [['eu', 'eu'], ['tu', 'tu'], ['ele', 'ela'], ['nós', 'nós'], ['vós', 'vós'], ['eles', 'elas']],
  obliquoTono: ['me', 'te', 'o', 'nos', 'vos', 'os'], obliquoTonoF: ['me', 'te', 'a', 'nos', 'vos', 'as'],
  tonico: ['mim', 'ti', 'ele', 'nós', 'vós', 'eles'], tonicoF: ['mim', 'ti', 'ela', 'nós', 'vós', 'elas'],
  possessivo: [['meu', 'minha'], ['teu', 'tua'], ['seu', 'sua'], ['nosso', 'nossa'], ['vosso', 'vossa'], ['seu', 'sua']],
};
export function pronomeSujeito(pessoa, g = 'm') { return PRONOMES.reto[pessoa][g === 'f' ? 1 : 0]; }

// ───────── lematização reversa ─────────
const CACHE_LEMA = new Map(); let INDICE = null;
/** Registra lemas conhecidos (para reconhecer formas). Os irregulares já entram. */
export function registrarLemas(lemas) { INDICE ||= new Map(); for (const l of lemas) if (/(ar|er|ir|pôr|por)$/.test(l)) indexar(l); }
function indexar(lema) {
  INDICE ||= new Map();
  for (const t of ['presente', 'perfeito', 'imperfeito', 'mais-que-perfeito', 'futuro do pretérito', 'subjuntivo presente', 'subjuntivo imperfeito', 'gerúndio', 'particípio']) {
    const ps = ['gerúndio', 'particípio'].includes(t) ? [null] : [2, 5, 0, 3, 1];
    for (const p of ps) { const f = formaSimples(lema, t, p ?? 2); if (f && !INDICE.has(f)) INDICE.set(f, { lema, tempo: t, pessoa: p }); }
  }
  if (!INDICE.has(lema)) INDICE.set(lema, { lema, tempo: 'infinitivo', pessoa: null });
}
for (const l of Object.keys(IRR)) indexar(l);
/** Forma → { lema, tempo, pessoa } (ou null). Formas da 3ª pessoa têm precedência por serem as da narração. */
export function lematizar(forma) {
  const f = String(forma || '').toLowerCase(); if (CACHE_LEMA.has(f)) return CACHE_LEMA.get(f);
  let r = INDICE?.get(f) || null;
  if (!r) { // regular desconhecido: tenta as desinências mais comuns da narração
    const tenta = [[/(ou)$/, 'ar', 'perfeito', 2], [/(aram)$/, 'ar', 'perfeito', 5], [/(ava)$/, 'ar', 'imperfeito', 2], [/(avam)$/, 'ar', 'imperfeito', 5], [/(eu)$/, 'er', 'perfeito', 2], [/(iu)$/, 'ir', 'perfeito', 2], [/(eram)$/, 'er', 'perfeito', 5], [/(iram)$/, 'ir', 'perfeito', 5], [/(ando)$/, 'ar', 'gerúndio', null], [/(endo)$/, 'er', 'gerúndio', null], [/(indo)$/, 'ir', 'gerúndio', null]];
    for (const [re, c, t, p] of tenta) if (re.test(f) && f.length > 4) { let rz = f.replace(re, ''); if (c === 'ar') rz = rz.replace(/qu$/, 'c').replace(/gu$/, 'g'); r = { lema: rz + c, tempo: t, pessoa: p, adivinhado: true }; break; }
  }
  CACHE_LEMA.set(f, r); return r;
}
/** Leva uma forma da 3ª pessoa para outra pessoa no mesmo tempo ("pegou" → "peguei"). */
export function trocarPessoa(forma, pessoa) {
  const r = lematizar(forma); if (!r || r.pessoa == null) return null;
  return formaSimples(r.lema, r.tempo, pessoa);
}
