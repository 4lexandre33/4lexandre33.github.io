/**
 * Motor de blocos — BL-C01, BL-C02: o estado do mundo e a causa e consequência entre blocos.
 *
 * O estado sai da mesma ficha do "Escrever a história" (personagens com nome, gênero e papel; lugares; objeto; destino;
 * tom; cenas; semente). Nada é mudado no lugar: `aplicarEfeitos` devolve um estado novo e a lista do que mudou, e o
 * estado anterior continua igual (o motor guarda os dois no rastro).
 * Condições leem o estado com os papéis do bloco já vinculados a personagens (A → id).
 */
import { generoDe } from '../lexico-grande.js';

const slug = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'p';
/** Gênero de um substantivo: o léxico do motor quando carregado; senão, a terminação. */
export function generoDoNome(nome) {
  const w = String(nome).trim().toLowerCase().split(/\s+/)[0];
  let g = null; try { g = generoDe(w); } catch { g = null; }
  if (g === 'm' || g === 'f') return g;
  return /(a|ção|são|dade|gem|ice|ez|ura|eza)$/.test(w) && !/^(dia|mapa|planeta|sistema|problema|clima|tema|poema)$/.test(w) ? 'f' : 'm';
}
const REL_INICIAL = { aliado: 2, mentor: 2, antagonista: -2, protagonista: 1 };
const ord = (a) => [...a].sort();
const chaveRel = (a, b) => `${a}>${b}`;

/** Estado inicial a partir da ficha. */
export function criarEstadoBlocos(ficha = {}) {
  const ps = (ficha.personagens || []).filter((p) => p && String(p.nome || '').trim());
  if (!ps.length) throw new Error('a ficha precisa de pelo menos um personagem');
  const pessoas = {}; const ordem = [];
  ps.forEach((p, i) => {
    let id = slug(p.nome); while (pessoas[id]) id += '-' + i;
    const papel = ['protagonista', 'antagonista', 'aliado', 'mentor'].includes(p.papel) ? p.papel : (i === 0 ? 'protagonista' : 'aliado');
    pessoas[id] = { id, nome: String(p.nome).trim(), genero: p.genero === 'f' ? 'f' : 'm', papel, vivo: true, ferido: false, emocao: null };
    ordem.push(id);
  });
  const prot = ordem.find((id) => pessoas[id].papel === 'protagonista') || ordem[0];
  pessoas[prot] = { ...pessoas[prot], papel: 'protagonista' };
  const rel = {};
  for (const a of ordem) for (const b of ordem) if (a !== b) {
    const pa = pessoas[a].papel, pb = pessoas[b].papel;
    rel[chaveRel(a, b)] = pa === 'antagonista' || pb === 'antagonista' ? (pa === pb ? 1 : -2) : (a === prot ? REL_INICIAL[pb] ?? 0 : b === prot ? REL_INICIAL[pa] ?? 0 : 1);
  }
  const lugares = (ficha.lugares || []).map((x) => String(x).trim()).filter(Boolean);
  const L = (lugares.length ? lugares : ['vila', 'estrada']).map((nome) => ({ nome, genero: generoDoNome(nome) }));
  const objNome = String(ficha.objeto || '').trim() || 'amuleto';
  const ant = ordem.find((id) => pessoas[id].papel === 'antagonista') || null;
  return Object.freeze({
    pessoas, ordem, protagonista: prot, antagonista: ant, rel, fatos: [], saberes: [], tensao: 1,
    lugares: L, lugar: 0, objeto: { nome: objNome, genero: generoDoNome(objNome), com: ant },
    segredo: null, destino: ['sucesso', 'fracasso', 'acordo', 'sacrificio'].includes(ficha.destino) ? ficha.destino : 'sucesso',
    tom: ['aventura', 'drama', 'terror', 'romance'].includes(ficha.tom) ? ficha.tom : 'aventura',
    fase: 'apresentacao', desfecho: null, decisao: null, tentativa: 0, usadas: [],
  });
}

/** Troca os papéis de um fato pelos ids vinculados: "acordo(A,B)" → "acordo(yuki,mahito)". */
export function fatoVinculado(f, vinc) {
  const m = /^([a-z][a-zA-Z-]*)\(([^)]*)\)$/.exec(String(f)); if (!m) throw new Error(`fato mal escrito: ${f}`);
  const args = m[2].split(',').map((x) => x.trim()).filter(Boolean).map((p) => { if (!vinc[p]) throw new Error(`fato ${f}: papel ${p} sem vínculo`); return vinc[p]; });
  return `${m[1]}(${args.join(',')})`;
}
const comparar = (a, op, b) => (op === '<' ? a < b : op === '<=' ? a <= b : op === '>' ? a > b : op === '>=' ? a >= b : a === b);
export const relDe = (E, a, b) => E.rel[chaveRel(a, b)] ?? 0;

