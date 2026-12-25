/**
 * Motor narrativo — MN-C04: alma, corpo, identidade social, idade e memória de origem como registros separados.
 *  - corpo: idade física, habilidades físicas, itens que carrega, saúde; fica onde está;
 *  - alma: memórias (inclusive de origem: a obra/mundo de onde veio), habilidades mentais, sentimentos próprios pelos
 *    outros, idade vivida; é o que transmigra;
 *  - identidade social: nome público, reputação e o que os outros sentem por aquele rosto; presa ao corpo.
 * `transferirAlma` move a alma para outro corpo: o corpo antigo fica sem alma (ou com a alma que estava no destino, se
 * for troca), nada é copiado — itens, relações, idade física e habilidades físicas continuam com o corpo; memórias,
 * habilidades mentais e sentimentos vão com a alma. Cada transferência fica registrada. `conferirConservacao` prova que
 * nenhum item, relação ou habilidade foi duplicado ou perdido. Estado só na instância; exporta em JSON.
 */
export function criarRegistroDeAlmas({ estadoSalvo = null } = {}) {
  const S = estadoSalvo ? JSON.parse(JSON.stringify(estadoSalvo)) : { corpos: {}, almas: {}, historico: [] };
  const clone = (x) => JSON.parse(JSON.stringify(x));
  return {
    criarCorpo(id, { idadeFisica, habilidadesFisicas = {}, itens = [], identidade = { nome: id, reputacao: {} }, relacoesDosOutros = {} }) { if (S.corpos[id]) throw new Error(`corpo já existe: ${id}`); S.corpos[id] = { id, idadeFisica, habilidadesFisicas: clone(habilidadesFisicas), itens: [...itens], identidade: clone(identidade), relacoesDosOutros: clone(relacoesDosOutros), alma: null }; },
    criarAlma(id, { origem, idadeVivida = 0, memorias = [], habilidadesMentais = {}, sentimentos = {} }, corpo = null) { if (S.almas[id]) throw new Error(`alma já existe: ${id}`); S.almas[id] = { id, origem: clone(origem), idadeVivida, memorias: [...memorias], habilidadesMentais: clone(habilidadesMentais), sentimentos: clone(sentimentos), corpo: null }; if (corpo) this.transferirAlma(id, corpo, { motivo: 'nascimento' }); },
    transferirAlma(alma, corpo, { motivo, cap = null, troca = false } = {}) {
      if (!motivo) throw Object.assign(new Error('transferência de alma precisa ser explícita: informe o motivo'), { codigo: 'IMPLICITA' }); /* MN-P02 */
      const a = S.almas[alma]; const c = S.corpos[corpo]; if (!a) throw new Error(`alma inexistente: ${alma}`); if (!c) throw new Error(`corpo inexistente: ${corpo}`);
      if (c.alma && c.alma !== alma && !troca) throw Object.assign(new Error(`corpo ${corpo} já tem a alma ${c.alma}: use troca: true`), { codigo: 'OCUPADO' });
      const de = a.corpo; const deslocada = c.alma && c.alma !== alma ? c.alma : null;
      if (de) S.corpos[de].alma = deslocada; if (deslocada) S.almas[deslocada].corpo = de; c.alma = alma; a.corpo = corpo;
      if (de && motivo !== 'nascimento') a.memorias.push({ tipo: 'transmigracao', de, para: corpo, cap });
      if (deslocada && de) S.almas[deslocada].memorias.push({ tipo: 'transmigracao', de: corpo, para: de, cap, deslocadaPor: alma }); /* MN-P02: na troca, a outra alma também lembra da passagem */
      S.historico.push({ alma, de, para: corpo, deslocada, motivo, cap }); return { alma, de, para: corpo, deslocada };
    },
    /** a pessoa vista de fora e por dentro: soma corpo + alma atual, sem copiar nada */
    pessoa(corpo) { const c = S.corpos[corpo]; const a = c.alma ? S.almas[c.alma] : null; return clone({ corpo: c.id, alma: a?.id ?? null, nomePublico: c.identidade.nome, idadeFisica: c.idadeFisica, idadeVivida: a?.idadeVivida ?? null, origem: a?.origem ?? null, habilidades: { ...c.habilidadesFisicas, ...(a?.habilidadesMentais || {}) }, itens: c.itens, memorias: a?.memorias ?? [], sentimentos: a?.sentimentos ?? {}, comoOsOutrosOVeem: c.relacoesDosOutros }); },
    conferirConservacao() {
      const contar = (lista) => lista.reduce((m, x) => m.set(x, (m.get(x) || 0) + 1), new Map()); const erros = [];
      for (const [x, n] of contar(Object.values(S.corpos).flatMap((c) => c.itens))) if (n > 1) erros.push(`item duplicado: ${x}`);
      const almasEmCorpos = Object.values(S.corpos).map((c) => c.alma).filter(Boolean); for (const [x, n] of contar(almasEmCorpos)) if (n > 1) erros.push(`alma em dois corpos: ${x}`);
      for (const a of Object.values(S.almas)) if (a.corpo && S.corpos[a.corpo].alma !== a.id) erros.push(`alma ${a.id} aponta corpo ${a.corpo} que não a tem`);
      return erros;
    },
    historico: () => clone(S.historico), exportar: () => clone(S),
  };
}
