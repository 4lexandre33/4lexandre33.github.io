/**
 * Motor narrativo — v4.30 · P04-C: consolidação em níveis (cena → capítulo → arco → saga → obra).
 *
 * O resumo de cena e o de capítulo saem do histórico do núcleo em quatro partes, e cada item aponta o evento de onde veio:
 *  - acontecimentos: o que aconteceu de importante (desfechos, ferimentos, mortes, mentiras, escolhas, consequências…);
 *  - mudanças: o que mudou no mundo (corpo, posse, lugar, relação, objetivo, estado de coisas);
 *  - conhecimentos: quem passou a saber ou a crer em quê, e por qual evento;
 *  - pendências: promessas, prazos e segredos abertos ou fechados ali.
 * Os níveis de cima (arco, saga, obra) são feitos SÓ dos resumos de baixo — nunca relendo o histórico — e guardam as
 * referências: cada item continua com o evento original, e o resumo diz de quais resumos de baixo foi feito.
 * O resumo é índice e leitura rápida, não fonte de verdade: as consultas de continuidade continuam no núcleo (P04-C-03).
 */

const ACONTECIMENTOS = new Set(['resolver_cena', 'consequencia', 'ferir', 'curar', 'morrer', 'mentir', 'desmentir', 'interferir', 'escolher', 'agir_fora_de_cena', 'destruir', 'emprestar', 'devolver', 'transferir_propriedade', 'guardar_segredo', 'evidencia_contraria']);
const PESO = { morrer: 5, resolver_cena: 4, consequencia: 3, ferir: 3, mentir: 3, desmentir: 3, destruir: 3, interferir: 2, escolher: 2, guardar_segredo: 2, curar: 2, evidencia_contraria: 2, agir_fora_de_cena: 1, emprestar: 1, devolver: 1, transferir_propriedade: 1 };
const MUDANCAS = new Set(['fisico', 'dono', 'esta_em', 'relacao', 'objetivo', 'estado', 'destruido', 'proprietario', 'contido']);
const FINAIS = new Set(['concluido', 'cumprido', 'frustrado', 'abandonado', 'cancelado', 'impossivel', 'cumpridoPorOutro', 'substituido', 'alterado', 'expirado']);

function nomeador(N) { return (x) => (typeof x === 'string' && x.startsWith('ent_') ? N.entidadePorId?.(x)?.nome ?? x : x ?? null); }

/** Resumo estruturado de uma lista de eventos (uma cena, um capítulo). */
export function resumirEventos(N, evs, extra = {}) {
  const nome = nomeador(N); const E = N.estadoInterno || N.estado || {};
  const acontecimentos = [], mudancas = [], conhecimentos = [], abertas = [], fechadas = [];
  for (const e of evs) {
    if (ACONTECIMENTOS.has(e.tipo)) acontecimentos.push({ evento: e.id, tipo: e.tipo, quem: nome(e.agente), alvo: nome(e.papeis?.paciente ?? e.papeis?.objeto ?? null), descricao: e.intencao || null, resultado: e.papeis?.resultado ?? null, peso: PESO[e.tipo] || 1 });
    for (const f of e.efeitos || []) {
      if (MUDANCAS.has(f.tipo)) mudancas.push({ evento: e.id, tipo: f.tipo, sujeito: nome(f.sujeito), atributo: typeof f.objeto === 'string' && !f.objeto.startsWith('ent_') ? f.objeto : null, valor: f.tipo === 'relacao' ? (e.papeis?.delta ?? f.valor ?? null) : typeof f.objeto === 'string' && f.objeto.startsWith('ent_') ? nome(f.objeto) : (f.valor ?? null) });
      if (['sabe', 'cre', 'refuta'].includes(f.tipo)) conhecimentos.push({ evento: e.id, quem: nome(f.sujeito), fato: String(f.objeto), modo: f.tipo === 'sabe' ? 'sabe' : f.tipo === 'cre' ? 'crê' : 'deixou de crer', como: e.tipo });
    }
    // testemunhas que aprendem pelo evento (o núcleo infere; o resumo registra de onde veio)
    if (e.papeis?.fato && e.observavel !== 'oculto' && e.tipo !== 'mentir') for (const t of e.testemunhas || []) conhecimentos.push({ evento: e.id, quem: nome(t), fato: String(e.papeis.fato), modo: 'sabe', como: 'testemunhou' });
    // pendências: promessa (objetivo do tipo promessa), prazo e segredo — abertas e fechadas, com o evento
    if (e.tipo === 'objetivo' && N.entidadePorId?.(e.papeis?.objetivo)?.tipoObjetivo === 'promessa') {
      const k = 'promessa:' + e.papeis.objetivo; const item = { chave: k, tipo: 'promessa', descricao: nome(e.papeis.objetivo), evento: e.id, estado: e.papeis.estado };
      (FINAIS.has(e.papeis.estado) ? fechadas : abertas).push(item);
    }
    if (e.tipo === 'definir_prazo') abertas.push({ chave: 'prazo:' + e.papeis.prazo, tipo: 'prazo', descricao: e.papeis.descricao || e.papeis.prazo, evento: e.id, estado: 'aberto' });
    if (['cumprir_prazo', 'prazo_vencido'].includes(e.tipo)) fechadas.push({ chave: 'prazo:' + e.papeis.prazo, tipo: 'prazo', descricao: e.papeis.prazo, evento: e.id, estado: e.tipo === 'cumprir_prazo' ? 'cumprido' : 'vencido' });
    if (e.tipo === 'guardar_segredo') abertas.push({ chave: 'segredo:' + e.papeis.fato, tipo: 'segredo', descricao: e.papeis.fato, evento: e.id, estado: 'guardado' });
    for (const f of e.efeitos || []) if (f.tipo === 'sabe' && E.segredos?.[f.objeto] && !E.segredos[f.objeto].guardioes.includes(f.sujeito)) fechadas.push({ chave: 'segredo:' + f.objeto, tipo: 'segredo', descricao: f.objeto, evento: e.id, estado: 'revelado' });
  }
  const unicos = (l) => { const v = new Set(); return l.filter((x) => { const k = x.quem + '|' + x.fato; if (v.has(k)) return false; v.add(k); return true; }); };
  return { ...extra, eventos: evs.length, acontecimentos, mudancas, conhecimentos: unicos(conhecimentos), pendencias: { abertas, fechadas }, refs: evs.map((e) => e.id) };
}

