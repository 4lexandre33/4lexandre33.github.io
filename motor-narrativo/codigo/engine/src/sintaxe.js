/**
 * Fase 6 · gramática composicional (seção 36): a frase sai de estruturas com traços, não de um molde fechado.
 *
 * Sintagmas: nominal (det, núcleo, adjetivos, complemento preposicionado, aposto), verbal (verbo + complementos pelo
 * frame de valência, com a regência certa e contração), preposicional, adjetivo predicativo. Oração: sujeito (ou
 * sujeito oculto) + predicado, com concordância de pessoa, número e gênero por unificação de traços (uma falha de
 * unificação é erro, não texto). Coordenação com elipse do sujeito repetido; subordinação temporal, causal,
 * concessiva, condicional, final, relativa e integrante, com o modo verbal que a conjunção pede.
 */
import { conjugar, artigo, concordarAdj, contrairPrep, plural, pronomeSujeito } from './morfologia.js';

/** Frames de valência: o que o verbo pede e com que preposição (regência do PB narrativo). */
export const VALENCIA = {
  olhar: { alvo: 'para' }, observar: { obj: true }, encarar: { obj: true }, fitar: { obj: true }, ver: { obj: true }, pegar: { obj: true }, segurar: { obj: true }, largar: { obj: true },
  pensar: { tema: 'em' }, lembrar: { tema: 'de', pronominal: true }, esquecer: { obj: true }, gostar: { tema: 'de' }, precisar: { tema: 'de' }, desconfiar: { tema: 'de' }, confiar: { tema: 'em' }, acreditar: { tema: 'em' },
  chegar: { destino: 'a' }, ir: { destino: 'para' }, voltar: { destino: 'para' }, entrar: { destino: 'em' }, sair: { origem: 'de' }, sentar: { lugar: 'em', pronominal: true }, encostar: { lugar: 'em', pronominal: true }, aproximar: { alvo: 'de', pronominal: true },
  falar: { com: 'com', tema: 'sobre' }, conversar: { com: 'com', tema: 'sobre' }, perguntar: { obj: true, a: 'a' }, responder: { a: 'a' }, pedir: { obj: true, a: 'a' }, prometer: { obj: true, a: 'a' }, contar: { obj: true, a: 'a' }, dizer: { obj: true, a: 'a' },
  obedecer: { a: 'a' }, concordar: { com: 'com' }, discordar: { de: 'de' }, insistir: { tema: 'em' }, desistir: { tema: 'de' }, depender: { tema: 'de' }, ameaçar: { obj: true, com: 'com' }, acusar: { obj: true, de: 'de' },
  ficar: { predicativo: true }, estar: { predicativo: true }, ser: { predicativo: true }, parecer: { predicativo: true }, continuar: { predicativo: true },
};

const unir = (a, b, onde) => { // unificação de traços: o que os dois têm precisa coincidir
  const out = { ...a };
  for (const [k, v] of Object.entries(b || {})) { if (v == null) continue; if (out[k] != null && out[k] !== v) throw new Error(`traços não unificam em ${onde}: ${k}=${out[k]} × ${v}`); out[k] = v; }
  return out;
};

/** Sintagma nominal. nucleo: string; g: 'm'|'f'; pl; det: 'def'|'indef'|'nenhum'|string; adjs: [string]; sp: sintagma preposicional; aposto: SN */
export function SN({ nucleo, g = 'm', pl = false, det = 'def', adjs = [], sp = null, aposto = null, proprio = false, pessoa = 3 }) {
  return { cat: 'SN', tr: { g, n: pl ? 'pl' : 'sg', p: pessoa }, proprio, texto() {
    const nuc = pl && !proprio ? nucleo.split(' ').map((w, i) => (i === 0 ? plural(w) : w)).join(' ') : nucleo;
    const d = proprio || det === 'nenhum' ? '' : det === 'def' ? artigo(true, g, pl) : det === 'indef' ? artigo(false, g, pl) : det;
    const a = adjs.map((x) => concordarAdj(x, g, pl)).join(' e ');
    let t = [d, nuc, a].filter(Boolean).join(' ');
    if (sp) t += ' ' + sp.texto(); if (aposto) t += ', ' + aposto.texto() + ',';
    return t;
  } };
}
/** Pronome pessoal como sujeito (pessoa 1–3, singular/plural). */
export function PRON(pessoa = 3, { g = 'm', pl = false } = {}) { const idx = (pl ? 3 : 0) + pessoa - 1; return { cat: 'SN', tr: { g, n: pl ? 'pl' : 'sg', p: pessoa }, pronome: true, texto: () => pronomeSujeito(idx, g) }; }
/** Sintagma preposicional com contração ("em" + "a casa" → "na casa"). */
export function SP(prep, sn) { return { cat: 'SP', prep, sn, texto: () => contrairPrep(prep, typeof sn === 'string' ? sn : sn.texto()) }; }
const idxPessoa = (tr) => (tr.n === 'pl' ? 3 : 0) + (tr.p || 3) - 1;

