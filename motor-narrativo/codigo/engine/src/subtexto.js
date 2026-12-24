/**
 * Motor narrativo — v5.37 · P10-C-01: literal × intenção × emoção demonstrada, com evasiva e ironia decididas pela teoria da mente.
 *
 * subtextoDaFala({ tom, falante, ouvinte, fato, interesse, emocao, autocontrole }) separa o que é dito (literal), o que
 * se quer (intenção), a emoção verdadeira e a demonstrada. A estratégia sai do que o falante acredita sobre o ouvinte
 * (teoria da mente: `tom.cre([falante, ouvinte], fato)`):
 * - quer esconder e acredita que o outro **não sabe**: evasiva (muda de assunto ou responde sem responder);
 * - acredita que o outro **já sabe** e que o outro sabe que ele sabe: ironia (diz o contrário, os dois entendem);
 * - quer esconder, mas acredita que o outro **já sabe**: não há o que esconder, e a fala vira admissão a contragosto;
 * - quer revelar: fala direta.
 * A emoção demonstrada depende do autocontrole: alto esconde a emoção (mostra calma), baixo a deixa passar.
 * Nada guarda estado; o `tom` é o da obra (criarTeoriaDaMente).
 */
export const ESTRATEGIAS_SUBTEXTO = Object.freeze(['direta', 'evasiva', 'ironia', 'admissao']);
export function subtextoDaFala({ tom, falante, ouvinte, fato, interesse = 'revelar', emocao = 'calma', autocontrole = 0.5 } = {}) {
  const outroSabe = tom.cre([falante, ouvinte], fato).valor === 'sabe'; // o falante acredita que o ouvinte sabe
  const outroSabeQueSei = outroSabe && tom.cre([falante, ouvinte, falante], fato).valor === 'sabe';
  let estrategia, literal, intencao;
  if (interesse === 'esconder' && !outroSabe) { estrategia = 'evasiva'; literal = 'desviar'; intencao = 'esconder'; }
  else if (interesse === 'esconder' && outroSabe) { estrategia = 'admissao'; literal = 'admitir'; intencao = 'parar de fingir'; }
  else if (outroSabeQueSei && interesse !== 'revelar') { estrategia = 'ironia'; literal = 'dizer o contrário'; intencao = interesse === 'zombar' ? 'zombar' : 'cumplicidade'; }
  else { estrategia = 'direta'; literal = 'informar'; intencao = outroSabe ? 'confirmar' : 'revelar'; }
  const esconde = autocontrole >= 0.6 && emocao !== 'calma';
  const mostrada = estrategia === 'ironia' ? 'divertimento seco' : esconde ? 'calma' : emocao;
  const crenca = { outroSabe, outroSabeQueSei };
  return { estrategia, literal, intencao, emocaoVerdadeira: emocao, emocaoMostrada: mostrada, escondeEmocao: esconde, crenca, porque: porqueDe(estrategia, crenca) };
}
function porqueDe(e, c) {
  if (e === 'evasiva') return 'quer esconder e acredita que o outro não sabe';
  if (e === 'admissao') return 'queria esconder, mas acredita que o outro já sabe';
  if (e === 'ironia') return 'os dois sabem, e cada um sabe que o outro sabe';
  return c.outroSabe ? 'acredita que o outro já sabe: só confirma' : 'quer que o outro saiba';
}

/**
 * v5.38 · P10-C-02: silêncio e comunicação não verbal com significado.
 *
 * silenciar({ tom, estado, falante, ouvinte, fato, interesse, emocao, empatiaDoOuvinte, cap }) registra o silêncio como
 * um ato da conversa, e não como ausência de fala. O significado é decidido pela situação:
 * - diante de uma pergunta aberta sobre algo que o falante quer esconder: recusa muda (a pergunta continua aberta e o
 *   ouvinte, se perceber, passa a suspeitar);
 * - com mágoa ou raiva: ressentimento (a relação esfria);
 * - quando os dois sabem e cada um sabe que o outro sabe: cumplicidade (a relação se aproxima);
 * - nos outros casos: consentimento tácito (a pergunta aberta conta como respondida).
 * O gesto que acompanha o silêncio carrega o significado. Quem tem empatia ≥ 0,5 entende; quem não tem só vê o gesto,
 * e no modelo dele fica "não entendeu por quê". → { ato: 'silenciar', significado, gesto, percebido, efeitos, estado }
 */
const GESTOS = { recusa: 'desviou os olhos e não respondeu', ressentimento: 'apertou a mandíbula e ficou quieto', cumplicidade: 'trocou um olhar e um meio sorriso', consentimento: 'baixou a cabeça, sem objeção' };
export function silenciar({ tom = null, estado = null, falante, ouvinte, fato = null, interesse = 'nenhum', emocao = 'calma', empatiaDoOuvinte = 0.5, cap = null } = {}) {
  const e = estado ? JSON.parse(JSON.stringify(estado)) : { compromissos: [], obrigacoes: [], medos: {}, crencas: [], perguntas: [], relacoes: {}, tema: null, historico: [] };
  const pergunta = [...(e.perguntas || [])].reverse().find((q) => q.para === falante && q.estado === 'aberta');
  const ambosSabem = tom && fato ? tom.cre([falante, ouvinte], fato).valor === 'sabe' && tom.cre([falante, ouvinte, falante], fato).valor === 'sabe' : false;
  const significado = pergunta && interesse === 'esconder' ? 'recusa' : ['magoa', 'mágoa', 'raiva'].includes(emocao) ? 'ressentimento' : ambosSabem ? 'cumplicidade' : 'consentimento';
  const percebido = empatiaDoOuvinte >= 0.5; const efeitos = [];
  const rel = (dim, d) => { const r = ((e.relacoes[ouvinte] ||= {})[falante] ||= {}); r[dim] = +((r[dim] || 0) + d).toFixed(2); efeitos.push(`${ouvinte} → ${falante}: ${dim} ${d > 0 ? '+' : ''}${d}`); };
  if (significado === 'recusa') { pergunta.silencio = cap; efeitos.push('a pergunta continua aberta'); if (percebido) rel('suspeita', 1); }
  if (significado === 'ressentimento' && percebido) rel('afeto', -1);
  if (significado === 'cumplicidade') rel('afeto', 1);
  if (significado === 'consentimento' && pergunta) { pergunta.estado = 'respondida'; pergunta.silencio = cap; efeitos.push('o silêncio respondeu como sim'); }
  e.crencas.push({ quem: ouvinte, fato: percebido ? `${falante} ficou calado por ${significado}` : `${falante} ficou calado (não entendeu por quê)`, fonte: falante, verdadeira: true, desde: cap, naoVerbal: true });
  e.historico.push({ ato: 'silenciar', falante, ouvinte, cap, intencao: significado }); if (e.historico.length > 50) e.historico.shift();
  return { ato: 'silenciar', significado, gesto: GESTOS[significado], percebido, efeitos, estado: e };
}
