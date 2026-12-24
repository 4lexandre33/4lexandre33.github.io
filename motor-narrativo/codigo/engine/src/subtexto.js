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
