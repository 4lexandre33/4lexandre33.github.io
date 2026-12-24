/**
 * Motor narrativo — MN-P01: validadores dos modelos de JSON de entrada que ainda não tinham um (sobreposição do autor e
 * edição de cena). Esquemas, exemplos e a instrução copiável estão em docs/modelos-json/. Universo e premissa usam os
 * validadores que já existiam (validarPacoteProfundo e importarPremissa). Cada erro traz caminho JSON e código.
 */
import { criarCamadasDeCanone, impressaoDoCanone } from './camadas-canone.js';

/** alteracoes.json contra o pacote: forma, pacote certo, e cada alteração aplicada nas camadas (que recusam alvo inexistente e obrigatório sem autorização) */
export function validarAlteracoes(pacote, doc) {
  const erros = []; const e = (caminho, codigo, mensagem) => erros.push({ caminho, codigo, mensagem });
  if (doc?.formato !== 1) e('$.formato', 'ESQUEMA', 'esperado 1'); if (!doc?.ramo) e('$.ramo', 'ESQUEMA', 'obrigatório');
  if (doc?.pacote?.id !== pacote?.manifesto?.id || doc?.pacote?.versao !== pacote?.manifesto?.versao) e('$.pacote', 'PACOTE', `alterações feitas para ${doc?.pacote?.id}@${doc?.pacote?.versao}, pacote é ${pacote?.manifesto?.id}@${pacote?.manifesto?.versao}`);
  if (doc?.pacote?.impressaoDoCanone && doc.pacote.impressaoDoCanone !== impressaoDoCanone(pacote)) e('$.pacote.impressaoDoCanone', 'PACOTE', 'o cânone do pacote mudou desde que as alterações foram escritas');
  if (!Array.isArray(doc?.alteracoes)) e('$.alteracoes', 'ESQUEMA', 'lista obrigatória');
  const C = criarCamadasDeCanone(pacote);
  for (const [i, a] of (doc?.alteracoes || []).entries()) { const cam = `$.alteracoes[${i}]`; let forma = false;
    if (!['remover', 'substituir', 'acrescentar'].includes(a?.op)) { e(cam + '.op', 'ESQUEMA', `operação desconhecida: ${a?.op}`); forma = true; }
    if (!/^(marco|afirmacao):/.test(String(a?.alvo))) { e(cam + '.alvo', 'ESQUEMA', `alvo desconhecido: ${a?.alvo}`); forma = true; }
    if (!a?.motivo) { e(cam + '.motivo', 'ESQUEMA', 'motivo obrigatório'); forma = true; }
    if (forma || erros.some((x) => x.codigo === 'PACOTE')) continue;
    try { C.alterar(doc.ramo, a); } catch (x) { e(cam, x.codigo || 'RECUSADA', x.message); } }
  return { erros, efetivo: erros.length ? null : C.efetivo(doc.ramo), impressaoDoCanone: C.impressao };
}
const DECISOES = ['pendente', 'aceita', 'rejeitada', 'ramo'];
/** edicao.json: forma; a edição nunca aplica mudança factual — essas vão em mudancasFactuaisSugeridas */
export function validarEdicao(d) {
  const E = []; const e = (c, m) => E.push({ caminho: c, mensagem: m });
  if (d?.formato !== 1) e('$.formato', 'esperado 1'); if (!d?.versaoBase) e('$.versaoBase', 'revisão de base obrigatória'); if (!d?.cena) e('$.cena', 'obrigatório');
  if (!Array.isArray(d?.idsOrigem) || !d.idsOrigem.length) e('$.idsOrigem', 'liste os IDs de origem (pelo menos um)'); if (!d?.textoProposto) e('$.textoProposto', 'obrigatório');
  if (!Array.isArray(d?.mudancasFactuaisSugeridas)) e('$.mudancasFactuaisSugeridas', 'lista obrigatória (vazia se nada mudaria o enredo)'); else d.mudancasFactuaisSugeridas.forEach((m, i) => { if (!m?.descricao) e(`$.mudancasFactuaisSugeridas[${i}].descricao`, 'obrigatório'); });
  if (d?.decisao != null && !DECISOES.includes(d.decisao)) e('$.decisao', `desconhecida: ${d.decisao} (${DECISOES.join(', ')})`);
  for (const k of Object.keys(d || {})) if (!['formato', 'versaoBase', 'cena', 'idsOrigem', 'textoProposto', 'mudancasFactuaisSugeridas', 'validacao', 'decisao'].includes(k)) e('$.' + k, 'campo desconhecido');
  return E;
}
