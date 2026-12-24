/**
 * Motor narrativo — v5.47 · P15-A-01: agentes-fabrica-01 — parte de criarAgentes (agentes.js), movida para um módulo próprio.
 * Responsabilidade: v4.87 · P05-F-01: a fama real de cada um (a soma dos atos públicos, testemunhados ou não) — a reputação pe; v4.88 · P05-F-02: o que A acha que B sente por ele — perc[A][B][dim] estima R[B][A][dim]; a percepção só s; v4.89 · P05-F-03: evolução gradual (por capítulo, cada par e dimensão muda no máximo LIMITE_GRADUAL pelo c; v4.5 · BUG-031: registros só do relatório — o que é de capítulos ≤ ateCap vira contagem (ficam os último; v4.23 · P05-A-01/03: ciclo BDI registrado (perceber → crenças → desejos → intenções → plano → ação → obser; v4.98 · P18-A-03: ação contra um traço forte passa pelo crítico psicológico com a fonte como contexto; imp.
 * Contrato: recebe o contexto da fábrica (__ag) e só lê e escreve os campos
 * listados em CONTRATO. Gerado por codemod; o comportamento é o mesmo de antes (texto idêntico pelos hashes).
 */
import { ACOES_AGENTE, DIMENSOES, METAS, NECESSIDADES, criarFontesAgente, criarIndiceDePorques, personalidadeDe, rndDe } from './agentes-base.js';
export const CONTRATO = Object.freeze({"responsabilidade":"v4.87 · P05-F-01: a fama real de cada um (a soma dos atos públicos, testemunhados ou não) — a reputação pe; v4.88 · P05-F-02: o que A acha que B sente por ele — perc[A][B][dim] estima R[B][A][dim]; a percepção só s; v4.89 · P05-F-03: evolução gradual (por capítulo, cada par e dimensão muda no máximo LIMITE_GRADUAL pelo c; v4.5 · BUG-031: registros só do relatório — o que é de capítulos ≤ ateCap vira contagem (ficam os último; v4.23 · P05-A-01/03: ciclo BDI registrado (perceber → crenças → desejos → intenções → plano → ação → obser; v4.98 · P18-A-03: ação contra um traço forte passa pelo crítico psicológico com a fonte como contexto; imp","modulo":"agentes-fabrica-01","funcoes":["parte1","parte2","parte3","parte4","parte5","parte6","parte7","parte8","parte9","parte10","parte11","parte12","parte13","parte14","parte15","parte16","parte17","parte18","parte19"],"obra":["A","AF0","ARCO_AGENTE","AVAL","BDI","CT","DELIB","DEV","DIM_PERC","ESCONDIDAS","EVO","FABRICAS","LIMITE_CACHE_GOAP","LIMITE_GRADUAL","MOT","NDG","OPCOES_RESPOSTA","P","PERC","PERS","PLN","PQ","PQI","PSI","R","RATR","REAV","REP","TIPOS_PERSUASAO","TRACO_DA_CATEGORIA","ToM","acoesLog","acontecimentoDaAcao","agenda","aprendizados","assinatura","cacheGOAP","cicatriz","custoPara","decisoesG","dilemas","fama","filaG","fontes","fontesParaDeliberar","gradual","historicoPerc","historicoRel","idDe","ids","indicePQ","inicial","lidos","limiarCompromisso","limiteCacheGOAP","motiv","mudarRelacao","nomeDe","nucId","nucleo","perc","percDe","perfis","presenca","probPara","rel","rnd","semente","simulados","tom","tr","transformadosLog","vistosDev"],"capitulo":[]});

