/**
 * Motor narrativo — MN-M03: lote durável. Arquivos externos são gravados com nome versionado (nunca por cima da versão
 * em uso), sincronizados com o disco e conferidos por hash; depois, numa transação só do SQLite, entram capítulos,
 * checkpoint, eventos do diário e, por último, o manifesto que aponta para tudo. Qualquer falha antes do commit deixa
 * o manifesto anterior inteiro; a versão nova dos arquivos fica órfã (listada, nunca apagada).
 * Só Node (usa fs e crypto por importação dinâmica).
 */
const node = (m) => import(['node', m].join(':'));
export const ETAPAS_LOTE = Object.freeze(['arquivo-escrito', 'arquivo-verificado', 'inicio', 'registros', 'eventos', 'manifesto']);
export const ETAPAS_LOTE_GERADO = Object.freeze(['inicio', 'registros', 'eventos', 'manifesto', 'confirmado']); // sem arquivos externos; 'confirmado' é depois do commit
const chave = (obra, ramo) => `${obra}@${ramo}`;
/** MN-B09: lê o manifesto de qualquer formato; o antigo (sem formato) é lido como formato 2 sem ser reescrito, e vem marcado */
export async function lerManifesto(A, obra, ramo = 'principal') { const m = (await A.get('manifestos', chave(obra, ramo))) || null; if (!m) return null; if (m.formato == null) return { ...m, formato: 2, capitulos: m.capitulos ?? Array.from({ length: m.capitulosAte || 0 }, (_, i) => i + 1), migradoDe: 1 }; return m; }
const chaveSelo = (obra, ramo, volume) => `${obra}@${ramo}:${volume}`;
async function impressaoDosCapitulos(A, obra, ramo, de, ate) { const { createHash } = await node('crypto'); const pad = (n) => String(n).padStart(9, '0'); const h = createHash('sha256'); for (let n = de; n <= ate; n++) { const c = await A.get('capitulos', `${obra}@${ramo}:${pad(n)}`); if (!c) throw new Error(`volume: capítulo ${n} não existe`); h.update(n + '\u0000' + c.texto + '\u0001'); } return h.digest('hex').slice(0, 32); }
/** MN-B09 · sela um volume já gravado: os capítulos de..ate não podem mais ser regravados; a impressão prova que não mudaram */
export async function selarVolume(A, { obra, ramo = 'principal', volume, de, ate }) { const m = await lerManifesto(A, obra, ramo); if (!m || m.capitulosAte < ate) throw new Error(`volume ${volume}: a obra só vai até o capítulo ${m?.capitulosAte ?? 0}`); const selo = { volume, de, ate, impressao: await impressaoDosCapitulos(A, obra, ramo, de, ate), seladoEm: new Date().toISOString() }; await A.put('selos', chaveSelo(obra, ramo, volume), selo); return selo; }
export async function conferirVolumes(A, { obra, ramo = 'principal' }) { const out = []; for (const k of await A.listar('selos', { prefixo: `${obra}@${ramo}:` })) { const s = await A.get('selos', k); const agora = await impressaoDosCapitulos(A, obra, ramo, s.de, s.ate); out.push({ volume: s.volume, de: s.de, ate: s.ate, intacto: agora === s.impressao }); } return out; }
/**
 * @param A armazenamento SQLite (armazenamentoSqlite) · @param dir pasta dos arquivos externos
 * @param lote { obra, ramo, capitulos: [{ numero, texto, … }], eventos: [], checkpoint, arquivos: [{ nome, conteudo }] }
 * @param falharEm nome de etapa (ETAPAS_LOTE) em que lançar um erro de teste
 */
