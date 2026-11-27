/* Gera src/scene/poses-tres-mil.js: MAIS 3.000 POSES NOVAS por famílias (base do corpo × braços × variação) e depois PODA no mundo real:
   fica só a pose que difere ≥ 66° (soma de 28 juntas) de TODAS as outras (as 3.730 que já existiam e as novas), sem o corpo atravessar,
   dentro dos limites e sem deitado flutuando. Famílias: anime (shōnen, garota mágica, mecha, samurai, ninja, transformação, vilão, power-up),
   artes marciais por estilo, 11 danças do mundo, 14 profissões, rotina de casa, esportes, fantasia, terror, gêneros de cinema, gestos de
   relação (uma pessoa), mãos no corpo × posturas novas e pernas cruzadas na cadeira, no sofá, no chão e no ar. Cada pose pode trazer o
   objeto que combina com ela (POSE_OBJETO). Uso: node ferramentas/gerar-poses-tres-mil.mjs [--alvo 3000] */
import { writeFileSync } from "node:fs"; import { join, dirname } from "node:path"; import { fileURLToPath } from "node:url";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), ".."), ARQ = join(RAIZ, "src/scene/poses-tres-mil.js");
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
    add(tag, id + cap(bi) + cap(ai) + cap(vi), (apt + " " + bpt + (vpt ? ", " + vpt : "")).trim() + "|" + (bpt + " " + apt).trim(), (aen + ", " + ben + (ven ? ", " + ven : "")), junta(bc, ac, vc, "e:" + e), obj ? { obj } : null); } }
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

/* ===================== ANIME ===================== */
fam("Anime/Shōnen", "shonen", [B.base, B.baixa, B.pulo, B.joelho, ["arrancada", "na arrancada", "bursting forward", "bp25 sf15 hf60,-35 kf80,20 af15,30"]], [
  ["punhoErguido", "punho erguido para o céu", "fist raised to the sky", "fl170,20 ab10,20 el10,100 m:punho,punho"],
  ["socoFrente", "soco reto para a frente", "straight punch forward", "fl90,40 ab5,40 el0,130 ar0,50 m:punho,punho"],
  ["polegarPeito", "polegar no peito", "thumb jabbed at his own chest", "fl40,10 ab-20,15 el140,20 m:joinha,punho"],
  ["bracoAtras", "braço puxado para trás", "arm cocked back for a big hit", "fl-40,70 ab40,10 el60,60 ar40,0 m:punho,aberta"],
  ["maosJuntasLado", "mãos juntas ao lado do quadril", "cupped hands at the hip, charging", "fl10,25 ab5,-10 el110,95 st-30 m:garra,garra"],
  ["apontaRival", "apontando o rival", "pointing at the rival", "fl95,10 ab10,30 el0,100 m:apontar,punho"]
], ["determinacao", "gritoDeGuerra", "focoTotal", "sorrisoConfiante", "furia"]);
fam("Anime/Garota mágica", "magica", [B.pontaPes, ["umPe", "num pé só", "balanced on one foot", "hf5,70 kf5,110 af30,40"], ["giro", "girando", "spinning", "st40 pt25 hf10,40 kf5,80 af30,20"], B.pulo, ["joelhosJuntos", "joelhos juntos", "knees together, toes in", "hf15,15 kf25,25 ha-6,-6 hr-15,-15"]], [
  ["varinhaAlto", "varinha erguida", "wand raised high", "fl170,30 ab20,40 el10,70 m:segurar,espalmada", "varinha"],
  ["coracaoMaos", "coração com as mãos", "heart sign with both hands", "fl100,100 ab-15,-15 el120,120 m:garra,garra"],
  ["vSorriso", "V de vitória no olho", "V-sign over one eye", "fl130,20 ab-10,30 el150,30 m:paz,aberta"],
  ["bracosEstrela", "braços em estrela", "arms flung out in a star", "fl130,130 ab70,70 el5,5 m:espalmada,espalmada"],
  ["maosQueixo", "mãos no queixo, sonhando", "hands clasped under the chin", "fl80,80 ab-20,-20 el150,150 m:aberta,aberta"],
  ["piscadela", "mão na cintura e dedo na boca", "hand on hip, finger to the lips", "fl110,15 ab-10,40 el150,110 m:apontar,aberta"]
], ["encantado", "piscando", "alegria", "olhosBrilhando", "sorrisoConfiante"]);
fam("Anime/Mecha (piloto)", "mecha", [B.cadeira, ["cockpit", "no cockpit, inclinado", "leaning in the cockpit seat", "hf95,95 kf75,75 sf20 hp-8"], B.emPe, B.joelho], [
  ["manches", "nas duas alavancas", "gripping both control sticks", "fl55,55 ab10,10 el80,80 m:segurar,segurar"],
  ["empurraAlavanca", "empurrando a alavanca", "shoving one lever forward", "fl80,40 ab10,10 el20,90 m:segurar,segurar"],
  ["capacete", "segurando o capacete", "holding the helmet at the side", "fl20,10 ab20,10 el90,10 m:segurar,relaxada"],
  ["saudacao", "batendo continência", "saluting", "fl100,5 ab50,10 el140,10 m:espalmada,relaxada"],
  ["painel", "teclando o painel", "typing on the panel", "fl60,60 ab0,0 el100,100 wr-20,-20 m:aberta,aberta"]
], ["focoTotal", "serio", "determinacao", "esforco"]);
fam("Anime/Samurai", "samurai", [B.base, ["iai", "agachado para o iai", "crouched for a quick draw", "sf25 hf75,10 kf100,40 ha20,20"], B.joelho, B.lado, ["seiza", "em seiza (sentado sobre os pés)", "seated in seiza", "hf10,10 kf150,150"]], [
  ["mainAlta", "espada acima da cabeça", "katana raised overhead", "fl165,165 ab-8,-8 el35,35 m:segurar,segurar", "katana"],
  ["guardaMedia", "espada na guarda média", "katana in middle guard", "fl50,55 ab-10,-5 el70,60 m:segurar,segurar", "katana"],
  ["desembainha", "desembainhando", "drawing the sword from the hip", "fl20,30 ab-20,-10 el100,70 st-25 m:segurar,segurar", "katana"],
  ["corteLado", "corte para o lado", "sweeping slash to the side", "fl80,80 ab70,30 el10,40 st40 m:segurar,segurar", "katana"],
  ["embainhada", "espada embainhada, mão no cabo", "hand resting on the sheathed sword", "fl10,30 ab10,-15 el20,90 m:relaxada,segurar"]
], ["serio", "olharFrio", "focoTotal", "determinacao", "calmo"]);
fam("Anime/Ninja", "ninja", [B.agachado, ["parede", "colado na parede", "flattened against a wall", "sf-5 bp-4 hf5,15 kf10,25 hy60"], ["salto", "em salto mortal", "mid-flip", "bl4 sf40 hf120,120 kf140,140"], ["telhado", "agachado no telhado", "perched low on a rooftop", "sf45 hf120,60 kf150,110 ha25,20"], B.corrida], [
  ["selo", "fazendo o selo de mãos", "forming a hand seal", "fl70,70 ab-10,-10 el110,110 m:apontar,apontar"],
  ["kunai", "kunai na mão", "holding a kunai ready", "fl70,20 ab20,20 el90,60 m:segurar,espalmada", "kunai"],
  ["shuriken", "atirando shuriken", "flinging a shuriken", "fl95,20 ab-20,30 el10,90 st30 m:aberta,punho"],
  ["silencio", "dedo nos lábios", "finger to the masked lips", "fl110,30 ab-10,20 el150,90 m:apontar,punho"],
  ["bracosTras", "braços para trás", "arms trailing behind", "fl-50,-50 ab20,20 el10,10 m:aberta,aberta"]
], ["focoTotal", "serio", "olharFrio", "determinacao"]);
fam("Anime/Transformação", "transf", [B.pontaPes, ["flutuando", "flutuando", "floating", "bl3 hf20,10 kf40,30 af40,40"], ["arqueado", "arqueado", "arched back", "sf-25 bp-8 hf10,-5 kf15,10 hp-25"], ["joelhoCurvado", "encolhido", "curled up", "bl2 sf45 hf110,110 kf130,130"]], [
  ["bracosCruzadosAlto", "braços cruzados acima", "arms crossed overhead", "fl165,165 ab-15,-15 el30,30 m:espalmada,espalmada"],
  ["abrindo", "abrindo os braços", "arms bursting open", "fl100,100 ab100,100 el5,5 m:espalmada,espalmada"],
  ["joiaPeito", "joia no peito", "pendant clutched to the chest", "fl50,50 ab-25,-25 el130,130 m:garra,garra"],
  ["umBracoAlto", "um braço ao céu", "one arm reaching to the sky", "fl175,30 ab10,40 el0,50 m:espalmada,aberta"],
  ["giraBracos", "braços em espiral", "arms spiraling around", "fl130,40 ab40,90 el40,30 ar40,-30 m:aberta,aberta"]
], ["olhosBrilhando", "encantado", "focoTotal", "alegria"]);
fam("Anime/Vilão", "vilao", [B.emPe, B.pesoLado, ["trono", "largado no trono", "slouched on a throne", "hf85,85 kf80,60 sf-12 ha15,25 bp-6"], ["flutuaAlto", "pairando", "hovering", "bl3 hf10,25 kf20,45"], ["inclinadoSobre", "inclinado sobre a vítima", "looming over", "sf30 hp20 hf10,10 kf10,10"]], [
  ["risadaMaoRosto", "risada com a mão no rosto", "maniacal laugh, hand over face", "fl130,20 ab-10,40 el150,40 wr40,0 m:garra,relaxada"],
  ["bracosAbertosRindo", "braços abertos, rindo", "arms spread in triumph", "fl80,80 ab80,80 el25,25 m:garra,garra"],
  ["dedoChamando", "chamando com o dedo", "beckoning with one finger", "fl80,10 ab10,20 el90,20 pr-90,0 m:apontar,relaxada"],
  ["queixoMao", "queixo na mão, entediado", "chin on hand, bored", "fl90,10 ab-15,10 el150,15 m:punho,relaxada", "trono"],
  ["energiaMao", "energia na palma", "dark energy in an open palm", "fl80,10 ab20,15 el90,15 pr90,0 m:garra,relaxada"]
], ["sorrisoMaligno", "malicia", "arrogante", "olharFrio", "tedio"]);
fam("Anime/Power-up", "powerUp", [B.baixa, B.base, ["gritando", "gritando, curvado", "hunched and screaming", "sf35 hf40,40 kf50,50 ha25,25"], ["costasArqueadas", "costas arqueadas", "back arched, roaring", "sf-30 bp-6 hf15,15 kf25,25 hp-35"]], [
  ["punhosBaixo", "punhos para baixo, tensos", "fists clenched down at the sides", "fl15,15 ab25,25 el20,20 m:punho,punho"],
  ["punhosPeito", "punhos no peito", "fists drawn to the chest", "fl60,60 ab10,10 el140,140 m:punho,punho"],
  ["bracosAbertosBaixo", "braços abertos para baixo", "arms flared down and out", "fl20,20 ab50,50 el15,15 m:garra,garra"],
  ["maosCabeca", "mãos na cabeça", "hands clutching the head", "fl150,150 ab40,40 el130,130 m:garra,garra"]
], ["gritoDeGuerra", "esforco", "furia", "raiva"]);

