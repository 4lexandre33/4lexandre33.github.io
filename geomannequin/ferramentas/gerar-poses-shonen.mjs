/* Gera src/scene/poses-shonen.js: 3.000 POSES DE MANGÁ DE AÇÃO por arquétipos (base × braços × variação, e o espelho de cada uma) e
   PODA no mundo real: fica só a pose que difere ≥ 66° (e ≥ 62° com o molejo do palco) de TODAS as outras, sem o corpo atravessar,
   nos limites e sem deitado flutuando. Arquétipos ORIGINAIS: onda de energia, aura, pirata aventureiro, espadachim espiritual,
   feiticeiro de selos, ninja de vila, mago de guilda, chegada dramática, rivais, ferido, comédia exagerada, banquete, juramento,
   voo e salto, golpe final, vilão, despertar, treino pesado, reações. Uso: node ferramentas/gerar-poses-shonen.mjs [--alvo 3000] */
import { writeFileSync } from "node:fs"; import { join, dirname } from "node:path"; import { fileURLToPath } from "node:url";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), ".."), ARQ = join(RAIZ, "src/scene/poses-shonen.js");
const LIMIAR = 66, ALVO = +(process.argv[process.argv.indexOf("--alvo") + 1] || 3000);
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const ler = c => { const m = new Map(); for (const t of c.trim().split(/\s+/)) { if (!t) continue; if (t.startsWith("m:") || t.startsWith("e:")) m.set(t.slice(0, 2), t.slice(2)); else m.set(/^[a-z]+/.exec(t)[0], t.replace(/^[a-z]+/, "")); } return m; };
const junta = (...cs) => { const m = new Map(); for (const c of cs) for (const [k, v] of ler(c || "")) m.set(k, v); return [...m].map(([k, v]) => k + v).join(" "); };
const C = [];
const add = (tag, nome, pt, en, cod, ex) => C.push(Object.assign({ tag, nome, pt, en, cod }, ex || {}));
/* variações: cada uma muda ≥ 70° na soma das juntas */
const V5 = [["", "", "", ""], ["olhaLado", "olhando para o lado", "looking off to the side", "hy60 hz12 st22 pt10"], ["tronco", "tronco torcido", "torso twisted the other way", "ss20 st-35 hp12 hy-25"],
  ["recua", "inclinado para trás, queixo erguido", "leaning back, chin raised", "sf-16 bp-6 hp-22 hz-10 hy20"], ["frente", "inclinado para a frente", "leaning in", "sf26 hp16 hy-18 ss-8"]];
const V3 = V5.slice(0, 3);
function fam(tag, id, bases, bracos, exprs, vars = V5, ex) { let i = 0;
  for (const [bi, bpt, ben, bc] of bases) for (const [ai, apt, aen, ac, aobj] of bracos) for (const [vi, vpt, ven, vc] of vars) {
    const e = exprs[i++ % exprs.length], obj = aobj || (ex && ex.obj) || null;
    const nome = id + cap(bi) + cap(ai) + cap(vi), pt = (apt + " " + bpt + (vpt ? ", " + vpt : "")).trim() + "|" + (bpt + " " + apt).trim(), en = (aen + ", " + ben + (ven ? ", " + ven : "")), cod = junta(bc, ac, vc, "e:" + e);
    add(tag, nome, pt, en, cod, obj ? { obj } : null);
    /* o mesmo movimento pelo outro lado (espelhado): vale como pose nova se ficar ≥ 66° de tudo */
    if (ESPELHO) add(tag, nome + "Esq", pt.replace("|", " (pelo outro lado)|"), en + " (mirrored)", espelhar(cod), obj ? { obj } : null); } }
let ESPELHO = true;
const NEG1 = new Set(["ss", "st", "pt", "br", "hy", "hz"]);
function espelhar(cod) { return cod.split(/\s+/).map(t => { if (t.startsWith("m:")) { const [a, b] = t.slice(2).split(","); return "m:" + (b || a) + "," + a; } if (t.startsWith("e:")) return t;
  const k = /^[a-z]+/.exec(t)[0], v = t.slice(k.length); if (v.includes(",")) { const [a, b] = v.split(","); return k + b + "," + a; } return NEG1.has(k) && v ? k + (v.startsWith("-") ? v.slice(1) : "-" + v) : t; }).join(" "); }
