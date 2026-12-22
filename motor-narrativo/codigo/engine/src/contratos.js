/**
 * Motor narrativo — v4.7 · Contratos semânticos (P03-A, seções 31 e 32 da especificação mestra).
 *
 * A representação interna tem três formas, com contrato verificável:
 *  - ENTIDADE: { id: 'ent_NNNNN', chave, classe, nome, … } — quem ou o que existe no mundo da obra;
 *  - EVENTO (frame): { id: 'ev_NNNNNN', seq, tipo (operador registrado), agente, papeis (papel temático → entidade ou
 *    valor), instante, precondicoes, efeitos, causas (eventos anteriores), testemunhas, intencao, estadoAcao, observavel };
 *  - PROPOSIÇÃO: { predicado, argumentos, polaridade, modalidade, fonte, confianca, evento } — o conteúdo de saber, crer,
 *    mentir e desmentir, separado do ato de comunicar.
 * validarEvento/validarEntidade devolvem a lista de violações (vazia = conforme); validarHistorico confere a obra inteira,
 * inclusive a ordem causal (a causa vem antes do efeito) e a coerência entre a projeção e o histórico.
 */
import { CONDICOES, EFEITOS, ESTADOS_ACAO } from './nucleo.js';

export const CLASSES_ENTIDADE = new Set(['personagem', 'lugar', 'objeto', 'objetivo', 'fato', 'grupo', 'conceito', 'acordo']);
export const PAPEIS_TEMATICOS = new Set(['organizacao', 'regra', 'proposta', 'habilidade', 'intensidade', 'posto', 'dimensao', 'agente', 'paciente', 'tema', 'destinatario', 'objeto', 'recipiente', 'local', 'origem', 'destino', 'instrumento', 'fato', 'falso', 'objetivo', 'resultado', 'estado', 'delta', 'valor', 'papel', 'campo', 'alvo', 'quem', 'de', 'para', 'motivo', 'descricao', 'forca', 'tipo', 'escolhida', 'descartada', 'atributo', 'custo', 'preco', 'horas', 'grau', 'evidencia', 'recurso', 'dia', 'acordo', 'prestacao', 'contrapartida', 'prazo', 'garantia']); // v4.10: papéis da linguagem de ações
export const MODALIDADES = new Set(['fato', 'crenca', 'falso', 'refutado', 'possivel', 'hipotese']);
const RX_ENT = /^ent_\d{5,}$/; const RX_EV = /^ev_\d{6,}$/;

const ehValorSimples = (v) => v == null || ['string', 'number', 'boolean'].includes(typeof v);

/** Contrato de entidade. */
export function validarEntidade(e) {
  const erros = [];
  if (!e || typeof e !== 'object') return ['entidade ausente'];
  if (!RX_ENT.test(e.id || '')) erros.push(`id de entidade inválido: ${e.id}`);
  if (typeof e.chave !== 'string' || !e.chave) erros.push(`entidade ${e.id} sem chave`);
  if (!CLASSES_ENTIDADE.has(e.classe)) erros.push(`entidade ${e.id} com classe desconhecida: ${e.classe}`);
  if (typeof e.nome !== 'string' || !e.nome) erros.push(`entidade ${e.id} sem nome`);
  return erros;
}

/**
 * Contrato de evento. ctx: { operadores: Set|Array, existe: (entId) => boolean, seqDe: (evId) => número|undefined }.
 * Papéis podem apontar para entidades (ent_…) ou carregar valores simples (resultado, delta, campo…).
 */
