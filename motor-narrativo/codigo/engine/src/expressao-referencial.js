/**
 * Motor narrativo — MN-H04: escolha da expressão que refere alguém na frase (geração; o lado da leitura é
 * correferencia.js). Ordem de preferência, da mais leve à mais pesada: elipse (sujeito igual ao da frase anterior e
 * nenhum concorrente), pronome (único candidato saliente do mesmo gênero na janela), nome, descrição inequívoca
 * (quando o nome é homônimo de outro presente). Mudança de foco (o sujeito anterior era outro) nunca usa elipse.
 * Dêixis: lugar de quem narra vira "aqui"/"ali"; outros lugares ficam pelo nome. Cada escolha diz o porquê.
 * O contexto é passado de frase em frase por `criarReferenciador` (estado só na instância).
 */
const PRON = { m: 'ele', f: 'ela' };
export function criarReferenciador(pessoas, { janela = 2, lugarDoNarrador = null } = {}) {
  const P = new Map(pessoas.map((p) => [p.id, p])); const recentes = []; let sujeitoAnterior = null;
  const homonimos = (p) => pessoas.filter((q) => q.id !== p.id && q.nome === p.nome);
  const descricao = (p) => p.descricao || (p.papel ? `${p.genero === 'f' ? 'a' : 'o'} ${p.papel}` : null);
  function referir(id, { funcao = 'sujeito' } = {}) {
    const p = P.get(id); if (!p) throw new Error(`pessoa desconhecida: ${id}`);
    const salientes = [...new Set(recentes.slice(-janela).flat())].filter((x) => x !== id && P.get(x)?.genero === p.genero);
    const conhecido = recentes.slice(-janela).some((l) => l.includes(id)); let r;
    if (homonimos(p).some((h) => recentes.slice(-janela).flat().includes(h.id) || h.presente)) { const d = descricao(p); r = d ? { forma: d, tipo: 'descricao', porque: `há outro ${p.nome} em cena` } : { forma: `${p.nome} (${p.id})`, tipo: 'nome', porque: 'homônimo sem descrição cadastrada: identificador explícito' }; }
    else if (funcao === 'sujeito' && sujeitoAnterior === id && !salientes.length) r = { forma: '', tipo: 'elipse', porque: 'mesmo sujeito da frase anterior, sem concorrente' };
    else if (conhecido && !salientes.length) r = { forma: PRON[p.genero], tipo: 'pronome', porque: 'único candidato do gênero na janela' };
    else r = { forma: p.nome, tipo: 'nome', porque: salientes.length ? `"${PRON[p.genero]}" seria ambíguo com ${salientes.map((x) => P.get(x).nome).join(', ')}` : conhecido ? 'mudança de foco' : 'primeira menção' };
    if (r.tipo === 'elipse' && sujeitoAnterior !== id) r = { forma: p.nome, tipo: 'nome', porque: 'mudança de foco' };
    return r;
  }
  /** fecha a frase: quem foi mencionado e quem foi sujeito */
  function frase(mencionados, sujeito = mencionados[0]) { recentes.push([...mencionados]); sujeitoAnterior = sujeito; }
  const lugar = (nome) => (nome === lugarDoNarrador ? { forma: 'aqui', tipo: 'deixis', porque: 'lugar de quem narra' } : { forma: nome, tipo: 'nome', porque: 'lugar fora da cena do narrador' });
  return { referir, frase, lugar };
}
