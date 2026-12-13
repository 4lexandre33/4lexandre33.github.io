# Progresso da implementação da especificação mestra (v4.0 → v6.0+)

O estado autoritativo é `GRAFO_TAREFAS.json` (146 tarefas) e `REQUISITOS.json` (194 requisitos). Os números abaixo saem de `tools/desenvolvimento/calcular-progresso.mjs`; progresso é contado por **requisito satisfeito**, não por tarefa marcada.

## Incremento 1 · 2026-12-13 · v4.1.0 · P00 completa, P01 (defeitos críticos do núcleo)

**Tarefas concluídas:** P00-A, P00-B, P00-C, P00-D, P01-A e as correções BUG-001 a BUG-019 (todas com teste).
**Em andamento (integradas, falta o resto do escopo):** P01-B, P01-C, P01-D, P01-F; P01-E validada (fecha quando P01-B fechar); BUG-029 implementado (Top-K) sem índice invertido; P15-B implementada.

**Arquivos adicionados:** `engine/src/matematica.js`; `tools/desenvolvimento/` (inventário, definição e construção do grafo, validadores, prontas, progresso, visual, evidências, conclusão, dependências, atualização de tarefa, relatórios); `tests/adversariais/defeitos-v4.test.js`, `tests/adversariais/defeitos-v4-arquiteturais.test.js`, `tests/regressao/linha-de-base.test.js`, `tests/integracao/grafo-tarefas.test.js`, `tests/propriedades/matematica.test.js`; `docs/desenvolvimento/*`; `docs/benchmarks/linha-de-base-auditoria-v4.0.json`.
**Arquivos modificados:** `nucleo.js`, `memoria.js`, `limites.js`, `obra.js`, `criticas.js`, `pontuacao.js`, `criatividade.js`, `analiseobra.js`, `arcos.js`, `escritor.js`, `index.js`, site (teto de capítulos), `engine/test/motor.test.js` (um teste antigo afirmava o defeito BUG-007).

**Correções (causa, não sintoma):**
- Núcleo autoritativo: operador desconhecido lança erro claro; operadores novos passam por `registrarAcao` com condições e efeitos validados; evento com restrição obrigatória violada não entra no histórico (vai para `rejeitados` como ação rejeitada); estados de ação (confirmada, tentada, fracassada, rejeitada) e efeitos de fracasso; exceções declarativas por marca (ex.: morto-vivo), registradas no evento.
- Transação: as ações da mesma transação enxergam os efeitos das anteriores (morrer→mover recusado; ferir→curar aceito); descartar apaga as entidades criadas pelo candidato e devolve o contador de IDs.
- Identidade: `criarEntidade` sempre cria ID novo; papéis aceitam IDs diretamente.
- Inventário: o que a pessoa carrega vai junto quando ela se move (antes, a posse sumia).
- Epistemologia: desmentir para A não derruba a crença de B no grafo.
- Histórico e relações só leitura (pop, atribuição e delete lançam erro); projeção só leitura por fora; leitura rápida interna sem proxy.
- Memória: pendências não envelhecem nem são arquivadas; canal obrigatório de pendências no resultado; Top-K parcial; máximo sem espalhar 150 mil argumentos.
- Salvamento: validação estrutural (versão, configuração, um hash por capítulo gerado, hashes bem formados); capítulos paginados salvam o hash real e retomam.
- Limites inteiros recusam frações; capítulos aceitam inteiros de 1 a 10 milhões (antes, teto 1.000), com erro claro para valores inválidos.
- Meta de palavras curta reduz o número de cenas do capítulo (1.000 palavras: 2.056 → menos de 1.400).
- Crítico semântico só aponta contradição quando as propriedades opostas são da mesma entidade.
- Continuidade: "X morreu… X age" é detectado no texto mesmo sem metadados (restrição obrigatória); sem metadados, a dimensão tem cobertura parcial e não chega a 100.
- Matemática: máximo/mínimo seguros, normalização e softmax estável; os testes de propriedade acharam um defeito no próprio utilitário (sentinela confundida com 0), corrigido.

**Regressão:** o texto do piloto é idêntico ao da v4.0 (hash de todos os capítulos, sementes p, gojo, s5); tempo igual ou menor. Suíte: 245 testes passando e 15 falhas esperadas (`it.fails`) que documentam os defeitos arquiteturais ainda abertos (BUG-020 a 036).

**Próximas tarefas prontas:** `node tools/desenvolvimento/listar-tarefas-prontas.mjs`.
