/**
 * Motor narrativo — v5.47 · P15-A-01: obra-capitulo-06 — parte de gerarObra (obra.js), movida para um módulo próprio.
 * Responsabilidade: v4.85 · P07-F-01: preparação que deixou de estar aberta procura o plantio na memória e resolve a pendência; v2.6 · 4.7: as estatísticas guardam um resumo mínimo de cada frase ANTES do modo leve descartar os; v4.3/v4.4 · BUG-031: janela de memória — o que pertence a capítulos anteriores aos N últimos s.
 * Contrato: recebe o contexto da obra (__ob) e o do capítulo (__cap) e só lê e escreve os campos
 * listados em CONTRATO. Gerado por codemod; o comportamento é o mesmo de antes (texto idêntico pelos hashes).
 */
import { VERSAO_SALVO, anotarFrases, deliberarFuncoes, fabricar, funcaoDe, hashTexto, leitorDoCapitulo } from './obra-base.js';
export const CONTRATO = Object.freeze({"responsabilidade":"v4.85 · P07-F-01: preparação que deixou de estar aberta procura o plantio na memória e resolve a pendência; v2.6 · 4.7: as estatísticas guardam um resumo mínimo de cada frase ANTES do modo leve descartar os; v4.3/v4.4 · BUG-031: janela de memória — o que pertence a capítulos anteriores aos N últimos s","modulo":"obra-capitulo-06","funcoes":["capitulo7","capitulo8"],"obra":["$VERSAO_CHECKPOINT","$idxLote","AG","ARC","ARM","C0","COL","DIM","DIRETOR","E","EXP","FAB","FIM_PREP","FRIO","GC","HASHES","JANELA_MEM","LI","LIM","MW","NARR","NI","NUC","OBS","P","PMEM","PN","RD","SG","arquivadosAte","auditarFontes","capitulos","compactarAte","diaAgora","ecos","gravarArm","idDeEnt","nCap","opcoes","pad","plantarPrep","resumoFrases"],"capitulo":["c","frases","idxEvCap","marcar","pc"]});
export const CAMADA = 'execucao'; // MN-A06

