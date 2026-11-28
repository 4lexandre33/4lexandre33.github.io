/* GeoMannequin — FORMAS DE CORPO a partir do manequim humano (cópia): o humano fica igual e só muda a parte necessária.
   · TROCA A PARTE DE BAIXO (some as pernas, entra um anexo que pisa no chão ou flutua): sereia (cauda de peixe), naga (cauda de
     serpente), fantasma (cauda de fumaça), elemental (base de fogo, água ou pedra), centauro (corpo de quadrúpede), aracne (aranha),
     digitígrado (pernas de bicho: jarrete e pata ou casco), esfinge (só a cabeça humana sobre um leão).
   · SOMA PARTES (o humano inteiro continua): cauda, asas (penas, membrana, inseto), braços extras (4 ou 6), cabeças extras,
     galhos (ente), armadura (mecha).
   · SÓ PROPORÇÃO: atarracado (anão, goblin, hobbit), esguio (elfo alto, grey), brutamontes (ogro, troll, yeti, golem).
   Os ANEXOS são peças sólidas (as mesmas dos objetos) calculadas no MUNDO a partir das juntas do manequim (pelve, peito, cabeça,
   ombros, quadris, joelhos, tornozelos) a cada pose: acompanham a pose, a escala ("tamanho") e o giro. Unidade R (1 R ≈ 0,114 m). */
import { applyA, comp } from "./matematica.js";
import { shape } from "./cabeca.js";
import { chainSetup, legPose } from "./cadeia.js";
import { armPose, armDims } from "./bracos.js";
import { legDims } from "./pernas.js";
import { paraMundo } from "./colisao-cena.js";
import { restGround } from "./cena.js";
import { ccRot } from "./objetos-casa.js";
import { crAsaQuadrupede } from "./criaturas.js";
import { qdPartes, qdEsqueleto, QD_ESPECIES, qdEspecie } from "./quadrupede.js";
import { GER2, cabeca2 } from "./corpos-2.js";

const FM_D = Math.PI / 180;
const fA = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], fS = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], fM = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const fN = a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, fX = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const fL = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
/* gira v em volta do eixo unitário e pelo ângulo a (Rodrigues) */
const fRot = (v, e, a) => { const c = Math.cos(a), s = Math.sin(a), d = v[0] * e[0] + v[1] * e[1] + v[2] * e[2], x = fX(e, v); return [v[0] * c + x[0] * s + e[0] * d * (1 - c), v[1] * c + x[1] * s + e[1] * d * (1 - c), v[2] * c + x[2] * s + e[2] * d * (1 - c)]; };
/* peças (mesmo formato dos objetos compostos) */
const tubo = (a, b, r0, r1, cor) => { const d = fS(b, a), L = Math.hypot(d[0], d[1], d[2]) || 1e-3, o = { cil: true, c: fM(fA(a, b), 0.5), r: Math.max(0.01, r0), r1: Math.max(0.006, r1 ?? r0), hh: L / 2, R: ccRot(d) }; if (cor) o.cor = cor; return o; };
const elip = (c, r, dir, cor) => { const o = { esf: true, c, r: r.map(v => Math.max(0.01, v)) }; if (dir) o.R = ccRot(dir); if (cor) o.cor = cor; return o; };
/* placa fina entre a e b, larga na direção "lado" */
const placa = (a, b, larg, esp, lado, cor) => { const d = fS(b, a), L = Math.hypot(d[0], d[1], d[2]) || 1e-3, Y = fN(d); let X = fN(fS(lado, fM(Y, lado[0] * Y[0] + lado[1] * Y[1] + lado[2] * Y[2]))); const Z = fX(X, Y);
  const o = { c: fM(fA(a, b), 0.5), h: [Math.max(0.01, larg / 2), L / 2, Math.max(0.006, esp / 2)], R: [X[0], Y[0], Z[0], X[1], Y[1], Z[1], X[2], Y[2], Z[2]] }; if (cor) o.cor = cor; return o; };

/* ===== juntas do manequim no MUNDO (mesmo chão dos objetos: ground = restGround do primeiro manequim) ===== */
function fmJuntas(p, ground) {
  const S = shape(p), ch = chainSetup(p, S), F = ch.F, W = paraMundo(Object.assign({}, p, { wy: (ground || 0) - restGround(p) })), k = Math.max(0.02, Math.min(40, p.tamanho || 1));
  const quadro = (A, o) => { const O = W(applyA(A, o || [0, 0, 0])), ax = v => fN(fS(W(applyA(A, fA(o || [0, 0, 0], v))), O)); return { o: O, x: ax([1, 0, 0]), y: ax([0, 1, 0]), z: ax([0, 0, 1]) }; };
  const g = (p.wRot || 0) * FM_D, frente = [Math.sin(g), 0, Math.cos(g)], esq = [Math.cos(g), 0, -Math.sin(g)];
  const J = { k, F, frente, esq, cima: [0, 1, 0], pelve: quadro(ch.Pel, [0, F.yHip - 0.1, -0.45]), peito: quadro(ch.A2, [0, F.yJ - 1.1, -0.46]), costas: quadro(ch.A2, [0, F.yJ - 1.25, -1.05]),
    pescoco: quadro(ch.A2, [0, F.yJ + 0.3, -0.46]), cabeca: quadro(ch.A3, [0, 0, 0.1]), B: F.B, A: armDims(p), Lg: legDims(p), p, hk: Math.max(0.35, Math.min(2.6, p.fmCabeca || 1)) };
  for (const s of [1, -1]) { const L = s > 0 ? "E" : "D", ap = armPose(p, F, s), lp = legPose(p, F, ch, s);
    J["ombro" + L] = W(comp(ch.A2, ap.arm).T); J["cotovelo" + L] = W(comp(ch.A2, ap.fore).T); J["punho" + L] = W(comp(ch.A2, ap.hand).T); J["mao" + L] = W(applyA(comp(ch.A2, ap.hand), [0, -0.9 * J.A.LH, 0.05]));
    const Th = comp(ch.Pel, lp.thigh), Cf = comp(ch.Pel, lp.calf), Ft = comp(ch.Pel, lp.foot), f = J.Lg.f;
    J["quadril" + L] = W(applyA(Th, [0, -0.2, 0])); J["joelho" + L] = W(Cf.T); J["tornozelo" + L] = W(Ft.T); J["ponta" + L] = W(applyA(Ft, [0, -0.45, 1.45 * f])); J["calcanhar" + L] = W(applyA(Ft, [0, -0.5, -0.1])); J["peFrente" + L] = fN(fS(W(applyA(Ft, [0, 0, 1])), W(Ft.T))); }
  return J; }

/* ===== GERADORES DE ANEXOS: (J = juntas, o = opções do anexo, P = pose do anexo) → peças no MUNDO ===== */
/* cadeia curva: começa em a0 na direção d0, n segmentos de comprimento seg; "dobra" gira para "eixoDobra" e "lado" para o lado */
function cadeia(a0, d0, n, seg, eixoDobra, dobraTotal, eixoLado, ladoTotal, onda, fase) { const pts = [a0]; let d = fN(d0), q = a0;
  for (let i = 0; i < n; i++) { const t = i / Math.max(1, n - 1); d = fN(fRot(d, eixoDobra, dobraTotal / n)); if (eixoLado) d = fN(fRot(d, eixoLado, ladoTotal / n + (onda || 0) * Math.sin((fase || 0) + t * Math.PI * 2) / n * 3));
    q = fA(q, fM(d, seg)); pts.push(q); } return pts; }
/* tubo liso por uma lista de pontos (raio por ponto): cilindros + esferas do mesmo raio nas juntas, sem "anéis" */
function tuboLiso(out, pts, raio, cor, solto) { const n = pts.length - 1; for (let i = 0; i < n; i++) { const r0 = raio(i / n), r1 = raio((i + 1) / n); out.push(Object.assign(tubo(pts[i], pts[i + 1], r0, r1, cor), { emenda: [i > 0 || !solto, i < n - 1] })); if (i > 0) out.push(Object.assign(elip(pts[i], [r0, r0, r0], null, cor), { semContorno: true })); } }
/* ponto no quadro de uma junta (escala s) */
const noQ = (Q, s) => v => fA(Q.o, fA(fM(Q.x, v[0] * s), fA(fM(Q.y, v[1] * s), fM(Q.z, v[2] * s))));
const dirQ = Q => v => fN(fA(fM(Q.x, v[0]), fA(fM(Q.y, v[1]), fM(Q.z, v[2]))));
const matQ = Q => [Q.x[0], Q.y[0], Q.z[0], Q.x[1], Q.y[1], Q.z[1], Q.x[2], Q.y[2], Q.z[2]];
/* emenda da cintura: um "quadril" liso que veste a pelve do humano e vira a primeira peça do anexo (sem degrau) */
function cintura(J, out, r0, desce, cor) { const pel = J.pelve, k = J.k, B = J.B, hx = Math.max(1, (B.hip || 1.1) * 1.02) * k;
  out.push(Object.assign(elip(fA(pel.o, fM(pel.y, -(desce ?? 0.35) * k)), [hx, Math.max(0.8, r0 / k * 0.75) * k, hx * 0.86], null, cor), { R: matQ(pel) })); }
