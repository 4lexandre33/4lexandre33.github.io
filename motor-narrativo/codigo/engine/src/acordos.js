/**
 * Acordos como entidade do núcleo (seção 148, P18-E-01).
 *
 * Um acordo é uma entidade de classe 'acordo' com estado próprio em E.acordos[id]:
 *   partes (entidades), prestações (quem deve o quê a quem, feita ou não, em que evento), contrapartidas (as prestações
 *   da outra parte), prazo (capítulo), garantias, testemunhas (quem viu fazer o acordo) e estado:
 *   proposto → aceito → em_curso → cumprido, ou quebrado, renegociado (volta a valer com termos novos) ou vencido.
 * Toda mudança vem de um evento do núcleo (os operadores abaixo, com o efeito 'acordo'), e o histórico do acordo guarda
 * o estado, o capítulo, o evento, quem fez e o motivo. Transição inválida não muda nada e fica no histórico como recusa.
 *
 * Pendência: o acordo aceito e ainda não resolvido é uma pendência das partes. `criarPendenciasDeAcordo(N, MEM)` grava
 * na memória de cada parte um episódio pendente (o canal obrigatório da memória o devolve em toda consulta, seja qual
 * for o ranking) e o resolve quando o acordo é cumprido, quebrado ou vence.
 * Módulo sem estado: o estado do acordo mora no núcleo; o elo com a memória mora na instância criada.
 */

export const ESTADOS_ACORDO = Object.freeze(['proposto', 'aceito', 'em_curso', 'cumprido', 'quebrado', 'renegociado', 'vencido', 'recusado']);
export const ACORDO_FINAIS = Object.freeze(['cumprido', 'quebrado', 'vencido', 'recusado']);
export const ACORDO_VIGENTES = Object.freeze(['aceito', 'em_curso', 'renegociado']);
/** De que estado cada operação pode partir. */
const DE = { aceitar: ['proposto'], cumprir: ACORDO_VIGENTES, quebrar: ACORDO_VIGENTES, renegociar: ['proposto', ...ACORDO_VIGENTES], vencer: ACORDO_VIGENTES, recusar: ['proposto'], garantir: ['proposto', ...ACORDO_VIGENTES], aderir: ['proposto', ...ACORDO_VIGENTES] };

/** Operadores do núcleo (registrados junto com as ações). Papéis: acordo, agente, destinatario/paciente, prestacao, contrapartida, prazo, garantia, motivo. */
export const ACOES_ACORDO = {
  propor_acordo: { pre: [{ tipo: 'vivo', sujeito: '$agente' }], efe: [{ tipo: 'acordo', objeto: 'propor' }] },
  aceitar_acordo: { pre: [{ tipo: 'vivo', sujeito: '$agente' }, { tipo: 'parte_acordo', sujeito: '$agente', objeto: '$acordo' }, { tipo: 'acordo_estado', objeto: '$acordo', valor: 'proposto' }], efe: [{ tipo: 'acordo', objeto: 'aceitar' }] },
  aderir_acordo: { pre: [{ tipo: 'vivo', sujeito: '$paciente' }], efe: [{ tipo: 'acordo', objeto: 'aderir' }] },
  dar_garantia: { pre: [{ tipo: 'parte_acordo', sujeito: '$agente', objeto: '$acordo' }], efe: [{ tipo: 'acordo', objeto: 'garantir' }] },
  cumprir_prestacao: { pre: [{ tipo: 'parte_acordo', sujeito: '$agente', objeto: '$acordo' }, { tipo: 'acordo_estado', objeto: '$acordo', valor: 'vigente' }], efe: [{ tipo: 'acordo', objeto: 'cumprir' }] },
  quebrar_acordo: { pre: [{ tipo: 'parte_acordo', sujeito: '$agente', objeto: '$acordo' }, { tipo: 'acordo_estado', objeto: '$acordo', valor: 'vigente' }], efe: [{ tipo: 'acordo', objeto: 'quebrar' }, { tipo: 'sabe', sujeito: '$agente', objeto: '$fato' }] }, // P18-E-04: a quebra é um fato (quem viu passa a saber)
  renegociar_acordo: { pre: [{ tipo: 'parte_acordo', sujeito: '$agente', objeto: '$acordo' }], efe: [{ tipo: 'acordo', objeto: 'renegociar' }] },
  vencer_acordo: { pre: [{ tipo: 'acordo_estado', objeto: '$acordo', valor: 'vigente' }], efe: [{ tipo: 'acordo', objeto: 'vencer' }] },
  recusar_acordo: { pre: [{ tipo: 'parte_acordo', sujeito: '$agente', objeto: '$acordo' }, { tipo: 'acordo_estado', objeto: '$acordo', valor: 'proposto' }], efe: [{ tipo: 'acordo', objeto: 'recusar' }] }, // P18-E-03: sem acordo
};

