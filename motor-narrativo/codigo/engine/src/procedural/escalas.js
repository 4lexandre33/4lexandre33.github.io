import { lexicasDe } from './lexico-contextual.js';
/**
 * Motor procedural — BP-A02 e BP-B01: escalas, camadas e o bloco composto.
 *
 * Camadas: ambiente (descrever), núcleo (a função), desdobramento (focalizar), interior (interiorizar o foco), perfil
 * (expor a pessoa de quem o bloco fala, na família 3), detalhe (um gesto concreto do foco, por tom) e fecho (avaliar).
 * Escalas, da maior para a menor:
 *   arco       as viradas da estrutura (incidente, pontos de virada, ponto médio, crise, clímax, resolução)
 *   sequencia  cena e sequela: uma tentativa com objetivo, ação, desfecho, reação, dilema e decisão
 *   bloco      um parágrafo de 70 a 150 palavras com uma função (as 226 do catálogo)
 *   movimento  uma ou duas frases com uma camada do narrador (ambiente, núcleo, desdobramento, interior, fecho)
 *   variavel   nome, pronome, artigo, valor da situação ({A}, {A.ele}, {L.no}, {objetivo}...)
 * Um bloco composto é um molde de ordem (por família) com um movimento de cada camada. O núcleo é próprio da função;
 * as outras camadas vêm de reservas compartilhadas (por tom, família, emoção ou sentido da tensão). Assim cada função
 * chega a milhares de blocos distintos com poucas frases escritas, e a contagem é exata: as palavras de um bloco são a
 * soma das palavras dos movimentos preenchidos. Módulo sem estado.
 */
import { FAIXA_PADRAO } from '../blocos/esquema.js';

export const ESCALAS = Object.freeze({
  arco: 'as viradas da estrutura sobre a escalada de desfechos',
  sequencia: 'cena (objetivo, ação, desfecho) e sequela (reação, dilema, decisão)',
  bloco: 'um parágrafo de 70 a 150 palavras com uma função do catálogo',
  movimento: 'uma ou duas frases com uma camada do narrador',
  variavel: 'nome, pronome, artigo ou valor da situação',
});
/** Camadas de um bloco e a função do narrador que cada uma ocupa (o modelo das oito funções do narrador). */
export const CAMADAS = Object.freeze({ ambiente: 'descrever', nucleo: 'representar', desdobramento: 'focalizar', interior: 'interiorizar', perfil: 'expor', detalhe: 'representar', ponte: 'estruturar', fecho: 'avaliar' });
/** Função do narrador dominante do núcleo, por família. */
export const NARRADOR_DO_NUCLEO = Object.freeze({ 1: 'estruturar', 2: 'descrever', 3: 'expor', 4: 'interiorizar', 5: 'representar', 6: 'representar', 7: 'interiorizar', 8: 'enunciar', 9: 'expor', 10: 'representar', 11: 'representar', 12: 'focalizar', 13: 'representar', 14: 'representar', 15: 'avaliar' });
/** Ordem canônica das camadas, por estilo de família. Um molde é o núcleo com 3 ou 4 camadas de apoio, nesta ordem. */
export const ORDENS = Object.freeze({
  padrao: ['ambiente', 'nucleo', 'detalhe', 'desdobramento', 'interior', 'ponte', 'fecho'],
  ambiente: ['ambiente', 'nucleo', 'desdobramento', 'detalhe', 'interior', 'ponte', 'fecho'],
  interior: ['ambiente', 'interior', 'nucleo', 'detalhe', 'desdobramento', 'ponte', 'fecho'],
  pessoa: ['ambiente', 'nucleo', 'perfil', 'desdobramento', 'ponte', 'fecho'],
});
export const ORDEM_DA_FAMILIA = Object.freeze({ 1: 'ambiente', 2: 'ambiente', 10: 'ambiente', 12: 'ambiente', 13: 'ambiente', 3: 'pessoa', 7: 'interior', 17: 'ambiente', 22: 'ambiente' });
const combinacoes = (l, k) => (k === 0 ? [[]] : l.flatMap((x, i) => combinacoes(l.slice(i + 1), k - 1).map((c) => [x, ...c])));
/**
 * Moldes de uma família: o núcleo e 3 ou 4 camadas de apoio. O ambiente só entra no começo de cena e o fecho só no fim
 * de uma parte (o planejador diz quando); na família 3, o perfil da pessoa é obrigatório.
 */
