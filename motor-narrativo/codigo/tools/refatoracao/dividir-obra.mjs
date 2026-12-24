// Codemod: divide engine/src/obra.js (gerarObra = uma função geradora de ~273 KB) em módulos < 60 KB.
// O escopo de gerarObra vira o contexto __ob; o escopo do corpo do laço de capítulos vira __cap (um por capítulo).
// Statements com yield/return/break/continue soltos ficam em gerarObra; os outros vão para funções de módulo.
// Uso: node dividir-obra.mjs <pasta engine/src de entrada> <pasta de saída>
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import * as acorn from 'acorn'; import * as walk from 'acorn-walk'; import * as eslintScope from 'eslint-scope'; import MagicString from 'magic-string';

const [, , ENTRADA, SAIDA] = process.argv;
const src = readFileSync(join(ENTRADA, 'obra.js'), 'utf8');
const ast = acorn.parse(src, { ecmaVersion: 'latest', sourceType: 'module', ranges: true });
const sm = eslintScope.analyze(ast, { ecmaVersion: 2022, sourceType: 'module' });
const ms = new MagicString(src);
const LIMITE = 45000; // por módulo, com folga para o cabeçalho de imports
const fnExp = ast.body.find((n) => n.type === 'ExportNamedDeclaration' && n.declaration?.id?.name === 'gerarObra'); const fn = fnExp.declaration;
const S0 = sm.acquire(fn); const laco = fn.body.body.find((s) => s.type === 'ForStatement' && s.end - s.start > 100000);
const SF = sm.acquire(laco); const SB = sm.acquire(laco.body);
const varsS0 = new Set(S0.variables.filter((v) => v.name !== 'arguments')); const varsSB = new Set(SB.variables);
const varC = SF.variables.find((v) => v.name === 'c'); if (!varC || SF.variables.length !== 1) throw new Error('laço inesperado');
if (varC.references.some((r) => r.isWrite() && r.identifier.start > laco.body.start)) throw new Error('c é escrito dentro do corpo');
const argsVar = S0.variables.find((v) => v.name === 'arguments'); if (argsVar?.references.length) throw new Error('gerarObra usa arguments');
const modScope = sm.globalScope.childScopes.find((s) => s.type === 'module'); const varsMod = new Set(modScope.variables);
const KEEP = new Set(['VERSAO_CHECKPOINT', 'escreverObra', 'SUBSISTEMAS_DECISAO', 'gerarObra']);

// mapa de propriedades abreviadas ({ a } e padrões { a } = …)
const shorthand = new Set(); walk.full(fn, (n) => { if (n.type === 'Property' && n.shorthand) shorthand.add(n.value.start); });
walk.full(fn, (n) => { if (n.type === 'AssignmentPattern' && n.left.type === 'Identifier') { /* { a = 1 } abreviado: o valor é AssignmentPattern */ } });
const shorthandPat = new Map(); walk.full(fn, (n) => { if (n.type === 'Property' && n.shorthand && n.value.type === 'AssignmentPattern') shorthandPat.set(n.value.left.start, n.key.name); });

// pontos de edição por identificador (start → texto); só dentro de gerarObra
const ed = new Map(); const dentro = (id) => id.start >= fn.body.start && id.end <= fn.body.end;
const nomeCtx = (v) => (varsS0.has(v) ? '__ob' : varsSB.has(v) ? '__cap' : null);
for (const sc of sm.scopes) for (const ref of sc.references) {
  const v = ref.resolved; if (!v) continue; const id = ref.identifier; if (!dentro(id)) continue;
  const ctx = nomeCtx(v); if (!ctx) continue;
  const alvo = `${ctx}.${v.name}`;
  ed.set(id.start, { end: id.end, txt: shorthand.has(id.start) || shorthandPat.has(id.start) ? `${v.name}: ${alvo}` : alvo });
}
// declarações sem init não geram referência: tratadas na conversão dos statements
// referências ao módulo, por região, para montar os imports: coletadas depois por statement

