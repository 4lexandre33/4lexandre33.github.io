/**
 * Motor narrativo — v5.47 · P15-A-01: obra-preparo-02 — parte de gerarObra (obra.js), movida para um módulo próprio.
 * Responsabilidade: Fase 6: linguagem — discurso e correferência, diálogo com estado e voz, diversidade semântica, c; Fase 7: crítica e autorrevisão; v4.0 · observabilidade: tempo por fase, memória, candidatos rejeitados com o motivo (diferença; v4.2 · P02-B: armazenamento persistente opcional — capítulos arquivados e salvamentos vão para o adapt; v4.68 · P02-G-01: só as escritas pendentes ficam guardadas (antes, toda promessa ficava no array para semp; v4.0 · desfecho: o último capítulo fecha cada fio pelo estado real do mundo (texto próprio, va.
 * Contrato: recebe o contexto da obra (__ob) e só lê e escreve os campos
 * listados em CONTRATO. Gerado por codemod; o comportamento é o mesmo de antes (texto idêntico pelos hashes).
 */
import { hashTexto, FONTES_MOTIVO, GESTOS_PROSA, NOMES_PILOTO, NOMES_PROSA, Objetivos, PESOS_CALIBRADOS, PESOS_INICIAIS, VERBOS_PROSA, colocacao, criarAplicador, criarCascata, criarCheckpointer, criarColetivosNaObra, criarDialogo, criarDiretor, criarDiscurso, criarDiversidade, criarFocalizacao, criarIntencaoAutoral, criarMetas, criarMundo, criarProsa, criarRede, criarRelogio, criarTeoriaDaMente, dadosDoMotor, escalarRng, executarAcao, exporEstado, fabricar, gerarPersonagem, motivoSuficiente, nomesDoAmbiente, ordenarPorColocacao, registrarLemas, resolverClasse, verboDoMundo } from './obra-base.js';
export const CONTRATO = Object.freeze({"responsabilidade":"Fase 6: linguagem — discurso e correferência, diálogo com estado e voz, diversidade semântica, c; Fase 7: crítica e autorrevisão; v4.0 · observabilidade: tempo por fase, memória, candidatos rejeitados com o motivo (diferença; v4.2 · P02-B: armazenamento persistente opcional — capítulos arquivados e salvamentos vão para o adapt; v4.68 · P02-G-01: só as escritas pendentes ficam guardadas (antes, toda promessa ficava no array para semp; v4.0 · desfecho: o último capítulo fecha cada fio pelo estado real do mundo (texto próprio, va","modulo":"obra-preparo-02","funcoes":["preparar3","preparar4","preparar5"],"obra":["$VERSAO_CHECKPOINT","$ramificadoDe","AF","AG","APR","ARC","ARCO","ARCO_POR_TIPO","ARM","ATO","AUT","C0","CAS","CKA","CKP","COL","CRIA","CRIT","CTRL","DEC","DIARIO","DICENDI2","DIM","DIRETOR","DISC","DIV","DLG","E","ESCRITAS","ESTADO_OBRA","EXP","EXP0","FAB","FALHAS_ESCRITA","FOC","FONTES","FRIO","G","GC","HASHES","HOOKS_PROSA","HR","IA","INT_CENA","JANELA_MEM","LI","LIM","LING","LM","MEM","MEMP","MOT","MOTIVO_NARRADO","MT","MW","NARR","NARRADOR","NESCRITAS","NI","NUC","NUC_ACOES","OB","OBS","ORC","P","PAR","PENDENTES","PESO","PESOS_CRIT","PMEM","PN","RASTRO","RD","REGISTRO_VIAJANTE","REGRAS_CASCATA","REL","RE_NOMES","RNG","RNGS","SATURACAO","SEGREDOS","SELECAO","SEM_LING","SG","SISTEMAS","SIT","THM","TOM","TRACO_LUGAR","U","U0","achaQueSabe","adaptacoes","agenda","aguardarEscritas","arquivadosAte","arquivarPagina","avaliarPedido","barradosK3","capAtual","capCompleto","capitulos","checkpoint","compactadosAte","cont","dentroDeTentativa","desfechoFinal","emissoesEmTentativa","emitir","envolverDecisao","escolhasPelaCrenca","escolher","exposicaoDe","exposicaoLugar","fem","figuranteDe","fonteFisica","fonteRelacoes","generoLugar","gravarArm","idDeEnt","local","manifestoObra","nCap","nomeSuspeito","objLidos","opcoes","pad","pensadosObra","plano","plantarPrep","protegidos","realizarEvento","registro","relExtras","relPares","resumoFrases","rnd","rndDe","saberes","sincronizarHora","sitRef","textoLembranca","titulosUsados","ultimoPorPai","ultimosArcos","usadas","usoMolde","usoMoldeVelho","vistoCap"],"capitulo":[]});

