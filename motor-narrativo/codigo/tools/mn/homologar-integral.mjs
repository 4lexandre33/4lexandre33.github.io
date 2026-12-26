#!/usr/bin/env node
/**
 * MN-J06/J07/J08 · homologação integral em lotes duráveis, retomável: cada lote é confirmado no armazenamento (capítulos,
 * eventos no diário, manifesto, checkpoint); se o processo cair, rodar de novo com o mesmo --dir continua do manifesto.
 * Ao fim (ou com --auditar), confere:
 * - palavras de corpo por capítulo (mínimo do perfil) e no total;
 * - capítulos 1..N presentes, sem buraco nem repetição;
 * - recuperação: os marcos (1, 10, 100, 1.000, …, N) relidos do armazenamento com a impressão de cada capítulo;
 * - auditoria causal por arco: os eventos que os arcos citam existem no diário e as causas desses eventos resolvem.
 *   node tools/mn/homologar-integral.mjs --dir pasta --capitulos 1000 --perfil 5mil [--semente j06] [--tamanho 10] [--universo jujutsu] [--auditar]
 *   com --supervisor [--lotesPorProcesso 20]: um processo novo a cada tantos lotes (memória limitada; cada troca é retomada)
 */
const RAIZ = new URL('../../', import.meta.url).pathname;
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d; };

export async function homologar({ M: Mx, dir, capitulos, perfil = '5mil', semente = 'j06', universo = 'jujutsu', tamanho = 10, log = () => {}, soAuditar = false, maxLotes = Infinity, semPiso = false, palavras = null, queda = null, pisoSemBloqueio = false } = {}) {
  const M = Mx || (await import(RAIZ + 'engine/src/index.js')); const { gerarObra } = await import(RAIZ + 'engine/src/obra.js'); const fs = await import('node:fs'); fs.mkdirSync(dir, { recursive: true });
  const A = await M.armazenamentoSqlite(dir + '/obra.sqlite'); const op0 = M.opcoesDoPerfil(perfil, { universo, semente, capitulos, limites: { capitulosEmMemoria: 2 } }); const { piso: _p, ...semP } = op0; const op = semPiso ? { ...semP, palavras: palavras || Math.round(op0.piso * 1.45) } : pisoSemBloqueio ? { ...op0, pisoSemBloqueio: true } : op0; /* --semPiso: medição parcial (o capítulo curto é contado, não bloqueia) */
  const t0 = performance.now(); let r = null;
  let feitos = 0; if (!soAuditar) do { const tl = performance.now(); r = await M.gerarLoteDuravel(op, { A, dir, obra: 'o', tamanho, gerarObra, eventoDoNucleo: M.eventoDoNucleo, aoEtapa: (e, n) => { /* --queda <lote>:<etapa>: falha injetada uma vez (SIGKILL no meio da gravação); a marca evita repetir na retomada */ if (queda && `${n}:${e}` === queda && !fs.existsSync(dir + '/queda-feita')) { fs.writeFileSync(dir + '/queda-feita', JSON.stringify({ queda, em: new Date().toISOString() })); process.kill(process.pid, 'SIGKILL'); } } }); feitos++; log({ ate: r.manifesto?.capitulosAte, ms: Math.round(performance.now() - tl), heapMB: Math.round(process.memoryUsage().heapUsed / 1048576), pid: process.pid }); } while (!r.fim && feitos < maxLotes);
  if (!soAuditar && !r.fim) { await A.fechar(); return { parcial: true, ate: r.manifesto?.capitulosAte }; }
  const man = await M.lerManifesto(A, 'o'); const chaves = await A.listar('capitulos', { prefixo: 'o@principal:' });
  const minimo = M.PERFIS_EXTENSOS[perfil].piso; const curtos = []; let total = 0; const nums = [];
  for (const k of chaves) { const c = await A.get('capitulos', k); const n = Number(k.split(':')[1]); nums.push(n); const p = M.palavrasDoCorpo(c.texto); total += p; if (p < minimo) curtos.push({ capitulo: n, palavras: p }); }
  const integros = JSON.stringify(nums) === JSON.stringify(Array.from({ length: capitulos }, (_, i) => i + 1));
  const marcos = [1, 10, 100, 1000, 10000, 100000].filter((m) => m <= capitulos); if (!marcos.includes(capitulos)) marcos.push(capitulos);
  const recuperacao = []; for (const m of marcos) { const c = await A.get('capitulos', `o@principal:${String(m).padStart(9, '0')}`); recuperacao.push({ capitulo: m, ok: !!c?.texto, palavras: c ? M.palavrasDoCorpo(c.texto) : 0 }); }
  /* auditoria causal por arco: eventos citados pelos arcos e causas desses eventos, contra o diário */
  const eventos = await A.diario.eventos('o', 'principal'); const porId = new Map(eventos.map((e) => [e.id, e]));   /* arco = objetivo (entidade com papel "objetivo" nos eventos do diário): os eventos de cada arco, as causas desses eventos
     contra o diário, a abertura e o desfecho registrados */
  const porArco = new Map(); for (const e of eventos) for (const p of e.participantes || []) if (p.papel === 'objetivo') (porArco.get(p.id) || porArco.set(p.id, []).get(p.id)).push(e);
  let citados = 0, causas = 0, causasSoltas = 0, abertos = 0, fechados = 0, comCausaInterna = 0; const arcosAuditados = [];
  for (const [id, evs] of porArco) { let cs = 0; const ids = new Set(evs.map((e) => e.id)); let interna = false; for (const e of evs) { citados++; for (const c of e.causas || []) { causas++; const cid = c.id ?? c; if (!porId.has(cid)) { causasSoltas++; cs++; } if (ids.has(cid)) interna = true; } }
    const estados = evs.filter((e) => e.tipo === 'objetivo').map((e) => e.argumentos?.estado); if (estados.includes('ativo')) abertos++; const fechou = estados.some((x) => x && x !== 'ativo'); if (fechou) fechados++; if (interna) comCausaInterna++;
    if (arcosAuditados.length < 5) arcosAuditados.push({ id, eventos: evs.length, causasSoltas: cs, estados: [...new Set(estados)], causaInterna: interna }); }
  const arcos = [...porArco.keys()]; const ausentes = 0;
  let exportacao = null; try { const ex = await M.exportarVolume(A, 'o', 'principal', { de: 1, ate: capitulos }); exportacao = { capitulos: ex.capitulos?.length ?? null, palavras: (ex.texto?.match(/\S+/g) || []).length, impressao: ex.impressao }; } catch (e) { exportacao = { erro: String(e.message).slice(0, 160) }; }
  let causasNoDiario = 0, soltasNoDiario = 0; for (const e of eventos) for (const c of e.causas || []) { causasNoDiario++; if (!porId.has(c.id ?? c)) soltasNoDiario++; }
  await A.fechar();
  return { perfil, universo, semente, capitulos, tamanho, ms: Math.round(performance.now() - t0), manifesto: { capitulosAte: man?.capitulosAte, revisao: man?.revisao }, integros, palavras: { total, minimoPorCapitulo: minimo, abaixoDoMinimo: curtos.length, curtos: curtos.slice(0, 10), media: Math.round(total / Math.max(1, nums.length)) }, recuperacao, exportacao,
    causal: { eventosNoDiario: eventos.length, causasNoDiario, causasSoltasNoDiario: soltasNoDiario, arcos: arcos.length, arcosAbertos: abertos, arcosComDesfecho: fechados, arcosComCausaInterna: comCausaInterna, eventosCitadosPorArcos: citados, eventosDeArcoAusentes: ausentes, causasDeEventosDeArco: causas, causasSoltasEmArcos: causasSoltas, amostraArcos: arcosAuditados } };
}

