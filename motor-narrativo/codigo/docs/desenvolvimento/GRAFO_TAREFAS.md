# Grafo de tarefas

Gerado de `GRAFO_TAREFAS.json` (146 tarefas). Diagrama completo em `GRAFO_TAREFAS.mmd`. Estados: pendente, pronta, em_implementacao, implementada, integrada, em_validacao, validada, concluida, bloqueada, falhou, requer_correcao, requer_migracao, requer_integracao, regressao_detectada, reaberta.

## P00

| ID | Tarefa | Auditoria v4.0 | Estado | Depende de | Evidências |
|---|---|---|---|---|---|
| P00-A | Inventário completo dos módulos | parcial | concluida | — | tests/integracao/grafo-tarefas.test.js › inventário dos módulos gera totais |
| P00-B | Grafo de tarefas, requisitos e rastreabilidade | inexistente | concluida | P00-A | tests/integracao/grafo-tarefas.test.js › grafo sem ciclos; tests/integracao/grafo-tarefas.test.js › cobertura documental de 100% das seções; tests/integracao/grafo-tarefas.test.js › a ferramenta recusa concluir |
| P00-C | Linha de base e benchmarks reproduzidos | parcial | concluida | P00-A | tests/regressao/linha-de-base.test.js › determinismo em execuções isoladas; tests/regressao/linha-de-base.test.js › isolamento entre obras intercaladas; tests/regressao/linha-de-base.test.js › modo leve produz o mesmo texto |
| P00-D | Reprodução dos defeitos BUG-001…036 | inexistente | concluida | P00-C | tests/adversariais/defeitos-v4.test.js › BUG-001; tests/adversariais/defeitos-v4-arquiteturais.test.js › BUG-036 |

## P01

