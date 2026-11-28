/* Rodada "68 manequins" (capítulo 66): formas de corpo a partir do humano (sereia, naga, centauro, aracne, fantasma, digitígrado,
   esfinge, cauda, asas, braços e cabeças extras, ente, mecha, proporções) e animais/criaturas novos (19 planos + espécies).
   Uso: node testes/manequins.mjs [--rapido] */
import { createWorld } from "../mcp/lib/core.mjs";
import { qdPartes } from "../src/engine/quadrupede.js";
import { fmBaixo } from "../src/engine/corpos.js";
let falhas = 0; const ok = (c, m) => { console.log((c ? "  ok  " : "  FALHA ") + m); if (!c) falhas++; };
const RAPIDO = process.argv.includes("--rapido");
const w = createWorld(), comp = t => w.compilarName(t, { semCache: true, salvar: false });
const pessoa = (r, n) => r.quadros[0].estado.list.find(x => x.name === n);
const anexos = (r, n) => { w.loadScene(JSON.parse(JSON.stringify(r.quadros[0].estado))); w.atualizarFormas(); const p = w.SCN.list.find(x => x.name === n); return w.SCN.objetos.filter(o => o.anexo && p && o.anexo.dono === p.id); };

/* ---------- a lista dos 68 ---------- */
ok(w.MANEQUINS.length === 68 && w.MANEQUINS.every((m, i) => m.n === i + 1), "68 manequins numerados");
ok(!w.mqConferir().length, "toda espécie da lista existe " + w.mqConferir().slice(0, 5).join(", "));
{ const n = w.MANEQUINS.reduce((s, m) => s + m.especies.length, 0); ok(n >= 200, "espécies: " + n); }

/* ---------- formas: todas as espécies compilam, sem avisos de colisão com o próprio anexo ---------- */
const formasEsp = w.MANEQUINS.filter(m => m.tipo === "forma").flatMap(m => m.especies);
{ const ruins = []; for (const e of formasEsp) { const r = comp("elenco\n  Kai forma " + e + "\nquadro 1 geral lado 3/4\n  Kai em (0,0)\n");
    if (!r.ok) { ruins.push(e + ": " + r.erros[0].erro.slice(0, 80)); continue; } const av = r.avisos.filter(a => /dentro de|parede/.test(a)); if (av.length) ruins.push(e + ": " + av[0].slice(0, 80));
    try { const s = w.renderizarQuadro(r.quadros[0], { passes: false }).svg; if (!s || s.length < 2000) ruins.push(e + ": desenho vazio"); } catch (er) { ruins.push(e + ": " + er.message); } }
  ok(!ruins.length, "as " + formasEsp.length + " espécies de forma compilam e desenham " + ruins.slice(0, 3).join(" | ")); }
/* sem pernas: a colisão não tem coxa/perna/pé e o anexo encosta no chão */
for (const [e, apoio] of [["sereia", "chao"], ["naga", "chao"], ["centauro", "chao"], ["aracne", "chao"], ["elementalPedra", "chao"], ["fantasma", "flutua"]]) {
  const r = comp("elenco\n  Kai forma " + e + "\nquadro 1\n  Kai em (0,0)\n"), p = pessoa(r, "Kai"), A = anexos(r, "Kai");
  const caps = w.capsulas(Object.assign({}, p.params, { wy: 0 })).caps.map(c => c.nome), semPernas = !caps.some(n => /^(coxa|perna|pe)[ED]$/.test(n));
  const baixo = Math.min(...A.map(o => fmBaixo(o.partesAnexo)));
  ok(semPernas && A.length >= 1 && (apoio === "chao" ? Math.abs(baixo) < 0.3 : baixo > 1), e + ": sem pernas na colisão, anexo " + (apoio === "chao" ? "no chão" : "flutuando") + " (y mais baixo " + baixo.toFixed(2) + " R)"); }
