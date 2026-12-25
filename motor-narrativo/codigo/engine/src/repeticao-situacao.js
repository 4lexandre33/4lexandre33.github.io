/**
 * Motor narrativo — MN-G07: repetição de situação, estratégia e desfecho por janela de capítulos. Cada situação é
 * reduzida a uma assinatura sem nomes (tipo, papéis abstratos — quem com quem pelo papel, não pelo nome —, estratégia e
 * desfecho). A mesma assinatura dentro da janela é marcada como repetição, mesmo com os nomes trocados. Um motivo
 * recorrente declarado (o tema que volta de propósito) é permitido se algo evolui: aposta maior, estratégia nova ou
 * desfecho diferente; voltar igual continua sendo repetição.
 */
export function detectarRepeticoes(situacoes, { janela = 20, papeis = {} } = {}) {
  const papel = (q) => papeis[q] ?? 'outro'; const ass = (s) => [s.tipo, [...(s.participantes || [])].map(papel).sort().join('+'), s.estrategia, s.desfecho].join('|');
  const out = [];
  situacoes.forEach((s, i) => { const a = ass(s); const anteriores = situacoes.slice(0, i).filter((x) => s.cap - x.cap <= janela);
    const igual = anteriores.filter((x) => ass(x) === a).at(-1); const mesmoMotivo = s.motivo ? anteriores.filter((x) => x.motivo === s.motivo).at(-1) : null;
    if (mesmoMotivo) { const evol = []; if ((s.aposta ?? 0) > (mesmoMotivo.aposta ?? 0)) evol.push('aposta maior'); if (s.estrategia !== mesmoMotivo.estrategia) evol.push('estratégia nova'); if (s.desfecho !== mesmoMotivo.desfecho) evol.push('desfecho diferente');
      out.push(evol.length ? { cap: s.cap, situacao: s.id, veredito: 'motivo-com-evolucao', motivo: s.motivo, evolucao: evol, retoma: mesmoMotivo.id } : { cap: s.cap, situacao: s.id, veredito: 'repeticao', motivo: `motivo "${s.motivo}" volta sem evolução`, igualA: mesmoMotivo.id }); return; }
    if (igual) out.push({ cap: s.cap, situacao: s.id, veredito: 'repeticao', motivo: 'mesma situação, estratégia e desfecho (nomes trocados não contam)', igualA: igual.id }); else out.push({ cap: s.cap, situacao: s.id, veredito: 'nova' }); });
  return out;
}
