// ==UserScript==
// @name         Motor narrativo — funções do narrador
// @namespace    motor-narrativo
// @version      5.90.0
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
  // engine/src/serializacao.js
  function exporEstado(alvo, pinos, escalares = {}) {
    Object.defineProperty(alvo, "_estado", { enumerable: false, value: () => ({
      pinos,
      ler: () => Object.fromEntries(Object.entries(escalares).map(([k, [g]]) => [k, g()])),
      escrever: (v2) => {
        for (const [k, [, s]] of Object.entries(escalares)) if (k in v2) s(v2[k]);
      }
    }) });
    return alvo;
  }

  // engine/src/morfologia.js
  var SUF = {
    ar: { presente: "o as a amos ais am", perfeito: "ei aste ou amos astes aram", imperfeito: "ava avas ava ávamos áveis avam" },
    er: { presente: "o es e emos eis em", perfeito: "i este eu emos estes eram", imperfeito: "ia ias ia íamos íeis iam" },
    ir: { presente: "o es e imos is em", perfeito: "i iste iu imos istes iram", imperfeito: "ia ias ia íamos íeis iam" }
  };
  var IRR = {
    ser: { presente: "sou és é somos sois são", perfeito: "fui foste foi fomos fostes foram", imperfeito: "era eras era éramos éreis eram", subjPres: "seja sejas seja sejamos sejais sejam", part: "sido", ger: "sendo", imper: "- sê seja sejamos sede sejam" },
    estar: { presente: "estou estás está estamos estais estão", perfeito: "estive estiveste esteve estivemos estivestes estiveram", subjPres: "esteja estejas esteja estejamos estejais estejam" },
    ter: { presente: "tenho tens tem temos tendes têm", perfeito: "tive tiveste teve tivemos tivestes tiveram", imperfeito: "tinha tinhas tinha tínhamos tínheis tinham" },
    haver: { presente: "hei hás há havemos haveis hão", perfeito: "houve houveste houve houvemos houvestes houveram", subjPres: "haja hajas haja hajamos hajais hajam" },
    ir: { presente: "vou vais vai vamos ides vão", perfeito: "fui foste foi fomos fostes foram", subjPres: "vá vás vá vamos vades vão", imper: "- vai vá vamos ide vão" },
    vir: { presente: "venho vens vem vimos vindes vêm", perfeito: "vim vieste veio viemos viestes vieram", imperfeito: "vinha vinhas vinha vínhamos vínheis vinham", part: "vindo", ger: "vindo" },
    fazer: { presente: "faço fazes faz fazemos fazeis fazem", perfeito: "fiz fizeste fez fizemos fizestes fizeram", fut: "far", part: "feito" },
    dizer: { presente: "digo dizes diz dizemos dizeis dizem", perfeito: "disse disseste disse dissemos dissestes disseram", fut: "dir", part: "dito" },
    trazer: { presente: "trago trazes traz trazemos trazeis trazem", perfeito: "trouxe trouxeste trouxe trouxemos trouxestes trouxeram", fut: "trar" },
    poder: { presente: "posso podes pode podemos podeis podem", perfeito: "pude pudeste pôde pudemos pudestes puderam" },
    querer: { presente: "quero queres quer queremos quereis querem", perfeito: "quis quiseste quis quisemos quisestes quiseram", subjPres: "queira queiras queira queiramos queirais queiram" },
    saber: { presente: "sei sabes sabe sabemos sabeis sabem", perfeito: "soube soubeste soube soubemos soubestes souberam", subjPres: "saiba saibas saiba saibamos saibais saibam" },
    caber: { presente: "caibo cabes cabe cabemos cabeis cabem", perfeito: "coube coubeste coube coubemos coubestes couberam" },
    "pôr": { presente: "ponho pões põe pomos pondes põem", perfeito: "pus puseste pôs pusemos pusestes puseram", imperfeito: "punha punhas punha púnhamos púnheis punham", part: "posto", ger: "pondo", fut: "por" },
    ver: { presente: "vejo vês vê vemos vedes veem", perfeito: "vi viste viu vimos vistes viram", part: "visto" },
    dar: { presente: "dou dás dá damos dais dão", perfeito: "dei deste deu demos destes deram", subjPres: "dê dês dê demos deis deem" },
    ler: { presente: "leio lês lê lemos ledes leem", perfeito: "li leste leu lemos lestes leram" },
    crer: { presente: "creio crês crê cremos credes creem", perfeito: "cri creste creu cremos crestes creram" },
    rir: { presente: "rio ris ri rimos rides riem", perfeito: "ri riste riu rimos ristes riram" },
    sorrir: { presente: "sorrio sorris sorri sorrimos sorrides sorriem", perfeito: "sorri sorriste sorriu sorrimos sorristes sorriram" },
    sair: { presente: "saio sais sai saímos saís saem", perfeito: "saí saíste saiu saímos saístes saíram", imperfeito: "saía saías saía saíamos saíeis saíam", part: "saído" },
    cair: { presente: "caio cais cai caímos caís caem", perfeito: "caí caíste caiu caímos caístes caíram", imperfeito: "caía caías caía caíamos caíeis caíam", part: "caído" },
    trair: { presente: "traio trais trai traímos traís traem", perfeito: "traí traíste traiu traímos traístes traíram", imperfeito: "traía traías traía traíamos traíeis traíam", part: "traído" },
    ouvir: { presente: "ouço ouves ouve ouvimos ouvis ouvem" },
    pedir: { presente: "peço pedes pede pedimos pedis pedem" },
    medir: { presente: "meço medes mede medimos medis medem" },
    perder: { presente: "perco perdes perde perdemos perdeis perdem" },
    valer: { presente: "valho vales vale valemos valeis valem" },
    dormir: { presente: "durmo dormes dorme dormimos dormis dormem" },
    sentir: { presente: "sinto sentes sente sentimos sentis sentem" },
    mentir: { presente: "minto mentes mente mentimos mentis mentem" },
    seguir: { presente: "sigo segues segue seguimos seguis seguem" },
    conseguir: { presente: "consigo consegues consegue conseguimos conseguis conseguem" },
    vestir: { presente: "visto vestes veste vestimos vestis vestem" },
    servir: { presente: "sirvo serves serve servimos servis servem" },
    preferir: { presente: "prefiro preferes prefere preferimos preferis preferem" },
    repetir: { presente: "repito repetes repete repetimos repetis repetem" },
    subir: { presente: "subo sobes sobe subimos subis sobem" },
    fugir: { presente: "fujo foges foge fugimos fugis fogem" },
    cobrir: { presente: "cubro cobres cobre cobrimos cobris cobrem", part: "coberto" },
    abrir: { part: "aberto" },
    escrever: { part: "escrito" },
    morrer: { part: "morto" },
    ganhar: { part: "ganho" },
    gastar: { part: "gasto" },
    pagar: { part: "pago" },
    aceitar: { part: "aceito" },
    entregar: { part: "entregue" },
    prender: { part: "preso" },
    acender: { part: "aceso" },
    matar: { part: "morto" },
    odiar: { presente: "odeio odeias odeia odiamos odiais odeiam" },
    passear: { presente: "passeio passeias passeia passeamos passeais passeiam" },
    construir: { presente: "construo constróis constrói construímos construís constroem" },
    destruir: { presente: "destruo destróis destrói destruímos destruís destroem" },
    "atribuir": { presente: "atribuo atribuis atribui atribuímos atribuís atribuem", perfeito: "atribuí atribuíste atribuiu atribuímos atribuístes atribuíram" }
  };
  var PREFIXADOS = [["ter", ["manter", "deter", "conter", "obter", "reter", "entreter", "abster"]], ["pôr", ["propor", "compor", "dispor", "expor", "impor", "opor", "repor", "supor"]], ["ver", ["prever", "rever"]], ["fazer", ["desfazer", "refazer", "satisfazer"]], ["vir", ["convir", "intervir", "provir"]], ["dizer", ["contradizer", "desdizer"]]];
  for (const [base, ds] of PREFIXADOS) for (const d2 of ds) {
    const pre = d2.slice(0, d2.length - (base === "pôr" ? 3 : base.length));
    IRR[d2] = Object.fromEntries(Object.entries(IRR[base]).map(([k, v2]) => [k, v2.split(" ").map((w) => pre + w).join(" ")]));
    if (base === "ter" || base === "vir") IRR[d2].presente = IRR[d2].presente.split(" ").map((w, i) => i === 1 ? w.replace(/ens$/, "éns") : i === 2 ? w.replace(/em$/, "ém") : w).join(" ");
  }
  var tipoConj = (lema) => lema === "pôr" || /por$/.test(lema) && IRR[lema] ? "er" : lema.slice(-2);
  var raiz = (lema) => lema.slice(0, -2);
  function grafia(r, suf, conj) {
    if (conj === "ar" && /^[eé]/.test(suf)) return r.replace(/c$/, "qu").replace(/g$/, "gu").replace(/ç$/, "c");
    if (conj !== "ar" && /^[oaá]/.test(suf)) return r.replace(/gu$/, "g").replace(/c$/, "ç").replace(/g$/, "j");
    return r;
  }
  var seis = (s) => s.split(" ");
  function formaSimples(lema, tempo, p) {
    const irr = IRR[lema];
    const conj = tipoConj(lema);
    if (!irr && !SUF[conj]) return null;
    const r = raiz(lema === "pôr" ? "por" : lema);
    const futBase = irr?.fut || (lema === "pôr" ? "por" : lema);
    if (tempo === "infinitivo") return lema;
    if (tempo === "gerúndio") return irr?.ger || (lema === "pôr" ? "pondo" : r + { ar: "ando", er: "endo", ir: "indo" }[conj]);
    if (tempo === "particípio") return irr?.part || r + (conj === "ar" ? "ado" : "ido");
    if (["presente", "perfeito", "imperfeito"].includes(tempo)) {
      if (irr?.[tempo]) return seis(irr[tempo])[p];
      const s = seis(SUF[conj][tempo])[p];
      return grafia(r, s, conj) + s;
    }
    if (tempo === "futuro" || tempo === "futuro do pretérito") {
      return futBase + (tempo === "futuro" ? seis("ei ás á emos eis ão") : seis("ia ias ia íamos íeis iam"))[p];
    }
    if (tempo === "subjuntivo presente") {
      if (irr?.subjPres) return seis(irr.subjPres)[p];
      const eu = formaSimples(lema, "presente", 0);
      if (!eu) return null;
      const st = eu.replace(/o$/, "");
      const s = seis(conj === "ar" ? "e es e emos eis em" : "a as a amos ais am")[p];
      return (conj === "ar" ? grafia(st, s, conj) : st) + s;
    }
    if (["subjuntivo imperfeito", "subjuntivo futuro", "mais-que-perfeito"].includes(tempo)) {
      const eles = formaSimples(lema, "perfeito", 5);
      if (!eles) return null;
      const st = eles.replace(/ram$/, "");
      const forte = !!IRR[lema]?.perfeito;
      const acento = (s0) => s0.replace(/a$/, "á").replace(/e$/, forte ? "é" : "ê").replace(/i$/, "í").replace(/o$/, "ô");
      if (tempo === "subjuntivo imperfeito") return (p === 3 || p === 4 ? acento(st) : st) + seis("sse sses sse ssemos sseis ssem")[p];
      if (tempo === "subjuntivo futuro") return st + seis("r res r rmos rdes rem")[p];
      return (p === 3 || p === 4 ? acento(st) : st) + seis("ra ras ra ramos reis ram")[p];
    }
    if (tempo === "imperativo") {
      if (irr?.imper) return seis(irr.imper)[p];
      if (p === 1) return formaSimples(lema, "presente", 1).replace(/s$/, "");
      if (p === 4) return lema.replace(/r$/, "i");
      return formaSimples(lema, "subjuntivo presente", p);
    }
    if (tempo === "infinitivo pessoal") return lema + ["", "es", "", "mos", "des", "em"][p];
    return null;
  }
  var CACHE_LEMA = /* @__PURE__ */ new Map();
  var INDICE = null;
  function indexar(lema) {
    INDICE || (INDICE = /* @__PURE__ */ new Map());
    for (const t2 of ["presente", "perfeito", "imperfeito", "mais-que-perfeito", "futuro do pretérito", "subjuntivo presente", "subjuntivo imperfeito", "gerúndio", "particípio"]) {
      const ps = ["gerúndio", "particípio"].includes(t2) ? [null] : [2, 5, 0, 3, 1];
      for (const p of ps) {
        const f = formaSimples(lema, t2, p ?? 2);
        if (f && !INDICE.has(f)) INDICE.set(f, { lema, tempo: t2, pessoa: p });
      }
    }
    if (!INDICE.has(lema)) INDICE.set(lema, { lema, tempo: "infinitivo", pessoa: null });
  }
  for (const l of Object.keys(IRR)) indexar(l);
  function lematizar(forma2) {
    const f = String(forma2 || "").toLowerCase();
    if (CACHE_LEMA.has(f)) return CACHE_LEMA.get(f);
    let r = INDICE?.get(f) || null;
    if (!r) {
      const tenta2 = [[/(ou)$/, "ar", "perfeito", 2], [/(aram)$/, "ar", "perfeito", 5], [/(ava)$/, "ar", "imperfeito", 2], [/(avam)$/, "ar", "imperfeito", 5], [/(eu)$/, "er", "perfeito", 2], [/(iu)$/, "ir", "perfeito", 2], [/(eram)$/, "er", "perfeito", 5], [/(iram)$/, "ir", "perfeito", 5], [/(ando)$/, "ar", "gerúndio", null], [/(endo)$/, "er", "gerúndio", null], [/(indo)$/, "ir", "gerúndio", null]];
      for (const [re2, c2, t2, p] of tenta2) if (re2.test(f) && f.length > 4) {
        let rz = f.replace(re2, "");
        if (c2 === "ar") rz = rz.replace(/qu$/, "c").replace(/gu$/, "g");
        r = { lema: rz + c2, tempo: t2, pessoa: p, adivinhado: true };
        break;
      }
    }
    CACHE_LEMA.set(f, r);
    return r;
  }

  // engine/src/seres.js
  var CLASSES = {
    entidade: {
      pai: null,
      atributos: { integridade: { ini: 100, min: 0, max: 100 }, umidade: { ini: 10, min: 0, max: 100 }, temperatura: { ini: 20, min: -20, max: 300 } },
      comportamentos: { "ser percebido": { verbos: ["estava ali"] } },
      bloqueios: [{ quando: (e) => e.estado.sumiu, bloqueia: ["*"], porque: "sumiu" }]
    },
    inanimado: {
      pai: "entidade",
      animado: false,
      comportamentos: { cair: { verbos: ["caiu", "tombou"] }, molhar: { verbos: ["ficou molhado"], efeitos: { umidade: 60 } }, secar: { verbos: ["secou"], efeitos: { umidade: -30 } } }
    },
    coisa: { pai: "inanimado", comportamentos: { ranger: { verbos: ["rangeu"] } } },
    recipiente: {
      pai: "coisa",
      atributos: { cheio: { ini: 0, min: 0, max: 100 } },
      comportamentos: { conter: { verbos: ["guardava"] }, abrir: { verbos: ["se abriu"] } },
      bloqueios: [{ quando: (e) => e.attr.integridade < 30, bloqueia: ["conter"], porque: "quebrado" }]
    },
    escrito: { pai: "coisa", comportamentos: { "ser lido": { verbos: ["dizia"] } }, bloqueios: [{ quando: (e) => e.attr.umidade > 70, bloqueia: ["ser lido"], porque: "a tinta borrou" }, { quando: (e) => e.attr.integridade < 20, bloqueia: ["ser lido"], porque: "rasgado ou queimado" }] },
    vestimenta: { pai: "coisa", comportamentos: { "ser vestido": { verbos: ["cabia"] } } },
    arma: { pai: "coisa", atributos: { fio: { ini: 80, min: 0, max: 100 } }, comportamentos: { ferir: { verbos: ["cortou", "feriu"] } }, bloqueios: [{ quando: (e) => e.attr.fio < 15, bloqueia: ["ferir"], porque: "sem fio" }] },
    fragil: { pai: "coisa", comportamentos: { quebrar: { verbos: ["se partiu", "se quebrou"], efeitos: { integridade: -85 } } } },
    assento: { pai: "coisa", comportamentos: { "sustentar alguém": { verbos: ["aguentou o peso"] } }, bloqueios: [{ quando: (e) => e.attr.integridade < 40, bloqueia: ["sustentar alguém"], porque: "quebrado" }] },
    passagem: { pai: "coisa", comportamentos: { "deixar passar": { verbos: ["dava passagem"] } }, bloqueios: [{ quando: (e) => e.estado.bloqueada, bloqueia: ["deixar passar"], porque: "bloqueada" }] },
    comida: { pai: "coisa", atributos: { frescor: { ini: 90, min: 0, max: 100 } }, comportamentos: { "ser comido": { verbos: ["foi comido"] } }, bloqueios: [{ quando: (e) => e.attr.frescor < 15, bloqueia: ["ser comido"], porque: "estragou" }] },
    luz: {
      pai: "coisa",
      comportamentos: { iluminar: { verbos: ["brilhava", "iluminava"] }, piscar: { verbos: ["piscou"] } },
      bloqueios: [{ quando: (e, W2) => !acesa(e, W2), bloqueia: ["iluminar", "piscar", "tremer a chama"], porque: "apagada" }, { quando: (e) => e.attr.integridade < 30, bloqueia: ["iluminar", "piscar", "tremer a chama"], porque: "quebrada" }]
    },
    // polimorfismo: a chama treme, gasta cera, se apaga com vento e com chuva; a luz elétrica zumbe e só falha
    "luz.chama": {
      pai: "luz",
      atributos: { cera: { ini: 100, min: 0, max: 100 } },
      comportamentos: { "tremer a chama": { verbos: ["tremia"] }, iluminar: { verbos: ["tremeluzia", "iluminava"], efeitos: { cera: -4 } } },
      bloqueios: [{ quando: (e) => e.attr.cera <= 0, bloqueia: ["iluminar", "tremer a chama", "piscar"], porque: "a cera acabou" }, { quando: (e) => e.attr.umidade > 60, bloqueia: ["acender"], porque: "molhada" }]
    },
    "luz.eletrica": { pai: "luz", comportamentos: { zumbir: { verbos: ["zumbia"] }, piscar: { verbos: ["piscou", "falhou"] } }, remove: ["tremer a chama"] },
    fenomeno: { pai: "inanimado", comportamentos: { agir: { verbos: ["passou"] } } },
    // ── animados
    animado: {
      pai: "entidade",
      animado: true,
      atributos: { energia: { ini: 100, min: 0, max: 100 } },
      comportamentos: { mover: { verbos: ["se moveu"], custo: { energia: 2 } }, perceber: { verbos: ["percebeu"] } },
      bloqueios: [{ quando: (e) => e.estado.preso, bloqueia: ["mover", "fugir", "correr", "voar", "nadar"], porque: "preso" }]
    },
    vivo: {
      pai: "animado",
      atributos: { saude: { ini: 100, min: 0, max: 100 }, sono: { ini: 10, min: 0, max: 100 } },
      comportamentos: { comer: { verbos: ["comeu"] }, dormir: { verbos: ["dormiu"], efeitos: { sono: -60, energia: 40 } }, respirar: { verbos: ["respirou"] } },
      bloqueios: [{ quando: (e) => e.estado.morto, bloqueia: ["*"], porque: "morto", estrita: true }, { quando: (e) => e.estado.dormindo, bloqueia: ["mover", "falar", "perceber", "correr", "lutar", "emitir som"], porque: "dormindo" }]
    },
    planta: { pai: "vivo", animado: false, comportamentos: { crescer: { verbos: ["cresceu"] }, murchar: { verbos: ["murchou"] }, balancar: { verbos: ["balançava", "farfalhava"] } }, remove: ["mover", "comer", "dormir", "perceber"] },
    animal: { pai: "vivo", comportamentos: { fugir: { verbos: ["fugiu"], custo: { energia: 5 } }, "emitir som": { verbos: ["fez um barulho"] } } },
    ave: { pai: "animal", comportamentos: { mover: { verbos: ["voou", "pousou"] }, voar: { verbos: ["voou"] }, "emitir som": { verbos: ["cantou", "piou"] } } },
    corvo: { pai: "ave", comportamentos: { "emitir som": { verbos: ["grasnou"] } } },
    // exceção por subclasse: o pinguim é ave, mas não voa
    pinguim: { pai: "ave", comportamentos: { mover: { verbos: ["andou bamboleando", "nadou"] }, nadar: { verbos: ["nadou"] } }, remove: ["voar"] },
    mamifero: { pai: "animal", comportamentos: { mover: { verbos: ["andou", "correu"] }, correr: { verbos: ["correu"], custo: { energia: 8 } } } },
    gato: { pai: "mamifero", comportamentos: { "emitir som": { verbos: ["miou"] }, mover: { verbos: ["passou sem barulho", "pulou para o muro"] } } },
    peixe: { pai: "animal", comportamentos: { mover: { verbos: ["nadou"] }, nadar: { verbos: ["nadou"] } }, remove: ["emitir som", "correr"] },
    anfibio: { pai: "animal", comportamentos: { mover: { verbos: ["pulou"] }, "emitir som": { verbos: ["coaxou"] } } },
    inseto: { pai: "animal", comportamentos: { mover: { verbos: ["voou", "pousou"] }, "emitir som": { verbos: ["zumbiu", "cantou"] } } },
    pessoa: {
      pai: "vivo",
      atributos: { fome: { ini: 20, min: 0, max: 100 } },
      comportamentos: { ler: { verbos: ["leu"] }, mover: { verbos: ["andou", "foi"] }, correr: { verbos: ["correu"], custo: { energia: 8 } }, saltar: { verbos: ["pulou", "saltou"], custo: { energia: 6 } }, escalar: { verbos: ["subiu", "escalou"], custo: { energia: 6 } }, lutar: { verbos: ["lutou"], custo: { energia: 15 } }, falar: { verbos: ["disse"] }, pensar: { verbos: ["pensou"] }, sentir: { verbos: ["sentiu"] }, "emitir som": { verbos: ["suspirou"] }, pegar: { verbos: ["pegou"] } },
      bloqueios: [{ quando: (e, W2) => W2?.escuro?.(), bloqueia: ["perceber", "ler"], porque: "escuro" }, { quando: (e) => e.estado.ferido, bloqueia: ["correr", "saltar", "escalar"], porque: "ferido" }, { quando: (e) => e.attr.energia < 15, bloqueia: ["correr", "saltar", "escalar", "lutar"], porque: "sem energia" }]
    },
    // ── animados não-vivos e criaturas (para outros gêneros; nenhum é usado pelo piloto, todos são testados)
    "nao-vivo": { pai: "animado", comportamentos: { mover: { verbos: ["se moveu"] } } },
    fantasma: { pai: "nao-vivo", comportamentos: { mover: { verbos: ["flutuou", "atravessou a parede"] }, "atravessar paredes": { verbos: ["atravessou a parede"] }, falar: { verbos: ["sussurrou"] } }, remove: ["pegar"], bloqueios: [{ quando: (e, W2) => W2?.sit?.hora === "manha", bloqueia: ["mover", "falar"], porque: "some com a luz do dia" }] },
    robo: {
      pai: "nao-vivo",
      atributos: { bateria: { ini: 100, min: 0, max: 100 } },
      comportamentos: { mover: { verbos: ["avançou", "rodou"], custo: { bateria: 3 } }, falar: { verbos: ["anunciou"] }, calcular: { verbos: ["calculou"] } },
      bloqueios: [{ quando: (e) => e.attr.bateria <= 0, bloqueia: ["*"], porque: "sem bateria" }, { quando: (e) => e.attr.umidade > 80, bloqueia: ["mover", "falar"], porque: "curto-circuito" }]
    },
    dragao: {
      pai: "animal",
      imune: ["fogo"],
      atributos: { fogo: { ini: 100, min: 0, max: 100 } },
      comportamentos: { mover: { verbos: ["voou", "pousou pesado"] }, voar: { verbos: ["voou"] }, "cuspir fogo": { verbos: ["cuspiu fogo"], custo: { fogo: 30 }, efeitos: { alvo: { integridade: -50, temperatura: 200 } } }, "emitir som": { verbos: ["rugiu"] } },
      bloqueios: [{ quando: (e) => e.attr.fogo < 30, bloqueia: ["cuspir fogo"], porque: "sem fogo" }, { quando: (e) => e.estado.asaFerida, bloqueia: ["voar"], porque: "asa ferida" }]
    }
  };
  CLASSES.robo.animado = true;
  CLASSES["nao-vivo"].animado = true;
  function acesa(e, W2) {
    return e?.estado?.aceso ?? (W2?.sit ? W2.sit.hora === "noite" : true);
  }

  // engine/src/prosa-tabelas.js
  var NOMES_TXT = `
m|amuleto|amuletos|peq|casa ruina
m|relógio de bolso|relógios de bolso|peq met mini|*
f|bússola|bússolas|peq met mini|casa escola ruina
m|mapa|mapas|peq pap dobra|casa escola ruina
m|diário|diários|peq pap|casa escola
m|caderno de anotações|cadernos de anotações|peq pap|casa escola
f|carta lacrada|cartas lacrada|peq pap dobra|casa escola
f|chave de ferro|chaves de ferro|peq met mini|casa ruina
f|caixa de música|caixas de música|peq mad|casa
m|espelho de prata|espelhos de prata|peq met|casa
m|retrato|retratos|peq pap|casa
f|máscara|máscaras|peq mad|casa ruina
m|lampião|lampiões|peq met luz|casa rua ruina
m|sino|sinos|peq met|casa jardim
f|flauta|flautas|peq mad|casa jardim
m|cachimbo|cachimbos|peq mad|casa
f|bengala|bengalas|peq mad|casa rua
m|lenço bordado|lenços bordado|peq tec dobra|casa
m|manto|mantos|tec dobra|casa
m|chapéu|chapéus|peq tec|casa rua
m|cinto|cintos|peq tec|casa
m|sinete|sinetes|peq met mini|casa
f|pena de escrever|penas de escrever|peq mini|casa escola
m|ábaco|ábacos|peq mad|casa escola
f|balança|balanças|peq met|casa rua
f|luneta|lunetas|peq met|casa escola
m|candelabro|candelabros|met luz|casa ruina
m|vaso antigo|vasos antigo|cer|casa jardim ruina
f|urna|urnas|cer|casa ruina
m|relicário|relicários|peq met|casa ruina
f|estatueta|estatuetas|peq ped|casa jardim ruina
f|boneca de pano|bonecas de pano|peq tec|casa
m|pião|piões|peq mad mini|casa escola rua
m|tabuleiro de xadrez|tabuleiros de xadrez|peq mad|casa escola
m|baralho|baralhos|peq pap|casa escola
f|moeda antiga|moedas antiga|peq met mini|casa ruina rua
f|bolsa de moedas|bolsas de moedas|peq tec|casa rua
m|pente de marfim|pentes de marfim|peq mini|casa
m|frasco de perfume|frascos de perfume|peq vid|casa
m|frasco de remédio|frascos de remédio|peq vid|casa escola
f|caixa de chá|caixas de chá|peq mad|casa
f|garrafa de saquê|garrafas de saquê|peq vid|casa
f|partitura|partituras|peq pap|casa escola
m|quadro|quadros|mad|casa escola
f|colcha de retalhos|colchas de retalhos|tec dobra|casa
m|manuscrito|manuscritos|peq pap|casa escola ruina
f|fotografia|fotografias|peq pap|casa escola
f|lanterna|lanternas|peq met luz|casa rua campo jardim
f|vela de cera|velas de cera|peq cera luz|casa ruina
f|caixa de cartas|caixas de cartas|peq mad pap|casa
m|álbum de fotografias|álbuns de fotografias|peq pap|casa
m|punhal|punhais|peq met|campo ruina
f|adaga|adagas|peq met|campo ruina
f|katana|katanas|met|campo casa
m|arco|arcos|mad|campo
m|cajado|cajados|mad|campo ruina mato
m|rosário|rosários|peq mini|casa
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

  // engine/src/prosa.js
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
  var VERBOS_TXT = `
pegar||peq
segurar||peq
girar|entre os dedos|mini
guardar|no bolso|mini
largar||peq
examinar||peq fixo ser
virar|nas mãos|peq
apertar||peq
limpar|com a manga/na barra da camisa/com a ponta dos dedos/com cuidado|peq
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
medir|com os olhos/de cima a baixo/de longe|fixo nat
bater de leve em||fixo
passar os dedos por||fixo nat
encostar o ombro em||fixo
ajeitar||peq fixo
arrastar||peq
erguer|contra a luz/até a altura dos olhos/para ver melhor/com as duas mãos|peq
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
cutucar|com o pé/com a ponta do sapato/com um graveto|peq nat
segurar com força||peq
rodear||fixo nat
encarar||fixo nat ser
farejar||com veg
bater a poeira de||tec peq
procurar algo em||fixo abr
espalhar|pelo chão|mini
arrumar||peq fixo
`;
  var verbosDeTexto = (txt) => txt.trim().split("\n").map((l) => {
    const [v2, resto, cl] = l.split("|");
    const se = /^se /.test(v2) || /-se\b/.test(v2);
    const partes2 = v2.replace(/^se /, "").replace("-se", "").split(" ");
    return { inf: partes2[0], meio: partes2.slice(1).join(" "), resto, restos: resto && resto.includes("/") ? resto.split("/") : null, cl: cl.split(" "), se };
  });
  var VERBOS = verbosDeTexto(VERBOS_TXT);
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
    const [v2, quem] = l.split("|");
    return { inf: v2, quem };
  });

  // engine/src/criticos.js
  var GEN_ADJ = /* @__PURE__ */ new Map();
  for (const a of ADJETIVOS) if (a.m && a.f && a.m !== a.f && !a.m.includes(" ")) {
    GEN_ADJ.set(a.m, "m");
    GEN_ADJ.set(a.f, "f");
  }
  for (const par of "vazio/vazia fraco/fraca quieto/quieta cheio/cheia aberto/aberta fechado/fechada escuro/escura frio/fria molhado/molhada seco/seca velho/velha novo/nova pesado/pesada silencioso/silenciosa calmo/calma sujo/suja limpo/limpa cansado/cansada sozinho/sozinha parado/parada apagado/apagada aceso/acesa quente/quente branco/branca preto/preta vermelho/vermelha amarelo/amarela cinzento/cinzenta torto/torta úmido/úmida largo/larga estreito/estreita baixo/baixa alto/alta pequeno/pequena tranquilo/tranquila assustado/assustada preocupado/preocupada ferido/ferida morto/morta vivo/viva".split(" ")) {
    const [m, f] = par.split("/");
    if (m !== f) {
      GEN_ADJ.set(m, "m");
      GEN_ADJ.set(f, "f");
    }
  }
  var GEN_NOME = /* @__PURE__ */ new Map();
  for (const n of NOMES) {
    if (n.s && n.g) GEN_NOME.set(n.s.split(" ")[0], n.g);
  }
  var LIGA_SG = "ficava|ficou|estava|era|parecia|continuava|está|é|fica|permanecia|tinha ficado|andava";
  var LIGA_PL = "ficavam|ficaram|estavam|eram|pareciam|continuavam|estão|são|ficam|permaneciam|tinham ficado|andavam";
  var PALAVRA_SN = "(?!(?:e|ou|que|se|não)\\s)(?!\\p{L}+(?:ava|avam|ia|iam|ou|aram|eram|iu)\\s)\\p{Ll}[\\p{L}-]*";
  var RX_CONC = new RegExp(`(?<=^|[.;:!?]\\s+|,\\s+|[—–]\\s+|\\n)(o|a|os|as|um|uma)\\s+(\\p{Ll}[\\p{L}-]*)((?:\\s+(?:de|do|da|dos|das|sobre|no|na|nos|nas|em)\\s+(?:${PALAVRA_SN}\\s+){0,3}?${PALAVRA_SN})?)\\s+(?:quase nunca\\s+|não\\s+|nunca\\s+|sempre\\s+|ainda\\s+|já\\s+)?(${LIGA_SG}|${LIGA_PL})\\s+(?:mais\\s+|muito\\s+|tão\\s+|bem\\s+|meio\\s+|quase\\s+|um pouco\\s+)?(\\p{Ll}+)(?![\\p{L}])`, "giu");
  var PLURAL_VERBO = new RegExp(`^(${LIGA_PL})$`);

  // engine/src/qualidade.js
  var VAZIAS = new Set("a o as os um uma uns umas de da do das dos em na no nas nos por pela pelo pelas pelos para pra com sem sob sobre entre até e ou mas que se como quando onde porque pois já não nem mais menos muito pouco tão também só ainda então lá ali aqui aí ele ela eles elas eu tu você vocês nós me te lhe lhes nos vos seu sua seus suas meu minha meus minhas teu tua dele dela deles delas isso isto aquilo esse essa este esta aquele aquela era foi ser estar estava está tinha ter há havia é são ao aos à às num numa".split(" "));
  function frasesDe(texto) {
    return String(texto).replace(/\r/g, "").split(/(?<=[.!?…])\s+(?![—–]\s*\p{Ll})|\n+/u).map((f) => f.replace(/^[\s—–-]+/, "").trim()).filter((f) => /\p{L}/u.test(f));
  }

  // engine/src/intencoes.js
  var VAZIAS2 = new Set("a o as os um uma de da do das dos em na no nas nos por pela pelo para com sem e ou mas que se como quando já não mais muito tão ele ela eles elas seu sua dele dela isso isto era foi ser estava tinha havia ao à às aos me te lhe nos".split(" "));
  var INTENCAO = /(?<![\p{L}])(quer(?:ia|o|em)?|precis(?:a|ava|o|am)|decidiu|decidi|resolveu|prometeu|prometo|jurou|juro|planejava|pretendia|tentou|tentaria|tentava|queria muito)\s+(?:que\s+)?((?:se\s+)?\p{L}+(?:ar|er|ir|ôr|or))(?![\p{L}])([^.;!?]{0,70})/gu;
  var DESFECHOS = [
    [/(?<![\p{L}])(conseguiu|enfim|finalmente|cumpriu|estava feito|tinha conseguido|realizou)(?![\p{L}])/u, "concluído"],
    [/(?<![\p{L}])(não conseguiu|falhou|fracassou|não deu|perdeu a chance|venceu sem ser cumprida)(?![\p{L}])/u, "frustrado"],
    [/(?<![\p{L}])(desistiu|abriu mão|largou de vez)(?![\p{L}])/u, "abandonado"],
    [/(?<![\p{L}])(adiou|deixou para depois|teria de esperar|ficou para outra|por enquanto)(?![\p{L}])/u, "suspenso"],
    [/(?<![\p{L}])(mudou de ideia|mudou de forma|já não bastava|deixou de ser o ponto)(?![\p{L}])/u, "alterado"],
    [/(?<![\p{L}])(já não havia como|tornou-se impossível|ficou impossível)(?![\p{L}])/u, "impossível"],
    [/(?<![\p{L}])(fez o que .{1,30} queria|chegou antes)(?![\p{L}])/u, "cumprido por outro"]
  ];
  var raiz2 = (w) => w.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").slice(0, 5);
  var chaves = (t2) => [...new Set((t2.toLowerCase().match(/\p{L}+/gu) || []).filter((w) => w.length > 3 && !VAZIAS2.has(w)).map(raiz2))];
  function analisarIntencoes(texto, nomes = []) {
    const fs = frasesDe(texto);
    const nomesRe = nomes.length ? new RegExp(`(?<![\\p{L}])(${nomes.map((n2) => n2.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})(?![\\p{L}])`, "u") : /(?<=\s|^)(\p{Lu}\p{Ll}{2,})(?![\p{L}])/u;
    const abertos = [], todos = [];
    let ultimoDono = null;
    fs.forEach((f, i) => {
      const dn = f.match(nomesRe);
      if (dn) ultimoDono = dn[1];
      for (const [re2, estado2] of DESFECHOS) {
        if (!re2.test(f)) continue;
        const k = chaves(f);
        let alvo = null;
        for (let j = abertos.length - 1; j >= 0 && !alvo; j--) {
          const a = abertos[j];
          if (i - a.frase > 400) break;
          if (a.chaves.some((x) => k.includes(x))) alvo = a;
        }
        if (!alvo) for (let j = abertos.length - 1; j >= 0 && !alvo; j--) {
          const a = abertos[j];
          if (a.dono && dn && a.dono === dn[1] && i - a.frase < 40) alvo = a;
        }
        if (alvo) {
          alvo.estado = estado2;
          alvo.desfecho = { frase: i, texto: f };
          if (!["suspenso"].includes(estado2)) abertos.splice(abertos.indexOf(alvo), 1);
        }
        break;
      }
      INTENCAO.lastIndex = 0;
      let m;
      while (m = INTENCAO.exec(f)) {
        const dono2 = (f.slice(0, m.index).match(nomesRe) || [])[1] || ultimoDono;
        const objeto = (m[2] + m[3]).split(/\s[—–]\s/)[0].replace(/[,;:]\s*$/, "").trim();
        const it = { frase: i, dono: dono2, marca: m[1], objeto, chaves: chaves(objeto), estado: "aberto", texto: f };
        if (!it.chaves.length) continue;
        todos.push(it);
        abertos.push(it);
      }
      const kk = chaves(f);
      for (const a of abertos) if (a.frase < i && a.chaves.some((x) => kk.includes(x))) a.ultimaMencao = i;
    });
    const n = fs.length;
    for (const a of todos) if (a.estado === "aberto" && n - (a.ultimaMencao ?? a.frase) > 60) a.estado = "sem desfecho explícito";
    const por = {};
    for (const a of todos) por[a.estado] = (por[a.estado] || 0) + 1;
    return { total: todos.length, porEstado: por, resolvidos: todos.filter((a) => !["aberto", "sem desfecho explícito"].includes(a.estado)).length, lista: todos.map(({ chaves: _, ...a }) => a) };
  }

  // engine/src/emocoes.js
  var R = (s) => new RegExp(`(^|[^\\p{L}])(${s})(?![\\p{L}])`, "giu");
  var FAMILIAS = {
    alegria: { v: 1, nomes: "alegri\\p{L}*|feliz\\p{L}*|content\\p{L}*|júbilo|euforia|radiante|exultou|alegrou\\p{L}*" },
    alivio: { v: 1, nomes: "alívio|aliviad\\p{L}*|desafogo" },
    esperanca: { v: 1, nomes: "esperança\\p{L}*|esperançoso\\p{L}*|confiante" },
    orgulho: { v: 1, nomes: "orgulh\\p{L}*" },
    gratidao: { v: 1, nomes: "gratidão|grat[oa]s?|agradecid\\p{L}*" },
    afeto: { v: 1, nomes: "carinho|ternura|afeição|amor|amava|adorava|saudade\\p{L}*" },
    admiracao: { v: 1, nomes: "admiraç\\p{L}*|admirad\\p{L}*|admirava|encantad\\p{L}*|maravilhad\\p{L}*" },
    surpresa: { v: 0, nomes: "surpres\\p{L}*|espant\\p{L}*|assombr\\p{L}*|pasm\\p{L}*" },
    tristeza: { v: -1, nomes: "trist\\p{L}*|tristeza|melancolia|mágoa|magoad\\p{L}*|desalento|abatid\\p{L}*|pesar" },
    medo: { v: -1, nomes: "medo\\p{L}*|temor|temia|receio|pavor|apavor\\p{L}*|assustad\\p{L}*|terror|aterroriz\\p{L}*|pânico" },
    raiva: { v: -1, nomes: "raiva|ódio|odiava|fúria|furios\\p{L}*|irritad\\p{L}*|irritação|cólera|indignad\\p{L}*|revoltad\\p{L}*|zangad\\p{L}*" },
    vergonha: { v: -1, nomes: "vergonha|envergonhad\\p{L}*|humilhad\\p{L}*|constrangid\\p{L}*" },
    culpa: { v: -1, nomes: "culpa|culpad\\p{L}*|remorso|arrependid\\p{L}*" },
    decepcao: { v: -1, nomes: "decepç\\p{L}*|decepcionad\\p{L}*|desilus\\p{L}*|desapontad\\p{L}*" },
    frustracao: { v: -1, nomes: "frustra\\p{L}*" },
    inveja: { v: -1, nomes: "inveja|invejos\\p{L}*|ciúme\\p{L}*|ciument\\p{L}*" },
    aversao: { v: -1, nomes: "nojo|asco|repulsa|aversão|repugn\\p{L}*" },
    angustia: { v: -1, nomes: "angústia|aflição|aflit\\p{L}*|ansiedade|ansios\\p{L}*|nervos\\p{L}*|inquiet\\p{L}*|desespero|desesperad\\p{L}*" }
  };
  var MOSTRADAS = [
    ["cerrou os punhos|punhos cerrados|trincou os dentes|bateu o punho|soco na mesa|bufou|rosnou|gritou com", "raiva"],
    ["chorou|chorava|lágrimas|soluç\\p{L}*|olhos marejad\\p{L}*|olhos úmidos", "tristeza"],
    ["tremia de medo|tremeu inteir\\p{L}*|engoliu em seco|empalideceu|ficou pálid\\p{L}*|o coração disparou|frio no estômago|recuou um passo|prendeu a respiração", "medo"],
    ["corou|ficou vermelh\\p{L}*|rosto queimou|baixou os olhos|escondeu o rosto", "vergonha"],
    ["sorriu|sorria|riu|ria|gargalh\\p{L}*|soco no ar|pulou de alegria", "alegria"],
    ["suspirou aliviad\\p{L}*|soltou o ar|os ombros desceram", "alivio"],
    ["arregalou os olhos|ficou de boca aberta|piscou duas vezes", "surpresa"],
    ["torceu o nariz|fez careta de nojo", "aversao"]
  ];
  var MOSTRADAS_RX = MOSTRADAS.map(([s, f]) => [R(s), f]);
  var FAM_RX = Object.entries(FAMILIAS).map(([f, d2]) => [f, R(d2.nomes), d2.v]);
  var NEGA = /(^|[^\p{L}])(não|nem|sem|nunca|jamais|nenhum\p{L}*)(\s+\p{L}+){0,3}\s*$/iu;
  var FINGE = /(fingiu|fingia|disfarç\p{L}*|escondeu o que|tentou não demonstrar|por fora|como se não|engoliu a)/iu;
  var INTENSO = /(muito|imens\p{L}*|profund\p{L}*|enorme|terrível|violent\p{L}*|tomad[oa] de|cheio de|cheia de)/iu;
  var FRACO = /(um pouco|levemente|uma ponta de|certa|meio|vago|vaga|discret\p{L}*)/iu;
  var CAUSA = /(por causa d[eoa]s?|porque|pois|graças a|diante d[eoa]s?|ao ver|ao saber|ao ouvir|quando)\s+([^.;:!?]{3,80})/iu;
  var MOTIVOS = {
    poder: "controlar|dominar|mandar em|governar|poder sobre|tomar o trono|subir ao poder",
    independencia: "liberdade|ser livre|independênci\\p{L}*|sem dono|sair daquela casa|fugir de casa",
    curiosidade: "descobrir|investigar|entender o que|saber a verdade|curios\\p{L}*",
    aceitacao: "ser aceit\\p{L}*|aprovação|agradar",
    ordem: "disciplina|seguir as regras|tudo em ordem",
    poupanca: "dinheiro|ouro|riqueza|pagamento|recompensa|herança",
    honra: "honra|palavra dada|dever|desonra|vergonha da família",
    idealismo: "justiça|mudar o mundo|um mundo melhor|causa",
    contato: "amig\\p{L}*|companhia|sozinh\\p{L}*",
    familia: "proteger (a|o|os|as|sua|seu|meu|minha) (irmã|irmão|filh\\p{L}*|mãe|pai|família)|família",
    status: "reconhec\\p{L}*|prestígio|fama|respeito de todos",
    vinganca: "vingança|vingar|vingou|fazer pagar|pagar pelo que fez",
    romance: "casar|casamento|beijo|amava|apaixon\\p{L}*",
    tranquilidade: "paz|sossego|segurança|em segurança"
  };
  var MOTIVOS_RX = Object.entries(MOTIVOS).map(([k, s]) => [k, R(s)]);
  var GATILHO_RX = [
    ["informação nova", R("a notícia|a carta|recebeu a notícia|descobriu que|soube que|ficou sabendo")],
    ["chegada", R("chegou de repente|apareceu sem avisar|bateu à porta|entrou sem pedir")],
    ["perda", R("morreu|morrera|foi morto|desapareceu|sumiu|perdeu tudo")],
    ["ameaça", R("ameaçou|ameaça|atac\\p{L}* de surpresa|emboscada")],
    ["prazo", R("até amanhã|antes do amanhecer|prazo|em três dias|faltavam (poucos|dois|três) dias")],
    ["acaso", R("de repente|por acaso|sem querer|foi então que")],
    ["convite", R("convidou|o convite|propôs|uma proposta")]
  ];
  var OPOSICAO_RX = R("impediu|impedia|bloqueou|barrou|traiu|traição|mentiu para|sabotou|perseguiu|perseguia|atacou|ameaçou|proibiu|ordenou que não|armou uma cilada|denunciou");
  var OBSTACULO_RX = [
    ["físico", R("trancad\\p{L}*|longe demais|a ponte caiu|a estrada|tempestade|chovia|muralha|o rio cheio|sem saída")],
    ["recursos", R("não havia tempo|faltava|sem dinheiro|não tinha como|cansad\\p{L}*|sem forças|exaust\\p{L}*")],
    ["regras", R("proibid\\p{L}*|a lei|a regra|a tradição|não era permitido|o costume")],
    ["interno", R("não tinha coragem|hesitou|duvidou de si|o medo o impedia|não conseguia se decidir")],
    ["informação", R("não sabia|ninguém sabia|segredo|escondiam|não fazia ideia")]
  ];
  var NECESSIDADE_RX = R("precisava aprender|entendeu finalmente|percebeu que estava errad\\p{L}*|sempre acreditou que|nunca tinha confiado|aprendeu a|pela primeira vez aceitou|deixou de acreditar");
  var separar = (t2) => (t2.replace(/\r/g, "").replace(/([^\n])\n(?!\n)/g, "$1 ").match(/[^.!?…\n]+[.!?…]*["»”]?|\n+/g) || []).map((s) => s.trim()).filter((s) => s && !/^\n+$/.test(s));
  function analisarEmocoes(texto, nomes = []) {
    var _a, _b;
    const canon = /* @__PURE__ */ new Map();
    for (const n of nomes) {
      const fs = String(n).split("|").filter(Boolean);
      for (const f of fs) canon.set(f.toLowerCase(), fs[0]);
    }
    const NOME_RX = canon.size ? new RegExp(`(^|[^\\p{L}])(${[...canon.keys()].sort((a, b) => b.length - a.length).map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})(?![\\p{L}])`, "giu") : null;
    const frases = separar(texto);
    let trecho = 0, nesteTrecho = 0, ultimoSujeito = null;
    const sujeito = [];
    const ocorrencias = [], motivos = {}, gatilhos = [], oposicao = [], obstaculos = [], necessidade = [];
    frases.forEach((f, i) => {
      if (/^Cap[íi]tulo\b/i.test(f) || nesteTrecho >= 40) {
        trecho++;
        nesteTrecho = 0;
      }
      nesteTrecho++;
      const nomesF = NOME_RX ? [...f.matchAll(NOME_RX)].map((m) => canon.get(m[2].toLowerCase())) : [];
      if (nomesF.length) ultimoSujeito = nomesF[0];
      sujeito[i] = ultimoSujeito;
      const quemDe = (pos) => {
        if (!NOME_RX) return ultimoSujeito;
        let melhor = null, d2 = 1e9;
        for (const m of f.matchAll(NOME_RX)) {
          const dd = Math.abs(m.index - pos);
          if (dd < d2) {
            d2 = dd;
            melhor = canon.get(m[2].toLowerCase());
          }
        }
        return melhor || ultimoSujeito;
      };
      const achou = (familia, pos, sinal2, trechoTxt) => {
        const antes = f.slice(Math.max(0, pos - 30), pos);
        const negada = NEGA.test(antes);
        const escondida = FINGE.test(f);
        const intensidade = INTENSO.test(f.slice(Math.max(0, pos - 25), pos + 25)) ? 3 : FRACO.test(f.slice(Math.max(0, pos - 25), pos + 25)) ? 1 : 2;
        const cm = f.match(CAUSA);
        const v2 = FAMILIAS[familia]?.v ?? 0;
        ocorrencias.push({ frase: i, trecho, quem: quemDe(pos), familia, sinal: sinal2, negada, escondida, intensidade, valencia: negada ? 0 : v2, causa: cm ? cm[2].trim() : null, texto: trechoTxt, contexto: f.length > 160 ? f.slice(0, 157) + "…" : f });
      };
      for (const [fam2, rx] of FAM_RX) for (const m of f.matchAll(rx)) achou(fam2, m.index, "nomeada", m[2]);
      for (const [rx, fam2] of MOSTRADAS_RX) for (const m of f.matchAll(rx)) achou(fam2, m.index, "mostrada", m[2]);
      for (const [k, rx] of MOTIVOS_RX) {
        rx.lastIndex = 0;
        if (rx.test(f)) {
          (motivos[k] || (motivos[k] = [])).push(i);
        }
      }
      for (const [k, rx] of GATILHO_RX) {
        rx.lastIndex = 0;
        if (rx.test(f)) gatilhos.push({ frase: i, tipo: k, origem: k === "acaso" ? "acaso" : "externo", contexto: f.slice(0, 140) });
      }
      OPOSICAO_RX.lastIndex = 0;
      if (OPOSICAO_RX.test(f)) oposicao.push({ frase: i, quem: nomesF[0] || null, contexto: f.slice(0, 140) });
      for (const [k, rx] of OBSTACULO_RX) {
        rx.lastIndex = 0;
        if (rx.test(f)) obstaculos.push({ frase: i, classe: k, contexto: f.slice(0, 140) });
      }
      NECESSIDADE_RX.lastIndex = 0;
      if (NECESSIDADE_RX.test(f)) necessidade.push({ frase: i, quem: nomesF[0] || ultimoSujeito, contexto: f.slice(0, 160) });
    });
    const INF = [[R("não conseguiu|falhou|fracassou|em vão|perdeu a chance|deu tudo errado"), "decepcao", -1], [R("conseguiu|finalmente|deu certo|venceu|alcançou")]];
    frases.forEach((f, i) => {
      for (const [rx, fam2] of INF) {
        if (!fam2) continue;
        rx.lastIndex = 0;
        if (rx.test(f) && !ocorrencias.some((o) => Math.abs(o.frase - i) <= 2)) ocorrencias.push({ frase: i, trecho: null, quem: sujeito[i] || null, familia: fam2, sinal: "inferida", negada: false, escondida: false, intensidade: 1, valencia: FAMILIAS[fam2].v, causa: f.slice(0, 80), texto: "", contexto: f.slice(0, 140) });
      }
      const rxOk = INF[1][0];
      rxOk.lastIndex = 0;
      if (rxOk.test(f) && !/não conseguiu|não deu certo|entendeu finalmente|finalmente entend/i.test(f) && !ocorrencias.some((o) => Math.abs(o.frase - i) <= 2)) ocorrencias.push({ frase: i, trecho: null, quem: sujeito[i] || null, familia: "alegria", sinal: "inferida", negada: false, escondida: false, intensidade: 1, valencia: 1, causa: f.slice(0, 80), texto: "", contexto: f.slice(0, 140) });
    });
    ocorrencias.sort((a, b) => a.frase - b.frase);
    const porPersonagem = {};
    const avisos = [];
    const ult = {};
    for (const o of ocorrencias) {
      const q = o.quem || "(sem dono)";
      const p = porPersonagem[q] || (porPersonagem[q] = { total: 0, familias: {}, nomeadas: 0, mostradas: 0, inferidas: 0, escondidas: 0, negadas: 0, curva: {} });
      p.total++;
      p.familias[o.familia] = (p.familias[o.familia] || 0) + 1;
      p[o.sinal === "nomeada" ? "nomeadas" : o.sinal === "mostrada" ? "mostradas" : "inferidas"]++;
      if (o.escondida) p.escondidas++;
      if (o.negada) p.negadas++;
      if (o.trecho != null) ((_a = p.curva)[_b = o.trecho] || (_a[_b] = [])).push(o.valencia * o.intensidade);
      if (o.valencia && o.quem) {
        const u2 = ult[o.quem];
        if (u2 && u2.valencia && Math.sign(u2.valencia) !== Math.sign(o.valencia) && o.frase - u2.frase <= 3 && !o.causa && !o.escondida && !u2.escondida && !gatilhos.some((g) => g.frase > u2.frase && g.frase <= o.frase))
          avisos.push({ frase: o.frase, quem: o.quem, de: u2.familia, para: o.familia, texto: `${o.quem}: de ${u2.familia} para ${o.familia} em ${o.frase - u2.frase} frase(s), sem causa marcada` });
        ult[o.quem] = o;
      }
    }
    for (const p of Object.values(porPersonagem)) p.curva = Object.entries(p.curva).map(([t2, vs]) => [+t2, +(vs.reduce((a, b) => a + b, 0) / vs.length).toFixed(2)]).sort((a, b) => a[0] - b[0]);
    const fam = {};
    for (const o of ocorrencias) fam[o.familia] = (fam[o.familia] || 0) + 1;
    return {
      total: ocorrencias.length,
      familias: fam,
      sinais: { nomeadas: ocorrencias.filter((o) => o.sinal === "nomeada").length, mostradas: ocorrencias.filter((o) => o.sinal === "mostrada").length, inferidas: ocorrencias.filter((o) => o.sinal === "inferida").length },
      comCausa: ocorrencias.filter((o) => o.causa).length,
      negadas: ocorrencias.filter((o) => o.negada).length,
      escondidas: ocorrencias.filter((o) => o.escondida).length,
      porPersonagem,
      ocorrencias,
      avisos,
      motivos: Object.fromEntries(Object.entries(motivos).map(([k, v2]) => [k, v2.length])),
      gatilhos: { total: gatilhos.length, porTipo: gatilhos.reduce((a, g) => (a[g.tipo] = (a[g.tipo] || 0) + 1, a), {}), exemplos: gatilhos.slice(0, 8) },
      oposicaoAtiva: { total: oposicao.length, exemplos: oposicao.slice(0, 8) },
      obstaculosPassivos: { total: obstaculos.length, porClasse: obstaculos.reduce((a, o) => (a[o.classe] = (a[o.classe] || 0) + 1, a), {}), exemplos: obstaculos.slice(0, 8) },
      necessidade: necessidade.slice(0, 12),
      frases: frases.length
    };
  }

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
  var VERSAO = "5.90.0";
  var LIMIAR_PADRAO = 0.35;
  function funcaoVazia() {
    return { score: 0, ativo: false, pistas: [] };
  }

  // engine/src/re.js
  var L = "[\\p{L}\\p{N}_]";
  var FRONTEIRA = `(?:(?<!${L})(?=${L})|(?<=${L})(?!${L}))`;
  function u(re2) {
    const flags = re2.flags.includes("u") ? re2.flags : re2.flags + "u";
    return new RegExp(re2.source.replaceAll("\\b", FRONTEIRA), flags);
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
    const re2 = /[^\n]+/g;
    let m;
    while (m = re2.exec(texto)) {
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
    const re2 = /[.!?…]+["”»)]?\s+/g;
    let m;
    while (m = re2.exec(texto)) {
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
    const re2 = /[.!?…]["”»]?\s+(?=[—–-]\s*[A-ZÀ-Ý"“«])/g;
    for (const s of segs) {
      const trecho = texto.slice(s.inicio, s.fim);
      let ini = 0;
      let m;
      re2.lastIndex = 0;
      while (m = re2.exec(trecho)) {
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
      let fala2 = true;
      for (let i = 0; i < n; i++) {
        const c2 = paragrafo[i];
        const ehTravessao = TRAVESSOES.includes(c2) || c2 === "-" && (i === 0 || paragrafo[i - 1] === " ") && paragrafo[i + 1] === " ";
        if (ehTravessao && i > 0) {
          const antes = paragrafo.slice(0, i).trimEnd();
          const depois = paragrafo.slice(i + 1).trimStart();
          if (!fala2 && /[.!?…]$/.test(antes) && /^[A-ZÀ-Ý]/.test(depois)) {
            fala2 = !u(/^(ele|ela|eles|elas|[A-ZÀ-Ý][\wÀ-ÿ]+\s+(se\s+)?\w+(ou|eu|iu|ava|ia)\b)/i).test(depois);
          } else {
            fala2 = !fala2;
          }
        }
        mask[i] = fala2;
      }
      return mask;
    }
    let dentro = false;
    for (let i = 0; i < n; i++) {
      const c2 = paragrafo[i];
      if (!dentro && ABRE_ASPAS.includes(c2)) dentro = true;
      else if (dentro && FECHA_ASPAS.includes(c2) && c2 !== '"') dentro = false;
      else if (dentro && c2 === '"' && i > 0) dentro = false;
      mask[i] = dentro;
    }
    return mask;
  }
  function tipoDoParagrafo(texto) {
    if (QUEBRA_CENA.test(texto)) return "quebra";
    if (POV_CABECALHO.some((re2) => re2.test(texto)) && texto.length < 60) return "titulo";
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
        const fala2 = letras ? falaN / letras : 0;
        frases.push({
          texto: limpo,
          inicio: p.inicio + ini,
          fim: p.inicio + fim,
          paragrafo: iPar,
          // começa dentro de uma fala ("— Vamos? — disse ele.") ou é quase toda fala
          tipo: mask[ini] && fala2 > 0.2 || fala2 >= 0.5 ? "dialogo" : "narracao",
          fala: fala2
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
    const c2 = { perfeito: 0, imperfeito: 0, mais_que_perfeito: 0, futuro_pret: 0 };
    for (let i = 0; i < lista5.length; i++) {
      const w = lista5[i];
      if (/^[A-ZÀ-Ý]/.test(w) && (i > 0 || personagens?.has(w.toLowerCase()))) continue;
      const t2 = tempoDe(w);
      if (t2) c2[t2]++;
    }
    return c2;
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
        for (const re2 of POV_CABECALHO) {
          const m = f.texto.match(re2);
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
  function plural2(p) {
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
  var palavrasCom = (t2) => t2.match(/[A-Za-zÀ-ÿ]+(?:['’-][A-Za-zÀ-ÿ]+)*\.?/g) || [];
  var ehMaiuscula = (w) => /^[A-ZÀ-Ý][a-zà-ÿ]/.test(w);
  var limparPonto = (w) => w.replace(/\.$/, "");
  function generoDeAdjetivo(w) {
    const x = w.toLowerCase();
    if (/(ada|ida|osa|ita|ona|eira|ora|nta|a)$/.test(x) && !/(ista|ema|ama|eta)$/.test(x)) return "f";
    if (/(ado|ido|oso|ito|ão|eiro|or|nto|o)$/.test(x)) return "m";
    return null;
  }
  function identificarPersonagens(frases, conhecidos = []) {
    const C2 = /* @__PURE__ */ new Map();
    const apelido = /* @__PURE__ */ new Map();
    const reg = (nome) => {
      if (!C2.has(nome)) C2.set(nome, { nome, apelidos: /* @__PURE__ */ new Set([nome]), pessoa: 0, lugar: 0, mencoes: 0, falas: 0, sujeito: 0, primeira: Infinity, g: { m: 0, f: 0 }, dado: false });
      return C2.get(nome);
    };
    const ligar = (forma2, nome) => {
      apelido.set(forma2.toLowerCase(), nome);
      reg(nome).apelidos.add(forma2);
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
        for (const re2 of POV_CABECALHO) {
          const m = f.texto.match(re2);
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
    for (const r of C2.values()) {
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
        const [, raiz3, t2] = m;
        out = SUFIXOS[t2].map((s) => raiz3 + s);
        if (t2 === "ar") {
          if (raiz3.endsWith("c")) out.push(raiz3.slice(0, -1) + "quei");
          if (raiz3.endsWith("g")) out.push(raiz3 + "uei");
          if (raiz3.endsWith("ç")) out.push(raiz3.slice(0, -1) + "cei");
        }
        if ((t2 === "er" || t2 === "ir") && /[gc]$/.test(raiz3)) out.push(raiz3.slice(0, -1) + (raiz3.endsWith("g") ? "jo" : "ço"));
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
  var CLASSES2 = { V: "verbo", N: "substantivo", A: "adjetivo", J: "substantivo/adjetivo", R: "advérbio", P: "nome próprio" };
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
      for (const t2 of troca) {
        const cand = base + t2;
        const e = LEX.get(cand);
        if (e && filtro(e)) return { lema: cand, e };
      }
    }
    return null;
  }
  var res = (lema, e, flexao, extra) => ({ ...e.n ? { narrativa: e.n, ...e.nf ? { narrativaForte: true } : {} } : {}, ...e.g ? { genero: e.g } : {}, lema, classe: CLASSES2[e.c], codigo: e.c, sentido: e.s, rotulo: e.s ? SENTIDOS_PT[e.s] || e.s : null, inferido: !!e.i, mundo: e.m || (e.s && !e.i && SENTIDO_PARA_MUNDO[e.s] ? SENTIDO_PARA_MUNDO[e.s].join(".") : null), flexao, ...extra || {} });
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
      for (const t2 of NOME.find((x) => x[0] === suf)[1]) {
        const r2 = tenta(w.slice(0, -suf.length) + t2, GENERO, naoV) || tenta(w.slice(0, -suf.length) + t2, GRAU, naoV);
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
    for (let L3 = Math.min(MAX_SFX, w.length - 1); L3 >= 0; L3--) {
      const rs = SFX.get(L3 ? w.slice(-L3) : "");
      if (!rs) continue;
      const base = w.slice(0, w.length - L3);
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
    for (let L3 = 1; L3 <= Math.min(MAX_PFX, w.length - 2); L3++) {
      const rs = PFX.get(w.slice(0, L3));
      if (!rs) continue;
      for (const r of rs) {
        const stem = r.strip + w.slice(L3);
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
  function tempoEPessoa(forma2, lema) {
    const f = String(forma2).toLowerCase().replace(/-.*$/, "");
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
    const [, raiz3, conj] = m;
    const raizes = (st) => [st, st.replace(/qu$/, "c"), st.replace(/gu$/, "g"), st.replace(/c$/, "ç"), st.replace(/ç$/, "c"), st.replace(/j$/, "g")];
    for (const [tempo, s] of Object.entries(TEMPOS[conj])) {
      const lista5 = s.split(" ");
      const ordem = lista5.length === 6 ? [2, 5, 0, 3, 1, 4] : [0];
      for (const i of ordem) {
        const suf = lista5[i];
        if (!f.endsWith(suf)) continue;
        if (raizes(f.slice(0, f.length - suf.length)).includes(raiz3)) return { tempo, pessoa: lista5.length === 6 ? lista5[0] === lista5[2] && i === 2 ? "1ª ou 3ª do singular" : PESSOAS[i] : null, i };
      }
    }
    if (/(ada|ados|adas|ida|idos|idas)$/.test(f)) return { tempo: "particípio", pessoa: null };
    return null;
  }
  function conjugar2(lema, tempo, i = 2) {
    const m = String(lema).match(/^(.*)(ar|er|ir)$/);
    if (IRREGULARES[lema]) {
      const lista6 = IRREGULARES[lema].split(" ");
      const POS = posDe(lista6);
      if (!POS) return null;
      const k = POS.findIndex(([t2, p]) => t2 === tempo && (p === null || p === i));
      return k >= 0 ? lista6[k] : null;
    }
    if (!m) return null;
    const [, raiz3, conj] = m;
    const lista5 = (TEMPOS[conj][tempo] || "").split(" ");
    if (!lista5[0]) return null;
    const suf = lista5.length === 6 ? lista5[i] : lista5[0];
    let r = raiz3;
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
    let classe = CLASSES2[a.e.c];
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
      const em2 = LEX.get(masc);
      if (em2 && (em2.c === "A" || em2.c === "J")) {
        lemaFinal = masc;
        traços.genero = "feminino";
      }
    }
    const outras = todas.filter((x) => x !== a && (x.lema !== a.lema || x.e.c !== a.e.c)).map((x) => `${x.lema} (${CLASSES2[x.e.c]})`);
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
  var tira = (s) => s.replace(/[áêôâ]$/, (c2) => SEM_ACENTO[c2]);
  var FUNCAO_PRON = (c2) => /^(lhe|lhes)$/.test(c2) ? "objeto indireto" : /^(l|n)?[oa]s?$/.test(c2) ? "objeto direto" : /^(se|me|te|nos|vos)$/.test(c2) ? "reflexivo ou objeto" : "objeto direto e indireto juntos";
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
      const raiz3 = /^l[oa]s?$/.test(clus2) ? tira(st2) + "r" : st2;
      const r = verboDe(raiz3 + fim);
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
      const h2 = analisarHeuristico(chave2);
      if (h2 && h2.classe !== "verbo") r = h2;
    }
    if (CACHE.size > 5e4) CACHE.clear();
    CACHE.set(chave2, r);
    return r;
  }
  var REL = null;
  var VOC = null;
  var RSTATS = null;
  function carregarRelacoes(texto) {
    const L3 = String(texto).split("\n");
    let i = 0;
    while (i < L3.length && !L3[i].startsWith("#palavras ")) i++;
    const n = parseInt(L3[i].split(" ")[1], 10);
    VOC = L3.slice(i + 1, i + 1 + n);
    i += 1 + n;
    REL = /* @__PURE__ */ new Map();
    let total = 0;
    for (let k = i + 1; k < L3.length; k++) {
      const l = L3[k];
      if (!l) continue;
      const c2 = l.split("	");
      REL.set(VOC[parseInt(c2[0], 36)], c2.slice(1));
      total += c2.length - 1;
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
      const v2 = campo.slice(2);
      out[k] = k === "X" ? v2.split(",") : v2.split(",").map((x) => VOC[parseInt(x, 36)]);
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
      return conjugar2(novoLema, tp.tempo, tp.i ?? 2);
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
    const re2 = new RegExp(`(^|[^\\p{L}])(${de.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})(?![\\p{L}])`, "u");
    const m = re2.exec(texto);
    if (!m) return null;
    const ini = m.index + m[1].length;
    let antes = texto.slice(0, ini);
    const gDe = generoDe(de), gPara = generoDe(para);
    if (gDe && gPara && gDe !== gPara) {
      antes = antes.replace(/([\p{L}]+)(\s+)$/u, (t2, art, esp) => {
        const low = art.toLowerCase();
        const novo = GENERO_INV[low];
        if (!novo) return t2;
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
    const palavras3 = /* @__PURE__ */ new Map();
    const locucoes = /* @__PURE__ */ new Map();
    const locucoesAbertas = [];
    const add2 = (mapa, k, v2) => {
      if (!mapa.has(k)) mapa.set(k, []);
      mapa.get(k).push(v2);
    };
    let nTermos = 0;
    for (const [chave2, e] of Object.entries(BIBLIOTECA)) {
      const peso = e.peso ?? 1;
      for (const v2 of lista(e.v)) {
        nTermos++;
        for (const f of formas(v2)) add2(palavras3, f, { chave: chave2, peso, termo: v2, verbo: true });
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
  function tokens(texto) {
    const ws = texto.toLowerCase().match(/[a-zà-ÿ0-9]+(?:-[a-zà-ÿ]+)*/g) || [];
    return ws.map((w) => ({ w, b: semCliticos(w) }));
  }
  var bate = (spec, t2) => spec.qualquer || spec.set.has(t2.w) || spec.set.has(t2.b);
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
      for (const c2 of cands) {
        const n = tentar(c2, toks, i);
        if (n > tam) {
          tam = n;
          melhores = [c2];
        } else if (n === tam && n) melhores.push(c2);
      }
      if (tam >= 2) {
        const vistos = /* @__PURE__ */ new Set();
        for (const c2 of melhores) {
          if (vistos.has(c2.chave)) continue;
          vistos.add(c2.chave);
          somar(c2.chave, c2.peso, c2.termo, "l", i);
        }
        for (let k = i; k < i + tam; k++) coberto.add(k);
      }
    }
    toks.forEach((t2, i) => {
      if (coberto.has(i)) return;
      const hs = idx.palavras.get(t2.w) || (t2.b !== t2.w ? idx.palavras.get(t2.b) : null);
      if (!hs) return;
      const vistos = /* @__PURE__ */ new Set();
      for (const h2 of hs) {
        if (vistos.has(h2.chave)) continue;
        vistos.add(h2.chave);
        somar(h2.chave, h2.peso, t2.w, h2.verbo ? "v" : "p", i);
      }
    });
    const n3 = [];
    if (lexicoCarregado()) {
      toks.forEach((t2, i) => {
        if (t2.w.length < 3) return;
        const a = analisarPalavra(t2.w);
        if (!a) return;
        if (a.narrativa) n3.push({ chave3: a.narrativa, termo: t2.w, pos: i, classe: a.classe, forte: !!a.narrativaForte, participio: !!(a.traços && a.traços.tempo === "particípio") });
        if (coberto.has(i) || idx.palavras.has(t2.w) || idx.palavras.has(t2.b) || t2.w.length < 4) return;
        if (a.narrativa) {
          somar(a.narrativa.split(".").slice(0, 2).join("."), 0.5, t2.w, "x", i);
          return;
        }
        if (!a.sentido || a.inferido) return;
        const chave2 = SENTIDO_PARA_FUNCAO[a.sentido];
        if (chave2 && (a.codigo === "V" || a.sentido === "noun.feeling")) somar(chave2, 0.5, t2.w, "x", i);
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
      for (const v2 of lista2(e.v)) for (const f of formas(v2)) if (!verbo.has(f)) verbo.set(f, SEM_VERBO[ch] || ch.split(".")[1]);
    }
    for (const v2 of COMUNS) for (const f of formas(v2)) if (!verbo.has(f)) verbo.set(f, "ação");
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
    for (const [cat, c2] of Object.entries(CATEGORIAS)) {
      for (const [sub2, s] of Object.entries(c2.subtipos)) {
        for (const p of lista2(s.p)) {
          if (p.includes("_")) continue;
          for (const f of [p, ...plural2(p)]) if (!subst.has(f)) subst.set(f, `${cat}.${sub2}`);
        }
      }
    }
    for (const p of lista2(PESSOAS_COMUNS)) for (const f of [p, ...plural2(p)]) if (!subst.has(f)) subst.set(f, "personagem.sem_nome");
    for (const p of lista2(COLETIVOS)) if (!subst.has(p)) subst.set(p, "personagem.coletivo");
    IDX = { fech, adv, verbo, adj, subst };
    return IDX;
  }
  var AVALIATIVO_MENTE = /^(felizmente|infelizmente|obviamente|evidentemente|claramente|lamentavelmente|naturalmente|surpreendentemente|estranhamente|curiosamente)$/;
  var INTENSO_MENTE = /^(extremamente|absurdamente|terrivelmente|incrivelmente|totalmente|completamente|absolutamente|profundamente|perfeitamente|levemente|ligeiramente)$/;
  function anatomia(texto, nomes = /* @__PURE__ */ new Map()) {
    const I = indice2();
    const out = [];
    const re2 = /[A-Za-zÀ-ÿ]+(?:['’-][A-Za-zÀ-ÿ]+)*/g;
    let m;
    let i = 0;
    while (m = re2.exec(texto)) {
      const t2 = m[0];
      const w = t2.toLowerCase();
      const b = semCliticos(w);
      const ant = out[out.length - 1];
      let classe = null;
      let sem = null;
      let lema = null;
      let lx = null;
      const inicio = i === 0 || /[.!?—–"“]\s*$/.test(texto.slice(Math.max(0, m.index - 3), m.index));
      if (/^[A-ZÀ-Ý]/.test(t2) && (nomes.has(w) || !inicio && !I.fech.has(w))) {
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
      } else if (!I.adj.has(w) && (lx = lexicoCarregado() ? analisarPalavra(t2) : null)) {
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
        const l2 = analisarPalavra(t2);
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
      out.push({ t: t2, ...lema && lema !== w ? { lema } : {}, ...tracos ? { tracos } : {}, ...narr ? { narr } : {}, classe: classe === "preposicao" ? "preposição" : classe === "conjuncao" ? "conjunção" : classe === "interjeicao" ? "interjeição" : classe, sem, ini: m.index, fim: m.index + t2.length });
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
    for (const [cat, c2] of Object.entries(CATEGORIAS)) {
      for (const [sub2, s] of Object.entries(c2.subtipos)) {
        for (const p of lista3(s.p)) {
          if (p.includes("_")) {
            const toks = p.split("_");
            if (!multi.has(toks[0])) multi.set(toks[0], []);
            multi.get(toks[0]).push({ toks, cat, sub: sub2, lema: toks.join(" ") });
          } else {
            for (const f of [p, ...plural2(p)]) if (!um.has(f)) um.set(f, { cat, sub: sub2, lema: p });
          }
        }
      }
    }
    const pessoas = /* @__PURE__ */ new Set();
    for (const p of lista3(PESSOAS_COMUNS)) {
      pessoas.add(p);
      for (const f of plural2(p)) pessoas.add(f);
    }
    const coletivos = new Set(lista3(COLETIVOS));
    IDX2 = { um, multi, pessoas, coletivos };
    return IDX2;
  }
  function tokensComPos(texto) {
    const out = [];
    const re2 = /[A-Za-zÀ-ÿ]+(?:['’-][A-Za-zÀ-ÿ]+)*/g;
    let m;
    while (m = re2.exec(texto)) out.push({ t: m[0], w: m[0].toLowerCase(), ini: m.index, fim: m.index + m[0].length });
    return out;
  }
  function reconhecerMundo(frases, ident, narrador) {
    const I = indice3();
    const fichas = /* @__PURE__ */ new Map();
    const mencoesPorFrase = [];
    const ficha = (cat, sub2, nome) => {
      const k = `${cat}:${nome.toLowerCase()}`;
      if (!fichas.has(k)) fichas.set(k, { id: k, nome, categoria: cat, subtipo: sub2, mencoes: 0, frases: [], atributos: /* @__PURE__ */ new Map(), formas: /* @__PURE__ */ new Set() });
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
        for (const d2 of [k + 1, k + 2, k - 1]) {
          const a = anat[d2];
          if (a && a.classe === "adjetivo" && (d2 !== k + 2 || anat[k + 1]?.classe === "adjetivo" || anat[k + 1]?.t === "e")) out.push(a.t.toLowerCase());
        }
        return out;
      };
      const add2 = (k, len, cat, sub2, nome) => {
        const fi = ficha(cat, sub2, nome);
        fi.mencoes++;
        if (fi.frases[fi.frases.length - 1] !== iF) fi.frases.push(iF);
        fi.formas.add(f.texto.slice(toks[k].ini, toks[k + len - 1].fim));
        for (const a of adjDe(k + len - 1)) fi.atributos.set(a, (fi.atributos.get(a) || 0) + 1);
        ms.push({ id: fi.id, nome, categoria: cat, subtipo: sub2, ini: f.inicio + toks[k].ini, fim: f.inicio + toks[k + len - 1].fim });
      };
      for (let k = 0; k < toks.length; k++) {
        const { t: t2, w } = toks[k];
        const ant = toks[k - 1]?.w || "";
        if (/^[A-ZÀ-Ý]/.test(t2) && nomeados.has(w)) {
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
            const sub2 = antes && antes.cat === cat ? antes.sub : cat === "grupo" ? "familia" : "regiao";
            add2(k, len, cat, sub2, p.nome);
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
          const ehPlural2 = /s$/.test(w) && w !== "deus";
          if (ehPlural2 || I.coletivos.has(w)) add2(k, 1, "personagem", "coletivo", `${fem ? "as" : "os"} ${w}`);
          else add2(k, 1, "personagem", "sem_nome", `${fem ? "a" : "o"} ${w}`);
          continue;
        }
        if (I.coletivos.has(w) && DET.has(ant)) {
          add2(k, 1, "personagem", "coletivo", w);
          continue;
        }
        const cands = I.multi.get(w);
        if (cands) {
          const c2 = cands.find((x) => x.toks.every((tk, j) => toks[k + j] && toks[k + j].w === tk));
          if (c2) {
            add2(k, c2.toks.length, c2.cat, c2.sub, c2.lema);
            k += c2.toks.length - 1;
            continue;
          }
        }
        const e = I.um.get(w);
        if (e && !/^[A-ZÀ-Ý]/.test(t2) || e && k === 0) {
          if (anat[k] && anat[k].classe === "verbo" && !DET.has(ant)) continue;
          add2(k, 1, e.cat, e.sub, e.lema);
          continue;
        }
        if (!e && lexicoCarregado() && t2.length > 2) {
          const maiusc = /^[A-ZÀ-Ý]/.test(t2);
          if (maiusc && k > 0 && !nomeados.has(w)) {
            const a2 = analisarPalavra(t2);
            if (a2 && a2.codigo === "P" && a2.mundo && a2.mundo.startsWith("lugar.")) {
              const [c3, sb2] = a2.mundo.split(".");
              add2(k, 1, c3, sb2, t2);
            }
            continue;
          }
          if (maiusc || !DET.has(ant) || anat[k] && anat[k].classe === "verbo") continue;
          const a = analisarPalavra(w);
          if (!a || !a.mundo || a.codigo === "V" || a.codigo === "R" || a.codigo === "A") continue;
          const [c2, sb] = a.mundo.split(".");
          if (c2 === "personagem") {
            const fem = /^(a|as|uma|aquela|aquelas|esta|essa|essas|da|na|à|pela|das|nas)$/.test(ant);
            if (/s$/.test(w) && a.flexao !== "lema") add2(k, 1, "personagem", "coletivo", `${fem ? "as" : "os"} ${w}`);
            else add2(k, 1, "personagem", "sem_nome", `${fem ? "a" : "o"} ${w}`);
          } else add2(k, 1, c2, sb, a.lema);
        }
      }
    });
    if (narrador && narrador.pessoa === 1) {
      const fi = ficha("personagem", "narrador", "narrador");
      fi.mencoes = frases.filter((f) => f.tipo === "narracao").length;
    }
    const rel2 = /* @__PURE__ */ new Map();
    const somaRel = (a, b, tipo) => {
      if (!a || !b || a === b) return;
      const [x, y] = tipo === "conversam" || tipo === "aparecem juntos" ? [a, b].sort() : [a, b];
      const k = `${tipo}:${x}|${y}`;
      if (!rel2.has(k)) rel2.set(k, { tipo, a: x, b: y, vezes: 0 });
      rel2.get(k).vezes++;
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
    return { entidades, porCategoria, relacoes: [...rel2.values()].sort((a, b) => b.vezes - a.vezes), mencoesPorFrase };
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
    const t2 = TAXONOMIA3[p[0] + "." + p[1]];
    return t2 && t2[p[2]] || p[2] || "";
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
  function especificos(lema, forma2, n) {
    const rel2 = relacoesDe(lema);
    if (!rel2) return [];
    const out = [];
    const S = rel2.S || [], E2 = rel2.E || [];
    const ambos = S.filter((x) => E2.includes(x));
    const mist = [];
    for (let k = 0; k < Math.max(S.length, E2.length); k++) {
      if (S[k]) mist.push(S[k]);
      if (E2[k]) mist.push(E2[k]);
    }
    for (const x of [...ambos, ...mist]) {
      if (x === lema || /\s/.test(x)) continue;
      const a = analisarPalavra(x);
      if (!a || a.classe !== "verbo" || GENERICOS.has(a.lema)) continue;
      const f = flexionarComo(forma2, x.replace(/-se$/, ""));
      if (f && !out.includes(f)) out.push(f);
      if (out.length >= n) break;
    }
    return out;
  }
  function sinonimosFlexionados(forma2, n) {
    if (!relacoesCarregadas()) return [];
    const a = analisarPalavra(forma2);
    const rel2 = relacoesDe(a ? a.lema : forma2);
    if (!rel2) return [];
    const out = [];
    for (const x of [...rel2.S || [], ...rel2.V || []]) {
      if (/\s/.test(x) || x === (a && a.lema)) continue;
      const f = flexionarComo(forma2, x.replace(/-se$/, ""));
      if (f && !out.includes(f) && f !== forma2) out.push(f);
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
      const t2 = f.texto;
      const mF = t2.match(FILTRO);
      if (mF && f.funcoes.focalizar.quem) {
        add2({
          i,
          regra: "filtro",
          funcao: "focalizar",
          titulo: "Tire o filtro de percepção",
          detalhe: "O leitor já está nos olhos de " + f.funcoes.focalizar.quem + ". Mostrar direto o que foi percebido aproxima a cena.",
          troca: { de: t2, para: maiuscula(mF.groups.resto) }
        });
      }
      const mP = t2.match(PENSOU_QUE);
      if (mP && f.funcoes.interiorizar.modo === 1) {
        add2({
          i,
          regra: "indireto-livre",
          funcao: "interiorizar",
          titulo: "Experimente o indireto livre",
          detalhe: 'Sem o "pensou que", o pensamento soa na voz da personagem.',
          troca: { de: t2, para: maiuscula(mP.groups.resto) + "." }
        });
      }
      const mQ = t2.match(PERGUNTOU_SE);
      if (mQ) {
        add2({
          i,
          regra: "indireto-livre",
          funcao: "interiorizar",
          titulo: "Deixe a pergunta na cabeça da personagem",
          detalhe: 'A pergunta direta, sem "perguntou-se se", põe o leitor dentro da dúvida.',
          troca: { de: t2, para: maiuscula(mQ.groups.resto) + "?" }
        });
      }
      const emo = (f.termos || []).find((x) => x.chave === "interiorizar.emocao" && MOSTRAR_EMOCAO[x.termo]);
      const temCorpo = [fr[i - 1], f, fr[i + 1]].some((x) => x && (x.termos || []).some((y) => y.chave === "representar.gesto" || y.chave === "interiorizar.corpo"));
      if (emo && !temCorpo && /\b(sentiu|sentia|estava|ficou|com)\b/i.test(t2)) {
        add2({
          i,
          regra: "mostrar",
          funcao: "interiorizar",
          titulo: `Mostre a ${emo.termo} pelo corpo`,
          detalhe: "Nomear a emoção informa; um gesto ou sensação faz o leitor sentir junto.",
          opcoes: MOSTRAR_EMOCAO[emo.termo]
        });
      }
      if (!emo && lexicoCarregado() && !temCorpo && /\b(sentiu|sentia|estava|ficou|com|de)\b/i.test(t2)) {
        for (const m of t2.matchAll(/[\p{L}]+/gu)) {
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
      const mente = (t2.match(/\b[a-zà-ÿ]{4,}mente\b/gi) || []).filter((w) => !/^(mente|somente|semente|clemente|demente)$/i.test(w));
      if (mente.length >= 2) {
        add2({
          i,
          regra: "adverbios",
          funcao: "avaliar",
          titulo: `${mente.length} advérbios em -mente na mesma frase`,
          detalhe: `Corte um ou troque por um verbo mais forte: ${mente.join(", ")}.`
        });
      }
      const pron = (t2.match(/^(Ele|Ela)\b/) || [])[1];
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
      const v2 = (f.texto.toLowerCase().match(/[—–-]\s*([a-zà-ÿ]+)/g) || []).map((x) => x.replace(/[—–-]\s*/, "")).find((w) => FALA.has(w));
      if (v2 && !["disse", "perguntou", "respondeu", "falou"].includes(v2)) seq.push(i);
      else seq = [];
      if (seq.length === 3) add2({
        i: seq[0],
        regra: "fala",
        funcao: "representar",
        titulo: "3 falas seguidas com verbo de fala chamativo",
        detalhe: '"Disse" e "perguntou" somem na leitura; verbos chamativos em sequência puxam a atenção para a atribuição.'
      });
    });
    for (const c2 of r.cenas || []) {
      const sc = fr.slice(c2.inicio, c2.fim + 1).filter(narr);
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
      const sentidos = c2.perfil && c2.perfil.sentidos || [];
      const soVisao = sentidos.length && sentidos.every((x) => /\.(visao|cor|luz)$/.test(x.chave)) && sentidos.reduce((t2, x) => t2 + x.vezes, 0) >= 3;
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
      if (!c2.mentes.length && sc.length >= 6) add2({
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
          const t2 = toks[k][0];
          const a = analisarPalavra(t2);
          if (!a) continue;
          if (a.classe === "verbo" && GENERICOS.has(a.lema)) {
            const ops = especificos(a.lema, t2, 6);
            if (ops.length >= 2) {
              feitas++;
              add2({
                i,
                regra: "verbo-generico",
                funcao: "representar",
                titulo: `"${t2}" é um verbo genérico`,
                detalhe: `Um verbo mais específico mostra o jeito da ação: ${ops.join(", ")}.`,
                opcoes: ops,
                palavra: t2,
                troca: { de: f.texto, para: f.texto.slice(0, toks[k].index) + casarCaixa(t2, ops[0]) + f.texto.slice(toks[k].index + t2.length) }
              });
            }
          }
          if (/^(muito|bem|bastante|tão|super|extremamente|realmente)$/i.test(t2) && toks[k + 1]) {
            const b = analisarPalavra(toks[k + 1][0]);
            if (b && /adjetivo/.test(b.classe)) {
              const rel2 = relacoesDe(b.lema);
              const ops = rel2 ? [.../* @__PURE__ */ new Set([...rel2.V || [], ...rel2.S || []])].filter((x) => x !== b.lema && !/\s/.test(x)).map((x) => flexionarComo(toks[k + 1][0], x) || x).filter((x, j, arr) => x.toLowerCase() !== toks[k + 1][0].toLowerCase() && arr.indexOf(x) === j).slice(0, 6) : [];
              if (ops.length >= 2) {
                feitas++;
                add2({ i, regra: "intensificador", funcao: "descrever", titulo: `"${t2} ${toks[k + 1][0]}": um adjetivo mais forte`, detalhe: `Em vez de reforçar com "${t2}", troque por uma palavra mais precisa: ${ops.join(", ")}.`, opcoes: ops, palavra: `${t2} ${toks[k + 1][0]}` });
              }
            }
          }
          if (/mente$/i.test(t2) && k > 0) {
            const v2 = analisarPalavra(toks[k - 1][0]);
            if (v2 && v2.classe === "verbo") {
              const ops = especificos(v2.lema, toks[k - 1][0], 6);
              if (ops.length >= 2) {
                feitas++;
                add2({ i, regra: "verbo-e-adverbio", funcao: "representar", titulo: `"${toks[k - 1][0]} ${t2}"`, detalhe: `Um verbo que já traz o jeito dispensa o advérbio: ${ops.join(", ")}.`, opcoes: ops, palavra: `${toks[k - 1][0]} ${t2}` });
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
      for (const t2 of tempos) if (t2) cont[t2]++;
      const base = cont.passado >= cont.presente ? "passado" : "presente";
      if (cont[base] >= 4) {
        let n = 0;
        tempos.forEach((t2, i) => {
          if (t2 && t2 !== base && n < 4) {
            n++;
            add2({ i, regra: "tempo-verbal", funcao: "estruturar", titulo: `A narração passou para o ${t2}`, detalhe: `O texto é narrado no ${base}; aqui os verbos estão no ${t2}. Se não for de propósito (presente histórico, um comentário do narrador), volte para o ${base}.` });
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
        const t2 = tam(f);
        if (corrida.length && Math.abs(t2 - tam(corrida[corrida.length - 1])) > Math.max(5, t2 * 0.4)) fecha2();
        corrida.push(f);
      });
      fecha2();
    }
    const ev = r.eventos;
    if (ev) {
      for (const c2 of ev.cenas) {
        const tam = c2.ultima - c2.primeira + 1;
        if (tam >= 6 && !c2.nucleos.length) add2({
          i: c2.primeira,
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
  var CAUSA2 = {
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
  var NEGA2 = /* @__PURE__ */ new Set(["não", "nunca", "jamais", "nem", "tampouco"]);
  var TENTATIVA = new Set([...formas("tentar"), ...formas("tentar").values()].map((x) => x));
  var INTENCAO2 = /* @__PURE__ */ new Set([...formas("querer"), ...formas("planejar"), ...formas("pretender"), ...formas("desejar"), ...formas("precisar"), ...formas("dever"), "ia", "iam", "iria", "iriam", "vou", "vai", "vamos", "vão"]);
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
    for (const [tipo, t2] of Object.entries(TIPOS_EVENTO)) {
      for (const [sub2, s] of Object.entries(t2.subtipos)) {
        for (const lema of lista4(s.v)) {
          const l = lema.replace(/-se$/, "");
          const m = l.match(/^(.*)(ar|er|ir)$/);
          const extra = m ? REG[m[2]].map((x) => m[1] + x) : [];
          for (const f of [...formas(lema), ...extra]) {
            if (f.length < 3) continue;
            if (!verbo.has(f)) verbo.set(f, { chave: `${tipo}.${sub2}`, lema: lema.replace(/-se$/, "") });
          }
        }
      }
    }
    IDX3 = { verbo };
    return IDX3;
  }
  function tokens2(texto) {
    const out = [];
    const re2 = /[A-Za-zÀ-ÿ]+(?:['’-][A-Za-zÀ-ÿ]+)*/g;
    let m;
    while (m = re2.exec(texto)) out.push({ t: m[0], w: m[0].toLowerCase(), ini: m.index, fim: m.index + m[0].length });
    return out;
  }
  function trechosDeFala(texto, tipo) {
    const out = [];
    for (const m of texto.matchAll(/[“"«]([^”"»]*)[”"»]/g)) out.push([m.index, m.index + m[0].length]);
    if (tipo === "dialogo" && /^\s*[—–-]/.test(texto)) {
      const partes2 = [...texto.matchAll(/\s*[—–]\s*/g)].map((m) => m.index);
      partes2.push(texto.length);
      for (let k = 0; k < partes2.length - 1; k += 2) out.push([partes2[k], partes2[k + 1]]);
    }
    return out;
  }
  var PRON2 = { ele: "m", ela: "f", eles: "m", elas: "f" };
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
        const { t: t2, w, ini } = toks[k];
        if (/^[A-ZÀ-Ý]/.test(t2) && k > 0) continue;
        const b = semCliticos(w);
        if (NAO_EVENTO.has(b)) continue;
        let hit = I.verbo.get(w) || I.verbo.get(b);
        if (!hit && lexicoCarregado() && b.length > 3 && !/^[A-ZÀ-Ý]/.test(t2)) {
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
        const forma2 = /(ndo)$/.test(b) ? "gerundio" : /(ar|er|ir|or)$/.test(b) ? "infinitivo" : "finito";
        const janela = toks.slice(Math.max(0, k - 3), k).map((x) => x.w);
        let modo = "aconteceu";
        const ninguem = janela.some((x) => x === "ninguém" || x === "nada" || x === "nenhum" || x === "nenhuma");
        if (ninguem || janela.some((x) => NEGA2.has(x))) modo = "negado";
        else if (janela.some((x) => TENTATIVA.has(x))) modo = "tentado";
        else if (RE_IMINENTE.test(texto.slice(0, ini))) modo = "iminente";
        else if (janela.some((x) => INTENCAO2.has(x)) || RE_PARA.test(texto.slice(Math.max(0, ini - 12), ini))) modo = "planejado";
        else if (janela.some((x) => POSSIVEL.has(x)) || tempo === "futuro_pret" || /(asse|esse|isse|assem|essem|issem)$/.test(b) || RE_SE.test(texto.slice(0, ini).split(/[.;]/).pop())) modo = "possível";
        if (forma2 === "infinitivo" && modo === "aconteceu") {
          if (!janela.some((x) => COMECO.has(x))) modo = "planejado";
        }
        if (forma2 === "gerundio" && modo === "aconteceu" && daFrase.length) continue;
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
        const pronAntes = toks.slice(0, k).reverse().find((x) => PRON2[x.w] || x.w === "eu" || x.w === "nós");
        if (pronAntes && (!ultimaAntes || pronAntes.ini > ultimaAntes.a)) {
          if (pronAntes.w === "eu" || pronAntes.w === "nós") agente = narrador.pessoa === 1 ? "narrador" : agente;
          else agente = ultimoPorGenero[PRON2[pronAntes.w]] || (ultimoNomeado && (!genero.get(ultimoNomeado) || genero.get(ultimoNomeado) === PRON2[pronAntes.w]) ? ultimoNomeado : agente);
        }
        const semSujeito = !antesDoVerbo.length && !pronAntes;
        if (narrador.pessoa === 1 && semSujeito && (/(ei|amos|emos|imos)$/.test(b) || /o$/.test(b) && !tempo && b.length > 3 || /i$/.test(b) && tempo === "perfeito")) agente = "narrador";
        const indef = toks.slice(Math.max(0, k - 2), k).reverse().find((x) => /^(todos|todas|alguém|ambos|ambas|eles|elas)$/.test(x.w));
        if (indef && !(pronAntes && pronAntes.ini > indef.ini) && !(ultimaAntes && ultimaAntes.a > indef.ini)) agente = PRON2[indef.w] ? agente || indef.w : indef.w;
        if (ninguem) agente = null;
        else if (!agente && hit.chave.startsWith("mundo.")) agente = null;
        else if (!agente) agente = ultimoAgente;
        const resto = texto.slice(toks[k].fim);
        const corte = resto.search(/[,;.!?]\s|\s(e|mas|enquanto|quando|porque)\s/);
        const limite = toks[k].fim + (corte < 0 ? resto.length : corte);
        const depois = ments.filter((m) => m.a >= toks[k].fim && m.a < limite + 20 && m.nome !== agente && m.categoria !== "tempo");
        const comX = (m) => /\b(com|usando|empunhando)\s+(o|a|os|as|um|uma|seu|sua)?\s*$/i.test(texto.slice(Math.max(0, m.a - 20), m.a));
        const dono2 = (m) => /\b(d[oa]s?|de)\s*$/i.test(texto.slice(Math.max(0, m.a - 5), m.a));
        const alvo = depois.find((m) => ["personagem", "criatura"].includes(m.categoria) && !comX(m) && !dono2(m)) || depois.find((m) => ["objeto", "grupo", "poder"].includes(m.categoria) && !comX(m)) || depois.find((m) => m.categoria === "corpo" && !comX(m));
        const instr = depois.find((m) => ["objeto", "poder", "corpo"].includes(m.categoria) && comX(m));
        const lugarAlvo = depois.find((m) => m.categoria === "lugar" && !PARTE.has(m.nome));
        const relatado = naFala(ini);
        const [tipo, sub2] = hit.chave.split(".");
        const ev = {
          id: eventos.length,
          frase: iF,
          cena,
          ini: f.inicio + ini,
          fim: f.inicio + toks[k].fim,
          verbo: aux ? `${toks[k - 1].t} ${t2}` : t2,
          lema: hit.lema,
          tipo,
          subtipo: sub2,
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
          const onde = sub2 === "partida" ? null : lugarAlvo ? lugarAlvo.nome : null;
          if (onde || sub2 === "partida") {
            posicoes.set(agente, onde || "(saiu)");
            historicoPos.push({ frase: iF, quem: agente, onde: onde || "(saiu)" });
          }
        }
      }
      for (const m of ments) {
        if (m.categoria !== "evento") continue;
        const ch = NOMINAL[m.subtipo] || "mundo.ocorrencia";
        const [tipo, sub2] = ch.split(".");
        daFrase.push({
          id: -1,
          frase: iF,
          cena,
          ini: m.ini,
          fim: m.fim,
          verbo: m.nome,
          lema: m.nome,
          tipo,
          subtipo: sub2,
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
        const rel2 = relacoesDe(a.lema);
        const alvo = /* @__PURE__ */ new Set([...rel2 && rel2.C || [], ...CAUSA2[a.lema] || []]);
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
      let c2 = cenas2[e.cena];
      if (!c2) c2 = cenas2[e.cena] = { cena: e.cena, primeira: e.frase, ultima: e.frase, lugares: /* @__PURE__ */ new Map(), quando: null, agentes: /* @__PURE__ */ new Map(), total: 0, nucleos: [], tipos: {} };
      c2.ultima = e.frase;
      c2.total++;
      if (e.lugar) c2.lugares.set(e.lugar, (c2.lugares.get(e.lugar) || 0) + 1);
      if (!c2.quando && e.quando) c2.quando = e.quando;
      if (e.agente && !e.relatado) c2.agentes.set(e.agente, (c2.agentes.get(e.agente) || 0) + 1);
      if (e.nucleo) c2.nucleos.push(e.id);
      c2.tipos[e.tipo] = (c2.tipos[e.tipo] || 0) + 1;
    }
    const resumoCenas = cenas2.filter(Boolean).map((c2) => ({
      cena: c2.cena,
      primeira: c2.primeira,
      ultima: c2.ultima,
      total: c2.total,
      quando: c2.quando,
      lugar: [...c2.lugares.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] || null,
      agentes: [...c2.agentes.entries()].sort((a, b) => b[1] - a[1]).map(([n]) => n).slice(0, 5),
      nucleos: c2.nucleos,
      tipos: c2.tipos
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
    let soma3 = 0;
    const pistas = [];
    for (const [peso, pista] of sinais) {
      if (peso > 0) {
        soma3 += peso;
        pistas.push(pista);
      } else if (peso < 0) {
        soma3 += peso;
      }
    }
    return { score: soma3 <= 0 ? 0 : 1 - Math.exp(-soma3), pistas };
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
    const sinais = EXPOSICAO.map((re2, i) => [
      re2.test(frase.texto) ? [0.7, 0.45, 0.8, 0.4, 0.9, 0.45][i] : 0,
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
    const livre2 = pergExcl || interj || tagFinal || deitico && (mente || tempos.futuro_pret || pre.curta) || fragmento;
    const psico = mente > 0 || emocao > 0;
    const r = pontuar([
      [citado ? 1.3 : 0, "pensamento citado"],
      [pergExcl ? 0.9 : 0, "pergunta/exclamação na narração"],
      [interj ? 0.9 : 0, "interjeição na narração"],
      [tagFinal ? 0.9 : 0, 'comentário colado ao pensamento ("…, claro.")'],
      [deitico && livre2 ? 0.6 : 0, "agora/aqui com verbo no passado"],
      [fragmento && livre2 ? 0.6 : 0, "fragmento de pensamento"],
      [tempos.futuro_pret && narracao ? 0.35 : 0, "futuro do pretérito"],
      [mente * 0.75, "verbo de pensamento ou memória"],
      [emocao * 0.45, "emoção nomeada"],
      [frase.tipo === "dialogo" && !citado ? -1 : 0, ""]
    ]);
    const modo = r.score < 0.2 ? null : citado ? 3 : livre2 ? 2 : psico ? 1 : 2;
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
    const t2 = frase.texto;
    const inicioTempo = ESTRUTURA_INICIO[0].test(t2) || ESTRUTURA_INICIO[1].test(t2);
    const analepse = u(/\b(anos antes|dias antes|lembrou-se de quando|naquele tempo|tempos atrás|anos atrás)\b/i).test(t2);
    const prolepse = u(/\b(mais tarde ele|anos depois ela|ele ainda não sabia|ela ainda não sabia|só (descobriria|saberia|entenderia))\b/i).test(t2);
    const primeiraDoParagrafo = ctx.anterior && ctx.anterior.paragrafo !== frase.paragrafo;
    const r = pontuar([
      [inicioTempo ? 1.3 : 0, "transição de tempo ou lugar"],
      [ESTRUTURA_INICIO[2].test(t2) && primeiraDoParagrafo ? 0.35 : 0, "conector de sequência"],
      [analepse ? 0.9 : 0, "volta ao passado (analepse)"],
      [prolepse ? 1 : 0, "antecipação (prolepse)"],
      [ctx.depoisDeQuebra ? 0.25 : 0, "abre cena nova"]
    ]);
    return { ...r, marca: analepse ? "analepse" : prolepse ? "prolepse" : inicioTempo ? "transicao" : null };
  }
  function focalizar(frase, pre, ctx) {
    if (frase.tipo === "quebra") return { score: 0, pistas: [], quem: null, marcado: false };
    if (frase.tipo === "titulo") {
      for (const re2 of POV_CABECALHO) {
        const m = frase.texto.match(re2);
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
    let soma3 = 0;
    if (iPerc >= 0) {
      const antes = nomes.filter((n) => n.pos < iPerc && iPerc - n.pos <= 6);
      if (antes.length) {
        quem = antes[antes.length - 1].nome;
        soma3 += 1.2;
        pistas.push(`percepção atribuída a ${quem}`);
      } else if (pre.primeiraPessoa > 0 && ctx.narrador.pessoa === 1) {
        quem = "narrador";
        soma3 += 0.9;
        pistas.push("percepção do narrador em 1ª pessoa");
      } else if (minus.slice(Math.max(0, iPerc - 3), iPerc).some((w) => PRONOMES_3P.has(w))) {
        const pron = minus.slice(Math.max(0, iPerc - 3), iPerc).find((w) => PRONOMES_3P.has(w));
        quem = ctx.resolverPronome && ctx.resolverPronome(pron) || ctx.focoAtual || ctx.ultimoNome || null;
        soma3 += quem ? 0.7 : 0.4;
        pistas.push("percepção com pronome");
      }
    }
    if (u(/\bdo ponto de vista de\b|\bpelos olhos de\b/i).test(frase.texto)) {
      const n = nomes[nomes.length - 1];
      if (n) {
        quem = n.nome;
        soma3 += 1.5;
        pistas.push("marca explícita de ponto de vista");
      }
    }
    if (!quem && ctx.depoisDeQuebra && nomes.length && nomes[0].pos <= 1) {
      quem = nomes[0].nome;
      soma3 += 0.4;
      pistas.push("personagem abre a cena");
    }
    const score = soma3 <= 0 ? 0 : 1 - Math.exp(-soma3);
    return { score, pistas, quem, marcado: Boolean(quem) };
  }
  function avaliar(frase, pre) {
    if (frase.tipo === "quebra" || frase.tipo === "titulo" || frase.tipo === "dialogo") return { score: 0, pistas: [] };
    let semCitacao = frase.texto.replace(/\*[^*]+\*|_[^_]+_|"[^"]*"|“[^”]*”|«[^»]*»/g, " ");
    for (const t2 of frase.italicos || []) semCitacao = semCitacao.replace(t2, " ");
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

  // engine/src/matematica.js
  function maxDe(lista5, vazio = -Infinity) {
    let m = vazio, achou = false;
    for (const v2 of lista5) if (Number.isFinite(v2) && (!achou || v2 > m)) {
      m = v2;
      achou = true;
    }
    return m;
  }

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
  var FAMILIAS2 = {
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
    return FAMILIAS2[n]?.papeis[papel] || papel;
  }
  var TOTAL_PAPEIS = Object.values(FAMILIAS2).reduce((s, f) => s + Object.keys(f.papeis).length, 0);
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

  // engine/src/escritor-tabelas.js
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

  // engine/src/escritor.js
  function gerador(semente) {
    let h2 = 2166136261;
    for (const c2 of String(semente ?? "mesa")) h2 = Math.imul(h2 ^ c2.charCodeAt(0), 16777619);
    const r = () => {
      h2 = h2 + 1831565813 | 0;
      let t2 = h2;
      t2 = Math.imul(t2 ^ t2 >>> 15, t2 | 1);
      t2 ^= t2 + Math.imul(t2 ^ t2 >>> 7, t2 | 61);
      return ((t2 ^ t2 >>> 14) >>> 0) / 4294967296;
    };
    r.escolher = (lst) => lst[Math.floor(r() * lst.length)];
    Object.defineProperty(r, "estadoRng", { get: () => h2, set: (x) => {
      h2 = x | 0;
    } });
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
  var FEM_EXTRA = new Set("foice planície prisão mansão ponte torre capital catedral fonte árvore noite paz lei cruz nave chave mão ordem nuvem cidadela base sede rede corte".split(" "));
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
  var CONHECIDOS_L = new Set(Object.values(TRACOS_LUGAR).flatMap((x) => [...x]).concat("navio arena cemitério".split(" ")));
  var CONHECIDOS_O = new Set(Object.values(TRACOS_OBJETO).flatMap((x) => [...x]).concat("lanterna bússola baú cofre".split(" ")));
  var SILABAS = "a ka ki ko ku sa shi su ta to na ni no ha hi ho ma mi mo ya yu yo ra ri ro ru re ke se te ne me ze ji da do ga go ba bo".split(" ");
  var NOMES_BASE = "Kenji Sora Yuki Haru Rin Aiko Takeshi Mei Ren Hana Daichi Kaori Sakura Riku Akira Emi Kaito Nami Shun Yuna Gojo Megumi Nobara Yuji Maki Toji Naoya Sayaka Kenta Hiro Lin Rei Ayumi Shoto Mai Hinata Riko Kaede Tadashi Mizuki Ana Bruno Carla Diego Elisa Felipe Gabriela Heitor Iara João Lara Mateus Nina Otávio Paula Rafael Sofia Tiago Vitória".split(" ");
  var NOMES_GERADOS = SILABAS.flatMap((a) => SILABAS.map((b) => (a + b)[0].toUpperCase() + (a + b).slice(1)));
  var BANCO = {
    nomes: [.../* @__PURE__ */ new Set([...NOMES_BASE, ...NOMES_GERADOS])],
    lugares: "vila floresta castelo cripta masmorra caverna torre templo santuário porto cidade montanha vale deserto ponte biblioteca academia taverna palácio ruína ilha pântano estação escola praça mercado navio arena fortaleza cabana catedral mina farol abadia cemitério jardim muralha oásis geleira vulcão aldeia capital fronteira estrada clareira lago rio praia lagoa bosque colina planície selva mosteiro prisão quartel fazenda moinho cais mansão teatro igreja celeiro armazém estalagem acampamento labirinto".split(" "),
    objetos: "espada adaga anel colar amuleto mapa chave livro diário carta relicário coroa cetro lanterna bússola medalhão pergaminho grimório escudo arco cálice selo frasco máscara elmo machado lança tiara bracelete talismã espelho cristal orbe tomo baú cofre báculo cajado pingente broche punhal sabre foice besta pena relógio pedra gema sino harpa flauta".split(" ")
  };

  // engine/src/sentido.js
  var PARADAS = new Set("o a os as um uma uns umas de do da dos das em no na nos nas por pelo pela pelos pelas para com sem e ou mas que se ao à aos às lhe lhes me te nos vos ele ela eles elas eu tu você seu sua seus suas meu minha isso isto aquilo este esta esse essa aquele aquela muito mais menos já ainda também só como quando onde porque pois então até sobre entre tão bem foi era é são estava estavam tinha havia".split(" "));
  var NEG = /* @__PURE__ */ new Set(["não", "nunca", "jamais", "nem", "ninguém", "nada"]);
  var semAcento = (w) => w.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  var radical = (w) => semAcento(w.toLowerCase()).replace(/(ssemos|ssem|sse|ram|ria|ava|avam|iam|ia|ou|eu|iu|ar|er|ir|ado|ada|ido|ida|ados|adas|idos|idas|ando|endo|indo|s)$/, "").slice(0, 7);
  function vetorDeSentido(texto, { mascarar = [] } = {}) {
    const v2 = /* @__PURE__ */ new Map();
    const add2 = (k, w = 1) => v2.set(k, (v2.get(k) || 0) + w);
    const toks = texto.match(/[\p{L}][\p{L}'-]*|[?!—]/gu) || [];
    let neg = false;
    toks.forEach((t2, i) => {
      if (t2 === "?") {
        add2("#pergunta");
        return;
      }
      if (t2 === "!") {
        add2("#exclamação", 0.5);
        return;
      }
      if (t2 === "—") {
        add2("#fala", 0.5);
        return;
      }
      const low = t2.toLowerCase();
      if (NEG.has(low)) {
        neg = true;
        add2("#neg");
        return;
      }
      if (mascarar.includes(t2) || /^[\p{Lu}]/u.test(t2) && i > 0) {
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
    return v2;
  }
  var BANCO_P = null;
  var IDF = /* @__PURE__ */ new Map();
  function bancoDePrototipos(extra = []) {
    if (BANCO_P && !extra.length) return BANCO_P;
    const rnd = gerador("prototipos");
    const itens = [];
    const preencherMascarado = (m) => {
      const nomes = [rnd.escolher(BANCO.nomes), rnd.escolher(BANCO.nomes), rnd.escolher(BANCO.nomes), rnd.escolher(BANCO.nomes)];
      const t2 = m.replace(/\{a:\w\}/g, "o").replace(/\{ele:\w\}/g, "ele").replace(/\{P\}/g, nomes[0]).replace(/\{A\}/g, nomes[1]).replace(/\{B\}/g, nomes[2]).replace(/\{M\}/g, nomes[3]).replace(/\{O\}/g, "o " + rnd.escolher(BANCO.objetos)).replace(/\{L2?\}/g, "a " + rnd.escolher(BANCO.lugares));
      return { t: t2, nomes };
    };
    for (const [chave2, b] of Object.entries(BEATS)) for (const m of b.moldes) for (let k = 0; k < 3; k++) {
      const { t: t2, nomes } = preencherMascarado(m);
      itens.push({ texto: t2, chave: chave2, mascarar: nomes });
    }
    for (const [chave2, lst] of Object.entries(MODELOS_PAPEL)) for (const m of lst) for (let k = 0; k < 2; k++) {
      const { t: t2, nomes } = preencherMascarado(m);
      itens.push({ texto: t2, chave: chave2, mascarar: nomes });
    }
    for (const linha of VERBOS_OPERACAO.trim().split("\n")) {
      const m = linha.match(/^(N\d+)\.(\w+) [\d.]+: (.+)$/);
      if (!m) continue;
      for (const v0 of m[3].trim().split(/\s+/)) {
        const v2 = v0.replace(/-se$/, "");
        for (const [tempo, p] of [["perfeito", 2], ["imperfeito", 2], ["presente", 2]]) {
          const f = conjugar2(v2, tempo, p);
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
    for (const [k, d2] of df) IDF.set(k, Math.log((itens.length + 1) / (d2 + 0.5)));
    for (const it of itens) it.norma = normalizar(it.v);
    BANCO_P = itens;
    return itens;
  }
  function normalizar(v2) {
    const out = /* @__PURE__ */ new Map();
    let s = 0;
    for (const [k, w] of v2) {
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

  // engine/src/camadas-tabelas-lexico.js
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
  ].map(([re2, ...r]) => [u(re2), ...r]);

  // engine/src/camadas-tabelas.js
  var LEMAS = /* @__PURE__ */ new Map();
  var FORMAS = /* @__PURE__ */ new Map();
  var semAcento2 = (w) => w.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  var FORMAS_SA = /* @__PURE__ */ new Map();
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
        const mesmoCampo = (v2) => {
          const s2 = analisarPalavra(v2)?.sentido;
          return !campo || !s2 || s2 === campo;
        };
        for (const [lst, f] of [[r.S, 0.8]]) for (const v2 of (lst || []).filter(mesmoCampo)) for (const e of LEMAS.get(v2) || []) {
          const k = `${e.n}.${e.papel}`;
          const w = e.peso * f;
          if (!best.has(k) || best.get(k).peso < w) best.set(k, { ...e, peso: w, via: v2 });
        }
        out = [...best.values()].sort((a, b) => b.peso - a.peso).slice(0, 2);
      }
    }
    DERIVADAS.set(lema, out);
    return out;
  }
  var FORMAS_CAUSA = /* @__PURE__ */ new Map();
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
    const re2 = /[\p{L}][\p{L}'-]*/gu;
    let m;
    while (m = re2.exec(texto)) out.push({ t: m[0], ini: m.index, fim: m.index + m[0].length });
    return out;
  };
  var cap = (s) => s ? s[0].toUpperCase() + s.slice(1) : s;
  var MASC_A = /^(dia|mapa|planeta|poeta|cometa|problema|tema|sistema|programa|clima|drama|idioma|fantasma|profeta|pirata|atleta|guia|monarca|patriarca|samurai)$/;
  var femHeur = (w) => /(a|ção|dade|gem|ez)$/.test(w) && !MASC_A.test(w);
  var participio = (lema) => PARTICIPIOS[lema] || conjugar2(lema, "particípio") || lema.replace(/ar$/, "ado").replace(/[ei]r$/, "ido");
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
  function falanteDe(f) {
    const m = f.texto.match(/[—–]\s*(?:\p{L}+\s+)?(disse|perguntou|respondeu|gritou|sussurrou|murmurou|falou|exclamou|retrucou|ameaçou|prometeu|confessou|mentiu|ordenou|pediu|declarou|implorou|rosnou|riu|suspirou)\s+([\p{Lu}][\p{L}'-]*|ele|ela)/u);
    return m ? m[2] : null;
  }
  function falaPura(f) {
    let t2 = f.texto.replace(/^\s*[—–-]\s*/, "");
    const k = t2.search(/\s[—–]\s/);
    if (k > 0) t2 = t2.slice(0, k);
    return t2.trim();
  }
  function atoDeFala(texto) {
    for (const [cod2, re2] of ATOS_DE_FALA) if (u(re2).test(texto)) return cod2;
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
    const c2 = /* @__PURE__ */ new Map();
    const add2 = (n, papel, s, pista, extra = {}) => {
      if (s <= 0) return;
      const a = c2.get(n);
      const outro = a && extra.lema && a.lema && a.lema !== extra.lema;
      if (!a || s > a.score) c2.set(n, { n, papel, score: Math.min(1, s + (outro ? 0.08 : 0)), pistas: [...a ? a.pistas : [], pista], ...extra, multi: !!(outro || a?.multi) });
      else {
        a.pistas.push(pista);
        if (outro) {
          a.score = Math.min(1, a.score + 0.08);
          a.multi = true;
        }
      }
    };
    const texto = f.texto;
    if (f.tipo === "quebra" || f.tipo === "titulo") return c2;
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
    if (!comSer && ATMOSFERA.test(texto) && ATMO_VERBO.test(texto.replace(/^[^,]{0,40},\s*/, ""))) return c2;
    if (!comSer && /^\s*(?:(?:dias|semanas|meses|anos|décadas) se passaram|um ano se passou|muito tempo depois|as estações mudaram|o tempo passou|a vida seguiu)\b/i.test(texto)) return c2;
    const somatico = [...texto.matchAll(GESTO_SOMATICO), ...texto.matchAll(EMOCAO_INTERIOR)].map((m) => [m.index, m.index + m[0].length]);
    const interiorEmocional = somatico.length > 0 && EMOCAO_INTERIOR.test(texto);
    EMOCAO_INTERIOR.lastIndex = 0;
    for (let k = 0; k < toks.length; k++) {
      const tk = toks[k];
      if (somatico.some(([a, b]) => tk.ini >= a && tk.ini < b)) continue;
      const lemas = lemasDe(tk.t);
      if (!lemas.length) continue;
      let tempo = tempoDe(tk.t);
      if (!tempo && /(ia|iam)$/.test(tk.t.toLowerCase()) && lemas.some((l) => /[ei]r$/.test(l) && [conjugar2(l, "imperfeito", 2), conjugar2(l, "imperfeito", 5)].includes(tk.t.toLowerCase()))) tempo = "imperfeito";
      const emFala = tk.ini < fimFala;
      const antes = toks.slice(Math.max(0, k - 2), k).map((x) => x.t.toLowerCase());
      const negado = antes.some((x) => NEG2.has(x));
      const depois = texto.slice(tk.fim, tk.fim + 60).toLowerCase();
      const ant1 = antes[antes.length - 1] || "";
      const complemento = lemas.includes(tk.t.toLowerCase()) && (MODAIS.has(ant1) || [...lemasDe(ant1)].some((l) => MODAIS_LEMA.has(l)) || ehModal(ant1));
      if (complemento) continue;
      if (DETERMINANTES.has(ant1) && !(tempo && /(ia|iam|ava|avam|ou|eu|iu|aram|eram|iram)$/.test(tk.t.toLowerCase()))) continue;
      if (lemas.includes(tk.t.toLowerCase()) && !/^(ao|sem|após)$/.test(ant1)) continue;
      const sub2 = emSubordinada(texto, tk.ini);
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
          if (sub2) s *= 0.6;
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
    if (RX.adv.test(texto) && (c2.has("N3") || c2.has("N7")) && !c2.has("N4")) add2("N4", "obstaculo", 0.42, "adversativa contra a trajetória");
    const pr = texto.match(RX.prop);
    if (pr && ehInfinitivo(pr[2])) {
      const meta = texto.slice(pr.index).replace(/[.!?…]+$/, "");
      const ja = c2.get("N3");
      add2("N3", ja ? ja.papel : "objetivo", Math.max(0.6, (ja?.score || 0) + 0.15) * fatorFala, `propósito: "${meta.slice(0, 40)}"`, { meta, ...ja ? { verbo: ja.verbo, lema: ja.lema, ini: ja.ini, fim: ja.fim } : {} });
    }
    if (RX.rumo.test(texto)) {
      const ja = c2.get("N3");
      if (ja) {
        ja.score = Math.min(1, ja.score + 0.15);
        ja.pistas.push("rumo a / em busca de");
      } else add2("N3", /busca|procura/.test(low) ? "busca" : "travessia", 0.5, "rumo a / em busca de");
    }
    const conIni = RX.con.exec(texto);
    if (conIni) {
      const papel = RX.custo.test(texto) ? "custo" : /\b(punid|castigad|condenad|banid|exilad|expuls|pres[oa]s?\b)/i.test(texto) ? "punicao" : /\b(recompens|premiad|honrad|condecorad|recebeu)/i.test(texto) ? "recompensa" : RX.pend.test(texto) ? "pendencia" : /\b(espalhou|espalhar|todos souberam|a notícia)/i.test(texto) ? "propagacao" : "alteracao";
      const jaN8 = c2.get("N8");
      add2("N8", jaN8 && jaN8.papel !== "alteracao" ? jaN8.papel : papel, conIni.index < 25 ? 0.78 : 0.6, `conector de consequência: "${conIni[0]}"`);
    } else if (RX.custo.test(texto)) add2("N8", "custo", 0.6, "custo");
    if (RX.pend.test(texto)) add2("N8", "pendencia", 0.55, "nova pendência");
    if (RX.per.test(texto)) {
      const ja = c2.get("N2");
      if (ja) {
        ja.score = Math.min(1, ja.score + 0.15);
        ja.pistas.push("de repente / foi quando");
      } else if (info.eventos.length) add2("N2", "gatilho", 0.5, "de repente + acontecimento");
    }
    if (RX.fim.test(texto)) {
      const ja = c2.get("N7");
      if (ja) {
        ja.score = Math.min(1, ja.score + 0.15);
        ja.pistas.push("finalmente / por fim");
      } else if (info.eventos.length) add2("N7", "sucesso", 0.42, "finalmente + acontecimento");
    }
    if (RX.dis.test(texto)) {
      const ja = c2.get("N11");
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
      const ja = c2.get("N6");
      if (ja) {
        ja.score = Math.min(1, ja.score + 0.15);
        ja.pistas.push("em vez de / deixando");
      } else add2("N6", "escolha", 0.55, "em vez de / deixando");
    }
    if (RX.rev.test(texto)) {
      const ja = c2.get("N5");
      if (ja) {
        ja.score = Math.min(1, ja.score + 0.15);
        ja.pistas.push("percebeu que / descobriu que");
      } else add2("N5", "descoberta", 0.62, "percebeu que / soube que");
    }
    if (RX.desm.test(texto)) add2("N5", "desmistificacao", 0.66, "na verdade / não passava de");
    if (RX.ofu.test(texto)) {
      const ja = c2.get("N9");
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
    for (const [re2, n, papel, peso, nome] of EXPRESSOES) if (re2.test(texto)) add2(n, papel, peso, `expressão: ${nome}`);
    if (CONCESSIVA.test(texto) && (/\b(não|nunca|nem)\b/i.test(texto) || RX.falha.test(texto))) add2("N4", "obstaculo", 0.68, "por mais que… não");
    if (u(/\b(separava|separavam|bloqueava|bloqueavam|isolava|isolavam|barrava|barravam)\b/i).test(texto)) add2("N4", "barramento", 0.66, "algo se interpõe");
    if (u(/\b(tinha|tinham|tenho|temos|tive) (que|de) \p{L}+r\b|\b(precisava|precisavam|precisava de)\b/i).test(texto) && f.tipo === "narracao" && !/\?\s*$/.test(texto)) add2("N3", "objetivo", 0.6, "tinha que / precisava");
    if (f.tipo === "dialogo" && u(/\b(é você|foi você|era você|(o|a) (traidor|traidora|culpado|culpada|assassino|assassina) é)\b/i).test(texto.slice(0, fimFala))) add2("N5", "identificacao", 0.7, "acusação na fala");
    nominais(texto, toks, add2);
    const semVerboForte = ![...c2.values()].some((x) => x.n !== "N1" && x.score >= 0.5);
    if (RX.est.test(texto)) add2("N1", "referencia", 0.66, "havia / existia / vivia");
    if (RX.ident.test(texto)) add2("N1", "identidade", 0.62, "chamava-se / era conhecido");
    if (/^\s*[\p{Lu}][\p{L}'-]*(\s+[\p{Lu}][\p{L}'-]*)?\s+(era|é|eram|são)\s+(o|a|os|as|um|uma)\s/u.test(texto) && semVerboForte) add2("N1", "identidade", 0.56, "X era o/um…");
    if (RX.habito.test(texto) && semVerboForte) add2("N1", "normalidade", 0.5, "hábito");
    if (info.relacoes.length && semVerboForte) add2("N1", "vinculo", 0.52, "relação vigente");
    if (info.regras.length && semVerboForte) add2("N1", "regra", 0.58, "regra do mundo");
    if (info.estados.length && semVerboForte && RX.copula.test(texto)) add2("N1", "referencia", 0.5, "estado vigente");
    const maxRegra = Math.max(0, ...[...c2.values()].map((x) => x.score));
    if (maxRegra < 0.4 && f.tipo === "narracao" && f.dominante === "representar" && !f.funcoes?.interiorizar?.ativo && !vozNarrador && !/\?\s*$/.test(texto) && toks.length >= 3) {
      const L3 = lerSentido(texto);
      if (L3 && L3.confianca >= 0.4 && L3.semelhanca >= SEM_MIN) add2(L3.n, L3.papel, 0.3 + 0.3 * L3.confianca, `protótipos (${Math.round(L3.confianca * 100)}%): parecida com "${L3.vizinhos[0].texto}"`, { prototipo: true });
    }
    if (f.tipo === "dialogo") {
      const fala2 = falaPura(f);
      if (u(/\b(vou te|vou lhe|vai pagar|vai se arrepender|se você|se der mais|ou eu|você vai morrer|eu te mato)\b/i).test(fala2)) add2("N2", "ameaca", 0.62, "ameaça na fala");
      else if (u(/\b(prometo|juro)\b/i).test(fala2)) add2("N3", "intencao", 0.5, "promessa na fala");
    }
    return c2;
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
        const t2 = toks[j].t.toLowerCase();
        if (FORMAS_CAUSA.has(t2)) {
          verbo = FORMAS_CAUSA.get(t2);
          break;
        }
        if (lemasDe(t2).length) {
          verbo = "!";
          break;
        }
        if (tempoDe(t2)) {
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
    const emissao = (c2, s) => {
      if (s === "∅") return Math.log(VAZIO);
      const x = c2.get(s);
      return x && x.score >= 0.25 ? Math.log(x.score + 0.02) : -9;
    };
    let V = /* @__PURE__ */ new Map([["∅|N0", { v: 0, trilha: [] }]]);
    for (let i = 0; i < listas.length; i++) {
      const c2 = listas[i];
      const nv = /* @__PURE__ */ new Map();
      for (const [k, { v: v2, trilha }] of V) {
        let mem = k.split("|")[1];
        if (quebras[i]) mem = "N0";
        for (const s of estados) {
          const e = emissao(c2, s);
          if (e < -8) continue;
          const bonus = s === "∅" ? 0 : 0.8 * (TR[mem]?.[s] || 0);
          const m2 = s === "∅" ? mem : s;
          const chave2 = `${s}|${m2}`;
          const total = v2 + e + bonus;
          if (!nv.has(chave2) || nv.get(chave2).v < total) nv.set(chave2, { v: total, trilha: [...trilha, s] });
        }
      }
      V = new Map([...nv].sort((a, b) => b[1].v - a[1].v).slice(0, 40));
    }
    const melhor = [...V.values()].sort((a, b) => b.v - a.v)[0];
    return melhor ? melhor.trilha : listas.map(() => "∅");
  }
  var OBJ_CENARIO = /* @__PURE__ */ new Map();
  var PRIOR_SENT = ["noun.person", "noun.animal", "noun.group", "noun.location", "noun.artifact", "noun.object", "noun.substance", "noun.food", "noun.plant", "noun.body"];
  var NAO_NOME = new Set("Garoto Fique Pode Fala Lembre Cuidado Mesmo Todo Engraçado Imagina Vai Respira Pensa Escute Atenção Muito Tá Hum Sério Valeu Obrigado Perdão Jovem Desde Ninguém Acontece Eu Postura Errar Força Nada Passo Relaxa Tenta Isso Quanto Quem Por Precisa Impressionante Alguém Venha Seria Toda Há Os Não Escuta Olha Havia Dava Veja Espera Calma Relaxa Que Quantos Quantas Qual Quem Desde Até Talvez Confesso Fala Vai Vou Bora Mano Foi Era Sem Rápido Devagar Obrigado Sim Não Ah Oh Ei Hm Droga Tchau Ele Ela Eles Elas Mas E Então Depois Quando Se Não Já Ainda Talvez Nunca Sempre Aquele Aquela Isso Aquilo Este Esta Esse Essa Por Para Com Sem Em No Na Nos Nas Um Uma O A Os As De Do Da Ao À Eu Tu Você Nós Vós Vocês Meu Minha Seu Sua Naquela Naquele Nesse Nessa Neste Nesta Enquanto Como Onde Porque Pois Logo Assim Ninguém Alguém Tudo Nada Cada Todo Toda Todos Todas Agora Hoje Ontem Amanhã Sim Lá Aqui Ali Mais Muito Pouco".split(" "));
  var RELACIONAIS = new Set("frente lado meio fundo cima baixo volta redor centro beira perto longe direita esquerda costas vez tempo jeito modo forma maneira parte resto".split(" "));
  var NOMES_NO_MEIO = /* @__PURE__ */ new Set();
  var dentroDeItalico = (t2, pos) => {
    const a = t2.slice(0, pos).split("*").length - 1;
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
      const t2 = tipoLexical(w);
      if (!t2) continue;
      out.push({ nome: t2.lema, categoria: "lexico", subtipo: null, o: t2.o, id: "L:" + t2.lema, ini, fim });
    }
    return out;
  }
  function sujeitoTexto(texto) {
    let t2 = texto.replace(/^\s*[^,]{1,25},\s*/, (m2) => /^\s*(por isso|então|depois|assim|naquela|naquele|com isso|logo|portanto|em seguida|mais tarde)/i.test(m2) ? "" : m2);
    const m = t2.match(/^\s*(?:(?:[OoAa]s?|[Uu]ma?|[Aa]quel[ea]|[Ee]st[ea]|[Ee]ss[ea])\s+)?([\p{L}'-]+(?:\s+(?:d[eoa]s?)\s+[\p{L}'-]+|\s+[\p{Lu}][\p{L}'-]*)*)/u);
    if (!m) return null;
    const w = m[1].trim();
    if (/^(ele|ela|eles|elas|não|nunca|então|depois|naquela|naquele|quando|mas|e|se|já|desde|até|quantos|quantas|que|qual|quem|onde|como|três|dois|duas|um|uma|mil|cem|horas|dias|anos|ninguém|alguém|nada|tudo|talvez|sem|por|para|com|em|de|ao|à)$/i.test(w.split(/\s/)[0])) return null;
    return w.split(/\s+/).slice(0, 5).join(" ");
  }
  function estadosDa(f, menc) {
    const out = [];
    const toks = tokens3(f.texto);
    for (const [cod2, raizes] of Object.entries(ESTADOS_TIPO)) {
      const rs = raizes.split(" ");
      for (const tk of toks) {
        const w = tk.t.toLowerCase();
        if (rs.some((r) => r.length <= 4 ? w === r || w === r + "s" || w === r + "a" || w === r + "o" || w === r + "as" || w === r + "os" : w.startsWith(r))) {
          if (cod2 !== "O.S2" && !RX.copula.test(f.texto) && !/\b(ficou|ficaram|tornou-se|caiu|jazia|mantinha-se|parecia|pareciam|estava|estavam)\b/i.test(f.texto)) continue;
          const portador = menc.filter((m) => m.ini - f.inicio <= tk.ini).slice(-1)[0] || null;
          const nome = portador ? portador.nome : sujeitoTexto(f.texto) || menc[0]?.nome || null;
          out.push({ codigo: cod2, valor: w, portador: nome, portadorId: portador ? portador.id : null });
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
    for (const [cod2, re2] of PADROES_RELACAO) {
      const m = u(re2).exec(f.texto);
      if (!m) continue;
      if (cod2 === "O.R8" && menc.length < 2 && !/separad|entre/i.test(m[0])) continue;
      const a = menc[0] || null;
      const b = menc.find((x) => x.nome !== a?.nome) || null;
      const aNome = a?.nome || sujeitoTexto(f.texto);
      if (!aNome) continue;
      out.push({ codigo: cod2, marca: m[0], a: aNome, b: b?.nome || null, aId: a?.id || null, bId: b?.id || null });
    }
    return out;
  }
  function regrasDa(f) {
    const out = [];
    if (f.tipo === "quebra" || f.tipo === "titulo") return out;
    for (const [cod2, re2] of PADROES_REGRA) {
      const m = u(re2).exec(f.texto);
      if (!m) continue;
      if (f.tipo === "dialogo" && cod2 !== "O.G6") continue;
      out.push({ codigo: cod2, marca: m[0] });
    }
    return out;
  }
  function discursoDa(f, sits, contexto) {
    const fn = f.funcoes || {};
    const out = { ativas: [] };
    for (const nome of Object.keys(FUNCAO_PARA_D)) {
      const x = fn[nome];
      if (!x || !x.ativo) continue;
      const sub3 = x.subsubtipo && SUBTIPO_PARA_D[`${nome}.${x.subtipo}.${x.subsubtipo}`] || SUBTIPO_PARA_D[`${nome}.${x.subtipo}`] || null;
      out.ativas.push({ funcao: nome, d: FUNCAO_PARA_D[nome], sub: sub3 });
    }
    const rep = fn.representar || {};
    const fala2 = f.tipo === "dialogo" || rep.ativo && ["fala_direta", "fala_relatada", "fala_livre"].includes(rep.subtipo);
    let d2 = FUNCAO_PARA_D[f.dominante] || "D1";
    let sub2 = null;
    let dominante = f.dominante;
    if ((d2 === "D7" || d2 === "D8") && f.tipo === "narracao") {
      const cont = Object.keys(FUNCAO_PARA_D).filter((n) => !["focalizar", "estruturar"].includes(n) && fn[n]?.ativo).sort((a, b) => fn[b].score - fn[a].score)[0];
      if (cont) {
        dominante = cont;
        d2 = FUNCAO_PARA_D[cont];
      } else if (sits.some((s) => ["ACA", "EVE", "PRO"].includes(s.tipo))) {
        dominante = "representar";
        d2 = "D1";
      }
      out.controle = FUNCAO_PARA_D[f.dominante];
    }
    if (fala2) {
      d2 = "D5";
      if (f.tipo === "dialogo") {
        const t2 = falaPura(f);
        sub2 = atoDeFala(t2);
        const verboFala = (f.texto.match(/[—–]\s*(\p{L}+)\s+[\p{Lu}]/u) || [])[1] || "";
        if (/^(ordenou|mandou|exigiu|implorou|suplicou|pediu)$/.test(verboFala)) sub2 = "D5.3";
        else if (/^(perguntou|indagou)$/.test(verboFala)) sub2 = "D5.2";
        else if (/^(prometeu|jurou|ameaçou)$/.test(verboFala)) sub2 = "D5.4";
        else if (/^(agradeceu|desculpou-se|xingou|praguejou)$/.test(verboFala)) sub2 = "D5.5";
        out.modo = "direto";
        out.fala = t2;
      } else {
        sub2 = atoRelatado(f.texto);
        out.modo = rep.subtipo === "fala_livre" ? "indireto livre" : "indireto";
      }
      out.enunciador = contexto.falante || null;
    } else if (/\b(conversaram|discutiram|falaram|negociaram|trocaram palavras)\b/i.test(f.texto) && !fn.interiorizar?.ativo) {
      d2 = "D5";
      sub2 = "D5.1";
      out.modo = "narrativizado";
    } else {
      const ativ = out.ativas.find((a) => a.d === d2 && dominante === a.funcao);
      sub2 = ativ?.sub || null;
      if (d2 === "D1") {
        const tipos = new Set(sits.filter((s) => !s.relatado).map((s) => s.tipo));
        const muda = sits.some((s) => s.muda);
        sub2 = tipos.has("PRO") ? "D1.5" : muda && tipos.has("EVE") ? "D1.4" : tipos.has("ACA") ? "D1.2" : tipos.has("EVE") ? "D1.1" : tipos.has("EST") ? "D1.3" : sub2 || "D1.2";
      }
      if (d2 === "D3") {
        if (u(/\b(porque|pois|já que|uma vez que|visto que|por causa d)/i).test(f.texto)) sub2 = "D3.4a";
        else if (u(/\b(é preciso|era preciso|deve-se|devia-se|basta|primeiro,|para isso)/i).test(f.texto)) sub2 = "D3.4b";
        else if (u(/^\s*(se|caso)\b|\b(a menos que|desde que|contanto que)\b/i).test(f.texto)) sub2 = "D3.4c";
        else if (u(/\b(para que|a fim de que|com o objetivo de)\b/i).test(f.texto)) sub2 = "D3.4d";
        else sub2 = sub2 || "D3.1";
      }
      if (d2 === "D4") {
        if (!sub2) sub2 = "D4.2";
        if (u(/\b(planejou|planejava|traçou um plano|calculou|primeiro .{2,40} depois)\b/i).test(f.texto)) sub2 = "D4.10";
        else if (u(/\b(pretendia|tinha a intenção|tencionava|estava decidid[oa] a|ia +\p{L}+r)\b/i).test(f.texto) && sub2 === "D4.7") sub2 = "D4.8";
        if (fn.focalizar?.ativo && fn.focalizar.subtipo === "percepcao" && !fn.interiorizar?.subtipo) sub2 = "D4.1";
      }
      if (d2 === "D6" && !sub2) sub2 = dominante === "enunciar" ? "D6.5" : "D6.1";
      if (d2 === "D2" && !sub2) sub2 = "D2.5";
      if (d2 === "D7" && !sub2) sub2 = "D7.1";
      if (d2 === "D8" && !sub2) sub2 = "D8.3";
    }
    if (!fala2 && f.tipo === "narracao" && ANTES.test(f.texto) && /\b(fora|foram|tinha|tinham|havia|haviam|\p{L}+ara|\p{L}+era|\p{L}+ira)\b/u.test(f.texto) && !fn.interiorizar?.ativo) {
      d2 = "D3";
      sub2 = "D3.2";
    }
    if (f.tipo === "quebra" || f.tipo === "titulo") {
      d2 = "D8";
      sub2 = "D8.3";
    }
    out.d = d2;
    out.sub = sub2;
    out.nome = DISCURSO[d2].nome;
    out.subNome = sub2 ? DISCURSO[d2.replace(/\..*/, "")]?.subs[sub2] || DISCURSO[sub2.slice(0, 2)]?.subs[sub2] : null;
    const foc = fn.focalizar || {};
    out.foco = { quem: foc.quem || null, grau: contexto.grau };
    const est = fn.estruturar || {};
    out.tempo = {
      ordem: sits.some((s) => s.ordem === "antes") || est.subtipo === "analepse" ? "analepse" : sits.some((s) => s.ordem === "depois") || est.subtipo === "prolepse" ? "prolepse" : "cronológica",
      ritmo: est.ativo && est.subtipo === "elipse" ? "elipse" : rep.subtipo === "habito" || sits.some((s) => s.habitual) ? "iterativo" : rep.subtipo === "sumario" || u(/\b(durante (anos|meses|semanas|dias)|anos se passaram|meses depois|com o passar)\b/i).test(f.texto) ? "sumário" : ["D2", "D3", "D6"].includes(d2) && !sits.some((s) => s.tipo === "ACA" || s.tipo === "EVE") ? "pausa" : "cena"
    };
    out.distancia = f.tipo === "dialogo" ? "mimese (mínima)" : fn.interiorizar?.ativo && fn.interiorizar.modo === 2 ? "indireto livre (média)" : out.modo === "indireto" || out.modo === "narrativizado" || out.tempo.ritmo === "sumário" ? "diegese (máxima)" : "narração (média-alta)";
    if (est.ativo && ["quebra", "titulo", "transicao_espaco", "paralela", "moldura", "gancho"].includes(est.subtipo)) out.discursiva = est.subtipo;
    return out;
  }

  // engine/src/camadas.js
  for (const linha of VERBOS_OPERACAO.trim().split("\n")) {
    const m = linha.match(/^(N\d+)\.(\w+) ([\d.]+): (.+)$/);
    if (!m) continue;
    const [, n, papel, peso, vs] = m;
    for (const v0 of vs.trim().split(/\s+/)) {
      const v2 = v0.replace(/-se$/, "");
      if (!LEMAS.has(v2)) LEMAS.set(v2, []);
      const lst = LEMAS.get(v2);
      if (!lst.some((x) => x.n === n && x.papel === papel)) lst.push({ n, papel, peso: Number(peso) });
      for (const f of [v2, ...formas(v2)]) {
        if (!FORMAS.has(f)) FORMAS.set(f, /* @__PURE__ */ new Set());
        FORMAS.get(f).add(v2);
      }
    }
  }
  for (const [f, ls] of FORMAS) {
    const k = semAcento2(f);
    if (!FORMAS_SA.has(k)) FORMAS_SA.set(k, /* @__PURE__ */ new Set());
    for (const l of ls) FORMAS_SA.get(k).add(l);
  }
  for (const v2 of VERBOS_CAUSA) for (const f of [v2, ...formas(v2)]) FORMAS_CAUSA.set(f, v2);
  for (const o of ["O.E7", "O.E6", "O.E5", "O.E4", "O.E3", "O.E2"]) for (const w of CENARIO[o].split(" ")) if (!OBJ_CENARIO.has(w)) OBJ_CENARIO.set(w, o);
  function calcularCamadas(resultado) {
    const frases = resultado.frases || [];
    const evs = resultado.eventos ? resultado.eventos.eventos : [];
    const entidades = resultado.mundo ? resultado.mundo.entidades : [];
    const nomesSeres = /* @__PURE__ */ new Set([
      ...(resultado.elenco || []).map((p) => p.nome),
      ...entidades.filter((e) => e.categoria === "personagem" || e.categoria === "criatura").map((e) => e.nome)
    ]);
    const idPorNome = new Map(entidades.map((e) => [e.nome, e.id]));
    NOMES_NO_MEIO.clear();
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
      const cod2 = MAPA_REL[r.tipo];
      if (!cod2) continue;
      relacoes.push({ codigo: cod2, nome: ONTOLOGIA[cod2].nome, a: r.a, b: r.b, frase: null, marca: r.tipo, vezes: r.vezes });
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
          descricao: `${e.agente || cap(quem || "—")} · ${e.lema}${e.alvo ? " → " + e.alvo : ""}${e.lugar ? " @ " + e.lugar : ""}`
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
          const raiz3 = pm[2];
          const lema = pm[3].startsWith("a") ? raiz3 + "ar" : LEMAS.has(raiz3 + "ir") || /(ir|uir)$/.test(raiz3 + "ir") && !LEMAS.has(raiz3 + "er") ? raiz3 + "ir" : raiz3 + "er";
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
    const papelDoPortador = (op2, i) => {
      const info = infos[i];
      const ev = info.eventos.find((e) => e.lema === op2.lema) || null;
      const absIni = op2.ini != null ? frases[i].inicio + op2.ini : null;
      const antes = absIni != null ? info.menc.filter((m) => m.ini < absIni) : [];
      const depois = absIni != null ? info.menc.filter((m) => m.ini > absIni) : info.menc;
      const sujeito2 = antes.slice(-1)[0] || null;
      const objeto = depois[0] || null;
      const antesTxt = op2.ini != null ? frases[i].texto.slice(0, op2.ini) : "";
      const nomeColado = (antesTxt.match(/(?:^|[\s,;])([\p{Lu}][\p{L}'-]+)\s+$/u) || [])[1];
      const colado = absIni != null && sujeito2 && absIni - sujeito2.fim <= 3 && (nomesSeres.has(sujeito2.nome) || /^[\p{Lu}]/u.test(sujeito2.nome));
      const sujeitoCoisa = sujeito2 && !nomesSeres.has(sujeito2.nome) && absIni != null && absIni - sujeito2.fim <= 25 && !/^\s*(ele|ela)\b/i.test(frases[i].texto);
      const pron = /^\s*(ele|ela|eles|elas)\b/i.test(frases[i].texto);
      const dono2 = pron ? (() => {
        for (let k = i - 1; k >= 0 && k >= i - 8; k--) {
          const o = opPorFrase[k].principal;
          if (o && o.n === "N3" && o.agente) return o.agente;
        }
        return null;
      })() : null;
      const primeiroTok = tokens3(frases[i].texto)[0];
      const pt = primeiroTok ? primeiroTok.t.toLowerCase() : "";
      const oculto = !sujeito2 && f2Narr(i) && primeiroTok && (op2.ini === primeiroTok.ini || op2.ini == null && (tempoDe(pt) || lemasDe(pt).length || /^(precisava|tinha|queria|devia|podia|sabia|pensava)$/.test(pt))) ? ultimoAgenteAte(i) : null;
      const agente = oculto ? oculto : sujeitoCoisa ? null : (colado ? sujeito2.nome : null) || dono2 || (nomeColado && !/^(O|A|Os|As|Um|Uma|Ele|Ela|Mas|E|Então|Depois|Ninguém)$/.test(nomeColado) ? nomeColado : null) || ev?.agente || (sujeito2 && nomesSeres.has(sujeito2.nome) ? sujeito2.nome : null) || (/^\s*(ele|ela)\b/i.test(frases[i].texto) ? ultimoAgenteAte(i) : null) || infos[i].falante;
      const alvo = ev?.alvo || objeto?.nome || null;
      let portador = null;
      if (op2.n === "N4") portador = sujeito2 && !nomesSeres.has(sujeito2.nome) ? sujeito2.nome : objeto?.nome || agente;
      else if (op2.n === "N5") portador = objeto?.nome || alvo;
      else if (op2.n === "N2") portador = sujeito2?.nome || alvo || agente;
      else if (op2.n === "N3" || op2.n === "N6") portador = alvo;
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
      const c2 = listas[i];
      const esc = trilha[i];
      const mk = (x, principal) => {
        const quem = papelDoPortador(x, i);
        const op2 = {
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
        operacoes.push(op2);
        return op2;
      };
      if (esc !== "∅" && c2.has(esc)) opPorFrase[i].principal = mk(c2.get(esc), true);
      for (const x of [...c2.values()].sort((a, b) => b.score - a.score)) {
        if (x.n === esc || x.score < 0.5 || opPorFrase[i].secundarias.length >= 2) continue;
        opPorFrase[i].secundarias.push(mk(x, false));
      }
    });
    frases.forEach((f, i) => {
      for (const op2 of [opPorFrase[i].principal, ...opPorFrase[i].secundarias].filter(Boolean)) {
        if (!op2.lema || !op2.agente) continue;
        const st = sitPorFrase[i].map((id) => situacoes[id]).find((x) => x.lema === op2.lema);
        if (!st || st.agente === op2.agente) continue;
        st.agente = op2.agente;
        if (st.tipo === "EVE" && (nomesSeres.has(op2.agente) || /^[\p{Lu}]/u.test(op2.agente)) && !INVOLUNTARIO.has(st.lema)) {
          st.tipo = "ACA";
          st.tipoNome = TIPOS_SITUACAO.ACA.nome;
        }
        st.participantes = [.../* @__PURE__ */ new Set([op2.agente, ...st.participantes])];
        st.descricao = `${op2.agente} · ${st.lema}${st.alvo ? " → " + st.alvo : ""}${st.lugar ? " @ " + st.lugar : ""}`;
      }
    });
    let perNaCena = 0;
    let resDesde = true;
    frases.forEach((f, i) => {
      if (quebras[i]) {
        perNaCena = 0;
        resDesde = true;
      }
      for (const op2 of [opPorFrase[i].principal, ...opPorFrase[i].secundarias].filter(Boolean)) {
        if (op2.n === "N2") {
          const cx = listas[i].get("N2");
          if (cx && cx.multi && ["perda", "gatilho"].includes(op2.papel)) {
            op2.detalhe = op2.papelNome;
            op2.papel = "crise";
          }
          if (perNaCena === 0 && op2.principal) op2.gatilho = true;
          else if (perNaCena > 0 && !resDesde && ["perda", "gatilho"].includes(op2.papel) && op2.principal) {
            op2.detalhe = op2.papelNome;
            op2.papel = "escalacao";
          }
          perNaCena++;
          resDesde = false;
        }
        if (op2.n === "N4" && ["obstaculo", "bloqueio"].includes(op2.papel) && op2.portador && RX.barreira.test(op2.portador)) {
          op2.detalhe = op2.papelNome;
          op2.papel = "barramento";
        }
        if (op2.n === "N5" && op2.papel === "descoberta" && RX.pista.test(frases[i].texto)) {
          op2.detalhe = op2.papelNome;
          op2.papel = "pista";
        }
        if (op2.n === "N7") resDesde = true;
        op2.papelNome = nomePapel(op2.n, op2.papel);
      }
    });
    const questoes = [];
    const trajetorias = [];
    const conhecimento = {};
    const tensao = [];
    let t2 = 0;
    const abertas = () => questoes.filter((q) => !q.desfecho);
    const ligacoes = [];
    frases.forEach((f, i) => {
      const ops = [opPorFrase[i].principal, ...opPorFrase[i].secundarias].filter(Boolean);
      for (const op2 of ops) {
        const quem = op2.agente || op2.portador || "alguém";
        if (op2.n === "N2" || op2.n === "N9" || op2.n === "N10") {
          const pergunta = op2.n === "N2" ? op2.papel === "ameaca" ? `A ameaça contra ${op2.alvo || quem} vai se cumprir?` : `O que vai acontecer depois de "${op2.verbo || op2.papelNome.toLowerCase()}"${op2.portador ? ` (${op2.portador})` : ""}?` : op2.n === "N9" ? `A verdade sobre ${op2.portador || "o que foi encoberto"} vai vir à tona?` : `Que caminho será tomado?`;
          questoes.push({ id: questoes.length, abre: i, op: op2.id, tipo: op2.n === "N9" ? "epistêmica" : op2.n === "N10" ? "escolha" : "mundo", pergunta, participantes: [op2.agente, op2.alvo, op2.portador].filter(Boolean), desfecho: null, fecha: null, custos: [] });
          op2.abre = questoes.length - 1;
        }
        const comMeta = op2.meta || ["busca", "fuga", "perseguicao", "plano", "objetivo", "intencao"].includes(op2.papel) || RX.rumo.test(f.texto);
        if (op2.n === "N3" && op2.principal && f.tipo === "narracao" && comMeta) {
          const meta = op2.meta ? op2.meta.replace(/^(para|a fim de|de modo a)\s+/i, "") : op2.alvo ? `${op2.lema || "chegar a"} ${op2.alvo}` : op2.papelNome.toLowerCase();
          trajetorias.push({ id: trajetorias.length, agente: op2.agente, meta, inicio: i, op: op2.id, papel: op2.papel, oposicoes: [], desfecho: null, fim: null });
          const motivo = [...abertas()].reverse().find((x) => x.tipo === "mundo" && x.resposta == null);
          if (motivo) {
            motivo.resposta = trajetorias.length - 1;
            ligacoes.push({ de: i, para: motivo.abre, tipo: "responde à perturbação" });
          }
          questoes.push({ id: questoes.length, abre: i, op: op2.id, tipo: "trajetória", pergunta: `${op2.agente || "A personagem"} vai conseguir ${meta}?`, participantes: [op2.agente, op2.alvo].filter(Boolean), desfecho: null, fecha: null, custos: [], trajetoria: trajetorias.length - 1 });
          op2.abre = questoes.length - 1;
        }
        if (op2.n === "N4") {
          const tr = [...trajetorias].reverse().find((x) => !x.desfecho && (!op2.agente || !x.agente || x.agente === op2.agente || x.agente === op2.alvo)) || [...trajetorias].reverse().find((x) => !x.desfecho);
          if (tr) {
            tr.oposicoes.push(i);
            ligacoes.push({ de: i, para: tr.inicio, tipo: "opõe-se à trajetória" });
            op2.trajetoria = tr.id;
          }
          const q = abertas().slice(-1)[0];
          if (q) q.custos.push(i);
        }
        if (op2.n === "N6") {
          const q = [...abertas()].reverse().find((x) => x.tipo === "escolha");
          if (q) {
            q.desfecho = "escolhido";
            q.fecha = i;
            op2.fecha = q.id;
            ligacoes.push({ de: i, para: q.abre, tipo: "escolhe entre os caminhos" });
          }
        }
        if (op2.n === "N5") {
          const q = [...abertas()].reverse().find((x) => x.tipo === "epistêmica");
          if (q) {
            q.desfecho = "revelado";
            q.fecha = i;
            op2.fecha = q.id;
            ligacoes.push({ de: i, para: q.abre, tipo: "revela o encoberto" });
          }
          const k = op2.agente || "leitor";
          const m = f.texto.match(/\bque\s+(.{3,80}?)[.!?…]?$/i);
          (conhecimento[k] || (conhecimento[k] = [])).push({ frase: i, info: m ? m[1] : op2.alvo || op2.verbo || "", via: "REV", papel: op2.papel, corrige: op2.papel === "desmistificacao" });
        }
        if (op2.n === "N9") {
          const k = op2.agente || op2.alvo || "leitor";
          (conhecimento[k] || (conhecimento[k] = [])).push({ frase: i, info: op2.alvo || op2.verbo || "", via: "OFU", papel: op2.papel });
        }
        if ((op2.n === "N7" || op2.n === "N11") && op2.principal) {
          const tr = [...trajetorias].reverse().find((x) => !x.desfecho && (!op2.agente || !x.agente || x.agente === op2.agente)) || null;
          let q = tr ? questoes.find((x) => x.trajetoria === tr.id && !x.desfecho) : null;
          if (!q) q = [...abertas()].reverse().find((x) => !op2.agente || x.participantes.includes(op2.agente) || x.participantes.includes(op2.alvo)) || (op2.agente ? null : abertas().slice(-1)[0]);
          const desf = op2.n === "N11" ? "dissolvida" : op2.papel === "fracasso" ? "fracasso" : op2.papel === "abandono" ? "abandono" : op2.papel === "impasse" ? "impasse" : op2.papel === "acordo" ? "acordo" : "sucesso";
          if (tr) {
            tr.desfecho = desf === "sucesso" ? "alcançada" : desf === "fracasso" ? "frustrada" : desf;
            tr.fim = i;
          }
          if (q && desf !== "impasse") {
            q.desfecho = desf;
            q.fecha = i;
            op2.fecha = q.id;
            ligacoes.push({ de: i, para: q.abre, tipo: `resolve (${desf})` });
          }
          if (tr) for (const m of questoes.filter((x) => x.resposta === tr.id && !x.desfecho)) {
            m.desfecho = desf === "sucesso" ? "contida" : desf;
            m.fecha = i;
            ligacoes.push({ de: i, para: m.abre, tipo: "encerra a perturbação" });
          }
          else if (!q) op2.semQuestao = true;
        }
        if (op2.n === "N8") {
          let alvo = null;
          for (let k = i - 1; k >= 0 && k >= i - 8; k--) {
            const o = opPorFrase[k].principal;
            if (o && ["N7", "N2", "N4", "N6"].includes(o.n)) {
              alvo = k;
              break;
            }
          }
          if (alvo != null) {
            op2.decorreDe = alvo;
            ligacoes.push({ de: i, para: alvo, tipo: "decorre de" });
          } else op2.semCausa = true;
        }
        if (op2.portador) {
          const el = elementos.find((e) => e.nome === op2.portador);
          if (el) el.papeis.push({ frase: i, n: op2.n, papel: op2.papel, nome: op2.papelNome });
        }
      }
      const pr = opPorFrase[i].principal;
      const delta = pr ? PRIMITIVAS[pr.n].tensao * (0.6 + 0.4 * pr.score) : 0;
      const sec = opPorFrase[i].secundarias.reduce((s, o) => s + PRIMITIVAS[o.n].tensao * 0.3, 0);
      t2 = Math.max(0, Math.min(1, t2 * (quebras[i] ? 0.7 : 0.94) + delta + sec));
      tensao.push(Math.round(t2 * 1e3) / 1e3);
    });
    const pagamentos = [];
    for (const op2 of operacoes) {
      if (!(op2.n === "N5" && op2.papel === "pista" || op2.n === "N2" && op2.papel === "ameaca")) continue;
      const els = new Set([op2.portador, op2.alvo, op2.agente].filter(Boolean));
      const paga = operacoes.find((o) => o.frase > op2.frase && (o.n === "N5" || o.n === "N7") && o.papel !== "pista" && [o.portador, o.alvo, o.agente].some((x) => x && els.has(x)));
      pagamentos.push({ semente: op2.frase, papel: op2.papelNome, pagamento: paga ? paga.frase : null });
      if (paga) ligacoes.push({ de: paga.frase, para: op2.frase, tipo: "paga a pista" });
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
    for (const c2 of cenasC1) if (c2.frases[1] - c2.frases[0] >= 5 && !c2.virada) ritmo.push({ tipo: "cena sem virada", frase: c2.frases[0], gravidade: "dica", mensagem: `A cena das frases ${c2.frases[0] + 1}–${c2.frases[1] + 1} termina com o mesmo valor com que começou (${c2.inicio} → ${c2.fim}). Uma cena costuma virar: algo melhora ou piora.` });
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
    const sujeito = cont(trajetorias.map((t3) => t3.agente))[0] || cont(operacoes.filter((o) => o.principal && nomesSeres.has(o.agente)).map((o) => o.agente))[0] || null;
    const actantes = { sujeito, objeto: null, oponentes: [], adjuvantes: [], destinador: null, destinatario: null };
    if (sujeito) {
      const minhas = trajetorias.filter((t3) => t3.agente === sujeito);
      actantes.objeto = cont(minhas.map((t3) => operacoes[t3.op]?.alvo || t3.meta))[0] || null;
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
    for (const t3 of tchekhov) ritmo.push({ tipo: "Tchekhov", frase: t3.frase, gravidade: "dica", mensagem: `${t3.elemento} é apresentado com destaque e não volta a ter papel na história.` });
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
    for (const e of evs) for (const c2 of e.causas || []) ligacoes.push({ de: e.frase, para: evs[c2].frase, tipo: "causa" });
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
    for (const op2 of operacoes) {
      for (const nome of new Set([op2.agente, op2.alvo].filter((x) => x && (nomesSeres.has(x) || /^[\p{Lu}]/u.test(x))))) (arcos[nome] || (arcos[nome] = [])).push({ frase: op2.frase, n: op2.n, sigla: op2.sigla, papel: op2.papelNome, como: op2.agente === nome ? "agente" : "paciente" });
    }
    const arcosResumo = Object.fromEntries(Object.entries(arcos).map(([k, v2]) => [k, v2.filter((x, j) => j === 0 || x.sigla !== v2[j - 1].sigla).map((x) => x.sigla).join(" → ")]));
    const coerencia = [];
    for (const q of lacunas) coerencia.push({ tipo: "lacuna", frase: q.frase, gravidade: "aviso", mensagem: `Questão aberta sem desfecho: ${q.pergunta}` });
    for (const p of pagamentos.filter((x) => x.pagamento == null)) coerencia.push({ tipo: "sem pagamento", frase: p.semente, gravidade: "dica", mensagem: `${p.papel} sem pagamento depois (nada a revela, cumpre ou resolve).` });
    for (const op2 of operacoes.filter((o) => o.semQuestao)) coerencia.push({ tipo: "resolução sem questão", frase: op2.frase, gravidade: "dica", mensagem: `"${op2.verbo || op2.papelNome}" resolve algo que o texto não abriu antes.` });
    for (const op2 of operacoes.filter((o) => o.semCausa && o.principal)) coerencia.push({ tipo: "consequência sem causa", frase: op2.frase, gravidade: "dica", mensagem: "Consequência sem desfecho ou perturbação perto dela." });
    for (const op2 of operacoes.filter((o) => o.n === "N4" && o.principal && o.trajetoria == null && ["obstaculo", "bloqueio", "barramento"].includes(o.papel))) coerencia.push({ tipo: "oposição sem trajetória", frase: op2.frase, gravidade: "dica", mensagem: "Obstáculo sem um objetivo claro para impedir: diga o que a personagem quer antes." });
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
    const sabe2 = {};
    for (const [k, lst] of Object.entries(conhecimento)) for (const x of lst) {
      if (x.via !== "REV" || !x.info) continue;
      const ch = `${k}|${x.info.toLowerCase().slice(0, 40)}`;
      if (sabe2[ch] != null) coerencia.push({ tipo: "revelação repetida", frase: x.frase, gravidade: "dica", mensagem: `${k} já sabia disso desde a frase ${sabe2[ch] + 1}.` });
      else sabe2[ch] = x.frase;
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

  // engine/src/estrutura.js
  var TEMPO_CENA = /^(?:na manhã seguinte|no dia seguinte|horas depois|algumas horas depois|ao cair da noite|pouco depois|quando o sol nasceu|mais tarde|ao amanhecer|naquela (?:mesma )?noite|de madrugada|ao meio-dia|dois dias depois|dias depois|dias se passaram|enquanto isso|à noite|na noite seguinte|minutos depois|logo depois|depois disso|no outro dia|ao entardecer|naquela tarde|naquela manhã|na mesma hora|em outro lugar|do outro lado)/i;
  var TEMPO_GERAL = /^(?:num[a]? (?:manhã|tarde|noite|madrugada|dia|domingo|segunda|sexta)|certa (?:noite|manhã|tarde|vez|madrugada)|certo dia|à (?:tarde|noite)|na (?:primavera|manhã|tarde|noite|madrugada|semana seguinte|véspera)|no (?:verão|inverno|outono|fim da tarde|fim do dia|fim de semana|anoitecer|entardecer)|ao (?:anoitecer|entardecer|amanhecer|chegar|voltar|acordar)|quando (?:anoiteceu|amanheceu|escureceu)|horas mais tarde|dias mais tarde|na hora seguinte|no instante seguinte|um dia depois|uma semana depois|duas semanas depois|três dias depois)\b/i;
  var TEMPO_GRANDE = /^(?:meses se passaram|um ano se passou|anos se passaram|anos depois|meses depois|semanas (?:se passaram|depois)|muito tempo depois|as estações mudaram|com o passar dos anos|uma década)/i;
  var TITULO_ARCO = /^\s*(?:arco|parte|livro|volume|saga|temporada)\b/i;
  var DESCRICAO_LUGAR = /^(?:o|a|os|as)\s+[\p{L}-]+\s+(?:era|estava|parecia|continuava|permanecia)\b/iu;
  var FECHA = /* @__PURE__ */ new Set(["N5.descoberta", "N5.confirmacao", "N5.identificacao", "N5.decifracao", "N5.desmistificacao", "N6.escolha", "N6.priorizacao", "N6.decisao", "N3.fuga", "N3.objetivo", "N3.intencao", "N3.plano", "N3.correcao", "N10.nova_rota", "N11.dissipacao", "N11.tregua", "N11.desistencia"]);
  var ABRE = /* @__PURE__ */ new Set(["N2", "N4", "N9", "N10.encruzilhada", "N10.divisao", "N10.dilema_aberto", "N10.multiplas", "N5.segredo", "N3.busca", "N3.perseguicao"]);
  var chave = (op2) => op2 ? `${op2.n}.${op2.papel}` : null;
  var fecha = (op2) => !!op2 && (FECHA.has(chave(op2)) || op2.n === "N7" || op2.n === "N8");
  var abre = (op2) => !!op2 && (ABRE.has(chave(op2)) || ABRE.has(op2.n)) && !FECHA.has(chave(op2));
  var carga = (op2) => op2 ? CARGA[chave(op2)] ?? CARGA[op2.n] ?? 0 : 0;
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
      const t2 = frases[i].texto.trim();
      const op2 = opDe(i);
      return {
        i,
        op: op2,
        t: t2,
        quebra: usarMarcas && !!antesMarca[i],
        titulo: usarMarcas && antesMarca[i] === "titulo",
        tituloArco: usarMarcas && !!tituloArco[i],
        tempo: TEMPO_CENA.test(t2) || TEMPO_GERAL.test(t2),
        tempoGrande: TEMPO_GRANDE.test(t2),
        descricao: DESCRICAO_LUGAR.test(t2),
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
        const op2 = sinais[k].op;
        if (!op2) continue;
        if (op2.n === "N7") resolveu = true;
        let corta = false;
        if (ultimoOp && fecha(ultimoOp) && !["N7", "N8", "N11"].includes(op2.n) && !(op2.n === "N3" && op2.papel === "plano") && !(fecha(op2) && op2.n === ultimoOp.n)) corta = true;
        if (resolveu && op2.n === "N1" && ultimoOp && ultimoOp.n !== "N1") corta = true;
        if (corta) {
          const ini0 = inicioCena.lastIndexOf(true, k);
          if (!sinais.slice(ini0, k).some((x) => x.op)) corta = false;
        }
        if (corta) {
          let ini = k;
          while (ini - 1 > 0 && !sinais[ini - 1].op && (sinais[ini - 1].descricao || sinais[ini - 1].tempo || sinais[ini - 1].tempoGrande)) ini--;
          inicioCena[ini] = true;
          if (op2.n === "N1") resolveu = false;
        }
        ultimoOp = op2;
      }
    }
    const blocos = (inicios) => {
      const r = [];
      inicios.forEach((v2, k) => {
        if (v2) r.push([k, k]);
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
    for (let c2 = 1; c2 < cenasK.length; c2++) {
      const [a] = cenasK[c2];
      const s = sinais[a];
      if (s.tituloArco) {
        inicioArco[a] = true;
        continue;
      }
      const [pa, pb] = cenasK[c2 - 1];
      const resolveuAntes = sinais.slice(Math.max(0, pa - 4), pb + 1).some((x) => x.op && (x.op.n === "N7" || x.op.n === "N8"));
      const novoComeco = sinais.slice(a, Math.min(cenasK[c2][1] + 1, a + 4)).some((x) => x.op && x.op.n === "N1");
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
    const F2 = (k) => idx[k];
    const faixa = ([a, b]) => [F2(a), F2(b)];
    const opsEm = ([a, b]) => {
      const r = [];
      for (let k = a; k <= b; k++) if (sinais[k].op) r.push(sinais[k].op);
      return r;
    };
    const cenas2 = cenasK.map((c2, j) => {
      const os = opsEm(c2);
      const cs = os.map(carga).filter((x) => x !== 0);
      const acao = os.some((o) => ["N3", "N4", "N2"].includes(o.n) && !/fuga/.test(o.papel)) || !os.length;
      const reacao = !acao || os.every((o) => ["N6", "N5", "N8", "N11", "N1"].includes(o.n));
      const motivo = [];
      const s = sinais[c2[0]];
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
        frases: faixa(c2),
        tipo: reacao ? "reação" : "ação",
        objetivo: os.find((o) => o.n === "N3")?.sigla || null,
        conflito: os.find((o) => o.n === "N4" || o.n === "N2")?.sigla || null,
        desfecho: os.length ? os[os.length - 1].sigla : null,
        inicio: sinal(cs[0] ?? 0),
        fim: sinal(cs[cs.length - 1] ?? 0),
        virada: cs.length >= 1 && (cs.length >= 2 ? cs[0] !== cs[cs.length - 1] : true),
        operacoes: os.map((o) => o.sigla),
        motivo,
        certeza: j === 0 || s.quebra ? 1 : Math.min(1, pontoCena[c2[0]])
      };
    });
    const beats = beatsK.map((b, j) => {
      const os = opsEm(b);
      return { indice: j, frases: faixa(b), operacao: os[0]?.sigla || null, papel: os[0]?.papelNome || null };
    });
    const sequencias = seqsK.map((s, j) => {
      const os = opsEm(s);
      const ab = os.find(abre), fe = [...os].reverse().find(fecha);
      return { indice: j, frases: faixa(s), cenas: cenas2.filter((c2) => c2.frases[0] >= F2(s[0]) && c2.frases[0] <= F2(s[1])).length, abre: ab?.sigla || null, fecha: fe?.sigla || null, completa: !!(ab && fe) };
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
      return { indice: j, frases: faixa(a), titulo: s.tituloArco ? frases[F2(a[0]) - 1]?.texto?.trim() || null : null, resolve: os.filter((o) => o.n === "N7").map((o) => o.sigla).pop() || null, motivo: j === 0 ? "início do texto" : s.tituloArco ? "título de arco" : s.tempoGrande ? "resolução + grande salto de tempo" : "resolução + novo começo" };
    });
    const porFrase = frases.map(() => null);
    const dentro = (lst, i) => lst.findIndex((x) => i >= x.frases[0] && i <= x.frases[1]);
    idx.forEach((i) => {
      porFrase[i] = { arco: dentro(arcos, i), ato: dentro(atos, i), seq: dentro(sequencias, i), cena: dentro(cenas2, i), beat: dentro(beats, i) };
    });
    return { beats, cenas: cenas2, sequencias, atos, arcos, porFrase, contagem: { arcos: arcos.length, atos: atos.length, sequencias: sequencias.length, cenas: cenas2.length, beats: beats.length } };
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
      const c2 = el.categoria || (el.o === "O.E1" ? "personagem" : el.o === "O.E4" ? "lugar" : el.o === "O.E2" ? "objeto" : "outro");
      cat.set(norm(el.nome), c2);
      const e = pegar(el.nome, c2);
      if (!e.comp.primeira) e.comp.primeira = el.frases?.[0] ?? 0;
      if (SERES.has(c2) && !e.comp.vida) e.comp.vida = "vivo";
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
      const t2 = frases[i]?.texto || "";
      const m = t2.match(new RegExp(`${obj.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s+(?:de|do|da)\\s+([\\p{Lu}][\\p{L}'-]+)`, "u"));
      return m ? m[1] : null;
    };
    const ultimaMudanca = (e, comp2) => {
      for (let k = mudancas.length - 1; k >= 0; k--) if (mudancas[k].entidade === e.nome && mudancas[k].componente === comp2) return mudancas[k];
      return null;
    };
    const cenaDe = (i) => cam?.porFrase?.[i]?.cena ?? 0;
    const POSSE2 = [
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
      const t2 = f.texto;
      for (const [re2, subtipo, lema] of POSSE2) {
        const m = t2.match(re2);
        if (!m) continue;
        if (evs.some((e) => e.frase === i && e.tipo === "posse" && e.subtipo === subtipo)) break;
        const seres = (f.entidades || []).filter((x) => SERES.has(x.categoria) || SERES.has(cat.get(norm(x.nome))));
        const antes = seres.filter((x) => t2.indexOf(x.nome) < m.index);
        const depois = seres.filter((x) => t2.indexOf(x.nome) > m.index);
        const agente = lema === "perder" && /desaparec|sumi/.test(m[1]) ? null : antes[0]?.nome || null;
        const alvo = subtipo === "troca" ? t2.slice(m.index).match(/\ba(?:o|os)?\s+([\p{Lu}][\p{L}'-]+)/u)?.[1] || depois[0]?.nome || null : null;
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
        const tirar = (dono2) => {
          if (!dono2) return;
          const d2 = pegar(dono2);
          mudar(d2, "posse", (d2.comp.posse || []).filter((x) => norm(x) !== norm(obj.nome)), i, causa);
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
        const rel2 = (x, y, tipo) => {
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
          rel2(ag, al, "hostil");
          rel2(al, ag, "hostil");
        } else if (ev.tipo === "relacao" && ev.subtipo === "aproximacao") {
          rel2(ag, al, "aliado");
          rel2(al, ag, "aliado");
        } else if (ev.tipo === "relacao" && ev.subtipo === "ruptura") {
          rel2(ag, al, "rompido");
          rel2(al, ag, "rompido");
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
      const t2 = f.texto;
      for (const [forma2, nome] of mapa) {
        const re2 = new RegExp(`(^|[^\\p{L}])(${forma2.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})(?![\\p{L}])`, "iu");
        const m = t2.match(re2);
        if (m && !/^\p{Lu}/u.test(forma2)) ligacoes.push({ frase: i, texto: m[2], refere: nome, motivo: "apelido declarado" });
      }
      for (const m of t2.matchAll(/(?:^|[^\p{L}])([oOaA])\s+(\p{Ll}+)/gu)) {
        const nomeAg = m[2];
        m[1] = m[1].toLowerCase();
        const regra = AGENTE_DE.find(([re2]) => re2.test(nomeAg));
        if (!regra || mapa.has(norm2(`${m[1]} ${nomeAg}`))) continue;
        const g = m[1] === "a" ? "f" : "m";
        const ato = [...atos].reverse().find((x) => regra[1].test(x.texto) && (genero.get(x.nome) || g) === g);
        if (ato) {
          mapa.set(norm2(`${m[1]} ${nomeAg}`), ato.nome);
          mapa.set(norm2(nomeAg), ato.nome);
          ligacoes.push({ frase: i, texto: `${m[1]} ${nomeAg}`, refere: ato.nome, motivo: `fez o ato na frase ${ato.frase + 1}` });
        }
      }
      for (const e of evs.filter((x) => x.frase === i && x.agente)) atos.push({ frase: i, nome: mapa.get(norm2(e.agente)) || e.agente, texto: t2.toLowerCase() });
    });
    const unicas = ligacoes.filter((l, k) => !ligacoes.some((o, j) => j !== k && o.frase === l.frase && o.texto.length > l.texto.length && o.texto.toLowerCase().includes(l.texto.toLowerCase())));
    return { mapa: Object.fromEntries(mapa), ligacoes: unicas };
  }

  // engine/src/criterios.js
  var lim = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  var r3 = (x) => +x.toFixed(3);
  var num = (x, d2) => typeof x === "number" && Number.isFinite(x) ? x : d2;
  var CRITERIOS = Object.freeze({
    custoBeneficio: { nome: "custo-benefício", definicao: "o ganho esperado pesa mais que o que a opção custa", peso: 1.2, tracos: { ambicao: 0.4, inteligencia: 0.3 } },
    sucesso: { nome: "probabilidade de sucesso", definicao: "a chance de a opção dar certo", peso: 1, tracos: { prudencia: 0.4, risco: -0.4 } },
    risco: { nome: "risco", definicao: "o tamanho do dano se der errado (nota alta = pouco risco)", peso: 1, tracos: { prudencia: 0.8, risco: -0.8, impulsividade: -0.4 } },
    urgencia: { nome: "urgência", definicao: "quanto falta para ser tarde demais", peso: 0.8, tracos: { impulsividade: 0.4, paciencia: -0.4 } },
    viabilidade: { nome: "viabilidade", definicao: "há recursos e caminho para executar", peso: 1.1, tracos: { inteligencia: 0.3, disciplina: 0.3 } },
    identidade: { nome: "coerência com a identidade", definicao: "a opção combina com quem o agente acredita ser", peso: 0.9, tracos: { orgulho: 0.6, adaptabilidade: -0.4 } },
    moral: { nome: "legitimidade moral", definicao: "a opção respeita os valores do agente", peso: 1, tracos: { honestidade: 0.5, empatia: 0.3, lealdade: 0.2 } },
    reputacao: { nome: "custo social e de reputação", definicao: "o que os outros vão pensar, se virem", peso: 0.7, tracos: { orgulho: 0.6, sociabilidade: 0.4 } },
    oportunidade: { nome: "oportunidade", definicao: "a janela está aberta agora", peso: 0.7, tracos: { adaptabilidade: 0.4, criatividade: 0.2 } },
    custoOportunidade: { nome: "custo de oportunidade", definicao: "o que se perde de não fazer a melhor alternativa", peso: 0.8, tracos: { inteligencia: 0.4, ambicao: 0.2 } },
    reversibilidade: { nome: "reversibilidade", definicao: "dá para voltar atrás se der errado", peso: 0.6, tracos: { prudencia: 0.6, impulsividade: -0.6 } },
    confianca: { nome: "confiança nos envolvidos", definicao: "quem mais participa é de confiança", peso: 0.8, tracos: { empatia: 0.2, prudencia: 0.3, sociabilidade: 0.2 } }
  });
  var AVALIAR = {
    custoBeneficio(o) {
      const b = num(o.beneficio, 0.5);
      const c2 = num(o.custo, 0.3);
      const n = lim(0.5 + (b - c2) * 0.8);
      return { nota: n, explicacao: b >= c2 ? `o ganho (${pct(b)}) compensa o custo (${pct(c2)})` : `custa mais (${pct(c2)}) do que rende (${pct(b)})` };
    },
    sucesso(o) {
      const p = num(o.chance, 0.5);
      return { nota: p, explicacao: p >= 0.65 ? `deve dar certo (${pct(p)} de chance)` : p <= 0.35 ? `provavelmente falha (${pct(p)} de chance)` : `pode dar certo ou não (${pct(p)})` };
    },
    risco(o) {
      const r = num(o.risco, 0.3);
      const n = lim(1 - r);
      return { nota: n, explicacao: r >= 0.6 ? `se der errado, o dano é grande (${pct(r)})` : r <= 0.25 ? "pouco a perder se der errado" : `há algum perigo (${pct(r)})` };
    },
    urgencia(o) {
      if (o.prazo == null || Number.isNaN(o.prazo)) return { nota: 0.4, explicacao: "não há pressa" };
      const p = Math.max(0, o.prazo);
      const n = lim(1 - p / 6);
      return { nota: n, explicacao: p <= 1 ? "é agora ou nunca" : `há ${p} capítulos antes de ser tarde` };
    },
    viabilidade(o, a) {
      if (o.caminho === false) return { nota: 0.05, explicacao: "não há caminho conhecido para fazer isso" };
      const precisa = num(o.recursos, 0);
      const tem = num(a.recursos, 0);
      const n = lim((o.caminho === true ? 0.75 : 0.55) + (precisa ? Math.min(0.25, (tem - precisa) * 0.12) : 0.15));
      return { nota: n, explicacao: precisa > tem ? `faltam recursos (tem ${tem}, precisa de ${precisa})` : o.caminho === true ? "há um caminho e os meios para segui-lo" : "parece possível com o que tem" };
    },
    identidade(o, a) {
      const tags = o.identidade || [];
      const ser = a.ser || {};
      const des = a.desejos || {};
      const casa = tags.filter((t2) => t2 in ser || (des[t2] ?? 0) >= 6);
      const contra = tags.filter((t2) => (des[t2] ?? 5) <= 2);
      const n = lim(0.5 + 0.25 * casa.length - 0.25 * contra.length);
      return { nota: n, explicacao: casa.length ? `é coisa de quem ${a.ser?.[casa[0]] ? "quer " + a.ser[casa[0]] : "preza " + casa[0]}` : contra.length ? `destoa de quem é (${contra[0]})` : "nem combina nem destoa de quem é" };
    },
    moral(o, a) {
      const val = o.valores || {};
      const pad = a.padroes || {};
      let s = 0;
      let melhor = null;
      let pior = null;
      for (const [v2, sinal2] of Object.entries(val)) {
        const w = (pad[v2] ?? 0) / 10 * sinal2;
        s += w;
        if (!melhor || w > melhor[1]) melhor = [v2, w];
        if (!pior || w < pior[1]) pior = [v2, w];
      }
      const n = lim(0.5 + s * 0.4);
      return { nota: n, explicacao: pior && pior[1] < -0.2 ? `fere o que preza (${pior[0]})` : melhor && melhor[1] > 0.2 ? `é justo pelo que preza (${melhor[0]})` : "não pesa na consciência" };
    },
    reputacao(o) {
      const vis = num(o.visivel, 0.5);
      const d2 = num(o.reputacao, 0);
      const n = lim(0.5 + d2 * vis * 0.9);
      return { nota: n, explicacao: vis < 0.2 ? "ninguém vai saber" : d2 < -0.15 ? "vai pegar mal, se souberem" : d2 > 0.15 ? "melhora a imagem diante dos outros" : "não muda a imagem diante dos outros" };
    },
    oportunidade(o) {
      if (o.janela == null) return { nota: 0.5, explicacao: "a ocasião não muda nada" };
      const n = lim(num(o.janela, 0.5));
      return { nota: n, explicacao: n >= 0.65 ? "a ocasião é agora" : n <= 0.35 ? "não é o momento" : "a ocasião é razoável" };
    },
    custoOportunidade(o) {
      if (o.alternativa == null) return { nota: 0.6, explicacao: "não há alternativa melhor à vista" };
      const alt = num(o.alternativa, 0);
      const proprio = num(o.beneficio, 0.5);
      const n = lim(0.5 + (proprio - alt) * 0.9);
      return { nota: n, explicacao: alt > proprio + 0.05 ? `deixa de lado algo que valeria mais (${pct(alt)})` : "não perde nada melhor ao escolher isso" };
    },
    reversibilidade(o) {
      const rv = o.reversivel;
      const n = rv === false ? 0.15 : rv === true ? 0.85 : 0.5;
      return { nota: n, explicacao: rv === false ? "não tem volta" : rv === true ? "dá para voltar atrás" : "talvez dê para desfazer" };
    },
    confianca(o, a) {
      const env = o.envolvidos || [];
      if (!env.length) return { nota: 0.6, explicacao: "não depende de mais ninguém" };
      const cs = env.map((id) => [id, num(a.confianca?.[id], 0)]);
      const media = cs.reduce((s, [, c2]) => s + c2, 0) / cs.length;
      const pior = cs.reduce((m, c2) => c2[1] < m[1] ? c2 : m);
      const n = lim(0.5 + media * 0.5);
      return { nota: n, explicacao: pior[1] < -0.2 ? `não confia em ${a.nomes?.[pior[0]] || pior[0]}` : media > 0.2 ? "confia em quem está junto" : "não sabe bem se pode contar com os outros" };
    }
  };
  var pct = (x) => `${Math.round(lim(x) * 100)}%`;
  function estenderCriterios(extra = {}, base = CRITERIOS) {
    const out = { ...base };
    for (const [id, c2] of Object.entries(extra || {})) {
      if (!c2 || typeof c2 !== "object" || !c2.entrada || typeof c2.entrada !== "string") throw new Error(`critério ${id}: falta "entrada" (o campo da opção que ele lê)`);
      out[id] = Object.freeze({ nome: c2.nome || id, definicao: c2.definicao || "", peso: num(c2.peso, 0.7), tracos: { ...c2.tracos || {} }, entrada: c2.entrada, inverter: !!c2.inverter, alto: c2.alto || `${c2.nome || id}: a favor`, baixo: c2.baixo || `${c2.nome || id}: contra` });
    }
    return Object.freeze(out);
  }
  function pesosDoAgente(a, criterios = CRITERIOS) {
    const t2 = a.tracos || {};
    const out = {};
    for (const [id, c2] of Object.entries(criterios)) {
      let w = c2.peso;
      for (const [k, f] of Object.entries(c2.tracos || {})) w *= 1 + f * (lim(num(t2[k], 0.5)) - 0.5) * 2;
      out[id] = r3(Math.max(0.05, w));
    }
    return out;
  }
  function avaliarOpcao(opcao, agente, { criterios = CRITERIOS } = {}) {
    const pesos = pesosDoAgente(agente, criterios);
    const notas = {};
    let soma3 = 0;
    let pw = 0;
    for (const [id, c2] of Object.entries(criterios)) {
      let res2;
      if (AVALIAR[id] && !c2.entrada) res2 = AVALIAR[id](opcao || {}, agente || {});
      else {
        const v2 = lim(num(opcao?.[c2.entrada], 0.5));
        const n = c2.inverter ? 1 - v2 : v2;
        res2 = { nota: n, explicacao: n >= 0.5 ? c2.alto : c2.baixo };
      }
      const nota2 = r3(lim(res2.nota));
      notas[id] = { nota: nota2, peso: pesos[id], explicacao: res2.explicacao, nome: c2.nome };
      soma3 += nota2 * pesos[id];
      pw += pesos[id];
    }
    const nota = r3(pw ? soma3 / pw : 0.5);
    const ordem = Object.entries(notas).map(([id, x]) => [id, (x.nota - 0.5) * x.peso]).sort((p, q) => q[1] - p[1] || p[0].localeCompare(q[0]));
    const aFavor = ordem.filter(([, v2]) => v2 > 0.05).slice(0, 2).map(([id]) => id);
    const contra = ordem.filter(([, v2]) => v2 < -0.05).slice(-2).reverse().map(([id]) => id);
    const partes2 = [aFavor.length ? "a favor: " + aFavor.map((id) => notas[id].explicacao).join("; ") : null, contra.length ? "contra: " + contra.map((id) => notas[id].explicacao).join("; ") : null].filter(Boolean);
    return { descricao: opcao?.descricao ?? null, nota, criterios: notas, aFavor, contra, explicacao: partes2.join(" · ") || "nada pesa muito nem a favor nem contra" };
  }
  var PERFIL_CATEGORIA = Object.freeze({
    violencia: { beneficio: 0.6, custo: 0.5, chance: 0.5, risco: 0.75, reversivel: false, visivel: 0.8, reputacao: -0.2, valores: { justica: 1, piedade: -1, cuidado: -1 }, identidade: ["forte", "vinganca", "poder"] },
    cuidado: { beneficio: 0.6, custo: 0.3, chance: 0.65, risco: 0.2, reversivel: true, visivel: 0.5, reputacao: 0.4, valores: { cuidado: 1, lealdade: 1, piedade: 1 }, identidade: ["proteger", "familia", "curar", "formar"] },
    social: { beneficio: 0.45, custo: 0.15, chance: 0.6, risco: 0.15, reversivel: true, visivel: 0.6, reputacao: 0.1, valores: { lealdade: 0.5 }, identidade: ["contato", "aceitacao"] },
    politica: { beneficio: 0.6, custo: 0.3, chance: 0.45, risco: 0.4, reversivel: true, visivel: 0.4, reputacao: 0, valores: { tradicao: 0.5, obediencia: 0.5, liberdade: -0.5 }, identidade: ["poder", "status", "ordem"] },
    engano: { beneficio: 0.55, custo: 0.2, chance: 0.5, risco: 0.45, reversivel: false, visivel: 0.3, reputacao: -0.6, valores: { verdade: -1, franqueza: -1, contrato: -0.5 }, identidade: ["poder"] },
    estudo: { beneficio: 0.45, custo: 0.2, chance: 0.7, risco: 0.05, reversivel: true, visivel: 0.2, reputacao: 0.1, valores: {}, identidade: ["curiosidade"] },
    treino: { beneficio: 0.5, custo: 0.35, chance: 0.75, risco: 0.15, reversivel: true, visivel: 0.3, reputacao: 0.1, valores: { disciplina: 1 }, identidade: ["forte", "exercicio", "livre"] },
    descanso: { beneficio: 0.35, custo: 0.05, chance: 0.9, risco: 0.05, reversivel: true, visivel: 0.2, reputacao: 0, valores: {}, identidade: ["tranquilidade"] },
    trabalho: { beneficio: 0.45, custo: 0.35, chance: 0.75, risco: 0.1, reversivel: true, visivel: 0.3, reputacao: 0.1, valores: { disciplina: 0.5, contrato: 0.5 }, identidade: ["poupanca", "ordem"] },
    ideal: { beneficio: 0.7, custo: 0.5, chance: 0.35, risco: 0.5, reversivel: false, visivel: 0.8, reputacao: 0.2, valores: { justica: 1, liberdade: 0.5 }, identidade: ["idealismo", "livre"] }
  });

  // engine/src/coletivos.js
  var REGRA_DO_TIPO = Object.freeze({ família: "lider", familia: "lider", clã: "lider", seita: "lider", exército: "lider", escola: "conselho", conselho: "conselho", guilda: "voto", aldeia: "voto", vila: "voto", bando: "voto" });
  var IDEOLOGIA_DO_TIPO = Object.freeze({ família: { lealdade: 8, tradicao: 7 }, familia: { lealdade: 8, tradicao: 7 }, clã: { lealdade: 8, tradicao: 8, obediencia: 6 }, escola: { disciplina: 7, cuidado: 5 }, seita: { obediencia: 8, ideal: 9 }, guilda: { contrato: 8, prosperidade: 6 }, aldeia: { cuidado: 7, tradicao: 5 }, conselho: { justica: 7, tradicao: 6 } });
  var PROPOSTAS_COLETIVAS = Object.freeze([
    { categoria: "politica", texto: "aumentar a influência sobre os outros" },
    { categoria: "cuidado", texto: "proteger os próprios membros" },
    { categoria: "social", texto: "trazer gente nova para o grupo" },
    { categoria: "treino", texto: "preparar os mais novos" },
    { categoria: "investigar", texto: "descobrir o que os rivais planejam" },
    { categoria: "violencia", texto: "agir contra quem ameaça o grupo" },
    { categoria: "ideal", texto: "avançar a causa do grupo" }
  ]);

  // engine/src/acordos.js
  var ESTADOS_ACORDO = Object.freeze(["proposto", "aceito", "em_curso", "cumprido", "quebrado", "renegociado", "vencido", "recusado"]);
  var ACORDO_FINAIS = Object.freeze(["cumprido", "quebrado", "vencido", "recusado"]);
  var ACORDO_VIGENTES = Object.freeze(["aceito", "em_curso", "renegociado"]);
  var DE = { aceitar: ["proposto"], cumprir: ACORDO_VIGENTES, quebrar: ACORDO_VIGENTES, renegociar: ["proposto", ...ACORDO_VIGENTES], vencer: ACORDO_VIGENTES, recusar: ["proposto"], garantir: ["proposto", ...ACORDO_VIGENTES], aderir: ["proposto", ...ACORDO_VIGENTES] };
  var FONTES_SEM_TROCA = Object.freeze(["benevolencia", "lealdade", "dever"]);

  // engine/src/nucleo-tabelas.js
  var CONDICOES = /* @__PURE__ */ new Set(["vivo", "ferido", "livre_ou_dono", "existe", "cabe", "portador", "estado_igual", "minimo", "sabe", "no_lugar", "nao_ferido", "maximo", "lei", "membro", "caixa", "apoio_faccao", "saldo", "parte_acordo", "acordo_estado", "recurso", "sabe_fato"]);
  var EFEITOS = /* @__PURE__ */ new Set(["esta_em", "dono", "estado", "fisico", "sabe", "cre", "revisa", "refuta", "relacao", "objetivo", "tentou", "contido", "proprietario", "devolve", "destruido", "incrementa", "tempo_corpo", "et", "segredo", "habilidade", "ensino", "org", "acordo"]);

  // engine/src/acoes.js
  var vivo = (p = "agente") => ({ tipo: "vivo", sujeito: "$" + p });
  var naoFerido = (p = "agente") => ({ tipo: "nao_ferido", sujeito: "$" + p });
  var temObj = (p = "agente", o = "objeto") => ({ tipo: "portador", sujeito: "$" + p, objeto: "$" + o });
  var existe = (o = "objeto") => ({ tipo: "existe", sujeito: "$" + o });
  var livre = (p = "agente", o = "objeto") => ({ tipo: "livre_ou_dono", sujeito: "$" + p, objeto: "$" + o });
  var junto = (a = "agente", b = "paciente") => ({ tipo: "no_lugar", sujeito: "$" + a, objeto: "$" + b });
  var sabe = (p, fato) => ({ tipo: "sabe", sujeito: "$" + p, objeto: "$" + fato });
  var minimo = (p, attr, v2) => ({ tipo: "minimo", sujeito: "$" + p, objeto: attr, valor: v2 });
  var maximo = (p, attr, v2) => ({ tipo: "maximo", sujeito: "$" + p, objeto: attr, valor: v2 });
  var descansado = (p = "agente") => [maximo(p, "sono", 20), maximo(p, "fome", 30)];
  var estado = (s, attr, v2) => ({ tipo: "estado", sujeito: "$" + s, objeto: attr, valor: v2 });
  var soma = (s, attr, v2, fator) => ({ tipo: "incrementa", sujeito: "$" + s, objeto: attr, valor: v2, ...fator ? { fator } : {} });
  var em = (s, l) => ({ tipo: "esta_em", sujeito: "$" + s, objeto: "$" + l });
  var dono = (o, p) => ({ tipo: "dono", sujeito: "$" + o, objeto: p == null ? null : "$" + p });
  var aprende = (p, fato) => ({ tipo: "sabe", sujeito: "$" + p, objeto: "$" + fato });
  var rel = (a, b, campo, v2) => ({ tipo: "relacao", sujeito: "$" + a, objeto: "$" + b, valor: v2, campo });
  var P = (tipos, obrigatorio = true) => ({ tipos, obrigatorio });
  var AG = { agente: P(["personagem"]) };
  var PADRAO = { categoria: "primitivo", pre: [], efe: [], falha: [], duracao: { min: 1, max: 1, unidade: "momento" }, custo: { energia: 1 }, recursos: [], risco: 0, probabilidade: 1, consequencias: [], interrupcao: [], observavel: "visivel", universos: {} };
  var op = (id, familia, campos) => ({ ...PADRAO, id, familia, ...campos, papeis: { ...AG, ...campos.papeis || {} } });
  var FAMILIAS3 = ["movimento", "manipulacao", "percepcao", "comunicacao", "cognicao", "aprendizado", "producao", "economia", "sociedade", "poder", "investigacao", "emocao", "relacoes", "organizacao", "conhecimento"];
  var OPERADORES = [
    // ── movimento
    op("caminhar", "movimento", { papeis: { destino: P(["lugar"]) }, pre: [vivo()], efe: [em("agente", "destino")], duracao: { min: 1, max: 3, unidade: "momento" }, custo: { energia: 3 }, interrupcao: ["ferido(agente)"], realizacoes: ["{agente} caminhou até {destino}.", "{agente} foi a pé até {destino}."] }),
    op("viajar", "movimento", { categoria: "parametrizado", papeis: { destino: P(["lugar"]), instrumento: P(["objeto", "texto"], false) }, pre: [vivo(), naoFerido(), ...descansado()], efe: [em("agente", "destino")], duracao: { min: 1, max: 5, unidade: "dia" }, custo: { energia: 20, tempo: 1 }, risco: 0.1, probabilidade: 0.9, falha: [estado("agente", "atrasado", true)], interrupcao: ["ferido(agente)", "tempestade"], realizacoes: ["{agente} viajou até {destino}{ de instrumento}.", "Foram dias de estrada até {destino}."] }),
    op("fugir", "movimento", { papeis: { destino: P(["lugar"]), paciente: P(["personagem"], false) }, pre: [vivo()], efe: [em("agente", "destino"), estado("agente", "fugitivo", true)], custo: { energia: 15 }, risco: 0.3, probabilidade: 0.7, falha: [{ tipo: "fisico", sujeito: "$agente", objeto: "ferido", valor: true }], consequencias: ["quem perseguia passa a procurar"], realizacoes: ["{agente} fugiu para {destino}.", "Sem olhar para trás, {agente} correu até {destino}."] }),
    op("seguir", "movimento", { papeis: { paciente: P(["personagem"]), destino: P(["lugar"]) }, pre: [vivo(), vivo("paciente")], efe: [em("agente", "destino")], observavel: "oculto", risco: 0.15, probabilidade: 0.85, realizacoes: ["{agente} seguiu {paciente} sem ser visto até {destino}."] }),
    op("alcancar", "movimento", { papeis: { paciente: P(["personagem"]) }, pre: [vivo(), vivo("paciente")], efe: [estado("agente", "alcancou", "$paciente")], probabilidade: 0.7, realizacoes: ["{agente} alcançou {paciente}."] }),
    // ── corpo (v4.10 · P03-D-02): o tempo passa no corpo; comer e dormir zeram fome e sono; ferimento tem gravidade
    op("passar_tempo", "movimento", { papeis: { horas: P(["numero"]) }, pre: [], efe: [{ tipo: "tempo_corpo", sujeito: "$agente", valor: "$horas" }], observavel: "oculto", realizacoes: ["As horas passaram para {agente}."] }),
    // v4.10 · P03-D-05: nível de detalhe — fora de cena o personagem vive em nível agregado (rotina: come e dorme); ao voltar
    // à cena recebe de uma vez o que passou (ferimento grave cura pelos dias), coerente com a simulação detalhada
    op("viver_fora_de_cena", "movimento", { papeis: { horas: P(["numero"]), dia: P(["numero"]) }, pre: [], efe: [{ tipo: "tempo_corpo", sujeito: "$agente", valor: "$horas", rotina: true }, estado("agente", "vistoDia", "$dia")], observavel: "oculto", realizacoes: ["O tempo passou para {agente} longe dali."] }),
    op("comer", "producao", { papeis: { objeto: P(["objeto", "texto"], false) }, pre: [vivo()], efe: [estado("agente", "fome", 0)], realizacoes: ["{agente} comeu.", "{agente} matou a fome."] }),
    op("dormir", "emocao", { papeis: {}, pre: [vivo()], efe: [estado("agente", "sono", 0)], duracao: { min: 6, max: 9, unidade: "hora" }, realizacoes: ["{agente} dormiu.", "{agente} caiu no sono."] }),
    op("ferir_gravemente", "manipulacao", { papeis: { paciente: P(["personagem"]), grau: P(["numero"]) }, pre: [vivo(), vivo("paciente")], efe: [{ tipo: "fisico", sujeito: "$paciente", objeto: "ferido", valor: true }, estado("paciente", "gravidade", "$grau")], realizacoes: ["{agente} feriu {paciente}."] }),
    // ── manipulação
    op("pegar_coisa", "manipulacao", { papeis: { objeto: P(["objeto"]) }, pre: [vivo(), existe(), livre()], efe: [dono("objeto", "agente")], realizacoes: ["{agente} pegou {objeto}.", "{agente} recolheu {objeto} do chão."] }),
    op("entregar", "manipulacao", { categoria: "composto", papeis: { objeto: P(["objeto"]), destinatario: P(["personagem"]) }, pre: [vivo(), temObj(), junto("agente", "destinatario")], efe: [dono("objeto", "destinatario")], passos: [{ op: "pegar_coisa", papeis: { objeto: "objeto" }, seNecessario: true }, { op: "dar", papeis: { objeto: "objeto", destinatario: "destinatario" } }], realizacoes: ["{agente} entregou {objeto} a {destinatario}."] }),
    op("dar", "manipulacao", { papeis: { objeto: P(["objeto"]), destinatario: P(["personagem"]) }, pre: [vivo(), temObj()], efe: [dono("objeto", "destinatario")], realizacoes: ["{agente} deu {objeto} a {destinatario}.", "{agente} pôs {objeto} nas mãos de {destinatario}."] }),
    op("carregar", "manipulacao", { papeis: { objeto: P(["objeto"]), destino: P(["lugar"]) }, pre: [vivo(), temObj(), naoFerido()], efe: [em("agente", "destino")], custo: { energia: 8 }, realizacoes: ["{agente} carregou {objeto} até {destino}."] }),
    op("guardar_coisa", "manipulacao", { papeis: { objeto: P(["objeto"]), recipiente: P(["objeto"]) }, pre: [vivo(), existe(), existe("recipiente"), { tipo: "cabe", sujeito: "$objeto", objeto: "$recipiente" }], efe: [{ tipo: "contido", sujeito: "$objeto", objeto: "$recipiente" }], realizacoes: ["{agente} guardou {objeto} dentro de {recipiente}."] }),
    op("quebrar", "manipulacao", { papeis: { objeto: P(["objeto"]) }, pre: [vivo(), existe()], efe: [{ tipo: "destruido", sujeito: "$objeto" }], risco: 0.05, consequencias: ["o dono pode cobrar"], realizacoes: ["{agente} quebrou {objeto}.", "{objeto} se partiu nas mãos de {agente}."] }),
    // ── verbos que a prosa aplica às coisas do mundo (P03-B-01): `mundo` diz quais infinitivos realizam o operador, qual
    // evento o núcleo recebe e o que muda na instância — mundo.js e obra.js leem daqui (antes eram tabelas próprias)
    op("acender", "manipulacao", { papeis: { objeto: P(["objeto"]) }, pre: [vivo()], efe: [estado("objeto", "aceso", true)], mundo: { verbos: ["acender"], evento: "acender", estado: { aceso: true } }, realizacoes: ["{agente} acendeu {objeto}."] }),
    op("apagar", "manipulacao", { papeis: { objeto: P(["objeto"]) }, pre: [vivo()], efe: [estado("objeto", "aceso", false)], mundo: { verbos: ["apagar"], evento: "apagar", estado: { aceso: false } }, realizacoes: ["{agente} apagou {objeto}."] }),
    op("abrir", "manipulacao", { papeis: { objeto: P(["objeto"]) }, pre: [vivo()], efe: [estado("objeto", "aberto", true)], mundo: { verbos: ["abrir"], evento: "abrir", estado: { aberto: true } }, realizacoes: ["{agente} abriu {objeto}."] }),
    op("fechar", "manipulacao", { papeis: { objeto: P(["objeto"]) }, pre: [vivo()], efe: [estado("objeto", "aberto", false)], mundo: { verbos: ["fechar"], evento: "fechar", estado: { aberto: false } }, realizacoes: ["{agente} fechou {objeto}."] }),
    op("pegar", "manipulacao", { papeis: { objeto: P(["objeto"]) }, pre: [vivo(), existe(), livre()], efe: [dono("objeto", "agente")], mundo: { verbos: ["pegar", "segurar", "guardar", "recolher", "esconder", "erguer"], evento: "pegar", posse: "agente" }, realizacoes: ["{agente} pegou {objeto}."] }),
    op("largar", "manipulacao", { papeis: { objeto: P(["objeto"]) }, pre: [vivo()], efe: [dono("objeto", null)], mundo: { verbos: ["largar", "devolver", "chutar", "espalhar"], evento: "largar", posse: null }, realizacoes: ["{agente} largou {objeto}."] }),
    // ── percepção
    op("observar", "percepcao", { papeis: { tema: P(["personagem", "objeto", "lugar"]), fato: P(["texto"], false) }, pre: [vivo()], efe: [aprende("agente", "fato")], observavel: "oculto", realizacoes: ["{agente} observou {tema} com atenção.", "{agente} reparou em {tema}."] }),
    op("ouvir", "percepcao", { papeis: { fato: P(["texto"]) }, pre: [vivo()], efe: [aprende("agente", "fato")], observavel: "oculto", realizacoes: ["{agente} ouviu que {fato}."] }),
    op("reconhecer", "percepcao", { papeis: { paciente: P(["personagem"]), fato: P(["texto"]) }, pre: [vivo(), junto("agente", "paciente")], efe: [aprende("agente", "fato")], probabilidade: 0.8, realizacoes: ["{agente} reconheceu {paciente}."] }),
    op("procurar", "percepcao", { papeis: { objeto: P(["objeto"]), local: P(["lugar"]) }, pre: [vivo()], efe: [estado("agente", "procurou", "$objeto")], duracao: { min: 1, max: 4, unidade: "momento" }, probabilidade: 0.6, falha: [estado("agente", "frustrado", true)], realizacoes: ["{agente} procurou {objeto} por {local}."] }),
    // ── comunicação
    op("perguntar", "comunicacao", { papeis: { paciente: P(["personagem"]), tema: P(["texto"]) }, pre: [vivo(), vivo("paciente"), junto()], efe: [estado("agente", "perguntou", "$tema")], realizacoes: ["{agente} perguntou a {paciente} sobre {tema}."] }),
    op("explicar", "comunicacao", { papeis: { paciente: P(["personagem"]), fato: P(["texto"]) }, pre: [vivo(), sabe("agente", "fato"), junto()], efe: [aprende("paciente", "fato")], realizacoes: ["{agente} explicou a {paciente} que {fato}."] }),
    op("ensinar", "comunicacao", { categoria: "parametrizado", papeis: { paciente: P(["personagem"]), tema: P(["texto"]) }, pre: [vivo(), junto(), minimo("agente", "dominio", 3)], efe: [soma("paciente", "dominio", 1)], duracao: { min: 1, max: 7, unidade: "dia" }, custo: { energia: 10, tempo: 1 }, realizacoes: ["{agente} ensinou {tema} a {paciente}."] }),
    op("negociar", "comunicacao", { papeis: { paciente: P(["personagem"]), tema: P(["texto"]) }, pre: [vivo(), vivo("paciente"), junto()], efe: [estado("agente", "acordo", "$tema")], risco: 0.2, probabilidade: 0.5, falha: [rel("paciente", "agente", "confianca", -1)], realizacoes: ["{agente} negociou com {paciente} sobre {tema}."] }),
    // ── cognição
    op("deduzir", "cognicao", { papeis: { fato: P(["texto"]), evidencia: P(["texto"], false) }, pre: [vivo()], efe: [aprende("agente", "fato")], observavel: "oculto", probabilidade: 0.7, realizacoes: ["{agente} juntou as peças: {fato}."] }),
    op("recordar", "cognicao", { papeis: { fato: P(["texto"]) }, pre: [vivo(), sabe("agente", "fato")], efe: [estado("agente", "lembrou", "$fato")], observavel: "oculto", realizacoes: ["{agente} lembrou que {fato}."] }),
    op("suspeitar", "cognicao", { papeis: { paciente: P(["personagem"]), fato: P(["texto"]) }, pre: [vivo()], efe: [{ tipo: "cre", sujeito: "$agente", objeto: "$fato" }], observavel: "oculto", realizacoes: ["{agente} passou a suspeitar de {paciente}."] }),
    op("comparar", "cognicao", { papeis: { tema: P(["objeto", "texto"]), objeto: P(["objeto", "texto"]) }, pre: [vivo()], efe: [estado("agente", "comparou", "$tema")], observavel: "oculto", realizacoes: ["{agente} comparou {tema} com {objeto}."] }),
    // ── aprendizado
    op("estudar", "aprendizado", { papeis: { tema: P(["texto"]) }, pre: [vivo()], efe: [soma("agente", "dominio", 1)], duracao: { min: 1, max: 3, unidade: "dia" }, custo: { energia: 6, tempo: 1 }, realizacoes: ["{agente} estudou {tema}."] }),
    op("praticar", "aprendizado", { categoria: "parametrizado", papeis: { tema: P(["texto"]) }, pre: [vivo(), naoFerido(), ...descansado()], efe: [soma("agente", "dominio", 1)], custo: { energia: 12 }, risco: 0.1, probabilidade: 0.8, falha: [soma("agente", "cansaco", 1)], realizacoes: ["{agente} praticou {tema} até o corpo pedir trégua."] }),
    op("dominar", "aprendizado", { papeis: { tema: P(["texto"]) }, pre: [vivo(), minimo("agente", "dominio", 5)], efe: [estado("agente", "domina", "$tema")], realizacoes: ["{agente} enfim dominou {tema}."] }),
    // ── produção
    op("fabricar", "producao", { papeis: { objeto: P(["objeto"]), recurso: P(["texto"], false) }, pre: [vivo()], efe: [dono("objeto", "agente"), estado("objeto", "feito", true)], recursos: ["material"], duracao: { min: 1, max: 5, unidade: "dia" }, custo: { energia: 15, tempo: 2 }, probabilidade: 0.8, realizacoes: ["{agente} fabricou {objeto}."] }),
    op("reparar", "producao", { papeis: { objeto: P(["objeto"]) }, pre: [vivo(), existe()], efe: [estado("objeto", "quebrado", false)], probabilidade: 0.75, realizacoes: ["{agente} consertou {objeto}."] }),
    op("modificar", "producao", { papeis: { objeto: P(["objeto"]), tema: P(["texto"]) }, pre: [vivo(), existe(), temObj()], efe: [estado("objeto", "modificado", "$tema")], realizacoes: ["{agente} modificou {objeto}: {tema}."] }),
    op("cultivar", "producao", { papeis: { local: P(["lugar"]), tema: P(["texto"]) }, pre: [vivo()], efe: [soma("local", "colheita", 1)], duracao: { min: 7, max: 60, unidade: "dia" }, realizacoes: ["{agente} cultivou {tema} em {local}."] }),
    // ── economia
    op("comprar", "economia", { papeis: { objeto: P(["objeto"]), paciente: P(["personagem"]), preco: P(["numero"]) }, pre: [vivo(), minimo("agente", "dinheiro", "$preco")], efe: [dono("objeto", "agente"), soma("agente", "dinheiro", "$preco", -1), soma("paciente", "dinheiro", "$preco")], realizacoes: ["{agente} comprou {objeto} de {paciente}."] }),
    op("vender", "economia", { papeis: { objeto: P(["objeto"]), paciente: P(["personagem"]), preco: P(["numero"]) }, pre: [vivo(), temObj(), minimo("paciente", "dinheiro", "$preco")], efe: [dono("objeto", "paciente"), soma("agente", "dinheiro", "$preco"), soma("paciente", "dinheiro", "$preco", -1)], realizacoes: ["{agente} vendeu {objeto} a {paciente}."] }),
    op("emprestar_dinheiro", "economia", { papeis: { paciente: P(["personagem"]), preco: P(["numero"]) }, pre: [vivo(), minimo("agente", "dinheiro", "$preco")], efe: [soma("agente", "dinheiro", "$preco", -1), soma("paciente", "dinheiro", "$preco"), soma("paciente", "divida", "$preco")], consequencias: ["dívida a cobrar"], realizacoes: ["{agente} emprestou dinheiro a {paciente}."] }),
    op("investir", "economia", { papeis: { tema: P(["texto"]), preco: P(["numero"]) }, pre: [vivo(), minimo("agente", "dinheiro", "$preco")], efe: [soma("agente", "dinheiro", "$preco", -1), soma("agente", "investido", "$preco"), estado("agente", "investiu", "$tema")], risco: 0.4, probabilidade: 0.6, falha: [estado("agente", "perdeu", "$tema")], realizacoes: ["{agente} pôs o que tinha em {tema}."] }),
    // ── sociedade
    op("contratar", "sociedade", { papeis: { paciente: P(["personagem"]), tema: P(["texto"]), preco: P(["numero"]) }, pre: [vivo(), vivo("paciente"), minimo("agente", "dinheiro", "$preco")], efe: [estado("paciente", "trabalha_para", "$agente"), soma("agente", "dinheiro", "$preco", -1), soma("paciente", "dinheiro", "$preco")], realizacoes: ["{agente} contratou {paciente} para {tema}."] }),
    op("aliar", "sociedade", { papeis: { paciente: P(["personagem"]) }, pre: [vivo(), vivo("paciente"), junto()], efe: [estado("agente", "aliado", "$paciente"), rel("paciente", "agente", "confianca", 1)], probabilidade: 0.6, realizacoes: ["{agente} e {paciente} selaram uma aliança."] }),
    op("nomear", "sociedade", { papeis: { paciente: P(["personagem"]), tema: P(["texto"]) }, pre: [vivo()], efe: [estado("paciente", "cargo", "$tema")], realizacoes: ["{agente} nomeou {paciente} {tema}."] }),
    op("promover", "sociedade", { papeis: { paciente: P(["personagem"]) }, pre: [vivo()], efe: [soma("paciente", "posto", 1)], realizacoes: ["{agente} promoveu {paciente}."] }),
    // ── poder (genérico; cada universo especializa)
    op("ativar", "poder", { papeis: { tema: P(["texto"]) }, pre: [vivo(), minimo("agente", "dominio", 1)], efe: [estado("agente", "ativo", "$tema")], custo: { energia: 10 }, risco: 0.1, probabilidade: 0.9, realizacoes: ["{agente} ativou {tema}."] }),
    op("canalizar", "poder", { papeis: { tema: P(["texto"]) }, pre: [vivo(), naoFerido()], efe: [soma("agente", "carga", 1)], custo: { energia: 15 }, realizacoes: ["{agente} canalizou {tema}."] }),
    op("absorver", "poder", { papeis: { tema: P(["texto"]) }, pre: [vivo()], efe: [soma("agente", "carga", 2)], risco: 0.25, probabilidade: 0.7, falha: [{ tipo: "fisico", sujeito: "$agente", objeto: "ferido", valor: true }], realizacoes: ["{agente} absorveu {tema}."] }),
    op("neutralizar", "poder", { papeis: { paciente: P(["personagem"]), tema: P(["texto"]) }, pre: [vivo(), junto(), minimo("agente", "carga", 1)], efe: [estado("paciente", "neutralizado", true), soma("agente", "carga", -1)], probabilidade: 0.6, realizacoes: ["{agente} neutralizou {tema} de {paciente}."] }),
    // ── investigação
    op("coletar_evidencia", "investigacao", { papeis: { local: P(["lugar"]), fato: P(["texto"]) }, pre: [vivo()], efe: [aprende("agente", "fato"), soma("agente", "pistas", 1)], probabilidade: 0.7, realizacoes: ["Em {local}, {agente} achou um indício: {fato}."] }),
    op("testar_hipotese", "investigacao", { papeis: { fato: P(["texto"]) }, pre: [vivo(), minimo("agente", "pistas", 2)], efe: [aprende("agente", "fato")], probabilidade: 0.6, falha: [estado("agente", "hipotese_descartada", "$fato")], realizacoes: ["{agente} pôs a hipótese à prova: {fato}."] }),
    // ── emoção
    op("expressar", "emocao", { papeis: { tema: P(["texto"]), paciente: P(["personagem"], false) }, pre: [vivo()], efe: [estado("agente", "expressou", "$tema")], realizacoes: ["{agente} deixou {tema} aparecer."] }),
    op("regular", "emocao", { papeis: { tema: P(["texto"]) }, pre: [vivo()], efe: [estado("agente", "regulou", "$tema")], observavel: "oculto", realizacoes: ["{agente} respirou fundo e segurou {tema}."] }),
    op("reprimir", "emocao", { papeis: { tema: P(["texto"]) }, pre: [vivo()], efe: [soma("agente", "tensao", 1)], observavel: "oculto", consequencias: ["a tensão volta depois"], realizacoes: ["{agente} engoliu {tema}."] }),
    op("superar", "emocao", { papeis: { tema: P(["texto"]) }, pre: [vivo()], efe: [estado("agente", "superou", "$tema")], duracao: { min: 7, max: 90, unidade: "dia" }, realizacoes: ["{agente} deixou {tema} para trás."] }),
    // ── relações
    op("aproximar", "relacoes", { papeis: { paciente: P(["personagem"]) }, pre: [vivo(), junto()], efe: [rel("agente", "paciente", "afeto", 1)], realizacoes: ["{agente} se aproximou de {paciente}."] }),
    op("reconciliar", "relacoes", { papeis: { paciente: P(["personagem"]) }, pre: [vivo(), vivo("paciente"), junto()], efe: [rel("agente", "paciente", "confianca", 2), rel("paciente", "agente", "confianca", 2)], probabilidade: 0.5, falha: [rel("paciente", "agente", "confianca", -1)], realizacoes: ["{agente} e {paciente} fizeram as pazes."] }),
    op("afastar", "relacoes", { papeis: { paciente: P(["personagem"]) }, pre: [vivo()], efe: [rel("agente", "paciente", "afeto", -1)], realizacoes: ["{agente} se afastou de {paciente}."] }),
    // ── organização
    op("fundar", "organizacao", { papeis: { tema: P(["texto"]) }, pre: [vivo()], efe: [estado("agente", "fundou", "$tema")], duracao: { min: 30, max: 365, unidade: "dia" }, realizacoes: ["{agente} fundou {tema}."] }),
    op("administrar", "organizacao", { papeis: { tema: P(["texto"]) }, pre: [vivo()], efe: [soma("agente", "influencia", 1)], realizacoes: ["{agente} administrou {tema}."] }),
    op("expandir", "organizacao", { papeis: { tema: P(["texto"]) }, pre: [vivo(), minimo("agente", "influencia", 2)], efe: [soma("agente", "influencia", 2)], risco: 0.2, probabilidade: 0.7, realizacoes: ["{agente} expandiu {tema}."] }),
    op("dissolver", "organizacao", { papeis: { tema: P(["texto"]) }, pre: [vivo()], efe: [estado("agente", "dissolveu", "$tema")], realizacoes: ["{agente} dissolveu {tema}."] }),
    op("ressuscitar", "poder", { categoria: "parametrizado", papeis: { paciente: P(["personagem"]) }, pre: [vivo()], efe: [{ tipo: "fisico", sujeito: "$paciente", objeto: "vivo", valor: true }], risco: 0.5, probabilidade: 0.3, realizacoes: ["{agente} trouxe {paciente} de volta."] }),
    // ── conhecimento
    op("descobrir", "conhecimento", { papeis: { fato: P(["texto"]) }, pre: [vivo()], efe: [aprende("agente", "fato")], realizacoes: ["{agente} descobriu que {fato}."] }),
    op("compreender", "conhecimento", { papeis: { fato: P(["texto"]) }, pre: [vivo(), sabe("agente", "fato")], efe: [estado("agente", "compreendeu", "$fato")], observavel: "oculto", realizacoes: ["Só então {agente} entendeu o que significava {fato}."] }),
    op("transmitir", "conhecimento", { papeis: { paciente: P(["personagem"]), fato: P(["texto"]) }, pre: [vivo(), sabe("agente", "fato"), junto()], efe: [aprende("paciente", "fato")], realizacoes: ["{agente} contou a {paciente} que {fato}."] })
  ];
  var CAMPOS = ["id", "familia", "categoria", "papeis", "pre", "efe", "falha", "duracao", "custo", "recursos", "risco", "probabilidade", "consequencias", "interrupcao", "observavel", "universos", "realizacoes"];
  function validarOperador(o) {
    const e = [];
    for (const c2 of CAMPOS) if (o[c2] === void 0) e.push(`${o.id}: falta ${c2}`);
    if (!FAMILIAS3.includes(o.familia)) e.push(`${o.id}: família desconhecida ${o.familia}`);
    if (!["primitivo", "composto", "parametrizado", "especializado"].includes(o.categoria)) e.push(`${o.id}: categoria ${o.categoria}`);
    for (const c2 of o.pre || []) if (!CONDICOES.has(c2.tipo)) e.push(`${o.id}: condição ${c2.tipo}`);
    for (const f of [...o.efe || [], ...o.falha || []]) if (!EFEITOS.has(f.tipo)) e.push(`${o.id}: efeito ${f.tipo}`);
    const usados = JSON.stringify([o.pre, o.efe, o.falha]).match(/"\$(\w+)"/g)?.map((x) => x.slice(2, -1)) || [];
    for (const u2 of new Set(usados)) if (!o.papeis[u2]) e.push(`${o.id}: papel ${u2} usado e não declarado`);
    if (!(o.probabilidade >= 0 && o.probabilidade <= 1) || !(o.risco >= 0 && o.risco <= 1)) e.push(`${o.id}: risco/probabilidade fora de [0,1]`);
    if (!Array.isArray(o.realizacoes) || !o.realizacoes.length) e.push(`${o.id}: sem realização linguística`);
    for (const t2 of o.realizacoes || []) for (const m of t2.match(/\{[^}]+\}/g) || []) {
      const k = m.slice(1, -1).trim().split(" ").pop();
      if (!o.papeis[k]) e.push(`${o.id}: realização usa papel ${k} não declarado`);
    }
    if (o.categoria === "composto" && !(o.passos || []).length) e.push(`${o.id}: composto sem passos`);
    if (o.mundo && (!Array.isArray(o.mundo.verbos) || !o.mundo.verbos.length || !o.mundo.evento)) e.push(`${o.id}: mundo precisa de verbos e evento`);
    if (!/^[a-z_]{2,40}$/.test(o.id || "")) e.push(`${o.id}: id inválido (letras minúsculas e _)`);
    return e;
  }
  var operadorDeDados = (o) => op(o.id, o.familia, o);
  function acoesDoPacote(pacote) {
    const a = pacote?.acoes;
    if (!a) return { operadores: [], realizacoes: {}, leis: [] };
    return { operadores: (a.operadores || []).map(operadorDeDados), realizacoes: a.realizacoes || {}, leis: a.leis || [] };
  }
  var VERBOS_MUNDO = OPERADORES.filter((o) => o.mundo).map((o) => [new RegExp(`^(${o.mundo.verbos.join("|")})`), o]);
  var verboDoMundo = (inf) => VERBOS_MUNDO.find(([rx]) => rx.test(inf))?.[1] || null;

  // engine/src/objetivos.js
  var DURABILIDADES = Object.freeze(["momentaneo", "temporario", "duradouro", "permanente"]);
  var MUTABILIDADES = Object.freeze(["imutavel", "revisavel", "condicional"]);
  var TRANSFORMACOES = Object.freeze(["substituir", "generalizar", "especializar", "adiar", "delegar", "abandonar", "frustrar", "concluir"]);

  // engine/src/piloto.js
  var PROTAGONISTA_PILOTO = "Gojo";
  var FAMILIA_PILOTO = "Gojo";
  var TERMOS_DA_FAMILIA = [`mansão do clã ${FAMILIA_PILOTO}`, `clã ${FAMILIA_PILOTO}`, `herdeiro dos ${FAMILIA_PILOTO}`, `dos ${FAMILIA_PILOTO}`, `os ${FAMILIA_PILOTO}`, `um ${FAMILIA_PILOTO}`];

  // engine/src/catalogos/vocab.js
  var L2 = (s) => s.trim().split(/\s*;\s*/).filter(Boolean).map((x) => {
    const [w, g, n] = x.split("|");
    return { w, g: g || "m", p: n === "p" };
  });
  var VOCAB = {
    parente: L2(`pai|m; mãe|f; irmão|m; irmã|f; avô|m; avó|f; tio|m; tia|f; primo|m; prima|f; filho|m; filha|f; sobrinho|m; sobrinha|f;
    neto|m; neta|f; padrinho|m; madrinha|f; padrasto|m; madrasta|f; enteado|m; enteada|f; cunhado|m; cunhada|f; sogro|m; sogra|f;
    bisavô|m; bisavó|f; irmão mais velho|m; irmã mais velha|f; irmão caçula|m; irmã caçula|f; meio-irmão|m; meia-irmã|f;
    pai adotivo|m; mãe adotiva|f; noivo|m; noiva|f; marido|m; esposa|f; tio-avô|m; tia-avó|f`),
    laco: L2(`mestre|m; mestra|f; amigo de infância|m; amiga de infância|f; discípulo|m; discípula|f; protetor|m; protetora|f;
    companheiro de armas|m; companheira de armas|f; antigo rival|m; antiga rival|f; melhor amigo|m; melhor amiga|f; primeiro amor|m;
    benfeitor|m; benfeitora|f; velho aliado|m; velha aliada|f; antigo mestre|m; parceiro de viagem|m; parceira de viagem|f;
    vizinho de sempre|m; vizinha de sempre|f; colega de turma|m; padrinho de batismo|m; ama de leite|f; tutor|m; tutora|f`),
    posse: L2(`espada|f; adaga|f; arco|m; lança|f; escudo|m; armadura|f; elmo|m; anel|m; colar|m; broche|m; pulseira|f; medalhão|m;
    amuleto|m; talismã|m; relógio de bolso|m; bússola|f; mapa|m; diário|m; caderno de anotações|m; carta lacrada|f; livro de orações|m;
    grimório|m; pergaminho|m; chave de ferro|f; cofre|m; caixa de música|f; espelho de prata|m; retrato|m; máscara|f; coroa|f; cetro|m;
    cálice|m; lampião|m; sino|m; flauta|f; violino|m; alaúde|m; tambor|m; cachimbo|m; bengala|f; cajado|m; leque|m; lenço bordado|m;
    manto|m; capa|f; chapéu|m; luvas|f|p; botas|f|p; cinto|m; selo da família|m; sinete|m; estandarte|m; brasão|m; pena de escrever|f;
    tinteiro|m; ábaco|m; balança|f; astrolábio|m; luneta|f; candelabro|m; vaso antigo|m; urna|f; relicário|m; terço|m; rosário|m;
    estatueta|f; boneca de pano|f; cavalo de madeira|m; pião|m; tabuleiro de xadrez|m; baralho|m; dado de osso|m; moeda antiga|f;
    bolsa de moedas|f; colar de pérolas|m; brinco|m; diadema|m; tiara|f; pente de marfim|m; frasco de perfume|m; frasco de veneno|m;
    frasco de remédio|m; caixa de chá|f; garrafa de vinho|f; barco|m; carroça|f; cavalo|m; égua|f; falcão|m; cão de caça|m;
    receita da avó|f; partitura|f; quadro|m; tapeçaria|f; colcha de retalhos|f; manuscrito|m; contrato|m; testamento|m; título de posse|m;
    escritura|f; certidão|f; lista de nomes|f; código cifrado|m; chave do cofre|f; anel de noivado|m; aliança|f; medalha|f; troféu|m;
    sabre|m; machado|m; martelo|m; foice|f; besta|f; punhal|m; mosquete|m; pistola|f; arpão|m; rede de pesca|f; bigorna|f;
    lanterna|f; vela de cera|f; sinete de ouro|m; caixa de cartas|f; álbum de fotografias|m; fotografia|f; mecha de cabelo|f`),
    bem: L2(`honra|f; nome|m; título|m; herança|f; terra|f; casa da família|f; posto|m; cargo|m; lugar no conselho|m; liberdade|f;
    reputação|f; fortuna|f; palavra dada|f; confiança do povo|f; direito ao trono|m; comando da tropa|m; oficina do pai|f;
    loja da família|f; fazenda|f; barco da família|m; lugar na escola|m; cadeira de mestre|f; voto|m; licença|f; bênção|f;
    paz da aldeia|f; colheita|f; rebanho|m; ofício|m; saúde|f; memória|f; voz|f; visão|f; juventude|f; tempo|m`),
    lugar: L2(`aldeia|f; vila|f; cidade natal|f; capital|f; porto|m; fortaleza|f; castelo|m; templo|m; santuário|m; mosteiro|m;
    biblioteca|f; arquivo|m; mercado|m; taverna|f; estalagem|f; ponte|f; farol|m; mina|f; floresta|f; pântano|m; deserto|m;
    montanha|f; vale|m; ilha|f; caverna|f; ruína|f; cemitério|m; prisão|f; palácio|m; quartel|m; escola|f; academia|f; hospital|m;
    fábrica|f; estação|f; porão|m; sótão|m; jardim|m; poço|m; torre|f; muralha|f; fronteira|f; estrada velha|f; rio|m; lago|m;
    praia|f; campo|m; fazenda|f; moinho|m; oficina|f; forja|f; casa de banhos|f; teatro|m; arena|f; praça|f; beco|m; cais|m;
    estaleiro|m; armazém|m; celeiro|m; estábulo|m; capela|f; catedral|f; sala do trono|f; salão do conselho|m; cripta|f; catacumbas|f|p;
    passagem secreta|f; jardim interno|m; observatório|m; ateliê|m; laboratório|m; enfermaria|f; acampamento|m; aldeia vizinha|f;
    cidade portuária|f; posto de fronteira|m; casa abandonada|f; casa de chá|f; pousada|f; feira|f; bosque|m; desfiladeiro|m;
    cachoeira|f; gruta|f; colina|f; planície|f; ilha distante|f; cidade em ruínas|f; vila de pescadores|f; mosteiro da montanha|m`),
    pessoa: L2(`ferreiro|m; curandeira|f; mercador|m; capitão|m; guarda|m; soldado|m; sacerdote|m; sacerdotisa|f; monge|m; juiz|m; escrivão|m;
    ladrão|m; ladra|f; contrabandista|m; mercenário|m; mercenária|f; caçador|m; caçadora|f; pescador|m; marinheiro|m; médico|m; médica|f;
    professora|f; professor|m; viúva|f; viúvo|m; órfão|m; órfã|f; estrangeiro|m; estrangeira|f; espião|m; espiã|f; mensageiro|m;
    conselheiro|m; conselheira|f; rainha|f; rei|m; príncipe|m; princesa|f; duque|m; duquesa|f; general|m; bibliotecária|f;
    cartógrafo|m; alquimista|m; feiticeira|f; feiticeiro|m; bardo|m; cozinheira|f; taberneiro|m; estalajadeira|f; mendigo|m; carcereiro|m;
    coveiro|m; parteira|f; tecelã|f; carpinteiro|m; pedreiro|m; padeiro|m; costureira|f; boticário|m; banqueiro|m; agiota|m;
    governador|m; prefeito|m; xerife|m; detetive|m; jornalista|f; poeta|m; pintora|f; músico|m; ator|m; atriz|f; dançarina|f;
    aprendiz de ferreiro|m; criada|f; mordomo|m; cocheiro|m; barqueiro|m; guia da montanha|m; eremita|m; peregrina|f; profeta|m;
    vidente|f; herdeiro|m; herdeira|f; viajante|m; refugiada|f; desertor|m; pirata|m; capitã do porto|f; mestre de obras|m`),
    grupo: L2(`clã|m; guilda|f; ordem|f; conselho|m; exército|m; bando|m; irmandade|f; seita|f; corte|f; família rival|f; tribo|f;
    tripulação|f; guarnição|f; confraria|f; milícia|f; guarda da cidade|f; igreja|f; academia|f; companhia de comércio|f;
    sociedade secreta|f; liga dos mercadores|f; casa nobre|f; ordem dos cavaleiros|f; escola rival|f; trupe de artistas|f;
    quadrilha|f; cartel|m; sindicato|m; senado|m; tribunal|m; inquisição|f; resistência|f; rebeldes|m|p; nômades|m|p;
    caçadores de recompensa|m|p; peregrinos|m|p; aldeões|m|p; anciãos|m|p; estudantes|m|p; soldados do rei|m|p`),
    ameaca: L2(`lobo|m; urso|m; dragão|m; fantasma|m; espírito|m; demônio|m; maldição|f; praga|f; monstro|m; serpente gigante|f;
    bando de saqueadores|m; assassino|m; caçador de cabeças|m; exército invasor|m; feiticeiro renegado|m; besta da floresta|f;
    criatura do pântano|f; tirano|m; usurpador|m; impostor|m; traidor|m; chantagista|m; agiota|m; inquisidor|m; carrasco|m;
    espírito vingativo|m; sombra sem rosto|f; doença sem nome|f; fera ferida|f; matilha|f`),
    fenomeno: L2(`tempestade|f; nevasca|f; enchente|f; seca|f; incêndio|m; terremoto|m; neblina|f; epidemia|f; eclipse|m; inverno longo|m;
    fome|f; guerra|f; revolta|f; geada|f; ventania|f; maré alta|f; deslizamento|m; nevoeiro|m; chuva de granizo|f; onda de calor|f;
    escuridão|f; avalanche|f; ciclone|m; peste|f; colheita perdida|f`),
    valor: L2(`lealdade|f; justiça|f; verdade|f; tradição|f; liberdade|f; honra|f; misericórdia|f; dever|m; família|f; fé|f;
    coragem|f; humildade|f; ambição|f; ordem|f; compaixão|f; obediência|f; independência|f; sabedoria|f; beleza|f; trabalho|m`),
    parte: L2(`mãos|f|p; dedos|m|p; ombros|m|p; peito|m; garganta|f; estômago|m; joelhos|m|p; pernas|f|p; nuca|f; rosto|m; olhos|m|p;
    lábios|m|p; maxilar|m; voz|f; respiração|f; coração|m; testa|f; costas|f|p; pescoço|m; punhos|m|p; pálpebras|f|p; queixo|m; ventre|m`),
    intensificador: L2(`sem parar|m; por um instante|m; de leve|m; com força|m; sem que ele quisesse|m; mais do que devia|m; por muito tempo|m; aos poucos|m`)
  };
  function sn(x, modo = "o") {
    const g = x.g === "f", p = x.p;
    const art = { o: g ? p ? "as" : "a" : p ? "os" : "o", um: g ? p ? "umas" : "uma" : p ? "uns" : "um", de: g ? p ? "das" : "da" : p ? "dos" : "do", em: g ? p ? "nas" : "na" : p ? "nos" : "no", a: g ? p ? "às" : "à" : p ? "aos" : "ao", por: g ? p ? "pelas" : "pela" : p ? "pelos" : "pelo", seu: g ? p ? "suas" : "sua" : p ? "seus" : "seu", nu: "" }[modo] ?? "";
    return (art ? art + " " : "") + x.w;
  }
  var sub = (lista5, nomes) => {
    const S = new Set(nomes.split(";").map((x) => x.trim()));
    const r = VOCAB[lista5].filter((x) => S.has(x.w));
    if (r.length !== S.size) throw new Error("subconjunto com palavra fora da lista: " + [...S].filter((w) => !r.some((x) => x.w === w)).join(", "));
    return r;
  };
  Object.assign(VOCAB, {
    bemPoder: sub("bem", "título; posto; cargo; lugar no conselho; direito ao trono; comando da tropa; voto; cadeira de mestre; licença"),
    bemFamilia: sub("bem", "herança; terra; casa da família; oficina do pai; loja da família; fazenda; barco da família; nome; honra; rebanho; colheita"),
    bemPessoal: sub("bem", "liberdade; saúde; memória; voz; visão; juventude; reputação; nome; ofício; tempo"),
    pessoaPoder: sub("pessoa", "rei; rainha; duque; duquesa; governador; prefeito; general; juiz; xerife; conselheiro; banqueiro; agiota; capitão"),
    pessoaRomance: sub("pessoa", "estrangeira; estrangeiro; princesa; príncipe; curandeira; bibliotecária; capitão; dançarina; músico; pintora; herdeira; herdeiro; viajante; poeta; professora; costureira; marinheiro; médica; feiticeira; atriz"),
    lugarGrande: sub("lugar", "aldeia; vila; cidade natal; capital; porto; fortaleza; castelo; ilha; vila de pescadores; cidade portuária; aldeia vizinha; mosteiro da montanha"),
    lugarDificil: sub("lugar", "deserto; montanha; pântano; floresta; desfiladeiro; ilha distante; planície; cidade em ruínas"),
    lugarGuarda: sub("lugar", "fortaleza; castelo; templo; mosteiro; biblioteca; arquivo; prisão; palácio; quartel; cripta; catacumbas; torre; armazém; porão; sótão; caverna; ruína; casa abandonada; observatório; laboratório"),
    escrita: sub("posse", "diário; caderno de anotações; carta lacrada; grimório; pergaminho; manuscrito; código cifrado; mapa; partitura; testamento; lista de nomes; livro de orações; receita da avó"),
    ameacaHumana: sub("ameaca", "assassino; caçador de cabeças; tirano; usurpador; impostor; traidor; chantagista; agiota; inquisidor; carrasco; bando de saqueadores; exército invasor; feiticeiro renegado"),
    posseValiosa: sub("posse", "espada; armadura; anel; colar de pérolas; medalhão; amuleto; talismã; mapa; grimório; cofre; coroa; cetro; cálice; selo da família; sinete; estandarte; relicário; moeda antiga; bolsa de moedas; diadema; testamento; título de posse; escritura; lista de nomes; código cifrado; chave do cofre; sinete de ouro; manuscrito; contrato; cavalo; barco; quadro; tapeçaria; sabre"),
    fenomenoLongo: sub("fenomeno", "seca; inverno longo; fome; colheita perdida; guerra; enchente; peste; epidemia")
  });
  var PRAZOS = [{ texto: "", caps: null }, ...["antes do inverno", "antes da festa da colheita", "antes do casamento", "antes da lua cheia", "antes que a guerra chegue", "antes do fim do ano", "antes do julgamento", "antes que o navio parta", "antes da coroação", "antes que seja tarde", "em sete dias", "até o próximo verão", "antes que o segredo se espalhe", "antes da próxima tempestade", "antes que o dinheiro acabe"].map((t2, k) => ({ texto: t2, caps: [8, 15, 10, 4, 20, 25, 6, 5, 12, 3, 2, 30, 6, 7, 9][k] }))];

  // engine/src/catalogos/esquema.js
  var RX2 = /\{(?:(\w+):)?(\w+)\}/g;
  var BASE = (slot) => slot.replace(/\d+$/, "");
  function realizar2(gen, valores) {
    return gen.replace(RX2, (_, modo, slot) => {
      const x = valores[slot];
      if (!x) return slot;
      if (!modo || modo === "o") return sn(x, "o");
      if (["um", "de", "em", "a", "por", "nu", "seu"].includes(modo)) return sn(x, modo);
      return modo + " " + sn(x, "o");
    }).replace(/~(?:(\w+):)?([^|~]*)\|([^~]*)~/g, (_, slot, sg, pl) => (slot ? valores[slot] : Object.values(valores)[0])?.p ? pl : sg).replace(/\^(\w+):([^|^]*)\|([^^]*)\^/g, (_, slot, m, f) => valores[slot]?.g === "f" ? f : m).replace(/(^|\s)(por|de|em) (o|a|os|as)(?=\s)/g, (_, e, p, art) => e + CONTR[p][art]).replace(/\s+/g, " ").trim();
  }
  var CONTR = { por: { o: "pelo", a: "pela", os: "pelos", as: "pelas" }, de: { o: "do", a: "da", os: "dos", as: "das" }, em: { o: "no", a: "na", os: "nos", as: "nas" } };
  function criarCatalogo(nome, esquemas, { listas = VOCAB, extras = [] } = {}) {
    const prep = esquemas.map((e) => {
      const slots = [...new Set([...e.gen.matchAll(RX2)].map((m) => m[2]))];
      const fontes = slots.map((s) => {
        const l = listas[e.listas && e.listas[s] || BASE(s)];
        if (!l) throw new Error(`${nome}/${e.id}: lista "${s}" não existe`);
        return l;
      });
      let n = 1;
      for (const f of fontes) n *= f.length;
      for (const x of extras) n *= x.valores.length;
      return { ...e, slots, fontes, n };
    });
    const inicio = [];
    let total = 0;
    for (const p of prep) {
      inicio.push(total);
      total += p.n;
    }
    function item(i) {
      i = (Math.floor(i) % total + total) % total;
      let lo = 0, hi = prep.length - 1;
      while (lo < hi) {
        const mid = lo + hi + 1 >> 1;
        if (inicio[mid] <= i) lo = mid;
        else hi = mid - 1;
      }
      const e = prep[lo];
      let r = i - inicio[lo];
      const ext = {};
      for (const x of extras) {
        ext[x.nome] = x.valores[r % x.valores.length];
        r = Math.floor(r / x.valores.length);
      }
      const valores = {};
      const usados = /* @__PURE__ */ new Set();
      e.slots.forEach((s, k) => {
        const f = e.fontes[k];
        let j = r % f.length;
        r = Math.floor(r / f.length);
        let v2 = f[j];
        let guard = 0;
        while (usados.has(v2.w) && guard++ < f.length) v2 = f[++j % f.length];
        usados.add(v2.w);
        valores[s] = v2;
      });
      const texto = realizar2(e.gen, valores) + (ext.prazo?.texto ? " " + ext.prazo.texto : "");
      return { id: `${nome}:${i}`, catalogo: nome, esquema: e.id, generico: e.gen, texto, papeis: Object.fromEntries(Object.entries(valores).map(([k, v2]) => [k, v2.w])), valores, ...ext, ...e.meta };
    }
    const amostrar = (n, rnd = Math.random) => Array.from({ length: n }, () => item(Math.floor(rnd() * total)));
    function sortear2(filtro, rnd = Math.random, { uniforme = true } = {}) {
      const ok = prep.map((p, k) => [p, k]).filter(([p]) => !filtro || filtro(p.meta || {}, p));
      if (!ok.length) return null;
      if (uniforme) {
        const [p, k] = ok[Math.floor(rnd() * ok.length)];
        return item(inicio[k] + Math.floor(rnd() * p.n));
      }
      const soma3 = ok.reduce((s, [p]) => s + p.n, 0);
      let x = Math.floor(rnd() * soma3);
      for (const [p, k] of ok) {
        if (x < p.n) return item(inicio[k] + x);
        x -= p.n;
      }
      return null;
    }
    const esquemasDe = (filtro = () => true) => prep.filter((p) => filtro(p.meta || {}, p)).map((p) => ({ id: p.id, gen: p.gen, n: p.n, meta: p.meta }));
    function contar2(chave2) {
      const por = {};
      for (const p of prep) {
        const k = chave2 ? p.meta?.[chave2] ?? "—" : p.id;
        por[k] = (por[k] || 0) + p.n;
      }
      return { total, genericos: prep.length, por };
    }
    return { nome, total, item, amostrar, sortear: sortear2, esquemasDe, contar: contar2, genericos: prep.length };
  }

  // engine/src/motivos.js
  var DESEJOS = {
    poder: { nome: "poder", camada: "estima", passos: ["ganhar influência", "tomar decisões pelos outros", "controlar quem atrapalha"] },
    independencia: { nome: "independência", camada: "realizacao", passos: ["decidir sozinho", "quebrar uma regra imposta", "sair de baixo de quem manda"] },
    curiosidade: { nome: "curiosidade", camada: "realizacao", passos: ["investigar o que não entende", "perguntar a quem sabe", "testar uma ideia"] },
    aceitacao: { nome: "aceitação", camada: "pertencimento", passos: ["ser aprovado", "evitar a crítica", "agradar quem importa"] },
    ordem: { nome: "ordem", camada: "seguranca", passos: ["seguir a regra", "manter as coisas no lugar", "planejar antes de agir"] },
    poupanca: { nome: "poupar e juntar", camada: "seguranca", passos: ["juntar recursos", "cobrar o que é devido", "não desperdiçar"] },
    honra: { nome: "honra", camada: "estima", passos: ["cumprir a palavra", "defender o nome", "pagar uma dívida"] },
    idealismo: { nome: "idealismo", camada: "realizacao", passos: ["mudar o que é injusto", "convencer os outros", "sacrificar-se por uma causa"] },
    contato: { nome: "contato social", camada: "pertencimento", passos: ["fazer amigos", "passar tempo junto", "não ficar sozinho"] },
    familia: { nome: "família", camada: "pertencimento", passos: ["proteger os seus", "cuidar de quem depende dele", "reunir quem se separou"] },
    status: { nome: "status", camada: "estima", passos: ["ser reconhecido", "subir de posição", "mostrar o que vale"] },
    vinganca: { nome: "vingança", camada: "estima", passos: ["descobrir quem fez", "encontrar", "confrontar", "fazer pagar"] },
    romance: { nome: "romance", camada: "pertencimento", passos: ["aproximar-se", "declarar-se", "ficar junto"] },
    comer: { nome: "comer", camada: "sobrevivencia", passos: ["conseguir comida", "dividir a mesa"] },
    exercicio: { nome: "exercício físico", camada: "sobrevivencia", passos: ["treinar o corpo", "superar o próprio limite"] },
    tranquilidade: { nome: "tranquilidade", camada: "seguranca", passos: ["evitar o perigo", "fugir do conflito", "achar um lugar seguro"] }
  };
  var DO_TRACO = {
    debochado: { d: { independencia: 3, curiosidade: 1 }, p: { liberdade: 6, tradicao: -3 } },
    curioso: { d: { curiosidade: 4 } },
    curiosa: { d: { curiosidade: 4 } },
    protetor: { d: { familia: 3 }, p: { lealdade: 6, cuidado: 5 } },
    protetora: { d: { familia: 3 }, p: { lealdade: 6, cuidado: 5 } },
    severo: { d: { ordem: 3, honra: 2 }, p: { disciplina: 8 } },
    severa: { d: { ordem: 3, honra: 2 }, p: { disciplina: 8 } },
    justo: { d: { honra: 3 }, p: { justica: 8 } },
    justa: { d: { honra: 3 }, p: { justica: 8 } },
    calmo: { d: { tranquilidade: 3 } },
    calma: { d: { tranquilidade: 3 } },
    ironico: { d: { curiosidade: 1 }, p: { franqueza: 6 } },
    ironica: { d: { curiosidade: 1 }, p: { franqueza: 6 } },
    serio: { d: { honra: 2, ordem: 1 } },
    seria: { d: { honra: 2, ordem: 1 } },
    leal: { d: { familia: 3 }, p: { lealdade: 8 } },
    manipulador: { d: { poder: 3, contato: 2 }, p: { verdade: -4 } },
    manipuladora: { d: { poder: 3, contato: 2 }, p: { verdade: -4 } },
    frio: { d: { independencia: 2, poupanca: 2 }, p: { piedade: -3 } },
    fria: { d: { independencia: 2, poupanca: 2 }, p: { piedade: -3 } },
    arrogante: { d: { status: 3, poder: 2 } },
    orgulhoso: { d: { honra: 3, status: 2 } },
    orgulhosa: { d: { honra: 3, status: 2 } },
    ambicioso: { d: { poder: 3, status: 3 } },
    ambiciosa: { d: { poder: 3, status: 3 } },
    tradicional: { d: { ordem: 3 }, p: { tradicao: 8, obediencia: 6 } },
    autoritario: { d: { poder: 3, ordem: 3 }, p: { obediencia: 7 } },
    autoritaria: { d: { poder: 3, ordem: 3 }, p: { obediencia: 7 } },
    gentil: { d: { contato: 3 }, p: { cuidado: 7 } },
    bondoso: { d: { contato: 2 }, p: { cuidado: 7 } },
    bondosa: { d: { contato: 2 }, p: { cuidado: 7 } },
    impulsivo: { d: { exercicio: 2 } },
    impulsiva: { d: { exercicio: 2 } },
    corajoso: { d: { honra: 2, exercicio: 2 } },
    corajosa: { d: { honra: 2, exercicio: 2 } },
    mercenario: { d: { poupanca: 4, independencia: 2 }, p: { contrato: 7 } },
    mercenaria: { d: { poupanca: 4, independencia: 2 }, p: { contrato: 7 } },
    pragmatico: { d: { poupanca: 2, independencia: 1 }, p: { contrato: 6 } },
    pragmatica: { d: { poupanca: 2, independencia: 1 }, p: { contrato: 6 } },
    desconfiado: { d: { independencia: 2, ordem: 1 }, p: { franqueza: -2 } },
    desconfiada: { d: { independencia: 2, ordem: 1 }, p: { franqueza: -2 } },
    honesto: { p: { verdade: 8 } },
    honesta: { p: { verdade: 8 } },
    idealista: { d: { idealismo: 4 }, p: { justica: 6 } },
    solitario: { d: { independencia: 3 } },
    solitaria: { d: { independencia: 3 } }
  };
  var DA_META = [
    [/proteg|irm[ãa]|salvar|defender/, { familia: 4, contato: 1 }, "proteger"],
    [/form|ensin|treinar (os|as|alunos|aprendizes)/, { ordem: 3, idealismo: 3, familia: 2 }, "formar"],
    [/cur|tratar|feridos/, { contato: 2, curiosidade: 2 }, "curar"],
    [/mudar o mundo|mudar a|revolu|novo mundo/, { idealismo: 5, poder: 2 }, "mundo"],
    [/cl[aã]\b|clã|família acima|linhagem|casa\b/, { ordem: 4, poder: 3 }, "cla"],
    [/provar|mostrar que vale|valer alguma/, { honra: 3, status: 3 }, "provar"],
    [/dinheiro|contrato|pagamento|recompensa|lucro/, { poupanca: 4 }, "provar"],
    [/forte|poder|vencer/, { exercicio: 3, poder: 2 }, "forte"],
    [/esconder|fundar|livre|liberdade|fugir/, { independencia: 4 }, "livre"],
    [/atrair|recrutar|convencer|lado/, { contato: 3, poder: 2 }, "recrutar"],
    [/controlar|mandar|governar|herdeiro/, { poder: 3, ordem: 3, status: 2 }, "cla"],
    [/apagar|rastros|segredo|esconder o que/, { poder: 2, tranquilidade: 1 }, "cla"],
    [/entender|descobrir|saber|investigar/, { curiosidade: 4 }, "entender"]
  ];
  var SER_TEXTO = { proteger: "proteger quem ama", formar: "deixar quem ensinou pronto para viver sem ele", curar: "não deixar ninguém morrer por falta de cuidado", mundo: "ver o mundo mudar do jeito que acredita", cla: "manter a própria casa acima de qualquer pessoa", provar: "provar que vale alguma coisa", forte: "ser forte o bastante para não depender de ninguém", livre: "ser livre", recrutar: "ter gente do seu lado", entender: "entender como as coisas são de verdade" };
  var DO_PAPEL = {
    protagonista: { arco: "positivo", opcoes: [["perdeu cedo quem cuidava dele", "é mais seguro não precisar de ninguém", "aprender a confiar em alguém de novo"], ["cresceu ouvindo que não daria em nada", "só vale o que se conquista sozinho", "aceitar que precisa dos outros"]] },
    mentor: { arco: "plano", opcoes: [["viu aprendizes caírem cedo demais", "só a dureza mantém alguém vivo", "confiar no que ensinou"], ["falhou com quem mais dependia dele", "não pode errar de novo", "perdoar o próprio erro"]] },
    aliado: { arco: "positivo", opcoes: [["aprendeu cedo que não dá para salvar todo mundo", "se não se apegar, não dói", "deixar alguém chegar perto"], ["ficou sozinho com um peso grande demais", "tem que dar conta de tudo sem ajuda", "aceitar ajuda"]] },
    antagonista: { arco: "negativo", opcoes: [["carregou sozinho o peso de proteger quem o desprezava", "os fracos não merecem proteção", "ver valor em quem não tem poder"], ["nunca teve o lugar que achava merecer", "só o poder garante respeito", "deixar de se medir pelo que tem"]] },
    autoridade: { arco: "negativo", opcoes: [["viu a ordem quase desabar por causa de um rebelde", "a ordem vale mais que as pessoas", "aceitar que as coisas mudam"]] }
  };
  var semAcento3 = (s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  var hashNome = (s) => {
    let h2 = 7;
    for (const ch of String(s || "")) h2 = h2 * 31 + ch.charCodeAt(0) >>> 0;
    return h2;
  };
  function gerarPerfil(p = {}) {
    const desejos = {};
    const padroes = {};
    const ser = {};
    const serDaMeta = {};
    const soma3 = (o, k, v2) => {
      o[k] = Math.max(-10, Math.min(10, (o[k] ?? (o === desejos ? 3 : 0)) + v2));
    };
    for (const t2 of p.tracos || []) {
      const x = DO_TRACO[semAcento3(t2)];
      if (!x) continue;
      for (const [k, v2] of Object.entries(x.d || {})) soma3(desejos, k, v2);
      for (const [k, v2] of Object.entries(x.p || {})) padroes[k] = Math.max(padroes[k] ?? -10, v2);
    }
    for (const m of p.metas || []) {
      const t2 = semAcento3(m);
      const r = DA_META.find(([re2]) => re2.test(t2));
      if (r) {
        for (const [k, v2] of Object.entries(r[1])) soma3(desejos, k, v2);
        if (!ser[r[2]]) ser[r[2]] = SER_TEXTO[r[2]] || "viver para " + m;
        serDaMeta[m] = r[2];
      } else {
        const k = t2.split(/\s+/).slice(0, 2).join("_").replace(/[^a-z_]/g, "");
        if (k && !ser[k]) ser[k] = "viver para " + m;
        if (k) serDaMeta[m] = k;
      }
    }
    if (p.papel === "mentor") padroes.disciplina = Math.max(padroes.disciplina ?? 0, 6);
    if (!Object.keys(desejos).length) desejos.contato = 5;
    const mandar = (p.metas || []).some((m) => /controlar|mandar|governar/.test(semAcento3(m)));
    const papel = DO_PAPEL[p.papel] || (/antag/.test(p.papel || "") ? DO_PAPEL.antagonista : mandar ? DO_PAPEL.autoridade : DO_PAPEL.aliado);
    const [ferida, mentira, necessidade] = papel.opcoes[hashNome(p.nome || p.id) % papel.opcoes.length];
    if (!Object.keys(ser).length) ser.viver = "viver do jeito que acha certo";
    return { desejos, padroes, gostos: {}, ser, serDaMeta, ferida, mentira, necessidade, arco: papel.arco, gerado: true };
  }
  function perfisDoElenco(P5, pacote = null) {
    const out = {};
    const doPacote = pacote?.perfis || {};
    const fichas = Object.fromEntries((pacote?.personagens || []).map((x) => [x.id, x]));
    const declarou = !!pacote?.perfis;
    for (const [id, p] of Object.entries(P5 || {})) {
      const f = doPacote[id] || fichas[id]?.perfil || p.perfil || (declarou ? null : gerarPerfil({ ...fichas[id], ...p, papel: p.papel || fichas[id]?.papel }));
      if (f) out[id] = f;
    }
    return out;
  }
  var SERVE = {
    dom: ["forte", ["exercicio", "independencia", "status"]],
    toji: ["livre", ["tranquilidade", "independencia"]],
    mandante: ["livre", ["curiosidade", "independencia"]],
    expor: ["livre", ["independencia", "honra"]],
    liberdade: ["livre", ["independencia"]],
    aliado: ["proteger", ["contato", "familia"]],
    mentor: ["proteger", ["familia", "idealismo"]],
    preparo: ["proteger", ["familia"]],
    confiar: ["proteger", ["contato", "familia"]],
    maldicoes: ["proteger", ["familia", "honra"]],
    conterGeto: ["proteger", ["idealismo", "familia"]],
    getoOposto: ["proteger", ["idealismo"]],
    fenda: ["livre", ["curiosidade"]],
    atravessar: ["livre", ["curiosidade", "independencia"]],
    imperio: ["livre", ["idealismo", "independencia", "familia"]],
    imperio2: ["livre", ["idealismo"]],
    contrato: ["provar", ["poupanca"]],
    controlarHerdeiro: ["cla", ["poder", "ordem"]],
    recrutar: ["mundo", ["idealismo", "contato"]],
    provar: ["mundo", ["idealismo", "poder"]]
  };
  var serveDe = (chave2) => {
    if (!chave2) return null;
    for (const [k, v2] of Object.entries(SERVE)) if (chave2 === k || chave2.startsWith(k)) return v2;
    return null;
  };
  var SER_DO_DESEJO_G = { familia: "proteger", contato: "proteger", romance: "proteger", aceitacao: "proteger", ordem: "proteger", comer: "proteger", tranquilidade: "proteger", independencia: "livre", curiosidade: "livre", vinganca: "livre", idealismo: "livre", poupanca: "livre", poder: "forte", status: "forte", exercicio: "forte", honra: "forte" };
  function criarMotivos(P5, rnd, esc, buscar = () => null, perfis = perfisDoElenco(P5)) {
    const crenca = {};
    const extras = {};
    for (const id of Object.keys(perfis)) crenca[id] = 8;
    const perfil = (id) => perfis[id] || extras[id] || null;
    const registrarPerfil = (id, p) => {
      extras[id] = p;
      crenca[id] = 8;
    };
    const importancia = (id, desejos) => {
      const p = perfil(id);
      if (!p || !desejos?.length) return 0.5;
      return Math.max(...desejos.map((d2) => (p.desejos[d2] || 3) / 10));
    };
    function cadeia(g) {
      const niveis = [];
      let x = g, guard = 0;
      while (x && guard++ < 6) {
        niveis.push({ nivel: x.escala === "curto" ? "cena" : x.escala === "medio" ? "arco" : "projeto", descricao: x.descricao, chave: x.chave, desejo: x.desejo });
        x = typeof x.pai === "string" ? buscar(x.pai) : x.pai;
      }
      const topo2 = niveis[niveis.length - 1];
      const comDesejo = niveis.find((n) => n.desejo);
      const sv2 = serveDe(topo2?.chave) || serveDe(g?.chave) || (comDesejo ? [(g?.dono || "G") === "G" ? SER_DO_DESEJO_G[comDesejo.desejo] || "livre" : "principal", [comDesejo.desejo]] : null);
      const dono2 = g?.dono || "G";
      const p = perfil(dono2);
      if (sv2 && p?.ser?.[sv2[0]]) niveis.push({ nivel: "ser", descricao: p.ser[sv2[0]], chave: "ser:" + sv2[0], desejos: sv2[1] });
      return niveis;
    }
    const serDe = (g) => {
      const c2 = cadeia(g);
      const s = c2.find((n) => n.nivel === "ser");
      return s || null;
    };
    function pesoDe(g) {
      const s = serDe(g);
      const base = s ? importancia(g.dono || "G", s.desejos) : 0.5;
      const altura = { curto: 0.6, medio: 0.8, longo: 1 }[g.escala] || 0.6;
      return +(base * 0.6 + altura * 0.4).toFixed(2);
    }
    function dilema(abertos) {
      const porSer = /* @__PURE__ */ new Map();
      for (const g of abertos) {
        const s = serDe(g);
        if (s && !porSer.has(s.chave)) porSer.set(s.chave, { s, g });
      }
      const L3 = [...porSer.values()];
      if (L3.length < 2) return null;
      const [a, b] = [L3[0], L3[1 + Math.floor(rnd() * (L3.length - 1))]];
      const pa = pesoDe(a.g), pb = pesoDe(b.g);
      const venc = pa >= pb ? a : b;
      return { texto: esc([
        `A vontade de ${a.s.descricao} puxava para um lado; a de ${b.s.descricao}, para o outro.`,
        `Não dava para ${a.g.descricao} e ${b.g.descricao} ao mesmo tempo, e ele sabia disso.`
      ], "dilema"), escolha: venc.g, perde: venc === a ? b.g : a.g };
    }
    function crencaMuda(id, d2) {
      if (crenca[id] == null) return null;
      crenca[id] = Math.max(0, Math.min(10, crenca[id] + d2));
      return crenca[id];
    }
    function escolhaPelaCrenca(id, S) {
      const p = perfil(id);
      if (!p) return null;
      const f = crenca[id];
      if (f >= 6) return esc([`${S} recusou a ajuda antes mesmo de pensar: ${p.mentira}, e ele vivia por isso.`, `Era mais fácil fazer sozinho. Sempre tinha sido — ${p.mentira}.`, `${S} quase pediu ajuda; a velha certeza de que ${p.mentira} falou mais alto.`], "crencaF");
      if (f >= 3) return esc([`${S} hesitou antes de aceitar a ajuda; a velha certeza de que ${p.mentira} já não soava tão firme.`, `Pela primeira vez, ${S} considerou que talvez estivesse errado sobre isso de que ${p.mentira}.`], "crencaM");
      return esc([`${S} aceitou a ajuda sem pensar duas vezes, e só depois percebeu o quanto isso era novo.`, `Já não lembrava direito por que tinha achado, um dia, que ${p.mentira}.`], "crencaB");
    }
    function revelacao(id, S) {
      const p = perfil(id);
      if (!p) return null;
      return `${S} entendeu, de repente e sem drama, que estava errado havia muito tempo: não era verdade que ${p.mentira}. ${p.ferida.charAt(0).toUpperCase() + p.ferida.slice(1)}, mas aquilo tinha ficado na outra vida.`;
    }
    function lerFerida(o, S, nomeO) {
      const p = perfil(o);
      if (!p) return null;
      return esc([`${S} desconfiou que ${nomeO} acreditava, lá no fundo, que ${p.mentira}.`, `Havia alguma coisa em ${nomeO} que ${S} começava a entender: ${p.ferida}.`], "lerF");
    }
    const resumo = () => ({ perfis: Object.fromEntries(Object.entries(perfis).map(([k, p]) => [k, { desejos: p.desejos, ser: Object.values(p.ser), padroes: p.padroes, ferida: p.ferida, mentira: p.mentira, necessidade: p.necessidade, arco: p.arco, crencaFinal: crenca[k] }])) });
    return exporEstado({ registrarPerfil, perfil, cadeia, serDe, pesoDe, dilema, crencaMuda, crenca: (id) => crenca[id], escolhaPelaCrenca, revelacao, lerFerida, resumo }, { crenca, extras }, {});
  }

  // engine/src/catalogos/index.js
  var M = (desejo, orientacao, tipo, dominio, plano, sucesso, fracasso, opostos2, lista5) => lista5.map(([gen, alvo], k) => ({ id: `${desejo}.${orientacao}.${k}`, gen, meta: { desejo, camada: DESEJOS[desejo]?.camada, orientacao, tipo, dominio, plano: Array.isArray(plano) ? plano[k] : plano, sucesso, fracasso, opostos: opostos2, alvo } }));
  var MOTIVOS2 = [
    ...M("familia", "aproximar", "realizacao", "família", ["recuperar", "descobrir", "cumprir", "reunir", "reconciliar", "salvar"], "alegria", "tristeza", ["independencia", "poder"], [
      ["recuperar {posse} {de:parente}", "{posse} {de:parente}"],
      ["descobrir o paradeiro {de:parente}", "o paradeiro {de:parente}"],
      ["cumprir a última vontade {de:parente}", "a última vontade {de:parente}"],
      ["reunir a família {em:lugarGrande}", "a família"],
      ["fazer as pazes {com:parente}", "{parente}"],
      ["salvar {parente} {de:fenomeno}", "{parente}"]
    ]),
    ...M("familia", "manter", "preservacao", "família", ["proteger", "proteger", "pagar", "proteger"], "alivio", "medo", ["independencia"], [
      ["proteger {parente} {de:ameaca}", "{parente}"],
      ["manter {bemFamilia} nas mãos da família", "{bemFamilia}"],
      ["pagar a dívida {de:parente}", "a dívida {de:parente}"],
      ["manter {parente} longe {de:ameaca}", "{parente}"]
    ]),
    ...M("vinganca", "aproximar", "realizacao", "justiça pessoal", ["vingar", "vingar", "descobrir", "recuperar", "expor", "vingar"], "alivio", "raiva", ["tranquilidade", "aceitacao"], [
      ["vingar a morte {de:parente}", "a morte {de:parente}"],
      ["fazer {ameacaHumana} pagar pelo que fez {a:parente}", "{ameacaHumana}"],
      ["descobrir quem incendiou {lugar}", "o incêndio {de:lugar}"],
      ["recuperar {bemFamilia} que {grupo} ~grupo:tomou|tomaram~ {de:parente}", "{bemFamilia}"],
      ["expor {pessoa} que traiu {parente}", "{pessoa}"],
      ["punir {grupo} pela traição {de:laco}", "{grupo}"]
    ]),
    ...M("poder", "aproximar", "realizacao", "poder", ["conquistar", "derrubar", "conquistar", "conquistar"], "orgulho", "frustracao", ["tranquilidade", "idealismo"], [
      ["tomar o controle {de:grupo}", "o controle {de:grupo}"],
      ["derrubar {pessoaPoder} {de:lugarGrande}", "{pessoaPoder}"],
      ["conquistar {bemPoder} {em:grupo}", "{bemPoder}"],
      ["governar {lugarGrande}", "{lugarGrande}"]
    ]),
    ...M("poder", "manter", "preservacao", "poder", ["defender", "proteger"], "orgulho", "medo", ["idealismo"], [
      ["impedir que {grupo} tome {lugarGrande}", "{lugarGrande}"],
      ["manter {bemPoder} contra a ambição {de:grupo}", "{bemPoder}"]
    ]),
    ...M("independencia", "evitar", "delta", "liberdade", ["fugir", "fugir", "pagar", "recuperar", "fugir"], "alivio", "frustracao", ["familia", "ordem", "aceitacao"], [
      ["sair de baixo das ordens {de:grupo}", "a liberdade"],
      ["deixar {lugar} para sempre", "{lugar}"],
      ["pagar a dívida {com:pessoa} e ficar livre", "a dívida"],
      ["recuperar {bemPessoal}", "{bemPessoal}"],
      ["fugir {de:grupo}", "a fuga"]
    ]),
    ...M("curiosidade", "aproximar", "realizacao", "saber", ["descobrir", "descobrir", "decifrar", "descobrir", "aprender", "descobrir"], "alegria", "frustracao", ["tranquilidade", "ordem"], [
      ["descobrir a verdadeira origem {de:posse}", "a origem {de:posse}"],
      ["descobrir o que aconteceu {em:lugar}", "o que aconteceu {em:lugar}"],
      ["decifrar {escrita}", "{escrita}"],
      ["encontrar a entrada secreta {de:lugarGuarda}", "a entrada secreta {de:lugarGuarda}"],
      ["aprender o ofício {de:pessoa}", "o ofício {de:pessoa}"],
      ["entender a fraqueza {de:ameaca}", "a fraqueza {de:ameaca}"]
    ]),
    ...M("aceitacao", "aproximar", "realizacao", "pertencimento", ["convencer", "convencer", "superar", "convencer"], "alegria", "vergonha", ["independencia"], [
      ["ser aceito {por:grupo}", "{grupo}"],
      ["conquistar o respeito {de:laco}", "o respeito {de:laco}"],
      ["provar o próprio valor diante {de:grupo}", "o próprio valor"],
      ["ganhar a bênção {de:parente}", "a bênção {de:parente}"]
    ]),
    ...M("ordem", "manter", "preservacao", "comunidade", ["defender", "defender", "reconstruir", "defender"], "alivio", "frustracao", ["independencia", "vinganca"], [
      ["restaurar a paz {em:lugarGrande}", "a paz {em:lugarGrande}"],
      ["fazer valer a lei {em:lugarGrande}", "a lei"],
      ["reconstruir {lugar}", "{lugar}"],
      ["organizar a defesa {de:lugarGrande} contra {ameaca}", "{lugarGrande}"]
    ]),
    ...M("poupanca", "manter", "instrumental", "dinheiro", ["pagar", "conseguir", "proteger", "pagar"], "alivio", "medo", ["honra", "idealismo"], [
      ["pagar a dívida {de:parente}", "a dívida {de:parente}"],
      ["juntar dinheiro para comprar {posse}", "{posse}"],
      ["salvar {bemFamilia} da ruína", "{bemFamilia}"],
      ["cobrar o que {pessoa} devia", "a dívida {de:pessoa}"]
    ]),
    ...M("honra", "aproximar", "realizacao", "honra", ["cumprir", "expor", "cumprir", "superar"], "orgulho", "vergonha", ["poupanca", "tranquilidade"], [
      ["cumprir a promessa feita {a:parente}", "a promessa feita {a:parente}"],
      ["limpar o nome {de:parente}", "o nome {de:parente}"],
      ["devolver {posse} {a:pessoa}", "{posse}"],
      ["vencer {laco} num duelo justo", "{laco}"]
    ]),
    ...M("idealismo", "aproximar", "delta", "justiça", ["derrubar", "derrubar", "defender", "convencer", "salvar"], "orgulho", "raiva", ["poder", "poupanca"], [
      ["libertar {lugarGrande} {de:pessoaPoder}", "{lugarGrande}"],
      ["acabar com a injustiça {de:grupo}", "a injustiça {de:grupo}"],
      ["proteger os mais fracos {de:lugarGrande}", "os mais fracos"],
      ["mudar as regras {de:grupo}", "as regras {de:grupo}"],
      ["salvar {lugarGrande} {de:fenomeno}", "{lugarGrande}"]
    ]),
    ...M("contato", "aproximar", "prazer", "amizade", ["reconciliar", "reunir", "proteger", "convencer"], "alegria", "tristeza", ["independencia"], [
      ["fazer as pazes {com:laco}", "{laco}"],
      ["reencontrar {laco}", "{laco}"],
      ["ficar ao lado {de:laco} até o fim", "{laco}"],
      ["conquistar a amizade {de:pessoa}", "a amizade {de:pessoa}"]
    ]),
    ...M("status", "aproximar", "realizacao", "reconhecimento", ["superar", "conquistar", "superar", "superar"], "orgulho", "vergonha", ["tranquilidade"], [
      ["vencer o torneio {de:lugarGrande}", "o torneio {de:lugarGrande}"],
      ["ganhar {bemPoder}", "{bemPoder}"],
      ["superar {laco}", "{laco}"],
      ["ter o nome lembrado {em:lugarGrande}", "o próprio nome"]
    ]),
    ...M("romance", "aproximar", "prazer", "amor", ["convencer", "convencer", "proteger", "reunir"], "alegria", "tristeza", ["independencia", "honra"], [
      ["conquistar o coração {de:pessoaRomance}", "o coração {de:pessoaRomance}"],
      ["casar {com:pessoaRomance}", "{pessoaRomance}"],
      ["proteger {pessoaRomance} {de:ameaca}", "{pessoaRomance}"],
      ["reencontrar {pessoaRomance} {em:lugar}", "{pessoaRomance}"]
    ]),
    ...M("comer", "manter", "satisfacao", "sobrevivência", ["conseguir", "proteger"], "alivio", "medo", ["status"], [
      ["conseguir comida para {lugarGrande} durante {fenomenoLongo}", "comida para {lugarGrande}"],
      ["salvar a colheita {de:fenomeno}", "a colheita"]
    ]),
    ...M("exercicio", "aproximar", "realizacao", "corpo", ["superar", "atravessar", "superar"], "orgulho", "frustracao", ["tranquilidade"], [
      ["vencer {pessoa} numa prova de força", "{pessoa}"],
      ["atravessar {lugarDificil} a pé", "{lugarDificil}"],
      ["treinar até superar {laco}", "{laco}"]
    ]),
    ...M("tranquilidade", "evitar", "crise", "segurança", ["fugir", "esconder", "fugir", "convencer", "proteger"], "alivio", "medo", ["vinganca", "status", "poder"], [
      ["fugir {de:ameaca}", "{ameaca}"],
      ["esconder {parente} {de:grupo}", "{parente}"],
      ["encontrar um lugar seguro longe {de:ameaca}", "um lugar seguro"],
      ["evitar a guerra entre {grupo} e {grupo2}", "a paz"],
      ["manter {lugar} longe {de:fenomeno}", "{lugar}"]
    ])
  ];
  var P2 = (nome, passos) => ({ nome, passos: passos.map(([op2, x]) => ({ op: op2, x })) });
  var PLANOS = {
    recuperar: [
      P2("investigar e tomar de volta", [["descobrir", "descobrir onde estava {A}"], ["deslocar", "chegar até {L}"], ["obter", "pegar {A} sem ser visto"], ["enfrentar", "escapar de quem guardava {A}"]]),
      P2("negociar", [["descobrir", "achar quem tinha {A}"], ["negociar", "oferecer uma troca justa por {A}"], ["convencer", "convencer {P} a cumprir o trato"]]),
      P2("desafiar o dono atual", [["preparar", "se preparar para disputar {A}"], ["enfrentar", "desafiar quem estava com {A}"], ["obter", "levar {A} de volta para casa"]])
    ],
    proteger: [
      P2("vigiar", [["preparar", "reforçar a guarda em volta de {A}"], ["descobrir", "descobrir de onde viria o perigo"], ["enfrentar", "enfrentar a primeira ameaça a {A}"]]),
      P2("esconder", [["esconder", "tirar {A} de vista"], ["deslocar", "levar {A} para {L}"], ["convencer", "convencer {P} a guardar o segredo"]]),
      P2("juntar defensores", [["reunir", "reunir gente disposta a defender {A}"], ["preparar", "treinar os voluntários"], ["enfrentar", "resistir ao primeiro ataque"]])
    ],
    descobrir: [
      P2("investigar", [["descobrir", "juntar as primeiras pistas sobre {A}"], ["convencer", "fazer {P} contar o que sabia"], ["descobrir", "ligar as pistas"], ["revelar", "confirmar a verdade sobre {A}"]]),
      P2("buscar a fonte", [["deslocar", "ir até {L}, onde havia registros"], ["obter", "conseguir acesso aos registros"], ["descobrir", "ler o que ninguém tinha lido sobre {A}"]])
    ],
    vingar: [
      P2("caçar o culpado", [["descobrir", "descobrir quem estava por trás de {A}"], ["deslocar", "seguir o rastro até {L}"], ["preparar", "se preparar para o confronto"], ["enfrentar", "confrontar o culpado"]]),
      P2("justiça em público", [["descobrir", "juntar provas sobre {A}"], ["convencer", "convencer {P} a testemunhar"], ["revelar", "expor o culpado diante de todos"]])
    ],
    conquistar: [
      P2("merecer", [["preparar", "provar que merecia {A}"], ["convencer", "ganhar o apoio de {P}"], ["revelar", "reivindicar {A} em público"]]),
      P2("disputar", [["descobrir", "conhecer os rivais na disputa por {A}"], ["enfrentar", "vencer o rival mais forte"], ["negociar", "firmar alianças para garantir {A}"]])
    ],
    fugir: [P2("escapar", [["preparar", "planejar a saída em segredo"], ["obter", "conseguir o necessário para partir"], ["deslocar", "partir de noite, sem olhar para trás"], ["esconder", "apagar o próprio rastro"]])],
    convencer: [
      P2("ganhar a confiança", [["convencer", "puxar conversa sem pressa"], ["cuidar", "ajudar quando ninguém pedia"], ["revelar", "dizer o que sentia de verdade"]]),
      P2("mostrar com fatos", [["preparar", "fazer algo que provasse o próprio valor"], ["revelar", "mostrar o resultado a quem importava"], ["convencer", "pedir, enfim, o que queria"]])
    ],
    salvar: [
      P2("curar", [["descobrir", "descobrir o que podia salvar {A}"], ["deslocar", "buscar o remédio em {L}"], ["cuidar", "cuidar até o perigo passar"]]),
      P2("resgatar", [["descobrir", "descobrir onde {A} corria perigo"], ["deslocar", "chegar a tempo"], ["enfrentar", "tirar {A} do perigo"]])
    ],
    reconciliar: [P2("conversa franca", [["convencer", "procurar o outro depois de muito tempo"], ["revelar", "admitir o próprio erro"], ["negociar", "aceitar as condições para recomeçar"]])],
    derrubar: [P2("reunir a oposição", [["descobrir", "descobrir os segredos de {A}"], ["reunir", "reunir quem também queria a queda"], ["revelar", "expor {A} diante do povo"], ["enfrentar", "resistir à reação"]])],
    defender: [
      P2("defesa", [["reunir", "reunir os moradores"], ["preparar", "erguer defesas para {A}"], ["enfrentar", "resistir ao ataque"]]),
      P2("acordo", [["descobrir", "descobrir o que o outro lado queria"], ["negociar", "propor um acordo"], ["convencer", "fazer todos aceitarem os termos"]])
    ],
    pagar: [
      P2("trabalho", [["preparar", "aceitar trabalho de qualquer tipo"], ["obter", "juntar o valor aos poucos"], ["negociar", "quitar {A} e pedir o recibo"]]),
      P2("novo acordo", [["convencer", "pedir mais prazo a {P}"], ["negociar", "oferecer outra forma de pagar {A}"]])
    ],
    cumprir: [P2("promessa", [["preparar", "lembrar exatamente o que tinha prometido"], ["deslocar", "ir até onde a promessa levava"], ["decidir", "cumprir {A} mesmo quando custava caro"]])],
    superar: [P2("treino", [["preparar", "treinar todos os dias"], ["enfrentar", "testar a si mesmo contra {A}"], ["preparar", "corrigir o que tinha falhado"]])],
    reunir: [P2("reunir", [["descobrir", "descobrir onde cada um estava"], ["deslocar", "viajar atrás deles"], ["convencer", "convencer cada um a voltar"]])],
    esconder: [P2("sumir", [["esconder", "mudar de lugar sem avisar ninguém"], ["convencer", "inventar uma história que convencesse"], ["esconder", "manter a mentira de pé"]])],
    decifrar: [P2("decifrar", [["descobrir", "estudar {A} linha por linha"], ["deslocar", "procurar em {L} quem entendesse aquela escrita"], ["descobrir", "achar a chave que faltava"]])],
    expor: [P2("provas", [["descobrir", "juntar provas contra {A}"], ["esconder", "guardar as provas em lugar seguro"], ["revelar", "mostrar a verdade a quem importava"]])],
    aprender: [P2("aprendiz", [["convencer", "pedir para ser aceito como aprendiz"], ["preparar", "aprender o básico com paciência"], ["preparar", "fazer o primeiro trabalho sozinho"]])],
    reconstruir: [P2("obra", [["reunir", "juntar ajuda e material"], ["preparar", "erguer de novo {A}"], ["negociar", "convencer os vizinhos a voltar"]])],
    atravessar: [P2("travessia", [["preparar", "preparar a travessia"], ["deslocar", "atravessar {A}"], ["enfrentar", "sobreviver ao pior trecho"]])],
    conseguir: [P2("buscar", [["descobrir", "descobrir onde ainda havia o que faltava"], ["negociar", "trocar o que tinha pelo necessário"], ["deslocar", "trazer tudo de volta em segurança"]])]
  };
  var CENA_DA_OPERACAO = { descobrir: "investigacao", deslocar: "viagem", obter: "segredo", convencer: "conversa", negociar: "alianca", enfrentar: "luta", preparar: "treino", esconder: "segredo", revelar: "politica", cuidar: "cura", reunir: "alianca", decidir: "decisao" };
  var OPERACOES = Object.keys(CENA_DA_OPERACAO);
  var O = (classe, forca, vencer, gen) => ({ id: `${classe}.${gen.slice(0, 18)}`, gen, meta: { classe, ativo: classe.startsWith("A"), forca, vencer } });
  var OBSTACULOS = [
    O("P1", 2, ["contornar", "superar"], "o caminho até {lugar} estava bloqueado por {um:fenomeno}"),
    O("P1", 3, ["superar", "aceitar"], "{lugar} ficava do outro lado {de:lugarDificil}"),
    O("P1", 2, ["contornar", "superar"], "a entrada {de:lugarGuarda} estava trancada por dentro"),
    O("P1", 2, ["contornar", "aceitar"], "{um:fenomeno} fechou as estradas que levavam {a:lugarGrande}"),
    O("P2", 2, ["contornar", "aceitar"], "faltava dinheiro para pagar {a:pessoa}"),
    O("P2", 2, ["contornar", "superar"], "era preciso {um:posse}, e não havia nenhum à mão"),
    O("P2", 1, ["contornar", "aceitar"], "ninguém {em:lugarGrande} ajudava sem receber antes"),
    O("P2", 3, ["superar", "aceitar"], "o tempo era curto: {fenomeno} chegaria antes"),
    O("P3", 3, ["contornar", "superar"], "a lei {de:grupo} proibia entrar {em:lugarGuarda}"),
    O("P3", 2, ["contornar", "aceitar"], "a tradição dizia que só {pessoaPoder} podia decidir aquilo"),
    O("P3", 2, ["superar", "aceitar"], "um juramento antigo {a:grupo} impedia o passo seguinte"),
    O("P4", 2, ["superar", "aceitar"], "o medo {de:ameaca} voltava toda noite"),
    O("P4", 2, ["superar", "aceitar"], "a culpa pelo que tinha acontecido {em:lugar} ainda pesava"),
    O("P4", 2, ["superar", "contornar"], "era difícil confiar em qualquer pessoa {de:grupo}"),
    O("P4", 1, ["aceitar", "superar"], "o corpo ainda não tinha se recuperado depois {de:fenomeno}"),
    O("P5", 2, ["contornar", "superar"], "ninguém sabia onde estava {posse}"),
    O("P5", 2, ["contornar", "superar"], "as únicas pistas tinham se perdido {em:fenomeno}"),
    O("P5", 2, ["contornar", "superar"], "{pessoa} mentia sobre o que tinha visto {em:lugar}"),
    O("P6", 1, ["aceitar", "contornar"], "{um:fenomeno} chegou sem aviso"),
    O("P6", 1, ["contornar", "aceitar"], "um mal-entendido {com:pessoa} atrasou tudo"),
    O("A1", 3, ["superar", "contornar"], "{ameaca} esperava {em:lugar}"),
    O("A1", 3, ["superar", "contornar"], "{pessoa} queria o mesmo e tinha chegado primeiro"),
    O("A2", 2, ["superar", "contornar"], "{laco} queria a mesma coisa e não ia ceder"),
    O("A3", 2, ["contornar", "superar"], "{parente} proibiu, com medo de perdê-lo"),
    O("A3", 2, ["superar", "contornar"], "{laco} achou a ideia perigosa demais e tentou impedir"),
    O("A4", 2, ["contornar", "superar"], "{grupo} ~grupo:vigiava|vigiavam~ cada passo"),
    O("A4", 2, ["contornar", "aceitar"], "{grupo} ~grupo:exigiu|exigiram~ uma permissão que levaria meses"),
    O("P1", 2, ["contornar", "superar"], "para chegar {a:lugarGuarda} era preciso passar {por:lugarDificil}"),
    O("P2", 2, ["contornar", "superar"], "{pessoa} {em:lugarGrande} só ajudava em troca {de:posseValiosa}"),
    O("P2", 2, ["aceitar", "contornar"], "a única pessoa que sabia o caminho era {pessoa}, e {pessoa2} vigiava cada passo dela"),
    O("P3", 2, ["contornar", "superar"], "o costume {de:lugarGrande} não deixava estrangeiros entrarem {em:lugarGuarda}"),
    O("P4", 2, ["superar", "aceitar"], "a lembrança {de:parente} voltava toda vez que via {um:posse}"),
    O("P5", 2, ["contornar", "superar"], "o mapa que levava {a:lugarGuarda} tinha se perdido {em:lugar}"),
    O("P5", 2, ["contornar", "superar"], "{pessoa} sabia a verdade, mas tinha medo {de:ameaca}"),
    O("P6", 1, ["aceitar", "contornar"], "{pessoa} o reconheceu {em:lugar} na pior hora"),
    O("A1", 3, ["superar", "contornar"], "{ameaca} tinha cercado {lugar}"),
    O("A1", 3, ["superar", "contornar"], "{pessoa} pagou {a:grupo} para impedir a passagem"),
    O("A3", 2, ["contornar", "superar"], "{parente} escondeu {posse} para que ele desistisse"),
    O("A4", 3, ["contornar", "superar"], "{grupo} ~grupo:fechou|fecharam~ {lugar} até segunda ordem")
  ];
  var C = (n, nome, gen, nivel) => ({ id: `polti${n}`, gen, meta: { situacao: n, nome, nivel } });
  var CONFLITOS = [
    C(1, "súplica", "{pessoa} implora proteção {a:pessoaPoder} contra {ameaca}", "social"),
    C(2, "salvamento", "{laco} chega para salvar {parente} {de:ameaca}", "pessoal"),
    C(3, "vingança de um crime", "{parente} persegue {pessoa} por um crime antigo {em:lugar}", "pessoal"),
    C(4, "vingança entre parentes", "{parente} quer vingar {parente2} contra alguém da própria família", "pessoal"),
    C(5, "perseguição", "{pessoa} foge {de:grupo} por algo que fez {em:lugar}", "social"),
    C(6, "desastre", "{um:fenomeno} destrói {lugarGrande} e muda o poder {de:grupo}", "cósmico"),
    C(7, "vítima da crueldade ou do azar", "{pessoa} perde tudo por causa {de:pessoaPoder}", "social"),
    C(8, "revolta", "{grupo} ~grupo:se levanta|se levantam~ contra {pessoaPoder}", "social"),
    C(9, "tentativa ousada", "{pessoa} tenta tomar {posseValiosa} ^posseValiosa:guardado|guardada^ {em:lugarGuarda}", "pessoal"),
    C(10, "rapto", "{ameaca} leva {parente} para {lugarGuarda}", "pessoal"),
    C(11, "enigma", "{pessoa} precisa decifrar {escrita} para não perder {bemPessoal}", "interno"),
    C(12, "obter algo", "{pessoa} tenta obter {bemPoder} {de:grupo}, por astúcia ou força", "social"),
    C(13, "ódio entre parentes", "{parente} e {parente2} se odeiam por causa {de:bemFamilia}", "pessoal"),
    C(14, "rivalidade entre parentes", "{parente} e {parente2} disputam {bemFamilia}", "pessoal"),
    C(15, "adultério que mata", "um caso escondido termina em morte {em:lugar}", "pessoal"),
    C(16, "loucura", "{pessoa} perde o juízo depois {de:fenomeno}", "interno"),
    C(17, "imprudência fatal", "um descuido {de:pessoa} custa a vida {de:parente}", "interno"),
    C(18, "amor proibido sem saber", "dois apaixonados descobrem um laço de sangue que não sabiam {em:lugar}", "pessoal"),
    C(19, "matar um parente sem saber", "{pessoa} fere {parente} sem reconhecê-lo", "pessoal"),
    C(20, "sacrifício por um ideal", "{pessoa} abre mão {de:bemPessoal} pela {nu:valor}", "interno"),
    C(21, "sacrifício pela família", "{pessoa} abre mão {de:bemPessoal} para salvar {parente}", "interno"),
    C(22, "tudo por uma paixão", "{pessoa} sacrifica {bemFamilia} por amor {a:pessoaRomance}", "interno"),
    C(23, "sacrificar quem se ama", "{pessoaPoder} precisa entregar {parente} {a:grupo}", "interno"),
    C(24, "rivais desiguais", "{pessoa} disputa {pessoaRomance} {com:pessoaPoder}", "pessoal"),
    C(25, "adultério", "a traição {de:laco} vem à tona {em:lugar}", "pessoal"),
    C(26, "crimes de amor", "um amor que a lei {de:grupo} condena", "social"),
    C(27, "descobrir a desonra de quem se ama", "{pessoa} descobre o que {parente} fez {em:lugar}", "interno"),
    C(28, "amor impedido", "{grupo} ~grupo:impede|impedem~ o casamento {de:pessoa} {com:pessoaRomance}", "social"),
    C(29, "amar um inimigo", "{pessoa} se apaixona por alguém {de:grupo} inimigo", "interno"),
    C(30, "ambição", "{pessoa} faz de tudo {por:bemPoder}", "interno"),
    C(31, "conflito com um deus", "{pessoa} desafia o que se diz sagrado {em:lugar}", "cósmico"),
    C(32, "ciúme injusto", "{pessoa} desconfia {de:laco} sem motivo", "interno"),
    C(33, "erro de julgamento", "{pessoaPoder} condena {pessoa} por engano", "social"),
    C(34, "remorso", "{pessoa} não esquece o que fez {a:parente}", "interno"),
    C(35, "reencontro", "{parente} reaparece {em:lugar} depois de anos", "pessoal"),
    C(36, "perder quem se ama", "{pessoa} vê {parente} partir sem poder fazer nada", "interno")
  ];
  var partes = (nomes) => {
    const S = new Set(nomes.split(";").map((x) => x.trim()));
    return VOCAB.parte.filter((x) => S.has(x.w));
  };
  var LISTAS_EMO = { ...VOCAB, pTremor: partes("mãos; dedos; joelhos; pernas; voz; lábios; queixo; ombros; pálpebras"), pCalor: partes("rosto; testa; pescoço; nuca; peito"), pAperto: partes("peito; garganta; estômago; coração; ventre; punhos; maxilar"), pPeso: partes("ombros; costas; pernas; pálpebras; peito"), pVivo: partes("coração; peito; respiração; olhos; mãos"), pFrio: partes("mãos; dedos; nuca; estômago; costas; pernas") };
  var E = (fam, gens) => gens.map(([gen, l], k) => ({ id: `${fam}.${k}`, gen, listas: { parte: l }, meta: { familia: fam } }));
  var QUANDO_EMO = ["quando ouviu aquele nome", "quando a porta se abriu", "ao lembrar do que tinha acontecido", "diante de todos", "assim que ficou sozinho", "quando a carta chegou", "ao ver o estrago", "quando o outro olhou para ele", "no meio da conversa", "antes de responder", "quando entendeu o que aquilo queria dizer", "ao ouvir os passos no corredor", "quando o silêncio ficou comprido", "na hora de decidir", "quando a notícia se espalhou", "ao reconhecer aquela voz", "quando tudo acabou", "no instante em que pisou ali", "quando ninguém mais olhava", "ao lembrar da promessa"].map((w) => ({ w, g: "m", p: false }));
  var INT_EMO = VOCAB.intensificador.filter((x) => !["de leve", "aos poucos"].includes(x.w));
  LISTAS_EMO.quando = QUANDO_EMO;
  LISTAS_EMO.intensificador = INT_EMO;
  var EXPRESSOES2 = [
    ...E("medo", [["{parte} ~tremia|tremiam~ {nu:intensificador} {nu:quando}", "pTremor"], ["{parte} ~gelou|gelaram~ {nu:quando}", "pFrio"], ["{parte} ~se apertou|se apertaram~ {nu:quando}", "pAperto"]]),
    ...E("raiva", [["{parte} ~ardia|ardiam~ {nu:intensificador} {nu:quando}", "pCalor"], ["{parte} ~travou|travaram~ {nu:quando}", "pAperto"], ["{parte} ~tremia|tremiam~ de raiva {nu:quando}", "pTremor"]]),
    ...E("tristeza", [["{parte} ~pesava|pesavam~ {nu:intensificador} {nu:quando}", "pPeso"], ["{parte} ~se fechou|se fecharam~ {nu:quando}", "pAperto"]]),
    ...E("vergonha", [["{parte} ~queimava|queimavam~ {nu:intensificador} {nu:quando}", "pCalor"]]),
    ...E("alegria", [["{parte} ~disparou|dispararam~ {nu:quando}", "pVivo"], ["{parte} ~ficou leve|ficaram leves~ {nu:quando}", "pPeso"]]),
    ...E("alivio", [["{parte} ~relaxou|relaxaram~ {nu:quando}", "pPeso"], ["{parte} ~se soltou|se soltaram~ {nu:quando}", "pAperto"]]),
    ...E("ansiedade", [["{parte} ~formigava|formigavam~ {nu:intensificador} {nu:quando}", "pFrio"], ["{parte} ~se apertou|se apertaram~ de novo {nu:quando}", "pAperto"]]),
    ...E("culpa", [["{parte} ~pesou|pesaram~ {nu:quando}", "pPeso"], ["{parte} ~se encolheu|se encolheram~ {nu:quando}", "pAperto"]]),
    ...E("surpresa", [["{parte} ~parou|pararam~ de repente {nu:quando}", "pVivo"]]),
    ...E("determinacao", [["{parte} ~se firmou|se firmaram~ {nu:quando}", "pTremor"]])
  ];
  var D = (tipo, gen, lados) => ({ id: `${tipo}.${gen.slice(0, 14)}`, gen, meta: { tipo, lados } });
  var DILEMAS = [
    D("lealdade × verdade", "contar a verdade {a:grupo} ou proteger {laco}", ["honra", "contato"]),
    D("dever × desejo", "cumprir o dever {com:grupo} ou ir atrás {de:pessoaRomance}", ["ordem", "romance"]),
    D("eu × grupo", "salvar {parente} ou salvar {lugarGrande}", ["familia", "idealismo"]),
    D("agora × depois", "aceitar {bemPoder} agora ou esperar {por:bemFamilia}", ["status", "familia"]),
    D("dois bens", "ficar ao lado {de:laco} ou ao lado {de:parente}", ["contato", "familia"]),
    D("dois males", "entregar {posseValiosa} {a:ameacaHumana} ou deixar {lugar} sem defesa", ["poupanca", "ordem"]),
    D("vingança × perdão", "vingar {parente} ou perdoar {pessoa}", ["vinganca", "tranquilidade"]),
    D("liberdade × família", "partir para longe {de:lugarGrande} ou cuidar {de:parente}", ["independencia", "familia"]),
    D("ambição × lealdade", "aceitar a oferta {de:grupo} ou ficar {com:laco}", ["poder", "contato"]),
    D("segurança × justiça", "ficar quieto e seguro ou denunciar {pessoaPoder}", ["tranquilidade", "idealismo"]),
    D("saber × paz", "descobrir o que aconteceu {em:lugar} ou deixar o passado em paz", ["curiosidade", "tranquilidade"]),
    D("honra × vida", "manter a palavra dada {a:pessoa} ou salvar a própria pele", ["honra", "tranquilidade"])
  ];
  var G = (tipo, gen, efeitos) => ({ id: `${tipo}.${gen.slice(0, 14)}`, gen, meta: { tipo, efeitos } });
  var GATILHOS = [
    G("perda", "a morte {de:parente}", ["luto", "novo objetivo: vingar ou cumprir a última vontade", "herança em disputa"]),
    G("chegada", "a chegada {de:pessoa} {em:lugarGrande}", ["notícia", "desconfiança", "proposta"]),
    G("ameaça", "a notícia de que {grupo} marchava para {lugarGrande}", ["medo", "preparar defesa", "fuga de moradores"]),
    G("informação", "uma carta que revelava o paradeiro {de:parente}", ["viagem", "esperança"]),
    G("desastre", "{um:fenomeno} {em:lugarGrande}", ["fome", "migração", "oportunidade para os gananciosos"]),
    G("roubo", "o roubo {de:posse} {de:parente}", ["raiva", "investigação"]),
    G("traição", "a traição {de:laco}", ["raiva", "desconfiança", "vínculo rompido"]),
    G("oferta", "uma oferta {de:grupo} boa demais para ser verdade", ["tentação", "dilema"]),
    G("prazo", "o aviso de que {bemFamilia} seria tomado em poucos dias", ["urgência", "medo"]),
    G("descoberta", "a descoberta {de:escrita} ^escrita:escondido|escondida^ {em:lugarGuarda}", ["curiosidade", "novo mistério"])
  ];
  var SEGREDOS = ["quem matou {parente}", "o verdadeiro dono {de:posse}", "onde {grupo} ~grupo:escondia|escondiam~ {posseValiosa}", "o que {pessoa} fez {em:lugar} anos atrás", "a entrada secreta {de:lugarGuarda}", "quem traiu {grupo} por dentro", "por que {parente} foi embora", "a dívida que {parente} nunca contou"].map((gen, k) => ({ id: "seg" + k, gen, meta: { tipo: "segredo" } }));
  var COMPROMISSOS = [["promessa", "prometer {a:parente} voltar antes {de:fenomeno}"], ["juramento", "jurar diante {de:grupo} defender {lugarGrande}"], ["dívida", "dever {posseValiosa} {a:pessoa}"], ["ameaça", "ameaçar contar o segredo {de:pessoa} {a:grupo}"], ["promessa", "prometer {a:laco} nunca mais mentir"], ["dívida", "dever a vida {a:pessoa}"]].map(([tipo, gen], k) => ({ id: "comp" + k, gen, meta: { tipo } }));
  var FERIDAS = [["perdeu {parente} {em:fenomeno}", "nada do que se ama dura"], ["foi traído {por:laco}", "confiar é dar a faca para o outro"], ["cresceu {em:lugar} sem ninguém por perto", "é mais seguro não precisar de ninguém"], ["foi humilhado diante {de:grupo}", "só o poder protege da vergonha"], ["viu {lugarGrande} cair sem poder fazer nada", "quem é fraco não tem direito a nada"], ["foi expulso {de:grupo}", "nunca vai pertencer a lugar nenhum"], ["carregou a culpa pela morte {de:parente}", "não merece ser feliz"], ["foi abandonado por {parente}", "quem ama sempre vai embora"]].map(([gen, mentira], k) => ({ id: "fer" + k, gen, meta: { mentira } }));
  var CATALOGOS = {
    motivos: criarCatalogo("motivo", MOTIVOS2, { extras: [{ nome: "prazo", valores: PRAZOS }] }),
    obstaculos: criarCatalogo("obstaculo", OBSTACULOS),
    conflitos: criarCatalogo("conflito", CONFLITOS),
    expressoes: criarCatalogo("expressao", EXPRESSOES2, { listas: LISTAS_EMO }),
    dilemas: criarCatalogo("dilema", DILEMAS),
    gatilhos: criarCatalogo("gatilho", GATILHOS),
    segredos: criarCatalogo("segredo", SEGREDOS),
    compromissos: criarCatalogo("compromisso", COMPROMISSOS),
    feridas: criarCatalogo("ferida", FERIDAS)
  };

  // engine/src/afeto.js
  var EMOCOES3 = {
    alegria: { nome: "alegria", fam: "evento", pad: [0.8, 0.5, 0.4], adj: "contente" },
    tristeza: { nome: "tristeza", fam: "evento", pad: [-0.7, -0.3, -0.4], adj: "triste" },
    esperanca: { nome: "esperança", fam: "evento", pad: [0.5, 0.2, 0.1], adj: "esperançoso" },
    medo: { nome: "medo", fam: "evento", pad: [-0.7, 0.7, -0.6], adj: "com medo" },
    alivio: { nome: "alívio", fam: "evento", pad: [0.6, -0.4, 0.2], adj: "aliviado" },
    decepcao: { nome: "decepção", fam: "evento", pad: [-0.6, -0.2, -0.3], adj: "decepcionado" },
    frustracao: { nome: "frustração", fam: "evento", pad: [-0.5, 0.5, 0.1], adj: "frustrado" },
    surpresa: { nome: "surpresa", fam: "evento", pad: [0.1, 0.8, 0], adj: "surpreso" },
    determinacao: { nome: "teimosia", fam: "evento", pad: [0.2, 0.6, 0.6], adj: "decidido" },
    orgulho: { nome: "orgulho", fam: "agente", pad: [0.6, 0.4, 0.6], adj: "orgulhoso" },
    vergonha: { nome: "vergonha", fam: "agente", pad: [-0.6, 0.4, -0.6], adj: "envergonhado" },
    culpa: { nome: "culpa", fam: "agente", pad: [-0.6, 0.2, -0.4], adj: "culpado" },
    admiracao: { nome: "admiração", fam: "agente", pad: [0.5, 0.3, -0.1], adj: "admirado" },
    reprovacao: { nome: "desaprovação", fam: "agente", pad: [-0.4, 0.3, 0.3], adj: "contrariado" },
    gratidao: { nome: "gratidão", fam: "agente", pad: [0.6, 0.2, 0.1], adj: "grato" },
    raiva: { nome: "raiva", fam: "agente", pad: [-0.6, 0.8, 0.5], adj: "furioso" },
    alegrarPor: { nome: "alegria pelo outro", fam: "outros", pad: [0.5, 0.3, 0.2], adj: "feliz pelo outro" },
    pena: { nome: "pena", fam: "outros", pad: [-0.4, -0.1, 0.1], adj: "com pena" },
    inveja: { nome: "inveja", fam: "outros", pad: [-0.5, 0.3, -0.2], adj: "com inveja" },
    afeto: { nome: "carinho", fam: "objeto", pad: [0.6, 0.1, 0.2], adj: "tocado" },
    aversao: { nome: "aversão", fam: "objeto", pad: [-0.5, 0.2, 0.3], adj: "enojado" }
  };
  var POSITIVAS = new Set(Object.keys(EMOCOES3).filter((k) => EMOCOES3[k].pad[0] > 0.15));
  var NEGATIVAS = new Set(Object.keys(EMOCOES3).filter((k) => EMOCOES3[k].pad[0] < -0.15));
  var PENSAMENTOS = {
    ruminar: [
      "A tentativa de {D} voltava inteira na cabeça de {S}, sempre parando no mesmo erro.",
      "{S} não parava de pensar em como tinha deixado escapar a chance de {D}.",
      "Faltou pouco para {D}, e era justamente esse pouco que não deixava {S} dormir.",
      "{S} repassou a cena inteira na cabeça, procurando o momento exato em que tinha errado.",
      "Por mais que tentasse, {S} não parava de voltar ao instante em que tudo tinha desandado.",
      "{S} contou de novo, um por um, os erros daquela tarde, como quem confere uma conta.",
      "A cena voltava inteira toda vez que {S} fechava os olhos, sempre parando no mesmo ponto.",
      "{S} tentou pensar em outra coisa e acabou, de novo, no mesmo lugar: o erro.",
      "Tinha alguma coisa que ele não tinha visto, e {S} revirou a memória atrás dela."
    ],
    contrafactual: [
      "Se tivesse ido com mais calma, talvez tivesse conseguido {D}, pensou {S}.",
      "Com um pouco mais de cuidado, dava para {D}; {S} tinha certeza disso agora.",
      "Se tivesse sido mais paciente, talvez tivesse dado certo, pensou {S}.",
      "E se tivesse esperado um segundo a mais? A pergunta não largava {S}.",
      "Havia um jeito melhor de ter feito aquilo, e {S} só conseguia enxergar agora, tarde demais.",
      "Bastava uma escolha diferente, uma só, pensou {S}, e o dia teria outro fim.",
      "Bastava ter prestado atenção no lugar certo, {S} disse a si mesmo, e a culpa pesou de novo."
    ],
    planejar: [
      "{S} começou a pensar no que ainda faltava para {D} de vez.",
      "Para {D} de novo, e melhor, {S} já sabia o que mudar.",
      "Agora que tinha conseguido {D}, {S} olhava para o passo seguinte.",
      "Da próxima vez ia ser diferente: {S} já sabia por onde começar.",
      "{S} guardou o que tinha funcionado, peça por peça, para usar de novo.",
      "Agora que sabia o caminho, {S} já desenhava o próximo passo de cabeça.",
      "O que tinha dado certo hoje podia dar certo amanhã também, se {S} não se distraísse.",
      "{S} fez uma lista mental do que ainda faltava, curta e possível.",
      "Ainda com o coração acelerado, {S} começou a pensar no passo seguinte."
    ],
    avaliar: [
      "{S} tinha chegado perto de {D}; perto, mas não lá.",
      "Conseguir {D} pela metade ainda era conseguir, avaliou {S}, sem muito entusiasmo.",
      "Não tinha sido uma vitória limpa, avaliou {S}, mas era alguma coisa.",
      "{S} pesou o que tinha ganhado e o que tinha custado, e a conta quase fechou.",
      "Valeu a pena? {S} achou que sim, mas não teria apostado muito nisso.",
      "Metade do caminho, pensou {S}. Só metade, mas a metade certa."
    ],
    duvidar: [
      "Será que ia mesmo conseguir {D}? A dúvida acompanhou {S} pelo resto do dia.",
      "E se não fosse capaz, no fim das contas? A pergunta voltou, mais baixa, e ficou.",
      "{S} se perguntou, pela primeira vez, se estava mesmo no caminho certo.",
      "Talvez os anciãos tivessem razão sobre ele, {S} pensou, e odiou o pensamento.",
      "Uma dúvida pequena tinha entrado, e {S} sabia que dúvidas pequenas crescem."
    ],
    culparSe: [
      "Se não tinha conseguido {D}, a culpa era dele, e {S} sabia.",
      "A culpa era dele, e {S} sabia disso melhor do que ninguém.",
      "{S} não precisava que ninguém dissesse: tinha sido ele.",
      "Não adiantava procurar outro culpado; {S} sabia exatamente onde tinha falhado."
    ],
    serAmeacado: [
      "Se não conseguia nem isso, como ia {X}?",
      "Cada tropeço daquele tamanho deixava mais longe a ideia de {X}.",
      "Era para {X} que ele fazia tudo aquilo, e hoje a distância tinha aumentado."
    ],
    serReforcado: [
      "Era um passo pequeno, mas na direção certa: {X} parecia um pouco menos impossível.",
      "Pela primeira vez em dias, {X} pareceu uma coisa que alguém como ele podia fazer.",
      "No fundo, era por isso: {X}. E hoje tinha chegado um pouco mais perto."
    ],
    lerOutro: [
      "{S} tentou adivinhar o que {O} queria de verdade, por trás das palavras.",
      "Pelo jeito como {O} tinha olhado, {S} desconfiou que havia mais coisa ali.",
      "{S} ficou pensando no que {O} não tinha dito."
    ]
  };
  var TIPOS_PENSAMENTO = Object.keys(PENSAMENTOS);

  // engine/src/obstaculos.js
  var O2 = (classe, forca, texto, vence, falha, revela) => ({ classe, forca, ativo: classe.startsWith("A"), texto, vence, falha, revela });
  var OBSTACULOS2 = {
    treino: [
      O2("P4", 2, "O cansaço chegou antes da técnica: as mãos já não obedeciam direito.", { superar: "insistiu mais uma vez, e depois outra, até o corpo ceder primeiro", aceitar: "parou, respirou e recomeçou mais devagar" }, "o cansaço ganhou dessa vez", "teimosia"),
      O2("P3", 2, "A técnica tinha um limite que ninguém explicava: passava de certo ponto e se desfazia.", { contornar: "mudou o jeito de segurar a energia, em vez de forçar mais", aceitar: "trabalhou dentro do limite e o empurrou só um pouco" }, "o limite continuou onde estava", "inteligência"),
      O2("P4", 2, "O medo de errar diante do professor travava cada movimento.", { superar: "fingiu que ninguém olhava e fez assim mesmo", aceitar: "errou na frente de todos e continuou" }, "o medo segurou as mãos dele", "orgulho"),
      O2("A3", 2, "Yaga proibiu o exercício mais perigoso, para o próprio bem dele.", { contornar: "treinou a parte permitida até ela virar a proibida", superar: "provou que aguentava, e Yaga cedeu um palmo" }, "a proibição ficou de pé", "respeito")
    ],
    investigacao: [
      O2("P1", 2, "A porta do arquivo estava trancada, e a chave ficava com o conselho.", { contornar: "entrou pela janela dos fundos, que ninguém lembrava de fechar", superar: "esperou a troca dos guardas e passou" }, "a porta continuou fechada", "ousadia"),
      O2("P5", 2, "Os registros tinham páginas arrancadas, justo nos anos que importavam.", { contornar: "achou a mesma informação nas contas da cozinha", superar: "reconstruiu as datas pelas marcas que sobraram" }, "as páginas que faltavam levaram a resposta", "paciência"),
      O2("P5", 3, "Todo mundo que sabia de alguma coisa tinha motivo para mentir.", { contornar: "comparou as mentiras e achou o ponto em que elas não batiam", superar: "pressionou o mais fraco até ele falar" }, "as mentiras se sustentaram", "astúcia"),
      O2("A4", 2, "O clã vigiava cada passo do herdeiro fora do horário.", { contornar: "usou a hora do banho dos guardas", superar: "saiu à vista de todos, como se tivesse permissão" }, "os vigias o mandaram de volta", "audácia")
    ],
    percepcao: [O2("P6", 1, "Um barulho no corredor quebrou a concentração bem na hora.", { superar: "fechou os olhos e voltou a procurar o fio da energia" }, "a concentração não voltou", "foco")],
    conversa: [
      O2("P4", 2, "As palavras certas não vinham: falar do que sentia nunca tinha sido fácil.", { superar: "disse do jeito torto mesmo", contornar: "falou de outra coisa até chegar onde queria" }, "a conversa ficou na superfície", "vulnerabilidade"),
      O2("A3", 2, "O outro não queria falar daquilo, e deixou isso bem claro.", { contornar: "esperou o silêncio fazer o trabalho", superar: "insistiu com cuidado" }, "a conversa não foi adiante", "paciência")
    ],
    pausa: [O2("P2", 1, "Não havia tempo: alguém sempre chamava antes de a conversa engrenar.", { contornar: "arrumou um canto onde ninguém procurava" }, "chamaram antes da hora", "cuidado")],
    alianca: [
      O2("P4", 2, "A desconfiança era dos dois lados, e nenhum queria ceder primeiro.", { superar: "cedeu primeiro", contornar: "propôs uma tarefa pequena, para testar" }, "cada um voltou para o seu lado", "confiança"),
      O2("A4", 2, "O clã não aprovava amizades fora da família.", { contornar: "encontrou o outro longe da casa", superar: "disse ao conselho que a escolha era dele" }, "o clã cortou o encontro", "independência")
    ],
    politica: [
      O2("A4", 3, "O conselho já tinha decidido antes de ouvi-lo; a reunião era só formalidade.", { contornar: "falou com cada ancião separado, antes da votação", superar: "levantou a voz na sala e obrigou todos a ouvir" }, "o conselho votou como planejado", "coragem"),
      O2("P3", 3, "A tradição dizia que um herdeiro daquela idade não tinha voz.", { contornar: "usou uma regra mais antiga ainda", superar: "quebrou a tradição diante de todos" }, "a tradição falou mais alto", "rebeldia")
    ],
    segredo: [O2("P5", 2, "Guardar o segredo exigia mentir para quem ele gostava.", { aceitar: "mentiu, e o gosto ruim ficou", contornar: "contou só a metade verdadeira" }, "o segredo escapou", "lealdade")],
    proposta: [O2("A1", 2, "Geto sabia exatamente o que dizer, e cada palavra fazia sentido.", { superar: "segurou a recusa mesmo sem ter resposta melhor", contornar: "mudou de assunto antes de ceder" }, "a ideia ficou plantada", "convicção")],
    ameaca: [O2("A1", 2, "A ameaça vinha de alguém que tinha poder para cumpri-la.", { superar: "não abaixou os olhos", contornar: "deixou o outro acreditar que tinha vencido" }, "a ameaça fez efeito", "firmeza")],
    luta: [
      O2("A1", 3, "O inimigo era mais rápido do que qualquer coisa que ele já tinha visto.", { superar: "aguentou até achar o ritmo do outro", contornar: "mudou o terreno para onde a velocidade não ajudava" }, "a velocidade do outro decidiu", "coragem"),
      O2("P1", 2, "O lugar era estreito demais para usar a técnica sem derrubar tudo.", { contornar: "atraiu o inimigo para o pátio", aceitar: "lutou pequeno, sem a técnica grande" }, "o espaço apertado o prendeu", "controle")
    ],
    portal: [
      O2("P3", 3, "A fenda não obedecia a regra nenhuma conhecida.", { contornar: "observou até achar um padrão nas aberturas", superar: "forçou os Seis Olhos até doer" }, "a fenda fechou sem explicação", "curiosidade"),
      O2("P2", 2, "Faltava energia para manter a passagem aberta mais que um instante.", { contornar: "dividiu o esforço com os outros", superar: "gastou tudo o que tinha" }, "a energia acabou antes", "sacrifício")
    ],
    viagem: [
      O2("P1", 2, "A chuva transformou a estrada num rio de lama.", { superar: "seguiu a pé, com a água pela canela", contornar: "cortou caminho pelo morro" }, "a estrada os fez voltar", "persistência"),
      O2("P2", 1, "O dinheiro não dava para a passagem de todos.", { contornar: "trocou um favor pela viagem", aceitar: "dividiu a viagem em duas levas" }, "alguém ficou para trás", "generosidade")
    ],
    cura: [O2("P4", 2, "Ele não queria admitir o quanto estava machucado.", { superar: "deixou Shoko ver o ferimento inteiro", aceitar: "admitiu, a contragosto" }, "o ferimento piorou escondido", "orgulho")]
  };

  // engine/src/atos-fala.js
  var ATOS_DE_FALA2 = Object.freeze({
    perguntar: { intencao: "obter uma informação", conteudo: "pergunta", destinatario: "quem sabe", interpretacoes: ["curiosidade", "desconfiança", "teste"], efeitos: [["resposta", "abre"]] },
    responder: { intencao: "fechar a pergunta feita", conteudo: "proposição", destinatario: "quem perguntou", interpretacoes: ["franqueza", "evasiva"], efeitos: [["resposta", "fecha"], ["crenca", "conteudo"]] },
    informar: { intencao: "fazer o outro saber", conteudo: "proposição", destinatario: "quem não sabe", interpretacoes: ["ajuda", "exibição"], efeitos: [["crenca", "conteudo"]] },
    solicitar: { intencao: "que o outro faça algo, podendo recusar", conteudo: "ação", destinatario: "quem pode fazer", interpretacoes: ["necessidade", "abuso"], efeitos: [["obrigacao", "pedido"]] },
    ordenar: { intencao: "que o outro faça algo, sem escolha", conteudo: "ação", destinatario: "subordinado", interpretacoes: ["autoridade", "arrogância"], efeitos: [["obrigacao", "ordem"], ["relacao", "respeito", -0.5]] },
    prometer: { intencao: "se comprometer com um ato futuro", conteudo: "ação futura do falante", destinatario: "quem se beneficia", interpretacoes: ["sinceridade", "promessa vazia"], efeitos: [["compromisso", "conteudo"], ["relacao", "confianca", 0.5]] },
    concordar: { intencao: "aderir ao que foi dito", conteudo: "proposição anterior", destinatario: "quem disse", interpretacoes: ["acordo", "conformismo"], efeitos: [["relacao", "afeto", 0.5]] },
    discordar: { intencao: "opor-se ao que foi dito", conteudo: "proposição anterior", destinatario: "quem disse", interpretacoes: ["honestidade", "hostilidade"], efeitos: [["relacao", "confianca", -0.5]] },
    recusar: { intencao: "não fazer o que foi pedido", conteudo: "pedido anterior", destinatario: "quem pediu", interpretacoes: ["firmeza", "desfeita"], efeitos: [["obrigacao", "desfaz"], ["relacao", "confianca", -0.5]] },
    negociar: { intencao: "trocar uma coisa por outra", conteudo: "proposta de troca", destinatario: "a outra parte", interpretacoes: ["pragmatismo", "chantagem"], efeitos: [["compromisso", "condicional"], ["relacao", "interesse", 1]] },
    acusar: { intencao: "atribuir culpa", conteudo: "proposição sobre o ouvinte", destinatario: "o acusado", interpretacoes: ["justiça", "ataque"], efeitos: [["relacao", "confianca", -1], ["crenca", "conteudo"]] },
    justificar: { intencao: "dar a razão de um ato", conteudo: "motivo", destinatario: "quem cobra", interpretacoes: ["explicação", "desculpa"], efeitos: [["crenca", "conteudo"], ["relacao", "confianca", 0.3]] },
    corrigir: { intencao: "trocar uma crença errada pela certa", conteudo: "proposição que substitui outra", destinatario: "quem errou", interpretacoes: ["ajuda", "pedantismo"], efeitos: [["crenca", "substitui"]] },
    mentir: { intencao: "fazer o outro crer no falso", conteudo: "proposição falsa", destinatario: "o enganado", interpretacoes: ["proteção", "manipulação"], efeitos: [["crenca", "falsa"]] },
    provocar: { intencao: "irritar ou testar", conteudo: "alfinetada", destinatario: "o provocado", interpretacoes: ["brincadeira", "hostilidade"], efeitos: [["relacao", "hostilidade", 0.5]] },
    consolar: { intencao: "aliviar a dor do outro", conteudo: "conforto", destinatario: "quem sofre", interpretacoes: ["carinho", "pena"], efeitos: [["relacao", "afeto", 1]] },
    ameacar: { intencao: "fazer o outro temer uma consequência", conteudo: "condição e castigo", destinatario: "o ameaçado", interpretacoes: ["blefe", "aviso sério"], efeitos: [["medo", 1], ["relacao", "confianca", -1]] },
    persuadir: { intencao: "mudar a opinião do outro", conteudo: "argumento", destinatario: "quem discorda", interpretacoes: ["razão", "manipulação"], efeitos: [["crenca", "conteudo"], ["relacao", "influencia", 0.5]] },
    admitir: { intencao: "reconhecer algo contra si", conteudo: "proposição sobre o falante", destinatario: "quem desconfiava", interpretacoes: ["honestidade", "estratégia"], efeitos: [["crenca", "conteudo"], ["relacao", "confianca", 0.5]] },
    desviar: { intencao: "fugir do assunto", conteudo: "outro assunto", destinatario: "quem perguntou", interpretacoes: ["constrangimento", "segredo"], efeitos: [["tema", "muda"], ["relacao", "suspeita", 0.5]] },
    interromper: { intencao: "tomar o turno", conteudo: "qualquer", destinatario: "quem falava", interpretacoes: ["urgência", "falta de respeito"], efeitos: [["relacao", "respeito", -0.5]] },
    ensinar: { intencao: "transmitir uma habilidade ou um saber", conteudo: "saber", destinatario: "aprendiz", interpretacoes: ["generosidade", "condescendência"], efeitos: [["crenca", "conteudo"], ["relacao", "gratidao", 0.5]] },
    explicar: { intencao: "tornar compreensível", conteudo: "como ou por quê", destinatario: "quem não entendeu", interpretacoes: ["paciência", "pedantismo"], efeitos: [["crenca", "conteudo"]] },
    revelar: { intencao: "contar um segredo", conteudo: "proposição oculta", destinatario: "quem não devia saber até agora", interpretacoes: ["confiança", "traição de outro"], efeitos: [["crenca", "segredo"], ["relacao", "confianca", 1]] },
    agradecer: { intencao: "reconhecer um favor", conteudo: "favor recebido", destinatario: "quem ajudou", interpretacoes: ["gratidão", "formalidade"], efeitos: [["relacao", "afeto", 1], ["compromisso", "divida_cumprida"]] },
    encerrar: { intencao: "terminar a conversa", conteudo: "despedida", destinatario: "todos", interpretacoes: ["conclusão", "fuga"], efeitos: [["tema", "fecha"]] }
  });
  var NOMES_ATOS_DE_FALA = Object.freeze(Object.keys(ATOS_DE_FALA2));

  // engine/src/deliberador.js
  var TIPOS_DE_AGENTE = Object.freeze(["personagem", "criatura", "coletivo", "narrador"]);
  var REGRAS_COLETIVAS = Object.freeze(["lider", "voto", "conselho"]);
  var CRITERIOS_CRIATURA = Object.freeze(Object.fromEntries(["sucesso", "risco", "urgencia", "viabilidade", "oportunidade"].map((k) => [k, CRITERIOS[k]])));
  var CRITERIOS_NARRADOR = estenderCriterios({
    clareza: { nome: "clareza", definicao: "o leitor entende o que aconteceu", peso: 1.1, entrada: "clareza", alto: "o leitor entende o que se passou", baixo: "o leitor ficaria perdido" },
    tensao: { nome: "tensão", definicao: "o leitor sente o que está em jogo", peso: 1, entrada: "tensao", alto: "mantém a tensão", baixo: "afrouxa a tensão" },
    curiosidade: { nome: "curiosidade", definicao: "o leitor quer saber o que vem", peso: 0.9, entrada: "curiosidade", alto: "deixa uma pergunta no ar", baixo: "não deixa pergunta" },
    empatia: { nome: "empatia", definicao: "o leitor se importa com quem age", peso: 0.9, entrada: "empatia", alto: "aproxima o leitor do personagem", baixo: "afasta o leitor do personagem" },
    surpresaJusta: { nome: "surpresa justa", definicao: "surpreende com o que foi preparado", peso: 0.8, entrada: "surpresa", alto: "surpreende com o que foi preparado", baixo: "surpreende sem preparo, ou não surpreende" },
    pagamento: { nome: "pagamento de promessas", definicao: "cumpre o que a história prometeu", peso: 1, entrada: "pagamento", alto: "paga uma promessa da história", baixo: "deixa a promessa esperando" }
  }, {});

  // engine/src/fontes.js
  var lim2 = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  var r32 = (x) => +x.toFixed(3);
  var FONTES = Object.freeze({
    necessidade: { nome: "necessidade", definicao: "falta algo básico: corpo, segurança, pertencimento, estima ou realização", gatilhos: ["corpoEmFalta", "faltaRecursos", "solidao"], intensidade: 0.7, tracos: {}, decaimento: 0.15, satisfazem: ["descanso", "trabalho", "social"], categorias: ["descanso", "trabalho", "social"], porCategoria: { descanso: "corpoEmFalta", trabalho: "faltaRecursos", social: "solidao" }, deliberada: true, satisfacao: "a falta é suprida (descansa, junta recursos, encontra alguém)" },
    desejo: { nome: "desejo", definicao: "um dos 16 desejos básicos, forte no perfil, puxa para um tipo de objetivo", gatilhos: ["desejoForte"], intensidade: 0.5, tracos: { ambicao: 0.3 }, decaimento: 0.05, satisfazem: [], categorias: ["treino", "estudo", "social", "politica", "cuidado", "ideal"], deliberada: true, satisfacao: "o desejo nunca se apaga de vez: diminui depois de cada objetivo cumprido" },
    dever: { nome: "dever e obrigação", definicao: "uma promessa, dívida, papel ou juramento que obriga", gatilhos: ["obrigacao", "papelDeDever"], intensidade: 0.6, tracos: { disciplina: 0.5, lealdade: 0.3 }, decaimento: 0.04, satisfazem: ["cuidado", "trabalho"], categorias: ["cuidado", "trabalho", "politica"], deliberada: true, satisfacao: "a obrigação é cumprida ou desfeita" },
    missao: { nome: "missão e vocação", definicao: "um propósito assumido, de longo prazo, que organiza a vida", gatilhos: ["metaDeVida"], intensidade: 0.6, tracos: { disciplina: 0.3, ambicao: 0.3 }, decaimento: 0.01, satisfazem: ["ideal"], categorias: ["ideal", "cuidado", "treino"], movesMetas: true, deliberada: true, satisfacao: "só a meta de vida cumprida" },
    benevolencia: { nome: "benevolência e altruísmo", definicao: "ajudar sem esperar volta, por compaixão", gatilhos: ["alguemPrecisa"], intensidade: 0.5, tracos: { empatia: 0.8 }, decaimento: 0.2, satisfazem: ["cuidado"], categorias: ["cuidado", "social"], deliberada: true, satisfacao: "quem precisava foi ajudado" },
    reciprocidade: { nome: "reciprocidade e acordo", definicao: "ajudar para ser ajudado, pagar o que recebeu, cumprir a troca", gatilhos: ["gratidao"], intensidade: 0.5, tracos: { honestidade: 0.4 }, decaimento: 0.08, satisfazem: ["social", "cuidado"], categorias: ["social", "cuidado"], deliberada: true, satisfacao: "a troca fica quite" },
    lealdade: { nome: "lealdade e pertencimento", definicao: "estar ao lado de uma pessoa, família, grupo ou causa", gatilhos: ["vinculoForte"], intensidade: 0.6, tracos: { lealdade: 0.8 }, decaimento: 0.03, satisfazem: ["cuidado"], categorias: ["cuidado", "violencia", "social"], deliberada: true, satisfacao: "o vínculo está seguro" },
    honra: { nome: "honra, identidade e autoimagem", definicao: "manter a imagem de si e o nome diante dos outros", gatilhos: ["nomeManchado", "desejoHonra"], intensidade: 0.5, tracos: { orgulho: 0.8 }, decaimento: 0.06, satisfazem: ["treino", "violencia"], categorias: ["treino", "violencia", "politica"], deliberada: true, satisfacao: "a imagem é restaurada" },
    justica: { nome: "justiça, vingança e reparação", definicao: "fazer pagar quem fez mal, reparar o que foi feito", gatilhos: ["ressentimento"], intensidade: 0.6, tracos: { agressividade: 0.4, empatia: -0.2 }, decaimento: 0.03, satisfazem: ["violencia"], categorias: ["violencia", "politica"], deliberada: true, satisfacao: "o culpado paga ou é perdoado" },
    medo: { nome: "medo, aversão e evitação", definicao: "evitar um perigo, uma pessoa, uma perda", gatilhos: ["temeAlguem", "ferido"], intensidade: 0.7, tracos: { prudencia: 0.4, risco: -0.4 }, decaimento: 0.12, satisfazem: ["descanso"], categorias: ["descanso", "engano", "trabalho"], deliberada: false, satisfacao: "o perigo fica longe" },
    impulso: { nome: "instinto e impulso", definicao: "reação imediata, sem deliberar", gatilhos: ["provocado", "impulsivo"], intensidade: 0.5, tracos: { impulsividade: 0.9, autocontrole: -0.5 }, decaimento: 0.5, satisfazem: [], categorias: ["violencia", "social"], deliberada: false, satisfacao: "passa sozinho, logo depois do ato" },
    habito: { nome: "hábito, compulsão e vício", definicao: "repetir o que já fez tantas vezes que escapa ao controle; compulsão quando repete mesmo contra o próprio valor", gatilhos: ["repeticao", "compulsao"], intensidade: 0.5, tracos: { disciplina: -0.2 }, decaimento: 0.1, satisfazem: [], categorias: ["treino", "estudo", "trabalho", "social"], deliberada: false, satisfacao: "só se quebra a sequência" },
    coercao: { nome: "coerção", definicao: "agir sob ameaça, chantagem ou ordem de quem manda pela força", gatilhos: ["sobAutoridadeTemida"], intensidade: 0.7, tracos: { orgulho: -0.3 }, decaimento: 0.1, satisfazem: [], categorias: ["politica", "trabalho", "violencia"], deliberada: true, satisfacao: "a ameaça some ou é enfrentada" },
    curiosidade: { nome: "curiosidade e busca de conhecimento", definicao: "querer entender o que não entende", gatilhos: ["naoEntende"], intensidade: 0.5, tracos: { curiosidade: 0.9 }, decaimento: 0.1, satisfazem: ["estudo"], categorias: ["estudo"], deliberada: true, satisfacao: "entendeu" },
    ideologia: { nome: "ideologia, fé e valores", definicao: "agir pelo que acredita ser certo, mesmo contra o próprio interesse", gatilhos: ["valorForte"], intensidade: 0.5, tracos: { disciplina: 0.2 }, decaimento: 0.01, satisfazem: ["ideal"], categorias: ["ideal", "politica", "cuidado"], deliberada: true, satisfacao: "o mundo fica mais perto do que acredita" },
    emocao: { nome: "emoção do momento", definicao: "raiva, paixão ou pânico que tomam a decisão", gatilhos: ["abalado"], intensidade: 0.6, tracos: { autocontrole: -0.6, impulsividade: 0.3 }, decaimento: 0.4, satisfazem: [], categorias: ["violencia", "social", "descanso"], deliberada: false, satisfacao: "a emoção baixa" },
    norma: { nome: "norma social e expectativa alheia", definicao: "fazer o que esperam dele, o que o costume manda", gatilhos: ["costume"], intensidade: 0.4, tracos: { adaptabilidade: -0.4, sociabilidade: 0.2 }, decaimento: 0.03, satisfazem: ["politica", "trabalho"], categorias: ["politica", "trabalho", "social"], deliberada: true, satisfacao: "cumpriu o que se esperava" },
    interesse: { nome: "interesse material, poder e status", definicao: "ganhar dinheiro, poder, posição", gatilhos: ["ambicioso", "faltaRecursos"], intensidade: 0.5, tracos: { ambicao: 0.8, competitividade: 0.3 }, decaimento: 0.05, satisfazem: ["politica", "trabalho"], categorias: ["politica", "trabalho", "engano"], deliberada: true, satisfacao: "ganhou o que queria (por um tempo)" },
    prazer: { nome: "prazer e conforto", definicao: "buscar o que é bom e evitar o desconforto", gatilhos: ["cansado", "gostoForte"], intensidade: 0.4, tracos: { autocontrole: -0.3 }, decaimento: 0.2, satisfazem: ["descanso"], categorias: ["descanso", "social"], deliberada: false, satisfacao: "está à vontade" }
  });
  var SINAIS = Object.freeze({
    corpoEmFalta: (c2) => [c2.necessidades.fisica ?? 0, "o corpo pede descanso"],
    faltaRecursos: (c2) => [c2.necessidades.material ?? 0, "faltam recursos"],
    solidao: (c2) => [c2.necessidades.social ?? 0, "está sozinho demais"],
    desejoForte: (c2) => {
      const [d2, v2] = topo(c2.desejos);
      return [d2 ? lim2((v2 - 5) / 5) : 0, d2 ? `deseja ${DESEJOS[d2]?.nome || d2}` : ""];
    },
    obrigacao: (c2) => {
      const [b, v2] = maior(c2.rel, (r) => Math.max(r.obrigacao || 0, r.divida || 0));
      return [lim2(v2 / 6), b ? `deve algo a ${c2.nomes[b] || b}` : ""];
    },
    papelDeDever: (c2) => [["mentor", "guardiao", "protetor", "curandeira", "curandeiro"].includes(c2.papel) ? 0.6 : 0, `o papel de ${c2.papel} obriga`],
    metaDeVida: (c2) => [c2.metas > 0 ? 0.7 : 0, "tem uma meta de vida"],
    alguemPrecisa: (c2) => {
      const [b, v2] = maior(c2.rel, (r) => r.afeto || 0);
      return [b && c2.feridos.includes(b) ? lim2(0.5 + v2 / 10) : lim2(v2 / 12), b ? `${c2.nomes[b] || b} pode precisar dele` : ""];
    },
    gratidao: (c2) => {
      const [b, v2] = maior(c2.rel, (r) => r.gratidao || 0);
      return [lim2(v2 / 6), b ? `recebeu ajuda de ${c2.nomes[b] || b}` : ""];
    },
    vinculoForte: (c2) => {
      const [b, v2] = maior(c2.rel, (r) => r.lealdade || r.afeto || 0);
      return [lim2(v2 / 8), b ? `está ligado a ${c2.nomes[b] || b}` : ""];
    },
    nomeManchado: (c2) => [lim2(-(c2.fama ?? 0) / 5), "o nome dele está manchado"],
    desejoHonra: (c2) => [lim2(((c2.desejos.honra ?? 0) - 5) / 5), "preza a honra"],
    ressentimento: (c2) => {
      const [b, v2] = maior(c2.rel, (r) => Math.max(r.ressentimento || 0, r.hostilidade || 0));
      return [lim2(v2 / 6), b ? `guarda rancor de ${c2.nomes[b] || b}` : ""];
    },
    temeAlguem: (c2) => {
      const [b, v2] = maior(c2.rel, (r) => r.medo || 0);
      return [lim2(v2 / 6), b ? `tem medo de ${c2.nomes[b] || b}` : ""];
    },
    ferido: (c2) => [c2.ferido ? 0.8 : 0, "está ferido"],
    impulsivo: (c2) => [lim2((c2.tracos.impulsividade ?? 0.5) * 1.6 - 0.6), "é de agir sem pensar"],
    repeticao: (c2) => [lim2(((c2.repeticao ?? 0) - 1) / 4), c2.acaoRepetida ? `vem fazendo sempre a mesma coisa (${fala(c2.acaoRepetida)})` : "vem fazendo sempre a mesma coisa"],
    // v4.98 · P18-A-03 (ajustado na v4.99): compulsão = o hábito que continua depois de agir contra o próprio valor (dissonância); rotina longa sozinha é hábito
    compulsao: (c2) => {
      const h2 = c2.acaoRepetida && (c2.habitos || []).includes(c2.acaoRepetida);
      const d2 = c2.dissonancias ?? 0;
      const v2 = h2 && d2 > 0 ? lim2(0.6 + d2 * 0.35 + Math.max(0, ((c2.repeticao ?? 0) - 4) / 6), 0, 1.6) : 0;
      return [v2, `não consegue parar de ${fala(c2.acaoRepetida || "repetir")}`];
    },
    // impulso disparado por algo que acabou de acontecer (um abalo, uma ferida), na medida da impulsividade
    provocado: (c2) => [lim2(((c2.abalo ?? 0) * 0.6 + (c2.ferido ? 0.3 : 0)) * (0.4 + (c2.tracos.impulsividade ?? 0.5))), (c2.abalo ?? 0) > 0 ? "reagiu na hora ao que acabou de acontecer" : "reagiu na hora à dor"],
    sobAutoridadeTemida: (c2) => {
      const [b, v2] = maior(c2.rel, (r) => Math.min(r.autoridade || 0, r.medo || 0));
      return [lim2(v2 / 4), b ? `${c2.nomes[b] || b} manda e ele teme` : ""];
    },
    naoEntende: (c2) => [Math.max(c2.necessidades.intelectual ?? 0, lim2((c2.tracos.curiosidade ?? 0.5) - 0.3)), "há algo que não entende"],
    valorForte: (c2) => {
      const [v2, n] = topo(Object.fromEntries(Object.entries(c2.padroes).map(([k, x]) => [k, Math.abs(x)])));
      return [v2 ? lim2((n - 6) / 4) : 0, v2 ? `acredita em ${v2}` : ""];
    },
    abalado: (c2) => [lim2((c2.abalo ?? 0) / 3), "acabou de passar por algo que o abalou"],
    costume: (c2) => [lim2(((c2.padroes.tradicao ?? 0) + (c2.padroes.obediencia ?? 0)) / 12), "é o que o costume manda"],
    ambicioso: (c2) => [lim2((c2.tracos.ambicao ?? 0.5) * 1.5 - 0.5), "quer subir"],
    cansado: (c2) => [lim2((c2.necessidades.fisica ?? 0) - 0.3), "quer conforto"],
    gostoForte: (c2) => {
      const [g, v2] = topo(c2.gostos);
      return [g ? lim2((v2 - 5) / 5) : 0, g ? `gosta de ${g}` : ""];
    }
  });
  var fala = (acao) => String(acao).replace(/_/g, " ").replace(/ G$/, " o protagonista");
  var topo = (o = {}) => Object.entries(o).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0] || [null, 0];
  var maior = (rel2 = {}, f) => {
    let m = [null, 0];
    for (const [b, r] of Object.entries(rel2).sort((x, y) => x[0].localeCompare(y[0]))) {
      const v2 = f(r);
      if (v2 > m[1]) m = [b, v2];
    }
    return m;
  };
  function validarFonte(f) {
    const e = [];
    if (!f || typeof f !== "object") return ["deve ser um objeto"];
    if (!Array.isArray(f.gatilhos) || !f.gatilhos.length) e.push('falta "gatilhos" (lista de sinais)');
    else for (const g of f.gatilhos) if (!SINAIS[g]) e.push(`gatilho desconhecido "${g}"`);
    if (f.intensidade != null && !(f.intensidade > 0 && f.intensidade <= 1)) e.push('"intensidade" deve estar entre 0 e 1');
    if (f.decaimento != null && !(f.decaimento >= 0 && f.decaimento <= 1)) e.push('"decaimento" deve estar entre 0 e 1');
    return e;
  }
  function intensidadeBase(f, tracos = {}) {
    const fin = (x, d2) => typeof x === "number" && Number.isFinite(x) ? x : d2;
    let v2 = fin(f.intensidade, 0);
    for (const [k, w] of Object.entries(f.tracos || {})) v2 *= 1 + fin(w, 0) * (Math.max(0, Math.min(1, fin(tracos[k], 0.5))) - 0.5) * 2;
    return lim2(v2);
  }
  function criarFontesAgente(fontes = FONTES, E2 = { at: {}, n: 0 }) {
    const at = E2.at;
    return {
      atualizar(c2, cap3) {
        for (const [id, f] of Object.entries(fontes)) {
          let melhor = [0, null];
          const base = intensidadeBase(f, c2.tracos);
          const pg = f.porCategoria ? {} : null;
          for (const g of f.gatilhos) {
            const [v2, txt] = SINAIS[g](c2);
            if (v2 > melhor[0]) melhor = [v2, txt];
            if (pg && v2 > 0.05) pg[g] = [r32(Math.min(1, base * v2)), txt];
          }
          const alvo = r32(Math.min(1, base * melhor[0]));
          const x = at[id];
          if (alvo > 0.05 && (!x || alvo >= x.i)) {
            if (!x || x.i < 0.05) E2.n++;
            at[id] = { i: alvo, gatilho: melhor[1], desde: x && x.i >= 0.05 ? x.desde : cap3, ultimo: cap3, ...pg ? { pg } : {} };
          } else if (x) {
            x.i = r32(x.i * (1 - f.decaimento));
            if (x.pg) for (const g of Object.keys(x.pg)) x.pg[g][0] = r32(x.pg[g][0] * (1 - f.decaimento));
            if (x.i < 0.02) delete at[id];
          }
        }
      },
      satisfazer(categoria, cap3) {
        const apagadas = [];
        for (const [id, f] of Object.entries(fontes)) if (at[id] && f.satisfazem.includes(categoria)) {
          at[id].i = r32(at[id].i * 0.4);
          if (at[id].pg) for (const g of Object.keys(at[id].pg)) at[id].pg[g][0] = r32(at[id].pg[g][0] * 0.4);
          at[id].satisfeita = cap3;
          apagadas.push(id);
        }
        return apagadas;
      },
      fonteDe(categoria, { meta = false, excluir = [] } = {}) {
        let m = null;
        for (const [id, x] of Object.entries(at)) {
          if (excluir.includes(id)) continue;
          const f = fontes[id];
          let i = x.i;
          let gat = x.gatilho;
          if (f.porCategoria) {
            const g = f.porCategoria[categoria];
            const sub2 = g && x.pg?.[g];
            if (sub2) {
              i = sub2[0];
              gat = sub2[1];
            } else i *= 0.25;
          }
          const v2 = i * (f.categorias.includes(categoria) || meta && f.movesMetas ? 1 : 0.25);
          if (!m || v2 > m.v || v2 === m.v && id < m.fonte) m = { fonte: id, v: v2, gatilho: gat, intensidade: i, deliberada: f.deliberada };
        }
        return m && m.v > 0 ? { fonte: m.fonte, nome: fontes[m.fonte].nome, gatilho: m.gatilho, intensidade: m.intensidade, deliberada: m.deliberada } : { fonte: "impulso", nome: fontes.impulso?.nome || "impulso", gatilho: "sem motivo maior: agiu no impulso", intensidade: 0, deliberada: false };
      },
      ativas(k = 3) {
        return Object.entries(at).sort((a, b) => b[1].i - a[1].i || a[0].localeCompare(b[0])).slice(0, k).map(([id, x]) => ({ fonte: id, intensidade: x.i, gatilho: x.gatilho, desde: x.desde }));
      },
      /** A ativação de uma fonte: { fonte, nome, intensidade, gatilho, deliberada } ou null. */
      ler(id) {
        const x = at[id];
        const f = fontes[id];
        return x && f ? { fonte: id, nome: f.nome, intensidade: x.i, gatilho: x.gatilho, deliberada: f.deliberada } : null;
      },
      ativacoes: () => E2.n,
      estado: () => E2
    };
  }

  // engine/src/psicologia.js
  var CAMADAS_PSIQUE = {
    temperamento: { escala: "vida", meiaVida: Infinity, taxa: 0.02 },
    personalidade: { escala: "vida", meiaVida: Infinity, taxa: 0.05 },
    valores: { escala: "vida", meiaVida: Infinity, taxa: 0.05 },
    moralidade: { escala: "vida", meiaVida: Infinity, taxa: 0.05 },
    identidade: { escala: "arco", meiaVida: 200, taxa: 0.2 },
    crencas: { escala: "arco", meiaVida: 120, taxa: 0.5 },
    necessidades: { escala: "capitulo", meiaVida: 2, taxa: 1 },
    desejos: { escala: "capitulo", meiaVida: 3, taxa: 1 },
    emocoes: { escala: "cena", meiaVida: 0.5, taxa: 1 },
    humor: { escala: "capitulo", meiaVida: 4, taxa: 0.3 },
    estadoPsicologico: { escala: "arco", meiaVida: 20, taxa: 0.5 },
    habitos: { escala: "arco", meiaVida: 60, taxa: 0.1 },
    medos: { escala: "arco", meiaVida: 80, taxa: 0.5 },
    traumas: { escala: "vida", meiaVida: 1e3, taxa: 0.3 },
    vieses: { escala: "vida", meiaVida: Infinity, taxa: 0.02 },
    autocontrole: { escala: "cena", meiaVida: 1, taxa: 1 },
    memoriaEmocional: { escala: "arco", meiaVida: 150, taxa: 0.4 },
    expectativas: { escala: "capitulo", meiaVida: 5, taxa: 0.6 },
    adaptacao: { escala: "arco", meiaVida: Infinity, taxa: 0.05 }
  };
  var TRACOS_PSIQUE = ["ambicao", "prudencia", "curiosidade", "empatia", "impulsividade", "agressividade", "honestidade", "lealdade", "orgulho", "disciplina", "paciencia", "sociabilidade", "criatividade", "risco", "competitividade"];
  var VIESES = ["confirmacao", "otimismo", "aversaoPerda", "ancoragem", "statusQuo"];
  var clamp = (x, a = -1, b = 1) => Math.max(a, Math.min(b, x));
  function criarPsique(perfil = {}, { nome = "personagem" } = {}) {
    var _a, _b, _c;
    const base = {}, desvio = {}, ultimo = {};
    const registro = [];
    for (const c2 of Object.keys(CAMADAS_PSIQUE)) {
      base[c2] = { ...perfil.base?.[c2] || {} };
      desvio[c2] = {};
      ultimo[c2] = {};
    }
    Object.assign(base.personalidade, Object.fromEntries(TRACOS_PSIQUE.map((t2) => [t2, perfil.tracos?.[t2] ?? 0.5])));
    Object.assign(base.valores, perfil.valores || {});
    Object.assign(base.temperamento, { reatividade: 0.5, energia: 0.5, ...perfil.temperamento || {} });
    Object.assign(base.vieses, Object.fromEntries(VIESES.map((v2) => [v2, perfil.vieses?.[v2] ?? 0.3])));
    (_a = base.autocontrole).reserva ?? (_a.reserva = 1);
    (_b = base.estadoPsicologico).estresse ?? (_b.estresse = 0);
    (_c = base.humor).valencia ?? (_c.valencia = 0);
    function ler(camada, chave2, cap3) {
      const C2 = CAMADAS_PSIQUE[camada];
      const b = base[camada][chave2] ?? 0;
      const d2 = desvio[camada][chave2] ?? 0;
      if (!d2) return +b.toFixed(4);
      const t2 = Math.max(0, cap3 - (ultimo[camada][chave2] ?? cap3));
      const f = C2.meiaVida === Infinity ? 1 : 0.5 ** (t2 / C2.meiaVida);
      return +(b + d2 * f).toFixed(4);
    }
    function estimular(camada, chave2, delta, cap3, motivo = null) {
      const C2 = CAMADAS_PSIQUE[camada];
      if (!C2) throw new Error(`camada desconhecida: ${camada}`);
      const atual = ler(camada, chave2, cap3) - (base[camada][chave2] ?? 0);
      const novo = atual + delta * C2.taxa;
      if (C2.meiaVida === Infinity) {
        base[camada][chave2] = +clamp((base[camada][chave2] ?? 0) + delta * C2.taxa, -1, 1.5).toFixed(4);
        desvio[camada][chave2] = 0;
      } else {
        desvio[camada][chave2] = +novo.toFixed(4);
        ultimo[camada][chave2] = cap3;
      }
      registro.push({ cap: cap3, camada, chave: chave2, delta: +(delta * C2.taxa).toFixed(4), motivo });
      return ler(camada, chave2, cap3);
    }
    function sentir(emocao, intensidade, cap3, motivo = null) {
      estimular("emocoes", emocao, intensidade, cap3, motivo);
      const val = ["alegria", "alivio", "orgulho", "esperanca"].includes(emocao) ? 1 : -1;
      estimular("humor", "valencia", val * intensidade, cap3, `emoção ${emocao}`);
      if (val < 0) estimular("estadoPsicologico", "estresse", intensidade * 0.6, cap3, `emoção ${emocao}`);
      if (val < 0 && ler("estadoPsicologico", "estresse", cap3) > 0.8) {
        estimular("traumas", motivo || emocao, 0.5, cap3, "estresse acumulado");
        if (ler("traumas", motivo || emocao, cap3) > 0.6) estimular("temperamento", "reatividade", 0.5, cap3, "trauma repetido");
      }
      estimular("memoriaEmocional", motivo || emocao, intensidade * val, cap3, motivo);
    }
    const traco = (t2, cap3) => ler("personalidade", t2, cap3);
    const estado2 = (cap3) => Object.fromEntries(Object.keys(CAMADAS_PSIQUE).map((c2) => [c2, Object.fromEntries([.../* @__PURE__ */ new Set([...Object.keys(base[c2]), ...Object.keys(desvio[c2])])].map((k) => [k, ler(c2, k, cap3)]))]));
    return { nome, ler, estimular, sentir, traco, estado: estado2, get registro() {
      return registro;
    } };
  }
  function criticoPsicologico(psi, acao, contexto = {}, cap3 = 0) {
    const t2 = acao.contra?.traco;
    if (!t2) return { ok: true, motivo: "a ação não contraria traço" };
    const forca = Math.abs(psi.traco(t2, cap3) - 0.5) * 2;
    if (forca < 0.4) return { ok: true, motivo: `${t2} é um traço fraco nesta pessoa (${forca.toFixed(2)}): agir contra não é sair do personagem` };
    const f = contexto.fonte;
    const fi = f && f.intensidade > 0 ? f.intensidade : 0;
    const fonteExp = f && fi ? [[f.deliberada === false ? `${f.nome || f.fonte} (${f.gatilho || "sem gatilho"})` : `motivação: ${f.nome || f.fonte} (${f.gatilho || "sem gatilho"})`, f.deliberada === false ? Math.min(1, fi * (1.15 - psi.ler("autocontrole", "reserva", cap3) * 0.3)) : fi * 0.9]] : [];
    const explicacao = [...fonteExp, ["motivação", contexto.motivacao || 0], ["emoção do momento", (contexto.emocao || 0) * (1 - psi.ler("autocontrole", "reserva", cap3) * 0.5)], ["pressão social", (contexto.pressao || 0) * psi.traco("sociabilidade", cap3)]].sort((a, b) => b[1] - a[1]);
    const peso = explicacao[0][1] + explicacao.slice(1).reduce((s, x) => s + x[1] * 0.3, 0);
    if (peso >= forca * 0.8) return { ok: true, motivo: `contraria ${t2} (${forca.toFixed(2)}), explicado por ${explicacao[0][0]} (${explicacao[0][1].toFixed(2)})` };
    return { ok: false, codigo: "PSI-FORA-DO-PERSONAGEM", motivo: `contraria ${t2} (${forca.toFixed(2)}) sem motivo no contexto (maior: ${explicacao[0][0]} ${explicacao[0][1].toFixed(2)})` };
  }

  // engine/src/porques.js
  var RAIZES = Object.freeze(["valor", "identidade", "necessidade", "instinto", "pressao"]);
  var NOME_RAIZ = Object.freeze({ valor: "valor", identidade: "identidade", necessidade: "necessidade básica", instinto: "instinto", pressao: "pressão externa" });
  var RAIZ_DA_FONTE = Object.freeze({
    necessidade: "necessidade",
    prazer: "instinto",
    impulso: "instinto",
    medo: "instinto",
    emocao: "instinto",
    habito: "instinto",
    dever: "pressao",
    norma: "pressao",
    coercao: "pressao",
    ideologia: "valor",
    justica: "valor",
    benevolencia: "valor",
    reciprocidade: "valor",
    desejo: "identidade",
    missao: "identidade",
    honra: "identidade",
    lealdade: "identidade",
    interesse: "identidade",
    curiosidade: "identidade"
  });

  // engine/src/agentes-base.js
  var TRACOS = ["ambicao", "curiosidade", "impulsividade", "prudencia", "empatia", "agressividade", "honestidade", "lealdade", "orgulho", "disciplina", "autocontrole", "inteligencia", "criatividade", "risco", "adaptabilidade", "sociabilidade", "paciencia", "competitividade"];
  var ADJ = {
    debochado: { orgulho: 0.2, impulsividade: 0.15, sociabilidade: 0.1, autocontrole: -0.1 },
    curioso: { curiosidade: 0.3, criatividade: 0.1 },
    curiosa: { curiosidade: 0.3, criatividade: 0.1 },
    protetor: { empatia: 0.2, lealdade: 0.2, agressividade: 0.05 },
    protetora: { empatia: 0.2, lealdade: 0.2 },
    severo: { disciplina: 0.25, autocontrole: 0.15, paciencia: -0.05, empatia: -0.05 },
    justo: { honestidade: 0.25, lealdade: 0.1 },
    justa: { honestidade: 0.25, lealdade: 0.1 },
    calmo: { paciencia: 0.25, autocontrole: 0.2, impulsividade: -0.2 },
    calma: { paciencia: 0.25, autocontrole: 0.2, impulsividade: -0.2 },
    "irônico": { inteligencia: 0.1, orgulho: 0.05, sociabilidade: -0.05 },
    "irônica": { inteligencia: 0.1, orgulho: 0.05, sociabilidade: -0.05 },
    "sério": { disciplina: 0.2, sociabilidade: -0.1, impulsividade: -0.1 },
    "séria": { disciplina: 0.2, sociabilidade: -0.1, impulsividade: -0.1 },
    leal: { lealdade: 0.3, honestidade: 0.1 },
    manipulador: { honestidade: -0.35, inteligencia: 0.2, empatia: -0.15, adaptabilidade: 0.15 },
    frio: { empatia: -0.3, autocontrole: 0.25, agressividade: 0.1 },
    fria: { empatia: -0.3, autocontrole: 0.25, agressividade: 0.1 },
    "pragmático": { prudencia: 0.15, adaptabilidade: 0.2, honestidade: -0.05 },
    desconfiado: { prudencia: 0.25, sociabilidade: -0.2 },
    desconfiada: { prudencia: 0.25, sociabilidade: -0.2 },
    ambicioso: { ambicao: 0.3, competitividade: 0.2 },
    ambiciosa: { ambicao: 0.3, competitividade: 0.2 }
  };
  var DES = {
    poder: { ambicao: 1, competitividade: 0.5 },
    independencia: { orgulho: 0.5, sociabilidade: -0.5 },
    curiosidade: { curiosidade: 1 },
    aceitacao: { sociabilidade: 1 },
    ordem: { disciplina: 1, prudencia: 0.5 },
    poupanca: { prudencia: 1 },
    honra: { honestidade: 0.5, orgulho: 0.5 },
    idealismo: { ambicao: 0.5 },
    contato: { sociabilidade: 1 },
    familia: { lealdade: 0.5, empatia: 0.5 },
    status: { competitividade: 1, orgulho: 0.5 },
    vinganca: { agressividade: 1 },
    exercicio: { disciplina: 0.5, risco: 0.5 },
    tranquilidade: { risco: -1, prudencia: 0.5, agressividade: -0.5 }
  };
  var VAL = {
    lealdade: { lealdade: 1 },
    justica: { honestidade: 0.5, empatia: 0.5 },
    disciplina: { disciplina: 1 },
    franqueza: { honestidade: 1 },
    cuidado: { empatia: 1 },
    contrato: { honestidade: 0.5, disciplina: 0.5 },
    piedade: { empatia: 1 },
    protecaoDosFortes: { empatia: -0.5, ambicao: 0.5 },
    tradicao: { adaptabilidade: -1 },
    obediencia: { disciplina: 0.5, adaptabilidade: -0.5 },
    verdade: { honestidade: 1 },
    liberdade: { adaptabilidade: 0.5 }
  };
  var lim3 = (x, a = 0.05, b = 0.95) => Math.max(a, Math.min(b, x));
  function chanceDeSucesso(prior, estimativa = { s: 0, f: 0 }, pratica = 0) {
    const fin = (x, d2) => typeof x === "number" && Number.isFinite(x) ? x : d2;
    const e = estimativa || { s: 0, f: 0 };
    const p0 = Math.max(0, Math.min(1, fin(prior, 0.5)));
    const s = Math.max(0, fin(e.s, 0)), f = Math.max(0, fin(e.f, 0));
    return Math.max(0, Math.min(0.97, (p0 * 2 + s) / (2 + s + f) + 0.04 * Math.min(4, Math.max(0, fin(pratica, 0)))));
  }
  function personalidadeDe(p, perfil = p?.perfil ?? null) {
    const t2 = Object.fromEntries(TRACOS.map((k) => [k, 0.5]));
    for (const a of p.tracos || []) for (const [k, d2] of Object.entries(ADJ[a] || {})) t2[k] += d2;
    for (const [d2, v2] of Object.entries(perfil?.desejos || {})) for (const [k, w] of Object.entries(DES[d2] || {})) t2[k] += (v2 - 5) * 0.03 * w;
    for (const [d2, v2] of Object.entries(perfil?.padroes || {})) for (const [k, w] of Object.entries(VAL[d2] || {})) t2[k] += v2 * 0.02 * w;
    for (const k of TRACOS) t2[k] = +lim3(t2[k]).toFixed(3);
    return t2;
  }

  // engine/src/agentes-fabrica-01.js
  var CONTRATO = Object.freeze({ "responsabilidade": "v4.87 · P05-F-01: a fama real de cada um (a soma dos atos públicos, testemunhados ou não) — a reputação pe; v4.88 · P05-F-02: o que A acha que B sente por ele — perc[A][B][dim] estima R[B][A][dim]; a percepção só s; v4.89 · P05-F-03: evolução gradual (por capítulo, cada par e dimensão muda no máximo LIMITE_GRADUAL pelo c; v4.5 · BUG-031: registros só do relatório — o que é de capítulos ≤ ateCap vira contagem (ficam os último; v4.23 · P05-A-01/03: ciclo BDI registrado (perceber → crenças → desejos → intenções → plano → ação → obser; v4.98 · P18-A-03: ação contra um traço forte passa pelo crítico psicológico com a fonte como contexto; imp", "modulo": "agentes-fabrica-01", "funcoes": ["parte1", "parte2", "parte3", "parte4", "parte5", "parte6", "parte7", "parte8", "parte9", "parte10", "parte11", "parte12", "parte13", "parte14", "parte15", "parte16", "parte17", "parte18", "parte19"], "obra": ["A", "AF0", "ARCO_AGENTE", "AVAL", "BDI", "CT", "DELIB", "DEV", "DIM_PERC", "ESCONDIDAS", "EVO", "FABRICAS", "LIMITE_CACHE_GOAP", "LIMITE_GRADUAL", "MOT", "NDG", "OPCOES_RESPOSTA", "P", "PERC", "PERS", "PLN", "PQ", "PQI", "PSI", "R", "RATR", "REAV", "REP", "TIPOS_PERSUASAO", "TRACO_DA_CATEGORIA", "ToM", "acoesLog", "acontecimentoDaAcao", "agenda", "aprendizados", "assinatura", "cacheGOAP", "cicatriz", "custoPara", "decisoesG", "dilemas", "fama", "filaG", "fontes", "fontesParaDeliberar", "gradual", "historicoPerc", "historicoRel", "idDe", "ids", "indicePQ", "inicial", "lidos", "limiarCompromisso", "limiteCacheGOAP", "motiv", "mudarRelacao", "nomeDe", "nucId", "nucleo", "perc", "percDe", "perfis", "presenca", "probPara", "rel", "rnd", "semente", "simulados", "tom", "tr", "transformadosLog", "vistosDev"], "capitulo": [] });

  // engine/src/agentes-fabrica-funcoes-01.js
  var CONTRATO2 = Object.freeze({ "responsabilidade": "instala as funções compactar, mudarRelacao, reputacao, conviver, fofocar, visibilidade, mudarPercepcao, divergencias, deEnredo, probPara, perceber, registrarCiclo, chancePersuasao, persuadir e mais 24", "modulo": "agentes-fabrica-funcoes-01", "funcoes": ["instalarFuncoes1"], "obra": ["A", "AF0", "AVAL", "BDI", "CT", "DEV", "DIM_PERC", "ESCONDIDAS", "EVO", "LIMITE_GRADUAL", "MOT", "P", "PERC", "PERS", "PLN", "PQ", "PSI", "R", "RATR", "REAV", "REP", "TIPOS_PERSUASAO", "TRACO_DA_CATEGORIA", "acoesLog", "aprender", "aprendizados", "atualizarFontes", "atualizarNecessidades", "candidatos", "chancePersuasao", "cicatriz", "compactar", "contextoFontes", "contraTraco", "conviver", "criterios", "custoDeAbandono", "custoDeAbandonoLigado", "deEnredo", "dilemas", "divergencias", "escolher", "escolher0", "evolucaoRelacional", "fama", "fofocar", "fonteDaEscolha", "fontes", "gradual", "historicoPerc", "historicoRel", "idDe", "ids", "indicePQ", "lidos", "limiarCompromisso", "marcarRelevante", "motiv", "mudarAtributo", "mudarPercepcao", "mudarRelacao", "mudarTraco", "nomeDe", "nucleo", "opcaoPsique", "paraCriterios", "perc", "percDe", "perceber", "perfis", "persuadir", "pesoPsique", "porqueDe", "praticar", "presenca", "probPara", "psiqueDe", "reavaliar", "registrarAtributo", "registrarAvaliacao", "registrarCiclo", "registrarDever", "registrarPlano", "rel", "reputacao", "rnd", "tom", "tr", "transformadosLog", "transmitir", "trocarIntencao", "utilidadePorCriterios", "visibilidade", "vistosDev"], "capitulo": [] });

  // engine/src/agentes-fabrica-funcoes-02.js
  var CONTRATO3 = Object.freeze({ "responsabilidade": "instala as funções passo, simular, interferenciaPara, devolver, noticiaDe, tendenciaResposta, registrarDeliberacao, decidirArco, deliberarCena, exportar", "modulo": "agentes-fabrica-funcoes-02", "funcoes": ["instalarFuncoes2"], "obra": ["A", "AF0", "ARCO_AGENTE", "AVAL", "BDI", "CT", "DELIB", "DEV", "EVO", "FABRICAS", "LIMITE_CACHE_GOAP", "LIMITE_GRADUAL", "MOT", "NDG", "OPCOES_RESPOSTA", "P", "PERC", "PERS", "PLN", "PQ", "PSI", "R", "RATR", "REAV", "REP", "ToM", "acoesLog", "acontecimentoDaAcao", "agenda", "aprender", "aprendizados", "assinatura", "atualizarFontes", "atualizarNecessidades", "cacheGOAP", "candidatos", "conflitoNaGeracao", "contraTraco", "conviver", "criterios", "custoDeAbandono", "custoDeAbandonoLigado", "custoPara", "decidirArco", "decisoesG", "deliberadorCriterios", "deliberarCena", "devolver", "dilemas", "divergencias", "escolher", "escolher0", "evolucaoRelacional", "exportar", "fama", "fatorPlanejamento", "filaG", "fofocar", "fontes", "fontesParaDeliberar", "historicoPerc", "historicoRel", "ids", "interferenciaPara", "janelaDilema", "limiarCompromisso", "motiv", "mudarRelacao", "mudarTraco", "nomeDe", "noticiaDe", "nucleo", "opcaoPsique", "paraCriterios", "passo", "perceber", "perfis", "pesoPsique", "planosDeMetas", "porqueDe", "praticar", "probPara", "psiqueDe", "registrarAtributo", "registrarCiclo", "registrarDeliberacao", "registrarPlano", "rnd", "simular", "tendenciaResposta", "tom", "transformadosLog", "trocarIntencao"], "capitulo": [] });

  // engine/src/dialogo.js
  var DICENDI_AMPLO = Object.freeze({
    informar: ["contou", "explicou", "disse", "relatou", "avisou"],
    solicitar: ["pediu", "disse", "quis saber"],
    concordar: ["concordou", "disse", "assentiu"],
    discordar: ["discordou", "rebateu", "objetou"],
    mentir: ["garantiu", "disse", "jurou"],
    desviar: ["desconversou", "disse", "mudou de assunto"],
    encerrar: ["encerrou", "disse", "arrematou"],
    agradecer: ["agradeceu", "disse"],
    justificar: ["se justificou", "respondeu", "explicou-se"]
  });
  var EXPRESSOES3 = { debochado: ["Relaxa.", "Fala sério.", "Que drama.", "Confia."], severo: ["Sem desculpas.", "De novo.", "Concentre-se."], formal: ["Com todo o respeito.", "Convém lembrar.", "Naturalmente."], frio: ["Tanto faz.", "Não importa.", "Trabalho é trabalho."], calmo: ["Calma.", "Tudo tem seu tempo.", "Pense nisso."], seco: ["Hm.", "Certo.", "Que seja."], ironica: ["Que surpresa.", "Claro, claro.", "Ótimo plano."] };
  var FORMAL_BASE = { formal: 0.9, severo: 0.7, frio: 0.55, calmo: 0.6, seco: 0.45, debochado: 0.15 };
  function perfilVoz(p, tr = personalidadeDe(p)) {
    const irono = (p.tracos || []).some((x) => /irônic|debochad/.test(x));
    const base = FORMAL_BASE[p.voz] ?? 0.5;
    const tipo = irono && p.voz !== "debochado" ? "ironica" : p.voz || "seco";
    const exprs = (EXPRESSOES3[tipo] || EXPRESSOES3.seco).slice(0, 3);
    return {
      formalidade: +Math.max(0, Math.min(1, base + 0.15 * (tr.disciplina - 0.5) - 0.1 * (tr.impulsividade - 0.5))).toFixed(2),
      extensao: +(0.3 + 0.5 * tr.sociabilidade + 0.2 * tr.inteligencia).toFixed(2),
      complexidade: +tr.inteligencia.toFixed(2),
      objetividade: +(1 - 0.5 * tr.sociabilidade).toFixed(2),
      ironia: irono ? 0.75 : 0.15,
      humor: +(p.voz === "debochado" ? 0.8 : 0.2 + 0.3 * tr.sociabilidade).toFixed(2),
      expressoes: exprs,
      hesitacao: +(0.4 * tr.prudencia + 0.3 * (1 - tr.risco) - 0.3 * tr.orgulho).toFixed(2),
      agressividade: +tr.agressividade.toFixed(2),
      argumentacao: tr.honestidade < 0.3 ? "manipulador" : ["mentor", "figurante"].includes(p.papel) || tr.orgulho > 0.7 ? "autoridade" : tr.inteligencia > 0.62 ? "racional" : tr.empatia > 0.6 ? "emocional" : "direto",
      sobPressao: tr.autocontrole > 0.62 ? "fecha" : tr.agressividade > 0.6 ? "ataca" : "hesita"
    };
  }
  var PAL = (l) => new RegExp(`(?<!\\p{L})(${l})(?!\\p{L})`, "u");
  var TIPOS_PERGUNTA = [
    ["lugar", PAL("onde|aonde|de onde|em que lugar|pra onde|para onde")],
    ["pessoa", PAL("quem|de quem|com quem")],
    ["tempo", PAL("quando|que horas|desde quando|até quando|em que dia")],
    ["causa", PAL("por que|por quê|pra quê|para quê")],
    ["quantidade", PAL("quanto|quantos|quantas")],
    ["modo", PAL("como")],
    ["coisa", PAL("o que|que coisa|qual|quais")]
  ];
  var SIM_NAO = PAL("você|tu|vocês|ele|ela|isso|já|ainda|vai|foi|é|está|tem|sabe|viu|ouviu|quer|pode");

  // engine/src/discurso.js
  var CONECTIVOS = {
    mas: ["contraste", "concessao"],
    "porém": ["contraste", "concessao"],
    "no entanto": ["contraste", "concessao"],
    entretanto: ["contraste", "concessao"],
    contudo: ["contraste", "concessao"],
    "só que": ["contraste"],
    "mesmo assim": ["concessao"],
    "ainda assim": ["concessao"],
    "apesar disso": ["concessao"],
    "por isso": ["consequencia"],
    portanto: ["consequencia", "resolucao"],
    "com isso": ["consequencia", "resolucao"],
    "por causa disso": ["consequencia"],
    "daí": ["consequencia"],
    porque: ["causa", "explicacao", "justificativa"],
    pois: ["causa", "explicacao", "justificativa"],
    afinal: ["justificativa", "explicacao"],
    "por exemplo": ["exemplificacao"],
    "ou seja": ["explicacao", "elaboracao"],
    "de fato": ["evidencia", "elaboracao"],
    "além disso": ["elaboracao"],
    "aliás": ["elaboracao"],
    "por fim": ["resolucao"],
    enfim: ["resolucao"],
    "no fim": ["resolucao"],
    "enquanto isso": ["sequencia"],
    "ao mesmo tempo": ["sequencia"]
  };
  var RE_CON = new RegExp(`^(${Object.keys(CONECTIVOS).sort((a, b) => b.length - a.length).join("|")})\\b,?\\s*`, "i");

  // engine/src/arcos.js
  var FORMAS2 = {
    ascensao: { nome: "Ascensão", descricao: "da má à boa sorte", f: (t2) => -Math.cos(Math.PI * t2) },
    declinio: { nome: "Declínio", descricao: "da boa à má sorte (tragédia)", f: (t2) => Math.cos(Math.PI * t2) },
    icaro: { nome: "Ícaro", descricao: "sobe e depois cai", f: (t2) => -Math.cos(2 * Math.PI * t2) },
    edipo: { nome: "Édipo", descricao: "cai, sobe e cai de novo", f: (t2) => Math.cos(3 * Math.PI * t2) },
    cinderela: { nome: "Cinderela", descricao: "sobe, cai e sobe", f: (t2) => -Math.cos(3 * Math.PI * t2) },
    homemNoBuraco: { nome: "Homem no buraco", descricao: "cai e depois sobe", f: (t2) => Math.cos(2 * Math.PI * t2) }
  };
  var NOMES_FORMAS = Object.keys(FORMAS2);

  // engine/src/semantica.js
  var CLASSE_VERBO = {};
  var grupo = (c2, ws) => {
    for (const w of ws.split(" ")) CLASSE_VERBO[w] = c2;
  };
  grupo("olhar", "olhar observar fitar encarar espiar mirar contemplar vigiar examinar estudar");
  grupo("pegar", "pegar segurar apanhar agarrar erguer recolher levantar tomar");
  grupo("largar", "largar soltar devolver pousar deixar abandonar");
  grupo("deslocar", "andar caminhar atravessar seguir ir voltar avançar contornar percorrer");
  grupo("apoiar", "sentar encostar apoiar recostar");
  grupo("respirar", "suspirar respirar bufar");
  grupo("rir", "rir sorrir gargalhar");
  grupo("pensar", "pensar lembrar imaginar refletir recordar");
  grupo("esperar", "esperar aguardar");
  grupo("tocar", "tocar alisar roçar acariciar apertar");
  grupo("limpar", "limpar esfregar varrer espanar polir");
  grupo("arrumar", "arrumar endireitar ajeitar organizar dobrar");
  grupo("girar", "girar virar rodar revirar");
  grupo("ouvir", "ouvir escutar");
  var CLASSE_NOME = {};
  for (const [c2, ws] of Object.entries({ janela: "janela vidraça", porta: "porta portão", vela: "vela lamparina lanterna", livro: "livro caderno diário", copo: "copo xícara caneca", chao: "chão piso assoalho" })) for (const w of ws.split(" ")) CLASSE_NOME[w] = c2;
  var VAZIAS3 = new Set("o a os as um uma uns umas de do da dos das em no na nos nas para pra com por pelo pela ao à e que se ele ela sua seu suas seus lhe mais muito pouco bem mal só já não sem até sobre entre como quando onde".split(" "));

  // engine/src/pacote-v2.js
  var FORMATO_PACOTE = 2;
  function paraFormatoDoMotor(p2) {
    if ((p2?.manifesto?.formato ?? 1) !== FORMATO_PACOTE) return p2;
    const { adaptadores = {}, marcos = [], misterios = [], fontes = [], afirmacoes, manifesto, ...resto } = structuredClone(p2);
    const { convertidoDe, ...man } = manifesto;
    const v1 = { manifesto: { ...man, formato: 1 }, ...resto, ...adaptadores.desconhecido || {} };
    const pil = adaptadores.piloto || {};
    if (pil.termos !== void 0) v1.vocabulario = { ...v1.vocabulario || {}, termos: pil.termos };
    if (pil.tecnicasPorPapel !== void 0) v1.poderes = { ...v1.poderes || {}, tecnicas: pil.tecnicasPorPapel };
    if (pil.plano !== void 0 || misterios.length) v1.cronologia = { ...v1.cronologia || {}, ...pil.plano !== void 0 ? { plano: pil.plano } : {}, ...misterios.length ? { misterio: misterios[0] } : {} };
    const comCena = marcos.filter((m) => m.cenaDoPlano);
    if (comCena.length) v1["eventos-canonicos"] = comCena.map((m) => ({ id: m.id, descricao: m.descricao, cap: m.janela?.cap, cena: m.cenaDoPlano, ...m.politica === "obrigatorio" ? { obrigatorio: true } : {} }));
    const lista5 = Array.isArray(fontes) ? fontes : Object.entries(fontes || {}).map(([id, f]) => ({ id, ...f }));
    const deSinais = lista5.filter((f) => Array.isArray(f?.gatilhos));
    if (deSinais.length) v1.fontes = Array.isArray(fontes) ? Object.fromEntries(deSinais.map((f) => [f.id, f])) : fontes;
    return v1;
  }

  // engine/src/dados/atributos.js
  var t = (id, efeitos) => ({ id, familia: "tracos", faixa: [0, 1], neutro: 0.5, sonda: "traco", efeitos });
  var v = (id, efeitos) => ({ id, familia: "valores", faixa: [-10, 10], neutro: 0, sonda: "valor", efeitos });
  var d = (id) => ({ id, familia: "desejos", faixa: [0, 10], neutro: 5, sonda: "desejo", efeitos: [{ em: "decisao", via: "personalidadeDe (DES) e fontes.desejoForte", descricao: "puxa os traços e acende a fonte desejo" }] });
  var c = (id) => ({ id, familia: "competencias", faixa: [0, 4], neutro: 0, sonda: "competencia", efeitos: [{ em: "decisao", via: "agentes.chanceDeSucesso", descricao: `a prática em ${id} aumenta a chance de sucesso estimada (e o que o agente escolhe tentar)` }] });
  var DEC = (via, descricao) => ({ em: "decisao", via, descricao });
  var FALA2 = (via, descricao) => ({ em: "fala", via, descricao });
  var PERC = (via, descricao) => ({ em: "percepcao", via, descricao });
  var EMO = (via, descricao) => ({ em: "emocao", via, descricao });
  var ATRIBUTOS = Object.freeze([
    // ── traços (18) ──
    t("ambicao", [DEC("criterios.pesosDoAgente", "pesa custo-benefício e custo de oportunidade"), DEC("fontes.interesse/desejo", "acende o interesse")]),
    t("curiosidade", [DEC("fontes.curiosidade", "acende a curiosidade"), DEC("agentes.necessidades", "aumenta a necessidade intelectual")]),
    t("impulsividade", [DEC("fontes.impulso", "acende o impulso"), FALA2("dialogo.perfilVoz", "menos formal"), DEC("criterios.pesosDoAgente", "pesa menos o risco e a reversibilidade")]),
    t("prudencia", [DEC("criterios.pesosDoAgente", "pesa o risco"), DEC("fontes.medo", "sente mais medo"), FALA2("dialogo.perfilVoz", "hesita mais")]),
    t("empatia", [DEC("fontes.benevolencia", "acende a benevolência"), DEC("criterios.pesosDoAgente", "pesa a moral"), FALA2("dialogo.perfilVoz", "argumenta pela emoção")]),
    t("agressividade", [DEC("fontes.justica", "acende a vingança"), FALA2("dialogo.perfilVoz", "fala agressiva; sob pressão ataca")]),
    t("honestidade", [DEC("criterios.pesosDoAgente", "pesa a moral"), FALA2("dialogo.perfilVoz", "abaixo de 0,3 argumenta como manipulador"), EMO("psicologia.criticoPsicologico", "mentir contraria o traço")]),
    t("lealdade", [DEC("fontes.lealdade/dever", "acende lealdade e dever"), DEC("criterios.pesosDoAgente", "pesa a moral")]),
    t("orgulho", [DEC("criterios.pesosDoAgente", "pesa identidade e reputação"), DEC("fontes.honra", "acende a honra"), FALA2("dialogo.perfilVoz", "hesita menos; argumenta pela autoridade")]),
    t("disciplina", [DEC("criterios.pesosDoAgente", "pesa viabilidade"), DEC("fontes.dever", "acende o dever"), FALA2("dialogo.perfilVoz", "mais formal")]),
    t("autocontrole", [DEC("fontes.impulso/emocao", "segura o impulso e a emoção do momento"), FALA2("dialogo.perfilVoz", "sob pressão se fecha")]),
    t("inteligencia", [DEC("criterios.pesosDoAgente", "pesa custo de oportunidade e viabilidade"), FALA2("dialogo.perfilVoz", "falas mais longas e complexas; argumenta pela razão")]),
    t("criatividade", [DEC("criterios.pesosDoAgente", "pesa a oportunidade")]),
    t("risco", [DEC("criterios.pesosDoAgente", "pesa menos o risco"), DEC("fontes.medo", "sente menos medo"), FALA2("dialogo.perfilVoz", "hesita menos")]),
    t("adaptabilidade", [DEC("criterios.pesosDoAgente", "pesa menos a identidade"), DEC("fontes.norma", "segue menos o costume")]),
    t("sociabilidade", [DEC("criterios.pesosDoAgente", "pesa a reputação"), FALA2("dialogo.perfilVoz", "fala mais, com mais humor, menos objetiva")]),
    t("paciencia", [DEC("criterios.pesosDoAgente", "pesa menos a urgência")]),
    t("competitividade", [DEC("fontes.interesse", "acende o interesse")]),
    // ── valores (12) ──
    ...["lealdade", "justica", "disciplina", "franqueza", "cuidado", "contrato", "piedade", "protecaoDosFortes", "tradicao", "obediencia", "verdade", "liberdade"].map((k) => v(k, [DEC("personalidadeDe (VAL)", "move os traços"), DEC("criterios.moral", "a opção que o fere perde nota moral"), DEC("fontes.ideologia", "valor forte acende a ideologia")])),
    // ── desejos (16) ──
    ...["poder", "independencia", "curiosidade", "aceitacao", "ordem", "poupanca", "honra", "idealismo", "contato", "familia", "status", "vinganca", "romance", "comer", "exercicio", "tranquilidade"].map(d),
    // ── necessidades (4 com efeito; as outras 4 em SEM_EFEITO) ──
    { id: "fisica", familia: "necessidades", faixa: [0, 1], neutro: 0, sonda: "necessidade", efeitos: [DEC("fontes.necessidade/prazer", "o corpo pede descanso; objetivo de descanso")] },
    { id: "material", familia: "necessidades", faixa: [0, 1], neutro: 0, sonda: "necessidade", efeitos: [DEC("fontes.necessidade/interesse", "faltam recursos; objetivo de trabalho")] },
    { id: "social", familia: "necessidades", faixa: [0, 1], neutro: 0, sonda: "necessidade", efeitos: [DEC("fontes.necessidade", "está sozinho demais; objetivo de convívio")] },
    { id: "intelectual", familia: "necessidades", faixa: [0, 1], neutro: 0, sonda: "necessidade", efeitos: [DEC("fontes.curiosidade", "há algo que não entende; objetivo de estudo")] },
    // ── medos (2) ──
    { id: "medoDeAlguem", familia: "medos", faixa: [0, 10], neutro: 0, sonda: "medo", alvo: "medo", efeitos: [DEC("fontes.medo", "tem medo de alguém")] },
    { id: "autoridadeTemida", familia: "medos", faixa: [0, 10], neutro: 0, sonda: "medo", alvo: "autoridade", efeitos: [DEC("fontes.coercao", "quem manda e é temido obriga")] },
    // ── hábitos (3) ──
    { id: "repeticao", familia: "habitos", faixa: [0, 10], neutro: 0, sonda: "habito", efeitos: [DEC("fontes.habito", "vem fazendo sempre a mesma coisa")] },
    { id: "habitoFormado", familia: "habitos", faixa: [0, 1], neutro: 0, sonda: "habito", efeitos: [DEC("agentes.passo", "a ação que virou hábito tem o hábito como fonte"), DEC("fontes.compulsao", "condição da compulsão")] },
    { id: "dissonancias", familia: "habitos", faixa: [0, 5], neutro: 0, sonda: "habito", efeitos: [DEC("fontes.compulsao", "o hábito que continua contra o valor vira compulsão"), EMO("psicologia.criticoPsicologico", "a compulsão explica agir contra o traço")] },
    // ── competências (12: a prática em cada tag de ação) ──
    ...["cuidado", "descanso", "engano", "estudo", "ideal", "investigar", "plano", "politica", "social", "trabalho", "treino", "violencia"].map(c),
    // ── crenças centrais (3) ──
    { id: "mentira", familia: "crencas", tipo: "texto", neutro: "", sonda: "crenca", efeitos: [FALA2("motivos.escolhaPelaCrenca", "a crença falsa aparece na recusa de ajuda"), PERC("motivos.lerFerida", "o outro lê o personagem por ela")] },
    { id: "ferida", familia: "crencas", tipo: "texto", neutro: "", sonda: "crenca", efeitos: [EMO("motivos.revelacao", "a autorrevelação nomeia a ferida")] },
    { id: "necessidade", familia: "crencas", tipo: "texto", neutro: "", sonda: "crenca", efeitos: [DEC("temas.temasDoPerfil", "a necessidade interna escolhe o tema da obra")] },
    // ── papéis (1, categórico) ──
    { id: "papel", familia: "papeis", valores: ["protagonista", "mentor", "aliado", "antagonista", "figurante"], neutro: "aliado", sonda: "papel", efeitos: [DEC("fontes.dever (papelDeDever)", "mentor obriga"), FALA2("dialogo.perfilVoz", "mentor e figurante argumentam pela autoridade"), DEC("motivos.gerarPerfil", "ferida, crença e arco do perfil gerado")] },
    // ── estilos (2) ──
    { id: "voz", familia: "estilos", valores: ["formal", "severo", "frio", "calmo", "seco", "debochado"], neutro: "seco", sonda: "estilo", efeitos: [FALA2("dialogo.perfilVoz", "formalidade, humor e expressões da fala")] },
    { id: "ironia", familia: "estilos", faixa: [0, 1], neutro: 0, sonda: "estilo", efeitos: [FALA2("dialogo.perfilVoz", "traço irônico ou debochado: fala irônica")] }
  ]);
  var SEM_EFEITO = Object.freeze({
    "necessidades.psicologica": "sobe com trauma não superado, mas nenhum objetivo, fonte ou critério a lê",
    "necessidades.emocional": "deriva com a empatia, mas nada a lê",
    "necessidades.existencial": "deriva com o tempo, mas nada a lê",
    "necessidades.estrategica": "só pesa dentro da utilidade do simulador (agentes.candidatos), sem sonda pura"
  });

  // engine/src/temas.js
  var TEMAS = {
    confianca: {
      nome: "confiança",
      polos: ["solidão", "confiança"],
      chaves: /confia|ningu[eé]m|sozinh|precisar de|depender|apeg|chegar perto|ajuda/i,
      padroes: ["lealdade", "cuidado"],
      cenas: { alianca: 1, cura: 0.8, conversa: 0.6, proposta: 0.5, pausa: 0.4 },
      pensamentos: { amizade: 1, identidade: 0.3 },
      motivos: {
        porta: {
          neg: ["{S} fechou a porta atrás de si sem olhar para trás, como fazia desde sempre.", "A porta do quarto ficou fechada a noite inteira, e ninguém bateu.", "{S} passou a tranca na porta antes de se deitar, mais por costume do que por medo."],
          pos: ["Dessa vez, {s} deixou a porta entreaberta.", "{S} não passou a tranca na porta; se alguém precisasse, que entrasse.", "Alguém bateu na porta, e {s} abriu sem perguntar quem era."]
        },
        mesa: {
          neg: ["{S} comeu de costas para a sala, no canto de sempre, e não sentiu falta de nada.", "Na mesa havia lugar para mais gente, mas {s} preferiu o canto de sempre."],
          pos: ["Alguém pôs mais um prato na mesa, e {s} não reclamou.", "{S} chegou para o lado no banco, e sobrou espaço para mais um."]
        }
      }
    },
    liberdade: {
      nome: "liberdade",
      polos: ["controle", "liberdade"],
      chaves: /livre|liberdade|regra|imposta|obedi|mandar|decidir sozinho/i,
      padroes: ["liberdade", "independencia"],
      cenas: { decisao: 1, politica: 0.8, segredo: 0.6, viagem: 0.5, portal: 0.5 },
      pensamentos: { meta: 1, determinacao: 0.6 },
      motivos: {
        ceu: {
          neg: ["Pela janela estreita, o céu parecia um pedaço recortado de outra coisa.", "{S} olhou para cima: o muro era mais alto do que o céu deixava ver."],
          pos: ["{S} olhou para o céu sem muro nenhum no caminho, e achou que dava para ir longe.", "O céu estava aberto de um lado a outro, e {s} não teve pressa de voltar para dentro."]
        }
      }
    },
    poder: {
      nome: "poder",
      polos: ["fraqueza", "força"],
      chaves: /forte|poder|valer|medir|energia/i,
      padroes: ["exercicio", "status"],
      cenas: { treino: 1, percepcao: 0.8, luta: 0.6 },
      pensamentos: { poder: 1, determinacao: 0.4 },
      motivos: {
        maos: {
          neg: ["{S} olhou para as próprias mãos e achou que eram pequenas demais para o que pediam delas.", "As mãos de {s} ainda tremiam um pouco, e ele as escondeu nos bolsos."],
          pos: ["{S} fechou as mãos devagar; já não tremiam.", "As mãos de {s} ficaram firmes, e ele não precisou olhar para elas."]
        }
      }
    },
    protecao: {
      nome: "proteção",
      polos: ["perda", "proteção"],
      chaves: /proteg|salvar|cuidar|morre|perder/i,
      padroes: ["protecaoDosFortes", "familia"],
      cenas: { ameaca: 0.9, cura: 0.8, luta: 0.6 },
      pensamentos: { medo: 1, identidade: 0.3 },
      motivos: {}
    },
    verdade: {
      nome: "verdade",
      polos: ["engano", "verdade"],
      chaves: /verdade|segredo|mentir|descobr|esconder/i,
      padroes: ["justica", "franqueza", "verdade"],
      cenas: { investigacao: 1, segredo: 0.9, conversa: 0.3 },
      pensamentos: { meta: 0.5 },
      motivos: {}
    },
    pertencimento: {
      nome: "pertencimento",
      polos: ["exclusão", "pertencimento"],
      chaves: /\bclã\b|fam[ií]lia|em casa|esperava|aceita|lugar/i,
      padroes: ["tradicao", "familia"],
      cenas: { politica: 0.7, conversa: 0.6, alianca: 0.6 },
      pensamentos: { identidade: 1 },
      motivos: {}
    }
  };
  function temasDoPerfil(perfil) {
    if (!perfil) return [];
    const pts = {};
    for (const [id, T2] of Object.entries(TEMAS)) {
      let s = 0;
      if (T2.chaves.test(perfil.necessidade || "")) s += 3;
      if (T2.chaves.test(perfil.mentira || "")) s += 2;
      if (T2.chaves.test(perfil.ferida || "")) s += 1;
      for (const v2 of Object.values(perfil.ser || {})) if (T2.chaves.test(v2)) s += 1;
      for (const p of T2.padroes) {
        const v2 = perfil.padroes?.[p] ?? perfil.desejos?.[p];
        if (v2 > 0) s += v2 / 9;
      }
      pts[id] = +s.toFixed(2);
    }
    return Object.entries(pts).filter(([, s]) => s > 0).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([id, s]) => ({ id, s }));
  }

  // engine/src/atributos.js
  var FAMILIAS4 = Object.freeze(["tracos", "valores", "necessidades", "desejos", "medos", "habitos", "competencias", "crencas", "papeis", "estilos"]);
  var EFEITOS2 = Object.freeze(["decisao", "fala", "percepcao", "emocao"]);
  var neutroTracos = () => Object.fromEntries(TRACOS.map((k) => [k, 0.5]));
  var ctxFontes = (extra = {}) => ({ necessidades: { fisica: 0, material: 0, social: 0, intelectual: 0 }, tracos: neutroTracos(), desejos: {}, gostos: {}, padroes: {}, papel: "aliado", metas: 0, rel: {}, nomes: { Y: "Yara" }, feridos: [], ferido: false, fama: 0, repeticao: 0, acaoRepetida: null, habitos: [], dissonancias: 0, abalo: 0, ...extra });
  var fontesDe = (ctx) => {
    const E2 = { at: {}, n: 0 };
    criarFontesAgente(FONTES, E2).atualizar(ctx, 1);
    return Object.fromEntries(Object.entries(E2.at).map(([k, x]) => [k, [x.i, x.gatilho]]));
  };
  var OPCAO_MORAL = (k) => ({ descricao: "x", valores: { [k]: -1 } });
  var SONDAS = Object.freeze({
    traco: (dim, x) => {
      const tr = { ...neutroTracos(), [dim.id]: x };
      const ps = criarPsique({ tracos: { [dim.id]: x } });
      return {
        decisao: [pesosDoAgente({ tracos: tr }), Object.fromEntries(Object.entries(FONTES).map(([k, f]) => [k, intensidadeBase(f, tr)])), fontesDe(ctxFontes({ tracos: tr, necessidades: { fisica: 0.6, material: 0.6, social: 0.6, intelectual: 0.6 }, abalo: 1, rel: { Y: { medo: 5, afeto: 5, ressentimento: 5, lealdade: 5 } }, padroes: { tradicao: 8 } }))],
        fala: perfilVoz({ nome: "x", papel: "aliado", tracos: [] }, tr),
        emocao: criticoPsicologico(ps, { contra: { traco: dim.id } }, { motivacao: 0.4 }).ok
      };
    },
    valor: (dim, x) => ({ decisao: [personalidadeDe({ tracos: [] }, { padroes: { [dim.id]: x }, desejos: {} }), avaliarOpcao(OPCAO_MORAL(dim.id), { tracos: neutroTracos(), padroes: { [dim.id]: x } }).criterios.moral.nota, fontesDe(ctxFontes({ padroes: { [dim.id]: x } }))] }),
    desejo: (dim, x) => ({ decisao: [personalidadeDe({ tracos: [] }, { desejos: { [dim.id]: x }, padroes: {} }), fontesDe(ctxFontes({ desejos: { [dim.id]: x } }))] }),
    necessidade: (dim, x) => ({ decisao: fontesDe(ctxFontes({ necessidades: { fisica: 0, material: 0, social: 0, intelectual: 0, [dim.id]: x } })) }),
    medo: (dim, x) => ({ decisao: fontesDe(ctxFontes({ rel: { Y: dim.alvo === "autoridade" ? { autoridade: x, medo: 6 } : { [dim.alvo]: x } } })) }),
    habito: (dim, x) => {
      const ctx = ctxFontes(dim.id === "repeticao" ? { repeticao: x, acaoRepetida: "beber" } : dim.id === "habitoFormado" ? { repeticao: 6, acaoRepetida: "beber", habitos: x ? ["beber"] : [], dissonancias: 2 } : { repeticao: 6, acaoRepetida: "beber", habitos: ["beber"], dissonancias: x });
      const E2 = { at: {}, n: 0 };
      const F2 = criarFontesAgente(FONTES, E2);
      F2.atualizar(ctx, 1);
      return { decisao: Object.fromEntries(Object.entries(E2.at).map(([k, y]) => [k, [y.i, y.gatilho]])), emocao: criticoPsicologico(criarPsique({ tracos: { disciplina: 0.9 } }), { contra: { traco: "disciplina" } }, { fonte: F2.ler("habito") }).ok };
    },
    competencia: (dim, x) => ({ decisao: chanceDeSucesso(0.5, { s: 0, f: 0 }, x) }),
    crenca: (dim, x) => {
      const perfil = { desejos: {}, padroes: {}, ser: { a: "viver" }, ferida: "perdeu alguém", mentira: "ninguém ajuda de graça", necessidade: "aprender a viver em paz", [dim.id]: x };
      const MOT = criarMotivos({ G: { id: "G", nome: "G" } }, () => 0, (l) => l[0], () => null, { G: perfil });
      return { fala: MOT.escolhaPelaCrenca("G", "G"), percepcao: MOT.lerFerida("G", "O", "G"), emocao: MOT.revelacao("G", "G"), decisao: temasDoPerfil(perfil) };
    },
    papel: (dim, x) => ({ decisao: [fontesDe(ctxFontes({ papel: x })), gerarPerfil({ nome: "Fulano", papel: x, metas: ["proteger a irmã"] })], fala: perfilVoz({ nome: "x", papel: x, tracos: [] }, neutroTracos()).argumentacao }),
    estilo: (dim, x) => ({ fala: dim.id === "voz" ? perfilVoz({ nome: "x", papel: "aliado", voz: x, tracos: [] }, neutroTracos()) : perfilVoz({ nome: "x", papel: "aliado", voz: "seco", tracos: x ? ["irônico"] : [] }, neutroTracos()) })
  });
  function validarDimensao(dim) {
    const e = [];
    if (!dim || typeof dim !== "object") return ["deve ser um objeto"];
    if (!dim.id || typeof dim.id !== "string") e.push('falta "id"');
    if (!FAMILIAS4.includes(dim.familia)) e.push(`família desconhecida: ${dim.familia}`);
    if (!SONDAS[dim.sonda]) e.push(`sonda desconhecida: ${dim.sonda}`);
    if (!dim.valores && dim.tipo !== "texto" && !(Array.isArray(dim.faixa) && dim.faixa.length === 2 && dim.faixa[0] < dim.faixa[1])) e.push('falta "faixa" [mínimo, máximo] (ou "valores", ou tipo texto)');
    if (!Array.isArray(dim.efeitos) || !dim.efeitos.length) e.push("falta efeito causal declarado");
    else for (const x of dim.efeitos) {
      if (!EFEITOS2.includes(x.em)) e.push(`efeito em lugar desconhecido: ${x.em}`);
      if (!x.via || !x.descricao) e.push('efeito sem "via" ou sem "descricao"');
    }
    return e;
  }

  // engine/src/pacotes.js
  var VERSAO_FORMATO_PACOTE = 1;
  var PAPEIS_PILOTO = { G: ["protagonista", "m"], M: ["mentor", "m"], B: ["aliado", "f"], B2: ["aliado", "m"], A: ["antagonista", "m"], A2: ["antagonista", "m"], X: ["figurante", "m"] };
  var AMBIENTES = ["casa", "jardim", "ruina", "mato", "escola", "rua", "campo"];
  var TIPOS_CENA_LUGAR = ["interior", "treino", "luta", "investigacao", "politica", "segredo", "cura", "viagem", "pausa", "conversa", "percepcao"];
  var EIXOS_REGRAS = ["energia", "magia", "fisica", "biologia", "tecnologia", "cosmologia", "dimensoes", "cronologia"];
  var ehTexto = (x) => typeof x === "string" && x.trim().length > 0;
  var listaDeTextos = (x, min = 1) => Array.isArray(x) && x.length >= min && x.every(ehTexto);
  function validarPacote(p) {
    const E2 = [];
    const err = (arquivo, caminho, mensagem) => E2.push({ arquivo, caminho, mensagem });
    if (!p || typeof p !== "object") return [{ arquivo: "-", caminho: "-", mensagem: "o pacote precisa ser um objeto com um campo por arquivo (manifesto, personagens, lugares…)" }];
    for (const a of ["manifesto", "personagens", "lugares", "poderes", "regras", "vocabulario"]) if (p[a] == null && !(p.manifesto?.enredo === "generico" && ["poderes", "vocabulario"].includes(a))) err(a + ".json", "-", `arquivo obrigatório ausente: ${a}.json`);
    if (p.atributos != null) {
      if (!Array.isArray(p.atributos)) err("atributos.json", "-", "deve ser uma lista de dimensões");
      else p.atributos.forEach((d2, i) => {
        for (const m2 of validarDimensao(d2)) err("atributos.json", d2?.id || String(i), m2);
      });
    }
    if (p.perfis != null) {
      if (typeof p.perfis !== "object" || Array.isArray(p.perfis)) err("perfis.json", "-", "deve ser um objeto { id: perfil }");
      else for (const [id, f] of Object.entries(p.perfis)) {
        if (!f || typeof f.desejos !== "object" || Array.isArray(f.desejos)) err("perfis.json", id, 'falta "desejos" (objeto desejo → 0–10)');
        if (!f?.ser || typeof f.ser !== "object" || !Object.keys(f.ser).length) err("perfis.json", id, 'falta "ser" (ao menos uma identidade)');
        if (f?.arco != null && !["positivo", "negativo", "plano"].includes(f.arco)) err("perfis.json", id + ".arco", "deve ser positivo, negativo ou plano");
      }
    }
    if (p.fontes != null) {
      if (typeof p.fontes !== "object" || Array.isArray(p.fontes)) err("fontes.json", "-", "deve ser um objeto { id: fonte }");
      else for (const [id, f] of Object.entries(p.fontes)) for (const m2 of validarFonte(f)) err("fontes.json", id, m2);
    }
    if (p.criterios != null) {
      if (typeof p.criterios !== "object" || Array.isArray(p.criterios)) err("criterios.json", "-", "deve ser um objeto { id: critério }");
      else for (const [id, c2] of Object.entries(p.criterios)) {
        if (!c2 || typeof c2.entrada !== "string") err("criterios.json", id, 'falta "entrada" (o campo da opção que o critério lê)');
        if (c2?.peso != null && !(typeof c2.peso === "number" && c2.peso > 0)) err("criterios.json", id + ".peso", "deve ser um número > 0");
      }
    }
    if (p.acoes != null) {
      const { operadores, realizacoes } = acoesDoPacote(p);
      operadores.forEach((o, k) => {
        for (const m2 of validarOperador(o)) err("acoes.json", `operadores[${k}]`, m2);
        if (OPERADORES.some((g) => g.id === o.id)) err("acoes.json", `operadores[${k}].id`, `${o.id} já é um operador genérico; use outro id ou só "realizacoes"`);
      });
      (p.acoes.leis || []).forEach((l, k) => {
        const todos = [...OPERADORES, ...operadores];
        if (!/^[a-z_]{2,40}$/.test(l.id || "")) err("acoes.json", `leis[${k}].id`, "id da lei: letras minúsculas e _");
        for (const o of l.proibe || []) if (!todos.some((x) => x.id === o)) err("acoes.json", `leis[${k}].proibe`, `operador desconhecido: ${o}`);
        for (const [o, cs] of Object.entries(l.exige || {})) {
          if (!todos.some((x) => x.id === o)) err("acoes.json", `leis[${k}].exige.${o}`, `operador desconhecido: ${o}`);
          for (const c2 of cs) if (!CONDICOES.has(c2.tipo)) err("acoes.json", `leis[${k}].exige.${o}`, `condição desconhecida: ${c2.tipo}`);
        }
      });
      const sis = p.acoes.sistema;
      if (sis && !operadores.some((o) => o.id === sis.operador)) err("acoes.json", "sistema.operador", `operador do sistema de poder não declarado: ${sis.operador}`);
      for (const id of Object.keys(realizacoes)) if (!OPERADORES.some((g) => g.id === id) && !operadores.some((o) => o.id === id)) err("acoes.json", `realizacoes.${id}`, `operador desconhecido: ${id}`);
    }
    const m = p.manifesto || {};
    if (!/^[a-z0-9-]{2,40}$/.test(m.id || "")) err("manifesto.json", "id", 'id obrigatório: letras minúsculas, números e hífen (ex.: "ilhas-de-sal")');
    if (!ehTexto(m.nome)) err("manifesto.json", "nome", "nome obrigatório (como o universo aparece para o leitor)");
    if (!/^\d+\.\d+\.\d+$/.test(m.versao || "")) err("manifesto.json", "versao", "versão no formato 1.0.0");
    if (m.formato !== VERSAO_FORMATO_PACOTE) err("manifesto.json", "formato", `formato de pacote esperado: ${VERSAO_FORMATO_PACOTE}`);
    if (!["piloto", "generico"].includes(m.enredo)) err("manifesto.json", "enredo", 'enredo suportado: "piloto" (esqueleto do piloto com o vocabulário do pacote) ou "generico" (enredo por funções de cena, sem papéis fixos)');
    const GEN = m.enredo === "generico";
    if (!ehTexto(m.energia)) err("manifesto.json", "energia", 'nome da energia do universo (ex.: "energia amaldiçoada", "mana")');
    const elenco = Array.isArray(p.personagens) ? p.personagens : [];
    if (!Array.isArray(p.personagens)) err("personagens.json", "-", "personagens.json deve ser uma lista");
    const ids = /* @__PURE__ */ new Set();
    elenco.forEach((x, i) => {
      const c2 = `[${i}]`;
      if (!ehTexto(x.id)) err("personagens.json", c2 + ".id", "cada personagem precisa de id");
      else if (ids.has(x.id)) err("personagens.json", c2 + ".id", `id repetido: ${x.id}`);
      else ids.add(x.id);
      if (!ehTexto(x.nome)) err("personagens.json", c2 + ".nome", "cada personagem precisa de nome");
      if (!["m", "f"].includes(x.genero)) err("personagens.json", c2 + ".genero", 'gênero "m" ou "f"');
      if (!ehTexto(x.papel)) err("personagens.json", c2 + ".papel", "papel obrigatório (protagonista, mentor, aliado, antagonista, figurante)");
      if (!listaDeTextos(x.tracos)) err("personagens.json", c2 + ".tracos", "pelo menos um traço");
      if (!listaDeTextos(x.metas)) err("personagens.json", c2 + ".metas", "pelo menos uma meta");
      if (!ehTexto(x.voz)) err("personagens.json", c2 + ".voz", "voz obrigatória (debochado, severo, seco, calmo, frio, formal…)");
    });
    if (GEN && !elenco.some((x) => x.papel === "protagonista")) err("personagens.json", "-", 'o enredo "generico" precisa de pelo menos um personagem com papel "protagonista"');
    if (m.enredo === "piloto") for (const [id, [papel, g]] of Object.entries(PAPEIS_PILOTO)) {
      const x = elenco.find((y) => y.id === id);
      if (!x) err("personagens.json", id, `o enredo "piloto" precisa do papel ${id} (${papel}, gênero ${g})`);
      else {
        if (x.papel !== papel) err("personagens.json", id + ".papel", `no enredo "piloto", ${id} é ${papel}`);
        if (x.genero !== g) err("personagens.json", id + ".genero", `no enredo "piloto", ${id} tem gênero ${g} (as falas e pronomes do esqueleto dependem disso)`);
      }
    }
    const lugares = Array.isArray(p.lugares) ? p.lugares : [];
    if (lugares.length < 3) err("lugares.json", "-", "pelo menos 3 lugares");
    const nomesL = /* @__PURE__ */ new Set();
    lugares.forEach((l, i) => {
      const c2 = `[${i}]`;
      if (!ehTexto(l.nome)) err("lugares.json", c2 + ".nome", "lugar sem nome");
      nomesL.add(l.nome);
      if (!Array.isArray(l.amb) || !l.amb.length || l.amb.some((a) => !(GEN ? ehTexto(a) : AMBIENTES.includes(a)))) err("lugares.json", c2 + ".amb", `ambiente entre: ${AMBIENTES.join(", ")}`);
      for (const k of ["som", "cheiro", "luz", "tato"]) if (!listaDeTextos(l[k])) err("lugares.json", `${c2}.${k}`, `lugar "${l.nome}" sem ${k} (lista de frases curtas)`);
    });
    for (const a of AMBIENTES) if (!lugares.some((l) => l.amb?.includes(a)) && m.enredo === "piloto") err("lugares.json", "-", `o enredo "piloto" usa um lugar de ambiente "${a}"`);
    const pod = p.poderes || {};
    if (GEN && p.poderes == null) {
    } else if (!pod.tecnicas || typeof pod.tecnicas !== "object") err("poderes.json", "tecnicas", 'tecnicas: objeto com uma lista por id de personagem (e "inimigo")');
    else for (const [k, ts] of Object.entries(pod.tecnicas)) (ts || []).forEach((t2, i) => {
      if (!ehTexto(t2.nome) || !ehTexto(t2.efeito) || !["ataque", "defesa", "percepcao", "cura", "movimento"].includes(t2.tipo) || typeof t2.custo !== "number") err("poderes.json", `tecnicas.${k}[${i}]`, "técnica precisa de nome, tipo (ataque, defesa, percepcao, cura, movimento), custo numérico e efeito");
      if (t2.sistema && !ehTexto(t2.sistema)) err("poderes.json", `tecnicas.${k}[${i}].sistema`, "sistema deve ser texto");
    });
    if (m.enredo === "piloto" && pod.tecnicas) {
      const g = pod.tecnicas.G || [];
      for (const t2 of ["defesa", "percepcao"]) if (!g.some((x) => x.tipo === t2)) err("poderes.json", "tecnicas.G", `o enredo "piloto" precisa de uma técnica de ${t2} do protagonista`);
      if (!(pod.tecnicas.inimigo || []).length) err("poderes.json", "tecnicas.inimigo", "técnicas do inimigo genérico");
    }
    if (!GEN && !listaDeTextos(pod.inimigoGenerico)) err("poderes.json", "inimigoGenerico", 'lista de nomes do inimigo genérico ("a criatura"…)');
    const r = p.regras || {};
    for (const e of EIXOS_REGRAS) if (r[e] == null) err("regras.json", e, `regra ausente: ${e} (objeto com "tipo" e, se quiser, "tags")`);
    else if (!ehTexto(r[e].tipo)) err("regras.json", e + ".tipo", `regras.${e}.tipo deve ser texto (ex.: "energia interior")`);
    const v2 = p.vocabulario || {};
    if (v2.termos && typeof v2.termos !== "object") err("vocabulario.json", "termos", 'termos: objeto termo-do-piloto → { "t": termo, "g": "m"|"f" }');
    for (const [k, x] of Object.entries(v2.termos || {})) if (!ehTexto(x?.t) || x.g && !["m", "f"].includes(x.g)) err("vocabulario.json", `termos["${k}"]`, 'cada termo precisa de "t" (texto) e, se mudar o gênero, "g"');
    if (!GEN && (!v2.figurantes || AMBIENTES.some((a) => !listaDeTextos(v2.figurantes[a])))) err("vocabulario.json", "figurantes", `figurantes por ambiente (${AMBIENTES.join(", ")})`);
    if (GEN && !v2.lugaresPorCena) {
    } else if (!v2.lugaresPorCena) err("vocabulario.json", "lugaresPorCena", `lugares por tipo de cena (${TIPOS_CENA_LUGAR.join(", ")})`);
    else for (const t2 of TIPOS_CENA_LUGAR) {
      const l = v2.lugaresPorCena[t2];
      if (!listaDeTextos(l)) err("vocabulario.json", `lugaresPorCena.${t2}`, `lista de lugares para cenas de ${t2}`);
      else for (const n of l) if (!nomesL.has(n)) err("vocabulario.json", `lugaresPorCena.${t2}`, `lugar "${n}" não existe em lugares.json`);
    }
    if (v2.nomes && (!listaDeTextos(v2.nomes.silabas, 6) || !listaDeTextos(v2.nomes.finais, 2))) err("vocabulario.json", "nomes", "nomes: { silabas: [≥6], finais: [≥2] } para gerar nomes no estilo do universo");
    (p["eventos-canonicos"] || []).forEach((e, i) => {
      if (!ehTexto(e.id) || !Number.isInteger(e.cap) || !ehTexto(e.descricao) || !ehTexto(e.cena)) err("eventos-canonicos.json", `[${i}]`, "evento canônico precisa de id, cap (inteiro), cena (tipo de cena) e descricao");
    });
    const cr = p.cronologia || {};
    if (cr.plano && (!Array.isArray(cr.plano) || cr.plano.some((x) => !ehTexto(x.titulo) || !Array.isArray(x.cenas)))) err("cronologia.json", "plano", "plano: lista de capítulos com titulo e cenas");
    return E2;
  }
  var PacoteInvalido = class extends Error {
    constructor(id, erros) {
      super(`pacote "${id}" inválido:
` + erros.map((e) => `  · ${e.arquivo} › ${e.caminho}: ${e.mensagem}`).join("\n"));
      this.erros = erros;
    }
  };
  function carregarPacote(p) {
    if (p?.manifesto?.formato === 2) p = paraFormatoDoMotor(p);
    const erros = validarPacote(p);
    if (erros.length) throw new PacoteInvalido(p?.manifesto?.id || "?", erros);
    const m = p.manifesto, v2 = p.vocabulario || {};
    return {
      id: m.id,
      nome: m.nome,
      versao: m.versao,
      enredo: m.enredo,
      energia: m.energia,
      descricao: m.descricao || "",
      generoNarrativo: m.generoNarrativo || null,
      metasDiretor: m.metasDiretor || null,
      // v4.76 · P07-B-02: gênero e metas do diretor (opcionais)
      inimigoGenerico: p.poderes?.inimigoGenerico ?? [],
      tecnicas: p.poderes?.tecnicas ?? {},
      lugares: p.lugares,
      elenco: p.personagens,
      figurantes: v2.figurantes,
      lugaresPorCena: v2.lugaresPorCena,
      termos: v2.termos || {},
      familia: v2.familia || null,
      nomesGerador: v2.nomes || null,
      regras: p.regras,
      faccoes: p.faccoes || [],
      entidades: p.entidades || [],
      eventosCanonicos: p["eventos-canonicos"] || [],
      plano: p.cronologia?.plano || null,
      misterio: p.cronologia?.misterio || null,
      origem: p
    };
  }
  var DET_M2F = { o: "a", os: "as", um: "uma", uns: "umas", do: "da", dos: "das", no: "na", nos: "nas", ao: "à", aos: "às", pelo: "pela", pelos: "pelas", num: "numa", dum: "duma", este: "esta", estes: "estas", esse: "essa", esses: "essas", aquele: "aquela", aqueles: "aquelas", deste: "desta", desse: "dessa", daquele: "daquela", neste: "nesta", nesse: "nessa", naquele: "naquela", seu: "sua", seus: "suas", meu: "minha", meus: "minhas", teu: "tua", nosso: "nossa", nossos: "nossas", todo: "toda", todos: "todas", outro: "outra", outros: "outras", algum: "alguma", nenhum: "nenhuma", próprio: "própria", mesmo: "mesma", velho: "velha", novo: "nova", antigo: "antiga", primeiro: "primeira", último: "última", pequeno: "pequena", único: "única", cujo: "cuja", qualquer: "qualquer" };
  var DET_F2M = Object.fromEntries(Object.entries(DET_M2F).map(([a, b]) => [b, a]));

  // engine/src/criatividade.js
  var PECAS2 = {
    acoes: {
      investigar: { tipo: "investigacao", precisa: [], lugar: ["ruina", "rua", "mato", "casa"], verbo: "seguir um rastro" },
      proteger: { tipo: "luta", precisa: ["defesa"], lugar: ["rua", "ruina", "mato", "campo"], verbo: "proteger alguém" },
      treinar: { tipo: "treino", precisa: [], lugar: ["campo", "jardim", "escola"], verbo: "treinar" },
      negociar: { tipo: "politica", precisa: [], lugar: ["casa", "escola"], verbo: "negociar" },
      esconder: { tipo: "segredo", precisa: [], lugar: ["casa", "jardim", "ruina"], verbo: "esconder uma prova" },
      perceber: { tipo: "percepcao", precisa: ["percepcao"], lugar: ["jardim", "casa", "rua", "ruina"], verbo: "perceber o que os outros não veem" },
      cuidar: { tipo: "cura", precisa: [], lugar: ["escola", "casa"], verbo: "cuidar de um ferido" },
      atravessar: { tipo: "viagem", precisa: [], lugar: ["mato", "rua", "jardim"], verbo: "atravessar território alheio" }
    },
    obstaculos: ["alguém vigia o lugar", "o tempo é curto", "um aliado discorda", "o caminho está fechado", "quem sabe a verdade mente", "o poder falha na hora", "há testemunhas demais", "o preço é alto"],
    consequencias: ["uma pista nova", "uma dívida com alguém", "um ferimento", "uma aliança frágil", "um segredo exposto", "uma suspeita a mais", "um inimigo que lembra", "uma promessa feita"]
  };
  var assinaturaSit = (s) => [s.agente, s.acao, s.alvo || "-", s.amb, s.obstaculo, s.consequencia];
  function jaccard(a, b) {
    const A = new Set(a), B = new Set(b);
    let i = 0;
    for (const x of A) if (B.has(x)) i++;
    return i / (A.size + B.size - i || 1);
  }
  function validarSituacao(s, { P: P5 = {}, U = {}, historico = [] } = {}) {
    const prob = [];
    const ac = PECAS2.acoes[s.acao];
    if (!ac) prob.push(`ação desconhecida: ${s.acao}`);
    for (const id of [s.agente, s.alvo].filter(Boolean)) {
      if (!P5[id]) prob.push(`personagem inexistente: ${id}`);
      else if (P5[id].vivo === false) prob.push(`${P5[id].nome} está morto`);
    }
    if (s.agente && s.alvo && s.agente === s.alvo) prob.push("agente e alvo são a mesma pessoa");
    if (ac) {
      if (!ac.lugar.includes(s.amb)) prob.push(`"${ac.verbo}" não cabe num lugar de ambiente ${s.amb}`);
      const tecs = U.tecnicas?.[s.agente] || [];
      for (const t2 of ac.precisa) if (!tecs.some((x) => x.tipo === t2 && x.funciona !== false)) prob.push(`${P5[s.agente]?.nome || s.agente} não tem técnica de ${t2}`);
      if (s.acao === "cuidar" && s.alvo && P5[s.alvo] && !P5[s.alvo].ferido && !s.hipotetico) prob.push(`${P5[s.alvo].nome} não está ferido`);
    }
    if (s.agente && P5[s.agente]?.papel === "antagonista" && ["cuidar", "proteger"].includes(s.acao) && s.alvo && P5[s.alvo]?.papel === "protagonista") prob.push("antagonista protegendo o protagonista contradiz o objetivo dele");
    if (historico.some((h2) => jaccard(assinaturaSit(h2), assinaturaSit(s)) === 1)) prob.push("situação idêntica a uma anterior");
    return prob;
  }
  function novidade(s, historico, ctx = {}) {
    if (validarSituacao(s, { ...ctx, historico }).length) return 0;
    if (!historico.length) return 1;
    return +(1 - maxDe(historico.map((h2) => jaccard(assinaturaSit(h2), assinaturaSit(s))), 0)).toFixed(3);
  }
  function compor({ P: P5, U, historico = [], rnd = Math.random, n = 3, tentativas = 200, agentes = null } = {}) {
    const ids = (agentes || Object.keys(P5)).filter((k) => P5[k]?.vivo !== false);
    const acoes = Object.keys(PECAS2.acoes);
    const ambs = [...new Set((U.lugares || []).flatMap((l) => l.amb))];
    const pick2 = (xs) => xs[Math.floor(rnd() * xs.length)];
    const vistos = [];
    let invalidas = 0;
    for (let i = 0; i < tentativas && vistos.length < n * 4; i++) {
      const s = { agente: pick2(ids), acao: pick2(acoes), alvo: rnd() < 0.6 ? pick2(ids) : null, amb: pick2(ambs), obstaculo: pick2(PECAS2.obstaculos), consequencia: pick2(PECAS2.consequencias), origem: "composição" };
      const prob = validarSituacao(s, { P: P5, U, historico: [...historico, ...vistos] });
      if (prob.length) {
        invalidas++;
        continue;
      }
      s.novidade = novidade(s, [...historico, ...vistos], { P: P5, U });
      vistos.push(s);
    }
    const melhores = vistos.sort((a, b) => b.novidade - a.novidade).slice(0, n).map((s) => ({ ...s, lugar: (U.lugares || []).find((l) => l.amb.includes(s.amb))?.nome, resumo: resumir(s, P5) }));
    return { situacoes: melhores, invalidas, tentativas: Math.min(tentativas, invalidas + vistos.length) };
  }
  function analogia(base, { P: P5, U, historico = [], rnd = Math.random } = {}) {
    const papel = (id) => P5[id]?.papel;
    const cands = (id, fora) => Object.keys(P5).filter((k) => k !== id && !fora.includes(k) && papel(k) === papel(id) && P5[k].vivo !== false);
    const pick2 = (xs) => xs[Math.floor(rnd() * xs.length)];
    for (let t2 = 0; t2 < 20; t2++) {
      const ag = cands(base.agente, []).length && rnd() < 0.5 ? pick2(cands(base.agente, [])) : base.agente;
      const al = base.alvo ? cands(base.alvo, [ag]).length ? pick2(cands(base.alvo, [ag])) : base.alvo : null;
      if (ag === base.agente && al === base.alvo) continue;
      const s = { ...base, agente: ag, alvo: al, origem: "analogia", base: resumir(base, P5) };
      if (!validarSituacao(s, { P: P5, U, historico }).length) return { ...s, novidade: novidade(s, historico, { P: P5, U }), resumo: resumir(s, P5) };
    }
    return null;
  }
  function resumir(s, P5 = {}) {
    const nm = (id) => P5[id]?.nome || id;
    const ac = PECAS2.acoes[s.acao];
    return `${nm(s.agente)} precisa ${ac?.verbo || s.acao}${s.alvo ? ` (com ${nm(s.alvo)})` : ""}, mas ${s.obstaculo}; o resultado traz ${s.consequencia}`;
  }
  var CENA_DA_CATEGORIA = Object.freeze({ cuidado: "conversa", violencia: "conversa", politica: "politica", engano: "segredo", estudo: "investigacao", treino: "treino", trabalho: "conversa", social: "conversa", descanso: "pausa", ideal: "alianca" });
  var CONSEQ_DO_CONFLITO = Object.freeze({
    oposicao: ["um inimigo que lembra", "um segredo exposto", "uma suspeita a mais", "um ferimento"],
    disputa: ["uma dívida com alguém", "o preço é alto", "uma aliança frágil", "uma promessa feita"],
    divergencia: ["uma aliança frágil", "uma suspeita a mais", "uma promessa feita", "uma pista nova"],
    cooperacao: ["uma promessa feita", "uma dívida com alguém", "uma pista nova", "uma aliança frágil"]
  });

  // engine/src/frio.js
  var cod = new TextEncoder();
  var dec = new TextDecoder();

  // engine/src/dados/pacotes.js
  var PACOTES = { "ilhas-de-sal": { "manifesto": { "id": "ilhas-de-sal", "nome": "Ilhas de Sal", "versao": "1.0.0", "formato": 1, "enredo": "piloto", "energia": "maré interior", "idioma": "pt-BR", "descricao": "Universo original de teste. Um arquipélago onde algumas famílias carregam a maré dentro do corpo e os afogados voltam como assombrações. A alma de alguém de outra vida acorda no corpo de Tomé, herdeiro da casa Valadares, aos 5 anos.", "autor": "Motor narrativo", "generoNarrativo": "aventura" }, "personagens": [{ "id": "G", "nome": "Tomé", "genero": "m", "papel": "protagonista", "excecoes": [{ "id": "olhos-de-sal", "permite": ["perceber", "ler"], "contra": ["escuro"], "porque": "os Olhos de Sal enxergavam a maré nas coisas, com luz ou sem ela" }], "apelidos": ["Tomezinho", "o menino de olhos cinzentos", "o herdeiro dos Valadares"], "tracos": ["debochado", "curioso", "protetor"], "metas": ["ficar mais forte", "esconder quem ele é", "proteger quem gosta", "fundar algo seu"], "voz": "debochado", "protegido": true }, { "id": "M", "nome": "Bento", "genero": "m", "papel": "mentor", "apelidos": ["o mestre de quilha", "o diretor da escola"], "tracos": ["severo", "justo"], "metas": ["formar navegantes"], "voz": "severo", "protegido": true }, { "id": "B", "nome": "Iara", "genero": "f", "papel": "aliado", "apelidos": ["a benzedeira"], "tracos": ["calma", "irônica"], "metas": ["curar quem chega ferido"], "voz": "seco", "protegido": true }, { "id": "B2", "nome": "Caio", "genero": "m", "papel": "aliado", "apelidos": ["o menino da névoa"], "tracos": ["sério", "leal"], "metas": ["proteger a irmã"], "voz": "seco", "protegido": true }, { "id": "A", "nome": "Severo", "genero": "m", "papel": "antagonista", "apelidos": ["o pregador"], "tracos": ["calmo", "manipulador"], "metas": ["mudar o mundo dos navegantes", "atrair Tomé para o seu lado"], "voz": "calmo", "protegido": true }, { "id": "A2", "nome": "Brás", "genero": "m", "papel": "antagonista", "apelidos": ["o matador sem maré"], "tracos": ["frio", "pragmático"], "metas": ["cumprir o contrato"], "voz": "frio", "protegido": true }, { "id": "X", "nome": "Anselmo", "genero": "m", "papel": "figurante", "apelidos": ["o velho conselheiro"], "tracos": ["desconfiado", "ambicioso"], "metas": ["controlar o herdeiro"], "voz": "formal" }], "lugares": [{ "nome": "solar dos Valadares", "amb": ["casa"], "curto": "o solar", "tracos": ["coberto", "habitado"], "som": ["o estalo das tábuas secas", "o vaivém das criadas pela escada", "o vento batendo nas venezianas"], "cheiro": ["sal grudado na madeira", "cera de vela", "café coado"], "luz": ["a claridade azulada das janelas altas", "o brilho dos lampiões de óleo"], "tato": ["a esteira áspera sob os pés", "o ar abafado dos corredores"] }, { "nome": "pátio das conchas", "amb": ["jardim"], "curto": "o pátio", "tracos": ["aberto", "natural"], "som": ["a água pingando da bica", "as gaivotas brigando no telhado"], "cheiro": ["maresia", "jasmim do muro"], "luz": ["o reflexo do tanque", "a sombra da amendoeira"], "tato": ["as conchas estalando sob as sandálias", "a brisa salgada da manhã"] }, { "nome": "farol abandonado", "amb": ["ruina"], "curto": "o farol", "tracos": ["coberto", "desaba"], "som": ["o mar batendo lá embaixo", "uma corrente de ferro rangendo"], "cheiro": ["ferrugem", "algas apodrecidas"], "luz": ["frestas de luz na escada em caracol", "o escuro da sala da lente"], "tato": ["o corrimão descascado", "o frio que subia das pedras"] }, { "nome": "mangue", "amb": ["mato"], "curto": "o mangue", "tracos": ["aberto", "natural"], "som": ["os caranguejos estalando na lama", "o silêncio de pássaros que fugiram"], "cheiro": ["lama quente", "folha molhada"], "luz": ["manchas de sol entre as raízes", "a névoa baixa sobre a água"], "tato": ["a lama puxando os pés", "o ar úmido e parado"] }, { "nome": "escola das marés", "amb": ["escola"], "curto": "a escola", "tracos": ["coberto", "habitado"], "som": ["o eco de golpes no galpão", "conversas abafadas no claustro"], "cheiro": ["papel úmido de cartas náuticas", "suor de treino"], "luz": ["a luz branca das claraboias", "lampiões antigos"], "tato": ["o piso liso do galpão", "o corrimão gasto"] }, { "nome": "porto velho", "amb": ["rua"], "curto": "o porto", "tracos": ["aberto", "habitado"], "som": ["sinos de barco", "o pregão dos peixeiros"], "cheiro": ["peixe frito", "piche quente"], "luz": ["os lampiões das tavernas", "o farolete de um barco chegando"], "tato": ["a garoa fina no rosto", "o calor que subia do cais"] }, { "nome": "galeria submersa", "amb": ["ruina"], "curto": "a galeria", "tracos": ["coberto", "desaba"], "som": ["ecos que voltavam errados", "água pingando nas poças"], "cheiro": ["limo", "ar parado"], "luz": ["a lanterna tremendo", "escuridão absoluta adiante"], "tato": ["as paredes frias e escorregadias", "a água fria pelos tornozelos"] }, { "nome": "praia de treino", "amb": ["campo"], "curto": "a praia de treino", "tracos": ["aberto"], "som": ["o estalo de remo contra remo", "respiração ofegante"], "cheiro": ["areia molhada", "sal"], "luz": ["o sol do meio-dia", "sombras curtas"], "tato": ["a areia batida", "o calor subindo do chão"] }], "poderes": { "tecnicas": { "G": [{ "nome": "a Calmaria", "tipo": "defesa", "custo": 8, "efeito": "tudo que vinha na direção dele perdia o embalo, como barco em mar parado, até parar a um palmo", "sistema": "maré interior" }, { "nome": "o Repuxo", "tipo": "ataque", "custo": 14, "efeito": "a água do ar se torcia e puxava tudo para um ponto", "sistema": "maré interior" }, { "nome": "a Arrebentação", "tipo": "ataque", "custo": 18, "efeito": "uma onda invisível estourava e jogava longe o que estivesse na frente", "sistema": "maré interior" }, { "nome": "os Olhos de Sal", "tipo": "percepcao", "custo": 4, "efeito": "cada fio de maré ao redor ficava visível, como correnteza desenhada no ar", "sistema": "maré interior" }], "A": [{ "nome": "um afogado chamado de volta", "tipo": "ataque", "custo": 10, "efeito": "uma forma encharcada subiu da sombra dele e avançou", "sistema": "maré interior" }, { "nome": "um cardume de assombrações", "tipo": "ataque", "custo": 14, "efeito": "dezenas de vultos molhados encheram o ar", "sistema": "maré interior" }], "A2": [{ "nome": "um arpão sem maré", "tipo": "ataque", "custo": 0, "efeito": "o golpe veio rápido demais para olhos comuns", "sistema": "força física" }, { "nome": "um ataque pelas costas", "tipo": "ataque", "custo": 0, "efeito": "ele surgiu atrás, sem deixar rastro de maré", "sistema": "força física" }], "inimigo": [{ "nome": "mãos de lodo", "tipo": "ataque", "custo": 0, "efeito": "mãos de lodo agarraram o ar onde ele estava um segundo antes", "sistema": "maré interior" }, { "nome": "um lamento de afogado", "tipo": "ataque", "custo": 0, "efeito": "um gemido grave fez o chão tremer", "sistema": "maré interior" }] }, "inimigoGenerico": ["a assombração", "o afogado", "a criatura"] }, "faccoes": [{ "id": "casa-valadares", "nome": "casa Valadares", "tipo": "família", "membros": ["G", "X"], "objetivo": "manter o poder da casa através do herdeiro" }, { "id": "escola", "nome": "escola das marés", "tipo": "escola", "membros": ["M", "B", "B2"], "objetivo": "formar navegantes" }, { "id": "devotos", "nome": "devotos do pregador", "tipo": "seita", "membros": ["A"], "objetivo": "mudar o mundo dos navegantes" }], "cronologia": { "plano": null, "misterio": { "id": "mandante", "pergunta": "quem pagou o assassino", "verdade": "X", "textoVerdade": "o mandante era o conselheiro Anselmo", "pistas": [["uma marca de mão queimada na pedra do templo", "alguém sem energia amaldiçoada esteve ali, e isso só um homem conseguia"], ["um recibo de casa de penhores com um nome falso", "o assassino tinha recebido adiantado, em dinheiro vivo"], ["um selo de cera com o brasão de um ramo do próprio clã", "o dinheiro tinha saído de dentro da família"], ["uma carta queimada pela metade, com a caligrafia de um ancião", "só três pessoas na mansão escreviam daquele jeito"], ["o livro de contas do conselho, com uma retirada sem explicação", "o mandante era o ancião Kiyoshi"]] } }, "regras": { "energia": { "tipo": "maré interior", "tags": ["interior", "finita", "água"] }, "magia": { "tipo": "técnicas herdadas", "tags": ["herdada", "técnica"] }, "fisica": { "tipo": "terrestre", "tags": ["gravidade", "espaço contínuo"] }, "biologia": { "tipo": "humana", "tags": ["humanos", "assombrações"] }, "tecnologia": { "tipo": "vela e óleo", "tags": ["barcos", "lampiões"] }, "cosmologia": { "tipo": "ilhas cercadas de névoa", "tags": ["fendas"] }, "dimensoes": { "tipo": "três dimensões", "tags": [] }, "cronologia": { "tipo": "linear", "tags": ["marés", "estações"] } }, "eventos-canonicos": [{ "id": "despertar-olhos", "cap": 2, "cena": "percepcao", "descricao": "o herdeiro enxerga a maré pelos Olhos de Sal", "obrigatorio": true }, { "id": "primeiro-afogado", "cap": 4, "cena": "luta", "descricao": "a primeira assombração cruza o caminho dele", "obrigatorio": false }], "entidades": [{ "id": "amuleto", "nome": "amuleto de búzio partido", "tipo": "objeto", "propriedades": ["assombrado"], "origem": "farol abandonado", "funcao": "pista" }, { "id": "livro-contas", "nome": "livro de contas do conselho", "tipo": "objeto", "propriedades": ["segredo"], "origem": "solar dos Valadares", "funcao": "revelação" }], "vocabulario": { "familia": "Valadares", "termos": { "clã Gojo": { "t": "casa Valadares", "g0": "m", "g": "f" }, "herdeiro dos Gojo": { "t": "herdeiro dos Valadares" }, "dos Gojo": { "t": "dos Valadares" }, "os Gojo": { "t": "os Valadares" }, "um Gojo": { "t": "um Valadares" }, "Satoru Gojo": { "t": "Tomé Valadares" }, "Gojo": { "t": "Tomé" }, "Satoru": { "t": "Tomezinho" }, "Yaga": { "t": "Bento" }, "Shoko": { "t": "Iara" }, "Megumi": { "t": "Caio" }, "Geto": { "t": "Severo" }, "Toji": { "t": "Brás" }, "Kiyoshi": { "t": "Anselmo" }, "Infinito": { "t": "Calmaria", "g0": "m", "g": "f" }, "Azul": { "t": "Repuxo" }, "Vermelho": { "t": "Arrebentação", "g0": "m", "g": "f" }, "Seis Olhos": { "t": "Olhos de Sal" }, "energia amaldiçoada": { "t": "maré interior" }, "amaldiçoada": { "t": "assombrada" }, "amaldiçoado": { "t": "assombrado" }, "amaldiçoadas": { "t": "assombradas" }, "amaldiçoados": { "t": "assombrados" }, "maldição": { "t": "assombração" }, "maldições": { "t": "assombrações" }, "maldiçõezinhas": { "t": "assombraçõezinhas" }, "feiticeiros": { "t": "navegantes" }, "feiticeiro": { "t": "navegante" }, "feiticeira": { "t": "navegante" }, "colégio jujutsu": { "t": "escola das marés", "g0": "m", "g": "f" }, "jujutsu": { "t": "das marés" }, "colégio": { "t": "escola", "g0": "m", "g": "f" }, "clãs": { "t": "casas", "g0": "m", "g": "f" }, "clã": { "t": "casa", "g0": "m", "g": "f" }, "mansão do clã Gojo": { "t": "solar dos Valadares", "g0": "f", "g": "m" }, "mansão": { "t": "solar", "g0": "f", "g": "m" }, "templo abandonado": { "t": "farol abandonado" }, "templo": { "t": "farol" }, "túnel abandonado": { "t": "galeria submersa", "g0": "m", "g": "f" }, "túnel": { "t": "galeria", "g0": "m", "g": "f" }, "floresta de bambu": { "t": "mangue", "g0": "f", "g": "m" }, "bambus": { "t": "juncos" }, "bambu": { "t": "junco" }, "jardim de pedras": { "t": "pátio das conchas" }, "cidade baixa": { "t": "porto velho", "g0": "f", "g": "m" }, "campo de treino": { "t": "praia de treino", "g0": "m", "g": "f" }, "tatame": { "t": "esteira", "g0": "m", "g": "f" }, "tatames": { "t": "esteiras", "g0": "m", "g": "f" }, "biombos": { "t": "anteparos" }, "biombo": { "t": "anteparo" }, "incenso": { "t": "cera", "g0": "m", "g": "f" }, "kimono": { "t": "camisolão" }, "lanternas": { "t": "lampiões", "g0": "f", "g": "m" }, "lanterna": { "t": "lampião", "g0": "f", "g": "m" }, "talismãs": { "t": "amuletos" }, "talismã": { "t": "amuleto" }, "cerejeiras": { "t": "amendoeiras" }, "cerejeira": { "t": "amendoeira" }, "sensei": { "t": "mestre" }, "anciãos": { "t": "conselheiros" }, "ancião": { "t": "conselheiro" }, "monge": { "t": "pregador" }, "shikigami": { "t": "afogado servo" }, "ninja": { "t": "espião" }, "incensos": { "t": "tocos de vela" }, "kimonos": { "t": "camisolões" } }, "figurantes": { "casa": ["uma criada", "um guarda da casa", "a cozinheira velha", "um mensageiro", "uma arrumadeira nova", "o despenseiro"], "jardim": ["o jardineiro", "uma lavadeira", "um aprendiz de jardineiro", "uma criada apressada"], "ruina": ["alguém", "um vulto de capa"], "mato": ["um catador de caranguejo", "um pescador", "uma velha com um samburá"], "escola": ["um aluno mais velho", "uma professora", "o porteiro", "uma aluna distraída"], "rua": ["um peixeiro", "uma mulher de xale", "um carroceiro", "um velho de boné", "um grupo de grumetes"], "campo": ["um aprendiz", "um instrutor", "um aluno cansado"] }, "lugaresPorCena": { "interior": ["solar dos Valadares", "pátio das conchas"], "treino": ["praia de treino", "pátio das conchas"], "luta": ["farol abandonado", "mangue", "galeria submersa", "porto velho"], "investigacao": ["farol abandonado", "galeria submersa", "porto velho", "mangue"], "politica": ["solar dos Valadares"], "segredo": ["solar dos Valadares"], "cura": ["escola das marés", "solar dos Valadares"], "viagem": ["mangue", "porto velho", "pátio das conchas"], "pausa": ["solar dos Valadares", "pátio das conchas", "escola das marés"], "conversa": ["pátio das conchas", "escola das marés", "solar dos Valadares"], "percepcao": ["pátio das conchas", "solar dos Valadares"] }, "nomes": { "silabas": ["ma", "ri", "na", "be", "to", "ca", "la", "da", "ri", "jo", "ce", "li", "ta", "ve", "ro", "sa"], "finais": ["ão", "o", "a", "ina", "eu", "ias"], "estilo": "lusitano costeiro" } }, "acoes": { "operadores": [{ "id": "chamar_mare", "familia": "poder", "categoria": "especializado", "papeis": { "agente": { "tipos": ["personagem"], "obrigatorio": true }, "tema": { "tipos": ["texto"], "obrigatorio": true } }, "pre": [{ "tipo": "vivo", "sujeito": "$agente" }, { "tipo": "minimo", "sujeito": "$agente", "objeto": "carga", "valor": 1 }], "efe": [{ "tipo": "estado", "sujeito": "$agente", "objeto": "mare_chamada", "valor": "$tema" }, { "tipo": "incrementa", "sujeito": "$agente", "objeto": "carga", "valor": -1 }], "falha": [{ "tipo": "incrementa", "sujeito": "$agente", "objeto": "cansaco", "valor": 1 }], "custo": { "energia": 25 }, "risco": 0.2, "probabilidade": 0.75, "realizacoes": ["{agente} chamou a maré de dentro do peito: {tema}."] }, { "id": "tecnica_mare", "familia": "poder", "categoria": "especializado", "papeis": { "agente": { "tipos": ["personagem"], "obrigatorio": true }, "tema": { "tipos": ["texto"], "obrigatorio": true }, "custo": { "tipos": ["numero"], "obrigatorio": true } }, "pre": [{ "tipo": "vivo", "sujeito": "$agente" }, { "tipo": "minimo", "sujeito": "$agente", "objeto": "energia", "valor": "$custo" }], "efe": [{ "tipo": "incrementa", "sujeito": "$agente", "objeto": "energia", "valor": "$custo", "fator": -1 }], "falha": [{ "tipo": "incrementa", "sujeito": "$agente", "objeto": "cansaco", "valor": 1 }], "custo": { "energia": "variável ($custo)" }, "risco": 0.1, "probabilidade": 1, "realizacoes": ["{agente} usou {tema}."] }], "realizacoes": { "ativar": ["{agente} deixou a maré interior subir e ativou {tema}."], "canalizar": ["{agente} juntou a maré nas palmas: {tema}."] }, "sistema": { "nome": "maré interior", "operador": "tecnica_mare", "recurso": "energia", "maximo": 100, "descricao": "cada técnica gasta o próprio custo do recurso; sem recurso suficiente a tentativa fracassa com o efeito de fracasso do sistema" }, "leis": [{ "id": "afogados_voltam_assombracoes", "descricao": "os afogados voltam como assombrações, não como gente: ninguém devolve a vida", "proibe": ["ressuscitar"] }, { "id": "mare_cansa", "descricao": "quem está esgotado não chama a maré", "exige": { "tecnica_mare": [{ "tipo": "maximo", "sujeito": "$agente", "objeto": "cansaco", "valor": 3 }] } }] } }, "jujutsu": { "manifesto": { "id": "jujutsu", "nome": "Mundo Jujutsu", "versao": "1.0.0", "formato": 1, "enredo": "piloto", "energia": "energia amaldiçoada", "idioma": "pt-BR", "descricao": "Piloto: a alma de alguém de outra vida acorda no corpo de Satoru Gojo aos 5 anos. Nomes e termos de poder são referências; as frases são originais.", "autor": "Motor narrativo", "generoNarrativo": "aventura" }, "personagens": [{ "id": "G", "nome": "Gojo", "genero": "m", "papel": "protagonista", "excecoes": [{ "id": "seis-olhos", "permite": ["perceber", "ler"], "contra": ["escuro"], "porque": "os Seis Olhos não precisavam de luz" }], "apelidos": ["Satoru", "o garoto de cabelos brancos", "o herdeiro dos Gojo"], "tracos": ["debochado", "curioso", "protetor"], "metas": ["ficar mais forte", "esconder quem ele é", "proteger quem gosta", "fundar algo seu"], "voz": "debochado", "protegido": true }, { "id": "M", "nome": "Yaga", "genero": "m", "papel": "mentor", "apelidos": ["o professor", "o diretor do colégio"], "tracos": ["severo", "justo"], "metas": ["formar feiticeiros"], "voz": "severo", "protegido": true }, { "id": "B", "nome": "Shoko", "genero": "f", "papel": "aliado", "apelidos": ["a curandeira"], "tracos": ["calma", "irônica"], "metas": ["curar quem chega ferido"], "voz": "seco", "protegido": true }, { "id": "B2", "nome": "Megumi", "genero": "m", "papel": "aliado", "apelidos": ["o menino das sombras"], "tracos": ["sério", "leal"], "metas": ["proteger a irmã"], "voz": "seco", "protegido": true }, { "id": "A", "nome": "Geto", "genero": "m", "papel": "antagonista", "apelidos": ["o monge"], "tracos": ["calmo", "manipulador"], "metas": ["mudar o mundo dos feiticeiros", "atrair Gojo para o seu lado"], "voz": "calmo", "protegido": true }, { "id": "A2", "nome": "Toji", "genero": "m", "papel": "antagonista", "apelidos": ["o assassino sem energia"], "tracos": ["frio", "pragmático"], "metas": ["cumprir o contrato"], "voz": "frio", "protegido": true }, { "id": "X", "nome": "Kiyoshi", "genero": "m", "papel": "figurante", "apelidos": ["o velho ancião"], "tracos": ["desconfiado", "ambicioso"], "metas": ["controlar o herdeiro"], "voz": "formal" }], "lugares": [{ "nome": "mansão do clã Gojo", "amb": ["casa"], "curto": "a mansão", "tracos": ["coberto", "habitado"], "som": ["o rangido do assoalho antigo", "passos apressados de serventes", "o vento nos biombos de papel"], "cheiro": ["incenso queimado", "madeira encerada", "chá verde"], "luz": ["a luz pálida das lanternas", "o sol filtrado pelo papel das portas"], "tato": ["o tatame frio sob os pés", "o ar parado dos corredores"] }, { "nome": "jardim de pedras", "amb": ["jardim"], "curto": "o jardim", "tracos": ["aberto", "natural"], "som": ["a água correndo no bambu", "o canto de cigarras"], "cheiro": ["terra molhada", "musgo"], "luz": ["o reflexo do lago", "a sombra das cerejeiras"], "tato": ["o cascalho sob as sandálias", "a brisa fria da manhã"] }, { "nome": "templo abandonado", "amb": ["ruina"], "curto": "o templo", "tracos": ["coberto", "desaba"], "som": ["o gotejar de uma goteira", "um sino rachado balançando"], "cheiro": ["mofo", "cinzas velhas"], "luz": ["frestas de luz entre as tábuas", "a escuridão do altar"], "tato": ["a poeira grossa nos degraus", "o frio que vinha do chão"] }, { "nome": "floresta de bambu", "amb": ["mato"], "curto": "a floresta", "tracos": ["aberto", "natural"], "som": ["o bambu estalando com o vento", "o silêncio de pássaros que fugiram"], "cheiro": ["folhas úmidas", "resina"], "luz": ["faixas de luz verde", "a névoa entre os troncos"], "tato": ["o chão macio de folhas", "o ar úmido"] }, { "nome": "colégio jujutsu", "amb": ["escola"], "curto": "o colégio", "tracos": ["coberto", "habitado"], "som": ["o eco de golpes no ginásio", "conversas abafadas nos corredores"], "cheiro": ["poeira de livros", "suor de treino"], "luz": ["a luz branca das janelas altas", "lâmpadas antigas"], "tato": ["o piso liso do ginásio", "o corrimão gasto"] }, { "nome": "cidade baixa", "amb": ["rua"], "curto": "a cidade baixa", "tracos": ["aberto", "habitado"], "som": ["buzinas distantes", "o zumbido dos letreiros"], "cheiro": ["asfalto molhado", "comida de rua"], "luz": ["letreiros coloridos", "faróis cortando a chuva"], "tato": ["a chuva fina no rosto", "o vapor quente dos bueiros"] }, { "nome": "túnel abandonado", "amb": ["ruina"], "curto": "o túnel", "tracos": ["coberto", "desaba"], "som": ["ecos que voltavam errados", "água pingando em trilhos"], "cheiro": ["ferrugem", "ar parado"], "luz": ["a lanterna tremendo", "escuridão absoluta adiante"], "tato": ["as paredes frias e úmidas", "o chão irregular"] }, { "nome": "campo de treino", "amb": ["campo"], "curto": "o campo de treino", "tracos": ["aberto"], "som": ["o estalo de madeira contra madeira", "respiração ofegante"], "cheiro": ["grama cortada", "poeira"], "luz": ["o sol do meio-dia", "sombras curtas"], "tato": ["a terra batida", "o calor subindo do chão"] }], "poderes": { "tecnicas": { "G": [{ "nome": "o Infinito", "tipo": "defesa", "custo": 8, "efeito": "tudo que se aproximava ficava mais lento, até parar a um palmo dele", "sistema": "energia amaldiçoada" }, { "nome": "o Azul", "tipo": "ataque", "custo": 14, "efeito": "o espaço se dobrava e puxava tudo para um ponto", "sistema": "energia amaldiçoada" }, { "nome": "o Vermelho", "tipo": "ataque", "custo": 18, "efeito": "uma força de repulsão arremessava o que estivesse na frente", "sistema": "energia amaldiçoada" }, { "nome": "os Seis Olhos", "tipo": "percepcao", "custo": 4, "efeito": "cada fio de energia ao redor ficava visível, como um mapa vivo", "sistema": "energia amaldiçoada" }], "A": [{ "nome": "uma maldição invocada", "tipo": "ataque", "custo": 10, "efeito": "uma criatura saiu da sombra dele e avançou", "sistema": "energia amaldiçoada" }, { "nome": "um enxame de maldições menores", "tipo": "ataque", "custo": 14, "efeito": "dezenas de formas escuras encheram o ar", "sistema": "energia amaldiçoada" }], "A2": [{ "nome": "uma lâmina amaldiçoada", "tipo": "ataque", "custo": 0, "efeito": "o golpe veio rápido demais para os olhos comuns", "sistema": "energia amaldiçoada" }, { "nome": "um ataque pelas costas", "tipo": "ataque", "custo": 0, "efeito": "ele surgiu atrás, sem deixar rastro de energia", "sistema": "energia amaldiçoada" }], "inimigo": [{ "nome": "garras escuras", "tipo": "ataque", "custo": 0, "efeito": "garras rasgaram o ar onde ele estava um segundo antes", "sistema": "energia amaldiçoada" }, { "nome": "um grito amaldiçoado", "tipo": "ataque", "custo": 0, "efeito": "um som estridente fez o chão vibrar", "sistema": "energia amaldiçoada" }] }, "inimigoGenerico": ["a maldição", "o espírito amaldiçoado", "a criatura"] }, "faccoes": [{ "id": "cla-gojo", "nome": "clã Gojo", "tipo": "família", "membros": ["G", "X"], "objetivo": "manter o poder do clã através do herdeiro" }, { "id": "colegio", "nome": "colégio jujutsu", "tipo": "escola", "membros": ["M", "B", "B2"], "objetivo": "formar feiticeiros" }, { "id": "seguidores-geto", "nome": "seguidores do monge", "tipo": "seita", "membros": ["A"], "objetivo": "mudar o mundo dos feiticeiros" }], "cronologia": { "plano": [{ "titulo": "O menino que acordou duas vezes", "central": "despertar", "cenas": ["interior", "conversa", "percepcao", "pausa", "politica", "interior", "conversa", "investigacao", "interior"] }, { "titulo": "Seis Olhos", "central": "percepcao", "cenas": ["conversa", "percepcao", "treino", "interior", "pausa", "investigacao", "percepcao", "conversa", "interior"] }, { "titulo": "A distância que não acaba", "central": "treino", "cenas": ["viagem", "treino", "conversa", "treino", "pausa", "treino", "interior", "conversa", "treino"] }, { "titulo": "A primeira maldição", "central": "luta", "contra": "inimigo", "cenas": ["investigacao", "viagem", "investigacao", "luta", "cura", "conversa", "interior", "pausa", "interior"] }, { "titulo": "O conselho dos anciãos", "central": "politica", "cenas": ["politica", "interior", "conversa", "politica", "pausa", "segredo", "interior", "conversa", "politica"] }, { "titulo": "Sombras novas", "central": "alianca", "com": "B2", "cenas": ["viagem", "conversa", "investigacao", "conversa", "treino", "pausa", "conversa", "interior", "alianca"] }, { "titulo": "O contrato", "central": "ameaca", "contra": "A2", "cenas": ["politica", "investigacao", "ameaca", "interior", "treino", "conversa", "pausa", "investigacao", "ameaca"] }, { "titulo": "O homem sem energia", "central": "luta", "contra": "A2", "cenas": ["viagem", "investigacao", "luta", "interior", "luta", "cura", "interior", "conversa", "interior"] }, { "titulo": "Depois da queda", "central": "cura", "cenas": ["cura", "interior", "conversa", "pausa", "treino", "conversa", "interior", "treino", "conversa"] }, { "titulo": "A proposta do monge", "central": "proposta", "contra": "A", "cenas": ["viagem", "conversa", "proposta", "interior", "conversa", "pausa", "interior", "decisao", "portal"] }], "misterio": { "id": "mandante", "pergunta": "quem pagou o assassino", "verdade": "X", "textoVerdade": "o mandante era o ancião Kiyoshi", "pistas": [["uma marca de mão queimada na pedra do templo", "alguém sem energia amaldiçoada esteve ali, e isso só um homem conseguia"], ["um recibo de casa de penhores com um nome falso", "o assassino tinha recebido adiantado, em dinheiro vivo"], ["um selo de cera com o brasão de um ramo do próprio clã", "o dinheiro tinha saído de dentro da família"], ["uma carta queimada pela metade, com a caligrafia de um ancião", "só três pessoas na mansão escreviam daquele jeito"], ["o livro de contas do conselho, com uma retirada sem explicação", "o mandante era o ancião Kiyoshi"]] } }, "regras": { "energia": { "tipo": "energia amaldiçoada", "tags": ["interior", "emocional", "finita"] }, "magia": { "tipo": "técnicas inatas", "tags": ["herdada", "técnica"] }, "fisica": { "tipo": "terrestre", "tags": ["gravidade", "espaço contínuo"] }, "biologia": { "tipo": "humana", "tags": ["humanos", "maldições"] }, "tecnologia": { "tipo": "contemporânea", "tags": ["eletricidade", "cidade"] }, "cosmologia": { "tipo": "um mundo com fendas", "tags": ["fendas"] }, "dimensoes": { "tipo": "três dimensões", "tags": [] }, "cronologia": { "tipo": "linear", "tags": ["dias", "estações"] } }, "eventos-canonicos": [{ "id": "despertar-seis-olhos", "cap": 2, "cena": "percepcao", "descricao": "o herdeiro percebe o mundo pelos Seis Olhos", "obrigatorio": true }, { "id": "primeira-maldicao", "cap": 4, "cena": "luta", "descricao": "a primeira maldição atravessa o caminho dele", "obrigatorio": false }, { "id": "primeira-fenda", "cap": 10, "cena": "portal", "descricao": "uma fenda no ar mostra que existe algo além deste mundo", "obrigatorio": false }], "entidades": [{ "id": "talisma", "nome": "talismã partido", "tipo": "objeto", "propriedades": ["amaldiçoado"], "origem": "templo abandonado", "funcao": "pista" }, { "id": "livro-contas", "nome": "livro de contas do conselho", "tipo": "objeto", "propriedades": ["segredo"], "origem": "mansão do clã Gojo", "funcao": "revelação" }], "vocabulario": { "familia": "Gojo", "termos": {}, "figurantes": { "casa": ["uma serva", "um guarda do clã", "a velha cozinheira", "um mensageiro", "uma criada nova", "o mordomo"], "jardim": ["o jardineiro", "uma criada", "um aprendiz de jardineiro", "uma serva apressada"], "ruina": ["alguém", "uma figura encapuzada"], "mato": ["um lenhador", "um caçador", "uma velha com um cesto"], "escola": ["um aluno mais velho", "uma professora", "o zelador", "uma aluna distraída"], "rua": ["um vendedor de rua", "uma mulher de guarda-chuva", "um ciclista", "um velho de chapéu", "um grupo de estudantes"], "campo": ["um aprendiz", "um instrutor", "um aluno cansado"] }, "lugaresPorCena": { "interior": ["mansão do clã Gojo", "jardim de pedras"], "treino": ["campo de treino", "jardim de pedras"], "luta": ["templo abandonado", "floresta de bambu", "túnel abandonado", "cidade baixa"], "investigacao": ["templo abandonado", "túnel abandonado", "cidade baixa", "floresta de bambu"], "politica": ["mansão do clã Gojo"], "segredo": ["mansão do clã Gojo"], "cura": ["colégio jujutsu", "mansão do clã Gojo"], "viagem": ["floresta de bambu", "cidade baixa", "jardim de pedras"], "pausa": ["mansão do clã Gojo", "jardim de pedras", "colégio jujutsu"], "conversa": ["jardim de pedras", "colégio jujutsu", "mansão do clã Gojo"], "percepcao": ["jardim de pedras", "mansão do clã Gojo"] }, "nomes": { "silabas": ["sa", "to", "ru", "ki", "yo", "shi", "me", "gu", "mi", "ha", "na", "ko", "ta", "ka", "ri", "su"], "finais": ["ru", "ko", "shi", "to", "mi", "ya"], "estilo": "japonês" } }, "acoes": { "operadores": [{ "id": "expandir_dominio", "familia": "poder", "categoria": "especializado", "papeis": { "agente": { "tipos": ["personagem"], "obrigatorio": true }, "tema": { "tipos": ["texto"], "obrigatorio": true } }, "pre": [{ "tipo": "vivo", "sujeito": "$agente" }, { "tipo": "nao_ferido", "sujeito": "$agente" }, { "tipo": "minimo", "sujeito": "$agente", "objeto": "dominio", "valor": 8 }], "efe": [{ "tipo": "estado", "sujeito": "$agente", "objeto": "dominio_expandido", "valor": "$tema" }], "falha": [{ "tipo": "fisico", "sujeito": "$agente", "objeto": "ferido", "valor": true }], "custo": { "energia": 60 }, "risco": 0.35, "probabilidade": 0.65, "realizacoes": ["{agente} juntou as mãos e expandiu o domínio: {tema}."] }, { "id": "tecnica_amaldicoada", "familia": "poder", "categoria": "especializado", "papeis": { "agente": { "tipos": ["personagem"], "obrigatorio": true }, "tema": { "tipos": ["texto"], "obrigatorio": true }, "custo": { "tipos": ["numero"], "obrigatorio": true } }, "pre": [{ "tipo": "vivo", "sujeito": "$agente" }, { "tipo": "minimo", "sujeito": "$agente", "objeto": "energia", "valor": "$custo" }], "efe": [{ "tipo": "incrementa", "sujeito": "$agente", "objeto": "energia", "valor": "$custo", "fator": -1 }], "falha": [{ "tipo": "fisico", "sujeito": "$agente", "objeto": "ferido", "valor": true }], "custo": { "energia": "variável ($custo)" }, "risco": 0.1, "probabilidade": 1, "realizacoes": ["{agente} usou {tema}."] }], "realizacoes": { "ativar": ["{agente} fez a energia amaldiçoada correr e ativou {tema}."], "canalizar": ["{agente} concentrou a energia amaldiçoada nas mãos: {tema}."] }, "sistema": { "nome": "energia amaldiçoada", "operador": "tecnica_amaldicoada", "recurso": "energia", "maximo": 100, "descricao": "cada técnica gasta o próprio custo do recurso; sem recurso suficiente a tentativa fracassa com o efeito de fracasso do sistema" }, "leis": [{ "id": "morte_definitiva", "descricao": "quem morre não volta: nenhuma técnica desfaz a morte", "proibe": ["ressuscitar"] }, { "id": "dominio_exige_reserva", "descricao": "expandir o domínio exige reserva de energia", "exige": { "expandir_dominio": [{ "tipo": "minimo", "sujeito": "$agente", "objeto": "energia", "valor": 60 }] } }] }, "perfis": { "G": { "desejos": { "independencia": 9, "curiosidade": 8, "familia": 7, "status": 6, "exercicio": 6, "contato": 5, "poder": 4, "honra": 5, "idealismo": 6, "tranquilidade": 2, "ordem": 1, "aceitacao": 3 }, "padroes": { "liberdade": 9, "lealdade": 8, "justica": 7, "tradicao": -5 }, "gostos": { "doces": 8, "regras": -7, "conselho": -8 }, "ser": { "livre": "ser livre", "proteger": "proteger quem ele gosta", "forte": "ser forte o bastante para não depender de ninguém" }, "ferida": "na outra vida, ninguém o esperava em casa", "mentira": "é mais seguro não precisar de ninguém", "necessidade": "aprender a confiar em alguém de novo", "arco": "positivo" }, "M": { "desejos": { "ordem": 8, "honra": 8, "familia": 6, "idealismo": 6, "status": 3 }, "padroes": { "disciplina": 9, "justica": 8, "lealdade": 7 }, "gostos": { "bonecos": 7, "preguica": -6 }, "ser": { "formar": "formar feiticeiros que sobrevivam" }, "ferida": "viu alunos morrerem cedo demais", "mentira": "só a dureza mantém um aluno vivo", "necessidade": "confiar no que ensinou", "arco": "plano" }, "B": { "desejos": { "tranquilidade": 6, "curiosidade": 7, "contato": 5, "ordem": 4 }, "padroes": { "franqueza": 8, "cuidado": 8 }, "gostos": { "cigarro": 6, "drama": -6 }, "ser": { "curar": "curar quem chega ferido" }, "ferida": "aprendeu cedo que não dá para salvar todo mundo", "mentira": "se não se apegar, não dói", "necessidade": "deixar alguém chegar perto", "arco": "plano" }, "B2": { "desejos": { "familia": 10, "honra": 7, "independencia": 6, "tranquilidade": 4 }, "padroes": { "lealdade": 9, "justica": 8 }, "gostos": { "cachorros": 7, "barulho": -5 }, "ser": { "irma": "proteger a irmã" }, "ferida": "o pai foi embora e o deixou com tudo", "mentira": "tem que dar conta de tudo sozinho", "necessidade": "aceitar ajuda", "arco": "positivo" }, "A": { "desejos": { "idealismo": 10, "poder": 7, "contato": 6, "ordem": 5 }, "padroes": { "lealdade": 6, "protecaoDosFortes": 9, "justica": 4 }, "gostos": { "gente_comum": -8, "maldicoes": 3 }, "ser": { "mundo": "mudar o mundo dos feiticeiros" }, "ferida": "carregou sozinho o peso de proteger quem o desprezava", "mentira": "os fracos não merecem proteção", "necessidade": "ver valor em quem não tem poder", "arco": "negativo" }, "A2": { "desejos": { "poupanca": 9, "independencia": 8, "exercicio": 7, "status": 2 }, "padroes": { "contrato": 9, "piedade": -3 }, "gostos": { "apostas": 8, "cla": -9 }, "ser": { "provar": "provar que vale alguma coisa sem energia amaldiçoada" }, "ferida": "nasceu sem energia num clã que só mede isso", "mentira": "sem poder, ele não vale nada", "necessidade": "deixar de se medir pelo clã", "arco": "negativo" }, "X": { "desejos": { "poder": 9, "ordem": 9, "status": 8, "honra": 5, "tranquilidade": 4 }, "padroes": { "tradicao": 10, "obediencia": 9, "verdade": -4 }, "gostos": { "herdeiro_obediente": 8, "mudanca": -9 }, "ser": { "cla": "manter o clã acima de qualquer pessoa" }, "ferida": "viu o clã quase acabar por causa de um herdeiro rebelde", "mentira": "o clã vale mais que as pessoas", "necessidade": "aceitar que as coisas mudam", "arco": "negativo" } } } };

  // engine/src/universos.js
  var UNIVERSOS = Object.fromEntries(Object.entries(PACOTES).sort(([a], [b]) => a === "jujutsu" ? -1 : b === "jujutsu" ? 1 : a.localeCompare(b)).map(([id, p]) => [id, carregarPacote(p)]));

  // engine/src/memoria.js
  var PESOS_RELEVANCIA = { sim: 0.3, imp: 0.2, emo: 0.15, ctx: 0.15, rec: 0.1, pend: 0.1 };
  var PESOS_LEMBRANCA = Object.freeze({ ...PESOS_RELEVANCIA, sim: PESOS_RELEVANCIA.sim + PESOS_RELEVANCIA.rec, rec: 0 });
  var VAZIAS4 = new Set("a o as os um uma de da do das dos em na no nas nos por pela pelo para com sem e ou que se mais ao à seu sua".split(" "));
  var B64A = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  var B64V = new Int8Array(128).fill(-1);
  for (let i = 0; i < 64; i++) B64V[B64A.charCodeAt(i)] = i;

  // engine/src/enredo-generico.js
  var PESO_FUNCAO = Object.freeze({ estabelecer: 0.9, apresentar: 0.9, desenvolver: 1, investigar: 1, complicar: 1.2, descobrir: 1.15, revelar: 1.3, confrontar: 1.4, descansar: 0.6, recuperar: 0.7, preparar: 0.85, reorientar: 0.85, contextualizar: 0.7, resolver: 1.35, transformar: 1.2 });
  var ABR = ["", "Naquela hora, ", "Sem pensar duas vezes, ", "Depois de um longo silêncio, ", "Ainda com a voz presa, ", "Quase sem querer, ", "De repente, ", "Por fim, "];
  var comp = (nucleos) => (...a) => ABR.flatMap((ab) => nucleos.map((f) => {
    const t2 = f(...a);
    return ab + t2;
  })).map((t2) => t2.replace(/^([a-zà-ú])/u, (m) => m.toUpperCase()));
  var DEV = {
    decidir: comp([
      (F2, m) => `${F2} decidiu não esperar mais: ${m}.`,
      (F2, m) => `${F2} escolheu, de vez: ${m}.`,
      (F2, m) => `${F2} pesou o que perdia e o que ganhava, e escolheu ${m}.`,
      (F2, m) => `${F2} resolveu, sem dizer nada a ninguém: ${m}.`,
      (F2, m) => `${F2} entendeu que, se não fosse agora, não seria nunca: ${m}.`,
      (F2, m) => `${F2} tomou partido — ${m}.`,
      (F2, m) => `${F2} riscou as outras saídas e ficou com uma só: ${m}.`,
      (F2, m) => `${F2} assumiu o risco: ${m}.`
    ]),
    reagirContra: comp([
      (F2, O3) => `${O3} disse a ${F2} que haveria troco.`,
      (F2, O3) => `${O3} respondeu com um silêncio que pesou mais do que uma ameaça.`,
      (F2, O3) => `${O3} avisou a ${F2} que aquilo teria preço.`,
      (F2, O3) => `${O3} riu, mas o riso não chegou aos olhos.`,
      (F2, O3) => `${O3} deu as costas a ${F2} e saiu batendo a porta.`,
      (F2, O3) => `${O3} guardou aquilo para cobrar depois, e ${F2} percebeu.`,
      (F2, O3) => `${O3} zombou de ${F2} na frente de todos.`,
      (F2, O3) => `${O3} fechou o rosto e não disse mais nenhuma palavra a ${F2}.`
    ]),
    reagirFavor: comp([
      (F2, O3) => `${O3} prometeu a ${F2} ajudar no que pudesse.`,
      (F2, O3) => `${O3} concordou, ainda que com medo do que viria.`,
      (F2, O3) => `${O3} quis saber de ${F2} o que viria depois, e ficou para ouvir.`,
      (F2, O3) => `${O3} segurou o braço de ${F2}, sem disfarçar a preocupação.`,
      (F2, O3) => `${O3} ofereceu a ${F2} o pouco que tinha guardado.`,
      (F2, O3) => `${O3} disse que iria junto, e ${F2} não teve coragem de recusar.`,
      (F2, O3) => `${O3} discordou em voz alta, mas ficou ao lado de ${F2}.`,
      (F2, O3) => `${O3} ajudou ${F2} a pensar no próximo passo.`
    ]),
    consequencia: comp([
      (F2) => `${F2} teve de refazer os planos do dia seguinte.`,
      (F2) => `a escolha deixou ${F2} sem caminho de volta.`,
      (F2) => `o preço veio logo: ${F2} perdeu a chance de recuar.`,
      (F2) => `ninguém mais olhou para ${F2} do mesmo jeito.`,
      (F2) => `a notícia da escolha de ${F2} correu pela vizinhança.`,
      (F2) => `o que ${F2} tinha guardado foi gasto ali mesmo.`,
      (F2) => `uma porta se abriu para ${F2}, e outra, mais antiga, se fechou.`,
      (F2) => `${F2} ganhou um aliado e, sem saber, um inimigo.`
    ])
  };

  // engine/src/aprendizado.js
  var VAZIAS5 = new Set("a o as os um uma de da do das dos em na no nas nos e que se ele ela eles elas por para com sem mas foi era".split(" "));
  var ESCOPOS_APRENDIZADO = Object.freeze(["global", "estilo", "obra", "personagem", "usuario"]);

  // engine/src/anotacao.js
  var FORMATO_ANOTADO = Object.freeze({
    formato: "motor-narrativo/anotado@1",
    campos: {
      i: "índice da frase no capítulo",
      texto: "a frase como saiu",
      tipo: "acao | fala | interior | descricao | …",
      quem: "id do personagem focal da frase",
      acontecimento: "[{ id, tipo, agente }] eventos do núcleo narrados pela frase (vazio = frase sem evento: descrição, interior)",
      intencao: "o que a frase ou o agente pretende (evento, ato de fala, ou intenção corrente do agente)",
      cadeiaDeMotivos: "ação ← objetivo ← … ← raiz (valor, identidade, necessidade básica, instinto, pressão externa), ou null",
      funcaoDoNarrador: "função da frase (representar, enunciar, interiorizar, …)",
      quemSabe: "nomes de quem sabe do acontecimento (agente e testemunhas)"
    },
    regra: "editar o texto sem contradizer acontecimento, intenção, cadeia de motivos ou quem sabe; a anotação é a fonte da verdade"
  });

  // engine/src/orcamentos.js
  var SUBSISTEMAS_ORCAMENTO = Object.freeze(["agentes", "cascata", "revisao"]);
  var DEGRADACAO = Object.freeze({
    agentes: ["todos os relevantes simulam com detalhe", "só os 2 primeiros relevantes simulam com detalhe", "ninguém simula com detalhe (todos resumidos)"],
    cascata: ["consequências até o limite do capítulo", "metade das consequências por capítulo", "só 1 consequência por capítulo"],
    revisao: ["todas as rodadas de revisão", "uma rodada a menos", "revisão pulada"]
  });

  // engine/src/diretor.js
  var OBJETIVOS_DIRETOR = Object.freeze([
    { id: "clareza", nome: "clareza", entrada: "clareza", definicao: "o leitor entende o que aconteceu e quem fez" },
    { id: "tensao", nome: "tensão", entrada: "tensao", definicao: "o leitor sente o que está em jogo" },
    { id: "curiosidade", nome: "curiosidade", entrada: "curiosidade", definicao: "o leitor quer saber o que vem" },
    { id: "empatia", nome: "empatia", entrada: "empatia", definicao: "o leitor se importa com quem age" },
    { id: "surpresaJusta", nome: "surpresa justa", entrada: "surpresa", definicao: "surpreende com o que foi preparado" },
    { id: "pagamento", nome: "pagamento de promessas", entrada: "pagamento", definicao: "cumpre o que a história prometeu" },
    { id: "tema", nome: "tema", entrada: "tema", definicao: "a cena toca a pergunta da história" },
    { id: "ritmo", nome: "ritmo", entrada: "ritmo", definicao: "alterna e não repete o que acabou de fazer" },
    { id: "voz", nome: "voz", entrada: "voz", definicao: "soa como este narrador" }
  ]);
  var RESTRICOES_DIRETOR = Object.freeze(["coerencia_mundo", "coerencia_personagens"]);
  var FUNCAO_SERVE = Object.freeze({
    representar: { tensao: 0.85, clareza: 0.6, ritmo: 0.55, curiosidade: 0.5 },
    enunciar: { empatia: 0.65, voz: 0.7, clareza: 0.45, tensao: 0.5 },
    descrever: { clareza: 0.55, voz: 0.65, tema: 0.35, ritmo: 0.4 },
    interiorizar: { empatia: 0.9, tema: 0.55, curiosidade: 0.35 },
    expor: { clareza: 0.9, pagamento: 0.5 },
    estruturar: { ritmo: 0.85, clareza: 0.5 },
    focalizar: { curiosidade: 0.75, empatia: 0.5, surpresa: 0.45 },
    avaliar: { tema: 0.85, voz: 0.55, pagamento: 0.4 }
  });

  // engine/src/criticas.js
  var OPOSTOS2 = [["aceso", "apagado"], ["aceso", "apagada"], ["acesa", "apagada"], ["aberto", "fechado"], ["aberta", "fechada"], ["cheio", "vazio"], ["cheia", "vazia"], ["seco", "molhado"], ["seca", "molhada"], ["quente", "frio"], ["quente", "fria"], ["silêncio", "barulho"]];
  var OPOSTO_DE = /* @__PURE__ */ new Map();
  for (const [a, b] of OPOSTOS2) {
    OPOSTO_DE.set(a, b);
    OPOSTO_DE.set(b, a);
  }

  // engine/src/dados/validacao-humana.js
  var VALIDACAO_HUMANA = { "protocolo": "h1", "estado": "sem avaliações humanas", "avaliadores": 0, "itens": 0, "respostas": 0, "nota": "As notas do motor foram calibradas só contra estragos sintéticos; nenhuma foi validada por leitores. Para validar: node tools/avaliacao-humana/gerar-pagina.mjs, avaliar às cegas, e node tools/avaliacao-humana/analisar.mjs." };

  // engine/src/retorica.js
  var RX_RELATIVA = /\bpela primeira vez em (dias|semanas|meses|anos|muito tempo)\b/i;
  var VAZIAS6 = new Set("a o as os um uma de da do das dos em na no nas nos por pela pelo para com sem e ou mas que se ele ela seu sua lhe já ainda mais não só era foi tinha havia isso vez primeira ao à".split(" "));
  var TRANSFORMA = /* @__PURE__ */ new Set(["morrer", "ferir", "revelar", "trair", "desmentir", "interferir", "mentir"]);
  var relForte = (e) => e.tipo === "mudar_relacao" && Math.abs(+e.papeis?.delta || 0) >= 1.5;
  var consequenciaReal = (e) => e.tipo === "consequencia" && ["custo", "punicao", "alteracao", "propagacao", "recompensa"].includes(e.papeis?.papel);
  var RETORICA_PRECONDICOES = Object.freeze([
    {
      id: "transformacao",
      expressao: "Então tudo mudou",
      requisito: "Transformação significativa",
      rx: /\b(tudo mudou|alguma coisa mudou|deixou de ser um dia comum|tudo começou ali)\b/i,
      verificar: (x) => ["sim", "naoEPior"].includes(x.resultado) && x.eventos.some((e) => TRANSFORMA.has(e.tipo) || relForte(e) || consequenciaReal(e))
    },
    {
      id: "expectativa",
      expressao: "O que ninguém esperava",
      requisito: "Baixa expectativa fundamentada",
      rx: /\b(o que ninguém esperava|nada naquele dia indicava)\b/i,
      verificar: (x) => ["simMas", "naoEPior"].includes(x.resultado) || x.eventos.some((e) => e.tipo === "interferir" || e.surpresa)
    },
    {
      id: "primeira_vez",
      expressao: "Pela primeira vez",
      requisito: "Verificação histórica",
      rx: /\bpela primeira vez\b(?! em (dias|semanas|meses|anos|muito tempo))/i,
      destacavel: /,? ?\bpela primeira vez\b,?/i,
      excecao: /\bcomo quem (faz|vê|ouve|sente)[^.]*pela primeira vez/i,
      verificar: (x) => x.eventos.length > 0 && x.eventos.every((e) => !x.jaAconteceu(e.tipo, e.papeis?.agente))
    },
    // v4.92 · P08-C-04: "pela primeira vez em dias/semanas/…" também é afirmação histórica, dentro da janela que ela declara
    {
      id: "primeira_vez_relativa",
      expressao: "Pela primeira vez em dias",
      requisito: "Verificação histórica (na janela declarada)",
      rx: RX_RELATIVA,
      destacavel: /,? ?\bpela primeira vez em (dias|semanas|meses|anos|muito tempo)\b,?/i,
      verificar: (x, texto) => !x.historico || x.historico.sustenta(texto, x.dia)
    },
    {
      id: "finalmente",
      expressao: "Finalmente",
      requisito: "Espera ou objetivo anterior",
      rx: /\b(finalmente|enfim)\b/i,
      destacavel: /,? ?\b(finalmente|enfim)\b,?/i,
      verificar: (x) => x.resultado === "sim" && x.objetivoVelho
    },
    {
      id: "duradoura",
      expressao: "Nunca mais seria o mesmo",
      requisito: "Mudança duradoura",
      rx: /\b(nunca mais (seria|foi)|ia lembrar por muito tempo)\b/i,
      verificar: (x) => x.eventos.some((e) => e.tipo === "morrer" || e.tipo === "ferir" || relForte(e) || consequenciaReal(e) && e.papeis?.papel !== "recompensa")
    },
    {
      id: "compreensao",
      expressao: "Naquele instante compreendeu",
      requisito: "Aquisição de conhecimento",
      rx: /\b(compreendeu|caiu a ficha|se deu conta|entendeu tudo)\b/i,
      verificar: (x) => x.tipoFrase === "emocao" || x.eventos.some((e) => e.tipo === "saber" || e.tipo === "revelar")
    },
    {
      id: "pior_por_vir",
      expressao: "O pior ainda estava por vir",
      requisito: "Consequência futura sustentada",
      rx: /\b(o pior ainda estava por vir|o pior ainda viria)\b/i,
      verificar: (x) => !!x.pendenteFuturo
    }
  ]);

  // engine/src/dados/calibracao.js
  var VALIDACAO = { "embaralhar": { "total": 0.875, "antigo": 0 }, "concordancia": { "total": 1, "antigo": 0 }, "duplicar": { "total": 1, "antigo": 1 }, "semResposta": { "total": 1, "antigo": 0.833 }, "inchar": { "total": 1, "antigo": 1 }, "vocabularioRaro": { "total": 0.792, "antigo": 0 } };

  // engine/src/arcos-narrativos.js
  var FASES_ARCO = ["estabelecimento", "incidente", "comprometimento", "desenvolvimento", "complicacao", "escalada", "crise", "climax", "consequencia", "resolucao", "novoEquilibrio"];
  var IFASE = Object.fromEntries(FASES_ARCO.map((f, i) => [f, i]));

  // engine/src/cadeia-narrativa.js
  var ETAPAS = Object.freeze(["gatilho", "percepcao", "avaliacao", "motivo", "objetivo", "conflito", "plano", "acao", "desfecho", "resultado", "consequencias", "reacao"]);
  var ETAPAS_OBRIGATORIAS = Object.freeze(["gatilho", "percepcao", "avaliacao", "motivo", "objetivo", "acao", "desfecho", "resultado"]);
  var NOME_ETAPA = Object.freeze({ gatilho: "gatilho", percepcao: "percepção e crença", avaliacao: "avaliação e emoção", motivo: "motivo", objetivo: "objetivo", conflito: "conflito", plano: "plano e escolha do meio", acao: "ação", desfecho: "desfecho", resultado: "resultado", consequencias: "consequências", reacao: "reação e revisão" });
  var DESFECHOS2 = Object.freeze(["sim", "nao", "simMas", "naoEPior"]);
  var NIVEIS_OBJETIVO = Object.freeze(["ser", "projeto", "programa", "sequencia"]);
  var MOMENTOS_CONFLITO = Object.freeze(["antecipado", "encontrado"]);
  var TIPOS_CONFLITO = Object.freeze(["interno", "pessoal", "social", "mundo"]);
  var PRAZOS2 = Object.freeze(["imediato", "adiado"]);
  var REVISOES = Object.freeze(["manter", "trocarMeio", "adiar", "desistir", "mudarObjetivo", "concluir"]);

  // engine/src/gatilhos.js
  var NIVEIS_GATILHO = Object.freeze([
    { nivel: 0, nome: "primitivo", descricao: "o tipo de mudança que mexe com qualquer ser que quer alguma coisa" },
    { nivel: 1, nome: "situação arquetípica", descricao: "uma situação humana que existe em qualquer história" },
    { nivel: 2, nome: "gênero ou tropo", descricao: "como um gênero costuma apresentar a situação" },
    { nivel: 3, nome: "sistema do universo", descricao: "a situação nos termos das regras de um mundo" },
    { nivel: 4, nome: "canônico", descricao: "o acontecimento específico da obra" },
    { nivel: 5, nome: "instância", descricao: "o gatilho concreto dentro da obra gerada" }
  ]);

  // engine/src/dados/preferencias-calibradas.js
  var PREFERENCIAS_CALIBRADAS = Object.freeze({ versao: "k01 · vazia", porGenero: {}, porNarrador: {} });

  // engine/src/dramaturgia-geracao.js
  var PECAS_DRAMATURGIA = Object.freeze(["escalada", "viradas", "climax", "sequela"]);
  var FASES_CAPITULO = Object.freeze(["apresentacao", "complicacao", "ponto-medio", "agravamento", "crise", "climax"]);

  // engine/src/obra-base.js
  var VERBOS_DO_MUNDO = VERBOS.filter((v2) => verboDoMundo(v2.inf));
  var VERBOS_SEM_MUNDO = VERBOS.filter((v2) => !verboDoMundo(v2.inf));
  var VERBOS_SO_PROSA = verbosDeTexto(`
reparar em||fixo nat peq ser
fitar||fixo nat ser
contemplar||fixo nat
inspecionar||peq fixo
acariciar||peq tec
tamborilar os dedos em||fixo
desviar os olhos de||fixo nat ser
analisar||peq fixo
inclinar-se sobre||fixo peq
rondar||fixo nat
apalpar||peq tec
sondar||fixo nat
avaliar|de longe/com calma/sem pressa|peq fixo ser
roçar os dedos em||fixo nat peq
vigiar||fixo nat ser
estudar de perto||peq fixo
`).filter((v2) => !verboDoMundo(v2.inf));
  var VAZIAS22 = new Set("a o as os um uma uns umas de da do das dos em na no nas nos por pela pelo para com sem e ou mas que se como quando onde porque já não nem mais muito tão também só ainda então ele ela eles elas seu sua dele dela isso isto aquilo esse essa este esta aquele aquela era foi ser estava tinha havia é são ao aos à às num numa".split(" "));
  var INTERIOR = {
    despertar: [
      "Na vida anterior, {S} nunca tinha acordado num quarto tão grande.",
      "{S} olhou para as próprias mãos pequenas e precisou de um minuto inteiro para aceitar que eram dele.",
      "As lembranças de outra vida voltavam em pedaços: um apartamento apertado, uma tela acesa de madrugada.",
      "{S} sabia o nome daquele corpo antes de alguém dizê-lo em voz alta.",
      "Era estranho ter cinco anos de idade e trinta anos de memória."
    ],
    meta: [
      "{S} conhecia aquele mundo de outro jeito: das páginas que tinha lido na vida anterior.",
      "Se a história seguisse o caminho que ele lembrava, muita gente morreria antes do tempo.",
      "{S} anotou mentalmente o que sabia do futuro e o que já tinha mudado.",
      "Cada escolha dele afastava um pouco mais aquele mundo do que estava escrito.",
      "O que ele sabia do futuro era uma vantagem — até o dia em que deixasse de valer."
    ],
    identidade: [
      `Ninguém podia saber que o herdeiro dos ${FAMILIA_PILOTO} tinha outra alma.`,
      `{S} sorria do jeito que o ${PROTAGONISTA_PILOTO} sorriria, mas pensava do jeito que ele mesmo pensava.`,
      "Às vezes, o corpo reagia antes da cabeça, como se lembrasse de coisas que ele nunca tinha vivido.",
      "{S} se perguntou quanto daquele menino ainda existia ali dentro."
    ],
    poder: [
      "Os Seis Olhos não davam descanso: cada fio de energia ao redor pedia atenção.",
      "{S} sentia a energia correndo sob a pele como água num cano estreito demais.",
      "Usar o Infinito exigia contas que a cabeça de uma criança mal conseguia fazer.",
      "Quanto mais ele via, mais pesada ficava a cabeça."
    ],
    medo: [
      "{S} sabia que havia gente disposta a pagar muito pela cabeça dele.",
      "Ser o mais forte não queria dizer ser invencível — não ainda.",
      "O medo veio baixo, quase educado, e se instalou no peito de {S}."
    ],
    determinacao: [
      "Se aquele mundo ia ter um imperador, seria alguém que soubesse o preço de cada escolha.",
      "{S} decidiu que não seria peça no jogo de ninguém.",
      "Um dia, ele iria além daquele mundo. Primeiro, precisava sobreviver a ele.",
      "{S} prometeu a si mesmo que ninguém que confiasse nele seria deixado para trás."
    ]
  };
  var MENTE2 = {
    aberturas: ["", "", "", "", "", "Por um instante,", "Naquele momento,", "Quase sem querer,", "Antes de dormir,", "Pela décima vez,", "Sem querer,", "Mais uma vez,", "No fundo,", "Em silêncio,", "Enquanto isso,", "Por algum motivo,", "De novo,"],
    verbos: ["ficou remoendo", "deixou a mente voltar para", "repassou na cabeça", "pesou mais uma vez", "teve medo de esquecer", "guardou para si", "pensou em", "lembrou de", "voltou a pensar em", "não conseguia esquecer", "tentou não pensar em", "se pegou pensando em", "comparou tudo com", "fez as contas sobre"],
    objetos: {
      despertar: ["a vida que tinha deixado para trás", "o apartamento apertado da outra vida", "o barulho do trânsito que não existia mais", "o próprio nome antigo, que ninguém ali conhecia", "a última noite antes de acordar naquele corpo", "as mãos pequenas demais para as lembranças que carregavam", "o rosto que via no espelho e ainda não reconhecia", "o cheiro de café que nunca mais sentiria igual"],
      meta: ["o futuro que conhecia das páginas", "as mortes que ainda podiam ser evitadas", "o dia em que a história começaria de verdade", "os nomes que ainda iam aparecer", "cada desvio que já tinha causado", "o que mudaria se ele falasse demais", "a ordem dos acontecimentos que lembrava", "quem ainda nem tinha nascido naquele mundo"],
      identidade: ["o menino que existia antes dele", `o jeito certo de sorrir como um ${FAMILIA_PILOTO}`, "as perguntas que os anciãos faziam baixo", "o segredo que não podia contar a ninguém", "o quanto já se parecia com aquele corpo", "a voz que às vezes saía mais infantil do que queria", "os hábitos que o corpo trazia sem pedir licença"],
      poder: ["o peso dos Seis Olhos atrás da testa", "a energia que corria rápido demais", "a matemática do Infinito", "o limite que ainda não conhecia", "o cansaço que vinha depois de cada técnica", "a distância entre ver e controlar", "o que faria quando fosse adulto"],
      medo: ["os assassinos que o clã mencionava aos sussurros", "o preço que tinham posto na cabeça dele", "o que aconteceria se falhasse uma vez só", "os olhos que o seguiam pelos corredores", "as sombras que pareciam se mexer à noite"],
      determinacao: ["o império que ainda não tinha nome", "as pessoas que queria proteger", "o mundo além daquele mundo", "o dia em que ninguém mandaria nele", "o tipo de líder que não queria ser", "a promessa que tinha feito a si mesmo"]
    }
  };

  // engine/src/obra-preparo-01.js
  var CONTRATO4 = Object.freeze({ "responsabilidade": "v4.0 · multiverso: um viajante (adaptarViajante) assume o papel de protagonista levando identi; v4.59 · BUG-022: o que o viajante trouxe e ainda funciona: um nome do léxico (ou um nome feito na hora, c; v4.51 · P15-C-01 (caminho A): com `experimento.decisaoSeparada`, cada subsistema de decisão tem o seu gera; v4.3 · funções criadas durante a obra são nomeadas (fábrica + argumentos) para entrar no check; Fase 2: núcleo semântico — IDs, histórico de eventos imutável, projeção, grafo, regras (não usa; v4.6 · BUG-031: armazenamento frio síncrono (opcoes.frio: criarFrio(baseArquivo(...)) no Node, baseOPFS", "modulo": "obra-preparo-01", "funcoes": ["preparar1", "preparar2"], "obra": ["$FUNCOES_DE_PROSA", "$SUBSISTEMAS_DECISAO", "AF", "AG", "ARC", "ARCO", "ARCO_POR_TIPO", "CAMPOS_REL", "CANONE_PLANO", "CAUSA_FISICA", "CAUSA_REL", "DEC", "DEC_CENA", "DIARIO", "DIM", "DO_VIAJANTE", "DRAM", "E", "EXP", "EXPR", "FAB", "FIGURANTES", "FIM_PREP", "FORMA", "FRIO", "FRIO_PREP", "GC", "GERACAO_MOLDE", "HR", "INT_CENA", "JANELA", "LI", "LIM", "LIMV", "MEM", "MEMP", "MOT", "MOTIVO_NARRADO", "NI", "NIVEL_CANONE", "NOMES_RX", "NUC", "OB", "ORC", "P", "PAR", "PERFIS_ELENCO", "PERTENCES", "PESO", "PMEM", "PN", "PREF", "RASTRO", "REGISTRO_VIAJANTE", "REL", "RNG", "RNGP", "RNGS", "SATURACAO", "SEM", "SG", "SIMULADOS", "SIS_PODER", "SIT", "SUBSISTEMAS", "THM", "U", "U0", "VIAJ", "VOC", "adaptacoes", "agenda", "ajustarRel", "alvoPalavras", "anotar", "barradosK3", "capAtual", "capCompleto", "capitulos", "chamadasDec", "chaveMolde", "custoTecnica", "dentroDeTentativa", "diaAgora", "ecos", "emissoesEmTentativa", "emitir", "envolverDecisao", "escolhasPelaCrenca", "escolher", "escolherD", "fonteFisica", "fonteRelacoes", "gastarTecnica", "hashSem", "idDeEnt", "mudarRel", "nCap", "nomeDeOrigem", "objLidos", "opcoes", "pensadosObra", "planejando", "planejar", "plano", "plantarPrep", "protegidos", "raizArco", "registrarRel", "registro", "rel", "relDe", "relDiario", "relDo", "relExtras", "relPares", "ressemear", "revelarMandante", "rnd", "rndD", "rndDe", "rndPC", "saberes", "sincObjetivos", "sitRef", "temCampo", "textoFechamento", "textoFioAberto", "titulosUsados", "ultimoPorPai", "ultimosArcos", "usadas", "usoMolde", "usoMoldeVelho", "vetarResultado", "vistaRel", "vistaSaber", "vistas", "vistoCap"], "capitulo": [] });

  // engine/src/obra-preparo-02.js
  var CONTRATO5 = Object.freeze({ "responsabilidade": "Fase 6: linguagem — discurso e correferência, diálogo com estado e voz, diversidade semântica, c; Fase 7: crítica e autorrevisão; v4.0 · observabilidade: tempo por fase, memória, candidatos rejeitados com o motivo (diferença; v4.2 · P02-B: armazenamento persistente opcional — capítulos arquivados e salvamentos vão para o adapt; v4.68 · P02-G-01: só as escritas pendentes ficam guardadas (antes, toda promessa ficava no array para semp; v4.0 · desfecho: o último capítulo fecha cada fio pelo estado real do mundo (texto próprio, va", "modulo": "obra-preparo-02", "funcoes": ["preparar3", "preparar4", "preparar5"], "obra": ["$VERSAO_CHECKPOINT", "$ramificadoDe", "AF", "AG", "APR", "ARC", "ARCO", "ARCO_POR_TIPO", "ARM", "ATO", "AUT", "C0", "CAS", "CKA", "CKP", "COL", "CRIA", "CRIT", "CTRL", "DEC", "DIARIO", "DICENDI2", "DIM", "DIRETOR", "DISC", "DIV", "DLG", "E", "ESCRITAS", "ESTADO_OBRA", "EXP", "EXP0", "FAB", "FALHAS_ESCRITA", "FOC", "FONTES", "FRIO", "G", "GC", "HASHES", "HOOKS_PROSA", "HR", "IA", "INT_CENA", "JANELA_MEM", "LI", "LIM", "LING", "LM", "MEM", "MEMP", "MOT", "MOTIVO_NARRADO", "MT", "MW", "NARR", "NARRADOR", "NESCRITAS", "NI", "NUC", "NUC_ACOES", "OB", "OBS", "ORC", "P", "PAR", "PENDENTES", "PESO", "PESOS_CRIT", "PMEM", "PN", "RASTRO", "RD", "REGISTRO_VIAJANTE", "REGRAS_CASCATA", "REL", "RE_NOMES", "RNG", "RNGP", "RNGS", "SATURACAO", "SEGREDOS", "SELECAO", "SEM_LING", "SG", "SISTEMAS", "SIT", "THM", "TOM", "TRACO_LUGAR", "U", "U0", "achaQueSabe", "adaptacoes", "agenda", "aguardarEscritas", "arquivadosAte", "arquivarPagina", "avaliarPedido", "barradosK3", "capAtual", "capCompleto", "capitulos", "checkpoint", "compactadosAte", "cont", "dentroDeTentativa", "desfechoFinal", "emissoesEmTentativa", "emitir", "envolverDecisao", "escolhasPelaCrenca", "escolher", "exposicaoDe", "exposicaoLugar", "fem", "figuranteDe", "fonteFisica", "fonteRelacoes", "generoLugar", "gravarArm", "idDeEnt", "local", "manifestoObra", "nCap", "nomeSuspeito", "objLidos", "opcoes", "pad", "pensadosObra", "plano", "plantarPrep", "protegidos", "realizarEvento", "registro", "relExtras", "relPares", "resumoFrases", "rnd", "rndDe", "saberes", "sincronizarHora", "sitRef", "textoLembranca", "titulosUsados", "ultimoPorPai", "ultimosArcos", "usadas", "usoMolde", "usoMoldeVelho", "vistoCap"], "capitulo": [] });

  // engine/src/obra-fecho-01.js
  var CONTRATO6 = Object.freeze({ "responsabilidade": "v4.72 · BUG-037: fora do piloto, os dados estruturados saem com os termos do universo (o texto dos capítu; v4.27 · P06-C-02: as sete perguntas de um acontecimento (por quê, quem, condições, objetivo, mudança, efei; v4.30 · P04-C: resumos estruturados (cena e capítulo, do histórico pelo índice) e consolidação em arco,", "modulo": "obra-fecho-01", "funcoes": ["preparar6"], "obra": ["AF", "AG", "APR", "ARC", "ARM", "CANONE_PLANO", "CAS", "CF0", "COL", "CRIA", "CRIT", "DIM", "DIRETOR", "DISC", "DIV", "DLG", "E", "ESCRITAS", "EXP", "FOC", "FONTES", "FORMA", "FRIO", "G", "GC", "HASHES", "IA", "JANELA_MEM", "LI", "LIM", "LING", "LM", "MEM", "MOT", "MOTIVO_NARRADO", "MT", "MW", "NARR", "NARRADOR", "NESCRITAS", "NI", "NIVEL_CANONE", "NUC", "OB", "OBS", "OBT", "OLC", "ORC", "P", "PAR", "PESO", "PESOS_CRIT", "PMEM", "PN", "RASTRO", "RD", "REGISTRO_VIAJANTE", "REL", "SELECAO", "SG", "SIT", "THM", "TOM", "U", "VD", "VIAJ", "VOC", "afR", "afeto", "agenda", "agentes", "aguardarEscritas", "aliases", "aprendizado", "arco", "barradosK3", "cadeias", "canone", "capitulos", "chamadasDec", "classesUsadas", "coletivos", "comVoc", "cont", "continuidade", "criatividade", "critica", "emissoesEmTentativa", "escolhasPelaCrenca", "estado", "funcoes", "linguagem", "media0", "memoria", "metas", "multiverso", "mundo", "nCap", "nCrit", "nF", "narrador", "narrativa", "nomeDe", "nucleo", "objetivos", "observabilidade", "opcoes", "pad", "rede", "registro", "resumoFrases", "saberes", "saida", "sincObjetivos", "totMs"], "capitulo": [] });

  // engine/src/obra-capitulo-01.js
  var CONTRATO7 = Object.freeze({ "responsabilidade": "v4.56: entre capítulos não há frase candidata nem cena: o diário do mundo fecha, e as decisões; v5.2 · P12-A-01 (seção 104): a primeira conversa genérica do plano vira a cena de uma situação composta d; Fase 4: o mundo anda antes do capítulo; quem o plano do capítulo traz é simulado em detalhe", "modulo": "obra-capitulo-01", "funcoes": ["capitulo1", "capitulo2"], "obra": ["AG", "ARM", "C0", "CAS", "CKA", "CTRL", "DEC", "DEC_CENA", "DIARIO", "E", "EXP", "EXPR", "LIM", "MEMP", "MW", "NI", "NUC", "OBS", "ORC", "P", "SATURACAO", "SIT", "THM", "U", "alvoPalavras", "chamadasDec", "checkpoint", "dentroDeTentativa", "gravarArm", "opcoes", "pad", "planejar", "ressemear"], "capitulo": ["c", "garantirMisterio", "idxEvCap", "marcar", "pc", "tFase"] });

  // engine/src/obra-capitulo-02.js
  var CONTRATO8 = Object.freeze({ "responsabilidade": "v4.55: com decisaoSeparada, uma frase pronta (sentença inteira) não volta mais de duas vezes na; v2.6 · transação: a frase aprovada confirma o que o texto dela mexeu no mundo; a rejeitada des; v2.6 · 48: críticos antes de aceitar — concordância e elemento repetido rejeitam o candidato (ou co; v4.61 · BUG-027: o que a cena já sabe para fundamentar uma expressão de importância; v4.56: com decisaoSeparada, o acontecimento decidido que a frase anterior acabou de contar fica; v4.2 · P01-B: auditoria de transação — com opcoes.auditarTransacoes, compara a pegada de cada subsiste", "modulo": "obra-capitulo-02", "funcoes": ["capitulo3"], "obra": ["$falharDepois", "$idxAntes", "AF", "AG", "APR", "CAS", "CRIA", "CRIT", "DEC", "DIARIO", "DISC", "DIV", "DLG", "E", "EXP", "EXPR", "FOC", "G", "HOOKS_PROSA", "HR", "JANELA", "LM", "MT", "MW", "NARR", "NI", "NOMES_RX", "NUC", "OBS", "P", "PESO", "REL", "RE_NOMES", "SATURACAO", "SEGREDOS", "TOM", "U", "VIAJ", "achaQueSabe", "capAtual", "chaveMolde", "cont", "dentroDeTentativa", "emitir", "escolher", "local", "mudarRel", "opcoes", "pensadosObra", "planejando", "ressemear", "rnd", "rndDe", "sincronizarHora", "usadas", "usoMolde", "usoMoldeVelho"], "capitulo": ["ATOS_DA_CENA", "AUD", "AVULSO", "CONSEQ_NEG", "CTX_LIVRE", "GD", "JANELA_SAT", "LIM_SAT", "PAUTA", "REACAO", "RET", "ROT", "SAT", "SEG_REP", "SLOT", "TX_PROSA", "aceita", "antConteudo", "ausentes0", "c", "cenaAtual", "cenaEv", "checar", "checarParte", "comMarco", "comecos", "comoPlano", "composta", "contar3", "contar3ok", "contar4", "conteudo", "contextoRetorico", "copiarCtx", "criticar0", "ctx", "dramatizarAto", "elipticos", "ensinar", "escolhaDaFala", "faixaAlvo", "fecharPauta", "fecharRoteiro", "frase", "frase0", "frases", "itemRoteiro", "ligarUltima", "longa", "marcar", "marcarFrase", "marcarSaturacao", "minus", "montarPauta", "montarRoteiro", "mortosNoInicio", "muitoLonga", "nTam", "noticiasCap", "novosDesde", "palavras", "pctx", "pegadas", "pparte", "reaplicarPlanoNaPosse", "recentes", "ref", "reforcarLonga", "rej0", "restaurarCtx", "roteiroLog", "sabe", "saturada", "somaTam", "sortearFaixa", "tentar", "toks", "ultimaFala", "usoReacao", "vezesFrase", "vistos3", "vistos4"] });

  // engine/src/obra-capitulo-03.js
  var CONTRATO9 = Object.freeze({ "responsabilidade": "v4.44 · P03-G-04: um plano por ação da frase — a 2ª oração de uma frase composta planeja a sua própria açã; v4.44 · P03-G-01: frase montada fora de uma tentativa (sem slot) também planeja: o núcleo valida a ação an; Fase 6: ação montada pela gramática (sintagmas com traços → coordenação com elipse ou subordinad; v4.60 · BUG-025: a descrição tem finalidade decidida antes do texto (seção 78), e o detalhe segue a final; v2.6 · 41: par adjacente — pergunta feita a alguém presente recebe resposta, recusa ou desvio na ho; Fase 4: a personalidade decide o primeiro movimento (quem é fechado recusa, quem é pouco honesto", "modulo": "obra-capitulo-03", "funcoes": ["capitulo4"], "obra": ["$falharDepois", "$marcoCena", "$relCls", "AF", "AG", "ATO", "CKP", "CRIT", "DEC", "DIARIO", "DICENDI2", "DIV", "DLG", "E", "EXP", "EXPR", "FIGURANTES", "G", "HOOKS_PROSA", "LIM", "LING", "LM", "MEM", "MOT", "MW", "NI", "NUC", "OB", "P", "PERTENCES", "PESO", "RD", "REL", "RNGS", "SELECAO", "SG", "TOM", "U", "alvoPalavras", "anotar", "barradosK3", "cont", "dentroDeTentativa", "emitir", "escolher", "escolherD", "exposicaoDe", "figuranteDe", "hashSem", "local", "mudarRel", "opcoes", "registro", "relDe", "relDiario", "relPares", "rnd", "saberes", "sincObjetivos", "sincronizarHora"], "capitulo": ["AUD", "AVULSO", "GD", "PAUTA", "PESO_MODO", "ROT", "SLOT", "TENSAS", "TX_PROSA", "abrirCena", "acao", "acaoLista", "agirComposto", "alvoCena", "alvoDaCena", "c", "cenaAtual", "cenaParalela", "cenas", "checar", "comMarco", "comecos", "comoPlano", "composta", "conversa", "conversa0", "copiarCtx", "ctx", "ctxAnterior", "desfazerParesNovos", "doerFerido", "ecoEmocional", "elipticos", "encher", "ensinar", "exporAlgo", "extrasDeFuncao", "faixaAlvo", "falar", "falar0", "falar1", "fatoPara", "fecharSlot", "figurante", "finalidadeDescricao", "foraDaCena", "frase", "frases", "importanciaCena", "itemRoteiro", "lembrar", "longa", "lugarPara", "meta", "modoCena", "montarRoteiro", "muitoLonga", "narrarObjetivos", "outroDe", "palavras", "pc", "pctx", "pegadas", "pensar", "pensarComCausa", "pparte", "reagir", "reagirTransicao", "reaplicarPlanoNaPosse", "ref", "reforcarLonga", "relSnapshot", "responderPergunta", "restaurarCtx", "roteiroLog", "sabe", "sentir", "sortearFaixa", "sortearFuncao", "tentar", "tentar0", "toks", "ultimaFala", "vistaRelDe", "vistos3"] });

  // engine/src/obra-capitulo-04.js
  var CONTRATO10 = Object.freeze({ "responsabilidade": "v4.55: com decisaoSeparada, as rodadas são da cena; o que falta de texto vem de prosa sem acont; Fase 4: só vira texto a interferência que um opositor de fato executou na simulação (tipo e obje; v4.86 · P07-F-02: preparação relevante que fechou sem pagamento (a janela passou) é dita, não some calada; v4.74 · P07-A-03: a pendência vencida de um arco ainda aberto (ativo ou adormecido) é adiada uma vez, não; Fase 5: a revelação não cai do céu — uma pista vem antes (mistério da mentira); Fase 5: contrato de cena (estado inicial → transformação realizada)", "modulo": "obra-capitulo-04", "funcoes": ["capitulo5"], "obra": ["AF", "AG", "ARC", "AUT", "CAS", "DEC", "E", "EXP", "EXPR", "FAB", "G", "IA", "MOTIVO_NARRADO", "MT", "MW", "NARRADOR", "NI", "NUC", "P", "RD", "REL", "SG", "THM", "TOM", "U", "achaQueSabe", "agenda", "avaliarPedido", "cont", "custoTecnica", "emitir", "escolher", "escolherD", "gastarTecnica", "local", "nomeSuspeito", "opcoes", "plantarPrep", "registrarRel", "registro", "rel", "rnd", "rndPC", "textoFechamento"], "capitulo": ["CENA", "GD", "MUNDO_EVT", "acao", "acaoLista", "c", "cenas", "cenasExtras", "centralFeita", "contarMundo", "continuidadeDoDia", "contratoAtual", "conversa", "ctx", "encher", "estadoNarr", "falar", "fecharContratoAtual", "feridoAoAbrir", "figurante", "frase", "frases", "idxMundo", "meta", "nMundo", "narrarObjetivos", "outroDe", "palavras", "pc", "pensar", "pistasAoAbrir", "pressaoFeita", "ref", "sentir", "tentar"] });

  // engine/src/obra-capitulo-05.js
  var CONTRATO11 = Object.freeze({ "responsabilidade": "v2.6 · 4.8: se o capítulo vai ficar curto, o diretor acrescenta uma cena com objetivo (desenvolvim; Fase 4: o aliado chega trazendo o que fez fora de cena, ou o dilema que a simulação criou para e; v4.74 · P07-A-03: o arco da pergunta da cena é decidido agora (a janela de memória pode tirar a tarefa da; v4.83 · P07-G-01: o motivo recorrente do tema, quando a cena comporta e já passou tempo desde o último (o; v4.86 · P07-F-02: no último capítulo, o que ficou em aberto é registrado e (no máximo dois fios) nomeado,; v4.85 · P07-F-01: o eco de uma preparação paga, com o que a memória guardou do plantio (experimento ecoPre", "modulo": "obra-capitulo-05", "funcoes": ["capitulo6"], "obra": ["AF", "AG", "ARC", "CAUSA_FISICA", "CRIT", "DEC", "DEC_CENA", "E", "EXP", "EXPR", "FAB", "FIGURANTES", "FIM_PREP", "FRIO", "G", "GC", "GERACAO_MOLDE", "INT_CENA", "JANELA", "JANELA_MEM", "LIM", "LING", "MEM", "MOT", "MT", "MW", "NARRADOR", "NI", "NUC", "OB", "OBS", "ORC", "P", "PAR", "PESOS_CRIT", "PMEM", "RASTRO", "RD", "REL", "RNGS", "SEGREDOS", "SG", "SIT", "SUBSISTEMAS", "THM", "VOC", "adaptacoes", "alvoPalavras", "capitulos", "chamadasDec", "cont", "desfechoFinal", "ecos", "emitir", "escolhasPelaCrenca", "escolher", "escolherD", "exposicaoDe", "exposicaoLugar", "hashSem", "local", "mudarRel", "nCap", "opcoes", "plano", "plantarPrep", "protegidos", "realizarEvento", "registro", "revelarMandante", "rnd", "rndPC", "saberes", "sincObjetivos", "sincronizarHora", "textoFioAberto", "textoLembranca", "ultimoPorPai", "usadas", "usoMolde", "usoMoldeVelho", "vistoCap"], "capitulo": ["CENA", "GD", "PAUTA", "RET", "abrirCena", "acao", "alvoCena", "alvoDaCena", "ausentes0", "c", "cenaEv", "cenaParalela", "cenas", "cenasExtras", "centralFeita", "checar", "contextoRetorico", "continuidadeDoDia", "contratoAtual", "ctx", "doerFerido", "ecoEmocional", "elipticos", "encher", "ensinar", "estadoNarr", "falar", "fecharContratoAtual", "fecharRoteiro", "feridoAoAbrir", "figurante", "frase", "frases", "g0", "garantirMisterio", "importanciaCena", "lembrar", "ligarUltima", "lugarPara", "marcar", "marcarSaturacao", "meta", "modoCena", "montarPauta", "mortosNoInicio", "narrarObjetivos", "necessidade", "noticiasCap", "outroDe", "palavras", "pc", "pensar", "pensarComCausa", "pistasAoAbrir", "pressaoFeita", "proxLuta", "reagir", "ref", "roteiroLog", "sabe", "saturada", "sentir", "sortearFuncao", "tentar", "texto", "titulo"] });

  // engine/src/obra-capitulo-06.js
  var CONTRATO12 = Object.freeze({ "responsabilidade": "v4.85 · P07-F-01: preparação que deixou de estar aberta procura o plantio na memória e resolve a pendência; v2.6 · 4.7: as estatísticas guardam um resumo mínimo de cada frase ANTES do modo leve descartar os; v4.3/v4.4 · BUG-031: janela de memória — o que pertence a capítulos anteriores aos N últimos s", "modulo": "obra-capitulo-06", "funcoes": ["capitulo7", "capitulo8"], "obra": ["$VERSAO_CHECKPOINT", "$idxLote", "AG", "ARC", "ARM", "C0", "COL", "DIM", "DIRETOR", "E", "EXP", "FAB", "FIM_PREP", "FRIO", "GC", "HASHES", "JANELA_MEM", "LI", "LIM", "MW", "NARR", "NI", "NUC", "OBS", "P", "PMEM", "PN", "RD", "SG", "arquivadosAte", "auditarFontes", "capitulos", "compactarAte", "diaAgora", "ecos", "gravarArm", "idDeEnt", "nCap", "opcoes", "pad", "plantarPrep", "resumoFrases"], "capitulo": ["c", "frases", "idxEvCap", "marcar", "pc"] });

  // engine/src/obra-funcoes-01.js
  var CONTRATO13 = Object.freeze({ "responsabilidade": "instala as funções auditarFontes, compactarAte", "modulo": "obra-funcoes-01", "funcoes": ["instalarFuncoes1"], "obra": ["AF", "AG", "CRIT", "DLG", "DO_VIAJANTE", "E", "EXP", "FONTES", "FRIO", "GC", "HASHES", "MEM", "MEMP", "MW", "NI", "NUC", "OB", "OBS", "P", "RD", "REGISTRO_VIAJANTE", "arquivarPagina", "auditarFontes", "capitulos", "compactadosAte", "compactarAte", "gravarArm", "objLidos", "opcoes", "pad", "registro", "saberes"], "capitulo": [] });

  // engine/src/obra-capitulo-funcoes-01.js
  var CONTRATO14 = Object.freeze({ "responsabilidade": "instala as funções garantirMisterio", "modulo": "obra-capitulo-funcoes-01", "funcoes": ["instalarFuncoesDoCapitulo1"], "obra": ["AG", "E", "EXP", "FAB", "NI", "NUC", "P"], "capitulo": ["garantirMisterio"] });

  // engine/src/obra.js
  var SUBSISTEMAS_DECISAO = Object.freeze(["enredo", "afeto", "saga", "rede", "metas", "planoCena", "relogio"]);

  // engine/src/perfis-piloto.js
  var PERFIS = PACOTES.jujutsu?.perfis || {};

  // engine/src/leitorseres.js
  var ADJS = /* @__PURE__ */ new Set();
  for (const a of ADJETIVOS) for (const f of [a.m, a.f, a.m + "s", a.f + "s"]) ADJS.add(f.split(" ")[0]);

  // engine/src/combinacoes.js
  var FUNC = {};
  var fx = (c2, ws) => {
    for (const w of ws.split(" ")) FUNC[w] = c2;
  };
  fx("D", "o a os as um uma uns umas");
  fx("S", "ante após até com contra de desde em entre para perante por sem sob sobre trás");
  fx("O", "eu tu ele ela nós eles elas me te se lhe lhes nos mim ti si você vocês isso isto aquilo esse essa este esta aquele aquela meu minha seu sua nosso nossa quem algo alguém ninguém nada tudo");
  fx("C", "e ou mas porém contudo que porque pois quando enquanto embora nem portanto");
  fx("U", "dois duas três quatro cinco seis sete oito nove dez cem mil");

  // engine/src/mente-motivacional.js
  var LEITURA_POR_CATEGORIA = Object.freeze({ cuidado: "benevolencia", social: "necessidade", violencia: "honra", engano: "interesse", politica: "interesse", estudo: "curiosidade", treino: "missao", trabalho: "necessidade", ideal: "ideologia", descanso: "necessidade" });

  // engine/src/ficha.js
  var TIPOS_DE_FICHA = Object.freeze(["personagem", "criatura", "narrador", "coletivo"]);
  var PAPEIS_FICHA = Object.freeze(["protagonista", "aliado", "antagonista", "mentor", "rival", "neutro", "oponente"]);
  var VOZES_FICHA = Object.freeze(["formal", "seco", "caloroso", "ironico", "nervoso", "sabio", "bruto"]);
  var ARQUETIPOS = Object.freeze({
    comum: { tipo: "personagem", papel: "neutro", tracos: {}, valores: {}, desejos: {} },
    heroi: { tipo: "personagem", papel: "protagonista", tracos: { risco: 0.7, lealdade: 0.75, empatia: 0.65, orgulho: 0.6 }, valores: { justica: 7, cuidado: 5 }, desejos: { honra: 7, idealismo: 6 }, voz: "caloroso" },
    mentor: { tipo: "personagem", papel: "mentor", tracos: { paciencia: 0.8, inteligencia: 0.75, prudencia: 0.7, autocontrole: 0.75 }, valores: { disciplina: 7, tradicao: 5 }, desejos: { ordem: 6 }, voz: "sabio" },
    rival: { tipo: "personagem", papel: "rival", tracos: { competitividade: 0.85, orgulho: 0.8, ambicao: 0.75 }, valores: { liberdade: 5 }, desejos: { status: 8, honra: 6 }, voz: "seco" },
    vilao: { tipo: "personagem", papel: "antagonista", tracos: { ambicao: 0.85, empatia: 0.15, honestidade: 0.2, autocontrole: 0.7 }, valores: { obediencia: -4, piedade: -6 }, desejos: { poder: 9, status: 6 }, voz: "formal" },
    curandeiro: { tipo: "personagem", papel: "aliado", tracos: { empatia: 0.9, paciencia: 0.7, agressividade: 0.1 }, valores: { cuidado: 9, piedade: 7 }, desejos: { familia: 5, tranquilidade: 6 }, voz: "caloroso" },
    trapaceiro: { tipo: "personagem", papel: "neutro", tracos: { honestidade: 0.15, criatividade: 0.85, impulsividade: 0.65, sociabilidade: 0.7 }, valores: { verdade: -5, liberdade: 7 }, desejos: { independencia: 8, poupanca: 5 }, voz: "ironico" },
    guardiao: { tipo: "personagem", papel: "aliado", tracos: { disciplina: 0.85, lealdade: 0.85, prudencia: 0.65 }, valores: { lealdade: 9, protecaoDosFortes: 6, obediencia: 6 }, desejos: { ordem: 7 }, voz: "bruto" },
    predador: { tipo: "criatura", tracos: { agressividade: 0.85, impulsividade: 0.7, risco: 0.7 }, valores: {}, desejos: { comer: 9 } },
    presa: { tipo: "criatura", tracos: { prudencia: 0.9, risco: 0.1, impulsividade: 0.6 }, valores: {}, desejos: { comer: 7, tranquilidade: 6 } },
    narrador_classico: { tipo: "narrador", prioridades: OBJETIVOS_DIRETOR.map((o) => o.id) },
    narrador_suspense: { tipo: "narrador", prioridades: ["tensao", "curiosidade", "clareza", "surpresaJusta", "empatia", "pagamento", "tema", "ritmo", "voz"] },
    ordem_hierarquica: { tipo: "coletivo", regra: "lider", ideologia: { obediencia: 8, tradicao: 7 } },
    assembleia: { tipo: "coletivo", regra: "voto", ideologia: { justica: 7, liberdade: 6 } }
  });
  var CAMPOS2 = Object.freeze({
    comum: ["nome", "tipo", "arquetipo", "id", "descricao"],
    personagem: ["papel", "tracos", "valores", "desejos", "competencias", "crencas", "voz", "ironia", "deveres", "medos", "metas"],
    criatura: ["tracos", "desejos", "competencias", "medos"],
    narrador: ["prioridades", "restricoes", "pessoa"],
    coletivo: ["membros", "regra", "lider", "missao", "interesse", "ideologia", "conselho"]
  });

  // engine/src/frames.js
  var P3 = (tipos, obrigatorio = true) => ({ obrigatorio, tipos: [].concat(tipos) });
  var ABSTRATOS = {
    evento_geral: { categoria: "acao", papeis: { agente: P3("agente_capaz") }, construcoes: ["agente + verbo"], efeitoSemantico: "nenhum" },
    transferencia: { pai: "evento_geral", categoria: "acao", papeis: { agente: P3("agente_capaz"), tema: P3("entidade_transferivel"), destinatario: P3("entidade_receptora") }, construcoes: ["agente + verbo + tema + a + destinatario", "agente + pronome_indireto + verbo + tema"], efeitoSemantico: "transferir_posse" },
    manipulacao: { pai: "evento_geral", categoria: "acao", papeis: { agente: P3("agente_capaz"), objeto: P3(["objeto", "parte_do_corpo"]), instrumento: P3("instrumento", false) }, construcoes: ["agente + verbo + objeto", "agente + verbo + objeto + com + instrumento"], efeitoSemantico: "mudar_estado" },
    movimento: { pai: "evento_geral", categoria: "movimento", papeis: { agente: P3("agente_capaz"), destino: P3("lugar", false), origem: P3("lugar", false), caminho: P3("caminho", false) }, construcoes: ["agente + verbo", "agente + verbo + para + destino", "agente + verbo + de + origem", "agente + verbo + por + caminho"], efeitoSemantico: "mudar_lugar" },
    percepcao: { pai: "evento_geral", categoria: "percepcao", papeis: { agente: P3("ser"), estimulo: P3("entidade") }, construcoes: ["agente + verbo + estimulo"], efeitoSemantico: "perceber" },
    comunicacao: { pai: "evento_geral", categoria: "comunicacao", papeis: { agente: P3("ser"), mensagem: P3("informacao"), destinatario: P3("ser", false) }, construcoes: ["agente + verbo + mensagem", "agente + verbo + a + destinatario + que + mensagem", "agente + pronome_indireto + verbo + mensagem"], efeitoSemantico: "comunicar" },
    cognicao: { pai: "evento_geral", categoria: "pensamento", papeis: { agente: P3("ser"), conteudo: P3(["informacao", "evento"]) }, construcoes: ["agente + verbo + conteudo", "agente + verbo + que + conteudo"], efeitoSemantico: "saber" },
    emocao_frame: { pai: "evento_geral", categoria: "emocao", papeis: { agente: P3("ser"), estimulo: P3("entidade", false), emocao: P3("emocao", false) }, construcoes: ["agente + verbo", "agente + verbo + estimulo"], efeitoSemantico: "sentir" },
    relacao_social: { pai: "evento_geral", categoria: "relacao", papeis: { agente: P3("ser"), paciente: P3(["ser", "grupo"]) }, construcoes: ["agente + verbo + paciente", "agente + se + verbo + com + paciente"], efeitoSemantico: "mudar_relacao" },
    conflito: { pai: "evento_geral", categoria: "conflito", papeis: { agente: P3("agente_capaz"), paciente: P3(["ser", "objeto"]), instrumento: P3("instrumento", false) }, construcoes: ["agente + verbo + paciente", "agente + verbo + paciente + com + instrumento"], efeitoSemantico: "ferir" },
    cuidado: { pai: "evento_geral", categoria: "acao", papeis: { agente: P3("agente_capaz"), paciente: P3("ser") }, construcoes: ["agente + verbo + paciente"], efeitoSemantico: "curar" },
    mudanca_de_estado: { pai: "evento_geral", categoria: "mudanca", papeis: { agente: P3("agente_capaz", false), objeto: P3(["objeto", "lugar", "coisa"]) }, construcoes: ["agente + verbo + objeto", "objeto + se + verbo"], efeitoSemantico: "mudar_estado" },
    criacao: { pai: "evento_geral", categoria: "acao", papeis: { agente: P3("agente_capaz"), produto: P3(["objeto", "informacao"]), material: P3("recurso", false) }, construcoes: ["agente + verbo + produto", "agente + verbo + produto + com + material"], efeitoSemantico: "criar" },
    decisao: { pai: "evento_geral", categoria: "pensamento", papeis: { agente: P3("ser"), opcao: P3(["evento", "informacao"]) }, construcoes: ["agente + verbo + opcao", "agente + verbo + por + opcao"], efeitoSemantico: "decidir" },
    aprendizado: { pai: "evento_geral", categoria: "acao", papeis: { agente: P3("ser"), conteudo: P3("informacao"), destinatario: P3("ser", false) }, construcoes: ["agente + verbo + conteudo", "agente + verbo + conteudo + a + destinatario"], efeitoSemantico: "praticar" }
  };
  var CONCRETOS = [
    // transferência
    ["entregar", "transferencia", "entregar|passar|repassar"],
    ["dar", "transferencia", "dar|ofertar|presentear"],
    ["devolver_f", "transferencia", "devolver|restituir", "transferir_posse"],
    ["emprestar_f", "transferencia", "emprestar|ceder"],
    ["vender", "transferencia", "vender|negociar", "transferir_posse", { papeis: { preco: P3("dinheiro", false) }, construcoes: ["agente + verbo + tema + a + destinatario + por + preco"] }],
    ["pagar_f", "transferencia", "pagar|quitar|remunerar", "pagar", { papeis: { tema: P3("dinheiro") } }],
    ["doar", "transferencia", "doar|legar"],
    ["enviar", "transferencia", "enviar|mandar|despachar"],
    ["roubar", "transferencia", "roubar|furtar|surrupiar", "transferir_posse", { papeis: { destinatario: P3("entidade_receptora", false), vitima: P3("ser", false) }, construcoes: ["agente + verbo + tema", "agente + verbo + tema + de + vitima"] }],
    ["receber", "transferencia", "receber|ganhar|obter", "transferir_posse", { construcoes: ["destinatario + verbo + tema", "destinatario + verbo + tema + de + agente"] }],
    // manipulação
    ["pegar_f", "manipulacao", "pegar|apanhar|agarrar|segurar", "pegar"],
    ["soltar_f", "manipulacao", "soltar|largar|deixar cair", "soltar"],
    ["abrir_f", "manipulacao", "abrir|destrancar|escancarar", "abrir"],
    ["fechar_f", "manipulacao", "fechar|trancar|cerrar", "fechar"],
    ["acender_f", "manipulacao", "acender|iluminar|inflamar", "acender"],
    ["apagar_f", "manipulacao", "apagar|extinguir|abafar", "apagar"],
    ["guardar_f", "manipulacao", "guardar|esconder|ocultar", "guardar", { papeis: { recipiente: P3(["objeto", "lugar"], false) }, construcoes: ["agente + verbo + objeto + em + recipiente"] }],
    ["quebrar", "manipulacao", "quebrar|partir|rachar|estilhaçar", "destruir"],
    ["consertar", "manipulacao", "consertar|reparar|remendar", "mudar_estado"],
    ["limpar", "manipulacao", "limpar|lavar|esfregar", "mudar_estado"],
    ["empurrar", "manipulacao", "empurrar|arrastar|puxar", "mudar_estado"],
    ["jogar", "manipulacao", "jogar|atirar|arremessar|lançar", "mudar_estado"],
    ["cortar", "manipulacao", "cortar|fatiar|serrar", "mudar_estado"],
    ["tocar_f", "manipulacao", "tocar|roçar|acariciar", "nenhum"],
    ["vestir", "manipulacao", "vestir|calçar|pôr", "mudar_estado"],
    ["amarrar", "manipulacao", "amarrar|prender|atar", "mudar_estado"],
    // movimento
    ["ir", "movimento", "ir|seguir|rumar"],
    ["chegar", "movimento", "chegar|alcançar"],
    ["sair", "movimento", "sair|partir|deixar"],
    ["entrar", "movimento", "entrar|adentrar"],
    ["correr", "movimento", "correr|disparar|galopar"],
    ["fugir", "movimento", "fugir|escapar|evadir"],
    ["voltar", "movimento", "voltar|regressar|retornar"],
    ["subir", "movimento", "subir|escalar|galgar"],
    ["descer", "movimento", "descer|baixar"],
    ["atravessar", "movimento", "atravessar|cruzar|transpor"],
    ["seguir_alguem", "movimento", "seguir|perseguir|rastrear", "mudar_lugar", { papeis: { alvo: P3("ser") }, construcoes: ["agente + verbo + alvo"] }],
    ["nadar", "movimento", "nadar|mergulhar"],
    ["voar", "movimento", "voar|planar"],
    ["esconder_se", "movimento", "esconder-se|abrigar-se|ocultar-se"],
    // percepção
    ["ver", "percepcao", "ver|enxergar|avistar|notar"],
    ["ouvir", "percepcao", "ouvir|escutar"],
    ["cheirar", "percepcao", "cheirar|farejar"],
    ["sentir_tato", "percepcao", "sentir|apalpar"],
    ["provar", "percepcao", "provar|saborear"],
    ["observar", "percepcao", "observar|vigiar|espreitar|espiar"],
    ["reconhecer", "percepcao", "reconhecer|identificar"],
    ["descobrir", "percepcao", "descobrir|encontrar|achar"],
    // comunicação
    ["dizer", "comunicacao", "dizer|falar|contar"],
    ["perguntar", "comunicacao", "perguntar|indagar|questionar"],
    ["responder", "comunicacao", "responder|retrucar|replicar"],
    ["avisar", "comunicacao", "avisar|alertar|advertir"],
    ["prometer_f", "comunicacao", "prometer|jurar|garantir", "prometer"],
    ["mentir_f", "comunicacao", "mentir|enganar|iludir", "enganar"],
    ["confessar", "comunicacao", "confessar|admitir|revelar", "revelar"],
    ["ordenar", "comunicacao", "ordenar|mandar|exigir"],
    ["pedir", "comunicacao", "pedir|solicitar|implorar|suplicar"],
    ["ameacar", "comunicacao", "ameaçar|intimidar"],
    ["convencer", "comunicacao", "convencer|persuadir"],
    ["elogiar", "comunicacao", "elogiar|louvar"],
    ["insultar", "comunicacao", "insultar|ofender|xingar", "mudar_relacao"],
    ["gritar", "comunicacao", "gritar|berrar|bradar"],
    ["sussurrar", "comunicacao", "sussurrar|murmurar|cochichar"],
    ["negar", "comunicacao", "negar|desmentir"],
    ["explicar", "comunicacao", "explicar|esclarecer"],
    ["escrever", "comunicacao", "escrever|redigir|anotar"],
    // cognição e decisão
    ["saber_f", "cognicao", "saber|conhecer"],
    ["lembrar", "cognicao", "lembrar|recordar|rememorar"],
    ["esquecer", "cognicao", "esquecer|olvidar", "nenhum"],
    ["pensar", "cognicao", "pensar|refletir|ponderar", "nenhum"],
    ["crer", "cognicao", "crer|acreditar|supor", "crer"],
    ["duvidar", "cognicao", "duvidar|desconfiar|suspeitar", "nenhum"],
    ["entender", "cognicao", "entender|compreender|perceber"],
    ["imaginar", "cognicao", "imaginar|sonhar|fantasiar", "nenhum"],
    ["planejar", "cognicao", "planejar|tramar|arquitetar", "nenhum"],
    ["calcular", "cognicao", "calcular|estimar|avaliar", "nenhum"],
    ["decidir_f", "decisao", "decidir|resolver|determinar"],
    ["escolher", "decisao", "escolher|optar|preferir"],
    ["hesitar", "decisao", "hesitar|vacilar", "nenhum"],
    ["desistir", "decisao", "desistir|renunciar|abandonar"],
    // emoção
    ["temer", "emocao_frame", "temer|recear"],
    ["amar", "emocao_frame", "amar|adorar|querer"],
    ["odiar", "emocao_frame", "odiar|detestar|abominar"],
    ["alegrar_se", "emocao_frame", "alegrar-se|exultar"],
    ["entristecer", "emocao_frame", "entristecer-se|lamentar"],
    ["irritar_se", "emocao_frame", "irritar-se|enfurecer-se|zangar-se"],
    ["envergonhar_se", "emocao_frame", "envergonhar-se|corar"],
    ["invejar", "emocao_frame", "invejar|cobiçar"],
    ["chorar", "emocao_frame", "chorar|soluçar|prantear"],
    ["rir", "emocao_frame", "rir|gargalhar|sorrir"],
    // relação
    ["ajudar", "relacao_social", "ajudar|auxiliar|apoiar|socorrer"],
    ["abracar", "relacao_social", "abraçar|envolver"],
    ["beijar", "relacao_social", "beijar"],
    ["perdoar", "relacao_social", "perdoar|desculpar"],
    ["trair", "relacao_social", "trair|apunhalar pelas costas"],
    ["confiar", "relacao_social", "confiar|fiar-se"],
    ["proteger", "relacao_social", "proteger|defender|resguardar"],
    ["abandonar_alguem", "relacao_social", "abandonar|largar"],
    ["acompanhar", "relacao_social", "acompanhar|escoltar"],
    ["obedecer", "relacao_social", "obedecer|acatar"],
    ["desafiar", "relacao_social", "desafiar|provocar|afrontar"],
    ["casar", "relacao_social", "casar|desposar"],
    // conflito
    ["atacar", "conflito", "atacar|investir|golpear"],
    ["bater", "conflito", "bater|socar|esmurrar"],
    ["ferir_f", "conflito", "ferir|machucar|lesionar"],
    ["matar", "conflito", "matar|assassinar|eliminar", "matar"],
    ["defender_se", "conflito", "defender-se|bloquear|aparar", "nenhum"],
    ["esquivar", "conflito", "esquivar-se|desviar", "nenhum"],
    ["prender_alguem", "conflito", "prender|capturar|aprisionar", "mudar_estado"],
    ["envenenar", "conflito", "envenenar|intoxicar"],
    // cuidado
    ["curar_f", "cuidado", "curar|tratar|sarar"],
    ["alimentar", "cuidado", "alimentar|nutrir", "mudar_estado"],
    ["consolar", "cuidado", "consolar|confortar|acalmar", "mudar_relacao"],
    ["cuidar", "cuidado", "cuidar|zelar|velar"],
    // mudança de estado
    ["quebrar_se", "mudanca_de_estado", "quebrar-se|partir-se", "destruir"],
    ["incendiar", "mudanca_de_estado", "incendiar|queimar|arder"],
    ["congelar", "mudanca_de_estado", "congelar|gelar"],
    ["derreter", "mudanca_de_estado", "derreter|fundir"],
    ["crescer", "mudanca_de_estado", "crescer|aumentar"],
    ["murchar", "mudanca_de_estado", "murchar|secar|definhar"],
    ["enferrujar", "mudanca_de_estado", "enferrujar|corroer"],
    // criação e aprendizado
    ["construir", "criacao", "construir|erguer|montar"],
    ["forjar", "criacao", "forjar|moldar|fabricar"],
    ["cozinhar", "criacao", "cozinhar|preparar|assar"],
    ["desenhar", "criacao", "desenhar|pintar|esboçar"],
    ["compor", "criacao", "compor|criar|inventar"],
    ["estudar", "aprendizado", "estudar|pesquisar"],
    ["treinar", "aprendizado", "treinar|praticar|exercitar"],
    ["ensinar_f", "aprendizado", "ensinar|instruir|treinar", "ensinar", { papeis: { destinatario: P3("ser") } }]
  ];
  var COMPOSTOS = [
    { frame: "comprar", compoe: [["pagar_f", { tema: "preco", destinatario: "vendedor" }], ["receber", { agente: "vendedor", destinatario: "agente" }]], verbos: ["comprar", "adquirir"], construcoes: ["agente + verbo + tema + de + vendedor", "agente + verbo + tema + de + vendedor + por + preco"] },
    { frame: "trocar", compoe: [["entregar", {}], ["receber", { tema: "contrapartida", agente: "destinatario", destinatario: "agente" }]], verbos: ["trocar", "permutar", "barganhar"], construcoes: ["agente + verbo + tema + por + contrapartida + com + destinatario"] },
    { frame: "sequestrar", compoe: [["prender_alguem", {}], ["ir", { agente: "agente" }]], verbos: ["sequestrar", "raptar"], construcoes: ["agente + verbo + paciente", "agente + verbo + paciente + para + destino"] },
    { frame: "testemunhar", compoe: [["ver", { estimulo: "mensagem" }], ["dizer", {}]], verbos: ["testemunhar", "atestar"], construcoes: ["agente + verbo + mensagem + a + destinatario"] }
  ];
  var LIB = /* @__PURE__ */ new Map();
  for (const [nome, f] of Object.entries(ABSTRATOS)) LIB.set(nome, { frame: nome, abstrato: true, verbos: [], ...f });
  for (const [nome, pai, verbos, efeito, ajuste = {}] of CONCRETOS) LIB.set(nome, { frame: nome, pai, verbos: verbos.split("|"), ...efeito ? { efeitoSemantico: efeito } : {}, ...ajuste.papeis ? { papeis: ajuste.papeis } : {}, ...ajuste.construcoes ? { construcoes: ajuste.construcoes } : {} });
  for (const c2 of COMPOSTOS) LIB.set(c2.frame, { ...c2 });

  // engine/src/avaliacao-humana.js
  var PROTOCOLO_HUMANO = Object.freeze({
    versao: "h1",
    escala: [1, 5],
    // dimensões da seção 101 que um leitor consegue julgar num trecho curto, com a dimensão do avaliador automático que corresponde
    dimensoes: [
      { id: "clareza", pergunta: "Dá para entender o que acontece?", automatica: "coesao" },
      { id: "prosa", pergunta: "O texto soa natural, como escrito por uma pessoa?", automatica: "naturalidade" },
      { id: "interesse", pergunta: "Você continuaria lendo?", automatica: "relevancia" },
      { id: "personagens", pergunta: "Os personagens agem de modo coerente?", automatica: "personagens" },
      { id: "dialogos", pergunta: "Os diálogos funcionam (perguntas respondidas, falas plausíveis)?", automatica: "dialogos" },
      { id: "variedade", pergunta: "O texto evita repetir as mesmas frases e construções?", automatica: "diversidade" }
    ],
    instrucoes: 'Leia cada trecho e dê uma nota de 1 (muito ruim) a 5 (muito bom) para cada pergunta. Não há trechos "certos": alguns foram alterados, outros não, e você não sabe quais. Não tente adivinhar a origem; avalie o que leu.',
    minimos: { avaliadores: 3, itens: 24, alfa: 0.4 }
  });
  var SEM_DADOS_HUMANOS = Object.freeze({
    protocolo: PROTOCOLO_HUMANO.versao,
    estado: "sem avaliações humanas",
    avaliadores: 0,
    itens: 0,
    respostas: 0,
    nota: "As notas do motor foram calibradas só contra estragos sintéticos; nenhuma foi validada por leitores. Para validar: node tools/avaliacao-humana/gerar-pagina.mjs, avaliar às cegas, e node tools/avaliacao-humana/analisar.mjs."
  });

  // engine/src/armazenamento.js
  var MIGRACOES_SQLITE = Object.freeze([
    { versao: 1, descricao: "registros por coleção e chave", sql: "CREATE TABLE IF NOT EXISTS registros (colecao TEXT NOT NULL, chave TEXT NOT NULL, valor TEXT NOT NULL, PRIMARY KEY (colecao, chave)) WITHOUT ROWID" },
    // MN-M02: diário de eventos e projeções por obra, ramo, revisão e sequência. Um ramo filho herda do pai os eventos até a
    // divergência. O efeito pertence ao ramo (chave estrangeira); a causa tem de ser um evento visível no ramo (próprio ou herdado até a
    // divergência), conferido na mesma transação: referência órfã é recusada.
    { versao: 2, descricao: "diário de eventos, ramos, vínculos causais e projeções", sql: `
    CREATE TABLE IF NOT EXISTS obras (obra TEXT PRIMARY KEY, criada TEXT NOT NULL, dados TEXT NOT NULL DEFAULT '{}');
    CREATE TABLE IF NOT EXISTS ramos (obra TEXT NOT NULL REFERENCES obras (obra), ramo TEXT NOT NULL, pai TEXT, divergencia INTEGER, revisao INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (obra, ramo), FOREIGN KEY (obra, pai) REFERENCES ramos (obra, ramo)) WITHOUT ROWID;
    CREATE TABLE IF NOT EXISTS eventos (obra TEXT NOT NULL, ramo TEXT NOT NULL, seq INTEGER NOT NULL, id TEXT NOT NULL, revisao INTEGER NOT NULL, cap INTEGER, dados TEXT NOT NULL, PRIMARY KEY (obra, ramo, seq), UNIQUE (obra, ramo, id), FOREIGN KEY (obra, ramo) REFERENCES ramos (obra, ramo)) WITHOUT ROWID;
    CREATE TABLE IF NOT EXISTS causas (obra TEXT NOT NULL, ramo TEXT NOT NULL, efeito TEXT NOT NULL, causa TEXT NOT NULL, tipo TEXT NOT NULL DEFAULT 'causa', PRIMARY KEY (obra, ramo, efeito, causa), FOREIGN KEY (obra, ramo, efeito) REFERENCES eventos (obra, ramo, id)) WITHOUT ROWID;
    CREATE TABLE IF NOT EXISTS projecoes (obra TEXT NOT NULL, ramo TEXT NOT NULL, nome TEXT NOT NULL, chave TEXT NOT NULL, revisao INTEGER NOT NULL, valor TEXT NOT NULL, PRIMARY KEY (obra, ramo, nome, chave), FOREIGN KEY (obra, ramo) REFERENCES ramos (obra, ramo)) WITHOUT ROWID;
    CREATE INDEX IF NOT EXISTS ix_eventos_cap ON eventos (obra, ramo, cap);
    CREATE INDEX IF NOT EXISTS ix_causas_causa ON causas (obra, ramo, causa);` },
    // MN-M04: índices de consulta. termos = (participante, testemunha, causa, fato, posse) → posição do evento; agenda por
    // prazo; texto em FTS5 (sem acento, unicode). Tempo usa ix_eventos_cap; ID usa a restrição UNIQUE (obra, ramo, id).
    { versao: 3, descricao: "índices de termos, agenda por prazo e texto (FTS5)", sql: `
    CREATE TABLE IF NOT EXISTS termos (obra TEXT NOT NULL, ramo TEXT NOT NULL, termo TEXT NOT NULL, pos INTEGER NOT NULL, PRIMARY KEY (obra, ramo, termo, pos)) WITHOUT ROWID;
    CREATE TABLE IF NOT EXISTS agenda (obra TEXT NOT NULL, ramo TEXT NOT NULL, id TEXT NOT NULL, vence INTEGER NOT NULL, estado TEXT NOT NULL DEFAULT 'pendente', dados TEXT NOT NULL DEFAULT '{}', PRIMARY KEY (obra, ramo, id)) WITHOUT ROWID;
    CREATE INDEX IF NOT EXISTS ix_agenda_vence ON agenda (obra, ramo, estado, vence);
    CREATE VIRTUAL TABLE IF NOT EXISTS textos USING fts5(obra UNINDEXED, ramo UNINDEXED, chave UNINDEXED, texto, tokenize = 'unicode61 remove_diacritics 2');` }
  ]);
  var Q = Object.freeze({
    porId: "SELECT seq, dados FROM eventos WHERE obra = ? AND ramo = ? AND id = ?",
    porTermo: "SELECT e.seq, e.dados FROM termos t JOIN eventos e ON e.obra = t.obra AND e.ramo = t.ramo AND e.seq = t.pos WHERE t.obra = ? AND t.ramo = ? AND t.termo = ? AND t.pos <= ?",
    porCapitulos: "SELECT seq, dados FROM eventos WHERE obra = ? AND ramo = ? AND cap BETWEEN ? AND ?",
    /* limite de herança filtrado depois: o planejador usa ix_eventos_cap */
    texto: "SELECT chave FROM textos WHERE textos MATCH ? AND obra = ? AND ramo = ? ORDER BY rank",
    devidos: "SELECT id, vence, dados FROM agenda WHERE obra = ? AND ramo = ? AND estado = 'pendente' AND vence <= ? ORDER BY vence, id"
  });
  var TIPOS_VINCULO = Object.freeze(["causa", "origem", "gatilho", "motivo", "intencao", "meio", "obstaculo", "resultado", "efeito", "habilitadora", "inibidora", "conjunta"]);

  // engine/src/memoria-contratos.js
  var forma = (tipo, campos = []) => ({ tipo, campos });
  var CAMADAS_MEMORIA = [
    {
      id: "trabalho",
      nome: "memória de trabalho",
      estado: "implementada",
      funcao: "o que está em foco agora para o personagem (eventos da cena, lembranças recém-recuperadas)",
      retencao: { politica: "capacidade fixa; ativação cai a cada troca de cena e o item sai abaixo do piso; cheio, sai o menos ativo", capacidade: 4, decaimento: "ativação × 0,5 por cena; sai abaixo de 0,15" },
      recuperacao: { mecanismo: "leitura direta do foco (MEM.emFoco)", custo: "O(capacidade)" },
      contrato: { fonte: "memoria.js · focar/decairTrabalho (AGG.mt)", saida: forma("lista", ["chave", "tipo", "ativacao", "desde"]), garante: ["nunca mais que a capacidade", "ativação em (0, 1]", "independe da memória episódica (apagar episódios não mexe no foco)"] }
    },
    {
      id: "curtoPrazo",
      nome: "memória de curto prazo",
      estado: "implementada",
      funcao: "os últimos eventos vividos ou testemunhados, na ordem",
      retencao: { politica: "os 8 últimos e só do capítulo atual e do anterior", capacidade: 8, decaimento: "sai com a idade (mais de 1 capítulo)" },
      recuperacao: { mecanismo: "lista em ordem de chegada", custo: "O(8)" },
      contrato: { fonte: "memoria.js · absorver (AGG.curto)", saida: forma("lista", ["id", "tipo", "cap"]), garante: ["no máximo 8", "ordem dos eventos do núcleo"] }
    },
    {
      id: "recente",
      nome: "memória recente",
      estado: "implementada",
      funcao: "episódios dos últimos capítulos, ainda vívidos e sempre acessíveis",
      retencao: { politica: "episódios com idade até 6 capítulos ficam quentes (o frio começa depois)", capacidade: null, decaimento: "passa a episódica fria com a janela" },
      recuperacao: { mecanismo: "os episódios do dono com cap ≥ atual − 6", custo: "O(recentes)" },
      contrato: { fonte: "memoria.js · episódios ainda não esfriados", saida: forma("resumo", ["total", "desde"]), garante: ["conteúdo completo sem ler o frio"] }
    },
    {
      id: "episodica",
      nome: "memória episódica",
      estado: "implementada",
      funcao: "o que o personagem viveu, com lugar, pessoas, resultado e emoção",
      retencao: { politica: "nunca removida; esfria (conteúdo no frio), arquiva (pouco importante e antiga) e congela em blocos", capacidade: null, decaimento: "acessibilidade A(t) = (0,35 + 0,4I + 0,3E + 0,1R) / (1 + Δt/60)" },
      recuperacao: { mecanismo: "BM25 exato com índice invertido + contexto, importância, emoção, recência e pendência; poda por cota de bloco; canal obrigatório de pendências", custo: "candidatos com termo em comum + blocos cuja cota alcança o K-ésimo" },
      contrato: { fonte: "memoria.js · gravar/recuperar/esfriar", saida: forma("resumo", ["total", "acessiveis", "arquivados", "poucoAcessiveis"]), garante: ["recuperação igual à varredura completa", "pendência não envelhece"] }
    },
    {
      id: "semantica",
      nome: "memória semântica",
      estado: "implementada",
      funcao: "o que o personagem sabe, crê ou teve refutado, com fonte, método, confiança e data",
      retencao: { politica: "permanente; crença refutada fica marcada, não apagada", capacidade: null, decaimento: "nenhum (só refutação)" },
      recuperacao: { mecanismo: "por fato (MEM.conhecimento)", custo: "O(fatos do personagem)" },
      contrato: { fonte: "memoria.js · absorver (eventos saber/mentir/desmentir)", saida: forma("lista", ["fato", "estado", "metodo", "fonte", "confianca", "desde"]), garante: ["crença falsa não altera a verdade do núcleo"] }
    },
    {
      id: "procedural",
      nome: "memória procedural",
      estado: "implementada",
      funcao: "como fazer: práticas e operadores que o personagem domina",
      retencao: { politica: "contagem por operador praticado (e por prática da cena), com o capítulo da última vez", capacidade: null, decaimento: "lento: domínio n/(n+4) dividido por (1 + Δt/120)" },
      recuperacao: { mecanismo: "domínio por operador (MEM.dominio) → custo efetivo (custoDoOperador)", custo: "O(1)" },
      contrato: { fonte: "memoria.js · absorver (ações bem-sucedidas do agente); acoes.js · custoDoOperador", saida: forma("mapa"), garante: ["prática reduz a energia do operador até a metade", "sem prática cai devagar, nunca zera de uma vez"] }
    },
    {
      id: "emocional",
      nome: "memória emocional",
      estado: "implementada",
      funcao: "os episódios mais marcantes (emoção alta), que colorem o humor e as escolhas",
      retencao: { politica: "episódios com emoção ≥ 0,75 nunca são arquivados (o arquivamento exige emoção < 0,6)", capacidade: null, decaimento: "mais lento: a emoção entra na acessibilidade" },
      recuperacao: { mecanismo: "filtro por emoção; peso emo na relevância", custo: "O(episódios do dono)" },
      contrato: { fonte: "memoria.js · episódios com emo ≥ 0,75; afeto.js (humor)", saida: forma("lista", ["cap", "oque", "resultado", "emocao"]), garante: ["episódio marcante não é arquivado"] }
    },
    {
      id: "relacional",
      nome: "memória relacional",
      estado: "implementada",
      funcao: "o saldo das relações com cada pessoa, pelo que aconteceu entre eles",
      retencao: { politica: "soma das mudanças de relação por pessoa", capacidade: null, decaimento: "nenhum" },
      recuperacao: { mecanismo: "por pessoa", custo: "O(1)" },
      contrato: { fonte: "memoria.js · absorver (mudar_relacao)", saida: forma("mapa"), garante: ["igual à soma dos eventos do núcleo"] }
    },
    {
      id: "prospectiva",
      nome: "memória prospectiva",
      estado: "implementada",
      funcao: "o que o personagem pretende fazer: objetivos ativos do núcleo e intenções com gatilho e prazo",
      retencao: { politica: "intenção aberta até ser cumprida ou vencer o prazo; objetivo enquanto ativo", capacidade: null, decaimento: "não envelhece antes do prazo" },
      recuperacao: { mecanismo: "intenções cujo gatilho (lugar, pessoa, tema) casa com o contexto (MEM.intencoesPara)", custo: "O(intenções abertas)" },
      contrato: { fonte: "memoria.js · pretender/intencoesPara/cumprirIntencao; nucleo.js · objetivosAtivos", saida: forma("lista"), garante: ["dispara só no contexto do gatilho", "não vence antes do prazo", "objetivos vêm do núcleo"] }
    },
    {
      id: "narrativa",
      nome: "memória narrativa",
      estado: "implementada",
      funcao: "o que a história deixou em aberto: perguntas, pendências, promessas ao leitor",
      retencao: { politica: "enquanto aberto; resolvido fica contado", capacidade: null, decaimento: "prazo da preparação (janela)" },
      recuperacao: { mecanismo: "rede de questões e preparações (narrativa.js)", custo: "O(abertas)" },
      contrato: { fonte: "narrativa.js · questões e preparações (extras.narrativa)", saida: forma("objeto"), garante: ["promessa não some por envelhecimento"] }
    },
    {
      id: "discursiva",
      nome: "memória discursiva",
      estado: "implementada",
      funcao: "o que já foi dito e como: tópicos, referentes e conversas em curso",
      retencao: { politica: "histórico curto por conversa (12 turnos)", capacidade: 12, decaimento: "turnos antigos saem" },
      recuperacao: { mecanismo: "última fala e tópico da conversa (dialogo.js, discurso.js)", custo: "O(1)" },
      contrato: { fonte: "dialogo.js/discurso.js (extras.discursiva)", saida: forma("objeto"), garante: ["correferência resolvida pelo histórico recente"] }
    },
    {
      id: "leitor",
      nome: "memória do leitor",
      estado: "implementada",
      funcao: "o que o leitor já sabe (fatos expostos), para não repetir nem pressupor o que não foi mostrado",
      retencao: { politica: "permanente: fato exposto uma vez fica sabido", capacidade: null, decaimento: "nenhum" },
      recuperacao: { mecanismo: "conjunto de chaves expostas (mundo.js · expor)", custo: "O(1)" },
      contrato: { fonte: "mundo.js · leitorSabe (extras.leitor)", saida: forma("resumo", ["expostos"]), garante: ["exposição não se repete"] }
    },
    {
      id: "historica",
      nome: "memória histórica",
      estado: "implementada",
      funcao: "o que de fato aconteceu no mundo, independentemente de quem lembra",
      retencao: { politica: "permanente: log de eventos do núcleo (páginas antigas no arquivo)", capacidade: null, decaimento: "nenhum — esquecimento de personagem não a apaga" },
      recuperacao: { mecanismo: "consultas do núcleo por entidade, tipo e instante; reconstrução do estado", custo: "índices do núcleo" },
      contrato: { fonte: "nucleo.js · log e índices", saida: forma("resumo", ["eventos"]), garante: ["o histórico reconstrói o estado autoritativo"] }
    },
    {
      id: "autoral",
      nome: "memória autoral",
      estado: "parcial",
      lacuna: "o plano do narrador está espalhado (preparações, saga, arcos); falta uma vista única",
      funcao: "o que o autor planejou e prometeu: arcos, livros da saga, preparações a pagar",
      retencao: { politica: "enquanto a obra durar; o que já foi pago fica contado", capacidade: null, decaimento: "nenhum" },
      recuperacao: { mecanismo: "saga.js (livro e arco atuais), narrativa.js (preparações)", custo: "O(1)" },
      contrato: { fonte: "saga.js/narrativa.js (extras.autoral)", saida: forma("objeto"), garante: ["preparação aberta tem prazo"] }
    },
    {
      id: "permanente",
      nome: "memória permanente",
      estado: "implementada",
      funcao: "o que nunca se perde: o arquivo da obra (eventos, capítulos, frio)",
      retencao: { politica: "tudo, em disco (frio em arquivo, OPFS ou IndexedDB)", capacidade: null, decaimento: "nenhum" },
      recuperacao: { mecanismo: "leitura do frio por coleção e chave; checkpoint", custo: "índice paginado com filtro de Bloom" },
      contrato: { fonte: "frio.js · núcleo (total de eventos)", saida: forma("resumo", ["eventos"]), garante: ["retomada idêntica", "impressão digital confere o arquivo"] }
    }
  ];

  // engine/src/operadores-criativos.js
  var NOMES_OPERADORES = Object.freeze(["composicao", "transformacao", "analogia", "inversao", "especializacao", "generalizacao", "conflito", "escalada", "complicacao", "recontextualizacao", "consequencia", "sintese", "adaptacao", "transferencia", "combinacao"]);
  var GRAVIDADE_OBST = ["o tempo é curto", "alguém vigia o lugar", "há testemunhas demais", "um aliado discorda", "o caminho está fechado", "quem sabe a verdade mente", "o poder falha na hora", "o preço é alto"];
  var GRAVIDADE_CONSEQ = ["uma pista nova", "uma promessa feita", "uma suspeita a mais", "uma aliança frágil", "uma dívida com alguém", "um segredo exposto", "um inimigo que lembra", "um ferimento"];
  var ACAO_DA_CONSEQ = { "uma pista nova": "investigar", "uma dívida com alguém": "negociar", "um ferimento": "cuidar", "uma aliança frágil": "negociar", "um segredo exposto": "esconder", "uma suspeita a mais": "investigar", "um inimigo que lembra": "proteger", "uma promessa feita": "proteger" };
  var INVERSO = { investigar: "esconder", esconder: "investigar", perceber: "esconder", proteger: "atravessar", atravessar: "proteger", cuidar: "proteger", negociar: "negociar", treinar: "treinar" };
  var OPOSTO = { protagonista: ["antagonista", "rival"], antagonista: ["protagonista", "aliado"], aliado: ["antagonista", "rival"], rival: ["protagonista", "aliado"], mentor: ["antagonista"] };
  function aceitar(s, base, operador2, ctx) {
    const { P: P5 = {}, U = {}, historico = [] } = ctx;
    const h2 = [...historico, base];
    const prob = validarSituacao(s, { P: P5, U, historico: h2 });
    if (prob.length) return null;
    const nov = novidade(s, h2, { P: P5, U });
    if (!(nov > 0)) return null;
    return { ...s, operador: operador2, base: resumir(base, P5), novidade: nov, resumo: resumir(s, P5) };
  }
  var limpar = (s) => {
    if (!s) return null;
    const { novidade: _n, resumo: _r, lugar: _l, origem: _o, ...x } = s;
    return x;
  };
  var pick = (xs, rnd) => xs[Math.floor(rnd() * xs.length)];
  var embaralhar = (xs, rnd) => {
    const a = [...xs];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  var vivos = (P5) => Object.keys(P5).filter((k) => P5[k].vivo !== false);
  function primeiro(cands, base, op2, ctx) {
    for (const s of cands) {
      const r = aceitar(s, base, op2, ctx);
      if (r) return r;
    }
    return null;
  }
  var OPERADORES_CRIATIVOS = Object.freeze({
    /** composição: monta uma situação nova a partir das peças, com o agente da base */
    composicao: (b, ctx) => {
      const r = compor({ ...ctx, historico: [...ctx.historico || [], b], n: 3, agentes: [b.agente] }).situacoes;
      return primeiro(r.map(limpar), b, "composicao", ctx);
    },
    /** transformação: troca a ação, mantendo quem, onde e o obstáculo */
    transformacao: (b, ctx) => primeiro(embaralhar(Object.keys(PECAS2.acoes).filter((a) => a !== b.acao), ctx.rnd).map((acao) => ({ ...b, acao })), b, "transformacao", ctx),
    /** analogia: a mesma situação com outro personagem de papel análogo */
    analogia: (b, ctx) => {
      const r = analogia(b, { ...ctx, historico: ctx.historico || [] });
      if (!r) return null;
      const { novidade: _n, resumo: _r, origem: _o, base: _b, ...s } = r;
      return aceitar(s, b, "analogia", ctx);
    },
    /** inversão: os papéis se trocam (quem agia passa a sofrer) e a ação vira a contrária (quem investigava passa a esconder) */
    inversao: (b, ctx) => {
      if (!b.alvo) return null;
      const acao = INVERSO[b.acao] || b.acao;
      return primeiro([{ ...b, agente: b.alvo, alvo: b.agente, acao }, ...(PECAS2.acoes[acao]?.lugar || []).map((amb) => ({ ...b, agente: b.alvo, alvo: b.agente, acao, amb }))], b, "inversao", ctx);
    },
    /** especialização: o obstáculo genérico ganha um responsável concreto */
    especializacao: (b, ctx) => primeiro(embaralhar(vivos(ctx.P).filter((k) => k !== b.agente && k !== b.alvo), ctx.rnd).map((k) => ({ ...b, obstaculo: b.obstaculo === "alguém vigia o lugar" ? `${ctx.P[k].nome} vigia o lugar` : `${b.obstaculo}, por causa de ${ctx.P[k].nome}`, responsavel: k })), b, "especializacao", ctx),
    /** generalização: a situação deixa de depender de um alvo específico */
    generalizacao: (b, ctx) => b.alvo ? aceitar({ ...b, alvo: null }, b, "generalizacao", ctx) : aceitar({ ...b, obstaculo: pick(PECAS2.obstaculos.filter((o) => o !== b.obstaculo), ctx.rnd) }, b, "generalizacao", ctx),
    /** conflito: o alvo passa a ser alguém do lado oposto ao agente */
    conflito: (b, ctx) => primeiro(embaralhar(vivos(ctx.P).filter((k) => k !== b.agente && (OPOSTO[ctx.P[b.agente]?.papel] || []).includes(ctx.P[k].papel)), ctx.rnd).map((alvo) => ({ ...b, alvo, obstaculo: "quem sabe a verdade mente" })), b, "conflito", ctx),
    /** escalada: obstáculo e consequência sobem um degrau de gravidade */
    escalada: (b, ctx) => {
      const io = GRAVIDADE_OBST.indexOf(b.obstaculo), ic = GRAVIDADE_CONSEQ.indexOf(b.consequencia);
      if (io >= GRAVIDADE_OBST.length - 1 && ic >= GRAVIDADE_CONSEQ.length - 1) return null;
      return aceitar({ ...b, obstaculo: GRAVIDADE_OBST[Math.min(GRAVIDADE_OBST.length - 1, io + 1)], consequencia: GRAVIDADE_CONSEQ[Math.min(GRAVIDADE_CONSEQ.length - 1, ic + 1)], escalou: true }, b, "escalada", ctx);
    },
    /** complicação: um segundo obstáculo se soma ao primeiro */
    complicacao: (b, ctx) => primeiro(embaralhar(PECAS2.obstaculos.filter((o) => !b.obstaculo.includes(o)), ctx.rnd).map((o) => ({ ...b, obstaculo: `${b.obstaculo}, e ${o}` })), b, "complicacao", ctx),
    /** recontextualização: a mesma ação em outro lugar onde ela cabe */
    recontextualizacao: (b, ctx) => primeiro(embaralhar((PECAS2.acoes[b.acao]?.lugar || []).filter((l) => l !== b.amb), ctx.rnd).map((amb) => ({ ...b, amb })), b, "recontextualizacao", ctx),
    /** consequência: a situação seguinte nasce da consequência da base */
    consequencia: (b, ctx) => {
      const acao = ACAO_DA_CONSEQ[b.consequencia];
      if (!acao) return null;
      return primeiro((PECAS2.acoes[acao]?.lugar || []).map((amb) => ({ ...b, acao, amb, alvo: acao === "cuidar" ? b.alvo || b.agente : b.alvo, hipotetico: acao === "cuidar", obstaculo: b.obstaculo, consequencia: pick(PECAS2.consequencias.filter((c2) => c2 !== b.consequencia), ctx.rnd), causa: b.consequencia })).map((s) => s.alvo === s.agente ? { ...s, alvo: null } : s), b, "consequencia", ctx);
    },
    /** síntese: quem e onde de uma situação, o que e o obstáculo de outra (ctx.outra, ou uma composta) */
    sintese: (b, ctx) => {
      const o = ctx.outra || limpar(compor({ ...ctx, historico: [...ctx.historico || [], b], n: 1 }).situacoes[0]);
      if (!o) return null;
      return primeiro([{ ...b, acao: o.acao, obstaculo: o.obstaculo }, ...(PECAS2.acoes[o.acao]?.lugar || []).map((amb) => ({ ...b, acao: o.acao, obstaculo: o.obstaculo, amb }))], b, "sintese", ctx);
    },
    /** adaptação: a situação adaptada ao que o agente sabe fazer no universo (a ação que usa uma técnica dele) */
    adaptacao: (b, ctx) => {
      const tecs = (ctx.U?.tecnicas?.[b.agente] || []).filter((t2) => t2.funciona !== false).map((t2) => t2.tipo);
      const acoes = Object.entries(PECAS2.acoes).filter(([a, x]) => a !== b.acao && x.precisa.length && x.precisa.every((p) => tecs.includes(p))).map(([a]) => a);
      return primeiro(acoes.flatMap((acao) => PECAS2.acoes[acao].lugar.map((amb) => ({ ...b, acao, amb, adaptadoA: tecs }))), b, "adaptacao", ctx);
    },
    /** transferência estrutural: a mesma estrutura (ação, obstáculo, consequência) num par novo com a mesma relação de papéis */
    transferencia: (b, ctx) => {
      const P5 = ctx.P;
      if (!b.alvo) return null;
      const rp = [P5[b.agente]?.papel, P5[b.alvo]?.papel];
      const pares = [];
      for (const x of vivos(P5)) for (const y of vivos(P5)) if (x !== y && x !== b.agente && y !== b.alvo && P5[x].papel === rp[0] && P5[y].papel === rp[1]) pares.push([x, y]);
      return primeiro(embaralhar(pares, ctx.rnd).flatMap(([x, y]) => [{ ...b, agente: x, alvo: y }, ...(PECAS2.acoes[b.acao]?.lugar || []).map((amb) => ({ ...b, agente: x, alvo: y, amb }))]), b, "transferencia", ctx);
    },
    /** combinação de conceitos: a consequência de uma situação vira a causa do obstáculo de outra */
    combinacao: (b, ctx) => {
      const o = ctx.outra || limpar(compor({ ...ctx, historico: [...ctx.historico || [], b], n: 1 }).situacoes[0]);
      if (!o) return null;
      return aceitar({ ...o, obstaculo: `por causa de ${b.consequencia}, ${o.obstaculo}`, combinou: [resumir(b, ctx.P), resumir(o, ctx.P)] }, b, "combinacao", ctx);
    }
  });

  // engine/src/composicao.js
  var TIPOS_CAMADA = Object.freeze(["generos", "premissas", "sistemas", "estilos"]);

  // engine/src/dados/valencias-2.js
  var VALENCIAS_CORPUS_2 = { "deslocar": { "n": 393, "frame": "transitivo direto", "transitivo": 0.117, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "para", "p": 0.071 }] }, "convidar": { "n": 392, "frame": "transitivo direto", "transitivo": 0.173, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "para", "p": 0.087 }, { "prep": "a", "p": 0.074 }] }, "derrotar": { "n": 392, "frame": "transitivo direto", "transitivo": 0.14, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "por", "p": 0.122 }, { "prep": "em", "p": 0.12 }] }, "montar": { "n": 388, "frame": "transitivo direto", "transitivo": 0.173, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.08 }] }, "custar": { "n": 385, "frame": "intransitivo", "transitivo": 0.099, "indireto": 0.016, "predicativo": 0, "regencias": [] }, "expor": { "n": 383, "frame": "transitivo indireto", "transitivo": 0.159, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.217 }, { "prep": "em", "p": 0.068 }] }, "sentar": { "n": 382, "frame": "transitivo indireto", "transitivo": 0.034, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.257 }, { "prep": "a", "p": 0.249 }] }, "obrigar": { "n": 380, "frame": "bitransitivo", "transitivo": 0.129, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.126 }] }, "conceder": { "n": 378, "frame": "bitransitivo", "transitivo": 0.164, "indireto": 0.085, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.095 }] }, "afastar": { "n": 377, "frame": "transitivo direto", "transitivo": 0.18, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "de", "p": 0.138 }] }, "avançar": { "n": 377, "frame": "intransitivo", "transitivo": 0.027, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.119 }] }, "facilitar": { "n": 377, "frame": "transitivo direto", "transitivo": 0.316, "indireto": 0, "predicativo": 0, "regencias": [] }, "somar": { "n": 375, "frame": "transitivo direto", "transitivo": 0.232, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.067 }] }, "aprender": { "n": 374, "frame": "transitivo direto", "transitivo": 0.104, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "com", "p": 0.075 }] }, "dominar": { "n": 371, "frame": "transitivo direto", "transitivo": 0.216, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "por", "p": 0.1 }, { "prep": "a", "p": 0.065 }] }, "notar": { "n": 370, "frame": "bitransitivo", "transitivo": 0.122, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.143 }, { "prep": "em", "p": 0.081 }] }, "gastar": { "n": 366, "frame": "transitivo direto", "transitivo": 0.216, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.112 }] }, "integrar": { "n": 366, "frame": "transitivo direto", "transitivo": 0.221, "indireto": 0, "predicativo": 0, "regencias": [] }, "destruir": { "n": 363, "frame": "transitivo direto", "transitivo": 0.218, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.085 }, { "prep": "em", "p": 0.066 }] }, "lutar": { "n": 362, "frame": "intransitivo", "transitivo": 0.039, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.069 }] }, "transferir": { "n": 361, "frame": "transitivo indireto", "transitivo": 0.089, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "para", "p": 0.177 }, { "prep": "a", "p": 0.072 }] }, "desejar": { "n": 358, "frame": "bitransitivo", "transitivo": 0.137, "indireto": 0.022, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.064 }] }, "finalizar": { "n": 357, "frame": "transitivo direto", "transitivo": 0.213, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "com", "p": 0.199 }] }, "contratar": { "n": 355, "frame": "transitivo direto", "transitivo": 0.166, "indireto": 0, "predicativo": 0, "regencias": [] }, "emitir": { "n": 354, "frame": "transitivo direto", "transitivo": 0.136, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "por", "p": 0.102 }, { "prep": "em", "p": 0.065 }] }, "acrescentar": { "n": 353, "frame": "bitransitivo", "transitivo": 0.153, "indireto": 0.011, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.062 }] }, "denominar": { "n": 353, "frame": "transitivo direto", "transitivo": 0.147, "indireto": 0, "predicativo": 0.108, "regencias": [{ "prep": "de", "p": 0.093 }] }, "destinar": { "n": 353, "frame": "transitivo indireto", "transitivo": 0.071, "indireto": 0.045, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.204 }, { "prep": "para", "p": 0.071 }] }, "gravar": { "n": 353, "frame": "transitivo direto", "transitivo": 0.161, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.164 }] }, "inaugurar": { "n": 353, "frame": "transitivo direto", "transitivo": 0.19, "indireto": 0, "predicativo": 0, "regencias": [] }, "transmitir": { "n": 348, "frame": "bitransitivo", "transitivo": 0.172, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.147 }, { "prep": "por", "p": 0.078 }] }, "carregar": { "n": 346, "frame": "transitivo direto", "transitivo": 0.104, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.104 }, { "prep": "com", "p": 0.061 }] }, "liderar": { "n": 346, "frame": "transitivo direto", "transitivo": 0.205, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "por", "p": 0.098 }] }, "abordar": { "n": 344, "frame": "transitivo direto", "transitivo": 0.14, "indireto": 0, "predicativo": 0.012, "regencias": [] }, "ampliar": { "n": 343, "frame": "transitivo direto", "transitivo": 0.239, "indireto": 0, "predicativo": 0, "regencias": [] }, "deter": { "n": 340, "frame": "transitivo direto", "transitivo": 0.156, "indireto": 0, "predicativo": 0, "regencias": [] }, "ajustar": { "n": 337, "frame": "intransitivo", "transitivo": 0.059, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.083 }] }, "elaborar": { "n": 337, "frame": "transitivo direto", "transitivo": 0.119, "indireto": 0, "predicativo": 0, "regencias": [] }, "quebrar": { "n": 335, "frame": "bitransitivo", "transitivo": 0.275, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.125 }] }, "criticar": { "n": 334, "frame": "transitivo direto", "transitivo": 0.266, "indireto": 0, "predicativo": 0, "regencias": [] }, "questionar": { "n": 333, "frame": "transitivo direto", "transitivo": 0.144, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "sobre", "p": 0.069 }] }, "reforçar": { "n": 333, "frame": "transitivo direto", "transitivo": 0.285, "indireto": 0, "predicativo": 0, "regencias": [] }, "comandar": { "n": 332, "frame": "transitivo direto", "transitivo": 0.214, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "por", "p": 0.111 }, { "prep": "em", "p": 0.087 }] }, "contemplar": { "n": 332, "frame": "bitransitivo", "transitivo": 0.301, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.205 }] }, "refletir": { "n": 329, "frame": "transitivo direto", "transitivo": 0.283, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.085 }] }, "acertar": { "n": 327, "frame": "transitivo direto", "transitivo": 0.18, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.083 }] }, "apertar": { "n": 327, "frame": "transitivo indireto", "transitivo": 0.284, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.44 }] }, "introduzir": { "n": 327, "frame": "transitivo indireto", "transitivo": 0.122, "indireto": 0, "predicativo": 0.018, "regencias": [{ "prep": "em", "p": 0.177 }, { "prep": "por", "p": 0.064 }] }, "organizar": { "n": 327, "frame": "transitivo direto", "transitivo": 0.199, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.098 }, { "prep": "por", "p": 0.061 }] }, "atirar": { "n": 326, "frame": "transitivo indireto", "transitivo": 0.12, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.325 }, { "prep": "em", "p": 0.074 }] }, "comer": { "n": 326, "frame": "transitivo direto", "transitivo": 0.248, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.092 }] }, "cuidar": { "n": 326, "frame": "transitivo indireto", "transitivo": 0.058, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "de", "p": 0.371 }] }, "caber": { "n": 321, "frame": "transitivo indireto", "transitivo": 0.1, "indireto": 0.087, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.215 }, { "prep": "em", "p": 0.065 }] }, "dormir": { "n": 321, "frame": "intransitivo", "transitivo": 0.081, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.087 }] }, "ressaltar": { "n": 321, "frame": "intransitivo", "transitivo": 0.078, "indireto": 0, "predicativo": 0, "regencias": [] }, "suspender": { "n": 318, "frame": "transitivo direto", "transitivo": 0.182, "indireto": 0, "predicativo": 0.013, "regencias": [{ "prep": "a", "p": 0.06 }] }, "dedicar": { "n": 317, "frame": "transitivo indireto", "transitivo": 0.136, "indireto": 0.044, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.199 }] }, "eliminar": { "n": 315, "frame": "transitivo direto", "transitivo": 0.175, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.127 }, { "prep": "por", "p": 0.063 }] }, "unir": { "n": 315, "frame": "bitransitivo", "transitivo": 0.171, "indireto": 0.019, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.117 }, { "prep": "em", "p": 0.063 }] }, "recolher": { "n": 312, "frame": "bitransitivo", "transitivo": 0.183, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.224 }] }, "reagir": { "n": 311, "frame": "transitivo indireto", "transitivo": 0, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "com", "p": 0.141 }] }, "proporcionar": { "n": 310, "frame": "bitransitivo", "transitivo": 0.248, "indireto": 0.039, "predicativo": 0, "regencias": [] }, "selecionar": { "n": 310, "frame": "transitivo direto", "transitivo": 0.129, "indireto": 0, "predicativo": 0, "regencias": [] }, "abandonar": { "n": 309, "frame": "transitivo direto", "transitivo": 0.227, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.074 }] }, "salvar": { "n": 309, "frame": "bitransitivo", "transitivo": 0.278, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.201 }] }, "atrair": { "n": 308, "frame": "transitivo direto", "transitivo": 0.269, "indireto": 0, "predicativo": 0, "regencias": [] }, "explorar": { "n": 308, "frame": "transitivo direto", "transitivo": 0.162, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.062 }] }, "agradecer": { "n": 305, "frame": "transitivo indireto", "transitivo": 0.138, "indireto": 0.066, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.282 }] }, "ceder": { "n": 303, "frame": "transitivo indireto", "transitivo": 0.175, "indireto": 0.02, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.274 }] }, "acumular": { "n": 302, "frame": "transitivo direto", "transitivo": 0.152, "indireto": 0, "predicativo": 0, "regencias": [] }, "impor": { "n": 301, "frame": "bitransitivo", "transitivo": 0.209, "indireto": 0.02, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.123 }] }, "atacar": { "n": 300, "frame": "transitivo direto", "transitivo": 0.2, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.083 }] }, "manifestar": { "n": 300, "frame": "transitivo direto", "transitivo": 0.14, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.083 }, { "prep": "por", "p": 0.063 }] }, "mencionar": { "n": 298, "frame": "transitivo direto", "transitivo": 0.121, "indireto": 0, "predicativo": 0, "regencias": [] }, "dissolver": { "n": 297, "frame": "intransitivo", "transitivo": 0.04, "indireto": 0, "predicativo": 0, "regencias": [] }, "cruzar": { "n": 296, "frame": "transitivo direto", "transitivo": 0.226, "indireto": 0, "predicativo": 0, "regencias": [] }, "consultar": { "n": 295, "frame": "transitivo direto", "transitivo": 0.261, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.078 }] }, "recusar": { "n": 293, "frame": "bitransitivo", "transitivo": 0.198, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.14 }] }, "cometer": { "n": 292, "frame": "transitivo direto", "transitivo": 0.301, "indireto": 0, "predicativo": 0, "regencias": [] }, "demorar": { "n": 292, "frame": "transitivo direto", "transitivo": 0.134, "indireto": 0, "predicativo": 0, "regencias": [] }, "possibilitar": { "n": 292, "frame": "transitivo direto", "transitivo": 0.274, "indireto": 0, "predicativo": 0, "regencias": [] }, "segurar": { "n": 292, "frame": "transitivo direto", "transitivo": 0.264, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.079 }, { "prep": "a", "p": 0.062 }] }, "adaptar": { "n": 291, "frame": "bitransitivo", "transitivo": 0.113, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "de", "p": 0.124 }, { "prep": "a", "p": 0.113 }, { "prep": "para", "p": 0.079 }] }, "optar": { "n": 291, "frame": "transitivo indireto", "transitivo": 0.048, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "por", "p": 0.162 }, { "prep": "em", "p": 0.062 }] }, "comunicar": { "n": 290, "frame": "bitransitivo", "transitivo": 0.131, "indireto": 0.021, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.138 }, { "prep": "por", "p": 0.062 }] }, "denunciar": { "n": 289, "frame": "transitivo direto", "transitivo": 0.152, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "por", "p": 0.097 }] }, "recuar": { "n": 289, "frame": "intransitivo", "transitivo": 0.076, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.107 }] }, "merecer": { "n": 288, "frame": "bitransitivo", "transitivo": 0.309, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.111 }] }, "concordar": { "n": 287, "frame": "transitivo indireto", "transitivo": 0.042, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "com", "p": 0.129 }, { "prep": "em", "p": 0.066 }] }, "pesar": { "n": 287, "frame": "intransitivo", "transitivo": 0.087, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.091 }] }, "concentrar": { "n": 285, "frame": "transitivo indireto", "transitivo": 0.116, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.267 }] }, "aguardar": { "n": 282, "frame": "transitivo direto", "transitivo": 0.259, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.06 }] }, "escapar": { "n": 282, "frame": "transitivo indireto", "transitivo": 0.067, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.262 }, { "prep": "de", "p": 0.138 }] }, "puxar": { "n": 281, "frame": "transitivo direto", "transitivo": 0.285, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "por", "p": 0.125 }, { "prep": "para", "p": 0.064 }] }, "comemorar": { "n": 280, "frame": "transitivo direto", "transitivo": 0.246, "indireto": 0, "predicativo": 0, "regencias": [] }, "prometer": { "n": 280, "frame": "transitivo direto", "transitivo": 0.154, "indireto": 0, "predicativo": 0.014, "regencias": [] }, "arrancar": { "n": 279, "frame": "bitransitivo", "transitivo": 0.283, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.183 }, { "prep": "de", "p": 0.176 }] }, "encher": { "n": 279, "frame": "bitransitivo", "transitivo": 0.351, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "de", "p": 0.265 }, { "prep": "a", "p": 0.165 }] }, "converter": { "n": 278, "frame": "transitivo indireto", "transitivo": 0.151, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.23 }] }, "extrair": { "n": 278, "frame": "transitivo indireto", "transitivo": 0.094, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "de", "p": 0.14 }] }, "orientar": { "n": 276, "frame": "transitivo direto", "transitivo": 0.145, "indireto": 0, "predicativo": 0, "regencias": [] }, "prejudicar": { "n": 276, "frame": "transitivo direto", "transitivo": 0.275, "indireto": 0, "predicativo": 0, "regencias": [] }, "crer": { "n": 274, "frame": "transitivo indireto", "transitivo": 0.051, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.285 }, { "prep": "a", "p": 0.066 }] }, "executar": { "n": 270, "frame": "transitivo direto", "transitivo": 0.137, "indireto": 0, "predicativo": 0, "regencias": [] }, "proibir": { "n": 270, "frame": "transitivo direto", "transitivo": 0.185, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.067 }] }, "respeitar": { "n": 270, "frame": "transitivo direto", "transitivo": 0.263, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.085 }] }, "roubar": { "n": 266, "frame": "transitivo direto", "transitivo": 0.211, "indireto": 0, "predicativo": 0, "regencias": [] }, "durar": { "n": 265, "frame": "transitivo direto", "transitivo": 0.128, "indireto": 0, "predicativo": 0, "regencias": [] }, "importar": { "n": 264, "frame": "transitivo direto", "transitivo": 0.163, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.087 }] }, "combater": { "n": 263, "frame": "transitivo direto", "transitivo": 0.266, "indireto": 0, "predicativo": 0, "regencias": [] }, "preocupar": { "n": 263, "frame": "transitivo direto", "transitivo": 0.114, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "com", "p": 0.118 }, { "prep": "de", "p": 0.084 }] }, "projetar": { "n": 263, "frame": "transitivo direto", "transitivo": 0.152, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.091 }] }, "rejeitar": { "n": 262, "frame": "transitivo direto", "transitivo": 0.183, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.099 }, { "prep": "a", "p": 0.069 }] }, "praticar": { "n": 261, "frame": "transitivo direto", "transitivo": 0.218, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "por", "p": 0.065 }] }, "constatar": { "n": 260, "frame": "intransitivo", "transitivo": 0.077, "indireto": 0, "predicativo": 0, "regencias": [] }, "provar": { "n": 260, "frame": "transitivo direto", "transitivo": 0.119, "indireto": 0, "predicativo": 0.031, "regencias": [{ "prep": "a", "p": 0.085 }] }, "necessitar": { "n": 259, "frame": "transitivo indireto", "transitivo": 0.039, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "de", "p": 0.239 }] }, "lugar": { "n": 257, "frame": "transitivo indireto", "transitivo": 0.086, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "de", "p": 0.272 }, { "prep": "a", "p": 0.202 }, { "prep": "em", "p": 0.128 }] }, "comprovar": { "n": 254, "frame": "transitivo direto", "transitivo": 0.165, "indireto": 0, "predicativo": 0.016, "regencias": [] }, "misturar": { "n": 254, "frame": "transitivo direto", "transitivo": 0.122, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "com", "p": 0.118 }, { "prep": "a", "p": 0.079 }, { "prep": "em", "p": 0.063 }] }, "descartar": { "n": 253, "frame": "transitivo direto", "transitivo": 0.111, "indireto": 0, "predicativo": 0, "regencias": [] }, "modificar": { "n": 253, "frame": "transitivo direto", "transitivo": 0.115, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "por", "p": 0.075 }, { "prep": "com", "p": 0.071 }] }, "agitar": { "n": 252, "frame": "transitivo direto", "transitivo": 0.234, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.075 }] }, "espalhar": { "n": 252, "frame": "transitivo direto", "transitivo": 0.127, "indireto": 0, "predicativo": 0, "regencias": [] }, "guardar": { "n": 250, "frame": "bitransitivo", "transitivo": 0.344, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.112 }] }, "posicionar": { "n": 250, "frame": "transitivo indireto", "transitivo": 0.064, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.168 }] }, "proteger": { "n": 250, "frame": "transitivo direto", "transitivo": 0.236, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "de", "p": 0.08 }] }, "retomar": { "n": 250, "frame": "transitivo direto", "transitivo": 0.216, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.104 }] }, "consumir": { "n": 248, "frame": "transitivo direto", "transitivo": 0.105, "indireto": 0, "predicativo": 0.016, "regencias": [{ "prep": "em", "p": 0.105 }] }, "circular": { "n": 246, "frame": "intransitivo", "transitivo": 0.057, "indireto": 0, "predicativo": 0, "regencias": [] }, "inspirar": { "n": 245, "frame": "bitransitivo", "transitivo": 0.269, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.118 }, { "prep": "em", "p": 0.098 }, { "prep": "por", "p": 0.061 }] }, "devolver": { "n": 244, "frame": "bitransitivo", "transitivo": 0.213, "indireto": 0.041, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.09 }] }, "requerer": { "n": 244, "frame": "transitivo direto", "transitivo": 0.221, "indireto": 0, "predicativo": 0, "regencias": [] }, "agir": { "n": 242, "frame": "transitivo indireto", "transitivo": 0, "indireto": 0, "predicativo": 0.025, "regencias": [{ "prep": "em", "p": 0.124 }] }, "vestir": { "n": 242, "frame": "transitivo direto", "transitivo": 0.26, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "de", "p": 0.136 }, { "prep": "a", "p": 0.099 }] }, "simular": { "n": 241, "frame": "transitivo direto", "transitivo": 0.207, "indireto": 0, "predicativo": 0, "regencias": [] }, "compensar": { "n": 238, "frame": "transitivo direto", "transitivo": 0.113, "indireto": 0, "predicativo": 0, "regencias": [] }, "fundar": { "n": 238, "frame": "transitivo direto", "transitivo": 0.172, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.21 }, { "prep": "por", "p": 0.08 }] }, "julgar": { "n": 238, "frame": "transitivo direto", "transitivo": 0.147, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "por", "p": 0.08 }] }, "suportar": { "n": 238, "frame": "bitransitivo", "transitivo": 0.185, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.105 }, { "prep": "em", "p": 0.101 }] }, "capturar": { "n": 237, "frame": "transitivo direto", "transitivo": 0.11, "indireto": 0, "predicativo": 0, "regencias": [] }, "ameaçar": { "n": 236, "frame": "transitivo direto", "transitivo": 0.119, "indireto": 0, "predicativo": 0, "regencias": [] }, "planejar": { "n": 234, "frame": "intransitivo", "transitivo": 0.094, "indireto": 0, "predicativo": 0, "regencias": [] }, "dispor": { "n": 233, "frame": "transitivo indireto", "transitivo": 0.099, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "de", "p": 0.172 }, { "prep": "a", "p": 0.086 }] }, "estrear": { "n": 233, "frame": "transitivo indireto", "transitivo": 0.069, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.262 }] }, "beneficiar": { "n": 232, "frame": "intransitivo", "transitivo": 0.091, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "por", "p": 0.069 }, { "prep": "de", "p": 0.069 }] }, "encarar": { "n": 232, "frame": "transitivo direto", "transitivo": 0.284, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.099 }] }, "soltar": { "n": 232, "frame": "transitivo direto", "transitivo": 0.418, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.069 }] }, "deitar": { "n": 231, "frame": "bitransitivo", "transitivo": 0.277, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.277 }, { "prep": "em", "p": 0.104 }] }, "acordar": { "n": 230, "frame": "transitivo direto", "transitivo": 0.139, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.078 }, { "prep": "de", "p": 0.07 }, { "prep": "com", "p": 0.061 }] }, "esclarecer": { "n": 230, "frame": "transitivo direto", "transitivo": 0.113, "indireto": 0, "predicativo": 0, "regencias": [] }, "mover": { "n": 230, "frame": "bitransitivo", "transitivo": 0.222, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.122 }, { "prep": "de", "p": 0.07 }] }, "ensinar": { "n": 229, "frame": "bitransitivo", "transitivo": 0.188, "indireto": 0.052, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.105 }] }, "sorrir": { "n": 229, "frame": "transitivo indireto", "transitivo": 0.057, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "com", "p": 0.166 }, { "prep": "de", "p": 0.114 }, { "prep": "a", "p": 0.109 }] }, "avisar": { "n": 228, "frame": "bitransitivo", "transitivo": 0.105, "indireto": 0.035, "predicativo": 0, "regencias": [] }, "auxiliar": { "n": 227, "frame": "transitivo direto", "transitivo": 0.145, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.15 }] }, "alegar": { "n": 226, "frame": "transitivo direto", "transitivo": 0.133, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.062 }] }, "reverter": { "n": 226, "frame": "transitivo direto", "transitivo": 0.23, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.08 }] }, "valorizar": { "n": 226, "frame": "transitivo direto", "transitivo": 0.15, "indireto": 0, "predicativo": 0, "regencias": [] }, "autorizar": { "n": 225, "frame": "transitivo direto", "transitivo": 0.231, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.062 }] }, "costumar": { "n": 225, "frame": "intransitivo", "transitivo": 0.04, "indireto": 0, "predicativo": 0, "regencias": [] }, "nomear": { "n": 225, "frame": "transitivo direto", "transitivo": 0.142, "indireto": 0, "predicativo": 0.018, "regencias": [{ "prep": "em", "p": 0.111 }] }, "dobrar": { "n": 223, "frame": "bitransitivo", "transitivo": 0.215, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.197 }, { "prep": "de", "p": 0.103 }] }, "favorecer": { "n": 222, "frame": "transitivo direto", "transitivo": 0.266, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.063 }] }, "inserir": { "n": 221, "frame": "transitivo indireto", "transitivo": 0.072, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.308 }] }, "esconder": { "n": 220, "frame": "bitransitivo", "transitivo": 0.327, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.118 }] }, "reclamar": { "n": 220, "frame": "transitivo indireto", "transitivo": 0.032, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "de", "p": 0.127 }] }, "rir": { "n": 220, "frame": "transitivo indireto", "transitivo": 0.095, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "de", "p": 0.127 }, { "prep": "com", "p": 0.073 }, { "prep": "a", "p": 0.073 }] }, "administrar": { "n": 219, "frame": "transitivo direto", "transitivo": 0.183, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "por", "p": 0.073 }] }, "alimentar": { "n": 219, "frame": "transitivo direto", "transitivo": 0.132, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "por", "p": 0.082 }] }, "depositar": { "n": 219, "frame": "transitivo indireto", "transitivo": 0.05, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.192 }] }, "desprender": { "n": 218, "frame": "transitivo direto", "transitivo": 0.239, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "de", "p": 0.073 }] }, "derrubar": { "n": 217, "frame": "transitivo direto", "transitivo": 0.281, "indireto": 0, "predicativo": 0, "regencias": [] }, "acionar": { "n": 216, "frame": "intransitivo", "transitivo": 0.074, "indireto": 0, "predicativo": 0, "regencias": [] }, "alertar": { "n": 216, "frame": "transitivo direto", "transitivo": 0.102, "indireto": 0, "predicativo": 0, "regencias": [] }, "jantar": { "n": 216, "frame": "transitivo indireto", "transitivo": 0.065, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.204 }, { "prep": "de", "p": 0.13 }, { "prep": "com", "p": 0.12 }] }, "pertencer": { "n": 215, "frame": "transitivo indireto", "transitivo": 0.088, "indireto": 0.047, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.335 }] }, "monitorar": { "n": 214, "frame": "transitivo direto", "transitivo": 0.159, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.093 }] }, "estimular": { "n": 213, "frame": "transitivo direto", "transitivo": 0.282, "indireto": 0, "predicativo": 0, "regencias": [] }, "armazenar": { "n": 212, "frame": "intransitivo", "transitivo": 0.075, "indireto": 0, "predicativo": 0, "regencias": [] }, "comportar": { "n": 212, "frame": "ligacao", "transitivo": 0.019, "indireto": 0, "predicativo": 0.151, "regencias": [] }, "desaparecer": { "n": 212, "frame": "transitivo direto", "transitivo": 0.104, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "de", "p": 0.085 }, { "prep": "em", "p": 0.075 }, { "prep": "a", "p": 0.066 }] }, "preencher": { "n": 212, "frame": "transitivo direto", "transitivo": 0.179, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "por", "p": 0.085 }, { "prep": "com", "p": 0.061 }] }, "resistir": { "n": 211, "frame": "transitivo indireto", "transitivo": 0.028, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.374 }] }, "disparar": { "n": 210, "frame": "intransitivo", "transitivo": 0.076, "indireto": 0, "predicativo": 0, "regencias": [] }, "apreender": { "n": 209, "frame": "transitivo direto", "transitivo": 0.105, "indireto": 0, "predicativo": 0, "regencias": [] }, "surpreender": { "n": 209, "frame": "transitivo direto", "transitivo": 0.177, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.062 }] }, "comparecer": { "n": 208, "frame": "transitivo indireto", "transitivo": 0.034, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.173 }, { "prep": "em", "p": 0.063 }] }, "temer": { "n": 208, "frame": "transitivo direto", "transitivo": 0.163, "indireto": 0, "predicativo": 0, "regencias": [] }, "juntar": { "n": 206, "frame": "bitransitivo", "transitivo": 0.257, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.15 }] }, "percorrer": { "n": 206, "frame": "transitivo direto", "transitivo": 0.257, "indireto": 0, "predicativo": 0, "regencias": [] }, "convocar": { "n": 205, "frame": "intransitivo", "transitivo": 0.088, "indireto": 0, "predicativo": 0, "regencias": [] }, "cancelar": { "n": 204, "frame": "transitivo direto", "transitivo": 0.265, "indireto": 0, "predicativo": 0, "regencias": [] }, "conectar": { "n": 204, "frame": "intransitivo", "transitivo": 0.093, "indireto": 0.02, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.108 }] }, "condicionar": { "n": 202, "frame": "transitivo direto", "transitivo": 0.139, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "por", "p": 0.089 }, { "prep": "a", "p": 0.069 }] }, "erguer": { "n": 202, "frame": "bitransitivo", "transitivo": 0.371, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.243 }] }, "justificar": { "n": 202, "frame": "transitivo direto", "transitivo": 0.223, "indireto": 0, "predicativo": 0, "regencias": [] }, "ultrapassar": { "n": 202, "frame": "transitivo direto", "transitivo": 0.248, "indireto": 0, "predicativo": 0, "regencias": [] }, "apostar": { "n": 199, "frame": "transitivo indireto", "transitivo": 0.075, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.251 }] }, "aquecer": { "n": 199, "frame": "transitivo direto", "transitivo": 0.141, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.07 }] }, "beijar": { "n": 199, "frame": "transitivo indireto", "transitivo": 0.261, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.417 }] }, "desviar": { "n": 199, "frame": "transitivo direto", "transitivo": 0.397, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "de", "p": 0.08 }, { "prep": "a", "p": 0.075 }] }, "incentivar": { "n": 198, "frame": "transitivo direto", "transitivo": 0.232, "indireto": 0, "predicativo": 0, "regencias": [] }, "interferir": { "n": 198, "frame": "transitivo indireto", "transitivo": 0, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.263 }] }, "postar": { "n": 198, "frame": "transitivo direto", "transitivo": 0.152, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.162 }] }, "governar": { "n": 197, "frame": "transitivo direto", "transitivo": 0.223, "indireto": 0, "predicativo": 0, "regencias": [] }, "desempenhar": { "n": 196, "frame": "transitivo direto", "transitivo": 0.255, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.077 }, { "prep": "por", "p": 0.071 }] }, "apurar": { "n": 195, "frame": "transitivo direto", "transitivo": 0.262, "indireto": 0, "predicativo": 0, "regencias": [] }, "ignorar": { "n": 195, "frame": "bitransitivo", "transitivo": 0.246, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.118 }] }, "lidar": { "n": 195, "frame": "transitivo indireto", "transitivo": 0.031, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "com", "p": 0.308 }] }, "solicitar": { "n": 195, "frame": "bitransitivo", "transitivo": 0.169, "indireto": 0.031, "predicativo": 0, "regencias": [] }, "abraçar": { "n": 193, "frame": "bitransitivo", "transitivo": 0.311, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.15 }] }, "coletar": { "n": 193, "frame": "intransitivo", "transitivo": 0.098, "indireto": 0, "predicativo": 0, "regencias": [] }, "recorrer": { "n": 193, "frame": "transitivo indireto", "transitivo": 0.021, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.249 }, { "prep": "de", "p": 0.093 }] }, "sustentar": { "n": 193, "frame": "transitivo direto", "transitivo": 0.192, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.067 }] }, "assegurar": { "n": 192, "frame": "bitransitivo", "transitivo": 0.177, "indireto": 0.031, "predicativo": 0, "regencias": [] }, "ferir": { "n": 192, "frame": "transitivo direto", "transitivo": 0.193, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.13 }, { "prep": "a", "p": 0.089 }] }, "brincar": { "n": 190, "frame": "transitivo indireto", "transitivo": 0.032, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "com", "p": 0.174 }] }, "sonhar": { "n": 190, "frame": "transitivo indireto", "transitivo": 0.074, "indireto": 0, "predicativo": 0.021, "regencias": [{ "prep": "com", "p": 0.168 }, { "prep": "a", "p": 0.079 }] }, "ilustrar": { "n": 189, "frame": "transitivo direto", "transitivo": 0.217, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.127 }] }, "assassinar": { "n": 187, "frame": "intransitivo", "transitivo": 0.064, "indireto": 0, "predicativo": 0, "regencias": [] }, "evidenciar": { "n": 187, "frame": "transitivo direto", "transitivo": 0.139, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.123 }] }, "traduzir": { "n": 187, "frame": "transitivo direto", "transitivo": 0.16, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.112 }, { "prep": "por", "p": 0.07 }] }, "fixar": { "n": 186, "frame": "transitivo direto", "transitivo": 0.161, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.124 }] }, "combinar": { "n": 185, "frame": "transitivo direto", "transitivo": 0.184, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "com", "p": 0.173 }] }, "conservar": { "n": 185, "frame": "bitransitivo", "transitivo": 0.265, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.303 }, { "prep": "em", "p": 0.081 }] }, "implantar": { "n": 184, "frame": "transitivo direto", "transitivo": 0.12, "indireto": 0, "predicativo": 0, "regencias": [] }, "processar": { "n": 184, "frame": "transitivo direto", "transitivo": 0.158, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "por", "p": 0.071 }] }, "atrapalhar": { "n": 183, "frame": "transitivo direto", "transitivo": 0.268, "indireto": 0, "predicativo": 0, "regencias": [] }, "bastar": { "n": 183, "frame": "bitransitivo", "transitivo": 0.137, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.153 }, { "prep": "para", "p": 0.06 }] }, "dispersar": { "n": 183, "frame": "intransitivo", "transitivo": 0.027, "indireto": 0, "predicativo": 0, "regencias": [] }, "resumir": { "n": 183, "frame": "bitransitivo", "transitivo": 0.191, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.109 }, { "prep": "em", "p": 0.082 }] }, "aderir": { "n": 182, "frame": "transitivo indireto", "transitivo": 0.038, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.253 }] }, "caminhar": { "n": 181, "frame": "transitivo indireto", "transitivo": 0.044, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "para", "p": 0.166 }, { "prep": "a", "p": 0.061 }] }, "brigar": { "n": 180, "frame": "transitivo indireto", "transitivo": 0.022, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "por", "p": 0.139 }, { "prep": "com", "p": 0.089 }] }, "restar": { "n": 179, "frame": "transitivo indireto", "transitivo": 0.128, "indireto": 0.022, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.168 }, { "prep": "de", "p": 0.078 }] }, "restringir": { "n": 179, "frame": "bitransitivo", "transitivo": 0.184, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.151 }] }, "colher": { "n": 178, "frame": "transitivo direto", "transitivo": 0.219, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.073 }, { "prep": "de", "p": 0.073 }] }, "convencer": { "n": 178, "frame": "transitivo direto", "transitivo": 0.213, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.079 }] }, "treinar": { "n": 178, "frame": "transitivo indireto", "transitivo": 0.067, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.135 }] }, "arrastar": { "n": 176, "frame": "transitivo direto", "transitivo": 0.216, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "por", "p": 0.097 }, { "prep": "a", "p": 0.085 }] }, "pressionar": { "n": 176, "frame": "transitivo direto", "transitivo": 0.131, "indireto": 0, "predicativo": 0, "regencias": [] }, "elogiar": { "n": 175, "frame": "transitivo direto", "transitivo": 0.331, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.063 }] }, "comprometer": { "n": 174, "frame": "transitivo direto", "transitivo": 0.218, "indireto": 0, "predicativo": 0, "regencias": [] }, "disponibilizar": { "n": 174, "frame": "transitivo direto", "transitivo": 0.126, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "para", "p": 0.08 }, { "prep": "em", "p": 0.069 }] }, "distinguir": { "n": 174, "frame": "transitivo direto", "transitivo": 0.31, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "de", "p": 0.092 }, { "prep": "por", "p": 0.063 }] }, "efetuar": { "n": 174, "frame": "transitivo direto", "transitivo": 0.155, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.08 }] }, "expulsar": { "n": 173, "frame": "transitivo direto", "transitivo": 0.133, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "de", "p": 0.104 }] }, "recordar": { "n": 173, "frame": "bitransitivo", "transitivo": 0.301, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.139 }, { "prep": "de", "p": 0.121 }] }, "corrigir": { "n": 172, "frame": "bitransitivo", "transitivo": 0.285, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.116 }] }, "direcionar": { "n": 172, "frame": "intransitivo", "transitivo": 0.058, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "para", "p": 0.116 }, { "prep": "a", "p": 0.081 }] }, "baixar": { "n": 171, "frame": "transitivo direto", "transitivo": 0.31, "indireto": 0, "predicativo": 0, "regencias": [] }, "exprimir": { "n": 171, "frame": "transitivo indireto", "transitivo": 0.181, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.24 }, { "prep": "em", "p": 0.117 }] }, "preservar": { "n": 171, "frame": "transitivo direto", "transitivo": 0.263, "indireto": 0, "predicativo": 0, "regencias": [] }, "concorrer": { "n": 170, "frame": "transitivo indireto", "transitivo": 0.018, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.147 }, { "prep": "em", "p": 0.094 }] }, "dificultar": { "n": 170, "frame": "transitivo direto", "transitivo": 0.276, "indireto": 0, "predicativo": 0, "regencias": [] }, "firmar": { "n": 170, "frame": "transitivo direto", "transitivo": 0.188, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "com", "p": 0.106 }, { "prep": "em", "p": 0.088 }] }, "relatar": { "n": 169, "frame": "bitransitivo", "transitivo": 0.172, "indireto": 0.024, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.118 }] }, "render": { "n": 169, "frame": "transitivo direto", "transitivo": 0.178, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.077 }, { "prep": "a", "p": 0.065 }] }, "lavar": { "n": 168, "frame": "transitivo direto", "transitivo": 0.22, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.113 }, { "prep": "com", "p": 0.06 }, { "prep": "a", "p": 0.06 }] }, "confiar": { "n": 167, "frame": "transitivo indireto", "transitivo": 0.114, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.251 }, { "prep": "em", "p": 0.18 }, { "prep": "de", "p": 0.132 }] }, "expressar": { "n": 167, "frame": "transitivo direto", "transitivo": 0.216, "indireto": 0, "predicativo": 0, "regencias": [] }, "fortalecer": { "n": 167, "frame": "transitivo direto", "transitivo": 0.293, "indireto": 0, "predicativo": 0, "regencias": [] }, "adsorver": { "n": 166, "frame": "intransitivo", "transitivo": 0.048, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.108 }] }, "recobrir": { "n": 166, "frame": "transitivo direto", "transitivo": 0.145, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "por", "p": 0.133 }, { "prep": "em", "p": 0.06 }] }, "admirar": { "n": 165, "frame": "bitransitivo", "transitivo": 0.273, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.242 }, { "prep": "de", "p": 0.103 }] }, "arriscar": { "n": 164, "frame": "bitransitivo", "transitivo": 0.171, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.152 }] }, "empurrar": { "n": 163, "frame": "transitivo direto", "transitivo": 0.215, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "para", "p": 0.141 }, { "prep": "a", "p": 0.08 }] }, "coincidir": { "n": 162, "frame": "transitivo indireto", "transitivo": 0.086, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "com", "p": 0.216 }] }, "expandir": { "n": 162, "frame": "transitivo direto", "transitivo": 0.216, "indireto": 0, "predicativo": 0, "regencias": [] }, "resgatar": { "n": 162, "frame": "transitivo direto", "transitivo": 0.222, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.062 }] }, "suceder": { "n": 162, "frame": "transitivo indireto", "transitivo": 0.142, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.198 }, { "prep": "por", "p": 0.08 }] }, "celebrar": { "n": 161, "frame": "bitransitivo", "transitivo": 0.236, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.124 }, { "prep": "em", "p": 0.112 }] }, "obedecer": { "n": 161, "frame": "transitivo indireto", "transitivo": 0, "indireto": 0.062, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.366 }] }, "cercar": { "n": 160, "frame": "transitivo direto", "transitivo": 0.181, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "por", "p": 0.131 }, { "prep": "de", "p": 0.063 }] }, "corroborar": { "n": 160, "frame": "transitivo direto", "transitivo": 0.287, "indireto": 0, "predicativo": 0, "regencias": [] }, "supor": { "n": 160, "frame": "bitransitivo", "transitivo": 0.319, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.106 }] }, "errar": { "n": 159, "frame": "intransitivo", "transitivo": 0.088, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.119 }] }, "examinar": { "n": 158, "frame": "bitransitivo", "transitivo": 0.354, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.19 }] }, "induzir": { "n": 158, "frame": "transitivo direto", "transitivo": 0.108, "indireto": 0, "predicativo": 0, "regencias": [] }, "interagir": { "n": 158, "frame": "transitivo indireto", "transitivo": 0, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "com", "p": 0.241 }] }, "confundir": { "n": 157, "frame": "bitransitivo", "transitivo": 0.178, "indireto": 0.038, "predicativo": 0, "regencias": [{ "prep": "com", "p": 0.159 }] }, "implicar": { "n": 157, "frame": "transitivo direto", "transitivo": 0.159, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.121 }] }, "insistir": { "n": 156, "frame": "transitivo indireto", "transitivo": 0.109, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.244 }] }, "confessar": { "n": 152, "frame": "bitransitivo", "transitivo": 0.224, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.191 }] }, "equivaler": { "n": 152, "frame": "transitivo indireto", "transitivo": 0.039, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.263 }] }, "travar": { "n": 151, "frame": "transitivo direto", "transitivo": 0.199, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "de", "p": 0.192 }] }, "bloquear": { "n": 150, "frame": "transitivo direto", "transitivo": 0.147, "indireto": 0, "predicativo": 0, "regencias": [] }, "chorar": { "n": 150, "frame": "intransitivo", "transitivo": 0.067, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.1 }, { "prep": "de", "p": 0.073 }, { "prep": "por", "p": 0.06 }] }, "renovar": { "n": 150, "frame": "transitivo direto", "transitivo": 0.213, "indireto": 0, "predicativo": 0, "regencias": [] }, "antecipar": { "n": 149, "frame": "transitivo direto", "transitivo": 0.195, "indireto": 0, "predicativo": 0, "regencias": [] }, "beber": { "n": 149, "frame": "bitransitivo", "transitivo": 0.275, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.134 }, { "prep": "em", "p": 0.074 }] }, "forçar": { "n": 149, "frame": "transitivo direto", "transitivo": 0.188, "indireto": 0, "predicativo": 0, "regencias": [] }, "impulsionar": { "n": 149, "frame": "transitivo direto", "transitivo": 0.221, "indireto": 0, "predicativo": 0, "regencias": [] }, "inventar": { "n": 149, "frame": "transitivo direto", "transitivo": 0.389, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.094 }, { "prep": "por", "p": 0.067 }] }, "reproduzir": { "n": 149, "frame": "bitransitivo", "transitivo": 0.228, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.141 }, { "prep": "em", "p": 0.107 }] }, "minimizar": { "n": 148, "frame": "transitivo direto", "transitivo": 0.311, "indireto": 0, "predicativo": 0, "regencias": [] }, "motivar": { "n": 148, "frame": "transitivo direto", "transitivo": 0.162, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "por", "p": 0.135 }] }, "penetrar": { "n": 148, "frame": "intransitivo", "transitivo": 0.041, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.074 }] }, "isolar": { "n": 147, "frame": "intransitivo", "transitivo": 0.088, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "de", "p": 0.061 }] } };

  // engine/src/dados/valencias.js
  var VALENCIAS_CORPUS = Object.assign({ "ser": { "n": 38764, "frame": "ligacao", "transitivo": 0.017, "indireto": 0, "predicativo": 0.482, "regencias": [] }, "ter": { "n": 22381, "frame": "transitivo direto", "transitivo": 0.263, "indireto": 0, "predicativo": 9e-3, "regencias": [] }, "estar": { "n": 15807, "frame": "ligacao", "transitivo": 0.016, "indireto": 0, "predicativo": 0.375, "regencias": [{ "prep": "em", "p": 0.074 }] }, "fazer": { "n": 12855, "frame": "transitivo direto", "transitivo": 0.242, "indireto": 3e-3, "predicativo": 5e-3, "regencias": [{ "prep": "em", "p": 0.06 }] }, "dizer": { "n": 10377, "frame": "bitransitivo", "transitivo": 0.125, "indireto": 0.01, "predicativo": 7e-3, "regencias": [{ "prep": "a", "p": 0.083 }] }, "poder": { "n": 8942, "frame": "intransitivo", "transitivo": 0.011, "indireto": 0, "predicativo": 0.03, "regencias": [] }, "haver": { "n": 8178, "frame": "transitivo direto", "transitivo": 0.305, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.082 }] }, "dar": { "n": 7377, "frame": "bitransitivo", "transitivo": 0.295, "indireto": 0.033, "predicativo": 4e-3, "regencias": [{ "prep": "a", "p": 0.119 }] }, "ficar": { "n": 7296, "frame": "ligacao", "transitivo": 0.018, "indireto": 1e-3, "predicativo": 0.245, "regencias": [] }, "apresentar": { "n": 6591, "frame": "transitivo direto", "transitivo": 0.204, "indireto": 5e-3, "predicativo": 5e-3, "regencias": [{ "prep": "em", "p": 0.107 }] }, "ir": { "n": 5700, "frame": "intransitivo", "transitivo": 0.011, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.101 }] }, "ver": { "n": 5180, "frame": "transitivo direto", "transitivo": 0.26, "indireto": 0, "predicativo": 7e-3, "regencias": [{ "prep": "a", "p": 0.089 }, { "prep": "em", "p": 0.077 }] }, "utilizar": { "n": 4592, "frame": "intransitivo", "transitivo": 0.098, "indireto": 0, "predicativo": 0.021, "regencias": [{ "prep": "em", "p": 0.11 }] }, "passar": { "n": 4423, "frame": "intransitivo", "transitivo": 0.095, "indireto": 2e-3, "predicativo": 9e-3, "regencias": [{ "prep": "por", "p": 0.079 }, { "prep": "a", "p": 0.064 }] }, "realizar": { "n": 3981, "frame": "intransitivo", "transitivo": 0.086, "indireto": 0, "predicativo": 0, "regencias": [] }, "dever": { "n": 3853, "frame": "intransitivo", "transitivo": 0.012, "indireto": 3e-3, "predicativo": 0.029, "regencias": [] }, "chegar": { "n": 3763, "frame": "transitivo indireto", "transitivo": 0.039, "indireto": 2e-3, "predicativo": 5e-3, "regencias": [{ "prep": "a", "p": 0.24 }] }, "levar": { "n": 3719, "frame": "bitransitivo", "transitivo": 0.198, "indireto": 4e-3, "predicativo": 2e-3, "regencias": [{ "prep": "a", "p": 0.146 }] }, "ocorrer": { "n": 3514, "frame": "intransitivo", "transitivo": 7e-3, "indireto": 0, "predicativo": 0, "regencias": [] }, "receber": { "n": 3451, "frame": "transitivo direto", "transitivo": 0.269, "indireto": 2e-3, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.076 }] }, "mostrar": { "n": 3298, "frame": "transitivo direto", "transitivo": 0.198, "indireto": 7e-3, "predicativo": 0.018, "regencias": [{ "prep": "em", "p": 0.073 }] }, "encontrar": { "n": 3243, "frame": "transitivo indireto", "transitivo": 0.123, "indireto": 0, "predicativo": 0.012, "regencias": [{ "prep": "em", "p": 0.175 }] }, "entrar": { "n": 3185, "frame": "transitivo indireto", "transitivo": 0.037, "indireto": 0, "predicativo": 3e-3, "regencias": [{ "prep": "em", "p": 0.364 }] }, "deixar": { "n": 3138, "frame": "transitivo direto", "transitivo": 0.209, "indireto": 3e-3, "predicativo": 0.043, "regencias": [{ "prep": "a", "p": 0.074 }] }, "saber": { "n": 3056, "frame": "intransitivo", "transitivo": 0.094, "indireto": 0, "predicativo": 1e-3, "regencias": [{ "prep": "de", "p": 0.074 }] }, "usar": { "n": 2842, "frame": "transitivo direto", "transitivo": 0.151, "indireto": 0, "predicativo": 0.012, "regencias": [{ "prep": "em", "p": 0.082 }] }, "querer": { "n": 2828, "frame": "intransitivo", "transitivo": 0.081, "indireto": 0, "predicativo": 5e-3, "regencias": [] }, "falar": { "n": 2786, "frame": "transitivo indireto", "transitivo": 0.063, "indireto": 7e-3, "predicativo": 0, "regencias": [{ "prep": "de", "p": 0.163 }, { "prep": "em", "p": 0.083 }, { "prep": "a", "p": 0.079 }] }, "vir": { "n": 2784, "frame": "transitivo indireto", "transitivo": 0.058, "indireto": 0, "predicativo": 4e-3, "regencias": [{ "prep": "de", "p": 0.081 }, { "prep": "a", "p": 0.075 }] }, "observar": { "n": 2756, "frame": "transitivo indireto", "transitivo": 0.071, "indireto": 0, "predicativo": 3e-3, "regencias": [{ "prep": "em", "p": 0.153 }] }, "conseguir": { "n": 2729, "frame": "intransitivo", "transitivo": 0.067, "indireto": 0, "predicativo": 4e-3, "regencias": [] }, "obter": { "n": 2701, "frame": "transitivo direto", "transitivo": 0.103, "indireto": 0, "predicativo": 1e-3, "regencias": [{ "prep": "em", "p": 0.064 }] }, "sair": { "n": 2538, "frame": "transitivo indireto", "transitivo": 0.043, "indireto": 0, "predicativo": 8e-3, "regencias": [{ "prep": "de", "p": 0.248 }] }, "tornar": { "n": 2496, "frame": "ligacao", "transitivo": 0.086, "indireto": 0, "predicativo": 0.282, "regencias": [] }, "afirmar": { "n": 2464, "frame": "intransitivo", "transitivo": 0.01, "indireto": 3e-3, "predicativo": 2e-3, "regencias": [] }, "perder": { "n": 2423, "frame": "transitivo direto", "transitivo": 0.267, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.088 }, { "prep": "em", "p": 0.072 }] }, "começar": { "n": 2373, "frame": "intransitivo", "transitivo": 0.072, "indireto": 0, "predicativo": 5e-3, "regencias": [{ "prep": "em", "p": 0.092 }] }, "considerar": { "n": 2354, "frame": "transitivo direto", "transitivo": 0.106, "indireto": 0, "predicativo": 0.118, "regencias": [] }, "for": { "n": 2283, "frame": "bitransitivo", "transitivo": 0.282, "indireto": 0, "predicativo": 9e-3, "regencias": [{ "prep": "a", "p": 0.261 }] }, "voltar": { "n": 2267, "frame": "transitivo indireto", "transitivo": 0.052, "indireto": 0, "predicativo": 6e-3, "regencias": [{ "prep": "a", "p": 0.152 }, { "prep": "para", "p": 0.111 }] }, "representar": { "n": 2212, "frame": "transitivo direto", "transitivo": 0.202, "indireto": 0, "predicativo": 2e-3, "regencias": [{ "prep": "em", "p": 0.107 }, { "prep": "por", "p": 0.064 }] }, "manter": { "n": 2193, "frame": "transitivo direto", "transitivo": 0.201, "indireto": 0, "predicativo": 0.025, "regencias": [] }, "conhecer": { "n": 2056, "frame": "transitivo direto", "transitivo": 0.215, "indireto": 0, "predicativo": 0.045, "regencias": [{ "prep": "a", "p": 0.087 }] }, "parecer": { "n": 2054, "frame": "ligacao", "transitivo": 0.07, "indireto": 5e-3, "predicativo": 0.368, "regencias": [] }, "possuir": { "n": 2054, "frame": "transitivo direto", "transitivo": 0.33, "indireto": 0, "predicativo": 2e-3, "regencias": [] }, "pedir": { "n": 2022, "frame": "bitransitivo", "transitivo": 0.227, "indireto": 0.02, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.179 }] }, "achar": { "n": 1994, "frame": "transitivo direto", "transitivo": 0.193, "indireto": 0, "predicativo": 0.036, "regencias": [{ "prep": "em", "p": 0.1 }, { "prep": "a", "p": 0.072 }] }, "abrir": { "n": 1992, "frame": "bitransitivo", "transitivo": 0.289, "indireto": 5e-3, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.16 }] }, "produzir": { "n": 1975, "frame": "transitivo direto", "transitivo": 0.145, "indireto": 0, "predicativo": 2e-3, "regencias": [{ "prep": "em", "p": 0.079 }] }, "cair": { "n": 1945, "frame": "transitivo indireto", "transitivo": 0.064, "indireto": 2e-3, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.195 }, { "prep": "de", "p": 0.062 }] }, "acontecer": { "n": 1926, "frame": "intransitivo", "transitivo": 0.012, "indireto": 0, "predicativo": 2e-3, "regencias": [] }, "contar": { "n": 1920, "frame": "bitransitivo", "transitivo": 0.145, "indireto": 8e-3, "predicativo": 0, "regencias": [{ "prep": "com", "p": 0.12 }, { "prep": "a", "p": 0.09 }] }, "aumentar": { "n": 1914, "frame": "transitivo direto", "transitivo": 0.192, "indireto": 0, "predicativo": 0, "regencias": [] }, "chamar": { "n": 1867, "frame": "bitransitivo", "transitivo": 0.181, "indireto": 9e-3, "predicativo": 0.061, "regencias": [{ "prep": "de", "p": 0.086 }, { "prep": "a", "p": 0.083 }] }, "precisar": { "n": 1866, "frame": "transitivo indireto", "transitivo": 0.024, "indireto": 0, "predicativo": 0.011, "regencias": [{ "prep": "de", "p": 0.089 }] }, "colocar": { "n": 1821, "frame": "transitivo direto", "transitivo": 0.175, "indireto": 2e-3, "predicativo": 2e-3, "regencias": [{ "prep": "em", "p": 0.176 }] }, "ganhar": { "n": 1814, "frame": "transitivo direto", "transitivo": 0.234, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.095 }] }, "fechar": { "n": 1774, "frame": "bitransitivo", "transitivo": 0.208, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.16 }, { "prep": "em", "p": 0.069 }, { "prep": "com", "p": 0.063 }] }, "formar": { "n": 1727, "frame": "transitivo direto", "transitivo": 0.17, "indireto": 0, "predicativo": 7e-3, "regencias": [{ "prep": "por", "p": 0.107 }, { "prep": "em", "p": 0.063 }] }, "trazer": { "n": 1712, "frame": "bitransitivo", "transitivo": 0.311, "indireto": 0.011, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.147 }] }, "indicar": { "n": 1693, "frame": "transitivo direto", "transitivo": 0.174, "indireto": 7e-3, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.105 }] }, "esperar": { "n": 1678, "frame": "transitivo direto", "transitivo": 0.139, "indireto": 4e-3, "predicativo": 6e-3, "regencias": [] }, "seguir": { "n": 1673, "frame": "transitivo direto", "transitivo": 0.141, "indireto": 0, "predicativo": 5e-3, "regencias": [{ "prep": "em", "p": 0.063 }] }, "continuar": { "n": 1670, "frame": "intransitivo", "transitivo": 0.083, "indireto": 0, "predicativo": 0.083, "regencias": [{ "prep": "a", "p": 0.062 }] }, "comprar": { "n": 1666, "frame": "transitivo direto", "transitivo": 0.207, "indireto": 0, "predicativo": 0, "regencias": [] }, "tomar": { "n": 1666, "frame": "transitivo direto", "transitivo": 0.284, "indireto": 0, "predicativo": 2e-3, "regencias": [{ "prep": "a", "p": 0.067 }] }, "tratar": { "n": 1656, "frame": "transitivo indireto", "transitivo": 0.092, "indireto": 0, "predicativo": 4e-3, "regencias": [{ "prep": "de", "p": 0.244 }] }, "trabalhar": { "n": 1655, "frame": "transitivo indireto", "transitivo": 0.023, "indireto": 2e-3, "predicativo": 2e-3, "regencias": [{ "prep": "em", "p": 0.126 }, { "prep": "com", "p": 0.081 }] }, "subir": { "n": 1580, "frame": "intransitivo", "transitivo": 0.05, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.106 }] }, "tentar": { "n": 1579, "frame": "intransitivo", "transitivo": 0.039, "indireto": 0, "predicativo": 6e-3, "regencias": [] }, "permitir": { "n": 1576, "frame": "bitransitivo", "transitivo": 0.158, "indireto": 0.015, "predicativo": 0, "regencias": [] }, "partir": { "n": 1550, "frame": "transitivo indireto", "transitivo": 0.026, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "de", "p": 0.226 }] }, "ouvir": { "n": 1530, "frame": "bitransitivo", "transitivo": 0.286, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.173 }] }, "atingir": { "n": 1521, "frame": "transitivo direto", "transitivo": 0.237, "indireto": 0, "predicativo": 0, "regencias": [] }, "criar": { "n": 1515, "frame": "transitivo direto", "transitivo": 0.232, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.074 }] }, "acabar": { "n": 1504, "frame": "intransitivo", "transitivo": 0.08, "indireto": 0, "predicativo": 0.01, "regencias": [{ "prep": "a", "p": 0.087 }] }, "explicar": { "n": 1500, "frame": "transitivo direto", "transitivo": 0.147, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.087 }] }, "descrever": { "n": 1434, "frame": "transitivo indireto", "transitivo": 0.093, "indireto": 0, "predicativo": 0.013, "regencias": [{ "prep": "em", "p": 0.138 }] }, "existir": { "n": 1420, "frame": "intransitivo", "transitivo": 0.099, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.092 }] }, "pagar": { "n": 1416, "frame": "transitivo direto", "transitivo": 0.206, "indireto": 4e-3, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.071 }] }, "reduzir": { "n": 1370, "frame": "transitivo direto", "transitivo": 0.228, "indireto": 7e-3, "predicativo": 0, "regencias": [] }, "sofrer": { "n": 1338, "frame": "transitivo direto", "transitivo": 0.218, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.072 }] }, "analisar": { "n": 1334, "frame": "intransitivo", "transitivo": 0.097, "indireto": 0, "predicativo": 0, "regencias": [] }, "lançar": { "n": 1316, "frame": "transitivo direto", "transitivo": 0.174, "indireto": 2e-3, "predicativo": 3e-3, "regencias": [{ "prep": "em", "p": 0.183 }, { "prep": "a", "p": 0.07 }] }, "marcar": { "n": 1312, "frame": "transitivo direto", "transitivo": 0.155, "indireto": 0, "predicativo": 3e-3, "regencias": [{ "prep": "por", "p": 0.083 }, { "prep": "em", "p": 0.073 }] }, "mudar": { "n": 1282, "frame": "transitivo direto", "transitivo": 0.146, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "de", "p": 0.144 }] }, "romper": { "n": 1263, "frame": "transitivo direto", "transitivo": 0.13, "indireto": 0, "predicativo": 0, "regencias": [] }, "associar": { "n": 1244, "frame": "transitivo indireto", "transitivo": 0.036, "indireto": 0, "predicativo": 3e-3, "regencias": [{ "prep": "a", "p": 0.297 }] }, "desenvolver": { "n": 1242, "frame": "transitivo direto", "transitivo": 0.134, "indireto": 0, "predicativo": 5e-3, "regencias": [{ "prep": "em", "p": 0.098 }] }, "participar": { "n": 1238, "frame": "transitivo indireto", "transitivo": 0.058, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "de", "p": 0.207 }, { "prep": "em", "p": 0.061 }] }, "aplicar": { "n": 1236, "frame": "intransitivo", "transitivo": 0.077, "indireto": 6e-3, "predicativo": 5e-3, "regencias": [{ "prep": "em", "p": 0.114 }, { "prep": "a", "p": 0.07 }] }, "anunciar": { "n": 1232, "frame": "transitivo direto", "transitivo": 0.2, "indireto": 0, "predicativo": 2e-3, "regencias": [] }, "registrar": { "n": 1222, "frame": "transitivo direto", "transitivo": 0.152, "indireto": 0, "predicativo": 3e-3, "regencias": [] }, "jogar": { "n": 1214, "frame": "transitivo direto", "transitivo": 0.124, "indireto": 0, "predicativo": 3e-3, "regencias": [{ "prep": "em", "p": 0.106 }] }, "tirar": { "n": 1199, "frame": "bitransitivo", "transitivo": 0.384, "indireto": 8e-3, "predicativo": 0, "regencias": [{ "prep": "de", "p": 0.133 }, { "prep": "a", "p": 0.104 }] }, "definir": { "n": 1190, "frame": "transitivo direto", "transitivo": 0.138, "indireto": 0, "predicativo": 0.045, "regencias": [] }, "informar": { "n": 1189, "frame": "intransitivo", "transitivo": 0.034, "indireto": 0.017, "predicativo": 0, "regencias": [] }, "morrer": { "n": 1188, "frame": "transitivo indireto", "transitivo": 0.051, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "de", "p": 0.098 }, { "prep": "a", "p": 0.062 }] }, "aparecer": { "n": 1169, "frame": "transitivo indireto", "transitivo": 0.103, "indireto": 0, "predicativo": 0.015, "regencias": [{ "prep": "em", "p": 0.2 }] }, "escrever": { "n": 1164, "frame": "transitivo direto", "transitivo": 0.241, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.104 }, { "prep": "a", "p": 0.094 }] }, "preparar": { "n": 1159, "frame": "transitivo direto", "transitivo": 0.141, "indireto": 0, "predicativo": 3e-3, "regencias": [{ "prep": "com", "p": 0.119 }] }, "gerar": { "n": 1154, "frame": "transitivo direto", "transitivo": 0.206, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.087 }] }, "ajudar": { "n": 1153, "frame": "transitivo direto", "transitivo": 0.159, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.072 }] }, "olhar": { "n": 1149, "frame": "transitivo indireto", "transitivo": 0.091, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "para", "p": 0.292 }, { "prep": "de", "p": 0.101 }] }, "conter": { "n": 1140, "frame": "transitivo direto", "transitivo": 0.277, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.112 }] }, "ler": { "n": 1139, "frame": "bitransitivo", "transitivo": 0.291, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.148 }, { "prep": "em", "p": 0.126 }] }, "viver": { "n": 1136, "frame": "transitivo direto", "transitivo": 0.123, "indireto": 0, "predicativo": 4e-3, "regencias": [{ "prep": "de", "p": 0.072 }] }, "publicar": { "n": 1117, "frame": "transitivo indireto", "transitivo": 0.126, "indireto": 0, "predicativo": 4e-3, "regencias": [{ "prep": "em", "p": 0.257 }] }, "vencer": { "n": 1113, "frame": "transitivo direto", "transitivo": 0.199, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.106 }, { "prep": "por", "p": 0.064 }] }, "responder": { "n": 1107, "frame": "bitransitivo", "transitivo": 0.165, "indireto": 6e-3, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.171 }, { "prep": "com", "p": 0.077 }] }, "acompanhar": { "n": 1095, "frame": "transitivo direto", "transitivo": 0.253, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "de", "p": 0.064 }] }, "pensar": { "n": 1092, "frame": "transitivo indireto", "transitivo": 0.071, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.198 }] }, "buscar": { "n": 1089, "frame": "transitivo direto", "transitivo": 0.254, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.062 }] }, "vender": { "n": 1080, "frame": "transitivo direto", "transitivo": 0.152, "indireto": 0, "predicativo": 0, "regencias": [] }, "incluir": { "n": 1064, "frame": "transitivo direto", "transitivo": 0.333, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.077 }] }, "andar": { "n": 1037, "frame": "ligacao", "transitivo": 0.036, "indireto": 0, "predicativo": 0.24, "regencias": [{ "prep": "de", "p": 0.086 }, { "prep": "em", "p": 0.075 }, { "prep": "a", "p": 0.064 }] }, "bater": { "n": 1028, "frame": "transitivo indireto", "transitivo": 0.155, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.2 }] }, "compor": { "n": 1028, "frame": "transitivo direto", "transitivo": 0.157, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "por", "p": 0.132 }, { "prep": "de", "p": 0.071 }] }, "divulgar": { "n": 1027, "frame": "transitivo direto", "transitivo": 0.115, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "por", "p": 0.072 }] }, "estudar": { "n": 1020, "frame": "transitivo direto", "transitivo": 0.141, "indireto": 0, "predicativo": 4e-3, "regencias": [{ "prep": "em", "p": 0.075 }] }, "servir": { "n": 1010, "frame": "transitivo indireto", "transitivo": 0.068, "indireto": 8e-3, "predicativo": 0.014, "regencias": [{ "prep": "de", "p": 0.202 }, { "prep": "a", "p": 0.087 }] }, "causar": { "n": 1001, "frame": "bitransitivo", "transitivo": 0.227, "indireto": 0.01, "predicativo": 0, "regencias": [{ "prep": "por", "p": 0.088 }] }, "conferir": { "n": 1e3, "frame": "bitransitivo", "transitivo": 0.434, "indireto": 0.018, "predicativo": 0, "regencias": [] }, "sugerir": { "n": 996, "frame": "transitivo direto", "transitivo": 0.155, "indireto": 0, "predicativo": 4e-3, "regencias": [] }, "lembrar": { "n": 994, "frame": "bitransitivo", "transitivo": 0.144, "indireto": 0.01, "predicativo": 0, "regencias": [{ "prep": "de", "p": 0.165 }, { "prep": "a", "p": 0.09 }] }, "oferecer": { "n": 979, "frame": "bitransitivo", "transitivo": 0.248, "indireto": 0.037, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.077 }] }, "procurar": { "n": 975, "frame": "transitivo direto", "transitivo": 0.203, "indireto": 0, "predicativo": 6e-3, "regencias": [] }, "resultar": { "n": 969, "frame": "transitivo indireto", "transitivo": 0.025, "indireto": 0, "predicativo": 4e-3, "regencias": [{ "prep": "em", "p": 0.161 }, { "prep": "de", "p": 0.072 }] }, "entender": { "n": 968, "frame": "transitivo direto", "transitivo": 0.163, "indireto": 0, "predicativo": 4e-3, "regencias": [] }, "escolher": { "n": 967, "frame": "transitivo direto", "transitivo": 0.172, "indireto": 0, "predicativo": 8e-3, "regencias": [] }, "constituir": { "n": 966, "frame": "transitivo direto", "transitivo": 0.138, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "por", "p": 0.126 }] }, "sentir": { "n": 962, "frame": "bitransitivo", "transitivo": 0.247, "indireto": 0, "predicativo": 0.04, "regencias": [{ "prep": "a", "p": 0.105 }] }, "evitar": { "n": 959, "frame": "transitivo direto", "transitivo": 0.251, "indireto": 0, "predicativo": 4e-3, "regencias": [] }, "determinar": { "n": 944, "frame": "transitivo direto", "transitivo": 0.149, "indireto": 0, "predicativo": 4e-3, "regencias": [] }, "enfrentar": { "n": 943, "frame": "transitivo direto", "transitivo": 0.258, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.128 }] }, "garantir": { "n": 923, "frame": "bitransitivo", "transitivo": 0.217, "indireto": 0.017, "predicativo": 0, "regencias": [] }, "ligar": { "n": 921, "frame": "transitivo indireto", "transitivo": 0.113, "indireto": 0.013, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.161 }] }, "levantar": { "n": 918, "frame": "bitransitivo", "transitivo": 0.331, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.158 }] }, "aceitar": { "n": 902, "frame": "bitransitivo", "transitivo": 0.229, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.155 }] }, "identificar": { "n": 897, "frame": "transitivo direto", "transitivo": 0.148, "indireto": 0, "predicativo": 7e-3, "regencias": [{ "prep": "em", "p": 0.089 }] }, "iniciar": { "n": 891, "frame": "transitivo direto", "transitivo": 0.177, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.131 }] }, "separar": { "n": 881, "frame": "transitivo direto", "transitivo": 0.16, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "de", "p": 0.101 }, { "prep": "em", "p": 0.077 }] }, "depender": { "n": 870, "frame": "transitivo indireto", "transitivo": 0.041, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "de", "p": 0.305 }] }, "atuar": { "n": 863, "frame": "transitivo indireto", "transitivo": 0.021, "indireto": 0, "predicativo": 0.028, "regencias": [{ "prep": "em", "p": 0.168 }] }, "assumir": { "n": 858, "frame": "transitivo direto", "transitivo": 0.244, "indireto": 0, "predicativo": 0, "regencias": [] }, "crescer": { "n": 858, "frame": "intransitivo", "transitivo": 0.048, "indireto": 0, "predicativo": 0, "regencias": [] }, "confirmar": { "n": 855, "frame": "transitivo direto", "transitivo": 0.161, "indireto": 5e-3, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.071 }] }, "decidir": { "n": 845, "frame": "intransitivo", "transitivo": 0.057, "indireto": 0, "predicativo": 0.013, "regencias": [] }, "interpretar": { "n": 845, "frame": "intransitivo", "transitivo": 0.084, "indireto": 0, "predicativo": 0.08, "regencias": [{ "prep": "em", "p": 0.088 }] }, "localizar": { "n": 844, "frame": "intransitivo", "transitivo": 0.012, "indireto": 0, "predicativo": 9e-3, "regencias": [] }, "construir": { "n": 841, "frame": "transitivo direto", "transitivo": 0.176, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.101 }] }, "prever": { "n": 835, "frame": "transitivo direto", "transitivo": 0.18, "indireto": 0, "predicativo": 0, "regencias": [] }, "dividir": { "n": 832, "frame": "transitivo indireto", "transitivo": 0.135, "indireto": 0, "predicativo": 5e-3, "regencias": [{ "prep": "em", "p": 0.183 }] }, "enviar": { "n": 825, "frame": "bitransitivo", "transitivo": 0.13, "indireto": 0.022, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.105 }] }, "acreditar": { "n": 820, "frame": "transitivo indireto", "transitivo": 0.035, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.14 }] }, "caracterizar": { "n": 820, "frame": "transitivo indireto", "transitivo": 0.1, "indireto": 0, "predicativo": 0.015, "regencias": [{ "prep": "por", "p": 0.167 }] }, "cumprir": { "n": 817, "frame": "transitivo direto", "transitivo": 0.214, "indireto": 0, "predicativo": 0, "regencias": [] }, "defender": { "n": 813, "frame": "transitivo direto", "transitivo": 0.273, "indireto": 0, "predicativo": 0, "regencias": [] }, "correr": { "n": 811, "frame": "bitransitivo", "transitivo": 0.182, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.136 }, { "prep": "em", "p": 0.078 }, { "prep": "de", "p": 0.062 }] }, "corresponder": { "n": 808, "frame": "transitivo indireto", "transitivo": 0.036, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.313 }] }, "descobrir": { "n": 800, "frame": "transitivo direto", "transitivo": 0.193, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.101 }, { "prep": "a", "p": 0.061 }] }, "envolver": { "n": 797, "frame": "transitivo direto", "transitivo": 0.28, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.13 }] }, "permanecer": { "n": 795, "frame": "intransitivo", "transitivo": 0.021, "indireto": 0, "predicativo": 0.093, "regencias": [] }, "comparar": { "n": 776, "frame": "bitransitivo", "transitivo": 0.165, "indireto": 0.013, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.146 }, { "prep": "com", "p": 0.086 }] }, "propor": { "n": 771, "frame": "transitivo direto", "transitivo": 0.134, "indireto": 5e-3, "predicativo": 5e-3, "regencias": [{ "prep": "por", "p": 0.086 }, { "prep": "em", "p": 0.07 }] }, "revelar": { "n": 769, "frame": "transitivo direto", "transitivo": 0.176, "indireto": 0, "predicativo": 0.018, "regencias": [{ "prep": "em", "p": 0.065 }] }, "terminar": { "n": 769, "frame": "transitivo indireto", "transitivo": 0.103, "indireto": 0, "predicativo": 5e-3, "regencias": [{ "prep": "em", "p": 0.174 }, { "prep": "com", "p": 0.061 }] }, "parar": { "n": 768, "frame": "transitivo direto", "transitivo": 0.105, "indireto": 0, "predicativo": 0, "regencias": [] }, "apontar": { "n": 764, "frame": "transitivo direto", "transitivo": 0.123, "indireto": 0, "predicativo": 0.024, "regencias": [{ "prep": "para", "p": 0.073 }, { "prep": "em", "p": 0.071 }] }, "gostar": { "n": 764, "frame": "transitivo indireto", "transitivo": 0.05, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "de", "p": 0.255 }] }, "reunir": { "n": 760, "frame": "transitivo direto", "transitivo": 0.208, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.147 }] }, "disputar": { "n": 758, "frame": "transitivo direto", "transitivo": 0.202, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.124 }] }, "alcançar": { "n": 755, "frame": "transitivo direto", "transitivo": 0.207, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.085 }] }, "ocupar": { "n": 755, "frame": "transitivo direto", "transitivo": 0.226, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "por", "p": 0.069 }] }, "aprovar": { "n": 750, "frame": "transitivo direto", "transitivo": 0.184, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.087 }, { "prep": "por", "p": 0.073 }, { "prep": "a", "p": 0.06 }] }, "demonstrar": { "n": 749, "frame": "transitivo direto", "transitivo": 0.17, "indireto": 4e-3, "predicativo": 0.021, "regencias": [] }, "pegar": { "n": 743, "frame": "transitivo direto", "transitivo": 0.168, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.198 }, { "prep": "de", "p": 0.124 }] }, "destacar": { "n": 742, "frame": "transitivo direto", "transitivo": 0.124, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.069 }] }, "concluir": { "n": 740, "frame": "transitivo direto", "transitivo": 0.134, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.062 }] }, "atender": { "n": 739, "frame": "bitransitivo", "transitivo": 0.115, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.112 }] }, "perguntar": { "n": 733, "frame": "bitransitivo", "transitivo": 0.192, "indireto": 0.05, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.21 }] }, "afetar": { "n": 732, "frame": "transitivo direto", "transitivo": 0.198, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "por", "p": 0.06 }] }, "entregar": { "n": 732, "frame": "bitransitivo", "transitivo": 0.19, "indireto": 0.044, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.152 }] }, "perceber": { "n": 726, "frame": "intransitivo", "transitivo": 0.098, "indireto": 0, "predicativo": 0, "regencias": [] }, "estender": { "n": 725, "frame": "transitivo indireto", "transitivo": 0.124, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.29 }] }, "avaliar": { "n": 723, "frame": "transitivo direto", "transitivo": 0.17, "indireto": 0, "predicativo": 0, "regencias": [] }, "variar": { "n": 720, "frame": "transitivo indireto", "transitivo": 0.042, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "de", "p": 0.128 }, { "prep": "em", "p": 0.063 }] }, "relacionar": { "n": 696, "frame": "transitivo indireto", "transitivo": 0.063, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.178 }, { "prep": "com", "p": 0.088 }] }, "verificar": { "n": 693, "frame": "transitivo direto", "transitivo": 0.1, "indireto": 0, "predicativo": 0, "regencias": [] }, "votar": { "n": 693, "frame": "transitivo indireto", "transitivo": 0.059, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.153 }] }, "adicionar": { "n": 691, "frame": "intransitivo", "transitivo": 0.052, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.096 }, { "prep": "a", "p": 0.069 }] }, "diminuir": { "n": 683, "frame": "transitivo direto", "transitivo": 0.224, "indireto": 0, "predicativo": 0, "regencias": [] }, "adotar": { "n": 668, "frame": "transitivo direto", "transitivo": 0.162, "indireto": 0, "predicativo": 0.021, "regencias": [{ "prep": "em", "p": 0.064 }] }, "discutir": { "n": 664, "frame": "transitivo direto", "transitivo": 0.205, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.065 }] }, "resolver": { "n": 661, "frame": "transitivo direto", "transitivo": 0.138, "indireto": 0, "predicativo": 0, "regencias": [] }, "promover": { "n": 660, "frame": "transitivo direto", "transitivo": 0.235, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "por", "p": 0.073 }] }, "valer": { "n": 656, "frame": "bitransitivo", "transitivo": 0.143, "indireto": 9e-3, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.067 }] }, "conquistar": { "n": 655, "frame": "transitivo direto", "transitivo": 0.238, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.131 }] }, "virar": { "n": 651, "frame": "transitivo direto", "transitivo": 0.161, "indireto": 0, "predicativo": 0.124, "regencias": [] }, "basear": { "n": 649, "frame": "transitivo indireto", "transitivo": 0.04, "indireto": 5e-3, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.324 }] }, "investir": { "n": 646, "frame": "intransitivo", "transitivo": 0.076, "indireto": 0.012, "predicativo": 0, "regencias": [] }, "prender": { "n": 639, "frame": "transitivo direto", "transitivo": 0.167, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.114 }, { "prep": "a", "p": 0.066 }] }, "declarar": { "n": 638, "frame": "intransitivo", "transitivo": 0.089, "indireto": 0.013, "predicativo": 0.05, "regencias": [{ "prep": "em", "p": 0.071 }, { "prep": "a", "p": 0.063 }] }, "retirar": { "n": 635, "frame": "transitivo direto", "transitivo": 0.135, "indireto": 6e-3, "predicativo": 0, "regencias": [{ "prep": "de", "p": 0.082 }] }, "matar": { "n": 629, "frame": "transitivo direto", "transitivo": 0.261, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.078 }] }, "reconhecer": { "n": 629, "frame": "transitivo direto", "transitivo": 0.124, "indireto": 0, "predicativo": 0.01, "regencias": [{ "prep": "em", "p": 0.072 }, { "prep": "a", "p": 0.068 }] }, "estabelecer": { "n": 622, "frame": "transitivo direto", "transitivo": 0.19, "indireto": 0, "predicativo": 0, "regencias": [] }, "fornecer": { "n": 621, "frame": "bitransitivo", "transitivo": 0.233, "indireto": 0.024, "predicativo": 5e-3, "regencias": [{ "prep": "por", "p": 0.071 }] }, "surgir": { "n": 619, "frame": "intransitivo", "transitivo": 0.044, "indireto": 0, "predicativo": 0.023, "regencias": [] }, "referir": { "n": 616, "frame": "transitivo indireto", "transitivo": 0.083, "indireto": 0, "predicativo": 6e-3, "regencias": [{ "prep": "a", "p": 0.278 }] }, "substituir": { "n": 616, "frame": "transitivo direto", "transitivo": 0.187, "indireto": 6e-3, "predicativo": 0, "regencias": [{ "prep": "por", "p": 0.123 }, { "prep": "em", "p": 0.068 }] }, "nascer": { "n": 604, "frame": "transitivo indireto", "transitivo": 0.068, "indireto": 0, "predicativo": 7e-3, "regencias": [{ "prep": "em", "p": 0.227 }, { "prep": "de", "p": 0.084 }] }, "conversar": { "n": 603, "frame": "transitivo indireto", "transitivo": 0.066, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "com", "p": 0.189 }, { "prep": "de", "p": 0.071 }] }, "injetar": { "n": 603, "frame": "transitivo indireto", "transitivo": 0.017, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.163 }] }, "repetir": { "n": 602, "frame": "bitransitivo", "transitivo": 0.248, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.203 }] }, "mandar": { "n": 601, "frame": "bitransitivo", "transitivo": 0.255, "indireto": 0.01, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.103 }, { "prep": "para", "p": 0.063 }] }, "por": { "n": 601, "frame": "bitransitivo", "transitivo": 0.314, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.251 }, { "prep": "em", "p": 0.236 }, { "prep": "de", "p": 0.08 }] }, "calcular": { "n": 598, "frame": "transitivo direto", "transitivo": 0.119, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.065 }] }, "citar": { "n": 596, "frame": "transitivo direto", "transitivo": 0.24, "indireto": 0, "predicativo": 0.017, "regencias": [{ "prep": "em", "p": 0.069 }] }, "pretender": { "n": 591, "frame": "intransitivo", "transitivo": 0.037, "indireto": 0, "predicativo": 0, "regencias": [] }, "acusar": { "n": 590, "frame": "transitivo direto", "transitivo": 0.151, "indireto": 7e-3, "predicativo": 5e-3, "regencias": [{ "prep": "de", "p": 0.081 }] }, "estimar": { "n": 588, "frame": "intransitivo", "transitivo": 0.077, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.088 }] }, "impedir": { "n": 587, "frame": "transitivo direto", "transitivo": 0.232, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.066 }] }, "tender": { "n": 587, "frame": "intransitivo", "transitivo": 0, "indireto": 0, "predicativo": 0.043, "regencias": [] }, "faltar": { "n": 586, "frame": "bitransitivo", "transitivo": 0.128, "indireto": 0.017, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.109 }] }, "funcionar": { "n": 584, "frame": "intransitivo", "transitivo": 7e-3, "indireto": 0, "predicativo": 0.017, "regencias": [] }, "retornar": { "n": 584, "frame": "transitivo indireto", "transitivo": 7e-3, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.151 }] }, "provocar": { "n": 581, "frame": "transitivo direto", "transitivo": 0.234, "indireto": 7e-3, "predicativo": 0, "regencias": [{ "prep": "por", "p": 0.072 }] }, "recuperar": { "n": 578, "frame": "transitivo direto", "transitivo": 0.163, "indireto": 0, "predicativo": 0, "regencias": [] }, "aproveitar": { "n": 571, "frame": "bitransitivo", "transitivo": 0.233, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.133 }] }, "encaminhar": { "n": 568, "frame": "transitivo indireto", "transitivo": 0.067, "indireto": 0.028, "predicativo": 0, "regencias": [{ "prep": "para", "p": 0.136 }, { "prep": "a", "p": 0.118 }] }, "submeter": { "n": 566, "frame": "transitivo indireto", "transitivo": 0.069, "indireto": 0, "predicativo": 7e-3, "regencias": [{ "prep": "a", "p": 0.189 }] }, "tocar": { "n": 560, "frame": "transitivo direto", "transitivo": 0.179, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.152 }, { "prep": "a", "p": 0.061 }] }, "trocar": { "n": 559, "frame": "bitransitivo", "transitivo": 0.247, "indireto": 0.021, "predicativo": 0, "regencias": [{ "prep": "por", "p": 0.081 }, { "prep": "de", "p": 0.073 }] }, "dirigir": { "n": 535, "frame": "bitransitivo", "transitivo": 0.163, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.181 }, { "prep": "para", "p": 0.067 }, { "prep": "por", "p": 0.065 }] }, "atribuir": { "n": 534, "frame": "transitivo indireto", "transitivo": 0.172, "indireto": 0.049, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.266 }] }, "invadir": { "n": 527, "frame": "transitivo direto", "transitivo": 0.184, "indireto": 0, "predicativo": 0, "regencias": [] }, "transportar": { "n": 526, "frame": "transitivo direto", "transitivo": 0.127, "indireto": 0, "predicativo": 0, "regencias": [] }, "classificar": { "n": 525, "frame": "transitivo direto", "transitivo": 0.112, "indireto": 0, "predicativo": 0.061, "regencias": [{ "prep": "em", "p": 0.086 }] }, "melhorar": { "n": 525, "frame": "transitivo direto", "transitivo": 0.192, "indireto": 0, "predicativo": 0, "regencias": [] }, "medir": { "n": 522, "frame": "transitivo direto", "transitivo": 0.136, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.086 }] }, "assinar": { "n": 519, "frame": "transitivo direto", "transitivo": 0.185, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "por", "p": 0.094 }] }, "cortar": { "n": 519, "frame": "transitivo direto", "transitivo": 0.264, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.069 }, { "prep": "em", "p": 0.06 }] }, "testar": { "n": 519, "frame": "transitivo direto", "transitivo": 0.15, "indireto": 0, "predicativo": 8e-3, "regencias": [{ "prep": "em", "p": 0.108 }] }, "exigir": { "n": 518, "frame": "bitransitivo", "transitivo": 0.232, "indireto": 8e-3, "predicativo": 0, "regencias": [{ "prep": "de", "p": 0.06 }, { "prep": "a", "p": 0.06 }] }, "transformar": { "n": 513, "frame": "transitivo indireto", "transitivo": 0.183, "indireto": 0.023, "predicativo": 8e-3, "regencias": [{ "prep": "em", "p": 0.244 }] }, "completar": { "n": 512, "frame": "transitivo direto", "transitivo": 0.25, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.082 }] }, "controlar": { "n": 512, "frame": "transitivo direto", "transitivo": 0.141, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "por", "p": 0.121 }] }, "encerrar": { "n": 511, "frame": "transitivo direto", "transitivo": 0.186, "indireto": 0, "predicativo": 0, "regencias": [] }, "investigar": { "n": 498, "frame": "transitivo direto", "transitivo": 0.171, "indireto": 0, "predicativo": 0, "regencias": [] }, "interromper": { "n": 496, "frame": "bitransitivo", "transitivo": 0.194, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.141 }] }, "operar": { "n": 486, "frame": "transitivo indireto", "transitivo": 0.07, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.165 }] }, "superar": { "n": 486, "frame": "transitivo direto", "transitivo": 0.237, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.082 }] }, "distribuir": { "n": 483, "frame": "bitransitivo", "transitivo": 0.159, "indireto": 0.017, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.128 }] }, "negociar": { "n": 483, "frame": "transitivo direto", "transitivo": 0.137, "indireto": 0, "predicativo": 0, "regencias": [] }, "negar": { "n": 482, "frame": "transitivo direto", "transitivo": 0.193, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.098 }] }, "contribuir": { "n": 479, "frame": "transitivo indireto", "transitivo": 0.042, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "para", "p": 0.182 }] }, "apoiar": { "n": 475, "frame": "transitivo direto", "transitivo": 0.255, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.069 }] }, "significar": { "n": 473, "frame": "transitivo direto", "transitivo": 0.19, "indireto": 0, "predicativo": 8e-3, "regencias": [] }, "liberar": { "n": 462, "frame": "transitivo direto", "transitivo": 0.141, "indireto": 0, "predicativo": 0, "regencias": [] }, "limitar": { "n": 460, "frame": "bitransitivo", "transitivo": 0.117, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.12 }, { "prep": "por", "p": 0.1 }] }, "alterar": { "n": 459, "frame": "transitivo direto", "transitivo": 0.231, "indireto": 0, "predicativo": 0, "regencias": [] }, "atravessar": { "n": 459, "frame": "bitransitivo", "transitivo": 0.307, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.163 }] }, "condenar": { "n": 459, "frame": "transitivo direto", "transitivo": 0.126, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.092 }, { "prep": "por", "p": 0.078 }] }, "fugir": { "n": 459, "frame": "transitivo indireto", "transitivo": 0.052, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "de", "p": 0.166 }, { "prep": "a", "p": 0.157 }] }, "viajar": { "n": 459, "frame": "intransitivo", "transitivo": 7e-3, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.089 }, { "prep": "para", "p": 0.081 }] }, "visar": { "n": 458, "frame": "transitivo direto", "transitivo": 0.114, "indireto": 0, "predicativo": 0, "regencias": [] }, "aproximar": { "n": 454, "frame": "transitivo indireto", "transitivo": 0.139, "indireto": 0, "predicativo": 0.011, "regencias": [{ "prep": "de", "p": 0.198 }] }, "elevar": { "n": 454, "frame": "transitivo direto", "transitivo": 0.203, "indireto": 0, "predicativo": 0, "regencias": [] }, "exercer": { "n": 453, "frame": "transitivo direto", "transitivo": 0.227, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.075 }] }, "visitar": { "n": 453, "frame": "transitivo direto", "transitivo": 0.285, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.075 }] }, "remover": { "n": 449, "frame": "transitivo direto", "transitivo": 0.102, "indireto": 0, "predicativo": 0, "regencias": [] }, "morar": { "n": 446, "frame": "intransitivo", "transitivo": 0.025, "indireto": 0, "predicativo": 0, "regencias": [] }, "influenciar": { "n": 445, "frame": "transitivo direto", "transitivo": 0.126, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.088 }, { "prep": "por", "p": 0.081 }] }, "recomendar": { "n": 444, "frame": "transitivo direto", "transitivo": 0.207, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.072 }] }, "amar": { "n": 443, "frame": "bitransitivo", "transitivo": 0.23, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.237 }] }, "casar": { "n": 443, "frame": "transitivo indireto", "transitivo": 0.088, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "com", "p": 0.312 }, { "prep": "a", "p": 0.07 }] }, "assistir": { "n": 442, "frame": "transitivo indireto", "transitivo": 0.104, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.324 }] }, "esquecer": { "n": 442, "frame": "bitransitivo", "transitivo": 0.29, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.17 }, { "prep": "de", "p": 0.063 }] }, "instalar": { "n": 441, "frame": "intransitivo", "transitivo": 0.086, "indireto": 0, "predicativo": 0, "regencias": [] }, "cobrir": { "n": 434, "frame": "transitivo direto", "transitivo": 0.205, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.069 }, { "prep": "de", "p": 0.067 }] }, "compreender": { "n": 434, "frame": "bitransitivo", "transitivo": 0.253, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.221 }] }, "fossar": { "n": 433, "frame": "bitransitivo", "transitivo": 0.321, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.249 }, { "prep": "de", "p": 0.083 }] }, "situar": { "n": 430, "frame": "intransitivo", "transitivo": 0.023, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.102 }] }, "adquirir": { "n": 428, "frame": "transitivo direto", "transitivo": 0.187, "indireto": 0, "predicativo": 0, "regencias": [] }, "cobrar": { "n": 425, "frame": "bitransitivo", "transitivo": 0.195, "indireto": 0.014, "predicativo": 0, "regencias": [] }, "cantar": { "n": 424, "frame": "transitivo direto", "transitivo": 0.224, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.106 }, { "prep": "a", "p": 0.083 }] }, "exibir": { "n": 421, "frame": "transitivo direto", "transitivo": 0.166, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.121 }] }, "consistir": { "n": 419, "frame": "transitivo indireto", "transitivo": 0.01, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.258 }] }, "descer": { "n": 415, "frame": "transitivo indireto", "transitivo": 0.128, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.246 }, { "prep": "de", "p": 0.108 }] }, "imaginar": { "n": 411, "frame": "transitivo direto", "transitivo": 0.333, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.09 }] }, "conduzir": { "n": 410, "frame": "transitivo direto", "transitivo": 0.132, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.083 }] }, "eleger": { "n": 406, "frame": "transitivo direto", "transitivo": 0.128, "indireto": 0, "predicativo": 0.03, "regencias": [] }, "admitir": { "n": 402, "frame": "transitivo direto", "transitivo": 0.112, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.075 }, { "prep": "a", "p": 0.067 }] }, "empregar": { "n": 402, "frame": "transitivo indireto", "transitivo": 0.122, "indireto": 0, "predicativo": 0.01, "regencias": [{ "prep": "em", "p": 0.201 }] }, "pôr": { "n": 402, "frame": "bitransitivo", "transitivo": 0.271, "indireto": 0.015, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.184 }, { "prep": "a", "p": 0.112 }] }, "comentar": { "n": 400, "frame": "transitivo direto", "transitivo": 0.168, "indireto": 0, "predicativo": 0, "regencias": [] }, "meter": { "n": 397, "frame": "bitransitivo", "transitivo": 0.282, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "em", "p": 0.332 }, { "prep": "a", "p": 0.222 }] }, "preferir": { "n": 397, "frame": "bitransitivo", "transitivo": 0.174, "indireto": 0, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.159 }] }, "prestar": { "n": 396, "frame": "bitransitivo", "transitivo": 0.222, "indireto": 0.051, "predicativo": 0, "regencias": [{ "prep": "a", "p": 0.096 }] } }, VALENCIAS_CORPUS_2);

  // engine/src/valencia.js
  var FRAMES_VERBAIS = Object.freeze(["intransitivo", "transitivo direto", "transitivo indireto", "bitransitivo", "ligacao"]);

  // engine/src/kb-conceitos.js
  var VAZIAS7 = new Set("a o as os um uma uns umas de do da dos das em no na nos nas por pelo pela pelos pelas para com sem que se não mais muito já ainda só e ou mas como quando onde ele ela eles elas lhe seu sua seus suas isso isto aquilo esse essa este esta aquele aquela me te nos vos ser estar ter haver ir fazer dizer".split(" "));

  // engine/src/catalogos/bibliotecas.js
  var FUNCOES_NARRATIVAS = Object.freeze(["apresentar", "complicar", "revelar", "decidir", "aproximar", "afastar", "resolver", "preparar"]);
  var P4 = (tipo = "personagem") => ({ tipo });
  var SITUACOES = Object.freeze([
    { id: "pedido-de-socorro", parametros: { a: P4(), b: P4() }, precondicoes: [["ferido", "b"], ["vivo", "a"], ["relacao", "b", "a", "confianca", ">=", 1]], efeitos: [["objetivo", "a", "cuidar"], ["relacao", "b", "a", "gratidao", 2]], funcao: "aproximar" },
    { id: "encontro-com-o-inimigo", parametros: { a: P4(), b: P4() }, precondicoes: [["papel", "b", "antagonista"], ["vivo", "a"], ["vivo", "b"]], efeitos: [["relacao", "a", "b", "medo", 1], ["tensao", "+", 0.2]], funcao: "complicar" },
    { id: "segredo-descoberto", parametros: { a: P4(), b: P4() }, precondicoes: [["segredo", "b"], ["vivo", "a"], ["relacao", "a", "b", "confianca", ">=", 2]], efeitos: [["revela", "b"], ["relacao", "a", "b", "confianca", -3]], funcao: "revelar" },
    { id: "licao-do-mentor", parametros: { a: P4(), m: P4() }, precondicoes: [["papel", "m", "mentor"], ["papel", "a", "protagonista"], ["vivo", "m"]], efeitos: [["competencia", "a", 1], ["relacao", "a", "m", "confianca", 1]], funcao: "preparar" },
    { id: "despedida", parametros: { a: P4(), b: P4() }, precondicoes: [["relacao", "a", "b", "afeto", ">=", 3], ["vivo", "a"], ["vivo", "b"]], efeitos: [["distancia", "a", "b"], ["relacao", "a", "b", "afeto", 1]], funcao: "afastar" },
    { id: "chegada-de-estranho", parametros: { e: P4() }, precondicoes: [["papel", "e", "figurante"], ["vivo", "e"]], efeitos: [["apresenta", "e"]], funcao: "apresentar" },
    { id: "reconciliacao", parametros: { a: P4(), b: P4() }, precondicoes: [["relacao", "a", "b", "confianca", "<=", -2], ["vivo", "a"], ["vivo", "b"]], efeitos: [["relacao", "a", "b", "confianca", 3]], funcao: "resolver" }
  ]);
  var CONFLITOS2 = Object.freeze([
    { id: "objetivos-incompativeis", parametros: { a: P4(), b: P4() }, precondicoes: [["objetivo", "a", "proteger"], ["objetivo", "b", "violencia"], ["vivo", "a"], ["vivo", "b"]], efeitos: [["conflito", "a", "b", "externo"], ["relacao", "a", "b", "hostilidade", 2]], funcao: "complicar" },
    { id: "rivalidade", parametros: { a: P4(), b: P4() }, precondicoes: [["papel", "a", "protagonista"], ["papel", "b", "rival"], ["vivo", "b"]], efeitos: [["conflito", "a", "b", "externo"], ["relacao", "a", "b", "inveja", 1]], funcao: "complicar" },
    { id: "traicao-de-aliado", parametros: { a: P4(), b: P4() }, precondicoes: [["papel", "b", "aliado"], ["relacao", "a", "b", "confianca", ">=", 3], ["segredo", "b"]], efeitos: [["conflito", "a", "b", "externo"], ["relacao", "a", "b", "confianca", -5]], funcao: "revelar" },
    { id: "medo-contra-dever", parametros: { a: P4(), x: P4() }, precondicoes: [["relacao", "a", "x", "medo", ">=", 2], ["objetivo", "a", "proteger"]], efeitos: [["conflito", "a", "a", "interno"]], funcao: "decidir" },
    { id: "contra-o-mundo", parametros: { a: P4() }, precondicoes: [["ferido", "a"], ["objetivo", "a", "viagem"]], efeitos: [["conflito", "a", null, "mundo"], ["tensao", "+", 0.15]], funcao: "complicar" }
  ]);
  var DILEMAS2 = Object.freeze([
    { id: "lealdade-ou-verdade", parametros: { a: P4(), b: P4(), c: P4() }, precondicoes: [["segredo", "b"], ["relacao", "a", "b", "afeto", ">=", 2], ["relacao", "a", "c", "confianca", ">=", 2], ["diferente", "b", "c"]], opcoes: [{ escolha: "proteger b", efeitos: [["relacao", "a", "c", "confianca", -2]] }, { escolha: "contar a c", efeitos: [["revela", "b"], ["relacao", "a", "b", "afeto", -3]] }], funcao: "decidir" },
    { id: "salvar-um-ou-outro", parametros: { a: P4(), b: P4(), c: P4() }, precondicoes: [["ferido", "b"], ["ferido", "c"], ["vivo", "a"], ["diferente", "b", "c"]], opcoes: [{ escolha: "salvar b", efeitos: [["cura", "b"], ["relacao", "c", "a", "ressentimento", 2]] }, { escolha: "salvar c", efeitos: [["cura", "c"], ["relacao", "b", "a", "ressentimento", 2]] }], funcao: "decidir" },
    { id: "vinganca-ou-perdao", parametros: { a: P4(), x: P4() }, precondicoes: [["relacao", "a", "x", "confianca", "<=", -3], ["vivo", "x"]], opcoes: [{ escolha: "vingar-se", efeitos: [["conflito", "a", "x", "externo"]] }, { escolha: "perdoar", efeitos: [["relacao", "a", "x", "confianca", 3]] }], funcao: "decidir" },
    { id: "dever-ou-desejo", parametros: { a: P4(), m: P4(), b: P4() }, precondicoes: [["papel", "m", "mentor"], ["relacao", "a", "b", "afeto", ">=", 3], ["objetivo", "a", "dever"]], opcoes: [{ escolha: "cumprir o dever", efeitos: [["relacao", "a", "b", "afeto", -1]] }, { escolha: "seguir o desejo", efeitos: [["relacao", "a", "m", "confianca", -2]] }], funcao: "decidir" }
  ]);
  var BIBLIOTECAS = Object.freeze({ situacoes: SITUACOES, conflitos: CONFLITOS2, dilemas: DILEMAS2 });

  // engine/src/conceitos-novos.js
  var TIPOS_TECNICA = Object.freeze(["ataque", "defesa", "percepcao", "cura", "movimento"]);

  // engine/src/subtexto.js
  var ESTRATEGIAS_SUBTEXTO = Object.freeze(["direta", "evasiva", "ironia", "admissao"]);

  // engine/src/escala-semantica.js
  var ELENCO_ESCALA = Object.freeze({ G: { id: "G", nome: "Gojo", vivo: true, papel: "protagonista" }, A: { id: "A", nome: "Shoko", vivo: true, papel: "aliado" }, X: { id: "X", nome: "Toji", vivo: true, papel: "antagonista" } });

  // engine/src/dramaturgia.js
  var FASES_ARCO2 = Object.freeze(["apresentacao", "complicacao", "ponto-medio", "agravamento", "crise", "climax"]);
  var PESOS_DESFECHO = Object.freeze({
    apresentacao: { sim: 0.45, simMas: 0.35, nao: 0.15, naoEPior: 0.05 },
    complicacao: { sim: 0.25, simMas: 0.35, nao: 0.25, naoEPior: 0.15 },
    "ponto-medio": { sim: 0.3, simMas: 0.3, nao: 0.2, naoEPior: 0.2 },
    agravamento: { sim: 0.1, simMas: 0.2, nao: 0.35, naoEPior: 0.35 },
    crise: { sim: 0, simMas: 0.1, nao: 0.3, naoEPior: 0.6 },
    climax: { sim: 0.6, simMas: 0, nao: 0, naoEPior: 0.4 }
  });
  var CRENCAS_POR_TRACO = Object.freeze({
    debochado: ["se eu não levar nada a sério, nada me fere", "levar a sério quem importa é o que protege"],
    protetor: ["preciso dar conta de todos sozinho", "deixar que os outros ajudem também é proteger"],
    severo: ["afeto amolece e quem amolece perde", "a firmeza que não escuta só ensina medo"],
    orgulhoso: ["pedir ajuda é admitir que não valho nada", "quem pede ajuda continua inteiro"],
    ambicioso: ["só vou valer alguma coisa no topo", "o que eu valho não está no lugar onde chego"],
    desconfiado: ["quem se aproxima quer alguma coisa de mim", "confiar é um risco que vale correr com alguns"],
    impulsivo: ["quem pensa demais perde a chance", "esperar também é agir"],
    leal: ["ser leal é obedecer sem perguntar", "às vezes a lealdade exige dizer não"],
    timido: ["se eu aparecer, vão ver que não sou suficiente", "ser visto não me diminui"],
    cinico: ["ninguém faz nada de graça", "algumas pessoas fazem, e eu posso ser uma delas"],
    frio: ["sentir é uma fraqueza que os outros usam", "o que eu sinto também é força"],
    rebelde: ["toda regra existe para me prender", "algumas regras protegem quem eu amo"],
    curioso: ["saber tudo me deixa a salvo", "há coisas que só se entende vivendo, não sabendo"],
    justo: ["a regra vale mais que a pessoa", "a justiça que esquece a pessoa vira crueldade"]
  });
  var VIRADAS = Object.freeze(["incidente", "naoRetorno", "pontoMedio", "reversao", "reconhecimento", "crise", "climax"]);

  // engine/src/centering.js
  var TRANSICOES_CENTERING = Object.freeze(["continuar", "reter", "mudanca-suave", "mudanca-brusca"]);

  // engine/src/arvore.js
  var REGENCIA = Object.freeze({ gostar: "de", precisar: "de", lembrar: "de", desconfiar: "de", obedecer: "a", assistir: "a", resistir: "a", pertencer: "a", chegar: "a", pensar: "em", confiar: "em", insistir: "em", acreditar: "em", ver: null, abrir: null, encontrar: null });

  // engine/src/sentidos.js
  var SENTIDOS2 = Object.freeze({
    banco: [
      { id: "banco#assento", classe: "objeto", padrao: true, pistas: ["sentar", "praça", "madeira", "jardim", "parque", "encosto", "descansar"] },
      { id: "banco#instituicao", classe: "instituicao", pistas: ["dinheiro", "conta", "empréstimo", "gerente", "cofre", "depositar", "juros", "agência", "sacar"] },
      { id: "banco#areia", classe: "lugar", pistas: ["areia", "maré", "encalhar", "navio", "barco", "raso", "recife"] }
    ],
    manga: [
      { id: "manga#fruta", classe: "alimento", padrao: true, pistas: ["comer", "madura", "doce", "suco", "árvore", "mangueira", "casca", "feira", "polpa"] },
      { id: "manga#roupa", classe: "vestuario", pistas: ["camisa", "blusa", "casaco", "braço", "dobrar", "arregaçar", "punho", "costura", "vestido"] }
    ],
    pena: [
      { id: "pena#pluma", classe: "objeto", pistas: ["pássaro", "ave", "asa", "travesseiro", "leve", "tinteiro", "escrever"] },
      { id: "pena#punicao", classe: "abstrato", pistas: ["juiz", "crime", "condenar", "prisão", "cumprir", "sentença", "anos"] },
      { id: "pena#do", classe: "emocao", padrao: true, pistas: ["sentir", "coitado", "triste", "chorar", "lástima", "compaixão"] }
    ],
    vela: [
      { id: "vela#cera", classe: "objeto", padrao: true, pistas: ["acender", "chama", "cera", "apagar", "pavio", "escuro", "castiçal"] },
      { id: "vela#barco", classe: "objeto", pistas: ["vento", "mastro", "barco", "navegar", "içar", "pano", "velejar"] }
    ]
  });

  // engine/src/pcfg.js
  var LUGARES = Object.freeze(["SUJ", "V", "OBJ", "ADJ", "ADV", "LOC", "TEMPO"]);

  // engine/src/perfis-estilo.js
  var PERFIS_ESTILO = Object.freeze({
    aventura: { frase: { media: 11, desvio: 4 }, dialogo: 0.35, descricao: 0.15, acao: 0.5, fraseParagrafo: 3 },
    contemplativo: { frase: { media: 22, desvio: 8 }, dialogo: 0.1, descricao: 0.5, acao: 0.4, fraseParagrafo: 6 },
    misterio: { frase: { media: 15, desvio: 6 }, dialogo: 0.3, descricao: 0.3, acao: 0.4, fraseParagrafo: 4 },
    romance: { frase: { media: 17, desvio: 6 }, dialogo: 0.4, descricao: 0.25, acao: 0.35, fraseParagrafo: 4 }
  });

  // engine/src/perfil-linguistico.js
  var B0 = "(?<!\\p{L})";
  var B1 = "(?!\\p{L})";
  var re = (x) => new RegExp(x, "giu");
  var PADRAO2 = [[re(`${B0}pra${B1}`), "para"], [re(`${B0}pro${B1}`), "para o"], [re(`${B0}tá${B1}`), "está"], [re(`${B0}tô${B1}`), "estou"], [re(`,?\\s*${B0}né${B1}`), ""], [re(`${B0}hm+[.,]?\\s*`), ""]];

  // engine/src/verificadores.js
  var W = (t2) => t2.match(/[\p{L}-]+/gu) || [];
  var ARTIGOS = { o: ["m", "sg"], a: ["f", "sg"], os: ["m", "pl"], as: ["f", "pl"], um: ["m", "sg"], uma: ["f", "sg"], uns: ["m", "pl"], umas: ["f", "pl"] };
  var ehPlural = (w) => /s$/.test(w) && !/(ês|ás|ós|us|is|lápis|vírus|ônibus|tênis|pires)$/.test(w);
  var genAdj = (w) => /(a|as)$/.test(w) ? "f" : /(o|os)$/.test(w) ? "m" : null;
  var pessoaDe = (w) => {
    const l = lematizar(w.toLowerCase());
    return l && l.pessoa != null ? l.pessoa : null;
  };
  function verificarConcordancia(frase) {
    const w = W(frase).map((x) => x.toLowerCase());
    const out = [];
    for (let i = 0; i < w.length; i++) {
      const art = ARTIGOS[w[i]];
      if (!art || i + 1 >= w.length) continue;
      const [g, n] = art;
      const nome = w[i + 1];
      if (w[i] === "a" && nome === "gente") {
        const v2 = w.slice(i + 2).find((x) => pessoaDe(x) != null);
        if (v2 && pessoaDe(v2) === 5) out.push({ codigo: "CONC-VERBO", evidencia: `a gente ${v2}`, correcao: "verbo no singular" });
        continue;
      }
      if (n === "pl" && !ehPlural(nome)) out.push({ codigo: "CONC-SN-NUMERO", evidencia: `${w[i]} ${nome}` });
      if (n === "sg" && ehPlural(nome) && !/ês$/.test(nome)) out.push({ codigo: "CONC-SN-NUMERO", evidencia: `${w[i]} ${nome}` });
      for (let j = i + 2; j < Math.min(w.length, i + 4); j++) {
        const a = w[j];
        if (pessoaDe(a) != null || ARTIGOS[a] || /^(de|do|da|que|e|em|no|na)$/.test(a)) break;
        const ga = genAdj(a);
        if (ga && ga !== g && !/(ista|ense|nte|z|l|r)$/.test(a)) out.push({ codigo: "CONC-SN-GENERO", evidencia: `${w[i]} ${nome} ${a}` });
        if (ga && n === "pl" !== ehPlural(a)) out.push({ codigo: "CONC-SN-NUMERO", evidencia: `${nome} ${a}` });
      }
      if (i === 0 || /^[.!?]$/.test(w[i - 1] || "")) {
        const v2 = w.slice(i + 2).find((x) => pessoaDe(x) != null);
        const p = v2 && pessoaDe(v2);
        if (p === 2 && n === "pl") out.push({ codigo: "CONC-VERBO", evidencia: `${w[i]} ${nome} … ${v2}`, correcao: "verbo no plural" });
        if (p === 5 && n === "sg" && !/^(gente)$/.test(nome)) out.push({ codigo: "CONC-VERBO", evidencia: `${w[i]} ${nome} … ${v2}`, correcao: "verbo no singular" });
      }
    }
    const m = /^(eles|elas)\s+(\p{L}+)/iu.exec(frase);
    if (m && pessoaDe(m[2]) === 2) out.push({ codigo: "CONC-VERBO", evidencia: m[0], correcao: "verbo no plural" });
    return out;
  }
  function verificarRegencia(frase) {
    const w = W(frase).map((x) => x.toLowerCase());
    const out = [];
    for (let i = 0; i + 1 < w.length; i++) {
      const l = lematizar(w[i]);
      const lema = l?.lema;
      const prep = lema && REGENCIA[lema];
      if (!prep || l.pessoa == null) continue;
      if (ARTIGOS[w[i + 1]] && !["um", "uma", "uns", "umas"].includes(w[i + 1]) || /^(este|esta|isso|aquilo)$/.test(w[i + 1])) out.push({ codigo: "REG-SEM-PREPOSICAO", evidencia: `${w[i]} ${w[i + 1]}`, correcao: `${lema} ${prep}` });
    }
    return out;
  }
  var VERBO_A = /^(ir|chegar|voltar|obedecer|assistir|referir|pertencer|resistir|dirigir|entregar)$/;
  function verificarCrase(frase) {
    const w = W(frase);
    const out = [];
    for (let i = 0; i + 1 < w.length; i++) {
      const a = w[i].toLowerCase(), b = w[i + 1].toLowerCase();
      if (a === "à" || a === "às") {
        if (/(ar|er|ir)$/.test(b) && (lematizar(b)?.lema === b || !lematizar(b) && b.length > 4)) out.push({ codigo: "CRASE-INFINITIVO", evidencia: `${a} ${b}` });
        else if (/^(ele|ela|você|esta|essa|isso|mim|ti|cada|qualquer)$/.test(b)) out.push({ codigo: "CRASE-PRONOME", evidencia: `${a} ${b}` });
        else if (/o$/.test(b) || /^(pé|cavalo|mar|sol)$/.test(b)) out.push({ codigo: "CRASE-MASCULINO", evidencia: `${a} ${b}` });
      }
      if (a === "a" && i > 0) {
        const ant = w[i - 1].toLowerCase();
        const l = /^(foi|foram|fui|fomos|vai|vão|vou|ia|iam|vamos)$/.test(ant) ? { lema: "ir" } : lematizar(ant);
        if (l && VERBO_A.test(l.lema) && /a$/.test(b) && !/^(casa|terra|cavalo)$/.test(b) && b.length > 2 && lematizar(b)?.pessoa == null) out.push({ codigo: "CRASE-FALTANDO", evidencia: `${w[i - 1]} a ${b}`, correcao: `${w[i - 1]} à ${b}` });
      }
    }
    return out;
  }
  var ATONOS = /^(me|te|se|lhe|lhes|nos|vos)$/i;
  var ATRATORES = /^(não|nunca|jamais|ninguém|nada|que|quem|já|também|sempre|só)$/i;
  function verificarColocacao(frase) {
    const out = [];
    const w = W(frase);
    if (w.length > 1 && ATONOS.test(w[0]) && /^\p{Lu}/u.test(w[0])) out.push({ codigo: "COLOC-INICIO", evidencia: `${w[0]} ${w[1]}`, correcao: `${w[1].charAt(0).toUpperCase() + w[1].slice(1)}-${w[0].toLowerCase()}` });
    for (let i = 0; i + 1 < w.length; i++) if (ATRATORES.test(w[i]) && /-(me|te|se|lhe|lhes|nos|vos|o|a|os|as)$/i.test(w[i + 1])) {
      const [v2, p] = w[i + 1].split("-");
      out.push({ codigo: "COLOC-ATRATOR", evidencia: `${w[i]} ${w[i + 1]}`, correcao: `${w[i]} ${p} ${v2}` });
    }
    return out;
  }
  var VERIFICADORES = Object.freeze({ concordancia: verificarConcordancia, regencia: verificarRegencia, crase: verificarCrase, colocacao: verificarColocacao });

  // engine/src/revisao-discursiva.js
  var VAZIAS8 = new Set("o a os as um uma uns umas de do da dos das em no na nos nas e que se com por para ao à como mas não mais já ele ela eles elas lhe era foi tinha estava".split(" "));

  // engine/src/diversidade-niveis.js
  var JANELAS_NIVEL = Object.freeze({ acao: 6, cena: 4, conflito: 3, arco: 3 });

  // engine/src/ablacao.js
  var soma2 = (o) => Object.values(o || {}).reduce((a, b) => a + b, 0);
  var SUBSISTEMAS = Object.freeze([
    { flag: "semRevisao", nome: "revisão de capítulo", medida: "edições da revisão", mede: (o) => soma2(o.critica?.revisao?.edicoes), espera: "zera" },
    { flag: "semNucleo", nome: "núcleo de eventos", medida: "eventos no núcleo", mede: (o) => o.nucleo?.eventos ?? 0, espera: "cai" },
    { flag: "semRelogio", nome: "relógio do mundo", medida: "dias passados", mede: (o) => o.continuidade?.relogio?.dia ?? 0, espera: "cai" },
    { flag: "semRede", nome: "rede de perguntas", medida: "tamanho da rede exportada", mede: (o) => JSON.stringify(o.rede || {}).length, espera: "cai" },
    { flag: "semMetas", nome: "metas", medida: "tamanho das metas exportadas", mede: (o) => JSON.stringify(o.metas || {}).length, espera: "cai" },
    { flag: "semLinguagem", nome: "camada linguística", medida: "palavras da obra", mede: (o) => o.palavras, espera: "muda" },
    { flag: "semNarrativa", nome: "inteligência narrativa", medida: "eventos no núcleo", mede: (o) => o.nucleo?.eventos ?? 0, espera: "muda" },
    { flag: "semAgentes", nome: "agentes fora de cena", medida: "tamanho das metas exportadas", mede: (o) => JSON.stringify(o.metas || {}).length, espera: "muda" },
    { flag: "semCritica", nome: "críticos", medida: "edições da revisão", mede: (o) => soma2(o.critica?.revisao?.edicoes), espera: "zera" }
  ]);
  var SUBSISTEMAS_JANELA = Object.freeze([
    { flag: "semSaturacao", nome: "memória de saturação", medida: "frases recusadas por saturação", mede: (o) => o.continuidade?.saturacao?.recusadas ?? 0, espera: "zera" },
    { flag: "semMentiras", nome: "mentiras", medida: "mentiras contadas", mede: (o) => (o.continuidade?.mentiras || []).length, espera: "zera" },
    { flag: "semDiversidade", nome: "diversidade semântica", medida: "frases barradas por repetição de sentido", mede: (o) => o.linguagem?.diversidade?.barradas ?? 0, espera: "zera" }
  ]);

  // engine/src/tipos.js
  var ESQUEMAS = Object.freeze({
    WorldState: { instante: "object", personagens: "array", pendencias: "any", eventos: "number|array" },
    WorldSnapshot: { entidades: "number", porClasse: "object", eventos: "number" },
    NarrativeEvent: { id: "string", tipo: "string", agente: "string|null", papeis: "object", instante: "object", precondicoes: "array", efeitos: "array", causas: "array", testemunhas: "array" },
    EventDelta: { tipo: "string", sujeito: "any?", objeto: "any?", valor: "any?" },
    SemanticFrame: { lema: "string", tempoDoModelo: "string", constituintes: "array" },
    Proposition: { predicado: "string", argumentos: "object|array", polaridade: "boolean", modalidade: "string" },
    AgentState: { id: "string", nome: "string", papel: "string", tracos: "object", necessidades: "object", objetivos: "array" },
    AgentBelief: { fato: "any", confianca: "number?" },
    AgentGoal: { id: "string", estado: "string", dono: "string", descricao: "string", tipo: "string", prioridade: "number" },
    ActionPlan: { plano: "array", custo: "number", expansoes: "number" },
    NarrativePlan: { planos: "any", metodos: "any", replanejamentos: "any" },
    ArcState: { id: "any", tipo: "string", fase: "string" },
    ScenePlan: { cap: "number", cena: "number", verbo: "string", evento: "string", quem: "string" },
    BeatPlan: { moldes: "array" },
    DiscoursePlan: { frases: "array", mudou: "boolean", coesaoAntes: "number", coesaoDepois: "number", focos: "array" },
    DialogueState: { compromissos: "any", obrigacoes: "any", perguntas: "any", historico: "array" },
    LinguisticCandidate: { texto: "string", tipo: "string", funcao: "string?" },
    ValidationResult: { ok: "boolean", erros: "array" },
    MemoryRecord: { ep: "object", R: "number", comp: "object" },
    MemoryQuery: { dono: "string", contexto: "object" },
    StoryCheckpoint: { formato: "string", versao: "any", meta: "object", hash: "string", dados: "object" }
  });
  var TIPOS_FORMAIS = Object.freeze(Object.keys(ESQUEMAS));

  // engine/src/contratos-mn.js
  var MODALIDADES = Object.freeze(["realizado", "tentado", "frustrado", "possivel", "obrigatorio", "proibido", "imaginado", "sonhado", "dito", "percebido", "desejado", "crido", "hipotetico", "negado"]);
  var NIVEIS_PLANO = Object.freeze(["obra", "volume", "arco", "capitulo", "cena", "agente"]);
  var DOMINIOS = Object.freeze(["Evento", "Estado", "Cena", "Plano", "Fato", "Capitulo", "Salvo"]);

  // engine/src/contagem.js
  var REGRA_CONTAGEM = Object.freeze({ corpo: "texto sem o título", palavra: "bloco separado por espaço com letra ou dígito", hifen: "não separa", numeral: "1 por bloco", travessaoSozinho: "não conta" });

  // engine/src/lote-duravel.js
  var ETAPAS_LOTE = Object.freeze(["arquivo-escrito", "arquivo-verificado", "inicio", "registros", "eventos", "manifesto"]);
  var ETAPAS_LOTE_GERADO = Object.freeze(["inicio", "registros", "eventos", "manifesto", "confirmado"]);

  // engine/src/autoridade.js
  var AUTORIDADE_CAMPOS = Object.freeze({
    posse: { autoridade: "nucleo", campo: "estadoInterno.posse", efeito: "dono", projecoes: ["mundo: inventário dos lugares", "agentes: fichas"], auditoria: "posse" },
    local: { autoridade: "nucleo", campo: "estadoInterno.lugarDe", efeito: "esta_em", projecoes: ["mundo: lugar da instância"], auditoria: "local" },
    fisico: { autoridade: "nucleo", campo: "estadoInterno.fisico", efeito: "estado", projecoes: ["agentes: corpo e ferimentos"], auditoria: "fisico" },
    relacao: { autoridade: "nucleo", campo: "estadoInterno.rel", efeito: "relacao", projecoes: ["agentes: afeto e confiança"], auditoria: "relacao" },
    saber: { autoridade: "nucleo", campo: "estadoInterno.saber", efeito: "sabe", projecoes: ["agentes: fichas (o que sabem)"], auditoria: "saber" },
    coisas: { autoridade: "nucleo", campo: "estadoInterno.estado", efeito: "estado", projecoes: ["mundo: aceso, aberto e atributos"], auditoria: "coisas" },
    energia: { autoridade: "nucleo", campo: "estadoInterno.estado", efeito: "tempo_corpo", projecoes: ["agentes: energia"], auditoria: "energia" },
    objetivos: { autoridade: "agentes", campo: "estadoInterno.objetivos", efeito: "objetivo", projecoes: ["narrativa: arcos e fios"], auditoria: null },
    organizacoes: { autoridade: "nucleo", campo: "estadoInterno.orgs", efeito: "org", projecoes: ["coletivos"], auditoria: null },
    plano: { autoridade: "roteiro", campo: "capitulo.roteiro", efeito: null, projecoes: [], auditoria: null, nota: "o roteiro propõe o que tentar; o resultado só existe quando o núcleo confirma o evento" }
  });
  var EFEITOS_MATERIAIS = Object.freeze(["dono", "esta_em", "fisico", "estado", "contido", "proprietario", "devolve", "tempo_corpo"]);

  // engine/src/epistemico.js
  var CATEGORIAS_EPISTEMICAS = Object.freeze(["fato", "relato", "crenca", "hipotese", "intencao", "previsao", "negacao"]);
  var OPERADOR_DA_CATEGORIA = Object.freeze({ fato: "saber", relato: "relatar", crenca: "rumor", hipotese: "supor", intencao: "pretender", previsao: "prever", negacao: "negar", mentira: "mentir" });

  // engine/src/temporal.js
  var TIPOS_ABSTRATOS = Object.freeze(/* @__PURE__ */ new Set(["objetivo", "escolher", "saber", "mudar_relacao", "aposta", "consequencia", "pressao", "decisao_coletiva", "resolver_cena", "iniciar_cena", "mudar_estado", "fundar_organizacao", "admitir_membro", "nomear_conselheiro", "agir_fora_de_cena", "viver_fora_de_cena", "relatar", "supor", "pretender", "prever", "negar", "mentir", "rumor", "desmentir", "evidencia_contraria", "interferir", "org", "tecnica_amaldicoada"]));
  var MODOS_RELATO = Object.freeze(["presente", "lembranca", "flashback", "sonho"]);

  // engine/src/memoria-niveis.js
  var NIVEIS_MEMORIA = Object.freeze(["trabalho", "ativa", "historica", "permanente"]);

  // engine/src/perspectivas.js
  var VISOES = Object.freeze(["mundo", "autor", "personagem", "narrador", "leitor"]);

  // engine/src/plano-hierarquico.js
  var MUDANCAS = Object.freeze(["descoberta", "resistência", "escolha", "consequência", "reação", "nova pergunta"]);
  var CAMINHOS = Object.freeze(["confronto direto", "aliança improvável", "investigação", "fuga e retorno", "sacrifício", "negociação"]);

  // engine/src/ficha-personagem.js
  var CAMPOS_FICHA_MN = Object.freeze({
    identidade: "objeto",
    personalidade: "tracos",
    temperamento: "tracos",
    valores: "tracos",
    necessidades: "tracos",
    desejos: "lista",
    objetivos: "lista",
    intencoes: "lista",
    crencas: "lista",
    conhecimento: "lista",
    memorias: "lista",
    traumas: "lista",
    medos: "lista",
    preferencias: "objeto",
    limitacoes: "lista",
    habilidades: "tracos",
    recursos: "tracos",
    relacionamentos: "objeto",
    reputacao: "tracos",
    segredos: "lista",
    estrategias: "lista",
    expectativas: "lista",
    conflitosInternos: "lista",
    autocontrole: "escala",
    experiencia: "tracos"
  });

  // engine/src/deliberacao-bdi.js
  var ACOES_SOCIAIS = Object.freeze(["mentir", "negociar", "recusar", "esperar", "confrontar"]);
  var MANEIRAS_PADRAO = Object.freeze({
    obter: [
      { maneira: "comprar {alvo}", tipo: "negociar", requisitos: [{ tipo: "recurso", recurso: "dinheiro", minimo: 5 }], ganho: { seguranca: 4 }, preco: { valor: 2, descricao: "o dinheiro" } },
      { maneira: "subornar o guarda de {alvo}", tipo: "negociar", premissa: "guarda_de_{alvo}_aceita_suborno", requisitos: [{ tipo: "recurso", recurso: "dinheiro", minimo: 2 }], ganho: { liberdade: 5 }, risco: { probabilidade: 0.2, perda: 4, descricao: "ser denunciado" }, preco: { valor: 1, descricao: "propina" } },
      { maneira: "pegar {alvo} pela passagem secreta", tipo: "mentir", premissa: "passagem_secreta_ate_{alvo}", ganho: { liberdade: 6 }, risco: { probabilidade: 0.3, perda: 3, descricao: "ser visto" } },
      { maneira: "exigir {alvo} à força", tipo: "confrontar", requisitos: [{ tipo: "vivo" }], ganho: { liberdade: 4 }, risco: { probabilidade: 0.7, perda: 8, descricao: "apanhar" } },
      { maneira: "esperar uma chance de ter {alvo}", tipo: "esperar", ganho: { seguranca: 1 }, preco: { valor: 0.5, descricao: "tempo" } }
    ]
  });

  // engine/src/proposicoes.js
  var LEXICO_VERBOS = Object.freeze({
    pegar: { inf: "pegar", pret: "pegou", part: "pego", fut: "vai pegar" },
    abrir: { inf: "abrir", pret: "abriu", part: "aberto", fut: "vai abrir" },
    atacar: { inf: "atacar", pret: "atacou", part: "atacado", fut: "vai atacar" },
    matar: { inf: "matar", pret: "matou", part: "morto", fut: "vai matar" },
    contar: { inf: "contar", pret: "contou", part: "contado", fut: "vai contar" },
    mover: { inf: "ir", pret: "foi", part: null, fut: "vai", prep: "a" },
    fugir: { inf: "fugir", pret: "fugiu", part: null, fut: "vai fugir", prep: "de" },
    dar: { inf: "dar", pret: "deu", part: "dado", fut: "vai dar" }
  });

  // engine/src/curvas-genero.js
  var F = (funcao, intensidade, tipo) => ({ funcao, intensidade, tipo });
  var SEQUENCIAS_GENERO = Object.freeze({
    misterio: [F("crime", 0.6, "incidente"), F("pergunta", 0.4, "curiosidade"), F("investigacao", 0.45, "descoberta"), F("pista", 0.5, "descoberta"), F("pista_falsa", 0.55, "reversao"), F("suspeito", 0.6, "suspense"), F("confronto_com_suspeito", 0.75, "conflito"), F("revelacao", 0.95, "climax"), F("reinterpretacao", 0.4, "consequencia")],
    aventura: [F("chamado", 0.4, "incidente"), F("partida", 0.45, "comprometimento"), F("obstaculo", 0.6, "conflito"), F("aliado", 0.4, "relacao"), F("perigo", 0.75, "conflito"), F("perda", 0.8, "reversao"), F("recuperacao", 0.45, "respiro"), F("climax_fisico", 1, "climax"), F("retorno", 0.3, "consequencia")],
    romance: [F("encontro", 0.4, "incidente"), F("atracao", 0.45, "relacao"), F("obstaculo_interno", 0.55, "conflito"), F("aproximacao", 0.5, "relacao"), F("ruptura", 0.8, "reversao"), F("saudade", 0.5, "respiro"), F("grande_gesto", 0.9, "climax"), F("uniao", 0.4, "consequencia")],
    terror: [F("normalidade", 0.2, "estabelecimento"), F("sinal", 0.45, "suspense"), F("negacao", 0.4, "suspense"), F("ameaca", 0.65, "conflito"), F("isolamento", 0.7, "suspense"), F("perseguicao", 0.9, "conflito"), F("confronto", 1, "climax"), F("sobrevivencia", 0.5, "consequencia")]
  });

  // engine/src/oracao.js
  var VALENCIAS = Object.freeze({
    gostar: { prep: "de", obrigatorio: true },
    precisar: { prep: "de", obrigatorio: true },
    pensar: { prep: "em", obrigatorio: false },
    confiar: { prep: "em", obrigatorio: true },
    chegar: { prep: "a", obrigatorio: false },
    abrir: { prep: null, obrigatorio: true },
    ver: { prep: null, obrigatorio: true },
    voltar: { prep: "para", obrigatorio: false },
    estar: { cópula: true },
    ficar: { cópula: true },
    partir: { prep: null, obrigatorio: false }
  });

  // engine/src/backup-obra.js
  var COLECOES_BACKUP = Object.freeze(["capitulos", "checkpoints", "manifestos"]);

  // engine/src/opcoes-ambiente.js
  var EXPERIMENTOS_REMOVIDOS = Object.freeze({
    preenchimentoAntigo: "o diretor acrescenta uma cena com objetivo quando o capítulo vai ficar curto (v2.6), sem laço de frases soltas",
    energiaAntiga: "a energia de cada personagem mora no núcleo e muda por acontecimento (v4.10)",
    coisasAntigas: "o estado das coisas que o núcleo conhece muda por acontecimento no núcleo (v4.9)"
  });
  var OPCOES_CONHECIDAS = Object.freeze(["universo", "semDesenvolvimento", "piso", "perfil", "dramaturgia", "preferencias", "pisoSemBloqueio", "pacote", "capitulos", "palavras", "semente", "protegidos", "decisoes", "arco", "funcoes", "narrador", "genero", "leve", "limites", "distanciaNarrativa", "usarModelo", "fidelidadeCanonica", "aprendizado", "figurantesNomeados", "selecaoCandidatos", "orcamentos", "experimento", "anotar", "efemero"]);
  var AMBIENTES2 = Object.freeze({
    site: { backends: ["indexeddb", "memoria"], modelo: true, longo: true },
    worker: { backends: ["opfs", "memoria"], modelo: false, longo: true },
    modelo: { backends: ["indexeddb", "memoria"], modelo: true, longo: true },
    cli: { backends: ["sqlite", "arquivos", "memoria"], modelo: false, longo: false }
  });

  // engine/src/perfil-editorial.js
  var EIXOS_EDITORIAIS = Object.freeze(["violencia", "terror", "linguagem", "romanceAdulto"]);

  // engine/src/niveis-detalhe.js
  var NIVEIS_DETALHE = Object.freeze(["estatistico", "resumo", "agenda", "agregado", "individual", "cena"]);

  // engine/src/interesse-janelas.js
  var PESOS_INTERESSE = Object.freeze({
    neutro: { expectativa: 1, relacao: 1, revelacao: 1, custo: 1, risco: 1 },
    romance: { expectativa: 1, relacao: 2.2, revelacao: 1, custo: 1, risco: 0.4 },
    misterio: { expectativa: 1.2, relacao: 0.7, revelacao: 2.2, custo: 0.8, risco: 0.6 },
    drama: { expectativa: 1, relacao: 1.6, revelacao: 1, custo: 1.6, risco: 0.5 },
    aventura: { expectativa: 1.4, relacao: 0.8, revelacao: 1.1, custo: 1, risco: 1.5 },
    acao: { expectativa: 1.2, relacao: 0.5, revelacao: 0.8, custo: 1.2, risco: 2 },
    terror: { expectativa: 1.3, relacao: 0.6, revelacao: 1.4, custo: 1.4, risco: 1.4 }
  });

  // engine/src/diagnostico-obra.js
  var MB = 1024 * 1024;

  // engine/src/projecao-custo.js
  var TAMANHOS_PROJECAO = Object.freeze([100, 1e3, 1e4, 5e4, 1e5]);
  var MB2 = 1024 * 1024;

  // engine/src/comparar-fatos-texto.js
  var TEMPO = ["na manhã seguinte", "no dia seguinte", "na noite seguinte", "naquela noite", "ontem", "hoje", "amanhã", "anteontem", "depois de amanhã", "de manhã", "à tarde", "à noite", "de madrugada", "ao amanhecer", "ao anoitecer", "antes", "depois", "domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado", "semana passada", "semana que vem", "no ano seguinte"];
  var RX_TEMPO = TEMPO.map((t2) => [t2, new RegExp(`(^|[^\\p{L}])${t2}(?=[^\\p{L}]|$)`, "u")]);

  // engine/src/perfis-extensos.js
  var PERFIS_EXTENSOS = Object.freeze({
    "5mil": Object.freeze({ palavras: 5e3, piso: 5e3, tamanhoLote: 2, descricao: "capítulo de 5 mil palavras de corpo" }),
    "10mil": Object.freeze({ palavras: 1e4, piso: 1e4, tamanhoLote: 1, descricao: "capítulo de 10 mil palavras de corpo" })
  });

  // engine/src/canone-base.js
  var MODULOS_CANONE = Object.freeze(["franquia", "cosmologia", "arcos", "eventos", "personagens", "lugares", "organizacoes", "sistemas", "especies", "itens", "glossario", "gatilhos", "entradas", "regras"]);
  var CANONICIDADES = Object.freeze(["principal", "secundaria", "divergente", "nao-canonica"]);
  var TIPOS_OBRA = Object.freeze(["manga", "anime", "filme", "jogo", "romance", "light-novel", "novel", "ova", "especial", "databook", "manhua", "donghua", "webnovel", "live-action", "quadrinho", "livro", "peca", "tokusatsu", "animacao", "serie"]);
  var PERGUNTAS_REGRAS = Object.freeze({
    sobrenatural: "o sobrenatural (magia, poderes, energia especial) existe no mundo? em que forma?",
    "fonte-do-poder": "de onde vem o poder ou a habilidade especial",
    aquisicao: "como alguém obtém o poder (nasce com ele, treina, ganha, rouba, faz contrato, usa um aparelho)",
    custo: "o que o uso custa e que riscos traz",
    limites: "o que o poder não pode fazer; fraquezas e regras que o contêm",
    "quem-pode": "quem pode usar e quem não pode",
    heranca: "se o poder passa de pais para filhos ou por linhagem",
    tecnologia: "o nível de tecnologia do mundo e como ela convive com o poder",
    morte: "a morte é definitiva? há vida após a morte, ressurreição ou mundo dos mortos?",
    "tempo-e-dimensoes": "viagem no tempo, outros mundos, dimensões ou multiverso: existem e como funcionam",
    divindades: "deuses ou seres superiores existem e intervêm?",
    especies: "que espécies ou povos inteligentes existem além dos humanos"
  });
  var ANCORAS_ERA = Object.freeze(["antes-da-obra", "obra", "depois-da-obra"]);
  var MODOS_ENTRADA = Object.freeze(["transmigracao", "reencarnacao", "insercao", "troca-de-corpo", "invocacao", "regressao"]);
  var CAMPOS_MUDANCA = Object.freeze(["vivo", "afiliacao", "lugar", "poder", "papel", "aparencia", "relacao", "posse"]);

  // engine/src/canone-crossover.js
  var VIZINHAS = Object.freeze({ "energia-interna": ["magia", "biologico"], magia: ["energia-interna", "artefato", "contrato"], biologico: ["energia-interna", "criaturas"], artefato: ["magia", "contrato"], contrato: ["magia", "artefato", "criaturas"], criaturas: ["contrato", "biologico"], tecnologia: ["artefato"], "sem-poder": [] });
  var LEI_EXCLUSIVA = Object.freeze(["mirai-nikki", "sekirei", "zatch-bell"]);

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
    for (const [k, v2] of detectarPersonagens(base, opcoes.personagens || [])) if (!personagens.has(k)) personagens.set(k, v2);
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
        const c2 = ctx.ultimoPorGenero[g];
        if (c2) return c2;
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
    if (opcoes.camadas !== false) resultado.camadas = calcularCamadas(resultado);
    if (resultado.camadas && opcoes.estrutura !== false) resultado.estrutura = detectarEstrutura(resultado);
    if (resultado.eventos) resultado.correferencia = resolverCorreferencia(resultado, opcoes.personagens || []);
    if (opcoes.objetivos !== false) resultado.objetivos = analisarIntencoes(texto, [.../* @__PURE__ */ new Set([...(resultado.elenco || []).filter((e) => e.tipo === "personagem").map((e) => e.nome), ...(opcoes.personagens || []).map((p) => String(p).split("|")[0])])]);
    if (opcoes.emocoes !== false) resultado.emocoes = analisarEmocoes(texto, [.../* @__PURE__ */ new Set([...(resultado.elenco || []).filter((e) => e.tipo === "personagem").map((e) => e.nome), ...opcoes.personagens || []])]);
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
        const v2 = valorDe(f, nome);
        if (i === 0) {
          f.transicoes[nome] = "mantem";
          anterior = v2;
          return;
        }
        let tipo;
        if (v2 === anterior) tipo = "mantem";
        else if (temAntesDaMudanca && v2 === antesDaUltimaMudanca) tipo = "alterna";
        else tipo = "muda";
        f.transicoes[nome] = tipo;
        if (tipo !== "mantem") {
          porFuncao[nome].push({ de: i - 1, para: i, tipo, antes: anterior, depois: v2 });
          antesDaUltimaMudanca = anterior;
          temAntesDaMudanca = true;
        }
        anterior = v2;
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
      mudancasDeFoco: foco.filter((t2) => t2.tipo === "muda" && t2.antes).length,
      alternanciasDeFoco: foco.filter((t2) => t2.tipo === "alterna").length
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
    const sinal2 = (t2) => new Set(t2.toLowerCase().match(/[a-zà-ÿ]{4,}/g) || []);
    const conj = frases.map((f) => f.tipo === "narracao" ? sinal2(f.texto) : /* @__PURE__ */ new Set());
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
    const acende = (sub2, termo, pos, score) => {
      if (!it.ativo) {
        it.score = Math.max(it.score, score);
        it.ativo = it.score >= (limiares.interiorizar ?? limiar);
        it.modo = it.modo || 1;
        it.subtipo = sub2;
      }
      it.pistas = [...it.pistas || [], `interior pelo léxico: ${termo}`];
      if (!it.quem && pos != null && toks[pos]) {
        const ini = f.inicio + toks[pos].index;
        const m = mencoes.find((x) => (x.categoria === "personagem" || x.categoria === "criatura") && x.fim <= ini);
        if (m) it.quem = m.nome;
      }
    };
    const estado2 = n3.find((x) => /^interiorizar\.(emocao|corpo)\./.test(x.chave3) && (x.classe !== "verbo" || x.participio) && toks[x.pos] && LIGA_ESTADO.test(f.texto.slice(0, toks[x.pos].index)));
    if (estado2) {
      acende(estado2.chave3.split(".")[1], estado2.termo, estado2.pos, 0.5);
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
      const [fn, sub2] = a.chave.split(".");
      (porFuncao[fn] || (porFuncao[fn] = {}))[sub2] = ((porFuncao[fn] || {})[sub2] || 0) + a.peso;
      forca[fn] = (forca[fn] || 0) + a.peso * (a.tipo === "l" ? 1 : a.tipo === "v" ? 0.7 : a.tipo === "x" ? 0.2 : 0.35);
    }
    for (const nome of FUNCOES) {
      const fn = funcoes[nome];
      if (!ligadas.has(nome)) continue;
      const subs = porFuncao[nome] || {};
      const nAchados = lex.achados.filter((x) => x.chave.startsWith(nome + ".") && x.tipo !== "x").length;
      const soma3 = nome === "descrever" && nAchados < 2 ? 0 : forca[nome] || 0;
      const indiretoLivre = funcoes.interiorizar.ativo && funcoes.interiorizar.modo === 2;
      const pode2 = (f.tipo === "narracao" || f.tipo === "dialogo" && nome === "representar") && nome !== "focalizar" && nome !== "estruturar" && !(nome === "avaliar" && indiretoLivre);
      if (pode2 && soma3 > 0 && fn.score > 0.12) {
        fn.score = 1 - (1 - fn.score) * Math.exp(-0.22 * Math.min(soma3, 3));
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
      let sub2 = null;
      const ordem = Object.entries(subs).sort((a, b) => b[1] - a[1]);
      if (ordem.length) sub2 = ordem[0][0];
      if (nome === "representar") {
        if (f.tipo === "dialogo") sub2 = "fala_direta";
        else if (!sub2 || sub2 === "fala_direta" && !subs.fala_relatada) sub2 = subs.fala_relatada ? "fala_relatada" : sub2 === "fala_direta" ? "fala_relatada" : sub2 || "acao";
      }
      if (nome === "estruturar" && fn.marca) {
        sub2 = { quebra: "quebra", titulo: "titulo", analepse: "analepse", prolepse: "prolepse" }[fn.marca] || (fn.marca === "transicao" ? subs.transicao_espaco ? "transicao_espaco" : subs.paralela ? "paralela" : "elipse" : sub2);
      }
      if (nome === "focalizar" && f.tipo === "titulo" && fn.quem) sub2 = "cabecalho";
      if (nome === "interiorizar" && pre.pergunta && f.tipo === "narracao" && !subs.memoria) sub2 = "duvida";
      if (!sub2) {
        for (const [pista, s] of PISTA_SUBTIPO[nome] || []) if ((fn.pistas || []).some((p) => p.includes(pista))) {
          sub2 = s;
          break;
        }
      }
      if (!sub2 && fn.ativo) sub2 = Object.keys(TAXONOMIA[nome].subtipos)[0];
      fn.subtipo = fn.ativo ? sub2 : null;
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
      for (const f of fr) for (const c2 of f.narrativa || []) cont[c2] = (cont[c2] || 0) + 1;
      const top = (prefixo) => Object.entries(cont).filter(([k]) => k.startsWith(prefixo)).sort((a, b) => b[1] - a[1]).map(([k, v2]) => ({ chave: k, nome: nome3(k), vezes: v2 }));
      const pontos = ATMOSFERAS.map((a) => ({ nome: a.nome, p: a.sinais.reduce((s, x) => s + Object.entries(cont).filter(([k]) => k.endsWith("." + x)).reduce((t2, [, v2]) => t2 + v2, 0), 0) })).sort((a, b) => b.p - a.p);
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
  var VALIDACAO_CALIBRACAO = Object.freeze(Object.defineProperties({ ...VALIDACAO }, { sintetica: { value: VALIDACAO }, humana: { value: VALIDACAO_HUMANA } }));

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
  var primeiro2 = (doc, seletores) => {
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
      return primeiro2(doc, ["#chapters .userstuff.module", "#chapters .userstuff", "#workskin .userstuff"]);
    },
    editor(doc) {
      return primeiro2(doc, ["textarea#content", 'textarea[name="work[chapter_attributes][content]"]', 'textarea[name="chapter[content]"]']);
    }
  };
  var SPIRIT = {
    nome: "Spirit Fanfics",
    corresponde: (loc) => /(^|\.)spiritfanfics\.com$/.test(loc.hostname),
    ignorar: ".notas, .nota, .notas-autor, .comentarios, .anuncio, .ads, script, style",
    leitura(doc) {
      const achados = primeiro2(doc, [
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
      return primeiro2(doc, [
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
      return [...doc.querySelectorAll("textarea")].filter((t2) => t2.value.length > 200);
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
      const v2 = el.value;
      if (/<\/?(p|br|div|em|strong|i|b)\b/i.test(v2)) {
        return v2.replace(/<br\s*\/?>/gi, "\n").replace(/<\/(p|div|h\d|li|blockquote)>/gi, "\n").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"');
      }
      return v2;
    }
    return el.innerText ?? el.textContent ?? "";
  }

  // userscript/src/mapa-dom.js
  var BLOCOS = /* @__PURE__ */ new Set(["P", "DIV", "BR", "H1", "H2", "H3", "H4", "H5", "H6", "LI", "UL", "OL", "BLOCKQUOTE", "HR", "SECTION", "ARTICLE", "PRE", "TABLE", "TR", "CENTER"]);
  var PULAR = /* @__PURE__ */ new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA", "BUTTON", "SELECT", "SVG"]);
  var ITALICOS = /* @__PURE__ */ new Set(["EM", "I", "CITE"]);
  function textoDoElemento(raiz3, ignorar = "") {
    const pedacos = [];
    const italicos = [];
    let texto = "";
    const quebra = () => {
      if (texto && !texto.endsWith("\n")) texto += "\n";
    };
    const visitar = (no) => {
      if (no.nodeType === 3) {
        const t2 = no.nodeValue;
        if (!t2) return;
        const limpo = t2.replace(/[\n\r\t]/g, " ");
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
    visitar(raiz3);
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
      for (const c2 of cortes) {
        if (c2.ini > pos) frag.appendChild(doc.createTextNode(original.slice(pos, c2.ini)));
        const span = doc.createElement("span");
        span.className = "mn-frase";
        span.dataset.i = String(c2.i);
        span.textContent = original.slice(c2.ini, c2.fim);
        frag.appendChild(span);
        if (!porIndice.has(c2.i)) porIndice.set(c2.i, []);
        porIndice.get(c2.i).push(span);
        pos = c2.fim;
      }
      if (pos < original.length) frag.appendChild(doc.createTextNode(original.slice(pos)));
      p.no.parentNode.replaceChild(frag, p.no);
    }
    return porIndice;
  }
  function desembrulhar(raiz3) {
    const pais = /* @__PURE__ */ new Set();
    for (const span of raiz3.querySelectorAll("span.mn-frase")) {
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
      const c2 = CORES[f];
      r.push(`.mn-modo-dominante .mn-frase[data-dom="${f}"]{background-color:${c2.claro}}`);
      r.push(`.mn-modo-f-${f} .mn-frase[data-ativas~="${f}"]{background-color:${c2.claro};box-shadow:inset 0 -2px 0 ${c2.forte}}`);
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
  var PADRAO3 = {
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
    const c2 = { ...PADRAO3, ...bruto || {} };
    c2.ia = { ...PADRAO3.ia, ...bruto?.ia || {} };
    return c2;
  }
  function salvarConfig(c2) {
    try {
      if (temGM) GM_setValue("config", c2);
      else globalThis.localStorage?.setItem("mn-config", JSON.stringify(c2));
    } catch {
    }
  }
  function lerCorrecoes(chave2) {
    try {
      const todas = temGM ? GM_getValue("correcoes", {}) : JSON.parse(globalThis.localStorage?.getItem("mn-correcoes") || "{}");
      return todas[chave2] || {};
    } catch {
      return {};
    }
  }
  function salvarCorrecoes(chave2, correcoes) {
    try {
      const todas = temGM ? GM_getValue("correcoes", {}) : JSON.parse(globalThis.localStorage?.getItem("mn-correcoes") || "{}");
      todas[chave2] = correcoes;
      if (temGM) GM_setValue("correcoes", todas);
      else globalThis.localStorage?.setItem("mn-correcoes", JSON.stringify(todas));
    } catch {
    }
  }

  // userscript/src/ia.js
  function criarChamadaClaude({ chave: chave2, modelo }) {
    return (prompt) => new Promise((resolve, reject) => {
      if (!chave2) return reject(new Error("Falta a chave da API nas configurações"));
      if (typeof GM_xmlhttpRequest !== "function") return reject(new Error("GM_xmlhttpRequest indisponível"));
      GM_xmlhttpRequest({
        method: "POST",
        url: "https://api.anthropic.com/v1/messages",
        headers: {
          "content-type": "application/json",
          "x-api-key": chave2,
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true"
        },
        data: JSON.stringify({ model: modelo, max_tokens: 4e3, messages: [{ role: "user", content: prompt }] }),
        onload: (res2) => {
          try {
            const j = JSON.parse(res2.responseText);
            if (j.error) return reject(new Error(j.error.message));
            resolve((j.content || []).map((c2) => c2.text || "").join(""));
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
    for (const [k, v2] of Object.entries(attrs || {})) {
      if (v2 == null || v2 === false) continue;
      if (k === "class") el.className = v2;
      else if (k === "style" && typeof v2 === "object") Object.assign(el.style, v2);
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), v2);
      else if (k in el && typeof v2 !== "string") el[k] = v2;
      else el.setAttribute(k, v2 === true ? "" : v2);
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
  var chaveDaFrase = (t2) => t2.replace(/\s+/g, " ").trim().slice(0, 120);
  function criarApp(win = window) {
    const doc = win.document;
    const estado2 = {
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
    const raiz3 = host.attachShadow({ mode: "open" });
    raiz3.append(h("style", {}, CSS_PAINEL + "\n" + cssDosGrifos()));
    const app = h("div", { class: "raiz" });
    raiz3.append(app);
    const lancador = h("button", { class: "lancador", type: "button", onclick: () => alternarPainel(true) }, "◐ Analisar narração");
    const dica = h("div", { class: "dica", hidden: true });
    const corpo = h("div", { class: "corpo" });
    const seletorModo = h(
      "select",
      { onchange: (e) => definirModo(e.target.value) },
      MODOS.map(([v2, n]) => h("option", { value: v2 }, n))
    );
    const painel = h(
      "aside",
      { class: "painel", hidden: true },
      h(
        "div",
        { class: "topo" },
        h("h1", {}, "Motor narrativo"),
        h("button", { class: "botao", type: "button", title: "Analisar de novo", onclick: () => executar3() }, "↻"),
        h("button", { class: "botao", type: "button", title: "Configurações", onclick: abrirConfig }, "⚙"),
        h("button", { class: "botao", type: "button", title: "Fechar", onclick: () => alternarPainel(false) }, "✕")
      ),
      corpo
    );
    const modal = h("div", { class: "modal", hidden: true, onclick: (e) => {
      if (e.target === modal) modal.hidden = true;
    } });
    app.append(lancador, painel, dica, modal);
    function limpar2() {
      for (const r of estado2.raizes) desembrulhar(r);
      estado2.raizes = [];
      estado2.spans = /* @__PURE__ */ new Map();
      estado2.resultado = null;
      estado2.selecionada = null;
      doc.documentElement.classList.remove(...[...doc.documentElement.classList].filter((c2) => c2.startsWith("mn-modo-")));
    }
    function opcoesDoMotor() {
      const c2 = estado2.config;
      return { personagens: c2.personagens, limiar: c2.limiar, funcoes: c2.funcoes };
    }
    function executar3() {
      limpar2();
      estado2.semGrifos = false;
      estado2.alvos = encontrarAlvos(doc, win.location, estado2.config);
      const { leitura, editor } = estado2.alvos;
      if (leitura.length) {
        estado2.modo = "leitura";
        const mapa = textoDeVarios(leitura, estado2.alvos.adaptador.ignorar);
        estado2.resultado = analisar(mapa.texto, { ...opcoesDoMotor(), italicos: mapa.italicos });
        aplicarCorrecoesSalvas();
        estado2.spans = envolverFrases(mapa, estado2.resultado.frases, doc);
        estado2.raizes = leitura;
      } else if (editor.length) {
        estado2.modo = "editor";
        estado2.resultado = analisar(textoDoEditor(editor[0]), opcoesDoMotor());
        aplicarCorrecoesSalvas();
      }
      if (estado2.resultado) {
        ordenarPersonagens();
        marcarSpans();
        definirModo(estado2.modoGrifo);
      }
      desenhar();
      return estado2.resultado;
    }
    function ordenarPersonagens() {
      const st = estado2.resultado.estatisticas.focalizadores;
      const nomes = new Set(Object.keys(st).sort((a, b) => st[b] - st[a]));
      for (const f of estado2.resultado.frases) if (f.funcoes.interiorizar.quem) nomes.add(f.funcoes.interiorizar.quem);
      estado2.personagens = [...nomes];
    }
    function marcarSpans() {
      const idx = (n) => n ? estado2.personagens.indexOf(n) : -1;
      for (const f of estado2.resultado.frases) {
        const spans = estado2.spans.get(f.indice) || [];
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
      estado2.modoGrifo = m;
      seletorModo.value = m;
      const alvos = [doc.documentElement, raiz3.querySelector(".previa")].filter(Boolean);
      for (const el of alvos) {
        el.classList.remove(...[...el.classList].filter((c2) => c2.startsWith("mn-modo-")));
        if (estado2.resultado) el.classList.add(`mn-modo-${m}`);
      }
    }
    function aplicarCorrecoesSalvas() {
      const corr = lerCorrecoes(chaveDaPagina());
      let n = 0;
      for (const f of estado2.resultado.frases) {
        const c2 = corr[chaveDaFrase(f.texto)];
        if (c2) {
          aplicarCorrecao(f, c2);
          n++;
        }
      }
      if (n) recalcular();
    }
    function aplicarCorrecao(f, c2) {
      for (const n of FUNCOES) {
        f.funcoes[n].ativo = c2.funcoes.includes(n);
        if (f.funcoes[n].ativo) f.funcoes[n].score = Math.max(f.funcoes[n].score, 0.6);
      }
      f.dominante = c2.dominante;
      f.funcoes.focalizar.quem = c2.focalizador || null;
      f.funcoes.interiorizar.quem = c2.interiorizado || null;
      f.funcoes.interiorizar.modo = c2.modo || null;
      f.corrigida = true;
    }
    function recalcular() {
      const r = estado2.resultado;
      r.transicoes = calcularTransicoes(r.frases);
      r.estatisticas = estatisticas(r.frases, r.transicoes);
    }
    function salvarCorrecao(f, c2) {
      aplicarCorrecao(f, c2);
      recalcular();
      const todas = lerCorrecoes(chaveDaPagina());
      todas[chaveDaFrase(f.texto)] = c2;
      salvarCorrecoes(chaveDaPagina(), todas);
      ordenarPersonagens();
      marcarSpans();
      desenhar();
    }
    function exportar() {
      const r = estado2.resultado;
      const g = paraGabarito(r, win.location.href);
      g.texto = r.frases.map((f) => f.texto).join("\n");
      g.personagens = estado2.config.personagens;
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
      const c2 = estado2.config.ia;
      botao.disabled = true;
      botao.textContent = "Revisando…";
      try {
        const { revisadas } = await refinarComIA(estado2.resultado, criarChamadaClaude(c2), { limiar: c2.limiar });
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
    function selecionar2(i, rolar = false) {
      for (const s of doc.querySelectorAll(".mn-frase.mn-sel")) s.classList.remove("mn-sel");
      for (const s of raiz3.querySelectorAll(".mn-frase.mn-sel")) s.classList.remove("mn-sel");
      estado2.selecionada = i;
      const spans = estado2.modo === "leitura" ? estado2.spans.get(i) || [] : [...raiz3.querySelectorAll(`.previa .mn-frase[data-i="${i}"]`)];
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
      const f = estado2.resultado?.frases[Number(alvo.dataset.i)];
      if (!f) return;
      dica.replaceChildren(...textoDaDica(f).map((l, k) => {
        const d2 = h("div", { class: k ? "p" : "" });
        if (k === 0) d2.append(h("b", {}, l));
        else d2.textContent = l;
        return d2;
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
      if (!alvo || !estado2.resultado) return;
      alternarPainel(true);
      selecionar2(Number(alvo.dataset.i));
    };
    doc.addEventListener("mouseover", aoPassar);
    doc.addEventListener("click", aoClicar);
    raiz3.addEventListener("mouseover", aoPassar);
    raiz3.addEventListener("click", aoClicar);
    function alternarPainel(abrir) {
      painel.hidden = !abrir;
      lancador.hidden = abrir;
      if (abrir && !estado2.resultado) executar3();
      else if (abrir) desenhar();
      if (!abrir) dica.hidden = true;
    }
    let refsPartitura = null;
    let refDetalhe = null;
    function desenhar() {
      corpo.replaceChildren();
      const r = estado2.resultado;
      if (estado2.semGrifos) {
        corpo.append(h("div", { class: "aviso" }, "Grifos removidos. Clique em ↻ para analisar de novo."));
        return;
      }
      if (!r || !r.frases.length) {
        corpo.append(h(
          "div",
          { class: "aviso" },
          "Não achei o texto do capítulo nesta página. Abra um capítulo, ou informe um seletor CSS em ⚙ Configurações.",
          estado2.alvos ? h("div", { class: "pistas" }, `Adaptador: ${estado2.alvos.adaptador.nome}`) : null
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
          `${estado2.alvos.adaptador.nome} · ${estado2.modo === "leitura" ? "grifando a página" : "campo de escrita (pré-visualização abaixo)"} · narrador em ${r.narrador.pessoa}ª pessoa`
        )
      ));
      corpo.append(h(
        "div",
        { class: "secao" },
        h("h2", {}, "Funções"),
        h("div", { class: "legenda" }, FUNCOES.map((f) => h("span", {
          class: "chip",
          title: `Mostrar só ${CORES[f].nome.toLowerCase()}`,
          onclick: () => definirModo(estado2.modoGrifo === `f-${f}` ? "dominante" : `f-${f}`)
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
        estado2.personagens.length ? h(
          "div",
          { class: "linha", style: { marginTop: "8px" } },
          estado2.personagens.map((p, i) => h(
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
        if (i >= 0 && i < r.frases.length) selecionar2(i, true);
      });
      canvas.addEventListener("mousemove", (e) => {
        const rect = canvas.getBoundingClientRect();
        const i = Math.floor((e.clientX - rect.left) / refsPartitura.larg);
        canvas.title = r.frases[i] ? `#${i + 1}: ${r.frases[i].texto.slice(0, 90)}` : "";
      });
      refDetalhe = h("div", { class: "secao" });
      corpo.append(refDetalhe);
      if (estado2.modo === "editor") {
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
          estado2.spans.set(f.indice, [s]);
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
          estado2.modo === "leitura" ? h("button", { class: "botao", type: "button", onclick: () => {
            limpar2();
            estado2.semGrifos = true;
            desenhar();
          } }, "Tirar grifos") : null,
          estado2.config.ia.ligada ? botaoIA : null
        ),
        h(
          "div",
          { class: "pistas", style: { marginTop: "4px" } },
          "Clique numa frase para ver os detalhes e corrigir. As correções ficam salvas e saem no JSON, que serve de gabarito para o avaliador."
        )
      ));
      definirModo(estado2.modoGrifo);
      desenharPartitura();
      desenharDetalhe();
    }
    function desenharPartitura() {
      if (!refsPartitura || !estado2.resultado) return;
      const { canvas, pista } = refsPartitura;
      const fr = estado2.resultado.frases;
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
      let c2 = null;
      try {
        c2 = canvas.getContext("2d");
      } catch {
        c2 = null;
      }
      if (!c2) return;
      c2.scale(dpr, dpr);
      c2.clearRect(0, 0, fr.length * larg, nLinhas * alt);
      fr.forEach((f, i) => {
        const t2 = f.transicoes.focalizar;
        if (t2 === "muda" && i > 0 && fr[i - 1].funcoes.focalizar.quem) {
          c2.fillStyle = "rgba(201,42,42,.28)";
          c2.fillRect(i * larg, 0, Math.max(1, larg / 3), nLinhas * alt);
        } else if (t2 === "alterna") {
          c2.fillStyle = "rgba(103,65,217,.28)";
          c2.fillRect(i * larg, 0, Math.max(1, larg / 3), nLinhas * alt);
        }
      });
      FUNCOES.forEach((n, linha) => {
        const cor = CORES[n].forte;
        fr.forEach((f, i) => {
          const fn = f.funcoes[n];
          if (!fn.ativo) return;
          c2.globalAlpha = f.dominante === n ? 1 : 0.35 + 0.4 * fn.score;
          c2.fillStyle = cor;
          c2.fillRect(i * larg + 0.5, linha * alt + 3, Math.max(1, larg - 1), alt - 6);
        });
      });
      c2.globalAlpha = 1;
      const idx = (q) => estado2.personagens.indexOf(q);
      fr.forEach((f, i) => {
        const q = f.funcoes.focalizar.quem;
        if (q) {
          c2.fillStyle = corPersonagem(idx(q));
          c2.globalAlpha = f.funcoes.focalizar.marcado ? 1 : 0.45;
          c2.fillRect(i * larg, 8 * alt + 3, larg, alt - 6);
        }
        const m = f.funcoes.interiorizar;
        if (m.quem && m.modo) {
          c2.globalAlpha = 1;
          c2.fillStyle = corPersonagem(Math.max(0, idx(m.quem)));
          const hM = (alt - 6) * m.modo / 3;
          c2.fillRect(i * larg + 0.5, 9 * alt + 3 + (alt - 6 - hM), Math.max(1, larg - 1), hM);
        }
      });
      c2.globalAlpha = 1;
      if (estado2.selecionada != null) {
        c2.strokeStyle = "#212529";
        c2.lineWidth = 1.5;
        c2.strokeRect(estado2.selecionada * larg + 0.75, 0.75, larg - 1.5, nLinhas * alt - 1.5);
      }
    }
    function desenharDetalhe() {
      if (!refDetalhe) return;
      refDetalhe.replaceChildren();
      const r = estado2.resultado;
      const i = estado2.selecionada;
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
      function camadasDaFrase(res2, k) {
        const cam = res2.camadas;
        const p = cam && cam.porFrase[k];
        if (!p) return null;
        const ops = [p.c1.principal, ...p.c1.secundarias].filter((x) => x != null).map((id) => cam.c1.operacoes[id]);
        const sits = p.c4.map((id) => cam.c4.situacoes[id]);
        const linha = (rot, txt) => h("tr", {}, h("td", {}, rot), h("td", {}, txt));
        return h(
          "table",
          { style: { marginTop: "6px" } },
          linha("C5", `${p.c5.sub || p.c5.d}${p.c5.subNome ? " " + p.c5.subNome : ""} · ${p.c5.tempo.ritmo}`),
          linha("C4", sits.length ? sits.map((x) => `${x.tipo} ${x.descricao}`).join(" · ") : "—"),
          linha("C2", ops.length ? ops.map((o) => o.papelNome).join(" · ") : "—"),
          linha("C1", ops.length ? ops.map((o) => `${o.n} ${o.nome}`).join(" · ") + ` · tensão ${Math.round(p.tensao * 100)}%` : "∅")
        );
      }
      const sel = h("select", {}, FUNCOES.map((n) => h("option", { value: n, selected: n === f.dominante }, CORES[n].nome)));
      const caixas = FUNCOES.map((n) => {
        const cb = h("input", { type: "checkbox", checked: f.funcoes[n].ativo });
        return [n, cb, h("label", {}, cb, ` ${CORES[n].nome}`)];
      });
      const lista5 = `mn-pers-${Math.random().toString(36).slice(2)}`;
      const dl = h("datalist", { id: lista5 }, [...estado2.personagens, "narrador"].map((p) => h("option", { value: p })));
      const foco = h("input", { type: "text", value: f.funcoes.focalizar.quem || "", placeholder: "ninguém", list: lista5, style: { width: "120px" } });
      const mente = h("input", { type: "text", value: f.funcoes.interiorizar.quem || "", placeholder: "ninguém", list: lista5, style: { width: "120px" } });
      const modo = h("select", {}, [["", "—"], ["1", "1 psiconarração"], ["2", "2 indireto livre"], ["3", "3 citado"]].map(([v2, t2]) => h("option", { value: v2, selected: String(f.funcoes.interiorizar.modo || "") === v2 }, t2)));
      const salvar = h("button", { class: "botao primario", type: "button", onclick: () => {
        salvarCorrecao(f, {
          funcoes: caixas.filter(([, cb]) => cb.checked).map(([n]) => n),
          dominante: sel.value,
          focalizador: foco.value.trim() || null,
          interiorizado: mente.value.trim() || null,
          modo: modo.value ? Number(modo.value) : null
        });
        selecionar2(i);
      } }, "Salvar correção");
      refDetalhe.append(
        h("h2", {}, `Frase ${i + 1} de ${r.frases.length}${f.corrigida ? " · corrigida" : ""}`),
        h(
          "div",
          { class: "detalhe" },
          h("p", { class: "texto" }, f.texto),
          tabela,
          camadasDaFrase(r, i),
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
            h("button", { class: "botao", type: "button", disabled: i === 0, onclick: () => selecionar2(i - 1, true) }, "← anterior"),
            h("button", { class: "botao", type: "button", disabled: i === r.frases.length - 1, onclick: () => selecionar2(i + 1, true) }, "próxima →")
          )
        )
      );
    }
    function abrirConfig() {
      const c2 = estado2.config;
      const pers = h("textarea", { placeholder: "Um por linha. Apelidos do mesmo personagem com |\nGojo|Satoru\nMegumi|Fushiguro" });
      pers.value = c2.personagens.join("\n");
      const limiar = h("input", { type: "number", min: "0.1", max: "0.9", step: "0.05", value: String(c2.limiar), style: { width: "80px" } });
      const caixas = FUNCOES.map((n) => {
        const cb = h("input", { type: "checkbox", checked: c2.funcoes.includes(n) });
        return [n, cb, h("label", { style: { display: "block" } }, cb, ` ${CORES[n].nome}`)];
      });
      const seletor = h("input", { type: "text", value: c2.seletor, placeholder: "ex.: .texto-capitulo" });
      const auto = h("input", { type: "checkbox", checked: c2.autoAnalisar });
      const iaLig = h("input", { type: "checkbox", checked: c2.ia.ligada });
      const iaChave = h("input", { type: "password", value: c2.ia.chave, placeholder: "sk-ant-…", autocomplete: "off" });
      const iaModelo = h("input", { type: "text", value: c2.ia.modelo });
      const salvar = () => {
        estado2.config = {
          ...c2,
          personagens: pers.value.split("\n").map((s) => s.trim()).filter(Boolean),
          limiar: Math.min(0.9, Math.max(0.1, Number(limiar.value) || PADRAO3.limiar)),
          funcoes: caixas.filter(([, cb]) => cb.checked).map(([n]) => n),
          seletor: seletor.value.trim(),
          autoAnalisar: auto.checked,
          ia: { ...c2.ia, ligada: iaLig.checked, chave: iaChave.value.trim(), modelo: iaModelo.value.trim() || PADRAO3.ia.modelo }
        };
        salvarConfig(estado2.config);
        modal.hidden = true;
        executar3();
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
    const api = { executar: executar3, exportar, limpar: limpar2, selecionar: selecionar2, definirModo, alternarPainel, estado: estado2, raiz: raiz3 };
    if (estado2.config.autoAnalisar) {
      const alvos = encontrarAlvos(doc, win.location, estado2.config);
      if (alvos.leitura.length) {
        executar3();
      }
    }
    return api;
  }

  // userscript/src/main.js
  try {
    const t2 = typeof GM_getResourceText === "function" ? GM_getResourceText("lexico") : "";
    if (t2 && t2.startsWith("#lexico-motor-narrativo")) {
      carregarLexico(t2);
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
