/**
 * Motor narrativo — v4.6 · Armazenamento frio síncrono (BUG-031).
 *
 * O que a geração ainda pode precisar, mas raramente, sai da RAM para um arquivo de registros só de acréscimo; na memória
 * fica só o índice (chave → posição e tamanho). A leitura é síncrona — a geração não espera — e o arquivo só cresce, então
 * um checkpoint guarda o índice e o tamanho: a retomada corta o arquivo naquele tamanho e tudo volta a bater.
 *
 * Bases (todas com a mesma interface: tamanho(), anexar(bytes) → posição, ler(posição, tamanho) → bytes, cortar(tamanho)):
 *  - baseMemoria(): para testes e para quem não tem arquivo (não economiza RAM, mas o comportamento é o mesmo);
 *  - await baseArquivo(caminho): Node, com leitura e escrita síncronas num descritor aberto;
 *  - baseOPFS(handle): navegador, dentro de um Worker, com um FileSystemSyncAccessHandle (OPFS).
 */
const cod = new TextEncoder(); const dec = new TextDecoder();

export function baseMemoria() {
  let buf = new Uint8Array(1 << 16); let n = 0;
  return {
    tipo: 'memoria', tamanho: () => n,
    anexar(b) { if (n + b.length > buf.length) { const novo = new Uint8Array(Math.max(buf.length * 2, n + b.length)); novo.set(buf.subarray(0, n)); buf = novo; } buf.set(b, n); const p = n; n += b.length; return p; },
    ler: (p, t) => buf.slice(p, p + t),
    cortar(t) { if (t > n) throw new Error(`frio: o arquivo tem ${n} bytes, o checkpoint espera ${t}`); n = t; },
    // sem arquivo, o conteúdo vai junto no checkpoint (registros JSON em UTF-8 concatenados viram texto)
    exportarTexto: () => dec.decode(buf.subarray(0, n)),
    importarTexto(t) { const b = cod.encode(t); buf = new Uint8Array(Math.max(1 << 16, b.length)); buf.set(b); n = b.length; },
  };
}

/** Node: arquivo com descritor aberto; leitura e escrita síncronas. */
export async function baseArquivo(caminho) {
  const fs = await import(['node', 'fs'].join(':')); const path = await import(['node', 'path'].join(':'));
  fs.mkdirSync(path.dirname(caminho), { recursive: true });
  const fd = fs.openSync(caminho, fs.existsSync(caminho) ? 'r+' : 'w+'); let n = fs.fstatSync(fd).size;
  return {
    tipo: 'arquivo', caminho, tamanho: () => n,
    anexar(b) { const p = n; fs.writeSync(fd, b, 0, b.length, p); n += b.length; return p; },
    ler(p, t) { const b = Buffer.alloc(t); fs.readSync(fd, b, 0, t, p); return new Uint8Array(b.buffer, b.byteOffset, t); },
    cortar(t) { if (t > n) throw new Error(`frio: o arquivo tem ${n} bytes, o checkpoint espera ${t}`); fs.ftruncateSync(fd, t); n = t; },
    fechar() { fs.closeSync(fd); },
  };
}

/** Navegador (Worker): FileSystemSyncAccessHandle do OPFS — read/write/truncate síncronos. */
export function baseOPFS(handle) {
  let n = handle.getSize();
  return {
    tipo: 'opfs', tamanho: () => n,
    anexar(b) { const p = n; handle.write(b, { at: p }); n += b.length; return p; },
    ler(p, t) { const b = new Uint8Array(t); handle.read(b, { at: p }); return b; },
    cortar(t) { if (t > n) throw new Error(`frio: o arquivo tem ${n} bytes, o checkpoint espera ${t}`); handle.truncate(t); n = t; },
    fechar() { handle.flush(); handle.close(); },
  };
}

/**
 * criarFrio(base): gravar(col, chave, valor) · ler(col, chave) · tem(col, chave) · apagar(col, chave) · estatisticas().
 * Valores são JSON. Regravar a mesma chave acrescenta um registro novo (o antigo vira espaço perdido, contado em `perdido`).
 */
