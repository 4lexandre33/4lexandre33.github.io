#!/usr/bin/env node
/**
 * MN-J04 · ensaio de 100 capítulos com arquivo frio e ramificação, cada etapa num processo separado:
 * 1. referência: a obra inteira em lotes duráveis, num processo só (tools/mn/lote-filho.mjs);
 * 2. interrupção: outro processo gera a mesma obra e é morto (SIGKILL) no meio da gravação de um lote;
 * 3. retomada: um terceiro processo continua do manifesto e termina — sem pular nem repetir, igual à referência;
 * 4. arquivo frio: um processo indexa no frio os eventos do diário, e outro reabre o frio e responde às consultas,
 *    que precisam bater com a varredura integral do diário;
 * 5. ramificação: o volume 1–N do ramo principal é selado; outro processo registra o texto de um capítulo como cena e
 *    aplica uma alteração material aprovada (desfaz um acontecimento do capítulo) num ramo novo;
 * 6. conferência: no ramo principal nada mudou — manifesto, selo, eventos, texto da cena e volume exportado (texto e
 *    impressão; a cena do capítulo fica registrada no principal com o mesmo texto, como origem da edição) —, e o ramo
 *    novo tem o texto novo e não tem o acontecimento desfeito.
 *   node tools/mn/ensaio-j04.mjs [--capitulos 100] [--palavras 300] [--dir pasta]
 * Modos de processo-filho (usados pelo ensaio): `frio --dir D`, `consultar --dir D`, `ramo --dir D --cap N`.
 */
const RAIZ = new URL('../../', import.meta.url).pathname;
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d; };
const sha = async (t) => (await import('node:crypto')).createHash('sha256').update(String(t)).digest('hex').slice(0, 16);

async function lerObra(M, dir, ramo = 'principal') {
  const A = await M.armazenamentoSqlite(dir + '/obra.sqlite'); const man = await M.lerManifesto(A, 'o', ramo); const hashes = [];
  for (const k of await A.listar('capitulos', { prefixo: `o@${ramo}:` })) hashes.push(await sha((await A.get('capitulos', k)).texto));
  const eventos = (await A.diario.eventos('o', ramo)).map((e) => e.id); await A.fechar(); return { man, hashes, eventos };
}

/* modos de processo-filho */
async function filho(modo) {
  const M = await import(RAIZ + 'engine/src/index.js'); const dir = arg('dir'); const fs = await import('node:fs');
  if (modo === 'frio') { /* indexa no frio os eventos do diário e grava o estado do índice */
    const A = await M.armazenamentoSqlite(dir + '/obra.sqlite'); const F = M.criarFrio(await M.baseFrioArquivo(dir + '/obra.frio'), { paginaIndice: 64 }); const I = M.criarIndiceFrio(F, { bloco: 32 });
    const evs = await A.diario.eventos('o', 'principal'); for (const e of evs) I.indexar(e); fs.writeFileSync(dir + '/frio-estado.json', JSON.stringify(M.exportarEstadoFrio(F, I))); F._estado(); await A.fechar();
    console.log(JSON.stringify({ indexados: evs.length })); return; }
  if (modo === 'consultar') { /* reabre o frio noutro processo e responde: origem no capítulo 1 e eventos por entidade numa janela */
    const F = M.criarFrio(await M.baseFrioArquivo(dir + '/obra.frio')); const I = M.restaurarFrio(F, JSON.parse(fs.readFileSync(dir + '/frio-estado.json', 'utf8'))); const Q = JSON.parse(fs.readFileSync(dir + '/frio-q.json', 'utf8'));
    console.log(JSON.stringify(Q.map((q) => (q.origem ? I.origemDe(q.origem, q.op)?.id ?? null : I.buscar(q).map((e) => e.id))))); return; }
  if (modo === 'ramo') { /* texto do capítulo como cena; alteração material aprovada que desfaz um acontecimento do capítulo */
    const cap = Number(arg('cap')); const A = await M.armazenamentoSqlite(dir + '/obra.sqlite'); const c = await A.get('capitulos', `o@principal:${String(cap).padStart(9, '0')}`);
    const cena = `cap${cap}`; await M.registrarTextoDaCena(A, 'o', 'principal', cena, c.texto, { tipo: 'gerado' });
    const doCap = (await A.diario.eventos('o', 'principal')).filter((e) => e.instante?.cap === cap); const alvo = doCap.find((e) => (e.efeitos || []).length) || doCap[0];
    const proposta = `${c.texto}\n\nTrês barcos afundaram naquela noite, e ninguém soube dizer por quê.`;
    const r = await M.aplicarEdicao(A, 'o', 'principal', { cena, textoProposto: proposta, evento: alvo.id, ramoNovo: 'alt', aprovacao: { quem: 'autora', motivo: 'ensaio MN-J04' } });
    await A.fechar(); console.log(JSON.stringify({ alvo: alvo.id, cena, proposta: await sha(proposta), r: { tipo: r.tipo, aplicada: r.aplicada, ramo: r.ramo, preservado: r.preservado, aRegenerar: r.aRegenerar.length } })); return; }
  throw new Error('modo desconhecido: ' + modo);
}