// converte statements de declaração do nível S0 e do nível SB
function converterDeclaracao(st, ctx) {
  if (st.type === 'VariableDeclaration') {
    ms.overwrite(st.start, st.declarations[0].start, ''); // tira const/let
    for (const d of st.declarations) {
      if (!d.init) { if (d.id.type !== 'Identifier') throw new Error('padrão sem init'); ms.overwrite(d.id.start, d.id.end, `${ctx}.${d.id.name} = undefined`); ed.delete(d.id.start); continue; }
      if (d.id.type === 'ObjectPattern') { ms.prependLeft(d.id.start, '('); ms.appendRight(d.init.end, ')'); }
    }
    // const { a } = x, b = y  → (… = x), __ob.b = y  — vírgula já serve de separador
    if (st.declarations[0].id.type === 'ObjectPattern' && st.declarations.length === 1) { /* ok: parênteses já postos */ }
    return 'decl';
  }
  if (st.type === 'FunctionDeclaration') { ms.prependLeft(st.start, `${ctx}.${st.id.name} = `); ms.appendLeft(st.end, ';'); return 'func'; }
  if (st.type === 'ClassDeclaration') throw new Error('class no nível do contexto');
  return null;
}

const solto = (st, dentroDeLaco = false) => { // yield, return, break/continue que saem do statement
  let r = false;
  const visita = (n, laco0) => {
    if (!n || typeof n.type !== 'string') return;
    if (/Function/.test(n.type) && n !== st) return;
    if (n.type === 'YieldExpression' || n.type === 'ReturnStatement') { r = true; return; }
    if ((n.type === 'BreakStatement' || n.type === 'ContinueStatement') && !laco0 && !n.label) { r = true; return; }
    if ((n.type === 'BreakStatement' || n.type === 'ContinueStatement') && n.label) { r = true; return; }
    const ehLaco = /^(For|ForIn|ForOf|While|DoWhile)Statement$/.test(n.type) || (n.type === 'SwitchStatement');
    for (const k of Object.keys(n)) { const v = n[k]; if (k === 'type' || k === 'start' || k === 'end' || k === 'range') continue; if (Array.isArray(v)) v.forEach((x) => x && typeof x === 'object' && visita(x, laco0 || ehLaco)); else if (v && typeof v === 'object' && typeof v.type === 'string') visita(v, laco0 || ehLaco); }
  };
  visita(st, false); return r;
};

// aplica as edições de identificadores (depois de marcar declarações)
const topo = fn.body.body; const corpo = laco.body.body;
const tipos0 = topo.map((st) => (st === laco ? 'laco' : converterDeclaracao(st, '__ob')));
const tiposB = corpo.map((st) => converterDeclaracao(st, '__cap'));
for (const [s, e] of ed) ms.overwrite(s, e.end, e.txt);

// referências de módulo e ao c, por faixa
const refsModulo = []; for (const sc of sm.scopes) for (const ref of sc.references) { const v = ref.resolved; if (v && varsMod.has(v) && dentro(ref.identifier)) refsModulo.push({ start: ref.identifier.start, end: ref.identifier.end, nome: v.name, shorthand: shorthand.has(ref.identifier.start) }); }
const refsC = varC.references.filter((r) => r.identifier.start > laco.body.start).map((r) => ({ start: r.identifier.start, end: r.identifier.end, short: shorthand.has(r.identifier.start) }));

// texto de um intervalo, com as edições; troca c e nomes KEEP quando for para módulo
function textoMovido(a, b, ctxC) {
  // edições extras locais: c → __cap.c ; KEEP → __ob.$KEEP
  const extra = []; if (ctxC) for (const r of refsC) if (r.start >= a && r.end <= b) extra.push({ start: r.start, end: r.end, txt: r.short ? 'c: __cap.c' : '__cap.c' });
  for (const r of refsModulo) if (r.start >= a && r.end <= b && KEEP.has(r.nome)) extra.push({ start: r.start, end: r.end, txt: r.shorthand ? `${r.nome}: __ob.$${r.nome}` : `__ob.$${r.nome}` });
  const m2 = ms.clone(); for (const x of extra) m2.overwrite(x.start, x.end, x.txt); return m2.slice(a, b);
}
const usadosModulo = (a, b) => new Set(refsModulo.filter((r) => r.start >= a && r.end <= b && !KEEP.has(r.nome)).map((r) => r.nome));