/* garras (mão ou pé de bicho): n cones curvos saindo de "base" na direção "fw" */
function garras(out, base, fw, lado, n, L, r, cor) { for (let i = 0; i < n; i++) { const o = (i - (n - 1) / 2) * r * 2.4, b = fA(base, fM(lado, o)), m = fA(b, fM(fw, L * 0.6)), t = fA(fA(m, fM(fw, L * 0.4)), [0, -L * 0.35, 0]); out.push(tubo(b, m, r, r * 0.7, cor), tubo(m, t, r * 0.7, r * 0.08, cor)); } }
const GER = {
  /* sereia / tritão: cauda lisa que nasce larga no quadril, afina, e termina numa nadadeira de dois lobos. dobra > 0 dobra para a frente */
  caudaPeixe(J, o, P) { const k = J.k, pel = J.pelve, B = J.B, n = 16, Ltot = (o.comp || 10) * k, r0 = Math.max(0.95, (B.hip || 1.1) * 0.98) * k, out = [];
    cintura(J, out, r0, 0.3);
    const pts = cadeia(fA(pel.o, fM(pel.y, -0.45 * k)), fM(pel.y, -1), n, Ltot / n, pel.x, (P.dobra ?? o.dobra ?? 75) * FM_D, pel.z, (P.lado || 0) * FM_D, (P.ondula || 0) * FM_D, P.fase || 0);
    const raio = t => r0 * (t < 0.22 ? 1 + 0.06 * Math.sin(t / 0.22 * Math.PI) : Math.max(0.16, 1 - Math.pow((t - 0.22) / 0.78, 0.85) * 0.84));
    tuboLiso(out, pts, raio);
    /* escamas: meia-luas claras na frente, uma faixa na cintura */
    out.push({ toro: true, c: pts[1], Rm: raio(1 / n) * 0.99, rt: 0.07 * k, ra: 0.07 * k, R: ccRot(fS(pts[2], pts[1])), cor: "claro" });
    for (let i = 3; i < n - 2; i += 2) { const d = fN(fS(pts[i + 1], pts[i])), fr = fN(fS(pel.z, fM(d, pel.z[0] * d[0] + pel.z[1] * d[1] + pel.z[2] * d[2]))), r = raio(i / n); out.push(elip(fA(pts[i], fM(fr, r * 0.86)), [r * 0.55, r * 0.22, r * 0.2], d, "claro")); }
    const fim = pts[n], dir = fN(fS(pts[n], pts[n - 1])), lat = pel.x, abre = 1 + (P.nadadeira || 0), plano = fN(fX(lat, dir));
    for (const s of [1, -1]) for (let f = 0; f < 5; f++) { const a = (18 + f * 13) * FM_D * abre, d = fN(fA(fM(dir, Math.cos(a)), fM(lat, s * Math.sin(a)))), L2 = (2.6 - Math.abs(f - 2.2) * 0.25) * k;
      out.push(placa(fA(fim, fM(d, -0.2 * k)), fA(fim, fM(d, L2)), (0.75 - f * 0.05) * k, 0.07 * k, fN(fX(plano, d)), "claro")); }
    out.push(elip(fim, [raio(1) * 1.3, raio(1) * 1.3, raio(1) * 1.3]));
    /* nadadeira dorsal pequena nas costas da cauda */
    { const i = 4, d = fN(fS(pts[i + 1], pts[i])), tras = fM(pel.z, -1); out.push(placa(fA(pts[i], fM(tras, raio(i / n) * 0.7)), fA(pts[i], fM(fN(fA(tras, fM(d, 0.6))), raio(i / n) + 1.1 * k)), 1.2 * k, 0.06 * k, d, "claro")); }
    return out; },
  /* naga / lâmia: desce da pelve, curva para trás e corre pelo chão em S */
  caudaSerpente(J, o, P) { const k = J.k, pel = J.pelve, B = J.B, r0 = Math.max(0.95, (B.hip || 1.1) * 0.98) * k, out = [], fr = J.frente, up = [0, 1, 0];
    cintura(J, out, r0, 0.3);
    const desce = Math.max(2, Math.min(16, P.ergue ?? o.ergue ?? 6.5)) * k, n1 = 6, pts = [fA(pel.o, fM(pel.y, -0.45 * k))]; let q = pts[0];
    for (let i = 1; i <= n1; i++) { const t = i / n1, ang = t * Math.PI / 2, d = fN(fA(fM(up, -Math.cos(ang)), fM(fr, -Math.sin(ang) * 0.9))); q = fA(q, fM(d, desce / n1 * 1.15)); pts.push(q); }
    const n2 = 20, seg = (o.comp || 24) * k / n2, amp = Math.max(0, Math.min(6, P.amplitude ?? 2.2)) * k, fase = P.fase || 0, base = q, lat = J.esq, enr = Math.max(0, Math.min(1, P.enrola || 0));
    if (enr > 0.05) { const R0 = 3.4 * k, c0 = fA(base, fM(lat, R0)); let ang = Math.PI; const voltas = 0.8 + enr * 1.6, passo = voltas * Math.PI * 2 / n2;
      for (let i = 1; i <= n2; i++) { ang += passo; const rr = R0 * (1 - 0.55 * i / n2), p2 = fA(c0, fA(fM(lat, Math.cos(ang) * rr), fM(fr, -Math.sin(ang) * rr))); pts.push([p2[0], base[1] + (i > n2 * 0.6 ? (i - n2 * 0.6) / n2 * r0 * 1.6 * enr : 0), p2[2]]); } }
    else for (let i = 1; i <= n2; i++) { const t = i / n2, w = Math.sin(fase + t * Math.PI * 2.2) * amp * (0.3 + t * 0.7); q = fA(fA(base, fM(fM(fr, -1), seg * i)), fM(lat, w)); pts.push([q[0], base[1], q[2]]); }
    const raio = t => r0 * (t < 0.3 ? 1 + 0.08 * Math.sin(t / 0.3 * Math.PI) : 1 - (t - 0.3) / 0.7 * 0.88);
    tuboLiso(out, pts, raio);
    /* ventre: placas claras por baixo (escamas do ventre) */
    for (let i = 2; i < pts.length - 1; i += 2) { const t = i / (pts.length - 1), r = raio(t), d = fN(fS(pts[i + 1], pts[i])); out.push(elip(fA(pts[i], fM(i <= n1 ? fM(fr, 1) : fM(up, -1), r * 0.72)), [r * 0.75, r * 0.3, r * 0.75], d, "claro")); }
    return out; },
  /* fantasma, gênio, espectro: névoa que nasce mais larga que o quadril, afunila ondulando e solta fiapos */
  caudaFumaca(J, o, P) { const k = J.k, pel = J.pelve, B = J.B, n = 12, r0 = Math.max(1.05, (B.hip || 1.1) * 1.12) * k, out = [];
    cintura(J, out, r0 * 1.05, 0.25);
    const pts = cadeia(fA(pel.o, fM(pel.y, -0.35 * k)), fM(pel.y, -1), n, (o.comp || 8.5) * k / n, pel.x, (P.dobra ?? 55) * FM_D, pel.z, (P.lado || 0) * FM_D, (P.ondula ?? 14) * FM_D, P.fase || 0);
    const raio = t => Math.max(0.05 * k, r0 * (1 + 0.12 * Math.sin(t * Math.PI * 1.2)) * (1 - Math.pow(t, 1.2) * 0.95));
    tuboLiso(out, pts, raio);
    /* fiapos: três tiras finas que saem dos lados e se enrolam */
    for (let f = 0; f < 3; f++) { const i0 = 2 + f * 2, b = pts[i0], lado = fM(pel.x, f % 2 ? 1 : -1), r = raio(i0 / n);
      const w = cadeia(fA(b, fM(lado, r * 0.8)), fN(fA(fM(pel.y, -1), fM(lado, 0.8))), 5, 0.7 * k, pel.z, (60 + f * 30) * FM_D, null, 0); tuboLiso(out, w, t => (0.28 - t * 0.24) * k, "claro"); }
    return out; },
  /* elemental: corpo que nasce da cintura e vira fogo (línguas que sobem), água (cone liso com ondas em espiral) ou pedra (rochas lapidadas) */
  baseElemental(J, o, P) { const k = J.k, pel = J.pelve, out = [], est = o.estilo || "fogo", h = (o.alt || 8.5) * k, fase = P.fase || 0, top = fA(pel.o, fM(pel.y, -0.3 * k)), chao = fA(top, [0, -h, 0]), B = J.B;
    const r0 = Math.max(1, (B.hip || 1.1)) * k, R1 = (est === "pedra" ? 3.2 : 2.8) * k;
    cintura(J, out, r0, 0.25);
    if (est === "pedra") { for (let i = 0; i < 9; i++) { const t = i / 8, a = i * 2.39 + fase, rr = r0 + (R1 - r0) * t, c = fA(fL(top, chao, 0.12 + t * 0.82), [Math.cos(a) * rr * 0.35, 0, Math.sin(a) * rr * 0.35]);
        out.push(Object.assign(elip(c, [rr * 0.85, h / 8 * 0.9, rr * 0.8]), { facetas: 7, semente: 3 + i })); }
      for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + fase, c = fA(chao, [Math.cos(a) * R1 * 1.05, 0.5 * k, Math.sin(a) * R1 * 1.05]); out.push(Object.assign(elip(c, [0.9 * k, 0.6 * k, 0.8 * k], null, "escuro"), { facetas: 6, semente: 11 + i })); }
      return out; }
    out.push(tubo(top, fA(chao, [0, 0.2 * k, 0]), r0, R1 * (est === "agua" ? 1 : 0.7)), elip(fA(chao, [0, 0.25 * k, 0]), [R1 * (est === "agua" ? 1.05 : 0.72), 0.3 * k, R1 * (est === "agua" ? 1.05 : 0.72)]));
    if (est === "agua") { for (let i = 0; i < 3; i++) { const pts = []; for (let j = 0; j <= 18; j++) { const t = j / 18, a = t * Math.PI * 2.4 + i * 2.09 + fase, y = 0.1 + t * 0.85, rr = (r0 + (R1 - r0) * (1 - y)) * 1.04; pts.push(fA(fL(chao, top, y), [Math.cos(a) * rr, 0, Math.sin(a) * rr])); }
        tuboLiso(out, pts, t => (0.32 - 0.2 * t) * k, "claro"); }
      for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2 + fase, c = fA(chao, [Math.cos(a) * R1 * 1.15, 0.35 * k + (i % 2) * 0.4 * k, Math.sin(a) * R1 * 1.15]); out.push(elip(c, [0.35 * k, 0.5 * k, 0.35 * k], null, "claro")); }
      return out; }
    /* fogo: línguas que nascem no chão em volta do corpo, sobem se torcendo até o peito e abrem a ponta para fora; as de dentro, claras */
    for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2 + fase * 0.7, Hi = h * (0.8 + 0.45 * ((i * 7) % 5) / 4) * (i % 2 ? 1 : 0.85), pts = [], vira = (i % 2 ? 1 : -1) * 0.7;
      for (let j = 0; j <= 8; j++) { const t = j / 8, aa = a + vira * t + Math.sin(fase * 2 + i + t * 3) * 0.12, rr = R1 * 0.95 * (1 - t) + r0 * 1.05 * t + Math.sin(t * Math.PI) * 0.5 * k + (t > 0.8 ? (t - 0.8) * 6 * k : 0); pts.push(fA(chao, [Math.cos(aa) * rr, Hi * t + 0.2 * k, Math.sin(aa) * rr])); }
      tuboLiso(out, pts, t => (1.0 - t * 0.92) * k * (i % 2 ? 1 : 0.75), i % 2 ? null : "claro", true); }
    return out; },
  /* centauro, taurocentauro, esfinge, mantícora: corpo de quadrúpede SEM cabeça, com as peças retas trocadas por formas arredondadas.
     Centauro: a cintura humana entra no peito do animal (emenda lisa). Esfinge: o pescoço do animal continua e termina sob o queixo humano. */
  animal(J, o, P) { const k = J.k, esp = qdEspecie(o.especie || "cavalo"), esc = (o.escala || 1) * k, esf = o.junta === "queixo";
    const ob = { tipo: "animal", animal: { especie: esp, escala: esc, pose: Object.assign({}, P.animal || {}), semCabeca: true, manterPescoco: esf }, larg: 1, prof: 1, alt: 1 };
    const partes = qdPartes(ob), S = qdEsqueleto(ob), dy = partes.dy || 0;
    const anc = esf ? S.nTopo : S.corpo([0, S.yb + S.r * 0.62, S.c * 0.5]), A = [anc[0], anc[1] + dy, anc[2]];
    const junta = esf ? { o: fA(J.cabeca.o, fA(fM(J.cabeca.y, -0.95 * k * J.hk), fM(J.cabeca.z, -0.2 * k * J.hk))) } : { o: fA(J.pelve.o, fM(J.pelve.y, -0.2 * k)) };
    const g = Math.atan2(J.frente[0], J.frente[2]), c = Math.cos(g), s = Math.sin(g);
    const Ry = [c, 0, s, 0, 1, 0, -s, 0, c], mm = (Rm, R) => [0, 1, 2].flatMap(i => [0, 1, 2].map(j => Rm[i * 3] * R[j] + Rm[i * 3 + 1] * R[3 + j] + Rm[i * 3 + 2] * R[6 + j]));
    const pos = v => { const l = fS(v, A); return fA(junta.o, [l[0] * c + l[2] * s, l[1], -l[0] * s + l[2] * c]); };
    const frente = o.metade === "frente" ? (b => b.c[2] > -S.c * 0.12) : () => true;
    const out = partes.filter(frente).map(b => { const q = Object.assign({}, b, { c: pos(b.c), R: mm(Ry, b.R || [1, 0, 0, 0, 1, 0, 0, 0, 1]) });
      if (q.h && !q.cil && !q.esf && !q.toro) { /* caixa → tubo arredondado ao longo do eixo mais longo (patas e ombros sem quinas) */
        const R = q.R, ax = [0, 1, 2].map(i => [R[i], R[3 + i], R[6 + i]]), im = b.h[0] >= b.h[1] && b.h[0] >= b.h[2] ? 0 : b.h[1] >= b.h[2] ? 1 : 2, ou = [0, 1, 2].filter(i => i !== im), rr = (b.h[ou[0]] + b.h[ou[1]]) / 2 * 1.08;
        const a = fA(q.c, fM(ax[im], b.h[im])), z = fA(q.c, fM(ax[im], -b.h[im])); return Object.assign(tubo(a, z, rr, rr * 0.92), b.cor ? { cor: b.cor } : {}); } return q; });
    /* ictiocentauro: a metade de trás vira cauda de peixe (do lombo para trás, ondulando) */
    if (o.metade === "frente") { const tras = pos(S.corpo([0, S.yb, -S.c * 0.1])), dirT = fN(fS(pos(S.corpo([0, S.yb, -S.c])), pos(S.corpo([0, S.yb, S.c])))), up = [0, 1, 0], ax = fN(fX(dirT, up)), n = 12, pts = cadeia(tras, fN(fA(dirT, fM(up, -2.2))), n, S.c * 2.0 / n, ax, (P.dobra ?? 95) * FM_D, up, 0, (P.ondula || 12) * FM_D, P.fase || 0);
      tuboLiso(out, pts, t => S.r * (0.95 - t * 0.8)); const fim = pts[n], d = fN(fS(pts[n], pts[n - 1])); for (const sg of [1, -1]) for (let f = 0; f < 4; f++) { const dd = fN(fRot(d, ax, sg * (20 + f * 14) * FM_D)); out.push(placa(fim, fA(fim, fM(dd, S.r * 1.6)), S.r * 0.4, 0.06 * k, ax, "claro")); } }
    /* asas nas costas do animal (centauro alado, lamassu, esfinge alada) */
    if (o.asas) { const se = pos(S.sela), cs = { o: fA(se, [0, S.r * 0.2, 0]), x: [c, 0, -s], y: [0, 1, 0], z: [s, 0, c] }; out.push(...GER.asas(Object.assign({}, J, { k: esc * 1.1, costas: cs }), { estilo: o.asas, envergadura: o.envergadura || 16 }, P.asas || {})); }
    /* emenda: peito do animal sobe e veste a cintura humana */
    if (!esf) { const pel = J.pelve, hx = Math.max(1, (J.B.hip || 1.1)) * k; out.push(Object.assign(elip(fA(pel.o, fA(fM(pel.y, -0.7 * k), fM(pel.z, -0.3 * k))), [hx * 1.08, 1.1 * k, hx * 1.0]), { R: matQ(pel) })); }
    return out; },
  /* aracne / drider: cintura humana sobre o cefalotórax, abdômen grande com desenho, 8 patas com os joelhos acima do corpo */
  aranha(J, o, P) { const k = J.k * (o.escala || 1), pel = J.pelve, fr = J.frente, lat = J.esq, up = [0, 1, 0], out = [];
    cintura(J, out, 1.2 * J.k, 0.3);
    const cef = fA(pel.o, fA(fM(up, -1.5 * k), fM(fr, -0.6 * k))), abd = fA(cef, fA(fM(fr, -5.0 * k), fM(up, 0.9 * k)));
    out.push(tubo(fA(pel.o, fM(up, -0.4 * J.k)), cef, 1.05 * J.k, 1.6 * k), elip(cef, [2.3 * k, 2.6 * k, 1.5 * k], fr), tubo(fA(cef, fM(fr, -1.6 * k)), fA(abd, fM(fr, 3 * k)), 0.7 * k, 0.9 * k));
    out.push(elip(abd, [3.3 * k, 4.3 * k, 2.9 * k], fN(fA(fr, fM(up, 0.25)))));
    /* desenho no dorso (ampulheta) e fiandeiras */
    out.push(elip(fA(abd, fM(up, 2.75 * k)), [0.7 * k, 1.3 * k, 0.25 * k], fr, "claro"), elip(fA(abd, fA(fM(up, 2.4 * k), fM(fr, -1.9 * k))), [0.5 * k, 0.8 * k, 0.25 * k], fr, "claro"), elip(fA(abd, fA(fM(fr, -4.1 * k), fM(up, -0.4 * k))), [0.45 * k, 0.45 * k, 0.55 * k], null, "escuro"));
    for (let i = 0; i < 4; i++) for (const s of [1, -1]) { const a = (-55 + i * 35) * FM_D, rad = fN(fA(fM(lat, s * Math.cos(a)), fM(fr, Math.sin(a)))), base = fA(cef, fM(rad, 1.9 * k));
      const ab = (P.patas || 0) * Math.sin((P.fase || 0) + i * 1.6 + (s > 0 ? 0 : Math.PI)) * 0.25, joe = fA(fA(base, fM(rad, (4.0 + i * 0.2) * k)), fM(up, (3.4 - ab * 4) * k)), pe = fA(fA(base, fM(rad, (9.0 - Math.abs(i - 1.5) * 0.4) * k)), fM(up, -7.2 * k));
      const mid = fA(fL(joe, pe, 0.45), fM(rad, 0.7 * k)); out.push(elip(base, [0.55 * k, 0.55 * k, 0.55 * k]), tubo(base, joe, 0.52 * k, 0.36 * k), elip(joe, [0.38 * k, 0.38 * k, 0.38 * k]), tubo(joe, mid, 0.36 * k, 0.26 * k), elip(mid, [0.26 * k, 0.26 * k, 0.26 * k]), tubo(mid, pe, 0.26 * k, 0.07 * k, "escuro")); }
    return out; },
  /* pernas de bicho (lobisomem, fauno, minotauro, homem-gato, kaiju): coxa grossa presa na pelve, canela para trás até o jarrete,
     metatarso até a pata (garras) ou casco. Pelo: um tufo no jarrete. */
  pernasBicho(J, o, P) { const k = J.k, out = [], casco = o.pe === "casco", gr = o.grossa || 1;
    for (const L of ["E", "D"]) { const H = J["quadril" + L], K = J["joelho" + L], A = J["tornozelo" + L], T = J["ponta" + L], fw = J["peFrente" + L] || J.frente, Lc = Math.hypot(...fS(A, K));
      const chao = Math.min(T[1], J["calcanhar" + L][1]), pata = [fL(A, T, 0.55)[0], chao + 0.25 * k, fL(A, T, 0.55)[2]], jar = fA(fA(fL(K, pata, 0.5), fM(fw, -0.42 * Lc)), [0, 0.12 * Lc, 0]);
      const rc = J.Lg.k * 0.62 * k * gr, H2 = fA(H, [0, 0.35 * k, 0]), lado = fN(fX([0, 1, 0], fw));
      const Hx = fA(H2, fM(fN(fS(H, J.pelve.o)), 0.25 * k)); out.push(elip(fL(Hx, K, 0.42), [rc * 0.95, Math.hypot(...fS(K, Hx)) * 0.52, rc * 0.95], fS(K, Hx)), tubo(Hx, K, rc * 0.9, rc * 0.72), elip(K, [rc * 0.74, rc * 0.74, rc * 0.74]), tubo(K, jar, rc * 0.72, rc * 0.44), elip(jar, [rc * 0.46, rc * 0.46, rc * 0.46]), tubo(jar, pata, rc * 0.42, rc * 0.32));
      if (casco) out.push({ cil: true, c: fA(pata, [0, 0.05 * k, 0]), r: rc * 0.5, r1: rc * 0.42, hh: 0.32 * k, R: ccRot([0, 1, 0]), cor: "escuro" }, elip(fA(pata, [0, 0.45 * k, 0]), [rc * 0.55, rc * 0.3, rc * 0.55], null, "claro"));
      else { out.push(elip(fA(pata, fM(fw, 0.3 * k)), [rc * 0.6, rc * 0.85, rc * 0.34], fw)); garras(out, fA(fA(pata, fM(fw, 0.85 * k)), [0, -0.05 * k, 0]), fw, lado, 3, 0.55 * k, 0.11 * k, "escuro"); }
      out.push(elip(fA(jar, fM(fw, -0.25 * k)), [rc * 0.35, rc * 0.55, rc * 0.3], null, "claro")); }
    return out; },
  /* pernas de ave (harpia, homem-pássaro): coxa curta, "joelho" invertido (tornozelo), tarso fino com escamas e pé de 3 dedos + esporão */
  pernasAve(J, o, P) { const k = J.k, out = [];
    for (const L of ["E", "D"]) { const H = fA(J["quadril" + L], [0, 0.3 * k, 0]), K = J["joelho" + L], A = J["tornozelo" + L], T = J["ponta" + L], fw = J["peFrente" + L] || J.frente, Lc = Math.hypot(...fS(A, K));
      const chao = Math.min(T[1], J["calcanhar" + L][1]), pe = [fL(A, T, 0.3)[0], chao + 0.18 * k, fL(A, T, 0.3)[2]], tal = fA(fA(fL(K, pe, 0.45), fM(fw, -0.55 * Lc)), [0, 0.1 * Lc, 0]), rc = J.Lg.k * 0.6 * k, lado = fN(fX([0, 1, 0], fw));
      const Hx = fA(H, fM(fN(fS(H, J.pelve.o)), 0.2 * k)); out.push(elip(fL(Hx, K, 0.45), [rc * 0.95, Math.hypot(...fS(K, Hx)) * 0.52, rc * 0.95], fS(K, Hx)), tubo(K, tal, rc * 0.6, rc * 0.3), elip(tal, [rc * 0.33, rc * 0.33, rc * 0.33]), tubo(tal, pe, rc * 0.24, rc * 0.2, "escuro"));
      for (let i = 1; i < 4; i++) { const c = fL(tal, pe, i / 4); out.push({ toro: true, c, Rm: rc * 0.23, rt: 0.04 * k, ra: 0.04 * k, R: ccRot(fS(pe, tal)), cor: "claro" }); }
      for (const a of [-28, 0, 28]) { const d = fN(fRot(fw, [0, 1, 0], a * FM_D)), m = fA(pe, fM(d, 0.9 * k)), t = fA(fA(m, fM(d, 0.45 * k)), [0, -0.2 * k, 0]); out.push(tubo(pe, m, 0.14 * k, 0.11 * k, "escuro"), tubo(m, t, 0.11 * k, 0.02 * k, "escuro")); }
      out.push(tubo(pe, fA(fA(pe, fM(fw, -0.7 * k)), [0, -0.1 * k, 0]), 0.12 * k, 0.02 * k, "escuro")); void lado; }
    return out; },
  /* cauda humana (lagarto, demônio, macaco, raposa, gato, kaiju, escorpião): nasce do sacro, grossa na base, e afina até a ponta */
  cauda(J, o, P) { const k = J.k, pel = J.pelve, est = o.estilo || "lagarto", out = [], cfg = { lagarto: [9, 0.75, 0.08, 25], demonio: [10, 0.16, 0.12, 20], macaco: [11, 0.22, 0.16, 70], raposa: [8, 0.45, 0.3, 10], gato: [8, 0.2, 0.16, 50], kaiju: [16, 2.6, 0.5, 55], escorpiao: [12, 0.5, 0.3, 160], lobo: [7, 0.4, 0.25, 10] }[est] || [9, 0.6, 0.1, 0];
    const [Lc, r0, r1, curva] = cfg, n = 14, base = fA(fA(pel.o, fM(pel.z, -0.85 * k)), fM(pel.y, -0.45 * k)), d0 = fN(fA(fM(pel.z, -1), fM(pel.y, est === "kaiju" ? -0.9 : -0.6)));
    const pts = cadeia(base, d0, n, (o.comp || Lc) * k / n, J.esq, ((P.curva ?? curva) * FM_D), [0, 1, 0], (P.balanca || 0) * FM_D, (P.ondula || 0) * FM_D, P.fase || 0);
    const raio = t => (r0 + (r1 - r0) * Math.pow(t, 0.8)) * k * (est === "raposa" ? 1 + Math.sin(t * Math.PI) * 1.4 : est === "lobo" ? 1 + Math.sin(t * Math.PI) * 0.6 : 1);
    if (est !== "demonio" && est !== "macaco" && est !== "gato") out.push(elip(base, [raio(0) * 1.15, raio(0) * 1.1, raio(0) * 1.15]));
    tuboLiso(out, pts, raio);
    if (est === "escorpiao") for (let i = 2; i < n; i += 2) out.push(elip(pts[i], [raio(i / n) * 1.12, raio(i / n) * 1.12, raio(i / n) * 1.12]));
    if (est === "kaiju" || est === "lagarto") for (let i = 1; i < n - 2; i += 2) { const d = fN(fS(pts[i + 1], pts[i])), cima = fN(fS([0, 1, 0], fM(d, d[1]))); out.push(tubo(fA(pts[i], fM(cima, raio(i / n) * 0.8)), fA(pts[i], fM(cima, raio(i / n) * (est === "kaiju" ? 1.6 : 1.35))), raio(i / n) * 0.28, 0.02 * k, "escuro")); }
    const fim = pts[n], dir = fN(fS(pts[n], pts[n - 1]));
    if (est === "demonio") out.push(placa(fim, fA(fim, fM(dir, 0.9 * k)), 0.9 * k, 0.1 * k, J.esq, "escuro"));
    if (est === "escorpiao") out.push(tubo(fim, fA(fim, fM(fN(fA(dir, [0, -0.8, 0])), 1.4 * k)), 0.3 * k, 0.04 * k, "escuro"));
    if (est === "macaco" || est === "gato" || est === "lobo") out.push(elip(fim, [r1 * k * 1.2, r1 * k * 1.2, r1 * k * 1.2]));
    if (est === "raposa") out.push(elip(fim, [r1 * k * 1.3, r1 * k * 1.3, r1 * k * 1.3], null, "claro"));
    return out; },
  /* asas nas costas: penas (anjo, tengu), membrana (demônio, gárgula, morcego) ou inseto (fada, libélula). Raiz nas escápulas */
  asas(J, o, P) { if ((o.pares || 1) > 1 && !o._um) { const cs0 = J.costas, out = []; [[1.3, { abre: 0.55, bate: 75 }], [0, {}], [-1.6, { abre: 0.45, bate: -55 }]].slice(0, o.pares).forEach(([dy, pp]) => out.push(...GER.asas(Object.assign({}, J, { costas: Object.assign({}, cs0, { o: fA(cs0.o, fM(cs0.y, dy * J.k)) }) }), Object.assign({}, o, { _um: true, envergadura: (o.envergadura || 22) * (dy ? 0.75 : 1) }), Object.assign({}, P, pp)))); return out; }
    const k = J.k, cs = J.costas, out = [], est = o.estilo || "penas", env = (o.envergadura || (est === "inseto" ? 10 : est === "membrana" ? 22 : 26)) * k, ab = Math.max(0, Math.min(1, P.abre ?? 0.75)), bt = P.bate ?? 30;
    const fw = J.frente, up = cs.y, lat = cs.x;
    for (const s of [1, -1]) { const omb = fA(fA(cs.o, fM(lat, s * 0.75 * k)), fM(up, 0.3 * k));
      out.push(elip(fA(omb, fM(fw, 0.25 * k)), [0.45 * k, 0.6 * k, 0.4 * k], null, est === "membrana" ? "escuro" : null));
      if (est === "penas") { const Lw = env / 2, dobr = fN(fA(fA(fM(up, 0.9), fM(fw, -0.55)), fM(lat, s * 0.2))), aber = fN(fA(fM(lat, s), fM(up, 0.4)));
        let a = fN(fA(fM(dobr, 1 - ab), fM(aber, ab))); a = fN(fRot(a, fw, s * (bt - 30) * FM_D * 0.6));
        let v = fN(fX(fw, a)); if (v[1] > 0) v = fM(v, -1); v = fN(fA(v, fM(fw, -0.25 * (1 - ab))));
        const cot = fA(fA(omb, fM(a, 0.36 * Lw)), fM(v, -0.04 * Lw)), pun = fA(omb, fM(a, 0.66 * Lw));
        out.push(tubo(omb, cot, 0.34 * k, 0.26 * k), tubo(cot, pun, 0.26 * k, 0.16 * k), elip(cot, [0.3 * k, 0.3 * k, 0.3 * k]));
        /* coberteiras (camada de penas curtas) sobre o braço da asa */
        out.push(placa(omb, pun, 0.3 * Lw, 0.12 * k, v, "claro"), placa(fA(omb, fM(v, 0.12 * Lw)), fA(pun, fM(v, 0.1 * Lw)), 0.22 * Lw, 0.1 * k, v, "claro"));
        for (let i = 0; i < 9; i++) { const t = i / 8, dir = fN(fA(fM(a, Math.cos(t * 1.3)), fM(v, Math.sin(t * 1.3)))), L2 = Lw * (0.52 - t * 0.14); out.push(placa(pun, fA(pun, fM(dir, L2)), 0.085 * Lw, 0.05 * k, fN(fX(dir, fw)), "claro")); }
        for (let i = 0; i < 7; i++) { const b0 = fL(omb, pun, 0.1 + i * 0.13), dir = fN(fA(v, fM(a, 0.25))), L2 = Lw * (0.3 + i * 0.035); out.push(placa(b0, fA(b0, fM(dir, L2)), 0.1 * Lw, 0.05 * k, a, "claro")); } }
      else if (est === "membrana") { const sobe = d => fN(fA(fM(d, Math.cos(bt * FM_D)), fM(up, Math.sin(bt * FM_D)))), abr = sobe(fN(fA(fM(lat, s), fM(fw, -0.2)))), dob = fN(fA(fM(up, 0.6), fA(fM(fw, -0.6), fM(lat, s * 0.25))));
        const d1 = fN(fA(fM(dob, 1 - ab), fM(abr, ab))), cot = fA(omb, fM(d1, env * 0.2)), d2 = fN(fA(fM(fN(fA(up, fM(fw, -0.3))), 1 - ab), fM(sobe(fN(fA(fM(lat, s), fM(up, 0.35)))), ab))), pun = fA(cot, fM(d2, env * 0.18));
        out.push(tubo(omb, cot, 0.34 * k, 0.24 * k, "escuro"), tubo(cot, pun, 0.24 * k, 0.16 * k, "escuro"), elip(cot, [0.3 * k, 0.3 * k, 0.3 * k], null, "escuro"));
        const dedos = [0, 1, 2, 3].map(i => { const dd = fN(fA(fM(d2, 1 - i * 0.28), fM(fN(fA(fM(up, -1), fM(fw, -0.4))), i * 0.32 * (0.4 + ab)))), pt = fA(pun, fM(dd, env * (0.3 - i * 0.03))); out.push(tubo(pun, pt, 0.13 * k, 0.05 * k, "escuro")); return pt; });
        out.push(tubo(pun, fA(pun, fM(d2, 0.9 * k)), 0.14 * k, 0.04 * k, "escuro"));
        const borda = [...dedos, fA(fA(omb, fM(up, -4.5 * k)), fM(fw, -0.6 * k))];
        for (let i = 0; i < borda.length - 1; i++) for (let f = 0; f < 4; f++) { const t0 = fL(borda[i], borda[i + 1], (f + 0.5) / 4), L2 = Math.hypot(...fS(borda[i + 1], borda[i])) / 4, ori = i === borda.length - 2 ? fL(pun, omb, (f + 0.5) / 4 * 0.9) : pun;
          out.push(placa(ori, fL(ori, t0, 0.97), L2 * 1.15, 0.05 * k, fS(borda[i + 1], borda[i]))); } }
      else { for (const [an, L2] of [[18, 1], [-22, 0.82]]) { const d = fN(fRot(fA(fM(lat, s), fM(up, 0.15)), fw, s * (an + bt * 0.3) * FM_D)), dd = fN(fA(fM(d, ab), fM(fN(fA(fM(fw, -1), fM(up, 0.3))), 1 - ab))), c = fA(omb, fM(dd, env * 0.25 * L2));
          const X = dd, Y = fN(fX(fw, X)), Z = fX(X, Y), R = [X[0], Y[0], Z[0], X[1], Y[1], Z[1], X[2], Y[2], Z[2]];
          out.push(Object.assign(elip(c, [env * 0.25 * L2, 0.05 * k, env * 0.1 * L2], null, "claro"), { R }), Object.assign(elip(fA(c, fM(dd, env * 0.04)), [env * 0.16 * L2, 0.06 * k, env * 0.05 * L2], null, "escuro"), { R })); } } }
    return out; },
  /* braços extras (4 ou 6 braços): copiam a pose dos braços de cima, mais abaixo e um pouco abertos, com ombro próprio */
  bracos(J, o, P) { const k = J.k, out = [], pares = o.pares || 1, rk = J.A.k;
    for (let j = 1; j <= pares; j++) for (const L of ["E", "D"]) { const s = L === "E" ? 1 : -1, desce = fM(J.peito.y, -(1.35 * j) * k), abre = ((P.abre ?? 14) * j) * FM_D;
      const Sh = fA(J["ombro" + L], desce), e0 = fS(J["cotovelo" + L], J["ombro" + L]), w0 = fS(J["punho" + L], J["cotovelo" + L]), m0 = fS(J["mao" + L], J["punho" + L]), ax = J.peito.z;
      const El = fA(Sh, fRot(e0, ax, s * abre)), Wr = fA(El, fRot(w0, ax, s * abre * 1.2)), Ha = fA(Wr, fRot(m0, ax, s * abre * 1.2));
      out.push(elip(fL(Sh, J.peito.o, 0.25), [0.75 * rk * k, 0.5 * rk * k, 0.6 * rk * k]), elip(Sh, [0.62 * rk * k, 0.62 * rk * k, 0.62 * rk * k]), tubo(Sh, El, 0.54 * rk * k, 0.4 * rk * k), elip(El, [0.38 * rk * k, 0.38 * rk * k, 0.38 * rk * k]), tubo(El, Wr, 0.4 * rk * k, 0.28 * rk * k), elip(fL(Wr, Ha, 0.55), [0.3 * k, 0.55 * k, 0.16 * k], fS(Ha, Wr)));
      for (let f = 0; f < 4; f++) { const lado = fN(fX(fS(Ha, Wr), J.peito.z)), b = fA(fL(Wr, Ha, 0.9), fM(lado, (f - 1.5) * 0.12 * k)); out.push(tubo(b, fA(b, fM(fN(fS(Ha, Wr)), 0.45 * k)), 0.06 * k, 0.05 * k)); } }
    return out; },
  /* braços próprios da forma (o braço humano some): "articulado" (dois cotovelos), "tentaculo", "asa" (harpia), "toco" (sem braços).
     Seguem o ombro, o cotovelo e o punho da pose: o braço de dois cotovelos dobra em zigue-zague, o tentáculo se enrola. */
  bracosForma(J, o, P) { const k = J.k, out = [], est = o.estilo || "articulado", rk = J.A.k * k, Lk = o.comp || 1;
    for (const L of ["E", "D"]) { const s = L === "E" ? 1 : -1, Sh = J["ombro" + L], El = J["cotovelo" + L], Wr = J["punho" + L], Ha = J["mao" + L];
      const u = fN(fS(El, Sh)), w = fN(fS(Wr, El)), l1 = Math.hypot(...fS(El, Sh)) * Lk, l2 = Math.hypot(...fS(Wr, El)) * Lk;
      out.push(elip(Sh, [0.66 * rk, 0.62 * rk, 0.6 * rk]));
      if (est === "toco") { out.push(elip(fA(Sh, fM(u, 0.35 * k)), [0.6 * rk, 0.55 * rk, 0.55 * rk])); continue; }
      if (est === "articulado") { /* três segmentos: ombro → cotovelo 1 → cotovelo 2 → punho, o do meio dobra para o lado de fora */
        const dob = (P.dobra ?? 48) * FM_D, n = fN(fX(u, w)), nn = Math.hypot(...fX(u, w)) > 0.05 ? n : J.peito.x, e1 = fA(Sh, fM(u, l1 * 0.85)), d2 = fN(fRot(w, nn, -s * dob)), e2 = fA(e1, fM(d2, l2 * 0.75)), d3 = fN(fRot(w, nn, s * dob * 0.6)), wr = fA(e2, fM(d3, l2 * 0.7)), ha = fA(wr, fM(d3, 1.1 * k));
        out.push(tubo(Sh, e1, 0.55 * rk, 0.42 * rk), elip(e1, [0.42 * rk, 0.42 * rk, 0.42 * rk]), tubo(e1, e2, 0.42 * rk, 0.36 * rk), elip(e2, [0.37 * rk, 0.37 * rk, 0.37 * rk]), tubo(e2, wr, 0.36 * rk, 0.27 * rk));
        out.push(elip(fL(wr, ha, 0.45), [0.32 * k, 0.55 * k, 0.17 * k], d3)); for (let f = 0; f < 4; f++) { const lado = fN(fX(d3, J.peito.z)), b = fA(fL(wr, ha, 0.85), fM(lado, (f - 1.5) * 0.13 * k)); out.push(tubo(b, fA(b, fM(d3, 0.5 * k)), 0.065 * k, 0.05 * k)); }
        continue; }
      if (est === "tentaculo") { const n = 12, enr = (P.enrola ?? 120) * FM_D, eixo = Math.hypot(...fX(u, w)) > 0.05 ? fN(fX(u, w)) : J.peito.x, pts = cadeia(Sh, u, n, (l1 + l2 + 1) * 1.15 / n, eixo, enr * Math.max(0.3, Math.hypot(...fX(u, w)) * 2 + 0.3), J.peito.z, 0, (P.ondula ?? 12) * FM_D, P.fase || 0);
        tuboLiso(out, pts, t => (0.58 - t * 0.5) * rk); for (let i = 3; i < n; i += 2) { const d = fN(fS(pts[i + 1], pts[i])), lado = fN(fX(d, eixo)); out.push(elip(fA(pts[i], fM(lado, (0.5 - i / n * 0.42) * rk)), [0.13 * k, 0.13 * k, 0.13 * k], null, "claro")); } continue; }
      if (est === "asa") { /* braço-asa (harpia): o braço segura a asa, as penas saem do antebraço e da mão para trás */
        out.push(tubo(Sh, El, 0.5 * rk, 0.38 * rk), elip(El, [0.38 * rk, 0.38 * rk, 0.38 * rk]), tubo(El, Wr, 0.38 * rk, 0.26 * rk), elip(fL(Wr, Ha, 0.5), [0.25 * k, 0.45 * k, 0.15 * k], w));
        const tras = fN(fS(fM(J.frente, -1), fM(w, -(J.frente[0] * w[0] + J.frente[1] * w[1] + J.frente[2] * w[2])))), baixo = fN(fA(tras, [0, -0.6, 0])), env = (o.envergadura || 1) * k;
        for (let i = 0; i < 10; i++) { const t = i / 9, b = t < 0.5 ? fL(Sh, El, 0.3 + t * 1.4) : fL(El, Ha, (t - 0.5) * 2), d = fN(fA(fM(baixo, 1 - t * 0.5), fM(w, t * 0.9))), L2 = env * (2.2 + t * 2.6);
          out.push(placa(b, fA(b, fM(d, L2)), 0.65 * k, 0.05 * k, w, "claro")); }
        continue; } }
    return out; },
  /* pernas de tentáculo (cila, bruxa do mar): 8 tentáculos saindo da cintura, encostando no chão e se enrolando nas pontas */
  tentaculos(J, o, P) { const k = J.k, pel = J.pelve, out = [], n = o.n || 8, r0 = Math.max(1, (J.B.hip || 1.1)) * k, alt = (o.alt || 6.5) * k, fase = P.fase || 0, abre = (P.abre ?? 1);
    cintura(J, out, r0, 0.3); out.push(tubo(fA(pel.o, fM(pel.y, -0.3 * k)), fA(pel.o, [0, -1.8 * k, 0]), r0 * 0.98, r0 * 1.15), elip(fA(pel.o, [0, -1.8 * k, 0]), [r0 * 1.15, r0 * 0.8, r0 * 1.15]));
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + 0.3, rad = fN(fA(fM(J.esq, Math.cos(a)), fM(J.frente, Math.sin(a)))), b = fA(fA(pel.o, [0, -1.9 * k, 0]), fM(rad, r0 * 0.7)), pts = [b];
      for (let j = 1; j <= 10; j++) { const t = j / 10, sai = (0.8 + 4.2 * Math.sin(t * Math.PI * 0.5)) * abre * k, torce = Math.sin(fase + i * 1.3 + t * 3) * 0.35 * t;
        let q = fA(fA(b, fM(fN(fRot(rad, [0, 1, 0], torce)), sai)), [0, -alt * Math.min(1, t * 1.25), 0]); if (t > 0.8) { const c = (t - 0.8) / 0.2; q = fA(q, fA(fM(rad, -c * 0.9 * k), [0, c * 0.8 * k, 0])); } pts.push(q); }
      tuboLiso(out, pts, t => (0.62 - t * 0.54) * k); for (let j = 2; j < 9; j += 2) out.push(elip(fA(pts[j], [0, -(0.6 - j / 10 * 0.5) * k * 0.8, 0]), [0.14 * k, 0.1 * k, 0.14 * k], null, "claro")); }
    return out; },
  /* cabeça de bicho por cima da cabeça humana (que encolhe por dentro): touro, lobo, gato, lagarto, corvo (bico), morcego, chacal, peixe, raposa.
     A boca abre com a mandíbula do rosto (jawOpen). */
  cabecaBicho(J, o, P) { const k = J.k, F = J.cabeca, est = o.estilo || "lobo", s = k * (o.escala || 1.05), out = [], L = noQ(F, s), D = dirQ(F), jaw = Math.max(0, Math.min(1, (J.p && J.p.jawOpen) || P.boca || 0)) * 30 * FM_D;
    const C = { lobo: { cr: [1.05, 1.0, 1.15], fo: 1.45, fw: 0.5, ore: [0.5, 0.95, 0.45], olho: 0.11 }, chacal: { cr: [0.95, 0.95, 1.05], fo: 1.55, fw: 0.36, ore: [0.42, 1.55, 0.35], olho: 0.1 }, raposa: { cr: [0.95, 0.9, 1.05], fo: 1.35, fw: 0.36, ore: [0.55, 1.0, 0.4], olho: 0.1 },
      gato: { cr: [1.05, 1.0, 1.05], fo: 0.45, fw: 0.55, ore: [0.55, 0.75, 0.4], olho: 0.17 }, touro: { cr: [1.15, 1.1, 1.15], fo: 1.05, fw: 0.78, ore: [0.55, 0.3, 0.3], olho: 0.12 }, lagarto: { cr: [0.98, 0.85, 1.15], fo: 1.5, fw: 0.62, ore: null, olho: 0.14 },
      corvo: { cr: [0.98, 1.0, 1.05], fo: 0, fw: 0, ore: null, olho: 0.13 }, morcego: { cr: [1.02, 1.0, 1.0], fo: 0.5, fw: 0.45, ore: [0.7, 1.45, 0.5], olho: 0.1 }, peixe: { cr: [0.95, 1.1, 1.35], fo: 0.3, fw: 0.75, ore: null, olho: 0.24 } }[est];
    if (!C) return cabeca2(J, o, P);
    const cr = C.cr || [1, 1, 1]; out.push(Object.assign(elip(L([0, 0.1, -0.05]), cr.map(v => v * s)), { R: matQ(F) }));
    /* focinho e mandíbula */
    if (C.fo > 0) { const b = L([0, -0.25, 0.55]), t = fA(b, fM(D([0, -0.15, 1]), C.fo * s)), md = fN(fRot(D([0, -0.15, 1]), F.x, jaw)), m0 = L([0, -0.55, 0.45]), m1 = fA(m0, fM(md, C.fo * s * 0.92));
      const lag = est === "lagarto", tou = est === "touro";
      out.push(Object.assign(elip(fL(b, t, 0.5), [C.fw * s, (lag ? 0.32 : tou ? 0.55 : 0.42) * s, C.fo * 0.58 * s], null), { R: matQ(F) }), tubo(m0, m1, (lag ? 0.4 : 0.36) * C.fw * s * 1.6, 0.2 * C.fw * s * 1.6));
      out.push(elip(fA(t, fM(F.y, (lag ? 0.05 : 0.12) * s)), [C.fw * (tou ? 0.75 : 0.45) * s, 0.2 * s, 0.18 * s], null, tou ? "claro" : "escuro"));
      if (tou) for (const sx of [1, -1]) out.push(elip(fA(t, fA(fM(F.x, sx * 0.25 * s), fM(F.y, 0.12 * s))), [0.08 * s, 0.08 * s, 0.05 * s], null, "escuro"));
      if (est === "lobo" || est === "chacal" || est === "raposa" || est === "lagarto") for (let i = 0; i < 3; i++) for (const sx of [1, -1]) { const p0 = fA(fL(b, t, 0.45 + i * 0.18), fA(fM(F.x, sx * C.fw * 0.75 * s), fM(F.y, -0.28 * s))); out.push(tubo(p0, fA(p0, fM(F.y, -0.22 * s)), 0.06 * s, 0.01 * s, "claro")); } }
    if (est === "corvo") { const b = L([0, -0.15, 0.75]), t = fA(b, fM(D([0, -0.35, 1]), 1.5 * s)); out.push(tubo(b, t, 0.42 * s, 0.03 * s, "escuro"), tubo(L([0, -0.35, 0.7]), fA(L([0, -0.35, 0.7]), fM(fN(fRot(D([0, -0.5, 1]), F.x, jaw)), 1.2 * s)), 0.3 * s, 0.03 * s, "escuro"));
      for (let i = 0; i < 4; i++) out.push(placa(L([0, 0.7, -0.3 - i * 0.25]), L([0, 1.25 - i * 0.12, -0.9 - i * 0.3]), 0.35 * s, 0.05 * s, F.x)); }
    if (est === "peixe") { out.push({ toro: true, c: L([0, -0.35, 1.25]), Rm: 0.3 * s, rt: 0.08 * s, ra: 0.08 * s, R: ccRot(D([0, 0, 1])), cor: "escuro" }); for (const sx of [1, -1]) out.push(placa(L([sx * 0.9, -0.2, 0.2]), L([sx * 1.0, -0.4, -0.3]), 0.7 * s, 0.05 * s, F.y, "claro"));
      out.push(placa(L([0, 1.0, 0.2]), L([0, 1.5, -0.6]), 0.9 * s, 0.05 * s, F.z, "claro")); }
    /* olhos (de lado no peixe e no lagarto) */
    for (const sx of [1, -1]) { const lado = est === "peixe" || est === "lagarto" || est === "corvo" ? 0.72 : 0.42, e = L([sx * lado, 0.3, est === "peixe" ? 0.55 : 0.82]); out.push(elip(e, [C.olho * s * 1.3, C.olho * s * 1.3, C.olho * s * 0.8], null, "claro"), elip(fA(e, fM(D([sx * (lado > 0.6 ? 1 : 0.2), 0, 0.6]), C.olho * s * 0.7)), [C.olho * s * 0.6, C.olho * s * 0.8, C.olho * s * 0.4], null, "escuro")); }
    /* orelhas */
    if (C.ore) for (const sx of [1, -1]) { const b = L([sx * C.ore[0], 0.75, -0.1]), t = L([sx * (C.ore[0] + (est === "touro" ? 0.6 : 0.18)), 0.75 + C.ore[1], est === "touro" ? -0.1 : -0.25]);
      out.push(placa(b, t, C.ore[2] * s, 0.1 * s, F.z), placa(fL(b, t, 0.1), fL(b, t, 0.8), C.ore[2] * s * 0.55, 0.12 * s, F.z, "claro")); }
    /* chifres do touro */
    if (est === "touro") for (const sx of [1, -1]) { const b = L([sx * 0.75, 0.85, 0.05]), m = L([sx * 1.65, 1.05, 0.25]), t = L([sx * 1.85, 1.75, 0.45]); out.push(tubo(b, m, 0.24 * s, 0.17 * s, "claro"), tubo(m, t, 0.17 * s, 0.02 * s, "claro")); }
    /* pelo / crina: tufos atrás */
    if (est === "lobo" || est === "gato" || est === "raposa" || est === "chacal") for (const sx of [1, -1, 0]) out.push(elip(L([sx * 0.55, -0.55, -0.55]), [0.45 * s, 0.6 * s, 0.4 * s], null));
    if (est === "lagarto") for (let i = 0; i < 4; i++) out.push(tubo(L([0, 0.85 - i * 0.15, -0.1 - i * 0.35]), L([0, 1.35 - i * 0.2, -0.45 - i * 0.4]), 0.12 * s, 0.01 * s, "escuro"));
    return out; },
  /* adornos de cabeça: chifres (demônio, carneiro, fauno), orelhas (elfo, goblin, raposa), presas (orc), olho único (ciclope), auréola */
  adorno(J, o, P) { const k = J.k, F = J.cabeca, s = k * J.hk, L = noQ(F, s), out = [], est = o.estilo || "chifres";
    for (const sx of est === "olhoUnico" || est === "aureola" ? [] : [1, -1]) {
      if (est === "chifres") { const b = L([sx * 0.45, 0.8, 0.2]), m = L([sx * 0.75, 1.35, -0.05]), t = L([sx * 0.7, 1.85, -0.5]); out.push(tubo(b, m, 0.18 * s, 0.12 * s, "escuro"), tubo(m, t, 0.12 * s, 0.01 * s, "escuro")); }
      if (est === "carneiro") { const pts = []; for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI * 1.7, r = 0.55 * (1 - i / 16); pts.push(L([sx * (0.75 + 0.15 * i / 12), 0.65 + Math.sin(a) * r, -0.15 + Math.cos(a) * r - 0.1])); } tuboLiso(out, pts, t => (0.22 - t * 0.12) * s, "claro"); }
      if (est === "fauno") { const b = L([sx * 0.35, 0.85, 0.3]), t = L([sx * 0.55, 1.45, -0.25]); out.push(tubo(b, t, 0.11 * s, 0.02 * s, "escuro")); }
      if (est === "elfo" || est === "goblin") { const g = est === "goblin" ? 1.9 : 1, b = L([sx * 0.88, 0.1, -0.15]), t = L([sx * (0.95 + 0.55 * g), 0.35 + 0.35 * g, -0.45]); out.push(placa(b, t, 0.42 * s, 0.07 * s, F.z)); }
      if (est === "raposa") { const b = L([sx * 0.5, 0.85, -0.15]), t = L([sx * 0.75, 1.75, -0.3]); out.push(placa(b, t, 0.5 * s, 0.1 * s, F.z), placa(fL(b, t, 0.15), fL(b, t, 0.75), 0.28 * s, 0.12 * s, F.z, "claro")); }
      if (est === "presas") { const b = L([sx * 0.28, -0.72, 0.78]), t = L([sx * 0.33, -0.3, 0.88]); out.push(tubo(b, t, 0.08 * s, 0.015 * s, "claro")); } }
    if (est === "olhoUnico") { const c = L([0, -0.18, 0.86]), RF = matQ(F); out.push(Object.assign(elip(c, [0.62 * s, 0.4 * s, 0.2 * s]), { R: RF }), Object.assign(elip(fA(c, fM(F.z, 0.1 * s)), [0.38 * s, 0.32 * s, 0.14 * s], null, "claro"), { R: RF }), Object.assign(elip(fA(c, fM(F.z, 0.2 * s)), [0.15 * s, 0.17 * s, 0.07 * s], null, "escuro"), { R: RF })); }
    if (est === "aureola") out.push({ toro: true, c: L([0, 1.7, -0.2]), Rm: 0.75 * s, rt: 0.08 * s, ra: 0.08 * s, R: ccRot(F.y), cor: "claro" });
    return out; },
  /* ente: tronco com casca (sulcos), galhos saindo dos ombros e das costas, copa de folhas, raízes nos pés */
  galhos(J, o, P) { const k = J.k, out = [], up = [0, 1, 0], cs = J.costas, sem = o.copa ?? 1;
    const galho = (a, d, L, r, n, tw) => { const b = fA(a, fM(fN(d), L)); out.push(tubo(a, b, r, r * 0.62)); if (n > 0) { for (const s of [1, -1]) galho(b, fRot(d, fN(fX(d, [0.3, 0.2, 0.9])), s * (0.5 + tw)), L * 0.72, r * 0.62, n - 1, tw); }
      else if (sem) out.push(Object.assign(elip(b, [1.35 * k, 1.0 * k, 1.35 * k], null, "claro"), { facetas: 7, semente: (Math.round(Math.abs(b[0] * 7 + b[2] * 3)) & 15) + 1 })); };
    galho(fA(cs.o, fM(up, 0.8 * k)), fA(up, fM(J.frente, -0.35)), 3.0 * k, 0.6 * k, 2, 0.1);
    for (const L of ["E", "D"]) { const s = L === "E" ? 1 : -1; galho(fA(J["ombro" + L], fM(up, 0.3 * k)), fA(fA(up, fM(J.esq, s * 1.1)), fM(J.frente, -0.2)), 2.4 * k, 0.45 * k, 2, 0.05); }
    /* casca: sulcos escuros no tronco e nos braços */
    for (let i = 0; i < 5; i++) { const a = (i - 2) * 0.32, b0 = fA(fA(J.peito.o, fM(J.peito.x, a * 1.3 * k)), fM(J.peito.z, 0.78 * k)); out.push(tubo(fA(b0, fM(J.peito.y, 0.9 * k)), fA(b0, fM(J.peito.y, -2.6 * k)), 0.09 * k, 0.09 * k, "escuro")); }
    for (const L of ["E", "D"]) for (let i = 0; i < 4; i++) { const a = J["tornozelo" + L], d = fRot(fA(J.frente, [0, -0.5, 0]), [0, 1, 0], (i - 1.5) * 0.95); out.push(tubo(a, fA(a, fM(fN(d), 1.7 * k)), 0.28 * k, 0.05 * k, "escuro")); }
    void P; return out; },
  /* mecha: capacete com viseira, peitoral, ombreiras, cinto e joelheiras; golem de pedra: placas lapidadas */
  armadura(J, o, P) { const k = J.k, out = [], pe = J.peito, cab = J.cabeca, pedra = o.estilo === "pedra", R = matQ(pe), Rc = matQ(cab), fac = q => pedra ? Object.assign(q, { facetas: 6, semente: out.length + 3 }) : q;
    if (pedra) { out.push(fac(elip(fA(pe.o, fM(pe.z, 0.35 * k)), [1.6 * k, 1.35 * k, 0.85 * k], null)), fac(elip(fA(cab.o, fM(cab.y, 0.55 * k)), [0.75 * k, 0.45 * k, 0.75 * k], null)));
      for (const L of ["E", "D"]) out.push(fac(elip(fA(J["ombro" + L], [0, 0.2 * k, 0]), [0.95 * k, 0.8 * k, 0.9 * k], null)), fac(elip(fL(J["cotovelo" + L], J["punho" + L], 0.5), [0.6 * k, 0.9 * k, 0.6 * k], null)), fac(elip(J["joelho" + L], [0.7 * k, 0.6 * k, 0.7 * k], null)), fac(elip(fL(J["quadril" + L], J["joelho" + L], 0.5), [0.75 * k, 1.0 * k, 0.75 * k], null)));
      return out; }
    out.push({ c: fA(pe.o, fM(pe.z, 0.55 * k)), h: [1.55 * k, 1.25 * k, 0.5 * k], R }, { c: fA(fA(pe.o, fM(pe.z, 0.75 * k)), fM(pe.y, -1.5 * k)), h: [1.1 * k, 0.5 * k, 0.35 * k], R });
    out.push({ c: fA(cab.o, fM(cab.y, 0.25 * k)), h: [1.05 * k, 1.1 * k, 1.15 * k], R: Rc }, { c: fA(fA(cab.o, fM(cab.z, 1.15 * k)), fM(cab.y, 0.1 * k)), h: [0.8 * k, 0.18 * k, 0.08 * k], R: Rc, cor: "claro" }, { c: fA(cab.o, fM(cab.y, 1.45 * k)), h: [0.12 * k, 0.4 * k, 0.6 * k], R: Rc, cor: "escuro" });
    for (const L of ["E", "D"]) { out.push(elip(fA(J["ombro" + L], [0, 0.35 * k, 0]), [1.0 * k, 0.75 * k, 1.0 * k], null), { c: J["joelho" + L], h: [0.55 * k, 0.6 * k, 0.55 * k], R: [1, 0, 0, 0, 1, 0, 0, 0, 1] }, tubo(J["cotovelo" + L], J["punho" + L], 0.55 * k, 0.5 * k), tubo(fL(J["quadril" + L], J["joelho" + L], 0.15), fL(J["quadril" + L], J["joelho" + L], 0.85), 0.68 * k, 0.6 * k), tubo(fL(J["joelho" + L], J["tornozelo" + L], 0.15), J["tornozelo" + L], 0.58 * k, 0.62 * k)); }
    out.push({ toro: true, c: J.pelve.o, Rm: 1.45 * k, rt: 0.3 * k, ra: 0.3 * k, R: ccRot(J.pelve.y), cor: "escuro" });
    void P; return out; },
  /* lençol de fantasma: um pano que cai da cabeça até abaixo da cintura, com barra ondulada e dois buracos de olho */
  lencol(J, o, P) { const k = J.k, cab = J.cabeca, out = [], fase = P.fase || 0, topo = fA(cab.o, fM(cab.y, 0.2 * k)), baixo = fA(J.pelve.o, [0, -(o.desce || 2.2) * k, 0]), Rb = 3.0 * k;
    out.push(elip(topo, [1.3 * k, 1.35 * k, 1.25 * k]), tubo(fA(topo, [0, -0.3 * k, 0]), fA(baixo, [0, 0.4 * k, 0]), 1.3 * k, Rb), elip(fA(baixo, [0, 0.35 * k, 0]), [Rb, 0.45 * k, Rb * 0.92]));
    /* barra ondulada: gomos que caem em volta */
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + fase, w = Math.sin(fase * 2 + i * 1.7) * 0.25; out.push(Object.assign(elip(fA(baixo, [Math.cos(a) * Rb * 0.9, (0.15 - (i % 2) * 0.25 - w * 0.5) * k, Math.sin(a) * Rb * 0.88]), [0.85 * k, 0.45 * k, 0.85 * k]), {})); }
    /* dobras do pano */
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + 0.4, d = [Math.cos(a), 0, Math.sin(a)]; out.push(tubo(fA(topo, fM(d, 1.0 * k)), fA(baixo, fA(fM(d, Rb * 0.97), [0, 0.3 * k, 0])), 0.12 * k, 0.3 * k)); }
    for (const sx of [1, -1]) out.push(elip(fA(fA(fA(cab.o, fM(cab.x, sx * 0.42 * k)), fM(cab.z, 1.2 * k)), fM(cab.y, 0.25 * k)), [0.22 * k, 0.32 * k, 0.12 * k], null, "escuro"));
    return out; },
  /* manto com capuz (banshee, ceifador, mago): capuz em volta da cabeça e um manto que cai dos ombros */
  manto(J, o, P) { const k = J.k, cab = J.cabeca, cs = J.costas, out = [], fase = P.fase || 0, baixo = (o.desce || 7) * k;
    out.push(Object.assign(elip(fA(fA(cab.o, fM(cab.z, -0.62 * k)), fM(cab.y, 0.25 * k)), [1.28 * k, 1.38 * k, 1.05 * k], null, "escuro"), { R: matQ(cab) }), Object.assign(elip(fA(fA(cab.o, fM(cab.z, 0.1 * k)), fM(cab.y, 0.95 * k)), [1.12 * k, 0.45 * k, 1.0 * k], null, "escuro"), { R: matQ(cab) }));
    for (const L of ["E", "D"]) { const s = L === "E" ? 1 : -1, om = fA(fA(J["ombro" + L], fM(J.frente, -0.4 * k)), [0, 0.25 * k, 0]); for (let i = 0; i < 4; i++) { const t = i / 3, b = fA(fL(om, fA(cs.o, fM(J.esq, s * 0.2 * k)), t * 0.7), fM(J.frente, -0.3 * k)), fim = fA(fA(b, [0, -baixo, 0]), fA(fM(J.esq, s * (0.6 + t * 0.4) * k), fM(J.frente, -(0.6 + Math.sin(fase + i) * 0.4) * k)));
        out.push(placa(b, fim, 1.25 * k, 0.12 * k, fS(fM(J.esq, s), fM(J.frente, 0.4)), "escuro")); } }
    return out; },
  /* esqueleto: costelas, pélvis e crânio marcados por cima do corpo magro */
  ossos(J, o, P) { const k = J.k, pe = J.peito, out = [];
    for (let i = 0; i < 6; i++) { const y = (0.35 - i * 0.4) * k, W = (1.05 - Math.abs(i - 2) * 0.07) * k * (J.B.chest || 1.3) / 1.3, pts = []; for (let j = 0; j <= 10; j++) { const a = (-0.95 + j / 10 * 1.9) * Math.PI / 2; pts.push(fA(fA(fA(pe.o, fM(pe.y, y - Math.abs(Math.sin(a)) * 0.25 * k)), fM(pe.x, Math.sin(a) * W * 1.05)), fM(pe.z, Math.cos(a) * 1.0 * k + 0.2 * k))); }
      for (const h of [-1, 1]) { const q = pts.slice(h < 0 ? 0 : 6, h < 0 ? 5 : 11); tuboLiso(out, q, () => 0.1 * k, "claro"); } }
    out.push(tubo(fA(pe.o, fA(fM(pe.y, 0.6 * k), fM(pe.z, 0.85 * k))), fA(pe.o, fA(fM(pe.y, -1.4 * k), fM(pe.z, 0.85 * k))), 0.12 * k, 0.1 * k, "claro"));
    const Lc = noQ(J.cabeca, k * J.hk); for (const sx of [1, -1]) out.push(elip(Lc([sx * 0.34, -0.2, 0.8]), [0.22 * k, 0.24 * k, 0.12 * k], null, "escuro"));
    out.push(elip(Lc([0, -0.62, 0.92]), [0.09 * k, 0.11 * k, 0.06 * k], null, "escuro"));
    void P; return out; },
  /* múmia: faixas em volta do tronco, braços, pernas e cabeça (anéis claros meio tortos) */
  faixas(J, o, P) { const k = J.k, out = [], seg = (a, b, r, n) => { for (let i = 0; i < n; i++) { const c = fL(a, b, (i + 0.5) / n), d = fN(fA(fS(b, a), [Math.sin(i * 2.1) * 0.15, 0, Math.cos(i * 1.7) * 0.15].map(v => v * Math.hypot(...fS(b, a))))); out.push({ toro: true, c, Rm: r, rt: 0.06 * k, ra: 0.12 * k, R: ccRot(d), cor: "claro" }); } };
    seg(fA(J.peito.o, fM(J.peito.y, 0.6 * k)), fA(J.pelve.o, fM(J.pelve.y, -0.3 * k)), 1.2 * k, 7);
    for (const L of ["E", "D"]) { seg(J["ombro" + L], J["cotovelo" + L], 0.52 * k, 3); seg(J["cotovelo" + L], J["punho" + L], 0.42 * k, 3); seg(J["quadril" + L], J["joelho" + L], 0.68 * k, 4); seg(J["joelho" + L], J["tornozelo" + L], 0.5 * k, 4); }
    seg(fA(J.cabeca.o, fM(J.cabeca.y, -0.6 * k)), fA(J.cabeca.o, fM(J.cabeca.y, 0.9 * k)), 1.0 * k * J.hk, 4);
    void P; return out; },
  /* homem-peixe: barbatanas nos antebraços e nas costas, pés de pato */
  nadadeiras(J, o, P) { const k = J.k, out = [];
    for (const L of ["E", "D"]) { const a = J["cotovelo" + L], b = J["punho" + L], fora = fN(fS(fL(a, b, 0.5), J.peito.o)); out.push(placa(fL(a, b, 0.2), fA(fL(a, b, 0.6), fM(fora, 0.9 * k)), 1.4 * k, 0.05 * k, fS(b, a), "claro"));
      const T = J["ponta" + L], fw = J["peFrente" + L] || J.frente; out.push(placa(fL(J["tornozelo" + L], T, 0.4), fA(T, fM(fw, 1.0 * k)), 1.6 * k, 0.06 * k, fN(fX([0, 1, 0], fw)), "claro")); }
    for (let i = 0; i < 4; i++) { const c = fA(J.costas.o, fM(J.costas.y, (0.8 - i * 0.8) * k)); out.push(placa(c, fA(c, fA(fM(J.frente, -1.0 * k), fM(J.costas.y, 0.4 * k))), 0.8 * k, 0.05 * k, J.costas.y, "claro")); }
    void P; return out; },
  /* corcunda (sineiro, bruxa velha): uma massa nas costas, logo abaixo da nuca */
  corcova(J, o, P) { const k = J.k, cs = J.costas; void P; return [Object.assign(elip(fA(fA(cs.o, fM(cs.y, 0.45 * k)), fM(J.frente, -0.15 * k)), [1.45 * k, 1.5 * k, 1.15 * k]), { R: matQ(cs) }), Object.assign(elip(fA(fA(cs.o, fM(cs.y, 1.2 * k)), fM(J.frente, -0.05 * k)), [1.05 * k, 0.9 * k, 0.85 * k]), { R: matQ(cs) })]; }
};