/**
 * Sintagma verbal. lema; tempo; compl: { obj, alvo, tema, destino, origem, lugar, com, a, de } (SN ou string);
 * predicativo: adjetivo (concorda com o sujeito); adjuntos: [string]; neg: "não".
 * Complemento com papel que o frame não prevê é erro de regência.
 */
export function SV({ lema, tempo = 'perfeito', compl = {}, predicativo = null, adjuntos = [], neg = false, aux = null, adv = null, pronominal = undefined }) {
  const fr = VALENCIA[lema.replace(/-se$/, '')] || { obj: true };
  for (const k of Object.keys(compl)) if (k !== 'obj' && !(k in fr)) throw new Error(`regência: "${lema}" não pede complemento de ${k}`);
  return { cat: 'SV', lema, tempo, realizar(tr) {
    const pron = (pronominal ?? fr.pronominal) && !/-se$/.test(lema) ? `${lema}-se` : lema;
    let v; if (aux) { v = `${conjugar(aux, tempo, idxPessoa(tr))} ${conjugar(lema, aux === 'ter' ? 'particípio' : 'infinitivo')}`; } else v = conjugar(pron, tempo, idxPessoa(tr));
    const partes = [neg ? 'não' : '', adv || '', v]; // v4.65: advérbio pré-verbal ("só", "ainda")
    for (const [papel, x] of Object.entries(compl)) { if (x == null) continue; const t = typeof x === 'string' ? x : x.texto(); partes.push(papel === 'obj' || fr[papel] === true ? t : contrairPrep(fr[papel], t)); }
    if (predicativo) partes.push(concordarAdj(predicativo, tr.g, tr.n === 'pl'));
    for (const a of adjuntos) partes.push(a);
    return partes.filter(Boolean).join(' ');
  } };
}

/** Oração: sujeito (SN/PRON, ou null = sujeito oculto, com traços dados) + SV. */
export function ORACAO({ sujeito = null, sv, tracos = null, antes = '' }) {
  const tr = unir(sujeito?.tr || {}, tracos || {}, 'sujeito');
  if (!tr.p) tr.p = 3; if (!tr.n) tr.n = 'sg'; if (!tr.g) tr.g = 'm';
  return { cat: 'O', tr, sujeito, sv, texto({ oculto = false } = {}) { const s = sujeito && !oculto ? sujeito.texto() : ''; return [antes, s, sv.realizar(tr)].filter(Boolean).join(' '); } };
}

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const mesmoSujeito = (a, b) => a.sujeito && b.sujeito && a.sujeito.texto() === b.sujeito.texto();
/** Coordenação: "e", "mas", "ou". Sujeito repetido some (elipse) na segunda oração. */
export function coordenar(oracoes, conj = 'e') {
  const partes = oracoes.map((o, i) => (i > 0 && mesmoSujeito(o, oracoes[0]) ? o.texto({ oculto: true }) : o.texto()));
  if (partes.length === 2) return cap(`${partes[0]}${conj === 'mas' ? ', mas ' : ` ${conj} `}${partes[1]}`) + '.';
  return cap(partes.slice(0, -1).join(', ') + ` ${conj} ` + partes[partes.length - 1]) + '.';
}

// subordinação: conjunção e modo que ela exige (indicativo, subjuntivo conforme o tempo da principal, infinitivo)
const PASSADO = new Set(['perfeito', 'imperfeito', 'mais-que-perfeito', 'futuro do pretérito']);
export const SUBORDINADAS = {
  temporal: { conj: 'quando', modo: 'indicativo' }, simultanea: { conj: 'enquanto', modo: 'indicativo' }, causal: { conj: 'porque', modo: 'indicativo' }, causalAnteposta: { conj: 'como', modo: 'indicativo', antes: true },
  concessiva: { conj: 'embora', modo: 'subjuntivo' }, condicional: { conj: 'se', modo: 'subjuntivo' }, final: { conj: 'para que', modo: 'subjuntivo' },
  integrante: { conj: 'que', modo: 'indicativo' }, relativa: { conj: 'que', modo: 'indicativo' }, comparativa: { conj: 'como se', modo: 'subjuntivo-imperfeito' },
};
/**
 * Subordina: a subordinada é refeita no modo que a conjunção pede (concessiva no passado → subjuntivo imperfeito;
 * no presente → subjuntivo presente; final com o mesmo sujeito vira "para" + infinitivo).
 */