export function criarFrio(base = baseMemoria(), { paginaIndice = 1024 } = {}) {
  // v4.18 · BUG-031-06: o índice é paginado. As entradas recentes ficam num mapa quente; quando ele passa de `paginaIndice`,
  // vira um segmento gravado no próprio arquivo e, na memória, fica só o descritor do segmento com um filtro de Bloom
  // (8 bits por chave). A busca vai do quente aos segmentos mais novos; o mais novo vence (regravar) e `null` marca apagado.
  const indice = new Map(); // quente: `${col}\u0000${chave}` → [posição, tamanho] | null (apagado)
  const segs = []; // { p, t, n, m, b } — posição e tamanho do segmento no arquivo, nº de chaves, bits do filtro, filtro em base64
  const st = { gravados: 0, lidos: 0, perdido: 0, registros: 0 };
  const cacheSeg = new Map(), cacheBloom = new Map(); // só desempenho (não é estado): segmento lido e filtro decodificado
  const k = (c, ch) => c + '\u0000' + ch;
  // v4.10 · P02-B-01: impressão digital do conteúdo (FNV-1a incremental) — a retomada confere que o arquivo é o mesmo
  const somar = (h, b) => { for (let i = 0; i < b.length; i++) { h ^= b[i]; h = Math.imul(h, 16777619) >>> 0; } return h; };
  const hashAte = (t) => { let h = 2166136261, p = 0; while (p < t) { const n = Math.min(1 << 20, t - p); h = somar(h, base.ler(p, n)); p += n; } return h; };
  let digital = base.tamanho() ? hashAte(base.tamanho()) : 2166136261;
  const hs = (x) => { let a = 0x811c9dc5, b = 0x9747b28c; for (let i = 0; i < x.length; i++) { const c = x.charCodeAt(i); a = Math.imul(a ^ c, 16777619) >>> 0; b = Math.imul(b ^ c, 0x5bd1e995) >>> 0; b ^= b >>> 15; } return [a, b | 1]; };
  const B64 = typeof btoa === 'function' ? { de: (u) => { let s = ''; for (let i = 0; i < u.length; i++) s += String.fromCharCode(u[i]); return btoa(s); }, para: (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0)) } : null;
  const bloomDe = (i) => { let b = cacheBloom.get(i); if (!b) { if (cacheBloom.size >= 64) cacheBloom.delete(cacheBloom.keys().next().value); cacheBloom.set(i, (b = B64.para(segs[i].b))); } return b; }; // v4.68 · P02-G-01: cache limitado (crescia um filtro por segmento, para sempre)
  const talvez = (i, kk) => { const s = segs[i], b = bloomDe(i); const [a, d] = hs(kk); for (let j = 0; j < (s.h || 3); j++) { const x = (a + j * d) >>> 0; const bit = x % s.m; if (!(b[bit >> 3] & (1 << (bit & 7)))) return false; } return true; };
  // v4.35 · P16-F: o segmento é gravado em páginas ordenadas por chave (SSTable); na memória fica a primeira chave de cada
  // página. A busca abre só a página onde a chave estaria (não o segmento inteiro). Segmento antigo (sem páginas) = 1 página.
  const paginasDe = (s) => s.pags || [[null, s.p, s.t]];
  const pagina = (pg) => { const ch = pg[1] + ':' + pg[2]; let m = cacheSeg.get(ch); if (!m) { m = new Map(JSON.parse(dec.decode(base.ler(pg[1], pg[2])))); if (cacheSeg.size >= 32) cacheSeg.delete(cacheSeg.keys().next().value); cacheSeg.set(ch, m); } return m; };
  const paginaDaChave = (s, kk) => { const P = paginasDe(s); if (P.length === 1) return P[0]; let lo = 0, hi = P.length - 1; while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (P[mid][0] <= kk) lo = mid; else hi = mid - 1; } return P[lo]; };
  const segmento = (i) => { const m = new Map(); for (const pg of paginasDe(segs[i])) for (const [kk, v] of pagina(pg)) m.set(kk, v); return m; };
  const achar = (kk) => { if (indice.has(kk)) return indice.get(kk); for (let i = segs.length - 1; i >= 0; i--) if (talvez(i, kk)) { const m = pagina(paginaDaChave(segs[i], kk)); if (m.has(kk)) return m.get(kk); } return null; };
  // v4.35 · P16-F: segmento com filtro de 10 bits e 5 funções por chave (falso positivo ≈ 1%, antes ≈ 3%) e compactação
  // em níveis: 4 segmentos do mesmo nível viram 1 do nível de cima (o mais novo vence). O número de segmentos fica
  // logarítmico, e a busca de uma chave nova não passa mais por centenas de filtros nem abre segmentos à toa.
  const TAM_PAGINA = 512;
  const gravarSegmento = (ents, nivel) => {
    ents.sort((x, y) => (x[0] < y[0] ? -1 : x[0] > y[0] ? 1 : 0)); const pags = [];
    for (let i = 0; i < ents.length; i += TAM_PAGINA) { const fatia = ents.slice(i, i + TAM_PAGINA); const b = cod.encode(JSON.stringify(fatia)); const p = base.anexar(b); digital = somar(digital, b); pags.push([fatia[0][0], p, b.length]); }
    const m = Math.max(64, ents.length * 10); const bits = new Uint8Array(Math.ceil(m / 8));
    for (const [kk] of ents) { const [a, d] = hs(kk); for (let j = 0; j < 5; j++) { const bit = ((a + j * d) >>> 0) % m; bits[bit >> 3] |= 1 << (bit & 7); } }
    return { pags, n: ents.length, m, b: B64.de(bits), h: 5, nv: nivel };
  };
  const compactar = () => {
    for (;;) {
      const L = segs.length; if (L < 4) return; const nv = segs[L - 1].nv ?? 0;
      if (!segs.slice(L - 4).every((x) => (x.nv ?? 0) === nv)) return;
      const junto = new Map(); for (let i = L - 4; i < L; i++) for (const [kk, v] of segmento(i)) junto.set(kk, v); // do mais velho ao mais novo: o novo vence
      const novo = gravarSegmento([...junto], nv + 1); segs.splice(L - 4, 4, novo); cacheBloom.clear(); // as páginas são endereçadas pela posição no arquivo: o cache delas continua valendo
    }
  };
  const paginar = () => {
    if (!B64 || indice.size < paginaIndice) return;
    segs.push(gravarSegmento([...indice], 0)); indice.clear(); compactar();
  };
  return {
    base,
    gravar(c, ch, v) { const b = cod.encode(JSON.stringify(v)); const p = base.anexar(b); digital = somar(digital, b); const kk = k(c, ch); const velho = achar(kk); if (velho) st.perdido += velho[1]; else st.registros++; indice.set(kk, [p, b.length]); st.gravados++; paginar(); },
    ler(c, ch) { const x = achar(k(c, ch)); if (!x) return undefined; st.lidos++; return JSON.parse(dec.decode(base.ler(x[0], x[1]))); },
    tem: (c, ch) => !!achar(k(c, ch)),
    apagar(c, ch) { const kk = k(c, ch); const x = achar(kk); if (!x) return; st.perdido += x[1]; st.registros--; if (segs.length) { indice.set(kk, null); paginar(); } else indice.delete(kk); },
    estatisticas: () => ({ tipo: base.tipo, registros: st.registros, bytes: base.tamanho(), segmentosDoIndice: segs.length, gravados: st.gravados, lidos: st.lidos, perdido: st.perdido }),
    /** Para o checkpoint: o índice (quente + descritores dos segmentos) e o tamanho do arquivo naquele instante. */
    _estado: () => ({ pinos: { indice, segs, st }, ler: () => ({ tamanho: base.tamanho(), digital, ...(base.exportarTexto ? { texto: base.exportarTexto() } : {}) }), escrever: (e) => { cacheSeg.clear(); cacheBloom.clear(); if (e.texto != null && base.importarTexto) base.importarTexto(e.texto); else { base.cortar(e.tamanho); if (e.digital != null && hashAte(e.tamanho) !== e.digital) throw new Error('frio: o arquivo não é o mesmo do checkpoint (o conteúdo mudou)'); } digital = e.digital ?? hashAte(base.tamanho()); if (st.registros == null || (!segs.length && st.registros !== indice.size)) st.registros = [...indice.values()].filter(Boolean).length; } }),
  };
}
