/* GeoMannequin — PRÉ-CONFIGURAÇÕES DE MANGÁ DE AÇÃO: 40 situações × 3 encenações (perto, afastados, em diagonal) × 25 planos de mangá
   = 3.000 cenas prontas ("cena preset shonen.duelo-olhar.perto.contra-heroico com Kai, Mira"). Cada uma arruma o elenco (posição,
   giro e pose das 3.000+ poses de mangá de ação), traz os objetos de cena (crateras, espadas, mesa de banquete, navio…) e a câmera
   do painel (geral, close de olhos, contra-plongée heroico, holandês, aéreo, por cima do ombro…). Situações ORIGINAIS: nenhuma cena
   ou personagem de obra protegida. As poses são escolhidas pelo arquétipo (se a pose exata foi podada, vem a mais parecida). */
import { pcAdd } from "./preconfig.js";
import { POSES_SHONEN } from "./poses-shonen.js";

/* pose do arquétipo: a primeira de POSES_SHONEN que começa com a família e contém o pedaço (sem espelho, se der); reserva se não houver */
const psSet = new Set(POSES_SHONEN);
const PS_VAR = /(OlhaLado|Tronco|Recua|Frente)(Esq)?$/;
function psPose(fam, ...pedacos) { const L = POSES_SHONEN.filter(n => n.startsWith(fam)), nota = n => (n.endsWith("Esq") ? 2 : 0) + (PS_VAR.test(n) ? 1 : 0); /* sem variação e sem espelho primeiro */
  for (const p of pedacos) { const a = L.filter(n => n.includes(p)).sort((x, y) => nota(x) - nota(y))[0]; if (a) return a; } return L.slice().sort((x, y) => nota(x) - nota(y))[0] || null; }
