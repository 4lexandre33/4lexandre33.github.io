/**
 * Motor narrativo — v4.43 · P06-F: cenas funcionais (seção 60) — contrato de cena, funções de cena e beats.
 *
 *  - Contrato: os treze campos da especificação (id, arco, subarco, objetivoNarrativo, participantes, focalizador,
 *    estadoInicial, conflitos, questoesAtivas, informacoesPermitidas, transformacoesPretendidas, consequenciasPossiveis,
 *    condicoesEncerramento) mais a função da cena. `validarContrato` recusa cena sem função, com função desconhecida,
 *    com campo faltando ou de tipo errado, com focalizador fora dos participantes, sem condição de encerramento, e cena
 *    não contemplativa sem transformação pretendida. Uma cena contemplativa (descansar, contextualizar, recuperar) vale
 *    sem transformação física: basta a função literária.
 *  - Funções: as quinze da seção 60, cada uma com a sequência de beats que a caracteriza e as transformações que tende
 *    a produzir. A função escolhe os beats; os tipos de cena do plano da obra (conversa, luta, pausa…) têm cada um a sua
 *    função (`FUNCAO_DO_TIPO`), e `contratoDoPlano` monta o contrato de uma cena do plano.
 *  - Beats: a unidade que gera texto. Cada beat é um evento do núcleo (chegar, descobrir, revelar, confrontar, decidir,
 *    resolver…) ou um movimento de discurso (situar, observar, lembrar, interiorizar, perguntar, contextualizar,
 *    antecipar). `realizarCena` emite os eventos no núcleo e escreve uma frase por beat; o evento que o núcleo recusa
 *    vira um movimento de discurso no lugar (nunca um beat vazio). Só se revela o que está em informacoesPermitidas.
 *
 * As frases dos beats são moldes próprios, curtos e neutros: servem ao contrato e aos testes. A geração da obra segue
 * com o escritor atual; usar estes beats na obra muda o texto e exige A/B.
 */

export const CAMPOS_CONTRATO = {
  id: 'string', arco: 'string', subarco: 'string', objetivoNarrativo: 'string', participantes: 'array', focalizador: 'string', estadoInicial: 'object',
  conflitos: 'array', questoesAtivas: 'array', informacoesPermitidas: 'array', transformacoesPretendidas: 'array', consequenciasPossiveis: 'array', condicoesEncerramento: 'array',
};

const FISICAS = new Set(['mundo', 'estado']);

export const FUNCOES_CENA = {
  estabelecer: { descricao: 'mostra o lugar, quem está ali e o que está em jogo', beats: ['situar', 'chegar', 'observar', 'antecipar'], transforma: ['expectativa'] },
  apresentar: { descricao: 'traz alguém ou algo novo à história', beats: ['situar', 'aproximar', 'contextualizar'], transforma: ['relacao'] },
  desenvolver: { descricao: 'aprofunda uma relação ou uma linha já aberta', beats: ['interiorizar', 'aproximar', 'perguntar'], transforma: ['relacao', 'emocao'] },
  complicar: { descricao: 'põe um obstáculo novo no caminho', beats: ['perguntar', 'interferir', 'afastar', 'antecipar'], transforma: ['expectativa', 'relacao'] },
  investigar: { descricao: 'procura uma resposta', beats: ['observar', 'perguntar', 'descobrir'], transforma: ['conhecimento'] },
  descobrir: { descricao: 'alguém passa a saber algo sozinho', beats: ['observar', 'descobrir', 'interiorizar'], transforma: ['conhecimento'] },
  revelar: { descricao: 'alguém conta o que outro não sabia', beats: ['perguntar', 'revelar', 'interiorizar'], transforma: ['conhecimento', 'relacao'], exigeInformacao: true },
  confrontar: { descricao: 'duas vontades se chocam', beats: ['confrontar', 'afastar', 'decidir'], transforma: ['relacao', 'objetivo'], exigeOutro: true },
  transformar: { descricao: 'alguém muda de rumo', beats: ['interiorizar', 'decidir', 'resolver'], transforma: ['objetivo', 'emocao'] },
  preparar: { descricao: 'arma o que vai acontecer', beats: ['contextualizar', 'decidir', 'antecipar'], transforma: ['expectativa', 'objetivo'] },
  resolver: { descricao: 'fecha uma questão aberta', beats: ['confrontar', 'resolver', 'interiorizar'], transforma: ['objetivo', 'estado'] },
  contextualizar: { descricao: 'situa o leitor no mundo e no tempo', beats: ['situar', 'contextualizar', 'lembrar'], transforma: ['tema'], contemplativa: true },
  recuperar: { descricao: 'alguém se recompõe depois de um golpe', beats: ['situar', 'lembrar', 'aproximar', 'interiorizar'], transforma: ['emocao', 'relacao'], contemplativa: true },
  descansar: { descricao: 'respiro: o ritmo baixa e o leitor assenta', beats: ['situar', 'observar', 'lembrar', 'interiorizar'], transforma: ['emocao'], contemplativa: true },
  reorientar: { descricao: 'alguém revê o caminho e escolhe outro', beats: ['lembrar', 'perguntar', 'decidir'], transforma: ['objetivo', 'expectativa'] },
};

