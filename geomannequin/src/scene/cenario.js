/* GeoMannequin — cenário e posicionamento por código (sem depender da página; o MCP usa este arquivo):
   objetos (banco, cadeira, caixa, degrau, mesa, parede), sentar/subir/encostar, orientar o corpo por eixo,
   deitar ao longo de um eixo, olhar para algo, mão/pé em um ponto, apontar. Eixos do mundo: x (lado), y (altura),
   z (profundidade; a câmera padrão olha de +z). 1 R ≈ 11,4 cm. */
import { SCN, novoIdObjeto, P, setP, nextHue, setCorObjeto, atualizarApoios, hex2rgb, mixHex } from "./modelo.js";
import { doBodyPose, guardArms, POSE0 } from "./poses.js";
import { pMundo } from "./colisoes.js";
import { capsulas, VC_CARROS, COMPOSTOS, SINONIMOS_COMPOSTOS, TIPOS_OBJETO, objetoPadrao, ehCilindro, D, applyA, chainSetup, clamp, comp, doMundo, ikArm, ikLeg, legPose, mT, mv, paraMundo, restGround, shape, armJoint, armDims, aplicarGesto } from "../engine/index.js";

const chaoY = () => restGround(SCN.list[0].params);
/* roda uma função de pose com este manequim como ativo (as poses usam P) */
function comP(it, fn) { const prev = P; setP(it.params); try { return fn(); } finally { setP(prev); } }

/* ===== objetos ===== */
const semAcento = t => String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
/* nomes aceitos (com sinônimos) → tipo */
const SINONIMOS_OBJ = { "mesa redonda": "mesaRedonda", mesaredonda: "mesaRedonda", redonda: "mesaRedonda", cubo: "cubo", caixa: "caixa", bloco: "cubo", cama: "cama", cilindro: "cilindro", tubo: "cilindro",
  copo: "copo", xicara: "copo", caneca: "copo", garrafa: "copo", coluna: "coluna", pilar: "coluna", poste: "coluna", barril: "barril", tambor: "barril", balde: "barril", banqueta: "banco" };
