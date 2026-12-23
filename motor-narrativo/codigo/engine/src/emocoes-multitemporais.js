/**
 * Motor narrativo — v4.41 · P05-D: emoções em quatro escalas de tempo, avaliação OCC e regulação (seção 49).
 *
 * Escalas (cada uma com intensidade, decaimento e persistência próprios):
 *  - emoção: o que se sente agora — meia-vida de meio capítulo;
 *  - humor: o tom de fundo (valência e ativação) — meia-vida de 4 capítulos; alimentado pelas emoções;
 *  - estado: o que se acumula (estresse, tensão reprimida) — meia-vida de 20 capítulos;
 *  - personalidade: o temperamento emocional (neuroticismo, afabilidade, abertura) — não decai; só muda devagar, quando
 *    o estado fica alto por muito tempo ou a mesma emoção forte se repete (transformação lenta, registrada).
 * Avaliação OCC (Ortony, Clore e Collins), com a expectativa e a responsabilidade (Scherer): o mesmo acontecimento dá
 * emoções diferentes conforme fosse esperado ou não, desejável ou não, e conforme quem o causou e o controle que tinha.
 * Regulação: quem tem autocontrole alto expressa menos; o que não expressa vira tensão no estado; passada a tolerância,
 * a tensão estoura (registrado como explosão).
 */

export const MEIAS_VIDAS = { emocao: 0.5, humor: 4, estado: 20, personalidade: Infinity };
const POSITIVAS = new Set(['alegria', 'satisfacao', 'alivio', 'orgulho', 'gratidao', 'esperanca', 'admiracao']);

export function criarEmocional({ autocontrole = 0.5, tolerancia = 1.5, personalidade = {} } = {}, { nome = 'personagem' } = {}) {
  const pers = { neuroticismo: 0.5, afabilidade: 0.5, abertura: 0.5, ...personalidade };
  const emo = new Map(); const humor = { valencia: { v: 0, t: 0 }, ativacao: { v: 0, t: 0 } }; const estado = { estresse: { v: 0, t: 0 }, tensao: { v: 0, t: 0 } };
  const registro = []; const repeticoes = new Map();
  const dec = (x, cap, escala) => +(x.v * 0.5 ** ((Number.isFinite(cap) ? Math.max(0, cap - x.t) : 0) / MEIAS_VIDAS[escala])).toFixed(4); /* P15-B-01: capítulo inválido não decai */
  const somar = (x, d, cap, escala) => { x.v = +(dec(x, cap, escala) + d).toFixed(4); x.t = cap; };

  /** Sente uma emoção (já avaliada): regula, alimenta humor e estado, e pode mexer, devagar, na personalidade. */
  function sentir(emocao, intensidade, cap, motivo = null) {
    intensidade = typeof intensidade === 'number' && Number.isFinite(intensidade) ? Math.max(0, Math.min(10, intensidade)) : 0; /* P15-B-01: intensidade inválida não contamina humor e estado */
    if (!Number.isFinite(cap)) cap = 0;
    const sens = 0.6 + pers.neuroticismo * 0.8; const bruta = +(intensidade * sens).toFixed(4);
    const neg = !POSITIVAS.has(emocao);
    const expressa = neg ? +(bruta * (1 - autocontrole * 0.8)).toFixed(4) : bruta; const reprimida = +(bruta - expressa).toFixed(4);
    const x = emo.get(emocao) || { v: 0, t: cap }; somar(x, expressa, cap, 'emocao'); emo.set(emocao, x);
    somar(humor.valencia, (neg ? -1 : 1) * bruta * 0.5, cap, 'humor'); somar(humor.ativacao, bruta * 0.3, cap, 'humor');
    if (neg) somar(estado.estresse, bruta * 0.4, cap, 'estado');
    let explosao = null;
    if (reprimida > 0) { somar(estado.tensao, reprimida, cap, 'estado'); if (estado.tensao.v > tolerancia) { explosao = { cap, emocao, intensidade: +(estado.tensao.v).toFixed(3), motivo: motivo || 'tensão acumulada' }; const y = emo.get(emocao); somar(y, estado.tensao.v, cap, 'emocao'); estado.tensao.v = 0; registro.push({ tipo: 'explosão', ...explosao }); } }
    registro.push({ tipo: 'emoção', cap, emocao, bruta, expressa, reprimida, motivo });
    // transformação lenta: a mesma emoção forte repetida, ou o estresse alto por muito tempo, mexe no temperamento
    if (bruta >= 0.6) { const n = (repeticoes.get(emocao) || 0) + 1; repeticoes.set(emocao, n); if (n % 5 === 0) { const traco = neg ? 'neuroticismo' : 'afabilidade'; pers[traco] = +Math.min(1, pers[traco] + 0.02).toFixed(4); registro.push({ tipo: 'personalidade', cap, traco, para: pers[traco], motivo: `${emocao} forte ${n} vezes` }); } }
    return { expressa, reprimida, explosao };
  }
  const ler = (cap) => ({
    emocao: Object.fromEntries([...emo].map(([k, x]) => [k, dec(x, cap, 'emocao')]).filter(([, v]) => v > 0.001)),
    humor: { valencia: dec(humor.valencia, cap, 'humor'), ativacao: dec(humor.ativacao, cap, 'humor') },
    estado: { estresse: dec(estado.estresse, cap, 'estado'), tensao: dec(estado.tensao, cap, 'estado') },
    personalidade: { ...pers },
  });
  return { sentir, ler, autocontrole, get registro() { return registro; }, nome };
}

