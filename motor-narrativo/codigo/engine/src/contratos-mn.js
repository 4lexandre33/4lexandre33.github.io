/**
 * Motor narrativo — MN-A05: contratos de domínio (Evento, Estado, Cena, Plano, Fato, Capítulo, Salvo) com validação de
 * fronteira. `validarDominio(nome, valor, contexto)` confere forma e sentido: referência a entidade ou evento que não
 * existe, tempo inválido e perspectiva ausente. Os adaptadores levam objetos reais do motor para o contrato. Nada fica
 * guardado no módulo.
 *
 * contexto (opcional): { existe(id) → bool para entidades, existeEvento(id) → bool, capAtual: número do capítulo corrente }
 *
 * @typedef {{ id: string, papel: string }} Participante
 * @typedef {{ cap: number, cena?: number, dia?: number, m?: number }} Instante tempo do mundo (não a ordem do relato)
 * @typedef {{ id: string, seq: number, tipo: string, participantes: Participante[], argumentos?: object, instante: Instante, causas: string[], precondicoes: object[], efeitos: object[], testemunhas: string[], estado: string }} Evento
 * @typedef {{ instante: Instante, entidades: number, eventos: number }} Estado
 * @typedef {{ cap: number, indice: number, foco: string, presentes: string[], funcao: string, local?: string }} Cena
 * @typedef {{ nivel: string, agente: string, objetivo: string, passos: any[], condicaoExito?: string, condicaoAbandono?: string }} Plano
 * @typedef {{ sujeito: string, predicado: string, valor?: any, polaridade: boolean, modalidade: string, fonte: string, validade?: { de: number, ate?: number }, certeza?: number }} Fato
 * @typedef {{ numero: number, titulo: string, texto: string, palavras: number, cenas: Cena[] }} Capitulo
 * @typedef {{ tipo: string, versaoSalvo: number, capitulosPlanejados: number, capitulosGerados: number, hashes: string[] }} Salvo
 */
export const MODALIDADES = Object.freeze(['realizado', 'tentado', 'frustrado', 'possivel', 'obrigatorio', 'proibido', 'imaginado', 'sonhado', 'dito', 'percebido', 'desejado', 'crido', 'hipotetico', 'negado']);
export const NIVEIS_PLANO = Object.freeze(['obra', 'volume', 'arco', 'capitulo', 'cena', 'agente']);
export const DOMINIOS = Object.freeze(['Evento', 'Estado', 'Cena', 'Plano', 'Fato', 'Capitulo', 'Salvo']);

const inteiro = (x, min) => Number.isInteger(x) && x >= min;
function instante(v, cam, ctx, E) {
  if (!v || typeof v !== 'object') return E(cam, 'instante ausente');
  if (!inteiro(v.cap, 1)) E(cam + '.cap', `capítulo inválido: ${v.cap}`);
  else if (Number.isInteger(ctx.capAtual) && v.cap > ctx.capAtual) E(cam + '.cap', `capítulo ${v.cap} depois do atual (${ctx.capAtual})`);
  for (const k of ['cena', 'dia', 'm']) if (v[k] !== undefined && !inteiro(v[k], 0)) E(`${cam}.${k}`, `${k} inválido: ${v[k]}`);
}
const ref = (id, cam, ctx, E, tipo = 'entidade') => { if (typeof id !== 'string' || !id) return E(cam, `${tipo} ausente`); const f = tipo === 'evento' ? ctx.existeEvento : ctx.existe; if (f && !f(id)) E(cam, `${tipo} inexistente: ${id}`); };
const lista = (v, cam, E) => (Array.isArray(v) ? v : (E(cam, 'lista ausente'), []));
const texto = (v, cam, E) => { if (typeof v !== 'string' || !v.trim()) E(cam, 'texto ausente'); };