const PS_PAP = ["A", "B", "C", "D", "E", "F"];
/* situação: papéis em metros (x, z, giro, pose), objetos; "olhar" diz quem é o centro */
const PS_SIT = [
  ["duelo-olhar", "Duelo: os dois se encaram", "Duelo", [[0, 0, 0, () => psPose("rival", "PunhoFrente")], [0, 3, 180, () => psPose("rival", "DedoChama")]]],
  ["choque-energia", "Choque de duas ondas de energia", "Duelo", [[0, 0, 0, () => psPose("ondaEnergia", "DisparaFrente")], [0, 5, 180, () => psPose("ondaEnergia", "UmaPalma")]], [{ tipo: "rastrosEnergia", x: 0, z: 2.5, g: 0, tam: "1x4.4x0.2", modelo: "azul-energizado" }, { tipo: "esferaEnergia", x: 0, z: 2.5, g: 0, modelo: "branco-energizado" }]],
  ["choque-espadas", "Lâminas cruzadas no meio", "Duelo", [[0, 0, 0, () => psPose("espadachim", "Liberando")], [0, 1.6, 180, () => psPose("golpeFinal", "CorteVertical")]]],
  ["golpe-final", "O golpe final atravessando", "Duelo", [[0, 0, 0, () => psPose("golpeFinal", "SocoCarregado")], [0, 1.4, 180, () => psPose("ferido", "MaoBarriga")]], [{ tipo: "cratera", x: 0, z: 2.6, g: 0 }]],
  ["carga-aura", "Carregando a aura antes da luta", "Poder", [[0, 0, 0, () => psPose("aura", "PunhosTensos")]], [{ tipo: "circuloMagico", x: 0, z: 0, g: 0, modelo: "dourado-energizado" }]],
  ["despertar", "O despertar do poder escondido", "Poder", [[0, 0, 0, () => psPose("aura", "BracosCeu", "PunhoOlhando")], [-2.4, 2.4, 140, () => psPose("reacao", "ProtegeOlhos")]], [{ tipo: "pilarEnergia", x: 0, z: -0.6, g: 0, modelo: "branco-energizado" }]],
  ["onda-carrega", "Carregando a onda de energia", "Poder", [[0, 0, 0, () => psPose("ondaEnergia", "CarregaLado")]], [{ tipo: "esferaEnergia", x: 0.6, z: 0.2, g: 0, modelo: "azul-energizado" }]],
  ["chegada-heroi", "Chegada do herói no último segundo", "Chegada", [[0, 0, 0, () => psPose("chegada", "MaoChao", "CapaMao")], [-1.6, -1.6, 20, () => psPose("ferido", "ApoioChao")], [0, 2.2, 180, () => psPose("vilaoPoder", "EmpeBracoLongo", "BracoLongo")]], [{ tipo: "cratera", x: 0, z: 0.3, g: 0 }]],
  ["chegada-equipe", "A equipe chega junta", "Chegada", [[0, 0, 0, () => psPose("chegada", "BracosCruzados")], [1.2, -0.6, -10, () => psPose("posturaLuta", "UmPunhoAlto")], [-1.2, -0.6, 10, () => psPose("feiticeiro", "BolsosRelax")], [2.4, -1.2, -15, () => psPose("magoGuilda", "PunhoChamas")]]],
  ["vilao-trono", "Vilão no trono, súditos ajoelhados", "Vilões", [[0, 3, 180, () => psPose("vilaoPoder", "SentadoMaoQueixoTrono", "MaoQueixoTrono"), "senta-em ps-tronoMestre"], [-1.4, 0.6, 160, () => psPose("ferido", "AjoelhadoBracoCaido", "BracoCaido")], [1.4, 0.6, -160, () => psPose("ferido", "AjoelhadoBracoCaido", "BracoCaido")]], [{ tipo: "tronoMestre", x: 0, z: 3.6, g: 180, modelo: "preto-novo" }]],
  ["vilao-ri", "O vilão ri do alto", "Vilões", [[0, 2.6, 180, () => psPose("vilaoPoder", "RindoCabeca")], [0, -0.8, 0, () => psPose("rival", "LimpaBoca")]], [{ tipo: "pilarQuebrado", x: 0.9, z: 4.4, g: 0 }]],
  ["cercado", "Herói cercado por inimigos", "Combate em grupo", [[0, 0, 0, () => psPose("posturaLuta", "MaosAbertas")], [0, 2.4, 180, () => psPose("rival", "GuardaBaixa")], [2.2, 0.8, -110, () => psPose("posturaLuta", "Boxe")], [-2.2, 0.8, 110, () => psPose("ninjaVila", "KunaiDefesa")], [0, -2.4, 0, () => psPose("posturaLuta", "BracosBaixos")]]],
  ["costas-costas", "Dois aliados de costas um para o outro", "Combate em grupo", [[0, 0.4, 0, () => psPose("posturaLuta", "UmPunhoAlto")], [0, -0.4, 180, () => psPose("espadachim", "EspadaOmbro")]]],
  ["emboscada-telhado", "Emboscada nos telhados", "Combate em grupo", [[0, 0, 0, () => psPose("ninjaVila", "SeloCobra")], [-2, 2.6, 150, () => psPose("ninjaVila", "BracosTras")], [2, 2.6, -150, () => psPose("ninjaVila", "KunaiDefesa")]], [{ tipo: "telhadoVila", x: 0, z: -3, g: 0 }]],
  ["perseguicao", "Perseguição em velocidade", "Ação", [[0, 2.4, 0, () => psPose("ninjaVila", "BracosTras")], [0, 0, 0, () => psPose("voo", "AgarraBorda")]]],
  ["salto-ataque", "Salto de ataque vindo de cima", "Ação", [[0, 0.6, 180, () => psPose("voo", "PunhoFrente")], [0, -1.4, 0, () => psPose("reacao", "BracosDefesa")]]],
  ["resgate", "Resgate: carregando o ferido", "Drama", [[0, 0, 0, () => psPose("ferido", "PunhoTremendo")], [0.6, 0.4, 0, () => psPose("ferido", "AjoelhadoBracoCaido", "BracoCaido")]]],
  ["juramento", "Juramento da equipe (mãos ao centro)", "Equipe", [[0, 0.9, 180, () => psPose("juramento", "EmpeMaoCentro", "MaoCentro")], [0.9, 0, -90, () => psPose("juramento", "EmpeMaoCentro", "MaoCentro")], [0, -0.9, 0, () => psPose("juramento", "EmpeMaoCentro", "MaoCentro")], [-0.9, 0, 90, () => psPose("juramento", "EmpeMaoCentro", "MaoCentro")]]],
  ["despedida-amigos", "Despedida: braço erguido em silêncio", "Equipe", [[0, 0, 180, () => psPose("juramento", "BracoErguido")], [-1, 0.2, 180, () => psPose("juramento", "BracoErguido")], [1, 0.2, 180, () => psPose("juramento", "PunhoPeito")]]],
  ["banquete", "Banquete depois da vitória", "Festa", [[-0.6, -0.95, 0, () => psPose("banquete", "SentadoDevorando", "Devorando"), "senta-em ps-cadeiraTaverna2"], [0.6, -0.95, 0, () => psPose("banquete", "SentadoCanecaAlto", "CanecaAlto"), "senta-em ps-cadeiraTaverna3"], [-1, 1.3, 180, () => psPose("banquete", "EmpeBarrigaCheia", "BarrigaCheia")], [1, 1.3, 180, () => psPose("pirataAventura", "RisadaBracos")]], [{ tipo: "mesaBanquete", x: 0, z: 0, g: 0 }, { tipo: "cadeiraTaverna", x: -0.6, z: -0.95, g: 0 }, { tipo: "cadeiraTaverna", x: 0.6, z: -0.95, g: 0 }]],
  ["festa-guilda", "Festa barulhenta na guilda", "Festa", [[0, 0, 0, () => psPose("magoGuilda", "Brinde")], [1.4, 0.8, -120, () => psPose("comedia", "VeiaBrava")], [-1.4, 0.8, 120, () => psPose("magoGuilda", "PolegarAtras")]], [{ tipo: "mesaLongaGuilda", x: 0, z: 1.8, g: 0, tam: "3x0.9x0.8" }, { tipo: "barrilCerveja", x: 2.6, z: 2.6, g: 0 }]],
  ["treino-mestre", "Treino com o mestre", "Treino", [[0, 0, 0, () => psPose("treino", "SocoAr")], [0, 2.6, 180, () => psPose("posturaLuta", "PalmaVertical")]], [{ tipo: "bonecoMadeira", x: 2, z: 1, g: -90 }]],
  ["treino-rocha", "Treino pesado na montanha", "Treino", [[0, 0, 0, () => psPose("treino", "EmpeLevantaRocha", "LevantaRocha")], [2.2, 1.6, -130, () => psPose("comedia", "Susto")]], [{ tipo: "troncoTreino", x: -2, z: 1, g: 0 }]],
  ["meditacao", "Meditação sob a cachoeira", "Treino", [[0, 0, 0, () => psPose("ninjaVila", "ChaoMeditacao", "Meditacao")]], [{ tipo: "cachoeiraTreino", x: 0, z: -1.6, g: 0 }]],
  ["selo-ritual", "Ritual de selamento", "Magia", [[0, 0, 0, () => psPose("feiticeiro", "SeloDedos")], [0, 2.4, 180, () => psPose("reacao", "BracosDefesa")]], [{ tipo: "circuloRitual", x: 0, z: 2.4, g: 0 }, { tipo: "seloCaixa", x: 1.1, z: 1.2, g: 0 }]],
  ["barreira", "Erguendo a barreira", "Magia", [[0, 0, 0, () => psPose("feiticeiro", "MaoBarreira")], [-1.2, -1.2, 10, () => psPose("reacao", "ProtegeOlhos")]], [{ tipo: "cupulaEnergia", x: 0, z: -0.4, g: 0, tam: "4x4x2", modelo: "azul-energizado" }]],
  ["invocacao", "Invocação com a chave dourada", "Magia", [[0, 0, 0, () => psPose("magoGuilda", "ChaveFrente", "PalmasCirculo")]], [{ tipo: "circuloMagico", x: 0, z: 1.8, g: 0, modelo: "dourado-energizado" }]],
  ["feitico-cidade", "Feiticeiro na cidade à noite", "Magia", [[0, 0, 0, () => psPose("feiticeiro", "DoisDedosCima")], [0, 2.8, 180, () => psPose("ferido", "AjoelhadoBracoCaido", "BracoCaido")]], [{ tipo: "posteTorto", x: 2.2, z: 1.4, g: 0 }, { tipo: "criaturaMaldicao", x: 0, z: 4.7, g: 180, tam: "2x1.6x2" }]],
  ["pirata-proa", "Capitão na proa olhando o mar", "Piratas", [[0, 0, 0, () => psPose("pirataAventura", "ApontaHorizonte")], [-1.2, -1.4, 10, () => psPose("pirataAventura", "EmpeCostasMaos", "CostasMaos", "MaoChapeu")]], [{ tipo: "figuraProa", x: 0, z: 1.4, g: 0 }]],
  ["abordagem", "Abordagem ao navio inimigo", "Piratas", [[0, 0, 0, () => psPose("pirataAventura", "PunhoAlto")], [1.4, -0.4, -10, () => psPose("espadachim", "CorteBaixo")], [-0.5, 2.1, 170, () => psPose("reacao", "EmpeSurpresa", "Surpresa")]], [{ tipo: "canhaoNavio", x: -2.2, z: 1.4, g: 90 }, { tipo: "barrilPolvora", x: 2.6, z: 2.6, g: 0 }]],
  ["tesouro", "Achando o tesouro", "Piratas", [[0, 0, 0, () => psPose("comedia", "Susto")], [1.2, 0.4, -30, () => psPose("pirataAventura", "RisadaBracos")]], [{ tipo: "bauTesouro", x: 0.4, z: 1.4, g: 180, modelo: "dourado-novo" }]],
  ["exame-ninja", "Exame na arena: dois candidatos", "Ninjas", [[0, 0, 0, () => psPose("ninjaVila", "SeloCobra")], [0, 4, 180, () => psPose("ninjaVila", "EsferaPalma")], [3, 2, -90, () => psPose("posturaLuta", "BracosBaixos")]]],
  ["portao-vila", "Saindo pelo portão da vila", "Ninjas", [[0, 0, 180, () => psPose("pirataAventura", "EmpeCostasMaos", "CostasMaos", "MaoChapeu")], [1, 0.2, 180, () => psPose("juramento", "PunhoPeito")]], [{ tipo: "portaoVila", x: 0, z: -4, g: 0, tam: "8x1x8" }]],
  ["capitao-chega", "Capitão espiritual aparece de repente", "Espíritos", [[0, 0, 0, () => psPose("espadachim", "EspadaOmbro")], [0, 3, 180, () => psPose("reacao", "Surpresa")]], [{ tipo: "portalPapel", x: 0, z: -1.6, g: 0, tam: "2.4x0.5x3" }]],
  ["espirito-portao", "Atravessando o portão entre mundos", "Espíritos", [[0, 0, 180, () => psPose("chegada", "CapaMao")]], [{ tipo: "portalPapel", x: 0, z: -1.4, g: 0 }]],
  ["comedia-briga", "Briga cômica entre aliados", "Comédia", [[0, 0, 0, () => psPose("comedia", "VeiaBrava")], [0, 1.2, 180, () => psPose("comedia", "VeiaBrava")], [2, 1, -120, () => psPose("comedia", "CocaCabeca")]]],
  ["comedia-fome", "Morrendo de fome", "Comédia", [[0, 0, 0, () => psPose("comedia", "ChoroCachoeira")], [1.4, 1.2, -140, () => psPose("banquete", "OferecePrato")]]],
  ["derrota-chuva", "Derrota na chuva", "Drama", [[0, 0, 0, () => psPose("ferido", "PunhoTremendo")], [0, 3, 180, () => psPose("chegada", "BracosCruzados")]]],
  ["rival-reconhece", "O rival reconhece a força", "Drama", [[0, 0, 0, () => psPose("rival", "CostasViradas")], [0, 3, 180, () => psPose("ferido", "ApoioChao")]]],
  ["voo-ceu", "Voando para a batalha", "Ação", [[0, 0, 0, () => psPose("voo", "PunhoFrente")], [1.6, -1.2, 0, () => psPose("voo", "BracosAbertos")]], [{ tipo: "nuvemVoadora", x: -1.8, z: -0.8, g: 0 }]]
];
/* encenação: perto (as distâncias como estão), afastados (×1,7), em diagonal (gira o grupo 35° e afasta ×1,3) */
const PS_ENC = [["perto", "perto", 1, 0], ["afastados", "afastados", 1.7, 0], ["diagonal", "em diagonal", 1.3, 35]];
/* 25 planos de mangá */
const PS_PLANOS = [
  ["geral", "plano geral (o lugar todo)", "establishing wide", { enq: "geral", az: 25, el: 14 }], ["conjunto", "conjunto (todos de corpo inteiro)", "full group shot", { enq: "conjunto", az: 20, el: 6 }],
  ["inteiro-a", "corpo inteiro do protagonista", "full shot on the lead", { alvo: "A", enq: "inteiro", az: 20, el: 4 }], ["americano-a", "americano (do joelho para cima)", "cowboy shot on the lead", { alvo: "A", enq: "americano", az: 25, el: 4 }],
  ["medio-a", "plano médio do protagonista", "medium shot on the lead", { alvo: "A", enq: "medio", az: 25, el: 2 }], ["close-a", "close no rosto (decisão)", "close-up on the lead", { alvo: "A", enq: "close", az: 20 }],
  ["olhos-a", "close nos olhos (faixa do painel)", "extreme close-up on the eyes", { alvo: "A", enq: "detalhe", az: 0, el: 0 }], ["contra-heroico", "contra-plongée heroico (de baixo)", "heroic low angle", { alvo: "A", enq: "inteiro", az: 15, el: -30 }],
  ["contra-grupo", "grupo de baixo para cima", "low angle group shot", { enq: "conjunto", az: 10, el: -24 }], ["plongee", "de cima (personagem pequeno)", "high angle", { alvo: "A", enq: "inteiro", az: 30, el: 40 }],
  ["aereo", "vista aérea do campo de batalha", "overhead battlefield", { enq: "geral", az: 0, el: 78 }], ["holandes-a", "holandês (inclinado) no protagonista", "dutch angle on the lead", { alvo: "A", enq: "americano", az: 35, el: -6, roll: 18 }],
  ["holandes-grupo", "holandês no conjunto", "dutch wide", { enq: "conjunto", az: 40, el: 4, roll: -16 }], ["perfil", "de perfil (corte lateral)", "profile shot", { enq: "conjunto", az: 90, el: 3 }],
  ["perfil-oposto", "perfil pelo outro lado", "reverse profile", { enq: "conjunto", az: -90, el: 3 }], ["costas-a", "por trás do protagonista", "over-the-back shot", { alvo: "A", enq: "americano", az: 180, el: 8 }],
  ["ombro-a", "por cima do ombro do protagonista", "over-the-shoulder", { tipo: "ombro", sobre: "A", alvo: "B", lado: 1, tras: 0.3, lateral: 0.25 }], ["ombro-b", "por cima do ombro do outro", "reverse over-the-shoulder", { tipo: "ombro", sobre: "B", alvo: "A", lado: -1, tras: 0.3, lateral: 0.25 }],
  ["close-b", "close no outro (reação)", "reaction close-up", { alvo: "B", enq: "close", az: -20 }], ["medio-b", "plano médio do outro", "medium shot on the other", { alvo: "B", enq: "medio", az: -25, el: 2 }],
  ["pes", "detalhe dos pés firmes no chão", "feet insert", { tipo: "livre", ref: "A", pos: [0.5, 0.25, 1.5], olha: [0.3, 0.15, 0], lente: 35 }], ["medio-lado", "plano médio de lado (o gesto)", "side medium shot", { alvo: "A", enq: "medio", az: 75, el: 6 }],
  ["painel-largo", "painel largo (cinemascope)", "widescreen panel", { enq: "conjunto", az: 15, el: 2, lente: 22 }], ["tele", "teleobjetiva comprimida", "compressed telephoto", { enq: "conjunto", az: 25, el: 4, lente: 120 }],
  ["giro-90", "três quartos pelo outro lado", "reverse three-quarter", { enq: "conjunto", az: -40, el: 8 }]
];
let psN = 0;
for (const [sid, snome, sgrupo, papeis, objs] of PS_SIT) for (const [eid, enome, k, giro] of PS_ENC) for (const [pid, pnome, ptec, pc] of PS_PLANOS) {
  const n = papeis.length, g = giro * Math.PI / 180, arranjo = {}, ps = PS_PAP.slice(0, n);
  papeis.forEach(([x, z, gg, pose, acao], i) => { const X = x * k, Z = z * k, wx = X * Math.cos(g) + Z * Math.sin(g), wz = -X * Math.sin(g) + Z * Math.cos(g), po = pose(); arranjo[ps[i]] = Object.assign({ x: +wx.toFixed(2), z: +wz.toFixed(2), g: Math.round(gg + giro) }, po ? { pose: po } : {}, acao ? { acao } : {}); });
  const objetos = (objs || []).map((o, i) => { const X = o.x * k, Z = o.z * k; return Object.assign({}, o, { nome: "ps-" + o.tipo + (i ? i + 1 : ""), x: +(X * Math.cos(g) + Z * Math.sin(g)).toFixed(2), z: +(-X * Math.sin(g) + Z * Math.cos(g)).toFixed(2), g: (o.g || 0) + giro }); });
  /* plano que pede B numa cena de uma pessoa só: vira o equivalente no A */
  let cam = Object.assign({ tipo: "orbita" }, pc); if (n < 2 && (cam.alvo === "B" || cam.tipo === "ombro")) cam = { tipo: "orbita", alvo: "A", enq: cam.enq || "medio", az: (cam.az || 0) - 160, el: cam.el || 4 };
  if (!cam.alvo && cam.tipo === "orbita") Object.assign(cam, { alvo: ps.length > 1 ? ps : "A", ref: "A" });
  pcAdd("shonen." + sid + "." + eid + "." + pid, { grupo: "Mangá de ação/" + sgrupo + "/" + snome, nome: pnome + " — " + snome + " (" + enome + ")", tecnico: ptec, desc: snome + ", " + enome + "; " + pnome, papeis: ps, arranjo, objetos, cam, shonen: true }); psN++; }
const PS_TOTAL = psN;
export { PS_SIT, PS_PLANOS, PS_ENC, PS_TOTAL, psPose };