/* esfinge: só a cabeça e o pescoço colidem */
{ const r = comp("elenco\n  Kai forma esfinge\nquadro 1\n  Kai em (0,0)\n"), p = pessoa(r, "Kai"), caps = w.capsulas(Object.assign({}, p.params, { wy: 0 })).caps.map(c => c.nome); ok(caps.every(n => n === "cabeca" || n === "pescoco"), "esfinge: só cabeça e pescoço humanos"); }
/* somar partes: pernas continuam */
{ const r = comp("elenco\n  Kai forma anjo\nquadro 1\n  Kai em (0,0)\n"), p = pessoa(r, "Kai"), caps = w.capsulas(Object.assign({}, p.params, { wy: 0 })).caps.map(c => c.nome); ok(caps.includes("coxaE") && anexos(r, "Kai").length === 1, "anjo: pernas humanas + asas"); }
/* o anexo acompanha a pose: girar e mover a pessoa leva a cauda junto */
{ const a = comp("elenco\n  Kai forma sereia\nquadro 1\n  Kai em (0,0)\n"), b = comp("elenco\n  Kai forma sereia\nquadro 1\n  Kai em (3,2) gira 90\n"), oa = anexos(a, "Kai")[0], ob = anexos(b, "Kai")[0];
  ok(Math.abs(ob.x - oa.x - 3 / 0.114) < 0.5 && Math.abs(ob.z - oa.z - 2 / 0.114) < 0.5 && JSON.stringify(oa.partesAnexo) !== JSON.stringify(ob.partesAnexo), "a cauda vai junto quando a pessoa anda e gira"); }
/* posturas */
{ const ruins = []; for (const [f, T] of Object.entries(w.FORMA_POSTURAS)) { const esp = Object.keys(w.FORMAS[f].especies)[0]; for (const pos of Object.keys(T)) { const r = comp("elenco\n  Kai forma " + esp + "\nquadro 1\n  Kai em (0,0)\n  Kai forma-pose " + pos + "\n"); if (!r.ok) ruins.push(f + "/" + pos + ": " + r.erros[0].erro.slice(0, 60)); } }
  ok(!ruins.length, "todas as posturas de forma compilam " + ruins.slice(0, 3).join(" | ")); }
{ const a = comp("elenco\n  Kai sereia\nquadro 1\n  Kai em (0,0)\n"), b = comp("elenco\n  Kai sereia\nquadro 1\n  Kai em (0,0)\n  Kai forma-pose nadando\n"); ok(pessoa(b, "Kai").params.bodyLift > pessoa(a, "Kai").params.bodyLift + 2, "sereia nadando flutua acima do chão"); }
{ const r = comp("elenco\n  Kai kitsune\nquadro 1\n  Kai em (0,0)\n  Kai cauda curva 70 balanca 20\n"); ok(r.ok && pessoa(r, "Kai").formaPose && pessoa(r, "Kai").formaPose.cauda.curva === 70, "pose numérica do anexo (cauda curva 70)"); }
{ const r = comp("elenco\n  Kai sereia\nquadro 1\n  Kai em (0,0)\n  Kai sem-forma\n"); ok(r.ok && !pessoa(r, "Kai").params.forma && !anexos(r, "Kai").length, "sem-forma volta ao humano e tira os anexos"); }
{ const r = comp("elenco\n  Kai ettin\nquadro 1\n  Kai em (0,0)\n"); w.loadScene(JSON.parse(JSON.stringify(r.quadros[0].estado))); const L = w.sceneList(true); ok(L.filter(x => x.p._so === "cabeca").length === 1, "ettin: uma cabeça extra no desenho"); }
{ const r = comp("elenco\n  Kai forma xyz\nquadro 1\n  Kai em (0,0)\n"); ok(!r.ok && /forma QUAL/.test(r.erros[0].erro), "forma errada dá erro com a lista"); }
/* salvar e carregar mantém a forma e a pose do anexo */
{ const r = comp("elenco\n  Kai sereia\nquadro 1\n  Kai em (0,0)\n  Kai cauda dobra 20\n"); w.loadScene(JSON.parse(JSON.stringify(r.quadros[0].estado))); const st = JSON.parse(JSON.stringify(w.sceneState())); w.loadScene(st); const it = w.SCN.list.find(x => x.name === "Kai");
  ok(it.params.forma === "sereia" && it.formaPose.caudaPeixe.dobra === 20, "salvar e carregar mantém a forma e a pose da cauda"); }