export async function gravarLoteDuravel(A, dir, { obra, ramo = 'principal', capitulos = [], eventos = [], checkpoint = null, arquivos = [], revisaoBase = undefined }, { falharEm = null, aoEtapa = null } = {}) {
  const fs = await node('fs/promises'); const path = await node('path'); const { createHash } = await node('crypto');
  const falha = (e) => { aoEtapa?.(e); if (e === falharEm) throw Object.assign(new Error(`queda simulada em ${e}`), { etapa: e }); };
  const ant = await lerManifesto(A, obra, ramo); await fs.mkdir(dir, { recursive: true });
  if (typeof A.listar === 'function') for (const k of await A.listar('selos', { prefixo: `${obra}@${ramo}:` })) { const sl = await A.get('selos', k); const dentro = capitulos.filter((c) => c.numero >= sl.de && c.numero <= sl.ate).map((c) => c.numero); if (dentro.length) throw Object.assign(new Error(`volume ${sl.volume} selado (capítulos ${sl.de}–${sl.ate}): recusada a regravação de ${dentro.join(', ')}`), { codigo: 'SELADO' }); } /* MN-B09 */
  // MN-B05: impressão do lote (o que ele grava). Reenviar o mesmo lote já confirmado não grava nada de novo; gravar sobre
  // uma revisão diferente da esperada (outro escritor chegou antes) é recusado com código CONFLITO.
  const impressao = createHash('sha256').update(JSON.stringify([capitulos.map((c) => [c.numero, c.texto]), eventos.map((e) => e.id), checkpoint?.meta?.capitulo ?? checkpoint?.capitulo ?? null, arquivos.map((f) => [f.nome, String(f.conteudo).length])])).digest('hex').slice(0, 32);
  const base = revisaoBase === undefined ? (ant?.revisao || 0) : revisaoBase;
  if (ant && ant.impressao === impressao && ant.revisao === base + 1) return ant; // reenvio do lote que já entrou
  const revisao = base + 1;
  const sha = (b) => createHash('sha256').update(b).digest('hex'); const versoes = [];
  for (const f of arquivos) { if (!/^[\w.-]+$/.test(f.nome)) throw new Error(`nome de arquivo inválido: ${f.nome}`);
    const final = path.join(dir, `${f.nome}.r${revisao}`); const tmp = final + '.tmp'; const buf = Buffer.from(f.conteudo);
    const h = await fs.open(tmp, 'w'); try { await h.writeFile(buf); await h.sync(); } finally { await h.close(); } await fs.rename(tmp, final); falha('arquivo-escrito');
    const lido = await fs.readFile(final); if (sha(lido) !== sha(buf)) throw new Error(`arquivo ${final} não confere depois de gravado`); falha('arquivo-verificado');
    versoes.push({ nome: f.nome, arquivo: path.basename(final), sha256: sha(buf), bytes: buf.length }); }
  const pad = (n) => String(n).padStart(9, '0'); const ate = capitulos.length ? Math.max(...capitulos.map((c) => c.numero)) : (ant?.capitulosAte || 0);
  const registros = [...capitulos.map((c) => ({ colecao: 'capitulos', chave: `${obra}@${ramo}:${pad(c.numero)}`, valor: c })), ...(checkpoint ? [{ colecao: 'checkpoints', chave: chave(obra, ramo), valor: checkpoint }] : [])];
  const arqs = [...(ant?.arquivos || []).filter((a) => !versoes.some((v) => v.nome === a.nome)), ...versoes];
  const valor = { obra, ramo, revisao, impressao, capitulosAte: ate, capitulos: [...new Set([...(ant?.capitulos || []), ...capitulos.map((c) => c.numero)])].sort((a, b) => a - b), arquivos: arqs, checkpoint: !!checkpoint || !!ant?.checkpoint, gravadoEm: new Date().toISOString() };
  const conflito = (m) => Object.assign(new Error(`conflito de escrita em ${obra}/${ramo}: esperava a revisão ${base}, o manifesto está na ${m?.revisao ?? 0}`), { codigo: 'CONFLITO', esperada: base, atual: m?.revisao ?? 0 });
  const r = await A.loteCompleto({ registros, eventos: eventos.length ? { obra, ramo, lista: eventos } : null, manifesto: { chave: chave(obra, ramo), valor }, etapa: falha,
    antesDeGravar: (m) => { if ((m?.revisao || 0) === base) return null; if (m && m.impressao === impressao && m.revisao === revisao) return { pular: true }; throw conflito(m); } });
  if (r?.pulado) return lerManifesto(A, obra, ramo);
  return lerManifesto(A, obra, ramo);
}
/** arquivos versionados na pasta que o manifesto não usa (sobras de lotes que caíram); só lista */
export async function arquivosOrfaos(dir, manifesto) { const fs = await node('fs/promises'); const usados = new Set((manifesto?.arquivos || []).map((a) => a.arquivo)); return (await fs.readdir(dir).catch(() => [])).filter((f) => /\.r\d+(\.tmp)?$/.test(f) && !usados.has(f)).sort(); }