/** Tipos de cena do plano da obra → função de cena. */
export const FUNCAO_DO_TIPO = {
  pausa: 'descansar', interior: 'reorientar', conversa: 'desenvolver', percepcao: 'descobrir', treino: 'preparar', investigacao: 'investigar', luta: 'confrontar',
  ameaca: 'complicar', decisao: 'transformar', politica: 'complicar', segredo: 'revelar', contencao: 'confrontar', proposta: 'apresentar', alianca: 'desenvolver',
  viagem: 'estabelecer', cura: 'recuperar', paralela: 'contextualizar', reino: 'contextualizar', despertar: 'estabelecer',
};

// ── beats: evento do núcleo ou movimento de discurso; cada um com um molde de frase ──
const maiuscula = (t) => t.replace(/^(\p{Ll})/u, (m) => m.toUpperCase());
const nomeQ = (q) => String(q).replace(/[?.!]+$/, '');
export const BEATS = {
  chegar: { modo: 'evento', acao: 'mover', papeis: (c) => c.lugar && { agente: c.foc, local: c.lugar }, texto: (c) => `${c.F} chegou a ${c.lugar}.` },
  descobrir: { modo: 'evento', acao: 'saber', papeis: (c) => c.info && { agente: c.foc, fato: c.info }, texto: (c) => `Foi ali que ${c.F} entendeu: ${c.info}.` },
  revelar: { modo: 'evento', acao: 'contar', papeis: (c) => c.info && c.outro && { agente: c.outro, paciente: c.foc, fato: c.info }, texto: (c) => `${c.O} contou a ${c.F} que ${c.info}.` },
  confrontar: { modo: 'evento', acao: 'pressao', papeis: (c) => c.outro && { agente: c.outro, paciente: c.foc }, texto: (c) => `${c.O} não recuou, e ${c.F} também não.` },
  interferir: { modo: 'evento', acao: 'interferir', papeis: (c) => c.outro && { agente: c.outro, paciente: c.foc }, texto: (c) => `${c.O} se pôs no caminho de ${c.F}.` },
  aproximar: { modo: 'evento', acao: 'mudar_relacao', papeis: (c) => c.outro && { agente: c.foc, paciente: c.outro, delta: 1 }, texto: (c) => `${c.F} e ${c.O} ficaram um pouco mais perto do que estavam.` },
  afastar: { modo: 'evento', acao: 'mudar_relacao', papeis: (c) => c.outro && { agente: c.foc, paciente: c.outro, delta: -1 }, texto: (c) => `Alguma coisa entre ${c.F} e ${c.O} se fechou.` },
  decidir: { modo: 'evento', acao: 'escolher', papeis: (c) => ({ agente: c.foc }), texto: (c) => `${c.F} decidiu${c.objetivo ? ': ' + c.objetivo : ''}.` },
  resolver: { modo: 'evento', acao: 'resolver_cena', papeis: (c) => ({ agente: c.foc, objetivo: c.objetivo || c.questao || 'a questão', resultado: 'resolvido' }), texto: (c) => `E assim ficou resolvido${c.questao ? ' o que ' + c.F + ' queria saber' : ''}.` },
  situar: { modo: 'discurso', movimento: 'descrever', texto: (c) => c.descricao || (c.lugar ? `${c.lugar[0].toUpperCase() + c.lugar.slice(1)} estava como sempre.` : 'O lugar estava em silêncio.') },
  observar: { modo: 'discurso', movimento: 'perceber', texto: (c) => c.percepcao || `${c.F} reparou em tudo, devagar.` },
  lembrar: { modo: 'discurso', movimento: 'lembrar', texto: (c) => c.lembranca || `${c.F} se lembrou de como as coisas eram antes.` },
  interiorizar: { modo: 'discurso', movimento: 'interiorizar', texto: (c) => (c.questao ? `${c.F} ainda pensava nisso: ${nomeQ(c.questao)}.` : `${c.F} ficou um tempo com aquilo por dentro.`) },
  perguntar: { modo: 'discurso', movimento: 'perguntar', texto: (c) => (c.questao ? `${nomeQ(c.questao)}?` : `${c.F} se perguntou o que vinha a seguir.`) },
  contextualizar: { modo: 'discurso', movimento: 'expor', texto: (c) => (c.conflito ? `Havia ${c.conflito}, e todos ali sabiam disso.` : 'O mundo seguia o seu passo.') },
  antecipar: { modo: 'discurso', movimento: 'prenunciar', texto: (c) => (c.consequencia ? `Ninguém sabia ainda, mas logo viria ${c.consequencia}.` : 'Alguma coisa estava para acontecer.') },
};