export function preparar3(__ob) {
  __ob.REGRAS_CASCATA = [
    { id: 'tratamento', dimensao: 'fisica', atraso: 0, quando: (e) => (e.tipo === 'resolver_cena' && e.papeis.resultado === 'naoEPior' && __ob.idDeEnt(e.agente) === 'G' && __ob.P.G.ferido ? 'G' : null),
      efeito: (x, alvo, p, cap) => { __ob.NI.demandar('cura', 'ferido na cena: precisa de tratamento', cap + 1); if (__ob.AG.A.G) __ob.AG.A.G.necessidades.fisica = Math.min(1, __ob.AG.A.G.necessidades.fisica + 0.3); return { descricao: 'precisa de tratamento', agente: 'G' }; } },
    { id: 'reputacao', dimensao: 'social', atraso: 1, quando: (e) => (e.tipo === 'interferir' && ['boato', 'apoio'].includes(e.papeis.tipo) ? 'G' : null),
      efeito: () => { __ob.E.mundo.reputacao = (__ob.E.mundo.reputacao || 0) - 1; return { descricao: 'reputação abalada', agente: 'G', texto: __ob.escolher([`Na casa, as conversas paravam quando ${__ob.P.G.nome} passava; o que tinham dito dele já corria sozinho.`, `Dois criados se calaram quando ele entrou na cozinha; a história contada sobre ele tinha chegado antes.`, `Um primo distante deixou de cumprimentá-lo no corredor; ${__ob.P.G.nome} entendeu o recado sem precisar perguntar.`], 'cascRep') }; } },
    { id: 'pressao_conselho', dimensao: 'politica', atraso: 1, quando: (e) => (e.tipo === 'consequencia' && e.papeis.papel === 'reputacao' && (__ob.E.mundo.reputacao || 0) <= -2 && __ob.P.X && __ob.P.X.vivo !== false ? 'X' : null),
      efeito: (x, alvo, p, cap) => { if (__ob.AG.A.X) __ob.AG.A.X.estado.G_sem_apoio = true; __ob.NI.demandar('politica', 'o conselho pressiona', cap + 2); __ob.E.mundo.reputacao = -1; return { descricao: 'pressão do conselho', agente: 'X', texto: 'O conselho marcou uma reunião sem avisá-lo; quando ele soube, a pauta já estava escrita.' }; } },
    { id: 'poder_visto', dimensao: 'informacional', atraso: 0, quando: (e) => { if (e.tipo !== 'resolver_cena' || __ob.idDeEnt(e.agente) !== 'G' || !['sim', 'simMas'].includes(e.papeis.resultado)) return null; return (e.testemunhas || []).map(__ob.idDeEnt).find((i) => i && __ob.P[i] && i !== 'G' && (__ob.P[i].papel === 'antagonista' || ['A', 'A2', 'X'].includes(i))) || null; },
      efeito: (x, alvo, p) => { if (__ob.AG.A[alvo]) __ob.AG.A[alvo].estado.info_G = Math.min(6, (__ob.AG.A[alvo].estado.info_G || 0) + 1); __ob.NUC.emitir('saber', { agente: alvo, fato: 'o poder de ' + __ob.P.G.nome }, { intencao: 'viu de perto', causas: [p.gatilho], fonte: 'cascata' }); return { descricao: 'o poder dele foi visto', agente: alvo }; } },
    { id: 'investigacao_oponente', dimensao: 'informacional', atraso: 2, quando: (e) => (e.tipo === 'consequencia' && e.papeis.papel === 'poder_visto' ? __ob.idDeEnt(e.agente) : null),
      efeito: (x, alvo) => { if (!__ob.P[alvo] || __ob.P[alvo].vivo === false) return { cancelar: true }; if (__ob.AG.A[alvo]) __ob.AG.A[alvo].estado.segredo_G = true; return { descricao: 'alguém passou a investigá-lo', agente: alvo, texto: __ob.escolher(['Alguém andava perguntando sobre ele aos criados; ninguém sabia dizer quem.', 'Um mensageiro sem brasão tinha feito perguntas demais sobre os horários dele.', 'Os guardas do portão comentaram que um estranho quis saber onde ele treinava.'], 'cascInv') }; } },
    { id: 'adaptacao', dimensao: 'psicologica', atraso: 1, quando: (e) => (e.tipo === 'consequencia' && e.papeis.papel === 'investigacao_oponente' ? __ob.idDeEnt(e.agente) : null),
      efeito: (x, alvo) => { if (!__ob.P[alvo]) return { cancelar: true }; __ob.adaptacoes[alvo] ||= `${__ob.P[alvo].nome} tinha estudado as lutas dele; dessa vez mantinha distância e esperava o primeiro erro.`; return { descricao: 'novo obstáculo: o oponente se adaptou', agente: alvo }; } },
    { id: 'desconfianca', dimensao: 'relacional', atraso: 1, quando: (e) => (e.tipo === 'desmentir' ? __ob.cont.mentiras.find((m) => m.verdade === e.papeis.fato)?.id || null : null),
      efeito: (x, alvo) => { if (!__ob.P[alvo]) return { cancelar: true }; __ob.AG.mudarRelacao('G', alvo, 'confianca', -1.5, 'a mentira descoberta', __ob.capAtual); return { descricao: 'desconfiança depois da mentira', agente: 'G', texto: `Depois daquilo, ${__ob.P.G.nome} passou a conferir duas vezes tudo o que ${__ob.P[alvo].nome} dizia.` }; } },
    { id: 'ressentimento', dimensao: 'emocional', atraso: 1, quando: (e) => { if (e.tipo !== 'objetivo' || !['frustrado', 'quebrada'].includes(e.papeis.estado)) return null; const ent = __ob.NUC.entidadePorId(e.papeis.objetivo); if (ent?.tipoObjetivo !== 'promessa') return null; const g = __ob.E.O.lista.find((o) => o.tipo === 'promessa' && o.descricao === ent.nome); return g?.para && __ob.P[g.para] && __ob.P[g.para].vivo !== false ? g.para : null; },
      efeito: (x, alvo) => { __ob.AG.mudarRelacao(alvo, 'G', 'ressentimento', 2, 'promessa quebrada', __ob.capAtual); return { descricao: 'ressentimento pela promessa quebrada', agente: alvo, texto: `${__ob.P[alvo].nome} não tocou no assunto da promessa, e o silêncio pesava mais que uma cobrança.` }; } },
    { id: 'gratidao', dimensao: 'relacional', atraso: 0, quando: (e) => { const i = e.tipo === 'curar' && e.agente ? __ob.idDeEnt(e.agente) : null; return i && i !== 'G' ? i : null; },
      efeito: (x, alvo) => { __ob.AG.mudarRelacao('G', alvo, 'gratidao', 1.5, 'cuidou dele', __ob.capAtual); return { descricao: 'gratidão por quem cuidou dele', agente: 'G' }; } },
    { id: 'rastros', dimensao: 'informacional', atraso: 1, quando: (e) => { if (e.tipo !== 'saber' || __ob.idDeEnt(e.agente) !== 'G') return null; const m = /^interferência de (.+)$/.exec(e.papeis.fato || ''); return m ? Object.keys(__ob.P).find((k) => __ob.P[k].nome === m[1]) || null : null; },
      efeito: (x, alvo) => { const a = __ob.AG.A[alvo]; if (!a || a.objetivos.some((o) => o.id === alvo + ':rastros')) return { cancelar: true }; a.objetivos.push({ id: alvo + ':rastros', descricao: 'apagar os próprios rastros', pred: { rastros_apagados: true }, categoria: 'engano', origem: 'consequencia', estado: 'ativo', falhas: 0, utilidade: 0 }); return { descricao: 'novo objetivo: apagar os próprios rastros', agente: alvo }; } },
    { id: 'mandante_descoberto', dimensao: 'narrativa', atraso: 0, quando: (e) => (e.tipo === 'objetivo' && ['concluido', 'cumprido'].includes(e.papeis.estado) && /quem pagou o assassino/.test(__ob.NUC.entidadePorId(e.papeis.objetivo)?.nome || '') && __ob.P.X ? 'X' : null),
      efeito: () => { if (__ob.cont.mandanteDescoberto) return { cancelar: true }; __ob.cont.mandanteDescoberto = __ob.capAtual; __ob.AG.mudarRelacao('G', 'X', 'hostilidade', 3, 'descobriu o mandante', __ob.capAtual); return { descricao: 'o mandante descoberto muda a relação', agente: 'G' }; } },
  ];
  __ob.CAS = criarCascata({ nucleo: __ob.NUC, regras: __ob.REGRAS_CASCATA, ctx: { ehPersonagem: (i) => !!__ob.P[i] }, rnd: __ob.RNG('cascata'), profundidadeMax: __ob.LIM.cascataProfundidade, porCapitulo: __ob.LIM.cascataPorCapitulo });
  __ob.vistoCap = new Map(); // em que capítulo cada personagem esteve em cena por último
  __ob.nomeSuspeito = (s) => (s === 'ramo' ? 'alguém de um ramo rival da família' : __ob.P[s]?.nome || s);
  for (const tc of ['Azul', 'Vermelho']) if ((__ob.E.mundo.controle?.[tc] ?? 1) === 0) __ob.plantarPrep(__ob.NI.preparar({ tipo: 'habilidade', chave: 'tec:' + tc, origem: 'técnica do clã', descricao: tc, relevancia: 0.6, janela: [1, __ob.nCap], demanda: 'treino', recuperacao: fabricar(__ob.FAB, 'recTecnica', tc) }), `o ${tc} ainda era só um nome que ${__ob.P.G.nome} não sabia usar`, 1);
  __ob.capCompleto = (i) => (__ob.capitulos[i]?.frioQ ? __ob.FRIO.ler('capq', __ob.capitulos[i].numero) : __ob.capitulos[i]); // v4.19
  __ob.capitulos = []; __ob.arquivadosAte = 0, __ob.compactadosAte = 0; // v4.4: os capítulos antes deste índice já foram arquivados (sem varrer a obra a cada capítulo)
  // Fase 6: linguagem — discurso e correferência, diálogo com estado e voz, diversidade semântica, colocações, focalização
  registrarLemas([...new Set([...VERBOS_PROSA.map((v) => v.inf), ...GESTOS_PROSA.map((g) => g.inf), 'olhar', 'observar', 'fitar', 'encarar', 'pegar', 'segurar', 'largar', 'soltar', 'andar', 'caminhar', 'sentar', 'encostar', 'suspirar', 'sorrir', 'pensar', 'lembrar', 'esperar', 'tocar', 'abrir', 'fechar', 'acender', 'apagar', 'virar', 'girar', 'falar', 'perguntar', 'responder', 'parar', 'ficar', 'chegar', 'entrar', 'voltar', 'levantar', 'baixar', 'falhar', 'acabar', 'mudar', 'durar', 'pesar', 'doer', 'ajudar', 'cansar', 'demorar', 'parecer', 'precisar'])]);
  __ob.SEM_LING = !!__ob.opcoes.experimento?.semLinguagem;
  __ob.LM = __ob.SEM_LING ? null : __ob.opcoes.modeloLinguagem || null;
  __ob.DISC = criarDiscurso({ P: __ob.P, rnd: __ob.RNG('discurso'), gerar: !!__ob.opcoes.experimento?.conectivoDaRelacao, progressao: !__ob.opcoes.experimento?.semProgressaoTematica }); // v4.90 · P08-B-01: gerar o conectivo pela relação fica no experimento (A/B: naturalidade caiu com 8 capítulos)
  __ob.DLG = criarDialogo({ P: __ob.P, rnd: __ob.RNG('dialogo'), AG: __ob.AG, AF: __ob.AF, rel: (a, b) => __ob.P[a]?.rel?.[b], lm: __ob.LM });
  __ob.DIV = criarDiversidade({ janela: 8 });
  __ob.FOC = criarFocalizacao({ narrador: __ob.opcoes.narrador === 'onisciente' ? 'onisciente' : 'limitado', focalizador: 'G', distancia: __ob.opcoes.distanciaNarrativa ?? 0.4, rnd: __ob.RNG('focal'), nomesFocal: [__ob.P.G.nome, ...(__ob.P.G.apelidos || [])] });
  __ob.LING = { colocacoes: {}, sintaxe: 0, sintaxeTentativas: 0, porCap: [], moldesFato: [], totAcoes: 0, totGram: 0, totMoldesFato: 0 };
  // Fase 7: crítica e autorrevisão
  __ob.CRIT = { fora: { n: 0, total: 0, antes: 0, comTeto: 0, dimensoes: {}, porCritico: {}, porCodigo: {} }, barradas: {}, capitulos: [], candidatos: { decisoes: 0, gerados: 0 }, revisao: { edicoes: {}, rodadas: 0, revertidas: 0, convergiu: 0, palavrasRemovidas: 0, porCodigo: {} } };
  // v4.0 · observabilidade: tempo por fase, memória, candidatos rejeitados com o motivo (diferença dos contadores)
  __ob.OBS = { inspetor: [], rejCap: null, t0Cap: 0, fases: { plano: 0, escrita: 0, revisao: 0, fecho: 0 }, porCapitulo: [], memoriaMB: [], rejeitadas: [], motivos: {}, orcamentoEstourado: 0, arquivados: 0, snapshots: 0,
    contar: () => { const o = { ...__ob.cont.criticos }; for (const [k, v] of Object.entries(__ob.CRIT.barradas)) o['barrada:' + k] = v; if (__ob.APR) { o['aprendizado:construção'] = __ob.APR.stats.rejeitadasConstrucao; o['aprendizado:família'] = __ob.APR.stats.rejeitadasBandit; } return o; },
    rejeitar(t, meta, c0) { const c1 = __ob.OBS.contar(); const m = Object.keys(c1).filter((k) => (c1[k] || 0) > (c0[k] || 0)); const motivo = m.length ? m.join(', ') : __ob.OBS.ultimo || 'outro filtro (peso da função, comportamento)'; __ob.OBS.ultimo = null; if (__ob.OBS.rejCap) { const R = __ob.OBS.rejCap; R.n++; R.porMotivo[motivo] = (R.porMotivo[motivo] || 0) + 1; if (R.amostra.length < 8) R.amostra.push({ texto: String(t || '').slice(0, 120), tipo: meta.tipo || null, quem: meta.quem || null, motivo }); } /* v4.29 · P15-F-02: recusas do capítulo para o inspetor */ __ob.OBS.motivos[motivo] = (__ob.OBS.motivos[motivo] || 0) + 1; if (__ob.OBS.rejeitadas.length < 60) __ob.OBS.rejeitadas.push({ cap: __ob.OBS.cap, texto: String(t || '').slice(0, 160), tipo: meta.tipo, quem: meta.quem, motivo }); else if ((__ob.OBS.nRej = (__ob.OBS.nRej || 0) + 1) % 25 === 0) __ob.OBS.rejeitadas[60 + (__ob.OBS.nRej / 25) % 20 | 0] = { cap: __ob.OBS.cap, texto: String(t || '').slice(0, 160), tipo: meta.tipo, quem: meta.quem, motivo }; } };
  __ob.HASHES = [];
  // v4.2 · P02-B: armazenamento persistente opcional — capítulos arquivados e salvamentos vão para o adaptador (memória,
  // arquivos ou IndexedDB); as escritas são assíncronas e ficam em ESCRITAS até persistir()
  __ob.ARM = __ob.opcoes.armazenamento || null; __ob.pad = (n) => String(n).padStart(9, '0');
  // v4.68 · P02-G-01: só as escritas pendentes ficam guardadas (antes, toda promessa ficava no array para sempre: 8 por capítulo)
  __ob.PENDENTES = new Set(); __ob.NESCRITAS = 0; __ob.FALHAS_ESCRITA = []; // MN-B02: falha de put não some num contador: quem espera as escritas recebe o erro com coleção e chave
  __ob.aguardarEscritas = async () => { await Promise.all(__ob.ESCRITAS.todas); if (__ob.FALHAS_ESCRITA.length) { const f = __ob.FALHAS_ESCRITA; const e = new Error(`armazenamento: ${f.length} escrita(s) falharam; a primeira foi ${f[0].colecao}/${f[0].chave}: ${f[0].erro}`); e.falhas = f.map((x) => ({ ...x })); throw e; } }; __ob.ESCRITAS = { get todas() { return [...__ob.PENDENTES]; } };
  __ob.gravarArm = (col, k, v) => { if (!__ob.ARM) return; __ob.NESCRITAS++; const p = Promise.resolve().then(() => __ob.ARM.put(col, k, v)).catch((e) => { __ob.OBS.errosArmazenamento = (__ob.OBS.errosArmazenamento || 0) + 1; __ob.OBS.ultimoErroArmazenamento = e.message; __ob.FALHAS_ESCRITA.push({ colecao: col, chave: k, erro: e.message }); }).finally(() => __ob.PENDENTES.delete(p)); __ob.PENDENTES.add(p); };
  // v4.0 · desfecho: o último capítulo fecha cada fio pelo estado real do mundo (texto próprio, variantes por estado)
  __ob.desfechoFinal = () => {
    const m = __ob.E.mundo; const g = __ob.P.G.nome; const T = []; const ali = [...(m.aliados || [])].map((x) => __ob.P[x]?.nome).filter(Boolean);
    const imp = __ob.E.O.lista.find((x) => x.chave === 'imperio');
    T.push(`Anos depois, quando alguém perguntava como tudo tinha começado, ${g} contava a história de um menino que acordou duas vezes, e quase ninguém acreditava na primeira parte.`);
    T.push(m.exposto ? `${__ob.P.X.nome} nunca mais sentou no conselho. O livro de contas ficou guardado numa gaveta que ${g} não abria, mas sabia onde estava.` : `${__ob.P.X.nome} continuou no conselho, sorrindo demais, e ${g} aprendeu a conviver com isso de olhos abertos.`);
    T.push({ derrotado: `O assassino sem energia não voltou. Do encontro final restou uma cicatriz pequena e o costume de olhar para trás nas escadas.`, tregua: `${__ob.P.A2.nome} cumpriu a trégua do jeito dele: sumiu, e de vez em quando chegava um bilhete sem assinatura avisando de algum perigo.`, convertido: `${__ob.P.A2.nome} passou a andar por perto, sem explicar por quê, e ninguém mais tentou cobrar a cabeça do herdeiro.` }[m.toji] || `A caçada nunca terminou de verdade; ${g} só aprendeu a não viver em função dela.`);
    T.push(m.getoContido ? `${__ob.P.A.nome} ficou preso à própria derrota, e as maldições dele não voltaram à cidade.` : m.geto?.rompeu ? `${__ob.P.A.nome} seguiu o caminho que escolheu, longe, e os dois nunca mais se falaram como amigos.` : `${__ob.P.A.nome} ainda mandava recados de tempos em tempos, e ${g} ainda respondia que não.`);
    if (ali.length > 1) T.push(`${ali.join(', ').replace(/, ([^,]*)$/, ' e $1')} ficaram. Nem sempre concordavam com ele, mas apareciam quando importava.`);
    else if (ali.length) T.push(`${ali[0]} ficou. Os dois nem sempre concordavam, mas ${ali[0]} aparecia quando importava.`);
    else T.push(`${__ob.P.B2.nome} e ${__ob.P.B.nome} continuaram por perto, cada um do seu jeito, mesmo sem nunca terem prometido nada.`);
    const dom = __ob.E.O.lista.filter((x) => /^dom/.test(x.chave || '') && x.estado === 'concluido').map((x) => x.chave);
    T.push(dom.includes('domInfinito') ? `O Infinito já não tremia. O que antes exigia contas desesperadas virou hábito, como respirar.` : `O Infinito ainda pedia esforço nos dias ruins, e ${g} tinha parado de achar isso uma vergonha.`);
    T.push(m.passagem ? `A fenda tinha sido atravessada uma vez, e ${g} sabia que existia mais coisa além deste mundo. Guardou a certeza como quem guarda uma chave.` : `A fenda no ar continuou abrindo e fechando nas noites de lua fraca. ${g} ainda não tinha atravessado, e não tinha pressa.`);
    const L = __ob.SG?.resumo?.()?.livros || []; const ganhos = L.filter((x) => x.ganhou).length; const perdas = L.filter((x) => x.ganhou === false).length; const NUMX = ['nenhum', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez']; const nx = (k) => NUMX[k] || String(k);
    if (L.length) T.push(`Dos inimigos que vieram depois, ${ganhos === 1 ? 'um foi vencido' : nx(ganhos) + ' foram vencidos'}${perdas ? ` e ${perdas === 1 ? 'um deixou' : nx(perdas) + ' deixaram'} marcas que não saíram` : ''}. Cada um ensinou alguma coisa que ninguém tinha pedido para aprender.`);
    T.push(imp?.estado === 'concluido' ? `O lugar onde ninguém era peça de ninguém existia. Era menor do que ele tinha sonhado, e mais barulhento, e era dele.` : `O lugar onde ninguém seria peça de ninguém ainda não existia. Mas já tinha nome, tinha gente disposta, e tinha começado.`);
    T.push(`Naquela noite, ${g} subiu ao telhado da mansão, olhou a cidade lá embaixo e, pela primeira vez em muito tempo, não fez plano nenhum.`);
    return T;
  };
  __ob.SEGREDOS = [{ texto: 'o mandante era o ancião Kiyoshi', revelado: () => !!__ob.NI.misterios.find((m) => m.id === 'mandante')?.revelacaoFinal }];
  __ob.RE_NOMES = new RegExp('^(' + [...new Set([...NOMES_PILOTO, ...__ob.U.elenco.flatMap((x) => [x.nome, ...(x.apelidos || []).filter((a) => /^\p{Lu}/u.test(a))]), ...Object.values(__ob.U.tecnicas).flat().map((t) => t.nome.charAt(0).toUpperCase() + t.nome.slice(1))])].map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'u');
  // v4.0 · aprendizado por feedback: correções, construções rejeitadas e famílias mal avaliadas (com evidência humana)
  __ob.APR = __ob.opcoes.aprendizado ? criarAplicador(__ob.opcoes.aprendizado, { rnd: __ob.RNG('aprendizado'), nomes: __ob.U.elenco.flatMap((x) => [x.nome, ...(x.apelidos || [])].join(' ').split(/\s+/)).filter((w) => /^\p{Lu}/u.test(w)) }) : null;
  // v4.0 · conteúdo novo: o figurante que volta ganha nome do estilo do universo (conferido contra palavras já usadas)
  // opcional: no A/B baixou a nota (87,94 → 87,69)
  __ob.CRIA = __ob.opcoes.figurantesNomeados !== true ? null : { rnd: __ob.RNG('criatividade'), vistos: new Map(), gerados: [], palavras: new Set(), usados: new Set(__ob.U.elenco.map((x) => x.nome.toLowerCase())) };
  __ob.figuranteDe = (f) => { // "uma serva" → 1ª e 2ª vez "uma serva"; 3ª "uma serva chamada Hana"; depois "Hana"
    if (!__ob.CRIA || !__ob.U.nomesGerador || !/^(um|uma|o|a) /.test(f) || / de /.test(f) && f.split(' ').length > 4) return f;
    const nucleo = f.replace(/^(um|uma|o|a) /, ''); const x = __ob.CRIA.vistos.get(nucleo) || { n: 0, p: null }; x.n++; __ob.CRIA.vistos.set(nucleo, x);
    if (x.n < 3) return f; // só quem volta pela terceira vez ganha nome, e no máximo 2 + 1 a cada 3 capítulos
    if (!x.p && __ob.CRIA.gerados.length >= 2 + Math.floor(__ob.nCap / 3)) return f;
    if (!x.p) { const fem = /^(uma|a) /.test(f); x.p = gerarPersonagem({ U: __ob.U, rnd: __ob.CRIA.rnd, usados: __ob.CRIA.usados, ehPalavra: (w) => __ob.CRIA.palavras.has(w), genero: fem ? 'f' : 'm', oficio: nucleo, funcao: 'figurante recorrente' }); if (!x.p) return f; __ob.CRIA.usados.add(x.p.nome.toLowerCase()); __ob.CRIA.gerados.push(x.p); return `${fem ? 'uma' : 'um'} ${nucleo} ${fem ? 'chamada' : 'chamado'} ${x.p.nome}`; }
    return x.p.nome;
  };
  __ob.SELECAO = !!__ob.opcoes.selecaoCandidatos; // seleção entre candidatos: medida no A/B e deixada opcional
  __ob.PESOS_CRIT = __ob.opcoes.pesosCritica || PESOS_CALIBRADOS || PESOS_INICIAIS;
  __ob.HOOKS_PROSA = { sentimento: () => __ob.AF.sentimentoAtual('G'), corpo: () => __ob.AF.corpoAtual('G'), humor: () => __ob.AF.valencia('G'),
    ordenarObjetos: __ob.SEM_LING ? null : (v, cand) => ordenarPorColocacao(v, cand), escolheuObjeto: (v, n) => { const k = colocacao(v, n.s).classe; __ob.LING.colocacoes[k] = (__ob.LING.colocacoes[k] || 0) + 1; } };
  __ob.G = criarProsa(__ob.rnd, __ob.escolher, __ob.HOOKS_PROSA);
  // Parte 25: o mundo como banco de dados — inventário persistente, requisitos, eventos, memória, exposição
  __ob.MW = criarMundo({ esfriarInventarioGrande: !__ob.opcoes.experimento?.semEsfriarInventarioGrande, lembrancasDoMundo: !!__ob.opcoes.experimento?.memoriaAntiga, inventarioFrio: !__ob.opcoes.experimento?.inventarioQuente, posseDe: __ob.opcoes.experimento?.posseAntiga || __ob.opcoes.experimento?.semNucleo ? null : (i) => __ob.NUC.posseDeInstancia(i), /* v4.8 · BUG-032: a posse é do núcleo */ frio: __ob.FRIO, U: __ob.U, rnd: __ob.RNG('mundo'), NOMES: NOMES_PROSA, nomesDe: nomesDoAmbiente, P: __ob.P, genero: __ob.opcoes.genero || __ob.U.genero || 'realista', ...(__ob.opcoes.experimento?.capInv ? { capInv: __ob.opcoes.experimento.capInv } : {}), ...(__ob.opcoes.experimento?.limiteCap ? { limiteCap: __ob.opcoes.experimento.limiteCap } : {}) });
  // v4.44 · P03-G-04: o fluxo invertido é o padrão — cada ação da frase é planejada e validada no núcleo antes do texto,
  // confirmada com a frase aceita (sem elípticos), replanejada a cada tentativa e uma por oração. `fluxoAntigo` volta ao
  // fluxo da v4.43 (evento de cena antes das frases, a frase cria o próprio evento ao ser aceita).
  __ob.EXP0 = __ob.opcoes.experimento || {};
  __ob.EXP = __ob.EXP0.fluxoAntigo ? __ob.EXP0 : { eventoAntes: true, planoTransacional: true, planoPorTentativa: true, planoPorUso: true, ...__ob.EXP0 };
  __ob.sitRef = __ob.MW.sit;
  // Parte 27: relógio da história, presença, consequências agendadas, mentiras, prenúncios
  __ob.REL = criarRelogio({ semRetrocesso: !__ob.opcoes.experimento?.semCritica }); // Fase 7: hora do dia que voltaria atrás vira o dia seguinte
  __ob.NARRADOR = __ob.opcoes.narrador === 'onisciente' ? 'onisciente' : 'limitado';
  __ob.RD = criarRede({ rnd: __ob.rndDe('rede') });
  // v2.6: tipo, operação e função de cada frase (sobrevive ao modo leve) — v4.4 · BUG-031: só as contagens que o resumo usa
  __ob.resumoFrases = { funcoes: {}, nF: 0, total: 0, comOp: 0, porOperacao: {}, matriz: {} };
  __ob.MT = criarMetas({ rnd: __ob.rndDe('metas') }); __ob.envolverDecisao('rede', __ob.RD); __ob.envolverDecisao('metas', __ob.MT); // Parte 29: aposta, urgência, oposição com papéis e objetivos próprios, POV // Parte 28: perguntas, seleções e consequências (a camada 1 no gerador)
  __ob.cont = { criticos: {}, chegadasNarradas: 0, falasDeAusentesSemReparo: 0, curasPeloTempo: 0, prenuncios: 0, cobrancas: [], mentiras: [], ironias: 0, exposicoesFocalizadas: 0, excecoesNarradas: 0, comoSoube: {} };
  // P18-F-02 (seção 149): com o experimento teoriaNaFala, a teoria da mente (teoria-mente.js) decide o que se conta, o que se cala e quando mentir: pelo que quem fala ACHA que o outro sabe, não pela verdade
  __ob.TOM = __ob.EXP.teoriaNaFala ? criarTeoriaDaMente(__ob.NUC, { profundidade: 2 }) : null; if (__ob.TOM) __ob.cont.teoriaDaMente = { consultas: 0, contou: 0, naoRepetiu: 0, repetiuSemSaber: 0, ocultou: 0, mentiu: 0, calou: 0 };
  // P18-G-02 (seção 150): o diretor dramático explica a distribuição das 8 funções de cada capítulo e delibera o que o próximo pede
  // P18-G-03 (seção 150): o que o autor (ou a trama) pede só acontece com motivo suficiente de quem faz; senão é preparado, adiado ou abandonado
  __ob.avaliarPedido = (p) => { const ag = __ob.AG.A[p.quem]; const cat = p.categoria || 'engano'; const fa = ag ? __ob.AG.fonteDe(p.quem, cat) : null; const casa = fa && FONTES_MOTIVO[fa.fonte]?.categorias?.includes(cat); const obj = ag?.objetivos?.find((o) => o.estado === 'ativo' && (p.categorias || [cat]).includes(o.categoria)); return motivoSuficiente({ fonte: fa ? (casa ? fa : { ...fa, intensidade: (fa.intensidade || 0) * 0.25 }) : null, objetivo: obj?.descricao ?? null, papel: __ob.P[p.quem]?.papel ?? null }); };
  __ob.AUT = { frase: null };
  __ob.IA = criarIntencaoAutoral({ avaliar: __ob.avaliarPedido, maxAdiamentos: __ob.opcoes.maxAdiamentos ?? 3,
    preparar: (p, cap) => { if (!p.preparacao || !__ob.AUT.frase) return null; if (!__ob.AUT.frase(p.preparacao.texto, { tipo: 'incidente', quem: p.preparacao.por || p.quem, funcao: 'representar', fonte: 'preparação do pedido do autor', paralela: true }, true)) return null; __ob.AG.motivar(p.quem, p.preparacao.fonte, p.preparacao.gatilho, cap); return p.preparacao.texto; },
    executar: (p, cap, motivo) => !!__ob.AUT.frase && !!__ob.AUT.frase(p.texto, { tipo: 'acao', quem: p.quem, funcao: 'representar', fonte: 'pedido do autor', motivo, paralela: true }, true) });
  for (const p of __ob.opcoes.pedidos || []) __ob.IA.pedir(p);
  // P18-H-01 (seção 151): as facções do universo viram coletivos no núcleo e decidem a cada capítulo pela própria regra
  __ob.COL = criarColetivosNaObra(__ob.NUC, __ob.AG, (__ob.U.faccoes || []).map((f) => ({ ...f, membros: (f.membros || []).filter((m) => __ob.P[m]) })), { aoDecidir: __ob.EXP.coletivosNaTrama !== false ? (o, r, prop, cap) => {
    // padrão desde a v5.21 (A/B: naturalidade +0,15 e +0,29): a decisão aceita vira objetivo do líder, com o dever para com o grupo como fonte; { coletivosNaTrama: false } desliga
    if (r.resultado !== 'sim' || !__ob.AG.A[o.lider]) return; const ag = __ob.AG.A[o.lider]; const id = `${o.lider}:coletivo:${o.id}:${prop.categoria}`;
    if (ag.objetivos.some((x) => x.id === id && x.estado === 'ativo')) return;
    ag.objetivos.push({ id, descricao: `${prop.texto} (pelo ${o.nome})`, categoria: prop.categoria, pred: { ['coletivo_' + prop.categoria]: true }, origem: 'coletivo', estado: 'ativo', falhas: 0, por: o.nome, fonteForcada: 'dever', desde: cap }); __ob.AG.motivar(o.lider, 'dever', `decisão do ${o.nome}`, cap);
  } : null });
  __ob.COL.iniciar(1);
  __ob.DIRETOR = criarDiretor(); __ob.NARR = { porCapitulo: [], nomesVistos: new Set(), capsSemConflito: 0, contidas: new Set(), contadorContencao: {}, cotas: {}, decisoesDeCorte: { manteve: 0, cortou: 0 } };
  __ob.achaQueSabe = (de, para, fato) => { __ob.cont.teoriaDaMente.consultas++; return __ob.TOM.cre([de, para], fato).valor === 'sabe'; };
  __ob.agenda = []; // K2: consequências marcadas para um dia
  __ob.sincronizarHora = () => { __ob.MW.sit.hora = __ob.REL.hora(); __ob.MW.sit.dia = __ob.REL.dia; };
  __ob.MW.exp = __ob.EXP;
  if (!__ob.EXP.semInventario) __ob.G.definirMundo(__ob.MW);
  // Fase 2: efeito de verbo da prosa → evento pendente no núcleo (confirmado só se a frase for aceita)
  __ob.NUC_ACOES = { emitir: __ob.emitir, previa: (...a) => __ob.NUC.previa(...a), eventoPorId: (x) => __ob.NUC.eventoPorId(x), ultimoPendenteRecusado: () => __ob.NUC.ultimoPendenteRecusado() }; // o mundo executa pela obra (transação de candidato, auditoria)
  // v4.10 · P03-C-02: o mundo lê aceso/aberto das coisas no núcleo e, quando muda uma coisa que o núcleo conhece, emite o
  // acontecimento direto no núcleo (fora da transação: essas mudanças do mundo nunca foram desfeitas com o candidato)
  if (!__ob.EXP.semNucleo && !__ob.EXP.coisasAntigas) __ob.MW.definirEstadoNucleo?.((i, k) => __ob.NUC.estadoDeInstancia(i, k), (i, k, v) => { const ent = __ob.NUC.entidadeDeInstancia(i); if (ent) (__ob.DEC ? __ob.emitir : __ob.NUC.emitir)('mudar_estado', /* v4.54: com decisaoSeparada, o estado escrito por uma frase candidata espera a frase (desfazer não vira evento) */ { objeto: ent, atributo: k, valor: v === undefined ? null : v }, { fonte: 'mundo', intencao: 'o mundo mudou' }); }, (i) => !!__ob.NUC.entidadeDeInstancia(i));
  __ob.MW.definirAoEfeito?.((inf, i, quem, lugar, planejado = false) => { const op = verboDoMundo(inf); if (!op || !lugar) return; const id = Object.keys(__ob.P).find((k) => __ob.P[k].nome === quem) || quem; /* v4.9 · P03-D-01: o verbo da prosa é executado pela linguagem de ações (operador declarado), em transação */ const r = executarAcao(__ob.NUC_ACOES, op.mundo.evento, { agente: id, objeto: { lugar, nome: i.s, instancia: i } }, { tentativa: false, intencao: __ob.EXP.semIntencaoNaProsa ? null : __ob.INT_CENA.atual, causas: [], emissao: planejado ? { planejado: true, fonte: inf } : { transacional: true, fonte: inf } }); return __ob.EXP.semNucleo ? true : r.ok; }); // v4.2 · P01-C: a instância do mundo é a identidade
  __ob.fem = (w, g) => (g !== 'f' ? w : w.replace(/or$/, 'ora').replace(/o$/, 'a'));
  /** F3: exposição de um personagem (só o que a ficha tem; uma vez na obra). */
  __ob.exposicaoDe = (id) => {
    const p = __ob.P[id]; const pf = __ob.MOT.perfil?.(id);
    // C5: narrador limitado não conta o que o focalizador não sabe — só o que se vê, ou o que o protagonista já sabe
    if (__ob.NARRADOR === 'limitado' && p.gerado) { __ob.cont.exposicoesFocalizadas++; return __ob.escolher([`${p.nome} tinha o jeito de quem carregava alguma coisa antiga; ${__ob.P.G.nome} não sabia o quê.`, `Havia em ${p.nome} um cansaço que não combinava com a idade; de onde vinha, ninguém tinha contado.`], 'expFoc'); }
    if (__ob.NARRADOR === 'limitado' && !p.gerado && p.metas?.length) { __ob.cont.exposicoesFocalizadas++; const tr = (p.tracos || []).slice(0, 2).map((t) => __ob.fem(t, p.genero)); return __ob.escolher([`${__ob.P.G.nome} conhecia ${p.nome} o bastante para saber: ${tr.join(' e ') || 'difícil de ler'}, e com um objetivo que não escondia — ${p.metas[0]}.`, `Pelo que ${__ob.P.G.nome} já tinha visto, ${p.nome} era ${tr.join(' e ') || 'difícil de ler'}; e queria, acima de tudo, ${p.metas[0]}.`], 'expFocP'); }
    if (p.gerado && pf?.ferida) return __ob.escolher([`${p.nome} carregava uma história que não contava a ninguém: ${pf.ferida}.`, `Pouca gente sabia de onde vinha ${p.nome}; ${p.genero === 'f' ? 'ela' : 'ele'} ${pf.ferida.replace(/^foi /, 'tinha sido ')}, e isso ainda pesava.`], 'expG');
    const ap = p.apelidos?.[0]; const tr = (p.tracos || []).slice(0, 2).map((t) => __ob.fem(t, p.genero)); const meta = p.metas?.[0];
    return __ob.escolher([
      `${p.nome}${ap ? ', ' + ap + ',' : ''} era ${tr.join(' e ') || 'difícil de ler'}${meta ? '; no fundo, queria ' + meta : ''}.`,
      `Quem conhecia ${p.nome} sabia: ${tr.join(', ') || 'reservad' + (p.genero === 'f' ? 'a' : 'o')}${meta ? ', e com um só objetivo — ' + meta : ''}.`,
    ], 'expP');
  };
  // v2.6 · 4.3: o traço concorda com o lugar ("a mansão ... vazia", "os jardins ... ficavam")
  __ob.TRACO_LUGAR = { coberto: (f, pl) => (pl ? 'tinham' : 'tinha') + ' teto e paredes que guardavam os sons', habitado: (f, pl) => `quase nunca ${pl ? 'ficavam' : 'ficava'} ${f ? 'vazia' : 'vazio'}${pl ? 's' : ''}`, aberto: (f, pl) => (pl ? 'ficavam' : 'ficava') + ' a céu aberto', natural: (f, pl) => (pl ? 'eram' : 'era') + ' mais natureza do que construção', desaba: (f, pl) => (pl ? 'estavam' : 'estava') + ' caindo aos pedaços' };
  __ob.generoLugar = (L) => { const a = (L.curto || '').split(' ')[0].toLowerCase(); return { f: ['a', 'as', 'uma', 'umas'].includes(a), pl: ['os', 'as', 'uns', 'umas'].includes(a) }; };
  __ob.exposicaoLugar = (L) => `${L.curto.replace(/^./, (x) => x.toUpperCase())} ${(L.tracos || []).map((t) => __ob.TRACO_LUGAR[t]?.(__ob.generoLugar(L).f, __ob.generoLugar(L).pl)).filter(Boolean).join(' e ') || (__ob.generoLugar(L).pl ? 'tinham' : 'tinha') + ' uma história própria'}${(L.tracos || []).includes('desaba') ? '; ninguém entrava ali sem motivo' : ''}.`;
  /** F4: lembrança de um episódio vivido (memória episódica), disparada pelo lugar ou por alguém. */
  __ob.textoLembranca = (ep, cap, atual = '') => {
    const d = cap - ep.cap; const tempo = d <= 6 ? 'poucos dias antes' : d <= 20 ? 'algumas semanas antes' : d <= 60 ? 'meses antes' : 'muito tempo antes';
    const res = { sim: 'tinha dado certo', simMas: 'tinha dado certo, mas custou caro', nao: 'não tinha dado certo', naoEPior: 'tinha dado tudo errado' }[ep.resultado] || 'ninguém sabia dizer como tinha terminado';
    const oque = String(ep.oque).replace(/\s*\([^)]*\)/g, '').trim();
    const comQuem = (ep.com || []).find((x) => __ob.MW.sit.presentes.includes(x) && __ob.P[x]);
    // Fase 3: a busca por assunto costuma trazer a tentativa anterior do mesmo objetivo; repetir a descrição inteira
    // logo depois de a cena tê-la dito vira eco (trigramas repetidos), então a lembrança aponta para ela sem repeti-la
    if (atual && oque === String(atual).replace(/\s*\([^)]*\)/g, '').trim()) {
      const quem = comQuem ? ` com ${__ob.P[comQuem].nome}` : ep.lugar === __ob.MW.sit.lugar ? ', ali mesmo' : '';
      return __ob.escolher([`Não era a primeira vez: ${tempo}, ele já tinha tentado o mesmo${quem}, e ${res}.`, `Ele já tinha passado por isso ${tempo}${quem}; ${res}.`, `A última vez que tentou aquilo${quem} tinha sido ${tempo}, e ${res}.`], 'lembI');
    }
    if (ep.lugar === __ob.MW.sit.lugar) return __ob.escolher([`Foi ali mesmo, ${tempo}, que ele tentou ${oque} — e ${res}.`, `Aquele lugar trazia de volta a tentativa de ${oque}, ${tempo} — e ${res}.`, `Ele reconheceu o lugar; ${tempo}, ali, tinha tentado ${oque}, e ${res}.`], 'lembL');
    if (comQuem) return __ob.escolher([`Ver ${__ob.P[comQuem].nome} trouxe de volta ${tempo}, quando tentaram ${oque}: ${res}.`, `Com ${__ob.P[comQuem].nome} ali, foi impossível não lembrar de ${tempo}, da vez em que tentaram ${oque} — ${res}.`], 'lembP');
    // Fase 3: lembrança puxada pelo assunto (recuperação por relevância), não só pelo lugar ou pela companhia
    return __ob.escolher([`Não era a primeira vez: ${tempo}, ele já tinha tentado ${oque}, e ${res}.`, `Aquilo lembrava outra tentativa, ${tempo}: ${oque} — e ${res}.`, `Ele pensou na vez, ${tempo}, em que quis ${oque}; ${res}.`], 'lembT');
  };
  /** EV: realiza o texto de um evento com a instância do inventário (número e atributo fixos). */
  __ob.realizarEvento = (t, o, quem) => { const sn = () => (o ? __ob.G.sn(o.n, { i: o, adj: 0.3 }) : 'algo'); return t.replace('{a:O}', 'a ' + sn()).replace('{de:O}', 'de ' + sn()).replace('{em:O}', 'em ' + sn()).replace('{O}', sn()).replace('{P}', quem || 'alguém'); };
  __ob.DICENDI2 = { comentar: ['disse', 'comentou', 'murmurou', 'observou', 'falou'], perguntar: ['perguntou', 'quis saber', 'arriscou'], provocar: ['provocou', 'zombou', 'alfinetou'], avisar: ['avisou', 'advertiu', 'disse baixo'], recusar: ['respondeu', 'retrucou', 'encerrou'], prometer: ['prometeu', 'garantiu', 'disse'], responder: ['respondeu', 'devolveu', 'admitiu', 'concordou'] };
  __ob.ATO = { provocar: 'provocar', perguntar: 'perguntar', prometer: 'prometer', brincar: 'comentar', confortar: 'responder', agradecer: 'responder', ordenar: 'avisar', avisar: 'avisar', revelar: 'comentar', recusar: 'recusar', ameacar: 'avisar' };
  __ob.fonteFisica(); __ob.fonteRelacoes(); // v4.7 · BUG-032: daqui em diante, ferido/vivo e as relações vêm do núcleo
  // v4.7 · BUG-032: auditoria das fontes de verdade (opcoes.auditarFontes): ao fim de cada capítulo, confere os fatos que
  // ainda vivem em mais de um lugar contra o núcleo e conta as divergências (o que diverge é uma realidade contraditória)
  __ob.FONTES = { fisico: { verificados: 0, divergentes: 0 }, posse: { verificados: 0, divergentes: 0 }, local: { verificados: 0, divergentes: 0 }, relacao: { verificados: 0, divergentes: 0, maiorDiferenca: 0 }, saber: { verificados: 0, divergentes: 0 }, fichas: { verificados: 0, divergentes: 0 }, coisas: { verificados: 0, divergentes: 0 }, energia: { verificados: 0, divergentes: 0 }, exemplos: [] };
}

