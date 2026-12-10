/**
 * T6 · Pré-processamento: palavras, tempos verbais e personagens.
 *
 * Os tempos verbais saem de terminações do português, com listas de exceções.
 * Não é um analisador morfológico: é barato e erra de forma previsível, o que basta
 * para pesar sinais nos detectores.
 */
import {
  NAO_VERBO, PERFEITO_IRREGULAR, IMPERFEITO_IRREGULAR, STOPWORDS_NOMES, PRONOMES_1P, POV_CABECALHO,
} from './lexico.js';

export function palavras(texto) {
  return texto.match(/[A-Za-zÀ-ÿ]+(?:['’-][A-Za-zÀ-ÿ]+)*/g) || [];
}

/** Classifica uma palavra num tempo verbal provável. */
export function tempoDe(palavraOriginal) {
  const p = palavraOriginal.toLowerCase();
  if (p.length < 3 || NAO_VERBO.has(p)) return null;
  if (PERFEITO_IRREGULAR.has(p)) return 'perfeito';
  if (IMPERFEITO_IRREGULAR.has(p)) return 'imperfeito';
  const base = p.replace(/-(se|me|te|lhe|lhes|nos|o|a|os|as)$/, '');
  if (/(aria|eria|iria|ariam|eriam|iriam)$/.test(base)) return 'futuro_pret';
  if (/(ava|avam|áva|ávamos)$/.test(base)) return 'imperfeito';
  if (/[^aeiou](ia|iam)$/.test(base) && base.length > 4) return 'imperfeito';
  if (/(ou|eu|iu|aram|eram|iram|ôs)$/.test(base) && base.length > 3) return 'perfeito';
  if (/(ara|era|ira)$/.test(base) && base.length > 5) return 'mais_que_perfeito';
  return null;
}

export function contarTempos(lista, personagens) {
  const c = { perfeito: 0, imperfeito: 0, mais_que_perfeito: 0, futuro_pret: 0 };
  for (let i = 0; i < lista.length; i++) {
    const w = lista[i];
    // nomes próprios não são verbos ("Nobara" não é mais-que-perfeito)
    if (/^[A-ZÀ-Ý]/.test(w) && (i > 0 || personagens?.has(w.toLowerCase()))) continue;
    const t = tempoDe(w);
    if (t) c[t]++;
  }
  return c;
}

/**
 * Personagens: os nomes dados pelo usuário + palavras com maiúscula que não abrem frase
 * e aparecem pelo menos 2 vezes. Devolve nomes canônicos (o primeiro nome da lista do usuário
 * ou a forma encontrada).
 */
export function detectarPersonagens(frases, nomesDoUsuario = []) {
  const canonico = new Map(); // forma em minúsculas → nome canônico
  for (const entrada of nomesDoUsuario) {
    // "Gojo, Satoru, Gojo Satoru" pode vir como "Gojo|Satoru"; o primeiro vira o canônico
    const formas = String(entrada).split('|').map((s) => s.trim()).filter(Boolean);
    if (!formas.length) continue;
    for (const f of formas) canonico.set(f.toLowerCase(), formas[0]);
  }
  const total = new Map();
  const foraDoInicio = new Set();
  for (const f of frases) {
    if (f.tipo === 'quebra') continue;
    if (f.tipo === 'titulo') {
      // "POV Megumi" / "~ Gojo ~" já dizem quem é personagem
      for (const re of POV_CABECALHO) {
        const m = f.texto.match(re);
        if (m) {
          for (const w of m[1].split(/\s+/)) if (!canonico.has(w.toLowerCase())) canonico.set(w.toLowerCase(), m[1].split(/\s+/)[0]);
        }
      }
      continue;
    }
    const ws = palavras(f.texto);
    ws.forEach((w, i) => {
      if (!/^[A-ZÀ-Ý][a-zà-ÿ]/.test(w)) return;
      if (STOPWORDS_NOMES.has(w)) return;
      total.set(w, (total.get(w) || 0) + 1);
      if (i > 0) foraDoInicio.add(w);
    });
  }
  // nome = aparece 2+ vezes e pelo menos uma fora do começo da frase (onde toda palavra tem maiúscula)
  for (const [w, n] of total) {
    if (n >= 2 && foraDoInicio.has(w) && !canonico.has(w.toLowerCase())) canonico.set(w.toLowerCase(), w);
  }
  // nomes também contam no começo da frase, depois de detectados
  return canonico;
}

/** Nomes de personagens que aparecem numa frase, na ordem em que aparecem. */
export function nomesNaFrase(texto, personagens) {
  const achados = [];
  const ws = palavras(texto);
  ws.forEach((w, i) => {
    const nome = personagens.get(w.toLowerCase());
    if (nome && /^[A-ZÀ-Ý]/.test(w)) achados.push({ nome, pos: i });
  });
  return achados;
}

/** Pré-processa uma frase: palavras, tempos, nomes, primeira pessoa fora da fala. */
export function preprocessar(frase, personagens) {
  const ws = palavras(frase.texto);
  const minus = ws.map((w) => w.toLowerCase());
  return {
    palavras: ws,
    minus,
    tempos: contarTempos(ws, personagens),
    nomes: nomesNaFrase(frase.texto, personagens),
    primeiraPessoa: frase.tipo !== 'dialogo' ? minus.filter((w) => PRONOMES_1P.has(w)).length : 0,
    pergunta: /\?["”»]?\s*$/.test(frase.texto),
    exclamacao: /!["”»]?\s*$/.test(frase.texto),
    curta: ws.length <= 6,
  };
}
