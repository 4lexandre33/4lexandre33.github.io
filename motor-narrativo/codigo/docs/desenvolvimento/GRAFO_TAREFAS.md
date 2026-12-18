# Grafo de tarefas

Gerado de `GRAFO_TAREFAS.json` (417 tarefas). Diagrama completo em `GRAFO_TAREFAS.mmd`. Estados: pendente, pronta, em_implementacao, implementada, integrada, em_validacao, validada, concluida, bloqueada, falhou, requer_correcao, requer_migracao, requer_integracao, regressao_detectada, reaberta.

121 macrotarefas, 259 subtarefas e 37 correções de defeito. Cada tarefa tem descrição, prioridade, requisitos, dependências, invariantes, critérios de aceitação, testes obrigatórios, riscos, migração, rollback e complexidade (seção 6); o detalhe das subtarefas abertas está no fim deste arquivo.

## P00

| ID | Tarefa | Prior. | Compl. | Estado | Depende de | Evidências |
|---|---|---|---|---|---|---|
| P00-A | Inventário completo dos módulos | P0 | 3 | concluida | — | tests/integracao/grafo-tarefas.test.js › inventário dos módulos gera totais |
| P00-B | Grafo de tarefas, requisitos e rastreabilidade | P0 | 3 | concluida | P00-A | tests/integracao/grafo-tarefas.test.js › grafo sem ciclos; tests/integracao/grafo-tarefas.test.js › cobertura documental de 100% das seções; tests/integracao/grafo-tarefas.test.js › a ferramenta recusa concluir |
| P00-C | Linha de base e benchmarks reproduzidos | P0 | 3 | concluida | P00-A | tests/regressao/linha-de-base.test.js › determinismo em execuções isoladas; tests/regressao/linha-de-base.test.js › isolamento entre obras intercaladas; tests/regressao/linha-de-base.test.js › modo leve produz o mesmo texto |
| P00-D | Reprodução dos defeitos BUG-001…036 | P0 | 3 | concluida | P00-C | tests/adversariais/defeitos-v4.test.js › BUG-001; tests/adversariais/defeitos-v4-arquiteturais.test.js › BUG-036 |

## P01

| ID | Tarefa | Prior. | Compl. | Estado | Depende de | Evidências |
|---|---|---|---|---|---|---|
| P01-A | Núcleo autoritativo: evento inválido não confirma; operadores registrados | P0 | 6 | concluida | P00-D, P01-BUG-001, P01-BUG-002, P01-BUG-009 | tests/adversariais/defeitos-v4.test.js › exceção declarativa do universo; tests/adversariais/defeitos-v4.test.js › tentativa fracassada é acontecimento; tests/adversariais/defeitos-v4.test.js › BUG-009 |
| P01-B | Transações: projeção temporária, rollback de eventos e entidades | P0 | 6 | concluida | P01-A, P01-BUG-003, P01-BUG-004, P01-BUG-005 | tests/adversariais/defeitos-v4.test.js › candidato recusado não deixa marca em nenhum subsistema auditado; tests/adversariais/defeitos-v4.test.js › BUG-003; tests/adversariais/defeitos-v4.test.js › BUG-004; tests/adversariais/defeitos-v4.test.js › BUG-005 |
| P01-C | Identidade de entidades separada de nome e lugar | P0 | 2 | concluida | P01-A, P01-BUG-006 | tests/adversariais/defeitos-v4.test.js › BUG-006; tests/adversariais/defeitos-v4.test.js › identidade na geração vem da instância do mundo |
| P01-D | Inventário e propriedade (transporte, posse, propriedade, recipientes) | P0 | 2 | concluida | P01-B, P01-C, P01-BUG-007 | tests/adversariais/defeitos-v4.test.js › BUG-007; tests/adversariais/defeitos-v4.test.js › recipiente carregado leva o conteúdo; tests/adversariais/defeitos-v4.test.js › emprestar muda a posse e preserva a propriedade; tests/adversariais/defeitos-v4.test.js › objeto destruído não reaparece |
| P01-E | Histórico imutável encapsulado; reconstrução = estado | P0 | 2 | concluida | P01-B, P01-BUG-010 | tests/adversariais/defeitos-v4.test.js › BUG-010; tests/adversariais/defeitos-v4.test.js › projeção é somente leitura de fora |
| P01-F | Integridade epistemológica (revelar a A não muda B) | P0 | 2 | concluida | P01-B, P01-C, P01-BUG-008 | tests/adversariais/defeitos-v4.test.js › BUG-008; tests/adversariais/defeitos-v4.test.js › BUG-021 presença não é percepção |
| P01-G | Regressões críticas BUG-001…019 com testes | P0 | 3 | concluida | P01-A, P01-B, P01-C, P01-D, P01-E, P01-F | tests/adversariais/defeitos-v4.test.js › BUG-019; tests/regressao/linha-de-base.test.js › determinismo em execuções isoladas |
| P01-BUG-001 | Corrigir BUG-001: Personagem morto tenta se mover | P0 | 3 | concluida | P00-D | tests/adversariais/defeitos-v4.test.js › BUG-001 |
| P01-BUG-002 | Corrigir BUG-002: Personagem morto tenta abrir porta | P0 | 3 | concluida | P00-D | tests/adversariais/defeitos-v4.test.js › BUG-002 |
| P01-BUG-003 | Corrigir BUG-003: Morrer e mover na mesma transação | P0 | 3 | concluida | P00-D | tests/adversariais/defeitos-v4.test.js › BUG-003 |
| P01-BUG-004 | Corrigir BUG-004: Ferir e curar na mesma transação | P0 | 3 | concluida | P00-D | tests/adversariais/defeitos-v4.test.js › BUG-004 |
| P01-BUG-005 | Corrigir BUG-005: Criar entidade e descartar candidato | P0 | 3 | concluida | P00-D | tests/adversariais/defeitos-v4.test.js › BUG-005 |
| P01-BUG-006 | Corrigir BUG-006: Dois objetos iguais no mesmo lugar | P0 | 3 | concluida | P00-D | tests/adversariais/defeitos-v4.test.js › BUG-006 |
| P01-BUG-007 | Corrigir BUG-007: Transportar objeto entre lugares | P0 | 3 | concluida | P00-D | tests/adversariais/defeitos-v4.test.js › BUG-007 |
| P01-BUG-008 | Corrigir BUG-008: Revelar verdade somente para A | P0 | 3 | concluida | P00-D | tests/adversariais/defeitos-v4.test.js › BUG-008 |
| P01-BUG-009 | Corrigir BUG-009: Evento desconhecido aceito | P0 | 3 | concluida | P00-D | tests/adversariais/defeitos-v4.test.js › BUG-009 |
| P01-BUG-010 | Corrigir BUG-010: Modificar histórico externamente | P0 | 3 | concluida | P00-D | tests/adversariais/defeitos-v4.test.js › BUG-010 |
| P01-BUG-011 | Corrigir BUG-011: Promessa antiga pendente não recuperada | P0 | 3 | concluida | P00-D | tests/adversariais/defeitos-v4.test.js › BUG-011 |
| P01-BUG-012 | Corrigir BUG-012: Recuperar entre 150 mil episódios | P0 | 3 | concluida | P00-D | tests/adversariais/defeitos-v4.test.js › BUG-012 |
| P01-BUG-013 | Corrigir BUG-013: Salvamento inconsistente considerado válido | P0 | 3 | concluida | P00-D | tests/adversariais/defeitos-v4.test.js › BUG-013 |
| P01-BUG-014 | Corrigir BUG-014: Salvar obra paginada | P0 | 3 | concluida | P00-D | tests/adversariais/defeitos-v4.test.js › BUG-014 |
| P01-BUG-015 | Corrigir BUG-015: Limites inteiros recebem frações | P0 | 3 | concluida | P00-D | tests/adversariais/defeitos-v4.test.js › BUG-015 |
| P01-BUG-016 | Corrigir BUG-016: Limite de 1.000 capítulos | P0 | 3 | concluida | P00-D | tests/adversariais/defeitos-v4.test.js › BUG-016 |
| P01-BUG-017 | Corrigir BUG-017: Meta de palavras com excesso | P0 | 3 | concluida | P00-D | tests/adversariais/defeitos-v4.test.js › BUG-017 |
| P01-BUG-018 | Corrigir BUG-018: Antônimos de entidades diferentes | P0 | 3 | concluida | P00-D | tests/adversariais/defeitos-v4.test.js › BUG-018 |
| P01-BUG-019 | Corrigir BUG-019: Contradição sem metadados com nota máxima | P0 | 3 | concluida | P00-D | tests/adversariais/defeitos-v4.test.js › BUG-019 |
| P01-BUG-020 | Corrigir BUG-020: Revisão textual após confirmação de eventos | P0 | 3 | concluida | P00-D | tests/adversariais/defeitos-v4-arquiteturais.test.js › BUG-020 revisão reconcilia eventos das frases que corta ou troca |
| P01-BUG-021 | Corrigir BUG-021: Vazamento epistemológico por presença | P0 | 3 | concluida | P00-D | tests/adversariais/defeitos-v4.test.js › BUG-021 presença não é percepção |
| P01-BUG-022 | Corrigir BUG-022: Inventário multiversal não influencia geração | P0 | 3 | concluida | P00-D | tests/adversariais/defeitos-v4-arquiteturais.test.js › BUG-022 inventário do viajante influencia a geração: chegada, posse no núcleo, gestos nas cenas, próxima travessia |
| P01-BUG-023 | Corrigir BUG-023: Protagonista fora da autoridade do GOAP | P0 | 3 | concluida | P00-D | tests/adversariais/defeitos-v4-arquiteturais.test.js › BUG-023 decisões do protagonista passam pelo planejador do agente; tests/integracao/protagonista-deliberacao.test.js › numa obra, cada capítulo depois do piloto e cada cena passam pelo deliberador; a retomada é idêntica; tests/integracao/protagonista-deliberacao.test.js › o arco escolhido segue a urgência, mas os traços do protagonista desempatam |
| P01-BUG-024 | Corrigir BUG-024: Universos dependentes do piloto | P0 | 3 | concluida | P00-D | tests/adversariais/defeitos-v4-arquiteturais.test.js › BUG-024 pacote com enredo próprio (sem esqueleto do piloto) é aceito |
| P01-BUG-025 | Corrigir BUG-025: Descrições e ações sem finalidade | P0 | 3 | concluida | P00-D | tests/adversariais/defeitos-v4-arquiteturais.test.js › BUG-025 toda descrição tem finalidade narrativa registrada |
| P01-BUG-026 | Corrigir BUG-026: Diálogos sem correspondência proposicional | P0 | 3 | concluida | P00-D | tests/adversariais/defeitos-v4-arquiteturais.test.js › BUG-026 resposta de diálogo carrega a proposição que responde |
| P01-BUG-027 | Corrigir BUG-027: Retórica de importância sem acontecimento | P0 | 3 | concluida | P00-D | tests/adversariais/defeitos-v4-arquiteturais.test.js › BUG-027 retórica de importância tem pré-condições declaradas |
| P01-BUG-028 | Corrigir BUG-028: Saturação de padrões ao longo dos capítulos | P0 | 3 | concluida | P00-D | tests/adversariais/defeitos-v4-arquiteturais.test.js › BUG-028 memória de saturação: nenhuma frase aparece mais de duas vezes dentro da janela de capítulos |
| P01-BUG-029 | Corrigir BUG-029: Recuperação e ordenação integral de episódios | P0 | 3 | concluida | P00-D | tests/adversariais/defeitos-v4-arquiteturais.test.js › BUG-029; tests/propriedades/recuperacao.test.js › dá exatamente o mesmo Top-K da varredura completa (sementes, pesos, filtros e revisões variados); tests/propriedades/recuperacao.test.js › com muitos episódios, pontua uma fração pequena e responde mais rápido que a varredura |
| P01-BUG-030 | Corrigir BUG-030: Retomada por regeneração integral | P0 | 3 | concluida | P00-D | tests/adversariais/defeitos-v4-arquiteturais.test.js › BUG-030 retomada sem regenerar capítulos anteriores; tests/persistencia/checkpoint.test.js › retomar do checkpoint produz exatamente os capítulos restantes, sem regenerar os anteriores; tests/persistencia/checkpoint.test.js › retomarObra usa o checkpoint do salvo; checkpoint que não bate com o salvo é recusado |
| P01-BUG-031 | Corrigir BUG-031: Crescimento contínuo do heap | P0 | 34 | concluida | P00-D, P01-BUG-031-01, P01-BUG-031-02, P01-BUG-031-03, P01-BUG-031-04, P01-BUG-031-05, P01-BUG-031-06, P01-BUG-031-07, P01-BUG-031-08, P01-BUG-031-09 | tests/adversariais/defeitos-v4-arquiteturais.test.js › P02-B parcial: janela de memória — histórico, relações, grafo causal, capítulos, crítica e contratos saem da RAM; obra e resumo idênticos; tests/persistencia/frio.test.js › obra com janela e frio em arquivo: texto idêntico, episódios e memórias antigas fora da RAM, retomada idêntica com o mesmo arquivo; tests/escala/memoria-por-capitulo.test.js › (ck[300] − ck[150]) / 150 < 3 KB, com o registro por estrutura; tests/adversariais/defeitos-v4-arquiteturais.test.js › BUG-031 estado da obra não cresce linearmente com capítulos: (ck[300] − ck[150]) / 150 < 3 KB, frio em arquivo |
| P01-BUG-032 | Corrigir BUG-032: Múltiplas representações mutáveis do mundo | P0 | 3 | concluida | P00-D | tests/integracao/contratos.test.js › estado físico e relações dos personagens não divergem do núcleo (vistas, não cópias); tests/integracao/contratos.test.js › posse: o mundo lê o núcleo, e mesmo o modo antigo (campo do mundo) não diverge depois da correção da identidade; tests/adversariais/defeitos-v4-arquiteturais.test.js › BUG-032 uma só fonte autoritativa do mundo (físico, relações, posse, local, conhecimento e coisas conferidos contra o núcleo); tests/integracao/contratos.test.js › descartar uma transação não faz uma instância do mundo herdar a entidade de outra |
| P01-BUG-033 | Corrigir BUG-033: Ritmo global periódico | P0 | 3 | concluida | P00-D | tests/adversariais/defeitos-v4-arquiteturais.test.js › BUG-033 ritmo não é uma curva global periódica |
| P01-BUG-034 | Corrigir BUG-034: Avaliadores superficiais e mal calibrados | P0 | 3 | concluida | P00-D | tests/adversariais/defeitos-v4-arquiteturais.test.js › BUG-034 avaliação com humanos na calibração |
| P01-BUG-035 | Corrigir BUG-035: Gramática composicional com cobertura parcial | P0 | 3 | concluida | P00-D | tests/adversariais/defeitos-v4-arquiteturais.test.js › BUG-035 maioria das ações sai da gramática composicional |
| P01-BUG-036 | Corrigir BUG-036: Evento criado depois da frase | P0 | 3 | concluida | P00-D | tests/adversariais/defeitos-v4-arquiteturais.test.js › BUG-036 maioria das frases nasce de um evento; tests/integracao/evento-antes-da-frase.test.js › o evento da cena é anterior às frases que o realizam (a cena foi planejada antes de ser escrita); tests/integracao/evento-antes-da-frase.test.js › quase toda frase aponta um evento do núcleo que existe |
| P01-BUG-037 | Corrigir BUG-037: Texto de objetivos do piloto em outros universos | P0 | 3 | pendente | P00-D | — |
| P01-BUG-031-01 | entidades do núcleo de coisas fora de cena vão para o frio | P0 | 3 | concluida | P00-D | tests/escala/memoria-por-capitulo.test.js › entidades do núcleo de coisas fora de cena vão para o frio; tests/escala/memoria-por-capitulo.test.js › BUG-031-01: entidades + porInstancia do núcleo crescem menos de 0,3 KB/cap e a entidade arquivada continua achável pelo id; tests/escala/memoria-por-capitulo.test.js › BUG-031-01: com frio, o objetivo encerrado sai da RAM do núcleo e continua achável pelo id |
| P01-BUG-031-02 | relações temporais fechadas saem da RAM | P0 | 3 | concluida | P00-D | tests/escala/memoria-por-capitulo.test.js › relações temporais fechadas saem da RAM |
| P01-BUG-031-03 | contagem de uso de moldes com janela e decaimento calibrado | P0 | 4 | concluida | P00-D | tests/escala/memoria-por-capitulo.test.js › contagem de uso de moldes com janela e decaimento calibrado; tests/escala/memoria-por-capitulo.test.js › BUG-031-03: contagem de uso de moldes limitada (gerações de 50 capítulos): não cresce entre 150 e 300; tests/escala/memoria-por-capitulo.test.js › checkpoint no capítulo 120 retoma idêntico |
| P01-BUG-031-04 | memória episódica: campos quentes mínimos e índice paginado | P0 | 4 | concluida | P00-D | tests/escala/memoria-por-capitulo.test.js › memória episódica: campos quentes mínimos e índice paginado; tests/escala/memoria-por-capitulo.test.js › BUG-031-04: episódios e índice da memória crescem menos de 0,5 KB/cap (sem contar a tabela de textos repetidos do checkpoint) |
| P01-BUG-031-05 | metadados de capítulos, memórias do mundo e planos arquivados | P0 | 3 | concluida | P00-D | tests/escala/memoria-por-capitulo.test.js › metadados de capítulos, memórias do mundo e planos arquivados; tests/escala/memoria-por-capitulo.test.js › BUG-031-05: capítulos, plano, ritmo e lembranças do mundo limitados |
| P01-BUG-031-06 | crescimento total abaixo de 3 KB por capítulo | P0 | 2 | concluida | P00-D, P01-BUG-031-01, P01-BUG-031-02, P01-BUG-031-03, P01-BUG-031-04, P01-BUG-031-05, P01-BUG-031-07, P01-BUG-031-08, P01-BUG-031-09 | tests/escala/memoria-por-capitulo.test.js › (ck[300] − ck[150]) / 150 < 3 KB, com o registro por estrutura; tests/persistencia/frio.test.js › índice em segmentos com filtro de Bloom: regravar, apagar, ausentes e restauração no meio; tests/persistencia/frio.test.js › codificador: só objeto compartilhado ganha $id; listas e mapas de objetos simples viram tabela; a volta é idêntica |
| P01-BUG-031-07 | inventário de lugares fora de cena no frio, carregado ao voltar | P0 | 5 | concluida | P00-D | tests/escala/memoria-por-capitulo.test.js › coisas de lugares não visitados há 6 capítulos saem da RAM e a obra (texto, núcleo, mundo, retomada) fica idêntica |
| P01-BUG-031-08 | lembranças e episódios importantes com índice por lugar e pessoa no frio | P0 | 5 | concluida | P00-D | tests/escala/memoria-por-capitulo.test.js › lembranças e episódios importantes com índice por lugar e pessoa no frio; tests/escala/memoria-por-capitulo.test.js › BUG-031-08: lembranças do mundo, episódios e índice, cada um abaixo de 0,3 KB/cap |
| P01-BUG-031-09 | recuperação do protagonista com normalização fixa e blocos frios podados pela cota | P0 | 5 | concluida | P00-D | tests/escala/memoria-por-capitulo.test.js › recuperação do protagonista com normalização fixa e blocos frios podados pela cota; tests/escala/memoria-por-capitulo.test.js › recuperação igual à da memória toda quente e à varredura; consulta sem termo em comum não lê bloco frio; tests/escala/memoria-por-capitulo.test.js › na obra: há blocos frios, a obra é idêntica à com tudo quente e a retomada no meio deles é idêntica |