const num = (x, d) => (x == null || x === '' || !Number.isFinite(Number(x)) ? d : Number(x));
const r3 = (x) => +x.toFixed(3);
const parte = (a, id) => !!a && a.partes.includes(id);
const vivo = (estado) => ACORDO_VIGENTES.includes(estado);

/** Aplica uma operação de acordo ao estado (chamado pelo núcleo, no efeito 'acordo'). */
export function aplicarAcordo(E, op, p, ev) {
  const A = (E.acordos ||= {}); const cap = ev.instante?.cap ?? null; const id = p.acordo; if (!id) return;
  const marcar = (a, estado, extra = {}) => { a.historico.push({ estado, cap, evento: ev.id ?? null, por: p.agente ?? null, motivo: p.motivo ?? null, ...extra }); if (a.historico.length > 30) a.historico.splice(1, 1); if (estado !== a.estado && ESTADOS_ACORDO.includes(estado)) a.estado = estado; };
  if (op === 'propor') {
    if (A[id] && !ACORDO_FINAIS.includes(A[id].estado)) return; // já existe e vale
    const partes = [p.agente, p.destinatario ?? p.paciente].filter(Boolean);
    A[id] = { id, partes, proponente: p.agente, prestacoes: [], prazo: p.prazo != null ? Number(p.prazo) : null, garantias: [], testemunhas: [...new Set(ev.testemunhas || [])], estado: 'proposto', desde: cap, historico: [] };
    if (p.prestacao) A[id].prestacoes.push({ de: p.agente, para: partes[1] ?? null, oque: String(p.prestacao), feita: false, em: null, valor: num(p.valor, 0.5) });
    if (p.contrapartida && partes[1]) A[id].prestacoes.push({ de: partes[1], para: p.agente, oque: String(p.contrapartida), feita: false, em: null, contrapartida: true, valor: num(p.preco, 0.5) });
    if (p.garantia) A[id].garantias.push({ de: p.agente, oque: String(p.garantia) });
    A[id].ofertas = [{ rodada: 1, quem: p.agente, valor: num(p.valor, 0.5), preco: num(p.preco, 0.5), cap, evento: ev.id ?? null, motivo: p.motivo ?? null }];
    marcar(A[id], 'proposto'); return;
  }
  const a = A[id]; if (!a) return;
  if (DE[op] && !DE[op].includes(a.estado)) { a.historico.push({ estado: a.estado, cap, evento: ev.id ?? null, por: p.agente ?? null, recusado: op, motivo: `não dá para ${op} um acordo ${a.estado}` }); return; }
  for (const t of ev.testemunhas || []) if (!a.testemunhas.includes(t)) a.testemunhas.push(t);
  switch (op) {
    case 'aderir': { const q = p.paciente; if (q && !a.partes.includes(q)) { a.partes.push(q); if (p.prestacao) a.prestacoes.push({ de: q, para: p.destinatario ?? a.proponente, oque: String(p.prestacao), feita: false, em: null }); } marcar(a, a.estado, { aderiu: q }); break; }
    case 'aceitar': marcar(a, 'aceito'); break;
    case 'garantir': a.garantias.push({ de: p.agente, oque: String(p.garantia ?? 'a palavra') }); marcar(a, a.estado, { garantia: String(p.garantia ?? 'a palavra') }); break;
    case 'cumprir': {
      const x = a.prestacoes.find((y) => y.de === p.agente && !y.feita && (!p.prestacao || y.oque === String(p.prestacao)));
      if (x) { x.feita = true; x.em = ev.id ?? null; x.cap = cap; }
      marcar(a, a.prestacoes.length && a.prestacoes.every((y) => y.feita) ? 'cumprido' : 'em_curso', { prestacao: x?.oque ?? null }); break;
    }
    case 'quebrar': a.quebradoPor = p.agente ?? null; marcar(a, 'quebrado'); break;
    case 'renegociar': {
      const antes = { prazo: a.prazo, prestacoes: a.prestacoes.map((y) => ({ ...y })) };
      if (p.prazo != null) a.prazo = Number(p.prazo);
      if (p.preco != null || p.valor != null) { for (const y of a.prestacoes) { if (y.feita) continue; if (p.preco != null && y.contrapartida) y.valor = num(p.preco, y.valor); if (p.valor != null && !y.contrapartida) y.valor = num(p.valor, y.valor); } }
      if (a.estado === 'proposto') (a.ofertas ||= []).push({ rodada: (a.ofertas?.length || 0) + 1, quem: p.agente, valor: a.prestacoes.find((y) => !y.contrapartida)?.valor ?? null, preco: a.prestacoes.find((y) => y.contrapartida)?.valor ?? null, cap, evento: ev.id ?? null, motivo: p.motivo ?? null });
      if (p.prestacao) { const x = a.prestacoes.find((y) => y.de === p.agente && !y.feita); if (x) x.oque = String(p.prestacao); else a.prestacoes.push({ de: p.agente, para: a.partes.find((q) => q !== p.agente) ?? null, oque: String(p.prestacao), feita: false, em: null }); }
      if (p.contrapartida) { const outro = a.partes.find((q) => q !== p.agente); const x = a.prestacoes.find((y) => y.de === outro && !y.feita); if (x) x.oque = String(p.contrapartida); else if (outro) a.prestacoes.push({ de: outro, para: p.agente, oque: String(p.contrapartida), feita: false, em: null, contrapartida: true }); }
      marcar(a, a.estado === 'proposto' ? 'proposto' : 'renegociado', { antes }); break;
    }
    case 'vencer': marcar(a, 'vencido'); break;
    case 'recusar': marcar(a, 'recusado'); break;
  }
}

