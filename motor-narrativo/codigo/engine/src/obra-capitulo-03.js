/**
 * Motor narrativo — v5.47 · P15-A-01: obra-capitulo-03 — parte de gerarObra (obra.js), movida para um módulo próprio.
 * Responsabilidade: v4.44 · P03-G-04: um plano por ação da frase — a 2ª oração de uma frase composta planeja a sua própria açã; v4.44 · P03-G-01: frase montada fora de uma tentativa (sem slot) também planeja: o núcleo valida a ação an; Fase 6: ação montada pela gramática (sintagmas com traços → coordenação com elipse ou subordinad; v4.60 · BUG-025: a descrição tem finalidade decidida antes do texto (seção 78), e o detalhe segue a final; v2.6 · 41: par adjacente — pergunta feita a alguém presente recebe resposta, recusa ou desvio na ho; Fase 4: a personalidade decide o primeiro movimento (quem é fechado recusa, quem é pouco honesto.
 * Contrato: recebe o contexto da obra (__ob) e o do capítulo (__cap) e só lê e escreve os campos
 * listados em CONTRATO. Gerado por codemod; o comportamento é o mesmo de antes (texto idêntico pelos hashes).
 */
import { DOR_FERIDO, DO_ANTIGO, EMOCOES, IMPORTANCIA_TIPO_CENA, MODO2, NOMES_PROSA, PEGA_PROSA, PELA_PROSA, QUANDO2, SOLTA_PROSA, SX, TEMA_PROP2, VIDA2, assinaturaSem, cap, contrair, contrairPrep, distancia, gerador, selecionar, verboDoMundo } from './obra-base.js';
export const CONTRATO = Object.freeze({"responsabilidade":"v4.44 · P03-G-04: um plano por ação da frase — a 2ª oração de uma frase composta planeja a sua própria açã; v4.44 · P03-G-01: frase montada fora de uma tentativa (sem slot) também planeja: o núcleo valida a ação an; Fase 6: ação montada pela gramática (sintagmas com traços → coordenação com elipse ou subordinad; v4.60 · BUG-025: a descrição tem finalidade decidida antes do texto (seção 78), e o detalhe segue a final; v2.6 · 41: par adjacente — pergunta feita a alguém presente recebe resposta, recusa ou desvio na ho; Fase 4: a personalidade decide o primeiro movimento (quem é fechado recusa, quem é pouco honesto","modulo":"obra-capitulo-03","funcoes":["capitulo4"],"obra":["$falharDepois","$marcoCena","$relCls","AF","AG","ATO","CKP","CRIT","DEC","DIARIO","DICENDI2","DIV","DLG","E","EXP","EXPR","FIGURANTES","G","HOOKS_PROSA","LIM","LING","LM","MEM","MOT","MW","NI","NUC","OB","P","PERTENCES","PESO","RD","REL","RNGS","SELECAO","SG","TOM","U","alvoPalavras","anotar","barradosK3","cont","dentroDeTentativa","emitir","escolher","escolherD","exposicaoDe","figuranteDe","hashSem","local","mudarRel","opcoes","registro","relDe","relDiario","relPares","rnd","saberes","sincObjetivos","sincronizarHora"],"capitulo":["AUD","AVULSO","GD","PAUTA","PESO_MODO","ROT","SLOT","TENSAS","TX_PROSA","abrirCena","acao","acaoLista","agirComposto","alvoCena","alvoDaCena","c","cenaAtual","cenaParalela","cenas","checar","comMarco","comecos","comoPlano","composta","conversa","conversa0","copiarCtx","ctx","ctxAnterior","desfazerParesNovos","doerFerido","ecoEmocional","elipticos","encher","ensinar","exporAlgo","extrasDeFuncao","faixaAlvo","falar","falar0","falar1","fatoPara","fecharSlot","figurante","finalidadeDescricao","foraDaCena","frase","frases","importanciaCena","itemRoteiro","lembrar","longa","lugarPara","meta","modoCena","montarRoteiro","muitoLonga","narrarObjetivos","outroDe","palavras","pc","pctx","pegadas","pensar","pensarComCausa","pparte","reagir","reagirTransicao","reaplicarPlanoNaPosse","ref","reforcarLonga","relSnapshot","responderPergunta","restaurarCtx","roteiroLog","sabe","sentir","sortearFaixa","sortearFuncao","tentar","tentar0","toks","ultimaFala","vistaRelDe","vistos3"]});
export const CAMADA = 'realizacao'; // MN-A06

