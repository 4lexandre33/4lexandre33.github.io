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
export async function lerManifesto(A, obra, ramo = 'principal') { return (await A.get('manifestos', chave(obra, ramo))) || null; }
/**
 * @param A armazenamento SQLite (armazenamentoSqlite) · @param dir pasta dos arquivos externos
 * @param lote { obra, ramo, capitulos: [{ numero, texto, … }], eventos: [], checkpoint, arquivos: [{ nome, conteudo }] }
 * @param falharEm nome de etapa (ETAPAS_LOTE) em que lançar um erro de teste
 */
export async function gravarLoteDuravel(A, dir, { obra, ramo = 'principal', capitulos = [], eventos = [], checkpoint = null, arquivos = [], revisaoBase = undefined }, { falharEm = null, aoEtapa = null } = {}) {
  const fs = await node('fs/promises'); const path = await node('path'); const { createHash } = await node('crypto');
  const falha = (e) => { aoEtapa?.(e); if (e === falharEm) throw Object.assign(new Error(`queda simulada em ${e}`), { etapa: e }); };
  const ant = await lerManifesto(A, obra, ramo); await fs.mkdir(dir, { recursive: true });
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
  const controle = {}; let ck = null; const capitulos = []; const eventos = []; const jaGravados = (await A.diario.eventos(obra, ramo)).length; // retomada: os eventos emitidos depois do último capítulo do lote anterior entram neste
  const it = gerarObra({ ...opcoes, efemero: true, controle, ...(ck0 ? { retomar: ck0 } : {}), checkpointACada: 0, ...(ck0 ? { indiceEventosInicial: jaGravados } : {}), aoCheckpoint: (c) => { if (c.meta.capitulo === ate) ck = JSON.parse(JSON.stringify(c)); }, aoEventosDoCapitulo: (n, evs) => { for (const e of evs) eventos.push(eventoDoNucleo(e)); } });
  let r; while (!(r = it.next()).done) { const c = r.value; capitulos.push({ numero: c.numero, titulo: c.titulo, texto: c.texto, palavras: c.palavras }); if (c.numero === ate && ate < total) { controle.parar = true; controle.checkpoint = true; } }
  if (capitulos[0]?.numero !== de) throw new Error(`lote durável: esperava começar no capítulo ${de} e começou no ${capitulos[0]?.numero}`);
  if (ate < total && !ck) throw new Error(`lote durável: o checkpoint do capítulo ${ate} não chegou`);
  const n = (m?.revisao || 0) + 1; const etapa = (e) => aoEtapa?.(e, n);
  const manifesto = await gravarLoteDuravel(A, dir, { obra, ramo, capitulos, eventos, checkpoint: ck, revisaoBase: m?.revisao || 0 }, { aoEtapa: etapa });
  etapa('confirmado');
  return { manifesto, de, ate, fim: ate === total, gerados: capitulos.map((c) => ({ numero: c.numero, palavras: c.palavras })) };
}
