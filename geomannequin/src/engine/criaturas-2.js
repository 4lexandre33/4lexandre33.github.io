/* GeoMannequin — CRIATURAS 2: planos corporais novos, cada um um manequim que serve a muitos seres (só mudam medidas e detalhes):
   saltador (canguru, wallaby, coelho em pé) · inseto voador (libélula, abelha, vespa, borboleta, mariposa) · molusco (lesma, caracol)
   · verme (sanguessuga, verme gigante da areia) · raia (raia, manta, linguado) · plesio (plesiossauro, mosassauro, monstro do lago)
   · radial (água-viva, estrela-do-mar, ouriço-do-mar, anêmona) · miriápode (centopeia, lacraia, embuá)
   · gosma (slime, ameba, gelatina viva) · orbe (olho flutuante, espírito-esfera, fogo-fátuo) · planta (planta carnívora, flor-monstro,
   mandrágora) · cogumelo (cogumelo andante) · mimico (baú mímico, casa com pernas, armário-monstro) · enxame (insetos, corvos, espíritos)
   · andador (mecha de pernas invertidas) · roboAranha (4 ou 6 pernas) · esteira (tanque-robô, robô doméstico) · drone (quadricóptero).
   Peças no referencial do bicho: frente +z, cima +y, chão em y = 0 (o crPartes encosta no chão). Medidas em metros × k (R por metro × escala).
   Pose (a mesma das criaturas): ondula, fase, curva, boca, voo, agacha, cauda, pescoco, cabeca, cabecaGiro, asas {abre, bate}, patas (passo). */
import { ccRot } from "./objetos-casa.js";
const D2 = Math.PI / 180;
const vA = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], vS = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], vM = (a, k) => [a[0] * k, a[1] * k, a[2] * k], vL = (a, b, t) => vA(a, vM(vS(b, a), t));
const vN = a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, vX = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const rY = (v, a) => [v[0] * Math.cos(a) + v[2] * Math.sin(a), v[1], -v[0] * Math.sin(a) + v[2] * Math.cos(a)], rX = (v, a) => [v[0], v[1] * Math.cos(a) - v[2] * Math.sin(a), v[1] * Math.sin(a) + v[2] * Math.cos(a)], rZ = (v, a) => [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a), v[2]];
const tb = (a, b, r0, r1, cor) => { const d = vS(b, a), L = Math.hypot(...d) || 1e-3, o = { cil: true, c: vM(vA(a, b), 0.5), r: Math.max(0.006, r0), r1: Math.max(0.004, r1 ?? r0), hh: L / 2, R: ccRot(d) }; if (cor) o.cor = cor; return o; };
const el = (c, r, dir, cor) => { const o = { esf: true, c, r: (Array.isArray(r) ? r : [r, r, r]).map(v => Math.max(0.006, v)) }; if (dir) o.R = ccRot(dir); if (cor) o.cor = cor; return o; };
const cx = (c, h, cor, dir) => { const o = { c, h: h.map(v => Math.max(0.006, v)) }; if (dir) o.R = ccRot(dir); if (cor) o.cor = cor; return o; };
const to = (c, Rm, rt, eixo, cor) => { const o = { toro: true, c, Rm, rt, ra: rt, R: ccRot(eixo || [0, 1, 0]) }; if (cor) o.cor = cor; return o; };
const pl = (a, b, larg, esp, lado, cor) => { const d = vS(b, a), L = Math.hypot(...d) || 1e-3, Y = vN(d); const X = vN(vS(lado, vM(Y, lado[0] * Y[0] + lado[1] * Y[1] + lado[2] * Y[2]))), Z = vX(X, Y);
  const o = { c: vM(vA(a, b), 0.5), h: [Math.max(0.006, larg / 2), L / 2, Math.max(0.004, esp / 2)], R: [X[0], Y[0], Z[0], X[1], Y[1], Z[1], X[2], Y[2], Z[2]] }; if (cor) o.cor = cor; return o; };
/* perna de 3 segmentos que vai de "base" até "pe" passando por um joelho erguido (aranha, centopeia, robô) */
const perna3 = (out, base, pe, alto, r, cor) => { const meio = vA(vL(base, pe, 0.42), [0, alto, 0]); out.push(tb(base, meio, r, r * 0.8, cor), el(meio, r * 0.95, null, cor), tb(meio, pe, r * 0.8, r * 0.35, cor)); };
const olhos = (out, c, fw, lat, up, r, sep) => { for (const s of [1, -1]) out.push(el(vA(vA(c, vM(lat, s * sep)), vA(vM(fw, r * 0.4), vM(up, r * 0.15))), r * 0.22, null, "escuro")); };

