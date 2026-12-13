/**
 * Motor narrativo — v2.1 · As seis formas de arco emocional.
 *
 * Base: Matthew Jockers (Universidade de Nebraska, pacote Syuzhet) e o Laboratório de História Computacional da
 * Universidade de Vermont (Reagan e colegas, 2016) mediram a "sorte" ao longo de milhares de romances pelo sentimento do
 * texto em janelas e encontraram seis formas básicas, que se combinam em narrativas mais complexas:
 *   ascensão (da má à boa sorte) · declínio (tragédia) · Ícaro (sobe e cai) · Édipo (cai, sobe, cai)
 *   Cinderela (sobe, cai, sobe) · homem no buraco (cai e sobe)
 *
 * Aqui a mesma ideia é usada nos dois sentidos:
 *   gerar  — a obra recebe uma forma; a sorte-alvo de cada capítulo puxa os desfechos (sim / não) e, por eles, as emoções;
 *   ler    — a curva de sentimento de qualquer texto (por janelas), suavizada por transformada de cosseno (como no
 *            Syuzhet), normalizada e comparada às seis formas por correlação.
 */
import { minDe, maxDe } from './matematica.js';

export const FORMAS = {
  ascensao: { nome: 'Ascensão', descricao: 'da má à boa sorte', f: (t) => -Math.cos(Math.PI * t) },
  declinio: { nome: 'Declínio', descricao: 'da boa à má sorte (tragédia)', f: (t) => Math.cos(Math.PI * t) },
  icaro: { nome: 'Ícaro', descricao: 'sobe e depois cai', f: (t) => -Math.cos(2 * Math.PI * t) },
  edipo: { nome: 'Édipo', descricao: 'cai, sobe e cai de novo', f: (t) => Math.cos(3 * Math.PI * t) },
  cinderela: { nome: 'Cinderela', descricao: 'sobe, cai e sobe', f: (t) => -Math.cos(3 * Math.PI * t) },
  homemNoBuraco: { nome: 'Homem no buraco', descricao: 'cai e depois sobe', f: (t) => Math.cos(2 * Math.PI * t) },
};
export const NOMES_FORMAS = Object.keys(FORMAS);

/** Sorte-alvo (−1 a 1) do capítulo c (1..n) para uma forma. */
export function sorteAlvo(forma, c, n) { const F = FORMAS[forma]; if (!F) return 0; const t = n <= 1 ? 0.5 : (c - 1) / (n - 1); return F.f(t); }

// ───────────────────────── leitura ─────────────────────────
// léxico de valência pequeno e próprio (palavras de emoção, sorte e desfecho)
const POS = /\b(alegr\w*|feliz\w*|sorri\w*|riu|rindo|risad\w*|alívio|aliviad\w*|esperança|orgulh\w*|venceu|vencer|vitória|conseguiu|conseguir|ganhou|ganhar|salv\w*|paz|calma|carinho|ternura|amor|amad\w*|abraç\w*|leve|leveza|confian\w*|coragem|gratid\w*|agradec\w*|bonit\w*|festa|brilh\w*|calor bom|deu certo|encontrou|recuperou|cumpriu|perdo\w*|sucesso|melhor)\b/gi;
const NEG = /\b(medo|pavor|terror|tristeza|triste|chor\w*|lágrima\w*|raiva|ódio|culpa|vergonha|angústia|desespero|dor\b|doía|ferid\w*|sangue|morr\w*|mort\w*|perd\w*|falh\w*|fracass\w*|derrot\w*|traiç\w*|traiu|trai\w*|abandon\w*|sozinh\w*|frio na barriga|nó na garganta|aperto|ameaç\w*|perig\w*|pior|quebr\w*|destru\w*|cansaço|exaust\w*|ruim|errado|desistiu|não deu certo|frustr\w*|decep\w*)\b/gi;
const NEGACAO = /\b(não|nunca|nem|sem)\s+(\S+\s+)?$/i;
function valencia(texto) {
  let p = 0, n = 0;
  for (const m of texto.matchAll(POS)) { const antes = texto.slice(Math.max(0, m.index - 16), m.index); if (NEGACAO.test(antes)) n++; else p++; }
  for (const m of texto.matchAll(NEG)) { const antes = texto.slice(Math.max(0, m.index - 16), m.index); if (NEGACAO.test(antes)) p += 0.5; else n++; }
  return { p, n };
}
/** Suavização por transformada de cosseno: mantém só as k frequências mais baixas e reamostra em m pontos. */
export function suavizarDCT(v, k = 3, m = 100) {
  const N = v.length; if (!N) return [];
  const C = []; for (let j = 0; j < Math.min(k, N); j++) { let s = 0; for (let i = 0; i < N; i++) s += v[i] * Math.cos(Math.PI * j * (i + 0.5) / N); C.push(s * (j === 0 ? 1 / N : 2 / N)); }
  const out = []; for (let x = 0; x < m; x++) { const pos = (x / (m - 1)) * N - 0.5; let s = 0; for (let j = 0; j < C.length; j++) s += C[j] * Math.cos(Math.PI * j * (pos + 0.5) / N); out.push(s); }
  return out;
}
const normalizar = (v) => { const mn = minDe(v, 0), mx = maxDe(v, 0); return mx - mn < 1e-9 ? v.map(() => 0) : v.map((x) => ((x - mn) / (mx - mn)) * 2 - 1); };
function correlacao(a, b) { const n = a.length; const ma = a.reduce((s, x) => s + x, 0) / n, mb = b.reduce((s, x) => s + x, 0) / n; let num = 0, da = 0, db = 0; for (let i = 0; i < n; i++) { num += (a[i] - ma) * (b[i] - mb); da += (a[i] - ma) ** 2; db += (b[i] - mb) ** 2; } return da && db ? num / Math.sqrt(da * db) : 0; }
const amostrarForma = (k, m = 100) => Array.from({ length: m }, (_, i) => FORMAS[k].f(i / (m - 1)));

