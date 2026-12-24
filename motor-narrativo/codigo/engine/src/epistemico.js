/**
 * Motor narrativo — MN-D02: estatuto epistêmico de uma proposição. Fato é o que o mundo registra como verdade
 * (E.saber: quem sabe, por evento); relato, crença, mentira, hipótese, suspeita, rumor, intenção, previsão e negação são
 * registros de alguém (E.provCre), com fonte e confiança, e nenhum deles altera a verdade nem o estado material.
 * Nada fica guardado no módulo.
 */
export const CATEGORIAS_EPISTEMICAS = Object.freeze(['fato', 'relato', 'crenca', 'hipotese', 'intencao', 'previsao', 'negacao']);
/** o operador do núcleo que registra cada categoria (fato: saber; as demais: registro do ouvinte ou do agente) */
export const OPERADOR_DA_CATEGORIA = Object.freeze({ fato: 'saber', relato: 'relatar', crenca: 'rumor', hipotese: 'supor', intencao: 'pretender', previsao: 'prever', negacao: 'negar', mentira: 'mentir' });
/**
 * O que a proposição é para `quem`: se é verdade registrada no mundo, se ele sabe, e que registro próprio ele tem
 * (tipo, fonte, confiança). Um registro próprio nunca vira verdade.
 */
export function estatutoEpistemico(N, quem, fato) {
  const E = N.estado; const id = typeof quem === 'string' && quem.startsWith('ent_') ? quem : N.pers(quem);
  const sabem = E.saber?.[fato] || []; const r = N.crencaDe(id, fato);
  return { fato, verdadeNoMundo: sabem.length > 0, sabe: sabem.includes(id), registro: r ? { tipo: r.tipo, fonte: r.fonte, confianca: r.confianca, estado: r.estado } : null };
}