const P2 = {
  saltador(E, k, P) { const out = [], ag = P.agacha || 0, L = E.L * k, h = (E.h || 1.5) * k, up = [0, 1, 0], fw = [0, 0, 1];
    const quad = [0, h * (0.32 - ag * 0.08), -L * 0.05], ombro = vA(quad, [0, h * 0.42, L * 0.16 + (P.corpoInclina || 0) * 0.002 * L]), cab = vA(ombro, [0, h * 0.18 + (P.pescoco || 0) * 0.002 * h, L * 0.12]);
    out.push(el(vL(quad, ombro, 0.45), [h * 0.17, h * 0.27, h * 0.16], vS(ombro, quad)), el(cab, [h * 0.075, h * 0.08, h * 0.11], fw), tb(vA(cab, [0, 0, h * 0.06]), vA(cab, [0, -h * 0.02, h * 0.17]), h * 0.05, h * 0.03));
    for (const s of [1, -1]) { out.push(pl(vA(cab, [s * h * 0.04, h * 0.05, -h * 0.03]), vA(cab, [s * h * 0.07, h * (0.05 + (E.orelha || 0.13)), -h * 0.06]), h * 0.05, h * 0.01, [1, 0, 0], "claro"));
      const anca = vA(quad, [s * h * 0.11, 0, 0]), joelho = vA(anca, [s * h * 0.02, -h * 0.1, h * 0.14]), jarr = vA(joelho, [0, -h * 0.13 + ag * h * 0.05, -h * 0.16]), dedo = [jarr[0], 0.02, jarr[2] + h * 0.3];
      out.push(el(anca, [h * 0.11, h * 0.14, h * 0.15]), tb(anca, joelho, h * 0.08, h * 0.06), tb(joelho, jarr, h * 0.05, h * 0.03), tb(jarr, dedo, h * 0.035, h * 0.025));
      const om = vA(ombro, [s * h * 0.09, -h * 0.04, h * 0.02]), cot = vA(om, [s * h * 0.03, -h * 0.1, h * 0.06]); out.push(tb(om, cot, h * 0.025, h * 0.02), tb(cot, vA(cot, [0, -h * 0.03, h * 0.08]), h * 0.02, h * 0.012)); }
    const c0 = vA(quad, [0, -h * 0.05, -h * 0.12]); let q = c0, d = vN([0, -0.55 + (P.cauda || 0) * 0.01, -1]); for (let i = 0; i < 6; i++) { const nq = vA(q, vM(d, (E.cauda || 0.9) * k / 6)); out.push(tb(q, nq, h * (0.07 - i * 0.01), h * (0.06 - i * 0.01))); q = nq; d = vN(vA(d, [0, 0.12, 0])); }
    olhos(out, cab, fw, [1, 0, 0], up, h * 0.075, h * 0.05); return out; },
  insetoVoador(E, k, P) { const out = [], L = E.L * k, R = E.R * k, fw = [0, 0, 1], up = [0, 1, 0], lat = [1, 0, 0], ab = P.asas ? (P.asas.abre ?? 1) : 1, bt = (P.asas ? P.asas.bate || 0 : 0) * D2;
    const cab = [0, R * 2, L * 0.42], tor = [0, R * 2, L * 0.25], abd = [0, R * 2 + (E.abdomeBaixo ? -R * 0.4 : 0), -L * (E.abd || 0.15)];
    out.push(el(cab, [R * 0.9, R * 0.85, R * 0.85]), el(tor, [R * 1.05, R, L * 0.11], fw), el(abd, [R * (E.gordo ? 1.3 : 0.65), R * (E.gordo ? 1.2 : 0.6), L * (E.gordo ? 0.22 : 0.4)], fw));
    if (E.listras) for (let i = 0; i < 3; i++) out.push(to(vA(abd, [0, 0, (i - 1) * L * 0.08]), R * 1.25, R * 0.12, fw, "escuro"));
    olhos(out, cab, fw, lat, up, R * 1.6, R * 0.55); for (const s of [1, -1]) out.push(tb(vA(cab, [s * R * 0.3, R * 0.6, R * 0.5]), vA(cab, [s * R * 1.4, R * 2.5, L * 0.12]), R * 0.08, R * 0.04, "escuro"));
    for (const s of [1, -1]) for (let i = 0; i < 3; i++) { const b = vA(tor, [s * R * 0.7, -R * 0.4, (i - 1) * L * 0.06]); perna3(out, b, [b[0] + s * L * 0.18, 0, b[2] + (i - 1) * L * 0.1], R * 0.3, R * 0.1, "escuro"); }
    const forma = E.asaForma || "longa"; for (const s of [1, -1]) for (const [j, zf] of [[0, 0.06], [1, -0.04]]) { if (forma === "uma" && j) continue; const raiz = vA(tor, [s * R * 0.6, R * 0.8, L * zf]);
      const comp = L * (forma === "redonda" ? (j ? 0.5 : 0.6) : forma === "longa" ? (j ? 0.62 : 0.65) : 0.5), larg = L * (forma === "redonda" ? (j ? 0.4 : 0.45) : 0.13);
      let dir = vN(vA(vM(lat, s), vM(fw, j ? -0.25 : 0.1))); dir = vN(vA(vM(dir, ab), vM(vN([s * 0.2, 0.3, -1]), 1 - ab))); dir = rZ(dir, s * bt);
      const meio = vA(raiz, vM(dir, comp / 2)), X = dir, Y = vN(vX(up, X)), Z = vX(X, Y); out.push(Object.assign(el(meio, [comp / 2, larg / 2, R * 0.05], null, "claro"), { R: [X[0], Z[0], Y[0], X[1], Z[1], Y[1], X[2], Z[2], Y[2]] })); }
    if (E.ferrao) out.push(tb(vA(abd, [0, 0, -L * 0.38]), vA(abd, [0, -R * 0.2, -L * 0.5]), R * 0.12, R * 0.02, "escuro"));
    return out; },
  molusco(E, k, P) { const out = [], L = E.L * k, R = E.R * k, fw = [0, 0, 1], N = 8, fs = P.fase || 0;
    for (let i = 0; i < N; i++) { const t = i / (N - 1), z = L * (0.5 - t), x = (P.ondula || 0) * R * 0.3 * Math.sin(t * 6 + fs), r = R * (t < 0.15 ? 0.8 : 1 - t * 0.6); out.push(el([x, r * 0.55, z], [r, r * 0.6, L / N * 0.85])); }
    const cab = [0, R * 0.7, L * 0.48], ce = (P.cabeca || 0) * D2; for (const s of [1, -1]) { const ponta = vA(cab, rX([s * R * 0.4, R * 1.3, R * 0.5], -ce)); out.push(tb(cab, ponta, R * 0.1, R * 0.07), el(ponta, R * 0.16, null, "escuro")); out.push(tb(vA(cab, [s * R * 0.3, -R * 0.1, R * 0.5]), vA(cab, [s * R * 0.5, -R * 0.2, R * 0.9]), R * 0.07, R * 0.04)); }
    if (E.concha) { const c0 = [0, R * 1.35, -L * 0.05]; for (let i = 0; i < 4; i++) { const r = R * (1.05 - i * 0.22); out.push(to(vA(c0, [0, i * R * 0.12, -i * R * 0.08]), r, R * (0.32 - i * 0.05), [1, 0, 0], i % 2 ? "claro" : null)); } out.push(el(vA(c0, [0, R * 0.2, 0]), [R * 0.5, R * 0.95, R * 0.95])); }
    return out; },
  verme(E, k, P) { const out = [], L = E.L * k, R = E.R * k, N = 16, fs = P.fase || 0, er = P.ereto || E.ereto || 0, pts = [];
    for (let i = 0; i <= N; i++) { const t = i / N, z = L * (0.5 - t) * (1 - er * 0.5 * Math.max(0, 1 - t * 2.5)), x = (P.ondula ?? 0.4) * L * 0.08 * Math.sin(t * Math.PI * 2 * 1.5 - fs * Math.PI * 2), y = R + er * L * 0.35 * Math.pow(Math.max(0, 1 - t * 2.5), 1.5); pts.push([x, y, z]); }
    for (let i = 0; i < N; i++) { const t = i / N, r = R * (E.gordo ? 1 : 0.85 + 0.15 * Math.sin(t * Math.PI)) * (t > 0.9 ? 0.7 : 1); out.push(tb(pts[i], pts[i + 1], r, r)); if (i % 2 === 0) out.push(to(pts[i], r * 1.02, r * 0.1, vS(pts[i + 1], pts[i]), "claro")); }
    const boca = pts[0], dir = vN(vS(pts[0], pts[1])), ab = Math.max(0, Math.min(1, P.boca ?? (E.dentes ? 0.6 : 0))); if (E.dentes) for (let j = 0; j < 8; j++) { const a = j / 8 * Math.PI * 2, lad = vN(vX(dir, [Math.cos(a), Math.sin(a), 0.01])), b = vA(boca, vM(lad, R * 0.85)); out.push(tb(b, vA(b, vA(vM(dir, R * 0.7), vM(lad, R * (0.2 + ab * 0.6)))), R * 0.14, R * 0.02, "claro")); }
    else out.push(el(boca, R * 0.95)); return out; },
  raia(E, k, P) { const out = [], L = E.L * k, W = (E.larg || E.L) * k, R = E.R * k, fs = P.fase || 0, on = (P.ondula ?? 0.4);
    out.push(el([0, R, 0], [W * 0.18, R, L * 0.32])); for (const s of [1, -1]) for (let i = 0; i < 4; i++) { const t = (i + 0.5) / 4, x = s * W * 0.5 * t, y = R + on * W * 0.12 * Math.sin(fs * Math.PI * 2 + t * 2) * t, z = -L * 0.05 * t; out.push(el([x, y, z], [W * 0.09, R * (1 - t * 0.6), L * 0.28 * (1 - t * 0.55)])); }
    out.push(tb([0, R, -L * 0.28], [0, R, -L * 0.28 - (E.cauda || 0.6) * k], R * 0.25, R * 0.05)); olhos(out, [0, R * 1.4, L * 0.25], [0, 0, 1], [1, 0, 0], [0, 1, 0], R * 2, W * 0.05);
    if (E.chifres) for (const s of [1, -1]) out.push(pl([s * W * 0.06, R, L * 0.3], [s * W * 0.08, R, L * 0.42], W * 0.05, R * 0.2, [1, 0, 0])); return out; },
  plesio(E, k, P) { const out = [], L = E.L * k, R = E.R * k, fs = P.fase || 0, corpo = [0, R * 1.05, 0];
    out.push(el(corpo, [R * 1.1, R, L * 0.2])); const pesc = (P.pescoco ?? 25) * D2, nL = (E.pescoco || 0.4) * L; let q = vA(corpo, [0, 0, L * 0.17]), d = vN([0, Math.sin(pesc), Math.cos(pesc)]);
    for (let i = 0; i < 6; i++) { const nq = vA(q, vM(d, nL / 6)); out.push(tb(q, nq, R * (0.5 - i * 0.05), R * (0.45 - i * 0.05))); q = nq; d = vN(vA(d, [Math.sin(fs + i) * 0.05, 0.03, 0])); }
    out.push(el(vA(q, vM(d, R * 0.3)), [R * 0.3, R * 0.28, R * (E.focinho ? 0.8 : 0.45)], d)); olhos(out, vA(q, vM(d, R * 0.3)), d, [1, 0, 0], [0, 1, 0], R * 0.5, R * 0.2);
    for (const s of [1, -1]) for (const z of [L * 0.1, -L * 0.1]) { const b = vA(corpo, [s * R * 0.9, -R * 0.3, z]), ang = Math.sin(fs * Math.PI * 2 + (z > 0 ? 0 : 1.5)) * 0.4; out.push(pl(b, vA(b, [s * R * 1.6, -R * 0.25 + ang * R, -R * 0.5]), R * 0.55, R * 0.12, [0, 0, 1])); }
    let c = vA(corpo, [0, 0, -L * 0.18]), dc = [0, -0.05, -1]; for (let i = 0; i < 5; i++) { const nc = vA(c, vM(dc, L * (E.cauda || 0.25) / 5)); out.push(tb(c, nc, R * (0.6 - i * 0.1), R * (0.5 - i * 0.1))); c = nc; dc = vN(vA(dc, [Math.sin(fs * 6 + i) * 0.12, 0, 0])); }
    if (E.cauda2) out.push(pl(c, vA(c, [0, R * 0.8, -R * 0.4]), R * 0.6, R * 0.08, [0, 0, 1])); return out; },
  radial(E, k, P) { const out = [], R = E.R * k, fs = P.fase || 0, tipo = E.radial || "aguaViva";
    if (tipo === "aguaViva") { const h = (E.h || 0.5) * k; out.push(el([0, h, 0], [R, R * 0.7, R]), to([0, h - R * 0.35, 0], R * 0.85, R * 0.1, [0, 1, 0], "claro"));
      for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; let q = [Math.cos(a) * R * 0.7, h - R * 0.3, Math.sin(a) * R * 0.7]; for (let j = 0; j < 5; j++) { const nq = vA(q, [Math.sin(fs * 6 + j + i) * R * 0.15, -h * 0.17, Math.cos(fs * 6 + j + i) * R * 0.1]); out.push(tb(q, nq, R * 0.05, R * 0.03, "claro")); q = nq; } } }
    else if (tipo === "estrela") { out.push(el([0, R * 0.25, 0], [R * 0.45, R * 0.25, R * 0.45])); for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 + fs * 0.3, p = [Math.cos(a) * R * 1.4, R * (0.15 + Math.max(0, P.curva || 0) * 0.004), Math.sin(a) * R * 1.4]; out.push(tb([0, R * 0.25, 0], p, R * 0.3, R * 0.08)); for (let j = 1; j < 4; j++) out.push(el(vL([0, R * 0.35, 0], p, j / 4), R * 0.08, null, "claro")); } }
    else if (tipo === "ourico") { out.push(el([0, R, 0], [R, R * 0.85, R])); for (let i = 0; i < 26; i++) { const u = (i * 0.618) % 1, v = i / 26, th = u * Math.PI * 2, ph = Math.acos(1 - v * 1.6), d = [Math.sin(ph) * Math.cos(th), Math.cos(ph), Math.sin(ph) * Math.sin(th)], b = vA([0, R, 0], vM(d, R * 0.9)); out.push(tb(b, vA(b, vM(d, R * 1.3)), R * 0.07, R * 0.01, "escuro")); } }
    else { const h = (E.h || 0.3) * k; out.push(tb([0, 0, 0], [0, h, 0], R * 0.6, R * 0.5), el([0, h, 0], [R * 0.6, R * 0.2, R * 0.6])); for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; let q = [Math.cos(a) * R * 0.5, h, Math.sin(a) * R * 0.5]; for (let j = 0; j < 3; j++) { const nq = vA(q, [Math.cos(a) * R * 0.25 + Math.sin(fs * 6 + i + j) * R * 0.1, R * 0.35, Math.sin(a) * R * 0.25]); out.push(tb(q, nq, R * 0.08, R * 0.05, "claro")); q = nq; } } }
    return out; },
  miriapode(E, k, P) { const out = [], L = E.L * k, R = E.R * k, n = E.segmentos || 16, fs = P.fase || 0, pts = [];
    for (let i = 0; i <= n; i++) { const t = i / n; pts.push([(P.ondula ?? 0.3) * L * 0.06 * Math.sin(t * Math.PI * 3 - fs * Math.PI * 2), R * 1.6, L * (0.5 - t)]); }
    for (let i = 0; i < n; i++) { out.push(el(pts[i], [R * (E.cilindrico ? 0.9 : 1.2), R * 0.7, L / n * 0.62], vS(pts[i + 1], pts[i])));
      if (i > 0 || E.cilindrico) for (const s of [1, -1]) { const b = vA(pts[i], [s * R * 0.8, -R * 0.2, 0]), fase = Math.sin(fs * Math.PI * 4 + i * 0.9 + (s > 0 ? 0 : Math.PI)) * L / n * 0.4; perna3(out, b, [b[0] + s * R * (E.cilindrico ? 0.9 : 2.4), 0, b[2] + fase], R * 0.6, R * 0.12, "escuro"); } }
    for (const s of [1, -1]) out.push(tb(vA(pts[0], [s * R * 0.3, R * 0.3, R * 0.4]), vA(pts[0], [s * R * 1.8, R * 1.2, R * 3]), R * 0.08, R * 0.03, "escuro"));
    if (!E.cilindrico) for (const s of [1, -1]) out.push(tb(vA(pts[0], [s * R * 0.5, -R * 0.3, R * 0.5]), vA(pts[0], [s * R * 0.2, -R * 0.5, R * 1.4]), R * 0.15, R * 0.03, "escuro")); return out; },
  gosma(E, k, P) { const out = [], R = E.R * k, fs = P.fase || 0, ach = 1 - (P.agacha || 0) * 0.4, est = 1 + (P.ereto || 0) * 0.6;
    if (E.cubo) out.push(cx([0, R * est, 0], [R, R * est * ach, R])); else out.push(el([0, R * 0.8 * est * ach, 0], [R * (1.1 + (1 - ach) * 0.5), R * 0.8 * est * ach, R * (1.1 + (1 - ach) * 0.5)]));
    for (let i = 0; i < (E.pseudopodes || 3); i++) { const a = i / 3 * Math.PI * 2 + fs, b = [Math.cos(a) * R * 0.7, R * 0.35, Math.sin(a) * R * 0.7]; out.push(tb(b, vA(b, [Math.cos(a) * R * (0.6 + Math.sin(fs * 3 + i) * 0.3), -R * 0.25, Math.sin(a) * R * 0.6]), R * 0.3, R * 0.15)); }
    for (let i = 0; i < 4; i++) { const a = i * 1.7 + fs; out.push(el([Math.cos(a) * R * 1.5, R * 0.12, Math.sin(a) * R * 1.4], R * 0.12, null, "claro")); }
    if (!E.semOlhos) olhos(out, [0, R * (E.cubo ? 1.4 : 1.1) * est * ach, R * (E.cubo ? 1.02 : 0.85)], [0, 0, 1], [1, 0, 0], [0, 1, 0], R * 0.7, R * 0.3);
    if (E.nucleo) out.push(el([0, R * 0.8 * est * ach, 0], R * 0.3, null, "escuro")); return out; },
  orbe(E, k, P) { const out = [], R = E.R * k, h = (E.flutua ?? 1.5) * k + R, fs = P.fase || 0, c = [0, h, 0];
    out.push(el(c, R)); if (E.olhao) { out.push(el(vA(c, [0, 0, R * 0.75]), [R * 0.55, R * 0.55, R * 0.3], null, "claro"), el(vA(c, [0, 0, R * 0.98]), [R * 0.25, R * 0.25, R * 0.1], null, "escuro"));
      const bo = Math.max(0, Math.min(1, P.boca || 0)); out.push(el(vA(c, [0, -R * 0.45, R * 0.75]), [R * 0.5, R * 0.1 + bo * R * 0.25, R * 0.2], null, "escuro")); }
    for (let i = 0; i < (E.pedunculos || 0); i++) { const a = i / E.pedunculos * Math.PI * 2, b = vA(c, [Math.cos(a) * R * 0.5, R * 0.85, Math.sin(a) * R * 0.5]); let q = b; for (let j = 0; j < 3; j++) { const nq = vA(q, [Math.cos(a) * R * 0.25, R * 0.3, Math.sin(a) * R * 0.25 + Math.sin(fs * 5 + i + j) * R * 0.12]); out.push(tb(q, nq, R * 0.06, R * 0.05)); q = nq; } out.push(el(q, R * 0.14, null, "claro")); }
    if (E.aneis) for (let i = 0; i < 2; i++) out.push(to(c, R * (1.4 + i * 0.35), R * 0.05, rX([0, 1, 0], (25 + i * 40) * D2 + fs), "claro"));
    if (E.chama) for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; out.push(tb(vA(c, [Math.cos(a) * R * 0.5, R * 0.3, Math.sin(a) * R * 0.5]), vA(c, [Math.cos(a) * R * 0.3, R * (1.6 + (i % 2) * 0.5), Math.sin(a) * R * 0.3]), R * 0.35, R * 0.02, "claro")); }
    return out; },
  planta(E, k, P) { const out = [], h = (E.h || 1.5) * k, R = E.R * k, fs = P.fase || 0, ab = Math.max(0, Math.min(1, P.boca ?? 0.5)), N = 6;
    if (E.mandragora) { const c = [0, h * 0.35, 0]; out.push(el(c, [h * 0.16, h * 0.28, h * 0.16])); for (const s of [1, -1]) { out.push(tb(vA(c, [s * h * 0.12, h * 0.05, 0]), vA(c, [s * h * 0.3, -h * 0.05, h * 0.06]), h * 0.035, h * 0.02), tb(vA(c, [s * h * 0.06, -h * 0.25, 0]), [s * h * 0.1, 0, h * 0.02], h * 0.04, h * 0.02)); }
      for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; out.push(pl(vA(c, [0, h * 0.26, 0]), vA(c, [Math.cos(a) * h * 0.18, h * 0.6, Math.sin(a) * h * 0.18]), h * 0.08, h * 0.01, [Math.sin(a), 0, -Math.cos(a)], "claro")); }
      olhos(out, vA(c, [0, h * 0.1, h * 0.13]), [0, 0, 1], [1, 0, 0], [0, 1, 0], h * 0.12, h * 0.05); return out; }
    for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; out.push(pl([0, 0.05 * k, 0], [Math.cos(a) * h * 0.45, h * 0.12, Math.sin(a) * h * 0.45], h * 0.18, h * 0.02, [-Math.sin(a), 0, Math.cos(a)], "claro")); }
    let q = [0, 0, 0], d = [0, 1, 0]; const curva = (P.curva ?? 25) * D2, pe = (P.pescoco || 0) * D2; for (let i = 0; i < N; i++) { d = vN(rX(d, (curva + pe) / N)); d = vN(vA(d, [Math.sin(fs * 3 + i) * 0.06, 0, 0])); const nq = vA(q, vM(d, h * 0.8 / N)); out.push(tb(q, nq, R * (0.3 - i * 0.02), R * (0.28 - i * 0.02))); q = nq; }
    const cab = q, fwc = vN(vA(d, [0, 0, 0.6])), lat = vN(vX([0, 1, 0], fwc)), upc = vN(vX(fwc, lat));
    if (E.flor) { out.push(el(cab, R * 0.5)); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2, dd = vN(vA(vA(vM(lat, Math.cos(a)), vM(upc, Math.sin(a))), vM(fwc, 0.3 + ab * 0.5))); out.push(pl(cab, vA(cab, vM(dd, R * 1.6)), R * 0.7, R * 0.05, vX(dd, fwc), "claro")); } return out; }
    for (const s of [1, -1]) { const ang = s * ab * 35 * D2, mand = vN(vA(vM(fwc, Math.cos(ang)), vM(upc, Math.sin(ang)))), c = vA(cab, vM(mand, R * 0.9)); out.push(el(c, [R * 0.85, R * 0.25, R * 0.9], null));
      for (let j = 0; j < 5; j++) { const z = vA(c, vA(vM(lat, (j - 2) * R * 0.32), vM(upc, -s * R * 0.2))); out.push(tb(z, vA(z, vM(upc, -s * R * 0.35)), R * 0.06, R * 0.01, "claro")); } }
    return out; },
  cogumelo(E, k, P) { const out = [], h = (E.h || 1.2) * k, R = E.R * k, fs = P.fase || 0;
    out.push(tb([0, h * 0.2, 0], [0, h * 0.75, 0], R * 0.35, R * 0.3), el([0, h * 0.8, 0], [R, h * 0.18, R]));
    for (let i = 0; i < 6; i++) { const a = i * 1.1; out.push(el([Math.cos(a) * R * 0.6, h * 0.92, Math.sin(a) * R * 0.6], R * 0.12, null, "claro")); }
    for (const s of [1, -1]) { const b = [s * R * 0.2, h * 0.22, 0], f = Math.sin(fs * Math.PI * 2 + (s > 0 ? 0 : Math.PI)) * h * 0.08; out.push(tb(b, [s * R * 0.25, 0.02, f], R * 0.12, R * 0.09), el([s * R * 0.25, R * 0.05, f + R * 0.08], [R * 0.13, R * 0.06, R * 0.18])); out.push(tb([s * R * 0.3, h * 0.55, 0], [s * R * 0.65, h * 0.4, R * 0.1], R * 0.08, R * 0.06)); }
    olhos(out, [0, h * 0.62, R * 0.3], [0, 0, 1], [1, 0, 0], [0, 1, 0], R * 0.6, R * 0.12); return out; },
  mimico(E, k, P) { const out = [], L = E.L * k, W = (E.larg || E.L * 0.7) * k, H = (E.h || 0.5) * k, ab = Math.max(0, Math.min(1, P.boca ?? 0.6)), fs = P.fase || 0, pernas = E.pernas || 4, alt = H * (E.casa ? 1.1 : 0.35);
    const base = [0, alt + H * 0.4, 0];
    if (E.casa) { out.push(cx(base, [W / 2, H * 0.45, L / 2]), pl(vA(base, [-W * 0.55, H * 0.4, 0]), vA(base, [0, H * 0.85, 0]), L, H * 0.05, [0, 0, 1], "escuro"), pl(vA(base, [W * 0.55, H * 0.4, 0]), vA(base, [0, H * 0.85, 0]), L, H * 0.05, [0, 0, 1], "escuro"), cx(vA(base, [0, -H * 0.1, L / 2]), [W * 0.12, H * 0.2, H * 0.02], "escuro"));
      for (const s of [1, -1]) { const q = vA(base, [s * W * 0.25, -H * 0.45, 0]), joe = vA(q, [s * W * 0.05, -alt * 0.45, -L * 0.25]), pe = [q[0], 0, q[2] + Math.sin(fs * Math.PI * 2 + (s > 0 ? 0 : Math.PI)) * L * 0.2]; out.push(tb(q, joe, W * 0.05, W * 0.035), tb(joe, pe, W * 0.035, W * 0.025)); for (let d = -1; d <= 1; d++) out.push(tb(pe, vA(pe, [d * W * 0.06, 0, W * 0.12]), W * 0.015, W * 0.01, "escuro")); }
      return out; }
    out.push(cx(base, [W / 2, H * 0.35, L / 2]));
    const dob = vA(base, [0, H * 0.35, -L / 2]), angT = (10 + ab * 70) * D2, tampa = vA(dob, [0, Math.sin(angT) * L * 0.5, Math.cos(angT) * L * 0.5]); out.push(Object.assign(pl(dob, vA(dob, vM(vS(tampa, dob), 2)), W, H * 0.12, [1, 0, 0]), {}));
    for (let j = 0; j < 6; j++) { const x = (j - 2.5) * W / 6; out.push(tb(vA(base, [x, H * 0.35, L * 0.45]), vA(base, [x, H * 0.55, L * 0.45]), W * 0.04, W * 0.005, "claro"), tb(vA(tampa, [x, -H * 0.05, 0]), vA(tampa, [x, -H * 0.22, -L * 0.04]), W * 0.04, W * 0.005, "claro")); }
    if (!E.armario) out.push(tb(vA(base, [0, H * 0.4, L * 0.2]), vA(base, [W * 0.1, H * 0.2, L * 0.75]), W * 0.07, W * 0.03, "escuro"));
    for (let i = 0; i < pernas; i++) { const s = i % 2 ? 1 : -1, z = (Math.floor(i / 2) / Math.max(1, pernas / 2 - 1) - 0.5) * L * 0.7, b = vA(base, [s * W * 0.45, -H * 0.3, z]); perna3(out, b, [b[0] + s * W * 0.45, 0, b[2] + Math.sin(fs * 6 + i) * L * 0.1], H * 0.3, W * 0.04); }
    if (E.armario) out.push(cx(vA(base, [0, H * 0.9, 0]), [W / 2, H * 0.6, L / 2])); return out; },
  enxame(E, k, P) { const out = [], R = (E.R || 0.6) * k, n = E.n || 24, fs = P.fase || 0, h = (E.flutua ?? 1.2) * k + R, forma = E.formato || "esfera", t = (E.individuo || 0.04) * k;
    for (let i = 0; i < n; i++) { const u = (i * 0.618034) % 1, v = (i + 0.5) / n; let p;
      if (forma === "coluna") p = [Math.cos(u * Math.PI * 2 + fs * 3) * R * 0.4, h - R + v * R * 2.5, Math.sin(u * Math.PI * 2 + fs * 3) * R * 0.4];
      else if (forma === "seta") { const s = i % 2 ? 1 : -1, j = Math.floor(i / 2); p = [s * j * R * 0.16, h, R - j * R * 0.18]; }
      else { const th = u * Math.PI * 2 + fs * 2, ph = Math.acos(1 - 2 * v); p = [Math.sin(ph) * Math.cos(th) * R, h + Math.cos(ph) * R * 0.7, Math.sin(ph) * Math.sin(th) * R]; }
      if (E.passaro) { const dir = vN([Math.cos(u * 6), 0, Math.sin(u * 6) + 1]); for (const s of [1, -1]) out.push(pl(p, vA(p, vA(vM(vN(vX([0, 1, 0], dir)), s * t * 3), [0, t * Math.sin(fs * 8 + i), 0])), t * 1.2, t * 0.2, dir, "escuro")); out.push(el(p, [t * 0.6, t * 0.5, t * 1.2], dir)); }
      else out.push(el(p, [t, t * 0.8, t * 1.3], null, E.claro ? "claro" : null)); } return out; },
  andador(E, k, P) { const out = [], h = (E.h || 3) * k, ag = P.agacha || 0, cab = [0, h * (0.78 - ag * 0.12), 0], gi = (P.cabecaGiro || 0) * D2, fs = P.fase || 0;
    out.push(cx(cab, [h * 0.2, h * 0.1, h * 0.17]), cx(vA(cab, rY([0, h * 0.02, h * 0.17], gi)), [h * 0.12, h * 0.04, h * 0.02], "claro"));
    for (const s of [1, -1]) { out.push(tb(vA(cab, rY([s * h * 0.22, 0, h * 0.05], gi)), vA(cab, rY([s * h * 0.24, -h * 0.02, h * 0.32], gi)), h * 0.025, h * 0.02, "escuro"));
      const q = vA(cab, [s * h * 0.18, -h * 0.08, 0]), passo = Math.sin(fs * Math.PI * 2 + (s > 0 ? 0 : Math.PI)) * h * 0.12, joe = vA(q, [s * h * 0.04, -h * (0.25 - ag * 0.08), h * 0.18]), jar = vA(joe, [0, -h * 0.22, -h * 0.2]), pe = [jar[0], 0.02, jar[2] + h * 0.05 + passo];
      out.push(el(q, h * 0.05), tb(q, joe, h * 0.05, h * 0.04), el(joe, h * 0.045), tb(joe, jar, h * 0.04, h * 0.035), el(jar, h * 0.035), tb(jar, vA(pe, [0, h * 0.02, 0]), h * 0.03, h * 0.025), cx(vA(pe, [0, h * 0.015, h * 0.04]), [h * 0.05, h * 0.015, h * 0.1], "escuro")); }
    return out; },
  roboAranha(E, k, P) { const out = [], R = E.R * k, h = (E.h || 1) * k, n = E.pernas || 4, fs = P.fase || 0, c = [0, h * 0.75, 0];
    out.push(el(c, [R, R * 0.4, R]), cx(vA(c, [0, R * 0.45, 0]), [R * 0.4, R * 0.18, R * 0.4]), el(vA(c, [0, R * 0.1, R * 0.85]), R * 0.18, null, "claro"));
    for (let i = 0; i < n; i++) { const a = (i + 0.5) / n * Math.PI * 2, d = [Math.cos(a), 0, Math.sin(a)], b = vA(c, vM(d, R * 0.9)), pe = [d[0] * R * 2.6, 0, d[2] * R * 2.6 + Math.sin(fs * Math.PI * 2 + i * Math.PI) * R * 0.3]; perna3(out, b, pe, h * 0.55, R * 0.1); out.push(el(pe, R * 0.1, null, "escuro")); }
    return out; },
  esteira(E, k, P) { const out = [], L = E.L * k, W = (E.larg || E.L * 0.6) * k, H = (E.h || 0.8) * k, gi = (P.cabecaGiro || 0) * D2, el0 = (P.pescoco || 0) * D2;
    if (E.domestico) { out.push(tb([0, H * 0.1, 0], [0, H * 0.75, 0], W * 0.45, W * 0.42), el([0, H * 0.78, 0], [W * 0.45, H * 0.2, W * 0.45], null, "claro"), el([0, H * 0.82, W * 0.38], W * 0.08, null, "escuro")); for (const s of [1, -1]) out.push(tb([s * W * 0.47, H * 0.08, 0], [s * W * 0.5, H * 0.08, 0], H * 0.08, H * 0.08, "escuro"), tb([s * W * 0.45, H * 0.5, 0], [s * W * 0.7, H * 0.4, W * 0.3], W * 0.05, W * 0.04)); return out; }
    for (const s of [1, -1]) { out.push(cx([s * W * 0.4, H * 0.22, 0], [W * 0.12, H * 0.22, L * 0.5], "escuro")); for (let i = 0; i < 5; i++) out.push(tb([s * W * 0.53, H * 0.2, (i - 2) * L * 0.22], [s * W * 0.55, H * 0.2, (i - 2) * L * 0.22], H * 0.15, H * 0.15)); }
    out.push(cx([0, H * 0.5, 0], [W * 0.32, H * 0.16, L * 0.45])); const tr = [0, H * 0.78, -L * 0.05]; out.push(el(tr, [W * 0.28, H * 0.16, W * 0.3]));
    const can = rY(rX([0, 0, 1], -el0), gi); out.push(tb(vA(tr, vM(can, W * 0.25)), vA(tr, vM(can, L * 0.75)), H * 0.06, H * 0.05)); return out; },
  drone(E, k, P) { const out = [], R = E.R * k, h = (E.flutua ?? 1.8) * k + R, c = [0, h, 0], fs = P.fase || 0, n = E.rotores || 4;
    out.push(el(c, [R * 0.6, R * 0.25, R * 0.8]), el(vA(c, [0, -R * 0.25, R * 0.5]), R * 0.15, null, "escuro"));
    for (let i = 0; i < n; i++) { const a = (i + 0.5) / n * Math.PI * 2, b = vA(c, [Math.cos(a) * R * 1.3, R * 0.1, Math.sin(a) * R * 1.3]); out.push(tb(c, b, R * 0.07, R * 0.06), tb(b, vA(b, [0, R * 0.12, 0]), R * 0.08, R * 0.08, "escuro"), to(vA(b, [0, R * 0.14, 0]), R * 0.55, R * 0.04, [0, 1, 0], "claro"));
      out.push(cx(vA(b, [0, R * 0.16, 0]), [R * 0.5, R * 0.01, R * 0.05], "claro", rY([1, 0, 0], fs * 20 + i))); }
    for (const s of [1, -1]) out.push(tb(vA(c, [s * R * 0.4, -R * 0.15, 0]), vA(c, [s * R * 0.5, -R * 0.6, 0]), R * 0.04, R * 0.04), tb(vA(c, [s * R * 0.5, -R * 0.6, -R * 0.5]), vA(c, [s * R * 0.5, -R * 0.6, R * 0.5]), R * 0.04, R * 0.04));
    return out; }
};
/* espécies: plano, L = comprimento, R = raio (m), h = altura (m), cor e detalhes. "manequim" diz o número na lista dos 68. */
const CR_ESPECIES_2 = {
  canguru: { plano: "saltador", L: 1.4, R: 0.3, h: 1.5, cauda: 1.0, cor: "#a87a52" }, wallaby: { plano: "saltador", L: 0.8, R: 0.18, h: 0.8, cauda: 0.6, cor: "#9a8070" }, coelhoEmPe: { plano: "saltador", L: 0.4, R: 0.1, h: 0.4, cauda: 0.05, orelha: 0.35, cor: "#d8d0c4" },
  morcego: { plano: "dragao", L: 0.14, R: 0.03, env: 0.4, patas: 2, cor: "#3a3036" }, pterossauro: { plano: "dragao", L: 2.5, R: 0.18, env: 7, patas: 2, cor: "#7a6a5a", focinho: 0.25 },
  libelula: { plano: "insetoVoador", L: 0.09, R: 0.005, asaForma: "longa", abd: 0.3, cor: "#3a8ac8" }, abelha: { plano: "insetoVoador", L: 0.015, R: 0.002, gordo: true, listras: true, ferrao: true, asaForma: "pequena", cor: "#e0b030" },
  vespa: { plano: "insetoVoador", L: 0.025, R: 0.002, listras: true, ferrao: true, asaForma: "pequena", cor: "#d8a020" }, borboleta: { plano: "insetoVoador", L: 0.04, R: 0.0025, asaForma: "redonda", cor: "#e07a2a" }, mariposa: { plano: "insetoVoador", L: 0.04, R: 0.003, gordo: true, asaForma: "redonda", cor: "#8a7a6a" },
  besouroVoador: { plano: "insetoVoador", L: 0.05, R: 0.01, gordo: true, asaForma: "pequena", cor: "#2a3a2a" },
  lesma: { plano: "molusco", L: 0.12, R: 0.012, cor: "#a8905a" }, caracol: { plano: "molusco", L: 0.07, R: 0.012, concha: true, cor: "#9a7a5a" }, lesmaGigante: { plano: "molusco", L: 3, R: 0.35, cor: "#6a8a4a" },
  sanguessuga: { plano: "verme", L: 0.1, R: 0.006, cor: "#3a2a2a" }, vermeGigante: { plano: "verme", L: 30, R: 1.2, dentes: true, ereto: 0.6, gordo: true, cor: "#b08a5a" }, vermeTunel: { plano: "verme", L: 6, R: 0.35, dentes: true, cor: "#8a6a6a" },
  raia: { plano: "raia", L: 1.4, larg: 1.2, R: 0.08, cauda: 1.2, cor: "#7a7060", aquatico: true }, manta: { plano: "raia", L: 2.5, larg: 5, R: 0.25, cauda: 0.8, chifres: true, cor: "#2a2c34", aquatico: true }, linguado: { plano: "raia", L: 0.6, larg: 0.35, R: 0.04, cauda: 0.1, cor: "#a8987a", aquatico: true },
  plesiossauro: { plano: "plesio", L: 9, R: 0.9, pescoco: 0.5, cauda: 0.25, cor: "#5a7a7a", aquatico: true }, mosassauro: { plano: "plesio", L: 12, R: 1.1, pescoco: 0.12, focinho: true, cauda: 0.4, cauda2: true, cor: "#4a5a6a", aquatico: true }, monstroDoLago: { plano: "plesio", L: 12, R: 1.2, pescoco: 0.55, cauda: 0.3, cor: "#3a5a4a", aquatico: true },
  aguaViva: { plano: "radial", radial: "aguaViva", R: 0.25, h: 0.6, cor: "#d8a8d8", aquatico: true }, estrelaDoMar: { plano: "radial", radial: "estrela", R: 0.1, cor: "#e07a3a" }, ouricoDoMar: { plano: "radial", radial: "ourico", R: 0.05, cor: "#4a2a4a" }, anemona: { plano: "radial", radial: "anemona", R: 0.06, h: 0.12, cor: "#e06a8a" },
  centopeia: { plano: "miriapode", L: 0.2, R: 0.006, segmentos: 18, cor: "#8a4a2a" }, lacraia: { plano: "miriapode", L: 0.12, R: 0.005, segmentos: 14, cor: "#6a5a3a" }, embua: { plano: "miriapode", L: 0.15, R: 0.006, segmentos: 20, cilindrico: true, cor: "#3a3036" }, centopeiaGigante: { plano: "miriapode", L: 8, R: 0.25, segmentos: 20, cor: "#7a3a2a" },
  gosma: { plano: "gosma", R: 0.4, cor: "#6ac86a" }, slimeRei: { plano: "gosma", R: 1.4, pseudopodes: 5, cor: "#5a9ae0" }, ameba: { plano: "gosma", R: 0.3, semOlhos: true, nucleo: true, pseudopodes: 5, cor: "#a8c8a8" }, gelatinaViva: { plano: "gosma", R: 1.2, cubo: true, cor: "#8ad8d0" },
  olhoFlutuante: { plano: "orbe", R: 0.4, olhao: true, pedunculos: 8, flutua: 0.7, cor: "#8a5a7a" }, espiritoEsfera: { plano: "orbe", R: 0.3, aneis: true, flutua: 1.4, cor: "#bfe8ff" }, fogoFatuo: { plano: "orbe", R: 0.12, chama: true, flutua: 1, cor: "#9ae0ff" },
  plantaCarnivora: { plano: "planta", h: 1.6, R: 0.35, cor: "#5a9a4a" }, florMonstro: { plano: "planta", h: 2, R: 0.4, flor: true, cor: "#d85a8a" }, mandragora: { plano: "planta", h: 0.35, R: 0.05, mandragora: true, cor: "#a8845a" },
  cogumeloAndante: { plano: "cogumelo", h: 1.1, R: 0.45, cor: "#c84a3a" }, cogumeloGigante2: { plano: "cogumelo", h: 2.4, R: 0.9, cor: "#b8a07a" },
  bauMimico: { plano: "mimico", L: 0.6, larg: 0.9, h: 0.55, cor: "#8a5a32" }, casaComPernas: { plano: "mimico", L: 3, larg: 3, h: 2.5, casa: true, cor: "#8a6a4a" }, armarioMonstro: { plano: "mimico", L: 0.6, larg: 1.0, h: 1.0, armario: true, pernas: 4, cor: "#6a4a3a" },
  enxameInsetos: { plano: "enxame", R: 0.7, n: 40, individuo: 0.025, cor: "#3a3a30" }, bandoCorvos: { plano: "enxame", R: 2.5, n: 14, individuo: 0.12, passaro: true, formato: "seta", flutua: 3, cor: "#2a2a30" }, nuvemEspiritos: { plano: "enxame", R: 1.2, n: 28, individuo: 0.08, claro: true, formato: "coluna", cor: "#cfe6ff" },
  andador: { plano: "andador", h: 4, cor: "#8a8f96" }, andadorPequeno: { plano: "andador", h: 2, cor: "#6a7a5a" },
  roboAranha: { plano: "roboAranha", R: 0.5, h: 0.9, pernas: 4, cor: "#9a9ea6" }, roboSeisPernas: { plano: "roboAranha", R: 1.2, h: 2, pernas: 6, cor: "#6a6e76" },
  tanqueRobo: { plano: "esteira", L: 3, larg: 2, h: 1.6, cor: "#6a7a5a" }, roboDomestico: { plano: "esteira", L: 0.5, larg: 0.5, h: 1.1, domestico: true, cor: "#d8dce4" },
  drone: { plano: "drone", R: 0.25, flutua: 1.8, cor: "#3a3e46" }, naveDrone: { plano: "drone", R: 1.4, flutua: 3, rotores: 6, cor: "#b8bcc4" }
};
const CR_SINONIMOS_2 = { "canguru": "canguru", "libélula": "libelula", "lesma-gigante": "lesmaGigante", "verme-gigante": "vermeGigante", "verme-da-areia": "vermeGigante", "arraia": "raia", "arraia-manta": "manta", "plesiossauro": "plesiossauro", "monstro-do-lago": "monstroDoLago",
  "agua-viva": "aguaViva", "água-viva": "aguaViva", medusa: "aguaViva", "estrela-do-mar": "estrelaDoMar", "ourico-do-mar": "ouricoDoMar", "ouriço-do-mar": "ouricoDoMar", "anêmona": "anemona", "centopéia": "centopeia", "embuá": "embua", slime: "gosma", "slime-rei": "slimeRei", "olho-flutuante": "olhoFlutuante",
  "fogo-fatuo": "fogoFatuo", "fogo-fátuo": "fogoFatuo", "will-o-wisp": "fogoFatuo", "planta-carnivora": "plantaCarnivora", "planta-carnívora": "plantaCarnivora", "mandrágora": "mandragora", "cogumelo-andante": "cogumeloAndante", mimico: "bauMimico", "mímico": "bauMimico", "baú-mímico": "bauMimico",
  "casa-com-pernas": "casaComPernas", enxame: "enxameInsetos", "bando-de-corvos": "bandoCorvos", "mecha-andador": "andador", "robo-aranha": "roboAranha", "robô-aranha": "roboAranha", tanque: "tanqueRobo", "robo-domestico": "roboDomestico", "robô-doméstico": "roboDomestico", quadricoptero: "drone", "quadricóptero": "drone", wallabi: "wallaby" };
export { P2 as CR_PLANOS_2, CR_ESPECIES_2, CR_SINONIMOS_2 };