export function parte1(__ag) { /* P18-A-02 */
  __ag.rnd = rndDe(__ag.semente + '|agentes');
  __ag.FABRICAS = { // v4.3 · funções guardadas no estado, recriadas pelo nome na retomada
    agConfirmarInterferencia: (x, cap) => () => { // o protagonista percebeu: agora ele sabe, e a relação muda
      x.narradoEm = cap; (__ag.tom[x.agente].sabe.G ||= new Set()).add('interferencia:' + x.agente); __ag.tom[x.agente].naoSabe.G?.delete('interferencia:' + x.agente);
      __ag.mudarRelacao('G', x.agente, 'hostilidade', 1.5, `percebeu a interferência (${x.acao.replace(/_/g, ' ')})`, cap); __ag.mudarRelacao('G', x.agente, 'confianca', -1, 'interferência', cap);
      if (__ag.nucleo) __ag.nucleo.emitir('saber', { agente: 'G', fato: 'interferência de ' + __ag.nomeDe(x.agente) }, { intencao: 'percebeu', fonte: 'agentes' });
    },
    agNarrado: (id, f) => () => { __ag.A[id].narrados.add(f); },
  };
  __ag.ids = Object.keys(__ag.P);
  __ag.A = {}; // estado dos agentes
  __ag.R = {}; // relações: R[a][b] = { dim: valor }
  __ag.historicoRel = []; // { cap, de, para, dim, delta, causa, evento }
  // v4.87 · P05-F-01: a fama real de cada um (a soma dos atos públicos, testemunhados ou não) — a reputação percebida pode divergir dela
  __ag.fama = {}; __ag.REP = { semCausa: 0, boatos: 0, atos: 0 };
  // v4.88 · P05-F-02: o que A acha que B sente por ele — perc[A][B][dim] estima R[B][A][dim]; a percepção só se move pelo que A
  // vê (o que B diz ou faz diante dele) e pelo que mentiras e revelações lhe contam. Fica registrada ao lado da relação real
  // v4.89 · P05-F-03: evolução gradual (por capítulo, cada par e dimensão muda no máximo LIMITE_GRADUAL pelo caminho comum; a
  // convivência soma devagar) e eventos transformadores (traição: de uma vez, sem limite, e deixam cicatriz — o que vai na
  // direção contrária volta a 30% por 8 capítulos)
  __ag.LIMITE_GRADUAL = 1.5; __ag.gradual = new Map(); __ag.cicatriz = {}; __ag.EVO = { contidas: 0, transformadores: 0, conviveu: 0, cicatrizadas: 0 }; __ag.transformadosLog = [];
  __ag.perc = {}; __ag.historicoPerc = []; __ag.PERC = { mudancas: 0, enganos: 0, correcoes: 0, ocultas: {} };
  __ag.tom = {}; // teoria da mente: tom[A] = { sabe: {B: Set(fato)}, naoSabe: {B: Set}, suspeita: [{de, engana}] }
  __ag.agenda = []; // ações longas e consequências adiadas
  __ag.filaG = []; // ações que atingem o protagonista e ainda não chegaram ao texto
  __ag.dilemas = []; __ag.aprendizados = []; __ag.acoesLog = [];
  // v4.5 · BUG-031: registros só do relatório — o que é de capítulos ≤ ateCap vira contagem (ficam os últimos que o relatório mostra)
  __ag.AF0 = { acoes: 0, acoesPorTipo: {}, sucesso: 0, porNivel: {}, aprendizadosPorTipo: {}, mudancas: 0 };
}

export function parte2(__ag) {
  __ag.cacheGOAP = new Map(); __ag.LIMITE_CACHE_GOAP = __ag.limiteCacheGOAP;
  __ag.lidos = 0; __ag.presenca = new Map(); // cap:cena → Set(ids)
  __ag.nucId = (x) => (__ag.nucleo ? __ag.nucleo.pers(x) : x);
  __ag.idDe = new Map(__ag.ids.map((i) => [__ag.nucId(i), i]));
  __ag.nomeDe = (i) => __ag.P[i]?.nome || i;

  __ag.rel = (a, b) => ((__ag.R[a] ||= {})[b] ||= Object.fromEntries(DIMENSOES.map((d) => [d, 0])));
  /** Muda uma dimensão de relação com causa rastreável; a personalidade de quem sente modula o tamanho. */
  __ag.REAV /* P18-C-02, declarado antes de mudarRelacao (papel inicial já marca) */ = { n: 0, trocas: 0, mantidas: 0, retidasPeloCusto: 0, porMotivo: {}, pendente: {}, ultimas: [] };
}