/** Condições novas: 'parte_acordo' (sujeito é parte do acordo) e 'acordo_estado' (valor: um estado, ou 'vigente'). */
export function checarAcordo(E, tipo, s, o, valor) {
  const a = E.acordos?.[o];
  if (tipo === 'parte_acordo') return parte(a, s);
  if (tipo === 'acordo_estado') return !!a && (valor === 'vigente' ? vivo(a.estado) : a.estado === valor);
  return true;
}

/** Retrato de um acordo (nomes em vez de IDs). */
export function acordo(N, chaveOuId) {
  const id = String(chaveOuId).startsWith('ent_') ? chaveOuId : N.acharEntidade?.('acordo:' + chaveOuId) ?? chaveOuId;
  const a = N.estadoInterno.acordos?.[id]; if (!a) return null; const n = (x) => (x == null ? null : N.entidadePorId(x)?.nome ?? x);
  return { id, nome: n(id), partes: a.partes.map(n), proponente: n(a.proponente), prestacoes: a.prestacoes.map((x) => ({ de: n(x.de), para: n(x.para), oque: x.oque, feita: x.feita, cap: x.cap ?? null, contrapartida: !!x.contrapartida, ...(x.valor != null ? { valor: x.valor } : {}) })),
    prazo: a.prazo, garantias: a.garantias.map((g) => ({ de: n(g.de), oque: g.oque })), testemunhas: a.testemunhas.map(n), estado: a.estado, desde: a.desde, quebradoPor: n(a.quebradoPor ?? null), ofertas: (a.ofertas || []).map((o) => ({ ...o, quem: n(o.quem) })), historico: a.historico.map((h) => ({ ...h, por: n(h.por) })) };
}

/** Acordos ainda sem desfecho (aceitos, em curso, renegociados), com o que falta e quanto falta para o prazo. */
export function acordosPendentes(N, { cap = null, de = null } = {}) {
  const out = [];
  for (const [id, a] of Object.entries(N.estadoInterno.acordos || {})) {
    if (!vivo(a.estado)) continue; const quem = de != null ? N.acharEntidade?.('pers:' + de) ?? de : null; if (quem && !a.partes.includes(quem)) continue;
    out.push({ ...acordo(N, id), falta: a.prestacoes.filter((x) => !x.feita).map((x) => ({ de: N.entidadePorId(x.de)?.nome ?? x.de, oque: x.oque })), restam: a.prazo != null && cap != null ? a.prazo - cap : null });
  }
  return out;
}

/** Emite vencer_acordo para cada acordo vigente com o prazo passado. Devolve os eventos. */
export function vencerAcordos(N, cap, { causas = [] } = {}) {
  const out = [];
  for (const [id, a] of Object.entries(N.estadoInterno.acordos || {})) if (vivo(a.estado) && a.prazo != null && cap > a.prazo) { const ev = N.emitir('vencer_acordo', { acordo: id, motivo: `o prazo (capítulo ${a.prazo}) passou sem tudo cumprido` }, { causas, intencao: `o acordo ${N.entidadePorId(id)?.nome ?? id} venceu` }); if (ev) out.push(ev); }
  return out;
}

