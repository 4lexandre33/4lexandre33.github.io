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
    pescoco: quadro(ch.A2, [0, F.yJ + 0.3, -0.46]), cabeca: quadro(ch.A3, [0, 0, 0.1]), B: F.B, A: armDims(p), Lg: legDims(p) };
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
const GER = {
  /* sereia / tritão: cauda de peixe com nadadeira larga no fim. dobra > 0 dobra a cauda para a frente (sentada no chão) */
  caudaPeixe(J, o, P) { const k = J.k, pel = J.pelve, B = J.B, n = 9, Ltot = (o.comp || 9.2) * k, seg = Ltot / n, r0 = Math.max(0.9, (B.hip || 1.1) * 0.95) * k;
    const pts = cadeia(fA(pel.o, fM(pel.y, -0.35 * k)), fM(pel.y, -1), n, seg, pel.x, (P.dobra ?? o.dobra ?? 75) * FM_D, pel.z, (P.lado || 0) * FM_D, (P.ondula || 0) * FM_D, P.fase || 0), out = [];
    for (let i = 0; i < n; i++) { const t = i / n, r = r0 * (1 - t * 0.78), r1 = r0 * (1 - (i + 1) / n * 0.78); out.push(tubo(pts[i], pts[i + 1], r, r1), elip(pts[i + 1], [r1 * 1.08, r1 * 1.08, r1 * 1.08])); }
    /* escamas: anéis claros a cada segmento */
    for (let i = 1; i < n; i += 2) { const r = r0 * (1 - i / n * 0.78); out.push({ toro: true, c: pts[i], Rm: r * 0.98, rt: r * 0.06, ra: r * 0.06, R: ccRot(fS(pts[i + 1], pts[i])), cor: "claro" }); }
    const fim = pts[n], dir = fN(fS(pts[n], pts[n - 1])), lat = pel.x, abre = 1 + (P.nadadeira || 0);
    for (const s of [1, -1]) out.push(placa(fim, fA(fA(fim, fM(lat, s * 2.4 * k * abre)), fM(dir, 1.8 * k)), 1.4 * k, 0.12 * k, fX(lat, dir).map(v => v), "claro"));
    out.push(placa(fA(pts[3], fM(dir, 0)), fA(pts[3], fM(fN(fX(dir, lat)), 1.2 * k)), 0.8 * k, 0.08 * k, dir, "claro"));
    return out; },
  /* naga / lâmia: desce da pelve, curva para trás e corre pelo chão em S */
  caudaSerpente(J, o, P) { const k = J.k, pel = J.pelve, B = J.B, r0 = Math.max(0.85, (B.hip || 1.1) * 0.9) * k, out = [], fr = J.frente, up = [0, 1, 0];
    const desce = Math.max(2, Math.min(16, P.ergue ?? o.ergue ?? 6.5)) * k, n1 = 5, pts = [fA(pel.o, fM(pel.y, -0.3 * k))]; let q = pts[0];
    for (let i = 1; i <= n1; i++) { const t = i / n1, ang = t * Math.PI / 2, d = fN(fA(fM(up, -Math.cos(ang)), fM(fr, -Math.sin(ang) * 0.9))); q = fA(q, fM(d, desce / n1 * 1.15)); pts.push(q); }
    const n2 = 16, seg = (o.comp || 24) * k / n2, amp = Math.max(0, Math.min(6, P.amplitude ?? 2.2)) * k, fase = P.fase || 0, base = q, lat = J.esq, enr = Math.max(0, Math.min(1, P.enrola || 0));
    if (enr > 0.05) { /* enrolada: espiral no chão em volta de um centro atrás da pessoa (raio diminui a cada volta) */
      const R0 = 3.4 * k, c0 = fA(base, fM(lat, R0)); let ang = Math.PI; const voltas = 0.8 + enr * 1.6, passo = voltas * Math.PI * 2 / n2;
      for (let i = 1; i <= n2; i++) { ang += passo; const rr = R0 * (1 - 0.55 * i / n2) , p2 = fA(c0, fA(fM(lat, Math.cos(ang) * rr), fM(fr, -Math.sin(ang) * rr))); pts.push([p2[0], base[1] + (i > n2 * 0.6 ? (i - n2 * 0.6) / n2 * r0 * 1.6 * enr : 0), p2[2]]); } }
    else for (let i = 1; i <= n2; i++) { const t = i / n2, w = Math.sin(fase + t * Math.PI * 2.2) * amp * (0.3 + t * 0.7); q = fA(fA(base, fM(fM(fr, -1), seg * i)), fM(lat, w)); pts.push([q[0], base[1], q[2]]); }
    for (let i = 0; i < pts.length - 1; i++) { const t = i / (pts.length - 1), r = r0 * (1 - t * 0.85), r1 = r0 * (1 - (i + 1) / (pts.length - 1) * 0.85); out.push(tubo(pts[i], pts[i + 1], r, r1), elip(pts[i + 1], [r1, r1, r1])); }
    for (let i = 2; i < pts.length - 1; i += 2) { const t = i / (pts.length - 1), r = r0 * (1 - t * 0.85); out.push(elip(fA(pts[i], fM(up, -r * 0.55)), [r * 0.9, r * 0.25, r * 0.9], null, "claro")); }
    return out; },
  /* fantasma, gênio, espectro: cauda de fumaça afunilada que se enrola no fim */
  caudaFumaca(J, o, P) { const k = J.k, pel = J.pelve, B = J.B, n = 8, r0 = Math.max(1, (B.hip || 1.1) * 1.05) * k;
    const pts = cadeia(fA(pel.o, fM(pel.y, -0.2 * k)), fM(pel.y, -1), n, (o.comp || 8) * k / n, pel.x, (P.dobra ?? 55) * FM_D, pel.z, (P.lado || 0) * FM_D, (P.ondula ?? 10) * FM_D, P.fase || 0), out = [];
    for (let i = 0; i < n; i++) { const t = i / n, r = r0 * (1 - t * 0.9), r1 = r0 * (1 - (i + 1) / n * 0.9); out.push(tubo(pts[i], pts[i + 1], r, r1), elip(pts[i], [r * 1.1, r * 0.75, r * 1.1])); }
    for (let i = 0; i < 6; i++) { const a = i * 1.05 + (P.fase || 0), c = fA(pts[Math.min(n, 1 + (i % 4))], [Math.cos(a) * r0 * 1.4, -i * 0.3 * k, Math.sin(a) * r0 * 1.4]); out.push(elip(c, [0.35 * k, 0.35 * k, 0.35 * k], null, "claro")); }
    return out; },
  /* elemental: base que nasce da cintura e se alarga até o chão (fogo: línguas; água: onda; pedra: blocos) */
  baseElemental(J, o, P) { const k = J.k, pel = J.pelve, out = [], est = o.estilo || "fogo", h = (o.alt || 8.5) * k, n = 7, fr = J.frente, lat = J.esq;
    for (let i = 0; i <= n; i++) { const t = i / n, c = fA(pel.o, [0, -h * t, 0]), r = (1.1 + t * 2.6) * k;
      if (est === "pedra") out.push({ c, h: [r * 0.75, h / n * 0.6, r * 0.7], R: ccRot([Math.sin(i * 1.7) * 0.2, 1, Math.cos(i * 1.3) * 0.2]) });
      else out.push(elip(c, [r, h / n * 0.85, r * (est === "agua" ? 1 : 0.9)])); }
    const nl = est === "fogo" ? 8 : est === "agua" ? 6 : 5;
    for (let i = 0; i < nl; i++) { const a = i / nl * Math.PI * 2 + (P.fase || 0), b = fA(pel.o, [Math.cos(a) * 2.2 * k, -h * 0.45, Math.sin(a) * 2.2 * k]);
      if (est === "fogo") out.push(tubo(b, fA(b, [Math.cos(a) * 0.8 * k, 2.6 * k + (i % 3) * 0.8 * k, Math.sin(a) * 0.8 * k]), 0.6 * k, 0.05 * k, "claro"));
      else if (est === "agua") out.push({ toro: true, c: fA(pel.o, [0, -h * (0.25 + i * 0.12), 0]), Rm: (1.6 + i * 0.5) * k, rt: 0.2 * k, ra: 0.2 * k, R: ccRot([0, 1, 0]), cor: "claro" });
      else out.push({ c: fA(b, [Math.cos(a) * 1.4 * k, -h * 0.35, Math.sin(a) * 1.4 * k]), h: [0.9 * k, 0.7 * k, 0.8 * k], R: ccRot([Math.cos(a), 1, Math.sin(a)]) }); }
    void fr; void lat; return out; },
  /* centauro, taurocentauro, esfinge, mantícora: corpo de quadrúpede SEM cabeça; a âncora (base do pescoço ou topo) vai na junta */
  animal(J, o, P) { const k = J.k, esp = qdEspecie(o.especie || "cavalo"), E = QD_ESPECIES[esp] || QD_ESPECIES.cavalo, esc = (o.escala || 1) * k;
    const ob = { tipo: "animal", animal: { especie: esp, escala: esc, pose: Object.assign({}, P.animal || {}), semCabeca: true }, larg: 1, prof: 1, alt: 1 };
    const partes = qdPartes(ob), S = qdEsqueleto(ob), dy = partes.dy || 0, anc = o.ancora === "topo" ? S.nTopo : S.nBase, A = [anc[0], anc[1] + dy, anc[2] + (o.recuo || 0) * esc];
    const junta = o.junta === "pescoco" ? J.pescoco : J.pelve, g = Math.atan2(J.frente[0], J.frente[2]), c = Math.cos(g), s = Math.sin(g);
    const Ry = [c, 0, s, 0, 1, 0, -s, 0, c], mm = (Rm, R) => [0, 1, 2].flatMap(i => [0, 1, 2].map(j => Rm[i * 3] * R[j] + Rm[i * 3 + 1] * R[3 + j] + Rm[i * 3 + 2] * R[6 + j]));
    const pos = v => { const l = fS(v, A); return fA(junta.o, [l[0] * c + l[2] * s, l[1], -l[0] * s + l[2] * c]); };
    void E; return partes.map(b => Object.assign({}, b, { c: pos(b.c), R: mm(Ry, b.R || [1, 0, 0, 0, 1, 0, 0, 0, 1]) })); },
  /* aracne / drider: abdômen atrás, cefalotórax sob a cintura e 8 patas com os joelhos acima do corpo */
  aranha(J, o, P) { const k = J.k * (o.escala || 1), pel = J.pelve, fr = J.frente, lat = J.esq, up = [0, 1, 0], out = [];
    const cef = fA(pel.o, fA(fM(up, -1.3 * k), fM(fr, -0.4 * k))), abd = fA(cef, fA(fM(fr, -5.2 * k), fM(up, 0.6 * k)));
    out.push(elip(cef, [2.4 * k, 1.6 * k, 2.6 * k], fr), elip(abd, [3.4 * k, 3 * k, 4.4 * k], fN(fA(fr, fM(up, 0.25)))), elip(fA(abd, fA(fM(fr, -3.6 * k), fM(up, -0.6 * k))), [0.5 * k, 0.5 * k, 0.6 * k], null, "escuro"));
    for (let i = 0; i < 4; i++) for (const s of [1, -1]) { const a = (-50 + i * 33) * FM_D, rad = fN(fA(fM(lat, s * Math.cos(a)), fM(fr, Math.sin(a)))), base = fA(cef, fM(rad, 2 * k));
      const ab = (P.patas || 0) * Math.sin((P.fase || 0) + i * 1.6 + (s > 0 ? 0 : Math.PI)) * 0.25, joe = fA(fA(base, fM(rad, (4.2 + i * 0.2) * k)), fM(up, (3.2 - ab * 4) * k)), pe = fA(fA(base, fM(rad, (9.2 - Math.abs(i - 1.5) * 0.4) * k)), fM(up, -7.2 * k));
      const mid = fA(fL(joe, pe, 0.45), fM(rad, 0.8 * k)); out.push(tubo(base, joe, 0.42 * k, 0.32 * k), elip(joe, [0.36 * k, 0.36 * k, 0.36 * k]), tubo(joe, mid, 0.32 * k, 0.24 * k), tubo(mid, pe, 0.24 * k, 0.08 * k)); }
    return out; },
  /* pernas de bicho (lobisomem, fauno, minotauro, homem-gato): coxa, canela que vai para trás até o jarrete, metatarso até a pata */
  pernasBicho(J, o, P) { const k = J.k, out = [], casco = o.pe === "casco";
    for (const L of ["E", "D"]) { const H = J["quadril" + L], K = J["joelho" + L], A = J["tornozelo" + L], T = J["ponta" + L], fw = J["peFrente" + L] || J.frente, Lc = Math.hypot(...fS(A, K));
      const chao = Math.min(T[1], J["calcanhar" + L][1]), pata = [fL(A, T, 0.55)[0], chao + 0.25 * k, fL(A, T, 0.55)[2]], jar = fA(fA(fL(K, pata, 0.5), fM(fw, -0.42 * Lc)), [0, 0.12 * Lc, 0]);
      const rc = J.Lg.k * 0.58 * k; out.push(tubo(H, K, rc * 1.0, rc * 0.7), elip(K, [rc * 0.72, rc * 0.72, rc * 0.72]), tubo(K, jar, rc * 0.7, rc * 0.42), elip(jar, [rc * 0.42, rc * 0.42, rc * 0.42]), tubo(jar, pata, rc * 0.4, rc * 0.3));
      if (casco) out.push({ cil: true, c: fA(pata, [0, 0.05 * k, 0]), r: rc * 0.48, r1: rc * 0.4, hh: 0.3 * k, R: ccRot([0, 1, 0]), cor: "escuro" });
      else { out.push(elip(fA(pata, fM(fw, 0.25 * k)), [rc * 0.55, rc * 0.32, rc * 0.75], fw)); for (const d of [-1, 0, 1]) { const lado = fN(fX([0, 1, 0], fw)); out.push(elip(fA(fA(pata, fM(fw, 0.85 * k)), fM(lado, d * 0.28 * k)), [0.16 * k, 0.14 * k, 0.24 * k], null, "escuro")); } } }
    return out; },
  /* cauda humana (lagarto, demônio, macaco, raposa, gato, kaiju, escorpião) */
  cauda(J, o, P) { const k = J.k, pel = J.pelve, est = o.estilo || "lagarto", out = [], cfg = { lagarto: [9, 0.75, 0.08, 25], demonio: [10, 0.32, 0.16, 20], macaco: [11, 0.22, 0.16, 70], raposa: [8, 0.45, 0.3, 10], gato: [8, 0.2, 0.16, 50], kaiju: [16, 2.6, 0.5, 55], escorpiao: [12, 0.5, 0.3, 160], lobo: [7, 0.4, 0.25, 10] }[est] || [9, 0.6, 0.1, 0];
    const [Lc, r0, r1, curva] = cfg, n = 10, base = fA(fA(pel.o, fM(pel.z, -1.0 * k)), fM(pel.y, -0.5 * k)), d0 = fN(fA(fM(pel.z, -1), fM(pel.y, est === "kaiju" ? -0.9 : -0.6)));
    const pts = cadeia(base, d0, n, (o.comp || Lc) * k / n, J.esq, ((P.curva ?? curva) * FM_D), [0, 1, 0], (P.balanca || 0) * FM_D, (P.ondula || 0) * FM_D, P.fase || 0);
    for (let i = 0; i < n; i++) { const t = i / n, ra = (r0 + (r1 - r0) * t) * k * (est === "raposa" ? 1 + Math.sin(t * Math.PI) * 1.4 : 1), rb = (r0 + (r1 - r0) * (i + 1) / n) * k * (est === "raposa" ? 1 + Math.sin((i + 1) / n * Math.PI) * 1.4 : 1);
      out.push(tubo(pts[i], pts[i + 1], ra, rb)); if (est === "escorpiao" || est === "kaiju" && i % 2 === 0) out.push(elip(pts[i + 1], [rb * 1.15, rb * 1.15, rb * 1.15])); }
    const fim = pts[n], dir = fN(fS(pts[n], pts[n - 1]));
    if (est === "demonio") out.push(placa(fim, fA(fim, fM(dir, 0.9 * k)), 0.9 * k, 0.1 * k, J.esq, "escuro"));
    if (est === "escorpiao") out.push(tubo(fim, fA(fim, fM(fN(fA(dir, [0, -0.8, 0])), 1.4 * k)), 0.3 * k, 0.04 * k, "escuro"));
    if (est === "macaco" || est === "gato" || est === "lobo") out.push(elip(fim, [r1 * k * 1.2, r1 * k * 1.2, r1 * k * 1.2]));
    return out; },
  /* asas nas costas: penas (anjo, tengu), membrana (demônio, gárgula, morcego) ou inseto (fada, libélula) */
  asas(J, o, P) { const k = J.k, cs = J.costas, out = [], est = o.estilo || "penas", env = (o.envergadura || (est === "inseto" ? 10 : est === "membrana" ? 22 : 26)) * k, ab = Math.max(0, Math.min(1, P.abre ?? 0.75)), bt = P.bate ?? 30;
    const fw = J.frente, up = cs.y, lat = cs.x;
    for (const s of [1, -1]) { const omb = fA(fA(cs.o, fM(lat, s * 0.65 * k)), fM(up, 0.4 * k));
      if (est === "penas") { const Lw = env / 2, dobr = fN(fA(fA(fM(up, 0.9), fM(fw, -0.55)), fM(lat, s * 0.2))), aber = fN(fA(fM(lat, s), fM(up, 0.4)));
        let a = fN(fA(fM(dobr, 1 - ab), fM(aber, ab))); a = fN(fRot(a, fw, s * (bt - 30) * FM_D * 0.6));
        let v = fN(fX(fw, a)); if (v[1] > 0) v = fM(v, -1); v = fN(fA(v, fM(fw, -0.25 * (1 - ab))));
        const cot = fA(fA(omb, fM(a, 0.36 * Lw)), fM(v, -0.04 * Lw)), pun = fA(omb, fM(a, 0.66 * Lw));
        out.push(tubo(omb, cot, 0.3 * k, 0.24 * k), tubo(cot, pun, 0.24 * k, 0.16 * k), elip(cot, [0.28 * k, 0.28 * k, 0.28 * k]));
        out.push(placa(omb, pun, 0.32 * Lw, 0.1 * k, v, "claro"));
        for (let i = 0; i < 8; i++) { const t = i / 7, dir = fN(fA(fM(a, Math.cos(t * 1.25)), fM(v, Math.sin(t * 1.25)))), L2 = Lw * (0.5 - t * 0.12); out.push(placa(pun, fA(pun, fM(dir, L2)), 0.09 * Lw, 0.06 * k, fN(fX(dir, fw)), "claro")); }
        for (let i = 0; i < 6; i++) { const b0 = fL(omb, pun, 0.15 + i * 0.15), dir = fN(fA(v, fM(a, 0.25))), L2 = Lw * (0.32 + i * 0.03); out.push(placa(b0, fA(b0, fM(dir, L2)), 0.11 * Lw, 0.06 * k, a, "claro")); } }
      else if (est === "membrana") { const sobe = d => fN(fA(fM(d, Math.cos(bt * FM_D)), fM(up, Math.sin(bt * FM_D)))), abr = sobe(fN(fA(fM(lat, s), fM(fw, -0.2)))), dob = fN(fA(fM(up, 0.6), fA(fM(fw, -0.6), fM(lat, s * 0.25))));
        const d1 = fN(fA(fM(dob, 1 - ab), fM(abr, ab))), cot = fA(omb, fM(d1, env * 0.2)), d2 = fN(fA(fM(fN(fA(up, fM(fw, -0.3))), 1 - ab), fM(sobe(fN(fA(fM(lat, s), fM(up, 0.35)))), ab))), pun = fA(cot, fM(d2, env * 0.18));
        out.push(tubo(omb, cot, 0.32 * k, 0.24 * k, "escuro"), tubo(cot, pun, 0.24 * k, 0.16 * k, "escuro"), elip(cot, [0.3 * k, 0.3 * k, 0.3 * k], null, "escuro"));
        const dedos = [0, 1, 2, 3].map(i => { const dd = fN(fA(fM(d2, 1 - i * 0.28), fM(fN(fA(fM(up, -1), fM(fw, -0.4))), i * 0.32 * (0.4 + ab)))), pt = fA(pun, fM(dd, env * (0.3 - i * 0.03))); out.push(tubo(pun, pt, 0.13 * k, 0.05 * k, "escuro")); return pt; });
        out.push(tubo(pun, fA(pun, fM(d2, 0.9 * k)), 0.14 * k, 0.04 * k, "escuro"));
        /* membrana: leque de tiras estreitas do punho até a borda entre as pontas dos dedos (e do último dedo até o flanco) */
        const borda = [...dedos, fA(fA(omb, fM(up, -4.5 * k)), fM(fw, -0.6 * k))];
        for (let i = 0; i < borda.length - 1; i++) for (let f = 0; f < 4; f++) { const t0 = fL(borda[i], borda[i + 1], (f + 0.5) / 4), L2 = Math.hypot(...fS(borda[i + 1], borda[i])) / 4, ori = i === borda.length - 2 ? fL(pun, omb, (f + 0.5) / 4 * 0.9) : pun;
          out.push(placa(ori, fL(ori, t0, 0.97), L2 * 1.15, 0.05 * k, fS(borda[i + 1], borda[i]))); } }
      else { for (const [i, an, L2] of [[0, 18, 1], [1, -22, 0.82]]) { const d = fN(fRot(fA(fM(lat, s), fM(up, 0.15)), fw, s * (an + bt * 0.3) * FM_D)), dd = fN(fA(fM(d, ab), fM(fN(fA(fM(fw, -1), fM(up, 0.3))), 1 - ab))), c = fA(omb, fM(dd, env * 0.25 * L2));
          out.push(Object.assign(elip(c, [env * 0.25 * L2, 0.05 * k, env * 0.09 * L2], null, "claro"), { R: (() => { const X = dd, Y = fN(fX(fw, X)), Z = fX(X, Y); return [X[0], Y[0], Z[0], X[1], Y[1], Z[1], X[2], Y[2], Z[2]]; })() })); void i; } } }
    return out; },
  /* braços extras (4 ou 6 braços): copiam a pose dos braços de cima, mais abaixo e um pouco abertos (pose própria com "abre") */
  bracos(J, o, P) { const k = J.k, out = [], pares = o.pares || 1, rk = J.A.k;
    for (let j = 1; j <= pares; j++) for (const L of ["E", "D"]) { const s = L === "E" ? 1 : -1, desce = fM(J.peito.y, -(1.35 * j) * k), abre = ((P.abre ?? 14) * j) * FM_D;
      const Sh = fA(J["ombro" + L], desce), e0 = fS(J["cotovelo" + L], J["ombro" + L]), w0 = fS(J["punho" + L], J["cotovelo" + L]), m0 = fS(J["mao" + L], J["punho" + L]), ax = J.peito.z;
      const El = fA(Sh, fRot(e0, ax, s * abre)), Wr = fA(El, fRot(w0, ax, s * abre * 1.2)), Ha = fA(Wr, fRot(m0, ax, s * abre * 1.2));
      out.push(elip(Sh, [0.6 * rk * k, 0.6 * rk * k, 0.6 * rk * k]), tubo(Sh, El, 0.52 * rk * k, 0.4 * rk * k), elip(El, [0.36 * rk * k, 0.36 * rk * k, 0.36 * rk * k]), tubo(El, Wr, 0.4 * rk * k, 0.28 * rk * k), elip(fL(Wr, Ha, 0.55), [0.3 * k, 0.55 * k, 0.16 * k], fS(Ha, Wr)));
      for (let f = 0; f < 4; f++) { const lado = fN(fX(fS(Ha, Wr), J.peito.z)), b = fA(fL(Wr, Ha, 0.9), fM(lado, (f - 1.5) * 0.12 * k)); out.push(tubo(b, fA(b, fM(fN(fS(Ha, Wr)), 0.45 * k)), 0.06 * k, 0.05 * k)); } }
    return out; },
  /* ente: galhos saindo da cabeça e dos ombros, com folhagem */
  galhos(J, o, P) { const k = J.k, out = [], cab = J.cabeca, up = [0, 1, 0];
    const galho = (a, d, L, r, n) => { const b = fA(a, fM(fN(d), L)); out.push(tubo(a, b, r, r * 0.6)); if (n > 0) { for (const s of [1, -1]) galho(b, fRot(d, fN(fX(d, [0.3, 0.2, 0.9])), s * 0.6), L * 0.7, r * 0.6, n - 1); } else out.push(elip(b, [1.1 * k, 0.8 * k, 1.1 * k], null, "claro")); };
    galho(fA(cab.o, fM(cab.y, 0.6 * k)), fA(up, fM(J.esq, 0.3)), 2.4 * k, 0.32 * k, 2); galho(fA(cab.o, fM(cab.y, 0.6 * k)), fA(up, fM(J.esq, -0.4)), 2.2 * k, 0.3 * k, 2);
    for (const L of ["E", "D"]) galho(J["ombro" + L], fA(up, fM(J.esq, L === "E" ? 0.8 : -0.8)), 2 * k, 0.28 * k, 1);
    for (const L of ["E", "D"]) for (let i = 0; i < 3; i++) { const a = J["tornozelo" + L], d = fRot(fA(J.frente, [0, -0.6, 0]), [0, 1, 0], (i - 1) * 0.9); out.push(tubo(a, fA(a, fM(fN(d), 1.6 * k)), 0.24 * k, 0.05 * k, "escuro")); }
    void P; void o; return out; },
  /* mecha: capacete, peitoral, ombreiras, cinto e joelheiras (placas sobre as juntas) */
  armadura(J, o, P) { const k = J.k, out = [], pe = J.peito, cab = J.cabeca;
    out.push({ c: fA(pe.o, fM(pe.z, 0.55 * k)), h: [1.55 * k, 1.25 * k, 0.5 * k], R: [pe.x[0], pe.y[0], pe.z[0], pe.x[1], pe.y[1], pe.z[1], pe.x[2], pe.y[2], pe.z[2]] });
    out.push({ c: fA(cab.o, fM(cab.y, 0.25 * k)), h: [1.05 * k, 1.1 * k, 1.15 * k], R: [cab.x[0], cab.y[0], cab.z[0], cab.x[1], cab.y[1], cab.z[1], cab.x[2], cab.y[2], cab.z[2]] }, { c: fA(fA(cab.o, fM(cab.z, 1.15 * k)), fM(cab.y, 0.1 * k)), h: [0.8 * k, 0.18 * k, 0.08 * k], R: [cab.x[0], cab.y[0], cab.z[0], cab.x[1], cab.y[1], cab.z[1], cab.x[2], cab.y[2], cab.z[2]], cor: "claro" });
    for (const L of ["E", "D"]) { out.push(elip(fA(J["ombro" + L], [0, 0.35 * k, 0]), [1.0 * k, 0.75 * k, 1.0 * k], null), { c: J["joelho" + L], h: [0.55 * k, 0.6 * k, 0.55 * k], R: [1, 0, 0, 0, 1, 0, 0, 0, 1] }, tubo(J["cotovelo" + L], J["punho" + L], 0.55 * k, 0.5 * k)); }
    out.push({ toro: true, c: J.pelve.o, Rm: 1.45 * k, rt: 0.3 * k, ra: 0.3 * k, R: ccRot(J.pelve.y), cor: "escuro" });
    void P; void o; return out; }
};

