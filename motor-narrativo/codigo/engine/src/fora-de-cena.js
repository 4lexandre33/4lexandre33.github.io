/**
 * Motor narrativo — v4.42 · P05-H: simulação fora de cena com agendamento (seção 53).
 *
 * O mundo continua sem o protagonista, em três peças que leem e escrevem no núcleo:
 *
 *  1. Fila de acontecimentos agendados: `agendar(cap, tipo, papeis, opções)` põe um evento do núcleo numa fila de
 *     prioridade (capítulo, ordem de chegada). `avancar(ateCap)` tira da fila, em ordem, tudo o que vence até ali e emite
 *     cada evento no instante agendado (capítulo dele, cena −1: antes da primeira cena), mesmo quando o avanço chega
 *     atrasado. O protagonista não testemunha nada disso e não pode ser o agente (seria cena, não fora de cena). Eventos
 *     podem se repetir (`aCada`, `ate`) e ser cancelados; o que o núcleo recusa fica registrado com as falhas.
 *
 *  2. Populações agregadas: `criarPopulacao(nome, { total, grupos, transicoes })` guarda só contagens por grupo e taxas de
 *     passagem entre grupos (uma cadeia de Markov por capítulo). O custo de um capítulo é proporcional ao número de grupos
 *     ao quadrado, nunca ao número de habitantes; o total se conserva exatamente (restos fracionários acumulados por
 *     fluxo). Pressões temporárias (`pressionar`) mudam uma taxa por alguns capítulos — a fome, uma guerra, uma
 *     pregação. Limiares (`limiares`) marcam a transformação da sociedade: quando a fração de um grupo cruza o valor,
 *     emite-se `mudar_estado` na entidade da sociedade e registra-se a virada.
 *     Coerência agregado → detalhe: `individualizar(nome, n)` cria n habitantes no núcleo repartidos entre os grupos na
 *     proporção das contagens (maiores restos), cada um com o estado `grupo` gravado, e os tira do agregado; `reagregar`
 *     os devolve ao grupo em que estão agora. Agregado + individualizados = total, sempre.
 *
 *  3. Reativação: `sair(k)` fotografa a entidade quando ela deixa a cena; `reativar(k)` devolve o que aconteceu enquanto
 *     esteve fora: os eventos do núcleo em que ela aparece (do histórico, também do frio), o que mudou nela (lugar, vivo,
 *     ferido, posse, estado), o que mudou nas populações de que faz parte e frases curtas para a narração.
 *
 * Tudo vive dentro da instância (nenhum estado de módulo). Ligar isto à geração muda o texto e exige A/B; a obra segue
 * com a simulação de agentes por nível de detalhe de agentes.js.
 */

