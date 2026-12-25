/**
 * Motor narrativo — v4.2 · Armazenamento hierárquico (P02-A/P02-B, seção 24).
 *
 * Uma interface só, independente do ambiente, com coleções (capítulos, eventos, checkpoints, índices…):
 *   get(colecao, chave) · put(colecao, chave, valor) · del(colecao, chave) · listar(colecao, { de, ate, prefixo })
 *   lote(ops) — várias escritas atômicas (todas ou nenhuma) · estatisticas() · fechar()
 * Todos os métodos devolvem Promise (IndexedDB é assíncrono); o adaptador de memória responde na hora.
 *
 * Adaptadores: memória (testes e cache), arquivos (Node: um arquivo por chave, escrita atômica por arquivo temporário +
 * rename, lote com diário de recuperação), IndexedDB (navegador, transação única por lote, tratamento de cota).
 * criarCacheLRU embrulha qualquer adaptador com um cache de leitura limitado (camada de cache de trabalho).
 */
const validarNome = (x, o) => { if (typeof x !== 'string' || !/^[\w.:@-]{1,200}$/.test(x)) throw new Error(`${o} inválido: ${JSON.stringify(x)} (letras, números, _ . : @ -)`); };
export class SemEspaco extends Error { constructor(det) { super('sem espaço de armazenamento (cota do navegador ou disco cheio): ' + det); this.codigo = 'SEM_ESPACO'; } }

/** Adaptador em memória. */
export function armazenamentoMemoria() {
  const C = new Map(); let escritas = 0, leituras = 0;
  const col = (c) => C.get(c) || C.set(c, new Map()).get(c);
  const clone = (v) => (v === undefined ? undefined : structuredClone(v));
  return {
    tipo: 'memoria',
    async get(c, k) { validarNome(c, 'coleção'); leituras++; return clone(col(c).get(String(k))); },
    async put(c, k, v) { validarNome(c, 'coleção'); escritas++; col(c).set(String(k), clone(v)); },
    async del(c, k) { col(c).delete(String(k)); },
    async listar(c, { de = null, ate = null, prefixo = null } = {}) { return [...col(c).keys()].filter((k) => (!prefixo || k.startsWith(prefixo)) && (de == null || k >= de) && (ate == null || k <= ate)).sort(); },
    async lote(ops) { const bak = ops.map((o) => [o.colecao, String(o.chave), col(o.colecao).get(String(o.chave))]); try { for (const o of ops) { validarNome(o.colecao, 'coleção'); if (o.tipo === 'del') col(o.colecao).delete(String(o.chave)); else col(o.colecao).set(String(o.chave), clone(o.valor)); escritas++; } } catch (e) { for (const [c, k, v] of bak) v === undefined ? col(c).delete(k) : col(c).set(k, v); throw e; } },
    async estatisticas() { let n = 0; for (const m of C.values()) n += m.size; return { tipo: 'memoria', colecoes: C.size, registros: n, escritas, leituras }; },
    async fechar() {},
  };
}

/** Adaptador de arquivos (Node). Chave → arquivo JSON; escrita atômica (tmp + rename); lote com diário. */
export async function armazenamentoArquivos(dir) {
  const modNode = (m) => import(['node', m].join(':')); // nome montado: o pacote do navegador não tenta embutir módulos do Node
  const fs = await modNode('fs/promises'); const path = await modNode('path');
  await fs.mkdir(dir, { recursive: true });
  const nomeArq = (c, k) => path.join(dir, c, encodeURIComponent(String(k)) + '.json');
  const escreverAtomico = async (arq, txt) => { await fs.mkdir(path.dirname(arq), { recursive: true }); const tmp = arq + '.tmp-' + process.pid + '-' + Math.random().toString(36).slice(2); try { await fs.writeFile(tmp, txt); await fs.rename(tmp, arq); } catch (e) { await fs.rm(tmp, { force: true }); if (e.code === 'ENOSPC') throw new SemEspaco(e.message); throw e; } };
  // recuperação: um lote interrompido deixa um diário; ao abrir, o diário é reaplicado (as escritas são idempotentes)
  const diario = path.join(dir, '_diario.json');
  try { const ops = JSON.parse(await fs.readFile(diario, 'utf8')); for (const o of ops) { if (o.tipo === 'del') await fs.rm(nomeArq(o.colecao, o.chave), { force: true }); else await escreverAtomico(nomeArq(o.colecao, o.chave), JSON.stringify(o.valor)); } await fs.rm(diario, { force: true }); } catch (e) { if (e.code !== 'ENOENT') throw e; }
  return {
    tipo: 'arquivos', dir,
    async get(c, k) { validarNome(c, 'coleção'); try { return JSON.parse(await fs.readFile(nomeArq(c, k), 'utf8')); } catch (e) { if (e.code === 'ENOENT') return undefined; throw e; } },
    async put(c, k, v) { validarNome(c, 'coleção'); await escreverAtomico(nomeArq(c, k), JSON.stringify(v)); },
    async del(c, k) { await fs.rm(nomeArq(c, k), { force: true }); },
    async listar(c, { de = null, ate = null, prefixo = null } = {}) { let fs0; try { fs0 = await fs.readdir(path.join(dir, c)); } catch { return []; } return fs0.filter((f) => f.endsWith('.json')).map((f) => decodeURIComponent(f.slice(0, -5))).filter((k) => (!prefixo || k.startsWith(prefixo)) && (de == null || k >= de) && (ate == null || k <= ate)).sort(); },
    async lote(ops) { for (const o of ops) validarNome(o.colecao, 'coleção'); await escreverAtomico(diario, JSON.stringify(ops)); for (const o of ops) { if (o.tipo === 'del') await fs.rm(nomeArq(o.colecao, o.chave), { force: true }); else await escreverAtomico(nomeArq(o.colecao, o.chave), JSON.stringify(o.valor)); } await fs.rm(diario, { force: true }); },
    async estatisticas() { let n = 0, bytes = 0; for (const c of await fs.readdir(dir).catch(() => [])) { if (c.startsWith('_')) continue; for (const f of await fs.readdir(path.join(dir, c)).catch(() => [])) { n++; bytes += (await fs.stat(path.join(dir, c, f))).size; } } return { tipo: 'arquivos', registros: n, bytes }; },
    async fechar() {},
  };
}

