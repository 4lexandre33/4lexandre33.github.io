/**
 * Teoria da mente motivacional (seção 149, P18-F-01): o que cada um acredita que os outros QUEREM e POR QUÊ.
 *
 * A teoria da mente de v4.41 (teoria-mente.js) modela o que A acha que B SABE. Aqui é o que A acha que B QUER e por qual
 * motivo: "A acredita que B quer X porque Y". O caminho de mentes dá a ordem:
 *   [A, B]    → A acredita que B quer X porque Y (2ª ordem: crença sobre o estado mental de outro) — o padrão;
 *   [A, B, C] → A acredita que B acredita que C quer X porque Y (3ª ordem) — o máximo.
 * Caminhos mais fundos são recusados com o motivo (leitores acompanham poucas ordens e o custo cresce sem aparecer no
 * texto); a profundidade configurada (2 por padrão, até 3) descarta o que passar dela, contando quanto descartou.
 *
 * De onde vem a crença:
 *  - observar: quem vê B agir lê o motivo pelo que a ação costuma querer dizer, torcido pela relação com B (quem
 *    desconfia lê interesse; quem gosta lê benevolência ou lealdade). Com profundidade 3, quem viu junto acredita que o
 *    outro que viu leu do mesmo jeito que ele;
 *  - contar: A diz a C por que B fez o que fez; C passa a acreditar nisso (e, em 3ª ordem, que A acredita nisso);
 *  - declarar: crença dada (o autor, ou outro sistema).
 * Quando o motivo real é conhecido (o agente tem cadeia de porquês), a crença é conferida: a leitura errada é um erro
 * de leitura de motivo, matéria narrável — "Rui achava que Lia ajudou por interesse; foi por lealdade". `conflito()`
 * transforma o erro em acontecimento do núcleo (quem leu mal muda a relação, com a leitura como intenção e o evento
 * observado como causa).
 * Estado só dentro da instância.
 */

export const PROFUNDIDADE_PADRAO = 2;
export const PROFUNDIDADE_MAXIMA = 3;

/** O motivo que uma ação de cada categoria costuma sugerir a quem vê (uma das fontes motivacionais de fontes.js). */
export const LEITURA_POR_CATEGORIA = Object.freeze({ cuidado: 'benevolencia', social: 'necessidade', violencia: 'honra', engano: 'interesse', politica: 'interesse', estudo: 'curiosidade', treino: 'missao', trabalho: 'necessidade', ideal: 'ideologia', descanso: 'necessidade' });
/** Motivos que, lidos no lugar de outros, fazem quem leu pensar pior do outro. */
const MOTIVOS_SUSPEITOS = new Set(['interesse', 'coercao', 'impulso']);

/**
 * Como A lê o motivo de uma ação de B: a leitura comum da categoria, torcida pela relação.
 * `relacao`: { confianca, afeto } de A para B (−10..10).
 */
export function lerMotivo(categoria, relacao = {}) {
  const c = relacao.confianca ?? 0; const af = relacao.afeto ?? 0; const comum = LEITURA_POR_CATEGORIA[categoria] || 'interesse';
  if (c <= -3) return { porque: 'interesse', vies: 'desconfiança', comum };
  if (af >= 4 && ['cuidado', 'social', 'trabalho', 'violencia'].includes(categoria)) return { porque: af >= 7 ? 'lealdade' : 'benevolencia', vies: 'afeto', comum };
  return { porque: comum, vies: null, comum };
}

/**
 * Cria a mente motivacional de uma obra. `relacaoDe(A, B)` → { confianca, afeto } (quem chama sabe ler relações);
 * `nomeDe(x)` para as frases. Os ids são os que quem chama usa (chaves de personagem).
 */
