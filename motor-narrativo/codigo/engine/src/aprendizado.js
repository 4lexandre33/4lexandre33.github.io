/**
 * Motor narrativo — v4.0 · Aprendizado por feedback (Fase 8, seção 52).
 *
 * Sem rede neural: contagens, atualização bayesiana (Beta), Thompson sampling e memória de correções.
 *
 *  - Avaliações humanas de frases (+1 / −1) atualizam, por bigrama de palavras, quantas vezes ele apareceu em frase
 *    rejeitada e em frase aprovada. Um bigrama vira construção rejeitada quando a evidência humana é clara
 *    (≥ 3 rejeições, ao menos 3× mais rejeições que aprovações e P(ruim) > 0,8 com Beta(1,1)).
 *  - Cada família de frase (tipo + fonte) é um braço de bandit Beta-Bernoulli: frases aprovadas e rejeitadas mexem
 *    no braço; na geração, uma amostra de Thompson (semente fixa) abaixo de 0,25 descarta a frase dessa família.
 *  - Correções humanas (frase antes → depois) viram regras de troca de trecho. Uma regra vale quando foi confirmada
 *    ou quando a mesma troca apareceu duas vezes.
 *  - Os críticos internos entram só como sinal secundário: contam erros recorrentes e dão peso pequeno aos braços,
 *    mas nunca rejeitam construção nem criam regra sozinhos (a nota interna não pode ensinar a si mesma).
 *  - Duas camadas: global (vale para todas as obras) e da obra. `promover` leva da obra para o global só o que tem
 *    evidência humana suficiente. Toda configuração tem versão e data; a obra registra qual versão usou.
 *
 * Funções puras sobre objetos JSON (nada de estado de módulo).
 */
import { exporEstado, escalarRng } from './serializacao.js';
export const FORMATO_APRENDIZADO = 1;
const PALAVRA = /[\p{L}]+/gu;
const VAZIAS = new Set('a o as os um uma de da do das dos em na no nas nos e que se ele ela eles elas por para com sem mas foi era'.split(' '));

export function configVazia(escopo = 'global') { return { formato: FORMATO_APRENDIZADO, escopo, versao: 0, atualizadoEm: null, bigramas: {}, totais: { ruim: 0, bom: 0 }, bracos: {}, correcoes: [], avaliacoes: 0, errosRecorrentes: {}, preferencias: {} }; }

/** Bigramas de uma frase (sem nomes próprios, minúsculo, sem pares só de palavras vazias). */
export function bigramas(texto, nomes = []) {
  const ns = new Set(nomes.map((x) => x.toLowerCase()));
  const w = (texto.match(PALAVRA) || []).map((x) => x.toLowerCase()).map((x) => (ns.has(x) ? '{n}' : x));
  const out = new Set(); for (let i = 0; i + 1 < w.length; i++) if (!(VAZIAS.has(w[i]) && VAZIAS.has(w[i + 1])) && w[i] !== '{n}' && w[i + 1] !== '{n}') out.add(w[i] + ' ' + w[i + 1]);
  return [...out];
}
export const bracoDe = (f) => `${f.tipo || '?'}|${(f.fonte || 'livre').replace(/\s*\(.*$/, '').slice(0, 40)}`;
const versionar = (c) => ({ ...c, versao: (c.versao || 0) + 1, atualizadoEm: new Date().toISOString() });

/** Registra avaliações humanas: [{ texto, tipo, fonte, nota: +1 | −1 }]. Devolve uma nova configuração. */
export function registrarAvaliacoes(cfg0, avaliacoes, { nomes = [] } = {}) {
  const c = structuredClone(cfg0);
  for (const a of avaliacoes) {
    const ruim = a.nota < 0; c.avaliacoes++; c.totais ||= { ruim: 0, bom: 0 }; if (ruim) c.totais.ruim++; else c.totais.bom++;
    for (const b of bigramas(a.texto, nomes)) { const x = (c.bigramas[b] ||= { ruim: 0, bom: 0 }); if (ruim) x.ruim++; else x.bom++; }
    const k = bracoDe(a); const br = (c.bracos[k] ||= { a: 1, b: 1, humano: 0 }); if (ruim) br.b += 1; else br.a += 1; br.humano++;
  }
  return versionar(c);
}

/** Diferença de palavras entre duas versões de uma frase: o trecho trocado (primeiro e último ponto em que diferem). */
export function trechoTrocado(antes, depois) {
  const A = antes.split(/(\s+)/), B = depois.split(/(\s+)/); let i = 0; while (i < A.length && i < B.length && A[i] === B[i]) i++;
  let ja = A.length - 1, jb = B.length - 1; while (ja >= i && jb >= i && A[ja] === B[jb]) { ja--; jb--; }
  const de = A.slice(i, ja + 1).join('').trim(), para = B.slice(i, jb + 1).join('').trim();
  return de || para ? { de, para } : null;
}