/** Adaptador IndexedDB (navegador). Uma object store por coleção, criada sob demanda (nova versão do banco). */
export function armazenamentoIndexedDB(nomeBanco = 'motor-narrativo', idb = globalThis.indexedDB) {
  if (!idb) throw new Error('IndexedDB indisponível neste ambiente');
  let db = null, versao = 0; const stores = new Set();
  const abrir = (garantir = null) => new Promise((ok, erro) => {
    const rq = garantir ? idb.open(nomeBanco, versao + 1) : idb.open(nomeBanco);
    rq.onupgradeneeded = () => { const d = rq.result; for (const c of garantir || []) if (!d.objectStoreNames.contains(c)) d.createObjectStore(c); };
    rq.onsuccess = () => { db = rq.result; versao = db.version; for (const s of db.objectStoreNames) stores.add(s); db.onversionchange = () => db.close(); ok(db); };
    rq.onerror = () => erro(rq.error);
  });
  const garantir = async (cs) => { if (!db) await abrir(); const falta = cs.filter((c) => !stores.has(c)); if (falta.length) { db.close(); await abrir(falta); } };
  // v4.4 · abrir e criar coleções em fila: escritas simultâneas em coleções novas pediam várias atualizações de versão ao
  // mesmo tempo e uma ficava bloqueada para sempre (a obra com janela de memória grava em várias coleções de uma vez)
  let fila = Promise.resolve();
  const emFila = (f) => { const p = fila.then(f); fila = p.catch(() => {}); return p; };
  const req = (r) => new Promise((ok, erro) => { r.onsuccess = () => ok(r.result); r.onerror = () => erro(r.error?.name === 'QuotaExceededError' ? new SemEspaco(r.error.message) : r.error); });
  const tx = (cs, modo) => emFila(async () => { await garantir(cs); return db.transaction(cs, modo); });
  const pedirPersistencia = async () => { try { return !!(await navigator.storage?.persist?.()); } catch { return false; } };
  return {
    tipo: 'indexeddb', pedirPersistencia,
    async get(c, k) { validarNome(c, 'coleção'); return req((await tx([c], 'readonly')).objectStore(c).get(String(k))); },
    async put(c, k, v) { validarNome(c, 'coleção'); return req((await tx([c], 'readwrite')).objectStore(c).put(v, String(k))); },
    async del(c, k) { return req((await tx([c], 'readwrite')).objectStore(c).delete(String(k))); },
    async listar(c, { de = null, ate = null, prefixo = null } = {}) { const ks = (await req((await tx([c], 'readonly')).objectStore(c).getAllKeys())).map(String); return ks.filter((k) => (!prefixo || k.startsWith(prefixo)) && (de == null || k >= de) && (ate == null || k <= ate)).sort(); },
    async lote(ops) { const cs = [...new Set(ops.map((o) => o.colecao))]; cs.forEach((c) => validarNome(c, 'coleção')); const t = await tx(cs, 'readwrite'); for (const o of ops) o.tipo === 'del' ? t.objectStore(o.colecao).delete(String(o.chave)) : t.objectStore(o.colecao).put(o.valor, String(o.chave)); return new Promise((ok, erro) => { t.oncomplete = () => ok(); t.onerror = () => erro(t.error?.name === 'QuotaExceededError' ? new SemEspaco(t.error.message) : t.error); t.onabort = () => erro(t.error || new Error('lote abortado')); }); },
    async estatisticas() { let quota = null; try { quota = await navigator.storage?.estimate?.(); } catch {} return { tipo: 'indexeddb', colecoes: stores.size, usado: quota?.usage ?? null, cota: quota?.quota ?? null }; },
    async fechar() { db?.close(); },
  };
}

