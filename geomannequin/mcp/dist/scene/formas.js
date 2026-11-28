/* GeoMannequin — FORMAS DE CORPO na cena: "Kai sereia", "Mira centauro", "Leo alado anjo", "Ana naga".
   A pessoa continua sendo o manequim humano (poses do tronco, braços, rosto, expressões, falas, animações valem todas); a forma
   esconde a parte trocada e põe ANEXOS (objetos "anexo" com as peças calculadas pelas juntas, a cada atualização da cena).
   Quem troca a parte de baixo e "pisa no chão" (naga, sereia sentada, centauro, aracne, elemental, esfinge) sobe ou desce até o
   anexo encostar no chão; o fantasma flutua. A colisão da pessoa deixa de ter as pernas e o anexo colide como objeto (menos com
   o próprio dono). Pose dos anexos: formaPose(it, "cauda", { curva: 40 }) — dobra, ondula, fase, abre, bate, ergue, enrola… */
import { SCN, novoIdObjeto, instColors } from "./modelo.js";
import { FORMAS, FORMA_POSTURAS, formaDe, formaDef, formaParams, fmJuntas, fmBaixo, formaAnexoGer, restGround, parteDe, lugarDe, PARTES_FORMA, PARTE_SIN } from "../engine/index.js";

/* o que cada anexo aceita na pose numérica */
const FM_CHAVES_POSE = { caudaPeixe: ["dobra", "ondula", "lado", "nadadeira", "fase"], caudaSerpente: ["ergue", "amplitude", "enrola", "fase"], caudaFumaca: ["dobra", "ondula", "lado", "fase"], cauda: ["curva", "balanca", "ondula", "fase"], asas: ["abre", "bate"], aranha: ["patas", "fase"], bracos: ["abre"], baseElemental: ["fase"], animal: [], pernasBicho: [], galhos: [], armadura: [], pernasAve: [], bracosForma: ["dobra", "enrola", "ondula", "fase"], tentaculos: ["abre", "fase"], cabecaBicho: ["boca", "tromba", "papo", "fase"], adorno: [], lencol: ["fase"], manto: ["fase"], ossos: [], faixas: [], nadadeiras: [], corcova: [], corpoAve: ["abre"], escorpiao: ["fase"], elemental2: ["fase"], pernas2: ["fase"], bracos2: ["fecha", "abre"], maos: [], mecanicos: ["fase"], semCabeca: [], olhos: [], serpentes: ["fase"], orelhas: [], chapeu: [], bocaBarriga: ["abre"], kappa: [], cristais: [], tubosCostas: [], boneco: ["fase"] };
const FM_NOMES = { caudaPeixe: "cauda", caudaSerpente: "cauda", caudaFumaca: "névoa", baseElemental: "base", animal: "corpo", aranha: "corpo de aranha", pernasBicho: "pernas", cauda: "cauda", asas: "asas", bracos: "braços extras", galhos: "galhos", armadura: "armadura", pernasAve: "pernas de ave", bracosForma: "braços", tentaculos: "tentáculos", cabecaBicho: "cabeça", adorno: "adorno", lencol: "lençol", manto: "manto", ossos: "ossos", faixas: "faixas", nadadeiras: "nadadeiras", corcova: "corcunda", corpoAve: "corpo de ave", escorpiao: "corpo de escorpião", elemental2: "base", pernas2: "pernas", bracos2: "braços", maos: "mãos", mecanicos: "braços mecânicos", semCabeca: "toco do pescoço", olhos: "olhos", serpentes: "cabelo de serpentes", orelhas: "orelhas", chapeu: "chapéu", bocaBarriga: "boca na barriga", kappa: "casco", cristais: "cristais", tubosCostas: "tubos das costas", boneco: "boneco" };
/* parâmetros que a forma muda (para desfazer) */
const FM_CHAVES = ["fmPost", "fmCabeca", "armThick", "thighThick", "hips", "legLen", "armLen", "headScale", "shW", "muscle", "fat", "waist", "neckLen", "neck", "tamanho", "bodyLift"];
function aplicarForma(it, nome, op = {}) {
  if (!it) throw new Error("Pessoa não encontrada.");
  const n = String(nome || "").trim();
  if (/^(humano|normal|nenhuma|sem-forma|tira)$/i.test(n) && !op.especie) { removerForma(it); return { forma: null }; }
  const r = formaDe(n); if (!r) throw new Error("Forma “" + n + "” não existe. Há: " + Object.keys(FORMAS).join(", ") + " (e as espécies: sereia, tritao, naga, lamia, centauro, taurocentauro, lobisomem, fauno, minotauro, anjo, fada, gargula, ettin, esfinge, manticora, kitsune…).");
  if (op.especie) { const e = Object.keys(FORMAS[r.forma].especies || {}).find(x => x.toLowerCase() === String(op.especie).toLowerCase()); if (e) r.especie = e; }
  const exAntes = it.params.formaExtras, tiAntes = it.params.formaTira; if (it.params.forma) removerForma(it, true);
  it.formaAntes = {}; FM_CHAVES.forEach(k => { it.formaAntes[k] = it.params[k]; });
  const pr = formaParams(r.forma, r.especie); if (op.tamanho) pr.tamanho = +op.tamanho;
  Object.assign(it.params, pr); it.params.forma = r.forma; it.params.formaEspecie = r.especie || null; it.formaPose = it.formaPose || {}; if (exAntes && exAntes.length) it.params.formaExtras = exAntes; if (tiAntes && tiAntes.length) it.params.formaTira = tiAntes;
  atualizarFormas(); return { forma: r.forma, especie: r.especie, nome: FORMAS[r.forma].nome }; }
