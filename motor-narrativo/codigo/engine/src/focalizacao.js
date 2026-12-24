/**
 * Fase 6 · ponto de vista de verdade (seção 45): o focalizador decide o que pode ser narrado, e o pensamento do
 * focalizador sai em três formas — discurso indireto livre (sem marca), pensamento direto ("…, pensou ele",
 * no presente) e pensamento indireto ("Pensou que…", com o verbo recuado para o imperfeito pela morfologia).
 * A distância narrativa (0 = colada no personagem, 1 = distante) pesa entre as formas.
 * Narrador limitado: emoção nomeada ou sensação de corpo de quem não é o focalizador não entra (só o que se vê);
 * ação feita em segredo fora de cena também não. Narrador onisciente deixa passar.
 */
import { lematizar, conjugar } from './morfologia.js';
import { exporEstado, escalarRng } from './serializacao.js';

const INTERNOS = new Set(['nomeada', 'corpo']);
export function criarFocalizacao({ narrador = 'limitado', focalizador = 'G', distancia = 0.4, rnd, nomesFocal = [], sabe = null, confiavel = true }) {
  const stats = { barradas: 0, porModo: {}, pensamentos: { livre: 0, direto: 0, indireto: 0 } };
  // v4.8: fronteira de palavra com letras acentuadas (\b não vê "Tomé" como palavra inteira; o pensamento falava do próprio focalizador)
  const refFocal = new RegExp(`(?<![\\p{L}])(${['ele', 'ela', 'dele', 'dela', 'nele', 'nela', 'lhe', ...nomesFocal].join('|')})(?![\\p{L}])`, 'iu');
  /** A frase respeita o ponto de vista? */
  const barrar = (modo) => { stats.barradas++; stats.porModo[modo] = (stats.porModo[modo] || 0) + 1; return false; };
  function pode(meta) {
    /* v5.29 · P08-D-01: na terceira limitada e na primeira pessoa, nada revela o que o focalizador não sabe (com `sabe`);
       na primeira pessoa, também não se narra o que ele não presenciou, a não ser que lhe tenham contado (relatada). */
    const limitado = narrador === 'limitado' || narrador === 'primeira';
    if (limitado && sabe && meta.revela != null && [].concat(meta.revela).some((f) => !sabe(focalizador, f))) return barrar('desconhecido');
    if (narrador === 'primeira' && meta.paralela && !meta.relatada) return barrar('ausente');
    if (!limitado || meta.paralela || !meta.quem || meta.quem === focalizador) return true;
    if (meta.tipo === 'emocao' && INTERNOS.has(meta.modo)) { stats.barradas++; stats.porModo[meta.modo] = (stats.porModo[meta.modo] || 0) + 1; return false; }
    if ((meta.tipo === 'interior' || meta.tipo === 'pensamento') && !meta.mostrada) { stats.barradas++; stats.porModo.pensamento = (stats.porModo.pensamento || 0) + 1; return false; }
    return true;
  }
  /** Recua o tempo de uma oração do presente para o imperfeito (para o pensamento indireto). */
  function recuar(oracao) {
    let mudou = false;
    const t = oracao.replace(/[\p{L}]+/gu, (w) => { const l = lematizar(w); if (l && l.tempo === 'presente' && l.pessoa === 2 && !mudou) { mudou = true; const f = conjugar(l.lema, 'imperfeito', 2); return /^\p{Lu}/u.test(w) ? f.charAt(0).toUpperCase() + f.slice(1) : f; } return w; });
    return mudou ? t : null;
  }
  /** Forma do pensamento do focalizador. texto: uma oração no presente, sem referência ao próprio focalizador. */
  function pensamento(texto, quem) {
    if (quem !== focalizador || !/^[^;:—?!.]+\.$/.test(texto) || refFocal.test(texto) || /pensou|a si mesmo|se perguntou|lembr/.test(texto) || /,\s*\p{Ll}+(,[^,]*)?\.$/u.test(texto) && /,\s*(achou|admitiu|reconheceu|repetiu|concluiu|murmurou|calculou|decidiu|notou|percebeu|desconfiou|sabia|supôs|imaginou|insistiu|teimou)\b/.test(texto) || texto.split(' ').length > 22) { stats.pensamentos.livre++; return { texto, modo: 'livre' }; }
    const x = rnd(); const pDir = 0.22 * (1 - distancia), pInd = 0.22 * distancia + 0.08;
    const corpo = texto.replace(/\.$/, '');
    if (x < pDir) { stats.pensamentos.direto++; return { texto: `${corpo}, pensou ele.`, modo: 'direto' }; }
    if (x < pDir + pInd) { const w0 = corpo.match(/^\p{L}+/u)?.[0] || ''; const comum = !w0 || !!lematizar(w0.toLowerCase()); const r = recuar(comum ? corpo.charAt(0).toLowerCase() + corpo.slice(1) : corpo); /* v4.8: nome próprio no começo continua com maiúscula */ if (r) { stats.pensamentos.indireto++; return { texto: `Ele pensou que ${r}.`, modo: 'indireto' }; } }
    stats.pensamentos.livre++; return { texto, modo: 'livre' };
  }
  /**
   * v5.33 · P08-D-02: narrador não confiável com distância controlada. afirmar(proposicao, { verdadeira, modelo, cap }):
   * - narrador confiável não afirma o falso (recusado com motivo);
   * - o não confiável pode afirmar, mas o falso entra no modelo do leitor como crença do narrador, nunca como fato;
   * - a distância decide a marca no texto: perto (≤ 0,3) nenhuma (o leitor infere); no meio, uma dúvida leve; longe
   *   (≥ 0,7), a ironia explícita.
   * modelo: { fatos: [], crencasDoNarrador: [] } (criarModeloDoLeitor).
   */
  function afirmar(proposicao, { verdadeira = true, modelo = null, cap = null } = {}) {
    if (!verdadeira && confiavel) { stats.barradas++; stats.porModo.falsoConfiavel = (stats.porModo.falsoConfiavel || 0) + 1; return { aceita: false, motivo: 'narrador confiável não afirma o que é falso' }; }
    const marca = verdadeira ? null : distancia <= 0.3 ? null : distancia < 0.7 ? 'ou assim lhe parecia' : 'pelo menos era nisso que ele preferia acreditar';
    if (modelo) { if (verdadeira) modelo.fatos.push({ proposicao, cap }); else modelo.crencasDoNarrador.push({ proposicao, cap, marcada: !!marca, distancia }); }
    if (!verdadeira) { stats.naoConfiavel = (stats.naoConfiavel || 0) + 1; }
    return { aceita: true, marca, comoFato: verdadeira };
  }
  return exporEstado({ pode, pensamento, recuar, afirmar, stats, narrador, distancia, confiavel }, { stats }, {});
}
/** v5.33 · P08-D-02: modelo do leitor mínimo para o narrador não confiável. */
export const criarModeloDoLeitor = () => ({ fatos: [], crencasDoNarrador: [] });