## P02

| ID | Tarefa | Prior. | Compl. | Estado | Depende de | Evidências |
|---|---|---|---|---|---|---|
| P02-A | Abstração de armazenamento | P0 | 3 | concluida | P01-E | tests/persistencia/armazenamento.test.js › adaptador de memória cumpre o contrato; tests/persistencia/armazenamento.test.js › adaptador de arquivos cumpre o contrato; tests/persistencia/armazenamento.test.js › lote interrompido é recuperado |
| P02-B | Banco persistente (IndexedDB/OPFS/SQLite/arquivo) | P0 | 10 | concluida | P02-A, P01-BUG-031, P02-B-01, P02-B-02, P02-B-03 | tests/persistencia/armazenamento.test.js › obra persiste capítulos arquivados e checkpoints; tests/adversariais/defeitos-v4-arquiteturais.test.js › P02-B parcial: janela de memória — histórico, relações, grafo causal, capítulos, crítica e contratos saem da RAM; obra e resumo idênticos; tests/persistencia/frio.test.js › grava, lê, regrava e apaga; o checkpoint corta o arquivo e o índice volta ao instante salvo; tests/persistencia/frio.test.js › obra com janela e frio em arquivo: texto idêntico, episódios e memórias antigas fora da RAM, retomada idêntica com o mesmo arquivo; tests/persistencia/frio-processos.test.js › frio em arquivo sobrevive a reinício do processo; tests/escala/memoria-por-capitulo.test.js › (ck[300] − ck[150]) / 150 < 3 KB, com o registro por estrutura |
| P02-C | Índices (entidade, tempo, causal, pendências) | P0 | 10 | concluida | P02-B, P02-C-01, P02-C-02, P02-C-03, P02-C-04 | tests/persistencia/armazenamento.test.js › índices por capítulo e entidade batem com a varredura; tests/persistencia/indices.test.js › índice persistente por entidade consultado sem carregar o histórico |
| P02-D | Checkpoints reais com estado e RNG | P0 | 9 | concluida | P02-B, P01-BUG-013, P01-BUG-030, P02-D-01, P02-D-02, P02-D-03 | tests/persistencia/armazenamento.test.js › checkpoint restaura sem reprocessar; tests/persistencia/checkpoint.test.js › retomar do checkpoint produz exatamente os capítulos restantes, sem regenerar os anteriores; tests/persistencia/checkpoint.test.js › checkpointer recusa formato, versão e hash errados; tests/persistencia/checkpoint.test.js › janela de histórico + checkpoint: retomada continua idêntica; tests/persistencia/checkpoint.test.js › checkpoint de obra com outro número de capítulos é recusado; tests/persistencia/checkpoint.test.js › checkpoint inclui o estado de todos os RNG por subsistema; tests/persistencia/checkpoint.test.js › checkpoint versionado com migração ou recusa explícita; tests/persistencia/checkpoint.test.js › checkpoint corrompido detectado pelo hash |
| P02-E | Paginação e salvamento de obras paginadas | P0 | 7 | concluida | P02-D, P01-BUG-014, P02-E-01, P02-E-02 | tests/adversariais/defeitos-v4.test.js › BUG-014; tests/persistencia/armazenamento.test.js › obra persiste capítulos arquivados e checkpoints; tests/persistencia/paginacao.test.js › obra paginada salva e retomada sem regenerar capítulos antigos; tests/persistencia/paginacao.test.js › exportação do texto completo lê páginas do armazenamento |
| P02-F | Recuperação eficiente (Top-K, sem ordenar tudo) | P0 | 7 | concluida | P02-C, P01-BUG-012, P01-BUG-029, P02-F-01 | tests/propriedades/recuperacao.test.js › dá exatamente o mesmo Top-K da varredura completa (sementes, pesos, filtros e revisões variados); tests/propriedades/recuperacao.test.js › com muitos episódios, pontua uma fração pequena e responde mais rápido que a varredura; tests/persistencia/recuperacao.test.js › recuperação Top-K com índice em armazenamento paginado |
| P02-G | Geração incremental sem limite de 1.000 capítulos | P0 | 10 | concluida | P02-E, P01-BUG-016, P02-G-01, P02-G-02 | tests/escala/incremental.test.js › geração de 10.000 capítulos em modo semântico sem estouro de memória; tests/escala/incremental.test.js › geração retomável em lotes (parar a cada N e continuar) |
| P02-B-01 | frio em arquivo sobrevive a reinício do processo | P0 | 3 | concluida | P02-A | tests/persistencia/frio-processos.test.js › frio em arquivo sobrevive a reinício do processo |
| P02-B-02 | base SQLite WASM avaliada com números | P0 | 2 | concluida | P02-A | tests/persistencia/frio-processos.test.js › base SQLite WASM avaliada com números |
| P02-B-03 | site grava o checkpoint em OPFS quando disponível e em IndexedDB senão | P0 | 3 | concluida | P02-A, P02-B-01 | tools/testar-site.mjs › v4.10 checkpoint |
| P02-C-01 | índice persistente por entidade consultado sem carregar o histórico | P0 | 3 | concluida | P02-B | tests/persistencia/indices.test.js › índice persistente por entidade consultado sem carregar o histórico; tests/persistencia/indices.test.js › índices entram no estado exportado e no checkpoint: retomado, o núcleo responde igual |
| P02-C-02 | índice temporal (capítulo, instante) persistente | P0 | 2 | concluida | P02-B | tests/persistencia/indices.test.js › índice temporal (capítulo, instante) persistente |
| P02-C-03 | índice causal persistente (causa → efeitos) | P0 | 3 | concluida | P02-B | tests/persistencia/indices.test.js › índice causal persistente (causa → efeitos) |
| P02-C-04 | índice de pendências (promessas, prazos, segredos) nunca paginado | P0 | 2 | concluida | P02-B | tests/persistencia/indices.test.js › índice de pendências (promessas, prazos, segredos) nunca paginado |
| P02-D-01 | checkpoint inclui o estado de todos os RNG por subsistema | P0 | 2 | concluida | P02-B, P15-C-01 | tests/persistencia/checkpoint.test.js › checkpoint inclui o estado de todos os RNG por subsistema |
| P02-D-02 | checkpoint versionado com migração ou recusa explícita | P0 | 2 | concluida | P02-B | tests/persistencia/checkpoint.test.js › checkpoint versionado com migração ou recusa explícita; tests/persistencia/checkpoint.test.js › restauração tudo-ou-nada: falha no meio repõe o estado de todos os subsistemas; tests/persistencia/checkpoint.test.js › obra: checkpoint de outra versão é migrado refazendo e conferindo; corrompido ou de outra obra é recusado antes de restaurar |
| P02-D-03 | checkpoint corrompido detectado pelo hash | P0 | 1 | concluida | P02-B | tests/persistencia/checkpoint.test.js › checkpoint corrompido detectado pelo hash |
| P02-E-01 | obra paginada salva e retomada sem regenerar capítulos antigos | P0 | 3 | concluida | P02-D | tests/persistencia/paginacao.test.js › obra paginada salva e retomada sem regenerar capítulos antigos |
| P02-E-02 | exportação do texto completo lê páginas do armazenamento | P0 | 2 | concluida | P02-D | tests/persistencia/paginacao.test.js › exportação do texto completo lê páginas do armazenamento |
| P02-F-01 | recuperação Top-K com índice em armazenamento paginado | P0 | 3 | concluida | P02-C | tests/persistencia/recuperacao.test.js › recuperação Top-K com índice em armazenamento paginado |
| P02-G-01 | geração de 10.000 capítulos em modo semântico sem estouro de memória | P0 | 5 | concluida | P02-E, P01-BUG-031 | tests/escala/incremental.test.js › geração de 10.000 capítulos em modo semântico sem estouro de memória |
| P02-G-02 | geração retomável em lotes (parar a cada N e continuar) | P0 | 3 | concluida | P02-E, P02-G-01 | tests/escala/incremental.test.js › geração retomável em lotes (parar a cada N e continuar) |

## P03

| ID | Tarefa | Prior. | Compl. | Estado | Depende de | Evidências |
|---|---|---|---|---|---|---|
| P03-A | Contratos semânticos (proposição, frame, evento) | P0 | 3 | concluida | P01-A | tests/integracao/contratos.test.js › todo o histórico de uma obra cumpre o contrato (eventos, entidades, proposições, ordem causal); tests/integracao/contratos.test.js › evento e entidade fora do contrato são apontados; tests/integracao/contratos.test.js › saber, mentir e desmentir viram proposições com modalidade e confiança |
| P03-B | DSL de ações com operadores declarativos | P0 | 5 | concluida | P03-A, P03-B-01, P03-B-02 | tests/integracao/acoes.test.js › todo operador declara todos os campos da seção 33 e passa no validador; tests/integracao/acoes.test.js › planejamento encadeia operadores sem sequência programada à mão; tests/integracao/acoes.test.js › verbos do mundo declarados como operadores da linguagem |
| P03-C | Estado autoritativo unificado (P, MW, NUC, AG, E, AF, MEM, NI) | P0 | 16 | concluida | P01-E, P03-A, P01-BUG-032, P03-C-01, P03-C-02, P03-C-03, P03-C-04, P03-C-05 | tests/integracao/estado-unificado.test.js › conhecimento dos personagens conferido contra o núcleo |
| P03-D | Simulação universal do mundo | P0 | 23 | concluida | P03-B, P03-D-01, P03-D-02, P03-D-03, P03-D-04, P03-D-05, P03-D-06 | tests/integracao/simulacao.test.js › mundo executa os verbos pela linguagem de ações; tests/integracao/simulacao.test.js › sistemas de poder declarativos por universo; tests/integracao/simulacao.test.js › cosmologia e dimensões (regras por universo) |
| P03-E | Espaço e tempo (hierarquia, rotas, calendário) | P0 | 20 | concluida | P03-D, P03-E-01, P03-E-02, P03-E-03, P03-E-04, P03-E-05, P03-E-06, P03-E-07 | tests/integracao/espaco-tempo.test.js › lugar tem pai; estar no cômodo é estar no edifício, na cidade, na região e no universo |
| P03-F | Inferência com justificativa e manutenção de verdade | P0 | 13 | concluida | P03-A, P03-D, P03-F-01, P03-F-02, P03-F-03, P03-F-04, P03-F-05 | tests/integracao/inferencia.test.js › morte afirmada como fato faz o crítico acusar quem volta a agir; morte suposta, não |
| P03-G | Inversão do fluxo: evento antes da frase | P0 | 17 | concluida | P03-C, P03-D, P03-E, P03-F, P01-BUG-036, P03-G-01, P03-G-02, P03-G-03, P03-G-04 | tests/integracao/fluxo-invertido.test.js › A/B da inversão contra o fluxo atual |
| P03-B-01 | verbos do mundo declarados como operadores da linguagem | P0 | 3 | concluida | P03-A | tests/integracao/acoes.test.js › verbos do mundo declarados como operadores da linguagem |
| P03-B-02 | operadores de universo carregados dos pacotes | P0 | 2 | concluida | P03-A, P03-B-01 | tests/integracao/acoes.test.js › operadores de universo carregados dos pacotes; tests/integracao/acoes.test.js › o especializado só existe no universo que o declara |
| P03-C-01 | conhecimento dos personagens conferido contra o núcleo | P0 | 3 | concluida | P01-E, P03-A | tests/integracao/estado-unificado.test.js › conhecimento dos personagens conferido contra o núcleo |
| P03-C-02 | estado das coisas (aceso, aberto, atributos) como vista do núcleo | P0 | 3 | concluida | P01-E, P03-A, P03-C-01 | tests/integracao/estado-unificado.test.js › estado das coisas (aceso, aberto, atributos) como vista do núcleo |
| P03-C-03 | energia dos personagens no núcleo | P0 | 2 | concluida | P01-E, P03-A, P03-C-02 | tests/integracao/estado-unificado.test.js › energia dos personagens no núcleo |
| P03-C-04 | objetivos do enredo como entidades do núcleo com identidade estável | P0 | 4 | concluida | P01-E, P03-A, P03-C-03 | tests/integracao/estado-unificado.test.js › objetivos do enredo como entidades do núcleo com identidade estável |
| P03-C-05 | mapa de fontes atualizado e sem duplicado não medido | P0 | 2 | concluida | P01-E, P03-A, P03-C-04 | tests/integracao/estado-unificado.test.js › mapa de fontes atualizado e sem duplicado não medido; tests/adversariais/defeitos-v4-arquiteturais.test.js › BUG-032 uma só fonte autoritativa do mundo (físico, relações, posse, local, conhecimento e coisas conferidos contra o núcleo) |
| P03-D-01 | mundo executa os verbos pela linguagem de ações | P0 | 5 | concluida | P03-B, P03-B-01 | tests/integracao/simulacao.test.js › mundo executa os verbos pela linguagem de ações |
| P03-D-02 | regras de corpo: ferimento, cura no tempo, fome e sono | P0 | 4 | concluida | P03-B | tests/integracao/simulacao.test.js › regras de corpo: ferimento, cura no tempo, fome e sono |
| P03-D-03 | regras de recursos e economia abstrata | P0 | 3 | concluida | P03-B | tests/integracao/simulacao.test.js › regras de recursos e economia abstrata |
| P03-D-04 | sistemas de poder declarativos por universo | P0 | 4 | concluida | P03-B | tests/integracao/simulacao.test.js › sistemas de poder declarativos por universo |
| P03-D-05 | níveis de detalhe da simulação | P0 | 4 | concluida | P03-B, P03-D-02, P03-D-03 | tests/integracao/simulacao.test.js › níveis de detalhe da simulação |
| P03-D-06 | cosmologia e dimensões (regras por universo) | P0 | 3 | concluida | P03-B, P03-D-04 | tests/integracao/simulacao.test.js › cosmologia e dimensões (regras por universo) |
| P03-E-01 | hierarquia espacial (universo → cômodo) no núcleo | P0 | 3 | concluida | P03-D | tests/integracao/espaco-tempo.test.js › lugar tem pai; estar no cômodo é estar no edifício, na cidade, na região e no universo |
| P03-E-02 | conexões, rotas e tempo de viagem | P0 | 3 | concluida | P03-D, P03-E-01 | tests/integracao/espaco-tempo.test.js › caminho mínimo entre lugares; tests/integracao/espaco-tempo.test.js › a viagem consome o tempo da rota e o meio de transporte muda a duração |
| P03-E-03 | calendário e relógio por universo com tempo absoluto | P0 | 3 | concluida | P03-D, P03-E-01 | tests/integracao/espaco-tempo.test.js › o instante absoluto vira data do calendário e volta; tests/integracao/espaco-tempo.test.js › universos com taxas temporais diferentes |
| P03-E-04 | percepção espacial: visibilidade e alcance auditivo | P0 | 3 | concluida | P03-D, P03-E-01, P03-E-02 | tests/integracao/espaco-tempo.test.js › testemunha só quem está ao alcance; tests/integracao/espaco-tempo.test.js › porta fechada bloqueia a visão (e o som normal); aberta, quem está no corredor vê |
| P03-E-05 | prazos, compromissos e efeitos temporários | P0 | 2 | concluida | P03-D, P03-E-03 | tests/integracao/espaco-tempo.test.js › o efeito expira no instante certo; tests/integracao/espaco-tempo.test.js › prazo vencido gera evento (e prazo cumprido não) |
| P03-E-06 | custo e duração dos operadores consumidos pelo tempo e pela energia | P0 | 3 | concluida | P03-D, P03-E-03 | tests/integracao/espaco-tempo.test.js › executar operador com duração avança o relógio da cena, e a energia do agente cai pelo custo |
| P03-E-07 | tempo da história separado do tempo do discurso | P0 | 3 | concluida | P03-D, P03-E-03 | tests/integracao/espaco-tempo.test.js › flashback e elipse não mudam o instante da fábula; a ordem narrativa difere da cronológica nos metadados |
| P03-F-01 | regras de produção com encadeamento para frente | P0 | 3 | concluida | P03-A, P03-D | tests/integracao/inferencia.test.js › regras de produção com encadeamento para frente |
| P03-F-02 | encadeamento para trás para perguntas | P0 | 3 | concluida | P03-A, P03-D | tests/integracao/inferencia.test.js › encadeamento para trás para perguntas |
| P03-F-03 | justificativa, premissas e dependências em cada inferência | P0 | 2 | concluida | P03-A, P03-D, P03-F-01 | tests/integracao/inferencia.test.js › justificativa, premissas e dependências em cada inferência |
| P03-F-04 | manutenção de verdade: retirar premissa retira conclusões | P0 | 3 | concluida | P03-A, P03-D, P03-F-03 | tests/integracao/inferencia.test.js › manutenção de verdade: retirar premissa retira conclusões |
| P03-F-05 | distinção fato confirmado, inferência, hipótese e possibilidade | P0 | 2 | concluida | P03-A, P03-D, P03-F-03 | tests/integracao/inferencia.test.js › distinção fato confirmado, inferência, hipótese e possibilidade; tests/integracao/inferencia.test.js › cada proposição da frase tem estatuto: fato, inferência, hipótese ou possibilidade; tests/integracao/inferencia.test.js › o crítico consulta o motor de inferência: o estatuto da proposição nele vence o da frase |
| P03-G-01 | cena planejada como eventos antes de qualquer frase | P0 | 5 | concluida | P03-C, P03-D, P03-E, P03-F | tests/integracao/inversao-fluxo.test.js › nenhuma frase gera evento novo: todo evento apontado vem do plano (da frase ou da cena); tests/integracao/inversao-fluxo.test.js › o plano é validado pelo núcleo: os eventos planejados estão no histórico, sem violação; tests/integracao/fluxo-invertido.test.js › cena planejada como eventos antes de qualquer frase |
| P03-G-02 | realização textual a partir dos eventos planejados | P0 | 5 | concluida | P03-C, P03-D, P03-E, P03-F, P03-G-01 | tests/integracao/inversao-fluxo.test.js › cada frase aponta o evento que realiza; eventos sem frase ficam marcados como elípticos; tests/integracao/fluxo-invertido.test.js › realização textual a partir dos eventos planejados |
| P03-G-03 | verificação de correspondência texto × eventos | P0 | 3 | concluida | P03-C, P03-D, P03-E, P03-F, P03-G-02 | tests/integracao/inversao-fluxo.test.js › texto que contradiz o evento é rejeitado; tests/integracao/inversao-fluxo.test.js › relatório de cobertura por cena: planejados = contados + elípticos; tests/integracao/fluxo-invertido.test.js › verificação de correspondência texto × eventos |
| P03-G-04 | A/B da inversão contra o fluxo atual | P0 | 2 | concluida | P03-C, P03-D, P03-E, P03-F, P03-G-03 | tests/integracao/fluxo-invertido.test.js › A/B da inversão contra o fluxo atual |

