/**
 * Motor narrativo — v5.28 · P10-B-01: os 26 atos de fala (seção 92) com conteúdo, intenção, destinatário,
 * interpretações possíveis e efeitos.
 *
 * Cada ato é um dado declarativo, não uma frase. `aplicarAto` aplica os efeitos a um estado de conversa explícito, que
 * é passado e devolvido: nada aqui guarda estado no módulo. O estado tem compromissos, ordens, pedidos, medos, crenças
 * (o que cada um passou a saber ou a crer), dívidas de resposta, relações e o tema da conversa.
 *
 * Efeitos possíveis:
 * - compromisso: quem fala fica comprometido com o conteúdo;
 * - obrigacao: quem ouve recebe uma ordem ou um pedido;
 * - medo: quem ouve passa a temer o falante;
 * - crenca: quem ouve passa a crer no conteúdo (verdadeiro ou não);
 * - resposta: abre ou fecha uma pergunta pendente;
 * - relacao: muda uma dimensão da relação de quem ouve com quem fala;
 * - tema: abre, muda ou fecha o assunto.
 */
export const ATOS_DE_FALA = Object.freeze({
  perguntar: { intencao: 'obter uma informação', conteudo: 'pergunta', destinatario: 'quem sabe', interpretacoes: ['curiosidade', 'desconfiança', 'teste'], efeitos: [['resposta', 'abre']] },
  responder: { intencao: 'fechar a pergunta feita', conteudo: 'proposição', destinatario: 'quem perguntou', interpretacoes: ['franqueza', 'evasiva'], efeitos: [['resposta', 'fecha'], ['crenca', 'conteudo']] },
  informar: { intencao: 'fazer o outro saber', conteudo: 'proposição', destinatario: 'quem não sabe', interpretacoes: ['ajuda', 'exibição'], efeitos: [['crenca', 'conteudo']] },
  solicitar: { intencao: 'que o outro faça algo, podendo recusar', conteudo: 'ação', destinatario: 'quem pode fazer', interpretacoes: ['necessidade', 'abuso'], efeitos: [['obrigacao', 'pedido']] },
  ordenar: { intencao: 'que o outro faça algo, sem escolha', conteudo: 'ação', destinatario: 'subordinado', interpretacoes: ['autoridade', 'arrogância'], efeitos: [['obrigacao', 'ordem'], ['relacao', 'respeito', -0.5]] },
  prometer: { intencao: 'se comprometer com um ato futuro', conteudo: 'ação futura do falante', destinatario: 'quem se beneficia', interpretacoes: ['sinceridade', 'promessa vazia'], efeitos: [['compromisso', 'conteudo'], ['relacao', 'confianca', 0.5]] },
  concordar: { intencao: 'aderir ao que foi dito', conteudo: 'proposição anterior', destinatario: 'quem disse', interpretacoes: ['acordo', 'conformismo'], efeitos: [['relacao', 'afeto', 0.5]] },
  discordar: { intencao: 'opor-se ao que foi dito', conteudo: 'proposição anterior', destinatario: 'quem disse', interpretacoes: ['honestidade', 'hostilidade'], efeitos: [['relacao', 'confianca', -0.5]] },
  recusar: { intencao: 'não fazer o que foi pedido', conteudo: 'pedido anterior', destinatario: 'quem pediu', interpretacoes: ['firmeza', 'desfeita'], efeitos: [['obrigacao', 'desfaz'], ['relacao', 'confianca', -0.5]] },
  negociar: { intencao: 'trocar uma coisa por outra', conteudo: 'proposta de troca', destinatario: 'a outra parte', interpretacoes: ['pragmatismo', 'chantagem'], efeitos: [['compromisso', 'condicional'], ['relacao', 'interesse', 1]] },
  acusar: { intencao: 'atribuir culpa', conteudo: 'proposição sobre o ouvinte', destinatario: 'o acusado', interpretacoes: ['justiça', 'ataque'], efeitos: [['relacao', 'confianca', -1], ['crenca', 'conteudo']] },
  justificar: { intencao: 'dar a razão de um ato', conteudo: 'motivo', destinatario: 'quem cobra', interpretacoes: ['explicação', 'desculpa'], efeitos: [['crenca', 'conteudo'], ['relacao', 'confianca', 0.3]] },
  corrigir: { intencao: 'trocar uma crença errada pela certa', conteudo: 'proposição que substitui outra', destinatario: 'quem errou', interpretacoes: ['ajuda', 'pedantismo'], efeitos: [['crenca', 'substitui']] },
  mentir: { intencao: 'fazer o outro crer no falso', conteudo: 'proposição falsa', destinatario: 'o enganado', interpretacoes: ['proteção', 'manipulação'], efeitos: [['crenca', 'falsa']] },
  provocar: { intencao: 'irritar ou testar', conteudo: 'alfinetada', destinatario: 'o provocado', interpretacoes: ['brincadeira', 'hostilidade'], efeitos: [['relacao', 'hostilidade', 0.5]] },
  consolar: { intencao: 'aliviar a dor do outro', conteudo: 'conforto', destinatario: 'quem sofre', interpretacoes: ['carinho', 'pena'], efeitos: [['relacao', 'afeto', 1]] },
  ameacar: { intencao: 'fazer o outro temer uma consequência', conteudo: 'condição e castigo', destinatario: 'o ameaçado', interpretacoes: ['blefe', 'aviso sério'], efeitos: [['medo', 1], ['relacao', 'confianca', -1]] },
  persuadir: { intencao: 'mudar a opinião do outro', conteudo: 'argumento', destinatario: 'quem discorda', interpretacoes: ['razão', 'manipulação'], efeitos: [['crenca', 'conteudo'], ['relacao', 'influencia', 0.5]] },
  admitir: { intencao: 'reconhecer algo contra si', conteudo: 'proposição sobre o falante', destinatario: 'quem desconfiava', interpretacoes: ['honestidade', 'estratégia'], efeitos: [['crenca', 'conteudo'], ['relacao', 'confianca', 0.5]] },
  desviar: { intencao: 'fugir do assunto', conteudo: 'outro assunto', destinatario: 'quem perguntou', interpretacoes: ['constrangimento', 'segredo'], efeitos: [['tema', 'muda'], ['relacao', 'suspeita', 0.5]] },
  interromper: { intencao: 'tomar o turno', conteudo: 'qualquer', destinatario: 'quem falava', interpretacoes: ['urgência', 'falta de respeito'], efeitos: [['relacao', 'respeito', -0.5]] },
  ensinar: { intencao: 'transmitir uma habilidade ou um saber', conteudo: 'saber', destinatario: 'aprendiz', interpretacoes: ['generosidade', 'condescendência'], efeitos: [['crenca', 'conteudo'], ['relacao', 'gratidao', 0.5]] },
  explicar: { intencao: 'tornar compreensível', conteudo: 'como ou por quê', destinatario: 'quem não entendeu', interpretacoes: ['paciência', 'pedantismo'], efeitos: [['crenca', 'conteudo']] },
  revelar: { intencao: 'contar um segredo', conteudo: 'proposição oculta', destinatario: 'quem não devia saber até agora', interpretacoes: ['confiança', 'traição de outro'], efeitos: [['crenca', 'segredo'], ['relacao', 'confianca', 1]] },
  agradecer: { intencao: 'reconhecer um favor', conteudo: 'favor recebido', destinatario: 'quem ajudou', interpretacoes: ['gratidão', 'formalidade'], efeitos: [['relacao', 'afeto', 1], ['compromisso', 'divida_cumprida']] },
  encerrar: { intencao: 'terminar a conversa', conteudo: 'despedida', destinatario: 'todos', interpretacoes: ['conclusão', 'fuga'], efeitos: [['tema', 'fecha']] },
});
export const NOMES_ATOS_DE_FALA = Object.freeze(Object.keys(ATOS_DE_FALA));

