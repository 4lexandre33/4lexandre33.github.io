/**
 * Motor narrativo — MN-N06: inspetor por cena, personagem, objeto, relação e arco, o mesmo para o painel do site e para a
 * CLI. Lê só o registro confirmado (eventos do núcleo, estado atual e arcos exportados) e responde, para o alvo: origem
 * (de onde veio), motivação (por que agiram), desfecho (como está agora), efeitos (o que mudou) e pendências (o que ficou
 * aberto). Duas visões: a do autor vê tudo; a de um personagem só vê os acontecimentos de que participou ou que
 * testemunhou — e o inspetor diz quantos ficaram ocultos, sem revelar quais.
 */
const FINAIS = new Set(['concluido', 'frustrado', 'abandonado', 'impossivel', 'cumpridoPorOutro', 'substituido', 'alterado', 'expirado', 'cancelado', 'cumprido']);
const valores = (e) => Object.values(e.papeis || {}).filter((v) => typeof v === 'string');
const participa = (e, id) => e.agente === id || valores(e).includes(id);
const ve = (e, p) => participa(e, p) || (e.testemunhas || []).includes(p);
const curto = (e, nome) => ({ id: e.id, cap: e.instante?.cap ?? null, cena: e.instante?.cena ?? null, tipo: e.tipo, agente: e.agente ? nome(e.agente) : null, intencao: e.intencao || null });
const descreverEfeito = (f, nome) => `${f.tipo}: ${nome(f.sujeito)}${f.objeto != null ? ' → ' + nome(f.objeto) : ''}${f.campo ? ' (' + f.campo + ')' : ''}${f.valor != null && typeof f.valor !== 'object' ? ' = ' + (typeof f.valor === 'string' ? nome(f.valor) : f.valor) : ''}`;

/**
 * @param N núcleo (API do núcleo: eventos, entidadePorId)
 * @param q { termos?: função que adapta os nomes ao universo (obra.adaptarTermos), tipo: 'cena'|'personagem'|'objeto'|'relacao'|'arco', id (ent_…; 'cap:cena'; 'ent_a|ent_b'; id do arco), visao: 'autor'|'personagem', personagem (ent_…), arcos (exportados) }
 */
