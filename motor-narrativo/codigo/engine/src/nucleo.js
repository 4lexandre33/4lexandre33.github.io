/**
 * Fase 2 da especificação v4 · núcleo semântico.
 *
 *  - Identidade (seção 10): toda entidade tem um ID estável que não depende do nome (dois objetos de mesmo nome em
 *    lugares diferentes são entidades diferentes; o personagem guarda nome e apelidos à parte).
 *  - Representação intermediária (6): cada acontecimento é um NarrativeEvent declarativo — tipo, agente, papéis,
 *    local, instante, pré-condições, efeitos, causas, testemunhas, intenção. Nada de expressão guardada em string.
 *  - Registro de eventos (8): o histórico confirmado é só de acréscimo e imutável (Object.freeze); o estado atual é
 *    uma projeção derivada dele e pode ser reconstruído até qualquer ponto a partir de snapshots.
 *  - Transação: eventos de uma frase candidata ficam pendentes; a frase aceita confirma, a rejeitada descarta.
 *  - Regras (9): cada tipo de ação declara pré-condições e efeitos; o núcleo valida o evento contra a projeção e
 *    registra violações (não bloqueia o texto que já saiu, mas conta e explica).
 *  - Grafo de conhecimento (7): os efeitos viram relações sujeito–predicado–objeto com origem, início, fim,
 *    confiança e quem conhece; índices por sujeito, predicado e objeto.
 *  - Inferência básica (53): testemunhas passam a saber; refutar uma mentira derruba a crença que dependia dela;
 *    quem morre deixa de possuir e de agir.
 *  - Consultas (7): quem possui, quem sabe, onde estava, por que aconteceu, promessas pendentes, o que depende de um fato.
 */

/** @typedef {{cap:number, cena:number, dia:number, m:number}} Instante */
/** @typedef {{tipo:string, sujeito?:string, objeto?:string, valor?:any}} Condicao */
/** @typedef {{id:string, seq:number, tipo:string, agente?:string, papeis:Object, local?:string, instante:Instante,
 *   precondicoes:Condicao[], efeitos:Condicao[], causas:string[], testemunhas:string[], intencao?:string, fonte?:string,
 *   violacoes?:string[]}} NarrativeEvent */
/** @typedef {{id:string, s:string, p:string, o:any, origem:string, inicio:Instante, fim:Instante|null, confianca:number, conhecidoPor:string[]}} Relacao */