| ID | Tarefa | Auditoria v4.0 | Estado | Depende de | Evidências |
|---|---|---|---|---|---|
| P01-A | Núcleo autoritativo: evento inválido não confirma; operadores registrados | nao_autoritativo | concluida | P00-D, P01-BUG-001, P01-BUG-002, P01-BUG-009 | tests/adversariais/defeitos-v4.test.js › exceção declarativa do universo; tests/adversariais/defeitos-v4.test.js › tentativa fracassada é acontecimento; tests/adversariais/defeitos-v4.test.js › BUG-009 |
| P01-B | Transações: projeção temporária, rollback de eventos e entidades | incorreto | concluida | P01-A, P01-BUG-003, P01-BUG-004, P01-BUG-005 | tests/adversariais/defeitos-v4.test.js › candidato recusado não deixa marca em nenhum subsistema auditado; tests/adversariais/defeitos-v4.test.js › BUG-003; tests/adversariais/defeitos-v4.test.js › BUG-004; tests/adversariais/defeitos-v4.test.js › BUG-005 |
| P01-C | Identidade de entidades separada de nome e lugar | incorreto | concluida | P01-A, P01-BUG-006 | tests/adversariais/defeitos-v4.test.js › BUG-006; tests/adversariais/defeitos-v4.test.js › identidade na geração vem da instância do mundo |
| P01-D | Inventário e propriedade (transporte, posse, propriedade, recipientes) | incorreto | concluida | P01-B, P01-C, P01-BUG-007 | tests/adversariais/defeitos-v4.test.js › BUG-007; tests/adversariais/defeitos-v4.test.js › recipiente carregado leva o conteúdo; tests/adversariais/defeitos-v4.test.js › emprestar muda a posse e preserva a propriedade; tests/adversariais/defeitos-v4.test.js › objeto destruído não reaparece |
| P01-E | Histórico imutável encapsulado; reconstrução = estado | incorreto | concluida | P01-B, P01-BUG-010 | tests/adversariais/defeitos-v4.test.js › BUG-010; tests/adversariais/defeitos-v4.test.js › projeção é somente leitura de fora |
| P01-F | Integridade epistemológica (revelar a A não muda B) | incorreto | concluida | P01-B, P01-C, P01-BUG-008 | tests/adversariais/defeitos-v4.test.js › BUG-008; tests/adversariais/defeitos-v4.test.js › BUG-021 presença não é percepção |
| P01-G | Regressões críticas BUG-001…019 com testes | inexistente | concluida | P01-A, P01-B, P01-C, P01-D, P01-E, P01-F | tests/adversariais/defeitos-v4.test.js › BUG-019; tests/regressao/linha-de-base.test.js › determinismo em execuções isoladas |
| P01-BUG-001 | Corrigir BUG-001: Personagem morto tenta se mover | — | concluida | P00-D | tests/adversariais/defeitos-v4.test.js › BUG-001 |
| P01-BUG-002 | Corrigir BUG-002: Personagem morto tenta abrir porta | — | concluida | P00-D | tests/adversariais/defeitos-v4.test.js › BUG-002 |
| P01-BUG-003 | Corrigir BUG-003: Morrer e mover na mesma transação | — | concluida | P00-D | tests/adversariais/defeitos-v4.test.js › BUG-003 |
| P01-BUG-004 | Corrigir BUG-004: Ferir e curar na mesma transação | — | concluida | P00-D | tests/adversariais/defeitos-v4.test.js › BUG-004 |
| P01-BUG-005 | Corrigir BUG-005: Criar entidade e descartar candidato | — | concluida | P00-D | tests/adversariais/defeitos-v4.test.js › BUG-005 |
| P01-BUG-006 | Corrigir BUG-006: Dois objetos iguais no mesmo lugar | — | concluida | P00-D | tests/adversariais/defeitos-v4.test.js › BUG-006 |
| P01-BUG-007 | Corrigir BUG-007: Transportar objeto entre lugares | — | concluida | P00-D | tests/adversariais/defeitos-v4.test.js › BUG-007 |
| P01-BUG-008 | Corrigir BUG-008: Revelar verdade somente para A | — | concluida | P00-D | tests/adversariais/defeitos-v4.test.js › BUG-008 |
| P01-BUG-009 | Corrigir BUG-009: Evento desconhecido aceito | — | concluida | P00-D | tests/adversariais/defeitos-v4.test.js › BUG-009 |
| P01-BUG-010 | Corrigir BUG-010: Modificar histórico externamente | — | concluida | P00-D | tests/adversariais/defeitos-v4.test.js › BUG-010 |
| P01-BUG-011 | Corrigir BUG-011: Promessa antiga pendente não recuperada | — | concluida | P00-D | tests/adversariais/defeitos-v4.test.js › BUG-011 |
| P01-BUG-012 | Corrigir BUG-012: Recuperar entre 150 mil episódios | — | concluida | P00-D | tests/adversariais/defeitos-v4.test.js › BUG-012 |
| P01-BUG-013 | Corrigir BUG-013: Salvamento inconsistente considerado válido | — | concluida | P00-D | tests/adversariais/defeitos-v4.test.js › BUG-013 |
| P01-BUG-014 | Corrigir BUG-014: Salvar obra paginada | — | concluida | P00-D | tests/adversariais/defeitos-v4.test.js › BUG-014 |
| P01-BUG-015 | Corrigir BUG-015: Limites inteiros recebem frações | — | concluida | P00-D | tests/adversariais/defeitos-v4.test.js › BUG-015 |
| P01-BUG-016 | Corrigir BUG-016: Limite de 1.000 capítulos | — | concluida | P00-D | tests/adversariais/defeitos-v4.test.js › BUG-016 |
| P01-BUG-017 | Corrigir BUG-017: Meta de palavras com excesso | — | concluida | P00-D | tests/adversariais/defeitos-v4.test.js › BUG-017 |
| P01-BUG-018 | Corrigir BUG-018: Antônimos de entidades diferentes | — | concluida | P00-D | tests/adversariais/defeitos-v4.test.js › BUG-018 |
| P01-BUG-019 | Corrigir BUG-019: Contradição sem metadados com nota máxima | — | concluida | P00-D | tests/adversariais/defeitos-v4.test.js › BUG-019 |
| P01-BUG-020 | Corrigir BUG-020: Revisão textual após confirmação de eventos | — | pendente | P00-D | — |
| P01-BUG-021 | Corrigir BUG-021: Vazamento epistemológico por presença | — | concluida | P00-D | tests/adversariais/defeitos-v4.test.js › BUG-021 presença não é percepção |
| P01-BUG-022 | Corrigir BUG-022: Inventário multiversal não influencia geração | — | pendente | P00-D | — |
| P01-BUG-023 | Corrigir BUG-023: Protagonista fora da autoridade do GOAP | — | pendente | P00-D | — |
| P01-BUG-024 | Corrigir BUG-024: Universos dependentes do piloto | — | pendente | P00-D | — |
| P01-BUG-025 | Corrigir BUG-025: Descrições e ações sem finalidade | — | pendente | P00-D | — |
| P01-BUG-026 | Corrigir BUG-026: Diálogos sem correspondência proposicional | — | pendente | P00-D | — |
| P01-BUG-027 | Corrigir BUG-027: Retórica de importância sem acontecimento | — | pendente | P00-D | — |
| P01-BUG-028 | Corrigir BUG-028: Saturação de padrões ao longo dos capítulos | — | pendente | P00-D | — |
| P01-BUG-029 | Corrigir BUG-029: Recuperação e ordenação integral de episódios | — | concluida | P00-D | tests/adversariais/defeitos-v4-arquiteturais.test.js › BUG-029; tests/propriedades/recuperacao.test.js › dá exatamente o mesmo Top-K da varredura completa (sementes, pesos, filtros e revisões variados); tests/propriedades/recuperacao.test.js › com muitos episódios, pontua uma fração pequena e responde mais rápido que a varredura |
| P01-BUG-030 | Corrigir BUG-030: Retomada por regeneração integral | — | concluida | P00-D | tests/adversariais/defeitos-v4-arquiteturais.test.js › BUG-030 retomada sem regenerar capítulos anteriores; tests/persistencia/checkpoint.test.js › retomar do checkpoint produz exatamente os capítulos restantes, sem regenerar os anteriores; tests/persistencia/checkpoint.test.js › retomarObra usa o checkpoint do salvo; checkpoint que não bate com o salvo é recusado |
| P01-BUG-031 | Corrigir BUG-031: Crescimento contínuo do heap | — | em_implementacao | P00-D | tests/adversariais/defeitos-v4-arquiteturais.test.js › P02-B parcial: janela de memória — histórico, relações, grafo causal, capítulos, crítica e contratos saem da RAM; obra e resumo idênticos; tests/persistencia/frio.test.js › obra com janela e frio em arquivo: texto idêntico, episódios e memórias antigas fora da RAM, retomada idêntica com o mesmo arquivo |
| P01-BUG-032 | Corrigir BUG-032: Múltiplas representações mutáveis do mundo | — | concluida | P00-D | tests/integracao/contratos.test.js › estado físico e relações dos personagens não divergem do núcleo (vistas, não cópias); tests/integracao/contratos.test.js › posse: o mundo lê o núcleo, e mesmo o modo antigo (campo do mundo) não diverge depois da correção da identidade; tests/adversariais/defeitos-v4-arquiteturais.test.js › BUG-032 uma só fonte autoritativa do mundo (físico, relações, posse e local conferidos contra o núcleo); tests/integracao/contratos.test.js › descartar uma transação não faz uma instância do mundo herdar a entidade de outra |
| P01-BUG-033 | Corrigir BUG-033: Ritmo global periódico | — | pendente | P00-D | — |
| P01-BUG-034 | Corrigir BUG-034: Avaliadores superficiais e mal calibrados | — | pendente | P00-D | — |
| P01-BUG-035 | Corrigir BUG-035: Gramática composicional com cobertura parcial | — | pendente | P00-D | — |
| P01-BUG-036 | Corrigir BUG-036: Evento criado depois da frase | — | pendente | P00-D | — |