Object.assign(GER, GER2);
/* ===== FORMAS (os manequins a partir do humano) =====
   modo: "proporcao" | "baixo" (some as pernas; anexo apoia no chão ou flutua) | "soma" (acrescenta anexos) | "cabeca" (só a cabeça humana)
   apoio: "chao" (o ponto mais baixo do anexo encosta no chão), "flutua" (fica a "altura" R do chão), "pernas" (as pernas humanas continuam
   pisando). semBracos: os braços humanos somem (o anexo faz os braços). especies: variações prontas (proporção, cor, escala, anexos).
   post: postura base (graus, somada a qualquer pose: coluna, pescoco, cabeca, bracoFlex, bracoAbd, cotovelo, quadril, joelho, tornozelo).
   cabeca: escala da cabeça (grey, chibi, cabeça de bicho por cima). */
const CB = (estilo, x) => Object.assign({ ger: "cabecaBicho", estilo }, x || {}), AD = estilo => ({ ger: "adorno", estilo });
const FORMAS = {
  humano: { nome: "humanoide padrão", grupo: "Bípedes eretos", n: 1, modo: "proporcao", serve: "humano, gigante, titã, elfo, orc, vampiro, zumbi, androide",
    especies: { humano: {}, gigante: { tamanho: 3.5, params: { armLen: 1.05, shW: 1.9 }, post: { coluna: 6, pescoco: -4 } }, tita: { tamanho: 10, params: { armLen: 1.05, shW: 1.95, muscle: 0.7 }, post: { coluna: 4 } },
      elfo: { params: { legLen: 1.08, waist: 0.88 }, anexos: [AD("elfo")] }, orc: { params: { muscle: 0.85, shW: 1.98, neck: 1.2 }, cor: "#6a8a4a", post: { coluna: 10, pescoco: -8, bracoAbd: 6 }, anexos: [AD("presas")] },
      zumbi: { cor: "#8a9a7a", params: { muscle: 0.15, fat: 0.05 }, post: { coluna: 16, pescoco: -14, cabeca: 14, bracoFlex: 80, cotovelo: 12, quadril: 8, joelho: 14 } }, androide: { cor: "#b8bcc4", params: { muscle: 0.5, fat: 0.05 } } } },
  atarracado: { nome: "humanoide atarracado", grupo: "Bípedes eretos", n: 2, modo: "proporcao", params: { legLen: 0.72, armLen: 0.88, shW: 1.9, muscle: 0.6, fat: 0.3, waist: 1.02 }, cabeca: 1.15, serve: "anão, goblin, hobbit, gnomo, criança, chibi",
    especies: { anao: { tamanho: 0.72, params: { shW: 2.1, muscle: 0.8, fat: 0.4, waist: 1.1 }, cabeca: 1.12 }, goblin: { tamanho: 0.6, cor: "#6f9a3e", params: { muscle: 0.3, fat: 0.05, waist: 0.9, armLen: 1.08 }, cabeca: 1.4, post: { coluna: 22, pescoco: -18, quadril: 22, joelho: 30, bracoFlex: 16 }, anexos: [AD("goblin")] },
      hobbit: { tamanho: 0.62, params: { fat: 0.45, waist: 1.15 }, cabeca: 1.18 }, gnomo: { tamanho: 0.5, params: { legLen: 0.66 }, cabeca: 1.55, post: { coluna: 6 } }, chibi: { params: { legLen: 0.62, armLen: 0.78, muscle: 0.2 }, cabeca: 2.3 } } },
  esguio: { nome: "humanoide esguio", grupo: "Bípedes eretos", n: 3, modo: "proporcao", params: { legLen: 1.16, armLen: 1.12, shW: 1.58, muscle: 0.2, fat: 0.02, waist: 0.84, neckLen: 0.75 }, serve: "elfo alto, alienígena “grey”, slender, ente magro",
    especies: { elfoAlto: { tamanho: 1.12, anexos: [AD("elfo")] }, grey: { tamanho: 0.82, cor: "#9aa0a8", params: { armLen: 1.25, legLen: 1.0, neck: 0.55, shW: 1.45, muscle: 0 }, cabeca: 1.8 },
      slender: { tamanho: 1.35, cor: "#2a2a30", params: { armLen: 1.75, legLen: 1.5, neckLen: 1.0, shW: 1.5 }, cabeca: 0.92, post: { coluna: 4, bracoAbd: 3 } } } },
  brutamontes: { nome: "humanoide brutamontes", grupo: "Bípedes eretos", n: 4, modo: "proporcao", params: { armLen: 1.3, legLen: 0.86, shW: 2.15, muscle: 1, fat: 0.35, waist: 1.12, neck: 1.3 }, cabeca: 0.82, post: { coluna: 14, pescoco: -14, bracoAbd: 8 }, serve: "gorila, ogro, troll, yeti, pé-grande, golem",
    especies: { ogro: { tamanho: 1.6, cor: "#8a9a5a", params: { fat: 0.75, waist: 1.35 }, cabeca: 0.78, post: { coluna: 10, pescoco: -10, bracoAbd: 14 } }, troll: { tamanho: 1.8, cor: "#5a7a5a", params: { armLen: 1.5, legLen: 0.82 }, cabeca: 0.72, post: { coluna: 30, pescoco: -28, cabeca: -6, quadril: 14, joelho: 16, bracoFlex: 14, bracoAbd: 8 } },
      yeti: { tamanho: 1.5, cor: "#e8ecef", params: { armLen: 1.42, fat: 0.5 }, post: { coluna: 22, pescoco: -20, joelho: 10, quadril: 8, bracoAbd: 12 } }, peGrande: { tamanho: 1.4, cor: "#6a4a32", params: { armLen: 1.36 }, post: { coluna: 16, pescoco: -16, joelho: 8, bracoFlex: 6 } },
      gorila: { tamanho: 1.05, cor: "#3a3438", params: { armLen: 1.55, legLen: 0.72, fat: 0.4 }, cabeca: 0.8, post: { coluna: 48, pescoco: -44, quadril: 34, joelho: 38, bracoFlex: 46, bracoAbd: 10 } },
      golem: { tamanho: 1.9, cor: "#8a8478", params: { armLen: 1.25 }, cabeca: 0.65, post: { coluna: 8, pescoco: -10, bracoAbd: 14 }, anexos: [{ ger: "armadura", estilo: "pedra" }] } } },
  digitigrado: { nome: "humanoide de pernas de bicho", grupo: "Bípedes eretos", n: 5, modo: "baixo", apoio: "pernas", anexos: [{ ger: "pernasBicho" }], serve: "lobisomem, sátiro/fauno, homem-gato, minotauro",
    especies: { lobisomem: { tamanho: 1.25, cor: "#6a5a4a", params: { muscle: 0.95, shW: 2.05, armLen: 1.15, neck: 1.3 }, cabeca: 0.78, post: { coluna: 26, pescoco: -24, bracoAbd: 10, bracoFlex: 10 }, anexos: [{ ger: "pernasBicho", grossa: 1.25 }, { ger: "cauda", estilo: "lobo" }, CB("lobo")] },
      fauno: { params: { muscle: 0.5 }, anexos: [{ ger: "pernasBicho", pe: "casco" }, { ger: "cauda", estilo: "gato", comp: 3 }, AD("fauno")] },
      minotauro: { tamanho: 1.45, cor: "#5e3a2a", params: { muscle: 1, shW: 2.15, neck: 1.4 }, cabeca: 0.8, post: { coluna: 12, pescoco: -16 }, anexos: [{ ger: "pernasBicho", pe: "casco", grossa: 1.3 }, { ger: "cauda", estilo: "lobo", comp: 6 }, CB("touro")] },
      homemGato: { cor: "#d09a50", cabeca: 0.8, post: { coluna: 8, joelho: 6 }, anexos: [{ ger: "pernasBicho" }, { ger: "cauda", estilo: "gato" }, CB("gato")] } } },
  cauda: { nome: "humanoide com cauda", grupo: "Bípedes eretos", n: 6, modo: "soma", anexos: [{ ger: "cauda", estilo: "lagarto" }], serve: "homem-lagarto, kobold, dracônico, demônio, rei macaco",
    especies: { homemLagarto: { cor: "#5a8a4a", cabeca: 0.8, post: { coluna: 10, pescoco: -10 }, anexos: [{ ger: "cauda", estilo: "lagarto" }, CB("lagarto")] }, kobold: { tamanho: 0.65, cor: "#a05a3a", cabeca: 0.85, post: { coluna: 16, pescoco: -14, joelho: 18, quadril: 14 }, anexos: [{ ger: "cauda", estilo: "lagarto" }, CB("lagarto", { escala: 1.1 })] },
      draconico: { cor: "#8a3a3a", params: { muscle: 0.8, shW: 2 }, anexos: [{ ger: "cauda", estilo: "lagarto", comp: 11 }, AD("chifres")] }, demonio: { cor: "#8a2a2a", anexos: [{ ger: "cauda", estilo: "demonio" }, AD("chifres")] },
      reiMacaco: { cor: "#c8a060", params: { armLen: 1.12 }, post: { coluna: 10, joelho: 10, quadril: 8 }, anexos: [{ ger: "cauda", estilo: "macaco" }] }, kitsune: { anexos: [{ ger: "cauda", estilo: "raposa" }, AD("raposa")] } } },
  alado: { nome: "humanoide alado", grupo: "Bípedes eretos", n: 7, modo: "soma", anexos: [{ ger: "asas", estilo: "penas" }], serve: "anjo, demônio, fada, gárgula, harpia humanoide, tengu",
    especies: { anjo: { cor: "#eeeae0", anexos: [{ ger: "asas", estilo: "penas" }, AD("aureola")] }, demonioAlado: { cor: "#7a2a2a", anexos: [{ ger: "asas", estilo: "membrana" }, { ger: "cauda", estilo: "demonio" }, AD("chifres")] },
      fada: { tamanho: 0.12, anexos: [{ ger: "asas", estilo: "inseto", envergadura: 15 }, AD("elfo")] }, gargula: { cor: "#8a8a84", post: { coluna: 22, pescoco: -18, joelho: 18, quadril: 14, bracoAbd: 10 }, anexos: [{ ger: "asas", estilo: "membrana" }, { ger: "cauda", estilo: "demonio" }, AD("chifres")] },
      tengu: { cor: "#c84a3a", cabeca: 0.8, anexos: [{ ger: "asas", estilo: "penas", envergadura: 13 }, CB("corvo")] }, morcegoHumanoide: { cor: "#3a3036", cabeca: 0.8, post: { coluna: 12, pescoco: -10 }, anexos: [{ ger: "asas", estilo: "membrana", envergadura: 18 }, CB("morcego")] } } },
  bracos4: { nome: "humanoide de quatro braços", grupo: "Bípedes eretos", n: 8, modo: "soma", anexos: [{ ger: "bracos", pares: 1 }], serve: "divindade de vários braços, asura, alienígena, golem de guerra", especies: { quatroBracos: {}, asura: { cor: "#c8642c", params: { muscle: 0.8, shW: 2 } } } },
  bracos6: { nome: "humanoide de seis braços", grupo: "Bípedes eretos", n: 8, modo: "soma", anexos: [{ ger: "bracos", pares: 2 }], serve: "divindade de seis braços, guerreiro alienígena", especies: { seisBracos: {} } },
  naga: { nome: "naga / lâmia (cauda de serpente)", grupo: "Bípedes eretos", n: 9, modo: "baixo", apoio: "chao", anexos: [{ ger: "caudaSerpente" }], serve: "naga, lâmia, mulher-serpente", especies: { naga: { cor: "#5a8a5a" }, lamia: { cor: "#8a6a3a" } } },
  sereia: { nome: "sereia / tritão (cauda de peixe)", grupo: "Bípedes eretos", n: 10, modo: "baixo", apoio: "chao", anexos: [{ ger: "caudaPeixe" }], serve: "sereia, tritão, selkie de cauda", especies: { sereia: { cor: "#4a9a9a" }, tritao: { cor: "#3a6a9a", params: { muscle: 0.8, shW: 1.95 } } } },
  fantasma: { nome: "fantasma (sem pernas, flutua)", grupo: "Bípedes eretos", n: 11, modo: "baixo", apoio: "flutua", altura: 2.5, anexos: [{ ger: "caudaFumaca" }], post: { bracoAbd: 6, cabeca: 6 }, serve: "fantasma, gênio, espectro, banshee",
    especies: { fantasma: { cor: "#dfe6ee" }, genio: { cor: "#5a7ac8", params: { muscle: 0.7, shW: 1.95 }, post: {} }, espectro: { cor: "#3a3a44", post: { coluna: 10, pescoco: -8, bracoFlex: 30, bracoAbd: 10 } } } },
  cabecas2: { nome: "humanoide de duas cabeças", grupo: "Bípedes eretos", n: 12, modo: "soma", cabecas: 2, serve: "ettin, gigante de duas cabeças", especies: { ettin: { tamanho: 1.6, cor: "#8a7a5a", params: { shW: 2.3, muscle: 0.9, fat: 0.4 }, post: { coluna: 8, bracoAbd: 8 } } } },
  cabecas3: { nome: "humanoide de três cabeças", grupo: "Bípedes eretos", n: 12, modo: "soma", cabecas: 3, serve: "divindade de três rostos", especies: { tresRostos: { params: { shW: 2.1 } } } },
  kaiju: { nome: "kaiju ereto (cauda grossa)", grupo: "Bípedes inclinados", n: 17, modo: "baixo", apoio: "pernas", params: { armLen: 0.8, legLen: 0.95, shW: 2.0, muscle: 0.9, fat: 0.45, waist: 1.25, neck: 1.6 }, cabeca: 0.78, post: { coluna: 18, pescoco: -16, bracoFlex: 24, cotovelo: 40, bracoAbd: 10 }, tamanho: 25,
    anexos: [{ ger: "pernasBicho", grossa: 1.45 }, { ger: "cauda", estilo: "kaiju" }, CB("lagarto", { escala: 1.15 })], serve: "monstro gigante clássico, dinossauro de filme antigo", especies: { kaiju: { cor: "#4a5a4a" } } },
  centauro: { nome: "centauro (tronco humano sobre quadrúpede)", grupo: "Híbridos", n: 28, modo: "baixo", apoio: "chao", anexos: [{ ger: "animal", especie: "cavalo" }], serve: "centauro, taurocentauro, “leãotauro”",
    especies: { centauro: {}, taurocentauro: { anexos: [{ ger: "animal", especie: "boi" }] }, leaotauro: { anexos: [{ ger: "animal", especie: "leao" }] } } },
  aracne: { nome: "aracne / drider (tronco humano sobre aranha)", grupo: "Híbridos", n: 29, modo: "baixo", apoio: "chao", anexos: [{ ger: "aranha" }], serve: "aracne, drider, demônio-escorpião", especies: { aracne: { cor: "#4a3a44" }, drider: { cor: "#3a3a4a", params: { muscle: 0.7 } } } },
  esfinge: { nome: "corpo de animal com cabeça humana", grupo: "Híbridos", n: 34, modo: "cabeca", apoio: "chao", anexos: [{ ger: "animal", especie: "leao", junta: "queixo" }], serve: "esfinge, mantícora",
    especies: { esfinge: { cor: "#c8a060" }, manticora: { cor: "#a8643a", anexos: [{ ger: "animal", especie: "leao", junta: "queixo" }, { ger: "cauda", estilo: "escorpiao" }] } } },
  elemental: { nome: "elemental (base de fogo, água ou pedra)", grupo: "Amorfos", n: 63, modo: "baixo", apoio: "chao", anexos: [{ ger: "baseElemental", estilo: "fogo" }], serve: "elemental de fogo, de água, de pedra",
    especies: { elementalFogo: { cor: "#e06a2a", post: { bracoAbd: 18 } }, elementalAgua: { cor: "#3a8ac8", anexos: [{ ger: "baseElemental", estilo: "agua" }] }, elementalPedra: { cor: "#8a8478", tamanho: 1.4, params: { shW: 2.2, muscle: 1, armLen: 1.2 }, cabeca: 0.8, post: { coluna: 10, pescoco: -10, bracoAbd: 12 }, anexos: [{ ger: "baseElemental", estilo: "pedra" }, { ger: "armadura", estilo: "pedra" }] } } },
  ente: { nome: "árvore andante (ente)", grupo: "Plantas", n: 58, modo: "soma", params: { legLen: 1.1, armLen: 1.25, shW: 1.8, muscle: 0.5, waist: 1.05, neckLen: 0.5 }, cabeca: 0.9, post: { coluna: 6, bracoAbd: 10 }, tamanho: 2.2, anexos: [{ ger: "galhos" }], serve: "ente, homem-árvore, dríade",
    especies: { ente: { cor: "#7a5a3a" }, driade: { tamanho: 1, cor: "#8a9a5a", params: { legLen: 1.05, armLen: 1.05, shW: 1.6, muscle: 0.2, waist: 0.86, neckLen: 0.7 }, cabeca: 1, post: {}, anexos: [{ ger: "galhos", copa: 1 }, AD("elfo")] } } },
  mecha: { nome: "mecha humanoide", grupo: "Máquinas", n: 64, modo: "soma", params: { shW: 2.1, muscle: 0.8, fat: 0.2, waist: 0.95, armLen: 1.05 }, cabeca: 0.9, tamanho: 3, anexos: [{ ger: "armadura" }], serve: "robô gigante, armadura motorizada, golem de metal", especies: { mecha: { cor: "#b8bcc4" }, armaduraMotorizada: { tamanho: 1.15, cor: "#6a7a8a" } } },
  /* ---- manequins novos (69 em diante) ---- */
  pescocoLongo: { nome: "humanoide de pescoço longo", grupo: "Proporções extremas", n: 69, modo: "proporcao", params: { neckLen: 2.2, neck: 0.8 }, serve: "rokurokubi, homem-girafa, alienígena alto", especies: { pescocoLongo: {}, rokurokubi: { params: { neckLen: 3.0, neck: 0.7 }, post: { pescoco: 10 } }, homemGirafa: { cor: "#c8a060", tamanho: 1.15, params: { neckLen: 2.4, legLen: 1.2 } } } },
  bracosLongos: { nome: "humanoide de braços longos", grupo: "Proporções extremas", n: 70, modo: "proporcao", params: { armLen: 1.8, shW: 1.7 }, post: { bracoAbd: 5 }, serve: "tenaga (yokai), criatura de terror, primata", especies: { bracosLongos: {}, tenaga: { params: { armLen: 2.3, muscle: 0.2 }, post: { coluna: 12, pescoco: -10, bracoAbd: 8 } } } },
  doisCotovelos: { nome: "braços com dois cotovelos", grupo: "Proporções extremas", n: 71, modo: "soma", semBracos: true, params: { armLen: 1.15 }, anexos: [{ ger: "bracosForma", estilo: "articulado" }], serve: "alienígena, criatura de terror, inseto humanoide", especies: { doisCotovelos: {}, insetoide: { cor: "#5a6a3a", params: { muscle: 0.1, fat: 0, waist: 0.78 } } } },
  pernasLongas: { nome: "humanoide de pernas longas", grupo: "Proporções extremas", n: 72, modo: "proporcao", params: { legLen: 1.7 }, serve: "ashinaga (yokai), pernas de pau, gigante esguio", especies: { pernasLongas: {}, ashinaga: { params: { legLen: 2.3, armLen: 0.95 } } } },
  pernasAve: { nome: "pernas de ave (joelho invertido)", grupo: "Bípedes eretos", n: 73, modo: "baixo", apoio: "pernas", anexos: [{ ger: "pernasAve" }], serve: "homem-pássaro, galináceo humanoide, alienígena", especies: { homemPassaro: { cor: "#8a6a4a", cabeca: 0.8, anexos: [{ ger: "pernasAve" }, CB("corvo")] }, pernasDeAve: {} } },
  harpia: { nome: "harpia (braços-asas e pés de ave)", grupo: "Bípedes eretos", n: 74, modo: "baixo", apoio: "pernas", semBracos: true, anexos: [{ ger: "bracosForma", estilo: "asa" }, { ger: "pernasAve" }], serve: "harpia, homem-corvo, sirene grega", especies: { harpia: { cor: "#8a6a5a" }, homemCorvo: { cor: "#2a2a30", cabeca: 0.8, anexos: [{ ger: "bracosForma", estilo: "asa" }, { ger: "pernasAve" }, CB("corvo")] } } },
  corcunda: { nome: "corcunda", grupo: "Proporções extremas", n: 75, modo: "soma", post: { coluna: 36, pescoco: -34, cabeca: -6, joelho: 12, quadril: 8, bracoAbd: 6 }, anexos: [{ ger: "corcova" }], serve: "sineiro, bruxa velha, servo de castelo", especies: { corcunda: {}, bruxaVelha: { params: { muscle: 0.1, fat: 0.1 }, cabeca: 1.05 } } },
  rastejante: { nome: "rastejante (anda de quatro)", grupo: "Proporções extremas", n: 76, modo: "proporcao", params: { armLen: 1.35, legLen: 1.05, muscle: 0.1, fat: 0 }, post: { coluna: 62, pescoco: -58, cabeca: -20, quadril: 58, joelho: 70, bracoFlex: 70, bracoAbd: 14 }, serve: "criatura de terror, possuído, homem-aranha de pesadelo", especies: { rastejante: { cor: "#9a9a92" }, possuido: { cor: "#b8b0a8", params: { armLen: 1.5 } } } },
  bracosTentaculo: { nome: "braços de tentáculo", grupo: "Proporções extremas", n: 77, modo: "soma", semBracos: true, anexos: [{ ger: "bracosForma", estilo: "tentaculo" }], serve: "alienígena, cultista do mar, mutante", especies: { bracosTentaculo: { cor: "#7a5a8a" }, mutante: { cor: "#6a8a6a", params: { muscle: 0.8 } } } },
  cila: { nome: "pernas de tentáculo (cila)", grupo: "Bípedes eretos", n: 78, modo: "baixo", apoio: "chao", anexos: [{ ger: "tentaculos" }], serve: "cila, bruxa do mar, deus das profundezas", especies: { cila: { cor: "#7a4a6a" }, bruxaDoMar: { cor: "#5a4a7a", params: { fat: 0.45, waist: 1.1 } } } },
  semBracos: { nome: "sem braços", grupo: "Proporções extremas", n: 79, modo: "soma", semBracos: true, anexos: [{ ger: "bracosForma", estilo: "toco" }], serve: "estátua quebrada, boneco, criatura sem membros", especies: { semBracos: {}, estatua: { cor: "#d8d4c8" } } },
  cabecudo: { nome: "cabeça gigante / minúscula", grupo: "Proporções extremas", n: 80, modo: "proporcao", cabeca: 2.2, serve: "cabeçudo de carnaval, mascote, caricatura; cabeça de alfinete", especies: { cabecaGigante: { cabeca: 2.2, params: { legLen: 0.85 } }, cabecaMinuscula: { cabeca: 0.5, params: { neck: 0.8 } } } },
  lencol: { nome: "fantasma de lençol", grupo: "Bípedes eretos", n: 81, modo: "baixo", apoio: "flutua", altura: 1.5, semBracos: true, cabeca: 0.9, anexos: [{ ger: "lencol" }], serve: "fantasma de lençol, assombração de desenho, fantasia de Halloween", especies: { lencol: { cor: "#f2f2ee" } } },
  encapuzado: { nome: "espectro de manto (banshee, ceifador)", grupo: "Bípedes eretos", n: 82, modo: "baixo", apoio: "flutua", altura: 1.5, post: { coluna: 8, pescoco: -10, bracoFlex: 20, bracoAbd: 8 }, anexos: [{ ger: "caudaFumaca", comp: 7 }, { ger: "manto" }], serve: "banshee, ceifador, mago espectral, dementador", especies: { banshee: { cor: "#c8ccd8", params: { muscle: 0.1, fat: 0.05 } }, ceifador: { cor: "#2a2a30", params: { muscle: 0.05, fat: 0 } } } },
  esqueleto: { nome: "esqueleto", grupo: "Bípedes eretos", n: 83, modo: "soma", params: { muscle: 0, fat: 0, waist: 0.66, neck: 0.5, shW: 1.62, armThick: 0.55, thighThick: 0.55, hips: 0.95 }, cabeca: 0.95, anexos: [{ ger: "ossos" }], serve: "esqueleto, morto-vivo, lich", especies: { esqueleto: { cor: "#e8e2d0" }, lich: { cor: "#b8b4a8", anexos: [{ ger: "ossos" }, { ger: "manto", desce: 8 }] } } },
  mumia: { nome: "múmia", grupo: "Bípedes eretos", n: 84, modo: "soma", params: { muscle: 0.2, fat: 0.05 }, post: { coluna: 8, pescoco: -6, bracoFlex: 75, cotovelo: 8 }, anexos: [{ ger: "faixas" }], serve: "múmia, ferido enfaixado, homem invisível", especies: { mumia: { cor: "#c8b890" } } },
  cabecaAnimal: { nome: "humanoide com cabeça de bicho", grupo: "Bípedes eretos", n: 85, modo: "soma", cabeca: 0.8, anexos: [CB("chacal")], serve: "anúbis, homem-peixe, homem-raposa, deuses com cabeça de animal", especies: { anubis: { cor: "#3a3430", params: { muscle: 0.6, shW: 1.9 } },
      homemPeixe: { cor: "#4a7a6a", anexos: [CB("peixe"), { ger: "nadadeiras" }] }, homemRaposa: { cor: "#c8642c", anexos: [CB("raposa"), { ger: "cauda", estilo: "raposa" }] }, homemLobo: { cor: "#6a6a6a", anexos: [CB("lobo")] } } },
  ciclope: { nome: "ciclope (olho único)", grupo: "Bípedes eretos", n: 86, modo: "proporcao", params: { armLen: 1.2, legLen: 0.95, shW: 2.15, muscle: 0.9, fat: 0.35, waist: 1.12, neck: 1.3 }, cabeca: 0.95, post: { coluna: 10, pescoco: -10, bracoAbd: 8 }, tamanho: 2.4, anexos: [AD("olhoUnico")], serve: "ciclope, gigante de um olho", especies: { ciclope: { cor: "#a89070" } } },
  /* ---- rodada "todas as formas" (87 em diante) ---- */
  sirena: { nome: "sirena (tronco humano sobre ave)", grupo: "Híbridos", n: 87, modo: "baixo", apoio: "chao", anexos: [{ ger: "corpoAve" }], serve: "sirena grega, mulher-pássaro, alkonost", especies: { sirena: { cor: "#b07a5a" }, alkonost: { cor: "#c8a060", anexos: [{ ger: "corpoAve" }, AD("aureola")] } } },
  homemEscorpiao: { nome: "homem-escorpião", grupo: "Híbridos", n: 88, modo: "baixo", apoio: "chao", anexos: [{ ger: "escorpiao" }], serve: "homem-escorpião (Gilgamesh), demônio-escorpião", especies: { homemEscorpiao: { cor: "#7a4a2a", params: { muscle: 0.8 } } } },
  ictiocentauro: { nome: "ictiocentauro (centauro do mar)", grupo: "Híbridos", n: 89, modo: "baixo", apoio: "chao", anexos: [{ ger: "animal", especie: "cavalo", metade: "frente" }], serve: "ictiocentauro, hipocampo com tronco humano", especies: { ictiocentauro: { cor: "#3a7a8a" } } },
  centauroAlado: { nome: "centauro alado", grupo: "Híbridos", n: 90, modo: "baixo", apoio: "chao", anexos: [{ ger: "animal", especie: "cavalo", asas: "penas" }], serve: "centauro alado, pégaso-centauro", especies: { centauroAlado: { cor: "#c8b8a0" } } },
  lamassu: { nome: "animal alado com cabeça humana", grupo: "Híbridos", n: 91, modo: "cabeca", apoio: "chao", anexos: [{ ger: "animal", especie: "boi", junta: "queixo", asas: "penas" }], serve: "lamassu, shedu, esfinge alada", especies: { lamassu: { cor: "#c8b080" }, esfingeAlada: { cor: "#c8a060", anexos: [{ ger: "animal", especie: "leao", junta: "queixo", asas: "penas" }] } } },
  mapinguari: { nome: "mapinguari (olho único e boca na barriga)", grupo: "Folclore brasileiro", n: 92, modo: "baixo", apoio: "pernas", params: { armLen: 1.35, legLen: 0.9, shW: 2.15, muscle: 0.9, fat: 0.5, waist: 1.25, neck: 1.4 }, cabeca: 0.9, post: { coluna: 14, pescoco: -14, bracoAbd: 10 }, tamanho: 1.8, anexos: [AD("olhoUnico"), { ger: "bocaBarriga" }, { ger: "pernas2", estilo: "curupira" }], serve: "mapinguari, monstro peludo da Amazônia", especies: { mapinguari: { cor: "#5a4a3a" } } },
  kappa: { nome: "kappa (casco e prato na cabeça)", grupo: "Folclore japonês", n: 93, modo: "soma", params: { legLen: 0.78, armLen: 1.05, shW: 1.8, fat: 0.2 }, cabeca: 0.85, tamanho: 0.65, post: { coluna: 18, pescoco: -16, joelho: 20, quadril: 16 }, anexos: [CB("pato"), { ger: "kappa" }], serve: "kappa, homem-tartaruga", especies: { kappa: { cor: "#5a8a4a" }, homemTartaruga: { cor: "#6a8a3a", tamanho: 1, cabeca: 1, post: {}, anexos: [{ ger: "kappa" }] } } },
  elemental2: { nome: "elementais de ar, gelo, lava, sombra, raio e planta", grupo: "Amorfos", n: 94, modo: "baixo", apoio: "chao", anexos: [{ ger: "elemental2", estilo: "ar" }], serve: "elemental de ar (tornado), gelo, lava, sombra, raio, planta",
    especies: { elementalAr: { cor: "#c8dce8" }, elementalGelo: { cor: "#a8d0e8", anexos: [{ ger: "elemental2", estilo: "gelo" }] }, elementalLava: { cor: "#c85a2a", tamanho: 1.3, params: { muscle: 1, shW: 2.1 }, anexos: [{ ger: "elemental2", estilo: "lava" }] }, elementalSombra: { cor: "#2a2a34", post: { coluna: 8, bracoFlex: 30, bracoAbd: 12 }, anexos: [{ ger: "elemental2", estilo: "sombra" }] }, elementalRaio: { cor: "#e8d84a", post: { bracoAbd: 35 }, anexos: [{ ger: "elemental2", estilo: "raio" }] }, elementalPlanta: { cor: "#5a8a3a", anexos: [{ ger: "elemental2", estilo: "planta" }] } } },
  serafim: { nome: "serafim (seis asas)", grupo: "Bípedes eretos", n: 95, modo: "soma", anexos: [{ ger: "asas", estilo: "penas", pares: 3 }, AD("aureola")], serve: "serafim, querubim, anjo bíblico", especies: { serafim: { cor: "#f2ecd8" } } },
  xenomorfo: { nome: "xenomorfo (alienígena de crânio longo)", grupo: "Bípedes inclinados", n: 96, modo: "baixo", apoio: "pernas", params: { armLen: 1.3, legLen: 1.1, shW: 1.6, muscle: 0.3, fat: 0, waist: 0.7, armThick: 0.75, thighThick: 0.8 }, cabeca: 0.8, post: { coluna: 30, pescoco: -26, quadril: 14, joelho: 16, bracoFlex: 26, cotovelo: 50 }, anexos: [CB("xeno"), { ger: "cauda", estilo: "demonio", comp: 14 }, { ger: "tubosCostas" }, { ger: "pernasBicho" }], serve: "xenomorfo, alienígena de filme de terror", especies: { xenomorfo: { cor: "#2a2a30" } } },
  ciborgue: { nome: "ciborgue (meio máquina)", grupo: "Máquinas", n: 97, modo: "soma", semBracos: true, anexos: [{ ger: "boneco", estilo: "ciborgue" }, { ger: "bracos2", estilo: "canhao", lado: "D" }], serve: "ciborgue, exterminador, soldado biônico", especies: { ciborgue: { cor: "#b8a898", params: { muscle: 0.8 } } } },
  cabecaObjeto: { nome: "cabeça de objeto", grupo: "Bípedes eretos", n: 98, modo: "soma", cabeca: 0.75, anexos: [CB("abobora")], serve: "Jack o'lantern, cabeça de TV, motoqueiro de caveira em chamas", especies: { jack: { cor: "#d0782a" }, caveiraFogo: { cor: "#3a3030", anexos: [CB("caveira")] }, cabecaTV: { cor: "#8a8a92", anexos: [CB("tv")] } } },
  semCabeca: { nome: "sem cabeça", grupo: "Bípedes eretos", n: 99, modo: "soma", cabeca: 0.35, anexos: [{ ger: "semCabeca", naMao: true }], serve: "cavaleiro sem cabeça, dullahan", especies: { cavaleiroSemCabeca: { cor: "#3a3a44" }, dullahan: { cor: "#2a2a30", anexos: [{ ger: "semCabeca", naMao: true, fogo: true }] } } },
  cabecaSolta: { nome: "cabeça solta (voa sozinha)", grupo: "Folclore japonês", n: 100, modo: "soma", cabeca: 0.35, cabecaSolta: true, anexos: [{ ger: "semCabeca" }], serve: "nukekubi, cabeça voadora", especies: { nukekubi: {} } },
  argos: { nome: "muitos olhos", grupo: "Bípedes eretos", n: 101, modo: "soma", anexos: [{ ger: "olhos", n: 18 }], serve: "Argos, monstro de muitos olhos, demônio", especies: { argos: { cor: "#8a7a6a", tamanho: 1.6, params: { muscle: 0.8 } } } },
  gorgona: { nome: "gorgona (cabelo de serpentes)", grupo: "Bípedes eretos", n: 102, modo: "soma", anexos: [{ ger: "serpentes" }], serve: "Medusa, gorgona", especies: { medusa: { cor: "#7a9a6a" }, gorgonaNaga: { cor: "#5a8a5a", anexos: [{ ger: "serpentes" }, { ger: "caudaSerpente" }] } } },
  kemonomimi: { nome: "orelhas e cauda de bicho (kemonomimi)", grupo: "Bípedes eretos", n: 103, modo: "soma", anexos: [{ ger: "orelhas", estilo: "gato" }, { ger: "cauda", estilo: "gato" }], serve: "nekomimi, usagimimi, garota-lobo, kitsune de anime",
    especies: { nekomimi: {}, usagimimi: { anexos: [{ ger: "orelhas", estilo: "coelho" }] }, inumimi: { anexos: [{ ger: "orelhas", estilo: "lobo" }, { ger: "cauda", estilo: "lobo" }] }, kitsunemimi: { anexos: [{ ger: "orelhas", estilo: "raposa" }, { ger: "cauda", estilo: "raposa" }] } } },
  louvaDeus: { nome: "braços de foice (louva-a-deus)", grupo: "Proporções extremas", n: 104, modo: "soma", semBracos: true, cabeca: 0.8, post: { coluna: 10, bracoFlex: 60, cotovelo: 90 }, anexos: [{ ger: "bracos2", estilo: "foice" }, CB("mosca")], serve: "homem louva-a-deus, inseto guerreiro", especies: { homemLouvaDeus: { cor: "#6a9a3a" }, foiceHumana: { anexos: [{ ger: "bracos2", estilo: "foice" }] } } },
  pinca: { nome: "braços de pinça (caranguejo)", grupo: "Proporções extremas", n: 105, modo: "soma", semBracos: true, anexos: [{ ger: "bracos2", estilo: "pinca" }], serve: "homem-caranguejo, mutante do mar", especies: { homemCaranguejo: { cor: "#c8542c" } } },
  maosExtremas: { nome: "garras longas ou mãos gigantes", grupo: "Proporções extremas", n: 106, modo: "soma", anexos: [{ ger: "maos", estilo: "garras" }], serve: "garras de lâmina, monstro de mãos enormes", especies: { garrasLongas: {}, maosGigantes: { anexos: [{ ger: "maos", estilo: "gigantes" }] } } },
  oitoBracos: { nome: "oito braços", grupo: "Proporções extremas", n: 107, modo: "soma", anexos: [{ ger: "bracos", pares: 3 }], serve: "hecatônquiro, divindade de muitos braços", especies: { oitoBracos: { params: { shW: 2.1, muscle: 0.8 } } } },
  bracosMecanicos: { nome: "braços mecânicos nas costas", grupo: "Máquinas", n: 108, modo: "soma", anexos: [{ ger: "mecanicos" }], serve: "cientista de braços mecânicos, ciborgue", especies: { bracosMecanicos: {} } },
  saci: { nome: "saci (uma perna e gorro)", grupo: "Folclore brasileiro", n: 109, modo: "baixo", apoio: "pernas", params: { muscle: 0.4, fat: 0.05 }, tamanho: 0.75, anexos: [{ ger: "pernas2", estilo: "uma" }, { ger: "chapeu", estilo: "gorro", cachimbo: true }], serve: "saci-pererê", especies: { saci: { cor: "#4a3428" } } },
  curupira: { nome: "curupira (pés virados e cabelo de fogo)", grupo: "Folclore brasileiro", n: 110, modo: "baixo", apoio: "pernas", tamanho: 0.8, anexos: [{ ger: "pernas2", estilo: "curupira" }, { ger: "chapeu", estilo: "fogo" }], serve: "curupira, guardião da mata", especies: { curupira: { cor: "#8a5a3a" } } },
  pernaDePau: { nome: "perna de pau (pirata)", grupo: "Proporções extremas", n: 111, modo: "baixo", apoio: "pernas", anexos: [{ ger: "pernas2", estilo: "pau" }], serve: "pirata, veterano de guerra", especies: { pernaDePau: {} } },
  rodas: { nome: "rodas no lugar das pernas", grupo: "Máquinas", n: 112, modo: "baixo", apoio: "chao", anexos: [{ ger: "pernas2", estilo: "rodas" }], serve: "robô de rodas, androide de entrega", especies: { roboRodas: { cor: "#b8bcc4", cabeca: 0.75, anexos: [{ ger: "pernas2", estilo: "rodas" }, CB("robo")] }, humanoRodas: {} } },
  nuvem: { nome: "sobre uma nuvem", grupo: "Bípedes eretos", n: 113, modo: "baixo", apoio: "flutua", altura: 3, anexos: [{ ger: "pernas2", estilo: "nuvem" }], serve: "gênio da lâmpada, Sun Wukong na nuvem, deus do céu", especies: { genioNuvem: { cor: "#5a7ac8", params: { muscle: 0.7, shW: 1.95 } }, macacoNuvem: { cor: "#c8a060", anexos: [{ ger: "pernas2", estilo: "nuvem" }, { ger: "cauda", estilo: "macaco" }] } } },
  homemInseto: { nome: "tronco humano sobre seis patas", grupo: "Híbridos", n: 114, modo: "baixo", apoio: "chao", anexos: [{ ger: "pernas2", estilo: "inseto" }], serve: "centauro-inseto, rainha das formigas", especies: { homemInseto: { cor: "#5a4a3a" }, rainhaFormiga: { cor: "#8a3a2a", anexos: [{ ger: "pernas2", estilo: "inseto" }, AD("chifres")] } } },
  corpoExtremo: { nome: "corpos de proporção extrema", grupo: "Proporções extremas", n: 115, modo: "proporcao", serve: "sumô, fisiculturista, bebê, criança, idoso",
    especies: { sumo: { params: { fat: 1, muscle: 0.6, waist: 1.6, hips: 1.3, shW: 2.2, neck: 1.5, thighThick: 1.3, armThick: 1.25 }, post: { bracoAbd: 14, joelho: 6 }, tamanho: 1.1 }, fisiculturista: { params: { muscle: 1, fat: 0, shW: 2.35, waist: 0.82, armThick: 1.4, thighThick: 1.4, neck: 1.5 }, post: { bracoAbd: 18 } },
      bebe: { params: { legLen: 0.55, armLen: 0.72, fat: 0.7, muscle: 0, neck: 0.8 }, cabeca: 1.9, tamanho: 0.35 }, crianca: { params: { legLen: 0.85, armLen: 0.92, muscle: 0.1 }, cabeca: 1.35, tamanho: 0.6 }, idoso: { params: { muscle: 0.1, fat: 0.25 }, post: { coluna: 18, pescoco: -16, joelho: 10, quadril: 8, bracoFlex: 6 } } } },
  boneco: { nome: "bonecos e materiais", grupo: "Objetos vivos", n: 116, modo: "soma", anexos: [{ ger: "boneco", estilo: "articulado" }, CB("boneco")], cabeca: 0.75, serve: "boneco articulado de madeira, marionete, robô de desenho, astronauta, espantalho, homem invisível",
    especies: { bonecoArticulado: { cor: "#c8a878" }, marionete: { cor: "#c8a878", anexos: [{ ger: "boneco", estilo: "marionete" }, CB("boneco")] }, roboDesenho: { cor: "#b8bcc4", anexos: [{ ger: "boneco", estilo: "robo" }, CB("robo")] }, astronauta: { cor: "#eeeeea", params: { muscle: 0.8, fat: 0.4 }, anexos: [{ ger: "boneco", estilo: "astronauta" }, CB("capacete")] },
      espantalho: { cor: "#a8885a", post: { bracoAbd: 82, cabeca: 18, pescoco: 8 }, anexos: [{ ger: "boneco", estilo: "espantalho" }, CB("saco"), { ger: "chapeu", estilo: "palha" }] }, homemInvisivel: { cor: "#e8e2d8", cabeca: 1, anexos: [{ ger: "boneco", estilo: "invisivel" }] } } },
  bonecoNeve: { nome: "boneco de neve", grupo: "Objetos vivos", n: 117, modo: "baixo", apoio: "chao", semBracos: true, cabeca: 0.75, anexos: [{ ger: "boneco", estilo: "neve" }, CB("neve"), { ger: "bracosForma", estilo: "toco" }, { ger: "galhos", copa: 0 }], serve: "boneco de neve vivo", especies: { bonecoNeve: { cor: "#f2f4f6" } } },
  material: { nome: "corpo de cristal, metal ou pedra", grupo: "Objetos vivos", n: 118, modo: "soma", anexos: [{ ger: "cristais" }], serve: "homem de cristal, homem de metal, homem de pedra", especies: { corpoCristal: { cor: "#a8d8e8" }, corpoMetal: { cor: "#9aa0a8", params: { muscle: 0.8 }, anexos: [{ ger: "armadura" }] }, corpoPedra: { cor: "#8a8478", params: { muscle: 1, shW: 2.1 }, anexos: [{ ger: "armadura", estilo: "pedra" }] } } },
  mascote: { nome: "mascote (animal antropomórfico)", grupo: "Bípedes eretos", n: 119, modo: "soma", cabeca: 0.78, params: { fat: 0.35, muscle: 0.3 }, anexos: [CB("urso"), { ger: "cauda", estilo: "lobo", comp: 2 }], serve: "mascote de time, personagem de desenho, furry",
    especies: { mascoteUrso: { cor: "#8a5a3a" }, mascoteCoelho: { cor: "#e8e2d8", anexos: [CB("coelho"), { ger: "cauda", estilo: "raposa", comp: 1.2 }] }, mascotePorco: { cor: "#e8a8a0", anexos: [CB("porco"), { ger: "cauda", estilo: "macaco", comp: 2.5 }] }, mascoteRato: { cor: "#9a9aa0", anexos: [CB("rato"), { ger: "cauda", estilo: "macaco", comp: 8 }] },
      mascoteRaposa: { cor: "#d0782a", anexos: [CB("raposa"), { ger: "cauda", estilo: "raposa" }] }, mascoteGato: { cor: "#c8a060", anexos: [CB("gato"), { ger: "cauda", estilo: "gato" }] }, mascoteCachorro: { cor: "#b08a5a", anexos: [CB("cachorro"), { ger: "cauda", estilo: "lobo" }] }, mascoteTigre: { cor: "#e08a3a", anexos: [CB("tigre"), { ger: "cauda", estilo: "gato", comp: 7 }] },
      mascotePato: { cor: "#f0e8d0", anexos: [CB("pato"), { ger: "cauda", estilo: "raposa", comp: 1 }] }, mascoteSapo: { cor: "#6a9a4a", anexos: [CB("sapo")] }, mascoteTubarao: { cor: "#6a7a8a", anexos: [CB("tubarao"), { ger: "cauda", estilo: "lagarto", comp: 4 }] }, mascoteCavalo: { cor: "#8a6a4a", anexos: [CB("cavalo"), { ger: "cauda", estilo: "lobo", comp: 6 }] } } },
  cabecaAnimal2: { nome: "deuses e heróis com cabeça de bicho", grupo: "Bípedes eretos", n: 120, modo: "soma", cabeca: 0.8, anexos: [CB("falcao")], serve: "Hórus, Garuda, Tot, Sobek, Ganesha, homem-mosca, Cthulhu",
    especies: { horus: { cor: "#3a3430", params: { muscle: 0.6 } }, garuda: { cor: "#c8642c", anexos: [CB("falcao"), { ger: "asas", estilo: "penas" }] }, tot: { cor: "#3a3430", anexos: [CB("ibis")] }, sobek: { cor: "#4a6a4a", anexos: [CB("crocodilo"), { ger: "cauda", estilo: "lagarto" }] }, ganesha: { cor: "#9a8aa0", params: { fat: 0.6 }, anexos: [CB("elefante")], cabeca: 0.85 },
      homemMosca: { cor: "#3a4a3a", anexos: [CB("mosca"), { ger: "asas", estilo: "inseto" }] }, cthulhu: { cor: "#4a6a5a", tamanho: 3, anexos: [CB("polvo"), { ger: "asas", estilo: "membrana", envergadura: 14 }] }, homemTubarao: { cor: "#6a7a8a", params: { muscle: 0.9 }, anexos: [CB("tubarao")] } } }
};
const FM_EMPINA = { corpoInclina: 40, pescoco: 25, pernas: { de: [40, -100, 20], dd: [55, -110, 20], te: [-34, 0, 0], td: [-30, 0, 0] } }, FM_DEITA = { deitado: 1, pernas: { de: [75, -150, 40], dd: [70, -140, 30], te: [85, -120, 50], td: [80, -115, 45] } };
const FORMA_POSTURAS = {
  sereia: { sentada: { caudaPeixe: { dobra: 75 } }, "em-pe": { caudaPeixe: { dobra: 0, lado: 0 } }, nadando: { caudaPeixe: { dobra: -10, ondula: 18 }, altura: 6, params: { bodyPitch: 75 } }, "cauda-de-lado": { caudaPeixe: { dobra: 80, lado: 60 } }, deitada: { caudaPeixe: { dobra: 95, nadadeira: 0.3 } } },
  naga: { erguida: { caudaSerpente: { ergue: 6.5 } }, alta: { caudaSerpente: { ergue: 10 } }, baixa: { caudaSerpente: { ergue: 3.5 } }, enrolada: { caudaSerpente: { ergue: 5, enrola: 0.8, amplitude: 1.5 } }, bote: { caudaSerpente: { ergue: 11, amplitude: 1 } } },
  fantasma: { flutuando: { altura: 2.5 }, alto: { altura: 7 }, "rente-ao-chao": { altura: 0.5 }, "cauda-enrolada": { caudaFumaca: { dobra: 140, ondula: 25 } } },
  centauro: { parado: { animal: { animal: {} } }, empinado: { animal: { animal: FM_EMPINA }, params: { bodyPitch: -22 } }, deitado: { animal: { animal: FM_DEITA } }, coice: { animal: { animal: { corpoInclina: -12, pernas: { te: [-60, 30, 0], td: [-65, 30, 0] } } } }, "pata-levantada": { animal: { animal: { pernas: { de: [25, -80, 10] } } } } },
  esfinge: { sentada: { animal: { animal: { sentado: 1, corpoInclina: 38, pernas: { de: [-30, 0, 0], dd: [-30, 0, 0], te: [70, -150, 60], td: [70, -150, 60] } } } }, deitada: { animal: { animal: FM_DEITA } }, "em-pe": { animal: { animal: {} } } },
  aracne: { "patas-andando": { aranha: { patas: 1, fase: 0.3 } }, "patas-paradas": { aranha: { patas: 0 } } },
  alado: { "asas-fechadas": { asas: { abre: 0, bate: 0 } }, "asas-abertas": { asas: { abre: 1, bate: 20 } }, "asas-erguidas": { asas: { abre: 0.8, bate: 60 } }, "batendo-asas": { asas: { abre: 1, bate: -20 } } },
  cauda: { erguida: { cauda: { curva: 70 } }, baixa: { cauda: { curva: -50 } }, enrolada: { cauda: { curva: 220 } }, "de-lado": { cauda: { balanca: 50 } } },
  bracos4: { "bracos-abertos": { bracos: { abre: 45 } }, "bracos-juntos": { bracos: { abre: 0 } } }, bracos6: { "bracos-abertos": { bracos: { abre: 35 } }, "bracos-juntos": { bracos: { abre: 0 } } },
  elemental: { alto: { altura: 2 }, baixo: { altura: 0 } },
  doisCotovelos: { "bracos-dobrados": { bracosForma: { dobra: 70 } }, "bracos-esticados": { bracosForma: { dobra: 10 } } },
  bracosTentaculo: { enrolados: { bracosForma: { enrola: 260, ondula: 20 } }, soltos: { bracosForma: { enrola: 40, ondula: 25 } } },
  cila: { "tentaculos-abertos": { tentaculos: { abre: 1.4 } }, "tentaculos-juntos": { tentaculos: { abre: 0.6 } }, erguida: { tentaculos: { abre: 0.8 }, altura: 2 } },
  lencol: { flutuando: { altura: 1.5 }, alto: { altura: 5 } }, encapuzado: { flutuando: { altura: 1.5 }, alto: { altura: 5 } },
  digitigrado: { agachado: { params: { kneeFlexL: 50, kneeFlexR: 50, hipFlexL: 45, hipFlexR: 45 } } },
  harpia: { "asas-abertas": { params: { armAbdL: 88, armAbdR: 88, elbowL: 5, elbowR: 5 } }, "asas-erguidas": { params: { armAbdL: 140, armAbdR: 140, elbowL: 10, elbowR: 10 } }, "asas-fechadas": { params: { armAbdL: 8, armAbdR: 8, elbowL: 20, elbowR: 20 } } },
  pernasAve: { agachado: { params: { kneeFlexL: 50, kneeFlexR: 50, hipFlexL: 45, hipFlexR: 45 } } },
  sirena: { "asas-abertas": { corpoAve: { abre: 1 } }, "asas-fechadas": { corpoAve: { abre: 0 } } }, serafim: { "asas-abertas": { asas: { abre: 1, bate: 20 } }, "asas-cobrindo": { asas: { abre: 0.2, bate: 70 } } },
  nuvem: { alto: { altura: 7 }, baixo: { altura: 1 } }, elemental2: { alto: { altura: 2 }, baixo: { altura: 0 } }, saci: { pulando: { altura: 2.5, params: { kneeFlexL: 45, kneeFlexR: 45, hipFlexL: 35, hipFlexR: 35 } } },
  homemEscorpiao: { "ferrao-erguido": { escorpiao: { fase: 1.5 } } }, rodas: { andando: { pernas2: { fase: 1 } } }
};
const FORMA_SIN = { anao: "atarracado", "anão": "atarracado", goblin: "atarracado", hobbit: "atarracado", gnomo: "atarracado", chibi: "atarracado", elfo: "esguio", grey: "esguio", slender: "esguio", ogro: "brutamontes", troll: "brutamontes", yeti: "brutamontes", golem: "brutamontes",
  "pe-grande": "brutamontes", "pé-grande": "brutamontes", lobisomem: "digitigrado", fauno: "digitigrado", satiro: "digitigrado", "sátiro": "digitigrado", minotauro: "digitigrado", "homem-gato": "digitigrado", kobold: "cauda", demonio: "cauda", "demônio": "cauda", draconico: "cauda", "dracônico": "cauda",
  "homem-lagarto": "cauda", kitsune: "cauda", anjo: "alado", fada: "alado", gargula: "alado", "gárgula": "alado", tengu: "alado", asura: "bracos4", "quatro-bracos": "bracos4", "quatro-braços": "bracos4", "seis-bracos": "bracos6", "seis-braços": "bracos6", lamia: "naga", "lâmia": "naga",
  tritao: "sereia", "tritão": "sereia", "sereio": "sereia", genio: "fantasma", "gênio": "fantasma", espectro: "fantasma", banshee: "fantasma", ettin: "cabecas2", "duas-cabecas": "cabecas2", "tres-cabecas": "cabecas3", taurocentauro: "centauro", drider: "aracne", manticora: "esfinge", "mantícora": "esfinge",
  ent: "ente", driade: "ente", "dríade": "ente", robo: "mecha", "robô": "mecha", "godzilla": "kaiju", "monstro-gigante": "kaiju", "pescoco-longo": "pescocoLongo", "homem-girafa": "pescocoLongo", "bracos-longos": "bracosLongos", "dois-cotovelos": "doisCotovelos", "pernas-longas": "pernasLongas", "pernas-de-ave": "pernasAve", "homem-passaro": "pernasAve", "homem-corvo": "harpia",
  "corcunda": "corcunda", "bruxa-velha": "corcunda", "rastejante": "rastejante", possuido: "rastejante", "bracos-tentaculo": "bracosTentaculo", "bruxa-do-mar": "cila", "sem-bracos": "semBracos", "estatua": "semBracos", "cabecudo": "cabecudo", "cabeca-gigante": "cabecudo", "cabeca-minuscula": "cabecudo",
  "fantasma-de-lencol": "lencol", "lençol": "lencol", ceifador: "encapuzado", lich: "esqueleto", "múmia": "mumia", "anúbis": "anubis", "homem-peixe": "cabecaAnimal", "homem-raposa": "cabecaAnimal", "homem-lobo": "cabecaAnimal", gorila: "brutamontes", "ciclope": "ciclope", "cíclope": "ciclope", "harpia": "harpia", insetoide: "doisCotovelos", tenaga: "bracosLongos", ashinaga: "pernasLongas", rokurokubi: "pescocoLongo", cila: "cila", "mutante": "bracosTentaculo", "homem-escorpiao": "homemEscorpiao", "centauro-alado": "centauroAlado", "esfinge-alada": "lamassu", "mula": "rodas", "cavaleiro-sem-cabeca": "semCabeca", "medusa": "gorgona", "neko": "kemonomimi", "louva-a-deus": "louvaDeus", "homem-caranguejo": "pinca", "garras": "maosExtremas", "hecatonquiro": "oitoBracos",
  "perna-de-pau": "pernaDePau", "genio-nuvem": "nuvem", "sumô": "corpoExtremo", "sumo": "corpoExtremo", "bebê": "corpoExtremo", "bebe": "corpoExtremo", "criança": "corpoExtremo", "crianca": "corpoExtremo", "idoso": "corpoExtremo", "boneco-de-neve": "bonecoNeve", "boneco-de-madeira": "boneco", "espantalho": "boneco", "astronauta": "boneco", "invisivel": "boneco", "homem-invisivel": "boneco",
  "hórus": "cabecaAnimal2", "horus": "cabecaAnimal2", "garuda": "cabecaAnimal2", "sobek": "cabecaAnimal2", "ganesha": "cabecaAnimal2", "elemental-ar": "elemental2", "tornado": "elemental2", "jack": "cabecaObjeto", "abobora": "cabecaObjeto", "abóbora": "cabecaObjeto" };