/* ===================== ARTES MARCIAIS ===================== */
fam("Artes marciais/Judô", "judo", [B.base, ["kumikata", "na pegada", "gripping the gi", "sf15 hf20,15 kf30,25 ha20,20"], ["ippon", "girando o quadril para o arremesso", "turning in for a throw", "st40 pt60 sf25 hf40,30 kf60,40"], ["perna", "varrendo a perna", "sweeping a leg", "hf-10,40 ha10,30 kf10,10 sf10"], B.joelho], [
  ["golaManga", "gola e manga", "one hand on the collar, one on the sleeve", "fl80,60 ab10,20 el80,60 m:segurar,segurar"],
  ["puxaManga", "puxando a manga", "pulling the sleeve down", "fl40,80 ab30,10 el30,90 m:segurar,segurar"],
  ["ombroArremesso", "braço no ombro do outro", "arm hooked over a shoulder", "fl130,60 ab20,20 el100,70 ar-30,0 m:segurar,segurar"],
  ["reverencia", "reverência", "bowing", "sf45 hp15 fl10,10 ab0,0 el5,5 m:relaxada,relaxada"],
  ["guardaAberta", "mãos abertas na guarda", "open hands in guard", "fl70,70 ab20,20 el80,80 m:garra,garra"]
], ["focoTotal", "esforco", "serio", "determinacao"]);
fam("Artes marciais/Jiu-jítsu", "jiu", [["guarda", "deitado na guarda", "on the back in guard", "bp-80 hf100,100 kf90,90 ha30,30 sf20"], ["montada", "na montada", "in full mount", "hf10,10 kf130,130 ha40,40 sf20"], ["meiaGuarda", "de lado no chão", "on the side on the mat", "br70 bp-20 hf70,40 kf90,60"], ["joelhoBarriga", "joelho na barriga", "knee on belly", "hf20,95 kf130,80 sf25 ha10,20"], ["quatroApoios", "em quatro apoios", "on all fours", "bp70 sf10 hf80,80 kf90,90"]], [
  ["golaDupla", "segurando a gola", "gripping the lapel with both hands", "fl70,70 ab0,0 el100,100 m:segurar,segurar"],
  ["estrangula", "braço em estrangulamento", "arm locked in a choke", "fl110,80 ab-10,10 el140,120 m:punho,segurar"],
  ["base", "mãos no tatame", "hands posted on the mat", "fl30,40 ab30,30 el10,10 m:espalmada,espalmada"],
  ["chave", "puxando um braço", "pulling an arm into a lock", "fl60,60 ab-20,-20 el70,70 m:segurar,segurar"]
], ["esforco", "focoTotal", "serio"], V3, { obj: "tatame" });
fam("Artes marciais/Taekwondo", "tkd", [B.lado, ["chuteFrente", "chute frontal", "front snap kick", "hf-5,100 kf5,10 af10,30 sf-10"], ["chuteLado", "chute lateral", "side kick", "br-20 hf0,90 ha5,60 kf10,5 st-40"], ["chuteGiro", "chute giratório", "spinning hook kick", "st60 pt60 hf5,95 ha0,40 kf10,30 sf-10"], ["saltoChute", "voadora", "flying kick", "bl4 hf100,30 kf10,100"]], [
  ["guarda", "guarda alta", "high guard", "fl60,70 ab20,20 el110,110 m:punho,punho"],
  ["bracoBalanco", "braço de contrapeso", "arms swinging for balance", "fl-30,80 ab40,40 el30,60 m:punho,punho"],
  ["bloqueio", "bloqueio para baixo", "low block", "fl30,70 ab30,10 el10,120 m:punho,punho"],
  ["tecaoMao", "faca de mão", "knife-hand strike", "fl90,40 ab40,10 el10,110 m:espalmada,punho"]
], ["focoTotal", "gritoDeGuerra", "determinacao"]);
fam("Artes marciais/Kung fu (animais)", "kungfu", [["cavalo", "na base do cavalo", "in horse stance", "hf70,70 kf80,80 ha40,40 sf5"], ["garca", "num pé (garça)", "one-legged crane stance", "hf5,90 kf5,110 af10,30"], ["arco", "na base do arco", "in bow stance", "hf45,-15 kf60,5 ha20,15 hr10,-15"], ["gato", "na base do gato", "in cat stance", "hf40,15 kf70,50 af30,-10 ha10,10"], ["serpente", "baixo, quase no chão", "low serpent stance", "sf20 hf120,10 kf140,10 ha40,50 hr30,-20"]], [
  ["tigre", "garras de tigre", "tiger claws", "fl90,60 ab20,30 el60,100 m:garra,garra"],
  ["garcaBico", "bico de garça", "crane beak hands", "fl150,-30 ab60,60 el10,10 wr80,80 m:pinca,pinca"],
  ["louva", "louva-a-deus", "praying-mantis hooks", "fl90,70 ab10,10 el100,110 wr80,80 m:pinca,pinca"],
  ["cobra", "mão de cobra", "snake-head hand", "fl80,30 ab10,20 el20,120 wr-30,0 m:apontar,espalmada"],
  ["dragao", "garras de dragão", "dragon claws, one high one low", "fl140,40 ab20,30 el30,70 m:garra,garra"],
  ["macaco", "macaco coçando", "monkey style, scratching", "fl150,40 ab40,20 el140,110 m:garra,pinca"]
], ["focoTotal", "serio", "calmo", "determinacao"]);
fam("Artes marciais/Muay thai", "muay", [B.base, ["joelhada", "joelhada", "driving a knee up", "hf-5,110 kf10,130 af0,20 bp-10"], ["chuteCanela", "chute com a canela", "roundhouse with the shin", "st45 pt45 hf5,85 ha5,50 kf10,20"], ["teep", "chute empurrando", "push kick (teep)", "bp-15 hf0,95 kf5,10 af0,-20"]], [
  ["guarda", "guarda alta", "high guard", "fl70,70 ab10,10 el130,130 m:punho,punho"],
  ["clinch", "clinch na nuca", "clinching the neck", "fl110,110 ab-10,-10 el100,100 m:segurar,segurar"],
  ["cotovelo", "cotovelada", "elbow slash", "fl90,40 ab70,20 el150,110 ar60,0 m:punho,punho"],
  ["wai", "mãos juntas (wai kru)", "palms together, wai kru", "fl70,70 ab-20,-20 el130,130 m:espalmada,espalmada"]
], ["focoTotal", "gritoDeGuerra", "esforco"]);
fam("Artes marciais/Esgrima histórica", "esgrimaH", [["estocada", "na estocada", "in a deep lunge", "hf80,-20 kf85,5 ha10,15"], ["guardaAlta", "guarda alta (ochs)", "high ox guard", "hf20,-8 kf30,15 st-15"], B.lado, ["recuando", "recuando", "stepping back", "hf-10,25 kf10,35 bp-5"]], [
  ["espadaLonga", "espada longa acima", "longsword held high", "fl150,150 ab20,0 el70,60 m:segurar,segurar", "espada"],
  ["rapiera", "rapieira estendida", "rapier extended", "fl90,-10 ab0,40 el0,90 m:segurar,aberta", "espada"],
  ["broquel", "escudo pequeno à frente", "buckler forward", "fl70,85 ab20,0 el90,10 m:segurar,segurar", "escudo"],
  ["saudacao", "saudação com a espada", "sword salute", "fl110,10 ab-5,20 el150,20 m:segurar,relaxada", "espada"]
], ["focoTotal", "orgulho", "serio"]);
fam("Artes marciais/Kendô", "kendo", [["chudan", "base do kendô", "kendo stance", "hf15,-5 kf15,8 af0,20"], ["fumikomi", "pisando forte", "stomping in", "hf45,-10 kf30,15 bp6"], ["sonkyo", "agachado (sonkyo)", "squatting in sonkyo", "hf120,120 kf150,150 ha35,35 af40,40"]], [
  ["men", "golpe na cabeça", "men strike", "fl120,110 ab-5,-5 el10,15 m:segurar,segurar", "katana"],
  ["kote", "golpe no punho", "kote strike", "fl80,75 ab-5,-5 el10,20 m:segurar,segurar", "katana"],
  ["jodan", "espada no alto", "jodan, sword overhead", "fl170,170 ab-5,-5 el60,60 m:segurar,segurar", "katana"],
  ["nukiDo", "corte no tronco", "do strike across the body", "fl70,70 ab30,0 el30,30 st40 m:segurar,segurar", "katana"]
], ["gritoDeGuerra", "focoTotal"]);
fam("Artes marciais/Capoeira", "capoeira", [["ginga", "na ginga", "in the ginga", "hf50,-10 kf60,10 ha20,20 sf20"], ["meiaLua", "meia-lua de frente", "half-moon kick", "hf0,85 ha5,70 kf10,5 st-20"], ["au", "no aú (estrela)", "cartwheeling", "br80 bl2 hf10,10 ha50,50"], ["negativa", "na negativa", "low dodge (negativa)", "sf20 hf120,20 kf150,10 ha20,30 bp20"], ["cocorinha", "na cocorinha", "squatting low (cocorinha)", "hf130,130 kf150,150 ha30,30 sf35"]], [
  ["protege", "braço protegendo o rosto", "arm shielding the face", "fl110,20 ab-10,30 el130,30 m:aberta,aberta"],
  ["maoChao", "mão no chão", "one hand on the ground", "fl20,60 ab20,30 el20,10 m:aberta,espalmada"],
  ["bracosSoltos", "braços soltos", "loose swinging arms", "fl40,-20 ab30,30 el50,30 m:aberta,aberta"],
  ["berimbau", "tocando berimbau", "playing the berimbau", "fl70,40 ab10,20 el90,100 m:segurar,segurar", "berimbau"]
], ["alegria", "focoTotal", "sorrisoConfiante"]);