/** Classifica uma curva (valores por janela, em ordem) nas seis formas. */
export function classificarCurva(valores, { k = 4 } = {}) {
  const suave = normalizar(suavizarDCT(valores, k));
  const corr = Object.fromEntries(NOMES_FORMAS.map((f) => [f, +correlacao(suave, amostrarForma(f)).toFixed(3)]));
  const forma = NOMES_FORMAS.reduce((a, b) => (corr[b] > corr[a] ? b : a));
  const clara = corr[forma] >= 0.5;
  return { forma, nome: FORMAS[forma].nome, descricao: FORMAS[forma].descricao, correlacao: corr[forma], clara, confianca: corr[forma] >= 0.8 ? 'alta' : corr[forma] >= 0.5 ? 'média' : 'baixa (a curva não se parece bem com nenhuma das seis)', correlacoes: corr, curva: suave.filter((_, i) => i % 5 === 0).map((x) => +x.toFixed(3)) };
}
/**
 * Arco emocional de um texto ou de uma lista de capítulos: sentimento por janela → forma.
 * @param entrada string (divide em janelas de mesmo tamanho) ou array de textos (um valor por item)
 */
/** Valor emocional de um trecho (−1 a 1): positivas menos negativas sobre o total. */
export function valorEmocional(x) { const { p, n } = valencia(x); return (p - n) / Math.max(1, p + n); }
export function arcoEmocional(entrada, { janelas = 40 } = {}) {
  let partes;
  if (Array.isArray(entrada)) partes = entrada;
  else { const pal = String(entrada).split(/\s+/); const t = Math.max(30, Math.ceil(pal.length / janelas)); partes = []; for (let i = 0; i < pal.length; i += t) partes.push(pal.slice(i, i + t).join(' ')); }
  if (partes.length < 4) return { forma: null, motivo: 'texto curto demais para uma curva (precisa de pelo menos 4 janelas)' };
  const valores = partes.map((x) => (typeof x === 'number' ? x : valorEmocional(x))); // v4.4: número = valor já calculado (capítulo fora da memória)
  return { ...classificarCurva(valores), janelas: partes.length, bruto: valores.map((x) => +x.toFixed(3)) };
}
/** Arco pela verdade do gerador: média dos desfechos de cada capítulo (sim +1 … não e pior −1). */
export function arcoDosDesfechos(obra) {
  const V = { sim: 1, simMas: 0.35, nao: -0.55, naoEPior: -1 };
  const valores = obra.capitulos.map((c) => { const r = c.frases.filter((f) => f.tipo === 'nucleo' && f.resultado).map((f) => V[f.resultado] ?? 0); return r.length ? r.reduce((s, x) => s + x, 0) / r.length : 0; });
  return { ...classificarCurva(valores), bruto: valores.map((x) => +x.toFixed(3)) };
}
