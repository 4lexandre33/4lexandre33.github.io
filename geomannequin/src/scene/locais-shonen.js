/* GeoMannequin — LUGARES DE MANGÁ DE AÇÃO (shōnen): 120 lugares-base inspirados no clima de mangás de piratas, torneios de luta,
   vilas ninja, mundo dos espíritos, escolas de feitiçaria e guildas de magia — nomes e desenhos ORIGINAIS. Cada um tem 25
   VARIANTES = 5 estados × 5 climas: "local preset conves-navio variante destruido-noite".
   Estados: intacto · destruido (crateras, escombros, pilares caídos) · festival (lanternas, bandeirolas, barraca) · abandonado (mato,
   pedras, telhas quebradas) · energizado (círculo mágico, coluna e esferas de energia).
   Climas: dia · noite (luz de noite + lanternas/tochas acesas) · entardecer · chuva (poças) · neve (manchas de neve no chão).
   120 × 25 = 3.000 lugares. As peças novas vão nos cantos e beiradas mais livres do lugar (longe do que já existe). */
import { LOCAIS_PRONTOS, LP_SIN } from "./locais-prontos.js";

const lsN = v => +(+v).toFixed(2), lsP = (x, z) => "(" + lsN(x) + "," + lsN(z) + ")", lsR = (x0, z0, x1, z1) => lsN(x0) + "," + lsN(z0) + " a " + lsN(x1) + "," + lsN(z1);
const LS_NAT = /^(arvore|arbusto|pedra|palmeira|agua|cerca)$/, LS_GEN = /^(caixa|cubo|cilindro|mesa|cadeira|banco|cama|barril|mesaRedonda|coluna|cano)$/;
/* desenha: d = { sala?, paredes?, piso, chaos, itens: [tipo, x, z, giro, nome?, extra?], marcas, extra(o, r, g) } em METROS no tamanho padrão */
function lsGerar(d) { return (o, r) => { const P = d.padrao, W = o.largura, D = o.profundidade, sx = W / P.largura, sz = D / P.profundidade, x0 = -W / 2, z0 = -D / 2, x1 = W / 2, z1 = D / 2;
  const out = ["chao retangulo " + lsR(x0 - 1, z0 - 1, x1 + 1, z1 + 1) + " classe " + (d.piso || "piso")];
  for (const [cl, a, b, c, e] of d.chaos || []) out.push("chao retangulo " + lsR(a * sx, b * sz, c * sx, e * sz) + " classe " + cl);
  if (d.sala) out.push("sala \"" + d.sala + "\" retangulo " + lsR(x0, z0, x1, z1) + " altura " + (o.altura || P.altura || 3) + " " + (d.paredes || "porta lado sul janela lado norte") + " vazada");
  const tot = {}, us = {}; for (const it of d.itens || []) { const k = it[4] || it[0]; tot[k] = (tot[k] || 0) + 1; }
  for (const [tipo, x, z, g, nome, ex] of d.itens || []) {
    if (tipo === "muro") { /* muro reto: tamanho CxExA, giro 0 = ao longo de x */ const t = /tamanho ([\d.]+)x([\d.]+)x([\d.]+)/.exec(ex || ""), a = (g || 0) * Math.PI / 180, L = +t[1], dx = Math.cos(a) * L / 2 * sx, dz = Math.sin(a) * L / 2 * sz;
      out.push("muro linha " + lsP(x * sx - dx, z * sz - dz) + " " + lsP(x * sx + dx, z * sz + dz) + " altura " + lsN(+t[3]) + " espessura " + lsN(+t[2]) + (ex.includes("classe") ? "" : " classe pedra")); continue; }
    let nm = nome || tipo; us[nm] = (us[nm] || 0) + 1; if (tot[nm] > 1) nm += " " + us[nm];
    out.push(LS_NAT.test(tipo) && !nome ? tipo + " em " + lsP(x * sx, z * sz) + (g ? " gira " + g : "") + (ex ? " " + ex : "")
      : (LS_GEN.test(tipo) ? tipo : "objeto " + tipo) + " \"" + nm + "\" em " + lsP(x * sx, z * sz) + (g ? " gira " + g : "") + (ex ? " " + ex : "")); }
  for (const [nm, x, z] of d.marcas || []) out.push("marca \"" + nm + "\" em " + lsP(x * sx, z * sz));
  if (d.extra) out.push(...d.extra(o, r, { sx, sz, W, D }));
  return out; }; }

/* ---------- variantes ---------- */
const LS_ESTADOS = ["intacto", "destruido", "festival", "abandonado", "energizado"], LS_CLIMAS = ["dia", "noite", "entardecer", "chuva", "neve"];
const LS_VARIANTES = LS_ESTADOS.flatMap(e => LS_CLIMAS.map(c => e + "-" + c));
const LS_ROT = { intacto: "", destruido: "destruído na luta", festival: "em festival", abandonado: "abandonado", energizado: "energizado", dia: "de dia", noite: "à noite", entardecer: "ao entardecer", chuva: "na chuva", neve: "na neve" };
/* pontos livres: candidatos numa grade dentro do lugar, escolhidos longe das peças que já existem e uns dos outros */
function lsLivres(linhas, W, D, n, interior) { const usados = []; for (const l of linhas) { if (/^(chao|sala|marca|regiao|nivel)\b/.test(l)) { const m = /^marca "[^"]*" em \(([-\d.]+),([-\d.]+)\)/.exec(l); if (m) usados.push([+m[1], +m[2], 1.6]); continue; }
    const ps = [...l.matchAll(/\(([-\d.]+),([-\d.]+)\)/g)].map(m => [+m[1], +m[2]]); for (const p of ps) usados.push([p[0], p[1], 1.4]);
    const tm = /tamanho ([\d.]+)x([\d.]+)/.exec(l), gm = /gira (-?[\d.]+)/.exec(l); if (tm && ps.length === 1) { const A = +tm[1], Bz = +tm[2], g = (gm ? +gm[1] : 0) * Math.PI / 180, c = Math.cos(g), sn = Math.sin(g); /* a área toda do objeto grande */
      for (let u = -A / 2; u <= A / 2 + 0.01; u += 1.5) for (let v = -Bz / 2; v <= Bz / 2 + 0.01; v += 1.5) usados.push([ps[0][0] + u * c + v * sn, ps[0][1] - u * sn + v * c, 1.2]); }
    if (/^muro linha/.test(l) && ps.length >= 2) { const [a, b] = ps, n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.2); for (let k = 1; k < n; k++) usados.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n, 1.6]); } }
  const fx = interior ? 0.4 : 0.44, cand = []; for (let i = 0; i <= 8; i++) for (let j = 0; j <= 8; j++) cand.push([(-fx + 2 * fx * i / 8) * W, (-fx + 2 * fx * j / 8) * D]);
  const esc = []; for (let k = 0; k < n; k++) { let best = null, bd = -1; for (const c of cand) { let d = 1e9; for (const u of usados) d = Math.min(d, Math.hypot(c[0] - u[0], c[1] - u[1]) - u[2]); for (const e of esc) d = Math.min(d, Math.hypot(c[0] - e[0], c[1] - e[1]) - 2); if (d > bd) { bd = d; best = c; } } if (!best) break; esc.push(best); usados.push([best[0], best[1], 1.6]); }
  return esc; }
function lsVariar(L) { return (o, v, linhas, r) => { const [e0, c0] = String(v).toLowerCase().split("-"), e = LS_ESTADOS.includes(e0) ? e0 : "intacto", c = LS_CLIMAS.includes(c0) ? c0 : "dia", W = o.largura, D = o.profundidade, inter = L.grupo === "interior", out = [];
  const pts = lsLivres(linhas, W, D, 7, inter), P = k => pts[k] || [0, 0], pq = Math.min(W, D) < 9; let n = 0; const obj = (t, k, md, ex) => out.push("objeto " + t + " \"" + t + " " + (++n) + "\" em " + lsP(...P(k)) + (md ? " modelo " + md : "") + (ex ? " " + ex : ""));
  if (e === "destruido") { obj(pq || inter ? "pedregulhos" : "cratera", 0); obj("pilarQuebrado", 1, "branco-quebrado"); obj("pedregulhos", 2); if (!pq) obj(inter ? "telhaQuebrada" : "arvoreQuebrada", 3); }
  if (e === "festival") { obj("lanternaPapel", 0, null, "base 2.2"); obj("lanternaPapel", 1, "dourado-novo", "base 2.2"); obj("bandeirolasTorneio", 2); if (!pq) obj(inter ? "mesaLanchonete" : "lanchoneteTorneio", 3); }
  if (e === "abandonado") { out.push("arbusto em " + lsP(...P(0)), "pedra em " + lsP(...P(1))); obj("telhaQuebrada", 2); if (!pq) obj("carteiraQuebrada", 3, "preto-quebrado"); }
  if (e === "energizado") { obj("circuloMagico", 0, "azul-energizado"); obj("esferaEnergia", 1, "azul-energizado", "base 1.2"); if (!pq) obj("pilarEnergia", 2, "branco-energizado"); }
  if (c === "noite") { obj(inter ? "lampiaoNavio" : "tochaAzul", 4, inter ? "dourado-novo" : null); obj(inter ? "lanternaPapel" : "lanternaPedra", 5); }
  if (c === "chuva" && !inter) { for (const k of [4, 5, 6]) { const [x, z] = P(k); out.push("agua em " + lsP(x, z) + " tamanho 1.6x1.2x0.05"); } }
  if (c === "neve" && !inter) { for (const k of [4, 5, 6, 0, 1, 2]) { const [x, z] = P(k); out.push("chao circulo em " + lsP(x, z) + " raio " + lsN(2.4 + r() * 1.8) + " classe neve"); } }
  return { linhas: out, hora: c === "noite" ? "noite" : c === "entardecer" ? "entardecer" : c === "chuva" ? "tarde" : "dia", clima: c === "chuva" ? "chuva" : c === "neve" ? "neve" : null, sufixo: [LS_ROT[e], LS_ROT[c]].filter(Boolean).join(", ") }; }; }

const LS = {};
const lugarSh = (familia, id, nome, grupo, desc, padrao, d) => { const L = { nome, grupo, desc, padrao, familia, shonen: true, variantes: LS_VARIANTES.slice(), marcas: (d.marcas || []).map(m => m[0]), camera: d.camera || "geral alto lado 3/4", gerar: lsGerar(Object.assign({ padrao }, d)) }; L.variar = lsVariar(L); LS[id] = L; };
const EXT = (W, D) => ({ largura: W, profundidade: D, altura: 0 }), INT = (W, D, H = 3.2) => ({ largura: W, profundidade: D, altura: H });
const sp = (f, ...a) => lugarSh(f, ...a);

/* ============ PIRATAS E MAR (20) ============ */
const FP = "Piratas e mar";
sp(FP, "conves-navio", "Convés do navio pirata", "exterior", "convés largo com mastro, timão na popa, canhões nas bordas, barris e o mar em volta", EXT(14, 30), { piso: "madeira",
  itens: [["mastroVela", 0, 0, 0], ["timaoNavio", 0, -12, 0], ["canhaoNavio", -5.6, 4, 90], ["canhaoNavio", 5.6, 4, -90], ["barrilPolvora", -5, -6, 0], ["barrilRum", 5, -6, 0], ["cordaEnrolada", -4, 9, 0], ["sinoNavio", 4.6, 10, 0], ["bandeiraCaveira", 0, 13.6, 0]],
  marcas: [["timão", 0, -10.6], ["proa", 0, 12], ["mastro", 1.6, 1.4]] });
sp(FP, "porto-pirata", "Porto pirata", "exterior", "cais de madeira, navio atracado ao fundo, caixotes, cartazes de recompensa e taverna", EXT(36, 30), { piso: "pedra", chaos: [["madeira", -18, -15, 18, -6]],
  itens: [["navioPirata", 0, -12, 90, null, "tamanho 16x5x8"], ["caixoteFrutas", -10, -4, 20], ["caixoteFrutas", -8, -2, -10], ["barrilRum", -12, 2, 0], ["cartazRecompensa", 8, 4, 180], ["cartazRecompensa", 10, 4, 180], ["lampiaoNavio", 4, -6, 0], ["redeCarga", 14, -8, 0], ["boiaPorto", -15, -12, 0]],
  marcas: [["cais", 0, -8], ["cartazes", 9, 2.6]] });