/* ===================== DANÇAS DO MUNDO ===================== */
const dancas = [
  ["flamenco", "Flamenco", [["zapateado", "batendo o pé", "stamping", "hf30,-5 kf40,10 sf-10 bp-4"], ["arqueada", "arqueada", "back arched", "sf-22 hf10,0 kf10,15 hp-15"], ["giro", "girando", "turning", "st35 pt30 hf15,0 kf25,10"]],
    [["bracosAlto", "braços curvos no alto", "arms curved overhead", "fl160,150 ab30,30 el60,70 wr40,40 m:garra,garra"], ["saia", "segurando a saia", "lifting the skirt", "fl10,30 ab30,40 el60,40 m:segurar,segurar"], ["palmas", "palmas (palmas flamencas)", "clapping palmas", "fl80,80 ab-10,-10 el110,110 m:espalmada,espalmada"], ["umAlto", "um braço alto, outro na cintura", "one arm high, one at the waist", "fl160,20 ab30,40 el50,110 m:garra,aberta"], ["castanholas", "castanholas", "castanets out to the sides", "fl100,100 ab60,60 el80,80 m:segurar,segurar"]]],
  ["hula", "Hula", [["joelhosMoles", "joelhos dobrados, quadril de lado", "knees soft, hip swayed", "hf20,20 kf30,30 ss-15 pt10"], ["passoLado", "passo de lado", "side step", "ha20,0 hf15,10 kf25,20 ss10"], ["ajoelhado", "ajoelhada", "kneeling hula", "hf5,5 kf125,125"]],
    [["ondas", "mãos em ondas", "hands rippling like waves", "fl80,80 ab60,60 el20,20 wr30,-30 m:espalmada,espalmada"], ["chuva", "chuva caindo", "rain falling from above", "fl150,150 ab20,20 el40,40 wr-30,-30 m:aberta,aberta"], ["flor", "flor na orelha", "a flower at the ear", "fl130,30 ab-10,60 el150,10 m:pinca,espalmada"], ["remando", "remando", "paddling gesture", "fl60,60 ab20,-10 el40,40 st30 m:espalmada,espalmada"]]],
  ["bollywood", "Bollywood", [["quadril", "quadril para o lado", "hip popped out", "ss-15 pt15 hf10,-5 kf20,5"], ["pontaPe", "na ponta do pé", "on tiptoe", "af40,40 hf20,5 kf30,10"], ["passo", "passo largo", "big step", "hf35,-15 kf25,15 ha15,15"]],
    [["lampada", "trocando a lâmpada", "screwing in a light bulb", "fl170,170 ab20,20 el10,10 wr40,40 m:garra,garra"], ["ombroOmbro", "ombros sacudindo", "shoulder shimmy", "fl40,40 ab70,70 el90,90 se0.5,0 m:espalmada,espalmada"], ["mudraPeito", "mudra no peito", "mudra at the chest", "fl70,20 ab-10,40 el130,60 m:pinca,pinca"], ["apontaCeu", "apontando para cima e para baixo", "pointing up and down", "fl170,-20 ab20,30 el0,10 m:apontar,apontar"]]],
  ["irlandesa", "Irlandesa", [["pulo", "pulo com pernas retas", "leaping straight-legged", "bl3 hf20,-30 kf0,30 af40,40"], ["cruzado", "pés cruzados na ponta", "crossed feet on toes", "hf5,10 ha-12,-8 af40,40"], ["chute", "chute para trás", "kicking a heel back", "hf5,-20 kf5,110 af40,40"]],
    [["bracosRetos", "braços retos ao lado", "arms rigid at the sides", "fl0,0 ab5,5 el0,0 m:punho,punho"], ["maosQuadril", "mãos na cintura", "hands on the hips", "fl20,20 ab40,40 el110,110 m:aberta,aberta"], ["bracoBraco", "braços dados", "arms linked out to the side", "fl40,40 ab70,70 el90,90 m:segurar,segurar"]]],
  ["cossaco", "Cossaco", [["agachadoChute", "agachado chutando", "squat kick (prisyadka)", "hf120,10 kf150,0 ha20,10 sf10"], ["saltoAberto", "salto de pernas abertas", "straddle leap", "bl4 hf80,80 ha60,60 kf0,0"], ["agachado", "agachado", "deep squat", "hf130,130 kf150,150 ha20,20"]],
    [["bracosCruzados", "braços cruzados na frente", "arms folded in front", "fl90,90 ab-30,-30 el110,110 m:punho,punho"], ["bracosAbertos", "braços abertos", "arms wide", "fl80,80 ab90,90 el0,0 m:espalmada,espalmada"], ["maoNuca", "mão atrás da cabeça", "one hand behind the head", "fl150,60 ab70,40 el140,40 m:aberta,espalmada"]]],
  ["axe", "Axé", [["rebolando", "rebolando", "rolling the hips", "hf20,10 kf35,25 ss15 pt20 sf10"], ["pulando", "pulando", "bouncing", "bl2 hf40,40 kf70,70"], ["descendo", "descendo até o chão", "dropping low", "hf120,120 kf140,140 ha40,40 sf20"]],
    [["maosAlto", "mãos para cima", "hands up high", "fl160,160 ab30,30 el20,20 m:espalmada,espalmada"], ["apontaChao", "apontando o chão", "pointing down", "fl30,30 ab20,20 el10,10 m:apontar,apontar"], ["girandoBraco", "girando o braço", "windmilling one arm", "fl170,-10 ab40,30 el10,30 m:aberta,aberta"], ["maosJoelhos", "mãos nos joelhos", "hands on the knees", "fl60,60 ab10,10 el20,20 m:espalmada,espalmada"]]],
  ["funk", "Funk", [["quadradinho", "quadradinho", "hips squared low", "hf90,90 kf90,90 ha45,45 sf25"], ["passinho", "passinho", "quick footwork step", "hf30,-10 kf45,20 hr20,-20 af20,10"], ["inclinado", "inclinado com joelhos abertos", "leaning with knees open", "sf30 hf60,60 kf70,70 ha40,40"]],
    [["maosJoelhos", "mãos nos joelhos", "hands on the knees", "fl60,60 ab20,20 el20,20 m:espalmada,espalmada"], ["bracosLado", "braços balançando", "arms swinging out", "fl40,-20 ab60,60 el40,40 m:punho,punho"], ["dedoAlto", "dedo pra cima", "finger pointing up", "fl160,20 ab20,30 el10,90 m:apontar,punho"], ["cotovelos", "cotovelos para cima", "elbows flapping up", "fl60,60 ab80,80 el140,140 m:punho,punho"]]],
  ["valsa", "Valsa", [["passo", "passo de valsa", "waltz step", "hf20,-10 kf10,5 af10,20"], ["giro", "girando", "rotating", "st20 pt30 hf10,-10 kf10,10 af20,20"], ["inclina", "inclinada para trás", "leaning back in the turn", "sf-20 bp-6 hf10,0 kf10,10 hp-10 hy40"]],
    [["parAberto", "posição de par (sem par)", "closed dance frame, partner absent", "fl80,60 ab60,30 el70,90 m:segurar,espalmada"], ["vestido", "segurando o vestido", "holding up a gown", "fl10,60 ab30,60 el50,90 m:segurar,segurar"], ["bracoAberto", "um braço aberto", "one arm opened gracefully", "fl70,30 ab90,30 el20,100 m:garra,espalmada"]]],
  ["jazz", "Jazz", [["jazzWalk", "passo de jazz", "jazz walk", "hf30,-10 kf40,20 af20,30 sf10"], ["layout", "inclinada de lado", "side layout", "ss35 hf10,0 ha0,45 kf0,0"], ["kick", "chute alto", "high kick", "hf5,120 kf5,0 af20,40 bp-5"]],
    [["jazzHands", "jazz hands", "jazz hands", "fl70,70 ab60,60 el90,90 m:espalmada,espalmada"], ["chapeu", "segurando o chapéu", "tipping a hat", "fl150,10 ab20,20 el130,20 m:pinca,espalmada"], ["bracosV", "braços em V", "arms in a V", "fl150,150 ab50,50 el0,0 m:espalmada,espalmada"], ["ombro", "mão no ombro", "hand on the shoulder", "fl70,40 ab-10,70 el150,20 m:aberta,garra"]]],
  ["sapateado", "Sapateado", [["calcanhar", "batendo o calcanhar", "heel tap", "hf20,-5 kf10,10 af-30,10"], ["ponta", "batendo a ponta", "toe tap", "hf30,0 kf50,10 af40,10"], ["shuffle", "arrastando o pé", "shuffle step", "hf35,5 kf60,15 af20,0 sf10"]],
    [["bracosSoltos", "braços soltos", "loose arms", "fl20,-10 ab30,30 el40,30 m:aberta,aberta"], ["bengala", "girando a bengala", "twirling a cane", "fl80,10 ab30,20 el60,30 m:segurar,espalmada"], ["maosCintura", "mãos na cintura", "hands at the waist", "fl20,20 ab40,40 el110,110 m:aberta,aberta"]]],
  ["aereo", "Dança aérea (tecido)", [["pendurado", "pendurado no tecido", "hanging from the silks", "bl4 hf20,40 kf30,80"], ["split", "espacate no ar", "aerial splits", "bl4 hf90,-60 kf0,0"], ["invertido", "de cabeça para baixo", "inverted", "bl4 bp180 hf40,40 kf10,90"]],
    [["seguraAlto", "segurando no alto", "both hands gripping high", "fl175,175 ab0,0 el10,10 m:segurar,segurar"], ["umaMao", "uma mão no tecido", "one hand on the fabric", "fl175,80 ab0,90 el10,10 m:segurar,espalmada"], ["bracosAbertos", "braços abertos", "arms open", "fl90,90 ab90,90 el0,0 m:espalmada,espalmada"]]]
];
for (const [id, nome, bases, bracos] of dancas) fam("Dança/" + nome, "danca" + cap(id), bases, bracos, ["alegria", "encantado", "focoTotal", "sorrisoConfiante", "orgulho"]);