export function parte3(__ag) {
  __ag.DIM_PERC = ['afeto', 'confianca', 'respeito', 'medo', 'hostilidade', 'lealdade', 'admiracao', 'ressentimento'];
  __ag.ESCONDIDAS = new Set(['ressentimento', 'inveja', 'atracao', 'interesse']);
}

export function parte4(__ag) {
  __ag.percDe = (a, b) => ((__ag.perc[a] ||= {})[b] ||= Object.fromEntries(__ag.DIM_PERC.map((d) => [d, 0])));
}

export function parte5(__ag) {

  for (const id of __ag.ids) {
    const p = __ag.P[id]; const perfil = __ag.perfis[id];
    const tracos = { ...personalidadeDe(p, perfil), ...(p.tracosNumericos || {}) }; /* P18-I-02: a ficha pode dar os traços em número */
    const objetivos = (p.metas || []).map((m, i) => { const x = METAS.find(([re]) => re.test(m)); return { id: `${id}:m${i}`, descricao: m, pred: x ? x[1] : { forca: '>=2' }, categoria: x ? x[2] : 'treino', origem: 'meta', estado: 'ativo', falhas: 0, utilidade: 0 }; });
    __ag.A[id] = {
      id, nome: p.nome, papel: p.papel, tracos, tracosBase: { ...tracos }, evolucao: [],
      necessidades: Object.fromEntries(NECESSIDADES.map((n) => [n, 0.2])), crencas: new Map(), objetivos, intencao: null,
      estado: { recursos: 1, info_G: id === 'X' || id === 'M' ? 1 : 0, aliados: 0 }, habilidades: {}, estimativas: {}, habitos: {}, sequencia: { acao: null, n: 0 },
      motivacao: { at: {}, n: 0 }, traumas: [], erros: [], marcas: {}, lod: 'resumido', ultimoTick: 0, ultimoContato: 0, pendentesAgregados: 0, ocupadoAte: 0, foraDeCena: [], narrados: new Set(),
      simula: id !== 'G' && (!__ag.simulados || __ag.simulados.includes(id)),
    };
    __ag.tom[id] = { sabe: {}, naoSabe: {}, suspeita: [] };
  }
  // relações iniciais que o papel já dá (autoridade do ancião e do mestre, interesse dos antagonistas)
  __ag.inicial = [['X', 'G', 'autoridade', 4], ['M', 'G', 'autoridade', 3], ['A', 'G', 'interesse', 4], ['A', 'G', 'admiracao', 2], ['A2', 'G', 'interesse', 3], ['B2', 'G', 'interesse', 1], ['G', 'M', 'respeito', 1]];
  for (const [a, b, d, v] of __ag.inicial) if (__ag.A[a] && __ag.A[b]) __ag.mudarRelacao(a, b, d, v, 'papel inicial', 0);

  __ag.tr = (id) => __ag.A[id].tracos;
  __ag.assinatura = (id) => { const f = __ag.custoPara(id); return id + ':' + Object.entries(ACOES_AGENTE).map(([n, a]) => f(n, a)).join(','); };
  /** Custo de uma ação para este agente: personalidade, aprendizado, hábitos e traumas (decisões e estratégias). */
  __ag.custoPara = (id) => (nome, a) => {
    const t = __ag.tr(id); const ag = __ag.A[id];
    let c = a.custo * (1 + a.risco * (1.6 * t.prudencia + 0.8 * (1 - t.risco) - 0.6));
    if (a.desonesta) c *= 0.6 + 1.4 * t.honestidade;
    // teoria da mente: se crê que o protagonista já sabe que ele age contra, o engano perde valor e a ação às claras ganha
    if (a.contraG && __ag.tom[id]?.sabe.G?.has('interferencia:' + id)) c *= a.desonesta ? 1.6 : 0.85;
    if (a.tags.includes('violencia')) c *= 1.3 - 0.6 * t.agressividade;
    if (a.tags.includes('social')) c *= 1.3 - 0.6 * t.sociabilidade;
    if (a.dur > 1) c *= 1.4 - 0.8 * t.paciencia;
    if (ag.habitos[nome]) c *= 0.8;
    if (ag.traumas.some((x) => !x.superado && a.tags.includes(x.tag))) c *= 1.5;
    const e = ag.estimativas[nome]; if (e) c *= 1 + 0.6 * (a.prob - __ag.probPara(id, nome, a));
    return +Math.max(0.2, c).toFixed(3);
  };
}