## P02

| ID | Tarefa | Auditoria v4.0 | Estado | Depende de | Evidências |
|---|---|---|---|---|---|
| P02-A | Abstração de armazenamento | inexistente | concluida | P01-E | tests/persistencia/armazenamento.test.js › adaptador de memória cumpre o contrato; tests/persistencia/armazenamento.test.js › adaptador de arquivos cumpre o contrato; tests/persistencia/armazenamento.test.js › lote interrompido é recuperado |
| P02-B | Banco persistente (IndexedDB/OPFS/SQLite/arquivo) | parcial | integrada | P02-A, P01-BUG-031 | tests/persistencia/armazenamento.test.js › obra persiste capítulos arquivados e checkpoints; tests/adversariais/defeitos-v4-arquiteturais.test.js › P02-B parcial: janela de memória — histórico, relações, grafo causal, capítulos, crítica e contratos saem da RAM; obra e resumo idênticos; tests/persistencia/frio.test.js › grava, lê, regrava e apaga; o checkpoint corta o arquivo e o índice volta ao instante salvo; tests/persistencia/frio.test.js › obra com janela e frio em arquivo: texto idêntico, episódios e memórias antigas fora da RAM, retomada idêntica com o mesmo arquivo |
| P02-C | Índices (entidade, tempo, causal, pendências) | parcial | validada | P02-B | tests/persistencia/armazenamento.test.js › índices por capítulo e entidade batem com a varredura |
| P02-D | Checkpoints reais com estado e RNG | superficial | validada | P02-B, P01-BUG-013, P01-BUG-030 | tests/persistencia/armazenamento.test.js › checkpoint restaura sem reprocessar; tests/persistencia/checkpoint.test.js › retomar do checkpoint produz exatamente os capítulos restantes, sem regenerar os anteriores; tests/persistencia/checkpoint.test.js › checkpointer recusa formato, versão e hash errados; tests/persistencia/checkpoint.test.js › janela de histórico + checkpoint: retomada continua idêntica; tests/persistencia/checkpoint.test.js › checkpoint de obra com outro número de capítulos é recusado |
| P02-E | Paginação e salvamento de obras paginadas | incorreto | validada | P02-D, P01-BUG-014 | tests/adversariais/defeitos-v4.test.js › BUG-014; tests/persistencia/armazenamento.test.js › obra persiste capítulos arquivados e checkpoints |
| P02-F | Recuperação eficiente (Top-K, sem ordenar tudo) | nao_escalavel | validada | P02-C, P01-BUG-012, P01-BUG-029 | tests/propriedades/recuperacao.test.js › dá exatamente o mesmo Top-K da varredura completa (sementes, pesos, filtros e revisões variados); tests/propriedades/recuperacao.test.js › com muitos episódios, pontua uma fração pequena e responde mais rápido que a varredura |
| P02-G | Geração incremental sem limite de 1.000 capítulos | parcial | pendente | P02-E, P01-BUG-016 | — |