sp(FP, "ilha-tesouro", "Ilha do tesouro", "exterior", "praia de ilha com palmeiras tortas, rochedos, baú enterrado e mapa", EXT(36, 30), { piso: "areia", chaos: [["grama", -18, 6, 18, 15]],
  itens: [["palmeiraTorta", -10, 6, 0], ["palmeiraTorta", 9, 8, 140], ["rochaPraia", -4, -2, 0], ["bauTesouro", 4, -4, 30], ["pa", 6, -3, 0], ["fogueiraPraia", -8, -6, 0], ["rochaGigante", 12, -6, 0]],
  marcas: [["tesouro", 4, -6], ["fogueira", -8, -8]], extra: (o, r, g) => [0, 1, 2, 3, 4].map(i => "agua em " + lsP(0, (-11.5 - i * 0.8) * g.sz) + " tamanho " + lsN(36 * g.sx) + "x" + lsN(0.85 * g.sz) + "x0.2") });
sp(FP, "taverna-porto", "Taverna do porto", "interior", "taverna de marinheiros: balcão com barris, mesas com canecas gigantes, mapa na parede", INT(14, 10, 3.6), { sala: "Taverna do porto", piso: "madeira",
  itens: [["balcaoGuilda", 0, 3.8, 180], ["mesaLongaGuilda", -2, -1.4, 0, null, "tamanho 5x1.4x0.8"], ["bancoTaverna", -2, -2.8, 0, null, "tamanho 5x0.5x0.45"], ["canecaGigante", 3.6, -1.2, 0], ["mapaContinente", -6.8, 1, 90], ["barrilRum", 5.6, -3.6, 0]],
  marcas: [["balcão", 0, 2.6], ["mesa", -2, -3.6]] });
sp(FP, "mercado-porto", "Mercado do porto", "exterior", "feira do cais com barracas de peixe e frutas, redes, barris e caixotes", EXT(30, 20), { piso: "pedra",
  extra: (o, r, g) => { const out = []; for (let i = 0; i < 3; i++) for (const s of [-1, 1]) { const x = -9 + i * 9, z = s * 5; out.push("mesa \"banca " + (i * 2 + (s > 0 ? 2 : 1)) + "\" em " + lsP(x * g.sx, z * g.sz) + " tamanho 3x1.2x0.9 classe madeira", "cubo \"toldo " + (i * 2 + (s > 0 ? 2 : 1)) + "\" em " + lsP(x * g.sx, (z + s * 0.4) * g.sz) + " tamanho 3.4x2x0.1 base 2.4 cor " + ["#3a6a9a", "#c8322c", "#e6b33a"][i]); } return out; },
  itens: [["caixoteFrutas", -13, 0, 0], ["redeCarga", 13, 0, 0], ["barrilRum", 11, -8, 0], ["boiaPorto", -12, -8, 0]], marcas: [["corredor", 0, 0], ["feirante", -9, 6.4]] });
sp(FP, "estaleiro", "Estaleiro", "exterior", "navio em construção no berço, andaimes, tábuas, cordas e ferramentas", EXT(36, 30), { piso: "terra",
  itens: [["bote", 0, 0, 90, "casco em obra", "tamanho 6x16x4"], ["andaime", 0, 6, 90], ["andaime", 0, -6, 90], ["bancadaFerramentas", -12, 8, 180], ["cordaEnrolada", 12, 8, 0], ["tabua", -12, -8, 30], ["tabua", -11, -9, 40], ["marreta", 10, -8, 0]],
  marcas: [["obra", 0, -5], ["bancada", -12, 6.4]] });
sp(FP, "caverna-tesouro", "Caverna do tesouro", "interior", "gruta com baús abertos, montes de moedas, tochas e uma passagem estreita", INT(16, 14, 4), { sala: "Caverna do tesouro", paredes: "porta lado sul", piso: "pedra",
  itens: [["bauTesouro", -3, 4, 180], ["bauTesouro", 3, 4.4, 160], ["cofreForte", 6, 2, -90], ["tocha", -7.4, 0, 90, null, "base 1.4"], ["tocha", 7.4, -2, -90, null, "base 1.4"], ["rochas", -5, -4, 0], ["esqueletoDidatico", 6, -4, -45, "esqueleto pirata"]],
  marcas: [["tesouro", 0, 2.4], ["entrada", 0, -5.6]] });
sp(FP, "fortaleza-marinha", "Fortaleza da marinha (pátio)", "exterior", "pátio murado com canhões nas ameias, bandeira, jaula de prisioneiro e portão", EXT(34, 30), { piso: "pedra",
  itens: [["muro", 0, 14, 0, null, "tamanho 34x1x6"], ["canhaoNavio", -8, 12, 180], ["canhaoNavio", 8, 12, 180], ["gaiolaPrisao", -10, -4, 0], ["bandeira", 12, 6, 0], ["portaoFerro", 0, -14, 0], ["placa", 6, -12, 0]],
  marcas: [["pátio", 0, 0], ["jaula", -10, -1]] });
sp(FP, "conves-restaurante", "Restaurante flutuante (convés)", "exterior", "convés com mesas redondas, cozinha aberta com fogão, panelões e o mar", EXT(24, 20), { piso: "madeira",
  itens: [["fogao", -8, 8, 180], ["balcao", -4, 8, 180], ["caldeiraoGuilda", -10, 4, 0], ["mesaRedonda", 2, 0, 0, "mesa 1", "raio 0.8 altura 0.75"], ["mesaRedonda", 7, 3, 0, "mesa 2", "raio 0.8 altura 0.75"], ["mesaRedonda", 6, -5, 0, "mesa 3", "raio 0.8 altura 0.75"], ["pratoFesta", 2, 0, 0, null, "base 0.76"], ["lampiaoNavio", 10, 8, 0]],
  marcas: [["cozinheiro", -8, 6.4], ["mesa", 2, -1.6]] });
sp(FP, "coliseu-ilha", "Coliseu da ilha", "exterior", "arena redonda de areia, arquibancadas em volta, portões de entrada e placar", EXT(40, 40), { piso: "pedra", extra: (o, r, g) => { const out = ["chao circulo em (0,0) raio " + lsN(13 * Math.min(g.sx, g.sz)) + " classe areia"]; for (let i = 0; i < 8; i++) { const a = i * 0.785 + 0.39; out.push("objeto arquibancadaTorneio \"arquibancada " + (i + 1) + "\" em " + lsP(Math.cos(a) * 17 * g.sx, Math.sin(a) * 17 * g.sz) + " gira " + Math.round(90 - a * 57.3)); } return out; },
  itens: [["portaoFerro", 0, -15, 0], ["placarTorneio", 0, 16, 180]], marcas: [["centro", 0, 0], ["portão", 0, -12]] });
sp(FP, "ilha-gelo", "Ilha de gelo", "exterior", "campo de neve com rochas, pinheiros carregados, cristais de gelo e um lago congelado", EXT(36, 30), { piso: "neve", chaos: [["gelo", -6, -10, 10, -2]],
  itens: [["pinheiro", -12, 8, 0], ["pinheiro", -8, 11, 0], ["pinheiro", 12, 9, 0], ["cristais", 8, 2, 0], ["cristais", -4, -12, 0], ["rochaGigante", -12, -4, 0], ["fogueiraPraia", 4, 6, 0]], marcas: [["lago", 2, -6], ["fogueira", 4, 3.6]] });
sp(FP, "floresta-gigante", "Floresta de árvores gigantes", "exterior", "mata com troncos enormes, raízes altas, cogumelos gigantes e trilha", EXT(40, 40), { piso: "grama", chaos: [["terra", -2, -20, 2, 20]],
  itens: [["arvoreTreino", -10, 8, 0], ["arvoreTreino", 11, -6, 60], ["arvoreTreino", -12, -10, 120], ["cogumeloGigante", 8, 10, 0], ["cogumeloGigante", -6, -2, 40], ["troncoCaido", 6, 2, 30], ["rochas", 12, 14, 0]], marcas: [["trilha", 0, -14], ["clareira", 0, 4]] });
sp(FP, "cidade-canais", "Cidade dos canais", "exterior", "canal de água no meio, pontes em arco, casas dos dois lados e barco de passeio", EXT(30, 30), { piso: "pedra", extra: (o, r, g) => [-2, -1, 0, 1, 2].map(i => "agua em " + lsP(0, i * 5.6 * g.sz) + " tamanho " + lsN(6 * g.sx) + "x" + lsN(5.65 * g.sz) + "x0.3"),
  itens: [["ponteArco", 0, 6, 90, "ponte 1", "tamanho 2.4x8x1.4"], ["ponteArco", 0, -8, 90, "ponte 2", "tamanho 2.4x8x1.4"], ["cubo", -10, 0, 0, "casa oeste", "tamanho 6x14x7 cor #d8c8a8"], ["cubo", 10, 0, 0, "casa leste", "tamanho 6x14x7 cor #c8a888"], ["barcoGuilda", 0, -1, 0, "barco", "tamanho 2.4x6x3"], ["lampiaoNavio", -5, 10, 0]],
  marcas: [["margem oeste", -5.4, -3], ["margem leste", 5.4, -3]] });
sp(FP, "ilha-vulcao", "Ilha do vulcão", "exterior", "chão de rocha escura, rios de lava (faixas laranja), rochas e fumaça", EXT(36, 30), { piso: "pedra", chaos: [["terra", -18, -15, 18, 15]],
  extra: (o, r, g) => [0, 1, 2].map(i => "chao retangulo " + lsR((-16 + i * 6) * g.sx, (4 - i * 5) * g.sz, (-12 + i * 9) * g.sx, (6 - i * 5) * g.sz) + " classe lava"),
  itens: [["rochaGigante", -10, 8, 0], ["rochas", 10, 6, 0], ["fumacaBomba", 12, 12, 0], ["pedregulhos", -4, -10, 0], ["pilarQuebrado", 6, -8, 0]], marcas: [["passagem", 0, 0]] });
sp(FP, "base-naval", "Base naval (doca)", "exterior", "doca de concreto, navio de guerra atracado, guindaste, caixas e bandeira", EXT(40, 30), { piso: "pedra",
  itens: [["navio", 0, -11, 90, "navio de guerra", "tamanho 20x7x9"], ["andaime", 14, -6, 0, "guindaste"], ["pilhaCaixas", -12, 0, 0], ["pilhaCaixas", -14, 4, 30], ["bandeira", 16, 10, 0], ["canhaoNavio", -4, -8, 180], ["canhaoNavio", 4, -8, 180]], marcas: [["doca", 0, -6], ["comando", 10, 8]] });
sp(FP, "cais-noturno", "Cais vazio à noite", "exterior", "cais comprido de tábuas, lampiões, bote amarrado e água escura dos dois lados", EXT(20, 34), { piso: "madeira", extra: (o, r, g) => [-1, 1].map(s => "agua em " + lsP(s * 7.5 * g.sx, 0) + " tamanho " + lsN(5 * g.sx) + "x" + lsN(34 * g.sz) + "x0.3"),
  itens: [["lampiaoNavio", -3.6, 8, 0], ["lampiaoNavio", 3.6, -4, 0], ["bote", -7, 6, 0], ["cordaEnrolada", 3, 12, 0], ["caixoteFrutas", -3, -10, 0]], marcas: [["ponta", 0, 14], ["entrada", 0, -15]] });
sp(FP, "vila-pescadores", "Vila de pescadores", "exterior", "casinhas de madeira, varais de peixe, barcos na areia e redes", EXT(34, 28), { piso: "areia", chaos: [["terra", -17, 2, 17, 14]],
  itens: [["cubo", -10, 9, 0, "casa 1", "tamanho 6x5x4 cor #a87a52"], ["cubo", 2, 10, 0, "casa 2", "tamanho 6x5x4 cor #8a6a4a"], ["varal", -2, 4, 0], ["barcoEncalhado", 10, -6, 30], ["redeCarga", 12, 4, 0], ["fogueiraPraia", -6, -4, 0]], marcas: [["praia", 0, -6], ["varal", -2, 2.6]] });
