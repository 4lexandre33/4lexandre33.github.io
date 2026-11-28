/* GeoMannequin — BARRA DE COMANDO DO PALCO: uma linha do texto (a mesma linguagem do Name) aplicada direto na cena que está na tela.
   "Kai pose correndo" · "Kai em (2,3) gira 90" · "Mira senta-em Cadeira" · "objeto carro "Fusca" em (4,0) modelo hatch" ·
   "efeito feixe de Kai para Mira" · "Lua animal lobo em (1,2)" (quem não está na cena entra sozinho).
   Como funciona: a cena atual vira texto (dslDoPalco), o texto é compilado com e sem a linha e só o que a LINHA mudou
   passa para a cena (posição, pose, objetos novos, efeitos novos, embarques…). O resto da cena fica como estava. */
import { SCN, P } from "./modelo.js";
import { sceneState, loadScene } from "./estado.js";
import { POSEKEYS } from "./parametros.js";
import { compilarName } from "./name-dsl.js";
import { ltExpandir } from "./lote.js";
import { delInst, dupInst } from "./modelo.js";
import { removerObjeto, duplicarObjeto } from "./cenario.js";
import { removerForma, linhasPartes } from "./formas.js";

const BC_M = 0.114, bcN = v => +(+v * BC_M).toFixed(2);
const bcNome = s => /^[A-Za-zÀ-ÿ][\wÀ-ÿ]*$/.test(s) ? s : '"' + String(s).replace(/"/g, "") + '"';
/* a cena da tela em texto (elenco + um quadro com posições, giros e objetos) */
function dslDoPalco() {
  const gente = SCN.list.filter(it => it.name && it.name !== "__vazio__"), objs = SCN.objetos || [];
  const elenco = gente.map(it => "  " + bcNome(it.name) + (it.params.forma ? " forma " + (it.params.formaEspecie || it.params.forma) : "")).concat(objs.filter(o => o.animal && o.nome).map(o => "  " + bcNome(o.nome) + " animal " + o.animal.especie + (o.animal.escala && Math.abs(o.animal.escala - 1) > 0.01 ? " escala " + (+o.animal.escala).toFixed(2) : "")));
  const linhas = [];
  for (const o of objs) { if (o.animal || o.chao || o.tipo === "corda" || o.anexo || o.tipo === "anexo") continue; const nm = o.nome || (o.tipo + o.id);
    linhas.push("  objeto " + o.tipo + ' "' + String(nm).replace(/"/g, "") + '" em (' + bcN(o.x || 0) + "," + bcN(o.z || 0) + ")" + (o.giro ? " gira " + Math.round(o.giro) : "") + (o.base ? " base " + bcN(o.base) : "") + (o.modelo ? " modelo " + o.modelo : "") + (o.vagoes !== undefined ? " vagoes " + o.vagoes : "")); }
  for (const o of objs) if (o.animal && o.nome) linhas.push("  " + bcNome(o.nome) + " em (" + bcN(o.x || 0) + "," + bcN(o.z || 0) + ")" + (o.giro ? " gira " + Math.round(o.giro) : ""));
  for (const it of gente) linhas.push("  " + bcNome(it.name) + " em (" + bcN(it.params.wx || 0) + "," + bcN(it.params.wz || 0) + ")" + (it.params.wRot ? " gira " + Math.round(it.params.wRot) : ""));
  /* a pose dos anexos da forma (cauda, asas…) e a altura da forma */
  for (const it of gente) { if (!it.params.forma) continue; for (const t of linhasPartes(it)) linhas.push("  " + bcNome(it.name) + " " + t); for (const [g, v] of Object.entries(it.formaPose || {})) { const nums = Object.entries(v || {}).filter(([, x]) => typeof x === "number"); if (nums.length) linhas.push("  " + bcNome(it.name) + " anexo " + g + " " + nums.map(([kk, x]) => kk + " " + (+x.toFixed(3))).join(" ")); }
    if (it.formaAltura) linhas.push("  " + bcNome(it.name) + " forma-altura " + (+it.formaAltura.toFixed(3))); }
  for (const it of gente) { if (it.embarcadoEm && it.embarcadoEm.veiculo) linhas.push("  " + bcNome(it.name) + " embarca " + bcNome(it.embarcadoEm.veiculo) + " assento " + it.embarcadoEm.assento); else if (it.montadoEm) linhas.push("  " + bcNome(it.name) + " monta " + bcNome(it.montadoEm)); else if (it.apoioEm) { const q = objs.find(o => o.id === it.apoioEm); if (q && q.nome && /cadeira|banco|sofa|poltrona|cama|caixa|degrau|trono/.test(q.tipo) && (it.params.hipFlexL || 0) > 50) linhas.push("  " + bcNome(it.name) + " senta-em " + bcNome(q.nome)); } }
  return "elenco\n" + (elenco.length ? elenco.join("\n") : "  __ninguem__") + "\nquadro 1\n" + linhas.join("\n") + "\n";
}
/* nomes novos na linha (Capitalizados, que não são nada da cena) entram no elenco; "X animal especie …" também */
function bcNovos(linha, ctxNomes) { const out = []; const m = /^\s*(?:\d+(?:\.\d+)?s\s+)?([A-ZÀ-Ý][\wÀ-ÿ]*)\s+animal\s+(\S+)(.*)$/.exec(linha);
  if (m) return { animal: { nome: m[1], especie: m[2], resto: m[3] } };
  const w = /^\s*(?:\d+(?:\.\d+)?s\s+)?([A-ZÀ-Ý][\wÀ-ÿ]*)\b/.exec(linha); if (w && !ctxNomes.has(w[1])) out.push(w[1]); return { pessoas: out }; }
function aplicarLinhaNoPalco(linha, opts = {}) {
  linha = String(linha || "").trim(); if (!linha) return { ok: false, erros: ["Linha vazia."] };
  /* apaga / duplica (só no palco: o texto do Name descreve quadros, não edita) */
  const ap = /^(apaga|apagar|remove|remover|tira|tirar)\s+(.+)$/i.exec(linha), dp = /^(duplica|duplicar|copia|copiar)\s+("[^"]+"|[^\s(]+)(?:\s+em\s+\(\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\))?\s*$/i.exec(linha);
  if (ap || dp) { const acha = n => { n = n.replace(/"/g, "").trim(); const it = SCN.list.find(x => x.name === n); if (it) return { it }; const o = (SCN.objetos || []).find(x => x.nome === n); return o ? { o } : null; };
    if (ap) { const nomes = ap[2].split(/\s*,\s*|\s+e\s+/).filter(Boolean), feitos = [], erros = []; for (const n of nomes) { const a = acha(n); if (!a) { erros.push("“" + n + "” não está na cena."); continue; } if (a.it) { if (SCN.list.filter(x => x.name !== "__vazio__").length < 2) { erros.push("A cena precisa de pelo menos um manequim."); continue; } delInst(a.it); } else removerObjeto(a.o); feitos.push(n.replace(/"/g, "") + " saiu da cena"); }
      return feitos.length ? { ok: true, mudou: feitos, avisos: erros } : { ok: false, erros }; }
    const a = acha(dp[2]); if (!a) return { ok: false, erros: ["“" + dp[2].replace(/"/g, "") + "” não está na cena."] };
    const pos = dp[3] !== undefined ? [+dp[3] / BC_M, +dp[4] / BC_M] : null, usados = new Set(SCN.list.map(x => x.name).concat((SCN.objetos || []).map(o => o.nome))), livre = b => { b = String(b).replace(/\d+$/, "").replace(/[^A-Za-zÀ-ÿ0-9]/g, "") || "Copia"; for (let i = 2; i < 999; i++) if (!usados.has(b + i)) return b + i; return b + Date.now() % 1000; };
    if (a.it) { const c = dupInst(a.it); if (!c) return { ok: false, erros: ["Não deu para copiar (limite de manequins?)."] }; c.name = livre(a.it.name); if (pos) { c.params.wx = pos[0]; c.params.wz = pos[1]; } else c.params.wx += 1 / BC_M; return { ok: true, mudou: [c.name + " entrou na cena (cópia de " + a.it.name + ")"], avisos: [] }; }
    const c = duplicarObjeto(a.o); c.nome = livre(a.o.nome || a.o.tipo); if (pos) { c.x = pos[0]; c.z = pos[1]; } else c.x += (a.o.larg || 2) * 0.6; return { ok: true, mudou: [(c.nome || c.tipo) + " entrou na cena (cópia)"], avisos: [] }; }
  const linhaOrig = linha; let antes = JSON.stringify(sceneState()); const nomes = new Set(SCN.list.map(x => x.name).concat((SCN.objetos || []).map(o => o.nome).filter(Boolean)));
  /* linhas de lote (espalha / grupo) viram várias linhas; os nomes novos entram no elenco */
  let extraElenco = [], avisosLote = [];
  { const gm = /^\s*grupo\s+(.+?)\s+(pose|olha|olham|olhando|vira-para|gira|move|alinha)\b/i.exec(linha); if (gm) opts = Object.assign({}, opts, { _grupo: gm[1].split(/\s*,\s*|\s+e\s+/).map(x => x.replace(/"/g, "").trim()).filter(Boolean) }); }
  if (/^\s*(espalh[ae]|grupo|grupo-pose|situa[cç][aã]o)\s/i.test(linha)) { const pontos = {}; SCN.list.forEach(it => { if (it.name) pontos[it.name] = [bcN(it.params.wx || 0), bcN(it.params.wz || 0)]; }); (SCN.objetos || []).forEach(o => { if (o.nome) pontos[o.nome] = [bcN(o.x || 0), bcN(o.z || 0)]; });
    const objetos = {}; (SCN.objetos || []).forEach(o => { if (o.nome && !o.animal && !o.chao) objetos[o.nome] = o.tipo; });
    let r0; try { r0 = ltExpandir(linha, { usados: nomes, pontos, objetos }); } catch (e) { return { ok: false, erros: [e.message] }; } linha = r0.texto; extraElenco = r0.elenco; avisosLote = r0.avisos; }
  let base = dslDoPalco(), corpo = linha;
  const nv = /^\s*(camera|câmera|objeto|efeito)\b/i.test(linha) || extraElenco.length || linha.includes("\n") ? {} : bcNovos(linha, nomes);
  /* situação / grupo-pose numa cena vazia: o "Manequim 1" padrão (intocado, no centro) vira o primeiro papel em vez de ficar parado no meio */
  if (extraElenco.length && /^\s*(situa[cç][aã]o|grupo-pose)\s/i.test(linhaOrig)) { const pad = SCN.list.filter(x => /^Manequim \d+$/.test(x.name)), gente = SCN.list.filter(x => x.name !== "__vazio__");
    if (pad.length === 1 && gente.length === 1 && !(pad[0].params.wx) && !(pad[0].params.wz) && !linhaOrig.includes(pad[0].name)) { const novo = extraElenco.shift(); pad[0].name = novo.replace(/"/g, ""); nomes.add(pad[0].name); base = dslDoPalco(); antes = JSON.stringify(sceneState()); } }
  if (extraElenco.length) base = base.replace("elenco\n", "elenco\n" + extraElenco.map(n => "  " + n).join("\n") + "\n").replace("  __ninguem__\n", "");
  if (nv.animal) { const r0 = nv.animal.resto.trim(), i = r0.search(/\b(em|pose|gira|vira-para)\b/), opc = i < 0 ? r0 : r0.slice(0, i).trim(), resto = i < 0 ? "" : r0.slice(i); base = base.replace("elenco\n", "elenco\n  " + nv.animal.nome + " animal " + nv.animal.especie + (opc ? " " + opc : "") + "\n"); corpo = nv.animal.nome + " " + (resto || "em (0,2)"); }
  /* a primeira pessoa nova ocupa o "Manequim 1" padrão (intocado, no centro) em vez de ficar outro boneco em cima */
  if ((nv.pessoas || []).length || nv.animal) { const pad = SCN.list.filter(x => /^Manequim \d+$/.test(x.name)); if ((nv.pessoas || []).length && pad.length === 1 && SCN.list.filter(x => x.name !== "__vazio__").length === 1 && !(pad[0].params.wx) && !(pad[0].params.wz)) { pad[0].name = nv.pessoas[0]; nomes.add(nv.pessoas[0]); base = dslDoPalco(); nv.pessoas = []; antes = JSON.stringify(sceneState()); } }
  for (const n of nv.pessoas || []) base = base.replace("elenco\n", "elenco\n  " + n + "\n");
  base = base.replace("  __ninguem__\n", nv.animal || (nv.pessoas || []).length ? "" : "  __ninguem__\n");
  const camSit = /^\s*camera preset sit\./im.test(linha), camLinha = /^\s*(camera|câmera)\b/i.test(linha) && !camSit, comLinha = camLinha ? base.replace("\nquadro 1\n", "\nquadro 1 " + linha.trim() + "\n") : base + "  " + corpo.replace(/\n/g, "\n  ") + "\n";
  let rA, rB; try { rA = compilarName(base, { semCache: true, salvar: false }); rB = compilarName(comLinha, { semCache: true, salvar: false }); }
  finally { loadScene(JSON.parse(antes)); }
  if (!rB.ok) return { ok: false, erros: rB.erros.map(e => e.erro), avisos: rB.avisos };
  const A = rA.ok ? rA.quadros[0].estado : { list: [], objetos: [] }, B = rB.quadros[0].estado, mudou = [];
  const igual = (a, b) => JSON.stringify(a) === JSON.stringify(b), palavras = new Set(linha.replace(/[^\wÀ-ÿ\s-]/g, " ").split(/\s+/)), citado = n => palavras.has(n) || (n && n.includes(" ") && linha.includes(n));
  /* pessoas: o que a linha mudou */
  for (const pb of B.list) { if (!pb.name || pb.name === "__vazio__" || pb.name === "__ninguem__") continue; const pa = A.list.find(x => x.name === pb.name), live = SCN.list.find(x => x.name === pb.name);
    if (!live) { const novo = JSON.parse(JSON.stringify(sceneState())); novo.list.push(pb); loadScene(novo); mudou.push(pb.name + " entrou na cena"); continue; }
    if (!pa || !citado(pb.name)) continue; const pose = /\b(pose|senta|sentado|sentada|ajoelha|deita|agacha|anima|golpeia|acerta|ataca|dispara|monta|embarca|rema|segura|esgrima|sobre-\w+)\b/.test(linha) && Object.keys(pb.params).some(k => POSEKEYS.has(k) && pb.params[k] !== pa.params[k]);
    if (pose) { live.poseNome = pb.poseNome || live.poseNome || null; if (pb.exprNome) live.exprNome = pb.exprNome; }
    let mexeu = pose; for (const k of Object.keys(pb.params)) { if (pose && POSEKEYS.has(k)) live.params[k] = pb.params[k]; else if (!igual(pb.params[k], pa.params[k])) { live.params[k] = pb.params[k]; mexeu = true; } }
    if (Number.isInteger(pb.apoioEm) && B.objetos && B.objetos[pb.apoioEm] && !igual(pb.apoioEm, pa.apoioEm)) { const nm = B.objetos[pb.apoioEm].nome, q = (SCN.objetos || []).find(o => o.nome === nm); if (q) { live.apoioEm = q.id; mexeu = true; } }
    for (const k of ["embarcadoEm", "montadoEm", "oculto", "papel", "formaPose", "formaAltura", "formaAntes"]) if (!igual(pb[k], pa[k]) && pb[k] !== undefined) { live[k] = pb[k]; mexeu = true; }
    /* forma de corpo trocada ou tirada: a pose dos anexos e o que desfazer vêm juntos */
    if ((pb.params.forma || null) !== (pa.params.forma || null)) { if (!pb.params.forma) { removerForma(live); } else { live.formaPose = JSON.parse(JSON.stringify(pb.formaPose || {})); live.formaAltura = pb.formaAltura || 0; if (pb.formaAntes) live.formaAntes = JSON.parse(JSON.stringify(pb.formaAntes)); } mexeu = true; }
    if (mexeu) mudou.push(pb.name + (pose ? ": pose" : ": posição")); }
  /* objetos e animais: novos entram; os que a linha mexeu mudam */
  const chave = o => o.nome || o.tipo;
  for (const ob of B.objetos || []) { if (ob.chao || ob.anexo || ob.tipo === "anexo") continue; /* partes de forma: refeitas pela forma da pessoa */ const oa = (A.objetos || []).find(x => chave(x) === chave(ob) && x.tipo === ob.tipo), live = (SCN.objetos || []).find(x => chave(x) === chave(ob) && x.tipo === ob.tipo);
    if (!oa || !live || (!citado(ob.nome) && oa)) { if (!live) { const novo = JSON.parse(JSON.stringify(sceneState())); novo.objetos = (novo.objetos || []).concat([ob]); loadScene(novo); mudou.push((ob.nome || ob.tipo) + " entrou na cena"); } continue; }
    let algum = false; for (const k of Object.keys(ob)) { if (k === "id") continue; if (!igual(ob[k], oa[k])) { live[k] = JSON.parse(JSON.stringify(ob[k])); algum = true; } } if (algum) mudou.push((ob.nome || ob.tipo) + " mudou"); }
  /* efeitos: os que a linha criou */
  const efA = (A.efeitos || []).length, efB = B.efeitos || []; if (efB.length > efA) { const novo = JSON.parse(JSON.stringify(sceneState())); const remap = a => { if (a && a.indice && Number.isInteger(a.alvo) && B.list[a.alvo]) { const j = novo.list.findIndex(x => x.name === B.list[a.alvo].name); if (j >= 0) a.alvo = j; } return a; };
    const novos = JSON.parse(JSON.stringify(efB.slice(efA))).map(e => { remap(e.ancora); if (e.direcao && e.direcao.alvo && typeof e.direcao.alvo === "object") remap(e.direcao.alvo); return e; }); novo.efeitos = (novo.efeitos || []).concat(novos); loadScene(novo); mudou.push((efB.length - efA) + " efeito(s)"); }
  /* câmera: só quando a linha é de câmera */
  if ((camLinha || camSit) && B.camera) { Object.assign(P, B.camera); mudou.push("câmera"); }
  /* grupo: quem foi citado e não mudou (sentado, embarcado…) */
  const naoMudou = (opts._grupo || []).filter(n => !mudou.some(m => m.startsWith(n + ":") || m.startsWith(n + " "))); if (naoMudou.length) avisosLote.push("grupo: " + naoMudou.join(", ") + " não mudou (sentado, embarcado ou montado? solte antes com outra pose).");
  return { ok: true, mudou, linhas: linha.split("\n").length, avisos: avisosLote.concat((rB.avisos || []).filter(a => !(rA.avisos || []).includes(a) && !/olha para a borda mais perto|pouco espaço na frente/.test(a))) };
}
/* palavras para o autocompletar da barra (verbos e opções mais usados) */
const BC_SUGESTOES = ["acrescenta asas membrana", "acrescenta cabeca touro", "acrescenta cauda raposa", "acrescenta bracos foice", "acrescenta pernas uma", "acrescenta baixo tentaculos", "tira-parte asas", "espalha 6 pessoas em area (0,0) (5,4) pose aleatoria", "situacao", "cruza perna-dir sobre perna-esq", "cruza pernas indio", "mao-dir no queixo", "maos na cintura", "naturaliza bracos", "deita-em", "toca", "usa", "efeitos", "grupo-pose", "grupo", "alinha fila em", "aleatoria-de", "pose", "em (x,z)", "gira", "vira-para", "olha", "senta-em", "embarca", "monta", "sobre-cabeca", "sobre-costas", "segura", "golpeia", "dispara", "anima", "anda-ate", "expressao", "gesto",
  "objeto carro", "objeto onibus", "objeto aviao", "objeto helicoptero", "objeto lancha", "objeto trem", "objeto porta", "objeto portaoTita", "objeto castelo", "objeto casteloMagico", "objeto floresta",
  "efeito feixe de", "efeito explosao em", "efeito aura em", "efeito raio_cadeia de", "efeito rugido em", "efeito pisada_gigante em", "efeito teia em", "efeito rasgo_dimensional em", "camera (x,y,z) olhando (x,y,z)", "animal cavalo", "animal dragao monstro"];
export { dslDoPalco, aplicarLinhaNoPalco, BC_SUGESTOES };