// ───────── regras declarativas por tipo de ação (pré-condições e efeitos sobre a projeção) ─────────
// $agente, $paciente, $objeto, $local, $fato… são lidos dos papéis do evento
export const ACOES = {
  mover: { pre: [{ tipo: 'vivo', sujeito: '$agente' }], efe: [{ tipo: 'esta_em', sujeito: '$agente', objeto: '$local' }] },
  pegar: { pre: [{ tipo: 'vivo', sujeito: '$agente' }, { tipo: 'livre_ou_dono', sujeito: '$agente', objeto: '$objeto' }], efe: [{ tipo: 'dono', sujeito: '$objeto', objeto: '$agente', valor: '$local' }] },
  largar: { pre: [{ tipo: 'vivo', sujeito: '$agente' }], efe: [{ tipo: 'dono', sujeito: '$objeto', objeto: null }] },
  acender: { pre: [], efe: [{ tipo: 'estado', sujeito: '$objeto', objeto: 'aceso', valor: true }] },
  apagar: { pre: [], efe: [{ tipo: 'estado', sujeito: '$objeto', objeto: 'aceso', valor: false }] },
  abrir: { pre: [], efe: [{ tipo: 'estado', sujeito: '$objeto', objeto: 'aberto', valor: true }] },
  fechar: { pre: [], efe: [{ tipo: 'estado', sujeito: '$objeto', objeto: 'aberto', valor: false }] },
  resolver_cena: { pre: [{ tipo: 'vivo', sujeito: '$agente' }], efe: [{ tipo: 'tentou', sujeito: '$agente', objeto: '$objetivo', valor: '$resultado' }] },
  ferir: { pre: [{ tipo: 'vivo', sujeito: '$paciente' }], efe: [{ tipo: 'fisico', sujeito: '$paciente', objeto: 'ferido', valor: true }] },
  curar: { pre: [{ tipo: 'ferido', sujeito: '$paciente' }], efe: [{ tipo: 'fisico', sujeito: '$paciente', objeto: 'ferido', valor: false }] },
  morrer: { pre: [{ tipo: 'vivo', sujeito: '$paciente' }], efe: [{ tipo: 'fisico', sujeito: '$paciente', objeto: 'vivo', valor: false }] },
  saber: { pre: [], efe: [{ tipo: 'sabe', sujeito: '$agente', objeto: '$fato' }] },
  mentir: { pre: [{ tipo: 'vivo', sujeito: '$agente' }], efe: [{ tipo: 'cre', sujeito: '$paciente', objeto: '$falso', valor: '$fato' }] },
  desmentir: { pre: [], efe: [{ tipo: 'refuta', sujeito: '$paciente', objeto: '$falso' }, { tipo: 'sabe', sujeito: '$paciente', objeto: '$fato' }] },
  mudar_relacao: { pre: [], efe: [{ tipo: 'relacao', sujeito: '$agente', objeto: '$paciente', valor: '$delta' }] },
  objetivo: { pre: [], efe: [{ tipo: 'objetivo', sujeito: '$objetivo', objeto: '$estado' }] },
  escolher: { pre: [{ tipo: 'vivo', sujeito: '$agente' }], efe: [] },
  consequencia: { pre: [], efe: [] },
  aposta: { pre: [], efe: [] },
  interferir: { pre: [{ tipo: 'vivo', sujeito: '$agente' }], efe: [] },
  pressao: { pre: [], efe: [] },
};

const congelar = (o) => { if (o && typeof o === 'object' && !Object.isFrozen(o)) { Object.freeze(o); for (const v of Object.values(o)) congelar(v); } return o; };
const projVazia = () => ({ lugarDe: {}, posse: {}, local: {}, fisico: {}, saber: {}, cre: {}, refutado: {}, rel: {}, objetivos: {}, estado: {}, tentativas: 0 });

/** Aplica os efeitos de um evento a uma projeção (função pura sobre a cópia que recebe). */
export function aplicarEvento(E, ev) {
  for (const f of ev.efeitos) {
    const s = f.sujeito, o = f.objeto;
    switch (f.tipo) {
      case 'esta_em': { const antes = E.local[s]; E.local[s] = o; if (antes && antes !== o) for (const [k, v] of Object.entries(E.posse)) if (v === s && E.lugarDe[k] === antes) delete E.posse[k]; break; } // inferência: o que ficou no lugar que ele deixou não está mais com ele
      case 'dono': if (o == null) delete E.posse[s]; else { E.posse[s] = o; if (f.valor) E.lugarDe[s] = f.valor; } break;
      case 'estado': (E.estado[s] ||= {})[o] = f.valor; break;
      case 'fisico': (E.fisico[s] ||= { vivo: true, ferido: false })[o] = f.valor; if (o === 'vivo' && f.valor === false) for (const [k, v] of Object.entries(E.posse)) if (v === s) delete E.posse[k]; break; // inferência: quem morre deixa de possuir
      case 'sabe': (E.saber[o] ||= []).includes(s) || E.saber[o].push(s); break;
      case 'cre': (E.cre[o] ||= []).includes(s) || E.cre[o].push(s); break;
      case 'refuta': E.refutado[o] = true; if (E.cre[o]) E.cre[o] = E.cre[o].filter((x) => x !== s); break; // a crença que dependia da mentira cai
      case 'relacao': { const k = s + '|' + o + '|' + (f.campo || 'afeto'); E.rel[k] = (E.rel[k] || 0) + (Number(f.valor) || 0); break; }
      case 'objetivo': E.objetivos[s] = o; break;
      case 'tentou': E.tentativas++; break;
    }
  }
  // inferência: testemunhas passam a saber do fato do evento
  if (ev.papeis.fato && ev.testemunhas?.length && ev.tipo !== 'mentir') for (const t of ev.testemunhas) (E.saber[ev.papeis.fato] ||= []).includes(t) || E.saber[ev.papeis.fato].push(t);
  return E;
}