sp(FP, "deserto-reino", "Cidade do deserto (praça)", "exterior", "praça de areia com palácio ao fundo, poço, toldos e camelos imaginários", EXT(36, 30), { piso: "areia", chaos: [["pedra", -10, 4, 10, 15]],
  itens: [["cubo", 0, 12, 0, "palácio", "tamanho 18x5x9 cor #e0c890"], ["poco", 0, 0, 0], ["barracaLamen", -10, -4, 90, "barraca de tâmaras"], ["palmeiraTorta", 10, -6, 0], ["palmeiraTorta", -12, 8, 90]], marcas: [["poço", 0, -2.4], ["palácio", 0, 8]] });
sp(FP, "ilha-ceu", "Ilha no céu (sobre as nuvens)", "exterior", "terra flutuando sobre nuvens, templo pequeno, árvores e pontes de nuvem", EXT(30, 30), { piso: "grama",
  extra: (o, r, g) => [0, 1, 2, 3, 4, 5].map(i => "objeto fumacaBomba \"nuvem " + (i + 1) + "\" em " + lsP(Math.cos(i) * 15 * g.sx, Math.sin(i) * 15 * g.sz)),
  itens: [["toriiVermelho", 0, 6, 0, null, "tamanho 6x1x6"], ["arvore", -8, 4, 0], ["arvore", 8, -6, 0], ["sinoVitoria", 6, 8, 0]], marcas: [["portal", 0, 3.6], ["borda", 0, -12]] });
sp(FP, "prisao-subaquatica", "Prisão (corredor de celas)", "interior", "corredor de pedra com celas de grade, tochas, correntes e mesa do guarda", INT(16, 10, 3.6), { sala: "Prisão", paredes: "porta lado sul", piso: "pedra",
  itens: [["portaoGrade", -5, 3, 180, "cela 1"], ["portaoGrade", 0, 3, 180, "cela 2"], ["portaoGrade", 5, 3, 180, "cela 3"], ["correntePresa", -6, -2, 0], ["tocha", -7.4, -2, 90, null, "base 1.6"], ["mesa", 5, -3, 0, "mesa do guarda", "tamanho 1.4x0.8x0.75"], ["cadeira", 5, -4, 0]],
  marcas: [["corredor", 0, 0], ["guarda", 5, -4.4]] });

/* ============ TORNEIO E TREINO (20) ============ */
const FT = "Torneio e treino";
sp(FT, "arena-torneio", "Arena do torneio", "exterior", "plataforma quadrada de pedra, arquibancadas, gongo, placar e a mesa do locutor", EXT(44, 40), { piso: "grama",
  itens: [["ringueTorneio", 0, 0, 0, null, "tamanho 16x16x0.45"], ["arquibancadaTorneio", -16, 12, 135], ["arquibancadaTorneio", 16, 12, -135], ["gongoTorneio", -12, -12, 45], ["placarTorneio", 0, 18, 180], ["microfoneLocutor", 12, -12, -45], ["bandeirolasTorneio", 18, -2, 0]],
  marcas: [["canto 1", -4, -4], ["canto 2", 4, 4], ["centro", 0, 0]] });
sp(FT, "deserto-rochoso", "Deserto rochoso (planeta distante)", "exterior", "chão rachado, pilares de rocha altos, crateras e céu aberto", EXT(40, 40), { piso: "terra",
  itens: [["coluna", -12, 10, 0, "rocha alta 1", "raio 2.4 altura 12 classe pedra"], ["coluna", 13, -8, 0, "rocha alta 2", "raio 2 altura 9 classe pedra"], ["cratera", 0, -10, 0], ["pedregulhos", 8, 10, 0], ["rochaGigante", -10, -12, 0]], marcas: [["duelo 1", -4, 2], ["duelo 2", 4, 2]] });
sp(FT, "casinha-ilha", "Casinha na ilha do mestre", "exterior", "ilhota de areia com casa rosa pequena, palmeira, cadeira de praia e o mar em volta", EXT(30, 30), { piso: "areia",
  extra: (o, r, g) => [-1, 1].flatMap(s => [s * 13.5 * g.sx].map(x => "agua em " + lsP(x, 0) + " tamanho " + lsN(3 * g.sx) + "x" + lsN(30 * g.sz) + "x0.3")),
  itens: [["cubo", 0, 6, 0, "casinha", "tamanho 7x6x5 cor #e8a0a8"], ["palmeiraTorta", 6, 4, 0], ["cadeiraPraia", -4, -2, 180], ["guardaSol", -6, -3, 0], ["cascoPeso", 4, -4, 0]], marcas: [["porta", 0, 2.6], ["praia", 0, -6]] });
sp(FT, "templo-celeste", "Plataforma do templo no céu", "exterior", "plataforma branca redonda sobre as nuvens, palácio ao fundo, vasos e palmeiras", EXT(36, 36), { piso: "pedra", extra: (o, r, g) => ["chao circulo em (0,0) raio " + lsN(15 * Math.min(g.sx, g.sz)) + " classe piso"],
  itens: [["cubo", 0, 12, 0, "palácio", "tamanho 10x6x8 cor #f0eee8"], ["vasoFlores", -6, 6, 0], ["vasoFlores", 6, 6, 0], ["palmeiraTorta", -11, -4, 0], ["palmeiraTorta", 11, -4, 180], ["degrausInfinitos", 0, 7, 180, null, "tamanho 6x3x1.2"]], marcas: [["centro", 0, 0], ["escada", 0, 4]] });
sp(FT, "sala-tempo", "Sala branca do tempo", "exterior", "vazio branco sem fim, só um prédio pequeno com relógio de areia e pilares", EXT(40, 40), { piso: "piso",
  itens: [["cubo", 0, 14, 0, "casinha branca", "tamanho 8x6x5 cor #f4f4f2"], ["relogioAreia", 3, 10, 0], ["coluna", -6, 12, 0, "pilar 1", "raio 0.6 altura 6 classe piso"], ["coluna", 6, 12, 0, "pilar 2", "raio 0.6 altura 6 classe piso"]], marcas: [["treino", 0, 0], ["casinha", 0, 10]] });
sp(FT, "camara-gravidade", "Câmara de gravidade", "interior", "sala redonda de metal com máquina no centro, painéis e janelas redondas", INT(14, 14, 5), { sala: "Câmara de gravidade", paredes: "porta lado sul", piso: "metal",
  itens: [["camaraGravidade", 0, 0, 0, null, "tamanho 3x3x2.4"], ["computador", -5.6, 4, 90, "painel", "base 1"], ["halteres", 5.4, 4, -90]], marcas: [["treino", 0, -3], ["painel", -4.6, 4]] });
sp(FT, "cidade-futura", "Cidade do futuro (rua)", "exterior", "rua larga com prédios redondos, carros voadores parados, postes e plantas", EXT(36, 30), { piso: "pedra", chaos: [["asfalto", -18, -4, 18, 4]],
  itens: [["naveRedonda", -12, 9, 0, "prédio redondo 1", "tamanho 9x9x8"], ["naveRedonda", 12, 9, 0, "prédio redondo 2", "tamanho 8x8x7"], ["capsulaViagem", -10, -10, 0, null, "tamanho 4x4x3"], ["posteLuz", 6, -6, 0], ["posteLuz", -4, 6, 0], ["vasoPlanta", 14, -10, 0]], marcas: [["rua", 0, 0], ["calçada", 0, 6]] });
sp(FT, "campo-treino-montanha", "Campo de treino na montanha", "exterior", "platô de rocha com troncos de socar, pedras gigantes, baldes e uma cachoeira", EXT(34, 30), { piso: "terra",
  itens: [["troncoTreino", -8, 4, 0], ["troncoTreino", -4, 6, 0], ["rochaGigante", 8, 6, 0], ["baldesAgua", 6, -4, 0], ["cachoeiraTreino", -12, 12, 0], ["haltereGigante", 10, -8, 30]], marcas: [["treino", 0, 0], ["cachoeira", -12, 10]] });
sp(FT, "planeta-pequeno", "Planeta minúsculo", "exterior", "chão redondo de grama curvado, casinha, árvore e carro antigo", EXT(24, 24), { piso: "grama",
  itens: [["cubo", 0, 6, 0, "casinha", "tamanho 4x4x4 cor #e8e0c8"], ["arvore", -6, 2, 0], ["carroAntigo", 5, -3, 40, null, "tamanho 2.4x5x2"], ["poco", -3, -6, 0]], marcas: [["centro", 0, 0]] });
sp(FT, "laboratorio-genio", "Laboratório do cientista genial", "interior", "bancadas, cápsulas de cura, computador grande e robô desmontado", INT(14, 12, 4), { sala: "Laboratório", piso: "metal",
  itens: [["tanqueCura", -5, 4, 180], ["tanqueCura", -1.6, 4.4, 180], ["computador", 4, 5, 180, "computador grande", "base 0.9"], ["bancadaLab", 4, 4.6, 180], ["armaduraBatalha", 5.6, -3, -90], ["carrinhoFerramentas", -5, -3, 0]], marcas: [["cientista", 4, 3], ["cápsulas", -3, 2]] });
sp(FT, "cidade-arrasada", "Cidade arrasada", "exterior", "rua com prédios caídos, carros amassados, postes tortos e crateras", EXT(36, 30), { piso: "asfalto",
  itens: [["predioDestruido", -12, 10, 0], ["predioDestruido", 12, 10, 90], ["carroAmassado", -4, -4, 30], ["posteTorto", 6, -2, 0], ["cratera", 6, -10, 0], ["paredeRachada", -12, -10, 90]], marcas: [["rua", 0, 2], ["escombros", 6, -6]] });
sp(FT, "desfiladeiro", "Desfiladeiro", "exterior", "garganta estreita entre paredões, pedras caídas e um rio fino", EXT(20, 40), { piso: "terra", chaos: [["areia", -2, -20, 2, 20]],
  itens: [["muro", -9, 0, 90, null, "tamanho 40x2x14"], ["muro", 9, 0, 90, null, "tamanho 40x2x12"], ["rochaGigante", -5, 8, 0], ["pedregulhos", 4, -6, 0], ["rochas", -4, -12, 0]], marcas: [["meio", 0, 0], ["saída", 0, 17]] });
sp(FT, "campo-rochas", "Campo verde com rochas", "exterior", "planície de grama com rochas grandes espalhadas, ideal para uma luta aberta", EXT(40, 40), { piso: "grama",
  itens: [["rochaGigante", -12, 10, 0], ["rochaGigante", 13, 6, 40], ["rochaGigante", -6, -14, 80], ["rochas", 8, -10, 0], ["arvore", 16, 16, 0], ["arvore", -16, -6, 0]], marcas: [["duelo 1", -4, 0], ["duelo 2", 4, 0]] });
sp(FT, "quartel-inimigo", "Quartel inimigo (hangar)", "interior", "hangar de metal com naves redondas, caixotes, armaduras e painel de comando", INT(20, 16, 6), { sala: "Hangar", paredes: "porta lado sul", piso: "metal",
  itens: [["naveRedonda", -5, 3, 0, "nave 1", "tamanho 5x5x4.4"], ["naveRedonda", 5, 3, 0, "nave 2", "tamanho 5x5x4.4"], ["pilhaCaixas", -8, -5, 0], ["armaduraBatalha", 8.6, -5, -90], ["computador", 0, 7.6, 180, "painel", "base 1"]], marcas: [["entrada", 0, -6], ["comando", 0, 6]] });
sp(FT, "lago-montanha", "Lago da montanha", "exterior", "lago calmo entre pinheiros, pedra plana de meditação e cachoeira pequena", EXT(36, 30), { piso: "grama", extra: (o, r, g) => [0, 1, 2, 3, 4].map(i => "agua em " + lsP(0, (4 + (i - 2) * 2.4) * g.sz) + " tamanho " + lsN((14 - Math.abs(i - 2) * 3) * g.sx) + "x" + lsN(2.45 * g.sz) + "x0.3"),
  itens: [["pedraMeditacao", 0, -6, 0], ["pinheiro", -14, 10, 0], ["pinheiro", 14, 10, 0], ["pinheiro", -12, -10, 0], ["cachoeiraTreino", 0, 13, 180]], marcas: [["meditação", 0, -7.4], ["margem", 8, -4]] });
