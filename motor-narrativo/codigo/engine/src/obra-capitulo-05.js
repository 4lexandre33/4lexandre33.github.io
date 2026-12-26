/**
 * Motor narrativo — v5.47 · P15-A-01: obra-capitulo-05 — parte de gerarObra (obra.js), movida para um módulo próprio.
 * Responsabilidade: v2.6 · 4.8: se o capítulo vai ficar curto, o diretor acrescenta uma cena com objetivo (desenvolvim; Fase 4: o aliado chega trazendo o que fez fora de cena, ou o dilema que a simulação criou para e; v4.74 · P07-A-03: o arco da pergunta da cena é decidido agora (a janela de memória pode tirar a tarefa da; v4.83 · P07-G-01: o motivo recorrente do tema, quando a cena comporta e já passou tempo desde o último (o; v4.86 · P07-F-02: no último capítulo, o que ficou em aberto é registrado e (no máximo dois fios) nomeado,; v4.85 · P07-F-01: o eco de uma preparação paga, com o que a memória guardou do plantio (experimento ecoPre.
 * Contrato: recebe o contexto da obra (__ob) e o do capítulo (__cap) e só lê e escreve os campos
 * listados em CONTRATO. Gerado por codemod; o comportamento é o mesmo de antes (texto idêntico pelos hashes).
 */
import { AVALIACAO, CATALOGOS, CODAS, ITER_FREQ, ITER_QUANDO, PISTAS, PROPP, TEMA_CENA, cap, coberturaDeEventos, contar, fabricar, fundamentar, gerador, paragrafos, pesoObjetivo, pontuarCapitulo, premissaDaSituacao, quandoFoi, reentrarEmCena, resumirCriticas, revisarCapitulo } from './obra-base.js';
export const CONTRATO = Object.freeze({"responsabilidade":"v2.6 · 4.8: se o capítulo vai ficar curto, o diretor acrescenta uma cena com objetivo (desenvolvim; Fase 4: o aliado chega trazendo o que fez fora de cena, ou o dilema que a simulação criou para e; v4.74 · P07-A-03: o arco da pergunta da cena é decidido agora (a janela de memória pode tirar a tarefa da; v4.83 · P07-G-01: o motivo recorrente do tema, quando a cena comporta e já passou tempo desde o último (o; v4.86 · P07-F-02: no último capítulo, o que ficou em aberto é registrado e (no máximo dois fios) nomeado,; v4.85 · P07-F-01: o eco de uma preparação paga, com o que a memória guardou do plantio (experimento ecoPre","modulo":"obra-capitulo-05","funcoes":["capitulo6"],"obra":["AF","AG","ARC","CAUSA_FISICA","CRIT","DEC","DEC_CENA","E","EXP","EXPR","FAB","FIGURANTES","FIM_PREP","FRIO","G","GC","GERACAO_MOLDE","INT_CENA","JANELA","JANELA_MEM","LIM","LING","MEM","MOT","MT","MW","NARRADOR","NI","NUC","OB","OBS","ORC","P","PAR","PESOS_CRIT","PMEM","RASTRO","RD","REL","RNGS","SEGREDOS","SG","SIT","SUBSISTEMAS","THM","VOC","adaptacoes","alvoPalavras","capitulos","chamadasDec","cont","desfechoFinal","ecos","emitir","escolhasPelaCrenca","escolher","escolherD","exposicaoDe","exposicaoLugar","hashSem","local","mudarRel","nCap","opcoes","plano","plantarPrep","protegidos","realizarEvento","registro","revelarMandante","rnd","rndPC","saberes","sincObjetivos","sincronizarHora","textoFioAberto","textoLembranca","ultimoPorPai","usadas","usoMolde","usoMoldeVelho","vistoCap"],"capitulo":["CENA","GD","PAUTA","RET","abrirCena","acao","alvoCena","alvoDaCena","ausentes0","c","cenaEv","cenaParalela","cenas","cenasExtras","centralFeita","checar","contextoRetorico","continuidadeDoDia","contratoAtual","ctx","doerFerido","ecoEmocional","elipticos","encher","ensinar","estadoNarr","falar","fecharContratoAtual","fecharRoteiro","feridoAoAbrir","figurante","frase","frases","g0","garantirMisterio","importanciaCena","lembrar","ligarUltima","lugarPara","marcar","marcarSaturacao","meta","modoCena","montarPauta","mortosNoInicio","narrarObjetivos","necessidade","noticiasCap","outroDe","palavras","pc","pensar","pensarComCausa","pistasAoAbrir","pressaoFeita","proxLuta","reagir","ref","roteiroLog","sabe","saturada","sentir","sortearFuncao","tentar","texto","titulo"]});
export const CAMADA = 'realizacao'; // MN-A06

