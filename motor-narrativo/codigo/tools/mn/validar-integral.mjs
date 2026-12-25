#!/usr/bin/env node
/**
 * MN-J03 · validação integral: os cinco cenários da matriz (MN-Q08) × três sementes × 30 capítulos, cada capítulo no
 * tamanho padrão do planejador (integral, sem `palavras`). Relata por semente:
 * - falhas: exceção da geração, erros de forma e críticos graves do avaliador, viradas que faltam;
 * - repetições: trigramas e 4-gramas repetidos (rep3/rep4 do avaliador), frases longas repetidas entre capítulos, títulos iguais;
 * - custos: tempo total, por capítulo, palavras por segundo e heap ao fim;
 * - capítulos bloqueados: capítulo que não saiu (exceção com código), que parou por falta de material (semMaterial) ou cujo
 *   corpo ficou abaixo de 40% da mediana da própria obra, ou que repete material (60% ou mais das frases longas já saíram antes).
 *   node tools/mn/validar-integral.mjs [--capitulos 30] [--sementes a,b,c] [--cenarios id,id] [--json saida.json] [--md saida.md]
 */
const RAIZ = new URL('../../', import.meta.url).pathname;
const corpoDe = (t) => String(t).split('\n').filter((l) => { const x = l.trim(); return x && (/[.!?…»"”:)]$/.test(x) || x.split(/\s+/).length > 8); }).join('\n');
const mediana = (a) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : 0; };

export function cenariosJ03(M, F) {
  return [
    { id: 'relogios-realista', op: { pacote: F.pacoteCidadeDosRelogios(M), genero: 'realista' } },
    { id: 'relogios-terror', op: { pacote: F.pacoteCidadeDosRelogios(M), genero: 'terror' } },
    { id: 'mares-dois-protagonistas', op: { pacote: F.pacoteMaresDeVidro(M) } },
    { id: 'jujutsu-fantasia', op: { universo: 'jujutsu', genero: 'fantasia' } },
    { id: 'ilhas-realista', op: { universo: 'ilhas-de-sal', genero: 'realista' } },
  ];
}

export function validarObra(M, o, { ms = 0 } = {}) {
  const caps = o.capitulos || []; const palavras = caps.map((c) => M.palavrasDoCorpo(c.texto)); const med = mediana(palavras);
  const q = M.avaliarQualidade(caps.map((c) => corpoDe(c.texto)).join('\n\n'));
  const vistas = new Map(); let frasesRepetidas = 0; const exemplos = [];
  const fracRepetida = caps.map((c, i) => { let n = 0, rep = 0; for (const f of corpoDe(c.texto).split(/(?<=[.!?…])\s+/)) { if (f.split(/\s+/).length < 8) continue; n++; const k = f.trim().toLowerCase(); if (vistas.has(k) && vistas.get(k) !== i) { rep++; frasesRepetidas++; if (exemplos.length < 3) exemplos.push(f.trim().slice(0, 120)); } else vistas.set(k, i); } return n ? rep / n : 0; });
  const titulos = caps.map((c) => String(c.titulo || '').replace(/^Cap[ií]tulo \d+ — /, '')); const titulosRepetidos = titulos.length - new Set(titulos).size;
  const bloqueados = caps.map((c, i) => (c.semMaterial ? { capitulo: i + 1, motivo: 'sem material novo' } : fracRepetida[i] >= 0.6 ? { capitulo: i + 1, motivo: `repete material: ${Math.round(100 * fracRepetida[i])}% das frases longas já saíram antes` } : med && palavras[i] < 0.4 * med ? { capitulo: i + 1, motivo: `corpo de ${palavras[i]} palavras (mediana ${med})` } : null)).filter(Boolean);
  let faltando = null; if (caps.some((c) => (c.propp || []).length)) try { faltando = M.relatorioDeViradas(o).faltando; } catch { faltando = null; } /* o planejador genérico não registra plano de cenas: viradas não se aplicam */
  const total = palavras.reduce((a, b) => a + b, 0);
  return {
    capitulos: caps.length,
    falhas: { excecao: null, errosDeForma: q.erros.reduce((a, e) => a + e.n, 0), criticosGraves: q.criticos.graves, criticosMedios: q.criticos.medias, viradasFaltando: faltando, nota: q.nota },
    repeticoes: { rep3: q.medidas.rep3, rep4: q.medidas.rep4, frasesRepetidas, exemplos, titulosRepetidos },
    custos: { ms: Math.round(ms), msPorCapitulo: caps.length ? Math.round(ms / caps.length) : null, palavras: total, palavrasPorSegundo: ms ? Math.round((1000 * total) / ms) : null, heapMB: Math.round(process.memoryUsage().heapUsed / 1048576) },
    bloqueados,
  };
}

export async function validarIntegral({ M: Mx, capitulos = 30, sementes = ['j03a', 'j03b', 'j03c'], cenarios: soIds = null, extra = {} } = {}) {
  const M = Mx || (await import(RAIZ + 'engine/src/index.js')); const F = await import(RAIZ + 'tools/mn/fixtures.mjs');
  const linhas = [];
  for (const c of cenariosJ03(M, F).filter((x) => !soIds || soIds.includes(x.id))) for (const semente of sementes) {
    const t0 = performance.now(); let o = null, erro = null;
    try { o = M.escreverObra({ ...c.op, semente, capitulos, ...extra }); } catch (e) { erro = e; }
    const ms = performance.now() - t0;
    if (erro) { linhas.push({ cenario: c.id, semente, capitulos: 0, falhas: { excecao: `${erro.codigo || erro.name}: ${String(erro.message).slice(0, 160)}` }, repeticoes: null, custos: { ms: Math.round(ms) }, bloqueados: [{ capitulo: erro.diagnostico?.capitulo ?? null, motivo: erro.codigo || 'exceção' }] }); continue; }
    linhas.push({ cenario: c.id, semente, ...validarObra(M, o, { ms }) });
  }
  const resumo = { execucoes: linhas.length, comExcecao: linhas.filter((l) => l.falhas.excecao).length, capitulosBloqueados: linhas.reduce((a, l) => a + l.bloqueados.length, 0), errosDeForma: linhas.reduce((a, l) => a + (l.falhas.errosDeForma || 0), 0), criticosGraves: linhas.reduce((a, l) => a + (l.falhas.criticosGraves || 0), 0), frasesRepetidas: linhas.reduce((a, l) => a + (l.repeticoes?.frasesRepetidas || 0), 0) };
  return { capitulos, sementes, linhas, resumo };
}

export function relatorioMarkdown(r) {
  const L = [`# MN-J03 · validação integral (${r.capitulos} capítulos × ${r.sementes.length} sementes por cenário)`, '',
    `Execuções: ${r.resumo.execucoes}. Com exceção: ${r.resumo.comExcecao}. Capítulos bloqueados: ${r.resumo.capitulosBloqueados}. Erros de forma: ${r.resumo.errosDeForma}. Críticos graves: ${r.resumo.criticosGraves}. Frases longas repetidas entre capítulos: ${r.resumo.frasesRepetidas}.`, '',
    '| cenário | semente | caps | palavras | nota | erros de forma | graves | viradas faltando | rep3 | rep4 | frases repetidas | títulos repetidos | ms/cap | palavras/s | heap MB | bloqueados |', '|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|'];
  for (const l of r.linhas) { if (l.falhas.excecao) { L.push(`| ${l.cenario} | ${l.semente} | 0 | — | — | — | — | — | — | — | — | — | — | — | — | exceção: ${l.falhas.excecao} |`); continue; }
    L.push(`| ${l.cenario} | ${l.semente} | ${l.capitulos} | ${l.custos.palavras} | ${l.falhas.nota} | ${l.falhas.errosDeForma} | ${l.falhas.criticosGraves} | ${l.falhas.viradasFaltando == null ? 'n/a' : l.falhas.viradasFaltando.join(', ') || '—'} | ${l.repeticoes.rep3} | ${l.repeticoes.rep4} | ${l.repeticoes.frasesRepetidas} | ${l.repeticoes.titulosRepetidos} | ${l.custos.msPorCapitulo} | ${l.custos.palavrasPorSegundo} | ${l.custos.heapMB} | ${l.bloqueados.length ? `${l.bloqueados.length}: a partir do ${l.bloqueados[0].capitulo} (${l.bloqueados[0].motivo})` : '—'} |`); }
  return L.join('\n') + '\n';
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const a = process.argv.slice(2); const v = (k) => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : null; };
  const r = await validarIntegral({ capitulos: Number(v('--capitulos') || 30), sementes: v('--sementes')?.split(',') || undefined, cenarios: v('--cenarios')?.split(',') || null });
  const fs = await import('node:fs'); if (v('--json')) fs.writeFileSync(v('--json'), JSON.stringify(r, null, 1)); if (v('--md')) fs.writeFileSync(v('--md'), relatorioMarkdown(r)); console.log(relatorioMarkdown(r));
}
