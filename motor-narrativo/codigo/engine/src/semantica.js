/**
 * Fase 6 · diversidade semântica, léxico combinatório na seleção e modelo de linguagem não neural (seções 38, 39, 46).
 *
 * Assinatura semântica de uma frase: tipo + quem + classe do verbo (sinônimos agrupados) + núcleo do objeto
 * (sinônimos agrupados). "Gojo olhou para a janela" e "O herdeiro observou a vidraça" têm a mesma assinatura.
 * A mesma assinatura numa janela curta é repetição de sentido (barrada, salvo quando a frase é marcada como motivo,
 * ênfase ou paralelismo).
 * Colocações: para cada verbo da prosa, os objetos observados no corpus (logDice) e a distribuição de sentidos dos
 * objetos; uma combinação é observada, rara, inédita plausível (sentido compatível), improvável (sentido raro para
 * o verbo) ou incompatível (classe errada) — e só a incompatível fica de fora.
 * Modelo de linguagem: trigramas de palavras com Kneser-Ney interpolado, a partir de contagens (lexico/ngramas.txt);
 * pontua realizações alternativas e aceita treino incremental com um corpus do usuário.
 */
import { lematizar } from './morfologia.js';
import { COLOCACOES, SENTIDO_OBJETO, SENTIDO_NOME } from './dados/colocacoes.js';
import { exporEstado, escalarRng } from './serializacao.js';

// classes de verbos e de objetos (grupos de sinônimos escritos para o motor)
const CLASSE_VERBO = {};
const grupo = (c, ws) => { for (const w of ws.split(' ')) CLASSE_VERBO[w] = c; };
grupo('olhar', 'olhar observar fitar encarar espiar mirar contemplar vigiar examinar estudar'); grupo('pegar', 'pegar segurar apanhar agarrar erguer recolher levantar tomar');
grupo('largar', 'largar soltar devolver pousar deixar abandonar'); grupo('deslocar', 'andar caminhar atravessar seguir ir voltar avançar contornar percorrer'); grupo('apoiar', 'sentar encostar apoiar recostar');
grupo('respirar', 'suspirar respirar bufar'); grupo('rir', 'rir sorrir gargalhar'); grupo('pensar', 'pensar lembrar imaginar refletir recordar'); grupo('esperar', 'esperar aguardar'); grupo('tocar', 'tocar alisar roçar acariciar apertar');
grupo('limpar', 'limpar esfregar varrer espanar polir'); grupo('arrumar', 'arrumar endireitar ajeitar organizar dobrar'); grupo('girar', 'girar virar rodar revirar'); grupo('ouvir', 'ouvir escutar');
const CLASSE_NOME = {}; for (const [c, ws] of Object.entries({ janela: 'janela vidraça', porta: 'porta portão', vela: 'vela lamparina lanterna', livro: 'livro caderno diário', copo: 'copo xícara caneca', chao: 'chão piso assoalho' })) for (const w of ws.split(' ')) CLASSE_NOME[w] = c;
const AUX = new Set(['ser', 'estar', 'ter', 'haver', 'ir', 'poder', 'fazer', 'começar', 'tentar', 'conseguir', 'querer', 'saber', 'dever', 'parecer', 'ficar', 'continuar', 'deixar', 'voltar', 'acabar', 'passar']);
const VAZIAS = new Set('o a os as um uma uns umas de do da dos das em no na nos nas para pra com por pelo pela ao à e que se ele ela sua seu suas seus lhe mais muito pouco bem mal só já não sem até sobre entre como quando onde'.split(' '));
const singular = (w) => (/ões$/.test(w) ? w.replace(/ões$/, 'ão') : /ais$/.test(w) ? w.replace(/ais$/, 'al') : /eis$/.test(w) ? w.replace(/eis$/, 'el') : /s$/.test(w) && w.length > 4 ? w.slice(0, -1) : w);

/** Assinatura semântica de uma frase aceita (ou candidata). */
export function assinatura(texto, meta = {}) {
  const w = (texto.toLowerCase().match(/[\p{L}]+/gu) || []);
  let verbo = null, k = -1;
  for (let i = 0; i < Math.min(w.length, 8); i++) { const l = lematizar(w[i]); if (l && l.pessoa != null && !AUX.has(l.lema)) { verbo = l.lema; k = i; break; } }
  if (!verbo) return null;
  const obj = w.slice(k + 1).find((x) => !VAZIAS.has(x) && x.length > 2 && !lematizar(x)?.pessoa);
  const o = obj ? singular(obj) : '';
  return `${meta.tipo || '?'}|${meta.quem || '?'}|${CLASSE_VERBO[verbo] || verbo}|${CLASSE_NOME[o] || o}`;
}

/**
 * Força de uma combinação verbo + objeto e a sua classe:
 * observada (logDice), rara, inédita plausível, improvável, incompatível (nunca vem daqui: a prosa já filtra por classe).
 */
export function colocacao(verbo, nome) {
  const head = String(nome).split(' ')[0]; const obs = COLOCACOES[verbo]?.[head];
  if (obs) return { classe: obs[1] <= 2 ? 'rara' : 'observada', peso: Math.max(0.3, obs[0] / 10), logDice: obs[0] };
  const s = SENTIDO_NOME[head]; const dist = SENTIDO_OBJETO[verbo];
  if (!s || !dist) return { classe: 'inédita', peso: 0.5 };
  const p = dist[s] || 0;
  return p >= 0.1 ? { classe: 'inédita plausível', peso: 0.5 + p } : p > 0 ? { classe: 'inédita', peso: 0.45 } : { classe: 'improvável', peso: 0.25 };
}

