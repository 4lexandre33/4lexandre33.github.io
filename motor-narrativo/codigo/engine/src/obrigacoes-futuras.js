/**
 * Motor narrativo — MN-N05: obrigações futuras com disparador por condição, guardadas no diário durável.
 * Abrir grava um evento 'prometer' (devedor, credor, objeto, janela, disparador, prioridade, política de adiamento).
 * Uma obrigação fica 'aguardando' até o disparador se cumprir (um evento do tipo pedido, com os participantes pedidos,
 * depois da abertura), aí fica 'exigivel'; passada a janela sem pagamento, 'vencida'. Pagar grava 'cumprir' com ID
 * derivado da promessa e a promessa nas causas: pagar de novo devolve 'ja_paga' e não grava nada (nem dispara de novo).
 * Adiar grava 'adiar' e respeita o máximo da política. Tudo é consulta exata ao diário (índice por termo), então vale
 * no capítulo 100000 e depois de reabrir o banco.
 */
const ev = (id, tipo, cap, participantes, causas = [], extra = {}) => ({ id, tipo, instante: { cap }, participantes: participantes.map((p) => ({ id: p })), efeitos: [], causas, ...extra });
export async function abrirObrigacao(D, obra, ramo, { id, devedor, credor, objeto, cap, janela = { de: cap, ate: null }, disparador = null, prioridade = 1, adiamentosMax = 0 }) {
  await D.anexar(obra, ramo, [ev(id, 'prometer', cap, [devedor, credor], [], { papeis: { devedor, credor, objeto }, obrigacao: { janela, disparador, prioridade, adiamentosMax } })]); return id;
}
async function estadoDe(D, obra, ramo, p, cap) {
  const ligados = await D.porTermo(obra, ramo, 'causa:' + p.id); const pago = ligados.find((x) => x.tipo === 'cumprir'); if (pago) return { situacao: 'paga', por: pago.id };
  const adiamentos = ligados.filter((x) => x.tipo === 'adiar').length; const o = p.obrigacao; const ate = o.janela.ate == null ? Infinity : o.janela.ate + adiamentos * (o.adiaPor ?? 10);
  if (cap > ate) return { situacao: 'vencida', adiamentos };
  let disparou = null; if (!o.disparador) disparou = { motivo: 'sem condição' }; else { const d = o.disparador; const cands = await D.porTermo(obra, ramo, 'ent:' + d.participantes[0]);
    const x = cands.find((e) => e.tipo === d.tipoEvento && e.pos > p.pos && d.participantes.every((q) => (e.participantes || []).some((y) => y.id === q))); if (x) disparou = { motivo: `${d.tipoEvento} em ${x.id}`, evento: x.id }; }
  return { situacao: disparou && cap >= o.janela.de ? 'exigivel' : 'aguardando', disparador: disparou, adiamentos, prioridade: o.prioridade };
}
export async function situacaoDasObrigacoes(D, obra, ramo, { cap, devedor = null }) {
  const ps = devedor ? (await D.porTermo(obra, ramo, 'ent:' + devedor)).filter((e) => e.tipo === 'prometer') : (await D.eventos(obra, ramo)).filter((e) => e.tipo === 'prometer');
  const out = []; for (const p of ps) out.push({ id: p.id, devedor: p.papeis.devedor, credor: p.papeis.credor, objeto: p.papeis.objeto, aberta: p.instante.cap, ...(await estadoDe(D, obra, ramo, p, cap)) }); return out.sort((a, b) => (b.prioridade ?? 0) - (a.prioridade ?? 0));
}
export async function pagarObrigacao(D, obra, ramo, idPromessa, { cap, evidencia = null }) {
  const p = await D.porId(obra, ramo, idPromessa); if (!p || p.tipo !== 'prometer') throw Object.assign(new Error(`obrigação inexistente: ${idPromessa}`), { codigo: 'ORFA' });
  const s = await estadoDe(D, obra, ramo, p, cap); if (s.situacao === 'paga') return { estado: 'ja_paga', por: s.por }; if (s.situacao !== 'exigivel') return { estado: 'nao_exigivel', situacao: s.situacao };
  const id = `cumprir:${idPromessa}`; await D.anexar(obra, ramo, [ev(id, 'cumprir', cap, [p.papeis.devedor, p.papeis.credor], [{ id: idPromessa, tipo: 'resultado' }], { evidencia })]); return { estado: 'paga', evento: id };
}
export async function adiarObrigacao(D, obra, ramo, idPromessa, { cap, motivo }) {
  const p = await D.porId(obra, ramo, idPromessa); const s = await estadoDe(D, obra, ramo, p, cap); if (s.adiamentos >= p.obrigacao.adiamentosMax) return { estado: 'recusado', motivo: `política permite ${p.obrigacao.adiamentosMax} adiamento(s)` };
  const id = `adiar:${idPromessa}:${s.adiamentos + 1}`; await D.anexar(obra, ramo, [ev(id, 'adiar', cap, [p.papeis.devedor], [{ id: idPromessa, tipo: 'obstaculo' }], { motivo })]); return { estado: 'adiado', evento: id };
}