export function capitulo4(__ob, __cap) {
    if (__ob.EXP.eventoAntes) {
      if (!__ob.EXP.planoVerboFixo) __ob.HOOKS_PROSA.operadorDoVerbo = (inf) => verboDoMundo(inf)?.mundo?.evento || null;
      __ob.HOOKS_PROSA.acaoDoSlot = (quem) => {
        if (__ob.DEC && __cap.SLOT && !__cap.SLOT.planos[__cap.SLOT.uso] && __cap.ROT) { // a próxima ação do roteiro, se é deste personagem
          const j = __cap.SLOT.rotProx ?? __cap.ROT.prox; const a = __cap.ROT.acoes[j]; if (!a || (__ob.P[a.quem]?.nome ?? a.quem) !== quem) return null;
          const i = __ob.G.instancia(a.n, false); if (__ob.MW.efeitoVerboValidado(a.v.inf, i, quem) === false) { __cap.roteiroLog.push(__cap.itemRoteiro(__cap.ROT, j, 'pulada')); __cap.ROT.prox++; __cap.ROT.puladas++; return null; }
          const p = { v: a.v, n: a.n, i, quem, tentativa: __cap.SLOT.tentativa, roteiro: j }; __cap.SLOT.planos[__cap.SLOT.uso++] = p; __cap.SLOT.plano = p; __cap.SLOT.usado = true; __cap.SLOT.rotProx = j + 1;
          if (__cap.ctx.donos && quem) { if (PEGA_PROSA.has(a.v.inf)) { __cap.SLOT.donos.push([a.n.s, quem]); __cap.ctx.donos[a.n.s] = quem; } else if (SOLTA_PROSA.has(a.v.inf)) { __cap.SLOT.donos.push([a.n.s, null]); delete __cap.ctx.donos[a.n.s]; } }
          __ob.cont.planejados = (__ob.cont.planejados || 0) + 1; return p;
        }
        if (__ob.EXP.planoPorUso && __cap.SLOT) { const p = __cap.SLOT.planos[__cap.SLOT.uso]; if (!p || p.quem !== quem) return null; if (__ob.EXP.planoTransacional && p.tentativa !== __cap.SLOT.tentativa) { if (__ob.MW.efeitoVerboValidado(p.v.inf, p.i, quem) === false) return null; p.tentativa = __cap.SLOT.tentativa; } __cap.SLOT.uso++; __cap.SLOT.usado = true; return p; }
        if (!__cap.SLOT?.plano || __cap.SLOT.plano.quem !== quem) return null;
        // plano transacional: o evento foi validado antes do texto e só é confirmado com a frase; numa nova tentativa (a anterior
        // foi descartada), o mesmo evento é emitido de novo — a ação não muda, só a forma de contá-la
        if (__ob.EXP.planoTransacional && __cap.SLOT.plano.tentativa !== __cap.SLOT.tentativa) { const { v, i } = __cap.SLOT.plano; if (__ob.MW.efeitoVerboValidado(v.inf, i, quem) === false) return null; __cap.SLOT.plano.tentativa = __cap.SLOT.tentativa; }
        __cap.SLOT.usado = true; return __cap.SLOT.plano;
      };
      __ob.HOOKS_PROSA.planejarAcao = (v, n, i, quem) => {
        if (__ob.DEC && verboDoMundo(v.inf)) return false; // com roteiro, ação do mundo só a do roteiro
        if (__ob.EXP.planoPorUso && __cap.SLOT && !__cap.SLOT.planos[__cap.SLOT.uso] && i && verboDoMundo(v.inf) && __ob.MW.efeitoVerboPlanejado) {
          // v4.44 · P03-G-04: um plano por ação da frase — a 2ª oração de uma frase composta planeja a sua própria ação
          // (antes ela repetia o plano da 1ª, com o mesmo objeto, e a diversidade caía nas obras longas)
          const r = __ob.EXP.planoTransacional ? __ob.MW.efeitoVerboValidado(v.inf, i, quem) : __cap.comoPlano(() => __ob.MW.efeitoVerboPlanejado(v.inf, i, quem)).r; if (r === false) return false;
          const p = { v, n, i, quem, tentativa: __cap.SLOT.tentativa }; __cap.SLOT.planos[__cap.SLOT.uso++] = p; __cap.SLOT.plano = p; __cap.SLOT.usado = true; if (PEGA_PROSA.has(v.inf)) __cap.SLOT.donos.push([n.s, quem]); else if (SOLTA_PROSA.has(v.inf)) __cap.SLOT.donos.push([n.s, null]);
          __ob.cont.planejados = (__ob.cont.planejados || 0) + 1; return true;
        }
        // v4.44 · P03-G-01: frase montada fora de uma tentativa (sem slot) também planeja: o núcleo valida a ação antes do
        // texto, em transação, e ela é confirmada com a frase (ou descartada com ela)
        if (__ob.EXP.planoPorUso && !__cap.SLOT && __ob.EXP.planoTransacional && i && verboDoMundo(v.inf) && __ob.MW.efeitoVerboValidado) {
          if (__ob.MW.efeitoVerboValidado(v.inf, i, quem) === false) return false;
          if (__cap.ctx.donos && quem && (PEGA_PROSA.has(v.inf) || SOLTA_PROSA.has(v.inf))) { const s0 = n.s, antes = __cap.ctx.donos[s0]; __ob.MW.registrarDesfazer?.(() => { if (antes === undefined) delete __cap.ctx.donos[s0]; else __cap.ctx.donos[s0] = antes; }); }
          __cap.AVULSO.n++; __ob.cont.planejados = (__ob.cont.planejados || 0) + 1; return true;
        }
        if (__ob.EXP.planoPorUso) return undefined;
        if (!__cap.SLOT || __cap.SLOT.plano || !i || !verboDoMundo(v.inf) || !__ob.MW.efeitoVerboPlanejado) return undefined;
        const r = __ob.EXP.planoTransacional ? __ob.MW.efeitoVerboValidado(v.inf, i, quem) : __cap.comoPlano(() => __ob.MW.efeitoVerboPlanejado(v.inf, i, quem)).r; if (r === false) return false;
        __cap.SLOT.plano = { v, n, i, quem, tentativa: __cap.SLOT.tentativa }; __cap.SLOT.usado = true; if (PEGA_PROSA.has(v.inf)) __cap.SLOT.donos.push([n.s, quem]); else if (SOLTA_PROSA.has(v.inf)) __cap.SLOT.donos.push([n.s, null]);
        __ob.cont.planejados = (__ob.cont.planejados || 0) + 1; return true;
      };
    }
    __cap.fecharSlot = (ok) => {
      const S = __cap.SLOT; __cap.SLOT = null; if (ok && S && __cap.PAUTA && S.pautaJ != null) { const x = __cap.PAUTA.fatos[S.pautaJ]; if (x && __cap.sabe(x.para, x.tupla)) { __cap.PAUTA.ditos++; if (S.pautaJ === __cap.PAUTA.prox) while (__cap.PAUTA.prox < __cap.PAUTA.fatos.length && __cap.sabe(__cap.PAUTA.fatos[__cap.PAUTA.prox].para, __cap.PAUTA.fatos[__cap.PAUTA.prox].tupla)) __cap.PAUTA.prox++; } }
      if (ok && S && __cap.ROT && S.rotProx != null && S.usado) { for (let j = __cap.ROT.prox; j < S.rotProx; j++) __cap.roteiroLog.push(__cap.itemRoteiro(__cap.ROT, j, 'cena')); __cap.ROT.prox = Math.max(__cap.ROT.prox, S.rotProx); } if (S && __ob.EXP.planoTransacional && ok && S.usado) { for (const f0 of (__ob.EXP.planoPorUso ? __cap.frases.slice(S.nf0 ?? __cap.frases.length - 1) : [__cap.frases[__cap.frases.length - 1]])) if (f0 && f0.evOrigem === 'propria') { f0.evOrigem = 'plano'; __ob.cont.realizados = (__ob.cont.realizados || 0) + f0.ev.length; } }
      if (!S || !S.eventos.length) return;
      const f = __cap.frases[__cap.frases.length - 1];
      if (ok && S.usado && f) { f.ev = [...S.eventos, ...(f.evOrigem === 'propria' ? f.ev : [])]; f.evOrigem = 'plano'; __ob.cont.realizados = (__ob.cont.realizados || 0) + S.eventos.length; }
      else { __cap.elipticos.push({ cap: __cap.c + 1, cena: __cap.cenaAtual, eventos: S.eventos, motivo: ok ? 'a frase aceita não usou o plano' : 'nenhuma tentativa aceita' }); __ob.cont.elipticos = (__ob.cont.elipticos || 0) + S.eventos.length; }
    };
    __cap.tentar = (fazer, n = 9) => {
      if (!__ob.EXP.eventoAntes || __ob.dentroDeTentativa || __cap.SLOT) return __cap.tentar0(fazer, n);
      __cap.SLOT = { plano: null, planos: [], uso: 0, nf0: __cap.frases.length, eventos: [], donos: [], usado: false, fatos: new Set(), rel: false };
      let ok = false; try { ok = __cap.tentar0(() => { __cap.SLOT.tentativa = (__cap.SLOT.tentativa || 0) + 1; __cap.SLOT.uso = 0; __cap.SLOT.rotProx = null; __cap.SLOT.pautaJ = null; if (__ob.EXP.planoPorTentativa && __cap.SLOT.usado) { __cap.SLOT.planos = []; __cap.SLOT.cq = null; __cap.SLOT.elipticosAntes = (__cap.SLOT.elipticosAntes || 0) + 1; __cap.SLOT.plano = null; __cap.SLOT.rel = false; } __cap.SLOT.usado = false; __cap.reaplicarPlanoNaPosse(); return fazer(); }, n); } finally { __cap.fecharSlot(ok); }
      return ok;
    };
    /* MN-L07: as chaves de P[x].rel. Quando rel é a vista do núcleo (relDo), Object.keys percorria o proxy e testava cada
       par com includes na lista (custo quadrático no número de pares, a cada tentativa); a lista de pares do núcleo é
       exatamente o que o ownKeys da vista devolve, na mesma ordem. Sem a vista (semNucleo), é o objeto comum. */
    /* MN-L07: quem tem relações pelo núcleo (vista com diário) não muda de classe; a classificação de cada personagem é feita uma vez e só os novos são classificados. A ordem entre personagens não importa no desfazer (cada um é desfeito à parte). */
    __cap.relSnapshot = () => { const ks = Object.keys(__ob.P); let C = __ob.$relCls; if (!C || ks.length < C.n || (C.n && ks[C.n - 1] !== C.ult)) C = __ob.$relCls = { n: 0, ult: null, vistas: [], soltas: [] };
      for (; C.n < ks.length; C.n++) { const x = ks[C.n]; (__cap.vistaRelDe(x) ? C.vistas : C.soltas).push(x); } C.ult = ks[ks.length - 1] ?? null;
      const out = C.vistas.map((x) => [x, null]); for (const x of C.soltas) out.push([x, Object.keys(__ob.P[x].rel || {})]); return out; };
    __cap.vistaRelDe = (x) => { const r = __ob.P[x].rel; return !!r && !!__ob.relDiario && __ob.relDe?.get(x) === r; };
    /* um par é novo nesta tentativa se o primeiro registro dele desde o início dela é uma criação (só se cria par que não
       existe); sai se ainda existe e tem todos os campos zerados — o mesmo critério da comparação com a lista antiga */
    __cap.desfazerParesNovos = (x, r, jr0) => { const pri = new Map(); const J = __ob.relDiario; for (let i = jr0; i < J.length; i++) { const j = J[i]; if (j.x === x && !pri.has(j.b)) pri.set(j.b, j.add); }
      if (!pri.size) return; const l = __ob.relPares.get(x) || []; for (const y of l.filter((y) => pri.get(y) === true)) if (Object.values(r[y]).every((v) => !v)) delete r[y]; };
    __cap.tentar0 = (fazer, n = 9) => { const longo = __cap.faixaAlvo && __cap.faixaAlvo[0] >= 17; for (let k = 0; k < n; k++) { const snap = __cap.ctx.donos ? { ...__cap.ctx.donos } : null; if (__ob.relDiario && !__ob.dentroDeTentativa) __ob.relDiario.length = 0; const jr0 = __ob.relDiario?.length ?? 0; const relK = __ob.EXP.eventoAntes ? __cap.relSnapshot() : null; /* v4.44: entradas de relação criadas pela tentativa descartada saem com ela */ const c0 = __cap.TX_PROSA ? __cap.copiarCtx() : null; const d0 = __cap.TX_PROSA ? __ob.DLG.instantaneo() : null; const p0 = __cap.AUD ? __cap.pegadas() : null; const nDiario = __ob.DIARIO.length; __ob.dentroDeTentativa++; let okT; try { okT = fazer(); } finally { __ob.dentroDeTentativa--; } if (okT) { if (!__ob.dentroDeTentativa) { __ob.DIARIO.length = 0; if (!__ob.EXP.semTransacaoProsa) { __ob.NUC.confirmar(); if (!__ob.EXP.semTransacao) __ob.MW.confirmarCandidato?.(); } } return true; } if (!__ob.EXP.semTransacaoProsa) { while (__ob.DIARIO.length > nDiario) __ob.DIARIO.pop()(); if (!__ob.dentroDeTentativa) { __ob.NUC.descartar(); if (!__ob.EXP.semTransacao) __ob.MW.desfazerCandidato?.(); } } /* v4.7 · BUG-032: mundo e núcleo confirmam e desfazem juntos */ if (c0) __cap.restaurarCtx(c0); if (d0) __ob.DLG.restaurar(d0); if (relK) for (const [x, ks] of relK) { const r = __ob.P[x].rel; if (!r) continue; if (ks === null) { __cap.desfazerParesNovos(x, r, jr0); continue; } const ant = new Set(ks); for (const y of Object.keys(r)) if (!ant.has(y) && Object.values(r[y]).every((v) => !v)) delete r[y]; } if (__cap.AUD) { const p1 = __cap.pegadas(); for (const x of Object.keys(p0)) if (p0[x] !== p1[x]) { __cap.AUD[x] = (__cap.AUD[x] || 0) + 1; if (x === 'prosa' && __ob.opcoes.auditarTransacoes === 'detalhe') { const a0 = JSON.parse(p0[x]), a1 = JSON.parse(p1[x]); for (const kk of new Set([...Object.keys(a0), ...Object.keys(a1)])) if (JSON.stringify(a0[kk]) !== JSON.stringify(a1[kk])) __cap.AUD['prosa.' + kk] = (__cap.AUD['prosa.' + kk] || 0) + 1; } } __cap.AUD.tentativas = (__cap.AUD.tentativas || 0) + 1; } if (snap) { for (const x of Object.keys(__cap.ctx.donos)) delete __cap.ctx.donos[x]; Object.assign(__cap.ctx.donos, snap); } if (k === 4) (longo ? __cap.reforcarLonga() : __cap.sortearFaixa()); if (k === 7) __cap.sortearFaixa(); } return false; };
    // ── unidades de texto
    // Fase 6: ação montada pela gramática (sintagmas com traços → coordenação com elipse ou subordinada temporal)
    __cap.agirComposto = (id) => {
      __ob.LING.sintaxeTentativas++;
      const p = __ob.P[id]; const s0 = __cap.ref(id); const v1 = __ob.G.vp(__ob.local.amb, 'pp', null, __cap.ctx.props); if (!v1?.partes) return null;
      const sujeito = /^(ele|ela)$/i.test(s0) ? SX.PRON(3, { g: p.genero }) : SX.SN({ nucleo: s0, g: p.genero, proprio: true });
      const svDe = (pt) => { let obj = pt.obj, meio = pt.meio || ''; const mp = /^(?:(.*?)\s+)?(de|em|a|por)$/.exec(meio); if (mp) { obj = contrairPrep(mp[2], obj); meio = mp[1] || ''; } /* v4.65: "com força" não é "com forç" + "a" */ return SX.sv({ lema: pt.se ? pt.inf + '-se' : pt.inf, compl: { obj: [meio, obj].filter(Boolean).join(' ') }, adjuntos: pt.resto ? [pt.resto] : [] }); };
      try {
        const o1 = SX.ORACAO({ sujeito, sv: svDe(v1.partes) });
        if (__ob.rnd() < 0.55) { const v2 = __ob.G.vp(__ob.local.amb, 'pp', null, __cap.ctx.props); if (!v2?.partes || v2.nome === v1.nome) return null; return SX.coordenar([o1, SX.ORACAO({ sujeito, sv: svDe(v2.partes) })]); }
        const a2 = __ob.G.ambiente(__ob.local.amb, 'pp'); if (!a2) return null;
        return SX.subordinar(o1, { texto: () => a2, sujeito: null, sv: { tempo: 'perfeito' }, tr: {} }, 'temporal', { antes: true });
      } catch { return null; }
    };
    __cap.acao = (id, opts = {}) => __cap.tentar(() => {
      if (!__ob.EXP.semLinguagem && !opts.classes && __cap.longa() && __ob.rnd() < 0.3) { if (__cap.comMarco(() => { const tc = __cap.agirComposto(id); return !!(tc && __cap.frase(tc, { tipo: 'acao', quem: id, sintaxe: 'composta (coordenação ou subordinada temporal)' })); })) { __ob.LING.sintaxe++; return true; } }
      const s = __cap.ref(id);
      if (__cap.longa()) { if (__cap.comMarco(() => { const a = __ob.G.agir(s, __ob.local.amb, __cap.pparte(), opts); const cx = __ob.G.ultimaConstrucao(); const b = __ob.rnd() < 0.6 ? __ob.G.descrever(__ob.local.amb, __cap.pparte()) : (id === 'G' ? __ob.G.pensar('ele', TEMA_PROP2[__cap.ctx.tema] || __cap.ctx.tema || 'futuro', __cap.pparte()) : __ob.G.agir(__ob.P[id].genero === 'f' ? 'ela' : 'ele', __ob.local.amb, __cap.pparte(), opts)); const c3 = __cap.muitoLonga() ? (__ob.rnd() < 0.5 ? __ob.G.descrever(__ob.local.amb, __cap.pparte()) : __ob.G.agir(__ob.P[id].genero === 'f' ? 'ela' : 'ele', __ob.local.amb, __cap.pparte(), opts)) : null; return __cap.composta(a, b, 'acao', id, c3, cx ? { sintaxe: cx } : {}); })) return true; }
      { const t = __ob.G.agir(s, __ob.local.amb, __cap.pctx(), opts); const cx = __ob.G.ultimaConstrucao(); return __cap.frase(t, { tipo: 'acao', quem: id, ...(cx ? { sintaxe: cx } : {}) }); } // v4.65 · BUG-035: a construção da gramática fica na frase
    });
    __cap.acaoLista = (id, lista, chave) => __cap.tentar(() => { const s = __cap.ref(id); const v = __ob.escolher(lista, chave); return __cap.frase(`${s} ${v}${__ob.rnd() < 0.4 ? ', ' + __ob.escolher(MODO2, 'modo2') : ''}.`, { tipo: 'acao', quem: id }); }, 3);
    // transições de objetivos (concluído, suspenso, alterado, promessa vencida…) viram frases e ficam no registro
    __cap.narrarObjetivos = () => { for (const { texto, t } of __ob.E.narrarPendentes()) { if (__cap.frase(texto, { tipo: 'nucleo', quem: t.dono, objetivo: true, transicao: t.para }, true)) { __ob.registro.push({ capitulo: __cap.c + 1, entidade: __ob.P[t.dono]?.nome || t.dono, componente: `objetivo (${t.escala}${t.tipo !== 'objetivo' ? ', ' + t.tipo : ''})`, antes: t.de, depois: t.para, causa: `${t.descricao} — ${t.causa}` }); __cap.reagirTransicao(t); } } };
    // a mudança de estado de um objetivo também é um evento avaliado (OCC): concluir alegra, frustrar decepciona,
    // o plano do inimigo ficar impossível alivia; a necessidade cumprida traz a autorrevelação (N4)
    __cap.reagirTransicao = (t) => {
      const doG = t.dono === 'G'; const imp = { curto: 0.4, medio: 0.75, longo: 1 }[t.escala] || 0.6;
      if (doG && t.chave === 'confiar' && t.para === 'concluido') { __ob.MOT.crencaMuda('G', -10); __cap.frase(__ob.MOT.revelacao('G', __cap.ref('G')), { tipo: 'interior', quem: 'G', gatilho: true, pensamento: 'revelacao' }, true); }
      if (doG && t.para === 'concluido') __cap.reagir('G', { desej: 0.8, importancia: imp, causador: 'self', origem: 'objetivo' }, { chance: 0.7 });
      else if (doG && ['frustrado', 'abandonado', 'impossivel'].includes(t.para)) __cap.reagir('G', { desej: -0.7, importancia: imp, causador: 'mundo', controle: 0.3, origem: 'objetivo' }, { chance: 0.7 });
      else if (!doG && ['impossivel', 'frustrado'].includes(t.para) && ['A2', 'A', 'X'].includes(t.dono)) { __ob.AF.sentir({ quem: t.dono, desej: -0.8, importancia: imp, causador: 'G', controle: 0.4, cap: __cap.c + 1, causa: t.descricao }); __cap.reagir('G', { desej: 0.6, importancia: imp, confirma: false, origem: 'objetivo' }, { chance: 0.6 }); }
      else if (t.tipo === 'promessa' && t.para === 'frustrado') __cap.reagir('G', { desej: -0.6, importancia: 0.6, causador: 'self', justo: -0.6, origem: 'promessa' }, { chance: 0.8 });
    };
    // figurantes: gente do lugar que passa (dá vida à cena e varia o sujeito)
    // ── Parte 23: emoção com causa, pensamento com gatilho, eco emocional, lembrança com gatilho, corpo ferido
    // K3: ninguém fala do que não sabe. O protagonista sabe o que viveu; os antagonistas, o que é deles;
    // os outros só depois de estar na cena em que aconteceu ou de ouvir alguém contar
    __cap.sabe = (id, f) => id === 'G' || ['A2', 'A', 'X'].includes(id) || !!__ob.saberes[f[1]]?.has(id);
    __cap.ensinar = (id, nome, como = 'ouviu', de = null) => { if (__ob.TOM && de && __ob.P[de]) __ob.emitir('contar', { agente: de, paciente: id, fato: nome }, { intencao: como }); else __ob.emitir('saber', { agente: id, fato: nome }, { intencao: como }); const tinha = __ob.saberes[nome]?.has(id); (__ob.saberes[nome] ||= new Set()).add(id); const k = (__ob.cont.comoSoube[nome] ||= {}); const n = __ob.P[id]?.nome || id; const novo = !k[n]; if (novo) k[n] = { como, dia: __ob.REL.dia, cap: __cap.c + 1 }; __ob.anotar(() => { if (!tinha) __ob.saberes[nome]?.delete(id); if (novo) delete k[n]; }); };
    __cap.fatoPara = (id) => { const f = __ob.E.falaDeFato(id); if (!f) return null; if (__cap.sabe(id, f)) return f; __cap.ctx.barradosK3 = (__cap.ctx.barradosK3 || 0) + 1; __ob.barradosK3++; return null; };
    __cap.reagir = (quem, ev, { modo = null, causa = null, chance = 1 } = {}) => {
      const d = __ob.AF.sentir({ ...ev, quem, cap: __cap.c + 1 });
      if (!d || __ob.rnd() > chance) return d;
      __cap.tentar(() => { const S = __cap.ref(quem); const f = __ob.AF.frase(quem, d, S, { causa, modo }); return f && __cap.frase(f.texto, { tipo: 'emocao', quem, emocao: d.e, valencia: EMOCOES[d.e].pad[0], modo: f.modo, causa: ev.origem || 'evento' }, 'medio'); }, 4)
        || __cap.tentar(() => { const S = __cap.ref(quem); const f = __ob.AF.frase(quem, d, S, { causa, modo }); return f && __cap.frase(f.texto, { tipo: 'emocao', quem, emocao: d.e, valencia: EMOCOES[d.e].pad[0], modo: f.modo, causa: ev.origem || 'evento' }, true); }, 3);
      return d;
    };
    __cap.pensarComCausa = (d, resultado, g) => {
      let tipoP = __ob.AF.tipoDePensamento(d, resultado, !!__cap.ctx.outro);
      if (!tipoP) return false;
      const ser = g ? __ob.MOT.serDe(g) : null;
      if ((tipoP === 'serAmeacado' || tipoP === 'serReforcado') && !ser) tipoP = tipoP === 'serAmeacado' ? 'ruminar' : 'planejar';
      if (tipoP === 'lerOutro' && __cap.ctx.outro && __ob.rnd() < 0.4) { const t = __ob.MOT.lerFerida(__cap.ctx.outro, __cap.ref('G'), __ob.P[__cap.ctx.outro].nome); if (t && __cap.frase(t, { tipo: 'interior', quem: 'G', gatilho: true, pensamento: 'lerOutro' }, 'medio')) return true; }
      return __cap.tentar(() => __cap.frase(__ob.AF.pensamento(tipoP, { S: __cap.ref('G'), X: ser?.descricao || '', D: g?.descricao || '', O: __cap.ctx.outro ? __ob.P[__cap.ctx.outro].nome : '' }), { tipo: 'interior', quem: 'G', gatilho: true, pensamento: tipoP }, 'medio'), 3);
    };
    __cap.ecoEmocional = () => __cap.tentar(() => { const e = __ob.AF.eco('G', __cap.ref('G')); return e && __cap.frase(e.texto, { tipo: 'emocao', quem: 'G', emocao: e.e, valencia: EMOCOES[e.e].pad[0], modo: 'eco', causa: 'eco' }); }, 3);
    __cap.lembrar = () => __cap.tentar(() => { const ns = __ob.G.nomesDe(__ob.local.amb).filter((n) => n.cl.some((x) => ['peq', 'mini', 'pap', 'cer', 'tec', 'com', 'vid', 'met'].includes(x)) && !n.cl.some((x) => ['fixo', 'pis', 'pass', 'agua', 'abr'].includes(x))); if (!ns.length) return false; const n = __ob.escolher(ns, 'lembN'); const va = __ob.escolher(VIDA2.acoes, 'va'), vq = __ob.escolher(VIDA2.quando, 'vq'); const t = __ob.escolher([`${cap(__ob.G.sn(n, { adj: 0 }))} lembrou ${__cap.ref('G')} de ${va} ${vq}, e por um instante a outra vida ficou mais perto que esta.`, `Bastou olhar ${contrair('para ' + __ob.G.sn(n, { adj: 0 }))} para ${__cap.ref('G')} voltar, sem querer, ao tempo em que costumava ${va} ${vq}.`], 'lembT'); if (__cap.frase(t, { tipo: 'interior', quem: 'G', gatilho: true, pensamento: 'lembrar', lembranca: true })) { __ob.OB.gatilho('lembranca', __cap.c + 1, __cap.ctx.cena); return true; } return false; }, 3);
    __cap.doerFerido = () => __ob.P.G.ferido && __cap.frase(__ob.escolher(DOR_FERIDO, 'dorF'), { tipo: 'interior', quem: 'G', corpo: true }, 'medio');
    // R3: cena do ponto de vista de um aliado, com o plano dele (trama paralela)
    __cap.cenaParalela = () => {
      const r = __ob.SG.resolverParalela(__cap.c + 1);
      if (!r) { __cap.encher(() => { __ob.rnd() < 0.5 ? __cap.pensar('meta') : __cap.sentir(); }, 20); return; }
      const id = r.id; __cap.ctx.outro = null; __cap.ctx.ultimo = null;
      __cap.frase(r.textos[0], { tipo: 'orientacao', quem: id, paralela: true, objetivo: true }, true);
      const fim = __cap.meta; __cap.meta = __cap.palavras + (fim - __cap.palavras) * 0.5;
      __cap.encher(() => { const r0 = __ob.rnd(); if (r0 < 0.6) __cap.acao(id); else if (r0 < 0.8) __cap.figurante(); else __cap.sentir(); }, 30);
      for (const t of r.textos.slice(1)) __cap.frase(t, { tipo: 'nucleo', quem: id, paralela: true, objetivo: true, resultado: r.resultado }, true);
      __cap.reagir(id, { desej: { sim: 0.8, simMas: 0.35, nao: -0.55, naoEPior: -0.9 }[r.resultado], importancia: 0.7, causador: 'self', origem: 'paralela' }, { modo: 'mostrada', chance: 0.8 });
      __ob.registro.push({ capitulo: __cap.c + 1, entidade: r.focal, componente: 'trama paralela', antes: null, depois: { sim: 'sim', simMas: 'sim, mas', nao: 'não', naoEPior: 'não, e pior' }[r.resultado], causa: r.textos[1]?.slice(0, 120) });
      __cap.narrarObjetivos();
      __cap.meta = fim; __cap.encher(() => { __ob.rnd() < 0.6 ? __cap.acao(id) : __cap.sentir(); }, 20);
    };
    __cap.figurante = () => __cap.tentar(() => { const f = __ob.figuranteDe(__ob.escolher(__ob.FIGURANTES[__ob.local.amb[0]] || ['alguém'], 'fig' + __ob.local.amb[0])); __ob.G.definirPosse(__cap.ctx.donos, f); __cap.ctx.ultimo = null; return __cap.frase(__ob.G.agir(f, __ob.local.amb, __cap.pctx()), { tipo: 'acao', quem: 'figurante' }); }, 4);
    // v4.60 · BUG-025: a descrição tem finalidade decidida antes do texto (seção 78), e o detalhe segue a finalidade; sem
    // finalidade, a cena não descreve (experimento.descricaoLivre volta ao modo anterior)
    __cap.TENSAS = new Set(['luta', 'ameaca', 'segredo', 'investigacao', 'politica']); __cap.ctxAnterior = { tipo: null };
    __cap.finalidadeDescricao = () => {
      if (__ob.EXP.descricaoLivre) return { finalidade: null };
      const d = (__cap.ctx.descr ||= { n: 0, hora: null, clima: null, emo: false, objs: new Set(), q: {} }); const sit = __ob.MW.sit; const q = (k, max) => (d.q[k] || 0) < max;
      if (d.n === 0) return { finalidade: 'atmosfera', q: 'atmosfera' };
      if (d.hora !== sit.hora || d.clima !== sit.clima) return { finalidade: 'mudança ambiental', foco: { so: 'luz' } };
      const dom = __ob.AF.dominante?.('G', 3); if (dom && !d.emo && !(__ob.EXPR.finSem || []).includes('estado emocional')) return { finalidade: 'estado emocional', emo: true, foco: { so: 'luz' }, valencia: EMOCOES[dom.e]?.pad?.[0] ?? 0 };
      const pl = (__cap.ctx.props || []).map((x) => NOMES_PROSA.find((n) => n.s === x)).filter((n) => n && !d.objs.has(n.s));
      const imp = pl.find((n) => __ob.MW.lugares.get(__ob.local.nome)?.inv.get(n.s)?.plantado) || (__ob.EXPR.importanciaRoteiro ? (__cap.ROT?.acoes || []).map((a) => a.n).find((n) => n && !d.objs.has(n.s)) : null); /* v4.60: importância é do que a história marcou (plantado); o objeto do roteiro já aparece na ação */
      if (imp && !(__ob.EXPR.finSem || []).includes('importância')) return { finalidade: 'importância', foco: { so: 'objeto', n: imp } };
      if (__cap.ctx.tipo === 'investigacao' && __ob.NI.misterios.some((m) => !m.revelacaoFinal) && pl.length) return { finalidade: 'pista', foco: { so: 'objeto', n: pl[0] } };
      // as de cota: percepção (o que o protagonista ouve ou sente, alternando), contraste (a cena muda de clima em relação à
      // anterior), tema (o detalhe que acompanha o assunto da cena), atmosfera (um respiro no meio da cena)
      if (q('percepção', __ob.EXPR.cotaPercepcao ?? 0)) return { finalidade: 'percepção', foco: { so: (d.q['percepção'] || 0) % 2 ? 'som' : 'luz' }, q: 'percepção' };
      if (q('contraste', 1) && __cap.ctxAnterior.tipo && (__cap.TENSAS.has(__cap.ctxAnterior.tipo) !== __cap.TENSAS.has(__cap.ctx.tipo))) return { finalidade: 'contraste', q: 'contraste' };
      if (q('tema', 1) && __cap.ctx.tema) return { finalidade: 'tema', q: 'tema' };
      if (q('atmosfera', __ob.EXPR.cotaAtmosfera ?? 3)) return { finalidade: 'atmosfera', q: 'atmosfera' };
      if (!__ob.EXPR.semPercepcaoLivre) { const k = d.q.livre = (d.q.livre || 0) + 1; const so = __ob.EXPR.percepcaoComFoco ? [null, 'som', null, 'luz'][k % 4] : null; return { finalidade: 'percepção', ...(so ? { foco: { so } } : {}) }; } // o que o protagonista percebe do lugar (seção 78: percepção e focalização), alternando o sentido
      return null;
    };
    __cap.sentir = () => __cap.tentar(() => {
      const fin0 = __cap.finalidadeDescricao(); const fin = fin0 && __ob.EXPR.finSoRotulo ? { finalidade: fin0.finalidade } : fin0; if (!fin) { __ob.cont.descricoesSemFinalidade = (__ob.cont.descricoesSemFinalidade || 0) + 1; return false; }
      const marcarFin = (ok) => { if (ok && fin.finalidade) { const d = __cap.ctx.descr; d.n++; d.hora = __ob.MW.sit.hora; d.clima = __ob.MW.sit.clima; if (fin.emo) d.emo = true; if (fin.foco?.n) d.objs.add(fin.foco.n.s); if (fin.q) d.q[fin.q] = (d.q[fin.q] || 0) + 1; const f = __cap.frases[__cap.frases.length - 1]; if (f && f.tipo === 'descricao') f.finalidade = fin.finalidade; (__ob.cont.finalidades ||= {})[fin.finalidade] = (__ob.cont.finalidades[fin.finalidade] || 0) + 1; } return ok; };
      if (fin.emo && __ob.EXPR.emocaoComOracao) { // (opcional: no A/B, a oração acrescentada piorou) o lugar visto pela emoção: o detalhe de luz, e o que ele parece a quem sente
        const b = __ob.G.descrever(__ob.local.amb, __cap.pctx(), fin.foco); if (!b) return false;
        const fim = fin.valencia < 0 ? __ob.escolher(['ou era ele que via tudo mais escuro', 'e tudo parecia mais apertado do que era', 'e até isso parecia pesar', 'e o lugar parecia mais longe de tudo'], 'emoNeg') : __ob.escolher(['e por um momento tudo pareceu mais leve', 'e até aquilo parecia bonito', 'e o lugar parecia mais claro do que era'], 'emoPos');
        return marcarFin(__cap.frase(b.replace(/\.$/, '') + ', ' + fim + '.', { tipo: 'descricao', finalidade: fin.finalidade }));
      }
      if (fin.foco && fin.foco.so !== 'objeto' && __cap.longa() && __cap.composta(__ob.G.descrever(__ob.local.amb, __cap.pparte(), fin.foco), __ob.G.descrever(__ob.local.amb, __cap.pparte()), 'descricao', undefined, null, { finalidade: fin.finalidade })) return marcarFin(true); // a finalidade abre a frase; o resto do lugar a acompanha
      if (fin.foco) { if (marcarFin(__cap.frase(__ob.G.descrever(__ob.local.amb, __cap.pctx(), fin.foco), { tipo: 'descricao', finalidade: fin.finalidade }))) return true;
        if (__ob.EXPR.semRecuoPercepcao) return false; fin.finalidade = 'percepção'; fin.foco = null; fin.emo = false; } // v4.60: o detalhe pedido não saiu — fica a percepção do lugar (registrada como tal)
      if (__cap.longa() && __cap.composta(__ob.G.descrever(__ob.local.amb, __cap.pparte()), __ob.G.descrever(__ob.local.amb, __cap.pparte()), 'descricao', undefined, __cap.muitoLonga() ? __ob.G.descrever(__ob.local.amb, __cap.pparte()) : null, fin.finalidade ? { finalidade: fin.finalidade } : {})) return marcarFin(true);
      if (__ob.SELECAO && !__ob.EXP.semCritica && !__ob.EXP.semSelecaoDescricao) { // Fase 7 (opcional, desligada por padrão: no A/B não melhorou): alguns candidatos, escolhido primeiro pelo sentido (assinatura nova), depois pela forma
        const alvoTam = __cap.faixaAlvo ? (__cap.faixaAlvo[0] + __cap.faixaAlvo[1]) / 2 : 14;
        const sel = selecionar(() => __ob.G.descrever(__ob.local.amb, __cap.pctx()), (t) => { const w = __cap.toks(t); let sc = 0; const a = assinaturaSem(t, { tipo: 'descricao' }); if (a && __ob.DIV.contem(a)) sc -= 3; for (let i = 0; i + 3 <= w.length; i++) sc -= 0.5 * (__cap.vistos3.get(w.slice(i, i + 3).join(' ')) || 0); sc -= (__cap.comecos.get(w.slice(0, 2).join(' ')) || 0); sc -= Math.abs(w.length - alvoTam) / 6; return sc; }, { complexidade: __cap.longa() ? 0.5 : 0.2, min: 2, max: Math.min(6, __ob.LIM.candidatos) });
        if (sel.gerados) { __ob.CRIT.candidatos.decisoes++; __ob.CRIT.candidatos.gerados += sel.gerados; }
        if (sel.melhor && sel.nota < -2.5) { __ob.CRIT.candidatos.descartadas = (__ob.CRIT.candidatos.descartadas || 0) + 1; return false; } // nenhum candidato acrescenta: melhor não descrever
        return marcarFin(sel.melhor ? __cap.frase(sel.melhor, { tipo: 'descricao', ...(fin.finalidade ? { finalidade: fin.finalidade } : {}) }) : false);
      }
      return marcarFin(__cap.frase(__ob.G.descrever(__ob.local.amb, __cap.pctx()), { tipo: 'descricao', ...(fin.finalidade ? { finalidade: fin.finalidade } : {}) }));
    });
    __cap.pensar = (tema) => __cap.tentar(() => {
      const dm = __ob.AF.dominante('G', 2.5);
      if (dm && __ob.rnd() < 0.2 && __cap.pensarComCausa(dm, null, __cap.ctx.objCena)) return true;
      // o tema do pensamento vem do estado: a emoção viva ou o objetivo da cena (gatilho); sorteio só sem nenhum dos dois
      const dm2 = __ob.AF.dominante('G', 1.2); let gat = null;
      if (dm2) { tema = { medo: 'medo', raiva: 'poder', frustracao: 'poder', tristeza: 'identidade', decepcao: 'identidade', vergonha: 'identidade', culpa: 'identidade', alegria: 'determinacao', orgulho: 'determinacao', determinacao: 'determinacao', esperanca: 'meta', alivio: 'meta' }[dm2.e] || tema; gat = 'emocao'; }
      else if (__cap.ctx.objCena) { const sr = __ob.MOT.serDe(__cap.ctx.objCena); if (sr) { tema = { 'ser:forte': 'poder', 'ser:livre': 'meta', 'ser:proteger': 'identidade' }[sr.chave] || tema; gat = 'objetivo'; } }
      const s = __cap.ref('G');
      // pensamento sobre um objetivo ou fato vivo (D1) em metade das vezes
      const fato = __ob.rnd() < 0.5 ? __ob.E.falaDeFato() : null;
      if (fato) { const t = __ob.G.pensar(s, 'futuro', { ...__cap.pctx(), topicoObj: fato }); if (t && __cap.frase(t, { tipo: 'interior', quem: 'G', objetivo: true })) return true; }
      if (__cap.longa() && __cap.composta(__ob.G.pensar(s, TEMA_PROP2[tema] || tema, __cap.pparte()), __ob.rnd() < 0.5 ? __ob.G.agir('ele', __ob.local.amb, __cap.pparte()) : __ob.G.descrever(__ob.local.amb, __cap.pparte()), 'interior', 'G', __cap.muitoLonga() ? __ob.G.descrever(__ob.local.amb, __cap.pparte()) : null, { gatilho: gat || undefined })) return true;
      return __cap.frase(__ob.G.pensar(s, TEMA_PROP2[tema] || tema, __cap.pctx()), { tipo: 'interior', quem: 'G', gatilho: gat || undefined });
    });
    // I5: uma revelação feita ao protagonista deixa reação (muda o que ele sente ou como vê quem falou)
    // v2.6 · 41: par adjacente — pergunta feita a alguém presente recebe resposta, recusa ou desvio na hora
    __cap.responderPergunta = (de, para) => {
      __ob.cont.perguntas = (__ob.cont.perguntas || 0) + 1;
      if (__ob.EXP.semParesAdjacentes || !para || !__ob.P[para] || para === de || para === 'inimigo' || __ob.P[para].vivo === false) { __ob.cont.perguntasSemDestino = (__ob.cont.perguntasSemDestino || 0) + 1; return; }
      // Fase 4: a personalidade decide o primeiro movimento (quem é fechado recusa, quem é pouco honesto desvia)
      const tend = __ob.EXP.semAgentes ? 'responder' : __ob.AG.tendenciaResposta(para, de); __ob.cont.tendencias = __ob.cont.tendencias || {}; __ob.cont.tendencias[tend] = (__ob.cont.tendencias[tend] || 0) + 1;
      if (!__ob.EXP.semLinguagem) { const d = __ob.DLG.decidir(para, de, 'responder'); const alvo = ['responder', 'recusar', 'desviar', 'mentir', 'interromper', 'admitir'].includes(d.ato) ? d.ato : 'responder'; if (__cap.falar0(para, alvo, de, true) || __cap.falar0(para, 'responder', de, true)) { __ob.cont.paresAdjacentes = (__ob.cont.paresAdjacentes || 0) + 1; return; } }
      else if (tend !== 'desviar' && (tend === 'recusar' ? __cap.falar0(para, 'recusar', de) || __cap.falar0(para, 'responder', de) : __cap.falar0(para, 'responder', de) || __cap.falar0(para, 'recusar', de))) { __ob.cont.paresAdjacentes = (__ob.cont.paresAdjacentes || 0) + 1; return; }
      if (__cap.frase(`${__ob.P[para].nome} ${__ob.escolher(['não respondeu de imediato e desviou os olhos', 'deixou a pergunta no ar por um instante', 'fingiu não ter ouvido a pergunta', 'respondeu só com um gesto vago'], 'desvio')}.`, { tipo: 'acao', quem: para, funcao: 'representar', fonte: 'desvio de pergunta' }, true)) __ob.cont.paresAdjacentes = (__ob.cont.paresAdjacentes || 0) + 1;
    };
    __cap.falar = (id, ato0, com) => { const ok = __cap.falar0(id, ato0, com); if (ok && (ato0 === 'perguntar' || /\?\s*(—|$)/.test(__cap.ultimaFala || ''))) __cap.responderPergunta(id, com); if (ok && ato0 === 'revelar' && com === 'G' && !__ob.EXP.semRede && __ob.rnd() < 0.5) __cap.frase(__ob.RD.reacao(__cap.ref('G'), __cap.c + 1, 'o que ' + __ob.P[id].nome + ' revelou'), { tipo: 'interior', quem: 'G', reacao: true, funcao: 'interiorizar' }, 'medio'); return ok; };
    __cap.foraDaCena = (x) => x && x !== 'G' && __ob.P[x] && __cap.ctx.cena && __cap.ctx.cena !== 'abertura' && !__ob.MW.sit.presentes.includes(x);
    __cap.falar0 = (id, ato0, com, forcado = false) => (__ob.DEC && (__cap.foraDaCena(id) || __cap.foraDaCena(com)) ? false : __cap.falar1(id, ato0, com, forcado)); // v4.55: com decisaoSeparada, ninguém fala com quem não está na cena
    __cap.falar1 = (id, ato0, com, forcado = false) => __cap.tentar(() => {
      // Fase 6: o gerenciador de conversa decide o ato (par adjacente, situação) e a voz realiza a fala
      if (!__ob.EXP.semLinguagem && com && __ob.P[com] && !__ob.DLG.atual) __ob.DLG.abrir({ participantes: [id, com], assunto: __cap.ctx.topico, lugar: __ob.local.nome, cap: __cap.c + 1 });
      const dec = __ob.EXP.semLinguagem ? null : forcado ? { ato: DO_ANTIGO[ato0] || ato0 } : __ob.DLG.decidir(id, com, ato0);
      const ato22 = dec?.ato || null;
      const ato = ato22 ? (PELA_PROSA[ato22] || ato22) : __ob.ATO[ato0] || ato0;
      if (!__cap.ctx.topico || __cap.ctx.linhasTopico++ > 4 + Math.floor(__ob.rnd() * 4)) { __cap.ctx.topico = __ob.G.assunto(__cap.ctx.tema || 'amizade'); __cap.ctx.linhasTopico = 0; }
      // o mesmo fato vale para a troca inteira (pergunta → resposta → réplica): só muda quando começa uma troca nova
      const prevF = __cap.frases[__cap.frases.length - 1];
      const trocaEmCurso = prevF?.tipo === 'fala' && prevF.quem !== id && !__cap.ctx.novaTroca;
      if (!trocaEmCurso || (['A2', 'A', 'X'].includes(id) && __cap.ctx.fatoAtual && __ob.E.falaDeFato(id)?.[1] !== __cap.ctx.fatoAtual[1]) || (__cap.ctx.fatoAtual && !__cap.sabe(id, __cap.ctx.fatoAtual))) { __cap.ctx.fatoAtual = __ob.rnd() < 0.6 ? __cap.fatoPara(id) : null; __cap.ctx.novaTroca = false; }
      const pautaJ = __ob.DEC && __cap.PAUTA ? __cap.PAUTA.fatos.findIndex((x, j) => j >= __cap.PAUTA.prox && x.de === id && x.para === com && !__cap.sabe(com, x.tupla)) : -1;
      const fato = __ob.DEC ? (pautaJ >= 0 ? __cap.PAUTA.fatos[pautaJ].tupla : null) : __cap.ctx.fatoAtual; // v4.52: com pauta, a fala só transmite o que a pauta manda
      // v4.56: o assunto da fala pode ser um fato que os dois já sabem (não ensina nada, não vira evento); só o que a pauta manda é transmitido
      const assunto = fato || (__ob.DEC && !__ob.EXPR.semAssuntoSabido && __cap.ctx.fatoAtual && com && __ob.P[com] && __cap.sabe(com, __cap.ctx.fatoAtual) && __cap.sabe(id, __cap.ctx.fatoAtual) ? __cap.ctx.fatoAtual : null);
      // v4.26 · P03-G-01: o que a fala transmite (quem passa a saber) e o que ela muda na relação são decididos e confirmados
      // no núcleo antes da linha; a linha só realiza. Se nenhuma tentativa der certo, o evento fica elíptico.
      let cqPlano = null;
      if (__ob.EXP.eventoAntes && __cap.SLOT && !__ob.EXP.semPlanoNaFala && __ob.EXP.planoTransacional) {
        // plano transacional: o que a fala transmite e muda é emitido (validado) antes da linha e confirmado com a frase
        if (fato && com) { __cap.ensinar(com, fato[1], 'ouviu de ' + __ob.P[id].nome, id); __cap.SLOT.usado = true; if (__ob.DEC && pautaJ >= 0) __cap.SLOT.pautaJ = pautaJ; }
        if (ato22 && com && __ob.P[com] && !__ob.DEC) { if (!__cap.SLOT.cq || __cap.SLOT.cq.ato !== ato22) __cap.SLOT.cq = { ato: ato22, ...__ob.DLG.consequencias(ato22) }; cqPlano = __cap.SLOT.cq; if (cqPlano.relacao) { __ob.mudarRel(com, id, cqPlano.relacao[0], cqPlano.relacao[1], __cap.c + 1, 'fala: ' + ato22); __cap.SLOT.usado = true; } }
      } else if (__ob.EXP.eventoAntes && __cap.SLOT && !__ob.EXP.semPlanoNaFala) {
        if (fato && com && !__cap.SLOT.fatos.has(com + '|' + fato[1])) { __cap.comoPlano(() => __cap.ensinar(com, fato[1], 'ouviu de ' + __ob.P[id].nome, id)); __cap.SLOT.fatos.add(com + '|' + fato[1]); }
        if (fato && com) __cap.SLOT.usado = true;
        if (ato22 && com && __ob.P[com] && !__cap.SLOT.rel) { cqPlano = __ob.DLG.consequencias(ato22); __cap.SLOT.rel = true; if (cqPlano.relacao) { __cap.comoPlano(() => __ob.mudarRel(com, id, cqPlano.relacao[0], cqPlano.relacao[1], __cap.c + 1, 'fala: ' + ato22)); __cap.SLOT.usado = true; } }
      }
      const avaliarFala = (t) => { const a = (__cap.ultimaFala || '').toLowerCase().match(/[\p{L}]+/gu) || []; const b = t.toLowerCase(); let sc = 0; for (let i = 0; i + 3 <= a.length; i++) if (b.includes(a.slice(i, i + 3).join(' '))) sc -= 3; sc += Math.min(2, Math.abs((t.match(/\S+/g) || []).length - a.length) / 6); return sc; };
      const realizarSel = () => { if (!__ob.SELECAO || __ob.EXP.semCritica || __ob.EXP.semSelecaoFala) return __ob.DLG.realizar(ato22, __cap.ctx.topico); const sel = selecionar(() => __ob.DLG.realizar(ato22, __cap.ctx.topico), __ob.LM ? (t) => avaliarFala(t) + __ob.LM.pontuar(t) : avaliarFala, { complexidade: 0.3, min: 2, max: Math.min(4, __ob.LIM.candidatos) }); if (sel.gerados) { __ob.CRIT.candidatos.decisoes++; __ob.CRIT.candidatos.gerados += sel.gerados; } return sel.melhor; };
      let linha = ato22 && !PELA_PROSA[ato22] ? realizarSel() : __ob.G.fala(__ob.P[id].voz, __cap.ctx.tema || 'amizade', { aceita: (t) => __cap.checar(t, false, true), amb: __ob.local.amb, topico: __cap.ctx.topico, topicoObj: assunto, com: com && __ob.P[com] ? __ob.P[com].nome : null }, ato);
      let subtexto = null;
      if (ato22 && linha) { const vz = __ob.DLG.vozear(linha, ato22, id, com); linha = vz.texto; subtexto = __ob.DLG.subtexto(ato22, id, com); }
      const dlg = ato22 ? { ato: ato22, id, com, linha, ...(cqPlano ? { cq: cqPlano } : {}) } : null; // registrado só se a fala entrar no texto (frase0)
      __cap.ctx.falaComFato = !!fato;
      if (fato && com && linha && !(__ob.EXP.eventoAntes && __cap.SLOT && !__ob.EXP.semPlanoNaFala)) __cap.ensinar(com, fato[1], 'ouviu de ' + __ob.P[id].nome, id); // quem ouve passa a saber (K3)
      if (!linha) return false;
      const semPonto = linha.replace(/\.$/, '');
      const nome = __ob.P[id].nome;
      const prev = __cap.frases[__cap.frases.length - 1];
      const r0 = __ob.rnd();
      __cap.ctx.ultimo = id; __cap.ctx.penultimoOutros = [id];
      if (prev?.tipo === 'fala' && prev.quem === com && __cap.ctx.falaAnterior === id && r0 < 0.4) { return __cap.frase(`— ${linha}`, { tipo: 'fala', quem: id, ato: ato22 || ato, objetivo: __cap.ctx.falaComFato, fatoFala: (__ob.DEC ? assunto : fato)?.[1] ?? null, dlg }); }
      __cap.ctx.falaAnterior = id;
      let dic = (ato22 && __ob.DLG.dicendi(ato22)) || __ob.escolher(__ob.DICENDI2[ato] || ['disse'], 'dic' + ato);
      if (subtexto) dic += ', ' + subtexto.gesto;
      if (r0 < 0.45) return __cap.frase(`— ${semPonto} — ${dic} ${nome}.`, { tipo: 'fala', quem: id, ato: ato22 || ato, objetivo: __cap.ctx.falaComFato, fatoFala: (__ob.DEC ? assunto : fato)?.[1] ?? null, dlg });
      if (r0 < 0.62) { const g = __ob.G.vp(__ob.local.amb, 'ger', null, __cap.ctx.props); return g && __cap.frase(`— ${semPonto} — ${dic} ${nome}, ${g.texto}.`, { tipo: 'fala', quem: id, ato: ato22 || ato, objetivo: __cap.ctx.falaComFato, fatoFala: (__ob.DEC ? assunto : fato)?.[1] ?? null, dlg }); }
      // gesto antes, fala depois (atribuição pela ação)
      const t0 = __ob.G.agir(nome, __ob.local.amb, __cap.pctx()); const cx = t0 ? __ob.G.ultimaConstrucao() : null; const ok = __cap.frase(t0 || `${nome} ${__ob.G.gesto('pp')}.`, { tipo: 'acao', quem: id, ...(cx ? { sintaxe: cx } : {}) });
      if (!ok) return false;
      return __cap.frase(`— ${linha}`, { tipo: 'fala', quem: id, ato: ato22 || ato, objetivo: __cap.ctx.falaComFato, fatoFala: (__ob.DEC ? assunto : fato)?.[1] ?? null, dlg }, true) || true;
    });
    __cap.abrirCena = (k, lugar, tipo) => {
      if (__ob.opcoes.transacaoCena) { __ob.$marcoCena = { cap: __cap.c + 1, cena: k, estado: __ob.CKP.exportar({ capitulo: __cap.c, cena: k }) }; if (__ob.opcoes._falharNaCena && __ob.opcoes._falharNaCena.cap === __cap.c + 1 && __ob.opcoes._falharNaCena.cena === k) __ob.$falharDepois = 3; } /* MN-D07: marco da cena (estado de todos os subsistemas e sorteios) */
      __cap.ctx.ultimo = null; if (!__ob.EXP.semLinguagem) __ob.DLG.fechar();
      const novoLugar = lugar.nome !== __ob.local.nome;
      const anterior = __ob.local;
      __ob.local = lugar;
      __ob.MW.entrar(lugar, { tipoCena: tipo, presentes: ['G'], cap: __cap.c + 1 });
      __ob.NUC.definirInstante({ cap: __cap.c + 1, cena: k, dia: __ob.REL.dia, m: __ob.REL.m }); __cap.cenaAtual = k; __ob.sincObjetivos(__ob.E.O); __ob.MEM.definirTrabalho({ cap: __cap.c + 1, cena: k, lugar: lugar.nome, presentes: ['G'], tema: tipo }); __cap.ctx.evMover = __ob.emitir('mover', { agente: 'G', local: lugar.nome }, { intencao: 'cena de ' + tipo });
      // objetos da cena: 3 a 4 coisas do inventário do lugar que vão voltar ao longo dela
      if (__ob.DEC) __ob.MW.definirDecisao(true, null);
      const cands = __ob.G.nomesDe(lugar.amb, ['peq', 'fixo', 'nat']).filter((n) => __ob.EXP.propsLivres || __ob.DEC || (__ob.MW.lugares.get(lugar.nome)?.inv.has(n.s) || !!__ob.MW.lugares.get(lugar.nome)?.frioInv?.ordem.includes(n.s)));
      __cap.ctx.fatoAtual = null; __cap.ctx.donos ||= {}; __cap.ctx.props = []; __cap.ctxAnterior.tipo = __cap.ctx.tipo ?? null; __cap.ctx.descr = null; __cap.ctx.tipo = tipo; __cap.ctx.resultadoCena = null; __cap.ctx.avalPend = null; __cap.ctx.objetivoVelho = false; /* v4.60: finalidade das descrições é por cena */ const rP = __ob.DEC ? gerador(`${__ob.opcoes.semente ?? 'obra'}|props|${__cap.c + 1}|${k}`) : null; for (let i = 0; i < 4 && cands.length; i++) { const n = rP ? cands[Math.floor(rP() * cands.length)] : __ob.escolher(cands, 'props' + lugar.nome); if (!__cap.ctx.props.includes(n.s)) __cap.ctx.props.push(n.s); } if (rP) { const pl = cands.filter((n) => { const i0 = __ob.MW.lugares.get(lugar.nome)?.inv.get(n.s); return i0?.plantado && !i0.colhido && !i0.estado?.sumiu; }); if (pl.length && rP() < 0.5) { const n = pl[Math.floor(rP() * pl.length)]; if (!__cap.ctx.props.includes(n.s)) __cap.ctx.props[__cap.ctx.props.length ? __cap.ctx.props.length - 1 : 0] = n.s; } } /* v4.56: o objeto plantado volta à cena por decisão (e pode ser colhido) */
      if (__ob.DEC) { __ob.RNGS.mundo.estadoRng = __ob.hashSem(`${__ob.opcoes.semente ?? 'obra'}|mundo|${__cap.c + 1}|${k}`); for (const s0 of __cap.ctx.props) { const n0 = cands.find((x) => x.s === s0); if (n0) __ob.G.instancia(n0, false); } __ob.MW.definirDecisao(true, __cap.ctx.props); __ob.MW.definirDecisao(true, null); __cap.ROT = __cap.montarRoteiro(__cap.c, k, tipo, lugar, __cap.ctx.props); __ob.MW.definirDecisao(true, __cap.ctx.props); /* v4.62: os objetos do roteiro não dependem de quantas vezes a prosa citou cada um */ for (const a of __cap.ROT.acoes) __ob.MW.usoDecidido?.(__ob.G.instancia(a.n, false)); if (!__ob.dentroDeTentativa) __ob.MW.confirmarCandidato?.(); /* v4.62: os objetos que a cena instanciou ficam (uma frase recusada depois não os apaga) */ __cap.PAUTA = null; }
      __cap.ctx.topico = null;
      // T2/T3: a transição sai do relógio (nunca volta no tempo sem dizer que o dia virou); viajar longe gasta tempo
      const virouNaViagem = novoLugar && k > 0 ? __ob.REL.viajar(distancia(anterior, lugar)) : false;
      const escQ = __cap.GD ? (l, ch) => __ob.escolherD(l, ch || 'quando', __cap.GD.quando) : __ob.escolher;
      const q = virouNaViagem ? escQ(['Na manhã seguinte', 'Numa manhã nublada'], 'qViagem') : __ob.EXP.semRelogio ? escQ(QUANDO2, 'quando') : __ob.REL.escolher(QUANDO2, escQ, 'quando', __cap.GD ? __cap.GD.quando : __ob.rnd);
      if (!__ob.EXP.semRelogio) __ob.REL.aplicar(q, __cap.c + 1); __ob.sincronizarHora();
      const mov = __ob.escolher(['foi até', 'voltou para', 'atravessou', 'chegou a', 'seguiu para', 'passou por'], 'mov');
      __cap.tentar(() => __cap.frase(k === 0 && __cap.c === 0 ? `${__ob.P.G.nome} acordou ${/^a /.test(lugar.curto) ? 'na' : 'no'} ${lugar.curto.replace(/^(a|o) /, '')}.`
        : novoLugar ? `${q}, ${__cap.ref('G')} ${mov} ${lugar.curto}.` : `${q}, ${__ob.G.ambiente(lugar.amb, 'pp') || 'nada mudou'}.`, { tipo: 'transicao', cena: tipo }, true), 3);
      // v4.59 · BUG-022: ao chegar, ele guarda o que trouxe (a posse fica no núcleo e segue numa próxima travessia); depois, de vez
      // em quando a cena decide um gesto com um desses pertences (só prosa: olhar, girar, conferir — nada muda no mundo)
      if (__ob.PERTENCES.length && __cap.c === 0 && k === 0) for (const n of __ob.PERTENCES) { const i = __ob.G.instancia(n, false); if (i && __ob.MW.efeitoVerboValidado('guardar', i, __ob.P.G.nome) !== false) { __ob.NUC.confirmar(); __ob.MW.confirmarCandidato?.(); } else __ob.MW.desfazerCandidato?.(); }
      if (__ob.PERTENCES.length && !(k === 0 && __cap.c === 0) && (__cap.GD ? __cap.GD.plot() : __ob.rnd()) < 0.3) { const n = __ob.PERTENCES[Math.floor((__cap.GD ? __cap.GD.plot() : __ob.rnd()) * __ob.PERTENCES.length)]; const o = (n.g === 'f' ? 'a ' : 'o ') + n.s; __cap.tentar(() => __cap.frase(`${__cap.ref('G')} ${__ob.escolher([`tirou ${o} do bolso e ficou olhando um tempo`, ...(n.cl.includes('mini') ? [`girou ${o} entre os dedos, sem pensar`] : []), `conferiu se ${o} ainda estava ali`, `apertou ${o} no bolso, como quem segura um pedaço de casa`, `pensou em ${o}, a última coisa que tinha vindo com ele`], 'pertence')}.`, { tipo: 'interior', quem: 'G', funcao: 'interiorizar', fonte: 'pertence do viajante' }, 'medio'), 3); }
      __cap.ctx.ultimo = 'G'; __cap.ctx.penultimoOutros = ['G'];
      __cap.sentir();
      if (__ob.rnd() < 0.6) __cap.sentir();
    };
    // ── cenas
    __cap.lugarPara = (tipo) => {
      const L = __ob.U.lugares;
      const por = __ob.U.lugaresPorCena;
      const nomes = por[tipo] || L.map((l) => l.nome);
      return L.find((l) => l.nome === (__cap.GD ? __ob.escolherD(nomes, 'lug' + tipo, __cap.GD.lugar) : __ob.escolher(nomes, 'lug' + tipo))) || L[0];
    };
    __cap.outroDe = (tipo) => (__cap.pc.saga && __ob.SG.companhia() && ['conversa', 'pausa', 'alianca', 'treino', 'viagem', 'investigacao'].includes(tipo) && (__cap.GD ? __cap.GD.outro() : __ob.rnd()) < 0.6 ? __ob.SG.companhia() : tipo === 'treino' ? 'M' : tipo === 'cura' ? 'B' : tipo === 'politica' || tipo === 'segredo' ? 'X' : tipo === 'alianca' ? (__cap.pc.com || 'B2') : ((l) => (__cap.GD ? __ob.escolherD(l, 'outro', __cap.GD.outro) : __ob.escolher(l, 'outro')))(['M', 'B', 'B2'].filter((x) => __ob.P[x]?.vivo)));
    __cap.alvoCena = __ob.alvoPalavras / __cap.pc.cenas.length;
    // v4.94 · P08-C-01 (seção 75): duração pela importância. Cada cena vale pelo tipo e por ser a central do capítulo; a importante
    // é mostrada com mais espaço, a trivial é resumida (menos frases), e o total do capítulo se mantém. Experimento (desligado):
    // no A/B, piorou as notas globais e os diálogos
    __cap.importanciaCena = (tp) => Math.min(1, (IMPORTANCIA_TIPO_CENA[tp] ?? 0.4) + (tp === __cap.pc.central ? 0.25 : 0));
    __cap.modoCena = (imp) => (imp >= 0.7 ? 'mostrar' : imp < 0.35 ? 'resumir' : 'contar');
    __cap.PESO_MODO = { mostrar: 1.3, contar: 1, resumir: 0.5 };
    __cap.alvoDaCena = (k) => { if (!__ob.EXP.duracaoPorImportancia) return __cap.alvoCena; const ws = __cap.cenas.map((tp) => __cap.PESO_MODO[__cap.modoCena(__cap.importanciaCena(tp))]); const soma = ws.reduce((a, x) => a + x, 0) || 1; return __ob.alvoPalavras * ws[k] / soma; };
    __cap.meta = 0;
    // F2: funções com peso > 1 ganham frases extras a cada passo (interiorizar, descrever, representar, expor)
    __cap.extrasDeFuncao = () => {
      const vezes = (w) => { let x = Math.max(0, 2 * (w - 1)), k = 0; while (x > 0) { if (__ob.rnd() < Math.min(1, x)) k++; x -= 1; } return k; };
      for (let k = vezes(__ob.PESO.interiorizar); k > 0; k--) __cap.pensar(__ob.escolher(['meta', 'identidade', 'poder', 'medo', 'determinacao'], 'xInt'));
      for (let k = vezes(__ob.PESO.descrever); k > 0; k--) __cap.sentir();
      for (let k = vezes(__ob.PESO.representar); k > 0; k--) __cap.acao('G');
      for (let k = vezes(__ob.PESO.expor) ? 1 : 0; k > 0; k--) __cap.exporAlgo();
    };
    /** F2: sorteio do preenchimento pelos pesos — devolve um r0 na faixa da função escolhida (interior | descrição | ação). */
    __cap.sortearFuncao = (cI = 0.4) => { const wI = cI * __ob.PESO.interiorizar, wD = (0.7 - cI) * __ob.PESO.descrever, wR = 0.3 * __ob.PESO.representar; const x = __ob.rnd() * (wI + wD + wR); return x < wI ? cI * (x / wI) : x < wI + wD ? cI + (0.7 - cI) * ((x - wI) / wD) : 0.7 + 0.3 * ((x - wI - wD) / wR); };
    __cap.exporAlgo = () => {
      const tec = (__ob.U.tecnicas.G || []).find((x) => !__ob.MW.sabe('tec:' + x.nome));
      if (tec) { __ob.MW.expor('tec:' + tec.nome); return __cap.frase(`${tec.nome.replace(/^./, (x) => x.toUpperCase())} funcionava assim: ${tec.efeito}.`, { tipo: 'exposicao', funcao: 'expor', fonte: 'técnica' }, true); }
      const pres = __ob.MW.sit.presentes.find((id) => id !== 'G' && __ob.P[id] && !__ob.MW.sabe('pessoa:' + id));
      if (pres) { __ob.MW.expor('pessoa:' + pres); return __cap.frase(__ob.exposicaoDe(pres), { tipo: 'exposicao', funcao: 'expor', fonte: 'ficha' }, true); }
      return false;
    };
    __cap.encher = (passo, limite = 90) => { let n = 0, falhas = 0; while (__cap.palavras < __cap.meta && n++ < limite && falhas < 12) { const antes = __cap.palavras; passo(n); __cap.extrasDeFuncao(); falhas = __cap.palavras === antes ? falhas + 1 : 0; } };
    __cap.conversa = (a, b, atosA, atosB) => { if (!__ob.EXP.semLinguagem) { __ob.DLG.fechar(); __ob.DLG.abrir({ participantes: [a, b], assunto: __cap.ctx.topico, lugar: __ob.local.nome, cap: __cap.c + 1 }); } return __cap.conversa0(a, b, atosA, atosB); };
    __cap.conversa0 = (a, b, atosA, atosB) => __cap.encher(() => { if (!__ob.EXP.semLinguagem && __ob.DLG.atual?.encerrada) { __cap.acao(__ob.rnd() < 0.5 ? a : b); if (__ob.rnd() < 0.4) __cap.pensar(__ob.escolher(['identidade', 'meta'], 'tc')); return; } __cap.ctx.emConversa = true; __cap.ctx.novaTroca = __ob.rnd() < 0.5 || !__cap.ctx.fatoAtual; __cap.falar(a, __ob.escolher(atosA, 'ca' + a), b); if (__ob.rnd() < 0.5) __cap.acao(b); __cap.falar(b, __ob.escolher(atosB, 'cb' + b), a); __cap.ctx.emConversa = false; if (__ob.rnd() < 0.3) __cap.pensar(__ob.escolher(['identidade', 'meta'], 'tc')); if (__ob.rnd() < 0.25) __cap.sentir(); });
}