sp(FT, "dojo-montanha", "Dojô da montanha", "interior", "dojô de madeira com tatame, suporte de armas, placa de caligrafia e boneco de treino", INT(14, 12, 4), { sala: "Dojô da montanha", paredes: "porta lado sul janela lado leste", piso: "madeira",
  itens: [["tatameRedondo", 0, 0, 0, null, "tamanho 7x7x0.07"], ["suporteArmas", -6.4, 2, 90], ["dojoPlaca", 0, 5.8, 180, null, "base 2"], ["bonecoMadeira", 5, 3, -90], ["almofadaZabuton", 0, 4.6, 180]], marcas: [["mestre", 0, 4], ["aluno", 0, -1.6]] });
sp(FT, "tenda-torneio", "Bastidores do torneio", "interior", "sala de espera dos lutadores: bancos, armário, troféu e janela para a arena", INT(12, 9, 3.4), { sala: "Bastidores", piso: "piso",
  itens: [["bancoMadeiraVila", 0, -3, 0, null, "tamanho 6x0.6x0.45"], ["arquivo", -5.4, 3.4, 180, "armário"], ["trofeuTorneio", 4, 3.6, 0, null, "base 1"], ["mesa", 4, 3.6, 0, "mesinha", "tamanho 1.2x0.6x0.95"], ["sacoPancada", -3, 2, 0]], marcas: [["banco", 0, -2], ["porta", 0, -4]] });
sp(FT, "ruinas-batalha", "Ruínas depois da batalha", "exterior", "campo cheio de crateras, pilares quebrados, rastros de energia e fumaça", EXT(40, 40), { piso: "terra",
  itens: [["cratera", -8, 6, 0], ["cratera", 10, -8, 0], ["pilarQuebrado", 12, 10, 0], ["pilarQuebrado", -12, -10, 60], ["rastrosEnergia", 0, 0, 30], ["fumacaBomba", -14, 12, 0]], marcas: [["centro", 2, 2]] });
sp(FT, "estrada-montanha", "Estrada sinuosa da montanha", "exterior", "estrada de terra com mureta, despenhadeiro de um lado e rochas do outro", EXT(20, 40), { piso: "grama", chaos: [["terra", -4, -20, 4, 20]],
  itens: [["muro", 5, 0, 90, null, "tamanho 40x0.5x0.8"], ["rochaGigante", -8, 6, 0], ["rochas", -7, -10, 0], ["posteTorto", 5.6, 12, 0], ["placa", 5, -14, 0]], marcas: [["estrada", 0, 0]] });
sp(FT, "loja-capsulas", "Loja de cápsulas e aparelhos", "interior", "loja futurista com prateleiras de cápsulas, balcão, robô e radar na vitrine", INT(12, 9, 3.4), { sala: "Loja", piso: "piso",
  itens: [["balcaoLoja", 0, 2.6, 180], ["prateleiraMercado", -5, 0, 90], ["prateleiraMercado", 5, 0, -90], ["capsulaViagem", 3, -2.6, 0, null, "tamanho 1.6x1.6x1.2"], ["radarBolso", 0, 2.6, 0, null, "base 1"]], marcas: [["vendedor", 0, 3.6], ["cliente", 0, 1]] });

/* ============ VILA NINJA (20) ============ */
const FN = "Vila ninja";
sp(FN, "portao-vila-ninja", "Portão da vila escondida", "exterior", "portão grande verde, guarita, árvores altas e a estrada de chegada", EXT(36, 30), { piso: "terra", chaos: [["grama", -18, -15, -6, 15], ["grama", 6, -15, 18, 15]],
  itens: [["portaoVila", 0, 6, 0, null, "tamanho 12x1.5x13"], ["barracaLamen", 9, 0, -90, "guarita", "tamanho 4x3x3"], ["arvoreTreino", -12, 0, 0], ["arvoreTreino", 13, 10, 0], ["estandarteVila", -8, 6, 0]], marcas: [["portão", 0, 3.4], ["estrada", 0, -10]] });
sp(FN, "rua-vila-ninja", "Rua principal da vila", "exterior", "rua de terra com casas de telhado, barraca de macarrão, lanternas e postes", EXT(36, 24), { piso: "terra",
  itens: [["telhadoVila", -10, 8, 0, "casa 1", "tamanho 8x6x5"], ["telhadoVila", 10, 8, 0, "casa 2", "tamanho 8x6x5"], ["barracaLamen", 0, 9, 180], ["lanternaPapel", -4, -6, 0, null, "base 2"], ["lanternaPapel", 4, -6, 0, null, "base 2"], ["cartazMissoes", 14, -6, 180], ["pocoVila", -14, -6, 0]], marcas: [["rua", 0, 0], ["barraca", 0, 6.4]] });
sp(FN, "telhados-vila", "Telhados da vila", "exterior", "corrida pelos telhados: quatro casas em degrau, chaminés e varal entre elas", EXT(36, 24), { piso: "terra",
  itens: [["telhadoVila", -12, 0, 0, "telhado 1", "tamanho 9x7x5"], ["telhadoVila", 0, 0, 0, "telhado 2", "tamanho 8x7x6.5"], ["telhadoVila", 12, 0, 0, "telhado 3", "tamanho 9x7x4.4"], ["varal", 6, 8, 0], ["lanternaPapel", -6, 8, 0, null, "base 3"]], marcas: [["chão", 0, -9]] });
sp(FN, "campo-treino-ninja", "Campo de treino (três postes)", "exterior", "clareira com três postes de madeira, alvos com lâminas, rio e pedra memorial", EXT(34, 30), { piso: "grama",
  itens: [["postesTreino", 0, 4, 0, null, "tamanho 3x0.5x1.1"], ["alvoTreino", -10, 6, 0], ["alvoTreino", 10, 6, 0], ["lapideEspirito", -8, -6, 0, "pedra memorial"], ["arvoreTreino", 12, -10, 0], ["bancoDeTreino", 4, -6, 0]], marcas: [["postes", 0, 2], ["memorial", -8, -8]] });
sp(FN, "floresta-ninja", "Floresta densa", "exterior", "árvores altas com raízes, galhos para pular, bambuzal e névoa entre os troncos", EXT(40, 40), { piso: "grama",
  itens: [["arvoreTreino", -10, 10, 0], ["arvoreTreino", 10, 12, 90], ["arvoreTreino", 12, -8, 200], ["arvoreTreino", -12, -10, 300], ["bambuzal", 0, 14, 0], ["troncoCaido", 2, -2, 40], ["fumacaBomba", -6, 2, 0]], marcas: [["clareira", 0, 4], ["trilha", 0, -14]] });
sp(FN, "barraca-lamen", "Barraca de macarrão (por dentro)", "interior", "balcão com bancos altos, panelões fumegando, cortinas e tigelas", INT(10, 7, 3), { sala: "Barraca", paredes: "porta lado sul", piso: "madeira",
  itens: [["balcao", 0, 1, 180, "balcão", "tamanho 7x0.8x1"], ["banquetaAlta", -2.4, -0.6, 0], ["banquetaAlta", 0, -0.6, 0], ["banquetaAlta", 2.4, -0.6, 0], ["caldeiraoGuilda", -3, 2.8, 0, "panelão", "tamanho 1.2x1.2x1.2"], ["tigelaMacarrao", 0, 1, 0, null, "base 1"]], marcas: [["cozinheiro", 0, 2.4], ["balcão", 0, -1.6]] });
sp(FN, "sala-lider", "Sala do líder da vila", "interior", "escritório redondo no alto da torre: mesa com papéis, chapéu, janelas para a vila", INT(12, 10, 3.6), { sala: "Sala do líder", paredes: "porta lado sul janela lado norte janela lado leste", piso: "madeira",
  itens: [["mesaProfessor", 0, 2.4, 180], ["cadeiraEscritorio", 0, 3.4, 180], ["pergaminhoGrande", 2.4, 2.4, 0, null, "base 0.76"], ["estante", -5.6, 2, 90], ["estandarteVila", 5.6, 4, 0]], marcas: [["líder", 0, 3.6], ["visitante", 0, -1]] });
sp(FN, "academia-ninja", "Sala de aula da academia", "interior", "carteiras em degraus, lousa, mesa do professor e janela para o pátio", INT(12, 10, 3.4), { sala: "Academia", paredes: "porta lado leste janela lado oeste", piso: "madeira",
  extra: (o, r, g) => { const out = []; for (let f = 0; f < 3; f++) for (let c = 0; c < 3; c++) out.push("objeto carteiraEscolar \"carteira " + (f * 3 + c + 1) + "\" em " + lsP((-3 + c * 3) * g.sx, (0.4 - f * 1.6) * g.sz) + " gira 180"); return out; },
  itens: [["quadroNegro", 0, 4.6, 180, "lousa"], ["mesaProfessor", -3, 3.2, 180]], marcas: [["professor", 0, 3.4], ["fundo", 0, -4]] });
sp(FN, "ponte-abismo", "Ponte sobre o abismo", "exterior", "ponte de cordas e tábuas ligando dois penhascos de rocha", EXT(20, 40), { piso: "pedra",
  itens: [["ponteCorrente", 0, 0, 0, null, "tamanho 2.4x22x1.6"], ["rochaGigante", -6, 15, 0], ["rochaGigante", 6, -15, 0], ["arvore", -6, -16, 0]], marcas: [["lado norte", 0, 15], ["lado sul", 0, -15], ["meio da ponte", 0, 0]] });
sp(FN, "vale-estatuas", "Vale das estátuas", "exterior", "rio entre duas estátuas gigantes de guerreiros, cachoeira e pedras no meio", EXT(36, 40), { piso: "pedra", extra: (o, r, g) => [-2, -1, 0, 1, 2].map(i => "agua em " + lsP(0, i * 7 * g.sz) + " tamanho " + lsN(10 * g.sx) + "x" + lsN(7.05 * g.sz) + "x0.3"),
  itens: [["estatuaRosto", -13, 10, 90], ["estatuaRosto", 13, 10, -90], ["pedraMeditacao", 0, -4, 0], ["cachoeiraTreino", 0, 18, 180]], marcas: [["pedra do rio", 0, -5.4], ["margem", -8, -10]] });
sp(FN, "esconderijo", "Esconderijo subterrâneo", "interior", "caverna com mesa de reunião, pergaminhos abertos, tochas e mapa", INT(16, 12, 3.6), { sala: "Esconderijo", paredes: "porta lado sul", piso: "pedra",
  itens: [["mesaChaBaixa", 0, 0, 0, "mesa de reunião", "tamanho 2.4x1.6x0.4"], ["almofadaZabuton", -1.6, 0, 90], ["almofadaZabuton", 1.6, 0, -90], ["pergaminhoAberto", 0, 4, 90], ["tocha", -7.4, 2, 90, null, "base 1.4"], ["tocha", 7.4, 2, -90, null, "base 1.4"], ["mapaContinente", 0, 5.8, 180]], marcas: [["chefe", 0, 1.6], ["entrada", 0, -5]] });
sp(FN, "arena-exame", "Arena do exame (pátio interno)", "exterior", "pátio de pedra com estátuas de mãos, placar e muros altos", EXT(30, 30), { piso: "pedra",
  itens: [["estatuaMago", -8, 13, 0, "estátua 1"], ["estatuaMago", 8, 13, 0, "estátua 2"], ["placarTorneio", 0, 13, 180], ["muro", -14.5, 0, 90, null, "tamanho 30x1x6"], ["muro", 14.5, 0, 90, null, "tamanho 30x1x6"]], marcas: [["centro", 0, 0], ["juiz", 0, 9]] });