/* ===== FORMAS (os manequins a partir do humano) =====
   modo: "proporcao" | "baixo" (some as pernas; anexo apoia no chão ou flutua) | "soma" (acrescenta anexos) | "cabeca" (só a cabeça humana)
   apoio: "chao" (o ponto mais baixo do anexo encosta no chão), "flutua" (fica a "altura" R do chão), "pernas" (as pernas humanas continuam
   pisando). especies: variações prontas (proporção, cor, escala, estilo dos anexos). */
const FORMAS = {
  humano: { nome: "humanoide padrão", grupo: "Bípedes eretos", n: 1, modo: "proporcao", serve: "humano, gigante, titã, elfo, orc, vampiro, zumbi, androide", especies: { humano: {}, gigante: { tamanho: 3.5 }, tita: { tamanho: 10 }, elfo: { params: { legLen: 1.05, headScale: 0.97 } }, orc: { params: { muscle: 0.85, shW: 1.95, headScale: 1.05 }, cor: "#6a8a4a" }, zumbi: { cor: "#8a9a7a" }, androide: { cor: "#b8bcc4" } } },
  atarracado: { nome: "humanoide atarracado", grupo: "Bípedes eretos", n: 2, modo: "proporcao", params: { legLen: 0.72, armLen: 0.88, headScale: 1.18, shW: 1.9, muscle: 0.6, fat: 0.3, waist: 1.02 }, serve: "anão, goblin, hobbit, gnomo, criança, chibi",
    especies: { anao: { tamanho: 0.72 }, goblin: { tamanho: 0.6, cor: "#6f9a3e", params: { headScale: 1.3, muscle: 0.3 } }, hobbit: { tamanho: 0.62, params: { fat: 0.4 } }, gnomo: { tamanho: 0.5, params: { headScale: 1.35 } }, chibi: { params: { headScale: 1.9, legLen: 0.6 } } } },
  esguio: { nome: "humanoide esguio", grupo: "Bípedes eretos", n: 3, modo: "proporcao", params: { legLen: 1.16, armLen: 1.12, headScale: 0.93, shW: 1.58, muscle: 0.2, fat: 0.02, waist: 0.84, neckLen: 0.7 }, serve: "elfo alto, alienígena “grey”, slender, ente magro",
    especies: { elfoAlto: { tamanho: 1.12 }, grey: { tamanho: 0.82, cor: "#9aa0a8", params: { headScale: 1.55, armLen: 1.2 } }, slender: { tamanho: 1.35, cor: "#2a2a30", params: { armLen: 1.35, legLen: 1.3 } } } },
  brutamontes: { nome: "humanoide brutamontes", grupo: "Bípedes eretos", n: 4, modo: "proporcao", params: { armLen: 1.22, legLen: 0.86, shW: 2.15, muscle: 1, fat: 0.35, waist: 1.12, headScale: 0.86, neck: 0.85 }, serve: "gorila, ogro, troll, yeti, pé-grande, golem",
    especies: { ogro: { tamanho: 1.6, cor: "#8a9a5a" }, troll: { tamanho: 1.8, cor: "#5a7a5a" }, yeti: { tamanho: 1.5, cor: "#e8ecef" }, peGrande: { tamanho: 1.4, cor: "#6a4a32" }, golem: { tamanho: 1.9, cor: "#8a8478" } } },
  digitigrado: { nome: "humanoide de pernas de bicho", grupo: "Bípedes eretos", n: 5, modo: "baixo", apoio: "pernas", anexos: [{ ger: "pernasBicho" }], serve: "lobisomem, sátiro/fauno, homem-gato, minotauro",
    especies: { lobisomem: { tamanho: 1.25, cor: "#6a5a4a", params: { muscle: 0.9, shW: 2 }, anexos: [{ ger: "pernasBicho" }, { ger: "cauda", estilo: "lobo" }] }, fauno: { anexos: [{ ger: "pernasBicho", pe: "casco" }, { ger: "cauda", estilo: "gato", comp: 3 }] },
      minotauro: { tamanho: 1.45, cor: "#5e3a2a", params: { muscle: 1, shW: 2.1 }, anexos: [{ ger: "pernasBicho", pe: "casco" }, { ger: "cauda", estilo: "lobo", comp: 6 }] }, homemGato: { cor: "#d09a50", anexos: [{ ger: "pernasBicho" }, { ger: "cauda", estilo: "gato" }] } } },
  cauda: { nome: "humanoide com cauda", grupo: "Bípedes eretos", n: 6, modo: "soma", anexos: [{ ger: "cauda", estilo: "lagarto" }], serve: "homem-lagarto, kobold, dracônico, demônio, rei macaco",
    especies: { homemLagarto: { cor: "#5a8a4a" }, kobold: { tamanho: 0.65, cor: "#a05a3a" }, draconico: { cor: "#8a3a3a", anexos: [{ ger: "cauda", estilo: "lagarto", comp: 11 }] }, demonio: { cor: "#8a2a2a", anexos: [{ ger: "cauda", estilo: "demonio" }] }, reiMacaco: { cor: "#c8a060", anexos: [{ ger: "cauda", estilo: "macaco" }] }, kitsune: { anexos: [{ ger: "cauda", estilo: "raposa" }] } } },
  alado: { nome: "humanoide alado", grupo: "Bípedes eretos", n: 7, modo: "soma", anexos: [{ ger: "asas", estilo: "penas" }], serve: "anjo, demônio, fada, gárgula, harpia humanoide, tengu",
    especies: { anjo: { cor: "#eeeae0" }, demonioAlado: { cor: "#7a2a2a", anexos: [{ ger: "asas", estilo: "membrana" }, { ger: "cauda", estilo: "demonio" }] }, fada: { tamanho: 0.12, anexos: [{ ger: "asas", estilo: "inseto" }] }, gargula: { cor: "#8a8a84", anexos: [{ ger: "asas", estilo: "membrana" }, { ger: "cauda", estilo: "demonio" }] }, tengu: { cor: "#c84a3a", anexos: [{ ger: "asas", estilo: "penas", envergadura: 13 }] }, morcegoHumanoide: { cor: "#3a3036", anexos: [{ ger: "asas", estilo: "membrana", envergadura: 18 }] } } },
  bracos4: { nome: "humanoide de quatro braços", grupo: "Bípedes eretos", n: 8, modo: "soma", anexos: [{ ger: "bracos", pares: 1 }], serve: "divindade de vários braços, asura, alienígena, golem de guerra", especies: { quatroBracos: {}, asura: { cor: "#c8642c" } } },
  bracos6: { nome: "humanoide de seis braços", grupo: "Bípedes eretos", n: 8, modo: "soma", anexos: [{ ger: "bracos", pares: 2 }], serve: "divindade de seis braços, guerreiro alienígena", especies: { seisBracos: {} } },
  naga: { nome: "naga / lâmia (cauda de serpente)", grupo: "Bípedes eretos", n: 9, modo: "baixo", apoio: "chao", anexos: [{ ger: "caudaSerpente" }], serve: "naga, lâmia, mulher-serpente", especies: { naga: { cor: "#5a8a5a" }, lamia: { cor: "#8a6a3a" } } },
  sereia: { nome: "sereia / tritão (cauda de peixe)", grupo: "Bípedes eretos", n: 10, modo: "baixo", apoio: "chao", anexos: [{ ger: "caudaPeixe" }], serve: "sereia, tritão, selkie de cauda", especies: { sereia: { cor: "#4a9a9a" }, tritao: { cor: "#3a6a9a", params: { muscle: 0.8 } } } },
  fantasma: { nome: "fantasma (sem pernas, flutua)", grupo: "Bípedes eretos", n: 11, modo: "baixo", apoio: "flutua", altura: 2.5, anexos: [{ ger: "caudaFumaca" }], serve: "fantasma, gênio, espectro, banshee", especies: { fantasma: { cor: "#dfe6ee" }, genio: { cor: "#5a7ac8", params: { muscle: 0.7, shW: 1.95 } }, espectro: { cor: "#3a3a44" } } },
  cabecas2: { nome: "humanoide de duas cabeças", grupo: "Bípedes eretos", n: 12, modo: "soma", cabecas: 2, serve: "ettin, gigante de duas cabeças", especies: { ettin: { tamanho: 1.6, cor: "#8a7a5a" } } },
  cabecas3: { nome: "humanoide de três cabeças", grupo: "Bípedes eretos", n: 12, modo: "soma", cabecas: 3, serve: "divindade de três rostos", especies: { tresRostos: {} } },
  kaiju: { nome: "kaiju ereto (cauda grossa)", grupo: "Bípedes inclinados", n: 17, modo: "baixo", apoio: "pernas", params: { armLen: 0.8, legLen: 0.95, shW: 2.0, muscle: 0.9, fat: 0.45, headScale: 0.85, waist: 1.25 }, tamanho: 25, anexos: [{ ger: "pernasBicho" }, { ger: "cauda", estilo: "kaiju" }], serve: "monstro gigante clássico, dinossauro de filme antigo", especies: { kaiju: { cor: "#4a5a4a" } } },
  centauro: { nome: "centauro (tronco humano sobre quadrúpede)", grupo: "Híbridos", n: 28, modo: "baixo", apoio: "chao", anexos: [{ ger: "animal", especie: "cavalo" }], serve: "centauro, taurocentauro, “leãotauro”",
    especies: { centauro: {}, taurocentauro: { anexos: [{ ger: "animal", especie: "boi" }] }, leaotauro: { anexos: [{ ger: "animal", especie: "leao" }] } } },
  aracne: { nome: "aracne / drider (tronco humano sobre aranha)", grupo: "Híbridos", n: 29, modo: "baixo", apoio: "chao", anexos: [{ ger: "aranha" }], serve: "aracne, drider, demônio-escorpião", especies: { aracne: { cor: "#4a3a44" }, drider: { cor: "#3a3a4a" } } },
  esfinge: { nome: "corpo de animal com cabeça humana", grupo: "Híbridos", n: 34, modo: "cabeca", apoio: "chao", anexos: [{ ger: "animal", especie: "leao", ancora: "topo", junta: "pescoco" }], serve: "esfinge, mantícora",
    especies: { esfinge: { cor: "#c8a060" }, manticora: { cor: "#a8643a", anexos: [{ ger: "animal", especie: "leao", ancora: "topo", junta: "pescoco" }, { ger: "cauda", estilo: "escorpiao" }] } } },
  elemental: { nome: "elemental (base de fogo, água ou pedra)", grupo: "Amorfos", n: 63, modo: "baixo", apoio: "chao", anexos: [{ ger: "baseElemental", estilo: "fogo" }], serve: "elemental de fogo, de água, de pedra",
    especies: { elementalFogo: { cor: "#e06a2a" }, elementalAgua: { cor: "#3a8ac8", anexos: [{ ger: "baseElemental", estilo: "agua" }] }, elementalPedra: { cor: "#8a8478", tamanho: 1.4, anexos: [{ ger: "baseElemental", estilo: "pedra" }] } } },
  ente: { nome: "árvore andante (ente)", grupo: "Plantas", n: 58, modo: "soma", params: { legLen: 1.1, armLen: 1.15, shW: 1.7, muscle: 0.5, headScale: 0.9 }, tamanho: 2.2, anexos: [{ ger: "galhos" }], serve: "ente, homem-árvore, dríade", especies: { ente: { cor: "#7a5a3a" }, driade: { tamanho: 1, cor: "#8a9a5a" } } },
  mecha: { nome: "mecha humanoide", grupo: "Máquinas", n: 64, modo: "soma", params: { shW: 2.1, muscle: 0.8, fat: 0.2, waist: 0.95, headScale: 0.9, armLen: 1.05 }, tamanho: 3, anexos: [{ ger: "armadura" }], serve: "robô gigante, armadura motorizada, golem de metal", especies: { mecha: { cor: "#b8bcc4" }, armaduraMotorizada: { tamanho: 1.15, cor: "#6a7a8a" } } }
};
/* posturas prontas de cada forma: pose dos anexos (por gerador) e altura (R) acima do chão */
const FM_EMPINA = { corpoInclina: 40, pescoco: 25, pernas: { de: [40, -100, 20], dd: [55, -110, 20], te: [-34, 0, 0], td: [-30, 0, 0] } }, FM_DEITA = { deitado: 1, pernas: { de: [75, -150, 40], dd: [70, -140, 30], te: [85, -120, 50], td: [80, -115, 45] } };
const FORMA_POSTURAS = {
  sereia: { sentada: { caudaPeixe: { dobra: 75 } }, "em-pe": { caudaPeixe: { dobra: 0, lado: 0 } }, nadando: { caudaPeixe: { dobra: -10, ondula: 18 }, altura: 6, params: { bodyPitch: 75 } }, "cauda-de-lado": { caudaPeixe: { dobra: 80, lado: 60 } }, deitada: { caudaPeixe: { dobra: 95, nadadeira: 0.3 } } },
  naga: { erguida: { caudaSerpente: { ergue: 6.5 } }, alta: { caudaSerpente: { ergue: 10 } }, baixa: { caudaSerpente: { ergue: 3.5 } }, enrolada: { caudaSerpente: { ergue: 5, enrola: 0.8, amplitude: 1.5 } }, bote: { caudaSerpente: { ergue: 11, amplitude: 1 } } },
  fantasma: { flutuando: { altura: 2.5 }, alto: { altura: 7 }, "rente-ao-chao": { altura: 0.5 }, "cauda-enrolada": { caudaFumaca: { dobra: 140, ondula: 25 } } },
  centauro: { parado: { animal: { animal: {} } }, empinado: { animal: { animal: FM_EMPINA } }, deitado: { animal: { animal: FM_DEITA } }, coice: { animal: { animal: { corpoInclina: -12, pernas: { te: [-60, 30, 0], td: [-65, 30, 0] } } } }, "pata-levantada": { animal: { animal: { pernas: { de: [25, -80, 10] } } } } },
  esfinge: { sentada: { animal: { animal: { sentado: 1, corpoInclina: 38, pernas: { de: [-30, 0, 0], dd: [-30, 0, 0], te: [70, -150, 60], td: [70, -150, 60] } } } }, deitada: { animal: { animal: FM_DEITA } }, "em-pe": { animal: { animal: {} } } },
  aracne: { "patas-andando": { aranha: { patas: 1, fase: 0.3 } }, "patas-paradas": { aranha: { patas: 0 } } },
  alado: { "asas-fechadas": { asas: { abre: 0, bate: 0 } }, "asas-abertas": { asas: { abre: 1, bate: 20 } }, "asas-erguidas": { asas: { abre: 0.8, bate: 60 } }, "batendo-asas": { asas: { abre: 1, bate: -20 } } },
  cauda: { erguida: { cauda: { curva: 70 } }, baixa: { cauda: { curva: -50 } }, enrolada: { cauda: { curva: 220 } }, "de-lado": { cauda: { balanca: 50 } } },
  bracos4: { "bracos-abertos": { bracos: { abre: 45 } }, "bracos-juntos": { bracos: { abre: 0 } } }, bracos6: { "bracos-abertos": { bracos: { abre: 35 } }, "bracos-juntos": { bracos: { abre: 0 } } },
  elemental: { alto: { altura: 2 }, baixo: { altura: 0 } }
};
const FORMA_SIN = { anao: "atarracado", "anão": "atarracado", goblin: "atarracado", hobbit: "atarracado", gnomo: "atarracado", chibi: "atarracado", elfo: "esguio", grey: "esguio", slender: "esguio", ogro: "brutamontes", troll: "brutamontes", yeti: "brutamontes", golem: "brutamontes",
  "pe-grande": "brutamontes", "pé-grande": "brutamontes", lobisomem: "digitigrado", fauno: "digitigrado", satiro: "digitigrado", "sátiro": "digitigrado", minotauro: "digitigrado", "homem-gato": "digitigrado", kobold: "cauda", demonio: "cauda", "demônio": "cauda", draconico: "cauda", "dracônico": "cauda",
  "homem-lagarto": "cauda", kitsune: "cauda", anjo: "alado", fada: "alado", gargula: "alado", "gárgula": "alado", tengu: "alado", asura: "bracos4", "quatro-bracos": "bracos4", "quatro-braços": "bracos4", "seis-bracos": "bracos6", "seis-braços": "bracos6", lamia: "naga", "lâmia": "naga",
  tritao: "sereia", "tritão": "sereia", "sereio": "sereia", genio: "fantasma", "gênio": "fantasma", espectro: "fantasma", banshee: "fantasma", ettin: "cabecas2", "duas-cabecas": "cabecas2", "tres-cabecas": "cabecas3", taurocentauro: "centauro", drider: "aracne", manticora: "esfinge", "mantícora": "esfinge",
  ent: "ente", driade: "ente", "dríade": "ente", robo: "mecha", "robô": "mecha", "godzilla": "kaiju", "monstro-gigante": "kaiju" };
