/**
 * Motor narrativo — MN-D04: validação temporal incremental. Confere cada evento contra o que já aconteceu:
 * relógio do mundo que não volta (no presente), presença física (ninguém age em outro lugar sem ter ido), tempo mínimo
 * de viagem quando o universo o fornece, simultaneidade (duas ações físicas no mesmo instante em lugares diferentes),
 * prazo de recuperação de ferimento e idade física. Lembrança, flashback e sonho são relato, não ação no presente:
 * podem ter instante anterior, mas não mudam o mundo material.
 * O validador vive dentro de quem o cria; nada fica guardado no módulo.
 */
export const TIPOS_ABSTRATOS = Object.freeze(new Set(['objetivo', 'escolher', 'saber', 'mudar_relacao', 'aposta', 'consequencia', 'pressao', 'decisao_coletiva', 'resolver_cena', 'iniciar_cena', 'mudar_estado', 'fundar_organizacao', 'admitir_membro', 'nomear_conselheiro', 'agir_fora_de_cena', 'viver_fora_de_cena', 'relatar', 'supor', 'pretender', 'prever', 'negar', 'mentir', 'rumor', 'desmentir', 'evidencia_contraria', 'interferir', 'org', 'tecnica_amaldicoada']));
export const MODOS_RELATO = Object.freeze(['presente', 'lembranca', 'flashback', 'sonho']);
const MATERIAIS = new Set(['dono', 'esta_em', 'fisico', 'estado', 'contido', 'proprietario', 'devolve', 'destruido']);
export function criarValidadorTemporal({ momentosPorDia = 1440, tempoViagem = () => null, recuperacaoMinimaDias = 1, idadeInicial = {}, curasImediatas = ['tecnica', 'magia', 'meio'] } = {}) {
  const t = (i) => (i?.dia || 0) * momentosPorDia + (i?.m || 0);
  let ultimo = null; const onde = new Map(); const ferido = new Map(); const ocupado = new Map();
  const idadeEm = (ag, inst) => (idadeInicial[ag] == null ? null : idadeInicial[ag] + (inst?.dia || 0) / 365);
  function verificar(ev) {
    const falhas = []; const modo = ev.relato || ev.papeis?.relato || 'presente';
    if (!MODOS_RELATO.includes(modo)) falhas.push(`modo de relato desconhecido: ${modo}`);
    if (modo !== 'presente') { if ((ev.efeitos || []).some((f) => MATERIAIS.has(f.tipo))) falhas.push(`${modo} com efeito material: lembrança não muda o mundo`); return falhas; }
    const tt = t(ev.instante); if (ultimo != null && tt < ultimo) falhas.push(`relógio voltou: instante ${tt} depois de ${ultimo}`);
    const ag = ev.agente; const fisico = ag && ev.local && !TIPOS_ABSTRATOS.has(ev.tipo);
    if (fisico) { const o = onde.get(ag);
      if (ev.tipo === 'mover') { if (o && o.local !== ev.local) { const min = tempoViagem(o.local, ev.local); if (min != null && tt - o.t < min) falhas.push(`viagem impossível: ${o.local} → ${ev.local} em ${tt - o.t}, mínimo ${min}`); } }
      else if (o && o.local !== ev.local) falhas.push(`presença impossível: ${ag} agiu em ${ev.local} estando em ${o.local}`);
      const oc = ocupado.get(ag + '@' + tt); if (oc && oc !== ev.local && ev.tipo !== 'mover') falhas.push(`simultaneidade: ${ag} em ${oc} e ${ev.local} no instante ${tt}`); }
    if (ev.tipo === 'curar') { const pac = ev.papeis?.paciente; const desde = ferido.get(pac); const meio = curasImediatas.some((k) => ev.papeis?.[k]);
      if (desde != null && !meio && (tt - desde) < recuperacaoMinimaDias * momentosPorDia) falhas.push(`recuperação rápida demais: ${pac} curado ${tt - desde} depois do ferimento, sem meio declarado`); }
    const req = ev.papeis?.idadeMinima; if (req != null && ag) { const id = idadeEm(ag, ev.instante); if (id != null && id < req) falhas.push(`idade física ${id.toFixed(1)} abaixo da exigida (${req})`); }
    return falhas;
  }
  function aplicar(ev) {
    const modo = ev.relato || ev.papeis?.relato || 'presente'; if (modo !== 'presente') return;
    const tt = t(ev.instante); ultimo = Math.max(ultimo ?? tt, tt); const ag = ev.agente;
    if (ag && ev.local && !TIPOS_ABSTRATOS.has(ev.tipo)) { onde.set(ag, { local: ev.local, t: tt }); ocupado.set(ag + '@' + tt, ev.local); }
    for (const f of ev.efeitos || []) { if (f.tipo === 'esta_em' && f.sujeito) onde.set(f.sujeito, { local: f.objeto, t: tt }); if (f.tipo === 'fisico' && f.objeto === 'ferido') { if (f.valor) ferido.set(f.sujeito, tt); else ferido.delete(f.sujeito); } }
  }
  return { verificar, aplicar, idadeEm, instante: t, conferir(ev) { const f = verificar(ev); if (!f.length) aplicar(ev); return f; } };
}
/** confere uma linha do tempo inteira; devolve os eventos recusados com o motivo (os recusados não entram no estado) */
export function validarLinhaDoTempo(eventos, op) { const V = criarValidadorTemporal(op); const falhas = []; for (const e of eventos) { const f = V.conferir(e); if (f.length) falhas.push({ evento: e.id, tipo: e.tipo, falhas: f }); } return { eventos: eventos.length, falhas }; }