/* bases de corpo usadas por várias famílias */
const B = {
  emPe: ["emPe", "em pé", "standing", "hf5,-5 kf6,4"],
  pesoLado: ["pesoLado", "com o peso numa perna", "weight shifted onto one leg", "hf-4,10 kf2,18 pt10 ss-6 ha4,8"],
  passo: ["passo", "dando um passo", "mid-step", "hf28,-12 kf18,10 af5,-5"],
  base: ["base", "em base aberta", "in a wide stance", "hf20,-8 kf30,25 ha25,25 hr15,-15 sf8"],
  agachado: ["agachado", "agachado", "crouching", "sf28 hf105,105 kf135,135 ha22,22"],
  joelho: ["joelho", "com um joelho no chão", "down on one knee", "hf95,-10 kf95,120 ha10,10 sf6"],
  ajoelhado: ["ajoelhado", "ajoelhado", "kneeling", "hf5,5 kf125,125 sf8"],
  cadeira: ["cadeira", "sentado", "seated", "hf90,90 kf90,90 sf4"],
  chao: ["chao", "sentado no chão", "sitting on the floor", "hf80,80 kf100,60 ha20,10 sf10"],
  pulo: ["pulo", "no ar", "in mid-air", "bl3 hf60,20 kf100,50 af20,20"],
  corrida: ["corrida", "correndo", "running", "bp12 hf65,-20 kf85,45 af10,20"],
  baixa: ["baixa", "em base baixa", "in a low stance", "sf12 hf70,-5 kf90,30 ha32,22 hr20,-10"],
  lado: ["lado", "de lado", "turned sideways", "pt-30 st-25 hf25,-2 kf35,18 ha18,24"],
  pontaPes: ["pontaPes", "na ponta dos pés", "up on tiptoe", "af40,40 hf6,-4 kf4,4"],
  deitado: ["deitado", "deitado de costas", "lying on the back", "bp-90 hf10,30 kf10,50"],
};

/* ===================== ARQUÉTIPOS DE MANGÁ DE AÇÃO (nomes originais) ===================== */
const EXP_LUTA = ["determinacao", "gritoDeGuerra", "focoTotal", "furia", "sorrisoConfiante"], EXP_ALEGRE = ["alegria", "sorrisoConfiante", "gritoDeAlegria", "riso", "encantado"];
const BX = {
  arco: ["arco", "em base de arco profunda", "in a deep bow stance", "hf55,-20 kf70,8 ha18,12 hr10,-20 sf6"],
  aberta: ["aberta", "de pernas bem abertas", "in a very wide stance", "hf30,30 kf50,50 ha42,42 hr20,20"],
  lado: ["ladoBaixo", "baixo e de lado", "low and side-on", "pt-35 st-20 hf60,10 kf80,40 ha20,26"],
  ar: ["ar", "no ar, pernas encolhidas", "airborne, legs tucked", "bl4 hf80,50 kf120,90 af20,20"],
  pouso: ["pouso", "pousando agachado (um joelho e uma mão)", "superhero landing", "sf40 hf110,20 kf130,120 ha20,30 hr10,-10"],
  recuo: ["recuo", "arrastando os pés para trás", "skidding backwards", "bp-12 hf40,-25 kf55,15 af20,30 ha15,15"],
  corridaN: ["corridaInclinada", "correndo inclinado, braços para trás", "sprinting leaned forward", "bp30 hf70,-30 kf95,60 af15,30"],
  pe: ["empe", "em pé, firme", "standing firm", "hf6,-6 kf8,6 ha8,8"],
  pesoL: ["peso", "com o peso numa perna", "weight on one leg", "hf-4,12 kf2,20 pt12 ss-6 ha5,9"],
  sent: ["sentado", "sentado largado", "sitting sprawled", "hf85,75 kf80,40 ha20,30 sf-10 bp-8"],
  chao: ["chao", "sentado no chão de pernas abertas", "sitting on the ground legs apart", "hf80,80 kf30,60 ha30,25 sf8"],
  joelho: ["joelho", "com um joelho no chão", "down on one knee", "hf95,-10 kf95,120 ha10,10 sf10"],
  ajo: ["ajoelhado", "ajoelhado, caído", "kneeling, slumped", "hf8,8 kf125,125 sf30 hp20"],
  deit: ["deitado", "deitado de costas", "lying on the back", "bp-90 hf10,30 kf10,40 ha10,15"],
  bruc: ["brucos", "de bruços, se apoiando", "prone, pushing up", "bp80 hf5,5 kf5,15"],
  ponta: ["ponta", "na ponta dos pés", "on tiptoe", "af40,40 hf8,-4 kf6,4"],
  umpe: ["umPe", "num pé só, joelho alto", "on one foot, knee raised", "hf5,95 kf5,100 af10,20"],
  flut: ["flutuando", "flutuando ereto", "floating upright", "bl3 hf10,20 kf20,35 af35,35"],
  voo: ["voo", "voando deitado no ar", "flying horizontally", "bl4 bp70 hf0,15 kf10,30 af40,40"] };
const sh = (fam0, id, bases, bracos, exprs, vars, ex) => fam("Mangá de ação/" + fam0, id, bases, bracos, exprs, vars || V5, ex);

