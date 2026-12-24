/**
 * Motor narrativo — MN-F01: final autoral em condições de mundo (complementa intencao-autoral.js, P18-G-03). O autor diz o final desejado (condições que devem
 * valer no fim), as condições de derrota (o que, se acontecer, encerra o caminho desejado) e os limites (o que nunca pode
 * acontecer e o que as regras do universo não permitem desfazer). O planejador confere:
 *  - compatibilidade: final que exige o que um limite proíbe, final contraditório, derrota que o final exige;
 *  - viabilidade num estado: condição do final já impossível (ex.: personagem morto e o universo sem ressurreição).
 * Quando não há caminho, devolve o diagnóstico com as condições em conflito; nunca inventa uma saída.
 * Condição: { sujeito, predicado, valor } (valor padrão true); estado: função (sujeito, predicado) → valor.
 */
const chave = (c) => `${c.sujeito}.${c.predicado}`;
const igual = (a, b) => JSON.stringify(a ?? true) === JSON.stringify(b ?? true);
const descr = (c) => `${c.sujeito}.${c.predicado} = ${JSON.stringify(c.valor ?? true)}`;
export function criarFinalAutoral({ final = [], derrota = [], limites = [], irreversiveis = [] } = {}) {
  // irreversiveis: [{ predicado, de, para }] — ex.: { predicado: 'vivo', de: false, para: true } (morto não volta a viver)
  function compatibilidade() {
    const conflitos = []; const porChave = new Map();
    for (const c of final) { const k = chave(c); if (porChave.has(k) && !igual(porChave.get(k).valor, c.valor)) conflitos.push({ tipo: 'final_contraditorio', condicoes: [porChave.get(k), c], explicacao: `o final exige ${descr(porChave.get(k))} e ${descr(c)} ao mesmo tempo` }); porChave.set(k, c); }
    for (const l of limites) for (const c of final) if (chave(l) === chave(c) && igual(l.valor, c.valor)) conflitos.push({ tipo: 'final_proibido', condicoes: [c, l], explicacao: `o final exige ${descr(c)}, mas o autor proibiu exatamente isso (${l.motivo || 'limite autoral'})` });
    for (const d of derrota) for (const c of final) if (chave(d) === chave(c) && igual(d.valor, c.valor)) conflitos.push({ tipo: 'final_e_derrota', condicoes: [c, d], explicacao: `${descr(c)} é ao mesmo tempo condição do final e de derrota` });
    return { compativel: !conflitos.length, conflitos };
  }
  /** num estado: cada condição do final está cumprida, pendente ou impossível (com o motivo); derrota e limites também */
  function avaliar(estado) {
    const finais = final.map((c) => { const v = estado(c.sujeito, c.predicado); if (igual(v, c.valor)) return { condicao: c, situacao: 'cumprida' };
      const irr = irreversiveis.find((r) => r.predicado === c.predicado && igual(r.de, v) && igual(r.para, c.valor));
      return irr ? { condicao: c, situacao: 'impossivel', explicacao: `${descr(c)} exige passar ${c.predicado} de ${JSON.stringify(v)} para ${JSON.stringify(c.valor)}, e o universo não permite (${irr.motivo || 'irreversível'})` } : { condicao: c, situacao: 'pendente' }; });
    const derrotas = derrota.filter((d) => igual(estado(d.sujeito, d.predicado), d.valor));
    const violados = limites.filter((l) => igual(estado(l.sujeito, l.predicado), l.valor));
    const impossiveis = finais.filter((f) => f.situacao === 'impossivel');
    const viavel = !impossiveis.length && !derrotas.length && !violados.length && compatibilidade().compativel;
    return { viavel, finais, derrotas, limitesViolados: violados, diagnostico: viavel ? null : [...compatibilidade().conflitos.map((c) => c.explicacao), ...impossiveis.map((f) => f.explicacao), ...derrotas.map((d) => `condição de derrota já aconteceu: ${descr(d)}`), ...violados.map((l) => `limite autoral violado: ${descr(l)}`)] };
  }
  return { final, derrota, limites, compatibilidade, avaliar };
}