/** Registra correções humanas [{ antes, depois, confirmada? }]. Trechos longos (> 6 palavras) ficam só como exemplo. */
export function registrarCorrecoes(cfg0, correcoes) {
  const c = structuredClone(cfg0);
  for (const x of correcoes) {
    const t = trechoTrocado(x.antes, x.depois); if (!t || !t.de) continue;
    const curto = t.de.split(/\s+/).length <= 6;
    const r = c.correcoes.find((y) => y.de.toLowerCase() === t.de.toLowerCase() && y.para === t.para);
    if (r) { r.n++; r.confirmada ||= !!x.confirmada; } else c.correcoes.push({ de: t.de, para: t.para, n: 1, confirmada: !!x.confirmada, regra: curto, exemplo: x.antes.slice(0, 120) });
  }
  return versionar(c);
}

/** Sinal secundário dos críticos: só conta erros recorrentes; mexe pouco nos braços (peso 0,1) e nunca rejeita nada. */
export function registrarCriticas(cfg0, ocorrencias, frases = []) {
  const c = structuredClone(cfg0);
  for (const o of ocorrencias) { c.errosRecorrentes[o.codigo] = (c.errosRecorrentes[o.codigo] || 0) + 1; const f = frases[o.frase]; if (f) { const br = (c.bracos[bracoDe(f)] ||= { a: 1, b: 1, humano: 0 }); br.b += 0.1; } }
  return c;
}

/** Junta global + obra (a obra soma evidência à global; correções da obra valem primeiro). */
export function mesclar(global = configVazia('global'), obra = configVazia('obra')) {
  const c = configVazia('mesclado'); c.versao = `${global.versao || 0}+${obra.versao || 0}`; c.avaliacoes = (global.avaliacoes || 0) + (obra.avaliacoes || 0);
  for (const src of [global, obra]) {
    for (const [k, v] of Object.entries(src.bigramas || {})) { const x = (c.bigramas[k] ||= { ruim: 0, bom: 0 }); x.ruim += v.ruim; x.bom += v.bom; }
    for (const [k, v] of Object.entries(src.bracos || {})) { const x = (c.bracos[k] ||= { a: 1, b: 1, humano: 0 }); x.a += v.a - 1; x.b += v.b - 1; x.humano += v.humano || 0; }
    for (const [k, v] of Object.entries(src.errosRecorrentes || {})) c.errosRecorrentes[k] = (c.errosRecorrentes[k] || 0) + v;
    Object.assign(c.preferencias, src.preferencias || {});
  }
  c.totais = { ruim: (global.totais?.ruim || 0) + (obra.totais?.ruim || 0), bom: (global.totais?.bom || 0) + (obra.totais?.bom || 0) };
  c.correcoes = [...(obra.correcoes || []), ...(global.correcoes || []).filter((g) => !(obra.correcoes || []).some((o) => o.de === g.de))];
  return c;
}

/** Leva da obra para o global só o que tem evidência humana: bigramas com ≥ 2 avaliações, braços com ≥ 2, regras válidas. */
export function promover(global0, obra) {
  const g = structuredClone(global0 || configVazia('global'));
  for (const [k, v] of Object.entries(obra.bigramas || {})) if (v.ruim + v.bom >= 2) { const x = (g.bigramas[k] ||= { ruim: 0, bom: 0 }); x.ruim += v.ruim; x.bom += v.bom; }
  for (const [k, v] of Object.entries(obra.bracos || {})) if ((v.humano || 0) >= 2) { const x = (g.bracos[k] ||= { a: 1, b: 1, humano: 0 }); x.a += v.a - 1; x.b += v.b - 1; x.humano += v.humano; }
  for (const r of obra.correcoes || []) if (r.regra && (r.confirmada || r.n >= 2) && !g.correcoes.some((y) => y.de === r.de && y.para === r.para)) g.correcoes.push({ ...r });
  g.avaliacoes += obra.avaliacoes || 0; g.totais = { ruim: (g.totais?.ruim || 0) + (obra.totais?.ruim || 0), bom: (g.totais?.bom || 0) + (obra.totais?.bom || 0) };
  return versionar(g);
}

