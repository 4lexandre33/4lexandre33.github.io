#!/usr/bin/env node
/**
 * MN-L06 · diagnóstico de uma obra gerada em lotes duráveis (CLI). Lê do banco SQLite o manifesto do último commit, o
 * checkpoint, os tempos dos lotes (coleção "diagnostico", gravada por gerarLoteDuravel) e os arquivos órfãos da pasta;
 * mede o espaço livre do disco da pasta; e mostra o mesmo diagnóstico do painel do site (diagnosticarObra).
 *   node tools/mn/diagnostico.mjs --banco obra.sqlite --dir pasta --obra o [--ramo principal] [--capitulos N]
 *        [--margem-mb 256] [--json]
 * Sai com código 3 quando a retomada não é segura (para scripts pararem antes de continuar).
 */
import { statfsSync, existsSync } from 'node:fs';
const RAIZ = new URL('../../', import.meta.url).pathname; const M = await import(RAIZ + 'engine/src/index.js');
const a = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d; };
const banco = a('banco'); const dir = a('dir'); const obra = a('obra', 'o'); const ramo = a('ramo', 'principal');
if (!banco || !existsSync(banco)) { console.error('informe --banco <arquivo .sqlite> existente'); process.exit(2); }
const A = await M.armazenamentoSqlite(banco);
try {
  const manifesto = await M.lerManifesto(A, obra, ramo); const k = `${obra}@${ramo}`;
  const ck = manifesto?.checkpoint ? await A.get('checkpoints', k) : null; const diag = (await A.get('diagnostico', k)) || { lotes: [] };
  const total = +a('capitulos', 0) || ck?.meta?.capitulosPlanejados || null; /* sem checkpoint (obra concluída ou não começada), informe --capitulos */
  let livre = null; try { const s = statfsSync(dir || '.'); livre = s.bavail * s.bsize; } catch { /* sem statfs: desconhecido */ }
  const orfaos = dir && existsSync(dir) ? await M.arquivosOrfaos(dir, manifesto) : [];
  const ultimo = diag.lotes.at(-1);
  const r = M.diagnosticarObra({ totalCapitulos: total, espacoLivreBytes: livre, margemBytes: +a('margem-mb', 256) * 1024 * 1024, manifesto: manifesto && { ...manifesto, quando: manifesto.quando ?? ultimo?.quando ?? null }, checkpointPresente: manifesto?.checkpoint ? !!ck : undefined, orfaos, lotes: diag.lotes, fases: diag.lotes.reduce((o, l) => { for (const [f, v] of Object.entries(l.fases || {})) o[f] = (o[f] || 0) + v; return o; }, {}) });
  if (process.argv.includes('--json')) console.log(JSON.stringify(r)); else console.log(r.linhas.join('\n'));
  process.exitCode = r.retomada.segura ? 0 : 3;
} finally { await A.fechar(); }