sh("Onda de energia", "ondaEnergia", [BX.arco, BX.aberta, BX.lado, BX.ar, BX.recuo], [
  ["carregaLado", "mãos em concha carregando ao lado do quadril", "cupped hands charging at the hip", "fl25,15 ab-5,-20 el115,105 st-40 m:garra,garra"],
  ["disparaFrente", "disparando com as duas palmas à frente", "firing with both palms forward", "fl90,90 ab-10,-10 el5,5 pr60,60 wr-70,-70 m:espalmada,espalmada"],
  ["umaPalma", "uma palma estendida disparando", "one palm thrust out, firing", "fl95,30 ab5,20 el0,120 wr-70,0 m:espalmada,punho"],
  ["deCima", "as duas mãos acima da cabeça carregando", "both hands overhead, gathering", "fl170,170 ab-10,-10 el40,40 m:espalmada,espalmada"],
  ["paraBaixo", "disparando para o chão (do alto)", "blasting downward from above", "fl40,40 ab-10,-10 el5,5 wr-80,-80 sf20 m:espalmada,espalmada"],
  ["doisDedos", "dois dedos na testa, concentrando", "two fingers to the forehead, focusing", "fl140,15 ab-10,20 el155,20 m:paz,punho"]
], EXP_LUTA);
sh("Aura e despertar", "aura", [BX.aberta, BX.pe, BX.joelho, BX.flut, BX.arco], [
  ["punhosTensos", "punhos tensos para baixo, gritando", "fists clenched low, roaring", "fl20,20 ab30,30 el25,25 m:punho,punho"],
  ["bracosCeu", "braços abertos para o céu", "arms flung to the sky", "fl160,160 ab50,50 el10,10 m:espalmada,espalmada"],
  ["cruzaDescruza", "braços cruzados na frente, prestes a abrir", "arms crossed in front, about to burst open", "fl70,70 ab-35,-35 el110,110 ar-30,-30 m:punho,punho"],
  ["maoPeito", "mão no peito, sentindo o poder", "hand on the chest, feeling the power", "fl40,20 ab-20,20 el130,30 m:garra,punho"],
  ["punhoOlhando", "olhando o próprio punho erguido", "staring at a raised fist", "fl110,10 ab-5,15 el130,20 m:punho,relaxada"]
], ["gritoDeGuerra", "furia", "esforco", "determinacao", "olhosBrilhando"]);
sh("Pirata aventureiro", "pirataAventura", [BX.pe, BX.pesoL, BX.sent, BX.umpe, BX.aberta], [
  ["risadaBracos", "rindo de braços abertos", "laughing with arms wide open", "fl80,80 ab80,80 el20,20 m:aberta,aberta"],
  ["maoChapeu", "mão segurando o chapéu na cabeça", "hand holding the hat on the head", "fl150,10 ab20,15 el130,20 m:garra,relaxada"],
  ["apontaHorizonte", "apontando o horizonte", "pointing at the horizon", "fl100,20 ab20,20 el0,90 m:apontar,punho"],
  ["carneBoca", "mordendo um pedaço de carne no osso", "biting a huge meat on the bone", "fl110,60 ab-10,10 el140,100 m:segurar,segurar", "carneOsso"],
  ["punhoAlto", "punho erguido gritando o sonho", "fist up, shouting the dream", "fl170,20 ab10,20 el10,100 m:punho,punho"],
  ["costasMaos", "mãos atrás da cabeça, despreocupado", "hands behind the head, carefree", "fl150,150 ab60,60 el150,150 m:aberta,aberta"]
], EXP_ALEGRE);
sh("Espadachim espiritual", "espadachim", [BX.arco, BX.lado, BX.pe, BX.joelho, BX.pouso], [
  ["espadaOmbro", "espada larga apoiada no ombro", "big blade resting on the shoulder", "fl120,10 ab30,15 el130,20 m:segurar,relaxada", "espadaLarga"],
  ["liberando", "espada erguida à frente, liberando a energia", "blade held out front, releasing power", "fl100,95 ab-10,-5 el20,25 m:segurar,segurar", "espadaLarga"],
  ["corteBaixo", "corte de baixo para cima", "rising upward slash", "fl150,40 ab20,30 el10,60 st30 m:segurar,punho", "katana"],
  ["guardaCabeca", "espada horizontal acima da cabeça", "blade held flat above the head", "fl165,165 ab20,-20 el50,50 m:segurar,segurar", "katana"],
  ["pontaChao", "ponta da espada no chão, mãos no cabo", "sword tip down, both hands on the hilt", "fl45,45 ab-5,-5 el15,15 m:segurar,segurar", "espadaLarga"]
], ["olharFrio", "serio", "focoTotal", "determinacao", "calmo"]);
sh("Feiticeiro de selos", "feiticeiro", [BX.pe, BX.pesoL, BX.aberta, BX.flut, BX.ponta], [
  ["seloDedos", "dedos entrelaçados num selo no peito", "fingers interlocked in a seal at the chest", "fl70,70 ab-20,-20 el120,120 m:apontar,apontar"],
  ["maoBarreira", "palma aberta à frente, erguendo barreira", "open palm out, raising a barrier", "fl95,15 ab5,20 el10,40 wr-80,0 m:espalmada,relaxada"],
  ["doisDedosCima", "dois dedos para cima, invocando", "two fingers raised, invoking", "fl120,10 ab-5,10 el90,20 m:paz,punho"],
  ["bolsosRelax", "mãos nos bolsos, relaxado no meio da luta", "hands in pockets, relaxed mid-fight", "fl10,10 ab-10,-10 el60,60 m:relaxada,relaxada"],
  ["maoRosto", "mão aberta cobrindo meio rosto", "open hand over half the face", "fl130,15 ab-10,15 el150,25 m:espalmada,relaxada"],
  ["talisma", "segurando um talismã entre dois dedos", "holding a paper talisman between two fingers", "fl100,10 ab0,10 el80,20 m:pinca,relaxada"]
], ["calmo", "olharFrio", "sorrisoConfiante", "focoTotal", "malicia"]);
sh("Ninja de vila", "ninjaVila", [BX.corridaN, BX.pouso, BX.ar, BX.chao, BX.umpe], [
  ["seloCobra", "selo de mãos (dedos para cima)", "hand seal, fingers up", "fl70,70 ab-15,-15 el115,115 m:apontar,apontar"],
  ["esferaPalma", "esfera de energia na palma", "energy orb in one palm", "fl80,30 ab10,20 el60,90 pr90,0 m:garra,garra"],
  ["bracosTras", "braços esticados para trás", "arms stretched straight back", "fl-55,-55 ab15,15 el5,5 m:aberta,aberta"],
  ["meditacao", "mãos no colo, meditando", "hands in the lap, meditating", "fl30,30 ab-10,-10 el90,90 m:aberta,aberta"],
  ["kunaiDefesa", "lâmina curta em guarda invertida", "short blade held in reverse grip guard", "fl90,40 ab10,20 el110,90 m:segurar,espalmada", "kunai"]
], ["focoTotal", "determinacao", "sorrisoConfiante", "serio", "gritoDeGuerra"]);
sh("Mago de guilda", "magoGuilda", [BX.pe, BX.aberta, BX.arco, BX.ar, BX.pesoL], [
  ["punhoChamas", "punho em chamas puxado para trás", "flaming fist drawn back", "fl-30,80 ab40,20 el80,90 m:punho,punho"],
  ["mostraMarca", "mostrando a marca nas costas da mão", "showing the mark on the back of the hand", "fl100,10 ab10,15 el100,20 pr-80,0 m:espalmada,punho"],
  ["chaveFrente", "chave dourada estendida à frente", "golden key held out in front", "fl95,20 ab5,15 el5,90 m:segurar,espalmada", "chavesDouradas"],
  ["palmasCirculo", "palmas abertas para baixo, abrindo um círculo mágico", "palms down opening a magic circle", "fl60,60 ab40,40 el20,20 wr80,80 m:espalmada,espalmada"],
  ["brinde", "caneca erguida brindando", "mug raised in a toast", "fl140,20 ab10,15 el60,40 m:segurar,aberta", "canecaGigante"],
  ["polegarAtras", "polegar apontando para trás (para a guilda)", "thumb jerked back toward the guild", "fl40,10 ab50,10 el120,20 m:joinha,relaxada"]
], EXP_ALEGRE.concat(["determinacao"]));
sh("Chegada dramática", "chegada", [BX.pe, BX.pouso, BX.pesoL, BX.flut, BX.aberta], [
  ["capaMao", "puxando a capa com uma mão", "sweeping a cape aside", "fl60,10 ab70,10 el40,20 m:segurar,relaxada"],
  ["bracosCruzados", "braços cruzados, olhando de cima", "arms folded, looking down on them", "fl75,75 ab-30,-30 el120,120 ar-40,-40 m:punho,punho"],
  ["maoChao", "uma mão no chão, a outra para trás", "one hand on the ground, the other swept back", "fl60,-40 ab20,40 el10,20 m:espalmada,aberta"],
  ["apontaVilao", "apontando o inimigo", "pointing straight at the enemy", "fl95,15 ab10,20 el0,100 m:apontar,punho"],
  ["luvaAjusta", "ajustando a luva", "tugging on a glove", "fl70,70 ab-25,-25 el120,120 m:pinca,garra"]
], ["sorrisoConfiante", "olharFrio", "determinacao", "orgulho", "serio"]);
sh("Rivais", "rival", [BX.pe, BX.arco, BX.lado, BX.recuo, BX.joelho], [
  ["punhoFrente", "punho estendido em desafio", "fist thrust out in challenge", "fl90,15 ab5,20 el5,100 m:punho,punho"],
  ["dedoChama", "chamando com os dedos (vem!)", "beckoning with the fingers, come on", "fl80,15 ab15,20 el60,30 pr90,0 m:garra,punho"],
  ["costasViradas", "de costas, olhando por cima do ombro", "back turned, glancing over the shoulder", "fl10,10 ab10,10 el20,20 hy120 m:relaxada,relaxada"],
  ["limpaBoca", "limpando o sangue do canto da boca", "wiping blood from the mouth corner", "fl110,20 ab10,15 el150,40 m:aberta,punho"],
  ["guardaBaixa", "guarda baixa, provocando", "low guard, taunting", "fl30,40 ab20,20 el60,70 m:aberta,punho"]
], ["sorrisoConfiante", "furia", "olharFrio", "determinacao", "arrogante"]);
sh("Ferido e de pé de novo", "ferido", [BX.ajo, BX.joelho, BX.deit, BX.bruc, BX.pe], [
  ["seguraBraco", "segurando o braço ferido", "clutching the wounded arm", "fl40,60 ab-20,10 el120,30 m:garra,relaxada"],
  ["maoBarriga", "mão na barriga, curvado", "hand on the stomach, hunched", "fl40,10 ab-20,10 el110,20 sf30 m:espalmada,relaxada"],
  ["apoioChao", "apoiado no chão para levantar", "pushing off the ground to rise", "fl70,70 ab20,20 el10,10 m:espalmada,espalmada"],
  ["bracoCaido", "braços caídos, ofegante", "arms hanging, panting", "fl10,10 ab10,10 el20,20 m:relaxada,relaxada"],
  ["punhoTremendo", "erguendo o punho tremendo", "raising a trembling fist", "fl100,10 ab10,15 el60,20 m:punho,relaxada"]
], ["dor", "esforco", "determinacao", "choroContido", "exausto"]);
sh("Comédia exagerada", "comedia", [BX.pe, BX.ponta, BX.umpe, BX.chao, BX.ar], [
  ["susto", "mãos no rosto, susto exagerado", "hands on the cheeks, cartoon shock", "fl120,120 ab-10,-10 el150,150 m:espalmada,espalmada"],
  ["veiaBrava", "punho tremendo de raiva cômica", "shaking fist of comic rage", "fl100,30 ab30,20 el130,90 m:punho,punho"],
  ["choroCachoeira", "chorando em cachoeira, braços para cima", "waterfall tears, arms up", "fl150,150 ab40,40 el60,60 m:aberta,aberta"],
  ["cocaCabeca", "coçando a cabeça sem graça", "sheepishly scratching the head", "fl150,10 ab40,10 el140,20 m:garra,relaxada"],
  ["dormindoPe", "dormindo em pé, babando", "asleep standing, drooling", "fl5,5 ab5,5 el10,10 hp30 m:relaxada,relaxada"]
], ["choqueComico", "riso", "envergonhadoSorrindo", "raiva", "sono"]);
sh("Banquete", "banquete", [BX.sent, BX.chao, BX.pe, BX.joelho], [
  ["devorando", "devorando com as duas mãos", "wolfing food down with both hands", "fl90,90 ab-15,-15 el140,140 m:segurar,segurar", "carneOsso"],
  ["barrigaCheia", "mãos na barriga cheia", "hands on a stuffed belly", "fl20,20 ab-10,-10 el100,100 sf-10 m:espalmada,espalmada"],
  ["canecaAlto", "caneca para o alto", "mug held high", "fl160,20 ab10,10 el20,40 m:segurar,relaxada", "canecaGigante"],
  ["oferecePrato", "oferecendo o prato", "offering a plate", "fl70,70 ab0,0 el40,40 pr90,90 m:espalmada,espalmada", "pratoFesta"],
  ["hashiTigela", "hashi e tigela na boca", "chopsticks and bowl at the mouth", "fl80,90 ab-10,-20 el130,110 m:segurar,pinca", "tigelaMacarrao"]
], ["alegria", "riso", "encantado", "gritoDeAlegria"]);
sh("Juramento de equipe", "juramento", [BX.pe, BX.joelho, BX.pesoL, BX.aberta], [
  ["bracoErguido", "braço erguido de punho fechado (sinal de amizade)", "arm raised with fist closed, a sign of friendship", "fl170,10 ab10,10 el10,20 m:punho,relaxada"],
  ["maoCentro", "mão estendida para o centro do grupo", "hand reaching into the team circle", "fl80,10 ab-10,10 el20,20 pr80,0 m:espalmada,relaxada"],
  ["punhoPeito", "punho no peito, jurando", "fist on the heart, swearing", "fl40,10 ab-25,15 el130,20 m:punho,relaxada"],
  ["mostraFaixa", "mostrando a faixa no braço", "showing a band tied on the arm", "fl90,40 ab40,-10 el90,120 m:punho,pinca"]
], ["determinacao", "orgulho", "choroContido", "sorrisoConfiante"]);
sh("Voo e salto", "voo", [BX.voo, BX.ar, BX.flut, BX.pouso], [
  ["punhoFrente", "punho à frente voando", "flying fist first", "fl175,0 ab0,10 el0,20 m:punho,punho"],
  ["bracosAbertos", "braços abertos planando", "arms spread, gliding", "fl90,90 ab90,90 el5,5 m:espalmada,espalmada"],
  ["mergulho", "mergulhando, braços juntos à frente", "diving, arms together ahead", "fl175,175 ab-5,-5 el0,0 m:espalmada,espalmada"],
  ["agarraBorda", "esticando a mão para agarrar", "reaching out to grab", "fl130,10 ab10,20 el10,30 m:garra,aberta"]
], ["determinacao", "gritoDeGuerra", "focoTotal", "alegria"]);
sh("Golpe final", "golpeFinal", [BX.arco, BX.aberta, BX.ar, BX.lado, BX.corridaN], [
  ["socoCarregado", "soco carregado, punho brilhando", "charged punch, glowing fist", "fl90,-20 ab0,40 el0,80 ar0,30 st25 m:punho,punho"],
  ["cotoveloBaixo", "cotovelada de cima para baixo", "downward elbow smash", "fl150,20 ab40,20 el150,90 sf20 m:punho,punho"],
  ["corteVertical", "corte vertical com as duas mãos", "two-handed vertical cut", "fl60,60 ab-5,-5 el10,10 sf25 m:segurar,segurar", "katana"],
  ["palmaGolpe", "golpe de palma aberta", "open-palm strike", "fl90,20 ab0,30 el5,110 wr-80,0 m:espalmada,punho"],
  ["uppercut", "gancho para cima", "rising uppercut", "fl140,30 ab-10,30 el70,110 st-25 m:punho,punho"]
], ["gritoDeGuerra", "furia", "esforco", "focoTotal"]);
sh("Vilão poderoso", "vilaoPoder", [BX.flut, BX.sent, BX.pe, BX.pesoL], [
  ["dedoBaixo", "dedo apontado para baixo, desprezo", "pointing down in contempt", "fl60,10 ab10,10 el0,20 m:apontar,relaxada"],
  ["maoQueixoTrono", "queixo apoiado no punho", "chin propped on a fist", "fl95,10 ab-10,20 el150,30 m:punho,relaxada", "tronoMestre"],
  ["palmaCima", "palma para cima, chamando a energia", "palm turned up, summoning energy", "fl80,10 ab20,15 el60,20 pr90,0 m:garra,relaxada"],
  ["rindoCabeca", "rindo com a cabeça para trás", "laughing with the head thrown back", "fl40,40 ab40,40 el40,40 hp-35 m:garra,garra"],
  ["bracoLongo", "braço estendido de lado, mão aberta", "arm stretched to the side, hand open", "fl20,10 ab90,10 el5,20 m:espalmada,relaxada"]
], ["sorrisoMaligno", "arrogante", "olharFrio", "malicia", "tedio"]);
sh("Treino pesado", "treino", [BX.bruc, BX.chao, BX.pe, BX.aberta, BX.deit], [
  ["flexaoUmBraco", "flexão com um braço", "one-arm push-up", "fl90,-40 ab10,20 el20,10 m:espalmada,punho"],
  ["levantaRocha", "erguendo uma rocha acima da cabeça", "lifting a boulder overhead", "fl170,170 ab20,20 el40,40 m:espalmada,espalmada", "rochaGigante"],
  ["socoAr", "socando o ar em série", "punching the air in combos", "fl90,40 ab0,20 el0,120 st25 m:punho,punho"],
  ["meditaMaos", "mãos juntas em prece, concentrado", "palms together, focused", "fl70,70 ab-20,-20 el130,130 m:espalmada,espalmada"],
  ["abdominal", "mãos atrás da cabeça, abdominal", "hands behind the head, sit-up", "fl150,150 ab60,60 el150,150 sf40 m:aberta,aberta"]
], ["esforco", "determinacao", "focoTotal", "exausto"]);
sh("Reação de batalha", "reacao", [BX.recuo, BX.pe, BX.arco, BX.joelho, BX.ponta], [
  ["protegeOlhos", "braço protegendo os olhos da luz", "arm shielding the eyes from the blast", "fl120,30 ab-10,20 el130,40 m:aberta,punho"],
  ["surpresa", "olhos arregalados, mão aberta para trás", "eyes wide, hand flung back", "fl-20,30 ab40,20 el20,60 m:espalmada,aberta"],
  ["seguraChapeu", "segurando o chapéu contra o vento", "holding a hat against the wind", "fl150,40 ab20,30 el140,60 m:garra,aberta"],
  ["bracosDefesa", "braços em X diante do rosto", "forearms crossed in an X before the face", "fl110,110 ab-25,-25 el110,110 m:punho,punho"],
  ["apontaAlerta", "apontando o perigo e gritando", "pointing at the danger, shouting", "fl110,20 ab10,30 el0,90 m:apontar,aberta"]
], ["susto", "panico", "surpresa", "gritoDeGuerra", "medo"]);
sh("Postura de luta", "posturaLuta", [BX.arco, BX.lado, BX.aberta, BX.umpe, BX.pesoL], [
  ["maosAbertas", "mãos abertas em garra", "open clawed hands", "fl80,60 ab20,30 el70,100 m:garra,garra"],
  ["umPunhoAlto", "um punho alto, outro na cintura", "one fist high, the other at the hip", "fl130,20 ab20,30 el90,120 m:punho,punho"],
  ["palmaVertical", "palma vertical à frente, outra no peito", "vertical palm forward, the other at the chest", "fl90,50 ab0,-15 el20,130 wr-70,0 m:espalmada,espalmada"],
  ["bracosBaixos", "braços baixos e soltos", "arms low and loose", "fl20,20 ab25,25 el40,40 m:aberta,aberta"],
  ["boxe", "guarda de boxe alta", "high boxing guard", "fl75,75 ab15,15 el130,130 m:punho,punho"]
], ["focoTotal", "sorrisoConfiante", "determinacao", "olharFrio", "serio"]);