/** Construções que a evidência humana rejeita. */
export function construcoesRejeitadas(cfg) {
  // além da proporção, a construção tem de ser característica das rejeições: aparecer em ≥ 20% das frases rejeitadas
  // (um bigrama comum que caiu por acaso em três frases ruins não basta)
  const T = cfg.totais || { ruim: 0, bom: 0 };
  return Object.entries(cfg.bigramas || {}).filter(([, v]) => v.ruim >= 3 && v.ruim >= 3 * (v.bom + 1) - 2 && (v.ruim + 1) / (v.ruim + v.bom + 2) > 0.8 && v.ruim >= 0.2 * T.ruim && v.ruim / Math.max(1, T.ruim) >= 5 * ((v.bom + 1) / (T.bom + 2))).map(([k, v]) => ({ bigrama: k, ...v, pRuim: +((v.ruim + 1) / (v.ruim + v.bom + 2)).toFixed(2) }));
}
export const regrasValidas = (cfg) => (cfg.correcoes || []).filter((r) => r.regra && (r.confirmada || r.n >= 2));

// amostra Beta por Gamma (Marsaglia-Tsang), determinística com o rnd dado
function gama(k, rnd) { if (k < 1) return gama(k + 1, rnd) * Math.pow(rnd() || 1e-9, 1 / k); const d = k - 1 / 3, c = 1 / Math.sqrt(9 * d); for (;;) { let x, v; do { const u1 = rnd() || 1e-9, u2 = rnd(); x = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2); v = 1 + c * x; } while (v <= 0); v = v * v * v; const u = rnd() || 1e-9; if (Math.log(u) < 0.5 * x * x + d - d * v + d * Math.log(v)) return d * v; } }
export function amostraBeta(a, b, rnd) { /* P15-B-01: parâmetros inválidos ou ≤ 0 (que travavam o laço de Marsaglia-Tsang com NaN) viram o mínimo 1e-3 */ const ok = (x) => (typeof x === 'number' && Number.isFinite(x) && x > 1e-3 ? x : typeof x === 'number' && x === Infinity ? 1e9 : 1e-3); const x = gama(ok(a), rnd), y = gama(ok(b), rnd); return x + y > 0 ? x / (x + y) : 0.5; }

/**
 * Aplicador para uma obra: `filtrar(texto, meta)` → { ok, texto, motivo }. Corrige pelas regras válidas, rejeita frase
 * com construção rejeitada e descarta famílias que o bandit dá como ruins (com evidência humana ≥ 3).
 */
export function criarAplicador(cfg, { rnd = Math.random, nomes = [], reparar = false } = {}) {
  const rej = new Set(construcoesRejeitadas(cfg).map((x) => x.bigrama));
  const regras = regrasValidas(cfg).map((r) => ({ ...r, re: new RegExp(`(?<![\\p{L}])${r.de.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}])`, 'giu') }));
  const st = { corrigidas: 0, rejeitadasConstrucao: 0, rejeitadasBandit: 0, porBigrama: {}, porRegra: {} };
  function filtrar(t, meta = {}) {
    let texto = t;
    for (const r of regras) { const n = texto.replace(r.re, (m) => (/^\p{Lu}/u.test(m) ? r.para.charAt(0).toUpperCase() + r.para.slice(1) : r.para)); if (n !== texto) { st.corrigidas++; st.porRegra[r.de] = (st.porRegra[r.de] || 0) + 1; texto = n.replace(/\s{2,}/g, ' ').replace(/\s([,.;!?])/g, '$1'); } }
    if (meta.central || meta.tipo === 'quebra') return { ok: true, texto };
    if (rej.size) for (const b of bigramas(texto, nomes)) if (rej.has(b)) {
      st.porBigrama[b] = (st.porBigrama[b] || 0) + 1;
      // reparo opcional (no A/B, descartar a frase pesou menos na nota que cortar a oração): corta a oração que começa na construção (até a próxima pontuação), se sobrar frase
      const re = new RegExp(`[,;—]?\\s*(?<![\\p{L}])${b.replace(' ', '\\s+')}(?![\\p{L}])[^,;.!?—]*`, 'iu'); const cortado = texto.replace(re, '').replace(/\s+([,.;!?])/g, '$1').replace(/,\s*\./g, '.').trim();
      if (reparar && cortado !== texto && (cortado.match(PALAVRA) || []).length >= 4 && !bigramas(cortado, nomes).some((x) => rej.has(x))) { st.reparadas = (st.reparadas || 0) + 1; texto = (/[.!?…]$/.test(cortado) ? cortado : cortado + '.').replace(/(\p{L})—/gu, '$1 —'); break; }
      st.rejeitadasConstrucao++; return { ok: false, texto, motivo: `construção rejeitada: "${b}"` };
    }
    const br = cfg.bracos?.[bracoDe(meta)];
    if (br && br.humano >= 3 && amostraBeta(br.a, br.b, rnd) < 0.25) { st.rejeitadasBandit++; return { ok: false, texto, motivo: `família ${bracoDe(meta)} mal avaliada` }; }
    return { ok: true, texto };
  }
  return exporEstado({ filtrar, stats: st, rejeitadas: [...rej], regras: regras.map(({ re, ...r }) => r), versao: cfg.versao }, { st }, {});
}

