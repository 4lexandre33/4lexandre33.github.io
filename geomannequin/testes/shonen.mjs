/* Rodada "mangá de ação" (capítulo 65): 3.011 poses (podadas ≥ 66°, sem atravessar, dentro dos limites), 200 objetos × 15 modelos
   (3.000), 120 lugares × 25 variantes (3.000) e 3.000 cenas prontas shonen.SIT.ENC.PLANO. Tudo original (nada de obra protegida).
   Uso: node testes/shonen.mjs [--rapido] */
import { createWorld } from "../mcp/lib/core.mjs";
import { POSES_SHONEN } from "../src/scene/poses-shonen.js";
import { OBJ_SHONEN, SH_MODELOS } from "../src/engine/objetos-shonen.js";
import { LS_VARIANTES } from "../src/scene/locais-shonen.js";
import { COMPOSTOS } from "../src/engine/objetos-compostos.js";
import { readFileSync } from "node:fs";
let falhas = 0; const ok = (c, m) => { console.log((c ? "  ok  " : "  FALHA ") + m); if (!c) falhas++; };
const RAPIDO = process.argv.includes("--rapido");
const w = createWorld(), it = w.cena.ativo, P = () => w.SCN.list[w.SCN.active].params;
const w2 = createWorld(), comp = txt => w2.compilarName(txt, { semCache: true, salvar: false });

/* ---------- poses ---------- */
const todas = w.todasPoses(), set = new Set(todas);
ok(POSES_SHONEN.length >= 3000, "poses de mangá de ação: " + POSES_SHONEN.length + " (alvo 3.000)");
ok(POSES_SHONEN.every(n => set.has(n)), "todas registradas (total agora " + todas.length + ")");
{ const K = ["spineFlex", "spineSide", "spineTwist", "pelvisTwist", "bodyPitch", "bodyRoll", "bodyLift", "headYaw", "headPitch", "headRoll"].concat(...["hipFlex", "hipAbd", "hipRot", "kneeFlex", "ankleFlex", "armAbd", "armFlex", "armRot", "elbow"].map(k => [k + "L", k + "R"]));
  const vec = {}; for (const n of todas) { it.poseRapida(n, { molejo: 0 }); const p = P(); vec[n] = K.map(k => +(p[k] || 0) * (k === "bodyLift" ? 10 : 1)); }
  const dist = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += Math.abs(a[i] - b[i]); return s; };
  const am = RAPIDO ? POSES_SHONEN.filter((_, i) => i % 10 === 0) : POSES_SHONEN; let pior = 1e9, qual = "";
  for (const n of am) for (const o of todas) if (o !== n) { const d = dist(vec[n], vec[o]); if (d < pior) { pior = d; qual = n + " × " + o; } }
  ok(pior >= 66 - 1e-6, "cada pose difere ≥ 66° de todas as outras (" + am.length + " conferidas; menor " + pior.toFixed(1) + "° em " + qual + ")"); }
{ const ruins = [], am = RAPIDO ? POSES_SHONEN.filter((_, i) => i % 7 === 0) : POSES_SHONEN;
  for (const n of am) { it.poseRapida(n); const v = it.validarPose(), pr = Math.max(0, ...v.atravessa.map(a => a.profundidade)); if (pr > 0.72 || v.limites.length) ruins.push(n + " " + pr.toFixed(2)); }
  ok(!ruins.length, "o corpo não atravessa e fica nos limites (" + am.length + " conferidas) " + ruins.slice(0, 5).join(", ")); }
{ const fam = ["ondaEnergia", "aura", "pirataAventura", "espadachim", "feiticeiro", "ninjaVila", "magoGuilda", "chegada", "rival", "ferido", "comedia", "banquete", "juramento", "voo", "golpeFinal", "vilaoPoder", "treino", "reacao", "posturaLuta"];
  const poucas = fam.filter(f => POSES_SHONEN.filter(n => n.startsWith(f)).length < 80); ok(!poucas.length, "19 famílias com 80+ poses cada " + poucas.join(", ")); }
{ const ex = ["ondaEnergiaArcoUmaPalma", "auraAbertaPunhosTensos", "pirataAventuraEmpeMaoChapeu", "espadachimArcoEspadaOmbro", "feiticeiroAbertaSeloDedos", "ninjaVilaCorridaInclinadaSeloCobra", "magoGuildaEmpePunhoChamas", "chegadaPousoCapaMao", "rivalEmpeCostasViradas", "feridoAjoelhadoMaoBarriga", "comediaEmpeChoroCachoeira", "banqueteSentadoDevorando", "juramentoEmpeMaoCentro", "vooVooBracosAbertos", "golpeFinalArcoSocoCarregado", "vilaoPoderFlutuandoDedoBaixo", "treinoChaoFlexaoUmBraco", "reacaoRecuoSurpresa", "posturaLutaArcoUmPunhoAlto"];
  const falta = ex.filter(n => !set.has(n)); ok(!falta.length, "os exemplos do capítulo 65 existem " + falta.join(", ")); }

