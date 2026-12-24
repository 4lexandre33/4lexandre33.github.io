/**
 * Motor narrativo — MN-E06: escolha, fala e lembrança condicionadas ao que o personagem pode acessar.
 * Cada alternativa declara os fatos que a favorecem ou a vetam; só contam os fatos que o personagem sabe ou crê (pelo
 * núcleo). A decisão vem com a justificativa: quais fatos pesaram, de onde ele soube (método, fonte, evento) e quais
 * fatos relevantes ele NÃO sabia (e por isso não pesaram). A fala só afirma o que ele acessa; a lembrança também.
 */
export function decidirComAcesso(N, quem, alternativas) {
  const id = typeof quem === 'string' && quem.startsWith('ent_') ? quem : N.pers(quem);
  const sabe = (f) => N.sabe(quem, f) || N.sabe(id, f); const prov = (f) => N.saberDe(quem, f) || N.saberDe(id, f);
  const acesso = (fato) => { if (sabe(fato)) return { como: 'sabe', prov: prov(fato) }; const c = N.crencaDe(id, fato); return c && c.estado !== 'abandonada' ? { como: 'crê', prov: c } : null; };
  const avaliadas = alternativas.map((a) => { let nota = a.base ?? 0; const pesaram = []; const ignorados = []; let vetada = null;
    for (const [fato, peso] of Object.entries(a.favorecem || {})) { const x = acesso(fato); if (x) { nota += peso; pesaram.push({ fato, peso, como: x.como, metodo: x.prov?.metodo ?? x.prov?.tipo ?? null, fonte: x.prov?.fonte ?? null, evidencia: x.prov?.evidencia ?? null }); } else ignorados.push(fato); }
    for (const fato of a.vetam || []) { const x = acesso(fato); if (x) { vetada = { fato, como: x.como, evidencia: x.prov?.evidencia ?? null }; break; } else ignorados.push(fato); }
    return { acao: a.acao, nota: vetada ? -Infinity : nota, vetada, pesaram, ignorados }; });
  const ord = [...avaliadas].sort((a, b) => b.nota - a.nota || (a.acao < b.acao ? -1 : 1)); const escolhida = ord[0];
  return { quem: id, acao: escolhida.acao, justificativa: { pesaram: escolhida.pesaram, vetada: escolhida.vetada, recusadas: ord.slice(1).map((x) => ({ acao: x.acao, nota: x.nota, vetada: x.vetada })), naoSabia: [...new Set(avaliadas.flatMap((x) => x.ignorados))] } };
}
/** o que o personagem pode dizer (afirmar) dentre os fatos do assunto */
export function falaAcessivel(N, quem, fatos) { const id = typeof quem === 'string' && quem.startsWith('ent_') ? quem : N.pers(quem); return fatos.filter((f) => N.sabe(quem, f) || N.sabe(id, f) || (N.crencaDe(id, f) && N.crencaDe(id, f).estado !== 'abandonada')); }

/**
 * MN-N02 · registra a decisão no núcleo como evento 'escolher', com o retrato da época: alternativas com utilidade,
 * vetos e o que pesou (com a evidência), o que ele não sabia, e os valores dele naquele momento. A explicação depois
 * lê esse retrato, não o conhecimento atual.
 */
export function registrarDecisao(N, quem, alternativas, { valores = {}, causas = [] } = {}) {
  const d = decidirComAcesso(N, quem, alternativas); const avaliadas = [{ acao: d.acao, nota: null, vetada: d.justificativa.vetada }, ...d.justificativa.recusadas];
  const retrato = { escolhida: d.acao, alternativas: alternativas.map((a) => { const x = avaliadas.find((y) => y.acao === a.acao) || {}; return { acao: a.acao, utilidade: a.acao === d.acao ? null : x.nota, vetada: x.vetada || null }; }),
    pesaram: d.justificativa.pesaram, naoSabia: d.justificativa.naoSabia, valores: JSON.parse(JSON.stringify(valores)), capitulo: N.capAtual?.() ?? null };
  const escolhida = alternativas.find((a) => a.acao === d.acao); retrato.alternativas.find((a) => a.acao === d.acao).utilidade = (escolhida.base ?? 0) + d.justificativa.pesaram.reduce((s, p) => s + p.peso, 0);
  const id = N.emitir('escolher', { agente: quem, escolhida: d.acao, descartada: retrato.alternativas.filter((a) => a.acao !== d.acao).map((a) => a.acao).join(' | '), retrato: JSON.stringify(retrato) }, { causas: [...causas, ...d.justificativa.pesaram.map((p) => p.evidencia).filter(Boolean)], intencao: `decidir: ${d.acao}` });
  return { id, ...retrato };
}
/** explicação retrospectiva: lê o retrato gravado no evento da decisão (valores e conhecimento da época) */
export function explicarDecisao(N, idEvento) { const e = N.eventoPorId(idEvento); if (!e || e.tipo !== 'escolher' || !e.papeis.retrato) return null; const r = JSON.parse(e.papeis.retrato); return { evento: idEvento, ...r, causas: e.causas }; }