/* ---------- escreve ---------- */
function escrever(lista) { const cats = {}; for (const p of lista) (cats[p.tag] = cats[p.tag] || []).push(p);
  let s = "/* GeoMannequin — POSES DE MANGÁ DE AÇÃO (geradas por ferramentas/gerar-poses-shonen.mjs e podadas no mundo real: cada uma difere ≥ " + LIMIAR + "°\n" +
    "   de todas as outras, sem o corpo atravessar, dentro dos limites e sem deitado flutuando). Arquétipos de mangá de luta, piratas, ninjas,\n" +
    "   espadachins espirituais, feiticeiros e guildas de magia — nomes e gestos ORIGINAIS (nenhum golpe ou personagem de obra protegida).\n" +
    "   POSE_OBJETO: o objeto que combina com a pose (o Catálogo e o MCP mostram). NÃO EDITE À MÃO: rode a ferramenta de novo. */\n" +
    "import { pn, pnC, pnRegistrar } from \"./poses-narrativas.js\";\nimport { POSE_MAOS } from \"./maos-alvo.js\";\nimport { POSE_PERNAS } from \"./pernas-cruzadas.js\";\nimport { POSE_OBJETO } from \"./poses-tres-mil.js\";\n\n";
  for (const [t, ps] of Object.entries(cats)) { s += "pnC(" + JSON.stringify(t) + ");\n"; for (const p of ps) { s += "pn(" + [p.nome, p.pt, p.en, p.cod].map(x => JSON.stringify(x)).join(", ") + ");\n";
    if (p.maos) s += "POSE_MAOS[" + JSON.stringify(p.nome) + "] = " + JSON.stringify(p.maos) + ";\n"; if (p.pernas) s += "POSE_PERNAS[" + JSON.stringify(p.nome) + "] = " + JSON.stringify(p.pernas) + ";\n"; if (p.obj) s += "POSE_OBJETO[" + JSON.stringify(p.nome) + "] = " + JSON.stringify(p.obj) + ";\n"; } }
  s += "pnRegistrar();\nconst POSES_SHONEN = " + JSON.stringify(lista.map(p => p.nome)) + ";\nexport { POSES_SHONEN };\n"; writeFileSync(ARQ, s); }