## P04

| ID | Tarefa | Prior. | Compl. | Estado | Depende de | Evidências |
|---|---|---|---|---|---|---|
| P04-A | Memória hierárquica (15 camadas, contratos) | P1 | 12 | concluida | P02-B, P03-C, P04-A-01, P04-A-02, P04-A-03, P04-A-04, P04-A-05 | tests/integracao/memoria-camadas.test.js › as 15 camadas da seção 37 declaram função, retenção, recuperação e contrato; tests/integracao/memoria-camadas.test.js › a saída real das camadas do protagonista numa obra segue a forma declarada |
| P04-B | Recuperação associativa híbrida (léxica, semântica, causal) | P1 | 16 | concluida | P02-F, P03-F, P01-BUG-011, P04-B-01, P04-B-02, P04-B-03, P04-B-04, P04-B-05 | tests/adversariais/defeitos-v4.test.js › BUG-011 promessa antiga pendente é recuperada mesmo velha; tests/integracao/recuperacao-hibrida.test.js › expansão por sinônimos e hiperônimos do OpenWordNet-PT; tests/integracao/recuperacao-hibrida.test.js › recuperação por entidade, predicado e papel temático; tests/integracao/recuperacao-hibrida.test.js › propagação de ativação no grafo causal; tests/integracao/recuperacao-hibrida.test.js › fusão híbrida calibrada; tests/integracao/recuperacao-hibrida.test.js › canais obrigatórios: compromissos, prazos, promessas, segredos |
| P04-C | Consolidação em níveis (cena → obra) | P1 | 8 | concluida | P04-A, P04-C-01, P04-C-02, P04-C-03 | tests/integracao/consolidacao.test.js › resumo estruturado por cena e capítulo; tests/integracao/consolidacao.test.js › consolidação em arco, saga e obra; tests/integracao/consolidacao.test.js › resumo não substitui fato necessário à continuidade |
| P04-D | Epistemologia completa (fonte, evidência, confiança) | P1 | 13 | concluida | P01-F, P04-A, P01-BUG-021, P04-D-01, P04-D-02, P04-D-03, P04-D-04 | tests/integracao/epistemologia.test.js › numa obra, nenhuma fala usa fato que o falante não tem (e as falas com fato existem) |
| P04-E | Memória do leitor | P1 | 8 | concluida | P04-C, P04-E-01, P04-E-02, P04-E-03 | tests/integracao/memoria-leitor.test.js › modelo do leitor: fatos conhecidos, sugeridos, pistas e perguntas; tests/integracao/memoria-leitor.test.js › repetição de informação sem finalidade detectada; tests/integracao/memoria-leitor.test.js › informação esquecível e recontextualização |
| P04-A-01 | contrato de cada uma das 15 camadas de memória | P1 | 2 | concluida | P02-B, P03-C | tests/integracao/memoria-camadas.test.js › as 15 camadas da seção 37 declaram função, retenção, recuperação e contrato; tests/integracao/memoria-camadas.test.js › o validador recusa camada incompleta; tests/integracao/memoria-camadas.test.js › a saída real das camadas do protagonista numa obra segue a forma declarada |
| P04-A-02 | memória de trabalho e curto prazo separadas da episódica | P1 | 3 | concluida | P02-B, P03-C, P04-A-01 | tests/integracao/memoria-camadas.test.js › a memória de trabalho tem capacidade limitada (4) e o menos ativo sai; tests/integracao/memoria-camadas.test.js › decaimento próprio: a ativação cai a cada cena e o item sai abaixo do piso, sem mexer nos episódios; tests/integracao/memoria-camadas.test.js › curto prazo: os últimos 8 eventos vividos, e o que tem mais de um capítulo sai |
| P04-A-03 | memória prospectiva (intenções futuras) | P1 | 3 | concluida | P02-B, P03-C | tests/integracao/memoria-camadas.test.js › a intenção com gatilho dispara só no contexto certo; tests/integracao/memoria-camadas.test.js › não envelhece antes do prazo e vence depois dele |
| P04-A-04 | memória procedural (como fazer) | P1 | 2 | concluida | P02-B, P03-C | tests/integracao/memoria-camadas.test.js › a habilidade praticada reduz o custo do operador; tests/integracao/memoria-camadas.test.js › esquecimento lento: sem prática o domínio cai devagar (metade em 120 capítulos), nunca de uma vez |
| P04-A-05 | esquecimento psicológico sem apagar a realidade | P1 | 2 | concluida | P02-B, P03-C | tests/integracao/memoria-camadas.test.js › o personagem esquece; o núcleo e os registros de continuidade mantêm o fato |
| P04-B-01 | expansão por sinônimos e hiperônimos do OpenWordNet-PT | P1 | 3 | concluida | P02-F, P03-F | tests/integracao/recuperacao-hibrida.test.js › expansão por sinônimos e hiperônimos do OpenWordNet-PT |
| P04-B-02 | recuperação por entidade, predicado e papel temático | P1 | 3 | concluida | P02-F, P03-F | tests/integracao/recuperacao-hibrida.test.js › recuperação por entidade, predicado e papel temático |
| P04-B-03 | propagação de ativação no grafo causal | P1 | 3 | concluida | P02-F, P03-F | tests/integracao/recuperacao-hibrida.test.js › propagação de ativação no grafo causal |
| P04-B-04 | fusão híbrida calibrada | P1 | 3 | concluida | P02-F, P03-F, P04-B-01, P04-B-02, P04-B-03 | tests/integracao/recuperacao-hibrida.test.js › fusão híbrida calibrada |
| P04-B-05 | canais obrigatórios: compromissos, prazos, promessas, segredos | P1 | 2 | concluida | P02-F, P03-F | tests/integracao/recuperacao-hibrida.test.js › canais obrigatórios: compromissos, prazos, promessas, segredos |
| P04-C-01 | resumo estruturado por cena e capítulo | P1 | 3 | concluida | P04-A | tests/integracao/consolidacao.test.js › resumo estruturado por cena e capítulo |
| P04-C-02 | consolidação em arco, saga e obra | P1 | 3 | concluida | P04-A, P04-C-01 | tests/integracao/consolidacao.test.js › consolidação em arco, saga e obra |
| P04-C-03 | resumo não substitui fato necessário à continuidade | P1 | 2 | concluida | P04-A, P04-C-02 | tests/integracao/consolidacao.test.js › resumo não substitui fato necessário à continuidade |
| P04-D-01 | informação com fonte, evidência, confiança, data e método | P1 | 2 | concluida | P01-F, P04-A | tests/integracao/epistemologia.test.js › cada saber do núcleo tem os campos, com o método certo para cada origem; tests/integracao/epistemologia.test.js › numa obra, todo saber do núcleo passa no validador do contrato; tests/integracao/epistemologia.test.js › o validador recusa registro incompleto |
| P04-D-02 | crença, suspeita, hipótese, rumor e mentira distintos | P1 | 3 | concluida | P01-F, P04-A, P04-D-01 | tests/integracao/epistemologia.test.js › rumor propagado perde confiança a cada boca; tests/integracao/epistemologia.test.js › mentira, suspeita e hipótese ficam registradas como tais e não mudam a verdade |
| P04-D-03 | revisão de crença com histórico | P1 | 3 | concluida | P01-F, P04-A, P04-D-02 | tests/integracao/epistemologia.test.js › evidência contrária reduz a confiança e registra a revisão; abaixo de 0,2 a crença é abandonada |
| P04-D-04 | personagem não usa o que não sabe | P1 | 3 | concluida | P01-F, P04-A, P04-D-01 | tests/integracao/epistemologia.test.js › o crítico epistemológico acusa fala apoiada em fato não adquirido, e só ela; tests/propriedades/invariantes.test.js › 5 · personagens não utilizam conhecimentos não adquiridos |
| P04-E-01 | modelo do leitor: fatos conhecidos, sugeridos, pistas e perguntas | P1 | 3 | concluida | P04-C | tests/integracao/memoria-leitor.test.js › modelo do leitor: fatos conhecidos, sugeridos, pistas e perguntas |
| P04-E-02 | repetição de informação sem finalidade detectada | P1 | 2 | concluida | P04-C, P04-E-01 | tests/integracao/memoria-leitor.test.js › repetição de informação sem finalidade detectada |
| P04-E-03 | informação esquecível e recontextualização | P1 | 3 | concluida | P04-C, P04-E-02 | tests/integracao/memoria-leitor.test.js › informação esquecível e recontextualização |

## P05

| ID | Tarefa | Prior. | Compl. | Estado | Depende de | Evidências |
|---|---|---|---|---|---|---|
| P05-A | BDI universal incluindo o protagonista | P1 | 13 | concluida | P04-D, P01-BUG-023, P05-A-01, P05-A-02, P05-A-03 | tests/integracao/bdi.test.js › as escolhas do protagonista saem do BDI, com o enredo como pressão (e não roteiro) |
| P05-B | GOAP sobre estado semântico real | P1 | 12 | concluida | P03-B, P05-A, P05-B-01, P05-B-02, P05-B-03, P05-B-04 | tests/integracao/planejador.test.js › o agente acha uma cadeia de 4+ operadores que não está escrita em lugar nenhum do código |
| P05-C | Psicologia multicamadas e conflitos internos | P1 | 9 | concluida | P05-A, P05-C-01, P05-C-02, P05-C-03 | tests/integracao/psicologia.test.js › camadas psicológicas separadas (temperamento a vieses); tests/integracao/psicologia.test.js › traços influenciam decisão, fala e estratégia; tests/integracao/psicologia.test.js › conflitos internos e dilemas com resolução registrada |
| P05-D | Emoções multitemporais (OCC/Scherer) | P1 | 8 | concluida | P05-C, P05-D-01, P05-D-02, P05-D-03 | tests/integracao/emocoes.test.js › quatro escalas emocionais (emoção, humor, estado, personalidade); tests/integracao/emocoes.test.js › avaliação OCC com expectativa, controle e responsabilidade; tests/integracao/emocoes.test.js › regulação emocional por personagem |
| P05-E | Teoria da mente configurável | P1 | 8 | concluida | P04-D, P05-C, P05-E-01, P05-E-02, P05-E-03 | tests/integracao/teoria-mente.test.js › crenças de segunda ordem com profundidade configurável; tests/integracao/teoria-mente.test.js › teoria da mente escolhe o que dizer; tests/integracao/teoria-mente.test.js › crença falsa sobre crença alheia |
| P05-F | Relacionamentos com causa rastreável | P1 | 7 | pendente | P05-D, P05-E, P05-F-01, P05-F-02, P05-F-03 | — |
| P05-G | Agentes coletivos | P1 | 10 | concluida | P05-A, P05-G-01, P05-G-02, P05-G-03 | tests/integracao/coletivos.test.js › agente coletivo com liderança, membros e hierarquia; tests/integracao/coletivos.test.js › recursos, territórios e reputação do coletivo; tests/integracao/coletivos.test.js › divergência interna e troca de liderança |
| P05-H | Simulação fora de cena com agendamento | P1 | 8 | concluida | P05-G, P05-H-01, P05-H-02, P05-H-03 | tests/integracao/fora-de-cena.test.js › fila de acontecimentos agendados fora de cena |
| P05-I | Progressão universal de habilidades | P1 | 8 | concluida | P05-B, P05-I-01, P05-I-02, P05-I-03 | tests/integracao/progressao.test.js › cadeia de aquisição rastreável por habilidade; tests/integracao/progressao.test.js › ensino, prática, esquecimento e transferência; tests/integracao/progressao.test.js › progressão econômica, social e política |
| P05-A-01 | ciclo BDI completo por agente | P1 | 4 | concluida | P04-D | tests/integracao/bdi.test.js › cada ciclo registra perceber → crenças → desejos → intenção → plano → ação → observação |
| P05-A-02 | protagonista sob o mesmo ciclo | P1 | 5 | concluida | P04-D, P01-BUG-023 | tests/integracao/bdi.test.js › as escolhas do protagonista saem do BDI, com o enredo como pressão (e não roteiro); tests/integracao/protagonista-deliberacao.test.js › o arco escolhido segue a urgência, mas os traços do protagonista desempatam |
| P05-A-03 | intenção persistente com compromisso e abandono justificado | P1 | 2 | concluida | P04-D, P05-A-02 | tests/integracao/bdi.test.js › nenhuma intenção é trocada ou abandonada sem razão registrada; tests/integracao/bdi.test.js › o compromisso segura a intenção: só troca quando o novo objetivo vale claramente mais, e a desistência diz por quê |
| P05-B-01 | GOAP sobre os operadores da linguagem de ações | P1 | 4 | concluida | P03-B, P05-A | tests/integracao/planejador.test.js › planeja com operadores declarativos e o estado do núcleo, e o plano executa de verdade; tests/integracao/planejador.test.js › sem variáveis do piloto: o planejador só importa a linguagem de ações |
| P05-B-02 | A* com heurística admissível, memoização e poda | P1 | 3 | concluida | P03-B, P05-A, P05-B-01 | tests/integracao/planejador.test.js › acha o plano de menor custo, não o de menos passos; tests/integracao/planejador.test.js › respeita o limite de nós e memoiza a mesma pergunta |
| P05-B-03 | metas concorrentes e planos interrompidos | P1 | 3 | concluida | P03-B, P05-A, P05-B-02 | tests/integracao/planejador.test.js › a meta mais urgente interrompe o plano, e o plano interrompido é retomado depois |
| P05-B-04 | planos não escritos como sequência | P1 | 2 | concluida | P03-B, P05-A, P05-B-03 | tests/integracao/planejador.test.js › o agente acha uma cadeia de 4+ operadores que não está escrita em lugar nenhum do código |
| P05-C-01 | camadas psicológicas separadas (temperamento a vieses) | P1 | 3 | concluida | P05-A | tests/integracao/psicologia.test.js › camadas psicológicas separadas (temperamento a vieses) |
| P05-C-02 | traços influenciam decisão, fala e estratégia | P1 | 3 | concluida | P05-A, P05-C-01 | tests/integracao/psicologia.test.js › traços influenciam decisão, fala e estratégia |
| P05-C-03 | conflitos internos e dilemas com resolução registrada | P1 | 3 | concluida | P05-A, P05-C-02 | tests/integracao/psicologia.test.js › conflitos internos e dilemas com resolução registrada |
| P05-D-01 | quatro escalas emocionais (emoção, humor, estado, personalidade) | P1 | 3 | concluida | P05-C | tests/integracao/emocoes.test.js › quatro escalas emocionais (emoção, humor, estado, personalidade) |
| P05-D-02 | avaliação OCC com expectativa, controle e responsabilidade | P1 | 3 | concluida | P05-C, P05-D-01 | tests/integracao/emocoes.test.js › avaliação OCC com expectativa, controle e responsabilidade |
| P05-D-03 | regulação emocional por personagem | P1 | 2 | concluida | P05-C, P05-D-02 | tests/integracao/emocoes.test.js › regulação emocional por personagem |
| P05-E-01 | crenças de segunda ordem com profundidade configurável | P1 | 3 | concluida | P04-D, P05-C | tests/integracao/teoria-mente.test.js › crenças de segunda ordem com profundidade configurável |
| P05-E-02 | teoria da mente escolhe o que dizer | P1 | 3 | concluida | P04-D, P05-C, P05-E-01 | tests/integracao/teoria-mente.test.js › teoria da mente escolhe o que dizer |
| P05-E-03 | crença falsa sobre crença alheia | P1 | 2 | concluida | P04-D, P05-C, P05-E-02 | tests/integracao/teoria-mente.test.js › crença falsa sobre crença alheia |
| P05-F-01 | dimensões relacionais completas (afeto a reputação) | P1 | 3 | pendente | P05-D, P05-E | — |
| P05-F-02 | percepção da relação diferente da realidade | P1 | 2 | pendente | P05-D, P05-E, P05-F-01 | — |
| P05-F-03 | eventos transformadores e evolução gradual | P1 | 2 | pendente | P05-D, P05-E, P05-F-02 | — |
| P05-G-01 | agente coletivo com liderança, membros e hierarquia | P1 | 4 | concluida | P05-A | tests/integracao/coletivos.test.js › agente coletivo com liderança, membros e hierarquia |
| P05-G-02 | recursos, territórios e reputação do coletivo | P1 | 3 | concluida | P05-A, P05-G-01 | tests/integracao/coletivos.test.js › recursos, territórios e reputação do coletivo |
| P05-G-03 | divergência interna e troca de liderança | P1 | 3 | concluida | P05-A, P05-G-02 | tests/integracao/coletivos.test.js › divergência interna e troca de liderança |
| P05-H-01 | fila de acontecimentos agendados fora de cena | P1 | 3 | concluida | P05-G | tests/integracao/fora-de-cena.test.js › fila de acontecimentos agendados fora de cena |
| P05-H-02 | simulação agregada de populações | P1 | 3 | concluida | P05-G, P05-H-01 | tests/integracao/fora-de-cena.test.js › simulação agregada de populações |
| P05-H-03 | reativação coerente de entidades | P1 | 2 | concluida | P05-G, P05-H-02 | tests/integracao/fora-de-cena.test.js › reativação coerente de entidades |
| P05-I-01 | cadeia de aquisição rastreável por habilidade | P1 | 3 | concluida | P05-B | tests/integracao/progressao.test.js › cadeia de aquisição rastreável por habilidade |
| P05-I-02 | ensino, prática, esquecimento e transferência | P1 | 3 | concluida | P05-B, P05-I-01 | tests/integracao/progressao.test.js › ensino, prática, esquecimento e transferência |
| P05-I-03 | progressão econômica, social e política | P1 | 2 | concluida | P05-B, P05-I-02 | tests/integracao/progressao.test.js › progressão econômica, social e política |