/**
 * Elo com a memória (canal obrigatório): cada acordo vigente vira um episódio pendente na memória de cada parte; quando
 * o acordo chega a um estado final, a pendência é resolvida. `sincronizar(cap)` olha o núcleo e acerta a memória.
 * `chaveDe(id)` dá o dono na memória (padrão: a chave do personagem sem o prefixo 'pers:').
 */
export function criarPendenciasDeAcordo(N, MEM, { chaveDe = (id) => String(N.entidadePorId(id)?.chave ?? id).replace(/^pers:/, '') } = {}) {
  const gravados = {}; const reg = { gravadas: 0, resolvidas: 0 };
  function sincronizar(cap = null) {
    for (const [id, a] of Object.entries(N.estadoInterno.acordos || {})) {
      const g = (gravados[id] ||= {}); const nome = N.entidadePorId(id)?.nome ?? id;
      if (vivo(a.estado)) for (const p of a.partes) {
        const dono = chaveDe(p); if (g[dono] != null) continue; const outros = a.partes.filter((q) => q !== p).map(chaveDe);
        const deve = a.prestacoes.filter((x) => x.de === p && !x.feita).map((x) => x.oque); const recebe = a.prestacoes.filter((x) => x.para === p && !x.feita).map((x) => x.oque);
        const e = MEM.gravar(dono, { cap: cap ?? a.desde, oque: `acordo ${nome}: ${deve.length ? 'deve ' + deve.join(', ') : 'nada a dar'}${recebe.length ? '; espera ' + recebe.join(', ') : ''}${a.prazo != null ? ` até o capítulo ${a.prazo}` : ''}`, com: outros, tema: 'acordo', resultado: 'pendente', importancia: 0.7, pendente: true, acordo: id });
        g[dono] = e.idx; reg.gravadas++;
      } else if (ACORDO_FINAIS.includes(a.estado)) for (const [dono, idx] of Object.entries(g)) { if (idx == null) continue; if (MEM.resolverPendente(dono, idx)) reg.resolvidas++; g[dono] = null; }
    }
    return { ...reg };
  }
  return { sincronizar, get registro() { return { ...reg }; }, episodios: (id) => ({ ...(gravados[id] || {}) }) };
}

// ───────── P18-E-02 (seção 148): avaliação por valor esperado e reavaliação ─────────

/** Fontes que bastam sozinhas para ajudar sem troca (o "outra fonte basta" da seção 148). */
export const FONTES_SEM_TROCA = Object.freeze(['benevolencia', 'lealdade', 'dever']);

/**
 * Valor esperado de um acordo para uma parte: o que recebe × confiança na outra parte × chance de a outra cumprir,
 * menos o que custa (o que ela mesma dá). `confianca` e `prob` em 0..1.
 */
export function valorEsperado({ recebe = 0, custa = 0, confianca = 0.5, prob = 0.5 } = {}) {
  return r3(num(recebe, 0) * Math.max(0, Math.min(1, num(confianca, 0.5))) * Math.max(0, Math.min(1, num(prob, 0.5))) - num(custa, 0));
}

/**
 * A ajuda B por troca só se compensa (valor esperado > 0), ou se outra fonte basta (benevolência, lealdade ou dever
 * com intensidade ≥ limiar). Devolve { valorEsperado, compensa, porOutraFonte, aceita, explicacao }.
 */
export function avaliarAcordo({ recebe = 0, custa = 0, confianca = 0.5, prob = 0.5, fontes = {}, limiarFonte = 0.5 } = {}) {
  const ve = valorEsperado({ recebe, custa, confianca, prob }); const compensa = ve > 0;
  const outra = FONTES_SEM_TROCA.map((f) => [f, num(fontes[f], 0)]).filter(([, i]) => i >= limiarFonte).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0] || null;
  const conta = `${r3(num(recebe, 0))} × confiança ${r3(num(confianca, 0.5))} × chance ${r3(num(prob, 0.5))} − custo ${r3(num(custa, 0))} = ${ve}`;
  const explicacao = compensa ? `compensa: ${conta}` : outra ? `não compensa (${conta}), mas ${outra[0]} basta (${r3(outra[1])})` : `não compensa: ${conta}, e nenhuma outra fonte basta`;
  return { valorEsperado: ve, compensa, porOutraFonte: compensa ? null : outra?.[0] ?? null, aceita: compensa || !!outra, explicacao };
}

