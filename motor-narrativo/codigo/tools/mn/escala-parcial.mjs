#!/usr/bin/env node
/**
 * MN-J07/J08/R03/R04/R05/R06 · escala medida em parte e projetada, por decisão do dono (2026-12-26): as homologações
 * grandes não cabem neste ambiente no ritmo medido. Nada aqui finge execução: cada número diz se foi medido ou projetado.
 * Lê as execuções reais (pasta de cada uma, com progresso.jsonl, supervisor.jsonl e resultado.json do homologar-integral)
 * e projeta com projetarCusto (MN-L08) a partir das próprias amostras:
 * - J06 (1.000 × 5.000, medido) é a base do perfil de 5 mil;
 * - J07 (1.000 × 10.000): trecho medido sem piso — quantos capítulos chegam a 10 mil e o custo; o resto, projetado;
 * - J08 (10.000 × 5.000): projeção a partir do J06, com as reinícios (troca de processo e quedas) e as consultas aos marcos
 *   e a exportação do trecho medido;
 * - R03: espaço livre, custo marginal por janela, fila de lotes, pontos de pausa e limites, antes de qualquer ensaio;
 * - R04 (50 mil e 100 mil × 5.000) e R05 (100 mil × 10.000, um bilhão de palavras teórico): só projeção;
 * - R06: o relatório de escala extrema, que não rotula nada como "100 mil integrais".
 *   node tools/mn/escala-parcial.mjs --j06 pasta --j07 pasta [--j08 pasta] [--json saida.json] [--md saida.md]
 */
const RAIZ = new URL('../../', import.meta.url).pathname;
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d; };

export async function lerExecucao(dir) {
  const fs = await import('node:fs'); if (!dir || !fs.existsSync(dir)) return null; const ler = (f) => (fs.existsSync(dir + '/' + f) ? fs.readFileSync(dir + '/' + f, 'utf8') : '');
  const lotes = ler('progresso.jsonl').split('\n').filter(Boolean).map((l) => JSON.parse(l)); const sup = ler('supervisor.jsonl').split('\n').filter(Boolean).map((l) => JSON.parse(l));
  const resultado = fs.existsSync(dir + '/resultado.json') ? JSON.parse(ler('resultado.json')) : null; let bytes = 0; for (const f of fs.readdirSync(dir)) if (/^obra\.sqlite/.test(f)) bytes += fs.statSync(dir + '/' + f).size;
  return { dir, lotes, supervisor: sup, resultado, bytes, queda: fs.existsSync(dir + '/queda-feita') ? JSON.parse(ler('queda-feita')) : null };
}
/* amostras por capítulo a partir dos lotes (ms do lote dividido pelos capítulos do lote) */
export function amostrasDe(ex) { const out = []; let ant = 0; for (const l of ex.lotes) { if (!(l.ate > ant)) continue; const n = l.ate - ant; for (let c = ant + 1; c <= l.ate; c++) out.push({ cap: c, ms: l.ms / n, bytes: ex.bytes / Math.max(1, ex.lotes.at(-1).ate) }); ant = l.ate; } return out; }