/** Cache LRU de leitura sobre um adaptador (escritas passam direto e atualizam o cache). */
export function criarCacheLRU(base, max = 64) {
  const m = new Map(); let acertos = 0, falhas = 0;
  const chave = (c, k) => c + '\u0000' + k;
  const guardar = (ck, v) => { m.delete(ck); m.set(ck, v); while (m.size > max) m.delete(m.keys().next().value); };
  return {
    ...base, tipo: base.tipo + '+lru',
    async get(c, k) { const ck = chave(c, k); if (m.has(ck)) { acertos++; const v = m.get(ck); guardar(ck, v); return structuredClone(v); } falhas++; const v = await base.get(c, k); if (v !== undefined) guardar(ck, v); return v; },
    async put(c, k, v) { await base.put(c, k, v); guardar(chave(c, k), structuredClone(v)); },
    async del(c, k) { await base.del(c, k); m.delete(chave(c, k)); },
    async lote(ops) { await base.lote(ops); for (const o of ops) o.tipo === 'del' ? m.delete(chave(o.colecao, o.chave)) : guardar(chave(o.colecao, String(o.chave)), structuredClone(o.valor)); },
    async estatisticas() { return { ...(await base.estatisticas()), cache: { tamanho: m.size, max, acertos, falhas } }; },
    /** MN-L04 · muda a capacidade (orçamento de memória): encolher descarta os menos usados, que continuam no armazenamento de base */
    redimensionar(n) { max = Math.max(0, n | 0); while (m.size > max) m.delete(m.keys().next().value); return { max, tamanho: m.size }; },
  };
}

/**
 * MN-M01 · adaptador SQLite (Node ≥ 22.5, módulo embutido node:sqlite, sem servidor nem dependência nativa). Um arquivo
 * por obra; migrações numeradas em `_migracoes`; WAL com synchronous=FULL (commit confirmado sobrevive a queda do
 * processo); `lote` numa transação BEGIN IMMEDIATE (todas ou nenhuma, e um segundo escritor espera ou falha).
 * `migracoes` permite acrescentar migrações (testes e versões futuras); as já aplicadas não rodam de novo.
 */
