/**
 * Motor narrativo — MN-L08: projeção de custo por perfil, a partir de medidas do próprio perfil (nada de constantes de
 * outra máquina). Recebe amostras por capítulo (ms, bytes gravados, eventos) e ajusta, por mínimos quadrados, o custo por
 * capítulo como a + b·capítulo — o termo b captura o crescimento com o histórico (MN-L07). Para cada tamanho alvo
 * devolve tempo total, disco e o capítulo mais caro previsto, marcando como extrapolação o que passa de 10 vezes o maior
 * capítulo medido. Com o espaço livre informado, diz se cabe com a margem e até onde dá para ir.
 */
export const TAMANHOS_PROJECAO = Object.freeze([100, 1000, 10000, 50000, 100000]);
const MB = 1024 * 1024;
const fmtT = (ms) => { const s = ms / 1000; if (s < 90) return `${Math.round(s)} s`; const m = s / 60; if (m < 90) return `${Math.round(m)} min`; const h = m / 60; return h < 48 ? `${h.toFixed(1)} h` : `${(h / 24).toFixed(1)} dias`; };

export function ajustarCusto(amostras) {
  const xs = amostras.filter((s) => s && s.cap >= 1 && isFinite(s.ms)); if (xs.length < 2) throw new Error('projeção: são precisas ao menos 2 amostras de capítulo');
  const n = xs.length; const mx = xs.reduce((t, s) => t + s.cap, 0) / n; const my = xs.reduce((t, s) => t + s.ms, 0) / n;
  const sxx = xs.reduce((t, s) => t + (s.cap - mx) ** 2, 0); const sxy = xs.reduce((t, s) => t + (s.cap - mx) * (s.ms - my), 0);
  let b = sxx > 0 ? sxy / sxx : 0; if (b < 0) b = 0; /* custo que cai com o histórico não é extrapolado para baixo */ const a = Math.max(0, my - b * mx);
  const bytes = xs.filter((s) => s.bytes > 0).map((s) => s.bytes).sort((p, q) => p - q); const bytesCap = bytes.length ? bytes[Math.floor(bytes.length / 2)] : 0;
  return { a: +a.toFixed(3), b: +b.toFixed(6), bytesPorCapitulo: bytesCap, amostras: n, maiorCapituloMedido: Math.max(...xs.map((s) => s.cap)) };
}

/**
 * @param amostras [{ cap, ms, bytes }] medidas do perfil · @param o { perfil, tamanhos, espacoLivreBytes, margemBytes, sobraBytesFixos (checkpoint, índices) }
 */
export function projetarCusto(amostras, { perfil = 'sem nome', tamanhos = TAMANHOS_PROJECAO, espacoLivreBytes = null, margemBytes = 256 * MB, bytesFixos = 0 } = {}) {
  const m = ajustarCusto(amostras); const util = espacoLivreBytes != null ? Math.max(0, espacoLivreBytes - margemBytes - bytesFixos) : null;
  const linhas = tamanhos.map((N) => { const ms = m.a * N + (m.b * N * (N + 1)) / 2; const disco = N * m.bytesPorCapitulo + bytesFixos;
    return { capitulos: N, msTotal: Math.round(ms), horas: +(ms / 3.6e6).toFixed(2), msUltimoCapitulo: +(m.a + m.b * N).toFixed(1), discoBytes: Math.round(disco), discoMB: +(disco / MB).toFixed(1),
      cabe: util == null ? null : N * m.bytesPorCapitulo <= util, extrapolacao: N > 10 * m.maiorCapituloMedido }; });
  const ateOnde = util != null && m.bytesPorCapitulo > 0 ? Math.floor(util / m.bytesPorCapitulo) : null;
  return { perfil, modelo: m, linhas, capitulosQueCabem: ateOnde, margemBytes, espacoLivreBytes,
    resumo: linhas.map((l) => `${l.capitulos.toLocaleString('pt-BR')} capítulos: ~${fmtT(l.msTotal)} (último capítulo ~${Math.round(l.msUltimoCapitulo)} ms), ~${l.discoMB} MB${l.cabe === false ? ' (não cabe com a margem)' : ''}${l.extrapolacao ? ' (extrapolação)' : ''}`) };
}
