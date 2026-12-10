/**
 * Casa uma frase com a biblioteca: palavras, formas verbais e locuções de várias palavras.
 * Devolve quanto cada subtipo ("funcao.subtipo") pontuou e o que foi achado.
 */
import { analisarPalavra, lexicoCarregado, SENTIDO_PARA_FUNCAO } from './lexico-grande.js';
import { BIBLIOTECA } from './biblioteca.js';
import { formas, semCliticos } from './conjugar.js';

let indice = null;

const lista = (s) => (s || '').trim().split(/\s+/).filter(Boolean);

function especificar(tok) {
  if (tok === '*') return { qualquer: true };
  const m = tok.match(/^\{([^}]+)\}(?:-\w+)?$/);
  if (m) return { set: formas(m[1]) };
  return { set: new Set(tok.split('|').map((x) => x.toLowerCase())) };
}

function compilar() {
  const palavras = new Map(); // forma → [{chave, peso, termo}]
  const locucoes = new Map(); // primeira forma → [{chave, peso, specs, termo}]
  const locucoesAbertas = []; // começam com *
  const add = (mapa, k, v) => { if (!mapa.has(k)) mapa.set(k, []); mapa.get(k).push(v); };
  let nTermos = 0;
  for (const [chave, e] of Object.entries(BIBLIOTECA)) {
    const peso = e.peso ?? 1;
    for (const v of lista(e.v)) {
      nTermos++;
      for (const f of formas(v)) add(palavras, f, { chave, peso, termo: v, verbo: true });
    }
    for (const p of lista(e.p)) {
      nTermos++;
      add(palavras, p.toLowerCase(), { chave, peso: peso * 0.8, termo: p });
    }
    for (const l of e.l || []) {
      nTermos++;
      const specs = l.trim().split(/\s+/).map(especificar);
      const item = { chave, peso: Math.max(1, peso) * 1.2, specs, termo: l };
      if (specs[0].qualquer) locucoesAbertas.push(item);
      else for (const f of specs[0].set) add(locucoes, f, item);
    }
  }
  indice = { palavras, locucoes, locucoesAbertas, nTermos, nFormas: palavras.size };
  return indice;
}

export function tamanhoDaBiblioteca() {
  const i = indice || compilar();
  let nLoc = 0;
  for (const e of Object.values(BIBLIOTECA)) nLoc += (e.l || []).length;
  return { termos: i.nTermos, formasReconhecidas: i.nFormas, locucoes: nLoc, subtipos: Object.keys(BIBLIOTECA).length };
}

export function tokens(texto) {
  const ws = texto.toLowerCase().match(/[a-zà-ÿ0-9]+(?:-[a-zà-ÿ]+)*/g) || [];
  return ws.map((w) => ({ w, b: semCliticos(w) }));
}

const bate = (spec, t) => spec.qualquer || spec.set.has(t.w) || spec.set.has(t.b);

function tentar(item, toks, i) {
  let k = i;
  for (let s = 0; s < item.specs.length; s++) {
    if (k >= toks.length || !bate(item.specs[s], toks[k])) return 0;
    k++;
  }
  return k - i;
}

/**
 * @param {string} texto
 * @returns {{porSub: Object<string, number>, achados: Array<{chave, termo, peso}>}}
 */
export function casar(texto, extras = []) {
  const idx = indice || compilar();
  const toks = tokens(texto);
  const porSub = {};
  const achados = [];
  const coberto = new Set();
  const somar = (chave, peso, termo, tipo, pos) => {
    porSub[chave] = (porSub[chave] || 0) + peso;
    achados.push({ chave, termo, peso, tipo, pos });
  };
  // locuções primeiro (a mais longa vence)
  for (let i = 0; i < toks.length; i++) {
    const cands = [...(idx.locucoes.get(toks[i].w) || []), ...(toks[i].b !== toks[i].w ? idx.locucoes.get(toks[i].b) || [] : []), ...idx.locucoesAbertas];
    // todas as locuções de maior tamanho que começam aqui contam (uma por subtipo)
    let tam = 0;
    let melhores = [];
    for (const c of cands) {
      const n = tentar(c, toks, i);
      if (n > tam) { tam = n; melhores = [c]; } else if (n === tam && n) melhores.push(c);
    }
    if (tam >= 2) {
      const vistos = new Set();
      for (const c of melhores) { if (vistos.has(c.chave)) continue; vistos.add(c.chave); somar(c.chave, c.peso, c.termo, 'l', i); }
      for (let k = i; k < i + tam; k++) coberto.add(k);
    }
  }
  // palavras e formas verbais fora das locuções
  toks.forEach((t, i) => {
    if (coberto.has(i)) return;
    const hs = idx.palavras.get(t.w) || (t.b !== t.w ? idx.palavras.get(t.b) : null);
    if (!hs) return;
    const vistos = new Set();
    for (const h of hs) {
      if (vistos.has(h.chave)) continue;
      vistos.add(h.chave);
      somar(h.chave, h.peso, t.w, h.verbo ? 'v' : 'p', i);
    }
  });
  // léxico grande: o sub-subtipo de cada palavra (função.subtipo.sub-subtipo) e, fora da biblioteca curada, uma pista fraca
  const n3 = [];
  if (lexicoCarregado()) {
    toks.forEach((t, i) => {
      if (t.w.length < 3) return;
      const a = analisarPalavra(t.w);
      if (!a) return;
      if (a.narrativa) n3.push({ chave3: a.narrativa, termo: t.w, pos: i, classe: a.classe, forte: !!a.narrativaForte, participio: !!(a.traços && a.traços.tempo === 'particípio') });
      if (coberto.has(i) || idx.palavras.has(t.w) || idx.palavras.has(t.b) || t.w.length < 4) return;
      if (a.narrativa) { somar(a.narrativa.split('.').slice(0, 2).join('.'), 0.5, t.w, 'x', i); return; }
      if (!a.sentido || a.inferido) return;
      const chave = SENTIDO_PARA_FUNCAO[a.sentido];
      if (chave && (a.codigo === 'V' || a.sentido === 'noun.feeling')) somar(chave, 0.5, t.w, 'x', i);
    });
  }
  // termos da biblioteca pessoal (aprendidos com as correções de quem escreve)
  for (const ex of extras) {
    const tk = ex.termo.toLowerCase().split(/\s+/);
    for (let i = 0; i + tk.length <= toks.length; i++) {
      if (tk.every((x, j) => toks[i + j].w === x || toks[i + j].b === x)) { somar(ex.chave, 1.2, ex.termo, tk.length > 1 ? 'l' : 'p', i); break; }
    }
  }
  return { porSub, achados, n3 };
}

/** Outras palavras do mesmo subtipo, para sugerir troca ("a palavra certa"). */
export function alternativas(chave, termo, n = 6) {
  const e = BIBLIOTECA[chave];
  if (!e) return [];
  const t = String(termo).toLowerCase();
  const pool = [
    ...(e.l || []).filter((l) => !l.includes('*')).map((l) => l.replace(/\{([^}]+)\}/g, '$1').split(' ').map((x) => x.split('|')[0]).join(' ')),
    ...lista(e.v), ...lista(e.p),
  ].filter((x) => x.toLowerCase() !== t && !formas(x).has(t));
  // embaralha de forma estável pelo termo, para variar entre palavras
  let s = [...t].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 2147483647, 7);
  const out = [];
  const usados = new Set();
  while (out.length < Math.min(n, pool.length)) {
    s = (s * 16807) % 2147483647;
    const k = s % pool.length;
    if (!usados.has(k)) { usados.add(k); out.push(pool[k]); }
  }
  return out;
}