function removerForma(it, manterAnexos) {
  if (!it || !it.params.forma) return; if (it.formaAntes) { FM_CHAVES.forEach(k => { if (it.formaAntes[k] === undefined) delete it.params[k]; else it.params[k] = it.formaAntes[k]; }); }
  delete it.params.forma; delete it.params.formaEspecie; delete it.params.formaAnexos; delete it.params.formaExtras; delete it.params.formaTira; delete it.formaCabecaAntes; delete it.formaAntes; delete it.formaPose;
  if (!manterAnexos) SCN.objetos = SCN.objetos.filter(o => !(o.anexo && o.anexo.dono === it.id)); }
/* pose de um anexo (cauda, asas, animal…): soma aos valores atuais */
function formaPose(it, ger, valores) { if (!it || !it.params.forma) throw new Error((it ? it.name : "Ela") + " não tem forma (use “corpo-forma sereia”)."); const d = formaDef(it.params);
  const gn = String(ger || "").toLowerCase(), AL = { bracos: "bracosforma", braco: "bracosforma", "braços": "bracosforma", cabeca: "cabecabicho", "cabeça": "cabecabicho", tentaculo: "tentaculos" }, a = d.anexos.find(x => x.ger.toLowerCase() === gn || FM_NOMES[x.ger] === gn) || d.anexos.find(x => x.ger.toLowerCase() === AL[gn]) || (ger === "corpo" || ger === "baixo" ? d.anexos[0] : null); if (!a) throw new Error("A forma " + d.nome + " não tem “" + ger + "”. Tem: " + d.anexos.map(x => FM_NOMES[x.ger] || x.ger).join(", ") + ".");
  const val = FM_CHAVES_POSE[a.ger] || [], ruins = Object.keys(valores).filter(k => !val.includes(k)); if (ruins.length) throw new Error("“" + ruins.join(", ") + "” não vale para " + (FM_NOMES[a.ger] || a.ger) + (val.length ? ". Vale: " + val.join(", ") + "." : ": esta parte não tem pose própria (use as posturas: forma-pose …)."));
  it.formaPose = it.formaPose || {}; it.formaPose[a.ger] = Object.assign({}, it.formaPose[a.ger] || {}, valores); atualizarFormas(); return it.formaPose[a.ger]; }
/* postura pronta da forma ("Kai forma-pose nadando"): as poses dos anexos e a altura */
function formaPostura(it, nome) { if (!it || !it.params.forma) throw new Error((it ? it.name : "Ela") + " não tem forma."); const T = FORMA_POSTURAS[it.params.forma] || {}, n = String(nome || "").toLowerCase(), P = T[n];
  if (!P) throw new Error("A forma " + it.params.forma + " não tem a postura “" + nome + "”." + (Object.keys(T).length ? " Tem: " + Object.keys(T).join(", ") + "." : " Ela não tem posturas prontas" + ((formaDef(it.params).anexos || []).length ? "; mude a pose do anexo (" + formaDef(it.params).anexos.map(a => (FM_NOMES[a.ger] || a.ger) + ((FM_CHAVES_POSE[a.ger] || []).length ? ": " + FM_CHAVES_POSE[a.ger].join(", ") : "")).join(" · ") + ") ou use uma pose do corpo (Kai pose …)." : "; use uma pose do corpo (Kai pose …).")));
  it.formaPose = it.formaPose || {}; for (const [g, v] of Object.entries(P)) if (g !== "altura" && g !== "params") it.formaPose[g] = JSON.parse(JSON.stringify(v)); if (P.params) Object.assign(it.params, P.params); else if (it.formaPosturaParams) for (const kk of Object.keys(it.formaPosturaParams)) it.params[kk] = it.formaPosturaParams[kk]; it.formaPosturaParams = P.params ? Object.fromEntries(Object.keys(P.params).map(kk => [kk, 0])) : null; it.formaAltura = P.altura !== undefined ? P.altura - (formaDef(it.params).altura || 0) : 0; atualizarFormas(); return P; }