const fmNorm = s => String(s || "").trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
/* "sereia", "tritao", "lobisomem", "kitsune"… → { forma, especie } */
function formaDe(nome) { const n = fmNorm(nome); if (!n) return null; if (FORMAS[n]) return { forma: n, especie: Object.keys(FORMAS[n].especies || {})[0] || null };
  for (const [f, F] of Object.entries(FORMAS)) for (const e of Object.keys(F.especies || {})) if (fmNorm(e) === n || fmNorm(e).replace(/-/g, "") === n.replace(/-/g, "")) return { forma: f, especie: e };
  const s = FORMA_SIN[n] || FORMA_SIN[String(nome || "").trim().toLowerCase()]; if (s) { const e = Object.keys(FORMAS[s].especies || {}).find(x => fmNorm(x) === n.replace(/-/g, "")) || Object.keys(FORMAS[s].especies || {})[0]; return { forma: s, especie: e || null }; } return null; }
/* a definição efetiva (forma + espécie) */
/* ===== PARTES (sistema combinável): cada anexo ocupa um LUGAR do corpo; "acrescenta" põe ou troca a parte daquele lugar, "tira" esvazia ===== */
const LUGAR_BAIXO = new Set(["pernasBicho", "pernasAve", "pernas2", "caudaPeixe", "caudaSerpente", "caudaFumaca", "baseElemental", "elemental2", "animal", "aranha", "tentaculos", "lencol", "corpoAve", "escorpiao"]);
const ADORNO_LUGAR = { chifres: "chifres", carneiro: "chifres", fauno: "chifres", elfo: "orelhas", goblin: "orelhas", raposa: "orelhas", presas: "boca", olhoUnico: "rosto", aureola: "aureola" };
const LUGAR_GER = { cabecaBicho: "cabeca", semCabeca: "cabeca", orelhas: "orelhas", chapeu: "chapeu", serpentes: "cabelo", olhos: "olhos", bocaBarriga: "barriga", kappa: "casco", cristais: "cristais", tubosCostas: "costas",
  galhos: "galhos", armadura: "armadura", manto: "manto", ossos: "ossos", faixas: "faixas", nadadeiras: "nadadeiras", corcova: "corcova", boneco: "boneco", asas: "asas", cauda: "cauda", bracos: "bracosExtras", bracosForma: "bracos", bracos2: "bracos", maos: "maos", mecanicos: "bracosCostas" };
