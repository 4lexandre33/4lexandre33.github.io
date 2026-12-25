/**
 * Motor narrativo — MN-L04: orçamento de memória sobre caches, filas, busca e simulação.
 * Cada consumidor se registra como opcional (pode fazer menos: cache menor, busca mais estreita, simulação resumida,
 * fila mais curta) ou obrigatório (fatos, obrigações, diário: nunca é reduzido). A cada `verificar()` o governador mede
 * a memória (função injetável) e:
 *  - abaixo do alvo: devolve um nível aos opcionais reduzidos, um por vez (a recuperação é gradual);
 *  - acima do alvo: reduz um nível do opcional de menor prioridade que ainda pode descer;
 *  - acima do limite rígido com todos os opcionais no mínimo: pede PAUSA (o chamador para de gerar até baixar),
 *    em vez de jogar fora o que é obrigatório.
 * Toda ação fica registrada com a medida. Estado só na instância.
 */
export function criarOrcamentoMemoria({ alvoMB, limiteMB, medirMB }) {
  if (!(alvoMB > 0 && limiteMB >= alvoMB)) throw new Error('orçamento de memória: informe alvoMB e limiteMB (limite ≥ alvo)');
  const cons = []; const registro = [];
  return {
    registrar(nome, { obrigatorio = false, prioridade = 0, niveis = 3, aplicar = () => {} }) { cons.push({ nome, obrigatorio, prioridade, niveis, aplicar, nivel: 0 }); },
    verificar() {
      const mb = medirMB(); let acao;
      if (mb > alvoMB) { const c = cons.filter((x) => !x.obrigatorio && x.nivel < x.niveis - 1).sort((a, b) => a.prioridade - b.prioridade)[0];
        if (c) { c.nivel++; c.aplicar(c.nivel); acao = { tipo: 'reduzir', consumidor: c.nome, nivel: c.nivel }; }
        else acao = mb > limiteMB ? { tipo: 'pausar', motivo: `memória em ${mb} MB acima do limite ${limiteMB} MB com todo o opcional no mínimo` } : { tipo: 'manter', motivo: 'opcional já no mínimo; abaixo do limite rígido' }; }
      else { const c = cons.filter((x) => x.nivel > 0).sort((a, b) => b.prioridade - a.prioridade)[0]; if (c) { c.nivel--; c.aplicar(c.nivel); acao = { tipo: 'restaurar', consumidor: c.nome, nivel: c.nivel }; } else acao = { tipo: 'normal' }; }
      registro.push({ mb, ...acao }); return { mb, ...acao };
    },
    niveis: () => Object.fromEntries(cons.map((c) => [c.nome, c.nivel])), get registro() { return registro.map((x) => ({ ...x })); },
  };
}