const REGRAS = {
  Evento(v, ctx, E) {
    texto(v.id, 'id', E); texto(v.tipo, 'tipo', E); if (!inteiro(v.seq, 0)) E('seq', `sequência inválida: ${v.seq}`); instante(v.instante, 'instante', ctx, E);
    const ps = lista(v.participantes, 'participantes', E); if (!ps.length) E('participantes', 'evento sem participante');
    ps.forEach((p, i) => { ref(p?.id, `participantes[${i}].id`, ctx, E); texto(p?.papel, `participantes[${i}].papel`, E); });
    lista(v.causas, 'causas', E).forEach((c, i) => ref(c, `causas[${i}]`, ctx, E, 'evento'));
    lista(v.testemunhas, 'testemunhas', E).forEach((t, i) => ref(t, `testemunhas[${i}]`, ctx, E));
    lista(v.precondicoes, 'precondicoes', E); lista(v.efeitos, 'efeitos', E); texto(v.estado, 'estado', E);
  },
  Estado(v, ctx, E) { instante(v.instante, 'instante', ctx, E); if (!inteiro(v.entidades, 0)) E('entidades', 'contagem inválida'); if (!inteiro(v.eventos, 0)) E('eventos', 'contagem inválida'); },
  Cena(v, ctx, E) {
    if (!inteiro(v.cap, 1)) E('cap', `capítulo inválido: ${v.cap}`); if (!inteiro(v.indice, 0)) E('indice', `índice inválido: ${v.indice}`);
    if (v.foco === undefined || v.foco === null || v.foco === '') E('foco', 'perspectiva ausente (personagem focal)'); else ref(v.foco, 'foco', ctx, E);
    const pres = lista(v.presentes, 'presentes', E); pres.forEach((p, i) => ref(p, `presentes[${i}]`, ctx, E));
    if (v.foco && pres.length && !pres.includes(v.foco)) E('foco', `personagem focal ${v.foco} não está presente`);
    texto(v.funcao, 'funcao', E); if (v.local !== undefined) ref(v.local, 'local', ctx, E);
  },
  Plano(v, ctx, E) { if (!NIVEIS_PLANO.includes(v.nivel)) E('nivel', `nível desconhecido: ${v.nivel}`); ref(v.agente, 'agente', ctx, E); texto(v.objetivo, 'objetivo', E); lista(v.passos, 'passos', E); },
  Fato(v, ctx, E) {
    ref(v.sujeito, 'sujeito', ctx, E); texto(v.predicado, 'predicado', E);
    if (typeof v.polaridade !== 'boolean') E('polaridade', 'polaridade ausente (verdadeiro ou falso)');
    if (!MODALIDADES.includes(v.modalidade)) E('modalidade', `modalidade desconhecida: ${v.modalidade}`);
    if (v.fonte === undefined || v.fonte === null || v.fonte === '') E('fonte', 'perspectiva ausente (fonte do fato)');
    if (v.validade) { if (!inteiro(v.validade.de, 1)) E('validade.de', `início inválido: ${v.validade.de}`); if (v.validade.ate !== undefined && !(inteiro(v.validade.ate, 1) && v.validade.ate >= v.validade.de)) E('validade.ate', `fim antes do início: ${v.validade.ate} < ${v.validade.de}`); }
    if (v.certeza !== undefined && !(v.certeza >= 0 && v.certeza <= 1)) E('certeza', `certeza fora de 0..1: ${v.certeza}`);
  },
  Capitulo(v, ctx, E) {
    if (!inteiro(v.numero, 1)) E('numero', `número inválido: ${v.numero}`); texto(v.titulo, 'titulo', E); if (typeof v.texto !== 'string') E('texto', 'texto ausente'); if (!inteiro(v.palavras, 0)) E('palavras', 'contagem inválida');
    lista(v.cenas, 'cenas', E).forEach((c, i) => { if (c?.cap !== v.numero) E(`cenas[${i}].cap`, `cena do capítulo ${c?.cap} dentro do ${v.numero}`); REGRAS.Cena(c || {}, ctx, (cam, m) => E(`cenas[${i}].${cam}`, m)); });
  },
  Salvo(v, ctx, E) {
    if (v.tipo !== 'motor-narrativo/obra') E('tipo', `tipo inesperado: ${v.tipo}`); if (!inteiro(v.versaoSalvo, 1)) E('versaoSalvo', 'versão ausente');
    if (!inteiro(v.capitulosPlanejados, 1)) E('capitulosPlanejados', 'inválido'); if (!inteiro(v.capitulosGerados, 0) || v.capitulosGerados > v.capitulosPlanejados) E('capitulosGerados', `gerados ${v.capitulosGerados} de ${v.capitulosPlanejados}`);
    if (lista(v.hashes, 'hashes', E).length !== v.capitulosGerados) E('hashes', `${v.hashes?.length} hashes para ${v.capitulosGerados} capítulos`);
  },
};

/** @returns {{ ok: boolean, erros: { caminho: string, mensagem: string }[] }} */
export function validarDominio(nome, valor, contexto = {}) {
  const r = REGRAS[nome]; if (!r) return { ok: false, erros: [{ caminho: '', mensagem: `contrato desconhecido: ${nome}` }] };
  if (!valor || typeof valor !== 'object') return { ok: false, erros: [{ caminho: '', mensagem: `${nome}: não é objeto` }] };
  const erros = []; r(valor, contexto, (caminho, mensagem) => erros.push({ caminho, mensagem })); return { ok: !erros.length, erros };
}

// ── adaptadores: objetos reais do motor → contrato
export const eventoDoNucleo = (e) => ({ id: e.id, seq: e.seq, tipo: e.tipo, participantes: Object.entries(e.papeis || {}).filter(([, id]) => typeof id === 'string' && id.startsWith('ent_')).map(([papel, id]) => ({ id, papel })), argumentos: Object.fromEntries(Object.entries(e.papeis || {}).filter(([, v]) => !(typeof v === 'string' && v.startsWith('ent_')))), instante: e.instante, causas: e.causas || [], precondicoes: e.precondicoes || [], efeitos: e.efeitos || [], testemunhas: e.testemunhas || [], estado: e.estadoAcao || 'confirmada' });
/** cenas do capítulo pelo roteiro (piloto) ou por `cenas` (genérico); `idDe(nome ou papel)` dá o ID da entidade */
export function cenasDoCapitulo(c, idDe = (x) => x) {
  if (Array.isArray(c.cenas)) return c.cenas.map((x, i) => ({ cap: c.numero, indice: i, foco: idDe(x.foco), presentes: (x.presentes || [x.foco]).map(idDe), funcao: x.funcao || 'cena' }));
  const por = new Map(); for (const r of c.roteiro || []) (por.get(r.cena) || por.set(r.cena, []).get(r.cena)).push(r);
  return [...por.entries()].map(([i, rs]) => { const fr = (c.frases || []).find((f) => f.idxCena === i && f.pov); const foco = idDe(fr?.pov || rs[0].quem); return { cap: c.numero, indice: i, foco, presentes: [...new Set([foco, ...rs.map((r) => idDe(r.quem))])], funcao: rs[0].modo || 'cena' }; });
}
export const capituloDoMotor = (c, idDe) => ({ numero: c.numero, titulo: c.titulo, texto: c.texto, palavras: c.palavras, cenas: cenasDoCapitulo(c, idDe) });