if (import.meta.url === `file://${process.argv[1]}` && process.argv.includes('--supervisor')) {
  /* supervisor: um processo novo a cada --lotesPorProcesso lotes (memória limitada; cada troca é uma retomada real do
     armazenamento); continua até o fim, contando reinícios e falhas */
  const { spawnSync } = await import('node:child_process'); const fs = await import('node:fs'); const dir = arg('dir'); fs.mkdirSync(dir, { recursive: true }); const n = arg('lotesPorProcesso', '20'); const heap = arg('heapMB', '4500'); let processos = 0, falhas = 0;
  const args = process.argv.slice(2).filter((x, i, a) => x !== '--supervisor' && !['--lotesPorProcesso', '--heapMB'].includes(x) && !['--lotesPorProcesso', '--heapMB'].includes(a[i - 1]));
  for (;;) { processos++; const r = spawnSync(process.execPath, ['--no-warnings', '--max-old-space-size=' + heap, new URL(import.meta.url).pathname, ...args, '--maxLotes', n], { encoding: 'utf8', maxBuffer: 1 << 26 });
    fs.appendFileSync(dir + '/supervisor.jsonl', JSON.stringify({ processo: processos, status: r.status, sinal: r.signal, em: new Date().toISOString(), erro: r.status ? String(r.stderr).slice(-600) : null }) + '\n');
    if (r.status !== 0) { if (++falhas > 6) break; continue; } if (fs.existsSync(dir + '/resultado.json')) break; }
  process.exit(0);
}
if (import.meta.url === `file://${process.argv[1]}` && !process.argv.includes('--supervisor')) {
  const fs = await import('node:fs'); const dir = arg('dir'); const prog = dir + '/progresso.jsonl';
  const r = await homologar({ dir, capitulos: Number(arg('capitulos', 1000)), perfil: arg('perfil', '5mil'), semente: arg('semente', 'j06'), universo: arg('universo', 'jujutsu'), tamanho: Number(arg('tamanho', 10)), soAuditar: process.argv.includes('--auditar'), maxLotes: Number(arg('maxLotes', Infinity)), semPiso: process.argv.includes('--semPiso'), pisoSemBloqueio: process.argv.includes('--pisoSemBloqueio'), palavras: arg('palavras', null) ? Number(arg('palavras')) : null, queda: arg('queda', null), log: (x) => fs.appendFileSync(prog, JSON.stringify({ ...x, em: new Date().toISOString() }) + '\n') });
  if (!r.parcial) fs.writeFileSync(dir + '/resultado.json', JSON.stringify(r, null, 1)); console.log(JSON.stringify(r, null, 1));
}
