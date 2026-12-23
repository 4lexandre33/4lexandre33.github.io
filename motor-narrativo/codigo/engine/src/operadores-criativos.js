/**
 * Motor narrativo — v5.30 · P12-B-01: os 15 operadores criativos da seção 105, sobre estruturas semânticas.
 *
 * Uma situação é uma estrutura, não uma frase: { agente, acao, alvo, amb, obstaculo, consequencia }. Cada operador
 * recebe uma situação-base e o contexto ({ P, U, historico, rnd }) e devolve uma situação nova ou null. A situação
 * devolvida já passou por `validarSituacao` (regras do mundo: quem está vivo, a ação cabe no lugar, a técnica que ela
 * precisa) e tem novidade maior que zero em relação ao histórico. Também registra o operador e a base de onde veio.
 * Nada aqui guarda estado: o rnd é o do chamador.
 */
import { PECAS, validarSituacao, novidade, resumir, compor, analogia } from './criatividade.js';

export const NOMES_OPERADORES = Object.freeze(['composicao', 'transformacao', 'analogia', 'inversao', 'especializacao', 'generalizacao', 'conflito', 'escalada', 'complicacao', 'recontextualizacao', 'consequencia', 'sintese', 'adaptacao', 'transferencia', 'combinacao']);

const GRAVIDADE_OBST = ['o tempo é curto', 'alguém vigia o lugar', 'há testemunhas demais', 'um aliado discorda', 'o caminho está fechado', 'quem sabe a verdade mente', 'o poder falha na hora', 'o preço é alto'];
const GRAVIDADE_CONSEQ = ['uma pista nova', 'uma promessa feita', 'uma suspeita a mais', 'uma aliança frágil', 'uma dívida com alguém', 'um segredo exposto', 'um inimigo que lembra', 'um ferimento'];
/** O que se faz a seguir diante de cada consequência (operador consequência). */
const ACAO_DA_CONSEQ = { 'uma pista nova': 'investigar', 'uma dívida com alguém': 'negociar', 'um ferimento': 'cuidar', 'uma aliança frágil': 'negociar', 'um segredo exposto': 'esconder', 'uma suspeita a mais': 'investigar', 'um inimigo que lembra': 'proteger', 'uma promessa feita': 'proteger' };
/** a ação contrária, para a inversão */
const INVERSO = { investigar: 'esconder', esconder: 'investigar', perceber: 'esconder', proteger: 'atravessar', atravessar: 'proteger', cuidar: 'proteger', negociar: 'negociar', treinar: 'treinar' };
const OPOSTO = { protagonista: ['antagonista', 'rival'], antagonista: ['protagonista', 'aliado'], aliado: ['antagonista', 'rival'], rival: ['protagonista', 'aliado'], mentor: ['antagonista'] };