export function criarForaDeCena(N, { protagonista = null } = {}) {
  const fila = []; let seq = 0; let ultimo = 0; const cancelados = new Set();
  const registro = []; const populacoes = new Map(); const ausentes = new Map();
  const custo = { capitulos: 0, operacoesPopulacao: 0, ultimoCapitulo: 0 };
  const prot = () => (protagonista == null ? null : N.acharEntidade(protagonista));
  const id = (k) => (k == null ? null : typeof k === 'string' && k.startsWith('ent_') ? k : N.pers(k));

  // fila de prioridade (heap binário) por capítulo e ordem de chegada
  const menor = (a, b) => (a.cap !== b.cap ? a.cap < b.cap : a.seq < b.seq);
  function subir(i) { while (i > 0) { const p = (i - 1) >> 1; if (!menor(fila[i], fila[p])) break; [fila[i], fila[p]] = [fila[p], fila[i]]; i = p; } }
  function descer(i) { for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < fila.length && menor(fila[l], fila[m])) m = l; if (r < fila.length && menor(fila[r], fila[m])) m = r; if (m === i) return; [fila[i], fila[m]] = [fila[m], fila[i]]; i = m; } }
  function pôr(x) { fila.push(x); subir(fila.length - 1); }
  function tirar() { const t = fila[0]; const u = fila.pop(); if (fila.length) { fila[0] = u; descer(0); } return t; }

  /** Agenda um evento do núcleo para o capítulo `cap`. Devolve o id do agendamento. */
  function agendar(cap, tipo, papeis = {}, { aCada = 0, ate = Infinity, testemunhas = [], causas = [], motivo = null } = {}) {
    if (!Number.isFinite(cap)) throw new Error('agendar: capítulo inválido');
    if (cap <= ultimo) throw new Error(`agendar: o capítulo ${cap} já passou (a simulação está no ${ultimo})`);
    const ag = { id: 'ag_' + ++seq, seq, cap, tipo, papeis: { ...papeis }, aCada, ate, testemunhas: [...testemunhas], causas: [...causas], motivo };
    pôr(ag); return ag.id;
  }
  function cancelar(agId) { cancelados.add(agId); }
  const proximos = (n = 5) => [...fila].filter((x) => !cancelados.has(x.id)).sort((a, b) => (menor(a, b) ? -1 : 1)).slice(0, n).map((x) => ({ id: x.id, cap: x.cap, tipo: x.tipo, motivo: x.motivo }));

  function executar(ag) {
    const p = prot(); const papeis = { ...ag.papeis };
    if (p && papeis.agente != null && id(papeis.agente) === p) { registro.push({ agendamento: ag.id, cap: ag.cap, tipo: ag.tipo, evento: null, recusado: 'protagonista', motivo: ag.motivo }); return; }
    const testemunhas = ag.testemunhas.map(id).filter((t) => t && t !== p);
    N.definirInstante({ cap: ag.cap, cena: -1 });
    const antes = N.rejeitados?.length ?? 0; let ev = null, erro = null;
    try { ev = N.emitir(ag.tipo, papeis, { testemunhas, causas: ag.causas, fonte: 'fora de cena' }); } catch (e) { erro = e.message; }
    const falhas = ev ? [] : erro ? [erro] : (N.rejeitados?.[antes]?.falhas || ['recusado']);
    registro.push({ agendamento: ag.id, cap: ag.cap, tipo: ag.tipo, evento: ev, recusado: ev ? null : falhas.join(', '), motivo: ag.motivo });
  }

  /** Avança a simulação até `ateCap`: em cada capítulo, os eventos que vencem e depois as populações. */
  function avancar(ateCap) {
    for (let c = ultimo + 1; c <= ateCap; c++) {
      while (fila.length && fila[0].cap <= c) {
        const ag = tirar(); if (cancelados.has(ag.id)) continue;
        executar(ag);
        if (ag.aCada > 0 && ag.cap + ag.aCada <= ag.ate) pôr({ ...ag, cap: ag.cap + ag.aCada, seq: ++seq });
      }
      const op0 = custo.operacoesPopulacao;
      for (const pop of populacoes.values()) passoPopulacao(pop, c);
      custo.capitulos++; custo.ultimoCapitulo = custo.operacoesPopulacao - op0;
      ultimo = c;
    }
    return registro.filter((r) => r.cap <= ateCap);
  }

  // ── populações agregadas ──
  function criarPopulacao(nome, { total, grupos, transicoes = {}, limiares = [] }) {
    const nomes = Object.keys(grupos); const soma = nomes.reduce((s, g) => s + grupos[g], 0);
    const cont = {}; let dado = 0; const rest = nomes.map((g) => { const x = (total * grupos[g]) / soma; cont[g] = Math.floor(x); dado += cont[g]; return [g, x - cont[g]]; });
    rest.sort((a, b) => b[1] - a[1]); for (let i = 0; dado < total; i++, dado++) cont[rest[i % rest.length][0]]++;
    const entidade = N.pers(nome);
    const pop = { nome, entidade, total, grupos: nomes, cont, transicoes: JSON.parse(JSON.stringify(transicoes)), pressoes: [], restos: {}, limiares: limiares.map((l) => ({ ...l, cruzou: false })), viradas: [], serie: [], individuos: new Map() };
    populacoes.set(nome, pop); return nome;
  }
  function pressionar(nome, { de, para, taxa, ate, motivo = null }) { const pop = populacoes.get(nome); pop.pressoes.push({ de, para, taxa, ate, motivo }); }
  function taxa(pop, de, para, c) { let t = pop.transicoes[de]?.[para] || 0; for (const x of pop.pressoes) if (x.de === de && x.para === para && c <= x.ate) t += x.taxa; return Math.max(0, Math.min(1, t)); }
  function passoPopulacao(pop, c) {
    const fluxos = [];
    for (const de of pop.grupos) {
      let saiu = 0;
      for (const para of pop.grupos) {
        if (de === para) continue; custo.operacoesPopulacao++;
        const t = taxa(pop, de, para, c); if (!t) continue;
        const k = de + '>' + para; const x = pop.cont[de] * t + (pop.restos[k] || 0); let n = Math.floor(x); pop.restos[k] = x - n;
        n = Math.min(n, pop.cont[de] - saiu); saiu += n; if (n > 0) fluxos.push([de, para, n]);
      }
    }
    for (const [de, para, n] of fluxos) { pop.cont[de] -= n; pop.cont[para] += n; }
    pop.pressoes = pop.pressoes.filter((x) => x.ate > c);
    const fr = fracoes(pop); pop.serie.push({ cap: c, ...fr }); if (pop.serie.length > 64) pop.serie.shift();
    for (const l of pop.limiares) {
      const acima = fr[l.grupo] >= l.valor;
      if (acima && !l.cruzou) { l.cruzou = true; N.definirInstante({ cap: c, cena: -1 }); const ev = N.emitir('mudar_estado', { objeto: pop.entidade, atributo: l.atributo, valor: l.vira }, { fonte: 'fora de cena' }); pop.viradas.push({ cap: c, grupo: l.grupo, fracao: fr[l.grupo], atributo: l.atributo, valor: l.vira, evento: ev }); }
      else if (!acima && l.cruzou && l.reversivel) l.cruzou = false;
    }
  }
  function fracoes(pop) { const t = pop.grupos.reduce((s, g) => s + pop.cont[g], 0) || 1; return Object.fromEntries(pop.grupos.map((g) => [g, pop.cont[g] / t])); }
  function populacao(nome) {
    const pop = populacoes.get(nome); if (!pop) return null;
    return { nome, total: pop.total, agregado: { ...pop.cont }, individualizados: pop.individuos.size, fracoes: fracoes(pop), viradas: pop.viradas.map((v) => ({ ...v })), serie: pop.serie.map((s) => ({ ...s })) };
  }
  /** Tira n habitantes do agregado e os cria no núcleo, repartidos pelos grupos na proporção atual (maiores restos). */
  function individualizar(nome, n, { prefixo = nome } = {}) {
    const pop = populacoes.get(nome); const agregado = pop.grupos.reduce((s, g) => s + pop.cont[g], 0); n = Math.min(n, agregado);
    const quota = pop.grupos.map((g) => { const x = (n * pop.cont[g]) / agregado; return { g, k: Math.floor(x), r: x - Math.floor(x) }; });
    let dado = quota.reduce((s, q) => s + q.k, 0); [...quota].sort((a, b) => b.r - a.r).forEach((q) => { if (dado < n && pop.cont[q.g] > q.k) { q.k++; dado++; } });
    const criados = []; N.definirInstante({ cap: ultimo, cena: -1 });
    for (const { g, k } of quota) for (let i = 0; i < k; i++) {
      const e = N.pers(`${prefixo} ${pop.individuos.size + 1}`); pop.cont[g]--; pop.individuos.set(e, g);
      N.emitir('mudar_estado', { objeto: e, atributo: 'grupo', valor: g }, { fonte: 'individualização' }); N.emitir('mudar_estado', { objeto: e, atributo: 'populacao', valor: nome }, { fonte: 'individualização' });
      criados.push({ id: e, grupo: g });
    }
    return criados;
  }
  /** Devolve um habitante ao agregado, no grupo em que ele está agora (se o detalhe o mudou de grupo, o agregado acompanha). */
  function reagregar(nome, e) {
    const pop = populacoes.get(nome); if (!pop.individuos.has(e)) return false;
    const g = N.estadoDe(e, 'grupo'); const vivo = N.fisicoDe(e)?.vivo !== false;
    pop.individuos.delete(e); if (vivo && pop.grupos.includes(g)) pop.cont[g]++; else pop.total--; // quem morreu no detalhe sai do total
    return true;
  }
  /** Verifica a coerência: agregado + individualizados = total, e cada individualizado no grupo que o núcleo registra. */
  function coerencia(nome) {
    const pop = populacoes.get(nome); const agregado = pop.grupos.reduce((s, g) => s + pop.cont[g], 0);
    const divergentes = [...pop.individuos.keys()].filter((e) => !pop.grupos.includes(N.estadoDe(e, 'grupo')));
    return { conserva: agregado + pop.individuos.size === pop.total, divergentes };
  }

  // ── reativação ──
  const foto = (e) => { const r = N.retrato([e]).personagens[0] || null; return r && JSON.parse(JSON.stringify(r)); };
  function popsDe(e) { return [...populacoes.values()].filter((p) => p.individuos.has(e) || p.entidade === e); }
  function sair(k, cap = ultimo) {
    const e = id(k); ausentes.set(e, { desde: cap, foto: foto(e), pops: popsDe(e).map((p) => ({ nome: p.nome, fracoes: fracoes(p), viradas: p.viradas.length })) });
    return e;
  }
  function reativar(k, cap = ultimo) {
    const e = id(k); const a = ausentes.get(e); if (!a) return null; ausentes.delete(e);
    const nomeDe = (x) => N.entidadePorId?.(x)?.nome ?? x;
    const eventos = N.historicoDaEntidade(e).filter((ev) => ev.instante.cap > a.desde && ev.instante.cap <= cap).map((ev) => ({ id: ev.id, tipo: ev.tipo, cap: ev.instante.cap, agente: ev.agente ? nomeDe(ev.agente) : null }));
    const agora = foto(e); const mudancas = {};
    if (a.foto && agora) for (const c of ['lugar', 'vivo', 'ferido']) if (a.foto[c] !== agora[c]) mudancas[c] = { antes: a.foto[c], agora: agora[c] };
    if (a.foto && agora) { const ganhou = agora.carrega.filter((x) => !a.foto.carrega.includes(x)), perdeu = a.foto.carrega.filter((x) => !agora.carrega.includes(x)); if (ganhou.length || perdeu.length) mudancas.carrega = { ganhou, perdeu }; for (const [c, v] of Object.entries(agora.estado || {})) if (JSON.stringify(a.foto.estado?.[c]) !== JSON.stringify(v)) mudancas['estado.' + c] = { antes: a.foto.estado?.[c] ?? null, agora: v }; }
    const pops = a.pops.map((p0) => { const p = populacoes.get(p0.nome); const fr = fracoes(p); return { nome: p0.nome, antes: p0.fracoes, agora: fr, viradas: p.viradas.slice(p0.viradas).map((v) => ({ ...v })) }; });
    const nome = agora?.nome ?? nomeDe(e); const frases = [];
    if (mudancas.vivo) frases.push(`${nome} morreu enquanto ninguém olhava.`);
    else if (mudancas.ferido?.agora) frases.push(`${nome} volta ferido.`); else if (mudancas.ferido) frases.push(`${nome} volta já curado.`);
    if (mudancas.lugar && !mudancas.vivo) frases.push(`${nome} agora está em ${mudancas.lugar.agora ?? 'lugar nenhum'}.`);
    if (mudancas.carrega?.ganhou.length) frases.push(`${nome} traz ${mudancas.carrega.ganhou.join(', ')}.`); if (mudancas.carrega?.perdeu.length) frases.push(`${nome} já não tem ${mudancas.carrega.perdeu.join(', ')}.`);
    for (const p of pops) for (const v of p.viradas) frases.push(`Em ${p.nome}, ${v.atributo} virou ${v.valor} (${Math.round(v.fracao * 100)}% ${v.grupo}).`);
    return { entidade: e, nome, desde: a.desde, ate: cap, capitulosFora: cap - a.desde, eventos, mudancas, populacoes: pops, frases };
  }

  return {
    agendar, cancelar, proximos, avancar, criarPopulacao, pressionar, populacao, individualizar, reagregar, coerencia, sair, reativar,
    get registro() { return registro.map((r) => ({ ...r })); }, get custo() { return { ...custo }; }, get capitulo() { return ultimo; }, get pendentes() { return fila.filter((x) => !cancelados.has(x.id)).length; },
  };
}
