/**
 * Motor narrativo — v5.77 · MN-K01: preferências por gênero e estilo calibradas.
 * Opção `preferencias`: 'calibradas' (a tabela gerada por tools/mn/calibrar-preferencias.mjs) ou um objeto
 * { porGenero: { <gênero do diretor>: { dramaturgia } }, porNarrador: { limitado|onisciente: { conectivoDaRelacao } } }.
 * O estilo entra pelo narrador que ele declara (intimista → limitado, crônica → onisciente). Sem a opção, nada muda; o
 * que a obra pede explicitamente (dramaturgia, experimento.conectivoDaRelacao) vale por cima da preferência.
 * Nota da calibração: as metas de dimensão por gênero e a distância narrativa não mudam o texto do gerador atual (medido),
 * então não são preferências calibráveis aqui.
 */
import { PREFERENCIAS_CALIBRADAS } from './dados/preferencias-calibradas.js';
import { metasDoGenero } from './dimensoes.js';

const erro = (m) => Object.assign(new Error('preferencias: ' + m), { codigo: 'PREFERENCIAS_INVALIDAS' });
export function resolverPreferencias(op) {
  if (op == null || op === false) return null;
  if (op === 'calibradas') return PREFERENCIAS_CALIBRADAS;
  if (typeof op !== 'object' || Array.isArray(op)) throw erro("use 'calibradas' ou { porGenero, porNarrador }");
  for (const k of Object.keys(op)) if (!['porGenero', 'porNarrador', 'versao'].includes(k)) throw erro(`chave desconhecida "${k}"`);
  for (const [n, v] of Object.entries(op.porNarrador || {})) { if (!['limitado', 'onisciente'].includes(n)) throw erro(`narrador desconhecido "${n}"`); if (v.conectivoDaRelacao != null && typeof v.conectivoDaRelacao !== 'boolean') throw erro('conectivoDaRelacao é true ou false'); }
  return op;
}
/** as opções efetivas: a preferência do gênero e do narrador, só onde a obra não pediu nada */
export function aplicarPreferencias(opcoes, pref, { generoUniverso = null, narradorUniverso = null } = {}) {
  if (!pref) return opcoes; const out = { ...opcoes };
  const g = metasDoGenero(opcoes.generoNarrativo || opcoes.genero || generoUniverso || 'realista').genero; const pg = pref.porGenero?.[g];
  if (pg && pg.dramaturgia !== undefined && opcoes.dramaturgia === undefined) out.dramaturgia = pg.dramaturgia;
  const n = opcoes.narrador === 'onisciente' || (!opcoes.narrador && narradorUniverso === 'onisciente') ? 'onisciente' : 'limitado'; const pn = pref.porNarrador?.[n];
  if (pn && pn.conectivoDaRelacao !== undefined && opcoes.experimento?.conectivoDaRelacao === undefined) out.experimento = { ...(opcoes.experimento || {}), conectivoDaRelacao: pn.conectivoDaRelacao };
  return out;
}