sp(FN, "vila-chuvosa", "Vila das torres (chuva)", "exterior", "torres de metal com canos, poças e cartazes desbotados", EXT(36, 30), { piso: "metal",
  itens: [["torreBranca", -12, 10, 0, "torre 1", "tamanho 4x4x10"], ["torreBranca", 12, 10, 0, "torre 2", "tamanho 4x4x12"], ["cano", 0, 10, 90, null, "tamanho 20x0.6x0.6"], ["cartazRecompensa", 6, -4, 180], ["sinalTransito", -6, -6, 0]], marcas: [["rua", 0, 0]] });
sp(FN, "vila-areia", "Vila da areia", "exterior", "casas redondas de barro, muralha de areia, poço e barracas", EXT(36, 30), { piso: "areia",
  itens: [["capsulaViagem", -10, 8, 0, "casa redonda 1", "tamanho 5x5x4"], ["capsulaViagem", 10, 8, 0, "casa redonda 2", "tamanho 6x6x5"], ["muro", 0, 14, 0, null, "tamanho 36x1.4x6"], ["pocoVila", 0, 0, 0], ["barracaLamen", -10, -8, 90]], marcas: [["praça", 0, -3]] });
sp(FN, "cemiterio-vila", "Cemitério da vila", "exterior", "lápides em fileiras, memorial de pedra, árvores e flores", EXT(30, 24), { piso: "grama", extra: (o, r, g) => { const out = []; for (let f = 0; f < 3; f++) for (let c = 0; c < 5; c++) out.push("objeto lapide \"lápide " + (f * 5 + c + 1) + "\" em " + lsP((-8 + c * 4) * g.sx, (-4 + f * 3.4) * g.sz)); return out; },
  itens: [["lapideEspirito", 0, 9, 0, "memorial"], ["vasoFlores", -3, 9, 0], ["vasoFlores", 3, 9, 0], ["arvore", -13, 9, 0]], marcas: [["memorial", 0, 7.4], ["entrada", 0, -10]] });
sp(FN, "hospital-vila", "Quarto do hospital da vila", "interior", "duas camas, biombo, flores na janela e cadeira", INT(10, 8, 3.2), { sala: "Hospital da vila", paredes: "porta lado sul janela lado norte", piso: "piso",
  itens: [["camaHospital", -2.6, 1, 180], ["camaHospital", 2.6, 1, 180], ["biombo", 0, 1, 90, null, "tamanho 3x0.4x1.6"], ["vasoFlores", 4.4, 3.4, 0], ["cadeira", -4.4, -2, 45]], marcas: [["visita", 0, -2]] });
sp(FN, "pantano-nevoa", "Pântano da névoa", "exterior", "água rasa, troncos, árvores secas e névoa baixa", EXT(36, 30), { piso: "terra", extra: (o, r, g) => [0, 1, 2, 3].map(i => "agua em " + lsP((-10 + i * 7) * g.sx, ((i % 2) * 6 - 3) * g.sz) + " tamanho 5x4x0.1"),
  itens: [["arvoreQuebrada", -12, 10, 0], ["troncoCaido", 6, 8, 30], ["fumacaBomba", 0, 6, 0], ["fumacaBomba", -6, -8, 0], ["toco", 12, -8, 0]], marcas: [["trilha", 0, -12]] });
sp(FN, "mercado-noturno", "Feira noturna da vila", "exterior", "barracas com lanternas penduradas, jogos de festival e bancos", EXT(30, 20), { piso: "terra", extra: (o, r, g) => { const out = []; for (let i = 0; i < 4; i++) out.push("objeto lanchoneteTorneio \"barraca " + (i + 1) + "\" em " + lsP((-10.5 + i * 7) * g.sx, 6 * g.sz) + " gira 180", "objeto lanternaPapel \"lanterna " + (i + 1) + "\" em " + lsP((-10.5 + i * 7) * g.sx, 1 * g.sz) + " base 2.6"); return out; },
  itens: [["bancoMadeiraVila", -6, -6, 0], ["bancoMadeiraVila", 6, -6, 0]], marcas: [["corredor", 0, -1], ["banco", -6, -4.6]] });
sp(FN, "templo-montanha", "Templo da montanha", "exterior", "escadaria de pedra subindo ao templo, arco com cordão sagrado, sino e lanternas", EXT(30, 34), { piso: "pedra",
  itens: [["escadariaTemplo", 0, -6, 0], ["arcoTemplo", 0, -12, 0], ["cubo", 0, 12, 0, "templo", "tamanho 12x7x6 cor #8a3a2a"], ["sinoEspirito", 8, 6, 0], ["lanternaPedra", -6, 4, 0], ["lanternaPedra", 6, 0, 0]], marcas: [["escada", 0, -10], ["templo", 0, 7.6]] });
sp(FN, "campo-guerra", "Campo de batalha da grande guerra", "exterior", "planície devastada com armas cravadas, crateras, bandeiras rasgadas", EXT(40, 40), { piso: "terra",
  itens: [["cratera", -10, 8, 0], ["cratera", 8, -10, 0], ["espadaLarga", 2, 4, 20], ["espadaLarga", -4, -4, -30], ["estandarteVila", 12, 10, 0], ["estandarteVila", -14, -12, 40], ["pedregulhos", 0, 14, 0]], marcas: [["linha de frente", 0, 0]] });

/* ============ MUNDO DOS ESPÍRITOS E ESPADAS (20) ============ */
const FE = "Espadas e espíritos";
sp(FE, "bairro-espiritos", "Bairro antigo dos espíritos", "exterior", "ruela de casas baixas antigas, lanternas azuis e um portão de papel", EXT(30, 24), { piso: "pedra",
  itens: [["cidadeEspiritoPorta", -8, 9, 0, "casa 1"], ["cidadeEspiritoPorta", 0, 9, 0, "casa 2"], ["cidadeEspiritoPorta", 8, 9, 0, "casa 3"], ["lanternaEspirito", -4, 2, 0], ["lanternaEspirito", 6, -4, 0], ["portalPapel", 0, -9, 0]], marcas: [["ruela", 0, 0], ["portal", 0, -6.6]] });
sp(FE, "praca-portal", "Praça do portão entre mundos", "exterior", "praça de pedra com o portão de papel no centro, borboletas negras e guardas", EXT(30, 30), { piso: "pedra",
  itens: [["portalPapel", 0, 4, 0], ["borboletaNegra", -6, 6, 0], ["borboletaNegra", 6, 8, 0], ["fileiraLanternasPedra", -8, -4, 0], ["fileiraLanternasPedra", 8, -4, 0]], marcas: [["portal", 0, 1.6], ["guarda", 4, 2]] });
sp(FE, "patio-torre-branca", "Pátio da torre branca", "exterior", "pátio largo diante da torre branca, escadaria e muros brancos", EXT(36, 36), { piso: "piso",
  itens: [["torreBranca", 0, 12, 0, null, "tamanho 8x8x22"], ["degrausInfinitos", 0, 2, 180, null, "tamanho 10x5x2"], ["muro", -17, 0, 90, null, "tamanho 36x1x5"], ["muro", 17, 0, 90, null, "tamanho 36x1x5"]], marcas: [["escada", 0, -2], ["pátio", 0, -10]] });
sp(FE, "corredor-palacio", "Corredor do palácio branco", "interior", "corredor comprido de colunas brancas, piso brilhante e cortinas", INT(10, 30, 6), { sala: "Corredor branco", paredes: "porta lado norte porta lado sul", piso: "piso",
  extra: (o, r, g) => { const out = []; for (let i = 0; i < 5; i++) for (const s of [-1, 1]) out.push("coluna \"coluna " + (i * 2 + (s > 0 ? 2 : 1)) + "\" em " + lsP(s * 3.6 * g.sx, (-12 + i * 6) * g.sz) + " raio 0.4 altura 6 classe piso"); return out; },
  itens: [["cortinaDividida", 0, 14, 180, null, "tamanho 6x0.2x5"]], marcas: [["meio", 0, 0], ["fim", 0, 12]] });
sp(FE, "salao-capitaes", "Salão dos capitães", "interior", "salão de reunião: fileiras de capitães dos dois lados e o comandante no fundo", INT(16, 20, 6), { sala: "Salão dos capitães", paredes: "porta lado sul", piso: "madeira",
  itens: [["tronoBranco", 0, 8.4, 180, "comandante", "tamanho 1.2x1.2x2.4"], ["cortinaDividida", 0, 9.6, 180, null, "tamanho 8x0.2x4"], ["bancoCapitao", -5, 0, 90, "fileira esquerda", "tamanho 8x0.6x0.5"], ["bancoCapitao", 5, 0, -90, "fileira direita", "tamanho 8x0.6x0.5"]], marcas: [["esquerda", -3.4, 0], ["direita", 3.4, 0], ["centro", 0, -4]] });
sp(FE, "deserto-branco-lua", "Deserto branco sob a lua", "exterior", "areia branca sem fim, árvores de cristal secas e um palácio ao longe", EXT(40, 40), { piso: "areia",
  itens: [["cristalAprisiona", -10, 10, 0, "árvore de cristal 1"], ["cristalAprisiona", 12, -6, 0, "árvore de cristal 2"], ["ossosCriatura", -8, -10, 30], ["cubo", 0, 18, 0, "palácio distante", "tamanho 16x4x6 cor #f0eee8"]], marcas: [["duna", 0, 0]] });
sp(FE, "sala-trono-branco", "Sala do trono branco", "interior", "salão alto com trono branco elevado, colunas e escadaria", INT(16, 16, 8), { sala: "Sala do trono", paredes: "porta lado sul", piso: "piso",
  itens: [["degrausInfinitos", 0, 4, 180, null, "tamanho 8x4x1.6"], ["tronoBranco", 0, 6.6, 180], ["coluna", -6, 2, 0, "coluna 1", "raio 0.6 altura 8 classe piso"], ["coluna", 6, 2, 0, "coluna 2", "raio 0.6 altura 8 classe piso"]], marcas: [["trono", 0, 6], ["súdito", 0, -3]] });
sp(FE, "rua-cidade-moderna", "Rua de cidade moderna (à noite)", "exterior", "rua com postes, máquina de bebidas, ponto de ônibus e faixa", EXT(30, 20), { piso: "pedra", chaos: [["asfalto", -15, -4, 15, 4], ["piso", -1.5, -4, 1.5, 4]],
  itens: [["posteLuz", -8, 5, 180], ["posteLuz", 8, -5, 0], ["caixaMaquinaVenda", -12, 7, 180], ["bancoParada", 10, 7, 180], ["sinalTransito", 4, 5.6, 0], ["telefonePublico", -4, -8, 0]], marcas: [["faixa", 0, -5], ["ponto", 10, 5.4]] });
sp(FE, "telhado-escola", "Telhado da escola", "exterior", "terraço com grade alta, caixa d'água, porta da escada e o céu", EXT(24, 20), { piso: "piso",
  itens: [["cercaMadeira", 0, 9.6, 0, "grade", "tamanho 24x0.1x2"], ["cercaMadeira", -11.6, 0, 90, "grade 2", "tamanho 20x0.1x2"], ["cilindro", 8, 6, 0, "caixa d'água", "raio 1.4 altura 2.6"], ["cubo", -8, -6, 0, "porta da escada", "tamanho 3x3x3 cor #c8c2b4"], ["bancoParada", 2, 6, 180]], marcas: [["grade", 0, 7.6], ["porta", -8, -3.6]] });
sp(FE, "rio-ponte-noite", "Margem do rio com ponte", "exterior", "gramado em declive, rio largo, ponte de concreto e postes", EXT(36, 30), { piso: "grama", extra: (o, r, g) => [0, 1, 2].map(i => "agua em " + lsP(0, (-8 - i * 2.4) * g.sz) + " tamanho " + lsN(36 * g.sx) + "x" + lsN(2.45 * g.sz) + "x0.3"),
  itens: [["ponteMadeira", 0, -10, 90, "ponte", "tamanho 3x10x1.6"], ["posteLuz", -10, 4, 0], ["posteLuz", 10, 4, 0], ["bancoParada", -6, 6, 180]], marcas: [["margem", 0, -4], ["banco", -6, 4.6]] });