## P03

| ID | Tarefa | Auditoria v4.0 | Estado | Depende de | Evidências |
|---|---|---|---|---|---|
| P03-A | Contratos semânticos (proposição, frame, evento) | parcial | concluida | P01-A | tests/integracao/contratos.test.js › todo o histórico de uma obra cumpre o contrato (eventos, entidades, proposições, ordem causal); tests/integracao/contratos.test.js › evento e entidade fora do contrato são apontados; tests/integracao/contratos.test.js › saber, mentir e desmentir viram proposições com modalidade e confiança |
| P03-B | DSL de ações com operadores declarativos | parcial | implementada | P03-A | tests/integracao/acoes.test.js › todo operador declara todos os campos da seção 33 e passa no validador; tests/integracao/acoes.test.js › planejamento encadeia operadores sem sequência programada à mão |
| P03-C | Estado autoritativo unificado (P, MW, NUC, AG, E, AF, MEM, NI) | nao_autoritativo | pendente | P01-E, P03-A, P01-BUG-032 | — |
| P03-D | Simulação universal do mundo | parcial | pendente | P03-B | — |
| P03-E | Espaço e tempo (hierarquia, rotas, calendário) | parcial | pendente | P03-D | — |
| P03-F | Inferência com justificativa e manutenção de verdade | superficial | pendente | P03-A, P03-D | — |
| P03-G | Inversão do fluxo: evento antes da frase | parcial | pendente | P03-C, P03-D, P03-E, P03-F, P01-BUG-036 | — |