/* ---------- objetos × modelos ---------- */
const ids = Object.keys(OBJ_SHONEN);
ok(ids.length === 200 && SH_MODELOS.length === 15, "objetos: " + ids.length + " × " + SH_MODELOS.length + " modelos = " + ids.length * SH_MODELOS.length);
{ const ruins = []; for (const t of ids) { const T = COMPOSTOS[t]; if (!T) { ruins.push(t + " (não registrado)"); continue; }
    for (const md of (RAPIDO ? ["vermelho-novo", "preto-quebrado", "dourado-energizado"] : SH_MODELOS)) { const ps = T.partes({ larg: T.larg, prof: T.prof, alt: T.alt, modelo: md });
      if (!Array.isArray(ps) || !ps.length || ps.some(p => !p.c || p.c.some(v => !Number.isFinite(v)))) { ruins.push(t + "@" + md); break; } } }
  ok(!ruins.length, "todos os modelos geram peças válidas " + ruins.slice(0, 5).join(", ")); }
{ const T = COMPOSTOS.bauTesouro, n = T.partes({ larg: T.larg, prof: T.prof, alt: T.alt, modelo: "dourado-novo" }).length, q = T.partes({ larg: T.larg, prof: T.prof, alt: T.alt, modelo: "dourado-quebrado" }).length, e = T.partes({ larg: T.larg, prof: T.prof, alt: T.alt, modelo: "dourado-energizado" }).length;
  ok(q > n && e > n && T.corModelo("vermelho-novo") !== T.corModelo("azul-novo"), "quebrado traz entulho, energizado traz anéis; a cor muda com o modelo"); }
{ const r = comp('local "Praia"\n  objeto bauTesouro "Baú" em (1,0) modelo dourado-quebrado\n  objeto navioPirata "Navio" em (0,-40) modelo preto-novo\nelenco\n  Kai\nquadro 1 local "Praia"\n  Kai em (3,0)\n  Kai embarca Navio timoneiro\n');
  ok(r.ok, "objeto com modelo e navio pirata (timoneiro) compilam " + (r.erros[0] ? r.erros[0].erro : "")); }
{ const r = comp('local preset arena-torneio nome "Arena"\nelenco\n  Kai\nquadro 1 local "Arena"\n  Kai em marca "centro"\n'); const k = r.ok && r.quadros[0].estado.list.find(x => x.name === "Kai");
  ok(r.ok && !r.avisos.some(a => /dentro de/.test(a)) && k && k.params.bodyLift > 2, "no ringue a pessoa sobe no tampo (não é empurrada para fora)"); }

