/**
 * T5 · Divide o texto em parágrafos e frases, guardando as posições no texto original.
 *
 * Usa Intl.Segmenter quando existe e corrige os erros comuns dele em ficção:
 * abreviações ("Sr. Gojo"), reticências seguidas de minúscula, e diálogo com travessão
 * ("— Vamos. — Ele se levantou." vira duas frases: uma fala e uma narração).
 */
import { u } from './re.js';
import { ABREVIACOES, QUEBRA_CENA, TITULO, POV_CABECALHO } from './lexico.js';

const TRAVESSOES = '—–';
const ABRE_ASPAS = '"“«';
const FECHA_ASPAS = '"”»';

/** Parágrafos: cada quebra de linha encerra um parágrafo. */
export function paragrafos(texto) {
  const lista = [];
  const re = /[^\n]+/g;
  let m;
  while ((m = re.exec(texto))) {
    const bruto = m[0];
    const ini = m.index + (bruto.length - bruto.trimStart().length);
    const conteudo = bruto.trim();
    if (!conteudo) continue;
    lista.push({ texto: conteudo, inicio: ini, fim: ini + conteudo.length });
  }
  return lista;
}

function segmentosBase(texto) {
  if (typeof Intl !== 'undefined' && Intl.Segmenter) {
    const seg = new Intl.Segmenter('pt', { granularity: 'sentence' });
    return [...seg.segment(texto)].map((s) => ({ inicio: s.index, fim: s.index + s.segment.length }));
  }
  // Alternativa simples: corta depois de . ! ? … seguidos de espaço.
  const out = [];
  let ini = 0;
  const re = /[.!?…]+["”»)]?\s+/g;
  let m;
  while ((m = re.exec(texto))) {
    out.push({ inicio: ini, fim: m.index + m[0].length });
    ini = m.index + m[0].length;
  }
  if (ini < texto.length) out.push({ inicio: ini, fim: texto.length });
  return out;
}

function ultimaPalavra(s) {
  const m = s.trimEnd().match(/([\wÀ-ÿº]+)\.$/);
  return m ? m[1].toLowerCase() : null;
}

/** Junta cortes errados: abreviação, inicial ("J. K."), reticência + minúscula. */
function juntarCortesErrados(texto, segs) {
  const out = [];
  for (const s of segs) {
    const anterior = out[out.length - 1];
    if (anterior) {
      const trechoAnt = texto.slice(anterior.inicio, anterior.fim);
      const trechoAtual = texto.slice(s.inicio, s.fim).trimStart();
      const palavra = ultimaPalavra(trechoAnt);
      const abreviacao = palavra && (ABREVIACOES.has(palavra) || /^[A-ZÀ-Ý]$/i.test(palavra) && palavra.length === 1);
      const reticenciaMinuscula = /(\.\.\.|…)\s*$/.test(trechoAnt) && /^[a-zà-ÿ]/.test(trechoAtual);
      if (abreviacao || reticenciaMinuscula) {
        anterior.fim = s.fim;
        continue;
      }
    }
    out.push({ ...s });
  }
  return out;
}

/** Corta antes de um travessão que abre fala ou narração nova depois de pontuação final. */
function cortarNosTravessoes(texto, segs) {
  const out = [];
  const re = /[.!?…]["”»]?\s+(?=[—–-]\s*[A-ZÀ-Ý"“«])/g;
  for (const s of segs) {
    const trecho = texto.slice(s.inicio, s.fim);
    let ini = 0;
    let m;
    re.lastIndex = 0;
    while ((m = re.exec(trecho))) {
      const corte = m.index + m[0].length;
      if (corte > ini && corte < trecho.length) {
        out.push({ inicio: s.inicio + ini, fim: s.inicio + corte });
        ini = corte;
      }
    }
    out.push({ inicio: s.inicio + ini, fim: s.fim });
  }
  return out;
}

