/**
 * T29 · Configurações, guardadas com GM_setValue (ou localStorage fora do Tampermonkey).
 */
import { FUNCOES } from '../../engine/src/index.js';

export const PADRAO = {
  personagens: [],          // "Gojo|Satoru" = apelidos do mesmo personagem
  limiar: 0.35,
  funcoes: [...FUNCOES],
  seletor: '',              // seletor CSS próprio, quando o adaptador não acha o texto
  autoAnalisar: false,      // analisar ao abrir capítulos
  ia: { ligada: false, chave: '', modelo: 'claude-haiku-5-5', limiar: 0.2 },
};

const temGM = typeof GM_getValue === 'function';

export function lerConfig() {
  let bruto;
  try {
    bruto = temGM ? GM_getValue('config', null) : JSON.parse(globalThis.localStorage?.getItem('mn-config') || 'null');
  } catch {
    bruto = null;
  }
  const c = { ...PADRAO, ...(bruto || {}) };
  c.ia = { ...PADRAO.ia, ...(bruto?.ia || {}) };
  return c;
}

export function salvarConfig(c) {
  try {
    if (temGM) GM_setValue('config', c);
    else globalThis.localStorage?.setItem('mn-config', JSON.stringify(c));
  } catch {
    /* sem armazenamento: vale só nesta página */
  }
}

/** Correções feitas à mão, por página (para não perder ao recarregar). */
export function lerCorrecoes(chave) {
  try {
    const todas = temGM ? GM_getValue('correcoes', {}) : JSON.parse(globalThis.localStorage?.getItem('mn-correcoes') || '{}');
    return todas[chave] || {};
  } catch {
    return {};
  }
}

export function salvarCorrecoes(chave, correcoes) {
  try {
    const todas = temGM ? GM_getValue('correcoes', {}) : JSON.parse(globalThis.localStorage?.getItem('mn-correcoes') || '{}');
    todas[chave] = correcoes;
    if (temGM) GM_setValue('correcoes', todas);
    else globalThis.localStorage?.setItem('mn-correcoes', JSON.stringify(todas));
  } catch {
    /* ignora */
  }
}
