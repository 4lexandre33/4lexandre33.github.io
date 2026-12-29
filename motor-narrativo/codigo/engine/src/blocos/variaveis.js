/**
 * Motor de blocos — BL-A03: a linguagem de variáveis dos blocos, com concordância.
 *
 *   {A}            nome do personagem no papel A
 *   {A.ele}        ele / ela        {A.Ele}  Ele / Ela        {A.dele}  dele / dela
 *   {A.o}          o / a (pronome objeto, antes do verbo: "já o conhecia")
 *   {A.nele}       nele / nela      {A.com}  com ele / com ela
 *   {A:x|y}        escolhe x (masculino) ou y (feminino) pelo gênero do papel
 *   {A&B:x|y}      plural de dois ou mais papéis: y só se todos forem femininos ("os dois" / "as duas")
 *   {L}            o nome do lugar, sem artigo ("templo")
 *   {L.o} {L.um} {L.no} {L.do} {L.ao} {L.pelo} {L.para}   artigo e contrações ("no templo", "da vila", "para o templo")
 *   {X...}         o mesmo para o objeto; {L2} é o próximo lugar
 *   {objetivo} {aposta} {motivo} {emocao} {decisao} {segredo} {perigo}   valores da situação
 *   {^...}         põe a primeira letra em maiúscula
 * Depois de preencher, a primeira letra de cada frase vira maiúscula. Variável desconhecida é erro, nunca texto cru.
 * Usa artigo e contrairPrep da morfologia do motor anterior.
 */
import { artigo, contrairPrep } from '../morfologia.js';

const cap = (s) => (s ? s[0].toLocaleUpperCase('pt-BR') + s.slice(1) : s);
const PESSOA = {
  ele: (p) => (p.genero === 'f' ? 'ela' : 'ele'), Ele: (p) => (p.genero === 'f' ? 'Ela' : 'Ele'),
  dele: (p) => (p.genero === 'f' ? 'dela' : 'dele'), o: (p) => (p.genero === 'f' ? 'a' : 'o'),
  nele: (p) => (p.genero === 'f' ? 'nela' : 'nele'), com: (p) => (p.genero === 'f' ? 'com ela' : 'com ele'),
};
const comArtigo = (n, def) => `${artigo(def, n.genero, !!n.plural)} ${n.nome}`;
const NOME = {
  o: (n) => comArtigo(n, true), um: (n) => comArtigo(n, false),
  no: (n) => contrairPrep('em', comArtigo(n, true)), do: (n) => contrairPrep('de', comArtigo(n, true)),
  ao: (n) => contrairPrep('a', comArtigo(n, true)), pelo: (n) => contrairPrep('por', comArtigo(n, true)),
  para: (n) => `para ${comArtigo(n, true)}`,
};
export const CAMPOS_PESSOA = Object.freeze(Object.keys(PESSOA));
export const CAMPOS_NOME = Object.freeze(Object.keys(NOME));

/** Resolve uma variável (sem as chaves) no contexto. Lança erro se não souber resolver. */
export function resolverVariavel(v0, ctx) {
  const maiuscula = v0.startsWith('^'); const v = maiuscula ? v0.slice(1) : v0;
  let out;
  const g = /^([A-Z][0-9A-Z]?(?:&[A-Z][0-9A-Z]?)+):([^|]*)\|(.*)$/.exec(v);
  const m = g ? null : /^([A-Z][0-9A-Z]?)(?:\.([A-Za-z]+)|:([^|]*)\|(.*))?$/.exec(v);
  if (g) {
    const es = g[1].split('&').map((p) => ctx.papeis?.[p]);
    if (es.some((e) => !e)) throw new Error(`variável {${v0}}: algum papel de ${g[1]} não tem ninguém vinculado`);
    out = es.every((e) => e.genero === 'f') ? g[3] : g[2];
  } else if (m) {
    const [, papel, campo, masc, fem] = m; const e = ctx.papeis?.[papel];
    if (!e) throw new Error(`variável {${v0}}: o papel ${papel} não tem ninguém vinculado`);
    if (masc != null) out = e.genero === 'f' ? fem : masc;
    else if (!campo) out = e.nome;
    else if (e.tipo === 'pessoa' && PESSOA[campo]) out = PESSOA[campo](e);
    else if (e.tipo !== 'pessoa' && NOME[campo]) out = NOME[campo](e);
    else throw new Error(`variável {${v0}}: campo "${campo}" não existe para ${e.tipo === 'pessoa' ? 'personagem' : 'lugar ou objeto'}`);
  } else if (Object.prototype.hasOwnProperty.call(ctx.valores || {}, v)) {
    out = ctx.valores[v];
    if (out == null || out === '') throw new Error(`variável {${v0}}: o valor "${v}" está vazio nesta situação`);
  } else throw new Error(`variável desconhecida {${v0}}`);
  return maiuscula ? cap(out) : out;
}

/** Maiúscula no começo do texto, depois de fim de frase e na fala que abre linha com travessão. */
export function capitalizarFrases(t) {
  return t.replace(/^(\s*(?:—\s*)?)(\p{Ll})/gmu, (_, a, l) => a + l.toLocaleUpperCase('pt-BR'))
    .replace(/([.!?…]["”»]?\s+)(?!—)(\p{Ll})/gu, (_, a, l) => a + l.toLocaleUpperCase('pt-BR'));
}

/** Preenche o texto do bloco. Devolve o texto pronto; lança erro na primeira variável que não resolver. */
export function preencher(texto, ctx) {
  const t = String(texto).replace(/\{([^{}]+)\}/g, (_, v) => resolverVariavel(v, ctx));
  return capitalizarFrases(t.replace(/[ \t]+/g, ' ').replace(/ ([,.;:!?])/g, '$1').trim());
}

/** Contexto a partir das entidades: pessoa { nome, genero }, lugar/objeto { nome, genero, plural }. */
export const pessoaCtx = (p) => ({ tipo: 'pessoa', nome: p.nome, genero: p.genero === 'f' ? 'f' : 'm' });
export const nomeCtx = (n, tipo = 'lugar') => ({ tipo, nome: n.nome, genero: n.genero === 'f' ? 'f' : 'm', plural: !!n.plural });
