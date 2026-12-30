/**
 * Motor procedural — BP-D01 a BP-D03: memória e modos de escolha.
 *
 * Memória da história (vive dentro de escreverProcedural): quantas vezes cada função e cada movimento entrou, os fios
 * abertos, quem já foi apresentado e o histórico de funções. Memória entre histórias: um JSON que o chamador guarda e
 * devolve na próxima história ({ formato, historias, movimentos: { id: usos } }); afasta os movimentos já usados.
 * Escolha: determinística (temperatura 0, sempre o maior peso, empate pela ordem) ou probabilística (sorteio ponderado
 * por semente, pesos elevados a 1/temperatura). Módulo sem estado: só funções puras.
 */
export const FORMATO_MEMORIA = 'memoria-procedural/1';

/** Escolhe um índice. `rnd` é a função de sorteio da história; temperatura 0 = determinístico. */
export function escolherPonderado(pesos, rnd, temperatura = 1) {
  const idx = pesos.map((p, i) => [p, i]).filter(([p]) => p > 0);
  if (!idx.length) return -1;
  if (!(temperatura > 0)) return idx.reduce((m, x) => (x[0] > m[0] ? x : m))[1];
  const ws = idx.map(([p]) => Math.pow(p, 1 / temperatura)); const tot = ws.reduce((a, b) => a + b, 0);
  let x = rnd() * tot;
  for (let k = 0; k < ws.length; k++) { x -= ws[k]; if (x < 0) return idx[k][1]; }
  return idx[idx.length - 1][1];
}
/** Lê a memória entre histórias que o chamador mandou (ou começa uma vazia). Entrada inválida vira memória vazia. */
export function lerMemoriaEntreHistorias(m) {
  if (!m || typeof m !== 'object' || m.formato !== FORMATO_MEMORIA || typeof m.movimentos !== 'object') return { formato: FORMATO_MEMORIA, historias: 0, movimentos: {} };
  const movimentos = {}; for (const [k, v] of Object.entries(m.movimentos)) if (typeof k === 'string' && Number.isFinite(v) && v > 0) movimentos[k] = Math.floor(v);
  return { formato: FORMATO_MEMORIA, historias: Number.isFinite(m.historias) ? m.historias : 0, movimentos };
}
/** Memória entre histórias depois desta história: soma os movimentos usados. Devolve um objeto novo. */
export function atualizarMemoriaEntreHistorias(m, usados) {
  const base = lerMemoriaEntreHistorias(m); const movimentos = { ...base.movimentos };
  for (const id of usados) movimentos[id] = (movimentos[id] || 0) + 1;
  return { formato: FORMATO_MEMORIA, historias: base.historias + 1, movimentos };
}
/** Peso de um movimento pela memória: forte contra repetir na mesma história, mais leve entre histórias. */
export const pesoDoMovimento = (id, usosHistoria, memEntre) => 1 / (1 + 6 * (usosHistoria[id] || 0)) / (1 + 4 * (memEntre.movimentos[id] || 0));
/** Memória de uma história nova. */
export const criarMemoriaHistoria = () => ({ usosFuncao: {}, usosMovimento: {}, fios: [], apresentados: [], historico: [] });