export function capitulo6(__ob, __cap) {
    for (let k = 0; k < __cap.cenas.length; k++) {
      // v2.6 · 4.8: se o capítulo vai ficar curto, o diretor acrescenta uma cena com objetivo (desenvolvimento de verdade)
      // em vez de encher o fim com frases soltas; no máximo 2 por capítulo
      if (!__ob.EXP.preenchimentoAntigo && k === __cap.cenas.length - 1 && __cap.cenasExtras < 2 && __cap.palavras + 1.6 * __cap.alvoCena < __ob.alvoPalavras * 0.9) {
        const ops = ['conversa', 'treino', 'investigacao', 'politica'].filter((x) => __cap.pc.cenas.includes(x) || x === 'conversa');
        __cap.cenas.push(ops[Math.floor(__ob.rndPC() * ops.length)]); __cap.cenasExtras++; __ob.cont.cenasExtras = (__ob.cont.cenasExtras || 0) + 1;
      }
      __cap.fecharContratoAtual();
      // pistas encontradas na cena anterior entram no mistério e no registro de preparações
      if ((__ob.E.mundo.pistas || 0) > __cap.pistasAoAbrir) { __cap.garantirMisterio(); for (let kp = __cap.pistasAoAbrir; kp < __ob.E.mundo.pistas; kp++) { __ob.NI.pista('mandante', kp, __cap.c + 1); __ob.plantarPrep(__ob.NI.preparar({ tipo: 'pista', chave: 'pista:' + kp, origem: `cap ${__cap.c + 1}`, descricao: PISTAS[kp]?.[0], relevancia: 0.8, janela: [__cap.c + 1, __cap.c + 41], recuperacao: fabricar(__ob.FAB, 'recMandante') }), PISTAS[kp]?.[0] && `${__ob.P.G.nome} tinha encontrado ${PISTAS[kp][0]}`, __cap.c + 1); } if (__ob.E.mundo.pistas >= PISTAS.length) __ob.revelarMandante(__cap.c + 1, __cap.frase, __ob.escolher); }
      __cap.pistasAoAbrir = __ob.E.mundo.pistas || 0;
      if (!__ob.EXP.semNarrativa && k > 0 && __ob.P.G.ferido && !__cap.feridoAoAbrir && __cap.cenas[k] !== 'cura') { const novo = __ob.NI.replanejar(__cap.c + 1, __cap.cenas.slice(k), { central: __cap.pc.central, motivo: 'ferido na cena anterior', pede: 'cura', k }); __cap.cenas.splice(k, __cap.cenas.length - k, ...novo); }
      __cap.feridoAoAbrir = __ob.P.G.ferido;
      let tipo = __cap.cenas[k];
      if (__ob.EXP.semNarrativa && __ob.P.G.ferido && k > 0 && __cap.cenas[k - 1] === 'luta' && tipo !== 'cura') tipo = 'cura';
      if (__ob.DEC) for (const n of __ob.SUBSISTEMAS) if (n !== 'relogio' && n !== 'planoCena') __ob.RNGS['sub:' + n].estadoRng = __ob.hashSem(`${__ob.opcoes.semente ?? 'obra'}|${n}|${__cap.c + 1}|${k}`); // v4.52: o enredo, o afeto e os demais sorteiam a partir da cena
      __ob.DEC_CENA = k; __ob.chamadasDec.clear();
      __cap.GD = __ob.DEC ? Object.fromEntries(['lugar', 'outro', 'quando', 'iter', 'plot', 'luta'].map((x) => [x, gerador(`${__ob.opcoes.semente ?? 'obra'}|estrutura:${x}|${__cap.c + 1}|${k}`)])) : null; // v4.52 · P15-C-03: a estrutura da cena sai de geradores da cena
      const lugar = __cap.lugarPara(tipo);
      const impCena = __cap.importanciaCena(tipo), modo = __cap.modoCena(impCena), alvoK = __cap.alvoDaCena(k); // a decisão é sempre registrada; o espaço só muda no experimento duracaoPorImportancia
      __cap.meta = __cap.palavras + alvoK; (__ob.cont.duracao ||= { mostrar: 0, contar: 0, resumir: 0 })[modo]++;
      __cap.fecharRoteiro(); __cap.frases.push({ texto: '◇◇◇', tipo: 'quebra', funcao: 'estruturar', cena: tipo, modo, importancia: +impCena.toFixed(2) });
      __cap.ctx.tema = TEMA_CENA[tipo] || 'amizade'; __cap.ctx.cena = tipo;
      // Genette (duração): entre cenas, às vezes um sumário iterativo comprime dias em uma frase
      if (__cap.GD) { // v4.52 · P15-C-03: o salto de tempo é decisão da cena; a prosa só conta (ou diz o mínimo)
        if (k > 0 && __cap.GD.iter() < (__ob.EXPR.chanceSumario ?? 0.25)) { const i0 = __cap.frases.length; /* v4.56: 0,25 dá a mesma frequência de sumários do padrão (lá, 0,45 menos as tentativas que falham) */ const est = __ob.REL.estacao(); const iqs = ITER_QUANDO.filter((x) => (x !== 'Naquele inverno' || est === 'inverno') && (!['Por quase um mês', 'Naquele inverno', 'Enquanto a estação mudava'].includes(x) || __cap.GD.iter() < 0.12)); const iq = __ob.escolherD(iqs.length ? iqs : ['Nos dias seguintes'], 'iterq', __cap.GD.iter);
          const ok = __cap.tentar(() => { const v1 = __ob.G.vp(lugar.amb, 'imp'), v2 = __ob.G.vp(lugar.amb, 'imp'); return !!(v1 && v2 && v1.nome !== v2.nome) && __cap.frase(`${iq}, ${__cap.ref('G')} ${v1.texto} ${__ob.escolher(ITER_FREQ, 'iterf')}, e ${v2.texto} ${__ob.escolher(ITER_FREQ, 'iterf')}.`, { tipo: 'sumario', quem: 'G' }); }, 4);
          if (!ok) __cap.frase(`${iq}, ${__ob.escolher(['os dias passaram sem nada de novo', 'a rotina seguiu igual', 'nada mudou muito', 'o tempo correu devagar'], 'iterVazio')}.`, { tipo: 'sumario', quem: 'G', fonte: 'salto de tempo da cena' }, 'medio');
          __ob.REL.iterar(iq); __ob.sincronizarHora();
          if (__cap.frases[i0 - 1]?.tipo === 'quebra' && __cap.frases.length > i0) __cap.frases.push(__cap.frases.splice(i0 - 1, 1)[0]); /* v4.55: o sumário fecha a seção anterior; a quebra vem depois dele, antes da abertura da cena */ }
      } else if (k > 0 && __ob.rnd() < 0.45) __cap.tentar(() => { const v1 = __ob.G.vp(lugar.amb, 'imp'), v2 = __ob.G.vp(lugar.amb, 'imp'); return v1 && v2 && v1.nome !== v2.nome && (() => { const est = __ob.REL.estacao(); const iqs = ITER_QUANDO.filter((x) => (x !== 'Naquele inverno' || est === 'inverno') && (!['Por quase um mês', 'Naquele inverno', 'Enquanto a estação mudava'].includes(x) || __ob.rnd() < 0.12)); const iq = __ob.escolher(iqs.length ? iqs : ['Nos dias seguintes'], 'iterq'); const ok = __cap.frase(`${iq}, ${__cap.ref('G')} ${v1.texto} ${__ob.escolher(ITER_FREQ, 'iterf')}, e ${v2.texto} ${__ob.escolher(ITER_FREQ, 'iterf')}.`, { tipo: 'sumario', quem: 'G' }); if (ok) { __ob.REL.iterar(iq); __ob.sincronizarHora(); } return ok; })(); }, 4);
      __cap.abrirCena(k, lugar, tipo);
      __cap.narrarObjetivos();
      // OB3: o prazo perto aparece como pressão (uma vez por capítulo)
      if (!__ob.EXP.semMetas && !__cap.pressaoFeita && tipo !== 'paralela') { const gp = __ob.E.O.abertos((g) => g.dono === 'G' && g.prazo && g.prazo >= __cap.c + 1 && g.prazo - (__cap.c + 1) <= 1)[0]; if (gp && __ob.rnd() < 0.6) { const pz = __ob.MT.pressao(gp, __cap.c + 1); if (__cap.frase(pz.texto, { tipo: 'pressao', quem: 'G', funcao: 'interiorizar' }, 'medio')) { pz.registrar(); __cap.pressaoFeita = true; } } }
      if (tipo === 'paralela') { __cap.cenaParalela(); __ob.AF.decair(0.6); continue; }
      // objetivo curto da cena (Swain: objetivo → obstáculo → desfecho) ligado a um objetivo maior
      __cap.ctx.outro = ['treino', 'cura', 'politica', 'segredo', 'alianca', 'pausa', 'conversa'].includes(tipo) ? __cap.outroDe(tipo) : null;
      const sitK = __ob.SIT.porCena[k]?.cena === tipo ? __ob.SIT.porCena[k] : null; if (__ob.SIT.porCena[k]) delete __ob.SIT.porCena[k]; if (sitK) { if (__ob.P[sitK.agente]?.vivo !== false) { __cap.ctx.outro = sitK.agente; __cap.ctx.situacao = sitK; const ok = !__ob.EXP.premissaSituacao ? false : __cap.frase(premissaDaSituacao(sitK, { nomeG: __ob.P.G.nome, vez: __ob.SIT.porConflito[sitK.conflito] || 0 }), { tipo: 'premissa', quem: sitK.agente, fonte: 'situação composta', funcao: 'expor' }, 'medio'); __ob.SIT.historico.push({ assinatura: sitK.assinatura, cap: __cap.c + 1 }); if (__ob.SIT.historico.length > 30) __ob.SIT.historico.shift(); __ob.SIT.usadas++; if (ok) __ob.SIT.narradas++; __ob.SIT.porConflito[sitK.conflito] = (__ob.SIT.porConflito[sitK.conflito] || 0) + 1; __ob.SIT.ultimas.push({ cap: __cap.c + 1, cena: sitK.cena, agente: sitK.nomeAgente, conflito: sitK.conflito, objetivo: sitK.objetivos.dele, consequencia: sitK.consequencia, restricoes: sitK.restricoes, informacao: sitK.informacao }); if (__ob.SIT.ultimas.length > 10) __ob.SIT.ultimas.shift(); } }
      if (!__ob.EXP.semNarrativa && !sitK && ['conversa', 'pausa'].includes(tipo)) { const d = __ob.NI.demandas.find((x) => x.outro && !x.usada && x.ate >= __cap.c + 1 && x.outro !== 'G' && __ob.P[x.outro] && __ob.P[x.outro].vivo !== false); if (d) { __cap.ctx.outro = d.outro; d.usada = __cap.c + 1; } }
      const contra = tipo === 'luta' && __cap.pc.saga ? 'inimigo' : tipo === 'luta' ? (__cap.pc.contra === 'A2' && __ob.E.mundo.toji === 'ativo' ? 'A2' : __cap.pc.contra === 'A' && !__ob.E.mundo.getoContido ? 'A' : 'inimigo') : null;
      // gatilho da cena (G2/G3): o que a põe em movimento
      const gTipo = contra ? 'ameaca' : tipo === 'decisao' ? 'decisao' : (tipo === 'investigacao' && __ob.E.mundo.pistas > 0) ? 'informacao' : (k > 0 && (__cap.ctx.resultado === 'nao' || __cap.ctx.resultado === 'naoEPior')) ? 'consequencia' : (__cap.ctx.outro && !__cap.ctx.vistos?.has(__cap.ctx.outro)) ? 'chegada' : __ob.E.O.abertos((g) => g.tipo === 'promessa' && g.prazo && g.prazo - (__cap.c + 1) <= 1).length ? 'prazo' : null;
      (__cap.ctx.vistos ||= new Set()); if (__cap.ctx.outro) __cap.ctx.vistos.add(__cap.ctx.outro);
      if (__ob.DEC) __cap.PAUTA = __cap.montarPauta(__cap.c, k, tipo, __cap.ctx.outro); // v4.52 · P15-C-04
      // P3: quem a própria cena traz (o treino tem o mestre; a luta, o inimigo; a política, o ancião)
      const INTR = { treino: ['M'], politica: ['X'], segredo: ['X'], proposta: ['A'], ameaca: [__cap.pc.contra && __cap.pc.contra !== 'inimigo' ? __cap.pc.contra : 'A2'], luta: [contra], cura: ['B'], alianca: [__cap.pc.com || 'B2'] }[tipo] || [];
      __ob.MW.sit.presentes = ['G', ...(__cap.ctx.outro ? [__cap.ctx.outro] : []), ...INTR.filter((x) => x && __ob.P[x])];
      if (!__ob.EXP.semNucleo && !__ob.EXP.semNivelDetalhe) for (const id of __ob.MW.sit.presentes) if (__ob.P[id] && __ob.P[id].vivo !== false) reentrarEmCena(__ob.NUC, id, __ob.REL.dia); // v4.10 · P03-D-05
      if (k === 0) __cap.continuidadeDoDia();
      // F3: expor quem entra pela primeira vez (uma vez na obra, só quando a cena pede)
      const expos = !!(__cap.ctx.outro && __ob.P[__cap.ctx.outro] && __ob.MW.expor('pessoa:' + __cap.ctx.outro)); if (expos) __cap.frase(__ob.exposicaoDe(__cap.ctx.outro), { tipo: 'exposicao', quem: __cap.ctx.outro, funcao: 'expor', fonte: 'ficha de ' + __ob.P[__cap.ctx.outro].nome }, true);
      if (expos) { const id0 = __cap.ctx.outro, c0 = __cap.c + 1, pp = __ob.P[id0]; __ob.plantarPrep(__ob.NI.preparar({ tipo: 'personagem', chave: 'pers:' + id0, origem: `apresentado no cap. ${c0}`, descricao: pp.nome, relevancia: pp.papel === 'antagonista' ? 0.8 : pp.metas?.length ? 0.6 : 0.35, janela: [c0 + 1, c0 + 10], demanda: 'conversa', outro: id0, recuperacao: fabricar(__ob.FAB, 'recRetorno', id0, c0) }), `${pp.nome} tinha aparecido pela primeira vez`, c0); }
      else if (!__ob.EXP.semNarrativa && !__ob.EXP.f5SemLinhas && __cap.ctx.outro && __ob.P[__cap.ctx.outro] && __ob.vistoCap.has(__cap.ctx.outro) && __cap.c + 1 - __ob.vistoCap.get(__cap.ctx.outro) > 6) { if (__cap.frase(`Fazia semanas que ${__ob.P.G.nome} não via ${__ob.P[__cap.ctx.outro].nome}; a última vez tinha sido ${__cap.c + 1 - __ob.vistoCap.get(__cap.ctx.outro) > 12 ? 'numa outra estação' : 'antes de tudo aquilo'}.`, { tipo: 'orientacao', quem: __cap.ctx.outro, funcao: 'expor', fonte: 'leitor: contexto' }, 'medio')) __ob.NI.leitor.contextualizados++; }
      for (const x of __ob.MW.sit.presentes) __ob.vistoCap.set(x, __cap.c + 1);
      // Fase 4: o aliado chega trazendo o que fez fora de cena, ou o dilema que a simulação criou para ele
      if (!__ob.EXP.semAgentes && !expos && __cap.ctx.outro && __ob.P[__cap.ctx.outro] && !__cap.noticiasCap.size) { // uma por capítulo, e não logo depois da apresentação (nome em cima de nome)
        const nt = __ob.AG.noticiaDe(__cap.ctx.outro, __cap.c + 1); if (nt && __cap.frase(nt.texto, { tipo: 'acao', quem: __cap.ctx.outro, funcao: 'representar', fonte: 'agente: ' + nt.tipo }, 'medio')) { nt.confirmar(); __cap.noticiasCap.add(__cap.ctx.outro); } }
      if (__ob.MW.expor('lugar:' + lugar.nome) && __ob.rnd() < 0.8) __cap.frase(__ob.exposicaoLugar(lugar), { tipo: 'exposicao', funcao: 'expor', fonte: 'lugar ' + lugar.nome }, true);
      // F4: lembrança disparada pelo lugar ou por quem está ali (memória episódica)
      if (tipo !== 'luta' && (__cap.ctx.lembrancas || 0) < 2 && __ob.rnd() < 0.4) { const gAtual = __ob.E.O.abertos((g) => g.dono === 'G').sort((a, b) => pesoObjetivo(b, __cap.c + 1) - pesoObjetivo(a, __cap.c + 1))[0]; const intP = __ob.EXP.memoriaAntiga || !__ob.EXP.prospectiva ? null : __ob.MEM.intencoesPara('G', { lugar: __ob.local.nome, presentes: [__cap.ctx.outro].filter(Boolean), tema: tipo, cap: __cap.c + 1 })[0]; /* v4.22: a intenção que casa com a cena puxa a lembrança do que ficou pendente */ const ep = __ob.EXP.memoriaAntiga ? __ob.MW.lembrancaPara('G', __cap.c + 1) : __ob.MEM.lembrancaPara('G', { texto: [tipo, __cap.ctx.tema, intP?.oque ?? gAtual?.descricao].filter(Boolean).join(' '), lugar: __ob.local.nome, presentes: __ob.MW.sit.presentes, cap: __cap.c + 1 }); if (ep && intP) __ob.MEM.cumprirIntencao(intP.id); if (ep && ++__cap.ctx.lembrancas) __cap.frase(__ob.textoLembranca(ep, __cap.c + 1, __ob.EXP.memoriaAntiga ? '' : gAtual?.descricao), { tipo: 'memoria', quem: 'G', funcao: 'interiorizar', fonte: 'memória do cap. ' + ep.cap }, true); }
      if (gTipo) { const gt = __ob.OB.gatilho(gTipo, __cap.c + 1, tipo, { O: __cap.ctx.outro ? __ob.P[__cap.ctx.outro].nome : 'alguém' }); if (gt && __ob.rnd() < 0.3) __cap.frase(gt, { tipo: 'orientacao', quem: 'G', gatilho: gTipo }, 'medio'); }
      if (contra && __ob.adaptacoes[contra]) { __cap.frase(__ob.adaptacoes[contra], { tipo: 'orientacao', quem: contra, oposicao: true }, 'medio'); __ob.adaptacoes[contra] = null; }
      if (gTipo === 'ameaca' && contra && contra !== 'inimigo') __ob.AF.sentir({ quem: 'G', desej: -0.6, importancia: 0.7, prospectivo: true, controle: 0.4, cap: __cap.c + 1, causa: __ob.P[contra]?.nome });
      const ehCentral = __cap.pc.saga && tipo === __cap.pc.central && !__cap.centralFeita; if (ehCentral) __cap.centralFeita = true;
      const ini = __cap.pc.saga ? __ob.SG.iniciarCena(tipo, __cap.c + 1, __cap.ctx.outro, ehCentral) : __ob.E.iniciarCena(tipo, __cap.c + 1, __cap.ctx.outro, contra);
      __cap.ctx.objetivoVelho = !!(ini.g && ((ini.g.criadoEm ?? __cap.c + 1) < __cap.c + 1 || (ini.g.tentativas?.length || 0) > 0 || (ini.g.pai && (ini.g.pai.criadoEm ?? __cap.c + 1) < __cap.c + 1))); // v4.61: havia espera (para "finalmente")
      if (!__ob.EXP.semEventoDeCena) __ob.INT_CENA.atual = ini.g?.descricao || tipo; // v4.40 · P06-B-02: as ações da prosa nesta cena têm a intenção da cena
      if (!__ob.EXP.semEventoDeCena) __cap.cenaEv = __ob.NUC.emitir('iniciar_cena', { agente: 'G', local: lugar.nome, paciente: __cap.ctx.outro && __ob.P[__cap.ctx.outro] ? __cap.ctx.outro : undefined }, { intencao: ini.g?.descricao || tipo, fonte: 'plano de cena', testemunhas: (__ob.MW.sit?.presentes || []).filter((x) => __ob.P[x]) }); // v4.25 · BUG-036: a cena existe como evento antes da primeira frase
      if (ini.g && !__ob.EXP.diretorDecide) __ob.AG.deliberarCena('G', __cap.c + 1, tipo, ini.g.descricao); // v4.23 · BUG-023
      __cap.ctx.objCena = ini.g;
      // v4.74 · P07-A-03: o arco da pergunta da cena é decidido agora (a janela de memória pode tirar a tarefa da lista depois):
      // o primeiro objetivo médio ou longo acima da tarefa, ou o que o capítulo persegue quando a tarefa não diz o pai
      const focoCap = (() => { let g = ini.g, n = 0; while (g && g.escala === 'curto' && g.pai && n++ < 20) g = __ob.E.O.porId(g.pai); return g && g.escala !== 'curto' ? g.id : (__cap.pc.saga ? __ob.SG.arco?.gId : __ob.E.foco(__cap.pc.arco)?.id) ?? null; })();
      const qCena = ini.g && !__ob.EXP.semRede ? __ob.RD.abrir(__cap.c + 1, tipo, ini.g.descricao, 'objetivo', ini.g.id, focoCap) : null; __cap.ctx.descartada = null;
      if (ini.orientacao) __cap.frase(ini.orientacao, { tipo: 'orientacao', quem: 'G', objetivo: true }, true);
      const obst = !ini.g ? null : __cap.pc.saga ? __ob.OB.doCatalogo(CATALOGOS.obstaculos.sortear((mt) => (tipo === 'luta') === mt.ativo || __ob.rnd() < 0.25, __ob.rnd), tipo) : __ob.OB.para(tipo, contra && contra !== 'inimigo' ? contra : null);
      __ob.MT.obstaculo(obst, contra && contra !== 'inimigo' ? contra : null); // IM2/IM3: obstáculo passivo × oposição ativa com dono
      __cap.contratoAtual = __ob.NI.abrirContrato(__cap.c + 1, k, tipo, { estado: __cap.estadoNarr(__cap.ctx.outro), local: lugar.nome, instante: { dia: __ob.REL.dia }, participantes: [...__ob.MW.sit.presentes], objetivo: ini.g?.descricao, conflito: obst?.texto || (contra ? __ob.P[contra]?.nome || contra : null), disponiveis: [...__ob.P.G.saber].slice(-5), revelaveis: [...__ob.NI.preps.values()].filter((x) => x.estado === 'aberta' && x.demanda === tipo).map((x) => x.id) });
      const metaCena = __cap.meta;
      if (tipo !== 'luta') __cap.meta = __cap.palavras + alvoK * (0.5 + __ob.rnd() * 0.25);
      (__cap.CENA[tipo] || __cap.CENA.interior)(__cap.ctx.outro || (__cap.ctx.outro = __cap.outroDe(tipo)));
      // v4.83 · P07-G-01: o motivo recorrente do tema, quando a cena comporta e já passou tempo desde o último (o polo segue a crença).
      // Experimento (desligado): no A/B, subiu a nota emocional mas baixou as notas globais
      if (__ob.THM && __ob.EXP.motivoTema) { const mt = __ob.THM.motivo(__cap.c + 1, tipo, __ob.MOT.crenca('G'), __ob.P.G.nome); if (mt && __cap.frase(mt.texto, { tipo: 'interior', quem: 'G', funcao: 'interiorizar', fonte: `tema: motivo ${mt.motivo} (${mt.polo === 'neg' ? 'polo de partida' : 'polo de chegada'})` })) __ob.THM.registrarMotivo(__cap.c + 1, tipo, mt); }
      // v4.86 · P07-F-02: no último capítulo, o que ficou em aberto é registrado e (no máximo dois fios) nomeado, na última cena
      if (__cap.c + 1 === __ob.nCap && !__ob.EXP.semAlternativasPrep && !__ob.FIM_PREP.feito && k === __cap.cenas.length - 1) { __ob.FIM_PREP.feito = true; const ab = __ob.NI.encerrarPreparacoes(__cap.c + 1); let n = 0;
        for (const p of ab) { if (n >= 2) break; const t = __ob.textoFioAberto(p); if (t && __cap.frase(t, { tipo: 'interior', quem: 'G', funcao: 'interiorizar', fonte: `preparação: fio em aberto (${p.tipo})` }, 'medio')) { p.noFim.narrado = __cap.c + 1; n++; } } }
      // v4.85 · P07-F-01: o eco de uma preparação paga, com o que a memória guardou do plantio (experimento ecoPreparacoes)
      if (__ob.PMEM && __ob.EXP.ecoPreparacoes && ['interior', 'pausa', 'viagem'].includes(tipo) && __cap.ctx.ecoCap !== __cap.c + 1) { while (__ob.ecos.length && __cap.c + 1 - __ob.ecos[0].cap > 3) __ob.ecos.shift(); const ec = __ob.ecos[0];
        const fecho = ec && { habilidade: 'Agora era dele.', pista: 'Só agora aquilo fazia sentido.', segredo: `Era mentira: ${ec.extra}.`, promessa: ec.estado === 'quebrada' ? 'E não tinha cumprido.' : 'E tinha cumprido.' }[ec.tipo];
        if (ec && fecho && __cap.frase(`${quandoFoi(ec.dias).replace(/^./, (x) => x.toUpperCase())}, ${ec.oque}. ${fecho}`, { tipo: 'interior', quem: 'G', funcao: 'interiorizar', fonte: `preparação: eco (${ec.tipo}, ${ec.estado})` })) { __ob.ecos.shift(); __cap.ctx.ecoCap = __cap.c + 1; } }
      // v4.84 · P07-G-02: quando um arco do protagonista fecha rimando (ou contrastando) com outro, ele percebe — uma vez, em cena quieta.
      // Experimento (desligado): no A/B, nenhuma nota subiu (nova −0,03 e relevância −0,03, sem significância)
      if (__ob.PAR && __ob.EXP.reflexaoParalelos && ['interior', 'pausa', 'viagem'].includes(tipo)) { const rp = __ob.PAR.reflexao(__cap.c + 1); if (rp && __cap.frase(rp.texto, { tipo: 'interior', quem: 'G', funcao: 'interiorizar', fonte: `paralelo entre arcos: ${rp.par.tipo}` })) __ob.PAR.registrar(__cap.c + 1, rp); }
      // EV: um acontecimento disponível na situação (pré-condições), que pode liberar outros
      if (__ob.DEC) __ob.RNGS.mundo.estadoRng = __ob.hashSem(`${__ob.opcoes.semente ?? 'obra'}|acaso|${__cap.c + 1}|${k}`); // v4.54: o acaso do mundo sorteia da cena
      if (!__ob.EXP.semEventos && tipo !== 'luta' && (__cap.GD ? __cap.GD.plot() : __ob.rnd()) < 0.3) { const ev = __ob.MW.acontecer(__ob.realizarEvento); if (ev && (__cap.frase(ev.texto, { tipo: 'incidente', funcao: 'representar', fonte: 'evento ' + ev.evento, evento: ev.evento }, true) || __ob.DEC)) { /* v4.55: com decisaoSeparada, o incidente decidido acontece mesmo se a frase não passar */ ev.commit(); if (ev.quem && __ob.DEC) __ob.cont.chegadasNarradas = (__ob.cont.chegadasNarradas || 0) + 1; /* v4.56: a chegada é decidida pela cena e narrada pelo incidente */ if (ev.quem && !__cap.ctx.outro) __cap.ctx.outro = ev.quem; } }
      // Labov: avaliação antes do núcleo; Barthes: o núcleo é o desfecho, que muda o mundo e os objetivos
      if (ini.g) {
        if (obst) __cap.frase(obst.texto, { tipo: 'obstaculo', quem: 'G', classe: obst.classe, ativo: obst.ativo }, true);
        if (__ob.rnd() < 0.4 && __cap.frase(__ob.escolher(AVALIACAO, 'aval'), { tipo: 'avaliacao' }, true)) __cap.ctx.avalPend = __cap.frases[__cap.frases.length - 1]; // v4.61: promessa conferida depois do desfecho
        // R5: a crença falsa decide de verdade — com a crença forte, ele recusa a ajuda e vai sozinho (e paga por isso)
        let sozinho = false;
        if (__cap.ctx.outro && ['treino', 'luta', 'investigacao', 'viagem', 'segredo'].includes(tipo) && (__ob.MOT.crenca('G') ?? 0) >= 6 && __ob.rnd() < 0.3) { sozinho = true; const t = __ob.MOT.escolhaPelaCrenca('G', __cap.ref('G')); if (t) __cap.frase(t, { tipo: 'interior', quem: 'G', crenca: __ob.MOT.crenca('G'), escolha: 'sozinho' }, 'medio'); __ob.escolhasPelaCrenca.push({ cap: __cap.c + 1, tipo, crenca: __ob.MOT.crenca('G') }); }
        // OB4: a aposta é dita antes da tentativa
        if (!__ob.EXP.semMetas && (ehCentral || contra || pesoObjetivo(ini.g.pai || ini.g, __cap.c + 1) >= 14) && (__cap.GD ? __cap.GD.plot() : __ob.rnd()) < 0.45) { const ap = __ob.MT.aposta(tipo, __cap.ref('G'), ini.g, __cap.c + 1); __ob.cont.apostasTentadas = (__ob.cont.apostasTentadas || 0) + 1; if (__cap.frase(ap.texto, { tipo: 'aposta', quem: 'G', funcao: 'interiorizar' }, 'medio') || (__ob.DEC && (__cap.frase(ap.texto, { tipo: 'aposta', quem: 'G', funcao: 'interiorizar' }, 'livre'), true))) { ap.registrar(); __cap.ctx.evAposta = __cap.ligarUltima(__ob.emitir('aposta', { agente: 'G' }, { intencao: ini.g.descricao })); } }
        // G5: seleção visível — as duas vias, e a que fica para trás
        if (qCena && tipo !== 'decisao' && (__cap.GD ? __cap.GD.plot() : __ob.rnd()) < 0.75) for (let t2 = 0; t2 < (__ob.DEC ? 1 : 3); t2++) { /* v4.54: com decisaoSeparada, a escolha é sorteada uma vez; só o dizer pode mudar */ const s = __ob.RD.selecao(tipo, __cap.ref('G'), { sozinho, cap: __cap.c + 1 }); if (__cap.frase(s.texto, { tipo: 'selecao', quem: 'G', funcao: 'interiorizar' }, 'medio') || (__ob.DEC && (__cap.frase(s.texto, { tipo: 'selecao', quem: 'G', funcao: 'interiorizar' }, 'livre') || __cap.frase(`${__cap.ref('G')} escolheu ${s.escolhida}, e não ${s.descartada}.`, { tipo: 'selecao', quem: 'G', funcao: 'interiorizar' }, 'livre') || true))) { s.registrar(); __cap.ctx.descartada = s.descartada; __cap.ctx.evSelecao = __cap.ligarUltima(__ob.emitir('escolher', { agente: 'G', escolhida: s.escolhida, descartada: s.descartada }, { intencao: ini.g.descricao })); break; } }
        const r0bonus = __ob.MW.sit.bonusDesfecho || 0;
        __ob.CAUSA_FISICA = { causas: [__cap.ctx.evSelecao, __cap.ctx.evAposta, __cap.ctx.evMover].filter(Boolean), intencao: 'desfecho da cena: ' + (ini.g?.descricao || tipo) }; // o que acontecer ao corpo durante a resolução tem estas causas
        if (__ob.DEC) for (const n of ['enredo', 'saga', 'afeto']) __ob.RNGS['sub:' + n].estadoRng = __ob.hashSem(`${__ob.opcoes.semente ?? 'obra'}|${n}|desfecho|${__cap.c + 1}|${k}`); // v4.52: o desfecho da cena sorteia do zero, sem herdar o que a prosa consumiu
        const r = __cap.pc.saga ? __ob.SG.resolverCena(tipo, ini.g, __cap.c + 1, sozinho ? null : __cap.ctx.outro, sozinho) : __ob.E.resolverCena(tipo, ini.g, __cap.c + 1, sozinho ? null : __cap.ctx.outro, contra, __ob.protegidos);
        __ob.CAUSA_FISICA = null;
        const evNucleo = __ob.emitir('resolver_cena', { agente: 'G', objetivo: ini.g, resultado: r.resultado, paciente: contra && contra !== 'inimigo' ? contra : null }, { causas: [__cap.ctx.evSelecao, __cap.ctx.evAposta, __cap.ctx.evMover], testemunhas: __ob.MW.sit.presentes.filter((x) => x !== 'G'), intencao: ini.g.descricao });
        if (evNucleo && !__ob.EXP.semEventoDeCena) __cap.cenaEv = evNucleo; // daqui em diante as frases realizam o desfecho
        // v4.7 · BUG-032: o ferimento já entrou no núcleo no momento em que aconteceu (antes, só aqui e às vezes nunca)
        __cap.ctx.evSelecao = __cap.ctx.evAposta = null;
        if (r0bonus) __ob.MW.sit.bonusDesfecho = 0;
        if (sozinho && (r.resultado === 'nao' || r.resultado === 'naoEPior')) __ob.MOT.crencaMuda('G', -0.7); // ir sozinho e falhar ensina
        if (obst) { const ro = __ob.OB.resolver(obst, r.resultado, __cap.c + 1); __cap.frase(ro.venceu ? `${__cap.ref('G')} ${ro.texto}.` : cap(ro.texto) + '.', { tipo: 'obstaculo', quem: 'G', classe: obst.classe, vencido: ro.venceu }, true); }
        for (const t of r.textos) __cap.frase(t, { tipo: 'nucleo', quem: 'G', central: true, objetivo: true, resultado: r.resultado, evento: evNucleo }, true);
        // R2/G6: a resolução fecha a pergunta e sempre deixa consequência; uma pendência antiga do mesmo tipo pode fechar aqui (I6)
        if (qCena) {
          __ob.RD.fechar(qCena, r.resultado, __cap.c + 1);
          const bom = r.resultado === 'sim' || r.resultado === 'simMas';
          const pend = bom && __ob.RD.pendenciaPara(tipo, __cap.c + 1); if (pend && (__cap.frase(__ob.RD.textoFechoPendencia(pend), { tipo: 'pendencia', quem: 'G', papel: 'resolvida', funcao: 'expor' }, 'medio') || (__ob.DEC && (__cap.frase(__ob.RD.textoFechoPendencia(pend), { tipo: 'pendencia', quem: 'G', papel: 'resolvida', funcao: 'expor' }, 'livre'), true)))) __ob.RD.fechar(pend, 'resolvida', __cap.c + 1);
          const outroNm = __cap.ctx.outro && __ob.P[__cap.ctx.outro] ? __ob.P[__cap.ctx.outro].nome : null;
          let k2 = null; for (let t2 = 0; t2 < (__ob.DEC ? 1 : 4) && !k2; t2++) { const kk = __ob.RD.consequencia(r.resultado, tipo, __cap.ref('G'), outroNm, { cap: __cap.c + 1, q: qCena, desc: ini.g.descricao }); if (__cap.frase(kk.texto, { tipo: 'consequencia', quem: 'G', papel: kk.papel, funcao: kk.papel === 'custo' ? 'representar' : 'expor' }, 'medio') || (__ob.DEC && (__cap.frase(kk.texto, { tipo: 'consequencia', quem: 'G', papel: kk.papel, funcao: 'expor' }, 'livre'), true))) k2 = kk; }
          if (k2) {
            k2.registrar(); __cap.ligarUltima(__ob.emitir('consequencia', { agente: 'G', papel: k2.papel, resultado: r.resultado }, { causas: [evNucleo], intencao: ini.g.descricao }));
            if (k2.papel === 'recompensa' && __cap.ctx.outro && __ob.P[__cap.ctx.outro]) __ob.mudarRel(__cap.ctx.outro, 'G', 'respeito', 1, __cap.c + 1, 'consequência: ' + tipo);
            if (k2.papel === 'custo') __ob.P.G.energia = Math.max(0, __ob.P.G.energia - 10);
            if (!bom) __ob.RD.pendente(__cap.c + 1, tipo, ini.g.descricao, ini.g.id, focoCap);
            if (!bom && __cap.ctx.descartada && __ob.rnd() < 0.5) __cap.frase(`Talvez ${__cap.ctx.descartada} tivesse sido melhor.`, { tipo: 'interior', quem: 'G', escolha: true, funcao: 'interiorizar' }, 'medio');
          }
        }
        // v4.61 · BUG-027: a avaliação dita antes do desfecho é conferida contra o que aconteceu; promessa falsa sai do texto
        __cap.ctx.resultadoCena = r.resultado;
        if (__cap.ctx.avalPend && !__ob.EXP.retoricaLivre) { const fA = __cap.ctx.avalPend; __cap.ctx.avalPend = null; const rr = fundamentar(fA.texto, { ...__cap.contextoRetorico(), tipoFrase: 'avaliacao' }); if (!rr.ok) { const i = __cap.frases.lastIndexOf(fA); if (i >= 0) { __cap.frases.splice(i, 1); __cap.palavras -= contar(fA.texto); } __cap.RET.avaliacoesRetiradas++; } else { __cap.RET.avaliacoesMantidas++; __cap.RET.verificadas += rr.verificadas.length; } }
        // avaliação do desfecho (Scherer/OCC) → emoção → pensamento com causa; quem estava junto também reage
        const DES = { sim: 0.8, simMas: 0.35, nao: -0.55, naoEPior: -0.9 }[r.resultado] ?? 0;
        const opoSaga = __cap.pc.saga && __ob.SG.livro?.oponente && __ob.P[__ob.SG.livro.oponente] && (tipo === 'luta' || __ob.rnd() < 0.4) ? __ob.SG.livro.oponente : null;
        const causadorMau = opoSaga || (contra && contra !== 'inimigo' ? contra : tipo === 'politica' ? 'X' : tipo === 'proposta' ? 'A' : 'mundo');
        const ajudante = ['alianca', 'conversa', 'pausa', 'cura', 'treino'].includes(tipo) && __cap.ctx.outro ? __cap.ctx.outro : 'self';
        const ev = { desej: DES, importancia: __ob.MOT.pesoDe(ini.g), causador: DES < 0 ? causadorMau : ajudante, controle: { treino: 0.7, investigacao: 0.6, luta: 0.35, politica: 0.3, ameaca: 0.3 }[tipo] ?? 0.5, inesperado: r.resultado === 'naoEPior' ? 0.8 : (obst?.forca === 3 && DES > 0 ? 0.6 : 0.3), justo: DES < 0 ? (tipo === 'politica' ? -0.7 : __ob.P[causadorMau] ? -(__ob.MOT.perfil('G')?.padroes?.justica || 5) / 14 : 0) : (ajudante !== 'self' ? (__ob.MOT.perfil('G')?.padroes?.lealdade || 5) / 20 : 0), esforco: obst?.forca || 1, prevFalha: DES > 0 && (__ob.ultimoPorPai.get(ini.g.pai?.id ?? tipo) === 'ruim'), origem: 'nucleo' };
        __ob.ultimoPorPai.set(ini.g.pai?.id ?? tipo, DES < 0 ? 'ruim' : 'bom');
        const dG = __cap.reagir('G', ev, { causa: DES < 0 && __ob.P[causadorMau] ? __ob.P[causadorMau].nome : null, chance: 0.9 });
        // MN2: o episódio fica na memória de quem viveu (com lugar, companhia, emoção e importância)
        const epi = { oque: ini.g.descricao, resultado: r.resultado, com: __cap.ctx.outro ? [__cap.ctx.outro] : [], emocao: __ob.AF.dominante('G', 0)?.e || null, importancia: Math.min(1, Math.abs(DES) * 0.6 + (__ob.MOT.pesoDe(ini.g) || 0.3) * 0.6) };
        __ob.MW.lembrar('G', epi); if (__cap.ctx.outro && __ob.P[__cap.ctx.outro]) __ob.MW.lembrar(__cap.ctx.outro, { ...epi, com: ['G'] });
        // v4.22 · P04-A-03 (experimento.prospectiva): o que deu errado vira intenção de voltar a isso quando a mesma situação se repetir.
        // A/B com o mesmo avaliador: 8 capítulos neutro (24 obras: nova +0,04, multi −0,01); 40 capítulos, antiga −0,11 e frases repetidas +0,32 pp — não adotado
        if (DES < 0 && __ob.EXP.prospectiva) __ob.MEM.pretender('G', ini.g.descricao, { tema: tipo, pessoa: __cap.ctx.outro || null, prazo: __cap.c + 1 + 20 });
        { const epM = { ...epi, cap: __cap.c + 1, lugar: __ob.local.nome, tema: tipo, evento: evNucleo, pendente: DES < 0 }; __ob.MEM.gravar('G', epM); if (__cap.ctx.outro && __ob.P[__cap.ctx.outro]) __ob.MEM.gravar(__cap.ctx.outro, { ...epM, com: ['G'] }); }
        if (dG && __ob.rnd() < 0.6) __cap.pensarComCausa(dG, r.resultado, ini.g);
        if (__cap.ctx.outro && __ob.P[__cap.ctx.outro] && __ob.rnd() < 0.5) __cap.reagir(__cap.ctx.outro, { sobre: 'G', desej: DES, importancia: 0.6, origem: 'outro' }, { modo: 'mostrada', chance: 0.6 });
        if (contra && __ob.P[contra] && DES > 0) { __ob.AF.sentir({ quem: contra, desej: -DES, importancia: 0.8, causador: 'G', controle: 0.6, cap: __cap.c + 1, causa: 'a derrota' }); const ad = __ob.OB.adaptar(contra); __ob.adaptacoes[contra] = ad.frase; if (__ob.rnd() < 0.5) __cap.reagir(contra, { desej: -0.3, importancia: 0.4, causador: 'G', controle: 0.6, origem: 'oponente' }, { modo: 'mostrada', chance: 0.7 }); }
        // necessidade (N3): ser ajudado e dar certo desafia a crença falsa; ficar sozinho e dar errado a reforça
        if (ajudante !== 'self' && DES > 0) __ob.MOT.crencaMuda('G', -0.5); else if (DES < 0 && !__cap.ctx.outro) __ob.MOT.crencaMuda('G', +0.3);
        __ob.registro.push({ capitulo: __cap.c + 1, entidade: __ob.P.G.nome, componente: 'objetivo da cena', antes: ini.g.descricao, depois: { sim: 'sim', simMas: 'sim, mas', nao: 'não', naoEPior: 'não, e pior' }[r.resultado], causa: tipo });
        // o objetivo da cena termina com a cena (sem narração): não fica aberto para sempre
        if (__ob.E.O.lista.includes(ini.g) && !['concluido', 'frustrado'].includes(ini.g.estado)) __ob.E.O.transicao(ini.g, r.resultado === 'sim' || r.resultado === 'simMas' ? 'concluido' : 'frustrado', __cap.c + 1, 'fim da cena');
        __cap.narrarObjetivos();
        __cap.ctx.resultado = r.resultado;
      }
      __cap.meta = metaCena;
      if (tipo !== 'luta') (__cap.CENA[tipo] || __cap.CENA.interior)(__cap.ctx.outro);
      // sequela: reação → dilema → decisão
      if (ini.g && __ob.rnd() < 0.55) {
        for (const t of __ob.E.sequela(ini.g, __cap.ctx.resultado)) __cap.frase(t, { tipo: 'sequela', quem: 'G', objetivo: true }, true);
        // H7: dilema entre dois objetivos que servem a "seres" diferentes
        if (__ob.rnd() < 0.25) { const dl = __ob.MOT.dilema(__ob.E.O.abertos((g) => g.dono === 'G' && g.escala === 'medio')); if (dl) __cap.frase(dl.texto, { tipo: 'sequela', quem: 'G', dilema: true }, 'medio'); }
      }
      // N3: a crença falsa aparece numa escolha (aceitar ou recusar ajuda)
      if (__cap.ctx.outro && ['treino', 'cura', 'luta', 'alianca'].includes(tipo) && __ob.rnd() < 0.2) { const t = __ob.MOT.escolhaPelaCrenca('G', __cap.ref('G')); if (t) __cap.frase(t, { tipo: 'interior', quem: 'G', crenca: __ob.MOT.crenca('G') }, 'medio'); }
      if (ini.g && __ob.rnd() < 0.4) __cap.frase(__ob.escolher(CODAS, 'coda'), { tipo: 'coda' }, true);
      __cap.ctx.objCena = null;
      const comp = ['interior', 'decisao', 'portal'].includes(tipo) ? null : (__cap.ctx.outro || __cap.outroDe(tipo));
      __cap.encher(() => { const r0 = __ob.rnd(); if (comp && r0 < 0.36) { __cap.falar('G', __ob.escolher(['perguntar', 'brincar', 'provocar'], 'xG'), comp); __cap.falar(comp, __ob.escolher(['responder', 'comentar'], 'xo'), 'G'); } else if (r0 < 0.42 && __ob.AF.dominante('G', 2) && __ob.rnd() < 0.5) __cap.ecoEmocional(); else if (r0 < 0.45 && __ob.P.G.ferido) __cap.doerFerido(); else if (r0 < 0.48) __cap.lembrar(); else if (r0 < 0.52) __cap.sentir(); else if (r0 < 0.65) __cap.acao('G'); else if (r0 < 0.8) __cap.figurante(); else __cap.pensar(__ob.escolher(['meta', 'identidade', 'determinacao', 'poder'], 'ex')); }, 40);
      __ob.AF.decair(0.6); // fim da cena: a emoção baixa
      if (ini.g) for (const x of __ob.MW.sit.presentes) if (x !== 'G') for (const f of __ob.E.assuntos()) { if (__ob.DEC && (__cap.sabe(x, f) || __cap.PAUTA?.fatos.some((y) => y.para === x && y.fato === f[1]))) continue; /* v4.54: o que a pauta vai contar, ou já contou, não vira "viu" */ __cap.ensinar(x, f[1], 'viu'); } // P4: testemunhas — quem estava na cena viu
    }
    __cap.fecharContratoAtual();
    if ((__ob.E.mundo.pistas || 0) > __cap.pistasAoAbrir) { __cap.garantirMisterio(); for (let kp = __cap.pistasAoAbrir; kp < __ob.E.mundo.pistas; kp++) __ob.NI.pista('mandante', kp, __cap.c + 1); if (__ob.E.mundo.pistas >= PISTAS.length) __ob.revelarMandante(__cap.c + 1, __cap.frase, __ob.escolher); }
    // fecho: se faltou chegar ao alvo, uma cena curta de reflexão à noite
    if (__cap.palavras < __ob.alvoPalavras) {
      __cap.frases.push({ texto: '◇◇◇', tipo: 'quebra', funcao: 'estruturar', cena: 'fecho' });
      __cap.ctx.ultimo = null; __cap.ctx.tema = 'futuro';
      __cap.frase(`${__ob.escolher(['Naquela noite', 'Mais tarde', 'Quando a casa enfim dormiu', 'Já deitado', 'Perto da meia-noite'], 'fecho' + __cap.c)}, ${__cap.ref('G')} ficou um tempo olhando o escuro.`, { tipo: 'transicao', cena: 'fecho' }, true);
      __cap.meta = __ob.alvoPalavras;
      const p0 = __cap.palavras;
      __cap.encher(() => { const r0 = __ob.rnd(); if (r0 < 0.5) __cap.pensar(__ob.escolher(['meta', 'identidade', 'determinacao', 'poder', 'medo'], 'fx')); else if (r0 < 0.75) __cap.sentir(); else __cap.acao('G'); }, __ob.EXP.preenchimentoAntigo ? 160 : 30);
      __ob.cont.palavrasDeFecho = (__ob.cont.palavrasDeFecho || 0) + (__cap.palavras - p0);
      // último recurso: frouxo (aceita alguma repetição) para não deixar o capítulo curto
      let n = 0;
      const medio = { aceita: (t) => __cap.checar(t, 'medio'), amb: __ob.local.amb, props: __cap.ctx.props };
      while (__ob.EXP.preenchimentoAntigo && __cap.palavras < __ob.alvoPalavras && n++ < 900) { const s = __cap.ref('G'); const r0 = __cap.sortearFuncao(); __cap.frase(r0 < 0.4 ? __ob.G.pensar(s, __ob.escolher(['futuro', 'poder', 'cla', 'perigo', 'amizade'], 'fz'), medio) : r0 < 0.7 ? __ob.G.descrever(__ob.local.amb, medio) : __ob.G.agir(r0 < 0.85 ? s : __ob.escolher(__ob.FIGURANTES[__ob.local.amb[0]] || ['alguém'], 'fig'), __ob.local.amb, medio), { tipo: r0 < 0.4 ? 'interior' : r0 < 0.7 ? 'descricao' : 'acao', quem: 'G' }, n < 600 ? 'medio' : true); }
    }
    // garantia de tamanho: nunca entrega capítulo abaixo do alvo
    __cap.g0 = 0;
    // v2.6 · 4.8: o laço que aceitava qualquer frase para bater a meta só roda no modo antigo
    while (__ob.EXP.preenchimentoAntigo && __cap.palavras < __ob.alvoPalavras && __cap.g0++ < 3000) { const s0 = __cap.ref('G'); const r0 = __cap.sortearFuncao(0.35); const base = { aceita: () => true, amb: __ob.local.amb, props: __cap.ctx.props }; __cap.frase(r0 < 0.35 ? __ob.G.pensar(s0, __ob.escolher(['futuro', 'poder', 'cla', 'perigo', 'amizade'], 'fz2'), base) : r0 < 0.7 ? __ob.G.descrever(__ob.local.amb, base) : __ob.G.agir(s0, __ob.local.amb, base), { tipo: r0 < 0.35 ? 'interior' : r0 < 0.7 ? 'descricao' : 'acao', quem: 'G' }, true); }
    // S4: prenúncio — o gerador sabe que o próximo capítulo tem confronto e deixa um aviso
    __cap.proxLuta = __cap.pc.saga ? __ob.SG.proximoPasso?.()?.op === 'enfrentar' : __ob.plano[__cap.c + 1]?.central === 'luta';
    __cap.fecharRoteiro();
    if (__cap.proxLuta && __cap.c + 1 < __ob.nCap && __ob.rnd() < 0.7 && !__ob.EXP.semPrenuncio) { if (__cap.frase(__ob.escolher(['Alguma coisa no ar dizia que a calma não ia durar.', 'Ele dormiu mal, com a sensação de que o dia seguinte ia cobrar caro.', 'Lá fora, tudo parecia quieto demais.', 'Naquela noite, até o silêncio parecia esperar alguma coisa.'], 'pren'), { tipo: 'interior', quem: 'G', funcao: 'expor', fonte: 'prenúncio do próximo capítulo' }, true)) (__ob.cont.prenuncios++, __ob.NI.preparar({ tipo: 'profecia', chave: 'pren:' + (__cap.c + 1), origem: `prenúncio no cap. ${__cap.c + 1}`, descricao: 'confronto anunciado', relevancia: 0.6, janela: [__cap.c + 2, __cap.c + 2], recuperacao: fabricar(__ob.FAB, 'recPrenuncio', __cap.c) })); }
    if (__ob.opcoes.fechar && __cap.c === __ob.nCap - 1) { __cap.frases.push({ texto: '◇◇◇', tipo: 'quebra', funcao: 'estruturar', cena: 'desfecho' }); for (const t of __ob.desfechoFinal()) __cap.frases.push({ texto: t, tipo: 'desfecho', quem: 'G', funcao: 'expor', fonte: 'desfecho da obra', pov: 'G', central: true }); } // v4.0 · história completa
    if (__cap.frases[0]?.tipo === 'quebra') __cap.frases.shift();
    __cap.titulo = `Capítulo ${__cap.c + 1} — ${__ob.opcoes.fechar && __cap.c === __ob.nCap - 1 ? 'O que ficou' : __cap.pc.titulo}`;
    if (__ob.VOC.ativo) { __cap.titulo = __ob.VOC.adaptar(__cap.titulo); for (const f of __cap.frases) if (!f.semVoc) f.texto = __ob.VOC.adaptar(f.texto); } // v4.0: vocabulário do universo
    __cap.texto = [__cap.titulo, '', ...paragrafos(__cap.frases)].join('\n');
    __cap.marcar('escrita');
    { // Fase 7: críticos do capítulo, revisão em passagens e pontuação multidimensional
      __ob.GC.atualizar();
      const estCrit = { sabeFato: (quem, fato) => quem === 'G' || ['A2', 'A', 'X'].includes(quem) || !!__ob.saberes[fato]?.has(quem), causal: __ob.GC.doCapitulo(__cap.c + 1), eventosCap: __ob.NUC.eventosDoCapitulo(__cap.c + 1), misterios: __ob.NI.misterios.map((m) => ({ pergunta: m.pergunta, revelacaoFinal: m.revelacaoFinal, textoVerdade: m.id === 'mandante' ? __ob.VOC.adaptar(__ob.SEGREDOS[0].texto) : null })), tracos: Object.fromEntries(Object.keys(__ob.AG.A).map((k) => [k, __ob.AG.A[k].tracos])), contratosCap: __ob.NI.contratos.filter((x) => x.cap === __cap.c + 1), mortosAntes: __cap.mortosNoInicio, controle: null, narrador: __ob.NARRADOR, ausentesSemReparo: (__ob.cont.falasDeAusentesSemReparo || 0) - __cap.ausentes0, pendenciasVencidas: __ob.RD.vencidas(__cap.c + 1).length, abandonadas: [...__ob.NI.preps.values()].filter((x) => x.estado === 'abandonada' && x.resolvida === __cap.c + 1).length, misteriosInconsistentes: __ob.NI.misterios.filter((m) => m.revelacaoFinal?.cap === __cap.c + 1 && m.consistente === false).length };
      const montar = (fs) => [__cap.titulo, '', ...paragrafos(fs)].join('\n');
      const capC = { numero: __cap.c + 1, titulo: __cap.titulo, plano: __cap.pc.cenas, frases: __cap.frases, texto: __cap.texto };
      let pont;
      if (!__ob.EXP.semCritica && !__ob.EXP.semRevisao) {
        const estourou = __ob.LIM.msPorCapitulo && Date.now() - __ob.OBS.t0Cap > __ob.LIM.msPorCapitulo; if (estourou) __ob.OBS.orcamentoEstourado++;
        const revisar = (nv) => revisarCapitulo(capC, { est: estCrit, montar, P: __ob.P, maxRodadas: estourou || nv >= 2 ? 0 : Math.max(0, __ob.LIM.rodadasRevisao - nv), lexicografica: __ob.EXP.revisaoLexicografica !== false, /* P11-C-01: A/B neutro (texto idêntico em 48 obras) */ evitar: __ob.EXP.semSaturacao ? null : __cap.saturada, eventoDe: (id) => { const e = __ob.NUC.eventoPorId(id); return e ? { tipo: e.tipo, objetoNome: e.papeis?.objeto ? __ob.NUC.entidadePorId?.(e.papeis.objeto)?.nome : undefined } : null; } });
        const rv = __ob.ORC ? __ob.ORC.medir('revisao', __cap.c + 1, revisar) : revisar(0); /* v5.27 · P15-D-01 */
        { const R = (__ob.CRIT.revisao.reconciliados ||= { mantida: 0, removida: 0, desfeita: 0, conferida: 0, perdidos: 0 }); for (const x of rv.reconciliados) R[x.acao] = (R[x.acao] || 0) + 1; R.perdidos += rv.eventosPerdidos.length; } // v4.58 · BUG-020
        __cap.frases.splice(0, __cap.frases.length, ...rv.frases); if (!__ob.EXP.semSaturacao) for (const f of __cap.frases) if (f.revisao && f.texto) __cap.marcarSaturacao(f.texto); __cap.texto = rv.texto; /* v5.2: a explicação da falsa pista que a revisão tirou deixa de contar como narrada */ for (const mx of __ob.NI.misterios) for (const ex of mx.explicacoes || []) if (ex.narrada === __cap.c + 1 && ex.textoNarrado && !__cap.texto.includes(ex.textoNarrado.slice(0, 40))) { ex.narrada = null; __ob.cont.explicacoesTiradasNaRevisao = (__ob.cont.explicacoesTiradasNaRevisao || 0) + 1; } __cap.palavras = __cap.frases.reduce((a, f) => a + (f.tipo === 'quebra' ? 0 : contar(f.texto)), 0);
        for (const e of rv.edicoes) { const k = e.revertida ? 'revertidas' : e.passo; __ob.CRIT.revisao.edicoes[k] = (__ob.CRIT.revisao.edicoes[k] || 0) + 1; if (!e.revertida) __ob.CRIT.revisao.porCodigo[e.codigo] = (__ob.CRIT.revisao.porCodigo[e.codigo] || 0) + 1; }
        __ob.CRIT.revisao.rodadas += rv.rodadas; if (rv.convergiu) __ob.CRIT.revisao.convergiu++; __ob.CRIT.revisao.palavrasRemovidas += rv.palavrasRemovidas;
        pont = pontuarCapitulo({ ...capC, frases: __cap.frases, texto: __cap.texto }, { est: estCrit, pesos: __ob.PESOS_CRIT });
        __ob.CRIT.capitulos.push({ cap: __cap.c + 1, total: pont.total, antes: rv.antes.total, duras: pont.duras, teto: pont.teto, motivoTeto: pont.motivoTeto, dimensoes: Object.fromEntries(Object.entries(pont.dimensoes).map(([d, v]) => [d, v.nota])), motivos: Object.fromEntries(Object.entries(pont.dimensoes).map(([d, v]) => [d, v.motivos])), criticas: resumirCriticas(pont.ocorrencias, __cap.palavras), edicoes: rv.edicoes.length });
      } else { pont = pontuarCapitulo(capC, { est: estCrit, pesos: __ob.PESOS_CRIT }); __ob.CRIT.capitulos.push({ cap: __cap.c + 1, total: pont.total, antes: pont.total, duras: pont.duras, teto: pont.teto, dimensoes: Object.fromEntries(Object.entries(pont.dimensoes).map(([d, v]) => [d, v.nota])), criticas: resumirCriticas(pont.ocorrencias, __cap.palavras), edicoes: 0 }); }
    }
    __cap.marcar('revisao');
    // Z2: memória limitada — frases mais velhas que a janela saem do mapa (não podem mais ser barradas mesmo)
    for (const [t, cc] of __ob.usadas) if (__cap.c - cc >= __ob.JANELA) __ob.usadas.delete(t);
    { const pc0 = __ob.plano[__cap.c]; // v4.29 · P15-F-01: o que o rastreio precisa do plano (arco, cenas, decisão) fica por capítulo; com janela, o antigo vai para o frio
      if (pc0) __ob.RASTRO.set(__cap.c + 1, { arco: pc0.arco ?? null, titulo: pc0.titulo, central: pc0.central, cenas: [...(__ob.capitulos[__ob.capitulos.length - 1]?.plano || pc0.cenas || [])], decisao: pc0.decisaoArco || { decisor: 'plano do universo (capítulo fixo ou da saga)' } });
      if (__ob.FRIO && __ob.JANELA_MEM) for (const k of [...__ob.RASTRO.keys()]) if (k <= __cap.c + 1 - __ob.JANELA_MEM) { __ob.FRIO.gravar('rastro', String(k), __ob.RASTRO.get(k)); __ob.RASTRO.delete(k); } }
    if (!__ob.EXP.planoQuente && __cap.c >= 2) __ob.plano[__cap.c - 2] = null; // v4.18 · BUG-031-05: o plano de capítulos passados não é mais lido (o capítulo guarda as cenas)
    if (!__ob.EXP.usoMoldeEterno && (__cap.c + 1) % (__ob.EXP.geracaoMolde ?? __ob.GERACAO_MOLDE) === 0) { __ob.usoMoldeVelho.clear(); for (const [k, v] of __ob.usoMolde) __ob.usoMoldeVelho.set(k, v); __ob.usoMolde.clear(); }
    __cap.necessidade = +(['B2', 'B', 'M'].reduce((a0, x) => a0 + (__ob.P.G.rel[x]?.confianca || 0), 0) / 3).toFixed(2);
    { /* v5.38 · P09-B-03: quanto da ação saiu da gramática, e se algum molde decidiu um fato (evento criado pela própria frase) */
      const acoes = __cap.frases.filter((f) => f.tipo === 'acao'); const gram = acoes.filter((f) => f.sintaxe).length; const moldesFato = __cap.frases.filter((f) => f.tipo === 'acao' && !f.sintaxe && f.evOrigem === 'propria');
      __ob.LING.porCap.push({ cap: __cap.c + 1, acoes: acoes.length, gramatica: gram, proporcao: acoes.length ? +(gram / acoes.length).toFixed(3) : 0, moldesQueDecidemFato: moldesFato.length }); if (__ob.LING.porCap.length > 200) __ob.LING.porCap.shift();
      for (const f of moldesFato) if (__ob.LING.moldesFato.length < 10) __ob.LING.moldesFato.push({ cap: __cap.c + 1, texto: f.texto, fonte: f.fonte ?? null }); __ob.LING.totAcoes += acoes.length; __ob.LING.totGram += gram; __ob.LING.totMoldesFato += moldesFato.length; }
    __ob.capitulos.push({ ...(__ob.EXP.eventoAntes ? { elipticos: __cap.elipticos, coberturaPorCena: coberturaDeEventos({ frases: __cap.frases, elipticos: __cap.elipticos }) } : {}), ...(__ob.DEC ? { roteiro: __cap.roteiroLog } : {}), necessidade: __cap.necessidade, arco: __cap.pc.arco || null, numero: __cap.c + 1, titulo: __cap.titulo, plano: __cap.pc.cenas, central: __cap.pc.central, propp: [...new Set(__cap.pc.cenas.map((t) => PROPP[t]).filter(Boolean))], frases: __cap.frases, palavras: __cap.palavras, texto: __cap.texto });
    __ob.sincObjetivos(__ob.E.O); { const obs = __ob.ARC.observar(__cap.c + 1, __ob.E.O, { questoes: __ob.RD.questoes, focoId: (__cap.pc.saga ? __ob.SG.arco?.gId : __ob.E.foco(__cap.pc.arco)?.id) ?? null }); if (!__ob.EXP.abandonoPorPrazo) for (const f of obs.fechadas) __ob.RD.fechar(__ob.RD.questoes.find((q) => q.id === f.questao), f.desfecho, __cap.c + 1); } __ob.PAR?.observar(__cap.c + 1, __ob.ARC.exportarArcos()); /* MN-L07: o mesmo que exportar().arcos */ /* v4.74 · P07-A-03: o desfecho do arco responde as perguntas dele; v4.84 · P07-G-02: pares de arcos */ __ob.MEM.consolidar(__cap.c + 1);
}
