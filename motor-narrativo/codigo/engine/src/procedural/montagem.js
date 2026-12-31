/**
 * Motor procedural — BP-B01 e BP-B08: monta um bloco composto e conta quantos blocos distintos cada função tem.
 * Um bloco = molde de ordem (2 por família) × um movimento de cada camada. As variáveis são preenchidas com a mesma
 * linguagem do motor de blocos (blocos/variaveis.js) e as palavras contadas com a regra do motor (contagem.js).
 */
import { moldesDe, SENTIDO_DA_TENSAO, contarNaFaixa } from './escalas.js';
import { AMBIENTE, DESDOBRAMENTO, INTERIOR, PERFIL, DETALHE, DETALHE_COMUM, PONTE, FECHO } from './movimentos.js';
import { NUCLEOS } from './nucleos.js';
import { POR_ID } from './catalogo.js';
import { preencher } from '../blocos/variaveis.js';
import { contrairPrep } from '../morfologia.js';
import { NUCLEOS_UNIVERSO } from './nucleos-universo.js';
import { DESDOBRAMENTO_ENTIDADES } from './movimentos-entidades.js';
import { resolverLexico } from './lexico-contextual.js';
import { DETALHE_LEXICO, PONTE_LEXICO } from './movimentos-lexicos.js';
const DESDOBRAMENTO_TODO = { ...DESDOBRAMENTO, ...DESDOBRAMENTO_ENTIDADES }; /* EN: famílias 16 a 22 */
import { contarPalavrasCorpo } from '../contagem.js';
import { FAIXA_PADRAO } from '../blocos/esquema.js';

export const TONS_PROCEDURAIS = Object.freeze(Object.keys(AMBIENTE));
export const tomDe = (t) => (AMBIENTE[t] ? t : 'aventura');
/** As reservas de cada camada para uma função, com o id de cada movimento (camada:chave:índice). */
export function reservasDe(funcao, { tom = 'aventura', emocao = null, extra = null, universo = false, lexico = false } = {}) {
  const f = POR_ID[funcao]; if (!f) throw new Error(`função desconhecida: ${funcao}`);
  const emo = emocao && INTERIOR[emocao] ? emocao : (INTERIOR[f.emocao] ? f.emocao : 'neutra');
  const sent = SENTIDO_DA_TENSAO(f.tensao); const t = tomDe(tom);
  const mais = (camada, chave) => (extra?.[camada]?.[chave] || []).map((texto, i) => ({ id: `${camada}:${chave}:x${i}`, camada, texto }));
  const lista = (camada, chave, arr) => [...arr.map((texto, i) => ({ id: `${camada}:${chave}:${i}`, camada, texto })), ...mais(camada, chave)];
  return {
    ambiente: lista('ambiente', t, AMBIENTE[t]), nucleo: [...lista('nucleo', funcao, NUCLEOS[funcao] || []), ...(universo ? (NUCLEOS_UNIVERSO[funcao] || []).map((texto, i) => ({ id: `nucleo:${funcao}:u${i}`, camada: 'nucleo', texto, universo: true })) : [])],
    desdobramento: lista('desdobramento', f.familia, DESDOBRAMENTO_TODO[f.familia]), interior: lista('interior', emo, INTERIOR[emo]), perfil: lista('perfil', 'p', PERFIL), detalhe: [...lista('detalhe', t, DETALHE[t]), ...lista('detalhe', 'comum', DETALHE_COMUM), ...(lexico ? lista('detalhe', 'lex', DETALHE_LEXICO) : [])], ponte: [...lista('ponte', sent, PONTE[sent]), ...(lexico ? lista('ponte', 'lex-' + sent, PONTE_LEXICO[sent]) : [])], fecho: lista('fecho', sent, FECHO[sent]),
  };
}
/**
 * UC-D06: preenche um movimento contraindo a preposição que vem antes de um valor com artigo ("em {universo}" com
 * "o mundo de..." vira "no mundo de..."). A contração acontece dentro do movimento, então a contagem de blocos pela soma
 * das palavras de cada movimento continua exata.
 */
