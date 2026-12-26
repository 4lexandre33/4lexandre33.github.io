/**
 * Motor narrativo — MN-D06: efeitos diferidos. Uma consequência é agendada com causa (evento que a gera), prazo (dia do
 * mundo) e o evento que deve emitir. `vencer` emite as devidas uma única vez: o ID é estável (causa + chave), e o que
 * venceu fica marcado com o evento emitido, de modo que salvar, retomar ou repetir o lote não emite de novo. Cascata
 * limitada por profundidade (consequência de consequência) e por causa (quantas uma mesma causa pode gerar).
 * Estado serializável (exportar/importar); nada fica guardado no módulo.
 */
export function criarAgendaDiferida({ profundidadeMaxima = 3, porCausaMaxima = 8, itens = [] } = {}) {
  const A = new Map(itens.map((x) => [x.id, { ...x }]));
  /* MN-R02: pendentes num índice à parte (na ordem de A) e contagem por raiz — vencer e agendar não varrem o que já venceu */
  const pend = new Map(); const porRaiz = new Map(); for (const x of A.values()) { if (x.estado === 'pendente') pend.set(x.id, x); porRaiz.set(x.raiz, (porRaiz.get(x.raiz) || 0) + 1); }
  const porCausa = (c) => porRaiz.get(c) || 0;
  function agendar({ causa, chave, vence, evento, de = null }) {
    if (!causa || !chave || !(Number.isFinite(vence))) throw new Error('agendar: informe causa, chave e prazo (dia)');
    const id = `${causa}#${chave}`; if (A.has(id)) return { id, estado: 'ja_agendado' };
    const pai = de ? A.get(de) : null; const profundidade = pai ? pai.profundidade + 1 : 0; const raiz = pai ? pai.raiz : causa;
    if (profundidade > profundidadeMaxima) return { id, estado: 'recusado', motivo: `cascata além da profundidade ${profundidadeMaxima}` };
    if (porCausa(raiz) >= porCausaMaxima) return { id, estado: 'recusado', motivo: `causa ${raiz} já gerou ${porCausaMaxima} consequências` };
    const it = { id, causa, raiz, chave, vence, evento, profundidade, estado: 'pendente', emitido: null }; A.set(id, it); pend.set(id, it); porRaiz.set(raiz, (porRaiz.get(raiz) || 0) + 1); return { id, estado: 'pendente' };
  }
  /** emite, em ordem de prazo e ID, as pendentes que venceram até `dia`; `emitir(evento)` devolve o ID do evento ou null */
  function vencer(dia, emitir) {
    const devidas = [...pend.values()].filter((x) => x.estado === 'pendente' && x.vence <= dia).sort((a, b) => a.vence - b.vence || (a.id < b.id ? -1 : 1)); const feitos = [];
    for (const x of devidas) { const r = emitir({ ...x.evento, papeis: { ...(x.evento.papeis || {}), diferidoDe: x.causa, diferido: x.id } }); pend.delete(x.id); if (r) { x.estado = 'vencido'; x.emitido = r; x.venceuEm = dia; feitos.push(x.id); } else { x.estado = 'frustrado'; x.venceuEm = dia; } }
    return feitos;
  }
  return { agendar, vencer, pendentes: () => [...pend.values()].map((x) => ({ ...x })), item: (id) => (A.has(id) ? { ...A.get(id) } : null), exportar: () => ({ profundidadeMaxima, porCausaMaxima, itens: [...A.values()].map((x) => ({ ...x })) }) };
}
export const importarAgendaDiferida = (estado) => criarAgendaDiferida(estado);
