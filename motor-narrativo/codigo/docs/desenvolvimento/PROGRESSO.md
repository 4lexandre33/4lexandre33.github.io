# Progresso da implementação da especificação mestra (v4.0 → v6.0+)

O estado autoritativo é `GRAFO_TAREFAS.json` (146 tarefas) e `REQUISITOS.json` (194 requisitos). Os números abaixo saem de `tools/desenvolvimento/calcular-progresso.mjs`; progresso é contado por **requisito satisfeito**, não por tarefa marcada.

## Incremento 2 · 2026-12-13 · v4.2.0 · P01 fechada, P02 iniciada (armazenamento, índices, checkpoint do núcleo)

**Concluídas:** P01-B, P01-C, P01-D, P01-E, P01-F, P01-G, BUG-021, P02-A. **Validadas (falta dependência):** P02-C, P02-E. **Integrada:** P02-B. **Implementada:** P02-D (só o núcleo).

**Transações em todos os subsistemas (P01-B).** Nova auditoria de transação (`auditarTransacoes`) compara a pegada de cada subsistema antes e depois de cada candidato recusado. Antes da correção: o contexto da prosa mudava em 82% dos candidatos recusados, o núcleo recebia eventos definitivos de candidatos (conhecimento e relações) e o diálogo mudava de estado. Agora: zero vazamentos em prosa, personagens, enredo, afeto, agentes, núcleo (eventos e entidades), diálogo e mundo. Mecanismos: cópia e restauração do contexto da prosa; diário do candidato (desfaz conhecimento, relações nos agentes, registro); emissões feitas dentro de um candidato viram transacionais; instantâneo e restauração da conversa. Decisão registrada: o avanço de tópico depois de um candidato recusado é escolha do discurso (não repetir o tópico que falhou), não vazamento — restaurá-lo baixou a relevância de 97,1 para 95,2.
**Identidade (P01-C).** Na geração, o objeto do núcleo nasce da instância do mundo, não do par lugar+nome.
**Inventário (P01-D).** Propriedade legal × posse física × contenção (com capacidade) × equipamento × destruição; recipiente carregado leva o conteúdo; emprestar e devolver; objeto destruído não pode ser pego. Impossibilidades físicas (existe, portador, cabe) são restrições obrigatórias.
**Percepção (P01-F, BUG-021).** Testemunha não aprende o que não é observável (um saber íntimo) nem se está morta.
**Armazenamento (P02-A/B).** Interface única com três adaptadores: memória, arquivos (escrita atômica por arquivo temporário e rename, lote com diário recuperado na abertura) e IndexedDB (verificado no navegador), mais cache LRU. A obra grava capítulos arquivados e salvamentos no adaptador (`opcoes.armazenamento`, `persistir()`, `lerCapitulo(n)`). Decisão: OPFS e SQLite WASM não foram adotados; IndexedDB cobre o navegador e arquivos cobrem o Node.
**Índices (P02-C).** Eventos por capítulo, por entidade e por id no núcleo; a obra deixou de varrer o histórico por capítulo.
**Checkpoint do núcleo (P02-D, parcial).** Estado completo do núcleo com hash; restaurar não reprocessa e continua igual; corrupção e transação aberta são recusadas. A obra ainda retoma regenerando (BUG-030): os outros subsistemas não têm checkpoint.
**Correção encontrada no caminho:** frase inserida pela revisão saía sem ponto de vista (defeito da v3.5, exposto pela mudança).

**A/B (mesmo avaliador, 8 capítulos × 6 sementes, duas amostras):** avaliador novo 87,94 → 87,81 e 88,39 → 88,18; antigo 88,48 → 88,31 e 88,77 → 88,77; multidimensional 90,37 → 90,31 e 90,31 → 90,29; diálogos +0,6 nas duas; emoção +0,3 e +0,95; diversidade 83,16 → 83,21 e 84,27 → 83,44; erros gramaticais por mil 0,008 → 0,004 e 0 → 0,008. É o custo medido de fechar os vazamentos (candidatos recusados antes deixavam variação acidental); diálogos e emoção melhoraram.

**Testes:** 264 passando, 14 falhas esperadas (defeitos arquiteturais abertos). Site: IndexedDB verificado.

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