/* barra de comando (palco) */
{ w.loadScene({ list: [{ name: "Kai", params: {} }], objetos: [] }); let r = w.aplicarLinhaNoPalco("Kai forma centauro"); const a = w.SCN.list[0].params.forma; r = w.aplicarLinhaNoPalco("Kai forma-pose empinado"); const b = w.SCN.list[0].formaPose; r = w.aplicarLinhaNoPalco("Kai sem-forma");
  ok(a === "centauro" && b && b.animal && !w.SCN.list[0].params.forma, "barra: forma, postura e sem-forma no palco"); }
/* prompt de imagem descreve o corpo */
{ const g = w.piGerar("prompt\n  formato 1:1\nelenco\n  Kai centauro\nquadro 1\n  Kai em (0,0)\n"), t = JSON.stringify(g.prompt || g); ok(g.ok && /centaur/i.test(t) && !/parte do corpo/.test(t), "prompt de imagem: “centaur” e o anexo não vira objeto " + (g.ok ? "" : JSON.stringify(g.erros).slice(0, 120))); }

/* ---------- animais e criaturas novos ---------- */
const animEsp = w.MANEQUINS.filter(m => m.tipo === "animal").flatMap(m => m.especies);
{ const ruins = [], lista = RAPIDO ? animEsp.filter((_, i) => i % 3 === 0) : animEsp; for (const e of lista) { const r = comp("elenco\n  Rex animal " + e + "\nquadro 1 alvo Rex\n  Rex em (0,0)\n"); if (!r.ok) { ruins.push(e + ": " + r.erros[0].erro.slice(0, 60)); continue; }
    try { const s = w.renderizarQuadro(r.quadros[0], { passes: false }).svg; if (!s || s.length < 1500) ruins.push(e + ": desenho vazio"); } catch (er) { ruins.push(e + ": " + er.message); } }
  ok(!ruins.length, lista.length + " espécies de animal/criatura compilam e desenham " + ruins.slice(0, 3).join(" | ")); }
{ const ruins = []; for (const e of ["oitoPatas", "caoTresCabecas", "hidra"]) { const a = qdPartes({ tipo: "animal", animal: { especie: e, escala: 1 } }).length, b = qdPartes({ tipo: "animal", animal: { especie: "cavalo", escala: 1 } }).length; if (a <= b) ruins.push(e); } ok(!ruins.length, "muitas patas e várias cabeças acrescentam peças " + ruins.join(",")); }
{ const r = comp("filme \"f\" fps 6\nelenco\n  Rex animal gosma\n  Zz animal drone\ncena \"c\"\n  plano 1 duracao 2s\n    camera (-20,10,-12) olhando (0,1,0)\n    0s Rex quica\n    0s Zz voa\n"); ok(r.ok, "animações novas no filme (gosma quica, drone voa) " + (r.ok ? "" : r.erros[0].erro)); }
{ const n = w.listaAnimacoesCriatura().filter(a => /saltar-canguru|voar-inseto|rastejar-lento|emergir|nadar-2|pulsar|quicar|flutuar|voar-drone|abocanhar|balancar-planta|andar-patas|andar-esteira|girar-torre|pousado-inseto/.test(a.nome)).length; ok(n === 15, "15 animações novas de criatura (" + n + ")"); }

/* ---------- catálogo e MCP ---------- */
{ const r = w.cxBuscar("", { tipo: "manequim" }, { limite: 1 }); ok(r.total >= 200, "catálogo: " + r.total + " itens de manequim"); }
{ const i = w.cxItem("mq:sereia"), j = w.cxItem("mq:canguru"); ok(i && w.cxLinha(i, ["Kai"]) === "Kai forma sereia" && j && /animal canguru/.test(w.cxLinha(j)), "catálogo: linhas de forma e de animal"); }
{ const r = w.cxBuscar("centauro", {}, { limite: 5 }); ok(r.itens.some(i => i.id === "mq:centauro"), "catálogo: busca “centauro” acha o manequim"); }
{ const m = w.manualName(); ok(/66\. OS 68 MANEQUINS/.test(m) && /forma-pose/.test(m), "manual: capítulo 66"); }

console.log(falhas ? "\n" + falhas + " FALHA(S)" : "\nmanequins: tudo ok"); process.exit(falhas ? 1 : 0);
