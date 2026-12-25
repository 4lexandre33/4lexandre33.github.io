/**
 * Motor narrativo — MN-G06: pontuação de cenas por risco, custo, informação e consequência, a partir dos eventos
 * confirmados de cada cena no núcleo. Risco: alguém pode sair ferido ou morrer, ou algo de valor está em jogo. Custo:
 * recurso gasto, posse perdida. Informação: alguém aprende ou passa a crer em algo. Consequência: algum evento posterior
 * tem um evento desta cena como causa. Uma cena cuja remoção não perde função nenhuma é marcada para corte — inclusive a
 * de ação (luta sem consequência é enchimento); a que só repete uma função de uma cena vizinha é marcada para fusão.
 */
const RISCO = new Set(['ferir', 'morrer']); /* luta sem efeito físico não é risco realizado */ const INFO = new Set(['saber', 'contar', 'mentir', 'relatar', 'negar']);
export function pontuarCenas(N, cenas) {
  const causasDepois = new Map(); for (const e of N.eventos) for (const c of e.causas || []) { const id = typeof c === 'string' ? c : c.id; causasDepois.set(id, (causasDepois.get(id) || 0) + 1); }
  const pts = cenas.map((c) => { const evs = c.eventos.map((id) => N.eventoPorId(id)).filter(Boolean);
    const risco = evs.filter((e) => RISCO.has(e.tipo) || (e.efeitos || []).some((f) => f.tipo === 'fisico')).length; const custo = evs.filter((e) => (e.efeitos || []).some((f) => f.tipo === 'incrementa' && (f.fator ?? 1) < 0) || e.tipo === 'largar').length;
    const informacao = evs.filter((e) => INFO.has(e.tipo)).length; const consequencia = evs.reduce((s, e) => s + (causasDepois.get(e.id) || 0), 0);
    const funcoes = Object.entries({ risco, custo, informacao, consequencia }).filter(([, v]) => v > 0).map(([k]) => k);
    return { id: c.id, tipo: c.tipo ?? 'cena', risco, custo, informacao, consequencia, funcoes, nota: risco * 2 + custo + informacao * 1.5 + consequencia * 3 }; });
  return pts.map((p, i) => { const viz = [pts[i - 1], pts[i + 1]].filter(Boolean); const repete = (x) => x.nota > p.nota || (x.nota === p.nota && pts.indexOf(x) < i); /* empate: a repetição é a que vem depois */
    if (!p.funcoes.length) return { ...p, recomendacao: 'cortar', motivo: `remover não perde função${p.tipo === 'acao' ? ' (ação sem risco real nem consequência)' : ''}` };
    const v = viz.find((x) => x.funcoes.length && p.funcoes.every((f) => x.funcoes.includes(f)) && p.consequencia === 0 && repete(x));
    return v ? { ...p, recomendacao: 'fundir', com: v.id, motivo: `só repete ${p.funcoes.join(', ')} de ${v.id}` } : { ...p, recomendacao: 'manter', motivo: p.funcoes.join(', ') }; });
}