sp(FE, "colina-prisao", "Colina da execução", "exterior", "colina de pedra com uma estaca gigante, escadaria e torre branca ao fundo", EXT(34, 34), { piso: "pedra",
  itens: [["coluna", 0, 6, 0, "estaca", "raio 0.8 altura 14 classe madeira"], ["degrausInfinitos", 0, -6, 0, null, "tamanho 10x5x1.6"], ["torreBranca", 12, 14, 0, null, "tamanho 5x5x16"], ["correntePresa", 0, 6, 0]], marcas: [["estaca", 0, 3.6], ["escada", 0, -10]] });
sp(FE, "subsolo-treino", "Sala secreta de treino subterrânea", "interior", "caverna enorme com rochas de pedra, fontes termais e céu pintado", INT(30, 30, 10), { sala: "Subsolo", paredes: "porta lado sul", piso: "pedra",
  itens: [["rochaGigante", -8, 6, 0], ["rochaGigante", 10, -4, 0], ["pilarQuebrado", -10, -8, 0], ["agua", 8, 10, 0, "fonte termal", "tamanho 5x4x0.2"], ["pedraMeditacao", 6, 9, 0]], marcas: [["treino", 0, 0], ["fonte", 8, 7]] });
sp(FE, "ruas-antigas", "Ruas antigas de pedra", "exterior", "becos de pedra com muros brancos, telhados e lanternas", EXT(30, 30), { piso: "pedra",
  itens: [["muro", -6, 4, 0, null, "tamanho 12x0.6x3"], ["muro", 6, -4, 0, null, "tamanho 12x0.6x3"], ["telhadoVila", -10, 10, 0, "casa", "tamanho 8x6x5"], ["lanternaEspirito", 2, 6, 0], ["lanternaPedra", -6, -6, 0]], marcas: [["esquina", 0, 0]] });
sp(FE, "cemiterio-espiritos", "Cemitério dos espíritos", "exterior", "lápides com talismãs, lanternas azuis e árvores secas", EXT(30, 26), { piso: "grama", extra: (o, r, g) => { const out = []; for (let i = 0; i < 10; i++) out.push("objeto lapideEspirito \"lápide " + (i + 1) + "\" em " + lsP((-9 + (i % 5) * 4.5) * g.sx, (i < 5 ? -3 : 3) * g.sz)); return out; },
  itens: [["lanternaEspirito", -12, 8, 0], ["lanternaEspirito", 12, 8, 0], ["arvoreQuebrada", 0, 10, 0], ["jarroCinzas", 4, 9, 0]], marcas: [["entrada", 0, -10], ["centro", 0, 0]] });
sp(FE, "floresta-morta", "Floresta de árvores mortas", "exterior", "troncos secos de galhos finos, chão cinzento, ossadas e névoa", EXT(40, 40), { piso: "terra",
  itens: [["arvoreQuebrada", -10, 10, 0], ["arvoreQuebrada", 12, 6, 90], ["arvoreQuebrada", -6, -12, 180], ["ossosCriatura", 6, -8, 40], ["fumacaBomba", 0, 4, 0], ["toco", 14, -14, 0]], marcas: [["trilha", 0, -2]] });
sp(FE, "cidade-falsa", "Cidade-cópia vazia", "exterior", "praça de cidade com prédios lisos sem janelas, perfeita para lutar sem estragos", EXT(40, 36), { piso: "asfalto",
  itens: [["cubo", -12, 12, 0, "prédio liso 1", "tamanho 8x8x16 cor #c8ccd2"], ["cubo", 12, 12, 0, "prédio liso 2", "tamanho 8x8x12 cor #b8bcc2"], ["cubo", 14, -10, 0, "prédio liso 3", "tamanho 6x8x10 cor #d8dce2"], ["posteLuz", 0, 6, 0]], marcas: [["praça", 0, 0]] });
sp(FE, "lago-espiritual", "Lago dos espíritos", "exterior", "lago parado com lanternas flutuando, ponte em arco vermelha e salgueiros", EXT(34, 30), { piso: "grama", extra: (o, r, g) => [0, 1, 2, 3, 4].map(i => "agua em " + lsP(0, ((i - 2) * 3) * g.sz) + " tamanho " + lsN((20 - Math.abs(i - 2) * 4) * g.sx) + "x" + lsN(3.05 * g.sz) + "x0.3"),
  itens: [["ponteArco", 0, 0, 90, "ponte", "tamanho 2.4x8x1.6"], ["lanternaEspirito", -6, 3, 0, null, "base 0.3"], ["lanternaEspirito", 6, -3, 0, null, "base 0.3"], ["arvore", -14, 10, 0], ["arvore", 14, -10, 0]], marcas: [["ponte", 0, 0], ["margem", -12, -10]] });
sp(FE, "ponte-abismo-espiritual", "Ponte branca sobre o vazio", "exterior", "ponte estreita branca sobre um abismo escuro, com portais nas duas pontas", EXT(16, 40), { piso: "terra",
  itens: [["degrausInfinitos", 0, 0, 0, "ponte", "tamanho 3x30x0.4"], ["estacaoPortal", 0, 17, 180], ["estacaoPortal", 0, -17, 0]], marcas: [["meio", 0, 0]] });
sp(FE, "escritorio-loja", "Lojinha de doces do ex-capitão", "interior", "loja velha com prateleiras, balcão de madeira, tatame nos fundos e alçapão", INT(12, 10, 3.2), { sala: "Lojinha", piso: "madeira",
  itens: [["balcaoLoja", 0, 0, 180], ["prateleiraMercado", -5, 2, 90], ["tatame", 3, 3.4, 0, null, "tamanho 4x2.4x0.05"], ["mesaChaBaixa", 3, 3.4, 0], ["alcapao", -3, -3, 0]], marcas: [["dono", 0, 1.2], ["freguês", 0, -1.6]] });
sp(FE, "sala-conselho", "Sala do conselho (bancadas)", "interior", "anfiteatro de bancadas escuras em semicírculo e um púlpito no centro", INT(20, 16, 7), { sala: "Conselho", paredes: "porta lado sul", piso: "pedra",
  extra: (o, r, g) => { const out = []; for (let i = 0; i < 5; i++) { const a = Math.PI * (i + 0.5) / 5; out.push("objeto bancoCapitao \"bancada " + (i + 1) + "\" em " + lsP(Math.cos(a) * 7.4 * g.sx, (Math.sin(a) * 6.2 - 0.6) * g.sz) + " gira " + Math.round(90 - a * 57.3) + " tamanho 2.6x0.6x0.5"); } return out; },
  itens: [["altarOferenda", 0, -2, 0, "púlpito"]], marcas: [["púlpito", 0, -4], ["centro", 0, 0]] });

/* ============ ESCOLA DE FEITIÇARIA E MALDIÇÕES (20) ============ */
const FM = "Feitiçaria e maldições";
sp(FM, "patio-escola-feiticeiros", "Pátio da escola de feiticeiros", "exterior", "pátio de terra com templos de madeira em volta, árvore de cerejeira e bancos", EXT(36, 30), { piso: "terra",
  itens: [["cubo", -12, 10, 0, "prédio antigo 1", "tamanho 10x6x7 cor #6a3a2a"], ["cubo", 12, 10, 0, "prédio antigo 2", "tamanho 8x6x6 cor #6a3a2a"], ["vasoSakura", -4, 4, 0], ["bancoTreinoEscola", 6, -4, 0], ["toriiVermelho", 0, -12, 0, null, "tamanho 6x1x6"]], marcas: [["pátio", 0, -2], ["portão", 0, -10]] });
sp(FM, "sala-aula-feiticeiros", "Sala de aula da escola de feiticeiros", "interior", "sala pequena só com quatro carteiras, lousa, armário de talismãs", INT(10, 8, 3.2), { sala: "Sala 1", paredes: "porta lado leste janela lado oeste", piso: "madeira",
  itens: [["quadroNegro", 0, 3.6, 180, "lousa"], ["carteiraEscolar", -2.4, 0.6, 180], ["carteiraEscolar", 0, 0.6, 180], ["carteiraEscolar", 2.4, 0.6, 180], ["carteiraEscolar", 0, -1.4, 180], ["talismaParede", -4.6, 0, 90]], marcas: [["professor", 0, 2.6], ["fundo", 0, -3]] });
sp(FM, "dormitorio-escola", "Quarto do dormitório", "interior", "quarto de estudante com cama, escrivaninha, pôster e janela", INT(6, 6, 2.8), { sala: "Dormitório", paredes: "porta lado sul janela lado norte", piso: "madeira",
  itens: [["cama", -1.6, 1.2, 180, "cama", "tamanho 1x2x0.5"], ["escrivaninha", 1.8, 2.4, 180, null, "tamanho 1.2x0.6x0.75"], ["cadeiraEscritorio", 1.8, 1.5, 180], ["uniformeCabide", 2.4, -2, 0]], marcas: [["porta", 0, -2]] });
sp(FM, "corredor-assombrado", "Corredor de escola assombrado", "interior", "corredor comprido com portas de sala, janelas e luz piscando", INT(8, 30, 3.2), { sala: "Corredor", paredes: "porta lado norte porta lado sul janela lado leste", piso: "madeira",
  itens: [["corredorEscola", -3.7, 0, 90, "portas"], ["olhoGigante", 3.8, 6, -90, null, "base 1.2"], ["carteiraQuebrada", 1.4, -6, 30], ["velasFila", 0, 10, 0]], marcas: [["meio", 0, 0], ["fim", 0, 12]] });
sp(FM, "ginasio-escola", "Ginásio da escola", "interior", "quadra de madeira, cestas, arquibancada retrátil e saco de pancada", INT(24, 18, 7), { sala: "Ginásio", piso: "madeira",
  itens: [["cestaBasquete", 0, 7.4, 180], ["cestaBasquete", 0, -7.4, 0], ["arquibancadaTorneio", -10.6, 0, 90, null, "tamanho 12x3x2"], ["sacoPancada", 10, 6, 0]], marcas: [["centro", 0, 0]] });
sp(FM, "estacao-metro-maldita", "Estação de metrô tomada pela maldição", "interior", "plataforma subterrânea com vagão parado, catracas e talismãs nas colunas", INT(26, 12, 4.4), { sala: "Estação", paredes: "porta lado leste", piso: "pedra",
  itens: [["vagaoAbandonado", 0, -3.4, 90, null, "tamanho 3x16x3.4"], ["catraca", 10, 3, 90], ["catraca", 10, 4.6, 90], ["coluna", -6, 3, 0, "coluna 1", "raio 0.5 altura 4.4 classe pedra"], ["coluna", 2, 3, 0, "coluna 2", "raio 0.5 altura 4.4 classe pedra"], ["criaturaMaldicao", -10, 3, 90, null, "tamanho 2.4x2x2.4"]], marcas: [["plataforma", 0, 2], ["catracas", 8, 4]] });
sp(FM, "cruzamento-noite", "Grande cruzamento à noite", "exterior", "cruzamento enorme com faixas, telões nos prédios, postes e multidão imaginária", EXT(40, 40), { piso: "asfalto",
  extra: (o, r, g) => [[-1.5, -20, 1.5, 20], [-20, -1.5, 20, 1.5]].map(([a, b, c, d]) => "chao retangulo " + lsR(a * g.sx, b * g.sz, c * g.sx, d * g.sz) + " classe piso"),
  itens: [["predioDestruido", -15, 15, 0, "prédio 1"], ["cubo", 15, 15, 0, "prédio com telão", "tamanho 8x8x14 cor #3a3e46"], ["tv", 15, 11, 180, "telão", "tamanho 6x0.2x3 base 6"], ["semaforo", -4, 4, 0], ["semaforo", 4, -4, 180], ["posteLuz", -14, -4, 0]], marcas: [["centro", 0, 0], ["esquina", 6, 6]] });
