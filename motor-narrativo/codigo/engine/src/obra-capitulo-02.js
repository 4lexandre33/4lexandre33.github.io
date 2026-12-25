/**
 * Motor narrativo — v5.47 · P15-A-01: obra-capitulo-02 — parte de gerarObra (obra.js), movida para um módulo próprio.
 * Responsabilidade: v4.55: com decisaoSeparada, uma frase pronta (sentença inteira) não volta mais de duas vezes na; v2.6 · transação: a frase aprovada confirma o que o texto dela mexeu no mundo; a rejeitada des; v2.6 · 48: críticos antes de aceitar — concordância e elemento repetido rejeitam o candidato (ou co; v4.61 · BUG-027: o que a cena já sabe para fundamentar uma expressão de importância; v4.56: com decisaoSeparada, o acontecimento decidido que a frase anterior acabou de contar fica; v4.2 · P01-B: auditoria de transação — com opcoes.auditarTransacoes, compara a pegada de cada subsiste.
 * Contrato: recebe o contexto da obra (__ob) e o do capítulo (__cap) e só lê e escreve os campos
 * listados em CONTRATO. Gerado por codemod; o comportamento é o mesmo de antes (texto idêntico pelos hashes).
 */
import { NEG_EMO, NEG_RX, PARES, PEGA_PROSA, POS_EMO, POS_RX, SOLTA_PROSA, VAZIAS2, VERBOS_DO_MUNDO, VERBOS_SEM_MUNDO, VERBOS_SO_PROSA, cap, contar, contradizEvento, contrair, criticoDialogo, expressoesDe, frasesDeChegada, funcaoDe, fundamentar, gerador, operacaoDe, rejeitarCandidato, verboDoMundo, verificarPragmatica } from './obra-base.js';
export const CONTRATO = Object.freeze({"responsabilidade":"v4.55: com decisaoSeparada, uma frase pronta (sentença inteira) não volta mais de duas vezes na; v2.6 · transação: a frase aprovada confirma o que o texto dela mexeu no mundo; a rejeitada des; v2.6 · 48: críticos antes de aceitar — concordância e elemento repetido rejeitam o candidato (ou co; v4.61 · BUG-027: o que a cena já sabe para fundamentar uma expressão de importância; v4.56: com decisaoSeparada, o acontecimento decidido que a frase anterior acabou de contar fica; v4.2 · P01-B: auditoria de transação — com opcoes.auditarTransacoes, compara a pegada de cada subsiste","modulo":"obra-capitulo-02","funcoes":["capitulo3"],"obra":["$falharDepois","$idxAntes","AF","AG","APR","CAS","CRIA","CRIT","DEC","DIARIO","DISC","DIV","DLG","E","EXP","EXPR","FOC","G","HOOKS_PROSA","HR","JANELA","LM","MT","MW","NARR","NI","NOMES_RX","NUC","OBS","P","PESO","REL","RE_NOMES","SATURACAO","SEGREDOS","TOM","U","VIAJ","achaQueSabe","capAtual","chaveMolde","cont","dentroDeTentativa","emitir","escolher","local","mudarRel","opcoes","pensadosObra","planejando","ressemear","rnd","rndDe","sincronizarHora","usadas","usoMolde","usoMoldeVelho"],"capitulo":["ATOS_DA_CENA","AUD","AVULSO","CONSEQ_NEG","CTX_LIVRE","GD","JANELA_SAT","LIM_SAT","PAUTA","REACAO","RET","ROT","SAT","SEG_REP","SLOT","TX_PROSA","aceita","antConteudo","ausentes0","c","cenaAtual","cenaEv","checar","checarParte","comMarco","comecos","comoPlano","composta","contar3","contar3ok","contar4","conteudo","contextoRetorico","copiarCtx","criticar0","ctx","dramatizarAto","elipticos","ensinar","escolhaDaFala","faixaAlvo","fecharPauta","fecharRoteiro","frase","frase0","frases","itemRoteiro","ligarUltima","longa","marcar","marcarFrase","marcarSaturacao","minus","montarPauta","montarRoteiro","mortosNoInicio","muitoLonga","nTam","noticiasCap","novosDesde","palavras","pctx","pegadas","pparte","reaplicarPlanoNaPosse","recentes","ref","reforcarLonga","rej0","restaurarCtx","roteiroLog","sabe","saturada","somaTam","sortearFaixa","tentar","toks","ultimaFala","usoReacao","vezesFrase","vistos3","vistos4"]});
export const CAMADA = 'realizacao'; // MN-A06