export const MIGRACOES_SQLITE = Object.freeze([
  { versao: 1, descricao: 'registros por coleção e chave', sql: 'CREATE TABLE IF NOT EXISTS registros (colecao TEXT NOT NULL, chave TEXT NOT NULL, valor TEXT NOT NULL, PRIMARY KEY (colecao, chave)) WITHOUT ROWID' },
  // MN-M02: diário de eventos e projeções por obra, ramo, revisão e sequência. Um ramo filho herda do pai os eventos até a
  // divergência. O efeito pertence ao ramo (chave estrangeira); a causa tem de ser um evento visível no ramo (próprio ou herdado até a
  // divergência), conferido na mesma transação: referência órfã é recusada.
  { versao: 2, descricao: 'diário de eventos, ramos, vínculos causais e projeções', sql: `
    CREATE TABLE IF NOT EXISTS obras (obra TEXT PRIMARY KEY, criada TEXT NOT NULL, dados TEXT NOT NULL DEFAULT '{}');
    CREATE TABLE IF NOT EXISTS ramos (obra TEXT NOT NULL REFERENCES obras (obra), ramo TEXT NOT NULL, pai TEXT, divergencia INTEGER, revisao INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (obra, ramo), FOREIGN KEY (obra, pai) REFERENCES ramos (obra, ramo)) WITHOUT ROWID;
    CREATE TABLE IF NOT EXISTS eventos (obra TEXT NOT NULL, ramo TEXT NOT NULL, seq INTEGER NOT NULL, id TEXT NOT NULL, revisao INTEGER NOT NULL, cap INTEGER, dados TEXT NOT NULL, PRIMARY KEY (obra, ramo, seq), UNIQUE (obra, ramo, id), FOREIGN KEY (obra, ramo) REFERENCES ramos (obra, ramo)) WITHOUT ROWID;
    CREATE TABLE IF NOT EXISTS causas (obra TEXT NOT NULL, ramo TEXT NOT NULL, efeito TEXT NOT NULL, causa TEXT NOT NULL, tipo TEXT NOT NULL DEFAULT 'causa', PRIMARY KEY (obra, ramo, efeito, causa), FOREIGN KEY (obra, ramo, efeito) REFERENCES eventos (obra, ramo, id)) WITHOUT ROWID;
    CREATE TABLE IF NOT EXISTS projecoes (obra TEXT NOT NULL, ramo TEXT NOT NULL, nome TEXT NOT NULL, chave TEXT NOT NULL, revisao INTEGER NOT NULL, valor TEXT NOT NULL, PRIMARY KEY (obra, ramo, nome, chave), FOREIGN KEY (obra, ramo) REFERENCES ramos (obra, ramo)) WITHOUT ROWID;
    CREATE INDEX IF NOT EXISTS ix_eventos_cap ON eventos (obra, ramo, cap);
    CREATE INDEX IF NOT EXISTS ix_causas_causa ON causas (obra, ramo, causa);` },
  // MN-M04: índices de consulta. termos = (participante, testemunha, causa, fato, posse) → posição do evento; agenda por
  // prazo; texto em FTS5 (sem acento, unicode). Tempo usa ix_eventos_cap; ID usa a restrição UNIQUE (obra, ramo, id).
  { versao: 3, descricao: 'índices de termos, agenda por prazo e texto (FTS5)', sql: `
    CREATE TABLE IF NOT EXISTS termos (obra TEXT NOT NULL, ramo TEXT NOT NULL, termo TEXT NOT NULL, pos INTEGER NOT NULL, PRIMARY KEY (obra, ramo, termo, pos)) WITHOUT ROWID;
    CREATE TABLE IF NOT EXISTS agenda (obra TEXT NOT NULL, ramo TEXT NOT NULL, id TEXT NOT NULL, vence INTEGER NOT NULL, estado TEXT NOT NULL DEFAULT 'pendente', dados TEXT NOT NULL DEFAULT '{}', PRIMARY KEY (obra, ramo, id)) WITHOUT ROWID;
    CREATE INDEX IF NOT EXISTS ix_agenda_vence ON agenda (obra, ramo, estado, vence);
    CREATE VIRTUAL TABLE IF NOT EXISTS textos USING fts5(obra UNINDEXED, ramo UNINDEXED, chave UNINDEXED, texto, tokenize = 'unicode61 remove_diacritics 2');` },
]);
export async function armazenamentoSqlite(caminho, { migracoes = MIGRACOES_SQLITE, tempoEsperaMs = 5000 } = {}) {
  let mod; try { mod = await import(['node', 'sqlite'].join(':')); } catch { throw new Error(`armazenamento SQLite exige Node ≥ 22.5 (módulo node:sqlite); este é ${globalThis.process?.version || 'outro ambiente'}`); }
  const db = new mod.DatabaseSync(caminho);
  db.exec(`PRAGMA busy_timeout = ${Math.max(0, tempoEsperaMs | 0)}; PRAGMA journal_mode = WAL; PRAGMA synchronous = FULL; PRAGMA foreign_keys = ON;`);
  db.exec('CREATE TABLE IF NOT EXISTS _migracoes (versao INTEGER PRIMARY KEY, descricao TEXT NOT NULL, aplicada TEXT NOT NULL)');
  const feitas = new Set(db.prepare('SELECT versao FROM _migracoes').all().map((r) => r.versao));
  const ordem = [...migracoes].sort((a, b) => a.versao - b.versao); const aplicadas = [];
  for (const m of ordem) { if (feitas.has(m.versao)) continue; db.exec('BEGIN IMMEDIATE'); try { db.exec(m.sql); db.prepare('INSERT INTO _migracoes VALUES (?, ?, ?)').run(m.versao, m.descricao, new Date().toISOString()); db.exec('COMMIT'); aplicadas.push(m.versao); } catch (e) { db.exec('ROLLBACK'); throw new Error(`migração ${m.versao} (${m.descricao}) falhou: ${e.message}`); } }
  const sGet = db.prepare('SELECT valor FROM registros WHERE colecao = ? AND chave = ?'); const sPut = db.prepare('INSERT INTO registros (colecao, chave, valor) VALUES (?, ?, ?) ON CONFLICT (colecao, chave) DO UPDATE SET valor = excluded.valor');
  const sDel = db.prepare('DELETE FROM registros WHERE colecao = ? AND chave = ?'); const sList = db.prepare('SELECT chave FROM registros WHERE colecao = ? ORDER BY chave');
  let escritas = 0, leituras = 0, aberto = true; const vivo = () => { if (!aberto) throw new Error('armazenamento SQLite fechado'); };
  const A = {
    tipo: 'sqlite', caminho, migracoesAplicadas: aplicadas, versaoEsquema: () => db.prepare('SELECT MAX(versao) AS v FROM _migracoes').get().v,
    async get(c, k) { vivo(); validarNome(c, 'coleção'); leituras++; const r = sGet.get(c, String(k)); return r ? JSON.parse(r.valor) : undefined; },
    async put(c, k, v) { vivo(); validarNome(c, 'coleção'); escritas++; sPut.run(c, String(k), JSON.stringify(v)); },
    async del(c, k) { vivo(); sDel.run(c, String(k)); },
    async listar(c, { de = null, ate = null, prefixo = null } = {}) { vivo(); return sList.all(c).map((r) => r.chave).filter((k) => (!prefixo || k.startsWith(prefixo)) && (de == null || k >= de) && (ate == null || k <= ate)); },
    async lote(ops) { vivo(); for (const o of ops) validarNome(o.colecao, 'coleção'); db.exec('BEGIN IMMEDIATE'); try { for (const o of ops) { if (o.tipo === 'del') sDel.run(o.colecao, String(o.chave)); else { if (o.valor === undefined) throw new Error(`lote: valor ausente em ${o.colecao}/${o.chave}`); sPut.run(o.colecao, String(o.chave), JSON.stringify(o.valor)); } } db.exec('COMMIT'); escritas += ops.length; } catch (e) { db.exec('ROLLBACK'); throw e; } },
    async estatisticas() { vivo(); const n = db.prepare('SELECT COUNT(*) AS n FROM registros').get().n; const pg = db.prepare('PRAGMA page_count').get().page_count * db.prepare('PRAGMA page_size').get().page_size; return { tipo: 'sqlite', registros: n, bytes: pg, escritas, leituras, versaoEsquema: this.versaoEsquema() }; },
    async fechar() { if (aberto) { aberto = false; db.close(); } },
    diario: null,
    /**
     * MN-M03 · grava um lote numa transação só: registros (capítulos, checkpoint…), eventos do diário e, por último, o
     * manifesto. `etapa(nome)` é chamado entre as etapas (testes de queda); se lançar, nada do lote fica.
     */
    async loteCompleto({ registros = [], eventos = null, manifesto, etapa = () => {}, antesDeGravar = null }) { vivo(); if (!manifesto?.chave) throw new Error('lote: manifesto obrigatório');
      return this.diario._tx(() => { const atual = sGet.get('manifestos', manifesto.chave); if (antesDeGravar) { const r = antesDeGravar(atual ? JSON.parse(atual.valor) : null); if (r && r.pular) return { pulado: true }; } etapa('inicio'); /* MN-B05: a revisão é conferida dentro da transação (escritor exclusivo) */ for (const o of registros) { validarNome(o.colecao, 'coleção'); sPut.run(o.colecao, String(o.chave), JSON.stringify(o.valor)); } etapa('registros');
        let rev = null; if (eventos?.lista?.length) rev = this.diario._anexarEm(eventos.obra, eventos.ramo, eventos.lista); etapa('eventos');
        sPut.run('manifestos', manifesto.chave, JSON.stringify({ ...manifesto.valor, revisaoDiario: rev })); etapa('manifesto'); escritas += registros.length + 1; return rev; }); },
  };
  A.diario = criarDiarioSqlite(db, vivo); return A;
}