export function preparar4(__ob) {
  __ob.local = __ob.U.lugares[0];
  // v4.3 · P02-D/BUG-030: checkpoint completo — todos os subsistemas, o estado da obra e os geradores aleatórios.
  // A retomada constrói o motor de novo com a mesma configuração, preenche o estado no lugar e segue do capítulo salvo.
  __ob.ESTADO_OBRA = exporEstado({}, { RASTRO: __ob.RASTRO, INT_CENA: __ob.INT_CENA, relPares: __ob.relPares, relExtras: __ob.relExtras, P: __ob.P, U: __ob.U, plano: __ob.plano, ARCO: __ob.ARCO, ARCO_POR_TIPO: __ob.ARCO_POR_TIPO, capitulos: __ob.capitulos, registro: __ob.registro, REGISTRO_VIAJANTE: __ob.REGISTRO_VIAJANTE, emissoesEmTentativa: __ob.emissoesEmTentativa, DIARIO: __ob.DIARIO, saberes: __ob.saberes, escolhasPelaCrenca: __ob.escolhasPelaCrenca, ultimoPorPai: __ob.ultimoPorPai, pensadosObra: __ob.pensadosObra, adaptacoes: __ob.adaptacoes, ultimosArcos: __ob.ultimosArcos, titulosUsados: __ob.titulosUsados, usadas: __ob.usadas, usoMolde: __ob.usoMolde, usoMoldeVelho: __ob.usoMoldeVelho, SATURACAO: __ob.SATURACAO, vistoCap: __ob.vistoCap, LING: __ob.LING, CRIT: __ob.CRIT, OBS: __ob.OBS, HASHES: __ob.HASHES, resumoFrases: __ob.resumoFrases, cont: __ob.cont, agenda: __ob.agenda, protegidos: __ob.protegidos, PESO: __ob.PESO, SEGREDOS: __ob.SEGREDOS, REGRAS_CASCATA: __ob.REGRAS_CASCATA, SIT: __ob.SIT, ...(__ob.CRIA ? { CRIA: __ob.CRIA } : {}) }, {
    dentroDeTentativa: [() => { if (__ob.dentroDeTentativa) throw new Error('checkpoint dentro de um candidato'); return 0; }, () => {}],
    objLidos: [() => __ob.objLidos, (x) => { __ob.objLidos = x; }], sitRef: [() => __ob.sitRef, (x) => { __ob.sitRef = x; }], capAtual: [() => __ob.capAtual, (x) => { __ob.capAtual = x; }],
    barradosK3: [() => __ob.barradosK3, (x) => { __ob.barradosK3 = x; }], local: [() => __ob.local, (x) => { __ob.local = x; }], arquivadosAte: [() => __ob.arquivadosAte, (x) => { __ob.arquivadosAte = x; }], compactadosAte: [() => __ob.compactadosAte, (x) => { __ob.compactadosAte = x; }],
    ...Object.fromEntries(Object.entries(__ob.RNGS).map(([k, r]) => ['rng:' + k, escalarRng(r)])) });
  __ob.SISTEMAS = { NUC: __ob.NUC, MEM: __ob.MEM, AG: __ob.AG, NI: __ob.NI, GC: __ob.GC, CAS: __ob.CAS, E: __ob.E, AF: __ob.AF, MOT: __ob.MOT, OB: __ob.OB, SG: __ob.SG, ARC: __ob.ARC, DIM: __ob.DIM, LI: __ob.LI, PN: __ob.PN, MOTIVO_NARRADO: __ob.MOTIVO_NARRADO, ...(__ob.THM ? { THM: __ob.THM } : {}), ...(__ob.PAR ? { PAR: __ob.PAR } : {}), ...(__ob.HR ? { HR: __ob.HR } : {}), ...(__ob.PMEM ? { MEMP: __ob.MEMP, PMEM: __ob.PMEM } : {}), DISC: __ob.DISC, DLG: __ob.DLG, DIV: __ob.DIV, FOC: __ob.FOC, G: __ob.G, MW: __ob.MW, REL: __ob.REL, RD: __ob.RD, MT: __ob.MT, ...(__ob.APR ? { APR: __ob.APR } : {}), ...(__ob.FRIO ? { FRIO: __ob.FRIO } : {}), ...(__ob.ORC ? { ORC: __ob.ORC } : {}), OBRA: __ob.ESTADO_OBRA };
  __ob.CKA = Math.max(0, Math.floor(Number(__ob.opcoes.checkpointACada) || 0));
  __ob.CTRL = __ob.opcoes.controle || null; // v4.3: { checkpoint, parar } — pedido do chamador (ex.: botão parar do site)
  __ob.CKP = !(__ob.CKA || __ob.opcoes.retomar || __ob.CTRL) ? null : criarCheckpointer({ sistemas: __ob.SISTEMAS, estaticos: dadosDoMotor(), classes: { Objetivos }, versao: __ob.$VERSAO_CHECKPOINT, referencias: { classe: resolverClasse }, fabricas: { ...__ob.FAB, ...__ob.E.FABRICAS, ...__ob.SG.FABRICAS, ...__ob.AG.FABRICAS, ...__ob.NI.FABRICAS } });
  // MN-B03: manifesto da obra no checkpoint. Retomar com outra semente, outro alvo, outro universo ou pacote, ou outro motor
  // é recusado com motivo legível; mudar de propósito exige declarar um ramo novo (opcoes.ramo diferente do salvo).
  __ob.manifestoObra = () => ({ obraId: __ob.opcoes.obraId ?? null, ramo: __ob.opcoes.ramo ?? 'principal', semente: __ob.opcoes.semente ?? null, palavras: __ob.opcoes.palavras ?? null, universo: __ob.U0.id ?? null, versaoPacote: __ob.U0.versao ?? __ob.U0.manifesto?.versao ?? null, pacote: __ob.opcoes.pacote ? hashTexto(JSON.stringify(__ob.opcoes.pacote)) : null, viajante: __ob.opcoes.viajante ? hashTexto(JSON.stringify(__ob.opcoes.viajante)) : null, motor: __ob.$VERSAO_CHECKPOINT });
  __ob.checkpoint = (c) => __ob.CKP.exportar({ capitulo: c, capitulosPlanejados: __ob.nCap, semente: __ob.opcoes.semente ?? null, hashes: [...__ob.HASHES], manifesto: __ob.manifestoObra() });
  // v4.4 · BUG-031: a janela vale só com destino para o que sai (sem ele, nada é apagado) e nunca menor que o maior
  // atraso das regras de cascata + 3 (uma consequência cita a causa alguns capítulos depois)
  __ob.JANELA_MEM = __ob.LIM.historicoEmMemoria && (__ob.ARM || __ob.opcoes.arquivarHistorico) ? Math.max(__ob.LIM.historicoEmMemoria, 3 + Math.max(0, ...__ob.REGRAS_CASCATA.map((r) => r.atraso || 0))) : 0;
  __ob.arquivarPagina = (colecao, chave, pagina) => { const pg = JSON.parse(JSON.stringify(pagina)); __ob.gravarArm(colecao, chave, pg); __ob.opcoes.arquivarHistorico?.({ colecao, chave, ...pg }); __ob.OBS.paginas = (__ob.OBS.paginas || 0) + 1; };
}

