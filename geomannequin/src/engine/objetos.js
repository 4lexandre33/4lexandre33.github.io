/* GeoMannequin — objetos simples da cena: banco, cadeira, caixa, degrau, mesa e parede.
   Cada objeto é um conjunto de caixas (no mundo, apoiadas no chão). São desenhados no mesmo estilo do manequim
   (contorno, tons pela luz, sombra no chão), entram nas camadas (com profundidade, para esconder e ser escondidos)
   e na colisão (cada caixa vira um conjunto de cápsulas). 1 R ≈ 11,4 cm. */
import { CX, CY, D, H, W, clamp, f1 } from "./matematica.js";
import { makeXf } from "./camera.js";
import { effScale } from "./projecao.js";
import { FINO } from "./zbuffer.js";
import {objectRigidPose,rigidPoint,rigidDirection} from "./rigid-transform.js";
import { COMPOSTOS } from "./objetos-compostos.js";

/* medidas padrão (R): largura (x), profundidade (z), altura (y) */
const TIPOS_OBJETO = {
  cadeiraVazada:{nome:"cadeira com travessa",larg:4,prof:4,alt:4,encosto:4.2},
  mesaComAlca:{nome:"mesa com alça",larg:7,prof:4,alt:5},
  baseRetangular:{nome:"base retangular",larg:.3,prof:.3,alt:.9},
  basePerfil:{nome:"base de perfil",larg:.3,prof:.3,alt:.9},
  baseCircular:{nome:"base circular",larg:.3,prof:.3,alt:.9},
  bastao:{nome:"bastão",larg:.3,prof:.3,alt:7},
  cajado:{nome:"cajado",larg:.3,prof:.3,alt:13},
  espada:{nome:"espada de cena",larg:.3,prof:.3,alt:6},
  banco: { nome: "banco", larg: 4.2, prof: 3.4, alt: 4.0 },
  cadeira: { nome: "cadeira", larg: 4.0, prof: 4.0, alt: 4.0, encosto: 4.2 },
  caixa: { nome: "caixa", larg: 4.0, prof: 4.0, alt: 4.0 },
  cubo: { nome: "cubo", larg: 4.0, prof: 4.0, alt: 4.0 },
  degrau: { nome: "degrau", larg: 8.0, prof: 2.6, alt: 1.6 },
  mesa: { nome: "mesa", larg: 10.0, prof: 6.0, alt: 6.5 },
  cama: { nome: "cama", larg: 8.8, prof: 17.5, alt: 4.2, cabeceira: 4.0 },
  parede: { nome: "parede", larg: 20.0, prof: 0.6, alt: 22.0 },
  /* cilindros: raio e altura */
  cilindro: { nome: "cilindro", forma: "cilindro", raio: 2.0, alt: 4.0 },
  copo: { nome: "copo", forma: "cilindro", raio: 0.35, alt: 1.0 },
  coluna: { nome: "coluna", forma: "cilindro", raio: 1.4, alt: 22.0 },
  barril: { nome: "barril", forma: "cilindro", raio: 2.3, alt: 7.6 },
  mesaRedonda: { nome: "mesa redonda", forma: "cilindro", raio: 4.0, alt: 6.5 }
};
TIPOS_OBJETO.corda = { nome: "corda / corrente", larg: 0.2, prof: 0.2, alt: 0.2, composto: true, grupo: "corda" };
for (const [k, t] of Object.entries(COMPOSTOS)) TIPOS_OBJETO[k] = { nome: t.nome, larg: t.larg, prof: t.prof, alt: t.alt, composto: true, grupo: t.grupo };
const ehCilindro = o => (TIPOS_OBJETO[o.tipo] || {}).forma === "cilindro";
function objetoPadrao(tipo, o) {
  const t = TIPOS_OBJETO[tipo]; if (!t) throw new Error("Objeto desconhecido: “" + tipo + "”. Opções: " + Object.keys(TIPOS_OBJETO).join(", ") + ".");
  const base = t.forma === "cilindro" ? { tipo, x: 0, z: 0, giro: 0, raio: t.raio, larg: 2 * t.raio, prof: 2 * t.raio, alt: t.alt } : { tipo, x: 0, z: 0, giro: 0, larg: t.larg, prof: t.prof, alt: t.alt };
  const r = Object.assign(base, t.encosto ? { encosto: t.encosto } : {}, t.cabeceira ? { cabeceira: t.cabeceira } : {}, o || {});
  if (t.forma === "cilindro") { r.larg = r.prof = 2 * r.raio; }
  return r;
}
/* partes do objeto em coordenadas locais (base no chão, centro em x/z):
   caixa {c, h:[meia largura, meia altura, meia prof.]} ou cilindro {cil:true, c, r, hh: meia altura} */