/**
 * MN-B04 · gera o próximo lote e grava tudo com ponteiro final: texto, eventos confirmados, checkpoint (estado e
 * sorteios) e manifesto, pelo lote durável. Lê o ponto de partida do manifesto: se o processo morrer no meio, a próxima
 * chamada recomeça do último lote confirmado e gera os mesmos capítulos.
 * @param ctx { A (armazenamentoSqlite), dir, obra, ramo, tamanho, gerarObra, aoEtapa(nome, numeroDoLote) }
 */
export async function gerarLoteDuravel(opcoes, { A, dir, obra, ramo = 'principal', tamanho, gerarObra, aoEtapa = null, eventoDoNucleo = (e) => e }) {
  if (!(tamanho >= 1)) throw new Error('lote durável: informe o tamanho'); if (typeof gerarObra !== 'function') throw new Error('lote durável: informe gerarObra');
  if (!(await A.diario.revisao(obra, ramo) !== null)) { if (ramo !== 'principal') throw new Error(`ramo inexistente: ${obra}/${ramo}`); await A.diario.criarObra(obra, { capitulos: opcoes.capitulos }); }
  const m = await lerManifesto(A, obra, ramo); const total = opcoes.capitulos; const de = (m?.capitulosAte || 0) + 1;
  if (de > total) return { manifesto: m, de, ate: de - 1, fim: true, gerados: [] };
  const ate = Math.min(total, de - 1 + tamanho); const ck0 = m?.checkpoint ? await A.get('checkpoints', `${obra}@${ramo}`) : null;
  if (de > 1 && !ck0) throw new Error(`lote durável: o manifesto vai até o capítulo ${de - 1} mas não há checkpoint para continuar`);
  const tG0 = Date.now(); const controle = {}; let ck = null; const capitulos = []; const eventos = []; const jaGravados = (await A.diario.eventos(obra, ramo)).length; // retomada: os eventos emitidos depois do último capítulo do lote anterior entram neste
  const it = gerarObra({ ...opcoes, efemero: true, controle, checkpointNoFim: true, ...(ck0 ? { retomar: ck0 } : {}), checkpointACada: 0, ...(ck0 ? { indiceEventosInicial: jaGravados } : {}), aoCheckpoint: (c) => { if (c.meta.capitulo === ate) ck = JSON.parse(JSON.stringify(c)); }, aoEventosDoCapitulo: (n, evs) => { for (const e of evs) eventos.push(eventoDoNucleo(e)); } });
  let r; while (!(r = it.next()).done) { const c = r.value; capitulos.push({ numero: c.numero, titulo: c.titulo, texto: c.texto, palavras: c.palavras }); if (c.numero === ate && ate < total) { controle.parar = true; controle.checkpoint = true; } }
  if (capitulos[0]?.numero !== de) throw new Error(`lote durável: esperava começar no capítulo ${de} e começou no ${capitulos[0]?.numero}`);
  if (ate < total && !ck) throw new Error(`lote durável: o checkpoint do capítulo ${ate} não chegou`);
  const n = (m?.revisao || 0) + 1; const tG1 = Date.now(); const etapas = {}; let tE = tG1; const etapa = (e) => { const t = Date.now(); etapas[e] = (etapas[e] || 0) + (t - tE); tE = t; return aoEtapa?.(e, n); };
  const manifesto = await gravarLoteDuravel(A, dir, { obra, ramo, capitulos, eventos, checkpoint: ck, revisaoBase: m?.revisao || 0 }, { aoEtapa: etapa });
  etapa('confirmado');
  /* MN-L06: tempos do lote para o diagnóstico (depois do commit; perder este registro não afeta a obra) */
  try { const k = chave(obra, ramo); const ant = (await A.get('diagnostico', k)) || { lotes: [] }; const bytes = capitulos.reduce((t, c) => t + new TextEncoder().encode(c.texto || '').length, 0);
    await A.put('diagnostico', k, { lotes: [...(ant.lotes || []).slice(-19), { revisao: n, de, ate, msGerar: tG1 - tG0, msGravar: Date.now() - tG1, bytes, etapas, fases: r?.value?.observabilidade?.fases ?? null, quando: new Date().toISOString() }] }); } catch { /* diagnóstico é opcional */ }
  return { manifesto, de, ate, fim: ate === total, gerados: capitulos.map((c) => ({ numero: c.numero, palavras: c.palavras })) };
}