/* ===================== PROFISSÕES (cada uma com o objeto que combina) ===================== */
const profs = [
  ["medico", "Médico", "maca", [B.emPe, ["inclinado", "inclinado sobre o paciente", "leaning over the patient", "sf35 hf15,15 kf10,10"], B.cadeira], [["estetoscopio", "auscultando", "listening with a stethoscope", "fl70,20 ab-10,10 el90,30 m:segurar,relaxada"], ["prancheta", "lendo o prontuário", "reading a chart", "fl50,40 ab-10,10 el110,100 m:segurar,pinca"], ["luvas", "calçando as luvas", "pulling on gloves", "fl60,60 ab-10,-10 el100,90 m:pinca,espalmada"], ["exameOlho", "examinando com lanterninha", "checking with a penlight", "fl90,40 ab10,10 el60,90 m:segurar,espalmada"]]],
  ["bombeiro", "Bombeiro", "caminhaoBombeiro", [B.base, B.joelho, B.corrida], [["mangueira", "segurando a mangueira", "bracing the fire hose", "fl70,50 ab-10,10 el60,90 m:segurar,segurar"], ["machado", "machado erguido", "axe raised", "fl160,150 ab0,0 el40,40 m:segurar,segurar"], ["carregando", "carregando alguém no ombro", "carrying someone over the shoulder", "fl120,40 ab0,10 el120,90 m:segurar,segurar"], ["sinal", "sinalizando", "signaling the team", "fl170,10 ab20,10 el10,10 m:espalmada,relaxada"]]],
  ["policial", "Policial", "viatura", [B.emPe, B.base, ["abrigado", "abrigado atrás do carro", "crouched behind cover", "sf25 hf100,60 kf120,90"]], [["pare", "mão de pare", "stop hand", "fl90,10 ab10,10 el5,10 wr-80,0 m:espalmada,relaxada"], ["radio", "falando no rádio", "talking into a shoulder radio", "fl60,10 ab-10,10 el140,10 m:segurar,relaxada"], ["apito", "apitando e apontando", "whistling and pointing", "fl100,90 ab10,40 el150,0 m:pinca,apontar"], ["anotando", "anotando a multa", "writing a ticket", "fl50,40 ab-10,10 el110,100 m:segurar,pinca"]]],
  ["chef", "Chef", "fogao", [B.emPe, ["balcao", "inclinado no balcão", "leaning on the counter", "sf25 hf20,20 kf10,10"], B.pesoLado], [["frigideira", "virando a frigideira", "flipping a pan", "fl60,20 ab10,10 el70,30 wr30,0 m:segurar,relaxada", "fogao"], ["provando", "provando com a colher", "tasting from a spoon", "fl110,30 ab-10,10 el150,90 m:segurar,segurar", "fogao"], ["cortando", "cortando na tábua", "chopping on a board", "fl50,50 ab-5,10 el100,90 m:segurar,espalmada", "balcao"], ["perfeito", "gesto de perfeito", "chef's kiss", "fl120,10 ab-10,10 el150,10 m:pinca,relaxada"]]],
  ["mecanico", "Mecânico", "carro", [B.agachado, ["sobCarro", "deitado sob o carro", "lying under the car", "bp-90 hf20,40 kf30,70"], ["capo", "inclinado no capô", "bent over the engine bay", "sf55 hf20,20 kf5,5"]], [["chave", "apertando com a chave", "turning a wrench", "fl90,70 ab-10,10 el60,60 m:segurar,segurar"], ["limpaMaos", "limpando as mãos", "wiping hands on a rag", "fl40,40 ab-10,-10 el90,90 m:segurar,aberta"], ["lanterna", "iluminando", "shining a flashlight", "fl100,50 ab10,10 el20,90 m:segurar,espalmada"]]],
  ["pedreiro", "Pedreiro", "betoneira", [B.agachado, B.emPe, ["inclinado", "inclinado", "bent forward", "sf50 hf20,20 kf10,10"]], [["colher", "assentando tijolo", "laying a brick with a trowel", "fl60,40 ab10,10 el50,90 m:segurar,segurar"], ["carrinho", "empurrando o carrinho de mão", "pushing a wheelbarrow", "fl30,30 ab10,10 el20,20 m:segurar,segurar"], ["nivel", "conferindo o nível", "checking a level", "fl80,80 ab0,0 el80,80 m:segurar,segurar"], ["saco", "carregando saco no ombro", "sack over the shoulder", "fl150,20 ab10,10 el120,20 m:segurar,relaxada"]]],
  ["agricultor", "Agricultor", "trator", [B.emPe, B.agachado, ["enxada", "curvado com a enxada", "bent over a hoe", "sf40 hf20,20 kf20,20"]], [["enxadaMao", "enxada", "swinging a hoe", "fl130,90 ab10,10 el30,40 m:segurar,segurar"], ["colhendo", "colhendo", "picking crops", "fl60,10 ab10,10 el20,90 m:pinca,segurar"], ["chapeu", "abanando com o chapéu", "fanning with a hat", "fl110,10 ab30,10 el130,10 m:segurar,relaxada"], ["semear", "semeando", "scattering seed", "fl70,20 ab50,10 el20,100 m:aberta,segurar"]]],
  ["garcom", "Garçom", "mesaBar", [B.emPe, B.passo, ["curvado", "curvado servindo", "bowing to serve", "sf25 hf10,10 kf10,10"]], [["bandeja", "bandeja no alto", "tray held high", "fl140,10 ab10,10 el90,10 wr-80,0 pr90,0 m:espalmada,relaxada"], ["servindo", "servindo o prato", "setting down a plate", "fl70,20 ab-10,10 el30,90 m:segurar,relaxada"], ["toalha", "toalha no braço", "napkin over the forearm", "fl30,10 ab-10,10 el90,10 m:relaxada,relaxada"], ["anotando", "anotando o pedido", "taking an order", "fl50,40 ab-10,10 el110,100 m:segurar,pinca"]]],
  ["professor", "Professor", "quadroNegro", [B.emPe, B.pesoLado, ["mesa", "apoiado na mesa", "leaning on the desk", "sf20 hf15,15 kf5,5"]], [["giz", "escrevendo na lousa", "writing on the board", "fl140,10 ab30,10 el60,20 m:pinca,relaxada"], ["livro", "lendo em voz alta", "reading aloud from a book", "fl60,60 ab-10,-10 el100,100 m:segurar,segurar"], ["perguntando", "fazendo uma pergunta", "posing a question, hand open", "fl80,10 ab30,10 el60,20 pr90,0 m:espalmada,relaxada"], ["oculos", "ajustando os óculos", "pushing up glasses", "fl120,20 ab-15,10 el150,20 m:pinca,segurar"]]],
  ["astronauta", "Astronauta", "naveEspacial", [["flutuando", "flutuando", "floating weightless", "bl3 hf30,50 kf40,70 sf10"], ["passoLua", "andando na lua", "bounding on the Moon", "bl2 hf40,-10 kf40,20"], ["preso", "preso pelo cabo", "tethered, drifting", "bl3 bp-40 hf10,30 kf20,40"]], [["capacete", "mãos no capacete", "hands on the helmet", "fl150,150 ab30,30 el110,110 m:espalmada,espalmada"], ["bandeira", "fincando a bandeira", "planting a flag", "fl90,70 ab10,10 el90,100 m:segurar,segurar"], ["painel", "ajustando o braço do painel", "adjusting a panel", "fl100,90 ab20,20 el40,40 m:segurar,segurar"], ["acena", "acenando para a Terra", "waving back at Earth", "fl150,20 ab40,10 el40,40 m:espalmada,relaxada"]]],
  ["mergulhador", "Mergulhador", "iate", [["nadando", "nadando de bruços", "swimming horizontal", "bp90 hf10,-10 kf20,10 af40,40"], ["sentadoBorda", "sentado na borda", "sitting on the boat edge", "hf80,80 kf80,80 sf20"], ["descendo", "descendo de pé", "sinking upright", "bl3 hf10,20 kf20,40"]], [["ok", "sinal de OK", "OK signal", "fl90,10 ab20,10 el60,20 m:pinca,relaxada"], ["mascara", "segurando a máscara", "holding the mask", "fl130,130 ab-10,-10 el150,150 m:segurar,segurar"], ["apontaFundo", "apontando para o fundo", "pointing to the deep", "fl40,10 ab10,10 el10,20 m:apontar,relaxada"]]],
  ["fotografo", "Fotógrafo", "cavalete", [B.agachado, B.joelho, B.lado, ["deitado", "deitado no chão", "lying prone for a low shot", "bp90 hf5,5 kf10,10"]], [["camera", "câmera no olho", "camera to the eye", "fl110,110 ab-10,10 el130,140 m:segurar,segurar"], ["olhaTela", "conferindo a tela", "checking the screen", "fl70,70 ab-10,-10 el110,110 m:segurar,segurar"], ["dirige", "dirigindo o modelo", "directing the model", "fl40,90 ab10,40 el90,20 m:segurar,espalmada"]]],
  ["pintor", "Pintor", "cavalete", [B.emPe, B.pesoLado, ["recuando", "recuando para olhar", "stepping back to look", "bp-6 hf-10,20 kf5,20 hp-10"]], [["pincel", "pincelando a tela", "painting on canvas", "fl90,40 ab10,20 el60,90 m:pinca,segurar", "cavalete"], ["polegar", "medindo com o polegar", "sizing up with a thumb", "fl90,10 ab0,10 el0,20 m:joinha,segurar"], ["rolo", "rolo na parede", "rolling paint on a wall", "fl150,140 ab0,0 el30,30 m:segurar,segurar"]]],
  ["musicoRua", "Músico de rua", "estanteMusica", [B.emPe, ["banquinho", "no banquinho", "on a stool", "hf90,90 kf90,90 sf8"], B.pesoLado], [["violao", "tocando violão", "strumming a guitar", "fl40,60 ab20,10 el110,60 m:pinca,garra", "violao"], ["chapeu", "estendendo o chapéu", "holding out a hat", "fl80,10 ab10,10 el20,20 pr90,0 m:segurar,relaxada"], ["trompete", "soprando trompete", "blowing a trumpet", "fl90,80 ab-10,-10 el130,120 m:segurar,segurar"], ["agradece", "agradecendo", "bowing thanks", "fl20,20 ab10,10 el80,10 sf40 m:espalmada,relaxada"]]]
];
for (const [id, nome, obj, bases, bracos] of profs) fam("Profissões/" + nome, "prof" + cap(id), bases, bracos, ["focoTotal", "serio", "concentradoLingua", "sorrisoConfiante", "esforco"], V5, { obj });

