/**
 * Motor narrativo — MN-N04: quem sabia, acreditava, testemunhou, contou ou ocultou um fato, num instante do passado.
 * Lê os eventos confirmados até o instante pedido (nunca o estado atual) e separa, por pessoa:
 *  - sabia (soube ou ouviu de quem sabia — 'contar'), testemunhou (estava lá: testemunha do evento do fato),
 *  - ouviu_relato (relato de terceiro: crença, não saber), acreditava_falso (ouviu uma mentira que substitui o fato),
 *  - ouviu_negacao (alguém negou o fato a ela), desconhecia (nada chegou).
 * E os papéis ativos: contou (passou o fato adiante), ocultou (mentiu ou negou sabendo). Cada entrada leva o evento.
 */
const cmp = (a, b) => (a.cap - b.cap) || ((a.cena ?? 0) - (b.cena ?? 0)) || ((a.m ?? 0) - (b.m ?? 0));
const PESO = { desconhecia: 0, ouviu_negacao: 1, acreditava_falso: 2, ouviu_relato: 3, sabia: 4, testemunhou: 5 };
export function historiaDoFato(N, fato, { ate, pessoas = [] }) {
  const nome = (id) => N.entidadePorId(id)?.chave?.replace(/^pers:/, '') ?? id; const est = new Map(); const contou = []; const ocultou = [];
  const marcar = (id, e, ev, extra = {}) => { const p = nome(id); const a = est.get(p); if (!a || PESO[e] >= PESO[a.estatuto]) est.set(p, { estatuto: e, evento: ev.id, cap: ev.instante.cap, ...extra }); };
  for (const ev of N.eventos) { if (cmp(ev.instante, ate) > 0) continue; const p = ev.papeis || {};
    if (p.fato === fato || p.falso === fato || (ev.tipo === 'mentir' && p.fato === fato)) {
      if (ev.tipo === 'saber') marcar(p.agente, 'sabia', ev);
      else if (ev.tipo === 'contar') { marcar(p.agente, 'sabia', ev); marcar(p.paciente, 'sabia', ev, { fonte: nome(p.agente) }); contou.push({ quem: nome(p.agente), para: nome(p.paciente), evento: ev.id }); }
      else if (ev.tipo === 'relatar') marcar(p.paciente, 'ouviu_relato', ev, { fonte: nome(p.agente) });
      else if (ev.tipo === 'mentir' && p.fato === fato) { marcar(p.paciente, 'acreditava_falso', ev, { crê: p.falso, fonte: nome(p.agente) }); ocultou.push({ quem: nome(p.agente), como: 'mentiu', para: nome(p.paciente), evento: ev.id }); }
      else if (ev.tipo === 'negar') { marcar(p.paciente, 'ouviu_negacao', ev, { fonte: nome(p.agente) }); ocultou.push({ quem: nome(p.agente), como: 'negou', para: nome(p.paciente), evento: ev.id }); }
      else { if (p.agente) marcar(p.agente, 'sabia', ev); for (const t of ev.testemunhas || []) marcar(t, 'testemunhou', ev); } } }
  for (const p of pessoas) if (!est.has(p)) est.set(p, { estatuto: 'desconhecia', evento: null, cap: null });
  return { fato, ate, porPessoa: Object.fromEntries([...est].sort()), contou, ocultou };
}