/** v4.45: outras formas de dizer cada beat (a primeira é sempre a de BEATS); quem realiza escolhe com `escolher`. */
export const VARIANTES_BEAT = {
  chegar: [(c) => `Quando ${c.F} chegou a ${c.lugar}, já era tarde.`, (c) => `${c.F} entrou em ${c.lugar} sem pressa.`, (c) => `O caminho terminou em ${c.lugar}, e ${c.F} parou ali.`],
  descobrir: [(c) => `Aos poucos, ${c.F} juntou as peças: ${c.info}.`, (c) => `Não houve aviso; de repente ${c.F} soube que ${c.info}.`, (c) => `${c.F} achou a resposta sozinha, onde menos esperava: ${c.info}.`],
  revelar: [(c) => `Foi ${c.O} quem contou, em voz baixa: ${c.info}.`, (c) => `— ${cap0(c.info)} — disse ${c.O}, e ${c.F} demorou a responder.`, (c) => `${c.O} acabou dizendo o que sabia: ${c.info}.`],
  confrontar: [(c) => `${c.O} cobrou de ${c.F} uma resposta que não vinha.`, (c) => `Entre ${c.F} e ${c.O}, ninguém cedeu um passo.`, (c) => `${c.O} levantou a voz; ${c.F} sustentou o olhar.`],
  interferir: [(c) => `${c.O} chegou antes e atrapalhou o que ${c.F} pretendia.`, (c) => `O plano de ${c.F} esbarrou em ${c.O}.`, (c) => `${c.O} fez questão de ficar no meio do caminho.`],
  aproximar: [(c) => `${c.F} e ${c.O} riram da mesma coisa, pela primeira vez.`, (c) => `${c.O} ofereceu ajuda, e ${c.F} aceitou.`, (c) => `Ficou mais fácil conversar com ${c.O} depois daquilo.`],
  afastar: [(c) => `${c.F} saiu sem se despedir de ${c.O}.`, (c) => `A conversa com ${c.O} esfriou de vez.`, (c) => `${c.F} percebeu que não podia mais contar com ${c.O}.`],
  decidir: [(c) => `Estava decidido: ${c.objetivo || 'seguiria em frente'}.`, (c) => `${c.F} escolheu o caminho mais difícil${c.objetivo ? ' — ' + c.objetivo : ''}.`, (c) => `Não dava mais para adiar${c.objetivo ? ': ' + c.objetivo : ''}.`],
  resolver: [(c) => `No fim, a questão se fechou do jeito que ${c.F} queria.`, (c) => `O que estava em aberto se resolveu ali mesmo.`, (c) => `${c.F} saiu dali com aquilo resolvido.`],
  situar: [(c) => (c.lugar ? `Em ${c.lugar}, nada parecia ter mudado.` : 'Nada parecia ter mudado.'), (c) => (c.lugar ? `${cap0(c.lugar)} estava mais quieto que de costume.` : 'Estava tudo quieto.')],
  observar: [(c) => `${c.F} olhou em volta antes de dizer qualquer coisa.`, (c) => `${c.F} prestou atenção nos detalhes.`],
  lembrar: [(c) => `${c.F} lembrou de uma tarde parecida, muito tempo antes.`, (c) => `Veio a lembrança de casa, sem pedir licença.`],
  interiorizar: [(c) => (c.info ? `${c.F} ficou pensando no que aquilo mudava.` : `${c.F} guardou o que sentia para mais tarde.`), (c) => `Por dentro, ${c.F} ainda não sabia o que fazer com aquilo.`, (c) => `${c.F} respirou fundo e não disse nada.`],
  perguntar: [(c) => (c.questao ? `${c.F} queria entender ${nomeQ(c.questao)}.` : `O que viria depois?`), (c) => (c.questao ? `A pergunta não saía da cabeça de ${c.F}: ${nomeQ(c.questao)}?` : `${c.F} não sabia o que esperar.`)],
  contextualizar: [(c) => (c.conflito ? `Todo mundo ali sabia de ${c.conflito}.` : 'Os dias seguiam iguais, um atrás do outro.'), (c) => 'Naquela época, ninguém fazia muitas perguntas.'],
  antecipar: [(c) => 'O que vinha pela frente ainda não tinha nome.', (c) => 'Algo estava por vir, e ninguém sabia o quê.', (c) => 'Faltava pouco para tudo mudar.'],
};
const cap0 = (t) => String(t).replace(/^(\p{Ll})/u, (m) => m.toUpperCase());
const formasDe = (b, ctx) => [BEATS[b].texto(ctx), ...(VARIANTES_BEAT[b] || []).map((f) => f(ctx))];

