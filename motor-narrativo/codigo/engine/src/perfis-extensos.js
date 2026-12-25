/**
 * Motor narrativo — MN-Q06: perfis de capítulo longo (5 mil e 10 mil palavras de corpo) com orçamento adaptativo.
 * O perfil é um alvo com piso igual: o planejador estende o capítulo pelo rendimento medido (H09), a expansão só entra
 * com função causal ou afetiva (decisão, reação, consequência, evento, lembrança, interioridade — Q06) e o capítulo que,
 * depois da revisão, fica abaixo do piso não é publicado (erro PISO, sem commit no lote durável).
 */
export const PERFIS_EXTENSOS = Object.freeze({
  '5mil': Object.freeze({ palavras: 5000, piso: 5000, tamanhoLote: 2, descricao: 'capítulo de 5 mil palavras de corpo' }),
  '10mil': Object.freeze({ palavras: 10000, piso: 10000, tamanhoLote: 1, descricao: 'capítulo de 10 mil palavras de corpo' }),
});
export function opcoesDoPerfil(nome, extra = {}) { const p = PERFIS_EXTENSOS[nome]; if (!p) throw new Error(`perfil desconhecido: ${nome} (${Object.keys(PERFIS_EXTENSOS).join(', ')})`); const { tamanhoLote, descricao, ...op } = p; return { ...op, ...extra, perfil: nome }; }
/** Classifica a expansão de um capítulo gerado: o que entrou além do capítulo-base e com que função. */
export function auditarExpansao(capitulo) { const ex = (capitulo.frases || []).filter((f) => f.expansao || f.desenvolvimento); const sem = ex.filter((f) => !['causal', 'afetiva'].includes(f.funcaoExpansao));
  return { frases: ex.length, causais: ex.filter((f) => f.funcaoExpansao === 'causal').length, afetivas: ex.filter((f) => f.funcaoExpansao === 'afetiva').length, semFuncao: sem.map((f) => f.texto), ok: sem.length === 0 }; }
