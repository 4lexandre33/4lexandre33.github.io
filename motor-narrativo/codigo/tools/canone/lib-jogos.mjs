// CC-A01: linha do tempo de jogos de luta. Um catálogo de jogos dá a ordem da história (ordemHistoria) separada da ordem de
// lançamento (ano), cada jogo com fonte e com os eventos da franquia que contam o enredo dele. Final de personagem não canônico
// (naoCanonico: true) nunca entra como evento da continuidade principal.
/** Erros do catálogo de jogos `C` contra a franquia `F` (lista vazia = válido). */
export function validarCatalogoJogos(C, F) {
  const erros = []; const fontes = new Set([...(F.franquia.fontes || []).map((f) => f.id), ...(C.fontes || []).map((f) => f.id)]);
  const evs = new Map(F.eventos.eventos.map((e) => [e.id, e])); const principal = F.franquia.continuidades.find((c) => c.canonicidade === 'principal')?.id;
  const ordens = new Set();
  for (const j of C.jogos || []) {
    if (!Number.isFinite(j.ordemHistoria)) erros.push(`${j.titulo}: sem ordem na história`); else if (ordens.has(j.ordemHistoria)) erros.push(`${j.titulo}: ordem repetida`); else ordens.add(j.ordemHistoria);
    if (!Number.isFinite(j.ano)) erros.push(`${j.titulo}: sem ano de lançamento`);
    if (!(j.fontes || []).length || !j.fontes.every((f) => fontes.has(f))) erros.push(`${j.titulo}: fonte ausente ou desconhecida`);
    for (const e of j.enredo || []) { const ev = evs.get(e); if (!ev) erros.push(`${j.titulo}: evento ${e} não existe`); else if ((ev.cont || principal) !== principal) erros.push(`${j.titulo}: ${e} não é da continuidade principal`); }
    for (const fn of j.finaisNaoCanonicos || []) { if (evs.has(fn.evento) && !(evs.get(fn.evento).cont && evs.get(fn.evento).cont !== principal)) erros.push(`${j.titulo}: final não canônico ${fn.evento} está na continuidade principal`); }
  }
  for (const e of F.eventos.eventos) if (e.naoCanonico && (e.cont || principal) === principal) erros.push(`evento ${e.id}: final não canônico não pode estar na continuidade principal`);
  return erros;
}
/** true quando a ordem da história difere da ordem de lançamento em pelo menos um par de jogos. */
export function ordemDifereDoLancamento(C) {
  const porHistoria = [...C.jogos].sort((a, b) => a.ordemHistoria - b.ordemHistoria).map((j) => j.ano);
  return porHistoria.some((a, i) => i > 0 && a < porHistoria[i - 1]);
}