function lugarDe(a) { if (!a) return null; if (LUGAR_BAIXO.has(a.ger)) return "baixo"; if (a.ger === "adorno") return ADORNO_LUGAR[a.estilo] || "adorno"; return LUGAR_GER[a.ger] || a.ger; }
/* apoio no chão de quem troca a parte de baixo */
function apoioDe(a) { if (!a) return null; if (a.ger === "caudaFumaca" || a.ger === "lencol" || (a.ger === "pernas2" && a.estilo === "nuvem")) return "flutua"; if (a.ger === "pernasBicho" || a.ger === "pernasAve" || (a.ger === "pernas2" && /^(uma|curupira|pau)$/.test(a.estilo || "uma"))) return "pernas"; return "chao"; }
/* nome da parte (texto) → anexo: "asas membrana", "cabeca touro", "pernas uma", "baixo sereia", "bracos foice"… */
const PARTES = {
  asas: { ger: "asas", estilo: "penas", estilos: ["penas", "membrana", "inseto"] }, "asas-seis": { ger: "asas", estilo: "penas", estilos: ["penas", "membrana"], extra: { pares: 3 } },
  cauda: { ger: "cauda", estilo: "lagarto", estilos: ["lagarto", "demonio", "macaco", "raposa", "gato", "lobo", "kaiju", "escorpiao"] },
  cabeca: { ger: "cabecaBicho", estilo: "lobo", estilos: ["lobo", "chacal", "raposa", "gato", "touro", "lagarto", "corvo", "morcego", "peixe", "urso", "coelho", "porco", "rato", "cachorro", "tigre", "cavalo", "elefante", "crocodilo", "falcao", "ibis", "tubarao", "sapo", "mosca", "polvo", "pato", "abobora", "caveira", "tv", "saco", "capacete", "neve", "xeno", "boneco", "robo"] },
  "sem-cabeca": { ger: "semCabeca", estilos: [] }, chifres: { ger: "adorno", estilo: "chifres", estilos: ["chifres", "carneiro", "fauno"] },
  orelhas: { ger: "orelhas", estilo: "gato", estilos: ["gato", "lobo", "raposa", "coelho", "urso", "rato", "elfo", "goblin"] }, presas: { ger: "adorno", estilo: "presas", estilos: [] }, "olho-unico": { ger: "adorno", estilo: "olhoUnico", estilos: [] }, aureola: { ger: "adorno", estilo: "aureola", estilos: [] },
  olhos: { ger: "olhos", estilos: [] }, "cabelo-serpentes": { ger: "serpentes", estilos: [] }, chapeu: { ger: "chapeu", estilo: "gorro", estilos: ["gorro", "palha", "bruxa", "fogo"] },
  "boca-barriga": { ger: "bocaBarriga", estilos: [] }, casco: { ger: "kappa", estilos: [] }, cristais: { ger: "cristais", estilos: [] }, "tubos-costas": { ger: "tubosCostas", estilos: [] },
  galhos: { ger: "galhos", estilos: [] }, armadura: { ger: "armadura", estilo: "metal", estilos: ["metal", "pedra"] }, manto: { ger: "manto", estilos: [] }, ossos: { ger: "ossos", estilos: [] }, faixas: { ger: "faixas", estilos: [] }, nadadeiras: { ger: "nadadeiras", estilos: [] }, corcova: { ger: "corcova", estilos: [] },
  boneco: { ger: "boneco", estilo: "articulado", estilos: ["articulado", "marionete", "robo", "astronauta", "espantalho", "invisivel", "ciborgue", "neve"] },
  "bracos-extras": { ger: "bracos", estilo: "4", estilos: ["4", "6", "8"] }, bracos: { ger: "bracosForma", estilo: "articulado", estilos: ["articulado", "tentaculo", "asa", "toco", "foice", "pinca", "canhao"] },
  maos: { ger: "maos", estilo: "garras", estilos: ["garras", "gigantes"] }, "bracos-mecanicos": { ger: "mecanicos", estilos: [] },
  pernas: { ger: "pernas2", estilo: "uma", estilos: ["bicho", "casco", "ave", "uma", "curupira", "pau", "rodas", "nuvem", "inseto"] },
  baixo: { ger: "caudaPeixe", estilo: "sereia", estilos: ["sereia", "naga", "fantasma", "tentaculos", "aranha", "escorpiao", "ave", "fogo", "agua", "pedra", "ar", "gelo", "lava", "sombra", "raio", "planta", "cavalo", "boi", "leao", "lencol"] }
};
const PARTE_SIN = { asa: "asas", rabo: "cauda", chifre: "chifres", orelha: "orelhas", olho: "olhos", "olho-único": "olho-unico", medusa: "cabelo-serpentes", serpentes: "cabelo-serpentes", "cabeça": "cabeca", "sem-cabeça": "sem-cabeca", "braços": "bracos", braco: "bracos", "braços-extras": "bracos-extras", "mãos": "maos", mao: "maos", perna: "pernas", "parte-baixo": "baixo", corpo: "baixo", "chapéu": "chapeu", gorro: "chapeu", halo: "aureola", "auréola": "aureola", serafim: "asas-seis", "seis-asas": "asas-seis" };
/* "asas", "membrana", { abre: 1 } → anexo { ger, estilo, … } (ou erro com o que existe) */
function parteDe(nome, estilo, valores) { const n = PARTE_SIN[nome] || nome, P = PARTES[n]; if (!P) throw new Error("Parte “" + nome + "” não existe. Há: " + Object.keys(PARTES).join(", ") + ".");
  let e = estilo || P.estilo; if (e && P.estilos.length && !P.estilos.includes(e)) throw new Error("A parte “" + n + "” não tem o estilo “" + e + "”. Há: " + P.estilos.join(", ") + ".");
  const a = Object.assign({ ger: P.ger }, P.extra || {}, valores || {}); if (e) a.estilo = e;
  if (n === "bracos-extras") { a.pares = { 4: 1, 6: 2, 8: 3 }[e] || 1; delete a.estilo; }
  if (n === "bracos" && /^(foice|pinca|canhao)$/.test(e)) a.ger = "bracos2";
  if (n === "orelhas" && /^(elfo|goblin)$/.test(e)) a.ger = "adorno";
  if (n === "pernas") { if (e === "bicho") { a.ger = "pernasBicho"; delete a.estilo; } else if (e === "casco") { a.ger = "pernasBicho"; a.pe = "casco"; delete a.estilo; } else if (e === "ave") { a.ger = "pernasAve"; delete a.estilo; } }
  if (n === "baixo") { const B = { sereia: ["caudaPeixe"], naga: ["caudaSerpente"], fantasma: ["caudaFumaca"], tentaculos: ["tentaculos"], aranha: ["aranha"], escorpiao: ["escorpiao"], ave: ["corpoAve"], fogo: ["baseElemental", "fogo"], agua: ["baseElemental", "agua"], pedra: ["baseElemental", "pedra"],
      ar: ["elemental2", "ar"], gelo: ["elemental2", "gelo"], lava: ["elemental2", "lava"], sombra: ["elemental2", "sombra"], raio: ["elemental2", "raio"], planta: ["elemental2", "planta"], cavalo: ["animal", null, "cavalo"], boi: ["animal", null, "boi"], leao: ["animal", null, "leao"], lencol: ["lencol"] }[e];
    a.ger = B[0]; delete a.estilo; if (B[1]) a.estilo = B[1]; if (B[2]) a.especie = B[2]; }
  return a; }