export function capitulo3(__ob, __cap) {
    __cap.noticiasCap = new Set();
    __cap.mortosNoInicio = new Set(Object.keys(__ob.P).filter((k) => __ob.P[k].vivo === false)); __cap.ausentes0 = __ob.cont.falasDeAusentesSemReparo || 0;
    if (!__ob.EXP.semLinguagem) { __ob.DISC.novoCapitulo(); __ob.DIV.novoCapitulo(); }
    __ob.capAtual = __cap.c + 1; // v4.56: as decisões do começo do capítulo contam do zero (também numa retomada)
    if (__cap.c === 0) __ob.E.inicializar(); else __ob.E.inicioCapitulo(__cap.c + 1);
    __ob.ressemear(__cap.c + 1); if (__cap.c > 0) __ob.REL.novoCapitulo(__ob.rndDe('relogio')); __ob.sincronizarHora(); __ob.MW.sit.cap = __cap.c + 1;
    __ob.AF.decair(0.35); // dias entre capítulos: a emoção baixa, o humor volta ao temperamento
    __ob.P.G.energia = __ob.P.G.ferido ? 60 : 100; // entre capítulos, descanso
    __cap.frases = []; __cap.marcar('plano');
    if (__ob.VIAJ && __cap.c === 0) for (const t of frasesDeChegada(__ob.VIAJ, __ob.U.energia)) __cap.frases.push({ texto: t, tipo: 'acao', quem: 'G', funcao: 'expor', fonte: 'chegada do viajante', pov: 'G', semVoc: true });
    else if (__ob.VIAJ && __ob.VIAJ.ausentes.length && __cap.c > 0 && __ob.rnd() < 0.6) { const r = __ob.VIAJ.ausentes[__cap.c % __ob.VIAJ.ausentes.length]; __cap.frases.push({ texto: [`${__ob.P.G.nome} pensou em ${r.nome}, que tinha ficado em ${__ob.VIAJ.origem.nome}.`, `Às vezes ${__ob.P.G.nome} se pegava esperando ver ${r.nome} numa esquina, e lembrava que não ia.`, `Havia dias em que ${r.nome} fazia mais falta do que o próprio mundo.`, `${__ob.P.G.nome} guardou uma coisa para contar a ${r.nome}, se um dia voltasse.`][__cap.c % 4], tipo: 'interior', quem: 'G', funcao: 'expor', fonte: 'memória do viajante', pov: 'G', semVoc: true }); }
    __cap.palavras = 0;
    __cap.ctx = { ultimo: null, mencoes: {}, penultimoOutros: [], lembrancas: 0 };
    // ── orçamento de repetição: trechos de 4 palavras e começos de frase já usados no capítulo
    __cap.vistos4 = new Set();
    __cap.comecos = new Map();
    __cap.recentes = [];
    __cap.somaTam = 0, __cap.nTam = 0;
    __cap.toks = (t) => t.toLowerCase().match(/[\p{L}\d]+/gu) || [];
    __cap.vistos3 = new Map();
    __cap.conteudo = (w) => w.filter((x) => x.length > 3 && !VAZIAS2.has(x));
    // ritmo humano: o tamanho da próxima frase é sorteado (curta, média, longa, muito longa)
    __cap.faixaAlvo = null;
    __cap.sortearFaixa = () => { const r = __ob.rnd(); __cap.faixaAlvo = r < 0.17 ? [1, 7] : r < 0.40 ? [8, 16] : r < 0.70 ? [17, 28] : [29, 70]; };
    __cap.reforcarLonga = () => { __cap.faixaAlvo = __ob.rnd() < 0.6 ? [17, 28] : [12, 22]; }; // distribuição medida em prosa humana
    __cap.sortearFaixa();
    __cap.antConteudo = new Set(); // palavras de conteúdo das duas últimas frases (atualizado a cada frase aceita)
    __cap.contar4 = (w, max) => { let r = 0; for (let i = 0; i + 4 <= w.length; i++) if (__cap.vistos4.has(w[i] + ' ' + w[i + 1] + ' ' + w[i + 2] + ' ' + w[i + 3]) && ++r > max) return r; return r; };
    __cap.contar3 = (w, max) => { let r = 0; for (let i = 0; i + 3 <= w.length; i++) if (__cap.vistos3.has(w[i] + ' ' + w[i + 1] + ' ' + w[i + 2]) && ++r > max) return r; return r; };
    __cap.contar3ok = (w) => __cap.contar3(w, Math.max(1, Math.floor(w.length / 8))) <= Math.max(1, Math.floor(w.length / 8));
    // v4.55: com decisaoSeparada, uma frase pronta (sentença inteira) não volta mais de duas vezes na janela de gerações;
    // só a prosa depende disso (as decisões já não dependem de a frase passar)
    __cap.SEG_REP = (t) => t.split(/(?<=[.!?])\s+/).filter((x) => x.length > 20);
    __cap.vezesFrase = (x) => { const k = __ob.chaveMolde(x); return __ob.usoMolde.get('dec:frase')?.get(k) ?? __ob.usoMoldeVelho.get('dec:frase')?.get(k) ?? 0; };
    __cap.JANELA_SAT = __ob.EXPR.janelaSaturacao ?? 10, __cap.SAT = (__ob.cont.saturacao ||= { recusadas: 0, centraisRepetidas: 0 });
    __cap.LIM_SAT = __ob.EXPR.limiteSaturacao ?? 2; // quantas vezes a mesma sentença pode aparecer dentro da janela
    __cap.saturada = (t) => { for (const x of __cap.SEG_REP(t)) { const l = __ob.SATURACAO.get(__ob.chaveMolde(x)); if (l && l.filter((cx) => __cap.c + 1 - cx < __cap.JANELA_SAT).length >= __cap.LIM_SAT) return true; } return false; };
    __cap.marcarSaturacao = (t) => { for (const x of __cap.SEG_REP(t)) { const k = __ob.chaveMolde(x); const l = __ob.SATURACAO.get(k); if (l) { l.push(__cap.c + 1); if (l.length > 4) l.shift(); } else __ob.SATURACAO.set(k, [__cap.c + 1]); } };
    __cap.marcarFrase = (t) => { if (!__ob.EXP.semSaturacao) __cap.marcarSaturacao(t); if (!__ob.DEC) return; let m = __ob.usoMolde.get('dec:frase'); if (!m) __ob.usoMolde.set('dec:frase', (m = new Map())); for (const x of __cap.SEG_REP(t)) m.set(__ob.chaveMolde(x), __cap.vezesFrase(x) + 1); };
    __cap.checar = (t, frouxo = false, fala = false) => {
      const w = __cap.toks(t);
      if (!w.length) return false;
      if (__ob.DEC && __cap.SEG_REP(t).some((x) => __cap.vezesFrase(x) >= (__ob.EXPR.limiteFrase ?? 3))) return false;
      const limite = frouxo === true ? Math.max(1, Math.floor(w.length / 6)) : (w.length >= 16 ? 1 : 0);
      if (!frouxo) {
        // testes baratos primeiro (mesmo resultado, menos trabalho)
        if (!fala && __cap.faixaAlvo && (w.length < __cap.faixaAlvo[0] || w.length > __cap.faixaAlvo[1])) return false;
        const ini = w[0] + ' ' + (w[1] || '');
        if ((__cap.comecos.get(ini) || 0) >= 2 || __cap.recentes.slice(-8).includes(ini)) return false;
        let eco = 0; const vistosEco = new Set();
        for (const x of w) if (x.length > 3 && !VAZIAS2.has(x) && __cap.antConteudo.has(x) && !vistosEco.has(x)) { vistosEco.add(x); if (++eco > 1) return false; }
        if (__cap.contar4(w, limite) > limite) return false;
        if (!__cap.contar3ok(w)) return false;
        return true; // (testado: barrar trechos de capítulos anteriores derrubou a nota de 81 para 58 — rejeitado; ver README v1.7)
      }
      if (__cap.contar4(w, limite) > limite) return false;
      if (frouxo === 'medio') return __cap.contar3(w, 99) <= Math.max(1, Math.floor(w.length / 5)) && !__cap.recentes.slice(-3).includes(w.slice(0, 2).join(' ')) && (w.length >= 12 || __ob.rnd() < 0.25);
      return true;
    };
    __cap.aceita = (t) => __cap.checar(t, false);
    // para partes de uma frase composta: só a repetição conta (o tamanho é o da frase inteira)
    __cap.checarParte = (t) => { const w = __cap.toks(t); return __cap.contar4(w, 0) === 0 && __cap.contar3(w, Math.floor(w.length / 8)) <= Math.floor(w.length / 8); };
    __cap.pparte = () => ({ aceita: __cap.checarParte, amb: __ob.local.amb, props: __cap.ctx.props, topico: __ob.rnd() < 0.5 ? __cap.ctx.topico : null });
    __cap.minus = (t) => (__ob.RE_NOMES.test(t) ? t : t.charAt(0).toLowerCase() + t.slice(1));
    /** Frase composta: duas orações aprovadas juntas por um conectivo (só quando o ritmo pede frase longa). */
    __cap.composta = (a, b, tipo, quem, c3 = null, extra = {}) => {
      if (c3 && b && !/[?!]$/.test(c3) && !/[?!]$/.test(b)) b = b.replace(/\.$/, '') + __ob.escolher([', e ', '; ', ' — '], 'con3') + __cap.minus(c3);
      if (!a || !b || /[?!]$/.test(a) || /[?!]$/.test(b) || /^(Ele esperou|Ela esperou|Nada aconteceu|Silêncio|Ninguém veio|Só isso|Ainda não|Quase|Bom|Pronto|Paciência)\./.test(a + b)) return false;
      if (!__ob.EXP.semLinguagem) { const fora = __ob.local.amb.some((x) => ['jardim', 'mato', 'campo', 'rua'].includes(x));
        const pontua = (x) => __ob.LM.pontuar(a.replace(/\.$/, '') + x + __cap.minus(b));
        const j = __ob.DISC.juntar(a, b, { foraDisponivel: fora, escolher: (l) => (__ob.LM ? l.reduce((m, x) => (pontua(x) > pontua(m) ? x : m), l[0]) : __ob.escolher(l, 'conDisc' + tipo)) });
        return j ? __cap.frase(j.texto, { tipo, quem, juncao: j.relacao, ...extra }) : false; }
      const con = __ob.escolher(['; ', ' — ', ', e ', '. Lá fora, ', '; enquanto isso, ', '. Do lado de fora, ', '; perto dali, '], 'con' + tipo);
      const b2 = con === '. Lá fora, ' ? __cap.minus(b) : __cap.minus(b);
      const fora = con === '. Lá fora, ' || con === '. Do lado de fora, ';
      if (fora && /lá fora|lado de fora/i.test(b)) return false;
      if (fora && !__ob.local.amb.some((x) => ['jardim', 'mato', 'campo', 'rua'].includes(x))) return false;
      return __cap.frase(a.replace(/\.$/, '') + con + b2, { tipo, quem, ...extra });
    };
    __cap.longa = () => __cap.faixaAlvo && __cap.faixaAlvo[0] >= 17 && __ob.rnd() < 0.85;
    __cap.muitoLonga = () => __cap.faixaAlvo && __cap.faixaAlvo[0] >= 29;
    __cap.pctx = () => ({ aceita: __cap.aceita, amb: __ob.local.amb, props: __cap.ctx.props, topico: __ob.rnd() < 0.5 ? __cap.ctx.topico : null });
    // ── microplanejamento: como se refere a cada um
    __cap.ref = (id) => {
      const p = __ob.P[id];
      __ob.G.definirPosse(__cap.ctx.donos, p.nome);
      __cap.ctx.mencoes[id] = (__cap.ctx.mencoes[id] || 0) + 1;
      const outroMesmoGenero = __cap.ctx.penultimoOutros.some((o) => o !== id && __ob.P[o]?.genero === p.genero);
      let r;
      if (__cap.ctx.ultimo === id && !outroMesmoGenero && __ob.rnd() < 0.35) r = p.genero === 'f' ? 'ela' : 'ele';
      else if (__cap.ctx.mencoes[id] > 2 && p.apelidos?.length && __ob.rnd() < 0.25) r = __ob.escolher(p.apelidos, 'ap' + id);
      else r = p.nome;
      __cap.ctx.penultimoOutros = [id];
      __cap.ctx.ultimo = id;
      return r;
    };
    // v2.6 · transação: a frase aprovada confirma o que o texto dela mexeu no mundo; a rejeitada desfaz (4.6)
    // v2.6 · 48: críticos antes de aceitar — concordância e elemento repetido rejeitam o candidato (ou corrigem, se for núcleo);
    // fala que só repete a anterior também volta
    __cap.ultimaFala = null;
    __cap.criticar0 = (t, meta) => {
      if (__ob.EXP.semCriticos || typeof t !== 'string') return t;
      const rj = rejeitarCandidato(t);
      if (rj) { __ob.cont.criticos[rj.codigo] = (__ob.cont.criticos[rj.codigo] || 0) + 1; if (meta.central || meta.tipo === 'nucleo') return rj.correcao ? t.replace(rj.evidencia, rj.correcao) : t; return null; }
      if (meta.tipo === 'fala' && __cap.ultimaFala && criticoDialogo(`${__cap.ultimaFala}\n${t}`).some((o) => o.codigo === 'DIAL-ECO')) { __ob.cont.criticos['DIAL-ECO'] = (__ob.cont.criticos['DIAL-ECO'] || 0) + 1; return null; }
      return t;
    };
    // v4.61 · BUG-027: o que a cena já sabe para fundamentar uma expressão de importância
    /* MN-L07: o conjunto "já aconteceu antes desta cena" era refeito varrendo o histórico inteiro a cada frase (custo que
       crescia com a obra). Agora é um índice incremental por obra: contagem de tipo|agente na janela em memória e por cena;
       eventos que saem da janela (paginação) são descontados pela ordem de seq. A resposta é a mesma do conjunto antigo. */
    __cap.contextoRetorico = () => { const evs = (__ob.NUC.eventosDoCapitulo(__cap.c + 1) || []).filter((e) => e.instante.cena === __cap.cenaAtual);
      const I = __ob.$idxAntes || (__ob.$idxAntes = { fila: [], ini: 0, cont: new Map(), porCena: new Map(), ult: -Infinity });
      const janela = __ob.NUC.eventos || []; const pri = janela.at?.(0)?.seq ?? Infinity; const fim = janela.at?.(-1)?.seq ?? -Infinity; /* at() lê a janela em memória; o índice [i] é absoluto */
      const tira = (q) => { const c = (I.cont.get(q.k) || 0) - 1; if (c) I.cont.set(q.k, c); else I.cont.delete(q.k); const m = I.porCena.get(q.s); const d = (m.get(q.k) || 0) - 1; if (d) m.set(q.k, d); else m.delete(q.k); if (!m.size) I.porCena.delete(q.s); };
      if (fim < I.ult) { I.fila = []; I.ini = 0; I.cont = new Map(); I.porCena = new Map(); I.ult = -Infinity; }
      while (I.ini < I.fila.length && I.fila[I.ini].seq < pri) tira(I.fila[I.ini++]); if (I.ini > 4096) { I.fila = I.fila.slice(I.ini); I.ini = 0; }
      if (fim > I.ult) { const novos = []; for (let i = janela.length - 1; i >= 0; i--) { const e = janela[i]; if (!e || e.seq <= I.ult) break; novos.push(e); }
        for (let i = novos.length - 1; i >= 0; i--) { const e = novos[i]; const k = e.tipo + '|' + e.papeis?.agente; const sc = e.instante.cap + ':' + e.instante.cena; I.fila.push({ seq: e.seq, k, s: sc }); I.cont.set(k, (I.cont.get(k) || 0) + 1); const m = I.porCena.get(sc) || I.porCena.set(sc, new Map()).get(sc); m.set(k, (m.get(k) || 0) + 1); }
        I.ult = fim; }
      const cena = I.porCena.get((__cap.c + 1) + ':' + __cap.cenaAtual); const antes = (k) => (I.cont.get(k) || 0) - (cena?.get(k) || 0) > 0;
      return { eventos: evs, resultado: __cap.ctx.resultadoCena ?? null, jaAconteceu: (tipo, ag) => antes(tipo + '|' + ag), objetivoVelho: !!__cap.ctx.objetivoVelho, pendenteFuturo: (__ob.CAS.pendentes || []).some((p) => p.em > __cap.c + 1), historico: __ob.HR, dia: __ob.REL.dia }; };
    __cap.RET = (__ob.cont.retorica ||= { verificadas: 0, removidas: 0, recusadas: 0, avaliacoesRetiradas: 0, avaliacoesMantidas: 0 });
    __cap.frase = (t, meta = {}, frouxo = false) => { if (t && !__ob.EXP.semSaturacao && __cap.saturada(t)) { if (meta.central || meta.evento) __cap.SAT.centraisRepetidas++; else { __cap.SAT.recusadas++; __ob.OBS.ultimo = 'frase saturada (janela de capítulos)'; return false; } } if (!__ob.EXP.retoricaLivre && t && meta.tipo !== 'avaliacao' && expressoesDe(t).length) { const r = fundamentar(t, { ...__cap.contextoRetorico(), tipoFrase: meta.tipo }); __cap.RET.verificadas += r.verificadas.length; __cap.RET.removidas += r.removidas.length; if (!r.ok) { __cap.RET.recusadas++; __ob.OBS.ultimo = 'retórica sem fundamento'; return false; } t = r.texto; } if (__ob.EXP.eventoAntes && __cap.SLOT?.usado && (__ob.EXP.planoPorUso ? __cap.SLOT.planos : __cap.SLOT.plano ? [__cap.SLOT.plano] : []).some((p) => contradizEvento(t, { tipo: verboDoMundo(p.v.inf)?.mundo?.evento, objetoNome: p.n.s }))) { __ob.cont.contradicoesRejeitadas = (__ob.cont.contradicoesRejeitadas || 0) + 1; if (__ob.DEC) { if (!__ob.EXP.semTransacao && __ob.MW.desfazerCandidato) __ob.MW.desfazerCandidato(); __ob.NUC.descartar(); } /* v4.56: a recusa também desfaz o que o candidato mexeu */ return false; } /* v4.26 · P03-G-03: o texto não pode desdizer o evento planejado */ __ob.OBS.ultimo = null; const c0 = __ob.OBS.contar(); const viol = !__ob.EXP.semNucleo && !meta.central && __ob.NUC.pendenteViolado(); if (viol) __ob.cont.criticos['PRE-CONDICAO'] = (__ob.cont.criticos['PRE-CONDICAO'] || 0) + 1; const t2 = viol ? null : __cap.criticar0(t, meta); if (t2 === null) { if (!__ob.EXP.semTransacao && __ob.MW.desfazerCandidato) __ob.MW.desfazerCandidato(); __ob.NUC.descartar(); __ob.OBS.ultimo = viol ? 'pré-condição pendente' : !t ? 'gerador sem candidato' : 'crítico local da frase'; __ob.OBS.rejeitar(t, meta, c0); return false; } t = t2; const ok = __cap.frase0(t, meta, frouxo); if (ok) __cap.marcarFrase(t); if (ok && meta.tipo === 'fala') __cap.ultimaFala = t; if (!__ob.EXP.semTransacao && __ob.MW.confirmarCandidato) (ok ? __ob.MW.confirmarCandidato() : __ob.MW.desfazerCandidato()); const n0 = __ob.NUC.totalEventos(); ok ? __ob.NUC.confirmar() : __ob.NUC.descartar(); if (ok) { const nv = __ob.NUC.totalEventos() > n0 ? __ob.NUC.eventosDesde(n0, n0 + 6).map((e) => e.id) : null; if (__ob.EXP.eventoAntes && __cap.frases.length) __cap.frases[__cap.frases.length - 1].idxCena ??= __cap.cenaAtual; if (nv && __cap.frases.length) { __cap.frases[__cap.frases.length - 1].ev = nv; __cap.frases[__cap.frases.length - 1].evOrigem = __cap.AVULSO.n ? 'plano' : 'propria'; } else if (__cap.cenaEv && __cap.frases.length && !__ob.EXP.semEventoDeCena) { __cap.frases[__cap.frases.length - 1].ev = [__cap.cenaEv]; __cap.frases[__cap.frases.length - 1].evOrigem = 'cena'; } } else __ob.OBS.rejeitar(t, meta, c0); __cap.AVULSO.n = 0; return ok; };
    // v4.56: com decisaoSeparada, o acontecimento decidido que a frase anterior acabou de contar fica ligado a ela (o leitor e os críticos veem a frase que o realiza)
    __cap.ligarUltima = (id) => { if (__ob.DEC && id && __cap.frases.length) { const f = __cap.frases[__cap.frases.length - 1]; if (!f.ev || f.evOrigem === 'cena') { f.ev = [id]; f.evOrigem = 'plano'; } else if (!f.ev.includes(id)) f.ev.push(id); } return id; };
    __cap.elipticos = []; __cap.roteiroLog = []; __cap.cenaAtual = -1; // v4.26 · P03-G-02: eventos planejados que nenhuma frase contou
    __cap.cenaEv = null; // v4.25 · BUG-036: o evento da cena (planejado antes das frases) que a frase sem evento próprio realiza
    __cap.rej0 = (m) => { __ob.OBS.ultimo = m; return false; };
    __cap.frase0 = (t, meta = {}, frouxo = false) => {
      if (!t) return __cap.rej0('gerador sem candidato');
      t = cap(contrair(t.replace(/\s+/g, ' ').replace(/\s([,.;:!?])/g, '$1').replace(/,\./g, '.').replace(/\.\./g, '.').trim()));
      if (!t) return false;
      if (__ob.APR) { const r = __ob.APR.filtrar(t, meta); if (!r.ok) return __cap.rej0('aprendizado'); t = r.texto; }
      if (!__ob.EXP.semCritica && !meta.central && meta.tipo !== 'nucleo') { // Fase 7: restrições obrigatórias na geração
        if (meta.quem && __ob.P[meta.quem]?.vivo === false && ['acao', 'fala'].includes(meta.tipo) && !meta.paralela) { __ob.CRIT.barradas['CANON-MORTO'] = (__ob.CRIT.barradas['CANON-MORTO'] || 0) + 1; return false; }
        if (meta.revela != null && [].concat(meta.revela).some((id) => !__ob.NI.podeRevelar(id, __cap.c + 1).pode)) { __ob.CRIT.barradas['PLANO-REVELACAO'] = (__ob.CRIT.barradas['PLANO-REVELACAO'] || 0) + 1; return false; } /* v5.29 · P08-E-01 */
        if (meta.tipo !== 'fala' && __ob.SEGREDOS.some((sg) => !sg.revelado() && t.includes(sg.texto))) { __ob.CRIT.barradas['EPIST-REVELACAO-PRECOCE'] = (__ob.CRIT.barradas['EPIST-REVELACAO-PRECOCE'] || 0) + 1; return false; }
      }
      if (!__ob.EXP.semLinguagem) { // Fase 6: ponto de vista, forma do pensamento, conectivo pela relação, correferência, repetição de sentido
        if (!__ob.FOC.pode(meta)) return __cap.rej0('foco: o focalizador não pode saber');
        if (meta.tipo === 'interior' && meta.quem === 'G' && !meta.pensamento && !meta.paralela) { const pz = __ob.FOC.pensamento(t, 'G'); if (pz.modo !== 'livre') { t = pz.texto; meta = { ...meta, pensamentoModo: pz.modo }; } }
        if (!__ob.EXP.semDiscursoF6) t = __ob.DISC.preparar(t, meta, __cap.frases[__cap.frases.length - 1], __cap.frases.slice(-4));
        if (!__ob.EXP.semPragmatica) { const pg = verificarPragmatica(t, meta); if (!pg.ok) { const PG = (__ob.cont.pragmatica ||= { recusadas: 0, porCaso: {} }); PG.recusadas++; PG.porCaso[pg.caso] = (PG.porCaso[pg.caso] || 0) + 1; return __cap.rej0(`pragmática: ${pg.caso}`); } } // v4.93 · P08-C-03 (motivo fixo por caso: o motivo detalhado com o trecho faria crescer o registro de recusas)
        if (!__ob.EXP.semDiversidade && !__ob.DIV.verificar(t, meta)) return __cap.rej0('repetição de sentido');
      }
      const kU = __ob.EXP.usadasTexto ? t : __ob.chaveMolde(t); // v4.19 · BUG-031: a frase recente é lembrada pela impressão digital (52 bits), não pelo texto
      if (__ob.usadas.has(kU) && __cap.c - __ob.usadas.get(kU) < __ob.JANELA) return __cap.rej0('frase idêntica recente');
      // T5: um pensamento com causa nunca se repete na obra (o mesmo molde com outro nome também conta)
      const tN = meta.pensamento ? t.replace(__ob.NOMES_RX, 'S') : null;
      if (tN && __ob.pensadosObra.has(tN)) return __cap.rej0('pensamento já usado na obra');
      // K1: coerência emocional — frase comum não pode contradizer o humor do protagonista (só frases de emoção podem)
      if (!meta.emocao && ['acao', 'interior', 'descricao', 'sumario', 'transicao'].includes(meta.tipo) && (!meta.quem || meta.quem === 'G')) {
        const v = __ob.AF.valencia('G'), dm = __ob.AF.dominante('G', 2);
        const triste = dm ? NEG_EMO.has(dm.e) : v < -0.12, alegre = dm ? POS_EMO.has(dm.e) : v > 0.3;
        if (triste && POS_RX.test(t)) return __cap.rej0('emoção oposta ao humor');
        if (alegre && NEG_RX.test(t)) return __cap.rej0('emoção oposta ao humor');
      }
      // V2: a frase não pode pressupor o que a situação não tem (chá sem chá, chuva que não começou, sol à noite)
      if (!__ob.EXP.semRequisitos && !meta.central && meta.tipo !== 'nucleo' && !__ob.MW.permite(t)) return __cap.rej0('requisito do mundo (objeto, lugar)');
      // Parte 26: o personagem só faz o que pode agora (ferido não corre nem pula; sem energia não luta; morto não fala)
      let excecaoAqui = null;
      if (meta.quem && __ob.P[meta.quem] && !meta.central && meta.tipo !== 'nucleo' && meta.tipo !== 'memoria' && meta.tipo !== 'exposicao') {
        let pp = __ob.MW.pessoaPode(meta.quem, t, __ob.P);
        // E4: na luta, a adrenalina deixa o ferido correr ou pular uma vez — e cobra depois (X3); gasta orçamento (X4)
        if (!pp.pode && pp.porque === 'ferido' && ['luta', 'ameaca'].includes(__cap.ctx.cena) && !__ob.EXP.semExcecoes) { __ob.MW.condicao(meta.quem, { id: 'adrenalina', permite: ['correr', 'saltar', 'escalar'], contra: ['ferido'], usos: 1, custo: { saude: -15, energia: -10 }, porque: 'a adrenalina falou mais alto que a dor' }); pp = __ob.MW.pessoaPode(meta.quem, t, __ob.P); }
        if (!pp.pode) { __ob.MW.contagem.violacoesSemBloqueio++; if (!__ob.EXP.semComportamentos) { __ob.MW.contagem.comportamentosBarrados++; __ob.MW.contagem.barradosPorComportamento[pp.porque] = (__ob.MW.contagem.barradosPorComportamento[pp.porque] || 0) + 1; return __cap.rej0('comportamento do personagem'); } }
        else if (pp.excecao) { if (__ob.EXP.semExcecoes) return __cap.rej0('exceção'); excecaoAqui = pp; }
      }
      // P3: quem fala ou age precisa estar na cena — reparo: a chegada é narrada antes (em vez de só barrar)
      const ausente = meta.quem && __ob.P[meta.quem] && meta.quem !== 'G' && ['fala', 'acao'].includes(meta.tipo) && !meta.paralela && __cap.ctx.cena && __cap.ctx.cena !== 'abertura' && !__ob.MW.sit.presentes.includes(meta.quem);
      // F2: pesos das funções do narrador
      const fn = funcaoDe(meta);
      const protegida = meta.central || meta.objetivo || ['nucleo', 'quebra', 'transicao', 'selecao', 'consequencia', 'pendencia', 'aposta', 'pressao', 'interferencia'].includes(meta.tipo);
      // P18-G-02: a função de peso baixo não é mais sorteada: a cota (peso²) é cumprida por conta, sem acaso, e o corte fica com o motivo
      if (__ob.PESO[fn] < 1 && !protegida) { const q = (__ob.NARR.cotas[fn] ||= { vistas: 0, mantidas: 0 }); q.vistas++; if (q.mantidas + 1 > q.vistas * __ob.PESO[fn] * __ob.PESO[fn] + 1e-9) { __ob.NARR.decisoesDeCorte.cortou++; return __cap.rej0(`função ${fn} acima da cota do autor (peso ${__ob.PESO[fn]})`); } q.mantidas++; __ob.NARR.decisoesDeCorte.manteve++; }
      // com o experimento diretorNasFuncoes, a função que o diretor mandou conter no capítulo passa uma vez sim, uma vez não
      if (__ob.EXP.diretorNasFuncoes && __ob.NARR.contidas.has(fn) && !protegida) { const k = (__ob.NARR.contadorContencao[fn] = (__ob.NARR.contadorContencao[fn] || 0) + 1); if (k % 2 === 0) { __ob.NARR.decisoesDeCorte.cortou++; return __cap.rej0(`o diretor conteve ${fn} neste capítulo`); } }
      if (!__cap.checar(t, frouxo, meta.tipo === 'fala')) return __cap.rej0('repetição de trecho ou começo');
      if (ausente && __ob.DEC) return __cap.rej0('quem fala ou age não está na cena (a presença é decidida pela cena, não pela prosa)'); // v4.54 · P15-C-04
      if (ausente) {
        if (__ob.EXP.semPresenca) __ob.cont.falasDeAusentesSemReparo++;
        else { const nm = __ob.P[meta.quem].nome; const ch = __ob.escolher([`${nm} apareceu na porta.`, `Foi nessa hora que ${nm} chegou.`, `${nm} se aproximou sem fazer barulho.`, `${nm} entrou e ficou por perto.`], 'chegou'); __ob.MW.sit.presentes.push(meta.quem); __cap.frases.push({ texto: ch, tipo: 'acao', quem: meta.quem, funcao: 'representar', fonte: 'reparo de presença', pov: 'G' }); __ob.cont.chegadasNarradas++; }
      }
      // X2/X5: a exceção se justifica no texto antes de valer (a primeira vez, ou sempre que é condição) e cobra o custo
      if (excecaoAqui) { const x = excecaoAqui.excecao; if (!x.plantada || x.fonte !== 'indivíduo') { __cap.frases.push({ texto: cap(x.porque) + '.', tipo: 'interior', quem: meta.quem, funcao: 'expor', fonte: 'exceção (' + x.fonte + ')' }); __ob.cont.excecoesNarradas++; } __ob.MW.registrarExcecao(excecaoAqui.e, x, __ob.P[meta.quem].nome); }
      __ob.MW.aplicar(t, meta.tipo);
      meta = { ...meta, funcao: fn };
      { const op = operacaoDe(meta, t); if (op) meta.op = op; }
      meta.pov = meta.paralela && meta.quem ? meta.quem : 'G'; __ob.MT.focaliza(meta.pov); // PV1: quem conduz a frase // R1: o átomo comum leva a operação da camada 1
      __ob.usadas.set(kU, __cap.c);
      if (tN) __ob.pensadosObra.add(tN);
      const w = __cap.toks(t);
      for (let i = 0; i + 4 <= w.length; i++) __cap.vistos4.add(w.slice(i, i + 4).join(' '));
      for (let i = 0; i + 3 <= w.length; i++) { const k3 = w.slice(i, i + 3).join(' '); __cap.vistos3.set(k3, (__cap.vistos3.get(k3) || 0) + 1); }
      __cap.sortearFaixa();
      const ini = w.slice(0, 2).join(' ');
      __cap.comecos.set(ini, (__cap.comecos.get(ini) || 0) + 1); __cap.recentes.push(ini);
      __cap.somaTam += w.length; __cap.nTam++;
      if (__ob.$falharDepois != null && --__ob.$falharDepois <= 0) { __ob.$falharDepois = null; throw Object.assign(new Error('falha simulada no meio da cena (teste)'), { simulada: true }); } /* MN-D07: só com opcoes._falharNaCena */
      __cap.frases.push({ texto: t, ...meta }); if (__ob.CRIA) for (const w of t.toLowerCase().match(/[\p{L}]+/gu) || []) __ob.CRIA.palavras.add(w);
      if (__ob.HR && meta.tipo !== 'fala' && !/^—/.test(t)) __ob.HR.narrou(t, __ob.REL.dia); // v4.92 · P08-C-04
      if (!__ob.EXP.semLinguagem) { __ob.DISC.aceitou(t); __ob.DIV.aceitou(t, meta);
        if (meta.dlg) { const { ato: a22, id: i0, com: c0, linha: l0 } = meta.dlg; { let resp = __ob.DLG.registrar(a22, i0, c0, l0, { topico: __cap.ctx.topico }); if (!resp && /^(responder|admitir|recusar)/.test(a22)) { /* v4.50 · BUG-026: sem pergunta nem turno, a resposta é ao gesto do interlocutor (ou à situação) */ const k0 = __cap.frases.length - 1; let alvo = null; for (let k = k0 - 1; k >= Math.max(0, k0 - 8) && !alvo; k--) if (__cap.frases[k].quem === c0 && __cap.frases[k].tipo !== 'quebra') alvo = __cap.frases[k]; const ult = alvo || __cap.frases[k0 - 1]; if (ult) resp = { pergunta: null, texto: ult.texto.slice(0, 80), tipo: alvo ? (alvo.tipo === 'fala' ? 'turno' : 'gesto') : 'situacao', de: alvo ? c0 : null, modo: a22 }; } if (resp) __cap.frases[__cap.frases.length - 1].responde = resp; } const cqP = meta.dlg.cq; const cq = __ob.DEC ? {} : cqP || __ob.DLG.consequencias(a22); /* v4.52 · P15-C-04: com pauta, a consequência é da conversa (fecho da cena), não de cada linha */ if (cq.relacao && c0 && __ob.P[c0] && !cqP) __ob.mudarRel(c0, i0, cq.relacao[0], cq.relacao[1], __cap.c + 1, 'fala: ' + a22); if (cq.emocao && c0 && __ob.P[c0]) __ob.AF.sentir({ quem: c0, desej: cq.emocao, importancia: 0.35, causador: i0, cap: __cap.c + 1, causa: 'o que ' + __ob.P[i0].nome + ' disse' }); delete __cap.frases[__cap.frases.length - 1].dlg; } }
      __cap.antConteudo = new Set(__cap.frases.slice(-2).flatMap((f) => __cap.toks(f.texto)).filter((x) => x.length > 3 && !VAZIAS2.has(x)));
      __cap.palavras += contar(t);
      return true;
    };
    // v4.2 · P01-B: auditoria de transação — com opcoes.auditarTransacoes, compara a pegada de cada subsistema antes do
    // candidato e depois de ele ser recusado; o que mudar é vazamento de um candidato rejeitado para o estado confirmado
    __cap.pegadas = () => { const J = (x) => { try { return JSON.stringify(x, (k, v) => (v instanceof Set ? [...v].sort() : v instanceof Map ? [...v] : typeof v === 'function' ? undefined : v)); } catch { return '?'; } };
      return { prosa: J({ ...__cap.ctx, ultimo: __cap.ctx.ultimo, barradosK3: undefined, topico: undefined, linhasTopico: undefined, fatoAtual: undefined, falaComFato: undefined, novaTroca: undefined, falaAnterior: undefined }), personagens: J(Object.fromEntries(Object.entries(__ob.P).map(([k, p]) => [k, { e: p.energia, f: p.ferido, v: p.vivo, s: p.saber, r: p.rel }]))), enredo: J(__ob.E.mundo), afeto: J(__ob.AF.estado), agentes: J(Object.fromEntries(Object.entries(__ob.AG.A).map(([k, a]) => [k, { n: a.necessidades, c: [...(a.crencas || [])], i: a.intencao }]))), nucleoEventos: String(__ob.NUC.totalEventos()), nucleoEntidades: String(__ob.NUC.exportar().entidades), dialogo: J(__ob.DLG.atual), mundo: J(__ob.MW.exp) }; };
    __cap.AUD = __ob.opcoes.auditarTransacoes ? (__ob.OBS.vazamentos = {}) : null;
    __cap.copiarCtx = () => { const c = {}; for (const [k, v] of Object.entries(__cap.ctx)) c[k] = v instanceof Set ? new Set(v) : v instanceof Map ? new Map(v) : Array.isArray(v) ? v.slice() : v && typeof v === 'object' && !(typeof v.next === 'function') ? (Object.getPrototypeOf(v) === Object.prototype ? { ...v } : v) : v; return c; };
    // o avanço de tópico depois de um candidato recusado é decisão do discurso (não repetir o tópico que falhou), não vazamento:
    // medido no A/B, restaurar também o tópico baixou a relevância (97,1 → 95,2)
    __cap.CTX_LIVRE = new Set(__ob.EXP.ctxLivre || ['topico', 'linhasTopico', 'fatoAtual', 'falaComFato', 'novaTroca', 'falaAnterior']); __cap.restaurarCtx = (c) => { for (const k of __cap.CTX_LIVRE) { if (k in __cap.ctx) c[k] = __cap.ctx[k]; else delete c[k]; } const manter = __cap.ctx.barradosK3; for (const k of Object.keys(__cap.ctx)) if (!(k in c)) delete __cap.ctx[k]; for (const [k, v] of Object.entries(c)) { if (__cap.ctx[k] && v && typeof v === 'object' && __cap.ctx[k] !== v && Object.getPrototypeOf(v) === Object.prototype && !Array.isArray(v)) { for (const x of Object.keys(__cap.ctx[k])) delete __cap.ctx[k][x]; Object.assign(__cap.ctx[k], v); } else __cap.ctx[k] = v; } if (manter !== undefined) __cap.ctx.barradosK3 = manter; };
    __cap.TX_PROSA = !__ob.EXP.semTransacaoProsa; // v4.2 · P01-B: candidato recusado não deixa marca no contexto da prosa
    // v4.26 · P03-G-01: a frase tem um plano — o evento que ela vai contar é decidido e confirmado no núcleo antes do texto.
    // Todas as tentativas da mesma frase realizam o mesmo plano; se nenhuma for aceita (ou a aceita não o usar), o evento
    // fica elíptico: aconteceu e não foi contado.
    __cap.SLOT = null; __cap.ROT = null; __cap.GD = null; __cap.PAUTA = null; __cap.AVULSO = { n: 0 }; // v4.44: planos feitos fora de um slot, até a próxima frase
    // v4.44 · P03-G-03: texto montado e descartado sem virar frase (composição recusada) leva junto o que planejou
    __cap.comMarco = (fn) => {
      if (!__ob.EXP.eventoAntes) return fn();
      const m = { n: __ob.NUC.marco(), w: __ob.MW.marcoCandidato?.(), d: __ob.DIARIO.length, uso: __cap.SLOT?.uso, np: __cap.SLOT?.planos.length, rp: __cap.SLOT?.rotProx, av: __cap.AVULSO.n, donos: __cap.ctx.donos ? { ...__cap.ctx.donos } : null, nf: __cap.frases.length };
      const r = fn(); if (r || __cap.frases.length !== m.nf) return r;
      __ob.NUC.voltarAoMarco(m.n); if (m.w != null) __ob.MW.voltarAoMarcoCandidato(m.w); while (__ob.DIARIO.length > m.d) __ob.DIARIO.pop()();
      if (__cap.SLOT && m.np != null) { __cap.SLOT.planos.length = Math.min(__cap.SLOT.planos.length, m.np); __cap.SLOT.uso = m.uso; __cap.SLOT.rotProx = m.rp; /* v4.52: a ação do roteiro volta a esperar */ } __cap.AVULSO.n = m.av;
      if (m.donos) { for (const x of Object.keys(__cap.ctx.donos)) delete __cap.ctx.donos[x]; Object.assign(__cap.ctx.donos, m.donos); }
      return r;
    };
    __cap.reaplicarPlanoNaPosse = () => { if (__cap.SLOT && __cap.ctx.donos) for (const [s0, q] of __cap.SLOT.donos) { if (q == null) delete __cap.ctx.donos[s0]; else __cap.ctx.donos[s0] = q; } };
    __cap.novosDesde = (n0) => (__ob.NUC.totalEventos() > n0 ? __ob.NUC.eventosDesde(n0, __ob.NUC.totalEventos()).map((e) => e.id) : []);
    __cap.comoPlano = (fn) => { const n0 = __ob.NUC.totalEventos(); __ob.planejando++; let r; try { r = fn(); } finally { __ob.planejando--; } const ids = __cap.novosDesde(n0); __cap.SLOT.eventos.push(...ids); return { r, ids }; };
    // v4.51 · P15-C-01: roteiro das ações do mundo da cena (o quê, quem, com o quê), sorteado só por (obra, capítulo, cena)
    __cap.itemRoteiro = (R, j, modo) => ({ cap: R.cap, cena: R.cena, indice: j, verbo: R.acoes[j].v.inf, evento: verboDoMundo(R.acoes[j].v.inf)?.mundo?.evento ?? null, objeto: R.acoes[j].n.s, quem: R.acoes[j].quem, modo });
    __cap.montarRoteiro = (c0, k0, tipo0, lugar0, props) => {
      const r = gerador(`${__ob.opcoes.semente ?? 'obra'}|roteiro|${c0 + 1}|${k0}`);
      const n = ({ luta: 2, treino: 2, pausa: 1, conversa: 1, interior: 1 }[tipo0] ?? 1) + (r() < 0.35 ? 1 : 0) + (__ob.EXPR.roteiroMais ?? 1); /* v4.55: uma ação a mais por cena devolve à prosa a variedade dos verbos do mundo */ const acoes = [];
      for (let j = 0; j < n * 8 && acoes.length < n; j++) { const v = VERBOS_DO_MUNDO[Math.floor(r() * VERBOS_DO_MUNDO.length)]; const cand = __ob.G.nomesDe(lugar0.amb, v.cl).filter((x) => props.includes(x.s)); if (!cand.length) continue; acoes.push({ v, n: cand[Math.floor(r() * cand.length)], quem: 'G' }); }
      return { acoes, prox: 0, puladas: 0, elipticas: 0, cap: c0 + 1, cena: k0 };
    };
    if (__ob.DEC) { const lista = __ob.EXPR.verbosSoProsa ? [...VERBOS_SEM_MUNDO, ...VERBOS_SO_PROSA] : VERBOS_SEM_MUNDO; /* v4.55: os verbos só de prosa ficam opcionais (A/B não melhorou) */ __ob.HOOKS_PROSA.verbosPermitidos = () => lista; }
    // fim da cena: a ação do roteiro que a prosa não contou é contada agora, numa frase simples; se nem assim, acontece
    // sem frase (elíptica, contada no relatório) — a história é a mesma, qualquer que seja a forma de dizer
    // v4.52 · P15-C-04: a pauta da conversa da cena — o que cada um conta ao outro e como a conversa mexe na relação —
    // sorteada por (obra, capítulo, cena) no começo da cena; as falas só realizam. O que a cena não chegou a dizer é dito no
    // fecho dela, numa frase de resumo (ou sem frase, em último caso)
    __cap.ATOS_DA_CENA = { conversa: ['concordar', 'consolar', 'discordar'], pausa: ['concordar', 'agradecer'], alianca: ['concordar', 'agradecer'], treino: ['concordar', 'discordar'], politica: ['discordar', 'acusar'], segredo: ['acusar', 'discordar'], cura: ['agradecer', 'consolar'], ameaca: ['ameacar'], luta: ['ameacar'] };
    /** P18-F-02: quem fala conta o que ACHA que o outro não sabe (2ª ordem), cala o próprio segredo e não repete o que acha que o outro já sabe. */
    __cap.escolhaDaFala = (de, para, f) => {
      const T = __ob.cont.teoriaDaMente; const seg = __ob.NUC.estadoInterno.segredos?.[f[1]]; const eDe = __ob.NUC.acharEntidade(de);
      if (seg && eDe && seg.guardioes.includes(eDe)) { T.ocultou++; return false; }
      if (__ob.achaQueSabe(de, para, f[1])) { T.naoRepetiu++; return false; }
      if (__cap.sabe(para, f)) T.repetiuSemSaber++; else T.contou++; return true;
    };
    __cap.montarPauta = (c0, k0, tipo0, outro0) => {
      const g = gerador(`${__ob.opcoes.semente ?? 'obra'}|pauta|${c0 + 1}|${k0}`); const pauta = { fatos: [], rel: [], prox: 0, cap: c0 + 1, cena: k0, outro: outro0, ditos: 0, resumidos: 0, elipticos: 0 };
      if (!outro0 || !__ob.P[outro0]) return pauta;
      // v4.56: até dois fatos por direção, entre os assuntos que quem fala sabe e o outro não (antes: um, sorteado por E.falaDeFato)
      for (const [de, para] of [['G', outro0], [outro0, 'G']]) { const L = __ob.E.assuntos().filter((f) => __cap.sabe(de, f) && (__ob.TOM ? (__ob.EXP.teoriaNaFala === 'registro' ? (__cap.escolhaDaFala(de, para, f), !__cap.sabe(para, f)) : __cap.escolhaDaFala(de, para, f)) : !__cap.sabe(para, f))).sort((x, y) => (x[1] < y[1] ? -1 : 1)); for (let j = 0; j < 2 && L.length; j++) { if (g() >= (j ? 0.45 : 0.75)) break; const f = L.splice(Math.floor(g() * L.length), 1)[0]; pauta.fatos.push({ de, para, fato: f[1], tupla: f }); } }
      const atos = __cap.ATOS_DA_CENA[tipo0] || []; if (atos.length && g() < 0.7) { const ato = atos[Math.floor(g() * atos.length)]; const cq = __ob.DLG.consequencias(ato); if (cq.relacao) pauta.rel.push({ de: g() < 0.5 ? 'G' : outro0, ato, campo: cq.relacao[0], delta: cq.relacao[1] }); }
      /* v4.95: experimento de sonda — força um ato (p.ex. a frase mal colocada do protagonista que ofende o mestre) quando o interlocutor da cena é o indicado */
      if (__ob.EXP.atoForcado && (!__ob.EXP.interlocutorForcado || __ob.P[outro0].nome === __ob.EXP.interlocutorForcado) && !pauta.rel.length) { const cq = __ob.DLG.consequencias(__ob.EXP.atoForcado); if (cq.relacao) pauta.rel.push({ de: 'G', ato: __ob.EXP.atoForcado, campo: cq.relacao[0], delta: cq.relacao[1] }); }
      return pauta;
    };
    // intenção → fala → interpretação/reação → mudança (emocional e de relação, aplicada por quem chama, com a causa) → consequência
    __cap.REACAO = { negativa: ['fechou a cara e não respondeu', 'desviou o olhar e ficou quieto um tempo', 'apertou os lábios, e a resposta não veio', 'ouviu em silêncio, e alguma coisa no rosto se fechou', 'virou o rosto para o outro lado', 'cruzou os braços e não olhou mais para ele'], positiva: ['ficou em silêncio um instante, e o rosto se desfez um pouco', 'baixou os olhos, sem saber o que fazer com aquilo', 'demorou a responder, mas não desviou o olhar'], medo: ['deu meio passo para trás sem perceber', 'engoliu em seco e não disse nada'] };
    __cap.CONSEQ_NEG = ['Pelo resto do dia, {O} quase não falou com {F}.', 'Depois disso, {O} passou a responder {F} só com o necessário.', 'Até a noite, {O} evitou ficar no mesmo cômodo que {F}.'];
    __cap.usoReacao = new Map();
    __cap.dramatizarAto = (ato, de, ouv, cap0) => {
      if (!__ob.P[de] || !__ob.P[ouv]) return null; const cq = __ob.DLG.consequencias(ato); const val = ato === 'ameacar' ? 'medo' : (cq.emocao ?? (cq.relacao?.[1] ?? 0)) < 0 ? 'negativa' : 'positiva';
      const dr = (__ob.cont.dramatizacao ||= { dramatizadas: 0, semFala: 0, porAto: {} }); let linha = null;
      // a fala tenta até três realizações do ato (os moldes giram) antes de a cena ficar sem fala; aí volta o caminho silencioso
      for (let tentativa = 0; tentativa < 3 && !linha; tentativa++) { let l = __ob.DLG.realizar(ato, __cap.ctx.topico); if (!l) break; l = __ob.DLG.vozear(l, ato, de, ouv).texto;
        const dic = __ob.DLG.dicendi(ato) || 'disse'; const corpo = /[?!]$/.test(l) ? l : l.replace(/\.$/, ''); const [verbo, ...modo] = dic.split(', ');
        if (__cap.frase(`— ${corpo} — ${verbo} ${__ob.P[de].nome}${modo.length ? ', ' + modo.join(', ') : ''}.`, { tipo: 'fala', quem: de, para: ouv, ato, fonte: 'dramatização: fala', funcao: 'dialogar' }, 'medio')) linha = l; }
      if (!linha) { dr.semFala++; return null; }
      __ob.DLG.registrar(ato, de, ouv, linha); let respondeu = false;
      // a fala que fere ou ameaça pede resposta de volta (par adjacente): quem ouviu responde curto antes de a reação aparecer no gesto
      if (val !== 'positiva' && PARES[ato]) { for (const resp of PARES[ato]) { let l2 = __ob.DLG.realizar(resp, __cap.ctx.topico); if (!l2) continue; l2 = __ob.DLG.vozear(l2, resp, ouv, de).texto; const c2 = /[?!]$/.test(l2) ? l2 : l2.replace(/\.$/, ''); const [v2, ...m2] = (__ob.DLG.dicendi(resp) || 'respondeu').split(', ');
        if (__cap.frase(`— ${c2} — ${v2} ${__ob.P[ouv].nome}${m2.length ? ', ' + m2.join(', ') : ''}.`, { tipo: 'fala', quem: ouv, para: de, ato: resp, fonte: 'dramatização: resposta', funcao: 'dialogar' }, 'medio')) { __ob.DLG.registrar(resp, ouv, de, l2); dr.respostas = (dr.respostas || 0) + 1; respondeu = true; break; } } }
      // a reação tenta as formas da lista (e uma abertura diferente) até uma passar pelos críticos; se nenhuma passar, conta
      const formas = __cap.REACAO[val].filter((fm) => !respondeu || !/respond|resposta/.test(fm)).sort((x, y) => (__cap.usoReacao.get(x) || 0) - (__cap.usoReacao.get(y) || 0)); let reagiu = false;
      for (const fm of formas) { for (const ab of ['', 'Por um instante, ']) { const nm = ab ? __ob.P[ouv].nome : __ob.P[ouv].nome; if (__cap.frase(`${ab}${nm} ${fm}.`, { tipo: 'acao', quem: ouv, fonte: 'dramatização: reação', funcao: 'representar' }, 'medio')) { reagiu = true; __cap.usoReacao.set(fm, (__cap.usoReacao.get(fm) || 0) + 1); break; } } if (reagiu) break; }
      if (!reagiu) dr.semReacao = (dr.semReacao || 0) + 1;
      if (val !== 'positiva' && reagiu && !__cap.CONSEQ_NEG.map((c) => c.replace('{O}', __ob.P[ouv].nome).replace('{F}', __ob.P[de].nome)).some((c) => __cap.frase(c, { tipo: 'consequencia', quem: ouv, fonte: 'dramatização: consequência' }, 'medio'))) dr.semConsequencia = (dr.semConsequencia || 0) + 1;
      dr.dramatizadas++; dr.porAto[ato] = (dr.porAto[ato] || 0) + 1; (dr.ultimas ||= []).push({ cap: cap0, ato, de: __ob.P[de].nome, para: __ob.P[ouv].nome, linha }); if (dr.ultimas.length > 12) dr.ultimas.shift();
      return { linha, val };
    };
    __cap.fecharPauta = () => {
      if (!__ob.DEC || !__cap.PAUTA) return; const Pt = __cap.PAUTA; __cap.PAUTA = null;
      for (let j = Pt.prox; j < Pt.fatos.length; j++) { const x = Pt.fatos[j]; if (__cap.sabe(x.para, x.tupla)) { if (__ob.TOM) { __ob.dentroDeTentativa++; try { __ob.emitir('contar', { agente: x.de, paciente: x.para, fato: x.fato }, { intencao: 'já sabia' }); } finally { __ob.dentroDeTentativa--; } } continue; } const nD = __ob.DIARIO.length; __ob.dentroDeTentativa++; try { __cap.ensinar(x.para, x.fato, 'ouviu de ' + __ob.P[x.de].nome, x.de); } finally { __ob.dentroDeTentativa--; } /* v4.56: o saber fica pendente e é confirmado com a frase que o conta (o leitor vê a frase ligada ao fato) */ const ok = __cap.frase(`${__ob.escolher(['Antes de se separarem', 'Mais tarde', 'No caminho de volta'], 'pautaQuando')}, ${__ob.P[x.de].nome} contou a ${__ob.P[x.para].nome} que ${x.fato}.`, { tipo: 'sumario', quem: x.de, fonte: 'pauta da cena', funcao: 'expor' }, 'medio'); __ob.DIARIO.length = Math.min(__ob.DIARIO.length, nD); /* o saber fica (com ou sem a frase): não há o que desfazer depois */ if (!ok) { __cap.ensinar(x.para, x.fato, 'ouviu de ' + __ob.P[x.de].nome); __ob.NUC.confirmar(); } if (ok) Pt.resumidos++; else Pt.elipticos++; }
      for (const r of Pt.rel) { const ouvinte = r.de === 'G' ? Pt.outro : 'G';
        // v4.95 · P08-C-02 (seção 75): o ato que fere a relação de forma importante (|Δ| ≥ 1: acusação, ameaça) é dramatizado (os de afeto só com dramatizarTodos; o A/B só aprovou os que ferem): a fala de quem diz,
        // a reação de quem ouve (a interpretação no gesto) e, se feriu, a consequência no resto do dia; o trivial continua implícito
        const dr = __ob.EXP.semDramatizacao || Math.abs(r.delta) < 1 || (!__ob.EXP.dramatizarTodos && r.delta > 0 && r.campo !== 'medo') ? null : __cap.dramatizarAto(r.ato, r.de, ouvinte, Pt.cap);
        /* a causa na história é o ato (decisão); a fala que o realizou (prosa, outra semente de linguagem) fica ligada na dramatização, para a história não depender da linguagem */
        const causaR = 'conversa: ' + r.ato; __ob.mudarRel(ouvinte, r.de, r.campo, r.delta, Pt.cap, causaR); __ob.NUC.confirmar();
        if (dr) Object.assign(__ob.cont.dramatizacao.ultimas.at(-1), { campo: r.campo, delta: r.delta, causa: `${causaR} · fala: "${dr.linha.slice(0, 50)}"`, emocao: dr.val }); const em = __ob.DLG.consequencias(r.ato).emocao; if (em) __ob.AF.sentir({ quem: ouvinte, desej: em, importancia: 0.35, causador: r.de, cap: Pt.cap, causa: 'o que ' + __ob.P[r.de].nome + ' disse' }); }
      __ob.cont.pautaFatos = (__ob.cont.pautaFatos || 0) + Pt.fatos.length; __ob.cont.pautaDitos = (__ob.cont.pautaDitos || 0) + Pt.ditos; __ob.cont.pautaResumidos = (__ob.cont.pautaResumidos || 0) + Pt.resumidos; __ob.cont.pautaElipticos = (__ob.cont.pautaElipticos || 0) + Pt.elipticos;
    };
    __cap.fecharRoteiro = () => {
      if (__ob.DEC && !__ob.dentroDeTentativa) __ob.MW.confirmarCandidato?.(); // v4.56: o que ficou no diário do mundo já está no texto aceito; a cena fecha a transação (e o checkpoint não leva desfazer pendente)
      __cap.fecharPauta();
      if (!__ob.DEC || !__cap.ROT) return; const R = __cap.ROT;
      for (let t = 0; t < 3 && R.prox < R.acoes.length; t++) { const a = R.acoes[R.prox]; const antes = R.prox; __cap.ROT = R; __ob.G.definirPosse(__cap.ctx.donos, __ob.P[a.quem].nome); __cap.tentar(() => { const v = __ob.G.vp(__ob.local.amb, 'pp'); const t = v && (__ob.G.oracaoDe(__ob.P[a.quem].nome, v) || `${__ob.P[a.quem].nome} ${v.texto}.`); return !!v && __cap.frase(t, { tipo: 'acao', quem: a.quem, funcao: 'representar', fonte: 'roteiro da cena', sintaxe: 'oração simples' }, 'medio'); }); if (R.prox === antes) break; if (__cap.roteiroLog.length && __cap.roteiroLog[__cap.roteiroLog.length - 1].modo === 'cena' && __cap.roteiroLog[__cap.roteiroLog.length - 1].indice === antes) __cap.roteiroLog[__cap.roteiroLog.length - 1].modo = 'fecho'; }
      while (R.prox < R.acoes.length) { const a = R.acoes[R.prox++]; const i = __ob.G.instancia(a.n, false); const qn = __ob.P[a.quem]?.nome ?? a.quem; const t0 = __ob.NUC.totalEventos(); if (__ob.MW.efeitoVerboValidado(a.v.inf, i, qn) !== false) { __ob.NUC.confirmar(); __ob.MW.confirmarCandidato?.(); } else __ob.MW.desfazerCandidato?.(); /* v4.56: a ação elíptica fecha a sua transação no mundo também (senão uma frase recusada depois a desfaria) */ if (__ob.NUC.totalEventos() > t0) { R.elipticas++; __cap.roteiroLog.push(__cap.itemRoteiro(R, R.prox - 1, 'eliptica')); __ob.cont.roteiroElipticas = (__ob.cont.roteiroElipticas || 0) + 1; if (__cap.ctx.donos) { if (PEGA_PROSA.has(a.v.inf)) __cap.ctx.donos[a.n.s] = qn; else if (SOLTA_PROSA.has(a.v.inf)) delete __cap.ctx.donos[a.n.s]; } } else { R.puladas++; __cap.roteiroLog.push(__cap.itemRoteiro(R, R.prox - 1, 'pulada')); } }
      // conferência: cada ação dada como contada tem o seu evento no núcleo; a que se perdeu (texto descartado depois de
      // planejada) acontece agora, sem frase — o roteiro se cumpre inteiro, qualquer que seja a forma de dizer
      { const nm = (e) => `${e.tipo}:${__ob.NUC.entidadePorId?.(e.papeis?.objeto)?.nome ?? ''}`; const vistos = (__ob.NUC.eventosDoCapitulo?.(R.cap) || []).filter((e) => e.instante.cena === R.cena && verboDoMundo(e.fonte || '')).map(nm);
        for (const it of __cap.roteiroLog.filter((x) => x.cap === R.cap && x.cena === R.cena && (x.modo === 'cena' || x.modo === 'fecho'))) { const k0 = vistos.indexOf(`${it.evento}:${it.objeto}`); if (k0 >= 0) { vistos.splice(k0, 1); continue; }
          const a = R.acoes[it.indice]; const qn = __ob.P[a.quem]?.nome ?? a.quem; const t0 = __ob.NUC.totalEventos(); if (__ob.MW.efeitoVerboValidado(a.v.inf, __ob.G.instancia(a.n, false), qn) !== false) __ob.NUC.confirmar(); if (__ob.NUC.totalEventos() > t0) { it.modo = 'eliptica'; R.elipticas++; } else { it.modo = 'pulada'; R.puladas++; } } } // pulada: o mundo não tinha como (objeto sem lugar, estado impossível)
      __ob.cont.roteiroAcoes = (__ob.cont.roteiroAcoes || 0) + R.acoes.length; __ob.cont.roteiroPuladas = (__ob.cont.roteiroPuladas || 0) + R.puladas; __cap.ROT = null;
    };
}
