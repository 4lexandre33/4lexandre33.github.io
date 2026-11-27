/* Rodada "3.000 poses": mais 3.000 poses novas (podadas ≥ 66°, sem atravessar, dentro dos limites), 111 objetos e veículos novos,
   66 lugares prontos novos (78 no total), o Catálogo com objetos e lugares (miniaturas), as câmeras prontas dos veículos novos e as
   correções: garupa abraça o piloto, skatista solto, surfista remando deitado, bocal do saxofone na boca, legenda sem "pc-" e a
   busca "moto" com a moto em primeiro. Uso: node testes/tres-mil-lugares.mjs [--rapido] */
import { createWorld } from "../mcp/lib/core.mjs";
import { POSES_TRES_MIL, POSE_OBJETO } from "../src/scene/poses-tres-mil.js";
import { OBJ_MUNDO } from "../src/engine/objetos-mundo.js";
let falhas = 0; const ok = (c, m) => { console.log((c ? "  ok  " : "  FALHA ") + m); if (!c) falhas++; };
const RAPIDO = process.argv.includes("--rapido");
const w = createWorld(), it = w.cena.ativo, P = () => w.SCN.list[w.SCN.active].params;
const w2 = createWorld(), comp = txt => w2.compilarName(txt, { semCache: true, salvar: false });
const pessoa = (r, n) => r.quadros[0].estado.list.find(x => x.name === n);

/* ---------- 3.000 poses novas ---------- */
const todas = w.todasPoses(), set = new Set(todas);
ok(POSES_TRES_MIL.length >= 3000, "poses novas: " + POSES_TRES_MIL.length + " (alvo 3.000)");
ok(POSES_TRES_MIL.every(n => set.has(n)), "todas as poses novas estão registradas (total agora " + todas.length + ")");
{ const K = ["spineFlex", "spineSide", "spineTwist", "pelvisTwist", "bodyPitch", "bodyRoll", "bodyLift", "headYaw", "headPitch", "headRoll"].concat(...["hipFlex", "hipAbd", "hipRot", "kneeFlex", "ankleFlex", "armAbd", "armFlex", "armRot", "elbow"].map(k => [k + "L", k + "R"]));
  const vec = {}; for (const n of todas) { it.poseRapida(n, { molejo: 0 }); const p = P(); vec[n] = K.map(k => +(p[k] || 0) * (k === "bodyLift" ? 10 : 1)); }
  const dist = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += Math.abs(a[i] - b[i]); return s; };
  const amostra = RAPIDO ? POSES_TRES_MIL.filter((_, i) => i % 10 === 0) : POSES_TRES_MIL; let pior = 1e9, qual = "";
  for (const n of amostra) for (const o of todas) if (o !== n) { const d = dist(vec[n], vec[o]); if (d < pior) { pior = d; qual = n + " × " + o; } }
  ok(pior >= 66 - 1e-6, "cada pose nova difere ≥ 66° de todas as outras (" + amostra.length + " conferidas; menor " + pior.toFixed(1) + "° em " + qual + ")"); }
{ const ruins = []; const am = RAPIDO ? POSES_TRES_MIL.filter((_, i) => i % 7 === 0) : POSES_TRES_MIL;
  for (const n of am) { it.poseRapida(n); const v = it.validarPose(), pr = Math.max(0, ...v.atravessa.map(a => a.profundidade)); if (pr > 0.72 || v.limites.length) ruins.push(n + " " + pr.toFixed(2)); }
  ok(!ruins.length, "poses novas: o corpo não atravessa e fica nos limites (" + am.length + " conferidas) " + ruins.slice(0, 5).join(", ")); }
{ const fams = new Set(POSES_TRES_MIL.map(n => (w.POSES_NARRATIVAS_INFO[n] || {}).tag).filter(Boolean)); const pre = ["Anime/Shōnen", "Anime/Garota mágica", "Anime/Samurai", "Anime/Ninja", "Anime/Vilão", "Artes marciais/Judô", "Artes marciais/Kung fu (animais)", "Artes marciais/Capoeira", "Dança/Flamenco", "Dança/Bollywood", "Dança/Funk", "Profissões/Bombeiro", "Profissões/Astronauta", "Casa/Banho", "Casa/Computador", "Esportes/Surfe", "Esportes/E-sports", "Fantasia/Magia", "Terror/Monstro", "Cinema/Noir", "Cinema/Faroeste", "Relação/Gestos", "Cotidiano/Mãos no corpo (posturas novas)", "Descanso/Pernas cruzadas (lugares)"];
  const falta = pre.filter(f => !fams.has(f)); ok(fams.size >= 60 && !falta.length, "famílias novas: " + fams.size + " (anime, artes marciais, danças, profissões, casa, esportes, fantasia, terror, cinema, relação, mãos, pernas cruzadas) " + falta.join(", ")); }
{ const sem = POSES_TRES_MIL.filter(n => w.efeitosDaPose(n, 3).length < 2); ok(!sem.length, "toda pose nova tem efeitos sugeridos " + sem.slice(0, 4).join(", ")); }
{ const objs = Object.values(POSE_OBJETO), malo = objs.filter(t => !w.TIPOS_OBJETO[t]); ok(objs.length >= 300 && !malo.length, "poses ligadas a objetos: " + objs.length + " (todos os objetos existem) " + malo.slice(0, 3).join(", "));
  const i = w.cxItem("pose:" + Object.keys(POSE_OBJETO)[0]); ok(i && i.objeto && i.usaObjeto, "catálogo: a pose mostra o objeto que combina (" + (i && i.usaObjeto) + ")"); }
{ const r = comp("elenco\n  Kai\nquadro 1\n  Kai pose " + POSES_TRES_MIL[0] + " efeitos 2\n"); ok(r.ok, "texto: Kai pose " + POSES_TRES_MIL[0] + " efeitos 2"); }