/* movimento automático dos anexos: o passo das pernas humanas (escondidas ou não) anima as patas do centauro e da aracne,
   balança a cauda e ondula a névoa, a cauda de peixe e os tentáculos — assim o filme ("Kai anda até…") mexe o corpo todo */
function poseAuto(a, P0, p) { const sw = Math.max(-1, Math.min(1, ((p.hipFlexL || 0) - (p.hipFlexR || 0)) / 45)), anda = Math.abs(sw) > 0.04, P = Object.assign({}, P0);
  if (a.ger === "animal") { const an = Object.assign({}, P.animal || {}); if (!an.pernas && !an.deitado && !an.sentado && anda) { const l = v => Math.max(0, v);
      an.pernas = { de: [28 * sw, -55 * l(sw), 0], dd: [-28 * sw, -55 * l(-sw), 0], te: [-24 * sw, 30 * l(-sw), 0], td: [24 * sw, 30 * l(sw), 0] }; } P.animal = an; }
  else if (a.ger === "aranha") { if (P.patas === undefined && anda) { P.patas = 1; P.fase = (P.fase || 0) + sw * 1.6; } }
  else if (a.ger === "cauda") P.balanca = (P.balanca || 0) + sw * 14;
  else if (a.ger === "caudaFumaca" || a.ger === "caudaPeixe" || a.ger === "tentaculos" || a.ger === "baseElemental" || a.ger === "lencol" || a.ger === "manto") P.fase = (P.fase || 0) + sw * 1.4;
  else if (a.ger === "caudaSerpente") P.fase = (P.fase || 0) + sw * 2;
  else if (a.ger === "bracosForma" || a.ger === "mecanicos" || a.ger === "serpentes" || a.ger === "elemental2" || a.ger === "escorpiao") P.fase = (P.fase || 0) + sw * 1.2;
  else if (a.ger === "pernas2") P.fase = (P.fase || 0) + ((p.wx || 0) + (p.wz || 0)) * 0.08 + sw * 1.5; /* rodas giram com o caminho */
  return P; }