/** Cria o núcleo de uma obra. */
export function criarNucleo({ universo = '', personagens = {}, intervaloSnapshot = 250 } = {}) {
  const entidades = new Map(); // id → entidade
  const porChave = new Map(); // chave externa → id
  let nEnt = 0, nEv = 0, nRel = 0;
  const log = []; // eventos confirmados (imutáveis)
  let pend = []; // eventos da frase candidata
  let E = projVazia(); // projeção atual
  const snapshots = [{ seq: 0, E: structuredClone(E) }];
  const relacoes = []; const idxS = new Map(), idxP = new Map(), idxO = new Map(); const abertaPor = new Map();
  const violacoes = [];
  let instanteAtual = { cap: 0, cena: 0, dia: 0, m: 0 };

  /** Seção 10: ID estável para uma chave externa (personagem 'G', lugar, objeto num lugar…). */
  function entidade(chave, dados = {}) {
    if (porChave.has(chave)) { const id = porChave.get(chave); if (dados.nome) Object.assign(entidades.get(id), dados); return id; }
    const id = 'ent_' + String(++nEnt).padStart(5, '0');
    entidades.set(id, { id, chave, classe: dados.classe || chave.split(':')[0], nome: dados.nome || chave.split(':').slice(1).join(':'), apelidos: dados.apelidos || [], universo: dados.universo || universo, prototipo: dados.prototipo || null, criadoEm: { ...instanteAtual } });
    porChave.set(chave, id); return id;
  }
  for (const [k, p] of Object.entries(personagens)) entidade('pers:' + k, { classe: 'personagem', nome: p.nome, apelidos: p.apelidos || [] });
  const pers = (k) => (k == null ? null : porChave.get('pers:' + k) || entidade('pers:' + k, { classe: 'personagem', nome: personagens[k]?.nome || k }));

  const resolver = (v, papeis) => (typeof v === 'string' && v[0] === '$' ? papeis[v.slice(1)] ?? null : v);
  function checar(c, papeis) {
    const s = resolver(c.sujeito, papeis), o = resolver(c.objeto, papeis);
    switch (c.tipo) {
      case 'vivo': return !s || E.fisico[s]?.vivo !== false;
      case 'ferido': return !!E.fisico[s]?.ferido;
      case 'livre_ou_dono': return !E.posse[o] || E.posse[o] === s;
      default: return true;
    }
  }
  function indexar(r) { for (const [idx, k] of [[idxS, r.s], [idxP, r.p], [idxO, String(r.o)]]) (idx.get(k) || idx.set(k, []).get(k)).push(r.id); }
  const FUNCIONAIS = new Set(['esta_em', 'dono', 'estado', 'fisico', 'objetivo']);
  function grafo(ev) {
    for (const f of ev.efeitos) {
      const p = f.tipo === 'estado' || f.tipo === 'fisico' ? `${f.tipo}.${f.objeto}` : f.tipo;
      const o = f.tipo === 'estado' || f.tipo === 'fisico' ? f.valor : f.objeto;
      const chaveF = f.sujeito + '|' + p;
      if (FUNCIONAIS.has(f.tipo) && abertaPor.has(chaveF)) { const ant = relacoes[abertaPor.get(chaveF)]; ant.fim = ev.instante; }
      const conhecidoPor = f.tipo === 'sabe' ? [f.sujeito] : f.tipo === 'cre' ? [f.sujeito] : [...new Set([ev.papeis.agente, ...(ev.testemunhas || [])].filter(Boolean))];
      const r = { id: 'rel_' + String(++nRel).padStart(6, '0'), s: f.sujeito, p, o, origem: ev.id, inicio: ev.instante, fim: null, confianca: f.tipo === 'cre' ? 0.6 : 1, conhecidoPor };
      relacoes.push(r); indexar(r); if (FUNCIONAIS.has(f.tipo)) abertaPor.set(chaveF, relacoes.length - 1);
      if (f.tipo === 'refuta') for (const id of idxO.get(String(f.objeto)) || []) { const x = relacoes[Number(id.slice(4)) - 1]; if (x.p === 'cre') { x.confianca = 0; x.fim = ev.instante; } } // revisão de crença
    }
  }
  function confirmarEvento(ev) {
    ev.id = 'ev_' + String(++nEv).padStart(6, '0'); ev.seq = nEv; // ID e sequência só no histórico confirmado: sem buracos
    if (ev.violacoes) violacoes.push({ evento: ev.id, tipo: ev.tipo, falhas: ev.violacoes, instante: ev.instante });
    log.push(congelar(ev)); aplicarEvento(E, ev); grafo(ev);
    if (log.length % intervaloSnapshot === 0) snapshots.push({ seq: ev.seq, E: structuredClone(E) });
  }

  /**
   * Registra um acontecimento. papeis: { agente, paciente, objeto, local, fato, falso, objetivo, resultado, delta… } com
   * chaves externas ('G', nome do lugar…) — o núcleo troca por IDs. transacional: espera a frase ser aceita.
   */
  function emitir(tipo, papeis0 = {}, { causas = [], testemunhas = [], intencao = null, fonte = null, transacional = false, campo = null } = {}) {
    const regra = ACOES[tipo] || { pre: [], efe: [] };
    const papeis = {};
    for (const [k, v] of Object.entries(papeis0)) {
      if (v == null) continue;
      papeis[k] = ['agente', 'paciente'].includes(k) ? pers(v) : k === 'local' ? entidade('lugar:' + v, { classe: 'lugar', nome: v }) : k === 'objeto' && typeof v === 'object' ? (papeis.local = entidade('lugar:' + v.lugar, { classe: 'lugar', nome: v.lugar }), entidade(`obj:${v.lugar}#${v.nome}`, { classe: 'objeto', nome: v.nome, prototipo: v.nome })) : k === 'objetivo' && typeof v === 'object' ? entidade('obj_' + v.id, { classe: 'objetivo', nome: v.descricao, tipoObjetivo: v.tipo || 'objetivo', dono: v.dono ? pers(v.dono) : null }) : v;
    }
    const ev = { id: null, seq: null, tipo, agente: papeis.agente || null, papeis, local: papeis.local || E.local[papeis.agente] || null, instante: { ...instanteAtual },
      precondicoes: regra.pre.map((c) => ({ ...c, sujeito: resolver(c.sujeito, papeis), objeto: resolver(c.objeto, papeis) })),
      efeitos: regra.efe.map((c) => ({ ...c, sujeito: resolver(c.sujeito, papeis), objeto: resolver(c.objeto, papeis), valor: resolver(c.valor, papeis), ...(campo ? { campo } : {}) })),
      causas: causas.filter(Boolean), testemunhas: testemunhas.map(pers).filter(Boolean), intencao, fonte };
    const falhas = regra.pre.filter((c) => !checar(c, papeis)).map((c) => c.tipo);
    if (falhas.length) ev.violacoes = falhas;
    if (transacional) { pend.push(ev); return null; }
    confirmarEvento(ev); return ev.id;
  }
  const confirmar = () => { for (const ev of pend) confirmarEvento(ev); pend = []; };
  const descartar = () => { pend = []; };
  /** Restrição obrigatória (49): a frase candidata produziu evento que viola pré-condição? */
  // restrição obrigatória: morto não age, curar quem não está ferido; posse de outro fica como aviso (a cena já controla a posse local)
  const DURAS = new Set(['vivo', 'ferido']);
  const pendenteViolado = () => pend.find((ev) => ev.violacoes?.some((v) => DURAS.has(v))) || null;

  /** Seção 8: reconstrói a projeção até uma sequência, a partir do snapshot anterior. */
  function reconstruir(ateSeq = Infinity) {
    const snap = [...snapshots].reverse().find((s) => s.seq <= ateSeq) || snapshots[0];
    const R = structuredClone(snap.E);
    for (const ev of log) if (ev.seq > snap.seq && ev.seq <= ateSeq) aplicarEvento(R, ev);
    return R;
  }

  // ───────── consultas ─────────
  const nomeDe = (id) => entidades.get(id)?.nome || id;
  const acharEnt = (txt, classe) => { const t = String(txt).toLowerCase(); return [...entidades.values()].filter((e) => (!classe || e.classe === classe) && (e.nome.toLowerCase().includes(t) || e.apelidos.some((a) => a.toLowerCase().includes(t)))); };
  const consultas = {
    quemPossui: (obj) => acharEnt(obj, 'objeto').filter((e) => E.posse[e.id]).map((e) => ({ objeto: e.nome, onde: e.chave.split(':')[1].split('#')[0], dono: nomeDe(E.posse[e.id]) })),
    quemSabe: (fato) => Object.entries(E.saber).filter(([f]) => f.toLowerCase().includes(String(fato).toLowerCase())).map(([f, q]) => ({ fato: f, sabem: q.map(nomeDe), creemNaMentira: (E.cre[f] || []).map(nomeDe) })),
    ondeEstava: (pessoa, cap) => { const id = acharEnt(pessoa, 'personagem')[0]?.id; if (!id) return null; let onde = null; for (const r of relacoes) if (r.s === id && r.p === 'esta_em' && r.inicio.cap <= cap) onde = r; return onde ? { pessoa: nomeDe(id), lugar: nomeDe(onde.o), desde: onde.inicio } : null; },
    porQue: (evId, prof = 4) => { const cad = []; let fila = [evId]; const visto = new Set(); while (fila.length && cad.length < 20 && prof-- > 0) { const prox = []; for (const id of fila) { if (visto.has(id)) continue; visto.add(id); const ev = log.find((x) => x.id === id); if (!ev) continue; cad.push({ id: ev.id, tipo: ev.tipo, cap: ev.instante.cap, intencao: ev.intencao, fonte: ev.fonte }); prox.push(...ev.causas); } fila = prox; } return cad; },
    promessasPendentes: () => Object.entries(E.objetivos).filter(([id, est]) => !['concluido', 'frustrado', 'abandonado', 'cancelado', 'cumprido'].includes(est) && entidades.get(id)?.tipoObjetivo === 'promessa').map(([id]) => nomeDe(id)),
    objetivosAtivos: (dono = null) => Object.entries(E.objetivos).filter(([id, est]) => !['concluido', 'frustrado', 'abandonado', 'cancelado', 'cumprido'].includes(est) && (!dono || entidades.get(id)?.dono === dono)).map(([id]) => ({ objetivo: nomeDe(id), tipo: entidades.get(id)?.tipoObjetivo })),
    dependentesDe: (fato) => log.filter((ev) => ev.papeis.fato && String(ev.papeis.fato).includes(fato)).map((ev) => ({ id: ev.id, tipo: ev.tipo, cap: ev.instante.cap })),
    historico: (nome) => { const ids = new Set(acharEnt(nome).map((e) => e.id)); return log.filter((ev) => Object.values(ev.papeis).some((v) => ids.has(v))).slice(-40).map((ev) => ({ id: ev.id, tipo: ev.tipo, cap: ev.instante.cap })); },
  };

  return {
    entidadePorId: (id) => entidades.get(id), pendenteViolado, entidade, pers, emitir, confirmar, descartar, reconstruir, consultas,
    get estado() { return E; }, get eventos() { return log; }, get relacoes() { return relacoes; }, get violacoes() { return violacoes; },
    definirInstante(i) { instanteAtual = { ...instanteAtual, ...i }; },
    ultimo: () => log[log.length - 1]?.id || null,
    exportar() {
      const porTipo = {}; for (const ev of log) porTipo[ev.tipo] = (porTipo[ev.tipo] || 0) + 1;
      const porClasse = {}; for (const e of entidades.values()) porClasse[e.classe] = (porClasse[e.classe] || 0) + 1;
      return { entidades: entidades.size, porClasse, eventos: log.length, porTipo, relacoes: relacoes.length, relacoesAbertas: relacoes.filter((r) => !r.fim).length, snapshots: snapshots.length, violacoes: violacoes.length, violacoesPorTipo: violacoes.reduce((a, v) => { for (const f of v.falhas) a[f] = (a[f] || 0) + 1; return a; }, {}), exemplosViolacao: violacoes.slice(0, 8),
        ultimosEventos: log.slice(-25).map((ev) => ({ id: ev.id, tipo: ev.tipo, cap: ev.instante.cap, agente: nomeDe(ev.agente), papeis: Object.fromEntries(Object.entries(ev.papeis).map(([k, v]) => [k, typeof v === 'string' && v.startsWith('ent_') ? nomeDe(v) : v])), causas: ev.causas, intencao: ev.intencao })) };
    },
  };
}

