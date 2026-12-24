/**
 * Motor narrativo — v5.47 · P15-A-01: agentes-fabrica-funcoes-01 — parte de criarAgentes (agentes.js), movida para um módulo próprio.
 * Responsabilidade: instala as funções compactar, mudarRelacao, reputacao, conviver, fofocar, visibilidade, mudarPercepcao, divergencias, deEnredo, probPara, perceber, registrarCiclo, chancePersuasao, persuadir e mais 24.
 * Contrato: recebe o contexto da fábrica (__ag) e só lê e escreve os campos
 * listados em CONTRATO. Gerado por codemod; o comportamento é o mesmo de antes (texto idêntico pelos hashes).
 */
import { DERIVA, NECESSIDADES, NEC_OBJ, avaliarOpcao, chanceDeSucesso, compararOpcoes, construirCadeia, criticoPsicologico, decidirPsique, deveresDe, lerCadeia, lim, opcaoDoObjetivo, psiqueDoAgente, satisfaz, validarCadeia, violacoesDe } from './agentes-base.js';
export const CONTRATO = Object.freeze({"responsabilidade":"instala as funções compactar, mudarRelacao, reputacao, conviver, fofocar, visibilidade, mudarPercepcao, divergencias, deEnredo, probPara, perceber, registrarCiclo, chancePersuasao, persuadir e mais 24","modulo":"agentes-fabrica-funcoes-01","funcoes":["instalarFuncoes1"],"obra":["A","AF0","AVAL","BDI","CT","DEV","DIM_PERC","ESCONDIDAS","EVO","LIMITE_GRADUAL","MOT","P","PERC","PERS","PLN","PQ","PSI","R","RATR","REAV","REP","TIPOS_PERSUASAO","TRACO_DA_CATEGORIA","acoesLog","aprender","aprendizados","atualizarFontes","atualizarNecessidades","candidatos","chancePersuasao","cicatriz","compactar","contextoFontes","contraTraco","conviver","criterios","custoDeAbandono","custoDeAbandonoLigado","deEnredo","dilemas","divergencias","escolher","escolher0","evolucaoRelacional","fama","fofocar","fonteDaEscolha","fontes","gradual","historicoPerc","historicoRel","idDe","ids","indicePQ","lidos","limiarCompromisso","marcarRelevante","motiv","mudarAtributo","mudarPercepcao","mudarRelacao","mudarTraco","nomeDe","nucleo","opcaoPsique","paraCriterios","perc","percDe","perceber","perfis","persuadir","pesoPsique","porqueDe","praticar","presenca","probPara","psiqueDe","reavaliar","registrarAtributo","registrarAvaliacao","registrarCiclo","registrarDever","registrarPlano","rel","reputacao","rnd","tom","tr","transformadosLog","transmitir","trocarIntencao","utilidadePorCriterios","visibilidade","vistosDev"],"capitulo":[]});

