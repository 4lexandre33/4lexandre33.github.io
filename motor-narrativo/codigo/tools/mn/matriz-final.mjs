#!/usr/bin/env node
/**
 * MN-J09 · matriz final por requisito e evidência, e relatório por versão, modo e semente com custos, riscos e falhas
 * remanescentes. Lê o grafo (GRAFO_TAREFAS.json, REQUISITOS.json) e os registros das execuções (J03, J06, escala parcial,
 * L07, 100 mil passos de estado, A/B da dramaturgia, K01, K03). Não inventa número: o que não tem registro sai como "—".
 *   node tools/mn/matriz-final.mjs [--json saida.json] [--md saida.md]
 */
const RAIZ = new URL('../../', import.meta.url).pathname;
const D = RAIZ + 'docs/desenvolvimento/';

export async function montarMatrizFinal() {
  const fs = await import('node:fs'); const ler = (f) => (fs.existsSync(D + f) ? JSON.parse(fs.readFileSync(D + f, 'utf8')) : null);
  const G = ler('GRAFO_TAREFAS.json'); const R = ler('REQUISITOS.json'); const pkg = JSON.parse(fs.readFileSync(RAIZ + 'package.json', 'utf8'));
  const porId = new Map(G.tarefas.map((t) => [t.id, t])); const mn = G.tarefas.filter((t) => t.programa === 'MN');
  const requisitos = R.requisitos.filter((r) => r.tarefas.some((t) => porId.get(t)?.programa === 'MN')).map((r) => {
    const ts = r.tarefas.map((id) => porId.get(id)).filter(Boolean);
    const estado = ts.every((t) => t.estado === 'concluida') ? 'satisfeito' : ts.every((t) => ['concluida', 'dispensada'].includes(t.estado)) ? 'satisfeito com dispensa' : 'não satisfeito';
    return { id: r.id, titulo: r.titulo, estado, tarefas: ts.map((t) => ({ id: t.id, estado: t.estado, evidencias: t.evidencias || [], ...(t.dispensa ? { dispensa: t.dispensa } : {}) })) };
  });
  /* por versão, modo e semente: das execuções registradas */
  const execucoes = [];
  const j03 = ler('VALIDACAO_J03.json'); if (j03) for (const l of j03.linhas) execucoes.push({ versao: '5.73', modo: `integral ${j03.capitulos} caps · ${l.cenario}`, semente: l.semente, custo: l.custos ? `${l.custos.msPorCapitulo} ms/cap · ${l.custos.heapMB} MB` : '—', falhas: l.falhas?.excecao || `erros de forma ${l.falhas?.errosDeForma ?? '—'}, graves ${l.falhas?.criticosGraves ?? '—'}`, bloqueados: l.bloqueados?.length ?? '—' });
  const esc = ler('ESCALA_PARCIAL.json'); if (esc?.J06) execucoes.push({ versao: '5.77', modo: 'integral 1.000 × 5.000 (J06)', semente: 'j06', custo: esc.J06.ajuste ? `a=${esc.J06.ajuste.a} ms, b=${esc.J06.ajuste.b} ms/cap` : '—', falhas: `abaixo do mínimo ${esc.J06.palavras?.abaixoDoMinimo ?? '—'}; quedas por memória ${esc.J06.reinicios?.quedasPorFaltaDeMemoria ?? '—'}`, bloqueados: 0 });
  if (esc?.J07) execucoes.push({ versao: '5.77', modo: 'parcial 10.000 por capítulo sem piso (J07)', semente: 'j07', custo: esc.J07.projecao1000 ? `1.000 caps ~${esc.J07.projecao1000.horas} h (projeção)` : '—', falhas: `abaixo de 10 mil: ${esc.J07.capitulosAbaixoDe10mil ?? '—'}`, bloqueados: '—' });
  const l07 = ler('MEDICAO_L07.json'); if (l07) execucoes.push({ versao: '5.75', modo: 'custo por capítulo 2.000 caps (L07)', semente: 'l07', custo: `razão mediana ${l07.ultima?.razaoMediana} (15 execuções: ${l07.todas?.mediana})`, falhas: `${l07.todas?.acimaDoLimite} de ${l07.todas?.n} execuções acima de 1,2`, bloqueados: '—' });
  const cm = ler('CEM_MIL_ESTADO.json'); if (cm) { const u = cm.tabela.at(-1); execucoes.push({ versao: '5.76', modo: 'estado 100.000 passos (R02)', semente: 'r02', custo: `${u.ms} ms · ${u.heapMB} MB`, falhas: `ecos sem causa ${u.ecos - u.ecosConferidos}`, bloqueados: '—' }); }
  const riscos = [
    'Mundos inéditos pelo planejador genérico esgotam o material no capítulo 4–5 e repetem 60–75% das frases daí em diante; sem piso, o motor publica a repetição (J03).',
    'O gênero não muda o enredo genérico (J03); as metas de dimensão por gênero e a distância narrativa não mudam o texto do gerador atual (K01).',
    'Leitura cega com leitores reais dispensada (J05): a dramaturgia (G09) segue opcional, sem evidência de leitura.',
    'Calibração de preferências sem ganho confirmado em histórias separadas: tabela vazia (K01).',
    'Nenhum candidato de gramática ou léxico passou na comparação (K03).',
    'Custo por capítulo em obras longas no limite: mediana 1,12–1,17, com 5 de 15 execuções acima de 1,2 (L07).',
    'O checkpoint cresce ≈0,15 MB por capítulo: processos de 1.000 capítulos passam de 3 GB de memória e caem por falta de memória sem troca frequente de processo (J06).',
    'O piloto não chega a 10 mil palavras em todo capítulo (J07); 10.000 × 5.000, 50 mil e 100 mil capítulos não foram executados, só projetados (J08, R04, R05).',
  ];
  return { versao: pkg.version, gerado: new Date().toISOString(), resumo: { tarefas: mn.length, concluidas: mn.filter((t) => t.estado === 'concluida').length, dispensadas: mn.filter((t) => t.estado === 'dispensada').length, naoHomologadas: mn.filter((t) => t.estado === 'falhou').length, requisitos: requisitos.length, satisfeitos: requisitos.filter((r) => r.estado === 'satisfeito').length, comDispensa: requisitos.filter((r) => r.estado === 'satisfeito com dispensa').length }, requisitos, execucoes, riscos };
}