export function capitulo7(__ob, __cap) { // Fase 3: consolidação estruturada do capítulo (índice para os eventos)
    { // Fase 5: ritmo medido, promessas no registro de preparações, estado do leitor, revisão das janelas
      const cc = __ob.capitulos[__ob.capitulos.length - 1];
      __ob.NI.medir(cc, { eventos: __ob.NUC.eventosDoCapitulo(__cap.c + 1), questoesAbertas: __ob.RD.questoes.filter((q) => !q.desfecho).length, questoesFechadas: __ob.RD.questoes.filter((q) => q.fechou === __cap.c + 1).length, novos: __cap.frases.filter((f) => f.tipo === 'exposicao').length });
      { // v4.75 · P07-B-01: as 28 dimensões, de eventos e discurso (contexto: perguntas, arcos, mistérios, preparações, prazos)
        const cap = __cap.c + 1; const AC = __ob.ARC.doCapitulo(cap); const PESO = { volume: 1.5, arco: 1, subarco: 0.6 };
        const Q = { abertasPeso: 0, abertas: 0, abertasTotal: 0, respondidas: 0, perdidas: 0, respondidasAntigas: 0 };
        for (const q of __ob.RD.questoes) {
          if (!q.desfecho) { Q.abertasTotal++; Q.abertasPeso += q.arco && AC.niveis[q.arco] ? PESO[AC.niveis[q.arco]] || 0.6 : 0.4; if (q.cap === cap) Q.abertas++; }
          else if (q.fechou === cap) { if (q.desfecho === 'abandonada' || q.desfecho === 'perdida') Q.perdidas++; else { Q.respondidas++; if (q.cap < cap) Q.respondidasAntigas++; } }
        }
        const MI = __ob.NI.misterios || []; const PR = [...(__ob.NI.preps?.values?.() || [])];
        const focoId = (__cap.pc.saga ? __ob.SG.arco?.gId : __ob.E.foco(__cap.pc.arco)?.id) ?? null;
        const arcoDe = (e) => { const ch = __ob.NUC.entidadePorId(e.papeis?.objetivo)?.chave; if (!ch || !String(ch).startsWith('obj_')) return null; let g = __ob.E.O.porId(String(ch).slice(4)), n = 0; while (g && g.escala === 'curto' && g.pai && n++ < 20) g = __ob.E.O.porId(g.pai); return g && g.escala !== 'curto' ? g.id : focoId; }; // tarefa sem pai: o arco que o capítulo persegue
        const objetivoDe = (e) => { const ch = __ob.NUC.entidadePorId(e.papeis?.objetivo)?.chave; return ch && String(ch).startsWith('obj_') ? String(ch).slice(4) : null; };
        const INFO = __ob.LI.observar(cap, { eventos: __ob.NUC.eventosDoCapitulo(cap) || [], arcoDe, objetivoDe, arcos: __ob.ARC.resumoAtivos(), misterios: MI, questoes: __ob.RD.questoes });
        { // v4.81 · P07-E-01: perguntas narrativas; a parada é escalada (prioridade + cena pedida) ou, se pequena e já escalada, resolvida
          const narr = new Set((cc.frases || []).flatMap((f) => [...(f.ev || []), ...(f.evento ? [f.evento] : [])]));
          const atores = [...new Set((__ob.NUC.eventosDoCapitulo(cap) || []).filter((e) => narr.has(e.id) && !['iniciar_cena', 'viver_fora_de_cena', 'agir_fora_de_cena'].includes(e.tipo)).map((e) => __ob.idDeEnt(e.agente)).filter(Boolean), ...(cc.frases || []).filter((f) => f.quem && __ob.P[f.quem] && ['fala', 'acao', 'nucleo', 'obstaculo', 'interferencia', 'pressao'].includes(f.tipo)).map((f) => f.quem))];
          const R = __ob.PN.observar(cap, { arcos: __ob.ARC.paraPerguntas(cap), objetivo: (id) => __ob.E.O.porId(id), previsao: (a) => __ob.LI.preverArco(a), misterios: MI, questoes: __ob.RD.questoes, nomeDe: (x) => __ob.P[x]?.nome ?? x, atores, protagonista: 'G' });
          if (!__ob.EXP.semGestaoPerguntas) for (const ac of R.acoes) {
            const g = ac.objetivo ? __ob.E.O.porId(ac.objetivo) : null;
            if (ac.tipo === 'escalar') { if (g) g.prioridade = +((g.prioridade || 0) + 1.5).toFixed(2); __ob.NI.demandar(ac.cena, 'pergunta parada: ' + ac.pergunta, cap + 2, { peso: 0.5, ...(!ac.objetivo && ac.dono && __ob.P[ac.dono] ? { outro: ac.dono } : {}) }); }
            else if (ac.tipo === 'resolver' && g && !['concluido', 'frustrado', 'abandonado', 'impossivel', 'cumpridoPorOutro', 'substituido'].includes(g.estado)) { const t = __ob.E.O.transicao(g, 'abandonado', cap, 'deixou de importar'); if (t) __ob.E.registrar(t); }
          }
        }
        const SEG = __ob.ARC.faseParaRitmo(cap); // o arco que a história seguia quando o capítulo foi planejado
        __ob.DIM.medirCapitulo(cap, { frases: cc.frases || [], eventos: __ob.NUC.eventosDoCapitulo(cap) || [], palavras: cc.palavras, arcosMovidos: AC.movidos, seguido: SEG, cenasPlano: cc.plano || [], ctx: {
          arcos: AC, questoes: Q, prazosProximos: __ob.E.O.lista.filter((g) => g.escala !== 'curto' && g.prazo != null && !['concluido', 'frustrado', 'abandonado', 'impossivel', 'cumpridoPorOutro', 'substituido'].includes(g.estado) && g.prazo - cap >= 0 && g.prazo - cap <= 2).length,
          misteriosAbertos: MI.filter((m) => !m.revelacaoFinal).length, misteriosComPista: MI.filter((m) => !m.revelacaoFinal && m.pistasVerdadeiras.some((x) => x.narrada)).length,
          pistas: MI.reduce((a, m) => a + m.pistasVerdadeiras.filter((x) => x.narrada === cap).length, 0), revelados: MI.filter((m) => m.revelacaoFinal?.cap === cap).length, reveladosConsistentes: MI.filter((m) => m.revelacaoFinal?.cap === cap && m.consistente).length,
          preparadas: PR.filter((x) => x.criada === cap).length, pagas: PR.filter((x) => x.resolvida === cap && x.estado !== 'abandonada').length,
          informacao: INFO, surpresaCena: (i) => __ob.LI.porCena(INFO, i),
          apresentadosTotal: __ob.NI.leitor?.apresentados?.size ?? 0, focoMoveu: !!focoId && AC.movidos.includes('arco:' + focoId) } });
      }
      for (const g of __ob.E.O.lista) if (g.tipo === 'promessa' && !__ob.NI.preps.has('prom:' + g.id)) __ob.plantarPrep(__ob.NI.preparar({ tipo: 'promessa', chave: 'prom:' + g.id, origem: `promessa a ${g.paraNome || g.para}`, descricao: g.descricao, relevancia: 0.7, janela: [g.criadoEm, (g.prazo ?? g.criadoEm + 4) + 1], resolucoes: ['cumprida', 'quebrada'], demanda: 'conversa', outro: g.para, recuperacao: fabricar(__ob.FAB, 'recPromessa', g) }), `${__ob.P.G.nome} tinha prometido ${g.descricao}`, g.criadoEm);
      for (const f of __cap.frases) __ob.NI.lerFrase(f, __cap.c + 1);
      __ob.NI.leitor.expectativas = new Set([...__ob.NI.preps.values()].filter((x) => x.estado === 'aberta').map((x) => x.chave));
      __ob.NI.revisarPreparacoes(__cap.c + 1); __ob.GC.atualizar();
      if (__cap.c + 1 === __ob.nCap && !__ob.EXP.semAlternativasPrep && !__ob.FIM_PREP.feito) { __ob.FIM_PREP.feito = true; __ob.NI.encerrarPreparacoes(__cap.c + 1); } // sem cena quieta no fim: registra sem nomear
      // v4.85 · P07-F-01: preparação que deixou de estar aberta procura o plantio na memória e resolve a pendência; a paga
      // com relevância vira um eco possível (narrado só no experimento ecoPreparacoes)
      if (__ob.PMEM) for (const p of __ob.NI.preps.values()) { if (!p.memoria || p.memoria.fim != null || p.estado === 'aberta') continue; const m = __ob.PMEM.pagar(p, __cap.c + 1); p.memoria.fim = __cap.c + 1; if (m) { p.memoria.via = m.via; p.memoria.idade = m.idade; if (p.relevancia >= 0.5 && ['paga', 'revelada', 'cumprida', 'quebrada'].includes(p.estado)) { __ob.ecos.push({ cap: __cap.c + 1, tipo: p.tipo, estado: p.estado, oque: m.ep.oque, dias: m.ep.dia != null ? __ob.diaAgora() - m.ep.dia : null, extra: p.descricao }); if (__ob.ecos.length > 8) __ob.ecos.shift(); } } }
    }
    __cap.marcar('fecho');
    if (__ob.opcoes.auditarFontes) __ob.auditarFontes(__cap.c + 1);
    { const ult0 = __ob.capitulos[__ob.capitulos.length - 1]; // v4.29 · P15-F-02
      // só quem agiu ou pretendia algo neste capítulo (o elenco cresce com figurantes; o retrato não pode crescer junto)
      const agiram = new Set(__ob.NUC.eventosDoCapitulo(__cap.c + 1).map((e) => String(__ob.NUC.entidadePorId(e.agente)?.chave || '').replace(/^pers:/, '')));
      const ativosCap = Object.keys(__ob.P).filter((id) => __ob.AG.A[id] && (id === 'G' || agiram.has(id) || (__ob.AG.A[id].bdi || []).some((x) => x.cap === __cap.c + 1))).slice(0, 12); // retrato do capítulo para o inspetor (mundo no fim dele, agentes, candidatos)
      const ins = { cap: __cap.c + 1, titulo: ult0.titulo, mundo: __ob.NUC.retrato(ativosCap), agentes: ativosCap.map((id) => { const a = __ob.AG.A[id]; return { id, nome: __ob.P[id].nome, intencao: a.intencao?.descricao || null, plano: [...(a.intencao?.plano || [])].slice(0, 4), ciclos: (a.bdi || []).filter((x) => x.cap === __cap.c + 1).map((x) => ({ intencao: x.intencao || null, acao: x.acao || null, observacao: x.observacao || null })) }; }),
        candidatos: { aceitas: (ult0.frases || []).length, recusadas: __ob.OBS.rejCap?.n || 0, porMotivo: { ...(__ob.OBS.rejCap?.porMotivo || {}) }, amostra: [...(__ob.OBS.rejCap?.amostra || [])] } };
      __ob.OBS.inspetor.push(ins); if (__ob.FRIO && __ob.JANELA_MEM) __ob.FRIO.gravar('inspetor', String(__cap.c + 1), ins); if (__ob.OBS.inspetor.length > 12) __ob.OBS.inspetor.shift(); __ob.OBS.rejCap = null; }
    if (__ob.opcoes.aoEventosDoCapitulo) { __ob.$idxLote ??= __ob.opcoes.indiceEventosInicial ?? (__ob.C0 ? __cap.idxEvCap : 0); /* obra nova: desde o primeiro evento, inclusive os da preparação */ const evs = __ob.NUC.eventosDesde(__ob.$idxLote); __ob.$idxLote = __ob.NUC.totalEventos(); __ob.opcoes.aoEventosDoCapitulo(__cap.c + 1, evs); } // MN-B04: eventos confirmados desde o capítulo anterior, na ordem de emissão
    { const ult = __ob.capitulos[__ob.capitulos.length - 1]; __ob.HASHES.push(hashTexto(ult.texto)); __ob.OBS.porCapitulo.push({ cap: __cap.c + 1, ms: Date.now() - __ob.OBS.t0Cap, palavras: ult.palavras, eventos: __ob.NUC.totalEventos() - __cap.idxEvCap });
      if ((__cap.c + 1) % 25 === 0 && typeof process !== 'undefined' && process.memoryUsage) __ob.OBS.memoriaMB.push({ cap: __cap.c + 1, heapMB: Math.round(process.memoryUsage().heapUsed / 1e6) });
      __ob.COL.decidir(__cap.c + 1, { presentes: [...(__ob.MW.sit.presentes || [])] }); /* P18-H-01: os coletivos decidem antes do retrato do capítulo (o salvo inclui as decisões) */
      if (__ob.LIM.snapshotACada && (__cap.c + 1) % __ob.LIM.snapshotACada === 0 && (__ob.opcoes.aoSnapshot || __ob.ARM)) { __ob.OBS.snapshots++; const salvoLeve = ({ tipo: 'motor-narrativo/obra', versaoSalvo: VERSAO_SALVO, versaoMotor: __ob.$VERSAO_CHECKPOINT, salvoEm: null, leve: true, opcoes: JSON.parse(JSON.stringify(Object.fromEntries(Object.entries(__ob.opcoes).filter(([k, v]) => typeof v !== 'function' && !['armazenamento', 'modeloLinguagem', 'retomar', 'controle', '_ecoCheckpoint', 'frio'].includes(k) && !(v && typeof v === 'object' && typeof v.pontuar === 'function'))))), capitulosPlanejados: __ob.nCap, capitulosGerados: __cap.c + 1, hashes: [...__ob.HASHES], capitulos: [] }); __ob.opcoes.aoSnapshot?.(salvoLeve); if (__ob.ARM) { __ob.gravarArm('salvos', __ob.pad(__cap.c + 1), salvoLeve); __ob.gravarArm('nucleo', __ob.pad(__cap.c + 1), __ob.NUC.exportarEstado()); } } }
    if (__ob.opcoes.anotar) { const ult = __ob.capitulos[__ob.capitulos.length - 1]; /* v5.44 · P18-J-02: anotação frase a frase (opcional; não muda o texto) */
      ult.anotacoes = anotarFrases(ult.frases || [], { eventoPorId: (id) => __ob.NUC.eventoPorId(id), nomeDe: (x) => __ob.NUC.entidadePorId?.(x)?.nome || __ob.P[x]?.nome || x, acoes: __ob.AG.acoesDoCapitulo(__cap.c + 1), intencaoDe: (q) => __ob.AG.A[q]?.intencao?.descricao || null, cadeiaDe: (q, acao) => __ob.AG.cadeiaDaIntencao(q, acao) }); }
}