export function parte6(__ag) {

  // ───────── aprender (seção 25): nunca incremento automático; sempre a partir de um acontecimento ─────────
  // v4.23 · P05-A-01/03: ciclo BDI registrado (perceber → crenças → desejos → intenções → plano → ação → observação) e
  // toda troca ou abandono de intenção com a razão. Só os últimos ciclos e trocas de cada agente ficam; os totais ficam contados.
  __ag.BDI = { ciclos: 0, trocas: 0, porRazao: {} };
}

export function parte7(__ag) {
  // ───────── P18-F-03 (seção 149): persuasão e coerção mudam os motivos dos outros ─────────
  // argumento, oferta, ameaça e chantagem: a chance sai dos traços de quem é convencido, da relação com quem tenta e do
  // que ele acredita (a ameaça precisa ser crível; a chantagem, que o outro saiba mesmo do segredo). Se der certo, o alvo
  // passa a querer o objetivo pedido, com a fonte do meio usado: argumento → o valor a que apela (ou interesse), oferta →
  // interesse, ameaça e chantagem → coerção (e o coagido age com a coerção como fonte, registrada em cada ação).
  // A coerção, com ou sem sucesso, deixa marca na relação (medo, ressentimento), com a tentativa como causa.
  __ag.PERS = { tentativas: 0, sucessos: 0, porTipo: {}, ultimas: [] };
  __ag.TIPOS_PERSUASAO = ['argumento', 'oferta', 'ameaca', 'chantagem'];
}

export function parte8(__ag) {

  // ───────── P18-D-04 (seção 147): planos dos agentes como metas concorrentes, métodos alternativos e replanejamento registrado ─────────
  // O vocabulário dos gatilhos é o de replanejamento.js (GATILHOS); 'objetivo_mudou' e 'plano_concluido' são as trocas comuns
  __ag.PLN = { planos: 0, porGatilho: {}, porMetodo: {}, suspensos: 0, retomados: 0, replanejadosAoRetomar: 0, falhasQueReplanejaram: 0, falhasQueMudaramOPlano: 0, falhasQueInsistiram: 0, semPlano: 0, ultimos: [] };
}

export function parte9(__ag) {
  /* P18-I-03: toda mudança de atributo passa por aqui, com o acontecimento que a causou (a ação do agente, ou o evento do núcleo) */
  __ag.RATR = { n: 0, porFamilia: {}, recusadas: 0, ultimas: [] };
}

export function parte10(__ag) {
  __ag.acontecimentoDaAcao = (id, cap, nome, ok) => ({ tipo: 'acao', id: `${id}@${cap}:${nome}`, descricao: `${__ag.nomeDe(id)} ${ok ? 'fez' : 'falhou em'} ${nome.replace(/_/g, ' ')}` });
}

