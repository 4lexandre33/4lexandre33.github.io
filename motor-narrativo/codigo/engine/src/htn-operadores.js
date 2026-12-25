/**
 * Motor narrativo — MN-O03: busca limitada por objetivos, decomposição hierárquica e vínculos de intenção, sobre os
 * operadores reais do núcleo. Métodos: { tarefa: [{ nome, custo, subtarefas: [ 'tarefa composta' | { op, papeis } ] }] }.
 * `decompor` expande tarefas compostas por métodos (menor custo primeiro) até só restarem passos primitivos, cada um
 * conferido com `N.previa` no estado atual (pré-condições do operador) — a busca tem limite de expansões e diz quando
 * estoura. `executar` emite os passos no núcleo com intenção ligada à cadeia de tarefas (objetivo › tarefa › passo);
 * se um passo for recusado (bloqueio), repara: refaz a decomposição da tarefa em curso por outro método, a partir do
 * estado de agora, sem desfazer o que já aconteceu.
 */
export function criarHTN(N, metodos, { limite = 200 } = {}) {
  let expansoes = 0;
  function decompor(quem, tarefa, cadeia = [], excluir = new Set()) {
    if (typeof tarefa === 'object') { const falhas = N.previa(tarefa.op, { agente: quem, ...tarefa.papeis }); if (falhas === null) return { ok: false, motivo: `operador desconhecido: ${tarefa.op}` }; return { ok: true, passos: [{ ...tarefa, cadeia: [...cadeia], preOk: !falhas.length }] }; }
    for (const m of [...(metodos[tarefa] || [])].sort((a, b) => (a.custo ?? 0) - (b.custo ?? 0))) {
      if (excluir.has(`${tarefa}:${m.nome}`)) continue; if (++expansoes > limite) return { ok: false, motivo: `limite de ${limite} expansões` };
      const passos = []; let falhou = false;
      for (const s of m.subtarefas) { const r = decompor(quem, s, [...cadeia, `${tarefa}:${m.nome}`], excluir); if (!r.ok) { if (/^limite/.test(r.motivo)) return r; falhou = true; break; } passos.push(...r.passos); }
      if (!falhou && passos.length && passos[0].preOk) return { ok: true, passos, metodo: m.nome };
    }
    return { ok: false, motivo: `nenhum método aplicável para ${tarefa}` };
  }
  function executar(quem, objetivo, { aoPasso = null } = {}) {
    expansoes = 0; const log = []; const excluir = new Set(); let plano = decompor(quem, objetivo, [], excluir); let reparos = 0;
    while (plano.ok) { let bloqueou = null;
      for (const p of plano.passos) { aoPasso?.(p); const id = N.emitir(p.op, { agente: quem, ...p.papeis }, { intencao: [objetivo, ...p.cadeia, p.op].join(' › ') });
        if (!id) { bloqueou = p; break; } log.push({ passo: p.op, evento: id, intencao: N.eventoPorId(id).intencao }); }
      if (!bloqueou) return { ok: true, log, reparos, expansoes };
      log.push({ bloqueio: bloqueou.op, cadeia: bloqueou.cadeia }); reparos++; for (const c of bloqueou.cadeia) excluir.add(c);
      plano = decompor(quem, objetivo, [], excluir); }
    return { ok: false, log, reparos, motivo: plano.motivo, expansoes };
  }
  return { decompor: (q, t) => { expansoes = 0; return decompor(q, t); }, executar };
}

/**
 * MN-F06 · replanejamento local com limite e saída honesta quando o objetivo não sai:
 *  - falha dramática: houve tentativa (passos executados) e todos os métodos se esgotaram → evento 'consequencia' com a
 *    perda, ligado aos passos que aconteceram;
 *  - adiamento justificado: nada pôde começar, mas um requisito conhecido pode vir depois (`quandoPossivel` diz qual e
 *    quando) → nenhum evento, só o adiamento com o motivo;
 *  - diagnóstico: o objetivo não tem método, ou o limite de busca estourou → sem evento, com a causa.
 * Nunca inventa recurso nem muda o mundo para o objetivo caber.
 */
export function tentarObjetivo(N, H, quem, objetivo, { quandoPossivel = null, custoDaFalha = null } = {}) {
  const r = H.executar(quem, objetivo); if (r.ok) return { resultado: 'cumprido', ...r };
  const aconteceu = r.log.filter((x) => x.evento).map((x) => x.evento);
  if (aconteceu.length) { const id = N.emitir('consequencia', { agente: quem, objetivo, perda: custoDaFalha ?? 'tempo e esforço' }, { causas: aconteceu, intencao: `falha dramática: ${objetivo}` }); return { resultado: 'falha-dramatica', evento: id, tentativas: r.reparos + 1, passos: aconteceu, motivo: r.motivo }; }
  if (quandoPossivel && !/limite/.test(r.motivo || '')) return { resultado: 'adiado', ate: quandoPossivel.quando, motivo: `${r.motivo}; ${quandoPossivel.porque}` };
  return { resultado: 'diagnostico', motivo: r.motivo };
}
