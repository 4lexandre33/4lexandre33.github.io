/**
 * v4.61 · BUG-027 / seção 77 — intensidade retórica fundamentada.
 *
 * Expressões de importância ("então tudo mudou", "o que ninguém esperava", "pela primeira vez", "finalmente", "nunca mais
 * seria o mesmo", "naquele instante compreendeu", "o pior ainda estava por vir") são promessas ao leitor. Cada uma tem
 * uma pré-condição sobre o que de fato acontece; sem ela, a expressão sai do texto (quando é destacável) ou a frase é
 * recusada. Os verificadores recebem um contexto `x` montado pela obra:
 *   x.eventos       eventos da cena (ou da frase) já conhecidos: [{ tipo, papeis, intencao }]
 *   x.resultado     desfecho da cena ('sim' | 'simMas' | 'nao' | 'naoEPior' | null)
 *   x.tipoFrase     meta.tipo da frase
 *   x.jaAconteceu(tipo, agente) → bool   verificação histórica no núcleo (antes desta cena)
 *   x.objetivoVelho → bool               havia objetivo ou espera aberta antes desta cena
 *   x.pendenteFuturo → bool              há consequência futura sustentada (cascata com atraso, pendência aberta)
 */

import { exporEstado } from './serializacao.js';

/** v4.92 · P08-C-04: janela, em dias da história, de cada "pela primeira vez em …" (o que a expressão afirma que não aconteceu). */
export const JANELA_PRIMEIRA_VEZ = { dias: 7, semanas: 30, meses: 180, anos: 730, 'muito tempo': 365 };
const RX_RELATIVA = /\bpela primeira vez em (dias|semanas|meses|anos|muito tempo)\b/i;
const VAZIAS = new Set('a o as os um uma de da do das dos em na no nas nos por pela pelo para com sem e ou mas que se ele ela seu sua lhe já ainda mais não só era foi tinha havia isso vez primeira ao à'.split(' '));
/** O que a frase afirma, sem a expressão: as palavras de conteúdo, normalizadas (para comparar afirmações). */
export const conteudoDe = (t) => [...new Set((t.replace(RX_RELATIVA, ' ').replace(/\bpela primeira vez\b/i, ' ').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/\p{L}+/gu) || []).filter((w) => w.length > 2 && !VAZIAS.has(w)))].sort();
/** A oração que a expressão afirma: do trecho entre pontuações fortes que a contém (";", "—", ".") para a frente. */
export const clausulaAfirmada = (t) => { const ps = t.split(/[;—.!?]/); return ps.find((x) => RX_RELATIVA.test(x) || /\bpela primeira vez\b/i.test(x)) || t; };
/** a: o que se afirma (a oração); b: uma frase narrada. Parecido = pelo menos 70% das palavras da afirmação (e duas) estão nela. */
const parecido = (a, b) => { if (a.length < 2 || b.length < 2) return false; const B = new Set(b); const c = a.filter((w) => B.has(w)).length; return c >= 2 && c / a.length >= 0.7; };

/**
 * v4.92 · P08-C-04: histórico para a verificação de "pela primeira vez em dias/semanas/…". Guarda o conteúdo das frases
 * narradas (as 1.500 mais recentes) e das afirmações de "primeira vez", com o dia da história. A afirmação só se sustenta se
 * nada parecido foi narrado (nem afirmado como primeira vez) dentro da janela que ela mesma declara.
 */
export function criarHistoricoRetorico({ limite = 1500 } = {}) {
  const narradas = []; const afirmadas = []; const est = { relativasSustentadas: 0, relativasRetiradas: 0 };
  function sustenta(texto, dia) {
    const m = RX_RELATIVA.exec(texto); if (!m) return true; const jan = JANELA_PRIMEIRA_VEZ[m[1].toLowerCase()] ?? 7; const k = conteudoDe(clausulaAfirmada(texto));
    const dentro = (x) => dia == null || x.dia == null || dia - x.dia <= jan;
    return !afirmadas.some((x) => dentro(x) && parecido(k, x.k)) && !narradas.some((x) => dentro(x) && parecido(k, x.k));
  }
  function narrou(texto, dia) { const af = RX_RELATIVA.test(texto) || /\bpela primeira vez\b/i.test(texto); const k = conteudoDe(af ? clausulaAfirmada(texto) : texto); if (k.length < 2) return; (af ? afirmadas : narradas).push({ k, dia }); if (narradas.length > limite) narradas.shift(); if (afirmadas.length > 400) afirmadas.shift(); }
  return exporEstado({ sustenta, narrou, est }, { narradas, afirmadas, est });
}

const TRANSFORMA = new Set(['morrer', 'ferir', 'revelar', 'trair', 'desmentir', 'interferir', 'mentir']);
const relForte = (e) => e.tipo === 'mudar_relacao' && Math.abs(+e.papeis?.delta || 0) >= 1.5;
const consequenciaReal = (e) => e.tipo === 'consequencia' && ['custo', 'punicao', 'alteracao', 'propagacao', 'recompensa'].includes(e.papeis?.papel);

