/**
 * Motor narrativo — MN-D09: cânone validado no registro confirmado (o diário durável, não o estado em memória) e
 * impacto de retcon. `validarCanoneNoDiario` aplica os contratos de marco (tipo, participantes, janela, resultado nos
 * efeitos) aos eventos confirmados do ramo. `impactoDeRetcon` diz, para uma mudança num evento, todos os dependentes
 * (consulta causal) e a primeira cena afetada — o próprio evento e o que vier depois dele na ordem do diário, com
 * capítulo e cena. `aplicarRetcon` nunca reescreve: cria um ramo que diverge logo antes do evento mudado, grava ali a
 * versão nova e deixa o ramo anterior intacto.
 */
export async function validarCanoneNoDiario(D, obra, ramo, marcos, { capAtual }) {
  const evs = await D.eventos(obra, ramo); const out = [];
  for (const m of marcos) { const ate = m.janela?.ate ?? m.janela?.cap; const r = m.resultadoEsperado || {};
    const cand = evs.filter((e) => e.tipo === m.tipo && (m.participantes || []).every((p) => (e.participantes || []).some((x) => x.id === p)));
    const naJanela = cand.filter((e) => e.instante.cap >= (m.janela?.cap ?? 0) && e.instante.cap <= ate);
    const cumpre = (e) => !r.atributo || (e.efeitos || []).some((f) => f.sujeito === r.sujeito && [f.atributo, f.objeto, f.tipo].includes(r.atributo) && f.valor === r.valor);
    const ok = naJanela.find(cumpre);
    out.push({ id: m.id, estado: ok ? 'confirmado' : naJanela.length ? (capAtual > ate ? 'tipo-sem-resultado' : 'pendente') : capAtual < (m.janela?.cap ?? 0) ? 'futuro' : capAtual <= ate ? 'pendente' : 'nao-aconteceu', evidencia: ok?.id ?? null, pos: ok?.pos ?? null }); }
  return out;
}
export async function impactoDeRetcon(D, obra, ramo, idEvento) {
  const e = await D.porId(obra, ramo, idEvento); if (!e) throw Object.assign(new Error(`retcon: evento inexistente ${idEvento}`), { codigo: 'ORFA' });
  const dep = await D.consultaCausal(obra, ramo, { evento: idEvento, direcao: 'dependentes', porPagina: 1e6 }); const pos = new Map((await D.eventos(obra, ramo)).map((x) => [x.id, x]));
  const afetados = [e, ...dep.nos.map((n) => pos.get(n.id))].sort((a, b) => a.pos - b.pos);
  const p = afetados[0]; return { evento: idEvento, posicao: e.pos, afetados: afetados.map((x) => ({ id: x.id, cap: x.instante.cap, cena: x.instante.cena ?? null })), primeiraCenaAfetada: { evento: p.id, cap: p.instante.cap, cena: p.instante.cena ?? null }, dependentes: dep.nos.length };
}
export async function aplicarRetcon(D, obra, ramo, idEvento, novaVersao, { novoRamo }) {
  const imp = await impactoDeRetcon(D, obra, ramo, idEvento); await D.criarRamo(obra, novoRamo, { pai: ramo, divergencia: imp.posicao - 1 });
  await D.anexar(obra, novoRamo, [{ ...novaVersao, id: novaVersao.id ?? `${idEvento}~retcon` }]); return { ...imp, novoRamo, preservado: ramo };
}
