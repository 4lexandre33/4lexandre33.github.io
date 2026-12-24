/**
 * v5.35 · KB-E-01: pipeline das bases de conhecimento — importar → validar → deduplicar → indexar → versionar.
 *
 * Para cada base em lexico/:
 * - importar: ler o arquivo;
 * - validar: cabeçalho "#<nome>-motor-narrativo <versão>" e linhas não vazias;
 * - deduplicar: contar as linhas de dados repetidas (a chave é a primeira coluna) e as idênticas;
 * - indexar: quantas entradas e chaves distintas;
 * - versionar: sha256 do conteúdo.
 * Depois reconstrói em pasta temporária os dados gerados (valências) e confere que o hash bate com o do repositório.
 * O manifesto vai para docs/desenvolvimento/BASES_VERSOES.json, sem data, para que a reconstrução seja reproduzível.
 * Uso: node tools/pipeline-bases.mjs [--verificar] → imprime o manifesto. Com --verificar, sai com 1 se algo não bater.
 */
import { readFileSync, writeFileSync, mkdtempSync, rmSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const RAIZ = new URL('../', import.meta.url);
const sha = (b) => createHash('sha256').update(b).digest('hex');
const BASES = ['lexico/lexico.txt', 'lexico/afixos.txt', 'lexico/relacoes.txt', 'lexico/ngramas.txt', 'lexico/combinacoes.txt'];
const manifesto = { formato: 'motor-narrativo/bases', bases: [], gerados: [], problemas: [] };
for (const arq of BASES) {
  const f = new URL(arq, RAIZ); if (!existsSync(f)) { manifesto.problemas.push(`${arq}: não existe`); continue; }
  const bruto = readFileSync(f); const texto = bruto.toString('utf8'); const linhas = texto.split('\n'); // importar
  const cab = /^#([a-z]+)-motor-narrativo (\d+)$/.exec(linhas[0] || ''); const erros = [];               // validar
  if (!cab) erros.push('cabeçalho ausente ou fora do formato');
  const dados = linhas.filter((l) => l && !l.startsWith('#'));
  if (!dados.length) erros.push('sem linhas de dados');
  const chaves = new Map(); const vistas = new Set(); let identicas = 0;                                   // deduplicar
  for (const l of dados) { if (vistas.has(l)) identicas++; else vistas.add(l); const k = l.split('\t')[0]; chaves.set(k, (chaves.get(k) || 0) + 1); }
  const repetidas = [...chaves.values()].filter((n) => n > 1).length;
  manifesto.bases.push({ arquivo: arq, nome: cab?.[1] ?? null, versao: cab ? Number(cab[2]) : null, bytes: bruto.length, entradas: dados.length, chavesDistintas: chaves.size, linhasIdenticasRepetidas: identicas, chavesRepetidas: repetidas, sha256: sha(bruto), erros }); // indexar + versionar
  if (erros.length) manifesto.problemas.push(...erros.map((e) => `${arq}: ${e}`));
}
// reconstrução reproduzível: as valências geradas a partir de combinacoes.txt
const dir = mkdtempSync(join(tmpdir(), 'bases-')); try {
  const alvo = new URL('engine/src/dados/valencias.js', RAIZ); const antes = Buffer.concat([readFileSync(alvo), readFileSync(new URL('engine/src/dados/valencias-2.js', RAIZ))]); /* v5.47: o gerado são dois arquivos; o sha é dos dois juntos */
  const copia = join(dir, 'valencias.js');
  execFileSync(process.execPath, [new URL('tools/construir-valencias.mjs', RAIZ).pathname, '600', copia], { stdio: 'pipe' });
  const novo = Buffer.concat([readFileSync(copia), readFileSync(copia.replace(/\.js$/, '-2.js'))]); const ok = sha(novo) === sha(antes);
  manifesto.gerados.push({ arquivo: 'engine/src/dados/valencias.js', de: 'lexico/combinacoes.txt', sha256: sha(antes), reconstruido: sha(novo), reproduzivel: ok });
  if (!ok) manifesto.problemas.push('engine/src/dados/valencias.js: a reconstrução não bate com o arquivo do repositório');
} finally { rmSync(dir, { recursive: true, force: true }); }
const saida = JSON.stringify(manifesto, null, 2) + '\n';
writeFileSync(new URL('docs/desenvolvimento/BASES_VERSOES.json', RAIZ), saida);
console.log(JSON.stringify({ bases: manifesto.bases.length, problemas: manifesto.problemas, hash: sha(saida) }));
if (process.argv.includes('--verificar') && manifesto.problemas.length) process.exit(1);
