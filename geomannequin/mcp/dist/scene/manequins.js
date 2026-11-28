/* GeoMannequin — os 68 MANEQUINS (planos corporais): cada um serve a muitos seres, que só mudam escala e detalhes.
   "forma" = parte do manequim humano (o humano fica igual e só muda a parte necessária: "Kai forma sereia");
   "animal" = manequim de quadrúpede, ave ou criatura ("Rex animal canguru"). Cada item lista as espécies prontas. */
import { FORMAS, QD_ESPECIES } from "../engine/index.js";

const MQ = [
  [1, "Humanoide padrão", "Bípedes eretos", "forma", ["humano", "gigante", "tita", "elfo", "orc", "zumbi", "androide"], "humano, gigante, titã, elfo, orc, vampiro, zumbi, androide"],
  [2, "Humanoide atarracado", "Bípedes eretos", "forma", ["anao", "goblin", "hobbit", "gnomo", "chibi"], "anão, goblin, hobbit, gnomo, criança, chibi"],
  [3, "Humanoide esguio", "Bípedes eretos", "forma", ["elfoAlto", "grey", "slender"], "elfo alto, alienígena “grey”, slender"],
  [4, "Humanoide brutamontes", "Bípedes eretos", "forma", ["ogro", "troll", "yeti", "peGrande", "golem"], "gorila, ogro, troll, yeti, pé-grande, golem"],
  [5, "Pernas de bicho (digitígrado)", "Bípedes eretos", "forma", ["lobisomem", "fauno", "minotauro", "homemGato"], "lobisomem, sátiro/fauno, minotauro, homem-gato"],
  [6, "Humanoide com cauda", "Bípedes eretos", "forma", ["homemLagarto", "kobold", "draconico", "demonio", "reiMacaco", "kitsune"], "homem-lagarto, kobold, dracônico, demônio, rei macaco"],
  [7, "Humanoide alado", "Bípedes eretos", "forma", ["anjo", "demonioAlado", "fada", "gargula", "tengu", "morcegoHumanoide"], "anjo, demônio, fada, gárgula, tengu"],
  [8, "Vários braços (4 ou 6)", "Bípedes eretos", "forma", ["quatroBracos", "asura", "seisBracos"], "divindade de vários braços, asura, alienígena"],
  [9, "Cauda de serpente (naga)", "Bípedes eretos", "forma", ["naga", "lamia"], "naga, lâmia"],
  [10, "Cauda de peixe (sereia)", "Bípedes eretos", "forma", ["sereia", "tritao"], "sereia, tritão"],
  [11, "Flutuante sem pernas", "Bípedes eretos", "forma", ["fantasma", "genio", "espectro"], "fantasma, gênio, espectro, banshee"],
  [12, "Várias cabeças", "Bípedes eretos", "forma", ["ettin", "tresRostos"], "ettin, divindade de três rostos"],
  [13, "Terópode", "Bípedes inclinados", "animal", ["tiranossauro", "raptor"], "tiranossauro, raptor, kaiju inclinado"],
  [14, "Ave corredora", "Bípedes inclinados", "animal", ["avestruz", "galinha", "dodo", "aveDoTerror"], "avestruz, ema, galinha, dodô, ave do terror"],
  [15, "Saltador", "Bípedes inclinados", "animal", ["canguru", "wallaby", "coelhoEmPe"], "canguru, wallaby, coelho em pé"],
  [16, "Bípede curto", "Bípedes inclinados", "animal", ["pinguim"], "pinguim, mascote"],
  [17, "Kaiju ereto", "Bípedes inclinados", "forma", ["kaiju"], "monstro gigante clássico"],
  [18, "Corredor de casco", "Quadrúpedes", "animal", ["cavalo", "ponei", "burro", "cervo", "boi", "bode", "ovelha", "camelo", "dromedario", "girafa", "unicornio", "porco"], "cavalo, cervo, boi, camelo, girafa, unicórnio"],
  [19, "Corredor de dedos", "Quadrúpedes", "animal", ["cachorro", "cachorroPequeno", "lobo", "raposa", "gato", "leao", "tigre"], "cachorro, lobo, gato, leão, tigre"],
  [20, "Pesado de pé inteiro", "Quadrúpedes", "animal", ["urso"], "urso, panda, texugo"],
  [21, "Colunar gigante", "Quadrúpedes", "animal", ["elefante", "rinoceronte", "sauropode"], "elefante, rinoceronte, saurópode"],
  [22, "Rasteiro", "Quadrúpedes", "animal", ["lagarto", "iguana", "crocodilo", "jacare", "varano", "camaleao", "salamandra"], "lagarto, crocodilo, salamandra, basilisco"],
  [23, "Encouraçado", "Quadrúpedes", "animal", ["tartaruga"], "tartaruga, tatu, anquilossauro"],
  [24, "Pequeno curvado (roedor)", "Quadrúpedes", "animal", ["rato", "coelho", "esquilo", "hamster", "capivara"], "rato, coelho, esquilo, hamster"],
  [25, "Primata de quatro apoios", "Quadrúpedes", "animal", ["macaco", "gorila"], "macaco, gorila"],
  [26, "Anfíbio agachado", "Quadrúpedes", "animal", ["sapo"], "sapo, rã"],
  [27, "Escavador", "Quadrúpedes", "animal", ["toupeira"], "toupeira"],
  [28, "Centauro", "Híbridos", "forma", ["centauro", "taurocentauro", "leaotauro"], "centauro, taurocentauro"],
  [29, "Aracne / drider", "Híbridos", "forma", ["aracne", "drider"], "aracne, drider"],
  [30, "Quadrúpede alado", "Híbridos", "animal", ["pegaso", "grifo", "dragao"], "grifo, pégaso, dragão ocidental"],
  [31, "Muitas patas", "Híbridos", "animal", ["oitoPatas", "feraSeisPatas"], "cavalo de oito patas, fera de seis patas"],
  [32, "Várias cabeças em pescoço longo", "Híbridos", "animal", ["hidra"], "hidra"],
  [33, "Várias cabeças em pescoço curto", "Híbridos", "animal", ["caoTresCabecas", "quimera"], "cão de três cabeças, quimera"],
  [34, "Animal com cabeça humana", "Híbridos", "forma", ["esfinge", "manticora"], "esfinge, mantícora"],
  [35, "Ave", "Voadores", "animal", ["pombo", "corvo", "aguia", "falcao", "coruja", "papagaio", "gaivota", "pato", "cisne"], "pombo, corvo, águia, coruja, fênix, roca"],
  [36, "Ave pernalta", "Voadores", "animal", ["flamingo"], "flamingo, garça, cegonha"],
  [37, "Asa de membrana", "Voadores", "animal", ["morcego", "pterossauro", "wyvern"], "morcego, pterossauro, wyvern"],
  [38, "Inseto voador", "Voadores", "animal", ["libelula", "abelha", "vespa", "borboleta", "mariposa", "besouroVoador"], "libélula, abelha, borboleta, fada-inseto"],
  [39, "Ave que paira", "Voadores", "animal", ["beijaflor"], "beija-flor"],
  [40, "Serpente", "Sem membros", "animal", ["cobra", "piton", "naja", "enguia", "minhoca"], "cobra, píton, enguia, minhoca"],
  [41, "Dragão oriental", "Sem membros", "animal", ["dragaoOriental"], "dragão oriental, serpente emplumada"],
  [42, "Lesma e caracol", "Sem membros", "animal", ["lesma", "caracol", "lesmaGigante"], "lesma, caracol"],
  [43, "Verme segmentado", "Sem membros", "animal", ["sanguessuga", "vermeGigante", "vermeTunel"], "sanguessuga, verme gigante"],
  [44, "Peixe", "Aquáticos", "animal", ["peixe", "tubarao", "atum", "salmao", "peixePalhaco"], "peixe, tubarão, megalodonte"],
  [45, "Peixe achatado", "Aquáticos", "animal", ["raia", "manta", "linguado"], "raia, manta, linguado"],
  [46, "Cetáceo", "Aquáticos", "animal", ["golfinho", "baleia", "orca"], "golfinho, baleia, orca, leviatã"],
  [47, "Pinípede", "Aquáticos", "animal", ["foca", "morsa", "leaoMarinho"], "foca, morsa, leão-marinho"],
  [48, "Réptil marinho", "Aquáticos", "animal", ["plesiossauro", "mosassauro", "monstroDoLago"], "plesiossauro, mosassauro, monstro do lago"],
  [49, "Cefalópode", "Aquáticos", "animal", ["polvo", "lula", "kraken"], "polvo, lula, kraken"],
  [50, "Radial", "Aquáticos", "animal", ["aguaViva", "estrelaDoMar", "ouricoDoMar", "anemona"], "água-viva, estrela-do-mar, ouriço, anêmona"],
  [51, "Inseto de seis patas", "Artrópodes", "animal", ["besouro", "formiga"], "besouro, formiga, barata, louva-a-deus"],
  [52, "Aracnídeo", "Artrópodes", "animal", ["aranha"], "aranha, opilião"],
  [53, "Escorpião", "Artrópodes", "animal", ["escorpiao"], "escorpião"],
  [54, "Crustáceo", "Artrópodes", "animal", ["caranguejo"], "caranguejo, lagosta"],
  [55, "Miriápode", "Artrópodes", "animal", ["centopeia", "lacraia", "embua", "centopeiaGigante"], "centopeia, lacraia, embuá"],
  [56, "Gosma", "Amorfos e plantas", "animal", ["gosma", "slimeRei", "ameba", "gelatinaViva"], "slime, ameba, gelatina viva"],
  [57, "Orbe flutuante", "Amorfos e plantas", "animal", ["olhoFlutuante", "espiritoEsfera", "fogoFatuo"], "olho flutuante, espírito-esfera, fogo-fátuo"],
  [58, "Árvore andante (ente)", "Amorfos e plantas", "forma", ["ente", "driade"], "ente, dríade"],
  [59, "Planta carnívora", "Amorfos e plantas", "animal", ["plantaCarnivora", "florMonstro", "mandragora"], "planta carnívora, flor-monstro, mandrágora"],
  [60, "Cogumelo andante", "Amorfos e plantas", "animal", ["cogumeloAndante", "cogumeloGigante2"], "cogumelo vivo"],
  [61, "Objeto vivo (mímico)", "Amorfos e plantas", "animal", ["bauMimico", "casaComPernas", "armarioMonstro"], "baú mímico, casa com pernas"],
  [62, "Enxame", "Amorfos e plantas", "animal", ["enxameInsetos", "bandoCorvos", "nuvemEspiritos"], "enxame, bando de corvos, nuvem de espíritos"],
  [63, "Elemental", "Amorfos e plantas", "forma", ["elementalFogo", "elementalAgua", "elementalPedra"], "elemental de fogo, de água, de pedra"],
  [64, "Mecha humanoide", "Máquinas", "forma", ["mecha", "armaduraMotorizada"], "robô gigante, armadura motorizada"],
  [65, "Andador de pernas invertidas", "Máquinas", "animal", ["andador", "andadorPequeno"], "mecha de pernas invertidas"],
  [66, "Robô aranha", "Máquinas", "animal", ["roboAranha", "roboSeisPernas"], "robô de 4 ou 6 pernas"],
  [67, "Esteira e rodas", "Máquinas", "animal", ["tanqueRobo", "roboDomestico"], "tanque-robô, robô doméstico"],
  [68, "Drone", "Máquinas", "animal", ["drone", "naveDrone"], "drone, nave pequena"]
].map(([n, nome, grupo, tipo, especies, serve]) => ({ n, nome, grupo, tipo, especies, serve }));
/* a forma (id) de uma espécie de forma ("sereia" → sereia; "lobisomem" → digitigrado) */
const mqFormaDe = e => Object.keys(FORMAS).find(f => (FORMAS[f].especies || {})[e]) || null;
/* a linha que cria a espécie */
function mqLinha(m, especie, nome) { if (m.tipo === "forma") return (nome || "Kai") + " forma " + especie; return (nome || especie.charAt(0).toUpperCase() + especie.slice(1)) + " animal " + especie + " em (1.5,0)"; }
/* conferência: toda espécie existe */
function mqConferir() { const ruins = []; for (const m of MQ) for (const e of m.especies) if (m.tipo === "forma" ? !mqFormaDe(e) : !QD_ESPECIES[e]) ruins.push(m.n + ":" + e); return ruins; }
const MANEQUINS = MQ;
export { MANEQUINS, mqFormaDe, mqLinha, mqConferir };
