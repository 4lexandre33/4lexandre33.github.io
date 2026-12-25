#!/usr/bin/env node
/**
 * MN-R01 · benchmark separado por etapa: armazenamento, simulação, realização (escrita) e revisão. Uma execução gera a
 * obra em lotes duráveis (SQLite), mede o tempo de cada fase e CONTA quantos capítulos foram planejados, simulados,
 * escritos, verificados (revisados pela crítica), arquivados (gravados no banco) e reabertos (lidos de volta de outro
 * handle do banco e conferidos por hash). Imprime um JSON; nada aqui entra na obra.
 *   node tools/mn/bench-etapas.mjs --capitulos 4 --palavras 600 [--tamanho 2] [--semente s]
 */
import { mkdtempSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path';
const RAIZ = new URL('../../', import.meta.url).pathname; const M = await import(RAIZ + 'engine/src/index.js'); const { gerarObra } = await import(RAIZ + 'engine/src/obra.js');
const a = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d; };
const op = { semente: a('semente', 'bench'), capitulos: +a('capitulos', 4), palavras: +a('palavras', 600) }; const tamanho = +a('tamanho', 2);
const dir = mkdtempSync(join(tmpdir(), 'mn-bench-')); const t = {}; const mede = async (k, f) => { const t0 = performance.now(); const r = await f(); t[k] = Math.round(performance.now() - t0); return r; };
// realização, simulação e revisão: uma obra em memória com as fases medidas pelo próprio motor
const o = await mede('obraEmMemoria', () => M.escreverObra(op)); const f = o.observabilidade.fases || {};
const planejados = o.capitulos.filter((c) => (c.plano || []).length).length; const simulados = (o.observabilidade.porCapitulo || []).filter((c) => c.eventos > 0).length;
const escritos = o.capitulos.filter((c) => (c.texto || '').length > 0).length; const verificados = (o.critica?.porCapitulo || []).filter((c) => Number.isFinite(c.total)).length; /* capítulos que passaram pela crítica (nota antes e depois da revisão) */
// armazenamento: a mesma obra em lotes duráveis, depois reaberta de outro handle e conferida por hash
const A = await M.armazenamentoSqlite(join(dir, 'obra.sqlite')); await mede('armazenamento', async () => { let x; do { x = await M.gerarLoteDuravel(op, { A, dir, obra: 'o', tamanho, gerarObra, eventoDoNucleo: M.eventoDoNucleo }); } while (!x.fim); });
const arquivados = (await M.lerManifesto(A, 'o')).capitulos.length; await A.fechar();
const B = await M.armazenamentoSqlite(join(dir, 'obra.sqlite')); let reabertos = 0; await mede('reabertura', async () => { for (const k of await B.listar('capitulos', { prefixo: 'o@principal' })) { const c = await B.get('capitulos', k); if (M.hashTexto(c.texto) === o.observabilidade.hashes[c.numero - 1]) reabertos++; } }); await B.fechar();
console.log(JSON.stringify({ opcoes: op, capitulos: { planejados, simulados, escritos, verificados, arquivados, reabertos }, ms: { planejamento: f.plano ?? null, simulacaoERealizacao: f.escrita ?? null, revisao: f.revisao ?? null, fecho: f.fecho ?? null, armazenamento: t.armazenamento, reabertura: t.reabertura, total: t.obraEmMemoria }, eventos: o.nucleo?.eventos ?? 0 }));
