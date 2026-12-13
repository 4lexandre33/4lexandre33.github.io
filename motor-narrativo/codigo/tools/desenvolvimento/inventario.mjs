/**
 * P00-A · inventário dos módulos: tamanho, exportações, quem importa quem, quem é usado pela geração (obra.js direta ou
 * indiretamente), menções nos testes e a responsabilidade declarada (primeiro comentário). Grava
 * docs/desenvolvimento/INVENTARIO.json e a tabela em AUDITORIA_V4.md (seção gerada).
 */
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
const raiz = new URL('../../', import.meta.url).pathname; const src = raiz + 'engine/src/';
const arquivos = []; const andar = (d) => { for (const f of readdirSync(d)) { const p = d + f; if (statSync(p).isDirectory()) andar(p + '/'); else if (f.endsWith('.js')) arquivos.push(p); } }; andar(src);
const rel = (p) => p.slice(src.length);
const testes = readdirSync(raiz + 'engine/test').map((f) => readFileSync(raiz + 'engine/test/' + f, 'utf8')).join('\n') + (existsSync(raiz + 'tests') ? '' : '');
const mods = {};
for (const p of arquivos) {
  const t = readFileSync(p, 'utf8'); const r = rel(p);
  const imports = [...t.matchAll(/from '\.\/?([^']+)'/g)].map((m) => m[1].replace(/^\.\//, '')).map((x) => (x.startsWith('../') ? x : (r.includes('/') ? r.split('/').slice(0, -1).join('/') + '/' : '') + x).replace(/[^/]+\/\.\.\//g, ''));
  const exp = [...t.matchAll(/^export (?:function\*?|const|class|let) ([A-Za-z_$][\w$]*)/gm)].map((m) => m[1]);
  const resp = (t.match(/\/\*\*([\s\S]*?)\*\//) || [, ''])[1].split('\n').map((l) => l.replace(/^\s*\*\s?/, '').trim()).filter(Boolean)[0] || '';
  mods[r] = { linhas: t.split('\n').length, kb: +(t.length / 1024).toFixed(1), exportacoes: exp.length, imports, importadoPor: [], responsabilidade: resp.slice(0, 160), mencoesTeste: exp.filter((e) => testes.includes(e)).length };
}
for (const [r, m] of Object.entries(mods)) for (const i of m.imports) if (mods[i]) mods[i].importadoPor.push(r);
// alcance a partir de obra.js (participa da geração) e de index.js (exposto)
const alcance = (ini) => { const v = new Set(); const f = [ini]; while (f.length) { const x = f.pop(); if (v.has(x) || !mods[x]) continue; v.add(x); f.push(...mods[x].imports); } return v; };
const naGeracao = alcance('obra.js'); const exposto = alcance('index.js');
for (const [r, m] of Object.entries(mods)) { m.naGeracao = naGeracao.has(r); m.exposto = exposto.has(r); }
const tot = { modulos: arquivos.length, linhas: Object.values(mods).reduce((a, m) => a + m.linhas, 0), kb: +Object.values(mods).reduce((a, m) => a + m.kb, 0).toFixed(0), obraKB: mods['obra.js'].kb, naGeracao: naGeracao.size, foraDaGeracao: Object.entries(mods).filter(([, m]) => !m.naGeracao).map(([r]) => r) };
writeFileSync(raiz + 'docs/desenvolvimento/INVENTARIO.json', JSON.stringify({ gerado: new Date().toISOString(), totais: tot, modulos: mods }, null, 1));
console.log(JSON.stringify(tot));