export async function rodarEnsaioJ04({ M: Mx, dir: dir0, capitulos = 100, palavras = 300, tamanho = 10, cap = null } = {}) {
  const M = Mx || (await import(RAIZ + 'engine/src/index.js')); const { mkdtempSync, writeFileSync } = await import('node:fs'); const { tmpdir } = await import('node:os'); const { join } = await import('node:path'); const { execFileSync, spawnSync } = await import('node:child_process');
  const base = dir0 || mkdtempSync(join(tmpdir(), 'mn-j04-')); const dRef = join(base, 'ref'), d = join(base, 'obra'); const { mkdirSync } = await import('node:fs'); mkdirSync(dRef, { recursive: true }); mkdirSync(d, { recursive: true });
  const node = (args) => execFileSync(process.execPath, ['--no-warnings', ...args], { encoding: 'utf8', cwd: RAIZ, maxBuffer: 64 * 1024 * 1024 });
  const lote = (dir, extra = []) => ['tools/mn/lote-filho.mjs', '--dir', dir, '--semente', 'mn-j04', '--capitulos', String(capitulos), '--palavras', String(palavras), '--tamanho', String(tamanho), ...extra];
  const t = {}; const marca = (k, t0) => { t[k] = Math.round(performance.now() - t0); };
  let t0 = performance.now(); node(lote(dRef)); marca('referencia', t0); const ref = await lerObra(M, dRef);
  /* interrupção no meio da gravação de um lote do meio da obra, depois retomada em outro processo */
  const nQueda = Math.max(2, Math.ceil(capitulos / tamanho / 2)); t0 = performance.now(); const morto = spawnSync(process.execPath, ['--no-warnings', ...lote(d, ['--queda', `${nQueda}:eventos`])], { cwd: RAIZ, encoding: 'utf8' }); marca('ate-a-queda', t0);
  const parcial = await lerObra(M, d);
  t0 = performance.now(); node(lote(d)); marca('retomada', t0); const fim = await lerObra(M, d);
  /* arquivo frio: indexar num processo, consultar em outro, comparar com a varredura integral do diário */
  t0 = performance.now(); const fr = JSON.parse(node(['tools/mn/ensaio-j04.mjs', 'frio', '--dir', d])); const A0 = await M.armazenamentoSqlite(join(d, 'obra.sqlite')); const evs = await A0.diario.eventos('o', 'principal');
  const I0 = M.criarIndiceFrio(M.criarFrio(M.baseFrioMemoria()), { bloco: 32 }); const envolve = (e, ent) => I0.termosDe(e).includes('ent:' + ent);
  const ents = [...new Set(evs.flatMap((e) => I0.termosDe(e).filter((x) => x.startsWith('ent:')).map((x) => x.slice(4))))].slice(0, 10); const meio = Math.ceil(capitulos / 2);
  const Q = [...ents.map((x) => ({ origem: x, op: { de: 1, ate: 1 } })), ...ents.slice(0, 5).map((x) => ({ entidade: x, de: meio, ate: meio + 4 }))];
  const integral = Q.map((q) => (q.origem ? evs.find((e) => e.instante.cap === 1 && envolve(e, q.origem))?.id ?? null : evs.filter((e) => envolve(e, q.entidade) && e.instante.cap >= q.de && e.instante.cap <= q.ate).map((e) => e.id)));
  writeFileSync(join(d, 'frio-q.json'), JSON.stringify(Q)); const doFrio = JSON.parse(node(['tools/mn/ensaio-j04.mjs', 'consultar', '--dir', d])); marca('frio', t0);
  /* ramificação: selar o volume do principal, alterar noutro processo, conferir o original */
  const volume = await M.selarVolume(A0, { obra: 'o', volume: 1, de: 1, ate: capitulos }); const exp0 = await M.exportarVolume(A0, 'o', 'principal', { de: 1, ate: capitulos }); const man0 = await M.lerManifesto(A0, 'o'); await A0.fechar();
  const capR = cap ?? meio; t0 = performance.now(); const ramo = JSON.parse(node(['tools/mn/ensaio-j04.mjs', 'ramo', '--dir', d, '--cap', String(capR)])); marca('ramo', t0);
  const A1 = await M.armazenamentoSqlite(join(d, 'obra.sqlite')); const selos = await M.conferirVolumes(A1, { obra: 'o' }); const exp1 = await M.exportarVolume(A1, 'o', 'principal', { de: 1, ate: capitulos }); const man1 = await M.lerManifesto(A1, 'o');
  const evP = (await A1.diario.eventos('o', 'principal')).map((e) => e.id); const evAlt = (await A1.diario.eventos('o', 'alt')).map((e) => e.id);
  const cenaP = await M.lerVersoesDaCena(A1, 'o', 'principal', ramo.cena); const cenaAlt = await M.lerVersoesDaCena(A1, 'o', 'alt', ramo.cena); await A1.fechar();
  const capPrincipal = (await lerObra(M, d)).hashes;
  return {
    capitulos, palavras, tamanho, tempos: t,
    referencia: { capitulos: ref.hashes.length, eventos: ref.eventos.length },
    interrupcao: { morto: morto.signal || morto.status, loteDaQueda: nQueda, capitulosAteAQueda: parcial.man?.capitulosAte ?? 0 },
    retomada: { capitulos: fim.man.capitulos.length, semPularNemRepetir: JSON.stringify(fim.man.capitulos) === JSON.stringify(Array.from({ length: capitulos }, (_, i) => i + 1)), igualAReferencia: JSON.stringify(fim.hashes) === JSON.stringify(ref.hashes), eventosIguais: JSON.stringify(fim.eventos) === JSON.stringify(ref.eventos) },
    frio: { indexados: fr.indexados, consultas: Q.length, comResposta: integral.filter((x) => (Array.isArray(x) ? x.length : x)).length, igualAIntegral: JSON.stringify(doFrio) === JSON.stringify(integral) },
    ramo: { ...ramo.r, alvo: ramo.alvo, capitulo: capR },
    original: { manifestoIgual: man1.revisao === man0.revisao && man1.capitulosAte === man0.capitulosAte, seloIntacto: selos.length === 1 && selos.every((s) => s.intacto), volumeIgual: exp1.impressao === exp0.impressao && exp1.texto === exp0.texto, eventosIguais: JSON.stringify(evP) === JSON.stringify(fim.eventos), capitulosIguais: JSON.stringify(capPrincipal) === JSON.stringify(ref.hashes), cenaSemVersaoNova: cenaP.length === 1, volumeSelado: volume?.volume ?? 1 },
    alternativo: { temTextoNovo: (await sha(cenaAlt.at(-1)?.texto)) === ramo.proposta, semOAcontecimento: !evAlt.includes(ramo.alvo) && evP.includes(ramo.alvo), eventos: evAlt.length },
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const modo = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : null;
  if (modo) await filho(modo);
  else console.log(JSON.stringify(await rodarEnsaioJ04({ capitulos: Number(arg('capitulos', 100)), palavras: Number(arg('palavras', 300)), dir: arg('dir', undefined) }), null, 1));
}