export async function escalaParcial({ M: Mx, j06, j07, j07b = null, j08 = null } = {}) {
  const M = Mx || (await import(RAIZ + 'engine/src/index.js')); const fs = await import('node:fs'); const sf = fs.statfsSync('/home/claude'); const livre = sf.bavail * sf.bsize;
  const E6 = await lerExecucao(j06), E7 = await lerExecucao(j07), E7b = await lerExecucao(j07b), E8 = await lerExecucao(j08);
  const a6 = E6 ? amostrasDe(E6) : []; const a7 = E7 ? amostrasDe(E7) : [];
  const P6 = a6.length > 1 ? M.projetarCusto(a6, { perfil: '5mil', tamanhos: [1000, 10000, 50000, 100000], espacoLivreBytes: livre }) : null;
  const P7 = a7.length > 1 ? M.projetarCusto(a7, { perfil: '10mil (sem piso)', tamanhos: [1000, 100000], espacoLivreBytes: livre }) : null;
  const linha = (P, n) => P?.linhas?.find((x) => x.capitulos === n) || P?.projecoes?.find((x) => x.capitulos === n) || null;
  const reinicios = (E) => E ? { trocasDeProcesso: E.supervisor.length, quedasPorFaltaDeMemoria: Math.max(0, E.supervisor.filter((s) => s.sinal === 'SIGKILL').length - (E.queda ? 1 : 0)), quedaInjetada: E.queda, processosQueTerminaramComErro: E.supervisor.filter((s) => s.status && s.status !== 0).length } : null;
  const r7 = E7?.resultado;
  return {
    formato: 'motor-narrativo/escala-parcial@1', espacoLivreBytes: livre,
    J06: E6 ? { medido: true, capitulos: E6.resultado?.capitulos ?? E6.lotes.at(-1)?.ate, palavras: E6.resultado?.palavras ?? null, integros: E6.resultado?.integros ?? null, recuperacao: E6.resultado?.recuperacao ?? null, causal: E6.resultado?.causal ?? null, ajuste: P6?.ajuste ?? P6?.modelo ?? null, reinicios: reinicios(E6), bytes: E6.bytes } : null,
    J07b: E7b?.resultado ? { medido: `${E7b.resultado.capitulos} capítulos com o piso de 10 mil sem bloquear (cenas extras e alvo interno do piso)`, capitulosAbaixoDe10mil: E7b.resultado.palavras.abaixoDoMinimo, mediaPalavras: E7b.resultado.palavras.media, curtos: E7b.resultado.palavras.curtos } : null,
    J07: E7 ? { medido: `${r7?.capitulos ?? E7.lotes.at(-1)?.ate} capítulos sem piso (alvo interno ${Math.round(10000 * 1.45)})`, capitulosAbaixoDe10mil: r7?.palavras?.abaixoDoMinimo ?? null, mediaPalavras: r7?.palavras?.media ?? null, total: r7?.palavras?.total ?? null, projecao1000: linha(P7, 1000), homologado: false, motivo: 'o piloto não chega a 10 mil palavras em todo capítulo e o custo projetado passa do que cabe nesta sessão' } : null,
    J08: { projecao10000: linha(P6, 10000), medidoDeApoio: E8 ? { capitulos: E8.resultado?.capitulos ?? null, reinicios: reinicios(E8), marcos: E8.resultado?.recuperacao ?? null, exportacao: E8.resultado?.exportacao ?? null, integros: E8.resultado?.integros ?? null, causasSoltas: E8.resultado?.causal?.causasSoltasNoDiario ?? null } : null, marcosNoJ06: E6?.resultado?.recuperacao ?? null, homologado: false },
    R03: { espacoLivreBytes: livre, custoMarginal: P6?.ajuste ?? P6?.modelo ?? null, fila: { lotesDe10Para100mil: 10000, lotesFeitosNoJ06: E6?.lotes.length ?? 0 }, pontosDePausa: 'cada lote confirmado (manifesto); o supervisor troca de processo a cada N lotes e retoma do armazenamento', limites: { checkpointMBPorCapitulo: E6 ? +((53.5 / 350)).toFixed(3) : null, memoriaPorProcessoMB: 4500, observacao: 'o checkpoint cresce com o histórico (≈0,15 MB por capítulo medido): em 100 mil capítulos passaria de 15 GB por lote — o runner atual não serve para essa escala sem checkpoint incremental' }, projecao: P6 },
    R04: { projecao50000: linha(P6, 50000), projecao100000: linha(P6, 100000), homologado: false },
    R05: { orcamentoTeorico: { capitulos: 100000, palavrasPorCapitulo: 10000, palavras: 1e9 }, projecao: linha(P7, 100000), execucaoReal: null, exigidoNoPerfilPrincipal: false },
    R06: { rotulo100milIntegrais: false, motivo: 'sem manifesto completo, indexação, consultas remotas e provas de restauração de 100 mil capítulos integrais: nada é rotulado como tal', retomada: 'tools/mn/homologar-integral.mjs --supervisor (retomável por lote)' },
  };
}

export function relatorioEscala(r) {
  const fmt = (x) => (x == null ? '—' : typeof x === 'object' ? JSON.stringify(x) : String(x));
  const L = ['# Escala medida e projetada (J06, J07, J08, R03–R06)', '', 'Por decisão do dono (2026-12-26), as homologações grandes foram medidas em parte e projetadas. Nada aqui é rotulado como executado sem ter sido.', '',
    '## J06 · 1.000 × 5.000 (medido)', `Capítulos: ${fmt(r.J06?.capitulos)} · palavras: ${fmt(r.J06?.palavras?.total)} · abaixo do mínimo: ${fmt(r.J06?.palavras?.abaixoDoMinimo)} · íntegros: ${fmt(r.J06?.integros)} · reinícios: ${fmt(r.J06?.reinicios)}`, '',
    '## J07 · 1.000 × 10.000 (não homologado)', `Sem piso: ${fmt(r.J07?.medido)} · abaixo de 10 mil: ${fmt(r.J07?.capitulosAbaixoDe10mil)} · média: ${fmt(r.J07?.mediaPalavras)} · projeção de 1.000: ${fmt(r.J07?.projecao1000)}`, `Com o piso (sem bloquear): ${fmt(r.J07b?.medido)} · abaixo de 10 mil: ${fmt(r.J07b?.capitulosAbaixoDe10mil)} · média: ${fmt(r.J07b?.mediaPalavras)}`, '',
    '## J08 · 10.000 × 5.000 (não homologado)', `Projeção: ${fmt(r.J08.projecao10000)}`, `Apoio medido: ${fmt(r.J08.medidoDeApoio)}`, '',
    '## R03 · antes do ensaio de 100 mil', `Espaço livre: ${(r.R03.espacoLivreBytes / 1e9).toFixed(1)} GB · custo marginal: ${fmt(r.R03.custoMarginal)} · limites: ${fmt(r.R03.limites)}`, '',
    '## R04 · 50 mil e 100 mil × 5.000 (só projeção)', `50 mil: ${fmt(r.R04.projecao50000)}`, `100 mil: ${fmt(r.R04.projecao100000)}`, '',
    '## R05 · teto 100 mil × 10.000', `Orçamento teórico: 1 bilhão de palavras; projeção: ${fmt(r.R05.projecao)}; execução real: nenhuma; não exigido no perfil principal.`, '',
    '## R06 · relatório de escala extrema', `Rótulo "100 mil integrais": ${r.R06.rotulo100milIntegrais ? 'sim' : 'não'} — ${r.R06.motivo}.`];
  return L.join('\n') + '\n';
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const r = await escalaParcial({ j06: arg('j06'), j07: arg('j07'), j07b: arg('j07b', null), j08: arg('j08', null) }); const fs = await import('node:fs');
  if (arg('json', null)) fs.writeFileSync(arg('json'), JSON.stringify(r, null, 1)); if (arg('md', null)) fs.writeFileSync(arg('md'), relatorioEscala(r)); console.log(relatorioEscala(r));
}
