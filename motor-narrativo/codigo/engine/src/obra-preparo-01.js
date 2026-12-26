/**
 * Motor narrativo — v5.47 · P15-A-01: obra-preparo-01 — parte de gerarObra (obra.js), movida para um módulo próprio.
 * Responsabilidade: v4.0 · multiverso: um viajante (adaptarViajante) assume o papel de protagonista levando identi; v4.59 · BUG-022: o que o viajante trouxe e ainda funciona: um nome do léxico (ou um nome feito na hora, c; v4.51 · P15-C-01 (caminho A): com `experimento.decisaoSeparada`, cada subsistema de decisão tem o seu gera; v4.3 · funções criadas durante a obra são nomeadas (fábrica + argumentos) para entrar no check; Fase 2: núcleo semântico — IDs, histórico de eventos imutável, projeção, grafo, regras (não usa; v4.6 · BUG-031: armazenamento frio síncrono (opcoes.frio: criarFrio(baseArquivo(...)) no Node, baseOPFS.
 * Contrato: recebe o contexto da obra (__ob) e só lê e escreve os campos
 * listados em CONTRATO. Gerado por codemod; o comportamento é o mesmo de antes (texto idêntico pelos hashes).
 */
import { resolverPreferencias, aplicarPreferencias } from './preferencias-calibradas.js';
import { normalizarDramaturgia, ajustarCenasDramaticas, faseDoCapitulo, janelaDeDilema } from './dramaturgia-geracao.js';
import { FORMAS, NOMES_PROSA, PLANO_PILOTO, TEMAS, UNIVERSOS, UNIVERSO_PADRAO, aplicarCanoneAoPlano, cap, carregarPacote, criarAfeto, criarAgentes, criarArcos, criarDimensoes, criarEnredo, criarFrio, criarGrafoCausal, criarHistoricoRetorico, criarLeitorInformacional, criarMemoria, criarMemoriaDePreparacoes, criarMotivos, criarNarrativa, criarNucleo, criarObstaculos, criarOrcamentos, criarParalelos, criarPerguntasNarrativas, criarPoliticaDeMotivo, criarSaga, criarTemas, criarVocabulario, estenderCriterios, estenderFontes, executarAcao, gerador, instalarAcoes, perfisDoElenco, sorteAlvo, tecnicasDoViajante, termosComViajante, validarLimites } from './obra-base.js';
export const CONTRATO = Object.freeze({"responsabilidade":"v4.0 · multiverso: um viajante (adaptarViajante) assume o papel de protagonista levando identi; v4.59 · BUG-022: o que o viajante trouxe e ainda funciona: um nome do léxico (ou um nome feito na hora, c; v4.51 · P15-C-01 (caminho A): com `experimento.decisaoSeparada`, cada subsistema de decisão tem o seu gera; v4.3 · funções criadas durante a obra são nomeadas (fábrica + argumentos) para entrar no check; Fase 2: núcleo semântico — IDs, histórico de eventos imutável, projeção, grafo, regras (não usa; v4.6 · BUG-031: armazenamento frio síncrono (opcoes.frio: criarFrio(baseArquivo(...)) no Node, baseOPFS","modulo":"obra-preparo-01","funcoes":["preparar1","preparar2"],"obra":["$FUNCOES_DE_PROSA","$SUBSISTEMAS_DECISAO","AF","AG","ARC","ARCO","ARCO_POR_TIPO","CAMPOS_REL","CANONE_PLANO","CAUSA_FISICA","CAUSA_REL","DEC","DEC_CENA","DIARIO","DIM","DO_VIAJANTE","DRAM","E","EXP","EXPR","FAB","FIGURANTES","FIM_PREP","FORMA","FRIO","FRIO_PREP","GC","GERACAO_MOLDE","HR","INT_CENA","JANELA","LI","LIM","LIMV","MEM","MEMP","MOT","MOTIVO_NARRADO","NI","NIVEL_CANONE","NOMES_RX","NUC","OB","ORC","P","PAR","PERFIS_ELENCO","PERTENCES","PESO","PMEM","PN","PREF","RASTRO","REGISTRO_VIAJANTE","REL","RNG","RNGP","RNGS","SATURACAO","SEM","SG","SIMULADOS","SIS_PODER","SIT","SUBSISTEMAS","THM","U","U0","VIAJ","VOC","adaptacoes","agenda","ajustarRel","alvoPalavras","anotar","barradosK3","capAtual","capCompleto","capitulos","chamadasDec","chaveMolde","custoTecnica","dentroDeTentativa","diaAgora","ecos","emissoesEmTentativa","emitir","envolverDecisao","escolhasPelaCrenca","escolher","escolherD","fonteFisica","fonteRelacoes","gastarTecnica","hashSem","idDeEnt","mudarRel","nCap","nomeDeOrigem","objLidos","opcoes","pensadosObra","planejando","planejar","plano","plantarPrep","protegidos","raizArco","registrarRel","registro","rel","relDe","relDiario","relDo","relExtras","relPares","ressemear","revelarMandante","rnd","rndD","rndDe","rndPC","saberes","sincObjetivos","sitRef","temCampo","textoFechamento","textoFioAberto","titulosUsados","ultimoPorPai","ultimosArcos","usadas","usoMolde","usoMoldeVelho","vetarResultado","vistaRel","vistaSaber","vistas","vistoCap"],"capitulo":[]});
export const CAMADA = 'configuracao'; // MN-A06

export function preparar1(__ob) {
  __ob.opcoes = { ...__ob.opcoes };
  __ob.U0 = __ob.opcoes.pacote ? carregarPacote(__ob.opcoes.pacote) : UNIVERSOS[__ob.opcoes.universo || UNIVERSO_PADRAO];
  if (!__ob.U0) throw new Error(`universo desconhecido: "${__ob.opcoes.universo}". Disponíveis: ${Object.keys(UNIVERSOS).join(', ')} (ou passe opcoes.pacote)`);
}