/* ---------- objetos e veículos novos ---------- */
{ const n = Object.keys(OBJ_MUNDO).length, veic = Object.values(OBJ_MUNDO).filter(o => o.veiculo).length, sem = Object.keys(OBJ_MUNDO).filter(t => !w.TIPOS_OBJETO[t]);
  ok(n >= 100 && veic >= 25 && !sem.length, "objetos novos: " + n + " (" + veic + " veículos), todos no motor"); }
{ const r = comp('elenco\n  Kai\nquadro 1\n  objeto pranchaSurfe "P" em (0,0)\n  Kai embarca P remando\n'), k = r.ok && pessoa(r, "Kai"); ok(r.ok && k.params.bodyPitch > 70, "surfe: remando deitado de bruços na prancha (inclinação " + (k && k.params.bodyPitch) + ")"); }
{ const r = comp('elenco\n  Kai\nquadro 1\n  objeto skate "S" em (0,0)\n  Kai embarca S skatista\n'), k = r.ok && pessoa(r, "Kai"); ok(r.ok && k.params.kneeFlexL > 30 && k.params.kneeFlexR > 30, "skatista solto: joelhos dobrados (" + (k && Math.round(k.params.kneeFlexL)) + "°/" + (k && Math.round(k.params.kneeFlexR)) + "°)"); }
{ const r = comp('elenco\n  Kai\n  Mira\nquadro 1\n  objeto moto "M" em (0,0)\n  Kai embarca M piloto\n  Mira embarca M garupa\n'); let d = 99;
  if (r.ok) { const K = pessoa(r, "Kai"), M = pessoa(r, "Mira"), cK = w.capsulas(K.params).caps, cM = w.capsulas(M.params).caps, tor = cK.find(c => c.nome === "abdomen") || cK.find(c => /torax/.test(c.nome)), mid = c => c.a.map((q, i) => (q + c.b[i]) / 2), t = mid(tor);
    d = Math.max(...["maoE", "maoD"].map(nm => { const h = cM.find(c => c.nome === nm).a; return Math.hypot(h[0] - t[0], h[2] - t[2]); })); }
  ok(d < 2.6, "garupa abraça o piloto: as duas mãos perto da barriga dele (até " + d.toFixed(2) + " R no plano do chão)"); }
{ const fal = []; for (const v of ["bombeiro", "viatura", "taxi", "jipe", "buggy", "tuktuk", "monociclo", "caiaque", "surfe", "gondola", "balao", "asadelta", "nave", "tapete", "vassoura"]) for (const p of ["lateral", "drone"]) { const r = comp("elenco\n  Kai\nquadro 1\n  cena preset veiculo." + v + "." + p + " com Kai\n"); if (!r.ok || /pc-/.test(r.quadros[0].legenda || "")) fal.push(v + "." + p); }
  ok(!fal.length, "câmeras prontas dos 15 veículos novos × planos (legenda sem o nome interno) " + fal.join(", ")); }
{ const r = comp("elenco\n  Kai\nquadro 1\n  cena preset veiculo.moto.lateral com Kai\n"); ok(r.ok && !/pc-/.test(r.quadros[0].legenda) && /moto/.test(r.quadros[0].legenda), "legenda da câmera pronta: “" + (r.ok && r.quadros[0].legenda) + "”"); }

/* ---------- lugares prontos ---------- */
{ const L = w.listaLocaisProntos(); ok(L.length >= 78, "lugares prontos: " + L.length + " (eram 12)");
  const ruins = []; for (const l of L) { const lp = w.localPronto(l.tipo), r = comp(lp.codigo + "elenco\n  Kai\nquadro 1 local \"" + lp.nome + "\" geral alto\n  Kai em (0,0)\n");
    if (!r.ok) ruins.push(l.tipo + ": " + r.erros[0].erro); else { const av = (r.avisos || []).filter(a => /^local /.test(a)); if (av.length) ruins.push(l.tipo + ": " + av[0]); } }
  ok(!ruins.length, "todos os lugares compilam sem erro e sem peças atravessadas " + ruins.slice(0, 4).join(" | "));
  const semMarca = L.filter(l => !l.marcas || !l.marcas.length).map(l => l.tipo).filter(t => !["sala", "quarto", "escadaria", "escadaria-aberta", "calcada", "estrada-terra", "estrada-pedra", "rio-ponte", "castelo", "taverna", "floresta", "lago"].includes(t));
  ok(!semMarca.length && L.every(l => l.camera), "lugares novos: marcas (onde as pessoas ficam) e câmera sugerida " + semMarca.join(", ")); }
{ const r = comp('local preset cozinha\nelenco\n  Kai\nquadro 1 local "Cozinha" geral\n  Kai em marca "fogão"\n  Kai usa Fogao\n'); ok(r.ok, "cozinha: Kai vai à marca do fogão e usa o fogão"); }
{ const r = comp('local preset escritorio\nelenco\n  Kai\nquadro 1 local "Escritório"\n  Kai senta-em "cadeira 1"\n'); ok(r.ok && !(r.avisos || []).some(a => /dentro/.test(a)), "escritório: Kai senta na cadeira 1 " + (r.avisos || []).join(" | ")); }
for (const s of ["hospital", "metrô", "praia", "masmorra", "ringue", "cemitério"]) { const r = comp("local preset " + s + "\nelenco\n  Kai\nquadro 1\n  Kai em (0,0)\n"); ok(r.ok, "sinônimo: local preset " + s); }