export function moldesDe(familia, { ambiente = true, fecho = true } = {}) {
  const ordem = ORDENS[ORDEM_DA_FAMILIA[familia] || 'padrao'];
  const obrig = familia === 3 ? ['perfil'] : [];
  const apoio = ordem.filter((c) => c !== 'nucleo' && !obrig.includes(c) && (ambiente || familia === 3 || c !== 'ambiente') && (fecho || c !== 'fecho'));
  const out = [];
  for (const k of [3, 4]) for (const comb of combinacoes(apoio, k - obrig.length)) { const set = new Set(['nucleo', ...obrig, ...comb]); out.push(ordem.filter((c) => set.has(c))); }
  return out;
}
/** Todos os moldes de cada família (com ambiente e fecho permitidos). */
export const MOLDES = Object.freeze(Object.fromEntries(Array.from({ length: 15 }, (_, i) => [i + 1, moldesDe(i + 1)])));
export const SENTIDO_DA_TENSAO = (t) => (t > 0 ? 'sobe' : t < 0 ? 'desce' : 'estavel');
const RX = /\{([^{}]+)\}/g;
export const variaveisDe = (t) => [...String(t).matchAll(RX)].map((m) => m[1].replace(/^\^/, ''));
const papeisDe = (v) => { const m = /^([A-Z][0-9A-Z]?(?:&[A-Z][0-9A-Z]?)*)(?:[.:]|$)/.exec(v); return m ? m[1].split('&') : []; };
export const VALORES_PROCEDURAIS = Object.freeze(['objetivo', 'aposta', 'motivo', 'perigo', 'emocao', 'decisao', 'segredo', 'origem', 'universo']);
/** UC-C07: valores do universo da franquia (procedural/universo.js), usados só pelos núcleos do universo. */
export const VALORES_UNIVERSO = Object.freeze(['mundo', 'regiao', 'poder', 'org', 'marco', 'noticia', 'era', 'ameaca']);

/** Confere um movimento: texto, camada e papéis permitidos. */
export function validarMovimento(texto, { camada, papeis = ['A'], onde = '', universo = false } = {}) {
  const err = [];
  if (!(camada in CAMADAS)) err.push(`${onde}: movimento sem camada válida (${camada})`);
  if (typeof texto !== 'string' || texto.trim().length < 20) err.push(`${onde}: movimento vazio ou curto demais`);
  else {
    if (!/[.!?…]["”]?$/.test(texto.trim())) err.push(`${onde}: movimento precisa terminar em fim de frase`);
    const ok = new Set([...papeis, 'L', 'L2', 'X']);
    const lex = lexicasDe(texto); err.push(...lex.erros.map((e) => `${onde}: ${e}`)); /* VA-B06 */
    for (const u of lex.usadas) if (u.letra && !ok.has(u.letra)) err.push(`${onde}: {~${u.cat}/${u.letra}} usa o papel ${u.letra}, que esta camada não pode usar`);
    for (const v of variaveisDe(texto).filter((x) => !x.startsWith('~'))) {
      const ps = papeisDe(v);
      if (ps.length) { for (const p of ps) if (!ok.has(p)) err.push(`${onde}: variável {${v}} usa o papel ${p}, que esta camada não pode usar`); }
      else if (!VALORES_PROCEDURAIS.includes(v) && !(universo && VALORES_UNIVERSO.includes(v))) err.push(`${onde}: variável desconhecida {${v}}`);
    }
  }
  return err;
}

/**
 * Conta, sem montar um por um, quantos blocos distintos cabem na faixa: `listas` é, por camada do molde, a lista de
 * palavras de cada variante já preenchida. Faz a convolução das distribuições de tamanho.
 */
export function contarNaFaixa(listas, faixa = FAIXA_PADRAO) {
  let dist = new Map([[0, 1]]);
  for (const l of listas) { const nd = new Map(); for (const [s, c] of dist) for (const w of l) nd.set(s + w, (nd.get(s + w) || 0) + c); dist = nd; }
  let total = 0, cabem = 0, min = Infinity, max = 0;
  for (const [s, c] of dist) { total += c; if (s >= faixa.min && s <= faixa.max) cabem += c; min = Math.min(min, s); max = Math.max(max, s); }
  return { total, cabem, min, max };
}