export function inspecionar(N, { tipo, id, visao = 'autor', personagem = null, arcos = [], termos = null } = {}) {
  const r = inspecionar0(N, { tipo, id, visao, personagem, arcos }); return typeof termos === 'function' ? termos(r) : r; /* termos: obra.adaptarTermos (nomes no vocabulário do universo) */
}
function inspecionar0(N, { tipo, id, visao, personagem, arcos }) {
  if (!['cena', 'personagem', 'objeto', 'relacao', 'arco'].includes(tipo)) throw new Error(`tipo de inspeção desconhecido: ${tipo}`);
  if (visao === 'personagem' && !personagem) throw new Error('a visão de personagem precisa de um personagem');
  const nome = (x) => (typeof x === 'string' && x.startsWith('ent_') ? N.entidadePorId?.(x)?.nome ?? x : x);
  const todos = [...N.eventos].filter(Boolean); const visivel = (e) => visao === 'autor' || ve(e, personagem);
  let alvo; let evs; let extra = {};
  if (tipo === 'cena') { const [c, s] = String(id).split(':').map(Number); evs = todos.filter((e) => e.instante?.cap === c && e.instante?.cena === s); alvo = { id: `${c}:${s}`, nome: `capítulo ${c}, cena ${s}` }; }
  else if (tipo === 'relacao') { const [a, b] = String(id).split('|'); evs = todos.filter((e) => (e.tipo === 'mudar_relacao' || (e.efeitos || []).some((f) => f.tipo === 'relacao')) && ((participa(e, a) && participa(e, b)))); alvo = { id: `${a}|${b}`, nome: `${nome(a)} e ${nome(b)}` }; extra = { a, b }; }
  else if (tipo === 'arco') { const A = arcos.find((x) => x.id === id || x.objetivo === id); if (!A) throw new Error(`arco não encontrado: ${id}`); const gid = A.objetivo ?? String(A.id).replace(/^arco:/, ''); /* o arco aponta o objetivo do enredo (o1); no núcleo ele é a entidade de chave obj_o1 */ const oid = todos.find((e) => e.tipo === 'objetivo' && (e.papeis?.objetivo === gid || N.entidadePorId?.(e.papeis?.objetivo)?.chave === 'obj_' + gid))?.papeis?.objetivo;
    evs = todos.filter((e) => e.tipo === 'objetivo' && oid && e.papeis?.objetivo === oid || (oid && valores(e).includes(oid) && e.tipo !== 'objetivo')); alvo = { id: A.id, nome: A.titulo, dono: A.dono }; extra = { A }; }
  else { const ent = N.entidadePorId?.(id); if (!ent) throw new Error(`entidade não encontrada: ${id}`); evs = todos.filter((e) => participa(e, id)); alvo = { id, nome: ent.nome, classe: ent.classe }; extra = { ent }; }
  const vis = evs.filter(visivel); const ocultos = evs.length - vis.length;
  if (visao === 'personagem' && !vis.length && tipo !== 'personagem') return { tipo, alvo, visao, personagem: nome(personagem), conhecido: false, ocultos, mensagem: `${nome(personagem)} não presenciou nada sobre isto` };
  /* origem: o primeiro acontecimento visível e, se ele tem causas, de onde elas vêm (só as que a visão permite ver) */
  const pri = vis[0]; const porId = new Map(todos.map((e) => [e.id, e]));
  const causasFora = [...new Set(vis.flatMap((e) => (e.causas || []).map((c) => (typeof c === 'string' ? c : c.id))))].map((c) => porId.get(c)).filter((e) => e && !evs.includes(e) && visivel(e));
  const origem = { primeiro: pri ? curto(pri, nome) : null, causas: causasFora.slice(0, 8).map((e) => curto(e, nome)), ...(extra.ent?.criadoEm ? { criadoEm: extra.ent.criadoEm, ...(extra.ent.lugarInicial ? { lugarInicial: extra.ent.lugarInicial } : {}) } : {}), ...(extra.A ? { abertoEm: extra.A.abertoEm, causa: extra.A.historico?.[0]?.causa ?? null } : {}) };
  /* motivação: intenções declaradas nos acontecimentos e os objetivos que elas servem */
  const contagem = new Map(); for (const e of vis) if (e.intencao) contagem.set(e.intencao, (contagem.get(e.intencao) || 0) + 1);
  const objetivos = [...new Map(vis.filter((e) => e.tipo === 'objetivo').map((e) => [e.papeis?.objetivo, { objetivo: nome(e.papeis?.objetivo), dono: nome(e.agente), estado: e.papeis?.estado, motivo: e.intencao || null }])).values()];
  const motivacao = { intencoes: [...contagem].sort((x, y) => y[1] - x[1]).slice(0, 6).map(([t, n]) => ({ intencao: t, vezes: n })), objetivos: objetivos.slice(0, 8), ...(extra.A ? { pergunta: extra.A.pergunta ?? null, dono: extra.A.dono } : {}) };
  /* desfecho: estado atual do alvo */
  const ult = vis.at(-1); let desfecho;
  if (tipo === 'cena') { const r = vis.filter((e) => e.tipo === 'resolver_cena' || e.tipo === 'consequencia').at(-1); desfecho = { resultado: r?.papeis?.resultado ?? null, ultimo: ult ? curto(ult, nome) : null }; }
  else if (tipo === 'relacao') { const atual = {}; for (const e of vis) for (const f of e.efeitos || []) if (f.tipo === 'relacao' && f.sujeito === extra.a) atual[f.campo || 'valor'] = f.valor; desfecho = { valores: atual, ultimo: ult ? curto(ult, nome) : null }; }
  else if (tipo === 'arco') desfecho = { estado: extra.A.estado, fase: extra.A.fase, fechadoEm: extra.A.fechadoEm ?? null };
  else if (tipo === 'objeto') { let dono = null, local = extra.ent.local ?? null; for (const e of vis) for (const f of e.efeitos || []) if (f.sujeito === id && f.tipo === 'dono') { dono = f.objeto; if (f.valor) local = f.valor; } desfecho = { dono: nome(dono), local: nome(local), ultimo: ult ? curto(ult, nome) : null }; }
  else { const r = N.retrato?.([id])?.personagens?.[0] || null; desfecho = visao === 'autor' || personagem === id ? { lugar: r?.lugar ?? null, vivo: r?.vivo ?? null, ferido: r?.ferido ?? null, carrega: r?.carrega ?? [] } : { ultimoVisto: ult ? curto(ult, nome) : null }; }
  /* efeitos: o que os acontecimentos visíveis mudaram, por tipo, com exemplos */
  const porTipo = {}; const exemplos = []; for (const e of vis) for (const f of e.efeitos || []) { porTipo[f.tipo] = (porTipo[f.tipo] || 0) + 1; if (exemplos.length < 8) exemplos.push({ evento: e.id, cap: e.instante?.cap, efeito: descreverEfeito(f, nome) }); }
  /* pendências: objetivos que os acontecimentos tocam e ainda não fecharam; perguntas abertas do arco */
  const ultimoEstado = new Map(); for (const e of todos) if (e.tipo === 'objetivo' && e.papeis?.objetivo) ultimoEstado.set(e.papeis.objetivo, { estado: e.papeis.estado, dono: e.agente, cap: e.instante?.cap });
  const tocados = new Set(vis.flatMap((e) => (e.tipo === 'objetivo' ? [e.papeis?.objetivo] : valores(e).filter((v) => ultimoEstado.has(v))))); if (tipo === 'personagem') for (const [g, x] of ultimoEstado) if (x.dono === id) tocados.add(g);
  const pendencias = [...tocados].filter((g) => g && ultimoEstado.has(g) && !FINAIS.has(ultimoEstado.get(g).estado)).filter((g) => visao === 'autor' || todos.some((e) => e.tipo === 'objetivo' && e.papeis?.objetivo === g && ve(e, personagem)))
    .map((g) => ({ objetivo: nome(g), dono: nome(ultimoEstado.get(g).dono), estado: ultimoEstado.get(g).estado, desde: ultimoEstado.get(g).cap }));
  if (extra.A) for (const q of extra.A.perguntas || []) pendencias.push({ pergunta: q.pergunta, desde: q.desde ?? null });
  return { tipo, alvo, visao, ...(visao === 'personagem' ? { personagem: nome(personagem), conhecido: true } : {}), eventos: vis.length, ocultos, origem, motivacao, desfecho, efeitos: { porTipo, exemplos }, pendencias };
}