## P06

| ID | Tarefa | Prior. | Compl. | Estado | Depende de | Evidências |
|---|---|---|---|---|---|---|
| P06-A | HTN hierárquico com horizonte móvel | P1 | 10 | concluida | P05-B, P06-A-01, P06-A-02, P06-A-03 | tests/integracao/htn.test.js › níveis obra → beat com objetivos, restrições e conclusão; tests/integracao/htn.test.js › refinamento progressivo com horizonte móvel; tests/integracao/htn.test.js › métodos HTN alternativos por tarefa narrativa |
| P06-B | Intenção autoral × intenção do personagem (IPOCL) | P1 | 7 | concluida | P05-B, P06-A, P06-B-01, P06-B-02 | tests/integracao/ipocl.test.js › intenção do autor separada da do personagem; tests/integracao/ipocl.test.js › quadros de intenção (IPOCL) com justificativa de ação voluntária |
| P06-C | Grafo causal completo | P1 | 6 | concluida | P03-F, P06-C-01, P06-C-02 | tests/integracao/grafo-causal.test.js › tipos de ligação causal (causa, motivação, condição, correlação…); tests/integracao/grafo-causal.test.js › as sete perguntas de um acontecimento respondíveis |
| P06-D | Consequências em cascata | P1 | 6 | concluida | P06-C, P06-D-01, P06-D-02 | tests/integracao/cascata.test.js › propagação de consequências em várias dimensões; tests/integracao/cascata.test.js › deduplicação, prioridade, atraso e cancelamento |
| P06-E | Replanejamento autônomo | P1 | 5 | concluida | P06-A, P06-D, P06-E-01, P06-E-02 | tests/integracao/replanejamento.test.js › gatilhos de replanejamento (morte, fracasso, recurso, descoberta…); tests/integracao/replanejamento.test.js › plano com pré-condição falsa nunca é executado |
| P06-F | Contratos de cena e beats | P1 | 10 | concluida | P06-E, P01-BUG-017, P06-F-01, P06-F-02, P06-F-03 | tests/integracao/cenas.test.js › contrato de cena completo (seção 60) |
| P06-A-01 | níveis obra → beat com objetivos, restrições e conclusão | P1 | 3 | concluida | P05-B | tests/integracao/htn.test.js › níveis obra → beat com objetivos, restrições e conclusão |
| P06-A-02 | refinamento progressivo com horizonte móvel | P1 | 4 | concluida | P05-B, P06-A-01 | tests/integracao/htn.test.js › refinamento progressivo com horizonte móvel |
| P06-A-03 | métodos HTN alternativos por tarefa narrativa | P1 | 3 | concluida | P05-B, P06-A-02 | tests/integracao/htn.test.js › métodos HTN alternativos por tarefa narrativa |
| P06-B-01 | intenção do autor separada da do personagem | P1 | 4 | concluida | P05-B, P06-A | tests/integracao/ipocl.test.js › intenção do autor separada da do personagem |
| P06-B-02 | quadros de intenção (IPOCL) com justificativa de ação voluntária | P1 | 3 | concluida | P05-B, P06-A, P06-B-01 | tests/integracao/ipocl.test.js › quadros de intenção (IPOCL) com justificativa de ação voluntária |
| P06-C-01 | tipos de ligação causal (causa, motivação, condição, correlação…) | P1 | 3 | concluida | P03-F | tests/integracao/grafo-causal.test.js › tipos de ligação causal (causa, motivação, condição, correlação…) |
| P06-C-02 | as sete perguntas de um acontecimento respondíveis | P1 | 3 | concluida | P03-F, P06-C-01 | tests/integracao/grafo-causal.test.js › as sete perguntas de um acontecimento respondíveis |
| P06-D-01 | propagação de consequências em várias dimensões | P1 | 3 | concluida | P06-C | tests/integracao/cascata.test.js › propagação de consequências em várias dimensões |
| P06-D-02 | deduplicação, prioridade, atraso e cancelamento | P1 | 3 | concluida | P06-C, P06-D-01 | tests/integracao/cascata.test.js › deduplicação, prioridade, atraso e cancelamento |
| P06-E-01 | gatilhos de replanejamento (morte, fracasso, recurso, descoberta…) | P1 | 3 | concluida | P06-A, P06-D | tests/integracao/replanejamento.test.js › gatilhos de replanejamento (morte, fracasso, recurso, descoberta…) |
| P06-E-02 | plano com pré-condição falsa nunca é executado | P1 | 2 | concluida | P06-A, P06-D, P06-E-01 | tests/integracao/replanejamento.test.js › plano com pré-condição falsa nunca é executado; tests/propriedades/invariantes.test.js › 18 · planos impossíveis são rejeitados ou recalculados |
| P06-F-01 | contrato de cena completo (seção 60) | P1 | 2 | concluida | P06-E | tests/integracao/cenas.test.js › contrato de cena completo (seção 60) |
| P06-F-02 | funções de cena (estabelecer, complicar, revelar, descansar…) | P1 | 3 | concluida | P06-E, P06-F-01 | tests/integracao/cenas.test.js › funções de cena (estabelecer, complicar, revelar, descansar…) |
| P06-F-03 | beats como unidade que gera texto | P1 | 3 | concluida | P06-E, P06-F-02 | tests/integracao/cenas.test.js › beats como unidade que gera texto |

## P07

| ID | Tarefa | Prior. | Compl. | Estado | Depende de | Evidências |
|---|---|---|---|---|---|---|
| P07-A | Arcos hierárquicos e fractais | P0 | 8 | pendente | P06-A, P07-A-01, P07-A-02, P07-A-03 | — |
| P07-B | Diretor multidimensional (28 dimensões) | P0 | 7 | pendente | P07-A, P07-B-01, P07-B-02 | — |
| P07-C | Controle adaptativo de ritmo (substitui a curva global) | P0 | 8 | pendente | P07-B, P01-BUG-033, P07-C-01, P07-C-02 | — |
| P07-D | Suspense, curiosidade e surpresa informacionais | P0 | 5 | pendente | P04-E, P07-B, P07-D-01, P07-D-02 | — |
| P07-E | Mistérios e perguntas narrativas persistentes | P0 | 6 | pendente | P06-C, P07-A, P07-E-01, P07-E-02 | — |
| P07-F | Preparação e pagamento com memória persistente | P0 | 5 | pendente | P04-B, P07-E, P07-F-01, P07-F-02 | — |
| P07-G | Temas, motivos e símbolos | P0 | 6 | pendente | P07-A, P07-G-01, P07-G-02 | — |
| P07-A-01 | arcos de vários tipos e escalas simultâneos | P0 | 3 | concluida | P06-A | tests/narratologia/arcos.test.js › arcos de vários tipos e escalas simultâneos; tests/narratologia/arcos.test.js › o registro de arcos sobrevive à retomada e não muda o texto |
| P07-A-02 | ciclo de vida por condições (não por capítulo fixo) | P0 | 3 | pendente | P06-A, P07-A-01 | — |
| P07-A-03 | arcos adormecidos e retomados | P0 | 2 | pendente | P06-A, P07-A-02 | — |
| P07-B-01 | 28 dimensões medidas por nível narrativo | P0 | 4 | pendente | P07-A | — |
| P07-B-02 | metas por arco, gênero e cena | P0 | 3 | pendente | P07-A, P07-B-01 | — |
| P07-C-01 | controle por erro (alvo − observado) com suavização e histerese | P0 | 4 | pendente | P07-B, P01-BUG-033 | — |
| P07-C-02 | memória de saturação e descanso | P0 | 2 | pendente | P07-B, P07-C-01 | — |
| P07-D-01 | suspense, curiosidade e surpresa como medidas separadas | P0 | 3 | pendente | P04-E, P07-B | — |
| P07-D-02 | improbabilidade sem plausibilidade não é recompensada | P0 | 2 | pendente | P04-E, P07-B, P07-D-01 | — |
| P07-E-01 | perguntas narrativas com todos os campos da seção 67 | P0 | 3 | pendente | P06-C, P07-A | — |
| P07-E-02 | mistério com verdade oculta, pistas e falsas pistas justificáveis | P0 | 3 | pendente | P06-C, P07-A, P07-E-01 | — |
| P07-F-01 | preparações persistentes consultadas na memória | P0 | 3 | pendente | P04-B, P07-E | — |
| P07-F-02 | janela narrativa e alternativas de resolução | P0 | 2 | pendente | P04-B, P07-E, P07-F-01 | — |
| P07-G-01 | tema principal e motivos influenciam escolhas | P0 | 3 | pendente | P07-A | — |
| P07-G-02 | paralelismos e contrastes entre arcos | P0 | 3 | pendente | P07-A, P07-G-01 | — |

## P08

| ID | Tarefa | Prior. | Compl. | Estado | Depende de | Evidências |
|---|---|---|---|---|---|---|
| P08-A | Separação fábula × discurso | P1 | 6 | concluida | P03-G, P08-A-01, P08-A-02 | tests/integracao/fabula-discurso.test.js › narrar o mesmo acontecimento por duas perspectivas |
| P08-B | Planejamento discursivo | P1 | 6 | pendente | P08-A, P08-B-01, P08-B-02 | — |
| P08-C | Dramatização, plausibilidade pragmática e retórica fundamentada | P1 | 16 | pendente | P06-F, P08-B, P01-BUG-025, P01-BUG-027, P08-C-01, P08-C-02, P08-C-03, P08-C-04 | — |
| P08-D | Focalização real (1ª pessoa, não confiável…) | P1 | 6 | pendente | P04-D, P08-B, P08-D-01, P08-D-02 | — |
| P08-E | Informação do leitor | P1 | 3 | pendente | P04-E, P08-B, P08-E-01 | — |
| P08-A-01 | ordem, duração e frequência separadas da fábula | P1 | 3 | concluida | P03-G | tests/integracao/fabula-discurso.test.js › ordem, duração e frequência separadas da fábula |
| P08-A-02 | narrar o mesmo acontecimento por duas perspectivas | P1 | 3 | concluida | P03-G, P08-A-01 | tests/integracao/fabula-discurso.test.js › narrar o mesmo acontecimento por duas perspectivas |
| P08-B-01 | relações retóricas decidem os conectivos | P1 | 3 | pendente | P08-A | — |
| P08-B-02 | progressão temática e informação conhecida/nova | P1 | 3 | pendente | P08-A, P08-B-01 | — |
| P08-C-01 | decisão mostrar/resumir/omitir por importância | P1 | 3 | pendente | P06-F, P08-B | — |
| P08-C-02 | dramatização intenção → fala → reação → mudança | P1 | 4 | pendente | P06-F, P08-B, P08-C-01 | — |
| P08-C-03 | plausibilidade pragmática das ações | P1 | 3 | pendente | P06-F, P08-B, P01-BUG-025 | — |
| P08-C-04 | intensidade retórica com pré-condição | P1 | 2 | pendente | P06-F, P08-B, P01-BUG-027 | — |
| P08-D-01 | primeira pessoa e terceira limitada restringem o que é dito | P1 | 3 | pendente | P04-D, P08-B | — |
| P08-D-02 | narrador não confiável com distância controlada | P1 | 3 | pendente | P04-D, P08-B, P08-D-01 | — |
| P08-E-01 | controle do que o leitor sabe decide revelações | P1 | 3 | pendente | P04-E, P08-B | — |

## P09

| ID | Tarefa | Prior. | Compl. | Estado | Depende de | Evidências |
|---|---|---|---|---|---|---|
| P09-A | Frames semânticos | P2 | 6 | concluida | P03-A, P09-A-01, P09-A-02 | tests/linguistica/frames.test.js › biblioteca de frames com papéis tipados e construções; tests/linguistica/frames.test.js › herança e composição de frames |
| P09-B | Gramática composicional como caminho principal | P2 | 14 | pendente | P09-A, P01-BUG-035, P09-B-01, P09-B-02, P09-B-03 | — |
| P09-C | Morfologia, léxico e desambiguação | P2 | 6 | pendente | P09-B, P09-C-01, P09-C-02 | — |
| P09-D | Modelos estatísticos não neurais | P2 | 6 | pendente | P09-C, P09-D-01, P09-D-02 | — |
| P09-E | Correferência (Centering) | P2 | 3 | pendente | P08-B, P09-B, P09-E-01 | — |
| P09-F | Estilo literário configurável | P2 | 5 | pendente | P09-B, P09-D, P09-F-01, P09-F-02 | — |
| P09-G | Diversidade semântica multinível | P2 | 7 | pendente | P03-A, P09-F, P01-BUG-028, P09-G-01, P09-G-02 | — |
| P09-A-01 | biblioteca de frames com papéis tipados e construções | P2 | 4 | concluida | P03-A | tests/linguistica/frames.test.js › biblioteca de frames com papéis tipados e construções |
| P09-A-02 | herança e composição de frames | P2 | 2 | concluida | P03-A, P09-A-01 | tests/linguistica/frames.test.js › herança e composição de frames |
| P09-B-01 | realização intenção → frame → sintaxe → morfologia | P2 | 5 | pendente | P09-A | — |
| P09-B-02 | subordinação, coordenação, elipse e voz passiva | P2 | 4 | pendente | P09-A, P09-B-01 | — |
| P09-B-03 | moldes só como fallback controlado | P2 | 3 | pendente | P09-A, P09-B-02 | — |
| P09-C-01 | concordância e regência estruturais (não por regex) | P2 | 3 | pendente | P09-B | — |
| P09-C-02 | desambiguação de sentidos com identificadores | P2 | 3 | pendente | P09-B, P09-C-01 | — |
| P09-D-01 | n-gramas com Kneser-Ney para escolher realizações | P2 | 3 | pendente | P09-C | — |
| P09-D-02 | gramática ponderada (PCFG) para escolher estruturas | P2 | 3 | pendente | P09-C, P09-D-01 | — |
| P09-E-01 | Centering: escolha de pronome, nome ou sujeito oculto | P2 | 3 | pendente | P08-B, P09-B | — |
| P09-F-01 | perfis de estilo por gênero com parâmetros | P2 | 3 | pendente | P09-B, P09-D | — |
| P09-F-02 | estilo como preferência, não cota | P2 | 2 | pendente | P09-B, P09-D, P09-F-01 | — |
| P09-G-01 | repetição semântica por nível (ação, cena, conflito, arco) | P2 | 3 | pendente | P03-A, P09-F | — |
| P09-G-02 | recuperar a perda de diversidade da v4.8 | P2 | 2 | pendente | P03-A, P09-F | — |

## P10

| ID | Tarefa | Prior. | Compl. | Estado | Depende de | Evidências |
|---|---|---|---|---|---|---|
| P10-A | Conversação proposicional | P2 | 9 | concluida | P04-D, P09-A, P01-BUG-026, P10-A-01, P10-A-02 | tests/integracao/conversa.test.js › resposta sobre o conteúdo perguntado |
| P10-B | Atos de fala com conteúdo | P2 | 6 | pendente | P10-A, P10-B-01, P10-B-02 | — |
| P10-C | Pragmática e subtexto | P2 | 5 | pendente | P05-E, P10-B, P10-C-01, P10-C-02 | — |
| P10-D | Voz individual adaptativa | P2 | 6 | pendente | P05-C, P09-F, P10-D-01, P10-D-02 | — |
| P10-A-01 | estado de conversa com proposições e questões abertas | P2 | 3 | concluida | P04-D, P09-A | tests/integracao/conversa.test.js › estado de conversa com proposições e questões abertas |
| P10-A-02 | resposta sobre o conteúdo perguntado | P2 | 4 | concluida | P04-D, P09-A, P01-BUG-026 | tests/integracao/conversa.test.js › resposta sobre o conteúdo perguntado |
| P10-B-01 | 26 atos de fala com conteúdo, intenção e efeitos | P2 | 4 | pendente | P10-A | — |
| P10-B-02 | pares adjacentes e reparação conversacional | P2 | 2 | pendente | P10-A, P10-B-01 | — |
| P10-C-01 | literal × intenção × emoção demonstrada | P2 | 3 | pendente | P05-E, P10-B | — |
| P10-C-02 | silêncio e comunicação não verbal com significado | P2 | 2 | pendente | P05-E, P10-B, P10-C-01 | — |
| P10-D-01 | perfil linguístico por personagem | P2 | 3 | pendente | P05-C, P09-F | — |
| P10-D-02 | voz se adapta a interlocutor e emoção | P2 | 3 | pendente | P05-C, P09-F, P10-D-01 | — |

## P11