function formaDef(p) { if (!p || !p.forma || !FORMAS[p.forma]) return null; const F = FORMAS[p.forma], E = (F.especies || {})[p.formaEspecie] || {}, tira = new Set(p.formaTira || []), extras = (p.formaExtras || []).filter(a => a && a.ger);
  const base = (E.anexos || F.anexos || []).filter(a => !tira.has(lugarDe(a)) && !extras.some(x => lugarDe(x) === lugarDe(a)));
  const anexos = base.concat(extras).map(a => Object.assign({}, a, (p.formaAnexos || {})[a.ger] || {})), baixoX = extras.find(a => lugarDe(a) === "baixo");
  const modo = F.modo === "cabeca" ? "cabeca" : (F.modo === "baixo" && !tira.has("baixo")) || baixoX ? "baixo" : F.modo === "baixo" ? "soma" : F.modo;
  const semBracos = extras.some(a => lugarDe(a) === "bracos") || (!!(E.semBracos ?? F.semBracos) && !tira.has("bracos"));
  return { id: p.forma, especie: p.formaEspecie || null, nome: F.nome, modo, apoio: baixoX ? apoioDe(baixoX) : modo === "baixo" || modo === "cabeca" ? (E.apoio || F.apoio || "pernas") : "pernas", altura: baixoX ? (apoioDe(baixoX) === "flutua" ? 2 : 0) : E.altura ?? F.altura ?? 0, cabecas: E.cabecas || F.cabecas || 1, cabecaSolta: !!(E.cabecaSolta ?? F.cabecaSolta), semBracos, anexos }; }