/** Texto curto (CLI e painel) das cinco respostas. */
export function inspecaoEmLinhas(r) {
  if (r.conhecido === false) return [`${r.alvo.nome} — visão de ${r.personagem}: ${r.mensagem}${r.ocultos ? ` (${r.ocultos} acontecimento(s) fora da visão)` : ''}`];
  const L = [`${r.alvo.nome} (${r.tipo}) — visão ${r.visao === 'autor' ? 'do autor' : 'de ' + r.personagem}: ${r.eventos} acontecimento(s)${r.ocultos ? `, ${r.ocultos} fora da visão` : ''}`];
  const o = r.origem; L.push(`Origem: ${o.primeiro ? `cap. ${o.primeiro.cap}, ${o.primeiro.tipo}${o.primeiro.agente ? ' de ' + o.primeiro.agente : ''}` : '—'}${o.causa ? ` (${o.causa})` : ''}${o.causas.length ? `; vem de ${o.causas.map((c) => `${c.tipo} no cap. ${c.cap}`).join(', ')}` : ''}`);
  L.push(`Motivação: ${[...r.motivacao.intencoes.map((x) => x.intencao), ...r.motivacao.objetivos.map((x) => `${x.dono} quer ${x.objetivo}`)].slice(0, 5).join('; ') || '—'}${r.motivacao.pergunta ? ` · pergunta: ${r.motivacao.pergunta}` : ''}`);
  L.push(`Desfecho: ${Object.entries(r.desfecho).filter(([, v]) => v != null && !(Array.isArray(v) && !v.length)).map(([k, v]) => `${k}: ${typeof v === 'object' ? (Array.isArray(v) ? v.join(', ') : v.tipo ? `${v.tipo} no cap. ${v.cap}` : JSON.stringify(v)) : v}`).join(' · ') || '—'}`);
  L.push(`Efeitos: ${Object.entries(r.efeitos.porTipo).map(([k, n]) => `${k} ×${n}`).join(', ') || 'nenhum'}`);
  L.push(`Pendências: ${r.pendencias.map((p) => (p.pergunta ? `pergunta "${p.pergunta}"` : `${p.dono}: ${p.objetivo} (${p.estado})`)).join('; ') || 'nenhuma'}`);
  return L;
}
