#!/usr/bin/env node
/**
 * MN-S02 · matriz de regressões: por área de teste, quantos arquivos e casos; os controles do piloto (hashes e projeção);
 * os defeitos que seguem abertos como it.fails; e as provas de equivalência de texto das otimizações. Gera
 * docs/desenvolvimento/MATRIZ_REGRESSOES.md.
 *   node tools/mn/matriz-regressoes.mjs [--md saida.md]
 */
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const RAIZ = new URL('../../', import.meta.url).pathname;
export function montarMatrizRegressoes() {
  const T = join(RAIZ, 'tests'); const areas = [];
  for (const d of readdirSync(T)) { const p = join(T, d); if (!statSync(p).isDirectory()) continue; const fs = readdirSync(p).filter((f) => f.endsWith('.test.js')); let casos = 0, falhasEsperadas = []; for (const f of fs) { const s = readFileSync(join(p, f), 'utf8'); casos += (s.match(/\bit(\.fails)?\(/g) || []).length; for (const m of s.matchAll(/it\.fails\(\s*['"`]([^'"`]+)/g)) falhasEsperadas.push(`${d}/${f} › ${m[1]}`); } areas.push({ area: d, arquivos: fs.length, casos, falhasEsperadas }); }
  const controles = [{ controle: 'hash do piloto jujutsu', valor: '7e9a7f316c27' }, { controle: 'hash do piloto ilhas-de-sal', valor: '6e65cb8ef11e' }, { controle: 'projeção de controle', valor: '1602acf4257e8226' }, { controle: '150 capítulos (equivalência das otimizações de custo)', valor: 'efd1c12b796ba3e8', teste: 'tests/mn/fase-l.test.js' }];
  return { areas, controles, total: { arquivos: areas.reduce((a, x) => a + x.arquivos, 0), casos: areas.reduce((a, x) => a + x.casos, 0) } };
}
export function regressoesMarkdown(m) {
  const L = ['# Matriz de regressões', '', `Testes: ${m.total.arquivos} arquivos, ${m.total.casos} casos.`, '', '| área | arquivos | casos | falhas esperadas (it.fails) |', '|---|---|---|---|'];
  for (const a of m.areas) L.push(`| ${a.area} | ${a.arquivos} | ${a.casos} | ${a.falhasEsperadas.join('; ') || '—'} |`);
  L.push('', '## Controles do piloto', '', '| controle | valor | onde |', '|---|---|---|', ...m.controles.map((c) => `| ${c.controle} | ${c.valor} | ${c.teste || 'observabilidade.hashes / tools/mn/projecao-controle.mjs'} |`), '', 'Mudança de texto gerado exige A/B documentado (melhorar sem piorar) antes de trocar qualquer valor desta tabela.'); return L.join('\n') + '\n';
}
if (import.meta.url === `file://${process.argv[1]}`) { const m = montarMatrizRegressoes(); const i = process.argv.indexOf('--md'); const md = regressoesMarkdown(m); writeFileSync(i > 0 ? process.argv[i + 1] : join(RAIZ, 'docs/desenvolvimento/MATRIZ_REGRESSOES.md'), md); console.log(JSON.stringify(m.total)); }
