/**
 * Motor narrativo — v5.42 · P09-C-01: concordância e regência pela árvore (não por regex).
 *
 * A frase é montada como árvore: oração → sujeito (SN ou coordenação de SN) + SV (verbo, objeto, predicativo, adjuntos).
 * Os traços (gênero, número, pessoa) vivem no núcleo do SN e descem para determinantes e adjetivos. Do sujeito, sobem
 * para o verbo e para o predicativo.
 * - Coordenação: plural, e masculino se houver algum masculino.
 * - Coletivo ("a turma"): singular.
 * - "a gente": 3ª pessoa do singular, com predicativo pelo gênero real.
 * - Sujeito posposto: concorda igual.
 * A regência vem do léxico do verbo (gostar de, obedecer a, pensar em…), com a contração feita no nó (de + o = do,
 * a + a = à, em + um = num). Mudar o gênero do núcleo muda todos os dependentes de uma vez, porque a concordância não
 * olha o texto, olha a árvore. Nada é guardado no módulo.
 */
import { conjugar, plural, concordarAdj, artigo, contrairPrep } from './morfologia.js';

const ADJ_IRREG = { espanhol: 'espanhola', português: 'portuguesa', inglês: 'inglesa', francês: 'francesa', trabalhador: 'trabalhadora', encantador: 'encantadora', bom: 'boa', mau: 'má', cru: 'crua', europeu: 'europeia', judeu: 'judia', são: 'sã', vão: 'vã', ateu: 'ateia' };
const ADJ_INVAR = new Set(['maior', 'menor', 'melhor', 'pior', 'superior', 'inferior', 'anterior', 'posterior', 'exterior', 'interior']);
export function flexionarAdjetivo(adj, g = 'm', n = 'sg') {
  let a = adj;
  if (g === 'f' && !ADJ_INVAR.has(adj)) a = ADJ_IRREG[adj] ?? concordarAdj(adj, 'f', false);
  return n === 'pl' ? (g === 'f' && ADJ_IRREG[adj] ? plural(a) : g === 'f' ? concordarAdj(adj, 'f', true) : plural(a)) : a;
}
export const REGENCIA = Object.freeze({ gostar: 'de', precisar: 'de', lembrar: 'de', desconfiar: 'de', obedecer: 'a', assistir: 'a', resistir: 'a', pertencer: 'a', chegar: 'a', pensar: 'em', confiar: 'em', insistir: 'em', acreditar: 'em', ver: null, abrir: null, encontrar: null });

/** Traços de um SN: { g, n, p } (pessoa 3). Coordenação: plural, masculino se houver masculino. */
export function tracosDe(no) {
  if (no.tipo === 'coord') { const t = no.itens.map(tracosDe); const p = Math.min(...t.map((x) => x.p)); return { g: t.some((x) => x.g === 'm') ? 'm' : 'f', n: 'pl', p }; }
  if (no.tipo === 'pron') return { g: no.g, n: no.n ?? 'sg', p: no.p ?? 3 };
  if (no.aGente) return { g: no.gReal ?? 'm', n: 'sg', p: 3, gReal: no.gReal ?? 'm' };
  return { g: no.g, n: no.coletivo ? 'sg' : no.n ?? 'sg', p: 3 };
}
const PESSOA = (t) => (t.p === 1 ? (t.n === 'pl' ? 3 : 0) : t.n === 'pl' ? 5 : 2);
export function realizarSN(no) {
  if (no.tipo === 'coord') { const ps = no.itens.map(realizarSN); return ps.length > 1 ? ps.slice(0, -1).join(', ') + ' e ' + ps.at(-1) : ps[0]; }
  if (no.tipo === 'pron') return no.forma;
  if (no.aGente) return 'a gente';
  if (no.proprio) return no.nome;
  const t = { g: no.g, n: no.n ?? 'sg' }; const nucleo = t.n === 'pl' ? plural(no.nome) : no.nome;
  const det = no.det == null ? '' : no.det === 'def' || no.det === 'indef' ? artigo(no.det === 'def', t.g, t.n === 'pl') : no.det;
  const antes = (no.adjAntes || []).map((a) => flexionarAdjetivo(a, t.g, t.n)); const depois = (no.adjs || []).map((a) => flexionarAdjetivo(a, t.g, t.n));
  let s = [det, ...antes, nucleo, ...depois].filter(Boolean).join(' ');
  if (no.de) s += ' ' + contrairPrep('de', realizarSN(no.de));
  return s;
}
const regido = (verbo, sn) => { const prep = REGENCIA[verbo]; const s = realizarSN(sn); return prep ? contrairPrep(prep, s) : s; };
/** Oração: { sujeito, verbo, tempo?, objeto?, predicativo?, posposto?, adjunto? } → texto, com os traços explicados. */
export function realizarOracao(o) {
  const t = tracosDe(o.sujeito); const v = conjugar(o.verbo, o.tempo || 'perfeito', PESSOA(t));
  const suj = realizarSN(o.sujeito);
  const pred = o.predicativo ? flexionarAdjetivo(o.predicativo, t.gReal ?? t.g, o.sujeito.aGente ? (o.gentePlural ? 'pl' : 'sg') : t.n) : null;
  const obj = o.objeto ? regido(o.verbo, o.objeto) : null;
  const partes = o.posposto ? [v, pred, suj, obj] : [suj, v, pred, obj];
  const txt = partes.filter(Boolean).join(' ') + (o.adjunto ? ' ' + o.adjunto : '');
  return { texto: txt.charAt(0).toUpperCase() + txt.slice(1) + '.', tracos: t, regencia: REGENCIA[o.verbo] ?? null };
}