/** Avalia uma condição do bloco no estado, com os papéis vinculados. */
export function avaliarCondicao(c, E, vinc) {
  const [k] = Object.keys(c); const v = c[k]; const P = (p) => E.pessoas[vinc[p]];
  switch (k) {
    case 'vivo': return !!P(v)?.vivo;
    case 'morto': return !!P(v) && !P(v).vivo;
    case 'ferido': return !!P(v)?.ferido;
    case 'naoFerido': return !!P(v) && !P(v).ferido;
    case 'rel': return !!vinc[v[0]] && !!vinc[v[1]] && comparar(relDe(E, vinc[v[0]], vinc[v[1]]), v[2], v[3]);
    case 'fato': return E.fatos.includes(fatoVinculado(v, vinc));
    case 'semFato': return !E.fatos.includes(fatoVinculado(v, vinc));
    case 'sabe': return E.saberes.includes(`${vinc[v[0]]}|${fatoVinculado(v[1], vinc)}`);
    case 'naoSabe': return !E.saberes.includes(`${vinc[v[0]]}|${fatoVinculado(v[1], vinc)}`);
    case 'fase': return v.includes(E.fase);
    case 'tensao': return comparar(E.tensao, v[0], v[1]);
    case 'desfecho': return v.includes(E.desfecho);
    case 'destino': return v.includes(E.destino);
    case 'tom': return v.includes(E.tom);
    case 'decisao': return v.includes(E.decisao);
    case 'papelFicha': return v[1].includes(P(v[0])?.papel);
    case 'tem': return E.objeto.com === vinc[v[0]];
    case 'naoTem': return E.objeto.com !== vinc[v[0]];
    case 'primeira': return E.tentativa <= 1;
    case 'variosLugares': return E.lugares.length > 1;
    case 'depoisDe': return E.usadas.includes(v);
    default: throw new Error(`condição desconhecida: ${k}`);
  }
}
export const condicoesValem = (conds, E, vinc) => (conds || []).every((c) => avaliarCondicao(c, E, vinc));

const limRel = (n) => Math.max(-3, Math.min(3, n));
/** Aplica os efeitos do bloco. Devolve { estado, mudancas } sem tocar no estado recebido. */
export function aplicarEfeitos(E, efeitos, vinc, { lugarDe = null } = {}) {
  const N = { ...E, pessoas: { ...E.pessoas }, rel: { ...E.rel }, fatos: [...E.fatos], saberes: [...E.saberes], objeto: { ...E.objeto } };
  const mud = []; const nome = (p) => N.pessoas[vinc[p]]?.nome || p;
  const pessoa = (p, campos) => { const id = vinc[p]; N.pessoas[id] = { ...N.pessoas[id], ...campos }; };
  for (const e of efeitos || []) {
    const [k] = Object.keys(e); const v = e[k];
    if (k === 'rel') { const c = chaveRel(vinc[v[0]], vinc[v[1]]); const antes = N.rel[c] ?? 0; N.rel[c] = limRel(antes + v[2]); mud.push(`confiança de ${nome(v[0])} em ${nome(v[1])}: ${antes} → ${N.rel[c]}`); }
    else if (k === 'fato') { const f = fatoVinculado(v, vinc); if (!N.fatos.includes(f)) { N.fatos = ord([...N.fatos, f]); mud.push(`passa a valer: ${f}`); } }
    else if (k === 'tirarFato') { const f = fatoVinculado(v, vinc); if (N.fatos.includes(f)) { N.fatos = N.fatos.filter((x) => x !== f); mud.push(`deixa de valer: ${f}`); } }
    else if (k === 'saber') { const s = `${vinc[v[0]]}|${fatoVinculado(v[1], vinc)}`; if (!N.saberes.includes(s)) { N.saberes = ord([...N.saberes, s]); mud.push(`${nome(v[0])} fica sabendo: ${fatoVinculado(v[1], vinc)}`); } }
    else if (k === 'ferir') { pessoa(v, { ferido: true }); mud.push(`${nome(v)} se fere`); }
    else if (k === 'curar') { pessoa(v, { ferido: false }); mud.push(`${nome(v)} se recupera`); }
    else if (k === 'matar') { pessoa(v, { vivo: false }); if (N.objeto.com === vinc[v]) N.objeto.com = null; mud.push(`${nome(v)} morre`); }
    else if (k === 'emocao') { pessoa(v[0], { emocao: v[1] }); mud.push(`${nome(v[0])} sente ${v[1]}`); }
    else if (k === 'tensao') { N.tensao = Math.max(0, N.tensao + v); mud.push(`tensão ${v > 0 ? '+' : ''}${v} → ${N.tensao}`); }
    else if (k === 'mover') { const i = v[1] === 'L2' && lugarDe ? lugarDe(N) : N.lugar; N.lugar = i; mud.push(`${nome(v[0])} vai ${N.lugares[i] ? 'para ' + N.lugares[i].nome : ''}`.trim()); }
    else if (k === 'dar') { N.objeto.com = vinc[v[1]]; mud.push(`${N.objeto.nome} fica com ${nome(v[1])}`); }
    else if (k === 'perder') { if (N.objeto.com === vinc[v[1]]) { N.objeto.com = null; mud.push(`${nome(v[1])} perde ${N.objeto.nome}`); } }
    else if (k === 'segredo') { N.segredo = { molde: v, vinc: { ...vinc } }; mud.push('um segredo entra na história'); }
    else throw new Error(`efeito desconhecido: ${k}`);
  }
  return { estado: Object.freeze(N), mudancas: mud };
}