// Extrusão de contornos personalizados por faixas. As mesmas caixas definem
// o volume desenhado, o volume de colisão e a superfície de contato.
function normalizarPerfil(vertices){
  if(!Array.isArray(vertices)||vertices.length<3||vertices.length>24||
    vertices.some(q=>!Array.isArray(q)||q.length!==2||!q.every(Number.isFinite)))
    throw Error("Perfil: use de 3 a 24 vértices [x,y].");
  const centro=[0,1].map(i=>(Math.min(...vertices.map(q=>q[i]))+Math.max(...vertices.map(q=>q[i])))/2);
  const pontos=vertices.map(q=>q.map((v,i)=>v-centro[i]));
  const raio=Math.max(...pontos.map(q=>Math.hypot(...q)));
  if(!Number.isFinite(raio)||raio<1e-7)throw Error("Perfil sem extensão.");
  const norm=pontos.map(q=>q.map(v=>v/raio));
  const area=norm.reduce((s,[x,y],i)=>{const b=norm[(i+1)%norm.length];return s+x*b[1]-y*b[0]},0);
  if(Math.abs(area)<.001)throw Error("Perfil sem área suficiente.");
  return norm;
}
function extrudarPerfil(pontos,d,centro,comprimento,horizontal){
  const out=[],min=Math.min(...pontos.map(q=>q[1])),max=Math.max(...pontos.map(q=>q[1])),passo=(max-min)/12;
  for(let i=0;i<12;i++){
    const y=min+(i+.5)*passo,xs=[];
    pontos.forEach((a,j)=>{
      const b=pontos[(j+1)%pontos.length];
      if((a[1]>y)!==(b[1]>y))xs.push(a[0]+(b[0]-a[0])*(y-a[1])/(b[1]-a[1]));
    });
    xs.sort((a,b)=>a-b);
    for(let j=1;j<xs.length;j+=2){
      const x=(xs[j]+xs[j-1])*d/4,w=(xs[j]-xs[j-1])*d/4,h=passo*d/4;
      const delta=horizontal?[0,y*d/2,x]:[x,0,y*d/2];
      out.push({c:centro.map((v,k)=>v+delta[k]),h:horizontal?[comprimento/2,h,w]:[w,comprimento/2,h]});
    }
  }
  return out;
}
function medidasDaPega(o){
  if(!o.modeloMao||!(o.secaoPega>0))throw Error("Selecione um modelo gerado na mão.");
  const d=o.secaoPega,perfil=o.perfilPega;
  const quadrada=["cadeiraVazada","mesaComAlca","baseRetangular"].includes(o.tipo);
  let largura=d,altura=d,area=quadrada?d*d:Math.PI*d*d/4;
  if(perfil){
    const amplitude=eixo=>{
      const valores=perfil.map(q=>q[eixo]);
      return (Math.max(...valores)-Math.min(...valores))*d/2;
    };
    largura=amplitude(0);altura=amplitude(1);
    const dobro=perfil.reduce((s,[x,y],i)=>{
      const b=perfil[(i+1)%perfil.length];return s+x*b[1]-y*b[0];
    },0);
    area=Math.abs(dobro)*d*d/8;
  }
  return {largura,altura,area,comprimento:o.comprimentoPega??null};
}
function partesLocais(o) {
  if (o.tipo === "corda" && Array.isArray(o.pontosCorda)) return partesCorda(o);
  if (COMPOSTOS[o.tipo] && !o._guiaPega) return COMPOSTOS[o.tipo].partes(o);
  const L = o.larg / 2, P = o.prof / 2, A = o.alt, out = [], perna = (x, z, alt) => out.push({ c: [x, alt / 2, z], h: [0.17, alt / 2, 0.17] });
  const d=o.secaoPega||.25;
  if(o._guiaPega){
    const centro=o._guiaPega,comprimento=o.comprimentoPega??Math.min(o.alt,.8);
    const horizontal=["cadeiraVazada","mesaComAlca"].includes(o.tipo);
    if(o.perfilPega)return extrudarPerfil(o.perfilPega,d,centro,comprimento,horizontal);
    if(horizontal)return [{c:centro,h:[comprimento/2,d/2,d/2]}];
    if(o.tipo==="baseRetangular")return [{c:centro,h:[d/2,comprimento/2,d/2]}];
    return [{cil:true,c:centro,hh:comprimento/2,r:d/2}];
  }
  if(o.tipo==="cadeiraVazada"||o.tipo==="mesaComAlca"){
    const cadeira=o.tipo==="cadeiraVazada";
    const corpo=partesLocais({...o,tipo:cadeira?"banco":"mesa"});
    const y=cadeira?A+(o.encosto||4.2):A-.5;
    const z=cadeira?-P+.18:P+.65;
    for(const lado of [-1,1]){
      const x=lado*(L-.17);
      corpo.push(cadeira?{c:[x,(A+y)/2,z],h:[.13,(y-A)/2,.13]}:
        {c:[x,y,(P+z)/2],h:[.13,.13,(z-P)/2+.18]});
    }
    if(o.perfilPega)return corpo.concat(extrudarPerfil(o.perfilPega,d,[0,y,z],2*L,true));
    corpo.push({c:[0,y,z],h:[L,d/2,d/2]});
    return corpo;
  }
  if(["basePerfil","baseRetangular","baseCircular","espada","cajado","bastao"].includes(o.tipo)){
    if(o.tipo==="basePerfil"&&!o.perfilPega)return [{c:[0,A/2,0],h:[d/2,A/2,d/2]}];
    if(o.tipo==="baseRetangular"&&!o.perfilPega)return [{c:[0,A/2,0],h:[d/2,A/2,d/2]}];
    const cabo=o.tipo==="espada"?1.4:A;
    if(o.perfilPega)out.push(...extrudarPerfil(o.perfilPega,d,[0,cabo/2,0],cabo,false));
    else out.push({cil:true,c:[0,cabo/2,0],hh:cabo/2,r:d/2});
    if(o.tipo==="espada")out.push({c:[0,cabo,0],h:[.52,.08,.12]},
      {c:[0,(A+cabo)/2,0],h:[.18,(A-cabo)/2,.05]});
    if(o.tipo==="cajado")out.push({cil:true,c:[0,A-.2,0],hh:.2,r:d});
    return out;
  }
  if (o.tipo === "mesaRedonda") {
    const t = 0.3, b = 0.2; out.push({ cil: true, c: [0, A - t / 2, 0], r: o.raio, hh: t / 2 }); out.push({ cil: true, c: [0, (A - t + b) / 2, 0], r: Math.max(0.35, o.raio * 0.12), hh: (A - t - b) / 2 });
    out.push({ cil: true, c: [0, 0.1, 0], r: Math.max(0.9, o.raio * 0.45), hh: 0.1 }); return out;
  }
  if (ehCilindro(o)) { out.push({ cil: true, c: [0, A / 2, 0], r: o.raio, hh: A / 2 }); return out; }
  if (o.tipo === "banco" || o.tipo === "cadeira" || o.tipo === "mesa") {
    const t = o.tipo === "mesa" ? 0.3 : 0.35;
    out.push({ c: [0, A - t / 2, 0], h: [L, t / 2, P] });
    const m = o.tipo === "mesa" ? 0.5 : 0.3;
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => perna(a * (L - m), b * (P - m), A - t));
    if (o.tipo === "cadeira") {
      const e = o.encosto || 4.2;
      out.push({ c: [0, A + e / 2, -P + 0.18], h: [L, e / 2, 0.18] });
    }
  } else if (o.tipo === "cama") {
    /* estrado + colchão e cabeceira (no lado −z local) */
    /* colchão até a cabeceira (as peças só se tocam, nunca se atravessam: assim a ordem de desenho fica certa) */
    out.push({ c: [0, A / 2, 0.25], h: [L, A / 2, P - 0.25] });
    const cb = o.cabeceira || 4.0; out.push({ c: [0, (A + cb) / 2, -P + 0.25], h: [L, (A + cb) / 2, 0.25] });
  } else out.push({ c: [0, A / 2, 0], h: [L, A / 2, P] });
  return out;
}
function caixasLocais(o) { return partesLocais(o).filter(b => !b.cil); }
/* base do objeto: no chão (g0) ou em cima de outro (o.base = altura do topo do de baixo, mantida pela cena) */
function baseY(o, g0) { return g0 + (o.base || 0); }
/* partes no mundo: centro, eixos (girados pelo "giro" do objeto) e medidas */
function partesDoObjeto(o, g0) {
  const pose=objectRigidPose(o,g0);
  const eixos=[[pose.M[0],pose.M[3],pose.M[6]],
               [pose.M[1],pose.M[4],pose.M[7]],
               [pose.M[2],pose.M[5],pose.M[8]]];
  return partesLocais(o).map(b => {
    const e = b.R ? [0, 1, 2].map(k => rigidDirection(pose, [b.R[k], b.R[3 + k], b.R[6 + k]])) : eixos;
    const q = Object.assign({}, b, { c: rigidPoint(pose, b.c), e });
    if (b.cil) { q.r0 = b.r; q.r1 = b.r1 ?? b.r; q.r = Math.max(q.r0, q.r1); q.h = [q.r, b.hh, q.r]; }
    else if (b.esf) q.h = b.r.slice();
    else if (b.toro) q.h = [b.Rm + b.rt, b.ra || b.rt, b.Rm + b.rt];
    if (b.meio) q.meioW = rigidDirection(pose, b.meio.slice(0, 3));
    return q;
  });
}
/* corda/corrente: cilindros finos entre pontos (locais ao pivô do objeto, sem giro) */
function partesCorda(o) {
  const P = o.pontosCorda, r = o.raioCorda || 0.09, out = [];
  for (let i = 1; i < P.length; i++) {
    const a = P[i - 1], b = P[i], d = b.map((v, k) => v - a[k]), L = Math.hypot(...d); if (L < 1e-4) continue;
    const Y = d.map(v => v / L); let X = Math.abs(Y[1]) < 0.9 ? [Y[2], 0, -Y[0]] : [1, 0, 0]; const lx = Math.hypot(...X); X = X.map(v => v / lx);
    const Z = [X[1] * Y[2] - X[2] * Y[1], X[2] * Y[0] - X[0] * Y[2], X[0] * Y[1] - X[1] * Y[0]];
    out.push({ cil: true, c: a.map((v, k) => (v + b[k]) / 2), r, hh: L / 2 + (o.corrente ? 0 : r * 0.6), R: [X[0], Y[0], Z[0], X[1], Y[1], Z[1], X[2], Y[2], Z[2]], corda: true, elo: o.corrente ? i : 0 });
  }
  return out;
}
function caixasDoObjeto(o, g0) { return partesDoObjeto(o, g0); }
/* topo de apoio (para sentar/subir ou pôr um objeto em cima): altura no mundo */
function alturaApoio(o, g0) { return baseY(o, g0) + o.alt; }