| ID | Tarefa | Prior. | Compl. | Estado | Depende de | Evidências |
|---|---|---|---|---|---|---|
| P11-A | Críticos estruturados com semântica | P1 | 8 | concluida | P03-G, P01-BUG-018, P11-A-01, P11-A-02 | tests/integracao/criticos.test.js › críticos semânticos sem regex de superfície |
| P11-B | Cobertura: válido/inválido/desconhecido/não aplicável | P1 | 4 | concluida | P11-A, P01-BUG-019, P11-B-01 | tests/integracao/cobertura.test.js › válido/inválido/desconhecido/não aplicável em todos os críticos |
| P11-C | Avaliação multiobjetivo lexicográfica | P1 | 5 | pendente | P11-B, P11-C-01, P11-C-02 | — |
| P11-D | Reescrita dramática e estrutural | P1 | 7 | pendente | P08-C, P10-C, P11-D-01, P11-D-02 | — |
| P11-E | Revisão transacional (confirmar após validar) | P1 | 7 | pendente | P01-B, P11-D, P01-BUG-020, P11-E-01, P11-E-02 | — |
| P11-F | Calibração revista (não só estragos) | P1 | 5 | pendente | P11-C, P01-BUG-034, P11-F-01 | — |
| P11-A-01 | críticos devolvem evidência estruturada (seção 97) | P1 | 3 | concluida | P03-G | tests/integracao/criticos.test.js › críticos devolvem evidência estruturada (seção 97) |
| P11-A-02 | críticos semânticos sem regex de superfície | P1 | 3 | concluida | P03-G, P11-A-01 | tests/integracao/criticos.test.js › críticos semânticos sem regex de superfície |
| P11-B-01 | válido/inválido/desconhecido/não aplicável em todos os críticos | P1 | 2 | concluida | P11-A | tests/integracao/cobertura.test.js › válido/inválido/desconhecido/não aplicável em todos os críticos |
| P11-C-01 | seleção lexicográfica: restrições antes de preferências | P1 | 3 | pendente | P11-B | — |
| P11-C-02 | fronteira de Pareto entre candidatos válidos | P1 | 2 | pendente | P11-B, P11-C-01 | — |
| P11-D-01 | revisão discursiva (ordem, foco, transições) | P1 | 3 | pendente | P08-C, P10-C | — |
| P11-D-02 | revisão dramática e estrutural com replanejamento | P1 | 4 | pendente | P08-C, P10-C, P11-D-01 | — |
| P11-E-01 | confirmação só depois da revisão | P1 | 3 | pendente | P01-B, P11-D, P01-BUG-020 | — |
| P11-E-02 | limite de revisão sem aceitar contradição | P1 | 2 | pendente | P01-B, P11-D, P11-E-01 | — |
| P11-F-01 | calibração com textos reais, não só estragos | P1 | 3 | pendente | P11-C | — |

## P12

| ID | Tarefa | Prior. | Compl. | Estado | Depende de | Evidências |
|---|---|---|---|---|---|---|
| P12-A | Composição de situações integrada | P0 | 3 | pendente | P06-F, P12-A-01 | — |
| P12-B | Operadores criativos | P2 | 4 | pendente | P12-A, P12-B-01 | — |
| P12-C | Conceitos novos integrados à ontologia | P2 | 3 | pendente | P03-D, P12-B, P12-C-01 | — |
| P12-D | Probabilidades adaptativas (softmax estável) | P2 | 2 | pendente | P12-B, P12-D-01 | — |
| P12-A-01 | situação = agentes + objetivos + recursos + restrições + conflito | P0 | 3 | pendente | P06-F | — |
| P12-B-01 | 15 operadores criativos sobre estruturas semânticas | P2 | 4 | pendente | P12-A | — |
| P12-C-01 | conceito novo integrado à ontologia e à memória | P2 | 3 | pendente | P03-D, P12-B | — |
| P12-D-01 | softmax estável com temperatura e invalidez zerada | P2 | 2 | pendente | P12-B | — |

## P13

| ID | Tarefa | Prior. | Compl. | Estado | Depende de | Evidências |
|---|---|---|---|---|---|---|
| P13-A | Eliminar dependência do piloto | P1 | 13 | implementada | P03-G, P06-A, P01-BUG-024, P01-BUG-037, P13-A-01, P13-A-02 | tests/integracao/sem-piloto.test.js › enredo genérico sem nomes do piloto no núcleo |
| P13-B | Pacotes independentes e composição | P1 | 3 | pendente | P13-A, P13-B-01 | — |
| P13-C | Importação de premissas | P1 | 6 | pendente | P13-B, P13-C-01, P13-C-02 | — |
| P13-D | Multiverso completo (inventário e objetivos influenciam) | P1 | 8 | pendente | P04-A, P13-B, P01-BUG-022, P13-D-01, P13-D-02 | — |
| P13-E | Cânone e divergências com recálculo | P1 | 4 | pendente | P06-C, P13-D, P13-E-01 | — |
| P13-A-01 | elenco livre (sem papéis G/M/B/A obrigatórios) | P1 | 5 | concluida | P03-G, P06-A, P01-BUG-024 | tests/integracao/sem-piloto.test.js › elenco livre (sem papéis G/M/B/A obrigatórios) |
| P13-A-02 | enredo genérico sem nomes do piloto no núcleo | P1 | 4 | concluida | P03-G, P06-A, P13-A-01 | tests/integracao/sem-piloto.test.js › enredo genérico sem nomes do piloto no núcleo |
| P13-B-01 | pastas generos/, premissas/, sistemas/ e estilos/ | P1 | 3 | pendente | P13-A | — |
| P13-C-01 | importação de premissa em JSON validada | P1 | 3 | pendente | P13-B | — |
| P13-C-02 | texto livre interpretado dentro da cobertura | P1 | 3 | pendente | P13-B, P13-C-01 | — |
| P13-D-01 | inventário e objetivos importados influenciam cenas | P1 | 3 | pendente | P04-A, P13-B, P01-BUG-022 | — |
| P13-D-02 | compatibilidade e conversão entre universos | P1 | 3 | pendente | P04-A, P13-B, P13-D-01 | — |
| P13-E-01 | eventos canônicos com dependências | P1 | 4 | pendente | P06-C, P13-D, P01-BUG-028 | — |

## KB

| ID | Tarefa | Prior. | Compl. | Estado | Depende de | Evidências |
|---|---|---|---|---|---|---|
| KB-A | Auditoria das bases existentes | P2 | 2 | concluida | P00-A, KB-A-01 | tests/integracao/bases.test.js › inventário das bases com origem, licença e cobertura |
| KB-B | Recursos linguísticos | P2 | 3 | pendente | KB-A, P09-A, KB-B-01 | — |
| KB-C | Recursos semânticos | P2 | 3 | pendente | KB-A, P03-A, KB-C-01 | — |
| KB-D | Bibliotecas narratológicas | P2 | 3 | pendente | KB-A, P07-A, KB-D-01 | — |
| KB-E | Pipeline de conhecimento | P2 | 3 | pendente | KB-B, KB-C, KB-D, KB-E-01 | — |
| KB-A-01 | inventário das bases com origem, licença e cobertura | P2 | 2 | concluida | P00-A | tests/integracao/bases.test.js › inventário das bases com origem, licença e cobertura |
| KB-B-01 | valência e frames verbais a partir das bases existentes | P2 | 3 | pendente | KB-A, P09-A | — |
| KB-C-01 | relações conceituais integradas à recuperação e à desambiguação | P2 | 3 | pendente | KB-A, P03-A | — |
| KB-D-01 | bibliotecas de situações, conflitos e dilemas com pré-condições | P2 | 3 | pendente | KB-A, P07-A | — |
| KB-E-01 | pipeline importar → validar → deduplicar → indexar → versionar | P2 | 3 | pendente | KB-B, KB-C, KB-D | — |

## P14

| ID | Tarefa | Prior. | Compl. | Estado | Depende de | Evidências |
|---|---|---|---|---|---|---|
| P14-A | Aprendizado estatístico | P2 | 3 | pendente | P11-C, P14-A-01 | — |
| P14-B | Preferências e feedback | P2 | 2 | pendente | P14-A, P14-B-01 | — |
| P14-C | Versionamento e congelamento de parâmetros | P2 | 2 | pendente | P14-B, P14-C-01 | — |
| P14-A-01 | bandits e atualização bayesiana de estratégias | P2 | 3 | pendente | P11-C | — |
| P14-B-01 | aprendizado separado por obra, estilo, personagem e usuário | P2 | 2 | pendente | P14-A | — |
| P14-C-01 | parâmetros versionados e congeláveis | P2 | 2 | pendente | P14-B | — |

## P15

| ID | Tarefa | Prior. | Compl. | Estado | Depende de | Evidências |
|---|---|---|---|---|---|---|
| P15-A | Refatoração arquitetural de obra.js | P1 | 8 | pendente | P15-A-01, P15-A-02 | — |
| P15-B | Auditoria matemática (NaN, overflow, spreads) | P1 | 3 | implementada | P15-B-01 | tests/propriedades/matematica.test.js › softmax soma 1; tests/propriedades/matematica.test.js › máximo e mínimo de 1 milhão |
| P15-C | Determinismo e RNG por subsistema e decisão | P1 | 20 | concluida | P01-B, P15-C-01, P15-C-02, P15-C-03, P15-C-04, P15-C-05 | tests/persistencia/checkpoint.test.js › retomar do checkpoint produz exatamente os capítulos restantes, sem regenerar os anteriores; tests/regressao/determinismo.test.js › RNG separado por subsistema com semente derivada da decisão |
| P15-D | Controle combinatório adaptativo | P1 | 5 | pendente | P06-A, P01-BUG-015, P15-D-01 | — |
| P15-E | Paralelismo determinístico | P1 | 3 | pendente | P15-C, P15-D, P15-E-01 | — |
| P15-F | Observabilidade completa | P1 | 6 | concluida | P15-F-01, P15-F-02 | tests/integracao/observabilidade.test.js › rastreio frase → sintaxe → evento → intenção → arco; tests/integracao/observabilidade.test.js › inspetor de mundo, agentes e candidatos no site |
| P15-A-01 | obra.js dividido por responsabilidade com contratos | P1 | 5 | pendente | — | — |
| P15-A-02 | tipos formais (seção 120) em JSDoc com validação | P1 | 3 | pendente | P15-A-01 | — |
| P15-B-01 | auditoria de todas as fórmulas listadas na seção 121 | P1 | 3 | pendente | — | — |
| P15-C-01 | RNG separado por subsistema com semente derivada da decisão | P1 | 4 | concluida | P01-B, P15-C-02, P15-C-03, P15-C-04, P15-C-05 | tests/regressao/determinismo.test.js › RNG separado por subsistema com semente derivada da decisão |
| P15-C-02 | roteiro de ações do mundo por cena e geradores por subsistema | P1 | 3 | concluida | P01-B | tests/regressao/determinismo.test.js › roteiro de ações do mundo por cena e geradores por subsistema |
| P15-C-03 | estrutura da cena decidida fora da prosa (lugar, companhia, saltos de tempo, cenas extras) | P1 | 4 | concluida | P01-B, P15-C-02 | tests/regressao/determinismo.test.js › estrutura da cena decidida fora da prosa (lugar, companhia, saltos de tempo, cenas extras) |
| P15-C-04 | consequências das falas decididas pela cena (o que se aprende, como a relação muda) | P1 | 5 | concluida | P01-B, P15-C-03 | tests/regressao/determinismo.test.js › consequências das falas decididas pela cena (o que se aprende, como a relação muda) |
| P15-C-05 | objetivos, escolhas e consequências do enredo independentes da prosa | P1 | 4 | concluida | P01-B, P15-C-04 | tests/regressao/determinismo.test.js › objetivos, escolhas e consequências do enredo independentes da prosa |
| P15-D-01 | orçamentos adaptativos por subsistema com comportamento seguro | P1 | 3 | pendente | P06-A | — |
| P15-E-01 | avaliação de candidatos em workers determinística | P1 | 3 | pendente | P15-C, P15-D | — |
| P15-F-01 | rastreio frase → sintaxe → evento → intenção → arco | P1 | 3 | concluida | — | tests/integracao/observabilidade.test.js › rastreio frase → sintaxe → evento → intenção → arco |
| P15-F-02 | inspetor de mundo, agentes e candidatos no site | P1 | 3 | concluida | P15-F-01 | tests/integracao/observabilidade.test.js › inspetor de mundo, agentes e candidatos no site |

## P16

| ID | Tarefa | Prior. | Compl. | Estado | Depende de | Evidências |
|---|---|---|---|---|---|---|
| P16-A | Testes adversariais e de propriedades (invariantes) | P1 | 7 | concluida | P16-A-01, P16-A-02 | tests/propriedades/invariantes.test.js › 2 · entidade possui identidade estável; tests/propriedades/invariantes.test.js › sequências aleatórias de TODOS os operadores nunca quebram as invariantes 1, 2, 6 e 15 nem lançam erro |
| P16-B | Testes linguísticos (corpus) | P1 | 3 | pendente | P09-F, P16-B-01 | — |
| P16-C | Testes narratológicos | P1 | 3 | pendente | P07-G, P16-C-01 | — |
| P16-D | Testes de persistência e corrupção | P1 | 3 | pendente | P02-G, P16-D-01 | — |
| P16-E | Testes de escala progressivos | P1 | 4 | pendente | P02-G, P15-D, P16-E-01 | — |
| P16-F | Teste de memória longínqua | P1 | 4 | concluida | P04-C, P16-F-01 | tests/longa-duracao/memoria-longinqua.test.js › cenário da seção 129 (promessa no cap. 1 paga no 50.000) |
| P16-G | Testes multiversais | P1 | 3 | pendente | P13-E, P16-G-01 | — |
| P16-H | Benchmark literário integral | P1 | 3 | pendente | P11-F, P13-E, P16-H-01 | — |
| P16-I | Validação de 100 mil+ capítulos | P1 | 5 | pendente | P16-D, P16-E, P16-F, P16-G, P16-I-01 | — |
| P16-A-01 | as 18 invariantes da seção 127 em testes de propriedade | P1 | 4 | concluida | — | tests/propriedades/invariantes.test.js › 1 · evento rejeitado não modifica o estado confirmado; tests/propriedades/invariantes.test.js › 6 · o histórico reconstrói o estado autoritativo; tests/propriedades/invariantes.test.js › 15 · objetos transportados mantêm relações apropriadas; tests/propriedades/invariantes.test.js › 18 · planos impossíveis são rejeitados ou recalculados |
| P16-A-02 | fuzzing do núcleo e da linguagem de ações | P1 | 3 | concluida | P16-A-01 | tests/propriedades/invariantes.test.js › sequências aleatórias de TODOS os operadores nunca quebram as invariantes 1, 2, 6 e 15 nem lançam erro |
| P16-B-01 | corpus de casos linguísticos difíceis | P1 | 3 | pendente | P09-F | — |
| P16-C-01 | testes de arco, clímax e pagamento | P1 | 3 | pendente | P07-G | — |
| P16-D-01 | corrupção e recuperação de salvos e frio | P1 | 3 | pendente | P02-G | — |
| P16-E-01 | escala 10 → 100.000 capítulos em modo semântico | P1 | 4 | pendente | P02-G, P15-D | — |
| P16-F-01 | cenário da seção 129 (promessa no cap. 1 paga no 50.000) | P1 | 4 | concluida | P04-C | tests/longa-duracao/memoria-longinqua.test.js › cenário da seção 129 (promessa no cap. 1 paga no 50.000) |
| P16-G-01 | viagens com preservação de estado (seção 111) | P1 | 3 | pendente | P13-E | — |
| P16-H-01 | benchmark literário com prosa humana de referência | P1 | 3 | pendente | P11-F, P13-E | — |
| P16-I-01 | 100.000+ capítulos com amostragem integral | P1 | 5 | pendente | P16-D, P16-E, P16-F, P16-G | — |

## P17

| ID | Tarefa | Prior. | Compl. | Estado | Depende de | Evidências |
|---|---|---|---|---|---|---|
| P17-A | Auditoria de integração e ablação | P0 | 4 | pendente | P16-H, P16-I, P18-J, P17-A-01 | — |
| P17-B | Verificação de cobertura | P0 | 2 | pendente | P17-A, P17-B-01 | — |
| P17-C | Correção de pendências finais | P0 | 2 | pendente | P17-B, P17-C-01 | — |
| P17-D | Relatório final | P0 | 2 | pendente | P17-C, P17-D-01 | — |
| P17-A-01 | ablação de cada subsistema mostra influência real | P0 | 4 | pendente | P16-H, P16-I, P18-J | — |
| P17-B-01 | cobertura de 100% dos requisitos com evidência | P0 | 2 | pendente | P17-A | — |
| P17-C-01 | pendências finais corrigidas ou registradas | P0 | 2 | pendente | P17-B | — |
| P17-D-01 | relatório final com números reproduzíveis | P0 | 2 | pendente | P17-C | — |

## P18

