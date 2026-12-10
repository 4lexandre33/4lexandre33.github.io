// ==UserScript==
// @name         Motor narrativo — funções do narrador
// @namespace    motor-narrativo
// @version      0.9.0
// @description  Marca, frase a frase, as 8 funções do narrador (representar, expor, enunciar, descrever, interiorizar, estruturar, focalizar, avaliar) e mostra onde o foco muda, se mantém ou alterna.
// @match        https://archiveofourown.org/*
// @match        https://www.spiritfanfics.com/*
// @match        https://spiritfanfics.com/*
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_xmlhttpRequest
// @grant        GM_getResourceText
// @resource     lexico https://4lexandre33.github.io/motor-narrativo/lexico.txt
// @resource     afixos https://4lexandre33.github.io/motor-narrativo/afixos.txt
// @resource     relacoes https://4lexandre33.github.io/motor-narrativo/relacoes.txt
// @connect      api.anthropic.com
// @run-at       document-idle
// @noframes
// ==/UserScript==

(() => {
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
  var VERSAO = "0.9.0";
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
  var TITULO = u(/^\s*(cap[íi]tulo|chapter|parte|pr[óo]logo|ep[íi]logo|interl[úu]dio)\b.{0,60}$/i);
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
    const base = p.replace(/-(se|me|te|lhe|lhes|nos|o|a|os|as)$/, "");
    if (/(aria|eria|iria|ariam|eriam|iriam)$/.test(base)) return "futuro_pret";
    if (/(ava|avam|áva|ávamos)$/.test(base)) return "imperfeito";
    if (/[^aeiou](ia|iam)$/.test(base) && base.length > 4) return "imperfeito";
    if (/(ou|eu|iu|aram|eram|iram|ôs)$/.test(base) && base.length > 3) return "perfeito";
    if (/(ara|era|ira)$/.test(base) && base.length > 5) return "mais_que_perfeito";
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
  var NAO_NOMES = /* @__PURE__ */ new Set(["Ontem", "Hoje", "Amanhã", "Lá", "Aqui", "Ali", "Agora", "Então", "Depois", "Antes", "Nunca", "Sempre", "Talvez", "Ninguém", "Alguém", "Todos", "Tudo", "Nada", "Cada", "Sim", "Não", "Caro", "Cara", "Querido", "Querida", "Finalmente", "Rápido", "Teimoso", "Mais", "Menos", "Por", "Pra", "Mal", "Será", "Certo", "Errado", "Ótimo", "Claro"]);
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
        for (const p of f.split(/\s+/)) if (p.length > 2) ligar(p, formas2[0]);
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
    const lista5 = [];
    for (const r of C.values()) {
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
      const chave = classe === "P" ? w : w.toLowerCase();
      const ent = { c: classe, s, i: inf || void 0, f: fl || void 0, m: mu || void 0, g: gen || void 0, n: n3 || void 0, nf: n3f || void 0 };
      const ja = lex.get(chave);
      if (!ja || classe === "V") lex.set(chave, ent);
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
      const base = w.slice(0, -suf.length);
      for (const t of troca) {
        const cand = base + t;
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
  function sufixos(w, exigeCross) {
    const out = [];
    for (let L2 = Math.min(MAX_SFX, w.length - 1); L2 >= 0; L2--) {
      const rs = SFX.get(L2 ? w.slice(-L2) : "");
      if (!rs) continue;
      const base = w.slice(0, w.length - L2);
      for (const r of rs) {
        if (exigeCross && !r.cross) continue;
        const stem = base + r.strip;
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
    const [, raiz, conj] = m;
    const raizes = (st) => [st, st.replace(/qu$/, "c"), st.replace(/gu$/, "g"), st.replace(/c$/, "ç"), st.replace(/ç$/, "c"), st.replace(/j$/, "g")];
    for (const [tempo, s] of Object.entries(TEMPOS[conj])) {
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
    const [, raiz, conj] = m;
    const lista5 = (TEMPOS[conj][tempo] || "").split(" ");
    if (!lista5[0]) return null;
    const suf = lista5.length === 6 ? lista5[i] : lista5[0];
    let r = raiz;
    if (conj === "ar" && /^[eé]/.test(suf)) r = r.replace(/c$/, "qu").replace(/g$/, "gu").replace(/ç$/, "c");
    if (conj !== "ar" && /^[oa]/.test(suf)) r = r.replace(/c$/, "ç").replace(/g$/, "j");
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
  function verboDe(base) {
    const as = analisesDaForma(base).filter((a2) => a2.e.c === "V" && (a2.flag === null || CONJ.has(a2.flag) || a2.flag >= ""));
    if (!as.length) return null;
    const a = escolher(base, as);
    const r = descrever(base, a, as);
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
    const chave = String(palavra);
    if (CACHE.has(chave)) return CACHE.get(chave);
    let r = null;
    if (SFX) {
      if (/^[A-ZÀ-Ý]/.test(chave) && LEX.get(chave)?.c === "P") r = res(chave, LEX.get(chave), "nome");
      else {
        const w = chave.toLowerCase();
        let as = analisesDaForma(w);
        if (w.includes("-") && (!as.length || as.every((x) => x.e.c !== "V" || x.flag === null || !CONJ.has(x.flag)))) {
          const rp = analisarComPronome(w);
          if (rp) {
            CACHE.set(chave, rp);
            return rp;
          }
        } else if (w.includes("-") && as.length) {
          const rp = analisarComPronome(w);
          if (rp) {
            CACHE.set(chave, rp);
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
    if (!r) r = analisarHeuristico(chave);
    else if (r.classe === "verbo" && r.traços && /2ª/.test(r.traços.pessoa || "")) {
      const h2 = analisarHeuristico(chave);
      if (h2 && h2.classe !== "verbo") r = h2;
    }
    if (CACHE.size > 5e4) CACHE.clear();
    CACHE.set(chave, r);
    return r;
  }
  var REL = null;
  var VOC = null;
  var RSTATS = null;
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
      antes = antes.replace(/([\p{L}]+)(\s+)$/u, (t, art, esp) => {
        const low = art.toLowerCase();
        const novo = GENERO_INV[low];
        if (!novo) return t;
        const caixa = /^[A-ZÀ-Ý]/.test(art) ? novo.charAt(0).toUpperCase() + novo.slice(1) : novo;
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
    const palavras2 = /* @__PURE__ */ new Map();
    const locucoes = /* @__PURE__ */ new Map();
    const locucoesAbertas = [];
    const add2 = (mapa, k, v) => {
      if (!mapa.has(k)) mapa.set(k, []);
      mapa.get(k).push(v);
    };
    let nTermos = 0;
    for (const [chave, e] of Object.entries(BIBLIOTECA)) {
      const peso = e.peso ?? 1;
      for (const v of lista(e.v)) {
        nTermos++;
        for (const f of formas(v)) add2(palavras2, f, { chave, peso, termo: v, verbo: true });
      }
      for (const p of lista(e.p)) {
        nTermos++;
        add2(palavras2, p.toLowerCase(), { chave, peso: peso * 0.8, termo: p });
      }
      for (const l of e.l || []) {
        nTermos++;
        const specs = l.trim().split(/\s+/).map(especificar);
        const item = { chave, peso: Math.max(1, peso) * 1.2, specs, termo: l };
        if (specs[0].qualquer) locucoesAbertas.push(item);
        else for (const f of specs[0].set) add2(locucoes, f, item);
      }
    }
    indice = { palavras: palavras2, locucoes, locucoesAbertas, nTermos, nFormas: palavras2.size };
    return indice;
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
    const somar = (chave, peso, termo, tipo, pos) => {
      porSub[chave] = (porSub[chave] || 0) + peso;
      achados.push({ chave, termo, peso, tipo, pos });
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
      for (const h2 of hs) {
        if (vistos.has(h2.chave)) continue;
        vistos.add(h2.chave);
        somar(h2.chave, h2.peso, t.w, h2.verbo ? "v" : "p", i);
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
        const chave = SENTIDO_PARA_FUNCAO[a.sentido];
        if (chave && (a.codigo === "V" || a.sentido === "noun.feeling")) somar(chave, 0.5, t.w, "x", i);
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
  function nome3(chave) {
    if (!chave) return "";
    const p = chave.split(".");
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
      const abre = sc.slice(0, 3);
      const orientado = abre.some((f) => ["orientacao", "elipse", "transicao_espaco", "paralela", "analepse"].includes(f.funcoes.estruturar.subtipo) || ["topografia", "cronografia"].includes(f.funcoes.descrever.subtipo));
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
      const base = cont.passado >= cont.presente ? "passado" : "presente";
      if (cont[base] >= 4) {
        let n = 0;
        tempos.forEach((t, i) => {
          if (t && t !== base && n < 4) {
            n++;
            add2({ i, regra: "tempo-verbal", funcao: "estruturar", titulo: `A narração passou para o ${t}`, detalhe: `O texto é narrado no ${base}; aqui os verbos estão no ${t}. Se não for de propósito (presente histórico, um comentário do narrador), volte para o ${base}.` });
          }
        });
      }
    }
    {
      let corrida = [];
      const tam = (f) => (f.texto.match(/[\p{L}]+/gu) || []).length;
      const fecha = () => {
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
          fecha();
          return;
        }
        const t = tam(f);
        if (corrida.length && Math.abs(t - tam(corrida[corrida.length - 1])) > Math.max(5, t * 0.4)) fecha();
        corrida.push(f);
      });
      fecha();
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
  function extrairEventos(frases, ident, mundo, narrador) {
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
      const ments = (mundo ? mundo.mencoesPorFrase[iF] : []).map((m) => ({ ...m, a: m.ini - f.inicio, b: m.fim - f.inicio }));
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
          const onde = sub === "partida" ? null : lugarAlvo ? lugarAlvo.nome : null;
          if (onde || sub === "partida") {
            posicoes.set(agente, onde || "(saiu)");
            historicoPos.push({ frase: iF, quem: agente, onde: onde || "(saiu)" });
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
    const { tempos, minus, palavras: palavras2 } = pre;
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
      [palavras2.length > 35 ? -0.3 : 0, ""]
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
    const base = segmentar(String(texto || ""));
    marcarItalicos(base, opcoes.italicos || []);
    const ident = identificarPersonagens(base, opcoes.personagens || []);
    const personagens = ident.mapa;
    for (const [k, v] of detectarPersonagens(base, opcoes.personagens || [])) if (!personagens.has(k)) personagens.set(k, v);
    const pres = base.map((f) => preprocessar(f, personagens));
    const narrador = { pessoa: opcoes.pessoa || pessoaDoNarrador(base, pres) };
    const mundo = opcoes.mundo === false ? null : reconhecerMundo(base, ident, narrador);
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
    const frases = base.map((f, i) => {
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
      votarPorEntidades(lex, mundo ? mundo.mencoesPorFrase[i] : []);
      aplicarBiblioteca(funcoes, lex, f, pres[i], limiar, limiares, ligadas);
      falaLivre(funcoes, f, pres[i], narrador, limiar);
      reforcoPorTerceiroNivel(funcoes, lex, f, limiar, limiares, ligadas, mundo ? mundo.mencoesPorFrase[i] : []);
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
        entidades: mundo ? mundo.mencoesPorFrase[i].map((m) => ({ nome: m.nome, categoria: m.categoria, subtipo: m.subtipo, ini: m.ini, fim: m.fim })) : [],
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
      mundo: mundo ? { entidades: mundo.entidades, porCategoria: mundo.porCategoria, relacoes: mundo.relacoes } : null,
      estatisticas: estatisticas(frases, transicoes)
    };
    const narr = frases.filter((f) => f.tipo === "narracao").length || 1;
    const maxMenc = Math.max(1, ...resultado.elenco.map((p) => p.mencoes));
    for (const p of resultado.elenco) {
      p.noFoco = resultado.estatisticas.focalizadores[p.nome] || 0;
      p.naMente = frases.filter((f) => f.funcoes.interiorizar.quem === p.nome).length;
      p.papel = p.tipo !== "personagem" ? null : (p.noFoco / narr >= 0.3 || p.mencoes === maxMenc) && p.mencoes >= 2 ? "principal" : p.mencoes >= 3 || p.falas >= 2 ? "secundário" : "figurante";
      const fi = mundo && mundo.entidades.find((e) => e.categoria === "personagem" && e.nome === p.nome);
      if (fi) {
        p.natureza = fi.natureza || p.criatura || "pessoa";
        p.atributos = fi.atributos;
      }
      p.relacoes = mundo ? mundo.relacoes.filter((r) => r.a === p.nome || r.b === p.nome).slice(0, 6) : [];
    }
    if (opcoes.eventos !== false && mundo) {
      resultado.eventos = extrairEventos(frases, ident, mundo, narrador);
      for (const f of frases) f.eventos = [];
      for (const e of resultado.eventos.eventos) frases[e.frase].eventos.push(e.id);
      for (const p of resultado.elenco) {
        const meus = resultado.eventos.eventos.filter((e) => e.agente === p.nome && !e.relatado);
        p.acoes = meus.length;
        p.nucleos = meus.filter((e) => e.nucleo).length;
        p.ondeEsta = resultado.eventos.posicoes[p.nome] || null;
      }
    } else resultado.eventos = null;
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
    const sinal = (t) => new Set(t.toLowerCase().match(/[a-zà-ÿ]{4,}/g) || []);
    const conj = frases.map((f) => f.tipo === "narracao" ? sinal(f.texto) : /* @__PURE__ */ new Set());
    for (let i = 0; i < frases.length; i++) {
      if (conj[i].size < 4) continue;
      for (let j = 0; j < i - 2; j++) {
        if (conj[j].size < 4) continue;
        let n = 0;
        for (const w of conj[i]) if (conj[j].has(w)) n++;
        const jac = n / (conj[i].size + conj[j].size - n);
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
        const base = 1 - Math.exp(-0.4 * Math.min(loc, 4));
        if (base > fn.score) {
          fn.score = base;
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

  // userscript/src/adaptadores.js
  function maiorBlocoDeTexto(doc) {
    let melhor = null;
    let melhorTam = 0;
    for (const el of doc.querySelectorAll("article, main, section, div")) {
      const ps = el.querySelectorAll(":scope > p, :scope > div > p");
      if (ps.length < 3) continue;
      let tam = 0;
      for (const p of ps) tam += p.textContent.length;
      if (tam > melhorTam) {
        melhorTam = tam;
        melhor = el;
      }
    }
    return melhorTam > 400 ? melhor : null;
  }
  var primeiro = (doc, seletores) => {
    for (const s of seletores) {
      const el = doc.querySelectorAll(s);
      if (el.length) return [...el];
    }
    return [];
  };
  var AO3 = {
    nome: "AO3",
    corresponde: (loc) => /(^|\.)archiveofourown\.org$/.test(loc.hostname),
    ignorar: "h3.landmark, .landmark, .notes, .end.notes",
    leitura(doc) {
      return primeiro(doc, ["#chapters .userstuff.module", "#chapters .userstuff", "#workskin .userstuff"]);
    },
    editor(doc) {
      return primeiro(doc, ["textarea#content", 'textarea[name="work[chapter_attributes][content]"]', 'textarea[name="chapter[content]"]']);
    }
  };
  var SPIRIT = {
    nome: "Spirit Fanfics",
    corresponde: (loc) => /(^|\.)spiritfanfics\.com$/.test(loc.hostname),
    ignorar: ".notas, .nota, .notas-autor, .comentarios, .anuncio, .ads, script, style",
    leitura(doc) {
      const achados = primeiro(doc, [
        ".texto-capitulo",
        "#texto-capitulo",
        ".textoCapitulo",
        ".capitulo-texto",
        '[itemprop="articleBody"]',
        "article .texto",
        ".texto"
      ]);
      if (achados.length) return achados;
      const h2 = maiorBlocoDeTexto(doc);
      return h2 ? [h2] : [];
    },
    editor(doc) {
      return primeiro(doc, [
        '.note-editable[contenteditable="true"]',
        '.ql-editor[contenteditable="true"]',
        '[contenteditable="true"]',
        'textarea[name*="texto" i]',
        "textarea#texto",
        "textarea"
      ]).filter((el) => (el.value ?? el.textContent ?? "").length >= 0);
    }
  };
  var GENERICO = {
    nome: "Página genérica",
    corresponde: () => true,
    ignorar: "script, style, nav, header, footer, aside, h3.landmark",
    leitura(doc) {
      const h2 = maiorBlocoDeTexto(doc);
      return h2 ? [h2] : [];
    },
    editor(doc) {
      return [...doc.querySelectorAll("textarea")].filter((t) => t.value.length > 200);
    }
  };
  var ADAPTADORES = [AO3, SPIRIT, GENERICO];
  function encontrarAlvos(doc, loc, config = {}) {
    const ad = ADAPTADORES.find((a) => a.corresponde(loc)) || GENERICO;
    if (config.seletor) {
      const els = [...doc.querySelectorAll(config.seletor)];
      if (els.length) {
        const editor2 = els.filter(ehEditor);
        const leitura2 = els.filter((e) => !ehEditor(e));
        return { adaptador: { ...ad, nome: `${ad.nome} (seletor personalizado)` }, leitura: leitura2, editor: editor2 };
      }
    }
    const editor = ad.editor(doc);
    const leitura = ad.leitura(doc).filter((el) => !editor.some((e) => e === el || el.contains(e) || e.contains(el)));
    return { adaptador: ad, leitura, editor };
  }
  function ehEditor(el) {
    return el.tagName === "TEXTAREA" || el.isContentEditable || el.getAttribute?.("contenteditable") === "true";
  }
  function textoDoEditor(el) {
    if (el.tagName === "TEXTAREA") {
      const v = el.value;
      if (/<\/?(p|br|div|em|strong|i|b)\b/i.test(v)) {
        return v.replace(/<br\s*\/?>/gi, "\n").replace(/<\/(p|div|h\d|li|blockquote)>/gi, "\n").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"');
      }
      return v;
    }
    return el.innerText ?? el.textContent ?? "";
  }

  // userscript/src/mapa-dom.js
  var BLOCOS = /* @__PURE__ */ new Set(["P", "DIV", "BR", "H1", "H2", "H3", "H4", "H5", "H6", "LI", "UL", "OL", "BLOCKQUOTE", "HR", "SECTION", "ARTICLE", "PRE", "TABLE", "TR", "CENTER"]);
  var PULAR = /* @__PURE__ */ new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA", "BUTTON", "SELECT", "SVG"]);
  var ITALICOS = /* @__PURE__ */ new Set(["EM", "I", "CITE"]);
  function textoDoElemento(raiz, ignorar = "") {
    const pedacos = [];
    const italicos = [];
    let texto = "";
    const quebra = () => {
      if (texto && !texto.endsWith("\n")) texto += "\n";
    };
    const visitar = (no) => {
      if (no.nodeType === 3) {
        const t = no.nodeValue;
        if (!t) return;
        const limpo = t.replace(/[\n\r\t]/g, " ");
        pedacos.push({ no, inicio: texto.length, fim: texto.length + limpo.length });
        texto += limpo;
        return;
      }
      if (no.nodeType !== 1) return;
      if (PULAR.has(no.tagName)) return;
      if (no.classList?.contains("mn-ui")) return;
      if (ignorar && no.matches?.(ignorar)) return;
      const bloco = BLOCOS.has(no.tagName);
      if (bloco) quebra();
      const ini = texto.length;
      for (const filho of [...no.childNodes]) visitar(filho);
      if (ITALICOS.has(no.tagName) && texto.length > ini) italicos.push([ini, texto.length]);
      if (bloco) quebra();
    };
    visitar(raiz);
    return { texto, pedacos, italicos };
  }
  function envolverFrases(mapa, frases, doc = mapa.pedacos[0]?.no.ownerDocument) {
    const porIndice = /* @__PURE__ */ new Map();
    let k = 0;
    for (const p of mapa.pedacos) {
      while (k < frases.length && frases[k].fim <= p.inicio) k++;
      const cortes = [];
      for (let j = k; j < frases.length && frases[j].inicio < p.fim; j++) {
        const ini = Math.max(frases[j].inicio, p.inicio) - p.inicio;
        const fim = Math.min(frases[j].fim, p.fim) - p.inicio;
        if (fim > ini) cortes.push({ ini, fim, i: frases[j].indice });
      }
      if (!cortes.length) continue;
      const original = p.no.nodeValue;
      const frag = doc.createDocumentFragment();
      let pos = 0;
      for (const c of cortes) {
        if (c.ini > pos) frag.appendChild(doc.createTextNode(original.slice(pos, c.ini)));
        const span = doc.createElement("span");
        span.className = "mn-frase";
        span.dataset.i = String(c.i);
        span.textContent = original.slice(c.ini, c.fim);
        frag.appendChild(span);
        if (!porIndice.has(c.i)) porIndice.set(c.i, []);
        porIndice.get(c.i).push(span);
        pos = c.fim;
      }
      if (pos < original.length) frag.appendChild(doc.createTextNode(original.slice(pos)));
      p.no.parentNode.replaceChild(frag, p.no);
    }
    return porIndice;
  }
  function desembrulhar(raiz) {
    const pais = /* @__PURE__ */ new Set();
    for (const span of raiz.querySelectorAll("span.mn-frase")) {
      pais.add(span.parentNode);
      span.replaceWith(span.ownerDocument.createTextNode(span.textContent));
    }
    for (const p of pais) p.normalize();
  }

  // userscript/src/estilo.js
  var CORES = {
    representar: { nome: "Representar", claro: "#ffe3c2", forte: "#e8590c" },
    expor: { nome: "Expor", claro: "#d0ebff", forte: "#1971c2" },
    enunciar: { nome: "Enunciar", claro: "#e5dbff", forte: "#6741d9" },
    descrever: { nome: "Descrever", claro: "#d3f9d8", forte: "#2f9e44" },
    interiorizar: { nome: "Interiorizar", claro: "#ffdeeb", forte: "#c2255c" },
    estruturar: { nome: "Estruturar", claro: "#e9ecef", forte: "#495057" },
    focalizar: { nome: "Focalizar", claro: "#fff3bf", forte: "#e0a800" },
    avaliar: { nome: "Avaliar", claro: "#ffc9c9", forte: "#c92a2a" }
  };
  var CORES_PERSONAGENS = ["#1c7ed6", "#d6336c", "#2b8a3e", "#f08c00", "#7048e8", "#0c8599", "#a61e4d", "#5c940d"];
  var corPersonagem = (i) => CORES_PERSONAGENS[i % CORES_PERSONAGENS.length];
  function cssDosGrifos(nPersonagens = 8) {
    const r = [];
    r.push(".mn-frase{border-radius:2px;transition:background-color .15s,outline-color .15s;cursor:pointer;-webkit-box-decoration-break:clone;box-decoration-break:clone}");
    r.push(".mn-frase:hover{outline:1px solid rgba(0,0,0,.35)}");
    r.push(".mn-frase.mn-sel{outline:2px solid #212529!important;outline-offset:1px}");
    for (const f of FUNCOES) {
      const c = CORES[f];
      r.push(`.mn-modo-dominante .mn-frase[data-dom="${f}"]{background-color:${c.claro}}`);
      r.push(`.mn-modo-f-${f} .mn-frase[data-ativas~="${f}"]{background-color:${c.claro};box-shadow:inset 0 -2px 0 ${c.forte}}`);
    }
    for (let i = 0; i < nPersonagens; i++) {
      r.push(`.mn-modo-foco .mn-frase[data-foco="${i}"]{background-color:${corPersonagem(i)}22;box-shadow:inset 0 -2px 0 ${corPersonagem(i)}}`);
      r.push(`.mn-modo-mente .mn-frase[data-mente="${i}"]{background-color:${corPersonagem(i)}2e}`);
    }
    r.push('.mn-modo-foco .mn-frase[data-primeiro][data-tfoco="muda"]::before{content:"⟶ ";font:700 11px/1 system-ui,sans-serif;color:#c92a2a}');
    r.push('.mn-modo-foco .mn-frase[data-primeiro][data-tfoco="alterna"]::before{content:"↻ ";font:700 11px/1 system-ui,sans-serif;color:#6741d9}');
    r.push('.mn-modo-mente .mn-frase[data-primeiro][data-modo]::before{content:attr(data-modo) " ";font:700 10px/1 system-ui,sans-serif;color:#c2255c;vertical-align:super}');
    return r.join("\n");
  }
  var CSS_PAINEL = `
:host{all:initial}
*{box-sizing:border-box}
.raiz{font:13px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#212529}
.lancador{position:fixed;right:18px;bottom:18px;z-index:2147483000;border:0;border-radius:999px;padding:10px 16px;
  background:#212529;color:#fff;font:600 13px system-ui,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.25);cursor:pointer}
.lancador:hover{background:#343a40}
.painel{position:fixed;top:0;right:0;width:400px;max-width:100vw;height:100vh;z-index:2147483001;background:#fff;
  border-left:1px solid #dee2e6;box-shadow:-6px 0 24px rgba(0,0,0,.12);display:flex;flex-direction:column}
.painel[hidden]{display:none}
.topo{display:flex;align-items:center;gap:6px;padding:10px 12px;border-bottom:1px solid #e9ecef}
.topo h1{font:700 14px system-ui,sans-serif;margin:0;flex:1}
.botao{border:1px solid #ced4da;background:#fff;border-radius:6px;padding:4px 8px;font:12px system-ui,sans-serif;cursor:pointer;color:#212529}
.botao:hover{background:#f1f3f5}
.botao.primario{background:#212529;color:#fff;border-color:#212529}
.botao.primario:hover{background:#343a40}
.corpo{flex:1;overflow:auto;padding:10px 12px 24px}
.secao{margin:0 0 14px}
.secao h2{font:700 11px system-ui,sans-serif;text-transform:uppercase;letter-spacing:.06em;color:#868e96;margin:0 0 6px}
.linha{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
select,input[type=text],input[type=password],input[type=number],textarea{font:12px system-ui,sans-serif;border:1px solid #ced4da;border-radius:6px;padding:4px 6px;background:#fff;color:#212529}
textarea{width:100%;min-height:70px;resize:vertical}
.legenda{display:grid;grid-template-columns:1fr 1fr;gap:3px 10px}
.chip{display:inline-flex;align-items:center;gap:5px;font-size:12px;cursor:pointer;user-select:none;border-radius:4px;padding:1px 3px}
.chip:hover{background:#f1f3f5}
.chip .cor{width:12px;height:12px;border-radius:3px;flex:none}
.numeros{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.numero{background:#f8f9fa;border-radius:8px;padding:6px 8px}
.numero b{display:block;font:700 18px system-ui,sans-serif}
.numero span{font-size:11px;color:#868e96}
.barra{display:flex;height:10px;border-radius:5px;overflow:hidden;background:#f1f3f5}
.barra i{display:block;height:100%}
.partitura{display:flex;border:1px solid #e9ecef;border-radius:8px;overflow:hidden}
.rotulos{flex:none;width:86px;border-right:1px solid #e9ecef;background:#fafafa}
.rotulos div{height:16px;font:11px/16px system-ui,sans-serif;padding:0 6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rotulos div.sep{border-top:1px solid #dee2e6}
.pista{overflow-x:auto;overflow-y:hidden;flex:1}
canvas{display:block;cursor:crosshair}
.detalhe{background:#f8f9fa;border-radius:8px;padding:8px 10px}
.detalhe .texto{font:italic 13px/1.45 Georgia,serif;margin:0 0 6px;max-height:110px;overflow:auto}
.detalhe table{width:100%;border-collapse:collapse;font-size:12px}
.detalhe td{padding:2px 4px;border-top:1px solid #e9ecef;vertical-align:top}
.detalhe td:first-child{width:92px;color:#495057}
.ativo{font-weight:600}
.pistas{color:#868e96;font-size:11px}
.correcao{margin-top:8px;border-top:1px dashed #ced4da;padding-top:8px}
.correcao .grade{display:grid;grid-template-columns:1fr 1fr;gap:2px 8px;margin:4px 0}
.correcao label{font-size:12px}
.aviso{background:#fff9db;border:1px solid #ffe066;border-radius:8px;padding:8px;font-size:12px}
.previa{font:15px/1.7 Georgia,serif;border:1px solid #e9ecef;border-radius:8px;padding:10px;max-height:50vh;overflow:auto}
.previa p{margin:0 0 .8em}
.dica{position:fixed;z-index:2147483002;max-width:300px;background:#212529;color:#f8f9fa;border-radius:8px;padding:8px 10px;
  font:12px/1.45 system-ui,sans-serif;pointer-events:none;box-shadow:0 6px 18px rgba(0,0,0,.25)}
.dica[hidden]{display:none}
.dica b{color:#fff}
.dica .p{color:#adb5bd}
.modal{position:fixed;inset:0;z-index:2147483003;background:rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center}
.modal[hidden]{display:none}
.caixa{background:#fff;border-radius:12px;width:min(520px,94vw);max-height:90vh;overflow:auto;padding:16px 18px}
.caixa h2{font:700 15px system-ui,sans-serif;margin:0 0 10px;text-transform:none;letter-spacing:0;color:#212529}
.caixa label.campo{display:block;margin:10px 0 3px;font-weight:600;font-size:12px}
.caixa .ajuda{color:#868e96;font-size:11px;margin:2px 0 0}
.caixa input[type=text],.caixa input[type=password]{width:100%}
.rodape{display:flex;justify-content:flex-end;gap:8px;margin-top:14px}
`;

  // userscript/src/config.js
  var PADRAO = {
    personagens: [],
    // "Gojo|Satoru" = apelidos do mesmo personagem
    limiar: 0.35,
    funcoes: [...FUNCOES],
    seletor: "",
    // seletor CSS próprio, quando o adaptador não acha o texto
    autoAnalisar: false,
    // analisar ao abrir capítulos
    ia: { ligada: false, chave: "", modelo: "claude-haiku-5-5", limiar: 0.2 }
  };
  var temGM = typeof GM_getValue === "function";
  function lerConfig() {
    let bruto;
    try {
      bruto = temGM ? GM_getValue("config", null) : JSON.parse(globalThis.localStorage?.getItem("mn-config") || "null");
    } catch {
      bruto = null;
    }
    const c = { ...PADRAO, ...bruto || {} };
    c.ia = { ...PADRAO.ia, ...bruto?.ia || {} };
    return c;
  }
  function salvarConfig(c) {
    try {
      if (temGM) GM_setValue("config", c);
      else globalThis.localStorage?.setItem("mn-config", JSON.stringify(c));
    } catch {
    }
  }
  function lerCorrecoes(chave) {
    try {
      const todas = temGM ? GM_getValue("correcoes", {}) : JSON.parse(globalThis.localStorage?.getItem("mn-correcoes") || "{}");
      return todas[chave] || {};
    } catch {
      return {};
    }
  }
  function salvarCorrecoes(chave, correcoes) {
    try {
      const todas = temGM ? GM_getValue("correcoes", {}) : JSON.parse(globalThis.localStorage?.getItem("mn-correcoes") || "{}");
      todas[chave] = correcoes;
      if (temGM) GM_setValue("correcoes", todas);
      else globalThis.localStorage?.setItem("mn-correcoes", JSON.stringify(todas));
    } catch {
    }
  }

  // userscript/src/ia.js
  function criarChamadaClaude({ chave, modelo }) {
    return (prompt) => new Promise((resolve, reject) => {
      if (!chave) return reject(new Error("Falta a chave da API nas configurações"));
      if (typeof GM_xmlhttpRequest !== "function") return reject(new Error("GM_xmlhttpRequest indisponível"));
      GM_xmlhttpRequest({
        method: "POST",
        url: "https://api.anthropic.com/v1/messages",
        headers: {
          "content-type": "application/json",
          "x-api-key": chave,
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true"
        },
        data: JSON.stringify({ model: modelo, max_tokens: 4e3, messages: [{ role: "user", content: prompt }] }),
        onload: (res2) => {
          try {
            const j = JSON.parse(res2.responseText);
            if (j.error) return reject(new Error(j.error.message));
            resolve((j.content || []).map((c) => c.text || "").join(""));
          } catch (e) {
            reject(e);
          }
        },
        onerror: () => reject(new Error("Falha de rede ao chamar a IA"))
      });
    });
  }

  // userscript/src/app.js
  var MODOS = [
    ["dominante", "Função dominante"],
    ["foco", "Foco (quem vê)"],
    ["mente", "Mente (quem pensa)"],
    ...FUNCOES.map((f) => [`f-${f}`, `Só ${CORES[f].nome.toLowerCase()}`])
  ];
  function h(tag, attrs = {}, ...filhos) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === "class") el.className = v;
      else if (k === "style" && typeof v === "object") Object.assign(el.style, v);
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else if (k in el && typeof v !== "string") el[k] = v;
      else el.setAttribute(k, v === true ? "" : v);
    }
    for (const f of filhos.flat()) if (f != null && f !== false) el.append(f instanceof Node ? f : String(f));
    return el;
  }
  function textoDeVarios(raizes, ignorar) {
    const mapa = { texto: "", pedacos: [], italicos: [] };
    raizes.forEach((r, i) => {
      if (i) mapa.texto += "\n\n";
      const m = textoDoElemento(r, ignorar);
      const off = mapa.texto.length;
      for (const p of m.pedacos) mapa.pedacos.push({ ...p, inicio: p.inicio + off, fim: p.fim + off });
      for (const [a, b] of m.italicos) mapa.italicos.push([a + off, b + off]);
      mapa.texto += m.texto;
    });
    return mapa;
  }
  var chaveDaPagina = () => location.host + location.pathname;
  var chaveDaFrase = (t) => t.replace(/\s+/g, " ").trim().slice(0, 120);
  function criarApp(win = window) {
    const doc = win.document;
    const estado = {
      config: lerConfig(),
      resultado: null,
      alvos: null,
      modo: "leitura",
      // 'leitura' (grifa a página) ou 'editor' (pré-visualização no painel)
      spans: /* @__PURE__ */ new Map(),
      raizes: [],
      selecionada: null,
      modoGrifo: "dominante",
      personagens: []
      // ordem de cor
    };
    const estiloPagina = doc.createElement("style");
    estiloPagina.id = "mn-estilo";
    estiloPagina.textContent = cssDosGrifos();
    (doc.head || doc.documentElement).appendChild(estiloPagina);
    const host = h("div", { class: "mn-ui", id: "mn-host" });
    doc.documentElement.appendChild(host);
    const raiz = host.attachShadow({ mode: "open" });
    raiz.append(h("style", {}, CSS_PAINEL + "\n" + cssDosGrifos()));
    const app = h("div", { class: "raiz" });
    raiz.append(app);
    const lancador = h("button", { class: "lancador", type: "button", onclick: () => alternarPainel(true) }, "◐ Analisar narração");
    const dica = h("div", { class: "dica", hidden: true });
    const corpo = h("div", { class: "corpo" });
    const seletorModo = h(
      "select",
      { onchange: (e) => definirModo(e.target.value) },
      MODOS.map(([v, n]) => h("option", { value: v }, n))
    );
    const painel = h(
      "aside",
      { class: "painel", hidden: true },
      h(
        "div",
        { class: "topo" },
        h("h1", {}, "Motor narrativo"),
        h("button", { class: "botao", type: "button", title: "Analisar de novo", onclick: () => executar() }, "↻"),
        h("button", { class: "botao", type: "button", title: "Configurações", onclick: abrirConfig }, "⚙"),
        h("button", { class: "botao", type: "button", title: "Fechar", onclick: () => alternarPainel(false) }, "✕")
      ),
      corpo
    );
    const modal = h("div", { class: "modal", hidden: true, onclick: (e) => {
      if (e.target === modal) modal.hidden = true;
    } });
    app.append(lancador, painel, dica, modal);
    function limpar() {
      for (const r of estado.raizes) desembrulhar(r);
      estado.raizes = [];
      estado.spans = /* @__PURE__ */ new Map();
      estado.resultado = null;
      estado.selecionada = null;
      doc.documentElement.classList.remove(...[...doc.documentElement.classList].filter((c) => c.startsWith("mn-modo-")));
    }
    function opcoesDoMotor() {
      const c = estado.config;
      return { personagens: c.personagens, limiar: c.limiar, funcoes: c.funcoes };
    }
    function executar() {
      limpar();
      estado.semGrifos = false;
      estado.alvos = encontrarAlvos(doc, win.location, estado.config);
      const { leitura, editor } = estado.alvos;
      if (leitura.length) {
        estado.modo = "leitura";
        const mapa = textoDeVarios(leitura, estado.alvos.adaptador.ignorar);
        estado.resultado = analisar(mapa.texto, { ...opcoesDoMotor(), italicos: mapa.italicos });
        aplicarCorrecoesSalvas();
        estado.spans = envolverFrases(mapa, estado.resultado.frases, doc);
        estado.raizes = leitura;
      } else if (editor.length) {
        estado.modo = "editor";
        estado.resultado = analisar(textoDoEditor(editor[0]), opcoesDoMotor());
        aplicarCorrecoesSalvas();
      }
      if (estado.resultado) {
        ordenarPersonagens();
        marcarSpans();
        definirModo(estado.modoGrifo);
      }
      desenhar();
      return estado.resultado;
    }
    function ordenarPersonagens() {
      const st = estado.resultado.estatisticas.focalizadores;
      const nomes = new Set(Object.keys(st).sort((a, b) => st[b] - st[a]));
      for (const f of estado.resultado.frases) if (f.funcoes.interiorizar.quem) nomes.add(f.funcoes.interiorizar.quem);
      estado.personagens = [...nomes];
    }
    function marcarSpans() {
      const idx = (n) => n ? estado.personagens.indexOf(n) : -1;
      for (const f of estado.resultado.frases) {
        const spans = estado.spans.get(f.indice) || [];
        const ativas = FUNCOES.filter((n) => f.funcoes[n].ativo).join(" ");
        spans.forEach((s, k) => {
          s.dataset.dom = f.dominante;
          s.dataset.ativas = ativas;
          const iF = idx(f.funcoes.focalizar.quem);
          if (iF >= 0) s.dataset.foco = String(iF);
          else delete s.dataset.foco;
          const iM = idx(f.funcoes.interiorizar.quem);
          if (iM >= 0) s.dataset.mente = String(iM);
          else delete s.dataset.mente;
          if (f.funcoes.interiorizar.modo) s.dataset.modo = String(f.funcoes.interiorizar.modo);
          else delete s.dataset.modo;
          s.dataset.tfoco = f.transicoes.focalizar;
          if (k === 0) s.dataset.primeiro = "";
          else delete s.dataset.primeiro;
        });
      }
    }
    function definirModo(m) {
      estado.modoGrifo = m;
      seletorModo.value = m;
      const alvos = [doc.documentElement, raiz.querySelector(".previa")].filter(Boolean);
      for (const el of alvos) {
        el.classList.remove(...[...el.classList].filter((c) => c.startsWith("mn-modo-")));
        if (estado.resultado) el.classList.add(`mn-modo-${m}`);
      }
    }
    function aplicarCorrecoesSalvas() {
      const corr = lerCorrecoes(chaveDaPagina());
      let n = 0;
      for (const f of estado.resultado.frases) {
        const c = corr[chaveDaFrase(f.texto)];
        if (c) {
          aplicarCorrecao(f, c);
          n++;
        }
      }
      if (n) recalcular();
    }
    function aplicarCorrecao(f, c) {
      for (const n of FUNCOES) {
        f.funcoes[n].ativo = c.funcoes.includes(n);
        if (f.funcoes[n].ativo) f.funcoes[n].score = Math.max(f.funcoes[n].score, 0.6);
      }
      f.dominante = c.dominante;
      f.funcoes.focalizar.quem = c.focalizador || null;
      f.funcoes.interiorizar.quem = c.interiorizado || null;
      f.funcoes.interiorizar.modo = c.modo || null;
      f.corrigida = true;
    }
    function recalcular() {
      const r = estado.resultado;
      r.transicoes = calcularTransicoes(r.frases);
      r.estatisticas = estatisticas(r.frases, r.transicoes);
    }
    function salvarCorrecao(f, c) {
      aplicarCorrecao(f, c);
      recalcular();
      const todas = lerCorrecoes(chaveDaPagina());
      todas[chaveDaFrase(f.texto)] = c;
      salvarCorrecoes(chaveDaPagina(), todas);
      ordenarPersonagens();
      marcarSpans();
      desenhar();
    }
    function exportar() {
      const r = estado.resultado;
      const g = paraGabarito(r, win.location.href);
      g.texto = r.frases.map((f) => f.texto).join("\n");
      g.personagens = estado.config.personagens;
      g.anotador = 'userscript Motor narrativo (frases com "corrigida": true foram revisadas à mão)';
      const nome = `anotacao-${(win.location.pathname.split("/").filter(Boolean).join("-") || "pagina").slice(0, 60)}.json`;
      const blob = new Blob([JSON.stringify(g, null, 1)], { type: "application/json" });
      const a = h("a", { href: URL.createObjectURL(blob), download: nome });
      doc.body.appendChild(a);
      a.click();
      setTimeout(() => {
        URL.revokeObjectURL(a.href);
        a.remove();
      }, 1e3);
      return g;
    }
    async function revisarComIA(botao) {
      const c = estado.config.ia;
      botao.disabled = true;
      botao.textContent = "Revisando…";
      try {
        const { revisadas } = await refinarComIA(estado.resultado, criarChamadaClaude(c), { limiar: c.limiar });
        ordenarPersonagens();
        marcarSpans();
        desenhar();
        botao.textContent = `${revisadas} frases revisadas`;
      } catch (e) {
        botao.textContent = `Erro: ${e.message}`;
      } finally {
        botao.disabled = false;
      }
    }
    function selecionar(i, rolar = false) {
      for (const s of doc.querySelectorAll(".mn-frase.mn-sel")) s.classList.remove("mn-sel");
      for (const s of raiz.querySelectorAll(".mn-frase.mn-sel")) s.classList.remove("mn-sel");
      estado.selecionada = i;
      const spans = estado.modo === "leitura" ? estado.spans.get(i) || [] : [...raiz.querySelectorAll(`.previa .mn-frase[data-i="${i}"]`)];
      spans.forEach((s) => s.classList.add("mn-sel"));
      if (rolar && spans[0]) spans[0].scrollIntoView({ block: "center", behavior: "smooth" });
      desenharDetalhe();
      desenharPartitura();
    }
    function textoDaDica(f) {
      const linhas = [];
      linhas.push(`${CORES[f.dominante].nome}${f.corrigida ? " · corrigida" : ""}${f.fonte === "ia" ? " · IA" : ""}`);
      const ativas = FUNCOES.filter((n) => f.funcoes[n].ativo).map((n) => `${CORES[n].nome}${f.funcoes[n].subtipo && TAXONOMIA[n]?.subtipos[f.funcoes[n].subtipo] ? " (" + TAXONOMIA[n].subtipos[f.funcoes[n].subtipo].nome.toLowerCase() + ")" : ""} ${Math.round(f.funcoes[n].score * 100)}%`);
      if (ativas.length) linhas.push(ativas.join(" · "));
      const foc = f.funcoes.focalizar;
      if (foc.quem) linhas.push(`Foco: ${foc.quem}${foc.marcado ? " (marcado)" : ""}${f.transicoes.focalizar !== "mantem" ? ` — ${f.transicoes.focalizar}` : ""}`);
      const m = f.funcoes.interiorizar;
      if (m.quem || m.modo) linhas.push(`Mente: ${m.quem || "?"} · modo ${m.modo}`);
      return linhas;
    }
    function mostrarDica(alvo, x, y) {
      const f = estado.resultado?.frases[Number(alvo.dataset.i)];
      if (!f) return;
      dica.replaceChildren(...textoDaDica(f).map((l, k) => {
        const d = h("div", { class: k ? "p" : "" });
        if (k === 0) d.append(h("b", {}, l));
        else d.textContent = l;
        return d;
      }));
      dica.hidden = false;
      const w = 300;
      dica.style.left = `${Math.min(x + 14, win.innerWidth - w - 10)}px`;
      dica.style.top = `${Math.min(y + 16, win.innerHeight - 120)}px`;
    }
    const aoPassar = (e) => {
      const alvo = e.composedPath ? e.composedPath().find((n) => n.classList?.contains?.("mn-frase")) : e.target.closest?.(".mn-frase");
      if (alvo) mostrarDica(alvo, e.clientX, e.clientY);
      else dica.hidden = true;
    };
    const aoClicar = (e) => {
      const alvo = e.composedPath ? e.composedPath().find((n) => n.classList?.contains?.("mn-frase")) : e.target.closest?.(".mn-frase");
      if (!alvo || !estado.resultado) return;
      alternarPainel(true);
      selecionar(Number(alvo.dataset.i));
    };
    doc.addEventListener("mouseover", aoPassar);
    doc.addEventListener("click", aoClicar);
    raiz.addEventListener("mouseover", aoPassar);
    raiz.addEventListener("click", aoClicar);
    function alternarPainel(abrir) {
      painel.hidden = !abrir;
      lancador.hidden = abrir;
      if (abrir && !estado.resultado) executar();
      else if (abrir) desenhar();
      if (!abrir) dica.hidden = true;
    }
    let refsPartitura = null;
    let refDetalhe = null;
    function desenhar() {
      corpo.replaceChildren();
      const r = estado.resultado;
      if (estado.semGrifos) {
        corpo.append(h("div", { class: "aviso" }, "Grifos removidos. Clique em ↻ para analisar de novo."));
        return;
      }
      if (!r || !r.frases.length) {
        corpo.append(h(
          "div",
          { class: "aviso" },
          "Não achei o texto do capítulo nesta página. Abra um capítulo, ou informe um seletor CSS em ⚙ Configurações.",
          estado.alvos ? h("div", { class: "pistas" }, `Adaptador: ${estado.alvos.adaptador.nome}`) : null
        ));
        return;
      }
      const st = r.estatisticas;
      corpo.append(h(
        "div",
        { class: "secao" },
        h("div", { class: "linha" }, h("span", {}, "Grifo:"), seletorModo),
        h(
          "div",
          { class: "pistas", style: { marginTop: "4px" } },
          `${estado.alvos.adaptador.nome} · ${estado.modo === "leitura" ? "grifando a página" : "campo de escrita (pré-visualização abaixo)"} · narrador em ${r.narrador.pessoa}ª pessoa`
        )
      ));
      corpo.append(h(
        "div",
        { class: "secao" },
        h("h2", {}, "Funções"),
        h("div", { class: "legenda" }, FUNCOES.map((f) => h("span", {
          class: "chip",
          title: `Mostrar só ${CORES[f].nome.toLowerCase()}`,
          onclick: () => definirModo(estado.modoGrifo === `f-${f}` ? "dominante" : `f-${f}`)
        }, h("i", { class: "cor", style: { background: CORES[f].forte } }), `${CORES[f].nome} · ${st.ativas[f]}`)))
      ));
      corpo.append(h(
        "div",
        { class: "secao" },
        h("h2", {}, "Resumo"),
        h(
          "div",
          { class: "numeros" },
          h("div", { class: "numero" }, h("b", {}, String(st.totalFrases)), h("span", {}, "frases")),
          h("div", { class: "numero" }, h("b", {}, String(st.mudancasDeFoco)), h("span", {}, "mudanças de foco")),
          h("div", { class: "numero" }, h("b", {}, String(st.alternanciasDeFoco)), h("span", {}, "alternâncias A→B→A"))
        ),
        h("div", { style: { margin: "8px 0 3px", fontSize: "11px", color: "#868e96" } }, "Função dominante ao longo do texto"),
        h("div", { class: "barra" }, FUNCOES.filter((f) => st.dominantes[f]).map((f) => h("i", {
          title: `${CORES[f].nome}: ${st.dominantes[f]}`,
          style: { width: `${100 * st.dominantes[f] / st.totalFrases}%`, background: CORES[f].forte }
        }))),
        estado.personagens.length ? h(
          "div",
          { class: "linha", style: { marginTop: "8px" } },
          estado.personagens.map((p, i) => h(
            "span",
            { class: "chip", onclick: () => definirModo("foco") },
            h("i", { class: "cor", style: { background: corPersonagem(i) } }),
            `${p} · ${st.focalizadores[p] || 0}`
          ))
        ) : null,
        h(
          "div",
          { class: "pistas", style: { marginTop: "6px" } },
          `Interiorização: modo 1 (psiconarração) ${st.modosInteriorizacao[1]} · modo 2 (indireto livre) ${st.modosInteriorizacao[2]} · modo 3 (citado) ${st.modosInteriorizacao[3]}`
        )
      ));
      const canvas = h("canvas", {});
      const pista = h("div", { class: "pista" }, canvas);
      const linhas = [...FUNCOES.map((f) => CORES[f].nome), "Foco", "Mente"];
      corpo.append(h(
        "div",
        { class: "secao" },
        h("h2", {}, "Partitura"),
        h(
          "div",
          { class: "partitura" },
          h("div", { class: "rotulos" }, linhas.map((l, k) => h("div", { class: k === 8 ? "sep" : "" }, l))),
          pista
        ),
        h("div", { class: "pistas", style: { marginTop: "4px" } }, "Cada coluna é uma frase. Linha vermelha: o foco muda. Roxa: alterna de volta. Clique para ir até a frase.")
      ));
      refsPartitura = { canvas, pista };
      canvas.addEventListener("click", (e) => {
        const rect = canvas.getBoundingClientRect();
        const i = Math.floor((e.clientX - rect.left) / refsPartitura.larg);
        if (i >= 0 && i < r.frases.length) selecionar(i, true);
      });
      canvas.addEventListener("mousemove", (e) => {
        const rect = canvas.getBoundingClientRect();
        const i = Math.floor((e.clientX - rect.left) / refsPartitura.larg);
        canvas.title = r.frases[i] ? `#${i + 1}: ${r.frases[i].texto.slice(0, 90)}` : "";
      });
      refDetalhe = h("div", { class: "secao" });
      corpo.append(refDetalhe);
      if (estado.modo === "editor") {
        const previa = h("div", { class: "previa" });
        let par = -1;
        let p = null;
        for (const f of r.frases) {
          if (f.paragrafo !== par) {
            p = h("p");
            previa.append(p);
            par = f.paragrafo;
          }
          const s = h("span", { class: "mn-frase" });
          s.dataset.i = String(f.indice);
          s.textContent = f.texto;
          p.append(s, " ");
          estado.spans.set(f.indice, [s]);
        }
        corpo.append(h("div", { class: "secao" }, h("h2", {}, "Pré-visualização do campo de escrita"), previa));
        marcarSpans();
      }
      const botaoIA = h("button", { class: "botao", type: "button", onclick: (e) => revisarComIA(e.currentTarget) }, "Revisar incertas com IA");
      corpo.append(h(
        "div",
        { class: "secao" },
        h("h2", {}, "Anotação"),
        h(
          "div",
          { class: "linha" },
          h("button", { class: "botao primario", type: "button", onclick: exportar }, "Exportar anotação (JSON)"),
          estado.modo === "leitura" ? h("button", { class: "botao", type: "button", onclick: () => {
            limpar();
            estado.semGrifos = true;
            desenhar();
          } }, "Tirar grifos") : null,
          estado.config.ia.ligada ? botaoIA : null
        ),
        h(
          "div",
          { class: "pistas", style: { marginTop: "4px" } },
          "Clique numa frase para ver os detalhes e corrigir. As correções ficam salvas e saem no JSON, que serve de gabarito para o avaliador."
        )
      ));
      definirModo(estado.modoGrifo);
      desenharPartitura();
      desenharDetalhe();
    }
    function desenharPartitura() {
      if (!refsPartitura || !estado.resultado) return;
      const { canvas, pista } = refsPartitura;
      const fr = estado.resultado.frases;
      const larguraVisivel = Math.max(200, pista.clientWidth || 290);
      const larg = Math.max(3, Math.floor(larguraVisivel / Math.max(1, fr.length)));
      refsPartitura.larg = larg;
      const alt = 16;
      const nLinhas = 10;
      const dpr = win.devicePixelRatio || 1;
      canvas.width = fr.length * larg * dpr;
      canvas.height = nLinhas * alt * dpr;
      canvas.style.width = `${fr.length * larg}px`;
      canvas.style.height = `${nLinhas * alt}px`;
      let c = null;
      try {
        c = canvas.getContext("2d");
      } catch {
        c = null;
      }
      if (!c) return;
      c.scale(dpr, dpr);
      c.clearRect(0, 0, fr.length * larg, nLinhas * alt);
      fr.forEach((f, i) => {
        const t = f.transicoes.focalizar;
        if (t === "muda" && i > 0 && fr[i - 1].funcoes.focalizar.quem) {
          c.fillStyle = "rgba(201,42,42,.28)";
          c.fillRect(i * larg, 0, Math.max(1, larg / 3), nLinhas * alt);
        } else if (t === "alterna") {
          c.fillStyle = "rgba(103,65,217,.28)";
          c.fillRect(i * larg, 0, Math.max(1, larg / 3), nLinhas * alt);
        }
      });
      FUNCOES.forEach((n, linha) => {
        const cor = CORES[n].forte;
        fr.forEach((f, i) => {
          const fn = f.funcoes[n];
          if (!fn.ativo) return;
          c.globalAlpha = f.dominante === n ? 1 : 0.35 + 0.4 * fn.score;
          c.fillStyle = cor;
          c.fillRect(i * larg + 0.5, linha * alt + 3, Math.max(1, larg - 1), alt - 6);
        });
      });
      c.globalAlpha = 1;
      const idx = (q) => estado.personagens.indexOf(q);
      fr.forEach((f, i) => {
        const q = f.funcoes.focalizar.quem;
        if (q) {
          c.fillStyle = corPersonagem(idx(q));
          c.globalAlpha = f.funcoes.focalizar.marcado ? 1 : 0.45;
          c.fillRect(i * larg, 8 * alt + 3, larg, alt - 6);
        }
        const m = f.funcoes.interiorizar;
        if (m.quem && m.modo) {
          c.globalAlpha = 1;
          c.fillStyle = corPersonagem(Math.max(0, idx(m.quem)));
          const hM = (alt - 6) * m.modo / 3;
          c.fillRect(i * larg + 0.5, 9 * alt + 3 + (alt - 6 - hM), Math.max(1, larg - 1), hM);
        }
      });
      c.globalAlpha = 1;
      if (estado.selecionada != null) {
        c.strokeStyle = "#212529";
        c.lineWidth = 1.5;
        c.strokeRect(estado.selecionada * larg + 0.75, 0.75, larg - 1.5, nLinhas * alt - 1.5);
      }
    }
    function desenharDetalhe() {
      if (!refDetalhe) return;
      refDetalhe.replaceChildren();
      const r = estado.resultado;
      const i = estado.selecionada;
      if (!r || i == null) {
        refDetalhe.append(h("h2", {}, "Frase"), h("div", { class: "pistas" }, "Passe o mouse sobre o texto para ver as etiquetas; clique para abrir aqui."));
        return;
      }
      const f = r.frases[i];
      const tabela = h("table", {}, FUNCOES.map((n) => {
        const fn = f.funcoes[n];
        const extra = n === "focalizar" && fn.quem ? ` · ${fn.quem}${fn.marcado ? " (marcado)" : " (herdado)"}` : n === "interiorizar" && fn.modo ? ` · ${fn.quem || "?"} · modo ${fn.modo}` : "";
        const tr = f.transicoes[n] !== "mantem" ? ` · ${f.transicoes[n]}` : "";
        return h(
          "tr",
          {},
          h("td", { class: fn.ativo ? "ativo" : "" }, h("i", { class: "cor", style: { display: "inline-block", width: "9px", height: "9px", borderRadius: "2px", marginRight: "4px", background: fn.ativo ? CORES[n].forte : "#dee2e6" } }), CORES[n].nome),
          h("td", {}, `${Math.round(fn.score * 100)}%${extra}${tr}`, fn.pistas?.length ? h("div", { class: "pistas" }, fn.pistas.join(", ")) : null)
        );
      }));
      const sel = h("select", {}, FUNCOES.map((n) => h("option", { value: n, selected: n === f.dominante }, CORES[n].nome)));
      const caixas = FUNCOES.map((n) => {
        const cb = h("input", { type: "checkbox", checked: f.funcoes[n].ativo });
        return [n, cb, h("label", {}, cb, ` ${CORES[n].nome}`)];
      });
      const lista5 = `mn-pers-${Math.random().toString(36).slice(2)}`;
      const dl = h("datalist", { id: lista5 }, [...estado.personagens, "narrador"].map((p) => h("option", { value: p })));
      const foco = h("input", { type: "text", value: f.funcoes.focalizar.quem || "", placeholder: "ninguém", list: lista5, style: { width: "120px" } });
      const mente = h("input", { type: "text", value: f.funcoes.interiorizar.quem || "", placeholder: "ninguém", list: lista5, style: { width: "120px" } });
      const modo = h("select", {}, [["", "—"], ["1", "1 psiconarração"], ["2", "2 indireto livre"], ["3", "3 citado"]].map(([v, t]) => h("option", { value: v, selected: String(f.funcoes.interiorizar.modo || "") === v }, t)));
      const salvar = h("button", { class: "botao primario", type: "button", onclick: () => {
        salvarCorrecao(f, {
          funcoes: caixas.filter(([, cb]) => cb.checked).map(([n]) => n),
          dominante: sel.value,
          focalizador: foco.value.trim() || null,
          interiorizado: mente.value.trim() || null,
          modo: modo.value ? Number(modo.value) : null
        });
        selecionar(i);
      } }, "Salvar correção");
      refDetalhe.append(
        h("h2", {}, `Frase ${i + 1} de ${r.frases.length}${f.corrigida ? " · corrigida" : ""}`),
        h(
          "div",
          { class: "detalhe" },
          h("p", { class: "texto" }, f.texto),
          tabela,
          h(
            "div",
            { class: "correcao" },
            h("div", { class: "linha" }, "Dominante:", sel),
            h("div", { class: "grade" }, caixas.map(([, , l]) => l)),
            h("div", { class: "linha" }, "Foco:", foco, "Mente:", mente),
            dl,
            h("div", { class: "linha", style: { marginTop: "4px" } }, "Modo:", modo, salvar)
          ),
          h(
            "div",
            { class: "linha", style: { marginTop: "6px" } },
            h("button", { class: "botao", type: "button", disabled: i === 0, onclick: () => selecionar(i - 1, true) }, "← anterior"),
            h("button", { class: "botao", type: "button", disabled: i === r.frases.length - 1, onclick: () => selecionar(i + 1, true) }, "próxima →")
          )
        )
      );
    }
    function abrirConfig() {
      const c = estado.config;
      const pers = h("textarea", { placeholder: "Um por linha. Apelidos do mesmo personagem com |\nGojo|Satoru\nMegumi|Fushiguro" });
      pers.value = c.personagens.join("\n");
      const limiar = h("input", { type: "number", min: "0.1", max: "0.9", step: "0.05", value: String(c.limiar), style: { width: "80px" } });
      const caixas = FUNCOES.map((n) => {
        const cb = h("input", { type: "checkbox", checked: c.funcoes.includes(n) });
        return [n, cb, h("label", { style: { display: "block" } }, cb, ` ${CORES[n].nome}`)];
      });
      const seletor = h("input", { type: "text", value: c.seletor, placeholder: "ex.: .texto-capitulo" });
      const auto = h("input", { type: "checkbox", checked: c.autoAnalisar });
      const iaLig = h("input", { type: "checkbox", checked: c.ia.ligada });
      const iaChave = h("input", { type: "password", value: c.ia.chave, placeholder: "sk-ant-…", autocomplete: "off" });
      const iaModelo = h("input", { type: "text", value: c.ia.modelo });
      const salvar = () => {
        estado.config = {
          ...c,
          personagens: pers.value.split("\n").map((s) => s.trim()).filter(Boolean),
          limiar: Math.min(0.9, Math.max(0.1, Number(limiar.value) || PADRAO.limiar)),
          funcoes: caixas.filter(([, cb]) => cb.checked).map(([n]) => n),
          seletor: seletor.value.trim(),
          autoAnalisar: auto.checked,
          ia: { ...c.ia, ligada: iaLig.checked, chave: iaChave.value.trim(), modelo: iaModelo.value.trim() || PADRAO.ia.modelo }
        };
        salvarConfig(estado.config);
        modal.hidden = true;
        executar();
      };
      modal.replaceChildren(h(
        "div",
        { class: "caixa", role: "dialog" },
        h("h2", {}, "Configurações"),
        h("label", { class: "campo" }, "Personagens"),
        pers,
        h("p", { class: "ajuda" }, "Ajuda o motor a saber quem vê e quem pensa. Nomes que aparecem 2+ vezes são achados sozinhos."),
        h("label", { class: "campo" }, "Funções ligadas"),
        h("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr" } }, caixas.map(([, , l]) => l)),
        h("label", { class: "campo" }, "Sensibilidade (limiar de 0,1 a 0,9)"),
        limiar,
        h("p", { class: "ajuda" }, "Menor = marca mais funções por frase. Padrão 0,35."),
        h("label", { class: "campo" }, "Seletor personalizado do texto"),
        seletor,
        h("p", { class: "ajuda" }, "Use se o motor não achar o capítulo. Funciona com campo de escrita também."),
        h("label", { class: "campo" }, h("span", {}, auto, " Analisar sozinho ao abrir um capítulo")),
        h("label", { class: "campo" }, h("span", {}, iaLig, " Revisar frases incertas com IA (Claude)")),
        h("p", { class: "ajuda" }, "O texto das frases incertas é enviado à API da Anthropic com a sua chave. Use só em textos seus ou com permissão do autor."),
        h("label", { class: "campo" }, "Chave da API"),
        iaChave,
        h("label", { class: "campo" }, "Modelo"),
        iaModelo,
        h(
          "div",
          { class: "rodape" },
          h("button", { class: "botao", type: "button", onclick: () => {
            modal.hidden = true;
          } }, "Cancelar"),
          h("button", { class: "botao primario", type: "button", onclick: salvar }, "Salvar e analisar")
        )
      ));
      modal.hidden = false;
    }
    win.addEventListener("resize", () => desenharPartitura());
    const api = { executar, exportar, limpar, selecionar, definirModo, alternarPainel, estado, raiz };
    if (estado.config.autoAnalisar) {
      const alvos = encontrarAlvos(doc, win.location, estado.config);
      if (alvos.leitura.length) {
        executar();
      }
    }
    return api;
  }

  // userscript/src/main.js
  try {
    const t = typeof GM_getResourceText === "function" ? GM_getResourceText("lexico") : "";
    if (t && t.startsWith("#lexico-motor-narrativo")) {
      carregarLexico(t);
      const af = GM_getResourceText("afixos");
      if (af && af.startsWith("#afixos-motor-narrativo")) carregarAfixos(af);
      const rl = GM_getResourceText("relacoes");
      if (rl && rl.startsWith("#relacoes-motor-narrativo")) carregarRelacoes(rl);
    }
  } catch {
  }
  function iniciar() {
    if (window.top !== window.self) return;
    if (document.getElementById("mn-host")) return;
    window.MotorNarrativoApp = criarApp(window);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