/* ===================== ROTINA DE CASA ===================== */
const casa = [
  ["banho", "Banho", "chuveiro", [B.emPe, ["inclinado", "inclinado sob o chuveiro", "head bowed under the shower", "sf20 hp30"], ["banheira", "na banheira", "reclining in the tub", "hf70,70 kf40,60 sf-30 bp-20"]], [["cabelo", "lavando o cabelo", "washing the hair", "fl150,150 ab40,40 el130,130 m:garra,garra"], ["esfregaBraco", "esfregando o braço", "scrubbing an arm", "fl60,40 ab-30,0 el120,30 m:espalmada,relaxada"], ["toalha", "secando com a toalha", "towelling off", "fl100,80 ab20,20 el120,90 m:segurar,segurar"], ["costas", "esfregando as costas", "scrubbing the back", "fl140,-30 ab40,30 el150,110 m:segurar,segurar"]]],
  ["cozinhar", "Cozinhar", "fogao", [B.emPe, B.pesoLado, ["agachadoForno", "agachado no forno", "crouched at the oven", "hf110,110 kf130,130 sf20"]], [["mexe", "mexendo a panela", "stirring the pot", "fl50,40 ab10,20 el90,100 m:segurar,segurar"], ["forno", "tirando do forno", "taking a tray out", "fl70,70 ab0,0 el40,40 m:segurar,segurar"], ["temperando", "temperando", "seasoning with a pinch", "fl90,30 ab10,10 el60,90 m:pinca,segurar"], ["lavaLouca", "lavando louça", "washing dishes", "fl50,50 ab0,0 el90,90 m:segurar,espalmada", "pia"]]],
  ["limpar", "Limpar a casa", "aspirador", [B.emPe, ["curvado", "curvado", "bent over", "sf50 hf20,20 kf10,10"], B.ajoelhado], [["vassoura", "varrendo", "sweeping", "fl70,40 ab0,10 el60,90 st-25 m:segurar,segurar"], ["aspirando", "passando aspirador", "vacuuming", "fl40,20 ab10,10 el20,10 m:segurar,relaxada", "aspirador"], ["janela", "limpando a janela", "wiping a window", "fl130,20 ab40,10 el40,90 m:espalmada,relaxada"], ["esfregando", "esfregando o chão", "scrubbing the floor", "fl60,60 ab10,10 el20,20 m:espalmada,espalmada"]]],
  ["vestir", "Vestir-se", "guardaRoupa", [B.emPe, ["umPe", "num pé, pondo a calça", "on one foot pulling on trousers", "hf5,80 kf5,90 sf20"], B.cadeira], [["camiseta", "vestindo a camiseta", "pulling a shirt over the head", "fl160,160 ab10,10 el110,110 m:segurar,segurar"], ["gravata", "dando nó na gravata", "knotting a tie", "fl80,80 ab-20,-20 el140,140 m:pinca,pinca"], ["sapato", "amarrando o sapato", "tying a shoe", "fl40,40 ab0,0 el40,40 sf40 m:pinca,pinca"], ["ziper", "fechando o zíper das costas", "zipping up the back", "fl150,-40 ab30,30 el160,120 m:pinca,segurar"]]],
  ["maquiagem", "Maquiagem", "lavatorio", [B.emPe, ["espelho", "inclinado ao espelho", "leaning into the mirror", "sf25 hf15,15 kf5,5"], B.cadeira], [["batom", "passando batom", "applying lipstick", "fl110,30 ab-10,10 el150,90 m:segurar,segurar"], ["rimel", "passando rímel", "applying mascara", "fl120,20 ab0,10 el150,60 m:pinca,segurar"], ["po", "passando pó", "dabbing on powder", "fl110,60 ab20,-10 el140,110 m:segurar,segurar"], ["cabelo", "prendendo o cabelo", "tying up the hair", "fl160,160 ab50,50 el130,130 m:pinca,segurar"]]],
  ["celular", "Celular", null, [B.emPe, B.cadeira, ["sofa", "largado no sofá", "slumped on the sofa", "hf80,80 kf80,70 sf-15 bp-15"], ["deitadoBrucos", "de bruços na cama", "lying on the stomach", "bp90 hf0,10 kf80,60"]], [["rolando", "rolando a tela", "scrolling", "fl60,20 ab-10,10 el110,40 m:segurar,relaxada"], ["selfie", "tirando selfie", "taking a selfie", "fl130,20 ab20,10 el20,40 m:segurar,paz"], ["ligacao", "falando ao telefone", "on a call", "fl60,20 ab-10,10 el150,40 m:segurar,relaxada"], ["digitando", "digitando com os polegares", "texting with both thumbs", "fl50,50 ab-10,-10 el110,110 m:segurar,segurar"]]],
  ["computador", "Computador", "computador", [B.cadeira, ["largado", "largado na cadeira", "slouched in the chair", "hf80,80 kf70,70 sf-10 bp-10"], ["curvado", "curvado na tela", "hunched at the screen", "hf95,95 kf90,90 sf25 hp10"]], [["teclando", "digitando", "typing", "fl50,50 ab0,0 el90,90 wr-10,-10 m:aberta,aberta"], ["mouse", "mão no mouse", "hand on the mouse", "fl50,20 ab0,10 el90,90 m:garra,relaxada"], ["espreguica", "espreguiçando", "stretching at the desk", "fl170,170 ab20,20 el20,20 m:punho,punho"], ["frustrado", "mãos na cabeça", "hands in the hair", "fl150,150 ab40,40 el140,140 m:garra,garra"]]],
  ["criancas", "Cuidar de crianças", "berco", [B.emPe, B.agachado, B.chao], [["colo", "bebê no colo", "cradling a baby", "fl50,50 ab-30,-30 el110,110 m:segurar,segurar"], ["mamadeira", "dando mamadeira", "bottle-feeding", "fl60,40 ab-20,-20 el120,100 m:segurar,segurar"], ["levanta", "levantando a criança", "lifting a child up", "fl130,130 ab10,10 el40,40 m:segurar,segurar"], ["brincaAviao", "fazendo aviãozinho", "airplane spoon feeding", "fl90,20 ab10,10 el70,90 m:segurar,relaxada"]]],
  ["pets", "Pets", null, [B.agachado, B.emPe, B.joelho], [["carinho", "fazendo carinho", "petting a dog", "fl40,10 ab10,10 el20,20 m:espalmada,relaxada"], ["coleira", "segurando a coleira", "holding the leash", "fl20,10 ab10,10 el60,20 m:segurar,relaxada"], ["bolinha", "jogando a bolinha", "throwing a ball", "fl160,-20 ab20,20 el60,20 m:aberta,relaxada"], ["gato", "gato no colo", "a cat in the arms", "fl50,50 ab-30,-30 el120,120 m:espalmada,espalmada"]]]
];
for (const [id, nome, obj, bases, bracos] of casa) fam("Casa/" + nome, "casa" + cap(id), bases, bracos, ["calmo", "alegria", "concentradoLingua", "tedio", "sorrisoConfiante"], V5, obj ? { obj } : null);