/**
 * v5.36 · P14-A-01: bandit de estratégias com atualização bayesiana (Beta-Bernoulli) e Thompson sampling, com exploração
 * limitada. Cada estratégia (um modo de abrir cena, uma família de frase, um método de plano…) tem uma Beta(a, b), que
 * começa em (1, 1) ou no prior dado. `escolher()` sorteia de cada posterior e fica com a maior amostra. Se essa
 * escolha não for a de maior média e a fração de explorações já tiver chegado a `exploracaoMax`, fica com a de maior
 * média. `atualizar(estrategia, sucesso)` soma 1 em a (sucesso) ou em b (fracasso). O estado é do bandit, não do módulo.
 */
export function criarBanditDeEstrategias({ estrategias = [], rnd = Math.random, exploracaoMax = 0.2, prior = {} } = {}) {
  if (!estrategias.length) throw new Error('bandit sem estratégias');
  const B = Object.fromEntries(estrategias.map((e) => [e, { a: prior[e]?.a ?? 1, b: prior[e]?.b ?? 1, puxadas: 0 }]));
  const st = { escolhas: 0, exploracoes: 0, contidas: 0 };
  const media = (x) => x.a / (x.a + x.b);
  const melhorMedia = () => estrategias.reduce((m, e) => (media(B[e]) > media(B[m]) ? e : m));
  function escolher() {
    const amostras = estrategias.map((e) => [e, amostraBeta(B[e].a, B[e].b, rnd)]);
    let [esc] = amostras.reduce((m, x) => (x[1] > m[1] ? x : m)); const top = melhorMedia();
    if (esc !== top) { if (st.escolhas > 0 && (st.exploracoes + 1) / (st.escolhas + 1) > exploracaoMax) { esc = top; st.contidas++; } else st.exploracoes++; }
    st.escolhas++; B[esc].puxadas++; return esc;
  }
  function atualizar(e, sucesso) { if (!B[e]) throw new Error(`estratégia desconhecida: ${e}`); if (sucesso) B[e].a++; else B[e].b++; }
  const exportar = () => ({ escolhas: st.escolhas, exploracoes: st.exploracoes, contidas: st.contidas, fracaoExploracao: st.escolhas ? +(st.exploracoes / st.escolhas).toFixed(3) : 0, estrategias: Object.fromEntries(estrategias.map((e) => [e, { a: B[e].a, b: B[e].b, media: +media(B[e]).toFixed(3), puxadas: B[e].puxadas }])) });
  return exporEstado({ escolher, atualizar, exportar, melhorMedia }, { B, st }, {});
}

/**
 * v5.39 · P14-B-01: aprendizado separado por obra, estilo, personagem e usuário.
 * Cada escopo tem a sua configuração (mesmo formato de configVazia). O efetivo para uma geração é a mescla em cascata
 * global ← estilo ← obra ← personagem ← usuário (o mais específico vem por último e suas correções valem primeiro).
 * `promoverAoGlobal` leva ao global só evidência de obra e estilo, nunca de usuário ou personagem: a preferência de um
 * usuário não contamina o que vale para todos. Devolve objetos novos; nada aqui guarda estado no módulo.
 */
