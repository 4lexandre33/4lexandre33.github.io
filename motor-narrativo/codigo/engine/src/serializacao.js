/**
 * Motor narrativo — v4.3 · Serialização de grafos de estado (P02-D, BUG-030).
 *
 * codificar(raiz, { pinos, classes }) → JSON com:
 *  - referências compartilhadas e ciclos preservados ({ $r: n }, cada objeto uma vez);
 *  - Map, Set, Date, undefined, NaN, ±Infinity, -0;
 *  - instâncias de classes registradas ({ $c: nome } → protótipo restaurado);
 *  - funções nomeadas por `fabricar(nome, ...args)` ({ $f: nome, a: args }) — a função é recriada pela fábrica;
 *    função sem nome é erro, com o caminho até ela (nada é perdido em silêncio);
 *  - pinos: objetos vivos que o código guarda por referência (o elenco, os dados do universo, os contêineres internos
 *    de cada subsistema). Pino estático ({ $p: nome }) não é gravado: é o mesmo objeto do pacote. Pino mutável
 *    ({ $p: nome, v: conteúdo }) é preenchido NO LUGAR na restauração, para que quem guarda a referência continue
 *    vendo o estado restaurado.
 */
const MARCA = Symbol('fabricada');
/** Objeto de dados do motor (tabela resolvida, catálogo) gravado só pelo nome: `objeto[REF] = 'tipo:chave'`; na restauração,
 * `referencias[tipo](chave)` devolve o mesmo objeto. */
export const REF = Symbol.for('motor-narrativo.ref');
/** Cria uma função serializável: a fábrica `nome` é chamada com `args` para gerar a função (na criação e na restauração). */
export function fabricar(fabricas, nome, ...args) { const f = fabricas[nome]; if (!f) throw new Error(`fábrica de função desconhecida: ${nome}`); const fn = f(...args); fn[MARCA] = { nome, args }; return fn; }

