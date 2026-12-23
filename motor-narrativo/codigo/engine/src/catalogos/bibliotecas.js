/**
 * Motor narrativo — v5.32 · KB-D-01: bibliotecas de situações, conflitos e dilemas com pré-condições.
 *
 * Cada entrada é um dado estruturado, não uma frase pronta:
 * - parâmetros: os papéis a preencher, com o tipo;
 * - pré-condições: predicados sobre o estado da história, como dados;
 * - efeitos: o que muda no estado se a entrada acontecer;
 * - função narrativa (das 8 funções do narrador: apresentar, complicar, revelar, decidir, aproximar, afastar, resolver, preparar).
 *
 * `aplicaveis(bib, estado)` liga os parâmetros às entidades e devolve só as instâncias cujas pré-condições valem.
 * `instanciar` faz a ligação de uma entrada com entidades dadas e diz qual pré-condição falhou. Nada guarda estado.
 *
 * Estado: { personagens: { id: { nome, papel, vivo, ferido, objetivos: [categoria], segredos: [texto], relacoes: { id: { confianca, afeto, medo } } } } }
 */
export const FUNCOES_NARRATIVAS = Object.freeze(['apresentar', 'complicar', 'revelar', 'decidir', 'aproximar', 'afastar', 'resolver', 'preparar']);
const P = (tipo = 'personagem') => ({ tipo });

export const SITUACOES = Object.freeze([
  { id: 'pedido-de-socorro', parametros: { a: P(), b: P() }, precondicoes: [['ferido', 'b'], ['vivo', 'a'], ['relacao', 'b', 'a', 'confianca', '>=', 1]], efeitos: [['objetivo', 'a', 'cuidar'], ['relacao', 'b', 'a', 'gratidao', 2]], funcao: 'aproximar' },
  { id: 'encontro-com-o-inimigo', parametros: { a: P(), b: P() }, precondicoes: [['papel', 'b', 'antagonista'], ['vivo', 'a'], ['vivo', 'b']], efeitos: [['relacao', 'a', 'b', 'medo', 1], ['tensao', '+', 0.2]], funcao: 'complicar' },
  { id: 'segredo-descoberto', parametros: { a: P(), b: P() }, precondicoes: [['segredo', 'b'], ['vivo', 'a'], ['relacao', 'a', 'b', 'confianca', '>=', 2]], efeitos: [['revela', 'b'], ['relacao', 'a', 'b', 'confianca', -3]], funcao: 'revelar' },
  { id: 'licao-do-mentor', parametros: { a: P(), m: P() }, precondicoes: [['papel', 'm', 'mentor'], ['papel', 'a', 'protagonista'], ['vivo', 'm']], efeitos: [['competencia', 'a', 1], ['relacao', 'a', 'm', 'confianca', 1]], funcao: 'preparar' },
  { id: 'despedida', parametros: { a: P(), b: P() }, precondicoes: [['relacao', 'a', 'b', 'afeto', '>=', 3], ['vivo', 'a'], ['vivo', 'b']], efeitos: [['distancia', 'a', 'b'], ['relacao', 'a', 'b', 'afeto', 1]], funcao: 'afastar' },
  { id: 'chegada-de-estranho', parametros: { e: P() }, precondicoes: [['papel', 'e', 'figurante'], ['vivo', 'e']], efeitos: [['apresenta', 'e']], funcao: 'apresentar' },
  { id: 'reconciliacao', parametros: { a: P(), b: P() }, precondicoes: [['relacao', 'a', 'b', 'confianca', '<=', -2], ['vivo', 'a'], ['vivo', 'b']], efeitos: [['relacao', 'a', 'b', 'confianca', 3]], funcao: 'resolver' },
]);

