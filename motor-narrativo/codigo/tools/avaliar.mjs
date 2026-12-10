#!/usr/bin/env node
/**
 * T21 · Avalia o motor contra o gabarito.
 *
 *   node tools/avaliar.mjs [pasta-do-gabarito] [--json relatorio.json] [--erros] [--sem-personagens]
 *
 * Para cada arquivo .json da pasta (formato Gabarito, o mesmo que o userscript exporta),
 * roda analisar() e compara frase a frase:
 *  - por função: precisão, cobertura (recall) e F1
 *  - função dominante: acerto
 *  - focalizador (só frases de narração): acerto
 *  - transição de foco (mantém/muda/alterna): acerto
 *  - modo de interiorização (1/2/3) onde o gabarito marca interiorizar: acerto
 */
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { analisar, FUNCOES, carregarLexico, carregarAfixos, carregarRelacoes } from '../engine/src/index.js';

const aqui = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const iJson = args.indexOf('--json');
const saidaJson = iJson >= 0 ? args[iJson + 1] : null;
const posicionais = args.filter((a, i) => !a.startsWith("--") && (iJson < 0 || i !== iJson + 1));
const pasta = resolve(posicionais[0] || join(aqui, '../corpus/gabarito'));
const mostrarErros = args.includes('--erros');
// léxico grande (lexico/lexico.txt), a menos que --sem-lexico
const arqLex = join(aqui, '../lexico/lexico.txt');
if (!args.includes('--sem-lexico') && existsSync(arqLex)) {
  const e = carregarLexico(readFileSync(arqLex, 'utf8'));
  const af = join(aqui, '../lexico/afixos.txt'); const rl = join(aqui, '../lexico/relacoes.txt');
  if (existsSync(af)) carregarAfixos(readFileSync(af, 'utf8'));
  if (existsSync(rl)) carregarRelacoes(readFileSync(rl, 'utf8'));
  console.log(`Léxico grande: ${e.verbetes.toLocaleString('pt-BR')} verbetes, ${(e.formasGeradas || 0).toLocaleString('pt-BR')} formas\n`);
}

const norm = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

/** Alinha frases do motor com as do gabarito pelo texto normalizado. */
function alinhar(motor, gabarito) {
  const pares = [];
  let j = 0;
  for (const g of gabarito) {
    const alvo = norm(g.texto);
    let achou = -1;
    for (let k = j; k < Math.min(motor.length, j + 4); k++) {
      if (norm(motor[k].texto) === alvo) { achou = k; break; }
    }
    if (achou >= 0) {
      pares.push([motor[achou], g]);
      j = achou + 1;
    } else {
      pares.push([null, g]);
    }
  }
  return pares;
}

function transicoesDe(valores) {
  const out = [];
  let ant;
  let antesMud;
  let tem = false;
  valores.forEach((v, i) => {
    if (i === 0) { out.push('mantem'); ant = v; return; }
    let t = v === ant ? 'mantem' : tem && v === antesMud ? 'alterna' : 'muda';
    if (t !== 'mantem') { antesMud = ant; tem = true; }
    out.push(t);
    ant = v;
  });
  return out;
}

const tot = {
  frases: 0, naoAlinhadas: 0,
  funcao: Object.fromEntries(FUNCOES.map((f) => [f, { vp: 0, fp: 0, fn: 0 }])),
  dominante: [0, 0], subtipo: [0, 0], focalizador: [0, 0], transicaoFoco: [0, 0], modo: [0, 0],
};
const erros = [];

const arquivos = readdirSync(pasta).filter((f) => f.endsWith('.json')).sort();
if (!arquivos.length) {
  console.error(`Nenhum gabarito em ${pasta}`);
  process.exit(1);
}

