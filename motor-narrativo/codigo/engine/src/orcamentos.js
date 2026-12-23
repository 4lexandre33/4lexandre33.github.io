/**
 * Motor narrativo — v5.27 · P15-D-01: orçamentos adaptativos por subsistema, com comportamento seguro.
 *
 * Cada subsistema caro tem um orçamento em milissegundos por capítulo: os agentes fora de cena, a cascata de
 * consequências e a revisão. Por padrão não há orçamento, e a obra sai igual. Quando um subsistema estoura, ele
 * não é interrompido no meio: o capítulo termina inteiro e consistente. O orçamento age no capítulo seguinte,
 * descendo um nível de degradação (fazer menos, nunca fazer errado). Depois de alguns capítulos dentro do orçamento,
 * o subsistema sobe um nível de volta. Toda mudança de nível fica registrada, com o gasto, o orçamento e o efeito.
 *
 * O estado vive dentro da obra (criarOrcamentos é chamado por gerarObra). O relógio pode ser injetado, para que um
 * teste possa estourar o orçamento de forma determinística.
 */
import { exporEstado } from './serializacao.js';
export const SUBSISTEMAS_ORCAMENTO = Object.freeze(['agentes', 'cascata', 'revisao']);
/** O que cada nível faz, por subsistema (o nível 0 é o normal). */
export const DEGRADACAO = Object.freeze({
  agentes: ['todos os relevantes simulam com detalhe', 'só os 2 primeiros relevantes simulam com detalhe', 'ninguém simula com detalhe (todos resumidos)'],
  cascata: ['consequências até o limite do capítulo', 'metade das consequências por capítulo', 'só 1 consequência por capítulo'],
  revisao: ['todas as rodadas de revisão', 'uma rodada a menos', 'revisão pulada'],
});
export const NIVEL_MAXIMO = 2;

/** Confere os orçamentos pedidos: { agentes?: ms, cascata?: ms, revisao?: ms }. → { orcamentos, erros } */
export function validarOrcamentos(pedidos = {}) {
  const orcamentos = {}; const erros = [];
  for (const [k, v] of Object.entries(pedidos || {})) {
    if (!SUBSISTEMAS_ORCAMENTO.includes(k)) { erros.push(`subsistema sem orçamento: ${k} (conhecidos: ${SUBSISTEMAS_ORCAMENTO.join(', ')})`); continue; }
    if (typeof v !== 'number' || !Number.isFinite(v) || v < 0 || v > 600000) { erros.push(`orçamento de ${k} deve ser um número de 0 a 600000 ms (recebido: ${v})`); continue; }
    if (v > 0) orcamentos[k] = v;
  }
  return { orcamentos, erros };
}

/**
 * criarOrcamentos(pedidos, { relogio, folga }) → { nivel, medir, exportar, _estado }
 * medir(sub, cap, fn): roda fn(nivel) inteira, mede o gasto e ajusta o nível para o próximo capítulo.
 */
export function criarOrcamentos(pedidos = {}, { relogio = Date.now, folga = 3 } = {}) {
  const { orcamentos, erros } = validarOrcamentos(pedidos);
  if (erros.length) throw new Error('orçamentos inválidos: ' + erros.join('; '));
  const est = Object.fromEntries(SUBSISTEMAS_ORCAMENTO.map((s) => [s, { nivel: 0, dentro: 0, estouros: 0, gastoTotal: 0, medicoes: 0 }]));
  const registro = [];
  const nivel = (sub) => (orcamentos[sub] ? est[sub].nivel : 0);
  function medir(sub, cap, fn) {
    if (!orcamentos[sub]) return fn(0);
    const e = est[sub]; const n = e.nivel; const t0 = relogio(); const r = fn(n); const gasto = Math.max(0, relogio() - t0);
    e.gastoTotal += gasto; e.medicoes++;
    if (gasto > orcamentos[sub]) {
      e.estouros++; e.dentro = 0;
      if (e.nivel < NIVEL_MAXIMO) { e.nivel++; registro.push({ cap, subsistema: sub, gasto, orcamento: orcamentos[sub], de: n, para: e.nivel, efeito: DEGRADACAO[sub][e.nivel], motivo: 'estourou o orçamento' }); }
      else registro.push({ cap, subsistema: sub, gasto, orcamento: orcamentos[sub], de: n, para: n, efeito: DEGRADACAO[sub][n], motivo: 'estourou no nível mais baixo (continua degradado, sem parar)' });
    } else if (e.nivel > 0 && ++e.dentro >= folga) {
      e.dentro = 0; e.nivel--; registro.push({ cap, subsistema: sub, gasto, orcamento: orcamentos[sub], de: n, para: e.nivel, efeito: DEGRADACAO[sub][e.nivel], motivo: `${folga} capítulos dentro do orçamento` });
    }
    if (registro.length > 200) registro.splice(0, registro.length - 200);
    return r;
  }
  return exporEstado({
    nivel, medir, orcamentos,
    exportar: () => ({ orcamentos: { ...orcamentos }, niveis: Object.fromEntries(SUBSISTEMAS_ORCAMENTO.map((s) => [s, nivel(s)])), porSubsistema: Object.fromEntries(Object.entries(est).filter(([s]) => orcamentos[s]).map(([s, e]) => [s, { estouros: e.estouros, medicoes: e.medicoes, gastoMedio: e.medicoes ? +(e.gastoTotal / e.medicoes).toFixed(1) : 0 }])), registro: registro.slice(-50).map((x) => ({ ...x })) }),
  }, { est, registro });
}
