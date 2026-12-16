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
    if (r.verificar(x)) { verificadas.push(r.id); continue; }
    if (r.destacavel) {
      const t2 = t.replace(r.destacavel, ' ').replace(/\s{2,}/g, ' ').replace(/\s+([,.;!?])/g, '$1').replace(/^[\s,;—]+/, '').replace(/([—–]) ([,.])/g, '$1$2').trim();
      const t3 = t2.charAt(0).toUpperCase() + t2.slice(1);
      if (t3 !== t && t3.length > 5 && !r.rx.test(t3)) { t = t3; removidas.push(r.id); continue; }
    }
    falhas.push(r.id);
  }
  return { texto: t, ok: !falhas.length, verificadas, removidas, falhas };
}