export function codificar(raiz, { pinos = new Map(), estaticos = new Map(), classes = {} } = {}) {
  // v4.18 · BUG-031-06: duas passagens. A primeira conta quantas vezes cada objeto é alcançado; só o que é compartilhado
  // (ou pino) ganha `$id`. Lista de objetos simples com as mesmas chaves vira tabela ({ $t: chaves, $l: linhas }), sem
  // repetir o nome das chaves em cada item. O decodificador continua lendo o formato antigo.
  const vezes = new Map(); const temAcessor = (o) => Object.keys(o).some((k) => Object.getOwnPropertyDescriptor(o, k)?.get);
  // v4.19: texto repetido (8+ caracteres, 2+ vezes) vai uma vez para a tabela `$S` da raiz; no lugar fica '§' + índice em base 36
  const textos = new Map();
  const contar = (v) => {
    if (typeof v === 'string') { if (v.length >= 8) textos.set(v, (textos.get(v) || 0) + 1); return; }
    if (v === null || typeof v !== 'object' && typeof v !== 'function') return;
    if (typeof v === 'function') { const m = v[MARCA]; if (m) for (const x of m.args) contar(x); return; }
    if (estaticos.has(v) || v[REF]) return;
    const q = vezes.get(v); if (q) { vezes.set(v, q + 1); return; } vezes.set(v, 1);
    if (pinos.has(v) && Object.isFrozen(v) && !(v instanceof Map) && !(v instanceof Set)) return;
    if (v instanceof Map) { for (const [k, x] of v) { contar(k); contar(x); } } else if (v instanceof Set) { for (const x of v) contar(x); } else if (v instanceof Date) return;
    else if (Array.isArray(v)) { for (const x of v) contar(x); } else for (const k of Object.keys(v)) { if (Object.getOwnPropertyDescriptor(v, k)?.get) continue; contar(v[k]); }
  };
  contar(raiz);
  const tabS = []; const idxS = new Map(); for (const [t, q] of textos) if (q > 1) { idxS.set(t, tabS.length); tabS.push(t); }
  const simples = (x) => x && typeof x === 'object' && Object.getPrototypeOf(x) === Object.prototype && vezes.get(x) === 1 && !pinos.has(x) && !estaticos.has(x) && !x[REF];
  const chavesDados = (x) => (temAcessor(x) ? Object.keys(x).filter((k) => !Object.getOwnPropertyDescriptor(x, k).get) : Object.keys(x)); // acessor não entra (como no objeto avulso)
  // tabela: cada linha começa pelo número do esquema (a lista de chaves, na ordem original do objeto)
  const tabela = (v) => { if (v.length < 3) return null; const esq = [], porSig = new Map(); const ix = []; for (const x of v) { if (!simples(x)) return null; const ks = chavesDados(x); const sig = ks.join('\u0000'); let i = porSig.get(sig); if (i == null) { i = esq.length; esq.push(ks); porSig.set(sig, i); if (esq.length > Math.max(4, v.length / 4)) return null; } ix.push(i); } return { esq, ix }; };
  const ids = new Map(); let n = 0; const nomeClasse = new Map(Object.entries(classes).map(([k, C]) => [C.prototype, k]));
  const cod = (v, caminho) => {
    if (v === undefined) return { $u: 1 };
    if (typeof v === 'number') { if (Number.isNaN(v)) return { $n: 'NaN' }; if (!Number.isFinite(v)) return { $n: v > 0 ? 'Inf' : '-Inf' }; if (Object.is(v, -0)) return { $n: '-0' }; return v; }
    if (typeof v === 'string') { const i = idxS.get(v); if (i != null) return '§' + i.toString(36); return v[0] === '§' && tabS.length ? { $str: v } : v; }
    if (v === null || typeof v !== 'object' && typeof v !== 'function') { if (typeof v === 'bigint' || typeof v === 'symbol') throw new Error(`valor não serializável (${typeof v}) em ${caminho}`); return v; }
    if (typeof v === 'function') { const m = v[MARCA]; if (m) return { $f: m.nome, a: m.args.map((x, i) => cod(x, caminho + '.a' + i)) }; return { $k: caminho }; }
    if (estaticos.has(v)) return { $p: estaticos.get(v) };
    if (v[REF]) return { $e: v[REF] };
    if (ids.has(v)) return { $r: ids.get(v) };
    const pino = pinos.get(v);
    const id = pino || vezes.get(v) > 1 ? ++n : null; if (id) ids.set(v, id);
    if (pino && Object.isFrozen(v) && !(v instanceof Map) && !(v instanceof Set)) return { $id: id, $p: pino }; // congelado: imutável, basta a identidade
    let corpo;
    // v4.19: mapa de inteiros → inteiros (postings, contagens) em lista plana; chaves crescentes viram diferenças; com todos os valores 1, só as chaves
    const mapaInt = (m) => { if (m.size < 4) return null; let ant = -Infinity, cresc = true, uns = true; for (const [k, x] of m) { if (!Number.isSafeInteger(k) || !Number.isSafeInteger(x) || Object.is(k, -0) || Object.is(x, -0)) return null; if (k <= ant) cresc = false; ant = k; if (x !== 1) uns = false; } if (!cresc) return null; const l = []; let a0 = 0; for (const [k, x] of m) { l.push(k - a0); a0 = k; if (!uns) l.push(x); } return uns ? { $M1: l } : { $Mi: l }; };
    if (v instanceof Map && mapaInt(v)) corpo = mapaInt(v); else
    if (v instanceof Map) { const vs = [...v.values()]; const tb = tabela(vs); corpo = tb ? { $t: tb.esq, $L: [...v].map(([k, x], i) => [cod(k, caminho + '.k' + i), tb.ix[i], ...tb.esq[tb.ix[i]].map((c) => cod(x[c], caminho + '.' + String(k).slice(0, 20) + '.' + c))]) } : { $m: [...v].map(([k, x], i) => [cod(k, caminho + '.k' + i), cod(x, caminho + '.' + String(k).slice(0, 20))]) }; }
    else if (v instanceof Set) corpo = { $s: [...v].map((x, i) => cod(x, caminho + '[' + i + ']')) };
    else if (v instanceof Date) corpo = { $d: v.getTime() };
    else if (Array.isArray(v)) { const tb = tabela(v); corpo = tb ? { $t: tb.esq, $l: v.map((x, i) => [tb.ix[i], ...tb.esq[tb.ix[i]].map((k) => cod(x[k], caminho + '[' + i + '].' + k))]) } : { $a: v.map((x, i) => cod(x, caminho + '[' + i + ']')) }; }
    else {
      const proto = Object.getPrototypeOf(v); let classe = null;
      if (proto !== Object.prototype && proto !== null) { classe = nomeClasse.get(proto); if (!classe) throw new Error(`instância de classe não registrada em ${caminho}: ${proto?.constructor?.name}`); }
      const ks0 = classe || temAcessor(v) || caminho === '$' ? null : Object.keys(v); /* a raiz fica legível: dados.$o.<módulo> */ const tbO = ks0 && ks0.length >= 3 ? tabela(ks0.map((k) => v[k])) : null; // v4.22: objeto-dicionário de registros simples vira tabela
      if (tbO) corpo = { $O: tbO.esq, $K: ks0.map((k, i) => [k, tbO.ix[i], ...tbO.esq[tbO.ix[i]].map((c) => cod(v[k][c], caminho + '.' + k + '.' + c))]) };
      else { const o = {}; for (const k of Object.keys(v)) { if (Object.getOwnPropertyDescriptor(v, k)?.get) continue; o[k] = cod(v[k], caminho + '.' + k); } // acessor = visão derivada de outra fonte: não entra
        corpo = classe ? { $c: classe, o } : { $o: o }; }
    }
    return { ...(id ? { $id: id } : {}), ...(pino ? { $p: pino } : {}), ...corpo };
  };
  const r = cod(raiz, '$'); if (tabS.length && r && typeof r === 'object' && !Array.isArray(r)) r.$S = tabS; else if (tabS.length) throw new Error('tabela de textos sem raiz-objeto');
  return r;
}