/** Monta um contrato com os campos da seção 60 (o que faltar fica vazio). */
export function criarContrato(dados = {}) {
  const c = { funcao: dados.funcao ?? null };
  for (const [k, t] of Object.entries(CAMPOS_CONTRATO)) c[k] = dados[k] ?? (t === 'array' ? [] : t === 'object' ? {} : '');
  return c;
}

/** Erros do contrato; lista vazia = válido. */
export function validarContrato(c) {
  const erros = [];
  if (!c || typeof c !== 'object') return ['contrato ausente'];
  for (const [k, t] of Object.entries(CAMPOS_CONTRATO)) {
    if (!(k in c)) { erros.push(`falta ${k}`); continue; }
    const v = c[k]; const ok = t === 'array' ? Array.isArray(v) : t === 'object' ? v && typeof v === 'object' && !Array.isArray(v) : typeof v === 'string';
    if (!ok) erros.push(`${k} deveria ser ${t}`);
  }
  if (!c.funcao) erros.push('cena sem função'); else if (!FUNCOES_CENA[c.funcao]) erros.push(`função desconhecida: ${c.funcao}`);
  if (typeof c.id === 'string' && !c.id) erros.push('id vazio');
  if (typeof c.objetivoNarrativo === 'string' && !c.objetivoNarrativo) erros.push('objetivo narrativo vazio');
  if (Array.isArray(c.participantes) && !c.participantes.length) erros.push('cena sem participantes');
  if (Array.isArray(c.participantes) && c.focalizador && !c.participantes.includes(c.focalizador)) erros.push('focalizador fora dos participantes');
  if (Array.isArray(c.condicoesEncerramento) && !c.condicoesEncerramento.length) erros.push('cena sem condição de encerramento');
  const f = FUNCOES_CENA[c.funcao];
  if (f && !f.contemplativa && Array.isArray(c.transformacoesPretendidas) && !c.transformacoesPretendidas.length) erros.push(`a função ${c.funcao} exige uma transformação pretendida`);
  if (f?.exigeInformacao && Array.isArray(c.informacoesPermitidas) && !c.informacoesPermitidas.length) erros.push(`a função ${c.funcao} exige uma informação permitida`);
  if (f?.exigeOutro && Array.isArray(c.participantes) && c.participantes.filter((p) => p !== c.focalizador).length < 1) erros.push(`a função ${c.funcao} exige outro participante`);
  return erros;
}

/** Uma cena contemplativa: sem transformação física, mas com função literária. */
export const ehContemplativa = (c) => !!FUNCOES_CENA[c?.funcao]?.contemplativa && !(c.transformacoesPretendidas || []).some((t) => FISICAS.has(t));

/** Contrato de uma cena do plano da obra (tipo de cena, capítulo, índice, elenco). */
export function contratoDoPlano(tipo, { cap = 1, indice = 0, arco = '', subarco = '', participantes = ['protagonista'], focalizador = null, lugar = null, questoes = [], informacoes = [], conflitos = [] } = {}) {
  const funcao = FUNCAO_DO_TIPO[tipo] ?? null; const f = FUNCOES_CENA[funcao];
  return criarContrato({
    funcao, id: `cap${cap}-cena${indice}`, arco, subarco, objetivoNarrativo: f ? `${tipo}: ${f.descricao}` : '', participantes, focalizador: focalizador ?? participantes[0],
    estadoInicial: lugar ? { lugar } : {}, conflitos, questoesAtivas: questoes, informacoesPermitidas: informacoes, transformacoesPretendidas: f ? [...f.transforma] : [],
    consequenciasPossiveis: [], condicoesEncerramento: f ? [f.contemplativa ? 'ritmo cumprido' : 'transformação ocorrida'] : [],
  });
}