/* chamado antes de colisões e do desenho (atualizarApoios) */
function atualizarFormas(ground) {
  if (ground === undefined) ground = SCN.list.length ? restGround(SCN.list[0].params) : 0;
  const vivos = new Set();
  for (const it of SCN.list) { const d = formaDef(it.params); if (!d) continue; const p = it.params, k = Math.max(0.02, Math.min(40, p.tamanho || 1)), poses = it.formaPose || {};
    let J = fmJuntas(p, ground), lista = d.anexos.map(a => ({ a, ps: formaAnexoGer(J, a, poseAuto(a, poses[a.ger] || {}, p)) }));
    /* apoio: quem trocou a parte de baixo encosta o anexo no chão (ou flutua); sentado, montado ou embarcado não mexe */
    if ((d.apoio === "chao" || d.apoio === "flutua") && !it.apoioEm && !it.embarcadoEm && !it.montadoEm) { const baixo = Math.min(...lista.map(x => fmBaixo(x.ps)));
      if (isFinite(baixo)) { const alvo = ground + (d.apoio === "flutua" ? (d.altura || 0) * k : 0) + (it.formaAltura || 0) * k, dy = alvo - baixo;
        if (Math.abs(dy) > 0.005) { p.bodyLift = (p.bodyLift || 0) + dy / k; J = fmJuntas(p, ground); lista = d.anexos.map(a => ({ a, ps: formaAnexoGer(J, a, poseAuto(a, poses[a.ger] || {}, p)) })); } } }
    const cor = (() => { try { const c = instColors(it); return { fill: c.fill, ink: c.ink }; } catch (e) { return null; } })();
    lista.forEach(({ a, ps }, i) => { let o = SCN.objetos.find(q => q.anexo && q.anexo.dono === it.id && q.anexo.i === i);
      if (!o) { o = { id: novoIdObjeto(), tipo: "anexo", x: 0, z: 0, giro: 0, larg: 1, prof: 1, alt: 1, emAr: true }; SCN.objetos.push(o); }
      vivos.add(o); const cx = p.wx || 0, cz = p.wz || 0; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9, y1 = -1e9;
      const loc = ps.map(b => { const rr = b.cil ? Math.max(b.r, b.r1 || 0) + b.hh : b.esf ? Math.max(...(Array.isArray(b.r) ? b.r : [b.r])) : b.toro ? b.Rm + b.rt : b.h ? Math.hypot(...b.h) : 0.2;
        x0 = Math.min(x0, b.c[0] - rr); x1 = Math.max(x1, b.c[0] + rr); z0 = Math.min(z0, b.c[2] - rr); z1 = Math.max(z1, b.c[2] + rr); y1 = Math.max(y1, b.c[1] + rr);
        return Object.assign({}, b, { c: [b.c[0] - cx, b.c[1] - ground, b.c[2] - cz] }); });
      Object.assign(o, { x: cx, z: cz, base: 0, giro: 0, rot3: undefined, emAr: true, nome: it.name + " · " + (FM_NOMES[a.ger] || a.ger), anexo: { dono: it.id, nomeDono: it.name, i, ger: a.ger, forma: d.id },
        partesAnexo: loc, larg: Math.max(0.5, 2 * Math.max(Math.abs(x0 - cx), Math.abs(x1 - cx))), prof: Math.max(0.5, 2 * Math.max(Math.abs(z0 - cz), Math.abs(z1 - cz))), alt: Math.max(0.5, y1 - ground) });
      if (cor) o.col = cor; }); }
  /* anexos sem dono (forma tirada, pessoa removida) somem */
  if (SCN.objetos.some(o => (o.anexo || o.tipo === "anexo") && !vivos.has(o))) SCN.objetos = SCN.objetos.filter(o => !(o.anexo || o.tipo === "anexo") || vivos.has(o)); }
/* PARTES COMBINÁVEIS: "Kai acrescenta asas membrana", "Kai acrescenta cabeca touro", "Kai tira asas" — vale em qualquer forma (e no humano) */
function acrescentarParte(it, nome, estilo, valores) { if (!it) throw new Error("Pessoa não encontrada."); const a = parteDe(String(nome || "").toLowerCase(), estilo ? String(estilo) : null, valores);
  if (!it.params.forma) aplicarForma(it, "humano", { especie: "humano" }); const lg = lugarDe(a); it.params.formaExtras = (it.params.formaExtras || []).filter(x => lugarDe(x) !== lg).concat([a]); it.params.formaTira = (it.params.formaTira || []).filter(x => x !== lg);
  if (lg === "cabeca" && a.ger === "cabecaBicho" && !it.formaCabecaAntes) { it.formaCabecaAntes = { v: it.params.fmCabeca ?? null }; it.params.fmCabeca = Math.min(it.params.fmCabeca || 1, 0.8); }
  if (lg === "cabeca" && a.ger === "semCabeca" && !it.formaCabecaAntes) { it.formaCabecaAntes = { v: it.params.fmCabeca ?? null }; it.params.fmCabeca = 0.35; }
  atualizarFormas(); return { parte: nome, lugar: lg, ger: a.ger }; }
function tirarParte(it, nome) { if (!it || !it.params.forma) throw new Error((it ? it.name : "Ela") + " não tem partes para tirar."); const n0 = String(nome || "").toLowerCase(), n = PARTE_SIN[n0] || n0;
  let lg = { asas: "asas", "asas-seis": "asas", cauda: "cauda", cabeca: "cabeca", "sem-cabeca": "cabeca", chifres: "chifres", orelhas: "orelhas", presas: "boca", "olho-unico": "rosto", aureola: "aureola", olhos: "olhos", "cabelo-serpentes": "cabelo", chapeu: "chapeu", "boca-barriga": "barriga", casco: "casco", cristais: "cristais", "tubos-costas": "costas", galhos: "galhos", armadura: "armadura", manto: "manto", ossos: "ossos", faixas: "faixas", nadadeiras: "nadadeiras", corcova: "corcova", boneco: "boneco", "bracos-extras": "bracosExtras", bracos: "bracos", maos: "maos", "bracos-mecanicos": "bracosCostas", pernas: "baixo", baixo: "baixo" }[n];
  if (!lg) throw new Error("Parte “" + nome + "” não existe. Há: " + Object.keys(PARTES_FORMA).join(", ") + ".");
  it.params.formaExtras = (it.params.formaExtras || []).filter(x => lugarDe(x) !== lg); it.params.formaTira = [...new Set((it.params.formaTira || []).concat([lg]))];
  if (lg === "cabeca" && it.formaCabecaAntes) { if (it.formaCabecaAntes.v === null) delete it.params.fmCabeca; else it.params.fmCabeca = it.formaCabecaAntes.v; delete it.formaCabecaAntes; }
  atualizarFormas(); return { tirou: nome, lugar: lg }; }