## P04

| ID | Tarefa | Auditoria v4.0 | Estado | Depende de | Evidências |
|---|---|---|---|---|---|
| P04-A | Memória hierárquica (15 camadas, contratos) | parcial | pendente | P02-B, P03-C | — |
| P04-B | Recuperação associativa híbrida (léxica, semântica, causal) | parcial | pendente | P02-F, P03-F, P01-BUG-011 | — |
| P04-C | Consolidação em níveis (cena → obra) | parcial | pendente | P04-A | — |
| P04-D | Epistemologia completa (fonte, evidência, confiança) | parcial | pendente | P01-F, P04-A, P01-BUG-021 | — |
| P04-E | Memória do leitor | parcial | pendente | P04-C | — |

## P05

| ID | Tarefa | Auditoria v4.0 | Estado | Depende de | Evidências |
|---|---|---|---|---|---|
| P05-A | BDI universal incluindo o protagonista | parcial | pendente | P04-D, P01-BUG-023 | — |
| P05-B | GOAP sobre estado semântico real | parcial | pendente | P03-B, P05-A | — |
| P05-C | Psicologia multicamadas e conflitos internos | parcial | pendente | P05-A | — |
| P05-D | Emoções multitemporais (OCC/Scherer) | parcial | pendente | P05-C | — |
| P05-E | Teoria da mente configurável | parcial | pendente | P04-D, P05-C | — |
| P05-F | Relacionamentos com causa rastreável | parcial | pendente | P05-D, P05-E | — |
| P05-G | Agentes coletivos | inexistente | pendente | P05-A | — |
| P05-H | Simulação fora de cena com agendamento | parcial | pendente | P05-G | — |
| P05-I | Progressão universal de habilidades | superficial | pendente | P05-B | — |

## P06

| ID | Tarefa | Auditoria v4.0 | Estado | Depende de | Evidências |
|---|---|---|---|---|---|
| P06-A | HTN hierárquico com horizonte móvel | parcial | pendente | P05-B | — |
| P06-B | Intenção autoral × intenção do personagem (IPOCL) | inexistente | pendente | P05-B, P06-A | — |
| P06-C | Grafo causal completo | parcial | pendente | P03-F | — |
| P06-D | Consequências em cascata | parcial | pendente | P06-C | — |
| P06-E | Replanejamento autônomo | parcial | pendente | P06-A, P06-D | — |
| P06-F | Contratos de cena e beats | parcial | pendente | P06-E, P01-BUG-017 | — |

## P07

| ID | Tarefa | Auditoria v4.0 | Estado | Depende de | Evidências |
|---|---|---|---|---|---|
| P07-A | Arcos hierárquicos e fractais | parcial | pendente | P06-A | — |
| P07-B | Diretor multidimensional (28 dimensões) | parcial | pendente | P07-A | — |
| P07-C | Controle adaptativo de ritmo (substitui a curva global) | incorreto | pendente | P07-B, P01-BUG-033 | — |
| P07-D | Suspense, curiosidade e surpresa informacionais | inexistente | pendente | P04-E, P07-B | — |
| P07-E | Mistérios e perguntas narrativas persistentes | parcial | pendente | P06-C, P07-A | — |
| P07-F | Preparação e pagamento com memória persistente | parcial | pendente | P04-B, P07-E | — |
| P07-G | Temas, motivos e símbolos | superficial | pendente | P07-A | — |