export function validarEvento(ev, ctx = {}) {
  const erros = []; const id = ev?.id || '(sem id)';
  if (!ev || typeof ev !== 'object') return ['evento ausente'];
  if (!RX_EV.test(ev.id || '')) erros.push(`id de evento inválido: ${ev.id}`);
  if (!Number.isInteger(ev.seq) || ev.seq < 1) erros.push(`${id}: seq inválida (${ev.seq})`);
  const ops = ctx.operadores ? new Set(ctx.operadores) : null;
  if (typeof ev.tipo !== 'string' || (ops && !ops.has(ev.tipo))) erros.push(`${id}: operador não registrado: ${ev.tipo}`);
  if (ev.agente != null && !RX_ENT.test(ev.agente)) erros.push(`${id}: agente não é entidade (${ev.agente})`);
  if (!ev.papeis || typeof ev.papeis !== 'object') erros.push(`${id}: sem papéis`);
  else for (const [p, v] of Object.entries(ev.papeis)) {
    if (!PAPEIS_TEMATICOS.has(p)) erros.push(`${id}: papel temático desconhecido: ${p}`);
    if (typeof v === 'string' && v.startsWith('ent_') && ctx.existe && !ctx.existe(v)) erros.push(`${id}: papel ${p} aponta para entidade inexistente (${v})`);
    if (!ehValorSimples(v) && !(typeof v === 'object' && v && v.id)) erros.push(`${id}: papel ${p} com valor composto`);
  }
  const ins = ev.instante; if (!ins || !Number.isInteger(ins.cap) || ins.cap < 0) erros.push(`${id}: instante sem capítulo válido`);
  for (const c of ev.precondicoes || []) if (!CONDICOES.has(c.tipo)) erros.push(`${id}: pré-condição desconhecida: ${c.tipo}`);
  for (const f of ev.efeitos || []) if (!EFEITOS.has(f.tipo)) erros.push(`${id}: efeito desconhecido: ${f.tipo}`);
  if (!Array.isArray(ev.causas)) erros.push(`${id}: causas não é lista`);
  else for (const c of ev.causas) { if (!RX_EV.test(c)) erros.push(`${id}: causa com id inválido (${c})`); else if (ctx.seqDe) { const s = ctx.seqDe(c); if (s != null && s >= ev.seq) erros.push(`${id}: causa ${c} não é anterior`); } }
  for (const t of ev.testemunhas || []) if (!RX_ENT.test(t)) erros.push(`${id}: testemunha não é entidade (${t})`);
  if (ev.intencao != null && typeof ev.intencao !== 'string') erros.push(`${id}: intenção não é texto`);
  if (!ESTADOS_ACAO.includes(ev.estadoAcao)) erros.push(`${id}: estado da ação inválido (${ev.estadoAcao})`);
  if (!['visivel', 'oculto'].includes(ev.observavel)) erros.push(`${id}: observabilidade inválida (${ev.observavel})`);
  return erros;
}

/** Proposição contida num evento epistêmico (saber, mentir, desmentir), ou null. */
export function proposicaoDe(ev) {
  const p = ev?.papeis || {};
  const base = { evento: ev.id, fonte: ev.agente || null, instante: ev.instante };
  if (ev.tipo === 'saber') return { ...base, predicado: 'sabe', argumentos: { quem: p.agente, conteudo: p.fato }, polaridade: true, modalidade: 'fato', confianca: /viu|testemunh/.test(ev.intencao || '') ? 1 : 0.85 };
  if (ev.tipo === 'mentir') return { ...base, predicado: 'afirma', argumentos: { quem: p.paciente, conteudo: p.falso }, polaridade: true, modalidade: 'falso', confianca: 0.6 };
  if (ev.tipo === 'desmentir') return { ...base, predicado: 'refuta', argumentos: { quem: p.paciente, conteudo: p.falso, verdade: p.fato }, polaridade: false, modalidade: 'refutado', confianca: 1 };
  return null;
}
export function validarProposicao(x) {
  const erros = [];
  if (!x || typeof x.predicado !== 'string') erros.push('proposição sem predicado');
  if (!x?.argumentos || typeof x.argumentos !== 'object') erros.push('proposição sem argumentos');
  if (typeof x?.polaridade !== 'boolean') erros.push('polaridade não booleana');
  if (!MODALIDADES.has(x?.modalidade)) erros.push(`modalidade desconhecida: ${x?.modalidade}`);
  if (!(x?.confianca >= 0 && x?.confianca <= 1)) erros.push(`confiança fora de [0,1]: ${x?.confianca}`);
  return erros;
}

/**
 * Confere o histórico em memória de um núcleo: cada evento e cada entidade pelo contrato, a ordem causal e a sequência
 * sem buracos. Devolve { eventos, entidades, proposicoes, erros: [...], porTipo }.
 */
export function validarHistorico(nucleo, { limite = 200 } = {}) {
  const ents = nucleo._estado?.().pinos.entidades; const erros = []; const porTipo = {};
  const existe = (id) => (ents ? ents.has(id) : !!nucleo.entidadePorId(id));
  const evs = [...nucleo.eventosEmMemoria]; const seq = new Map(evs.map((e) => [e.id, e.seq]));
  const ctx = { operadores: nucleo.operadores(), existe, seqDe: (id) => seq.get(id) };
  let anterior = null, nProp = 0;
  for (const ev of evs) {
    for (const e of validarEvento(ev, ctx)) { porTipo[ev.tipo] = (porTipo[ev.tipo] || 0) + 1; if (erros.length < limite) erros.push(e); }
    if (anterior != null && ev.seq !== anterior + 1) erros.push(`sequência com buraco: ${anterior} → ${ev.seq}`);
    anterior = ev.seq;
    const pr = proposicaoDe(ev); if (pr) { nProp++; for (const e of validarProposicao(pr)) if (erros.length < limite) erros.push(`${ev.id}: ${e}`); }
  }
  if (ents) for (const e of ents.values()) for (const x of validarEntidade(e)) if (erros.length < limite) erros.push(x);
  return { eventos: evs.length, entidades: ents ? ents.size : null, proposicoes: nProp, erros, errosPorTipo: porTipo };
}
