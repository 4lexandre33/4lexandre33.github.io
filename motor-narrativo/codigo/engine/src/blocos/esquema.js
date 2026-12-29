/**
 * Motor de blocos — BL-A01, BL-A02: o contrato do bloco.
 *
 * Um bloco é um trecho de texto com uma função na história (abrir, tentar, falhar, reagir, decidir, revelar...),
 * escrito como molde: as variáveis ({A}, {A.ele}, {L.no}, {X.o}, {objetivo}...) mudam com a situação. Cada bloco diz:
 *  - a faixa de palavras que o texto preenchido precisa respeitar (padrão de 70 a 150);
 *  - os papéis que usa (A, B, C: personagens; L, L2: lugares; X: o objeto) e as restrições de cada papel;
 *  - as condições para entrar (o estado do mundo precisa estar assim) e os efeitos que aplica (a consequência);
 *  - as ramificações (funções que podem entrar logo depois, se uma condição valer) e as conexões (o que pode vir depois);
 *  - as vinculações (o papel que continua o mesmo do bloco anterior).
 * Módulo sem estado: só dados e funções puras.
 */
export const FAIXA_PADRAO = Object.freeze({ min: 70, max: 150 });
export const FUNCOES_NARRADOR = Object.freeze(['representar', 'expor', 'enunciar', 'descrever', 'interiorizar', 'estruturar', 'focalizar', 'avaliar']);
export const FAMILIAS = Object.freeze(['moldura', 'cena', 'desfecho', 'sequela', 'virada']);
const DESF = ['sim', 'simMas', 'nao', 'naoEPior'];
const F = (nome, familia, cenaSequela, parte, narrador, segue) => Object.freeze({ nome, familia, cenaSequela, parte, narrador, segue: Object.freeze(segue) });
export const FUNCOES_BLOCO = Object.freeze({
  abertura: F('abertura', 'moldura', null, null, 'descrever', ['apresentacao']),
  apresentacao: F('apresentação de personagem', 'moldura', null, null, 'expor', ['apresentacao', 'objetivo']),
  objetivo: F('objetivo', 'cena', 'cena', 'objetivo', 'interiorizar', ['tentativa']),
  tentativa: F('tentativa', 'cena', 'cena', 'conflito', 'representar', ['obstaculo', 'confronto']),
  obstaculo: F('obstáculo', 'cena', 'cena', 'conflito', 'representar', DESF),
  confronto: F('confronto', 'cena', 'cena', 'conflito', 'enunciar', DESF),
  sim: F('desfecho: sim', 'desfecho', 'cena', 'desfecho', 'representar', ['reacao', 'revelacao', 'resolucao']),
  simMas: F('desfecho: sim, mas', 'desfecho', 'cena', 'desfecho', 'representar', ['reacao', 'revelacao', 'traicao']),
  nao: F('desfecho: não', 'desfecho', 'cena', 'desfecho', 'representar', ['reacao', 'revelacao', 'traicao']),
  naoEPior: F('desfecho: não, e pior', 'desfecho', 'cena', 'desfecho', 'representar', ['reacao', 'perda', 'traicao', 'resolucao']),
  reacao: F('reação', 'sequela', 'sequela', 'reacao', 'interiorizar', ['dilema']),
  dilema: F('dilema', 'sequela', 'sequela', 'dilema', 'interiorizar', ['decisao']),
  decisao: F('decisão', 'sequela', 'sequela', 'decisao', 'interiorizar', ['transicao', 'acordo', 'reconciliacao', 'crise', 'tentativa']),
  transicao: F('transição', 'moldura', null, null, 'estruturar', ['tentativa', 'crise', 'climax']),
  revelacao: F('revelação', 'virada', null, null, 'expor', ['reacao']),
  acordo: F('acordo', 'virada', null, null, 'enunciar', ['transicao', 'tentativa', 'crise']),
  traicao: F('traição', 'virada', null, null, 'representar', ['reacao']),
  perda: F('perda', 'virada', null, null, 'representar', ['reacao', 'resolucao']),
  reconciliacao: F('reconciliação', 'virada', null, null, 'enunciar', ['transicao', 'tentativa', 'crise']),
  crise: F('crise', 'virada', null, null, 'interiorizar', ['tentativa', 'climax']),
  climax: F('clímax', 'virada', 'cena', 'conflito', 'representar', ['sim', 'naoEPior']),
  resolucao: F('resolução', 'virada', null, null, 'avaliar', ['fecho']),
  fecho: F('fecho', 'moldura', null, null, 'avaliar', []),
});
/** Desfecho da escalada do motor anterior (dramaturgia.planejarEscalada) → função do bloco. */
export const FUNCAO_DO_DESFECHO = Object.freeze({ sim: 'sim', simMas: 'simMas', nao: 'nao', naoEPior: 'naoEPior' });
export const PAPEIS_PESSOA = Object.freeze(['A', 'B', 'C']);
export const PAPEIS_GLOBAIS = Object.freeze({ L: 'lugar', L2: 'lugar', X: 'objeto' });
export const VALORES = Object.freeze(['objetivo', 'aposta', 'motivo', 'emocao', 'decisao', 'segredo', 'perigo']);
export const PAPEIS_FICHA = Object.freeze(['protagonista', 'antagonista', 'aliado', 'mentor']);
export const DESTINOS = Object.freeze(['sucesso', 'fracasso', 'acordo', 'sacrificio']);
export const TONS = Object.freeze(['aventura', 'drama', 'terror', 'romance']);
export const FASES = Object.freeze(['apresentacao', 'complicacao', 'ponto-medio', 'agravamento', 'crise', 'climax']);
export const DECISOES = Object.freeze(['insistir', 'ajuda', 'negociar', 'recuar', 'arriscar']);
export const EMOCOES = Object.freeze(['medo', 'raiva', 'alivio', 'culpa', 'esperanca', 'tristeza', 'determinacao', 'vergonha', 'desconfianca']);
/** Condições: o que precisa valer no estado para o bloco entrar. Cada uma com a forma dos argumentos. */
export const CONDICOES = Object.freeze({
  vivo: 'papel', morto: 'papel', ferido: 'papel', naoFerido: 'papel',
  rel: '[papel, papel, "<"|"<="|">"|">="|"==", número]', fato: 'fato com papéis, ex. "acordo(A,B)"', semFato: 'fato com papéis',
  sabe: '[papel, fato]', naoSabe: '[papel, fato]', fase: 'lista de fases', tensao: '[comparador, número]',
  desfecho: 'lista de desfechos planejados', destino: 'lista de destinos', papelFicha: '[papel, lista de papéis da ficha]',
  tem: '[papel, "X"]', naoTem: '[papel, "X"]', tom: 'lista de tons', decisao: 'lista de decisões', primeira: 'true: só na primeira tentativa', variosLugares: 'true: a ficha tem mais de um lugar', depoisDe: 'função que já entrou no texto',
});
/** Efeitos: a consequência que o bloco aplica ao estado. */
export const EFEITOS = Object.freeze({
  rel: '[papel, papel, delta]', fato: 'fato com papéis', tirarFato: 'fato com papéis', saber: '[papel, fato]',
  ferir: 'papel', curar: 'papel', emocao: '[papel, emoção]', tensao: 'delta', mover: '[papel, "L"|"L2"]',
  dar: '["X", papel]', perder: '["X", papel]', matar: 'papel', segredo: 'texto do segredo (com papéis)',
});
const COMP = ['<', '<=', '>', '>=', '=='];
const RX_VAR = /\{([^{}]+)\}/g;
export const variaveisDoTexto = (t) => [...String(t).matchAll(RX_VAR)].map((m) => m[1]);
const papeisDaVariavel = (v) => { const m = /^\^?([A-Z][0-9A-Z]?(?:&[A-Z][0-9A-Z]?)*)(?:[.:]|$)/.exec(v); return m ? m[1].split('&') : null; };
const papeisDoFato = (f) => { const m = /^[a-z][a-zA-Z-]*\(([^)]*)\)$/.exec(String(f)); return m ? m[1].split(',').map((x) => x.trim()).filter(Boolean) : null; };

