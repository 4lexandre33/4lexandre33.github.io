/**
 * Motor narrativo — MN-G08: direção retroalimentada pelas medidas observadas, com limite de correção. A cada capítulo
 * entra a tensão medida (do texto ou do estado) e o alvo da curva (MN-G01). Se a medida fica abaixo do alvo por
 * `janelaPlato` capítulos sem melhorar (platô), a direção propõe UMA correção entre as opções válidas agora — cada opção
 * declara o ganho esperado e o que exige (preparação plantada, personagem disponível) — limitada a `limiteCorrecao` por
 * capítulo. Opção sem exigência cumprida não entra; catástrofe sem preparação nunca é escolhida. Sem opção válida, a
 * direção pede pausa (respiro e replanejamento), em vez de inventar.
 */
export function criarDirecao({ janelaPlato = 3, tolerancia = 0.05, limiteCorrecao = 0.2 } = {}) {
  const hist = []; const decisoes = [];
  return {
    observar(cap, { medida, alvo }) { hist.push({ cap, medida, alvo }); },
    decidir(cap, opcoes, { cumpre = () => true } = {}) {
      const ult = hist.slice(-janelaPlato); const abaixo = ult.length === janelaPlato && ult.every((h) => h.medida < h.alvo - tolerancia); const parado = abaixo && Math.max(...ult.map((h) => h.medida)) - Math.min(...ult.map((h) => h.medida)) <= tolerancia;
      if (!parado) { const d = { cap, acao: 'seguir', motivo: abaixo ? 'abaixo do alvo, mas melhorando' : 'dentro do alvo' }; decisoes.push(d); return d; }
      const falta = ult.at(-1).alvo - ult.at(-1).medida;
      const validas = opcoes.filter((o) => (o.exige || []).every((e) => cumpre(e)) && !(o.catastrofe && !(o.exige || []).some((e) => e.tipo === 'preparacao')));
      const recusadas = opcoes.filter((o) => !validas.includes(o)).map((o) => ({ nome: o.nome, motivo: o.catastrofe && !(o.exige || []).some((e) => e.tipo === 'preparacao') ? 'catástrofe sem preparação' : 'exigência não cumprida' }));
      if (!validas.length) { const d = { cap, acao: 'pausa', motivo: 'platô sem opção válida: respiro e replanejamento', falta: +falta.toFixed(3), recusadas }; decisoes.push(d); return d; }
      const melhor = validas.map((o) => ({ ...o, aplicado: Math.min(o.ganho, limiteCorrecao) })).sort((a, b) => Math.abs(falta - a.aplicado) - Math.abs(falta - b.aplicado) || (a.nome < b.nome ? -1 : 1))[0];
      const d = { cap, acao: 'corrigir', opcao: melhor.nome, ganhoEsperado: melhor.aplicado, limitado: melhor.ganho > limiteCorrecao, falta: +falta.toFixed(3), recusadas }; decisoes.push(d); return d;
    },
    get decisoes() { return decisoes.map((x) => ({ ...x })); },
  };
}