/* anexo → texto ("asas membrana", "cabeca touro", "pernas uma") — para a barra do palco e para exportar */
const BAIXO_NOME = { caudaPeixe: "sereia", caudaSerpente: "naga", caudaFumaca: "fantasma", tentaculos: "tentaculos", aranha: "aranha", escorpiao: "escorpiao", corpoAve: "ave", lencol: "lencol" };
const LUGAR_NOME = { asas: "asas", cauda: "cauda", cabeca: "cabeca", chifres: "chifres", orelhas: "orelhas", boca: "presas", rosto: "olho-unico", aureola: "aureola", olhos: "olhos", cabelo: "cabelo-serpentes", chapeu: "chapeu", barriga: "boca-barriga", casco: "casco", cristais: "cristais", costas: "tubos-costas", galhos: "galhos", armadura: "armadura", manto: "manto", ossos: "ossos", faixas: "faixas", nadadeiras: "nadadeiras", corcova: "corcova", boneco: "boneco", bracosExtras: "bracos-extras", bracos: "bracos", maos: "maos", bracosCostas: "bracos-mecanicos", baixo: "baixo" };
function parteTexto(a) { const g = a.ger, e = a.estilo;
  if (g === "asas") return a.pares > 1 ? "asas-seis " + (e || "penas") : "asas " + (e || "penas"); if (g === "bracos") return "bracos-extras " + ({ 1: 4, 2: 6, 3: 8 }[a.pares || 1]);
  if (g === "adorno") return ({ chifres: "chifres chifres", carneiro: "chifres carneiro", fauno: "chifres fauno", elfo: "orelhas elfo", goblin: "orelhas goblin", raposa: "orelhas raposa", presas: "presas", olhoUnico: "olho-unico", aureola: "aureola" })[e] || null;
  if (g === "pernasBicho") return a.pe === "casco" ? "pernas casco" : "pernas bicho"; if (g === "pernasAve") return "pernas ave"; if (g === "pernas2") return "pernas " + (e || "uma");
  if (BAIXO_NOME[g]) return "baixo " + BAIXO_NOME[g]; if (g === "baseElemental" || g === "elemental2") return "baixo " + (e || "fogo"); if (g === "animal") return /^(cavalo|boi|leao)$/.test(a.especie || "cavalo") ? "baixo " + (a.especie || "cavalo") : null;
  const nome = LUGAR_NOME[lugarDe(a)]; if (!nome) return null; const P = PARTES_FORMA[nome]; return nome + (e && P && P.estilos.includes(e) ? " " + e : ""); }
function linhasPartes(it) { const out = []; for (const lg of it.params.formaTira || []) if (LUGAR_NOME[lg]) out.push("tira-parte " + LUGAR_NOME[lg]); for (const a of it.params.formaExtras || []) { const t = parteTexto(a); if (t) out.push("acrescenta " + t); } return out; }
/* o objeto é anexo desta pessoa? (colisão, "dentro de", legendas) */
const ehAnexoDe = (o, it) => !!(o && o.anexo && it && o.anexo.dono === it.id);
/* lista para o Catálogo e o MCP */
function listaFormas() { return Object.entries(FORMAS).map(([id, F]) => ({ id, nome: F.nome, grupo: F.grupo, numero: F.n, modo: F.modo, serve: F.serve, especies: Object.keys(F.especies || {}), posturas: Object.keys(FORMA_POSTURAS[id] || {}), anexos: (F.anexos || []).map(a => FM_NOMES[a.ger] || a.ger) })); }
SCN.antesApoios = (SCN.antesApoios || []).filter(f => f.name !== "atualizarFormas").concat([atualizarFormas]);
export { parteTexto, linhasPartes, acrescentarParte, tirarParte, poseAuto, formaPostura, aplicarForma, removerForma, formaPose, atualizarFormas, ehAnexoDe, listaFormas, FM_NOMES };