export function matrizMarkdown(m) {
  const L = [`# Matriz final do programa MN · v${m.versao}`, '', `Tarefas: ${m.resumo.concluidas} concluídas, ${m.resumo.dispensadas} dispensadas, ${m.resumo.naoHomologadas} não homologadas, de ${m.resumo.tarefas}. Requisitos: ${m.resumo.satisfeitos} satisfeitos e ${m.resumo.comDispensa} satisfeitos com dispensa, de ${m.resumo.requisitos}.`, '', '## Requisito × evidência', '', '| requisito | estado | tarefas (estado) | evidências |', '|---|---|---|---|'];
  for (const r of m.requisitos) L.push(`| ${r.id} · ${r.titulo} | ${r.estado} | ${r.tarefas.map((t) => `${t.id} (${t.estado})`).join(', ')} | ${r.tarefas.reduce((a, t) => a + t.evidencias.length, 0)} |`);
  L.push('', '## Por versão, modo e semente', '', '| versão | modo | semente | custo | falhas | bloqueados |', '|---|---|---|---|---|---|'); for (const e of m.execucoes) L.push(`| ${e.versao} | ${e.modo} | ${e.semente} | ${e.custo} | ${e.falhas} | ${e.bloqueados} |`);
  L.push('', '## Riscos e falhas remanescentes', '', ...m.riscos.map((r) => `- ${r}`)); return L.join('\n') + '\n';
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const m = await montarMatrizFinal(); const fs = await import('node:fs'); const i = (k) => process.argv.indexOf(k);
  if (i('--json') > 0) fs.writeFileSync(process.argv[i('--json') + 1], JSON.stringify(m, null, 1)); if (i('--md') > 0) fs.writeFileSync(process.argv[i('--md') + 1], matrizMarkdown(m)); console.log(JSON.stringify(m.resumo));
}