/**
 * Máscara de fala: true nas posições que estão dentro de uma fala.
 * Travessão no começo do parágrafo abre fala; cada travessão seguinte (" — ") alterna.
 * Aspas abrem e fecham fala em qualquer parágrafo.
 */
export function mascaraDeFala(paragrafo) {
  const n = paragrafo.length;
  const mask = new Array(n).fill(false);
  const comecaComTravessao = /^[—–]|^-\s/.test(paragrafo);
  if (comecaComTravessao) {
    let fala = true;
    for (let i = 0; i < n; i++) {
      const c = paragrafo[i];
      const ehTravessao = TRAVESSOES.includes(c) || (c === '-' && (i === 0 || paragrafo[i - 1] === ' ') && paragrafo[i + 1] === ' ');
      if (ehTravessao && i > 0) {
        // travessão depois de pontuação final e antes de maiúscula: abre fala nova
        const antes = paragrafo.slice(0, i).trimEnd();
        const depois = paragrafo.slice(i + 1).trimStart();
        if (!fala && /[.!?…]$/.test(antes) && /^[A-ZÀ-Ý]/.test(depois)) {
          // decide pelo que vem: se parece ação ("Ele se levantou"), continua narração
          fala = !u(/^(ele|ela|eles|elas|[A-ZÀ-Ý][\wÀ-ÿ]+\s+(se\s+)?\w+(ou|eu|iu|ava|ia)\b)/i).test(depois);
        } else {
          fala = !fala;
        }
      }
      mask[i] = fala;
    }
    return mask;
  }
  let dentro = false;
  for (let i = 0; i < n; i++) {
    const c = paragrafo[i];
    if (!dentro && ABRE_ASPAS.includes(c)) dentro = true;
    else if (dentro && FECHA_ASPAS.includes(c) && c !== '"') dentro = false;
    else if (dentro && c === '"' && i > 0) dentro = false;
    mask[i] = dentro;
  }
  return mask;
}

function tipoDoParagrafo(texto) {
  if (QUEBRA_CENA.test(texto)) return 'quebra';
  if (POV_CABECALHO.some((re) => re.test(texto)) && texto.length < 60) return 'titulo';
  if (TITULO.test(texto)) return 'titulo';
  return null;
}

/**
 * @returns {Array<{texto, inicio, fim, paragrafo, tipo, fala}>}
 *   fala: fração (0 a 1) da frase que está dentro de uma fala
 */
export function segmentar(texto) {
  const frases = [];
  paragrafos(texto).forEach((p, iPar) => {
    const tipoP = tipoDoParagrafo(p.texto);
    if (tipoP) {
      frases.push({ texto: p.texto, inicio: p.inicio, fim: p.fim, paragrafo: iPar, tipo: tipoP, fala: 0 });
      return;
    }
    const mask = mascaraDeFala(p.texto);
    let segs = segmentosBase(p.texto);
    segs = juntarCortesErrados(p.texto, segs);
    segs = cortarNosTravessoes(p.texto, segs);
    for (const s of segs) {
      const bruto = p.texto.slice(s.inicio, s.fim);
      const esq = bruto.length - bruto.trimStart().length;
      const limpo = bruto.trim();
      if (!limpo) continue;
      const ini = s.inicio + esq;
      const fim = ini + limpo.length;
      let falaN = 0;
      let letras = 0;
      for (let i = ini; i < fim; i++) {
        if (/[\wÀ-ÿ]/.test(p.texto[i])) {
          letras++;
          if (mask[i]) falaN++;
        }
      }
      const fala = letras ? falaN / letras : 0;
      frases.push({
        texto: limpo,
        inicio: p.inicio + ini,
        fim: p.inicio + fim,
        paragrafo: iPar,
        // começa dentro de uma fala ("— Vamos? — disse ele.") ou é quase toda fala
        tipo: (mask[ini] && fala > 0.2) || fala >= 0.5 ? 'dialogo' : 'narracao',
        fala,
      });
    }
  });
  return frases;
}
