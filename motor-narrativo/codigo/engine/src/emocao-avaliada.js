/**
 * Motor narrativo — MN-G02: emoção calculada por expectativa, valor, controle e responsabilidade, para cada um que
 * soube do acontecimento. A mesma perda é avaliada do ponto de vista de cada personagem: o valor que ele dá ao que se
 * perdeu, a relação com quem perdeu (aliado sofre → pena; adversário sofre → regozijo), se esperava (as expectativas
 * da ficha), quem causou (ele mesmo, outro, acaso) e quanto quem causou podia evitar. Quem não sabe não sente nada e
 * fica registrado como tal. Cada emoção leva os fatores que a produziram. Usa a avaliação OCC já existente (P05-D).
 */
import { avaliarOCC } from './emocoes-multitemporais.js';

/**
 * perda: { fato, vitima (id ou apelido), valor (0..1, o quanto a vítima perdeu), causador?, controle? (0..1) }
 * fichas: { [apelido]: ficha } com relacionamentos[vitima].afeto (−100..100) e expectativas (lista de fatos)
 */
export function avaliarPerdaParaTodos(N, perda, fichas) {
  const resultado = {};
  for (const [quem, ficha] of Object.entries(fichas)) {
    if (!N.sabe(quem, perda.fato)) { resultado[quem] = { sabe: false, emocoes: [], fatores: null }; continue; }
    const souVitima = quem === perda.vitima; const afeto = souVitima ? 100 : Number(ficha.ler('relacionamentos')?.[perda.vitima]?.afeto ?? 0);
    const relacao = souVitima ? 'vitima' : afeto > 20 ? 'aliado' : afeto < -20 ? 'adversario' : 'indiferente';
    const desejabilidade = +(-(perda.valor ?? 0.5) * afeto / 100).toFixed(3); const expectativa = (ficha.ler('expectativas') || []).includes(perda.fato) ? 0.8 : 0.1;
    const responsavel = perda.causador == null ? 'acaso' : perda.causador === quem ? 'eu' : 'outro'; const controle = perda.causador == null ? 0 : perda.controle ?? 0.8; /* acaso: ninguém controlava */
    const fatores = { relacao, afeto, valor: perda.valor ?? 0.5, desejabilidade, expectativa, responsavel, controle };
    const emocoes = avaliarOCC({ desejabilidade, expectativa, responsavel, controle, quem: perda.causador ?? 'ninguém' });
    // destino do outro (OCC): a perda de quem se ama vira pena; a de quem se detesta, regozijo
    if (relacao === 'aliado') emocoes.push({ emocao: 'pena', intensidade: +((perda.valor ?? 0.5) * afeto / 100).toFixed(3), porque: `${perda.vitima} é querido e perdeu` });
    if (relacao === 'adversario') emocoes.push({ emocao: 'regozijo', intensidade: +((perda.valor ?? 0.5) * -afeto / 100).toFixed(3), porque: `${perda.vitima} é adversário e perdeu` });
    resultado[quem] = { sabe: true, emocoes: emocoes.sort((a, b) => b.intensidade - a.intensidade), fatores };
  }
  return resultado;
}