/** Chance de uma parte cumprir, pelo que ela fez nos acordos do núcleo (cumpridos × quebrados), puxada para o prior. */
export function probabilidadeDeCumprir(N, parteId, { prior = 0.6, peso = 2 } = {}) {
  let s = 0, f = 0;
  for (const a of Object.values(N.estadoInterno.acordos || {})) {
    if (!a.partes.includes(parteId)) continue;
    if (a.estado === 'quebrado' && a.quebradoPor === parteId) f++;
    else if (a.prestacoes.some((x) => x.de === parteId && x.feita)) s++;
    else if (a.estado === 'vencido' && a.prestacoes.some((x) => x.de === parteId && !x.feita)) f++;
  }
  return r3((s + prior * peso) / (s + f + peso));
}

/** O que a parte recebe e o que custa num acordo (soma dos valores das prestações ainda não feitas). */
export function termosPara(a, parteId) {
  let recebe = 0, custa = 0;
  for (const x of a.prestacoes) { if (x.feita) continue; if (x.para === parteId) recebe += num(x.valor, 0.5); if (x.de === parteId) custa += num(x.valor, 0.5); }
  return { recebe: r3(recebe), custa: r3(custa) };
}

/**
 * Reavaliação a cada acontecimento relevante. `perfilDe(parteId, outroId)` → { confianca (0..1), fontes { benevolencia,
 * lealdade, dever } } (quem chama sabe ler relações e motivos; o padrão é neutro). `observar()` lê os eventos novos do
 * núcleo; um evento é relevante para um acordo vigente quando envolve uma das partes e mexe no que entra na conta:
 * outra parte quebrou um acordo (chance de cumprir), relação entre as partes mudou (confiança), alguém morreu ou foi
 * ferido, uma prestação foi feita ou o acordo foi renegociado (termos). Cada reavaliação fica registrada com o antes, o
 * depois, o evento e a decisão: manter, ou "deixaria de cumprir" quando o acordo deixou de compensar e nenhuma outra
 * fonte basta (quem decide quebrar é o agente; aqui só se registra).
 */
export function criarAvaliadorDeAcordos(N, { perfilDe = () => ({ confianca: 0.5, fontes: {} }), prior = 0.6 } = {}) {
  let lidos = N.totalEventos(); const ultima = {}; const registro = []; const R = { reavaliacoes: 0, mudaramDeLado: 0, relevantes: 0, ignorados: 0 };
  const nomeDe = (x) => N.entidadePorId(x)?.nome ?? x;
  function avaliar(id, p) {
    const a = N.estadoInterno.acordos?.[id]; const outro = a.partes.find((q) => q !== p); const pf = perfilDe(p, outro) || {};
    return { ...avaliarAcordo({ ...termosPara(a, p), confianca: pf.confianca ?? 0.5, prob: probabilidadeDeCumprir(N, outro, { prior }), fontes: pf.fontes || {} }), outro };
  }
  function relevantePara(ev, a) {
    const env = new Set([ev.agente, ...Object.values(ev.papeis || {}), ...(ev.efeitos || []).flatMap((f) => [f.sujeito, f.objeto])].filter(Boolean));
    if (!a.partes.some((q) => env.has(q))) return null;
    if (ev.tipo === 'quebrar_acordo' && ev.papeis.acordo !== a.id) return `${nomeDe(ev.agente)} quebrou outro acordo`;
    if ((ev.efeitos || []).some((f) => f.tipo === 'relacao' && a.partes.includes(f.sujeito) && a.partes.includes(f.objeto))) return 'a relação entre as partes mudou';
    if ((ev.efeitos || []).some((f) => f.tipo === 'fisico' && a.partes.includes(f.sujeito))) return `${nomeDe((ev.efeitos || []).find((f) => f.tipo === 'fisico').sujeito)} ${(ev.efeitos || []).find((f) => f.tipo === 'fisico').objeto === 'vivo' ? 'morreu' : 'foi ferido'}`;
    if (['cumprir_prestacao', 'renegociar_acordo', 'aderir_acordo', 'dar_garantia'].includes(ev.tipo) && ev.papeis.acordo === a.id) return { cumprir_prestacao: 'uma prestação foi feita', renegociar_acordo: 'os termos mudaram', aderir_acordo: 'entrou mais uma parte', dar_garantia: 'veio uma garantia' }[ev.tipo];
    if (ev.tipo === 'aceitar_acordo' && ev.papeis.acordo === a.id) return 'o acordo foi aceito';
    return null;
  }
  // o ponto de partida: os acordos que já valem quando o avaliador começa
  for (const [id, a] of Object.entries(N.estadoInterno.acordos || {})) if (vivo(a.estado)) for (const p of a.partes) ultima[id + '|' + p] = avaliar(id, p);
  function observar() {
    const novos = N.eventosDesde(lidos); lidos = N.totalEventos(); const out = [];
    for (const ev of novos) {
      let algum = false;
      for (const [id, a] of Object.entries(N.estadoInterno.acordos || {})) {
        if (!vivo(a.estado)) continue; const motivo = relevantePara(ev, a); if (!motivo) continue; algum = true;
        for (const p of a.partes) {
          const k = id + '|' + p; const antes = ultima[k] || null; const depois = avaliar(id, p); ultima[k] = depois; R.reavaliacoes++;
          const mudou = !!antes && antes.aceita !== depois.aceita; if (mudou) R.mudaramDeLado++;
          const r = { cap: ev.instante?.cap ?? null, acordo: nomeDe(id), parte: nomeDe(p), evento: ev.id, motivo, antes: antes ? antes.valorEsperado : null, depois: depois.valorEsperado, aceita: depois.aceita, porOutraFonte: depois.porOutraFonte, decisao: depois.aceita ? 'manter' : 'deixaria de cumprir', explicacao: depois.explicacao, mudou };
          registro.push(r); if (registro.length > 60) registro.shift(); out.push(r);
        }
      }
      if (algum) R.relevantes++; else R.ignorados++;
    }
    return out;
  }
  return { observar, avaliar: (acordoChave, parte) => { const id = String(acordoChave).startsWith('ent_') ? acordoChave : N.acharEntidade('acordo:' + acordoChave); const p = String(parte).startsWith('ent_') ? parte : N.acharEntidade(parte); return avaliar(id, p); }, get registro() { return registro.map((x) => ({ ...x })); }, get contagem() { return { ...R }; } };
}