/** Papéis que o bloco pode usar: os declarados em `papeis` e os globais (L, L2, X). */
export const papeisDoBloco = (b) => new Set([...Object.keys(b.papeis || {}), ...Object.keys(PAPEIS_GLOBAIS)]);

function checarCondicao(c, ps, err, onde) {
  const ks = Object.keys(c || {}); if (ks.length !== 1) return err.push(`${onde}: condição precisa ter um só tipo (${ks.join(', ') || 'vazia'})`);
  const [k] = ks; const v = c[k]; if (!(k in CONDICOES)) return err.push(`${onde}: condição de tipo desconhecido "${k}"`);
  const papel = (p) => { if (!ps.has(p)) err.push(`${onde}: condição ${k} usa o papel ${p}, que o bloco não declara`); };
  if (['vivo', 'morto', 'ferido', 'naoFerido'].includes(k)) papel(v);
  else if (k === 'rel') { if (!Array.isArray(v) || v.length !== 4 || !COMP.includes(v[2]) || typeof v[3] !== 'number') err.push(`${onde}: rel precisa de [papel, papel, comparador, número]`); else { papel(v[0]); papel(v[1]); } }
  else if (k === 'fato' || k === 'semFato') { const p = papeisDoFato(v); if (!p) err.push(`${onde}: fato mal escrito "${v}"`); else p.forEach(papel); }
  else if (k === 'sabe' || k === 'naoSabe') { const p = Array.isArray(v) ? papeisDoFato(v[1]) : null; if (!p) err.push(`${onde}: ${k} precisa de [papel, fato]`); else { papel(v[0]); p.forEach(papel); } }
  else if (k === 'fase') { if (!Array.isArray(v) || !v.every((x) => FASES.includes(x))) err.push(`${onde}: fase desconhecida em ${JSON.stringify(v)}`); }
  else if (k === 'tensao') { if (!Array.isArray(v) || !COMP.includes(v[0]) || typeof v[1] !== 'number') err.push(`${onde}: tensao precisa de [comparador, número]`); }
  else if (k === 'desfecho') { if (!Array.isArray(v) || !v.every((x) => x in FUNCAO_DO_DESFECHO)) err.push(`${onde}: desfecho desconhecido em ${JSON.stringify(v)}`); }
  else if (k === 'destino') { if (!Array.isArray(v) || !v.every((x) => DESTINOS.includes(x))) err.push(`${onde}: destino desconhecido em ${JSON.stringify(v)}`); }
  else if (k === 'tom') { if (!Array.isArray(v) || !v.every((x) => TONS.includes(x))) err.push(`${onde}: tom desconhecido em ${JSON.stringify(v)}`); }
  else if (k === 'decisao') { if (!Array.isArray(v) || !v.every((x) => DECISOES.includes(x))) err.push(`${onde}: decisão desconhecida em ${JSON.stringify(v)}`); }
  else if (k === 'papelFicha') { if (!Array.isArray(v) || !Array.isArray(v[1]) || !v[1].every((x) => PAPEIS_FICHA.includes(x))) err.push(`${onde}: papelFicha precisa de [papel, lista]`); else papel(v[0]); }
  else if (k === 'tem' || k === 'naoTem') { if (!Array.isArray(v) || v[1] !== 'X') err.push(`${onde}: ${k} precisa de [papel, "X"]`); else papel(v[0]); }
  else if (k === 'primeira' || k === 'variosLugares') { if (v !== true) err.push(`${onde}: ${k} só aceita true`); }
  else if (k === 'depoisDe') { if (!(v in FUNCOES_BLOCO)) err.push(`${onde}: depoisDe aponta para função que não existe "${v}"`); }
}
function checarEfeito(e, ps, err, onde) {
  const ks = Object.keys(e || {}); if (ks.length !== 1) return err.push(`${onde}: efeito precisa ter um só tipo (${ks.join(', ') || 'vazio'})`);
  const [k] = ks; const v = e[k]; if (!(k in EFEITOS)) return err.push(`${onde}: efeito de tipo desconhecido "${k}"`);
  const papel = (p) => { if (!ps.has(p)) err.push(`${onde}: efeito ${k} usa o papel ${p}, que o bloco não declara`); };
  if (['ferir', 'curar', 'matar'].includes(k)) papel(v);
  else if (k === 'rel') { if (!Array.isArray(v) || v.length !== 3 || typeof v[2] !== 'number') err.push(`${onde}: rel precisa de [papel, papel, delta]`); else { papel(v[0]); papel(v[1]); } }
  else if (k === 'fato' || k === 'tirarFato') { const p = papeisDoFato(v); if (!p) err.push(`${onde}: fato mal escrito "${v}"`); else p.forEach(papel); }
  else if (k === 'saber') { const p = Array.isArray(v) ? papeisDoFato(v[1]) : null; if (!p) err.push(`${onde}: saber precisa de [papel, fato]`); else { papel(v[0]); p.forEach(papel); } }
  else if (k === 'emocao') { if (!Array.isArray(v) || !EMOCOES.includes(v[1])) err.push(`${onde}: emoção desconhecida em ${JSON.stringify(v)}`); else papel(v[0]); }
  else if (k === 'tensao') { if (typeof v !== 'number') err.push(`${onde}: tensao precisa de um número`); }
  else if (k === 'mover') { if (!Array.isArray(v) || !['L', 'L2'].includes(v[1])) err.push(`${onde}: mover precisa de [papel, "L" ou "L2"]`); else papel(v[0]); }
  else if (k === 'dar' || k === 'perder') { if (!Array.isArray(v) || v[0] !== 'X') err.push(`${onde}: ${k} precisa de ["X", papel]`); else papel(v[1]); }
  else if (k === 'segredo') { if (typeof v !== 'string' || v.length < 8) err.push(`${onde}: segredo precisa de um texto`); }
}
const RESTRICOES = ['papelFicha', 'naoE', 'foco', 'morto'];

