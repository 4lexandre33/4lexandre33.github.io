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
export function criarFrio(base = baseMemoria()) {
  const indice = new Map(); // `${col}\u0000${chave}` → [posição, tamanho]
  const st = { gravados: 0, lidos: 0, perdido: 0 };
  const k = (c, ch) => c + '\u0000' + ch;
  // v4.10 · P02-B-01: impressão digital do conteúdo (FNV-1a incremental) — a retomada confere que o arquivo é o mesmo
  const somar = (h, b) => { for (let i = 0; i < b.length; i++) { h ^= b[i]; h = Math.imul(h, 16777619) >>> 0; } return h; };
  const hashAte = (t) => { let h = 2166136261, p = 0; while (p < t) { const n = Math.min(1 << 20, t - p); h = somar(h, base.ler(p, n)); p += n; } return h; };
  let digital = base.tamanho() ? hashAte(base.tamanho()) : 2166136261;
  return {
    base,
    gravar(c, ch, v) { const b = cod.encode(JSON.stringify(v)); const p = base.anexar(b); digital = somar(digital, b); const kk = k(c, ch); const velho = indice.get(kk); if (velho) st.perdido += velho[1]; indice.set(kk, [p, b.length]); st.gravados++; },
    ler(c, ch) { const x = indice.get(k(c, ch)); if (!x) return undefined; st.lidos++; return JSON.parse(dec.decode(base.ler(x[0], x[1]))); },
    tem: (c, ch) => indice.has(k(c, ch)),
    apagar(c, ch) { const kk = k(c, ch); const x = indice.get(kk); if (x) { st.perdido += x[1]; indice.delete(kk); } },
    estatisticas: () => ({ tipo: base.tipo, registros: indice.size, bytes: base.tamanho(), ...st }),
    /** Para o checkpoint: o índice e o tamanho do arquivo naquele instante. */
    _estado: () => ({ pinos: { indice, st }, ler: () => ({ tamanho: base.tamanho(), digital, ...(base.exportarTexto ? { texto: base.exportarTexto() } : {}) }), escrever: (e) => { if (e.texto != null && base.importarTexto) base.importarTexto(e.texto); else { base.cortar(e.tamanho); if (e.digital != null && hashAte(e.tamanho) !== e.digital) throw new Error('frio: o arquivo não é o mesmo do checkpoint (o conteúdo mudou)'); } digital = e.digital ?? hashAte(base.tamanho()); } }),
  };
}