/**
 * P05-D-02 · avaliação OCC de um acontecimento para quem o vive.
 * a: { desejabilidade (−1..1), expectativa (0..1: quanto já se esperava que acontecesse), futuro (bool: ainda pode
 * acontecer), responsavel ('eu' | 'outro' | 'acaso'), controle (0..1: quanto o responsável podia evitar), quem (nome) }
 * → [{ emocao, intensidade, porque }]
 */
export function avaliarOCC(a) {
  const pr = (x, d0) => (typeof x === 'number' && Number.isFinite(x) ? x : d0); /* P15-B-01: entradas fora da faixa vão ao limite; inválidas ao neutro */
  a = { ...a, desejabilidade: Math.max(-1, Math.min(1, pr(a.desejabilidade, 0))), expectativa: Math.max(0, Math.min(1, pr(a.expectativa, 0.5))), controle: Math.max(0, Math.min(1, pr(a.controle, 0.5))), ...(a.alivioDe != null ? { alivioDe: Math.max(0, Math.min(1, pr(a.alivioDe, 0))) } : {}) };
  const d = a.desejabilidade ?? 0; const esp = a.expectativa ?? 0.5; const mag = Math.abs(d); const out = []; const pus = (e, i, p) => { if (i > 0.02) out.push({ emocao: e, intensidade: +i.toFixed(3), porque: p }); };
  if (a.futuro) { pus(d > 0 ? 'esperanca' : 'medo', mag * esp, `${d > 0 ? 'pode' : 'pode'} acontecer (expectativa ${esp})`); return out; }
  const surpresa = 1 - esp;
  if (d > 0) { pus(esp >= 0.6 ? 'satisfacao' : 'alegria', mag * (0.5 + 0.5 * surpresa), esp >= 0.6 ? 'veio o que se esperava' : 'veio sem se esperar'); if (a.alivioDe) pus('alivio', mag * a.alivioDe, 'o medo não se cumpriu'); }
  else if (d < 0) { pus(esp >= 0.6 ? 'medo_confirmado' : 'choque', mag * (0.5 + 0.5 * surpresa), esp >= 0.6 ? 'o que se temia aconteceu' : 'veio sem aviso'); pus('tristeza', mag * 0.6, 'perda'); }
  const c = a.controle ?? 0.5;
  if (a.responsavel === 'outro') { if (d < 0) pus(c >= 0.4 ? 'raiva' : 'magoa', mag * (c >= 0.4 ? c : 0.5), c >= 0.4 ? `${a.quem || 'o outro'} podia ter evitado` : `${a.quem || 'o outro'} não tinha como evitar`); else pus('gratidao', mag * Math.max(0.3, c), `${a.quem || 'o outro'} fez acontecer`); }
  else if (a.responsavel === 'eu') { if (d < 0) pus(c >= 0.4 ? 'culpa' : 'vergonha', mag * Math.max(0.3, c), c >= 0.4 ? 'podia ter evitado' : 'falhou sem ter como'); else pus('orgulho', mag * Math.max(0.3, c), 'fez acontecer'); }
  else if (a.responsavel === 'acaso' && d < 0 && c < 0.3) pus('impotencia', mag * 0.5, 'ninguém podia fazer nada');
  return out.sort((x, y) => y.intensidade - x.intensidade);
}