function tipoObjeto(tipo) {
  const t = semAcento(tipo); if (TIPOS_OBJETO[t]) return t;
  if (SINONIMOS_OBJ[t]) return SINONIMOS_OBJ[t];
  if (SINONIMOS_COMPOSTOS[t] && TIPOS_OBJETO[SINONIMOS_COMPOSTOS[t]]) return SINONIMOS_COMPOSTOS[t];
  const k = Object.keys(TIPOS_OBJETO).find(k => k.toLowerCase() === t.replace(/\s+/g, "")); if (k) return k;
  throw new Error("Objeto desconhecido: “" + tipo + "”. Opções: " + Object.values(TIPOS_OBJETO).map(x => x.nome).join(", ") + ".");
}
/* tem tampo para apoiar coisas em cima? */
const APOIAVEL = new Set(["banco", "cadeira", "caixa", "cubo", "degrau", "mesa", "cama", "cilindro", "barril", "mesaRedonda", "coluna"]);
/* objetos que estão (direta ou indiretamente) em cima de q */
function emCimaDe(q) { const out = []; const rec = id => SCN.objetos.forEach(o => { if (o.sobre === id && !out.includes(o)) { out.push(o); rec(o.id); } }); rec(q.id); return out; }
/* o objeto de tampo mais alto sob o ponto (x, z) — o candidato a apoio quando se solta um objeto em cima de outro */
function apoioSob(q, x, z) {
  atualizarApoios(); const fora = new Set([q, ...emCimaDe(q)]); let best = null, hb = -1e9;
  for (const o of SCN.objetos) {
    if (fora.has(o) || !APOIAVEL.has(o.tipo)) continue;
    const r = -(o.giro || 0) * D, dx = x - o.x, dz = z - o.z, lx = dx * Math.cos(r) + dz * Math.sin(r), lz = -dx * Math.sin(r) + dz * Math.cos(r);
    const dentro = ehCilindro(o) ? Math.hypot(dx, dz) <= o.raio : Math.abs(lx) <= o.larg / 2 && Math.abs(lz) <= o.prof / 2;
    const h = (o.base || 0) + o.alt; if (dentro && h > hb) { hb = h; best = o; }
  }
  return best;
}
function adicionarObjeto(tipo, o) {
  if (SCN.objetos.length >= 300) throw new Error("Limite de 300 objetos na cena.");
  const q = objetoPadrao(tipoObjeto(tipo), {}); q.id = novoIdObjeto();
  SCN.objetos.push(q); q.hue = nextHue(q);
  { const T = COMPOSTOS[q.tipo]; if (T && T.corPadrao && !(o && o.cor)) try { setCorObjeto(q, T.corPadrao); } catch (e) { } }
  try { editarObjeto(q, o || {}); } catch (e) { SCN.objetos.splice(SCN.objetos.indexOf(q), 1); throw e; }
  /* em cima de outro e sem posição dada: no centro do de baixo */
  if (q.sobre && o && o.x === undefined && o.z === undefined) { const s = SCN.objetos.find(x => x.id === q.sobre); if (s) { q.x = s.x; q.z = s.z; } }
  atualizarApoios(); return q;
}
function editarObjeto(q, o) {
  if(q.gripV3&&Object.keys(o||{}).some(k=>["x","z","giro","larg","prof","alt","encosto","cabeceira","raio","largura","profundidade","altura","diametro","sobre"].includes(k)))
    throw Error("Objeto preso à mão: mova o braço, ou solte antes de editar o objeto diretamente.");
  if(o&&(o.giro!==undefined)&&q.rot3)delete q.rot3;
  const n = (v, mn, mx) => typeof v === "number" && isFinite(v) ? clamp(v, mn, mx) : undefined, cil = ehCilindro(q);
  const sin = { larg: "largura", prof: "profundidade", alt: "altura", raio: "diametro" };
  const ox = q.x, oz = q.z;
  [["x", -6000, 6000], ["z", -6000, 6000], ["giro", -180, 180], ["larg", 0.05, 6000], ["prof", 0.05, 6000], ["alt", 0.05, 3000], ["encosto", 0.5, 12], ["cabeceira", 0.5, 12], ["raio", 0.1, 20]].forEach(([k, a, b]) => {
    let v0 = o[k] !== undefined ? o[k] : o[sin[k]]; if (k === "raio" && o.raio === undefined && typeof o.diametro === "number") v0 = o.diametro / 2;
    const v = n(v0, a, b); if (v !== undefined) q[k] = Math.round(v * 1000) / 1000;
  });
  if (cil) { if (o.raio === undefined && o.diametro === undefined && (o.larg !== undefined || o.largura !== undefined || o.prof !== undefined || o.profundidade !== undefined)) q.raio = Math.max(0.1, Math.max(q.larg, q.prof) / 2); q.larg = q.prof = 2 * q.raio; }
  else if (q.raio !== undefined) delete q.raio;
  if (typeof o.nome === "string") q.nome = o.nome.slice(0, 24);
  if (Array.isArray(o.caminhoAbs) && o.caminhoAbs.length >= 2 && q.tipo === "trilho") { const p0 = o.caminhoAbs[0]; q.x = p0[0]; q.z = p0[1]; q.giro = 0; q.caminho = o.caminhoAbs.map(p => [p[0] - p0[0], p[1] - p0[1]]); }
  if (typeof o.noTrilho === "string") { q.noTrilho = o.noTrilho.slice(0, 24); if (Number.isFinite(o.trilhoS)) q.trilhoS = o.trilhoS; }
  if (Number.isFinite(o.aberto)) q.aberto = Math.max(0, Math.min(1, o.aberto)); if (o.paraDentro) q.paraDentro = true;
  if (Number.isFinite(o.vagoes)) q.vagoes = Math.max(0, Math.min(6, Math.round(o.vagoes)));
  if (typeof o.modelo === "string" && o.modelo) { q.modelo = o.modelo.slice(0, 20); const Mc = q.tipo === "carro" && VC_CARROS[q.modelo], cm = !Mc && COMPOSTOS[q.tipo] && COMPOSTOS[q.tipo].corModelo ? COMPOSTOS[q.tipo].corModelo(q.modelo) : null; if (Mc && Mc.cor && o.cor === undefined) try { setCorObjeto(q, Mc.cor); } catch (e) { } if (cm && o.cor === undefined) { const A = hex2rgb(cm), l = (0.3 * A[0] + 0.59 * A[1] + 0.11 * A[2]) / 255; q.col = { fill: cm.toLowerCase(), ink: mixHex(cm, l > 0.5 ? "#000000" : "#ffffff", 0.72).toLowerCase() }; } /* cor do modelo: vários objetos podem ter a mesma (sem a checagem de cor repetida) */ /* modelo com cor (vermelho-quebrado…) pinta o objeto */ }
  if (o.cor !== undefined) { if (o.cor === null || o.cor === "auto") { q.col = null; q.hue = nextHue(q); } else setCorObjeto(q, String(o.cor), o.contorno); }
  if (o.sobre !== undefined) {
    if (o.sobre === null || o.sobre === false || o.sobre === "chao" || o.sobre === "chão") q.sobre = null;
    else { const s = o.sobre === "auto" ? apoioSob(q, q.x, q.z) : acharObjeto(o.sobre);
      if (!s && o.sobre !== "auto") throw new Error("Objeto de apoio não encontrado: “" + o.sobre + "”.");
      if (s && (s === q || emCimaDe(q).includes(s))) throw new Error("Um objeto não pode ficar em cima de si mesmo.");
      q.sobre = s ? s.id : null; }
  }
  /* quem está em cima vai junto */
  if (q.x !== ox || q.z !== oz) emCimaDe(q).forEach(c => { c.x = Math.round((c.x + q.x - ox) * 1000) / 1000; c.z = Math.round((c.z + q.z - oz) * 1000) / 1000; });
  atualizarApoios();
  return q;
}
function removerObjeto(q) {
  const i = SCN.objetos.indexOf(q); if (i < 0) return;
  SCN.objetos.splice(i, 1); SCN.list.forEach(it => { if (it.apoioEm === q.id) it.apoioEm = null; });
  if (q.anexo || q.tipo === "anexo") return; /* parte de forma de corpo: ninguém depende dela (e atualizar a refaria) */
  /* o que estava em cima cai para o apoio de baixo (ou para o chão) */
  SCN.objetos.forEach(o => { if (o.sobre === q.id) o.sobre = q.sobre || null; });
  atualizarApoios();
}
function duplicarObjeto(q) {
  const o = Object.assign({}, q); delete o.id; delete o.hue; delete o.col; delete o.base;
  delete o.grip;delete o.gripV3;delete o.sobreRel;
  const c = adicionarObjeto(q.tipo, Object.assign(o, { x: q.x + Math.max(2, q.larg + 1), nome: q.nome ? (q.nome + " (cópia)").slice(0, 24) : undefined, sobre: undefined }));
  c.sobre = q.sobre;
  if(Array.isArray(q.rot3)&&q.rot3.length===9)c.rot3=q.rot3.slice();
  if(q.emAr){c.base=q.base;c.emAr=true;c.sobre=null}
  if(Array.isArray(q.sitesExtras))c.sitesExtras=q.sitesExtras.map(s=>({
    ...s,local:s.local.slice(),normal:(s.normal||[0,0,1]).slice()
  }));
  atualizarApoios(); return c;
}
function acharObjeto(ref) {
  if (ref && typeof ref === "object" && ref.id) return SCN.objetos.find(o => o.id === ref.id) || null;
  if (typeof ref === "number") return SCN.objetos.find(o => o.id === ref) || SCN.objetos[ref] || null;
  const s = semAcento(ref); let t = null; try { t = tipoObjeto(ref); } catch (e) { }
  /* nome repetido (um objeto do quadro com o mesmo nome de um do lugar): vale o mais novo */
  return SCN.objetos.findLast(o => semAcento(o.nome) === s) || SCN.objetos.find(o => o.tipo === t) || null;
}