// agrupa statements em pedaços móveis
function agrupar(stmts, tipos, inicio0, ehCorpo) {
  const out = []; let atual = null; let prevEnd = inicio0;
  stmts.forEach((st, i) => {
    const a = prevEnd, b = st.end; prevEnd = st.end;
    if (tipos[i] === 'func') { atual = null; out.push({ tipo: 'func', a, b }); return; }
    if (tipos[i] === 'laco' || solto(st)) { atual = null; out.push({ tipo: 'inline', a, b, st }); return; }
    if (!atual || atual.b - atual.a + (b - a) > LIMITE) { atual = { tipo: 'mover', a, b }; out.push(atual); } else atual.b = b;
  });
  return out;
}
const g0 = agrupar(topo, tipos0, fn.body.start + 1, false); const gB = agrupar(corpo, tiposB, laco.body.start + 1, true);

// módulos
mkdirSync(SAIDA, { recursive: true });
const modulos = []; let nMod = 0; const arquivos = {};
function novoModulo(prefixo) { nMod++; const m = { nome: `${prefixo}-${String(modulos.filter((x) => x.prefixo === prefixo).length + 1).padStart(2, '0')}`, prefixo, funcs: [], usa: new Set(), tamanho: 0 }; modulos.push(m); return m; }
function colocar(prefixo, nomeFn, params, corpoTxt, usa, ultimo) {
  let m = ultimo && ultimo.prefixo === prefixo && ultimo.tamanho + corpoTxt.length < LIMITE ? ultimo : novoModulo(prefixo);
  m.funcs.push({ nomeFn, params, corpoTxt }); for (const u of usa) m.usa.add(u); m.tamanho += corpoTxt.length; return m;
}
let ult = null; const chamadas0 = []; const funcs0 = []; const chamadasB = []; const funcsB = [];
let k0 = 0, kB = 0;
for (const g of g0) {
  if (g.tipo === 'func') { funcs0.push(g); continue; }
  if (g.tipo === 'inline') { chamadas0.push({ inline: g }); continue; }
  const nomeFn = `preparar${++k0}`; ult = colocar(g.a >= laco.end ? 'obra-fecho' : 'obra-preparo', nomeFn, '__ob', textoMovido(g.a, g.b, false), usadosModulo(g.a, g.b), ult); chamadas0.push({ chama: nomeFn, mod: ult.nome });
}
// funções do nível S0 (hoisted): em módulos próprios
let ultF = null; const chamadasF0 = [];
{ let buf = '', usa = new Set(), n = 0; const flush = () => { if (!buf) return; const nomeFn = `instalarFuncoes${++n}`; ultF = colocar('obra-funcoes', nomeFn, '__ob', buf, usa, ultF); chamadasF0.push({ chama: nomeFn, mod: ultF.nome }); buf = ''; usa = new Set(); };
  for (const g of funcs0) { const t = textoMovido(g.a, g.b, false); if (buf.length + t.length > LIMITE) flush(); buf += t; for (const u of usadosModulo(g.a, g.b)) usa.add(u); } flush(); }
// corpo do laço
let ultB = null; const chamadasFB = [];
{ let buf = '', usa = new Set(), n = 0; const flush = () => { if (!buf) return; const nomeFn = `instalarFuncoesDoCapitulo${++n}`; ultB = colocar('obra-capitulo-funcoes', nomeFn, '__ob, __cap', buf, usa, ultB); chamadasFB.push({ chama: nomeFn, mod: ultB.nome }); buf = ''; usa = new Set(); };
  for (const g of gB.filter((x) => x.tipo === 'func')) { const t = textoMovido(g.a, g.b, true); if (buf.length + t.length > LIMITE) flush(); buf += t; for (const u of usadosModulo(g.a, g.b)) usa.add(u); } flush(); }
let ultC = null;
for (const g of gB) {
  if (g.tipo === 'func') continue;
  if (g.tipo === 'inline') { chamadasB.push({ inline: g }); continue; }
  const nomeFn = `capitulo${++kB}`; ultC = colocar('obra-capitulo', nomeFn, '__ob, __cap', textoMovido(g.a, g.b, true), usadosModulo(g.a, g.b), ultC); chamadasB.push({ chama: nomeFn, mod: ultC.nome });
}