export function criarMenteMotivacional({ profundidade = PROFUNDIDADE_PADRAO, relacaoDe = () => ({}), nomeDe = (x) => x, limite = 20000 } = {}) {
  if (!Number.isInteger(profundidade) || profundidade < 2 || profundidade > PROFUNDIDADE_MAXIMA) throw new Error(`profundidade ${profundidade}: de 2 a ${PROFUNDIDADE_MAXIMA} (A acredita que B quer…; até A acredita que B acredita que C quer…)`);
  const crencas = new Map(); const custo = { guardadas: 0, recusadasAcimaDoMaximo: 0, descartadasPorProfundidade: 0, descartadasPorLimite: 0 };
  const recusas = []; const conflitos = [];
  const chave = (caminho, quer) => caminho.join('>') + '|' + quer;
  /** Guarda "caminho[0] acredita que … caminho[n-1] quer `quer` porque `porque`". Devolve a crença, ou null com o motivo. */
  function guardar(caminho, { quer, porque, real = null, evento = null, origem = 'declarada', cap = null, valor = null }) {
    if (!Array.isArray(caminho) || caminho.length < 2) { recusas.push({ caminho, motivo: 'é preciso alguém que acredita e alguém sobre quem' }); return null; }
    if (caminho.length > PROFUNDIDADE_MAXIMA) { custo.recusadasAcimaDoMaximo++; recusas.push({ caminho: caminho.map(nomeDe), motivo: `${caminho.length}ª ordem: o máximo é ${PROFUNDIDADE_MAXIMA} (A acredita que B acredita que C quer…)` }); return null; }
    if (caminho.length > profundidade) { custo.descartadasPorProfundidade++; return null; }
    if (caminho.some((x, i) => i && x === caminho[i - 1])) { recusas.push({ caminho: caminho.map(nomeDe), motivo: 'alguém acreditando sobre si mesmo no meio do caminho' }); return null; }
    const k = chave(caminho, quer); const velha = crencas.get(k);
    if (!velha && crencas.size >= limite) { custo.descartadasPorLimite++; return null; }
    const c = { caminho: [...caminho], quer, porque, real, correta: real == null ? null : real === porque, evento, origem, cap, valor, antes: velha ? velha.porque : null };
    crencas.set(k, c); if (!velha) custo.guardadas++; return c;
  }
  /**
   * B agiu (categoria da ação, o que queria) e `testemunhas` viram. Cada uma lê o motivo pela relação com B; com
   * profundidade 3, cada uma acredita que as outras que viram leram do mesmo jeito. `real`: o motivo verdadeiro, se
   * conhecido (a fonte da cadeia de porquês do agente).
   */
  function observar({ quem: B, categoria, quer, real = null, testemunhas = [], evento = null, cap = null, valor = null }) {
    const T = [...new Set(testemunhas)].filter((t) => t && t !== B); const out = [];
    for (const A of T) {
      const l = lerMotivo(categoria, relacaoDe(A, B) || {});
      const c = guardar([A, B], { quer, porque: l.porque, real, evento, origem: l.vies ? `viu, e leu pela ${l.vies}` : 'viu', cap, valor }); if (c) out.push(c);
      if (profundidade >= 3) for (const C of T) if (C !== A) guardar([A, C, B], { quer, porque: l.porque, real: null, evento, origem: 'viram juntos', cap, valor });
    }
    return out;
  }
  /** A conta a C por que B fez o que fez (o que A acha, não a verdade). */
  function contar({ de: A, para: C, sobre: B, quer, evento = null, cap = null }) {
    const c = crencas.get(chave([A, B], quer)); if (!c || C === B) return null;
    const nova = guardar([C, B], { quer, porque: c.porque, real: c.real, evento, origem: `ouviu de ${nomeDe(A)}`, cap, valor: c.valor });
    if (profundidade >= 3) { guardar([C, A, B], { quer, porque: c.porque, real: null, evento, origem: 'ouviu', cap, valor: c.valor }); guardar([A, C, B], { quer, porque: c.porque, real: null, evento, origem: 'contou', cap, valor: c.valor }); }
    return nova;
  }
  /** O que `caminho` acredita que o último quer (todas as vontades, ou só `quer`). */
  function acredita(caminho, quer = null) {
    const pref = caminho.join('>') + '|';
    if (quer != null) return crencas.get(pref + quer) || null;
    return [...crencas.entries()].filter(([k]) => k.startsWith(pref)).map(([, c]) => c);
  }
  /** Erros de leitura de motivo: crenças conferidas que leram outro motivo (matéria narrável). */
  function errosDeLeitura() {
    return [...crencas.values()].filter((c) => c.correta === false).map((c) => {
      const [A, B] = c.caminho; const suspeita = MOTIVOS_SUSPEITOS.has(c.porque) && !MOTIVOS_SUSPEITOS.has(c.real);
      return { quem: nomeDe(A), sobre: nomeDe(B), quer: c.quer, achava: c.porque, verdade: c.real, evento: c.evento, origem: c.origem, tipo: suspeita ? 'suspeita injusta' : MOTIVOS_SUSPEITOS.has(c.real) && !MOTIVOS_SUSPEITOS.has(c.porque) ? 'confiança enganada' : 'motivo trocado',
        narracao: `${nomeDe(A)} achava que ${nomeDe(B)} queria ${c.quer} por ${c.porque}; era por ${c.real}.` };
    });
  }
  /**
   * O erro de leitura vira acontecimento: quem leu mal muda a relação com o outro (suspeita injusta: perde confiança;
   * confiança enganada: ganha, até descobrir), com a leitura como intenção e o que ele viu como causa. Uma vez por erro.
   */
  function conflito(N, erro, { delta = 2 } = {}) {
    const k = erro.quem + '|' + erro.sobre + '|' + erro.quer; if (conflitos.some((x) => x.chave === k)) return null;
    const d = erro.tipo === 'suspeita injusta' ? -delta : erro.tipo === 'confiança enganada' ? delta : 0; if (!d) return null;
    const ev = N.emitir('mudar_relacao', { agente: erro.quem, paciente: erro.sobre, delta: d }, { campo: 'confianca', causas: erro.evento ? [erro.evento] : [], intencao: erro.narracao });
    conflitos.push({ chave: k, evento: ev, ...erro, delta: d }); return ev;
  }
  /**
   * O que `A` acha do limite de `B` num assunto (para negociar): a crença com valor sobre B querendo `quer`, ou o padrão.
   */
  const estimativa = (A, B, quer, padrao = null) => crencas.get(chave([A, B], quer))?.valor ?? padrao;
  return { guardar, observar, contar, acredita, errosDeLeitura, conflito, estimativa, get custo() { return { ...custo }; }, get recusas() { return recusas.map((r) => ({ ...r })); }, get conflitos() { return conflitos.map((c) => ({ ...c })); }, get tamanho() { return crencas.size; }, profundidade };
}