/* ===== orientação ===== */
/* ângulo no chão (graus) de um vetor do mundo: 0 = +z, 90 = +x */
const angXZ = v => Math.atan2(v[0], v[2]) / D;
const DIRS = { "+x": [1, 0, 0], "x": [1, 0, 0], "-x": [-1, 0, 0], "+z": [0, 0, 1], "z": [0, 0, 1], "-z": [0, 0, -1], "+y": [0, 1, 0], "y": [0, 1, 0], "-y": [0, -1, 0],
  "direita": [1, 0, 0], "esquerda": [-1, 0, 0], "frente": [0, 0, 1], "trás": [0, 0, -1], "tras": [0, 0, -1], "fundo": [0, 0, -1], "cima": [0, 1, 0], "baixo": [0, -1, 0] };
/* direção no mundo a partir de: "+x", "câmera", graus, [x, y, z], {x, z}, nome de outro manequim */
function direcaoMundo(it, alvo) {
  if (typeof alvo === "number") return [Math.sin(alvo * D), 0, Math.cos(alvo * D)];
  if (Array.isArray(alvo)) { const p = pMundo(it); return [alvo[0] - p.wx, (alvo[1] ?? 0) - 0, alvo[2] - p.wz]; }
  if (alvo && typeof alvo === "object" && "x" in alvo) { const p = pMundo(it); return [alvo.x - p.wx, 0, (alvo.z || 0) - p.wz]; }
  const s = String(alvo || "").toLowerCase().trim().replace(/^eixo\s*/, "").replace("câmera", "camera").replace("camara", "camera");
  if (s === "camera") { const yaw = P.yaw * D; return [Math.sin(yaw), 0, Math.cos(yaw)]; }
  if (DIRS[s]) return DIRS[s];
  const o = SCN.list.find(x => x.name.toLowerCase() === s) || acharObjeto(s);
  if (o) { const a = o.params ? o.params : o, p = pMundo(it); return [a.wx !== undefined ? a.wx - p.wx : a.x - p.wx, 0, a.wz !== undefined ? a.wz - p.wz : a.z - p.wz]; }
  throw new Error("Direção desconhecida: “" + alvo + "”. Use +x, -x, +z, -z, câmera, graus ou o nome de um manequim/objeto.");
}
/* vira o corpo (frente do peito) para a direção, só girando no chão */
function orientar(it, alvo) {
  const d = direcaoMundo(it, alvo); if (Math.hypot(d[0], d[2]) < 1e-6) throw new Error("Para orientar no chão use uma direção horizontal (x ou z).");
  const ch = chainSetup(it.params, shape(it.params)), f = mv(ch.A2.M, [0, 0, 1]);
  const fv = Math.hypot(f[0], f[2]) > 0.2 ? angXZ(f) : angXZ(mv(ch.A2.M, [0, 1, 0]).map(x => -x));
  it.params.wRot = ((angXZ(d) - fv + 540) % 360) - 180;
}
/* deita o manequim (costas, bruços, lado) com a cabeça apontando para o eixo pedido */
function deitar(it, tipo, eixo) {
  const t = String(tipo || "costas").toLowerCase();
  const pose = /bru/.test(t) ? "deBrucos" : /lado|direit|esquerd/.test(t) ? "deitadoLado" : "deitadoCostas";
  comP(it, () => doBodyPose(pose, { lado: /direit/.test(t) ? "dir" : "esq" }));
  if (eixo !== undefined) {
    const d = direcaoMundo(it, eixo), ch = chainSetup(it.params, shape(it.params)), cab = applyA(ch.A3, [0, 0, 0]), pe = applyA(ch.Pel, [0, ch.F.yHip, 0]), v = [cab[0] - pe[0], 0, cab[2] - pe[2]];
    it.params.wRot = ((angXZ(d) - angXZ(v) + 540) % 360) - 180;
  }
}
/* olhar: "baixo", "cima", "esquerda", "direita", "frente", "câmera", ponto [x,y,z] ou outro manequim */
function olharPara(it, alvo) {
  const Q = it.params, s = String(alvo === undefined ? "frente" : alvo).toLowerCase();
  const simples = { baixo: [0, 38, 18], cima: [0, -45, -15], frente: [0, 0, 0], esquerda: [65, 0, 0], direita: [-65, 0, 0] };
  if (typeof alvo === "string" && simples[s]) { const [y, pt, nf] = simples[s]; Object.assign(Q, { headYaw: y, headPitch: pt, neckFlex: nf }); return; }
  /* ponto no mundo: direção da cabeça até ele, no sistema do tórax */
  let W;
  if (Array.isArray(alvo)) W = alvo;
  else if (s === "camera" || s === "câmera") { const yaw = P.yaw * D, pit = P.pitch * D, d = Math.max(3, P.camDist || 30); W = [P.tx + Math.sin(yaw) * Math.cos(pit) * d, P.ty - Math.sin(pit) * d, P.tz + Math.cos(yaw) * Math.cos(pit) * d]; }
  else { const o = SCN.list.find(x => x.name.toLowerCase() === s); if (!o) { W = olharObjeto(s); if (!W) throw new Error("Não sei para onde olhar: “" + alvo + "”."); } else { const po = pMundo(o), ch = chainSetup(o.params, shape(o.params)); W = paraMundo(po)(applyA(ch.A3, [0, 0, 0])); } }
  const pw = pMundo(it), ch = chainSetup(Q, shape(Q)), cab = applyA(ch.A3, [0, 0, 0]), alvoC = doMundo(pw)(W);
  const dl = mv(mT(ch.A2.M), [alvoC[0] - cab[0], alvoC[1] - cab[1], alvoC[2] - cab[2]]);
  let yaw = Math.atan2(dl[0], dl[2]) / D, pit = -Math.atan2(dl[1], Math.hypot(dl[0], dl[2])) / D;
  /* além do pescoço (±80°), o tronco gira junto */
  const tw = clamp(yaw - clamp(yaw, -75, 75), -40, 40);
  Object.assign(Q, { headYaw: clamp(yaw - tw, -80, 80), headPitch: clamp(pit * 0.7, -60, 50), neckFlex: clamp(pit * 0.3, -40, 40), spineTwist: clamp((Q.spineTwist || 0) + tw, -45, 45) });
}
/* alvo do olhar que não é pessoa: um animal ou objeto pelo nome (a cabeça do animal fica perto do alto, na frente) */
function olharObjeto(s) { const o = (SCN.objetos || []).find(x => String(x.nome || "").toLowerCase() === s) || (SCN.objetos || []).find(x => String(x.tipo || "").toLowerCase() === s); if (!o) return null;
  const g0 = restGround(SCN.list[0].params), r = (o.giro || 0) * D, fr = o.animal ? (o.larg || 0) * 0.35 : 0; return [o.x + Math.sin(r) * fr, g0 + (o.base || 0) + (o.alt || 1) * (o.animal ? 0.85 : 0.6), o.z + Math.cos(r) * fr]; }
