/**
 * Motor narrativo — MN-G03: confiança persistente com reconciliação gradual.
 * Cada par (quem confia → em quem) guarda o valor (0..100), as feridas abertas (traições com o fato e o capítulo) e o
 * histórico. Traição derruba de uma vez e abre ferida. Fala sem custo (desculpa casual) quase não mexe: no máximo +1 e
 * só uma vez entre dois atos custosos. Reparar exige atos com custo para quem repara, e mesmo assim sobe no máximo
 * `tetoPorCapitulo` por capítulo e fica abaixo do valor de antes da traição enquanto a ferida estiver aberta; a ferida
 * fecha quando os reparos somam o tamanho da queda. Não decai sozinha. Exporta e importa em JSON.
 */
export function criarConfianca({ inicial = 50, tetoPorCapitulo = 10, estadoSalvo = null } = {}) {
  const S = estadoSalvo ? JSON.parse(JSON.stringify(estadoSalvo)) : { pares: {} };
  const par = (a, b) => (S.pares[`${a}→${b}`] ??= { valor: inicial, feridas: [], historico: [], falouDesdeAto: false, subiuNoCap: {} });
  const reg = (p, tipo, delta, cap, extra = {}) => { p.historico.push({ tipo, delta: +delta.toFixed(2), valor: +p.valor.toFixed(2), cap, ...extra }); return { tipo, delta: +delta.toFixed(2), valor: +p.valor.toFixed(2), ...extra }; };
  return {
    de: (a, b) => +par(a, b).valor.toFixed(2), feridas: (a, b) => JSON.parse(JSON.stringify(par(a, b).feridas.filter((f) => !f.fechada))),
    trair(a, b, { fato, gravidade = 1, cap }) { const p = par(a, b); const antes = p.valor; const queda = Math.min(p.valor, 60 * gravidade); p.valor -= queda; p.feridas.push({ fato, cap, queda, antes, reparado: 0, fechada: false }); p.falouDesdeAto = false; return reg(p, 'traicao', -queda, cap, { fato }); },
    falar(a, b, { cap, texto = '' }) { const p = par(a, b); if (p.falouDesdeAto) return reg(p, 'fala', 0, cap, { texto, motivo: 'fala repetida sem ato não muda nada' }); p.falouDesdeAto = true; const d = Math.min(1, 100 - p.valor); p.valor += d; return reg(p, 'fala', d, cap, { texto, motivo: 'fala sem custo: efeito mínimo' }); },
    reparar(a, b, { custo, cap, ato }) { const p = par(a, b); p.falouDesdeAto = false; const ja = p.subiuNoCap[cap] || 0; const aberta = p.feridas.find((f) => !f.fechada);
      let d = Math.min(custo * 4, tetoPorCapitulo - ja, 100 - p.valor); if (aberta) d = Math.min(d, Math.max(0, aberta.antes - 5 - p.valor) + (aberta.reparado + d >= aberta.queda ? 5 : 0)); d = Math.max(0, d);
      p.valor += d; p.subiuNoCap[cap] = ja + d; let fechou = null; if (aberta) { aberta.reparado += custo * 4; if (aberta.reparado >= aberta.queda) { aberta.fechada = true; fechou = aberta.fato; } }
      return reg(p, 'reparo', d, cap, { ato, custo, ...(fechou ? { fechouFerida: fechou } : {}), ...(d < custo * 4 ? { limitado: ja + d >= tetoPorCapitulo ? 'teto do capítulo' : 'ferida aberta' } : {}) }); },
    historico: (a, b) => JSON.parse(JSON.stringify(par(a, b).historico)), exportar: () => JSON.parse(JSON.stringify(S)),
  };
}