/** Confere um bloco contra o contrato. Devolve { ok, erros }. */
export function validarBloco(b) {
  const err = []; const id = b?.id || '(sem id)';
  if (!b || typeof b !== 'object') return { ok: false, erros: ['bloco vazio'] };
  if (!/^[a-z0-9][a-z0-9-]*$/.test(b.id || '')) err.push(`${id}: id precisa ser minúsculo, com hífen`);
  if (!b.funcao) err.push(`${id}: bloco sem função`); else if (!(b.funcao in FUNCOES_BLOCO)) err.push(`${id}: função desconhecida "${b.funcao}"`);
  const fx = b.palavras || FAIXA_PADRAO;
  if (!Number.isInteger(fx.min) || !Number.isInteger(fx.max) || fx.min < 20 || fx.max > 400 || fx.min >= fx.max) err.push(`${id}: faixa de palavras inválida (${fx.min}–${fx.max})`);
  for (const [p, r] of Object.entries(b.papeis || {})) {
    if (!PAPEIS_PESSOA.includes(p)) err.push(`${id}: papel ${p} não é de personagem (A, B ou C)`);
    for (const k of Object.keys(r || {})) if (!RESTRICOES.includes(k)) err.push(`${id}: restrição desconhecida "${k}" no papel ${p}`);
    if (r?.papelFicha && !r.papelFicha.every((x) => PAPEIS_FICHA.includes(x))) err.push(`${id}: papel da ficha desconhecido no papel ${p}`);
    if (r?.naoE && !(r.naoE in (b.papeis || {}))) err.push(`${id}: o papel ${p} diz naoE ${r.naoE}, que o bloco não declara`);
  }
  const ps = papeisDoBloco(b);
  if (typeof b.texto !== 'string' || !b.texto.trim()) err.push(`${id}: bloco sem texto`);
  else for (const v of variaveisDoTexto(b.texto)) {
    const pp = papeisDaVariavel(v);
    if (pp) { for (const p of pp) if (!ps.has(p)) err.push(`${id}: variável {${v}} usa o papel ${p}, que o bloco não declara`); if (pp.length > 1 && !/:[^|]*\|/.test(v)) err.push(`${id}: variável {${v}} de vários papéis precisa da forma {A&B:masculino|feminino}`); }
    else if (!VALORES.includes(v.replace(/^\^/, ''))) err.push(`${id}: variável desconhecida {${v}}`);
  }
  (b.condicoes || []).forEach((c, i) => checarCondicao(c, ps, err, `${id} condição ${i + 1}`));
  (b.efeitos || []).forEach((e, i) => checarEfeito(e, ps, err, `${id} efeito ${i + 1}`));
  for (const r of b.ramificacoes || []) {
    if (!(r.funcao in FUNCOES_BLOCO)) err.push(`${id}: ramificação para função que não existe "${r.funcao}"`);
    (r.quando || []).forEach((c, i) => checarCondicao(c, ps, err, `${id} ramificação ${r.funcao} ${i + 1}`));
    if (r.peso != null && !(r.peso > 0 && r.peso <= 1)) err.push(`${id}: peso da ramificação precisa estar entre 0 e 1`);
  }
  for (const c of b.conexoes || []) if (!(c in FUNCOES_BLOCO)) err.push(`${id}: conexão para função que não existe "${c}"`);
  for (const [p, de] of Object.entries(b.vinculos || {})) {
    if (!(p in (b.papeis || {}))) err.push(`${id}: vínculo do papel ${p}, que o bloco não declara`);
    if (!/^anterior\.[ABC]$/.test(de)) err.push(`${id}: vínculo precisa ser "anterior.A", "anterior.B" ou "anterior.C" (veio "${de}")`);
  }
  return { ok: err.length === 0, erros: err };
}

