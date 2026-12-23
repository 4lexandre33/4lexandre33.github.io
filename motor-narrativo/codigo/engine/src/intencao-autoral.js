/**
 * Intenção autoral × motivação do personagem (seção 150, P18-G-03): o narrador não força ação sem motivo suficiente.
 *
 * Um acontecimento pedido pelo autor (ou pela trama: "alguém mente ao protagonista neste ponto") só acontece se quem o
 * faz tem motivo suficiente para fazê-lo. Senão:
 *  - motivar antes (preparação): uma cena dá o motivo (quem chama sabe como: uma humilhação, uma perda, uma ameaça), e o
 *    acontecimento vai para depois dela;
 *  - adiar: espera o motivo aparecer sozinho (até `maxAdiamentos` capítulos);
 *  - desistir: o prazo acabou sem motivo — o acontecimento não acontece (e isso fica dito). Nunca forçar.
 * A contagem de ações forçadas (executadas sem motivo suficiente) é conferida a cada execução e deve ser zero.
 * Estado só na instância.
 */

/** Motivo suficiente: uma fonte deliberada com força ≥ limiar, um objetivo ativo que a ação serve, ou o papel na trama. */
export function motivoSuficiente({ fonte = null, objetivo = null, papel = null } = {}, { limiar = 0.4, papeis = ['antagonista', 'oponente', 'rival', 'vilao'] } = {}) {
  if (fonte && (fonte.intensidade ?? 0) >= limiar && fonte.deliberada !== false) return { suficiente: true, motivo: `${fonte.fonte}${fonte.gatilho ? ' (' + fonte.gatilho + ')' : ''}`, tipo: 'fonte' };
  if (objetivo) return { suficiente: true, motivo: `quer ${objetivo}`, tipo: 'objetivo' };
  if (papel && papeis.includes(papel)) return { suficiente: true, motivo: `é ${papel} do protagonista`, tipo: 'papel' };
  if (fonte && fonte.deliberada === false && (fonte.intensidade ?? 0) >= limiar) return { suficiente: false, motivo: `${fonte.fonte} move por impulso, não por decisão`, tipo: null };
  return { suficiente: false, motivo: fonte ? `${fonte.fonte} fraca demais (${(fonte.intensidade ?? 0).toFixed(2)} < ${limiar})` : 'nenhuma fonte, objetivo ou papel que leve a isso', tipo: null };
}

/**
 * `avaliar(pedido, cap)` → { suficiente, motivo } (quem chama lê o agente);
 * `preparar(pedido, cap)` → descrição da preparação feita, ou null (não sabe preparar);
 * `executar(pedido, cap, motivo)` → true se aconteceu.
 */
export function criarIntencaoAutoral({ avaliar, preparar = () => null, executar = () => true, maxAdiamentos = 3 } = {}) {
  const fila = []; const registro = []; const c = { pedidos: 0, executadas: 0, preparadas: 0, adiadas: 0, desistidas: 0, forcadas: 0 };
  const log = (r) => { registro.push(r); if (registro.length > 40) registro.shift(); return r; };
  function pedir(p) { c.pedidos++; fila.push({ ...p, adiamentos: 0, preparado: null }); }
  /** Uma tentativa já, fora da fila (a trama pede agora; se não houver motivo, devolve a recusa e quem chama tenta outro ou deixa para depois). */
  function tentar(p, cap, exec = executar) {
    const a = avaliar(p, cap);
    if (!a.suficiente) { c.adiadas++; return log({ cap, quem: p.quem, oque: p.oque, decisao: 'adiar', motivo: a.motivo }); }
    if (!exec(p, cap, a.motivo)) return log({ cap, quem: p.quem, oque: p.oque, decisao: 'falhou', motivo: a.motivo });
    if (!avaliar(p, cap).suficiente) c.forcadas++; c.executadas++; return log({ cap, quem: p.quem, oque: p.oque, decisao: 'executar', motivo: a.motivo });
  }
  /** Os pedidos da fila que vencem neste capítulo: executa os motivados, prepara ou adia os outros. */
  function processar(cap) {
    const out = [];
    for (const p of [...fila]) {
      if (p.cap != null && cap < p.cap) continue;
      const a = avaliar(p, cap);
      if (a.suficiente) { const ok = executar(p, cap, a.motivo); if (ok) { if (!avaliar(p, cap).suficiente) c.forcadas++; c.executadas++; fila.splice(fila.indexOf(p), 1); out.push(log({ cap, quem: p.quem, oque: p.oque, decisao: 'executar', motivo: a.motivo, preparado: p.preparado, adiamentos: p.adiamentos })); continue; } }
      if (!a.suficiente && !p.preparado) { const prep = preparar(p, cap); if (prep) { p.preparado = { cap, descricao: prep }; c.preparadas++; out.push(log({ cap, quem: p.quem, oque: p.oque, decisao: 'preparar', motivo: a.motivo, preparacao: prep })); continue; } }
      if (p.adiamentos >= maxAdiamentos) { c.desistidas++; fila.splice(fila.indexOf(p), 1); out.push(log({ cap, quem: p.quem, oque: p.oque, decisao: 'desistir', motivo: `${a.motivo}; esperou ${p.adiamentos} capítulos` })); continue; }
      p.adiamentos++; c.adiadas++; out.push(log({ cap, quem: p.quem, oque: p.oque, decisao: 'adiar', motivo: a.motivo }));
    }
    return out;
  }
  return { pedir, tentar, processar, get pendentes() { return fila.map((p) => ({ ...p })); }, get registro() { return registro.map((r) => ({ ...r })); }, get contagem() { return { ...c }; } };
}