// obra-base.js: tudo do módulo que não é gerarObra nem KEEP, com os imports originais, exportando o que os pedaços usam
const imports = ast.body.filter((n) => n.type === 'ImportDeclaration');
const resto = ast.body.filter((n) => n.type !== 'ImportDeclaration' && n !== fnExp && !(n.type === 'ExportNamedDeclaration' && n.declaration && ((n.declaration.declarations || []).some((d) => KEEP.has(d.id.name)) || KEEP.has(n.declaration.id?.name))));
const nomesBase = new Set(); for (const n of resto) { const d = n.type === 'ExportNamedDeclaration' ? n.declaration : n; if (!d) continue; if (d.type === 'VariableDeclaration') d.declarations.forEach((x) => x.id.type === 'Identifier' && nomesBase.add(x.id.name)); else if (d.id) nomesBase.add(d.id.name); }
const nomesImport = new Set(imports.flatMap((i) => i.specifiers.map((s) => s.local.name)));
// os KEEP usados no resto do módulo (escreverObra chamando gerarObra) ficam em obra.js; o resto não pode referenciar KEEP
for (const n of resto) walk.full(n, (x) => { if (x.type === 'Identifier' && KEEP.has(x.name) && !(src.slice(n.start, n.end).includes('function ' + x.name))) throw new Error(`o módulo base usaria ${x.name}`); });
const usadosTodos = new Set(modulos.flatMap((m) => [...m.usa]));
const baseTxt = `/**\n * Motor narrativo — v5.47 · P15-A-01: a base de obra.js (tabelas, moldes e auxiliares do nível do módulo), separada\n * da função geradora para que nenhum arquivo do motor passe de 60 KB. Gerado por um codemod a partir de obra.js; o\n * comportamento é o mesmo (texto idêntico pelos hashes).\n */\n` + imports.map((i) => src.slice(i.start, i.end)).join('\n') + '\n' + resto.map((n) => src.slice(n.start, n.end)).join('\n\n') + `\n\nexport { ${[...new Set([...usadosTodos].filter((u) => nomesBase.has(u) || nomesImport.has(u)))].filter((u) => !resto.some((n) => n.type === 'ExportNamedDeclaration' && ((n.declaration?.declarations || []).some((d) => d.id.name === u) || n.declaration?.id?.name === u))).sort().join(', ')} };\n`;
writeFileSync(join(SAIDA, 'obra-base.js'), baseTxt);

// escreve os módulos de pedaços
for (const m of modulos) {
  const usa = [...m.usa].sort(); const leEscreve = (txt) => { const le = new Set(), ctx = new Set(); for (const x of txt.matchAll(/__(ob|cap)\.([A-Za-z_$][\w$]*)/g)) (x[1] === 'ob' ? le : ctx).add(x[2]); return { ob: [...le].sort(), cap: [...ctx].sort() }; };
  const todos = m.funcs.map((f) => f.corpoTxt).join('\n'); const lc = leEscreve(todos);
  const cab = `/**\n * Motor narrativo — v5.47 · P15-A-01: ${m.nome} — parte de gerarObra (obra.js), movida para um módulo próprio.\n * Contrato: recebe o contexto da obra (__ob)${m.funcs[0].params.includes('__cap') ? ' e o do capítulo (__cap)' : ''} e só lê e escreve os campos\n * listados em CONTRATO. Gerado por codemod; o comportamento é o mesmo de antes (texto idêntico pelos hashes).\n */\n`;
  const imp = usa.length ? `import { ${usa.join(', ')} } from './obra-base.js';\n` : '';
  const corpoM = m.funcs.map((f) => `export function ${f.nomeFn}(${f.params}) {${f.corpoTxt}\n}`).join('\n\n');
  const contrato = `export const CONTRATO = Object.freeze(${JSON.stringify({ modulo: m.nome, funcoes: m.funcs.map((f) => f.nomeFn), obra: lc.ob, capitulo: lc.cap })});\n`;
  writeFileSync(join(SAIDA, m.nome + '.js'), cab + imp + contrato + '\n' + corpoM + '\n');
}