export function decodificar(dado, { pinos = new Map(), estaticos = new Map(), classes = {}, fabricas = {}, referencias = {} } = {}) {
  // pinos/estaticos aqui: nome → objeto vivo
  const porId = new Map();
  // função viva ($k): mantém a função que já existe na mesma posição do estado recém-criado (o subsistema a recriou com a
  // mesma configuração); a posição antiga é seguida também dentro de objetos novos (fonte = valor anterior naquele lugar)
  const ehObj = (x) => x && typeof x === 'object';
  const preencher = (alvo, corpo, dec, fonte) => {
    if (corpo.$M1 || corpo.$Mi) { alvo.clear(); const l = corpo.$M1 || corpo.$Mi, um = !!corpo.$M1; let k = 0; for (let i = 0; i < l.length; i += um ? 1 : 2) { k += l[i]; alvo.set(k, um ? 1 : l[i + 1]); } }
    else if (corpo.$L) { const velho = fonte instanceof Map ? new Map(fonte) : new Map(); alvo.clear(); for (const l of corpo.$L) { const kk = dec(l[0]); const vo = ehObj(velho.get(kk)) ? velho.get(kk) : {}; const o = {}; corpo.$t[l[1]].forEach((c, j) => { o[c] = dec(l[j + 2], vo[c]); }); alvo.set(kk, o); } }
    else if (corpo.$m) { const velho = fonte instanceof Map ? new Map(fonte) : new Map(); alvo.clear(); for (const [k, x] of corpo.$m) { const kk = dec(k); alvo.set(kk, dec(x, velho.get(kk))); } }
    else if (corpo.$s) { alvo.clear(); for (const x of corpo.$s) alvo.add(dec(x)); }
    else if (corpo.$a) { const velho = Array.isArray(fonte) ? [...fonte] : []; alvo.length = 0; corpo.$a.forEach((x, i) => alvo.push(dec(x, velho[i]))); }
    else if (corpo.$t) { const velho = Array.isArray(fonte) ? [...fonte] : []; alvo.length = 0; corpo.$l.forEach((l, i) => { const o = {}; const vo = ehObj(velho[i]) ? velho[i] : {}; corpo.$t[l[0]].forEach((k, j) => { o[k] = dec(l[j + 1], vo[k]); }); alvo.push(o); }); }
    else if (corpo.$K) { const velho = ehObj(fonte) ? { ...fonte } : {}; for (const k of Object.keys(alvo)) delete alvo[k]; for (const l of corpo.$K) { const vo = ehObj(velho[l[0]]) ? velho[l[0]] : {}; const x = {}; corpo.$O[l[1]].forEach((c, j) => { x[c] = dec(l[j + 2], vo[c]); }); alvo[l[0]] = x; } }
    else { const o = corpo.$o || corpo.o; const velho = ehObj(fonte) ? { ...fonte } : {}; const acessor = (k) => !!Object.getOwnPropertyDescriptor(alvo, k)?.get; for (const k of Object.keys(alvo)) if (!(k in o) && !acessor(k)) delete alvo[k]; for (const [k, x] of Object.entries(o)) if (!acessor(k)) alvo[k] = dec(x, velho[k]); }
  };
  // v4.70 · P02-G-02: strings curtas restauradas viram as mesmas strings internas que o motor usa como chave. Vindas do
  // JSON, elas eram cópias que o V8 transforma em referências indiretas ao serem usadas como chave; comparar e procurar
  // com elas (includes, Map) ficava várias vezes mais lento, e a sessão retomada de uma obra longa ia ao dobro do tempo.
  const internar = (x) => (x.length <= 64 ? Object.keys({ [x]: 0 })[0] : x);
  const tabS0 = dado && typeof dado === 'object' ? dado.$S : null; const tabS = tabS0 ? tabS0.map((x) => (typeof x === 'string' ? internar(x) : x)) : null;
  const dec = (v, atual) => {
    if (typeof v === 'string') return tabS && v[0] === '§' ? tabS[parseInt(v.slice(1), 36)] : internar(v);
    if (v === null || typeof v !== 'object') return v;
    if (v.$str != null) return v.$str;
    if (v.$k) { if (typeof atual !== 'function') throw new Error(`função viva sem correspondente na restauração: ${v.$k}`); return atual; }
    if (v.$u) return undefined;
    if (v.$e) { const i = v.$e.indexOf(':'); const f = referencias[v.$e.slice(0, i)]; if (!f) throw new Error(`referência de dados sem resolvedor: ${v.$e}`); const o = f(v.$e.slice(i + 1)); if (!o) throw new Error(`referência de dados não encontrada: ${v.$e}`); return o; }
    if (v.$n) return { NaN: NaN, Inf: Infinity, '-Inf': -Infinity, '-0': -0 }[v.$n];
    if (v.$f) { const f = fabricas[v.$f]; if (!f) throw new Error(`fábrica de função desconhecida na restauração: ${v.$f}`); const args = v.a.map(dec); const fn = f(...args); fn[MARCA] = { nome: v.$f, args }; return fn; }
    if (v.$r) { if (!porId.has(v.$r)) throw new Error(`referência adiante não suportada: ${v.$r}`); return porId.get(v.$r); }
    if (v.$p && v.$id == null) { if (!estaticos.has(v.$p)) throw new Error(`pino estático ausente na restauração: ${v.$p}`); return estaticos.get(v.$p); }
    let alvo;
    if (v.$p) { alvo = pinos.get(v.$p); if (!alvo) throw new Error(`pino ausente na restauração: ${v.$p}`); }
    else if (v.$m || v.$L || v.$M1 || v.$Mi) alvo = new Map(); else if (v.$s) alvo = new Set(); else if (v.$d != null) alvo = new Date(v.$d); else if (v.$a || v.$t) alvo = [];
    else if (v.$c) { const C = classes[v.$c]; if (!C) throw new Error(`classe não registrada: ${v.$c}`); alvo = Object.create(C.prototype); }
    else alvo = {};
    if (v.$id != null) porId.set(v.$id, alvo);
    if (v.$p && !v.$m && !v.$L && !v.$M1 && !v.$Mi && !v.$s && !v.$a && !v.$t && !v.$o && !v.$K && !v.$c) return alvo; // pino congelado: só identidade
    if (v.$d == null) preencher(alvo, v, dec, v.$p ? alvo : atual);
    return alvo;
  };
  return dec(dado);
}