/* ===================== ESPORTES ===================== */
const esportes = [
  ["ginastica", "Ginástica", [["ponte", "em ponte", "back bridge", "bp-160 sf-40 hf-20,-20 kf80,80"], ["parada", "parada de mão", "handstand", "bp180 hf0,0 kf0,0"], ["espacate", "espacate", "splits", "hf90,-90 kf0,0"], ["vela", "vela (avião)", "arabesque balance", "bp60 hf0,-80 kf0,0"]], [["bracosAlto", "braços ao alto", "arms up", "fl175,175 ab10,10 el0,0 m:espalmada,espalmada"], ["bracosLado", "braços abertos", "arms wide", "fl90,90 ab90,90 el0,0 m:espalmada,espalmada"], ["maosChao", "mãos no chão", "hands on the floor", "fl170,170 ab10,10 el0,0 m:espalmada,espalmada"]]],
  ["surfe", "Surfe", [["remando", "deitado remando", "paddling prone", "bp90 hf0,0 kf20,20"], ["dropando", "levantando na prancha", "popping up", "hf100,20 kf120,60 sf30"], ["manobra", "na manobra", "carving", "hf50,30 kf70,40 ha20,20 st40 br10"]], [["bracosRemada", "braçada", "paddle stroke", "fl150,-20 ab10,20 el10,30 m:espalmada,espalmada"], ["equilibrio", "braços de equilíbrio", "arms out balancing", "fl60,90 ab70,60 el20,10 m:espalmada,espalmada"], ["shaka", "hang loose", "shaka sign", "fl100,40 ab30,30 el60,60 m:joinha,aberta"]]],
  ["escalada", "Escalada", [["agarrado", "agarrado à parede", "clinging to the wall", "sf-10 hf70,30 kf90,60 ha40,30"], ["esticado", "esticando-se", "stretching up for a hold", "hf20,60 kf20,90 ha20,40 hp-30"], ["pendurado", "pendurado", "dangling", "bl3 hf20,20 kf30,30"]], [["agarraAlto", "mão bem acima", "reaching high for a hold", "fl175,120 ab10,30 el0,60 m:garra,garra"], ["magnesio", "pegando magnésio", "dipping in chalk", "fl-20,120 ab20,30 el90,60 m:garra,garra"], ["duasMaos", "duas mãos na agarra", "both hands on one hold", "fl160,160 ab-5,-5 el30,30 m:garra,garra"]]],
  ["natacao", "Natação", [["crawl", "nadando crawl", "freestyle stroke", "bp90 hf10,-10 kf20,10 br20"], ["costas", "nadando de costas", "backstroke", "bp-90 hf10,-10 kf10,20"], ["largada", "na largada", "on the starting block", "sf80 hf100,100 kf40,40"]], [["bracada", "braçada", "mid-stroke", "fl170,-20 ab10,20 el20,40 m:espalmada,espalmada"], ["borboleta", "braços de borboleta", "butterfly arms", "fl120,120 ab50,50 el20,20 m:espalmada,espalmada"], ["bracosTras", "braços para trás", "arms swept back", "fl-40,-40 ab20,20 el0,0 m:espalmada,espalmada"]]],
  ["atletismo", "Atletismo", [["largada", "na largada baixa", "in the starting blocks", "hf120,60 kf120,100 sf40 bp20"], ["salto", "saltando sobre a barreira", "hurdling", "bl3 hf95,-20 kf5,110 sf30"], ["arremesso", "girando para arremessar", "spinning to throw", "st60 pt40 hf40,20 kf50,30"]], [["maosChao", "dedos no chão", "fingertips on the track", "fl80,80 ab10,10 el0,0 m:espalmada,espalmada"], ["corrida", "braços de corrida", "sprinting arms", "fl80,-40 ab10,10 el90,90 m:espalmada,espalmada"], ["peso", "peso no pescoço", "shot put at the neck", "fl110,60 ab50,20 el150,30 m:garra,espalmada"], ["dardo", "dardo atrás", "javelin drawn back", "fl90,60 ab60,10 el10,90 m:segurar,espalmada"]]],
  ["luta", "Lutas olímpicas", [["baixo", "base baixa de luta", "low wrestling stance", "sf40 hf80,60 kf80,70 ha30,30"], ["sprawl", "sprawl", "sprawling back", "bp70 hf-10,-10 kf10,10 ha30,30"], ["levantando", "levantando o adversário", "lifting an opponent", "sf20 hf70,70 kf80,80"]], [["maosAbertas", "mãos abertas à frente", "hands reaching out", "fl70,70 ab20,20 el60,60 m:garra,garra"], ["abraco", "agarrando pela cintura", "locking around the waist", "fl80,80 ab-20,-20 el110,110 m:segurar,segurar"], ["cabeca", "controlando a nuca", "controlling the neck", "fl110,70 ab0,10 el110,60 m:segurar,garra"]]],
  ["inverno", "Esportes de inverno", [["esqui", "descendo de esqui", "skiing downhill", "hf50,50 kf70,70 sf30 af20,20"], ["patinacao", "patinando", "skating stride", "hf40,-10 kf60,10 ha10,30 sf40"], ["snowboard", "no snowboard", "riding a snowboard", "pt-60 hf50,40 kf70,60 ha15,15"]], [["bastoes", "com os bastões", "planting ski poles", "fl50,50 ab20,20 el40,40 m:segurar,segurar"], ["bracosTras", "braços para trás", "arms back for speed", "fl-30,-30 ab10,10 el20,20 m:punho,punho"], ["equilibrio", "braços abertos", "arms out for balance", "fl60,90 ab80,60 el20,20 m:espalmada,espalmada"]]],
  ["esports", "E-sports", [B.cadeira, ["inclinado", "inclinado na tela", "hunched toward the screen", "hf95,95 kf90,90 sf30 hp-5"], ["comemorando", "levantando da cadeira", "jumping up from the chair", "hf40,40 kf40,40 sf-5"]], [["controle", "controle na mão", "gripping a controller", "fl50,50 ab-10,-10 el100,100 m:segurar,segurar"], ["tecladoMouse", "teclado e mouse", "keyboard and mouse", "fl50,40 ab0,20 el90,90 m:garra,aberta"], ["vitoria", "punhos de vitória", "fists up in victory", "fl160,160 ab30,30 el40,40 m:punho,punho"], ["fone", "segurando o fone", "pressing the headset", "fl150,30 ab40,10 el140,90 m:espalmada,segurar"]]]
];
for (const [id, nome, bases, bracos] of esportes) fam("Esportes/" + nome, "esp" + cap(id), bases, bracos, ["focoTotal", "esforco", "determinacao", "gritoDeAlegria", "alegria"]);