/** P04-C-01: resumo de uma cena e de um capítulo. Lê o capítulo pelo índice do núcleo (funciona com o histórico paginado). */
export function resumirCapitulo(N, cap) {
  const evs = N.eventosEntre ? N.eventosEntre(cap, cap) : N.eventosDoCapitulo(cap);
  const porCena = new Map(); for (const e of evs) { const k = e.instante?.cena ?? 0; (porCena.get(k) || porCena.set(k, []).get(k)).push(e); }
  const cenas = [...porCena.keys()].sort((a, b) => a - b).map((k) => { const ini = porCena.get(k).find((e) => e.tipo === 'iniciar_cena'); return resumirEventos(N, porCena.get(k), { nivel: 'cena', cap, cena: k, objetivo: ini?.intencao || null }); });
  const r = consolidar('capitulo', `capítulo ${cap}`, cenas, { cap, caps: [cap, cap] });
  r.cenas = cenas; return r;
}

/**
 * P04-C-02: resumo de um nível acima, feito só dos de baixo. Acontecimentos: os mais pesados (até `limite`), com o evento;
 * mudanças: a última de cada (sujeito, tipo, atributo), com o evento que a fez; conhecimentos: a primeira vez que cada um
 * soube cada fato; pendências: abertas que nenhum resumo posterior fechou, e as fechadas. `de` lista os resumos usados.
 */
export function consolidar(nivel, rotulo, filhos, extra = {}, { limite = 20 } = {}) {
  const acont = filhos.flatMap((f) => f.acontecimentos);
  const principais = [...acont].sort((a, b) => b.peso - a.peso || (a.evento < b.evento ? -1 : 1)).slice(0, limite).sort((a, b) => (a.evento < b.evento ? -1 : 1));
  const ultima = new Map(); for (const m of filhos.flatMap((f) => f.mudancas)) ultima.set(m.sujeito + '|' + m.tipo + '|' + (m.atributo ?? ''), m);
  const saber = new Map(); for (const k of filhos.flatMap((f) => f.conhecimentos)) { const c = k.quem + '|' + k.fato; if (!saber.has(c)) saber.set(c, k); }
  const abertas = new Map(), fechadas = [];
  for (const f of filhos) { for (const a of f.pendencias.abertas) abertas.set(a.chave, a); for (const x of f.pendencias.fechadas) { abertas.delete(x.chave); fechadas.push(x); } }
  const caps = filhos.map((f) => f.caps || [f.cap, f.cap]).filter((c) => c[0] != null);
  return {
    nivel, rotulo, ...extra, de: filhos.map((f) => f.rotulo || `${f.nivel} ${f.cena ?? f.cap}`),
    caps: caps.length ? [Math.min(...caps.map((c) => c[0])), Math.max(...caps.map((c) => c[1]))] : null,
    eventos: filhos.reduce((s, f) => s + f.eventos, 0),
    acontecimentos: principais, totalAcontecimentos: filhos.reduce((s, f) => s + (f.totalAcontecimentos ?? f.acontecimentos.length), 0),
    mudancas: [...ultima.values()], conhecimentos: [...saber.values()],
    pendencias: { abertas: [...abertas.values()], fechadas },
  };
}

/** Os níveis de cima de uma obra: arcos (capítulos seguidos com o mesmo arco), livros da saga (ou um só) e a obra. */
export function consolidarObra(resumosCap, { arcoDe = () => null, livros = null } = {}) {
  const arcos = []; let atual = null;
  for (const r of resumosCap) { const a = arcoDe(r.cap) ?? 'plano do universo'; if (!atual || atual.arco !== a) { atual = { arco: a, caps: [] }; arcos.push(atual); } atual.caps.push(r); }
  const nArcos = arcos.map((g, i) => consolidar('arco', `arco ${i + 1} (${g.arco})`, g.caps, { arco: g.arco }));
  const grupos = livros?.length ? livros.map((l) => ({ l, arcos: nArcos.filter((a) => a.caps[0] >= l.inicio && a.caps[0] <= (l.fim ?? Infinity)) })).filter((g) => g.arcos.length) : [{ l: { n: 1, titulo: 'livro único' }, arcos: nArcos }];
  const saga = grupos.map((g) => consolidar('saga', `livro ${g.l.n}: ${g.l.titulo}`, g.arcos));
  const obra = consolidar('obra', 'obra', saga);
  return { arcos: nArcos, saga, obra };
}