export const ESCOPOS_APRENDIZADO = Object.freeze(['global', 'estilo', 'obra', 'personagem', 'usuario']);
export function criarAprendizadoEscopado(inicial = null) {
  const E = inicial ? structuredClone(inicial) : { global: configVazia('global'), estilo: {}, obra: {}, personagem: {}, usuario: {} };
  const pegar = (escopo, id) => { if (!ESCOPOS_APRENDIZADO.includes(escopo)) throw new Error(`escopo desconhecido: ${escopo}`); if (escopo === 'global') return E.global; if (!id) throw new Error(`escopo ${escopo} precisa de id`); return (E[escopo][id] ||= configVazia(`${escopo}:${id}`)); };
  const por = (escopo, id, cfg) => { if (escopo === 'global') E.global = cfg; else E[escopo][id] = cfg; };
  return {
    avaliar(escopo, id, avaliacoes, opts) { por(escopo, id, registrarAvaliacoes(pegar(escopo, id), avaliacoes, opts)); },
    corrigir(escopo, id, correcoes) { por(escopo, id, registrarCorrecoes(pegar(escopo, id), correcoes)); },
    preferir(escopo, id, preferencias) { const c = structuredClone(pegar(escopo, id)); c.preferencias = { ...(c.preferencias || {}), ...preferencias }; por(escopo, id, c); },
    /** a configuração efetiva para quem gera: { estilo, obra, personagem, usuario } (ids; os ausentes são pulados) */
    efetivo(ctx = {}) { let c = E.global; for (const k of ['estilo', 'obra', 'personagem', 'usuario']) if (ctx[k] && E[k][ctx[k]]) c = mesclar(c, E[k][ctx[k]]); return c; },
    /** promove uma obra ou um estilo ao global (com a regra de evidência de `promover`); usuário e personagem são recusados */
    promoverAoGlobal(escopo, id) { if (!['obra', 'estilo'].includes(escopo)) throw new Error(`o escopo ${escopo} não é promovido ao global (preferência local)`); E.global = promover(E.global, pegar(escopo, id)); },
    exportar: () => structuredClone(E),
  };
}

/**
 * v5.40 · P14-C-01: parâmetros versionados e congeláveis.
 * Cada configuração aprendida que gerou uma obra é registrada pela sua impressão (hash do conteúdo, sem a data). Uma
 * versão congelada não muda mais: devolve sempre uma cópia, e é recusado tentar gravar outro conteúdo com o mesmo nome.
 * Com a versão congelada, a obra antiga é reproduzida byte a byte, mesmo depois de o aprendizado ter evoluído.
 * A obra guarda só a impressão (`impressaoDosParametros`), não os parâmetros.
 */
const ordenado = (v) => (Array.isArray(v) ? v.map(ordenado) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, ordenado(v[k])])) : v);
export function impressaoDosParametros(cfg) {
  const { atualizadoEm, ...resto } = cfg || {}; const s = JSON.stringify(ordenado(resto)); let h1 = 0x811c9dc5, h2 = 0x9e3779b9;
  for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); h1 = Math.imul(h1 ^ c, 0x01000193) >>> 0; h2 = Math.imul(h2 ^ c, 0x85ebca6b) >>> 0; }
  return h1.toString(16).padStart(8, '0') + h2.toString(16).padStart(8, '0');
}
const congelarFundo = (o) => { if (o && typeof o === 'object' && !Object.isFrozen(o)) { Object.freeze(o); for (const v of Object.values(o)) congelarFundo(v); } return o; };
export function criarRegistroDeParametros(inicial = null) {
  const V = new Map(inicial ? Object.entries(inicial.versoes || {}) : []); const nomes = new Map(inicial ? Object.entries(inicial.nomes || {}) : []);
  return {
    registrar(cfg, { nome = null } = {}) {
      const id = impressaoDosParametros(cfg);
      if (nome && nomes.has(nome) && nomes.get(nome) !== id && V.get(nomes.get(nome))?.congelada) throw new Error(`a versão "${nome}" está congelada e tem outro conteúdo`);
      if (!V.has(id)) V.set(id, { id, cfg: structuredClone(cfg), congelada: false, registradaEm: V.size + 1 }); if (nome) nomes.set(nome, id); return id;
    },
    congelar(idOuNome) { const id = nomes.get(idOuNome) ?? idOuNome; const v = V.get(id); if (!v) throw new Error(`versão desconhecida: ${idOuNome}`); if (!v.congelada) { v.congelada = true; congelarFundo(v.cfg); } return id; },
    /** cópia dos parâmetros; a versão congelada confere a impressão antes de entregar */
    obter(idOuNome) { const id = nomes.get(idOuNome) ?? idOuNome; const v = V.get(id); if (!v) return null; const c = structuredClone(v.cfg); if (v.congelada && impressaoDosParametros(c) !== id) throw new Error(`a versão ${id} foi corrompida`); return c; },
    congelada: (idOuNome) => !!V.get(nomes.get(idOuNome) ?? idOuNome)?.congelada,
    versoes: () => [...V.values()].map((v) => ({ id: v.id, congelada: v.congelada, nomes: [...nomes].filter(([, i]) => i === v.id).map(([n]) => n) })),
    exportar: () => ({ versoes: Object.fromEntries([...V].map(([k, v]) => [k, { ...v, cfg: structuredClone(v.cfg) }])), nomes: Object.fromEntries(nomes) }),
  };
}