export const estadoDeConversaVazio = () => ({ compromissos: [], obrigacoes: [], medos: {}, crencas: [], perguntas: [], relacoes: {}, tema: null, historico: [] });

/**
 * aplicarAto(estado, ato, { falante, ouvinte, conteudo, verdadeiro, cap }) → { estado, efeitos }
 * Não modifica o estado recebido: devolve um novo. Ato desconhecido ou sem falante é recusado com motivo.
 */
export function aplicarAto(estado0, ato, { falante, ouvinte = null, conteudo = null, verdadeiro = true, cap = null } = {}) {
  const A = ATOS_DE_FALA[ato];
  if (!A) return { estado: estado0, efeitos: [], recusado: `ato de fala desconhecido: ${ato}` };
  if (!falante) return { estado: estado0, efeitos: [], recusado: 'ato de fala sem falante' };
  const e = JSON.parse(JSON.stringify(estado0 || estadoDeConversaVazio())); const ef = [];
  const rel = (dim, d) => { const r = ((e.relacoes[ouvinte] ||= {})[falante] ||= {}); r[dim] = +((r[dim] || 0) + d).toFixed(2); ef.push(`${ouvinte} → ${falante}: ${dim} ${d > 0 ? '+' : ''}${d}`); };
  for (const [tipo, a, b] of A.efeitos) {
    if (tipo === 'compromisso') {
      if (a === 'divida_cumprida') { const i = e.compromissos.findIndex((c) => c.de === ouvinte && c.com === falante && c.estado === 'aberto'); if (i >= 0) { e.compromissos[i].estado = 'cumprido'; ef.push(`compromisso de ${ouvinte} cumprido`); } continue; }
      e.compromissos.push({ de: falante, com: ouvinte, oque: conteudo, condicional: a === 'condicional', estado: 'aberto', desde: cap }); ef.push(`${falante} se comprometeu: ${conteudo}`);
    } else if (tipo === 'obrigacao') {
      if (a === 'desfaz') { const o = [...e.obrigacoes].reverse().find((x) => x.de === falante && x.estado === 'aberta'); if (o) { o.estado = 'recusada'; ef.push(`${falante} recusou: ${o.oque}`); } continue; }
      e.obrigacoes.push({ de: ouvinte, por: falante, oque: conteudo, tipo: a, estado: 'aberta', desde: cap }); ef.push(`${ouvinte} recebeu ${a === 'ordem' ? 'uma ordem' : 'um pedido'}: ${conteudo}`);
    } else if (tipo === 'medo') {
      const m = (e.medos[ouvinte] ||= {}); m[falante] = +((m[falante] || 0) + a).toFixed(2); ef.push(`${ouvinte} passou a temer ${falante}`);
    } else if (tipo === 'crenca') {
      const falsa = a === 'falsa' || verdadeiro === false;
      if (a === 'substitui') e.crencas = e.crencas.filter((c) => !(c.quem === ouvinte && c.fato?.sobre != null && c.fato.sobre === conteudo?.sobre));
      e.crencas.push({ quem: ouvinte, fato: conteudo, fonte: falante, verdadeira: !falsa, segredo: a === 'segredo', desde: cap }); ef.push(`${ouvinte} passou a crer${falsa ? ' (no falso)' : ''}: ${typeof conteudo === 'object' ? JSON.stringify(conteudo) : conteudo}`);
    } else if (tipo === 'resposta') {
      if (a === 'abre') { e.perguntas.push({ de: falante, para: ouvinte, oque: conteudo, estado: 'aberta' }); ef.push(`pergunta aberta para ${ouvinte}`); }
      else { const q = [...e.perguntas].reverse().find((x) => x.para === falante && x.estado === 'aberta'); if (q) { q.estado = 'respondida'; ef.push(`pergunta de ${q.de} respondida`); } }
    } else if (tipo === 'relacao') rel(a, b);
    else if (tipo === 'tema') { const antes = e.tema; e.tema = a === 'fecha' ? null : conteudo ?? null; ef.push(a === 'fecha' ? 'conversa encerrada' : `assunto mudou${antes ? ` de ${antes}` : ''}`); }
  }
  e.historico.push({ ato, falante, ouvinte, cap, intencao: A.intencao }); if (e.historico.length > 50) e.historico.shift();
  return { estado: e, efeitos: ef };
}