/** Expõe o estado interno de um subsistema (fechamento) para o checkpoint: contêineres por referência (pinos, preenchidos
 * no lugar) e escalares por leitura/escrita. Não enumerável: não aparece em exportações nem em JSON. */
export function exporEstado(alvo, pinos, escalares = {}) {
  Object.defineProperty(alvo, '_estado', { enumerable: false, value: () => ({ pinos,
    ler: () => Object.fromEntries(Object.entries(escalares).map(([k, [g]]) => [k, g()])),
    escrever: (v) => { for (const [k, [, s]] of Object.entries(escalares)) if (k in v) s(v[k]); } }) });
  return alvo;
}
/** Escalar de gerador aleatório: [ler, escrever] do estado interno. */
export const escalarRng = (r) => [() => r.estadoRng, (x) => { r.estadoRng = x; }];

/** Percorre um objeto estático (dados do universo) e registra cada objeto/array por caminho, para virar pino estático. */
export function registrarEstaticos(raiz, prefixo, mapa = new Map()) {
  const visto = new Set();
  const andar = (v, c) => { if (!v || typeof v !== 'object' || visto.has(v)) return; visto.add(v); if (!mapa.has(v)) mapa.set(v, c); if (Array.isArray(v)) v.forEach((x, i) => andar(x, c + '[' + i + ']')); else if (Object.getPrototypeOf(v) === Object.prototype) for (const k of Object.keys(v)) andar(v[k], c + '.' + k); };
  andar(raiz, prefixo); return mapa;
}

