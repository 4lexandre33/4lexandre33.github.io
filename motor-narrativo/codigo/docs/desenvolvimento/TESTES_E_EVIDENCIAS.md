# Testes e evidências

| Arquivo | O que prova |
|---|---|
| `tests/integracao/grafo-tarefas.test.js` | inventário, grafo sem ciclos e sem órfãos, cobertura documental de 100%, recusa de conclusão sem evidência |
| `tests/regressao/linha-de-base.test.js` | determinismo, isolamento entre obras intercaladas, modo leve igual, segundo universo (propriedades da v4.0 que não podem regredir) |
| `tests/adversariais/defeitos-v4.test.js` | BUG-001 a BUG-019 corrigidos; núcleo autoritativo (exceções declarativas, tentativas, recusas, projeção só leitura) |
| `tests/adversariais/defeitos-v4-arquiteturais.test.js` | BUG-020 a BUG-036: `it.fails` = defeito ainda presente; vira `it` quando corrigido |
| `tests/propriedades/matematica.test.js` | máximo/mínimo com 1 milhão de valores, softmax estável e com zero para inválidos, sorteio, normalização |
| `engine/test/motor.test.js` | suíte histórica (v1 a v4.0) |

Evidências por tarefa ficam em `GRAFO_TAREFAS.json` (campo `evidencias`), conferidas por `verificar-evidencias.mjs`.
| `tests/persistencia/armazenamento.test.js` | contrato dos adaptadores (memória, arquivos), recuperação de lote interrompido, LRU, índices do núcleo, checkpoint do núcleo, persistência e leitura de capítulos arquivados |

