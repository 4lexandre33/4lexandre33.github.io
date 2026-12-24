/**
 * v5.47 · P17-D-01: gera docs/desenvolvimento/RELATORIO_FINAL.md a partir dos arquivos de estado. Cada número vem com o
 * comando que o reproduz e o arquivo de onde foi lido. `--verificar` não escreve: compara com o arquivo existente e sai
 * com código 1 se divergir.
 */
import { readFileSync, writeFileSync } from 'node:fs';
const R = new URL('../../', import.meta.url); const ler = (p) => JSON.parse(readFileSync(new URL(p, R), 'utf8'));
const pkg = ler('package.json'); const est = ler('docs/desenvolvimento/ESTADO_IMPLEMENTACAO.json'); const G = ler('docs/desenvolvimento/GRAFO_TAREFAS.json');
const bl = ler('docs/desenvolvimento/BENCHMARK_LITERARIO.json'); const ab = ler('docs/desenvolvimento/AB_DIVERSIDADE.json'); const cm = ler('docs/desenvolvimento/CEM_MIL.json'); const es = ler('docs/desenvolvimento/ESCALA_SEMANTICA.json');
const T = G.tarefas || G; const concl = T.filter((t) => ['concluida', 'concluída'].includes(t.estado)).length;
const blv = bl.versoes.find((v) => v.versao === pkg.version) || bl.versoes.at(-1);
const L = (numero, valor, comando, fonte) => `| ${numero} | ${valor} | \`${comando}\` | ${fonte} |`;
const md = `# Relatório final — Motor narrativo v${pkg.version}

Cada número abaixo vem com o comando que o reproduz e o arquivo onde ele está registrado. Este arquivo é gerado por \`node tools/desenvolvimento/gerar-relatorio-final.mjs\`, e \`--verificar\` confere que ele bate com os arquivos de estado.

## Grafo de tarefas

| número | valor | comando | fonte |
|---|---|---|---|
${L('tarefas concluídas', `${concl} / ${T.length}`, 'node tools/desenvolvimento/calcular-progresso.mjs', 'docs/desenvolvimento/GRAFO_TAREFAS.json')}
${L('requisitos satisfeitos', `${est.requisitosSatisfeitos} / ${est.requisitos} (${est.progressoPorRequisitos}%)`, 'node tools/desenvolvimento/calcular-progresso.mjs', 'docs/desenvolvimento/ESTADO_IMPLEMENTACAO.json')}
${L('conclusão integral', concl === T.length && est.requisitosSatisfeitos === est.requisitos ? 'sim' : 'não', 'node tools/desenvolvimento/verificar-conclusao.mjs', 'saída do comando')}

## Texto e qualidade

| número | valor | comando | fonte |
|---|---|---|---|
${L('medidas dentro da faixa humana (Machado)', `${blv.dentro} / ${blv.total}`, 'node tools/benchmark-literario.mjs', 'docs/desenvolvimento/BENCHMARK_LITERARIO.json')}
${L('diversidade, v4.7 → atual (mesmo avaliador)', `${ab.v47.media} → ${ab.atual.media}`, 'node tools/ab-diversidade.mjs <engine/src da v4.7>', 'docs/desenvolvimento/AB_DIVERSIDADE.json')}
${L('texto idêntico ao de antes da divisão dos arquivos', 'hashes 42679861 e e5e3447f', 'npx vitest run tests/integracao/arquitetura.test.js', 'tests/integracao/arquitetura.test.js')}

## Escala

| número | valor | comando | fonte |
|---|---|---|---|
${L('capítulos no modo semântico', `${es.maiorTesteRegistrado.toLocaleString('pt-BR')} em ${(es.tabela.at(-1).ms / 1000).toFixed(1).replace('.', ',')} s`, 'node tools/escala-semantica.mjs', 'docs/desenvolvimento/ESCALA_SEMANTICA.json')}
${L('capítulos com texto numa obra (amostras inteiras)', `${cm.comTexto.capitulos.toLocaleString('pt-BR')} (${cm.comTexto.amostras.length} amostras)`, 'node tools/cem-mil.mjs', 'docs/desenvolvimento/CEM_MIL.json')}
${L('impedimentos registrados', String(cm.impedimentos.length), 'node tools/cem-mil.mjs', 'docs/desenvolvimento/CEM_MIL.json')}

## Testes

A suíte completa roda com \`npx vitest run\`. O número de testes de cada versão fica registrado em \`docs/desenvolvimento/PROGRESSO.md\`.

## Pendências

Estão em \`docs/desenvolvimento/LIMITACOES_CONHECIDAS.md\` e \`docs/desenvolvimento/BLOQUEIOS.md\`, cada item com dono e próximo passo.
`;
const arq = new URL('docs/desenvolvimento/RELATORIO_FINAL.md', R);
if (process.argv.includes('--verificar')) { const atual = readFileSync(arq, 'utf8'); if (atual !== md) { console.log('RELATORIO_FINAL.md diverge dos arquivos de estado'); process.exit(1); } console.log('RELATORIO_FINAL.md confere'); }
else { writeFileSync(arq, md); console.log(md.split('\n').filter((l) => l.startsWith('| ') && !l.startsWith('| número')).length, 'números'); }