const fnv = (t) => { let h = 0x811c9dc5; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, '0'); };
/** Mapa de identidade de tudo o que existe na criação: cada objeto alcançável pelos contêineres dos subsistemas ganha um
 * caminho estável (a mesma configuração constrói o mesmo grafo). No checkpoint, esses objetos são gravados como pinos;
 * na retomada, o motor é construído de novo e cada um é preenchido no lugar — quem guardou a referência na criação
 * (fechamentos, índices, listas de outro subsistema) continua vendo o mesmo objeto, agora com o estado restaurado. */
export function mapaDeIdentidade(raizes, pular = null) {
  const porObj = new Map();
  const fila = Object.entries(raizes).map(([k, v]) => [v, k]);
  while (fila.length) {
    const [v, c] = fila.shift();
    if (!v || typeof v !== 'object' || porObj.has(v) || v[REF] || pular?.has(v)) continue;
    porObj.set(v, c);
    if (v instanceof Map) { let i = 0; for (const [k, x] of v) { fila.push([k, `${c}<k${i}>`]); fila.push([x, `${c}<${typeof k === 'object' ? '#' + i : String(k).slice(0, 40)}>`]); i++; } }
    else if (v instanceof Set) { let i = 0; for (const x of v) fila.push([x, `${c}{${i++}}`]); }
    else if (Array.isArray(v)) v.forEach((x, i) => fila.push([x, `${c}[${i}]`]));
    else if (!(v instanceof Date) && !(v instanceof RegExp) && !ArrayBuffer.isView(v)) for (const k of Object.keys(v)) { if (Object.getOwnPropertyDescriptor(v, k)?.get) continue; fila.push([v[k], `${c}.${k}`]); }
  }
  return porObj;
}
export const FORMATO_CHECKPOINT = 'motor-narrativo/checkpoint';
/** v4.27 · P02-D-03: o hash cobre formato, versão, meta e dados — mudar um byte em qualquer parte é detectado. */
const hashDoCheckpoint = (formato, versao, meta, dados) => fnv(JSON.stringify([formato, versao, meta ?? null, dados]));
/**
 * v4.27 · P02-D-02/03: confere um checkpoint sem tocar em estado nenhum. Nunca lança.
 * → { ok: true } | { ok: false, motivo: 'formato'|'versao'|'corrompido', erro, versao? }
 */
export function verificarCheckpoint(ck, versao) {
  if (!ck || typeof ck !== 'object' || ck.formato !== FORMATO_CHECKPOINT) return { ok: false, motivo: 'formato', erro: 'checkpoint inválido: formato desconhecido' };
  if (ck.versao !== versao) return { ok: false, motivo: 'versao', versao: ck.versao, erro: `checkpoint de outra versão do motor (${ck.versao}; este é ${versao})` };
  let h; try { h = hashDoCheckpoint(ck.formato, ck.versao, ck.meta, ck.dados); } catch { h = null; }
  if (typeof ck.hash !== 'string' || h !== ck.hash) return { ok: false, motivo: 'corrompido', erro: 'checkpoint corrompido (hash não confere)' };
  if (!ck.dados || typeof ck.dados !== 'object' || !ck.meta || typeof ck.meta !== 'object') return { ok: false, motivo: 'corrompido', erro: 'checkpoint corrompido (sem dados ou meta)' };
  return { ok: true };
}
/**
 * v4.27 · P02-D-03: lê um checkpoint guardado como texto (arquivo, OPFS). Texto que não é JSON, ou JSON que não confere,
 * vira recusa com motivo — nunca uma exceção solta. → { ok, ck?, motivo?, erro? }
 */