| ID | Tarefa | Prior. | Compl. | Estado | Depende de | Evidências |
|---|---|---|---|---|---|---|
| P18-A | Fontes motivacionais e critérios de avaliação | P0 | 8 | pendente | P05-C, P18-A-01, P18-A-02, P18-A-03 | — |
| P18-B | Cadeias de porquês (grafo motivacional em camadas) | P0 | 9 | pendente | P18-A, P18-B-01, P18-B-02, P18-B-03 | — |
| P18-C | Objetivos com durabilidade, mutabilidade e reavaliação | P0 | 8 | pendente | P18-B, P18-C-01, P18-C-02, P18-C-03 | — |
| P18-D | Deliberação unificada (psicologia e planejamento na geração) | P0 | 15 | pendente | P18-A, P18-C, P18-D-01, P18-D-02, P18-D-03, P18-D-04 | — |
| P18-E | Acordos, reciprocidade e negociação | P0 | 11 | pendente | P18-D, P05-F, P18-E-01, P18-E-02, P18-E-03, P18-E-04 | — |
| P18-F | Teoria da mente motivacional na geração | P0 | 9 | pendente | P18-D, P05-E, P18-F-01, P18-F-02, P18-F-03 | — |
| P18-G | Narrador como diretor dramático | P0 | 10 | pendente | P18-D, P08-B, P18-G-01, P18-G-02, P18-G-03 | — |
| P18-H | Agentes coletivos motivados na geração | P0 | 7 | pendente | P18-D, P05-G, P18-H-01, P18-H-02 | — |
| P18-I | Perfil de agente extensível e ficha em JSON | P0 | 10 | pendente | P18-A, P18-I-01, P18-I-02, P18-I-03 | — |
| P18-J | Do JSON ao livro, pronto para revisão | P0 | 14 | pendente | P18-E, P18-F, P18-G, P18-H, P18-I, P18-K, P13-C, P18-J-01, P18-J-02, P18-J-03, P18-J-04 | — |
| P18-K | Dramaturgia: do motivo ao drama | P0 | 26 | pendente | P18-D, P12-A, P07-A, P18-K-01, P18-K-02, P18-K-03, P18-K-04, P18-K-05, P18-K-06, P18-K-07, P18-K-08 | — |
| P18-A-01 | catálogo de fontes motivacionais com definição operacional | P0 | 3 | pendente | P05-C | — |
| P18-A-02 | critérios de avaliação separados das fontes | P0 | 3 | pendente | P05-C | — |
| P18-A-03 | impulso, hábito e compulsão como fontes explícitas | P0 | 2 | pendente | P05-C, P18-A-02 | — |
| P18-B-01 | toda intenção voluntária com cadeia de motivos até a raiz | P0 | 4 | pendente | P18-A | — |
| P18-B-02 | níveis SER a AÇÃO para todos os agentes de qualquer universo | P0 | 3 | pendente | P18-A, P18-B-01 | — |
| P18-B-03 | consultas por quê e para quê ligadas ao grafo causal | P0 | 2 | pendente | P18-A, P18-B-02 | — |
| P18-C-01 | durabilidade e mutabilidade dos objetivos | P0 | 3 | pendente | P18-B | — |
| P18-C-02 | reavaliação contínua com compromisso e custo de abandono | P0 | 3 | pendente | P18-B, P18-C-01 | — |
| P18-C-03 | transformações de objetivo com motivo | P0 | 2 | pendente | P18-B, P18-C-02 | — |
| P18-D-01 | deliberador único para personagem, criatura, coletivo e narrador | P0 | 5 | pendente | P18-A, P18-C | — |
| P18-D-02 | psicologia multicamadas decidindo na geração | P0 | 4 | pendente | P18-A, P18-C, P18-D-01 | — |
| P18-D-03 | restrições duras antes de preferências | P0 | 2 | pendente | P18-A, P18-C, P18-D-02 | — |
| P18-D-04 | planejador de metas, HTN e replanejamento na geração | P0 | 4 | pendente | P18-A, P18-C, P18-D-03 | — |
| P18-E-01 | acordo como entidade do núcleo | P0 | 3 | pendente | P18-D, P05-F | — |
| P18-E-02 | avaliação do acordo por valor esperado e reavaliação | P0 | 3 | pendente | P18-D, P05-F, P18-E-01 | — |
| P18-E-03 | negociação com propostas e concessões | P0 | 3 | pendente | P18-D, P05-F, P18-E-02 | — |
| P18-E-04 | quebra e traição com consequência | P0 | 2 | pendente | P18-D, P05-F, P18-E-03 | — |
| P18-F-01 | crença sobre desejos e motivos alheios | P0 | 3 | pendente | P18-D, P05-E | — |
| P18-F-02 | teoria da mente decidindo falas e mentiras na geração | P0 | 3 | pendente | P18-D, P05-E, P18-F-01 | — |
| P18-F-03 | persuasão e coerção mudam motivos alheios | P0 | 3 | pendente | P18-D, P05-E, P18-F-02 | — |
| P18-G-01 | objetivos do diretor dramático sobre a experiência do leitor | P0 | 3 | pendente | P18-D, P08-B | — |
| P18-G-02 | as 8 funções do narrador escolhidas por deliberação | P0 | 4 | pendente | P18-D, P08-B, P18-G-01 | — |
| P18-G-03 | nenhuma ação forçada sem motivo | P0 | 3 | pendente | P18-D, P08-B, P18-G-02 | — |
| P18-H-01 | coletivos decidindo na geração | P0 | 4 | pendente | P18-D, P05-G | — |
| P18-H-02 | motivos coletivos e conflito membro × grupo | P0 | 3 | pendente | P18-D, P05-G, P18-H-01 | — |
| P18-I-01 | registro de atributos em famílias, declarado em dados | P0 | 5 | pendente | P18-A | — |
| P18-I-02 | ficha de agente em JSON com esquema e arquétipos | P0 | 3 | pendente | P18-A, P18-I-01 | — |
| P18-I-03 | evolução de atributos unificada no registro | P0 | 2 | pendente | P18-A, P18-I-02 | — |
| P18-J-01 | premissa e fichas em JSON geram obra completa em outro gênero | P0 | 5 | pendente | P18-E, P18-F, P18-G, P18-H, P18-I, P18-K, P13-C | — |
| P18-J-02 | exportação anotada para pós-edição com IA | P0 | 3 | pendente | P18-E, P18-F, P18-G, P18-H, P18-I, P18-K, P13-C | — |
| P18-J-03 | benchmark de agência | P0 | 3 | pendente | P18-E, P18-F, P18-G, P18-H, P18-I, P18-K, P13-C, P18-J-02 | — |
| P18-J-04 | verificação de fidelidade da pós-edição por IA | P0 | 3 | pendente | P18-E, P18-F, P18-G, P18-H, P18-I, P18-K, P13-C, P18-J-02 | — |
| P18-K-01 | conflito nasce de objetivos incompatíveis, com apostas ditas antes | P0 | 4 | pendente | P18-D, P12-A, P07-A | — |
| P18-K-02 | escalada por tentativa e desfecho | P0 | 3 | pendente | P18-D, P12-A, P07-A, P18-K-01 | — |
| P18-K-03 | viradas por condição e clímax pela escolha do protagonista | P0 | 4 | pendente | P18-D, P12-A, P07-A, P18-K-02 | — |
| P18-K-04 | cena e sequela | P0 | 3 | pendente | P18-D, P12-A, P07-A, P18-K-01 | — |
| P18-K-05 | arco interno para qualquer universo | P0 | 3 | pendente | P18-D, P12-A, P07-A, P18-B | — |
| P18-K-06 | oposição com agência | P0 | 3 | pendente | P18-D, P12-A, P07-A, P18-K-01 | — |
| P18-K-07 | investimento do leitor e surpresa justa | P0 | 3 | pendente | P18-D, P12-A, P07-A, P18-K-03 | — |
| P18-K-08 | subtramas entrelaçadas que convergem | P0 | 3 | pendente | P18-D, P12-A, P07-A, P18-K-03 | — |

# Detalhe das subtarefas abertas

## P05-F · Relacionamentos com causa rastreável

- **P05-F-01** dimensões relacionais completas (afeto a reputação) _(pendente, P1, complexidade 3)_
  - aceita quando: 19 dimensões direcionais; cada mudança com causa
  - teste: `tests/integracao/relacoes.test.js › dimensões relacionais completas (afeto a reputação)`
  - depende de: P05-D, P05-E
- **P05-F-02** percepção da relação diferente da realidade _(pendente, P1, complexidade 2)_
  - aceita quando: A acha que B confia nele; B não confia; ambos registrados
  - teste: `tests/integracao/relacoes.test.js › percepção da relação diferente da realidade`
  - depende de: P05-D, P05-E, P05-F-01
- **P05-F-03** eventos transformadores e evolução gradual _(pendente, P1, complexidade 2)_
  - aceita quando: traição muda confiança de uma vez; convivência muda devagar
  - teste: `tests/integracao/relacoes.test.js › eventos transformadores e evolução gradual`
  - depende de: P05-D, P05-E, P05-F-02

## P07-A · Arcos hierárquicos e fractais

- **P07-A-01** arcos de vários tipos e escalas simultâneos _(concluida, P0, complexidade 3)_
  - aceita quando: arcos pessoal, relacional, investigativo e político ativos ao mesmo tempo; identidade e estado
  - teste: `tests/narratologia/arcos.test.js › arcos de vários tipos e escalas simultâneos`
  - depende de: P06-A
- **P07-A-02** ciclo de vida por condições (não por capítulo fixo) _(pendente, P0, complexidade 3)_
  - aceita quando: transição de fase do arco só quando a condição narrativa vale
  - teste: `tests/narratologia/arcos.test.js › ciclo de vida por condições (não por capítulo fixo)`
  - depende de: P06-A, P07-A-01
- **P07-A-03** arcos adormecidos e retomados _(pendente, P0, complexidade 2)_
  - aceita quando: arco pausado volta com as perguntas e o estado preservados
  - teste: `tests/narratologia/arcos.test.js › arcos adormecidos e retomados`
  - depende de: P06-A, P07-A-02

## P07-B · Diretor multidimensional (28 dimensões)

- **P07-B-01** 28 dimensões medidas por nível narrativo _(pendente, P0, complexidade 4)_
  - aceita quando: cada dimensão calculada de eventos e discurso, não de contagem de categoria
  - teste: `tests/narratologia/diretor.test.js › 28 dimensões medidas por nível narrativo`
  - depende de: P07-A
- **P07-B-02** metas por arco, gênero e cena _(pendente, P0, complexidade 3)_
  - aceita quando: diretor compara observado × alvo em cada nível
  - teste: `tests/narratologia/diretor.test.js › metas por arco, gênero e cena`
  - depende de: P07-A, P07-B-01

## P07-C · Controle adaptativo de ritmo (substitui a curva global)

- **P07-C-01** controle por erro (alvo − observado) com suavização e histerese _(pendente, P0, complexidade 4)_
  - aceita quando: tensão segue o alvo do arco sem oscilar; sem a curva global como autoridade
  - teste: `tests/narratologia/ritmo.test.js › controle por erro (alvo − observado) com suavização e histerese`
  - depende de: P07-B, P01-BUG-033
- **P07-C-02** memória de saturação e descanso _(pendente, P0, complexidade 2)_
  - aceita quando: após clímax, o diretor escolhe descompressão
  - teste: `tests/narratologia/ritmo.test.js › memória de saturação e descanso`
  - depende de: P07-B, P07-C-01

## P07-D · Suspense, curiosidade e surpresa informacionais

- **P07-D-01** suspense, curiosidade e surpresa como medidas separadas _(pendente, P0, complexidade 3)_
  - aceita quando: surpresa = −log2 P(e|contexto) do modelo do leitor; entropia das perguntas abertas
  - teste: `tests/narratologia/suspense.test.js › suspense, curiosidade e surpresa como medidas separadas`
  - depende de: P04-E, P07-B
- **P07-D-02** improbabilidade sem plausibilidade não é recompensada _(pendente, P0, complexidade 2)_
  - aceita quando: evento absurdo tem surpresa alta e plausibilidade baixa → rejeitado
  - teste: `tests/narratologia/suspense.test.js › improbabilidade sem plausibilidade não é recompensada`
  - depende de: P04-E, P07-B, P07-D-01

## P07-E · Mistérios e perguntas narrativas persistentes

- **P07-E-01** perguntas narrativas com todos os campos da seção 67 _(pendente, P0, complexidade 3)_
  - aceita quando: idade, última progressão e condições de resolução; pergunta sem progresso por muito tempo é escalada ou resolvida
  - teste: `tests/narratologia/misterios.test.js › perguntas narrativas com todos os campos da seção 67`
  - depende de: P06-C, P07-A
- **P07-E-02** mistério com verdade oculta, pistas e falsas pistas justificáveis _(pendente, P0, complexidade 3)_
  - aceita quando: revelação só depois de pistas suficientes; falsa pista tem explicação
  - teste: `tests/narratologia/misterios.test.js › mistério com verdade oculta, pistas e falsas pistas justificáveis`
  - depende de: P06-C, P07-A, P07-E-01

## P07-F · Preparação e pagamento com memória persistente

- **P07-F-01** preparações persistentes consultadas na memória _(pendente, P0, complexidade 3)_
  - aceita quando: pagamento de preparação de 1.000 capítulos atrás com janela de memória
  - teste: `tests/narratologia/preparacao.test.js › preparações persistentes consultadas na memória`
  - depende de: P04-B, P07-E
- **P07-F-02** janela narrativa e alternativas de resolução _(pendente, P0, complexidade 2)_
  - aceita quando: preparação expira ou é paga; nunca some calada
  - teste: `tests/narratologia/preparacao.test.js › janela narrativa e alternativas de resolução`
  - depende de: P04-B, P07-E, P07-F-01

## P07-G · Temas, motivos e símbolos

- **P07-G-01** tema principal e motivos influenciam escolhas _(pendente, P0, complexidade 3)_
  - aceita quando: candidato alinhado ao tema ganha peso; sem menção forçada
  - teste: `tests/narratologia/temas.test.js › tema principal e motivos influenciam escolhas`
  - depende de: P07-A
- **P07-G-02** paralelismos e contrastes entre arcos _(pendente, P0, complexidade 3)_
  - aceita quando: detecção de paralelo estrutural entre dois arcos
  - teste: `tests/narratologia/temas.test.js › paralelismos e contrastes entre arcos`
  - depende de: P07-A, P07-G-01

## P08-B · Planejamento discursivo

- **P08-B-01** relações retóricas decidem os conectivos _(pendente, P1, complexidade 3)_
  - aceita quando: conectivo sai da relação (causa → "porque"); contraste sem relação é erro
  - teste: `tests/integracao/plano-discursivo.test.js › relações retóricas decidem os conectivos`
  - depende de: P08-A
- **P08-B-02** progressão temática e informação conhecida/nova _(pendente, P1, complexidade 3)_
  - aceita quando: frase começa pelo conhecido; transições de cena explícitas
  - teste: `tests/integracao/plano-discursivo.test.js › progressão temática e informação conhecida/nova`
  - depende de: P08-A, P08-B-01

## P08-C · Dramatização, plausibilidade pragmática e retórica fundamentada

- **P08-C-01** decisão mostrar/resumir/omitir por importância _(pendente, P1, complexidade 3)_
  - aceita quando: acontecimento importante dramatizado; trivial resumido
  - teste: `tests/integracao/dramatizacao.test.js › decisão mostrar/resumir/omitir por importância`
  - depende de: P06-F, P08-B
- **P08-C-02** dramatização intenção → fala → reação → mudança _(pendente, P1, complexidade 4)_
  - aceita quando: a ofensa de Yaga vira cena com fala e reação; relação muda com causa
  - teste: `tests/integracao/dramatizacao.test.js › dramatização intenção → fala → reação → mudança`
  - depende de: P06-F, P08-B, P08-C-01
- **P08-C-03** plausibilidade pragmática das ações _(pendente, P1, complexidade 3)_
  - aceita quando: ações sem finalidade ou fora de contexto rejeitadas (casos da seção 76)
  - teste: `tests/integracao/dramatizacao.test.js › plausibilidade pragmática das ações`
  - depende de: P06-F, P08-B, P01-BUG-025
- **P08-C-04** intensidade retórica com pré-condição _(pendente, P1, complexidade 2)_
  - aceita quando: "pela primeira vez" exige verificação histórica; "então tudo mudou" exige transformação
  - teste: `tests/integracao/dramatizacao.test.js › intensidade retórica com pré-condição`
  - depende de: P06-F, P08-B, P01-BUG-027

## P08-D · Focalização real (1ª pessoa, não confiável…)

- **P08-D-01** primeira pessoa e terceira limitada restringem o que é dito _(pendente, P1, complexidade 3)_
  - aceita quando: narrador limitado não revela o que o focalizador não sabe
  - teste: `tests/integracao/focalizacao.test.js › primeira pessoa e terceira limitada restringem o que é dito`
  - depende de: P04-D, P08-B
- **P08-D-02** narrador não confiável com distância controlada _(pendente, P1, complexidade 3)_
  - aceita quando: afirmação falsa do narrador marcada como crença dele no modelo do leitor
  - teste: `tests/integracao/focalizacao.test.js › narrador não confiável com distância controlada`
  - depende de: P04-D, P08-B, P08-D-01

## P08-E · Informação do leitor

- **P08-E-01** controle do que o leitor sabe decide revelações _(pendente, P1, complexidade 3)_
  - aceita quando: segredo só é narrado quando o plano de revelação permite
  - teste: `tests/integracao/informacao-leitor.test.js › controle do que o leitor sabe decide revelações`
  - depende de: P04-E, P08-B

## P09-B · Gramática composicional como caminho principal

- **P09-B-01** realização intenção → frame → sintaxe → morfologia _(pendente, P2, complexidade 5)_
  - aceita quando: frase gerada pela gramática para os operadores da linguagem de ações
  - teste: `tests/linguistica/gramatica.test.js › realização intenção → frame → sintaxe → morfologia`
  - depende de: P09-A
- **P09-B-02** subordinação, coordenação, elipse e voz passiva _(pendente, P2, complexidade 4)_
  - aceita quando: cada construção gerada corretamente em teste próprio
  - teste: `tests/linguistica/gramatica.test.js › subordinação, coordenação, elipse e voz passiva`
  - depende de: P09-A, P09-B-01
- **P09-B-03** moldes só como fallback controlado _(pendente, P2, complexidade 3)_
  - aceita quando: proporção de frases por gramática medida e crescente; molde não decide fato
  - teste: `tests/linguistica/gramatica.test.js › moldes só como fallback controlado`
  - depende de: P09-A, P09-B-02

## P09-C · Morfologia, léxico e desambiguação

- **P09-C-01** concordância e regência estruturais (não por regex) _(pendente, P2, complexidade 3)_
  - aceita quando: acordo de gênero e número feito na árvore; corpus de casos difíceis
  - teste: `tests/linguistica/morfologia.test.js › concordância e regência estruturais (não por regex)`
  - depende de: P09-B
- **P09-C-02** desambiguação de sentidos com identificadores _(pendente, P2, complexidade 3)_
  - aceita quando: banco/manga com sentido escolhido pelo contexto
  - teste: `tests/linguistica/morfologia.test.js › desambiguação de sentidos com identificadores`
  - depende de: P09-B, P09-C-01

## P09-D · Modelos estatísticos não neurais

- **P09-D-01** n-gramas com Kneser-Ney para escolher realizações _(pendente, P2, complexidade 3)_
  - aceita quando: perplexidade menor que o modelo atual no corpus de validação
  - teste: `tests/linguistica/estatistica.test.js › n-gramas com Kneser-Ney para escolher realizações`
  - depende de: P09-C