## P08

| ID | Tarefa | Auditoria v4.0 | Estado | Depende de | Evidências |
|---|---|---|---|---|---|
| P08-A | Separação fábula × discurso | parcial | pendente | P03-G | — |
| P08-B | Planejamento discursivo | parcial | pendente | P08-A | — |
| P08-C | Dramatização, plausibilidade pragmática e retórica fundamentada | inexistente | pendente | P06-F, P08-B, P01-BUG-025, P01-BUG-027 | — |
| P08-D | Focalização real (1ª pessoa, não confiável…) | parcial | pendente | P04-D, P08-B | — |
| P08-E | Informação do leitor | parcial | pendente | P04-E, P08-B | — |

## P09

| ID | Tarefa | Auditoria v4.0 | Estado | Depende de | Evidências |
|---|---|---|---|---|---|
| P09-A | Frames semânticos | superficial | pendente | P03-A | — |
| P09-B | Gramática composicional como caminho principal | parcial | pendente | P09-A, P01-BUG-035 | — |
| P09-C | Morfologia, léxico e desambiguação | parcial | pendente | P09-B | — |
| P09-D | Modelos estatísticos não neurais | parcial | pendente | P09-C | — |
| P09-E | Correferência (Centering) | parcial | pendente | P08-B, P09-B | — |
| P09-F | Estilo literário configurável | superficial | pendente | P09-B, P09-D | — |
| P09-G | Diversidade semântica multinível | parcial | pendente | P03-A, P09-F, P01-BUG-028 | — |

## P10

| ID | Tarefa | Auditoria v4.0 | Estado | Depende de | Evidências |
|---|---|---|---|---|---|
| P10-A | Conversação proposicional | superficial | pendente | P04-D, P09-A, P01-BUG-026 | — |
| P10-B | Atos de fala com conteúdo | parcial | pendente | P10-A | — |
| P10-C | Pragmática e subtexto | parcial | pendente | P05-E, P10-B | — |
| P10-D | Voz individual adaptativa | parcial | pendente | P05-C, P09-F | — |

## P11

| ID | Tarefa | Auditoria v4.0 | Estado | Depende de | Evidências |
|---|---|---|---|---|---|
| P11-A | Críticos estruturados com semântica | parcial | pendente | P03-G, P01-BUG-018 | — |
| P11-B | Cobertura: válido/inválido/desconhecido/não aplicável | inexistente | pendente | P11-A, P01-BUG-019 | — |
| P11-C | Avaliação multiobjetivo lexicográfica | parcial | pendente | P11-B | — |
| P11-D | Reescrita dramática e estrutural | superficial | pendente | P08-C, P10-C | — |
| P11-E | Revisão transacional (confirmar após validar) | incorreto | pendente | P01-B, P11-D, P01-BUG-020 | — |
| P11-F | Calibração revista (não só estragos) | insuficiente | pendente | P11-C, P01-BUG-034 | — |

## P12

| ID | Tarefa | Auditoria v4.0 | Estado | Depende de | Evidências |
|---|---|---|---|---|---|
| P12-A | Composição de situações integrada | nao_integrado | pendente | P06-F | — |
| P12-B | Operadores criativos | superficial | pendente | P12-A | — |
| P12-C | Conceitos novos integrados à ontologia | parcial | pendente | P03-D, P12-B | — |
| P12-D | Probabilidades adaptativas (softmax estável) | inexistente | pendente | P12-B | — |

## P13