export function parte11(__ag) {

  // ───────── P18-D-02: a psique de cada agente, feita na hora dos traços, dos valores do perfil e de vieses tirados dos traços ─────────
  __ag.PSI = { avaliacoes: 0, mudouEscolha: 0, dilemas: 0, hesitacoes: 0, motivacaoVenceu: 0, sacrificios: 0, valoresSacrificados: {}, ultimas: [] };
  __ag.DEV = { barradas: 0, todasFeriam: 0, porDever: {}, ultimas: [], empatesDeCriterios: 0, dilemasDeCriterios: [] };
  __ag.vistosDev = new Set();
}

export function parte12(__ag) {
  __ag.TRACO_DA_CATEGORIA = { violencia: { agressividade: 1, competitividade: 0.4 }, cuidado: { empatia: 1, lealdade: 0.4 }, social: { sociabilidade: 1 }, politica: { ambicao: 0.8, competitividade: 0.5 }, engano: { criatividade: 0.6, honestidade: -1 }, estudo: { curiosidade: 1 }, treino: { disciplina: 1, competitividade: 0.3 }, descanso: { prudencia: 0.5, paciencia: 0.5 }, trabalho: { disciplina: 0.8, prudencia: 0.3 }, ideal: { orgulho: 0.5, lealdade: 0.5, ambicao: 0.3 } };
}

export function parte13(__ag) {
  // ───────── critérios de avaliação (seção 144): separados das fontes; cada escolha fica com as notas e o porquê ─────────
  __ag.AVAL = { n: 0, divergentes: 0, decisivo: {}, ultimas: [] };
}

export function parte14(__ag) {
  // ───────── fontes motivacionais (seção 144, P18-A-01): o que move cada agente, com gatilho, intensidade e decaimento ─────────
  __ag.MOT = { satisfeitas: 0, porFonte: {}, atribuicoes: 0, semMotivoMaior: 0 };
  __ag.motiv = (id) => criarFontesAgente(__ag.fontes, (__ag.A[id].motivacao ||= { at: {}, n: 0 }));
}

export function parte15(__ag) {
  // v4.98 · P18-A-03: ação contra um traço forte passa pelo crítico psicológico com a fonte como contexto; impulso, hábito e
  // compulsão explicam (passam por cima do traço); sem fonte que explique, fica registrada como fora do personagem
  __ag.CT = { aceitas: 0, fora: 0, porFonte: {}, ultimas: [] };
}

export function parte16(__ag) {
  // v4.99 · P18-B-01 (seção 145): toda intenção voluntária e toda ação com cadeia de motivos até a raiz, verificada
  __ag.PQ = { verificadas: 0, invalidas: 0, ciclos: 0, profundidade: 0, porRaiz: {}, porNivel: {}, agentesComSer: {}, exemplos: [], erros: [] };
  __ag.PQI = { ultima: {}, desce: {} }; __ag.indicePQ = () => criarIndiceDePorques(__ag.PQI);
}

export function parte17(__ag) {
  __ag.limiarCompromisso = (id) => +(0.1 + 0.15 * __ag.A[id].tracos.disciplina).toFixed(3);
}