/* ===== olhar natural: olhos → cabeça → tronco → corpo (como uma pessoa vira para ver alguém) ===== */
function alvoDoOlhar(alvo) {
  const s = String(alvo).toLowerCase();
  if (Array.isArray(alvo)) return alvo.length === 2 ? [alvo[0], 13, alvo[1]] : alvo;
  if (s === "camera" || s === "câmera") { const yaw = P.yaw * D, pit = P.pitch * D, d = Math.max(3, P.camDist || 30); return [P.tx + Math.sin(yaw) * Math.cos(pit) * d, P.ty - Math.sin(pit) * d, P.tz + Math.cos(yaw) * Math.cos(pit) * d]; }
  const o = SCN.list.find(x => x.name.toLowerCase() === s); if (!o) { const W = olharObjeto(s); if (W) return W; throw new Error("Não sei para onde olhar: “" + alvo + "”."); }
  const po = pMundo(o), ch = chainSetup(o.params, shape(o.params)); return paraMundo(po)(applyA(ch.A3, [0, 0, 0]));
}
/* ângulo (graus) do alvo visto pela cabeça: yaw + = para a esquerda do manequim, pit + = para baixo */
function anguloNaCabeca(it, W) {
  const Q = it.params, pw = pMundo(it), ch = chainSetup(Q, shape(Q)), cab = applyA(ch.A3, [0, 0, 0]), al = doMundo(pw)(W), dl = mv(mT(ch.A3.M), [al[0] - cab[0], al[1] - cab[1], al[2] - cab[2]]);
  return { yaw: Math.atan2(dl[0], dl[2]) / D, pit: -Math.atan2(dl[1], Math.hypot(dl[0], dl[2])) / D };
}
/* modo: "natural" (padrão: o corpo vira se precisar), "so-cabeca", "so-olhos", "corpo" (vira o corpo todo para o alvo) */
function olharNatural(it, alvo, o = {}) {
  const Q = it.params, modo = String(o.modo || "natural").toLowerCase().replace(/ó/g, "o"), W = alvoDoOlhar(alvo);
  const dx = W[0] - (Q.wx || 0), dz = W[2] - (Q.wz || 0), angAlvo = Math.atan2(dx, dz) / D, rel = ((angAlvo - (Q.wRot || 0)) % 360 + 540) % 360 - 180;
  let virou = 0;
  if (modo === "corpo") { virou = rel; Q.wRot = Math.round(angAlvo); }
  else if (modo === "natural" && Math.abs(rel) > (o.limite ?? 60) && Math.hypot(dx, dz) > 0.5) { virou = rel - Math.sign(rel) * 35; Q.wRot = Math.round(((Q.wRot || 0) + virou + 540) % 360 - 180); }
  if (modo !== "so-olhos") olharPara(it, W);
  /* olhos fecham o que falta (±35° para os lados, ±25° em cima/embaixo) */
  const r = anguloNaCabeca(it, W); Q.eyeYaw = clamp(r.yaw / 35, -1, 1); Q.eyePitch = clamp(-r.pit / 25, -1, 1);
  const erroYaw = Math.max(0, Math.abs(r.yaw) - 35), erroPit = Math.max(0, Math.abs(r.pit) - 25), erro = Math.hypot(erroYaw, erroPit);
  it.olharAlvo = typeof alvo === "string" ? alvo : null;
  return { alcancou: erro < 10, erro: Math.round(erro), vertical: erroPit > erroYaw ? (r.pit > 0 ? "cima" : "baixo") : null, virouCorpo: Math.round(virou), cabeca: Math.round(Q.headYaw || 0), olhos: +(Q.eyeYaw || 0).toFixed(2) };
}
/* mão (lado 1 = esquerda, −1 = direita) num ponto do mundo [x, y, z] */
function maoEm(it, lado, W, nat) {
  const Q = it.params, S = shape(Q), pw = pMundo(it), alvo = doMundo(pw)(W), r = ikArm(Q, S, lado, alvo, null, nat), L_ = lado > 0 ? "L" : "R";
  Object.assign(Q, { ["armAbd" + L_]: r.abd, ["armFlex" + L_]: r.flex, ["armRot" + L_]: r.rot, ["elbow" + L_]: r.elbow });
  return r.err;
}
function peEm(it, lado, W) {
  const Q = it.params, S = shape(Q), pw = pMundo(it), alvo = doMundo(pw)(W), r = ikLeg(Q, S, lado, alvo), L_ = lado > 0 ? "L" : "R";
  Object.assign(Q, { ["hipFlex" + L_]: r.hipFlex, ["hipAbd" + L_]: r.hipAbd, ["hipRot" + L_]: r.hipRot, ["kneeFlex" + L_]: r.knee });
}
/* aponta o braço esticado para um alvo (mundo) ou direção */
function apontarPara(it, alvo, lado) {
  lado = lado || -1;
  const Q = it.params, pw = pMundo(it), ch = chainSetup(Q, shape(Q)), G = paraMundo(pw)(applyA(ch.A2, armJoint(Q, ch.F, lado)));
  let d;
  if (Array.isArray(alvo)) d = [alvo[0] - G[0], alvo[1] - G[1], alvo[2] - G[2]];
  else { d = direcaoMundo(it, alvo); if (typeof alvo === "string" && SCN.list.some(x => x.name.toLowerCase() === String(alvo).toLowerCase())) d[1] = -2; }
  const L = Math.hypot(...d) || 1, A = armDims(Q), alc = (A.L1 + A.L2) * 0.98;
  maoEm(it, lado, [G[0] + d[0] / L * alc, G[1] + d[1] / L * alc, G[2] + d[2] / L * alc]);
  aplicarGesto(Q, lado, "apontar"); Q["pron" + (lado > 0 ? "L" : "R")] = 70;
}