export function preencherMovimento(texto, ctx) {
  const t = resolverLexico(texto, ctx).replace( /* VA-B06: as variáveis léxicas primeiro, pela semente do bloco *//(^|[^\p{L}])(em|de|por|a) \{([a-z]+)\}/gu, (m, antes, prep, v) => {
    const val = ctx.valores?.[v]; return typeof val === 'string' && /^(o|a|os|as) /.test(val) ? antes + contrairPrep(prep, val) : m;
  });
  return preencher(t, ctx);
}
/** Junta movimentos já preenchidos num parágrafo. */
const juntar = (partes) => partes.join(' ').replace(/\s+/g, ' ').trim();
const esc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/**
 * Referência variada ao foco dentro do bloco: quando um movimento começa pelo nome do foco e o movimento anterior já
 * falava dele, o nome vira pronome (Ele, Ela), um sim e um não. Só para nome de uma palavra: assim o número de palavras
 * não muda e a contagem de blocos pela soma dos movimentos continua exata.
 */
export function variarReferencia(partes, pessoa) {
  if (!pessoa?.nome || /\s/.test(pessoa.nome.trim())) return partes;
  const rx = new RegExp('^' + esc(pessoa.nome) + ' (?=\\p{Ll})', 'u'); const pron = pessoa.genero === 'f' ? 'Ela ' : 'Ele ';
  let alterna = 0;
  return partes.map((p, i) => {
    if (i === 0 || !rx.test(p) || !partes[i - 1].includes(pessoa.nome)) return p;
    alterna++;
    return alterna % 2 ? p.replace(rx, pron) : p;
  });
}
const PAL = /[\p{L}\p{N}]+/gu;
/** Trechos de 4 palavras de um texto (sem as variáveis), para a memória de trechos. */
export const quadrigramas = (t) => { const w = String(t).replace(/\{[^}]*\}/g, ' ').toLowerCase().match(PAL) || []; const out = []; for (let i = 0; i + 3 < w.length; i++) out.push(w.slice(i, i + 4).join(' ')); return out; };
/** Preenche e conta um bloco a partir das escolhas (o molde, lista de camadas, e um movimento por camada). */
export function montarBloco(funcao, escolha, ctx, faixa = FAIXA_PADRAO) {
  const molde = escolha.molde;
  const partes = variarReferencia(molde.map((camada) => preencherMovimento(escolha[camada].texto, ctx)), ctx.papeis?.A);
  const texto = juntar(partes); const palavras = contarPalavrasCorpo(texto);
  return { texto, palavras, cabe: palavras >= faixa.min && palavras <= faixa.max, molde, movimentos: molde.map((c) => escolha[c].id) };
}
/**
 * Conta os blocos distintos de uma função na faixa, para um contexto: soma das palavras de cada movimento preenchido
 * (a contagem de palavras de um parágrafo é a soma das frases), por molde, pela convolução de escalas.contarNaFaixa.
 */
export function contarBlocos(funcao, ctx, { tom = 'aventura', emocao = null, faixa = FAIXA_PADRAO, ambiente = true, fecho = true, extra = null, universo = false } = {}) {
  const f = POR_ID[funcao]; const R = reservasDe(funcao, { tom, emocao, extra, universo });
  const palavrasDe = (camada) => R[camada].map((m) => contarPalavrasCorpo(preencherMovimento(m.texto, ctx)));
  let total = 0, cabem = 0, min = Infinity, max = 0;
  for (const molde of moldesDe(f.familia, { ambiente, fecho })) {
    const c = contarNaFaixa(molde.map(palavrasDe), faixa);
    total += c.total; cabem += c.cabem; min = Math.min(min, c.min); max = Math.max(max, c.max);
  }
  return { funcao, total, cabem, min, max };
}
