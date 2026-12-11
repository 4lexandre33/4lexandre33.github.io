var MotorNarrativo = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // engine/src/index.js
  var index_exports = {};
  __export(index_exports, {
    ATMOSFERAS: () => ATMOSFERAS,
    BANCO: () => BANCO,
    BEATS: () => BEATS,
    BIBLIOTECA: () => BIBLIOTECA,
    CATEGORIAS: () => CATEGORIAS,
    COMPONENTES: () => COMPONENTES,
    DETECTORES: () => DETECTORES,
    DISCURSO: () => DISCURSO,
    EXIGE: () => EXIGE,
    FAIXA_HUMANA: () => FAIXA_HUMANA,
    FAMILIAS: () => FAMILIAS,
    FUNCOES: () => FUNCOES,
    GESTOS_POR_EMOCAO: () => GESTOS_POR_EMOCAO,
    MAPA_SEMANTICO: () => MAPA_SEMANTICO,
    MODELOS_PAPEL: () => MODELOS_PAPEL,
    NATUREZA: () => NATUREZA,
    NOMES_REL: () => NOMES_REL,
    ONTOLOGIA: () => ONTOLOGIA,
    PILOTO_JUJUTSU: () => PILOTO_JUJUTSU,
    PRIMITIVAS: () => PRIMITIVAS,
    SENTIDOS_PT: () => SENTIDOS_PT,
    TAXONOMIA: () => TAXONOMIA,
    TAXONOMIA3: () => TAXONOMIA3,
    TEMPOS: () => TEMPOS,
    TIPOS_EVENTO: () => TIPOS_EVENTO,
    TIPOS_SITUACAO: () => TIPOS_SITUACAO,
    TOTAL_PAPEIS: () => TOTAL_PAPEIS,
    TRACOS_LUGAR: () => TRACOS_LUGAR,
    TRACOS_OBJETO: () => TRACOS_OBJETO,
    UNIVERSOS: () => UNIVERSOS,
    VERSAO: () => VERSAO,
    afixosCarregados: () => afixosCarregados,
    alternativas: () => alternativas,
    amostrarMolde: () => amostrarMolde,
    analisar: () => analisar,
    analisarCapitulo: () => analisarCapitulo,
    analisarObra: () => analisarObra,
    analisarPalavra: () => analisarPalavra,
    analisesDaForma: () => analisesDaForma,
    anatomia: () => anatomia,
    artigo: () => artigo,
    avaliarQualidade: () => avaliarQualidade,
    bancoDePrototipos: () => bancoDePrototipos,
    calcularCamadas: () => calcularCamadas,
    calcularEstatisticas: () => estatisticas,
    calcularTransicoes: () => calcularTransicoes,
    calibrarLimiares: () => calibrarLimiares,
    carregarAfixos: () => carregarAfixos,
    carregarLexico: () => carregarLexico,
    carregarRelacoes: () => carregarRelacoes,
    casar: () => casar,
    catalogoDeCombinacoes: () => catalogoDeCombinacoes,
    compararEstrutura: () => compararEstrutura,
    conjugar: () => conjugar,
    construirMundo: () => construirMundo,
    contarCombinacoes: () => contarCombinacoes,
    contextoDaCena: () => contextoDaCena,
    criarRegistro: () => criarRegistro,
    descreverEvento: () => descreverEvento,
    detectarEstrutura: () => detectarEstrutura,
    ehFem: () => ehFem,
    errosDeForma: () => errosDeForma,
    escrever: () => escrever,
    escreverLonga: () => escreverLonga,
    escreverObra: () => escreverObra,
    especificos: () => especificos,
    estadoNaFrase: () => estadoNaFrase,
    estatisticasLexico: () => estatisticasLexico,
    estatisticasRelacoes: () => estatisticasRelacoes,
    exportarMundo: () => exportarMundo,
    extrairEventos: () => extrairEventos,
    flexionarComo: () => flexionarComo,
    fraseNumero: () => fraseNumero,
    generoDe: () => generoDe,
    gerador: () => gerador,
    gerarFormas: () => gerarFormas,
    gerarObra: () => gerarObra,
    identificarPersonagens: () => identificarPersonagens,
    impactoDeRemover: () => impactoDeRemover,
    inserirDepois: () => inserirDepois,
    lemasDeOperacao: () => lemasDeOperacao,
    lerSentido: () => lerSentido,
    lexicoCarregado: () => lexicoCarregado,
    listaDePapeis: () => listaDePapeis,
    medirCapitulo: () => medirCapitulo,
    medirTexto: () => medirTexto,
    nome3: () => nome3,
    nomePapel: () => nomePapel,
    normalizarFicha: () => normalizarFicha,
    palavrasDe: () => palavrasDe,
    paraGabarito: () => paraGabarito,
    planejar: () => planejar,
    pontuar: () => pontuar,
    problemasDeForma: () => problemasDeForma,
    promptParaIA: () => promptParaIA,
    reconhecerMundo: () => reconhecerMundo,
    refinarComIA: () => refinarComIA,
    registroPadrao: () => registroPadrao,
    relacoesCarregadas: () => relacoesCarregadas,
    relacoesDe: () => relacoesDe,
    removerFrase: () => removerFrase,
    resolverCorreferencia: () => resolverCorreferencia,
    segmentar: () => segmentar,
    sinonimosFlexionados: () => sinonimosFlexionados,
    sugerir: () => sugerir,
    sugerirInsercao: () => sugerirInsercao,
    sugerirPersonagens: () => sugerirPersonagens,
    tamanhoDaBiblioteca: () => tamanhoDaBiblioteca,
    tamanhoDoLexico: () => tamanhoDoLexico,
    tempoEPessoa: () => tempoEPessoa,
    transformarSituacao: () => transformarSituacao,
    trocarComConcordancia: () => trocarComConcordancia,
    validarUniverso: () => validarUniverso,
    valorDe: () => valorDe,
    verificarMolde: () => verificarMolde,
    vetorDeSentido: () => vetorDeSentido
  });

  // engine/src/schema.js
  var FUNCOES = Object.freeze([
    "representar",
    "expor",
    "enunciar",
    "descrever",
    "interiorizar",
    "estruturar",
    "focalizar",
    "avaliar"
  ]);
  var VERSAO = "1.7.0";
  var LIMIAR_PADRAO = 0.35;
  function funcaoVazia() {
    return { score: 0, ativo: false, pistas: [] };
  }

  // engine/src/re.js
  var L = "[\\p{L}\\p{N}_]";
  var FRONTEIRA = `(?:(?<!${L})(?=${L})|(?<=${L})(?!${L}))`;
  function u(re) {
    const flags = re.flags.includes("u") ? re.flags : re.flags + "u";
    return new RegExp(re.source.replaceAll("\\b", FRONTEIRA), flags);
  }

  // engine/src/lexico.js
  var set = (s) => new Set(s.trim().split(/\s+/));
  var ABREVIACOES = set(`
  sr sra srta dr dra prof profa sto sta av pág pag cap vol etc ex obs nº n
  mr mrs ms st jr
`);
  var PRONOMES_1P = set("eu me mim comigo meu minha meus minhas nós nos conosco nosso nossa nossos nossas");
  var PRONOMES_3P = set("ele ela eles elas dele dela deles delas");
  var PERCEPCAO = set(`
  viu vira via viam olhou olhava olhavam observou observava notou notava reparou reparava
  encarou encarava avistou avistava ouviu ouvia escutou escutava cheirou sentiu sentia
  percebeu percebia vislumbrou fitou fitava mirou espiou espiava assistiu contemplou contemplava
  enxergou enxergava distinguiu flagrou testemunhou acompanhou
  vi olhei notei ouvi escutei percebi reparei encarei avistei senti observei vejo olho
`);
  var MENTE = set(`
  pensou pensava pensavam imaginou imaginava lembrou lembrava recordou recordava esqueceu
  sabia soube achou achava acreditou acreditava duvidou duvidava temeu temia desejou desejava
  queria quis odiava odiou amava amou sentiu sentia perguntou-se indagou-se questionou-se
  refletiu refletia ponderou ponderava considerou considerava decidiu decidia supôs supunha
  suspeitou suspeitava compreendeu compreendia entendeu entendia
  sonhou sonhava torcia torceu receava receou ansiava estranhou estranhava
  pensei pensava lembrei lembro recordei imaginei sei sabia soube achei acho quis queria
  esperava esperei temia temi desejei duvidei acreditei senti sentia decidi entendi
`);
  var EMOCOES = set(`
  raiva medo saudade culpa vergonha alívio angústia tristeza alegria ódio amor inveja ciúme
  ciúmes ansiedade pânico pavor ternura desejo frustração orgulho solidão nostalgia dor
  esperança desespero remorso tédio irritação euforia
`);
  var FALA = set(`
  disse dizia falou falava respondeu respondia perguntou perguntava gritou gritava sussurrou
  sussurrava murmurou murmurava resmungou exclamou retrucou rebateu completou continuou
  insistiu explicou admitiu confessou provocou zombou riu suspirou chamou ordenou pediu
  implorou comentou acrescentou interrompeu
  falei respondi perguntei gritei sussurrei murmurei
`);
  var ESTADO = set(`
  era eram estava estavam havia haviam tinha tinham parecia pareciam ficava ficavam
  permanecia permaneciam jazia jaziam pendia pendiam brilhava brilhavam cobria cobriam
  cercava cercavam erguia-se estendia-se espalhava-se pairava pairavam
`);
  var PERFEITO_IRREGULAR = set(`
  foi foram fez fizeram disse disseram viu viram veio vieram pôs puseram quis quiseram
  teve tiveram deu deram soube souberam trouxe trouxeram esteve estiveram houve pôde puderam
  saiu saíram caiu caíram
`);
  var IMPERFEITO_IRREGULAR = set("era eram tinha tinham havia haviam estava estavam ia iam punha punham vinha vinham");
  var NAO_VERBO = set(`
  dia dias via tia família famílias gia magia energia alegria agonia companhia academia
  sabedoria história histórias memória memórias glória vitória maioria teoria categoria
  harmonia ironia fantasia poesia melodia ia mia pia guia frio rio tio fio desafio navio
  meu eu seu céu chapéu véu ou sou estou vou dou nou bambu
  lava cava trava nava ava diva para cara clara rara vara ira mera era fera esfera atmosfera
  agora hora fora embora ora senhora aurora
  ouro couro louro tesouro
  nada cada pouco tudo muito todo olhos braços mãos lado passado
`);
  var EXPOSICAO = [
    u(/\b(desde|anos atrás|há anos|naquela época|na época|antigamente|outrora|costumava|costumavam)\b/i),
    u(/\b(porque|pois|afinal|já que|uma vez que|por isso|por causa d[eao]s?)\b/i),
    u(/\b(funcionava|funciona|significava|significa|permitia|permite|consistia|consiste|chamava-se|chamado|conhecido como|era capaz de)\b/i),
    u(/\b(sempre|nunca|geralmente|normalmente|todos sabiam|como todos|ninguém)\b/i),
    u(/\b(segundo|de acordo com|conforme) (o |a |os |as )?[\wÀ-ÿ]+/i),
    u(/\b(tinha|havia|tinham|haviam)\s+\w+(ado|ido|ada|ida|ados|idos|to|ita|eito|osto)\b/i)
  ];
  var ESTRUTURA_INICIO = [
    u(/^([\wÀ-ÿ]+\s+)?(dias?|semanas?|meses|anos?|horas?|minutos?|segundos?|noites?)\s+(depois|antes|mais tarde|atrás)\b/i),
    u(/^(no dia seguinte|na manhã seguinte|naquela (noite|manhã|tarde)|enquanto isso|ao mesmo tempo|mais tarde|horas depois|dias depois|anos antes|anos depois|tempos depois|meses depois|logo depois|antes disso|depois disso|de volta a|em outro lugar|do outro lado|no presente|no passado)\b/i),
    u(/^(primeiro|em seguida|por fim|finalmente|então|assim que|quando)\b/i)
  ];
  var QUEBRA_CENA = /^\s*([*~#\-=_•◇◆○●♦✦★☆+]\s*){3,}\s*$|^\s*[◇◆♦✦★☆❖]+\s*$/;
  var TITULO = u(/^\s*(?:(?:cap[íi]tulo|chapter|parte|pr[óo]logo|ep[íi]logo|interl[úu]dio)\b|(?:arco|livro|ato|volume|temporada|saga)\s+(?:[ivxlc]+|\d+|um|dois|tr[êe]s)\b).{0,60}$/i);
  var POV_CABECALHO = [
    /^\s*(?:pov|p\.o\.v\.?|ponto de vista)\s*[:\-–—]?\s*(?:d[eoa]\s+)?([A-ZÀ-Ý][\wÀ-ÿ'-]+(?:\s+[A-ZÀ-Ý][\wÀ-ÿ'-]+)?)\s*$/i,
    /^\s*([A-ZÀ-Ý][\wÀ-ÿ'-]+(?:\s+[A-ZÀ-Ý][\wÀ-ÿ'-]+)?)(?:'s)?\s*(?:pov|p\.o\.v\.?)\s*$/i,
    /^\s*[~\-–—=*]+\s*([A-ZÀ-Ý][\wÀ-ÿ'-]+(?:\s+[A-ZÀ-Ý][\wÀ-ÿ'-]+)?)\s*[~\-–—=*]+\s*$/
  ];
  var ENUNCIACAO = [
    u(/\b(caro leitor|cara leitora|leitor|leitora|leitores)\b/i),
    u(/\b(esta história|essa história|vou contar|conto isso|deixe-me|deixa eu|como eu disse|como já disse|confesso|admito|devo dizer|preciso dizer|não sei dizer|lembro (bem|que|de)|até hoje)\b/i),
    u(/\b(você|vocês)\s+(deve|pode|já|talvez|precisa|vai)\b/i)
  ];
  var AVALIATIVOS = set(`
  felizmente infelizmente obviamente evidentemente claramente certamente naturalmente
  lamentavelmente estupidamente tolamente sabiamente ingenuamente absurdamente ridiculamente
  ridículo ridícula absurdo absurda terrível terríveis horrível horríveis maravilhoso maravilhosa
  cruel cruéis idiota idiotas patético patética lindo linda belo bela feio feia perfeito perfeita
  estúpido estúpida injusto injusta justo justa trágico trágica ingênuo ingênua tolo tola
  inútil inúteis genial brilhante medíocre mesquinho mesquinha nobre covarde corajoso corajosa
  típico típica irônico irônica inacreditável lamentável vergonhoso vergonhosa digno digna
  pobre coitado coitada infeliz miserável sublime grotesco grotesca
`);
  var MODALIZADORES = u(/\b(talvez|provavelmente|sem dúvida|com certeza|é claro|claro que|de fato|na verdade|aparentemente|supostamente|quem diria|pelo visto)\b/i);
  var SENSORIAL = set(`
  luz luzes sombra sombras cor cores cheiro cheiros aroma odor som sons ruído silêncio brilho
  frio calor vento chuva neve névoa poeira céu chão parede paredes janela janelas porta teto
  pele cabelo cabelos olhos rosto voz textura sabor gosto vermelho vermelha azul verde preto
  preta branco branca cinza dourado dourada prateado prateada escuro escura claro clara
  enorme pequeno pequena alto alta largo larga estreito estreita úmido úmida seco seca
  macio macia áspero áspera quente gelado gelada morno morna
`);
  var ESPACIAL = u(/\b(sobre|sob|entre|diante d[eoa]s?|atrás d[eoa]s?|ao lado d[eoa]s?|em frente|acima|abaixo|ao redor|à esquerda|à direita|no alto|no fundo|ao longe|perto d[eoa]s?|longe d[eoa]s?)\b/i);
  var DEITICOS = u(/\b(agora|aqui|hoje|amanhã|ontem|neste momento|já não|ainda)\b/i);
  var INTERJEICOES = u(/^(droga|merda|ah|oh|ei|nossa|caramba|maldição|tch|tsc|hm+|hum|uau|céus|deus|claro|ótimo|perfeito|típico|sério)\b/i);
  var STOPWORDS_NOMES = set(`
  Bom Silêncio Paciência Quase Talvez Antes Agora Durante Enquanto Desistir Aja Tenho Pense Pensa Errar Fica Fico Dessa Desta Chato Chata Olhos Ruga Nossa Precisava Nem Frestas Faixas Dá Tá Obrigado Obrigada Valeu Sombras Ninguém Garoto Fique Pode Fala Lembre Cuidado Mesmo Todo Engraçado Imagina Vai Respira Pensa Escute Escuta Olha Havia Dava Veja Espera Calma Relaxa Atenção Sério Valeu Perdão Jovem Desde Acontece Postura Errar Força Passo Tenta Quanto Precisa Impressionante Alguém Venha Seria Toda Há
  O A Os As Um Uma Uns Umas E Mas Porém Então Quando Enquanto Depois Antes Ele Ela Eles Elas
  Eu Você Nós Não Sim Se Que Quem Onde Como Por Para Com Sem Sobre No Na Nos Nas Do Da Dos
  Das Ao Aos À Às Em Este Esta Esse Essa Aquele Aquela Isso Isto Aquilo Mais Menos Muito
  Tudo Nada Nunca Sempre Ainda Já Agora Aqui Ali Lá Talvez Claro Droga Ah Oh Ei Hm Hum
  Capítulo Parte Prólogo Epílogo POV Senhor Senhora Sr Sra Dr Dra Deus Céus Nossa Meu Minha
  Seu Sua Seus Suas Nosso Nossa Cada Todo Toda Todos Todas Outro Outra Primeiro Primeira
  Também Só Apenas Mesmo Assim Logo Afinal Porque Pois Desde Até Três Dois Duas Quatro
  Cinco Seis Sete Oito Nove Dez Naquela Naquele Naquilo Dias Anos Horas Meses Semanas
`);

  // engine/src/segmentar.js
  var TRAVESSOES = "—–";
  var ABRE_ASPAS = '"“«';
  var FECHA_ASPAS = '"”»';
  function paragrafos(texto) {
    const lista5 = [];
    const re = /[^\n]+/g;
    let m;
    while (m = re.exec(texto)) {
      const bruto = m[0];
      const ini = m.index + (bruto.length - bruto.trimStart().length);
      const conteudo = bruto.trim();
      if (!conteudo) continue;
      lista5.push({ texto: conteudo, inicio: ini, fim: ini + conteudo.length });
    }
    return lista5;
  }
  function segmentosBase(texto) {
    if (typeof Intl !== "undefined" && Intl.Segmenter) {
      const seg = new Intl.Segmenter("pt", { granularity: "sentence" });
      return [...seg.segment(texto)].map((s) => ({ inicio: s.index, fim: s.index + s.segment.length }));
    }
    const out = [];
    let ini = 0;
    const re = /[.!?…]+["”»)]?\s+/g;
    let m;
    while (m = re.exec(texto)) {
      out.push({ inicio: ini, fim: m.index + m[0].length });
      ini = m.index + m[0].length;
    }
    if (ini < texto.length) out.push({ inicio: ini, fim: texto.length });
    return out;
  }
  function ultimaPalavra(s) {
    const m = s.trimEnd().match(/([\wÀ-ÿº]+)\.$/);
    return m ? m[1].toLowerCase() : null;
  }
  function juntarCortesErrados(texto, segs) {
    const out = [];
    for (const s of segs) {
      const anterior = out[out.length - 1];
      if (anterior) {
        const trechoAnt = texto.slice(anterior.inicio, anterior.fim);
        const trechoAtual = texto.slice(s.inicio, s.fim).trimStart();
        const palavra = ultimaPalavra(trechoAnt);
        const abreviacao = palavra && (ABREVIACOES.has(palavra) || /^[A-ZÀ-Ý]$/i.test(palavra) && palavra.length === 1);
        const reticenciaMinuscula = /(\.\.\.|…)\s*$/.test(trechoAnt) && /^[a-zà-ÿ]/.test(trechoAtual);
        if (abreviacao || reticenciaMinuscula) {
          anterior.fim = s.fim;
          continue;
        }
      }
      out.push({ ...s });
    }
    return out;
  }
  function cortarNosTravessoes(texto, segs) {
    const out = [];
    const re = /[.!?…]["”»]?\s+(?=[—–-]\s*[A-ZÀ-Ý"“«])/g;
    for (const s of segs) {
      const trecho = texto.slice(s.inicio, s.fim);
      let ini = 0;
      let m;
      re.lastIndex = 0;
      while (m = re.exec(trecho)) {
        const corte = m.index + m[0].length;
        if (corte > ini && corte < trecho.length) {
          out.push({ inicio: s.inicio + ini, fim: s.inicio + corte });
          ini = corte;
        }
      }
      out.push({ inicio: s.inicio + ini, fim: s.fim });
    }
    return out;
  }
  function mascaraDeFala(paragrafo) {
    const n = paragrafo.length;
    const mask = new Array(n).fill(false);
    const comecaComTravessao = /^[—–]|^-\s/.test(paragrafo);
    if (comecaComTravessao) {
      let fala = true;
      for (let i = 0; i < n; i++) {
        const c = paragrafo[i];
        const ehTravessao = TRAVESSOES.includes(c) || c === "-" && (i === 0 || paragrafo[i - 1] === " ") && paragrafo[i + 1] === " ";
        if (ehTravessao && i > 0) {
          const antes = paragrafo.slice(0, i).trimEnd();
          const depois = paragrafo.slice(i + 1).trimStart();
          if (!fala && /[.!?…]$/.test(antes) && /^[A-ZÀ-Ý]/.test(depois)) {
            fala = !u(/^(ele|ela|eles|elas|[A-ZÀ-Ý][\wÀ-ÿ]+\s+(se\s+)?\w+(ou|eu|iu|ava|ia)\b)/i).test(depois);
          } else {
            fala = !fala;
          }
        }
        mask[i] = fala;
      }
      return mask;
    }
    let dentro = false;
    for (let i = 0; i < n; i++) {
      const c = paragrafo[i];
      if (!dentro && ABRE_ASPAS.includes(c)) dentro = true;
      else if (dentro && FECHA_ASPAS.includes(c) && c !== '"') dentro = false;
      else if (dentro && c === '"' && i > 0) dentro = false;
      mask[i] = dentro;
    }
    return mask;
  }
  function tipoDoParagrafo(texto) {
    if (QUEBRA_CENA.test(texto)) return "quebra";
    if (POV_CABECALHO.some((re) => re.test(texto)) && texto.length < 60) return "titulo";
    if (TITULO.test(texto)) return "titulo";
    return null;
  }
  function segmentar(texto) {
    const frases = [];
    paragrafos(texto).forEach((p, iPar) => {
      const tipoP = tipoDoParagrafo(p.texto);
      if (tipoP) {
        frases.push({ texto: p.texto, inicio: p.inicio, fim: p.fim, paragrafo: iPar, tipo: tipoP, fala: 0 });
        return;
      }
      const mask = mascaraDeFala(p.texto);
      let segs = segmentosBase(p.texto);
      segs = juntarCortesErrados(p.texto, segs);
      segs = cortarNosTravessoes(p.texto, segs);
      for (const s of segs) {
        const bruto = p.texto.slice(s.inicio, s.fim);
        const esq = bruto.length - bruto.trimStart().length;
        const limpo = bruto.trim();
        if (!limpo) continue;
        const ini = s.inicio + esq;
        const fim = ini + limpo.length;
        let falaN = 0;
        let letras = 0;
        for (let i = ini; i < fim; i++) {
          if (/[\wÀ-ÿ]/.test(p.texto[i])) {
            letras++;
            if (mask[i]) falaN++;
          }
        }
        const fala = letras ? falaN / letras : 0;
        frases.push({
          texto: limpo,
          inicio: p.inicio + ini,
          fim: p.inicio + fim,
          paragrafo: iPar,
          // começa dentro de uma fala ("— Vamos? — disse ele.") ou é quase toda fala
          tipo: mask[ini] && fala > 0.2 || fala >= 0.5 ? "dialogo" : "narracao",
          fala
        });
      }
    });
    return frases;
  }

  // engine/src/preprocessar.js
  function palavras(texto) {
    return texto.match(/[A-Za-zÀ-ÿ]+(?:['’-][A-Za-zÀ-ÿ]+)*/g) || [];
  }
  function tempoDe(palavraOriginal) {
    const p = palavraOriginal.toLowerCase();
    if (p.length < 3 || NAO_VERBO.has(p)) return null;
    if (PERFEITO_IRREGULAR.has(p)) return "perfeito";
    if (IMPERFEITO_IRREGULAR.has(p)) return "imperfeito";
    const base2 = p.replace(/-(se|me|te|lhe|lhes|nos|o|a|os|as)$/, "");
    if (/(aria|eria|iria|ariam|eriam|iriam)$/.test(base2)) return "futuro_pret";
    if (/(ava|avam|áva|ávamos)$/.test(base2)) return "imperfeito";
    if (/[^aeiou](ia|iam)$/.test(base2) && base2.length > 4) return "imperfeito";
    if (/(ou|eu|iu|aram|eram|iram|ôs)$/.test(base2) && base2.length > 3) return "perfeito";
    if (/(ara|era|ira)$/.test(base2) && base2.length > 5) return "mais_que_perfeito";
    return null;
  }
  function contarTempos(lista5, personagens) {
    const c = { perfeito: 0, imperfeito: 0, mais_que_perfeito: 0, futuro_pret: 0 };
    for (let i = 0; i < lista5.length; i++) {
      const w = lista5[i];
      if (/^[A-ZÀ-Ý]/.test(w) && (i > 0 || personagens?.has(w.toLowerCase()))) continue;
      const t = tempoDe(w);
      if (t) c[t]++;
    }
    return c;
  }
  function detectarPersonagens(frases, nomesDoUsuario = []) {
    const canonico = /* @__PURE__ */ new Map();
    for (const entrada of nomesDoUsuario) {
      const formas2 = String(entrada).split("|").map((s) => s.trim()).filter(Boolean);
      if (!formas2.length) continue;
      for (const f of formas2) canonico.set(f.toLowerCase(), formas2[0]);
    }
    const total = /* @__PURE__ */ new Map();
    const foraDoInicio = /* @__PURE__ */ new Set();
    for (const f of frases) {
      if (f.tipo === "quebra") continue;
      if (f.tipo === "titulo") {
        for (const re of POV_CABECALHO) {
          const m = f.texto.match(re);
          if (m) {
            for (const w of m[1].split(/\s+/)) if (!canonico.has(w.toLowerCase())) canonico.set(w.toLowerCase(), m[1].split(/\s+/)[0]);
          }
        }
        continue;
      }
      const ws = palavras(f.texto);
      ws.forEach((w, i) => {
        if (!/^[A-ZÀ-Ý][a-zà-ÿ]/.test(w)) return;
        if (STOPWORDS_NOMES.has(w)) return;
        total.set(w, (total.get(w) || 0) + 1);
        if (i > 0) foraDoInicio.add(w);
      });
    }
    for (const [w, n] of total) {
      if (n >= 2 && foraDoInicio.has(w) && !canonico.has(w.toLowerCase())) canonico.set(w.toLowerCase(), w);
    }
    return canonico;
  }
  function nomesNaFrase(texto, personagens) {
    const achados = [];
    const ws = palavras(texto);
    ws.forEach((w, i) => {
      const nome = personagens.get(w.toLowerCase());
      if (nome && /^[A-ZÀ-Ý]/.test(w)) achados.push({ nome, pos: i });
    });
    return achados;
  }
  function preprocessar(frase, personagens) {
    const ws = palavras(frase.texto);
    const minus = ws.map((w) => w.toLowerCase());
    return {
      palavras: ws,
      minus,
      tempos: contarTempos(ws, personagens),
      nomes: nomesNaFrase(frase.texto, personagens),
      primeiraPessoa: frase.tipo !== "dialogo" ? minus.filter((w) => PRONOMES_1P.has(w)).length : 0,
      pergunta: /\?["”»]?\s*$/.test(frase.texto),
      exclamacao: /!["”»]?\s*$/.test(frase.texto),
      curta: ws.length <= 6
    };
  }

  // engine/src/catalogo.js
  var CATEGORIAS = {
    personagem: {
      nome: "Personagens",
      cor: "#1c7ed6",
      subtipos: {
        nomeado: { nome: "Com nome", def: "Personagem chamado por nome próprio." },
        sem_nome: { nome: "Sem nome", def: 'Referido por descrição: "o velho", "a garota de capa".' },
        coletivo: { nome: "Coletivo", def: 'Grupo agindo como um só: "os soldados", "a multidão".' },
        narrador: { nome: "Narrador", def: 'O "eu" que conta, na narrativa em 1ª pessoa.' }
      }
    },
    criatura: {
      nome: "Criaturas",
      cor: "#2b8a3e",
      subtipos: {
        domestico: { nome: "Animal doméstico", p: "cachorro cão cadela gato gata gatinho filhote cavalo égua potro vaca boi porco ovelha cabra galinha galo pato coelho hamster papagaio canário peixinho pônei burro jumento mula" },
        selvagem: { nome: "Animal selvagem", p: "lobo loba raposa urso ursa leão leoa tigre tigresa onça jaguar pantera leopardo guepardo elefante girafa zebra rinoceronte hipopótamo macaco gorila chimpanzé cervo veado alce javali esquilo rato ratazana morcego coiote hiena lince texugo lontra castor gambá camelo canguru coala panda" },
        ave: { nome: "Ave", p: "pássaro passarinho ave águia falcão gavião corvo coruja pombo pomba gaivota andorinha pardal beija-flor pavão cisne garça urubu abutre condor arara tucano pinguim" },
        reptil: { nome: "Réptil ou anfíbio", p: "cobra serpente víbora jararaca cascavel lagarto lagartixa crocodilo jacaré tartaruga cágado sapo rã salamandra camaleão iguana" },
        aquatico: { nome: "Animal aquático", p: "peixe tubarão baleia golfinho polvo lula água-viva caranguejo siri camarão lagosta enguia arraia carpa salmão truta piranha foca morsa estrela-do-mar" },
        inseto: { nome: "Inseto ou aracnídeo", p: "inseto mosca mosquito abelha vespa formiga barata besouro borboleta mariposa grilo gafanhoto libélula vagalume joaninha cupim aranha escorpião carrapato pulga piolho lagarta minhoca verme lesma" },
        fantastica: { nome: "Criatura fantástica", p: "dragão dragoa wyvern serpe fênix grifo unicórnio pégaso quimera hidra basilisco mantícora kraken leviatã sereia tritão centauro minotauro ciclope gigante titã fada duende gnomo troll ogro goblin kitsune tanuki kappa tengu nue kirin baku" },
        morto_vivo: { nome: "Morto-vivo", p: "zumbi vampiro vampira múmia esqueleto carniçal lich espectro aparição assombração revenant" },
        espirito: { nome: "Espírito, demônio ou maldição", p: "fantasma espírito alma demônio demônia diabo diabinho íncubo súcubo youkai yokai oni maldição shikigami possessão entidade sombra wraith poltergeist banshee djinn gênio" },
        divino: { nome: "Ser divino", p: "deus deusa divindade anjo arcanjo querubim serafim semideus kami messias" },
        raca: { nome: "Raça fantástica", p: "elfo elfa anão anã orc orque hobbit halfling meio-elfo feérico licantropo lobisomem metamorfo shinigami kitsune-mimi beastkin" },
        constructo: { nome: "Constructo ou máquina", p: "golem robô androide ciborgue autômato boneco marionete mecha drone" },
        monstro: { nome: "Monstro", p: "monstro fera besta criatura aberração abominação coisa bicho" }
      }
    },
    lugar: {
      nome: "Lugares",
      cor: "#f08c00",
      subtipos: {
        natural: { nome: "Natureza", p: "floresta mata bosque selva montanha monte morro colina serra vale planície campo campina pradaria deserto duna caverna gruta penhasco despenhadeiro abismo cratera vulcão pântano charco clareira trilha savana tundra geleira cânion" },
        agua: { nome: "Água", p: "rio riacho córrego lago lagoa mar oceano praia costa baía enseada cachoeira cascata fonte poço ilha península golfo canal margem" },
        urbano: { nome: "Cidade e rua", p: "rua avenida beco viela praça calçada esquina estrada rodovia ponte viaduto túnel bairro centro periferia subúrbio favela mercado feira parque estacionamento porto cais estação plataforma aeroporto ponto_de_ônibus" },
        edificacao: { nome: "Construção", p: "casa mansão apartamento prédio edifício torre castelo palácio fortaleza muralha templo santuário igreja catedral capela mosteiro convento escola academia colégio universidade hospital clínica loja restaurante bar taverna estalagem pousada hotel fábrica armazém celeiro cabana choupana barraco ruína ruínas masmorra prisão cadeia arena estádio biblioteca museu teatro cinema delegacia quartel mesquita dojo" },
        interior: { nome: "Cômodo e interior", p: "porta portão janela parede teto chão piso muro degrau quarto sala cozinha banheiro corredor escada escadaria porão sótão varanda sacada terraço telhado jardim quintal pátio garagem salão saguão recepção dormitório refeitório enfermaria laboratório escritório biblioteca_particular adega cela calabouço sala_de_aula vestiário" },
        regiao: { nome: "Região e território", p: "reino império país nação estado província distrito condado região território capital cidade vila aldeia vilarejo povoado fronteira continente mundo terra colônia feudo" },
        celeste: { nome: "Céu e espaço", p: "céu firmamento horizonte espaço planeta lua sol estrela galáxia órbita nave_espacial estação_espacial cosmo universo" },
        fantastico: { nome: "Plano fantástico", p: "dimensão plano domínio submundo inferno paraíso limbo abismo_sombrio reino_espiritual mundo_espiritual multiverso portal fenda vazio pesadelo sonho barreira" }
      }
    },
    objeto: {
      nome: "Objetos",
      cor: "#7048e8",
      subtipos: {
        arma: { nome: "Arma", p: "espada katana lâmina adaga punhal faca machado lança arco flecha besta escudo maça martelo foice tridente alabarda cimitarra sabre florete chicote clava bastão nunchaku shuriken kunai arma pistola revólver rifle fuzil espingarda metralhadora granada bomba canhão munição bala" },
        ferramenta: { nome: "Ferramenta", p: "martelo serrote chave_de_fenda alicate pá enxada picareta corda corrente cadeado gancho agulha linha tesoura lupa bússola mapa lanterna vela tocha lampião isqueiro fósforo" },
        vestuario: { nome: "Roupa", p: "roupa camisa camiseta blusa casaco jaqueta capa manto túnica vestido saia calça bermuda shorts uniforme quimono kimono yukata armadura capacete luva luvas bota botas sapato sapatos sandália tênis chapéu capuz cachecol gravata cinto meia meias pijama" },
        acessorio: { nome: "Joia e acessório", p: "anel colar pulseira brinco medalhão amuleto pingente coroa tiara diadema broche relógio óculos venda máscara faixa fita laço mochila bolsa carteira" },
        mobilia: { nome: "Móvel", p: "mesa cadeira cama sofá poltrona banco estante armário gaveta prateleira cômoda escrivaninha baú espelho tapete cortina trono altar lareira futon tatame" },
        recipiente: { nome: "Recipiente", p: "copo xícara caneca taça garrafa jarra jarro tigela prato panela caixa caixote cesta saco sacola frasco vidro pote barril balde jarro_de_água" },
        escrita: { nome: "Escrita e obra", p: "livro caderno diário carta bilhete mensagem envelope pergaminho grimório manuscrito jornal revista mapa_antigo foto fotografia retrato quadro pintura desenho contrato documento convite" },
        tecnologia: { nome: "Tecnologia", p: "celular telefone computador notebook tablet televisão rádio câmera fone tela teclado controle videogame console drone_de_combate chip cartão" },
        veiculo: { nome: "Veículo", p: "carro moto motocicleta bicicleta ônibus caminhão trem metrô avião helicóptero barco navio canoa jangada carruagem carroça nave submarino táxi ambulância" },
        musica: { nome: "Instrumento musical", p: "violão guitarra piano violino flauta tambor bateria harpa sino trompete baixo shamisen koto" },
        magico: { nome: "Artefato mágico", p: "varinha cajado orbe cristal talismã runa selo pergaminho_mágico poção elixir relíquia artefato grimório_proibido dedo_de_sukuna objeto_amaldiçoado" },
        comida: { nome: "Comida e bebida", p: "comida pão bolo biscoito arroz feijão carne peixe_assado sopa ramen lámen sushi onigiri fruta maçã laranja chá café leite água vinho cerveja saquê sake suco doce chocolate sorvete refeição jantar almoço café_da_manhã" },
        valor: { nome: "Dinheiro e valor", p: "dinheiro moeda nota ouro prata joia tesouro gema diamante rubi esmeralda safira pérola" },
        lazer: { nome: "Brinquedo e lazer", p: "boneca boneco bola brinquedo pipa jogo carta_de_baralho dado peão quebra-cabeça" }
      }
    },
    natureza: {
      nome: "Natureza e matéria",
      cor: "#0c8599",
      subtipos: {
        planta: { nome: "Planta", p: "árvore árvores flor flores rosa lírio girassol cerejeira sakura bambu pinheiro carvalho salgueiro grama capim mato arbusto folha folhas galho galhos raiz tronco semente erva musgo cogumelo vinha hera" },
        fenomeno: { nome: "Fenômeno e clima", p: "chuva garoa tempestade trovão relâmpago raio vento brisa ventania tornado furacão neve nevasca granizo neblina névoa nevoeiro geada sol calor frio arco-íris aurora eclipse terremoto maremoto tsunami enchente incêndio fogo chama chamas fumaça faísca" },
        materia: { nome: "Substância e material", p: "água sangue lágrima lágrimas suor terra areia pedra rocha barro lama poeira cinza cinzas pó gelo vapor óleo veneno ferro aço madeira vidro couro seda tecido papel metal ouro_líquido" }
      }
    },
    corpo: {
      nome: "Corpo",
      cor: "#a61e4d",
      subtipos: {
        parte: { nome: "Parte do corpo", p: "cabeça rosto face testa sobrancelha olho olhos pálpebra cílios nariz boca lábio lábios dente dentes língua queixo bochecha orelha pescoço nuca ombro ombros braço braços cotovelo pulso mão mãos dedo dedos unha unhas peito costas barriga estômago cintura quadril perna pernas joelho pé pés tornozelo coração pulmão pele cabelo cabelos garganta coluna espinha" },
        marca: { nome: "Marca e ferimento", p: "cicatriz ferida machucado hematoma corte arranhão queimadura tatuagem sarda pinta sinal" }
      }
    },
    grupo: {
      nome: "Grupos e organizações",
      cor: "#5c940d",
      subtipos: {
        familia: { nome: "Família e clã", p: "família clã linhagem dinastia casa_real" },
        instituicao: { nome: "Instituição", p: "escola academia universidade colégio hospital governo conselho tribunal igreja templo_central biblioteca_real guilda associação sociedade" },
        militar: { nome: "Militar e ordem", p: "exército tropa tropas batalhão esquadrão pelotão legião guarda ordem cavaleiros milícia frota armada" },
        faccao: { nome: "Facção", p: "gangue máfia seita culto bando quadrilha facção rebelião resistência irmandade" },
        equipe: { nome: "Equipe", p: "time equipe grupo dupla trio esquadra turma classe tripulação" }
      }
    },
    poder: {
      nome: "Poderes e magia",
      cor: "#c2255c",
      subtipos: {
        tecnica: { nome: "Técnica", p: "técnica golpe estilo kata postura técnica_inata técnica_amaldiçoada expansão_de_domínio domínio_simples" },
        magia: { nome: "Magia e feitiço", p: "magia feitiço encantamento conjuração invocação maldição bênção profecia ilusão barreira_mágica selo_mágico" },
        habilidade: { nome: "Habilidade e dom", p: "poder poderes habilidade dom talento quirk aura sexto_sentido visão regeneração" },
        energia: { nome: "Energia", p: "energia chakra mana ki qi energia_amaldiçoada energia_reversa reiatsu nen" },
        ritual: { nome: "Ritual e pacto", p: "ritual pacto contrato juramento voto sacrifício cerimônia_de_invocação" }
      }
    },
    evento: {
      nome: "Acontecimentos",
      cor: "#e8590c",
      subtipos: {
        combate: { nome: "Combate", p: "luta batalha guerra duelo combate briga ataque emboscada invasão cerco confronto massacre treino treinamento" },
        celebracao: { nome: "Celebração", p: "festa festival baile casamento aniversário banquete celebração formatura natal ano-novo" },
        cerimonia: { nome: "Cerimônia", p: "funeral enterro velório cerimônia coroação julgamento execução ritual_de_passagem" },
        desastre: { nome: "Desastre", p: "acidente explosão desabamento incêndio_florestal catástrofe tragédia epidemia praga" },
        jornada: { nome: "Viagem e missão", p: "viagem jornada missão expedição fuga resgate perseguição caçada busca aventura" },
        encontro: { nome: "Encontro", p: "reunião encontro conversa entrevista aula prova exame consulta" }
      }
    },
    tempo: {
      nome: "Tempo",
      cor: "#495057",
      subtipos: {
        periodo: { nome: "Parte do dia", p: "manhã tarde noite madrugada amanhecer anoitecer entardecer crepúsculo alvorada meio-dia meia-noite" },
        estacao: { nome: "Estação", p: "primavera verão outono inverno" },
        duracao: { nome: "Duração", p: "segundo minuto hora dia semana mês ano década século instante momento" },
        epoca: { nome: "Época", p: "era época idade_média tempos_antigos passado futuro infância juventude velhice" }
      }
    },
    abstrato: {
      nome: "Ideias e valores",
      cor: "#868e96",
      subtipos: {
        valor: { nome: "Valor e ideal", p: "honra justiça liberdade verdade lealdade coragem vingança paz poder_absoluto destino sorte fé esperança glória" },
        relacao: { nome: "Relação", p: "amizade amor rivalidade inimizade aliança promessa dívida traição confiança" },
        segredo: { nome: "Segredo e informação", p: "segredo mistério enigma pista rumor boato lenda notícia verdade_oculta" }
      }
    }
  };
  var PESSOAS_COMUNS = `homem mulher velho velha idoso idosa garoto garota menino menina moço moça rapaz jovem criança bebê
  senhor senhora sujeito cara estranho estranha desconhecido desconhecida forasteiro forasteira viajante andarilho
  soldado soldada guarda guerreiro guerreira cavaleiro samurai ninja mercenário mercenária caçador caçadora
  médico médica enfermeiro enfermeira professor professora mestre mestra aluno aluna estudante sensei padre freira
  monge sacerdote sacerdotisa feiticeiro feiticeira bruxo bruxa mago maga rei rainha príncipe princesa imperador
  imperatriz lorde dama general capitão capitã comandante policial detetive ladrão ladra assassino assassina
  mendigo mendiga vendedor vendedora comerciante taberneiro taberneira servo serva criado criada mordomo
  irmão irmã pai mãe filho filha avô avó tio tia primo prima neto neta marido esposa noivo noiva
  líder chefe herói heroína vilão vilã inimigo inimiga aliado aliada sobrevivente prisioneiro prisioneira
  pescador pescadora fazendeiro fazendeira ferreiro motorista piloto marinheiro pirata mensageiro espião espiã`;
  var COLETIVOS = "multidão povo soldados guardas aldeões moradores alunos estudantes pessoas homens mulheres crianças inimigos aliados feiticeiros bruxos monges sacerdotes piratas bandidos cavaleiros guerreiros espectadores clientes passageiros";
  function plural(p) {
    if (/ão$/.test(p)) return [p.replace(/ão$/, "ões"), p.replace(/ão$/, "ães"), p.replace(/ão$/, "ãos")];
    if (/[aeiouáéíóúâêô]$/.test(p)) return [p + "s"];
    if (/m$/.test(p)) return [p.replace(/m$/, "ns")];
    if (/al$/.test(p)) return [p.replace(/al$/, "ais")];
    if (/el$/.test(p)) return [p.replace(/el$/, "éis")];
    if (/ol$/.test(p)) return [p.replace(/ol$/, "óis")];
    if (/il$/.test(p)) return [p.replace(/il$/, "is")];
    if (/[rz]$/.test(p)) return [p + "es"];
    if (/s$/.test(p)) return [p];
    return [p + "s"];
  }

  // engine/src/personagens.js
  var CRIATURAS = new Set(Object.values(CATEGORIAS.criatura.subtipos).flatMap((s) => s.p.trim().split(/\s+/)));
  var HONORIFICOS_SUF = /-(sensei|senpai|sama|san|kun|chan|dono|tan|nii|nee|niisan|neesan)$/i;
  var HONORIFICOS_PRE = { "sr": "m", "senhor": "m", "dom": "m", "sra": "f", "senhora": "f", "srta": "f", "dona": "f", "dr": null, "dra": "f", "prof": null, "profa": "f", "mestre": "m", "mestra": "f", "lorde": "m", "lady": "f", "rei": "m", "rainha": "f", "príncipe": "m", "princesa": "f", "capitão": "m", "capitã": "f" };
  var GENERO_SUF = { kun: "m", chan: "f" };
  var PREP_LUGAR = /* @__PURE__ */ new Set(["em", "no", "na", "nos", "nas", "para", "pra", "até", "rumo", "pelo", "pela", "desde"]);
  var NOME_LUGAR = /* @__PURE__ */ new Set(["cidade", "vila", "aldeia", "escola", "academia", "colégio", "rua", "avenida", "reino", "império", "país", "distrito", "templo", "monte", "rio", "lago", "ilha", "clã", "time", "equipe", "grupo", "guilda", "ordem", "bairro", "estação", "hospital", "castelo", "floresta", "universidade", "empresa", "loja", "mar", "oceano", "continente", "planeta", "mundo", "região", "província", "capital"]);
  var SUBST_GENERO = { garoto: "m", menino: "m", rapaz: "m", homem: "m", velho: "m", jovem: null, garota: "f", menina: "f", moça: "f", mulher: "f", velha: "f", irmão: "m", irmã: "f", pai: "m", mãe: "f", filho: "m", filha: "f" };
  var LIGA = /* @__PURE__ */ new Set(["estava", "ficou", "parecia", "era", "continuava", "permanecia", "seguia", "andava", "sentia-se", "mostrava-se"]);
  var NAO_NOMES = /* @__PURE__ */ new Set([
    "Garoto",
    "Fique",
    "Pode",
    "Fala",
    "Lembre",
    "Lembre-se",
    "Cuidado",
    "Mesmo",
    "Todo",
    "Engraçado",
    "Imagina",
    "Vai",
    "Respira",
    "Pensa",
    "Escute",
    "Atenção",
    "Muito",
    "Tá",
    "Hum",
    "Sério",
    "Valeu",
    "Obrigado",
    "Perdão",
    "Jovem",
    "Desde",
    "Ninguém",
    "Acontece",
    "Eu",
    "Retire-se",
    "Postura",
    "Errar",
    "Força",
    "Nada",
    "Passo",
    "Relaxa",
    "Tenta",
    "Isso",
    "Quanto",
    "Quem",
    "Por",
    "Precisa",
    "Impressionante",
    "Alguém",
    "Venha",
    "Seria",
    "Toda",
    "Há",
    "Os",
    "Não",
    "Escuta",
    "Olha",
    "Havia",
    "Dava",
    "Veja",
    "Espera",
    "Calma",
    "Relaxa",
    "Ouvia-se",
    "Ontem",
    "Hoje",
    "Amanhã",
    "Lá",
    "Aqui",
    "Ali",
    "Agora",
    "Então",
    "Depois",
    "Antes",
    "Nunca",
    "Sempre",
    "Talvez",
    "Ninguém",
    "Alguém",
    "Todos",
    "Tudo",
    "Nada",
    "Cada",
    "Sim",
    "Não",
    "Caro",
    "Cara",
    "Querido",
    "Querida",
    "Finalmente",
    "Rápido",
    "Teimoso",
    "Mais",
    "Menos",
    "Por",
    "Pra",
    "Mal",
    "Será",
    "Certo",
    "Errado",
    "Ótimo",
    "Claro",
    // v1.4: palavras de função que abrem frase ('Pouco depois', 'De madrugada', 'Algumas horas depois') não são nomes
    ..."Pouco Muito Algumas Alguns Algum Alguma Horas Dias Meses Anos Semanas Dois Duas Três Quatro Cinco De Do Da Dos Das Naquela Naquele Naquelas Ao Aos À Às Sem Com Para Em No Na Nos Nas Quando Ainda Uma Um Uns Umas Desde Até Enquanto Durante Após Logo Como Assim Mesmo Foi Era Entre Sobre Contra Dentro Fora Perto Longe Atrás Diante Pela Pelo Num Numa Esse Essa Este Esta Aquele Aquela Isso Aquilo Ninguém Nenhum Nenhuma Quase Somente Apenas Só Também Por Aos Deste Desta Daquele Daquela Muitos Muitas Poucos Poucas Outro Outra Outros Outras Vários Várias Nuvens Anos".split(" ")
  ]);
  var palavrasCom = (t) => t.match(/[A-Za-zÀ-ÿ]+(?:['’-][A-Za-zÀ-ÿ]+)*\.?/g) || [];
  var ehMaiuscula = (w) => /^[A-ZÀ-Ý][a-zà-ÿ]/.test(w);
  var limparPonto = (w) => w.replace(/\.$/, "");
  function generoDeAdjetivo(w) {
    const x = w.toLowerCase();
    if (/(ada|ida|osa|ita|ona|eira|ora|nta|a)$/.test(x) && !/(ista|ema|ama|eta)$/.test(x)) return "f";
    if (/(ado|ido|oso|ito|ão|eiro|or|nto|o)$/.test(x)) return "m";
    return null;
  }
  function identificarPersonagens(frases, conhecidos = []) {
    const C = /* @__PURE__ */ new Map();
    const apelido = /* @__PURE__ */ new Map();
    const reg = (nome) => {
      if (!C.has(nome)) C.set(nome, { nome, apelidos: /* @__PURE__ */ new Set([nome]), pessoa: 0, lugar: 0, mencoes: 0, falas: 0, sujeito: 0, primeira: Infinity, g: { m: 0, f: 0 }, dado: false });
      return C.get(nome);
    };
    const ligar = (forma, nome) => {
      apelido.set(forma.toLowerCase(), nome);
      reg(nome).apelidos.add(forma);
    };
    for (const e of conhecidos) {
      const formas2 = String(e).split("|").map((s) => s.trim()).filter(Boolean);
      if (!formas2.length) continue;
      const r = reg(formas2[0]);
      r.dado = true;
      r.pessoa += 10;
      for (const f of formas2) {
        ligar(f, formas2[0]);
        for (const p of f.split(/\s+/)) if (p.length > 2 && /^\p{Lu}/u.test(p)) ligar(p, formas2[0]);
      }
    }
    const canon = (w) => apelido.get(w.toLowerCase()) || null;
    frases.forEach((f, iFrase) => {
      if (f.tipo === "quebra") return;
      if (f.tipo === "titulo") {
        for (const re of POV_CABECALHO) {
          const m = f.texto.match(re);
          if (m) {
            const nome = canon(m[1]) || m[1].split(/\s+/)[0];
            const r = reg(nome);
            ligar(m[1], nome);
            r.pessoa += 5;
            r.mencoes++;
            r.primeira = Math.min(r.primeira, iFrase);
          }
        }
        return;
      }
      const ws = palavrasCom(f.texto);
      for (let i = 0; i < ws.length; i++) {
        let w = ws[i];
        let suf = null;
        const hs = w.match(HONORIFICOS_SUF);
        if (hs) {
          suf = hs[1].toLowerCase();
          w = w.replace(HONORIFICOS_SUF, "");
        }
        w = limparPonto(w);
        if (!ehMaiuscula(w) || STOPWORDS_NOMES.has(w) || NAO_NOMES.has(w) || w.length < 2) continue;
        if (HONORIFICOS_PRE[w.toLowerCase()] !== void 0 && i + 1 < ws.length && ehMaiuscula(limparPonto(ws[i + 1]))) continue;
        let nomeComp = w;
        let j = i + 1;
        while (j < ws.length && ehMaiuscula(limparPonto(ws[j])) && !STOPWORDS_NOMES.has(limparPonto(ws[j])) && !/\.$/.test(ws[j - 1]) && j - i < 3) {
          nomeComp += " " + limparPonto(ws[j].replace(HONORIFICOS_SUF, ""));
          j++;
        }
        const nome = canon(nomeComp) || canon(w) || nomeComp;
        const r = reg(nome);
        if (nomeComp !== w) {
          ligar(nomeComp, nome);
          for (const p of nomeComp.split(" ")) if (!canon(p)) ligar(p, nome);
        } else ligar(w, nome);
        r.mencoes++;
        r.primeira = Math.min(r.primeira, iFrase);
        if (!(i === 0 || /[—–]$/.test(ws[i - 1] || "") || /[.!?…]$/.test(ws[i - 1] || ""))) r.meio = (r.meio || 0) + 1;
        const ant = (ws[i - 1] || "").toLowerCase().replace(/\.$/, "");
        const ant2 = (ws[i - 2] || "").toLowerCase();
        const prox = (ws[j] || "").toLowerCase();
        const prox2 = (ws[j + 1] || "").toLowerCase();
        if (suf) {
          r.pessoa += 2;
          if (GENERO_SUF[suf]) r.g[GENERO_SUF[suf]] += 2;
        }
        if (HONORIFICOS_PRE[ant] !== void 0) {
          r.pessoa += 2;
          if (HONORIFICOS_PRE[ant]) r.g[HONORIFICOS_PRE[ant]] += 3;
        }
        if (FALA.has(ant)) {
          r.pessoa += 3;
          r.falas++;
        }
        if (i === 0 || /[—–]/.test(ws[i - 1] || "")) {
          if (tempoDe(prox) || FALA.has(prox) || /^(se|não|já|também|ainda)$/.test(prox)) {
            r.pessoa += 2;
            r.sujeito++;
          }
        } else if (tempoDe(prox) && !PREP_LUGAR.has(ant)) {
          r.pessoa += 1;
          r.sujeito++;
        }
        if (f.tipo === "dialogo" && (/^[,!?]/.test(f.texto.slice(f.texto.indexOf(w) + w.length).trim()) || /,\s*$/.test(f.texto.slice(0, f.texto.indexOf(w))))) r.pessoa += 1.5;
        if (PREP_LUGAR.has(ant)) r.lugar += 2;
        if (NOME_LUGAR.has(ant) || ant === "de" && NOME_LUGAR.has(ant2)) r.lugar += 3;
        if (ant === "a" || ant === "da" || ant === "na" || ant === "pela") r.g.f += 1;
        if (ant === "o" || ant === "do" || ant === "no" || ant === "pelo") r.g.m += 1;
        if (SUBST_GENERO[ant] !== void 0 && SUBST_GENERO[ant]) {
          r.g[SUBST_GENERO[ant]] += 3;
          r.pessoa += 2;
        }
        if (CRIATURAS.has(ant)) {
          r.pessoa += 2.5;
          r.criatura = ant;
        }
        if (LIGA.has(prox) && prox2) {
          const g = generoDeAdjetivo(prox2);
          if (g) r.g[g] += 1.5;
        }
        if (prox === "," || /,$/.test(ws[j - 1] || "")) {
          const g = generoDeAdjetivo(prox);
          if (g) r.g[g] += 0.5;
        }
        i = j - 1;
      }
      const prim = ws[0] && canon(limparPonto(ws[0]).replace(HONORIFICOS_SUF, ""));
      for (const seg of [frases[iFrase + 1], frases[iFrase + 2]]) {
        if (!prim || !seg || seg.tipo !== "narracao") break;
        const p = (seg.texto.match(/^[A-Za-zÀ-ÿ]+/) || [""])[0].toLowerCase();
        if (p === "ele") {
          reg(prim).g.m += 1;
          break;
        }
        if (p === "ela") {
          reg(prim).g.f += 1;
          break;
        }
        if (/^[A-ZÀ-Ý]/.test(seg.texto) && canon((seg.texto.match(/^[A-Za-zÀ-ÿ]+/) || [""])[0])) break;
      }
    });
    const minusculas = /* @__PURE__ */ new Set();
    for (const f of frases) for (const w of String(f.texto || "").match(/(?<![\p{L}])\p{Ll}[\p{L}-]*/gu) || []) minusculas.add(w);
    const lista5 = [];
    for (const r of C.values()) {
      if (!r.dado && !r.meio && !r.nome.includes(" ") && minusculas.has(r.nome.toLowerCase())) continue;
      const ult = r.nome.split(" ").pop().toLowerCase();
      if (/a$/.test(ult)) r.g.f += 0.6;
      else if (/o$/.test(ult)) r.g.m += 0.6;
      const repetido = r.mencoes >= 2 ? 1 : 0;
      const nota = r.pessoa + repetido - r.lugar;
      const tipo = r.lugar > r.pessoa && !r.dado ? "lugar ou grupo" : "personagem";
      const ok = r.dado || tipo === "personagem" && (nota >= 2 || r.mencoes >= 2 && r.lugar === 0);
      if (!ok && tipo === "personagem") continue;
      const genero2 = r.g.f > r.g.m + 0.5 ? "f" : r.g.m > r.g.f + 0.5 ? "m" : null;
      lista5.push({
        nome: r.nome,
        apelidos: [...r.apelidos].filter((a) => a !== r.nome),
        tipo,
        genero: genero2,
        mencoes: r.mencoes,
        falas: r.falas,
        sujeito: r.sujeito,
        primeira: r.primeira === Infinity ? null : r.primeira,
        criatura: r.criatura || null,
        confianca: r.dado ? 1 : Math.max(0.2, Math.min(1, nota / 6)),
        informado: r.dado
      });
    }
    lista5.sort((a, b) => (b.tipo === "personagem") - (a.tipo === "personagem") || b.mencoes - a.mencoes);
    const mapa = /* @__PURE__ */ new Map();
    const genero = /* @__PURE__ */ new Map();
    for (const p of lista5) {
      if (p.tipo !== "personagem") continue;
      mapa.set(p.nome.toLowerCase(), p.nome);
      for (const a of p.apelidos) mapa.set(a.toLowerCase(), p.nome);
      if (p.genero) genero.set(p.nome, p.genero);
    }
    return { lista: lista5, mapa, genero };
  }

  // engine/src/conjugar.js
  var IRREGULARES = {
    ser: "sou é são fui foi foram era eram fora fôramos seria seriam sendo sido ser fosse fossem seja",
    estar: "estou está estão estive esteve estiveram estava estavam estivera estaria estariam estando estado estar estivesse",
    ter: "tenho tem têm tive teve tiveram tinha tinham tivera teria teriam tendo tido ter tivesse",
    haver: "hei há hão houve houveram havia haviam houvera haveria haveriam havendo havido haver houvesse",
    ir: "vou vai vão fui foi foram ia iam fora iria iriam indo ido ir fosse",
    vir: "venho vem vêm vim veio vieram vinha vinham viera viria viriam vindo vindo vir viesse",
    fazer: "faço faz fazem fiz fez fizeram fazia faziam fizera faria fariam fazendo feito fazer fizesse",
    dizer: "digo diz dizem disse disseram dizia diziam dissera diria diriam dizendo dito dizer dissesse",
    dar: "dou dá dão dei deu deram dava davam dera daria dariam dando dado dar desse",
    ver: "vejo vê veem vi viu viram via viam vira veria veriam vendo visto ver visse",
    pôr: "ponho põe põem pus pôs puseram punha punham pusera poria poriam pondo posto pôr pusesse",
    saber: "sei sabe sabem soube souberam sabia sabiam soubera saberia saberiam sabendo sabido saber soubesse",
    querer: "quero quer querem quis quiseram queria queriam quisera quereria quereriam querendo querido querer quisesse",
    poder: "posso pode podem pude pôde puderam podia podiam pudera poderia poderiam podendo podido poder pudesse",
    trazer: "trago traz trazem trouxe trouxeram trazia traziam trouxera traria trariam trazendo trazido trazer",
    cair: "caio cai caem caí caiu caíram caía caíam caíra cairia cairiam caindo caído cair",
    sair: "saio sai saem saí saiu saíram saía saíam saíra sairia sairiam saindo saído sair",
    ouvir: "ouço ouve ouvem ouvi ouviu ouviram ouvia ouviam ouvira ouviria ouviriam ouvindo ouvido ouvir",
    pedir: "peço pede pedem pedi pediu pediram pedia pediam pedira pediria pediriam pedindo pedido pedir",
    sentir: "sinto sente sentem senti sentiu sentiram sentia sentiam sentira sentiria sentiriam sentindo sentido sentir",
    seguir: "sigo segue seguem segui seguiu seguiram seguia seguiam seguira seguiria seguindo seguido seguir",
    perder: "perco perde perdem perdi perdeu perderam perdia perdiam perdera perderia perdendo perdido perder",
    ler: "leio lê leem li leu leram lia liam lera leria lendo lido ler",
    crer: "creio crê creem cri creu creram cria criam crera creria crendo crido crer",
    rir: "rio ri riem ri riu riram ria riam rira riria rindo rido rir",
    subir: "subo sobe sobem subi subiu subiram subia subiam subira subiria subindo subido subir",
    fugir: "fujo foge fogem fugi fugiu fugiram fugia fugiam fugira fugiria fugindo fugido fugir",
    dormir: "durmo dorme dormem dormi dormiu dormiram dormia dormiam dormira dormiria dormindo dormido dormir",
    mentir: "minto mente mentem menti mentiu mentiram mentia mentiam mentira mentiria mentindo mentido mentir",
    servir: "sirvo serve servem servi serviu serviram servia serviam servira serviria servindo servido servir",
    vestir: "visto veste vestem vesti vestiu vestiram vestia vestiam vestira vestiria vestindo vestido vestir",
    ferir: "firo fere ferem feri feriu feriram feria feriam ferira feriria ferindo ferido ferir",
    preferir: "prefiro prefere preferem preferi preferiu preferiram preferia preferiam preferira preferindo preferido preferir",
    medir: "meço mede medem medi mediu mediram media mediam medira medindo medido medir",
    valer: "valho vale valem vali valeu valeram valia valiam valera valeria valendo valido valer",
    caber: "caibo cabe cabem coube couberam cabia cabiam coubera caberia cabendo cabido caber",
    abrir: "abro abre abrem abri abriu abriram abria abriam abrira abriria abrindo aberto abrir",
    cobrir: "cubro cobre cobrem cobri cobriu cobriram cobria cobriam cobrira cobriria cobrindo coberto cobrir",
    descobrir: "descubro descobre descobrem descobri descobriu descobriram descobria descobriam descobrira descobrindo descoberto descobrir",
    escrever: "escrevo escreve escrevem escrevi escreveu escreveram escrevia escreviam escrevera escrevendo escrito escrever",
    morrer: "morro morre morrem morri morreu morreram morria morriam morrera morreria morrendo morto morrido morrer",
    matar: "mato mata matam matei matou mataram matava matavam matara mataria matando matado morto matar"
  };
  var SUFIXOS = {
    ar: ["o", "a", "am", "ei", "ou", "aram", "ava", "avam", "ara", "aria", "ariam", "ando", "ado", "ar", "asse", "ávamos", "amos"],
    er: ["o", "e", "em", "i", "eu", "eram", "ia", "iam", "era", "eria", "eriam", "endo", "ido", "er", "esse", "íamos", "emos"],
    ir: ["o", "e", "em", "i", "iu", "iram", "ia", "iam", "ira", "iria", "iriam", "indo", "ido", "ir", "isse", "íamos", "imos"]
  };
  var cache = /* @__PURE__ */ new Map();
  function formas(lema) {
    const l = lema.toLowerCase().replace(/-se$/, "").trim();
    if (cache.has(l)) return cache.get(l);
    let out;
    if (IRREGULARES[l]) out = IRREGULARES[l].split(" ");
    else {
      const m = l.match(/^(.*)(ar|er|ir|or)$/);
      if (!m) out = [l];
      else if (m[2] === "or") out = IRREGULARES["pôr"].split(" ").map((f) => m[1].slice(0, -1) + f.replace("pôr", "por"));
      else {
        const [, raiz, t] = m;
        out = SUFIXOS[t].map((s) => raiz + s);
        if (t === "ar") {
          if (raiz.endsWith("c")) out.push(raiz.slice(0, -1) + "quei");
          if (raiz.endsWith("g")) out.push(raiz + "uei");
          if (raiz.endsWith("ç")) out.push(raiz.slice(0, -1) + "cei");
        }
        if ((t === "er" || t === "ir") && /[gc]$/.test(raiz)) out.push(raiz.slice(0, -1) + (raiz.endsWith("g") ? "jo" : "ço"));
      }
    }
    const set2 = new Set(out.filter(Boolean));
    cache.set(l, set2);
    return set2;
  }
  function semCliticos(palavra) {
    return palavra.toLowerCase().replace(/-(se|me|te|lhe|lhes|nos|vos|o|a|os|as|lo|la|los|las|no|na)$/, "");
  }

  // engine/src/lexico-grande.js
  var CLASSES = { V: "verbo", N: "substantivo", A: "adjetivo", J: "substantivo/adjetivo", R: "advérbio", P: "nome próprio" };
  var LEX = null;
  var SENTIDOS = [];
  var NARR = [];
  var POR_N3 = null;
  var MUNDOS = [];
  var STATS = null;
  var IRREG = null;
  var CACHE = /* @__PURE__ */ new Map();
  var SENTIDOS_PT = {
    "noun.person": "pessoa",
    "noun.animal": "animal",
    "noun.plant": "planta",
    "noun.artifact": "objeto feito",
    "noun.location": "lugar",
    "noun.body": "corpo",
    "noun.food": "comida",
    "noun.group": "grupo",
    "noun.substance": "matéria",
    "noun.object": "coisa natural",
    "noun.event": "acontecimento",
    "noun.act": "ação",
    "noun.time": "tempo",
    "noun.feeling": "sentimento",
    "noun.cognition": "ideia",
    "noun.communication": "comunicação",
    "noun.attribute": "qualidade",
    "noun.state": "estado",
    "noun.phenomenon": "fenômeno",
    "noun.possession": "posse",
    "noun.quantity": "quantidade",
    "noun.relation": "relação",
    "noun.shape": "forma",
    "noun.process": "processo",
    "noun.motive": "motivo",
    "noun.Tops": "geral",
    "verb.motion": "movimento",
    "verb.contact": "contato",
    "verb.communication": "fala",
    "verb.perception": "percepção",
    "verb.cognition": "cognição",
    "verb.emotion": "emoção",
    "verb.change": "mudança",
    "verb.social": "social",
    "verb.possession": "posse",
    "verb.creation": "criação",
    "verb.consumption": "consumo",
    "verb.body": "corpo",
    "verb.competition": "conflito",
    "verb.stative": "estado",
    "verb.weather": "clima",
    "adj.all": "qualidade",
    "adj.pert": "relativo a",
    "adj.ppl": "particípio",
    "adv.all": "modo"
  };
  var SENTIDO_PARA_MUNDO = {
    "noun.person": ["personagem", "sem_nome"],
    "noun.animal": ["criatura", "selvagem"],
    "noun.plant": ["natureza", "planta"],
    "noun.artifact": ["objeto", "ferramenta"],
    "noun.location": ["lugar", "regiao"],
    "noun.body": ["corpo", "parte"],
    "noun.food": ["objeto", "comida"],
    "noun.group": ["grupo", "instituicao"],
    "noun.substance": ["natureza", "materia"],
    "noun.object": ["natureza", "materia"],
    "noun.event": ["evento", "encontro"],
    "noun.time": ["tempo", "periodo"],
    "noun.phenomenon": ["natureza", "fenomeno"]
  };
  var SENTIDO_PARA_FUNCAO = {
    "verb.perception": "focalizar.percepcao",
    "verb.cognition": "interiorizar.pensamento",
    "verb.emotion": "interiorizar.emocao",
    "verb.motion": "representar.movimento",
    "verb.contact": "representar.acao",
    "verb.competition": "representar.acao",
    "verb.body": "representar.gesto",
    "noun.feeling": "interiorizar.emocao",
    "verb.weather": "descrever.cronografia"
  };
  var SENTIDO_PARA_EVENTO = {
    "verb.motion": "movimento.deslocamento",
    "verb.competition": "conflito.combate",
    "verb.contact": "posse.manipulacao",
    "verb.change": "mundo.mudanca",
    "verb.social": "relacao.social",
    "verb.possession": "posse.troca",
    "verb.creation": "posse.criacao",
    "verb.consumption": "vida.consumo",
    "verb.body": "vida.corpo",
    "verb.weather": "mundo.natureza",
    "verb.emotion": "mente.sentimento"
  };
  function carregarLexico(texto) {
    const lex = /* @__PURE__ */ new Map();
    let classe = "N";
    let prev = "";
    const porClasse = {};
    let comSentido = 0;
    let inferidos = 0;
    let comMundo = 0;
    let versao = 1;
    let comN3 = 0;
    let formasGeradas = 0;
    let formasTotal = 0;
    const linhas = String(texto).split("\n");
    for (const l of linhas) {
      if (!l) continue;
      if (l[0] === "#") {
        if (l.startsWith("#sentidos ")) SENTIDOS = l.slice(10).split(" ").map((s2) => s2.trim());
        if (l.startsWith("#mundo ")) MUNDOS = l.slice(7).split(" ").map((s2) => s2.trim());
        if (l.startsWith("#narrativa ")) NARR = l.slice(11).split(" ").map((s2) => s2.trim());
        if (l.startsWith("#lexico-motor-narrativo ")) versao = parseInt(l.split(" ")[1], 10) || 1;
        if (l.startsWith("#formas ")) formasGeradas = parseInt(l.slice(8), 10) || 0;
        if (l.startsWith("#formas_total ")) formasTotal = parseInt(l.slice(14), 10) || 0;
        continue;
      }
      if (l[0] === "@") {
        classe = l[1];
        prev = "";
        continue;
      }
      const tab = l.indexOf("	");
      const corpo = tab < 0 ? l : l.slice(0, tab);
      const k = parseInt(corpo[0], 36);
      const w = prev.slice(0, k) + corpo.slice(1);
      prev = w;
      let s = null;
      let mu = null;
      let fl = "";
      let gen = "";
      let n3 = null;
      let n3f = false;
      if (tab >= 0) {
        const campos = l.slice(tab + 1).split("	");
        if (versao >= 2) fl = campos.shift() || "";
        if (campos[0]) {
          s = SENTIDOS[parseInt(campos[0], 16)] || null;
          comSentido++;
        }
        if (campos[1]) mu = MUNDOS[parseInt(campos[1], 16)] || null;
        if (campos[2]) gen = campos[2];
        if (campos[3]) {
          n3 = NARR[parseInt(campos[3], 16)] || null;
          if (n3) comN3++;
          if (campos[3].endsWith("!")) n3f = true;
        }
      }
      const inf = s && s.endsWith("~");
      if (inf) {
        s = s.slice(0, -1);
        inferidos++;
      }
      const chave2 = classe === "P" ? w : w.toLowerCase();
      const ent = { c: classe, s, i: inf || void 0, f: fl || void 0, m: mu || void 0, g: gen || void 0, n: n3 || void 0, nf: n3f || void 0 };
      const ja = lex.get(chave2);
      if (!ja || classe === "V") lex.set(chave2, ent);
      else if (fl && ja.f !== fl) ja.f = (ja.f || "") + fl;
      if (mu) comMundo++;
      porClasse[classe] = (porClasse[classe] || 0) + 1;
    }
    LEX = lex;
    STATS = { verbetes: lex.size, porClasse, comSentido, sentidoPorDerivacao: inferidos, comLugarNoMundo: comMundo, formasGeradas, formasTotal: formasTotal || formasGeradas, comSubSubtipo: comN3, comGenero: [...lex.values()].filter((e) => e.g).length };
    POR_N3 = null;
    CACHE.clear();
    return STATS;
  }
  var lexicoCarregado = () => !!LEX;
  var estatisticasLexico = () => STATS;
  function irregulares() {
    if (IRREG) return IRREG;
    IRREG = /* @__PURE__ */ new Map();
    for (const [lema, s] of Object.entries(IRREGULARES)) for (const f of s.split(" ")) if (!IRREG.has(f)) IRREG.set(f, lema);
    return IRREG;
  }
  var VERB = [];
  var add = (inf, lista5) => {
    for (const s of lista5.split(" ")) VERB.push([s, inf]);
  };
  add("ar", "o as a amos ais am ei aste ou astes aram ava avas ávamos áveis avam ara aras áramos áreis arei arás ará aremos areis arão aria arias aríamos aríeis ariam e es emos eis em asse asses ássemos ásseis assem ar ares armos ardes arem ando ado ada ados adas");
  add("er", "o es e emos eis em i este eu estes eram ia ias íamos íeis iam era eras êramos êreis erei erás erá eremos ereis erão eria erias eríamos eríeis eriam a as amos ais am esse esses êssemos êsseis essem er eres ermos erdes erem endo ido ida idos idas");
  add("ir", "o es e imos is em i iste iu istes iram ia ias íamos íeis iam ira iras íramos íreis irei irás irá iremos ireis irão iria irias iríamos iríeis iriam a as amos ais am isse isses íssemos ísseis issem ir ires irmos irdes irem indo ido ida idos idas");
  var GRAFIA = [["quei", "car"], ["que", "car"], ["ques", "car"], ["quem", "car"], ["guei", "gar"], ["gue", "gar"], ["guem", "gar"], ["cei", "çar"], ["ce", "çar"], ["cem", "çar"], ["ço", "cer"], ["ça", "cer"], ["çam", "cer"], ["jo", "ger"], ["ja", "ger"], ["jo", "gir"], ["ja", "gir"]];
  VERB.sort((a, b) => b[0].length - a[0].length);
  var NOME = [
    ["ões", ["ão"]],
    ["ães", ["ão"]],
    ["ãos", ["ão"]],
    ["ais", ["al"]],
    ["éis", ["el", "il"]],
    ["eis", ["el", "il"]],
    ["óis", ["ol"]],
    ["uis", ["ul"]],
    ["is", ["il"]],
    ["ns", ["m"]],
    ["eses", ["ês"]],
    ["zes", ["z"]],
    ["res", ["r"]],
    ["ses", ["s"]],
    ["s", [""]]
  ];
  var GENERO = [["ã", ["ão"]], ["ora", ["or"]], ["esa", ["ês"]], ["ona", ["ão"]], ["eia", ["eu"]], ["a", ["o", "e", ""]]];
  var GRAU = [["zinho", [""]], ["zinha", [""]], ["zão", [""]], ["inho", ["o", "e", "a", ""]], ["inha", ["a", "o", "e", ""]], ["íssimo", ["o", "e", "a"]], ["íssima", ["a", "o", "e"]], ["ão", ["o", "a", ""]], ["ona", ["a", "o"]]];
  function tenta(w, regras, filtro) {
    for (const [suf, troca] of regras) {
      if (!w.endsWith(suf) || w.length - suf.length < 2) continue;
      const base2 = w.slice(0, -suf.length);
      for (const t of troca) {
        const cand = base2 + t;
        const e = LEX.get(cand);
        if (e && filtro(e)) return { lema: cand, e };
      }
    }
    return null;
  }
  var res = (lema, e, flexao, extra) => ({ ...e.n ? { narrativa: e.n, ...e.nf ? { narrativaForte: true } : {} } : {}, ...e.g ? { genero: e.g } : {}, lema, classe: CLASSES[e.c], codigo: e.c, sentido: e.s, rotulo: e.s ? SENTIDOS_PT[e.s] || e.s : null, inferido: !!e.i, mundo: e.m || (e.s && !e.i && SENTIDO_PARA_MUNDO[e.s] ? SENTIDO_PARA_MUNDO[e.s].join(".") : null), flexao, ...extra || {} });
  var AMBIGUAS = /* @__PURE__ */ new Set(["o", "a", "as", "e", "es", "em", "am", "os", "ar", "er", "ir", "ara", "era", "ira", "ada", "ido", "ida", "ado", "idas", "ados", "adas", "idos", "eis", "ais", "amos", "emos"]);
  function analisarHeuristico(palavra) {
    if (!LEX || !palavra) return null;
    const orig = String(palavra);
    const w = orig.toLowerCase().replace(/-(se|me|te|lhe|lhes|nos|vos|o|a|os|as|lo|la|los|las|no|na)$/, "");
    if (/^[A-ZÀ-Ý]/.test(orig) && LEX.has(orig) && LEX.get(orig).c === "P") return res(orig, LEX.get(orig), "nome");
    const exato = LEX.get(w);
    if (exato && exato.c !== "V") {
      if (w.endsWith("s")) {
        const sing = tenta(w, NOME, (e) => e.c !== "V" && e.c !== "P" && (e.s || e.m));
        if (sing && (sing.e.m || !exato.s)) return res(sing.lema, sing.e, "plural");
      }
      return res(w, exato, "lema");
    }
    const irr = irregulares().get(w);
    if (irr && LEX.has(irr)) return res(irr, LEX.get(irr), w === irr ? "infinitivo" : "conjugado");
    if (exato) return res(w, exato, "infinitivo");
    const ehV = (e) => e.c === "V";
    for (const [suf, inf] of GRAFIA) {
      if (w.endsWith(suf) && w.length > suf.length + 1) {
        const cand = w.slice(0, -suf.length) + inf;
        if (LEX.get(cand)?.c === "V") return res(cand, LEX.get(cand), "conjugado");
      }
    }
    const naoV = (e) => e.c !== "V" && e.c !== "P";
    for (const [suf, inf] of VERB) {
      if (!w.endsWith(suf) || w.length - suf.length < 2) continue;
      const cand = w.slice(0, -suf.length) + inf;
      const e = LEX.get(cand);
      if (e && e.c === "V") {
        if (AMBIGUAS.has(suf)) {
          const n = tenta(w, NOME, naoV) || tenta(w, GENERO, naoV) || (w.endsWith("s") ? tenta(w.slice(0, -1), GENERO, naoV) : null);
          if (n) return res(n.lema, n.e, "plural", { tambemVerbo: cand });
        }
        return res(cand, e, "conjugado");
      }
    }
    let r = tenta(w, NOME, naoV);
    if (r) return res(r.lema, r.e, "plural");
    r = tenta(w, GENERO, naoV);
    if (r) return res(r.lema, r.e, "feminino");
    for (const [suf] of NOME) {
      if (!w.endsWith(suf)) continue;
      const sing = tenta(w, [[suf, NOME.find((x) => x[0] === suf)[1]]], () => true);
      if (sing) break;
      for (const t of NOME.find((x) => x[0] === suf)[1]) {
        const r2 = tenta(w.slice(0, -suf.length) + t, GENERO, naoV) || tenta(w.slice(0, -suf.length) + t, GRAU, naoV);
        if (r2) return res(r2.lema, r2.e, "flexionado");
      }
    }
    r = tenta(w, GRAU, naoV);
    if (r) return res(r.lema, r.e, "grau");
    if (w.endsWith("mente") && w.length > 7) {
      const adj = LEX.get(w.slice(0, -5)) || LEX.get(w.slice(0, -6) + "o");
      if (adj) return { lema: w, classe: "advérbio", codigo: "R", sentido: "adv.all", rotulo: "modo", inferido: true, flexao: "derivado" };
    }
    return null;
  }
  function tamanhoDoLexico() {
    if (!STATS) return null;
    const v = STATS.porClasse.V || 0;
    const nomes = (STATS.porClasse.N || 0) + (STATS.porClasse.A || 0) + (STATS.porClasse.J || 0);
    return { ...STATS, formasEstimadas: STATS.verbetes + v * 60 + nomes * 2 };
  }
  var SFX = null;
  var PFX = null;
  var MAX_SFX = 0;
  var MAX_PFX = 0;
  var NREGRAS = 0;
  var FLAG = {
    A: ["flexão", "plural"],
    B: ["flexão", "plural"],
    C: ["flexão", "plural"],
    D: ["flexão", "gênero e número"],
    E: ["flexão", "gênero, número e grau"],
    F: ["flexão", "feminino"],
    G: ["flexão", "gênero, número e grau"],
    H: ["grau", "superlativo"],
    I: ["grau", "superlativo"],
    J: ["derivação", "advérbio em -mente", "advérbio"],
    K: ["derivação", "advérbio em -mente", "advérbio"],
    L: ["flexão", "particípio", "adjetivo"],
    M: ["derivação", "substantivo em -mento", "substantivo"],
    N: ["derivação", "adjetivo em -tório", "adjetivo"],
    O: ["grau", "diminutivo"],
    P: ["grau", "diminutivo"],
    Q: ["grau", "diminutivo"],
    R: ["grau", "diminutivo"],
    S: ["grau", "diminutivo"],
    T: ["grau", "diminutivo"],
    U: ["grau", "diminutivo"],
    7: ["grau", "diminutivo"],
    V: ["grau", "aumentativo"],
    W: ["grau", "aumentativo"],
    6: ["grau", "aumentativo"],
    X: ["derivação", "substantivo em -idade", "substantivo"],
    Y: ["derivação", "adjetivo em -ante", "adjetivo"],
    Z: ["derivação", "substantivo em -ismo", "substantivo"],
    1: ["derivação", "substantivo em -ismo", "substantivo"],
    2: ["derivação", "nome em -ista", "substantivo/adjetivo"],
    3: ["derivação", "nome em -ista", "substantivo/adjetivo"],
    4: ["derivação", "adjetivo em -lógico", "adjetivo"],
    5: ["nome", "estado brasileiro", "nome próprio"],
    8: ["nome", "sigla", "nome próprio"],
    9: ["flexão", "composição"],
    b: ["flexão", "particípio", "adjetivo"],
    j: ["derivação", "nome em -dor", "substantivo/adjetivo"],
    k: ["flexão", "verbo com pronome"],
    m: ["flexão", "verbo com pronome"],
    n: ["flexão", "verbo com pronome"],
    o: ["flexão", "verbo com pronome"],
    p: ["flexão", "verbo com pronome"],
    q: ["flexão", "verbo com pronome"],
    r: ["flexão", "verbo com pronome"],
    s: ["flexão", "verbo com pronome"],
    v: ["flexão", "verbo com pronome"]
  };
  var CONJ = new Set("acdefghituw".split(""));
  function carregarAfixos(texto) {
    SFX = /* @__PURE__ */ new Map();
    PFX = /* @__PURE__ */ new Map();
    MAX_SFX = 0;
    MAX_PFX = 0;
    NREGRAS = 0;
    const cab = {};
    for (const l of String(texto).split("\n")) {
      if (!l || l[0] === "#") continue;
      const p = l.trim().split(/\s+/);
      if (p.length === 4 && /^[YN]$/.test(p[2])) {
        cab[p[0] + p[1]] = p[2] === "Y";
        continue;
      }
      if (p.length < 5) continue;
      const [tipo, flag, st, ad, cond] = p;
      const r = { flag, strip: st === "0" ? "" : st, add: ad === "0" ? "" : ad, cross: !!cab[tipo + flag] };
      try {
        r.cond = cond === "." ? null : new RegExp(tipo === "SFX" ? cond + "$" : "^" + cond, "u");
      } catch {
        continue;
      }
      const m = tipo === "SFX" ? SFX : PFX;
      if (!m.has(r.add)) m.set(r.add, []);
      m.get(r.add).push(r);
      if (tipo === "SFX") MAX_SFX = Math.max(MAX_SFX, r.add.length);
      else MAX_PFX = Math.max(MAX_PFX, r.add.length);
      NREGRAS++;
    }
    CACHE.clear();
    return { regras: NREGRAS };
  }
  var afixosCarregados = () => !!SFX;
  function sufixos(w, exigeCross) {
    const out = [];
    for (let L2 = Math.min(MAX_SFX, w.length - 1); L2 >= 0; L2--) {
      const rs = SFX.get(L2 ? w.slice(-L2) : "");
      if (!rs) continue;
      const base2 = w.slice(0, w.length - L2);
      for (const r of rs) {
        if (exigeCross && !r.cross) continue;
        const stem = base2 + r.strip;
        if (r.cond && !r.cond.test(stem)) continue;
        const e = LEX.get(stem);
        if (e && e.f && e.f.includes(r.flag)) out.push({ lema: stem, e, flag: r.flag });
      }
    }
    return out;
  }
  function analisesDaForma(palavra) {
    if (!LEX || !SFX) return [];
    const w = String(palavra).toLowerCase();
    const out = [];
    const e0 = LEX.get(w);
    if (e0) out.push({ lema: w, e: e0, flag: null });
    for (const a of sufixos(w, false)) out.push(a);
    for (let L2 = 1; L2 <= Math.min(MAX_PFX, w.length - 2); L2++) {
      const rs = PFX.get(w.slice(0, L2));
      if (!rs) continue;
      for (const r of rs) {
        const stem = r.strip + w.slice(L2);
        if (r.cond && !r.cond.test(stem)) continue;
        const e = LEX.get(stem);
        if (e && e.f && e.f.includes(r.flag)) out.push({ lema: stem, e, flag: r.flag, prefixo: r.add });
        if (r.cross) {
          for (const a of sufixos(stem, true)) if (a.e.f.includes(r.flag)) out.push({ ...a, prefixo: r.add });
        }
      }
    }
    return out;
  }
  var PESSOAS = ["1ª do singular", "2ª do singular", "3ª do singular", "1ª do plural", "2ª do plural", "3ª do plural"];
  var TEMPOS = {
    ar: { presente: "o as a amos ais am", perfeito: "ei aste ou amos astes aram", imperfeito: "ava avas ava ávamos áveis avam", "mais-que-perfeito": "ara aras ara áramos áreis aram", futuro: "arei arás ará aremos areis arão", "futuro do pretérito": "aria arias aria aríamos aríeis ariam", "subjuntivo presente": "e es e emos eis em", "subjuntivo imperfeito": "asse asses asse ássemos ásseis assem", "infinitivo pessoal": "ar ares ar armos ardes arem", gerúndio: "ando", particípio: "ado" },
    er: { presente: "o es e emos eis em", perfeito: "i este eu emos estes eram", imperfeito: "ia ias ia íamos íeis iam", "mais-que-perfeito": "era eras era êramos êreis eram", futuro: "erei erás erá eremos ereis erão", "futuro do pretérito": "eria erias eria eríamos eríeis eriam", "subjuntivo presente": "a as a amos ais am", "subjuntivo imperfeito": "esse esses esse êssemos êsseis essem", "infinitivo pessoal": "er eres er ermos erdes erem", gerúndio: "endo", particípio: "ido" },
    ir: { presente: "o es e imos is em", perfeito: "i iste iu imos istes iram", imperfeito: "ia ias ia íamos íeis iam", "mais-que-perfeito": "ira iras ira íramos íreis iram", futuro: "irei irás irá iremos ireis irão", "futuro do pretérito": "iria irias iria iríamos iríeis iriam", "subjuntivo presente": "a as a amos ais am", "subjuntivo imperfeito": "isse isses isse íssemos ísseis issem", "infinitivo pessoal": "ir ires ir irmos irdes irem", gerúndio: "indo", particípio: "ido" }
  };
  var IRREG_POS = [["presente", 0], ["presente", 2], ["presente", 5], ["perfeito", 0], ["perfeito", 2], ["perfeito", 5], ["imperfeito", 2], ["imperfeito", 5], ["mais-que-perfeito", 2], ["futuro do pretérito", 2], ["futuro do pretérito", 5], ["gerúndio", null], ["particípio", null], ["infinitivo", null], ["subjuntivo imperfeito", 2]];
  var IRREG_POS14 = IRREG_POS.filter((_, j) => j !== 3);
  var posDe = (lista5) => lista5.length === 15 ? IRREG_POS : lista5.length === 14 ? IRREG_POS14 : null;
  function tempoEPessoa(forma, lema) {
    const f = String(forma).toLowerCase().replace(/-.*$/, "");
    if (f === lema) return { tempo: "infinitivo", pessoa: null };
    const irr = IRREGULARES[lema];
    if (irr) {
      const lista5 = irr.split(" ");
      const POS = posDe(lista5);
      if (POS) {
        const ks = lista5.map((x, j) => x === f ? j : -1).filter((j) => j >= 0 && POS[j]);
        const k = ks.find((j) => POS[j][1] === 2) ?? ks[0] ?? -1;
        if (k >= 0) {
          const [tempo, i] = POS[k];
          return { tempo, pessoa: i == null ? null : PESSOAS[i], i: i ?? 2 };
        }
      }
    }
    const m = String(lema).match(/^(.*)(ar|er|ir)$/);
    if (!m) return null;
    const [, raiz, conj2] = m;
    const raizes = (st) => [st, st.replace(/qu$/, "c"), st.replace(/gu$/, "g"), st.replace(/c$/, "ç"), st.replace(/ç$/, "c"), st.replace(/j$/, "g")];
    for (const [tempo, s] of Object.entries(TEMPOS[conj2])) {
      const lista5 = s.split(" ");
      const ordem = lista5.length === 6 ? [2, 5, 0, 3, 1, 4] : [0];
      for (const i of ordem) {
        const suf = lista5[i];
        if (!f.endsWith(suf)) continue;
        if (raizes(f.slice(0, f.length - suf.length)).includes(raiz)) return { tempo, pessoa: lista5.length === 6 ? lista5[0] === lista5[2] && i === 2 ? "1ª ou 3ª do singular" : PESSOAS[i] : null, i };
      }
    }
    if (/(ada|ados|adas|ida|idos|idas)$/.test(f)) return { tempo: "particípio", pessoa: null };
    return null;
  }
  function conjugar(lema, tempo, i = 2) {
    const m = String(lema).match(/^(.*)(ar|er|ir)$/);
    if (IRREGULARES[lema]) {
      const lista6 = IRREGULARES[lema].split(" ");
      const POS = posDe(lista6);
      if (!POS) return null;
      const k = POS.findIndex(([t, p]) => t === tempo && (p === null || p === i));
      return k >= 0 ? lista6[k] : null;
    }
    if (!m) return null;
    const [, raiz, conj2] = m;
    const lista5 = (TEMPOS[conj2][tempo] || "").split(" ");
    if (!lista5[0]) return null;
    const suf = lista5.length === 6 ? lista5[i] : lista5[0];
    let r = raiz;
    if (conj2 === "ar" && /^[eé]/.test(suf)) r = r.replace(/c$/, "qu").replace(/g$/, "gu").replace(/ç$/, "c");
    if (conj2 !== "ar" && /^[oa]/.test(suf)) r = r.replace(/c$/, "ç").replace(/g$/, "j");
    return r + suf;
  }
  function pluralizar(w) {
    if (/ão$/.test(w)) return w.replace(/ão$/, "ões");
    if (/[rzs]$/.test(w) && !/[ê]s$/.test(w)) return /s$/.test(w) ? w : w + "es";
    if (/al$/.test(w)) return w.replace(/al$/, "ais");
    if (/el$/.test(w)) return w.replace(/el$/, "éis");
    if (/ol$/.test(w)) return w.replace(/ol$/, "óis");
    if (/il$/.test(w)) return w.replace(/il$/, "is");
    if (/m$/.test(w)) return w.replace(/m$/, "ns");
    return w + "s";
  }
  function gerarFormas(lema, limite = 400) {
    if (!LEX || !SFX) return [];
    const e = LEX.get(lema);
    if (!e || !e.f) return [lema];
    const out = /* @__PURE__ */ new Set([lema]);
    for (const rs of SFX.values()) {
      for (const r of rs) {
        if (!e.f.includes(r.flag)) continue;
        if (r.strip && !lema.endsWith(r.strip)) continue;
        if (r.cond && !r.cond.test(lema)) continue;
        out.add(lema.slice(0, lema.length - r.strip.length) + r.add);
        if (out.size >= limite) return [...out];
      }
    }
    return [...out];
  }
  var ORDEM_CLASSE = { V: 1, N: 2, J: 2, A: 3, R: 4, P: 5 };
  function escolher(w, as) {
    const pluralDe = (a) => a.flag && "ABCDEG".includes(a.flag) && w.endsWith("s") && !a.lema.endsWith("s");
    const temPlural = as.some(pluralDe);
    const peso = (a) => {
      let p = (a.flag === null ? 0 : 10) + (a.prefixo ? 5 : 0) + (a.flag && FLAG[a.flag] && FLAG[a.flag][0] === "derivação" ? 4 : 0) + (a.e.s ? 0 : 1) + (a.e.c === "P" ? 3 : 0);
      if (a.flag === null && temPlural && w.endsWith("s")) p += 12;
      if (a.flag && CONJ.has(a.flag)) {
        const tp = tempoEPessoa(w, a.lema);
        if (!tp || /2ª/.test(tp.pessoa || "")) p += 8;
        else if (/subjuntivo/.test(tp.tempo)) p += 3;
      }
      return p;
    };
    return [...as].sort((a, b) => peso(a) - peso(b) || ORDEM_CLASSE[a.e.c] - ORDEM_CLASSE[b.e.c])[0];
  }
  function descrever(w, a, todas) {
    const info = a.flag ? FLAG[a.flag] : null;
    const ehConj = a.flag && (CONJ.has(a.flag) || a.flag >= "" && a.e.c === "V");
    let classe = CLASSES[a.e.c];
    if (info && info[2]) classe = info[2];
    if (ehConj || a.flag && FLAG[a.flag] && FLAG[a.flag][1] === "verbo com pronome") classe = "verbo";
    const flexao = a.flag === null ? a.e.c === "V" ? "infinitivo" : "lema" : ehConj || FLAG[a.flag]?.[1] === "verbo com pronome" ? "conjugado" : info ? info[1] : "flexionado";
    const tp = classe === "verbo" ? tempoEPessoa(w, a.lema) : null;
    const traços = {};
    if (tp) {
      traços.tempo = tp.tempo;
      if (tp.pessoa) traços.pessoa = tp.pessoa;
    }
    if (classe !== "verbo") {
      if (/s$/.test(w) && !/s$/.test(a.lema)) traços.numero = "plural";
      if (/(a|as|ã|ãs|ora|oras|esa|esas)$/.test(w) && !/(a|ã)$/.test(a.lema)) traços.genero = "feminino";
      if (info && info[0] === "grau") traços.grau = info[1];
    }
    if (a.prefixo) traços.prefixo = a.prefixo.replace(/-$/, "");
    let lemaFinal = a.lema;
    if (/adjetivo/.test(classe) && /a$/.test(a.lema)) {
      const masc = a.lema.replace(/a$/, "o");
      const em = LEX.get(masc);
      if (em && (em.c === "A" || em.c === "J")) {
        lemaFinal = masc;
        traços.genero = "feminino";
      }
    }
    const outras = todas.filter((x) => x !== a && (x.lema !== a.lema || x.e.c !== a.e.c)).map((x) => `${x.lema} (${CLASSES[x.e.c]})`);
    const eFinal = lemaFinal !== a.lema ? LEX.get(lemaFinal) : a.e;
    const r = res(lemaFinal, { ...eFinal, s: eFinal.s || a.e.s }, flexao, { ...Object.keys(traços).length ? { traços } : {}, ...outras.length ? { outras: [...new Set(outras)].slice(0, 4) } : {} });
    r.classe = classe;
    if (classe === "verbo") r.codigo = "V";
    if (classe === "advérbio") r.codigo = "R";
    if (a.e.c === "V" && classe !== "verbo") r.codigo = classe === "adjetivo" ? "A" : classe === "substantivo" ? "N" : "J";
    const comoVerbo = todas.find((x) => x.e.c === "V" && x !== a);
    if (comoVerbo && classe !== "verbo") r.tambemVerbo = comoVerbo.lema;
    return r;
  }
  var CLUS_RE = "(no-l[oa]s?|vo-l[oa]s?|se-(?:me|te|lhes|lhe|nos|vos)|lh[oa]s?|lhes|lhe|m[oa]s?|t[oa]s?|l[oa]s?|n[oa]s?|me|te|se|nos|vos|[oa]s?)";
  var RE_MESO = new RegExp(`^(.+?)-${CLUS_RE}-(ei|ás|á|emos|eis|ão|ia|ias|íamos|íeis|iam)$`);
  var RE_ENCL = new RegExp(`^(.+?)-${CLUS_RE}$`);
  var SEM_ACENTO = { á: "a", ê: "e", ô: "o", â: "a" };
  var tira = (s) => s.replace(/[áêôâ]$/, (c) => SEM_ACENTO[c]);
  var FUNCAO_PRON = (c) => /^(lhe|lhes)$/.test(c) ? "objeto indireto" : /^(l|n)?[oa]s?$/.test(c) ? "objeto direto" : /^(se|me|te|nos|vos)$/.test(c) ? "reflexivo ou objeto" : "objeto direto e indireto juntos";
  function verboDe(base2) {
    const as = analisesDaForma(base2).filter((a2) => a2.e.c === "V" && (a2.flag === null || CONJ.has(a2.flag) || a2.flag >= ""));
    if (!as.length) return null;
    const a = escolher(base2, as);
    const r = descrever(base2, a, as);
    return r.classe === "verbo" ? r : null;
  }
  function analisarComPronome(w) {
    let m = w.match(RE_MESO);
    if (m) {
      const [, st2, clus2, fim] = m;
      const raiz = /^l[oa]s?$/.test(clus2) ? tira(st2) + "r" : st2;
      const r = verboDe(raiz + fim);
      if (r) return { ...r, flexao: "conjugado com pronome", traços: { ...r.traços || {}, pronome: clus2, funcaoPronome: FUNCAO_PRON(clus2), colocacao: "mesóclise" } };
    }
    m = w.match(RE_ENCL);
    if (!m) return null;
    const [, st, clus] = m;
    let cands = [st];
    if (/^l[oa]s?$/.test(clus)) cands = [tira(st) + "r", st + "s", tira(st) + "z", st.replace(/ô$/, "ôs"), st.replace(/ô$/, "ôr"), st + "r"];
    else if (/^n[oa]s?$/.test(clus) && /(m|ão|õe)$/.test(st)) cands = [st];
    else if (clus === "nos" && /mo$/.test(st)) cands = [st + "s", st];
    for (const b of cands) {
      const r = verboDe(b);
      if (r) return { ...r, flexao: "conjugado com pronome", traços: { ...r.traços || {}, pronome: clus, funcaoPronome: FUNCAO_PRON(clus), colocacao: "ênclise" } };
    }
    return null;
  }
  function analisarPalavra(palavra) {
    if (!LEX || !palavra) return null;
    const chave2 = String(palavra);
    if (CACHE.has(chave2)) return CACHE.get(chave2);
    let r = null;
    if (SFX) {
      if (/^[A-ZÀ-Ý]/.test(chave2) && LEX.get(chave2)?.c === "P") r = res(chave2, LEX.get(chave2), "nome");
      else {
        const w = chave2.toLowerCase();
        let as = analisesDaForma(w);
        if (w.includes("-") && (!as.length || as.every((x) => x.e.c !== "V" || x.flag === null || !CONJ.has(x.flag)))) {
          const rp = analisarComPronome(w);
          if (rp) {
            CACHE.set(chave2, rp);
            return rp;
          }
        } else if (w.includes("-") && as.length) {
          const rp = analisarComPronome(w);
          if (rp) {
            CACHE.set(chave2, rp);
            return rp;
          }
        }
        if (!as.length && w.includes("-")) as = analisesDaForma(w.replace(/-(se|me|te|lhe|lhes|nos|vos|o|a|os|as|lo|la|los|las|no|na)$/, ""));
        if (as.length) {
          const a = escolher(w, as);
          r = descrever(w, a, as);
          if (!r.sentido && a.e.c === "V") r.sentido = a.e.s || null;
        }
      }
    }
    if (!r) r = analisarHeuristico(chave2);
    else if (r.classe === "verbo" && r.traços && /2ª/.test(r.traços.pessoa || "")) {
      const h = analisarHeuristico(chave2);
      if (h && h.classe !== "verbo") r = h;
    }
    if (CACHE.size > 5e4) CACHE.clear();
    CACHE.set(chave2, r);
    return r;
  }
  var REL = null;
  var VOC = null;
  var RSTATS = null;
  var NOMES_REL = { S: "sinônimos", A: "antônimos", G: "mais gerais", E: "mais específicos", P: "partes", T: "faz parte de", M: "grupo de que faz parte", N: "membros", C: "causa ou implica", V: "parecidos", X: "sentidos" };
  function carregarRelacoes(texto) {
    const L2 = String(texto).split("\n");
    let i = 0;
    while (i < L2.length && !L2[i].startsWith("#palavras ")) i++;
    const n = parseInt(L2[i].split(" ")[1], 10);
    VOC = L2.slice(i + 1, i + 1 + n);
    i += 1 + n;
    REL = /* @__PURE__ */ new Map();
    let total = 0;
    for (let k = i + 1; k < L2.length; k++) {
      const l = L2[k];
      if (!l) continue;
      const c = l.split("	");
      REL.set(VOC[parseInt(c[0], 36)], c.slice(1));
      total += c.length - 1;
    }
    RSTATS = { palavras: REL.size, vocabulario: VOC.length };
    return RSTATS;
  }
  var relacoesCarregadas = () => !!REL;
  var estatisticasRelacoes = () => RSTATS;
  function relacoesDe(palavra) {
    if (!REL) return null;
    let w = String(palavra).toLowerCase();
    if (!REL.has(w)) {
      const a = analisarPalavra(palavra);
      if (a && REL.has(a.lema)) w = a.lema;
      else return null;
    }
    const out = { lema: w };
    for (const campo of REL.get(w)) {
      const k = campo[0];
      const v = campo.slice(2);
      out[k] = k === "X" ? v.split(",") : v.split(",").map((x) => VOC[parseInt(x, 36)]);
    }
    return out;
  }
  function flexionarComo(formaOriginal, novoLema) {
    const a = analisarPalavra(formaOriginal);
    if (!a) return novoLema;
    if (a.classe === "verbo") {
      if (!a.traços || !a.traços.tempo) return a.flexao === "infinitivo" ? novoLema : null;
      if (a.traços.tempo === "infinitivo") return novoLema;
      const tp = tempoEPessoa(formaOriginal, a.lema);
      if (!tp) return null;
      return conjugar(novoLema, tp.tempo, tp.i ?? 2);
    }
    let w = novoLema;
    if (a.traços && a.traços.genero === "feminino" && /o$/.test(w)) w = w.replace(/o$/, "a");
    if (a.traços && a.traços.numero === "plural") w = pluralizar(w);
    return w;
  }
  function palavrasDe(chave3, n = 12) {
    if (!LEX) return [];
    if (!POR_N3) {
      POR_N3 = /* @__PURE__ */ new Map();
      for (const [w, e] of LEX) if (e.n && !e.i && /^[a-zà-ÿ]+$/.test(w)) {
        if (!POR_N3.has(e.n)) POR_N3.set(e.n, []);
        POR_N3.get(e.n).push(w);
      }
    }
    const l = POR_N3.get(chave3) || [];
    const out = [];
    const passo = Math.max(1, Math.floor(l.length / n));
    for (let k = 0; k < l.length && out.length < n; k += passo) out.push(l[k]);
    return out;
  }
  var PAR_GENERO = { o: "a", os: "as", um: "uma", uns: "umas", do: "da", dos: "das", no: "na", nos: "nas", pelo: "pela", pelos: "pelas", ao: "à", aos: "às", este: "esta", estes: "estas", esse: "essa", esses: "essas", aquele: "aquela", aqueles: "aquelas", seu: "sua", seus: "suas", meu: "minha", meus: "minhas", teu: "tua", teus: "tuas", nosso: "nossa", nossos: "nossas", dele: "dele", num: "numa", dum: "duma" };
  var GENERO_INV = Object.fromEntries(Object.entries(PAR_GENERO).flatMap(([m, f]) => [[m, f], [f, m]]));
  function generoDe(palavra) {
    const a = analisarPalavra(palavra);
    if (!a) return null;
    if (a.genero) return a.traços && a.traços.genero === "feminino" && a.genero === "m" ? "f" : a.genero;
    return null;
  }
  function trocarComConcordancia(texto, de, para) {
    const re = new RegExp(`(^|[^\\p{L}])(${de.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})(?![\\p{L}])`, "u");
    const m = re.exec(texto);
    if (!m) return null;
    const ini = m.index + m[1].length;
    let antes = texto.slice(0, ini);
    const gDe = generoDe(de), gPara = generoDe(para);
    if (gDe && gPara && gDe !== gPara) {
      antes = antes.replace(/([\p{L}]+)(\s+)$/u, (t, art2, esp) => {
        const low = art2.toLowerCase();
        const novo = GENERO_INV[low];
        if (!novo) return t;
        const caixa = /^[A-ZÀ-Ý]/.test(art2) ? novo.charAt(0).toUpperCase() + novo.slice(1) : novo;
        return caixa + esp;
      });
    }
    const casado = /^[A-ZÀ-Ý]/.test(de) ? para.charAt(0).toUpperCase() + para.slice(1) : para;
    return antes + casado + texto.slice(ini + de.length);
  }

  // engine/src/biblioteca.js
  var TAXONOMIA = {
    representar: {
      nome: "Representar",
      subtipos: {
        acao: { nome: "Ação física", def: "O que o corpo faz em cena, uma vez, agora.", ex: "Megumi saltou para trás e rolou pelo chão." },
        movimento: { nome: "Deslocamento", def: "Ir, vir, entrar, sair: alguém muda de lugar.", ex: "Gojo atravessou o portal." },
        gesto: { nome: "Gesto e reação do corpo", def: "Expressão, postura e microações que mostram emoção sem nomeá-la.", ex: "Ela deu de ombros e desviou o olhar." },
        fala_direta: { nome: "Fala direta", def: "A fala da personagem com as próprias palavras, com travessão ou aspas.", ex: "— Vamos — disse ele." },
        fala_relatada: { nome: "Fala relatada", def: "Discurso indireto ou resumido: o narrador conta o que foi dito.", ex: "Ele disse que voltaria antes do anoitecer." },
        sumario: { nome: "Sumário", def: "Muito tempo de história em poucas palavras.", ex: "Durante semanas, treinaram sem descanso." },
        habito: { nome: "Ação habitual", def: "Frequência iterativa: o que acontecia sempre, não uma vez.", ex: "Todas as manhãs, ele corria até o rio." },
        fala_livre: { nome: "Fala direta livre", def: "Fala ou pensamento da personagem em 1ª ou 2ª pessoa, sem travessão nem aspas, no meio da narração.", ex: "Ela bateu a porta. Você não manda em mim, nunca mandou." }
      }
    },
    expor: {
      nome: "Expor",
      subtipos: {
        antecedente: { nome: "Antecedente (backstory)", def: "O que aconteceu antes da cena e explica o agora.", ex: "Desde que cruzara o primeiro portal, nada era igual." },
        regra_mundo: { nome: "Regra do mundo", def: "Como funciona o poder, a magia, a sociedade, a tecnologia.", ex: "O Infinito funcionava pela metade naquele mundo." },
        causa: { nome: "Explicação causal", def: "Porquês: liga fatos com causa e consequência.", ex: "Ninguém subia ali, porque o teto ameaçava cair." },
        apresentacao: { nome: "Apresentação de personagem", def: "Quem é alguém: idade, função, origem, papel.", ex: "Maki era a mais velha das irmãs Zen'in." },
        relacao: { nome: "Relação e situação", def: "Laços entre personagens e o estado das coisas.", ex: "As duas mal se falavam desde o treino." },
        rumor: { nome: "Fonte e rumor", def: "Informação atribuída a alguém, a um texto ou ao boato.", ex: "Diziam que o clã guardava um segredo." }
      }
    },
    enunciar: {
      nome: "Enunciar",
      subtipos: {
        intrusao: { nome: "Intrusão do narrador", def: "O narrador fala de si, opina em primeira pessoa.", ex: "Confesso que nunca entendi aquele homem." },
        apelo_leitor: { nome: "Apelo ao leitor", def: "O narrador se dirige a quem lê.", ex: "Caro leitor, não se apegue a ele." },
        metanarrativa: { nome: "Metanarrativa", def: "Fala da própria história ou do ato de contar.", ex: "Mas isso é assunto para outro capítulo." },
        testemunho: { nome: "Testemunho", def: 'De onde vem o que se conta: "eu vi", "me contaram".', ex: "Eu estava lá e vi tudo." },
        incerteza: { nome: "Incerteza do narrador", def: "Hesitação, memória falha, narrador pouco confiável.", ex: "Não sei ao certo se foi naquela noite." },
        agora_narrador: { nome: "Agora do narrador", def: "O presente de quem conta, distante dos fatos.", ex: "Até hoje lembro do cheiro da chuva." }
      }
    },
    descrever: {
      nome: "Descrever",
      subtipos: {
        topografia: { nome: "Lugar (topografia)", def: "Espaço, paisagem, ambiente, arquitetura.", ex: "A ponte de pedra se estendia sobre um rio escuro." },
        prosopografia: { nome: "Aparência (prosopografia)", def: "Corpo, rosto, roupas, traços físicos.", ex: "Tinha olhos azuis e o cabelo branco desgrenhado." },
        etopeia: { nome: "Caráter (etopeia)", def: "Temperamento e modo de ser, mostrado como traço estável.", ex: "Era teimoso e generoso na mesma medida." },
        cronografia: { nome: "Tempo e clima (cronografia)", def: "Hora, estação, luz do dia, clima.", ex: "Era fim de outono e o sol já se punha." },
        objeto: { nome: "Objeto", def: "Coisas: armas, roupas, móveis, artefatos.", ex: "A espada tinha a lâmina rachada perto do cabo." },
        sensorial: { nome: "Sensações", def: "Som, cheiro, gosto, tato: o que não é só visão.", ex: "O ar cheirava a ferro e a chuva." },
        atmosfera: { nome: "Atmosfera", def: "O clima emocional do lugar.", ex: "Um silêncio pesado tomava a sala." },
        dinamica: { nome: "Descrição em movimento", def: "O espaço se revela conforme alguém avança ou olha.", ex: "À medida que subia, as paredes ficavam mais estreitas." }
      }
    },
    interiorizar: {
      nome: "Interiorizar",
      def: "Tudo o que acontece por dentro de quem vive a história (pessoa, criatura, espírito ou máquina com mente): pensar, deduzir, crer, lembrar, querer, decidir, duvidar, imaginar, pressentir, sentir emoções e sensações do corpo.",
      subtipos: {
        pensamento: { nome: "Pensamento", def: "Raciocínio, conclusão, pergunta interna.", ex: "Ele concluiu que não havia saída." },
        memoria: { nome: "Memória", def: "Lembrança que volta à mente.", ex: "Lembrou da primeira vez em que o viu." },
        emocao: { nome: "Emoção", def: "Sentimento nomeado ou implícito.", ex: "Sentia uma raiva antiga crescer." },
        corpo: { nome: "Sensação interna", def: "O corpo por dentro: coração, estômago, respiração.", ex: "O coração disparou." },
        desejo: { nome: "Desejo e medo", def: "Querer, temer, esperar.", ex: "Queria, mais que tudo, voltar para casa." },
        decisao: { nome: "Decisão", def: "Escolha e intenção que mudam o rumo.", ex: "Decidiu que iria sozinho." },
        duvida: { nome: "Dúvida", def: "Hesitação, pergunta sem resposta.", ex: "Será que ela tinha razão?" },
        imaginacao: { nome: "Imaginação e sonho", def: "Sonhar, devanear, imaginar, fantasiar, ver na mente.", ex: "Imaginou a casa vazia, o portão aberto." },
        intuicao: { nome: "Intuição e pressentimento", def: "Saber sem saber como: palpite, instinto, mau pressentimento.", ex: "O lobo pressentiu a armadilha antes de vê-la." }
      }
    },
    estruturar: {
      nome: "Estruturar",
      subtipos: {
        quebra: { nome: "Quebra de cena", def: "Corte visual entre cenas.", ex: "◇◇◇" },
        titulo: { nome: "Título ou cabeçalho", def: "Capítulo, parte, cabeçalho de ponto de vista.", ex: "POV Megumi" },
        elipse: { nome: "Salto no tempo (elipse)", def: 'Pula um período: "três dias depois".', ex: "Três dias depois, a cidade ainda fumegava." },
        transicao_espaco: { nome: "Troca de lugar", def: "Leva a narração para outro espaço.", ex: "Do outro lado da cidade, Yuji acordava." },
        analepse: { nome: "Volta ao passado (analepse)", def: "Flashback.", ex: "Anos antes, num telhado em Sendai, tudo começou." },
        prolepse: { nome: "Antecipação (prolepse)", def: 'Adianta o futuro: "mal sabia ele".', ex: "Mal sabia ele que aquela seria a última vez." },
        paralela: { nome: "Montagem paralela", def: "Ações simultâneas em lugares diferentes.", ex: "Enquanto isso, na escola, Maki treinava." },
        gancho: { nome: "Gancho", def: "Frase que fecha a cena deixando tensão.", ex: "E então a porta se abriu." },
        orientacao: { nome: "Orientação", def: "Abre a cena situando quando, onde, quem.", ex: "Naquela noite, no dormitório, só Nobara estava acordada." },
        moldura: { nome: "Moldura (história dentro da história)", def: "Uma personagem passa a narrar.", ex: "Então o velho começou a contar." },
        repeticao: { nome: "Retorno (frequência repetitiva)", def: "O mesmo fato contado de novo mais adiante, às vezes de outro ponto de vista.", ex: "De novo, o sensei caiu do céu e o café foi ao chão." }
      }
    },
    focalizar: {
      nome: "Focalizar",
      subtipos: {
        percepcao: { nome: "Percepção atribuída", def: "Verbo de ver, ouvir, sentir com sujeito: marca quem percebe.", ex: "Megumi viu o sensei cair." },
        cabecalho: { nome: "Cabeçalho de POV", def: "Marca explícita de ponto de vista.", ex: "~ Gojo ~" },
        aparencia: { nome: "Filtro de aparência", def: '"Parecia", "dava a impressão": o mundo filtrado por alguém.', ex: "O homem parecia cansado." },
        limite: { nome: "Limite de saber", def: "O que o focalizador não sabe ou não vê.", ex: "Ele não sabia que estava sendo seguido." },
        explicito: { nome: "Ponto de vista explícito", def: '"Aos olhos de", "para ela": quem julga ou vê.', ex: "Aos olhos de Yuji, aquilo era loucura." }
      }
    },
    avaliar: {
      nome: "Avaliar",
      subtipos: {
        juizo: { nome: "Juízo de valor", def: "Bom, mau, belo, feio, segundo o narrador.", ex: "Era um plano ridículo." },
        modalizacao: { nome: "Modalização", def: "Grau de certeza: talvez, sem dúvida.", ex: "Provavelmente era tarde demais." },
        ironia: { nome: "Ironia", def: "Diz o contrário ou com distância.", ex: "Como sempre, chegou na hora errada." },
        gnomico: { nome: "Comentário geral", def: "Verdade geral, máxima, provérbio.", ex: "Todo herói paga um preço." },
        intensificacao: { nome: "Intensificação", def: "Ênfase que aumenta o peso do fato.", ex: "Nunca, em mil anos, alguém fora tão rápido." },
        comparacao: { nome: "Comparação de valor", def: "Mede contra outros: mais, menos, o pior.", ex: "Era o mais forte de todos." },
        moral: { nome: "Julgamento moral", def: "Dever, culpa, mérito.", ex: "Ele não devia ter mentido." }
      }
    }
  };
  var BIBLIOTECA = {
    "representar.acao": {
      v: `abrir fechar pegar agarrar segurar soltar largar puxar empurrar jogar lançar arremessar atirar bater socar chutar golpear
      cortar rasgar quebrar partir esmagar apertar torcer erguer levantar baixar abaixar carregar arrastar derrubar tombar
      saltar pular rolar escorregar tropeçar desviar esquivar bloquear defender atacar investir disparar
      correr acelerar parar frear girar virar agachar ajoelhar deitar sentar levantar-se erguer-se debruçar inclinar
      lavar secar cozinhar servir beber comer mastigar engolir morder lamber cuspir vestir despir calçar amarrar desamarrar
      escrever desenhar ler digitar apagar acender ligar desligar tocar bater-se lutar duelar treinar golpear perfurar
      invocar conjurar lançar-se materializar teleportar explodir incendiar congelar curar sangrar cair tossir espirrar
      abraçar beijar empurrar-se segurar-se agarrar-se estender esticar recolher guardar sacar empunhar brandir apontar
      mirar acertar errar esquivar-se retirar arrancar enfiar cravar enterrar cavar subir descer escalar nadar mergulhar`,
      l: [
        "{dar} um soco",
        "{dar} um chute",
        "{dar} um tapa",
        "{partir} para cima",
        "{pôr} a mão",
        "{pôr} as mãos",
        "{abrir} fogo",
        "{tomar} impulso",
        "{pegar} impulso",
        "{ficar} de pé",
        "{pôr-se} de pé",
        "{cair} de joelhos",
        "{cair} no chão",
        "{perder} o equilíbrio"
      ],
      peso: 0.7
    },
    "representar.movimento": {
      v: `ir vir chegar partir sair entrar voltar retornar regressar atravessar cruzar caminhar andar marchar seguir passar
      aproximar afastar avançar recuar subir descer fugir escapar perseguir acompanhar alcançar contornar rodear vagar
      percorrer adentrar invadir deixar abandonar embarcar desembarcar mudar mover deslocar transportar teleportar aterrissar
      decolar pousar rumar dirigir pilotar cavalgar galopar voar flutuar despencar desabar`,
      l: [
        "{ir} embora",
        "{dar} meia-volta",
        "{dar} a volta",
        "{pôr} os pés",
        "{tomar} o rumo",
        "{pegar} o caminho",
        "{seguir} em frente",
        "{abrir} caminho",
        "{dar} um passo",
        "{dar} passos",
        "de volta a|ao|à",
        "em direção a|ao|à",
        "rumo a|ao|à"
      ],
      peso: 0.7
    },
    "representar.gesto": {
      v: `sorrir rir gargalhar franzir piscar corar enrubescer suspirar bufar fungar engolir estremecer tremer arrepiar
      encolher acenar assentir negar balançar inclinar cruzar morder lamber estalar tamborilar coçar esfregar apertar
      cerrar crispar relaxar fechar arregalar estreitar desviar encarar fitar baixar erguer mexer contorcer retorcer
      soluçar chorar lacrimejar gemer grunhir resmungar pigarrear`,
      p: "sorriso sorrisinho careta carranca suspiro olhar sobrancelha sobrancelhas lábio lábios punho punhos ombros testa queixo",
      l: [
        "{dar} de ombros",
        "{encolher} os ombros",
        "{revirar} os olhos",
        "{arquear} a|uma sobrancelha",
        "{erguer} a|uma sobrancelha",
        "{franzir} a testa",
        "{franzir} o cenho",
        "{cerrar} os|as punhos|mãos|dentes",
        "{morder} o lábio",
        "{prender} a respiração",
        "{soltar} o ar",
        "{soltar} um suspiro",
        "{baixar} os olhos",
        "{baixar} a cabeça",
        "{desviar} o olhar",
        "{cruzar} os braços",
        "{balançar} a cabeça",
        "{assentir} com a cabeça",
        "{engolir} em seco",
        "{estalar} a língua",
        "{estalar} os dedos",
        "{passar} a mão pelo|pelos cabelo|cabelos",
        "{coçar} a nuca",
        "{fechar} os olhos",
        "{apertar} os olhos",
        "{arregalar} os olhos",
        "{esboçar} um sorriso",
        "{abrir} um sorriso",
        "{torcer} o nariz",
        "{ranger} os dentes",
        "{pôr} as mãos nos bolsos",
        "{ficar} vermelho|vermelha",
        "{ficar} pálido|pálida",
        "com os olhos marejados",
        "de cabeça baixa",
        "de braços cruzados"
      ],
      peso: 1
    },
    "representar.fala_direta": {
      v: `dizer falar responder perguntar gritar berrar sussurrar murmurar resmungar exclamar retrucar rebater replicar
      completar continuar insistir explicar admitir confessar provocar zombar chamar ordenar pedir implorar comentar
      acrescentar interromper protestar reclamar anunciar declarar avisar alertar cochichar balbuciar gaguejar rosnar
      sibilar vociferar urrar cantarolar debochar ironizar concordar discordar corrigir emendar arriscar tentar`,
      peso: 0.6
    },
    "representar.fala_relatada": {
      l: [
        "{dizer} que",
        "{falar} que",
        "{contar} que",
        "{explicar} que",
        "{avisar} que",
        "{garantir} que",
        "{prometer} que",
        "{jurar} que",
        "{responder} que",
        "{perguntar} se",
        "{pedir} que",
        "{mandar} que",
        "{ordenar} que",
        "{insistir} que",
        "{afirmar} que",
        "{declarar} que",
        "{anunciar} que",
        "{admitir} que",
        "{confessar} que",
        "{comentar} que",
        "{alegar} que",
        "{sugerir} que",
        "{lembrar} que",
        "{reclamar} que",
        "{queixar-se} de",
        "{falar} sobre",
        "{falar} de",
        "{conversar} sobre",
        "{discutir} sobre",
        "{trocar} algumas palavras",
        "{trocar} palavras",
        "em voz baixa",
        "aos gritos"
      ],
      peso: 1.2
    },
    "representar.sumario": {
      l: [
        "durante semanas|meses|anos|dias|horas",
        "por semanas|meses|anos|dias|horas",
        "ao longo de|dos|das",
        "nos dias|meses|anos seguintes",
        "pelas semanas|horas seguintes",
        "aos poucos",
        "pouco a pouco",
        "com o tempo",
        "com o passar do|dos tempo|anos|dias",
        "semanas se passaram",
        "dias se passaram",
        "meses se passaram",
        "anos se passaram",
        "o resto do|da dia|tarde|noite"
      ],
      peso: 1.3
    },
    "representar.habito": {
      p: "costumava costumavam costumeiramente habitualmente",
      l: [
        "todas as manhãs|tardes|noites|vezes|semanas",
        "todos os dias|anos|domingos|sábados",
        "toda manhã|tarde|noite|vez|semana",
        "todo dia|ano|mês|fim",
        "sempre que",
        "cada vez que",
        "de vez em quando",
        "às vezes",
        "volta e meia",
        "como de costume",
        "como sempre fazia",
        "uma vez por",
        "por hábito",
        "de manhã cedo"
      ],
      peso: 1.2
    },
    "expor.antecedente": {
      p: "outrora antigamente",
      l: [
        "desde que",
        "desde a|o",
        "anos atrás",
        "há anos",
        "há muito tempo",
        "muito tempo atrás",
        "naquela época",
        "na época",
        "tempos atrás",
        "antes de tudo",
        "no passado",
        "quando era criança",
        "quando ainda era",
        "desde pequeno|pequena|criança",
        "nunca mais",
        "já tinha|havia",
        "tinha sido",
        "havia sido",
        "tinha acontecido",
        "havia acontecido"
      ],
      peso: 1.1
    },
    "expor.regra_mundo": {
      v: "funcionar permitir proibir impedir consistir significar exigir depender garantir regular governar controlar",
      p: `técnica técnicas energia magia feitiço feitiços maldição maldições ritual rituais clã clãs lei leis regra regras
      sistema reino império academia escola guilda ordem conselho domínio expansão habilidade habilidades poder poderes
      chakra mana quirk aura selo selos contrato contratos tecnologia nível níveis rank classe`,
      l: [
        "era capaz de",
        "eram capazes de",
        "só podia|podiam",
        "não podia|podiam",
        "era proibido",
        "era permitido",
        "chamava-se",
        "chamado de",
        "chamada de",
        "conhecido como",
        "conhecida como",
        "segundo a lei|regra|tradição",
        "de acordo com a lei|regra|tradição",
        "servia para",
        "tinha o poder de",
        "o preço de",
        "em troca de"
      ],
      peso: 0.8
    },
    "expor.causa": {
      p: "porque pois portanto logo consequentemente assim",
      l: [
        "já que",
        "uma vez que",
        "visto que",
        "por isso",
        "por causa de|do|da|dos|das",
        "graças a|ao|à",
        "devido a|ao|à",
        "por conta de|do|da",
        "de modo que",
        "de forma que",
        "foi por isso que",
        "era por isso que",
        "o motivo era",
        "a razão era",
        "o que explicava",
        "o que significava",
        "como resultado"
      ],
      peso: 0.7
    },
    "expor.apresentacao": {
      p: `filho filha irmão irmã pai mãe avô avó tio tia primo prima neto neta herdeiro herdeira líder chefe capitão capitã
      professor professora sensei aluno aluna estudante mestre mestra discípulo rei rainha príncipe princesa feiticeiro
      feiticeira guerreiro guerreira soldado ninja samurai caçador caçadora anos`,
      l: [
        "era o|a mais velho|velha|novo|nova",
        "era o|a único|única",
        "tinha * anos",
        "de * anos",
        "nascido em",
        "nascida em",
        "vindo de",
        "vinda de",
        "era conhecido|conhecida",
        "era um|uma dos|das"
      ],
      peso: 0.6
    },
    "expor.relacao": {
      p: "amigo amiga amigos rival rivais inimigo inimiga aliado aliada parceiro parceira namorado namorada noivo noiva marido esposa",
      l: [
        "não se falavam",
        "mal se falavam",
        "mal conversavam",
        "não conversavam",
        "mal se olhavam",
        "se conheciam",
        "eram amigos|amigas|rivais|irmãos",
        "desde a infância",
        "a relação entre",
        "entre os dois",
        "entre as duas",
        "devia a|ao",
        "estava em dívida",
        "confiava em",
        "não confiava em"
      ],
      peso: 0.7
    },
    "expor.rumor": {
      peso: 1.3,
      l: [
        "diziam que",
        "dizia-se que",
        "contavam que",
        "falava-se que",
        "segundo a|o|os|as",
        "de acordo com",
        "conforme",
        "segundo dizem",
        "reza a lenda",
        "conta a lenda",
        "pelo que se sabia",
        "ao que parecia",
        "os boatos",
        "o boato",
        "a lenda dizia",
        "era voz corrente"
      ]
    },
    "enunciar.intrusao": {
      l: [
        "confesso que",
        "admito que",
        "devo dizer",
        "preciso dizer",
        "eu acho que",
        "para mim",
        "na minha opinião",
        "eu diria",
        "cá entre nós",
        "sinceramente",
        "francamente",
        "não vou mentir"
      ],
      peso: 1.4
    },
    "enunciar.apelo_leitor": {
      l: [
        "caro leitor",
        "cara leitora",
        "querido leitor",
        "querida leitora",
        "você deve",
        "você pode",
        "você já",
        "você vai",
        "vocês devem",
        "imagine",
        "imaginem",
        "como você",
        "acredite",
        "acreditem",
        "não se preocupe",
        "não se preocupem",
        "se você"
      ],
      peso: 1.4
    },
    "enunciar.metanarrativa": {
      l: [
        "esta história",
        "essa história",
        "vou contar",
        "conto isso",
        "como eu disse",
        "como já disse",
        "como contei",
        "voltemos a|ao",
        "mas isso é outra história",
        "mas isso fica para",
        "neste capítulo",
        "no próximo capítulo",
        "no capítulo anterior",
        "antes que eu me esqueça",
        "deixe-me",
        "deixa eu",
        "mas estou me adiantando",
        "mas não vamos",
        "onde eu estava"
      ],
      peso: 1.4
    },
    "enunciar.testemunho": {
      l: ["eu estava lá", "me contaram", "me disseram", "ouvi dizer", "vi com meus próprios olhos", "testemunhei"],
      peso: 1.3
    },
    "enunciar.incerteza": {
      l: [
        "não sei ao certo",
        "não me lembro",
        "não lembro bem",
        "se não me engano",
        "se bem me lembro",
        "talvez eu esteja",
        "pode ser que eu",
        "não tenho certeza",
        "minha memória",
        "não sei dizer"
      ],
      peso: 1.3
    },
    "enunciar.agora_narrador": {
      l: ["até hoje", "ainda hoje", "hoje sei", "hoje entendo", "anos depois, eu", "agora que penso", "olhando para trás", "naquele tempo eu"],
      peso: 1.2
    },
    "descrever.topografia": {
      p: `rua ruas avenida beco praça cidade vila aldeia vilarejo bairro prédio prédios casa casas mansão castelo torre torres
      ponte rio lago mar oceano praia floresta bosque mata montanha montanhas colina vale campo planície deserto caverna
      gruta templo santuário igreja escola sala salas quarto corredor corredores escada escadas porão sótão telhado teto
      parede paredes janela janelas porta portas portão chão piso muro muros jardim pátio telhados estrada trilha caminho
      horizonte céu nuvens penhasco abismo ruínas escombros cais porto estação plataforma trilhos dormitório refeitório
      biblioteca arena campo-de-treino palácio salão masmorra`,
      l: [
        "ao longe",
        "ao fundo",
        "no alto",
        "lá embaixo",
        "à esquerda",
        "à direita",
        "ao redor",
        "em volta",
        "por toda parte",
        "se estendia|estendiam",
        "se erguia|erguiam",
        "dava para",
        "de frente para",
        "cercado de|por",
        "cercada de|por"
      ],
      peso: 0.6
    },
    "descrever.prosopografia": {
      p: `cabelo cabelos fios mechas franja olhos olho íris pupilas rosto face bochechas nariz boca lábios dentes queixo
      pescoço ombros braços mãos dedos unhas pele cicatriz cicatrizes tatuagem sardas barba bigode altura corpo cintura
      pernas pés uniforme roupa roupas casaco capa vestido camisa calça botas óculos venda máscara loiro loira ruivo ruiva
      moreno morena grisalho grisalha careca alto alta baixo baixa magro magra robusto robusta esguio esguia musculoso
      musculosa pálido pálida bronzeado desgrenhado desgrenhada liso lisa cacheado cacheada ondulado curto curta comprido`,
      peso: 0.6
    },
    "descrever.etopeia": {
      p: `teimoso teimosa orgulhoso orgulhosa gentil generoso generosa calado calada tímido tímida arrogante humilde
      paciente impaciente leal desleal astuto astuta ingênuo ingênua frio fria caloroso calorosa sério séria brincalhão
      brincalhona preguiçoso preguiçosa esforçado esforçada ambicioso ambiciosa vaidoso vaidosa corajoso corajosa medroso
      medrosa cruel bondoso bondosa ranzinza reservado reservada explosivo explosiva temperamento caráter
      personalidade jeito natureza`,
      l: ["era do tipo que", "era o tipo de", "tinha o hábito de", "nunca foi de", "não era de", "por natureza", "no fundo, era"],
      peso: 0.7
    },
    "descrever.cronografia": {
      p: `manhã tarde noite madrugada amanhecer anoitecer entardecer crepúsculo aurora alvorada meio-dia meia-noite
      primavera verão outono inverno chuva chuvisco garoa tempestade trovão trovões relâmpago neve nevasca geada neblina
      névoa nevoeiro vento brisa sol lua estrelas luar calor frio umidade`,
      l: [
        "o sol nascia|se punha|brilhava",
        "a lua brilhava",
        "era fim de",
        "era começo de",
        "no fim da tarde",
        "no meio da noite",
        "caía a noite",
        "a noite caía",
        "chovia",
        "nevava",
        "ventava",
        "fazia frio|calor"
      ],
      peso: 0.7
    },
    "descrever.objeto": {
      p: `espada espadas lâmina lâminas cabo bainha arma armas arco flecha flechas lança escudo armadura adaga faca revólver
      pistola livro livros carta cartas mapa diário caixa baú chave chaves anel colar medalhão relógio celular telefone
      copo xícara garrafa mesa cadeira cama sofá estante armário espelho quadro vela lampião lanterna cajado varinha
      pergaminho frasco poção cristal joia moeda moedas mochila bolsa`,
      peso: 0.5
    },
    "descrever.sensorial": {
      p: `cheiro cheiros aroma odor perfume fedor fragrância som sons ruído ruídos barulho estrondo zumbido chiado eco
      sussurro silêncio gosto sabor amargo doce salgado azedo textura áspero áspera macio macia liso rugoso gelado gelada
      quente morno morna úmido úmida seco seca pegajoso pegajosa viscoso frio fria calor brilho reflexo sombra sombras
      penumbra claridade escuridão luz luzes cor cores vermelho vermelha azul verde amarelo amarela roxo roxa preto preta
      branco branca cinza cinzento cinzenta dourado dourada prateado prateada carmesim escarlate`,
      v: "cheirar feder perfumar ecoar zumbir chiar estalar crepitar ranger ressoar retumbar reluzir cintilar brilhar faiscar arder",
      l: ["cheirava a", "tinha gosto de", "tinha cheiro de", "o som de", "o cheiro de", "o gosto de"],
      peso: 0.6
    },
    "descrever.atmosfera": {
      p: "opressivo opressiva sombrio sombria lúgubre melancólico melancólica sinistro sinistra acolhedor acolhedora tenso tensa sereno serena pesado pesada abafado abafada",
      l: ["um silêncio pesado", "um silêncio constrangedor", "o ar estava", "pairava no ar", "havia algo de", "tudo parecia"],
      peso: 0.8
    },
    "descrever.dinamica": {
      l: [
        "à medida que",
        "conforme avançava|subia|descia|entrava",
        "quanto mais",
        "a cada passo",
        "aos poucos surgia|surgiam",
        "foi revelando",
        "se revelava",
        "surgia diante",
        "surgiu diante"
      ],
      peso: 1.2
    },
    "interiorizar.pensamento": {
      v: "pensar refletir ponderar concluir deduzir calcular raciocinar perceber entender compreender considerar imaginar supor perguntar-se indagar-se questionar-se",
      l: ["{dar-se} conta", "{cair} a ficha", "{passar} pela cabeça", "{vir} à mente", "{ocorrer}-lhe", "na cabeça dele|dela", "em sua mente", "para si mesmo|mesma"],
      peso: 0.9
    },
    "interiorizar.memoria": {
      v: "lembrar lembrar-se recordar recordar-se rememorar esquecer reviver",
      p: "lembrança lembranças memória memórias recordação recordações",
      l: ["{vir} à memória", "{voltar} à memória", "a imagem de", "como se fosse ontem", "da primeira vez", "da última vez"],
      peso: 1
    },
    "interiorizar.emocao": {
      p: `raiva medo saudade culpa vergonha alívio angústia tristeza alegria ódio amor inveja ciúme ciúmes ansiedade pânico
      pavor ternura frustração orgulho solidão nostalgia dor esperança desespero remorso tédio irritação euforia mágoa
      rancor ressentimento carinho afeto pena compaixão nojo repulsa fúria ira desprezo arrependimento felicidade êxtase`,
      v: "sentir amar odiar temer invejar detestar adorar lamentar sofrer emocionar irritar enfurecer envergonhar arrepender",
      l: [
        "{ficar} com raiva|medo|vergonha|ciúmes",
        "{sentir} falta",
        "de coração partido",
        "com o coração apertado",
        "morto de medo|vergonha",
        "morta de medo|vergonha",
        "um nó na garganta"
      ],
      peso: 0.9
    },
    "interiorizar.corpo": {
      l: [
        "o coração disparou",
        "o coração acelerou",
        "o coração batia",
        "o coração apertou",
        "o estômago revirou",
        "um frio na barriga",
        "frio na espinha",
        "arrepio na espinha",
        "as mãos suavam",
        "a respiração falhou",
        "a garganta secou",
        "o peito apertou",
        "as pernas tremiam",
        "o sangue gelou",
        "o rosto queimava",
        "o rosto esquentou",
        "a cabeça latejava",
        "a vista escureceu",
        "sentiu o rosto",
        "sentiu as mãos",
        "sentiu o peito",
        "sentiu o coração"
      ],
      peso: 1.3
    },
    "interiorizar.desejo": {
      v: "querer desejar ansiar esperar torcer temer recear sonhar almejar",
      l: ["mais que tudo", "mais do que tudo", "se ao menos", "quem dera", "tomara que", "tinha medo de", "morria de vontade", "precisava de"],
      peso: 0.9
    },
    "interiorizar.decisao": {
      v: "decidir resolver escolher planejar prometer jurar determinar",
      l: ["{tomar} uma decisão", "{pôr} na cabeça", "de uma vez por todas", "não ia desistir", "estava decidido|decidida", "nem que fosse"],
      peso: 1
    },
    "interiorizar.imaginacao": {
      v: "imaginar sonhar devanear fantasiar idealizar visualizar delirar",
      p: "sonho devaneio fantasia imaginação delírio pesadelo visão miragem quimera",
      l: ["em sonho", "no sonho", "na imaginação", "{imaginar} que", "sonhou com", "via na mente", "como se pudesse ver"],
      peso: 1
    },
    "interiorizar.intuicao": {
      v: "pressentir intuir adivinhar farejar",
      p: "pressentimento intuição palpite instinto presságio",
      l: ["mau pressentimento", "algo lhe dizia", "algo dizia que", "por instinto", "sem saber por quê", "sentia que algo", "tinha a impressão de", "o instinto dizia"],
      peso: 1.1
    },
    "interiorizar.duvida": {
      v: "duvidar hesitar vacilar",
      p: "será talvez",
      l: ["e se", "será que", "por que ele|ela", "por que não", "o que ele|ela faria", "como ele|ela poderia", "não sabia se", "não sabia o que"],
      peso: 1
    },
    "estruturar.elipse": {
      l: [
        "* dias|semanas|meses|anos|horas|minutos depois",
        "dias depois",
        "horas depois",
        "semanas depois",
        "meses depois",
        "anos depois",
        "no dia seguinte",
        "na manhã seguinte",
        "na noite seguinte",
        "na semana seguinte",
        "mais tarde",
        "tempos depois",
        "logo depois",
        "pouco depois",
        "algum tempo depois",
        "depois disso",
        "quando acordou",
        "ao amanhecer"
      ],
      peso: 1.3
    },
    "estruturar.transicao_espaco": {
      l: ["do outro lado de|do|da", "em outro lugar", "longe dali", "não muito longe", "de volta a|ao|à", "na outra ponta", "no mesmo lugar"],
      peso: 1.1
    },
    "estruturar.analepse": {
      l: [
        "anos antes",
        "dias antes",
        "meses antes",
        "semanas antes",
        "tempos atrás",
        "anos atrás",
        "naquele tempo",
        "lembrou-se de quando",
        "tudo começou",
        "foi assim que",
        "muito antes"
      ],
      peso: 1.2
    },
    "estruturar.prolepse": {
      l: [
        "mal sabia ele|ela|eles",
        "ainda não sabia",
        "ele ainda não sabia",
        "ela ainda não sabia",
        "só descobriria",
        "só saberia",
        "só entenderia",
        "anos depois, ele|ela",
        "seria a última vez",
        "aquela seria",
        "nunca mais o|a veria",
        "mais tarde, ele|ela entenderia"
      ],
      peso: 1.4
    },
    "estruturar.paralela": {
      l: ["enquanto isso", "ao mesmo tempo", "nesse mesmo instante", "naquele mesmo momento", "no mesmo instante", "enquanto * acontecia"],
      peso: 1.4
    },
    "estruturar.orientacao": {
      l: ["naquela noite|manhã|tarde", "naquele dia", "naquele momento", "era uma vez", "certa vez", "certo dia", "numa manhã|tarde|noite"],
      peso: 1
    },
    "estruturar.moldura": {
      l: ["{começar} a contar", "{contar} a história", "era uma vez", "a história que", "foi assim que tudo"],
      peso: 1.2
    },
    "focalizar.percepcao": {
      v: `ver olhar observar notar reparar encarar avistar ouvir escutar cheirar sentir perceber vislumbrar fitar mirar espiar
      assistir contemplar enxergar distinguir flagrar testemunhar acompanhar examinar analisar inspecionar estudar`,
      l: ["{pôr} os olhos", "{correr} os olhos", "{seguir} com os olhos", "{prestar} atenção", "pelo canto do olho", "diante dos seus olhos"],
      peso: 0.8
    },
    "focalizar.aparencia": {
      v: "parecer aparentar",
      l: ["dava a impressão", "tinha a impressão", "como se", "tinha cara de", "tinha jeito de", "tinha ar de"],
      peso: 0.9
    },
    "focalizar.limite": {
      l: [
        "não sabia que",
        "não via que",
        "não percebeu que",
        "não notou que",
        "sem saber que",
        "sem perceber que",
        "sem notar",
        "não fazia ideia",
        "não tinha ideia",
        "nem imaginava"
      ],
      peso: 1.2
    },
    "focalizar.explicito": {
      l: ["aos olhos de", "aos seus olhos", "pelos olhos de", "do ponto de vista de", "para ele", "para ela", "na visão de", "na opinião de"],
      peso: 1.2
    },
    "avaliar.juizo": {
      p: `ridículo ridícula absurdo absurda terrível terríveis horrível horríveis maravilhoso maravilhosa cruel cruéis idiota
      idiotas patético patética lindo linda belo bela feio feia perfeito perfeita estúpido estúpida injusto injusta justo
      justa trágico trágica ingênuo ingênua tolo tola inútil genial brilhante medíocre mesquinho mesquinha nobre covarde
      inacreditável lamentável vergonhoso vergonhosa digno digna pobre coitado coitada infeliz miserável sublime grotesco
      grotesca admirável deplorável esplêndido magnífico magnífica desastroso desastrosa péssimo péssima ótimo ótima`,
      peso: 0.8
    },
    "avaliar.modalizacao": {
      p: "talvez provavelmente possivelmente certamente decerto evidentemente obviamente aparentemente supostamente claramente",
      l: ["sem dúvida", "com certeza", "de fato", "na verdade", "pelo visto", "ao que tudo indica", "quem sabe", "é possível que", "é provável que"],
      peso: 0.9
    },
    "avaliar.ironia": {
      l: [
        "como sempre",
        "é claro",
        "claro que",
        "naturalmente",
        "que surpresa",
        "para variar",
        "como era de se esperar",
        "quem diria",
        "que ótimo",
        "muito bem",
        "brilhante ideia",
        "grande ideia"
      ],
      peso: 1
    },
    "avaliar.gnomico": {
      l: [
        "todo homem|herói|mundo|guerreiro",
        "toda mulher|pessoa|guerra",
        "ninguém escapa",
        "a vida é",
        "o amor é",
        "o tempo cura",
        "como diz o ditado",
        "como dizem",
        "é sempre assim",
        "nunca é fácil",
        "há coisas que",
        "há quem",
        "quem tem",
        "quem nunca"
      ],
      peso: 1.2
    },
    "avaliar.intensificacao": {
      p: "absurdamente terrivelmente incrivelmente extremamente totalmente completamente absolutamente profundamente demais tão tanto",
      l: ["nunca na vida", "nunca, em", "em mil anos", "mais do que nunca", "de longe", "de jeito nenhum", "nem um pouco", "por completo"],
      peso: 0.7
    },
    "avaliar.comparacao": {
      l: [
        "o mais * de todos|todas",
        "a mais * de todos|todas",
        "o pior",
        "a pior",
        "o melhor",
        "a melhor",
        "mais * do que",
        "menos * do que",
        "nada comparado",
        "sem igual",
        "como nenhum outro|outra"
      ],
      peso: 1
    },
    "avaliar.moral": {
      l: ["não devia", "não deveria", "devia ter", "deveria ter", "não tinha o direito", "era errado", "era certo", "merecia", "não merecia", "a culpa era"],
      peso: 1.2
    }
  };

  // engine/src/casar.js
  var indice = null;
  var lista = (s) => (s || "").trim().split(/\s+/).filter(Boolean);
  function especificar(tok) {
    if (tok === "*") return { qualquer: true };
    const m = tok.match(/^\{([^}]+)\}(?:-\w+)?$/);
    if (m) return { set: formas(m[1]) };
    return { set: new Set(tok.split("|").map((x) => x.toLowerCase())) };
  }
  function compilar() {
    const palavras3 = /* @__PURE__ */ new Map();
    const locucoes = /* @__PURE__ */ new Map();
    const locucoesAbertas = [];
    const add2 = (mapa, k, v) => {
      if (!mapa.has(k)) mapa.set(k, []);
      mapa.get(k).push(v);
    };
    let nTermos = 0;
    for (const [chave2, e] of Object.entries(BIBLIOTECA)) {
      const peso = e.peso ?? 1;
      for (const v of lista(e.v)) {
        nTermos++;
        for (const f of formas(v)) add2(palavras3, f, { chave: chave2, peso, termo: v, verbo: true });
      }
      for (const p of lista(e.p)) {
        nTermos++;
        add2(palavras3, p.toLowerCase(), { chave: chave2, peso: peso * 0.8, termo: p });
      }
      for (const l of e.l || []) {
        nTermos++;
        const specs = l.trim().split(/\s+/).map(especificar);
        const item = { chave: chave2, peso: Math.max(1, peso) * 1.2, specs, termo: l };
        if (specs[0].qualquer) locucoesAbertas.push(item);
        else for (const f of specs[0].set) add2(locucoes, f, item);
      }
    }
    indice = { palavras: palavras3, locucoes, locucoesAbertas, nTermos, nFormas: palavras3.size };
    return indice;
  }
  function tamanhoDaBiblioteca() {
    const i = indice || compilar();
    let nLoc = 0;
    for (const e of Object.values(BIBLIOTECA)) nLoc += (e.l || []).length;
    return { termos: i.nTermos, formasReconhecidas: i.nFormas, locucoes: nLoc, subtipos: Object.keys(BIBLIOTECA).length };
  }
  function tokens(texto) {
    const ws = texto.toLowerCase().match(/[a-zà-ÿ0-9]+(?:-[a-zà-ÿ]+)*/g) || [];
    return ws.map((w) => ({ w, b: semCliticos(w) }));
  }
  var bate = (spec, t) => spec.qualquer || spec.set.has(t.w) || spec.set.has(t.b);
  function tentar(item, toks, i) {
    let k = i;
    for (let s = 0; s < item.specs.length; s++) {
      if (k >= toks.length || !bate(item.specs[s], toks[k])) return 0;
      k++;
    }
    return k - i;
  }
  function casar(texto, extras = []) {
    const idx = indice || compilar();
    const toks = tokens(texto);
    const porSub = {};
    const achados = [];
    const coberto = /* @__PURE__ */ new Set();
    const somar = (chave2, peso, termo, tipo, pos) => {
      porSub[chave2] = (porSub[chave2] || 0) + peso;
      achados.push({ chave: chave2, termo, peso, tipo, pos });
    };
    for (let i = 0; i < toks.length; i++) {
      const cands = [...idx.locucoes.get(toks[i].w) || [], ...toks[i].b !== toks[i].w ? idx.locucoes.get(toks[i].b) || [] : [], ...idx.locucoesAbertas];
      let tam = 0;
      let melhores = [];
      for (const c of cands) {
        const n = tentar(c, toks, i);
        if (n > tam) {
          tam = n;
          melhores = [c];
        } else if (n === tam && n) melhores.push(c);
      }
      if (tam >= 2) {
        const vistos = /* @__PURE__ */ new Set();
        for (const c of melhores) {
          if (vistos.has(c.chave)) continue;
          vistos.add(c.chave);
          somar(c.chave, c.peso, c.termo, "l", i);
        }
        for (let k = i; k < i + tam; k++) coberto.add(k);
      }
    }
    toks.forEach((t, i) => {
      if (coberto.has(i)) return;
      const hs = idx.palavras.get(t.w) || (t.b !== t.w ? idx.palavras.get(t.b) : null);
      if (!hs) return;
      const vistos = /* @__PURE__ */ new Set();
      for (const h of hs) {
        if (vistos.has(h.chave)) continue;
        vistos.add(h.chave);
        somar(h.chave, h.peso, t.w, h.verbo ? "v" : "p", i);
      }
    });
    const n3 = [];
    if (lexicoCarregado()) {
      toks.forEach((t, i) => {
        if (t.w.length < 3) return;
        const a = analisarPalavra(t.w);
        if (!a) return;
        if (a.narrativa) n3.push({ chave3: a.narrativa, termo: t.w, pos: i, classe: a.classe, forte: !!a.narrativaForte, participio: !!(a.traços && a.traços.tempo === "particípio") });
        if (coberto.has(i) || idx.palavras.has(t.w) || idx.palavras.has(t.b) || t.w.length < 4) return;
        if (a.narrativa) {
          somar(a.narrativa.split(".").slice(0, 2).join("."), 0.5, t.w, "x", i);
          return;
        }
        if (!a.sentido || a.inferido) return;
        const chave2 = SENTIDO_PARA_FUNCAO[a.sentido];
        if (chave2 && (a.codigo === "V" || a.sentido === "noun.feeling")) somar(chave2, 0.5, t.w, "x", i);
      });
    }
    for (const ex of extras) {
      const tk = ex.termo.toLowerCase().split(/\s+/);
      for (let i = 0; i + tk.length <= toks.length; i++) {
        if (tk.every((x, j) => toks[i + j].w === x || toks[i + j].b === x)) {
          somar(ex.chave, 1.2, ex.termo, tk.length > 1 ? "l" : "p", i);
          break;
        }
      }
    }
    return { porSub, achados, n3 };
  }
  function alternativas(chave2, termo, n = 6) {
    const e = BIBLIOTECA[chave2];
    if (!e) return [];
    const t = String(termo).toLowerCase();
    const pool = [
      ...(e.l || []).filter((l) => !l.includes("*")).map((l) => l.replace(/\{([^}]+)\}/g, "$1").split(" ").map((x) => x.split("|")[0]).join(" ")),
      ...lista(e.v),
      ...lista(e.p)
    ].filter((x) => x.toLowerCase() !== t && !formas(x).has(t));
    let s = [...t].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 2147483647, 7);
    const out = [];
    const usados = /* @__PURE__ */ new Set();
    while (out.length < Math.min(n, pool.length)) {
      s = s * 16807 % 2147483647;
      const k = s % pool.length;
      if (!usados.has(k)) {
        usados.add(k);
        out.push(pool[k]);
      }
    }
    return out;
  }

  // engine/src/classes.js
  var lista2 = (s) => (s || "").trim().split(/\s+/).filter(Boolean);
  var FECHADAS = {
    artigo: "o a os as um uma uns umas",
    preposicao: "de em por para pra com sem sob sobre entre até desde após ante contra perante trás do da dos das no na nos nas pelo pela pelos pelas ao à aos às num numa dum duma neste nesta nisto naquele naquela naquilo deste desta disto daquele daquela daquilo dele dela deles delas",
    pronome: "eu tu ele ela nós vós eles elas me te se nos vos lhe lhes mim ti si comigo contigo consigo conosco meu minha meus minhas teu tua teus tuas seu sua seus suas nosso nossa nossos nossas este esta estes estas esse essa esses essas isso isto aquilo aquele aquela aqueles aquelas quem qual quais cujo cuja onde alguém ninguém algo nada tudo todos todas cada outro outra outros outras algum alguma alguns algumas nenhum nenhuma você vocês mesmo mesma próprio própria",
    conjuncao: "e mas porém contudo todavia entretanto ou nem que porque pois se embora quando enquanto como conforme logo portanto caso senão",
    interjeicao: "ah oh ei ui ai uau nossa caramba droga tch tsc hm hum psiu olá oi ufa opa eita",
    numeral: "dois três quatro cinco seis sete oito nove dez onze doze vinte trinta cem cento mil milhão primeiro primeira segundo segunda terceiro terceira último última metade dobro"
  };
  var ADVERBIOS = {
    negacao: "não nunca jamais nem tampouco",
    afirmacao: "sim certamente realmente decerto",
    tempo: "já ainda agora hoje ontem amanhã sempre depois antes logo cedo tarde então enfim breve outrora finalmente novamente jamais",
    lugar: "aqui ali lá aí cá longe perto dentro fora acima abaixo atrás adiante embaixo detrás",
    intensidade: "muito pouco bastante demais tão tanto quase apenas só mais menos extremamente",
    modo: "bem mal assim depressa devagar juntos sozinho sozinha calmamente",
    duvida: "talvez provavelmente possivelmente acaso porventura"
  };
  var SEM_VERBO = {
    "representar.acao": "ação",
    "representar.movimento": "movimento",
    "representar.gesto": "gesto",
    "representar.fala_direta": "fala",
    "focalizar.percepcao": "percepção",
    "focalizar.aparencia": "aparência",
    "interiorizar.pensamento": "cognição",
    "interiorizar.memoria": "memória",
    "interiorizar.emocao": "emoção",
    "interiorizar.desejo": "desejo",
    "interiorizar.decisao": "vontade",
    "interiorizar.duvida": "dúvida",
    "expor.regra_mundo": "regra",
    "descrever.sensorial": "sensação"
  };
  var SEM_VERBO_LEX = { "verb.motion": "movimento", "verb.perception": "percepção", "verb.cognition": "cognição", "verb.emotion": "emoção", "verb.communication": "fala", "verb.change": "mudança", "verb.possession": "posse", "verb.stative": "estado", "verb.contact": "ação", "verb.competition": "ação", "verb.body": "gesto", "verb.social": "ação", "verb.creation": "ação", "verb.consumption": "ação", "verb.weather": "sensação" };
  var LIGACAO = /* @__PURE__ */ new Set([...formas("ser"), ...formas("estar"), ...formas("parecer"), ...formas("permanecer"), ...formas("continuar")]);
  var POSSE = /* @__PURE__ */ new Set([...formas("ter"), ...formas("possuir"), ...formas("haver")]);
  var MUDANCA = /* @__PURE__ */ new Set([...formas("tornar"), ...formas("virar"), ...formas("ficar"), ...formas("transformar")]);
  var COMUNS = ["ir", "vir", "fazer", "dar", "ver", "poder", "querer", "saber", "dizer", "pôr", "deixar", "começar", "acabar", "conseguir", "tentar", "precisar", "chegar", "passar", "levar", "trazer", "encontrar", "achar", "esperar", "voltar", "morrer", "matar", "viver", "nascer", "acontecer"];
  var COR = "vermelho vermelha azul verde amarelo amarela roxo roxa preto preta branco branca cinza cinzento cinzenta dourado dourada prateado prateada rosa laranja marrom violeta carmesim escarlate negro negra alvo alva";
  var EMOCIONAL = "cansado cansada triste feliz alegre nervoso nervosa ansioso ansiosa assustado assustada furioso furiosa irritado irritada calmo calma tranquilo tranquila preocupado preocupada envergonhado envergonhada confuso confusa surpreso surpresa animado animada apavorado apavorada aliviado aliviada magoado magoada sozinho sozinha";
  var IDX = null;
  function indice2() {
    if (IDX) return IDX;
    const fech = /* @__PURE__ */ new Map();
    for (const [cl, s] of Object.entries(FECHADAS)) for (const w of lista2(s)) if (!fech.has(w)) fech.set(w, cl);
    const adv = /* @__PURE__ */ new Map();
    for (const [sem, s] of Object.entries(ADVERBIOS)) for (const w of lista2(s)) if (!adv.has(w)) adv.set(w, sem);
    const verbo = /* @__PURE__ */ new Map();
    for (const [ch, e] of Object.entries(BIBLIOTECA)) {
      for (const v of lista2(e.v)) for (const f of formas(v)) if (!verbo.has(f)) verbo.set(f, SEM_VERBO[ch] || ch.split(".")[1]);
    }
    for (const v of COMUNS) for (const f of formas(v)) if (!verbo.has(f)) verbo.set(f, "ação");
    const adj = /* @__PURE__ */ new Map();
    const addAdj = (s, sem) => {
      for (const w of lista2(s)) if (!adj.has(w)) adj.set(w, sem);
    };
    addAdj(COR, "cor");
    addAdj(EMOCIONAL, "estado emocional");
    addAdj(BIBLIOTECA["avaliar.juizo"].p, "juízo");
    addAdj(BIBLIOTECA["descrever.etopeia"].p, "caráter");
    addAdj(BIBLIOTECA["descrever.atmosfera"].p, "atmosfera");
    addAdj(lista2(BIBLIOTECA["descrever.prosopografia"].p).filter((w) => /[oa]$/.test(w) && !/^(cabelo|olho|rosto|braço|pescoço|corpo|queixo)/.test(w)).join(" "), "aparência");
    addAdj(lista2(BIBLIOTECA["descrever.sensorial"].p).filter((w) => /(o|a|e|l)$/.test(w) && !/^(cheiro|aroma|odor|perfume|fedor|som|ruído|barulho|estrondo|zumbido|chiado|eco|sussurro|silêncio|gosto|sabor|textura|frio|calor|brilho|reflexo|sombra|penumbra|claridade|escuridão|luz|cor|fragrância)$/.test(w)).join(" "), "sensação");
    const subst = /* @__PURE__ */ new Map();
    for (const [cat, c] of Object.entries(CATEGORIAS)) {
      for (const [sub, s] of Object.entries(c.subtipos)) {
        for (const p of lista2(s.p)) {
          if (p.includes("_")) continue;
          for (const f of [p, ...plural(p)]) if (!subst.has(f)) subst.set(f, `${cat}.${sub}`);
        }
      }
    }
    for (const p of lista2(PESSOAS_COMUNS)) for (const f of [p, ...plural(p)]) if (!subst.has(f)) subst.set(f, "personagem.sem_nome");
    for (const p of lista2(COLETIVOS)) if (!subst.has(p)) subst.set(p, "personagem.coletivo");
    IDX = { fech, adv, verbo, adj, subst };
    return IDX;
  }
  var AVALIATIVO_MENTE = /^(felizmente|infelizmente|obviamente|evidentemente|claramente|lamentavelmente|naturalmente|surpreendentemente|estranhamente|curiosamente)$/;
  var INTENSO_MENTE = /^(extremamente|absurdamente|terrivelmente|incrivelmente|totalmente|completamente|absolutamente|profundamente|perfeitamente|levemente|ligeiramente)$/;
  function anatomia(texto, nomes = /* @__PURE__ */ new Map()) {
    const I = indice2();
    const out = [];
    const re = /[A-Za-zÀ-ÿ]+(?:['’-][A-Za-zÀ-ÿ]+)*/g;
    let m;
    let i = 0;
    while (m = re.exec(texto)) {
      const t = m[0];
      const w = t.toLowerCase();
      const b = semCliticos(w);
      const ant = out[out.length - 1];
      let classe = null;
      let sem = null;
      let lema = null;
      let lx = null;
      const inicio = i === 0 || /[.!?—–"“]\s*$/.test(texto.slice(Math.max(0, m.index - 3), m.index));
      if (/^[A-ZÀ-Ý]/.test(t) && (nomes.has(w) || !inicio && !I.fech.has(w))) {
        classe = "nome próprio";
        sem = nomes.has(w) ? "personagem" : "nome";
      } else if (I.fech.has(w) && !(w === "a" && ant && ant.classe === "verbo")) {
        classe = I.fech.get(w);
      } else if (I.adv.has(w)) {
        classe = "advérbio";
        sem = I.adv.get(w);
      } else if (/mente$/.test(w) && w.length > 6) {
        classe = "advérbio";
        sem = AVALIATIVO_MENTE.test(w) ? "juízo" : INTENSO_MENTE.test(w) ? "intensidade" : "modo";
      } else if ((LIGACAO.has(b) || POSSE.has(b)) && !(ant && ant.classe === "artigo")) {
        classe = "verbo";
        sem = LIGACAO.has(b) ? "ligação" : "posse";
      } else if (I.subst.has(w) && !(ant && (ant.classe === "pronome" && /^(se|me|te|lhe|nos)$/.test(ant.t.toLowerCase())))) {
        classe = "substantivo";
        sem = I.subst.get(w);
      } else if (I.verbo.has(w) || I.verbo.has(b) || LIGACAO.has(b) || POSSE.has(b) || MUDANCA.has(b)) {
        classe = "verbo";
        sem = LIGACAO.has(b) ? "ligação" : POSSE.has(b) ? "posse" : MUDANCA.has(b) ? "mudança" : I.verbo.get(w) || I.verbo.get(b) || "ação";
      } else if (!I.adj.has(w) && (lx = lexicoCarregado() ? analisarPalavra(t) : null)) {
        const depoisDeDet = ant && (ant.classe === "artigo" || ant.classe === "preposição" || ant.classe === "pronome" && /^(meu|minha|seu|sua|teu|tua|nosso|nossa|este|esta|esse|essa|aquele|aquela|meus|minhas|seus|suas)$/.test(ant.t.toLowerCase()));
        const sujeitoAntes = ant && /^(eu|ele|ela|nós|eles|elas|você|se|me|te|lhe|nos|não|já|que|quem)$/.test(ant.t.toLowerCase());
        if (lx.tambemVerbo && sujeitoAntes) {
          classe = "verbo";
          lema = lx.tambemVerbo;
          sem = "ação";
        } else {
          lema = lx.lema;
          classe = lx.codigo === "J" ? depoisDeDet ? "substantivo" : ant && ant.classe === "substantivo" ? "adjetivo" : "substantivo" : lx.classe;
          if (classe === "nome próprio") classe = "nome próprio";
          sem = lx.mundo && classe === "substantivo" ? lx.mundo : lx.rotulo || (classe === "verbo" ? "ação" : null);
          if (classe === "verbo" && SEM_VERBO_LEX[lx.sentido]) sem = SEM_VERBO_LEX[lx.sentido];
        }
      } else if (tempoDe(b) && !(ant && ant.classe === "artigo")) {
        classe = "verbo";
        sem = LIGACAO.has(b) ? "ligação" : POSSE.has(b) ? "posse" : MUDANCA.has(b) ? "mudança" : I.verbo.get(w) || I.verbo.get(b) || "ação";
      } else if (I.adj.has(w)) {
        classe = "adjetivo";
        sem = I.adj.get(w);
      } else if (/(ção|ções|dade|dades|mento|mentos|ismo|ura|uras|eza|ezas|agem|agens|ância|ência|ude|or|ores)$/.test(w) && w.length > 4) {
        classe = "substantivo";
        sem = "abstrato";
      } else if (/(oso|osa|osos|osas|ável|ível|áveis|íveis|ivo|iva|ivos|ivas|ente|entes|ante|antes|ado|ada|ido|ida|ico|ica|ento|enta)$/.test(w) && w.length > 4) {
        classe = "adjetivo";
        sem = "qualidade";
      } else if (ant && (ant.classe === "artigo" || ant.classe === "preposicao")) {
        classe = "substantivo";
        sem = "coisa";
      } else {
        classe = "outro";
      }
      let tracos = lx && lx.traços ? lx.traços : null;
      let narr = lx && lx.narrativa ? lx.narrativa : null;
      if (lexicoCarregado() && !lx && ["verbo", "substantivo", "adjetivo"].includes(classe)) {
        const l2 = analisarPalavra(t);
        if (l2 && (l2.classe === classe || l2.classe.includes(classe))) {
          if (!lema) lema = l2.lema;
          tracos = l2.traços || null;
          narr = l2.narrativa || null;
        }
      }
      if (classe === "verbo" && tracos && tracos.tempo === "particípio" && ant && ant.classe === "substantivo") {
        classe = "adjetivo";
        sem = "estado";
      }
      out.push({ t, ...lema && lema !== w ? { lema } : {}, ...tracos ? { tracos } : {}, ...narr ? { narr } : {}, classe: classe === "preposicao" ? "preposição" : classe === "conjuncao" ? "conjunção" : classe === "interjeicao" ? "interjeição" : classe, sem, ini: m.index, fim: m.index + t.length });
      i++;
    }
    return out;
  }
  var MAPA_SEMANTICO = [
    { classe: "Verbo", sem: "ação, movimento, gesto", funcao: "Representar" },
    { classe: "Verbo", sem: "fala", funcao: "Representar (fala)" },
    { classe: "Verbo", sem: "percepção, aparência", funcao: "Focalizar" },
    { classe: "Verbo", sem: "cognição, memória, emoção, desejo, vontade, dúvida", funcao: "Interiorizar" },
    { classe: "Verbo", sem: "estado, ligação (no imperfeito)", funcao: "Descrever" },
    { classe: "Verbo", sem: "mais-que-perfeito, regra", funcao: "Expor" },
    { classe: "Substantivo", sem: "lugar, objeto, corpo, natureza, tempo", funcao: "Descrever (topografia, objeto, prosopografia, cronografia)" },
    { classe: "Substantivo", sem: "personagem, criatura, grupo", funcao: "Representar e Focalizar (quem age e quem vê)" },
    { classe: "Substantivo", sem: "poder, evento, grupo", funcao: "Expor (regras e contexto do mundo)" },
    { classe: "Substantivo", sem: "emoção, valor", funcao: "Interiorizar e Avaliar" },
    { classe: "Adjetivo", sem: "aparência, cor, sensação, atmosfera", funcao: "Descrever" },
    { classe: "Adjetivo", sem: "caráter", funcao: "Descrever (etopeia)" },
    { classe: "Adjetivo", sem: "juízo", funcao: "Avaliar" },
    { classe: "Adjetivo", sem: "estado emocional", funcao: "Interiorizar (ou Descrever, visto de fora)" },
    { classe: "Advérbio", sem: "tempo", funcao: "Estruturar" },
    { classe: "Advérbio", sem: "lugar", funcao: "Descrever e Estruturar" },
    { classe: "Advérbio", sem: "modo", funcao: "Representar" },
    { classe: "Advérbio", sem: "intensidade, juízo, dúvida", funcao: "Avaliar" },
    { classe: "Pronome", sem: "eu, você (fora da fala)", funcao: "Enunciar" },
    { classe: "Interjeição", sem: "na narração", funcao: "Interiorizar (indireto livre)" },
    { classe: "Conjunção", sem: "causa (porque, pois)", funcao: "Expor" }
  ];

  // engine/src/entidades.js
  var lista3 = (s) => (s || "").trim().split(/\s+/).filter(Boolean);
  var DET = /* @__PURE__ */ new Set(["o", "a", "os", "as", "um", "uma", "aquele", "aquela", "este", "esta", "esse", "essa", "aqueles", "aquelas", "esses", "essas", "do", "da", "no", "na", "ao", "à", "pelo", "pela", "dos", "das", "nos", "nas"]);
  var IDX2 = null;
  function indice3() {
    if (IDX2) return IDX2;
    const um = /* @__PURE__ */ new Map();
    const multi = /* @__PURE__ */ new Map();
    for (const [cat, c] of Object.entries(CATEGORIAS)) {
      for (const [sub, s] of Object.entries(c.subtipos)) {
        for (const p of lista3(s.p)) {
          if (p.includes("_")) {
            const toks = p.split("_");
            if (!multi.has(toks[0])) multi.set(toks[0], []);
            multi.get(toks[0]).push({ toks, cat, sub, lema: toks.join(" ") });
          } else {
            for (const f of [p, ...plural(p)]) if (!um.has(f)) um.set(f, { cat, sub, lema: p });
          }
        }
      }
    }
    const pessoas = /* @__PURE__ */ new Set();
    for (const p of lista3(PESSOAS_COMUNS)) {
      pessoas.add(p);
      for (const f of plural(p)) pessoas.add(f);
    }
    const coletivos = new Set(lista3(COLETIVOS));
    IDX2 = { um, multi, pessoas, coletivos };
    return IDX2;
  }
  function tokensComPos(texto) {
    const out = [];
    const re = /[A-Za-zÀ-ÿ]+(?:['’-][A-Za-zÀ-ÿ]+)*/g;
    let m;
    while (m = re.exec(texto)) out.push({ t: m[0], w: m[0].toLowerCase(), ini: m.index, fim: m.index + m[0].length });
    return out;
  }
  function reconhecerMundo(frases, ident, narrador) {
    const I = indice3();
    const fichas = /* @__PURE__ */ new Map();
    const mencoesPorFrase = [];
    const ficha = (cat, sub, nome) => {
      const k = `${cat}:${nome.toLowerCase()}`;
      if (!fichas.has(k)) fichas.set(k, { id: k, nome, categoria: cat, subtipo: sub, mencoes: 0, frases: [], atributos: /* @__PURE__ */ new Map(), formas: /* @__PURE__ */ new Set() });
      return fichas.get(k);
    };
    const nomeados = /* @__PURE__ */ new Map();
    for (const p of ident.lista) {
      nomeados.set(p.nome.toLowerCase(), p);
      for (const a of p.apelidos) nomeados.set(a.toLowerCase(), p);
    }
    frases.forEach((f, iF) => {
      const ms = [];
      mencoesPorFrase.push(ms);
      if (f.tipo === "quebra") return;
      const toks = tokensComPos(f.texto);
      const anat = anatomia(f.texto, ident.mapa);
      const adjDe = (k) => {
        const out = [];
        for (const d of [k + 1, k + 2, k - 1]) {
          const a = anat[d];
          if (a && a.classe === "adjetivo" && (d !== k + 2 || anat[k + 1]?.classe === "adjetivo" || anat[k + 1]?.t === "e")) out.push(a.t.toLowerCase());
        }
        return out;
      };
      const add2 = (k, len, cat, sub, nome) => {
        const fi = ficha(cat, sub, nome);
        fi.mencoes++;
        if (fi.frases[fi.frases.length - 1] !== iF) fi.frases.push(iF);
        fi.formas.add(f.texto.slice(toks[k].ini, toks[k + len - 1].fim));
        for (const a of adjDe(k + len - 1)) fi.atributos.set(a, (fi.atributos.get(a) || 0) + 1);
        ms.push({ id: fi.id, nome, categoria: cat, subtipo: sub, ini: f.inicio + toks[k].ini, fim: f.inicio + toks[k + len - 1].fim });
      };
      for (let k = 0; k < toks.length; k++) {
        const { t, w } = toks[k];
        const ant = toks[k - 1]?.w || "";
        if (/^[A-ZÀ-Ý]/.test(t) && nomeados.has(w)) {
          const p = nomeados.get(w);
          let len = 1;
          while (toks[k + len] && /^[A-ZÀ-Ý]/.test(toks[k + len].t) && nomeados.get(toks[k + len].w) === p) len++;
          const antes = I.um.get(ant) || I.um.get(toks[k - 2]?.w || "");
          if (p.tipo === "personagem") {
            const fi = ficha("personagem", "nomeado", p.nome);
            if (antes && antes.cat === "criatura") fi.natureza = antes.lema;
            add2(k, len, "personagem", "nomeado", p.nome);
          } else {
            const cat = antes && ["lugar", "grupo"].includes(antes.cat) ? antes.cat : antes && antes.cat === "criatura" ? "criatura" : "lugar";
            const sub = antes && antes.cat === cat ? antes.sub : cat === "grupo" ? "familia" : "regiao";
            add2(k, len, cat, sub, p.nome);
          }
          k += len - 1;
          continue;
        }
        const aposto = toks[k - 2] && nomeados.has(toks[k - 2].w) && /,\s*$/.test(f.texto.slice(toks[k - 2].fim, toks[k - 1].ini + 0) + ",") && f.texto.slice(toks[k - 2].fim, toks[k - 1].ini).includes(",");
        if (aposto && I.pessoas.has(w)) {
          const p = nomeados.get(toks[k - 2].w);
          if (p.tipo === "personagem") {
            const fi = ficha("personagem", "nomeado", p.nome);
            fi.atributos.set(w, (fi.atributos.get(w) || 0) + 2);
          }
          continue;
        }
        if (DET.has(ant) && I.pessoas.has(w) && !(toks[k + 1] && /^[A-ZÀ-Ý]/.test(toks[k + 1].t) && nomeados.has(toks[k + 1].w))) {
          const fem = /^(a|as|uma|aquela|aquelas|esta|essa|essas|da|na|à|pela|das|nas)$/.test(ant);
          const ehPlural = /s$/.test(w) && w !== "deus";
          if (ehPlural || I.coletivos.has(w)) add2(k, 1, "personagem", "coletivo", `${fem ? "as" : "os"} ${w}`);
          else add2(k, 1, "personagem", "sem_nome", `${fem ? "a" : "o"} ${w}`);
          continue;
        }
        if (I.coletivos.has(w) && DET.has(ant)) {
          add2(k, 1, "personagem", "coletivo", w);
          continue;
        }
        const cands = I.multi.get(w);
        if (cands) {
          const c = cands.find((x) => x.toks.every((tk, j) => toks[k + j] && toks[k + j].w === tk));
          if (c) {
            add2(k, c.toks.length, c.cat, c.sub, c.lema);
            k += c.toks.length - 1;
            continue;
          }
        }
        const e = I.um.get(w);
        if (e && !/^[A-ZÀ-Ý]/.test(t) || e && k === 0) {
          if (anat[k] && anat[k].classe === "verbo" && !DET.has(ant)) continue;
          add2(k, 1, e.cat, e.sub, e.lema);
          continue;
        }
        if (!e && lexicoCarregado() && t.length > 2) {
          const maiusc = /^[A-ZÀ-Ý]/.test(t);
          if (maiusc && k > 0 && !nomeados.has(w)) {
            const a2 = analisarPalavra(t);
            if (a2 && a2.codigo === "P" && a2.mundo && a2.mundo.startsWith("lugar.")) {
              const [c2, sb2] = a2.mundo.split(".");
              add2(k, 1, c2, sb2, t);
            }
            continue;
          }
          if (maiusc || !DET.has(ant) || anat[k] && anat[k].classe === "verbo") continue;
          const a = analisarPalavra(w);
          if (!a || !a.mundo || a.codigo === "V" || a.codigo === "R" || a.codigo === "A") continue;
          const [c, sb] = a.mundo.split(".");
          if (c === "personagem") {
            const fem = /^(a|as|uma|aquela|aquelas|esta|essa|essas|da|na|à|pela|das|nas)$/.test(ant);
            if (/s$/.test(w) && a.flexao !== "lema") add2(k, 1, "personagem", "coletivo", `${fem ? "as" : "os"} ${w}`);
            else add2(k, 1, "personagem", "sem_nome", `${fem ? "a" : "o"} ${w}`);
          } else add2(k, 1, c, sb, a.lema);
        }
      }
    });
    if (narrador && narrador.pessoa === 1) {
      const fi = ficha("personagem", "narrador", "narrador");
      fi.mencoes = frases.filter((f) => f.tipo === "narracao").length;
    }
    const rel = /* @__PURE__ */ new Map();
    const somaRel = (a, b, tipo) => {
      if (!a || !b || a === b) return;
      const [x, y] = tipo === "conversam" || tipo === "aparecem juntos" ? [a, b].sort() : [a, b];
      const k = `${tipo}:${x}|${y}`;
      if (!rel.has(k)) rel.set(k, { tipo, a: x, b: y, vezes: 0 });
      rel.get(k).vezes++;
    };
    const falante = (f) => {
      const m = f.texto.match(/[—–-]\s*([a-zà-ÿ]+)\s+([A-ZÀ-Ý][\wÀ-ÿ'-]*)/);
      if (m && FALA.has(m[1].toLowerCase()) && nomeados.has(m[2].toLowerCase())) return nomeados.get(m[2].toLowerCase()).nome;
      return null;
    };
    let cena = /* @__PURE__ */ new Set();
    let ultimaFala = null;
    frases.forEach((f, i) => {
      if (f.tipo === "quebra") {
        const arr2 = [...cena];
        for (let x = 0; x < arr2.length; x++) for (let y = x + 1; y < arr2.length; y++) somaRel(arr2[x], arr2[y], "aparecem juntos");
        cena = /* @__PURE__ */ new Set();
        ultimaFala = null;
        return;
      }
      for (const m of mencoesPorFrase[i]) if (m.categoria === "personagem" && m.subtipo === "nomeado") cena.add(m.nome);
      if (f.tipo === "dialogo") {
        const q = falante(f);
        if (q && ultimaFala && ultimaFala.q !== q && i - ultimaFala.i <= 3) somaRel(q, ultimaFala.q, "conversam");
        if (q) ultimaFala = { q, i };
      }
      const ms = mencoesPorFrase[i];
      for (let k = 0; k < ms.length - 1; k++) {
        const a = ms[k];
        const b = ms[k + 1];
        if (a.categoria === "objeto" && b.categoria === "personagem" && /^\s*d[eoa]s?\s*$/.test(f.texto.slice(a.fim - f.inicio, b.ini - f.inicio))) somaRel(b.nome, a.nome, "possui");
        if (a.categoria === "personagem" && b.categoria === "lugar" && /\s(em|no|na|nos|nas|para o|para a|até o|até a)\s/.test(f.texto.slice(a.fim - f.inicio, b.ini - f.inicio))) somaRel(a.nome, b.nome, "está em");
      }
    });
    const arr = [...cena];
    for (let x = 0; x < arr.length; x++) for (let y = x + 1; y < arr.length; y++) somaRel(arr[x], arr[y], "aparecem juntos");
    const entidades = [...fichas.values()].map((f) => ({
      ...f,
      atributos: [...f.atributos.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6).map(([a]) => a),
      formas: [...f.formas].slice(0, 6),
      primeira: f.frases[0] ?? null
    })).sort((a, b) => b.mencoes - a.mencoes);
    const porCategoria = {};
    for (const e of entidades) porCategoria[e.categoria] = (porCategoria[e.categoria] || 0) + 1;
    return { entidades, porCategoria, relacoes: [...rel.values()].sort((a, b) => b.vezes - a.vezes), mencoesPorFrase };
  }

  // engine/src/taxonomia3.js
  var TAXONOMIA3 = {
    "focalizar.percepcao": {
      visao: "Visão",
      audicao: "Audição",
      olfato: "Olfato",
      paladar: "Paladar",
      tato: "Tato",
      sensacao: "Sensação do corpo"
    },
    "interiorizar.emocao": {
      alegria: "Alegria",
      tristeza: "Tristeza",
      medo: "Medo",
      ansiedade: "Ansiedade",
      raiva: "Raiva",
      nojo: "Nojo",
      surpresa: "Surpresa",
      amor: "Amor",
      odio: "Ódio",
      vergonha: "Vergonha",
      culpa: "Culpa",
      esperanca: "Esperança",
      ciume: "Ciúme",
      orgulho: "Orgulho",
      solidao: "Solidão",
      calma: "Calma"
    },
    "interiorizar.pensamento": { raciocinio: "Raciocínio e reflexão", deducao: "Dedução e conclusão", crenca: "Crença e suposição", compreensao: "Compreensão e percepção de algo" },
    "interiorizar.memoria": { lembranca: "Lembrança", esquecimento: "Esquecimento", reconhecimento: "Reconhecimento", nostalgia: "Saudade e nostalgia" },
    "interiorizar.corpo": { dor: "Dor", fome: "Fome e sede", cansaco: "Cansaço e sono", nausea: "Náusea e tontura", arrepio: "Arrepio e frio por dentro", coracao: "Coração e respiração" },
    "interiorizar.desejo": { vontade: "Vontade e anseio", intencao: "Intenção e plano", necessidade: "Necessidade" },
    "interiorizar.decisao": { escolha: "Escolha", resolucao: "Resolução", renuncia: "Desistência e renúncia", aceitacao: "Aceitação" },
    "interiorizar.duvida": { incerteza: "Incerteza e hesitação", suspeita: "Suspeita e desconfiança", pergunta: "Pergunta a si mesmo", confusao: "Confusão" },
    "interiorizar.imaginacao": { sonho: "Sonho e devaneio", fantasia: "Imaginar e fantasiar", pesadelo: "Pesadelo e delírio" },
    "interiorizar.intuicao": { pressentimento: "Pressentimento", instinto: "Instinto" },
    "representar.movimento": {
      marcha: "Andar",
      corrida: "Correr",
      salto: "Saltar",
      queda: "Cair",
      subida: "Subir e escalar",
      rastejo: "Rastejar",
      nado: "Nadar",
      deslocamento: "Deslocar-se"
    },
    "representar.acao": {
      golpe: "Golpear",
      ferimento: "Ferir e cortar",
      agarrar: "Agarrar e segurar",
      puxar: "Puxar",
      lancar: "Lançar",
      luta: "Lutar",
      ataque: "Atacar"
    },
    "representar.gesto": {
      sorriso: "Sorrir",
      choro: "Chorar",
      riso: "Rir",
      suspiro: "Suspirar",
      tremor: "Tremer",
      rubor: "Corar",
      careta: "Franzir e fazer careta",
      aceno: "Acenar"
    },
    "representar.fala_relatada": {
      grito: "Gritar",
      sussurro: "Sussurrar",
      pergunta: "Perguntar",
      resposta: "Responder",
      ordem: "Ordenar",
      gagueira: "Gaguejar"
    },
    "descrever.sensorial": {
      cor: "Cor",
      luz: "Luz e sombra",
      som: "Som",
      cheiro: "Cheiro",
      textura: "Textura",
      temperatura: "Temperatura",
      clima: "Clima"
    },
    "avaliar.juizo": { positivo: "Juízo positivo", negativo: "Juízo negativo", belo: "Belo", feio: "Feio" },
    "expor.relacao": { parentesco: "Parentesco" }
  };
  function nome3(chave2) {
    if (!chave2) return "";
    const p = chave2.split(".");
    const t = TAXONOMIA3[p[0] + "." + p[1]];
    return t && t[p[2]] || p[2] || "";
  }
  var GESTOS_POR_EMOCAO = {
    alegria: ["abriu um sorriso largo", "riu sem motivo", "os olhos brilharam"],
    tristeza: ["um nó se formou na garganta", "os olhos marejaram", "baixou a cabeça"],
    medo: ["engoliu em seco", "as mãos suavam", "deu um passo para trás"],
    ansiedade: ["mordeu o lábio", "olhou o relógio de novo", "andou de um lado para o outro"],
    raiva: ["cerrou os punhos", "rangeu os dentes", "o maxilar travou"],
    nojo: ["torceu o nariz", "o estômago revirou", "afastou o prato"],
    surpresa: ["arregalou os olhos", "a boca ficou aberta", "parou no meio do passo"],
    amor: ["não conseguiu parar de olhar", "sorriu sem perceber", "o coração disparou"],
    odio: ["o olhar endureceu", "cuspiu as palavras", "apertou a mandíbula"],
    vergonha: ["ficou vermelho até as orelhas", "baixou os olhos", "escondeu o rosto nas mãos"],
    culpa: ["não conseguiu sustentar o olhar", "a voz falhou", "apertou as mãos no colo"],
    esperanca: ["endireitou os ombros", "segurou a respiração", "olhou para a porta mais uma vez"],
    ciume: ["apertou o copo com força", "fingiu não olhar", "o sorriso saiu torto"],
    orgulho: ["ergueu o queixo", "estufou o peito", "sorriu de canto"],
    solidao: ["olhou para a cadeira vazia", "o silêncio pesou", "abraçou os próprios joelhos"],
    calma: ["os ombros relaxaram", "respirou fundo", "a voz saiu mansa"]
  };
  var ATMOSFERAS = [
    { nome: "tensa", sinais: ["medo", "ansiedade", "surpresa", "tremor", "sussurro"] },
    { nome: "violenta", sinais: ["raiva", "odio", "golpe", "ferimento", "luta", "ataque", "grito"] },
    { nome: "melancólica", sinais: ["tristeza", "solidao", "culpa", "choro", "suspiro"] },
    { nome: "afetuosa", sinais: ["amor", "alegria", "sorriso", "riso", "esperanca"] },
    { nome: "calma", sinais: ["calma", "marcha"] },
    { nome: "sombria", sinais: ["luz:escuro", "temperatura:frio", "nojo", "feio"] }
  ];
  var EXEMPLOS_SENTIDOS = {
    som: ["o rangido da madeira", "um zumbido distante", "o eco dos passos"],
    cheiro: ["cheiro de mofo", "um aroma de café", "o fedor de ferrugem"],
    textura: ["a parede áspera", "o tecido macio", "o corrimão pegajoso"],
    temperatura: ["o ar gelado", "um calor abafado", "o chão frio sob os pés"],
    paladar: ["gosto de sangue na boca", "o amargo do chá"]
  };

  // engine/src/sugestoes.js
  var MOSTRAR_EMOCAO = {
    raiva: ["cerrou os punhos", "rangeu os dentes", "o maxilar travou", "bateu a porta com força"],
    ódio: ["cerrou os punhos", "o olhar endureceu", "cuspiu as palavras"],
    irritação: ["bufou", "revirou os olhos", "tamborilou os dedos na mesa"],
    medo: ["engoliu em seco", "as mãos suavam", "deu um passo para trás", "o sangue gelou"],
    pavor: ["as pernas não obedeciam", "prendeu a respiração", "o sangue gelou"],
    pânico: ["a respiração falhou", "olhou para todos os lados", "as mãos tremiam"],
    vergonha: ["ficou vermelho até as orelhas", "baixou os olhos", "escondeu o rosto nas mãos"],
    tristeza: ["um nó se formou na garganta", "os olhos marejaram", "baixou a cabeça"],
    saudade: ["passou os dedos pela foto", "guardou o cheiro do casaco", "olhou para a cadeira vazia"],
    alegria: ["abriu um sorriso largo", "riu sem motivo", "quase saltitou"],
    alívio: ["soltou o ar que nem sabia que prendia", "os ombros relaxaram", "deixou-se cair na cadeira"],
    ansiedade: ["mordeu o lábio", "olhou o relógio de novo", "andou de um lado para o outro"],
    ciúme: ["apertou o copo com força", "fingiu não olhar", "o sorriso saiu torto"],
    ciúmes: ["apertou o copo com força", "fingiu não olhar", "o sorriso saiu torto"],
    culpa: ["não conseguiu sustentar o olhar", "a voz falhou", "apertou as mãos no colo"],
    amor: ["não conseguiu parar de olhar", "sorriu sem perceber", "o coração disparou"],
    frustração: ["passou as mãos pelo cabelo", "chutou a pedra do caminho", "soltou um grunhido"]
  };
  var FILTRO = /^(?<suj>[A-ZÀ-Ý][\wÀ-ÿ'-]*|Ele|Ela)\s+(?:viu|ouviu|notou|percebeu|reparou|sentiu|observou|soube|descobriu)\s+que\s+(?<resto>.+)$/u;
  var PENSOU_QUE = /^(?<suj>[A-ZÀ-Ý][\wÀ-ÿ'-]*|Ele|Ela)\s+(?:pensou|achou|imaginou|concluiu)\s+que\s+(?<resto>.+?)([.!?…]*)$/u;
  var PERGUNTOU_SE = /^(?<suj>[A-ZÀ-Ý][\wÀ-ÿ'-]*|Ele|Ela)\s+(?:se perguntou|perguntou-se|se questionou|questionou-se)\s+se\s+(?<resto>.+?)([.!?…]*)$/u;
  var maiuscula = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  var STOP = new Set("a o as os um uma de do da dos das e que em no na nos nas para por com sem se não mas como ele ela eles elas seu sua seus suas lhe me te nos já mais muito foi era ser estar ao à é pelo pela isso este esta esse essa aquele aquela quando onde porque pois então ainda só também havia tinha estava".split(" "));
  var GENERICOS = new Set("andar ir vir olhar ver falar dizer pegar fazer colocar pôr ficar sair entrar comer beber rir chorar correr tocar segurar mexer abrir fechar bater cair levantar sentar mover dar ter usar".split(" "));
  var casarCaixa = (modelo, w) => /^[A-ZÀ-Ý]/.test(modelo) ? w.charAt(0).toUpperCase() + w.slice(1) : w;
  function especificos(lema, forma, n) {
    const rel = relacoesDe(lema);
    if (!rel) return [];
    const out = [];
    const S = rel.S || [], E = rel.E || [];
    const ambos = S.filter((x) => E.includes(x));
    const mist = [];
    for (let k = 0; k < Math.max(S.length, E.length); k++) {
      if (S[k]) mist.push(S[k]);
      if (E[k]) mist.push(E[k]);
    }
    for (const x of [...ambos, ...mist]) {
      if (x === lema || /\s/.test(x)) continue;
      const a = analisarPalavra(x);
      if (!a || a.classe !== "verbo" || GENERICOS.has(a.lema)) continue;
      const f = flexionarComo(forma, x.replace(/-se$/, ""));
      if (f && !out.includes(f)) out.push(f);
      if (out.length >= n) break;
    }
    return out;
  }
  function sinonimosFlexionados(forma, n) {
    if (!relacoesCarregadas()) return [];
    const a = analisarPalavra(forma);
    const rel = relacoesDe(a ? a.lema : forma);
    if (!rel) return [];
    const out = [];
    for (const x of [...rel.S || [], ...rel.V || []]) {
      if (/\s/.test(x) || x === (a && a.lema)) continue;
      const f = flexionarComo(forma, x.replace(/-se$/, ""));
      if (f && !out.includes(f) && f !== forma) out.push(f);
      if (out.length >= n) break;
    }
    return out;
  }
  function opcoesDeSentidos() {
    return { opcoes: ["som", "cheiro", "textura", "temperatura"].map((k) => EXEMPLOS_SENTIDOS[k][0]).concat(EXEMPLOS_SENTIDOS.cheiro[1], EXEMPLOS_SENTIDOS.som[1]) };
  }
  function sugerir(r) {
    const fr = r.frases;
    const out = [];
    const add2 = (s) => out.push(s);
    const narr = (f) => f && f.tipo === "narracao";
    fr.forEach((f, i) => {
      if (!narr(f)) return;
      const t = f.texto;
      const mF = t.match(FILTRO);
      if (mF && f.funcoes.focalizar.quem) {
        add2({
          i,
          regra: "filtro",
          funcao: "focalizar",
          titulo: "Tire o filtro de percepção",
          detalhe: "O leitor já está nos olhos de " + f.funcoes.focalizar.quem + ". Mostrar direto o que foi percebido aproxima a cena.",
          troca: { de: t, para: maiuscula(mF.groups.resto) }
        });
      }
      const mP = t.match(PENSOU_QUE);
      if (mP && f.funcoes.interiorizar.modo === 1) {
        add2({
          i,
          regra: "indireto-livre",
          funcao: "interiorizar",
          titulo: "Experimente o indireto livre",
          detalhe: 'Sem o "pensou que", o pensamento soa na voz da personagem.',
          troca: { de: t, para: maiuscula(mP.groups.resto) + "." }
        });
      }
      const mQ = t.match(PERGUNTOU_SE);
      if (mQ) {
        add2({
          i,
          regra: "indireto-livre",
          funcao: "interiorizar",
          titulo: "Deixe a pergunta na cabeça da personagem",
          detalhe: 'A pergunta direta, sem "perguntou-se se", põe o leitor dentro da dúvida.',
          troca: { de: t, para: maiuscula(mQ.groups.resto) + "?" }
        });
      }
      const emo = (f.termos || []).find((x) => x.chave === "interiorizar.emocao" && MOSTRAR_EMOCAO[x.termo]);
      const temCorpo = [fr[i - 1], f, fr[i + 1]].some((x) => x && (x.termos || []).some((y) => y.chave === "representar.gesto" || y.chave === "interiorizar.corpo"));
      if (emo && !temCorpo && /\b(sentiu|sentia|estava|ficou|com)\b/i.test(t)) {
        add2({
          i,
          regra: "mostrar",
          funcao: "interiorizar",
          titulo: `Mostre a ${emo.termo} pelo corpo`,
          detalhe: "Nomear a emoção informa; um gesto ou sensação faz o leitor sentir junto.",
          opcoes: MOSTRAR_EMOCAO[emo.termo]
        });
      }
      if (!emo && lexicoCarregado() && !temCorpo && /\b(sentiu|sentia|estava|ficou|com|de)\b/i.test(t)) {
        for (const m of t.matchAll(/[\p{L}]+/gu)) {
          const a = analisarPalavra(m[0]);
          if (!a || !a.narrativa || !a.narrativa.startsWith("interiorizar.emocao.") || a.classe === "verbo" && !(a.traços && a.traços.tempo === "particípio")) continue;
          const tipo = a.narrativa.split(".")[2];
          if (GESTOS_POR_EMOCAO[tipo]) {
            add2({
              i,
              regra: "mostrar",
              funcao: "interiorizar",
              titulo: `"${m[0]}": mostre o ${nome3(a.narrativa).toLowerCase()} pelo corpo`,
              detalhe: "Nomear a emoção informa; um gesto ou sensação faz o leitor sentir junto.",
              opcoes: GESTOS_POR_EMOCAO[tipo]
            });
            break;
          }
        }
      }
      const mente = (t.match(/\b[a-zà-ÿ]{4,}mente\b/gi) || []).filter((w) => !/^(mente|somente|semente|clemente|demente)$/i.test(w));
      if (mente.length >= 2) {
        add2({
          i,
          regra: "adverbios",
          funcao: "avaliar",
          titulo: `${mente.length} advérbios em -mente na mesma frase`,
          detalhe: `Corte um ou troque por um verbo mais forte: ${mente.join(", ")}.`
        });
      }
      const pron = (t.match(/^(Ele|Ela)\b/) || [])[1];
      const ant = fr[i - 1];
      if (pron && narr(ant) && r.elenco) {
        const g = pron === "Ele" ? "m" : "f";
        const nomes = r.elenco.filter((p) => p.genero === g && new RegExp(`\\b${p.nome.split(" ")[0]}\\b`).test(ant.texto));
        if (nomes.length >= 2) {
          add2({
            i,
            regra: "pronome",
            funcao: "focalizar",
            titulo: `"${pron}" pode ser ${nomes.map((n) => n.nome).join(" ou ")}`,
            detalhe: "A frase anterior tem dois personagens que combinam com o pronome. O nome evita a dúvida."
          });
        }
      }
    });
    let seq = [];
    fr.forEach((f, i) => {
      if (f.tipo !== "dialogo") {
        seq = [];
        return;
      }
      const v = (f.texto.toLowerCase().match(/[—–-]\s*([a-zà-ÿ]+)/g) || []).map((x) => x.replace(/[—–-]\s*/, "")).find((w) => FALA.has(w));
      if (v && !["disse", "perguntou", "respondeu", "falou"].includes(v)) seq.push(i);
      else seq = [];
      if (seq.length === 3) add2({
        i: seq[0],
        regra: "fala",
        funcao: "representar",
        titulo: "3 falas seguidas com verbo de fala chamativo",
        detalhe: '"Disse" e "perguntou" somem na leitura; verbos chamativos em sequência puxam a atenção para a atribuição.'
      });
    });
    for (const c of r.cenas || []) {
      const sc = fr.slice(c.inicio, c.fim + 1).filter(narr);
      if (sc.length < 4) continue;
      const temSub = (fn, subs) => sc.some((f) => f.funcoes[fn].ativo && subs.includes(f.funcoes[fn].subtipo));
      const abre2 = sc.slice(0, 3);
      const orientado = abre2.some((f) => ["orientacao", "elipse", "transicao_espaco", "paralela", "analepse"].includes(f.funcoes.estruturar.subtipo) || ["topografia", "cronografia"].includes(f.funcoes.descrever.subtipo));
      if (!orientado) add2({
        i: sc[0].indice,
        regra: "orientacao",
        funcao: "estruturar",
        titulo: "A cena começa sem dizer onde nem quando",
        detalhe: "Uma frase de orientação (lugar, hora, quem está) nas primeiras linhas evita que o leitor se perca."
      });
      const desc = sc.filter((f) => f.funcoes.descrever.ativo);
      const sentidos = c.perfil && c.perfil.sentidos || [];
      const soVisao = sentidos.length && sentidos.every((x) => /\.(visao|cor|luz)$/.test(x.chave)) && sentidos.reduce((t, x) => t + x.vezes, 0) >= 3;
      if (!soVisao && desc.length >= 3 && !temSub("descrever", ["sensorial", "atmosfera"])) add2({
        i: desc[0].indice,
        regra: "sentidos",
        funcao: "descrever",
        titulo: "Descrição só com a visão",
        detalhe: 'Um cheiro, um som ou uma textura faz o lugar existir: "cheirava a", "o som de", "frio na pele".',
        ...opcoesDeSentidos()
      });
      if (soVisao && lexicoCarregado()) add2({
        i: sc[0].indice,
        regra: "sentidos-variados",
        funcao: "focalizar",
        titulo: "Nesta cena tudo entra pelos olhos",
        detalhe: `Há ${sentidos.map((x) => x.nome.toLowerCase()).join(", ")}, mas nenhum som, cheiro, textura ou temperatura. Um outro sentido põe o leitor dentro da cena.`,
        ...opcoesDeSentidos()
      });
      if (!c.mentes.length && sc.length >= 6) add2({
        i: sc[Math.floor(sc.length / 2)].indice,
        regra: "mente",
        funcao: "interiorizar",
        titulo: "Ninguém pensa nesta cena",
        detalhe: "Uma linha do que o focalizador pensa ou sente aproxima o leitor."
      });
    }
    const visto = /* @__PURE__ */ new Map();
    fr.forEach((f, i) => {
      if (!narr(f)) return;
      for (const w of new Set((f.texto.toLowerCase().match(/[a-zà-ÿ]{5,}/g) || []).filter((w2) => !STOP.has(w2)))) {
        const arr = (visto.get(w) || []).filter((j) => i - j <= 2);
        arr.push(i);
        visto.set(w, arr);
        if (arr.length === 3 && !r.personagens.some((p) => p.toLowerCase() === w)) {
          const ops = sinonimosFlexionados(w, 6);
          const iUlt = arr[arr.length - 1];
          const orig = (fr[iUlt].texto.match(new RegExp(`(?<![\\p{L}])${w}(?![\\p{L}])`, "iu")) || [])[0];
          add2({
            i: arr[0],
            regra: "repeticao",
            funcao: "representar",
            titulo: `"${w}" em 3 frases seguidas`,
            detalhe: "Troque uma das ocorrências ou reescreva para não repetir." + (ops.length ? " Sinônimos com a mesma flexão: " + ops.join(", ") + "." : ""),
            ...ops.length ? { opcoes: ops, palavra: orig, iTroca: iUlt } : {},
            ...ops.length && orig ? { troca: { de: fr[iUlt].texto, para: trocarComConcordancia(fr[iUlt].texto, orig, ops[0]) || fr[iUlt].texto.replace(orig, casarCaixa(orig, ops[0])) }, iTroca: iUlt } : {}
          });
        }
      }
    });
    if (relacoesCarregadas()) {
      let feitas = 0;
      fr.forEach((f, i) => {
        if (!narr(f) || feitas >= 12) return;
        const toks = [...f.texto.matchAll(/[\p{L}]+(?:-[\p{L}]+)*/gu)];
        for (let k = 0; k < toks.length && feitas < 12; k++) {
          const t = toks[k][0];
          const a = analisarPalavra(t);
          if (!a) continue;
          if (a.classe === "verbo" && GENERICOS.has(a.lema)) {
            const ops = especificos(a.lema, t, 6);
            if (ops.length >= 2) {
              feitas++;
              add2({
                i,
                regra: "verbo-generico",
                funcao: "representar",
                titulo: `"${t}" é um verbo genérico`,
                detalhe: `Um verbo mais específico mostra o jeito da ação: ${ops.join(", ")}.`,
                opcoes: ops,
                palavra: t,
                troca: { de: f.texto, para: f.texto.slice(0, toks[k].index) + casarCaixa(t, ops[0]) + f.texto.slice(toks[k].index + t.length) }
              });
            }
          }
          if (/^(muito|bem|bastante|tão|super|extremamente|realmente)$/i.test(t) && toks[k + 1]) {
            const b = analisarPalavra(toks[k + 1][0]);
            if (b && /adjetivo/.test(b.classe)) {
              const rel = relacoesDe(b.lema);
              const ops = rel ? [.../* @__PURE__ */ new Set([...rel.V || [], ...rel.S || []])].filter((x) => x !== b.lema && !/\s/.test(x)).map((x) => flexionarComo(toks[k + 1][0], x) || x).filter((x, j, arr) => x.toLowerCase() !== toks[k + 1][0].toLowerCase() && arr.indexOf(x) === j).slice(0, 6) : [];
              if (ops.length >= 2) {
                feitas++;
                add2({ i, regra: "intensificador", funcao: "descrever", titulo: `"${t} ${toks[k + 1][0]}": um adjetivo mais forte`, detalhe: `Em vez de reforçar com "${t}", troque por uma palavra mais precisa: ${ops.join(", ")}.`, opcoes: ops, palavra: `${t} ${toks[k + 1][0]}` });
              }
            }
          }
          if (/mente$/i.test(t) && k > 0) {
            const v = analisarPalavra(toks[k - 1][0]);
            if (v && v.classe === "verbo") {
              const ops = especificos(v.lema, toks[k - 1][0], 6);
              if (ops.length >= 2) {
                feitas++;
                add2({ i, regra: "verbo-e-adverbio", funcao: "representar", titulo: `"${toks[k - 1][0]} ${t}"`, detalhe: `Um verbo que já traz o jeito dispensa o advérbio: ${ops.join(", ")}.`, opcoes: ops, palavra: `${toks[k - 1][0]} ${t}` });
              }
            }
          }
        }
      });
    }
    if (relacoesCarregadas()) {
      const nomesMap = new Map((r.personagens || []).map((p) => [p.toLowerCase(), p]));
      const tempos = fr.map((f) => {
        if (!narr(f) || f.funcoes.interiorizar.ativo || f.funcoes.expor.ativo && f.funcoes.expor.subtipo === "regra_mundo") return null;
        let pas = 0, pre = 0;
        for (const x of anatomia(f.texto, nomesMap)) {
          if (x.classe !== "verbo") continue;
          const tr = x.tracos || (analisarPalavra(x.t) || {}).traços;
          if (!tr || !tr.pessoa || !/3ª/.test(tr.pessoa)) continue;
          if (/perfeito|imperfeito|mais-que/.test(tr.tempo)) pas++;
          else if (tr.tempo === "presente") pre++;
        }
        return pas > pre ? "passado" : pre > pas ? "presente" : null;
      });
      const cont = { passado: 0, presente: 0 };
      for (const t of tempos) if (t) cont[t]++;
      const base2 = cont.passado >= cont.presente ? "passado" : "presente";
      if (cont[base2] >= 4) {
        let n = 0;
        tempos.forEach((t, i) => {
          if (t && t !== base2 && n < 4) {
            n++;
            add2({ i, regra: "tempo-verbal", funcao: "estruturar", titulo: `A narração passou para o ${t}`, detalhe: `O texto é narrado no ${base2}; aqui os verbos estão no ${t}. Se não for de propósito (presente histórico, um comentário do narrador), volte para o ${base2}.` });
          }
        });
      }
    }
    {
      let corrida = [];
      const tam = (f) => (f.texto.match(/[\p{L}]+/gu) || []).length;
      const fecha2 = () => {
        if (corrida.length >= 4) {
          const ts = corrida.map(tam);
          const media = ts.reduce((a, b) => a + b, 0) / ts.length;
          const tipo = media >= 22 ? "longas" : media <= 6 ? "curtas" : null;
          if (tipo && ts.every((x) => Math.abs(x - media) <= Math.max(4, media * 0.3))) add2({
            i: corrida[0].indice,
            regra: "ritmo",
            funcao: "estruturar",
            titulo: `${corrida.length} frases ${tipo} seguidas`,
            detalhe: tipo === "longas" ? "Uma frase curta no meio dá fôlego e destaca o que importa." : "Uma frase mais longa no meio quebra o staccato e liga as ações."
          });
        }
        corrida = [];
      };
      fr.forEach((f) => {
        if (!narr(f)) {
          fecha2();
          return;
        }
        const t = tam(f);
        if (corrida.length && Math.abs(t - tam(corrida[corrida.length - 1])) > Math.max(5, t * 0.4)) fecha2();
        corrida.push(f);
      });
      fecha2();
    }
    const ev = r.eventos;
    if (ev) {
      for (const c of ev.cenas) {
        const tam = c.ultima - c.primeira + 1;
        if (tam >= 6 && !c.nucleos.length) add2({
          i: c.primeira,
          regra: "nada-muda",
          funcao: "representar",
          titulo: "Nada muda nesta cena",
          detalhe: "Há ações, mas nenhuma muda o rumo: ninguém chega, decide, descobre, perde ou revela algo. Uma virada pequena já dá motivo à cena."
        });
      }
      for (const e of ev.eventos) {
        if (!e.nucleo || !["vida", "comunicacao", "conflito"].includes(e.tipo) || !["morte", "revelacao", "ferimento", "vitoria"].includes(e.subtipo)) continue;
        const depois = fr.slice(e.frase + 1, e.frase + 4);
        if (depois.length && !depois.some((f) => f.funcoes.interiorizar.ativo || f.tipo === "dialogo")) add2({
          i: e.frase,
          regra: "sem-reacao",
          funcao: "interiorizar",
          titulo: `"${e.verbo}" sem reação`,
          detalhe: "Um acontecimento forte pede uma reação logo depois: um pensamento, uma fala ou um gesto de quem viu."
        });
      }
    }
    return out.sort((a, b) => a.i - b.i);
  }

  // engine/src/eventos.js
  var lista4 = (s) => s.trim().split(/\s+/).filter(Boolean);
  var TIPOS_EVENTO = {
    conflito: {
      nome: "Conflito",
      cor: "#c92a2a",
      subtipos: {
        ataque: { nome: "Ataque", v: "atacar golpear socar chutar esmurrar esfaquear apunhalar cortar decepar atirar disparar acertar investir avançar arremessar estrangular agarrar derrubar empurrar morder arranhar bater espancar" },
        defesa: { nome: "Defesa", v: "defender bloquear desviar esquivar aparar proteger recuar resistir contra-atacar" },
        combate: { nome: "Luta", v: "lutar duelar combater enfrentar confrontar batalhar brigar guerrear" },
        vitoria: { nome: "Vitória ou derrota", v: "vencer derrotar perder render-se capturar dominar subjugar conquistar" }
      }
    },
    movimento: {
      nome: "Movimento",
      cor: "#1971c2",
      subtipos: {
        chegada: { nome: "Chegada", v: "chegar entrar aparecer surgir voltar retornar regressar irromper adentrar alcançar" },
        partida: { nome: "Partida", v: "sair partir ir-se fugir escapar desaparecer sumir abandonar retirar-se afastar-se" },
        deslocamento: { nome: "Deslocamento", v: "andar correr caminhar subir descer atravessar saltar pular mergulhar voar seguir perseguir cavalgar nadar rastejar escalar avançar recuar" }
      }
    },
    comunicacao: {
      nome: "Comunicação",
      cor: "#2f9e44",
      subtipos: {
        revelacao: { nome: "Revelação ou confissão", v: "revelar confessar admitir contar explicar anunciar declarar denunciar expor" },
        promessa: { nome: "Promessa ou ameaça", v: "prometer jurar ameaçar avisar alertar desafiar" },
        pedido: { nome: "Pedido ou ordem", v: "pedir implorar ordenar mandar exigir convocar chamar" },
        resposta: { nome: "Resposta ou silêncio", v: "responder retrucar replicar calar-se silenciar" },
        mentira: { nome: "Mentira ou segredo", v: "mentir enganar esconder ocultar disfarçar fingir" }
      }
    },
    mente: {
      nome: "Virada interior",
      cor: "#7048e8",
      subtipos: {
        decisao: { nome: "Decisão", v: "decidir resolver escolher determinar optar desistir recusar aceitar" },
        descoberta: { nome: "Descoberta", v: "descobrir perceber entender compreender reconhecer notar desvendar" },
        lembranca: { nome: "Lembrança ou esquecimento", v: "lembrar recordar esquecer" },
        sentimento: { nome: "Mudança de sentimento", v: "apaixonar-se odiar perdoar arrepender-se desesperar-se assustar-se acalmar-se" }
      }
    },
    vida: {
      nome: "Vida e morte",
      cor: "#212529",
      subtipos: {
        morte: { nome: "Morte", v: "morrer matar falecer assassinar executar sacrificar exterminar aniquilar" },
        ferimento: { nome: "Ferimento", v: "ferir machucar sangrar desmaiar quebrar adoecer envenenar queimar" },
        cura: { nome: "Cura, salvamento ou despertar", v: "curar salvar resgatar socorrer ressuscitar sobreviver acordar despertar" },
        nascimento: { nome: "Nascimento", v: "nascer renascer reencarnar" },
        consumo: { nome: "Comer e beber", v: "comer beber devorar engolir mastigar provar saborear" },
        corpo: { nome: "Corpo", v: "dormir chorar respirar suar bocejar espirrar vomitar tossir" }
      }
    },
    relacao: {
      nome: "Relação",
      cor: "#d6336c",
      subtipos: {
        encontro: { nome: "Encontro", v: "encontrar reencontrar conhecer achar visitar" },
        aproximacao: { nome: "Aproximação", v: "abraçar beijar ajudar aliar-se casar consolar acolher apoiar confiar" },
        ruptura: { nome: "Ruptura", v: "trair abandonar separar-se romper expulsar rejeitar humilhar" },
        social: { nome: "Vida social", v: "cumprimentar saudar convidar receber hospedar servir obedecer desobedecer" },
        cerimonia: { nome: "Cerimônia ou festa", v: "celebrar comemorar festejar enterrar velar coroar brindar dançar" }
      }
    },
    posse: {
      nome: "Posse e objetos",
      cor: "#e67700",
      subtipos: {
        ganho: { nome: "Ganho", v: "ganhar receber obter conseguir herdar encontrar pegar apanhar" },
        perda: { nome: "Perda", v: "perder roubar furtar tomar arrancar destruir" },
        troca: { nome: "Entrega ou troca", v: "entregar dar devolver trocar vender comprar oferecer" },
        criacao: { nome: "Criar ou consertar", v: "construir criar forjar fabricar consertar costurar pintar escrever desenhar cozinhar" },
        manipulacao: { nome: "Uso de objeto", v: "abrir fechar segurar empunhar sacar guardar erguer levantar jogar largar soltar acender apagar" }
      }
    },
    poder: {
      nome: "Poder e sobrenatural",
      cor: "#5f3dc4",
      subtipos: {
        uso: { nome: "Uso de poder", v: "invocar conjurar lançar ativar canalizar expandir liberar selar amaldiçoar encantar teleportar regenerar" },
        transformacao: { nome: "Transformação", v: "transformar-se tornar-se virar evoluir despertar mutar" }
      }
    },
    mundo: {
      nome: "O mundo muda",
      cor: "#0c8599",
      subtipos: {
        natureza: { nome: "Natureza", v: "chover trovejar ventar nevar amanhecer anoitecer escurecer clarear tremer ruir desabar explodir inundar" },
        mudanca: { nome: "Mudança", v: "mudar transformar alterar quebrar rachar derreter congelar apodrecer murchar crescer encolher" },
        inicio_fim: { nome: "Começo e fim", v: "começar terminar acabar iniciar encerrar interromper" },
        ocorrencia: { nome: "Ocorrência", v: "acontecer ocorrer suceder irromper soar estourar" }
      }
    }
  };
  var CAUSA = {
    matar: ["morrer", "cair", "tombar"],
    assassinar: ["morrer"],
    envenenar: ["morrer", "adoecer"],
    ferir: ["sangrar", "gemer", "gritar", "cair"],
    golpear: ["cair", "sangrar", "recuar"],
    socar: ["cair", "sangrar", "recuar"],
    empurrar: ["cair", "tropeçar", "recuar"],
    atirar: ["cair", "morrer", "sangrar"],
    esfaquear: ["sangrar", "morrer", "cair"],
    explodir: ["desabar", "cair", "morrer"],
    ofender: ["chorar", "calar"],
    revelar: ["descobrir", "entender"],
    ameaçar: ["fugir", "recuar", "tremer"],
    assustar: ["gritar", "fugir", "tremer"],
    beijar: ["corar", "sorrir"],
    salvar: ["sobreviver", "agradecer"],
    curar: ["acordar", "levantar", "sobreviver"],
    acordar: ["levantar"],
    chamar: ["vir", "responder", "virar"],
    perguntar: ["responder", "calar"]
  };
  var NUCLEO = /* @__PURE__ */ new Set([
    "conflito.vitoria",
    "conflito.combate",
    "movimento.chegada",
    "movimento.partida",
    "comunicacao.revelacao",
    "comunicacao.promessa",
    "mente.decisao",
    "mente.descoberta",
    "mente.sentimento",
    "vida.morte",
    "vida.ferimento",
    "vida.cura",
    "vida.nascimento",
    "relacao.encontro",
    "relacao.ruptura",
    "relacao.cerimonia",
    "relacao.aproximacao",
    "posse.perda",
    "posse.ganho",
    "poder.transformacao",
    "mundo.ocorrencia"
  ]);
  var NOMINAL = { combate: "conflito.combate", celebracao: "relacao.cerimonia", cerimonia: "relacao.cerimonia", desastre: "mundo.natureza", jornada: "movimento.deslocamento", encontro: "relacao.encontro" };
  var NAO_EVENTO = /* @__PURE__ */ new Set(["nada", "corte", "fora", "era", "parte", "entrada", "saída", "volta", "chegada", "queda", "é", "era", "foi", "são", "eram", "está", "estava", "fora", "tinha", "tinham", "havia", "ia", "iam", "vai", "vão", "pode", "podia"]);
  var DET2 = /* @__PURE__ */ new Set(["o", "a", "os", "as", "um", "uma", "uns", "umas", "do", "da", "dos", "das", "no", "na", "nos", "nas", "pelo", "pela", "ao", "à", "aos", "às", "seu", "sua", "seus", "suas", "meu", "minha", "teu", "tua", "nosso", "nossa", "este", "esta", "esse", "essa", "aquele", "aquela", "num", "numa", "cada", "outro", "outra", "primeiro", "primeira", "último", "última", "de", "em", "com", "sem", "para", "por"]);
  var PARTE = new Set(lista4("porta portão janela parede teto chão piso muro degrau escada corredor telhado grade cerca portas janelas paredes"));
  var NEGA = /* @__PURE__ */ new Set(["não", "nunca", "jamais", "nem", "tampouco"]);
  var TENTATIVA = new Set([...formas("tentar"), ...formas("tentar").values()].map((x) => x));
  var INTENCAO = /* @__PURE__ */ new Set([...formas("querer"), ...formas("planejar"), ...formas("pretender"), ...formas("desejar"), ...formas("precisar"), ...formas("dever"), "ia", "iam", "iria", "iriam", "vou", "vai", "vamos", "vão"]);
  var POSSIVEL = /* @__PURE__ */ new Set([...formas("poder")]);
  var HABITO_VERBO = /* @__PURE__ */ new Set([...formas("costumar")]);
  var COMECO = /* @__PURE__ */ new Set([...formas("começar"), ...formas("passar"), ...formas("voltar")]);
  var RE_IMINENTE = u(/\b(prestes a|a ponto de|quase)\s+$/i);
  var RE_HABITO = u(/\b(todo dia|todos os dias|toda manhã|todas as manhãs|toda noite|todas as noites|toda vez|sempre que|sempre|costumava|costumavam|frequentemente|às vezes|de vez em quando|habitualmente)\b/i);
  var RE_SE = u(/(^|[,;]\s*)(se|caso)\s/i);
  var RE_ANTES = u(/\b(anos atrás|meses atrás|dias atrás|tempos atrás|há (muito tempo|anos|meses|dias|séculos)|naquela época|quando (era|eram) (criança|jovem|pequeno|pequena)|outrora|antigamente|no passado|anos antes|dias antes|antes disso)\b/i);
  var RE_DEPOIS = u(/\b(anos depois|meses depois|dias depois|no futuro|mais tarde ele saberia|um dia ele|um dia ela)\b/i);
  var RE_QUANDO = u(/\b((na|naquela|nesta|nessa|numa|à|a|ao|pela|de|uma) (manhã|tarde|noite|madrugada|hora|semana|primavera|verão|outono|inverno)( seguinte)?|ao (amanhecer|anoitecer|entardecer|meio-dia|pôr do sol|nascer do sol)|(um|uma|dois|duas|três|quatro|cinco|seis|sete|oito|nove|dez|vinte|cem|alguns|algumas|poucos|poucas|muitos|muitas) (segundos?|minutos?|horas?|dias?|semanas?|meses|anos?|séculos?) (depois|antes|mais tarde|atrás|se passaram|haviam se passado)|(no dia|na noite|na manhã) seguinte|no dia (de|do|da|em que)|naquele (dia|instante|momento|ano)|naquela (época|hora)|de repente|subitamente|então|em seguida|logo depois|logo após|depois|antes|enquanto|ontem|hoje|amanhã|agora|anteontem|nesse instante|neste instante|no mesmo instante|ao mesmo tempo|finalmente|por fim|mais tarde|horas depois|dias depois|anos depois|anos atrás|há (muito tempo|anos|séculos))\b/i);
  var RE_CAUSA_ANTES = u(/^\s*(por isso|por causa disso|então|assim|portanto|logo|consequentemente|como resultado|graças a isso|com isso|foi aí que|foi então que|e então)\b/i);
  var RE_PORQUE = u(/\b(porque|pois|já que|uma vez que|visto que|por causa d[eoa]s?)\b/i);
  var RE_PARA = u(/\b(para|pra) (que )?$/i);
  var RE_FEZ = u(/\b(fez com que|fazendo com que|o que fez|o que obrigou|levou a|provocou|causou)\b/i);
  var REG = { ar: ["ariam", "aram", "avam", "asse", "assem"], er: ["eriam", "eram", "iam", "esse", "essem"], ir: ["iriam", "iram", "iam", "isse", "issem"] };
  var IDX3 = null;
  function indice4() {
    if (IDX3) return IDX3;
    const verbo = /* @__PURE__ */ new Map();
    for (const [tipo, t] of Object.entries(TIPOS_EVENTO)) {
      for (const [sub, s] of Object.entries(t.subtipos)) {
        for (const lema of lista4(s.v)) {
          const l = lema.replace(/-se$/, "");
          const m = l.match(/^(.*)(ar|er|ir)$/);
          const extra = m ? REG[m[2]].map((x) => m[1] + x) : [];
          for (const f of [...formas(lema), ...extra]) {
            if (f.length < 3) continue;
            if (!verbo.has(f)) verbo.set(f, { chave: `${tipo}.${sub}`, lema: lema.replace(/-se$/, "") });
          }
        }
      }
    }
    IDX3 = { verbo };
    return IDX3;
  }
  function tokens2(texto) {
    const out = [];
    const re = /[A-Za-zÀ-ÿ]+(?:['’-][A-Za-zÀ-ÿ]+)*/g;
    let m;
    while (m = re.exec(texto)) out.push({ t: m[0], w: m[0].toLowerCase(), ini: m.index, fim: m.index + m[0].length });
    return out;
  }
  function trechosDeFala(texto, tipo) {
    const out = [];
    for (const m of texto.matchAll(/[“"«]([^”"»]*)[”"»]/g)) out.push([m.index, m.index + m[0].length]);
    if (tipo === "dialogo" && /^\s*[—–-]/.test(texto)) {
      const partes = [...texto.matchAll(/\s*[—–]\s*/g)].map((m) => m.index);
      partes.push(texto.length);
      for (let k = 0; k < partes.length - 1; k += 2) out.push([partes[k], partes[k + 1]]);
    }
    return out;
  }
  var PRON = { ele: "m", ela: "f", eles: "m", elas: "f" };
  function extrairEventos(frases, ident, mundo2, narrador) {
    const I = indice4();
    const eventos = [];
    const genero = ident.genero || /* @__PURE__ */ new Map();
    let lugarDaCena = null;
    let cena = 0;
    let ultimoAgente = null;
    let ultimoNomeado = null;
    let ultimoPorGenero = { m: null, f: null };
    const posicoes = /* @__PURE__ */ new Map();
    const historicoPos = [];
    frases.forEach((f, iF) => {
      if (f.tipo === "quebra" || f.tipo === "titulo") {
        cena++;
        lugarDaCena = null;
        ultimoAgente = null;
        return;
      }
      const texto = f.texto;
      const toks = tokens2(texto);
      const ments = (mundo2 ? mundo2.mencoesPorFrase[iF] : []).map((m) => ({ ...m, a: m.ini - f.inicio, b: m.fim - f.inicio }));
      const falas = trechosDeFala(texto, f.tipo);
      const naFala = (pos) => falas.some(([a, b]) => pos >= a && pos < b);
      const lugarNaFrase = ments.find((m) => m.categoria === "lugar" && !PARTE.has(m.nome) && !naFala(m.a));
      if (lugarNaFrase) lugarDaCena = lugarNaFrase.nome;
      const quandoM = texto.match(RE_QUANDO);
      const quando = quandoM && !naFala(quandoM.index) ? quandoM[0].toLowerCase() : null;
      const habito = RE_HABITO.test(texto);
      const antesTxt = RE_ANTES.test(texto);
      const depoisTxt = RE_DEPOIS.test(texto);
      const dentroLembranca = f.funcoes && f.funcoes.expor && f.funcoes.expor.ativo && f.funcoes.expor.subtipo === "antecedente";
      const daFrase = [];
      for (let k = 0; k < toks.length; k++) {
        const { t, w, ini } = toks[k];
        if (/^[A-ZÀ-Ý]/.test(t) && k > 0) continue;
        const b = semCliticos(w);
        if (NAO_EVENTO.has(b)) continue;
        let hit = I.verbo.get(w) || I.verbo.get(b);
        if (!hit && lexicoCarregado() && b.length > 3 && !/^[A-ZÀ-Ý]/.test(t)) {
          const a = analisarPalavra(b);
          const ch = a && a.codigo === "V" && !a.inferido && a.flexao === "conjugado" && SENTIDO_PARA_EVENTO[a.sentido];
          if (ch && !/(ado|ada|ados|adas|ido|ida|idos|idas)$/.test(b)) hit = { chave: ch, lema: a.lema, lexico: true };
        }
        if (!hit) continue;
        const ant = toks[k - 1]?.w || "";
        if (DET2.has(ant)) {
          const clitico = /^(o|a|os|as)$/.test(ant) && toks[k - 2] && /^(ele|ela|eu|você|nós|eles|elas|não|nunca|já|se|que|[A-ZÀ-Ý])/.test(toks[k - 2].t);
          if (!clitico) continue;
        }
        const aux = toks[k - 1] && /^(tinha|tinham|havia|haviam|tivera|houvera)$/.test(ant);
        const tempo = aux ? "mais_que_perfeito" : tempoDe(b);
        const forma = /(ndo)$/.test(b) ? "gerundio" : /(ar|er|ir|or)$/.test(b) ? "infinitivo" : "finito";
        const janela = toks.slice(Math.max(0, k - 3), k).map((x) => x.w);
        let modo = "aconteceu";
        const ninguem = janela.some((x) => x === "ninguém" || x === "nada" || x === "nenhum" || x === "nenhuma");
        if (ninguem || janela.some((x) => NEGA.has(x))) modo = "negado";
        else if (janela.some((x) => TENTATIVA.has(x))) modo = "tentado";
        else if (RE_IMINENTE.test(texto.slice(0, ini))) modo = "iminente";
        else if (janela.some((x) => INTENCAO.has(x)) || RE_PARA.test(texto.slice(Math.max(0, ini - 12), ini))) modo = "planejado";
        else if (janela.some((x) => POSSIVEL.has(x)) || tempo === "futuro_pret" || /(asse|esse|isse|assem|essem|issem)$/.test(b) || RE_SE.test(texto.slice(0, ini).split(/[.;]/).pop())) modo = "possível";
        if (forma === "infinitivo" && modo === "aconteceu") {
          if (!janela.some((x) => COMECO.has(x))) modo = "planejado";
        }
        if (forma === "gerundio" && modo === "aconteceu" && daFrase.length) continue;
        const frequencia = habito || janela.some((x) => HABITO_VERBO.has(x)) || tempo === "imperfeito" && RE_HABITO.test(texto) ? "habitual" : "singular";
        let ordem = "agora";
        if (tempo === "mais_que_perfeito" || antesTxt || dentroLembranca) ordem = "antes";
        else if (depoisTxt || tempo === "futuro_pret" && /\b(mais tarde|um dia|anos depois)\b/i.test(texto)) ordem = "depois";
        const antesDoVerbo = ments.filter((m) => m.b <= ini && ["personagem", "criatura"].includes(m.categoria));
        let agente = null;
        const ultimaAntes = antesDoVerbo[antesDoVerbo.length - 1];
        if (ultimaAntes) {
          const antMen = texto.slice(Math.max(0, ultimaAntes.a - 6), ultimaAntes.a).toLowerCase();
          if (!/\b(para|pra|com|de|a|ao|contra|sobre|sem)\s*$/.test(antMen) || antesDoVerbo.length === 1) agente = ultimaAntes.nome;
        }
        const pronAntes = toks.slice(0, k).reverse().find((x) => PRON[x.w] || x.w === "eu" || x.w === "nós");
        if (pronAntes && (!ultimaAntes || pronAntes.ini > ultimaAntes.a)) {
          if (pronAntes.w === "eu" || pronAntes.w === "nós") agente = narrador.pessoa === 1 ? "narrador" : agente;
          else agente = ultimoPorGenero[PRON[pronAntes.w]] || (ultimoNomeado && (!genero.get(ultimoNomeado) || genero.get(ultimoNomeado) === PRON[pronAntes.w]) ? ultimoNomeado : agente);
        }
        const semSujeito = !antesDoVerbo.length && !pronAntes;
        if (narrador.pessoa === 1 && semSujeito && (/(ei|amos|emos|imos)$/.test(b) || /o$/.test(b) && !tempo && b.length > 3 || /i$/.test(b) && tempo === "perfeito")) agente = "narrador";
        const indef = toks.slice(Math.max(0, k - 2), k).reverse().find((x) => /^(todos|todas|alguém|ambos|ambas|eles|elas)$/.test(x.w));
        if (indef && !(pronAntes && pronAntes.ini > indef.ini) && !(ultimaAntes && ultimaAntes.a > indef.ini)) agente = PRON[indef.w] ? agente || indef.w : indef.w;
        if (ninguem) agente = null;
        else if (!agente && hit.chave.startsWith("mundo.")) agente = null;
        else if (!agente) agente = ultimoAgente;
        const resto = texto.slice(toks[k].fim);
        const corte = resto.search(/[,;.!?]\s|\s(e|mas|enquanto|quando|porque)\s/);
        const limite = toks[k].fim + (corte < 0 ? resto.length : corte);
        const depois = ments.filter((m) => m.a >= toks[k].fim && m.a < limite + 20 && m.nome !== agente && m.categoria !== "tempo");
        const comX = (m) => /\b(com|usando|empunhando)\s+(o|a|os|as|um|uma|seu|sua)?\s*$/i.test(texto.slice(Math.max(0, m.a - 20), m.a));
        const dono = (m) => /\b(d[oa]s?|de)\s*$/i.test(texto.slice(Math.max(0, m.a - 5), m.a));
        const alvo = depois.find((m) => ["personagem", "criatura"].includes(m.categoria) && !comX(m) && !dono(m)) || depois.find((m) => ["objeto", "grupo", "poder"].includes(m.categoria) && !comX(m)) || depois.find((m) => m.categoria === "corpo" && !comX(m));
        const instr = depois.find((m) => ["objeto", "poder", "corpo"].includes(m.categoria) && comX(m));
        const lugarAlvo = depois.find((m) => m.categoria === "lugar" && !PARTE.has(m.nome));
        const relatado = naFala(ini);
        const [tipo, sub] = hit.chave.split(".");
        const ev = {
          id: eventos.length,
          frase: iF,
          cena,
          ini: f.inicio + ini,
          fim: f.inicio + toks[k].fim,
          verbo: aux ? `${toks[k - 1].t} ${t}` : t,
          lema: hit.lema,
          tipo,
          subtipo: sub,
          agente: relatado ? null : agente,
          alvo: alvo ? alvo.nome : null,
          alvoCategoria: alvo ? alvo.categoria : null,
          instrumento: instr ? instr.nome : null,
          lugar: lugarAlvo ? lugarAlvo.nome : lugarDaCena,
          quando,
          ordem,
          modo,
          frequencia,
          relatado,
          nominal: false,
          ...hit.lexico ? { origem: "léxico" } : {},
          nucleo: false,
          causas: [],
          efeitos: []
        };
        daFrase.push(ev);
        if (!relatado && agente && modo === "aconteceu") {
          ultimoAgente = agente;
          const g = genero.get(agente);
          if (g) ultimoPorGenero[g] = agente;
        }
        if (!relatado && modo === "aconteceu" && ordem === "agora" && agente && tipo === "movimento") {
          const onde2 = sub === "partida" ? null : lugarAlvo ? lugarAlvo.nome : null;
          if (onde2 || sub === "partida") {
            posicoes.set(agente, onde2 || "(saiu)");
            historicoPos.push({ frase: iF, quem: agente, onde: onde2 || "(saiu)" });
          }
        }
      }
      for (const m of ments) {
        if (m.categoria !== "evento") continue;
        const ch = NOMINAL[m.subtipo] || "mundo.ocorrencia";
        const [tipo, sub] = ch.split(".");
        daFrase.push({
          id: -1,
          frase: iF,
          cena,
          ini: m.ini,
          fim: m.fim,
          verbo: m.nome,
          lema: m.nome,
          tipo,
          subtipo: sub,
          agente: null,
          alvo: null,
          alvoCategoria: null,
          instrumento: null,
          lugar: lugarDaCena,
          quando,
          ordem: antesTxt || dentroLembranca ? "antes" : "agora",
          modo: "aconteceu",
          frequencia: habito ? "habitual" : "singular",
          relatado: naFala(m.a),
          nominal: true,
          nucleo: false,
          causas: [],
          efeitos: [],
          evento: m.subtipo
        });
      }
      for (const m of ments) if (m.categoria === "personagem" && m.subtipo === "nomeado" && !naFala(m.a)) {
        const g = genero.get(m.nome);
        if (g) ultimoPorGenero[g] = m.nome;
      }
      for (const m of ments) if (m.categoria === "personagem" && m.subtipo === "nomeado" && !naFala(m.a)) ultimoNomeado = m.nome;
      const primeiroNome = ments.find((m) => m.categoria === "personagem" && !naFala(m.a));
      if (primeiroNome && f.tipo === "narracao") ultimoAgente = primeiroNome.nome;
      daFrase.sort((a, b) => a.ini - b.ini);
      const pq = texto.match(RE_PORQUE);
      if (pq) {
        const corte = f.inicio + pq.index;
        const efeito = daFrase.filter((e) => e.ini < corte).pop();
        const causa = daFrase.find((e) => e.ini > corte);
        if (efeito && causa) {
          causa._efeito = efeito;
        }
      }
      const fez = texto.match(RE_FEZ);
      if (fez) {
        const corte = f.inicio + fez.index;
        const causa = daFrase.filter((e) => e.ini < corte).pop();
        const efeito = daFrase.find((e) => e.ini > corte);
        if (efeito && causa) causa._efeito = efeito;
      }
      if (RE_CAUSA_ANTES.test(texto) && daFrase.length && eventos.length) {
        let pf = iF - 1;
        while (pf >= 0 && frases[pf].tipo === "dialogo") pf--;
        const anterior = [...eventos].reverse().find((e) => e.frase === pf && !e.relatado);
        if (anterior && /^\s*(por isso|por causa disso|portanto|consequentemente|como resultado|graças a isso|com isso|foi aí que|foi então que)/i.test(texto)) anterior._efeito = daFrase[0];
      }
      for (const e of daFrase) {
        e.id = eventos.length;
        eventos.push(e);
      }
    });
    for (const e of eventos) {
      if (e._efeito) {
        e.efeitos.push(e._efeito.id);
        e._efeito.causas.push(e.id);
        delete e._efeito;
      }
    }
    if (relacoesCarregadas()) {
      for (let x = 0; x < eventos.length; x++) {
        const a = eventos[x];
        if (a.nominal || a.relatado || a.modo !== "aconteceu") continue;
        const rel = relacoesDe(a.lema);
        const alvo = /* @__PURE__ */ new Set([...rel && rel.C || [], ...CAUSA[a.lema] || []]);
        if (!alvo.size) continue;
        for (let y = x + 1; y < eventos.length; y++) {
          const b = eventos[y];
          if (b.cena !== a.cena || b.frase - a.frase > 3) break;
          const liga = !b.nominal && (alvo.has(b.lema) || ((relacoesDe(b.lema) || {}).S || []).some((x2) => alvo.has(x2)));
          if (liga && !a.efeitos.includes(b.id)) {
            a.efeitos.push(b.id);
            b.causas.push(a.id);
            b.causaPorSentido = true;
          }
        }
      }
    }
    for (const e of eventos) {
      const f = frases[e.frase];
      const gancho = f.funcoes && f.funcoes.estruturar && f.funcoes.estruturar.ativo && /gancho|ruptura/.test(f.funcoes.estruturar.subtipo || "");
      e.nucleo = e.modo === "aconteceu" && !e.relatado && e.frequencia === "singular" && (NUCLEO.has(`${e.tipo}.${e.subtipo}`) || e.nominal || gancho || e.causas.length > 0 || e.efeitos.length > 0);
    }
    const cenas2 = [];
    for (const e of eventos) {
      let c = cenas2[e.cena];
      if (!c) c = cenas2[e.cena] = { cena: e.cena, primeira: e.frase, ultima: e.frase, lugares: /* @__PURE__ */ new Map(), quando: null, agentes: /* @__PURE__ */ new Map(), total: 0, nucleos: [], tipos: {} };
      c.ultima = e.frase;
      c.total++;
      if (e.lugar) c.lugares.set(e.lugar, (c.lugares.get(e.lugar) || 0) + 1);
      if (!c.quando && e.quando) c.quando = e.quando;
      if (e.agente && !e.relatado) c.agentes.set(e.agente, (c.agentes.get(e.agente) || 0) + 1);
      if (e.nucleo) c.nucleos.push(e.id);
      c.tipos[e.tipo] = (c.tipos[e.tipo] || 0) + 1;
    }
    const resumoCenas = cenas2.filter(Boolean).map((c) => ({
      cena: c.cena,
      primeira: c.primeira,
      ultima: c.ultima,
      total: c.total,
      quando: c.quando,
      lugar: [...c.lugares.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] || null,
      agentes: [...c.agentes.entries()].sort((a, b) => b[1] - a[1]).map(([n]) => n).slice(0, 5),
      nucleos: c.nucleos,
      tipos: c.tipos
    }));
    const peso = { antes: 0, agora: 1, depois: 2 };
    const linhaDoTempo = eventos.filter((e) => e.modo === "aconteceu" && !e.relatado && (e.nucleo || e.nominal)).map((e) => e.id).sort((a, b) => peso[eventos[a].ordem] - peso[eventos[b].ordem] || a - b);
    const porTipo = {};
    for (const e of eventos) porTipo[e.tipo] = (porTipo[e.tipo] || 0) + 1;
    const anacronias = eventos.filter((e) => e.ordem !== "agora" && !e.relatado).length;
    return {
      eventos,
      porTipo,
      cenas: resumoCenas,
      linhaDoTempo,
      posicoes: Object.fromEntries(posicoes),
      movimentos: historicoPos,
      estatisticas: {
        total: eventos.length,
        nucleos: eventos.filter((e) => e.nucleo).length,
        relatados: eventos.filter((e) => e.relatado).length,
        negados: eventos.filter((e) => e.modo === "negado").length,
        possiveis: eventos.filter((e) => ["possível", "planejado", "tentado", "iminente"].includes(e.modo)).length,
        habituais: eventos.filter((e) => e.frequencia === "habitual").length,
        anacronias,
        causais: eventos.filter((e) => e.efeitos.length).length
      }
    };
  }
  function descreverEvento(e) {
    const partes = [];
    if (e.agente) partes.push(e.agente === "narrador" ? "eu" : e.agente);
    partes.push(e.verbo);
    if (e.alvo) partes.push(e.alvo);
    let s = partes.join(" ");
    const extra = [];
    if (e.lugar) extra.push(e.lugar);
    if (e.quando) extra.push(e.quando);
    if (extra.length) s += " · " + extra.join(" · ");
    return s;
  }

  // engine/src/registro.js
  function criarRegistro() {
    const detectores = /* @__PURE__ */ new Map();
    return {
      registrar(nome, detectar) {
        if (typeof detectar !== "function") throw new TypeError(`Detector "${nome}" precisa ser uma função`);
        detectores.set(nome, detectar);
        return this;
      },
      remover(nome) {
        detectores.delete(nome);
        return this;
      },
      nomes() {
        return [...detectores.keys()];
      },
      executar(frase, pre, ctx) {
        const out = {};
        for (const [nome, detectar] of detectores) {
          const r = detectar(frase, pre, ctx) || {};
          out[nome] = { pistas: [], ...r, score: limitar(r.score ?? 0) };
        }
        return out;
      }
    };
  }
  function limitar(x) {
    if (!Number.isFinite(x)) return 0;
    return Math.max(0, Math.min(1, x));
  }
  function pontuar(sinais) {
    let soma = 0;
    const pistas = [];
    for (const [peso, pista] of sinais) {
      if (peso > 0) {
        soma += peso;
        pistas.push(pista);
      } else if (peso < 0) {
        soma += peso;
      }
    }
    return { score: soma <= 0 ? 0 : 1 - Math.exp(-soma), pistas };
  }

  // engine/src/detectores/index.js
  var conta = (lista5, conjunto) => lista5.reduce((n, w) => n + (conjunto.has(w) ? 1 : 0), 0);
  function representar(frase, pre) {
    if (frase.tipo === "quebra" || frase.tipo === "titulo") return { score: 0, pistas: [] };
    const { tempos, minus, palavras: palavras3 } = pre;
    const verbosFala = conta(minus, FALA);
    const estados = conta(minus, ESTADO);
    const mente = conta(minus, MENTE);
    const acao = Math.max(0, tempos.perfeito - verbosFala - mente);
    return pontuar([
      [frase.tipo === "dialogo" ? 1.4 : 0, "fala de personagem"],
      [verbosFala ? 0.8 : 0, "verbo de fala"],
      [acao * 0.55, "verbo de ação no perfeito"],
      [pre.curta && acao ? 0.3 : 0, "frase curta de ação"],
      [-0.25 * estados, ""],
      [-0.3 * tempos.mais_que_perfeito, ""],
      [palavras3.length > 35 ? -0.3 : 0, ""]
    ]);
  }
  function expor(frase, pre) {
    if (frase.tipo === "dialogo" || frase.tipo === "quebra" || frase.tipo === "titulo") return { score: 0, pistas: [] };
    const sinais = EXPOSICAO.map((re, i) => [
      re.test(frase.texto) ? [0.7, 0.45, 0.8, 0.4, 0.9, 0.45][i] : 0,
      ["marca de passado anterior", "explicação causal", "regra ou funcionamento", "generalização", "mais-que-perfeito composto", "fonte da informação"][i]
    ]);
    sinais[3][0] = sinais[3][0] ? 0.45 : 0;
    sinais.push([pre.tempos.mais_que_perfeito * 0.6, "mais-que-perfeito simples"]);
    sinais.push([pre.palavras.length > 25 ? 0.15 : 0, "frase longa"]);
    return pontuar(sinais);
  }
  function enunciar(frase, pre, ctx) {
    if (frase.tipo === "quebra" || frase.tipo === "titulo" || frase.tipo === "dialogo") return { score: 0, pistas: [] };
    const presenteDoNarrador = u(/\b(conto|lembro|confesso|admito|sei|acho|digo|penso|imagino|confesso)\b/i).test(frase.texto) && pre.primeiraPessoa > 0;
    return pontuar([
      [ENUNCIACAO[0].test(frase.texto) ? 1.4 : 0, "fala com o leitor"],
      [ENUNCIACAO[1].test(frase.texto) ? 1 : 0, "comentário sobre a própria narração"],
      [ENUNCIACAO[2].test(frase.texto) ? 0.8 : 0, '"você" do leitor'],
      [presenteDoNarrador ? 0.7 : 0, "presente da narração em 1ª pessoa"],
      [ctx.narrador.pessoa === 1 && pre.primeiraPessoa > 0 ? 0.2 : 0, "narrador em 1ª pessoa"]
    ]);
  }
  function descrever2(frase, pre) {
    if (frase.tipo === "dialogo" || frase.tipo === "quebra" || frase.tipo === "titulo") return { score: 0, pistas: [] };
    const { minus, tempos } = pre;
    const sensorial = conta(minus, SENSORIAL);
    const espacial = ESPACIAL.test(frase.texto);
    const estados = Math.max(0, conta(minus, ESTADO) - (EXPOSICAO[4].test(frase.texto) ? 1 : 0));
    const concreto = sensorial > 0 || espacial;
    const imperfeitoAcao = Math.max(0, tempos.imperfeito - estados);
    return pontuar([
      [estados * (concreto ? 0.5 : 0.15), "verbo de estado"],
      [imperfeitoAcao * 0.35, "imperfeito durativo"],
      [Math.min(sensorial, 4) * 0.3, "palavra sensorial"],
      [espacial ? 0.45 : 0, "posição no espaço"],
      [pre.pergunta || pre.exclamacao ? -0.6 : 0, ""],
      [u(/\bcomo (um|uma|se)\b/i).test(frase.texto) ? 0.35 : 0, "comparação"],
      [-0.35 * Math.max(0, tempos.perfeito - 1), ""],
      [-0.4 * conta(minus, MENTE), ""]
    ]);
  }
  function interiorizar(frase, pre, ctx) {
    if (frase.tipo === "quebra" || frase.tipo === "titulo") return { score: 0, pistas: [], quem: null, modo: null };
    const { minus, tempos } = pre;
    const mente = conta(minus, MENTE);
    const emocao = conta(minus, EMOCOES);
    const texto = frase.texto;
    const citado = mente > 0 && (frase.fala > 0.3 || /["“«*_]/.test(texto) || frase.italicos?.length) || u(/\b(pensou|perguntou-se|disse a si mesm[oa]|murmurou para si)\b/i).test(texto) && frase.tipo === "dialogo";
    const narracao = frase.tipo === "narracao";
    const pergExcl = narracao && (pre.pergunta || pre.exclamacao);
    const interj = narracao && INTERJEICOES.test(texto);
    const deitico = narracao && DEITICOS.test(texto) && tempos.imperfeito + tempos.perfeito + tempos.futuro_pret > 0;
    const semVerbo = tempos.perfeito + tempos.imperfeito + tempos.mais_que_perfeito + tempos.futuro_pret === 0;
    const fragmento = narracao && pre.palavras.length <= 5 && tempos.perfeito === 0 && !ESTADO_INICIAL.test(texto) && (semVerbo || pre.palavras.length <= 3) && (ctx.focoAtual || semVerbo && pre.palavras.length <= 3 && ctx.ultimoNome);
    const tagFinal = narracao && /,\s*(claro|óbvio|né|lógico|pelo visto|aparentemente)[.!?]?$/i.test(texto);
    const livre = pergExcl || interj || tagFinal || deitico && (mente || tempos.futuro_pret || pre.curta) || fragmento;
    const psico = mente > 0 || emocao > 0;
    const r = pontuar([
      [citado ? 1.3 : 0, "pensamento citado"],
      [pergExcl ? 0.9 : 0, "pergunta/exclamação na narração"],
      [interj ? 0.9 : 0, "interjeição na narração"],
      [tagFinal ? 0.9 : 0, 'comentário colado ao pensamento ("…, claro.")'],
      [deitico && livre ? 0.6 : 0, "agora/aqui com verbo no passado"],
      [fragmento && livre ? 0.6 : 0, "fragmento de pensamento"],
      [tempos.futuro_pret && narracao ? 0.35 : 0, "futuro do pretérito"],
      [mente * 0.75, "verbo de pensamento ou memória"],
      [emocao * 0.45, "emoção nomeada"],
      [frase.tipo === "dialogo" && !citado ? -1 : 0, ""]
    ]);
    const modo = r.score < 0.2 ? null : citado ? 3 : livre ? 2 : psico ? 1 : 2;
    let quem = null;
    if (r.score >= 0.2) {
      const iMente = minus.findIndex((w) => MENTE.has(w) || EMOCOES.has(w));
      const nomes = pre.nomes;
      if (nomes.length && iMente >= 0) {
        const antes = nomes.filter((n) => n.pos < iMente);
        quem = (antes.length ? antes[antes.length - 1] : nomes[0]).nome;
      } else if (nomes.length === 1 && psico) {
        quem = nomes[0].nome;
      }
      if (!quem && ctx.narrador.pessoa === 1 && pre.primeiraPessoa > 0) quem = "narrador";
      const pron = minus.slice(0, 3).find((w) => w === "ele" || w === "ela");
      if (!quem && pron && ctx.resolverPronome) quem = ctx.resolverPronome(pron);
      if (!quem) quem = ctx.focoAtual || ctx.ultimaMente || ctx.ultimoNome || null;
    }
    return { ...r, quem, modo };
  }
  var ESTADO_INICIAL = u(/^(era|estava|havia|tinha)\b/i);
  function estruturar(frase, pre, ctx) {
    if (frase.tipo === "quebra") return { score: 0.95, pistas: ["quebra de cena"], marca: "quebra" };
    if (frase.tipo === "titulo") return { score: 0.9, pistas: ["título ou cabeçalho"], marca: "titulo" };
    const t = frase.texto;
    const inicioTempo = ESTRUTURA_INICIO[0].test(t) || ESTRUTURA_INICIO[1].test(t);
    const analepse = u(/\b(anos antes|dias antes|lembrou-se de quando|naquele tempo|tempos atrás|anos atrás)\b/i).test(t);
    const prolepse = u(/\b(mais tarde ele|anos depois ela|ele ainda não sabia|ela ainda não sabia|só (descobriria|saberia|entenderia))\b/i).test(t);
    const primeiraDoParagrafo = ctx.anterior && ctx.anterior.paragrafo !== frase.paragrafo;
    const r = pontuar([
      [inicioTempo ? 1.3 : 0, "transição de tempo ou lugar"],
      [ESTRUTURA_INICIO[2].test(t) && primeiraDoParagrafo ? 0.35 : 0, "conector de sequência"],
      [analepse ? 0.9 : 0, "volta ao passado (analepse)"],
      [prolepse ? 1 : 0, "antecipação (prolepse)"],
      [ctx.depoisDeQuebra ? 0.25 : 0, "abre cena nova"]
    ]);
    return { ...r, marca: analepse ? "analepse" : prolepse ? "prolepse" : inicioTempo ? "transicao" : null };
  }
  function focalizar(frase, pre, ctx) {
    if (frase.tipo === "quebra") return { score: 0, pistas: [], quem: null, marcado: false };
    if (frase.tipo === "titulo") {
      for (const re of POV_CABECALHO) {
        const m = frase.texto.match(re);
        if (m) {
          const nome = ctx.personagens.get(m[1].toLowerCase()) || m[1];
          return { score: 1, pistas: ["cabeçalho de ponto de vista"], quem: nome, marcado: true };
        }
      }
      return { score: 0, pistas: [], quem: null, marcado: false };
    }
    if (frase.tipo === "dialogo") return { score: 0, pistas: [], quem: null, marcado: false };
    const { minus, nomes } = pre;
    const iPerc = minus.findIndex((w) => PERCEPCAO.has(w));
    let quem = null;
    const pistas = [];
    let soma = 0;
    if (iPerc >= 0) {
      const antes = nomes.filter((n) => n.pos < iPerc && iPerc - n.pos <= 6);
      if (antes.length) {
        quem = antes[antes.length - 1].nome;
        soma += 1.2;
        pistas.push(`percepção atribuída a ${quem}`);
      } else if (pre.primeiraPessoa > 0 && ctx.narrador.pessoa === 1) {
        quem = "narrador";
        soma += 0.9;
        pistas.push("percepção do narrador em 1ª pessoa");
      } else if (minus.slice(Math.max(0, iPerc - 3), iPerc).some((w) => PRONOMES_3P.has(w))) {
        const pron = minus.slice(Math.max(0, iPerc - 3), iPerc).find((w) => PRONOMES_3P.has(w));
        quem = ctx.resolverPronome && ctx.resolverPronome(pron) || ctx.focoAtual || ctx.ultimoNome || null;
        soma += quem ? 0.7 : 0.4;
        pistas.push("percepção com pronome");
      }
    }
    if (u(/\bdo ponto de vista de\b|\bpelos olhos de\b/i).test(frase.texto)) {
      const n = nomes[nomes.length - 1];
      if (n) {
        quem = n.nome;
        soma += 1.5;
        pistas.push("marca explícita de ponto de vista");
      }
    }
    if (!quem && ctx.depoisDeQuebra && nomes.length && nomes[0].pos <= 1) {
      quem = nomes[0].nome;
      soma += 0.4;
      pistas.push("personagem abre a cena");
    }
    const score = soma <= 0 ? 0 : 1 - Math.exp(-soma);
    return { score, pistas, quem, marcado: Boolean(quem) };
  }
  function avaliar(frase, pre) {
    if (frase.tipo === "quebra" || frase.tipo === "titulo" || frase.tipo === "dialogo") return { score: 0, pistas: [] };
    let semCitacao = frase.texto.replace(/\*[^*]+\*|_[^_]+_|"[^"]*"|“[^”]*”|«[^»]*»/g, " ");
    for (const t of frase.italicos || []) semCitacao = semCitacao.replace(t, " ");
    const minus = semCitacao.toLowerCase().match(/[a-zà-ÿ]+/g) || [];
    const n = conta(minus, AVALIATIVOS);
    return pontuar([
      [n * 0.75, "palavra de juízo"],
      [MODALIZADORES.test(semCitacao) ? 0.55 : 0, "modalizador"],
      [u(/\b(mais|menos) \w+ (do )?que\b/i).test(frase.texto) ? 0.25 : 0, "comparação de valor"],
      [u(/\b(como sempre|é claro|típico|obviamente)\b/i).test(semCitacao) ? 0.5 : 0, "ironia"],
      [u(/\b(deveria|não deveria|devia ter)\b/i).test(frase.texto) ? 0.45 : 0, "julgamento moral"]
    ]);
  }
  var DETECTORES = { representar, expor, enunciar, descrever: descrever2, interiorizar, estruturar, focalizar, avaliar };

  // engine/src/camadas-dados.js
  var PRIMITIVAS = {
    N1: { sigla: "EST", nome: "Estabelecimento", pergunta: "O que passa a estar constituído e disponível para ser seguido no mundo?", forma: "Havia / existia / vigia [x] em W.", tensao: -0.04, cor: "#868e96" },
    N2: { sigla: "PER", nome: "Perturbação", pergunta: "O que mudou ou foi desestabilizado na configuração do mundo?", forma: "[x] passou do estado σ1 para o estado σ2.", tensao: 0.34, cor: "#e03131" },
    N3: { sigla: "DIR", nome: "Direcionamento", pergunta: "Para onde aponta a trajetória e que estado quer alcançar ou evitar?", forma: "[e] conduziu a trajetória T na direção de [ρ].", tensao: 0.1, cor: "#1971c2" },
    N4: { sigla: "OPO", nome: "Oposição", pergunta: "O que resiste, bloqueia ou torna incompatível a trajetória ativa?", forma: "[x] instituiu resistência contra a trajetória [T].", tensao: 0.28, cor: "#c2255c" },
    N5: { sigla: "REV", nome: "Revelação", pergunta: "Quem passou a saber o quê, ou que erro foi corrigido em K?", forma: "A informação [I] tornou-se conhecida para o agente em K.", tensao: 0.12, cor: "#2f9e44" },
    N6: { sigla: "SEL", nome: "Seleção", pergunta: "Que alternativas existiam e qual prevaleceu?", forma: "[e] privilegiou a via [αi] e descartou [αj].", tensao: 0.08, cor: "#f08c00" },
    N7: { sigla: "RES", nome: "Resolução", pergunta: "Como a questão aberta teve seu desfecho determinado?", forma: "A questão [Q] recebeu o desfecho [D].", tensao: -0.42, cor: "#0c8599" },
    N8: { sigla: "CON", nome: "Consequência", pergunta: "O que passou a decorrer do acontecimento ou desfecho anterior?", forma: "Em decorrência de [ε], produziu-se [γ].", tensao: -0.08, cor: "#5f3dc4" },
    N9: { sigla: "OFU", nome: "Ofuscação", pergunta: "Que informação válida foi obscurecida, perdida ou degradada em K?", forma: "A informação [I] teve sua clareza degradada em K.", tensao: 0.18, cor: "#495057" },
    N10: { sigla: "BIF", nome: "Bifurcação", pergunta: "Em que novos caminhos a trajetória se dividiu?", forma: "A trajetória [T] bifurcou-se em [T1] e [T2].", tensao: 0.16, cor: "#e8590c" },
    N11: { sigla: "DIS", nome: "Dissolução", pergunta: "Que força, trajetória ou vínculo perdeu intensidade até se extinguir?", forma: "O vetor [x] dissipou-se até perder a vigência.", tensao: -0.24, cor: "#74b816" }
  };
  var ORDEM_N = Object.keys(PRIMITIVAS);
  var FAMILIAS = {
    N1: { nome: "Estabelecimento", funcao: "Fixar estabilidade, vigência e normalidade em W.", papeis: {
      referencia: "Estado de referência",
      condicao: "Condição inicial",
      normalidade: "Normalidade",
      identidade: "Apresentação de identidade",
      status: "Status",
      regra: "Regra de vigência",
      vinculo: "Vínculo relacional",
      regime: "Contexto de regime"
    } },
    N2: { nome: "Perturbação", funcao: "Desestabilizar o estado de referência e impor a necessidade de mudança.", papeis: {
      gatilho: "Gatilho / incidente",
      intrusao: "Intrusão",
      ameaca: "Ameaça / risco",
      perda: "Perda / dano",
      oportunidade: "Oportunidade / desbloqueio",
      ruptura: "Ruptura relacional",
      crise: "Crise / colapso",
      escalacao: "Escalação"
    } },
    N3: { nome: "Direcionamento", funcao: "Orientar e manter o vetor de um agente rumo a um estado pretendido.", papeis: {
      objetivo: "Objetivo / meta",
      intencao: "Intenção",
      plano: "Plano / estratégia",
      busca: "Busca / investigação",
      fuga: "Fuga / afastamento",
      perseguicao: "Perseguição / aproximação",
      travessia: "Travessia",
      correcao: "Correção de curso"
    } },
    N4: { nome: "Oposição", funcao: "Sustentar resistência, limitação ou fricção contra a trajetória ativa.", papeis: {
      obstaculo: "Obstáculo",
      bloqueio: "Impedimento / bloqueio",
      barramento: "Barramento espacial",
      confronto: "Confronto / ataque",
      cerco: "Cerco / coerção",
      sabotagem: "Sabotagem",
      desinformacao: "Desinformação",
      dilema: "Dilema interno"
    } },
    N5: { nome: "Revelação", funcao: "Transformar o conhecimento K de um agente, preenchendo lacunas.", papeis: {
      pista: "Pista / indício",
      descoberta: "Descoberta",
      identificacao: "Identificação",
      decifracao: "Decifração / esclarecimento",
      confirmacao: "Confirmação / verificação",
      desmistificacao: "Desmistificação",
      segredo: "Revelação de segredo"
    } },
    N6: { nome: "Seleção", funcao: "Reduzir as alternativas e determinar qual via prevalece.", papeis: {
      delimitacao: "Delimitação de opções",
      poda: "Poda / eliminação",
      priorizacao: "Priorização",
      comparacao: "Comparação",
      escolha: "Eleição / escolha",
      decisao: "Decisão",
      veto: "Veto / descarte"
    } },
    N7: { nome: "Resolução", funcao: "Determinar o desfecho de uma tensão ou questão aberta.", papeis: {
      sucesso: "Consecução / sucesso",
      fracasso: "Derrota / fracasso",
      resgate: "Resgate bem-sucedido",
      abandono: "Abandono de busca",
      acordo: "Conciliação / acordo",
      impasse: "Permanência de impasse"
    } },
    N8: { nome: "Consequência", funcao: "Propagar as repercussões de um desfecho prévio.", papeis: {
      propagacao: "Propagação de efeito",
      alteracao: "Alteração decorrente",
      custo: "Custo / perda derivada",
      recompensa: "Recompensa",
      punicao: "Punição",
      pendencia: "Novo conflito / pendência"
    } },
    // As três famílias abaixo não estavam na Norma C: completam as primitivas expandidas N9–N11.
    N9: { nome: "Ofuscação", funcao: "Degradar ou obscurecer o conhecimento K, aumentando a incerteza.", papeis: {
      encobrimento: "Encobrimento",
      disfarce: "Disfarce",
      esquecimento: "Esquecimento",
      mentira: "Mentira / desinformação deliberada",
      ruido: "Ruído / confusão",
      apagamento: "Apagamento de registro"
    } },
    N10: { nome: "Bifurcação", funcao: "Abrir dois ou mais caminhos novos a partir de uma trajetória.", papeis: {
      encruzilhada: "Encruzilhada",
      divisao: "Divisão do grupo",
      nova_rota: "Nova rota",
      dilema_aberto: "Dilema aberto",
      multiplas: "Oportunidades múltiplas"
    } },
    N11: { nome: "Dissolução", funcao: "Esvaziar ou dissipar uma força, vínculo ou trajetória sem confronto.", papeis: {
      dissipacao: "Dissipação gradual",
      esvaziamento: "Esvaziamento",
      esquecimento_afetivo: "Esquecimento afetivo",
      extincao: "Extinção de vínculo",
      tregua: "Trégua tácita",
      desistencia: "Desistência gradual"
    } }
  };
  function nomePapel(n, papel) {
    return FAMILIAS[n]?.papeis[papel] || papel;
  }
  var TOTAL_PAPEIS = Object.values(FAMILIAS).reduce((s, f) => s + Object.keys(f.papeis).length, 0);
  var VERBOS_OPERACAO = `
N1.referencia 0.55: existir haver viver morar habitar residir permanecer jazer repousar situar-se localizar-se estender-se manter-se habitar
N1.status 0.5: governar reinar comandar liderar chefiar presidir administrar dirigir
N1.regra 0.55: vigorar valer reger vigir
N1.normalidade 0.45: costumar acostumar-se trabalhar estudar frequentar cultivar
N1.vinculo 0.45: pertencer servir
N2.gatilho 0.6: acontecer ocorrer suceder começar irromper estourar soar disparar eclodir deflagrar
N2.intrusao 0.6: invadir irromper adentrar infiltrar-se surgir aparecer emergir despontar materializar-se assomar
N2.ameaca 0.65: ameaçar intimidar desafiar avisar alertar rondar espreitar ameaçar-se
N2.perda 0.65: rebentar aniquilar dizimar devastar arrasar massacrar exterminar despedaçar estilhaçar esmagar demolir pulverizar trucidar chacinar perder ferir machucar morrer matar assassinar destruir roubar furtar sequestrar raptar arrancar quebrar rachar queimar incendiar envenenar sangrar desmaiar adoecer afogar arruinar danificar estragar despedaçar partir-se ceder romper-se rasgar desabar mutilar decepar
N2.oportunidade 0.5: libertar soltar oferecer destravar desbloquear liberar destrancar
N2.ruptura 0.65: trair abandonar romper separar-se brigar discutir expulsar rejeitar humilhar ofender desprezar renegar desonrar
N2.crise 0.7: desabar ruir desmoronar colapsar explodir inundar afundar implodir tremer naufragar alagar transbordar
N2.escalacao 0.55: piorar agravar intensificar aumentar redobrar alastrar-se espalhar-se multiplicar-se recrudescer
N3.objetivo 0.5: querer precisar desejar almejar visar ansiar cobiçar
N3.intencao 0.55: pretender tencionar intentar propor-se
N3.plano 0.6: planejar tramar arquitetar conspirar preparar organizar calcular traçar armar maquinar
N3.busca 0.6: procurar buscar investigar vasculhar rastrear examinar interrogar inspecionar explorar pesquisar sondar averiguar esquadrinhar
N3.fuga 0.62: escapulir debandar fugir escapar evadir-se esconder-se afastar-se recuar retirar-se esquivar-se evitar safar-se
N3.perseguicao 0.6: perseguir seguir caçar aproximar-se acompanhar acossar
N3.travessia 0.45: atravessar cruzar viajar percorrer navegar cavalgar marchar avançar dirigir-se rumar partir caminhar correr subir descer escalar voar nadar
N3.correcao 0.5: desviar retornar voltar reconsiderar reajustar corrigir regressar
N4.obstaculo 0.62: opor-se impedir dificultar atrapalhar emperrar travar atrasar estorvar
N4.bloqueio 0.62: bloquear barrar deter conter vedar interditar proibir negar recusar segurar
N4.barramento 0.6: trancar fechar murar obstruir entupir cercar-se
N4.confronto 0.62: emboscar assaltar acometer arremeter atacar golpear lutar enfrentar confrontar combater duelar investir socar chutar esfaquear apunhalar atirar agredir esmurrar
N4.cerco 0.62: cercar encurralar sitiar coagir forçar obrigar chantagear pressionar prender capturar aprisionar acuar
N4.sabotagem 0.65: sabotar adulterar minar
N4.desinformacao 0.5: despistar iludir ludibriar
N4.dilema 0.55: hesitar vacilar relutar titubear
N5.descoberta 0.65: descobrir encontrar achar flagrar deparar-se
N5.pista 0.5: notar reparar observar farejar mostrar
N5.identificacao 0.62: reconhecer identificar
N5.decifracao 0.6: decifrar desvendar entender compreender traduzir esclarecer solucionar deduzir concluir perceber
N5.confirmacao 0.6: confirmar verificar comprovar constatar atestar
N5.desmistificacao 0.7: desmascarar desmentir
N5.segredo 0.65: revelar confessar admitir denunciar delatar contar
N6.escolha 0.7: escolher optar eleger selecionar preferir
N6.decisao 0.65: decidir deliberar determinar
N6.veto 0.6: vetar rejeitar descartar
N6.poda 0.6: eliminar excluir riscar
N6.priorizacao 0.6: priorizar
N6.comparacao 0.55: comparar pesar ponderar
N7.sucesso 0.62: encerrar conseguir vencer conquistar triunfar derrotar realizar cumprir completar superar estancar alcançar dominar subjugar
N7.fracasso 0.65: fracassar falhar sucumbir render-se
N7.resgate 0.65: salvar resgatar socorrer
N7.abandono 0.6: desistir
N7.acordo 0.6: pacificar reconciliar-se perdoar pactuar concordar negociar aceitar
N7.impasse 0.6: empatar estagnar
N8.recompensa 0.65: premiar-se gratificar conceder recompensar premiar condecorar agraciar
N8.punicao 0.65: punir castigar condenar banir exilar multar sentenciar degredar
N8.custo 0.55: custar sacrificar
N8.alteracao 0.4: tornar-se transformar-se resultar decorrer
N8.propagacao 0.5: repercutir propagar-se
N9.encobrimento 0.6: ocultar esconder encobrir camuflar acobertar abafar
N9.disfarce 0.62: disfarçar fingir mascarar
N9.esquecimento 0.62: esquecer
N9.mentira 0.62: mentir enganar falsificar forjar
N9.ruido 0.55: confundir embaralhar turvar obscurecer embaçar nublar
N9.apagamento 0.55: apagar borrar
N10.encruzilhada 0.7: bifurcar-se ramificar-se dividir-se
N10.divisao 0.6: dispersar-se
N11.dissipacao 0.65: dissipar-se dissolver-se esvanecer desvanecer evaporar extinguir-se minguar esfriar enfraquecer arrefecer esmorecer amainar definhar desbotar
N11.extincao 0.5: sumir desaparecer
`;
  var MOVIMENTO_FRACO = new Set("caminhar correr subir descer andar voar nadar partir".split(" "));
  var ONTOLOGIA = {
    "O.E1": { grupo: "Entidade", nome: "Personagem / ser", def: "Agente consciente individual, humano ou não-humano." },
    "O.E2": { grupo: "Entidade", nome: "Objeto", def: "Artefato inanimado manipulável." },
    "O.E3": { grupo: "Entidade", nome: "Substância", def: "Meio material, fluido, elemento ou matéria-prima." },
    "O.E4": { grupo: "Entidade", nome: "Lugar", def: "Sítio, recipiente espacial ou geografia delimitada." },
    "O.E5": { grupo: "Entidade", nome: "Coletivo", def: "Conjunto de agentes atuando como unidade temporária." },
    "O.E6": { grupo: "Entidade", nome: "Instituição", def: "Organização persistente com papéis formais." },
    "O.E7": { grupo: "Entidade", nome: "Documento / signo", def: "Suporte que porta ou inscreve informação." },
    "O.S1": { grupo: "Estado", nome: "Físico", def: "Integridade, condição corporal, material ou existencial." },
    "O.S2": { grupo: "Estado", nome: "Epistêmico", def: "Conhecimento, crença, ignorância, dúvida ou suspeita." },
    "O.S3": { grupo: "Estado", nome: "Deôntico", def: "Obrigação, proibição, autorização ou direito." },
    "O.S4": { grupo: "Estado", nome: "Afetivo", def: "Disposição emocional de um agente ou grupo." },
    "O.R1": { grupo: "Relação", nome: "Identidade", def: "x = y." },
    "O.R2": { grupo: "Relação", nome: "Composição", def: "Parte e todo." },
    "O.R3": { grupo: "Relação", nome: "Parentesco", def: "Vínculo genealógico ou familiar." },
    "O.R4": { grupo: "Relação", nome: "Posse / pertencimento", def: "Propriedade ou pertença a grupo." },
    "O.R5": { grupo: "Relação", nome: "Hierarquia / autoridade", def: "Comando, tutela ou subordinação." },
    "O.R6": { grupo: "Relação", nome: "Aliança / hostilidade", def: "Cooperação ou antagonismo vigente." },
    "O.R7": { grupo: "Relação", nome: "Social", def: "Amizade, coleguismo, convivência." },
    "O.R8": { grupo: "Relação", nome: "Espacial", def: "Posição relativa: dentro, sobre, junto." },
    "O.R9": { grupo: "Relação", nome: "Comunicativa", def: "Canal ativo de comunicação." },
    "O.R10": { grupo: "Relação", nome: "Representação", def: "Um signo representa outra entidade." },
    "O.G1": { grupo: "Regra", nome: "Física local", def: "Regularidades materiais, biológicas e espaciais de W." },
    "O.G2": { grupo: "Regra", nome: "Lógica", def: "Invariantes de possibilidade e impossibilidade." },
    "O.G3": { grupo: "Regra", nome: "Normativa", def: "Leis, normas morais ou sociais, tabus." },
    "O.G4": { grupo: "Regra", nome: "Mágica / sobrenatural", def: "Leis do sistema de poder da obra." },
    "O.G5": { grupo: "Regra", nome: "Ritual / procedimento", def: "Sequência de atos que ativa um efeito." },
    "O.G6": { grupo: "Regra", nome: "Promessa vinculante", def: "Compromisso que institui dever." },
    "O.G7": { grupo: "Regra", nome: "Capacitiva de classe", def: "Poderes ou limites de uma espécie ou grupo." }
  };
  var CATEGORIA_PARA_O = {
    "personagem.coletivo": ["O.E5", "Coletivos"],
    personagem: ["O.E1", "Agentes"],
    criatura: ["O.E1", "Agentes"],
    lugar: ["O.E4", "Espaços"],
    "objeto.escrita": ["O.E7", "Informação e conteúdo"],
    "objeto.comida": ["O.E3", "Recursos"],
    "objeto.valor": ["O.E2", "Recursos"],
    "objeto.tecnologia": ["O.E2", "Objetos e tecnologia"],
    objeto: ["O.E2", "Objetos e tecnologia"],
    "natureza.materia": ["O.E3", "Recursos"],
    "natureza.fenomeno": ["O.E3", "Ambiente"],
    "natureza.planta": ["O.E2", "Ambiente"],
    "corpo.parte": ["O.E2", "Agentes"],
    "corpo.marca": ["O.E7", "Informação e conteúdo"],
    "grupo.familia": ["O.E5", "Coletivos"],
    "grupo.equipe": ["O.E5", "Coletivos"],
    "grupo.instituicao": ["O.E6", "Organizações"],
    "grupo.militar": ["O.E6", "Organizações"],
    "grupo.faccao": ["O.E6", "Organizações"],
    "poder.energia": ["O.E3", "Recursos"],
    "poder.ritual": ["O.G5", "Estruturas normativas"],
    poder: ["O.G4", "Estruturas normativas"],
    "abstrato.segredo": ["O.E7", "Informação e conteúdo"],
    "abstrato.relacao": ["O.R7", "Relações e estruturas abstratas"],
    "abstrato.valor": ["O.S3", "Relações e estruturas abstratas"]
  };
  var ESTADOS_TIPO = {
    "O.S1": "ferid machucad quebrad partid rachad abert fechad selad trancad lacrad vazi chei mort viv intact destruíd destroçad emperrad molhad encharcad sujo suj limp cansad exaust doent sangr acord adormecid inconscient desmaiad queimad congelad derretid inundad aceso acesa apagad escur ilumin cego cega surd frágil fortificad armad desarmad nu nua ves cobert sozinh",
    "O.S2": "sabia sabiam ignorava ignoravam desconhecia desconheciam acreditava acreditavam suspeitava suspeitavam duvidava duvidavam imaginava supunha supunham julgava pensava achava convenc cert incert ignorant cient alheio alheia enganad iludid",
    "O.S3": "proibid obrigad pres devia deviam condenad autorizad permitid livre suspens banid exilad jurad comprometid encarregad responsável respons proscrit foragid procurad",
    "O.S4": "triste feliz alegre eufóric medo apavorad assustad furios irritad ansios calm nervos aflit pavor raiva angústi angusti saudos envergonhad orgulhos desesperad aliviad emocionad comovid apaixonad enciumad entediad confiante tens temeros radiante melancólic magoad ressentid"
  };
  var PADROES_RELACAO = [
    ["O.R1", /\b(era|eram|é|são) (o mesmo|a mesma|na verdade|ninguém menos que|o próprio|a própria)\b/i],
    ["O.R2", /\b(parte (integrante )?d[eoa]s?|faz(ia)? parte|compunha|compõe|pedaço d[eoa])\b/i],
    ["O.R3", /\b(irmã|irmão|irmãos|irmãs|pai|pais|mãe|mães|filh[oa]s?|ti[oa]s?|avô|avó|avós|net[oa]s?|prim[oa]s?|esposa|marido|sobrinh[oa]s?|cunhad[oa]s?|genro|nora|sogr[oa]s?|gêmeos?|gêmeas?|herdeir[oa]s?|linhagem|parentes?)\b/i],
    ["O.R4", /\b(pertencia|pertenciam|pertence|pertencem|era d[eoa]|possuía|possuíam|dono|dona|proprietári[oa]|membro d[eoa])\b/i],
    ["O.R5", /\b(comandava|comandavam|mestre d[eoa]|senhor d[eoa]|senhora d[eoa]|rei d[eoa]|rainha d[eoa]|servo|serva|subordinad[oa]|líder d[eoa]|lideravam?|obedecia|obedeciam|jurisdição|autoridade sobre|discípul[oa]|aprendiz|vassal[oa]|súdit[oa]|capitão|general)\b/i],
    ["O.R6", /\b(aliad[oa]s?|aliança|inimig[oa]s?|rival|rivais|inimizade|em guerra|adversári[oa]s?|nêmesis|odiavam-se|consórcio)\b/i],
    ["O.R7", /\b(amig[oa]s?|amizade|colega|colegas|vizinh[oa]s?|companheir[oa]s?|namorad[oa]|parceir[oa]s?|confidente)\b/i],
    ["O.R8", /\b(sobre|sob|dentro d[eoa]|em cima d[eoa]|embaixo d[eoa]|ao lado d[eoa]|atrás d[eoa]|diante d[eoa]|junto a|junto d[eoa]|separad[oa]s? (por|de|pel[oa]s?)|entre)\b/i],
    ["O.R9", /\b(rádio|telepatia|telepático|mantinha contato|mantinham contato|canal|comunicador|linha direta|correspondiam-se|mensageiro)\b/i],
    ["O.R10", /\b(representava|representa|simbolizava|simboliza|significava|significa|brasão|emblema|símbolo d[eoa]|insígnia)\b/i]
  ];
  var LIGACAO2 = /\b(encontra-se|encontram-se|acha-se|acham-se|era|eram|é|são|estava|estavam|está|estão|ficava|ficavam|permanecia|permaneciam|tornou-se|tornaram-se|havia|jazia|repousava|mantinha|mantinham)\b/i;
  var PADROES_REGRA = [
    ["O.G6", /\b(jurou|juraram|juramento|prometeu|prometeram|promessa|voto (solene|de)|pacto|contrato|compromisso|palavra de honra)\b/i],
    ["O.G5", /\b(ritual|rito|protocolo|cerimonial|só (abre|funciona|ativa|desperta) (se|quando)|em uníssono|na ordem certa|sequência exata|três vezes)\b/i],
    ["O.G4", /\b(feitiço|magia|maldição|encantamento|runa|runas|energia amaldiçoada|chakra|mana|técnica (amaldiçoada|inata)|selo mágico|sangue (real|da linhagem)|poder (ancestral|sagrado))\b/i],
    ["O.G3", /\b(é proibido|era proibido|proibid[oa] (de|a)|ninguém (pode|podia|deve|devia|ousa|ousava)|lei|leis|decreto|tabu|não é permitido|não era permitido|é obrigatório|era obrigatório|regra|regras|código de honra)\b/i],
    ["O.G7", /\b(por natureza|imunes?|imunidade|apenas (os|as) \S+ (podem|conseguem|enxergam|sabem)|todo (vampiro|dragão|elfo|demônio|feiticeiro)|toda (bruxa|fada|criatura))\b/i],
    ["O.G2", /\b(impossível|não pode(m)? estar (simultaneamente |ao mesmo tempo )?em du[ao]s|jamais poderia existir)/i],
    ["O.G1", /\b(sempre que|toda vez que|ao (sol|anoitecer|amanhecer)|a gravidade|derrete|congela|evapora) /i]
  ];
  var TIPOS_SITUACAO = {
    EST: { nome: "Estado", def: "Condição estável num intervalo [t1, t2]." },
    EVE: { nome: "Evento", def: "Ocorrência pontual, sem agência deliberada." },
    ACA: { nome: "Ação", def: "Ato voluntário de um agente consciente." },
    PRO: { nome: "Processo", def: "Acontecimento contínuo, que consome duração." },
    REL: { nome: "Relação concreta", def: "Vínculo fático, espacial ou deôntico ativo." }
  };
  var INVOLUNTARIO = new Set("cair tropeçar escorregar morrer falecer desmaiar sangrar adoecer nascer sonhar dormir tremer suar chorar corar engasgar tossir espirrar bocejar envelhecer crescer sofrer afogar-se perder esquecer".split(" "));
  var DURATIVO = /\b(aos poucos|pouco a pouco|gradualmente|lentamente|devagar|continuava|continuavam|seguia|seguiam|começou a|começaram a|começava a|passou a|ia se|iam se|foi se|foram se|enquanto|por horas|durante (horas|dias|meses|anos|a noite)|sem parar|cada vez mais)\b/i;
  var DISCURSO = {
    D1: { nome: "Representar", tipo: "conteúdo", pergunta: "O que está acontecendo no mundo ficcional, como ocorrência cênica?", subs: {
      "D1.1": "Acontecimento",
      "D1.2": "Ação",
      "D1.3": "Estado em cena",
      "D1.4": "Mudança em cena",
      "D1.5": "Processo"
    } },
    D2: { nome: "Descrever", tipo: "conteúdo", pergunta: "Como é ou como se apresenta determinado elemento?", subs: {
      "D2.1": "Entidade / corpo",
      "D2.2": "Espaço",
      "D2.3": "Objeto",
      "D2.4": "Gesto / porte",
      "D2.5": "Atmosfera"
    } },
    D3: { nome: "Expor", tipo: "conteúdo", pergunta: "O que é preciso saber para interpretar a situação?", subs: {
      "D3.1": "Contextualizar",
      "D3.2": "Anteceder",
      "D3.3": "Conceituar",
      "D3.4a": "Explicar (causal)",
      "D3.4b": "Explicar (procedural)",
      "D3.4c": "Explicar (condicional)",
      "D3.4d": "Explicar (final)",
      "D3.5": "Especificar",
      "D3.6": "Relacionar"
    } },
    D4: { nome: "Interiorizar", tipo: "conteúdo", pergunta: "O que se passa no interior da experiência da personagem?", subs: {
      "D4.1": "Percepção",
      "D4.2": "Cognição",
      "D4.3": "Crença / dúvida",
      "D4.4": "Memória",
      "D4.5": "Imaginação",
      "D4.6": "Emoção",
      "D4.7": "Desejo",
      "D4.8": "Intenção",
      "D4.9": "Decisão interna",
      "D4.10": "Planejamento"
    } },
    D5: { nome: "Enunciar", tipo: "conteúdo", pergunta: "Que ato comunicativo está sendo vocalizado?", subs: {
      "D5.1": "Assertivo",
      "D5.2": "Interrogativo",
      "D5.3": "Diretivo",
      "D5.4": "Comissivo",
      "D5.5": "Expressivo",
      "D5.6": "Declarativo",
      "D5.7": "Fático"
    } },
    D6: { nome: "Avaliar", tipo: "conteúdo", pergunta: "Que valor, julgamento ou leitura é projetado sobre o fato?", subs: {
      "D6.1": "Juízo ético / prático",
      "D6.2": "Juízo epistêmico",
      "D6.3": "Interpretar",
      "D6.4": "Ironia / contraste",
      "D6.5": "Comentar",
      "D6.6": "Refletir"
    } },
    D7: { nome: "Focalizar", tipo: "controle", pergunta: "A partir de qual consciência ou limite de visão a cena é filtrada?", subs: {
      "D7.1": "Grau (zero, externa, interna)",
      "D7.2": "Estabilidade (fixa, variável, múltipla)",
      "D7.3": "Alcance de K (quem sabe o quê)"
    } },
    D8: { nome: "Estruturar", tipo: "controle", pergunta: "Em que ordem, ritmo e arquitetura a informação chega?", subs: {
      "D8.1": "Temporal",
      "D8.2": "Informacional",
      "D8.3": "Discursiva",
      "D8.4": "Distância"
    } }
  };
  var FUNCAO_PARA_D = { representar: "D1", descrever: "D2", expor: "D3", interiorizar: "D4", enunciar: "D6", avaliar: "D6", focalizar: "D7", estruturar: "D8" };
  var SUBTIPO_PARA_D = {
    "representar.gesto": "D2.4",
    "representar.sumario": "D1.1",
    "representar.habito": "D1.3",
    "representar.movimento": "D1.2",
    "representar.acao": "D1.2",
    "descrever.topografia": "D2.2",
    "descrever.prosopografia": "D2.1",
    "descrever.etopeia": "D2.1",
    "descrever.cronografia": "D2.5",
    "descrever.objeto": "D2.3",
    "descrever.sensorial": "D2.5",
    "descrever.atmosfera": "D2.5",
    "descrever.dinamica": "D2.4",
    "expor.antecedente": "D3.2",
    "expor.regra_mundo": "D3.3",
    "expor.causa": "D3.4a",
    "expor.apresentacao": "D3.5",
    "expor.relacao": "D3.6",
    "expor.rumor": "D3.1",
    "interiorizar.pensamento": "D4.2",
    "interiorizar.pensamento.crenca": "D4.3",
    "interiorizar.memoria": "D4.4",
    "interiorizar.emocao": "D4.6",
    "interiorizar.corpo": "D4.1",
    "interiorizar.desejo": "D4.7",
    "interiorizar.desejo.intencao": "D4.8",
    "interiorizar.decisao": "D4.9",
    "interiorizar.duvida": "D4.3",
    "interiorizar.imaginacao": "D4.5",
    "interiorizar.intuicao": "D4.3",
    "enunciar.intrusao": "D6.5",
    "enunciar.apelo_leitor": "D6.5",
    "enunciar.metanarrativa": "D6.5",
    "enunciar.testemunho": "D6.5",
    "enunciar.incerteza": "D6.2",
    "enunciar.agora_narrador": "D6.5",
    "avaliar.juizo": "D6.1",
    "avaliar.modalizacao": "D6.2",
    "avaliar.ironia": "D6.4",
    "avaliar.gnomico": "D6.6",
    "avaliar.intensificacao": "D6.3",
    "avaliar.comparacao": "D6.3",
    "avaliar.moral": "D6.1",
    "focalizar.percepcao": "D7.1",
    "focalizar.cabecalho": "D7.2",
    "focalizar.aparencia": "D7.1",
    "focalizar.limite": "D7.3",
    "focalizar.explicito": "D7.1",
    "estruturar.quebra": "D8.3",
    "estruturar.titulo": "D8.3",
    "estruturar.elipse": "D8.1",
    "estruturar.transicao_espaco": "D8.3",
    "estruturar.analepse": "D8.1",
    "estruturar.prolepse": "D8.1",
    "estruturar.paralela": "D8.3",
    "estruturar.gancho": "D8.2",
    "estruturar.orientacao": "D8.1",
    "estruturar.moldura": "D8.3",
    "estruturar.repeticao": "D8.3"
  };
  var ATOS_DE_FALA = [
    ["D5.6", /\b(eu (os|vos|te|o|a) declaro|declaro (aberta|encerrada|guerra)|está(s)? (demitid|pres[oa]|expuls|banid|perdoad)|sentencio|batizo|nomeio|condeno|abençoo|amaldiçoo|em nome d[eoa])/i],
    ["D5.4", /\b(prometo|juro|vou |irei |hei de|farei|eu mesmo vou|pode deixar|conte comigo|não vou deixar|vou te|vou lhe|garanto)/i],
    ["D5.3", /^(?:\s*)(?:por favor|fiquem|venham|corram|fujam|saiam|parem|esperem|voltem|sigam|olhem|calem|vá|venha|pare|corra|fuja|saia|entre|fique|cale|espere|escute|ouça|olhe|me (dê|diga|ajude|solte)|não (faça|vá|toque|olhe|se mexa)|faça|traga|leve|abra|feche|mate|ataque|largue|solte|segure|vamos)\b|\b(você (deve|precisa|tem que)|eu ordeno|ordeno|exijo|quero que)\b/i],
    ["D5.7", /^(?:\s*)(alô|oi|olá|ei|psiu|hm+|hum+|ahn?|ué|bom dia|boa (tarde|noite)|tchau|adeus|até (logo|mais)|tudo bem|está me ouvindo|entendeu|certo)\b[\s,!?.…]*$/i],
    ["D5.5", /\b(obrigad[oa]|desculp|perdão|sinto muito|parabéns|que bom|que pena|graças a deus|maldito|maldita|droga|merda|porra|ai|ah|oh|uau|caramba|nossa|meu deus|que (lindo|horror|alívio|bom|triste))\b|!$/i]
  ];
  var MODELOS_PAPEL = {
    "N1.referencia": ["{L} permanecia em silêncio, como em todas as noites.", "Havia em {L} {O} que ninguém ousava tocar."],
    "N1.condicao": ["Naquele tempo, {A} ainda não sabia o que o esperava."],
    "N1.normalidade": ["Todas as manhãs, {A} repetia o mesmo caminho até {L}."],
    "N1.identidade": ["{A} era conhecido em {L} por nunca recuar."],
    "N1.status": ["{A} era o líder de {L} desde a última guerra."],
    "N1.regra": ["Ninguém podia entrar em {L} sem permissão."],
    "N1.regime": ["Sob o domínio do conselho, {L} vivia em silêncio."],
    "N1.vinculo": ["{A} e {B} estavam ligados por uma promessa antiga."],
    "N2.gatilho": ["Foi então que {O} desapareceu de {L}.", "De repente, um estrondo sacudiu {L}."],
    "N2.intrusao": ["Um estranho entrou em {L} sem bater."],
    "N2.ameaca": ["— Se você der mais um passo, não sai daqui vivo — ameaçou {B}."],
    "N2.perda": ["{O} se partiu nas mãos de {A}."],
    "N2.oportunidade": ["A porta de {L} ficou destrancada, pela primeira vez em anos."],
    "N2.ruptura": ["{B} virou as costas para {A} e não olhou para trás."],
    "N2.crise": ["O teto de {L} desabou de uma só vez."],
    "N2.escalacao": ["E, como se não bastasse, a situação piorou."],
    "N3.objetivo": ["{A} precisava recuperar {O} antes do amanhecer."],
    "N3.intencao": ["{A} pretendia ir até {L} naquela mesma noite."],
    "N3.plano": ["{A} traçou um plano: primeiro {L}, depois {O}."],
    "N3.busca": ["{A} vasculhou {L} em busca de {O}."],
    "N3.fuga": ["{A} fugiu de {L} sem olhar para trás."],
    "N3.perseguicao": ["{A} seguiu {B} pelas ruas escuras."],
    "N3.travessia": ["{A} atravessou {L} em direção ao norte."],
    "N3.correcao": ["No meio do caminho, {A} mudou de rumo."],
    "N4.obstaculo": ["Mas {O} estava emperrado e não cedia.", "Algo impediu {A} de seguir adiante."],
    "N4.bloqueio": ["Os guardas barraram a passagem de {A}."],
    "N4.barramento": ["A porta de {L} estava trancada por dentro."],
    "N4.confronto": ["{B} atacou {A} antes que ele pudesse reagir."],
    "N4.cerco": ["Cercaram {A} por todos os lados."],
    "N4.sabotagem": ["Alguém tinha sabotado {O} durante a noite."],
    "N4.desinformacao": ["{B} despistou {A} com uma pista falsa."],
    "N4.dilema": ["{A} hesitou: ir em frente era trair {B}."],
    "N5.pista": ["{A} notou uma marca estranha em {O}."],
    "N5.descoberta": ["{A} descobriu que {O} nunca estivera em {L}."],
    "N5.identificacao": ["{A} reconheceu {B} pelo tom da voz."],
    "N5.decifracao": ["{A} finalmente entendeu o que a inscrição dizia."],
    "N5.confirmacao": ["{A} confirmou o que temia."],
    "N5.desmistificacao": ["Na verdade, {B} não passava de um impostor."],
    "N5.segredo": ["— Fui eu quem escondeu {O} — confessou {B}."],
    "N6.delimitacao": ["Restavam apenas dois caminhos."],
    "N6.poda": ["{A} descartou a ideia de voltar."],
    "N6.priorizacao": ["Antes de tudo, {A} precisava salvar {B}."],
    "N6.comparacao": ["{A} pesou as duas opções em silêncio."],
    "N6.escolha": ["{A} escolheu {O}, deixando o resto para trás."],
    "N6.decisao": ["{A} decidiu ficar."],
    "N6.veto": ["{A} recusou a proposta de {B}."],
    "N7.sucesso": ["Por fim, {A} conseguiu recuperar {O}."],
    "N7.fracasso": ["{A} tentou, mas falhou."],
    "N7.resgate": ["{A} salvou {B} no último instante."],
    "N7.abandono": ["{A} desistiu de procurar."],
    "N7.acordo": ["{A} e {B} selaram a paz com um aperto de mão."],
    "N7.impasse": ["Nenhum dos dois cedeu, e a questão ficou em aberto."],
    "N8.propagacao": ["A notícia se espalhou por toda {L}."],
    "N8.alteracao": ["Desde então, {L} nunca mais foi a mesma."],
    "N8.custo": ["A vitória custou a {A} {O}."],
    "N8.recompensa": ["Em troca, {A} recebeu {O}."],
    "N8.punicao": ["Por isso, {A} foi banido de {L}."],
    "N8.pendencia": ["Mas agora havia um novo problema."],
    "N9.encobrimento": ["{B} escondeu {O} antes que alguém visse."],
    "N9.disfarce": ["{B} fingiu não conhecer {A}."],
    "N9.esquecimento": ["{A} já não se lembrava do caminho até {L}."],
    "N9.mentira": ["— Nunca vi {O} — mentiu {B}."],
    "N9.ruido": ["A fumaça apagou as marcas que levavam a {L}."],
    "N9.apagamento": ["Alguém arrancou as páginas do registro."],
    "N10.encruzilhada": ["O túnel se dividia em dois caminhos."],
    "N10.divisao": ["O grupo se separou: uns foram para {L}, outros ficaram."],
    "N10.nova_rota": ["A explosão abriu uma segunda saída."],
    "N10.dilema_aberto": ["{A} podia salvar {B} ou {O}, mas não os dois."],
    "N10.multiplas": ["De repente, havia três caminhos possíveis."],
    "N11.dissipacao": ["Com o passar dos anos, o rancor se dissolveu."],
    "N11.esvaziamento": ["Aos poucos, a guerra perdeu o sentido."],
    "N11.esquecimento_afetivo": ["{A} já não sentia raiva de {B}."],
    "N11.extincao": ["A amizade entre {A} e {B} foi se apagando."],
    "N11.tregua": ["Sem que ninguém dissesse nada, pararam de lutar."],
    "N11.desistencia": ["Pouco a pouco, {A} deixou de procurar."]
  };
  var NOMES_OPERACAO = {
    fuga: ["N3", "fuga"],
    escapada: ["N3", "fuga"],
    fugida: ["N3", "fuga"],
    busca: ["N3", "busca"],
    procura: ["N3", "busca"],
    investigação: ["N3", "busca"],
    perseguição: ["N3", "perseguicao"],
    caçada: ["N3", "perseguicao"],
    plano: ["N3", "plano"],
    viagem: ["N3", "travessia"],
    jornada: ["N3", "travessia"],
    missão: ["N3", "objetivo"],
    traição: ["N2", "ruptura"],
    separação: ["N2", "ruptura"],
    rompimento: ["N2", "ruptura"],
    briga: ["N2", "ruptura"],
    invasão: ["N2", "intrusao"],
    chegada: ["N2", "intrusao"],
    morte: ["N2", "perda"],
    assassinato: ["N2", "perda"],
    destruição: ["N2", "perda"],
    roubo: ["N2", "perda"],
    sequestro: ["N2", "perda"],
    ferimento: ["N2", "perda"],
    explosão: ["N2", "crise"],
    incêndio: ["N2", "crise"],
    desabamento: ["N2", "crise"],
    inundação: ["N2", "crise"],
    terremoto: ["N2", "crise"],
    colapso: ["N2", "crise"],
    queda: ["N2", "crise"],
    ameaça: ["N2", "ameaca"],
    ataque: ["N4", "confronto"],
    emboscada: ["N4", "confronto"],
    batalha: ["N4", "confronto"],
    luta: ["N4", "confronto"],
    guerra: ["N4", "confronto"],
    cerco: ["N4", "cerco"],
    armadilha: ["N4", "obstaculo"],
    bloqueio: ["N4", "bloqueio"],
    sabotagem: ["N4", "sabotagem"],
    descoberta: ["N5", "descoberta"],
    revelação: ["N5", "segredo"],
    confissão: ["N5", "segredo"],
    pista: ["N5", "pista"],
    decisão: ["N6", "decisao"],
    escolha: ["N6", "escolha"],
    recusa: ["N6", "veto"],
    vitória: ["N7", "sucesso"],
    conquista: ["N7", "sucesso"],
    triunfo: ["N7", "sucesso"],
    derrota: ["N7", "fracasso"],
    fracasso: ["N7", "fracasso"],
    resgate: ["N7", "resgate"],
    salvamento: ["N7", "resgate"],
    acordo: ["N7", "acordo"],
    tratado: ["N7", "acordo"],
    paz: ["N7", "acordo"],
    trégua: ["N11", "tregua"],
    empate: ["N7", "impasse"],
    impasse: ["N7", "impasse"],
    punição: ["N8", "punicao"],
    castigo: ["N8", "punicao"],
    exílio: ["N8", "punicao"],
    recompensa: ["N8", "recompensa"],
    prêmio: ["N8", "recompensa"],
    mentira: ["N9", "mentira"],
    disfarce: ["N9", "disfarce"],
    esquecimento: ["N9", "esquecimento"]
  };
  var VERBOS_CAUSA = new Set("deixar custar obrigar fazer levar trazer provocar causar resultar render valer garantir conceder dar gerar forçar condenar acarretar desencadear".split(" "));
  var PARTICIPIOS = {
    abrir: "aberto",
    reabrir: "reaberto",
    cobrir: "coberto",
    descobrir: "descoberto",
    encobrir: "encoberto",
    escrever: "escrito",
    fazer: "feito",
    desfazer: "desfeito",
    dizer: "dito",
    ver: "visto",
    pôr: "posto",
    vir: "vindo",
    morrer: "morto",
    matar: "morto",
    ganhar: "ganho",
    gastar: "gasto",
    pagar: "pago",
    prender: "preso",
    acender: "aceso",
    eleger: "eleito",
    entregar: "entregue",
    soltar: "solto",
    salvar: "salvo",
    aceitar: "aceito",
    imprimir: "impresso",
    suspender: "suspenso",
    romper: "rompido",
    expulsar: "expulso",
    limpar: "limpo",
    secar: "seco",
    encher: "cheio",
    fechar: "fechado",
    trancar: "trancado"
  };
  var OPOSTOS = {
    aberto: "fechado",
    fechado: "aberto",
    destrancado: "trancado",
    trancado: "destrancado",
    morto: "vivo",
    vivo: "morto",
    aceso: "apagado",
    apagado: "aceso",
    quebrado: "inteiro",
    partido: "inteiro",
    rachado: "inteiro",
    destruído: "intacto",
    preso: "livre",
    solto: "preso",
    libertado: "preso",
    cheio: "vazio",
    vazio: "cheio",
    salvo: "em perigo",
    ferido: "ileso",
    curado: "ferido",
    acordado: "adormecido",
    adormecido: "acordado",
    molhado: "seco",
    seco: "molhado",
    perdido: "possuído",
    roubado: "guardado",
    derrotado: "de pé",
    vencido: "de pé",
    inundado: "seco",
    queimado: "intacto",
    congelado: "líquido",
    derretido: "sólido",
    desaparecido: "presente"
  };
  var CENARIO = {
    "O.E4": "cripta masmorra catacumba câmara salão sacristia basílica capela templo santuário caverna gruta túnel corredor recinto pátio claustro torre muralha cidadela fortaleza taverna estalagem dormitório vila aldeia praça porto cais beco viela clareira desfiladeiro vale planície estepe pântano ruína ruínas arena colégio escola academia castelo palácio mansão cabana acampamento",
    "O.E2": "comporta trava tranca alavanca selo urna relicário amuleto medalhão anel colar adaga espada lâmina lança machado arco escudo armadura elmo baú cofre chave mapa bússola lanterna tocha vela vaso cálice taça frasco pergaminho grimório livro diário carta bilhete tabuleta estandarte bandeira coroa cetro trono cadeira mesa cama porta portão janela barco balsa navio carroça cavalo",
    "O.E3": "água sangue fogo fumaça vapor névoa neblina gelo neve lama areia sal veneno ácido óleo vinho poção mana éter cinzas cinza pólvora lava",
    "O.E5": "multidão tropa patrulha bando gangue horda enxame plateia torcida comitiva caravana família grupo equipe esquadrão exército",
    "O.E6": "guilda ordem conselho tribunal igreja clã reino império república governo academia irmandade seita confraria liga senado polícia",
    "O.E7": "pergaminho grimório livro diário carta bilhete mapa tabuleta inscrição inscrições runa runas símbolo brasão selo contrato registro documento arquivo"
  };
  var SENTIDO_PARA_O = {
    "noun.person": "O.E1",
    "noun.animal": "O.E1",
    "noun.artifact": "O.E2",
    "noun.object": "O.E2",
    "noun.plant": "O.E2",
    "noun.body": "O.E2",
    "noun.substance": "O.E3",
    "noun.food": "O.E3",
    "noun.location": "O.E4",
    "noun.group": "O.E5",
    "noun.communication": "O.E7"
  };
  var FAMILIA_DO_O = { "O.E1": "Agentes", "O.E2": "Objetos e tecnologia", "O.E3": "Recursos", "O.E4": "Espaços", "O.E5": "Coletivos", "O.E6": "Organizações", "O.E7": "Informação e conteúdo" };
  var CARGA = {
    N2: -1,
    N4: -1,
    N9: -1,
    N3: 0,
    N1: 0,
    N6: 0,
    N10: 0,
    N11: 0,
    N5: 1,
    N7: 1,
    N8: 0,
    "N7.fracasso": -1,
    "N7.abandono": -1,
    "N7.impasse": 0,
    "N8.custo": -1,
    "N8.punicao": -1,
    "N8.recompensa": 1,
    "N8.pendencia": -1,
    "N2.oportunidade": 1
  };

  // engine/src/escritor.js
  function gerador(semente) {
    let h = 2166136261;
    for (const c of String(semente ?? "mesa")) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    const r = () => {
      h = h + 1831565813 | 0;
      let t = h;
      t = Math.imul(t ^ t >>> 15, t | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
    r.escolher = (lst) => lst[Math.floor(r() * lst.length)];
    r.embaralhar = (lst) => {
      const a = [...lst];
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(r() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    };
    return r;
  }
  var FEM = /(a|ção|dade|gem|ez|ã)$/;
  var MASC_A = /^(dia|mapa|planeta|poeta|problema|tema|sistema|fantasma|profeta|pirata|guia|clima)$/;
  var FEM_EXTRA = new Set("foice planície prisão mansão ponte torre capital catedral fonte árvore noite paz lei cruz nave chave mão ordem nuvem cidadela base sede rede corte".split(" "));
  var ehFem = (nome) => {
    const n = String(nome || "").toLowerCase().trim();
    return FEM_EXTRA.has(n) || FEM.test(n) && !MASC_A.test(n);
  };
  function artigo(nome) {
    if (!nome) return "";
    if (/^(o|a|os|as|um|uma) /i.test(nome) || /^[\p{Lu}]/u.test(nome)) return nome;
    const f = ehFem(nome);
    const pl = /s$/.test(nome) && !/(ás|ês|ís|ós|ús|us|is)$/.test(nome);
    return `${f ? "a" : "o"}${pl ? "s" : ""} ${nome}`;
  }
  var contrair = (t) => t.replace(/\bEm (o|a|os|as) /g, (_, a) => `N${a} `).replace(/\bDe (o|a|os|as) /g, (_, a) => `D${a} `).replace(/\b(de|em|por) (o|a|os|as) /g, (_, p, a) => ({ de: "d", em: "n", por: "pel" })[p] + (p === "por" ? (a[0] === "o" ? "o" : "a") + (a.endsWith("s") ? "s" : "") : a) + " ").replace(/\ba (o|os) /g, (_, a) => `a${a} `.replace("aa", "ao").replace("ao", "ao")).replace(/\ba a /g, "à ").replace(/\ba as /g, "às ").replace(/\bao /g, "ao ");
  var cap = (s) => s.replace(/^(\s*[—–-]?\s*)(\p{Ll})/u, (_, a, b) => a + b.toUpperCase());
  function concordarCom(adj, fem) {
    if (!fem) return adj;
    if (/ /.test(adj)) {
      const [a, ...r] = adj.split(" ");
      return [concordarCom(a, fem), ...r].join(" ");
    }
    if (/o$/.test(adj)) return adj.replace(/o$/, "a");
    if (/os$/.test(adj)) return adj.replace(/os$/, "as");
    if (/ês$/.test(adj)) return adj.replace(/ês$/, "esa");
    if (/or$/.test(adj)) return adj + "a";
    return adj;
  }
  var TOM = {
    aventura: { adjL: ["antigo", "silencioso", "iluminado", "estreito", "imenso", "esquecido"], ceu: ["O sol se punha atrás das montanhas.", "O vento trazia cheiro de terra molhada.", "Nuvens pesadas cobriam o céu."], emoNeg: ["medo", "raiva", "angústia"], emoPos: ["alívio", "esperança", "orgulho"] },
    drama: { adjL: ["vazio", "frio", "cinzento", "silencioso", "pequeno", "abafado"], ceu: ["A chuva fina não parava.", "A tarde caía devagar.", "Nada se movia lá fora."], emoNeg: ["tristeza", "culpa", "mágoa"], emoPos: ["alívio", "ternura", "paz"] },
    terror: { adjL: ["escuro", "úmido", "abandonado", "gelado", "estreito", "podre"], ceu: ["A lua sumiu atrás das nuvens.", "Um silêncio pesado tomou conta de tudo.", "O frio vinha de lugar nenhum."], emoNeg: ["pavor", "medo", "desespero"], emoPos: ["alívio", "coragem", "calma"] },
    romance: { adjL: ["tranquilo", "florido", "iluminado", "quente", "pequeno", "cheio de gente"], ceu: ["O céu estava limpo e azul.", "Uma brisa leve passava por ali.", "As primeiras luzes se acendiam ao longe."], emoNeg: ["saudade", "ciúme", "insegurança"], emoPos: ["alegria", "ternura", "esperança"] }
  };
  var CEU_EXTRA = {
    aventura: ["A lua cheia iluminava o caminho.", "O céu estava limpo e azul.", "Uma chuva fina começou a cair.", "O ar estava pesado e quente.", "Um bando de pássaros cruzou o céu.", "O vento mudou de direção."],
    drama: ["O céu continuava cinzento.", "Ninguém falava em voz alta.", "As horas custavam a passar.", "A noite chegou sem estrelas.", "O sol da manhã não aquecia nada.", "Um cheiro de chuva pairava no ar."],
    terror: ["Uma névoa espessa cobria o chão.", "A chuva não parava.", "Nenhuma estrela brilhava no céu.", "Um corvo grasnou ao longe.", "Algo rangia na escuridão.", "O sol nasceu pálido e sem calor."],
    romance: ["As estrelas enchiam o céu.", "O sol da manhã aquecia o rosto.", "Pétalas voavam com o vento.", "O fim de tarde tingia tudo de laranja.", "Uma música distante vinha de algum lugar.", "O ar cheirava a flores."]
  };
  var CEU_COMPOSTO = [
    ["O vento", ["soprava devagar", "soprava com força", "soprava sem parar", "trazia vozes distantes"]],
    ["A chuva", ["caía devagar", "caía sem parar", "caía com força", "não parava"]],
    ["As nuvens", ["cobriam o céu", "vinham do norte", "passavam depressa"]],
    ["A névoa", ["cobria o chão", "subia devagar", "escondia o horizonte"]],
    ["O céu", ["estava cinzento", "continuava escuro", "estava limpo"]],
    ["O frio", ["vinha de todos os lados", "aumentava a cada hora"]],
    ["O silêncio", ["era quase total", "pesava sobre tudo"]],
    ["A lua", ["brilhava alta", "iluminava o caminho"]],
    ["As estrelas", ["brilhavam fracas", "enchiam o céu"]],
    ["O sol", ["brilhava forte", "se punha devagar", "nasceu pálido"]]
  ].flatMap(([s, ps]) => ps.map((p) => `${s} ${p}.`));
  var EMO_EXTRA = {
    aventura: [["pavor", "desespero"], ["coragem", "alegria"]],
    drama: [["mágoa", "desespero"], ["paz", "ternura"]],
    terror: [["angústia", "desespero"], ["esperança", "coragem"]],
    romance: [["tristeza", "mágoa"], ["calma", "paz"]]
  };
  var periodo = (t) => /sol se punha|tarde caía|fim de tarde|entardecer/i.test(t) ? "tarde" : /noite|madrugada|lua|estrela|escurid|continuava escuro/i.test(t) ? "noite" : /manhã|amanhecer|sol nasceu|meio-dia|céu estava limpo|sol da manhã|sol brilhava/i.test(t) ? "dia" : "qualquer";
  var combina = (tr, ceu) => {
    const a = periodo(tr), b = periodo(ceu);
    return a === "qualquer" ? true : b === "qualquer" || a === b;
  };
  var GESTOS_EXTRA = {
    medo: ["o coração disparou", "prendeu a respiração"],
    raiva: ["o queixo tremia", "mordeu o lábio"],
    angústia: ["engoliu em seco", "a garganta apertou"],
    tristeza: ["baixou os olhos", "a voz falhou"],
    culpa: ["desviou o olhar", "engoliu em seco"],
    mágoa: ["baixou os olhos", "o peito apertou"],
    pavor: ["as pernas tremiam", "prendeu a respiração"],
    desespero: ["os joelhos cederam", "o peito apertou"],
    saudade: ["fechou os olhos", "a garganta apertou"],
    ciúme: ["cerrou os punhos", "mordeu o lábio"],
    insegurança: ["desviou o olhar", "as mãos tremiam"],
    alívio: ["fechou os olhos", "respirou fundo"],
    esperança: ["endireitou os ombros", "respirou fundo"],
    orgulho: ["levantou a cabeça", "sorriu de leve"],
    ternura: ["fechou os olhos", "respirou fundo"],
    paz: ["respirou fundo", "sorriu de leve"],
    coragem: ["endireitou os ombros", "levantou a cabeça"],
    calma: ["fechou os olhos", "soltou o ar devagar"],
    alegria: ["sorriu de leve", "levantou a cabeça"]
  };
  var QUADROS_INTERIOR = [
    "{P} sentiu {E} crescer por dentro; {G}.",
    "Por dentro, {P} sentia {E}; {G}.",
    "{P} tentou disfarçar {aE}, mas {G}.",
    "{G}: {P} sentia {E}.",
    "Uma onda de {E} atravessou {P}; {G}."
  ];
  var GESTO = { medo: "as mãos tremiam", raiva: "cerrou os punhos", angústia: "o peito apertou", tristeza: "os olhos se encheram de lágrimas", culpa: "baixou os olhos", mágoa: "engoliu em seco", pavor: "o coração disparou", desespero: "a respiração falhou", saudade: "sorriu sem vontade", ciúme: "desviou o olhar", insegurança: "mordeu o lábio", alívio: "soltou o ar devagar", esperança: "levantou a cabeça", orgulho: "endireitou os ombros", ternura: "sorriu de leve", paz: "fechou os olhos por um instante", coragem: "deu um passo à frente", calma: "respirou fundo", alegria: "riu sem perceber" };
  var TRANSICOES = ["Na manhã seguinte,", "Horas depois,", "Ao cair da noite,", "Dias se passaram.", "Pouco depois,", "Quando o sol nasceu,"];
  var BEATS = {
    "N1.referencia": { pre: () => true, efeito: () => {
    }, moldes: ["Havia em {L} uma paz que ninguém questionava.", "{L} permanecia igual havia muitos anos.", "Em {L}, todos se conheciam.", "Nada de novo acontecia em {L} havia muito tempo.", "As árvores de {L} cresciam havia séculos.", "As águas de {L} eram calmas naquele tempo."] },
    "N1.identidade": { pre: () => true, efeito: () => {
    }, moldes: ["{P} era conhecid{a:P} em {L} por nunca desistir.", "{P} era conhecid{a:P} por proteger {L} como ninguém.", "Todos sabiam que {P} guardava {O}.", "{P} era {a:P} mais teimos{a:P} de {L}."] },
    "N1.vinculo": { pre: (w) => !!w.B, efeito: () => {
    }, moldes: ["{P} e {B} eram amig{os:PB} desde a infância.", "{B} vivia ao lado de {P} desde sempre.", "{P} confiava em {B} mais do que em qualquer pessoa.", "{B} e {P} nunca se separavam."] },
    "N2.perda": { pre: (w) => w.objeto.dono === "P", efeito: (w) => {
      w.objeto.dono = "A";
      w.Q.push("recuperar");
    }, moldes: ["Durante a noite, {A} roubou {O} de {P}.", "{A} invadiu {L} e levou {O}.", "Quando {P} voltou, {O} tinha desaparecido."] },
    "N2.ameaca": { pre: (w) => w.vivo.A, efeito: (w) => {
      w.Q.push("ameaça");
    }, moldes: ["— Se você vier atrás de mim, vai se arrepender — ameaçou {A}.", "{A} ameaçou destruir {L} inteir{a:L}.", "Uma mensagem de {A} chegou: ninguém estaria a salvo."] },
    "N2.escalacao": { pre: (w) => w.Q.length > 0, efeito: (w) => {
      if (w.B) w.ferido.B = true;
    }, moldes: ["E, como se não bastasse, {A} feriu {B}.", "A situação piorou: {A} atacou {B} pelas costas.", "Como se não bastasse, {B} caiu doente."], so: (w) => !!w.B },
    "N2.crise": { pre: () => true, efeito: () => {
    }, moldes: ["De repente, o teto de {L} desabou.", "Um incêndio se espalhou por {L} em segundos.", "De repente, uma tempestade violenta caiu sobre {L}.", "De repente, o chão de {L} começou a tremer.", "Uma enchente invadiu {L} durante a noite.", "As águas de {L} subiram de repente.", "Um deslizamento de terra atingiu {L}."] },
    "N3.objetivo": { pre: (w) => w.objeto.dono !== "P", efeito: (w) => {
      w.T = "recuperar";
    }, moldes: ["{P} precisava recuperar {O} antes do amanhecer.", "{P} jurou que traria {O} de volta.", "{P} decidiu ir atrás de {A}.", "{P} prometeu que encontraria {O}, custasse o que custasse.", "{P} resolveu recuperar {O} com as próprias mãos."] },
    "N3.plano": { pre: (w) => w.T, efeito: () => {
    }, moldes: ["{P} traçou um plano: primeiro {L2}, depois {A}.", "{M} explicou a {P} o caminho até {L2}.", "{P} e {M} combinaram um plano para chegar a {L2}.", "O plano era simples: entrar em {L2} sem ser vist{a:P}."], so: () => true },
    "N3.travessia": { pre: (w) => w.T, efeito: (w) => {
      w.lugar = w.proxLugar();
    }, moldes: ["{P} atravessou {L2} em direção ao esconderijo de {A}.", "{P} partiu rumo a {L2} sem olhar para trás.", "{P} seguiu em busca de {A} até {L2}.", "{P} viajou dias inteiros até chegar a {L2}.", "{P} deixou {L} para trás e partiu para {L2}.", "{P} cruzou {L2} de barco.", "{P} subiu pelas trilhas de {L2}."] },
    "N3.busca": { pre: (w) => w.T, efeito: () => {
    }, moldes: ["{P} vasculhou {L} em busca de qualquer sinal de {O}.", "{P} procurou {A} por tod{a:L} {L}.", "{P} procurou pistas de {O} em cada canto de {L}."] },
    "N4.obstaculo": { pre: (w) => w.T, efeito: (w) => {
      w.custos++;
    }, moldes: ["Mas a ponte tinha caído, e o caminho estava bloqueado.", "Uma tempestade impediu {P} de seguir adiante.", "Por mais que tentasse, {P} não conseguia passar.", "Os guardas não deixaram {P} passar.", "Um desabamento fechou o caminho até {L2}.", "Os guardas de {A} impediram {P} de entrar em {L2}.", "A correnteza de {L} impedia {P} de atravessar.", "Os espinhos de {L} fecharam o caminho de {P}."] },
    "N4.confronto": { pre: (w) => w.vivo.A && w.vivo.P, efeito: (w) => {
      w.ferido.P = true;
      w.custos++;
    }, moldes: ["{A} atacou {P} antes que {ele:P} pudesse reagir.", "{P} e {A} lutaram até o chão tremer.", "{A} enfrentou {P} no meio de {L}.", "{A} desafiou {P} para um duelo.", "{P} enfrentou {A} cara a cara.", "{A} atacou {P} no meio de {L}.", "{P} e {A} se enfrentaram diante de todos em {L}.", "{A} e {P} lutaram sob as árvores de {L}.", "{P} ergueu {O} contra {A}."] },
    "N4.cerco": { pre: (w) => w.vivo.A, efeito: (w) => {
      w.custos++;
    }, moldes: ["Os homens de {A} cercaram {P} por todos os lados.", "{P} ficou encurralad{a:P} entre as paredes de {L}.", "Os soldados de {A} fecharam todas as saídas.", "{P} se viu cercad{a:P} pelos aliados de {A}."] },
    "N5.pista": { pre: () => true, efeito: (w) => {
      w.sabe.add("pista");
    }, moldes: ["{P} encontrou pegadas que levavam a {L2}.", "{P} notou uma marca estranha no chão de {L}.", "Um velho contou a {P} que tinha visto {A} rumo a {L2}.", "{P} achou pegadas na lama de {L}."] },
    "N5.descoberta": { pre: (w) => w.sabe.has("pista") || w.mentira, efeito: (w) => {
      w.sabe.add("verdade");
      w.mentira = false;
    }, moldes: ["{P} descobriu que {A} tinha escondido {O} em {L2}.", "{P} percebeu que tinha sido enganad{a:P} desde o começo.", "Foi então que a verdade veio à tona.", "{P} descobriu onde {A} escondia {O}.", "Só então {P} entendeu o que {A} queria de verdade.", "{P} descobriu que {A} estava em {L2}.", "{P} descobriu que {O} nunca tinha saído de {L}.", "{P} descobriu em {O} onde {A} se escondia."] },
    "N5.segredo": { pre: (w) => !!w.M, efeito: (w) => {
      w.sabe.add("segredo");
    }, moldes: ["— Fui eu quem deixou {A} entrar — confessou {M}.", "{M} revelou a {P} o segredo de {O}.", "{M} confessou que conhecia {A} desde a juventude.", "— Eu sei onde {O} está — admitiu {M}.", "{M} revelou a {P} que {A} já tinha estado em {L}.", "— Eu sei quem levou {O} — confessou {M}."], so: (w) => !!w.M },
    "N9.mentira": { pre: (w) => w.vivo.A, efeito: (w) => {
      w.mentira = true;
      w.Q.push("verdade");
    }, moldes: ["{A} mentiu sobre o paradeiro de {O}.", "{A} fingiu ser um aliado de {P}.", "{A} espalhou o boato de que {P} era um traidor.", "{A} enganou {P} com uma promessa falsa.", "{A} mentiu para {P} sobre {O}.", "{A} enganou {P} sobre o caminho até {L2}."] },
    "N10.encruzilhada": { pre: (w) => w.T, efeito: (w) => {
      w.dilema = true;
    }, moldes: ["O caminho se dividia em duas trilhas.", "{P} podia salvar {B} ou alcançar {A}, mas não as duas coisas.", "Havia dois caminhos, e só um levava a {A}.", "Em {L}, o caminho se dividia em dois.", "Na saída de {L}, havia duas trilhas."] },
    "N6.escolha": { pre: (w) => w.dilema, efeito: (w) => {
      w.dilema = false;
    }, moldes: ["{P} escolheu a trilha da esquerda, deixando a outra para trás.", "Entre {B} e {O}, {P} ficou com {B}.", "{P} decidiu seguir sozinh{a:P}.", "{P} escolheu proteger {B} em vez de perseguir {A}.", "Sem hesitar, {P} preferiu o caminho mais curto."] },
    "N6.decisao": { pre: () => true, efeito: () => {
    }, moldes: ["{P} decidiu enfrentar {A} de uma vez.", "Depois de muito pensar, {P} abriu mão do medo e avançou.", "{P} resolveu que não fugiria mais.", "Naquela noite, {P} tomou sua decisão: ia até o fim.", "{P} decidiu que enfrentaria {A} em {L}.", "{P} resolveu que não fugiria mais de {A}."] },
    "N7.sucesso": { pre: (w) => w.vivo.P, efeito: (w) => {
      w.objeto.dono = "P";
      w.fechar();
    }, moldes: ["Por fim, {P} derrotou {A} e recuperou {O}.", "Finalmente, {P} conseguiu trazer {O} de volta.", "{P} venceu {A} e retomou {O}."] },
    "N7.fracasso": { pre: () => true, efeito: (w) => {
      w.fechar();
    }, moldes: ["{P} tentou com todas as forças, mas falhou.", "O plano deu errado, e {A} escapou com {O}.", "Apesar de tudo, {P} perdeu a luta.", "{A} venceu, e {P} ficou sem nada."] },
    "N7.acordo": { pre: (w) => w.vivo.A, efeito: (w) => {
      w.fechar();
    }, moldes: ["No fim, {P} e {A} fizeram as pazes.", "{P} e {A} selaram um acordo de paz.", "{P} e {A} chegaram a um acordo.", "Depois de muito discutir, {P} e {A} fizeram um pacto."] },
    "N7.resgate": { pre: (w) => !!w.B, efeito: (w) => {
      w.ferido.B = false;
      w.fechar();
    }, moldes: ["{P} salvou {B} no último instante.", "{P} resgatou {B} das ruínas de {L}.", "{P} tirou {B} do perigo a tempo.", "No último segundo, {P} libertou {B}."], so: (w) => !!w.B },
    "N8.custo": { pre: () => true, efeito: () => {
    }, moldes: ["A vitória custou caro: {P} nunca mais seria {a:P} mesm{a:P}.", "O preço da vitória foi alto para {P}.", "A vitória deixou cicatrizes em {P}.", "{P} venceu, mas perdeu muito pelo caminho."] },
    "N8.recompensa": { pre: () => true, efeito: () => {
    }, moldes: ["Como recompensa, {L} inteir{a:L} celebrou o nome de {P}.", "Em troca, {M} entregou a {P} a chave de {L}.", "Como recompensa, {P} recebeu a gratidão de todos.", "{P} foi recebid{a:P} com festa por todos."] },
    "N8.alteracao": { pre: () => true, efeito: () => {
    }, moldes: ["Desde aquele dia, {L} nunca mais foi {a:L} mesm{a:L}.", "Por isso, {P} passou a ser lembrad{a:P} por todos.", "Depois daquilo, {P} nunca mais foi {a:P} mesm{a:P}.", "A partir daquele dia, tudo mudou para {P}."] },
    // v1.4: beats para sequências longas (cada sequência abre uma questão e a fecha)
    "N1.regra": { pre: () => true, efeito: () => {
    }, moldes: ["Em {L}, ninguém saía depois do anoitecer.", "A lei de {L} proibia carregar armas."] },
    "N2.oportunidade": { pre: (w) => w.T, efeito: () => {
    }, moldes: ["{P} ouviu falar de uma passagem secreta.", "Um velho mercador ofereceu ajuda a {P}.", "Um desconhecido ofereceu ajuda a {P}.", "Em {L}, {P} ouviu falar de uma passagem secreta.", "Um velho de {L} ofereceu ajuda a {P}."] },
    "N3.fuga": { pre: (w) => w.vivo.P, efeito: () => {
    }, moldes: ["{P} fugiu antes que {A} voltasse.", "{P} escapou por pouco, sem fôlego.", "{P} conseguiu fugir pela saída dos fundos.", "{P} correu sem olhar para trás.", "{P} escapou de {A} pela janela.", "{P} fugiu de {L} antes do amanhecer.", "{P} escapou das mãos de {A}.", "{P} fugiu de {A} pelos fundos de {L}.", "{P} escapou de {L} por uma passagem estreita.", "{P} fugiu a nado pelas águas de {L}.", "{P} fugiu por entre as árvores de {L}."] },
    "N4.bloqueio": { pre: (w) => w.T, efeito: (w) => {
      w.custos++;
    }, moldes: ["Os guardas de {A} bloquearam a entrada de {L}.", "Uma muralha de pedra bloqueava a passagem.", "Um portão de ferro trancava a entrada.", "A passagem estava bloqueada por rochas.", "Os guardas de {A} bloquearam a saída de {L}."] },
    "N5.confirmacao": { pre: (w) => w.sabe.has("pista"), efeito: (w) => {
      w.sabe.add("verdade");
    }, moldes: ["As marcas confirmaram o que {P} suspeitava."] },
    "N6.priorizacao": { pre: (w) => w.T, efeito: () => {
    }, moldes: ["{P} decidiu que {O} vinha antes de tudo.", "Para {P}, recuperar {O} era o que mais importava agora.", "Acima de qualquer coisa, {P} queria {O} de volta.", "Para {P}, {B} vinha em primeiro lugar."] },
    "N8.pendencia": { pre: () => true, efeito: () => {
    }, moldes: ["Mas {A} ainda estava solt{a:A}, em algum lugar.", "Ainda assim, uma pergunta ficou sem resposta.", "Mas {A} ainda estava por aí.", "Nada estava resolvido de verdade."] },
    "N10.nova_rota": { pre: (w) => w.T, efeito: () => {
    }, moldes: ["{P} encontrou outro caminho, mais longo e mais perigoso.", "Sem alternativa, {P} seguiu por uma trilha esquecida.", "{P} tomou outro rumo, pelas montanhas.", "{P} encontrou um atalho que ninguém usava.", "Sem alternativa, {P} seguiu por uma trilha esquecida rumo a {L2}.", "{P} encontrou outro caminho até {L2}."] },
    "N11.dissipacao": { pre: () => true, efeito: () => {
    }, moldes: ["Com o passar dos anos, o rancor entre {P} e {A} foi passando.", "Aos poucos, o medo de {P} se dissolveu.", "Com o tempo, a raiva de {P} desapareceu.", "Pouco a pouco, a dor de {P} foi passando."] }
  };
  var DESFECHO = {
    sucesso: ["N7.sucesso", "N8.recompensa"],
    fracasso: ["N7.fracasso", "N8.alteracao"],
    acordo: ["N7.acordo", "N11.dissipacao"],
    sacrificio: ["N7.sucesso", "N8.custo"],
    revelacao: ["N5.descoberta", "N8.alteracao"],
    resgate: ["N7.resgate", "N8.alteracao"]
  };
  var BLOCOS = [
    ["N4.obstaculo"],
    ["N4.confronto"],
    ["N4.cerco"],
    ["N5.pista", "N5.descoberta"],
    ["N9.mentira", "N5.descoberta"],
    ["N10.encruzilhada", "N6.escolha"],
    ["N2.escalacao"],
    ["N3.travessia"],
    ["N3.busca", "N5.pista"],
    ["N5.segredo"],
    ["N2.crise"],
    ["N2.ameaca"]
  ];
  function mundo(ficha) {
    const w = {
      B: !!ficha.papel.B,
      M: !!ficha.papel.M,
      objeto: { dono: "P" },
      vivo: { P: true, A: true, B: true, M: true },
      ferido: {},
      Q: [],
      T: null,
      sabe: /* @__PURE__ */ new Set(),
      mentira: false,
      dilema: false,
      custos: 0,
      li: 0,
      lugares: ficha.lugares
    };
    w.lugar = ficha.lugares[0];
    w.proxLugar = () => ficha.lugares[Math.min(ficha.lugares.length - 1, ++w.li)];
    w.fechar = () => {
      w.Q = [];
      w.T = null;
    };
    return w;
  }
  function simular(ficha, enredo) {
    const w = mundo(ficha);
    for (const b of enredo) {
      const B = BEATS[b];
      if (!B || !B.pre(w) || B.so && !B.so(w)) return null;
      B.efeito(w);
    }
    return w;
  }
  var tensaoDe = (enredo) => {
    let t = 0;
    return enredo.map((b) => {
      const n = b.split(".")[0];
      t = Math.max(0, Math.min(1, t * 0.92 + PRIMITIVAS[n].tensao));
      return t;
    });
  };
  function pontuar2(enredo, w) {
    const t = tensaoDe(enredo);
    const n = t.length;
    const alvo = t.map((_, i) => {
      const x = i / (n - 1);
      return x < 0.75 ? 0.15 + 0.85 * (x / 0.75) : 1 - 2.4 * (x - 0.75);
    });
    const erro = t.reduce((s, v, i) => s + (v - Math.max(0, alvo[i])) ** 2, 0) / n;
    const variedade = new Set(enredo.map((b) => b.split(".")[0])).size / 11;
    const repet = enredo.filter((b, i) => i && b === enredo[i - 1]).length;
    const climax = t.indexOf(Math.max(...t)) / (n - 1);
    return 1 - erro * 2 + variedade * 0.5 - repet * 0.3 - Math.abs(climax - 0.75) * 0.6 - (w.Q.length ? 0.5 : 0);
  }
  function planejar(ficha, rnd, tentativas = 60) {
    const [res2, con] = DESFECHO[ficha.destino] || DESFECHO.sucesso;
    const meio = Math.max(2, (ficha.cenas || 5) - 2);
    let melhor = null;
    for (let k = 0; k < tentativas; k++) {
      const enredo = ["N1.referencia", "N1.identidade"];
      if (ficha.papel.B) enredo.push("N1.vinculo");
      enredo.push(rnd() < 0.7 ? "N2.perda" : "N2.ameaca", "N3.objetivo");
      if (ficha.lugares.length > 1) enredo.push("N3.travessia");
      if (ficha.papel.M && rnd() < 0.6) enredo.push("N3.plano");
      for (let j = 0; j < meio; j++) enredo.push(...rnd.escolher(BLOCOS));
      enredo.push("N6.decisao", "N4.confronto", res2, con);
      const w = simular(ficha, enredo);
      if (!w) continue;
      const nota = pontuar2(enredo, w);
      if (!melhor || nota > melhor.nota) melhor = { enredo, nota, mundo: w };
    }
    return melhor;
  }
  function preencher(molde, ficha, lugar, lugar2) {
    const p = ficha.papel;
    const fem = (k) => p[k]?.genero === "f";
    let s = molde.replace(/\{a:L\}/g, () => ehFem(lugar) ? "a" : "o").replace(/\{os:(\w)(\w)\}/g, (_, x, y) => fem(x) && fem(y) ? "as" : "os").replace(/\{a:(\w)\}/g, (_, k) => fem(k) ? "a" : "o").replace(/\{ele:(\w)\}/g, (_, k) => fem(k) ? "ela" : "ele").replace(/\{([PABM])\}/g, (_, k) => p[k]?.nome || "alguém").replace(/\{O\}/g, artigo(ficha.objeto)).replace(/\{L\}/g, artigo(lugar)).replace(/\{L2\}/g, artigo(lugar2));
    return cap(contrair(s));
  }
  function escrever(ficha0, ler = null) {
    const ficha = normalizarFicha(ficha0);
    const rnd = gerador(ficha.semente);
    const plano = planejar(ficha, rnd);
    if (!plano) return { erro: "Nenhum enredo coerente com essa ficha. Acrescente um aliado ou mais lugares." };
    const tom = TOM[ficha.tom] || TOM.aventura;
    const usados = /* @__PURE__ */ new Set();
    const frases = [];
    const w = mundo(ficha);
    let cena = 0;
    const porCena = Math.ceil(plano.enredo.length / (ficha.cenas || 5));
    if (ficha.inicio) frases.push({ texto: cap(ficha.inicio.trim().replace(/([^.!?])$/, "$1.")), beat: null, d: "D3" });
    frases.push({ texto: cap(contrair(`${artigo(w.lugar)} era ${concordarCom(rnd.escolher(tom.adjL), ehFem(w.lugar))}.`)), beat: null, d: "D2.2" });
    plano.enredo.forEach((b, i) => {
      if (i && i % porCena === 0) {
        cena++;
        frases.push({ texto: "◇◇◇", beat: null, d: "D8.3" });
        const novo = (lst) => {
          const l = lst.filter((x2) => !usados.has(x2));
          const x = rnd.escolher(l.length ? l : lst);
          usados.add(x);
          return x;
        };
        const tr = novo(TRANSICOES);
        frases.push({ texto: /,$/.test(tr) ? tr.replace(/,$/, `, ${novo(tom.ceu.filter((c) => combina(tr, c))).replace(/^(\p{Lu})/u, (m) => m.toLowerCase())}`) : `${tr} ${novo(tom.ceu)}`, beat: null, d: "D8.1" });
      }
      const r = realizarBeat(b, w, ficha, rnd, usados, ler);
      frases.push({ ...r, cena });
      const int = interior(b, rnd, usados, tom, ficha);
      if (int) frases.push(int);
    });
    const texto = frases.map((f) => f.texto).join(" ").replace(/ ?◇◇◇ ?/g, "\n\n◇◇◇\n\n");
    const comBeat = frases.filter((f) => f.beat);
    return {
      texto,
      frases,
      plano: plano.enredo,
      nota: Math.round(plano.nota * 100) / 100,
      tensao: tensaoDe(plano.enredo),
      fidelidade: ler ? Math.round(comBeat.filter((f) => f.confirmada).length / comBeat.length * 100) : null,
      semente: ficha.semente,
      ficha
    };
  }
  var USA_OBJETO_P = /* @__PURE__ */ new Set(["{P} ergueu {O} contra {A}.", "{P} descobriu em {O} onde {A} se escondia.", "Todos sabiam que {P} guardava {O}."]);
  function interior(b, rnd, usados, tom, ficha, prob = 0.55) {
    const n = b.split(".")[0];
    const carga2 = ["N2", "N4", "N9"].includes(n) || ["N7.fracasso", "N8.custo", "N8.pendencia"].includes(b) ? -1 : ["N7", "N5"].includes(n) ? 1 : 0;
    if (!carga2 || rnd() >= prob) return null;
    const extra = EMO_EXTRA[ficha.tom] || [[], []];
    const todas = carga2 < 0 ? [...tom.emoNeg, ...extra[0]] : [...tom.emoPos, ...extra[1]];
    const lst = todas.filter((e) => !usados.has("emo:" + e));
    const emo = rnd.escolher(lst.length ? lst : todas);
    usados.add("emo:" + emo);
    if (!lst.length) {
      for (const e of todas) if (e !== emo) usados.delete("emo:" + e);
    }
    const P = ficha.papel.P;
    const gestos = [GESTO[emo] || "respirou fundo", ...GESTOS_EXTRA[emo] || []];
    const quadro = QUADROS_INTERIOR[Math.floor(rnd() * QUADROS_INTERIOR.length)];
    const G = gestos[Math.floor(rnd() * gestos.length)];
    const Gini = /^(o|a|os|as) /.test(G) ? G : `${P.nome} ${G}`;
    const texto = quadro.startsWith("{G}") ? quadro.replace("{G}", cap(Gini)) : quadro.replace("{G}", G);
    return { texto: cap(texto.replace("{P}", P.nome).replace("{aE}", artigo(emo)).replace("{E}", emo)), beat: null, d: "D4.6" };
  }
  function realizarBeat(b, w, ficha, rnd, usados, ler) {
    const B = BEATS[b];
    const lugarAntes = w.lugar;
    const lugar2 = ficha.lugares[Math.min(ficha.lugares.length - 1, w.li + 1)];
    B.efeito(w);
    const L2 = b === "N3.travessia" ? lugarAntes : w.lugar;
    const L22 = b === "N3.travessia" ? w.lugar : lugar2;
    const recusados = [];
    const comSentido = B.moldes.filter((m) => {
      const motivo = (USA_OBJETO_P.has(m) && w.objeto.dono !== "P" ? `${ficha.papel.P?.nome} não está com ${ficha.objeto}` : null) || verificarMolde(m, { L: L2, L2: L22, O: ficha.objeto, papel: ficha.papel });
      if (motivo) recusados.push({ molde: m, motivo });
      return !motivo;
    });
    const base2 = comSentido.length ? comSentido : B.moldes;
    const novos = rnd.embaralhar(base2).filter((m) => !usados.has(m));
    const n = b.split(".")[0];
    let escolhida = null, molde = null, confirmada = false;
    for (const m of novos.length ? novos : rnd.embaralhar(base2)) {
      const t = preencher(m, ficha, L2, L22);
      if (!escolhida) {
        escolhida = t;
        molde = m;
      }
      if (!ler || ler(t) === n) {
        escolhida = t;
        molde = m;
        confirmada = !!ler;
        break;
      }
    }
    usados.add(molde);
    return { texto: escolhida, beat: b, n, papel: nomePapel(n, b.split(".")[1]), confirmada, molde, recusados, semSentido: !comSentido.length };
  }
  function normalizarFicha(f = {}) {
    const ps = (f.personagens && f.personagens.length ? f.personagens : [{ nome: "Kenji", genero: "m", papel: "protagonista" }, { nome: "Sora", genero: "f", papel: "antagonista" }]).map((p) => ({ nome: String(p.nome || "").trim() || "Alguém", genero: p.genero === "f" ? "f" : "m", papel: p.papel || "protagonista" }));
    const por = (r) => ps.find((p) => p.papel === r);
    const papel = { P: por("protagonista") || ps[0], A: por("antagonista") || ps.find((p) => p !== ps[0]) || { nome: "o inimigo", genero: "m" }, B: por("aliado"), M: por("mentor") };
    const lugares = (f.lugares && f.lugares.length ? f.lugares : ["vila", "floresta", "castelo"]).map((x) => String(x).trim()).filter(Boolean);
    return { ...f, personagens: ps, papel, lugares, objeto: (f.objeto || "espada").trim(), destino: f.destino || "sucesso", tom: f.tom || "aventura", cenas: Math.max(3, Math.min(12, Number(f.cenas) || 5)), semente: String(f.semente ?? "mesa") };
  }
  var T = (s) => new Set(s.split(" "));
  var TRACOS_LUGAR = {
    coberto: T("castelo cripta masmorra caverna torre templo santuário biblioteca academia taverna palácio estação escola fortaleza cabana catedral mina farol abadia mosteiro prisão quartel moinho mansão teatro igreja celeiro armazém estalagem"),
    aberto: T("vila floresta montanha vale deserto ponte porto cidade ilha pântano praça mercado arena ruína jardim muralha oásis geleira vulcão aldeia capital fronteira estrada clareira cemitério lago rio praia lagoa bosque colina planície selva fazenda cais acampamento labirinto"),
    habitado: T("vila cidade aldeia capital porto mercado praça taverna academia escola palácio castelo estação abadia mosteiro prisão quartel fazenda cais mansão teatro igreja estalagem acampamento"),
    queima: T("vila floresta castelo torre templo santuário biblioteca academia taverna palácio estação escola cabana catedral abadia mercado aldeia cidade capital navio jardim bosque selva mosteiro quartel fazenda moinho mansão teatro igreja celeiro armazém estalagem acampamento"),
    aquatico: T("porto ilha navio lago rio praia lagoa cais pântano oásis"),
    natural: T("floresta montanha vale bosque colina planície selva clareira pântano jardim geleira vulcão"),
    desaba: T("castelo cripta masmorra caverna torre templo santuário biblioteca academia taverna palácio estação escola fortaleza cabana catedral mina farol abadia ponte muralha ruína mosteiro prisão quartel moinho mansão teatro igreja celeiro armazém estalagem")
  };
  var TRACOS_OBJETO = {
    joia: T("anel colar amuleto medalhão tiara bracelete coroa talismã pingente broche gema"),
    arma: T("espada adaga escudo arco lança machado cajado báculo elmo punhal sabre foice besta"),
    escrito: T("livro diário carta pergaminho grimório mapa tomo selo"),
    magico: T("amuleto grimório orbe cristal talismã báculo cetro espelho máscara pedra gema sino harpa flauta pena"),
    guardavel: T("espada adaga anel colar amuleto mapa chave livro diário carta relicário coroa cetro medalhão pergaminho grimório cálice selo frasco máscara tiara bracelete talismã espelho cristal orbe tomo pingente broche punhal sabre pena relógio pedra gema flauta")
  };
  var EXIGE = {
    "Em {L}, todos se conheciam.": { L: "habitado" },
    "De repente, o teto de {L} desabou.": { L: "coberto" },
    "Um incêndio se espalhou por {L} em segundos.": { L: "queima" },
    "{P} atravessou {L2} em direção ao esconderijo de {A}.": { L2: "aberto" },
    "{P} ficou encurralad{a:P} entre as paredes de {L}.": { L: "coberto" },
    "Em troca, {M} entregou a {P} a chave de {L}.": { L: "coberto" },
    "Como recompensa, {L} inteir{a:L} celebrou o nome de {P}.": { L: "habitado" },
    "{P} resgatou {B} das ruínas de {L}.": { L: "desaba" },
    "Todos sabiam que {P} guardava {O}.": { O: "guardavel" },
    "{M} revelou a {P} o segredo de {O}.": { O: "magico" },
    "{A} ameaçou destruir {L} inteir{a:L}.": { L: "habitado" },
    "Em {L}, ninguém saía depois do anoitecer.": { L: "habitado" },
    "A lei de {L} proibia carregar armas.": { L: "habitado" },
    "{P} conseguiu fugir pela saída dos fundos.": { L: "coberto" },
    "Os guardas de {A} bloquearam a entrada de {L}.": { L: "coberto" },
    "{P} decidiu que {O} vinha antes de tudo.": { O: "guardavel" },
    "Uma enchente invadiu {L} durante a noite.": { L: "habitado" },
    "As árvores de {L} cresciam havia séculos.": { L: "natural" },
    "As águas de {L} eram calmas naquele tempo.": { L: "aquatico" },
    "As águas de {L} subiram de repente.": { L: "aquatico" },
    "Um deslizamento de terra atingiu {L}.": { L: "natural" },
    "{P} cruzou {L2} de barco.": { L2: "aquatico" },
    "{P} subiu pelas trilhas de {L2}.": { L2: "natural" },
    "A correnteza de {L} impedia {P} de atravessar.": { L: "aquatico" },
    "Os espinhos de {L} fecharam o caminho de {P}.": { L: "natural" },
    "{P} achou pegadas na lama de {L}.": { L: "natural" },
    "{P} fugiu a nado pelas águas de {L}.": { L: "aquatico" },
    "{P} fugiu por entre as árvores de {L}.": { L: "natural" },
    "{A} e {P} lutaram sob as árvores de {L}.": { L: "natural" },
    "{P} ergueu {O} contra {A}.": { O: "arma" },
    "{P} descobriu em {O} onde {A} se escondia.": { O: "escrito" },
    "{P} fugiu de {A} pelos fundos de {L}.": { L: "coberto" },
    "Os guardas de {A} bloquearam a saída de {L}.": { L: "coberto" },
    "Um velho de {L} ofereceu ajuda a {P}.": { L: "habitado" },
    "{P} escapou de {A} pela janela.": { L: "coberto" },
    "Os soldados de {A} fecharam todas as saídas.": { L: "coberto" },
    "{P} foi recebid{a:P} com festa por todos.": { L: "habitado" }
  };
  var CONHECIDOS_L = new Set(Object.values(TRACOS_LUGAR).flatMap((x) => [...x]).concat("navio arena cemitério".split(" ")));
  var CONHECIDOS_O = new Set(Object.values(TRACOS_OBJETO).flatMap((x) => [...x]).concat("lanterna bússola baú cofre".split(" ")));
  var base = (v) => String(v || "").toLowerCase().replace(/^(o|a|os|as) /, "").trim();
  var cabe = (molde, slot, valor) => {
    const req = EXIGE[molde]?.[slot];
    if (!req) return true;
    const v = base(valor);
    const [tracos, conhecidos] = slot === "O" ? [TRACOS_OBJETO, CONHECIDOS_O] : [TRACOS_LUGAR, CONHECIDOS_L];
    if (!conhecidos.has(v)) return true;
    return tracos[req].has(v);
  };
  var NOME_SLOT = { P: "protagonista", A: "antagonista", B: "aliado", M: "mentor" };
  function verificarMolde(molde, { L: L2, L2: L22, O, papel } = {}) {
    if (papel) {
      for (const k of new Set((molde.match(/\{([PABM])\}/g) || []).map((x) => x[1]))) if (!papel[k]) return `falta ${NOME_SLOT[k]}`;
    }
    if (L22 != null && /\{L2\}/.test(molde) && L2 != null && base(L22) === base(L2)) return "próximo lugar igual ao atual";
    for (const [slot, v] of [["L", L2], ["L2", L22], ["O", O]]) {
      if (v == null || !new RegExp(`\\{${slot}\\}`).test(molde) && !EXIGE[molde]?.[slot]) continue;
      if (!cabe(molde, slot, v)) return `${slot === "O" ? "objeto" : "lugar"} "${v}" não é ${EXIGE[molde][slot]}`;
    }
    return null;
  }
  var SILABAS = "a ka ki ko ku sa shi su ta to na ni no ha hi ho ma mi mo ya yu yo ra ri ro ru re ke se te ne me ze ji da do ga go ba bo".split(" ");
  var NOMES_BASE = "Kenji Sora Yuki Haru Rin Aiko Takeshi Mei Ren Hana Daichi Kaori Sakura Riku Akira Emi Kaito Nami Shun Yuna Gojo Megumi Nobara Yuji Maki Toji Naoya Sayaka Kenta Hiro Lin Rei Ayumi Shoto Mai Hinata Riko Kaede Tadashi Mizuki Ana Bruno Carla Diego Elisa Felipe Gabriela Heitor Iara João Lara Mateus Nina Otávio Paula Rafael Sofia Tiago Vitória".split(" ");
  var NOMES_GERADOS = SILABAS.flatMap((a) => SILABAS.map((b) => (a + b)[0].toUpperCase() + (a + b).slice(1)));
  var BANCO = {
    nomes: [.../* @__PURE__ */ new Set([...NOMES_BASE, ...NOMES_GERADOS])],
    lugares: "vila floresta castelo cripta masmorra caverna torre templo santuário porto cidade montanha vale deserto ponte biblioteca academia taverna palácio ruína ilha pântano estação escola praça mercado navio arena fortaleza cabana catedral mina farol abadia cemitério jardim muralha oásis geleira vulcão aldeia capital fronteira estrada clareira lago rio praia lagoa bosque colina planície selva mosteiro prisão quartel fazenda moinho cais mansão teatro igreja celeiro armazém estalagem acampamento labirinto".split(" "),
    objetos: "espada adaga anel colar amuleto mapa chave livro diário carta relicário coroa cetro lanterna bússola medalhão pergaminho grimório escudo arco cálice selo frasco máscara elmo machado lança tiara bracelete talismã espelho cristal orbe tomo baú cofre báculo cajado pingente broche punhal sabre foice besta pena relógio pedra gema sino harpa flauta".split(" ")
  };
  var arranjo = (n, k) => {
    let r = 1n;
    for (let i = 0; i < k; i++) r *= BigInt(n - i);
    return r;
  };
  var cacheEspaco = /* @__PURE__ */ new WeakMap();
  function espacoDoMolde(m, banco) {
    let porBanco = cacheEspaco.get(banco);
    if (!porBanco) cacheEspaco.set(banco, porBanco = /* @__PURE__ */ new Map());
    if (porBanco.has(m)) return porBanco.get(m);
    const pess = [...new Set((m.match(/\{([PABM])\}/g) || []).map((x) => x[1]))];
    const temL = /\{L\}/.test(m), temL2 = /\{L2\}/.test(m), temO = /\{O\}/.test(m);
    const nN = banco.nomes.length, nL = banco.lugares.length, nO = banco.objetos.length;
    const Ls = temL ? banco.lugares.filter((l) => cabe(m, "L", l)) : [null];
    const L2s = temL2 ? banco.lugares.filter((l) => cabe(m, "L2", l)) : [null];
    const pares = [];
    for (const a of Ls) for (const b of L2s) if (!(temL && temL2 && a === b)) pares.push([a, b]);
    const Os = temO ? banco.objetos.filter((o) => cabe(m, "O", o)) : [null];
    const pessBruto = (BigInt(nN) * 2n) ** BigInt(pess.length);
    const pessValido = arranjo(nN, pess.length) * 2n ** BigInt(pess.length);
    const bruto = pessBruto * BigInt(temL ? nL : 1) * BigInt(temL2 ? nL : 1) * BigInt(temO ? nO : 1);
    const valido = pessValido * BigInt(pares.length) * BigInt(Os.length);
    const recusas = {};
    if (pess.length > 1) recusas["mesmo nome em dois papéis"] = bruto - bruto / pessBruto * pessValido;
    const req = EXIGE[m] || {};
    for (const [slot, tr] of Object.entries(req)) {
      const fora = slot === "O" ? nO - Os.length : nL - (slot === "L" ? Ls.length : L2s.length);
      const total = slot === "O" ? nO : nL;
      if (fora > 0) recusas[`${slot === "O" ? "objeto" : "lugar"} sem o traço "${tr}" (${fora} de ${total})`] = bruto * BigInt(fora) / BigInt(total);
    }
    if (temL && temL2) recusas["ir para o mesmo lugar onde já está"] = bruto * BigInt(Ls.filter((l) => L2s.includes(l)).length) / BigInt(nL * nL);
    const e = { molde: m, pessoas: pess, bruto, valido, recusas, Ls, pares, Os };
    porBanco.set(m, e);
    return e;
  }
  function contarCombinacoes(banco = BANCO) {
    let frases = 0n, validas = 0n;
    const porBeat = {}, porBeatValido = {};
    for (const [k, b] of Object.entries(BEATS)) {
      let tot = 0n, ok = 0n;
      for (const m of b.moldes) {
        const e = espacoDoMolde(m, banco);
        tot += e.bruto;
        ok += e.valido;
      }
      porBeat[k] = tot;
      porBeatValido[k] = ok;
      frases += tot;
      validas += ok;
    }
    const tons = Object.values(TOM);
    const nL = BigInt(banco.lugares.length), nN = BigInt(banco.nomes.length);
    const apoio = BigInt(tons.reduce((s, t) => s + t.adjL.length, 0)) * nL + nN * 2n * BigInt(Object.keys(GESTO).length) + BigInt(TRANSICOES.length * tons.reduce((s, t) => s + t.ceu.length, 0));
    frases += apoio;
    validas += apoio;
    const media = validas / BigInt(Object.keys(BEATS).length);
    const paragrafos3 = media ** 3n;
    return { frases, validas, apoio, porBeat, porBeatValido, paragrafos: paragrafos3, palavrasReais: 54225151 };
  }
  function catalogoDeCombinacoes(banco = BANCO) {
    const linhas = [];
    for (const [k, b] of Object.entries(BEATS)) {
      for (const m of b.moldes) {
        const e = espacoDoMolde(m, banco);
        const n0 = k.split(".")[0];
        linhas.push({
          beat: k,
          operacao: n0,
          papel: nomePapel(n0, k.split(".")[1]),
          molde: m,
          exige: EXIGE[m] || {},
          pessoas: e.pessoas,
          bruto: e.bruto,
          valido: e.valido,
          taxa: e.bruto ? Number(e.valido * 10000n / e.bruto) / 100 : 100,
          recusas: Object.fromEntries(Object.entries(e.recusas).map(([r, v]) => [r, String(v)]))
        });
      }
    }
    const tot = contarCombinacoes(banco);
    return { linhas, brutas: tot.frases, validas: tot.validas, taxa: Number(tot.validas * 10000n / tot.frases) / 100 };
  }
  function decodificarMolde(k, m, e, n, banco) {
    n = BigInt(n);
    const ficha = { papel: {}, lugares: [], objeto: "" };
    const take = (r) => {
      const v = Number(n % BigInt(r));
      n /= BigInt(r);
      return v;
    };
    const [lugar, lugar2] = e.pares[take(e.pares.length)];
    ficha.objeto = e.Os[take(e.Os.length)] || "";
    const livres = [...banco.nomes];
    for (const s of e.pessoas) {
      const g = take(2);
      const i = take(livres.length);
      ficha.papel[s] = { nome: livres[i], genero: g ? "f" : "m" };
      livres.splice(i, 1);
    }
    const n0 = k.split(".")[0];
    return { beat: k, operacao: n0, papel: nomePapel(n0, k.split(".")[1]), molde: m, texto: preencher(m, ficha, lugar || "", lugar2 || "") };
  }
  function amostrarMolde(k, m, q = 5, semente = "amostra", banco = BANCO) {
    const e = espacoDoMolde(m, banco);
    const rnd = gerador(semente + "|" + m);
    const out = [];
    for (let i = 0; i < q; i++) {
      let n = 0n;
      for (let j = 0; j < 4; j++) n = n * 4294967296n + BigInt(Math.floor(rnd() * 4294967296));
      out.push(decodificarMolde(k, m, e, n % e.valido, banco));
    }
    return out;
  }
  function problemasDeForma(t) {
    const p = [];
    if (/[{}]/.test(t)) p.push("sobra de molde");
    if (/\b(de|em|por) (o|a|os|as) /.test(t)) p.push("contração esquecida");
    if (/(^|\s)a (o|os) /.test(t)) p.push("contração esquecida (ao)");
    if (/  /.test(t)) p.push("espaço duplo");
    if (/^[\p{Ll}]/u.test(t.replace(/^— /, ""))) p.push("começa com minúscula");
    return p;
  }
  function fraseNumero(N, banco = BANCO) {
    let n = BigInt(N);
    if (n < 0n) return null;
    for (const [k, b] of Object.entries(BEATS)) {
      for (const m of b.moldes) {
        const e = espacoDoMolde(m, banco);
        if (n >= e.valido) {
          n -= e.valido;
          continue;
        }
        return { numero: String(N), ...decodificarMolde(k, m, e, n, banco) };
      }
    }
    return null;
  }
  var SEQ_MEIO = {
    busca: { cenas: [["N3.busca"], ["N5.pista"], ["N5.descoberta"]], revela: true },
    mentira: { cenas: [["N9.mentira"], ["N5.descoberta"]], revela: true },
    segredo: { cenas: [["N5.segredo"], ["N6.priorizacao"]], revela: true, exige: "M" },
    dilema: { cenas: [["N10.encruzilhada"], ["N6.escolha"]], exige: "B" },
    obstaculo: { cenas: [["N4.obstaculo"], ["N10.nova_rota"]] },
    bloqueio: { cenas: [["N4.bloqueio"], ["N2.oportunidade", "N10.nova_rota"]] },
    confronto: { cenas: [["N4.confronto"], ["N3.fuga"]] },
    cerco: { cenas: [["N4.cerco"], ["N3.fuga"]] },
    escalacao: { cenas: [["N2.escalacao"], ["N3.fuga"]], exige: "B" },
    crise: { cenas: [["N2.crise"], ["N3.fuga"]] }
  };
  var PULOS_DE_ARCO = ["Meses se passaram.", "Um ano se passou.", "As estações mudaram, e a vida seguiu.", "Muito tempo depois, a calma voltou.", "Anos se passaram.", "Semanas se passaram sem notícias."];
  var MAIS_TRANSICOES = ["No dia seguinte,", "Mais tarde,", "Ao amanhecer,", "Naquela mesma noite,", "Algumas horas depois,", "De madrugada,", "Dois dias depois,", "Ao meio-dia,"];
  var ROMANO = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
  function planejarArco(fa, rnd, nSeq, destino, ultimo, primeiro) {
    const w = mundo(fa);
    const temMolde = (b, w2) => {
      const antes = w2.lugar;
      const L2 = fa.lugares[Math.min(fa.lugares.length - 1, w2.li + 1)];
      return BEATS[b].moldes.some((m) => !verificarMolde(m, { L: antes, L2: b === "N3.travessia" ? L2 : L2, O: fa.objeto, papel: fa.papel }));
    };
    const ok = (beats) => {
      const w2 = clonarMundo(w);
      for (const b of beats) {
        const B = BEATS[b];
        if (!B || !B.pre(w2) || B.so && !B.so(w2) || !temMolde(b, w2)) return false;
        B.efeito(w2);
      }
      return true;
    };
    const aplicar = (beats) => {
      for (const b of beats) BEATS[b].efeito(w);
    };
    const atos = [];
    const c1 = ["N1.referencia", "N1.identidade"];
    if (fa.papel.B && primeiro) c1.push("N1.vinculo");
    else if (rnd() < 0.5 && temMolde("N1.regra", w)) c1.push("N1.regra");
    const c2 = rnd() < 0.4 ? ["N2.ameaca", "N2.perda"] : ["N2.perda"];
    const c3 = ["N3.objetivo"];
    if (fa.papel.M && rnd() < 0.6) c3.push("N3.plano");
    aplicar([...c1, ...c2, ...c3]);
    atos.push({ ato: 1, sequencias: [{ tipo: "abertura", cenas: [c1, c2, c3] }] });
    const seqs2 = [];
    if (fa.lugares.length > 1) {
      const v = [["N3.travessia"], ["N4.obstaculo"], ["N10.nova_rota"]];
      if (ok(v.flat())) {
        aplicar(v.flat());
        seqs2.push({ tipo: "viagem", cenas: v });
      }
    }
    const meioIdx = Math.floor((nSeq + seqs2.length) / 2);
    let anterior = null, tentativas = 0;
    while (seqs2.length < nSeq + (fa.lugares.length > 1 ? 1 : 0) && tentativas++ < 200) {
      const querRevelar = seqs2.length === meioIdx;
      const pool = Object.keys(SEQ_MEIO).filter((k) => k !== anterior && (!querRevelar || SEQ_MEIO[k].revela) && (!SEQ_MEIO[k].exige || fa.papel[SEQ_MEIO[k].exige]));
      const tipo = rnd.escolher(pool);
      let cenas2 = SEQ_MEIO[tipo].cenas.map((c) => [...c]);
      if (tipo === "busca" && !ok(cenas2.flat())) continue;
      if (tipo === "mentira" && rnd() < 0.5) cenas2 = [["N9.mentira"], ["N5.pista"], ["N5.descoberta"]];
      if (!ok(cenas2.flat())) continue;
      aplicar(cenas2.flat());
      seqs2.push({ tipo, cenas: cenas2, pontoMedio: querRevelar || void 0 });
      anterior = tipo;
    }
    atos.push({ ato: 2, sequencias: seqs2 });
    let [res2, con] = DESFECHO[destino] || DESFECHO.sucesso;
    if (!ok(["N6.decisao", "N4.confronto", res2])) [res2, con] = DESFECHO.sucesso;
    const climax = [["N6.decisao"], ["N4.confronto", res2]];
    aplicar(climax.flat());
    const fim = [con];
    if (!ultimo && destino !== "fracasso" && rnd() < 0.7) fim.push("N8.pendencia");
    atos.push({ ato: 3, sequencias: [{ tipo: "clímax", cenas: climax }, { tipo: "desfecho", cenas: [fim] }] });
    return atos;
  }
  function clonarMundo(w) {
    const c = { ...w, objeto: { ...w.objeto }, vivo: { ...w.vivo }, ferido: { ...w.ferido }, Q: [...w.Q], sabe: new Set(w.sabe) };
    c.proxLugar = () => w.lugares[Math.min(w.lugares.length - 1, ++c.li)];
    c.fechar = () => {
      c.Q = [];
      c.T = null;
    };
    return c;
  }
  function escreverLonga(ficha0, ler = null) {
    const ficha = normalizarFicha(ficha0);
    const nArcos = Math.max(1, Math.min(12, Number(ficha0.arcos) || 3));
    const nSeq = Math.max(2, Math.min(8, Number(ficha0.sequencias) || 3));
    const marcadores = ficha0.marcadores !== false;
    const rnd = gerador(ficha.semente + "|longa");
    const tom = TOM[ficha.tom] || TOM.aventura;
    const usados = /* @__PURE__ */ new Set();
    const antags = ficha.personagens.filter((p) => p.papel === "antagonista");
    if (!antags.length) antags.push(ficha.papel.A);
    const extras = rnd.embaralhar(BANCO.lugares.filter((l) => !ficha.lugares.includes(l)));
    const todosLugares = [...ficha.lugares, ...extras];
    const objetosUsados = /* @__PURE__ */ new Set([ficha.objeto]);
    const frases = [];
    const plano = [];
    const id = { ato: 0, seq: 0, cena: 0, beat: 0 };
    let destinoAnterior = null, objeto = ficha.objeto;
    const transicoes = [...TRANSICOES, ...MAIS_TRANSICOES];
    const novo = (lst, chave2) => {
      const l = lst.filter((x2) => !usados.has(chave2 + x2));
      if (!l.length) for (const x2 of lst) usados.delete(chave2 + x2);
      const x = rnd.escolher(l.length ? l : lst);
      usados.add(chave2 + x);
      return x;
    };
    const P0 = ficha.papel.P;
    const H = { vida: "vivo", cicatrizes: [], objetos: [], antag: {}, conhecimento: [], aliados: [], registro: [] };
    const reg = (arco, entidade, componente, antes, depois, causa) => H.registro.push({ arco, entidade, componente, antes, depois, causa });
    const lembrar = (b, k, A, objeto2) => {
      if (b === "N2.perda") reg(k, objeto2, "dono", P0.nome, A.nome, "roubo");
      if (b === "N4.confronto" && H.vida === "vivo") {
        H.vida = "ferido";
        reg(k, P0.nome, "vida", "vivo", "ferido", `luta contra ${A.nome}`);
        H.ultimaLuta = A.nome;
      }
      if (b === "N8.custo") {
        H.cicatrizes.push(A.nome);
        reg(k, P0.nome, "traços", null, `cicatriz (${A.nome})`, "o preço da vitória");
      }
      if (b === "N7.sucesso" || b === "N7.resgate") {
        if (!H.objetos.includes(objeto2)) H.objetos.push(objeto2);
        H.antag[A.nome] = "derrotado";
        reg(k, objeto2, "dono", A.nome, P0.nome, "vitória");
        reg(k, A.nome, "estado", "livre", "derrotad" + (A.genero === "f" ? "a" : "o"), "clímax");
      }
      if (b === "N7.fracasso") {
        H.antag[A.nome] = "venceu:" + objeto2;
        reg(k, A.nome, "posse", null, objeto2, "fracasso de " + P0.nome);
      }
      if (b === "N7.acordo") {
        H.antag[A.nome] = "aliado";
        reg(k, A.nome, "relação", "hostil", "aliado", "acordo");
      }
      if (/^N5\.(descoberta|segredo|confirmacao)$/.test(b)) {
        H.conhecimento.push(`${b} (arco ${k + 1})`);
        reg(k, P0.nome, "conhecimento", null, b.split(".")[1], "arco " + (k + 1));
      }
    };
    const lembrancas = (k, A, objeto2) => {
      if (k === 0) return [];
      const out = [];
      const P = P0.nome;
      const ant = H.objetos.filter((o) => o !== objeto2 && !H.lembrados?.has(o)).slice(-1)[0];
      if (ant) {
        (H.lembrados || (H.lembrados = /* @__PURE__ */ new Set())).add(ant);
        out.push(`${P} ainda guardava ${artigo(ant)} da última aventura.`);
      }
      if (H.cicatrizes.length) out.push(`${P} ainda tinha a cicatriz daquela noite.`);
      else if (H.ultimaLuta && !H.marcaDita) {
        H.marcaDita = true;
        out.push(`${P} ainda trazia no braço a marca da última batalha.`);
      }
      const est = H.antag[A.nome];
      if (est === "derrotado") out.push(`${A.nome} estava livre de novo.`);
      if (est && est.startsWith("venceu:")) out.push(`${A.nome} ainda tinha ${artigo(est.slice(7))}.`);
      for (const [nome, e] of Object.entries(H.antag)) if (e === "aliado" && nome !== A.nome && !H.aliados.includes(nome)) {
        H.aliados.push(nome);
        out.push(`${nome} agora era aliad${antags.find((x) => x.nome === nome)?.genero === "f" ? "a" : "o"} de ${P}.`);
      }
      return out.map(cap);
    };
    for (let k = 0; k < nArcos; k++) {
      const ultimo = k === nArcos - 1;
      const A = antags[k % antags.length];
      if (k > 0 && destinoAnterior !== "fracasso") {
        const livres = [...TRACOS_OBJETO.guardavel].filter((o) => !objetosUsados.has(o));
        objeto = rnd.escolher(livres.length ? livres : [...TRACOS_OBJETO.guardavel]);
        objetosUsados.add(objeto);
      }
      const ini = k * 2 % Math.max(1, todosLugares.length);
      const lugares = [0, 1, 2].map((j) => todosLugares[(ini + j) % todosLugares.length]).filter((x, j, a) => a.indexOf(x) === j);
      let destino = ficha.destino;
      if (!ultimo) {
        const op = ["sucesso", "revelacao", "sucesso", "fracasso", ...ficha.papel.B ? ["resgate"] : []].filter((d) => !(d === "fracasso" && destinoAnterior === "fracasso"));
        destino = rnd.escolher(op);
      }
      const fa = { ...ficha, papel: { ...ficha.papel, A }, lugares, objeto };
      const atos = planejarArco(fa, rnd, nSeq, destino, ultimo, k === 0);
      const titulo = `Arco ${ROMANO[k] || k + 1} — ${cap(artigo(objeto))}`;
      plano.push({ arco: k, titulo, antagonista: A.nome, objeto, lugares, destino, atos });
      const w = mundo(fa);
      let descrito = null;
      if (marcadores) frases.push({ texto: titulo, tipo: "titulo", arco: k });
      atos.forEach((ato) => {
        ato.sequencias.forEach((sq) => {
          sq.cenas.forEach((cenaBeats, ci) => {
            const nivel = { arco: k, ato: id.ato, seq: id.seq, cena: id.cena };
            if (frases.length && !(marcadores && frases[frases.length - 1].tipo === "titulo")) {
              if (marcadores) frases.push({ texto: "◇◇◇", tipo: "quebra" });
            }
            const abertura = [];
            if (ci === 0 && ato.ato === 1 && sq.tipo === "abertura" && k > 0) abertura.push(novo(PULOS_DE_ARCO, "pulo:"));
            else if (!(k === 0 && id.cena === 0)) {
              const tr = novo(transicoes, "tr:");
              const ceus = [...tom.ceu, ...CEU_EXTRA[ficha.tom] || CEU_EXTRA.aventura, ...CEU_COMPOSTO].filter((c) => combina(tr, c));
              const ceu = novo(ceus, "ceu:");
              abertura.push(/,$/.test(tr) ? tr.replace(/,$/, `, ${ceu.replace(/^(\p{Lu})/u, (m) => m.toLowerCase())}`) : `${tr} ${ceu}`);
            }
            if (descrito !== w.lugar) {
              abertura.push(cap(contrair(`${artigo(w.lugar)} era ${concordarCom(novo(tom.adjL, "adj:"), ehFem(w.lugar))}.`)));
              descrito = w.lugar;
            }
            const beatAbre = id.beat;
            for (const t of abertura) frases.push({ texto: t, d: "D8.1", ...nivel, beat: beatAbre, apoio: true });
            for (const b of cenaBeats) {
              const r = realizarBeat(b, w, fa, rnd, usados, ler);
              frases.push({ ...r, ...nivel, beat: id.beat, chave: b });
              lembrar(b, k, A, objeto);
              const int = interior(b, rnd, usados, tom, fa, 0.6);
              if (int) frases.push({ ...int, ...nivel, beat: id.beat, apoio: true });
              id.beat++;
            }
            if (ci === 0 && ato.ato === 1 && sq.tipo === "abertura") {
              for (const t of lembrancas(k, A, objeto)) {
                const l = ler ? ler(t) : null;
                if (l === null) frases.push({ texto: t, d: "D1.3", ...nivel, beat: id.beat - 1, apoio: true, continuidade: true });
                else if (l === "N1") {
                  frases.push({ texto: t, beat: id.beat, n: "N1", papel: nomePapel("N1", "referencia"), confirmada: true, ...nivel, chave: "N1.referencia", continuidade: true });
                  id.beat++;
                }
              }
            }
            id.cena++;
          });
          id.seq++;
        });
        id.ato++;
      });
      destinoAnterior = destino;
      if (H.vida === "ferido" && !ultimo) {
        H.vida = "vivo";
        reg(k, P0.nome, "vida", "ferido", "vivo", "o tempo passou");
      }
    }
    const montar = (comMarcas) => {
      let texto = "";
      const pos = [];
      let naLinha = 0;
      frases.forEach((f, i) => {
        if (f.tipo === "titulo" || f.tipo === "quebra") {
          if (!comMarcas) {
            pos[i] = null;
            return;
          }
          texto = texto.replace(/\s*$/, "") + (texto ? "\n\n" : "");
          pos[i] = texto.length;
          texto += f.texto + "\n\n";
          naLinha = 0;
          return;
        }
        if (!comMarcas && naLinha >= 5) {
          texto = texto.replace(/\s*$/, "") + "\n\n";
          naLinha = 0;
        }
        if (texto && !/\s$/.test(texto)) texto += " ";
        pos[i] = texto.length;
        texto += f.texto;
        naLinha++;
      });
      return { texto: texto.trim(), pos };
    };
    const com = montar(true), sem = montar(false);
    const comBeat = frases.filter((f) => f.beat != null && !f.apoio && f.chave);
    const palavras3 = frases.filter((f) => !f.tipo).reduce((s, f) => s + f.texto.split(/\s+/).length, 0);
    return {
      texto: com.texto,
      posicoes: com.pos,
      textoSemMarcas: sem.texto,
      posicoesSemMarcas: sem.pos,
      frases,
      plano,
      contagem: { arcos: nArcos, atos: id.ato, sequencias: id.seq, cenas: id.cena, beats: id.beat, frases: frases.filter((f) => !f.tipo).length, palavras: palavras3 },
      fidelidade: ler ? Math.round(comBeat.filter((f) => f.confirmada).length / comBeat.length * 100) : null,
      semSentido: comBeat.filter((f) => f.semSentido).length,
      continuidade: { registro: H.registro, final: { vida: H.vida, objetos: H.objetos, cicatrizes: H.cicatrizes, antagonistas: H.antag, conhecimento: H.conhecimento }, lembrancas: frases.filter((f) => f.continuidade).map((f) => f.texto) },
      verificacao: {
        forma: frases.filter((f) => !f.tipo && problemasDeForma(f.texto).length).length,
        distintas: new Set(frases.filter((f) => !f.tipo).map((f) => f.texto)).size,
        recusadasPorSentido: frases.reduce((s, f) => s + (f.recusados?.length || 0), 0)
      },
      semente: ficha.semente,
      ficha
    };
  }

  // engine/src/sentido.js
  var PARADAS = new Set("o a os as um uma uns umas de do da dos das em no na nos nas por pelo pela pelos pelas para com sem e ou mas que se ao à aos às lhe lhes me te nos vos ele ela eles elas eu tu você seu sua seus suas meu minha isso isto aquilo este esta esse essa aquele aquela muito mais menos já ainda também só como quando onde porque pois então até sobre entre tão bem foi era é são estava estavam tinha havia".split(" "));
  var NEG = /* @__PURE__ */ new Set(["não", "nunca", "jamais", "nem", "ninguém", "nada"]);
  var semAcento = (w) => w.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  var radical = (w) => semAcento(w.toLowerCase()).replace(/(ssemos|ssem|sse|ram|ria|ava|avam|iam|ia|ou|eu|iu|ar|er|ir|ado|ada|ido|ida|ados|adas|idos|idas|ando|endo|indo|s)$/, "").slice(0, 7);
  function vetorDeSentido(texto, { mascarar = [] } = {}) {
    const v = /* @__PURE__ */ new Map();
    const add2 = (k, w = 1) => v.set(k, (v.get(k) || 0) + w);
    const toks = texto.match(/[\p{L}][\p{L}'-]*|[?!—]/gu) || [];
    let neg = false;
    toks.forEach((t, i) => {
      if (t === "?") {
        add2("#pergunta");
        return;
      }
      if (t === "!") {
        add2("#exclamação", 0.5);
        return;
      }
      if (t === "—") {
        add2("#fala", 0.5);
        return;
      }
      const low = t.toLowerCase();
      if (NEG.has(low)) {
        neg = true;
        add2("#neg");
        return;
      }
      if (mascarar.includes(t) || /^[\p{Lu}]/u.test(t) && i > 0) {
        add2("#nome", 0.3);
        return;
      }
      if (PARADAS.has(low) || low.length < 3) return;
      const r = radical(low);
      add2("r:" + r);
      if (neg) {
        add2("n:" + r, 1.2);
        neg = false;
      }
      if (lexicoCarregado()) {
        const a = analisarPalavra(low);
        if (a && a.sentido) add2("s:" + a.sentido, 0.6);
        if (a && /verbo/.test(a.classe || "") && relacoesCarregadas()) {
          const S = relacoesDe(a.lema)?.S;
          if (S && S[0]) add2("r:" + radical(S[0]), 0.4);
        }
      }
    });
    return v;
  }
  var BANCO_P = null;
  var IDF = /* @__PURE__ */ new Map();
  function bancoDePrototipos(extra = []) {
    if (BANCO_P && !extra.length) return BANCO_P;
    const rnd = gerador("prototipos");
    const itens = [];
    const preencherMascarado = (m) => {
      const nomes = [rnd.escolher(BANCO.nomes), rnd.escolher(BANCO.nomes), rnd.escolher(BANCO.nomes), rnd.escolher(BANCO.nomes)];
      const t = m.replace(/\{a:\w\}/g, "o").replace(/\{ele:\w\}/g, "ele").replace(/\{P\}/g, nomes[0]).replace(/\{A\}/g, nomes[1]).replace(/\{B\}/g, nomes[2]).replace(/\{M\}/g, nomes[3]).replace(/\{O\}/g, "o " + rnd.escolher(BANCO.objetos)).replace(/\{L2?\}/g, "a " + rnd.escolher(BANCO.lugares));
      return { t, nomes };
    };
    for (const [chave2, b] of Object.entries(BEATS)) for (const m of b.moldes) for (let k = 0; k < 3; k++) {
      const { t, nomes } = preencherMascarado(m);
      itens.push({ texto: t, chave: chave2, mascarar: nomes });
    }
    for (const [chave2, lst] of Object.entries(MODELOS_PAPEL)) for (const m of lst) for (let k = 0; k < 2; k++) {
      const { t, nomes } = preencherMascarado(m);
      itens.push({ texto: t, chave: chave2, mascarar: nomes });
    }
    for (const linha of VERBOS_OPERACAO.trim().split("\n")) {
      const m = linha.match(/^(N\d+)\.(\w+) [\d.]+: (.+)$/);
      if (!m) continue;
      for (const v0 of m[3].trim().split(/\s+/)) {
        const v = v0.replace(/-se$/, "");
        for (const [tempo, p] of [["perfeito", 2], ["imperfeito", 2], ["presente", 2]]) {
          const f = conjugar(v, tempo, p);
          if (!f) continue;
          const nomes = [rnd.escolher(BANCO.nomes), rnd.escolher(BANCO.nomes)];
          itens.push({ texto: `${nomes[0]} ${f} ${rnd() < 0.5 ? nomes[1] : "o " + rnd.escolher(BANCO.objetos)}.`, chave: `${m[1]}.${m[2]}`, mascarar: nomes });
        }
      }
    }
    for (const x of extra) itens.push(x);
    const df = /* @__PURE__ */ new Map();
    for (const it of itens) {
      it.v = vetorDeSentido(it.texto, { mascarar: it.mascarar || [] });
      for (const k of it.v.keys()) df.set(k, (df.get(k) || 0) + 1);
    }
    IDF.clear();
    for (const [k, d] of df) IDF.set(k, Math.log((itens.length + 1) / (d + 0.5)));
    for (const it of itens) it.norma = normalizar(it.v);
    BANCO_P = itens;
    return itens;
  }
  function normalizar(v) {
    const out = /* @__PURE__ */ new Map();
    let s = 0;
    for (const [k, w] of v) {
      const x = w * (IDF.get(k) ?? 2);
      out.set(k, x);
      s += x * x;
    }
    s = Math.sqrt(s) || 1;
    for (const [k, x] of out) out.set(k, x / s);
    return out;
  }
  function lerSentido(texto, k = 7) {
    const banco = bancoDePrototipos();
    const q = normalizar(vetorDeSentido(texto));
    if (!q.size) return null;
    const sims = [];
    for (const it of banco) {
      let s = 0;
      for (const [f, x] of q) {
        const y = it.norma.get(f);
        if (y) s += x * y;
      }
      if (s > 0) sims.push([s, it]);
    }
    sims.sort((a, b) => b[0] - a[0]);
    const viz = sims.slice(0, k);
    if (!viz.length) return null;
    const votos = /* @__PURE__ */ new Map();
    for (const [s, it] of viz) {
      const n2 = it.chave.split(".")[0];
      votos.set(n2, (votos.get(n2) || 0) + s);
    }
    const tot = [...votos.values()].reduce((a, b) => a + b, 0);
    const [n, vn] = [...votos].sort((a, b) => b[1] - a[1])[0];
    const melhorPapel = viz.find(([, it]) => it.chave.startsWith(n + "."))[1].chave;
    return { n, chave: melhorPapel, papel: melhorPapel.split(".")[1], confianca: Math.round(vn / tot * 100) / 100, semelhanca: Math.round(viz[0][0] * 100) / 100, vizinhos: viz.slice(0, 3).map(([s, it]) => ({ texto: it.texto, chave: it.chave, s: Math.round(s * 100) / 100 })) };
  }

  // engine/src/camadas.js
  var LEMAS = /* @__PURE__ */ new Map();
  var FORMAS = /* @__PURE__ */ new Map();
  for (const linha of VERBOS_OPERACAO.trim().split("\n")) {
    const m = linha.match(/^(N\d+)\.(\w+) ([\d.]+): (.+)$/);
    if (!m) continue;
    const [, n, papel, peso, vs] = m;
    for (const v0 of vs.trim().split(/\s+/)) {
      const v = v0.replace(/-se$/, "");
      if (!LEMAS.has(v)) LEMAS.set(v, []);
      const lst = LEMAS.get(v);
      if (!lst.some((x) => x.n === n && x.papel === papel)) lst.push({ n, papel, peso: Number(peso) });
      for (const f of [v, ...formas(v)]) {
        if (!FORMAS.has(f)) FORMAS.set(f, /* @__PURE__ */ new Set());
        FORMAS.get(f).add(v);
      }
    }
  }
  var semAcento2 = (w) => w.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  var FORMAS_SA = /* @__PURE__ */ new Map();
  for (const [f, ls] of FORMAS) {
    const k = semAcento2(f);
    if (!FORMAS_SA.has(k)) FORMAS_SA.set(k, /* @__PURE__ */ new Set());
    for (const l of ls) FORMAS_SA.get(k).add(l);
  }
  var DERIVADAS = /* @__PURE__ */ new Map();
  var SEM_HERANCA = new Set("sorrir lembrar recordar esperar perguntar responder conversar falar olhar ver ouvir sentir zumbir soar trazer saltar pular acenar cair subir descer correr andar voar ser estar ter haver ir vir fazer dar ficar poder dever ver olhar dizer falar pensar sentir saber achar parecer pôr colocar deixar levar trazer passar tornar começar continuar voltar chegar entrar sair andar".split(" "));
  function entradasDe(lema) {
    if (LEMAS.has(lema)) return LEMAS.get(lema);
    if (DERIVADAS.has(lema)) return DERIVADAS.get(lema);
    let out = [];
    if (relacoesCarregadas() && !SEM_HERANCA.has(lema)) {
      const r = relacoesDe(lema);
      if (r) {
        const best = /* @__PURE__ */ new Map();
        const campo = analisarPalavra(lema)?.sentido;
        const mesmoCampo = (v) => {
          const s2 = analisarPalavra(v)?.sentido;
          return !campo || !s2 || s2 === campo;
        };
        for (const [lst, f] of [[r.S, 0.8]]) for (const v of (lst || []).filter(mesmoCampo)) for (const e of LEMAS.get(v) || []) {
          const k = `${e.n}.${e.papel}`;
          const w = e.peso * f;
          if (!best.has(k) || best.get(k).peso < w) best.set(k, { ...e, peso: w, via: v });
        }
        out = [...best.values()].sort((a, b) => b.peso - a.peso).slice(0, 2);
      }
    }
    DERIVADAS.set(lema, out);
    return out;
  }
  var FORMAS_CAUSA = /* @__PURE__ */ new Map();
  for (const v of VERBOS_CAUSA) for (const f of [v, ...formas(v)]) FORMAS_CAUSA.set(f, v);
  function lemasDeOperacao() {
    return LEMAS;
  }
  var NAO_VERBO2 = new Set("cedo logo como entre sobre contra para fora casa canto corte jogo grito volta fim medo nada tanto quanto pouco muito ainda calma luta fuga queda busca ataque golpe salto passo marcha caça".split(" "));
  function lemasDe(tok) {
    const w = tok.toLowerCase();
    if (NAO_VERBO2.has(w)) return [];
    const out = /* @__PURE__ */ new Set();
    for (const k of [w, semCliticos(w)]) for (const l of FORMAS.get(k) || []) out.add(l);
    if (!out.size) {
      const sa = semAcento2(semCliticos(w));
      for (const k of [sa, sa.replace(/oi$/, "ui"), sa.replace(/oem$/, "uem")]) for (const l of FORMAS_SA.get(k) || []) out.add(l);
    }
    if (!out.size && lexicoCarregado() && w.length > 3) {
      const a = analisarPalavra(w);
      if (a && a.lema && /verbo/i.test(a.classe || "") && entradasDe(a.lema).length) out.add(a.lema);
    }
    return [...out];
  }
  var ehInfinitivo = (w) => {
    w = w.toLowerCase();
    if (LEMAS.has(w)) return true;
    if (!/(ar|er|ir|or)$/.test(w) || w.length < 4) return false;
    if (NAO_INF.has(w)) return false;
    if (lexicoCarregado()) {
      const a = analisarPalavra(w);
      return !!(a && (a.classe === "verbo" || a.codigo === "V"));
    }
    return true;
  };
  var NAO_INF = new Set("altar lugar olhar mar par bar colar lar pilar polar solar luar militar familiar mulher colher prazer poder ser dever saber jantar almoço lugar ar cor dor amor flor senhor favor calor valor rumor terror horror temor suor interior exterior anterior posterior superior inferior maior menor melhor pior".split(" "));
  var RX = {
    con: u(/\b(por isso|por causa disso|em consequência|como (resultado|consequência)|desde então|portanto|em (razão|decorrência) d|com isso|graças a|o que fez com que|daí em diante|por conta disso|assim,)/i),
    per: u(/\b(de repente|subitamente|de súbito|repentinamente|inesperadamente|sem aviso|até que|foi quando|nesse instante|naquele instante|mas então)\b/i),
    adv: u(/\b(mas|porém|contudo|entretanto|no entanto|todavia)\b/i),
    falha: u(/\b(ninguém conseguia|ninguém conseguiu|não conseguia|não conseguiu|não conseguiram|não pôde|não puderam|não podia|não podiam|impossível|em vão|sem sucesso|tarde demais)\b/i),
    fracasso: u(/\b(em vão|sem sucesso|tarde demais|fracass|falhou|falharam)/i),
    fim: u(/\b(finalmente|por fim|enfim|no fim|afinal de contas|no final)\b/i),
    prop: u(/\b(para|a fim de|de modo a|com o objetivo de|na tentativa de)\s+(\p{L}+)/i),
    rumo: u(/\b(rumo a|em direção a|em busca d[eoa]s?|atrás d[eoa]s?|à procura d[eoa]s?|ao encontro d[eoa]s?)\b/i),
    dis: u(/\b(aos poucos|pouco a pouco|gradualmente|com o passar|com os anos|com o tempo|lentamente|foi se|foram se|ia se|deixou de|deixaram de|simplesmente se)\b/i),
    bif: u(/\b((dois|duas|três|vários|várias|novos|novas|outros|outras) (caminhos|rotas|saídas|opções|possibilidades|alternativas|trilhas|túneis|portas|destinos|passagens)|encruzilhada|bifurc)/i),
    sel: u(/\b(em vez d[eoa]|ao invés d[eoa]|deixando|preterindo|entre .{1,40} e .{1,40},? (escolheu|optou|ficou com))/i),
    rev: u(/\b(percebeu que|percebeu, então|descobriu que|soube que|entendeu que|revelou que|compreendeu que|constatou que|notou que|viu que|confirmou que|reconheceu que)\b/i),
    desm: u(/\b(na verdade|na realidade|não passava de|afinal,? (era|eram|tinha))\b/i),
    ofu: u(/\b(já não (sabia|lembrava|se lembrava|reconhecia)|não se lembrava|não conseguia lembrar|apagou|apagaram|confus|névoa|neblina)/i),
    est: u(/^(havia|existia|existiam|era uma vez|vivia|viviam|morava|moravam|naquele tempo|há muito tempo|naquela época)\b/i),
    copula: u(/\b(era|eram|estava|estavam|havia|tinha|tinham|mantinha-se|mantinham-se|permanecia|permaneciam|jazia|repousava|vigorava|ficava|continuava|continuavam)\b/i),
    ident: u(/\b(chamava-se|se chamava|era conhecid[oa]|eram conhecid[oa]s)\b/i),
    habito: u(/\b(todos os dias|todas as (manhãs|noites|tardes)|sempre|costumava|costumavam|toda (manhã|noite|tarde)|a cada)\b/i),
    tent: u(/\b(tentou|tentaram|tentava|tentavam|tentei|tentamos|tentei|esforçou-se|esforçaram-se)\b/i),
    custo: u(/\b(custou|custaram|ao preço d|à custa d|pagou caro|pagaram caro)/i),
    pend: u(/\b(novo problema|nova ameaça|mas agora|agora,? (precisava|precisavam|teria|teriam)|ainda restava|ainda faltava)\b/i),
    pista: u(/\b(pista|pistas|pegada|pegadas|rastro|rastros|marca|marcas|vestígio|vestígios|indício|indícios|sinal|sinais|bilhete|inscrição|inscrições|símbolo|mancha|manchas|sangue|digital|digitais|sinete)\b/i),
    barreira: u(/\b(porta|portão|muralha|muro|parede|grade|abismo|passagem|ponte|caminho|saída|entrada|corredor|túnel|comporta|trava|tranca|barreira)\b/i),
    luta: u(/\b(batalha|luta|guerra|duelo|disputa|jogo|partida|combate|aposta)\b/i),
    pergunta: /\?\s*$/,
    questao: u(/\b(quem|por que|porque|o que|como|onde|será que)\b/i)
  };
  var MODAIS = /* @__PURE__ */ new Set(["para", "de", "a", "fim", "modo", "ia", "iam", "iria", "iriam", "vai", "vão", "vou", "podia", "podiam", "pode", "poderia", "queria", "queriam", "quis", "precisava", "precisavam", "tentou", "tentaram", "tentava", "pretendia", "devia", "deviam", "deve", "conseguiu", "conseguiram", "em", "viu", "vi", "via", "vê", "ouviu", "ouvia", "sentiu", "sentia", "observou", "assistiu"]);
  var MODAIS_LEMA = /* @__PURE__ */ new Set(["querer", "precisar", "pretender", "tentar", "desejar", "planejar", "decidir", "conseguir", "começar", "parar", "deixar", "ousar", "jurar", "prometer", "escolher", "optar", "preferir"]);
  var ehModal = (w) => /^(começou|começaram|parou|pararam|ousou|decidiu|decidiram|resolveu|resolveram|jurou|prometeu|tentando|querendo)$/.test(w);
  var RX_DUR = u(DURATIVO);
  var SEM_MIN = 1.1;
  var CONCESSIVA = u(/\b(por mais que|embora|mesmo que|ainda que|apesar d[eoa]s?)\b/i);
  var SUBORD = u(/(^|[,;]\s*|\s)(quando|enquanto|assim que|logo que|depois que|antes que|embora|caso|porque|já que|uma vez que|por mais que|mesmo que|ainda que|onde)\s/gi);
  function emSubordinada(texto, pos) {
    SUBORD.lastIndex = 0;
    let m;
    while (m = SUBORD.exec(texto)) {
      const ini = m.index + m[0].length;
      if (ini > pos) break;
      const fim = texto.indexOf(",", ini);
      if (fim === -1 ? m.index === 0 || m[1].startsWith(",") : pos < fim) return true;
    }
    return false;
  }
  var EXPRESSOES = [
    [/\b(veio à tona|vieram à tona|veio a público|caiu a ficha|caiu em si|se deu conta|deu-se conta|ligou os pontos|juntou as peças|juntando as peças|juntar as peças|entendeu tudo|entendi tudo|compreendeu tudo)\b/i, "N5", "decifracao", 0.74, "cair a ficha / vir à tona"],
    [/\b(abriu mão|abriram mão|abrir mão|abri mão|desistiu de vez)\b/i, "N6", "veto", 0.74, "abrir mão"],
    [/\b(deu as costas|virou as costas)\b/i, "N2", "ruptura", 0.7, "dar as costas"],
    [/\b(deu errado|deu tudo errado|foi por água abaixo|não deu certo|saiu pela culatra|foi em vão|foi um fracasso)\b/i, "N7", "fracasso", 0.78, "deu errado"],
    [/\b(deu certo|deu tudo certo|missão cumprida|conseguimos|consegui!|vencemos|ganhamos)\b/i, "N7", "sucesso", 0.74, "deu certo"],
    [/\b(não sobrou nada|não restou nada|virou pó|virou cinzas|veio abaixo|foi pelos ares|pegou fogo|ardeu em chamas)\b/i, "N2", "perda", 0.74, "não sobrou nada"],
    [/\b(o|seu) mundo (dele|dela|deles|delas|inteiro)? ?(desmoronou|caiu|acabou|desabou)\b/i, "N2", "perda", 0.76, "o mundo desmoronou"],
    [/\bdesde (aquele|então|esse|este|o) ?(dia|momento|instante|noite|ano)?\b/i, "N8", "alteracao", 0.66, "desde aquele dia"],
    [/\bo preço d[aeo]s? .{2,30} (foi|seria|era)\b/i, "N8", "custo", 0.74, "o preço de… foi"],
    [/^\s*graças (a|à|ao|aos|às)\b/i, "N8", "alteracao", 0.68, "graças a"],
    [/\b(foi passando|foi sumindo|foi se apagando|foi diminuindo|foi esfriando|foi se dissolvendo|foi se desfazendo)\b/i, "N11", "dissipacao", 0.74, "foi passando"],
    [/\b(os anos|o tempo) (apagaram|apagou|curaram|curou|levaram|levou|dissolveram|dissolveu)\b/i, "N11", "dissipacao", 0.78, "o tempo apagou"],
    [/\b(ninguém se lembrava|ninguém lembrava|não (se )?lembrava mais|caiu no esquecimento|ficou esquecid)/i, "N9", "esquecimento", 0.74, "ninguém se lembrava"],
    [/\bo plano (era|seria|consistia)\b/i, "N3", "plano", 0.72, "o plano era"],
    [/\b(vir(ou|ar|aram) (pó|cinzas?|ruínas?|escombros))\b/i, "N2", "perda", 0.74, "virar pó"],
    [/\b(todos se conheciam|todo mundo se conhecia|como sempre|como de costume|como todos os dias)\b/i, "N1", "normalidade", 0.66, "como sempre"],
    [/\b(\S+ (horas|dias|semanas|meses|anos) depois|pouco depois|mais tarde)\b.*\bainda\b/i, "N8", "alteracao", 0.62, "tempo depois, ainda…"],
    [/\b(saltou para trás|pulou para trás|se esquivou|esquivou-se|desviou do golpe|desviou-se)\b/i, "N3", "fuga", 0.6, "esquiva"],
    [/\b(passou (a um palmo|raspando|de raspão|rente)|por um triz|por pouco não|quase (o |a )?(acertou|atingiu|matou|pegou))\b/i, "N2", "ameaca", 0.66, "por um triz"],
    // v1.4: construções de enredo frequentes em histórias longas (cada uma marca o começo ou o fim de uma sequência)
    [/\b(partiu|partiram|parti|seguiu viagem|seguiram viagem|pôs-se a caminho|se pôs a caminho) (rumo|para|em direção|com destino|em busca)\b/i, "N3", "travessia", 0.8, "partir rumo a"],
    [/\b(jurou|juraram|jurei|prometeu|prometeram|prometi) que (traria|ia|iria|faria|voltaria|encontraria|recuperaria|salvaria|vingaria)\b/i, "N3", "objetivo", 0.8, "jurou que traria"],
    [/\b(decidiu|decidiram|resolveu|resolveram) (ir atrás|procurar|buscar|recuperar|encontrar|resgatar|perseguir|caçar)\b/i, "N3", "intencao", 0.82, "decidiu ir atrás"],
    [/\b(explicou|mostrou|desenhou|ensinou|indicou) .{0,25}\b(o caminho|a rota|a trilha|um plano|o plano)\b/i, "N3", "plano", 0.8, "explicou o caminho"],
    [/\b(tempestade|incêndio|terremoto|enchente|inundação|explosão|avalanche|nevasca|praga|epidemia|deslizamento|desabamento|maremoto|seca)\b.{0,30}\b(caiu|atingiu|destruiu|se espalhou|varreu|devastou|tomou conta)\b/i, "N2", "crise", 0.8, "a tempestade caiu"],
    [/\b(caminho|passagem|estrada|ponte|entrada|saída|porta|portão) (estava|estavam|ficou|ficaram|tinha sido) (bloquead|fechad|interditad|destruíd|caíd)/i, "N4", "bloqueio", 0.8, "o caminho estava bloqueado"],
    [/\b(fizeram|fizemos|fazer|fez) as pazes\b/i, "N7", "acordo", 0.82, "fazer as pazes"],
    [/\b(ninguém (saía|entrava|podia|ousava)|(a lei|a regra|o costume|a tradição) d[aeo]s? .{1,30} (proibia|obrigava|mandava|exigia|permitia))\b/i, "N1", "regra", 0.8, "ninguém saía / a lei proibia"],
    [/\b(ouviu|ouviram|ouvi) falar d[eaos]|(ofereceu|ofereceram|oferecia) (ajuda|abrigo|uma chance|uma saída)\b/i, "N2", "oportunidade", 0.78, "ouviu falar de"],
    [/\b(conseguiu|conseguiram|consegui) (fugir|escapar|sair|se esconder)\b/i, "N3", "fuga", 0.84, "conseguiu fugir"],
    [/\b(era|é|seria) o que mais importava|\bvinha antes de tudo|acima de qualquer coisa|\bem primeiro lugar\b/i, "N6", "priorizacao", 0.8, "o que mais importava"],
    [/\b(ainda estava|ainda estavam|continuava|continuavam) (solt|livre|à solta|por aí|em algum lugar)|\bficou sem resposta\b|\bnada estava resolvido\b/i, "N8", "pendencia", 0.8, "ainda estava solto"],
    [/\b(encontrou|achou|tomou|pegou) (outro|um novo|um outro|um) (caminho|rumo|atalho)|\bsem alternativa\b|\bpor uma trilha (esquecida|abandonada|estreita)/i, "N10", "nova_rota", 0.84, "outro caminho"],
    [/\bnunca mais (foi|seria|seriam|foram|era) (o|a|os|as) mesm[oa]s?\b|\ba partir daquele (dia|momento|instante)\b/i, "N8", "alteracao", 0.8, "nunca mais foi o mesmo"],
    [/\b(libertou|libertaram|libertei|resgatou|resgataram)\b|\btirou .{1,25} do perigo\b/i, "N7", "resgate", 0.8, "libertou / tirou do perigo"],
    [/\b(fizeram|fizemos|selaram|firmaram) (um|o) (pacto|acordo|trato)\b|\bchegaram a um acordo\b/i, "N7", "acordo", 0.82, "fizeram um pacto"],
    [/\b(foi|foram) (recebid|aclamad|celebrad|homenagead)[oa]s? (como (herói|heroína|heróis)|com festa)\b/i, "N8", "recompensa", 0.8, "recebido como herói"],
    [/\bnunca se separavam\b|\bconfiava em .{1,20} mais do que\b/i, "N1", "vinculo", 0.78, "nunca se separavam"],
    [/\b(ergueu|levantou|apontou|brandiu|empunhou|sacou) .{1,25} contra\b/i, "N4", "confronto", 0.82, "ergueu a arma contra"],
    [/\bdesafiou .{1,25} (para|a) (um|uma) (duelo|luta|combate|batalha)\b/i, "N4", "confronto", 0.82, "desafiou para um duelo"],
    [/\b(espalhou|espalharam) (o|um) boato\b|\bpromessa falsa\b/i, "N9", "mentira", 0.8, "espalhou o boato"],
    [/\bse viu (cercad|encurralad)/i, "N4", "cerco", 0.82, "se viu cercado"],
    [/\b(correu|fugiu|escapou|disparou) sem olhar para trás\b/i, "N3", "fuga", 0.84, "correu sem olhar para trás"],
    [/\bnão (deixou|deixaram|deixava|deixavam) .{1,25} passar\b/i, "N4", "bloqueio", 0.8, "não deixaram passar"],
    [/\bmas perdeu muito\b|\bcustou caro\b/i, "N8", "custo", 0.78, "custou caro"],
    [/\b(tinha|havia|tinham|haviam) (desaparecido|sumido)\b/i, "N2", "perda", 0.78, "tinha desaparecido"],
    [/\b(a situação|as coisas|tudo) (piorou|ficou pior|se complicou)|\bcomo se não bastasse\b/i, "N2", "escalacao", 0.82, "a situação piorou"]
  ].map(([re, ...r]) => [u(re), ...r]);
  var ESTATIVOS = new Set("manter conservar guardar repousar jazer permanecer vigorar existir habitar morar viver residir pertencer manter-se".split(" "));
  var ANTES = u(/\b((anos|séculos|meses|dias|décadas|tempos|gerações) (antes|atrás)|muito tempo atrás|outrora|há (muito|séculos|anos|décadas))\b/i);
  var SER_COMUM = u(/^(o |a )?(capelão|batedor|guarda|soldado|rei|rainha|príncipe|princesa|homem|mulher|menino|menina|velho|velha|mago|bruxa|guerreiro|cavaleiro|monge|padre|sacerdote|juiz|médico|motorista|policial|ladrão|criança|garoto|garota|estranho|estranha|mestre|aluno|aluna|servo|serva|pai|mãe|irmão|irmã|filho|filha|lobo|dragão|demônio|fera|criatura|monstro)\b/i);
  var VINCULO = u(/\b(aliança|amizade|pacto|acordo|relação|casamento|noivado|parceria|vínculo|laço|laços|confiança|lealdade)\b/i);
  var RX_LIG = u(LIGACAO2);
  var NEG2 = /* @__PURE__ */ new Set(["não", "nunca", "jamais", "nem", "ninguém", "nada"]);
  var DETERMINANTES = /* @__PURE__ */ new Set(["o", "a", "os", "as", "um", "uma", "uns", "umas", "do", "da", "dos", "das", "no", "na", "nos", "nas", "ao", "à", "pelo", "pela", "seu", "sua", "seus", "suas", "meu", "minha", "teu", "tua", "nosso", "nossa", "este", "esta", "esse", "essa", "aquele", "aquela", "num", "numa"]);
  var TR = {
    N0: { N1: 0.12, N2: 0.08 },
    N1: { N1: 0.25, N2: 0.35, N3: 0.1, N5: 0.1 },
    N2: { N2: 0.15, N3: 0.35, N4: 0.15, N5: 0.15, N8: 0.2, N9: 0.05, N10: 0.15 },
    N3: { N3: 0.15, N4: 0.4, N5: 0.2, N6: 0.1, N7: 0.3, N10: 0.1 },
    N4: { N4: 0.15, N6: 0.2, N7: 0.35, N3: 0.15, N5: 0.1 },
    N5: { N5: 0.1, N6: 0.3, N3: 0.25, N7: 0.15, N2: 0.1 },
    N6: { N3: 0.35, N7: 0.2, N8: 0.1 },
    N7: { N8: 0.45, N1: 0.2, N11: 0.15, N2: 0.1 },
    N8: { N1: 0.2, N2: 0.25, N8: 0.1 },
    N9: { N5: 0.3, N3: 0.1, N4: 0.15 },
    N10: { N6: 0.45, N3: 0.15 },
    N11: { N1: 0.3, N8: 0.1 }
  };
  var VAZIO = 0.3;
  var tokens3 = (texto) => {
    const out = [];
    const re = /[\p{L}][\p{L}'-]*/gu;
    let m;
    while (m = re.exec(texto)) out.push({ t: m[0], ini: m.index, fim: m.index + m[0].length });
    return out;
  };
  var cap2 = (s) => s ? s[0].toUpperCase() + s.slice(1) : s;
  var MASC_A2 = /^(dia|mapa|planeta|poeta|cometa|problema|tema|sistema|programa|clima|drama|idioma|fantasma|profeta|pirata|atleta|guia|monarca|patriarca|samurai)$/;
  var femHeur = (w) => /(a|ção|dade|gem|ez)$/.test(w) && !MASC_A2.test(w);
  function comArtigo(nome) {
    if (!nome || /^[\p{Lu}]/u.test(nome) || /^(o|a|os|as|um|uma) /i.test(nome)) return nome;
    const g = lexicoCarregado() && generoDe(nome) || (femHeur(nome) ? "f" : "m");
    const pl = /s$/.test(nome) && !/(ás|ês|ís|ós|ús|us|is)$/.test(nome);
    return `${g === "f" ? "a" : "o"}${pl ? "s" : ""} ${nome}`;
  }
  var contrair2 = (t) => t.replace(/\b(em|de|por) (o|a|os|as) /g, (_, p, a) => (p === "em" ? "n" : p === "de" ? "d" : "pel") + (p === "por" ? (a.startsWith("o") ? "o" : "a") + (a.endsWith("s") ? "s" : "") : a) + " ").replace(/\ba (o|os) /g, "a$1 ".replace("aa", "ao"));
  var participio = (lema) => PARTICIPIOS[lema] || conjugar(lema, "particípio") || lema.replace(/ar$/, "ado").replace(/[ei]r$/, "ido");
  var generoGuess = (nome) => {
    const w = String(nome || "").replace(/^(o|a|os|as|um|uma)\s+/i, "").split(/\s+/)[0].toLowerCase();
    if (/^(a|as|uma)\s/i.test(nome)) return "f";
    if (/^(o|os|um)\s/i.test(nome)) return "m";
    return lexicoCarregado() && generoDe(w) || (femHeur(w) ? "f" : "m");
  };
  function concordar(palavra, portador) {
    if (!palavra || /\s/.test(palavra)) return palavra;
    const pl = /^(os|as)\s/i.test(portador || "") || /s$/.test(portador || "") && !/(ás|ês|ís|ós|ús|us|is)$/.test(portador || "");
    let w = palavra;
    if (generoGuess(portador) === "f") w = w.replace(/o$/, "a");
    if (pl && !/s$/.test(w)) w += "s";
    return w;
  }
  var estadoAntes = (depois) => OPOSTOS[depois.replace(/a(s?)$/, "o$1").replace(/s$/, "")] || null;
  var perfeito3 = (lema) => conjugar(lema, "perfeito", 2) || lema;
  function falanteDe(f) {
    const m = f.texto.match(/[—–]\s*(?:\p{L}+\s+)?(disse|perguntou|respondeu|gritou|sussurrou|murmurou|falou|exclamou|retrucou|ameaçou|prometeu|confessou|mentiu|ordenou|pediu|declarou|implorou|rosnou|riu|suspirou)\s+([\p{Lu}][\p{L}'-]*|ele|ela)/u);
    return m ? m[2] : null;
  }
  function falaPura(f) {
    let t = f.texto.replace(/^\s*[—–-]\s*/, "");
    const k = t.search(/\s[—–]\s/);
    if (k > 0) t = t.slice(0, k);
    return t.trim();
  }
  function atoDeFala(texto) {
    for (const [cod, re] of ATOS_DE_FALA) if (u(re).test(texto)) return cod;
    if (/\?\s*$/.test(texto)) return "D5.2";
    return "D5.1";
  }
  function atoRelatado(texto) {
    if (/\b(perguntou|indagou|quis saber)\b/i.test(texto)) return "D5.2";
    if (/\b(ordenou|mandou|pediu|exigiu|implorou|suplicou)\b/i.test(texto)) return "D5.3";
    if (/\b(prometeu|jurou|garantiu que (iria|ia))\b/i.test(texto)) return "D5.4";
    if (u(/\b(agradeceu|desculpou-se|xingou|lamentou|parabenizou)\b/i).test(texto)) return "D5.5";
    if (u(/\b(declarou|nomeou|proclamou|sentenciou|batizou)\b/i).test(texto)) return "D5.6";
    if (/\b(cumprimentou|saudou|despediu-se)\b/i.test(texto)) return "D5.7";
    return "D5.1";
  }
  var ATMOSFERA = u(/^(?:[^,]{0,40},\s*)?(?:o|a|os|as|um|uma|nenhuma|nenhum)\s+(?:chuva|tempestade fina|vento|brisa|céu|nuvens?|sol|lua|estrelas?|névoa|neblina|frio|calor|ar|silêncio|noite|tarde|manhã|bando de pássaros|corvo|pétalas|música|cheiro|luz|luzes|primeiras luzes|horas|fim de tarde|chuva fina)\b/i);
  var ATMO_VERBO = u(/\b(passavam|caíam|subia|escondia|aumentava|pesava|brilhavam|estava|estavam|era|eram|cobria|cobriam|trazia|caía|caiu|começou a cair|brilhava|brilhavam|iluminava|soprava|sopravam|passava|mudou de direção|cruzou o céu|enchiam|tingia|pairava|vinha|vinham|batia|tomou conta|não parava|aquecia|se acendiam|custavam|rangia|grasnou|nasceu|se punha|voavam|cheirava|sumiu|continuava|chegou)\b/i);
  var EMOCAO_INTERIOR = u(/\b(?:(?:uma onda|um arrepio|uma pontada|um aperto|um calafrio) de (?:medo|raiva|alívio|esperança|culpa|saudade|tristeza|angústia|mágoa|pavor|desespero|ciúme|insegurança|orgulho|ternura|paz|coragem|calma|alegria|vergonha|ódio|nervosismo|ansiedade|emoção|emoções|lágrimas|dor)\s+(?:atravessou|tomou conta de|invadiu|percorreu|subiu por)|(?:tentou|tentava|tentaram) (?:disfarçar|esconder|controlar|conter|engolir) (?:o|a|os|as|seu|sua|seus|suas) (?:medo|raiva|alívio|esperança|culpa|saudade|tristeza|angústia|mágoa|pavor|desespero|ciúme|insegurança|orgulho|ternura|paz|coragem|calma|alegria|vergonha|ódio|nervosismo|ansiedade|emoção|emoções|lágrimas|dor))\b/gi);
  var GESTO_SOMATICO = u(/\b(?:(?:as mãos|os joelhos|as pernas|a voz|o queixo|os lábios|o corpo|os dedos)\s+(?:tremiam|tremia|tremeram|tremeu|falharam|falhou|cederam|vacilaram)|(?:o coração|o peito|a garganta|o estômago)\s+(?:disparou|disparava|apertou|apertava|acelerou|fechou|afundou|gelou|deu um salto)|soltou o ar|soltou um suspiro|prendeu a respiração|respirou fundo|cerrou os punhos|baixou os olhos|desviou o olhar|mordeu o lábio|engoliu em seco|endireitou os ombros|levantou a cabeça|fechou os olhos|sorriu sem vontade|sorriu de leve|riu sem perceber|a respiração falhou|os olhos se encheram de lágrimas)\b/gi);
  function candidatos(f, info) {
    const c = /* @__PURE__ */ new Map();
    const add2 = (n, papel, s, pista, extra = {}) => {
      if (s <= 0) return;
      const a = c.get(n);
      const outro = a && extra.lema && a.lema && a.lema !== extra.lema;
      if (!a || s > a.score) c.set(n, { n, papel, score: Math.min(1, s + (outro ? 0.08 : 0)), pistas: [...a ? a.pistas : [], pista], ...extra, multi: !!(outro || a?.multi) });
      else {
        a.pistas.push(pista);
        if (outro) {
          a.score = Math.min(1, a.score + 0.08);
          a.multi = true;
        }
      }
    };
    const texto = f.texto;
    if (f.tipo === "quebra" || f.tipo === "titulo") return c;
    const toks = tokens3(texto);
    const low = texto.toLowerCase();
    const perguntaNaFala = f.tipo === "dialogo" && /\?\s*$/.test(falaPura(f));
    const fatorFala = 1;
    const vozNarrador = f.tipo === "narracao" && u(/^\s*(confesso|admito|acho|sei|juro|acredito|reconheço|confesso que|não sei)\b/i).test(texto);
    const fimFala = f.tipo === "dialogo" ? (() => {
      const k = texto.slice(2).search(/\s[—–]\s/);
      return k >= 0 ? k + 2 : texto.length;
    })() : 0;
    const comSer = (info?.menc || []).some((m) => m.categoria === "personagem") || /\b(ele|ela|eles|elas|eu|nós|você|vocês)\b/i.test(texto);
    if (!comSer && ATMOSFERA.test(texto) && ATMO_VERBO.test(texto.replace(/^[^,]{0,40},\s*/, ""))) return c;
    if (!comSer && /^\s*(?:(?:dias|semanas|meses|anos|décadas) se passaram|um ano se passou|muito tempo depois|as estações mudaram|o tempo passou|a vida seguiu)\b/i.test(texto)) return c;
    const somatico = [...texto.matchAll(GESTO_SOMATICO), ...texto.matchAll(EMOCAO_INTERIOR)].map((m) => [m.index, m.index + m[0].length]);
    const interiorEmocional = somatico.length > 0 && EMOCAO_INTERIOR.test(texto);
    EMOCAO_INTERIOR.lastIndex = 0;
    for (let k = 0; k < toks.length; k++) {
      const tk = toks[k];
      if (somatico.some(([a, b]) => tk.ini >= a && tk.ini < b)) continue;
      const lemas = lemasDe(tk.t);
      if (!lemas.length) continue;
      let tempo = tempoDe(tk.t);
      if (!tempo && /(ia|iam)$/.test(tk.t.toLowerCase()) && lemas.some((l) => /[ei]r$/.test(l) && [conjugar(l, "imperfeito", 2), conjugar(l, "imperfeito", 5)].includes(tk.t.toLowerCase()))) tempo = "imperfeito";
      const emFala = tk.ini < fimFala;
      const antes = toks.slice(Math.max(0, k - 2), k).map((x) => x.t.toLowerCase());
      const negado = antes.some((x) => NEG2.has(x));
      const depois = texto.slice(tk.fim, tk.fim + 60).toLowerCase();
      const ant1 = antes[antes.length - 1] || "";
      const complemento = lemas.includes(tk.t.toLowerCase()) && (MODAIS.has(ant1) || [...lemasDe(ant1)].some((l) => MODAIS_LEMA.has(l)) || ehModal(ant1));
      if (complemento) continue;
      if (DETERMINANTES.has(ant1) && !(tempo && /(ia|iam|ava|avam|ou|eu|iu|aram|eram|iram)$/.test(tk.t.toLowerCase()))) continue;
      if (lemas.includes(tk.t.toLowerCase()) && !/^(ao|sem|após)$/.test(ant1)) continue;
      const sub = emSubordinada(texto, tk.ini);
      if (f.tipo === "narracao" && /^(confesso|admito|conto|juro|prometo|revelo|confessei|admiti)$/i.test(tk.t)) continue;
      const auxAntes = /^(foi|foram|fora|é|são|era|eram|tinha|tinham|havia|haviam|tem|têm|sido|ter|ser|estava|estavam|ficou|ficaram)$/.test(ant1);
      const ehPart = /(ad|id)[oa]s?$/.test(tk.t.toLowerCase()) && (!auxAntes || /^(estava|estavam|ficou|ficaram|está|estão|tinha|tinham)$/.test(ant1) && !/(ad|id)[oa]s?$/.test(ant1) && /^(estava|estavam|está|estão)$/.test(ant1));
      if (ehPart) continue;
      const subj = /(sse|ssem|ssemos)$/.test(tk.t.toLowerCase());
      if (subj) continue;
      for (const lema of lemas) {
        for (const e of entradasDe(lema)) {
          let { n, papel } = e;
          let s = e.peso * fatorFala;
          const p = [`${tk.t} (${lema}${e.via ? ", como " + e.via : ""})`];
          if (emFala) s *= ["N2", "N3", "N4", "N7"].includes(n) ? 0.55 : 0.8;
          if (emFala && perguntaNaFala) s *= 0.35;
          if (sub) s *= 0.6;
          if (vozNarrador) s *= 0.4;
          if (lema === "esconder" && n === "N3" && !/-se$|^se$/.test(tk.t + " " + ant1) && !/\bse\s+escond/i.test(texto)) continue;
          if (lema === "esconder" && n === "N9" && (/-se$/.test(tk.t) || /\bse\s+escond/i.test(texto))) continue;
          if (tempo === "imperfeito") {
            if (n === "N1") s *= 1.15;
            else if (["N2", "N5", "N6", "N7"].includes(n)) s *= 0.78;
          }
          if (n === "N1" && tempo && tempo !== "imperfeito") s *= 0.5;
          if (subj) s *= 0.6;
          if (tempo === "futuro_pret") s *= 0.7;
          if (negado) {
            if (n === "N7" && papel === "sucesso" && tempo === "imperfeito") {
              n = "N4";
              papel = "obstaculo";
              s = 0.6;
              p.push("não conseguia: oposição em curso");
            } else if (n === "N7" && papel === "sucesso") {
              papel = "fracasso";
              p.push("negado: fracasso");
            } else if (n === "N2" || n === "N5") s *= 0.4;
            else if (n === "N3") s *= 0.5;
          }
          if (n === "N3" && papel === "travessia" && MOVIMENTO_FRACO.has(lema) && !RX.rumo.test(depois) && !/^\s+(para|até|pel[oa]s?|em direção)/.test(depois)) s *= 0.6;
          if (lema === "perder" && RX.luta.test(depois)) {
            n = "N7";
            papel = "fracasso";
            s = 0.72;
            p.push("perdeu a disputa");
          }
          if (lema === "contar" && !/(verdade|segredo|tudo|que )/.test(depois)) s *= 0.5;
          if (lema === "encontrar" || lema === "achar") {
            if (RX.pista.test(depois)) {
              papel = "pista";
              s = Math.max(s, 0.75);
            } else if (/^\s+(o |a )?[\p{Lu}]/u.test(texto.slice(tk.fim, tk.fim + 12))) s *= 0.7;
          }
          if (lema === "seguir" && n === "N3" && papel === "perseguicao" && !/^\s+(o |a )?[\p{Lu}]/u.test(texto.slice(tk.fim, tk.fim + 12))) papel = "travessia";
          if (lema === "conseguir" && /^\s+\p{L}+(ar|er|ir)\b/u.test(texto.slice(tk.fim, tk.fim + 20))) s = Math.max(s, 0.72);
          if (lema === "salvar" || lema === "resgatar") {
            n = "N7";
            papel = "resgate";
          }
          if ((lema === "abandonar" || lema === "desistir") && /(busca|procura|plano|missão|ideia)/.test(depois)) {
            n = "N7";
            papel = "abandono";
            s = 0.7;
          }
          if (lema === "deixar" || lema === "deixou") continue;
          if (n === "N2" && papel !== "ruptura" && VINCULO.test(texto)) {
            papel = "ruptura";
            s = Math.max(s, 0.66);
          }
          add2(n, papel, s, p.join(" · "), { verbo: tk.t, lema, ini: tk.ini, fim: tk.fim, tempo, negado });
        }
      }
    }
    if (RX.tent.test(texto) && !interiorEmocional) {
      add2("N3", "objetivo", 0.55 * fatorFala, "tentativa");
      if (RX.adv.test(texto) || RX.falha.test(texto)) add2("N4", "obstaculo", 0.62 * fatorFala, "tentativa frustrada");
    }
    if (RX.falha.test(texto)) {
      if (RX.fracasso.test(texto)) add2("N7", "fracasso", 0.66, "em vão / sem sucesso");
      else add2("N4", "obstaculo", 0.58, "não conseguiu / não pôde");
    }
    if (RX.adv.test(texto) && (c.has("N3") || c.has("N7")) && !c.has("N4")) add2("N4", "obstaculo", 0.42, "adversativa contra a trajetória");
    const pr = texto.match(RX.prop);
    if (pr && ehInfinitivo(pr[2])) {
      const meta = texto.slice(pr.index).replace(/[.!?…]+$/, "");
      const ja = c.get("N3");
      add2("N3", ja ? ja.papel : "objetivo", Math.max(0.6, (ja?.score || 0) + 0.15) * fatorFala, `propósito: "${meta.slice(0, 40)}"`, { meta, ...ja ? { verbo: ja.verbo, lema: ja.lema, ini: ja.ini, fim: ja.fim } : {} });
    }
    if (RX.rumo.test(texto)) {
      const ja = c.get("N3");
      if (ja) {
        ja.score = Math.min(1, ja.score + 0.15);
        ja.pistas.push("rumo a / em busca de");
      } else add2("N3", /busca|procura/.test(low) ? "busca" : "travessia", 0.5, "rumo a / em busca de");
    }
    const conIni = RX.con.exec(texto);
    if (conIni) {
      const papel = RX.custo.test(texto) ? "custo" : /\b(punid|castigad|condenad|banid|exilad|expuls|pres[oa]s?\b)/i.test(texto) ? "punicao" : /\b(recompens|premiad|honrad|condecorad|recebeu)/i.test(texto) ? "recompensa" : RX.pend.test(texto) ? "pendencia" : /\b(espalhou|espalhar|todos souberam|a notícia)/i.test(texto) ? "propagacao" : "alteracao";
      const jaN8 = c.get("N8");
      add2("N8", jaN8 && jaN8.papel !== "alteracao" ? jaN8.papel : papel, conIni.index < 25 ? 0.78 : 0.6, `conector de consequência: "${conIni[0]}"`);
    } else if (RX.custo.test(texto)) add2("N8", "custo", 0.6, "custo");
    if (RX.pend.test(texto)) add2("N8", "pendencia", 0.55, "nova pendência");
    if (RX.per.test(texto)) {
      const ja = c.get("N2");
      if (ja) {
        ja.score = Math.min(1, ja.score + 0.15);
        ja.pistas.push("de repente / foi quando");
      } else if (info.eventos.length) add2("N2", "gatilho", 0.5, "de repente + acontecimento");
    }
    if (RX.fim.test(texto)) {
      const ja = c.get("N7");
      if (ja) {
        ja.score = Math.min(1, ja.score + 0.15);
        ja.pistas.push("finalmente / por fim");
      } else if (info.eventos.length) add2("N7", "sucesso", 0.42, "finalmente + acontecimento");
    }
    if (RX.dis.test(texto)) {
      const ja = c.get("N11");
      if (ja) {
        ja.score = Math.min(1, ja.score + 0.2);
        ja.pistas.push("aos poucos / com o tempo");
      } else if (/\b(deixou de|deixaram de)\s+(procurar|lutar|buscar|esperar|tentar)/i.test(texto)) add2("N11", "desistencia", 0.62, "deixou de");
      else if (u(/\b(rancor|ódio|raiva|amor|amizade|medo|vínculo|guerra|conflito|disputa|rivalidade)\b/i).test(texto)) add2("N11", /amizade|amor|vínculo/i.test(texto) ? "extincao" : "esvaziamento", 0.6, "sentimento ou conflito que se apaga");
    }
    const delim = /\b(restavam|restava|só havia|havia apenas|apenas duas|apenas dois)\b.{0,40}\b(opções|caminhos|saídas|escolhas|alternativas)/i.test(texto);
    const bif = RX.bif.test(texto) && !delim;
    if (bif) add2("N10", /separ|divid|grupo/.test(low) ? "divisao" : "encruzilhada", 0.78, "dois caminhos / encruzilhada");
    if (/\b(podia|poderia|podiam)\b.{3,60}\bou\b/i.test(texto) && /\bmas não (os|as) (dois|duas)|apenas um|só um/i.test(texto)) add2("N10", "dilema_aberto", 0.7, "ou… ou, não os dois");
    if (/\b(restavam|restava|só havia|havia apenas|apenas duas|apenas dois)\b.{0,40}\b(opções|caminhos|saídas|escolhas|alternativas)/i.test(texto)) add2("N6", "delimitacao", 0.76, "opções contadas");
    if (RX.sel.test(texto)) {
      const ja = c.get("N6");
      if (ja) {
        ja.score = Math.min(1, ja.score + 0.15);
        ja.pistas.push("em vez de / deixando");
      } else add2("N6", "escolha", 0.55, "em vez de / deixando");
    }
    if (RX.rev.test(texto)) {
      const ja = c.get("N5");
      if (ja) {
        ja.score = Math.min(1, ja.score + 0.15);
        ja.pistas.push("percebeu que / descobriu que");
      } else add2("N5", "descoberta", 0.62, "percebeu que / soube que");
    }
    if (RX.desm.test(texto)) add2("N5", "desmistificacao", 0.66, "na verdade / não passava de");
    if (RX.ofu.test(texto)) {
      const ja = c.get("N9");
      if (ja) ja.score = Math.min(1, ja.score + 0.2);
      else add2("N9", /lembr/.test(low) ? "esquecimento" : /apag/.test(low) ? "apagamento" : "ruido", 0.58, "perda de clareza");
    }
    if (/^\s*(um|uma|uns|umas|alguém)\s/i.test(texto) && u(/\b(chegou|chegaram|entrou|entraram|apareceu|apareceram|surgiu|surgiram|irrompeu|invadiu|invadiram|adentrou|veio|vieram|bateu à porta)\b/i).test(texto)) add2("N2", "intrusao", 0.72, "alguém de fora chega");
    if (!RX.bif.test(texto) && u(/\b(abriu|abriram|abriu-se|se abriu|se abriram|destrancou|destrancaram|liberou|cedeu passagem|deu passagem)\b/i).test(texto) && RX.barreira.test(texto) && (RX.fim.test(texto) || u(/\b(para (ele|ela|eles|elas|nós|todos)|livre|caminho|passagem|saída)\b/i).test(texto))) add2("N2", "oportunidade", 0.72, "caminho que se abre");
    if (u(/\b(empat|nenhum dos dois|impasse|sem vencedor|ninguém venceu|nem um nem outro)/i).test(texto)) add2("N7", "impasse", 0.8, "ninguém vence");
    if (u(/\b(assinaram|assinou|selaram|selou|firmaram|firmou|fizeram as pazes|apertaram as mãos)\b/i).test(texto) && u(/\b(tratado|acordo|paz|pacto|trégua|aliança|contrato|mãos)\b/i).test(texto)) add2("N7", "acordo", 0.76, "acordo firmado");
    if (u(/\b(como recompensa|em recompensa|como prêmio|em troca|recompensou|premiou)\b/i).test(texto)) add2("N8", "recompensa", 0.76, "recompensa");
    if (u(/\b(de propósito|propositalmente|falsificad|forjad|adulterad|era falso|era falsa)/i).test(texto)) add2("N9", "mentira", 0.62, "falsidade deliberada");
    if (f.tipo === "dialogo" && u(/\b(fui eu|era eu|eu (matei|menti|roubei|traí|escondi|fiz isso)|a verdade é|confesso|tenho que (te |lhe )?contar)\b/i).test(texto.slice(0, fimFala))) add2("N5", "segredo", 0.76, "confissão na fala");
    for (const [re, n, papel, peso, nome] of EXPRESSOES) if (re.test(texto)) add2(n, papel, peso, `expressão: ${nome}`);
    if (CONCESSIVA.test(texto) && (/\b(não|nunca|nem)\b/i.test(texto) || RX.falha.test(texto))) add2("N4", "obstaculo", 0.68, "por mais que… não");
    if (u(/\b(separava|separavam|bloqueava|bloqueavam|isolava|isolavam|barrava|barravam)\b/i).test(texto)) add2("N4", "barramento", 0.66, "algo se interpõe");
    if (u(/\b(tinha|tinham|tenho|temos|tive) (que|de) \p{L}+r\b|\b(precisava|precisavam|precisava de)\b/i).test(texto) && f.tipo === "narracao" && !/\?\s*$/.test(texto)) add2("N3", "objetivo", 0.6, "tinha que / precisava");
    if (f.tipo === "dialogo" && u(/\b(é você|foi você|era você|(o|a) (traidor|traidora|culpado|culpada|assassino|assassina) é)\b/i).test(texto.slice(0, fimFala))) add2("N5", "identificacao", 0.7, "acusação na fala");
    nominais(texto, toks, add2);
    const semVerboForte = ![...c.values()].some((x) => x.n !== "N1" && x.score >= 0.5);
    if (RX.est.test(texto)) add2("N1", "referencia", 0.66, "havia / existia / vivia");
    if (RX.ident.test(texto)) add2("N1", "identidade", 0.62, "chamava-se / era conhecido");
    if (/^\s*[\p{Lu}][\p{L}'-]*(\s+[\p{Lu}][\p{L}'-]*)?\s+(era|é|eram|são)\s+(o|a|os|as|um|uma)\s/u.test(texto) && semVerboForte) add2("N1", "identidade", 0.56, "X era o/um…");
    if (RX.habito.test(texto) && semVerboForte) add2("N1", "normalidade", 0.5, "hábito");
    if (info.relacoes.length && semVerboForte) add2("N1", "vinculo", 0.52, "relação vigente");
    if (info.regras.length && semVerboForte) add2("N1", "regra", 0.58, "regra do mundo");
    if (info.estados.length && semVerboForte && RX.copula.test(texto)) add2("N1", "referencia", 0.5, "estado vigente");
    const maxRegra = Math.max(0, ...[...c.values()].map((x) => x.score));
    if (maxRegra < 0.4 && f.tipo === "narracao" && f.dominante === "representar" && !f.funcoes?.interiorizar?.ativo && !vozNarrador && !/\?\s*$/.test(texto) && toks.length >= 3) {
      const L2 = lerSentido(texto);
      if (L2 && L2.confianca >= 0.4 && L2.semelhanca >= SEM_MIN) add2(L2.n, L2.papel, 0.3 + 0.3 * L2.confianca, `protótipos (${Math.round(L2.confianca * 100)}%): parecida com "${L2.vizinhos[0].texto}"`, { prototipo: true });
    }
    if (f.tipo === "dialogo") {
      const fala = falaPura(f);
      if (u(/\b(vou te|vou lhe|vai pagar|vai se arrepender|se você|se der mais|ou eu|você vai morrer|eu te mato)\b/i).test(fala)) add2("N2", "ameaca", 0.62, "ameaça na fala");
      else if (u(/\b(prometo|juro)\b/i).test(fala)) add2("N3", "intencao", 0.5, "promessa na fala");
    }
    return c;
  }
  var CAUSAL_ANTES = u(/\b(por causa d[oa]s?|devido [àa]s?|após [oa]s?|depois d[oa]s?|em razão d[oa]s?|graças [àa]s?|com [oa]s?)\s*$/i);
  function nominais(texto, toks, add2) {
    for (let k = 0; k < toks.length; k++) {
      const w = toks[k].t.toLowerCase();
      const nom = NOMES_OPERACAO[w] || NOMES_OPERACAO[w.replace(/s$/, "")];
      if (!nom) continue;
      const ant = (toks[k - 1]?.t || "").toLowerCase();
      if (!DETERMINANTES.has(ant) && !/^(sua|seu|tal|essa|esta|aquela)$/.test(ant)) continue;
      const [n, papel] = nom;
      const antes = texto.slice(0, toks[k].ini);
      if (CAUSAL_ANTES.test(antes)) {
        add2("N8", "alteracao", 0.62, `por causa d${ant.endsWith("a") ? "a" : "o"} ${w}`);
        continue;
      }
      const sujeito = toks.slice(0, k).every((x) => DETERMINANTES.has(x.t.toLowerCase()) || /^[\p{Lu}]/u.test(x.t) === false && x.t.length < 4);
      let verbo = null;
      for (let j = k + 1; j < toks.length && j < k + 8; j++) {
        const t = toks[j].t.toLowerCase();
        if (FORMAS_CAUSA.has(t)) {
          verbo = FORMAS_CAUSA.get(t);
          break;
        }
        if (lemasDe(t).length) {
          verbo = "!";
          break;
        }
        if (tempoDe(t)) {
          verbo = "?";
          break;
        }
      }
      const mudaTudo = u(/^\s*(de \p{L}+\s+)?(mudou|mudara|abalou|transformou|virou|destruiu|arruinou|acabou com)\b/i).test(texto.slice(toks[k].fim));
      if (sujeito && n === "N3" && ["levar", "trazer"].includes(verbo)) {
        add2(n, papel, 0.74, `"${w}" leva a algum lugar`);
        continue;
      }
      if (sujeito && verbo && !["?", "!"].includes(verbo)) {
        const pc = verbo === "custar" ? "custo" : ["render", "valer", "garantir", "conceder", "dar"].includes(verbo) ? "recompensa" : verbo === "condenar" ? "punicao" : "alteracao";
        add2("N8", pc, 0.74, `"${w}" causa: ${verbo}`);
      } else add2(n, papel, sujeito && mudaTudo ? 0.72 : verbo === "!" ? 0.35 : sujeito ? 0.6 : 0.4, `nome de ação: ${w}`, { lema: w });
    }
  }
  function viterbi(listas, quebras) {
    const estados = ["∅", ...ORDEM_N];
    const memorias = ["N0", ...ORDEM_N];
    const emissao = (c, s) => {
      if (s === "∅") return Math.log(VAZIO);
      const x = c.get(s);
      return x && x.score >= 0.25 ? Math.log(x.score + 0.02) : -9;
    };
    let V = /* @__PURE__ */ new Map([["∅|N0", { v: 0, trilha: [] }]]);
    for (let i = 0; i < listas.length; i++) {
      const c = listas[i];
      const nv = /* @__PURE__ */ new Map();
      for (const [k, { v, trilha }] of V) {
        let mem = k.split("|")[1];
        if (quebras[i]) mem = "N0";
        for (const s of estados) {
          const e = emissao(c, s);
          if (e < -8) continue;
          const bonus = s === "∅" ? 0 : 0.8 * (TR[mem]?.[s] || 0);
          const m2 = s === "∅" ? mem : s;
          const chave2 = `${s}|${m2}`;
          const total = v + e + bonus;
          if (!nv.has(chave2) || nv.get(chave2).v < total) nv.set(chave2, { v: total, trilha: [...trilha, s] });
        }
      }
      V = new Map([...nv].sort((a, b) => b[1].v - a[1].v).slice(0, 40));
    }
    const melhor = [...V.values()].sort((a, b) => b.v - a.v)[0];
    return melhor ? melhor.trilha : listas.map(() => "∅");
  }
  var OBJ_CENARIO = /* @__PURE__ */ new Map();
  for (const o of ["O.E7", "O.E6", "O.E5", "O.E4", "O.E3", "O.E2"]) for (const w of CENARIO[o].split(" ")) if (!OBJ_CENARIO.has(w)) OBJ_CENARIO.set(w, o);
  var PRIOR_SENT = ["noun.person", "noun.animal", "noun.group", "noun.location", "noun.artifact", "noun.object", "noun.substance", "noun.food", "noun.plant", "noun.body"];
  var NAO_NOME = new Set("Garoto Fique Pode Fala Lembre Cuidado Mesmo Todo Engraçado Imagina Vai Respira Pensa Escute Atenção Muito Tá Hum Sério Valeu Obrigado Perdão Jovem Desde Ninguém Acontece Eu Postura Errar Força Nada Passo Relaxa Tenta Isso Quanto Quem Por Precisa Impressionante Alguém Venha Seria Toda Há Os Não Escuta Olha Havia Dava Veja Espera Calma Relaxa Que Quantos Quantas Qual Quem Desde Até Talvez Confesso Fala Vai Vou Bora Mano Foi Era Sem Rápido Devagar Obrigado Sim Não Ah Oh Ei Hm Droga Tchau Ele Ela Eles Elas Mas E Então Depois Quando Se Não Já Ainda Talvez Nunca Sempre Aquele Aquela Isso Aquilo Este Esta Esse Essa Por Para Com Sem Em No Na Nos Nas Um Uma O A Os As De Do Da Ao À Eu Tu Você Nós Vós Vocês Meu Minha Seu Sua Naquela Naquele Nesse Nessa Neste Nesta Enquanto Como Onde Porque Pois Logo Assim Ninguém Alguém Tudo Nada Cada Todo Toda Todos Todas Agora Hoje Ontem Amanhã Sim Lá Aqui Ali Mais Muito Pouco".split(" "));
  var RELACIONAIS = new Set("frente lado meio fundo cima baixo volta redor centro beira perto longe direita esquerda costas vez tempo jeito modo forma maneira parte resto".split(" "));
  var NOMES_NO_MEIO = /* @__PURE__ */ new Set();
  var dentroDeItalico = (t, pos) => {
    const a = t.slice(0, pos).split("*").length - 1;
    return a % 2 === 1;
  };
  var tipoLexical = (w) => {
    if (RELACIONAIS.has(w)) return null;
    const sing = w.replace(/(ões|ães)$/, "ão").replace(/s$/, "");
    if (OBJ_CENARIO.has(w)) return { lema: w, o: OBJ_CENARIO.get(w) };
    if (OBJ_CENARIO.has(sing)) return { lema: sing, o: OBJ_CENARIO.get(sing) };
    if (!lexicoCarregado()) return null;
    const a = analisarPalavra(w);
    if (!a || !/substantivo/.test(a.classe || "")) return null;
    const X = relacoesCarregadas() && relacoesDe(a.lema)?.X || [a.sentido];
    if (!PRIOR_SENT.includes(a.sentido) && a.sentido !== "noun.communication") return null;
    if (X.includes("noun.communication") && X.some((x) => ["noun.artifact", "noun.substance", "noun.object"].includes(x))) return { lema: a.lema, o: "O.E7" };
    const sent = PRIOR_SENT.includes(a.sentido) ? a.sentido : null;
    if (!sent) return null;
    let o = SENTIDO_PARA_O[sent];
    if (o === "O.E5" && (a.mundo === "grupo.instituicao" || OBJ_CENARIO.get(a.lema) === "O.E6")) o = "O.E6";
    return { lema: a.lema, o };
  };
  function mencoesLexicais(f, menc) {
    if (f.tipo === "quebra" || f.tipo === "titulo") return [];
    const out = [];
    const ocupado = (ini, fim) => menc.some((m) => m.ini < fim && m.fim > ini) || out.some((m) => m.ini < fim && m.fim > ini);
    const toks = tokens3(f.texto);
    for (let k = 0; k < toks.length; k++) {
      const tk = toks[k];
      const ini = f.inicio + tk.ini, fim = f.inicio + tk.fim;
      if (ocupado(ini, fim)) continue;
      const ant = (toks[k - 1]?.t || "").toLowerCase();
      if (/^[\p{Lu}]/u.test(tk.t) && dentroDeItalico(f.texto, tk.ini)) continue;
      if (/^[\p{Lu}]/u.test(tk.t) && k > 1 && /^d[eoa]s?$/i.test(toks[k - 1].t) && /^[\p{Lu}]/u.test(toks[k - 2].t)) continue;
      if (/^[\p{Lu}]/u.test(tk.t) && (k === 0 || /[.!?…—:]\s*$/.test(f.texto.slice(0, tk.ini))) && !NOMES_NO_MEIO.has(tk.t)) {
        const lw = tk.t.toLowerCase();
        if (NAO_NOME.has(tk.t) || /^(\d|um|dois|três|quatro|cinco|seis|sete|oito|nove|dez|vinte|trinta|cem|mil|sessenta|setenta|oitenta|noventa|quarenta|cinquenta)/i.test(lw)) continue;
        if (lexicoCarregado() && analisarPalavra(lw) && !/próprio/.test(analisarPalavra(lw).classe || "")) continue;
        if (lemasDe(lw).length || tempoDe(lw)) continue;
        const prox = toks[k + 1]?.t || "";
        if (!(tempoDe(prox) || lemasDe(prox).length || /^,$/.test(f.texto[tk.fim]))) continue;
      }
      if (/^[\p{Lu}]/u.test(tk.t) && !NAO_NOME.has(tk.t) && (k > 0 || toks.length > 1)) {
        let j = k;
        let nome = tk.t;
        while (toks[j + 1] && (/^[\p{Lu}]/u.test(toks[j + 1].t) || /^(d[eoa]s?)$/.test(toks[j + 1].t) && toks[j + 2] && /^[\p{Lu}]/u.test(toks[j + 2].t))) {
          j++;
          nome += " " + toks[j].t;
        }
        if (k === 0 && !toks[1]) continue;
        const depois = toks[j + 1]?.t || "";
        const lugar = /^(em|no|na|para|de|até)$/i.test(ant) && !/(ou|eu|iu|ava|ia)$/.test(depois);
        const lex = lexicoCarregado() ? analisarPalavra(tk.t) : null;
        if (lex && lex.classe && !/nome|próprio|substantivo/.test(lex.classe) && k === 0) continue;
        const cab = tipoLexical(tk.t.toLowerCase());
        const comArt = /^(o|a|os|as|um|uma|do|da|no|na|ao|à|pelo|pela)$/.test(ant);
        const o = lugar || /^lugar/.test(lex?.mundo || "") ? "O.E4" : comArt && cab ? cab.o : "O.E1";
        out.push({ nome, categoria: o === "O.E1" ? "personagem" : "lugar", subtipo: "novo", o, id: "N:" + nome, ini, fim: f.inicio + toks[j].fim });
        k = j;
        continue;
      }
      if (!DETERMINANTES.has(ant) && !/^(sua|seu|suas|seus|meu|minha|tal|cada|velho|velha|antigo|antiga|grande)$/.test(ant)) continue;
      const w = tk.t.toLowerCase();
      if (NOMES_OPERACAO[w] || w.length < 3) continue;
      const t = tipoLexical(w);
      if (!t) continue;
      out.push({ nome: t.lema, categoria: "lexico", subtipo: null, o: t.o, id: "L:" + t.lema, ini, fim });
    }
    return out;
  }
  function sujeitoTexto(texto) {
    let t = texto.replace(/^\s*[^,]{1,25},\s*/, (m2) => /^\s*(por isso|então|depois|assim|naquela|naquele|com isso|logo|portanto|em seguida|mais tarde)/i.test(m2) ? "" : m2);
    const m = t.match(/^\s*(?:(?:[OoAa]s?|[Uu]ma?|[Aa]quel[ea]|[Ee]st[ea]|[Ee]ss[ea])\s+)?([\p{L}'-]+(?:\s+(?:d[eoa]s?)\s+[\p{L}'-]+|\s+[\p{Lu}][\p{L}'-]*)*)/u);
    if (!m) return null;
    const w = m[1].trim();
    if (/^(ele|ela|eles|elas|não|nunca|então|depois|naquela|naquele|quando|mas|e|se|já|desde|até|quantos|quantas|que|qual|quem|onde|como|três|dois|duas|um|uma|mil|cem|horas|dias|anos|ninguém|alguém|nada|tudo|talvez|sem|por|para|com|em|de|ao|à)$/i.test(w.split(/\s/)[0])) return null;
    return w.split(/\s+/).slice(0, 5).join(" ");
  }
  function estadosDa(f, menc) {
    const out = [];
    const toks = tokens3(f.texto);
    for (const [cod, raizes] of Object.entries(ESTADOS_TIPO)) {
      const rs = raizes.split(" ");
      for (const tk of toks) {
        const w = tk.t.toLowerCase();
        if (rs.some((r) => r.length <= 4 ? w === r || w === r + "s" || w === r + "a" || w === r + "o" || w === r + "as" || w === r + "os" : w.startsWith(r))) {
          if (cod !== "O.S2" && !RX.copula.test(f.texto) && !/\b(ficou|ficaram|tornou-se|caiu|jazia|mantinha-se|parecia|pareciam|estava|estavam)\b/i.test(f.texto)) continue;
          const portador = menc.filter((m) => m.ini - f.inicio <= tk.ini).slice(-1)[0] || null;
          const nome = portador ? portador.nome : sujeitoTexto(f.texto) || menc[0]?.nome || null;
          out.push({ codigo: cod, valor: w, portador: nome, portadorId: portador ? portador.id : null });
          break;
        }
      }
    }
    return out;
  }
  function relacoesDa(f, menc) {
    const out = [];
    const ap = f.texto.match(/([\p{Lu}][\p{L}'-]+(?:\s[\p{Lu}][\p{L}'-]+)?),\s+(?:o|a)\s+([^,.;]{3,45}),/u);
    if (ap) out.push({ codigo: "O.R1", marca: "aposto", a: ap[1], b: ap[2].trim(), aId: null, bId: null });
    const tem = RX_LIG.test(f.texto) || /\b(pertenc|comand|lider|obedec|represent|simboliz|signific|possu|ligava|ligavam|conectava|jurisdi)/i.test(f.texto);
    if (!tem) return out;
    for (const [cod, re] of PADROES_RELACAO) {
      const m = u(re).exec(f.texto);
      if (!m) continue;
      if (cod === "O.R8" && menc.length < 2 && !/separad|entre/i.test(m[0])) continue;
      const a = menc[0] || null;
      const b = menc.find((x) => x.nome !== a?.nome) || null;
      const aNome = a?.nome || sujeitoTexto(f.texto);
      if (!aNome) continue;
      out.push({ codigo: cod, marca: m[0], a: aNome, b: b?.nome || null, aId: a?.id || null, bId: b?.id || null });
    }
    return out;
  }
  function regrasDa(f) {
    const out = [];
    if (f.tipo === "quebra" || f.tipo === "titulo") return out;
    for (const [cod, re] of PADROES_REGRA) {
      const m = u(re).exec(f.texto);
      if (!m) continue;
      if (f.tipo === "dialogo" && cod !== "O.G6") continue;
      out.push({ codigo: cod, marca: m[0] });
    }
    return out;
  }
  function discursoDa(f, sits, contexto) {
    const fn = f.funcoes || {};
    const out = { ativas: [] };
    for (const nome of Object.keys(FUNCAO_PARA_D)) {
      const x = fn[nome];
      if (!x || !x.ativo) continue;
      const sub2 = x.subsubtipo && SUBTIPO_PARA_D[`${nome}.${x.subtipo}.${x.subsubtipo}`] || SUBTIPO_PARA_D[`${nome}.${x.subtipo}`] || null;
      out.ativas.push({ funcao: nome, d: FUNCAO_PARA_D[nome], sub: sub2 });
    }
    const rep = fn.representar || {};
    const fala = f.tipo === "dialogo" || rep.ativo && ["fala_direta", "fala_relatada", "fala_livre"].includes(rep.subtipo);
    let d = FUNCAO_PARA_D[f.dominante] || "D1";
    let sub = null;
    let dominante = f.dominante;
    if ((d === "D7" || d === "D8") && f.tipo === "narracao") {
      const cont = Object.keys(FUNCAO_PARA_D).filter((n) => !["focalizar", "estruturar"].includes(n) && fn[n]?.ativo).sort((a, b) => fn[b].score - fn[a].score)[0];
      if (cont) {
        dominante = cont;
        d = FUNCAO_PARA_D[cont];
      } else if (sits.some((s) => ["ACA", "EVE", "PRO"].includes(s.tipo))) {
        dominante = "representar";
        d = "D1";
      }
      out.controle = FUNCAO_PARA_D[f.dominante];
    }
    if (fala) {
      d = "D5";
      if (f.tipo === "dialogo") {
        const t = falaPura(f);
        sub = atoDeFala(t);
        const verboFala = (f.texto.match(/[—–]\s*(\p{L}+)\s+[\p{Lu}]/u) || [])[1] || "";
        if (/^(ordenou|mandou|exigiu|implorou|suplicou|pediu)$/.test(verboFala)) sub = "D5.3";
        else if (/^(perguntou|indagou)$/.test(verboFala)) sub = "D5.2";
        else if (/^(prometeu|jurou|ameaçou)$/.test(verboFala)) sub = "D5.4";
        else if (/^(agradeceu|desculpou-se|xingou|praguejou)$/.test(verboFala)) sub = "D5.5";
        out.modo = "direto";
        out.fala = t;
      } else {
        sub = atoRelatado(f.texto);
        out.modo = rep.subtipo === "fala_livre" ? "indireto livre" : "indireto";
      }
      out.enunciador = contexto.falante || null;
    } else if (/\b(conversaram|discutiram|falaram|negociaram|trocaram palavras)\b/i.test(f.texto) && !fn.interiorizar?.ativo) {
      d = "D5";
      sub = "D5.1";
      out.modo = "narrativizado";
    } else {
      const ativ = out.ativas.find((a) => a.d === d && dominante === a.funcao);
      sub = ativ?.sub || null;
      if (d === "D1") {
        const tipos = new Set(sits.filter((s) => !s.relatado).map((s) => s.tipo));
        const muda = sits.some((s) => s.muda);
        sub = tipos.has("PRO") ? "D1.5" : muda && tipos.has("EVE") ? "D1.4" : tipos.has("ACA") ? "D1.2" : tipos.has("EVE") ? "D1.1" : tipos.has("EST") ? "D1.3" : sub || "D1.2";
      }
      if (d === "D3") {
        if (u(/\b(porque|pois|já que|uma vez que|visto que|por causa d)/i).test(f.texto)) sub = "D3.4a";
        else if (u(/\b(é preciso|era preciso|deve-se|devia-se|basta|primeiro,|para isso)/i).test(f.texto)) sub = "D3.4b";
        else if (u(/^\s*(se|caso)\b|\b(a menos que|desde que|contanto que)\b/i).test(f.texto)) sub = "D3.4c";
        else if (u(/\b(para que|a fim de que|com o objetivo de)\b/i).test(f.texto)) sub = "D3.4d";
        else sub = sub || "D3.1";
      }
      if (d === "D4") {
        if (!sub) sub = "D4.2";
        if (u(/\b(planejou|planejava|traçou um plano|calculou|primeiro .{2,40} depois)\b/i).test(f.texto)) sub = "D4.10";
        else if (u(/\b(pretendia|tinha a intenção|tencionava|estava decidid[oa] a|ia +\p{L}+r)\b/i).test(f.texto) && sub === "D4.7") sub = "D4.8";
        if (fn.focalizar?.ativo && fn.focalizar.subtipo === "percepcao" && !fn.interiorizar?.subtipo) sub = "D4.1";
      }
      if (d === "D6" && !sub) sub = dominante === "enunciar" ? "D6.5" : "D6.1";
      if (d === "D2" && !sub) sub = "D2.5";
      if (d === "D7" && !sub) sub = "D7.1";
      if (d === "D8" && !sub) sub = "D8.3";
    }
    if (!fala && f.tipo === "narracao" && ANTES.test(f.texto) && /\b(fora|foram|tinha|tinham|havia|haviam|\p{L}+ara|\p{L}+era|\p{L}+ira)\b/u.test(f.texto) && !fn.interiorizar?.ativo) {
      d = "D3";
      sub = "D3.2";
    }
    if (f.tipo === "quebra" || f.tipo === "titulo") {
      d = "D8";
      sub = "D8.3";
    }
    out.d = d;
    out.sub = sub;
    out.nome = DISCURSO[d].nome;
    out.subNome = sub ? DISCURSO[d.replace(/\..*/, "")]?.subs[sub] || DISCURSO[sub.slice(0, 2)]?.subs[sub] : null;
    const foc = fn.focalizar || {};
    out.foco = { quem: foc.quem || null, grau: contexto.grau };
    const est = fn.estruturar || {};
    out.tempo = {
      ordem: sits.some((s) => s.ordem === "antes") || est.subtipo === "analepse" ? "analepse" : sits.some((s) => s.ordem === "depois") || est.subtipo === "prolepse" ? "prolepse" : "cronológica",
      ritmo: est.ativo && est.subtipo === "elipse" ? "elipse" : rep.subtipo === "habito" || sits.some((s) => s.habitual) ? "iterativo" : rep.subtipo === "sumario" || u(/\b(durante (anos|meses|semanas|dias)|anos se passaram|meses depois|com o passar)\b/i).test(f.texto) ? "sumário" : ["D2", "D3", "D6"].includes(d) && !sits.some((s) => s.tipo === "ACA" || s.tipo === "EVE") ? "pausa" : "cena"
    };
    out.distancia = f.tipo === "dialogo" ? "mimese (mínima)" : fn.interiorizar?.ativo && fn.interiorizar.modo === 2 ? "indireto livre (média)" : out.modo === "indireto" || out.modo === "narrativizado" || out.tempo.ritmo === "sumário" ? "diegese (máxima)" : "narração (média-alta)";
    if (est.ativo && ["quebra", "titulo", "transicao_espaco", "paralela", "moldura", "gancho"].includes(est.subtipo)) out.discursiva = est.subtipo;
    return out;
  }
  function calcularCamadas(resultado) {
    const frases = resultado.frases || [];
    const evs = resultado.eventos ? resultado.eventos.eventos : [];
    const entidades = resultado.mundo ? resultado.mundo.entidades : [];
    const nomesSeres = /* @__PURE__ */ new Set([
      ...(resultado.elenco || []).map((p) => p.nome),
      ...entidades.filter((e) => e.categoria === "personagem" || e.categoria === "criatura").map((e) => e.nome)
    ]);
    const idPorNome = new Map(entidades.map((e) => [e.nome, e.id]));
    NOMES_NO_MEIO = /* @__PURE__ */ new Set();
    for (const f of frases) for (const tk of tokens3(f.texto).slice(1)) if (/^[\p{Lu}]/u.test(tk.t) && !/[.!?…—:]\s*$/.test(f.texto.slice(0, tk.ini))) NOMES_NO_MEIO.add(tk.t);
    for (const e of entidades) NOMES_NO_MEIO.add(e.nome.split(" ")[0]);
    const elementos = [];
    const vetados = [];
    const elPorId = /* @__PURE__ */ new Map();
    for (const e of entidades) {
      if (e.categoria === "evento") {
        vetados.push({ nome: e.nome, motivo: "acontecimento nomeado é Situação (C4), não Elemento" });
        continue;
      }
      if (e.categoria === "tempo") {
        vetados.push({ nome: e.nome, motivo: "marca de tempo é âncora da Situação (C4)" });
        continue;
      }
      const [o, familia] = CATEGORIA_PARA_O[`${e.categoria}.${e.subtipo}`] || CATEGORIA_PARA_O[e.categoria] || ["O.E2", "Objetos e tecnologia"];
      const el = { id: e.id, nome: e.nome, o, oNome: ONTOLOGIA[o].nome, grupo: ONTOLOGIA[o].grupo, familia, categoria: e.categoria, subtipo: e.subtipo, mencoes: e.mencoes, frases: e.frases || [], estados: [], papeis: [], relacoes: [] };
      elementos.push(el);
      elPorId.set(e.id, el);
    }
    const relacoes = [];
    const MAPA_REL = { possui: "O.R4", "está em": "O.R8", conversam: "O.R9" };
    for (const r of resultado.mundo ? resultado.mundo.relacoes : []) {
      const cod = MAPA_REL[r.tipo];
      if (!cod) continue;
      relacoes.push({ codigo: cod, nome: ONTOLOGIA[cod].nome, a: r.a, b: r.b, frase: null, marca: r.tipo, vezes: r.vezes });
    }
    const regras = [];
    let ultimoAgente = null;
    let falanteAnterior = null;
    const infos = frases.map((f, i) => {
      const menc0 = (f.entidades || []).map((m) => ({ ...m, id: idPorNome.get(m.nome) || m.nome })).filter((m) => m.categoria !== "tempo" && m.categoria !== "evento");
      const lexs = mencoesLexicais(f, f.entidades || []);
      for (const m of lexs) {
        let el = elPorId.get(m.id) || elementos.find((e) => e.nome.toLowerCase() === m.nome.toLowerCase());
        if (!el) {
          el = { id: m.id, nome: m.nome, o: m.o, oNome: ONTOLOGIA[m.o].nome, grupo: ONTOLOGIA[m.o].grupo, familia: FAMILIA_DO_O[m.o], categoria: m.categoria, subtipo: m.subtipo, mencoes: 0, frases: [], estados: [], papeis: [], relacoes: [], novo: true };
          elementos.push(el);
          elPorId.set(el.id, el);
          idPorNome.set(el.nome, el.id);
        }
        m.id = el.id;
        if (el.novo) {
          el.mencoes++;
          if (!el.frases.includes(i)) el.frases.push(i);
        }
        if (el.o === "O.E1") nomesSeres.add(el.nome);
      }
      const menc = [...menc0, ...lexs].sort((a, b) => a.ini - b.ini);
      const eventos = evs.filter((e) => e.frase === i);
      const estados = f.tipo === "narracao" ? estadosDa(f, menc) : [];
      const rels = f.tipo !== "quebra" ? relacoesDa(f, menc) : [];
      const rgs = regrasDa(f);
      let falante = null;
      if (f.tipo === "dialogo") {
        falante = falanteDe(f);
        if (falante === "ele" || falante === "ela") falante = ultimoAgente;
        if (!falante) falante = falanteAnterior && frases[i - 2]?.tipo === "dialogo" ? null : null;
        if (falante) falanteAnterior = falante;
      }
      const sujeito2 = menc.find((m) => m.categoria === "personagem" || m.categoria === "criatura");
      if (sujeito2) ultimoAgente = sujeito2.nome;
      return { menc, eventos, estados, relacoes: rels, regras: rgs, falante };
    });
    const situacoes = [];
    const sitPorFrase = frases.map(() => []);
    const ultimoEstado = /* @__PURE__ */ new Map();
    frases.forEach((f, i) => {
      const info = infos[i];
      const dur = RX_DUR.test(f.texto);
      for (let e of info.eventos) {
        if (["encontrar", "achar"].includes(e.lema) && /-se$/.test(e.verbo)) continue;
        const tempo = tempoDe(e.verbo);
        {
          const pv = f.inicio + Math.max(0, f.texto.indexOf(e.verbo));
          const antesV = info.menc.filter((m) => m.fim <= pv).slice(-1)[0];
          if (antesV && !nomesSeres.has(antesV.nome) && pv - antesV.fim <= 25 && e.agente && !f.texto.slice(antesV.fim - f.inicio, pv - f.inicio).includes(e.agente)) e = { ...e, agente: null };
        }
        if (!e.agente) {
          const pos = f.texto.indexOf(e.verbo);
          const suj = info.menc.filter((m) => m.ini - f.inicio < pos && nomesSeres.has(m.nome)).slice(-1)[0];
          const sujT = !suj && pos > 0 ? sujeitoTexto(f.texto.slice(0, pos)) : null;
          if (suj) e.agente = suj.nome;
          else if (sujT && (SER_COMUM.test(sujT) || /^[\p{Lu}][\p{Ll}'-]+$/u.test(sujT) && !/^\s*(O|A|Os|As)\s/.test(f.texto))) e.agente = sujT;
        }
        const agenteSer = e.agente && (nomesSeres.has(e.agente) || SER_COMUM.test(e.agente) || /^[\p{Lu}]/u.test(e.agente));
        let tipo = e.frequencia === "habitual" || ESTATIVOS.has(e.lema) ? "EST" : dur || tempo === "imperfeito" && ["mundo", "vida"].includes(e.tipo) ? "PRO" : agenteSer && !INVOLUNTARIO.has(e.lema) ? "ACA" : "EVE";
        const muda = ["mundo", "vida", "poder"].includes(e.tipo) || ["perda", "ganho", "troca", "criacao", "manipulacao", "ruptura", "aproximacao"].includes(e.subtipo);
        const posV = f.inicio + Math.max(0, f.texto.indexOf(e.verbo));
        const quem = e.alvo || info.menc.find((m) => m.ini > posV && !nomesSeres.has(m.nome))?.nome || e.agente || info.menc[0]?.nome || null;
        const sit = {
          id: situacoes.length,
          frase: i,
          tipo,
          tipoNome: TIPOS_SITUACAO[tipo].nome,
          subtipo: `${e.tipo}.${e.subtipo}`,
          lema: e.lema,
          verbo: e.verbo,
          agente: e.agente,
          alvo: e.alvo,
          lugar: e.lugar && f.texto.includes(e.lugar) ? e.lugar : null,
          lugarDaCena: e.lugar,
          quando: e.quando,
          ordem: e.ordem,
          modo: e.modo,
          relatado: e.relatado,
          habitual: e.frequencia === "habitual",
          virtual: e.modo !== "aconteceu",
          evento: e.id,
          participantes: [...new Set([e.agente, e.alvo, e.instrumento, e.lugar].filter(Boolean))],
          descricao: `${e.agente || cap2(quem || "—")} · ${e.lema}${e.alvo ? " → " + e.alvo : ""}${e.lugar ? " @ " + e.lugar : ""}`
        };
        if (muda && quem && !sit.virtual) {
          const dep = concordar(participio(e.lema), quem);
          sit.muda = { portador: quem, antes: ultimoEstado.get(quem) || (estadoAntes(participio(e.lema)) ? concordar(estadoAntes(participio(e.lema)), quem) : null), depois: dep };
          ultimoEstado.set(quem, sit.muda.depois);
        }
        sit.validacao = { realidade: !sit.virtual && !sit.relatado, tempo: true, independencia: true, cenico: sit.participantes.length > 0 };
        situacoes.push(sit);
        sitPorFrase[i].push(sit.id);
      }
      if (f.tipo === "narracao" && !info.eventos.length) {
        const m = f.texto.match(u(/\b(repousava|repousavam|repousa|repousam|jazia|jaziam|jaz|permanecia|permaneciam|permanece|vigora|vigorava|vigoram|existia|existiam|existe|habitava|habitavam|habita|morava|moravam|mora|vivia|viviam|vive|mantinha-se|mantinham-se|mantém-se|ficava|ficavam)\b/i));
        if (m) {
          const quem = sujeitoTexto(f.texto) || info.menc[0]?.nome || null;
          const sit = { id: situacoes.length, frase: i, tipo: "EST", tipoNome: "Estado", subtipo: /vigor/i.test(m[0]) ? "O.G3" : "O.S1", valor: m[0], participantes: quem ? [quem] : [], descricao: `${quem || "—"} · ${m[0]}`, ordem: "agora", virtual: false, relatado: false };
          sit.subtipoNome = ONTOLOGIA[sit.subtipo].nome;
          sit.validacao = { realidade: true, tempo: true, independencia: true, cenico: sit.participantes.length > 0 };
          situacoes.push(sit);
          sitPorFrase[i].push(sit.id);
        }
      }
      if (f.tipo === "narracao") {
        let feitos = 0;
        const jaVerbos = new Set(info.eventos.map((e) => e.verbo.toLowerCase()));
        for (const tk of tokens3(f.texto)) {
          if (feitos >= 3 || jaVerbos.has(tk.t.toLowerCase())) continue;
          if (sitPorFrase[i].length && !/^(e|mas|depois|então)$/i.test(tokens3(f.texto.slice(0, tk.ini)).slice(-1)[0]?.t || "") && !/,\s*$/.test(f.texto.slice(0, tk.ini))) continue;
          const tm = tempoDe(tk.t) || (/(ía|íam)$/.test(tk.t) ? "imperfeito" : null);
          if (!tm || !["perfeito", "imperfeito"].includes(tm) || /^(era|eram|estava|estavam|tinha|tinham|havia|ia|iam|foi|foram)$/i.test(tk.t)) continue;
          if (tm === "imperfeito" && !RX_DUR.test(f.texto)) continue;
          const an = lexicoCarregado() ? analisarPalavra(tk.t) : null;
          const lema = an?.lema || tk.t.toLowerCase().replace(/(ou|ava|avam|aram)$/, "ar").replace(/(eu|eram)$/, "er").replace(/(iu|iram)$/, "ir").replace(/ia(m)?$/, "er");
          const suj = info.menc.filter((m) => m.ini - f.inicio < tk.ini && nomesSeres.has(m.nome)).slice(-1)[0]?.nome || sujeitoTexto(f.texto.slice(0, tk.ini));
          const ser = suj && (nomesSeres.has(suj) || SER_COMUM.test(suj) || /^[\p{Lu}][\p{Ll}'-]+$/u.test(suj) && !/^\s*(O|A|Os|As)\s/.test(f.texto));
          const tipo = tm === "imperfeito" ? "PRO" : ser && !INVOLUNTARIO.has(lema) ? "ACA" : "EVE";
          const sit = { id: situacoes.length, frase: i, tipo, tipoNome: TIPOS_SITUACAO[tipo].nome, subtipo: "verbo", lema, verbo: tk.t, agente: ser ? suj : null, alvo: null, participantes: suj ? [suj] : [], descricao: `${suj || "—"} · ${lema}`, ordem: "agora", modo: "aconteceu", virtual: false, relatado: false };
          sit.validacao = { realidade: true, tempo: true, independencia: true, cenico: sit.participantes.length > 0 };
          situacoes.push(sit);
          sitPorFrase[i].push(sit.id);
          feitos++;
        }
      }
      if (f.tipo === "narracao") {
        const pm = f.texto.match(/\b(foi|foram)\s+(\p{L}+?)(ad[oa]s?|id[oa]s?)\b/u);
        if (pm && !info.eventos.some((e) => f.texto.indexOf(e.verbo) >= pm.index)) {
          const raiz = pm[2];
          const lema = pm[3].startsWith("a") ? raiz + "ar" : LEMAS.has(raiz + "ir") || /(ir|uir)$/.test(raiz + "ir") && !LEMAS.has(raiz + "er") ? raiz + "ir" : raiz + "er";
          const quem = sujeitoTexto(f.texto) || info.menc[0]?.nome || null;
          const por = f.texto.slice(pm.index).match(/\bpel[oa]s?\s+([\p{L}'-]+)/u);
          const sit = {
            id: situacoes.length,
            frase: i,
            tipo: por && nomesSeres.has(por[1]) ? "ACA" : "EVE",
            subtipo: "passiva",
            lema,
            verbo: pm[0],
            agente: por ? por[1] : null,
            alvo: quem,
            participantes: [quem, por?.[1]].filter(Boolean),
            ordem: "agora",
            modo: "aconteceu",
            virtual: false,
            relatado: false,
            descricao: `${quem || "—"} · ${pm[2]}${pm[3]}`,
            muda: quem ? { portador: quem, antes: ultimoEstado.get(quem) || null, depois: pm[2] + pm[3] } : void 0
          };
          sit.tipoNome = TIPOS_SITUACAO[sit.tipo].nome;
          sit.validacao = { realidade: true, tempo: true, independencia: true, cenico: sit.participantes.length > 0 };
          if (quem) ultimoEstado.set(quem, pm[2] + pm[3]);
          situacoes.push(sit);
          sitPorFrase[i].push(sit.id);
        }
      }
      for (const st of info.estados) {
        const sit = {
          id: situacoes.length,
          frase: i,
          tipo: "EST",
          tipoNome: "Estado",
          subtipo: st.codigo,
          subtipoNome: ONTOLOGIA[st.codigo].nome,
          valor: st.valor,
          participantes: st.portador ? [st.portador] : [],
          descricao: `${st.portador || "—"} · ${st.valor} (${ONTOLOGIA[st.codigo].nome.toLowerCase()})`,
          ordem: "agora",
          virtual: false,
          relatado: false
        };
        sit.validacao = { realidade: true, tempo: true, independencia: true, cenico: sit.participantes.length > 0 };
        if (st.portador) ultimoEstado.set(st.portador, st.valor);
        situacoes.push(sit);
        sitPorFrase[i].push(sit.id);
        const el = elPorId.get(st.portadorId);
        if (el) el.estados.push({ frase: i, codigo: st.codigo, valor: st.valor });
      }
      for (const r of info.relacoes) {
        const sit = {
          id: situacoes.length,
          frase: i,
          tipo: "REL",
          tipoNome: "Relação concreta",
          subtipo: r.codigo,
          subtipoNome: ONTOLOGIA[r.codigo].nome,
          participantes: [r.a, r.b].filter(Boolean),
          descricao: `${r.a || "—"} ${r.marca} ${r.b || ""}`.trim(),
          ordem: "agora",
          virtual: false,
          relatado: f.tipo === "dialogo"
        };
        sit.validacao = { realidade: true, tempo: true, independencia: true, cenico: sit.participantes.length > 0 };
        situacoes.push(sit);
        sitPorFrase[i].push(sit.id);
        relacoes.push({ codigo: r.codigo, nome: ONTOLOGIA[r.codigo].nome, a: r.a, b: r.b, frase: i, marca: r.marca });
        for (const id of [r.aId, r.bId]) {
          const el = elPorId.get(id);
          if (el) el.relacoes.push({ frase: i, codigo: r.codigo, com: id === r.aId ? r.b : r.a });
        }
      }
      for (const g of info.regras) {
        regras.push({ codigo: g.codigo, nome: ONTOLOGIA[g.codigo].nome, frase: i, marca: g.marca, texto: f.texto, elementos: info.menc.map((m) => m.nome) });
      }
    });
    const listas = frases.map((f, i) => candidatos(f, infos[i]));
    const quebras = frases.map((f) => f.tipo === "quebra" || f.tipo === "titulo");
    const trilha = viterbi(listas, quebras);
    const operacoes = [];
    const opPorFrase = frases.map(() => ({ principal: null, secundarias: [] }));
    const papelDoPortador = (op, i) => {
      const info = infos[i];
      const ev = info.eventos.find((e) => e.lema === op.lema) || null;
      const absIni = op.ini != null ? frases[i].inicio + op.ini : null;
      const antes = absIni != null ? info.menc.filter((m) => m.ini < absIni) : [];
      const depois = absIni != null ? info.menc.filter((m) => m.ini > absIni) : info.menc;
      const sujeito2 = antes.slice(-1)[0] || null;
      const objeto = depois[0] || null;
      const antesTxt = op.ini != null ? frases[i].texto.slice(0, op.ini) : "";
      const nomeColado = (antesTxt.match(/(?:^|[\s,;])([\p{Lu}][\p{L}'-]+)\s+$/u) || [])[1];
      const colado = absIni != null && sujeito2 && absIni - sujeito2.fim <= 3 && (nomesSeres.has(sujeito2.nome) || /^[\p{Lu}]/u.test(sujeito2.nome));
      const sujeitoCoisa = sujeito2 && !nomesSeres.has(sujeito2.nome) && absIni != null && absIni - sujeito2.fim <= 25 && !/^\s*(ele|ela)\b/i.test(frases[i].texto);
      const pron = /^\s*(ele|ela|eles|elas)\b/i.test(frases[i].texto);
      const dono = pron ? (() => {
        for (let k = i - 1; k >= 0 && k >= i - 8; k--) {
          const o = opPorFrase[k].principal;
          if (o && o.n === "N3" && o.agente) return o.agente;
        }
        return null;
      })() : null;
      const primeiroTok = tokens3(frases[i].texto)[0];
      const pt = primeiroTok ? primeiroTok.t.toLowerCase() : "";
      const oculto = !sujeito2 && f2Narr(i) && primeiroTok && (op.ini === primeiroTok.ini || op.ini == null && (tempoDe(pt) || lemasDe(pt).length || /^(precisava|tinha|queria|devia|podia|sabia|pensava)$/.test(pt))) ? ultimoAgenteAte(i) : null;
      const agente = oculto ? oculto : sujeitoCoisa ? null : (colado ? sujeito2.nome : null) || dono || (nomeColado && !/^(O|A|Os|As|Um|Uma|Ele|Ela|Mas|E|Então|Depois|Ninguém)$/.test(nomeColado) ? nomeColado : null) || ev?.agente || (sujeito2 && nomesSeres.has(sujeito2.nome) ? sujeito2.nome : null) || (/^\s*(ele|ela)\b/i.test(frases[i].texto) ? ultimoAgenteAte(i) : null) || infos[i].falante;
      const alvo = ev?.alvo || objeto?.nome || null;
      let portador = null;
      if (op.n === "N4") portador = sujeito2 && !nomesSeres.has(sujeito2.nome) ? sujeito2.nome : objeto?.nome || agente;
      else if (op.n === "N5") portador = objeto?.nome || alvo;
      else if (op.n === "N2") portador = sujeito2?.nome || alvo || agente;
      else if (op.n === "N3" || op.n === "N6") portador = alvo;
      else portador = agente || sujeito2?.nome || null;
      return { agente, alvo, portador };
    };
    function f2Narr(i) {
      return frases[i].tipo === "narracao";
    }
    function ultimoAgenteAte(i) {
      for (let k = i - 1; k >= 0 && k >= i - 6; k--) {
        const s = infos[k].menc.find((m) => nomesSeres.has(m.nome));
        if (s) return s.nome;
      }
      return null;
    }
    frases.forEach((f, i) => {
      const c = listas[i];
      const esc = trilha[i];
      const mk = (x, principal) => {
        const quem = papelDoPortador(x, i);
        const op = {
          id: operacoes.length,
          frase: i,
          n: x.n,
          sigla: PRIMITIVAS[x.n].sigla,
          nome: PRIMITIVAS[x.n].nome,
          papel: x.papel,
          papelNome: nomePapel(x.n, x.papel),
          score: Math.round(x.score * 100) / 100,
          principal,
          verbo: x.verbo || null,
          lema: x.lema || null,
          pistas: x.pistas,
          meta: x.meta || null,
          ...quem
        };
        operacoes.push(op);
        return op;
      };
      if (esc !== "∅" && c.has(esc)) opPorFrase[i].principal = mk(c.get(esc), true);
      for (const x of [...c.values()].sort((a, b) => b.score - a.score)) {
        if (x.n === esc || x.score < 0.5 || opPorFrase[i].secundarias.length >= 2) continue;
        opPorFrase[i].secundarias.push(mk(x, false));
      }
    });
    frases.forEach((f, i) => {
      for (const op of [opPorFrase[i].principal, ...opPorFrase[i].secundarias].filter(Boolean)) {
        if (!op.lema || !op.agente) continue;
        const st = sitPorFrase[i].map((id) => situacoes[id]).find((x) => x.lema === op.lema);
        if (!st || st.agente === op.agente) continue;
        st.agente = op.agente;
        if (st.tipo === "EVE" && (nomesSeres.has(op.agente) || /^[\p{Lu}]/u.test(op.agente)) && !INVOLUNTARIO.has(st.lema)) {
          st.tipo = "ACA";
          st.tipoNome = TIPOS_SITUACAO.ACA.nome;
        }
        st.participantes = [.../* @__PURE__ */ new Set([op.agente, ...st.participantes])];
        st.descricao = `${op.agente} · ${st.lema}${st.alvo ? " → " + st.alvo : ""}${st.lugar ? " @ " + st.lugar : ""}`;
      }
    });
    let perNaCena = 0;
    let resDesde = true;
    frases.forEach((f, i) => {
      if (quebras[i]) {
        perNaCena = 0;
        resDesde = true;
      }
      for (const op of [opPorFrase[i].principal, ...opPorFrase[i].secundarias].filter(Boolean)) {
        if (op.n === "N2") {
          const cx = listas[i].get("N2");
          if (cx && cx.multi && ["perda", "gatilho"].includes(op.papel)) {
            op.detalhe = op.papelNome;
            op.papel = "crise";
          }
          if (perNaCena === 0 && op.principal) op.gatilho = true;
          else if (perNaCena > 0 && !resDesde && ["perda", "gatilho"].includes(op.papel) && op.principal) {
            op.detalhe = op.papelNome;
            op.papel = "escalacao";
          }
          perNaCena++;
          resDesde = false;
        }
        if (op.n === "N4" && ["obstaculo", "bloqueio"].includes(op.papel) && op.portador && RX.barreira.test(op.portador)) {
          op.detalhe = op.papelNome;
          op.papel = "barramento";
        }
        if (op.n === "N5" && op.papel === "descoberta" && RX.pista.test(frases[i].texto)) {
          op.detalhe = op.papelNome;
          op.papel = "pista";
        }
        if (op.n === "N7") resDesde = true;
        op.papelNome = nomePapel(op.n, op.papel);
      }
    });
    const questoes = [];
    const trajetorias = [];
    const conhecimento = {};
    const tensao = [];
    let t = 0;
    const abertas = () => questoes.filter((q) => !q.desfecho);
    const ligacoes = [];
    frases.forEach((f, i) => {
      const ops = [opPorFrase[i].principal, ...opPorFrase[i].secundarias].filter(Boolean);
      for (const op of ops) {
        const quem = op.agente || op.portador || "alguém";
        if (op.n === "N2" || op.n === "N9" || op.n === "N10") {
          const pergunta = op.n === "N2" ? op.papel === "ameaca" ? `A ameaça contra ${op.alvo || quem} vai se cumprir?` : `O que vai acontecer depois de "${op.verbo || op.papelNome.toLowerCase()}"${op.portador ? ` (${op.portador})` : ""}?` : op.n === "N9" ? `A verdade sobre ${op.portador || "o que foi encoberto"} vai vir à tona?` : `Que caminho será tomado?`;
          questoes.push({ id: questoes.length, abre: i, op: op.id, tipo: op.n === "N9" ? "epistêmica" : op.n === "N10" ? "escolha" : "mundo", pergunta, participantes: [op.agente, op.alvo, op.portador].filter(Boolean), desfecho: null, fecha: null, custos: [] });
          op.abre = questoes.length - 1;
        }
        const comMeta = op.meta || ["busca", "fuga", "perseguicao", "plano", "objetivo", "intencao"].includes(op.papel) || RX.rumo.test(f.texto);
        if (op.n === "N3" && op.principal && f.tipo === "narracao" && comMeta) {
          const meta = op.meta ? op.meta.replace(/^(para|a fim de|de modo a)\s+/i, "") : op.alvo ? `${op.lema || "chegar a"} ${op.alvo}` : op.papelNome.toLowerCase();
          trajetorias.push({ id: trajetorias.length, agente: op.agente, meta, inicio: i, op: op.id, papel: op.papel, oposicoes: [], desfecho: null, fim: null });
          const motivo = [...abertas()].reverse().find((x) => x.tipo === "mundo" && x.resposta == null);
          if (motivo) {
            motivo.resposta = trajetorias.length - 1;
            ligacoes.push({ de: i, para: motivo.abre, tipo: "responde à perturbação" });
          }
          questoes.push({ id: questoes.length, abre: i, op: op.id, tipo: "trajetória", pergunta: `${op.agente || "A personagem"} vai conseguir ${meta}?`, participantes: [op.agente, op.alvo].filter(Boolean), desfecho: null, fecha: null, custos: [], trajetoria: trajetorias.length - 1 });
          op.abre = questoes.length - 1;
        }
        if (op.n === "N4") {
          const tr = [...trajetorias].reverse().find((x) => !x.desfecho && (!op.agente || !x.agente || x.agente === op.agente || x.agente === op.alvo)) || [...trajetorias].reverse().find((x) => !x.desfecho);
          if (tr) {
            tr.oposicoes.push(i);
            ligacoes.push({ de: i, para: tr.inicio, tipo: "opõe-se à trajetória" });
            op.trajetoria = tr.id;
          }
          const q = abertas().slice(-1)[0];
          if (q) q.custos.push(i);
        }
        if (op.n === "N6") {
          const q = [...abertas()].reverse().find((x) => x.tipo === "escolha");
          if (q) {
            q.desfecho = "escolhido";
            q.fecha = i;
            op.fecha = q.id;
            ligacoes.push({ de: i, para: q.abre, tipo: "escolhe entre os caminhos" });
          }
        }
        if (op.n === "N5") {
          const q = [...abertas()].reverse().find((x) => x.tipo === "epistêmica");
          if (q) {
            q.desfecho = "revelado";
            q.fecha = i;
            op.fecha = q.id;
            ligacoes.push({ de: i, para: q.abre, tipo: "revela o encoberto" });
          }
          const k = op.agente || "leitor";
          const m = f.texto.match(/\bque\s+(.{3,80}?)[.!?…]?$/i);
          (conhecimento[k] || (conhecimento[k] = [])).push({ frase: i, info: m ? m[1] : op.alvo || op.verbo || "", via: "REV", papel: op.papel, corrige: op.papel === "desmistificacao" });
        }
        if (op.n === "N9") {
          const k = op.agente || op.alvo || "leitor";
          (conhecimento[k] || (conhecimento[k] = [])).push({ frase: i, info: op.alvo || op.verbo || "", via: "OFU", papel: op.papel });
        }
        if ((op.n === "N7" || op.n === "N11") && op.principal) {
          const tr = [...trajetorias].reverse().find((x) => !x.desfecho && (!op.agente || !x.agente || x.agente === op.agente)) || null;
          let q = tr ? questoes.find((x) => x.trajetoria === tr.id && !x.desfecho) : null;
          if (!q) q = [...abertas()].reverse().find((x) => !op.agente || x.participantes.includes(op.agente) || x.participantes.includes(op.alvo)) || (op.agente ? null : abertas().slice(-1)[0]);
          const desf = op.n === "N11" ? "dissolvida" : op.papel === "fracasso" ? "fracasso" : op.papel === "abandono" ? "abandono" : op.papel === "impasse" ? "impasse" : op.papel === "acordo" ? "acordo" : "sucesso";
          if (tr) {
            tr.desfecho = desf === "sucesso" ? "alcançada" : desf === "fracasso" ? "frustrada" : desf;
            tr.fim = i;
          }
          if (q && desf !== "impasse") {
            q.desfecho = desf;
            q.fecha = i;
            op.fecha = q.id;
            ligacoes.push({ de: i, para: q.abre, tipo: `resolve (${desf})` });
          }
          if (tr) for (const m of questoes.filter((x) => x.resposta === tr.id && !x.desfecho)) {
            m.desfecho = desf === "sucesso" ? "contida" : desf;
            m.fecha = i;
            ligacoes.push({ de: i, para: m.abre, tipo: "encerra a perturbação" });
          }
          else if (!q) op.semQuestao = true;
        }
        if (op.n === "N8") {
          let alvo = null;
          for (let k = i - 1; k >= 0 && k >= i - 8; k--) {
            const o = opPorFrase[k].principal;
            if (o && ["N7", "N2", "N4", "N6"].includes(o.n)) {
              alvo = k;
              break;
            }
          }
          if (alvo != null) {
            op.decorreDe = alvo;
            ligacoes.push({ de: i, para: alvo, tipo: "decorre de" });
          } else op.semCausa = true;
        }
        if (op.portador) {
          const el = elementos.find((e) => e.nome === op.portador);
          if (el) el.papeis.push({ frase: i, n: op.n, papel: op.papel, nome: op.papelNome });
        }
      }
      const pr = opPorFrase[i].principal;
      const delta = pr ? PRIMITIVAS[pr.n].tensao * (0.6 + 0.4 * pr.score) : 0;
      const sec = opPorFrase[i].secundarias.reduce((s, o) => s + PRIMITIVAS[o.n].tensao * 0.3, 0);
      t = Math.max(0, Math.min(1, t * (quebras[i] ? 0.7 : 0.94) + delta + sec));
      tensao.push(Math.round(t * 1e3) / 1e3);
    });
    const pagamentos = [];
    for (const op of operacoes) {
      if (!(op.n === "N5" && op.papel === "pista" || op.n === "N2" && op.papel === "ameaca")) continue;
      const els = new Set([op.portador, op.alvo, op.agente].filter(Boolean));
      const paga = operacoes.find((o) => o.frase > op.frase && (o.n === "N5" || o.n === "N7") && o.papel !== "pista" && [o.portador, o.alvo, o.agente].some((x) => x && els.has(x)));
      pagamentos.push({ semente: op.frase, papel: op.papelNome, pagamento: paga ? paga.frase : null });
      if (paga) ligacoes.push({ de: paga.frase, para: op.frase, tipo: "paga a pista" });
    }
    for (const r of regras.filter((x) => x.codigo === "O.G6")) {
      const els = new Set(r.elementos);
      const cumpre = operacoes.find((o) => o.frase > r.frase && ["N7", "N8"].includes(o.n) && [o.agente, o.alvo, o.portador].some((x) => x && els.has(x)));
      pagamentos.push({ semente: r.frase, papel: "Promessa vinculante", pagamento: cumpre ? cumpre.frase : null });
    }
    {
      let presentes = /* @__PURE__ */ new Set();
      let lugarCena = null;
      frases.forEach((f, i) => {
        if (quebras[i]) {
          presentes = /* @__PURE__ */ new Set();
          lugarCena = null;
          return;
        }
        for (const m of infos[i].menc) {
          if (nomesSeres.has(m.nome)) presentes.add(m.nome);
          if (m.categoria === "lugar" || elPorId.get(m.id)?.o === "O.E4") lugarCena = m.nome;
        }
        for (const id of sitPorFrase[i]) {
          const st = situacoes[id];
          st.presentes = [...presentes];
          st.lugarDaCena = st.lugarDaCena || lugarCena;
          st.validacao = {
            realidade: !st.virtual && !st.relatado,
            tempo: !!(st.quando || st.ordem),
            independencia: st.tipo !== "EST" || st.subtipo !== "O.S4" || !frases[i].funcoes?.avaliar?.ativo,
            cenico: (st.participantes.length > 0 || st.presentes.length > 0) && !!(st.lugar || st.lugarDaCena || st.tipo === "REL" || st.tipo === "EST")
          };
          st.valida = Object.values(st.validacao).every(Boolean);
        }
      });
    }
    const RANK = { antes: 0, agora: 1, depois: 2 };
    const fabula = situacoes.filter((x) => !x.virtual && !x.relatado).map((x) => x.id).sort((a, b) => (RANK[situacoes[a].ordem] ?? 1) - (RANK[situacoes[b].ordem] ?? 1) || situacoes[a].frase - situacoes[b].frase);
    const carga2 = (o) => CARGA[`${o.n}.${o.papel}`] ?? CARGA[o.n] ?? 0;
    const sinal2 = (x) => x > 0 ? "+" : x < 0 ? "−" : "=";
    const cenasC1 = [];
    {
      let ini = 0;
      const fechar = (a, b) => {
        const ops = [];
        for (let k = a; k <= b; k++) if (opPorFrase[k]?.principal) ops.push(opPorFrase[k].principal);
        if (!ops.length && b - a < 1) return;
        const cs = ops.map(carga2).filter((x) => x !== 0);
        const inicio = cs.length ? cs[0] : 0;
        const fim = cs.length ? cs[cs.length - 1] : 0;
        cenasC1.push({ cena: cenasC1.length, frases: [a, b], operacoes: ops.map((o) => o.sigla), inicio: sinal2(inicio), fim: sinal2(fim), virada: cs.length >= 2 && inicio !== fim, tensaoMax: Math.max(0, ...tensao.slice(a, b + 1)) });
      };
      frases.forEach((f, i) => {
        if (quebras[i]) {
          if (i > ini) fechar(ini, i - 1);
          ini = i + 1;
        }
      });
      if (ini < frases.length) fechar(ini, frases.length - 1);
    }
    const ritmo = [];
    for (const c of cenasC1) if (c.frases[1] - c.frases[0] >= 5 && !c.virada) ritmo.push({ tipo: "cena sem virada", frase: c.frases[0], gravidade: "dica", mensagem: `A cena das frases ${c.frases[0] + 1}–${c.frases[1] + 1} termina com o mesmo valor com que começou (${c.inicio} → ${c.fim}). Uma cena costuma virar: algo melhora ou piora.` });
    for (const tr of trajetorias) if (tr.desfecho === "alcançada" && !tr.oposicoes.length && tr.fim - tr.inicio <= 2) ritmo.push({ tipo: "resolução fácil", frase: tr.fim, gravidade: "dica", mensagem: `${tr.agente || "A personagem"} conseguiu "${tr.meta}" sem nenhum obstáculo no caminho.` });
    const narrs = frases.filter((f) => f.tipo === "narracao").length;
    const pp = operacoes.find((o) => o.n === "N2" && o.principal);
    if (narrs >= 12 && pp && pp.frase / frases.length > 0.3) ritmo.push({ tipo: "início lento", frase: 0, gravidade: "dica", mensagem: `A primeira perturbação só aparece na frase ${pp.frase + 1} (${Math.round(pp.frase / frases.length * 100)}% do texto).` });
    if (narrs >= 12 && !pp) ritmo.push({ tipo: "sem perturbação", frase: 0, gravidade: "dica", mensagem: "Nada desestabiliza a situação inicial: falta um gatilho." });
    const cont = (arr) => {
      const m = /* @__PURE__ */ new Map();
      for (const x of arr.filter(Boolean)) m.set(x, (m.get(x) || 0) + 1);
      return [...m].sort((a, b) => b[1] - a[1]).map(([k]) => k);
    };
    const sujeito = cont(trajetorias.map((t2) => t2.agente))[0] || cont(operacoes.filter((o) => o.principal && nomesSeres.has(o.agente)).map((o) => o.agente))[0] || null;
    const actantes = { sujeito, objeto: null, oponentes: [], adjuvantes: [], destinador: null, destinatario: null };
    if (sujeito) {
      const minhas = trajetorias.filter((t2) => t2.agente === sujeito);
      actantes.objeto = cont(minhas.map((t2) => operacoes[t2.op]?.alvo || t2.meta))[0] || null;
      actantes.oponentes = cont([
        ...operacoes.filter((o) => o.n === "N4" && (o.trajetoria != null && trajetorias[o.trajetoria]?.agente === sujeito || o.alvo === sujeito)).map((o) => o.agente && o.agente !== sujeito ? o.agente : o.portador),
        ...operacoes.filter((o) => ["N2", "N9"].includes(o.n) && o.alvo === sujeito && o.agente !== sujeito).map((o) => o.agente)
      ]).filter((x) => x && x !== sujeito).slice(0, 4);
      actantes.adjuvantes = cont([
        ...operacoes.filter((o) => o.n === "N7" && o.papel === "resgate" && o.alvo === sujeito).map((o) => o.agente),
        ...evs.filter((e) => e.alvo === sujeito && e.agente && e.agente !== sujeito && ["aproximacao", "cura", "troca"].includes(e.subtipo)).map((e) => e.agente)
      ]).filter((x) => x && x !== sujeito && !actantes.oponentes.includes(x)).slice(0, 4);
      actantes.destinador = cont(evs.filter((e) => e.alvo === sujeito && e.subtipo === "pedido" && e.agente !== sujeito).map((e) => e.agente))[0] || null;
      actantes.destinatario = cont(operacoes.filter((o) => o.agente === sujeito && ["N7", "N8"].includes(o.n) && o.alvo && nomesSeres.has(o.alvo)).map((o) => o.alvo))[0] || null;
    }
    const usados = new Set([...operacoes.flatMap((o) => [o.portador, o.alvo, o.agente]), ...situacoes.filter((x) => x.tipo === "ACA" || x.tipo === "EVE").flatMap((x) => x.participantes)].filter(Boolean));
    const tchekhov = elementos.filter((e) => ["O.E2", "O.E7"].includes(e.o) && e.frases.length && e.frases[0] < frases.length / 2 && frases.length >= 8 && !usados.has(e.nome) && frases[e.frases[0]].funcoes?.descrever?.ativo && e.subtipo !== "mobilia").slice(0, 6).map((e) => ({ elemento: e.nome, frase: e.frases[0] }));
    for (const t2 of tchekhov) ritmo.push({ tipo: "Tchekhov", frase: t2.frase, gravidade: "dica", mensagem: `${t2.elemento} é apresentado com destaque e não volta a ter papel na história.` });
    const cenaDe = [];
    let cena = 0;
    frases.forEach((f, i) => {
      if (quebras[i] && i > 0) cena++;
      cenaDe.push(cena);
    });
    const mentesPorCena = /* @__PURE__ */ new Map();
    frases.forEach((f, i) => {
      const q = f.funcoes?.interiorizar?.ativo ? f.funcoes.interiorizar.quem : null;
      if (q && q !== "narrador") {
        if (!mentesPorCena.has(cenaDe[i])) mentesPorCena.set(cenaDe[i], /* @__PURE__ */ new Set());
        mentesPorCena.get(cenaDe[i]).add(q);
      }
    });
    const focosPorCena = /* @__PURE__ */ new Map();
    const porFrase = frases.map((f, i) => {
      const foc = f.funcoes?.focalizar || {};
      const mentes = mentesPorCena.get(cenaDe[i]) || /* @__PURE__ */ new Set();
      const grau = resultado.narrador?.pessoa === 1 ? "interna" : mentes.size >= 2 ? "zero" : foc.quem && foc.quem !== "narrador" ? "interna" : "externa";
      if (foc.quem) {
        if (!focosPorCena.has(cenaDe[i])) focosPorCena.set(cenaDe[i], /* @__PURE__ */ new Set());
        focosPorCena.get(cenaDe[i]).add(foc.quem);
      }
      const sits = sitPorFrase[i].map((id) => situacoes[id]);
      const c5 = discursoDa(f, sits, { grau, falante: infos[i].falante });
      const ops = opPorFrase[i];
      return {
        indice: i,
        c5,
        c4: sitPorFrase[i],
        c3: [...new Set(infos[i].menc.map((m) => m.id))].filter((id) => elPorId.has(id)),
        c2: [ops.principal, ...ops.secundarias].filter(Boolean).map((o) => ({ n: o.n, papel: o.papel, nome: o.papelNome, portador: o.portador })),
        c1: { principal: ops.principal ? ops.principal.id : null, secundarias: ops.secundarias.map((o) => o.id) },
        tensao: tensao[i],
        cena: cenaDe[i]
      };
    });
    const todosFocos = new Set([...focosPorCena.values()].flatMap((s) => [...s]));
    const estabilidade = [...focosPorCena.values()].some((s) => s.size > 1) ? "múltipla" : todosFocos.size > 1 ? "variável" : "fixa";
    for (const p of pagamentos) {
      porFrase[p.semente].c5.informacional = "semeadura";
      if (p.pagamento != null) porFrase[p.pagamento].c5.informacional = "pagamento";
    }
    for (let i = 1; i < frases.length; i++) {
      const a = new Set(porFrase[i].c3);
      for (let k = i - 1; k >= Math.max(0, i - 3); k--) {
        const comum = porFrase[k].c3.filter((x) => a.has(x));
        if (comum.length) {
          ligacoes.push({ de: i, para: k, tipo: "mesmo elemento", elementos: comum.map((id) => elPorId.get(id)?.nome) });
          break;
        }
      }
    }
    for (const e of evs) for (const c of e.causas || []) ligacoes.push({ de: e.frase, para: evs[c].frase, tipo: "causa" });
    const pars = /* @__PURE__ */ new Map();
    frases.forEach((f, i) => {
      if (!pars.has(f.paragrafo)) pars.set(f.paragrafo, []);
      pars.get(f.paragrafo).push(i);
    });
    const paragrafos3 = [];
    let anterior = null;
    for (const [p, idx] of pars) {
      const els = new Set(idx.flatMap((i) => porFrase[i].c3));
      const conta2 = {};
      for (const i of idx) {
        const o = opPorFrase[i].principal;
        if (o) conta2[o.n] = (conta2[o.n] || 0) + 1;
      }
      const dom = Object.entries(conta2).sort((a, b) => b[1] - a[1])[0];
      const inter = anterior ? [...els].filter((x) => anterior.has(x)).length : 0;
      const uniao = anterior ? (/* @__PURE__ */ new Set([...els, ...anterior])).size : 0;
      paragrafos3.push({
        paragrafo: p,
        frases: idx,
        operacao: dom ? dom[0] : null,
        tensao: Math.round(idx.reduce((s, i) => s + tensao[i], 0) / idx.length * 100) / 100,
        elementos: [...els].map((id) => elPorId.get(id)?.nome).filter(Boolean).slice(0, 6),
        continuidade: anterior ? Math.round((uniao ? inter / uniao : 0) * 100) / 100 : null
      });
      anterior = els;
    }
    let clima = 0;
    tensao.forEach((x, i) => {
      if (x > tensao[clima]) clima = i;
    });
    const primeiroPer = operacoes.find((o) => o.n === "N2" && o.principal);
    const ultimoRes = [...operacoes].reverse().find((o) => o.n === "N7");
    const fases = {
      exposicao: [0, primeiroPer ? Math.max(0, primeiroPer.frase - 1) : frases.length - 1],
      complicacao: primeiroPer ? [primeiroPer.frase, clima] : null,
      climax: operacoes.length ? clima : null,
      desfecho: ultimoRes && ultimoRes.frase >= clima ? [ultimoRes.frase, frases.length - 1] : null
    };
    const lacunas = questoes.filter((q) => !q.desfecho).map((q) => ({ questao: q.id, frase: q.abre, pergunta: q.pergunta }));
    const arcos = {};
    for (const op of operacoes) {
      for (const nome of new Set([op.agente, op.alvo].filter((x) => x && (nomesSeres.has(x) || /^[\p{Lu}]/u.test(x))))) (arcos[nome] || (arcos[nome] = [])).push({ frase: op.frase, n: op.n, sigla: op.sigla, papel: op.papelNome, como: op.agente === nome ? "agente" : "paciente" });
    }
    const arcosResumo = Object.fromEntries(Object.entries(arcos).map(([k, v]) => [k, v.filter((x, j) => j === 0 || x.sigla !== v[j - 1].sigla).map((x) => x.sigla).join(" → ")]));
    const coerencia = [];
    for (const q of lacunas) coerencia.push({ tipo: "lacuna", frase: q.frase, gravidade: "aviso", mensagem: `Questão aberta sem desfecho: ${q.pergunta}` });
    for (const p of pagamentos.filter((x) => x.pagamento == null)) coerencia.push({ tipo: "sem pagamento", frase: p.semente, gravidade: "dica", mensagem: `${p.papel} sem pagamento depois (nada a revela, cumpre ou resolve).` });
    for (const op of operacoes.filter((o) => o.semQuestao)) coerencia.push({ tipo: "resolução sem questão", frase: op.frase, gravidade: "dica", mensagem: `"${op.verbo || op.papelNome}" resolve algo que o texto não abriu antes.` });
    for (const op of operacoes.filter((o) => o.semCausa && o.principal)) coerencia.push({ tipo: "consequência sem causa", frase: op.frase, gravidade: "dica", mensagem: "Consequência sem desfecho ou perturbação perto dela." });
    for (const op of operacoes.filter((o) => o.n === "N4" && o.principal && o.trajetoria == null && ["obstaculo", "bloqueio", "barramento"].includes(o.papel))) coerencia.push({ tipo: "oposição sem trajetória", frase: op.frase, gravidade: "dica", mensagem: "Obstáculo sem um objetivo claro para impedir: diga o que a personagem quer antes." });
    const mortos = /* @__PURE__ */ new Map();
    for (const e of evs) {
      if (e.tipo === "vida" && e.subtipo === "morte" && e.modo === "aconteceu" && !e.relatado && e.ordem !== "antes") {
        const quem = e.lema === "morrer" || e.lema === "falecer" ? e.agente : e.alvo;
        if (quem && nomesSeres.has(quem) && !mortos.has(quem)) mortos.set(quem, e.frase);
      }
    }
    for (const e of evs) {
      const m = mortos.get(e.agente);
      if (m != null && e.frase > m && e.modo === "aconteceu" && !e.relatado && e.ordem === "agora" && !(e.tipo === "vida" && ["cura", "nascimento"].includes(e.subtipo)) && e.tipo !== "mente") {
        coerencia.push({ tipo: "morto que age", frase: e.frase, gravidade: "erro", mensagem: `${e.agente} morreu na frase ${m + 1}, mas aqui ${e.verbo}.` });
        mortos.delete(e.agente);
      }
    }
    const sabe = {};
    for (const [k, lst] of Object.entries(conhecimento)) for (const x of lst) {
      if (x.via !== "REV" || !x.info) continue;
      const ch = `${k}|${x.info.toLowerCase().slice(0, 40)}`;
      if (sabe[ch] != null) coerencia.push({ tipo: "revelação repetida", frase: x.frase, gravidade: "dica", mensagem: `${k} já sabia disso desde a frase ${sabe[ch] + 1}.` });
      else sabe[ch] = x.frase;
    }
    coerencia.push(...ritmo);
    coerencia.sort((a, b) => a.frase - b.frase);
    const nos = [];
    const arestas = [];
    frases.forEach((f, i) => {
      if (quebras[i]) return;
      nos.push({ id: `f${i}`, camada: 5, rotulo: porFrase[i].c5.sub || porFrase[i].c5.d });
      for (const s of porFrase[i].c4) {
        arestas.push({ de: `f${i}`, para: `s${s}`, tipo: "realiza" });
      }
      for (const o of [opPorFrase[i].principal, ...opPorFrase[i].secundarias].filter(Boolean)) {
        arestas.push({ de: `f${i}`, para: `n${o.id}`, tipo: "opera" });
        if (o.portador && idPorNome.has(o.portador)) arestas.push({ de: `n${o.id}`, para: `e${idPorNome.get(o.portador)}`, tipo: `papel: ${o.papelNome}` });
      }
    });
    for (const s of situacoes) {
      nos.push({ id: `s${s.id}`, camada: 4, rotulo: `${s.tipo} · ${s.descricao}` });
      for (const p of s.participantes) if (idPorNome.has(p)) arestas.push({ de: `s${s.id}`, para: `e${idPorNome.get(p)}`, tipo: "envolve" });
    }
    for (const e of elementos) nos.push({ id: `e${e.id}`, camada: 3, rotulo: `${e.o} · ${e.nome}` });
    for (const o of operacoes) nos.push({ id: `n${o.id}`, camada: 1, rotulo: `${o.n} ${o.sigla} · ${o.papelNome}` });
    for (const l of ligacoes) arestas.push({ de: `f${l.de}`, para: `f${l.para}`, tipo: l.tipo });
    const contaN = Object.fromEntries(ORDEM_N.map((n) => [n, operacoes.filter((o) => o.n === n && o.principal).length]));
    const contaPapel = {};
    for (const o of operacoes) contaPapel[`${o.n}.${o.papel}`] = (contaPapel[`${o.n}.${o.papel}`] || 0) + 1;
    const contaD = {};
    for (const p of porFrase) if (!quebras[p.indice]) contaD[p.c5.d] = (contaD[p.c5.d] || 0) + 1;
    const contaS = {};
    for (const s of situacoes) contaS[s.tipo] = (contaS[s.tipo] || 0) + 1;
    const contaO = {};
    for (const e of elementos) contaO[e.o] = (contaO[e.o] || 0) + 1;
    return {
      porFrase,
      c1: { operacoes, porPrimitiva: contaN, questoes, trajetorias, conhecimento, tensao, fases, lacunas, arcos, arcosResumo, cenas: cenasC1 },
      c2: { porPapel: contaPapel, pagamentos, actantes, tchekhov },
      c3: { elementos, relacoes, regras, porTipo: contaO, vetados },
      c4: { situacoes, porTipo: contaS, fabula },
      c5: { porFuncao: contaD, estabilidade, focalizadores: [...todosFocos] },
      grafo: { nos, arestas, ligacoes },
      coerencia,
      paragrafos: paragrafos3,
      resumo: {
        operacoes: operacoes.filter((o) => o.principal).length,
        papeis: Object.keys(contaPapel).length,
        elementos: elementos.length,
        situacoes: situacoes.length,
        regras: regras.length,
        relacoes: relacoes.length,
        questoes: questoes.length,
        lacunas: lacunas.length,
        climax: fases.climax,
        avisos: coerencia.length
      }
    };
  }
  function contextoDaCena(resultado, i) {
    const cam = resultado.camadas;
    const frases = resultado.frases;
    const cena = cam ? cam.porFrase[i]?.cena : 0;
    const idx = frases.map((_, k) => k).filter((k) => !cam || cam.porFrase[k].cena === cena);
    const ents = /* @__PURE__ */ new Map();
    for (const k of idx) for (const m of frases[k].entidades || []) {
      const ch = `${m.categoria}|${m.nome}`;
      ents.set(ch, { ...m, n: (ents.get(ch)?.n || 0) + 1, ultima: k });
    }
    const lista5 = [...ents.values()];
    const seres = lista5.filter((e) => e.categoria === "personagem" || e.categoria === "criatura").sort((a, b) => b.n - a.n);
    const perto = (cat) => lista5.filter((e) => cat.includes(e.categoria)).sort((a, b) => Math.abs(a.ultima - i) - Math.abs(b.ultima - i))[0]?.nome;
    return {
      A: seres[0]?.nome || "ele",
      B: comArtigo(seres[1]?.nome) || "o outro",
      L: comArtigo(perto(["lugar"])) || "o lugar",
      O: comArtigo(perto(["objeto"]) || perto(["natureza"])) || "o objeto"
    };
  }
  function sugerirInsercao(resultado, i, chave2) {
    const [n] = chave2.split(".");
    const ctx = contextoDaCena(resultado, i);
    const modelos = MODELOS_PAPEL[chave2] || [];
    const preencher2 = (s) => contrair2(s.replace(/\{([ABLO])\}/g, (_, k) => ctx[k])).replace(/^(—\s)?(.)/, (m) => m.toUpperCase());
    return { chave: chave2, n, papel: nomePapel(n, chave2.split(".")[1]), primitiva: PRIMITIVAS[n]?.nome, contexto: ctx, frases: modelos.map(preencher2) };
  }
  function inserirDepois(texto, resultado, i, nova) {
    const f = resultado.frases[i];
    if (!f) return texto + (texto.endsWith("\n") ? "" : " ") + nova;
    return texto.slice(0, f.fim) + " " + nova.trim() + texto.slice(f.fim);
  }
  function removerFrase(texto, resultado, i) {
    const f = resultado.frases[i];
    if (!f) return texto;
    let ini = f.inicio;
    let fim = f.fim;
    while (fim < texto.length && texto[fim] === " ") fim++;
    if (ini > 0 && texto[ini - 1] === " " && (fim >= texto.length || texto[fim] === "\n")) ini--;
    return texto.slice(0, ini) + texto.slice(fim);
  }
  function impactoDeRemover(resultado, i) {
    const cam = resultado.camadas;
    if (!cam) return [];
    const out = [];
    const ops = cam.c1.operacoes.filter((o) => o.frase === i);
    for (const q of cam.c1.questoes) {
      if (q.abre === i) out.push({ gravidade: q.fecha != null ? "alto" : "médio", texto: `Some a questão "${q.pergunta}"${q.fecha != null ? `, e a frase ${q.fecha + 1} passa a resolver algo que não foi aberto` : ""}.` });
      if (q.fecha === i) out.push({ gravidade: "alto", texto: `A questão "${q.pergunta}" (frase ${q.abre + 1}) fica sem desfecho.` });
      if (q.custos.includes(i)) out.push({ gravidade: "baixo", texto: `A trajetória fica mais fácil: some uma oposição a "${q.pergunta}".` });
    }
    for (const p of cam.c2.pagamentos) {
      if (p.semente === i && p.pagamento != null) out.push({ gravidade: "alto", texto: `A frase ${p.pagamento + 1} paga uma ${p.papel.toLowerCase()} que deixaria de existir.` });
      if (p.pagamento === i) out.push({ gravidade: "médio", texto: `A ${p.papel.toLowerCase()} da frase ${p.semente + 1} fica sem pagamento.` });
    }
    for (const l of cam.grafo.ligacoes) if (l.para === i && (l.tipo === "causa" || l.tipo === "decorre de")) out.push({ gravidade: "médio", texto: `A frase ${l.de + 1} ${l.tipo === "causa" ? "é consequência" : "decorre"} desta.` });
    for (const e of cam.c3.elementos) if (e.frases.length === 1 && e.frases[0] === i) out.push({ gravidade: "baixo", texto: `${e.nome} (${e.oNome.toLowerCase()}) só aparece aqui e sairia da história.` });
    for (const [k, lst] of Object.entries(cam.c1.conhecimento)) for (const x of lst) if (x.frase === i) out.push({ gravidade: "médio", texto: `${k} deixa de saber: ${x.info}.` });
    if (!out.length && ops.length) out.push({ gravidade: "baixo", texto: `Sai uma ${ops[0].nome.toLowerCase()} (${ops[0].papelNome.toLowerCase()}) sem ligações com o resto.` });
    if (!out.length) out.push({ gravidade: "baixo", texto: "Nada depende desta frase: pode sair sem quebrar a história." });
    return out;
  }
  function transformarSituacao(sit, opcoes = {}) {
    if (!sit || !sit.lema) return [];
    const A = sit.agente || opcoes.agente || "Ele";
    const alvo = sit.alvo ? ` ${comArtigo(sit.alvo)}` : "";
    const lugar = sit.lugar && sit.lugar !== sit.alvo ? contrair2(` em ${comArtigo(sit.lugar)} `).trimEnd() : "";
    const pf = perfeito3(sit.lema);
    const out = [
      { d: "D1.2", nome: "Representar · ação", texto: `${cap2(A)} ${pf}${alvo}${lugar}.` },
      { d: "D4.1", nome: "Interiorizar · percepção", texto: `${cap2(A)} sentiu o instante em que ${pf}${alvo}, como se o corpo agisse antes da mente.` },
      { d: "D4.8", nome: "Interiorizar · intenção", texto: `${cap2(A)} pensou em ${sit.lema}${alvo}${lugar}.` },
      { d: "D5.4", nome: "Enunciar · comissivo", texto: `— Vou ${sit.lema}${alvo} — disse ${A}.` },
      { d: "D5.1", nome: "Enunciar · assertivo (relato)", texto: `— Eu ${conjugar(sit.lema, "perfeito", 0) || pf}${alvo}${lugar} — contou ${A}.` },
      { d: "D3.2", nome: "Expor · anteceder", texto: `Tempos antes, ${A} já havia ${participio(sit.lema)}${alvo}${lugar}.` },
      { d: "D8.1", nome: "Estruturar · sumário", texto: `Durante dias, ${A} voltou a ${sit.lema}${alvo}${lugar}, sempre do mesmo jeito.` },
      { d: "D2.4", nome: "Descrever · gesto", texto: `${cap2(A)} tinha o porte de quem acabara de ${sit.lema}${alvo}.` }
    ];
    return out.filter((x) => !opcoes.so || opcoes.so.includes(x.d));
  }
  function listaDePapeis() {
    const out = [];
    for (const [n, fam] of Object.entries(FAMILIAS)) for (const [k, nome] of Object.entries(fam.papeis)) out.push({ chave: `${n}.${k}`, n, sigla: PRIMITIVAS[n].sigla, familia: fam.nome, nome });
    return out;
  }

  // engine/src/estrutura.js
  var TEMPO_CENA = /^(?:na manhã seguinte|no dia seguinte|horas depois|algumas horas depois|ao cair da noite|pouco depois|quando o sol nasceu|mais tarde|ao amanhecer|naquela (?:mesma )?noite|de madrugada|ao meio-dia|dois dias depois|dias depois|dias se passaram|enquanto isso|à noite|na noite seguinte|minutos depois|logo depois|depois disso|no outro dia|ao entardecer|naquela tarde|naquela manhã|na mesma hora|em outro lugar|do outro lado)/i;
  var TEMPO_GERAL = /^(?:num[a]? (?:manhã|tarde|noite|madrugada|dia|domingo|segunda|sexta)|certa (?:noite|manhã|tarde|vez|madrugada)|certo dia|à (?:tarde|noite)|na (?:primavera|manhã|tarde|noite|madrugada|semana seguinte|véspera)|no (?:verão|inverno|outono|fim da tarde|fim do dia|fim de semana|anoitecer|entardecer)|ao (?:anoitecer|entardecer|amanhecer|chegar|voltar|acordar)|quando (?:anoiteceu|amanheceu|escureceu)|horas mais tarde|dias mais tarde|na hora seguinte|no instante seguinte|um dia depois|uma semana depois|duas semanas depois|três dias depois)\b/i;
  var TEMPO_GRANDE = /^(?:meses se passaram|um ano se passou|anos se passaram|anos depois|meses depois|semanas (?:se passaram|depois)|muito tempo depois|as estações mudaram|com o passar dos anos|uma década)/i;
  var TITULO_ARCO = /^\s*(?:arco|parte|livro|volume|saga|temporada)\b/i;
  var DESCRICAO_LUGAR = /^(?:o|a|os|as)\s+[\p{L}-]+\s+(?:era|estava|parecia|continuava|permanecia)\b/iu;
  var FECHA = /* @__PURE__ */ new Set(["N5.descoberta", "N5.confirmacao", "N5.identificacao", "N5.decifracao", "N5.desmistificacao", "N6.escolha", "N6.priorizacao", "N6.decisao", "N3.fuga", "N3.objetivo", "N3.intencao", "N3.plano", "N3.correcao", "N10.nova_rota", "N11.dissipacao", "N11.tregua", "N11.desistencia"]);
  var ABRE = /* @__PURE__ */ new Set(["N2", "N4", "N9", "N10.encruzilhada", "N10.divisao", "N10.dilema_aberto", "N10.multiplas", "N5.segredo", "N3.busca", "N3.perseguicao"]);
  var chave = (op) => op ? `${op.n}.${op.papel}` : null;
  var fecha = (op) => !!op && (FECHA.has(chave(op)) || op.n === "N7" || op.n === "N8");
  var abre = (op) => !!op && (ABRE.has(chave(op)) || ABRE.has(op.n)) && !FECHA.has(chave(op));
  var carga = (op) => op ? CARGA[chave(op)] ?? CARGA[op.n] ?? 0 : 0;
  var sinal = (x) => x > 0 ? "+" : x < 0 ? "−" : "=";
  function detectarEstrutura(resultado, opcoes = {}) {
    const usarMarcas = opcoes.usarMarcadores !== false;
    const frases = resultado.frases;
    const cam = resultado.camadas;
    if (!cam) return null;
    const ops = cam.c1.operacoes;
    const opDe = (i) => {
      const p = cam.porFrase[i]?.c1?.principal;
      return p != null ? ops[p] : null;
    };
    const marca = (i) => frases[i].tipo === "quebra" || frases[i].tipo === "titulo";
    const idx = frases.map((_, i) => i).filter((i) => !marca(i));
    if (!idx.length) return { beats: [], cenas: [], sequencias: [], atos: [], arcos: [], porFrase: [] };
    const lugaresDe = (i) => (frases[i].entidades || []).filter((m) => m.categoria === "lugar").map((m) => m.nome.toLowerCase());
    const seresDe = (i) => (frases[i].entidades || []).filter((m) => m.categoria === "personagem" || m.categoria === "criatura").map((m) => m.nome);
    const antesMarca = {}, tituloArco = {};
    {
      let pendente = null, arcoPend = false;
      frases.forEach((f, i) => {
        if (marca(i)) {
          pendente = f.tipo;
          if (f.tipo === "titulo" && TITULO_ARCO.test(f.texto)) arcoPend = true;
          return;
        }
        if (pendente) {
          antesMarca[i] = pendente;
          if (arcoPend) tituloArco[i] = true;
        }
        pendente = null;
        arcoPend = false;
      });
    }
    const sinais = idx.map((i, k) => {
      const t = frases[i].texto.trim();
      const op = opDe(i);
      return {
        i,
        op,
        t,
        quebra: usarMarcas && !!antesMarca[i],
        titulo: usarMarcas && antesMarca[i] === "titulo",
        tituloArco: usarMarcas && !!tituloArco[i],
        tempo: TEMPO_CENA.test(t) || TEMPO_GERAL.test(t),
        tempoGrande: TEMPO_GRANDE.test(t),
        descricao: DESCRICAO_LUGAR.test(t),
        lugares: lugaresDe(i),
        seres: seresDe(i),
        paragrafo: k > 0 && frases[i].paragrafo !== frases[idx[k - 1]].paragrafo
      };
    });
    const inicioCena = new Array(sinais.length).fill(false);
    inicioCena[0] = true;
    const pontoCena = sinais.map(() => 0);
    let lugarAtual = null, moveu = false;
    for (let k = 0; k < sinais.length; k++) {
      const s = sinais[k];
      let p = 0;
      if (k > 0) {
        if (s.quebra) p += 1;
        if (s.tempo || s.tempoGrande) p += 0.7;
        const lugarNovo = s.lugares.find((l) => l !== lugarAtual);
        if (lugarNovo && lugarAtual && s.descricao && !s.op?.n?.startsWith("N3")) {
          p += moveu ? 0.6 : 0.5;
          s.mudouLugar = true;
        }
        if (s.descricao && !sinais[k - 1].tempo) p += 0.15;
        const quem = (x) => [x.op?.agente, x.op?.alvo].filter((n) => n && x.seres.includes(n));
        const antes = new Set(sinais.slice(Math.max(0, k - 4), k).flatMap(quem));
        const depois = new Set(sinais.slice(k, k + 4).flatMap(quem));
        if (antes.size && depois.size) {
          const inter = [...depois].filter((x) => antes.has(x)).length;
          if (inter / (/* @__PURE__ */ new Set([...antes, ...depois])).size < 0.2) {
            p += 0.25;
            s.mudouElenco = true;
          }
        }
        if (s.paragrafo) p += 0.1;
        const ultimoInicio = inicioCena.lastIndexOf(true, k - 1);
        if (!s.quebra && k - ultimoInicio < 2) p = Math.min(p, 0.4);
        if (!s.quebra && !sinais.slice(ultimoInicio, k).some((x) => x.op)) p = Math.min(p, 0.4);
      }
      pontoCena[k] = p;
      if (k > 0 && p >= 0.6) {
        inicioCena[k] = true;
        moveu = false;
        lugarAtual = null;
      }
      if (s.op && s.op.n === "N3" && /travessia|fuga|perseguicao/.test(s.op.papel)) moveu = true;
      if (s.lugares.length) lugarAtual = s.lugares[s.lugares.length - 1];
    }
    const nOps = sinais.filter((x) => x.op).length;
    const nCues = inicioCena.filter(Boolean).length;
    const modoConteudo = nOps >= 6 && nCues / nOps < 0.15;
    const cortesPorEnredo = nOps >= 4;
    if (cortesPorEnredo) {
      let ultimoOp = null, resolveu = false;
      for (let k = 1; k < sinais.length; k++) {
        const op = sinais[k].op;
        if (!op) continue;
        if (op.n === "N7") resolveu = true;
        let corta = false;
        if (ultimoOp && fecha(ultimoOp) && !["N7", "N8", "N11"].includes(op.n) && !(op.n === "N3" && op.papel === "plano") && !(fecha(op) && op.n === ultimoOp.n)) corta = true;
        if (resolveu && op.n === "N1" && ultimoOp && ultimoOp.n !== "N1") corta = true;
        if (corta) {
          const ini0 = inicioCena.lastIndexOf(true, k);
          if (!sinais.slice(ini0, k).some((x) => x.op)) corta = false;
        }
        if (corta) {
          let ini = k;
          while (ini - 1 > 0 && !sinais[ini - 1].op && (sinais[ini - 1].descricao || sinais[ini - 1].tempo || sinais[ini - 1].tempoGrande)) ini--;
          inicioCena[ini] = true;
          if (op.n === "N1") resolveu = false;
        }
        ultimoOp = op;
      }
    }
    const blocos = (inicios) => {
      const r = [];
      inicios.forEach((v, k) => {
        if (v) r.push([k, k]);
        else r[r.length - 1][1] = k;
      });
      return r;
    };
    const cenasK = blocos(inicioCena);
    const beatsK = [];
    for (const [a, b] of cenasK) {
      const comOp = [];
      const apoio = (x) => x.descricao && x.op.n === "N1" && (x.op.pistas || []).every((p) => p === "estado vigente");
      for (let k = a; k <= b; k++) if (sinais[k].op && !apoio(sinais[k])) comOp.push(k);
      if (!comOp.length) {
        beatsK.push([a, b]);
        continue;
      }
      comOp.forEach((k, j) => beatsK.push([j === 0 ? a : k, j + 1 < comOp.length ? comOp[j + 1] - 1 : b]));
    }
    const inicioArco = sinais.map((s, k) => k === 0);
    const cenaDe = (k) => cenasK.findIndex(([a, b]) => k >= a && k <= b);
    for (let c = 1; c < cenasK.length; c++) {
      const [a] = cenasK[c];
      const s = sinais[a];
      if (s.tituloArco) {
        inicioArco[a] = true;
        continue;
      }
      const [pa, pb] = cenasK[c - 1];
      const resolveuAntes = sinais.slice(Math.max(0, pa - 4), pb + 1).some((x) => x.op && (x.op.n === "N7" || x.op.n === "N8"));
      const novoComeco = sinais.slice(a, Math.min(cenasK[c][1] + 1, a + 4)).some((x) => x.op && x.op.n === "N1");
      if (resolveuAntes && (s.tempoGrande || novoComeco && (s.titulo || s.tempo || modoConteudo))) inicioArco[a] = true;
    }
    const arcosK = blocos(inicioArco);
    const inicioAto = sinais.map(() => false);
    const inicioSeq = sinais.map(() => false);
    const infoAtos = [];
    for (const [aa, ab] of arcosK) {
      const cs = cenasK.filter(([a]) => a >= aa && a <= ab);
      const seqs = [];
      let atual = [], temAbre = false;
      cs.forEach(([a, b], j) => {
        atual.push(j);
        const opsC = [];
        for (let k = a; k <= b; k++) if (sinais[k].op) opsC.push(sinais[k].op);
        if (opsC.some(abre)) temAbre = true;
        const ultima = opsC[opsC.length - 1];
        if (fecha(ultima) && (temAbre || atual.length >= 2) || atual.length >= 4 || j === cs.length - 1) {
          seqs.push(atual);
          atual = [];
          temAbre = false;
        }
      });
      const opsArco = [];
      for (let k = aa; k <= ab; k++) if (sinais[k].op) opsArco.push({ k, op: sinais[k].op });
      const primeiroN2 = opsArco.find((x) => x.op.n === "N2");
      const compromisso = primeiroN2 && opsArco.find((x) => x.k > primeiroN2.k && x.op.n === "N3");
      const seqDe = (k) => seqs.findIndex((sq) => sq.some((j) => k >= cs[j][0] && k <= cs[j][1]));
      let fimAto1 = compromisso ? seqDe(compromisso.k) : Math.max(0, Math.round(seqs.length * 0.25) - 1);
      const ultimoN7 = [...opsArco].reverse().find((x) => x.op.n === "N7");
      const decisao = ultimoN7 && [...opsArco].reverse().find((x) => x.k <= ultimoN7.k && x.op.n === "N6");
      let iniAto3 = decisao ? seqDe(decisao.k) : ultimoN7 ? seqDe(ultimoN7.k) : Math.round(seqs.length * 0.75);
      if (seqs.length >= 3) {
        fimAto1 = Math.min(fimAto1, seqs.length - 3);
        iniAto3 = Math.max(iniAto3, fimAto1 + 2);
        iniAto3 = Math.min(iniAto3, seqs.length - 1);
      }
      const sinaisAto = { compromisso: compromisso ? idx[compromisso.k] : null, decisao: decisao ? idx[decisao.k] : null, climax: ultimoN7 ? idx[ultimoN7.k] : null, porPosicao: !compromisso || !ultimoN7 };
      seqs.forEach((sq, s) => {
        const k0 = cs[sq[0]][0];
        inicioSeq[k0] = true;
        if (s === 0 || seqs.length >= 3 && (s === fimAto1 + 1 || s === iniAto3)) inicioAto[k0] = true;
      });
      infoAtos.push(sinaisAto);
    }
    for (let k = 0; k < sinais.length; k++) if (inicioArco[k]) {
      inicioAto[k] = true;
      inicioSeq[k] = true;
    }
    const atosK = blocos(inicioAto);
    const seqsK = blocos(inicioSeq);
    const F = (k) => idx[k];
    const faixa = ([a, b]) => [F(a), F(b)];
    const opsEm = ([a, b]) => {
      const r = [];
      for (let k = a; k <= b; k++) if (sinais[k].op) r.push(sinais[k].op);
      return r;
    };
    const cenas2 = cenasK.map((c, j) => {
      const os = opsEm(c);
      const cs = os.map(carga).filter((x) => x !== 0);
      const acao = os.some((o) => ["N3", "N4", "N2"].includes(o.n) && !/fuga/.test(o.papel)) || !os.length;
      const reacao = !acao || os.every((o) => ["N6", "N5", "N8", "N11", "N1"].includes(o.n));
      const motivo = [];
      const s = sinais[c[0]];
      if (j === 0) motivo.push("início do texto");
      else {
        if (s.quebra) motivo.push(s.titulo ? "título" : "quebra de cena");
        if (s.tempo || s.tempoGrande) motivo.push("salto de tempo");
        if (s.mudouLugar) motivo.push("mudança de lugar");
        if (s.mudouElenco) motivo.push("troca de elenco");
        if (s.descricao) motivo.push("descrição de lugar");
        if (!motivo.length) motivo.push("enredo: questão fechada, novo problema");
        if (!motivo.length) motivo.push("enredo: questão fechada, novo problema");
        if (s.paragrafo) motivo.push("parágrafo");
      }
      return {
        indice: j,
        frases: faixa(c),
        tipo: reacao ? "reação" : "ação",
        objetivo: os.find((o) => o.n === "N3")?.sigla || null,
        conflito: os.find((o) => o.n === "N4" || o.n === "N2")?.sigla || null,
        desfecho: os.length ? os[os.length - 1].sigla : null,
        inicio: sinal(cs[0] ?? 0),
        fim: sinal(cs[cs.length - 1] ?? 0),
        virada: cs.length >= 1 && (cs.length >= 2 ? cs[0] !== cs[cs.length - 1] : true),
        operacoes: os.map((o) => o.sigla),
        motivo,
        certeza: j === 0 || s.quebra ? 1 : Math.min(1, pontoCena[c[0]])
      };
    });
    const beats = beatsK.map((b, j) => {
      const os = opsEm(b);
      return { indice: j, frases: faixa(b), operacao: os[0]?.sigla || null, papel: os[0]?.papelNome || null };
    });
    const sequencias = seqsK.map((s, j) => {
      const os = opsEm(s);
      const ab = os.find(abre), fe = [...os].reverse().find(fecha);
      return { indice: j, frases: faixa(s), cenas: cenas2.filter((c) => c.frases[0] >= F(s[0]) && c.frases[0] <= F(s[1])).length, abre: ab?.sigla || null, fecha: fe?.sigla || null, completa: !!(ab && fe) };
    });
    const atos = [];
    {
      let n = 0, arcoAtual = -1;
      atosK.forEach((a) => {
        const arco = arcosK.findIndex(([x, y]) => a[0] >= x && a[0] <= y);
        if (arco !== arcoAtual) {
          n = 0;
          arcoAtual = arco;
        }
        n++;
        atos.push({ indice: atos.length, arco, numero: Math.min(3, n), frases: faixa(a), nome: ["Ato I · apresentação", "Ato II · complicação", "Ato III · clímax e desfecho"][Math.min(3, n) - 1], sinais: infoAtos[arco] });
      });
    }
    const arcos = arcosK.map((a, j) => {
      const os = opsEm(a);
      const s = sinais[a[0]];
      return { indice: j, frases: faixa(a), titulo: s.tituloArco ? frases[F(a[0]) - 1]?.texto?.trim() || null : null, resolve: os.filter((o) => o.n === "N7").map((o) => o.sigla).pop() || null, motivo: j === 0 ? "início do texto" : s.tituloArco ? "título de arco" : s.tempoGrande ? "resolução + grande salto de tempo" : "resolução + novo começo" };
    });
    const porFrase = frases.map(() => null);
    const dentro = (lst, i) => lst.findIndex((x) => i >= x.frases[0] && i <= x.frases[1]);
    idx.forEach((i) => {
      porFrase[i] = { arco: dentro(arcos, i), ato: dentro(atos, i), seq: dentro(sequencias, i), cena: dentro(cenas2, i), beat: dentro(beats, i) };
    });
    return { beats, cenas: cenas2, sequencias, atos, arcos, porFrase, contagem: { arcos: arcos.length, atos: atos.length, sequencias: sequencias.length, cenas: cenas2.length, beats: beats.length } };
  }
  function compararEstrutura(lida, gabaritoPorFrase) {
    const niveis = ["arco", "ato", "seq", "cena", "beat"];
    const out = {};
    const indices = gabaritoPorFrase.map((g, i) => g ? i : -1).filter((i) => i >= 0);
    for (const nv of niveis) {
      const ouro = /* @__PURE__ */ new Set(), achou = /* @__PURE__ */ new Set();
      let ant = null, antL = null;
      for (const i of indices) {
        const g = gabaritoPorFrase[i][nv];
        if (ant !== null && g !== ant) ouro.add(i);
        ant = g;
        const l = lida.porFrase[i]?.[nv];
        if (antL !== null && l !== antL && l != null) achou.add(i);
        if (l != null) antL = l;
      }
      const acertos = [...achou].filter((i) => ouro.has(i)).length;
      const p = achou.size ? acertos / achou.size : ouro.size ? 0 : 1;
      const r = ouro.size ? acertos / ouro.size : 1;
      out[nv] = { gabarito: ouro.size, lidas: achou.size, acertos, precisao: Math.round(p * 100), cobertura: Math.round(r * 100), f1: Math.round((p + r ? 2 * p * r / (p + r) : 0) * 100) };
    }
    return out;
  }

  // engine/src/continuidade.js
  var NATUREZA = {
    identidade: "permanente",
    tracos: "permanente",
    local: "duradouro",
    vida: "duradouro",
    posse: "duradouro",
    dono: "duradouro",
    relacoes: "duradouro",
    conhecimento: "duradouro",
    estado: "duradouro",
    emocao: "transitório"
  };
  var COMPONENTES = {
    identidade: "Identidade (nome, tipo, gênero)",
    tracos: "Traços",
    local: "Onde está",
    vida: "Vida e corpo",
    posse: "O que carrega",
    dono: "Com quem está",
    estado: "Estado (aberto, quebrado…)",
    conhecimento: "O que sabe",
    relacoes: "Relações",
    emocao: "Emoção"
  };
  var SERES = /* @__PURE__ */ new Set(["personagem", "criatura"]);
  var EMOCOES2 = /\b(medo|raiva|alívio|esperança|culpa|saudade|tristeza|angústia|mágoa|pavor|desespero|ciúme|insegurança|orgulho|ternura|paz|coragem|calma|alegria|vergonha|ódio)\b/i;
  var QUEBRADO = /\b(quebrad|destruíd|partid|despedaçad|estilhaçad|queimad|derretid)[oa]s?\b/i;
  var NAO_LUGAR = /* @__PURE__ */ new Set(["céu", "lua", "sol", "horizonte", "estrelas", "estrela", "nuvens", "nuvem", "ar", "chão", "mundo", "costa", "costas", "cabeça", "mão", "mãos", "peito", "ombro", "braço", "bolso", "espelho", "escuridão", "silêncio", "império", "terra", "varanda", "quarto", "sala", "ponte", "calçada", "tatame", "degrau", "fenda", "fresta", "buraco", "canto", "cantos", "fundo", "lado", "frente", "meio", "alto", "topo", "beira", "borda", "centro", "cima", "ponta", "parede", "teto", "janela", "porta"]);
  var USAR = /^(erguer|empunhar|usar|brandir|segurar|vestir|cravar|atirar|disparar|ler|abrir|tocar|girar|apontar|levantar|manejar|beber|acender)$/;
  var norm = (s) => String(s || "").toLowerCase().replace(/^(o|a|os|as|um|uma)\s+/, "").trim();
  function mundoInicial(anterior) {
    const ent = /* @__PURE__ */ new Map();
    if (anterior && anterior.entidades) {
      for (const e of anterior.entidades) {
        ent.set(norm(e.nome), { nome: e.nome, categoria: e.categoria, comp: JSON.parse(JSON.stringify(e.comp)), herdado: true });
      }
    }
    return ent;
  }
  function construirMundo(resultado, anterior = null) {
    const ent = mundoInicial(anterior);
    const mudancas = [];
    const avisos = [];
    const frases = resultado.frases || [];
    const evs = resultado.eventos?.eventos || [];
    const cam = resultado.camadas;
    const apelido = resultado.correferencia?.mapa || {};
    const pegar = (nome0, categoria = null) => {
      const nome = apelido[String(nome0 || "").toLowerCase().trim()] || nome0;
      const k = norm(nome);
      if (!k) return null;
      if (!ent.has(k)) ent.set(k, { nome, categoria: categoria || "outro", comp: { identidade: { nome, tipo: categoria || "outro" } } });
      const e = ent.get(k);
      if (categoria && (e.categoria === "outro" || !e.categoria)) {
        e.categoria = categoria;
        e.comp.identidade.tipo = categoria;
      }
      return e;
    };
    const mudar = (e, componente, depois, frase, causa) => {
      if (!e) return;
      const antes = e.comp[componente];
      const igual = JSON.stringify(antes) === JSON.stringify(depois);
      if (igual) return;
      e.comp[componente] = depois;
      mudancas.push({ frase, entidade: e.nome, componente, antes: antes ?? null, depois, causa, natureza: NATUREZA[componente] || "duradouro" });
    };
    const cat = /* @__PURE__ */ new Map();
    for (const p of resultado.elenco || []) cat.set(norm(p.nome), "personagem");
    for (const el of cam?.c3?.elementos || []) {
      const c = el.categoria || (el.o === "O.E1" ? "personagem" : el.o === "O.E4" ? "lugar" : el.o === "O.E2" ? "objeto" : "outro");
      cat.set(norm(el.nome), c);
      const e = pegar(el.nome, c);
      if (!e.comp.primeira) e.comp.primeira = el.frases?.[0] ?? 0;
      if (SERES.has(c) && !e.comp.vida) e.comp.vida = "vivo";
    }
    for (const r of cam?.c3?.relacoes || []) {
      if (r.codigo === "O.R4" && r.marca === "possui") {
        const a = pegar(r.a), b = pegar(r.b, cat.get(norm(r.b)) || "objeto");
        if (a && b && b.categoria === "objeto" && !b.comp.dono) {
          b.comp.dono = a.nome;
          a.comp.posse = [.../* @__PURE__ */ new Set([...a.comp.posse || [], b.nome])];
        }
      }
    }
    const estadosDitos = [];
    for (const el of cam?.c3?.elementos || []) for (const s of el.estados || []) estadosDitos.push({ frase: s.frase, nome: el.nome, valor: s.valor, estado: true });
    const aplicarEstado = (s) => {
      const e = pegar(s.nome);
      if (/ferid|machucad/.test(s.valor)) {
        if (e.comp.vida !== "morto") mudar(e, "vida", "ferido", s.frase, `"${s.valor}"`);
      } else if (/mort[oa]/.test(s.valor)) mudar(e, "vida", "morto", s.frase, `"${s.valor}"`);
      else if (QUEBRADO.test(s.valor)) mudar(e, "estado", s.valor, s.frase, `"${s.valor}"`);
      else if (EMOCOES2.test(s.valor)) mudar(e, "emocao", s.valor, s.frase, `"${s.valor}"`);
    };
    const objetosDa = (i) => (frases[i]?.entidades || []).filter((m) => m.categoria === "objeto").map((m) => m.nome);
    const lugaresDa = (i) => (frases[i]?.entidades || []).filter((m) => m.categoria === "lugar" && !NAO_LUGAR.has(norm(m.nome)) && !SERES.has(cat.get(norm(m.nome)))).map((m) => m.nome);
    const deQuem = (i, obj) => {
      const t = frases[i]?.texto || "";
      const m = t.match(new RegExp(`${obj.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s+(?:de|do|da)\\s+([\\p{Lu}][\\p{L}'-]+)`, "u"));
      return m ? m[1] : null;
    };
    const ultimaMudanca = (e, comp) => {
      for (let k = mudancas.length - 1; k >= 0; k--) if (mudancas[k].entidade === e.nome && mudancas[k].componente === comp) return mudancas[k];
      return null;
    };
    const cenaDe = (i) => cam?.porFrase?.[i]?.cena ?? 0;
    const POSSE3 = [
      [/\b(recuperou|recuperaram|retomou|retomaram|reconquistou|reconquistaram|resgatou|trouxe .{1,30} de volta|trazer .{1,30} de volta|pegou de volta|reaveu)\b/i, "ganho", "recuperar"],
      [/\b(roubou|roubaram|levou|levaram|arrancou|arrancaram|tomou|tomaram|furtou)\b/i, "perda", "roubar"],
      [/\b(entregou|entregaram|deu|deram|passou|devolveu|devolveram)\b/i, "troca", "entregar"],
      [/\b(desapareceu|desaparecido|sumiu|sumido|se perdeu|perdeu)\b/i, "perda", "perder"]
    ];
    const posseDita = [];
    frases.forEach((f, i) => {
      if (f.tipo === "quebra" || f.tipo === "titulo" || f.tipo === "dialogo") return;
      const objs = objetosDa(i);
      if (!objs.length) return;
      const t = f.texto;
      for (const [re, subtipo, lema] of POSSE3) {
        const m = t.match(re);
        if (!m) continue;
        if (evs.some((e) => e.frase === i && e.tipo === "posse" && e.subtipo === subtipo)) break;
        const seres = (f.entidades || []).filter((x) => SERES.has(x.categoria) || SERES.has(cat.get(norm(x.nome))));
        const antes = seres.filter((x) => t.indexOf(x.nome) < m.index);
        const depois = seres.filter((x) => t.indexOf(x.nome) > m.index);
        const agente = lema === "perder" && /desaparec|sumi/.test(m[1]) ? null : antes[0]?.nome || null;
        const alvo = subtipo === "troca" ? t.slice(m.index).match(/\ba(?:o|os)?\s+([\p{Lu}][\p{L}'-]+)/u)?.[1] || depois[0]?.nome || null : null;
        posseDita.push({ frase: i, tipo: "posse", subtipo, lema, verbo: m[1], agente, alvo, alvoCategoria: alvo ? "personagem" : null, modo: "aconteceu", ordem: "agora", relatado: false, sintetico: true, objeto: objs[objs.length - 1] });
        break;
      }
    });
    const linha = [...evs, ...posseDita, ...estadosDitos].sort((a, b) => a.frase - b.frase || (a.estado ? 1 : 0) - (b.estado ? 1 : 0));
    for (const ev of linha) {
      if (ev.estado) {
        aplicarEstado(ev);
        continue;
      }
      if (ev.relatado || ev.modo !== "aconteceu" || ev.ordem === "antes") continue;
      const i = ev.frase;
      const ag = ev.agente ? pegar(ev.agente, cat.get(norm(ev.agente)) || "personagem") : null;
      const al = ev.alvo ? pegar(ev.alvo, ev.alvoCategoria || cat.get(norm(ev.alvo))) : null;
      const causa = `${ev.verbo} (frase ${i + 1})`;
      if (ag && ag.comp.vida === "morto" && !/morte|lembranca/.test(ev.subtipo)) {
        const m = ultimaMudanca(ag, "vida");
        avisos.push({ tipo: "morto que age", frase: i, gravidade: "erro", entidade: ag.nome, mensagem: `${ag.nome} morreu${m ? ` na frase ${m.frase + 1}` : ""}, mas aqui ${ev.verbo}.` });
      }
      if (ev.tipo === "movimento" && ag && SERES.has(ag.categoria)) {
        const destino = [ev.lugar, ...lugaresDa(i).reverse()].find((l) => l && !NAO_LUGAR.has(norm(l)) && !SERES.has(cat.get(norm(l))));
        if (ev.subtipo === "partida") mudar(ag, "local", destino && /\b(para|rumo|até|em direção)\b/i.test(frases[i]?.texto || "") ? destino : `(fora de ${ag.comp.local || "cena"})`, i, causa);
        else if (destino) mudar(ag, "local", destino, i, causa);
        continue;
      }
      const lugarValido = ev.lugar && !NAO_LUGAR.has(norm(ev.lugar)) && !SERES.has(cat.get(norm(ev.lugar)));
      const esc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const t0 = frases[i]?.texto || "";
      const locativo = lugarValido && new RegExp(`\\b(em|no|na|nos|nas|num|numa)\\s+(?:o |a |os |as )?${esc(norm(ev.lugar))}\\b`, "i").test(t0) && !new RegExp(`\\bque\\b.*\\b${esc(norm(ev.lugar))}\\b`, "i").test(t0);
      const lugarDito = locativo && ev.tipo !== "mente" && !/\b(pens|lembr|imagin|sonh|esquec|record|costumava|outra vida|a vida era)\w*/i.test(t0) && lugaresDa(i).some((l) => norm(l) === norm(ev.lugar)) ? ev.lugar : null;
      if (ag && SERES.has(ag.categoria) && lugarDito) {
        const ult = ultimaMudanca(ag, "local");
        if (ag.comp.local && norm(ag.comp.local) !== norm(ev.lugar) && !/^\(fora/.test(ag.comp.local) && ult && !/^está na cena/.test(ult.causa) && cenaDe(ult.frase) === cenaDe(i) && ult.frase < i) {
          avisos.push({ tipo: "em dois lugares", frase: i, gravidade: "aviso", entidade: ag.nome, mensagem: `${ag.nome} estava em ${ag.comp.local} (frase ${ult.frase + 1}) e aparece em ${ev.lugar} na mesma cena, sem ter ido até lá.` });
        }
        if (!ag.comp.local || /^\(fora/.test(ag.comp.local) || norm(ag.comp.local) !== norm(ev.lugar)) mudar(ag, "local", ev.lugar, i, `está em ${ev.lugar}`);
      } else if (ag && SERES.has(ag.categoria) && !ag.comp.local && lugarValido) {
        mudar(ag, "local", ev.lugar, i, `está na cena (${ev.lugar})`);
      }
      if (ev.tipo === "vida") {
        const quem = al && SERES.has(al.categoria) ? al : ag;
        if (ev.verbo && new RegExp(`\\bque\\s+(?:\\S+\\s+)?${esc(norm(ev.verbo))}\\b`, "i").test(norm(t0)) && quem && !new RegExp(`\\b${esc(norm(quem.nome))}\\s+que\\b`, "i").test(norm(t0))) continue;
        if (/^\s*[—–-]/.test(t0) && quem && !new RegExp(`\\b${esc(norm(quem.nome))}\\b`, "i").test(norm(t0))) continue;
        if (ev.subtipo === "morte") mudar(quem, "vida", "morto", i, causa);
        else if (ev.subtipo === "ferimento") {
          if (quem?.comp.vida !== "morto") mudar(quem, "vida", "ferido", i, causa);
        } else if (ev.subtipo === "cura") mudar(quem, "vida", "vivo", i, causa);
        continue;
      }
      if (ev.tipo === "posse") {
        const objs = [ev.objeto, ev.alvoCategoria === "objeto" ? ev.alvo : null, ...objetosDa(i)].filter(Boolean);
        const obj = objs[0] ? pegar(objs[0], "objeto") : null;
        if (!obj) continue;
        const indefinido = new RegExp(`\\b(um|uma|uns|umas)\\s+${esc(norm(obj.nome))}`, "i").test(norm(t0));
        if (obj.comp.estado && QUEBRADO.test(obj.comp.estado) && ev.subtipo !== "criacao" && !indefinido) {
          avisos.push({ tipo: "objeto destruído volta", frase: i, gravidade: "aviso", entidade: obj.nome, mensagem: `${obj.nome} ficou ${obj.comp.estado} antes, mas aqui volta a ser usado sem conserto.` });
        }
        const tirar = (dono) => {
          if (!dono) return;
          const d = pegar(dono);
          mudar(d, "posse", (d.comp.posse || []).filter((x) => norm(x) !== norm(obj.nome)), i, causa);
        };
        const dar = (p) => {
          if (!p) return;
          mudar(p, "posse", [.../* @__PURE__ */ new Set([...p.comp.posse || [], obj.nome])], i, causa);
          mudar(obj, "dono", p.nome, i, causa);
        };
        if (ev.subtipo === "perda") {
          const vitima = deQuem(i, obj.nome) || obj.comp.dono;
          if ((/roub|furt|tom|arranc|lev|captur|confisc/.test(ev.lema || "") || /^(roub|lev|arranc|tom|furt|invad)/.test(ev.verbo || "")) && ag) {
            if (vitima && norm(vitima) !== norm(ag.nome)) tirar(vitima);
            dar(ag);
          } else {
            tirar(obj.comp.dono || ag?.nome);
            mudar(obj, "dono", "(perdido)", i, causa);
          }
        } else if (ev.subtipo === "ganho" && ag) {
          if (obj.comp.dono && norm(obj.comp.dono) !== norm(ag.nome) && obj.comp.dono !== "(perdido)") tirar(obj.comp.dono);
          dar(ag);
        } else if (ev.subtipo === "troca" && al && SERES.has(al.categoria)) {
          tirar(obj.comp.dono || ag?.nome);
          dar(al);
        } else if (ev.subtipo === "manipulacao" && ag && SERES.has(ag.categoria)) {
          const definido = new RegExp(`\\b(o|a|os|as|seu|sua|seus|suas|meu|minha|teu|tua|dele|dela|do|da|no|na|pelo|pela)\\s+${esc(norm(obj.nome))}`, "i").test(norm(t0));
          if (definido && USAR.test(ev.lema || "") && obj.comp.dono && obj.comp.dono !== "(perdido)" && norm(obj.comp.dono) !== norm(ag.nome)) {
            const m = ultimaMudanca(obj, "dono");
            avisos.push({ tipo: "usa o que não tem", frase: i, gravidade: "aviso", entidade: ag.nome, mensagem: `${ag.nome} ${ev.verbo} ${obj.nome}, que está com ${obj.comp.dono}${m ? ` desde a frase ${m.frase + 1}` : ""}.` });
          } else if (!obj.comp.dono && USAR.test(ev.lema || "")) dar(ag);
        } else if (ev.subtipo === "criacao" && obj.comp.estado && QUEBRADO.test(obj.comp.estado)) mudar(obj, "estado", "consertado", i, causa);
        continue;
      }
      if (ev.tipo === "mente" && ev.subtipo === "descoberta" || ev.tipo === "comunicacao" && ev.subtipo === "revelacao") {
        const fato = (frases[i]?.texto || "").replace(/^.*?\b(que|onde|quem)\b\s*/i, "").replace(/[.!?…]+$/, "").slice(0, 90);
        const quem = ev.subtipo === "revelacao" && al && SERES.has(al.categoria) ? [ag, al] : [ag];
        for (const q of quem.filter(Boolean)) mudar(q, "conhecimento", [.../* @__PURE__ */ new Set([...q.comp.conhecimento || [], fato])], i, causa);
        continue;
      }
      if (ag && al && SERES.has(ag.categoria) && SERES.has(al.categoria)) {
        const rel = (x, y, tipo) => {
          const r = { ...x.comp.relacoes || {} };
          r[y.nome] = tipo;
          mudar(x, "relacoes", r, i, causa);
        };
        const atual = ag.comp.relacoes?.[al.nome];
        const temFala = /^\s*[—–-]/.test(t0) || /[—–]\s*\p{Ll}+(?:\s+\p{Ll}+)?\s+\p{Lu}/u.test(t0);
        const semEtiqueta = t0.replace(/[—–]\s*\p{Ll}+(?:\s+\p{Ll}+){0,2}\s+\p{Lu}[\p{L}]*\.?\s*$/u, "");
        const ditoNaFala = temFala && ![ag.nome, al.nome].some((n) => new RegExp(`\\b${esc(norm(n))}\\b`, "i").test(norm(semEtiqueta)));
        if (ev.tipo === "conflito" && ["ataque", "combate"].includes(ev.subtipo) && !ditoNaFala) {
          if (atual === "aliado") {
            const m = ultimaMudanca(ag, "relacoes");
            avisos.push({ tipo: "virada de relação sem motivo", frase: i, gravidade: "dica", entidade: ag.nome, mensagem: `${ag.nome} e ${al.nome} eram próximos${m ? ` (frase ${m.frase + 1})` : ""}; o ataque pede um motivo (traição, engano, controle).` });
          }
          rel(ag, al, "hostil");
          rel(al, ag, "hostil");
        } else if (ev.tipo === "relacao" && ev.subtipo === "aproximacao") {
          rel(ag, al, "aliado");
          rel(al, ag, "aliado");
        } else if (ev.tipo === "relacao" && ev.subtipo === "ruptura") {
          rel(ag, al, "rompido");
          rel(al, ag, "rompido");
        } else if (ev.tipo === "relacao" && ev.subtipo === "encontro") {
          if (ag.comp.local) mudar(al, "local", ag.comp.local, i, causa);
        }
      }
      if (ev.tipo === "mente" && ev.subtipo === "sentimento" && ag) {
        const m = (frases[i]?.texto || "").match(EMOCOES2);
        if (m) mudar(ag, "emocao", m[1].toLowerCase(), i, causa);
      }
    }
    const entidades = [...ent.values()].filter((e) => e.categoria !== "outro" || mudancas.some((m) => m.entidade === e.nome)).map((e) => ({ nome: e.nome, categoria: e.categoria, herdado: !!e.herdado, comp: e.comp, historico: mudancas.filter((m) => m.entidade === e.nome) }));
    const porComponente = {};
    for (const m of mudancas) porComponente[m.componente] = (porComponente[m.componente] || 0) + 1;
    return { entidades, mudancas, avisos, resumo: { entidades: entidades.length, mudancas: mudancas.length, avisos: avisos.length, porComponente, herdadas: entidades.filter((e) => e.herdado).length } };
  }
  function estadoNaFrase(mundo2, nome, i) {
    const e = mundo2.entidades.find((x) => norm(x.nome) === norm(nome));
    if (!e) return null;
    const comp = {};
    for (const [k, v] of Object.entries(e.comp)) {
      const primeira = e.historico.find((m) => m.componente === k);
      comp[k] = primeira ? primeira.antes : v;
    }
    for (const m of e.historico) if (m.frase <= i) comp[m.componente] = m.depois;
    return comp;
  }
  function exportarMundo(mundo2) {
    return {
      versao: 1,
      entidades: mundo2.entidades.map((e) => {
        const comp = {};
        for (const [k, v] of Object.entries(e.comp)) if (NATUREZA[k] !== "transitório" && k !== "primeira") comp[k] = v;
        return { nome: e.nome, categoria: e.categoria, comp };
      })
    };
  }

  // engine/src/correferencia.js
  var AGENTE_DE = [
    [/^(ladr[aã]o|ladra|gatun[oa])$/, /\b(roub|furt|levou|arrancou)/],
    [/^(assassin[oa]|matador[a]?)$/, /\b(mat(ou|aram)|assassin)/],
    [/^(traidor[a]?)$/, /\b(tra[ií](u|ram|ra)|enganou|mentiu)/],
    [/^(fugitiv[oa])$/, /\b(fug(iu|iram)|escap(ou|aram))/],
    [/^(vencedor[a]?)$/, /\b(venc(eu|eram)|derrot(ou|aram))/],
    [/^(invasor[a]?)$/, /\b(invad(iu|iram))/]
  ];
  var norm2 = (s) => String(s || "").toLowerCase().trim();
  function resolverCorreferencia(resultado, apelidosExtras = []) {
    const mapa = /* @__PURE__ */ new Map();
    const elenco = resultado.elenco || [];
    for (const p of elenco) for (const a of p.apelidos || []) if (a && a !== p.nome) mapa.set(norm2(a), p.nome);
    for (const s of apelidosExtras) {
      const [nome, ...outros] = String(s).split("|");
      for (const o of outros) mapa.set(norm2(o), nome.trim());
    }
    const genero = new Map(elenco.map((p) => [p.nome, p.genero]));
    const ligacoes = [];
    const atos = [];
    const evs = resultado.eventos?.eventos || [];
    (resultado.frases || []).forEach((f, i) => {
      if (f.tipo === "quebra" || f.tipo === "titulo") return;
      const t = f.texto;
      for (const [forma, nome] of mapa) {
        const re = new RegExp(`(^|[^\\p{L}])(${forma.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})(?![\\p{L}])`, "iu");
        const m = t.match(re);
        if (m && !/^\p{Lu}/u.test(forma)) ligacoes.push({ frase: i, texto: m[2], refere: nome, motivo: "apelido declarado" });
      }
      for (const m of t.matchAll(/(?:^|[^\p{L}])([oOaA])\s+(\p{Ll}+)/gu)) {
        const nomeAg = m[2];
        m[1] = m[1].toLowerCase();
        const regra = AGENTE_DE.find(([re]) => re.test(nomeAg));
        if (!regra || mapa.has(norm2(`${m[1]} ${nomeAg}`))) continue;
        const g = m[1] === "a" ? "f" : "m";
        const ato = [...atos].reverse().find((x) => regra[1].test(x.texto) && (genero.get(x.nome) || g) === g);
        if (ato) {
          mapa.set(norm2(`${m[1]} ${nomeAg}`), ato.nome);
          mapa.set(norm2(nomeAg), ato.nome);
          ligacoes.push({ frase: i, texto: `${m[1]} ${nomeAg}`, refere: ato.nome, motivo: `fez o ato na frase ${ato.frase + 1}` });
        }
      }
      for (const e of evs.filter((x) => x.frase === i && x.agente)) atos.push({ frase: i, nome: mapa.get(norm2(e.agente)) || e.agente, texto: t.toLowerCase() });
    });
    const unicas = ligacoes.filter((l, k) => !ligacoes.some((o, j) => j !== k && o.frase === l.frase && o.texto.length > l.texto.length && o.texto.toLowerCase().includes(l.texto.toLowerCase())));
    return { mapa: Object.fromEntries(mapa), ligacoes: unicas };
  }

  // engine/src/universos.js
  var UNIVERSOS = {
    jujutsu: {
      nome: "Mundo Jujutsu",
      energia: "energia amaldiçoada",
      inimigoGenerico: ["a maldição", "o espírito amaldiçoado", "a criatura"],
      lugares: [
        { nome: "mansão do clã Gojo", amb: ["casa"], curto: "a mansão", tracos: ["coberto", "habitado"], som: ["o rangido do assoalho antigo", "passos apressados de serventes", "o vento nos biombos de papel"], cheiro: ["incenso queimado", "madeira encerada", "chá verde"], luz: ["a luz pálida das lanternas", "o sol filtrado pelo papel das portas"], tato: ["o tatame frio sob os pés", "o ar parado dos corredores"] },
        { nome: "jardim de pedras", amb: ["jardim"], curto: "o jardim", tracos: ["aberto", "natural"], som: ["a água correndo no bambu", "o canto de cigarras"], cheiro: ["terra molhada", "musgo"], luz: ["o reflexo do lago", "a sombra das cerejeiras"], tato: ["o cascalho sob as sandálias", "a brisa fria da manhã"] },
        { nome: "templo abandonado", amb: ["ruina"], curto: "o templo", tracos: ["coberto", "desaba"], som: ["o gotejar de uma goteira", "um sino rachado balançando"], cheiro: ["mofo", "cinzas velhas"], luz: ["frestas de luz entre as tábuas", "a escuridão do altar"], tato: ["a poeira grossa nos degraus", "o frio que vinha do chão"] },
        { nome: "floresta de bambu", amb: ["mato"], curto: "a floresta", tracos: ["aberto", "natural"], som: ["o bambu estalando com o vento", "o silêncio de pássaros que fugiram"], cheiro: ["folhas úmidas", "resina"], luz: ["faixas de luz verde", "a névoa entre os troncos"], tato: ["o chão macio de folhas", "o ar úmido"] },
        { nome: "colégio jujutsu", amb: ["escola"], curto: "o colégio", tracos: ["coberto", "habitado"], som: ["o eco de golpes no ginásio", "conversas abafadas nos corredores"], cheiro: ["poeira de livros", "suor de treino"], luz: ["a luz branca das janelas altas", "lâmpadas antigas"], tato: ["o piso liso do ginásio", "o corrimão gasto"] },
        { nome: "cidade baixa", amb: ["rua"], curto: "a cidade baixa", tracos: ["aberto", "habitado"], som: ["buzinas distantes", "o zumbido dos letreiros"], cheiro: ["asfalto molhado", "comida de rua"], luz: ["letreiros coloridos", "faróis cortando a chuva"], tato: ["a chuva fina no rosto", "o vapor quente dos bueiros"] },
        { nome: "túnel abandonado", amb: ["ruina"], curto: "o túnel", tracos: ["coberto", "desaba"], som: ["ecos que voltavam errados", "água pingando em trilhos"], cheiro: ["ferrugem", "ar parado"], luz: ["a lanterna tremendo", "escuridão absoluta adiante"], tato: ["as paredes frias e úmidas", "o chão irregular"] },
        { nome: "campo de treino", amb: ["campo"], curto: "o campo de treino", tracos: ["aberto"], som: ["o estalo de madeira contra madeira", "respiração ofegante"], cheiro: ["grama cortada", "poeira"], luz: ["o sol do meio-dia", "sombras curtas"], tato: ["a terra batida", "o calor subindo do chão"] }
      ],
      elenco: [
        { id: "G", nome: "Gojo", genero: "m", papel: "protagonista", apelidos: ["Satoru", "o garoto de cabelos brancos", "o herdeiro dos Gojo"], tracos: ["debochado", "curioso", "protetor"], metas: ["ficar mais forte", "esconder quem ele é", "proteger quem gosta", "fundar algo seu"], voz: "debochado", protegido: true },
        { id: "M", nome: "Yaga", genero: "m", papel: "mentor", apelidos: ["o professor", "o diretor do colégio"], tracos: ["severo", "justo"], metas: ["formar feiticeiros"], voz: "severo", protegido: true },
        { id: "B", nome: "Shoko", genero: "f", papel: "aliado", apelidos: ["a curandeira"], tracos: ["calma", "irônica"], metas: ["curar quem chega ferido"], voz: "seco", protegido: true },
        { id: "B2", nome: "Megumi", genero: "m", papel: "aliado", apelidos: ["o menino das sombras"], tracos: ["sério", "leal"], metas: ["proteger a irmã"], voz: "seco", protegido: true },
        { id: "A", nome: "Geto", genero: "m", papel: "antagonista", apelidos: ["o monge"], tracos: ["calmo", "manipulador"], metas: ["mudar o mundo dos feiticeiros", "atrair Gojo para o seu lado"], voz: "calmo", protegido: true },
        { id: "A2", nome: "Toji", genero: "m", papel: "antagonista", apelidos: ["o assassino sem energia"], tracos: ["frio", "pragmático"], metas: ["cumprir o contrato"], voz: "frio", protegido: true },
        { id: "X", nome: "Kiyoshi", genero: "m", papel: "figurante", apelidos: ["o velho ancião"], tracos: ["desconfiado", "ambicioso"], metas: ["controlar o herdeiro"], voz: "formal" }
      ],
      tecnicas: {
        G: [
          { nome: "o Infinito", tipo: "defesa", custo: 8, efeito: "tudo que se aproximava ficava mais lento, até parar a um palmo dele" },
          { nome: "o Azul", tipo: "ataque", custo: 14, efeito: "o espaço se dobrava e puxava tudo para um ponto" },
          { nome: "o Vermelho", tipo: "ataque", custo: 18, efeito: "uma força de repulsão arremessava o que estivesse na frente" },
          { nome: "os Seis Olhos", tipo: "percepcao", custo: 4, efeito: "cada fio de energia ao redor ficava visível, como um mapa vivo" }
        ],
        A: [
          { nome: "uma maldição invocada", tipo: "ataque", custo: 10, efeito: "uma criatura saiu da sombra dele e avançou" },
          { nome: "um enxame de maldições menores", tipo: "ataque", custo: 14, efeito: "dezenas de formas escuras encheram o ar" }
        ],
        A2: [
          { nome: "uma lâmina amaldiçoada", tipo: "ataque", custo: 0, efeito: "o golpe veio rápido demais para os olhos comuns" },
          { nome: "um ataque pelas costas", tipo: "ataque", custo: 0, efeito: "ele surgiu atrás, sem deixar rastro de energia" }
        ],
        inimigo: [
          { nome: "garras escuras", tipo: "ataque", custo: 0, efeito: "garras rasgaram o ar onde ele estava um segundo antes" },
          { nome: "um grito amaldiçoado", tipo: "ataque", custo: 0, efeito: "um som estridente fez o chão vibrar" }
        ]
      }
    }
  };
  function validarUniverso(u2) {
    const erros = [];
    if (!u2 || typeof u2 !== "object") return ["universo vazio"];
    if (!u2.nome) erros.push("falta nome");
    if (!Array.isArray(u2.lugares) || u2.lugares.length < 3) erros.push("pelo menos 3 lugares");
    for (const l of u2.lugares || []) for (const k of ["som", "cheiro", "luz", "tato"]) if (!l[k]?.length) erros.push(`lugar "${l.nome}" sem ${k}`);
    if (!u2.elenco?.some((p) => p.papel === "protagonista")) erros.push("falta protagonista");
    for (const p of u2.elenco || []) if (!p.nome || !p.genero) erros.push(`personagem sem nome ou gênero`);
    return erros;
  }

  // engine/src/prosa.js
  var IRREG2 = {
    ver: ["viu", "via", "vendo", "viram", "viam", "visto"],
    fazer: ["fez", "fazia", "fazendo", "fizeram", "faziam", "feito"],
    pôr: ["pôs", "punha", "pondo", "puseram", "punham", "posto"],
    trazer: ["trouxe", "trazia", "trazendo", "trouxeram", "traziam", "trazido"],
    ter: ["teve", "tinha", "tendo", "tiveram", "tinham", "tido"],
    estar: ["esteve", "estava", "estando", "estiveram", "estavam", "estado"],
    ir: ["foi", "ia", "indo", "foram", "iam", "ido"],
    vir: ["veio", "vinha", "vindo", "vieram", "vinham", "vindo"],
    dizer: ["disse", "dizia", "dizendo", "disseram", "diziam", "dito"],
    ser: ["foi", "era", "sendo", "foram", "eram", "sido"],
    dar: ["deu", "dava", "dando", "deram", "davam", "dado"],
    poder: ["pôde", "podia", "podendo", "puderam", "podiam", "podido"],
    querer: ["quis", "queria", "querendo", "quiseram", "queriam", "querido"],
    saber: ["soube", "sabia", "sabendo", "souberam", "sabiam", "sabido"],
    cair: ["caiu", "caía", "caindo", "caíram", "caíam", "caído"],
    sair: ["saiu", "saía", "saindo", "saíram", "saíam", "saído"],
    abrir: ["abriu", "abria", "abrindo", "abriram", "abriam", "aberto"],
    cobrir: ["cobriu", "cobria", "cobrindo", "cobriram", "cobriam", "coberto"],
    escrever: ["escreveu", "escrevia", "escrevendo", "escreveram", "escreviam", "escrito"],
    haver: ["houve", "havia", "havendo", "houve", "havia", "havido"],
    manter: ["manteve", "mantinha", "mantendo", "mantiveram", "mantinham", "mantido"],
    conter: ["conteve", "continha", "contendo", "contiveram", "continham", "contido"],
    distrair: ["distraiu", "distraía", "distraindo", "distraíram", "distraíam", "distraído"],
    atrair: ["atraiu", "atraía", "atraindo", "atraíram", "atraíam", "atraído"],
    construir: ["construiu", "construía", "construindo", "construíram", "construíam", "construído"],
    destruir: ["destruiu", "destruía", "destruindo", "destruíram", "destruíam", "destruído"],
    ler: ["leu", "lia", "lendo", "leram", "liam", "lido"],
    rir: ["riu", "ria", "rindo", "riram", "riam", "rido"],
    sorrir: ["sorriu", "sorria", "sorrindo", "sorriram", "sorriam", "sorrido"],
    medir: ["mediu", "media", "medindo", "mediram", "mediam", "medido"],
    pedir: ["pediu", "pedia", "pedindo", "pediram", "pediam", "pedido"],
    ouvir: ["ouviu", "ouvia", "ouvindo", "ouviram", "ouviam", "ouvido"]
  };
  var TEMPOS2 = { pp: 0, imp: 1, ger: 2, ppl: 3, impl: 4, part: 5 };
  function conj(inf, t = "pp") {
    const i = TEMPOS2[t];
    if (t === "inf") return inf;
    if (IRREG2[inf]) return IRREG2[inf][i];
    const r = inf.slice(0, -2), e = inf.slice(-2);
    const T2 = { ar: ["ou", "ava", "ando", "aram", "avam", "ado"], er: ["eu", "ia", "endo", "eram", "iam", "ido"], ir: ["iu", "ia", "indo", "iram", "iam", "ido"] }[e];
    if (!T2) return inf;
    return r + T2[i];
  }
  var NOMES_TXT = `
f|xícara|xícaras|peq cer|casa escola
m|bule|bules|peq cer|casa
f|tigela|tigelas|peq cer|casa escola
m|leque|leques|peq pap mad|casa
m|pincel|pincéis|peq mad mini|casa escola
m|pergaminho|pergaminhos|peq pap dobra|casa ruina escola
m|talismã|talismãs|peq pap mini|casa ruina
f|vela|velas|peq luz cera|casa ruina
f|chave|chaves|peq met mini|casa escola
f|moeda|moedas|peq met mini|rua casa
m|caderno|cadernos|peq pap|escola casa
m|lápis|lápis|peq mad mini|escola
f|fita|fitas|peq tec mini dobra|casa jardim
m|doce de feijão|doces de feijão|peq com mini|casa rua
m|bolinho de arroz|bolinhos de arroz|peq com|casa rua escola
f|caixa de madeira|caixas de madeira|peq mad|casa ruina
f|corda|cordas|peq tec|campo ruina
f|espada de madeira|espadas de madeira|peq mad|campo escola
m|bastão|bastões|peq mad|campo escola
f|toalha|toalhas|peq tec dobra|campo escola casa
f|garrafa de água|garrafas de água|peq vid|campo escola rua
f|lanterna de mão|lanternas de mão|peq luz met|ruina rua
m|guarda-chuva|guarda-chuvas|peq tec|rua escola
m|seixo|seixos|peq nat ped mini|jardim mato campo
f|pinha|pinhas|peq nat veg|mato jardim
f|pena de corvo|penas de corvo|peq nat veg mini|mato ruina jardim
m|caco de cerâmica|cacos de cerâmica|peq cer mini|ruina
m|osso pequeno|ossos pequenos|peq ped mini|ruina mato
f|folha seca|folhas secas|peq nat pis veg|jardim mato campo
m|galho fino|galhos finos|peq nat mad veg|jardim mato
f|pétala|pétalas|peq nat veg mini|jardim
f|mesa baixa|mesas baixas|fixo mad|casa escola
f|porta de correr|portas de correr|fixo abr pass mad pap|casa
m|biombo de papel|biombos de papel|fixo abr pap mad|casa
m|tatame|tatames|fixo sent pis tec|casa escola
f|viga do teto|vigas do teto|alto mad|casa ruina
m|corredor|corredores|fixo pass mad|casa escola
f|varanda|varandas|fixo sent ilum mad|casa
m|degrau|degraus|fixo sent sub pis mad ped|casa ruina jardim escola
f|pilastra|pilastras|fixo mad|casa ruina
f|janela|janelas|fixo abr ilum vid mad|casa escola rua
m|altar|altares|fixo ped mad|ruina
m|portão|portões|fixo abr pass mad met|casa ruina escola
m|muro baixo|muros baixos|fixo sent sub ped|jardim rua campo
f|lanterna de pedra|lanternas de pedra|fixo ilum ped|jardim ruina
f|estátua rachada|estátuas rachadas|fixo ped|ruina jardim
m|sino rachado|sinos rachados|fixo met|ruina
f|parede|paredes|fixo ped|casa ruina escola rua
m|assoalho|assoalhos|fixo pis mad|casa ruina
m|banco de madeira|bancos de madeira|fixo sent mad|jardim escola campo rua
f|ponte de madeira|pontes de madeira|fixo pass sub mad|jardim mato
m|trilho enferrujado|trilhos enferrujados|fixo pis met|ruina
m|poste|postes|fixo luz met|rua campo
m|letreiro|letreiros|alto luz met|rua
f|calçada|calçadas|fixo pis ped|rua
f|vitrine|vitrines|fixo ilum vid|rua
m|telhado|telhados|fixo sub ilum mad|casa rua ruina
f|escada|escadas|fixo sub pass mad ped|casa escola ruina rua
m|quadro de avisos|quadros de avisos|fixo mad pap|escola
f|estante|estantes|fixo mad|escola casa
m|ginásio|ginásios|fixo pass mad|escola
m|boneco de treino|bonecos de treino|fixo mad tec|campo escola
m|alvo de palha|alvos de palha|fixo veg|campo
f|cerca|cercas|fixo sub mad|campo jardim
m|lago|lagos|nat agua ilum|jardim
f|carpa|carpas|nat ser|jardim
m|bambu|bambus|nat veg|jardim mato
m|musgo|musgos|nat pis|jardim ruina mato
f|cerejeira|cerejeiras|nat sub ilum veg|jardim
f|pedra grande|pedras grandes|nat sent sub ped|jardim mato campo
m|cascalho|cascalhos|nat pis|jardim
f|raiz|raízes|nat pis veg|mato jardim
m|tronco caído|troncos caídos|nat sent sub mad veg|mato
f|poça|poças|nat agua pis ilum|rua campo ruina mato
f|trilha|trilhas|nat pass pis|mato
m|riacho|riachos|nat agua pass|mato
f|samambaia|samambaias|nat veg|mato ruina
f|flor branca|flores brancas|nat col|jardim mato
m|capim alto|capins altos|nat pis|campo mato
f|terra batida|terras batidas|nat pis|campo
m|corvo|corvos|ser|ruina mato rua
m|pardal|pardais|ser|jardim campo rua
m|gato de rua|gatos de rua|ser|rua casa
f|cigarra|cigarras|ser|jardim mato campo
m|sapo|sapos|ser|jardim mato
f|libélula|libélulas|ser|jardim mato
m|incensário|incensários|fixo met|casa ruina
f|almofada|almofadas|peq tec dobra|casa
m|rolo de pergaminho|rolos de pergaminho|peq pap|casa escola
f|tigela de arroz|tigelas de arroz|peq cer com|casa
f|travessa de madeira|travessas de madeira|peq mad|casa
m|pote de chá|potes de chá|peq cer|casa
m|kimono dobrado|kimonos dobrados|peq tec|casa
m|pente de madeira|pentes de madeira|peq mad mini|casa
m|guizo|guizos|peq met mini|casa jardim
f|cortina de contas|cortinas de contas|fixo|casa
m|baú|baús|fixo abr mad|casa ruina
f|gaveta|gavetas|fixo abr mad|casa escola
m|pátio interno|pátios internos|fixo pass pis ilum|casa
f|lamparina|lamparinas|peq luz met|casa ruina
f|mesa de chá|mesas de chá|fixo mad|casa
m|vaso de bonsai|vasos de bonsai|peq cer|casa jardim
m|caminho de pedras|caminhos de pedras|fixo pass pis ped|jardim
m|lago das carpas|lagos das carpas|nat agua ilum|jardim
f|fonte de bambu|fontes de bambu|fixo veg|jardim
f|azaleia|azaleias|nat col veg|jardim
f|lanterna de papel|lanternas de papel|fixo luz pap|jardim rua casa
f|cabaça|cabaças|peq veg|jardim campo
m|regador|regadores|peq met|jardim
f|corda do sino|cordas do sino|peq tec|ruina
m|tapete de palha|tapetes de palha|fixo pis veg|ruina casa
f|oferenda podre|oferendas podres|peq com|ruina
m|selo de papel|selos de papel|peq pap mini|ruina
m|incenso apagado|incensos apagados|peq mini|ruina casa
f|teia de aranha|teias de aranha|nat|ruina mato
f|coluna caída|colunas caídas|fixo sent sub ped|ruina
m|nicho na parede|nichos na parede|fixo ped|ruina
m|caco de vidro|cacos de vidro|peq vid mini|ruina rua
f|agulha de pinheiro|agulhas de pinheiro|peq veg mini|mato
m|cogumelo|cogumelos|nat col veg|mato
m|toco de árvore|tocos de árvore|nat sent veg|mato
f|clareira|clareiras|nat pass pis ilum|mato
f|pedra coberta de líquen|pedras cobertas de líquen|nat ped sent|mato
f|vespa|vespas|ser|mato jardim
m|esquilo|esquilos|ser|mato
f|carteira escolar|carteiras escolares|fixo mad sent|escola
m|quadro-negro|quadros-negros|fixo|escola
m|giz|gizes|peq mini|escola
f|mochila|mochilas|peq tec|escola rua
m|armário de metal|armários de metal|fixo abr met|escola
m|apito|apitos|peq met mini|escola campo
f|bola de borracha|bolas de borracha|peq|escola campo
f|faixa de pano|faixas de pano|peq tec mini dobra|campo escola
m|saco de areia|sacos de areia|fixo tec|campo
f|bandeirinha|bandeirinhas|peq tec|campo
m|balde|baldes|peq met|campo jardim
m|toldo|toldos|fixo tec|rua
f|máquina de bebidas|máquinas de bebidas|fixo met luz|rua
f|bicicleta|bicicletas|fixo met|rua
m|semáforo|semáforos|alto luz met|rua
f|lata vazia|latas vazias|peq met|rua campo
m|panfleto|panfletos|peq pap mini dobra|rua escola
m|guarda-corpo|guarda-corpos|fixo met|rua ruina
f|banca de jornal|bancas de jornal|fixo|rua
m|bueiro|bueiros|fixo met pis|rua
m|copo de barro|copos de barro|peq cer|casa campo
f|colher de pau|colheres de pau|peq mad|casa
m|fogareiro|fogareiros|fixo met|casa
f|chaleira|chaleiras|peq met|casa
m|cesto de vime|cestos de vime|peq veg|casa jardim mato
f|esteira|esteiras|fixo veg pis sent|casa jardim
m|espelho de bronze|espelhos de bronze|peq met|casa
f|caligrafia emoldurada|caligrafias emolduradas|fixo pap|casa
m|tinteiro|tinteiros|peq cer mini|casa escola
f|pedra de amolar|pedras de amolar|peq ped|casa campo
m|novelo de linha|novelos de linha|peq tec mini|casa
m|sapato de madeira|sapatos de madeira|peq mad|casa jardim
m|cabide|cabides|fixo mad|casa escola
f|bacia de cobre|bacias de cobre|peq met|casa
m|pilão|pilões|peq ped|casa
f|ripa solta|ripas soltas|peq mad|ruina casa
m|prego torto|pregos tortos|peq met mini|ruina campo
f|corrente enferrujada|correntes enferrujadas|peq met|ruina
m|degrau quebrado|degraus quebrados|fixo pis mad|ruina
f|tábua podre|tábuas podres|fixo pis mad|ruina
m|banco de pedra|bancos de pedra|fixo sent ped|jardim ruina
m|pinheiro|pinheiros|nat sub veg|mato jardim
f|trepadeira|trepadeiras|nat veg|ruina jardim
f|ameixeira|ameixeiras|nat veg ilum|jardim
m|bebedouro de pássaros|bebedouros de pássaros|fixo ped agua|jardim
f|vara de pescar|varas de pescar|peq mad|jardim mato
m|graveto|gravetos|peq veg mini|mato jardim campo
f|amora|amoras|peq com col mini|mato
f|bota velha|botas velhas|peq tec|mato rua
m|livro de capa dura|livros de capa dura|peq pap|escola casa
f|régua|réguas|peq mad mini|escola
f|lousa|lousas|fixo|escola
m|bebedouro|bebedouros|fixo met agua|escola campo
m|cronômetro|cronômetros|peq met mini|campo escola
m|escudo de treino|escudos de treino|peq mad|campo
f|marca no chão|marcas no chão|fixo pis|campo
m|cartaz rasgado|cartazes rasgados|fixo pap|rua
f|moto estacionada|motos estacionadas|fixo met|rua
m|guarda-sol|guarda-sóis|fixo tec|rua
m|copo de papel|copos de papel|peq pap|rua escola
f|grade de ferro|grades de ferro|fixo met|rua ruina
`;
  var NOMES = NOMES_TXT.trim().split("\n").map((l) => {
    const [g, s, p, cl, amb] = l.split("|");
    return { g, s, p, cl: cl.split(" "), amb: amb === "*" ? ["*"] : amb.split(" ") };
  });
  var ADJ_TXT = `
velho/velha|mad pap tec cer ped met
gasto/gasta|mad tec pap
úmido/úmida|mad ped tec pap veg
frio/fria|ped met cer vid
morno/morna|com cer
rachado/rachada|cer ped mad
coberto de poeira/coberta de poeira|mad pap cer ped met vid
coberto de musgo/coberta de musgo|ped
esquecido/esquecida|peq
torto/torta|mad met cera
escuro/escura|mad ped
pesado/pesada|ped met mad
leve|pap tec veg
pequeno/pequena|peq ser
manchado/manchada|pap tec mad
lascado/lascada|mad ped cer
ainda quente/ainda quente|com
desbotado/desbotada|pap tec
enferrujado/enferrujada|met
amassado/amassada|pap met
seco/seca|veg
liso/lisa|ped mad
antigo/antiga|mad ped met cer pap
novo/nova|tec pap met
estreito/estreita|fixo
largo/larga|fixo
torto de tanto uso/torta de tanto uso|mad met
bem cuidado/bem cuidada|mad cer tec
remendado/remendada|tec pap
áspero/áspera|ped mad
polido/polida|ped met mad
quebradiço/quebradiça|veg pap
gelado/gelada|met ped agua
`;
  var ADJETIVOS = ADJ_TXT.trim().split("\n").map((l) => {
    const [formas2, cl] = l.split("|");
    const [m, f] = formas2.split("/");
    return { m, f: f || m, cl: cl.split(" ") };
  });
  var plural2 = (w) => w.split(" ").map((p, i) => i > 0 && /^(de|do|da|dos|das)$/.test(p) ? p : i > 0 && /^(poeira|musgo|feijão|arroz|madeira|água|mão|papel|pedra|treino|palha|rua|corvo|avisos|cerâmica|teto|o|a)$/.test(p) ? p : /[aeiouáéíóú]$/i.test(p) ? p + "s" : /l$/.test(p) ? p.slice(0, -1) + "is" : /m$/.test(p) ? p.slice(0, -1) + "ns" : p).join(" ");
  function concordar2(adj, g, pl) {
    const w = g === "f" ? adj.f : adj.m;
    return pl ? plural2(w) : w;
  }
  var VERBOS_TXT = `
pegar||peq
segurar||peq
girar|entre os dedos|mini
guardar|no bolso|mini
largar||peq
examinar||peq fixo ser
virar|nas mãos|peq
apertar||peq
limpar|com a manga|peq
equilibrar|na palma da mão|mini
devolver|ao lugar|peq
soprar a poeira de||peq
tocar||fixo nat peq
apoiar a mão em||fixo
empurrar||abr peq
contornar||fixo nat
olhar para||fixo nat peq ser
observar||fixo nat ser
sentar em||sent
atravessar||pass
subir em||sub
abrir||abr
fechar||abr
pisar em||pis
afastar|do caminho|nat peq
colher||col
seguir com os olhos||ser
espantar|com um gesto|ser
medir|com os olhos|fixo nat
bater de leve em||fixo
passar os dedos por||fixo nat
encostar o ombro em||fixo
ajeitar||peq fixo
arrastar||peq
erguer|contra a luz|peq
cheirar||com veg
esconder|atrás das costas|mini
sacudir||peq tec
dobrar|com cuidado|dobra
desenrolar||pap
recolher|do chão|peq
chutar|para longe|peq
endireitar||peq fixo
contar||ser
estudar||fixo nat peq ser
tatear||fixo
seguir||pass
espiar por trás de||fixo
agachar perto de||nat fixo peq
esperar perto de||fixo nat
ficar olhando para||fixo nat ser peq
aproximar-se de||fixo nat ser
afastar-se de||fixo nat ser
alisar||tec pap
cutucar|com o pé|peq nat
segurar com força||peq
rodear||fixo nat
encarar||fixo nat ser
farejar||com veg
bater a poeira de||tec peq
procurar algo em||fixo abr
espalhar|pelo chão|mini
arrumar||peq fixo
`;
  var VERBOS = VERBOS_TXT.trim().split("\n").map((l) => {
    const [v, resto, cl] = l.split("|");
    const se = /^se /.test(v) || /-se\b/.test(v);
    const partes = v.replace(/^se /, "").replace("-se", "").split(" ");
    return { inf: partes[0], meio: partes.slice(1).join(" "), resto, cl: cl.split(" "), se };
  });
  var GESTOS_TXT = `
respirar fundo
parar no meio do caminho
inclinar a cabeça
cruzar os braços
erguer uma sobrancelha
coçar a nuca
apertar os olhos
morder o lábio
enfiar as mãos nos bolsos
estalar os dedos
esfregar as mãos
ajeitar a gola
bocejar sem cerimônia
endireitar as costas
olhar por cima do ombro
balançar a cabeça
segurar o riso
fechar os olhos por um instante
soltar o ar devagar
dar de ombros
passar a mão no cabelo
puxar a manga da camisa
tamborilar os dedos no joelho
desviar o olhar
encolher os ombros
apertar os punhos
espreguiçar até estalar as costas
torcer o nariz
piscar devagar
franzir a testa
levantar o queixo
abaixar a cabeça
sentar sobre os calcanhares
cutucar a bochecha com o dedo
assobiar baixinho
prender a respiração
mexer os dedos dos pés
fazer uma careta
sorrir de canto
olhar para os próprios pés
coçar o queixo
fazer uma pausa
contar nos dedos
esticar o pescoço
se balançar nos calcanhares
pigarrear
bater o pé no chão
olhar para o teto
fechar a cara
abrir um meio sorriso
apoiar o queixo na mão
`;
  var GESTOS = GESTOS_TXT.trim().split("\n").map((l) => {
    const p = l.split(" ");
    return { inf: p[0], resto: p.slice(1).join(" ") };
  });
  var AMBIENTE_TXT = `
balançar|bambu cerejeira lanterna de mão fita galho fino capim alto samambaia sino rachado
ranger|porta de correr assoalho viga do teto portão degrau ponte de madeira escada banco de madeira
estalar|bambu galho fino assoalho viga do teto tronco caído
brilhar|lago poça vitrine letreiro poste lanterna de pedra janela vela
tremer|vela lanterna de mão flor branca folha seca libélula
cair|folha seca pétala galho fino pena de corvo
cantar|cigarra pardal sapo
passar|libélula corvo pardal gato de rua
pingar|teia de aranha samambaia toldo telhado
zumbir|vespa máquina de bebidas letreiro
piscar|semáforo letreiro lanterna de papel máquina de bebidas lamparina
oscilar|lanterna de papel lamparina cortina de contas bandeirinha toldo
farfalhar|cerejeira azaleia samambaia capim alto bambu
correr|esquilo gato de rua
sumir|libélula esquilo vespa corvo
escorregar|gota de chuva pétala folha seca
se mover|sombra cortina de contas trepadeira
cheirar|ameixeira azaleia flor branca incenso apagado
pousar|pardal libélula corvo vespa
`;
  var AMBIENTE = AMBIENTE_TXT.trim().split("\n").map((l) => {
    const [v, quem] = l.split("|");
    return { inf: v, quem };
  });
  var SONS = [
    { s: "rangido", g: "m", fontes: ["porta de correr", "assoalho", "portão", "degrau", "ponte de madeira", "escada", "viga do teto", "banco de madeira"] },
    { s: "estalo", g: "m", fontes: ["bambu", "galho fino", "assoalho", "tronco caído", "viga do teto"] },
    { s: "eco", g: "m", fontes: ["corredor", "ginásio", "altar", "parede", "escada"] },
    { s: "zumbido", g: "m", fontes: ["letreiro", "poste", "cigarra"] },
    { s: "canto", g: "m", fontes: ["cigarra", "pardal", "sapo"] },
    { s: "murmúrio", g: "m", fontes: ["riacho", "lago", "bambu"] },
    { s: "batida", g: "f", fontes: ["porta de correr", "portão", "janela", "sino rachado"] },
    { s: "gotejar", g: "m", fontes: ["viga do teto", "parede", "telhado", "trilho enferrujado"] },
    { s: "farfalhar", g: "m", fontes: ["bambu", "samambaia", "capim alto", "folha seca", "cerejeira"] },
    { s: "grasnado", g: "m", fontes: ["corvo"] }
  ];
  var CHEIROS = ["incenso", "chá verde", "madeira encerada", "papel velho", "terra molhada", "musgo", "mofo", "cinza fria", "resina", "folha úmida", "ferrugem", "óleo de máquina", "asfalto molhado", "caldo quente", "grama cortada", "poeira", "suor", "sabão", "chuva", "fumaça", "flor de cerejeira", "arroz cozido", "tinta fresca", "pedra molhada"];
  var CHEIRO_AMB = { casa: ["incenso", "chá verde", "madeira encerada", "papel velho", "arroz cozido", "sabão"], jardim: ["terra molhada", "musgo", "flor de cerejeira", "pedra molhada", "folha úmida"], ruina: ["mofo", "cinza fria", "ferrugem", "poeira", "pedra molhada"], mato: ["resina", "folha úmida", "terra molhada", "musgo"], escola: ["papel velho", "suor", "tinta fresca", "poeira", "sabão"], rua: ["asfalto molhado", "caldo quente", "fumaça", "óleo de máquina", "chuva"], campo: ["grama cortada", "poeira", "suor", "terra molhada"] };
  var LUZES = [
    { s: "luz", g: "f" },
    { s: "claridade", g: "f" },
    { s: "sombra", g: "f" },
    { s: "reflexo", g: "m" },
    { s: "brilho", g: "m" },
    { s: "penumbra", g: "f" }
  ];
  var ONDE_DENTRO = ["perto da cozinha", "atrás do biombo", "no quarto vizinho", "no fim do corredor", "no corredor ao lado", "atrás de uma porta", "em algum quarto", "no andar de cima", "perto da entrada", "num canto escuro", "do outro lado da parede", "a poucos passos", "no fundo da sala"];
  var ONDE_FORA = ["perto do portão", "no alto das árvores", "do lado de lá", "por trás das pedras", "no caminho de volta", "lá fora", "do outro lado", "mais adiante", "logo atrás", "bem longe", "perto do muro", "entre as árvores", "a poucos passos", "acima da cabeça dele"];
  var SUB_TEMPO = ["Quando a água ferveu", "Depois que o mensageiro saiu", "Assim que o sol bateu na parede", "Antes que alguém chamasse", "Logo depois do almoço", "Quando o vento parou", "Mal o barulho acabou", "Enquanto ninguém olhava", "Assim que a porta se fechou", "Quando o sino tocou pela segunda vez", "Depois que os passos sumiram", "Antes que o chá esfriasse", "Logo que a luz mudou", "Assim que ficou sozinho", "Quando ninguém mais olhava", "Depois de um tempo", "Sem que ninguém pedisse", "Antes de responder", "Quando a conversa acabou", "Depois do último gole de chá"];
  var ESTADOS = ["com a impressão de estar sendo observado", "mais cansado do que admitia", "com fome de repente", "contando os próprios passos", "com uma pergunta presa na boca", "esquecido do tempo", "parado no meio do caminho", "com a cabeça longe", "sem saber o que fazer com as mãos", "esperando que alguém dissesse alguma coisa", "meio sem jeito", "quieto por um bom tempo", "olhando para o nada", "com a sensação de ter esquecido alguma coisa", "de ouvidos atentos", "com um sorriso que não explicava"];
  var QUANDO = ["Na manhã seguinte", "Dois dias depois", "Pouco antes do almoço", "Quando o sol já baixava", "Depois do jantar", "Antes que alguém acordasse", "No meio da tarde", "Com a primeira luz", "Horas mais tarde", "Ao cair da noite", "Na volta do treino", "Assim que a chuva parou", "Naquela mesma tarde", "Bem cedo", "Perto da meia-noite", "Três dias depois", "Numa manhã nublada", "Quando ninguém olhava"];
  var MODO = ["sem tirar os olhos dali", "com um cuidado quase exagerado", "só por fazer", "de leve", "devagarinho", "sem nenhuma cerimônia", "como um adulto faria", "do jeito que tinham ensinado", "com a ponta dos dedos", "sem vontade nenhuma", "devagar", "sem pressa", "com cuidado", "quase sem pensar", "com uma calma estranha", "de um jeito distraído", "sem fazer barulho", "como se fosse importante", "como quem não quer nada", "meio a contragosto", "com atenção demais", "com as duas mãos"];
  var VIDA_ANTERIOR = {
    acoes: ["pegar o ônibus das seis", "responder e-mails que ninguém lia", "esquentar a marmita no micro-ondas", "contar moedas para o café", "olhar o relógio a cada cinco minutos", "dormir com o celular na mão", "subir quatro andares de escada", "pagar boletos no último dia", "fingir que entendia as reuniões", "ouvir o vizinho tocar violão", "comer macarrão instantâneo", "perder o último trem", "decorar senhas que mudavam todo mês", "fazer hora extra sem receber", "esperar o elevador que nunca chegava", "dividir o aluguel com um desconhecido", "cozinhar arroz demais", "assistir séries até de madrugada", "esquecer o guarda-chuva no ônibus", "treinar discursos que nunca fazia", "regar uma planta que secou mesmo assim", "pedir desculpas por coisas que não fez", "comprar café na mesma esquina", "ler mangá escondido no banheiro do escritório", "contar os dias até as férias", "ligar para a mãe aos domingos"],
    quando: ["toda segunda-feira", "no fim do mês", "depois do expediente", "quase todo dia", "nas noites de chuva", "aos domingos", "antes de tudo isso", "naquela outra cidade", "nos invernos mais longos", "quando ainda tinha trinta anos", "nas semanas de fechamento", "no último ano daquela vida", "sem que ninguém notasse"]
  };
  var ASSUNTOS = {
    cla: [
      ["m", "conselho", ["quer um herdeiro obediente", "se reúne de novo amanhã", "decide tudo sem perguntar a ninguém", "tem medo do que esse garoto pode virar", "não perdoa erro nenhum", "conta cada passo do herdeiro"]],
      ["f", "tradição", ["pesa mais do que as pessoas", "não muda só porque alguém quer", "serve para proteger os velhos", "tem regra para tudo, até para rir"]],
      ["m", "nome Gojo", ["abre portas e cria inimigos", "pesa nas costas de uma criança", "vale mais do que uma vida inteira de trabalho", "chega antes da pessoa em qualquer lugar"]],
      ["f", "herança", ["vem cheia de regras", "não é um presente", "tem dono desde antes do nascimento"]],
      ["f", "cerimônia do mês que vem", ["vai encher a mansão de visitas", "exige roupa nova e sorriso falso", "serve para mostrar o herdeiro como troféu"]],
      ["m", "mapa da propriedade", ["tem salas que ninguém usa", "mostra uma porta que não existe mais", "foi desenhado por alguém com medo"]],
      ["m", "ancião Kiyoshi", ["sorri demais para quem não confia em ninguém", "faz perguntas que já sabe responder", "anda pelos corredores à noite"]]
    ],
    poder: [
      ["m", "Infinito", ["ainda falha com o cansaço", "para tudo, menos a fome", "precisa de mais controle", "ficou mais estável esta semana", "treme quando a concentração escapa"]],
      ["f", "energia", ["acaba mais rápido do que devia", "responde melhor de manhã", "escapa com a raiva", "cresce um pouco a cada dia"]],
      ["m", "treino", ["vai ser mais pesado amanhã", "não termina antes do pôr do sol", "rendeu mais do que ontem", "cobra cada minuto de preguiça"]],
      ["f", "técnica nova", ["ainda está crua", "cobra um preço alto", "precisa de um nome melhor", "funciona uma vez em cada três"]],
      ["f", "concentração", ["some quando o estômago ronca", "melhora depois do chá", "é metade da técnica"]],
      ["m", "corpo de criança", ["cansa antes da cabeça", "não alcança a prateleira de cima", "cresce mais devagar do que a energia"]],
      ["m", "Azul", ["puxa coisas demais ao mesmo tempo", "dobra o espaço por um segundo", "ainda não obedece direito"]]
    ],
    perigo: [
      ["f", "maldição do templo", ["deixou marcas que não somem", "não estava sozinha", "apareceu de novo perto da cidade", "era mais velha do que parecia"]],
      ["m", "homem daquela noite", ["não usa energia nenhuma", "conhece os caminhos da mansão", "trabalha por dinheiro", "não tem pressa"]],
      ["m", "contrato", ["tem o nome do herdeiro", "ainda está valendo", "paga mais do que qualquer um recusaria"]],
      ["m", "ferimento", ["vai deixar cicatriz", "abre de novo com qualquer esforço", "fechou mais rápido do que devia"]],
      ["f", "sombra no corredor", ["passou duas vezes esta semana", "some quando alguém acende a luz", "não tem dono conhecido"]],
      ["m", "cheiro de queimado", ["veio do depósito", "não tinha explicação", "ainda estava no ar de manhã"]],
      ["m", "túnel velho", ["guarda alguma coisa lá no fundo", "engole o som dos passos", "não aparece em mapa nenhum"]]
    ],
    futuro: [
      ["m", "plano", ["precisa de mais gente", "começa pequeno", "não cabe dentro deste clã", "depende de um pouco de sorte"]],
      ["f", "fenda no ar", ["apareceu de novo", "leva para algum outro lugar", "não devia existir", "fica maior a cada noite"]],
      ["m", "mundo lá fora", ["é bem maior do que este clã", "não espera ninguém crescer", "tem gente esperando ajuda"]],
      ["f", "outra vida", ["parece cada vez mais distante", "ensinou a desconfiar de chefes", "deixou algumas manias"]],
      ["m", "primeiro aliado", ["ainda não apareceu", "vai precisar de coragem", "talvez já esteja por perto"]],
      ["m", "futuro", ["não está escrito em lugar nenhum", "depende do que for feito agora", "chega mais rápido do que parece"]]
    ],
    amizade: [
      ["m", "doce que sobrou", ["sumiu da cozinha", "estava ótimo", "tem dono, e o dono não divide"]],
      ["f", "conversa de ontem", ["ficou rondando a cabeça", "não precisava ter acabado daquele jeito", "mudou alguma coisa entre eles"]],
      ["m", "dia de folga", ["acabou rápido demais", "virou treino escondido", "ainda não foi aprovado por ninguém"]],
      ["f", "promessa", ["continua de pé", "vale mais do que qualquer regra", "foi feita meio de brincadeira"]],
      ["m", "gato da cozinha", ["come melhor do que os serventes", "some sempre na hora do banho", "escolheu um dono e não foi o herdeiro"]],
      ["f", "aposta de ontem", ["ainda não foi paga", "foi meio injusta", "envolvia três doces e um segredo"]],
      ["f", "chuva", ["não para desde cedo", "deixou o pátio cheio de poças", "atrasou o treino da tarde"]]
    ]
  };
  var VOZ = {
    debochado: { ab: ["Ei", "Olha só", "Ah, qual é", "Relaxa", "Hmm", "Espera", "Fala sério", "Nossa"], fe: ["né?", "Fácil.", "Juro.", "Ou quase isso.", "Confia.", "Pode rir."] },
    severo: { ab: ["Escute", "Concentre-se", "De novo", "Atenção", "Chega"], fe: ["Sem desculpas.", "Entendido?", "Agora.", "Mais uma vez."] },
    seco: { ab: ["Tá", "Certo", "Hum", "Olha", "Bom"], fe: ["Só isso.", "Pronto.", "Tanto faz.", "Vai por mim."] },
    formal: { ab: ["Jovem mestre", "Com todo o respeito", "Senhor", "Perdoe a franqueza"], fe: ["O clã espera isso do senhor.", "É a tradição.", "Pense nisso."] },
    calmo: { ab: ["Satoru", "Pense bem", "Veja", "Escute"], fe: ["Não precisa responder agora.", "Você sabe disso.", "Eu espero."] },
    frio: { ab: ["Garoto", "Olha aqui", "Escuta"], fe: ["Nada pessoal.", "É só trabalho.", "Não vai doer muito."] }
  };
  var PREFIXOS = {
    comentar: ["Fique sabendo que", "Pelo que eu sei,", "Desconfio que", "Tenho a impressão de que", "A verdade é que", "Ouvi dizer que", "Acho que", "Pra mim,", "O problema é que", "Ninguém fala, mas", "Pelo que eu vi,", "Se quer saber,", "Não sei você, mas pra mim", "Uma coisa é certa:", "Pode anotar:", "Pelo jeito,", "Dizem por aí que", "Do meu ponto de vista,"],
    perguntar: ["Você já percebeu que", "Alguém te avisou que", "Será mesmo que", "Você sabia que", "Então é verdade que", "Você acha que", "Será que", "É verdade que", "Desde quando", "Quem disse que", "É impressão minha ou", "Alguém já te contou que", "Então é sério que", "Você reparou que", "Por acaso você sabia que"],
    provocar: ["Vai me dizer que", "Todo mundo já sabe que", "Engraçado como", "Logo você vem me dizer que", "Até as paredes sabem que", "Você é o último a perceber que"],
    avisar: ["Anote aí:", "Melhor saber logo:", "Não diga que não avisei:", "Lembre-se de que", "Cuidado:", "Não esqueça que", "Preste atenção, porque", "Fique de olho:", "Guarde isso:", "Escute bem:", "Antes que reclame, saiba que", "Só para constar:"],
    responder: ["Pode até ser. Só lembro que", "Concordo. Também acho que", "Bom, pra mim", "Engraçado você falar isso, porque", "Sei lá. Pelo menos", "Talvez. Mas", "Não sei. Só sei que", "É. E", "Pode ser. O que me preocupa é que", "Duvido. Pra mim,", "Também acho. E", "Nem tanto. Mas", "Faz sentido. Ainda assim,", "Hum. Mesmo assim,", "Verdade. Só que"]
  };
  var PECAS = {
    abA: ["Com uma pontada de curiosidade", "Sem pedir licença", "Ainda meio tonto", "Quase sem fôlego", "Com a desculpa de descansar", "Para passar o tempo", "Sem saber bem por quê", "Sem dizer nada", "Por um momento", "Distraído", "De repente", "Ainda pensativo", "Mais uma vez", "Por fim", "Só então", "Sem pressa", "Num impulso", "Quase rindo", "Com o rosto sério", "Meio sonolento", "De costas para a porta", "Ainda de pé", "Sem olhar para ninguém", "Do nada", "Por teimosia", "Por puro tédio", "Com algum esforço"],
    fic: ["à espera de uma resposta", "mordendo a bochecha", "com o coração aos pulos", "como quem decora um lugar", "esperando", "parado ali", "olhando o nada", "quieto por um tempo", "um instante sem se mexer", "de braços cruzados", "com a testa franzida", "em silêncio", "meio perdido", "de olhos fechados", "com a respiração presa", "escutando", "imóvel", "sem graça", "pensativo", "atento a qualquer barulho"],
    cq: ["procura uma resposta", "confere se ainda existe", "mede o tamanho do mundo", "não tem outra coisa a fazer", "guarda um segredo", "espera um sinal", "reaprende a usar as mãos", "pede desculpas a alguém", "faz isso pela primeira vez", "tenta lembrar um nome", "esconde o que sente", "treina para uma prova"],
    mas: ["ele parou", "a vontade passou", "ele esqueceu o que fazia", "ele mudou de ideia", "a coragem sumiu", "achou melhor não", "o momento passou", "riu da própria ideia", "ficou só na intenção", "deixou para depois"],
    esp: ["ficou um tempo ali", "deixou o tempo passar", "esperou que algo acontecesse", "contou até dez em silêncio", "respirou até a vontade passar", "deixou os pensamentos correrem", "escutou o próprio coração", "tentou não pensar em nada", "quase cochilou", "mediu as próprias forças"],
    cab: ["longe dali", "numa outra vida", "no que tinha ouvido de manhã", "em perguntas sem resposta", "num rosto que já nem lembrava direito", "num prédio cinzento de outra cidade", "no barulho de um trem", "em contas que não fechavam", "no cheiro de café requentado", "numa música que não existia mais ali"],
    porMomento: ["Por um longo momento", "Durante um tempo", "Por alguns segundos", "Enquanto durou", "Por um instante comprido", "Pelo tempo de uma respiração"],
    comoSe: ["como se o mundo pudesse esperar", "como se tivesse todo o tempo", "como se fosse importante", "como se ninguém o visse", "como se aquilo fosse um ritual", "como se o resto não existisse", "como se tivesse feito isso a vida toda", "como se alguém fosse cobrar depois"],
    resto: ["deixou o resto para depois", "esqueceu o que ia fazer", "não pensou em mais nada", "achou que bastava", "deu o assunto por encerrado", "fingiu que era normal", "se deu por satisfeito"],
    sfim: ["e logo sumia", "quase sem querer", "sem pressa nenhuma", "como um aviso", "e depois mais nada", "aos pedaços", "de vez em quando", "num ritmo preguiçoso", "e voltava", "cada vez mais longe"],
    resp: ["respondia", "se misturava a isso", "vinha junto", "ficava por cima", "cobria tudo", "chegava atrasado", "fazia coro"],
    chfim: ["dava vontade de espirrar", "trazia lembranças que não eram dele", "deixava o ar mais pesado", "grudava na roupa", "enchia o espaço", "vinha e ia com o vento", "era a primeira coisa que se notava", "parecia mais forte perto do chão", "lembrava outra época", "subia devagar", "ficava no fundo da garganta", "não deixava ninguém esquecer onde estava"],
    lfim: ["tremia de leve", "se espalhava pelo chão", "mudava a cada minuto", "deixava tudo mais quieto", "mal chegava até o canto", "desenhava riscos compridos", "parecia mais velha do que o lugar", "escorregava pelas paredes"],
    lmud: ["mudou de lugar", "ficou mais fraca", "tremeu um pouco", "se apagou por um segundo", "voltou mais forte"],
    amfim: ["ninguém parecia notar", "era o único movimento", "o resto ficava parado", "o mundo seguia sem pressa", "parecia que ia durar para sempre", "ninguém se importava"],
    dfim: ["tinha um arranhão comprido de um lado", "era bonito de um jeito triste", "parecia ter visto muita coisa", "tinha marcas de mãos pequenas", "estava ali havia anos", "ocupava metade da vista", "chamava a atenção sem motivo", "parecia esperar alguma coisa", "guardava marcas de outras épocas", "tinha um ar de coisa esquecida", "parecia menor de perto", "carregava a poeira de muitos invernos"],
    lfim2: ["mal chegava ao chão", "pintava tudo de outra cor", "parecia mais fraca do que antes", "se movia com o vento", "deixava as sombras compridas"],
    det: ["sem pressa", "teimosamente", "como sempre", "num ritmo que dava sono", "de tempos em tempos", "sem razão aparente"],
    par: ["uma lembrança", "um aviso", "uma casa antiga", "o começo de alguma coisa", "um sonho mal lembrado", "uma pergunta"],
    pdir: ["pensou ele", "ele pensou", "disse a si mesmo", "repetiu por dentro", "concluiu sem vontade", "admitiu, a contragosto", "lembrou de repente"],
    aval: ["Estranho", "Engraçado", "Injusto", "Curioso", "Ridículo", "Absurdo", "Previsível", "Triste"],
    nin: ["parecia se importar", "dizia nada", "fazia nada a respeito", "achava isso estranho", "tocava no assunto", "perguntava o porquê"],
    quaseRiu: ["quase riu de si mesmo", "sentiu uma saudade boba", "balançou a cabeça", "não soube se ria ou não", "achou tudo muito longe", "sentiu falta de coisas pequenas"],
    sentimento: ["cansaço", "pressa", "saudade", "raiva", "curiosidade", "vergonha", "teimosia", "inveja", "alívio"],
    corpo: ["o peito apertado", "as mãos frias", "um nó na garganta", "o estômago revirar", "os ombros pesados", "a nuca arrepiar", "o rosto esquentar", "as pernas fracas"],
    adulto: ["teria resolvido isso com uma planilha", "teria fingido que não era com ele", "teria pedido demissão", "teria ligado para alguém", "teria dormido sobre o assunto", "teria pedido uma pizza e esquecido"],
    talvezFim: ["Talvez fosse só o sono falando, ou o cansaço de um dia comprido demais.", "Era cedo para saber, e ninguém naquela casa ia responder por ele.", "Ninguém ia confirmar, e perguntar seria pior.", "Melhor não pensar muito, pelo menos até o dia seguinte.", "Ou talvez fosse só vontade de que fosse assim."],
    conseguiu: ["não adiantou", "durou pouco", "foi inútil", "a ideia voltou", "não conseguiu"]
  };
  var art = (n, pl, def = true) => def ? n.g === "f" ? pl ? "as" : "a" : pl ? "os" : "o" : n.g === "f" ? pl ? "umas" : "uma" : pl ? "uns" : "um";
  function contrair3(t) {
    return t.replace(/\b([Ee])m (o|a|os|as|um|uma)\b/g, (m, e, a) => ({ o: "no", a: "na", os: "nos", as: "nas", um: "num", uma: "numa" })[a].replace(/^n/, e === "E" ? "N" : "n")).replace(/\b([Dd])e (o|a|os|as)\b/g, (m, d, a) => d + a).replace(/\b([Pp])or (o|a|os|as)\b/g, (m, p, a) => (p === "P" ? "Pel" : "pel") + a).replace(/(^|[^\p{L}])a (o|os)\b/gu, "$1a$2").replace(/(^|[^\p{L}])a a\b/gu, "$1à").replace(/(^|[^\p{L}])a as\b/gu, "$1às");
  }
  var PEGA = /* @__PURE__ */ new Set(["pegar", "segurar", "guardar", "apertar", "recolher", "esconder", "erguer", "girar", "equilibrar", "virar", "arrastar", "sacudir"]);
  var SOLTA = /* @__PURE__ */ new Set(["largar", "devolver", "espalhar", "chutar"]);
  var POSSE2 = { donos: null, quem: null };
  function definirPosse(donos, quem) {
    POSSE2.donos = donos;
    POSSE2.quem = quem;
  }
  function criarProsa(rnd, escolher2) {
    const um = (l, k) => escolher2(l, k);
    const chance = (p) => rnd() < p;
    const nomesDe = (amb, cls) => NOMES.filter((n) => (n.amb.includes("*") || amb.some((a) => n.amb.includes(a))) && (!cls || cls.some((c) => n.cl.includes(c))));
    const achar = (s) => NOMES.find((n) => n.s === s);
    function sn(n, { def = true, pl = false, adj = 0.35 } = {}) {
      let t = `${art(n, pl, def)} ${pl ? n.p : n.s}`;
      if (chance(adj)) {
        const as = ADJETIVOS.filter((a) => a.cl.some((c) => n.cl.includes(c)) && ![a.m, a.f].some((x) => (" " + n.s + " " + n.p + " ").includes(" " + x.split(" ")[0].slice(0, -1))));
        if (as.length) t += " " + concordar2(um(as, "adj"), n.g, pl);
      }
      return t;
    }
    function vp(amb, tempo = "pp", classes = null, props = null) {
      for (let k = 0; k < 10; k++) {
        const v = um(VERBOS, "vb" + tempo);
        const cand = nomesDe(amb, v.cl).filter((n2) => !classes || classes.some((c) => n2.cl.includes(c)));
        if (!cand.length) continue;
        const donos = POSSE2.donos, quem = POSSE2.quem;
        if (donos && quem) {
          for (let i = cand.length - 1; i >= 0; i--) if (donos[cand[i].s] && donos[cand[i].s] !== quem) cand.splice(i, 1);
          if (!cand.length) continue;
        }
        const daCena = props ? cand.filter((n2) => props.includes(n2.s)) : [];
        if (props && !daCena.length && k < 6) continue;
        const n = daCena.length && chance(0.8) ? um(daCena, "prop") : um(cand, "obj" + v.inf);
        const pl = n.cl.includes("peq") ? chance(0.15) : chance(0.1);
        const obj = sn(n, { def: chance(0.75), pl });
        const verbo = conj(v.inf, tempo) + (v.meio ? " " + v.meio : "");
        if (donos && quem) {
          if (PEGA.has(v.inf)) donos[n.s] = quem;
          else if (SOLTA.has(v.inf)) delete donos[n.s];
        }
        return { texto: `${v.se ? "se " : ""}${verbo} ${obj}${v.resto ? " " + v.resto : ""}`, nome: n, verbo: v.inf };
      }
      return null;
    }
    function gesto(tempo = "pp") {
      const g = um(GESTOS, "gesto" + tempo);
      return `${conj(g.inf, tempo)} ${g.resto}`.trim();
    }
    function ambiente(amb, tempo = "pp") {
      for (let k = 0; k < 8; k++) {
        const a = um(AMBIENTE, "amb" + tempo);
        const cand = nomesDe(amb).filter((n2) => a.quem.includes(n2.s));
        if (!cand.length) continue;
        const n = um(cand, "ambn" + a.inf);
        const pl = chance(0.3);
        const t = tempo === "pp" ? pl ? "ppl" : "pp" : pl ? "impl" : "imp";
        const extra = chance(0.4) ? " " + um(onde(amb), "onde") : "";
        return `${sn(n, { pl, adj: 0.25 })} ${conj(a.inf, t)}${extra}`;
      }
      return null;
    }
    function som(amb) {
      for (let k = 0; k < 8; k++) {
        const s = um(SONS, "som");
        const fontes = nomesDe(amb).filter((n) => s.fontes.includes(n.s));
        if (!fontes.length) continue;
        const f = um(fontes, "somf" + s.s);
        const pl = chance(0.3);
        return `${s.g === "f" ? "a" : "o"} ${s.s} de ${art(f, pl)} ${pl ? f.p : f.s}`;
      }
      return null;
    }
    function cheiro(amb) {
      const base2 = amb.flatMap((a2) => CHEIRO_AMB[a2] || []);
      const l = base2.length ? base2 : CHEIROS;
      const a = um(l, "ch");
      let b = um(l, "ch");
      if (b === a) b = um(CHEIROS, "ch2");
      return chance(0.5) ? `cheiro de ${a}` : `cheiro de ${a} e ${b}`;
    }
    function luz(amb) {
      const l = um(LUZES, "luz");
      const fontes = nomesDe(amb, ["ilum", "luz", "agua"]);
      const f = fontes.length ? um(fontes, "luzf" + l.s) : null;
      return f ? `${l.g === "f" ? "a" : "o"} ${l.s} ${f.cl.includes("luz") ? "de" : "sobre"} ${art(f, false)} ${f.s}` : null;
    }
    function descrever3(amb, ctx) {
      const s = som(amb), c = cheiro(amb), l = luz(amb), a = ambiente(amb, "imp"), a2 = ambiente(amb, "pp");
      const moldes = [
        () => s && `Dava para ouvir ${s} ${um(onde(amb), "onde")}.`,
        () => s && a && l && `${cap1(s)} vinha ${um(onde(amb), "onde")}; ${a}, e ${l} ${um(PECAS.lfim2, "lfim2")}.`,
        () => a && `Tudo parecia parado, a não ser por um detalhe: ${a} ${um(onde(amb), "onde")}, ${um(PECAS.det, "det")}.`,
        () => c && s && `O ${c} se misturava ${contrair3("a " + s)}, e por um instante aquilo pareceu ${um(PECAS.par, "par")}.`,
        () => s && `${cap1(s)} chegava de longe, ${um(PECAS.sfim, "sfim")}.`,
        () => s && a && `Em algum lugar, ${a}, e ${s} ${um(PECAS.resp, "resp")}.`,
        () => `Havia no ar um ${c}.`,
        () => `O ${c} ${um(PECAS.chfim, "chfim")}.`,
        () => l && `${cap1(l)} ${um(PECAS.lfim, "lfim")}.`,
        () => a && `${cap1(a)}.`,
        () => a2 && l && `${cap1(a2)}, e ${l} ${um(PECAS.lmud, "lmud")}.`,
        () => a && `Lá fora, ${a}; ${um(PECAS.amfim, "amfim")}.`,
        () => {
          const n = um(nomesDe(amb, ["fixo", "nat"]), "desc");
          return n && `${cap1(sn(n, { adj: 1 }))} ${um(PECAS.dfim, "dfim")}.`;
        }
      ];
      return tentarMoldes(moldes, "desc", ctx);
    }
    function agir(S, amb, ctx, opts = {}) {
      const pr = ctx?.props;
      const v1 = vp(amb, "pp", opts.classes, pr), v2 = vp(amb, "pp", opts.classes, pr), g = vp(amb, "ger", opts.classes, pr);
      const ge = gesto("pp"), geG = gesto("ger");
      const a = ambiente(amb, "imp"), a2 = ambiente(amb, "pp");
      const su = S || "ele";
      const moldes = [
        () => v1 && `${cap1(su)} ${v1.texto}.`,
        () => v1 && `${cap1(su)} ${v1.texto} ${um(MODO, "modo")}.`,
        () => v1 && v2 && v1.nome !== v2.nome && `${cap1(su)} ${v1.texto} e depois ${v2.texto}.`,
        () => v1 && g && v1.nome !== g.nome && `${cap1(su)} ${v1.texto}, ${g.texto}.`,
        () => v1 && a && `Enquanto ${a}, ${su} ${v1.texto}.`,
        () => v1 && a2 && `Quando ${su} ${v1.texto}, ${a2}.`,
        () => v1 && `${um(PECAS.abA, "abA")}, ${su} ${v1.texto}.`,
        () => v1 && `${cap1(su)} ${ge}, ${v1.texto} e ficou ${um(PECAS.fic, "fic")}.`,
        () => v1 && a2 && `${cap1(su)} ia ${infDe(v1)}, mas ${a2}; ${um(["desistiu", "mudou de ideia", "esqueceu o que fazia", "deixou para depois", "achou melhor não", "ficou só na intenção", "riu da própria ideia"], "mas2")}.`,
        () => g && `${cap1(geG)}, ${su} ${um(PECAS.esp, "esp")}.`,
        () => v1 && `${cap1(su)} ${v1.texto} como quem ${um(PECAS.cq, "cq")}.`,
        () => `${cap1(su)} ${ge}.`,
        () => `${um(["Ele esperou.", "Nada aconteceu.", "Silêncio.", "Ninguém veio.", "Só isso.", "Ainda não.", "Quase.", "Bom.", "Pronto.", "Paciência."], "curto")}`,
        () => `${cap1(su)} ${um(["riu", "suspirou", "esperou", "parou", "piscou", "hesitou", "se calou", "desistiu", "insistiu", "recomeçou"], "curto2")}.`,
        () => v1 && g && a && v1.nome !== g.nome && `${um(SUB_TEMPO, "sub")}, ${su} ${v1.texto}, ${g.texto}, e por um momento ${a}.`,
        () => v1 && a2 && `${cap1(su)} ${v1.texto} e ficou ${um(ESTADOS, "est")}, enquanto ${a2.replace(/^(\S+ \S+)/, "$1")} ${um(onde(amb), "onde")}.`,
        () => v1 && v2 && g && v1.nome !== v2.nome && `${cap1(su)} ${v1.texto}, depois ${v2.texto} e, ${g.texto}, ficou ${um(ESTADOS, "est")}.`,
        () => v1 && `${cap1(su)} ${v1.texto}, mas a cabeça estava em outro lugar, ${um(PECAS.cab, "cab")}.`,
        () => v1 && a && `${um(PECAS.porMomento, "pm")}, ${a}, e ${su} só ${v1.texto} ${um(MODO, "modo")}, ${um(PECAS.comoSe, "cs")}.`,
        () => g && v1 && g.nome !== v1.nome && `${cap1(g.texto)}, ${su} ${v1.texto} e ${um(PECAS.resto, "resto")}.`
      ];
      return tentarMoldes(moldes, "agir", ctx, opts.semMolde);
    }
    const infDe = (v) => v.texto.replace(/^(se )?(\S+)/, (m, se, verbo) => (se || "") + (VERBOS.find((x) => conj(x.inf, "pp") === verbo)?.inf || verbo));
    function pensar(S, tema, ctx) {
      const as = ASSUNTOS[tema] || ASSUNTOS.futuro;
      const [g, n, preds] = ctx?.topico && (ASSUNTOS[ctx.topico[0]] || []).find((x) => x[1] === ctx.topico[1]) || um(as, "ass" + tema);
      const o = `${g === "f" ? "a" : "o"} ${n}`;
      const pr = um(preds, "pred" + n);
      const va = um(VIDA_ANTERIOR.acoes, "va"), vq = um(VIDA_ANTERIOR.quando, "vq");
      const su = S || "ele";
      const moldes = [
        () => `${cap1(o)} ${pr}, ${um(PECAS.pdir, "pdir")}.`,
        () => `${cap1(su)} pensou ${contrair3("em " + o)} e, por um instante, esqueceu onde estava.`,
        () => `Na outra vida, ele costumava ${va} ${vq}; aqui, ${o} ${pr}.`,
        () => `Antes, a vida era ${va} ${vq}. Agora havia ${o}, e ${o} ${pr}.`,
        () => `${um(PECAS.aval, "aval")}: ${o} ${pr}, e ninguém ${um(PECAS.nin, "nin")}.`,
        () => `${cap1(su)} se perguntou por quanto tempo ainda seria assim, se ${o} ${pr}.`,
        () => `${cap1(su)} se lembrou de ${va} ${vq} e ${um(PECAS.quaseRiu, "qr")}.`,
        () => `Não era medo. Era outra coisa, mais parecida com ${um(PECAS.sentimento, "sent")}, e tinha a ver com ${o}.`,
        () => `${cap1(su)} tentou não pensar ${contrair3("em " + o)}; ${um(PECAS.conseguiu, "cons")}, porque ${o} ${pr}.`,
        () => `Talvez ${o} ${pr}. ${um(PECAS.talvezFim, "tf")}`,
        () => `${cap1(su)} sentiu ${um(PECAS.corpo, "corpo")} ao lembrar que ${o} ${pr}.`,
        () => `Quando era adulto, em outro corpo, ${su} ${um(PECAS.adulto, "adulto")}; agora tinha cinco palmos de altura e ${o} ${pr}.`
      ];
      return tentarMoldes(moldes, "pensar", ctx);
    }
    function fala(voz, tema, ctx, ato = "comentar") {
      const V = VOZ[voz] || VOZ.seco;
      const as = ASSUNTOS[tema] || ASSUNTOS.amizade;
      const top = ctx?.topico && (ASSUNTOS[ctx.topico[0]] || []).find((x) => x[1] === ctx.topico[1]);
      const [g, n, preds] = top || um(as, "fass" + tema);
      const o = `${g === "f" ? "a" : "o"} ${n}`;
      const ele = g === "f" ? "ela" : "ele";
      const pr = um(preds, "fpred" + n);
      let pr2 = um(preds, "fpred" + n);
      if (pr2 === pr) pr2 = um(preds, "fpred" + n);
      const resolvido = g === "f" ? "resolvida" : "resolvido";
      const pf = (k) => um(PREFIXOS[k], "pf" + k);
      const nucleos = {
        comentar: [() => `${cap1(o)} ${pr}.`, () => `${pf("comentar")} ${o} ${pr}.`, () => `${pf("comentar")} ${o} ${pr}.`, () => `Sabe ${o}? ${cap1(pr)}.`],
        perguntar: [() => `${pf("perguntar")} ${o} ${pr}?`, () => `${pf("perguntar")} ${o} ${pr}?`, () => `E ${o}?`, () => `O que você sabe ${contrair3("de " + o)}?`],
        provocar: [() => `${pf("provocar")} ${o} ${pr}?`.replace(/^(Todo mundo já sabe que|Engraçado como|Até as paredes sabem que|Você é o último a perceber que)(.*)\?$/, "$1$2.")],
        avisar: [() => `${pf("avisar")} ${o} ${pr}.`, () => `${pf("avisar")} ${o} ${pr}.`],
        recusar: [() => `Não. Sei que ${ele} ${pr}, mas a resposta é não.`, () => `Nem pensar. ${cap1(o)} ${pr}, e isso não muda nada.`, () => `Hoje não. ${cap1(o)} ${pr}.`, () => `Pode esquecer. ${cap1(o)} ${pr}, eu sei, e mesmo assim não.`],
        prometer: [() => `Deixa ${o} comigo.`, () => `Eu resolvo ${o}, prometo.`, () => `Até amanhã ${o} está ${resolvido}.`, () => `Pode confiar: ${o} não vai ser problema.`, () => `Prometo cuidar ${contrair3("de " + o)} antes do jantar.`],
        responder: [() => `${pf("responder")} ${ele} ${pr2}.`, () => `${pf("responder")} ${ele} ${pr2}.`, () => `${pf("responder")} ${o} ${pr2}.`]
      };
      const lst = nucleos[ato] || nucleos.comentar;
      const comAbertura = !["responder", "recusar"].includes(ato);
      const segundo = { comentar: "perguntar", perguntar: "comentar", provocar: "comentar", avisar: "comentar", responder: "perguntar", recusar: "avisar", prometer: "comentar" }[ato];
      const moldes = lst.map((f) => () => {
        let nu = f();
        if (!nu) return null;
        if (segundo && chance(0)) {
          const g2 = (nucleos[segundo] || [])[Math.floor(rnd() * (nucleos[segundo] || []).length)];
          const n2 = g2 && g2();
          if (n2 && n2 !== nu) nu = `${nu} ${n2}`;
        }
        if (ctx?.com && chance(0.3)) nu = nu.replace(/([.?!])$/, `, ${ctx.com}$1`);
        const ab = comAbertura && chance(0.4) ? um(V.ab, "ab" + voz) : "";
        let t = ab ? `${ab}, ${nu.charAt(0).toLowerCase()}${nu.slice(1)}` : nu;
        if (!/\?$/.test(t) && chance(0.25)) {
          const fe = um(V.fe, "fe" + voz);
          t = /^\p{Ll}/u.test(fe) ? t.replace(/\.$/, ", " + fe) : t + " " + fe;
        }
        return t;
      });
      return tentarMoldes(moldes, "fala" + ato, ctx, true);
    }
    function assunto(tema) {
      const [g, n] = um(ASSUNTOS[tema] || ASSUNTOS.amizade, "topico" + tema);
      return [tema in ASSUNTOS ? tema : "amizade", n, g];
    }
    function tentarMoldes(moldes, chave2, ctx, cru = false) {
      const idx = moldes.map((_, i) => i);
      for (let i = idx.length - 1; i > 0; i--) {
        const j = Math.floor(rnd() * (i + 1));
        [idx[i], idx[j]] = [idx[j], idx[i]];
      }
      for (const i of idx) {
        const t = moldes[i]();
        if (!t) continue;
        const pronto = cru ? t : contrair3(t);
        if (!ctx?.aceita || ctx.aceita(pronto)) return pronto;
      }
      return null;
    }
    return { sn, vp, gesto, ambiente, som, cheiro, luz, descrever: descrever3, agir, pensar, fala, assunto, nomesDe, achar };
  }
  function onde(amb) {
    return amb.some((a) => ["casa", "escola", "ruina"].includes(a)) ? ONDE_DENTRO : ONDE_FORA;
  }
  var cap1 = (s) => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;

  // engine/src/obra.js
  var VAZIAS2 = new Set("a o as os um uma uns umas de da do das dos em na no nas nos por pela pelo para com sem e ou mas que se como quando onde porque já não nem mais muito tão também só ainda então ele ela eles elas seu sua dele dela isso isto aquilo esse essa este esta aquele aquela era foi ser estava tinha havia é são ao aos à às num numa".split(" "));
  var FIGURANTES = {
    casa: ["uma serva", "um guarda do clã", "a velha cozinheira", "um mensageiro", "uma criada nova", "o mordomo"],
    jardim: ["o jardineiro", "uma criada", "um aprendiz de jardineiro", "uma serva apressada"],
    ruina: ["alguém", "uma figura encapuzada"],
    mato: ["um lenhador", "um caçador", "uma velha com um cesto"],
    escola: ["um aluno mais velho", "uma professora", "o zelador", "uma aluna distraída"],
    rua: ["um vendedor de rua", "uma mulher de guarda-chuva", "um ciclista", "um velho de chapéu", "um grupo de estudantes"],
    campo: ["um aprendiz", "um instrutor", "um aluno cansado"]
  };
  var AVALIACAO = ["Foi aí que alguma coisa mudou.", "O que veio depois ele ia lembrar por muito tempo.", "Então aconteceu o que ninguém esperava.", "Mais tarde, ele diria que tudo começou ali.", "Nada naquele dia indicava o que estava para acontecer.", "E, de repente, deixou de ser um dia comum."];
  var NUCLEOS = {
    treino: [
      (S, O, A, e) => [`${e(["Pela primeira vez", "No fim da tarde", "Depois de muitas tentativas", "Quase sem perceber", "Contra todas as apostas"], "nt1")}, o Infinito ${e(["aguentou", "segurou", "resistiu a"], "nt2")} ${e(["três", "cinco", "sete", "dez", "doze"], "nt3")} ${e(["respirações", "golpes de Yaga", "pedras seguidas", "contagens lentas"], "nt4")} sem ${e(["tremer", "falhar", "ceder", "piscar"], "nt5")}.`, "controle do Infinito", "mais firme"],
      (S, O, A, e) => [`${O || "Yaga"} ${e(["parou o treino no meio", "cruzou os braços", "ficou um tempo calado"], "nt6")} e, sem elogio nenhum, ${e(["mudou o exercício para um mais difícil", "mandou dobrar a distância", "tirou a venda dos olhos dele e pôs outra mais grossa"], "nt7")}.`, "nível do treino", "mais alto"]
    ],
    investigacao: [(S, O, A, e) => {
      const p = e(["um selo com o brasão de outro clã", "um pedaço de tecido escuro rasgado", "uma pegada pequena demais para um adulto", "um amuleto ainda morno", "um bilhete com uma data marcada", "uma marca de mão queimada na pedra", "um fio de energia que não se apagava"], "ni2");
      return [`${e(["Atrás do altar", "Debaixo de uma tábua solta", "No fundo de um nicho", "Entre as cinzas", "Preso numa fresta"], "ni1")}, ${S} encontrou ${p}.`, "pista", p];
    }],
    conversa: [(S, O, A, e) => [`${e(["Pela primeira vez", "No meio da conversa", "Sem querer", "Antes de ir embora", "Quase num sussurro"], "nc1")}, ${O || "ela"} ${e(["contou o que sabia sobre", "admitiu ter medo de", "prometeu ajudar com", "perguntou de verdade sobre", "mudou de opinião sobre"], "nc2")} ${A || "aquilo"}.`.replace(/\b(sobre|de|com) (o|a) /, (m, p, a) => ({ de: "d", sobre: "sobre ", com: "com " })[p] === "d" ? "d" + a + " " : m), "confiança", "maior"]],
    pausa: [(S, O, A, e) => [`Por ${e(["algumas horas", "uma tarde inteira", "um tempo que pareceu curto", "um bom pedaço do dia"], "np1")}, ${e(["ninguém lembrou que ele era herdeiro de nada", "o clã deixou de existir", "os dois foram só crianças", "nada pesou"], "np2")}.`, "paz", "breve"]],
    politica: [(S, O, A, e) => [`O conselho decidiu ${e(["dar ao herdeiro um guarda novo, o que na prática queria dizer um espião", "adiantar a cerimônia", "proibir as saídas noturnas", "que o herdeiro estudaria com um tutor escolhido pelos anciãos"], "npo")}.`, "pressão do clã", "maior"]],
    percepcao: [(S, O, A, e) => [`Os Seis Olhos mostraram ${e(["um fio de energia saindo da mansão", "uma mancha escura perto do muro norte", "um rastro que ninguém mais via"], "npe1")} , ${e(["que seguia para a cidade", "que sumia no chão", "que voltava sempre ao mesmo lugar"], "npe2")}.`, "pista", "rastro de energia"]],
    viagem: [(S, O, A, e) => [`No caminho, ${S} ${e(["percebeu que alguém seguia os seus passos", "viu a mesma silhueta duas vezes", "notou um corvo que não saía de perto"], "nv1")}, ${e(["sempre à mesma distância", "sem nunca se aproximar", "como uma sombra paciente"], "nv2")}.`, "perseguidor", "percebido"]]
  };
  var CODAS = ["Quando tudo acabou, ficou só o barulho de sempre.", "Ele guardou aquilo para pensar depois.", "O resto do dia passou devagar, como se nada tivesse acontecido.", "Era pouco, mas era alguma coisa.", "Ninguém comentou o assunto no jantar.", "Naquela noite, demorou a dormir."];
  var ITER_QUANDO = ["Nos dias seguintes", "Durante aquela semana", "Pelas manhãs", "Por quase um mês", "Naquele inverno", "Ao longo dos dias", "Por várias tardes seguidas", "Enquanto a estação mudava"];
  var ITER_FREQ = ["quase todo dia", "sempre que podia", "sem que ninguém mandasse", "até cansar", "de manhã bem cedo", "quando a casa dormia", "como um ritual"];
  var PROPP = { despertar: "situação inicial", interior: "situação inicial", treino: "qualificação (prova preparatória)", percepcao: "recepção do meio mágico", investigacao: "investigação", conversa: "mediação", pausa: "equilíbrio", politica: "proibição", segredo: "ardil do antagonista", ameaca: "dano (ameaça)", proposta: "ardil do antagonista", luta: "combate", cura: "auxílio do doador", alianca: "aliado (auxiliar)", decisao: "partida (decisão do herói)", portal: "deslocamento entre reinos", viagem: "deslocamento" };
  var TEMA_PROP2 = { meta: "futuro", determinacao: "futuro", medo: "perigo", poder: "poder", identidade: "cla", despertar: "futuro" };
  var cap3 = (s) => s.replace(/^(\s*[—"“«]?\s*)(\p{Ll})/u, (m, a, b) => a + b.toUpperCase());
  var contar = (t) => (t.match(/[\p{L}\d]+/gu) || []).length;
  function contrair4(t) {
    return t.replace(/\b(em|de|por) (o|a|os|as)\b/g, (m, p, a) => ({ em: "n", de: "d", por: "pel" }[p] + (p === "por" ? a : a)).replace(/^peloo/, "pelo")).replace(/\bpel(o|a|os|as)\b/g, "pel$1").replace(/(^|\s)a o\b/g, "$1ao").replace(/(^|\s)a os\b/g, "$1aos");
  }
  var TEMA_CENA = { politica: "cla", segredo: "cla", treino: "poder", percepcao: "poder", ameaca: "perigo", luta: "perigo", investigacao: "perigo", proposta: "futuro", alianca: "futuro", decisao: "futuro", portal: "futuro", conversa: "amizade", pausa: "amizade", cura: "amizade" };
  var ACOES = {
    treinoG: ["tentou fazer uma pedrinha parar no ar", "segurou a respiração para medir a energia", "contou até cem com o Infinito ligado", "sentiu as pernas tremerem", "esfregou os olhos cansados", "riu do próprio erro", "mudou o ângulo dos braços", "mirou num tronco do outro lado do campo", "sentou para recuperar o fôlego", "apertou os punhos até os dedos doerem", "concentrou a energia nas palmas das mãos", "respirou devagar, contando as batidas do coração", "tentou manter o Infinito ativo por mais alguns segundos", "errou o alvo por um palmo", "caiu sentado na terra", "levantou sem reclamar", "limpou o suor da testa com o antebraço", "repetiu o movimento mais uma vez", "fechou os olhos para enxergar melhor com os Seis Olhos", "sentiu a energia escapar entre os dedos", "firmou os pés no chão", "ignorou a dor nos braços"],
    treinoM: ["jogou uma pedra sem aviso", "apontou para o alvo seguinte", "anotou algo num caderninho", "mandou recomeçar com um gesto", "ficou de costas, ouvindo", "ajustou o cronômetro", "cruzou os braços", "corrigiu a postura dele com um toque no ombro", "marcou outro alvo no chão", "observou em silêncio", "contou os segundos em voz baixa", "balançou a cabeça devagar"],
    investiga: ["examinou as marcas na parede", "seguiu um rastro fraco de energia", "encontrou um talismã partido ao meio", "agachou para tocar o chão", "contou as pegadas que entravam e não saíam", "percebeu que a energia ali era antiga", "afastou uma cortina de teias", "iluminou um canto escuro", "achou um selo de papel queimado nas bordas", "notou que os pássaros evitavam aquele lugar", "encostou a mão numa coluna gelada", "reconheceu o cheiro de uma maldição recente", "abriu uma porta emperrada com o ombro", "desceu uma escada estreita", "parou diante de um altar rachado", "encontrou arranhões fundos no assoalho", "recolheu um amuleto esquecido", "olhou para cima e viu marcas no teto", "ouviu algo se mexer atrás da parede", "guardou no bolso um fragmento de osso"],
    viagem: ["pegou o atalho pelo bosque", "foi até a plataforma vazia esperar o trem", "contou as lanternas da rua", "pulou um muro baixo", "seguiu o rio por um bom tempo", "dormiu um pouco no banco de trás", "acenou para um vendedor de rua", "subiu a ladeira sem diminuir o passo", "atravessou o portão principal", "seguiu pela estrada de terra", "subiu os degraus de pedra", "desceu do carro sem esperar ninguém", "cruzou a ponte de madeira", "parou para olhar o caminho de volta"],
    defesa: ["girou o corpo e o golpe pegou só o ar", "escorregou por baixo do braço do inimigo", "usou uma pilastra como escudo", "recuou três passos de uma vez", "pulou por cima da lâmina", "se jogou atrás de uma pedra", "desviou para o lado no último instante", "rolou pelo chão e voltou de pé", "bloqueou com o antebraço", "saltou para trás", "abaixou a cabeça, e o golpe passou raspando"],
    pausa: ["dividiu um bolinho com o gato da casa", "deitou de costas para ver as nuvens", "brincou com a água do lago", "fingiu dormir para não ser chamado", "contou as rachaduras do teto", "mastigou um doce devagar", "equilibrou uma xícara na cabeça", "tomou um gole de chá", "abriu um pacote de doces", "deitou de costas no tatame", "olhou o céu pela janela", "esticou as pernas", "rabiscou alguma coisa num caderno"]
  };
  var PILOTO_JUJUTSU = [
    { titulo: "O menino que acordou duas vezes", central: "despertar", cenas: ["interior", "conversa", "percepcao", "pausa", "politica", "interior", "conversa", "investigacao", "interior"] },
    { titulo: "Seis Olhos", central: "percepcao", cenas: ["conversa", "percepcao", "treino", "interior", "pausa", "investigacao", "percepcao", "conversa", "interior"] },
    { titulo: "A distância que não acaba", central: "treino", cenas: ["viagem", "treino", "conversa", "treino", "pausa", "treino", "interior", "conversa", "treino"] },
    { titulo: "A primeira maldição", central: "luta", contra: "inimigo", cenas: ["investigacao", "viagem", "investigacao", "luta", "cura", "conversa", "interior", "pausa", "interior"] },
    { titulo: "O conselho dos anciãos", central: "politica", cenas: ["politica", "interior", "conversa", "politica", "pausa", "segredo", "interior", "conversa", "politica"] },
    { titulo: "Sombras novas", central: "alianca", com: "B2", cenas: ["viagem", "conversa", "investigacao", "conversa", "treino", "pausa", "conversa", "interior", "alianca"] },
    { titulo: "O contrato", central: "ameaca", contra: "A2", cenas: ["politica", "investigacao", "ameaca", "interior", "treino", "conversa", "pausa", "investigacao", "ameaca"] },
    { titulo: "O homem sem energia", central: "luta", contra: "A2", cenas: ["viagem", "investigacao", "luta", "interior", "luta", "cura", "interior", "conversa", "interior"] },
    { titulo: "Depois da queda", central: "cura", cenas: ["cura", "interior", "conversa", "pausa", "treino", "conversa", "interior", "treino", "conversa"] },
    { titulo: "A proposta do monge", central: "proposta", contra: "A", cenas: ["viagem", "conversa", "proposta", "interior", "conversa", "pausa", "interior", "decisao", "portal"] }
  ];
  function escreverObra(opcoes = {}) {
    const it = gerarObra(opcoes);
    let r;
    while (!(r = it.next()).done) ;
    return r.value;
  }
  function* gerarObra(opcoes = {}) {
    const U = UNIVERSOS[opcoes.universo || "jujutsu"];
    const rnd = gerador(String(opcoes.semente ?? "obra") + "|obra");
    const alvoPalavras = Math.max(1e3, Math.min(12e3, Number(opcoes.palavras) || 5e3));
    const plano = JSON.parse(JSON.stringify(opcoes.plano || PILOTO_JUJUTSU));
    const nCap = Math.max(1, Math.min(1e3, Number(opcoes.capitulos) || plano.length));
    const rndD = gerador(String(opcoes.semente ?? "obra") + "|diretor");
    const ARCO = [
      { central: "treino", titulos: ["Mais rápido que ontem", "O limite do Infinito", "Disciplina"], cenas: ["treino", "interior", "conversa", "treino", "pausa", "treino", "interior", "conversa", "treino"] },
      { central: "investigacao", titulos: ["Rastros", "O que o templo escondia", "Perguntas sem dono"], cenas: ["viagem", "investigacao", "percepcao", "investigacao", "interior", "conversa", "investigacao", "pausa", "interior"] },
      { central: "luta", contra: "inimigo", titulos: ["Noite de maldições", "Mais uma sombra", "Sem plateia"], cenas: ["investigacao", "viagem", "luta", "cura", "interior", "conversa", "pausa", "luta", "interior"] },
      { central: "conversa", titulos: ["O que não se diz", "Doces e segredos", "Uma tarde comum"], cenas: ["pausa", "conversa", "interior", "conversa", "pausa", "conversa", "interior", "conversa", "interior"] },
      { central: "politica", titulos: ["A sala dos velhos", "Herdeiro", "Peças no tabuleiro"], cenas: ["politica", "interior", "segredo", "conversa", "politica", "pausa", "interior", "conversa", "decisao"] }
    ];
    ARCO.push(
      { central: "luta", contra: "A2", titulos: ["O preço do contrato", "Sombras pagas", "A volta do assassino"], cenas: ["ameaca", "investigacao", "conversa", "luta", "cura", "interior", "conversa", "pausa", "decisao"], tipo: "dano" },
      { central: "proposta", titulos: ["Uma oferta gentil", "O monge", "Palavras doces"], cenas: ["proposta", "interior", "conversa", "segredo", "pausa", "conversa", "interior", "decisao", "treino"], tipo: "ardil" },
      { central: "alianca", com: "B2", titulos: ["Um aliado improvável", "Sombras amigas", "Dois contra o mundo"], cenas: ["viagem", "conversa", "investigacao", "alianca", "pausa", "treino", "conversa", "interior", "pausa"], tipo: "aliado" },
      { central: "portal", titulos: ["A fenda", "Outro céu", "Do outro lado"], cenas: ["percepcao", "interior", "investigacao", "portal", "interior", "conversa", "viagem", "decisao", "pausa"], tipo: "reino" }
    );
    const base2 = plano.length;
    let ultimo = [], k0 = 0;
    for (let c = base2; c < nCap; c++) {
      const k = c - base2;
      const opcoesArco = ARCO.map((a2, i) => i).filter((i) => !ultimo.includes(i) && (k % 3 === 2 ? ARCO[i].tipo === "dano" || ARCO[i].central === "luta" : true));
      const ia = opcoesArco[Math.floor(rndD() * opcoesArco.length)] ?? 0;
      ultimo = [...ultimo, ia].slice(-2);
      const a = ARCO[ia];
      a.vez = (a.vez || 0) + 1;
      const volta = a.vez - 1;
      const cenas2 = [...a.cenas];
      for (let i = cenas2.length - 1; i > 0; i--) {
        const j = Math.floor(rndD() * (i + 1));
        [cenas2[i], cenas2[j]] = [cenas2[j], cenas2[i]];
      }
      plano.push({ titulo: a.titulos[volta % a.titulos.length] + (volta >= a.titulos.length ? ` ${Math.floor(volta / a.titulos.length) + 1}` : ""), central: a.central, contra: a.contra, com: a.com, cenas: cenas2 });
      k0++;
    }
    for (const f of opcoes.fixos || []) if (plano[f.capitulo - 1]) Object.assign(plano[f.capitulo - 1], f);
    const protegidos = new Set(opcoes.protegidos || []);
    const P = {};
    for (const p of U.elenco) P[p.id] = { ...p, energia: 100, ferido: false, vivo: true, saber: /* @__PURE__ */ new Set(), rel: {} };
    const rel = (a, b) => {
      var _a;
      return (_a = P[a].rel)[b] || (_a[b] = { afeto: 0, confianca: 0, medo: 0, respeito: 0, rivalidade: 0 });
    };
    const mudarRel = (a, b, campo, d, cap0, causa) => {
      const r = rel(a, b);
      const antes = r[campo];
      r[campo] = Math.max(-10, Math.min(10, r[campo] + d));
      registro.push({ capitulo: cap0, entidade: P[a].nome, componente: `relação com ${P[b].nome} · ${campo}`, antes, depois: r[campo], causa });
    };
    const registro = [];
    const usadas = /* @__PURE__ */ new Map();
    const JANELA = 12;
    const usoMolde = /* @__PURE__ */ new Map();
    const vistosObra = /* @__PURE__ */ new Set();
    const escolher2 = (lst, chave2) => {
      let m = usoMolde.get(chave2);
      if (!m) usoMolde.set(chave2, m = /* @__PURE__ */ new Map());
      if (!lst.length) return void 0;
      let melhor = null, nMelhor = Infinity;
      const t = Math.min(lst.length, 5);
      for (let i = 0; i < t; i++) {
        const x = lst[Math.floor(rnd() * lst.length)];
        const n = m.get(x) || 0;
        if (n < nMelhor) {
          melhor = x;
          nMelhor = n;
          if (n === 0) break;
        }
      }
      m.set(melhor, nMelhor + 1);
      return melhor;
    };
    const capitulos = [];
    const G = criarProsa(rnd, escolher2);
    const DICENDI2 = { comentar: ["disse", "comentou", "murmurou", "observou", "falou"], perguntar: ["perguntou", "quis saber", "arriscou"], provocar: ["provocou", "zombou", "alfinetou"], avisar: ["avisou", "advertiu", "disse baixo"], recusar: ["respondeu", "retrucou", "encerrou"], prometer: ["prometeu", "garantiu", "disse"], responder: ["respondeu", "devolveu", "admitiu", "concordou"] };
    const ATO = { provocar: "provocar", perguntar: "perguntar", prometer: "prometer", brincar: "comentar", confortar: "responder", agradecer: "responder", ordenar: "avisar", avisar: "avisar", revelar: "comentar", recusar: "recusar", ameacar: "avisar" };
    let local = U.lugares[0];
    for (let c = 0; c < nCap; c++) {
      const pc = plano[c];
      P.G.energia = P.G.ferido ? 60 : 100;
      const frases = [];
      let palavras3 = 0;
      const ctx = { ultimo: null, mencoes: {}, penultimoOutros: [] };
      const vistos4 = /* @__PURE__ */ new Set();
      const comecos = /* @__PURE__ */ new Map();
      const recentes = [];
      let somaTam = 0, nTam = 0;
      const toks = (t) => t.toLowerCase().match(/[\p{L}\d]+/gu) || [];
      const vistos3 = /* @__PURE__ */ new Map();
      const conteudo = (w) => w.filter((x) => x.length > 3 && !VAZIAS2.has(x));
      let faixaAlvo = null;
      const sortearFaixa = () => {
        const r = rnd();
        faixaAlvo = r < 0.17 ? [1, 7] : r < 0.4 ? [8, 16] : r < 0.7 ? [17, 28] : [29, 70];
      };
      const reforcarLonga = () => {
        faixaAlvo = rnd() < 0.6 ? [17, 28] : [12, 22];
      };
      sortearFaixa();
      let antConteudo = /* @__PURE__ */ new Set();
      const contar4 = (w, max) => {
        let r = 0;
        for (let i = 0; i + 4 <= w.length; i++) if (vistos4.has(w[i] + " " + w[i + 1] + " " + w[i + 2] + " " + w[i + 3]) && ++r > max) return r;
        return r;
      };
      const contar3 = (w, max) => {
        let r = 0;
        for (let i = 0; i + 3 <= w.length; i++) if (vistos3.has(w[i] + " " + w[i + 1] + " " + w[i + 2]) && ++r > max) return r;
        return r;
      };
      const contar3ok = (w) => contar3(w, Math.max(1, Math.floor(w.length / 8))) <= Math.max(1, Math.floor(w.length / 8));
      const checar = (t, frouxo = false, fala = false) => {
        const w = toks(t);
        if (!w.length) return false;
        const limite = frouxo === true ? Math.max(1, Math.floor(w.length / 6)) : w.length >= 16 ? 1 : 0;
        if (!frouxo) {
          if (!fala && faixaAlvo && (w.length < faixaAlvo[0] || w.length > faixaAlvo[1])) return false;
          const ini = w[0] + " " + (w[1] || "");
          if ((comecos.get(ini) || 0) >= 2 || recentes.slice(-8).includes(ini)) return false;
          let eco = 0;
          const vistosEco = /* @__PURE__ */ new Set();
          for (const x of w) if (x.length > 3 && !VAZIAS2.has(x) && antConteudo.has(x) && !vistosEco.has(x)) {
            vistosEco.add(x);
            if (++eco > 1) return false;
          }
          if (contar4(w, limite) > limite) return false;
          if (!contar3ok(w)) return false;
          return true;
        }
        if (contar4(w, limite) > limite) return false;
        if (frouxo === "medio") return contar3(w, 99) <= Math.max(1, Math.floor(w.length / 5)) && !recentes.slice(-3).includes(w.slice(0, 2).join(" ")) && (w.length >= 12 || rnd() < 0.25);
        return true;
      };
      const aceita = (t) => checar(t, false);
      const checarParte = (t) => {
        const w = toks(t);
        return contar4(w, 0) === 0 && contar3(w, Math.floor(w.length / 8)) <= Math.floor(w.length / 8);
      };
      const pparte = () => ({ aceita: checarParte, amb: local.amb, props: ctx.props, topico: rnd() < 0.5 ? ctx.topico : null });
      const minus = (t) => /^(Gojo|Yaga|Shoko|Megumi|Geto|Toji|Kiyoshi|Satoru|O Infinito|O Azul|Os Seis)/.test(t) ? t : t.charAt(0).toLowerCase() + t.slice(1);
      const composta = (a, b, tipo, quem, c3 = null) => {
        if (c3 && b && !/[?!]$/.test(c3) && !/[?!]$/.test(b)) b = b.replace(/\.$/, "") + escolher2([", e ", "; ", " — "], "con3") + minus(c3);
        if (!a || !b || /[?!]$/.test(a) || /[?!]$/.test(b) || /^(Ele esperou|Nada aconteceu|Silêncio|Ninguém veio|Só isso|Ainda não|Quase|Bom|Pronto|Paciência)\./.test(a + b)) return false;
        const con = escolher2(["; ", " — ", ", e ", ". Lá fora, ", "; ao mesmo tempo, "], "con" + tipo);
        const b2 = con === ". Lá fora, " ? minus(b) : minus(b);
        if (con === ". Lá fora, " && /lá fora/i.test(b)) return false;
        if (con === ". Lá fora, " && !local.amb.some((x) => ["jardim", "mato", "campo", "rua"].includes(x))) return false;
        return frase(a.replace(/\.$/, "") + con + b2, { tipo, quem });
      };
      const longa = () => faixaAlvo && faixaAlvo[0] >= 17 && rnd() < 0.85;
      const muitoLonga = () => faixaAlvo && faixaAlvo[0] >= 29;
      const pctx = () => ({ aceita, amb: local.amb, props: ctx.props, topico: rnd() < 0.5 ? ctx.topico : null });
      const ref = (id) => {
        const p = P[id];
        definirPosse(ctx.donos, p.nome);
        ctx.mencoes[id] = (ctx.mencoes[id] || 0) + 1;
        const outroMesmoGenero = ctx.penultimoOutros.some((o) => o !== id && P[o]?.genero === p.genero);
        let r;
        if (ctx.ultimo === id && !outroMesmoGenero && rnd() < 0.35) r = p.genero === "f" ? "ela" : "ele";
        else if (ctx.mencoes[id] > 2 && p.apelidos?.length && rnd() < 0.25) r = escolher2(p.apelidos, "ap" + id);
        else r = p.nome;
        ctx.penultimoOutros = [id];
        ctx.ultimo = id;
        return r;
      };
      const frase = (t, meta2 = {}, frouxo = false) => {
        if (!t) return false;
        t = cap3(contrair4(t.replace(/\s+/g, " ").replace(/\s([,.;:!?])/g, "$1").replace(/,\./g, ".").replace(/\.\./g, ".").trim()));
        if (!t) return false;
        if (usadas.has(t) && c - usadas.get(t) < JANELA) return false;
        if (!checar(t, frouxo, meta2.tipo === "fala")) return false;
        usadas.set(t, c);
        const w = toks(t);
        for (let i = 0; i + 4 <= w.length; i++) vistos4.add(w.slice(i, i + 4).join(" "));
        for (let i = 0; i + 3 <= w.length; i++) {
          const k3 = w.slice(i, i + 3).join(" ");
          vistos3.set(k3, (vistos3.get(k3) || 0) + 1);
        }
        sortearFaixa();
        const ini = w.slice(0, 2).join(" ");
        comecos.set(ini, (comecos.get(ini) || 0) + 1);
        recentes.push(ini);
        somaTam += w.length;
        nTam++;
        frases.push({ texto: t, ...meta2 });
        antConteudo = new Set(frases.slice(-2).flatMap((f) => toks(f.texto)).filter((x) => x.length > 3 && !VAZIAS2.has(x)));
        palavras3 += contar(t);
        return true;
      };
      const tentar2 = (fazer, n = 9) => {
        const longo = faixaAlvo && faixaAlvo[0] >= 17;
        for (let k = 0; k < n; k++) {
          const snap = ctx.donos ? { ...ctx.donos } : null;
          if (fazer()) return true;
          if (snap) {
            for (const x of Object.keys(ctx.donos)) delete ctx.donos[x];
            Object.assign(ctx.donos, snap);
          }
          if (k === 4) longo ? reforcarLonga() : sortearFaixa();
          if (k === 7) sortearFaixa();
        }
        return false;
      };
      const acao = (id, opts = {}) => tentar2(() => {
        const s = ref(id);
        if (longa()) {
          const a = G.agir(s, local.amb, pparte(), opts);
          const b = rnd() < 0.6 ? G.descrever(local.amb, pparte()) : id === "G" ? G.pensar("ele", TEMA_PROP2[ctx.tema] || ctx.tema || "futuro", pparte()) : G.agir(P[id].genero === "f" ? "ela" : "ele", local.amb, pparte(), opts);
          const c3 = muitoLonga() ? rnd() < 0.5 ? G.descrever(local.amb, pparte()) : G.agir(P[id].genero === "f" ? "ela" : "ele", local.amb, pparte(), opts) : null;
          if (composta(a, b, "acao", id, c3)) return true;
        }
        return frase(G.agir(s, local.amb, pctx(), opts), { tipo: "acao", quem: id });
      });
      const acaoLista = (id, lista5, chave2) => tentar2(() => {
        const s = ref(id);
        const v = escolher2(lista5, chave2);
        return frase(`${s} ${v}${rnd() < 0.4 ? ", " + escolher2(MODO, "modo2") : ""}.`, { tipo: "acao", quem: id });
      }, 3);
      const figurante = () => tentar2(() => {
        const f = escolher2(FIGURANTES[local.amb[0]] || ["alguém"], "fig" + local.amb[0]);
        definirPosse(ctx.donos, f);
        ctx.ultimo = null;
        return frase(G.agir(f, local.amb, pctx()), { tipo: "acao", quem: "figurante" });
      }, 4);
      const sentir = () => tentar2(() => {
        if (longa() && composta(G.descrever(local.amb, pparte()), G.descrever(local.amb, pparte()), "descricao", void 0, muitoLonga() ? G.descrever(local.amb, pparte()) : null)) return true;
        return frase(G.descrever(local.amb, pctx()), { tipo: "descricao" });
      });
      const pensar = (tema) => tentar2(() => {
        const s = ref("G");
        if (longa() && composta(G.pensar(s, TEMA_PROP2[tema] || tema, pparte()), rnd() < 0.5 ? G.agir("ele", local.amb, pparte()) : G.descrever(local.amb, pparte()), "interior", "G", muitoLonga() ? G.descrever(local.amb, pparte()) : null)) return true;
        return frase(G.pensar(s, TEMA_PROP2[tema] || tema, pctx()), { tipo: "interior", quem: "G" });
      });
      const falar = (id, ato0, com) => tentar2(() => {
        const ato = ATO[ato0] || ato0;
        if (!ctx.topico || ctx.linhasTopico++ > 4 + Math.floor(rnd() * 4)) {
          ctx.topico = G.assunto(ctx.tema || "amizade");
          ctx.linhasTopico = 0;
        }
        const linha = G.fala(P[id].voz, ctx.tema || "amizade", { aceita: (t) => checar(t, false, true), amb: local.amb, topico: ctx.topico, com: com && P[com] ? P[com].nome : null }, ato);
        if (!linha) return false;
        const semPonto = linha.replace(/\.$/, "");
        const nome = P[id].nome;
        const prev = frases[frases.length - 1];
        const r0 = rnd();
        ctx.ultimo = id;
        ctx.penultimoOutros = [id];
        if (prev?.tipo === "fala" && prev.quem === com && ctx.falaAnterior === id && r0 < 0.4) {
          return frase(`— ${linha}`, { tipo: "fala", quem: id, ato });
        }
        ctx.falaAnterior = id;
        const dic = escolher2(DICENDI2[ato] || ["disse"], "dic" + ato);
        if (r0 < 0.45) return frase(`— ${semPonto} — ${dic} ${nome}.`, { tipo: "fala", quem: id, ato });
        if (r0 < 0.62) {
          const g = G.vp(local.amb, "ger", null, ctx.props);
          return g && frase(`— ${semPonto} — ${dic} ${nome}, ${g.texto}.`, { tipo: "fala", quem: id, ato });
        }
        const ok = frase(G.agir(nome, local.amb, pctx()) || `${nome} ${G.gesto("pp")}.`, { tipo: "acao", quem: id });
        if (!ok) return false;
        return frase(`— ${linha}`, { tipo: "fala", quem: id, ato }, true) || true;
      });
      const abrirCena = (k, lugar, tipo) => {
        ctx.ultimo = null;
        const novoLugar = lugar.nome !== local.nome;
        local = lugar;
        const cands = G.nomesDe(lugar.amb, ["peq", "fixo", "nat"]);
        ctx.donos || (ctx.donos = {});
        ctx.props = [];
        for (let i = 0; i < 4 && cands.length; i++) {
          const n = escolher2(cands, "props" + lugar.nome);
          if (!ctx.props.includes(n.s)) ctx.props.push(n.s);
        }
        ctx.topico = null;
        const q = escolher2(QUANDO, "quando");
        const mov = escolher2(["foi até", "voltou para", "atravessou", "chegou a", "seguiu para", "passou por"], "mov");
        tentar2(() => frase(k === 0 && c === 0 ? `${P.G.nome} acordou ${/^a /.test(lugar.curto) ? "na" : "no"} ${lugar.curto.replace(/^(a|o) /, "")}.` : novoLugar ? `${q}, ${ref("G")} ${mov} ${lugar.curto}.` : `${q}, ${G.ambiente(lugar.amb, "pp") || "nada mudou"}.`, { tipo: "transicao", cena: tipo }, true), 3);
        ctx.ultimo = "G";
        ctx.penultimoOutros = ["G"];
        sentir();
        if (rnd() < 0.6) sentir();
      };
      const lugarPara = (tipo) => {
        const L2 = U.lugares;
        const por = { interior: ["mansão do clã Gojo", "jardim de pedras"], treino: ["campo de treino", "jardim de pedras"], luta: ["templo abandonado", "floresta de bambu", "túnel abandonado", "cidade baixa"], investigacao: ["templo abandonado", "túnel abandonado", "cidade baixa", "floresta de bambu"], politica: ["mansão do clã Gojo"], segredo: ["mansão do clã Gojo"], cura: ["colégio jujutsu", "mansão do clã Gojo"], viagem: ["floresta de bambu", "cidade baixa", "jardim de pedras"], pausa: ["mansão do clã Gojo", "jardim de pedras", "colégio jujutsu"], conversa: ["jardim de pedras", "colégio jujutsu", "mansão do clã Gojo"], percepcao: ["jardim de pedras", "mansão do clã Gojo"] };
        const nomes = por[tipo] || L2.map((l) => l.nome);
        return L2.find((l) => l.nome === escolher2(nomes, "lug" + tipo)) || L2[0];
      };
      const outroDe = (tipo) => tipo === "treino" ? "M" : tipo === "cura" ? "B" : tipo === "politica" || tipo === "segredo" ? "X" : tipo === "alianca" ? pc.com || "B2" : escolher2(["M", "B", "B2"].filter((x) => P[x]?.vivo), "outro");
      const alvoCena = alvoPalavras / pc.cenas.length;
      let meta = 0;
      const encher = (passo, limite = 90) => {
        let n = 0, falhas = 0;
        while (palavras3 < meta && n++ < limite && falhas < 12) {
          const antes = palavras3;
          passo(n);
          falhas = palavras3 === antes ? falhas + 1 : 0;
        }
      };
      const conversa = (a, b, atosA, atosB) => encher(() => {
        falar(a, escolher2(atosA, "ca" + a), b);
        if (rnd() < 0.5) acao(b);
        falar(b, escolher2(atosB, "cb" + b), a);
        if (rnd() < 0.3) pensar(escolher2(["identidade", "meta"], "tc"));
        if (rnd() < 0.25) sentir();
      });
      const CENA = {
        interior: () => {
          const temas = c === 0 ? ["despertar", "identidade", "meta"] : ["meta", "identidade", "poder", "medo", "determinacao"];
          encher(() => {
            pensar(escolher2(temas, "tema" + c));
            if (rnd() < 0.5) acao("G");
            if (rnd() < 0.35) sentir();
            if (rnd() < 0.25) figurante();
          });
        },
        conversa: (o) => {
          conversa("G", o, ["perguntar", "brincar", "provocar", "confortar", "prometer"], ["responder", "comentar", "perguntar", "avisar"]);
          mudarRel("G", o, "afeto", 1, c + 1, "conversa");
          mudarRel(o, "G", "confianca", 1, c + 1, "conversa");
        },
        treino: () => {
          encher(() => {
            if (!acaoLista("G", ACOES.treinoG, "tg")) acao("G", { classes: ["peq", "fixo"] });
            if (rnd() < 0.6) acaoLista("M", ACOES.treinoM, "tm") || acao("M");
            if (rnd() < 0.5) falar("M", escolher2(["ordenar", "avisar", "perguntar"], "tM"), "G");
            if (rnd() < 0.3) falar("G", "brincar", "M");
            if (rnd() < 0.3) pensar("poder");
            if (rnd() < 0.3) sentir();
          });
          P.G.energia = Math.max(20, P.G.energia - 15);
          mudarRel("M", "G", "respeito", 1, c + 1, "treino");
        },
        percepcao: () => {
          const t = U.tecnicas.G.find((x) => x.tipo === "percepcao");
          frase(`Com ${t.nome}, ${t.efeito}.`, { tipo: "acao", quem: "G" }, true);
          encher(() => {
            acao("G", { classes: ["fixo", "nat", "ser"] });
            pensar(escolher2(["poder", "meta"], "tp"));
            sentir();
          });
          P.G.saber.add("os Seis Olhos");
          registro.push({ capitulo: c + 1, entidade: "Gojo", componente: "conhecimento", antes: null, depois: "os Seis Olhos", causa: "despertar do poder" });
        },
        investigacao: () => {
          encher(() => {
            if (!acaoLista("G", ACOES.investiga, "iv")) acao("G", { classes: ["fixo", "peq"] });
            sentir();
            if (rnd() < 0.4) pensar("meta");
          });
        },
        viagem: () => {
          encher(() => {
            if (!acaoLista("G", ACOES.viagem, "vg")) acao("G");
            sentir();
            if (rnd() < 0.4) figurante();
            if (rnd() < 0.5) pensar(escolher2(["determinacao", "meta"], "tv"));
          });
        },
        pausa: () => {
          const o = outroDe("pausa");
          encher(() => {
            if (!acaoLista("G", ACOES.pausa, "pz")) acao("G");
            falar("G", "brincar", o);
            falar(o, escolher2(["responder", "comentar"], "po"), "G");
            if (rnd() < 0.4) sentir();
          });
          mudarRel(o, "G", "afeto", 1, c + 1, "momento leve");
        },
        politica: () => {
          conversa("X", "G", ["ordenar", "avisar", "perguntar"], ["recusar", "provocar", "perguntar"]);
          mudarRel("X", "G", "medo", 1, c + 1, "conselho");
          mudarRel("G", "X", "confianca", -1, c + 1, "conselho");
        },
        segredo: () => {
          encher(() => {
            falar("X", "perguntar", "G");
            pensar("identidade");
            falar("G", escolher2(["brincar", "recusar"], "sg"), "X");
            if (rnd() < 0.4) acao("G");
          });
          registro.push({ capitulo: c + 1, entidade: "Kiyoshi", componente: "conhecimento", antes: null, depois: "desconfia que o herdeiro mudou", causa: "segredo em risco" });
          P.X.saber.add("desconfia");
        },
        alianca: () => {
          const o = pc.com || "B2";
          CENA.conversa(o);
          frase(`${P[o].nome} estendeu a mão, e ${P.G.nome} apertou sem pensar duas vezes.`, { tipo: "acao", quem: o, central: true }, true);
          mudarRel("G", o, "confianca", 3, c + 1, "aliança");
          mudarRel(o, "G", "confianca", 3, c + 1, "aliança");
        },
        ameaca: () => {
          const a = pc.contra && pc.contra !== "inimigo" ? pc.contra : "A2";
          encher(() => {
            falar(a, "ameacar", "G");
            pensar("medo");
            sentir();
            if (rnd() < 0.4) acao("G");
          }, 40);
          mudarRel("G", a, "medo", 1, c + 1, "ameaça");
        },
        proposta: () => {
          conversa("A", "G", ["perguntar", "prometer", "revelar"], ["perguntar", "recusar", "provocar"]);
          mudarRel("G", "A", "rivalidade", 2, c + 1, "proposta recusada");
        },
        decisao: () => {
          encher(() => {
            pensar("determinacao");
            if (rnd() < 0.5) acao("G");
            if (rnd() < 0.3) sentir();
          }, 40);
          frase(`${ref("G")} decidiu, ali mesmo, que construiria algo seu — um lugar onde ninguém seria peça de ninguém.`, { tipo: "acao", quem: "G", central: true }, true);
          registro.push({ capitulo: c + 1, entidade: "Gojo", componente: "meta", antes: "sobreviver", depois: "fundar algo seu (semente do Império)", causa: "decisão" });
        },
        portal: () => {
          frase(`Naquela noite, os Seis Olhos viram algo que não pertencia àquele mundo: uma fenda fina no ar, como um risco de giz num quadro negro.`, { tipo: "acao", quem: "G", central: true }, true);
          encher(() => {
            pensar(escolher2(["meta", "determinacao"], "tpt"));
            sentir();
            if (rnd() < 0.4) acao("G");
          }, 40);
          P.G.saber.add("existe algo além deste mundo");
          registro.push({ capitulo: c + 1, entidade: "Gojo", componente: "conhecimento", antes: null, depois: "existe algo além deste mundo", causa: "a fenda" });
        },
        cura: () => {
          if (!P.G.ferido && c > 0) {
            CENA.conversa("B");
            return;
          }
          encher(() => {
            acaoLista("B", ["passou as mãos sobre o ferimento", "limpou o corte", "concentrou a energia nos dedos", "enfaixou o braço dele", "conferiu os pontos", "pediu que ele ficasse quieto", "trocou o curativo", "apertou a atadura"], "cb") || acao("B");
            falar("B", escolher2(["confortar", "perguntar", "avisar"], "cB"), "G");
            falar("G", escolher2(["agradecer", "brincar"], "cG"), "B");
            if (rnd() < 0.3) sentir();
          });
          if (P.G.ferido) {
            P.G.ferido = false;
            registro.push({ capitulo: c + 1, entidade: "Gojo", componente: "vida", antes: "ferido", depois: "vivo", causa: "cura de Shoko" });
          }
          P.G.energia = 100;
        },
        luta: () => {
          const aId = pc.contra === "inimigo" || !pc.contra ? null : pc.contra;
          const nomeA = aId ? P[aId].nome : escolher2(U.inimigoGenerico, "ini");
          const tecG = U.tecnicas.G.filter((t) => t.tipo !== "percepcao");
          let rodada = 0;
          let hpA = aId === "A2" ? 5 : 3;
          const quemA = () => aId ? P[aId].nome : rnd() < 0.5 ? cap3(nomeA) : escolher2(["A coisa", "O inimigo", "A criatura"], "qa");
          if (!aId) frase(`${cap3(nomeA)} surgiu da escuridão, maior do que qualquer coisa que ${ref("G")} já tinha visto naquele mundo.`, { tipo: "acao", central: true }, true);
          else falar(aId, "ameacar", "G");
          let avisouCansaco = false;
          while ((palavras3 < meta || hpA > 0) && rodada++ < 18) {
            tentar2(() => frase(`${quemA()} ${escolher2(["avançou", "saltou", "girou no ar", "investiu", "se jogou para a frente", "veio rasteiro"], "ia")} ${escolher2(["pela esquerda", "de cima", "sem aviso", "rente ao chão", "em linha reta", "por trás de uma coluna", "num ângulo estranho"], "ib")} e ${escolher2(["mirou", "tentou acertar", "foi direto para", "buscou"], "ic")} ${escolher2(["o rosto", "o ombro", "as costas", "o peito", "as pernas", "a garganta", "o braço esquerdo"], "id")} ${escolher2(["dele", "do garoto"], "ie")}.`, { tipo: "acao", quem: aId || "inimigo" }), 4);
            ctx.ultimo = aId;
            ctx.penultimoOutros = [aId];
            const inf = tecG[0];
            if (P.G.energia > 30 && !(aId === "A2" && rnd() < 0.45)) {
              tentar2(() => frase(`${escolher2(["O golpe", "O ataque", "A investida", "O impacto", "A garra", "O punho"], "ga")} ${escolher2(["parou a um palmo", "perdeu a força no ar", "desacelerou até quase parar", "ficou preso no vazio", "morreu no meio do caminho"], "gb")} ${escolher2(["diante dele", "antes de tocá-lo", "sem chegar perto", "como se batesse em vidro", "contra o Infinito"], "gc")}.`, { tipo: "acao", quem: "G" }), 4);
              P.G.energia -= inf.custo;
            } else {
              acao("G");
              if (rnd() < 0.5 && !protegidos.has("G")) {
                P.G.ferido = true;
                frase(`Um corte abriu no ombro de ${P.G.nome}.`, { tipo: "acao", quem: "G" }, true);
                registro.push({ capitulo: c + 1, entidade: "Gojo", componente: "vida", antes: "vivo", depois: "ferido", causa: `luta contra ${nomeA}` });
              }
            }
            const tg = escolher2(tecG.slice(1), "tgc");
            if (P.G.energia >= tg.custo) {
              const alvos = G.nomesDe(local.amb, ["fixo", "nat", "peq"]);
              tentar2(() => {
                const n = escolher2(alvos, "alvo");
                const f = n.g === "f";
                const efeito = tg.nome.includes("Azul") ? escolher2([`arrancou ${G.sn(n, { adj: 0 })} do chão`, `puxou ${G.sn(n, { adj: 0 })} para um ponto no ar`, `dobrou o espaço e arrastou ${G.sn(n, { adj: 0 })}`, `fez ${G.sn(n, { adj: 0 })} girar em direção ao inimigo`], "efA") : escolher2([`jogou ${G.sn(n, { adj: 0 })} longe`, `partiu ${G.sn(n, { adj: 0 })} ao meio`, `abriu um buraco ${contrair4("em " + G.sn(n, { adj: 0 }))}`, `empurrou tudo, até ${G.sn(n, { adj: 0 })}, para trás`], "efV");
                return frase(`${cap3(ref("G") || "ele")} ${escolher2(["usou", "soltou", "lançou", "respondeu com", "devolveu com"], "tv")} ${tg.nome}, e a força ${efeito}.`, { tipo: "acao", quem: "G" });
              }, 5);
              P.G.energia -= tg.custo;
              hpA -= aId === "A2" && rnd() < 0.5 ? 0 : 1;
            } else if (!avisouCansaco) {
              avisouCansaco = true;
              frase(`A energia de ${P.G.nome} estava quase no fim; ${escolher2(["o Infinito tremeu como vidro trincado", "a vista escureceu nas bordas", "os dedos já não obedeciam"], "fad")}.`, { tipo: "acao", quem: "G" }, true);
            } else {
              acao("G");
              hpA -= rnd() < 0.5 ? 1 : 0;
            }
            if (rnd() < 0.5) sentir();
            if (rnd() < 0.35) falar("G", escolher2(["provocar", "avisar"], "lg"), aId);
            if (rnd() < 0.25) pensar(escolher2(["poder", "medo"], "tl"));
            if (palavras3 > meta * 1.6) break;
          }
          if (aId === "A2" && P.G.ferido) {
            frase(`${P.A2.nome} recuou para as sombras antes do golpe final. Não era derrota; era paciência.`, { tipo: "acao", central: true }, true);
            mudarRel("G", "A2", "rivalidade", 3, c + 1, "luta");
          } else if (aId) {
            frase(`${P[aId].nome} caiu de joelhos, sem ar, e desapareceu antes que ${P.G.nome} pudesse alcançá-lo.`, { tipo: "acao", central: true }, true);
            mudarRel("G", aId, "rivalidade", 2, c + 1, "luta");
          } else {
            frase(`${cap3(nomeA)} se desfez em fumaça escura, e o silêncio voltou de uma vez.`, { tipo: "acao", central: true }, true);
            registro.push({ capitulo: c + 1, entidade: cap3(nomeA), componente: "vida", antes: "viva", depois: "destruída", causa: "luta" });
          }
        }
      };
      const cenas2 = [...pc.cenas];
      for (let k = 0; k < cenas2.length; k++) {
        let tipo = cenas2[k];
        if (P.G.ferido && k > 0 && cenas2[k - 1] === "luta" && tipo !== "cura") tipo = "cura";
        const lugar = lugarPara(tipo);
        meta = palavras3 + alvoCena;
        frases.push({ texto: "◇◇◇", tipo: "quebra", cena: tipo });
        ctx.tema = TEMA_CENA[tipo] || "amizade";
        ctx.cena = tipo;
        if (k > 0 && rnd() < 0.45) tentar2(() => {
          const v1 = G.vp(lugar.amb, "imp"), v2 = G.vp(lugar.amb, "imp");
          return v1 && v2 && v1.nome !== v2.nome && frase(`${escolher2(ITER_QUANDO, "iterq")}, ${ref("G")} ${v1.texto} ${escolher2(ITER_FREQ, "iterf")}, e ${v2.texto} ${escolher2(ITER_FREQ, "iterf")}.`, { tipo: "sumario", quem: "G" });
        }, 4);
        abrirCena(k, lugar, tipo);
        const nuc = NUCLEOS[tipo];
        const metaCena = meta;
        if (nuc) {
          meta = palavras3 + alvoCena * (0.55 + rnd() * 0.25);
          ctx.outro = outroDe(tipo);
          (CENA[tipo] || CENA.interior)(ctx.outro);
        }
        if (nuc) {
          const [texto2, comp2, valor] = escolher2(nuc, "nuc" + tipo)(P.G.nome, ctx.outro ? P[ctx.outro]?.nome : null, ctx.topico ? `${ctx.topico[2] === "f" ? "a" : "o"} ${ctx.topico[1]}` : null, escolher2);
          if (rnd() < 0.5) frase(escolher2(AVALIACAO, "aval"), { tipo: "avaliacao" }, true);
          if (frase(texto2, { tipo: "nucleo", quem: "G", central: true }, true)) registro.push({ capitulo: c + 1, entidade: "Gojo", componente: comp2, antes: null, depois: valor, causa: `${tipo} (núcleo da cena)` });
        }
        meta = metaCena;
        (CENA[tipo] || CENA.interior)(ctx.outro || (ctx.outro = outroDe(tipo)));
        ctx.outro = null;
        if (nuc && rnd() < 0.6) frase(escolher2(CODAS, "coda"), { tipo: "coda" }, true);
        const comp = ["interior", "decisao", "portal"].includes(tipo) ? null : ctx.outro || outroDe(tipo);
        encher(() => {
          const r0 = rnd();
          if (comp && r0 < 0.3) {
            falar("G", escolher2(["perguntar", "brincar", "provocar"], "xG"), comp);
            falar(comp, escolher2(["responder", "comentar"], "xo"), "G");
          } else if (r0 < 0.5) sentir();
          else if (r0 < 0.65) acao("G");
          else if (r0 < 0.8) figurante();
          else pensar(escolher2(["meta", "identidade", "determinacao", "poder"], "ex"));
        }, 40);
      }
      if (palavras3 < alvoPalavras) {
        frases.push({ texto: "◇◇◇", tipo: "quebra", cena: "fecho" });
        ctx.ultimo = null;
        ctx.tema = "futuro";
        frase(`${escolher2(["Naquela noite", "Mais tarde", "Quando a casa enfim dormiu", "Já deitado", "Perto da meia-noite"], "fecho" + c)}, ${ref("G")} ficou um tempo olhando o escuro.`, { tipo: "transicao", cena: "fecho" }, true);
        meta = alvoPalavras;
        encher(() => {
          const r0 = rnd();
          if (r0 < 0.5) pensar(escolher2(["meta", "identidade", "determinacao", "poder", "medo"], "fx"));
          else if (r0 < 0.75) sentir();
          else acao("G");
        }, 160);
        let n = 0;
        const medio = { aceita: (t) => checar(t, "medio"), amb: local.amb, props: ctx.props };
        while (palavras3 < alvoPalavras && n++ < 900) {
          const s = ref("G");
          const r0 = rnd();
          frase(r0 < 0.4 ? G.pensar(s, escolher2(["futuro", "poder", "cla", "perigo", "amizade"], "fz"), medio) : r0 < 0.7 ? G.descrever(local.amb, medio) : G.agir(r0 < 0.85 ? s : escolher2(FIGURANTES[local.amb[0]] || ["alguém"], "fig"), local.amb, medio), { tipo: "interior", quem: "G" }, n < 600 ? "medio" : true);
        }
      }
      let g0 = 0;
      while (palavras3 < alvoPalavras && g0++ < 3e3) {
        const s0 = ref("G");
        const r0 = rnd();
        const base3 = { aceita: () => true, amb: local.amb, props: ctx.props };
        frase(r0 < 0.35 ? G.pensar(s0, escolher2(["futuro", "poder", "cla", "perigo", "amizade"], "fz2"), base3) : r0 < 0.7 ? G.descrever(local.amb, base3) : G.agir(s0, local.amb, base3), { tipo: "interior", quem: "G" }, true);
      }
      if (frases[0]?.tipo === "quebra") frases.shift();
      const titulo = `Capítulo ${c + 1} — ${pc.titulo}`;
      const texto = [titulo, "", ...paragrafos2(frases)].join("\n");
      for (const k of vistos4) vistosObra.add(k);
      capitulos.push({ numero: c + 1, titulo, plano: pc.cenas, central: pc.central, propp: [...new Set(pc.cenas.map((t) => PROPP[t]).filter(Boolean))], frases, palavras: palavras3, texto });
      yield capitulos[capitulos.length - 1];
    }
    const estado = Object.values(P).map((p) => ({ nome: p.nome, energia: p.energia, ferido: p.ferido, vivo: p.vivo, saber: [...p.saber], relacoes: p.rel }));
    const aliases = U.elenco.map((p) => [p.nome, ...p.apelidos || []].join("|"));
    return { universo: U.nome, capitulos, registro, estado, personagens: aliases, palavras: capitulos.reduce((s, c) => s + c.palavras, 0) };
  }
  function paragrafos2(frases) {
    const out = [];
    let atual = [];
    const fechar = () => {
      if (atual.length) out.push(atual.join(" "), "");
      atual = [];
    };
    for (const f of frases) {
      if (f.tipo === "quebra") {
        fechar();
        out.push("◇◇◇", "");
        continue;
      }
      if (f.tipo === "fala" || /^—/.test(f.texto)) {
        fechar();
        out.push(f.texto, "");
        continue;
      }
      atual.push(f.texto);
      if (atual.length >= 4) fechar();
    }
    fechar();
    return out;
  }
  function medirCapitulo(cap0) {
    const fr = cap0.frases.filter((f) => f.tipo !== "quebra").map((f) => f.texto);
    const tam = fr.map(contar);
    const media = tam.reduce((s, x) => s + x, 0) / Math.max(1, tam.length);
    const desvio = Math.sqrt(tam.reduce((s, x) => s + (x - media) ** 2, 0) / Math.max(1, tam.length));
    const pal = fr.join(" ").toLowerCase().match(/[\p{L}]+/gu) || [];
    const g4 = /* @__PURE__ */ new Map();
    for (let i = 0; i + 3 < pal.length; i++) {
      const k = pal.slice(i, i + 4).join(" ");
      g4.set(k, (g4.get(k) || 0) + 1);
    }
    const rep4 = [...g4.values()].filter((v) => v > 1).reduce((s, v) => s + v - 1, 0) / Math.max(1, pal.length - 3);
    const tipos = {};
    for (const f of cap0.frases) if (f.tipo !== "quebra") tipos[f.tipo] = (tipos[f.tipo] || 0) + 1;
    return { palavras: cap0.palavras, frases: fr.length, distintas: new Set(fr).size, mediaPalavrasPorFrase: Math.round(media * 10) / 10, variacaoTamanho: Math.round(desvio * 10) / 10, repeticao4gramas: Math.round(rep4 * 1e3) / 10, tipos };
  }

  // engine/src/qualidade.js
  var PALAVRA = /[\p{L}]+(?:-[\p{L}]+)*/gu;
  var VAZIAS = new Set("a o as os um uma uns umas de da do das dos em na no nas nos por pela pelo pelas pelos para pra com sem sob sobre entre até e ou mas que se como quando onde porque pois já não nem mais menos muito pouco tão também só ainda então lá ali aqui aí ele ela eles elas eu tu você vocês nós me te lhe lhes nos vos seu sua seus suas meu minha meus minhas teu tua dele dela deles delas isso isto aquilo esse essa este esta aquele aquela era foi ser estar estava está tinha ter há havia é são ao aos à às num numa".split(" "));
  function palavras2(texto) {
    return String(texto).toLowerCase().match(PALAVRA) || [];
  }
  function frasesDe(texto) {
    return String(texto).replace(/\r/g, "").split(/(?<=[.!?…])\s+(?![—–]\s*\p{Ll})|\n+/u).map((f) => f.replace(/^[\s—–-]+/, "").trim()).filter((f) => /\p{L}/u.test(f));
  }
  function repeticao(ws, n = 4) {
    const m = /* @__PURE__ */ new Map();
    for (let i = 0; i + n <= ws.length; i++) {
      const k = ws.slice(i, i + n).join(" ");
      m.set(k, (m.get(k) || 0) + 1);
    }
    let rep = 0, tot = 0;
    for (const v of m.values()) {
      tot += v;
      if (v > 1) rep += v - 1;
    }
    return tot ? 100 * rep / tot : 0;
  }
  function mattr(ws, janela = 500) {
    if (ws.length <= janela) return new Set(ws).size / Math.max(1, ws.length);
    let soma = 0, n = 0;
    const conta2 = /* @__PURE__ */ new Map();
    for (let i = 0; i < ws.length; i++) {
      conta2.set(ws[i], (conta2.get(ws[i]) || 0) + 1);
      if (i >= janela) {
        const s = ws[i - janela];
        const v = conta2.get(s) - 1;
        if (v) conta2.set(s, v);
        else conta2.delete(s);
      }
      if (i >= janela - 1) {
        soma += conta2.size / janela;
        n++;
      }
    }
    return soma / n;
  }
  function medirTexto(texto) {
    const ws = palavras2(texto);
    const fs = frasesDe(texto);
    const tam = fs.map((f) => (f.match(PALAVRA) || []).length).filter((x) => x > 0);
    const media = tam.reduce((a, b) => a + b, 0) / Math.max(1, tam.length);
    const dp = Math.sqrt(tam.reduce((a, b) => a + (b - media) ** 2, 0) / Math.max(1, tam.length));
    const inicio = /* @__PURE__ */ new Map();
    for (const f of fs) {
      const k = (f.toLowerCase().match(PALAVRA) || []).slice(0, 2).join(" ");
      if (k) inicio.set(k, (inicio.get(k) || 0) + 1);
    }
    const inicioMax = Math.max(0, ...inicio.values());
    const inicioRep = fs.length ? 100 * [...inicio.values()].reduce((a, v) => a + (v > 1 ? v - 1 : 0), 0) / fs.length : 0;
    let eco = 0, conteudo = 0;
    const conjuntos = fs.map((f) => new Set((f.toLowerCase().match(PALAVRA) || []).filter((w) => w.length > 3 && !VAZIAS.has(w))));
    for (let i = 0; i < conjuntos.length; i++) {
      for (const w of conjuntos[i]) {
        conteudo++;
        if (conjuntos[i + 1]?.has(w) || conjuntos[i + 2]?.has(w)) eco++;
      }
    }
    let nomes = 0;
    for (const f of fs) {
      const t = f.match(PALAVRA) || [];
      for (let i = 1; i < t.length; i++) if (/^\p{Lu}/u.test(t[i])) nomes++;
    }
    const linhas = String(texto).split("\n").filter((l) => l.trim());
    const fala = linhas.filter((l) => /^\s*(—|–|--|-)/.test(l)).length;
    const freq = /* @__PURE__ */ new Map();
    for (const w of ws) if (w.length > 3 && !VAZIAS.has(w)) freq.set(w, (freq.get(w) || 0) + 1);
    const totC = [...freq.values()].reduce((a, b) => a + b, 0);
    const topo = [...freq.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10);
    const topo10 = totC ? 100 * topo.reduce((a, [, v]) => a + v, 0) / totC : 0;
    return {
      palavras: ws.length,
      frases: fs.length,
      rep4: +repeticao(ws, 4).toFixed(2),
      rep3: +repeticao(ws, 3).toFixed(2),
      mattr: +mattr(ws).toFixed(4),
      tamMedio: +media.toFixed(2),
      tamVariacao: +(dp / Math.max(1, media)).toFixed(3),
      inicioRep: +inicioRep.toFixed(2),
      inicioMax,
      eco: +(conteudo ? 100 * eco / conteudo : 0).toFixed(2),
      nomes: +(100 * nomes / Math.max(1, ws.length)).toFixed(2),
      fala: +(100 * fala / Math.max(1, linhas.length)).toFixed(1),
      topo10: +topo10.toFixed(2),
      palavrasTopo: topo.map(([w, v]) => `${w} ${v}`)
    };
  }
  var FAIXA_HUMANA = { "rep4": [0.16, 0.91], "rep3": [1.19, 2.98], "mattr": [0.5589, 0.5914], "tamMedio": [13.63, 19.83], "tamVariacao": [0.734, 0.933], "inicioRep": [8.05, 19.19], "inicioMax": [4, 14], "eco": [3.31, 5.22], "nomes": [1.97, 3.91], "topo10": [5.17, 10.06], "fala": [15.8, 44.2] };
  var MEDIDAS = {
    rep4: { peso: 3, nome: "trechos de 4 palavras repetidos", menorMelhor: true },
    rep3: { peso: 1, nome: "trechos de 3 palavras repetidos", menorMelhor: true },
    mattr: { peso: 2, nome: "variedade de vocabulário" },
    tamMedio: { peso: 1, nome: "tamanho médio das frases" },
    tamVariacao: { peso: 1, nome: "variação no tamanho das frases" },
    inicioRep: { peso: 1, nome: "frases começando igual", menorMelhor: true },
    eco: { peso: 1, nome: "palavras ecoando em frases vizinhas", menorMelhor: true },
    nomes: { peso: 1, nome: "nomes próprios repetidos" },
    topo10: { peso: 1, nome: "peso das 10 palavras mais usadas", menorMelhor: true }
  };
  function errosDeForma(texto) {
    const t = String(texto);
    const achar = (re, nome) => {
      const m = t.match(re) || [];
      return m.length ? [{ nome, n: m.length, exemplo: m[0] }] : [];
    };
    return [
      ...achar(/\b(em|de|por) (o|a|os|as) (?=\p{L})/giu, "contração faltando (em o → no, de a → da)"),
      ...achar(/\b(\p{L}{3,}) \1\b/giu, "palavra repetida colada"),
      ...(() => {
        const min = new Set(t.match(/(?<![\p{L}])\p{Ll}[\p{L}]*/gu) || []);
        const m = [...t.matchAll(/, (\p{Lu}\p{Ll}+)/gu)].filter((x) => min.has(x[1].toLowerCase()));
        return m.length ? [{ nome: "maiúscula depois de vírgula", n: m.length, exemplo: m[0][0] }] : [];
      })(),
      ...achar(/\s[,.;:!?]/g, "espaço antes de pontuação"),
      ...achar(/[,;] *[.!?]/g, "pontuação dupla"),
      ...achar(/\.\s*—\s*\p{Ll}+ \p{Lu}/gu, "ponto antes do verbo de fala"),
      ...achar(/ {2,}/g, "espaço duplo"),
      ...achar(/\b(devagar|com cuidado|em silêncio)\b[^.]{0,40}\b\1\b/gu, "mesmo advérbio duas vezes na frase")
    ];
  }
  function nota1(v, [lo, hi], menorMelhor) {
    if (v >= lo && v <= hi) return 1;
    const larg = Math.max(hi - lo, Math.abs(hi) * 0.15, 1e-6);
    if (menorMelhor && v < lo) return 1;
    const dist = v < lo ? lo - v : v - hi;
    return Math.max(0, 1 - dist / (2 * larg));
  }
  function avaliarQualidade(texto, extras = {}) {
    const m = medirTexto(texto);
    const itens = [];
    let soma = 0, pesos = 0;
    for (const [k, cfg] of Object.entries(MEDIDAS)) {
      const faixa = FAIXA_HUMANA[k];
      const n = nota1(m[k], faixa, cfg.menorMelhor);
      itens.push({ medida: k, nome: cfg.nome, valor: m[k], faixa, nota: +(n * 100).toFixed(0) });
      soma += n * cfg.peso;
      pesos += cfg.peso;
    }
    const base2 = 100 * soma / pesos;
    const erros = errosDeForma(texto);
    const nErros = erros.reduce((a, e) => a + e.n, 0);
    const avisos = extras.avisosContinuidade || 0;
    const porMil = 1e3 * (nErros + 3 * avisos) / Math.max(1, m.palavras);
    const desconto = Math.min(40, porMil * 10);
    return { nota: +Math.max(0, base2 - desconto).toFixed(1), base: +base2.toFixed(1), desconto: +desconto.toFixed(1), medidas: m, itens, erros, avisos };
  }

  // engine/src/analiseobra.js
  var TENSAO = { luta: 5, ameaca: 4, proposta: 3, segredo: 3, politica: 3, investigacao: 3, portal: 4, decisao: 3, treino: 2, percepcao: 2, viagem: 2, conversa: 1, cura: 1, pausa: 0, interior: 1, alianca: 2 };
  function analisarCapitulo(cap4) {
    const q = avaliarQualidade(cap4.texto);
    const fr = cap4.frases.filter((f) => f.tipo !== "quebra");
    const conta2 = (t) => fr.filter((f) => f.tipo === t).length;
    const cenas2 = cap4.frases.filter((f) => f.tipo === "quebra").length + 1;
    const n = fr.length || 1;
    const analepses = fr.filter((f) => /outra vida|Antes, a vida|Quando era adulto|costumava/.test(f.texto)).length;
    const marcasTempo = fr.filter((f) => f.tipo === "transicao" || f.tipo === "sumario").length;
    const nucleos = conta2("nucleo") + fr.filter((f) => f.central && f.tipo !== "nucleo").length;
    return {
      numero: cap4.numero,
      titulo: cap4.titulo,
      palavras: cap4.palavras,
      nota: q.nota,
      medidasFora: q.itens.filter((i) => i.nota < 100).map((i) => `${i.nome} ${i.valor} (faixa ${i.faixa.join("–")})`),
      erros: q.erros,
      barthes: { nucleos, catalises: n - nucleos, nucleosPorMil: +(1e3 * nucleos / Math.max(1, cap4.palavras)).toFixed(2) },
      labov: { orientacao: conta2("transicao"), avaliacao: conta2("avaliacao"), nucleo: conta2("nucleo"), coda: conta2("coda") },
      genette: { cena: +(100 * (conta2("acao") + conta2("fala") + conta2("nucleo")) / n).toFixed(1), pausa: +(100 * conta2("descricao") / n).toFixed(1), sumario: conta2("sumario"), interior: +(100 * conta2("interior") / n).toFixed(1), analepses },
      zwaan: { cenas: cenas2, mudancasMarcadas: marcasTempo, cobertura: +Math.min(100, 100 * marcasTempo / Math.max(1, cenas2)).toFixed(0) },
      fala: +(100 * conta2("fala") / n).toFixed(1),
      propp: cap4.propp || [],
      tensao: Math.max(0, ...(cap4.plano || []).map((t) => TENSAO[t] ?? 1))
    };
  }
  function repeticaoEntreCapitulos(caps) {
    const vistos = /* @__PURE__ */ new Set();
    return caps.map((c) => {
      const w = palavras2(c.texto);
      let rep = 0, tot = 0;
      const meus = /* @__PURE__ */ new Set();
      for (let i = 0; i + 4 <= w.length; i++) {
        const k = w[i] + " " + w[i + 1] + " " + w[i + 2] + " " + w[i + 3];
        meus.add(k);
      }
      for (const k of meus) {
        tot++;
        if (vistos.has(k)) rep++;
      }
      for (const k of meus) vistos.add(k);
      return +(100 * rep / Math.max(1, tot)).toFixed(1);
    });
  }
  function analisarObra(obra) {
    const caps = obra.capitulos.map(analisarCapitulo);
    const entre = repeticaoEntreCapitulos(obra.capitulos);
    caps.forEach((c, i) => {
      c.repeticaoComAnteriores = entre[i];
    });
    const media = (f) => +(caps.reduce((a, c) => a + f(c), 0) / Math.max(1, caps.length)).toFixed(2);
    const prop = {};
    for (const c of caps) for (const f of c.propp) prop[f] = (prop[f] || 0) + 1;
    const titulos = new Set(obra.capitulos.map((c) => c.titulo.replace(/^Capítulo \d+ — /, "")));
    const tensao = caps.map((c) => c.tensao);
    let monotonia = 0;
    for (let i = 4; i < tensao.length; i++) if (new Set(tensao.slice(i - 4, i + 1)).size === 1) monotonia++;
    return {
      capitulos: caps,
      resumo: {
        capitulos: caps.length,
        palavras: obra.palavras,
        notaMedia: media((c) => c.nota),
        notaMinima: Math.min(...caps.map((c) => c.nota)),
        capitulosAbaixoDe80: caps.filter((c) => c.nota < 80).length,
        nucleosPorCapitulo: media((c) => c.barthes.nucleos),
        sumariosPorCapitulo: media((c) => c.genette.sumario),
        analepsesPorCapitulo: media((c) => c.genette.analepses),
        falaPercentual: media((c) => c.fala),
        coberturaZwaan: media((c) => c.zwaan.cobertura),
        repeticaoEntreCapitulos: { primeiro10: +(entre.slice(1, 10).reduce((a, b) => a + b, 0) / Math.max(1, Math.min(9, entre.length - 1))).toFixed(1), ultimos10: +(entre.slice(-10).reduce((a, b) => a + b, 0) / Math.min(10, entre.length)).toFixed(1) },
        titulosDistintos: titulos.size,
        funcoesPropp: prop,
        tensao,
        trechosMonotonos: monotonia
      }
    };
  }

  // engine/src/index.js
  function registroPadrao() {
    const r = criarRegistro();
    for (const nome of FUNCOES) r.registrar(nome, DETECTORES[nome]);
    return r;
  }
  function pessoaDoNarrador(frases, pres) {
    let primeira = 0;
    let narr = 0;
    frases.forEach((f, i) => {
      if (f.tipo !== "narracao") return;
      narr++;
      if (pres[i].primeiraPessoa > 0) primeira++;
    });
    return narr && primeira / narr >= 0.2 ? 1 : 3;
  }
  function analisar(texto, opcoes = {}) {
    const limiar = opcoes.limiar ?? LIMIAR_PADRAO;
    const limiares = opcoes.limiares || {};
    const ligadas = new Set(opcoes.funcoes || FUNCOES);
    const registro = opcoes.registro || registroPadrao();
    const base2 = segmentar(String(texto || ""));
    marcarItalicos(base2, opcoes.italicos || []);
    const ident = identificarPersonagens(base2, opcoes.personagens || []);
    const personagens = ident.mapa;
    for (const [k, v] of detectarPersonagens(base2, opcoes.personagens || [])) if (!personagens.has(k)) personagens.set(k, v);
    const pres = base2.map((f) => preprocessar(f, personagens));
    const narrador = { pessoa: opcoes.pessoa || pessoaDoNarrador(base2, pres) };
    const mundo2 = opcoes.mundo === false ? null : reconhecerMundo(base2, ident, narrador);
    const extras = Array.isArray(opcoes.termosExtras) ? opcoes.termosExtras.filter((x) => x && x.chave && x.termo) : [];
    const ctx = {
      personagens,
      narrador,
      focoAtual: narrador.pessoa === 1 ? "narrador" : null,
      ultimaMente: null,
      ultimoNome: null,
      ultimoPorGenero: { m: null, f: null },
      resolverPronome(p) {
        const g = p === "ele" || p === "eles" || p === "dele" ? "m" : p === "ela" || p === "elas" || p === "dela" ? "f" : null;
        if (!g) return null;
        const c = ctx.ultimoPorGenero[g];
        if (c) return c;
        const gf = ident.genero.get(ctx.focoAtual);
        return ctx.focoAtual && (!gf || gf === g) ? ctx.focoAtual : null;
      },
      anterior: null,
      depoisDeQuebra: true
    };
    const frases = base2.map((f, i) => {
      const brutos = registro.executar(f, pres[i], ctx);
      if (brutos.interiorizar?.modo === 2 && brutos.interiorizar.score >= limiar && brutos.avaliar) {
        brutos.avaliar = { ...brutos.avaliar, score: brutos.avaliar.score * 0.5, pistas: [...brutos.avaliar.pistas, "(atenuado: juízo da personagem no indireto livre)"] };
        if (brutos.descrever) brutos.descrever = { ...brutos.descrever, score: brutos.descrever.score * 0.7, pistas: [...brutos.descrever.pistas, "(atenuado: dentro do pensamento)"] };
      }
      for (const nome of ["expor", "descrever"]) {
        const b = brutos[nome];
        if (b && b.score > 0 && b.score < 0.55 && (b.pistas || []).filter((p) => !p.startsWith("(")).length < 2) {
          brutos[nome] = { ...b, score: b.score * 0.7, pistas: [...b.pistas, "(atenuado: sinal único)"] };
        }
      }
      const funcoes = {};
      for (const nome of FUNCOES) {
        const r = ligadas.has(nome) && brutos[nome] ? brutos[nome] : funcaoVazia();
        funcoes[nome] = { ...r, ativo: r.score >= (limiares[nome] ?? limiar) };
      }
      const lex = f.tipo === "quebra" || f.tipo === "titulo" ? { porSub: {}, achados: [] } : casar(f.texto, extras);
      votarPorEntidades(lex, mundo2 ? mundo2.mencoesPorFrase[i] : []);
      aplicarBiblioteca(funcoes, lex, f, pres[i], limiar, limiares, ligadas);
      falaLivre(funcoes, f, pres[i], narrador, limiar);
      reforcoPorTerceiroNivel(funcoes, lex, f, limiar, limiares, ligadas, mundo2 ? mundo2.mencoesPorFrase[i] : []);
      const foc = funcoes.focalizar;
      if (foc.quem && (foc.ativo || !ctx.focoAtual)) {
        ctx.focoAtual = foc.quem;
        foc.marcado = foc.ativo;
      } else {
        foc.quem = ctx.focoAtual;
        foc.marcado = false;
        foc.ativo = false;
      }
      const intr = funcoes.interiorizar;
      if (intr.ativo) {
        if (!intr.quem) intr.quem = ctx.focoAtual;
        if (intr.quem) ctx.ultimaMente = intr.quem;
        if (!ctx.focoAtual && intr.quem && intr.modo >= 2) {
          ctx.focoAtual = intr.quem;
          foc.quem = intr.quem;
        }
      } else {
        intr.quem = null;
        intr.modo = null;
      }
      const ordenadas = FUNCOES.map((n) => [n, funcoes[n].score]).sort((a, b) => b[1] - a[1]);
      let dominante = ordenadas[0][1] > 0 ? ordenadas[0][0] : f.tipo === "dialogo" ? "representar" : "representar";
      if (f.tipo === "quebra" || f.tipo === "titulo") dominante = funcoes.focalizar.marcado ? "focalizar" : "estruturar";
      const confianca = Math.max(0, ordenadas[0][1] - ordenadas[1][1]);
      for (const n of FUNCOES) if (!funcoes[n].ativo) funcoes[n].subtipo = null;
      for (const n of FUNCOES) {
        const fn = funcoes[n];
        if (!fn.ativo || !fn.subtipo || !lex.n3) continue;
        const cont = {};
        for (const x of lex.n3) if (x.chave3.startsWith(`${n}.${fn.subtipo}.`)) cont[x.chave3] = (cont[x.chave3] || 0) + 1;
        const melhor = Object.entries(cont).sort((a, b) => b[1] - a[1])[0];
        if (melhor) fn.subsubtipo = melhor[0].split(".")[2];
      }
      const frase = {
        indice: i,
        texto: f.texto,
        inicio: f.inicio,
        fim: f.fim,
        paragrafo: f.paragrafo,
        tipo: f.tipo,
        ...f.italicos ? { italicos: f.italicos } : {},
        funcoes,
        termos: lex.achados.filter((a) => !a.entidade).slice(0, 12).map((a) => ({ chave: a.chave, termo: a.termo })),
        ...lex.n3 && lex.n3.length ? { narrativa: [...new Set(lex.n3.map((x) => x.chave3))] } : {},
        entidades: mundo2 ? mundo2.mencoesPorFrase[i].map((m) => ({ nome: m.nome, categoria: m.categoria, subtipo: m.subtipo, ini: m.ini, fim: m.fim })) : [],
        dominante,
        confianca: Math.round(confianca * 100) / 100
      };
      if (f.tipo === "narracao" && pres[i].nomes.length) {
        ctx.ultimoNome = pres[i].nomes[0].nome;
        for (const n of [...pres[i].nomes].reverse()) {
          const g = ident.genero.get(n.nome);
          if (g) ctx.ultimoPorGenero[g] = n.nome;
        }
        const g0 = ident.genero.get(pres[i].nomes[0].nome);
        if (g0) ctx.ultimoPorGenero[g0] = pres[i].nomes[0].nome;
      }
      if (f.tipo === "quebra") ctx.focoAtual = narrador.pessoa === 1 ? "narrador" : ctx.focoAtual;
      ctx.depoisDeQuebra = f.tipo === "quebra" || f.tipo === "titulo" ? true : ctx.depoisDeQuebra && f.tipo !== "narracao";
      ctx.anterior = f;
      return frase;
    });
    preencherFocoDaCena(frases);
    marcarGanchos(frases);
    marcarRepeticoes(frases);
    const transicoes = calcularTransicoes(frases);
    const resultado = {
      versao: VERSAO,
      narrador,
      personagens: [...new Set(personagens.values())],
      elenco: ident.lista.map((p) => ({ ...p, noFoco: 0, naMente: 0 })),
      frases,
      transicoes,
      cenas: cenas(frases, ident.genero),
      mundo: mundo2 ? { entidades: mundo2.entidades, porCategoria: mundo2.porCategoria, relacoes: mundo2.relacoes } : null,
      estatisticas: estatisticas(frases, transicoes)
    };
    const narr = frases.filter((f) => f.tipo === "narracao").length || 1;
    const maxMenc = Math.max(1, ...resultado.elenco.map((p) => p.mencoes));
    for (const p of resultado.elenco) {
      p.noFoco = resultado.estatisticas.focalizadores[p.nome] || 0;
      p.naMente = frases.filter((f) => f.funcoes.interiorizar.quem === p.nome).length;
      p.papel = p.tipo !== "personagem" ? null : (p.noFoco / narr >= 0.3 || p.mencoes === maxMenc) && p.mencoes >= 2 ? "principal" : p.mencoes >= 3 || p.falas >= 2 ? "secundário" : "figurante";
      const fi = mundo2 && mundo2.entidades.find((e) => e.categoria === "personagem" && e.nome === p.nome);
      if (fi) {
        p.natureza = fi.natureza || p.criatura || "pessoa";
        p.atributos = fi.atributos;
      }
      p.relacoes = mundo2 ? mundo2.relacoes.filter((r) => r.a === p.nome || r.b === p.nome).slice(0, 6) : [];
    }
    if (opcoes.eventos !== false && mundo2) {
      resultado.eventos = extrairEventos(frases, ident, mundo2, narrador);
      for (const f of frases) f.eventos = [];
      for (const e of resultado.eventos.eventos) frases[e.frase].eventos.push(e.id);
      for (const p of resultado.elenco) {
        const meus = resultado.eventos.eventos.filter((e) => e.agente === p.nome && !e.relatado);
        p.acoes = meus.length;
        p.nucleos = meus.filter((e) => e.nucleo).length;
        p.ondeEsta = resultado.eventos.posicoes[p.nome] || null;
      }
    } else resultado.eventos = null;
    if (opcoes.camadas !== false) resultado.camadas = calcularCamadas(resultado);
    if (resultado.camadas && opcoes.estrutura !== false) resultado.estrutura = detectarEstrutura(resultado);
    if (resultado.eventos) resultado.correferencia = resolverCorreferencia(resultado, opcoes.personagens || []);
    if (resultado.camadas && resultado.eventos && opcoes.continuidade !== false) resultado.continuidade = construirMundo(resultado, opcoes.mundoAnterior || null);
    if (opcoes.sugestoes !== false) resultado.sugestoes = sugerir(resultado);
    return resultado;
  }
  function marcarItalicos(frases, faixas) {
    if (!faixas.length) return;
    for (const f of frases) {
      const trechos = [];
      for (const [a, b] of faixas) {
        const ini = Math.max(a, f.inicio);
        const fim = Math.min(b, f.fim);
        if (fim > ini) trechos.push(f.texto.slice(ini - f.inicio, fim - f.inicio));
      }
      if (trechos.length) f.italicos = trechos;
    }
  }
  function preencherFocoDaCena(frases) {
    let inicio = 0;
    const fechar = (fim) => {
      const primeira = frases.slice(inicio, fim).find((f) => f.funcoes.focalizar.quem);
      if (!primeira) return;
      for (let k = inicio; k < fim && !frases[k].funcoes.focalizar.quem; k++) {
        if (frases[k].tipo !== "quebra") frases[k].funcoes.focalizar.quem = primeira.funcoes.focalizar.quem;
      }
    };
    frases.forEach((f, i) => {
      if (f.tipo === "quebra" || f.tipo === "titulo") {
        fechar(i);
        inicio = i + 1;
      }
    });
    fechar(frases.length);
  }
  function valorDe(frase, nome) {
    const f = frase.funcoes[nome];
    if (nome === "focalizar" || nome === "interiorizar") return f.quem || null;
    return Boolean(f.ativo);
  }
  function calcularTransicoes(frases) {
    const porFuncao = {};
    for (const nome of FUNCOES) {
      porFuncao[nome] = [];
      let anterior;
      let antesDaUltimaMudanca;
      let temAntesDaMudanca = false;
      frases.forEach((f, i) => {
        f.transicoes = f.transicoes || {};
        const v = valorDe(f, nome);
        if (i === 0) {
          f.transicoes[nome] = "mantem";
          anterior = v;
          return;
        }
        let tipo;
        if (v === anterior) tipo = "mantem";
        else if (temAntesDaMudanca && v === antesDaUltimaMudanca) tipo = "alterna";
        else tipo = "muda";
        f.transicoes[nome] = tipo;
        if (tipo !== "mantem") {
          porFuncao[nome].push({ de: i - 1, para: i, tipo, antes: anterior, depois: v });
          antesDaUltimaMudanca = anterior;
          temAntesDaMudanca = true;
        }
        anterior = v;
      });
    }
    return porFuncao;
  }
  function estatisticas(frases, transicoes) {
    const total = frases.length;
    const ativas = {};
    const dominantes = {};
    for (const n of FUNCOES) {
      ativas[n] = 0;
      dominantes[n] = 0;
    }
    const focalizadores = {};
    const modos = { 1: 0, 2: 0, 3: 0 };
    for (const f of frases) {
      for (const n of FUNCOES) if (f.funcoes[n].ativo) ativas[n]++;
      dominantes[f.dominante]++;
      const q = f.funcoes.focalizar.quem;
      if (q) focalizadores[q] = (focalizadores[q] || 0) + 1;
      const m = f.funcoes.interiorizar.modo;
      if (m) modos[m]++;
    }
    const foco = transicoes.focalizar || [];
    return {
      totalFrases: total,
      ativas,
      dominantes,
      focalizadores,
      modosInteriorizacao: modos,
      mudancasDeFoco: foco.filter((t) => t.tipo === "muda" && t.antes).length,
      alternanciasDeFoco: foco.filter((t) => t.tipo === "alterna").length
    };
  }
  function paraGabarito(resultado, fonte = "") {
    return {
      fonte,
      versaoMotor: resultado.versao,
      frases: resultado.frases.map((f) => ({
        texto: f.texto,
        funcoes: FUNCOES.filter((n) => f.funcoes[n].ativo),
        dominante: f.dominante,
        focalizador: f.funcoes.focalizar.quem || null,
        interiorizado: f.funcoes.interiorizar.quem || null,
        modo: f.funcoes.interiorizar.modo || null,
        ...f.corrigida ? { corrigida: true } : {}
      }))
    };
  }
  function promptParaIA(resultado, indices) {
    const linhas = indices.map((i) => {
      const f = resultado.frases[i];
      const ctxAnt = resultado.frases[i - 1]?.texto || "";
      return `#${i} [contexto: "${ctxAnt.slice(0, 160)}"]
"${f.texto}"`;
    });
    return [
      "Você é um narratólogo. Para cada frase de ficção abaixo, diga quais destas 8 funções do narrador ela cumpre:",
      "representar (ação/fala em cena), expor (contexto, passado anterior, regras), enunciar (o narrador se mostra, fala com o leitor),",
      "descrever (espaço, aparência, sensação), interiorizar (entra na mente de alguém), estruturar (corte, transição de tempo/lugar),",
      "focalizar (marca por quais olhos se vê), avaliar (juízo de valor do narrador).",
      "Para interiorizar, diga o modo: 1 psiconarração, 2 indireto livre, 3 pensamento citado.",
      `Personagens conhecidos: ${resultado.personagens.join(", ") || "nenhum"}.`,
      'Responda SÓ com JSON: [{"i": número, "funcoes": [..], "dominante": "..", "focalizador": "nome ou null", "interiorizado": "nome ou null", "modo": 1|2|3|null}]',
      "",
      ...linhas
    ].join("\n");
  }
  async function refinarComIA(resultado, chamarLLM, opcoes = {}) {
    const limiar = opcoes.limiar ?? 0.2;
    const max = opcoes.maxFrases ?? 40;
    const indices = resultado.frases.filter((f) => f.tipo === "narracao" && f.confianca < limiar).slice(0, max).map((f) => f.indice);
    if (!indices.length) return { resultado, revisadas: 0 };
    const resposta = await chamarLLM(promptParaIA(resultado, indices));
    const json = String(resposta).match(/\[[\s\S]*\]/);
    if (!json) throw new Error("A IA não devolveu JSON");
    const itens = JSON.parse(json[0]);
    let revisadas = 0;
    for (const it of itens) {
      const f = resultado.frases[it.i];
      if (!f || !Array.isArray(it.funcoes)) continue;
      for (const n of FUNCOES) {
        const ativo = it.funcoes.includes(n);
        f.funcoes[n].ativo = ativo;
        if (ativo) f.funcoes[n].score = Math.max(f.funcoes[n].score, 0.6);
      }
      if (FUNCOES.includes(it.dominante)) f.dominante = it.dominante;
      if (it.focalizador !== void 0) f.funcoes.focalizar.quem = it.focalizador || f.funcoes.focalizar.quem;
      f.funcoes.interiorizar.quem = it.interiorizado || null;
      f.funcoes.interiorizar.modo = it.modo || null;
      f.fonte = "ia";
      revisadas++;
    }
    resultado.transicoes = calcularTransicoes(resultado.frases);
    resultado.estatisticas = estatisticas(resultado.frases, resultado.transicoes);
    return { resultado, revisadas };
  }
  var NAO_NOMES2 = /* @__PURE__ */ new Set(["Ontem", "Hoje", "Amanhã", "Lá", "Aqui", "Ali", "Agora", "Então", "Depois", "Antes", "Nunca", "Sempre", "Talvez", "Ninguém", "Alguém", "Todos", "Tudo"]);
  function sugerirPersonagens(texto, conhecidos = []) {
    const ja = /* @__PURE__ */ new Set();
    for (const e of conhecidos) for (const f of String(e).split("|")) ja.add(f.trim().toLowerCase());
    const conta2 = /* @__PURE__ */ new Map();
    for (const f of segmentar(String(texto || ""))) {
      if (f.tipo === "quebra") continue;
      const ws = palavras(f.texto);
      ws.forEach((w, i) => {
        if (!/^[A-ZÀ-Ý][a-zà-ÿ]{2,}$/.test(w) || STOPWORDS_NOMES.has(w) || NAO_NOMES2.has(w) || ja.has(w.toLowerCase())) return;
        const prox = ws[i + 1] || "";
        const sujeito = i === 0 && ["perfeito", "imperfeito", "mais_que_perfeito"].includes(tempoDe(prox));
        if (i > 0 || sujeito || f.tipo === "titulo") conta2.set(w, (conta2.get(w) || 0) + 1);
      });
    }
    return [...conta2.entries()].sort((a, b) => b[1] - a[1]).map(([nome, vezes]) => ({ nome, vezes }));
  }
  function calibrarLimiares(pares, base2 = LIMIAR_PADRAO) {
    const out = {};
    for (const n of FUNCOES) {
      let fp = 0, fn = 0;
      for (const { antes, depois } of pares) {
        const a = antes.includes(n), d = depois.includes(n);
        if (a && !d) fp++;
        if (!a && d) fn++;
      }
      const total = fp + fn;
      if (total < 2) continue;
      const ajuste = Math.max(-0.15, Math.min(0.2, 0.05 * (fp - fn)));
      if (ajuste) out[n] = Math.round((base2 + ajuste) * 100) / 100;
    }
    return out;
  }
  var VOTO_ENTIDADE = {
    lugar: "descrever.topografia",
    objeto: "descrever.objeto",
    corpo: "descrever.prosopografia",
    tempo: "descrever.cronografia",
    "natureza.fenomeno": "descrever.cronografia",
    "natureza.materia": "descrever.sensorial",
    poder: "expor.regra_mundo",
    grupo: "expor.relacao"
  };
  function votarPorEntidades(lex, mencoes) {
    for (const m of mencoes || []) {
      const ch = VOTO_ENTIDADE[`${m.categoria}.${m.subtipo}`] || VOTO_ENTIDADE[m.categoria];
      if (!ch) continue;
      lex.porSub[ch] = (lex.porSub[ch] || 0) + 0.3;
      lex.achados.push({ chave: ch, termo: m.nome, peso: 0.3, tipo: "e", entidade: true });
    }
  }
  function falaLivre(funcoes, f, pre, narrador, limiar) {
    if (f.tipo !== "narracao" || narrador.pessoa !== 3 || f.italicos?.length) return;
    if (!u(/\b(eu|me|mim|comigo|meu|minha|meus|minhas|você|vocês|te|teu|tua|contigo)\b/i).test(f.texto)) return;
    const r = funcoes.representar;
    r.score = Math.max(r.score, 0.55);
    r.ativo = r.score >= limiar;
    r.subtipo = "fala_livre";
    r.pistas = [...r.pistas || [], "1ª ou 2ª pessoa sem travessão (fala direta livre)"];
    if (funcoes.enunciar.ativo && !funcoes.enunciar.pistas.some((p) => p.includes("leitor"))) {
      funcoes.enunciar.score *= 0.5;
      funcoes.enunciar.ativo = funcoes.enunciar.score >= limiar;
    }
  }
  function marcarRepeticoes(frases) {
    const sinal2 = (t) => new Set(t.toLowerCase().match(/[a-zà-ÿ]{4,}/g) || []);
    const conj2 = frases.map((f) => f.tipo === "narracao" ? sinal2(f.texto) : /* @__PURE__ */ new Set());
    for (let i = 0; i < frases.length; i++) {
      if (conj2[i].size < 4) continue;
      for (let j = 0; j < i - 2; j++) {
        if (conj2[j].size < 4) continue;
        let n = 0;
        for (const w of conj2[i]) if (conj2[j].has(w)) n++;
        const jac = n / (conj2[i].size + conj2[j].size - n);
        if (jac >= 0.55) {
          const e = frases[i].funcoes.estruturar;
          e.score = Math.max(e.score, 0.5);
          e.ativo = true;
          e.subtipo = "repeticao";
          e.pistas = [...e.pistas || [], `retoma a frase ${j + 1}`];
          frases[i].repete = j;
          break;
        }
      }
    }
  }
  var PISTA_SUBTIPO = {
    expor: [["passado anterior", "antecedente"], ["mais-que-perfeito", "antecedente"], ["regra", "regra_mundo"], ["causal", "causa"], ["fonte", "rumor"], ["generalização", "antecedente"]],
    descrever: [["sensorial", "sensorial"], ["espaço", "topografia"], ["comparação", "atmosfera"], ["estado", "topografia"], ["durativo", "topografia"]],
    enunciar: [["leitor", "apelo_leitor"], ["própria narração", "metanarrativa"], ["presente da narração", "intrusao"], ["1ª pessoa", "intrusao"]],
    avaliar: [["moral", "moral"], ["ironia", "ironia"], ["modalizador", "modalizacao"], ["comparação", "comparacao"], ["juízo", "juizo"]],
    interiorizar: [["emoção", "emocao"], ["memória", "pensamento"], ["pergunta", "duvida"], ["pensamento", "pensamento"], ["citado", "pensamento"], ["interjeição", "pensamento"], ["fragmento", "pensamento"]],
    focalizar: [["cabeçalho", "cabecalho"], ["percepção", "percepcao"], ["explícita", "explicito"], ["abre a cena", "percepcao"]],
    representar: [["fala", "fala_direta"], ["ação", "acao"]]
  };
  var LIGA_ESTADO = u(/\b(estava|estavam|está|estão|ficou|ficaram|ficava|sentia|sentiu|sentiam|parecia|pareciam|andava|tomad[oa]s? de|chei[oa]s? de|de)\s+(\p{L}+\s+)?$/iu);
  var PERGUNTA_A_SI = u(/\b(perguntou-se|perguntava-se|se perguntou|se perguntava|questionou-se|se questionava|indagou-se|se indagava)\b/i);
  function reforcoPorTerceiroNivel(funcoes, lex, f, limiar, limiares, ligadas, mencoes = []) {
    if (f.tipo !== "narracao" || !ligadas.has("interiorizar")) return;
    const n3 = lex.n3 || [];
    const toks = [...f.texto.matchAll(/[\p{L}]+(?:-[\p{L}]+)*/gu)];
    const it = funcoes.interiorizar;
    const acende = (sub, termo, pos, score) => {
      if (!it.ativo) {
        it.score = Math.max(it.score, score);
        it.ativo = it.score >= (limiares.interiorizar ?? limiar);
        it.modo = it.modo || 1;
        it.subtipo = sub;
      }
      it.pistas = [...it.pistas || [], `interior pelo léxico: ${termo}`];
      if (!it.quem && pos != null && toks[pos]) {
        const ini = f.inicio + toks[pos].index;
        const m = mencoes.find((x) => (x.categoria === "personagem" || x.categoria === "criatura") && x.fim <= ini);
        if (m) it.quem = m.nome;
      }
    };
    const estado = n3.find((x) => /^interiorizar\.(emocao|corpo)\./.test(x.chave3) && (x.classe !== "verbo" || x.participio) && toks[x.pos] && LIGA_ESTADO.test(f.texto.slice(0, toks[x.pos].index)));
    if (estado) {
      acende(estado.chave3.split(".")[1], estado.termo, estado.pos, 0.5);
      return;
    }
    const ehNome = (x) => toks[x.pos] && mencoes.some((m) => m.categoria === "personagem" && m.ini <= f.inicio + toks[x.pos].index && m.fim >= f.inicio + toks[x.pos].index + toks[x.pos][0].length);
    const verbo = n3.find((x) => x.forte && x.chave3.startsWith("interiorizar.") && !x.chave3.startsWith("interiorizar.emocao.") && x.classe === "verbo" && !x.participio && !ehNome(x));
    if (verbo && !/(^|[^\p{L}])vocês?(?![\p{L}])/iu.test(f.texto.slice(0, toks[verbo.pos] ? toks[verbo.pos].index : 0))) {
      acende(verbo.chave3.split(".")[1], verbo.termo, verbo.pos, 0.45);
      return;
    }
    if (PERGUNTA_A_SI.test(f.texto)) acende("duvida", "pergunta a si mesmo", 0, 0.5);
  }
  function aplicarBiblioteca(funcoes, lex, f, pre, limiar, limiares, ligadas) {
    const porFuncao = {};
    const forca = {};
    for (const a of lex.achados) {
      const [fn, sub] = a.chave.split(".");
      (porFuncao[fn] || (porFuncao[fn] = {}))[sub] = ((porFuncao[fn] || {})[sub] || 0) + a.peso;
      forca[fn] = (forca[fn] || 0) + a.peso * (a.tipo === "l" ? 1 : a.tipo === "v" ? 0.7 : a.tipo === "x" ? 0.2 : 0.35);
    }
    for (const nome of FUNCOES) {
      const fn = funcoes[nome];
      if (!ligadas.has(nome)) continue;
      const subs = porFuncao[nome] || {};
      const nAchados = lex.achados.filter((x) => x.chave.startsWith(nome + ".") && x.tipo !== "x").length;
      const soma = nome === "descrever" && nAchados < 2 ? 0 : forca[nome] || 0;
      const indiretoLivre = funcoes.interiorizar.ativo && funcoes.interiorizar.modo === 2;
      const pode = (f.tipo === "narracao" || f.tipo === "dialogo" && nome === "representar") && nome !== "focalizar" && nome !== "estruturar" && !(nome === "avaliar" && indiretoLivre);
      if (pode && soma > 0 && fn.score > 0.12) {
        fn.score = 1 - (1 - fn.score) * Math.exp(-0.22 * Math.min(soma, 3));
        fn.ativo = fn.score >= (limiares[nome] ?? limiar);
      }
      const loc = lex.achados.filter((a) => a.chave.startsWith(nome + ".") && a.tipo === "l" && (nome !== "estruturar" || a.pos <= 1 || a.chave === "estruturar.prolepse")).reduce((s, a) => s + a.peso, 0);
      if (f.tipo === "narracao" && loc >= 1.2 && !(nome === "avaliar" && indiretoLivre)) {
        const base2 = 1 - Math.exp(-0.4 * Math.min(loc, 4));
        if (base2 > fn.score) {
          fn.score = base2;
          fn.pistas = [...fn.pistas || [], "locução da biblioteca"];
          fn.ativo = fn.score >= (limiares[nome] ?? limiar);
        }
      }
      let sub = null;
      const ordem = Object.entries(subs).sort((a, b) => b[1] - a[1]);
      if (ordem.length) sub = ordem[0][0];
      if (nome === "representar") {
        if (f.tipo === "dialogo") sub = "fala_direta";
        else if (!sub || sub === "fala_direta" && !subs.fala_relatada) sub = subs.fala_relatada ? "fala_relatada" : sub === "fala_direta" ? "fala_relatada" : sub || "acao";
      }
      if (nome === "estruturar" && fn.marca) {
        sub = { quebra: "quebra", titulo: "titulo", analepse: "analepse", prolepse: "prolepse" }[fn.marca] || (fn.marca === "transicao" ? subs.transicao_espaco ? "transicao_espaco" : subs.paralela ? "paralela" : "elipse" : sub);
      }
      if (nome === "focalizar" && f.tipo === "titulo" && fn.quem) sub = "cabecalho";
      if (nome === "interiorizar" && pre.pergunta && f.tipo === "narracao" && !subs.memoria) sub = "duvida";
      if (!sub) {
        for (const [pista, s] of PISTA_SUBTIPO[nome] || []) if ((fn.pistas || []).some((p) => p.includes(pista))) {
          sub = s;
          break;
        }
      }
      if (!sub && fn.ativo) sub = Object.keys(TAXONOMIA[nome].subtipos)[0];
      fn.subtipo = fn.ativo ? sub : null;
      if (fn.ativo && Object.keys(subs).length) fn.subtiposVotos = subs;
    }
  }
  function marcarGanchos(frases) {
    for (let i = 0; i < frases.length; i++) {
      const f = frases[i];
      const prox = frases[i + 1];
      const fimDeCena = !prox || prox.tipo === "quebra" || prox.tipo === "titulo";
      if (!fimDeCena || f.tipo !== "narracao") continue;
      const tenso = /(\.\.\.|…|!)["”»]?$/.test(f.texto) || u(/\b(de repente|foi quando|até que|e então|então,? (a|o) )/i).test(f.texto);
      if (!tenso) continue;
      const e = f.funcoes.estruturar;
      e.score = Math.max(e.score, 0.5);
      e.ativo = true;
      e.subtipo = "gancho";
      e.pistas = [...e.pistas || [], "fim de cena com tensão"];
    }
  }
  function cenas(frases) {
    const out = [];
    let ini = 0;
    const fechar = (fim) => {
      const fr = frases.slice(ini, fim).filter((f) => f.tipo === "narracao" || f.tipo === "dialogo");
      if (!fr.length) return;
      const mentes = new Set(fr.map((f) => f.funcoes.interiorizar.quem).filter(Boolean));
      const focos = new Set(fr.filter((f) => f.tipo === "narracao").map((f) => f.funcoes.focalizar.quem).filter(Boolean));
      const marcas = fr.filter((f) => f.funcoes.focalizar.ativo).length;
      let regime;
      if (mentes.size >= 2) regime = "zero";
      else if (focos.size >= 2) regime = "interna variável";
      else if (!mentes.size && !marcas) regime = "externa";
      else regime = "interna fixa";
      const cont = {};
      for (const f of fr) for (const c of f.narrativa || []) cont[c] = (cont[c] || 0) + 1;
      const top = (prefixo) => Object.entries(cont).filter(([k]) => k.startsWith(prefixo)).sort((a, b) => b[1] - a[1]).map(([k, v]) => ({ chave: k, nome: nome3(k), vezes: v }));
      const pontos = ATMOSFERAS.map((a) => ({ nome: a.nome, p: a.sinais.reduce((s, x) => s + Object.entries(cont).filter(([k]) => k.endsWith("." + x)).reduce((t, [, v]) => t + v, 0), 0) })).sort((a, b) => b.p - a.p);
      const perfil = {
        emocoes: top("interiorizar.emocao.").slice(0, 4),
        sentidos: [...top("focalizar.percepcao."), ...top("descrever.sensorial.")].slice(0, 5),
        acao: [...top("representar.movimento."), ...top("representar.acao."), ...top("representar.gesto.")].slice(0, 4),
        juizo: top("avaliar.juizo."),
        atmosfera: pontos[0] && pontos[0].p >= 2 ? pontos[0].nome : null
      };
      out.push({ inicio: fr[0].indice, fim: fr[fr.length - 1].indice, regime, focalizadores: [...focos], mentes: [...mentes], perfil });
    };
    frases.forEach((f, i) => {
      if (f.tipo === "quebra") {
        fechar(i);
        ini = i + 1;
      }
    });
    fechar(frases.length);
    return out;
  }
  return __toCommonJS(index_exports);
})();