const core = await import(join(RAIZ, "mcp/lib/core.mjs"));
/* nomes que já existem (com o arquivo vazio) */
escrever([]); core.loadApp(); const existentes = new Set(core.createWorld().todasPoses());
{ const vistos = new Set(existentes); for (const p of C) { let n = p.nome.replace(/[^A-Za-z0-9]/g, ""), k = 2; const b = n; while (vistos.has(n)) n = b + k++; p.nome = n; vistos.add(n); } }
console.log("candidatos:", C.length, "poses que já existiam:", existentes.size);
escrever(C); core.loadApp();
/* ---------- poda no mundo real ---------- */
const w = core.createWorld(), it = w.cena.ativo, P = () => w.SCN.list[w.SCN.active].params, novos = new Set(C.map(p => p.nome));
const K = ["spineFlex", "spineSide", "spineTwist", "pelvisTwist", "bodyPitch", "bodyRoll", "bodyLift", "headYaw", "headPitch", "headRoll"].concat(...["hipFlex", "hipAbd", "hipRot", "kneeFlex", "ankleFlex", "armAbd", "armFlex", "armRot", "elbow"].map(k => [k + "L", k + "R"]));
const vec = {}, ruim = {}; let feitos = 0;
const vecD = {}; /* também com o molejo padrão (como a pose aparece no palco): as duas medidas precisam passar */
for (const n of w.todasPoses()) { try { it.poseRapida(n); } catch (e) { continue; } const p = P(); vecD[n] = K.map(k => +(p[k] || 0) * (k === "bodyLift" ? 10 : 1)); }
for (const n of w.todasPoses()) { try { it.poseRapida(n, { molejo: 0 }); } catch (e) { if (novos.has(n)) ruim[n] = "erro " + e.message; continue; } const p = P(); vec[n] = K.map(k => +(p[k] || 0) * (k === "bodyLift" ? 10 : 1));
  if (novos.has(n)) { if (++feitos % 500 === 0) console.log("  conferidas", feitos); it.poseRapida(n); const v = it.validarPose(), pr = Math.max(0, ...v.atravessa.map(a => a.profundidade)); if (pr > 0.72) ruim[n] = "atravessa " + pr.toFixed(2); else if (v.limites.length) ruim[n] = "limites";
    const p = P(); if (!ruim[n] && (p.bodyLift || 0) < 0.8) { const Cs = w.capsulas(Object.assign({}, p, { wx: 0, wz: 0, wRot: 0 })).caps; let g = 1e9; for (const c of Cs) g = Math.min(g, c.a[1] - c.r, c.b[1] - c.r);
      const mid = k => { const c = Cs.find(x => x.nome === k); return c.a.map((q, i) => (q + c.b[i]) / 2); }, pe = mid("pelve"), pc = mid("pescoco"), vv = pc.map((q, i) => q - pe[i]);
      const incl = Math.acos(Math.abs(vv[1]) / Math.hypot(...vv)) * 180 / Math.PI, tr = Cs.filter(c => /torax|abdomen|pelve/.test(c.nome)), alt = Math.min(...tr.map(c => Math.min(c.a[1], c.b[1]) - c.r)) - g;
      if (incl > 80 && alt > 2.0) ruim[n] = "flutua " + alt.toFixed(1); } } }