/* cápsulas que preenchem cada parte (para a colisão com os manequins e entre objetos) */
function capsulasObjeto(o, g0) {
  const caps = [];
  for (const b of partesDoObjeto(o, g0)) {
    if (b.esf) { /* elipsoide: cápsula no eixo mais longo, raio do do meio */
      const idx = [0, 1, 2].sort((i, j) => b.r[j] - b.r[i]), L = Math.max(0, b.r[idx[0]] - b.r[idx[1]]), u = b.e[idx[0]];
      caps.push({ nome: o.tipo, a: b.c.map((v, i) => v - u[i] * L), b: b.c.map((v, i) => v + u[i] * L), r: (b.r[idx[1]] + b.r[idx[2]]) / 2 }); continue; }
    if (b.toro) { const n = 14, rr = Math.min(b.rt, b.ra || b.rt), P = k => { const a = k / n * 2 * Math.PI; return b.c.map((v, i) => v + b.Rm * (Math.cos(a) * b.e[0][i] + Math.sin(a) * b.e[2][i])); };
      for (let k = 0; k < n; k++) { const A = P(k), B = P(k + 1), mid = A.map((v, i) => (v + B[i]) / 2 - b.c[i]);
        if (b.meioW) { const l = Math.hypot(...mid) || 1, d = mid.reduce((s, v, i) => s + v * b.meioW[i], 0) / l; if (d < (b.meio[3] || 0) - 0.15) continue; }
        caps.push({ nome: o.tipo, a: A, b: B, r: rr }); } continue; }
    if (b.cil) {
      /* cilindro em pé: alto → uma cápsula vertical; baixo e largo (tampo, copo largo) → cordas horizontais */
      if (b.hh >= b.r * 0.9) { const l = Math.max(0, b.hh - b.r),u=b.e[1]; caps.push({ nome: o.tipo, a: b.c.map((v,i)=>v-u[i]*l), b: b.c.map((v,i)=>v+u[i]*l), r: b.r }); }
      else { const n = Math.max(1, Math.ceil(b.r / Math.max(0.05, b.hh * 0.9)));
        for (let k = 0; k < n; k++) { const off = n === 1 ? 0 : -b.r + b.hh + (2 * b.r - 2 * b.hh) * k / (n - 1), w = Math.sqrt(Math.max(0, b.r * b.r - off * off)), len = Math.max(0, w - b.hh);
          caps.push({ nome: o.tipo,
            a:b.c.map((v,i)=>v-b.e[0][i]*len+b.e[2][i]*off),
            b:b.c.map((v,i)=>v+b.e[0][i]*len+b.e[2][i]*off),r:b.hh }); } }
      continue;
    }
    const idx = [0, 1, 2].sort((i, j) => b.h[i] - b.h[j]), [a0, a1, a2] = idx, r = b.h[a0];
    const n = Math.max(1, Math.ceil(b.h[a1] / Math.max(0.05, r * 0.9)));
    for (let k = 0; k < n; k++) {
      const off = n === 1 ? 0 : -b.h[a1] + r + (2 * b.h[a1] - 2 * r) * k / (n - 1), len = Math.max(0, b.h[a2] - r);
      const P = (t) => [0, 1, 2].map(q => b.c[q] + b.e[a1][q] * off + b.e[a2][q] * t);
      caps.push({ nome: o.tipo, a: P(-len), b: P(len), r });
    }
  }
  let lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  caps.forEach(c => [c.a, c.b].forEach(q => { for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], q[k] - c.r); hi[k] = Math.max(hi[k], q[k] + c.r); } }));
  return { caps, lo, hi };
}
/* ===== colisão entre objetos: todos ficam em pé (giram só no chão), então o teste é exato:
   separação no plano do chão (retângulo × retângulo, círculo × retângulo, círculo × círculo) e intervalo de altura ===== */
/* SAT 3D para móveis inclinados. Cilindros são OBBs conservadoras.
 * 15 eixos: 3 faces A, 3 faces B, 9 produtos vetoriais das arestas.
 */