/**
 * MN-L08 · runner de lotes com margem de disco: antes de cada lote mede o espaço livre (statfs da pasta, ou a função
 * informada) e, se a sobra depois do lote previsto ficar abaixo da margem, pausa sem gerar — o cursor (próximo capítulo,
 * revisão do manifesto, motivo) é salvo na coleção "cursor" e a próxima chamada retoma do último commit.
 * @param ctx o mesmo de gerarLoteDuravel, mais { margemBytes, espacoLivre: async () => bytes, bytesPorCapitulo }
 */
export async function executarLotesComMargem(opcoes, ctx) {
  const { A, dir, obra, ramo = 'principal', tamanho, margemBytes = 256 * 1024 * 1024 } = ctx;
  const livre = ctx.espacoLivre || (async () => { const fs = await node('fs'); const s = fs.statfsSync(dir); return s.bavail * s.bsize; });
  const k = chave(obra, ramo); const lotes = []; let bpc = ctx.bytesPorCapitulo ?? null;
  for (;;) {
    const m = await lerManifesto(A, obra, ramo); const prox = (m?.capitulosAte || 0) + 1; if (prox > opcoes.capitulos) { await A.put('cursor', k, { estado: 'concluida', proximoCapitulo: null, revisao: m?.revisao ?? 0, quando: new Date().toISOString() }); return { pausado: false, concluida: true, lotes }; }
    if (bpc == null) { const d = await A.get('diagnostico', k); const ls = (d?.lotes || []).filter((l) => l.bytes > 0); if (ls.length) bpc = ls.reduce((t, l) => t + l.bytes, 0) / ls.reduce((t, l) => t + (l.ate - l.de + 1), 0); }
    const previsto = Math.ceil((bpc ?? 0) * Math.min(tamanho, opcoes.capitulos - prox + 1) * 3); /* texto + diário + checkpoint: folga de 3× sobre o texto medido */
    const disponivel = await livre();
    if (disponivel - previsto < margemBytes) { const cursor = { estado: 'pausada', proximoCapitulo: prox, revisao: m?.revisao ?? 0, motivo: `margem de disco: ${Math.round(disponivel / 1048576)} MB livres, lote previsto ${Math.round(previsto / 1048576)} MB, margem ${Math.round(margemBytes / 1048576)} MB`, quando: new Date().toISOString() };
      await A.put('cursor', k, cursor); return { pausado: true, cursor, lotes }; }
    const r = await gerarLoteDuravel(opcoes, ctx); lotes.push({ de: r.de, ate: r.ate });
    if (bpc == null && r.gerados.length) { const d = await A.get('diagnostico', k); const l = d?.lotes?.at(-1); if (l?.bytes) bpc = l.bytes / (l.ate - l.de + 1); }
    await A.put('cursor', k, { estado: r.fim ? 'concluida' : 'em andamento', proximoCapitulo: r.fim ? null : r.ate + 1, revisao: r.manifesto?.revisao ?? null, quando: new Date().toISOString() });
    if (r.fim) return { pausado: false, concluida: true, lotes };
  }
}