const Q = Object.freeze({
  porId: 'SELECT seq, dados FROM eventos WHERE obra = ? AND ramo = ? AND id = ?',
  porTermo: 'SELECT e.seq, e.dados FROM termos t JOIN eventos e ON e.obra = t.obra AND e.ramo = t.ramo AND e.seq = t.pos WHERE t.obra = ? AND t.ramo = ? AND t.termo = ? AND t.pos <= ?',
  porCapitulos: 'SELECT seq, dados FROM eventos WHERE obra = ? AND ramo = ? AND cap BETWEEN ? AND ?', /* limite de herança filtrado depois: o planejador usa ix_eventos_cap */
  texto: 'SELECT chave FROM textos WHERE textos MATCH ? AND obra = ? AND ramo = ? ORDER BY rank',
  devidos: "SELECT id, vence, dados FROM agenda WHERE obra = ? AND ramo = ? AND estado = 'pendente' AND vence <= ? ORDER BY vence, id",
});
/** MN-N01 · tipos de vínculo causal. 'causa' é o genérico (formato antigo); os demais dizem o papel da causa. */
export const TIPOS_VINCULO = Object.freeze(['causa', 'origem', 'gatilho', 'motivo', 'intencao', 'meio', 'obstaculo', 'resultado', 'efeito', 'habilitadora', 'inibidora', 'conjunta']);
/** MN-M04 · termos de um evento para o índice: participante, testemunha, causa, fato (soube ou creu) e posse */
export function termosDoEvento(e) { const t = new Set(); for (const p of e.participantes || []) t.add('ent:' + p.id); if (e.agente) t.add('ent:' + e.agente); for (const x of e.testemunhas || []) t.add('test:' + x);
  for (const c of e.causas || []) t.add('causa:' + (typeof c === 'string' ? c : c.id)); for (const f of e.efeitos || []) { if (['sabe', 'cre'].includes(f.tipo) && f.objeto) t.add('fato:' + f.objeto); if (f.tipo === 'dono' && f.sujeito) t.add('posse:' + f.sujeito); } return [...t]; }