/* ===================== FANTASIA E TERROR ===================== */
fam("Fantasia/Magia", "magia", [B.emPe, B.base, ["flutua", "levitando", "levitating", "bl3 hf20,10 kf40,20 af40,40"], ["ajoelhadoRitual", "ajoelhado no ritual", "kneeling at a ritual", "hf5,5 kf125,125 sf15"]], [
  ["cajado", "cajado erguido", "staff raised", "fl160,20 ab10,30 el40,90 m:segurar,espalmada", "cajado"],
  ["feitico", "lançando feitiço", "casting a spell", "fl90,90 ab30,-10 el20,40 m:espalmada,garra"],
  ["livro", "lendo o grimório", "reading from a spellbook", "fl60,70 ab-10,10 el110,90 m:segurar,espalmada", "estanteGrimorio"],
  ["orbe", "segurando um orbe", "cradling a glowing orb", "fl70,70 ab-10,-10 el100,100 pr90,90 m:garra,garra", "bolaCristal"],
  ["invocando", "invocando do chão", "summoning from the ground", "fl40,40 ab40,40 el20,20 pr90,90 m:espalmada,espalmada"]
], ["focoTotal", "serio", "olhosBrilhando", "calmo"]);
fam("Fantasia/Guerreiro", "guerreiro", [B.base, B.joelho, ["investida", "investindo", "charging", "bp20 hf60,-30 kf80,20"], ["vitorioso", "pé sobre a rocha", "a foot up on a rock", "hf70,0 kf90,0 sf10"]], [
  ["espadaEscudo", "espada e escudo", "sword and shield", "fl120,80 ab20,20 el60,100 m:segurar,segurar", "espada"],
  ["machadoDuplo", "machado com as duas mãos", "two-handed axe", "fl150,140 ab10,-10 el40,40 m:segurar,segurar"],
  ["arco", "puxando o arco", "drawing a bow", "fl90,90 ab10,-20 el0,140 m:segurar,pinca"],
  ["lanca", "lança à frente", "spear thrust", "fl80,70 ab0,0 el30,80 m:segurar,segurar"],
  ["espadaChao", "apoiado na espada", "leaning on a planted sword", "fl40,40 ab0,0 el20,20 m:segurar,segurar"]
], ["gritoDeGuerra", "determinacao", "orgulho", "serio"]);
fam("Terror/Monstro", "monstro", [["zumbi", "zumbi arrastando", "shambling zombie", "sf20 hz15 hf20,-5 kf20,10 hp20"], ["rastejando", "rastejando", "crawling", "bp80 hf70,40 kf80,60"], ["possuido", "possuído, arqueado", "possessed, bent backwards", "sf-35 bp-10 hf10,10 kf40,40 hp-40"], ["espreitando", "espreitando curvado", "hunched and lurking", "sf50 hf40,40 kf60,60"]], [
  ["bracosFrente", "braços estendidos", "arms reaching forward", "fl90,90 ab0,0 el10,10 m:relaxada,relaxada"],
  ["garras", "garras", "clawed hands", "fl70,40 ab40,40 el60,80 m:garra,garra"],
  ["torto", "braços tortos", "arms twisted wrong", "fl30,120 ab60,-10 el130,10 ar-60,40 m:garra,relaxada"],
  ["pendente", "braços pendurados", "arms dangling", "fl0,10 ab0,0 el0,0 m:relaxada,relaxada"]
], ["horror", "raiva", "neutra", "olharFrio"]);
fam("Terror/Vítima", "vitima", [["correndoOlha", "correndo olhando para trás", "running and looking back", "bp10 hf60,-20 kf80,40 hy110"], ["encolhido", "encolhido no canto", "huddled in the corner", "hf120,120 kf150,150 sf40"], ["caido", "caído de costas", "fallen on the back", "bp-50 hf40,20 kf60,30"], ["escondido", "escondido", "hiding", "sf30 hf100,100 kf130,130 hy-40"]], [
  ["maosBoca", "mãos na boca", "hands over the mouth", "fl110,110 ab-10,-10 el150,150 m:aberta,aberta"],
  ["lanterna", "lanterna tremendo", "shaking flashlight", "fl90,30 ab0,10 el20,100 m:segurar,garra"],
  ["defesa", "braços cobrindo a cabeça", "arms over the head", "fl150,150 ab-10,-10 el140,140 m:aberta,aberta"],
  ["apontando", "apontando o monstro", "pointing at the monster", "fl100,40 ab10,20 el0,120 m:apontar,garra"]
], ["horror", "medo", "panico", "susto"]);

/* ===================== GÊNEROS DE CINEMA ===================== */
fam("Cinema/Noir", "noir", [B.pesoLado, ["encostado", "encostado no poste", "leaning on a lamppost", "sf-5 bp-6 ss10 hf0,15 kf5,20 hr0,20"], ["sentadoBar", "no banco do bar", "on a bar stool", "hf80,80 kf80,60 sf15"]], [
  ["cigarro", "fósforo na mão", "lighting a match", "fl110,30 ab-10,10 el150,100 m:pinca,pinca"],
  ["chapeuBaixo", "abaixando o chapéu", "tipping the hat brim down", "fl150,10 ab10,10 el140,10 m:pinca,relaxada"],
  ["golaCasaco", "levantando a gola", "turning up the coat collar", "fl90,90 ab-10,-10 el150,150 m:segurar,segurar"],
  ["bolsoArma", "mão no bolso do casaco", "hand in the trench-coat pocket", "fl10,20 ab-10,15 el60,40 m:relaxada,punho"]
], ["olharFrio", "serio", "pensativo", "malicia"]);
fam("Cinema/Faroeste", "faroeste", [["duelo", "pronto para o duelo", "squared for a duel", "hf10,-10 kf20,10 ha15,15"], ["cerca", "apoiado na cerca", "leaning on a fence rail", "sf20 hf10,70 kf10,90"], B.agachado], [
  ["saque", "mão sobre o coldre", "hand hovering over the holster", "fl20,5 ab25,10 el30,10 m:garra,relaxada"],
  ["laco", "girando o laço", "spinning a lasso", "fl170,20 ab20,10 el40,40 m:segurar,segurar"],
  ["chapeu", "tirando o chapéu", "doffing the hat", "fl130,10 ab40,10 el120,10 m:pinca,relaxada"],
  ["polegarCinto", "polegares no cinto", "thumbs hooked in the belt", "fl10,10 ab-5,-5 el70,70 m:joinha,joinha"]
], ["olharFrio", "serio", "sorrisoConfiante"]);
fam("Cinema/Espionagem", "espiao", [["parede", "colado na parede", "back against a wall", "sf-5 bp-5 hf0,10 kf5,15 hy70"], ["rolando", "rolando no chão", "mid tuck-roll", "bp60 sf40 hf110,110 kf130,130"], ["smoking", "de smoking, relaxado", "in a tuxedo, at ease", "hf5,-5 kf6,4 pt10"]], [
  ["pistolaAlta", "arma erguida junto ao rosto", "pistol raised by the face", "fl130,120 ab-10,-10 el150,140 m:segurar,segurar"],
  ["fone", "dedo no ponto de ouvido", "finger to the earpiece", "fl130,10 ab40,10 el150,10 m:apontar,relaxada"],
  ["abotoando", "ajustando a abotoadura", "adjusting a cufflink", "fl60,60 ab-20,-20 el120,120 m:pinca,pinca"],
  ["silencio", "sinal de silêncio", "signaling silence", "fl110,40 ab-10,20 el150,90 m:apontar,espalmada"]
], ["serio", "focoTotal", "sorrisoConfiante", "olharFrio"]);
fam("Cinema/Romance", "romance", [B.emPe, ["janela", "na janela", "at the window", "sf10 hf10,10 kf10,10 hy40"], ["chuva", "na chuva, de braços abertos", "in the rain", "hf5,-5 kf6,4 hp-40"]], [
  ["carta", "lendo uma carta", "reading a letter", "fl70,70 ab-10,-10 el100,100 m:pinca,pinca"],
  ["flores", "flores escondidas atrás", "flowers hidden behind the back", "fl-30,-30 ab20,20 el80,80 m:segurar,segurar"],
  ["maoCoracao", "mão no coração", "hand on the heart", "fl30,0 ab-20,10 el120,10 m:espalmada,relaxada"],
  ["beijoSoprado", "soprando um beijo", "blowing a kiss", "fl110,10 ab-10,10 el150,10 m:aberta,relaxada"]
], ["sonhador", "encantado", "choroContido", "alegria"]);
fam("Cinema/Comédia física", "pastelao", [["escorrega", "escorregando na casca", "slipping on a peel", "bp-40 hf90,-20 kf20,10"], ["tropeco", "tropeçando", "tripping forward", "bp35 hf-20,60 kf10,40"], ["pulandoUmPe", "pulando num pé (dedão machucado)", "hopping on one foot", "bl2 hf5,80 kf10,110"]], [
  ["bracosHelice", "braços girando", "arms windmilling", "fl170,-20 ab60,100 el10,10 m:aberta,aberta"],
  ["seguraPe", "segurando o pé", "clutching the foot", "fl60,60 ab-10,-10 el40,40 sf30 m:segurar,segurar"],
  ["bolo", "bolo na cara", "pie in the face", "fl110,110 ab0,0 el150,150 m:espalmada,espalmada"]
], ["choqueComico", "panico", "riso", "dor"]);
fam("Cinema/Pôster e HQ", "poster", [["heroico", "heroico, de baixo para cima", "heroic hero shot", "hf10,-10 kf10,5 ha20,20 sf-8 hp-10"], ["costasCostas", "de costas para o parceiro", "back to back stance", "pt40 hf15,-5 kf20,10 hy70"], ["capaVento", "capa ao vento", "cape billowing", "hf20,-10 kf20,10 ss10"]], [
  ["bracosCruzados", "braços cruzados", "arms folded", "fl70,70 ab-30,-30 el120,120 ar-40,-40 m:punho,punho"],
  ["armaCima", "arma apontada para cima", "weapon pointed up", "fl120,20 ab-5,30 el110,90 m:segurar,punho"],
  ["punhoPeito", "punho no peito", "fist against the chest", "fl50,10 ab-20,20 el140,40 m:punho,punho"],
  ["mascaraTira", "tirando a máscara", "pulling off a mask", "fl140,140 ab0,0 el150,150 m:pinca,pinca"]
], ["determinacao", "orgulho", "olharFrio", "sorrisoConfiante"]);