function aceitar(s, base, operador, ctx) {
  const { P = {}, U = {}, historico = [] } = ctx; const h = [...historico, base];
  const prob = validarSituacao(s, { P, U, historico: h }); if (prob.length) return null;
  const nov = novidade(s, h, { P, U }); if (!(nov > 0)) return null;
  return { ...s, operador, base: resumir(base, P), novidade: nov, resumo: resumir(s, P) };
}
const limpar = (s) => { if (!s) return null; const { novidade: _n, resumo: _r, lugar: _l, origem: _o, ...x } = s; return x; };
const pick = (xs, rnd) => xs[Math.floor(rnd() * xs.length)];
const embaralhar = (xs, rnd) => { const a = [...xs]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const vivos = (P) => Object.keys(P).filter((k) => P[k].vivo !== false);
function primeiro(cands, base, op, ctx) { for (const s of cands) { const r = aceitar(s, base, op, ctx); if (r) return r; } return null; }

export const OPERADORES_CRIATIVOS = Object.freeze({
  /** composição: monta uma situação nova a partir das peças, com o agente da base */
  composicao: (b, ctx) => { const r = compor({ ...ctx, historico: [...(ctx.historico || []), b], n: 3, agentes: [b.agente] }).situacoes; return primeiro(r.map(limpar), b, 'composicao', ctx); },
  /** transformação: troca a ação, mantendo quem, onde e o obstáculo */
  transformacao: (b, ctx) => primeiro(embaralhar(Object.keys(PECAS.acoes).filter((a) => a !== b.acao), ctx.rnd).map((acao) => ({ ...b, acao })), b, 'transformacao', ctx),
  /** analogia: a mesma situação com outro personagem de papel análogo */
  analogia: (b, ctx) => { const r = analogia(b, { ...ctx, historico: ctx.historico || [] }); if (!r) return null; const { novidade: _n, resumo: _r, origem: _o, base: _b, ...s } = r; return aceitar(s, b, 'analogia', ctx); },
  /** inversão: os papéis se trocam (quem agia passa a sofrer) e a ação vira a contrária (quem investigava passa a esconder) */
  inversao: (b, ctx) => { if (!b.alvo) return null; const acao = INVERSO[b.acao] || b.acao; return primeiro([{ ...b, agente: b.alvo, alvo: b.agente, acao }, ...(PECAS.acoes[acao]?.lugar || []).map((amb) => ({ ...b, agente: b.alvo, alvo: b.agente, acao, amb }))], b, 'inversao', ctx); },
  /** especialização: o obstáculo genérico ganha um responsável concreto */
  especializacao: (b, ctx) => primeiro(embaralhar(vivos(ctx.P).filter((k) => k !== b.agente && k !== b.alvo), ctx.rnd).map((k) => ({ ...b, obstaculo: b.obstaculo === 'alguém vigia o lugar' ? `${ctx.P[k].nome} vigia o lugar` : `${b.obstaculo}, por causa de ${ctx.P[k].nome}`, responsavel: k })), b, 'especializacao', ctx),
  /** generalização: a situação deixa de depender de um alvo específico */
  generalizacao: (b, ctx) => (b.alvo ? aceitar({ ...b, alvo: null }, b, 'generalizacao', ctx) : aceitar({ ...b, obstaculo: pick(PECAS.obstaculos.filter((o) => o !== b.obstaculo), ctx.rnd) }, b, 'generalizacao', ctx)),
  /** conflito: o alvo passa a ser alguém do lado oposto ao agente */
  conflito: (b, ctx) => primeiro(embaralhar(vivos(ctx.P).filter((k) => k !== b.agente && (OPOSTO[ctx.P[b.agente]?.papel] || []).includes(ctx.P[k].papel)), ctx.rnd).map((alvo) => ({ ...b, alvo, obstaculo: 'quem sabe a verdade mente' })), b, 'conflito', ctx),
  /** escalada: obstáculo e consequência sobem um degrau de gravidade */
  escalada: (b, ctx) => { const io = GRAVIDADE_OBST.indexOf(b.obstaculo), ic = GRAVIDADE_CONSEQ.indexOf(b.consequencia); if (io >= GRAVIDADE_OBST.length - 1 && ic >= GRAVIDADE_CONSEQ.length - 1) return null; return aceitar({ ...b, obstaculo: GRAVIDADE_OBST[Math.min(GRAVIDADE_OBST.length - 1, io + 1)], consequencia: GRAVIDADE_CONSEQ[Math.min(GRAVIDADE_CONSEQ.length - 1, ic + 1)], escalou: true }, b, 'escalada', ctx); },
  /** complicação: um segundo obstáculo se soma ao primeiro */
  complicacao: (b, ctx) => primeiro(embaralhar(PECAS.obstaculos.filter((o) => !b.obstaculo.includes(o)), ctx.rnd).map((o) => ({ ...b, obstaculo: `${b.obstaculo}, e ${o}` })), b, 'complicacao', ctx),
  /** recontextualização: a mesma ação em outro lugar onde ela cabe */
  recontextualizacao: (b, ctx) => primeiro(embaralhar((PECAS.acoes[b.acao]?.lugar || []).filter((l) => l !== b.amb), ctx.rnd).map((amb) => ({ ...b, amb })), b, 'recontextualizacao', ctx),
  /** consequência: a situação seguinte nasce da consequência da base */
  consequencia: (b, ctx) => { const acao = ACAO_DA_CONSEQ[b.consequencia]; if (!acao) return null; return primeiro((PECAS.acoes[acao]?.lugar || []).map((amb) => ({ ...b, acao, amb, alvo: acao === 'cuidar' ? b.alvo || b.agente : b.alvo, hipotetico: acao === 'cuidar', obstaculo: b.obstaculo, consequencia: pick(PECAS.consequencias.filter((c) => c !== b.consequencia), ctx.rnd), causa: b.consequencia })).map((s) => (s.alvo === s.agente ? { ...s, alvo: null } : s)), b, 'consequencia', ctx); },
  /** síntese: quem e onde de uma situação, o que e o obstáculo de outra (ctx.outra, ou uma composta) */
  sintese: (b, ctx) => { const o = ctx.outra || limpar(compor({ ...ctx, historico: [...(ctx.historico || []), b], n: 1 }).situacoes[0]); if (!o) return null; return primeiro([{ ...b, acao: o.acao, obstaculo: o.obstaculo }, ...(PECAS.acoes[o.acao]?.lugar || []).map((amb) => ({ ...b, acao: o.acao, obstaculo: o.obstaculo, amb }))], b, 'sintese', ctx); },
  /** adaptação: a situação adaptada ao que o agente sabe fazer no universo (a ação que usa uma técnica dele) */
  adaptacao: (b, ctx) => { const tecs = (ctx.U?.tecnicas?.[b.agente] || []).filter((t) => t.funciona !== false).map((t) => t.tipo); const acoes = Object.entries(PECAS.acoes).filter(([a, x]) => a !== b.acao && x.precisa.length && x.precisa.every((p) => tecs.includes(p))).map(([a]) => a); return primeiro(acoes.flatMap((acao) => PECAS.acoes[acao].lugar.map((amb) => ({ ...b, acao, amb, adaptadoA: tecs }))), b, 'adaptacao', ctx); },
  /** transferência estrutural: a mesma estrutura (ação, obstáculo, consequência) num par novo com a mesma relação de papéis */
  transferencia: (b, ctx) => { const P = ctx.P; if (!b.alvo) return null; const rp = [P[b.agente]?.papel, P[b.alvo]?.papel]; const pares = []; for (const x of vivos(P)) for (const y of vivos(P)) if (x !== y && x !== b.agente && y !== b.alvo && P[x].papel === rp[0] && P[y].papel === rp[1]) pares.push([x, y]); return primeiro(embaralhar(pares, ctx.rnd).flatMap(([x, y]) => [{ ...b, agente: x, alvo: y }, ...(PECAS.acoes[b.acao]?.lugar || []).map((amb) => ({ ...b, agente: x, alvo: y, amb }))]), b, 'transferencia', ctx); },
  /** combinação de conceitos: a consequência de uma situação vira a causa do obstáculo de outra */
  combinacao: (b, ctx) => { const o = ctx.outra || limpar(compor({ ...ctx, historico: [...(ctx.historico || []), b], n: 1 }).situacoes[0]); if (!o) return null; return aceitar({ ...o, obstaculo: `por causa de ${b.consequencia}, ${o.obstaculo}`, combinou: [resumir(b, ctx.P), resumir(o, ctx.P)] }, b, 'combinacao', ctx); },
});

/** Aplica um operador pelo nome. → situação nova (válida e nova) ou null; nome desconhecido lança. */
export function aplicarOperador(nome, base, ctx = {}) {
  const op = OPERADORES_CRIATIVOS[nome]; if (!op) throw new Error(`operador criativo desconhecido: ${nome}`);
  return op(base, { P: {}, U: {}, historico: [], rnd: Math.random, ...ctx });
}