- **P09-D-02** gramática ponderada (PCFG) para escolher estruturas _(pendente, P2, complexidade 3)_
  - aceita quando: escolha de estrutura pesa probabilidade; sem gerar palavras soltas
  - teste: `tests/linguistica/estatistica.test.js › gramática ponderada (PCFG) para escolher estruturas`
  - depende de: P09-C, P09-D-01

## P09-E · Correferência (Centering)

- **P09-E-01** Centering: escolha de pronome, nome ou sujeito oculto _(pendente, P2, complexidade 3)_
  - aceita quando: referência ambígua evitada; epítetos repetidos penalizados
  - teste: `tests/linguistica/correferencia.test.js › Centering: escolha de pronome, nome ou sujeito oculto`
  - depende de: P08-B, P09-B

## P09-F · Estilo literário configurável

- **P09-F-01** perfis de estilo por gênero com parâmetros _(pendente, P2, complexidade 3)_
  - aceita quando: aventura × contemplativo diferem em tamanho de frase, diálogo e descrição medidos
  - teste: `tests/linguistica/estilo.test.js › perfis de estilo por gênero com parâmetros`
  - depende de: P09-B, P09-D
- **P09-F-02** estilo como preferência, não cota _(pendente, P2, complexidade 2)_
  - aceita quando: perfil não força preencher categoria sem função
  - teste: `tests/linguistica/estilo.test.js › estilo como preferência, não cota`
  - depende de: P09-B, P09-D, P09-F-01

## P09-G · Diversidade semântica multinível

- **P09-G-01** repetição semântica por nível (ação, cena, conflito, arco) _(pendente, P2, complexidade 3)_
  - aceita quando: assinaturas e hashes estruturais por nível; repetição intencional marcada não é penalizada
  - teste: `tests/linguistica/diversidade.test.js › repetição semântica por nível (ação, cena, conflito, arco)`
  - depende de: P03-A, P09-F
- **P09-G-02** recuperar a perda de diversidade da v4.8 _(pendente, P2, complexidade 2)_
  - aceita quando: diversidade ≥ v4.7 no A/B sem reverter a correção de identidade
  - teste: `tests/linguistica/diversidade.test.js › recuperar a perda de diversidade da v4.8`
  - depende de: P03-A, P09-F

## P10-B · Atos de fala com conteúdo

- **P10-B-01** 26 atos de fala com conteúdo, intenção e efeitos _(pendente, P2, complexidade 4)_
  - aceita quando: cada ato muda estado (promessa cria compromisso, ameaça cria medo)
  - teste: `tests/integracao/atos-fala.test.js › 26 atos de fala com conteúdo, intenção e efeitos`
  - depende de: P10-A
- **P10-B-02** pares adjacentes e reparação conversacional _(pendente, P2, complexidade 2)_
  - aceita quando: mal-entendido gera pedido de esclarecimento
  - teste: `tests/integracao/atos-fala.test.js › pares adjacentes e reparação conversacional`
  - depende de: P10-A, P10-B-01

## P10-C · Pragmática e subtexto

- **P10-C-01** literal × intenção × emoção demonstrada _(pendente, P2, complexidade 3)_
  - aceita quando: evasiva e ironia geradas pela teoria da mente
  - teste: `tests/integracao/subtexto.test.js › literal × intenção × emoção demonstrada`
  - depende de: P05-E, P10-B
- **P10-C-02** silêncio e comunicação não verbal com significado _(pendente, P2, complexidade 2)_
  - aceita quando: silêncio registrado como ato com efeito
  - teste: `tests/integracao/subtexto.test.js › silêncio e comunicação não verbal com significado`
  - depende de: P05-E, P10-B, P10-C-01

## P10-D · Voz individual adaptativa

- **P10-D-01** perfil linguístico por personagem _(pendente, P2, complexidade 3)_
  - aceita quando: formalidade, vocabulário e extensão medidos e distintos
  - teste: `tests/integracao/voz.test.js › perfil linguístico por personagem`
  - depende de: P05-C, P09-F
- **P10-D-02** voz se adapta a interlocutor e emoção _(pendente, P2, complexidade 3)_
  - aceita quando: mesmo personagem fala diferente com superior e com amigo; sem bordão repetido
  - teste: `tests/integracao/voz.test.js › voz se adapta a interlocutor e emoção`
  - depende de: P05-C, P09-F, P10-D-01

## P11-C · Avaliação multiobjetivo lexicográfica

- **P11-C-01** seleção lexicográfica: restrições antes de preferências _(pendente, P1, complexidade 3)_
  - aceita quando: estilo excelente não compensa contradição grave
  - teste: `tests/integracao/multiobjetivo.test.js › seleção lexicográfica: restrições antes de preferências`
  - depende de: P11-B
- **P11-C-02** fronteira de Pareto entre candidatos válidos _(pendente, P1, complexidade 2)_
  - aceita quando: candidato dominado nunca escolhido
  - teste: `tests/integracao/multiobjetivo.test.js › fronteira de Pareto entre candidatos válidos`
  - depende de: P11-B, P11-C-01

## P11-D · Reescrita dramática e estrutural

- **P11-D-01** revisão discursiva (ordem, foco, transições) _(pendente, P1, complexidade 3)_
  - aceita quando: parágrafo reordenado melhora coesão medida
  - teste: `tests/integracao/reescrita.test.js › revisão discursiva (ordem, foco, transições)`
  - depende de: P08-C, P10-C
- **P11-D-02** revisão dramática e estrutural com replanejamento _(pendente, P1, complexidade 4)_
  - aceita quando: editor rejeita cena e pede novo plano
  - teste: `tests/integracao/reescrita.test.js › revisão dramática e estrutural com replanejamento`
  - depende de: P08-C, P10-C, P11-D-01

## P11-E · Revisão transacional (confirmar após validar)

- **P11-E-01** confirmação só depois da revisão _(pendente, P1, complexidade 3)_
  - aceita quando: eventos confirmados apenas após validar o texto revisado
  - teste: `tests/integracao/confirmar-apos-validar.test.js › confirmação só depois da revisão`
  - depende de: P01-B, P11-D, P01-BUG-020
- **P11-E-02** limite de revisão sem aceitar contradição _(pendente, P1, complexidade 2)_
  - aceita quando: fim do orçamento com contradição → replaneja, não confirma
  - teste: `tests/integracao/confirmar-apos-validar.test.js › limite de revisão sem aceitar contradição`
  - depende de: P01-B, P11-D, P11-E-01

## P11-F · Calibração revista (não só estragos)

- **P11-F-01** calibração com textos reais, não só estragos _(pendente, P1, complexidade 3)_
  - aceita quando: conjunto de validação com prosa humana; pesos de naturalidade e diálogo revistos
  - teste: `tests/integracao/calibracao.test.js › calibração com textos reais, não só estragos`
  - depende de: P11-C

## P12-A · Composição de situações integrada

- **P12-A-01** situação = agentes + objetivos + recursos + restrições + conflito _(pendente, P0, complexidade 3)_
  - aceita quando: situação composta gera cena válida; sem sequência pronta
  - teste: `tests/integracao/situacoes.test.js › situação = agentes + objetivos + recursos + restrições + conflito`
  - depende de: P06-F

## P12-B · Operadores criativos

- **P12-B-01** 15 operadores criativos sobre estruturas semânticas _(pendente, P2, complexidade 4)_
  - aceita quando: inversão, analogia e transferência estrutural geram situações novas e válidas
  - teste: `tests/integracao/operadores-criativos.test.js › 15 operadores criativos sobre estruturas semânticas`
  - depende de: P12-A

## P12-C · Conceitos novos integrados à ontologia

- **P12-C-01** conceito novo integrado à ontologia e à memória _(pendente, P2, complexidade 3)_
  - aceita quando: técnica nova tem regras, limites e entra no grafo; esquema declarativo
  - teste: `tests/integracao/conceitos.test.js › conceito novo integrado à ontologia e à memória`
  - depende de: P03-D, P12-B

## P12-D · Probabilidades adaptativas (softmax estável)

- **P12-D-01** softmax estável com temperatura e invalidez zerada _(pendente, P2, complexidade 2)_
  - aceita quando: NaN, infinito e negativos tratados; inválido com probabilidade 0
  - teste: `tests/integracao/exploracao.test.js › softmax estável com temperatura e invalidez zerada`
  - depende de: P12-B

## P13-A · Eliminar dependência do piloto

- **P13-A-01** elenco livre (sem papéis G/M/B/A obrigatórios) _(concluida, P1, complexidade 5)_
  - aceita quando: universo com duas protagonistas e sem mentor gera obra válida
  - teste: `tests/integracao/sem-piloto.test.js › elenco livre (sem papéis G/M/B/A obrigatórios)`
  - depende de: P03-G, P06-A, P01-BUG-024
- **P13-A-02** enredo genérico sem nomes do piloto no núcleo _(concluida, P1, complexidade 4)_
  - aceita quando: grep sem "jujutsu"/"Gojo" em enredo.js e obra.js
  - teste: `tests/integracao/sem-piloto.test.js › enredo genérico sem nomes do piloto no núcleo`
  - depende de: P03-G, P06-A, P13-A-01

## P13-B · Pacotes independentes e composição

- **P13-B-01** pastas generos/, premissas/, sistemas/ e estilos/ _(pendente, P1, complexidade 3)_
  - aceita quando: composição declarativa de universo + gênero + premissa + sistema
  - teste: `tests/integracao/pacotes.test.js › pastas generos/, premissas/, sistemas/ e estilos/`
  - depende de: P13-A

## P13-C · Importação de premissas

- **P13-C-01** importação de premissa em JSON validada _(pendente, P1, complexidade 3)_
  - aceita quando: campos desconhecidos apontados; obra gerada a partir da premissa
  - teste: `tests/integracao/premissas.test.js › importação de premissa em JSON validada`
  - depende de: P13-B
- **P13-C-02** texto livre interpretado dentro da cobertura _(pendente, P1, complexidade 3)_
  - aceita quando: o que não foi entendido é listado, não inventado
  - teste: `tests/integracao/premissas.test.js › texto livre interpretado dentro da cobertura`
  - depende de: P13-B, P13-C-01

## P13-D · Multiverso completo (inventário e objetivos influenciam)

- **P13-D-01** inventário e objetivos importados influenciam cenas _(pendente, P1, complexidade 3)_
  - aceita quando: item trazido de outro universo é usado em decisão
  - teste: `tests/integracao/multiverso.test.js › inventário e objetivos importados influenciam cenas`
  - depende de: P04-A, P13-B, P01-BUG-022
- **P13-D-02** compatibilidade e conversão entre universos _(pendente, P1, complexidade 3)_
  - aceita quando: recurso incompatível convertido ou bloqueado com regra
  - teste: `tests/integracao/multiverso.test.js › compatibilidade e conversão entre universos`
  - depende de: P04-A, P13-B, P13-D-01

## P13-E · Cânone e divergências com recálculo

- **P13-E-01** eventos canônicos com dependências _(pendente, P1, complexidade 4)_
  - aceita quando: alterar evento canônico recalcula dependentes; grau de fidelidade configurável
  - teste: `tests/integracao/canone.test.js › eventos canônicos com dependências`
  - depende de: P06-C, P13-D, P01-BUG-028

## KB-B · Recursos linguísticos

- **KB-B-01** valência e frames verbais a partir das bases existentes _(pendente, P2, complexidade 3)_
  - aceita quando: verbos mais usados com valência e regência
  - teste: `tests/integracao/bases.test.js › valência e frames verbais a partir das bases existentes`
  - depende de: KB-A, P09-A

## KB-C · Recursos semânticos

- **KB-C-01** relações conceituais integradas à recuperação e à desambiguação _(pendente, P2, complexidade 3)_
  - aceita quando: cobertura medida por conceito usado na geração
  - teste: `tests/integracao/bases.test.js › relações conceituais integradas à recuperação e à desambiguação`
  - depende de: KB-A, P03-A

## KB-D · Bibliotecas narratológicas

- **KB-D-01** bibliotecas de situações, conflitos e dilemas com pré-condições _(pendente, P2, complexidade 3)_
  - aceita quando: entradas com parâmetros, efeitos e função narrativa; não são frases prontas
  - teste: `tests/integracao/bases.test.js › bibliotecas de situações, conflitos e dilemas com pré-condições`
  - depende de: KB-A, P07-A

## KB-E · Pipeline de conhecimento

- **KB-E-01** pipeline importar → validar → deduplicar → indexar → versionar _(pendente, P2, complexidade 3)_
  - aceita quando: reconstrução das bases reproduzível com hash
  - teste: `tests/integracao/bases.test.js › pipeline importar → validar → deduplicar → indexar → versionar`
  - depende de: KB-B, KB-C, KB-D

## P14-A · Aprendizado estatístico

- **P14-A-01** bandits e atualização bayesiana de estratégias _(pendente, P2, complexidade 3)_
  - aceita quando: estratégia melhor medida ganha frequência; exploração limitada
  - teste: `tests/integracao/aprendizado.test.js › bandits e atualização bayesiana de estratégias`
  - depende de: P11-C

## P14-B · Preferências e feedback

- **P14-B-01** aprendizado separado por obra, estilo, personagem e usuário _(pendente, P2, complexidade 2)_
  - aceita quando: preferência do usuário não contamina o global
  - teste: `tests/integracao/aprendizado.test.js › aprendizado separado por obra, estilo, personagem e usuário`
  - depende de: P14-A

## P14-C · Versionamento e congelamento de parâmetros

- **P14-C-01** parâmetros versionados e congeláveis _(pendente, P2, complexidade 2)_
  - aceita quando: versão congelada reproduz obra antiga byte a byte
  - teste: `tests/integracao/aprendizado.test.js › parâmetros versionados e congeláveis`
  - depende de: P14-B

## P15-A · Refatoração arquitetural de obra.js

- **P15-A-01** obra.js dividido por responsabilidade com contratos _(pendente, P1, complexidade 5)_
  - aceita quando: nenhum arquivo do motor acima de 60 KB; módulos conversam por contratos
  - teste: `tests/integracao/arquitetura.test.js › obra.js dividido por responsabilidade com contratos`
- **P15-A-02** tipos formais (seção 120) em JSDoc com validação _(pendente, P1, complexidade 3)_
  - aceita quando: WorldState, NarrativeEvent, ScenePlan… validados em tempo de teste
  - teste: `tests/integracao/arquitetura.test.js › tipos formais (seção 120) em JSDoc com validação`
  - depende de: P15-A-01

## P15-B · Auditoria matemática (NaN, overflow, spreads)

- **P15-B-01** auditoria de todas as fórmulas listadas na seção 121 _(pendente, P1, complexidade 3)_
  - aceita quando: cada fórmula documentada com hipóteses; testes de extremos
  - teste: `tests/propriedades/matematica.test.js › auditoria de todas as fórmulas listadas na seção 121`

## P15-D · Controle combinatório adaptativo

- **P15-D-01** orçamentos adaptativos por subsistema com comportamento seguro _(pendente, P1, complexidade 3)_
  - aceita quando: orçamento estourado degrada com registro, nunca trava ou corrompe
  - teste: `tests/escala/combinatoria.test.js › orçamentos adaptativos por subsistema com comportamento seguro`
  - depende de: P06-A

## P15-E · Paralelismo determinístico

- **P15-E-01** avaliação de candidatos em workers determinística _(pendente, P1, complexidade 3)_
  - aceita quando: resultado igual com 1 e N workers; desempate determinístico
  - teste: `tests/escala/paralelismo.test.js › avaliação de candidatos em workers determinística`
  - depende de: P15-C, P15-D

## P16-B · Testes linguísticos (corpus)

- **P16-B-01** corpus de casos linguísticos difíceis _(pendente, P1, complexidade 3)_
  - aceita quando: concordância, regência, crase e colocação com casos rotulados
  - teste: `tests/linguistica/corpus.test.js › corpus de casos linguísticos difíceis`
  - depende de: P09-F

## P16-C · Testes narratológicos

- **P16-C-01** testes de arco, clímax e pagamento _(pendente, P1, complexidade 3)_
  - aceita quando: casos da seção 130 automatizados
  - teste: `tests/narratologia/dramaturgia.test.js › testes de arco, clímax e pagamento`
  - depende de: P07-G

## P16-D · Testes de persistência e corrupção

- **P16-D-01** corrupção e recuperação de salvos e frio _(pendente, P1, complexidade 3)_
  - aceita quando: arquivo truncado, hash errado e versão errada tratados
  - teste: `tests/persistencia/corrupcao.test.js › corrupção e recuperação de salvos e frio`
  - depende de: P02-G

## P16-E · Testes de escala progressivos

- **P16-E-01** escala 10 → 100.000 capítulos em modo semântico _(pendente, P1, complexidade 4)_
  - aceita quando: tabela de tempo e memória por escala; maior teste registrado
  - teste: `tests/escala/progressivo.test.js › escala 10 → 100.000 capítulos em modo semântico`
  - depende de: P02-G, P15-D

## P16-G · Testes multiversais

- **P16-G-01** viagens com preservação de estado (seção 111) _(pendente, P1, complexidade 3)_
  - aceita quando: identidade, inventário, ferimentos e promessas preservados após 10 viagens
  - teste: `tests/integracao/multiverso.test.js › viagens com preservação de estado (seção 111)`
  - depende de: P13-E

## P16-H · Benchmark literário integral

- **P16-H-01** benchmark literário com prosa humana de referência _(pendente, P1, complexidade 3)_
  - aceita quando: faixas humanas por medida; relatório comparativo por versão
  - teste: `tests/regressao/benchmark-literario.test.js › benchmark literário com prosa humana de referência`
  - depende de: P11-F, P13-E

## P16-I · Validação de 100 mil+ capítulos

- **P16-I-01** 100.000+ capítulos com amostragem integral _(pendente, P1, complexidade 5)_
  - aceita quando: semântico completo + capítulos amostrados realizados por inteiro; impedimentos registrados
  - teste: `tests/longa-duracao/cem-mil.test.js › 100.000+ capítulos com amostragem integral`
  - depende de: P16-D, P16-E, P16-F, P16-G

## P17-A · Auditoria de integração e ablação