/* ===== apoio em objetos ===== */
/* ponto dos ísquios (onde se senta) no mundo */
function isquios(it) {
  const Q = it.params, ch = chainSetup(Q, shape(Q)), F = ch.F, M = paraMundo(pMundo(it));
  const a = M(applyA(ch.Pel, [0.4, F.yHip - 0.55, -0.7])), b = M(applyA(ch.Pel, [-0.4, F.yHip - 0.55, -0.7]));
  return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 0.5, (a[2] + b[2]) / 2];
}
/* senta no objeto (ou cria um banco do tamanho certo, se nenhum for dado) */
function sentar(it, ref, poseSentada) {
  /* pose sentada própria (ex.: brindando sentado): usa ela se dobra quadril e joelho; senão a "sentado" padrão */
  let pz = "sentado"; if (poseSentada && poseSentada !== "sentado") { try { const v = {}; comP(it, () => { doBodyPose(poseSentada); Object.assign(v, it.params); }); if ((v.hipFlexL + v.hipFlexR) / 2 > 60 && (v.kneeFlexL + v.kneeFlexR) / 2 > 45) pz = poseSentada; } catch (e) { pz = "sentado"; } }
  comP(it, () => doBodyPose(pz));
  let q = ref === undefined || ref === null ? null : acharObjeto(ref);
  if (ref !== undefined && ref !== null && !q) throw new Error("Objeto não encontrado: “" + ref + "”.");
  const g0 = chaoY(), T = q ? (TIPOS_OBJETO[q.tipo] || {}) : {};
  /* onde sentar: com encosto (cadeira, poltrona, sofá) = no fundo do assento, costas no encosto;
     comprido (cama, banco longo) = na beira do lado comprido, virado para fora; o resto = no meio, um pouco à frente */
  let giroP = q ? (q.giro || 0) : 0, off = [0, 0];
  const AS = q && COMPOSTOS[q.tipo] && COMPOSTOS[q.tipo].assento ? COMPOSTOS[q.tipo].assento(q) : null;
  if (q) { const comprido = q.prof > 9 && q.prof > q.larg * 1.5, largo = q.larg > 9 && q.larg > q.prof * 1.5;
    if (AS && AS.z !== undefined) off = [0, AS.z];
    else if (AS && AS.lugares > 1 && AS.encosto) { /* vários lugares: o mais perto de onde a pessoa já está */ const r0 = -(q.giro || 0) * D, is = isquios(it), dx = is[0] - q.x, dz = is[2] - q.z, lx = dx * Math.cos(r0) + dz * Math.sin(r0), w = (q.larg - 2.8) / AS.lugares;
      const k = Math.max(0, Math.min(AS.lugares - 1, Math.floor((lx + (q.larg - 2.8) / 2) / w))); off = [-(q.larg - 2.8) / 2 + w * (k + 0.5), q.prof > 6 ? q.prof / 2 - 3.4 : -q.prof / 2 + 2.25]; it.params.bodyPitch = -7; it.params.spineFlex = 2; }
    else if (T.encosto || (AS && AS.encosto) || /poltrona|sofa|trono/.test(q.tipo)) { off = [0, AS && q.prof > 6 ? q.prof / 2 - 3.4 : -q.prof / 2 + 1.35]; /* estofado fundo: os joelhos passam da beirada e as canelas ficam à frente do assento */ it.params.bodyPitch = -7 - (AS && AS.reclina || 0); it.params.spineFlex = 2; }
    else if (comprido) { giroP += 90; off = [q.larg / 2 - 1.6, 0]; }
    else if (largo) off = [0, q.prof / 2 - 1.6];
    else off = [0, q.prof * 0.08]; }
  if (q) {
    it.params.wRot = giroP;
    /* ajusta os joelhos para o assento ficar na altura dos ísquios (pés no chão) */
    const alvo = g0 + (q.base || 0) + (AS ? AS.y : q.alt); let best = null;
    for (let k = 40; k <= 135; k += 3) {
      Object.assign(it.params, { kneeFlexL: k, kneeFlexR: k - 3, ankleFlexL: clamp(90 - k, -20, 40), ankleFlexR: clamp(93 - k, -20, 40) });
      const e = Math.abs(isquios(it)[1] - alvo); if (!best || e < best.e) best = { e, k };
    }
    Object.assign(it.params, { kneeFlexL: best.k, kneeFlexR: best.k - 3, ankleFlexL: clamp(90 - best.k, -20, 40), ankleFlexR: clamp(93 - best.k, -20, 40) });
    comP(it, () => guardArms());
    if (best.e > 0.12) it.params.bodyLift = (it.params.bodyLift || 0) + (alvo - isquios(it)[1]);
  } else {
    q = adicionarObjeto("banco", { x: it.params.wx, z: it.params.wz, giro: it.params.wRot });
    q.alt = clamp(isquios(it)[1] - g0, 1.5, 8);
  }
  /* ísquios no ponto do assento */
  const r = (q.giro || 0) * D, alvoXZ = [q.x + off[0] * Math.cos(r) + off[1] * Math.sin(r), q.z - off[0] * Math.sin(r) + off[1] * Math.cos(r)], is = isquios(it);
  it.params.wx += alvoXZ[0] - is[0]; it.params.wz += alvoXZ[1] - is[2];
  it.apoioEm = q.id;
  return q;
}
/* deita EM CIMA de um objeto (sofá, cama, banco, banheira, rede…): ao longo do lado comprido, cabeça na cabeceira */
function deitarEm(it, ref, tipo) {
  const q = acharObjeto(ref); if (!q) throw new Error("Objeto não encontrado: “" + ref + "”.");
  const Tc = COMPOSTOS[q.tipo], DT = Tc && Tc.deita ? Tc.deita(q) : (APOIAVEL.has(q.tipo) ? { y: q.alt, eixo: q.prof >= q.larg ? "z" : "x", cabeca: -1 } : null);
  if (!DT) throw new Error("“" + (q.nome || q.tipo) + "” não é lugar para deitar. Dá para deitar em: cama, sofá, banco, banheira, rede, mesa, caixa…");
  const t = String(tipo || "costas").toLowerCase(), pose = /bru/.test(t) ? "deBrucos" : /lado|direit|esquerd/.test(t) ? "deitadoLado" : "deitadoCostas";
  comP(it, () => doBodyPose(pose, { lado: /direit/.test(t) ? "dir" : "esq" }));
  const g0 = chaoY(), r = (q.giro || 0) * D, eixoL = DT.eixo === "x" ? [1, 0] : [0, 1], cab = DT.cabeca || -1;
  /* direção da cabeça no mundo */
  const dL = [eixoL[0] * cab, eixoL[1] * cab], dW = [dL[0] * Math.cos(r) + dL[1] * Math.sin(r), -dL[0] * Math.sin(r) + dL[1] * Math.cos(r)];
  const ch = chainSetup(it.params, shape(it.params)), c0 = applyA(ch.A3, [0, 0, 0]), p0 = applyA(ch.Pel, [0, ch.F.yHip, 0]), v = [c0[0] - p0[0], c0[2] - p0[2]];
  it.params.wRot = ((Math.atan2(dW[0], dW[1]) - Math.atan2(v[0], v[1])) / D + 540) % 360 - 180; it.params.ground = 0; it.params.bodyLift = 0;
  /* corpo centrado no objeto (meio do corpo = meio da superfície) e apoiado na altura dela */
  const L = (cs => cs.caps || cs)(capsulas(pMundo(it))), ys = L.map(c => Math.min(c.a[1], c.b[1]) - (c.r || 0)), xs = L.flatMap(c => [c.a[0], c.b[0]]), zs = L.flatMap(c => [c.a[2], c.b[2]]);
  const tam = it.params.tamanho || 1, top = g0 + (q.base || 0) + DT.y;
  it.params.bodyLift += (top - Math.min(...ys)) / tam;
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cz = (Math.min(...zs) + Math.max(...zs)) / 2; it.params.wx += q.x - cx; it.params.wz += q.z - cz;
  it.apoioEm = q.id; return q;
}
/* TOCA / USA um objeto grande (piano, bateria, teclado, harpa, microfone no pedestal, fogão, pia, computador, lousa…):
   fica no lugar certo (sentado no banco ou em pé), virado para ele, as mãos nos pontos de uso e olhando para lá */