export const CONFLITOS = Object.freeze([
  { id: 'objetivos-incompativeis', parametros: { a: P(), b: P() }, precondicoes: [['objetivo', 'a', 'proteger'], ['objetivo', 'b', 'violencia'], ['vivo', 'a'], ['vivo', 'b']], efeitos: [['conflito', 'a', 'b', 'externo'], ['relacao', 'a', 'b', 'hostilidade', 2]], funcao: 'complicar' },
  { id: 'rivalidade', parametros: { a: P(), b: P() }, precondicoes: [['papel', 'a', 'protagonista'], ['papel', 'b', 'rival'], ['vivo', 'b']], efeitos: [['conflito', 'a', 'b', 'externo'], ['relacao', 'a', 'b', 'inveja', 1]], funcao: 'complicar' },
  { id: 'traicao-de-aliado', parametros: { a: P(), b: P() }, precondicoes: [['papel', 'b', 'aliado'], ['relacao', 'a', 'b', 'confianca', '>=', 3], ['segredo', 'b']], efeitos: [['conflito', 'a', 'b', 'externo'], ['relacao', 'a', 'b', 'confianca', -5]], funcao: 'revelar' },
  { id: 'medo-contra-dever', parametros: { a: P(), x: P() }, precondicoes: [['relacao', 'a', 'x', 'medo', '>=', 2], ['objetivo', 'a', 'proteger']], efeitos: [['conflito', 'a', 'a', 'interno']], funcao: 'decidir' },
  { id: 'contra-o-mundo', parametros: { a: P() }, precondicoes: [['ferido', 'a'], ['objetivo', 'a', 'viagem']], efeitos: [['conflito', 'a', null, 'mundo'], ['tensao', '+', 0.15]], funcao: 'complicar' },
]);

export const DILEMAS = Object.freeze([
  { id: 'lealdade-ou-verdade', parametros: { a: P(), b: P(), c: P() }, precondicoes: [['segredo', 'b'], ['relacao', 'a', 'b', 'afeto', '>=', 2], ['relacao', 'a', 'c', 'confianca', '>=', 2], ['diferente', 'b', 'c']], opcoes: [{ escolha: 'proteger b', efeitos: [['relacao', 'a', 'c', 'confianca', -2]] }, { escolha: 'contar a c', efeitos: [['revela', 'b'], ['relacao', 'a', 'b', 'afeto', -3]] }], funcao: 'decidir' },
  { id: 'salvar-um-ou-outro', parametros: { a: P(), b: P(), c: P() }, precondicoes: [['ferido', 'b'], ['ferido', 'c'], ['vivo', 'a'], ['diferente', 'b', 'c']], opcoes: [{ escolha: 'salvar b', efeitos: [['cura', 'b'], ['relacao', 'c', 'a', 'ressentimento', 2]] }, { escolha: 'salvar c', efeitos: [['cura', 'c'], ['relacao', 'b', 'a', 'ressentimento', 2]] }], funcao: 'decidir' },
  { id: 'vinganca-ou-perdao', parametros: { a: P(), x: P() }, precondicoes: [['relacao', 'a', 'x', 'confianca', '<=', -3], ['vivo', 'x']], opcoes: [{ escolha: 'vingar-se', efeitos: [['conflito', 'a', 'x', 'externo']] }, { escolha: 'perdoar', efeitos: [['relacao', 'a', 'x', 'confianca', 3]] }], funcao: 'decidir' },
  { id: 'dever-ou-desejo', parametros: { a: P(), m: P(), b: P() }, precondicoes: [['papel', 'm', 'mentor'], ['relacao', 'a', 'b', 'afeto', '>=', 3], ['objetivo', 'a', 'dever']], opcoes: [{ escolha: 'cumprir o dever', efeitos: [['relacao', 'a', 'b', 'afeto', -1]] }, { escolha: 'seguir o desejo', efeitos: [['relacao', 'a', 'm', 'confianca', -2]] }], funcao: 'decidir' },
]);
export const BIBLIOTECAS = Object.freeze({ situacoes: SITUACOES, conflitos: CONFLITOS, dilemas: DILEMAS });