export function capitulo8(__ob, __cap) {
    if (__ob.LIM.capitulosEmMemoria) for (let k = __ob.arquivadosAte; k < __ob.capitulos.length - __ob.LIM.capitulosEmMemoria; k++, __ob.arquivadosAte = k) { const x = __ob.capitulos[k]; if (x.arquivado) continue; __ob.opcoes.arquivar?.({ numero: x.numero, titulo: x.titulo, texto: x.texto, frases: x.frases, palavras: x.palavras }); const pg = __ob.gravarArm('capitulos', __ob.pad(x.numero), { numero: x.numero, titulo: x.titulo, texto: x.texto, frases: x.frases, palavras: x.palavras, hash: __ob.HASHES[k] }); x.hash = __ob.HASHES[k]; x.resumo = x.texto.slice(x.titulo.length + 1, x.titulo.length + 241).trim(); x.arquivado = true; __ob.OBS.arquivados++; if (pg && !__ob.opcoes.arquivar && !__ob.opcoes.efemero) { x.pendente = true; pg.then((ok) => { if (ok) { x.texto = ''; x.frases = []; delete x.pendente; } }); } else { x.texto = ''; x.frases = []; } } /* MN-B06: só armazenamento como destino: a página sai da memória depois que a escrita confirma; se falhar, o texto fica */ // v4.0 · paginação
    // Z2: modo leve (obras muito longas): depois de entregue, o capítulo guarda só o texto e as frases de núcleo
    // v2.6 · 4.7: as estatísticas guardam um resumo mínimo de cada frase ANTES do modo leve descartar os metadados
    for (const f of __ob.capitulos[__ob.capitulos.length - 1].frases) { const R = __ob.resumoFrases; const fn = f.funcao || funcaoDe(f); R.funcoes[fn] = (R.funcoes[fn] || 0) + 1; R.nF++; if (f.tipo === 'quebra') continue; R.total++; if (!f.op) continue; R.comOp++; const n = f.op.split('.')[0]; R.porOperacao[n] = (R.porOperacao[n] || 0) + 1; (R.matriz[n] ||= {})[fn || '—'] = (R.matriz[n][fn || '—'] || 0) + 1; }
    { // P18-G-02: o diretor no fim do capítulo — explica a distribuição e decide o que o próximo pede
      const cc = __ob.capitulos[__ob.capitulos.length - 1]; const contagem = {}; let novos = 0; let conflito = false;
      for (const f of cc.frases) { const fn = f.funcao || funcaoDe(f); contagem[fn] = (contagem[fn] || 0) + 1; if (f.quem && __ob.P[f.quem] && !__ob.NARR.nomesVistos.has(f.quem)) { __ob.NARR.nomesVistos.add(f.quem); novos++; } if (['obstaculo', 'incidente', 'aposta', 'pressao', 'interferencia'].includes(f.tipo)) conflito = true; }
      __ob.NARR.capsSemConflito = conflito ? 0 : __ob.NARR.capsSemConflito + 1;
      const dl = deliberarFuncoes(__ob.DIRETOR, { cap: cc.n ?? __ob.capitulos.length, contagem, leitor: leitorDoCapitulo({ contagem, novosNomes: Math.max(0, novos - (__ob.capitulos.length === 1 ? 2 : 0)), capsSemConflito: __ob.NARR.capsSemConflito }) });
      __ob.NARR.porCapitulo.push(dl); if (__ob.NARR.porCapitulo.length > 30) __ob.NARR.porCapitulo.shift();
      __ob.NARR.contidas = new Set(dl.pede.slice(-2).filter((fn) => !['representar', 'enunciar'].includes(fn))); __ob.NARR.contadorContencao = {};
    }
    if (__ob.opcoes.leve) { const cc = __ob.capitulos[__ob.capitulos.length - 1]; cc.frases = cc.frases.filter((f) => f.tipo === 'nucleo').map((f) => ({ tipo: f.tipo, texto: f.texto, resultado: f.resultado, ...(f.paralela ? { paralela: true } : {}) })); }
    // v4.3/v4.4 · BUG-031: janela de memória — o que pertence a capítulos anteriores aos N últimos sai da RAM para o
    // armazenamento (ou para `arquivarHistorico`); cada subsistema guarda só o que a geração ainda consulta e os totais
    if (__ob.JANELA_MEM && __cap.c + 1 - __ob.JANELA_MEM >= 1) __ob.compactarAte(__cap.c + 1 - __ob.JANELA_MEM);
}