/** Perguntas em português sobre o núcleo de uma obra (obra.nucleoAPI). */
export function consultarNucleo(N, pergunta) {
  if (!N) return ['núcleo indisponível'];
  const q = String(pergunta || '').toLowerCase().trim().replace(/\?$/, '');
  const C = N.consultas; let m;
  const lista = (r, f) => (r && r.length ? r.map(f) : ['nada registrado']);
  if ((m = q.match(/^quem (tem|possui|está com|esta com) (o |a |os |as )?(.+)$/))) return lista(C.quemPossui(m[3]), (x) => `${x.objeto} (${x.onde}): com ${x.dono}`);
  if ((m = q.match(/^quem sabe (de |do |da |sobre )?(.+)$/))) return lista(C.quemSabe(m[2]), (x) => `${x.fato}: sabem ${x.sabem.join(', ') || 'ninguém'}${x.creemNaMentira.length ? `; acreditam numa mentira: ${x.creemNaMentira.join(', ')}` : ''}`);
  if ((m = q.match(/^onde estava (o |a )?(.+?) no cap[ií]tulo (\d+)$/))) { const r = C.ondeEstava(m[2], +m[3]); return r ? [`${r.pessoa}: ${r.lugar} (desde o capítulo ${r.desde.cap}, dia ${r.desde.dia})`] : ['sem registro']; }
  if (/^(promessas|promessas pendentes)$/.test(q)) return lista(C.promessasPendentes(), (x) => x);
  if ((m = q.match(/^objetivos( de (.+))?$/))) { return lista(C.objetivosAtivos(m[2] ? [...N.eventos].find((ev) => ev.agente && N.entidadePorId(ev.agente)?.nome.toLowerCase().includes(m[2]))?.agente : null), (x) => `${x.objetivo} (${x.tipo})`); }
  if ((m = q.match(/^(hist[oó]rico|o que aconteceu com) (de |do |da )?(o |a )?(.+)$/))) return lista(C.historico(m[4]), (x) => `${x.id} · cap. ${x.cap} · ${x.tipo}`);
  if ((m = q.match(/^por que (.+)$/))) { const alvo = m[1]; const cands = [...N.eventos].reverse(); const ev = cands.find((e) => e.causas.length && (e.intencao?.toLowerCase().includes(alvo) || Object.values(e.papeis).some((v) => String(N.entidadePorId(v)?.nome || v).toLowerCase().includes(alvo)))) || cands.find((e) => e.intencao?.toLowerCase().includes(alvo) || Object.values(e.papeis).some((v) => String(N.entidadePorId(v)?.nome || v).toLowerCase().includes(alvo))); return ev ? C.porQue(ev.id).map((x) => `${x.id} · cap. ${x.cap} · ${x.tipo}${x.intencao ? ' — ' + x.intencao : ''}`) : ['sem registro']; }
  return ['perguntas: quem tem X · quem sabe X · onde estava X no capítulo N · promessas · objetivos de X · histórico de X · por que X'];
}