// ───────── P18-E-03 (seção 148): negociação com propostas, contrapropostas e concessões ─────────

/**
 * Negociação de um termo (o preço: o valor da contrapartida que B dá a A pela prestação de A).
 * Cada lado tem o seu limite (A não aceita menos que `limiteA`; B não paga mais que `limiteB`), mas não conhece o do
 * outro: usa o que ACHA que o outro aceita (`crencaA` = o que A acha que B paga no máximo; `crencaB` = o que B acha que
 * A aceita no mínimo). A abre pedindo o que acha que B aguenta (nunca abaixo do próprio limite); B responde com o que
 * acha que A aceita (nunca acima do próprio). A cada rodada, quem recebe a oferta aceita se ela é tão boa quanto a que
 * faria a seguir; senão concede uma fração da distância até o próprio limite (`concessaoA/B`: quem é impaciente concede
 * mais) e revê a crença sobre o outro pela oferta que ouviu. Quando os dois já estão no limite e as ofertas não se
 * cruzam, não há acordo: as zonas não se cruzam. Tudo emitido no núcleo: a abertura é `propor_acordo`, cada
 * contraproposta e concessão é `renegociar_acordo` (as ofertas ficam no acordo, em sequência), o fim é `aceitar_acordo`
 * ou `recusar_acordo`. Devolve { acordo, ofertas, resultado: 'acordo' | 'sem acordo', preco, zona, motivo }.
 */