export function preparar2(__ob) { // v4.45 · BUG-024
  // v4.0 · multiverso: um viajante (adaptarViajante) assume o papel de protagonista levando identidade e poderes adaptados
  __ob.LIMV = validarLimites(__ob.opcoes.limites); if (__ob.LIMV.erros.length) throw new Error('limites inválidos: ' + __ob.LIMV.erros.join('; '));
  __ob.LIM = __ob.LIMV.limites; // v4.0 · seção 68
  __ob.ORC = __ob.opcoes.orcamentos ? criarOrcamentos(__ob.opcoes.orcamentos, { relogio: __ob.opcoes.relogioOrcamento || Date.now }) : null; // v5.27 · P15-D-01
  __ob.VIAJ = __ob.opcoes.viajante || null;
  // v4.59 · BUG-022: o que o viajante trouxe e ainda funciona: um nome do léxico (ou um nome feito na hora, com o mesmo formato)
  __ob.PERTENCES = (__ob.VIAJ?.inventario || []).map((x) => (typeof x === 'string' ? { nome: x, funciona: true } : x)).filter((x) => x?.nome && x.funciona !== false).map((x) => NOMES_PROSA.find((n) => n.s === x.nome) || { g: /a$|ção$|dade$|gem$/.test(x.nome.split(' ')[0]) ? 'f' : 'm', s: x.nome, p: x.nome.replace(/^(\S+)/, '$1s'), cl: ['peq', 'mini'], amb: ['*'] });
  __ob.U = __ob.VIAJ ? { ...__ob.U0, tecnicas: { ...__ob.U0.tecnicas, G: tecnicasDoViajante(__ob.VIAJ) }, termos: termosComViajante(__ob.U0, __ob.VIAJ) } : __ob.U0;
  __ob.FIGURANTES = __ob.U.figurantes; __ob.VOC = criarVocabulario(__ob.U); // termos do piloto → termos do universo
  // seis formas de arco (Jockers; Reagan et al.): a sorte-alvo do capítulo puxa os desfechos
  __ob.FORMA = FORMAS[__ob.opcoes.arco] ? __ob.opcoes.arco : null;
  // funções do narrador (Parte 25, F2): pesos > 1 dão mais frases da função; < 1, menos
  __ob.PESO = { representar: 1, enunciar: 1, descrever: 1, interiorizar: 1, expor: 1, ...(__ob.opcoes.funcoes || {}) };
  /* MN-D10: sementes separadas — decisao (subsistemas de decisão, cascata, diretor, agentes), prosa (forma de dizer: obra, discurso, diálogo, criatividade, aprendizado) e ensaio (só pré-simulações e ensaios; nunca a obra). Sem `sementes`, tudo sai da `semente` como antes. */
  __ob.SEM = { base: String(__ob.opcoes.semente ?? 'obra'), decisao: String(__ob.opcoes.sementes?.decisao ?? __ob.opcoes.semente ?? 'obra'), prosa: __ob.opcoes.sementes?.prosa != null && String(__ob.opcoes.sementes.prosa) !== String(__ob.opcoes.semente ?? 'obra') ? String(__ob.opcoes.sementes.prosa) : null };
  __ob.RNGS = {}; __ob.RNG = (n) => (__ob.RNGS[n] = gerador((/^(sub:|cascata$|diretor$)/.test(n) ? __ob.SEM.decisao : __ob.SEM.base) + '|' + n)); // v4.3: geradores nomeados (estado no checkpoint)
  __ob.RNGP = (n) => (__ob.SEM.prosa ? (__ob.RNGS[n] = gerador(__ob.SEM.base + '|' + n + '|prosa:' + __ob.SEM.prosa)) : __ob.RNG(n)); // MN-D10: geradores da forma de dizer
  // v4.51 · P15-C-01 (caminho A): com `experimento.decisaoSeparada`, cada subsistema de decisão tem o seu gerador,
  // ressemeado por capítulo com semente derivada de (obra, subsistema, capítulo), e as ações do mundo de cada cena saem de
  // um roteiro sorteado por (obra, capítulo, cena) — a prosa ('obra') só decide a forma de dizer. `sementeLinguagem`
  // troca só a semente da prosa (a perturbação linguística dos testes).
  __ob.EXPR = __ob.opcoes.experimento || {}; __ob.DEC = __ob.EXPR.decisaoSeparada ?? !(__ob.EXPR.decisaoJunta || __ob.EXPR.fluxoAntigo); // v4.56 · P15-C-01: a decisão separada da prosa é o padrão; experimento.decisaoJunta volta ao modo anterior
  __ob.rnd = __ob.EXPR.sementeLinguagem ? (__ob.RNGS.obra = gerador(String(__ob.opcoes.semente ?? 'obra') + '|obra|' + __ob.EXPR.sementeLinguagem)) : __ob.RNGP('obra');
  __ob.SUBSISTEMAS = __ob.$SUBSISTEMAS_DECISAO;
  __ob.rndDe = (n) => (!__ob.DEC ? __ob.rnd : __ob.RNGS['sub:' + n] || __ob.RNG('sub:' + n)); if (__ob.DEC) for (const n of __ob.SUBSISTEMAS) __ob.rndDe(n);
  __ob.hashSem = (t) => { let h = 2166136261; for (const ch of t) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return h | 0; };
  __ob.ressemear = (cap) => { if (!__ob.DEC) return; for (const n of __ob.SUBSISTEMAS) __ob.RNGS['sub:' + n].estadoRng = __ob.hashSem(`${__ob.SEM.decisao === __ob.SEM.base ? (__ob.opcoes.semente ?? 'obra') : __ob.SEM.decisao}|${n}|${cap}`); };
  __ob.rndPC = __ob.rndDe('planoCena');
  // v4.3 · funções criadas durante a obra são nomeadas (fábrica + argumentos) para entrar no checkpoint e ser recriadas
  __ob.FAB = {
    recTecnica: (tc) => () => (__ob.E.mundo.controle[tc] >= 1 ? 'paga' : false),
    recMentira: (mt0) => () => (mt0.desmentida ? 'revelada' : false),
    implicaMandante: () => (k) => [{}, {}, { A: 0.3, X: 1.6, ramo: 1.8 }, { X: 2.2, ramo: 0.8 }, { X: 6, ramo: 0.2, A: 0.2 }][k],
    recMandante: () => () => (__ob.NI.misterios.find((m) => m.id === 'mandante')?.revelacaoFinal ? 'paga' : false),
    recRetorno: (id0, c0) => () => ((__ob.vistoCap.get(id0) ?? 0) > c0 ? 'retornou' : false),
    recPrenuncio: (c) => () => (__ob.capitulos[c + 1] ? (__ob.capCompleto(c + 1).plano.includes('luta') ? 'paga' : 'quebrada') : false),
    recPromessa: (g) => () => (['concluido', 'cumprido'].includes(g.estado) ? 'cumprida' : ['frustrado', 'quebrada', 'abandonado'].includes(g.estado) ? 'quebrada' : false),
  };
  __ob.PREF = resolverPreferencias(__ob.opcoes.preferencias); if (__ob.PREF) __ob.opcoes = aplicarPreferencias(__ob.opcoes, __ob.PREF, { generoUniverso: __ob.U.generoNarrativo || __ob.U.genero, narradorUniverso: __ob.U.narrador }); /* MN-K01: preferências calibradas por gênero e narrador */
  __ob.alvoPalavras = Math.max(1000, Math.min(12000, Number(__ob.opcoes.palavras) || 5000)); if (__ob.opcoes.piso > 0) __ob.alvoPalavras = Math.max(__ob.alvoPalavras, Math.min(15000, Math.round(__ob.opcoes.piso * (__ob.opcoes.piso >= 8000 ? 1.45 : 1.15)))); /* MN-J06: com piso, o alvo interno fica 15% acima (a revisão corta; o piso é conferido depois) */
  __ob.INT_CENA = { atual: null }; // v4.40 · P06-B-02: intenção da cena em curso (vai para as ações que a prosa faz acontecer)
  __ob.RASTRO = new Map(); // v4.29 · P15-F-01: capítulo → { arco, título, cenas, decisão }
  __ob.plano = JSON.parse(JSON.stringify(__ob.opcoes.plano || __ob.U.plano || PLANO_PILOTO));
  __ob.NIVEL_CANONE = __ob.opcoes.fidelidadeCanonica ?? 0.5; __ob.CANONE_PLANO = aplicarCanoneAoPlano(__ob.plano, __ob.U.eventosCanonicos, __ob.NIVEL_CANONE); // v4.0 · seção 63
  // v6 · BUG-016: sem teto arbitrário de 1.000; número inteiro, finito, de 1 a 10 milhões (obras longas pedem limites de memória)
  if (__ob.opcoes.capitulos != null && !(Number.isInteger(Number(__ob.opcoes.capitulos)) && Number(__ob.opcoes.capitulos) >= 1 && Number(__ob.opcoes.capitulos) <= 1e7)) throw new Error(`capítulos inválido: ${__ob.opcoes.capitulos} (inteiro de 1 a 10.000.000)`);
  __ob.nCap = Number(__ob.opcoes.capitulos) || __ob.plano.length; __ob.DRAM = normalizarDramaturgia(__ob.opcoes.dramaturgia); /* MN-G09 */
  // diretor: estende o plano em arcos quando a obra passa do piloto
  __ob.rndD = __ob.RNG('diretor');
  __ob.ARCO = [
    { central: 'treino', titulos: ['Mais rápido que ontem', 'O limite do Infinito', 'Disciplina'], cenas: ['treino', 'interior', 'conversa', 'treino', 'pausa', 'treino', 'interior', 'conversa', 'treino'] },
    { central: 'investigacao', titulos: ['Rastros', 'O que o templo escondia', 'Perguntas sem dono'], cenas: ['viagem', 'investigacao', 'percepcao', 'investigacao', 'interior', 'conversa', 'investigacao', 'pausa', 'interior'] },
    { central: 'luta', contra: 'inimigo', titulos: ['Noite de maldições', 'Mais uma sombra', 'Sem plateia'], cenas: ['investigacao', 'viagem', 'luta', 'cura', 'interior', 'conversa', 'pausa', 'luta', 'interior'] },
    { central: 'conversa', titulos: ['O que não se diz', 'Doces e segredos', 'Uma tarde comum'], cenas: ['pausa', 'conversa', 'interior', 'conversa', 'pausa', 'conversa', 'interior', 'conversa', 'interior'] },
    { central: 'politica', titulos: ['A sala dos velhos', 'Herdeiro', 'Peças no tabuleiro'], cenas: ['politica', 'interior', 'segredo', 'conversa', 'politica', 'pausa', 'interior', 'conversa', 'decisao'] },
  ];
  // jogadas de Propp: cada arco é uma sequência de funções (dano → reparação, ardil → recusa, encontro de aliado, passagem entre reinos)
  __ob.ARCO.push(
    { central: 'luta', contra: 'A2', titulos: ['O preço do contrato', 'Sombras pagas', 'A volta do assassino'], cenas: ['ameaca', 'investigacao', 'conversa', 'luta', 'cura', 'interior', 'conversa', 'pausa', 'decisao'], tipo: 'dano' },
    { central: 'proposta', titulos: ['Uma oferta gentil', 'O monge', 'Palavras doces'], cenas: ['proposta', 'interior', 'conversa', 'segredo', 'pausa', 'conversa', 'interior', 'decisao', 'treino'], tipo: 'ardil' },
    { central: 'alianca', com: 'B2', titulos: ['Um aliado improvável', 'Sombras amigas', 'Dois contra o mundo'], cenas: ['viagem', 'conversa', 'investigacao', 'alianca', 'pausa', 'treino', 'conversa', 'interior', 'pausa'], tipo: 'aliado' },
    { central: 'portal', titulos: ['A fenda', 'Outro céu', 'Do outro lado'], cenas: ['percepcao', 'interior', 'investigacao', 'portal', 'interior', 'conversa', 'viagem', 'decisao', 'pausa'], tipo: 'reino' },
  );
  for (const f of __ob.opcoes.fixos || []) if (__ob.plano[f.capitulo - 1]) Object.assign(__ob.plano[f.capitulo - 1], f);
  __ob.protegidos = new Set(__ob.opcoes.protegidos || []);

  // agentes
  __ob.P = {};
  for (const p of __ob.U.elenco) __ob.P[p.id] = { ...p, energia: 100, ferido: false, vivo: true, saber: new Set(), rel: {} };
  if (__ob.VIAJ) { const v = __ob.VIAJ.identidade; Object.assign(__ob.P.G, { nome: v.nome, genero: v.genero, apelidos: v.apelidos, voz: v.voz, tracos: v.tracos, excecoes: v.excecoes, ferido: __ob.VIAJ.ferimentos.ferido, energia: __ob.VIAJ.ferimentos.energia, saber: new Set(__ob.VIAJ.conhecimentos), inventario: __ob.VIAJ.inventario, ausentes: __ob.VIAJ.ausentes, objetivosAnteriores: __ob.VIAJ.objetivos, memoriasAnteriores: __ob.VIAJ.memorias, viajante: true }); }
  // Fase 2: núcleo semântico — IDs, histórico de eventos imutável, projeção, grafo, regras (não usa o gerador aleatório)
  // v4.6 · BUG-031: armazenamento frio síncrono (opcoes.frio: criarFrio(baseArquivo(...)) no Node, baseOPFS no Worker);
  // com janela de memória e sem frio dado, um frio em memória mantém o mesmo comportamento (sem economia)
  __ob.FRIO = __ob.opcoes.frio || (__ob.LIM.historicoEmMemoria ? criarFrio() : null);
  __ob.NUC = criarNucleo({ universo: __ob.U.nome, personagens: __ob.P, frio: __ob.opcoes.experimento?.entidadesForaQuentes ? null : __ob.FRIO, epistemicaEstrita: !!__ob.opcoes.epistemicaEstrita }); /* MN-E01 */
  __ob.MEM = criarMemoria({ nucleo: __ob.NUC, frio: __ob.FRIO, normalizacaoFixa: __ob.opcoes.experimento?.normalizacaoMaximo ? null : (__ob.opcoes.experimento?.normalizacaoFixa ?? 0.062), consultaSemContexto: !!__ob.opcoes.experimento?.consultaSemContexto, blocosFrios: !__ob.opcoes.experimento?.blocosQuentes }); // v4.16 · BUG-031-09: escala fixa por padrão (A/B: melhor nas 3 amostras) // Fase 3: memória hierárquica sobre o histórico do núcleo
  // Fase 4: agentes BDI (necessidades, personalidade, GOAP, teoria da mente, relações em 18 dimensões, simulação fora de cena)
  __ob.SIMULADOS = __ob.LIM.agentesDetalhados >= 99 ? null : ['A', 'A2', 'X', 'M', 'B', 'B2', ...Object.keys(__ob.P)].filter((k, i, a) => k !== 'G' && __ob.P[k] && a.indexOf(k) === i).slice(0, __ob.LIM.agentesDetalhados);
  __ob.PERFIS_ELENCO = perfisDoElenco(__ob.P, __ob.U.origem); /* P18-B-02: perfis do universo, ou gerados da ficha */
  __ob.AG = criarAgentes({ P: __ob.P, perfis: __ob.PERFIS_ELENCO, nucleo: __ob.NUC, semente: `${__ob.opcoes.sementes?.decisao ?? __ob.opcoes.semente ?? ''}|${__ob.U.nome}`, simulados: __ob.SIMULADOS, fatorPlanejamento: __ob.LIM.fatorPlanejamento, limiteCacheGOAP: __ob.opcoes.experimento?.limiteCacheGOAP ?? 512, evolucaoRelacional: !__ob.opcoes.experimento?.semEvolucaoRelacional, utilidadePorCriterios: !!__ob.opcoes.experimento?.utilidadePorCriterios, custoDeAbandono: !!__ob.opcoes.experimento?.custoDeAbandono, deliberadorCriterios: __ob.opcoes.experimento?.deliberadorCriterios ?? 0, psicologia: __ob.opcoes.experimento?.psicologia ?? 0, conflitoNaGeracao: !!__ob.opcoes.experimento?.conflitoNaGeracao, planosDeMetas: !!__ob.opcoes.experimento?.planosDeMetas, /* P18-C-02: experimento (A/B neutro; como padrão mudava a história de sementes de teste sem ganho) */ ...(__ob.U.origem?.criterios ? { criterios: estenderCriterios(__ob.U.origem.criterios) } : {}), ...(__ob.U.origem?.fontes ? { fontes: estenderFontes(__ob.U.origem.fontes) } : {}) });
  if (__ob.VIAJ?.personalidade && __ob.AG.A.G) { Object.assign(__ob.AG.A.G.tracos, __ob.VIAJ.personalidade); Object.assign(__ob.AG.A.G.tracosBase, __ob.VIAJ.personalidade); }
  // Fase 5: inteligência narrativa (ritmo, HTN + busca em feixe, contratos de cena, preparação e pagamento, mistérios, leitor)
  __ob.NI = criarNarrativa({ nCap: __ob.nCap, rnd: __ob.rndD, genero: __ob.opcoes.genero || __ob.U.genero || 'realista', largura: __ob.LIM.larguraFeixe, ritmoAntigo: !!__ob.opcoes.experimento?.ritmoAntigo, forcaRitmo: __ob.opcoes.experimento?.forcaRitmo ?? 3, faseDoCapitulo: __ob.opcoes.experimento?.ritmoPorPosicao ? null : (cap) => __ob.ARC.faseParaRitmo(cap), controleDiretor: __ob.opcoes.experimento?.controleAntigo || __ob.opcoes.experimento?.ritmoPorPosicao ? null : (cap) => { const sg = __ob.ARC.faseParaRitmo(cap); const ac = __ob.ARC.doCapitulo(cap - 1); const grande = ac.climax && (ac.climaxNiveis || []).some((n) => n !== 'subarco'); return { alvo: __ob.DIM.alvoDe(sg).tensao, medidas: __ob.DIM.ultimos(3).map((x) => ({ cap: x.cap, tensao: x.tensao, acao: x.acao, emocao: x.emocao })), arco: sg?.arco ?? null, fase: sg?.fase ?? null, climax: ac.climax ? (grande ? 'grande' : 'pequeno') : null }; }, /* v4.77 · P07-C-01 */ partes: { semDescompressao: !!__ob.opcoes.experimento?.semDescompressao, semSaturacao: !!__ob.opcoes.experimento?.semSaturacao, semMemoriaTipos: !__ob.opcoes.experimento?.memoriaTipos }, /* v4.78 · P07-C-02 */ pesoFase: __ob.opcoes.experimento?.pesoFase ?? 0 , semAlternativasPrep: !!__ob.opcoes.experimento?.semAlternativasPrep}); // A/B v4.73: ligar a fase ao alvo (0,5 ou 1) melhora o ritmo mas troca notas do texto (0,5: antiga −0,10, t −2,0; 1: emocional −0,47, t −2,5). Fica desligado até a P07-C-01 // v4.73 · P07-A-02: o ritmo segue a fase do arco
  __ob.GC = criarGrafoCausal(__ob.NUC, { semPoda: !!__ob.opcoes.experimento?.causalCompleto, motivos: (e) => __ob.AG.porQueEvento(e) }); /* P18-B-03: por quê de dentro do agente */
  __ob.SIT = { compostas: 0, invalidas: 0, usadas: 0, narradas: 0, porConflito: {}, porCena: {}, historico: [], ultimas: [] }; /* P12-A-01: situações compostas (estado da obra, entra no checkpoint) */
  __ob.MOTIVO_NARRADO = criarPoliticaDeMotivo(undefined, { limite: __ob.opcoes.experimento?.limiteMotivoExplicado ?? 0.5, janelaRepeticao: __ob.opcoes.experimento?.janelaSilencio ?? 0 }); /* subtexto atrás do experimento subtextoDeMotivo (o A/B não aprovou como padrão); sem ele, a política só mede */ /* P18-B-03: o narrador revela o motivo só quando serve */ // grafo causal tipado sobre o histórico do núcleo
  __ob.dentroDeTentativa = 0; __ob.emissoesEmTentativa = {}; __ob.DIARIO = []; // diário do candidato: desfaz o que ele mudou fora do núcleo
  __ob.anotar = (fn) => { if (__ob.dentroDeTentativa && !__ob.EXP.semTransacaoProsa && !__ob.planejando) __ob.DIARIO.push(fn); }; // v4.2 · P01-B: rastreia emissão definitiva feita por candidato
  // v4.7 · BUG-032: "ferido" e "vivo" de cada personagem têm uma fonte só, o núcleo. Ler consulta a projeção (com a
  // transação aberta); escrever emite o acontecimento (ferir, curar, morrer), que passa pelas restrições e fica no histórico
  // v4.7 · BUG-032: as relações entre personagens também têm uma fonte só, o núcleo. P[a].rel[b] é uma vista: ler consulta
  // a projeção; escrever (inclusive r.confianca = …) emite mudar_relacao com o valor novo. Os pares e campos usados ficam
  // registrados para a vista se comportar como o objeto de antes (mesmas chaves, mesma ordem)
  __ob.CAMPOS_REL = ['afeto', 'confianca', 'medo', 'respeito', 'rivalidade'];
  __ob.relPares = new Map(); __ob.relExtras = new Map(); __ob.vistas = new Map(); __ob.CAUSA_REL = null;
  __ob.temCampo = (k, c) => __ob.CAMPOS_REL.includes(c) || !!__ob.relExtras.get(k)?.includes(c);
  __ob.ajustarRel = (a, b, c, x) => {
    const k = a + '|' + b; if (!__ob.CAMPOS_REL.includes(c)) { const l = __ob.relExtras.get(k) || __ob.relExtras.set(k, []).get(k); if (!l.includes(c)) l.push(c); }
    const antes = __ob.NUC.relacaoDe(a, b, c); if (x === antes) return;
    __ob.emitir('mudar_relacao', { agente: a, paciente: b, delta: +(x - antes).toFixed(4), valor: x }, { campo: c, intencao: __ob.CAUSA_REL?.intencao ?? 'mudança de relação', fonte: 'relacao' });
  };
  __ob.vistaRel = (a, b) => { const k = a + '|' + b; let v = __ob.vistas.get(k); if (v) return v;
    v = new Proxy({}, { get: (_, c) => (typeof c === 'string' && __ob.temCampo(k, c) ? __ob.NUC.relacaoDe(a, b, c) : undefined), set: (_, c, x) => { __ob.ajustarRel(a, b, c, x); return true; }, has: (_, c) => __ob.temCampo(k, c),
      ownKeys: () => [...__ob.CAMPOS_REL, ...(__ob.relExtras.get(k) || [])], getOwnPropertyDescriptor: (_, c) => (__ob.temCampo(k, c) ? { enumerable: true, configurable: true, writable: true, value: __ob.NUC.relacaoDe(a, b, c) } : undefined), deleteProperty: () => true });
    __ob.vistas.set(k, v); return v; };
  __ob.relDe = new Map(); __ob.relDiario = []; /* MN-L07: pares criados e tirados dentro de tentativas (zerado ao sair da mais externa) */
  __ob.relDo = (a) => { let r = __ob.relDe.get(a); if (r) return r;
    const pares = () => __ob.relPares.get(a) || [];
    r = new Proxy({}, { get: (_, b) => (typeof b === 'string' && pares().includes(b) ? __ob.vistaRel(a, b) : undefined),
      set: (_, b, obj) => { const l = __ob.relPares.get(a) || __ob.relPares.set(a, []).get(a); if (!l.includes(b)) { l.push(b); if (__ob.dentroDeTentativa > 0) __ob.relDiario.push({ x: a, b, add: true }); } for (const [c, x] of Object.entries(obj || {})) if (x !== 0 || !__ob.CAMPOS_REL.includes(c)) __ob.vistaRel(a, b)[c] = x; return true; },
      has: (_, b) => pares().includes(b), ownKeys: () => [...pares()], getOwnPropertyDescriptor: (_, b) => (pares().includes(b) ? { enumerable: true, configurable: true, writable: true, value: __ob.vistaRel(a, b) } : undefined), deleteProperty: (_, b) => { const l = __ob.relPares.get(a); const i = l ? l.indexOf(b) : -1; if (i >= 0) { l.splice(i, 1); if (__ob.dentroDeTentativa > 0) __ob.relDiario.push({ x: a, b, add: false }); } return true; } }); // v4.44: tirar o par (a tentativa descartada que o criou)
    __ob.relDe.set(a, r); return r; };
  __ob.fonteRelacoes = () => {
    if (__ob.EXP.semNucleo) return;
    for (const id of Object.keys(__ob.P)) { const ini = __ob.P[id].rel || {}; delete __ob.P[id].rel; Object.defineProperty(__ob.P[id], 'rel', { enumerable: true, configurable: true, get: () => __ob.relDo(id), set: () => { throw new Error('rel é uma vista do núcleo'); } }); for (const [b, x] of Object.entries(ini)) __ob.relDo(id)[b] = x; }
  };
  __ob.CAUSA_FISICA = null; // causas e intenção do que está acontecendo agora (a resolução de uma cena)
  __ob.fonteFisica = () => {
    if (__ob.EXP.semNucleo) return;
    for (const id of Object.keys(__ob.P)) {
      const p = __ob.P[id]; const f0 = !!p.ferido, v0 = p.vivo !== false; delete p.ferido; delete p.vivo;
      Object.defineProperty(p, 'ferido', { enumerable: true, configurable: true, get: () => !!__ob.NUC.fisicoDe(id).ferido, set: (x) => { if (!!x !== !!__ob.NUC.fisicoDe(id).ferido) __ob.emitir(x ? 'ferir' : 'curar', { paciente: id }, { causas: __ob.CAUSA_FISICA?.causas || [], intencao: __ob.CAUSA_FISICA?.intencao || (x ? 'ficou ferido' : 'sarou'), fonte: 'personagem' }); } });
      Object.defineProperty(p, 'vivo', { enumerable: true, configurable: true, get: () => __ob.NUC.fisicoDe(id).vivo !== false, set: (x) => { if (x === false && __ob.NUC.fisicoDe(id).vivo !== false) __ob.emitir('morrer', { paciente: id }, { causas: __ob.CAUSA_FISICA?.causas || [], intencao: __ob.CAUSA_FISICA?.intencao || 'morreu', fonte: 'personagem' }); else if (x !== false && __ob.NUC.fisicoDe(id).vivo === false) throw new Error(`${id} está morto no núcleo: não volta por atribuição`); } });
      if (f0) p.ferido = true; if (!v0) p.vivo = false;
      // v4.10 · P03-C-03: energia também mora no núcleo; mudar é um acontecimento direto (como antes, não é desfeito com o candidato)
      { /* MN-K04: energia sempre no núcleo (o modo energiaAntiga foi removido) */ const e0 = p.energia; delete p.energia; __ob.NUC.emitir('mudar_estado', { objeto: __ob.NUC.entidade('pers:' + id), atributo: 'energia', valor: e0 }, { fonte: 'personagem', intencao: 'energia inicial' }); Object.defineProperty(p, 'energia', { enumerable: true, configurable: true, get: () => __ob.NUC.estadoDe(id, 'energia') ?? e0, set: (x) => { if (x !== (__ob.NUC.estadoDe(id, 'energia') ?? e0)) __ob.NUC.emitir('mudar_estado', { objeto: __ob.NUC.entidade('pers:' + id), atributo: 'energia', valor: x }, { fonte: 'personagem', intencao: 'energia' }); } }); }
      // v4.10 · P03-C-01: a ficha de conhecimento também é vista do núcleo — saber.add emite o acontecimento 'saber'
      if (!__ob.EXP.saberAntigo) { const s0 = [...(p.saber || [])]; delete p.saber; const vista = __ob.vistaSaber(id); Object.defineProperty(p, 'saber', { enumerable: true, configurable: true, get: () => vista, set: () => { throw new Error('saber é uma vista do núcleo'); } });
      for (const f of s0) vista.add(f); }
    }
  };
  // v4.10 · P03-D-04: técnica usada = operador do sistema de poder do pacote (custo, limite e fracasso declarados em acoes.json)
  __ob.SIS_PODER = __ob.U.origem?.acoes?.sistema || null;
  if (!__ob.opcoes.experimento?.semNucleo) instalarAcoes(__ob.NUC, { pacote: __ob.U.origem });
  // v4.22 · P04-A-04: a técnica praticada pode custar menos energia (domínio por técnica). A/B com o mesmo avaliador piorou (fator 0,5: nova −0,10; 0,2: multi −0,15) — fica em experimento.procedural
  __ob.custoTecnica = (id, t) => (!__ob.opcoes.experimento?.procedural || !__ob.SIS_PODER ? t.custo : Math.max(1, Math.round(t.custo * (1 - (__ob.opcoes.experimento?.fatorProcedural ?? 0.5) * __ob.MEM.dominio(id, __ob.SIS_PODER.operador + ':' + t.nome)))));
  __ob.gastarTecnica = (id, t) => { const custo = __ob.custoTecnica(id, t); if (__ob.opcoes.experimento?.semNucleo || !__ob.SIS_PODER) { __ob.P[id].energia -= custo; return; } executarAcao(__ob.NUC, __ob.SIS_PODER.operador, { agente: id, tema: t.nome, custo }, { tentativa: false, pacote: __ob.U.origem, intencao: 'usar ' + t.nome }); };
  /** Vista do conhecimento de um personagem no núcleo, com a interface de Set que o resto do código usa. */
  __ob.vistaSaber = (id) => ({
    has: (f) => __ob.NUC.sabe(id, f),
    add(f) { if (!__ob.NUC.sabe(id, f)) __ob.emitir('saber', { agente: id, fato: f }, { intencao: 'ficha', fonte: 'personagem' }); return this; },
    get size() { return __ob.NUC.fatosDe(id).length; },
    [Symbol.iterator]: () => __ob.NUC.fatosDe(id)[Symbol.iterator](),
    forEach: (fn) => __ob.NUC.fatosDe(id).forEach((f) => fn(f, f)),
  });
  __ob.planejando = 0; // v4.26 · P03-G-01: emissões do plano da frase são definitivas (o evento vem antes do texto)
  __ob.emitir = (...a) => { if (__ob.dentroDeTentativa && !a[2]?.transacional && !__ob.planejando && !a[2]?.planejado) { if (__ob.opcoes.auditarTransacoes) __ob.emissoesEmTentativa[a[0]] = (__ob.emissoesEmTentativa[a[0]] || 0) + 1; if (!__ob.EXP.semTransacaoProsa) a[2] = { ...(a[2] || {}), transacional: true }; } return __ob.EXP.semNucleo ? null : __ob.NUC.emitir(...a); };
  __ob.objLidos = 0; // objetivos: toda transição do registro de objetivos vira evento (promessas, metas, ameaças)
  __ob.sincObjetivos = (O) => { if (!O?.log) return; for (; __ob.objLidos < (O.baseLog || 0) + O.log.length; __ob.objLidos++) { const x = O.log[__ob.objLidos - (O.baseLog || 0)]; __ob.emitir('objetivo', { agente: x.dono, objetivo: { id: x.id, descricao: x.descricao, tipo: x.tipo, dono: x.dono }, estado: x.para }, { intencao: x.causa || null }); } };
  __ob.rel = (a, b) => (__ob.P[a].rel[b] ||= { afeto: 0, confianca: 0, medo: 0, respeito: 0, rivalidade: 0 });
  // v4.87 · P05-F-01: mudança de relação do enredo que antes era escrita direto: agora passa pelo registro (com causa e pela
  // vista do núcleo), sem as derivações nos agentes e sem a cobrança adiada — o mesmo efeito de antes, agora rastreável
  __ob.registrarRel = (a, b, campo, d, cap0, causa) => { const r = __ob.rel(a, b); const antes = r[campo]; __ob.CAUSA_REL = { intencao: causa }; r[campo] = Math.max(-10, Math.min(10, r[campo] + d)); __ob.CAUSA_REL = null; if (r[campo] !== antes) __ob.registro.push({ capitulo: cap0, entidade: __ob.P[a].nome, componente: `relação com ${__ob.P[b].nome} · ${campo}`, antes, depois: r[campo], causa }); };
  __ob.mudarRel = (a, b, campo, d, cap0, causa) => { /* v4.7: o acontecimento sai da atribuição em r[campo] (vista do núcleo), com esta causa */ if (__ob.dentroDeTentativa) { const rAg = __ob.AG.R[a]?.[b] ? { ...__ob.AG.R[a][b] } : null; const nh = __ob.AG.historicoRel?.length ?? 0; const r0 = { ...__ob.rel(a, b) }; const nReg = __ob.registro.length; __ob.anotar(() => { if (rAg) Object.assign(__ob.AG.R[a][b], rAg); else if (__ob.AG.R[a]) delete __ob.AG.R[a][b]; if (__ob.AG.historicoRel) __ob.AG.historicoRel.length = nh; __ob.registro.length = nReg; }); /* a relação volta sozinha: o núcleo descarta a transação */ void r0; } __ob.AG.deEnredo(a, b, campo, d, causa, cap0); const r = __ob.rel(a, b); const antes = r[campo]; __ob.CAUSA_REL = { intencao: causa }; r[campo] = Math.max(-10, Math.min(10, r[campo] + d)); __ob.CAUSA_REL = null; __ob.registro.push({ capitulo: cap0, entidade: __ob.P[a].nome, componente: `relação com ${__ob.P[b].nome} · ${campo}`, antes, depois: r[campo], causa });
    // K2: mágoa grande não some — volta dias depois como cobrança
    if ((d <= -2 || (antes > -2 && r[campo] <= -2)) && ['afeto', 'confianca', 'respeito'].includes(campo) && (a === 'G' || b === 'G') && __ob.agenda.length < 40) __ob.agenda.push({ dia: __ob.REL.dia + 3 + Math.floor(__ob.rnd() * 6), quem: a === 'G' ? b : a, motivo: causa, desde: cap0 }); };
  __ob.registro = []; __ob.REGISTRO_VIAJANTE = []; // v4.4: o que saiu do registro e a travessia de universo ainda lê
  __ob.DO_VIAJANTE = (r) => r.componente === 'conhecimento' || r.componente === 'objetivo da cena';
  __ob.sitRef = null; // K4: o que foi plantado e colhido prepara o próximo desfecho
  __ob.opcoes.vies = () => (__ob.FORMA ? 0.4 * sorteAlvo(__ob.FORMA, __ob.capAtual, __ob.nCap) : 0) + (__ob.sitRef?.bonusDesfecho || 0);
  // v4.80 · P07-D-02: o enredo consulta o modelo do leitor antes de aceitar um resultado (o absurdo é vetado)
  __ob.raizArco = (g) => { let x = g, n = 0; while (x && x.escala === 'curto' && x.pai && n++ < 20) x = __ob.E.O.porId(x.pai); return x && x.escala !== 'curto' ? x.id : null; };
  __ob.vetarResultado = __ob.opcoes.experimento?.semVetoAbsurdo ? null : ({ tipo, g, res, dist, cap, contra, outro }) => {
    const arco = __ob.raizArco(g) ?? __ob.E.foco?.(tipo)?.id ?? null; const fase = arco ? __ob.ARC.arco(arco)?.fase : null;
    const falha = res === 'nao' || res === 'naoEPior'; const preparado = falha ? (contra || !!__ob.P.G?.ferido || ['complicacao', 'escalada', 'crise'].includes(fase)) : (outro || ['desenvolvimento', 'climax'].includes(fase));
    return __ob.LI.avaliarResultado({ cap, arco, objetivo: g?.id ?? null, res, dist, preparado, tipo });
  };
  __ob.E = criarEnredo(__ob.P, __ob.rndDe('enredo'), (l, k, o) => (__ob.DEC ? __ob.escolherD(l, 'enr:' + k, __ob.rndDe('enredo')) : __ob.escolher(l, k, o)), __ob.vetarResultado ? { ...__ob.opcoes, vetarResultado: __ob.vetarResultado } : __ob.opcoes);
  if (!__ob.opcoes.experimento?.relacoesSemCausa) __ob.E.definirGancho('cumprida', (p, cap) => { __ob.registrarRel(p.para, 'G', 'confianca', 2, cap, `${__ob.P.G.nome} cumpriu a promessa de ${p.descricao}`); __ob.AG.reputacao('G', 0.5, `cumpriu a promessa de ${p.descricao}`, cap, [p.para]); }); // v4.87 · P05-F-01
  // Parte 23: afeto (emoção, humor, temperamento), motivos (16 desejos, hierarquia ser → ação), obstáculos e gatilhos
  __ob.capAtual = 1;
  __ob.AF = criarAfeto(__ob.P, __ob.rndDe('afeto'), (l, k) => (__ob.DEC ? __ob.escolherD(l, 'af:' + k, __ob.rndDe('afeto')) : __ob.escolher(l, k)), (a, b, campo, d, causa) => __ob.mudarRel(a, b, campo, d, __ob.capAtual, causa));
  __ob.MOT = criarMotivos(__ob.P, __ob.rnd, (l, k) => __ob.escolher(l, k), (id) => __ob.E.O.naLista(id), __ob.PERFIS_ELENCO); /* MN-L07: busca binária (a lista está em ordem de id) em vez de find */
  __ob.OB = criarObstaculos(__ob.rnd, (l, k) => __ob.escolher(l, k));
  __ob.saberes = {}; // K3: quem sabe de cada fato (o protagonista sabe tudo o que viveu)
  __ob.barradosK3 = 0;
  __ob.SG = criarSaga({ P: __ob.P, E: __ob.E, AF: __ob.AF, MOT: __ob.MOT, OB: __ob.OB, rnd: __ob.rndDe('saga'), esc: (l, k) => (__ob.DEC ? __ob.escolherD(l, 'sg:' + k, __ob.rndDe('saga')) : __ob.escolher(l, k)), nCap: __ob.nCap, opcoes: __ob.opcoes });
  __ob.ARC = criarArcos({ nomeDe: (x) => __ob.P[x]?.nome ?? x }); // v4.71 · P07-A-01: arcos simultâneos com identidade e estado, lidos dos objetivos
  __ob.DIM = criarDimensoes({ genero: __ob.opcoes.generoNarrativo || __ob.U.generoNarrativo || __ob.opcoes.genero || __ob.U.genero || 'realista', metasUniverso: __ob.U.metasDiretor }); // v4.75 · P07-B-01: 28 dimensões por cena, capítulo, arco e obra; v4.76 · P07-B-02: metas por gênero, arco e cena (só mede e compara)
  __ob.LI = criarLeitorInformacional(); // v4.79 · P07-D-01: suspense, curiosidade e surpresa pelo modelo do leitor (bits)
  __ob.PN = criarPerguntasNarrativas(); // v4.81 · P07-E-01: perguntas narrativas persistentes (seção 67) e gestão da estagnação
  // v4.83 · P07-G-01: tema principal e motivos (seção 71) — do manifesto ou do perfil do protagonista; pesam nas escolhas sem obrigar menção
  __ob.THM = __ob.opcoes.experimento?.semTema ? null : criarTemas({ perfil: __ob.MOT.perfil('G'), declarados: __ob.U.temas || null, genero: __ob.P.G?.genero || 'm', rnd: __ob.rndDe('tema') });
  // v4.84 · P07-G-02: paralelismos e contrastes entre arcos (a forma de cada arco, comparada); a reflexão no texto passa pelo A/B
  // v4.85 · P07-F-01: preparações na memória persistente — o plantio vira episódio pendente; o pagamento o procura na memória
  // a memória do narrador é uma memória episódica própria (a mesma máquina: índice, frio, canal de pendências), para o plantio
  // não mexer nas lembranças dos personagens; no frio, as chaves dela têm prefixo
  __ob.FRIO_PREP = __ob.FRIO && { gravar: (c, k, v) => __ob.FRIO.gravar('prep.' + c, k, v), ler: (c, k) => __ob.FRIO.ler('prep.' + c, k), apagar: (c, k) => __ob.FRIO.apagar('prep.' + c, k), tem: (c, k) => __ob.FRIO.tem('prep.' + c, k) };
  __ob.MEMP = __ob.opcoes.experimento?.semMemoriaPreparacoes ? null : criarMemoria({ frio: __ob.FRIO_PREP, normalizacaoFixa: 0.062 });
  __ob.PMEM = __ob.MEMP && criarMemoriaDePreparacoes({ MEM: __ob.MEMP });
  __ob.diaAgora = () => { try { return __ob.REL.dia; } catch { return 0; } }; // o relógio nasce depois das primeiras preparações
  __ob.plantarPrep = (p, texto, cap) => { if (__ob.PMEM && p && p.estado === 'aberta' && !p.memoria) __ob.PMEM.plantar(p, { cap, texto, dia: __ob.diaAgora() }); };
  __ob.ecos = []; // pagamentos que a obra pode narrar (experimento ecoPreparacoes)
  __ob.FIM_PREP = { feito: false }; // v4.86: o registro dos fios em aberto no fim acontece uma vez
  // v4.86 · P07-F-02: como se diz o fechamento de uma preparação (a janela passou sem pagamento) e o fio que fica em aberto no fim
  __ob.nomeDeOrigem = (o) => (/^mentira de (.+)$/.exec(o || '') || [])[1];
  __ob.textoFechamento = (f) => { const S = __ob.P.G.nome; const nome = f.outro && __ob.P[f.outro]?.nome;
    return { 'adiada para depois': f.tipo === 'habilidade' ? `${S} deixou o ${f.descricao} para depois; agora havia coisa mais urgente.` : null, despedida: nome && __ob.P[f.outro].vivo !== false ? `${S} entendeu que talvez não visse ${nome} tão cedo.` : null,
      quebrada: f.tipo === 'promessa' ? `A promessa de ${f.descricao} tinha ficado para trás, e ${S} sabia que não ia cumpri-la.` : null, arquivada: f.descricao ? `${S} guardou o que tinha visto, ${f.descricao}, sem saber ainda o que queria dizer.` : null,
      mantida: __ob.nomeDeOrigem(f.origem) ? `Ninguém tinha desmentido ${__ob.nomeDeOrigem(f.origem)}, e a mentira continuava de pé.` : null }[f.alternativa] || null; };
  __ob.textoFioAberto = (p) => { const S = __ob.P.G.nome; const nome = p.outro && __ob.P[p.outro]?.nome;
    return { habilidade: `O ${p.descricao} ainda não era dele, mas um dia seria.`, pista: p.descricao ? `Ainda havia ${p.descricao}, e ${S} não sabia o que aquilo queria dizer.` : null, promessa: `Ainda faltava ${p.descricao}, e ${S} não tinha esquecido.`, personagem: nome && __ob.P[p.outro].vivo !== false ? `${S} pensou em ${nome}, que não via fazia tempo.` : null }[p.tipo] || null; };
  __ob.HR = __ob.opcoes.experimento?.retoricaLivre ? null : criarHistoricoRetorico(); // v4.92 · P08-C-04: o que já foi narrado (e afirmado como primeira vez), com o dia
  __ob.PAR = __ob.opcoes.experimento?.semParalelos ? null : criarParalelos({ tema: __ob.THM?.principal ? TEMAS[__ob.THM.principal].chaves : null, protagonista: 'G', nomeDe: (x) => __ob.P[x]?.nome ?? x, narrar: !!__ob.opcoes.experimento?.reflexaoParalelos });
  // v4.82 · P07-E-02: revela o mandante (o diretor recusa se faltar pista) e explica as falsas pistas — no máximo duas, a dos
  // inocentes que mais pareceram culpados, com o que eles estavam de fato fazendo
  __ob.revelarMandante = (cap, frase, escolher) => {
    const mr = __ob.NI.revelar('mandante', 'X', cap); if (!mr || __ob.opcoes.experimento?.semExplicarFalsas) return mr;
    const mai = (t) => t.charAt(0).toUpperCase() + t.slice(1);
    for (const ex of (mr.explicacoes || []).filter((x) => x.explicacao && __ob.P[x.suspeito]).slice(0, 2)) {
      const varios = ex.evidencias > 1; const sinais = varios ? 'os sinais que pareciam apontar para ' : 'o sinal que parecia apontar para ';
      const formas = [`agora as outras peças também se encaixavam: ${ex.explicacao}; ${sinais}${__ob.P[ex.suspeito].nome} nunca ${varios ? 'tiveram' : 'teve'} a ver com ${mr.pergunta}.`, `${sinais}${__ob.P[ex.suspeito].nome} se explicava${varios ? 'm' : ''} agora: ${ex.explicacao}, e nada daquilo tinha a ver com ${mr.pergunta}.`];
      const primeira = escolher(formas, 'explicaFalsa'); // v4.93: se a forma sorteada repete um trecho recente, tenta a outra
      for (const f of [primeira, ...formas.filter((x) => x !== primeira)]) if (frase(mai(f), { tipo: 'interior', quem: 'G', funcao: 'explicar', central: true, fonte: 'mistério: falsa pista explicada', revela: 'mandante' }, 'medio')) { ex.narrada = cap; ex.textoNarrado = mai(f); break; }
    }
    return mr;
  };
  // v4.52 · P15-C-04: no modo decisaoSeparada, cada chamada ao enredo, à saga e ao afeto sorteia de uma semente própria —
  // (obra, subsistema, método, capítulo, cena, n-ésima chamada desse método na cena) —, então o que a prosa chamou antes
  // não desloca os sorteios das decisões
  __ob.DEC_CENA = 0; __ob.chamadasDec = new Map();
  __ob.$FUNCOES_DE_PROSA = new Set(['afeto.valencia', 'afeto.dominante', 'afeto.frase', 'afeto.sentir', 'afeto.tipoDePensamento', 'afeto.pensamento', 'afeto.corpoAtual', 'afeto.sentimentoAtual', 'metas.focaliza', 'enredo.falaDeFato', 'enredo.sequela']); // MN-D10: chamadas que só decidem a forma de dizer
  __ob.envolverDecisao = (nome, obj) => { if (__ob.DEC) for (const k of Object.keys(obj)) { const d = Object.getOwnPropertyDescriptor(obj, k); if (!d || typeof d.value !== 'function' || !d.writable) continue; const f = d.value; obj[k] = (__ob.SEM.prosa && __ob.$FUNCOES_DE_PROSA.has(`${nome}.${k}`)) ? (...a) => { /* MN-D10: com semente de prosa própria, função de dizer sorteia da prosa e devolve o gerador de decisão como estava */ const g = __ob.RNGS['sub:' + nome]; const salvo = g.estadoRng; const ch = `prosa:${__ob.SEM.prosa}|${nome}|${k}|${__ob.capAtual}|${__ob.DEC_CENA}`; const n = (__ob.chamadasDec.get(ch) || 0) + 1; __ob.chamadasDec.set(ch, n); g.estadoRng = __ob.hashSem(`${ch}|${n}`); try { return f.apply(obj, a); } finally { g.estadoRng = salvo; } } : (...a) => { const ch = `${nome}|${k}|${__ob.capAtual}|${__ob.DEC_CENA}`; const n = (__ob.chamadasDec.get(ch) || 0) + 1; __ob.chamadasDec.set(ch, n); __ob.RNGS['sub:' + nome].estadoRng = __ob.hashSem(`${__ob.opcoes.semente ?? 'obra'}|${ch}|${n}`); return f.apply(obj, a); }; } };
  for (const [nome, obj] of [['enredo', __ob.E], ['saga', __ob.SG], ['afeto', __ob.AF]]) __ob.envolverDecisao(nome, obj);
  __ob.escolhasPelaCrenca = [];
  __ob.ultimoPorPai = new Map(); // último desfecho por objetivo maior (para o alívio: deu certo depois de dar errado)
  __ob.pensadosObra = new Set();
  __ob.NOMES_RX = new RegExp('(^|[^\\p{L}])(' + __ob.U.elenco.flatMap((p) => [p.nome, ...(p.apelidos || [])]).concat(['ele', 'ela', 'Ele', 'Ela']).map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).sort((a, b) => b.length - a.length).join('|') + ')(?![\\p{L}])', 'gu');
  __ob.adaptacoes = {}; // A6: frase de adaptação do oponente, a usar no próximo encontro
  // diretor por objetivos (D4): depois do piloto, cada capítulo nasce do objetivo mais urgente
  __ob.ARCO_POR_TIPO = { treino: __ob.ARCO[0], investigacao: __ob.ARCO[1], luta: __ob.ARCO[2], conversa: __ob.ARCO[3], politica: __ob.ARCO[4], dano: __ob.ARCO[5], ardil: __ob.ARCO[6], aliado: __ob.ARCO[7], reino: __ob.ARCO[8], contencao: { central: 'luta', contra: 'A', titulos: ['O amigo do outro lado', 'Maldições na cidade', 'O que sobra de uma amizade'], cenas: ['investigacao', 'conversa', 'viagem', 'luta', 'cura', 'interior', 'conversa', 'decisao', 'pausa'] } };
  __ob.titulosUsados = new Set(__ob.plano.map((p) => p.titulo));
  __ob.ultimosArcos = [];
  __ob.planejar = (c) => {
    if (!__ob.EXP.ritmoPorPosicao) __ob.ARC.faseParaRitmo(c + 1); // v4.73 · P07-A-02: fixa a fase do capítulo antes de planejá-lo (também nos capítulos da saga)
    if (__ob.SG.ativa(c + 1) && (!__ob.plano[c] || (__ob.opcoes.sagaDesde != null && c + 1 >= __ob.opcoes.sagaDesde))) { __ob.plano[c] = __ob.SG.planejarCapitulo(c); let t0 = __ob.plano[c].titulo, k = 2; while (__ob.titulosUsados.has(__ob.plano[c].titulo)) __ob.plano[c].titulo = `${t0} (${k++})`; __ob.titulosUsados.add(__ob.plano[c].titulo); }
    if (!__ob.plano[c]) {
      __ob.E.definirViesRitmo(__ob.EXP.semNarrativa ? null : __ob.NI.viesArco(c + 1));
      if (__ob.DRAM) __ob.AG.definirJanelaDilema(janelaDeDilema(faseDoCapitulo(c + 1, __ob.nCap), __ob.DRAM)); /* MN-G09: na crise, um dilema entre objetivos opostos */
      const tipo = __ob.E.arcoUrgente(__ob.ultimosArcos, __ob.EXP.diretorDecide ? null : (cand) => __ob.AG.decidirArco('G', c + 1, cand, { peso: __ob.EXP.pesoDeliberacao ?? 0.6 }));
      __ob.ultimosArcos.push(tipo); if (__ob.ultimosArcos.length > 6) __ob.ultimosArcos.shift();
      const decisaoArco = __ob.EXP.diretorDecide ? { decisor: 'diretor', escolha: tipo } : { decisor: 'protagonista', ...(__ob.AG.ultimaDecisaoArco()?.cap === c + 1 ? __ob.AG.ultimaDecisaoArco() : { escolha: tipo }) }; // v4.29 · P15-F-01: a decisão que gerou o capítulo
      const a = __ob.ARCO_POR_TIPO[tipo] || __ob.ARCO[3];
      let cenas = [...a.cenas]; let metodoPlano = null;
      // Fase 5: a ordem (e, quando o estado pede, a composição) das cenas sai do HTN com busca em feixe; o embaralhamento antigo fica no experimento
      if (__ob.EXP.semNarrativa) for (let i = cenas.length - 1; i > 0; i--) { const j = Math.floor(__ob.rndD() * (i + 1)); [cenas[i], cenas[j]] = [cenas[j], cenas[i]]; }
      else { const pl = __ob.NI.planejarCapitulo(c + 1, { cenas, central: a.central, arco: tipo, ferido: __ob.P.G.ferido, tema: __ob.THM && !__ob.EXP.semMetodoTema ? __ob.THM.sugerir(c + 1, cenas) : null }); cenas = pl.cenas; metodoPlano = pl.metodo; }
      let titulo = a.titulos.find((t) => !__ob.titulosUsados.has(t));
      if (!titulo) { const foco = __ob.E.foco(tipo); const b0 = foco ? cap(foco.descricao) : a.titulos[0]; titulo = b0; let k = 2; while (__ob.titulosUsados.has(titulo)) titulo = `${b0}, parte ${k++}`; }
      __ob.titulosUsados.add(titulo);
      const contra = tipo === 'dano' ? (__ob.E.mundo.toji === 'ativo' ? 'A2' : 'inimigo') : a.contra;
      const com = tipo === 'aliado' ? __ob.E.alvoAliado() : a.com;
      __ob.plano[c] = { titulo, central: a.central, contra, com, cenas, arco: tipo, decisaoArco, ...(metodoPlano ? { metodo: metodoPlano } : {}) };
      for (const f of __ob.opcoes.fixos || []) if (f.capitulo === c + 1) Object.assign(__ob.plano[c], f);
    }
    if (__ob.DRAM && !__ob.plano[c].dramaturgia) { const r = ajustarCenasDramaticas(__ob.plano[c].cenas || [], { cap: c + 1, n: __ob.nCap, pecas: __ob.DRAM, anterior: __ob.plano[c - 1]?.cenas || [] }); __ob.plano[c] = { ...__ob.plano[c], cenas: r.cenas, dramaturgia: { fase: r.fase, mudancas: r.mudancas } }; } /* MN-G09: a dramaturgia ajusta o plano (também o do piloto fixo) */
    return __ob.plano[c];
  };
  __ob.usadas = new Map(); // frase → capítulo em que apareceu por último
  __ob.JANELA = 12; // a mesma frase não volta antes de 12 capítulos
  __ob.GERACAO_MOLDE = 50;
  __ob.usoMolde = new Map();
  // v4.18 · BUG-031-03: contagem por gerações — a cada GERACAO_MOLDE capítulos a geração atual vira a velha e a velha some;
  // um item conta pelo valor da geração atual ou, se não foi usado nela, pelo da velha. O que não volta em 2 gerações é esquecido
  // (conta de novo como nunca usado). experimento.usoMoldeEterno volta à contagem da obra inteira.
  __ob.usoMoldeVelho = new Map();
  // v4.62 · BUG-028 (seção 103): memória de saturação — sentença (chave) → capítulos em que apareceu, numa janela móvel
  __ob.SATURACAO = new Map();
  // v4.12 · BUG-031-03: frase longa (gerada, quase sempre única) conta pela impressão digital, não pelo texto inteiro — a
  // escolha é a mesma (só difere numa colisão de 52 bits); a memória por item cai de ~80 bytes para um número
  __ob.chaveMolde = (x) => { if (typeof x !== 'string' || x.length <= 24) return x; let h1 = 0x811c9dc5, h2 = 0x01000193; for (let i = 0; i < x.length; i++) { const c = x.charCodeAt(i); h1 = Math.imul(h1 ^ c, 16777619) >>> 0; h2 = Math.imul(h2 ^ c, 2246822519) >>> 0; } return (h1 * 1048576 + (h2 & 0xfffff)) ; };
  /** Escolhe de uma lista evitando o que já foi usado (memória da obra inteira). */
  // v4.52 · P15-C-03: escolha de decisão — mesmo torneio do `escolher` (fica com a opção menos usada), mas com o gerador
  // da decisão e uma contagem que só as decisões alimentam (chaves 'dec:'), então não depende da prosa
  __ob.escolherD = (lst, chave, g) => { if (!lst.length) return undefined; const kk = 'dec:' + chave; let m = __ob.usoMolde.get(kk); if (!m) __ob.usoMolde.set(kk, (m = new Map())); let melhor = null, nMelhor = Infinity; const t = Math.min(lst.length, 5); for (let i = 0; i < t; i++) { const x = lst[Math.floor(g() * lst.length)]; const kx = __ob.chaveMolde(x); const n = m.get(kx) ?? 0; if (n < nMelhor) { melhor = x; nMelhor = n; if (n === 0) break; } } m.set(__ob.chaveMolde(melhor), nMelhor + 1); return melhor; };
  __ob.escolher = (lst, chave, { efemero = false } = {}) => { // v4.4: efemero = itens recriados a cada chamada (nunca reencontrados): a contagem não é guardada
    // contagem de uso por chave e por item (memória da obra); escolhe por torneio: sorteia algumas opções e fica com a menos usada
    let m = __ob.usoMolde.get(chave); if (!m) __ob.usoMolde.set(chave, (m = new Map()));
    if (!lst.length) return undefined;
    let melhor = null, nMelhor = Infinity;
    const t = Math.min(lst.length, 5);
    const mv = __ob.usoMoldeVelho.get(chave);
    for (let i = 0; i < t; i++) { const x = lst[Math.floor(__ob.rnd() * lst.length)]; const kx = __ob.chaveMolde(x); const n = m.get(kx) ?? mv?.get(kx) ?? 0; if (n < nMelhor) { melhor = x; nMelhor = n; if (n === 0) break; } }
    if (!efemero) m.set(__ob.chaveMolde(melhor), nMelhor + 1);
    return melhor;
  };

  // Fase 5: consequências em cascata (regras → eventos de consequência no núcleo → novas regras, com limites)
  __ob.idDeEnt = (ent) => Object.keys(__ob.P).find((k) => __ob.NUC.pers(k) === ent) || null;
}