const fmNorm = s => String(s || "").trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
/* "sereia", "tritao", "lobisomem", "kitsune"… → { forma, especie } */
function formaDe(nome) { const n = fmNorm(nome); if (!n) return null; if (FORMAS[n]) return { forma: n, especie: Object.keys(FORMAS[n].especies || {})[0] || null };
  for (const [f, F] of Object.entries(FORMAS)) for (const e of Object.keys(F.especies || {})) if (fmNorm(e) === n || fmNorm(e).replace(/-/g, "") === n.replace(/-/g, "")) return { forma: f, especie: e };
  const s = FORMA_SIN[n] || FORMA_SIN[String(nome || "").trim().toLowerCase()]; if (s) { const e = Object.keys(FORMAS[s].especies || {}).find(x => fmNorm(x) === n.replace(/-/g, "")) || Object.keys(FORMAS[s].especies || {})[0]; return { forma: s, especie: e || null }; } return null; }
/* a definição efetiva (forma + espécie) */
function formaDef(p) { if (!p || !p.forma || !FORMAS[p.forma]) return null; const F = FORMAS[p.forma], E = (F.especies || {})[p.formaEspecie] || {};
  return { id: p.forma, especie: p.formaEspecie || null, nome: F.nome, modo: F.modo, apoio: E.apoio || F.apoio || "pernas", altura: E.altura ?? F.altura ?? 0, cabecas: E.cabecas || F.cabecas || 1, anexos: (E.anexos || F.anexos || []).map(a => Object.assign({}, a, (p.formaAnexos || {})[a.ger] || {})) }; }
