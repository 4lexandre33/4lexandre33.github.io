/**
 * Motor narrativo — MN-C05: custo, conversão e proibição de poderes entre universos.
 * Regra: { id, de, para, poder, vira, recurso, custo, proibido?, motivo?, autorizadaPor }. Um poder do viajante só
 * funciona no destino se há regra autorizada para aquele par de universos: vira outro poder do destino, pagando o
 * custo no recurso do destino. Sem regra, fica indisponível (com o motivo); com regra de proibição, proibido. Usar um
 * poder convertido emite 'usar_tecnica' no núcleo, que recusa o uso sem recurso suficiente. Regra sem autor é recusada.
 */
export function criarConversaoEntreUniversos({ regras = [] } = {}) {
  const R = []; const add = (r) => { if (!r?.autorizadaPor) throw new Error(`regra ${r?.id ?? '?'} sem autorização (autorizadaPor)`); if (!r.proibido && (!r.vira || !r.recurso || !(r.custo >= 0))) throw new Error(`regra ${r.id}: conversão precisa de vira, recurso e custo`); R.push({ ...r }); };
  regras.forEach(add);
  function situacao(poder, de, para) { const r = R.find((x) => x.de === de && x.para === para && x.poder === poder); if (!r) return { poder, estado: 'indisponivel', motivo: `sem regra autorizada de ${de} para ${para}` };
    if (r.proibido) return { poder, estado: 'proibido', motivo: r.motivo || 'proibido pelo autor', regra: r.id }; return { poder, estado: 'disponivel', vira: r.vira, recurso: r.recurso, custo: r.custo, regra: r.id }; }
  return {
    autorizar: add,
    converter: (viajante, de, para) => (viajante.poderes || []).map((p) => situacao(p, de, para)),
    /** usa o poder no núcleo: só se disponível; o núcleo cobra o custo e recusa sem recurso */
    usar(N, quem, poder, de, para) { const s = situacao(poder, de, para); if (s.estado !== 'disponivel') return { ok: false, ...s };
      try { const id = N.emitir('usar_tecnica', { agente: quem, tecnica: s.vira, recurso: s.recurso, custo: s.custo }); return { ok: !!id, evento: id, ...s }; } catch (e) { return { ok: false, ...s, estado: 'recusado', motivo: e.message }; } },
  };
}