sp(FM, "beco-neon", "Beco de neon", "exterior", "beco estreito com placas de neon, máquinas de bebida, lixeiras e escada de incêndio", EXT(6, 24), { piso: "asfalto",
  itens: [["muro", -2.8, 0, 90, null, "tamanho 24x0.4x9"], ["muro", 2.8, 0, 90, null, "tamanho 24x0.4x9"], ["caixaMaquinaVenda", -2, 6, 90], ["lixeiraRua", 2, 2, 0], ["placa", 2.2, -6, -90, "neon", "cor #e040a0"], ["escadaDobravel", 2, 9, -90]], marcas: [["fundo", 0, 9], ["entrada", 0, -10]] });
sp(FM, "predio-abandonado", "Prédio abandonado (andar vazio)", "interior", "andar com colunas de concreto, entulho, janelas quebradas e talismãs", INT(20, 16, 3.4), { sala: "Prédio abandonado", piso: "pedra",
  itens: [["coluna", -5, -3, 0, "coluna 1", "raio 0.5 altura 3.4 classe pedra"], ["coluna", 5, -3, 0, "coluna 2", "raio 0.5 altura 3.4 classe pedra"], ["coluna", -5, 4, 0, "coluna 3", "raio 0.5 altura 3.4 classe pedra"], ["coluna", 5, 4, 0, "coluna 4", "raio 0.5 altura 3.4 classe pedra"], ["pedregulhos", 0, 6, 0], ["talismaParede", -9.6, 0, 90]], marcas: [["centro", 0, 0]] });
sp(FM, "hospital-abandonado", "Hospital abandonado", "interior", "enfermaria com camas viradas, suporte de soro caído e cortinas rasgadas", INT(14, 10, 3.2), { sala: "Enfermaria velha", piso: "piso",
  itens: [["camaHospital", -4, 2, 160], ["camaHospital", 2, 3, 190], ["suporteSoro", 5.6, 1, 0], ["cadeiraRodas", -5, -3, 40], ["cortinaDividida", 0, -1, 90, null, "tamanho 4x0.2x2.4"]], marcas: [["corredor", 0, -3.4]] });
sp(FM, "parque-abandonado", "Parque de diversões abandonado", "exterior", "carrossel parado, roda-gigante (base), balanços e quiosques fechados", EXT(40, 36), { piso: "terra",
  itens: [["cupulaEnergia", -10, 8, 0, "carrossel", "tamanho 8x8x4"], ["portalMagico", 10, 12, 0, "roda-gigante", "tamanho 10x2x12"], ["balanco", -12, -8, 0], ["lanchoneteTorneio", 8, -8, 0, "quiosque fechado"], ["posteTorto", 0, 4, 0]], marcas: [["entrada", 0, -14], ["centro", 0, 0]] });
sp(FM, "santuario-montanha", "Santuário da montanha", "exterior", "portal vermelho, escadaria, tumba selada e lanternas de pedra entre pinheiros", EXT(30, 34), { piso: "terra",
  itens: [["toriiVermelho", 0, -10, 0], ["escadariaTemplo", 0, -2, 0], ["tumbaSelada", 0, 8, 0], ["lanternaPedra", -5, 4, 0], ["lanternaPedra", 5, 4, 0], ["pinheiro", -12, 10, 0], ["pinheiro", 12, 12, 0]], marcas: [["tumba", 0, 5], ["portal", 0, -12]] });
sp(FM, "bambuzal-noite", "Bambuzal", "exterior", "caminho de pedras dentro de um bambuzal fechado", EXT(30, 30), { piso: "grama", chaos: [["pedra", -1.5, -15, 1.5, 15]],
  itens: [["bambuzal", -6, 8, 0], ["bambuzal", 6, 4, 0], ["bambuzal", -7, -6, 0], ["bambuzal", 7, -10, 0], ["lanternaPedra", 2.6, 0, 0]], marcas: [["caminho", 0, 0]] });
sp(FM, "lanchonete-esquina", "Lanchonete da esquina", "interior", "mesas de fórmica, bancos estofados, balcão e janela para a rua", INT(12, 8, 3), { sala: "Lanchonete", paredes: "porta lado sul janela lado oeste", piso: "piso",
  itens: [["mesaLanchonete", -3, 1.4, 0], ["mesaLanchonete", 3, 1.4, 0], ["balcaoLoja", 0, 3.4, 180], ["caixaMaquinaVenda", 5.4, -2.6, -90]], marcas: [["mesa", -3, 0], ["balcão", 0, 2.4]] });
sp(FM, "cinema-velho", "Cinema velho e vazio", "interior", "sala com poltronas rasgadas, tela manchada e projetor no fundo", INT(14, 14, 5), { sala: "Cinema velho", paredes: "porta lado sul", piso: "tecido",
  extra: (o, r, g) => { const out = ["cubo \"tela\" em " + lsP(0, 6.6 * g.sz) + " tamanho 10x0.1x4 base 0.8 cor #d8d0c0"]; for (let f = 0; f < 3; f++) for (let i = 0; i < 6; i++) out.push("objeto poltrona \"poltrona " + (f + 1) + "-" + (i + 1) + "\" em " + lsP((-5 + i * 2) * g.sx, (-2 - f * 1.8) * g.sz) + " gira 180"); return out; },
  itens: [["criaturaMaldicao", 4, 3, 180, null, "tamanho 2x1.6x2"]], marcas: [["corredor", 0, 1]] });
sp(FM, "apartamento-pequeno", "Apartamento pequeno", "interior", "sala com sofá, mesa baixa, TV e cozinha de canto", INT(8, 7, 2.8), { sala: "Apartamento", paredes: "porta lado sul janela lado norte", piso: "madeira",
  itens: [["sofa", -1, -1.8, 0], ["kotatsu", -1, 0.4, 0, null, "tamanho 1.2x1.2x0.45"], ["tv", -1, 3, 180, null, "base 0.4"], ["fogao", 3, 3, 180], ["geladeira", 3.6, 1, -90]], marcas: [["sofá", -1, -1], ["cozinha", 3, 2]] });
sp(FM, "deposito-subsolo", "Depósito no subsolo", "interior", "porão de concreto com prateleiras, caixas seladas e correntes no chão", INT(14, 10, 3.2), { sala: "Depósito", paredes: "porta lado norte", piso: "pedra",
  itens: [["estante", -6.4, 1, 90], ["seloCaixa", -2, 3, 0], ["seloCaixa", 2, 3.4, 20], ["correntePresa", 3, -2, 0], ["arquivoCasos", 6.4, 2, -90]], marcas: [["escada", 0, 4], ["centro", 0, 0]] });
sp(FM, "terraco-predio", "Terraço de prédio alto", "exterior", "cobertura com grade, antenas, ar-condicionado e a cidade em volta", EXT(24, 20), { piso: "piso",
  itens: [["cercaMadeira", 0, 9.6, 0, "grade", "tamanho 24x0.1x1.4"], ["caixa", 6, 4, 0, "ar-condicionado", "tamanho 2x1.4x1.4 cor #b7bcc2"], ["posteLuz", -8, 6, 0, "antena"], ["cubo", -8, -6, 0, "porta da escada", "tamanho 3x3x3 cor #9a9aa0"]], marcas: [["beirada", 0, 7.6]] });
sp(FM, "ponte-cidade", "Ponte da cidade (rio largo)", "exterior", "ponte de concreto larga com postes, carros parados e o rio embaixo", EXT(20, 40), { piso: "asfalto", extra: (o, r, g) => [-1, 1].map(s => "agua em " + lsP(s * 8 * g.sx, 0) + " tamanho " + lsN(4 * g.sx) + "x" + lsN(40 * g.sz) + "x0.3"),
  itens: [["carroAmassado", -2, 6, 10], ["posteLuz", 4.6, -8, -90], ["posteLuz", -4.6, 8, 90], ["muro", 5.6, 0, 90, null, "tamanho 40x0.4x1"], ["muro", -5.6, 0, 90, null, "tamanho 40x0.4x1"]], marcas: [["meio", 0, 0]] });
sp(FM, "templo-maldicao", "Templo das maldições (salão)", "interior", "salão de madeira escura com santuário de ossos, velas e talismãs", INT(16, 14, 5), { sala: "Templo maldito", paredes: "porta lado sul", piso: "madeira",
  itens: [["santuarioDemoniaco", 0, 3, 180, null, "tamanho 6x5x5"], ["velasFila", 0, -1, 0], ["talismaParede", -7.6, 0, 90], ["caveiraVelas", 4, -2, 0], ["circuloRitual", 0, -3.4, 0, null, "tamanho 4x4x0.2"]], marcas: [["altar", 0, -0.4], ["entrada", 0, -6]] });

/* ============ GUILDA DE MAGIA (20) ============ */
const FG = "Guilda de magia";
sp(FG, "salao-guilda", "Salão da guilda", "interior", "salão grande com balcão de barris, mesas longas, quadro de pedidos e palquinho", INT(24, 18, 7), { sala: "Salão da guilda", piso: "madeira",
  itens: [["balcaoGuilda", 0, 7.4, 180, null, "tamanho 10x2.4x1.2"], ["mesaLongaGuilda", -6, 0, 0, "mesa 1", "tamanho 6x1.4x0.8"], ["mesaLongaGuilda", 6, 0, 0, "mesa 2", "tamanho 6x1.4x0.8"], ["quadroPedidos", -11.6, 4, 90], ["palcoTaverna", 8, -6, 0, null, "tamanho 4x3x0.7"], ["estandarteGuilda", 0, 8.8, 180, null, "base 3"]],
  marcas: [["balcão", 0, 5.6], ["quadro", -10, 4], ["mesa", -6, -1.6]] });
sp(FG, "bar-guilda", "Bar da guilda (andar de cima)", "interior", "mezanino com mesas redondas, cadeiras de ripas, barris e guarda-corpo", INT(16, 12, 3.6), { sala: "Mezanino", piso: "madeira",
  itens: [["mesaRedonda", -4, 2, 0, "mesa 1", "raio 0.7 altura 0.75"], ["mesaRedonda", 3, 2, 0, "mesa 2", "raio 0.7 altura 0.75"], ["cadeiraTaverna", -4, 0.8, 0], ["cadeiraTaverna", 3, 0.8, 0], ["barrilCerveja", 7, 5, 0], ["cercaMadeira", 0, -5.6, 0, "guarda-corpo", "tamanho 16x0.1x1"]], marcas: [["mesa", -4, 0], ["guarda-corpo", 0, -4.6]] });
sp(FG, "praca-cidade-magica", "Praça da cidade mágica", "exterior", "praça com relógio de torre, fonte, estátua de mago e barracas de festival", EXT(36, 30), { piso: "pedra",
  itens: [["relogioTorre", 0, 12, 180, null, "tamanho 4x1.4x10"], ["poco", 0, 0, 0, "fonte"], ["estatuaMago", -10, 4, 45], ["lanchoneteTorneio", 10, -6, -90], ["baloesFesta", 12, 8, -90, null, "tamanho 6x0.6x6"]], marcas: [["fonte", 0, -2.4], ["relógio", 0, 9]] });
sp(FG, "catedral", "Catedral", "interior", "nave alta com bancos, vitrais, altar e órgão", INT(16, 24, 10), { sala: "Catedral", paredes: "porta lado sul janela lado leste janela lado oeste", piso: "pedra",
  extra: (o, r, g) => { const out = []; for (let f = 0; f < 5; f++) for (const s of [-1, 1]) out.push("objeto bancoPraca \"banco " + (f * 2 + (s > 0 ? 2 : 1)) + "\" em " + lsP(s * 3.6 * g.sx, (4 - f * 2.4) * g.sz)); return out; },
  itens: [["altar", 0, 9, 180], ["orgao", -6, 10.6, 180]], marcas: [["altar", 0, 7.4], ["corredor", 0, -6]] });
sp(FG, "biblioteca-magica", "Biblioteca mágica", "interior", "estantes altas, livros flutuando nos púlpitos, mesa de leitura e cristal de luz", INT(16, 14, 6), { sala: "Biblioteca mágica", piso: "madeira",
  extra: (o, r, g) => { const out = []; for (let i = 0; i < 4; i++) out.push("objeto estante \"estante " + (i + 1) + "\" em " + lsP((-6 + i * 4) * g.sx, 6 * g.sz) + " gira 180"); return out; },
  itens: [["livroMagia", -4, 0, 0], ["livroMagia", 4, 0, 0], ["mesa", 0, -3, 0, "mesa de leitura", "tamanho 3x1.2x0.8"], ["cristalComunicacao", 6, -4, 0]], marcas: [["leitura", 0, -4.4]] });