function contexto(c, N) {
  const outro = c.participantes.find((p) => p !== c.focalizador) ?? null;
  const nome = (k) => (k == null ? null : N?.entidadePorId?.(N.acharEntidade(k))?.nome ?? k);
  return {
    foc: c.focalizador, outro, F: nome(c.focalizador), O: nome(outro), lugar: c.estadoInicial?.lugar ?? null, info: c.informacoesPermitidas[0] ?? null,
    descricao: c.estadoInicial?.descricao ?? null, percepcao: c.estadoInicial?.percepcao ?? null, lembranca: c.estadoInicial?.lembranca ?? null,
    questao: c.questoesAtivas[0] ?? null, conflito: c.conflitos[0] ?? null, consequencia: c.consequenciasPossiveis[0] ?? null, objetivo: c.estadoInicial?.objetivo ?? null,
  };
}

/** Os beats que a função pede, já sem os que não têm com quem acontecer (cada um troca por um movimento de discurso). */
export function planejarBeats(c, N = null) {
  const f = FUNCOES_CENA[c.funcao]; if (!f) return [];
  const ctx = contexto(c, N);
  return f.beats.map((b) => { const B = BEATS[b]; if (B.modo === 'evento' && !B.papeis(ctx)) return { beat: 'interiorizar', modo: 'discurso', substitui: b, motivo: 'faltam papéis' }; return { beat: b, modo: B.modo }; });
}

/** Realiza a cena: cada beat vira um evento no núcleo ou um movimento de discurso, e uma frase. */
export function realizarCena(c, N, { beats = null, escolher = (l) => l[0] } = {}) {
  const erros = validarContrato(c); if (erros.length) return { ok: false, erros, beats: [], texto: '' };
  const ctx = contexto(c, N); const plano = beats ?? planejarBeats(c, N); const saida = [];
  const testemunhas = c.participantes.map((p) => N.pers(p));
  for (const b0 of plano) {
    let b = { ...b0 }; const B = BEATS[b.beat];
    if (B.modo === 'evento') {
      const papeis = B.papeis(ctx); let ev = null;
      if (papeis) { const p = { ...papeis }; for (const k of ['agente', 'paciente']) if (p[k] != null) p[k] = N.pers(p[k]); try { ev = N.emitir(B.acao, p, { testemunhas, intencao: c.objetivoNarrativo, fonte: 'cena ' + c.id }); } catch { ev = null; } }
      if (ev) { saida.push({ ...b, modo: 'evento', evento: ev, texto: maiuscula(escolher(formasDe(b.beat, ctx), b.beat)) }); continue; }
      b = { beat: 'interiorizar', modo: 'discurso', substitui: b.beat, motivo: papeis ? 'o núcleo recusou' : 'faltam papéis' };
    }
    const D = BEATS[b.beat]; saida.push({ ...b, modo: 'discurso', movimento: D.movimento, texto: maiuscula(escolher(formasDe(b.beat, ctx), b.beat)) }); void D;
  }
  const tipos = new Set(saida.filter((x) => x.evento).map((x) => BEATS[x.beat].acao));
  const realizadas = [...new Set(saida.flatMap((x) => TRANSFORMA_DO_BEAT[x.beat] || []))];
  const encerrada = ehContemplativa(c) || realizadas.some((t) => c.transformacoesPretendidas.includes(t));
  return { ok: true, erros: [], funcao: c.funcao, beats: saida, texto: saida.map((x) => x.texto).join(' '), eventos: saida.filter((x) => x.evento).map((x) => x.evento), acoes: [...tipos], transformacoesRealizadas: realizadas, encerrada };
}

const TRANSFORMA_DO_BEAT = { chegar: ['mundo'], descobrir: ['conhecimento'], revelar: ['conhecimento', 'relacao'], confrontar: ['relacao'], interferir: ['expectativa'], aproximar: ['relacao', 'emocao'], afastar: ['relacao', 'emocao'], decidir: ['objetivo', 'expectativa'], resolver: ['objetivo', 'estado'], antecipar: ['expectativa'], interiorizar: ['emocao'], contextualizar: ['tema'], lembrar: ['tema'] };
