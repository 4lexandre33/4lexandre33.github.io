# Reconciliação do grafo legado (MN-A03)

Gerado por `node tools/mn/reconciliar-legado.mjs`. O legado terminou em 417/417 tarefas e 206/206 requisitos pelos critérios dele. Esta tabela separa o que cada requisito tem de fato.

| Indicador | Requisitos |
|---|---:|
| requisitos | 206 |
| comUnidade | 60 |
| comIntegracao | 156 |
| comEfeitoNaGeracao | 92 |
| comModuloForaDaGeracao | 2 |
| reabertosPorMN | 150 |
| semPendencia | 10 |

| Requisito | Título | Unidade | Integração | Efeito na geração | Pendências |
|---|---|---:|---:|---|---|
| REQ-SEC-004 | CRIAÇÃO OBRIGATÓRIA DE UM GRAFO COMPLETO DE TAREFAS | 1 | 0 | não | reaberto por MN-A00, MN-A03; efeito na geração não demonstrado |
| REQ-SEC-005 | ESTRUTURA DE ARQUIVOS DO GRAFO | 1 | 0 | não | reaberto por MN-A00, MN-A03; efeito na geração não demonstrado |
| REQ-SEC-006 | ESTRUTURA OBRIGATÓRIA DE CADA TAREFA | 1 | 0 | não | reaberto por MN-A00, MN-A03; efeito na geração não demonstrado |
| REQ-SEC-007 | ESTADOS DAS TAREFAS | 1 | 0 | não | reaberto por MN-A00, MN-A03; efeito na geração não demonstrado |
| REQ-SEC-008 | MATRIZ DE RASTREABILIDADE | 1 | 0 | não | reaberto por MN-A00, MN-A03; efeito na geração não demonstrado |
| REQ-SEC-009 | VISUALIZAÇÃO DO GRAFO | 1 | 0 | não | reaberto por MN-A00, MN-A03; efeito na geração não demonstrado |
| REQ-SEC-010 | PROCESSO DE EXECUÇÃO AUTÔNOMA | 1 | 0 | não | reaberto por MN-A00, MN-A03; efeito na geração não demonstrado |
| REQ-SEC-011 | INVENTÁRIO DO PROJETO | 1 | 0 | não | efeito na geração não demonstrado |
| REQ-SEC-012 | MÓDULOS QUE DEVEM SER AUDITADOS | 1 | 0 | não | efeito na geração não demonstrado |
| REQ-SEC-013 | REPRODUÇÃO DOS RESULTADOS DA AUDITORIA ANTERIOR | 0 | 1 | não | reaberto por MN-A01, MN-R01; efeito na geração não demonstrado |
| REQ-SEC-014 | INVENTÁRIO OBRIGATÓRIO DOS DEFEITOS REPRODUZIDOS | 0 | 3 | não | efeito na geração não demonstrado |
| REQ-SEC-015 | NÚCLEO SEMÂNTICO AUTORITATIVO | 0 | 1 | sim | — |
| REQ-SEC-016 | TRANSAÇÕES REALMENTE ATÔMICAS | 0 | 1 | sim | reaberto por MN-D07 |
| REQ-SEC-017 | HISTÓRICO IMUTÁVEL | 0 | 1 | sim | reaberto por MN-M02 |
| REQ-SEC-018 | IDENTIDADE ÚNICA DE ENTIDADES | 0 | 1 | sim | — |
| REQ-SEC-019 | INVENTÁRIO E PROPRIEDADE | 0 | 1 | sim | reaberto por MN-D05, MN-Q02 |
| REQ-SEC-020 | EPISTEMOLOGIA CONSISTENTE | 0 | 1 | sim | reaberto por MN-D02 |
| REQ-SEC-021 | META DE ESCALA EXTREMA | 1 | 1 | não | reaberto por MN-J04, MN-M08, MN-O09; efeito na geração não demonstrado |
| REQ-SEC-022 | RESULTADOS DO TESTE DE ESCALA ANTERIOR | 1 | 0 | não | reaberto por MN-J04, MN-M08, MN-O09; efeito na geração não demonstrado |
| REQ-SEC-023 | REMOÇÃO DO LIMITE DE 1.000 CAPÍTULOS | 0 | 2 | sim | reaberto por MN-B06, MN-B09, MN-L07 |
| REQ-SEC-024 | ARQUITETURA DE ARMAZENAMENTO HIERÁRQUICO | 0 | 6 | não | reaberto por MN-B02, MN-B10, MN-M01, MN-M02, MN-M03, MN-M09; efeito na geração não demonstrado |
| REQ-SEC-025 | COMPLEXIDADE ALGORÍTMICA | 1 | 1 | não | reaberto por MN-B07, MN-M04; efeito na geração não demonstrado |
| REQ-SEC-026 | CORREÇÃO DA FALHA DE 150 MIL EPISÓDIOS | 2 | 2 | sim | reaberto por MN-E04 |
| REQ-SEC-027 | CHECKPOINTS REAIS | 0 | 5 | sim | reaberto por MN-B02, MN-B03, MN-B04, MN-B05, MN-B08, MN-M06 |
| REQ-SEC-028 | CORREÇÃO DO SALVAMENTO DE OBRAS PAGINADAS | 0 | 3 | sim | reaberto por MN-B01, MN-I05 |
| REQ-SEC-029 | TRANSFORMAÇÃO ARQUITETURAL CENTRAL | 0 | 4 | sim | reaberto por MN-H01, MN-H02 |
| REQ-SEC-030 | CINCO SISTEMAS COOPERATIVOS | 0 | 3 | sim | reaberto por MN-D01 |
| REQ-SEC-031 | REPRESENTAÇÃO SEMÂNTICA UNIVERSAL | 0 | 1 | não | efeito na geração não demonstrado |
| REQ-SEC-032 | UNIFICAÇÃO DAS FONTES DE VERDADE | 0 | 3 | sim | reaberto por MN-D01 |
| REQ-SEC-033 | LINGUAGEM UNIVERSAL DE AÇÕES | 1 | 0 | não | reaberto por MN-D03; efeito na geração não demonstrado |
| REQ-SEC-034 | SIMULAÇÃO UNIVERSAL DO MUNDO | 0 | 1 | sim | — |
| REQ-SEC-035 | SISTEMA ESPACIAL E TEMPORAL | 1 | 0 | não | reaberto por MN-D04; efeito na geração não demonstrado |
| REQ-SEC-036 | MOTOR DE INFERÊNCIA | 0 | 1 | não | efeito na geração não demonstrado |
| REQ-SEC-037 | MEMÓRIA HIERÁRQUICA INTEGRAL | 0 | 1 | sim | reaberto por MN-M05 |
| REQ-SEC-038 | SEPARAÇÃO MATEMÁTICA DAS PROPRIEDADES DA MEMÓRIA | 0 | 1 | sim | reaberto por MN-M05 |
| REQ-SEC-039 | RECUPERAÇÃO SEMÂNTICA E ASSOCIATIVA | 0 | 2 | sim | reaberto por MN-E03, MN-E04, MN-N05 |
| REQ-SEC-040 | RECUPERAÇÃO POR RELEVÂNCIA | 0 | 2 | sim | reaberto por MN-E03, MN-E04, MN-N05 |
| REQ-SEC-041 | CONSOLIDAÇÃO AUTOMÁTICA | 0 | 1 | sim | reaberto por MN-E05 |
| REQ-SEC-042 | REGISTROS DE CONTINUIDADE ABSOLUTA | 0 | 1 | sim | reaberto por MN-M05 |
| REQ-SEC-043 | SISTEMA EPISTEMOLÓGICO COMPLETO | 0 | 3 | sim | reaberto por MN-D02, MN-E01, MN-N04 |
| REQ-SEC-044 | AUTORIDADE REAL DOS AGENTES BDI | 0 | 3 | sim | reaberto por MN-O02 |
| REQ-SEC-045 | GOAP UNIVERSAL | 1 | 0 | não | reaberto por MN-F03, MN-O03; efeito na geração não demonstrado |
| REQ-SEC-046 | SEPARAÇÃO ENTRE INTENÇÃO AUTORAL E INTENÇÃO DO PERSONAGEM | 0 | 1 | não | reaberto por MN-F01, MN-O03; efeito na geração não demonstrado |
| REQ-SEC-047 | PSICOLOGIA COMPUTACIONAL MULTICAMADAS | 0 | 1 | sim | reaberto por MN-O08 |
| REQ-SEC-048 | CONFLITOS INTERNOS | 0 | 1 | sim | reaberto por MN-O08 |
| REQ-SEC-049 | SISTEMA EMOCIONAL MULTITEMPORAL | 1 | 0 | não | reaberto por MN-G02, MN-G03, MN-Q04; efeito na geração não demonstrado |
| REQ-SEC-050 | TEORIA DA MENTE | 1 | 0 | não | reaberto por MN-E06; efeito na geração não demonstrado |
| REQ-SEC-051 | RELACIONAMENTOS PROFUNDOS | 0 | 1 | sim | reaberto por MN-G03 |
| REQ-SEC-052 | AGENTES COLETIVOS | 1 | 0 | não | reaberto por MN-F04, MN-O07; efeito na geração não demonstrado |
| REQ-SEC-053 | SIMULAÇÃO FORA DE CENA | 1 | 0 | não | reaberto por MN-F08, MN-O05, MN-O06; efeito na geração não demonstrado |
| REQ-SEC-054 | SISTEMA UNIVERSAL DE PROGRESSÃO | 0 | 1 | sim | reaberto por MN-F07 |
| REQ-SEC-055 | PLANEJAMENTO HIERÁRQUICO | 1 | 0 | não | reaberto por MN-F02; efeito na geração não demonstrado |
| REQ-SEC-056 | ALGORITMOS DE BUSCA E PLANEJAMENTO | 1 | 0 | não | reaberto por MN-F02; efeito na geração não demonstrado |
| REQ-SEC-057 | GRAFO CAUSAL COMPLETO | 0 | 1 | sim | reaberto por MN-D03, MN-F05, MN-N01, MN-N03 |
| REQ-SEC-058 | CONSEQUÊNCIAS EM CASCATA | 0 | 1 | sim | reaberto por MN-D06, MN-N07 |
| REQ-SEC-059 | REPLANEJAMENTO AUTÔNOMO | 1 | 1 | sim | reaberto por MN-F05, MN-F06 |
| REQ-SEC-060 | CENAS FUNCIONAIS | 0 | 2 | sim | reaberto por MN-H08, MN-H09, MN-Q06 |
| REQ-SEC-061 | REMOÇÃO DA CURVA GLOBAL SIMPLISTA DE RITMO | 0 | 2 | sim | reaberto por MN-G01, MN-Q05 |
| REQ-SEC-062 | ARCOS NARRATIVOS HIERÁRQUICOS E FRACTAIS | 0 | 1 | sim | reaberto por MN-F02 |
| REQ-SEC-063 | CICLO DE VIDA DOS ARCOS | 0 | 1 | sim | reaberto por MN-F02 |
| REQ-SEC-064 | DIRETOR NARRATIVO MULTIDIMENSIONAL | 0 | 1 | sim | reaberto por MN-G08 |
| REQ-SEC-065 | CONTROLADOR ADAPTATIVO DE RITMO | 0 | 2 | sim | reaberto por MN-G01, MN-Q05 |
| REQ-SEC-066 | SUSPENSE, CURIOSIDADE E SURPRESA | 0 | 1 | não | reaberto por MN-G04; efeito na geração não demonstrado |
| REQ-SEC-067 | PERGUNTAS NARRATIVAS PERSISTENTES | 0 | 1 | sim | reaberto por MN-F09 |
| REQ-SEC-068 | OPERADORES NARRATOLÓGICOS ESPECIALIZADOS | 0 | 1 | sim | reaberto por MN-G08 |
| REQ-SEC-069 | MISTÉRIOS, SEGREDOS E REVELAÇÕES | 0 | 1 | sim | reaberto por MN-F09 |
| REQ-SEC-070 | PREPARAÇÃO E PAGAMENTO | 0 | 1 | sim | reaberto por MN-G05, MN-N05 |
| REQ-SEC-071 | TEMAS, MOTIVOS E SIMBOLISMOS | 0 | 1 | não | efeito na geração não demonstrado |
| REQ-SEC-072 | FUNDAMENTAÇÃO NARRATOLÓGICA OBRIGATÓRIA | 0 | 1 | não | efeito na geração não demonstrado |
| REQ-SEC-073 | SEPARAÇÃO ENTRE FÁBULA E DISCURSO | 1 | 0 | não | reaberto por MN-H07; efeito na geração não demonstrado |
| REQ-SEC-074 | PLANEJAMENTO DISCURSIVO | 0 | 1 | sim | reaberto por MN-H07 |
| REQ-SEC-075 | DRAMATIZAÇÃO | 0 | 2 | não | reaberto por MN-G06; efeito na geração não demonstrado |
| REQ-SEC-076 | PLAUSIBILIDADE PRAGMÁTICA | 0 | 2 | não | reaberto por MN-G06; efeito na geração não demonstrado |
| REQ-SEC-077 | INTENSIDADE RETÓRICA FUNDAMENTADA | 0 | 2 | não | reaberto por MN-G06; efeito na geração não demonstrado |
| REQ-SEC-078 | DESCRIÇÃO CONTEXTUAL | 0 | 2 | não | reaberto por MN-G06; efeito na geração não demonstrado |
| REQ-SEC-079 | CONTROLE DE INFORMAÇÃO DO LEITOR | 0 | 2 | sim | reaberto por MN-E02 |
| REQ-SEC-080 | FOCALIZAÇÃO REAL | 1 | 0 | não | reaberto por MN-E02; efeito na geração não demonstrado |
| REQ-SEC-081 | GRAMÁTICA COMPOSICIONAL COMO CAMINHO PRINCIPAL | 0 | 2 | sim | reaberto por MN-H03 |
| REQ-SEC-082 | MORFOLOGIA E SINTAXE DO PORTUGUÊS | 1 | 0 | não | reaberto por MN-H03; efeito na geração não demonstrado |
| REQ-SEC-083 | FRAMES SEMÂNTICOS | 1 | 0 | não | reaberto por MN-H01; efeito na geração não demonstrado |
| REQ-SEC-084 | DESAMBIGUAÇÃO DE SENTIDOS | 1 | 0 | não | reaberto por MN-H03; efeito na geração não demonstrado |
| REQ-SEC-085 | LÉXICO COMBINATÓRIO | 1 | 0 | não | reaberto por MN-H03; efeito na geração não demonstrado |
| REQ-SEC-086 | MODELOS ESTATÍSTICOS NÃO NEURAIS | 0 | 1 | sim | reaberto por MN-K03, MN-S01 |
| REQ-SEC-087 | CORREFERÊNCIA | 1 | 0 | não | reaberto por MN-H04; efeito na geração não demonstrado |
| REQ-SEC-088 | ESTILO LITERÁRIO | 1 | 0 | não | efeito na geração não demonstrado |
| REQ-SEC-089 | DIVERSIDADE SEMÂNTICA | 0 | 2 | sim | reaberto por MN-G07 |
| REQ-SEC-090 | CORREÇÃO DO PROBLEMA CONVERSACIONAL | 0 | 2 | sim | reaberto por MN-H05 |
| REQ-SEC-091 | GERENCIADOR PROPOSICIONAL DE CONVERSAS | 0 | 2 | sim | reaberto por MN-H05 |
| REQ-SEC-092 | ATOS DE FALA | 1 | 0 | não | reaberto por MN-H05, MN-Q03; efeito na geração não demonstrado |
| REQ-SEC-093 | SUBTEXTO E PRAGMÁTICA | 1 | 0 | não | reaberto por MN-H06, MN-Q03; efeito na geração não demonstrado |
| REQ-SEC-094 | VOZ INDIVIDUAL | 0 | 1 | sim | reaberto por MN-H06 |
| REQ-SEC-095 | REFORMULAÇÃO DOS CRÍTICOS | 0 | 2 | sim | reaberto por MN-H10, MN-I03, MN-Q07 |
| REQ-SEC-096 | AUSÊNCIA DE EVIDÊNCIA NÃO É VALIDAÇÃO | 0 | 2 | sim | — |
| REQ-SEC-097 | CRÍTICOS ESPECIALIZADOS COMPLETOS | 0 | 2 | sim | reaberto por MN-H10, MN-I03, MN-Q07 |
| REQ-SEC-098 | RESTRIÇÕES OBRIGATÓRIAS E PREFERÊNCIAS | 1 | 0 | não | reaberto por MN-G06; efeito na geração não demonstrado |
| REQ-SEC-099 | REVISÃO DA CALIBRAÇÃO MATEMÁTICA | 0 | 2 | sim | — |
| REQ-SEC-100 | AVALIAÇÃO MULTIOBJETIVO | 1 | 0 | não | reaberto por MN-G06; efeito na geração não demonstrado |
| REQ-SEC-101 | REESCRITA REAL EM MÚLTIPLOS NÍVEIS | 1 | 0 | não | efeito na geração não demonstrado |
| REQ-SEC-102 | CONFIRMAÇÃO APÓS VALIDAÇÃO | 1 | 1 | sim | reaberto por MN-D07, MN-I04 |
| REQ-SEC-103 | SATURAÇÃO NARRATIVA IDENTIFICADA | 0 | 3 | sim | reaberto por MN-G07, MN-O10 |
| REQ-SEC-104 | COMPOSIÇÃO DE SITUAÇÕES | 0 | 1 | sim | reaberto por MN-O10 |
| REQ-SEC-105 | OPERADORES DE CRIATIVIDADE | 1 | 0 | não | efeito na geração não demonstrado |
| REQ-SEC-106 | GERAÇÃO DE CONCEITOS NOVOS | 0 | 1 | sim | — |
| REQ-SEC-107 | EXPLORAÇÃO PROBABILÍSTICA CONTROLADA | 1 | 0 | não | efeito na geração não demonstrado |
| REQ-SEC-108 | ELIMINAÇÃO DA DEPENDÊNCIA DO PILOTO | 0 | 3 | sim | reaberto por MN-D08, MN-Q08 |
| REQ-SEC-109 | PACOTES INDEPENDENTES | 0 | 1 | sim | reaberto por MN-C01 |
| REQ-SEC-110 | GERAÇÃO A PARTIR DE INFORMAÇÕES PRÉ-ESTABELECIDAS | 0 | 1 | não | reaberto por MN-C02, MN-C08, MN-P01; efeito na geração não demonstrado |
| REQ-SEC-111 | MULTIVERSO COMPLETO | 0 | 2 | sim | reaberto por MN-C04, MN-C05, MN-P02, MN-P03 |
| REQ-SEC-112 | CÂNONE E DIVERGÊNCIAS | 1 | 0 | não | reaberto por MN-C03, MN-C06, MN-C07, MN-D09, MN-E07, MN-P06; efeito na geração não demonstrado |
| REQ-SEC-113 | EXPANSÃO LINGUÍSTICA | 0 | 1 | não | efeito na geração não demonstrado |
| REQ-SEC-114 | RECURSOS EXTERNOS CANDIDATOS | 0 | 1 | não | efeito na geração não demonstrado |
| REQ-SEC-115 | BIBLIOTECAS NARRATOLÓGICAS PRÓPRIAS | 0 | 1 | não | efeito na geração não demonstrado |
| REQ-SEC-116 | PIPELINE DE CONSTRUÇÃO DE CONHECIMENTO | 0 | 1 | não | efeito na geração não demonstrado |
| REQ-SEC-117 | APRENDIZADO ESTATÍSTICO | 0 | 1 | sim | reaberto por MN-K01 |
| REQ-SEC-118 | SEPARAÇÃO DO APRENDIZADO | 0 | 1 | sim | — |
| REQ-SEC-119 | REFATORAÇÃO DE OBRA.JS | 0 | 1 | sim | reaberto por MN-A05, MN-A06, MN-K04 |
| REQ-SEC-120 | CONTRATOS E TIPAGEM | 0 | 1 | sim | reaberto por MN-A05, MN-A06, MN-K04 |
| REQ-SEC-121 | AUDITORIA MATEMÁTICA COMPLETA | 1 | 0 | não | efeito na geração não demonstrado |
| REQ-SEC-122 | DETERMINISMO E RNG | 0 | 2 | sim | reaberto por MN-D10 |
| REQ-SEC-123 | CONTROLE DE EXPLOSÃO COMBINATÓRIA | 0 | 2 | sim | reaberto por MN-L04 |
| REQ-SEC-124 | PARALELISMO | 0 | 1 | não | reaberto por MN-L05; efeito na geração não demonstrado |
| REQ-SEC-125 | OBSERVABILIDADE COMPLETA | 0 | 1 | não | fora da geração: observabilidade.js; reaberto por MN-A04, MN-L03, MN-L06; efeito na geração não demonstrado |
| REQ-SEC-126 | ESTRATÉGIA COMPLETA DE TESTES | 0 | 1 | não | reaberto por MN-J01; efeito na geração não demonstrado |
| REQ-SEC-127 | INVARIANTES OBRIGATÓRIAS | 0 | 1 | não | reaberto por MN-J01; efeito na geração não demonstrado |
| REQ-SEC-128 | TESTES DE ESCALA | 1 | 1 | não | reaberto por MN-J04, MN-J06, MN-J07, MN-J08, MN-M08, MN-O09, MN-R02, MN-R03, MN-R04; efeito na geração não demonstrado |
| REQ-SEC-129 | TESTE DE MEMÓRIA LONGÍNQUA | 1 | 0 | não | reaberto por MN-M07, MN-N08; efeito na geração não demonstrado |
| REQ-SEC-130 | TESTES DE ARCOS E DRAMATURGIA | 0 | 1 | não | efeito na geração não demonstrado |
| REQ-SEC-131 | TESTES LINGUÍSTICOS | 1 | 0 | não | reaberto por MN-Q01; efeito na geração não demonstrado |
| REQ-SEC-132 | BENCHMARK DE QUALIDADE LITERÁRIA | 1 | 0 | não | reaberto por MN-J03, MN-J05; efeito na geração não demonstrado |
| REQ-SEC-133 | BENCHMARKS HISTÓRICOS | 1 | 0 | não | reaberto por MN-J03, MN-J05; efeito na geração não demonstrado |
| REQ-SEC-134 | AUDITORIA DE INTEGRAÇÃO | 1 | 0 | não | reaberto por MN-A04, MN-S01; efeito na geração não demonstrado |
| REQ-SEC-135 | REMOÇÃO DE IMPLEMENTAÇÕES SUPERFICIAIS | 1 | 0 | não | reaberto por MN-A04, MN-S01; efeito na geração não demonstrado |
| REQ-SEC-136 | CRITÉRIOS FINAIS DE ACEITAÇÃO | 1 | 0 | não | reaberto por MN-A03; efeito na geração não demonstrado |
| REQ-SEC-137 | IDENTIFICADORES E DEPENDÊNCIAS INICIAIS | 1 | 0 | não | reaberto por MN-A00, MN-A03; efeito na geração não demonstrado |
| REQ-SEC-138 | MODELO FUNCIONAL DE UM ESCRITOR ARTIFICIAL | 1 | 0 | não | reaberto por MN-J09, MN-R06, MN-S03; efeito na geração não demonstrado |
| REQ-SEC-139 | ARQUITETURA FINAL | 0 | 1 | sim | reaberto por MN-A05, MN-A06, MN-K04 |
| REQ-SEC-140 | EXEMPLO DE COMPORTAMENTO ESPERADO | 0 | 1 | não | efeito na geração não demonstrado |
| REQ-SEC-141 | seção 141 | 1 | 0 | não | reaberto por MN-A00, MN-A03; efeito na geração não demonstrado |
| REQ-SEC-142 | RELATÓRIO DE CADA INCREMENTO | 1 | 0 | não | reaberto por MN-A00, MN-A03; efeito na geração não demonstrado |
| REQ-SEC-143 | OBJETIVO DEFINITIVO | 1 | 0 | não | reaberto por MN-J09, MN-R06, MN-S03; efeito na geração não demonstrado |
| REQ-SEC-144 | TAXONOMIA DE FONTES MOTIVACIONAIS E CRITÉRIOS DE AVALIAÇÃO | 0 | 1 | sim | — |
| REQ-SEC-145 | CADEIAS DE PORQUÊS (GRAFO MOTIVACIONAL EM CAMADAS) | 0 | 1 | sim | reaberto por MN-N02 |
| REQ-SEC-146 | OBJETIVOS COM DURABILIDADE, MUTABILIDADE E REAVALIAÇÃO CONTÍNUA | 0 | 1 | sim | — |
| REQ-SEC-147 | DELIBERAÇÃO UNIFICADA | 0 | 1 | sim | fora da geração: planejador.js, htn-niveis.js, replanejamento.js; reaberto por MN-F03, MN-O02 |
| REQ-SEC-148 | ACORDOS, RECIPROCIDADE E NEGOCIAÇÃO | 1 | 0 | não | efeito na geração não demonstrado |
| REQ-SEC-149 | TEORIA DA MENTE MOTIVACIONAL | 0 | 1 | sim | reaberto por MN-E06 |
| REQ-SEC-150 | O NARRADOR COMO DIRETOR DRAMÁTICO | 0 | 1 | sim | — |
| REQ-SEC-151 | AGENTES COLETIVOS MOTIVADOS | 0 | 1 | sim | reaberto por MN-F04, MN-O07 |
| REQ-SEC-152 | PERFIL DE AGENTE EXTENSÍVEL | 0 | 1 | sim | reaberto por MN-O01 |
| REQ-SEC-153 | DO JSON AO LIVRO, PRONTO PARA REVISÃO | 0 | 1 | sim | reaberto por MN-C08, MN-I01, MN-I02, MN-J02, MN-P07 |
| REQ-SEC-154 | DRAMATURGIA: DO MOTIVO AO DRAMA | 1 | 0 | não | reaberto por MN-G09; efeito na geração não demonstrado |
| REQ-BUG-001 | Personagem morto tenta se mover | 0 | 1 | não | efeito na geração não demonstrado |
| REQ-BUG-002 | Personagem morto tenta abrir porta | 0 | 1 | não | efeito na geração não demonstrado |
| REQ-BUG-003 | Morrer e mover na mesma transação | 0 | 1 | não | efeito na geração não demonstrado |
| REQ-BUG-004 | Ferir e curar na mesma transação | 0 | 1 | não | efeito na geração não demonstrado |
| REQ-BUG-005 | Criar entidade e descartar candidato | 0 | 1 | não | efeito na geração não demonstrado |
| REQ-BUG-006 | Dois objetos iguais no mesmo lugar | 0 | 1 | não | efeito na geração não demonstrado |
| REQ-BUG-007 | Transportar objeto entre lugares | 0 | 1 | não | efeito na geração não demonstrado |
| REQ-BUG-008 | Revelar verdade somente para A | 0 | 1 | não | efeito na geração não demonstrado |
| REQ-BUG-009 | Evento desconhecido aceito | 0 | 1 | não | efeito na geração não demonstrado |
| REQ-BUG-010 | Modificar histórico externamente | 0 | 1 | não | efeito na geração não demonstrado |
| REQ-BUG-011 | Promessa antiga pendente não recuperada | 0 | 1 | não | reaberto por MN-E03, MN-N05; efeito na geração não demonstrado |
| REQ-BUG-012 | Recuperar entre 150 mil episódios | 0 | 1 | não | efeito na geração não demonstrado |
| REQ-BUG-013 | Salvamento inconsistente considerado válido | 0 | 1 | não | reaberto por MN-B04; efeito na geração não demonstrado |
| REQ-BUG-014 | Salvar obra paginada | 0 | 1 | não | reaberto por MN-B01; efeito na geração não demonstrado |
| REQ-BUG-015 | Limites inteiros recebem frações | 0 | 1 | não | efeito na geração não demonstrado |
| REQ-BUG-016 | Limite de 1.000 capítulos | 0 | 1 | não | reaberto por MN-B09; efeito na geração não demonstrado |
| REQ-BUG-017 | Meta de palavras com excesso | 0 | 1 | não | reaberto por MN-H08, MN-H09; efeito na geração não demonstrado |
| REQ-BUG-018 | Antônimos de entidades diferentes | 0 | 1 | não | efeito na geração não demonstrado |
| REQ-BUG-019 | Contradição sem metadados com nota máxima | 0 | 1 | não | efeito na geração não demonstrado |
| REQ-BUG-020 | Revisão textual após confirmação de eventos | 0 | 1 | não | efeito na geração não demonstrado |
| REQ-BUG-021 | Vazamento epistemológico por presença | 0 | 1 | não | efeito na geração não demonstrado |
| REQ-BUG-022 | Inventário multiversal não influencia geração | 0 | 1 | não | efeito na geração não demonstrado |
| REQ-BUG-023 | Protagonista fora da autoridade do GOAP | 0 | 2 | não | efeito na geração não demonstrado |
| REQ-BUG-024 | Universos dependentes do piloto | 0 | 1 | não | reaberto por MN-D08; efeito na geração não demonstrado |
| REQ-BUG-025 | Descrições e ações sem finalidade | 0 | 1 | não | efeito na geração não demonstrado |
| REQ-BUG-026 | Diálogos sem correspondência proposicional | 0 | 1 | não | efeito na geração não demonstrado |
| REQ-BUG-027 | Retórica de importância sem acontecimento | 0 | 1 | não | efeito na geração não demonstrado |
| REQ-BUG-028 | Saturação de padrões ao longo dos capítulos | 0 | 1 | não | reaberto por MN-G07; efeito na geração não demonstrado |
| REQ-BUG-029 | Recuperação e ordenação integral de episódios | 1 | 1 | não | efeito na geração não demonstrado |
| REQ-BUG-030 | Retomada por regeneração integral | 0 | 2 | não | efeito na geração não demonstrado |
| REQ-BUG-031 | Crescimento contínuo do heap | 0 | 3 | não | efeito na geração não demonstrado |
| REQ-BUG-032 | Múltiplas representações mutáveis do mundo | 0 | 2 | não | reaberto por MN-D01; efeito na geração não demonstrado |
| REQ-BUG-033 | Ritmo global periódico | 0 | 1 | não | efeito na geração não demonstrado |
| REQ-BUG-034 | Avaliadores superficiais e mal calibrados | 0 | 1 | não | efeito na geração não demonstrado |
| REQ-BUG-035 | Gramática composicional com cobertura parcial | 0 | 1 | não | efeito na geração não demonstrado |
| REQ-BUG-036 | Evento criado depois da frase | 0 | 2 | não | reaberto por MN-H02; efeito na geração não demonstrado |
| REQ-BUG-037 | Texto de objetivos do piloto em outros universos | 0 | 1 | não | reaberto por MN-Q08; efeito na geração não demonstrado |
| REQ-INV-01 | Evento rejeitado não modifica o estado confirmado | 0 | 2 | sim | reaberto por MN-D07, MN-J01 |
| REQ-INV-02 | Entidade possui identidade estável | 0 | 2 | sim | reaberto por MN-J01 |
| REQ-INV-03 | Entidade destruída não reaparece sem causa | 0 | 2 | sim | reaberto por MN-D05, MN-J01, MN-Q02 |
| REQ-INV-04 | Ação exige pré-condições satisfeitas | 0 | 2 | sim | reaberto por MN-J01 |
| REQ-INV-05 | Personagens não usam conhecimento não adquirido | 0 | 3 | sim | reaberto por MN-D02, MN-E01, MN-J01, MN-N04 |
| REQ-INV-06 | Histórico reconstrói o estado autoritativo | 0 | 2 | sim | reaberto por MN-J01, MN-M02 |
| REQ-INV-07 | Retomada preserva estado e sorteios | 0 | 5 | sim | reaberto por MN-B03, MN-B04, MN-J01, MN-M06 |
| REQ-INV-08 | Modo leve preserva significado | 0 | 4 | sim | reaberto por MN-B01, MN-I05, MN-J01 |
| REQ-INV-09 | Texto não contradiz os acontecimentos | 0 | 3 | sim | reaberto por MN-H10, MN-I03, MN-J01, MN-Q07 |
| REQ-INV-10 | Revisão semântica atualiza dependências | 1 | 2 | sim | reaberto por MN-D07, MN-I04, MN-J01 |
| REQ-INV-11 | Promessas não desaparecem por envelhecimento | 0 | 3 | sim | reaberto por MN-E03, MN-E04, MN-J01, MN-N05 |
| REQ-INV-12 | Divergências canônicas alteram dependentes | 1 | 1 | sim | reaberto por MN-C03, MN-C06, MN-C07, MN-D09, MN-E07, MN-J01, MN-P06 |
| REQ-INV-13 | Entidades não confundidas por nomes iguais | 0 | 2 | sim | reaberto por MN-J01 |
| REQ-INV-14 | Crenças falsas não alteram a verdade | 0 | 2 | sim | reaberto por MN-D02, MN-J01 |
| REQ-INV-15 | Objetos transportados mantêm relações | 0 | 2 | sim | reaberto por MN-D05, MN-J01, MN-Q02 |
| REQ-INV-16 | Informação desconhecida não recebe validação máxima | 0 | 3 | sim | reaberto por MN-J01 |
| REQ-INV-17 | Alteração linguística não corrompe o mundo | 0 | 3 | sim | reaberto por MN-D10, MN-J01 |
| REQ-INV-18 | Planos impossíveis são rejeitados ou recalculados | 1 | 1 | sim | reaberto por MN-F05, MN-F06, MN-J01 |
