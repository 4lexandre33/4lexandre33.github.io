/**
 * T1 · Esquema de saída do motor.
 *
 * As 8 funções do narrador. Toda frase recebe uma pontuação (0 a 1) para cada uma,
 * e uma função fica "ativa" quando passa do limiar.
 */
export const FUNCOES = Object.freeze([
  'representar',
  'expor',
  'enunciar',
  'descrever',
  'interiorizar',
  'estruturar',
  'focalizar',
  'avaliar',
]);

export const VERSAO = '5.100.0';

export const LIMIAR_PADRAO = 0.35;

/**
 * @typedef {Object} PontuacaoFuncao
 * @property {number} score        0 a 1
 * @property {boolean} ativo       score >= limiar
 * @property {string[]} pistas     sinais que o detector encontrou (para explicar o resultado)
 *
 * focalizar também tem:
 * @property {string|null} [quem]  quem focaliza nesta frase (herdado ou explícito)
 * @property {boolean} [marcado]   true quando a frase traz uma marca explícita do foco
 *
 * interiorizar também tem:
 * @property {string|null} [quem]  a mente em que a frase entra
 * @property {1|2|3|null} [modo]   1 psiconarração · 2 monólogo narrado (indireto livre) · 3 monólogo citado
 */

/**
 * @typedef {Object} Frase
 * @property {number} indice
 * @property {string} texto
 * @property {number} inicio       posição no texto original
 * @property {number} fim
 * @property {number} paragrafo
 * @property {'narracao'|'dialogo'|'quebra'|'titulo'} tipo
 * @property {Object<string, PontuacaoFuncao>} funcoes
 * @property {string} dominante    a função com maior score
 * @property {number} confianca    distância entre a 1ª e a 2ª função (0 a 1)
 */

/**
 * @typedef {Object} Transicao
 * @property {number} de            índice da frase anterior
 * @property {number} para          índice da frase atual
 * @property {'mantem'|'muda'|'alterna'} tipo
 * @property {*} antes
 * @property {*} depois
 */

/**
 * @typedef {Object} Resultado
 * @property {string} versao
 * @property {Frase[]} frases
 * @property {Object<string, Transicao[]>} transicoes   uma lista por função (só mudanças e alternâncias)
 * @property {Object} estatisticas
 * @property {Object} narrador     { pessoa: 1|3 }
 */

/**
 * Formato do gabarito (T3) e da anotação exportada pelo userscript (T30).
 * É o mesmo formato, para que as correções feitas no navegador virem gabarito.
 *
 * @typedef {Object} Gabarito
 * @property {string} fonte
 * @property {string} texto
 * @property {Array<{texto:string, funcoes:string[], dominante:string, focalizador:string|null,
 *                   interiorizado:string|null, modo:1|2|3|null}>} frases
 */

export function funcaoVazia() {
  return { score: 0, ativo: false, pistas: [] };
}
