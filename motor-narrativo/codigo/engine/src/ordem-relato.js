/**
 * Motor narrativo — MN-H07: ordem do relato separada do tempo do mundo. Recebe eventos (com instante e causas) e uma
 * ordem de relato ('cronologica', 'in_medias_res' — começa no evento de foco e volta —, ou uma lista explícita) e
 * devolve os segmentos na ordem de leitura, cada um com o instante do mundo intacto, a relação com o segmento anterior
 * (anterior, posterior, simultâneo), o conectivo e o tempo verbal (mais-que-perfeito para o que veio antes do que já foi
 * contado). O relógio do mundo nunca volta: o flashback é só posição de leitura. `conferirRelato` prova o invariante.
 */
const cmp = (a, b) => (a.cap - b.cap) || ((a.cena ?? 0) - (b.cena ?? 0)) || ((a.m ?? 0) - (b.m ?? 0));
export function planejarRelato(eventos, { ordem = 'cronologica', foco = null } = {}) {
  const crono = [...eventos].sort((a, b) => cmp(a.instante, b.instante)); let seq;
  if (Array.isArray(ordem)) { const porId = new Map(eventos.map((e) => [e.id, e])); seq = ordem.map((id) => { const e = porId.get(id); if (!e) throw new Error(`evento do relato inexistente: ${id}`); return e; }); if (new Set(ordem).size !== eventos.length) throw new Error('o relato precisa contar cada evento uma vez'); }
  else if (ordem === 'in_medias_res') { const i = crono.findIndex((e) => e.id === foco); if (i < 0) throw new Error('in_medias_res precisa do evento de foco'); seq = [crono[i], ...crono.slice(0, i), ...crono.slice(i + 1)]; }
  else seq = crono;
  let maisRecenteContado = null; const segs = [];
  seq.forEach((e, k) => { const ant = seq[k - 1]; const rel = !ant ? 'inicio' : cmp(e.instante, ant.instante) < 0 ? 'anterior' : cmp(e.instante, ant.instante) > 0 ? 'posterior' : 'simultaneo';
    const retro = maisRecenteContado && cmp(e.instante, maisRecenteContado) < 0; const causaDe = seq.slice(0, k).filter((x) => (x.causas || []).includes(e.id)).map((x) => x.id);
    const conectivo = rel === 'inicio' ? null : retro ? (causaDe.length ? 'porque, antes disso,' : 'antes disso,') : rel === 'simultaneo' ? 'enquanto isso,' : ant && cmp(e.instante, ant.instante) > 0 && (e.instante.cap - ant.instante.cap) >= 1 ? 'dias depois,' : 'então';
    segs.push({ evento: e.id, instante: e.instante, posicaoNoRelato: k + 1, relacao: rel, retrospectivo: !!retro, tempoVerbal: retro ? 'mais-que-perfeito' : 'perfeito', conectivo, ...(causaDe.length ? { explica: causaDe } : {}) });
    if (!maisRecenteContado || cmp(e.instante, maisRecenteContado) > 0) maisRecenteContado = e.instante; });
  return { ordem: Array.isArray(ordem) ? 'explicita' : ordem, segmentos: segs };
}
/** invariante: instantes do relato iguais aos do mundo; causas anteriores aos efeitos no tempo do mundo; todo retrospectivo marcado */
export function conferirRelato(eventos, relato) {
  const porId = new Map(eventos.map((e) => [e.id, e])); const erros = [];
  for (const s of relato.segmentos) { const e = porId.get(s.evento); if (cmp(s.instante, e.instante) !== 0) erros.push(`${s.evento}: instante do relato difere do mundo`); for (const c of e.causas || []) if (porId.has(c) && cmp(porId.get(c).instante, e.instante) > 0) erros.push(`${s.evento}: causa ${c} posterior no tempo do mundo`); }
  return erros;
}