sp(FG, "arena-magia", "Arena do grande torneio de magia", "exterior", "estádio de pedra com pilares de cristal e arquibancadas", EXT(44, 40), { piso: "pedra", extra: (o, r, g) => { const out = ["chao circulo em (0,0) raio " + lsN(14 * Math.min(g.sx, g.sz)) + " classe areia"]; for (let i = 0; i < 4; i++) { const a = i * 1.57 + 0.785; out.push("objeto arenaMagica \"pilar " + (i + 1) + "\" em " + lsP(Math.cos(a) * 13 * g.sx, Math.sin(a) * 13 * g.sz)); } return out; },
  itens: [["arquibancadaTorneio", 0, 18, 180], ["arquibancadaTorneio", 0, -18, 0]], marcas: [["centro", 0, 0], ["entrada", 0, -14]] });
sp(FG, "montanha-nevada", "Montanha nevada", "exterior", "encosta de neve, pinheiros, rochas e uma cabana", EXT(36, 30), { piso: "neve",
  itens: [["pinheiro", -12, 10, 0], ["pinheiro", 10, 12, 0], ["pinheiro", 14, -4, 0], ["rochaGigante", -6, -8, 0], ["cubo", 6, 6, 0, "cabana", "tamanho 6x5x4 cor #7a5a3a"], ["fogueiraPraia", 0, -2, 0]], marcas: [["cabana", 6, 2.6], ["fogueira", 0, -4.4]] });
sp(FG, "praia-festival", "Praia do festival", "exterior", "areia com barracas, lanternas, guarda-sóis e fogueira de festa", EXT(36, 30), { piso: "areia", extra: (o, r, g) => [0, 1, 2].map(i => "agua em " + lsP(0, (-12 - i * 1.2) * g.sz) + " tamanho " + lsN(36 * g.sx) + "x" + lsN(1.25 * g.sz) + "x0.2"),
  itens: [["lanchoneteTorneio", -10, 8, 180], ["guardaSol", 4, 2, 0], ["cadeiraPraia", 7, 0, 180], ["fogueiraPraia", -4, -4, 0], ["baloesFesta", 10, 8, 180, null, "tamanho 6x0.6x6"], ["palmeiraTorta", 14, 0, 0]], marcas: [["fogueira", -4, -6.4], ["mar", 0, -10]] });
sp(FG, "floresta-magica", "Floresta mágica", "exterior", "árvores grandes, cogumelos gigantes, cristais e luzinhas no ar", EXT(36, 36), { piso: "grama",
  itens: [["arvoreTreino", -10, 10, 0], ["arvoreTreino", 12, -8, 140], ["cogumeloGigante", 8, 10, 0], ["cristais", -8, -8, 0], ["esferaEnergia", 0, 6, 0, "luzinha", "base 3"], ["troncoCaido", 2, -4, 70]], marcas: [["clareira", 0, 0]] });
sp(FG, "salao-castelo", "Salão do castelo real", "interior", "salão do trono com tapete vermelho, colunas, armaduras e estandartes", INT(18, 24, 9), { sala: "Salão real", paredes: "porta lado sul", piso: "pedra", chaos: [["tecido", -1.5, -12, 1.5, 9]],
  itens: [["trono", 0, 10, 180], ["coluna", -5, 4, 0, "coluna 1", "raio 0.7 altura 9 classe pedra"], ["coluna", 5, 4, 0, "coluna 2", "raio 0.7 altura 9 classe pedra"], ["coluna", -5, -4, 0, "coluna 3", "raio 0.7 altura 9 classe pedra"], ["coluna", 5, -4, 0, "coluna 4", "raio 0.7 altura 9 classe pedra"], ["armaduraBatalha", -8, 9, 135], ["estandarteGuilda", 8, 10, 180]], marcas: [["trono", 0, 8.4], ["tapete", 0, -6]] });
sp(FG, "porto-cidade-magica", "Porto da cidade mágica", "exterior", "cais com barco de passeio com toldo, lampiões, caixotes e quadro de horários", EXT(34, 28), { piso: "pedra", extra: (o, r, g) => [0, 1, 2, 3].map(i => "agua em " + lsP(0, (-9 - i * 1.6) * g.sz) + " tamanho " + lsN(34 * g.sx) + "x" + lsN(1.65 * g.sz) + "x0.3"),
  itens: [["barcoGuilda", -6, -11, 90], ["lampiaoNavio", 4, -6, 0], ["lampiaoNavio", -12, -6, 0], ["caixoteFrutas", 10, 2, 0], ["quadroPedidos", 12, 8, 180, "horários"]], marcas: [["cais", 0, -6], ["quadro", 12, 6]] });
sp(FG, "estacao-trem-magico", "Estação do trem mágico", "exterior", "plataforma com o vagão a vapor mágico, bancos e relógio", EXT(34, 16), { piso: "pedra",
  itens: [["tremMagico", 0, -4, 90, null, "tamanho 3x10x3"], ["bancoTaverna", -8, 4, 0, "banco", "tamanho 4x0.6x0.45"], ["relogioTorre", 12, 5, 180, "relógio", "tamanho 2x0.6x3"], ["malaRodinhas", 6, 3, 0]], marcas: [["plataforma", 0, 2]] });
sp(FG, "vila-cerejeiras", "Vila das cerejeiras", "exterior", "caminho de pedra entre cerejeiras em flor, bancos e lanternas", EXT(34, 30), { piso: "grama", chaos: [["pedra", -1.5, -15, 1.5, 15]],
  itens: [["vasoSakura", -6, 8, 0], ["vasoSakura", 6, 2, 0], ["vasoSakura", -6, -6, 0], ["vasoSakura", 7, -10, 0], ["bancoMadeiraVila", -4, 0, 90, null, "tamanho 3x0.6x0.45"], ["lanternaPapel", 3, 10, 0, null, "base 2"]], marcas: [["caminho", 0, 0]] });
sp(FG, "ruinas-dragao", "Ruínas do dragão", "exterior", "pátio de pedra em ruínas com ossada gigante e cristais", EXT(40, 40), { piso: "pedra",
  itens: [["ossosCriatura", 0, 6, 0], ["pilarQuebrado", -12, -8, 0], ["pilarQuebrado", 12, -10, 90], ["cristais", 10, 12, 0], ["pedregulhos", -10, 12, 0]], marcas: [["ossada", 0, -6]] });
sp(FG, "ilha-sagrada", "Ilha sagrada (árvore gigante)", "exterior", "ilha com árvore enorme, túmulo do fundador e mar em volta", EXT(36, 34), { piso: "grama", extra: (o, r, g) => [0, 1, 2].map(i => "agua em " + lsP(0, (-14 - i * 1) * g.sz) + " tamanho " + lsN(36 * g.sx) + "x" + lsN(1.05 * g.sz) + "x0.2"),
  itens: [["arvoreTreino", 0, 6, 0, "árvore gigante", "tamanho 5x5x10"], ["lapideEspirito", 6, -2, 0, "túmulo"], ["vasoFlores", 7.6, -2, 0], ["rochaPraia", -10, -8, 0]], marcas: [["túmulo", 6, -4], ["praia", 0, -11]] });
sp(FG, "mercado-festival", "Mercado do festival da colheita", "exterior", "rua cheia de barracas coloridas, arco de balões e lanternas", EXT(30, 20), { piso: "pedra", extra: (o, r, g) => { const out = []; for (let i = 0; i < 4; i++) for (const s of [-1, 1]) out.push("objeto lanchoneteTorneio \"barraca " + (i * 2 + (s > 0 ? 2 : 1)) + "\" em " + lsP((-10.5 + i * 7) * g.sx, s * 6.4 * g.sz) + " gira " + (s > 0 ? 180 : 0)); return out; },
  itens: [["baloesFesta", 0, 0, 90, "arco de balões", "tamanho 7x0.6x7"]], marcas: [["rua", -6, 0], ["arco", 2, 0]] });
sp(FG, "canal-pontes", "Canal com pontes", "exterior", "canal de pedra com duas pontes e casas coloridas", EXT(30, 30), { piso: "pedra", extra: (o, r, g) => [-2, -1, 0, 1, 2].map(i => "agua em " + lsP(i * 5.6 * g.sx, 0) + " tamanho " + lsN(5.65 * g.sx) + "x" + lsN(5 * g.sz) + "x0.3"),
  itens: [["ponteArco", -6, 0, 0, "ponte 1", "tamanho 2.4x7x1.4"], ["ponteArco", 6, 0, 0, "ponte 2", "tamanho 2.4x7x1.4"], ["cubo", -8, 10, 0, "casa amarela", "tamanho 8x5x7 cor #e6c86a"], ["cubo", 8, -10, 0, "casa azul", "tamanho 8x5x7 cor #6a9ac8"]], marcas: [["margem norte", 0, 5], ["margem sul", 0, -5]] });
sp(FG, "torre-magos", "Topo da torre dos magos", "interior", "sala redonda no alto: mesa de poções, espelho mágico, globo e telescópio", INT(12, 12, 5), { sala: "Torre dos magos", paredes: "porta lado sul janela lado norte janela lado leste", piso: "pedra",
  itens: [["mesaAlquimia", -3, 4, 180], ["espelhoMagia", 5.4, 2, -90], ["globo", 3, 4, 0], ["lunetaTripe", 4, -3, 0], ["cristalComunicacao", -5, -3, 0]], marcas: [["mago", -3, 2.6], ["janela", 0, 4.6]] });
sp(FG, "caverna-cristais", "Caverna de cristais", "interior", "gruta cheia de cristais brilhando, poça e passagem", INT(18, 16, 6), { sala: "Caverna de cristais", paredes: "porta lado sul", piso: "pedra",
  itens: [["cristais", -6, 5, 0], ["cristais", 6, 6, 40], ["cristais", -7, -4, 90], ["cristalAprisiona", 4, -3, 0], ["agua", 0, 3, 0, "poça", "tamanho 3x2x0.1"]], marcas: [["centro", 0, 0], ["entrada", 0, -6]] });
sp(FG, "termas", "Banho termal ao ar livre", "exterior", "piscina de pedra com água quente, rochas, bambu e lanternas", EXT(24, 20), { piso: "pedra", extra: (o, r, g) => [-1, 0, 1].map(i => "agua em " + lsP(0, i * 2.6 * g.sz) + " tamanho " + lsN(10 * g.sx) + "x" + lsN(2.65 * g.sz) + "x0.4"),
  itens: [["rochaPraia", -7, 0, 0], ["rochaPraia", 7, 2, 180], ["bambuzal", -10, 8, 0], ["lanternaPedra", 8, -6, 0], ["biombo", 0, 8, 0, "cerca de bambu", "tamanho 10x0.4x2"]], marcas: [["água", 0, 0], ["borda", 0, -5]] });

/* registro */
const LS_COLIDE = Object.keys(LS).filter(k => LOCAIS_PRONTOS[k]);
if (LS_COLIDE.length) throw new Error("locais-shonen: nomes repetidos " + LS_COLIDE.join(", "));
Object.assign(LOCAIS_PRONTOS, LS);
Object.assign(LP_SIN, { navio: "conves-navio", "navio-pirata": "conves-navio", "ilha-do-tesouro": "ilha-tesouro", "arena-de-torneio": "arena-torneio", torneio: "arena-torneio", "vila-ninja": "rua-vila-ninja", "vila-escondida": "portao-vila-ninja", telhados: "telhados-vila",
  "escola-de-feiticeiros": "patio-escola-feiticeiros", guilda: "salao-guilda", "salao-da-guilda": "salao-guilda", "mundo-dos-espiritos": "bairro-espiritos", "sala-do-tempo": "sala-tempo", "camara-de-gravidade": "camara-gravidade", metro: "metro-plataforma", cruzamento: "cruzamento-noite" });
export { LS as LOCAIS_SHONEN, LS_VARIANTES, LS_ESTADOS, LS_CLIMAS };
