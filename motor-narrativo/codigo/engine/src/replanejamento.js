/**
 * Motor narrativo — v4.40 · P06-E: replanejamento autônomo (seção 59).
 *
 * Um plano é uma sequência de passos (ação do núcleo + papéis) de um agente, com o que ele depende: participantes,
 * recursos, o objetivo que persegue, a promessa que cumpre, fatos que mudariam tudo, oportunidades e expectativas
 * canônicas. O executor observa o histórico entre um passo e outro e dispara um dos dez gatilhos da seção 59; cada
 * gatilho chama `replanejar(plano, gatilho)`, que devolve outro plano (ou null para abandonar).
 *
 * Invariante (P06-E-02): nenhum passo é emitido com pré-condição falsa — o executor pergunta ao núcleo antes
 * (`previa`) e, se o passo ficou impossível, replaneja em vez de insistir. O registro guarda gatilho, evento e motivo.
 */

export const GATILHOS = ['acao_fracassou', 'agente_morreu', 'objetivo_irrelevante', 'recurso_desapareceu', 'informacao_descoberta', 'promessa_quebrada', 'plano_impossivel', 'consequencia_mudou_mundo', 'oportunidade', 'divergencia_canonica'];
const FINAIS_ALHEIOS = new Set(['cumpridoPorOutro', 'cancelado', 'substituido', 'abandonado', 'impossivel', 'alterado']);

export function criarExecutorDePlano({ nucleo: N, replanejar, maxReplanejamentos = 20 }) {
  const registro = []; let lidos = N.totalEventos(); const proprios = new Set(); const canonFalhou = new Set();
  const id = (k) => (k == null ? null : N.acharEntidade(k) ?? k);

  /** Gatilhos nos eventos novos (desde a última olhada), na ordem da seção 59. */
  function observar(plano) {
    const novos = N.eventosDesde(lidos); lidos = N.totalEventos(); const g = [];
    const part = new Set((plano.participantes || [plano.agente]).map(id)); const rec = new Set((plano.recursos || []).map(id)); const ag = id(plano.agente);
    for (const e of novos) {
      const meu = proprios.has(e.id);
      for (const f of e.efeitos || []) {
        if (f.tipo === 'fisico' && f.objeto === 'vivo' && f.valor === false && part.has(f.sujeito)) g.push({ tipo: 'agente_morreu', evento: e.id, motivo: `${N.entidadePorId(f.sujeito)?.nome} morreu` });
        if (rec.has(f.sujeito) && (f.tipo === 'destruido' || (f.tipo === 'dono' && f.objeto !== ag))) g.push({ tipo: 'recurso_desapareceu', evento: e.id, motivo: `${N.entidadePorId(f.sujeito)?.nome ?? f.sujeito} ${f.tipo === 'destruido' ? 'foi destruído' : 'mudou de dono'}` });
        if (f.tipo === 'sabe' && f.sujeito === ag && (plano.sensivelA || []).includes(f.objeto)) g.push({ tipo: 'informacao_descoberta', evento: e.id, motivo: `soube: ${f.objeto}` });
      }
      if (e.tipo === 'objetivo' && plano.objetivo && e.papeis.objetivo === id(plano.objetivo) && FINAIS_ALHEIOS.has(e.papeis.estado) && !meu) g.push({ tipo: 'objetivo_irrelevante', evento: e.id, motivo: `o objetivo ficou ${e.papeis.estado}` });
      if (e.tipo === 'objetivo' && plano.promessa && e.papeis.objetivo === id(plano.promessa) && ['frustrado', 'quebrada'].includes(e.papeis.estado)) g.push({ tipo: 'promessa_quebrada', evento: e.id, motivo: 'a promessa foi quebrada' });
      if (e.fonte === 'cascata' && !meu && [e.agente, ...Object.values(e.papeis || {}), ...(e.efeitos || []).map((f) => f.sujeito)].some((v) => part.has(v) || rec.has(v))) g.push({ tipo: 'consequencia_mudou_mundo', evento: e.id, motivo: e.intencao || 'uma consequência mudou o mundo do plano' });
      for (const o of plano.oportunidades || []) if (!meu && o.quando(e, N)) g.push({ tipo: 'oportunidade', evento: e.id, motivo: o.descricao || 'surgiu uma oportunidade' });
    }
    for (const c of plano.canone || []) if (!canonFalhou.has(c.id) && !c.vale(N)) { canonFalhou.add(c.id); g.push({ tipo: 'divergencia_canonica', evento: null, motivo: `o cânone dizia: ${c.descricao}` }); }
    return g;
  }

  function trocar(plano, gatilho) {
    const novo = replanejar(plano, gatilho, N); registro.push({ ...gatilho, plano: plano.id, novoPlano: novo?.id ?? null });
    if (novo) { novo.feitos = 0; novo.id ??= plano.id + "'"; } return novo;
  }

  /** Executa até acabar, abandonar ou estourar o limite de replanejamentos. `antes(i, plano)` mexe no mundo entre passos (testes, cascata). */
  function executar(plano, { antes = null } = {}) {
    let p = { ...plano, feitos: 0 }; let n = 0; const emitidos = [];
    while (p && p.feitos < p.passos.length) {
      if (antes) antes(p.feitos, p, N);
      const gs = observar(p);
      if (gs.length) { if (++n > maxReplanejamentos) { registro.push({ tipo: 'limite', motivo: 'replanejamentos demais' }); return { ok: false, emitidos, registro, plano: p }; } p = trocar(p, gs[0]); continue; }
      const passo = p.passos[p.feitos]; const pv = N.previa(passo.acao, passo.papeis);
      if (pv?.length) { // P06-E-02: impossível — não emite, replaneja
        if (++n > maxReplanejamentos) return { ok: false, emitidos, registro, plano: p };
        p = trocar(p, { tipo: 'plano_impossivel', evento: null, motivo: `${passo.acao}: pré-condição falsa (${pv.join(', ')})` }); continue;
      }
      const ev = N.emitir(passo.acao, passo.papeis, { intencao: passo.intencao || p.intencao || null, causas: passo.causas || [], tentativa: !!passo.tentativa, fracassou: !!passo.fracassou });
      if (ev) { proprios.add(ev); emitidos.push(ev); lidos = Math.max(lidos, N.totalEventos()); }
      if (!ev || N.eventoPorId(ev)?.estadoAcao === 'fracassada') { if (++n > maxReplanejamentos) return { ok: false, emitidos, registro, plano: p }; p = trocar(p, { tipo: 'acao_fracassou', evento: ev, motivo: `${passo.acao} fracassou` }); continue; }
      p.feitos++;
    }
    return { ok: !!p, emitidos, registro, plano: p };
  }
  return { executar, observar, registro };
}
