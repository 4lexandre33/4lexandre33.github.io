/**
 * Motor procedural — BP-F02: troca com o Claude para escrever movimentos novos.
 * `instrucoesMovimentos()` monta o pedido a partir dos dados (camadas, funções, papéis, valores); `importarMovimentos()`
 * confere cada movimento (camada, chave, papéis permitidos, fim de frase) e devolve os aceitos no formato que
 * escreverProcedural recebe em `opcoes.movimentos`. Movimento recusado não entra. Módulo sem estado.
 */
import { CAMADAS, VALORES_PROCEDURAIS, validarMovimento } from './escalas.js';
import { POR_ID, EMOCOES_PROCEDURAIS, FAMILIAS_PROCEDURAIS } from './catalogo.js';
import { AMBIENTE, PONTE } from './movimentos.js';
import { CAMPOS_PESSOA, CAMPOS_NOME } from '../blocos/variaveis.js';

export const FORMATO_TROCA_MOVIMENTOS = 'movimentos-procedurais/1';
/** Chaves válidas de cada camada: a função (núcleo), o tom, a família, a emoção ou o sentido da tensão. */
export const CHAVES = Object.freeze({
  nucleo: Object.keys(POR_ID), ambiente: Object.keys(AMBIENTE), detalhe: [...Object.keys(AMBIENTE), 'comum'], desdobramento: Object.keys(FAMILIAS_PROCEDURAIS),
  interior: EMOCOES_PROCEDURAIS, perfil: ['p'], ponte: Object.keys(PONTE), fecho: Object.keys(PONTE),
});
const papeisPermitidos = (camada, chave) => {
  if (camada === 'nucleo') { const f = POR_ID[chave]; return ['A', ...f.papeis.split('')]; }
  if (camada === 'perfil' || (camada === 'desdobramento' && String(chave) === '3')) return ['P'];
  return ['A'];
};
export function instrucoesMovimentos({ camada = 'nucleo', chaves = null, quantos = 3 } = {}) {
  const ks = (chaves || CHAVES[camada] || []).map(String);
  return [
    `Escreva ${quantos} movimentos novos da camada "${camada}" (função do narrador: ${CAMADAS[camada]}) para cada chave: ${ks.join(', ')}.`,
    'Um movimento é uma ou duas frases em português do Brasil, no passado, em terceira pessoa, com palavras próprias. O núcleo tem de 25 a 45 palavras; as outras camadas, de 8 a 22.',
    `Papéis: A é o foco; no núcleo, use só os papéis da função (${camada === 'nucleo' ? ks.map((k) => `${k}: ${papeisPermitidos('nucleo', k).join(', ')}`).join('; ') : 'A'}); P é a pessoa descrita na família 3. Lugar {L}, próximo lugar {L2}, objeto {X}.`,
    `Variáveis de pessoa: {A}, ${CAMPOS_PESSOA.map((c) => `{A.${c}}`).join(', ')}, {A:masculino|feminino}, {A&O:os dois|as duas}. De lugar e objeto: ${CAMPOS_NOME.map((c) => `{L.${c}}`).join(', ')}, {L:o|a}. Valores: ${VALORES_PROCEDURAIS.map((v) => `{${v}}`).join(', ')}.`,
    'O pronome objeto {A.o} só antes do verbo. Nada de conteúdo sexual nem violência gráfica. Cada movimento termina em ponto, exclamação ou interrogação.',
    `Responda só com JSON: { "formato": "${FORMATO_TROCA_MOVIMENTOS}", "movimentos": [ { "camada": "${camada}", "chave": "${ks[0]}", "texto": "..." } ] }`,
  ].join('\n');
}
export function importarMovimentos(entrada) {
  let d = entrada;
  if (typeof entrada === 'string') { try { d = JSON.parse(entrada.trim().replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '')); } catch (e) { return { aceitos: [], recusados: [{ motivos: ['JSON inválido: ' + e.message] }], movimentos: {} }; } }
  const lista = Array.isArray(d) ? d : d?.movimentos;
  if (!Array.isArray(lista)) return { aceitos: [], recusados: [{ motivos: ['a resposta precisa ter a lista "movimentos"'] }], movimentos: {} };
  const aceitos = []; const recusados = []; const movimentos = {};
  for (const m of lista) {
    const motivos = [];
    const camada = m?.camada; const chave = m?.chave != null ? String(m.chave) : null;
    if (!(camada in CHAVES)) motivos.push(`camada desconhecida: ${camada}`);
    else if (!CHAVES[camada].map(String).includes(chave)) motivos.push(`chave desconhecida para ${camada}: ${chave}`);
    else motivos.push(...validarMovimento(m.texto, { camada, papeis: papeisPermitidos(camada, chave), onde: `${camada}:${chave}` }));
    if (motivos.length) recusados.push({ camada, chave, motivos });
    else { aceitos.push({ camada, chave, texto: m.texto }); if (!movimentos[camada]) movimentos[camada] = {}; if (!movimentos[camada][chave]) movimentos[camada][chave] = []; movimentos[camada][chave].push(m.texto); }
  }
  return { aceitos, recusados, movimentos };
}