/* o que o desenho e as cápsulas escondem */
function formaFlags(p) { const d = formaDef(p); if (!d) return null; return { semPernas: d.modo === "baixo" || d.modo === "cabeca", soCabeca: d.modo === "cabeca", semBracos: d.semBracos, cabecas: d.cabecas, cabecaSolta: d.cabecaSolta }; }
/* peças de um anexo no MUNDO */
function formaAnexoPartes(p, ground, a, pose) { const g = GER[a.ger]; if (!g) return []; const J = fmJuntas(p, ground); try { return g(J, a, pose || {}); } catch (e) { return []; } }
function formaAnexoGer(J, a, pose) { const g = GER[a.ger]; if (!g) return []; try { return g(J, a, pose || {}); } catch (e) { return []; } }
/* ponto mais baixo das peças (y do mundo) */
function fmBaixo(ps) { let m = 1e9; for (const b of ps) { const R = b.R || [1, 0, 0, 0, 1, 0, 0, 0, 1]; let e;
  if (b.cil) e = Math.abs(R[4]) * b.hh + Math.max(b.r, b.r1 || 0) * Math.hypot(R[3], R[5]); else if (b.esf) e = Array.isArray(b.r) ? Math.hypot(R[3] * b.r[0], R[4] * b.r[1], R[5] * b.r[2]) : b.r; else if (b.toro) e = (b.Rm + b.rt) * Math.hypot(R[3], R[5]) + b.rt; else if (b.h) e = Math.abs(R[3]) * b.h[0] + Math.abs(R[4]) * b.h[1] + Math.abs(R[5]) * b.h[2]; else e = 0;
  m = Math.min(m, b.c[1] - e); } return m; }
/* aplica a forma nos parâmetros (proporções e tamanho); devolve os parâmetros mudados */
function formaParams(forma, especie) { const F = FORMAS[forma]; if (!F) return {}; const E = (F.especies || {})[especie] || {}; const out = Object.assign({}, F.params || {}, E.params || {}, E.tamanho || F.tamanho ? { tamanho: E.tamanho || F.tamanho } : {});
  const post = Object.assign({}, F.post || {}, E.post || {}); out.fmPost = Object.keys(post).length ? post : undefined; out.fmCabeca = E.cabeca ?? F.cabeca ?? 1; return out; }
function formaCor(forma, especie) { const F = FORMAS[forma]; return F ? ((F.especies || {})[especie] || {}).cor || F.cor || null : null; }
export { PARTES as PARTES_FORMA, PARTE_SIN, parteDe, lugarDe, FORMA_POSTURAS, FORMAS, FORMA_SIN, formaDe, formaDef, formaFlags, formaAnexoPartes, formaAnexoGer, formaParams, formaCor, fmJuntas, fmBaixo };
