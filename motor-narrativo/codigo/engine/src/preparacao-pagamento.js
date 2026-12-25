/**
 * Motor narrativo — MN-G05: preparação, pista, promessa, prazo e pagamento. Cada preparação é plantada num capítulo, com
 * o que ela prepara (um fato ou um objeto/condição) e, se houver, prazo. O pagamento só é aceito se apontar uma
 * preparação ANTERIOR e se mudar alguma coisa: o estado do mundo (um evento confirmado no núcleo, com efeito) ou a
 * compreensão do leitor (um fato revelado ao leitor pela informação do leitor, MN-G04). Pagamento sem preparação é
 * recusado (deus ex machina); preparação que passa do prazo sem pagamento fica vencida; nada é pago duas vezes.
 */
export function criarRastreadorDePreparacoes(N, { leitor = null } = {}) {
  const P = new Map(); const log = [];
  return {
    plantar({ id, tipo, cap, prepara, prazo = null, texto = '' }) { if (!['pista', 'promessa', 'preparacao'].includes(tipo)) throw new Error(`tipo desconhecido: ${tipo}`); P.set(id, { id, tipo, cap, prepara, prazo, texto, pago: null }); leitor?.plantarPista?.(prepara, { cap, texto }); },
    pagar({ id, cap, evento = null, revela = null }) {
      const p = P.get(id); if (!p) { log.push({ recusado: id, motivo: 'sem preparação: seria deus ex machina' }); return { ok: false, motivo: 'sem preparação: seria deus ex machina' }; }
      if (p.pago) return { ok: false, motivo: `já pago no capítulo ${p.pago.cap}` }; if (cap <= p.cap) return { ok: false, motivo: 'o pagamento precisa vir depois da preparação' };
      let muda = null; if (evento) { const e = N.eventoPorId(evento); if (e && (e.efeitos || []).length) muda = { estado: e.id, efeitos: e.efeitos.length }; }
      if (!muda && revela && leitor) { const r = leitor.revelarAoLeitor(revela, { cap }); muda = { leitor: revela, tipo: r.tipo }; }
      if (!muda) return { ok: false, motivo: 'o pagamento não muda o estado nem a compreensão do leitor' };
      p.pago = { cap, ...muda }; log.push({ pago: id, de: p.cap, em: cap, ...muda }); return { ok: true, preparacao: { id, tipo: p.tipo, cap: p.cap }, ...muda };
    },
    situacao(cap) { return [...P.values()].map((p) => ({ id: p.id, tipo: p.tipo, estado: p.pago ? 'paga' : p.prazo != null && cap > p.prazo ? 'vencida' : 'aberta', plantadaEm: p.cap, prazo: p.prazo })); },
    get registro() { return log.map((x) => ({ ...x })); },
  };
}