/** Ordena candidatos a objeto de um verbo pela força da combinação (os k melhores ficam na frente). */
export function ordenarPorColocacao(verbo, cands, k = 4) {
  return cands.map((n) => ({ n, c: colocacao(verbo, n.s || n) })).sort((a, b) => b.c.peso - a.c.peso).slice(0, Math.max(k, Math.ceil(cands.length / 3))).map((x) => x.n);
}

/** Modelo de trigramas com Kneser-Ney interpolado (desconto fixo 0,75). */
export function criarModeloNgramas() {
  const U = new Map(), B = new Map(), T = new Map();
  let cont = null; // contagens de continuação, recalculadas sob demanda
  const add = (m, k, c = 1) => m.set(k, (m.get(k) || 0) + c);
  const tok = (s) => s.toLowerCase().replace(/[“”«»]/g, '"').match(/[\p{L}]+(?:-[\p{L}]+)*|[.,;:!?—]/gu) || [];
  function recalcular() {
    const contW = new Map(), bigramasTipo = B.size || 1, ctx1 = new Map(), ctx1Tipos = new Map(), ctx2 = new Map(), ctx2Tipos = new Map(), contMeio = new Map(), meioTipos = new Map();
    for (const [k, c] of B) { const [a, b] = k.split(' '); add(contW, b); add(ctx1, a, c); add(ctx1Tipos, a); }
    for (const [k, c] of T) { const [a, b, d] = k.split(' '); add(ctx2, a + ' ' + b, c); add(ctx2Tipos, a + ' ' + b); add(contMeio, b + ' ' + d); add(meioTipos, b); }
    cont = { contW, bigramasTipo, ctx1, ctx1Tipos, ctx2, ctx2Tipos, contMeio, meioTipos, vocab: U.size || 1 };
  }
  const D = 0.75;
  function prob(a, b, w) {
    if (!cont) recalcular(); const C = cont;
    const pUni = ((C.contW.get(w) || 0) + 0.5) / (C.bigramasTipo + 0.5 * C.vocab);
    const cb = C.meioTipos.get(b) || 0; let pBi = pUni;
    if (cb) pBi = Math.max((C.contMeio.get(b + ' ' + w) || 0) - D, 0) / cb + (D * (C.ctx1Tipos.get(b) || 0) / cb) * pUni;
    const c2 = C.ctx2.get(a + ' ' + b) || 0; if (!c2) return pBi;
    return Math.max((T.get(a + ' ' + b + ' ' + w) || 0) - D, 0) / c2 + (D * (C.ctx2Tipos.get(a + ' ' + b) || 0) / c2) * pBi;
  }
  return {
    carregar(texto) { for (const l of texto.split('\n')) { if (!l || l[0] === '#') continue; const [n, k, c] = l.split('\t'); add(n === '1' ? U : n === '2' ? B : T, k, +c); } cont = null; return { unigramas: U.size, bigramas: B.size, trigramas: T.size }; },
    /** Treino incremental com texto do usuário (frases separadas por ponto). */
    treinar(texto) { let n = 0; for (const s of texto.split(/(?<=[.!?])\s+|\n{2,}/)) { const w = ['<s>', ...tok(s), '</s>']; if (w.length < 4) continue; n++; for (let i = 0; i < w.length; i++) { add(U, w[i]); if (i) add(B, w[i - 1] + ' ' + w[i]); if (i > 1) add(T, w[i - 2] + ' ' + w[i - 1] + ' ' + w[i]); } } cont = null; return n; },
    /** Log-probabilidade média por palavra (quanto maior, mais natural). */
    pontuar(frase) { const w = ['<s>', '<s>', ...tok(frase), '</s>']; let s = 0; for (let i = 2; i < w.length; i++) s += Math.log(prob(w[i - 2], w[i - 1], w[i]) || 1e-9); return s / Math.max(1, w.length - 2); },
    melhor(alternativas) { let m = null, ms = -Infinity; for (const a of alternativas) { if (!a) continue; const s = this.pontuar(a); if (s > ms) { ms = s; m = a; } } return m; },
    carregado: () => U.size > 0, tamanho: () => ({ unigramas: U.size, bigramas: B.size, trigramas: T.size }),
  };
}

/** Diversidade: barra repetição de sentido numa janela; registra o que barrou. */
export function criarDiversidade({ janela = 8 } = {}) {
  const recentes = []; const stats = { verificadas: 0, barradas: 0, intencionais: 0, porClasse: {} };
  return exporEstado({
    verificar(texto, meta) {
      stats.verificadas++; const a = assinatura(texto, meta); if (!a) return true;
      if (meta.motivo || meta.paralelismo || meta.enfase) { stats.intencionais++; return true; }
      if (recentes.includes(a) && !/\|\?\|/.test(a) && meta.tipo !== 'fala') { stats.barradas++; const cl = a.split('|')[2]; stats.porClasse[cl] = (stats.porClasse[cl] || 0) + 1; return false; }
      return true;
    },
    aceitou(texto, meta) { const a = assinatura(texto, meta); if (a) { recentes.push(a); if (recentes.length > janela) recentes.shift(); } },
    novoCapitulo() { recentes.length = 0; },
    contem: (a) => recentes.includes(a),
    stats,
  }, { recentes, stats }, {});
}

/** Repetição de sentido num texto pronto (para medir antes × depois): pares de frases vizinhas (até 6) com a mesma assinatura. */
export function repeticaoSemantica(frases) {
  let rep = 0, tot = 0; const jan = [];
  for (const f of frases) { if (f.tipo === 'quebra') { jan.length = 0; continue; } const a = assinatura(f.texto, f); if (!a) continue; tot++; if (jan.includes(a)) rep++; jan.push(a); if (jan.length > 6) jan.shift(); }
  return { repeticoes: rep, frases: tot, porMil: +(1000 * rep / Math.max(1, tot)).toFixed(2) };
}
