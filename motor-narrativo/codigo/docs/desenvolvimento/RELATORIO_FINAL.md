# Relatório final — Motor narrativo v5.102.0

Cada número abaixo vem com o comando que o reproduz e o arquivo onde ele está registrado. Este arquivo é gerado por `node tools/desenvolvimento/gerar-relatorio-final.mjs`, e `--verificar` confere que ele bate com os arquivos de estado.

## Grafo de tarefas

| número | valor | comando | fonte |
|---|---|---|---|
| tarefas concluídas | 1135 / 1139 | `node tools/desenvolvimento/calcular-progresso.mjs` | docs/desenvolvimento/GRAFO_TAREFAS.json |
| requisitos satisfeitos | 343 / 345 (99.4%) | `node tools/desenvolvimento/calcular-progresso.mjs` | docs/desenvolvimento/ESTADO_IMPLEMENTACAO.json |
| conclusão integral | não | `node tools/desenvolvimento/verificar-conclusao.mjs` | saída do comando |

## Texto e qualidade

| número | valor | comando | fonte |
|---|---|---|---|
| medidas dentro da faixa humana (Machado) | 9 / 12 | `node tools/benchmark-literario.mjs` | docs/desenvolvimento/BENCHMARK_LITERARIO.json |
| diversidade, v4.7 → atual (mesmo avaliador) | 79.67 → 80.978 | `node tools/ab-diversidade.mjs <engine/src da v4.7>` | docs/desenvolvimento/AB_DIVERSIDADE.json |
| texto idêntico ao de antes da divisão dos arquivos | hashes 42679861 e e5e3447f | `npx vitest run tests/integracao/arquitetura.test.js` | tests/integracao/arquitetura.test.js |

## Escala

| número | valor | comando | fonte |
|---|---|---|---|
| capítulos no modo semântico | 100.000 em 8,2 s | `node tools/escala-semantica.mjs` | docs/desenvolvimento/ESCALA_SEMANTICA.json |
| capítulos com texto numa obra (amostras inteiras) | 2.000 (6 amostras) | `node tools/cem-mil.mjs` | docs/desenvolvimento/CEM_MIL.json |
| impedimentos registrados | 3 | `node tools/cem-mil.mjs` | docs/desenvolvimento/CEM_MIL.json |

## Testes

A suíte completa roda com `npx vitest run`. O número de testes de cada versão fica registrado em `docs/desenvolvimento/PROGRESSO.md`.

## Pendências

Estão em `docs/desenvolvimento/LIMITACOES_CONHECIDAS.md` e `docs/desenvolvimento/BLOQUEIOS.md`, cada item com dono e próximo passo.
