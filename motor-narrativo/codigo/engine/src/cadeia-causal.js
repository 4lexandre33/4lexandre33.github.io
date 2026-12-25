/**
 * Motor narrativo — MN-F05: encadeamento causal de um plano e detecção de ameaças às pré-condições.
 * Um caminho é uma sequência de passos (eventos reais do núcleo: tipo + papéis) com o que precisa continuar valendo
 * até o fim (possui objeto, recurso mínimo, está vivo). `planejar` escolhe o primeiro caminho viável pelo custo;
 * `ameacas` confere, antes de cada passo, se alguma pré-condição caiu (a chave foi roubada) e diz qual e por qual
 * evento; `executar` emite os passos no núcleo até o fim ou até a primeira ameaça e, havendo, replaneja por outro
 * caminho viável. O plano nunca emite eventos de outros personagens nem devolve o que se perdeu: se a chave sumiu, o
 * mundo continua sem a chave e o agente procura outra saída.
 */
export function criarPlanejadorCausal(N) {
  const possui = (quem, objeto) => N.estado.posse?.[N.acharEntidade(objeto) ?? objeto] === N.pers(quem);
  const vale = (quem, r) => { if (r.tipo === 'possui') return possui(quem, r.objeto); if (r.tipo === 'recurso') return (Number(N.estado.estado?.[N.pers(quem)]?.[r.recurso]) || 0) >= (r.minimo ?? 1); if (r.tipo === 'vivo') return N.estado.fisico?.[N.pers(quem)]?.vivo !== false; return false; };
  const viavel = (quem, c) => (c.requer || []).every((r) => vale(quem, r));
  function planejar(quem, caminhos, { excluir = [] } = {}) { const cs = caminhos.filter((c) => !excluir.includes(c.nome)).sort((a, b) => (a.custo ?? 0) - (b.custo ?? 0)); const c = cs.find((x) => viavel(quem, x)); return c ? { quem, caminho: c.nome, passos: c.passos, requer: c.requer || [], feitos: 0 } : null; }
  function ameacas(plano) { return plano.requer.filter((r) => !vale(plano.quem, r)).map((r) => ({ requisito: r, motivo: r.tipo === 'possui' ? `${r.objeto} já não está com ${plano.quem}` : `${r.tipo} não vale mais` })); }
  function executar(quem, caminhos, { entrePassos = null } = {}) {
    const log = []; let plano = planejar(quem, caminhos); const tentados = [];
    while (plano) { tentados.push(plano.caminho); let ameacado = null;
      for (; plano.feitos < plano.passos.length; plano.feitos++) { const a = ameacas(plano); if (a.length) { ameacado = a; break; }
        const p = plano.passos[plano.feitos]; const id = N.emitir(p.tipo, { agente: quem, ...p.papeis }); log.push({ caminho: plano.caminho, passo: p.tipo, evento: id }); entrePassos?.(plano, plano.feitos); }
      if (!ameacado) return { ok: true, caminho: plano.caminho, log, tentados };
      log.push({ caminho: plano.caminho, ameaca: ameacado }); plano = planejar(quem, caminhos, { excluir: tentados }); }
    return { ok: false, log, tentados, motivo: 'nenhum caminho viável' };
  }
  return { planejar, ameacas, executar };
}