export const RETORICA_PRECONDICOES = Object.freeze([
  { id: 'transformacao', expressao: 'Então tudo mudou', requisito: 'Transformação significativa',
    rx: /\b(tudo mudou|alguma coisa mudou|deixou de ser um dia comum|tudo começou ali)\b/i,
    verificar: (x) => ['sim', 'naoEPior'].includes(x.resultado) && x.eventos.some((e) => TRANSFORMA.has(e.tipo) || relForte(e) || consequenciaReal(e)) },
  { id: 'expectativa', expressao: 'O que ninguém esperava', requisito: 'Baixa expectativa fundamentada',
    rx: /\b(o que ninguém esperava|nada naquele dia indicava)\b/i,
    verificar: (x) => ['simMas', 'naoEPior'].includes(x.resultado) || x.eventos.some((e) => e.tipo === 'interferir' || e.surpresa) },
  { id: 'primeira_vez', expressao: 'Pela primeira vez', requisito: 'Verificação histórica',
    rx: /\bpela primeira vez\b(?! em (dias|semanas|meses|anos|muito tempo))/i, destacavel: /,? ?\bpela primeira vez\b,?/i,
    excecao: /\bcomo quem (faz|vê|ouve|sente)[^.]*pela primeira vez/i,
    verificar: (x) => x.eventos.length > 0 && x.eventos.every((e) => !x.jaAconteceu(e.tipo, e.papeis?.agente)) },
  // v4.92 · P08-C-04: "pela primeira vez em dias/semanas/…" também é afirmação histórica, dentro da janela que ela declara
  { id: 'primeira_vez_relativa', expressao: 'Pela primeira vez em dias', requisito: 'Verificação histórica (na janela declarada)',
    rx: RX_RELATIVA, destacavel: /,? ?\bpela primeira vez em (dias|semanas|meses|anos|muito tempo)\b,?/i,
    verificar: (x, texto) => !x.historico || x.historico.sustenta(texto, x.dia) },
  { id: 'finalmente', expressao: 'Finalmente', requisito: 'Espera ou objetivo anterior',
    rx: /\b(finalmente|enfim)\b/i, destacavel: /,? ?\b(finalmente|enfim)\b,?/i,
    verificar: (x) => x.resultado === 'sim' && x.objetivoVelho },
  { id: 'duradoura', expressao: 'Nunca mais seria o mesmo', requisito: 'Mudança duradoura',
    rx: /\b(nunca mais (seria|foi)|ia lembrar por muito tempo)\b/i,
    verificar: (x) => x.eventos.some((e) => e.tipo === 'morrer' || e.tipo === 'ferir' || relForte(e) || (consequenciaReal(e) && e.papeis?.papel !== 'recompensa')) },
  { id: 'compreensao', expressao: 'Naquele instante compreendeu', requisito: 'Aquisição de conhecimento',
    rx: /\b(compreendeu|caiu a ficha|se deu conta|entendeu tudo)\b/i,
    verificar: (x) => x.tipoFrase === 'emocao' || x.eventos.some((e) => e.tipo === 'saber' || e.tipo === 'revelar') },
  { id: 'pior_por_vir', expressao: 'O pior ainda estava por vir', requisito: 'Consequência futura sustentada',
    rx: /\b(o pior ainda estava por vir|o pior ainda viria)\b/i,
    verificar: (x) => !!x.pendenteFuturo },
]);

/** As expressões de importância presentes no texto (ignorando as exceções, como a comparação "como quem faz pela primeira vez"). */
export function expressoesDe(texto) {
  return RETORICA_PRECONDICOES.filter((r) => r.rx.test(texto) && !(r.excecao && r.excecao.test(texto)));
}

/**
 * Confere as expressões de um texto contra o contexto. Devolve { texto, ok, verificadas, removidas, falhas }:
 * a expressão destacável sem fundamento é retirada (o resto da frase fica); a não destacável deixa ok = false.
 */
export function fundamentar(texto, x) {
  let t = texto; const verificadas = [], removidas = [], falhas = [];
  for (const r of expressoesDe(texto)) {
    if (r.verificar(x, t)) { verificadas.push(r.id); continue; }
    if (r.destacavel) {
      const t2 = t.replace(r.destacavel, ' ').replace(/\s{2,}/g, ' ').replace(/\s+([,.;!?])/g, '$1').replace(/^[\s,;—]+/, '').replace(/([—–]) ([,.])/g, '$1$2').trim();
      const t3 = t2.charAt(0).toUpperCase() + t2.slice(1);
      if (t3 !== t && t3.length > 5 && !r.rx.test(t3)) { t = t3; removidas.push(r.id); continue; }
    }
    falhas.push(r.id);
  }
  return { texto: t, ok: !falhas.length, verificadas, removidas, falhas };
}