export function negociar(N, { acordo: nome, a, b, prestacao, contrapartida, valor = 0.5, limiteA, limiteB, crencaA, crencaB, concessaoA = 0.4, concessaoB = 0.4, rodadas = 8, prazo = null }) {
  const lA = num(limiteA, 0.5), lB = num(limiteB, 0.5); let cA = num(crencaA, lA), cB = num(crencaB, lB);
  const zona = lA <= lB ? [r3(lA), r3(lB)] : null; const ofertas = [];
  let oA = r3(Math.max(lA, cA)); // o que A pede: o que acha que B aguenta, nunca abaixo do próprio limite
  N.emitir('propor_acordo', { agente: a, destinatario: b, acordo: nome, prestacao, contrapartida, valor, preco: oA, prazo, motivo: `abre pelo que acha que ${b} paga (${r3(cA)})` });
  ofertas.push({ rodada: 1, quem: a, oferta: oA, tipo: 'abertura', crenca: r3(cA) });
  let oB = null; let vez = b; let resultado = null; let preco = null;
  for (let r = 2; r <= rodadas * 2 + 1 && !resultado; r++) {
    if (vez === b) {
      let proxima = oB == null ? r3(Math.min(lB, cB)) : r3(Math.min(lB, oB + concessaoB * (lB - oB))); if (lB - proxima < 0.02) proxima = r3(lB);
      if (oA <= proxima || oA <= lB && oB != null && oA - oB < 0.005) { resultado = 'acordo'; preco = oA; N.emitir('aceitar_acordo', { agente: b, acordo: nome }); ofertas.push({ rodada: r, quem: b, oferta: oA, tipo: 'aceite', crenca: r3(cB) }); break; }
      const usadaB = r3(cB); cB = Math.max(cB, Math.min(oA, cB + 0.5 * (oA - cB))); // ouvir A pedir alto puxa a crença sobre o mínimo de A
      if (oB != null && proxima === oB && oA > lB) { resultado = 'sem acordo'; N.emitir('recusar_acordo', { agente: b, acordo: nome, motivo: `${a} não baixa de ${oA} e ${b} não paga mais que ${r3(lB)}` }); ofertas.push({ rodada: r, quem: b, oferta: oB, tipo: 'recusa', crenca: r3(cB) }); break; }
      const tipo = oB == null ? 'contraproposta' : 'concessao'; oB = proxima;
      N.emitir('renegociar_acordo', { agente: b, acordo: nome, preco: oB, motivo: tipo === 'contraproposta' ? `responde pelo que acha que ${a} aceita (${r3(cB)})` : 'cede um pouco' }); ofertas.push({ rodada: r, quem: b, oferta: oB, tipo, crenca: usadaB, crencaDepois: r3(cB) }); vez = a;
    } else {
      let proxima = r3(Math.max(lA, oA - concessaoA * (oA - lA))); if (proxima - lA < 0.02) proxima = r3(lA);
      if (oB >= proxima) { resultado = 'acordo'; preco = oB; N.emitir('renegociar_acordo', { agente: a, acordo: nome, preco: oB, motivo: 'fica com a oferta' }); N.emitir('aceitar_acordo', { agente: a, acordo: nome }); ofertas.push({ rodada: r, quem: a, oferta: oB, tipo: 'aceite', crenca: r3(cA) }); break; }
      const usadaA = r3(cA); cA = Math.min(cA, Math.max(oB, cA - 0.5 * (cA - oB))); // ouvir B oferecer baixo puxa a crença sobre o máximo de B
      if (proxima === oA && oB < lA) { resultado = 'sem acordo'; N.emitir('recusar_acordo', { agente: a, acordo: nome, motivo: `${b} não passa de ${oB} e ${a} não aceita menos que ${r3(lA)}` }); ofertas.push({ rodada: r, quem: a, oferta: oA, tipo: 'recusa', crenca: r3(cA) }); break; }
      oA = proxima; N.emitir('renegociar_acordo', { agente: a, acordo: nome, preco: oA, motivo: 'cede um pouco' }); ofertas.push({ rodada: r, quem: a, oferta: oA, tipo: 'concessao', crenca: usadaA, crencaDepois: r3(cA) }); vez = b;
    }
  }
  if (!resultado) { resultado = 'sem acordo'; N.emitir('recusar_acordo', { agente: vez, acordo: nome, motivo: 'as rodadas acabaram' }); ofertas.push({ rodada: ofertas.length + 1, quem: vez, oferta: vez === a ? oA : oB, tipo: 'recusa', crenca: null }); }
  return { acordo: nome, ofertas, resultado, preco: preco != null ? r3(preco) : null, zona, motivo: resultado === 'acordo' ? `fecharam em ${r3(preco)}` : zona ? 'as rodadas acabaram antes de se encontrarem' : `as zonas não se cruzam (${a} quer ao menos ${r3(lA)}; ${b} paga no máximo ${r3(lB)})` };
}

// ───────── P18-E-04 (seção 148): quebra e traição com consequência ─────────

/** O fato que nasce de quebrar um acordo (o que testemunhas e quem ouvir contar passam a saber). */
export const fatoDaQuebra = (nome) => `quebra do acordo ${nome}`;

/** Quebra um acordo como fato: as testemunhas veem e as outras partes ficam sabendo. Devolve o evento da quebra. */
export function quebrarAcordo(N, { agente, acordo: nome, motivo = null, testemunhas = [], causas = [] }) {
  const fato = fatoDaQuebra(nome);
  const ev = N.emitir('quebrar_acordo', { agente, acordo: nome, motivo, fato }, { testemunhas, causas, intencao: `${agente} quebrou o acordo ${nome}${motivo ? ': ' + motivo : ''}` });
  if (!ev) return null;
  const id = N.acharEntidade('acordo:' + nome); const a = N.estadoInterno.acordos?.[id]; const quem = N.acharEntidade(agente);
  for (const v of a?.partes || []) if (v !== quem) N.emitir('saber', { agente: v, fato }, { causas: [ev], intencao: `${N.entidadePorId(v)?.nome} soube da quebra` });
  return ev;
}

