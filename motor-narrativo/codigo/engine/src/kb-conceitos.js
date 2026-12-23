/**
 * Motor narrativo — v5.32 · KB-C-01: relações conceituais (lexico/relacoes.txt) integradas à recuperação e à
 * desambiguação, com a cobertura medida por conceito usado na geração.
 *
 * - `vizinhanca(lema)`: o conjunto de conceitos ligados ao lema (ele mesmo, sinônimos, mais gerais, mais específicos,
 *   partes, todo, grupo, membros, causa, parecidos). É a mesma vizinhança que a recuperação híbrida usa para expandir
 *   uma consulta (`expandir`, em recuperacao-hibrida.js).
 * - `desambiguar(palavra, contexto)`: entre os sentidos mais gerais da palavra (os hiperônimos da base, que misturam
 *   sentidos: "vela" é candeia ou pano), escolhe o que mais se liga às palavras do contexto. Devolve a ordem e o motivo.
 * - `coberturaConceitual(textos)`: dos conceitos (substantivos, verbos e adjetivos) que a geração usou, quantos têm
 *   relações na base, por classe, e os mais frequentes que não têm.
 * Lê o léxico e as relações já carregados (carregarLexico, carregarRelacoes). Não guarda estado próprio.
 */
import { relacoesDe, relacoesCarregadas, analisarPalavra, lexicoCarregado } from './lexico-grande.js';

const CAMPOS = ['S', 'G', 'E', 'P', 'T', 'R', 'M', 'C', 'L'];
const VAZIAS = new Set('a o as os um uma uns umas de do da dos das em no na nos nas por pelo pela pelos pelas para com sem que se não mais muito já ainda só e ou mas como quando onde ele ela eles elas lhe seu sua seus suas isso isto aquilo esse essa este esta aquele aquela me te nos vos ser estar ter haver ir fazer dizer'.split(' '));

/** Os conceitos ligados a um lema (inclui o próprio), em minúsculas. */
export function vizinhanca(lema, campos = CAMPOS) {
  const r = relacoesDe(lema); const out = new Set([String(lema).toLowerCase()]); if (!r) return out;
  for (const k of campos) for (const x of r[k] || []) out.add(String(x).toLowerCase());
  return out;
}

/**
 * desambiguar(palavra, contexto: string[]) → { palavra, sentido, ordem: [{ sentido, pontos, ligacoes }], motivo } | null
 * Os candidatos são os hiperônimos (G) da palavra; cada um pontua pelas ligações entre a vizinhança dele e a das palavras
 * do contexto. Sem relações para a palavra, devolve null; sem ligação nenhuma, escolhe o primeiro e diz que não houve pista.
 */
export function desambiguar(palavra, contexto = []) {
  if (!relacoesCarregadas()) return null;
  const r = relacoesDe(palavra); if (!r || !(r.G || []).length) return null;
  const ctx = new Set(); for (const w of contexto) { const a = lexicoCarregado() ? analisarPalavra(w) : null; for (const x of vizinhanca(a?.lema || w)) ctx.add(x); }
  const ordem = r.G.map((g, i) => { const v = vizinhanca(g); const lig = [...v].filter((x) => ctx.has(x)); return { sentido: g, pontos: lig.length, ligacoes: lig.slice(0, 5), i }; })
    .sort((a, b) => b.pontos - a.pontos || a.i - b.i).map(({ i: _i, ...x }) => x);
  const [m] = ordem;
  return { palavra: r.lema, sentido: m.sentido, ordem, motivo: m.pontos ? `"${m.sentido}" liga-se ao contexto por ${m.ligacoes.join(', ')}` : 'nenhuma pista no contexto; ficou o primeiro sentido da base' };
}

/** coberturaConceitual(textos: string[]) → { conceitos, comRelacao, cobertura, porClasse, semRelacao: [[lema, n]] } */
export function coberturaConceitual(textos = []) {
  const freq = new Map(); const classe = new Map();
  for (const t of textos) for (const w of String(t).match(/[\p{Ll}][\p{L}-]*/gu) || []) {
    if (VAZIAS.has(w) || w.length < 3) continue; const a = analisarPalavra(w); if (!a || !['N', 'V', 'A'].includes(a.codigo)) continue;
    freq.set(a.lema, (freq.get(a.lema) || 0) + 1); classe.set(a.lema, a.codigo);
  }
  const porClasse = {}; let com = 0; const sem = [];
  for (const [l, n] of freq) { const c = classe.get(l); const tem = !!relacoesDe(l); (porClasse[c] ||= { conceitos: 0, comRelacao: 0 }).conceitos++; if (tem) { porClasse[c].comRelacao++; com++; } else sem.push([l, n]); }
  for (const x of Object.values(porClasse)) x.cobertura = x.conceitos ? +(x.comRelacao / x.conceitos).toFixed(3) : 0;
  return { conceitos: freq.size, comRelacao: com, cobertura: freq.size ? +(com / freq.size).toFixed(3) : 0, porClasse, semRelacao: sem.sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 15) };
}