export function instalarFuncoes1(__ag) {
  __ag.compactar = function compactar(ateCap) {
    const conta = (m, k) => { m[k] = (m[k] || 0) + 1; };
    const cortar = (l, manter, f) => { let n = 0; while (n < l.length - manter && l[n].cap <= ateCap) n++; const saem = l.splice(0, n); for (const x of saem) f(x); return saem; };
    // v4.14 · BUG-031: o que o agente fez fora de cena só pode ser narrado até 2 capítulos depois — o resto sai (e a marca de narrado junto)
    for (const ag of Object.values(__ag.A)) { let n = 0; while (n < ag.foraDeCena.length && ag.foraDeCena[n].cap <= ateCap) n++; for (const x of ag.foraDeCena.splice(0, n)) ag.narrados.delete(x); }
    return {
      acoes: cortar(__ag.acoesLog, 20, (x) => { __ag.AF0.acoes++; conta(__ag.AF0.acoesPorTipo, x.acao); conta(__ag.AF0.porNivel, x.lod); if (x.sucesso) __ag.AF0.sucesso++; }),
      aprendizados: cortar(__ag.aprendizados, 30, (x) => conta(__ag.AF0.aprendizadosPorTipo, x.tipo)),
      relacoes: cortar(__ag.historicoRel, 15, () => { __ag.AF0.mudancas++; }),
    };
  };
  __ag.mudarRelacao = function mudarRelacao(a, b, dim, d, causa, cap, evento = null, { transformador = false } = {}) {
    if (!__ag.P[a] || !__ag.P[b] || a === b || !d) return 0;
    const t = __ag.A[a]?.tracos; let m = 1;
    if (t) {
      if (dim === 'ressentimento' || dim === 'hostilidade') m = 0.6 + 0.8 * t.orgulho;
      else if (dim === 'gratidao' || dim === 'afeto') m = 0.6 + 0.8 * t.empatia;
      else if (dim === 'medo') m = 0.6 + 0.8 * (1 - t.risco);
      else if (dim === 'confianca' && d < 0) m = 0.6 + 0.8 * t.prudencia;
      else if (dim === 'inveja') m = 0.4 + 1.2 * t.competitividade;
    }
    if (!causa) { __ag.REP.semCausa++; causa = 'sem causa registrada'; } // v4.87 · P05-F-01: toda mudança tem causa; a que chega sem é contada
    let x = +(d * m).toFixed(2);
    if (__ag.evolucaoRelacional && cap != null && causa !== 'papel inicial') { // o ponto de partida não é evolução
      const ci = __ag.cicatriz[a]?.[b]?.[dim]; if (ci && cap <= ci.ate && Math.sign(x) !== ci.sinal && !transformador) { x = +(x * 0.3).toFixed(2); __ag.EVO.cicatrizadas++; } // a ferida reabre o caminho devagar
      if (transformador) { __ag.EVO.transformadores++; __ag.transformadosLog.push({ cap, de: __ag.nomeDe(a), para: __ag.nomeDe(b), dim, pedido: x, causa }); if (__ag.transformadosLog.length > 20) __ag.transformadosLog.shift(); ((__ag.cicatriz[a] ||= {})[b] ||= {})[dim] = { ate: cap + 8, sinal: Math.sign(x), causa }; }
      else { const k = `${a}|${b}|${dim}|${cap}`; const ja = __ag.gradual.get(k) || 0; const cabe = Math.sign(x) * Math.max(0, __ag.LIMITE_GRADUAL - Math.abs(ja)); const usa = Math.abs(x) > Math.abs(cabe) ? cabe : x; if (usa !== x) __ag.EVO.contidas++; x = +usa.toFixed(2); if (x) __ag.gradual.set(k, +(ja + x).toFixed(2)); if (__ag.gradual.size > 400) for (const kk of __ag.gradual.keys()) { if (+kk.slice(kk.lastIndexOf('|') + 1) < cap) __ag.gradual.delete(kk); else break; } }
      if (!x) return 0;
    }
    const r = __ag.rel(a, b); const antes = r[dim]; r[dim] = +Math.max(-10, Math.min(10, r[dim] + x)).toFixed(2); const dd = +(r[dim] - antes).toFixed(2); if ((Math.abs(dd) >= 1 || transformador) && causa !== 'papel inicial') __ag.marcarRelevante(a, transformador ? `algo mudou de vez com ${__ag.nomeDe(b)}` : `${({ respeito: 'o respeito por', afeto: 'o afeto por', medo: 'o medo de', confianca: 'a confiança em', ressentimento: 'o ressentimento contra', hostilidade: 'a hostilidade contra', gratidao: 'a gratidão a', divida: 'a dívida com', lealdade: 'a lealdade a', inveja: 'a inveja de' })[dim] || `a relação (${dim}) com`} ${__ag.nomeDe(b)} mudou`, cap); /* P18-C-02 */
    if (!dd) return 0; // no limite, nada mudou: nada a registrar
    __ag.historicoRel.push({ cap, de: __ag.nomeDe(a), para: __ag.nomeDe(b), dim, delta: dd, causa, evento, ...(transformador ? { transformador: true } : {}) });
    const v = __ag.visibilidade(causa, dim); if (v) __ag.mudarPercepcao(b, a, dim, +(dd * v).toFixed(2), 'percebeu: ' + causa, cap); else if (__ag.DIM_PERC.includes(dim)) { const pf = (causa.split(':')[0] || '').slice(0, 30); __ag.PERC.ocultas[pf] = +((__ag.PERC.ocultas[pf] || 0) + Math.abs(dd)).toFixed(2); } // v4.88: o que se viu; o resto fica oculto (contado por causa)
    return dd;
  };
  /**
   * v4.87 · P05-F-01: ato público de `alvo`. A fama real muda sempre; a reputação percebida muda em quem viu (ou soube).
   * Quem não viu só fica sabendo por boato (ver `fofocar`), então percepção e realidade podem divergir.
   */
  __ag.reputacao = function reputacao(alvo, delta, causa, cap, testemunhas = [], evento = null) {
    if (!__ag.P[alvo] || !delta) return;
    const f = (__ag.fama[alvo] ||= { soma: 0, atos: 0, ultimos: [] }); f.soma = +(f.soma + delta).toFixed(2); f.atos++; f.ultimos.push({ cap, delta, causa }); if (f.ultimos.length > 5) f.ultimos.shift(); __ag.REP.atos++;
    for (const w of new Set(testemunhas)) if (w !== alvo && __ag.A[w]) __ag.mudarRelacao(w, alvo, 'reputacao', delta, causa, cap, evento);
  };
  /**
   * v4.89 · P05-F-03: convivência — quem dividiu cenas no capítulo anterior, sem hostilidade entre si, se aproxima devagar
   * (afeto e intimidade, com retorno decrescente perto do máximo). Cada par, uma vez por capítulo.
   */
  __ag.conviver = function conviver(cap) {
    const pares = new Set();
    for (const [k, s0] of __ag.presenca) { if (+k.slice(0, k.indexOf(':')) !== cap - 1) continue; const l = [...s0].filter((i) => __ag.A[i] && __ag.P[i].vivo !== false).sort(); for (let i = 0; i < l.length; i++) for (let j = 0; j < l.length; j++) if (i !== j) pares.add(l[i] + '|' + l[j]); }
    for (const pr of [...pares].sort()) { const [a, b] = pr.split('|'); const r = __ag.rel(a, b); if (r.hostilidade >= 3 || r.medo >= 5) continue;
      const da = +(0.15 * (1 - Math.max(0, r.afeto) / 10)).toFixed(2), di = +(0.1 * (1 - Math.max(0, r.intimidade) / 10)).toFixed(2);
      if (__ag.mudarRelacao(a, b, 'afeto', da, 'convivência', cap)) __ag.EVO.conviveu++; __ag.mudarRelacao(a, b, 'intimidade', di, 'convivência', cap); }
  };
  /** Boato: quem confia em alguém absorve parte da opinião dele sobre a fama de um terceiro (no máximo 6 por capítulo, a cada 2). */
  __ag.fofocar = function fofocar(cap) {
    if (cap % 2) return; let n = 0;
    const vivos = __ag.ids.filter((i) => __ag.A[i] && __ag.P[i].vivo !== false).sort();
    for (const a of vivos) for (const c of vivos) {
      if (a === c || n >= 6 || (__ag.R[c]?.[a]?.confianca || 0) < 2) continue;
      for (const b of Object.keys(__ag.R[a] || {}).sort()) {
        if (b === c || n >= 6) continue; const va = __ag.R[a][b].reputacao || 0; if (Math.abs(va) < 1) continue;
        const vc = __ag.R[c]?.[b]?.reputacao || 0; if (Math.abs(va - vc) < 1) continue;
        if (__ag.mudarRelacao(c, b, 'reputacao', +(0.25 * (va - vc)).toFixed(2), `ouviu de ${__ag.nomeDe(a)} sobre ${__ag.nomeDe(b)}`, cap)) { n++; __ag.REP.boatos++; }
      }
    }
  };
  /** Quanto de uma mudança de B por A chega à percepção de A: o que foi dito ou feito diante dele aparece; o que é íntimo, pouco ou nada. */
  __ag.visibilidade = function visibilidade(causa, dim) {
    const c = causa || ''; if (c === 'papel inicial') return 0.8; // relação de longa data: cada um sabe mais ou menos onde está com o outro
    // o que é dito ou feito diante do outro aparece bem; o que é sentido aparece em parte (gratidão se agradece, raiva escapa);
    // o que só se pensa ou se descobre sozinho, não aparece
    let v = /^(conversa|fala|consequência|desfecho da cena):|cumpriu a promessa|promessa quebrada|negociou|aceitou|foi ferido/.test(c) ? 0.7
      : /^(gratidão|desaprovação)/.test(c) ? 0.5 : /^(interferência|percebeu a interferência)/.test(c) ? 0.4 : /^(admiração|raiva)/.test(c) ? 0.3 : 0;
    if (v && __ag.ESCONDIDAS.has(dim)) v *= 0.3; return v;
  };
  /** Muda o que `a` acha que `b` sente por ele (com causa); registrado à parte da relação real. */
  __ag.mudarPercepcao = function mudarPercepcao(a, b, dim, d, causa, cap) {
    if (!__ag.P[a] || !__ag.P[b] || a === b || !d || !__ag.DIM_PERC.includes(dim)) return 0;
    const r = __ag.percDe(a, b); const antes = r[dim]; r[dim] = +Math.max(-10, Math.min(10, r[dim] + d)).toFixed(2); const dd = +(r[dim] - antes).toFixed(2); if (!dd) return 0;
    __ag.historicoPerc.push({ cap, quem: __ag.nomeDe(a), sobre: __ag.nomeDe(b), dim, delta: dd, causa: causa || 'sem causa registrada' }); __ag.PERC.mudancas++;
    if (__ag.historicoPerc.length > 60) __ag.historicoPerc.shift();
    return dd;
  };
  /** Divergências: onde o que A acha que B sente difere do que B sente de fato (|diferença| ≥ limiar). */
  __ag.divergencias = function divergencias(limiar = 1.5) {
    const out = [];
    for (const [a, ps] of Object.entries(__ag.perc)) for (const [b, r] of Object.entries(ps)) for (const d of __ag.DIM_PERC) { const real = __ag.R[b]?.[a]?.[d] || 0; const dif = +(r[d] - real).toFixed(2); if (Math.abs(dif) >= limiar) out.push({ quem: __ag.nomeDe(a), sobre: __ag.nomeDe(b), dim: d, acha: r[d], real, diferenca: dif }); }
    return out.sort((x, y) => Math.abs(y.diferenca) - Math.abs(x.diferenca) || x.quem.localeCompare(y.quem));
  };
  // ligação com as 5 dimensões que o enredo já move, mais as derivadas (não simétricas)
  __ag.deEnredo = function deEnredo(a, b, campo, d, causa, cap) {
    if (!__ag.A[a] || !__ag.A[b]) return;
    __ag.mudarRelacao(a, b, campo, d, causa, cap);
    if (campo === 'afeto' && d > 0) __ag.mudarRelacao(a, b, 'intimidade', d * 0.3, causa, cap);
    if (campo === 'respeito' && d > 0) __ag.mudarRelacao(a, b, 'admiracao', d * 0.5, causa, cap);
    if ((campo === 'confianca' || campo === 'afeto') && d < 0) __ag.mudarRelacao(a, b, 'ressentimento', -d * 0.5, causa, cap);
    if (campo === 'medo' && d > 0) __ag.mudarRelacao(a, b, 'hostilidade', d * 0.3, causa, cap);
    if (campo === 'rivalidade' && d > 0) __ag.mudarRelacao(a, b, 'inveja', d * 0.3, causa, cap);
  };
  /** Chance de sucesso aprendida: prior da ação + histórico do agente + prática na tag. */
  __ag.probPara = function probPara(id, nome, a) {
    const e = __ag.A[id].estimativas[nome] || { s: 0, f: 0 };
    const pratica = Math.max(...a.tags.map((tg) => __ag.A[id].habilidades[tg]?.s || 0), 0);
    return chanceDeSucesso(a.prob, e, pratica);
  };

  // ───────── perceber: lê o núcleo desde a última vez (crenças, teoria da mente, objetivos do enredo) ─────────
  __ag.perceber = function perceber(cap) {
    if (!__ag.nucleo) return;
    const evs = __ag.nucleo.eventos;
    for (; __ag.lidos < evs.length; __ag.lidos++) {
      const ev = evs[__ag.lidos]; const k = `${ev.instante.cap}:${ev.instante.cena}`;
      for (const kk of __ag.presenca.keys()) { if (+kk.slice(0, kk.indexOf(':')) >= ev.instante.cap - 2) break; __ag.presenca.delete(kk); } // v4.18 · BUG-031: só a cena do evento é lida; cenas de capítulos passados saem
      const ag = __ag.idDe.get(ev.papeis.agente); const pa = __ag.idDe.get(ev.papeis.paciente);
      if (ev.tipo === 'resolver_cena' || ev.tipo === 'mover') { const s = __ag.presenca.get(k) || new Set(); if (ag) s.add(ag); for (const w of ev.testemunhas || []) { const i = __ag.idDe.get(w); if (i) s.add(i); } __ag.presenca.set(k, s); }
      if (ev.tipo === 'resolver_cena') for (const w of ev.testemunhas || []) { const i = __ag.idDe.get(w); if (i) __ag.A[i].ultimoContato = ev.instante.cap; }
      if (ev.tipo === 'saber' && ag) {
        __ag.A[ag].crencas.set(ev.papeis.fato, { valor: true, fonte: ev.intencao || 'soube', confianca: 1, desde: ev.instante.cap, evento: ev.id }); __ag.A[ag].percebidos = (__ag.A[ag].percebidos || 0) + 1;
        // 2 níveis: quem estava na mesma cena crê que este sabe; ele crê o mesmo dos outros que também souberam ali
        for (const w of __ag.presenca.get(k) || []) if (w !== ag && __ag.tom[w]) { (__ag.tom[w].sabe[ag] ||= new Set()).add(ev.papeis.fato); __ag.tom[w].naoSabe[ag]?.delete(ev.papeis.fato); }
      }
      if (ev.tipo === 'mentir' && ag && pa) {
        __ag.A[pa].crencas.set(ev.papeis.falso, { valor: true, fonte: __ag.nomeDe(ag), confianca: 0.6, desde: ev.instante.cap, evento: ev.id }); __ag.A[pa].percebidos = (__ag.A[pa].percebidos || 0) + 1;
        (__ag.tom[ag].naoSabe[pa] ||= new Set()).add(ev.papeis.fato); // quem mente crê que o outro não sabe a verdade
        for (const w of __ag.presenca.get(k) || []) if (w !== ag && w !== pa && __ag.tom[w]) __ag.tom[w].suspeita.push({ de: ag, engana: pa, fato: ev.papeis.fato, cap: ev.instante.cap });
        // v4.88 · P05-F-02: quem é enganado acha que o mentiroso confia nele e está do lado dele; nada disso é real
        if (__ag.mudarPercepcao(pa, ag, 'confianca', 1.5, `${__ag.nomeDe(ag)} contou que ${ev.papeis.falso}`, ev.instante.cap)) __ag.PERC.enganos++;
        __ag.mudarPercepcao(pa, ag, 'lealdade', 1, `${__ag.nomeDe(ag)} contou que ${ev.papeis.falso}`, ev.instante.cap);
      }
      if (ev.tipo === 'desmentir' && pa && ev.papeis.mentiroso) { const mt = __ag.idDe.get(ev.papeis.mentiroso) || ev.papeis.mentiroso; __ag.reputacao(mt, -1.5, `descobriu que ${__ag.nomeDe(mt)} mentia`, ev.instante.cap, [pa, ...(__ag.presenca.get(k) || [])], ev.id);
        if (__ag.evolucaoRelacional && __ag.A[pa] && __ag.A[mt]) { const c0 = __ag.R[pa]?.[mt]?.confianca || 0; __ag.mudarRelacao(pa, mt, 'confianca', -Math.max(4, c0 + 2), `traição: ${__ag.nomeDe(mt)} mentiu`, ev.instante.cap, ev.id, { transformador: true }); } // v4.89 · P05-F-03: de uma vez
        if (__ag.A[pa] && __ag.A[mt]) { const pr = __ag.percDe(pa, mt); let corrigiu = false; for (const d of ['confianca', 'lealdade', 'afeto']) { const real = __ag.R[mt]?.[pa]?.[d] || 0; if (pr[d] - real > 0.5 && __ag.mudarPercepcao(pa, mt, d, +(real - pr[d]).toFixed(2), `descobriu que ${__ag.nomeDe(mt)} mentia`, ev.instante.cap)) corrigiu = true; } if (corrigiu) __ag.PERC.correcoes++; } }
      if (ev.tipo === 'desmentir' && pa) {
        const c = __ag.A[pa].crencas.get(ev.papeis.falso); if (c) { c.valor = false; c.refutadaEm = ev.instante.cap; __ag.aprender(pa, 'crenca', `deixou de crer em "${ev.papeis.falso}"`, ev.instante.cap); }
        __ag.A[pa].crencas.set(ev.papeis.fato, { valor: true, fonte: 'descoberta', confianca: 1, desde: ev.instante.cap, evento: ev.id });
      }
      if (ev.tipo === 'objetivo' && ag && __ag.A[ag]) { // o enredo é a autoridade: o que ele encerra, o agente encerra
        const d = __ag.nucleo.entidadePorId(ev.papeis.objetivo)?.nome || ''; const o = __ag.A[ag].objetivos.find((x) => x.estado === 'ativo' && (d.includes(x.descricao) || x.descricao.includes(d)));
        if (o && ['concluido', 'cumprido', 'frustrado', 'impossivel', 'abandonado', 'cancelado'].includes(ev.papeis.estado)) { o.estado = ev.papeis.estado; o.encerradoEm = ev.instante.cap; __ag.marcarRelevante(ag, `${o.descricao}: ${ev.papeis.estado}`, ev.instante.cap); if (__ag.A[ag].intencao?.objetivo === o.id) __ag.trocarIntencao(ag, null, 'o enredo encerrou o objetivo (' + ev.papeis.estado + ')', ev.instante.cap); }
      }
      if (ev.tipo === 'resolver_cena' && ag === 'G') { // o protagonista aprende com o desfecho das próprias cenas
        const tag = ev.intencao && /treino|infinito|segurar|dominar/i.test(ev.intencao) ? 'treino' : ev.papeis.paciente ? 'luta' : 'social';
        __ag.praticar('G', tag, ['sim', 'simMas'].includes(ev.papeis.resultado), ev.instante.cap, ev.intencao, { tipo: 'evento', id: ev.id, descricao: `${ev.tipo}${ev.intencao ? ' · ' + ev.intencao : ''}` });
        const mestre = (ev.testemunhas || []).map((w) => __ag.idDe.get(w)).find((i) => i === 'M');
        if (mestre && tag === 'treino' && (__ag.A.M.habilidades.treino?.s || 0) > (__ag.A.G.habilidades.treino?.s || 0)) __ag.transmitir('M', 'G', 'treino', ev.instante.cap);
        { const vistos = (ev.testemunhas || []).map((w) => __ag.idDe.get(w)).filter(Boolean); const res = ev.papeis.resultado; if (vistos.length && ['sim', 'nao'].includes(res) && tag !== 'social') __ag.reputacao('G', res === 'sim' ? 0.3 : -0.2, `viu ${__ag.nomeDe('G')} ${res === 'sim' ? 'vencer' : 'falhar'}${tag === 'treino' ? ' no treino' : ''}`, ev.instante.cap, vistos, ev.id); }
        for (const w of ev.testemunhas || []) { const i = __ag.idDe.get(w); if (i && __ag.A[i] && ev.papeis.resultado === 'sim' && __ag.tr(i).competitividade > 0.6 && ['antagonista', 'figurante'].includes(__ag.A[i].papel)) __ag.mudarRelacao(i, 'G', 'inveja', 0.5, 'viu o protagonista vencer', ev.instante.cap, ev.id); }
      }
      if (ev.tipo === 'ferir' && pa && __ag.A[pa]) { __ag.A[pa].necessidades.fisica = lim(__ag.A[pa].necessidades.fisica + 0.3, 0, 1); if (ag && __ag.A[ag]) { __ag.mudarRelacao(pa, ag, 'medo', 1, 'foi ferido', ev.instante.cap, ev.id); const c0 = __ag.R[pa]?.[ag]?.confianca || 0; if (__ag.evolucaoRelacional && c0 >= 3) __ag.mudarRelacao(pa, ag, 'confianca', -(c0 + 3), `traição: ${__ag.nomeDe(ag)} o feriu`, ev.instante.cap, ev.id, { transformador: true }); } } // v4.89: ferido por quem confiava
    }
  };
  __ag.registrarCiclo = function registrarCiclo(id, c) { const ag = __ag.A[id]; const x = { ...c, perceber: ag.percebidos || 0, crencas: ag.crencas.size }; ag.percebidos = 0; (ag.bdi ||= []).push(x); if (ag.bdi.length > 5) ag.bdi.shift(); __ag.BDI.ciclos++; return x; };
  __ag.chancePersuasao = function chancePersuasao(de, alvo, tipo, { apelo = null, oferta = 0.5, custo = 0.3, forca = 0.5, segredo = null, alvoCreQueSabe = true } = {}) {
    const t = __ag.A[alvo].tracos; const r = __ag.R[alvo]?.[de] || {}; const pd = __ag.perfis[alvo]?.padroes || {}; const c2 = (x) => ((x ?? 0.5) - 0.5) * 2;
    const conf = Math.max(-1, Math.min(1, (r.confianca || 0) / 10)); const medo = Math.max(0, Math.min(1, (r.medo || 0) / 10)); const parte = [];
    const add = (k, v) => { parte.push([k, +v.toFixed(3)]); return v; };
    let p = 0;
    if (tipo === 'argumento') { p = add('base', 0.3) + add('confiança em quem fala', 0.25 * conf) + add('adaptabilidade', 0.15 * c2(t.adaptabilidade)) + add('orgulho', -0.15 * c2(t.orgulho)) + add('o valor a que apela', apelo && pd[apelo] != null ? 0.25 * Math.max(-1, Math.min(1, pd[apelo] / 10)) : 0); }
    else if (tipo === 'oferta') { p = add('base', 0.25) + add('o que ganha menos o que custa', 0.5 * (oferta - custo)) + add('ambição', 0.15 * c2(t.ambicao)) + add('confiança em quem oferece', 0.15 * conf) + add('honestidade', -0.1 * c2(t.honestidade)); }
    else if (tipo === 'ameaca') { const cred = Math.max(0, Math.min(1, 0.5 * forca + 0.5 * medo)); p = add('base', 0.15) + add('ameaça crível', 0.45 * cred) + add('prudência', 0.15 * c2(t.prudencia)) + add('orgulho', -0.2 * c2(t.orgulho)) + add('agressividade', -0.15 * c2(t.agressividade)); }
    else if (tipo === 'chantagem') { if (!segredo) return { chance: 0, porque: [['sem segredo', 0]], motivo: 'chantagem sem segredo' }; if (!alvoCreQueSabe) return { chance: 0.05, porque: [['não acredita que o outro saiba', 0]], motivo: `${__ag.A[alvo].nome} não acredita que ${__ag.A[de].nome} saiba do segredo` }; p = add('base', 0.2) + add('o peso do segredo', 0.5 * Math.max(0, Math.min(1, segredo.peso ?? 0.6))) + add('prudência', 0.15 * c2(t.prudencia)) + add('orgulho', -0.2 * c2(t.orgulho)); }
    return { chance: +Math.max(0.05, Math.min(0.95, p)).toFixed(3), porque: parte.sort((a, b) => Math.abs(b[1]) - Math.abs(a[1])).slice(0, 3), motivo: null };
  };
  __ag.persuadir = function persuadir(de, alvo, tipo, objetivo, cap, opt = {}) {
    if (!__ag.A[de] || !__ag.A[alvo] || de === alvo) return null; if (!__ag.TIPOS_PERSUASAO.includes(tipo)) throw new Error(`meio de persuasão desconhecido: ${tipo} (${__ag.TIPOS_PERSUASAO.join(', ')})`);
    const ch = __ag.chancePersuasao(de, alvo, tipo, opt); const ok = ch.chance > 0.05 && __ag.rnd() < ch.chance; __ag.PERS.tentativas++; (__ag.PERS.porTipo[tipo] ||= { tentativas: 0, sucessos: 0 }).tentativas++;
    const fonte = tipo === 'ameaca' || tipo === 'chantagem' ? 'coercao' : tipo === 'oferta' ? 'interesse' : opt.apelo && __ag.fontes[opt.apelo] ? opt.apelo : 'interesse';
    const causa = `${__ag.A[de].nome} tentou ${({ argumento: 'convencer', oferta: 'comprar', ameaca: 'ameaçar', chantagem: 'chantagear' })[tipo]} ${__ag.A[alvo].nome}`;
    let o = null;
    if (ok) {
      __ag.PERS.sucessos++; __ag.PERS.porTipo[tipo].sucessos++;
      o = { id: `${alvo}:${tipo}:${de}:${cap}`, descricao: objetivo.descricao, categoria: objetivo.categoria || 'social', pred: { ...(objetivo.pred || {}) }, origem: tipo === 'argumento' || tipo === 'oferta' ? 'persuasao' : 'coercao', estado: 'ativo', falhas: 0, por: de, meio: tipo, fonteForcada: fonte, desde: cap };
      __ag.A[alvo].objetivos.push(o);
      const at = ((__ag.A[alvo].motivacao ||= { at: {}, n: 0 }).at); const gat = { argumento: `convencido por ${__ag.A[de].nome}`, oferta: `oferta de ${__ag.A[de].nome}`, ameaca: `ameaçado por ${__ag.A[de].nome}`, chantagem: `chantageado por ${__ag.A[de].nome}` }[tipo];
      at[fonte] = { i: Math.max(at[fonte]?.i || 0, __ag.fontes[fonte]?.intensidade ?? 0.6), gatilho: gat, desde: at[fonte]?.desde ?? cap, ultimo: cap }; __ag.marcarRelevante(alvo, 'algo mudou de vez: ' + causa, cap);
    }
    if (tipo === 'ameaca' || tipo === 'chantagem') { __ag.mudarRelacao(alvo, de, 'medo', ok ? 2 : 1, causa, cap); __ag.mudarRelacao(alvo, de, 'ressentimento', ok ? 2 : 3, causa, cap); }
    else if (tipo === 'argumento' && ok) __ag.mudarRelacao(alvo, de, 'confianca', 1, causa, cap);
    const reg = { cap, de: __ag.A[de].nome, alvo: __ag.A[alvo].nome, tipo, chance: ch.chance, sucesso: ok, porque: ch.porque, motivo: ch.motivo, objetivo: objetivo.descricao, fonte: ok ? fonte : null };
    __ag.PERS.ultimas.push(reg); if (__ag.PERS.ultimas.length > 15) __ag.PERS.ultimas.shift(); return { ...reg, objetivoCriado: o?.id ?? null };
  };
  __ag.registrarPlano = function registrarPlano(id, cap, r) {
    __ag.PLN.planos++; if (r.gatilho === 'acao_fracassou' && r.mudou) __ag.PLN.falhasQueMudaramOPlano++; __ag.PLN.porGatilho[r.gatilho] = (__ag.PLN.porGatilho[r.gatilho] || 0) + 1; __ag.PLN.porMetodo[r.metodo] = (__ag.PLN.porMetodo[r.metodo] || 0) + 1;
    if (r.gatilho !== 'objetivo_mudou' || r.metodo !== 'direto') { __ag.PLN.ultimos.push({ cap, quem: __ag.A[id].nome, ...r }); if (__ag.PLN.ultimos.length > 15) __ag.PLN.ultimos.shift(); }
  };
  __ag.trocarIntencao = function trocarIntencao(id, nova, razao, cap) {
    const ag = __ag.A[id]; const velha = ag.intencao;
    if (velha && (!nova || velha.objetivo !== nova.objetivo)) { (ag.trocasDeIntencao ||= []).push({ cap, de: velha.descricao, para: nova?.descricao ?? null, razao }); if (ag.trocasDeIntencao.length > 6) ag.trocasDeIntencao.shift(); __ag.BDI.trocas++; __ag.BDI.porRazao[razao] = (__ag.BDI.porRazao[razao] || 0) + 1; }
    // P18-D-04: o plano interrompido por outra meta fica suspenso com o que faltava (como no executor de metas de planejador.js)
    if (velha && velha.plano?.length && (!nova || velha.objetivo !== nova.objetivo) && !/^(arco|cena):/.test(String(velha.objetivo)) && nova && !/^(arco|cena):/.test(String(nova.objetivo))) { const su = (ag.suspensos ||= {}); su[velha.objetivo] = { plano: [...velha.plano], custo: velha.custo, desde: cap, por: nova.descricao }; const ks = Object.keys(su); if (ks.length > 4) delete su[ks.sort((a, b) => su[a].desde - su[b].desde || a.localeCompare(b))[0]]; __ag.PLN.suspensos++; }
    ag.intencao = nova; return nova;
  };
  __ag.aprender = function aprender(id, tipo, texto, cap, extra = {}) { __ag.aprendizados.push({ cap, quem: __ag.nomeDe(id), tipo, texto, ...extra }); };
  __ag.registrarAtributo = function registrarAtributo(id, familia, chave, de, para, causa, cap, acontecimento) {
    __ag.RATR.n++; __ag.RATR.porFamilia[familia] = (__ag.RATR.porFamilia[familia] || 0) + 1;
    __ag.RATR.ultimas.push({ cap, quem: __ag.nomeDe(id), familia, chave, de, para, causa, acontecimento }); if (__ag.RATR.ultimas.length > 30) __ag.RATR.ultimas.shift();
  };
  __ag.mudarTraco = function mudarTraco(id, k, d, causa, cap, acontecimento) { const t = __ag.tr(id); const antes = t[k]; t[k] = +lim(t[k] + d).toFixed(3); if (t[k] !== antes) { __ag.A[id].evolucao.push({ cap, traco: k, de: antes, para: t[k], causa, acontecimento: acontecimento?.id ?? null }); __ag.registrarAtributo(id, 'tracos', k, antes, t[k], causa, cap, acontecimento); } };
  /** P18-I-03: mudança de atributo pedida de fora (arco, trama, universo); sem acontecimento que a cause, é recusada */
  __ag.mudarAtributo = function mudarAtributo(id, familia, chave, d, { causa = '', cap = null, acontecimento = null } = {}) {
    if (!__ag.A[id]) return { recusada: true, motivo: 'agente desconhecido' };
    if (!acontecimento || !acontecimento.id) { __ag.RATR.recusadas++; return { recusada: true, motivo: 'sem acontecimento que cause a mudança' }; }
    if (!causa) causa = acontecimento.descricao || acontecimento.id;
    if (familia === 'tracos') { if (!(chave in __ag.A[id].tracos)) return { recusada: true, motivo: `traço desconhecido: ${chave}` }; const antes = __ag.A[id].tracos[chave]; __ag.mudarTraco(id, chave, d, causa, cap, acontecimento); return { de: antes, para: __ag.A[id].tracos[chave] }; }
    if (familia === 'necessidades') { const ns = __ag.A[id].necessidades; if (!(chave in ns)) return { recusada: true, motivo: `necessidade desconhecida: ${chave}` }; const antes = ns[chave]; ns[chave] = +lim(antes + d, 0, 1).toFixed(3); if (ns[chave] !== antes) __ag.registrarAtributo(id, familia, chave, antes, ns[chave], causa, cap, acontecimento); return { de: antes, para: ns[chave] }; }
    return { recusada: true, motivo: `família sem mudança direta: ${familia}` };
  };
  __ag.praticar = function praticar(id, tag, sucesso, cap, oque = '', aco = null) {
    const h = (__ag.A[id].habilidades[tag] ||= { s: 0, f: 0 });
    sucesso ? h.s++ : h.f++;
    if (sucesso && h.s === 4) { __ag.aprender(id, 'especializacao', `especializou-se em ${tag}`, cap); __ag.registrarAtributo(id, 'competencias', tag, 'praticante', 'especialista', `especializou-se em ${tag}`, cap, aco); }
    const tz = __ag.A[id].traumas.find((x) => x.tag === tag && !x.superado);
    if (sucesso && tz && cap - tz.desde >= 2) { tz.superado = cap; __ag.aprender(id, 'trauma superado', `voltou a arriscar em ${tag} e deu certo`, cap); __ag.registrarAtributo(id, 'medos', tag, 'trauma', 'superado', `voltou a arriscar em ${tag} e deu certo`, cap, aco); __ag.mudarTraco(id, 'risco', 0.04, 'superou um medo', cap, aco); }
    if (!sucesso && oque) { __ag.A[id].erros.push({ cap, oque }); if (__ag.A[id].erros.length > 40) __ag.A[id].erros.shift(); }
  };
  __ag.transmitir = function transmitir(de, para, tag, cap) {
    const h = (__ag.A[para].habilidades[tag] ||= { s: 0, f: 0 }); h.s++;
    __ag.aprender(para, 'transmissao', `aprendeu ${tag} com ${__ag.nomeDe(de)}`, cap);
  };

  // ───────── necessidades (seção 21) ─────────
  __ag.atualizarNecessidades = function atualizarNecessidades(id, cap, passos = 1) {
    const ag = __ag.A[id]; const t = ag.tracos; const p = __ag.P[id];
    const peso = { fisica: 1, psicologica: 1.4 - t.risco, emocional: 0.6 + t.empatia * 0.8, social: 0.4 + t.sociabilidade * 1.2, material: 0.6 + t.prudencia * 0.8, intelectual: 0.4 + t.curiosidade * 1.2, existencial: 0.5 + t.ambicao, estrategica: 0.4 + t.ambicao * 0.6 + t.competitividade * 0.4 };
    for (const n of NECESSIDADES) ag.necessidades[n] = +lim(ag.necessidades[n] + DERIVA[n] * peso[n] * passos, 0, 1).toFixed(3);
    if (p.ferido || (p.energia ?? 100) < 40) ag.necessidades.fisica = lim(ag.necessidades.fisica + 0.2, 0, 1);
    if (ag.traumas.some((x) => !x.superado)) ag.necessidades.psicologica = lim(ag.necessidades.psicologica + 0.05, 0, 1);
  };
  __ag.registrarDever = function registrarDever(id, fere, ficou) {
    const ch = id + '|' + fere.o.id + '|' + (ficou?.o.id ?? '-'); if (__ag.vistosDev.has(ch)) return; __ag.vistosDev.add(ch); if (__ag.vistosDev.size > 400) __ag.vistosDev.clear();
    if (!ficou) { __ag.DEV.todasFeriam++; return; } __ag.DEV.barradas++; for (const v of fere.viola) __ag.DEV.porDever[v] = (__ag.DEV.porDever[v] || 0) + 1;
    __ag.DEV.ultimas.push({ quem: __ag.A[id].nome, barrada: fere.o.descricao, fere: fere.viola, valia: fere.u, ficou: ficou.o.descricao, valiaFicou: ficou.u }); if (__ag.DEV.ultimas.length > 12) __ag.DEV.ultimas.shift();
  };
  __ag.psiqueDe = function psiqueDe(id) {
    const ag = __ag.A[id]; const t = ag.tracos; const pd = __ag.perfis[id]?.padroes || {}; const c = (x) => +Math.max(0, Math.min(1, x)).toFixed(3);
    const valores = Object.fromEntries(Object.entries(pd).map(([k, v]) => [k, +Math.max(-1, Math.min(1, v / 10)).toFixed(3)]));
    const vieses = { otimismo: c(0.3 + 0.4 * (t.risco - 0.5) + 0.2 * (t.ambicao - 0.5)), aversaoPerda: c(0.3 + 0.5 * (t.prudencia - 0.5)), statusQuo: c(0.3 + 0.4 * (t.paciencia - 0.5) - 0.4 * ((t.adaptabilidade ?? 0.5) - 0.5)), confirmacao: c(0.3 + 0.4 * (t.orgulho - 0.5)), ancoragem: c(0.3 + 0.3 * (0.5 - t.criatividade)) };
    return psiqueDoAgente(ag, { valores, vieses });
  };
  __ag.opcaoPsique = function opcaoPsique(o, atual = false) {
    const b = opcaoDoObjetivo(o); return { id: o.id, tracos: __ag.TRACO_DA_CATEGORIA[o.categoria] || { sociabilidade: 0.5 }, valores: b.valores || {}, risco: b.risco, ganho: b.beneficio, perda: b.reversivel ? 0 : b.custo, manter: atual };
  };
  // ───────── escolher objetivo, com conflito interno (seções 21 e 22) ─────────
  __ag.candidatos = function candidatos(id) {
    const ag = __ag.A[id]; const t = ag.tracos; const out = [];
    for (const o of ag.objetivos) if (o.estado === 'ativo' && !satisfaz(ag.estado, o.pred)) out.push({ o, u: +(0.45 + 0.25 * t.ambicao + 0.2 * ag.necessidades.estrategica + 0.15 * t.disciplina - 0.06 * o.falhas + (o.fonteForcada ? 0.5 * (__ag.motiv(id).ler(o.fonteForcada)?.intensidade || 0) : 0)).toFixed(3) }); /* P18-F-03: o objetivo imposto pesa pela força da fonte que o impôs */
    for (const [n, [pred, cat]] of Object.entries(NEC_OBJ)) if (ag.necessidades[n] > 0.55 && !satisfaz(ag.estado, pred)) out.push({ o: { id: `${id}:nec:${n}`, descricao: { fisica: 'recuperar as forças', material: 'juntar recursos', intelectual: 'entender o que está acontecendo', social: 'estar com alguém' }[n], pred, categoria: cat, origem: 'necessidade', necessidade: n, estado: 'ativo', falhas: 0 }, u: +(0.25 + 0.6 * ag.necessidades[n] + (n === 'fisica' ? 0.2 * t.prudencia : 0) - (n === 'fisica' ? 0.15 * t.impulsividade : 0)).toFixed(3) });
    // P18-D-02 (seção 147): a psicologia multicamadas (traços, valores e vieses de psicologia.js) entra na utilidade,
    // com peso pesoPsique (experimento `psicologia`; 0 = só registra). O viés de status quo favorece a intenção atual.
    if (out.length) { const ps = __ag.psiqueDe(id); const it = ag.intencao?.objetivo; for (const c of out) { const d = decidirPsique(ps, [__ag.opcaoPsique(c.o, c.o.id === it)]); c.psi = d.utilidades[0][1]; c.psiPorque = d.porque; if (__ag.pesoPsique) c.u = +(c.u + __ag.pesoPsique * c.psi).toFixed(3); } __ag.PSI.avaliacoes += out.length; }
    // v4.96 · P18-A-02: com utilidadePorCriterios, a utilidade mistura a nota dos critérios de avaliação (experimento)
    if (__ag.utilidadePorCriterios) for (const c of out) c.u = +(0.6 * c.u + 0.4 * avaliarOpcao(opcaoDoObjetivo(c.o), __ag.paraCriterios(id), { criterios: __ag.criterios }).nota).toFixed(3);
    out.sort((a, b) => b.u - a.u || a.o.id.localeCompare(b.o.id));
    // P18-D-03 (seção 147): restrição dura antes de preferência. A opção que fere um dever absoluto do agente vai para o fim,
    // por mais que valha; só é escolhida se todas ferem (e isso fica dito)
    const dv = deveresDe(__ag.paraCriterios(id)); if (!dv.length || !out.length) return out;
    for (const c of out) c.viola = violacoesDe(opcaoDoObjetivo(c.o), dv);
    const ok = out.filter((c) => !c.viola.length); if (ok.length === out.length) return out;
    const fere = out.filter((c) => c.viola.length); if (fere[0] === out[0]) __ag.registrarDever(id, fere[0], ok[0] || null);
    return [...ok, ...fere];
  };
  __ag.paraCriterios = function paraCriterios(id) {
    const ag = __ag.A[id]; const pf = __ag.perfis[id] || {}; const conf = {}; const nomes = {};
    for (const b of __ag.ids) if (b !== id) { conf[b] = Math.max(-1, Math.min(1, (__ag.R[id]?.[b]?.confianca || 0) / 10)); nomes[b] = __ag.nomeDe(b); }
    return { tracos: ag.tracos, padroes: pf.padroes || {}, desejos: pf.desejos || {}, ser: pf.ser || {}, deveres: pf.deveres || [], recursos: ag.estado.recursos || 0, confianca: conf, nomes };
  };
  __ag.contextoFontes = function contextoFontes(id, cap) {
    const ag = __ag.A[id]; const pf = __ag.perfis[id] || {}; const rel = {}; const nomes = {};
    for (const b of __ag.ids) if (b !== id && __ag.R[id]?.[b]) { rel[b] = __ag.R[id][b]; nomes[b] = __ag.nomeDe(b); }
    const abalo = __ag.transformadosLog.filter((x) => cap - x.cap <= 1 && (x.de === ag.nome || x.para === ag.nome)).length;
    return { necessidades: ag.necessidades, tracos: ag.tracos, desejos: pf.desejos || {}, gostos: pf.gostos || {}, padroes: pf.padroes || {}, papel: ag.papel, metas: ag.objetivos.filter((o) => o.origem === 'meta' && o.estado === 'ativo').length,
      rel, nomes, feridos: __ag.ids.filter((b) => __ag.P[b]?.ferido), ferido: !!__ag.P[id].ferido, fama: __ag.fama[id]?.soma || 0, repeticao: ag.sequencia.n, acaoRepetida: ag.sequencia.acao, habitos: Object.keys(ag.habitos), dissonancias: ag.dissonancias || 0, abalo };
  };
  __ag.contraTraco = function contraTraco(id, a, nome, fa, cap) {
    const t = __ag.A[id].tracos; const tags = a.tags || []; let contra = null;
    if (a.desonesta && t.honestidade > 0.65) contra = 'honestidade';
    else if (tags.includes('violencia') && t.agressividade < 0.35) contra = 'agressividade';
    else if ((a.risco || 0) >= 0.3 && t.prudencia > 0.7) contra = 'prudencia';
    else if (tags.includes('descanso') && t.disciplina > 0.75 && fa.fonte === 'habito') contra = 'disciplina';
    if (!contra) return null;
    const r = criticoPsicologico(psiqueDoAgente(__ag.A[id]), { contra: { traco: contra, sentido: -1 } }, { fonte: fa }, cap);
    if (r.ok) { __ag.CT.aceitas++; __ag.CT.porFonte[fa.fonte] = (__ag.CT.porFonte[fa.fonte] || 0) + 1; } else __ag.CT.fora++;
    const reg = { cap, quem: __ag.A[id].nome, acao: nome, traco: contra, fonte: fa.fonte, gatilho: fa.gatilho, deliberada: fa.deliberada, aceita: r.ok, motivo: r.motivo };
    __ag.CT.ultimas.push(reg); if (__ag.CT.ultimas.length > 20) __ag.CT.ultimas.shift();
    return { traco: contra, aceita: r.ok, motivo: r.motivo };
  };
  __ag.porqueDe = function porqueDe(id, acao, o, fa) {
    const cad = construirCadeia({ acao, objetivo: o, fonte: fa, agente: { nome: __ag.A[id].nome, papel: __ag.A[id].papel, ser: __ag.perfis[id]?.ser, serDaMeta: __ag.perfis[id]?.serDaMeta } }); const v = validarCadeia(cad);
    __ag.PQ.verificadas++; __ag.PQ.profundidade += cad.length; for (const n of cad) __ag.PQ.porNivel[n.nivel] = (__ag.PQ.porNivel[n.nivel] || 0) + 1; if (cad.some((n) => n.nivel === 'ser')) __ag.PQ.agentesComSer[__ag.A[id].nome] = true; const r = cad[cad.length - 1]; __ag.PQ.porRaiz[r.tipo] = (__ag.PQ.porRaiz[r.tipo] || 0) + 1;
    if (!v.ok) { __ag.PQ.invalidas++; if (v.erros.some((e) => e.startsWith('ciclo'))) __ag.PQ.ciclos++; if (__ag.PQ.erros.length < 10) __ag.PQ.erros.push({ quem: __ag.A[id].nome, acao, erros: v.erros }); }
    if (v.ok) __ag.indicePQ().registrar(id, cad); /* P18-B-03: índice para as consultas por quê / para quê */
    const txt = lerCadeia(cad); if (acao) { __ag.PQ.exemplos.push({ quem: __ag.A[id].nome, porque: txt }); if (__ag.PQ.exemplos.length > 8) __ag.PQ.exemplos.shift(); }
    return txt;
  };
  __ag.atualizarFontes = function atualizarFontes(id, cap) { const fer = !!__ag.P[id]?.ferido; if (fer && !__ag.A[id].feridoVisto) __ag.marcarRelevante(id, 'ferimento', cap); __ag.A[id].feridoVisto = fer; __ag.motiv(id).atualizar(__ag.contextoFontes(id, cap), cap); };
  __ag.fonteDaEscolha = function fonteDaEscolha(id, o) { const f = __ag.motiv(id).fonteDe(o.categoria, { meta: o.origem === 'meta' }); __ag.MOT.atribuicoes++; __ag.MOT.porFonte[f.fonte] = (__ag.MOT.porFonte[f.fonte] || 0) + 1; if (!f.intensidade) __ag.MOT.semMotivoMaior++; return f; };
  __ag.registrarAvaliacao = function registrarAvaliacao(id, cap, cs, escolhido) {
    if (!cs.length) return null;
    const alt = cs.slice(0, 3); const ops = alt.map((c, i) => opcaoDoObjetivo(c.o, { alternativa: i === 0 ? (alt[1] ? opcaoDoObjetivo(alt[1].o).beneficio : null) : opcaoDoObjetivo(alt[0].o).beneficio }));
    const cmp = compararOpcoes(ops, __ag.paraCriterios(id), { criterios: __ag.criterios }); const esc = cmp.avaliacoes.find((x) => x.descricao === escolhido?.descricao) || cmp.avaliacoes[0];
    __ag.AVAL.n++; if (cmp.decisivo) __ag.AVAL.decisivo[cmp.decisivo] = (__ag.AVAL.decisivo[cmp.decisivo] || 0) + 1;
    const fm = escolhido ? __ag.fonteDaEscolha(id, escolhido) : null;
    const reg = { cap, agente: id, quem: __ag.A[id].nome, escolha: escolhido?.descricao ?? null, fonte: fm?.fonte ?? null, gatilho: fm?.gatilho ?? null, porque: escolhido ? __ag.porqueDe(id, null, escolhido, fm) : null, nota: esc.nota, explicacao: esc.explicacao, melhorPelosCriterios: cmp.escolha, divergeDosCriterios: !!escolhido && cmp.escolha !== escolhido.descricao, decisivo: cmp.decisivo, porque: cmp.porque, notas: Object.fromEntries(Object.entries(esc.criterios).map(([k, v]) => [k, v.nota])) };
    { const [p1, p2] = cmp.avaliacoes; if (p2 && Math.abs(p1.nota - p2.nota) < 0.01) { __ag.DEV.empatesDeCriterios++; __ag.DEV.dilemasDeCriterios.push({ cap, quem: __ag.A[id].nome, opcoes: [p1.descricao, p2.descricao], notas: [p1.nota, p2.nota], escolha: escolhido?.descricao ?? null, sacrificio: escolhido ? [p1.descricao, p2.descricao].filter((x) => x !== escolhido.descricao) : null, desempate: !escolhido ? 'hesitou' : [p1.descricao, p2.descricao].includes(escolhido.descricao) ? 'a utilidade (fonte e necessidade) desempatou' : 'escolheu outra coisa, pela utilidade' }); if (__ag.DEV.dilemasDeCriterios.length > 12) __ag.DEV.dilemasDeCriterios.shift(); reg.empateDeCriterios = true; } } /* P18-D-03 */
    if (reg.divergeDosCriterios) __ag.AVAL.divergentes++; /* a escolha veio de outra coisa (necessidade urgente, compromisso): fica visível */
    __ag.AVAL.ultimas.push(reg); if (__ag.AVAL.ultimas.length > 30) __ag.AVAL.ultimas.shift();
    return reg;
  };
  // ───────── v5.4 · P18-C-02 (seção 146): reavaliação contínua com compromisso e custo de abandono ─────────
  // Cada acontecimento relevante para o agente (relação que mudou de verdade, um objetivo dele que terminou, ferimento, algo
  // transformador) marca uma reavaliação: na próxima escolha, a intenção atual é comparada com a melhor alternativa, pela
  // utilidade e pelos critérios (criterios.js). Só troca além do limiar: compromisso (0,1 + 0,15 × disciplina) mais o custo
  // de abandonar o que já investiu (tempo na intenção, replanejamentos), que pesa mais em quem é paciente; com o experimento
  // custoDeAbandono o custo entra na decisão; sem ele, é medido e registrado ao lado. Toda reavaliação fica registrada.
  __ag.marcarRelevante = function marcarRelevante(id, motivo, cap) { if (!__ag.A[id]) return; const l = (__ag.REAV.pendente[id] ||= []); if (l.length < 4 && !l.includes(motivo)) l.push(motivo); };
  __ag.custoDeAbandono = function custoDeAbandono(id, cap) {
    const it = __ag.A[id].intencao; if (!it || /^(arco|cena):/.test(String(it.objetivo))) return 0; const t = __ag.A[id].tracos;
    const o = __ag.A[id].objetivos.find((x) => x.id === it.objetivo); if (!o) return 0; /* o investido mora no objetivo: passos dados e tempo desde que começou */
    return +Math.min(0.25, (0.012 * Math.min(10, o.passos || 0) + 0.008 * Math.min(10, Math.max(0, cap - (o.investidoDesde ?? cap)))) * (0.5 + t.paciencia) * (0.6 + 0.8 * (1 - t.adaptabilidade))).toFixed(3);
  };
  __ag.reavaliar = function reavaliar(id, cap, c, escolhido) {
    const motivos = __ag.REAV.pendente[id]; if (!motivos?.length) return null; delete __ag.REAV.pendente[id];
    const ag = __ag.A[id]; const atual = ag.intencao && c.find((z) => z.o.id === ag.intencao.objetivo); const melhorOutra = c.find((z) => !atual || z.o.id !== atual.o.id);
    if (!atual || !melhorOutra) return null;
    const pc = __ag.paraCriterios(id); const na = avaliarOpcao(opcaoDoObjetivo(atual.o), pc, { criterios: __ag.criterios }).nota; const nb = avaliarOpcao(opcaoDoObjetivo(melhorOutra.o), pc, { criterios: __ag.criterios }).nota;
    const ganho = +(melhorOutra.u - atual.u).toFixed(3); const lim = __ag.limiarCompromisso(id); const custo = __ag.custoDeAbandono(id, cap);
    const trocou = !!escolhido && escolhido.id !== atual.o.id; const retidaPeloCusto = !trocou && ganho >= lim && ganho < lim + custo;
    __ag.REAV.n++; if (trocou) __ag.REAV.trocas++; else __ag.REAV.mantidas++; if (retidaPeloCusto) __ag.REAV.retidasPeloCusto++; for (const m of motivos) { const k = /^algo mudou de vez/.test(m) ? 'transformador' : m === 'ferimento' ? 'ferimento' : / mudou$/.test(m) ? 'relação: ' + m.split(' ')[1] : 'objetivo terminou'; __ag.REAV.porMotivo[k] = (__ag.REAV.porMotivo[k] || 0) + 1; }
    const reg = { cap, quem: ag.nome, motivos: [...motivos], atual: atual.o.descricao, alternativa: melhorOutra.o.descricao, ganho, limiar: lim, custoAbandono: custo, criterios: { atual: na, alternativa: nb }, trocou, decisao: trocou ? `trocou: a alternativa valia ${ganho} a mais (limiar ${lim}${__ag.custoDeAbandonoLigado ? ` + custo ${custo}` : ''})` : ganho < lim ? `manteve: o ganho (${ganho}) não passa do compromisso (${lim})` : `manteve: o ganho (${ganho}) não paga o compromisso e o que já investiu (${lim} + ${custo})` };
    __ag.REAV.ultimas.push(reg); if (__ag.REAV.ultimas.length > 20) __ag.REAV.ultimas.shift();
    return reg;
  };
  __ag.escolher = function escolher(id, cap) { const c0 = __ag.candidatos(id); if (__ag.pesoPsique && c0.length > 1) { const sem = [...c0].sort((a, b) => (b.u - __ag.pesoPsique * b.psi) - (a.u - __ag.pesoPsique * a.psi) || a.o.id.localeCompare(b.o.id))[0]; if (sem !== c0[0]) { __ag.PSI.mudouEscolha++; __ag.PSI.ultimas.push({ cap, quem: __ag.A[id].nome, escolha: c0[0].o.descricao, semPsique: sem.o.descricao, porque: c0[0].psiPorque.map(([k, v]) => `${k} ${v}`).join(', ') }); if (__ag.PSI.ultimas.length > 12) __ag.PSI.ultimas.shift(); } } const r = __ag.escolher0(id, cap, c0); __ag.reavaliar(id, cap, c0, r); if (c0.length) { const reg = __ag.registrarAvaliacao(id, cap, c0, r); const d = __ag.dilemas[__ag.dilemas.length - 1]; if (reg && d && d.agente === id && d.cap === cap && !d.criterios) d.criterios = { nota: reg.nota, porque: reg.porque, explicacao: reg.explicacao }; } return r; };
}
