/**
 * MN-A02 · instalação limpa: copia o projeto sem node_modules para uma pasta nova, instala exatamente o lockfile
 * (npm ci), roda testes, build e o teste do site, e grava docs/desenvolvimento/mn/INSTALACAO_LIMPA.json.
 */
import { cpSync, mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os'; import { join } from 'node:path'; import { spawnSync } from 'node:child_process';
const RAIZ = new URL('../../', import.meta.url).pathname; const dst = mkdtempSync(join(tmpdir(), 'mn-a02-'));
cpSync(RAIZ, dst, { recursive: true, filter: (s) => !/\/(node_modules|\.git)(\/|$)/.test(s.slice(RAIZ.length - 1)) });
const passos = []; const rodar = (nome, cmd, args) => { const t0 = Date.now(); const r = spawnSync(cmd, args, { cwd: dst, encoding: 'utf8', maxBuffer: 64e6 }); const saida = (r.stdout + r.stderr).trim().split('\n'); passos.push({ nome, comando: [cmd, ...args].join(' '), codigo: r.status, ms: Date.now() - t0, final: saida.slice(-4) }); return r; };
rodar('instalar exatamente o lockfile', 'npm', ['ci', '--no-audit', '--no-fund']);
rodar('testes de unidade e do programa MN', 'npx', ['vitest', 'run', 'tests/unidade', 'tests/mn']);
rodar('build da biblioteca', 'npm', ['run', 'build']);
rodar('build do site', 'npm', ['run', 'build:site']);
rodar('teste do site', 'node', ['tools/testar-site.mjs']);
const lock = JSON.parse(readFileSync(join(dst, 'package-lock.json'), 'utf8')); const v = (p) => lock.packages[`node_modules/${p}`]?.version;
const res = { data: new Date().toISOString().slice(0, 10), node: process.version, npm: spawnSync('npm', ['-v'], { encoding: 'utf8' }).stdout.trim(), versoesInstaladas: { vitest: v('vitest'), esbuild: v('esbuild'), jsdom: v('jsdom') }, passos, ok: passos.every((p) => p.codigo === 0) };
writeFileSync(RAIZ + 'docs/desenvolvimento/mn/INSTALACAO_LIMPA.json', JSON.stringify(res, null, 1)); rmSync(dst, { recursive: true, force: true });
console.log(JSON.stringify({ ok: res.ok, passos: passos.map((p) => `${p.nome}: ${p.codigo} (${p.ms} ms)`) }));
