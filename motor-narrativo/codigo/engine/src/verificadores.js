/**
 * Motor narrativo — v5.46 · P16-B-01: verificadores estruturais de concordância, regência, crase e colocação
 * pronominal, avaliados contra um corpus de casos rotulados (tests/dados/corpus-linguistico.json).
 * - concordância: dentro do SN (artigo × nome × adjetivo, em gênero e número) e entre sujeito e verbo (número). "A
 *   gente" e coletivo ficam no singular.
 * - regência: verbo do léxico de regência (arvore.REGENCIA) seguido direto de artigo, sem a preposição exigida.
 * - crase: "à" antes de palavra masculina, verbo no infinitivo ou pronome; e "a" sem crase depois de verbo que rege
 *   "a", antes de nome feminino com artigo implícito.
 * - colocação: frase começando com pronome oblíquo átono ("Me disse") e ênclise depois de atrator ("não disse-me").
 * `colocarPronome(verbo, pronome, { atrator })` gera a colocação certa. Cada verificador devolve [{ codigo, evidencia,
 * correcao? }]. Nada fica no módulo.
 */
import { lematizar } from './morfologia.js';
import { REGENCIA } from './arvore.js';
const W = (t) => t.match(/[\p{L}-]+/gu) || [];
const ARTIGOS = { o: ['m', 'sg'], a: ['f', 'sg'], os: ['m', 'pl'], as: ['f', 'pl'], um: ['m', 'sg'], uma: ['f', 'sg'], uns: ['m', 'pl'], umas: ['f', 'pl'] };
const ehPlural = (w) => /s$/.test(w) && !/(ês|ás|ós|us|is|lápis|vírus|ônibus|tênis|pires)$/.test(w);
const genAdj = (w) => (/(a|as)$/.test(w) ? 'f' : /(o|os)$/.test(w) ? 'm' : null); // adjetivo biforme comum; os uniformes não acusam
const pessoaDe = (w) => { const l = lematizar(w.toLowerCase()); return l && l.pessoa != null ? l.pessoa : null; };
export function verificarConcordancia(frase) {
  const w = W(frase).map((x) => x.toLowerCase()); const out = [];
  for (let i = 0; i < w.length; i++) {
    const art = ARTIGOS[w[i]]; if (!art || i + 1 >= w.length) continue; const [g, n] = art; const nome = w[i + 1];
    if (w[i] === 'a' && nome === 'gente') { const v = w.slice(i + 2).find((x) => pessoaDe(x) != null); if (v && pessoaDe(v) === 5) out.push({ codigo: 'CONC-VERBO', evidencia: `a gente ${v}`, correcao: 'verbo no singular' }); continue; }
    if (n === 'pl' && !ehPlural(nome)) out.push({ codigo: 'CONC-SN-NUMERO', evidencia: `${w[i]} ${nome}` });
    if (n === 'sg' && ehPlural(nome) && !/ês$/.test(nome)) out.push({ codigo: 'CONC-SN-NUMERO', evidencia: `${w[i]} ${nome}` });
    for (let j = i + 2; j < Math.min(w.length, i + 4); j++) { const a = w[j]; if (pessoaDe(a) != null || ARTIGOS[a] || /^(de|do|da|que|e|em|no|na)$/.test(a)) break; const ga = genAdj(a); if (ga && ga !== g && !/(ista|ense|nte|z|l|r)$/.test(a)) out.push({ codigo: 'CONC-SN-GENERO', evidencia: `${w[i]} ${nome} ${a}` }); if (ga && (n === 'pl') !== ehPlural(a)) out.push({ codigo: 'CONC-SN-NUMERO', evidencia: `${nome} ${a}` }); }
    if (i === 0 || /^[.!?]$/.test(w[i - 1] || '')) { // sujeito no começo: o primeiro verbo concorda em número
      const v = w.slice(i + 2).find((x) => pessoaDe(x) != null); const p = v && pessoaDe(v);
      if (p === 2 && n === 'pl') out.push({ codigo: 'CONC-VERBO', evidencia: `${w[i]} ${nome} … ${v}`, correcao: 'verbo no plural' });
      if (p === 5 && n === 'sg' && !/^(gente)$/.test(nome)) out.push({ codigo: 'CONC-VERBO', evidencia: `${w[i]} ${nome} … ${v}`, correcao: 'verbo no singular' });
    }
  }
  const m = /^(eles|elas)\s+(\p{L}+)/iu.exec(frase); if (m && pessoaDe(m[2]) === 2) out.push({ codigo: 'CONC-VERBO', evidencia: m[0], correcao: 'verbo no plural' });
  return out;
}
export function verificarRegencia(frase) {
  const w = W(frase).map((x) => x.toLowerCase()); const out = [];
  for (let i = 0; i + 1 < w.length; i++) { const l = lematizar(w[i]); const lema = l?.lema; const prep = lema && REGENCIA[lema]; if (!prep || l.pessoa == null) continue; if (ARTIGOS[w[i + 1]] && !['um', 'uma', 'uns', 'umas'].includes(w[i + 1]) || /^(este|esta|isso|aquilo)$/.test(w[i + 1])) out.push({ codigo: 'REG-SEM-PREPOSICAO', evidencia: `${w[i]} ${w[i + 1]}`, correcao: `${lema} ${prep}` }); }
  return out;
}
const VERBO_A = /^(ir|chegar|voltar|obedecer|assistir|referir|pertencer|resistir|dirigir|entregar)$/;
export function verificarCrase(frase) {
  const w = W(frase); const out = [];
  for (let i = 0; i + 1 < w.length; i++) {
    const a = w[i].toLowerCase(), b = w[i + 1].toLowerCase();
    if (a === 'à' || a === 'às') { if (/(ar|er|ir)$/.test(b) && (lematizar(b)?.lema === b || (!lematizar(b) && b.length > 4))) out.push({ codigo: 'CRASE-INFINITIVO', evidencia: `${a} ${b}` }); else if (/^(ele|ela|você|esta|essa|isso|mim|ti|cada|qualquer)$/.test(b)) out.push({ codigo: 'CRASE-PRONOME', evidencia: `${a} ${b}` }); else if (/o$/.test(b) || /^(pé|cavalo|mar|sol)$/.test(b)) out.push({ codigo: 'CRASE-MASCULINO', evidencia: `${a} ${b}` }); }
    if (a === 'a' && i > 0) { const ant = w[i - 1].toLowerCase(); const l = /^(foi|foram|fui|fomos|vai|vão|vou|ia|iam|vamos)$/.test(ant) ? { lema: 'ir' } : lematizar(ant); /* "foi/foram" também são de ir */ if (l && VERBO_A.test(l.lema) && /a$/.test(b) && !/^(casa|terra|cavalo)$/.test(b) && b.length > 2 && lematizar(b)?.pessoa == null) out.push({ codigo: 'CRASE-FALTANDO', evidencia: `${w[i - 1]} a ${b}`, correcao: `${w[i - 1]} à ${b}` }); }
  }
  return out;
}
const ATONOS = /^(me|te|se|lhe|lhes|nos|vos)$/i; const ATRATORES = /^(não|nunca|jamais|ninguém|nada|que|quem|já|também|sempre|só)$/i;
export function verificarColocacao(frase) {
  const out = []; const w = W(frase);
  if (w.length > 1 && ATONOS.test(w[0]) && /^\p{Lu}/u.test(w[0])) out.push({ codigo: 'COLOC-INICIO', evidencia: `${w[0]} ${w[1]}`, correcao: `${w[1].charAt(0).toUpperCase() + w[1].slice(1)}-${w[0].toLowerCase()}` });
  for (let i = 0; i + 1 < w.length; i++) if (ATRATORES.test(w[i]) && /-(me|te|se|lhe|lhes|nos|vos|o|a|os|as)$/i.test(w[i + 1])) { const [v, p] = w[i + 1].split('-'); out.push({ codigo: 'COLOC-ATRATOR', evidencia: `${w[i]} ${w[i + 1]}`, correcao: `${w[i]} ${p} ${v}` }); }
  return out;
}
export function colocarPronome(verbo, pronome, { atrator = null } = {}) { return atrator ? `${atrator} ${pronome} ${verbo}` : `${verbo.charAt(0).toUpperCase() + verbo.slice(1)}-${pronome}`; }
export const VERIFICADORES = Object.freeze({ concordancia: verificarConcordancia, regencia: verificarRegencia, crase: verificarCrase, colocacao: verificarColocacao });
