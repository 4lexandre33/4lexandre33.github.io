/**
 * T7 · Registro de detectores.
 *
 * Cada função do narrador é um plugin com a mesma forma:
 *   detectar(frase, pre, ctx) → { score: 0..1, pistas: string[], ...extras }
 *
 * - frase: { texto, tipo, fala, paragrafo, ... } (saída da segmentação)
 * - pre:   saída de preprocessar() (palavras, tempos, nomes...)
 * - ctx:   { personagens, narrador, focoAtual, mentes, anterior }
 *
 * Para trocar ou melhorar um detector, registre outro com o mesmo nome;
 * os demais não mudam.
 */
export function criarRegistro() {
  const detectores = new Map();
  return {
    registrar(nome, detectar) {
      if (typeof detectar !== 'function') throw new TypeError(`Detector "${nome}" precisa ser uma função`);
      detectores.set(nome, detectar);
      return this;
    },
    remover(nome) {
      detectores.delete(nome);
      return this;
    },
    nomes() {
      return [...detectores.keys()];
    },
    executar(frase, pre, ctx) {
      const out = {};
      for (const [nome, detectar] of detectores) {
        const r = detectar(frase, pre, ctx) || {};
        out[nome] = { pistas: [], ...r, score: limitar(r.score ?? 0) };
      }
      return out;
    },
  };
}

export function limitar(x) {
  if (!Number.isFinite(x)) return 0;
  return Math.max(0, Math.min(1, x));
}

/**
 * Junta sinais com pesos num score de 0 a 1 que satura suavemente:
 * um sinal forte (peso 1) dá ~0,63; dois dão ~0,86.
 */
export function pontuar(sinais) {
  let soma = 0;
  const pistas = [];
  for (const [peso, pista] of sinais) {
    if (peso > 0) {
      soma += peso;
      pistas.push(pista);
    } else if (peso < 0) {
      soma += peso;
    }
  }
  return { score: soma <= 0 ? 0 : 1 - Math.exp(-soma), pistas };
}