const dist = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += Math.abs(a[i] - b[i]); return s; };
const base = Object.keys(vec).filter(n => !novos.has(n)), aceitos = [];
/* ordem de aceite intercalada entre famílias (para que nenhuma família fique só com as primeiras combinações) */
const porTag = {}; for (const p of C) (porTag[p.tag] = porTag[p.tag] || []).push(p); const fila = []; { const ls = Object.values(porTag); for (let i = 0; ls.some(l => i < l.length); i++) for (const l of ls) if (i < l.length) fila.push(l[i]); }
const LIM_D = LIMIAR - 4, longe = (V, v, lim, lista) => { for (const o of lista) if (dist(v, V[o]) < lim) return false; return true; };
for (const p of fila) { if (ruim[p.nome] || !vec[p.nome] || !vecD[p.nome]) continue; const ac = aceitos.map(o => o.nome);
  if (longe(vec, vec[p.nome], LIMIAR, base) && longe(vec, vec[p.nome], LIMIAR, ac) && longe(vecD, vecD[p.nome], LIM_D, base) && longe(vecD, vecD[p.nome], LIM_D, ac)) aceitos.push(p); }
const motivos = {}; for (const r of Object.values(ruim)) { const k = r.split(" ")[0]; motivos[k] = (motivos[k] || 0) + 1; }
console.log("ruins:", Object.keys(ruim).length, JSON.stringify(motivos), Object.entries(ruim).slice(0, 6).map(x => x.join(":")).join(" | "));
console.log("aceitos:", aceitos.length, "de", C.length, JSON.stringify(aceitos.reduce((a, p) => (a[p.tag] = (a[p.tag] || 0) + 1, a), {})));
if (aceitos.length < ALVO) console.log("ATENÇÃO: abaixo do alvo de", ALVO);
/* mantém a ordem das famílias no arquivo */
const ok = new Set(aceitos.map(p => p.nome)); escrever(C.filter(p => ok.has(p.nome)));
