/**
 * Motor narrativo — v5.33 · P10-B-02: pares adjacentes e reparação conversacional.
 *
 * Um turno é { ato, falante, ouvinte, texto?, resposta? }. `avaliarPar(primeira, segunda)` confere se a segunda parte
 * serve à primeira. Para isso usa os pares adjacentes do diálogo (`PARES`: a pergunta pede resposta, recusa ou desvio;
 * a acusação pede justificativa, admissão ou discordância…) e, na pergunta, o tipo do conteúdo (`respostaCompativel`:
 * pergunta de lugar recebe lugar). Também acusa referência ambígua. Havendo mal-entendido, `reparar` devolve o turno de
 * reparo:
 * - pergunta vaga ou referência ambígua: quem ouviu pede esclarecimento;
 * - resposta que não serve ou par quebrado: quem perguntou repara ("Não foi isso que eu perguntei").
 * O reparo é um ato `perguntar` com intenção de esclarecer, que abre uma pergunta no estado da conversa.
 */
import { PARES, tipoDePergunta, respostaCompativel } from './dialogo.js';
import { aplicarAto } from './atos-fala.js';

/** avaliarPar(primeira, segunda) → { ok: true } | { ok: false, problema, quemRepara } */
export function avaliarPar(primeira, segunda) {
  if (!primeira?.ato) return { ok: true };
  if (primeira.ato === 'perguntar' && primeira.texto && tipoDePergunta(primeira.texto) === 'vaga') return { ok: false, problema: 'pergunta vaga', quemRepara: primeira.ouvinte };
  if (primeira.referenteAmbiguo) return { ok: false, problema: 'referência ambígua', quemRepara: primeira.ouvinte };
  if (!segunda?.ato) return { ok: false, problema: 'sem segunda parte', quemRepara: primeira.falante };
  const esperadas = PARES[primeira.ato];
  if (esperadas && !esperadas.includes(segunda.ato)) return { ok: false, problema: `par quebrado: ${primeira.ato} pede ${esperadas.join(', ')}, veio ${segunda.ato}`, quemRepara: primeira.falante };
  if (primeira.ato === 'perguntar' && segunda.ato === 'responder' && segunda.resposta && primeira.texto && !respostaCompativel(primeira.texto, segunda.resposta)) return { ok: false, problema: `a resposta não serve à pergunta (pediu ${tipoDePergunta(primeira.texto)}, veio ${segunda.resposta.tipo ?? 'outra coisa'})`, quemRepara: primeira.falante };
  return { ok: true };
}

const FORMAS = {
  'pergunta vaga': ['Como assim?', 'Sobre o quê, exatamente?'],
  'referência ambígua': ['Quem, exatamente?', 'De quem você está falando?'],
  resposta: ['Não foi isso que eu perguntei.', 'Não, eu perguntei outra coisa.'],
  par: ['Você não respondeu.', 'Isso não responde nada.'],
  'sem segunda parte': ['Você ouviu o que eu disse?'],
};
/**
 * reparar(primeira, segunda, { estado, cap, variante }) → null (sem mal-entendido) |
 *   { turno: { ato: 'perguntar', intencao: 'pedir esclarecimento', falante, ouvinte, texto, problema }, estado }
 */
export function reparar(primeira, segunda, { estado = null, cap = null, variante = 0 } = {}) {
  const a = avaliarPar(primeira, segunda); if (a.ok) return null;
  const k = a.problema.startsWith('par quebrado') ? 'par' : a.problema.startsWith('a resposta') ? 'resposta' : a.problema;
  const lista = FORMAS[k]; const falante = a.quemRepara; const ouvinte = falante === primeira.falante ? primeira.ouvinte : primeira.falante;
  const turno = { ato: 'perguntar', intencao: 'pedir esclarecimento', falante, ouvinte, texto: lista[variante % lista.length], problema: a.problema };
  const e = estado ? aplicarAto(estado, 'perguntar', { falante, ouvinte, conteudo: `esclarecer: ${a.problema}`, cap }).estado : null;
  return { turno, estado: e };
}