/** Conexões efetivas de um bloco: as dele, ou as padrão da função. */
export const conexoesDe = (b) => (b.conexoes?.length ? b.conexoes : FUNCOES_BLOCO[b.funcao]?.segue || []);

/** Confere a biblioteca inteira: cada bloco, ids únicos e o grafo de funções (BL-B06). */
export function validarBiblioteca(blocos) {
  const err = []; const ids = new Set();
  for (const b of blocos) { const v = validarBloco(b); err.push(...v.erros); if (ids.has(b.id)) err.push(`id repetido: ${b.id}`); ids.add(b.id); }
  const porFuncao = Object.fromEntries(Object.keys(FUNCOES_BLOCO).map((f) => [f, blocos.filter((b) => b.funcao === f)]));
  const semBloco = Object.keys(porFuncao).filter((f) => !porFuncao[f].length);
  for (const f of semBloco) err.push(`função sem bloco: ${f}`);
  const prox = (f) => new Set([...porFuncao[f].flatMap((b) => [...conexoesDe(b), ...(b.ramificacoes || []).map((r) => r.funcao)])]);
  const alc = new Set(['abertura']); const fila = ['abertura'];
  while (fila.length) { const f = fila.shift(); for (const g of prox(f)) if (!alc.has(g)) { alc.add(g); fila.push(g); } }
  const inalcancaveis = Object.keys(FUNCOES_BLOCO).filter((f) => !alc.has(f));
  for (const f of inalcancaveis) err.push(`função que não se alcança a partir da abertura: ${f}`);
  const chegaAoFecho = new Set(['fecho']); let mudou = true;
  while (mudou) { mudou = false; for (const f of Object.keys(FUNCOES_BLOCO)) if (!chegaAoFecho.has(f) && [...prox(f)].some((g) => chegaAoFecho.has(g))) { chegaAoFecho.add(f); mudou = true; } }
  const becos = Object.keys(FUNCOES_BLOCO).filter((f) => !chegaAoFecho.has(f));
  for (const f of becos) err.push(`função que não chega ao fecho: ${f}`);
  return { ok: err.length === 0, erros: err, porFuncao: Object.fromEntries(Object.entries(porFuncao).map(([f, l]) => [f, l.length])), inalcancaveis, becos };
}