// novo obra.js
const cabObra = src.slice(0, fnExp.start); // imports originais + o que vem antes (VERSAO, escreverObra…)
// o que vem antes de gerarObra mas está em resto vai para a base: refaz o cabeçalho só com imports e KEEP
const antes = ast.body.filter((n) => n.start < fnExp.start);
const cabeca = antes.map((n) => (n.type === 'ImportDeclaration' || resto.indexOf(n) < 0 ? src.slice(n.start, n.end) : null)).filter(Boolean).join('\n');
const depois = ast.body.filter((n) => n.start > fnExp.end && resto.indexOf(n) < 0).map((n) => src.slice(n.start, n.end)).join('\n');
const doMod = (lista) => lista.filter((x) => x.chama).map((x) => x);
const importsPedacos = {}; for (const x of [...chamadas0, ...chamadasB, ...chamadasF0, ...chamadasFB]) if (x.chama) (importsPedacos[x.mod] ||= []).push(x.chama);
const usadosInline = new Set(); for (const x of [...chamadas0, ...chamadasB]) if (x.inline) for (const n of usadosModulo(x.inline.a, x.inline.b)) usadosInline.add(n);
for (const n of usadosModulo(laco.start, laco.body.start)) usadosInline.add(n);
const baseExportados = new Set(); for (const n of resto) if (n.type === 'ExportNamedDeclaration' && n.declaration) { const d = n.declaration; (d.declarations || [d]).forEach((x) => x.id && baseExportados.add(x.id.name)); }
const deBase = [...usadosInline].filter((u) => !nomesImport.has(u) && nomesBase.has(u));
const reexport = [...baseExportados].sort();
const keepUsados = [...KEEP].filter((k) => modulos.some((m) => m.funcs.some((f) => f.corpoTxt.includes(`__ob.$${k}`))));
let corpoGerar = `\n  const __ob = { opcoes${keepUsados.map((k) => `, $${k}: ${k}`).join('')} }; // v5.47 · P15-A-01: o escopo de gerarObra vira o contexto da obra\n`;
// declarações do parâmetro: opcoes é referência de S0 → já virou __ob.opcoes no corpo
corpoGerar += chamadasF0.map((x) => `  ${x.chama}(__ob);\n`).join('');
for (const x of chamadas0) {
  if (x.chama) { corpoGerar += `  ${x.chama}(__ob);\n`; continue; }
  const st = x.inline.st;
  if (st === laco) {
    const cabLaco = ms.slice(laco.start, laco.body.start);
    corpoGerar += `\n  ${cabLaco}{\n    const __cap = { c }; // o escopo do corpo do capítulo vira o contexto do capítulo\n` + chamadasFB.map((y) => `    ${y.chama}(__ob, __cap);\n`).join('');
    for (const y of chamadasB) { if (y.chama) corpoGerar += `    ${y.chama}(__ob, __cap);\n`; else corpoGerar += ms.slice(y.inline.a, y.inline.b) + '\n'; }
    corpoGerar += `  }\n`;
  } else corpoGerar += ms.slice(x.inline.a, x.inline.b) + '\n';
}
const obraTxt = cabeca + '\n' + Object.entries(importsPedacos).map(([m, f]) => `import { ${f.join(', ')} } from './${m}.js';`).join('\n') + '\n' + (deBase.length ? `import { ${deBase.join(', ')} } from './obra-base.js';\n` : '') + (reexport.length ? `export { ${reexport.join(', ')} } from './obra-base.js';\n` : '') + '\n' + src.slice(fnExp.start, fn.body.start) + '{' + corpoGerar + '}\n' + depois + '\n';
writeFileSync(join(SAIDA, 'obra.js'), obraTxt);
console.log(JSON.stringify({ modulos: modulos.map((m) => [m.nome, Math.round(m.tamanho / 1000)]), obra: Math.round(obraTxt.length / 1000), base: Math.round(baseTxt.length / 1000), inline0: chamadas0.filter((x) => x.inline).length, inlineB: chamadasB.filter((x) => x.inline).length }));