- **P17-A-01** ablação de cada subsistema mostra influência real _(pendente, P0, complexidade 4)_
  - aceita quando: desligar subsistema muda a medida que ele deveria mudar
  - teste: `tests/integracao/ablacao.test.js › ablação de cada subsistema mostra influência real`
  - depende de: P16-H, P16-I, P18-J

## P17-B · Verificação de cobertura

- **P17-B-01** cobertura de 100% dos requisitos com evidência _(pendente, P0, complexidade 2)_
  - aceita quando: verificar-conclusao sem pendência
  - teste: `tests/integracao/grafo-tarefas.test.js › cobertura de 100% dos requisitos com evidência`
  - depende de: P17-A

## P17-C · Correção de pendências finais

- **P17-C-01** pendências finais corrigidas ou registradas _(pendente, P0, complexidade 2)_
  - aceita quando: BLOQUEIOS.md e LIMITACOES sem item sem dono
  - teste: `tests/integracao/grafo-tarefas.test.js › pendências finais corrigidas ou registradas`
  - depende de: P17-B

## P17-D · Relatório final

- **P17-D-01** relatório final com números reproduzíveis _(pendente, P0, complexidade 2)_
  - aceita quando: RELATORIO_FINAL.md com comandos que reproduzem cada número
  - teste: `tests/integracao/grafo-tarefas.test.js › relatório final com números reproduzíveis`
  - depende de: P17-C

## P18-A · Fontes motivacionais e critérios de avaliação

- **P18-A-01** catálogo de fontes motivacionais com definição operacional _(pendente, P0, complexidade 3)_
  - aceita quando: 19 fontes (necessidade, desejo, dever, missão, benevolência, reciprocidade, lealdade, honra, justiça, medo, impulso, hábito/compulsão, coerção, curiosidade, ideologia, emoção, norma, interesse, prazer) com gatilho, intensidade, decaimento e satisfação; em dados, extensível por universo
  - teste: `tests/agencia/motivos.test.js › catálogo de fontes motivacionais com definição operacional`
  - depende de: P05-C
- **P18-A-02** critérios de avaliação separados das fontes _(pendente, P0, complexidade 3)_
  - aceita quando: custo-benefício, sucesso, risco, urgência, viabilidade, identidade, moral, reputação, oportunidade, custo de oportunidade, reversibilidade, confiança; cada critério devolve nota e explicação
  - teste: `tests/agencia/motivos.test.js › critérios de avaliação separados das fontes`
  - depende de: P05-C
- **P18-A-03** impulso, hábito e compulsão como fontes explícitas _(pendente, P0, complexidade 2)_
  - aceita quando: ação impulsiva registrada com fonte e gatilho; o crítico psicológico aceita a ação contra o traço quando a fonte explica
  - teste: `tests/agencia/motivos.test.js › impulso, hábito e compulsão como fontes explícitas`
  - depende de: P05-C, P18-A-02

## P18-B · Cadeias de porquês (grafo motivacional em camadas)

- **P18-B-01** toda intenção voluntária com cadeia de motivos até a raiz _(pendente, P0, complexidade 4)_
  - aceita quando: raiz em valor, identidade, necessidade básica, instinto ou pressão externa; invariante: zero ações voluntárias sem cadeia; sem ciclos
  - teste: `tests/agencia/porques.test.js › toda intenção voluntária com cadeia de motivos até a raiz`
  - depende de: P18-A
- **P18-B-02** níveis SER a AÇÃO para todos os agentes de qualquer universo _(pendente, P0, complexidade 3)_
  - aceita quando: perfis motivacionais gerados para elencos que não são o do piloto; motivos.js sem dependência de PERFIS fixos
  - teste: `tests/agencia/porques.test.js › níveis SER a AÇÃO para todos os agentes de qualquer universo`
  - depende de: P18-A, P18-B-01
- **P18-B-03** consultas por quê e para quê ligadas ao grafo causal _(pendente, P0, complexidade 2)_
  - aceita quando: porQue(ação) devolve a cadeia em níveis; o narrador revela o motivo só quando serve à cena (subtexto); proporção de ações com motivo explicado medida e limitada
  - teste: `tests/agencia/porques.test.js › consultas por quê e para quê ligadas ao grafo causal`
  - depende de: P18-A, P18-B-02

## P18-C · Objetivos com durabilidade, mutabilidade e reavaliação

- **P18-C-01** durabilidade e mutabilidade dos objetivos _(pendente, P0, complexidade 3)_
  - aceita quando: momentâneo, temporário, duradouro, permanente × imutável, revisável, condicional; permanente só muda por acontecimento transformador com causa; temporário expira com a condição
  - teste: `tests/agencia/objetivos-duraveis.test.js › durabilidade e mutabilidade dos objetivos`
  - depende de: P18-B
- **P18-C-02** reavaliação contínua com compromisso e custo de abandono _(pendente, P0, complexidade 3)_
  - aceita quando: reavalia a cada acontecimento relevante, pelos critérios; troca só além do limiar (que depende de traços); cada reavaliação registrada
  - teste: `tests/agencia/objetivos-duraveis.test.js › reavaliação contínua com compromisso e custo de abandono`
  - depende de: P18-B, P18-C-01
- **P18-C-03** transformações de objetivo com motivo _(pendente, P0, complexidade 2)_
  - aceita quando: substituir, generalizar, especializar, adiar, delegar, abandonar; cada uma com acontecimento e motivo
  - teste: `tests/agencia/objetivos-duraveis.test.js › transformações de objetivo com motivo`
  - depende de: P18-B, P18-C-02

## P18-D · Deliberação unificada (psicologia e planejamento na geração)

- **P18-D-01** deliberador único para personagem, criatura, coletivo e narrador _(pendente, P0, complexidade 5)_
  - aceita quando: fontes → opções → critérios → escolha com explicação e sacrifício; decidirArco, deliberarCena e o diálogo passam por ele
  - teste: `tests/agencia/deliberacao.test.js › deliberador único para personagem, criatura, coletivo e narrador`
  - depende de: P18-A, P18-C
- **P18-D-02** psicologia multicamadas decidindo na geração _(pendente, P0, complexidade 4)_
  - aceita quando: traços, valores, vieses e conflito interno de psicologia.js entram nas decisões da obra; A/B melhorar sem piorar
  - teste: `tests/agencia/deliberacao.test.js › psicologia multicamadas decidindo na geração`
  - depende de: P18-A, P18-C, P18-D-01
- **P18-D-03** restrições duras antes de preferências _(pendente, P0, complexidade 2)_
  - aceita quando: opção que viola dever absoluto nunca vence por pontos; empate de critérios vira dilema registrado
  - teste: `tests/agencia/deliberacao.test.js › restrições duras antes de preferências`
  - depende de: P18-A, P18-C, P18-D-02
- **P18-D-04** planejador de metas, HTN e replanejamento na geração _(pendente, P0, complexidade 4)_
  - aceita quando: planos dos agentes pelo A* de metas e HTN existentes; falha de plano dispara replanejamento registrado
  - teste: `tests/agencia/deliberacao.test.js › planejador de metas, HTN e replanejamento na geração`
  - depende de: P18-A, P18-C, P18-D-03

## P18-E · Acordos, reciprocidade e negociação

- **P18-E-01** acordo como entidade do núcleo _(pendente, P0, complexidade 3)_
  - aceita quando: partes, prestações, contrapartidas, prazo, garantias, testemunhas e estado; pendência de acordo no canal obrigatório da memória
  - teste: `tests/agencia/acordos.test.js › acordo como entidade do núcleo`
  - depende de: P18-D, P05-F
- **P18-E-02** avaliação do acordo por valor esperado e reavaliação _(pendente, P0, complexidade 3)_
  - aceita quando: A ajuda B por troca só se compensa, ou se outra fonte basta; reavalia a cada acontecimento relevante
  - teste: `tests/agencia/acordos.test.js › avaliação do acordo por valor esperado e reavaliação`
  - depende de: P18-D, P05-F, P18-E-01
- **P18-E-03** negociação com propostas e concessões _(pendente, P0, complexidade 3)_
  - aceita quando: ofertas registradas em sequência, usando o que cada um acha que o outro quer; sem acordo quando as zonas não se cruzam
  - teste: `tests/agencia/acordos.test.js › negociação com propostas e concessões`
  - depende de: P18-D, P05-F, P18-E-02
- **P18-E-04** quebra e traição com consequência _(pendente, P0, complexidade 2)_
  - aceita quando: quebra muda confiança, dívida e reputação com causa; terceiros que sabem ajustam
  - teste: `tests/agencia/acordos.test.js › quebra e traição com consequência`
  - depende de: P18-D, P05-F, P18-E-03

## P18-F · Teoria da mente motivacional na geração

- **P18-F-01** crença sobre desejos e motivos alheios _(pendente, P0, complexidade 3)_
  - aceita quando: A acredita que B quer X porque Y, em segunda ordem (máximo 3); erro de leitura de motivo vira conflito narrável
  - teste: `tests/agencia/mente-motivacional.test.js › crença sobre desejos e motivos alheios`
  - depende de: P18-D, P05-E
- **P18-F-02** teoria da mente decidindo falas e mentiras na geração _(pendente, P0, complexidade 3)_
  - aceita quando: diálogo da obra consulta teoria-mente.js para ocultar, revelar e mentir; A/B
  - teste: `tests/agencia/mente-motivacional.test.js › teoria da mente decidindo falas e mentiras na geração`
  - depende de: P18-D, P05-E, P18-F-01
- **P18-F-03** persuasão e coerção mudam motivos alheios _(pendente, P0, complexidade 3)_
  - aceita quando: argumento, oferta, ameaça e chantagem com sucesso por traços, relação e crença; o coagido age com a fonte coerção
  - teste: `tests/agencia/mente-motivacional.test.js › persuasão e coerção mudam motivos alheios`
  - depende de: P18-D, P05-E, P18-F-02

## P18-G · Narrador como diretor dramático

- **P18-G-01** objetivos do diretor dramático sobre a experiência do leitor _(pendente, P0, complexidade 3)_
  - aceita quando: clareza, tensão, curiosidade, empatia, surpresa justa, pagamento, tema, ritmo e voz com prioridade; restrições de coerência nunca quebradas; conflito entre objetivos resolvido pelo deliberador
  - teste: `tests/agencia/narrador-agente.test.js › objetivos do diretor dramático sobre a experiência do leitor`
  - depende de: P18-D, P08-B
- **P18-G-02** as 8 funções do narrador escolhidas por deliberação _(pendente, P0, complexidade 4)_
  - aceita quando: representar, expor, enunciar, descrever, interiorizar, estruturar, focalizar e avaliar por objetivo, não por sorteio; distribuição explicável por capítulo; A/B
  - teste: `tests/agencia/narrador-agente.test.js › as 8 funções do narrador escolhidas por deliberação`
  - depende de: P18-D, P08-B, P18-G-01
- **P18-G-03** nenhuma ação forçada sem motivo _(pendente, P0, complexidade 3)_
  - aceita quando: acontecimento pedido pelo autor sem motivo é adiado ou motivado antes; contagem de ações forçadas = 0 no benchmark
  - teste: `tests/agencia/narrador-agente.test.js › nenhuma ação forçada sem motivo`
  - depende de: P18-D, P08-B, P18-G-02

## P18-H · Agentes coletivos motivados na geração

- **P18-H-01** coletivos decidindo na geração _(pendente, P0, complexidade 4)_
  - aceita quando: organizações e facções decidem pela regra (líder, voto, conselho) em cena e fora de cena; votos e causas registrados; A/B
  - teste: `tests/agencia/coletivos.test.js › coletivos decidindo na geração`
  - depende de: P18-D, P05-G
- **P18-H-02** motivos coletivos e conflito membro × grupo _(pendente, P0, complexidade 3)_
  - aceita quando: missão, interesse e ideologia do grupo; membro age contra o grupo só com motivo mais forte
  - teste: `tests/agencia/coletivos.test.js › motivos coletivos e conflito membro × grupo`
  - depende de: P18-D, P05-G, P18-H-01

## P18-I · Perfil de agente extensível e ficha em JSON

- **P18-I-01** registro de atributos em famílias, declarado em dados _(pendente, P0, complexidade 5)_
  - aceita quando: de 60 a 120 dimensões iniciais (traços, valores, necessidades, desejos, medos, hábitos, competências, crenças centrais, papéis, estilos), extensível por gênero; cada uma com efeito causal declarado; ablação mostra o efeito; dimensão sem efeito é recusada
  - teste: `tests/agencia/perfil.test.js › registro de atributos em famílias, declarado em dados`
  - depende de: P18-A
- **P18-I-02** ficha de agente em JSON com esquema e arquétipos _(pendente, P0, complexidade 3)_
  - aceita quando: ficha mínima gera agente completo; campo errado recusado com motivo
  - teste: `tests/agencia/perfil.test.js › ficha de agente em JSON com esquema e arquétipos`
  - depende de: P18-A, P18-I-01
- **P18-I-03** evolução de atributos unificada no registro _(pendente, P0, complexidade 2)_
  - aceita quando: toda mudança de atributo com acontecimento causa
  - teste: `tests/agencia/perfil.test.js › evolução de atributos unificada no registro`
  - depende de: P18-A, P18-I-02

## P18-J · Do JSON ao livro, pronto para revisão

- **P18-J-01** premissa e fichas em JSON geram obra completa em outro gênero _(pendente, P0, complexidade 5)_
  - aceita quando: premissa de exemplo de gênero diferente do piloto gera livro inteiro sem código novo; relatório dos motivos de cada virada
  - teste: `tests/agencia/json-ao-livro.test.js › premissa e fichas em JSON geram obra completa em outro gênero`
  - depende de: P18-E, P18-F, P18-G, P18-H, P18-I, P18-K, P13-C
- **P18-J-02** exportação anotada para pós-edição com IA _(pendente, P0, complexidade 3)_
  - aceita quando: texto + anotações alinhadas frase a frase (acontecimento, intenção, cadeia de motivos, função do narrador, quem sabe); formato documentado
  - teste: `tests/agencia/json-ao-livro.test.js › exportação anotada para pós-edição com IA`
  - depende de: P18-E, P18-F, P18-G, P18-H, P18-I, P18-K, P13-C
- **P18-J-03** benchmark de agência _(pendente, P0, complexidade 3)_
  - aceita quando: ações sem motivo, incoerência, acordos sem desfecho, objetivos esquecidos, motivo citado contra o estado; métricas + avaliação humana h1
  - teste: `tests/agencia/json-ao-livro.test.js › benchmark de agência`
  - depende de: P18-E, P18-F, P18-G, P18-H, P18-I, P18-K, P13-C, P18-J-02
- **P18-J-04** verificação de fidelidade da pós-edição por IA _(pendente, P0, complexidade 3)_
  - aceita quando: texto revisado analisado de volta e comparado com as anotações (acontecimentos, nomes, quem sabe o quê, vivos, lugares); divergência listada com a frase
  - teste: `tests/agencia/json-ao-livro.test.js › verificação de fidelidade da pós-edição por IA`
  - depende de: P18-E, P18-F, P18-G, P18-H, P18-I, P18-K, P13-C, P18-J-02

## P18-K · Dramaturgia: do motivo ao drama

- **P18-K-01** conflito nasce de objetivos incompatíveis, com apostas ditas antes _(pendente, P0, complexidade 4)_
  - aceita quando: conflitos entre agentes, internos e contra o mundo detectados pelos objetivos; cada tentativa com aposta (o que se perde) anterior a ela
  - teste: `tests/agencia/dramaturgia.test.js › conflito nasce de objetivos incompatíveis, com apostas ditas antes`
  - depende de: P18-D, P12-A, P07-A
- **P18-K-02** escalada por tentativa e desfecho _(pendente, P0, complexidade 3)_
  - aceita quando: sim, não, sim mas, não e pior distribuídos pelo estado do arco; obstáculos e apostas crescem até a crise
  - teste: `tests/agencia/dramaturgia.test.js › escalada por tentativa e desfecho`
  - depende de: P18-D, P12-A, P07-A, P18-K-01
- **P18-K-03** viradas por condição e clímax pela escolha do protagonista _(pendente, P0, complexidade 4)_
  - aceita quando: incidente, ponto de não retorno, ponto médio, reversão, reconhecimento, crise e clímax por condição; clímax resolvido por escolha e preparação, coincidência só contra o protagonista
  - teste: `tests/agencia/dramaturgia.test.js › viradas por condição e clímax pela escolha do protagonista`
  - depende de: P18-D, P12-A, P07-A, P18-K-02
- **P18-K-04** cena e sequela _(pendente, P0, complexidade 3)_
  - aceita quando: cena (objetivo, conflito, desfecho) alterna com sequela (reação, dilema, decisão); a decisão vira o objetivo da cena seguinte
  - teste: `tests/agencia/dramaturgia.test.js › cena e sequela`
  - depende de: P18-D, P12-A, P07-A, P18-K-01
- **P18-K-05** arco interno para qualquer universo _(pendente, P0, complexidade 3)_
  - aceita quando: quer × precisa e crença falsa → verdade gerados para elencos fora do piloto; a crise testa a crença
  - teste: `tests/agencia/dramaturgia.test.js › arco interno para qualquer universo`
  - depende de: P18-D, P12-A, P07-A, P18-B
- **P18-K-06** oposição com agência _(pendente, P0, complexidade 3)_
  - aceita quando: antagonistas e rivais com objetivos e planos próprios que avançam fora de cena; a oposição reage ao que o protagonista faz
  - teste: `tests/agencia/dramaturgia.test.js › oposição com agência`
  - depende de: P18-D, P12-A, P07-A, P18-K-01
- **P18-K-07** investimento do leitor e surpresa justa _(pendente, P0, complexidade 3)_
  - aceita quando: desejo compreensível, vulnerabilidade e competência medidos; surpresa justificável olhando para trás; previsibilidade medida
  - teste: `tests/agencia/dramaturgia.test.js › investimento do leitor e surpresa justa`
  - depende de: P18-D, P12-A, P07-A, P18-K-03
- **P18-K-08** subtramas entrelaçadas que convergem _(pendente, P0, complexidade 3)_
  - aceita quando: subtramas comentam a principal por paralelo ou contraste; convergem no clímax
  - teste: `tests/agencia/dramaturgia.test.js › subtramas entrelaçadas que convergem`
  - depende de: P18-D, P12-A, P07-A, P18-K-03
