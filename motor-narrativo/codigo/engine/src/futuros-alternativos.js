/**
 * Motor narrativo — MN-O04: simulação de futuros alternativos em estados isolados. Cada opção roda numa cópia do núcleo
 * (restaurarNucleo a partir de exportarEstado, com o hash conferido), com o seu próprio gerador de ensaio (semente de
 * ensaio + nome da opção) — o núcleo de produção, os segredos e os geradores de produção não são tocados. A mesma
 * função de avaliação é aplicada às três (ou mais) opções, para que sejam comparáveis. Rejeitar uma simulação não deixa
 * rastro; escolher uma devolve só a descrição (quem chama decide emitir os eventos de verdade no núcleo de produção).
 */
import { restaurarNucleo } from './nucleo.js';
import { gerador } from './escritor.js';
export function simularFuturos(N, opcoes, { avaliar, preparar = null, horizonte = null, sementeEnsaio = 'ensaio', epistemicaEstrita = false }) {
  const base = N.exportarEstado(); const hashAntes = base.hash;
  const resultados = opcoes.map((op) => { const C = restaurarNucleo(base, { epistemicaEstrita }); preparar?.(C); const rnd = gerador(`${sementeEnsaio}|${op.nome}`); const recusados = [];
    for (const ev of op.eventos || []) { const id = C.emitir(ev.tipo, ev.papeis); if (!id) recusados.push(ev.tipo); }
    horizonte?.(C, rnd, op); return { nome: op.nome, metricas: avaliar(C, op), recusados, eventosSimulados: C.totalEventos() - N.totalEventos() }; });
  if (N.exportarEstado().hash !== hashAntes) throw new Error('simulação vazou para o núcleo de produção');
  return { opcoes: resultados, comparaveis: new Set(resultados.map((r) => Object.keys(r.metricas).sort().join())).size === 1 };
}