/* ---------- correções do teste cego ---------- */
{ const r = comp('local preset cozinha\nelenco\n  Kai\n  Mira\nquadro 1 local "Cozinha" geral alto lado 3/4\n  Kai em marca "fogão"\n  Kai pose casaCozinharEmPeMexeRecua\n  Mira senta-em "cadeira 1"\n');
  const ps = r.ok ? r.quadros[0].estado.objetos.filter(o => o.tipo === "parede") : [], baixas = ps.filter(o => o.alt < 4).length;
  ok(r.ok && baixas >= 2 && baixas < ps.length, "sala vazada: as paredes do lado da câmera viram rodapé (" + baixas + " de " + ps.length + ") — exemplo do manual compila"); }
{ const r = comp('local preset cozinha\nelenco\n  Kai\nquadro 1 local "Cozinha"\n  Kai pose naoExisteNada\n'); ok(!r.ok && r.erros[0].linha === 5, "erro na linha certa do texto escrito (linha " + (r.erros[0] || {}).linha + ", não a do lugar expandido)"); }
{ const r = comp("elenco\n  Kai\ncena preset veiculo.surfe.lateral com Kai\n"); ok(!r.ok && /DENTRO de um quadro/.test(r.erros[0].erro), "cena preset fora do quadro: erro que explica"); }
{ const r = comp("local preset beco\nelenco\n  Kai\nquadro 1\n  Kai pose empe\n"); ok(r.ok && r.avisos.some(a => /nenhum quadro o usa/.test(a)), "lugar pronto sem “local” no quadro: aviso"); }
{ const r = comp('local preset praia\nelenco\n  Kai\nquadro 1 local "Praia"\n  objeto pranchaSurfe "Prancha" em (0,-12)\n  Kai embarca Prancha surfista\n'), k = r.ok && pessoa(r, "Kai");
  ok(r.ok && k.params.wz < -90 && !/água/.test(r.quadros[0].legenda), "objeto com o mesmo nome de um do lugar: vale o novo; a bordo a legenda não diz “na água”"); }
{ const r = comp("elenco\n  Kai\nquadro 1\n  Kai pose samuraiBaseCorteLado\n"); ok(r.ok && r.quadros[0].estado.objetos.some(o => o.tipo === "katana"), "pose de samurai já vem com a katana na mão"); }
{ const r = w.cxBuscar("camaHospital", {}, { limite: 2 }); ok(r.itens[0] && r.itens[0].id === "obj:camaHospital", "busca pelo nome do tipo (camaHospital) acha o objeto"); }

/* ---------- catálogo ---------- */
{ const r = w.cxBuscar("", { tipo: "lugar" }, { limite: 1 }); ok(r.total >= 78, "catálogo: " + r.total + " lugares (tipo lugar)"); const i = w.cxItem("lugar:praia"); ok(i && w.cxLinha(i) === "local preset praia", "catálogo: a linha do lugar é “local preset praia”"); }
{ const r = w.cxBuscar("moto", {}, { limite: 3 }); ok(r.itens[0] && r.itens[0].id === "obj:moto", "busca “moto”: a moto vem primeiro (" + r.itens.slice(0, 3).map(i => i.id).join(", ") + ")"); }
{ const o = w.cxMiniatura(w.cxItem("obj:caldeirao")), l = w.cxMiniatura(w.cxItem("lugar:cozinha")); ok(/svg/.test(o) && /svg/.test(l), "catálogo: miniaturas de objeto e de lugar (antes ficavam em branco)"); }
{ const g = new Set(w.cxBuscar("", { tipo: "objeto" }, { limite: 2000 }).itens.map(i => i.arvore.slice(0, 2).join("/"))); ok(["Objetos/Comércio", "Objetos/Natureza", "Objetos/Fantasia e terror", "Objetos/Saúde e escola"].every(x => g.has(x)), "catálogo: grupos novos de objetos (comércio, saúde, natureza, fantasia)"); }

console.log(falhas ? "\n" + falhas + " FALHA(S)" : "\ntudo ok"); process.exit(falhas ? 1 : 0);
