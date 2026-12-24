/**
 * Motor narrativo — MN-C06: marcos canônicos como contratos de evento e resultado. Um marco só é confirmado por um
 * evento confirmado do tipo certo, com os participantes do contrato, dentro da janela, cujo efeito (ou estado logo
 * depois) cumpre o resultado esperado. Uma cena do mesmo tipo, ou uma luta qualquer, não prova o marco.
 * Estados: confirmado (com evidência), tipo-sem-resultado (houve o evento certo, mas o resultado não veio), impossivel
 * (o resultado ficou impossível — participante morto), pendente (janela aberta), futuro (janela ainda não chegou) e
 * nao-aconteceu (janela passou). Marco: { id, tipo, participantes: [apelido], resultadoEsperado: { atributo, valor,
 * sujeito } | { fato, quem }, janela: { cap, ate } }.
 */
export function avaliarContratos(N, marcos) {
  const cap = N.capAtual(); const out = [];
  for (const m of marcos) {
    const ids = (m.participantes || []).map((p) => N.acharEntidade(p) ?? p); const r = m.resultadoEsperado || {}; const ate = m.janela?.ate ?? m.janela?.cap;
    const naJanela = (e) => e.instante.cap >= (m.janela?.cap ?? 0) && e.instante.cap <= (ate ?? Infinity);
    const candidatos = (N.eventos || []).filter((e) => e.tipo === m.tipo && ids.every((id) => Object.values(e.papeis).includes(id)));
    const cumpre = (e) => { if (r.fato) return N.sabe(r.quem, r.fato) && (N.saberDe(r.quem, r.fato)?.evidencia === e.id || (e.efeitos || []).some((f) => f.objeto === r.fato));
      if (r.atributo) { const suj = N.acharEntidade(r.sujeito) ?? r.sujeito; return (e.efeitos || []).some((f) => f.sujeito === suj && [f.atributo, f.objeto, f.tipo].includes(r.atributo) && f.valor === r.valor); }
      return true; };
    const ok = candidatos.find((e) => naJanela(e) && cumpre(e));
    const sujR = r.sujeito ? N.acharEntidade(r.sujeito) ?? r.sujeito : null; const morto = sujR && N.estado.fisico?.[sujR]?.vivo === false && !(r.atributo === 'vivo' && r.valor === false);
    let estado; if (ok) estado = 'confirmado'; else if (morto) estado = 'impossivel'; else if (candidatos.some(naJanela)) estado = cap > ate ? 'tipo-sem-resultado' : 'pendente'; else if (cap < (m.janela?.cap ?? 0)) estado = 'futuro'; else if (cap <= ate) estado = 'pendente'; else estado = 'nao-aconteceu';
    out.push({ id: m.id, estado, evidencia: ok?.id ?? null, candidatos: candidatos.map((e) => e.id), ...(morto ? { motivo: `${r.sujeito} está morto` } : {}) });
  }
  return out;
}
