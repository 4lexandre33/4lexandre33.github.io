// Diagnóstico emocional de uma obra gerada, medido pelo TEXTO (léxico), para comparar versões do motor.
// Uso: node tools/diag-emocao.mjs [capitulos=20] [caminho do index.js do motor] [semente=gojo]
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
const n = Number(process.argv[2] || 20);
const caminho = process.argv[3] ? pathToFileURL(resolve(process.argv[3])).href : '../engine/src/index.js';
const M = await import(caminho);
const o = M.escreverObra({ capitulos: n, semente: process.argv[4] || 'gojo' });
const B = (s) => new RegExp(`(^|[^\\p{L}])(${s})(?![\\p{L}])`, 'iu');
const POS = B('alívio|aliviad\\p{L}*|alegri\\p{L}*|feliz|contente|sorri\\p{L}*|riu|rir|risada|orgulh\\p{L}*|esperança|gratid\\p{L}*|grato|calor bom|soco no ar|leveza');
const NEG = B('medo|raiva|vergonha|culpa|culpad\\p{L}*|trist\\p{L}*|angústia|ódio|inveja|pânico|desespero|frio no estômago|frustra\\p{L}*|decepç\\p{L}*|decepcion\\p{L}*|engoliu em seco|peito afundar|nó na garganta');
const val = (t) => (POS.test(t) ? 1 : 0) - (NEG.test(t) ? 1 : 0);
let fr = 0, comEmo = 0, nucleos = 0, reagiu = 0, flips = 0, emocionais = 0, flipsSemCausa = 0;
let congr = 0, incongr = 0, inter = 0, interGat = 0;
const RUIM = /(Não deu|foi pior|falhou|perdeu|não voltou|continuou fechada|ganhou dessa vez|votou como planejado|morreu ali|mandaram de volta)/;
for (const c of o.capitulos) {
  const F = c.frases.filter((f) => f.tipo !== 'quebra');
  let ult = 0, ultI = -99;
  F.forEach((f, i) => {
    // só o protagonista: frases dele (ação, pensamento, emoção) — figurantes e falas dos outros não contam
    const doG = (f.quem === 'G' || (!f.quem && f.tipo === 'interior')) && f.tipo !== 'fala';
    fr++; const v = !doG ? 0 : f.tipo === 'emocao' ? Math.sign(f.valencia || 0) : val(f.texto);
    if (v) { comEmo++; emocionais++; if (ult && v !== ult) { flips++; const causa = F.slice(Math.max(0, i - 4), i).some((x) => ['nucleo', 'obstaculo', 'fala'].includes(x.tipo)); if (!causa) flipsSemCausa++; } ult = v; ultI = i; }
    if (f.tipo === 'interior') { inter++; if (f.gatilho || f.objetivo) interGat++; }
    if (f.tipo === 'nucleo' && f.central) {
      nucleos++; const seg = F.slice(i + 1, i + 7); const vs = seg.filter((x) => x.tipo !== 'emocao' || x.quem === 'G').map((x) => (x.tipo === 'emocao' ? Math.sign(x.valencia || 0) : val(x.texto))).filter(Boolean);
      if (vs.length) { reagiu++; const ruim = f.resultado ? ['nao', 'naoEPior'].includes(f.resultado) : RUIM.test(f.texto) || F.slice(Math.max(0, i - 2), i).some((x) => x.tipo === 'obstaculo' && x.vencido === false); const v0 = vs[0]; if (f.resultado === 'simMas') {} else if (ruim ? v0 < 0 : v0 > 0) congr++; else incongr++; }
    }
  });
}
const pct = (a, b) => +(100 * a / Math.max(1, b)).toFixed(1);
const pens = {}; for (const c of o.capitulos) for (const f of c.frases) if (f.tipo === 'interior') pens[f.texto] = (pens[f.texto] || 0) + 1;
const rep = Object.values(pens).filter((x) => x > 1).reduce((s, x) => s + x - 1, 0);
const out = { capitulos: n, palavras: o.palavras, frases: fr, frasesComEmocao: pct(comEmo, fr), Q1_reacaoAposNucleo: pct(reagiu, nucleos), Q2_viradasSemCausa: pct(flipsSemCausa, emocionais), viradasTotais: pct(flips, emocionais), Q3_congruencia: pct(congr, congr + incongr), Q6_pensamentosComGatilho: pct(interGat, inter), pensamentosRepetidos: rep };
console.log(JSON.stringify(out));