/** MN-M02 · diário e projeções sobre a mesma conexão. Todos os métodos são síncronos por dentro e devolvem Promise. */
function criarDiarioSqlite(db, vivo) {
  const tem = () => db.prepare("SELECT 1 FROM sqlite_master WHERE name = 'eventos'").get();
  const tx = (f) => { db.exec('BEGIN IMMEDIATE'); try { const r = f(); db.exec('COMMIT'); return r; } catch (e) { db.exec('ROLLBACK'); throw traduzir(e); } };
  const traduzir = (e) => (/FOREIGN KEY/.test(e.message) ? Object.assign(new Error('referência órfã recusada: ' + e.message), { codigo: 'ORFA' }) : /UNIQUE|PRIMARY KEY/.test(e.message) ? Object.assign(new Error('registro duplicado recusado: ' + e.message), { codigo: 'DUPLICADO' }) : e);
  const ramo = (obra, r) => db.prepare('SELECT * FROM ramos WHERE obra = ? AND ramo = ?').get(obra, r);
  const linhagem = (obra, r) => { const L = []; let x = ramo(obra, r); let ate = Infinity; while (x) { L.push({ ramo: x.ramo, ate }); ate = Math.min(ate, x.divergencia ?? Infinity); x = x.pai ? ramo(obra, x.pai) : null; } return L; };
  const api = {
    async criarObra(obra, dados = {}) { vivo(); if (!tem()) throw new Error('diário indisponível: esquema anterior à migração 2'); tx(() => { db.prepare('INSERT INTO obras VALUES (?, ?, ?)').run(obra, new Date().toISOString(), JSON.stringify(dados)); db.prepare('INSERT INTO ramos (obra, ramo) VALUES (?, ?)').run(obra, 'principal'); }); },
    async criarRamo(obra, novo, { pai = 'principal', divergencia }) { vivo(); if (!Number.isInteger(divergencia) || divergencia < 0) throw new Error('ramo: informe a posição de divergência no diário do pai'); tx(() => db.prepare('INSERT INTO ramos (obra, ramo, pai, divergencia) VALUES (?, ?, ?, ?)').run(obra, novo, pai, divergencia)); },
    /** anexa eventos (com seq crescente) e seus vínculos causais numa transação; devolve a nova revisão do ramo */
    async anexar(obra, r, eventos) { vivo(); return tx(() => api._anexarEm(obra, r, eventos)); },
    _anexarEm(obra, r, eventos) { { const rr = ramo(obra, r); if (!rr) throw Object.assign(new Error(`ramo inexistente: ${obra}/${r}`), { codigo: 'ORFA' }); const rev = rr.revisao + 1;
      const ult = db.prepare('SELECT MAX(seq) AS s FROM eventos WHERE obra = ? AND ramo = ?').get(obra, r).s ?? (rr.divergencia ?? 0); // posições começam em 1
      let pos = ult; const ins = db.prepare('INSERT INTO eventos VALUES (?, ?, ?, ?, ?, ?, ?)'); const ic = db.prepare('INSERT INTO causas VALUES (?, ?, ?, ?, ?)');
      const temTermos = !!db.prepare("SELECT 1 FROM sqlite_master WHERE name = 'termos'").get(); const it = temTermos ? db.prepare('INSERT OR IGNORE INTO termos VALUES (?, ?, ?, ?)') : null;
      for (const e of eventos) { pos++; ins.run(obra, r, pos, e.id, rev, e.instante?.cap ?? null, JSON.stringify(e)); if (it) for (const t of termosDoEvento(e)) it.run(obra, r, t, pos); } // posição no diário = ordem de confirmação (a seq do núcleo vai nos dados)
      for (const e of eventos) for (const c of e.causas || []) { const t = typeof c === 'string' ? 'causa' : c.tipo || 'causa'; if (!TIPOS_VINCULO.includes(t)) throw Object.assign(new Error(`tipo de vínculo desconhecido: ${t} (em ${e.id})`), { codigo: 'VINCULO' }); } // MN-N01
      const visivel = (id) => linhagem(obra, r).some(({ ramo: x, ate }) => db.prepare('SELECT 1 FROM eventos WHERE obra = ? AND ramo = ? AND id = ? AND seq <= ?').get(obra, x, id, Number.isFinite(ate) ? ate : 9e15));
      for (const e of eventos) for (const c of e.causas || []) { const cid = typeof c === 'string' ? c : c.id; if (!visivel(cid)) throw Object.assign(new Error(`referência órfã recusada: causa ${cid} de ${e.id} não existe no ramo ${r}`), { codigo: 'ORFA' }); }
      for (const e of eventos) for (const c of e.causas || []) ic.run(obra, r, e.id, typeof c === 'string' ? c : c.id, typeof c === 'string' ? 'causa' : c.tipo || 'causa');
      db.prepare('UPDATE ramos SET revisao = ? WHERE obra = ? AND ramo = ?').run(rev, obra, r); return rev; } },
    _tx: tx,
    /** eventos visíveis no ramo: os próprios mais os herdados dos ancestrais até cada divergência, na ordem do diário (campo pos; a seq do núcleo continua em seq) */
    async eventos(obra, r, { de = -Infinity, ate = Infinity } = {}) { vivo(); const out = []; for (const { ramo: x, ate: lim } of linhagem(obra, r)) out.push(...db.prepare('SELECT seq, dados FROM eventos WHERE obra = ? AND ramo = ? AND seq <= ?').all(obra, x, Number.isFinite(lim) ? lim : 9e15).map((l) => ({ ...JSON.parse(l.dados), pos: l.seq }))); return out.filter((e) => e.pos >= de && e.pos <= ate).sort((a, b) => a.pos - b.pos); },
    async causasDe(obra, r, id) { vivo(); for (const { ramo: x } of linhagem(obra, r)) { const l = db.prepare('SELECT causa, tipo FROM causas WHERE obra = ? AND ramo = ? AND efeito = ?').all(obra, x, id); if (l.length) return l.map((c) => ({ id: c.causa, tipo: c.tipo })); } return []; },
    async gravarProjecao(obra, r, nome, chave, valor) { vivo(); tx(() => { const rr = ramo(obra, r); if (!rr) throw Object.assign(new Error(`ramo inexistente: ${obra}/${r}`), { codigo: 'ORFA' }); db.prepare('INSERT INTO projecoes VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT (obra, ramo, nome, chave) DO UPDATE SET revisao = excluded.revisao, valor = excluded.valor').run(obra, r, nome, String(chave), rr.revisao, JSON.stringify(valor)); }); },
    /** MN-M06 · apaga uma projeção (dado derivado); eventos nunca são apagados por aqui */
    async apagarProjecao(obra, r, nome, chave) { vivo(); tx(() => db.prepare('DELETE FROM projecoes WHERE obra = ? AND ramo = ? AND nome = ? AND chave = ?').run(obra, r, nome, String(chave))); },
    async listarProjecoes(obra, r, nome) { vivo(); return db.prepare('SELECT chave FROM projecoes WHERE obra = ? AND ramo = ? AND nome = ? ORDER BY chave').all(obra, r, nome).map((l) => l.chave); },
    async lerProjecao(obra, r, nome, chave) { vivo(); const l = db.prepare('SELECT revisao, valor FROM projecoes WHERE obra = ? AND ramo = ? AND nome = ? AND chave = ?').get(obra, r, nome, String(chave)); return l ? { revisao: l.revisao, valor: JSON.parse(l.valor) } : undefined; },
    async revisao(obra, r) { vivo(); return ramo(obra, r)?.revisao ?? null; },
    // MN-M04: consultas indexadas (cada uma tem o seu plano em planosDeConsulta)
    async porId(obra, r, id) { vivo(); for (const { ramo: x, ate } of linhagem(obra, r)) { const l = db.prepare(Q.porId).get(obra, x, id); if (l && l.seq <= (Number.isFinite(ate) ? ate : 9e15)) return { ...JSON.parse(l.dados), pos: l.seq }; } return null; },
    async porTermo(obra, r, termo) { vivo(); const out = []; for (const { ramo: x, ate } of linhagem(obra, r)) out.push(...db.prepare(Q.porTermo).all(obra, x, termo, Number.isFinite(ate) ? ate : 9e15).map((l) => ({ ...JSON.parse(l.dados), pos: l.seq }))); return out.sort((a, b) => a.pos - b.pos); },
    async porCapitulos(obra, r, de, ate0) { vivo(); const out = []; for (const { ramo: x, ate } of linhagem(obra, r)) out.push(...db.prepare(Q.porCapitulos).all(obra, x, de, ate0).filter((l) => l.seq <= (Number.isFinite(ate) ? ate : 9e15)).map((l) => ({ ...JSON.parse(l.dados), pos: l.seq }))); return out.sort((a, b) => a.pos - b.pos); },
    async indexarTexto(obra, r, chave, texto) { vivo(); tx(() => { db.prepare('DELETE FROM textos WHERE obra = ? AND ramo = ? AND chave = ?').run(obra, r, String(chave)); db.prepare('INSERT INTO textos (obra, ramo, chave, texto) VALUES (?, ?, ?, ?)').run(obra, r, String(chave), texto); }); },
    /** busca de texto: cada palavra da consulta vale ela OU seus sinônimos; todas as palavras precisam aparecer */
    async buscarTexto(obra, r, consulta, { sinonimos = {} } = {}) { vivo(); const pal = String(consulta).toLowerCase().match(/[\p{L}\p{N}]+/gu) || []; if (!pal.length) return [];
      const q = pal.map((w) => '(' + [w, ...(sinonimos[w] || [])].map((x) => '"' + x.replace(/"/g, '') + '"').join(' OR ') + ')').join(' AND ');
      return db.prepare(Q.texto).all(q, obra, r).map((l) => l.chave); },
    async agendar(obra, r, { id, vence, dados = {} }) { vivo(); db.prepare('INSERT INTO agenda VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT (obra, ramo, id) DO NOTHING').run(obra, r, id, vence, 'pendente', JSON.stringify(dados)); },
    async devidos(obra, r, ate) { vivo(); return db.prepare(Q.devidos).all(obra, r, ate).map((l) => ({ id: l.id, vence: l.vence, ...JSON.parse(l.dados) })); },
    /** MN-N03 · efeitos diretos de um evento (quem o tem como causa), visíveis no ramo */
    async efeitosDe(obra, r, id) { vivo(); const out = []; for (const { ramo: x, ate } of linhagem(obra, r)) for (const l of db.prepare('SELECT c.efeito, c.tipo FROM causas c JOIN eventos e ON e.obra = c.obra AND e.ramo = c.ramo AND e.id = c.efeito WHERE c.obra = ? AND c.ramo = ? AND c.causa = ? AND e.seq <= ?').all(obra, x, id, Number.isFinite(ate) ? ate : 9e15)) out.push({ id: l.efeito, tipo: l.tipo }); return out; },
    /**
     * MN-N03 · consulta causal paginada por evento ou por pessoa. direcao: 'ancestrais' (causas até a fonte),
     * 'descendentes' (efeitos) ou 'dependentes' (o que perde sustentação se o evento sumir = descendentes transitivos).
     * Busca em largura com conjunto de visitados: ciclo não trava, é devolvido em `ciclos`. Cada nó traz o caminho até a
     * origem da consulta e a distância. Ordem estável (distância, depois posição no diário).
     */
    async consultaCausal(obra, r, { evento = null, pessoa = null, direcao = 'ancestrais', maxProfundidade = 1000, pagina = 1, porPagina = 50 } = {}) { vivo();
      const inicio = evento ? [evento] : (await api.porTermo(obra, r, 'ent:' + pessoa)).map((e) => e.id); const passo = direcao === 'ancestrais' ? (id) => api.causasDe(obra, r, id) : (id) => api.efeitosDe(obra, r, id);
      const vistos = new Map(inicio.map((id) => [id, { id, distancia: 0, caminho: [id] }])); const ciclos = []; let fila = [...inicio];
      for (let d = 1; fila.length && d <= maxProfundidade; d++) { const prox = []; for (const id of fila) for (const v of await passo(id)) { const ant = vistos.get(id);
        if (vistos.has(v.id)) { if (ant.caminho.includes(v.id)) ciclos.push([...ant.caminho, v.id]); continue; } vistos.set(v.id, { id: v.id, distancia: d, vinculo: v.tipo, caminho: [...ant.caminho, v.id] }); prox.push(v.id); } fila = prox; }
      const pos = new Map((await api.eventos(obra, r)).map((e) => [e.id, e.pos])); const nos = [...vistos.values()].filter((x) => x.distancia > 0).sort((a, b) => a.distancia - b.distancia || (pos.get(a.id) ?? 0) - (pos.get(b.id) ?? 0));
      const total = nos.length; const ini = (pagina - 1) * porPagina;
      return { origem: inicio, direcao, total, pagina, porPagina, nos: nos.slice(ini, ini + porPagina), proximaPagina: ini + porPagina < total ? pagina + 1 : null, ciclos, truncadoEmProfundidade: fila.length > 0 }; },
    /** MN-N01 · ancestrais de um evento por vínculos tipados: todas as raízes (eventos sem causa registrada) e os caminhos; sem causa registrada não vira raiz inventada */
    async origens(obra, r, id, { maxProfundidade = 64 } = {}) { vivo(); const caminhos = []; const raizes = new Map(); const visitados = new Set();
      const andar = async (atual, caminho, prof) => { if (visitados.has(atual + '|' + caminho.length) || prof > maxProfundidade) return; visitados.add(atual + '|' + caminho.length); const cs = await api.causasDe(obra, r, atual);
        if (!cs.length) { raizes.set(atual, { id: atual, semCausaRegistrada: true }); caminhos.push([...caminho, atual]); return; } for (const c of cs) await andar(c.id, [...caminho, atual + ' ←' + c.tipo], prof + 1); };
      await andar(id, [], 0); return { evento: id, raizes: [...raizes.values()], caminhos, multiplas: raizes.size > 1 }; },
    planosDeConsulta() { vivo(); const ex = (sql, ps) => db.prepare('EXPLAIN QUERY PLAN ' + sql).all(...ps).map((l) => l.detail).join(' | ');
      return { porId: ex(Q.porId, ['o', 'r', 'x']), porTermo: ex(Q.porTermo, ['o', 'r', 't', 1]), porCapitulos: ex(Q.porCapitulos, ['o', 'r', 1, 2]), texto: ex(Q.texto, ['x', 'o', 'r']), devidos: ex(Q.devidos, ['o', 'r', 1]) }; },
  };
  return api;
}
