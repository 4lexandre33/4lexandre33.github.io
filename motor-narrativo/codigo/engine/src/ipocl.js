/**
 * Motor narrativo — v4.40 · P06-B: intenção do autor × intenção do personagem (princípios do IPOCL, Riedl & Young).
 *
 * O autor quer que aconteça algo (Caio trai Ana). No IPOCL, isso só vale se algum agente tiver motivo próprio para fazer:
 * a ação precisa de um quadro de intenção — o agente, o objetivo dele, o evento que fez nascer o motivo — e não pode ser
 * só a vontade do autor. `realizarIntencaoAutoral` procura um agente com motivo (pela função `motivoDe`); se ninguém tem,
 * não força a ação: replaneja, tentando um dos "passos de motivação" que o autor oferece (um acontecimento que crie o
 * motivo — uma mentira, uma ofensa, uma perda), e só então a ação acontece, ligada ao motivo como causa.
 *
 * `quadrosDeIntencao(N)` monta os quadros do histórico; `acoesSemIntencao(N)` lista as ações voluntárias que não
 * apontam intenção (nem pelo campo intencao, nem por causa declarada) — o que o IPOCL não deixa acontecer.
 */

/** Ações voluntárias: as que um agente escolhe fazer (as do mundo e as involuntárias ficam de fora). */
export const VOLUNTARIAS = new Set(['pegar', 'largar', 'mover', 'abrir', 'fechar', 'acender', 'apagar', 'ferir', 'curar', 'mentir', 'desmentir', 'interferir', 'escolher', 'guardar', 'retirar', 'emprestar', 'devolver', 'transferir_propriedade', 'destruir', 'mudar_relacao', 'guardar_segredo', 'praticar_habilidade', 'ensinar_habilidade', 'pagar', 'contribuir', 'formar_faccao', 'derrubar_lider', 'agir_fora_de_cena', 'resolver_cena']);

/**
 * desejo: { acao, papeis (com o agente como ?agente), candidatos: [chaves], descricao }.
 * motivoDe(N, candidato, desejo) → null | { objetivo, evento (o que fez nascer o motivo), forca }.
 * passosDeMotivacao: [{ descricao, para: candidato, emitir: [{ tipo, papeis, opcoes }] }] — o que o autor pode fazer acontecer
 * no mundo para que alguém passe a ter motivo (cada passo também é uma ação de alguém, com intenção própria).
 */
export function realizarIntencaoAutoral(N, desejo, { motivoDe, passosDeMotivacao = [] } = {}) {
  const registro = [];
  const tentar = () => {
    const comMotivo = desejo.candidatos.map((k) => ({ k, m: motivoDe(N, k, desejo) })).filter((x) => x.m).sort((a, b) => b.m.forca - a.m.forca);
    if (!comMotivo.length) return null;
    const { k, m } = comMotivo[0]; const papeis = Object.fromEntries(Object.entries(desejo.papeis).map(([p, v]) => [p, v === '?agente' ? k : v]));
    const ev = N.emitir(desejo.acao, papeis, { intencao: m.objetivo, causas: [m.evento].filter(Boolean), fonte: 'agente' });
    registro.push({ passo: 'realizou', agente: k, evento: ev, motivo: m.objetivo, por: m.evento }); return ev;
  };
  let ev = tentar(); if (ev) return { ok: true, evento: ev, registro };
  registro.push({ passo: 'sem motivo', motivo: `nenhum de ${desejo.candidatos.join(', ')} tem motivo para ${desejo.descricao || desejo.acao}` });
  for (const pm of passosDeMotivacao) { // replaneja: um acontecimento que crie o motivo, em ordem de preferência
    const ids = []; for (const x of pm.emitir) { const e = N.emitir(x.tipo, x.papeis, x.opcoes || {}); if (e) ids.push(e); }
    registro.push({ passo: 'motivação', descricao: pm.descricao, eventos: ids });
    ev = tentar(); if (ev) return { ok: true, evento: ev, registro };
  }
  registro.push({ passo: 'desistiu', motivo: 'nenhum passo de motivação deu motivo a alguém: o acontecimento não é forçado' });
  return { ok: false, evento: null, registro };
}

/** Quadros de intenção do histórico: por agente e intenção, as ações que ela explica e o que a motivou. */
export function quadrosDeIntencao(N, { de = 1, ate = N.capAtual?.() ?? 1e9 } = {}) {
  const evs = N.eventosEntre ? N.eventosEntre(de, ate) : N.eventos; const quadros = new Map();
  for (const e of evs) {
    if (!VOLUNTARIAS.has(e.tipo) || !e.agente) continue;
    const k = e.agente + '|' + (e.intencao || '(sem intenção)'); let q = quadros.get(k);
    if (!q) quadros.set(k, (q = { agente: N.entidadePorId(e.agente)?.nome ?? e.agente, intencao: e.intencao || null, motivacao: [...(e.causas || [])], acoes: [] }));
    q.acoes.push(e.id); for (const c of e.causas || []) if (!q.motivacao.includes(c)) q.motivacao.push(c);
  }
  return [...quadros.values()];
}
/** Ações voluntárias sem intenção que as explique (nem intenção declarada, nem causa). */
export function acoesSemIntencao(N, opcoes) { return quadrosDeIntencao(N, opcoes).filter((q) => !q.intencao && !q.motivacao.length).flatMap((q) => q.acoes); }