export function parte18(__ag) {
  // ───────── teoria da mente: consultas ─────────
  __ag.ToM = {
    creQueSabe: (a, b, fato) => !!__ag.tom[a]?.sabe[b]?.has(fato),
    creQueNaoSabe: (a, b, fato) => !!__ag.tom[a]?.naoSabe[b]?.has(fato),
    suspeitas: (a) => __ag.tom[a]?.suspeita || [],
    /** Crença de segunda ordem errada: A crê que B sabe (ou não sabe) X, e o núcleo diz o contrário. */
    falsas() {
      const out = []; const sabeDe = (b, f) => !!__ag.A[b]?.crencas.get(f)?.valor || (f.startsWith('interferencia:') && !!__ag.tom[f.split(':')[1]]?.sabe[b]?.has(f));
      for (const [a, m] of Object.entries(__ag.tom)) {
        for (const [b, fs] of Object.entries(m.naoSabe)) for (const f of fs) if (sabeDe(b, f)) out.push({ quem: __ag.nomeDe(a), cre: `${__ag.nomeDe(b)} não sabe de "${f}"`, verdade: 'sabe' });
        for (const [b, fs] of Object.entries(m.sabe)) for (const f of fs) if (!sabeDe(b, f) && !f.startsWith('interferencia:')) out.push({ quem: __ag.nomeDe(a), cre: `${__ag.nomeDe(b)} sabe de "${f}"`, verdade: 'não sabe' });
      }
      return out;
    },
  };

  // ───────── v4.23 · BUG-023: o protagonista decide pelo mesmo deliberador dos agentes ─────────
  // O diretor oferece os arcos possíveis com a urgência da história; o protagonista pesa cada um pelos próprios traços e
  // necessidades (as mesmas de qualquer agente), confere com o GOAP que há um caminho para o arco (com as ações dele) e
  // registra o dilema quando dois arcos opostos valem quase o mesmo. A escolha volta para o diretor.
  // ───────── P18-D-01 (seção 147): o deliberador único registra cada decisão do protagonista e do diálogo ─────────
  __ag.DELIB = { n: 0, porOrigem: {}, dilemas: 0, comFonte: 0, mudadasPelosCriterios: 0, ultimas: [] };
  __ag.OPCOES_RESPOSTA = (de, nome) => [
    { descricao: 'responder', categoria: 'social', beneficio: 0.5, custo: 0.1, chance: 0.8, risco: 0.15, reversivel: true, visivel: 0.5, reputacao: 0.2, valores: { franqueza: 1, verdade: 0.5 }, envolvidos: [de] },
    { descricao: 'recusar', categoria: 'social', beneficio: 0.3, custo: 0.05, chance: 0.9, risco: 0.2, reversivel: true, visivel: 0.5, reputacao: -0.2, valores: { lealdade: -0.3 }, identidade: ['orgulho'], envolvidos: [de] },
    { descricao: 'desviar', categoria: 'engano', beneficio: 0.35, custo: 0.1, chance: 0.6, risco: 0.3, reversivel: true, visivel: 0.3, reputacao: -0.3, valores: { verdade: -1, franqueza: -1 }, envolvidos: [de] },
  ];
}

export function parte19(__ag) {
  __ag.fontesParaDeliberar = (id) => { const ag = __ag.A[id]; if (!ag?.motivacao) return []; return Object.entries(ag.motivacao.at || {}).filter(([, x]) => x && x.i > 0).map(([f, x]) => ({ fonte: f, intensidade: x.i, gatilho: x.gatilho ?? null, categorias: __ag.fontes[f]?.categorias || null })); };
  __ag.ARCO_AGENTE = { // categoria (para dilemas e traços), o que o arco quer do estado do agente, traço que puxa
    treino: ['treino', (e) => ({ forca: '>=' + ((e.forca || 0) + 1) }), 'disciplina'], reino: ['treino', (e) => ({ forca: '>=' + ((e.forca || 0) + 1) }), 'ambicao'],
    investigacao: ['estudo', (e) => ({ saber: '>=' + ((e.saber || 0) + 1) }), 'curiosidade'],
    luta: ['violencia', (e) => ({ forca: '>=' + ((e.forca || 0) + 1) }), 'agressividade'], dano: ['violencia', (e) => ({ forca: '>=' + ((e.forca || 0) + 1) }), 'agressividade'], contencao: ['violencia', (e) => ({ forca: '>=' + ((e.forca || 0) + 1) }), 'lealdade'],
    conversa: ['social', () => ({ convivio: true }), 'sociabilidade'], aliado: ['social', () => ({ convivio: true }), 'empatia'],
    politica: ['politica', () => ({ convivio: true }), 'inteligencia'], ardil: ['engano', () => ({ convivio: true }), 'criatividade'],
  };
  __ag.decisoesG = []; __ag.NDG = { n: 0, mudou: 0, dilemas: 0, cenas: 0, cenasSemCaminho: 0 };
}
