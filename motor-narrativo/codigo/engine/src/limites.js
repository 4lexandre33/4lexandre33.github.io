/**
 * Motor narrativo — v4.0 · Controle de explosão combinatória e de orçamento (Fase 8, seções 67 e 68).
 *
 * Um só lugar para os limites que crescem com a obra. Os valores padrão são os que o motor já usava (a obra sai igual
 * sem configuração). Cada limite diz onde age; `validarLimites` recusa valores fora da faixa segura com mensagem clara.
 */
export const LIMITES_PADRAO = {
  larguraFeixe: 6,          // busca em feixe da ordem das cenas (narrativa.js)
  fatorPlanejamento: 1,     // multiplica o número máximo de expansões do GOAP de cada agente (agentes.js)
  agentesDetalhados: 99,    // quantos agentes (além do protagonista) simulam fora de cena com detalhe
  cascataProfundidade: 3,   // profundidade da propagação de consequências (causal.js)
  cascataPorCapitulo: 8,    // consequências aplicadas por capítulo
  rodadasRevisao: 3,        // passagens da revisão por capítulo (revisao.js)
  candidatos: 6,            // máximo de candidatos por decisão quando a seleção está ligada
  msPorCapitulo: 0,         // orçamento de tempo por capítulo (0 = sem limite); estourado, o capítulo pula a revisão
  capitulosEmMemoria: 0,    // 0 = todos; N = só os N últimos capítulos guardam frases e texto na RAM (os outros vão para `arquivar`)
  snapshotACada: 0,         // a cada N capítulos chama `aoSnapshot` com um salvo leve (configuração + hashes), retomável
  historicoEmMemoria: 0,    // v4.3 · BUG-031: 0 = todo o histórico do núcleo na RAM; N = só os eventos dos N últimos capítulos (os outros vão para o armazenamento ou `arquivarHistorico`)
};
const FAIXAS = { larguraFeixe: [1, 64], fatorPlanejamento: [0.1, 10], agentesDetalhados: [0, 99], cascataProfundidade: [0, 8], cascataPorCapitulo: [0, 50], rodadasRevisao: [0, 10], candidatos: [1, 32], msPorCapitulo: [0, 600000], capitulosEmMemoria: [0, 100000], snapshotACada: [0, 100000] , historicoEmMemoria: [0, 1e7] };

/** Junta os limites pedidos com o padrão e confere as faixas. Devolve { limites, erros }. */
export function validarLimites(pedidos = {}) {
  const limites = { ...LIMITES_PADRAO }; const erros = [];
  for (const [k, v] of Object.entries(pedidos || {})) {
    if (!(k in LIMITES_PADRAO)) { erros.push(`limite desconhecido: ${k} (conhecidos: ${Object.keys(LIMITES_PADRAO).join(', ')})`); continue; }
    const [a, b] = FAIXAS[k]; if (typeof v !== 'number' || !Number.isFinite(v) || v < a || v > b) { erros.push(`${k} deve ser um número entre ${a} e ${b} (recebido: ${v})`); continue; }
    if (k !== 'fatorPlanejamento' && !Number.isInteger(v)) { erros.push(`${k} deve ser inteiro (recebido: ${v})`); continue; } // v6 · BUG-015
    if (k === 'historicoEmMemoria' && v === 1) { erros.push('historicoEmMemoria deve ser 0 (sem limite) ou ao menos 2 (os leitores incrementais leem o capítulo anterior no seguinte)'); continue; }
    limites[k] = v;
  }
  return { limites, erros };
}

/** Cache LRU simples (para consultas caras e capítulos arquivados lidos de novo). */
export function criarLRU(max = 32) {
  const m = new Map(); let acertos = 0, falhas = 0;
  return {
    get(k) { if (!m.has(k)) { falhas++; return undefined; } const v = m.get(k); m.delete(k); m.set(k, v); acertos++; return v; },
    set(k, v) { if (m.has(k)) m.delete(k); m.set(k, v); while (m.size > max) m.delete(m.keys().next().value); },
    has: (k) => m.has(k), get tamanho() { return m.size; }, stats: () => ({ tamanho: m.size, max, acertos, falhas }),
  };
}