export function subordinar(principal, sub, tipo, { antes = false } = {}) {
  const S = SUBORDINADAS[tipo]; if (!S) throw new Error('subordinada desconhecida: ' + tipo);
  const passado = PASSADO.has(principal.sv.tempo);
  let o = sub;
  if (S.modo === 'subjuntivo' || S.modo === 'subjuntivo-imperfeito') {
    const tempo = S.modo === 'subjuntivo-imperfeito' || passado ? 'subjuntivo imperfeito' : tipo === 'condicional' ? 'subjuntivo futuro' : 'subjuntivo presente';
    o = ORACAO({ sujeito: sub.sujeito, tracos: sub.tr, sv: { ...sub.sv, tempo, realizar: SV({ ...svOpcoes(sub.sv), tempo }).realizar } });
  }
  let st;
  if (tipo === 'final' && mesmoSujeito(principal, sub)) st = `para ${sub.sv.realizar({ ...sub.tr }).replace(/^\S+/, () => conjugar(sub.sv.lema, 'infinitivo'))}`;
  else st = `${S.conj} ${o.texto({ oculto: mesmoSujeito(principal, sub) && tipo !== 'integrante' })}`;
  const p = principal.texto();
  const minus = principal.sujeito?.proprio ? p : p.charAt(0).toLowerCase() + p.slice(1);
  return antes || S.antes ? `${cap(st)}, ${minus}.` : `${cap(p)}${['relativa', 'integrante', 'final'].includes(tipo) ? ' ' : ', '}${st}.`;
}
const svOpcoes = (sv) => sv.opcoes || { lema: sv.lema, tempo: sv.tempo };
/** Aposto explicativo depois de um SN ("Shoko, a médica da casa, ..."). */
export const aposto = (sn, ap) => ({ ...sn, texto: () => `${sn.texto()}, ${typeof ap === 'string' ? ap : ap.texto()},` });

/**
 * v5.33 · P09-B-02: voz passiva analítica. O paciente vira sujeito; o verbo vira "ser" no tempo pedido, concordando com o
 * paciente, mais o particípio concordando em gênero e número; o agente, se houver, entra com "por" (contraído:
 * "pelo mestre"). passiva({ paciente: SN, lema, tempo, agente: SN|null }) → oração
 */
export function passiva({ paciente, lema, tempo = 'perfeito', agente = null, adjuntos = [] }) {
  const tr = { p: 3, n: 'sg', g: 'm', ...(paciente?.tr || {}) }; const part = concordarAdj(conjugar(lema, 'particípio'), tr.g, tr.n === 'pl');
  const sv = { cat: 'SV', lema: 'ser', tempo, passiva: true, realizar: (t) => [conjugar('ser', tempo, idxPessoa(t)), part, agente ? contrairPrep('por', agente.texto()) : '', ...adjuntos].filter(Boolean).join(' ') };
  return ORACAO({ sujeito: paciente, sv });
}
/**
 * v5.33 · P09-B-02: coordenação com elipse do verbo (gapping). Quando as orações têm o mesmo verbo no mesmo tempo, a
 * segunda perde o verbo e ganha vírgula no lugar: "Gojo pegou a espada, e Shoko, o arco." Com sujeitos iguais, cai o
 * sujeito (como em `coordenar`). Com verbos diferentes, é a coordenação comum.
 */
export function coordenarComElipse(o1, o2, conj = 'e') {
  if (o1.sv?.lema && o1.sv.lema === o2.sv?.lema && o1.sv.tempo === o2.sv.tempo && o2.sujeito && !mesmoSujeito(o1, o2)) {
    const v = conjugar(o2.sv.lema.replace(/-se$/, ''), o2.sv.tempo, idxPessoa(o2.tr)); const resto = o2.sv.realizar(o2.tr).replace(new RegExp(`^(não |se )*${v}\\s*`), '');
    if (resto) return `${cap(o1.texto())}, ${conj} ${o2.sujeito.texto()}, ${resto}.`;
  }
  return coordenar([o1, o2], conj);
}
/** Monta SV guardando as opções (para a subordinação poder refazer em outro modo). */
export function sv(opcoes) { const x = SV(opcoes); x.opcoes = opcoes; return x; }

// v4.65 · BUG-035: peças para a ação composicional
/** Oração já realizada por outro gerador (ambiente, descrição): entra na estrutura como constituinte fechado. */
export const oracaoPronta = (texto, tempo = 'perfeito') => ({ cat: 'O', tr: {}, sujeito: null, sv: { tempo }, pronta: true, texto: () => texto });
/** Oração reduzida de gerúndio (sem sujeito): o SV no gerúndio. */
export const reduzidaGerundio = (sv0) => SV({ ...svOpcoes(sv0), tempo: 'gerúndio' }).realizar({ p: 3, n: 'sg', g: 'm' });
/** Oração sem o ponto final (para ser continuada por outra estrutura). */
export const semPonto = (t) => t.replace(/\.$/, '');