export function lerCheckpoint(texto, versao) {
  let ck; try { ck = typeof texto === 'string' ? JSON.parse(texto) : texto; } catch { return { ok: false, motivo: 'corrompido', erro: 'checkpoint corrompido (não é JSON válido)' }; }
  const v = verificarCheckpoint(ck, versao); return v.ok ? { ok: true, ck } : v;
}
/**
 * Checkpoint completo de um conjunto de subsistemas que expõem `_estado()` (P02-D, BUG-030).
 * criarCheckpointer({ sistemas, classes, versao }) deve ser chamado logo depois de construir tudo (antes de rodar);
 * exportar(meta) → { formato, versao, meta, hash, dados } (JSON puro); restaurar(ck) preenche o estado no lugar.
 * v4.27 · P02-D-02: restaurar é tudo-ou-nada — confere, decodifica e checa todos os subsistemas antes de escrever; se uma
 * escrita falha no meio, o estado anterior de todos os subsistemas é reposto antes de o erro subir.
 */
export function criarCheckpointer({ sistemas, classes = {}, versao = '', referencias = {}, fabricas = {}, estaticos = {} }) {
  const est = Object.fromEntries(Object.entries(sistemas).map(([k, s]) => { const e = s?._estado?.(); if (!e) throw new Error(`subsistema sem _estado(): ${k}`); return [k, e]; }));
  const raizes = {}; for (const [k, e] of Object.entries(est)) for (const [p, o] of Object.entries(e.pinos)) raizes[`${k}.${p}`] = o;
  const fixos = mapaDeIdentidade(Object.fromEntries(Object.entries(estaticos).map(([k, ns]) => [k, Object.fromEntries(Object.keys(ns).map((x) => [x, ns[x]]))])));
  const identidade = mapaDeIdentidade(raizes, fixos);
  const porNome = () => new Map([...identidade].map(([o, n]) => [n, o])); const fixosPorNome = () => new Map([...fixos].map(([o, n]) => [n, o]));
  const codificarTudo = () => JSON.stringify(codificar(Object.fromEntries(Object.entries(est).map(([k, e]) => [k, { p: e.pinos, e: e.ler() }])), { pinos: identidade, estaticos: fixos, classes }));
  const decodificarTudo = (dados) => decodificar(dados, { pinos: porNome(), estaticos: fixosPorNome(), classes, referencias, fabricas });
  return {
    tamanhoIdentidade: identidade.size, tamanhoFixos: fixos.size,
    exportar(meta = {}) {
      const json = codificarTudo(); const dados = JSON.parse(json); const m = JSON.parse(JSON.stringify(meta));
      return { formato: FORMATO_CHECKPOINT, versao, meta: m, hash: hashDoCheckpoint(FORMATO_CHECKPOINT, versao, m, dados), dados };
    },
    verificar: (ck) => verificarCheckpoint(ck, versao),
    restaurar(ck) {
      const v = verificarCheckpoint(ck, versao); if (!v.ok) { const e = new Error(v.erro); e.motivo = v.motivo; throw e; }
      // a decodificação já preenche os pinos no lugar: o estado atual é guardado antes, para desfazer se algo falhar no meio
      const antes = codificarTudo();
      try {
        const raiz = decodificarTudo(structuredClone(ck.dados));
        const falta = Object.keys(est).filter((k) => !raiz?.[k]); if (falta.length) { const e = new Error(`checkpoint sem o subsistema ${falta.join(', ')}`); e.motivo = 'corrompido'; throw e; }
        for (const [k, e] of Object.entries(est)) e.escrever(raiz[k].e); }
      catch (erro) { // o erro que sobe é o da restauração; se repor o estado anterior também falhar (ex.: o arquivo frio já foi cortado), isso vai junto na mensagem
        try { const volta = decodificarTudo(JSON.parse(antes)); for (const [k, e] of Object.entries(est)) e.escrever(volta[k].e); } catch (e2) { erro.message += ` (o estado anterior não pôde ser reposto: ${e2.message})`; erro.naoReposto = true; }
        erro.motivo ??= 'corrompido'; throw erro; }
      return ck.meta;
    },
  };
}
