#!/usr/bin/env node
/**
 * MN-S02 · instalação limpa: copia o projeto para uma pasta temporária sem node_modules, instala com `npm ci` (do cache
 * local quando houver) e roda o exemplo offline com a rede desligada para o processo (variáveis de proxy vazias e
 * NODE_OPTIONS que recusa conexões). Devolve o que aconteceu em cada passo.
 *   node tools/mn/instalacao-limpa.mjs [--sem-instalar]  (com --sem-instalar, liga o node_modules existente: útil nos testes)
 */
import { cpSync, mkdtempSync, symlinkSync, existsSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os'; import { join } from 'node:path'; import { spawnSync } from 'node:child_process';
const RAIZ = new URL('../../', import.meta.url).pathname;
export function instalacaoLimpa({ instalar = true } = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'mn-limpa-')); const passos = [];
  for (const p of ['engine', 'tools', 'universos', 'exemplos', 'premissas', 'sistemas', 'estilos', 'generos', 'package.json', 'package-lock.json', 'README.md']) if (existsSync(RAIZ + p)) cpSync(RAIZ + p, join(dir, p), { recursive: true });
  passos.push({ passo: 'copiar', ok: existsSync(join(dir, 'engine/src/index.js')) });
  if (instalar) { const r = spawnSync('npm', ['ci', '--prefer-offline', '--no-audit', '--no-fund', '--ignore-scripts'], { cwd: dir, encoding: 'utf8', timeout: 600000 }); passos.push({ passo: 'npm ci', ok: r.status === 0, saida: String(r.stderr || '').slice(-400) }); }
  else { symlinkSync(RAIZ + 'node_modules', join(dir, 'node_modules')); passos.push({ passo: 'node_modules ligado (sem instalar)', ok: true }); }
  /* sem rede: toda tentativa de conexão de saída falha (o motor não deve tentar nenhuma) */
  writeFileSync(join(dir, 'sem-rede.cjs'), "const net=require('net');const orig=net.Socket.prototype.connect;net.Socket.prototype.connect=function(...a){const o=a[0];if(o&&typeof o==='object'&&!o.path)throw new Error('rede bloqueada no exemplo offline');if(typeof o==='number')throw new Error('rede bloqueada no exemplo offline');return orig.apply(this,a)};");
  const env = { ...process.env, HTTPS_PROXY: '', HTTP_PROXY: '', https_proxy: '', http_proxy: '', NODE_OPTIONS: '--require ' + join(dir, 'sem-rede.cjs') };
  const ex = spawnSync(process.execPath, ['--no-warnings', 'exemplos/exemplo-offline.mjs'], { cwd: dir, encoding: 'utf8', env, timeout: 300000 });
  passos.push({ passo: 'exemplo offline sem rede', ok: ex.status === 0 && /^ok · 3 capítulos/m.test(ex.stdout), saida: String(ex.stdout).slice(-300), erro: String(ex.stderr).slice(-300) });
  return { dir, passos, ok: passos.every((p) => p.ok) };
}
if (import.meta.url === `file://${process.argv[1]}`) console.log(JSON.stringify(instalacaoLimpa({ instalar: !process.argv.includes('--sem-instalar') }), null, 1));
