/**
 * Motor narrativo — MN-H03: realização de uma oração em PT-BR num lugar só — valência (argumentos do verbo), regência
 * (preposição exigida), contração (de + o = do), concordância do verbo com sujeito composto (pessoa e número) e do
 * predicativo em gênero e número (misto → masculino plural), e modo (o advérbio "talvez" antes do verbo pede
 * subjuntivo: presente no presente, imperfeito no passado). Usa a morfologia existente (conjugar, concordarAdj,
 * contrairPrep). Erros de valência (falta argumento obrigatório) são recusados com mensagem.
 */
import { conjugar, concordarAdj, contrairPrep } from './morfologia.js';

export const VALENCIAS = Object.freeze({
  gostar: { prep: 'de', obrigatorio: true }, precisar: { prep: 'de', obrigatorio: true }, pensar: { prep: 'em', obrigatorio: false }, confiar: { prep: 'em', obrigatorio: true },
  chegar: { prep: 'a', obrigatorio: false }, abrir: { prep: null, obrigatorio: true }, ver: { prep: null, obrigatorio: true }, voltar: { prep: 'para', obrigatorio: false }, estar: { cópula: true }, ficar: { cópula: true }, partir: { prep: null, obrigatorio: false },
});
const PESSOA_PRON = { eu: 0, tu: 1, nós: 3, vós: 4 };
/** sujeito: lista de { nome, genero } ou pronomes ('eu', 'tu', 'nós'). → { pessoa (0–5), genero, plural } */
export function concordanciaDoSujeito(sujeito) {
  const lista = Array.isArray(sujeito) ? sujeito : [sujeito]; const pess = lista.map((s) => (typeof s === 'string' ? PESSOA_PRON[s] ?? 2 : 2));
  const gens = lista.map((s) => (typeof s === 'string' ? (s === 'eu' || s === 'tu' ? null : 'm') : s.genero)); const plural = lista.length > 1 || pess.some((p) => p >= 3);
  const pessoa = pess.includes(0) || pess.includes(3) ? (plural ? 3 : 0) : pess.includes(1) || pess.includes(4) ? (plural ? 5 : 1) : plural ? 5 : 2; /* tu + ele → vocês (3ª do plural, uso brasileiro) */
  const genero = gens.every((g) => g === 'f') ? 'f' : 'm'; return { pessoa, genero, plural };
}
const nomeSujeito = (sujeito) => { const l = (Array.isArray(sujeito) ? sujeito : [sujeito]).map((s) => (typeof s === 'string' ? s : s.nome)); return l.length > 1 ? `${l.slice(0, -1).join(', ')} e ${l.at(-1)}` : l[0]; };
export function realizarOracao({ sujeito, verbo, tempo = 'perfeito', objeto = null, predicativo = null, negacao = false, talvez = false }) {
  const v = VALENCIAS[verbo] ?? { prep: null, obrigatorio: false }; const c = concordanciaDoSujeito(sujeito);
  if (v.obrigatorio && !objeto) throw new Error(`valência: "${verbo}" exige complemento${v.prep ? ` com "${v.prep}"` : ''}`);
  if (v.cópula && !predicativo) throw new Error(`valência: "${verbo}" é verbo de ligação e exige predicativo`);
  const t = talvez ? (['perfeito', 'imperfeito'].includes(tempo) ? 'subjuntivo imperfeito' : 'subjuntivo presente') : tempo;
  const forma = conjugar(verbo, t, c.pessoa); if (forma == null) throw new Error(`sem forma para ${verbo} em ${t}`);
  const partes = []; if (talvez) partes.push('talvez'); partes.push(nomeSujeito(sujeito)); if (negacao) partes.push('não'); partes.push(forma);
  if (objeto) partes.push(v.prep ? contrairPrep(v.prep, objeto) : objeto); if (predicativo) partes.push(concordarAdj(predicativo, c.genero, c.plural));
  let s = partes.join(' '); s = s[0].toUpperCase() + s.slice(1) + '.'; return { frase: s, concordancia: c, modo: talvez ? 'subjuntivo' : 'indicativo', tempo: t };
}
