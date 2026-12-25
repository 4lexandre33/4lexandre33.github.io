/**
 * Motor narrativo — MN-F07: progressão de poder e consequências irreversíveis. Uma habilidade nova só entra por treino
 * suficiente (horas acumuladas, registradas com o capítulo) ou por um evento confirmado do núcleo que esteja autorizado
 * pelo autor; de outro jeito é recusada (sem poder "do nada"). Ganhar poder não apaga limitações anteriores: limitação só
 * sai por evento autorizado próprio para ela. Consequência marcada como irreversível (perder um braço, um pacto) não pode
 * ser desfeita por nenhum caminho comum; tentar devolve o motivo. Histórico completo por personagem.
 */
export function criarProgressaoDePoder(N, { treinoNecessario = 100, eventosAutorizados = [] } = {}) {
  const P = new Map(); const pessoa = (q) => { if (!P.has(q)) P.set(q, { habilidades: new Map(), limitacoes: new Map(), irreversiveis: new Map(), treino: new Map(), historico: [] }); return P.get(q); };
  return {
    treinar(q, hab, horas, cap) { const p = pessoa(q); p.treino.set(hab, (p.treino.get(hab) || 0) + horas); p.historico.push({ tipo: 'treino', hab, horas, cap }); return p.treino.get(hab); },
    adquirir(q, hab, { via, evento = null, cap }) { const p = pessoa(q); if (p.habilidades.has(hab)) return { ok: false, motivo: `${q} já tem ${hab}` };
      if (via === 'treino') { const h = p.treino.get(hab) || 0; if (h < treinoNecessario) return { ok: false, motivo: `treino insuficiente: ${h} de ${treinoNecessario} horas` }; }
      else if (via === 'evento') { const e = evento && N.eventoPorId(evento); if (!e) return { ok: false, motivo: 'evento inexistente' }; if (!eventosAutorizados.includes(e.tipo)) return { ok: false, motivo: `evento ${e.tipo} não autorizado para dar poder` }; }
      else return { ok: false, motivo: 'aquisição precisa de treino ou de evento autorizado' };
      p.habilidades.set(hab, { via, evento, cap }); p.historico.push({ tipo: 'adquiriu', hab, via, evento, cap }); return { ok: true, limitacoesMantidas: [...p.limitacoes.keys()] }; },
    limitar(q, lim, { cap, removivelPor = null }) { const p = pessoa(q); p.limitacoes.set(lim, { cap, removivelPor }); p.historico.push({ tipo: 'limitacao', lim, cap }); },
    removerLimitacao(q, lim, { evento, cap }) { const p = pessoa(q); const l = p.limitacoes.get(lim); if (!l) return { ok: false, motivo: 'limitação inexistente' }; const e = evento && N.eventoPorId(evento);
      if (!e || !l.removivelPor || e.tipo !== l.removivelPor) return { ok: false, motivo: `${lim} só sai por evento ${l.removivelPor ?? 'nenhum (permanente)'}` }; p.limitacoes.delete(lim); p.historico.push({ tipo: 'removeu-limitacao', lim, evento, cap }); return { ok: true }; },
    marcarIrreversivel(q, consequencia, { cap, evento }) { const p = pessoa(q); p.irreversiveis.set(consequencia, { cap, evento }); p.historico.push({ tipo: 'irreversivel', consequencia, cap, evento }); },
    desfazer(q, consequencia) { const p = pessoa(q); if (p.irreversiveis.has(consequencia)) return { ok: false, motivo: `${consequencia} é irreversível (capítulo ${p.irreversiveis.get(consequencia).cap})` }; return { ok: true }; },
    ver(q) { const p = pessoa(q); return { habilidades: [...p.habilidades.keys()], limitacoes: [...p.limitacoes.keys()], irreversiveis: [...p.irreversiveis.keys()], historico: p.historico.map((x) => ({ ...x })) }; },
  };
}