const COMP = { '>=': (x, y) => x >= y, '<=': (x, y) => x <= y, '>': (x, y) => x > y, '<': (x, y) => x < y, '==': (x, y) => x === y };
/** Uma pré-condição vale no estado com estas ligações? → true | o texto do que falhou */
function vale(estado, c, L) {
  const pe = (k) => estado.personagens?.[L[k]]; const [t, a, b, dim, op, v] = c;
  switch (t) {
    case 'vivo': return pe(a)?.vivo !== false || `${a} não está vivo`;
    case 'ferido': return !!pe(a)?.ferido || `${a} não está ferido`;
    case 'papel': return pe(a)?.papel === b || `${a} não é ${b}`;
    case 'objetivo': return (pe(a)?.objetivos || []).includes(b) || `${a} não tem objetivo de ${b}`;
    case 'segredo': return (pe(a)?.segredos || []).length > 0 || `${a} não guarda segredo`;
    case 'diferente': return L[a] !== L[b] || `${a} e ${b} são a mesma pessoa`;
    case 'relacao': { const x = pe(a)?.relacoes?.[L[b]]?.[dim] ?? 0; return COMP[op](x, v) || `${dim} de ${a} por ${b} é ${x} (precisa ${op} ${v})`; }
    default: return `pré-condição desconhecida: ${t}`;
  }
}
/** instanciar(entrada, ligacoes, estado) → { ok, entrada, ligacoes, falhas: [texto], efeitos|opcoes, funcao } */
export function instanciar(e, ligacoes, estado) {
  const falhas = [];
  for (const k of Object.keys(e.parametros)) if (!ligacoes[k] || !estado.personagens?.[ligacoes[k]]) falhas.push(`parâmetro ${k} sem entidade`);
  const pars = Object.keys(e.parametros).filter((k) => ligacoes[k]); if (new Set(pars.map((k) => ligacoes[k])).size !== pars.length) falhas.push('a mesma entidade em dois papéis');
  if (!falhas.length) for (const c of e.precondicoes) { const r = vale(estado, c, ligacoes); if (r !== true) falhas.push(r); }
  const sub = (efs) => efs.map((ef) => ef.map((x) => (typeof x === 'string' && ligacoes[x] ? ligacoes[x] : x)));
  return { ok: !falhas.length, id: e.id, ligacoes: { ...ligacoes }, falhas, funcao: e.funcao, ...(e.opcoes ? { opcoes: e.opcoes.map((o) => ({ escolha: o.escolha, efeitos: sub(o.efeitos) })) } : { efeitos: sub(e.efeitos) }) };
}
/** aplicaveis(biblioteca, estado, { limite }) → instâncias com as pré-condições satisfeitas (todas as ligações possíveis) */
export function aplicaveis(bib, estado, { limite = 50 } = {}) {
  const ids = Object.keys(estado.personagens || {}); const out = [];
  for (const e of bib) {
    const ps = Object.keys(e.parametros); const ligar = (i, L) => {
      if (out.length >= limite) return;
      if (i === ps.length) { const r = instanciar(e, L, estado); if (r.ok) out.push(r); return; }
      for (const id of ids) if (!Object.values(L).includes(id)) ligar(i + 1, { ...L, [ps[i]]: id });
    };
    ligar(0, {});
  }
  return out;
}
/** Confere uma entrada da biblioteca: parâmetros, pré-condições e efeitos citam só parâmetros declarados; função conhecida. */
export function validarEntrada(e) {
  const erros = []; const ps = new Set(Object.keys(e.parametros || {}));
  if (!FUNCOES_NARRATIVAS.includes(e.funcao)) erros.push(`função narrativa desconhecida: ${e.funcao}`);
  if (!(e.precondicoes || []).length) erros.push('sem pré-condições');
  if (!(e.efeitos || e.opcoes || []).length) erros.push('sem efeitos');
  if (typeof e.gen === 'string' || typeof e.texto === 'string') erros.push('entrada com frase pronta');
  const refs = (lst) => lst.flatMap((c) => c.slice(1).filter((x) => typeof x === 'string' && x.length <= 2 && /^[a-z]$/.test(x)));
  for (const r of [...refs(e.precondicoes || []), ...refs(e.efeitos || []), ...refs((e.opcoes || []).flatMap((o) => o.efeitos))]) if (!ps.has(r)) erros.push(`parâmetro não declarado: ${r}`);
  return erros;
}