for (const arq of arquivos) {
  const gab = JSON.parse(readFileSync(join(pasta, arq), 'utf8'));
  const r = analisar(gab.texto, { personagens: args.includes('--sem-personagens') ? [] : gab.personagens || [] });
  const pares = alinhar(r.frases, gab.frases);
  const transGab = transicoesDe(gab.frases.map((g) => g.focalizador || null));
  const transMot = transicoesDe(pares.map(([m]) => (m ? m.funcoes.focalizar.quem || null : undefined)));

  pares.forEach(([m, g], i) => {
    tot.frases++;
    if (!m) {
      tot.naoAlinhadas++;
      erros.push({ arq, frase: g.texto, erro: 'segmentação diferente' });
      return;
    }
    for (const f of FUNCOES) {
      const prev = m.funcoes[f].ativo;
      const real = g.funcoes.includes(f);
      const c = tot.funcao[f];
      if (prev && real) c.vp++;
      else if (prev && !real) { c.fp++; erros.push({ arq, frase: g.texto, erro: `${f}: sobrou` }); }
      else if (!prev && real) { c.fn++; erros.push({ arq, frase: g.texto, erro: `${f}: faltou` }); }
    }
    tot.dominante[1]++;
    if (m.dominante === g.dominante) tot.dominante[0]++;
    else erros.push({ arq, frase: g.texto, erro: `dominante ${m.dominante}, gabarito ${g.dominante}` });

    // subtipo da função dominante (só quando a dominante bate)
    if (g.subtipo && m.dominante === g.dominante) {
      tot.subtipo[1]++;
      const sub = m.funcoes[m.dominante]?.subtipo;
      if (sub === g.subtipo) tot.subtipo[0]++;
      else erros.push({ arq, frase: g.texto, erro: `subtipo ${sub}, gabarito ${g.subtipo}` });
    }
    if (m.tipo === 'narracao') {
      tot.focalizador[1]++;
      if ((m.funcoes.focalizar.quem || null) === (g.focalizador || null)) tot.focalizador[0]++;
      else erros.push({ arq, frase: g.texto, erro: `foco ${m.funcoes.focalizar.quem}, gabarito ${g.focalizador}` });
    }
    tot.transicaoFoco[1]++;
    if (transMot[i] === transGab[i]) tot.transicaoFoco[0]++;

    if (g.funcoes.includes('interiorizar') && g.modo) {
      tot.modo[1]++;
      if (m.funcoes.interiorizar.modo === g.modo) tot.modo[0]++;
      else erros.push({ arq, frase: g.texto, erro: `modo ${m.funcoes.interiorizar.modo}, gabarito ${g.modo}` });
    }
  });
}

const pct = ([a, b]) => (b ? `${((100 * a) / b).toFixed(0)}%`.padStart(5) + `  (${a}/${b})` : '   —');
const linhas = [];
linhas.push(`Gabarito: ${arquivos.length} arquivos, ${tot.frases} frases (${tot.naoAlinhadas} com segmentação diferente)`);
linhas.push('');
linhas.push('Função          Precisão  Cobertura   F1');
const porFuncao = {};
for (const f of FUNCOES) {
  const { vp, fp, fn } = tot.funcao[f];
  const p = vp + fp ? vp / (vp + fp) : null;
  const c = vp + fn ? vp / (vp + fn) : null;
  const f1 = p != null && c != null && p + c ? (2 * p * c) / (p + c) : null;
  porFuncao[f] = { precisao: p, cobertura: c, f1, vp, fp, fn };
  const fmt = (x) => (x == null ? '    —' : `${(100 * x).toFixed(0)}%`.padStart(5));
  linhas.push(`${f.padEnd(15)} ${fmt(p)}     ${fmt(c)}     ${fmt(f1)}`);
}
const f1s = Object.values(porFuncao).map((x) => x.f1).filter((x) => x != null);
const f1Medio = f1s.reduce((a, b) => a + b, 0) / (f1s.length || 1);
linhas.push(`${'média'.padEnd(15)}                     ${`${(100 * f1Medio).toFixed(0)}%`.padStart(5)}`);
linhas.push('');
linhas.push(`Dominante certa ........ ${pct(tot.dominante)}`);
linhas.push(`Subtipo da dominante ... ${pct(tot.subtipo)}`);
linhas.push(`Focalizador certo ...... ${pct(tot.focalizador)}`);
linhas.push(`Transição de foco ...... ${pct(tot.transicaoFoco)}`);
linhas.push(`Modo de interiorização . ${pct(tot.modo)}`);
console.log(linhas.join('\n'));

if (mostrarErros) {
  console.log('\nErros:');
  for (const e of erros) console.log(`  [${e.arq}] ${e.erro} — "${e.frase}"`);
}
if (saidaJson) {
  writeFileSync(saidaJson, JSON.stringify({ data: new Date().toISOString(), arquivos, totais: tot, porFuncao, f1Medio, erros }, null, 1));
  console.log(`\nRelatório salvo em ${saidaJson}`);
}