function tocarEm(it, ref) {
  const q = acharObjeto(ref); if (!q) throw new Error("Objeto não encontrado: “" + ref + "”.");
  const Tc = COMPOSTOS[q.tipo]; if (!Tc || !Tc.toca) throw new Error("“" + (q.nome || q.tipo) + "” não é para tocar/usar assim. Dá para: " + Object.entries(COMPOSTOS).filter(([, t]) => t.toca).map(([k]) => k).join(", ") + ". Instrumento de mão: segura violao como tocar.");
  const TC = Tc.toca(q), g0 = chaoY() + (q.base || 0), r = (q.giro || 0) * D, W = p => [q.x + p[0] * Math.cos(r) + p[2] * Math.sin(r), g0 + p[1], q.z - p[0] * Math.sin(r) + p[2] * Math.cos(r)];
  comP(it, () => doBodyPose(TC.pose || "empe")); const Q = it.params;
  Q.wRot = (((q.giro || 0) + (TC.olha < 0 ? 180 : TC.olha === 0 ? -90 : 0)) + 540) % 360 - 180;
  if (TC.banco) { const alvo = W(TC.banco); let best = null; Q.bodyPitch = 0;
    for (let k = 40; k <= 135; k += 3) { Object.assign(Q, { kneeFlexL: k, kneeFlexR: k - 3, ankleFlexL: clamp(90 - k, -20, 40), ankleFlexR: clamp(93 - k, -20, 40) }); const e = Math.abs(isquios(it)[1] - alvo[1]); if (!best || e < best.e) best = { e, k }; }
    Object.assign(Q, { kneeFlexL: best.k, kneeFlexR: best.k - 3, ankleFlexL: clamp(90 - best.k, -20, 40), ankleFlexR: clamp(93 - best.k, -20, 40) });
    if (best.e > 0.12) Q.bodyLift = (Q.bodyLift || 0) + (alvo[1] - isquios(it)[1]); const is = isquios(it); Q.wx += alvo[0] - is[0]; Q.wz += alvo[2] - is[2]; }
  else { const P = W(TC.pe); Q.wx = P[0]; Q.wz = P[2]; }
  Q.spineFlex = Math.max(Q.spineFlex || 0, 8);
  (TC.maos || []).forEach((m, i) => maoEm(it, i ? -1 : 1, W(m), true));
  const CS = (cs => cs.caps || cs)(capsulas(pMundo(it))), err = (TC.maos || []).map((m, i) => { const h = CS.find(c => c.nome === (i ? "maoD" : "maoE")), P = W(m); return h ? Math.hypot(h.a[0] - P[0], h.a[1] - P[1], h.a[2] - P[2]) : 0; });
  Object.assign(Q, TC.baquetas ? { handCurlL: 0.85, handCurlR: 0.85 } : { handCurlL: 0.35, handCurlR: 0.35, pronL: 85, pronR: 85, wristL: -10, wristR: -10 });
  if (TC.olhar) try { olharPara(it, W(TC.olhar)); } catch (e) { }
  it.apoioEm = q.id; return { objeto: q.nome || q.tipo, erro: err.map(e => +e.toFixed(2)) };
}
/* sobe em cima de uma caixa/degrau/mesa (em pé) */
function subirEm(it, ref) {
  const q = acharObjeto(ref); if (!q) throw new Error("Objeto não encontrado: “" + ref + "”.");
  it.params.bodyLift = q.alt; it.params.wx = q.x; it.params.wz = q.z; it.apoioEm = q.id; return q;
}
/* encosta as costas numa parede (ou objeto): fica de frente para longe dela */
function encostarEm(it, ref) {
  const q = acharObjeto(ref); if (!q) throw new Error("Objeto não encontrado: “" + ref + "”.");
  comP(it, () => doBodyPose("encostado"));
  const r = (q.giro || 0) * D, n = [Math.sin(r), 0, Math.cos(r)], d = q.prof / 2 + 1.25;
  it.params.wx = q.x + n[0] * d; it.params.wz = q.z + n[2] * d; it.params.wRot = (q.giro || 0);
  it.apoioEm = q.id; return q;
}

export { olharNatural, anguloNaCabeca, alvoDoOlhar, adicionarObjeto, editarObjeto, removerObjeto, duplicarObjeto, acharObjeto, apoioSob, emCimaDe, tipoObjeto, APOIAVEL, direcaoMundo, orientar, deitar, olharPara, maoEm, peEm, apontarPara, isquios, sentar, subirEm, encostarEm, deitarEm, tocarEm, DIRS };