/* ===================== RELAÇÃO (gestos de uma pessoa) ===================== */
fam("Relação/Gestos", "relacao", [B.emPe, B.pesoLado, B.passo, B.joelho, B.cadeira], [
  ["ofereceMao", "oferecendo a mão", "offering a hand", "fl70,10 ab10,10 el20,20 pr90,0 m:aberta,relaxada"],
  ["pedeAbraco", "pedindo um abraço", "arms open for a hug", "fl70,70 ab40,40 el30,30 m:espalmada,espalmada"],
  ["chama", "chamando com a mão", "waving someone over", "fl110,10 ab20,10 el100,20 m:espalmada,relaxada"],
  ["despedida", "dando tchau", "waving goodbye", "fl150,10 ab50,10 el50,20 m:espalmada,relaxada"],
  ["pedido", "pedido de casamento (anel)", "holding out a ring", "fl80,80 ab0,0 el50,50 m:segurar,segurar"],
  ["desculpa", "pedindo desculpas", "apologizing", "fl70,70 ab-10,-10 el130,130 m:espalmada,espalmada"],
  ["brinde", "brindando", "raising a toast", "fl110,10 ab10,10 el90,20 m:segurar,relaxada"],
  ["toqueOmbro", "mão no ombro de alguém", "hand on someone's shoulder", "fl90,10 ab30,10 el20,20 m:espalmada,relaxada"]
], ["alegria", "esperancoso", "envergonhadoSorrindo", "calmo", "choroContido"], V3);

/* ===================== MÃOS NO CORPO × POSTURAS NOVAS ===================== */
const MAOS = [["queixo", "sobCotovelo", "pensando com a mão no queixo", "thinking with a hand on the chin"], ["nuca", null, "mão na nuca", "hand behind the neck"], ["cintura", "cintura", "mãos na cintura", "hands on the hips"],
  ["bolso", "bolso", "mãos nos bolsos", "hands in the pockets"], ["costas", "costas", "mãos atrás das costas", "hands behind the back"], ["testa", null, "mão na testa", "hand on the forehead"],
  ["boca", null, "mão na boca", "hand over the mouth"], ["coracao", null, "mão no coração", "hand on the heart"], ["barriga", "barriga", "mãos na barriga", "hands on the belly"],
  ["cabeca", "cabeca", "mãos na cabeça", "both hands on the head"], ["bochecha", null, "mão no rosto", "hand on the cheek"], ["lombar", "lombar", "mãos na lombar", "hands on the lower back"], ["cruzadoCima", "cruzadoBaixo", "braços cruzados", "arms crossed"],
  ["olhos", null, "mão nos olhos", "hand over the eyes"], ["prece", "prece", "mãos juntas", "palms together"], ["coxa", "coxa", "mãos nas coxas", "hands on the thighs"], ["ombroOposto", null, "mão no ombro", "hand on the opposite shoulder"], ["abraco", "abraco", "abraçando-se", "hugging himself"]];
const POSTURAS2 = [["paredeCostas", "encostado na parede", "back against a wall", "sf-6 bp-5 hf0,15 kf5,25 hr0,15 hp-5"], ["sentadoChao", "sentado no chão, joelhos para cima", "sitting on the floor, knees up", "hf100,100 kf120,120 sf15"],
  ["sentadoSofa", "largado no sofá", "sprawled on a sofa", "hf80,80 kf70,60 sf-18 bp-15 ha15,20"], ["pontaPes", "na ponta dos pés", "on tiptoe", "af40,40 hf6,-4 kf4,4 hp-10"], ["deLado", "de lado, olhando por cima do ombro", "side-on, looking over the shoulder", "pt-40 st-20 hf5,10 kf5,15 hy80"],
  ["degrau", "com um pé no degrau", "one foot up on a step", "hf55,0 kf70,5 sf8"], ["janela", "inclinado na janela", "leaning on a windowsill", "sf30 hf15,15 kf5,5 hy20"], ["deitadoLado", "deitado de lado", "lying on the side", "br90 hf40,60 kf60,80"]];
{ let i = 0; for (const [L, R, pt, en] of MAOS) for (const [pi, ppt, pen, pc] of POSTURAS2) { const nome = "maos2" + cap(L) + (R ? cap(R) : "") + cap(pi); const e = ["pensativo", "serio", "curioso", "neutra", "sorrisoConfiante", "tedio", "sonhador"][i++ % 7];
  add("Cotidiano/Mãos no corpo (posturas novas)", nome, pt + ", " + ppt + "|" + pt, en + ", " + pen, junta(pc, "e:" + e), { maos: R ? { R: L, L: R } : { R: L } }); } }

/* ===================== PERNAS CRUZADAS: CADEIRA, SOFÁ, CHÃO, NO AR ===================== */
const MODOS = [["perna", "perna sobre perna", "legs crossed knee over knee", "hf90,90 kf90,90"], ["figura4", "tornozelo no joelho", "ankle on the knee", "hf90,90 kf90,90"], ["tornozelos", "tornozelos cruzados", "ankles crossed", "hf85,85 kf35,35 sf-8"],
  ["indio", "de pernas cruzadas", "cross-legged", "hf80,80 kf140,140"], ["lotus", "em lótus", "in lotus", "hf80,80 kf140,140"], ["borboleta", "solas juntas", "soles together", "hf60,60 kf135,135"], ["lado", "pernas de lado", "legs folded to the side", "hf60,60 kf140,140"]];
const LUGARES = [["cadeira", "na cadeira", "on a chair", "", ["perna", "figura4", "tornozelos"], "cadeira"], ["sofa", "no sofá, recostado", "lounging on a sofa", "sf-18 bp-14", ["perna", "figura4", "tornozelos", "lado"], "sofa"],
  ["banqueta", "na banqueta alta", "on a tall bar stool", "sf8 hp5", ["perna", "tornozelos"], "banquetaAlta"], ["chao", "no chão", "on the floor", "", ["indio", "lotus", "borboleta", "lado"], null], ["ar", "flutuando no ar (meditação)", "levitating in meditation", "bl3", ["indio", "lotus", "borboleta"], null]];
const MAOS_P = [["colo", "colo", "mãos no colo", "hands in the lap"], ["queixo", "sobCotovelo", "mão no queixo", "chin on the hand"], ["cruzadoCima", "cruzadoBaixo", "braços cruzados", "arms crossed"], ["nuca", "nuca", "mãos atrás da cabeça", "hands behind the head"],
  ["coxa", "coxa", "mãos nas coxas", "hands on the thighs"], ["prece", "prece", "mãos em prece", "hands in prayer"], ["bochecha", "coxa", "rosto na mão", "cheek on the hand"], ["coracao", "barriga", "mão no peito e na barriga", "a hand on chest and belly"]];
{ let i = 0; for (const [li, lpt, len, lc, modos, lobj] of LUGARES) for (const [m, mpt, men, mc] of MODOS) { if (!modos.includes(m)) continue; for (const [L, R, apt, aen] of MAOS_P) for (const s of [-1, 1]) {
  if (s > 0 && (i % 2)) { i++; continue; } const e = ["calmo", "pensativo", "sonhador", "tedio", "alegria", "serio", "curioso", "sono"][i++ % 8], nome = "cruz" + cap(li) + cap(m) + cap(L) + (s > 0 ? "Esq" : "");
  add("Descanso/Pernas cruzadas (lugares)", nome, mpt + " " + lpt + (s > 0 ? " (esquerda por cima)" : "") + ", " + apt + "|" + mpt + " " + apt, men + " " + len + ", " + aen, junta(mc, lc, (s > 0 ? "hy-14" : "hy14") + " hp" + (6 + (i % 4) * 4), "e:" + e), Object.assign({ maos: { R: L, L: R }, pernas: [m, s] }, lobj ? { obj: lobj } : {})); } } }

/* ---------- escreve ---------- */
function escrever(lista) { const cats = {}; for (const p of lista) (cats[p.tag] = cats[p.tag] || []).push(p);
  let s = "/* GeoMannequin — MAIS 3.000 POSES NOVAS (geradas por ferramentas/gerar-poses-tres-mil.mjs e podadas no mundo real: cada uma difere ≥ " + LIMIAR + "°\n" +
    "   de todas as outras, sem o corpo atravessar, dentro dos limites e sem deitado flutuando). Famílias: anime (shōnen, garota mágica, mecha,\n" +
    "   samurai, ninja, transformação, vilão, power-up), artes marciais por estilo, 11 danças do mundo, 14 profissões, rotina de casa, esportes,\n" +
    "   fantasia, terror, gêneros de cinema, gestos de relação, mãos no corpo × posturas novas e pernas cruzadas na cadeira, no sofá, no chão e no ar.\n" +
    "   POSE_OBJETO: o objeto que combina com a pose (o Catálogo e o MCP mostram). NÃO EDITE À MÃO: rode a ferramenta de novo. */\n" +
    "import { pn, pnC, pnRegistrar } from \"./poses-narrativas.js\";\nimport { POSE_MAOS } from \"./maos-alvo.js\";\nimport { POSE_PERNAS } from \"./pernas-cruzadas.js\";\n\nconst POSE_OBJETO = {};\n";
  for (const [t, ps] of Object.entries(cats)) { s += "pnC(" + JSON.stringify(t) + ");\n"; for (const p of ps) { s += "pn(" + [p.nome, p.pt, p.en, p.cod].map(x => JSON.stringify(x)).join(", ") + ");\n";
    if (p.maos) s += "POSE_MAOS[" + JSON.stringify(p.nome) + "] = " + JSON.stringify(p.maos) + ";\n"; if (p.pernas) s += "POSE_PERNAS[" + JSON.stringify(p.nome) + "] = " + JSON.stringify(p.pernas) + ";\n"; if (p.obj) s += "POSE_OBJETO[" + JSON.stringify(p.nome) + "] = " + JSON.stringify(p.obj) + ";\n"; } }
  s += "pnRegistrar();\nconst POSES_TRES_MIL = " + JSON.stringify(lista.map(p => p.nome)) + ";\nexport { POSES_TRES_MIL, POSE_OBJETO };\n"; writeFileSync(ARQ, s); }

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