/**
 * Consequências com causa (cada uma é um evento do núcleo com a quebra como causa):
 *  - quem foi lesado (as outras partes) perde confiança em quem quebrou: −3, ou −5 se foi traição (ele já tinha feito a
 *    parte dele, ou havia garantia ou testemunhas do acordo);
 *  - dívida: quem quebrou fica devendo o valor do que recebeu e não pagou (relação 'divida' de quem foi lesado);
 *  - reputação: cada terceiro que SABE da quebra (testemunhas, quem ouviu contar) baixa a reputação de quem quebrou
 *    (−1, ou −2 se foi traição) — e quem fica sabendo depois ajusta quando fica sabendo.
 * `criarConsequenciasDeQuebra(N)` lê os eventos novos (`observar()`) e aplica uma vez por pessoa e quebra.
 */
export function criarConsequenciasDeQuebra(N, { confianca = 3, confiancaTraicao = 5, reputacao = 1, reputacaoTraicao = 2 } = {}) {
  let lidos = N.totalEventos(); const quebras = []; const feitos = new Set(); const registro = [];
  const nomeDe = (x) => N.entidadePorId(x)?.nome ?? x;
  const emitirRel = (de, para, campo, delta, ev, intencao) => { const e = N.emitir('mudar_relacao', { agente: de, paciente: para, delta }, { campo, causas: [ev], intencao }); registro.push({ evento: e, causa: ev, de: nomeDe(de), sobre: nomeDe(para), campo, delta, intencao }); return e; };
  function aplicar(q) {
    const a = N.estadoInterno.acordos?.[q.acordo]; if (!a) return;
    // vítimas: confiança e dívida, uma vez
    for (const v of a.partes) {
      if (v === q.quem || feitos.has(q.ev + '|v|' + v)) continue; feitos.add(q.ev + '|v|' + v);
      emitirRel(v, q.quem, 'confianca', -(q.traicao ? confiancaTraicao : confianca), q.ev, `${nomeDe(v)} deixou de confiar em ${nomeDe(q.quem)}: ${q.traicao ? 'traição' : 'quebrou o acordo'} ${nomeDe(q.acordo)}`);
      const deve = r3(a.prestacoes.filter((x) => x.de === v && x.para === q.quem && x.feita).reduce((t, x) => t + num(x.valor, 0.5), 0) - a.prestacoes.filter((x) => x.de === q.quem && x.para === v && x.feita).reduce((t, x) => t + num(x.valor, 0.5), 0));
      if (deve > 0) emitirRel(v, q.quem, 'divida', deve, q.ev, `${nomeDe(q.quem)} ficou devendo a ${nomeDe(v)} o que recebeu e não pagou (${deve})`);
    }
    // terceiros que sabem: reputação, uma vez cada (quem fica sabendo depois entra quando souber)
    for (const t of N.estadoInterno.saber[q.fato] || []) {
      if (t === q.quem || a.partes.includes(t) || feitos.has(q.ev + '|r|' + t)) continue; feitos.add(q.ev + '|r|' + t);
      emitirRel(t, q.quem, 'reputacao', -(q.traicao ? reputacaoTraicao : reputacao), q.ev, `${nomeDe(t)} soube que ${nomeDe(q.quem)} ${q.traicao ? 'traiu' : 'quebrou'} o acordo ${nomeDe(q.acordo)}`);
    }
  }
  function observar() {
    const novos = N.eventosDesde(lidos); lidos = N.totalEventos(); const antes = registro.length;
    for (const ev of novos) if (ev.tipo === 'quebrar_acordo' && ev.estadoAcao !== 'fracassada') {
      const a = N.estadoInterno.acordos?.[ev.papeis.acordo]; if (!a || a.estado !== 'quebrado') continue;
      const traicao = a.prestacoes.some((x) => x.de !== ev.agente && x.feita) || a.garantias.length > 0 || a.testemunhas.length > 0;
      quebras.push({ ev: ev.id, acordo: ev.papeis.acordo, quem: ev.agente, fato: ev.papeis.fato || fatoDaQuebra(nomeDe(ev.papeis.acordo)), traicao });
    }
    for (const q of quebras) aplicar(q); // as quebras antigas também: alguém pode ter ficado sabendo agora
    lidos = N.totalEventos(); return registro.slice(antes);
  }
  return { observar, get registro() { return registro.map((x) => ({ ...x })); }, get quebras() { return quebras.map((q) => ({ ...q, acordo: nomeDe(q.acordo), quem: nomeDe(q.quem) })); } };
}
