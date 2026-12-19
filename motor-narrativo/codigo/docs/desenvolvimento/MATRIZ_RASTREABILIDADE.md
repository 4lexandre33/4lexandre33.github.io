# Matriz de rastreabilidade

Requisito → tarefas → estado → evidências. Gerada do grafo.

| Requisito | Título | Tarefas | Estados | Satisfeito | Evidências |
|---|---|---|---|---|---|
| REQ-SEC-004 | CRIAÇÃO OBRIGATÓRIA DE UM GRAFO COMPLETO DE TAREFAS | P00-B | concluida | sim | tests/integracao/grafo-tarefas.test.js › grafo sem ciclos; tests/integracao/grafo-tarefas.test.js › cobertura documental de 100% das seções; tests/integracao/grafo-tarefas.test.js › a ferramenta recusa concluir |
| REQ-SEC-005 | ESTRUTURA DE ARQUIVOS DO GRAFO | P00-B | concluida | sim | tests/integracao/grafo-tarefas.test.js › grafo sem ciclos; tests/integracao/grafo-tarefas.test.js › cobertura documental de 100% das seções; tests/integracao/grafo-tarefas.test.js › a ferramenta recusa concluir |
| REQ-SEC-006 | ESTRUTURA OBRIGATÓRIA DE CADA TAREFA | P00-B | concluida | sim | tests/integracao/grafo-tarefas.test.js › grafo sem ciclos; tests/integracao/grafo-tarefas.test.js › cobertura documental de 100% das seções; tests/integracao/grafo-tarefas.test.js › a ferramenta recusa concluir |
| REQ-SEC-007 | ESTADOS DAS TAREFAS | P00-B | concluida | sim | tests/integracao/grafo-tarefas.test.js › grafo sem ciclos; tests/integracao/grafo-tarefas.test.js › cobertura documental de 100% das seções; tests/integracao/grafo-tarefas.test.js › a ferramenta recusa concluir |
| REQ-SEC-008 | MATRIZ DE RASTREABILIDADE | P00-B | concluida | sim | tests/integracao/grafo-tarefas.test.js › grafo sem ciclos; tests/integracao/grafo-tarefas.test.js › cobertura documental de 100% das seções; tests/integracao/grafo-tarefas.test.js › a ferramenta recusa concluir |
| REQ-SEC-009 | VISUALIZAÇÃO DO GRAFO | P00-B | concluida | sim | tests/integracao/grafo-tarefas.test.js › grafo sem ciclos; tests/integracao/grafo-tarefas.test.js › cobertura documental de 100% das seções; tests/integracao/grafo-tarefas.test.js › a ferramenta recusa concluir |
| REQ-SEC-010 | PROCESSO DE EXECUÇÃO AUTÔNOMA | P00-B | concluida | sim | tests/integracao/grafo-tarefas.test.js › grafo sem ciclos; tests/integracao/grafo-tarefas.test.js › cobertura documental de 100% das seções; tests/integracao/grafo-tarefas.test.js › a ferramenta recusa concluir |
| REQ-SEC-011 | INVENTÁRIO DO PROJETO | P00-A | concluida | sim | tests/integracao/grafo-tarefas.test.js › inventário dos módulos gera totais |
| REQ-SEC-012 | MÓDULOS QUE DEVEM SER AUDITADOS | P00-A | concluida | sim | tests/integracao/grafo-tarefas.test.js › inventário dos módulos gera totais |
| REQ-SEC-013 | REPRODUÇÃO DOS RESULTADOS DA AUDITORIA ANTERIOR | P00-C | concluida | sim | tests/regressao/linha-de-base.test.js › determinismo em execuções isoladas; tests/regressao/linha-de-base.test.js › isolamento entre obras intercaladas; tests/regressao/linha-de-base.test.js › modo leve produz o mesmo texto |
| REQ-SEC-014 | INVENTÁRIO OBRIGATÓRIO DOS DEFEITOS REPRODUZIDOS | P01-G, P00-D | concluida, concluida | sim | tests/adversariais/defeitos-v4.test.js › BUG-019; tests/regressao/linha-de-base.test.js › determinismo em execuções isoladas; tests/adversariais/defeitos-v4.test.js › BUG-001 |
| REQ-SEC-015 | NÚCLEO SEMÂNTICO AUTORITATIVO | P01-A | concluida | sim | tests/adversariais/defeitos-v4.test.js › exceção declarativa do universo; tests/adversariais/defeitos-v4.test.js › tentativa fracassada é acontecimento; tests/adversariais/defeitos-v4.test.js › BUG-009 |
| REQ-SEC-016 | TRANSAÇÕES REALMENTE ATÔMICAS | P01-B | concluida | sim | tests/adversariais/defeitos-v4.test.js › candidato recusado não deixa marca em nenhum subsistema auditado; tests/adversariais/defeitos-v4.test.js › BUG-003; tests/adversariais/defeitos-v4.test.js › BUG-004 |
| REQ-SEC-017 | HISTÓRICO IMUTÁVEL | P01-E | concluida | sim | tests/adversariais/defeitos-v4.test.js › BUG-010; tests/adversariais/defeitos-v4.test.js › projeção é somente leitura de fora |
| REQ-SEC-018 | IDENTIDADE ÚNICA DE ENTIDADES | P01-C | concluida | sim | tests/adversariais/defeitos-v4.test.js › BUG-006; tests/adversariais/defeitos-v4.test.js › identidade na geração vem da instância do mundo |
| REQ-SEC-019 | INVENTÁRIO E PROPRIEDADE | P01-D | concluida | sim | tests/adversariais/defeitos-v4.test.js › BUG-007; tests/adversariais/defeitos-v4.test.js › recipiente carregado leva o conteúdo; tests/adversariais/defeitos-v4.test.js › emprestar muda a posse e preserva a propriedade |
| REQ-SEC-020 | EPISTEMOLOGIA CONSISTENTE | P01-F | concluida | sim | tests/adversariais/defeitos-v4.test.js › BUG-008; tests/adversariais/defeitos-v4.test.js › BUG-021 presença não é percepção |
| REQ-SEC-021 | META DE ESCALA EXTREMA | P02-A, P16-E | concluida, pendente | não | tests/persistencia/armazenamento.test.js › adaptador de memória cumpre o contrato; tests/persistencia/armazenamento.test.js › adaptador de arquivos cumpre o contrato; tests/persistencia/armazenamento.test.js › lote interrompido é recuperado |
| REQ-SEC-022 | RESULTADOS DO TESTE DE ESCALA ANTERIOR | P16-E | pendente | não | — |
| REQ-SEC-023 | REMOÇÃO DO LIMITE DE 1.000 CAPÍTULOS | P02-G | concluida | sim | tests/escala/incremental.test.js › geração de 10.000 capítulos em modo semântico sem estouro de memória; tests/escala/incremental.test.js › geração retomável em lotes (parar a cada N e continuar) |
| REQ-SEC-024 | ARQUITETURA DE ARMAZENAMENTO HIERÁRQUICO | P02-A, P02-B | concluida, concluida | sim | tests/persistencia/armazenamento.test.js › adaptador de memória cumpre o contrato; tests/persistencia/armazenamento.test.js › adaptador de arquivos cumpre o contrato; tests/persistencia/armazenamento.test.js › lote interrompido é recuperado |
| REQ-SEC-025 | COMPLEXIDADE ALGORÍTMICA | P02-C | concluida | sim | tests/persistencia/armazenamento.test.js › índices por capítulo e entidade batem com a varredura; tests/persistencia/indices.test.js › índice persistente por entidade consultado sem carregar o histórico |
| REQ-SEC-026 | CORREÇÃO DA FALHA DE 150 MIL EPISÓDIOS | P02-F | concluida | sim | tests/propriedades/recuperacao.test.js › dá exatamente o mesmo Top-K da varredura completa (sementes, pesos, filtros e revisões variados); tests/propriedades/recuperacao.test.js › com muitos episódios, pontua uma fração pequena e responde mais rápido que a varredura; tests/persistencia/recuperacao.test.js › recuperação Top-K com índice em armazenamento paginado |
| REQ-SEC-027 | CHECKPOINTS REAIS | P02-D, P16-D | concluida, pendente | não | tests/persistencia/armazenamento.test.js › checkpoint restaura sem reprocessar; tests/persistencia/checkpoint.test.js › retomar do checkpoint produz exatamente os capítulos restantes, sem regenerar os anteriores; tests/persistencia/checkpoint.test.js › checkpointer recusa formato, versão e hash errados |
| REQ-SEC-028 | CORREÇÃO DO SALVAMENTO DE OBRAS PAGINADAS | P02-E | concluida | sim | tests/adversariais/defeitos-v4.test.js › BUG-014; tests/persistencia/armazenamento.test.js › obra persiste capítulos arquivados e checkpoints; tests/persistencia/paginacao.test.js › obra paginada salva e retomada sem regenerar capítulos antigos |
| REQ-SEC-029 | TRANSFORMAÇÃO ARQUITETURAL CENTRAL | P03-G | concluida | sim | tests/integracao/fluxo-invertido.test.js › A/B da inversão contra o fluxo atual |
| REQ-SEC-030 | CINCO SISTEMAS COOPERATIVOS | P03-C | concluida | sim | tests/integracao/estado-unificado.test.js › conhecimento dos personagens conferido contra o núcleo |
| REQ-SEC-031 | REPRESENTAÇÃO SEMÂNTICA UNIVERSAL | P03-A | concluida | sim | tests/integracao/contratos.test.js › todo o histórico de uma obra cumpre o contrato (eventos, entidades, proposições, ordem causal); tests/integracao/contratos.test.js › evento e entidade fora do contrato são apontados; tests/integracao/contratos.test.js › saber, mentir e desmentir viram proposições com modalidade e confiança |
| REQ-SEC-032 | UNIFICAÇÃO DAS FONTES DE VERDADE | P03-C | concluida | sim | tests/integracao/estado-unificado.test.js › conhecimento dos personagens conferido contra o núcleo |
| REQ-SEC-033 | LINGUAGEM UNIVERSAL DE AÇÕES | P03-B | concluida | sim | tests/integracao/acoes.test.js › todo operador declara todos os campos da seção 33 e passa no validador; tests/integracao/acoes.test.js › planejamento encadeia operadores sem sequência programada à mão; tests/integracao/acoes.test.js › verbos do mundo declarados como operadores da linguagem |
| REQ-SEC-034 | SIMULAÇÃO UNIVERSAL DO MUNDO | P03-D | concluida | sim | tests/integracao/simulacao.test.js › mundo executa os verbos pela linguagem de ações; tests/integracao/simulacao.test.js › sistemas de poder declarativos por universo; tests/integracao/simulacao.test.js › cosmologia e dimensões (regras por universo) |
| REQ-SEC-035 | SISTEMA ESPACIAL E TEMPORAL | P03-E | concluida | sim | tests/integracao/espaco-tempo.test.js › lugar tem pai; estar no cômodo é estar no edifício, na cidade, na região e no universo |
| REQ-SEC-036 | MOTOR DE INFERÊNCIA | P03-F | concluida | sim | tests/integracao/inferencia.test.js › morte afirmada como fato faz o crítico acusar quem volta a agir; morte suposta, não |
| REQ-SEC-037 | MEMÓRIA HIERÁRQUICA INTEGRAL | P04-A | concluida | sim | tests/integracao/memoria-camadas.test.js › as 15 camadas da seção 37 declaram função, retenção, recuperação e contrato; tests/integracao/memoria-camadas.test.js › a saída real das camadas do protagonista numa obra segue a forma declarada |
| REQ-SEC-038 | SEPARAÇÃO MATEMÁTICA DAS PROPRIEDADES DA MEMÓRIA | P04-A | concluida | sim | tests/integracao/memoria-camadas.test.js › as 15 camadas da seção 37 declaram função, retenção, recuperação e contrato; tests/integracao/memoria-camadas.test.js › a saída real das camadas do protagonista numa obra segue a forma declarada |
| REQ-SEC-039 | RECUPERAÇÃO SEMÂNTICA E ASSOCIATIVA | P04-B | concluida | sim | tests/adversariais/defeitos-v4.test.js › BUG-011 promessa antiga pendente é recuperada mesmo velha; tests/integracao/recuperacao-hibrida.test.js › expansão por sinônimos e hiperônimos do OpenWordNet-PT; tests/integracao/recuperacao-hibrida.test.js › recuperação por entidade, predicado e papel temático |
| REQ-SEC-040 | RECUPERAÇÃO POR RELEVÂNCIA | P04-B | concluida | sim | tests/adversariais/defeitos-v4.test.js › BUG-011 promessa antiga pendente é recuperada mesmo velha; tests/integracao/recuperacao-hibrida.test.js › expansão por sinônimos e hiperônimos do OpenWordNet-PT; tests/integracao/recuperacao-hibrida.test.js › recuperação por entidade, predicado e papel temático |
| REQ-SEC-041 | CONSOLIDAÇÃO AUTOMÁTICA | P04-C | concluida | sim | tests/integracao/consolidacao.test.js › resumo estruturado por cena e capítulo; tests/integracao/consolidacao.test.js › consolidação em arco, saga e obra; tests/integracao/consolidacao.test.js › resumo não substitui fato necessário à continuidade |
| REQ-SEC-042 | REGISTROS DE CONTINUIDADE ABSOLUTA | P04-A | concluida | sim | tests/integracao/memoria-camadas.test.js › as 15 camadas da seção 37 declaram função, retenção, recuperação e contrato; tests/integracao/memoria-camadas.test.js › a saída real das camadas do protagonista numa obra segue a forma declarada |
| REQ-SEC-043 | SISTEMA EPISTEMOLÓGICO COMPLETO | P04-D | concluida | sim | tests/integracao/epistemologia.test.js › numa obra, nenhuma fala usa fato que o falante não tem (e as falas com fato existem) |
| REQ-SEC-044 | AUTORIDADE REAL DOS AGENTES BDI | P05-A | concluida | sim | tests/integracao/bdi.test.js › as escolhas do protagonista saem do BDI, com o enredo como pressão (e não roteiro) |
| REQ-SEC-045 | GOAP UNIVERSAL | P05-B | concluida | sim | tests/integracao/planejador.test.js › o agente acha uma cadeia de 4+ operadores que não está escrita em lugar nenhum do código |
| REQ-SEC-046 | SEPARAÇÃO ENTRE INTENÇÃO AUTORAL E INTENÇÃO DO PERSONAGEM | P06-B | concluida | sim | tests/integracao/ipocl.test.js › intenção do autor separada da do personagem; tests/integracao/ipocl.test.js › quadros de intenção (IPOCL) com justificativa de ação voluntária |
| REQ-SEC-047 | PSICOLOGIA COMPUTACIONAL MULTICAMADAS | P05-C | concluida | sim | tests/integracao/psicologia.test.js › camadas psicológicas separadas (temperamento a vieses); tests/integracao/psicologia.test.js › traços influenciam decisão, fala e estratégia; tests/integracao/psicologia.test.js › conflitos internos e dilemas com resolução registrada |
| REQ-SEC-048 | CONFLITOS INTERNOS | P05-C | concluida | sim | tests/integracao/psicologia.test.js › camadas psicológicas separadas (temperamento a vieses); tests/integracao/psicologia.test.js › traços influenciam decisão, fala e estratégia; tests/integracao/psicologia.test.js › conflitos internos e dilemas com resolução registrada |
| REQ-SEC-049 | SISTEMA EMOCIONAL MULTITEMPORAL | P05-D | concluida | sim | tests/integracao/emocoes.test.js › quatro escalas emocionais (emoção, humor, estado, personalidade); tests/integracao/emocoes.test.js › avaliação OCC com expectativa, controle e responsabilidade; tests/integracao/emocoes.test.js › regulação emocional por personagem |
| REQ-SEC-050 | TEORIA DA MENTE | P05-E | concluida | sim | tests/integracao/teoria-mente.test.js › crenças de segunda ordem com profundidade configurável; tests/integracao/teoria-mente.test.js › teoria da mente escolhe o que dizer; tests/integracao/teoria-mente.test.js › crença falsa sobre crença alheia |
| REQ-SEC-051 | RELACIONAMENTOS PROFUNDOS | P05-F | pendente | não | — |
| REQ-SEC-052 | AGENTES COLETIVOS | P05-G | concluida | sim | tests/integracao/coletivos.test.js › agente coletivo com liderança, membros e hierarquia; tests/integracao/coletivos.test.js › recursos, territórios e reputação do coletivo; tests/integracao/coletivos.test.js › divergência interna e troca de liderança |
| REQ-SEC-053 | SIMULAÇÃO FORA DE CENA | P05-H | concluida | sim | tests/integracao/fora-de-cena.test.js › fila de acontecimentos agendados fora de cena |
| REQ-SEC-054 | SISTEMA UNIVERSAL DE PROGRESSÃO | P05-I | concluida | sim | tests/integracao/progressao.test.js › cadeia de aquisição rastreável por habilidade; tests/integracao/progressao.test.js › ensino, prática, esquecimento e transferência; tests/integracao/progressao.test.js › progressão econômica, social e política |
| REQ-SEC-055 | PLANEJAMENTO HIERÁRQUICO | P06-A | concluida | sim | tests/integracao/htn.test.js › níveis obra → beat com objetivos, restrições e conclusão; tests/integracao/htn.test.js › refinamento progressivo com horizonte móvel; tests/integracao/htn.test.js › métodos HTN alternativos por tarefa narrativa |
| REQ-SEC-056 | ALGORITMOS DE BUSCA E PLANEJAMENTO | P06-A | concluida | sim | tests/integracao/htn.test.js › níveis obra → beat com objetivos, restrições e conclusão; tests/integracao/htn.test.js › refinamento progressivo com horizonte móvel; tests/integracao/htn.test.js › métodos HTN alternativos por tarefa narrativa |
| REQ-SEC-057 | GRAFO CAUSAL COMPLETO | P06-C | concluida | sim | tests/integracao/grafo-causal.test.js › tipos de ligação causal (causa, motivação, condição, correlação…); tests/integracao/grafo-causal.test.js › as sete perguntas de um acontecimento respondíveis |
| REQ-SEC-058 | CONSEQUÊNCIAS EM CASCATA | P06-D | concluida | sim | tests/integracao/cascata.test.js › propagação de consequências em várias dimensões; tests/integracao/cascata.test.js › deduplicação, prioridade, atraso e cancelamento |
| REQ-SEC-059 | REPLANEJAMENTO AUTÔNOMO | P06-E | concluida | sim | tests/integracao/replanejamento.test.js › gatilhos de replanejamento (morte, fracasso, recurso, descoberta…); tests/integracao/replanejamento.test.js › plano com pré-condição falsa nunca é executado |
| REQ-SEC-060 | CENAS FUNCIONAIS | P06-F | concluida | sim | tests/integracao/cenas.test.js › contrato de cena completo (seção 60) |
| REQ-SEC-061 | REMOÇÃO DA CURVA GLOBAL SIMPLISTA DE RITMO | P07-C | concluida | sim | tests/narratologia/ritmo.test.js › controle por erro (alvo − observado) com suavização e histerese; tests/narratologia/ritmo.test.js › memória de saturação e descanso |
| REQ-SEC-062 | ARCOS NARRATIVOS HIERÁRQUICOS E FRACTAIS | P07-A | concluida | sim | tests/narratologia/arcos.test.js › arcos de vários tipos e escalas simultâneos; tests/narratologia/arcos.test.js › ciclo de vida por condições (não por capítulo fixo); tests/narratologia/arcos.test.js › arcos adormecidos e retomados |
| REQ-SEC-063 | CICLO DE VIDA DOS ARCOS | P07-A | concluida | sim | tests/narratologia/arcos.test.js › arcos de vários tipos e escalas simultâneos; tests/narratologia/arcos.test.js › ciclo de vida por condições (não por capítulo fixo); tests/narratologia/arcos.test.js › arcos adormecidos e retomados |
| REQ-SEC-064 | DIRETOR NARRATIVO MULTIDIMENSIONAL | P07-B | concluida | sim | tests/narratologia/diretor.test.js › 28 dimensões medidas por nível narrativo; tests/narratologia/diretor.test.js › metas por arco, gênero e cena |
| REQ-SEC-065 | CONTROLADOR ADAPTATIVO DE RITMO | P07-C | concluida | sim | tests/narratologia/ritmo.test.js › controle por erro (alvo − observado) com suavização e histerese; tests/narratologia/ritmo.test.js › memória de saturação e descanso |
| REQ-SEC-066 | SUSPENSE, CURIOSIDADE E SURPRESA | P07-D | concluida | sim | tests/narratologia/suspense.test.js › suspense, curiosidade e surpresa como medidas separadas; tests/narratologia/suspense.test.js › improbabilidade sem plausibilidade não é recompensada |
| REQ-SEC-067 | PERGUNTAS NARRATIVAS PERSISTENTES | P07-E | concluida | sim | tests/narratologia/misterios.test.js › perguntas narrativas com todos os campos da seção 67; tests/narratologia/misterios.test.js › mistério com verdade oculta, pistas e falsas pistas justificáveis |
| REQ-SEC-068 | OPERADORES NARRATOLÓGICOS ESPECIALIZADOS | P07-B | concluida | sim | tests/narratologia/diretor.test.js › 28 dimensões medidas por nível narrativo; tests/narratologia/diretor.test.js › metas por arco, gênero e cena |
| REQ-SEC-069 | MISTÉRIOS, SEGREDOS E REVELAÇÕES | P07-E | concluida | sim | tests/narratologia/misterios.test.js › perguntas narrativas com todos os campos da seção 67; tests/narratologia/misterios.test.js › mistério com verdade oculta, pistas e falsas pistas justificáveis |
| REQ-SEC-070 | PREPARAÇÃO E PAGAMENTO | P07-F | concluida | sim | tests/narratologia/preparacao.test.js › preparações persistentes consultadas na memória; tests/narratologia/preparacao.test.js › janela narrativa e alternativas de resolução |
| REQ-SEC-071 | TEMAS, MOTIVOS E SIMBOLISMOS | P07-G | concluida | sim | tests/narratologia/temas.test.js › tema principal e motivos influenciam escolhas sem menção forçada; tests/narratologia/temas.test.js › paralelismos e contrastes entre arcos |
| REQ-SEC-072 | FUNDAMENTAÇÃO NARRATOLÓGICA OBRIGATÓRIA | P16-C | pendente | não | — |
| REQ-SEC-073 | SEPARAÇÃO ENTRE FÁBULA E DISCURSO | P08-A | concluida | sim | tests/integracao/fabula-discurso.test.js › narrar o mesmo acontecimento por duas perspectivas |
| REQ-SEC-074 | PLANEJAMENTO DISCURSIVO | P08-B | pendente | não | — |
| REQ-SEC-075 | DRAMATIZAÇÃO | P08-C | pendente | não | — |
| REQ-SEC-076 | PLAUSIBILIDADE PRAGMÁTICA | P08-C | pendente | não | — |
| REQ-SEC-077 | INTENSIDADE RETÓRICA FUNDAMENTADA | P08-C | pendente | não | — |
| REQ-SEC-078 | DESCRIÇÃO CONTEXTUAL | P08-C | pendente | não | — |
| REQ-SEC-079 | CONTROLE DE INFORMAÇÃO DO LEITOR | P08-E, P04-E | pendente, concluida | não | tests/integracao/memoria-leitor.test.js › modelo do leitor: fatos conhecidos, sugeridos, pistas e perguntas; tests/integracao/memoria-leitor.test.js › repetição de informação sem finalidade detectada; tests/integracao/memoria-leitor.test.js › informação esquecível e recontextualização |
| REQ-SEC-080 | FOCALIZAÇÃO REAL | P08-D | pendente | não | — |
| REQ-SEC-081 | GRAMÁTICA COMPOSICIONAL COMO CAMINHO PRINCIPAL | P09-B | pendente | não | — |
| REQ-SEC-082 | MORFOLOGIA E SINTAXE DO PORTUGUÊS | P09-C | pendente | não | — |
| REQ-SEC-083 | FRAMES SEMÂNTICOS | P09-A | concluida | sim | tests/linguistica/frames.test.js › biblioteca de frames com papéis tipados e construções; tests/linguistica/frames.test.js › herança e composição de frames |
| REQ-SEC-084 | DESAMBIGUAÇÃO DE SENTIDOS | P09-C | pendente | não | — |
| REQ-SEC-085 | LÉXICO COMBINATÓRIO | P09-C | pendente | não | — |
| REQ-SEC-086 | MODELOS ESTATÍSTICOS NÃO NEURAIS | P09-D | pendente | não | — |
| REQ-SEC-087 | CORREFERÊNCIA | P09-E | pendente | não | — |
| REQ-SEC-088 | ESTILO LITERÁRIO | P09-F | pendente | não | — |
| REQ-SEC-089 | DIVERSIDADE SEMÂNTICA | P09-G | pendente | não | — |
| REQ-SEC-090 | CORREÇÃO DO PROBLEMA CONVERSACIONAL | P10-A | concluida | sim | tests/integracao/conversa.test.js › resposta sobre o conteúdo perguntado |
| REQ-SEC-091 | GERENCIADOR PROPOSICIONAL DE CONVERSAS | P10-A | concluida | sim | tests/integracao/conversa.test.js › resposta sobre o conteúdo perguntado |
| REQ-SEC-092 | ATOS DE FALA | P10-B | pendente | não | — |
| REQ-SEC-093 | SUBTEXTO E PRAGMÁTICA | P10-C | pendente | não | — |
| REQ-SEC-094 | VOZ INDIVIDUAL | P10-D | pendente | não | — |
| REQ-SEC-095 | REFORMULAÇÃO DOS CRÍTICOS | P11-A | concluida | sim | tests/integracao/criticos.test.js › críticos semânticos sem regex de superfície |
| REQ-SEC-096 | AUSÊNCIA DE EVIDÊNCIA NÃO É VALIDAÇÃO | P11-B | concluida | sim | tests/integracao/cobertura.test.js › válido/inválido/desconhecido/não aplicável em todos os críticos |
| REQ-SEC-097 | CRÍTICOS ESPECIALIZADOS COMPLETOS | P11-A | concluida | sim | tests/integracao/criticos.test.js › críticos semânticos sem regex de superfície |
| REQ-SEC-098 | RESTRIÇÕES OBRIGATÓRIAS E PREFERÊNCIAS | P11-C | pendente | não | — |
| REQ-SEC-099 | REVISÃO DA CALIBRAÇÃO MATEMÁTICA | P11-F | pendente | não | — |
| REQ-SEC-100 | AVALIAÇÃO MULTIOBJETIVO | P11-C | pendente | não | — |
| REQ-SEC-101 | REESCRITA REAL EM MÚLTIPLOS NÍVEIS | P11-D | pendente | não | — |
| REQ-SEC-102 | CONFIRMAÇÃO APÓS VALIDAÇÃO | P11-E | pendente | não | — |
| REQ-SEC-103 | SATURAÇÃO NARRATIVA IDENTIFICADA | P12-A, P09-G | pendente, pendente | não | — |
| REQ-SEC-104 | COMPOSIÇÃO DE SITUAÇÕES | P12-A | pendente | não | — |
| REQ-SEC-105 | OPERADORES DE CRIATIVIDADE | P12-B | pendente | não | — |
| REQ-SEC-106 | GERAÇÃO DE CONCEITOS NOVOS | P12-C | pendente | não | — |
| REQ-SEC-107 | EXPLORAÇÃO PROBABILÍSTICA CONTROLADA | P12-D | pendente | não | — |
| REQ-SEC-108 | ELIMINAÇÃO DA DEPENDÊNCIA DO PILOTO | P13-A | concluida | sim | tests/integracao/sem-piloto.test.js › enredo genérico sem nomes do piloto no núcleo |
| REQ-SEC-109 | PACOTES INDEPENDENTES | P13-B | pendente | não | — |
| REQ-SEC-110 | GERAÇÃO A PARTIR DE INFORMAÇÕES PRÉ-ESTABELECIDAS | P13-C | pendente | não | — |
| REQ-SEC-111 | MULTIVERSO COMPLETO | P13-D, P16-G | pendente, pendente | não | — |
| REQ-SEC-112 | CÂNONE E DIVERGÊNCIAS | P13-E | pendente | não | — |
| REQ-SEC-113 | EXPANSÃO LINGUÍSTICA | KB-B, KB-A | pendente, concluida | não | tests/integracao/bases.test.js › inventário das bases com origem, licença e cobertura |
| REQ-SEC-114 | RECURSOS EXTERNOS CANDIDATOS | KB-B, KB-C | pendente, pendente | não | — |
| REQ-SEC-115 | BIBLIOTECAS NARRATOLÓGICAS PRÓPRIAS | KB-D | pendente | não | — |
| REQ-SEC-116 | PIPELINE DE CONSTRUÇÃO DE CONHECIMENTO | KB-E | pendente | não | — |
| REQ-SEC-117 | APRENDIZADO ESTATÍSTICO | P14-A, P14-B | pendente, pendente | não | — |
| REQ-SEC-118 | SEPARAÇÃO DO APRENDIZADO | P14-C | pendente | não | — |
| REQ-SEC-119 | REFATORAÇÃO DE OBRA.JS | P15-A | pendente | não | — |
| REQ-SEC-120 | CONTRATOS E TIPAGEM | P15-A | pendente | não | — |
| REQ-SEC-121 | AUDITORIA MATEMÁTICA COMPLETA | P15-B | implementada | não | tests/propriedades/matematica.test.js › softmax soma 1; tests/propriedades/matematica.test.js › máximo e mínimo de 1 milhão |
| REQ-SEC-122 | DETERMINISMO E RNG | P15-C | concluida | sim | tests/persistencia/checkpoint.test.js › retomar do checkpoint produz exatamente os capítulos restantes, sem regenerar os anteriores; tests/regressao/determinismo.test.js › RNG separado por subsistema com semente derivada da decisão |
| REQ-SEC-123 | CONTROLE DE EXPLOSÃO COMBINATÓRIA | P15-D | pendente | não | — |
| REQ-SEC-124 | PARALELISMO | P15-E | pendente | não | — |
| REQ-SEC-125 | OBSERVABILIDADE COMPLETA | P15-F | concluida | sim | tests/integracao/observabilidade.test.js › rastreio frase → sintaxe → evento → intenção → arco; tests/integracao/observabilidade.test.js › inspetor de mundo, agentes e candidatos no site |
| REQ-SEC-126 | ESTRATÉGIA COMPLETA DE TESTES | P16-A | concluida | sim | tests/propriedades/invariantes.test.js › 2 · entidade possui identidade estável; tests/propriedades/invariantes.test.js › sequências aleatórias de TODOS os operadores nunca quebram as invariantes 1, 2, 6 e 15 nem lançam erro |
| REQ-SEC-127 | INVARIANTES OBRIGATÓRIAS | P16-A | concluida | sim | tests/propriedades/invariantes.test.js › 2 · entidade possui identidade estável; tests/propriedades/invariantes.test.js › sequências aleatórias de TODOS os operadores nunca quebram as invariantes 1, 2, 6 e 15 nem lançam erro |
| REQ-SEC-128 | TESTES DE ESCALA | P16-E, P16-I | pendente, pendente | não | — |
| REQ-SEC-129 | TESTE DE MEMÓRIA LONGÍNQUA | P16-F | concluida | sim | tests/longa-duracao/memoria-longinqua.test.js › cenário da seção 129 (promessa no cap. 1 paga no 50.000) |
| REQ-SEC-130 | TESTES DE ARCOS E DRAMATURGIA | P16-C | pendente | não | — |
| REQ-SEC-131 | TESTES LINGUÍSTICOS | P16-B | pendente | não | — |
| REQ-SEC-132 | BENCHMARK DE QUALIDADE LITERÁRIA | P16-H | pendente | não | — |
| REQ-SEC-133 | BENCHMARKS HISTÓRICOS | P16-H | pendente | não | — |
| REQ-SEC-134 | AUDITORIA DE INTEGRAÇÃO | P17-A | pendente | não | — |
| REQ-SEC-135 | REMOÇÃO DE IMPLEMENTAÇÕES SUPERFICIAIS | P17-A | pendente | não | — |
| REQ-SEC-136 | CRITÉRIOS FINAIS DE ACEITAÇÃO | P17-B, P17-C | pendente, pendente | não | — |
| REQ-SEC-137 | IDENTIFICADORES E DEPENDÊNCIAS INICIAIS | P00-B | concluida | sim | tests/integracao/grafo-tarefas.test.js › grafo sem ciclos; tests/integracao/grafo-tarefas.test.js › cobertura documental de 100% das seções; tests/integracao/grafo-tarefas.test.js › a ferramenta recusa concluir |
| REQ-SEC-138 | MODELO FUNCIONAL DE UM ESCRITOR ARTIFICIAL | P17-D | pendente | não | — |
| REQ-SEC-139 | ARQUITETURA FINAL | P15-A | pendente | não | — |
| REQ-SEC-140 | EXEMPLO DE COMPORTAMENTO ESPERADO | P16-C | pendente | não | — |
| REQ-SEC-141 | seção 141 | P00-B | concluida | sim | tests/integracao/grafo-tarefas.test.js › grafo sem ciclos; tests/integracao/grafo-tarefas.test.js › cobertura documental de 100% das seções; tests/integracao/grafo-tarefas.test.js › a ferramenta recusa concluir |
| REQ-SEC-142 | RELATÓRIO DE CADA INCREMENTO | P00-B | concluida | sim | tests/integracao/grafo-tarefas.test.js › grafo sem ciclos; tests/integracao/grafo-tarefas.test.js › cobertura documental de 100% das seções; tests/integracao/grafo-tarefas.test.js › a ferramenta recusa concluir |
| REQ-SEC-143 | OBJETIVO DEFINITIVO | P17-D | pendente | não | — |
| REQ-SEC-144 | TAXONOMIA DE FONTES MOTIVACIONAIS E CRITÉRIOS DE AVALIAÇÃO | P18-A | pendente | não | — |
| REQ-SEC-145 | CADEIAS DE PORQUÊS (GRAFO MOTIVACIONAL EM CAMADAS) | P18-B | pendente | não | — |
| REQ-SEC-146 | OBJETIVOS COM DURABILIDADE, MUTABILIDADE E REAVALIAÇÃO CONTÍNUA | P18-C | pendente | não | — |
| REQ-SEC-147 | DELIBERAÇÃO UNIFICADA | P18-D | pendente | não | — |
| REQ-SEC-148 | ACORDOS, RECIPROCIDADE E NEGOCIAÇÃO | P18-E | pendente | não | — |
| REQ-SEC-149 | TEORIA DA MENTE MOTIVACIONAL | P18-F | pendente | não | — |
| REQ-SEC-150 | O NARRADOR COMO DIRETOR DRAMÁTICO | P18-G | pendente | não | — |
| REQ-SEC-151 | AGENTES COLETIVOS MOTIVADOS | P18-H | pendente | não | — |
| REQ-SEC-152 | PERFIL DE AGENTE EXTENSÍVEL | P18-I | pendente | não | — |
| REQ-SEC-153 | DO JSON AO LIVRO, PRONTO PARA REVISÃO | P18-J | pendente | não | — |
| REQ-SEC-154 | DRAMATURGIA: DO MOTIVO AO DRAMA | P18-K | pendente | não | — |
| REQ-BUG-001 | Personagem morto tenta se mover | P01-BUG-001 | concluida | sim | tests/adversariais/defeitos-v4.test.js › BUG-001 |
| REQ-BUG-002 | Personagem morto tenta abrir porta | P01-BUG-002 | concluida | sim | tests/adversariais/defeitos-v4.test.js › BUG-002 |
| REQ-BUG-003 | Morrer e mover na mesma transação | P01-BUG-003 | concluida | sim | tests/adversariais/defeitos-v4.test.js › BUG-003 |
| REQ-BUG-004 | Ferir e curar na mesma transação | P01-BUG-004 | concluida | sim | tests/adversariais/defeitos-v4.test.js › BUG-004 |
| REQ-BUG-005 | Criar entidade e descartar candidato | P01-BUG-005 | concluida | sim | tests/adversariais/defeitos-v4.test.js › BUG-005 |
| REQ-BUG-006 | Dois objetos iguais no mesmo lugar | P01-BUG-006 | concluida | sim | tests/adversariais/defeitos-v4.test.js › BUG-006 |
| REQ-BUG-007 | Transportar objeto entre lugares | P01-BUG-007 | concluida | sim | tests/adversariais/defeitos-v4.test.js › BUG-007 |
| REQ-BUG-008 | Revelar verdade somente para A | P01-BUG-008 | concluida | sim | tests/adversariais/defeitos-v4.test.js › BUG-008 |
| REQ-BUG-009 | Evento desconhecido aceito | P01-BUG-009 | concluida | sim | tests/adversariais/defeitos-v4.test.js › BUG-009 |
| REQ-BUG-010 | Modificar histórico externamente | P01-BUG-010 | concluida | sim | tests/adversariais/defeitos-v4.test.js › BUG-010 |
| REQ-BUG-011 | Promessa antiga pendente não recuperada | P01-BUG-011 | concluida | sim | tests/adversariais/defeitos-v4.test.js › BUG-011 |
| REQ-BUG-012 | Recuperar entre 150 mil episódios | P01-BUG-012 | concluida | sim | tests/adversariais/defeitos-v4.test.js › BUG-012 |
| REQ-BUG-013 | Salvamento inconsistente considerado válido | P01-BUG-013 | concluida | sim | tests/adversariais/defeitos-v4.test.js › BUG-013 |
| REQ-BUG-014 | Salvar obra paginada | P01-BUG-014 | concluida | sim | tests/adversariais/defeitos-v4.test.js › BUG-014 |
| REQ-BUG-015 | Limites inteiros recebem frações | P01-BUG-015 | concluida | sim | tests/adversariais/defeitos-v4.test.js › BUG-015 |
| REQ-BUG-016 | Limite de 1.000 capítulos | P01-BUG-016 | concluida | sim | tests/adversariais/defeitos-v4.test.js › BUG-016 |
| REQ-BUG-017 | Meta de palavras com excesso | P01-BUG-017 | concluida | sim | tests/adversariais/defeitos-v4.test.js › BUG-017 |
| REQ-BUG-018 | Antônimos de entidades diferentes | P01-BUG-018 | concluida | sim | tests/adversariais/defeitos-v4.test.js › BUG-018 |
| REQ-BUG-019 | Contradição sem metadados com nota máxima | P01-BUG-019 | concluida | sim | tests/adversariais/defeitos-v4.test.js › BUG-019 |
| REQ-BUG-020 | Revisão textual após confirmação de eventos | P01-BUG-020 | concluida | sim | tests/adversariais/defeitos-v4-arquiteturais.test.js › BUG-020 revisão reconcilia eventos das frases que corta ou troca |
| REQ-BUG-021 | Vazamento epistemológico por presença | P01-BUG-021 | concluida | sim | tests/adversariais/defeitos-v4.test.js › BUG-021 presença não é percepção |
| REQ-BUG-022 | Inventário multiversal não influencia geração | P01-BUG-022 | concluida | sim | tests/adversariais/defeitos-v4-arquiteturais.test.js › BUG-022 inventário do viajante influencia a geração: chegada, posse no núcleo, gestos nas cenas, próxima travessia |
| REQ-BUG-023 | Protagonista fora da autoridade do GOAP | P01-BUG-023 | concluida | sim | tests/adversariais/defeitos-v4-arquiteturais.test.js › BUG-023 decisões do protagonista passam pelo planejador do agente; tests/integracao/protagonista-deliberacao.test.js › numa obra, cada capítulo depois do piloto e cada cena passam pelo deliberador; a retomada é idêntica; tests/integracao/protagonista-deliberacao.test.js › o arco escolhido segue a urgência, mas os traços do protagonista desempatam |
| REQ-BUG-024 | Universos dependentes do piloto | P01-BUG-024 | concluida | sim | tests/adversariais/defeitos-v4-arquiteturais.test.js › BUG-024 pacote com enredo próprio (sem esqueleto do piloto) é aceito |
| REQ-BUG-025 | Descrições e ações sem finalidade | P01-BUG-025 | concluida | sim | tests/adversariais/defeitos-v4-arquiteturais.test.js › BUG-025 toda descrição tem finalidade narrativa registrada |
| REQ-BUG-026 | Diálogos sem correspondência proposicional | P01-BUG-026 | concluida | sim | tests/adversariais/defeitos-v4-arquiteturais.test.js › BUG-026 resposta de diálogo carrega a proposição que responde |
| REQ-BUG-027 | Retórica de importância sem acontecimento | P01-BUG-027 | concluida | sim | tests/adversariais/defeitos-v4-arquiteturais.test.js › BUG-027 retórica de importância tem pré-condições declaradas |
| REQ-BUG-028 | Saturação de padrões ao longo dos capítulos | P01-BUG-028 | concluida | sim | tests/adversariais/defeitos-v4-arquiteturais.test.js › BUG-028 memória de saturação: nenhuma frase aparece mais de duas vezes dentro da janela de capítulos |
| REQ-BUG-029 | Recuperação e ordenação integral de episódios | P01-BUG-029 | concluida | sim | tests/adversariais/defeitos-v4-arquiteturais.test.js › BUG-029; tests/propriedades/recuperacao.test.js › dá exatamente o mesmo Top-K da varredura completa (sementes, pesos, filtros e revisões variados); tests/propriedades/recuperacao.test.js › com muitos episódios, pontua uma fração pequena e responde mais rápido que a varredura |
| REQ-BUG-030 | Retomada por regeneração integral | P01-BUG-030 | concluida | sim | tests/adversariais/defeitos-v4-arquiteturais.test.js › BUG-030 retomada sem regenerar capítulos anteriores; tests/persistencia/checkpoint.test.js › retomar do checkpoint produz exatamente os capítulos restantes, sem regenerar os anteriores; tests/persistencia/checkpoint.test.js › retomarObra usa o checkpoint do salvo; checkpoint que não bate com o salvo é recusado |
| REQ-BUG-031 | Crescimento contínuo do heap | P01-BUG-031 | concluida | sim | tests/adversariais/defeitos-v4-arquiteturais.test.js › P02-B parcial: janela de memória — histórico, relações, grafo causal, capítulos, crítica e contratos saem da RAM; obra e resumo idênticos; tests/persistencia/frio.test.js › obra com janela e frio em arquivo: texto idêntico, episódios e memórias antigas fora da RAM, retomada idêntica com o mesmo arquivo; tests/escala/memoria-por-capitulo.test.js › (ck[300] − ck[150]) / 150 < 3 KB, com o registro por estrutura |
| REQ-BUG-032 | Múltiplas representações mutáveis do mundo | P01-BUG-032 | concluida | sim | tests/integracao/contratos.test.js › estado físico e relações dos personagens não divergem do núcleo (vistas, não cópias); tests/integracao/contratos.test.js › posse: o mundo lê o núcleo, e mesmo o modo antigo (campo do mundo) não diverge depois da correção da identidade; tests/adversariais/defeitos-v4-arquiteturais.test.js › BUG-032 uma só fonte autoritativa do mundo (físico, relações, posse, local, conhecimento e coisas conferidos contra o núcleo) |
| REQ-BUG-033 | Ritmo global periódico | P01-BUG-033 | concluida | sim | tests/adversariais/defeitos-v4-arquiteturais.test.js › BUG-033 ritmo não é uma curva global periódica |
| REQ-BUG-034 | Avaliadores superficiais e mal calibrados | P01-BUG-034 | concluida | sim | tests/adversariais/defeitos-v4-arquiteturais.test.js › BUG-034 avaliação com humanos na calibração |
| REQ-BUG-035 | Gramática composicional com cobertura parcial | P01-BUG-035 | concluida | sim | tests/adversariais/defeitos-v4-arquiteturais.test.js › BUG-035 maioria das ações sai da gramática composicional |
| REQ-BUG-036 | Evento criado depois da frase | P01-BUG-036 | concluida | sim | tests/adversariais/defeitos-v4-arquiteturais.test.js › BUG-036 maioria das frases nasce de um evento; tests/integracao/evento-antes-da-frase.test.js › o evento da cena é anterior às frases que o realizam (a cena foi planejada antes de ser escrita); tests/integracao/evento-antes-da-frase.test.js › quase toda frase aponta um evento do núcleo que existe |
| REQ-BUG-037 | Texto de objetivos do piloto em outros universos | P01-BUG-037 | concluida | sim | tests/adversariais/defeitos-v4.test.js › BUG-037 |
| REQ-INV-01 | Evento rejeitado não modifica o estado confirmado | P01-B, P16-A | concluida, concluida | sim | tests/adversariais/defeitos-v4.test.js › candidato recusado não deixa marca em nenhum subsistema auditado; tests/adversariais/defeitos-v4.test.js › BUG-003; tests/adversariais/defeitos-v4.test.js › BUG-004 |
| REQ-INV-02 | Entidade possui identidade estável | P01-C, P16-A | concluida, concluida | sim | tests/adversariais/defeitos-v4.test.js › BUG-006; tests/adversariais/defeitos-v4.test.js › identidade na geração vem da instância do mundo; tests/propriedades/invariantes.test.js › 2 · entidade possui identidade estável |
| REQ-INV-03 | Entidade destruída não reaparece sem causa | P01-D, P16-A | concluida, concluida | sim | tests/adversariais/defeitos-v4.test.js › BUG-007; tests/adversariais/defeitos-v4.test.js › recipiente carregado leva o conteúdo; tests/adversariais/defeitos-v4.test.js › emprestar muda a posse e preserva a propriedade |
| REQ-INV-04 | Ação exige pré-condições satisfeitas | P01-A, P16-A | concluida, concluida | sim | tests/adversariais/defeitos-v4.test.js › exceção declarativa do universo; tests/adversariais/defeitos-v4.test.js › tentativa fracassada é acontecimento; tests/adversariais/defeitos-v4.test.js › BUG-009 |
| REQ-INV-05 | Personagens não usam conhecimento não adquirido | P04-D, P16-A | concluida, concluida | sim | tests/integracao/epistemologia.test.js › numa obra, nenhuma fala usa fato que o falante não tem (e as falas com fato existem); tests/propriedades/invariantes.test.js › 2 · entidade possui identidade estável; tests/propriedades/invariantes.test.js › sequências aleatórias de TODOS os operadores nunca quebram as invariantes 1, 2, 6 e 15 nem lançam erro |
| REQ-INV-06 | Histórico reconstrói o estado autoritativo | P01-E, P16-A | concluida, concluida | sim | tests/adversariais/defeitos-v4.test.js › BUG-010; tests/adversariais/defeitos-v4.test.js › projeção é somente leitura de fora; tests/propriedades/invariantes.test.js › 2 · entidade possui identidade estável |
| REQ-INV-07 | Retomada preserva estado e sorteios | P02-D, P16-A | concluida, concluida | sim | tests/persistencia/armazenamento.test.js › checkpoint restaura sem reprocessar; tests/persistencia/checkpoint.test.js › retomar do checkpoint produz exatamente os capítulos restantes, sem regenerar os anteriores; tests/persistencia/checkpoint.test.js › checkpointer recusa formato, versão e hash errados |
| REQ-INV-08 | Modo leve preserva significado | P02-E, P16-A | concluida, concluida | sim | tests/adversariais/defeitos-v4.test.js › BUG-014; tests/persistencia/armazenamento.test.js › obra persiste capítulos arquivados e checkpoints; tests/persistencia/paginacao.test.js › obra paginada salva e retomada sem regenerar capítulos antigos |
| REQ-INV-09 | Texto não contradiz os acontecimentos | P11-A, P16-A | concluida, concluida | sim | tests/integracao/criticos.test.js › críticos semânticos sem regex de superfície; tests/propriedades/invariantes.test.js › 2 · entidade possui identidade estável; tests/propriedades/invariantes.test.js › sequências aleatórias de TODOS os operadores nunca quebram as invariantes 1, 2, 6 e 15 nem lançam erro |
| REQ-INV-10 | Revisão semântica atualiza dependências | P11-E, P16-A | pendente, concluida | não | tests/propriedades/invariantes.test.js › 2 · entidade possui identidade estável; tests/propriedades/invariantes.test.js › sequências aleatórias de TODOS os operadores nunca quebram as invariantes 1, 2, 6 e 15 nem lançam erro |
| REQ-INV-11 | Promessas não desaparecem por envelhecimento | P04-B, P16-A | concluida, concluida | sim | tests/adversariais/defeitos-v4.test.js › BUG-011 promessa antiga pendente é recuperada mesmo velha; tests/integracao/recuperacao-hibrida.test.js › expansão por sinônimos e hiperônimos do OpenWordNet-PT; tests/integracao/recuperacao-hibrida.test.js › recuperação por entidade, predicado e papel temático |
| REQ-INV-12 | Divergências canônicas alteram dependentes | P13-E, P16-A | pendente, concluida | não | tests/propriedades/invariantes.test.js › 2 · entidade possui identidade estável; tests/propriedades/invariantes.test.js › sequências aleatórias de TODOS os operadores nunca quebram as invariantes 1, 2, 6 e 15 nem lançam erro |
| REQ-INV-13 | Entidades não confundidas por nomes iguais | P01-C, P16-A | concluida, concluida | sim | tests/adversariais/defeitos-v4.test.js › BUG-006; tests/adversariais/defeitos-v4.test.js › identidade na geração vem da instância do mundo; tests/propriedades/invariantes.test.js › 2 · entidade possui identidade estável |
| REQ-INV-14 | Crenças falsas não alteram a verdade | P01-F, P16-A | concluida, concluida | sim | tests/adversariais/defeitos-v4.test.js › BUG-008; tests/adversariais/defeitos-v4.test.js › BUG-021 presença não é percepção; tests/propriedades/invariantes.test.js › 2 · entidade possui identidade estável |
| REQ-INV-15 | Objetos transportados mantêm relações | P01-D, P16-A | concluida, concluida | sim | tests/adversariais/defeitos-v4.test.js › BUG-007; tests/adversariais/defeitos-v4.test.js › recipiente carregado leva o conteúdo; tests/adversariais/defeitos-v4.test.js › emprestar muda a posse e preserva a propriedade |
| REQ-INV-16 | Informação desconhecida não recebe validação máxima | P11-B, P16-A | concluida, concluida | sim | tests/integracao/cobertura.test.js › válido/inválido/desconhecido/não aplicável em todos os críticos; tests/propriedades/invariantes.test.js › 2 · entidade possui identidade estável; tests/propriedades/invariantes.test.js › sequências aleatórias de TODOS os operadores nunca quebram as invariantes 1, 2, 6 e 15 nem lançam erro |
| REQ-INV-17 | Alteração linguística não corrompe o mundo | P15-C, P16-A | concluida, concluida | sim | tests/persistencia/checkpoint.test.js › retomar do checkpoint produz exatamente os capítulos restantes, sem regenerar os anteriores; tests/regressao/determinismo.test.js › RNG separado por subsistema com semente derivada da decisão; tests/propriedades/invariantes.test.js › 2 · entidade possui identidade estável |
| REQ-INV-18 | Planos impossíveis são rejeitados ou recalculados | P06-E, P16-A | concluida, concluida | sim | tests/integracao/replanejamento.test.js › gatilhos de replanejamento (morte, fracasso, recurso, descoberta…); tests/integracao/replanejamento.test.js › plano com pré-condição falsa nunca é executado; tests/propriedades/invariantes.test.js › 2 · entidade possui identidade estável |
