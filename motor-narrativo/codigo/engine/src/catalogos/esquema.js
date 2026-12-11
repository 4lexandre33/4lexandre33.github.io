/**
 * Motor de catálogos por esquema (Parte 24, faixa 167).
 *
 * Um catálogo é uma lista de ESQUEMAS genéricos ("recuperar {posse} {de:parente}") com espaços tipados que se
 * preenchem com listas do vocabulário. O item concreto número i é calculado (base mista), nunca guardado:
 * contagem exata, identificador estável ("motivo:123456"), amostragem e busca sem ocupar memória.
 *
 * Marcas nos espaços: {x} o/a · {um:x} um/uma · {de:x} do/da · {em:x} no/na · {a:x} ao/à · {por:x} pelo/pela ·
 * {nu:x} sem artigo · {com:x}/{para:x}/{contra:x}/{sobre:x} preposição + artigo. Dois espaços podem usar a mesma
 * lista com nomes diferentes ({grupo} e {grupo2}): o decodificador evita repetir a mesma palavra.
 */
import { VOCAB, sn } from './vocab.js';

const RX = /\{(?:(\w+):)?(\w+)\}/g;
const BASE = (slot) => slot.replace(/\d+$/, '');

export function realizar(gen, valores) {
  return gen.replace(RX, (_, modo, slot) => {
    const x = valores[slot]; if (!x) return slot;
    if (!modo || modo === 'o') return sn(x, 'o');
    if (['um', 'de', 'em', 'a', 'por', 'nu', 'seu'].includes(modo)) return sn(x, modo);
    return modo + ' ' + sn(x, 'o');
  })
    // ~singular|plural~ concorda com o número do primeiro espaço ("as mãos tremiam", "a voz tremia")
    .replace(/~(?:(\w+):)?([^|~]*)\|([^~]*)~/g, (_, slot, sg, pl) => ((slot ? valores[slot] : Object.values(valores)[0])?.p ? pl : sg))
    // ^espaço:masculino|feminino^ concorda com o gênero do espaço ("guardado" / "guardada")
    .replace(/\^(\w+):([^|^]*)\|([^^]*)\^/g, (_, slot, m, f) => (valores[slot]?.g === 'f' ? f : m))
    // contrações que o texto cru deixou ("abandonado por a irmã" → "pela irmã")
    .replace(/(^|\s)(por|de|em) (o|a|os|as)(?=\s)/g, (_, e, p, art) => e + CONTR[p][art])
    .replace(/\s+/g, ' ').trim();
}
const CONTR = { por: { o: 'pelo', a: 'pela', os: 'pelos', as: 'pelas' }, de: { o: 'do', a: 'da', os: 'dos', as: 'das' }, em: { o: 'no', a: 'na', os: 'nos', as: 'nas' } };

/**
 * @param nome do catálogo · @param esquemas [{ id, gen, listas?: {slot: nomeDaLista}, meta }]
 * @param extras eixos extras que multiplicam todos os esquemas (ex.: prazo), [{ nome, valores: [...] }]
 */
export function criarCatalogo(nome, esquemas, { listas = VOCAB, extras = [] } = {}) {
  const prep = esquemas.map((e) => {
    const slots = [...new Set([...e.gen.matchAll(RX)].map((m) => m[2]))];
    const fontes = slots.map((s) => { const l = listas[(e.listas && e.listas[s]) || BASE(s)]; if (!l) throw new Error(`${nome}/${e.id}: lista "${s}" não existe`); return l; });
    let n = 1; for (const f of fontes) n *= f.length;
    for (const x of extras) n *= x.valores.length;
    return { ...e, slots, fontes, n };
  });
  const inicio = []; let total = 0;
  for (const p of prep) { inicio.push(total); total += p.n; }

  function item(i) {
    i = ((Math.floor(i) % total) + total) % total;
    let lo = 0, hi = prep.length - 1;
    while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (inicio[mid] <= i) lo = mid; else hi = mid - 1; }
    const e = prep[lo]; let r = i - inicio[lo];
    const ext = {};
    for (const x of extras) { ext[x.nome] = x.valores[r % x.valores.length]; r = Math.floor(r / x.valores.length); }
    const valores = {}; const usados = new Set();
    e.slots.forEach((s, k) => {
      const f = e.fontes[k]; let j = r % f.length; r = Math.floor(r / f.length);
      let v = f[j]; let guard = 0; while (usados.has(v.w) && guard++ < f.length) v = f[(++j) % f.length]; // mesma lista em dois espaços: palavras diferentes
      usados.add(v.w); valores[s] = v;
    });
    const texto = realizar(e.gen, valores) + (ext.prazo?.texto ? ' ' + ext.prazo.texto : '');
    return { id: `${nome}:${i}`, catalogo: nome, esquema: e.id, generico: e.gen, texto, papeis: Object.fromEntries(Object.entries(valores).map(([k, v]) => [k, v.w])), valores, ...ext, ...e.meta };
  }
  const amostrar = (n, rnd = Math.random) => Array.from({ length: n }, () => item(Math.floor(rnd() * total)));
  /** Um item aleatório entre os esquemas que passam no filtro (pela meta). */
  function sortear(filtro, rnd = Math.random, { uniforme = true } = {}) {
    const ok = prep.map((p, k) => [p, k]).filter(([p]) => !filtro || filtro(p.meta || {}, p));
    if (!ok.length) return null;
    // uniforme: primeiro o esquema (todos com a mesma chance), depois o item dentro dele — evita que os esquemas com mais combinações dominem
    if (uniforme) { const [p, k] = ok[Math.floor(rnd() * ok.length)]; return item(inicio[k] + Math.floor(rnd() * p.n)); }
    const soma = ok.reduce((s, [p]) => s + p.n, 0); let x = Math.floor(rnd() * soma);
    for (const [p, k] of ok) { if (x < p.n) return item(inicio[k] + x); x -= p.n; }
    return null;
  }
  const esquemasDe = (filtro = () => true) => prep.filter((p) => filtro(p.meta || {}, p)).map((p) => ({ id: p.id, gen: p.gen, n: p.n, meta: p.meta }));
  function contar(chave) {
    const por = {}; for (const p of prep) { const k = chave ? (p.meta?.[chave] ?? '—') : p.id; por[k] = (por[k] || 0) + p.n; }
    return { total, genericos: prep.length, por };
  }
  return { nome, total, item, amostrar, sortear, esquemasDe, contar, genericos: prep.length };
}
