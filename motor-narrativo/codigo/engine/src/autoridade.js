/**
 * Motor narrativo — MN-D01: autoridade de cada campo do estado. Para cada campo: quem é a fonte da verdade (núcleo,
 * mundo, agentes ou roteiro), qual efeito de evento o muda, quais projeções o copiam e qual auditoria confere a cópia
 * (observabilidade.fontes, com opcoes.auditarFontes). O roteiro e a prosa propõem; só um evento do núcleo muda o campo.
 * Nada fica guardado no módulo.
 */
export const AUTORIDADE_CAMPOS = Object.freeze({
  posse: { autoridade: 'nucleo', campo: 'estadoInterno.posse', efeito: 'dono', projecoes: ['mundo: inventário dos lugares', 'agentes: fichas'], auditoria: 'posse' },
  local: { autoridade: 'nucleo', campo: 'estadoInterno.lugarDe', efeito: 'esta_em', projecoes: ['mundo: lugar da instância'], auditoria: 'local' },
  fisico: { autoridade: 'nucleo', campo: 'estadoInterno.fisico', efeito: 'estado', projecoes: ['agentes: corpo e ferimentos'], auditoria: 'fisico' },
  relacao: { autoridade: 'nucleo', campo: 'estadoInterno.rel', efeito: 'relacao', projecoes: ['agentes: afeto e confiança'], auditoria: 'relacao' },
  saber: { autoridade: 'nucleo', campo: 'estadoInterno.saber', efeito: 'sabe', projecoes: ['agentes: fichas (o que sabem)'], auditoria: 'saber' },
  coisas: { autoridade: 'nucleo', campo: 'estadoInterno.estado', efeito: 'estado', projecoes: ['mundo: aceso, aberto e atributos'], auditoria: 'coisas' },
  energia: { autoridade: 'nucleo', campo: 'estadoInterno.estado', efeito: 'tempo_corpo', projecoes: ['agentes: energia'], auditoria: 'energia' },
  objetivos: { autoridade: 'agentes', campo: 'estadoInterno.objetivos', efeito: 'objetivo', projecoes: ['narrativa: arcos e fios'], auditoria: null },
  organizacoes: { autoridade: 'nucleo', campo: 'estadoInterno.orgs', efeito: 'org', projecoes: ['coletivos'], auditoria: null },
  plano: { autoridade: 'roteiro', campo: 'capitulo.roteiro', efeito: null, projecoes: [], auditoria: null, nota: 'o roteiro propõe o que tentar; o resultado só existe quando o núcleo confirma o evento' },
});
/** reconstrói a posse só pelos efeitos "dono" dos eventos, na ordem, e compara com o estado do núcleo */
export function conferirPosse(N) {
  const evs = [...(N.eventos || [])].sort((a, b) => a.seq - b.seq); const dono = {}; const mudancas = {};
  for (const e of evs) for (const f of e.efeitos || []) if (f.tipo === 'dono') { if (dono[f.sujeito] !== f.objeto) (mudancas[f.sujeito] ||= []).push(e.id); dono[f.sujeito] = f.objeto; }
  const real = N.estadoInterno.posse || {}; const divergentes = [];
  for (const k of new Set([...Object.keys(real), ...Object.keys(dono)])) if ((real[k] ?? null) !== (dono[k] ?? null)) divergentes.push({ entidade: k, nucleo: real[k] ?? null, pelosEventos: dono[k] ?? null });
  return { objetos: Object.keys(real).length, mudancas: Object.values(mudancas).reduce((a, l) => a + l.length, 0), divergentes, semEvento: Object.keys(real).filter((k) => !mudancas[k]) };
}
/** autoridade × auditorias da obra (exige opcoes.auditarFontes): por campo, verificados e divergentes */
export function conferirAutoridade(obra) {
  const F = obra.observabilidade?.fontes || {}; const out = {};
  for (const [campo, a] of Object.entries(AUTORIDADE_CAMPOS)) out[campo] = { autoridade: a.autoridade, ...(a.auditoria ? (F[a.auditoria] ? { verificados: F[a.auditoria].verificados, divergentes: F[a.auditoria].divergentes } : { verificados: null, divergentes: null }) : {}) };
  return out;
}

/** MN-D03 · efeitos que mudam o mundo material (o resto é conhecimento, relação ou registro de alguém) */
export const EFEITOS_MATERIAIS = Object.freeze(['dono', 'esta_em', 'fisico', 'estado', 'contido', 'proprietario', 'devolve', 'tempo_corpo']);
/**
 * MN-D03 · de onde veio um evento: um agente (com a intenção), outro evento (causa registrada) ou uma regra do mundo
 * (fonte ou intenção declarada, quando não há agente). Devolve null só se nada disso existir.
 */
export function origemDe(N, id) {
  const e = typeof id === 'string' ? N.eventoPorId(id) : id; if (!e) return null;
  if (e.causas?.length) return { tipo: 'evento', ref: e.causas.map((c) => (typeof c === 'string' ? c : c.id)), intencao: e.intencao ?? null };
  if (e.agente) return { tipo: 'agente', ref: e.agente, intencao: e.intencao ?? null };
  if (e.fonte || e.intencao) return { tipo: 'regra', ref: e.fonte ?? null, intencao: e.intencao ?? null };
  return null;
}

/**
 * MN-D05 · conservação: item com no máximo um dono e um lugar, destruído que não volta, recurso que não fica negativo.
 * `recursos` são os atributos numéricos que não podem ficar abaixo de zero.
 */
export function conferirConservacao(N, { recursos = ['energia', 'dinheiro', 'municao', 'mana'] } = {}) {
  const E = N.estadoInterno; const problemas = [];
  const destruidos = new Set(Object.entries(E.estado || {}).filter(([, v]) => v?.destruido).map(([k]) => k));
  for (const d of destruidos) { if (E.posse?.[d]) problemas.push({ tipo: 'destruido_com_dono', entidade: d }); if (E.contido?.[d]) problemas.push({ tipo: 'destruido_contido', entidade: d }); }
  const evs = [...(N.eventos || [])].sort((a, b) => a.seq - b.seq); const morto = new Map();
  for (const e of evs) for (const f of e.efeitos || []) { if (f.tipo === 'destruido') morto.set(f.sujeito, e.seq); else if (['dono', 'esta_em', 'contido'].includes(f.tipo) && morto.has(f.sujeito) && e.seq > morto.get(f.sujeito)) problemas.push({ tipo: 'destruido_reaparece', entidade: f.sujeito, evento: e.id }); }
  for (const [k, v] of Object.entries(E.estado || {})) for (const r of recursos) if (typeof v?.[r] === 'number' && v[r] < 0) problemas.push({ tipo: 'recurso_negativo', entidade: k, recurso: r, valor: v[r] });
  for (const [obj, dono] of Object.entries(E.posse || {})) if (Array.isArray(dono)) problemas.push({ tipo: 'dois_donos', entidade: obj });
  return { itens: Object.keys(E.posse || {}).length, destruidos: destruidos.size, problemas };
}