function sobrepoePartes3D(A,B){
 const axes=[],sub=[B.c[0]-A.c[0],B.c[1]-A.c[1],B.c[2]-A.c[2]];
 for(const E of [...A.e,...B.e])axes.push(E);
 for(const a of A.e)for(const b of B.e){
  const v=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  if(Math.hypot(...v)>1e-7)axes.push(v);
 }
 let min=Infinity,n=[0,1,0];
 for(const v of axes){
  const len=Math.hypot(...v),ax=v.map(x=>x/len),dist=sub.reduce((z,x,i)=>z+x*ax[i],0);
  const radius=E=>E.e.reduce((z,e,i)=>z+E.h[i]*Math.abs(e.reduce((t,x,k)=>t+x*ax[k],0)),0);
  const overlap=radius(A)+radius(B)-Math.abs(dist);
  if(overlap<=0)return null;
  if(overlap<min){min=overlap;n=ax.map(x=>x*(dist>0?-1:1))}
 }
 return {prof:min,plano:min,ponto:A.c.map((v,i)=>(v+B.c[i])/2),n};
}
function sobrepoePartes(A, B) {
  if([A,B].some(q=>Math.abs(q.e[1][0])>1e-5||Math.abs(q.e[1][2])>1e-5))
    return sobrepoePartes3D(A,B);
  const yA = [A.c[1] - A.h[1], A.c[1] + A.h[1]], yB = [B.c[1] - B.h[1], B.c[1] + B.h[1]], oy = Math.min(yA[1], yB[1]) - Math.max(yA[0], yB[0]);
  if (oy <= 0) return null;
  const dx = B.c[0] - A.c[0], dz = B.c[2] - A.c[2];
  let prof, n;
  if (A.cil && B.cil) { const d = Math.hypot(dx, dz); prof = A.r + B.r - d; n = d > 1e-6 ? [-dx / d, -dz / d] : [1, 0]; }
  else if (A.cil || B.cil) {
    const C = A.cil ? A : B, R = A.cil ? B : A, ux = [R.e[0][0], R.e[0][2]], uz = [R.e[2][0], R.e[2][2]];
    const vx = C.c[0] - R.c[0], vz = C.c[2] - R.c[2], lx = vx * ux[0] + vz * ux[1], lz = vx * uz[0] + vz * uz[1];
    const qx = Math.max(-R.h[0], Math.min(R.h[0], lx)), qz = Math.max(-R.h[2], Math.min(R.h[2], lz)), ex = lx - qx, ez = lz - qz, d = Math.hypot(ex, ez);
    let nl;
    if (d > 1e-6) { prof = C.r - d; nl = [ex / d, ez / d]; }
    else { const fx = R.h[0] - Math.abs(lx), fz = R.h[2] - Math.abs(lz); if (fx < fz) { prof = C.r + fx; nl = [Math.sign(lx) || 1, 0]; } else { prof = C.r + fz; nl = [0, Math.sign(lz) || 1]; } }
    /* nl aponta do retângulo para o círculo; n é a direção para empurrar A */
    const w = [nl[0] * ux[0] + nl[1] * uz[0], nl[0] * ux[1] + nl[1] * uz[1]]; n = A.cil ? w : [-w[0], -w[1]];
  } else {
    prof = 1e9; n = [1, 0];
    for (const E of [A, B]) for (const k of [0, 2]) {
      const ax = [E.e[k][0], E.e[k][2]], proj = R => Math.abs(R.h[0] * (R.e[0][0] * ax[0] + R.e[0][2] * ax[1])) + Math.abs(R.h[2] * (R.e[2][0] * ax[0] + R.e[2][2] * ax[1]));
      const dist = dx * ax[0] + dz * ax[1], ov = proj(A) + proj(B) - Math.abs(dist);
      if (ov < prof) { prof = ov; n = dist > 0 ? [-ax[0], -ax[1]] : ax; }
    }
  }
  if (prof <= 0) return null;
  /* empurrar para cima resolveria com menos? (coisa apoiada um pouco para dentro do tampo) — a profundidade é o menor dos dois */
  const ponto = [(A.c[0] + B.c[0]) / 2, (Math.max(yA[0], yB[0]) + Math.min(yA[1], yB[1])) / 2, (A.c[2] + B.c[2]) / 2];
  return { prof: Math.min(prof, oy), plano: prof, ponto, n: [n[0], 0, n[1]] };
}
function colisaoEntreObjetos(o1, o2, g0, tol) {
  tol = tol === undefined ? 0.03 : tol;
  const PA = partesDoObjeto(o1, g0), PB = partesDoObjeto(o2, g0); let best = null;
  for (const a of PA) for (const b of PB) { const r = sobrepoePartes(a, b); if (r && r.prof > tol && (!best || r.prof > best.prof)) best = r; }
  return best ? [Object.assign(best, { pa: "objeto", pb: "objeto" })] : [];
}
/* cores do objeto: as dele (o._cor, calculadas pela cena) ou a paleta neutra */
function hx(h) { const m = /^#?([0-9a-f]{6})$/i.exec(h || ""); if (!m) return null; const n = parseInt(m[1], 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
function mistura(a, b, t) { const A = hx(a), B = hx(b); if (!A || !B) return a; return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join(""); }
function paletaObjeto(o, pal) {
  const c = o._cor; if (!c) return pal;
  return Object.assign({}, pal, { fill: c.fill, ink: c.ink, shade1: mistura(c.fill, c.ink, 0.12), shade2: mistura(c.fill, c.ink, 0.26), shade3: mistura(c.fill, c.ink, 0.42) });
}

/* ===== desenho ===== */
/* posição do olho da câmera no mundo (para o nível de detalhe dos cenários grandes) */
function olhoDaCamera(p) { const cam = makeXf(Object.assign({}, p, { wRot: 0 })), ex = cam([1, 0, 0]), ey = cam([0, 1, 0]), ez = cam([0, 0, 1]), d = Math.max(3, p.camDist || 30);
  return [(p.tx || 0) + ex[2] * d, (p.ty || 0) + ey[2] * d, (p.tz || 0) + ez[2] * d]; }
function camInfo(p) {
  const cam = makeXf(Object.assign({}, p, { wRot: 0 })), S = effScale(p), d = Math.max(3, p.camDist || 30);
  const cs = w => cam([w[0] - (p.tx || 0), w[1] - (p.ty || 0), w[2] - (p.tz || 0)]);
  const tela = q => { const k = p.persp ? d / Math.max(0.2 * d, d - q[2]) : 1; return [CX + S * (q[0] * k + p.panX), CY - S * (q[1] * k + p.panY), q[2]]; };
  return { cam, cs, tela, d, S, persp: !!p.persp };
}
function luzCam(p) { const A = (p.lightAz || 0) * D, E = (p.lightEl || 45) * D; return [Math.sin(A) * Math.cos(E), Math.sin(E), Math.cos(A) * Math.cos(E)]; }
const FACES = [[0, 1, 3, 2], [4, 6, 7, 5], [0, 4, 5, 1], [2, 3, 7, 6], [0, 2, 6, 4], [1, 5, 7, 3]];
function cantos(b) { const out = []; for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) out.push([0, 1, 2].map(q => b.c[q] + b.e[0][q] * sx * b.h[0] + b.e[1][q] * sy * b.h[1] + b.e[2][q] * sz * b.h[2])); return out; }
/* desenha o objeto: faces visíveis com tom pela luz, contorno e sombra no chão; devolve também a profundidade por célula */
function desenharReferencia(grupo,p,pal,g0,L){
  const ci=camInfo(p),ld=luzCam(p),faces=[];
  for(const poligono of grupo.faces){
    const cam=poligono.map(ci.cs);
    if(ci.persp&&cam.some(q=>q[2]>ci.d*.85))continue;
    const [a,b,c]=cam,u=b.map((v,i)=>v-a[i]),v=c.map((n,i)=>n-a[i]);
    const normal=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
    const luz=Math.abs(normal.reduce((n,x,i)=>n+x*ld[i],0))/(Math.hypot(...normal)||1);
    faces.push({pts:cam.map(ci.tela),z:cam.reduce((n,q)=>n+q[2],0)/cam.length,luz});
  }
  faces.sort((a,b)=>a.z-b.z);
  const svg=faces.map(f=>'<path d="M'+f.pts.map(q=>f1(q[0])+" "+f1(q[1])).join("L")+
    'Z" fill="'+(L.fill?mistura(grupo.cor,"#171820",L.shade?.3*(1-f.luz):0):"none")+
    '" stroke="'+mistura(grupo.cor,"#171820",.45)+'" stroke-width=".7"/>').join("");
  const z=zDasFaces(faces);
  if(z&&FINO)z.fino=zDasFaces(faces,1);
  const lw=[[1,0,0],[0,1,0],[0,0,1]].map(v=>ci.cam(v).reduce((n,k,i)=>n+k*ld[i],0));
  const sombra=L.shadow&&lw[1]>.08?sombraPts(grupo.faces.flat(),lw,g0,ci,pal):"";
  return {svg,z,sombra,info:{depth:faces.at(-1)?.z??-1e6}};
}
function desenharObjeto(o, p, pal0, g0, L) {
  const pal = paletaObjeto(o, pal0);
  const ci = camInfo(p), LD = luzCam(p), faces = [], grupos = [];
  /* cenários grandes (castelo, floresta): sabem onde está a câmera para escolher o detalhe e cortar o que não aparece */
  const CT = COMPOSTOS[o.tipo], bs = partesDoObjeto(CT && CT.usaCamera ? Object.assign({}, o, { _olho: olhoDaCamera(p), _g0: g0 }) : o, g0);
  const fora = b => { const q = ci.tela(ci.cs(b.c)), k = p.persp ? ci.d / Math.max(0.2 * ci.d, ci.d - ci.cs(b.c)[2]) : 1, ext = b.cil ? Math.hypot(b.r || 0, (b.h && b.h[1]) || b.hh || 0) : b.esf ? Math.max(...[].concat(b.r)) : b.h ? Math.hypot(...b.h) : 1e3, rp = ext * ci.S * k + 4;
    return q[0] + rp < -40 || q[0] - rp > W + 40 || q[1] + rp < -40 || q[1] - rp > H + 40; };
  /* direção da luz no mundo (a luz é fixa na vista): Rᵀ · LD */
  const ex = ci.cam([1, 0, 0]), ey = ci.cam([0, 1, 0]), ez = ci.cam([0, 0, 1]);
  const Lw = [ex[0] * LD[0] + ex[1] * LD[1] + ex[2] * LD[2], ey[0] * LD[0] + ey[1] * LD[1] + ey[2] * LD[2], ez[0] * LD[0] + ez[1] * LD[1] + ez[2] * LD[2]];
  let sombra = "";
  const muitos = bs.length > 60;
  for (const b of bs) {
    if (muitos && fora(b)) continue; /* fora da tela: não desenha */
    const fs = [], g = { b, fs, cil: null };
    /* atrás da câmera (perspectiva): peças redondas que cruzam o olho não são desenhadas; caixas são cortadas no plano perto */
    const zPerto = p.persp ? ci.d * 0.79 : Infinity; /* a projeção satura a 0,2·d do olho: corta antes disso */
    if (p.persp && (b.esf || b.toro || b.cil)) { const cz = ci.cs(b.c)[2], rr = b.cil ? Math.max(b.r || 0, (b.h && b.h[1]) || 0) : Math.max(...[].concat(b.r || 0)); if (cz + rr > zPerto) continue; }
    if (b.esf || b.toro) { g.malha = malhaFaces(b, ci, LD, fs); if (b.cor) fs.forEach(f => f.ink = b.cor); if (L.shadow && Lw[1] > 0.08) sombra += sombraPts(g.malha.V, Lw, g0, ci, pal); grupos.push(g); faces.push(...fs); continue; }
    if (b.cil) { g.cil = cilindroFaces(b, ci, LD, fs); if (b.cor) fs.forEach(f => f.ink = b.cor); if (L.shadow && Lw[1] > 0.08) sombra += sombraPts(cilPontos(b), Lw, g0, ci, pal); grupos.push(g); faces.push(...fs); continue; }
    const C = cantos(b), Cc = C.map(ci.cs), T = Cc.map(ci.tela);
    FACES.forEach(f => {
      const a = Cc[f[0]], bb = Cc[f[1]], c = Cc[f[2]];
      const u = [bb[0] - a[0], bb[1] - a[1], bb[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
      let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const nl = Math.hypot(...n) || 1; n = n.map(x => x / nl);
      const cen = [0, 1, 2].map(q => (Cc[f[0]][q] + Cc[f[1]][q] + Cc[f[2]][q] + Cc[f[3]][q]) / 4);
      /* normal para fora da caixa */
      const bc = ci.cs(b.c), out = [cen[0] - bc[0], cen[1] - bc[1], cen[2] - bc[2]];
      if (n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0) n = n.map(x => -x);
      const olho = p.persp ? [-cen[0], -cen[1], ci.d - cen[2]] : [0, 0, 1];
      if (n[0] * olho[0] + n[1] * olho[1] + n[2] * olho[2] <= 1e-6) return;
      const lum = n[0] * LD[0] + n[1] * LD[1] + n[2] * LD[2];
      if (f.some(i => Cc[i][2] > zPerto)) { /* corta a face no plano perto da câmera */
        const P0 = f.map(i => Cc[i]), Q = []; for (let k = 0; k < P0.length; k++) { const A = P0[k], B = P0[(k + 1) % P0.length], ia = A[2] <= zPerto, ib = B[2] <= zPerto; if (ia) Q.push(A); if (ia !== ib) { const t = (zPerto - A[2]) / (B[2] - A[2]); Q.push([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, zPerto]); } }
        if (Q.length < 3) return; fs.push({ pts: Q.map(ci.tela), z: Math.min(cen[2], zPerto), lum }); return; }
      fs.push({ pts: f.map(i => T[i]), z: cen[2], lum });
    });
    if (b.cor) fs.forEach(f => f.ink = b.cor);
    grupos.push(g); faces.push(...fs);
    /* sombra no chão: cantos projetados ao longo da luz, casca convexa */
    if (L.shadow && Lw[1] > 0.08 && !Cc.some(c => c[2] > zPerto)) {
      const pts = C.map(w => { const t = (w[1] - g0) / Lw[1]; return ci.tela(ci.cs([w[0] - Lw[0] * t, g0, w[2] - Lw[2] * t])); });
      const hull = cascaConvexa(pts.map(q => [q[0], q[1]]));
      if (hull.length > 2) sombra += '<path d="M' + hull.map(q => f1(q[0]) + " " + f1(q[1])).join("L") + 'Z" style="fill:' + pal.shade3 + ';stroke:none;opacity:.34"/>';
    }
  }
  const tom = l => l > 0.55 ? pal.fill : l > 0.15 ? pal.shade1 : l > -0.25 ? pal.shade2 : pal.shade3;
  let svg = "";
  /* peça por peça, na ordem certa (de quem está atrás para quem está na frente); dentro de uma peça convexa, só as faces
     voltadas para a câmera, que não se cobrem entre si */
  const ordem = ordenarPartes(grupos, ci, p);
  for (const g of ordem) {
    g.fs.sort((a, b) => a.z - b.z);
    for (const fc of g.fs) {
      /* lateral do cilindro: tom contínuo (degradê pela luz) e só preenchimento (o contorno vem da silhueta); faces planas: degraus de tom */
      const cor = !L.fill ? "none" : fc.ink ? (fc.ink === "ink" ? pal.ink : fc.ink === "claro" ? mistura(L.shade ? tom(fc.lum) : pal.fill, "#ffffff", 0.72) : mistura(pal.shade3, pal.ink, 0.25)) : fc.lado && L.shade ? mistura(pal.fill, pal.shade3, Math.max(0, Math.min(1, (0.75 - fc.lum) / 1.4))) : tom(L.shade ? fc.lum : 1);
      if (fc.faceta) svg += '<path d="M' + fc.pts.map(q => f1(q[0]) + " " + f1(q[1])).join("L") + 'Z" style="fill:' + cor + ';stroke:' + (L.fill ? mistura(pal.fill, pal.ink, 0.55) : pal.ink) + ';stroke-width:0.8;stroke-linejoin:round"/>';
      else if (fc.lado) svg += '<path d="M' + fc.pts.map(q => f1(q[0]) + " " + f1(q[1])).join("L") + 'Z" style="fill:' + cor + ';stroke:' + (L.fill ? cor : "none") + ';stroke-width:0.7;stroke-linejoin:round"/>';
      else svg += '<path d="M' + fc.pts.map(q => f1(q[0]) + " " + f1(q[1])).join("L") + 'Z" style="fill:' + cor + ';stroke:' + pal.ink + ';stroke-width:1.5;stroke-linejoin:round"/>';
    }
    /* silhueta do cilindro (a projeção de um cilindro é convexa), logo depois das faces dele */
    if (g.malha && g.malha.contorno && !g.b.semContorno) svg += '<path d="' + g.malha.contorno + '" style="fill:none;stroke:' + pal.ink + ';stroke-width:1.6;stroke-linecap:round"/>';
    if (g.cil && g.b.emenda) { /* tubo emendado: só as linhas dos lados (e da ponta solta), sem o anel na emenda */
      const nn = g.cil.pts.length / 2, h = cascaConvexa(g.cil.pts.map((q, i) => [q[0], q[1], i < nn ? 0 : 1])); let d = "";
      for (let i = 0; i < h.length; i++) { const a = h[i], c = h[(i + 1) % h.length]; if (a[2] === c[2] && g.b.emenda[a[2]]) continue; d += "M" + f1(a[0]) + " " + f1(a[1]) + "L" + f1(c[0]) + " " + f1(c[1]); }
      if (d) svg += '<path d="' + d + '" style="fill:none;stroke:' + pal.ink + ';stroke-width:1.6;stroke-linecap:round"/>'; }
    else if (g.cil) { const h = cascaConvexa(g.cil.pts); if (h.length > 2) svg += '<path d="M' + h.map(q => f1(q[0]) + " " + f1(q[1])).join("L") + 'Z" style="fill:none;stroke:' + pal.ink + ';stroke-width:1.6;stroke-linejoin:round"/>'; }
  }
  /* água: translúcida — quem está dentro aparece por baixo da superfície */
  if (o.tipo === "agua" || o.classe === "agua") svg = '<g opacity="0.5">' + svg + "</g>";
  return { svg, sombra, z: (() => { const z = zDasFaces(faces); if (z && FINO) z.fino = zDasFaces(faces, 1); return z; })(), info: { depth: faces.length ? Math.max(...faces.map(f => f.z)) : -1e6, hidden: false, handles: [], ordemPartes: ordem.map(g => grupos.indexOf(g)) } };
}
/* ===== ordem de desenho entre as peças de um objeto =====
   Cada peça (caixa ou cilindro em pé) é convexa e as peças só se tocam; então entre duas peças sempre há um plano que as
   separa: horizontal (quando as alturas não se cruzam) ou vertical (quando não se cruzam em planta). A peça do lado oposto
   ao da câmera vai primeiro. Isso vale de cima, de baixo, com e sem perspectiva (o algoritmo do pintor pelo centro das
   faces falha: o tampo grande da mesa redonda tem o centro longe e ficava atrás da coluna). */
function olhoNoMundo(ci, p) {
  const ex = ci.cam([1, 0, 0]), ey = ci.cam([0, 1, 0]), ez = ci.cam([0, 0, 1]), M = q => [q[0] * ex[0] + q[1] * ex[1] + q[2] * ex[2], q[0] * ey[0] + q[1] * ey[1] + q[2] * ey[2], q[0] * ez[0] + q[1] * ez[1] + q[2] * ez[2]];
  const v = M([0, 0, 1]);
  return p.persp ? { pos: [(p.tx || 0) + v[0] * ci.d, (p.ty || 0) + v[1] * ci.d, (p.tz || 0) + v[2] * ci.d] } : { dir: v };
}
/* raio da projeção de uma peça num eixo do chão (ax = [x, z] unitário) */
function raioEixo(b, ax) { return b.cil ? b.r : Math.abs(b.h[0] * (b.e[0][0] * ax[0] + b.e[0][2] * ax[1])) + Math.abs(b.h[2] * (b.e[2][0] * ax[0] + b.e[2][2] * ax[1])); }
/* plano que separa a de b: {n (de a para b), d} com n·x = d no plano; null se as peças se cruzam */
function planoSeparador(a, b) {
  const eps = 1e-4, aT = a.c[1] + a.h[1], aB = a.c[1] - a.h[1], bT = b.c[1] + b.h[1], bB = b.c[1] - b.h[1];
  if (aT <= bB + eps) return { n: [0, 1, 0], d: (aT + bB) / 2 };
  if (bT <= aB + eps) return { n: [0, -1, 0], d: -(bT + aB) / 2 };
  const eixos = [], dx = b.c[0] - a.c[0], dz = b.c[2] - a.c[2], dl = Math.hypot(dx, dz);
  if (dl > 1e-6) eixos.push([dx / dl, dz / dl]);
  for (const q of [a, b]) if (!q.cil) for (const k of [0, 2]) eixos.push([q.e[k][0], q.e[k][2]]);
  /* círculo × retângulo: o eixo do centro do círculo ao ponto mais perto do retângulo */
  if (a.cil !== b.cil) { const C = a.cil ? a : b, R = a.cil ? b : a, vx = C.c[0] - R.c[0], vz = C.c[2] - R.c[2];
    const lx = Math.max(-R.h[0], Math.min(R.h[0], vx * R.e[0][0] + vz * R.e[0][2])), lz = Math.max(-R.h[2], Math.min(R.h[2], vx * R.e[2][0] + vz * R.e[2][2]));
    const px = R.c[0] + lx * R.e[0][0] + lz * R.e[2][0], pz = R.c[2] + lx * R.e[0][2] + lz * R.e[2][2], ux = C.c[0] - px, uz = C.c[2] - pz, ul = Math.hypot(ux, uz);
    if (ul > 1e-6) eixos.push([ux / ul, uz / ul]); }
  for (const ax of eixos) {
    const sa = a.c[0] * ax[0] + a.c[2] * ax[1], sb = b.c[0] * ax[0] + b.c[2] * ax[1], ra = raioEixo(a, ax), rb = raioEixo(b, ax);
    if (sa + ra <= sb - rb + eps) return { n: [ax[0], 0, ax[1]], d: (sa + ra + sb - rb) / 2 };
    if (sb + rb <= sa - ra + eps) return { n: [-ax[0], 0, -ax[1]], d: -(sb + rb + sa - ra) / 2 };
  }
  return null;
}
function ordenarPartes(grupos, ci, p) {
  const n = grupos.length; if (n < 2) return grupos;
  const O = olhoNoMundo(ci, p), prof = g => g.fs.length ? g.fs.reduce((s, f) => s + f.z, 0) / g.fs.length : -1e9;
  // Para volumes inclinados, a antiga separação por planos horizontais não vale:
  // usar ordem de profundidade aproximada (z-buffer resolve interseções do agregado).
  if(grupos.some(g=>Math.abs(g.b.e[1][0])>.0001||Math.abs(g.b.e[1][2])>.0001))
    return grupos.slice().sort((a,b)=>prof(a)-prof(b));
  /* antes[j] = peças que precisam ir antes de j */
  const antes = grupos.map(() => new Set());
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
    const P = planoSeparador(grupos[i].b, grupos[j].b); if (!P) continue;
    const lado = O.pos ? P.n[0] * O.pos[0] + P.n[1] * O.pos[1] + P.n[2] * O.pos[2] - P.d : P.n[0] * O.dir[0] + P.n[1] * O.dir[1] + P.n[2] * O.dir[2];
    if (Math.abs(lado) < 1e-9) continue;
    /* câmera do lado de j (o plano aponta de i para j): i fica atrás, vai primeiro */
    if (lado > 0) antes[j].add(i); else antes[i].add(j);
  }
  const feito = new Set(), out = [];
  while (out.length < n) {
    let livres = grupos.map((g, k) => k).filter(k => !feito.has(k) && [...antes[k]].every(q => feito.has(q)));
    if (!livres.length) livres = grupos.map((g, k) => k).filter(k => !feito.has(k)); /* ciclo (não deveria): pela profundidade */
    livres.sort((a, b) => prof(grupos[a]) - prof(grupos[b]));
    feito.add(livres[0]); out.push(grupos[livres[0]]);
  }
  return out;
}
/* ===== pontos de fuga dos objetos =====
   Os objetos já são desenhados com a mesma câmera (as arestas convergem sozinhas). Aqui só se desenham as guias: das
   arestas de cima de cada caixa até os pontos de fuga das direções DELA (um objeto girado tem os seus próprios pontos,
   sobre o mesmo horizonte) e, com a câmera inclinada, das arestas verticais até o terceiro ponto. */
function pfObjetosSvg(p, pal, objs, g0) {
  if (!p.persp || !objs || !objs.length) return "";
  const ci = camInfo(p), o = [], marcas = [];
  const vp = v => { const c = ci.cam(v); if (c[2] > -1e-3) return null; return [CX + ci.S * (ci.d * c[0] / (-c[2]) + (p.panX || 0)), CY - ci.S * (ci.d * c[1] / (-c[2]) + (p.panY || 0))]; };
  const dentro = q => q && q[0] > -1.5 * W && q[0] < 2.5 * W && q[1] > -1.5 * H && q[1] < 2.5 * H;
  for (const ob of objs) {
    const caixas = partesDoObjeto(ob, g0).filter(b => !b.cil); if (!caixas.length) continue;
    /* a maior caixa do objeto (tampo, colchão, a própria caixa) */
    const b = caixas.reduce((a, c) => a.h[0] * a.h[2] >= c.h[0] * c.h[2] ? a : c);
    const cor = (ob._cor && ob._cor.ink) || pal.cobalt, topo = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, k]) => [0, 1, 2].map(q => b.c[q] + b.e[0][q] * i * b.h[0] + b.e[1][q] * b.h[1] + b.e[2][q] * k * b.h[2]));
    const T = topo.map(w => ci.tela(ci.cs(w)));
    let d = "";
    for (const k of [0, 2]) {
      for (const sg of [1, -1]) {
        const v = b.e[k].map(x => x * sg), q = vp(v); if (!dentro(q)) continue;
        T.forEach(t => { d += "M" + f1(t[0]) + " " + f1(t[1]) + "L" + f1(q[0]) + " " + f1(q[1]); });
        if (!marcas.some(m => Math.hypot(m[0] - q[0], m[1] - q[1]) < 6)) { marcas.push(q); o.push('<circle cx="' + f1(q[0]) + '" cy="' + f1(q[1]) + '" r="3.5" style="fill:' + cor + ';stroke:none;opacity:.8"/>'); }
      }
    }
    /* terceiro ponto (vertical): só com a câmera inclinada para cima ou para baixo */
    const q3 = vp([0, -1, 0]) || vp([0, 1, 0]);
    if (dentro(q3) && Math.abs(p.pitch || 0) > 4) T.forEach(t => { d += "M" + f1(t[0]) + " " + f1(t[1]) + "L" + f1(q3[0]) + " " + f1(q3[1]); });
    if (d) o.unshift('<path d="' + d + '" style="fill:none;stroke:' + cor + ';stroke-width:0.6;stroke-dasharray:2 5;opacity:.5"/>');
  }
  return o.join("");
}
/* cilindro: pontos dos círculos de baixo e de cima (no mundo) */
const NCIL = 40;
function cilPontos(b) {
  const out = [], n = b.lados || NCIL, r0 = b.r0 ?? b.r, r1 = b.r1 ?? b.r, a0 = b.lados ? Math.PI / n : 0;
  for (const sy of [-1, 1]) for (let i = 0; i < n; i++) {
    const a = a0 + i / n * 2 * Math.PI,ca=Math.cos(a),sa=Math.sin(a), r = sy < 0 ? r0 : r1;
    out.push(b.c.map((v,j)=>v+ca*r*b.e[0][j]+sy*b.hh*b.e[1][j]+sa*r*b.e[2][j]));
  }
  return out;
}
/* faces do cilindro / cone / prisma: quadriláteros da lateral (só os voltados para a câmera) e as tampas visíveis */
function cilindroFaces(b, ci, LD, faces) { /* faces: lista onde as faces visíveis entram */
  const n = b.lados || NCIL, W0 = cilPontos(b), Cc = W0.map(ci.cs), T = Cc.map(ci.tela), olho = q => ci.persp ? [-q[0], -q[1], ci.d - q[2]] : [0, 0, 1];
  const cen = ci.cs(b.c), a0 = b.lados ? Math.PI / n : 0;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, q = [i, j, n + j, n + i], m = [0, 1, 2].map(k => (Cc[i][k] + Cc[j][k] + Cc[n + i][k] + Cc[n + j][k]) / 4);
    const a = a0 + (i + 0.5) / n * 2 * Math.PI, nw = b.c.map((_,j)=>Math.cos(a)*b.e[0][j]+Math.sin(a)*b.e[2][j]), nc0 = ci.cs(b.c.map((v,j)=>v+nw[j])), nn = [nc0[0] - cen[0], nc0[1] - cen[1], nc0[2] - cen[2]];
    const e = olho(m); if (nn[0] * e[0] + nn[1] * e[1] + nn[2] * e[2] <= 0) continue;
    faces.push({ pts: q.map(k => T[k]), z: m[2], lum: nn[0] * LD[0] + nn[1] * LD[1] + nn[2] * LD[2], lado: !b.lados, faceta: !!b.lados });
  }
  for (const sy of [-1, 1]) {
    if ((sy < 0 ? b.r0 ?? b.r : b.r1 ?? b.r) < 0.03) continue;
    if (b.emenda && b.emenda[sy < 0 ? 0 : 1]) continue; /* ponta emendada noutra peça (cauda, tentáculo): sem tampa */
    const ids = [...Array(n).keys()].map(i => i + (sy > 0 ? n : 0)), m = ci.cs(b.c.map((v,j)=>v+sy*b.hh*b.e[1][j])), up = ci.cs(b.c.map((v,j)=>v+sy*(b.hh+1)*b.e[1][j]));
    const nn = [up[0] - m[0], up[1] - m[1], up[2] - m[2]], e = olho(m); if (nn[0] * e[0] + nn[1] * e[1] + nn[2] * e[2] <= 0) continue;
    faces.push({ pts: ids.map(k => T[k]), z: m[2] + 0.001, lum: nn[0] * LD[0] + nn[1] * LD[1] + nn[2] * LD[2], tampa: true });
  }
  return { pts: T.map(q => [q[0], q[1]]) };
}
/* ===== malhas: elipsoide (lisa ou pedra lapidada) e toro (inteiro ou só um arco) ===== */
function ocRand(seed) { let x = (seed * 9301 + 49297) % 233280; return () => { x = (x * 9301 + 49297) % 233280; return x / 233280; }; }
function malhaParte(b) {
  const V = [], N = [], F = [];
  if (b.esf) {
    const nla = b.facetas ? 4 : 9, nlo = b.facetas || 20, rnd = b.facetas ? ocRand(b.semente || 7) : null, jit = [];
    for (let i = 0; i <= nla; i++) for (let k = 0; k < nlo; k++) jit.push(rnd ? 0.8 + 0.28 * rnd() : 1);
    const idx = (i, k) => i === 0 ? 0 : i === nla ? 1 : 2 + (i - 1) * nlo + (k % nlo);
    const P = (th, ph, j) => { const l = [Math.cos(th) * Math.cos(ph) * b.r[0] * j, Math.sin(th) * b.r[1] * j, Math.cos(th) * Math.sin(ph) * b.r[2] * j]; return b.c.map((v, q) => v + l[0] * b.e[0][q] + l[1] * b.e[1][q] + l[2] * b.e[2][q]); };
    V.push(P(-Math.PI / 2, 0, rnd ? 0.92 : 1), P(Math.PI / 2, 0, rnd ? 0.95 : 1));
    for (let i = 1; i < nla; i++) for (let k = 0; k < nlo; k++) V.push(P(-Math.PI / 2 + i / nla * Math.PI, (k + (rnd && i % 2 ? 0.5 : 0)) / nlo * 2 * Math.PI, jit[i * nlo + k]));
    for (let k = 0; k < nlo; k++) { F.push([0, idx(1, k + 1), idx(1, k)]); F.push([1, idx(nla - 1, k), idx(nla - 1, k + 1)]); }
    for (let i = 1; i < nla - 1; i++) for (let k = 0; k < nlo; k++) F.push([idx(i, k), idx(i, k + 1), idx(i + 1, k + 1), idx(i + 1, k)]);
  } else if (b.toro) {
    const nu = 28, nv = 10, ra = b.ra || b.rt, lim = b.meio ? (b.meio[3] || 0) : -2;
    for (let i = 0; i < nu; i++) for (let k = 0; k < nv; k++) { const u = i / nu * 2 * Math.PI, v = k / nv * 2 * Math.PI, cu = Math.cos(u), su = Math.sin(u), rr = b.Rm + b.rt * Math.cos(v);
      V.push(b.c.map((c, q) => c + rr * (cu * b.e[0][q] + su * b.e[2][q]) + ra * Math.sin(v) * b.e[1][q])); }
    const id = (i, k) => (i % nu) * nv + (k % nv);
    for (let i = 0; i < nu; i++) {
      if (b.meioW) { const u = (i + 0.5) / nu * 2 * Math.PI, d = [0, 1, 2].reduce((s, q) => s + (Math.cos(u) * b.e[0][q] + Math.sin(u) * b.e[2][q]) * b.meioW[q], 0) / (Math.hypot(...b.meioW) || 1); if (d < lim) continue; }
      for (let k = 0; k < nv; k++) F.push([id(i, k), id(i + 1, k), id(i + 1, k + 1), id(i, k + 1)]);
    }
  }
  return { V, F };
}
function malhaFaces(b, ci, LD, faces) {
  const { V, F } = malhaParte(b), Cc = V.map(ci.cs), T = Cc.map(ci.tela), frente = [];
  const olho = q => ci.persp ? [-q[0], -q[1], ci.d - q[2]] : [0, 0, 1], cen = ci.cs(b.c);
  F.forEach((f, fi) => {
    const P = f.map(i => Cc[i]), m = [0, 1, 2].map(k => P.reduce((s, q) => s + q[k], 0) / P.length);
    let n = [0, 0, 0]; for (let i = 0; i < P.length; i++) { const a = P[i], c = P[(i + 1) % P.length]; n[0] += (a[1] - c[1]) * (a[2] + c[2]); n[1] += (a[2] - c[2]) * (a[0] + c[0]); n[2] += (a[0] - c[0]) * (a[1] + c[1]); }
    const nl = Math.hypot(...n) || 1; n = n.map(x => x / nl);
    /* normal para fora: elipsoide = longe do centro; toro = longe do anel */
    let ref = m.map((v, k) => v - cen[k]);
    if (b.toro) { const W = f.map(i => V[i]), mw = [0, 1, 2].map(k => W.reduce((s, q) => s + q[k], 0) / W.length), d = mw.map((v, k) => v - b.c[k]), ax = b.e[1], h = d.reduce((s, v, k) => s + v * ax[k], 0), rad = d.map((v, k) => v - h * ax[k]), rl = Math.hypot(...rad) || 1;
      const anel = b.c.map((v, k) => v + rad[k] / rl * b.Rm), rc = ci.cs(anel); ref = m.map((v, k) => v - rc[k]); }
    if (n[0] * ref[0] + n[1] * ref[1] + n[2] * ref[2] < 0) n = n.map(x => -x);
    const e = olho(m), vis = n[0] * e[0] + n[1] * e[1] + n[2] * e[2] > 1e-6; frente[fi] = vis; if (!vis) return;
    faces.push({ pts: f.map(i => T[i]), z: m[2], lum: n[0] * LD[0] + n[1] * LD[1] + n[2] * LD[2], lado: !b.facetas, faceta: !!b.facetas });
  });
  /* contorno: arestas entre uma face da frente e uma de trás (ou borda aberta) */
  const ar = new Map(); F.forEach((f, fi) => f.forEach((a, i) => { const c = f[(i + 1) % f.length], k = a < c ? a + "," + c : c + "," + a; (ar.get(k) || ar.set(k, []).get(k)).push(fi); }));
  let d = ""; for (const [k, fs] of ar) { const vis = fs.filter(fi => frente[fi]).length; if (vis === 1 && (fs.length === 1 || fs.length === 2)) { const [a, c] = k.split(",").map(Number); d += "M" + f1(T[a][0]) + " " + f1(T[a][1]) + "L" + f1(T[c][0]) + " " + f1(T[c][1]); } }
  return { contorno: d, pts: T.map(q => [q[0], q[1]]), V };
}
function sombraPts(W0, Lw, g0, ci, pal) {
  const pts = W0.map(w => { const t = (w[1] - g0) / Lw[1]; return ci.tela(ci.cs([w[0] - Lw[0] * t, g0, w[2] - Lw[2] * t])); });
  const hull = cascaConvexa(pts.map(q => [q[0], q[1]]));
  return hull.length > 2 ? '<path d="M' + hull.map(q => f1(q[0]) + " " + f1(q[1])).join("L") + 'Z" style="fill:' + pal.shade3 + ';stroke:none;opacity:.34"/>' : "";
}
function cascaConvexa(P) {
  const pts = P.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]); if (pts.length < 3) return pts;
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = [];
  for (const p of pts) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
  for (let i = pts.length - 1; i >= 0; i--) { const p = pts[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
  return lo.slice(0, -1).concat(up.slice(0, -1));
}
/* profundidade por célula de 2 px (como as fotos dos manequins), para o recorte entre camadas */
function zDasFaces(faces, Cf) {
  const C = Cf || 2; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  faces.forEach(f => f.pts.forEach(q => { x0 = Math.min(x0, q[0]); y0 = Math.min(y0, q[1]); x1 = Math.max(x1, q[0]); y1 = Math.max(y1, q[1]); }));
  x0 = Math.max(0, Math.floor(x0 / C)); y0 = Math.max(0, Math.floor(y0 / C)); x1 = Math.min(Math.ceil(W / C) - 1, Math.floor(x1 / C)); y1 = Math.min(Math.ceil(H / C) - 1, Math.floor(y1 / C));
  if (x1 < x0 || y1 < y0) return null;
  const w = x1 - x0 + 1, h = y1 - y0 + 1, z = new Float32Array(w * h).fill(-1e6);
  const tri = (a, b, c) => {
    const bx0 = Math.max(x0, Math.floor(Math.min(a[0], b[0], c[0]) / C)), bx1 = Math.min(x1, Math.ceil(Math.max(a[0], b[0], c[0]) / C));
    const by0 = Math.max(y0, Math.floor(Math.min(a[1], b[1], c[1]) / C)), by1 = Math.min(y1, Math.ceil(Math.max(a[1], b[1], c[1]) / C));
    const den = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1]); if (Math.abs(den) < 1e-9) return;
    for (let cy = by0; cy <= by1; cy++) for (let cx = bx0; cx <= bx1; cx++) {
      const px = cx * C + C / 2, py = cy * C + C / 2;
      const l1 = ((b[1] - c[1]) * (px - c[0]) + (c[0] - b[0]) * (py - c[1])) / den, l2 = ((c[1] - a[1]) * (px - c[0]) + (a[0] - c[0]) * (py - c[1])) / den, l3 = 1 - l1 - l2;
      if (l1 < -0.02 || l2 < -0.02 || l3 < -0.02) continue;
      const zz = l1 * a[2] + l2 * b[2] + l3 * c[2], k = (cy - y0) * w + cx - x0; if (zz > z[k]) z[k] = zz;
    }
  };
  faces.forEach(f => { for (let i = 1; i + 1 < f.pts.length; i++) tri(f.pts[0], f.pts[i], f.pts[i + 1]); });
  return { x0, y0, w, h, z };
}

export { medidasDaPega, normalizarPerfil, desenharReferencia, pfObjetosSvg, colisaoEntreObjetos, sobrepoePartes, ehCilindro, partesLocais, partesDoObjeto, paletaObjeto, baseY, TIPOS_OBJETO, objetoPadrao, caixasLocais, caixasDoObjeto, alturaApoio, capsulasObjeto, desenharObjeto };