/* o que o desenho e as cápsulas escondem */
function formaFlags(p) { const d = formaDef(p); if (!d) return null; return { semPernas: d.modo === "baixo" || d.modo === "cabeca", soCabeca: d.modo === "cabeca", cabecas: d.cabecas }; }
/* peças de um anexo no MUNDO */
function formaAnexoPartes(p, ground, a, pose) { const g = GER[a.ger]; if (!g) return []; const J = fmJuntas(p, ground); try { return g(J, a, pose || {}); } catch (e) { return []; } }
function formaAnexoGer(J, a, pose) { const g = GER[a.ger]; if (!g) return []; try { return g(J, a, pose || {}); } catch (e) { return []; } }
/* ponto mais baixo das peças (y do mundo) */
function fmBaixo(ps) { let m = 1e9; for (const b of ps) { const R = b.R || [1, 0, 0, 0, 1, 0, 0, 0, 1]; let e;
  if (b.cil) e = Math.abs(R[4]) * b.hh + Math.max(b.r, b.r1 || 0) * Math.hypot(R[3], R[5]); else if (b.esf) e = Array.isArray(b.r) ? Math.hypot(R[3] * b.r[0], R[4] * b.r[1], R[5] * b.r[2]) : b.r; else if (b.toro) e = (b.Rm + b.rt) * Math.hypot(R[3], R[5]) + b.rt; else if (b.h) e = Math.abs(R[3]) * b.h[0] + Math.abs(R[4]) * b.h[1] + Math.abs(R[5]) * b.h[2]; else e = 0;
  m = Math.min(m, b.c[1] - e); } return m; }
/* aplica a forma nos parâmetros (proporções e tamanho); devolve os parâmetros mudados */
function formaParams(forma, especie) { const F = FORMAS[forma]; if (!F) return {}; const E = (F.especies || {})[especie] || {}; return Object.assign({}, F.params || {}, E.params || {}, E.tamanho || F.tamanho ? { tamanho: E.tamanho || F.tamanho } : {}); }
function formaCor(forma, especie) { const F = FORMAS[forma]; return F ? ((F.especies || {})[especie] || {}).cor || F.cor || null : null; }
export { FORMA_POSTURAS, FORMAS, FORMA_SIN, formaDe, formaDef, formaFlags, formaAnexoPartes, formaAnexoGer, formaParams, formaCor, fmJuntas, fmBaixo };