export function preparar5(__ob) {
  __ob.C0 = 0;
  if (__ob.opcoes.retomar) { // v4.27 · P02-D-02: confere tudo antes de escrever qualquer estado
    const v = __ob.CKP.verificar(__ob.opcoes.retomar); if (!v.ok) { const e = new Error(v.erro); e.motivo = v.motivo; e.versaoCheckpoint = v.versao; throw e; }
    const m0 = __ob.opcoes.retomar.meta; if (m0.capitulosPlanejados !== __ob.nCap) { const e = new Error(`checkpoint de uma obra com ${m0.capitulosPlanejados} capítulos; pedida com ${__ob.nCap}`); e.motivo = 'obra'; throw e; }
    const ma = m0.manifesto; if (ma) { const mb = __ob.manifestoObra(); const NOMES = { semente: 'semente', palavras: 'alvo de palavras', universo: 'universo', versaoPacote: 'versão do pacote', pacote: 'pacote', viajante: 'viajante', obraId: 'obra' };
      const dif = Object.keys(NOMES).filter((k) => JSON.stringify(ma[k] ?? null) !== JSON.stringify(mb[k] ?? null));
      if (dif.length && mb.ramo === ma.ramo) { const e = new Error(`retomada recusada: ${dif.map((k) => `${NOMES[k]} ${JSON.stringify(ma[k] ?? null)} no checkpoint, ${JSON.stringify(mb[k] ?? null)} pedido`).join('; ')}. Para continuar com outra configuração, declare um ramo novo (opcoes.ramo).`); e.motivo = 'manifesto'; e.campos = dif; throw e; }
      if (dif.length) __ob.$ramificadoDe = { ramo: ma.ramo, capitulo: m0.capitulo, campos: dif }; }
    const meta = __ob.CKP.restaurar(__ob.opcoes.retomar); __ob.C0 = meta.capitulo; __ob.OBS.retomadaEm = __ob.C0; if (__ob.$ramificadoDe) __ob.OBS.ramificadoDe = __ob.$ramificadoDe; }
}
