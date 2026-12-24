// Codemod: tira de um módulo grande as declarações de nível de módulo que são "folhas" (só dependem de imports ou de
// outras folhas movidas) para <nome>-<sufixo>.js, até o módulo ficar abaixo do alvo. O módulo original importa de volta
// o que usa e re-exporta o que exportava. Sem ciclo de import.
// Uso: node dividir-modulo.mjs <pasta engine/src> <nome sem .js> <sufixo> <alvo em bytes> <pasta de saída>
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import * as acorn from 'acorn'; import * as eslintScope from 'eslint-scope';
const [, , DIR, NOME, SUFIXO, ALVO, SAIDA] = process.argv;
const src = readFileSync(join(DIR, NOME + '.js'), 'utf8');
const ast = acorn.parse(src, { ecmaVersion: 'latest', sourceType: 'module', ranges: true });
const sm = eslintScope.analyze(ast, { ecmaVersion: 2022, sourceType: 'module' });
const mod = sm.globalScope.childScopes.find((s) => s.type === 'module');
const imports = ast.body.filter((n) => n.type === 'ImportDeclaration'); const nomesImport = new Set(imports.flatMap((i) => i.specifiers.map((s) => s.local.name)));
const decls = ast.body.filter((n) => n.type !== 'ImportDeclaration').map((n) => { const d = n.type === 'ExportNamedDeclaration' ? n.declaration : n.type === 'ExportDefaultDeclaration' ? null : n; const nomes = d ? (d.type === 'VariableDeclaration' ? d.declarations.flatMap((x) => (x.id.type === 'Identifier' ? [x.id.name] : [])) : d.id ? [d.id.name] : []) : []; return { n, d, nomes, exportado: n.type === 'ExportNamedDeclaration' && !!n.declaration, tam: n.end - n.start }; });
const nomeDecl = new Map(); decls.forEach((x) => x.nomes.forEach((nm) => nomeDecl.set(nm, x)));
// dependências de cada declaração em outras declarações do módulo
for (const x of decls) { x.deps = new Set(); }
for (const sc of sm.scopes) for (const ref of sc.references) { const v = ref.resolved; if (!v || v.scope !== mod) continue; const alvo = nomeDecl.get(v.name); if (!alvo) continue; const onde = decls.find((x) => ref.identifier.start >= x.n.start && ref.identifier.end <= x.n.end); if (onde && onde !== alvo) onde.deps.add(alvo); }
// declarações com efeito colateral no módulo (statements soltos) não se movem; só declarações
// variável de módulo reatribuída: anda junto com a declaração que a reatribui (um grupo); reatribuída em statement solto, não anda
const grupo = new Map(decls.map((x) => [x, x])); const raiz = (x) => (grupo.get(x) === x ? x : raiz(grupo.get(x)));
let presos = new Set();
for (const v of mod.variables) for (const r of v.references) { if (!r.isWrite() || r.init) continue; const dono = nomeDecl.get(v.name); const onde = decls.find((x) => r.identifier.start >= x.n.start && r.identifier.end <= x.n.end); if (!dono) continue; if (!onde || !onde.d || onde.d.type === 'ExpressionStatement') { presos.add(dono); continue; } grupo.set(raiz(onde), raiz(dono)); }
const membros = new Map(); for (const x of decls) { const r = raiz(x); if (!membros.has(r)) membros.set(r, []); membros.get(r).push(x); }
const movivel = (x) => x.d && ['VariableDeclaration', 'FunctionDeclaration', 'ClassDeclaration'].includes(x.d.type) && x.nomes.length && !presos.has(x);
const movidos = new Set(); let total = src.length;
// quem usa quem: uma folha só pode ir se todas as dependências já foram (ou forem junto)
const ordem = decls.filter(movivel).sort((a, b) => b.tam - a.tam);
let mudou = true;
while (total > +ALVO && mudou) { mudou = false; for (const x of ordem) { if (movidos.has(x) || total <= +ALVO) continue; const g = membros.get(raiz(x)); if (!g.every(movivel)) continue; const gs = new Set(g); if (g.every((y) => [...y.deps].every((d) => movidos.has(d) || gs.has(d)))) { for (const y of g) { movidos.add(y); total -= y.tam; } mudou = true; } } }
if (total > +ALVO) throw new Error(`não deu para chegar ao alvo só com folhas: ficou ${total}`);
// a ordem original entre os movidos é mantida
const mov = decls.filter((x) => movidos.has(x)); const fica = decls.filter((x) => !movidos.has(x));
const nomesMov = new Set(mov.flatMap((x) => x.nomes));
const usadosPeloResto = new Set(); for (const sc of sm.scopes) for (const ref of sc.references) { const v = ref.resolved; if (v && v.scope === mod && nomesMov.has(v.name) && fica.some((x) => ref.identifier.start >= x.n.start && ref.identifier.end <= x.n.end)) usadosPeloResto.add(v.name); }
const exportadosMov = mov.filter((x) => x.exportado).flatMap((x) => x.nomes);
const novo = `${NOME}-${SUFIXO}`;
const cab = `/**\n * Motor narrativo — v5.47 · P15-A-01: ${novo}.js — declarações de ${NOME}.js que não dependem do resto do módulo\n * (tabelas e auxiliares), separadas para que nenhum arquivo do motor passe de 60 KB. Gerado por codemod; o\n * comportamento é o mesmo.\n */\n`;
const txtMov = cab + imports.map((i) => src.slice(i.start, i.end)).join('\n') + '\n\n' + mov.map((x) => src.slice(x.n.start, x.n.end)).join('\n\n') + `\n\nexport { ${[...usadosPeloResto].filter((u) => !exportadosMov.includes(u)).sort().join(', ')} };\n`;
// módulo original: tira os movidos, importa o que usa, re-exporta o que exportava
const partes = []; let pos = 0; for (const x of mov) { partes.push(src.slice(pos, x.n.start)); pos = x.n.end; } partes.push(src.slice(pos));
let txtFica = partes.join('');
const impNovo = `import { ${[...usadosPeloResto].sort().join(', ')} } from './${novo}.js';\n`; const reexp = exportadosMov.length ? `export { ${exportadosMov.filter((e) => !usadosPeloResto.has(e)).join(', ')}${exportadosMov.filter((e) => !usadosPeloResto.has(e)).length && exportadosMov.filter((e) => usadosPeloResto.has(e)).length ? ', ' : ''}${exportadosMov.filter((e) => usadosPeloResto.has(e)).join(', ')} };\n` : '';
const ultimoImport = imports.at(-1); const corte = ultimoImport ? txtFica.indexOf(src.slice(ultimoImport.start, ultimoImport.end)) + (ultimoImport.end - ultimoImport.start) : 0;
txtFica = txtFica.slice(0, corte) + '\n' + (usadosPeloResto.size ? impNovo : '') + (reexp ? reexp.replace('export { ', 'export { ').replace(/^export \{ (.*) \};\n$/, (m, l) => `export { ${l} } from './${novo}.js';\n`) : '') + txtFica.slice(corte);
mkdirSync(SAIDA, { recursive: true }); writeFileSync(join(SAIDA, novo + '.js'), txtMov); writeFileSync(join(SAIDA, NOME + '.js'), txtFica);
console.log(JSON.stringify({ arquivo: NOME, fica: txtFica.length, movido: txtMov.length, movidos: mov.flatMap((x) => x.nomes) }));