| ID | Tarefa | Auditoria v4.0 | Estado | Depende de | Evidências |
|---|---|---|---|---|---|
| P13-A | Eliminar dependência do piloto | incorreto | pendente | P03-G, P06-A, P01-BUG-024 | — |
| P13-B | Pacotes independentes e composição | parcial | pendente | P13-A | — |
| P13-C | Importação de premissas | inexistente | pendente | P13-B | — |
| P13-D | Multiverso completo (inventário e objetivos influenciam) | parcial | pendente | P04-A, P13-B, P01-BUG-022 | — |
| P13-E | Cânone e divergências com recálculo | parcial | pendente | P06-C, P13-D | — |

## KB

| ID | Tarefa | Auditoria v4.0 | Estado | Depende de | Evidências |
|---|---|---|---|---|---|
| KB-A | Auditoria das bases existentes | inexistente | pendente | P00-A | — |
| KB-B | Recursos linguísticos | parcial | pendente | KB-A, P09-A | — |
| KB-C | Recursos semânticos | parcial | pendente | KB-A, P03-A | — |
| KB-D | Bibliotecas narratológicas | parcial | pendente | KB-A, P07-A | — |
| KB-E | Pipeline de conhecimento | parcial | pendente | KB-B, KB-C, KB-D | — |

## P14

| ID | Tarefa | Auditoria v4.0 | Estado | Depende de | Evidências |
|---|---|---|---|---|---|
| P14-A | Aprendizado estatístico | parcial | pendente | P11-C | — |
| P14-B | Preferências e feedback | parcial | pendente | P14-A | — |
| P14-C | Versionamento e congelamento de parâmetros | parcial | pendente | P14-B | — |

## P15

| ID | Tarefa | Auditoria v4.0 | Estado | Depende de | Evidências |
|---|---|---|---|---|---|
| P15-A | Refatoração arquitetural de obra.js | insuficiente | pendente | — | — |
| P15-B | Auditoria matemática (NaN, overflow, spreads) | inexistente | implementada | — | tests/propriedades/matematica.test.js › softmax soma 1; tests/propriedades/matematica.test.js › máximo e mínimo de 1 milhão |
| P15-C | Determinismo e RNG por subsistema e decisão | parcial | implementada | P01-B | tests/persistencia/checkpoint.test.js › retomar do checkpoint produz exatamente os capítulos restantes, sem regenerar os anteriores |
| P15-D | Controle combinatório adaptativo | parcial | pendente | P06-A, P01-BUG-015 | — |
| P15-E | Paralelismo determinístico | parcial | pendente | P15-C, P15-D | — |
| P15-F | Observabilidade completa | parcial | pendente | — | — |

## P16

| ID | Tarefa | Auditoria v4.0 | Estado | Depende de | Evidências |
|---|---|---|---|---|---|
| P16-A | Testes adversariais e de propriedades (invariantes) | parcial | pendente | — | — |
| P16-B | Testes linguísticos (corpus) | parcial | pendente | P09-F | — |
| P16-C | Testes narratológicos | parcial | pendente | P07-G | — |
| P16-D | Testes de persistência e corrupção | parcial | pendente | P02-G | — |
| P16-E | Testes de escala progressivos | parcial | pendente | P02-G, P15-D | — |
| P16-F | Teste de memória longínqua | inexistente | pendente | P04-C | — |
| P16-G | Testes multiversais | parcial | pendente | P13-E | — |
| P16-H | Benchmark literário integral | insuficiente | pendente | P11-F, P13-E | — |
| P16-I | Validação de 100 mil+ capítulos | inexistente | pendente | P16-D, P16-E, P16-F, P16-G | — |

## P17

| ID | Tarefa | Auditoria v4.0 | Estado | Depende de | Evidências |
|---|---|---|---|---|---|
| P17-A | Auditoria de integração e ablação | inexistente | pendente | P16-H, P16-I | — |
| P17-B | Verificação de cobertura | inexistente | pendente | P17-A | — |
| P17-C | Correção de pendências finais | inexistente | pendente | P17-B | — |
| P17-D | Relatório final | inexistente | pendente | P17-C | — |