/* ---------- lugares × variantes ---------- */
const L = w.listaLocaisProntos(), Ls = L.filter(l => l.familia);
ok(L.length >= 198 && Ls.length === 120 && LS_VARIANTES.length === 25, "lugares: " + L.length + " no total; " + Ls.length + " de mangá de ação × " + LS_VARIANTES.length + " variantes = " + Ls.length * LS_VARIANTES.length);
ok(new Set(Ls.map(l => l.familia)).size === 6, "6 famílias de lugares");
{ const ruins = []; const vs = RAPIDO ? ["intacto-dia", "destruido-noite", "festival-chuva"] : LS_VARIANTES; let n = 0;
  for (const l of Ls) for (const v of (RAPIDO ? vs : [vs[(n * 7) % 25], vs[(n * 7 + 13) % 25]])) { n++; const lp = w.localPronto(l.tipo, { variante: v }), r = comp(lp.codigo + 'elenco\n  Kai\nquadro 1 local "' + lp.nome + '" geral alto\n  Kai em (0,0)\n');
    if (!r.ok) ruins.push(l.tipo + "@" + v + " " + r.erros[0].erro.slice(0, 80)); else if (r.avisos.some(a => /^local |atravess/i.test(a))) ruins.push(l.tipo + "@" + v + " " + r.avisos.find(a => /^local |atravess/i.test(a)).slice(0, 80)); }
  ok(!ruins.length, "variantes compilam sem peças atravessadas (" + n + " conferidas) " + ruins.slice(0, 3).join(" | ")); }
{ const r = comp('local preset conves-navio variante festival-chuva nome "Navio"\nelenco\n  Kai\nquadro 1 local "Navio"\n  Kai em marca "proa"\nquadro 2 local "Navio" hora noite\n  Kai em marca "timão"\n');
  ok(r.ok && r.quadros[0].clima === "chuva" && r.quadros[1].hora === "noite", "o quadro herda o clima do lugar e pode mudar a hora (" + (r.ok ? r.quadros.map(q => q.hora + "/" + q.clima).join(", ") : r.erros[0].erro) + ")"); }
{ const lp = w.localPronto("arena-torneio", { variante: "destruido-noite" }); ok(/\(destru/.test(lp.nome) && /cratera|pilarQuebrado|pedregulhos/.test(lp.codigo), "variante destruída: nome com sufixo e entulho no lugar (" + lp.nome + ")"); }

/* ---------- cenas prontas ---------- */
const PS = w.PRECONFIG.filter(d => /^shonen\./.test(d.id));
ok(PS.length === 3000, "cenas prontas shonen: " + PS.length);
ok(PS.every(d => Object.values(d.arranjo).every(a => a.pose && set.has(a.pose))), "toda cena pronta usa poses que existem");
{ const nomes = ["Kai", "Mira", "Leo", "Ana", "Rui", "Bia"], passo = RAPIDO ? 97 : 23, ruins = []; let n = 0;
  for (let i = 0; i < PS.length; i += passo) { const d = PS[i], el = nomes.slice(0, d.papeis.length), r = comp("elenco\n" + el.map(x => "  " + x).join("\n") + "\nquadro 1\n  cena preset " + d.id + " com " + el.join(", ") + "\n"); n++;
    if (!r.ok) ruins.push(d.id + " " + r.erros[0].erro.slice(0, 80)); }
  ok(!ruins.length, "cenas prontas compilam (" + n + " conferidas) " + ruins.slice(0, 3).join(" | ")); }
{ const r = comp('elenco\n  Kai\n  Mira\nquadro 1\n  cena preset shonen.choque-energia.afastados.contra-heroico com Kai, Mira\n'); ok(r.ok && r.quadros[0].preset && r.quadros[0].preset.id === "shonen.choque-energia.afastados.contra-heroico", "o exemplo do capítulo 65 aplica a cena"); }

/* ---------- catálogo, prompt, manual ---------- */
{ const o = w.cxBuscar("", { tipo: "objeto" }, { limite: 1 }).total, l = w.cxBuscar("", { tipo: "lugar" }, { limite: 1 }).total; ok(o >= 3500 && l >= 3100, "catálogo: " + o + " objetos, " + l + " lugares"); }
{ const i = w.cxItem("obj:bauTesouro@dourado-quebrado"), j = w.cxItem("lugar:arena-torneio@destruido-noite");
  ok(i && /modelo dourado-quebrado$/.test(w.cxLinha(i)) && j && w.cxLinha(j) === "local preset arena-torneio variante destruido-noite", "catálogo: linhas com modelo e variante"); }
{ const r = w.cxBuscar("manga onda energia", {}, { limite: 5 }); ok(r.total > 50, "catálogo: busca “manga onda energia” acha " + r.total); }
{ const src = readFileSync(new URL("../src/scene/prompt-img.js", import.meta.url), "utf8"), sem = ids.filter(t => !new RegExp("\\b" + t + ": \"").test(src)); ok(!sem.length, "prompt de imagem: nomes em inglês dos 200 objetos " + sem.slice(0, 4).join(", ")); }
{ const m = w.manualName(); ok(/65\. MANGÁ DE AÇÃO/.test(m) && /variante ESTADO-CLIMA/.test(m) && /shonen\.SITUAÇÃO/.test(m), "manual: capítulo 65"); }

console.log(falhas ? "\n" + falhas + " FALHA(S)" : "\nshonen: tudo ok"); process.exit(falhas ? 1 : 0);
