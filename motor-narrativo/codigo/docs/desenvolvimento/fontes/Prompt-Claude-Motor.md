# Claude Code — implementação do Motor Narrativo procedural local

Leia este documento inteiro, inclusive o diagnóstico e o grafo ao final. Você é o agente de engenharia responsável por implementar, testar, medir e documentar a evolução do repositório motor-narrativo. A referência auditada é a v5.46.0. Trabalhe na versão efetivamente encontrada. Responda em português brasileiro. Comece inspecionando o projeto e execute as correções nesta sessão. Entregar só um plano, um grafo, exemplos simulados ou arquivos de documentação deixa o pedido incompleto.

## 1. Resultado que quero usar

Quero escrever ficção original e fanfics longas, inclusive transmigração, reencarnação, universos alternativos e viagens entre mundos. Quero importar conhecimento organizado em JSON por mim ou por uma IA externa, escolher alterações e gerar localmente capítulos encadeados com memória, causalidade, decisões plausíveis e prosa utilizável como rascunho. Quero fechar o programa, desligar o computador, reabrir, inspecionar uma causa muito antiga e continuar. Quero melhorar um capítulo em outra ferramenta sem que isso corrompa os acontecimentos posteriores.

Execute a geração, a validação e a recuperação sem depender de LLM, pesos neurais, embeddings externos, VRAM dedicada, GPU, WebGPU, CUDA, conta, API, telemetria ou serviço remoto. A interface é escrita, em português brasileiro. Nada de reconhecimento de áudio, vídeo ou gestos reais. Descrever um som ou gesto ficcional é permitido. Preserve os caminhos locais opcionais que sejam úteis, inclusive modelos estatísticos de linguagem, desde que exista uma execução completa e testada sem eles. Claude é o desenvolvedor agora. A aplicação pronta deve funcionar quando Claude estiver fechado.

A prioridade máxima é manter a verdade do mundo, as limitações do conhecimento de cada personagem e a capacidade de recuperar a história. Depois vêm agência, continuidade dramática, variedade, clareza, piso de palavras e acabamento. Os requisitos obrigatórios de publicação valem simultaneamente. Prosa bonita nunca compensa acontecimento impossível. Um capítulo incompleto deve permanecer rascunho, recuperável e diagnosticável.

## 2. Ordem de trabalho e autonomia

1. Localize a raiz por package.json e engine/src/obra.js. Se só houver ZIP, valide caminhos e extraia numa pasta de trabalho separada. Leia CLAUDE.md, instruções aplicáveis, estado do Git e arquivos locais modificados. Preserve alterações do usuário, histórias e salvos. Não publique, faça push, apague histórico, use serviços pagos nem transmita manuscritos por conta própria.
2. Leia docs/desenvolvimento/PROGRESSO.md, ESPECIFICACAO_MESTRA.md, GRAFO_TAREFAS.json, REQUISITOS.json, MATRIZ_RASTREABILIDADE.json, TESTES_E_EVIDENCIAS.md, BLOQUEIOS.md e limitações existentes. Confronte com fontes, manifests, scripts, dados e testes. Verifique caminhos renomeados. Inclua docs/ESPECIFICACAO_MOTOR_NARRATIVO_V4.md e relatórios legados como histórico. Rode os scripts listar-tarefas-prontas.mjs e validar-grafo.mjs em tools/desenvolvimento antes de modificar o grafo. Registre falhas prévias.
3. O grafo embutido é suficiente para trabalhar. Se receber Grafo-Claude-Motor.json, valide correspondência de IDs, dependências e critérios com as tabelas. Se não receber, reconstrua pelas tabelas. A auditoria embutida é a linha de base histórica. O kit anterior é opcional. Na ausência dele, recrie os ensaios especificados aqui. Não trate ausência de artefato antigo como motivo para aguardar.
4. Preserve o grafo legado. No grafo combinado use namespace próprio, por exemplo MN-A01, mantendo o ID curto como referência. Crie um importador idempotente ou extensão compatível com tools/desenvolvimento/definicao-grafo.mjs, decomposicao.mjs e construir-grafo.mjs. Não edite apenas artefatos gerados. Preserve evidências históricas, faça vínculos muitos-para-muitos com requisitos legados, identifique sobreposições e reabra lacunas com justificativa. Se uma capacidade já estiver implantada, comprove integração e reutilize-a.
5. Faça A01 primeiro. Assim que houver linha de base, priorize B01 e B02, em seguida B03 e as dependências de persistência. Não espere completar a reconciliação documental para corrigir risco de perda. Use os IDs para organizar trabalho incremental. Para cada tarefa pronta, reproduza o defeito ou escreva o teste de comportamento, implemente a menor alteração completa, rode os testes focados, depois regressão pertinente e comparação A/B, registre evidência e avance. Não aguarde confirmação entre tarefas rotineiras.
6. Resolva bloqueios técnicos dentro dos recursos disponíveis. Se Vitest faltar, inspecione lockfile e versões, tente restauração reproduzível em ambiente autorizado, preserve o lockfile válido. Enquanto a suíte estiver indisponível, use node:test e scripts locais com assert estrito. Registre o bloqueio e continue tarefas independentes. Falha de instalação não equivale a aprovação. Não desative validações nem reduza carga para declarar uma meta atingida.
7. Cada execução lê o progresso persistido, verifica se a base mudou, revalida evidências afetadas e retoma a próxima tarefa liberada. Mantenha status e registro de execução no repositório, sem depender da memória da conversa. Trabalhe até concluir o escopo autorizado ou atingir limitação real. Ao se aproximar do fim de contexto ou tempo, salve progresso válido, último comando, saída, pendências, dependências, próximo comando reproduzível e testes longos efetivamente ativos. Não alegue que continuará sem processo ou sessão em execução.
8. Atualize o grafo de trabalho com estados pendente, pronta, em implementação, em validação, concluída, bloqueada ou decisão experimental documentada, mapeando ao vocabulário permitido no repositório. Use atualizar-tarefa.mjs e regenere relatórios, visualização e indicadores pelos scripts existentes. Valide dependências ausentes, ciclos, testes citados, evidências e cobertura. Uma subtarefa não conclui automaticamente a entrega funcional da fase. Diferencie progresso de código de comprovação em escala.
9. Organize mudanças por unidade reversível e apresente diffs. Evite refatorações gigantes antes de congelar a linha de base. Não introduza estado global mutável entre obras. Preserve as rotas públicas, modo de compatibilidade do piloto e migração dos salvos. Nunca resete o repositório para a versão auditada se houver trabalho posterior.

## 3. O que é obrigatório e o que pode esperar

- P0 — integridade, arquitetura executável, CPU offline, testes mínimos, contrato de dados, memória, cânone, retomada e prova vertical J02. Em primeiro lugar perda de dados e falso sucesso. Uma tarefa P0 pode ser feita assim que seus próprios pré-requisitos passarem.
- P1 — autoria avançada, personagens, simulação, linguagem, emoção, direção, edição e provas de entrega. Obrigatório para o produto completo. Separar aprovação dos perfis principais J06/J07/J08 de homologação extrema R04. Não esperar a prova de 500 milhões de palavras para disponibilizar os perfis menores que já passaram.
- P2 — melhoria posterior e avaliação de alternativas. Execute a análise, protótipos relevantes e documentação. Só incorpore técnicas que agreguem capacidade ou ganho mensurável. Não torne todas as alternativas dependências obrigatórias da aplicação. S03 é o fechamento administrativo após as provas.
- Fora do caminho crítico — chatbot geral, treinamento neural, tradução universal, etimologia exaustiva, voz, vídeo, análise irrestrita de documentos e aprendizagem automática de texto importado como verdade. Não gastar o orçamento principal nisso.
- Ordem entre opções de mesma prioridade — risco de perda, desbloqueio de outras tarefas, ganho mensurável em coerência e, depois, custo. Ondas são uma ordenação válida das dependências. Não são sprints obrigatórios. Avance em toda tarefa liberada mesmo se outra da mesma onda estiver bloqueada.

## 4. Plataforma local e orçamento

Alvo do usuário — Ubuntu, i5-8250U, 4 núcleos e 8 threads, 12 GiB RAM, UHD 620 integrada e SSD NVMe. Manter JavaScript/Node com módulos ES. Use tipos JSDoc e validação de fronteira antes de considerar migração ampla. Preserve a interface web local. Centralize opções e capacidades antes de escolher Node, UI, Worker ou caminho com modelo estatístico. SQLite é o backend desktop preferencial. Adaptadores IndexedDB/OPFS e arquivos devem anunciar limitações reais, inclusive durabilidade e recuperação. Não alegar suporte à retomada onde ela falha.

Alvos iniciais de engenharia — 0 MB de VRAM dedicada exigida, 500 MB a 2 GB de RAM em uso normal como referência e teto operacional desejado de 4 GB para o conjunto do motor. Menor consumo é desejável. Meça RSS, heap, buffers externos, subprocessos, recursos compartilhados e pico. Limitar old-space do V8 não limita a RAM total. Comece com um gerador de obra por vez, concorrência pequena configurável e filas limitadas. Isole processamento pesado em Worker e mantenha o escritor único por ramo. Paralelize somente atividades independentes com ordenação de resultados determinística. Monitore cancelamento e pausa entre unidades seguras.

Dado histórico adicional — em uma máquina de teste, não no notebook do usuário, Node com --max-old-space-size=512, piloto, semente cpu-01, 5 capítulos, alvo 5000 e anotar=true produziu 26.154 palavras, 154.018 bytes de texto, 803.240 bytes de JSONL anotado, pico RSS 180.196 KiB e 11,54 s. Reproduza e não transforme o tempo em promessa. Para 100 mil × 5 mil, amostra sugere ~2,94 GB de texto e ~15,36 GB de anotações que também contêm texto. Se guardar ambos, contabilize duplicação. Reserva inicial hipotética de 30–100 GB inclui outras estruturas, não é garantia nem mínimo. Para 100, 1.000, 10.000, 50.000 e 100.000 compute projeções próprias por perfil. Inclua índices, transações, arquivos temporários, RAM, snapshots, edição, ramos e backups. Não multiplicar snapshots integrais por capítulo. Antes de ensaios longos, medir espaço livre e custo por janela. Implementar pausa com margem de disco configurável antes de esgotar armazenamento. Não iniciar carga destrutiva ou inviável. Gerar runner, executar até limite seguro, persistir cursor e declarar o restante pendente.

## 5. Contratos de domínio e responsabilidade

Adote um executor único com adaptadores de planejamento. A entrada do piloto deve ser um pacote compatível. O gerador genérico deve receber as mesmas capacidades de validação, causalidade, memória, agenda, observabilidade, edição e recuperação. Substituir referências concretas do núcleo por IDs de papéis no pacote. Mapear regras antigas antes de desativá-las. Preservar API síncrona onde possível e acrescentar uma API assíncrona de execução durável quando a confirmação exigir await. O consumidor precisa distinguir rascunho, emitido, confirmado e arquivado.

Defina schemas versionados, validadores em tempo de execução e testes de ida e volta para pelo menos estes contratos. Os nomes são conceituais e devem ser mapeados aos tipos existentes.

| Contrato | Campos e invariantes mínimos |
|---|---|
| Obra e ramo | obraId, ramoId, pai, revisão inicial, divergência, universo e versão, conjunto de regras, semente, perfis, versão do motor e opção de compatibilidade |
| Entidade | ID estável, tipo, aliases, existência, relações temporais, local, identidade pública e vínculo com alma/corpo quando aplicável |
| Fato | sujeito, predicado, valor ou objeto, polaridade, modalidade, universo, validade de/até, fonte, evidência, certeza e visibilidade |
| Evento | ID, sequência, tempo do mundo, posição do relato, participantes e papéis, estado anterior, intenção, gatilho, causas, pré-condições, ação, alternativas, custo, resultado, efeitos imediatos e futuros, testemunhas, ramo, revisão e referências textuais |
| Crença | dono, proposição, fonte, canal, adquirido em, confiança, contradita em, validade percebida e motivo de revisão |
| Obrigação | abertura, credor, devedor, condições, janela, disparador, prioridade, situação, evidência de resolução e política de adiamento |
| Relação | direção, dimensões, limites, confiança, afeto, medo, dependência, respeito, culpa, dívida e evolução por evento |
| Plano | nível, objetivo, agente, dependências, condições de êxito e abandono, caminhos alternativos, ameaças, custos e horizonte |
| Cena | local, intervalo, foco, presentes, intenção, conflito, informações permitidas e proibidas, mudanças esperadas e realizadas, função, orçamento e elipses autorizadas |
| Capítulo | número, volume, revisão, cenas, eventos, âncoras, texto, palavras antes e depois, indicadores, pendências e falhas |
| Checkpoint | ID e versão, manifesto de entradas, sequência, cursores, estado de RNG por subsistema, hashes de conteúdo, referências de páginas e revisão durável |
| Edição | versão-base, cena, IDs de origem, texto proposto, mudanças factuais sugeridas, validação e decisão editorial |

Use tempo de validade no mundo separado da sequência em que a informação ficou registrada e da ordem de revelação ao leitor. Um flashback não volta o relógio global. Defina política para calendários distintos, simultaneidade, fuso fictício, idade física, intervalos e empates. Diferencie ausência de prova de negação. Use possível, obrigatório, proibido, tentado, realizado, frustrado, imaginado, dito e percebido conforme o domínio. Um fato pode ser verdadeiro, desconhecido por quase todos e negado num diálogo.

O diário confirmado deve reconstruir as projeções de estado material. Preserve versões imutáveis e compensações ou ramos em mudanças retroativas. Distinguir grafos causais de eventos temporalmente ordenados de relações sociais, que podem conter ciclos. Permitir causas conjuntas, habilitadoras, inibidoras e motivacionais. Não confundir correlação ou proximidade textual com causalidade confirmada. Na ausência de evidência, exibir origem incerta ou fato inicial com procedência.

## 6. Algoritmo de execução por cena e capítulo

1. Ler revisão confirmada, verificar fingerprint do pacote, opções, regras, RNG e cursor. Separar semente de decisões da semente de prosa e de ensaios. Uma mudança apenas estilística deve manter a sequência de acontecimentos materiais.
2. Avançar relógios e agenda devidos em ordem determinística. Obter regras, fatos obrigatórios, promessas, preparações, condições de saúde, itinerários, custos e conhecimento acessível antes de buscar lembranças por relevância.
3. Gerar objetivos e planos plausíveis do ponto de vista do personagem. O diretor pode propor pressão, oportunidade ou conflito, sem atribuir ao agente informações do autor. Rejeitar ação impossível antes de pontuar. Tratar a inação, espera, negociação, adiamento, recusa e fracasso como opções válidas.
4. Avaliar alternativas em cópias isoladas ou deltas reversíveis. Limitar horizonte, largura e expansões. Separar orçamento lógico determinístico do limite de tempo operacional. Um timeout suspende e registra cursor ou aplica uma política de contingência declarada. Não permitir que diferença de velocidade escolha arbitrariamente outro cânone.
5. Montar contrato da cena. Aplicar eventos em estado provisório. Validar precondições e efeitos de sucesso, falha parcial e fracasso. Atualizar provisoriamente testemunhas, crenças, reações, relações, agendas, conhecimento do leitor e memória. Registrar sorteios e alternativas. Aplicar ações persistentes apenas por operadores.
6. Selecionar proposições narráveis, ordenar foco e discurso, realizar texto, conferir referente, localização, tempo, número, negação, posse, modalidade e segredo. Vincular a frase a evento, estado, descrição, pensamento, fala, gesto ou elipse. Uma descrição não cria posse por acidente. Uma cena fora de quadro pode mudar o mundo sem informar o leitor.
7. Revisar e revalidar. Se uma edição muda o sentido, refazer eventos ou rejeitar a edição. Em qualquer falha, exceção ou esgotamento de tentativas, desfazer toda a transação relevante incluindo RNG, agenda, compromissos e memória do leitor. Evitar loop determinístico idêntico com alternativas numeradas fora do estado confirmado. Replanejar localmente antes de refazer o capítulo.
8. Recontar palavras do corpo final, controlar repetição e coerência. Selar somente capítulo válido. Gravar duravelmente em lote com verificação, publicar o ponteiro final, liberar memória só após confirmação e emitir métricas. Uma pausa não pode duplicar efeitos.

## 7. Memória, persistência e consultas

Mapeie vinte visões lógicas que podem compartilhar armazenamento. Universal, canônica, autoral, global, histórica, episódica, semântica, procedural, emocional, relacional, espacial, temporal, epistêmica, motivacional, causal, narrativa, do leitor, contrafactual, editorial e de continuidade. Distribua em quatro níveis físicos. Trabalho da cena, estado ativo, histórico indexado em disco e base permanente versionada. Não guardar vinte cópias. O ciclo de vida da lembrança do agente é independente da preservação física do fato.

Projete entidades/tabelas para obras, ramos, revisões, entidades, eventos, participantes, vínculos causais, fatos temporais, crenças, relações, obrigações, agenda, planos, âncoras de prosa, capítulos, snapshots, edições e migrações. Defina chaves e índices compostos por obra, ramo, sequência, sujeito, predicado, tempo, prazo, ação, causa e testemunha. Explique os planos de consulta e meça p50/p95. Escolha limites ajustáveis de cache e paginação. Não percorrer todos os capítulos a cada cena. Consultas exatas para invariantes, recuperação híbrida para associações opcionais. Nunca deixar ranking, esquecimento, resumo ou limite top-K excluir um requisito crítico. Filtrar acesso antes da apresentação.

Use transações do banco, checagem de versão, confirmação idempotente, bloqueio de escritores concorrentes e restauração em outro processo. Para arquivos externos, gerar conteúdo temporário versionado, verificar, sincronizar quando suportado e apontar manifesto para o conjunto íntegro. Testar queda antes, durante e depois da publicação, página ausente, checksum incorreto, fila lenta, permissão negada, cota cheia, migração interrompida, sincronização parcial e retomada repetida. Recuperar último commit íntegro e listar dados órfãos sem excluir salvos do usuário. Snapshot não substitui backup. Testar restauração sem cache e sem o processo anterior.

Implementar consultas por UI e CLI com resultados estruturados e explicações em português. Exemplos de intenção — por que X traiu Y, quem sabia no capítulo 121, como soube, quem ainda desconhece, qual estado de um item no instante T, qual promessa está vencida, o que depende de um evento e quais cenas precisam de revisão se ele mudar. Para cada resposta, mostrar IDs, fontes e grau de evidência. Uma hipótese contrafactual não é prova histórica. Oferecer modo autor e modo de personagem com acesso diferente.

## 8. Universo, transmigração, políticas e edição

Forneça exemplos completos utilizáveis, JSON Schema com versão e conversão do formato atual. Preserve manifesto, personagens, lugares, poderes, facções, cronologia, regras, eventos canônicos, entidades, vocabulário, ações, critérios, fontes, perfis e atributos. Modele os eixos energia, magia, física, biologia, tecnologia, cosmologia, dimensões e cronologia. Permita mundo sem poderes e autoria sem obra-base. Separe fatos documentados, interpretação, desconhecido, premissa, preferência, restrição, alteração explícita e evento realizado. Rejeite dados executáveis, ciclos proibidos, IDs inexistentes, custo impossível, origem ambígua e incompatibilidades. Não execute instruções contidas nos dados. Importe primeiro em área temporária e apresente diferenças antes de substituir uma obra.

Entregue também uma instrução para a ferramenta externa produzir universo.json, premissa.json, alteracoes.json e perfis.json compatíveis com os schemas implementados. Exija referência por fato canônico, edição e ponto de corte. Não completar lacunas como certeza. Construa exemplos de ficção original, adaptação de piloto, transmigração com memória da obra e viagem entre dois mundos. Use material próprio ou fornecido. Para teste independente do kit anterior use o pacote Mares de Vidro de tests/integracao/sem-piloto.test.js e o caso Lara adiante.

Separe alma, mente, corpo, continuidade pessoal, identidade social, segredo, idade física, vida anterior, capacidades herdadas, conhecimentos transferidos, lembranças vividas, previsão e compatibilidade. Transferência de poder, item, riqueza, autoridade, treino motor ou vínculo social exige regra explícita. Exemplo de teste — protagonista reencarnado aos cinco anos conhece eventos futuros, mas possui limitações do corpo, técnica com custo ocular acumulativo e risco declarado. Intervir muda a validade da previsão, sem apagar a memória do texto de origem. Definir o que acontece com o ocupante anterior, retorno, duplicidade, diferenças de relógio e perda de recurso entre mundos.

A política editorial da obra é independente da moral dos personagens. Permitir antagonistas como protagonistas, decisões egoístas, conflitos políticos, religiosos e psicológicos, terror, violência, linguagem vulgar e relacionamentos entre adultos conforme o perfil local. Controlar intensidade, tratamento, elipses e limites de conteúdo por projeto. Não programar castigo automático nem onisciência moral. Consequências seguem leis, reputação, testemunhas, interesses e decisões plausíveis. Aplicar limites de idade e consentimento a situações íntimas adultas. Idade de vida anterior não transforma corpo menor em adulto. Integrações externas são opcionais e respeitam os limites do fornecedor.

Fornecer exportação de superfície por capítulo, cena e versão, além de backup integral separado. Incluir somente conhecimento e anotações autorizados. ID estável independente do índice da frase. Suportar fusão e divisão de frases com relações de origem. Preservar original, revisão e vínculo auditável. Retorno de texto livre passa por comparação e triagem. Não declarar equivalência perfeita de prosa irrestrita. Alteração factual exige aprovação do autor, ramo novo e prévia de dependências. Novo capítulo lê estado aprovado, nunca um fato deduzido silenciosamente de uma paráfrase.

## 9. Inteligência procedural, economia de CPU e dramaturgia

Formalize personagens por identidade, personalidade, temperamento, valores, necessidades, desejos, objetivos, intenções, crenças, conhecimento, memórias, traumas, medos, preferências, limitações, habilidades, recursos, relacionamentos, reputação observada, segredos, estratégias, expectativas, conflitos internos, autocontrole e experiência. Torne parâmetros editáveis e sujeitos a validação. Deliberação registra alternativas, valores na época, razões de recusa, ponto de vista, gatilho e custo. Teste ambição alta, lealdade média, ressentimento elevado e oportunidade de poder. Compare trair, manipular, recusar, negociar e adiar. Não fixe a escolha no teste sem premissas suficientes. Variar somente testemunhas, risco ou afeto deve gerar alteração explicável quando relevante.

Crie seis níveis configuráveis. LOD0 participantes da cena, LOD1 protagonistas do arco, LOD2 secundários ativos, LOD3 distantes resumidos, LOD4 inativos por evento e LOD5 históricos persistidos. Cenário de estresse ilustrativo para 20 mil personagens — 10, 40, 150, 800, 4.000 e 15.000 respectivamente. Não transformar cotas em lei fixa. Lembre compromissos, viagens, lesões, envelhecimento, mortes, disponibilidade, consequências e agenda em todos os níveis. Respeitar causalidade quando uma pessoa distante volta à história.

Distinguir emoção imediata, emoção de curta duração, humor, estado psicológico longo e transformação de traço. Usar avaliação do acontecimento por valor, expectativa, responsabilidade, controle, importância, enfrentamento e tempo. Testar traição no capítulo 100, reativação no 2.000, reconciliação por evidências e emoção disfarçada. Controlar tensão, suspense, curiosidade, surpresa, incerteza, esperança, medo, urgência, perda, intensidade, progressão de habilidade, vínculo e psicologia, novidade, complexidade, ritmo, recuperação, pistas, perguntas, preparação, pagamento e satisfação de expectativas. Não confundir agitação com interesse. Especificar fórmula, janela, medições, limites e uso de cada sinal. Indicador que apenas aparece num relatório não prova influência.

Implemente funções, não uma coleção obrigatória de algoritmos redundantes. Faça uma matriz manter, integrar, substituir, avaliar ou adiar para sistemas especialistas e de produção, máquinas de estados, árvores de comportamento, Utility AI, BDI, GOAP, HTN, IPOCL, grafos de conhecimento, redes semânticas, regras temporais e epistêmicas, lógica difusa, redes bayesianas, raciocínio baseado em casos, satisfação de restrições, inferência causal, dedução, indução, abdução, analogia, simulação multiagente, busca em feixe, Monte Carlo, algoritmos genéticos, gramáticas formais e probabilísticas, geração por regras, diário de eventos, índices invertidos e BM25. Preserve determinismo, use limites de expansão e explique custo em CPU. Teste efeitos em cenários de facções, escassez, relações, política e conflito de metas. Não exigir busca exaustiva nem simular pensamentos de todo o elenco por frase.

## 10. Linguagem e validação discriminativa

A matriz da auditoria abaixo é normativa para o escopo escrito. Preserve as diferenças entre conceito, entidade e ocorrência. Relacione palavras por sinonímia contextual, oposição, classe, instância, parte, função, posse, local, sequência, condição e causa. Use associações para propor opções, restrições para validá-las e regras para inferir apenas o permitido. Evite transitividade indevida. Trate nomes próprios, concordância, valência, regência, modo, contração, tempos, grafia, pontuação, normalização, colocações, registro, elipse, voz, conectivos, metáforas, ironia e focalização como instrumentos da realização. Não tente entender qualquer romance arbitrário para reconstruir o banco. A autoria estruturada permite saber o que a frase deveria significar antes de gerá-la.

Teste de pares mínimos obrigatório. Com Pedro e João, distinguir “matou” (morte), “tentou matar” (tentativa sem resultado comprovado), “não matou” (negação da autoria ou ação, sem deduzir que João vive), “queria matar” (desejo), “acreditava ter matado” (crença), “fingiu ter matado” (encenação), “sonhou que matou” (sonho), “mataria se pudesse” (condição), “Maria afirmou que Pedro matou” (relato) e “quase matou” (sem morte consumada por esse episódio). Acrescentar “morri de vergonha”, ferimento esquerdo trocado por direito, dois referentes masculinos plausíveis e pergunta que exige informação privada. Para linguagem controlada, teste estado → proposição → frase → verificação. Para prosa livre, classifique incerteza e não atualize automaticamente o estado.

Use a cadeia adicional — capítulo 5 humilhação, 18 ressentimento, 97 objetivo de superar rival, 350 busca de poder, 870 aliança, 1.840 traição, 2.400 ruptura, 3.100 ascensão e 4.800 revelação. Consultar a origem a partir de cada consequência com arquivo frio, segredo parcial e ramo em que a traição é evitada. Testar também personagem vivo dado como morto, aliado incerto, antagonista informado, versão oficial de morte, leitor informado e cânone original diferente. Uma divergência intencional entre perspectivas não é contradição.

## 11. Critérios de aprovação e entregas da implementação

Entregas independentes — J02 prova da estrutura, J03 piloto editorial, J04 cem capítulos, J06 mil × cinco mil, J07 mil × dez mil, J08 dez mil × cinco mil, R02 cem mil passos simulados, R04 cem mil capítulos integrais de cinco mil. Para J02 use ao menos 12 capítulos por cenário com alvo de 5 mil, incluindo os dois pilotos e dois mundos livres. Registre insuficiência de piso como falha editorial até Q06. Para J03 e seguintes o piso é obrigatório por capítulo. J03 mede pelo menos três sementes por cenário em 30 capítulos integrais. Não substituir execuções maiores por amostras. Para cada marco separar custo de gerar, revisar, persistir, consultar, recuperar e exportar. Publicar distribuições, piores casos, taxa de bloqueio, tentativas e divergência em relação à versão-base. Limite de tempo ou orçamento gera homologação pendente, sem travar correções independentes. Leituras cegas dependem de pessoas reais. Prepare material, protocolo e formulário, não simule avaliadores humanos.

Critérios rígidos — nenhuma perda silenciosa, nenhuma duplicação de efeito, restauração em processo limpo, equivalência do estado e texto esperado pela versão, isolamento de obras e ramos, nenhum capítulo publicado abaixo do piso, nenhuma violação conhecida de invariantes, nenhuma falsa confirmação nos gabaritos. Cenas, volumes e obra inteira devem fechar obrigações ou justificar transferência. Rejeitar tudo não constitui êxito. Fixe a regra de contagem do corpo, incluindo tratamento de hifens, numerais, cabeçalhos e diálogos, e teste com contador independente. Compare pilotos em modo compatível por hashes históricos e modo novo por invariantes e evidências. Não atualizar resultados dourados para esconder regressão.

Entregar código integrado, migrações, fixtures, CLI, interface, scripts de benchmark e retomada, instalação offline documentada, schemas, exemplos JSON, prompts de autoria e pós-edição, relatório de recursos, matriz de cobertura, inventário de riscos, grafo vivo e instruções de backup. Para cada tarefa inclua ID, revisão do código, arquivos afetados, comando, teste nomeado, semente, entradas, esperado, observado, evidência durável, custo e próximo passo. Separe claramente implementado, integrado, validado em teste, homologado no perfil, bloqueado e não executado. Testes sintéticos e notas próprias nunca substituem leitura humana.

A seguir, use a auditoria como documento histórico incorporado. Referências ao “kit” descrevem artefatos anteriores opcionais. A reconstrução mínima está definida neste prompt. Reproduza antes de concluir que um problema continua presente. Se houver divergência, registre os dois resultados. As tabelas finais de tarefas substituem a ordem de execução anterior.


# Auditoria do Motor Narrativo 5.46.0
**24 de dezembro de 2026 · Geração local em português escrito · Fanfic e ficção original**

## Decisão de arquitetura

Preservar o núcleo de eventos e as ferramentas de autoria. Transformar o motor em um simulador de personagens que planeja cenas e produz um rascunho auditável. A unidade de confiança é uma mudança verificável na história. O texto é uma das maneiras de contar essa mudança. Um capítulo de 5.000 palavras pode ter poucas mudanças importantes e muitas reações significativas. Exigir uma mudança física por frase favoreceria gestos vazios.

O produto mínimo útil é uma história inédita de 12 capítulos que sai de um pacote externo, atravessa uma interrupção real, diverge de um marco, lembra uma obrigação, mantém um segredo e aceita revisão sem mudar o mundo. O marco J02 do grafo testa a estrutura. J03 acrescenta volume de texto, edição e direção dramática. Ampliar só depois dessas provas.

## Evidência e limites

O ZIP contém 421 arquivos regulares, incluindo 161 módulos JS em engine/src, 109 arquivos de teste e 56 JSON. Inventariei os módulos e suas importações estáticas, li os caminhos críticos e confrontei a documentação com execuções diretas em Node 24.24.0. Os JSON passaram por leitura sintática. Não é certificação linha a linha de todos os arquivos, nem revisão humana integral dos capítulos. O ZIP não forneceu Vitest executável e npm test parou com “vitest: not found”. Não houve execução da suíte integral, build de distribuição, ensaio do navegador, avaliação cega ou obra completa de mil capítulos. Os ensaios do kit usam diretamente o código-fonte ES modules. Nenhuma alteração foi aplicada ao programa entregue.

### Geração real medida

Semente auditoria-546, capítulo completo no gerador, sem modo leve. O universo genérico é Mares de Vidro, extraído de tests/integracao/sem-piloto.test.js. Nas duas execuções dele só mudei o alvo. No piloto a quantidade planejada também difere entre os dois alvos. Não usar essa comparação para estimar efeito causal do tamanho.

| Universo | Piso pedido | Capítulos | Mínimo | Média | Máximo | Atingiram piso | Frases já vistas | Checkpoint em MB |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| jujutsu | 5000 | 24 | 4896 | 5122 | 5318 | 18 | 6,7% | 7,77 |
| ilhas-de-sal | 5000 | 12 | 4863 | 5207 | 5437 | 11 | 2,3% | 4,16 |
| jujutsu | 10000 | 6 | 7329 | 7682 | 8115 | 0 | 2,2% | 3,19 |
| ilhas-de-sal | 10000 | 6 | 7438 | 7715 | 7998 | 0 | 1,8% | 3,18 |
| Mares de Vidro | 5000 | 12 | 1049 | 1098 | 1210 | 0 | 86,9% | — |
| Mares de Vidro | 10000 | 12 | 1049 | 1098 | 1210 | 0 | 86,9% | — |

Corpo medido sem título, contando blocos separados por espaço que contêm letra ou número. O piloto usa sequências alfanuméricas, o genérico conta blocos incluindo título. A coluna de repetição mede ocorrências de registros de frase com texto idêntico após aparar extremidades, já vistos em algum capítulo anterior da mesma execução, divididas pelos registros não vazios do capítulo 2 em diante. Não mede paráfrase, clichê, mérito ou coerência. O denominador cresce com o histórico. Em Mares de Vidro foram 125 de 131 no capítulo 12. Os 12 hashes e as medidas coincidiram entre os dois alvos. O pacote de teste é pequeno, com quatro personagens, três locais e dois objetos. A taxa não deve ser projetada sobre todos os universos.

Nos pilotos o checkpoint foi serializado em JSON dois capítulos antes do fim e os dois hashes seguintes foram comparados aos da execução contínua. Houve igualdade nos oito capítulos retomados dos quatro ensaios. Os tamanhos são fotografias dessas execuções com retenção padrão, sem extrapolação linear. Os hashes são os do próprio motor, úteis para regressão. Não provam igualdade de todos os índices internos.

### O que o projeto já mediu

- docs/desenvolvimento/CEM_MIL.json e tools/cem-mil.mjs distinguem 100 mil passos de simulação de agentes e núcleo de 2 mil capítulos com texto. Em escala-semantica.js a medição de estado serializa AG.exportar(), com três personagens padrão. Não mede a saga completa, o arquivo de prosa nem todas as projeções.
- A execução de 2 mil usa palavras=400, limitado pelo piso interno de 1.000, modo leve, histórico 6 e callback vazio de arquivamento. As seis amostras têm 1.142, 1.241, 1.084, 1.123, 1.116 e 1.179 palavras do motor. tests/longa-duracao/cem-mil.test.js verifica o arquivo histórico e reproduz até o capítulo 10. É evidência de operação em outra carga.
- O grafo interno registra 406/417 entradas concluídas, incluindo tarefas-pai. Restam P15-A e P17-A/B/C/D, com seis subtarefas. A contagem de 198/206 requisitos no progresso descreve o acompanhamento do projeto. Não é uma probabilidade de coerência. A03 e A04 devem reconciliar essa base, incluindo referências de testes. Corrigir o cabeçalho antigo de PROGRESSO.md e as páginas que ainda se apresentam como v2.6/v4.
- A varredura de importações relativas .js alcançou 81 módulos a partir de obra.js, incluindo o próprio arquivo e ambos os ramos, e 12 a partir de enredo-generico.js. A diferença inclui ferramentas de análise, testes e APIs legítimas. Importação não comprova execução. Injeção por opção, site ou chamador externo pode ativar módulos fora desse conjunto. Ver modulos.json.

## Falhas reproduzidas e decisões

### 1. O caminho para universos livres é o mais limitado

Em engine/src/obra.js, linhas 337–341, o retorno antecipado do genérico acontece antes de grande parte da inicialização. Ele recusa checkpointACada e retomar. Os dois manifestos incluídos, Jujutsu e Ilhas de Sal, selecionam piloto. pacotes.js documenta os sete papéis e a adaptação de termos. Na amostra, os dois capítulos 11 se chamaram “Rastros” e começaram com deslocamento ao imóvel da família e dúvida sobre um testemunho. É uma adaptação de estrutura. A troca de nomes, poderes e lugares não demonstra uma trama original independente.

Em enredo-generico.js, linhas 40 e 54–66, o orçamento vira no máximo 40 cenas por capítulo. Acima de cerca de 1.800 palavras pedidas, o cálculo já satura. Local sorteado, rotação de foco e inventário finito de pistas reduzem variedade. Ele retorna sua própria forma de obra. Em lotes.js, a parada depende de controle e checkpoint. Recusar combinações incompatíveis logo na entrada enquanto D08 não for concluída.

**Correção** — conservar o planejador piloto como adaptador de compatibilidade. Todo planejador deve entregar os mesmos contratos ao executor. Inverter dependências para o motor solicitar papéis e operadores do pacote. Migrar referências concretas como G, A2, técnicas, finais e títulos para dados do piloto. Testar um romance sem combate, uma investigação sem magia e um universo com dois protagonistas. Um cenário sem poderes não deve receber uma cena de portal por falta de alternativa.

### 2. Uma cena da classe certa pode confirmar o acontecimento errado

multiverso.js, avaliarCanone, procura ev.cena no plano do capítulo. No teste, Ana deveria salvar Rui. O plano tinha luta e o texto relatava que Rui morreu. Resultado observado “aconteceu”, fidelidade 1. O teste é sintético e isola a função. O indicador atual mede presença de tipo de cena. Renomeá-lo e manter como sinal de planejamento.

canone.js já oferece validarCanone e alterarCanone. Usar suas dependências na importação e execução. O marco precisa de identificador, participantes, pré-condições, resultado esperado, janela temporal, flexibilidade e evidência por evento confirmado. Contar separadamente realizado, antecipado, adiado, impossível, substituído pelo autor, sem prova e futuro. Uma divergência autorizada é um resultado narrativo válido. Não tentar aproximar a fanfic do original ressuscitando um personagem.

### 3. O armazenamento pode aparentar sucesso depois de falhar

- Com capitulosEmMemoria=1, três capítulos e sem destino, escreverObra devolveu os dois primeiros textos vazios e arquivados. obra.js linha 1956 limpa dados mesmo com arquivar ausente e gravarArm inoperante. Um consumidor que copiou o texto no yield pode tê-lo preservado. O problema é a ausência de garantia na API.
- Em falha.mjs, lote de dois capítulos de quatro, janela 1, a escrita de capitulos/000000001 lançou erro intencional. gerarLote ainda devolveu ate=2 e salvo.capitulosGerados=2. obra.js linha 675 captura a falha e acumula contadores, lotes.js espera persistido sem exigir comprovante por item. Isso não prova perda permanente nesse teste curto, pois recentes pode conter cópia. Prova que o avanço do lote não certifica durabilidade.
- Na API direta de retomada, a mesma configuração reproduziu o capítulo 3. Outra semente e outra meta passaram e mudaram o texto. Trocar universo falhou com “pino ausente”. Alterar o total planejado foi recusado. Ver obra.js linhas 835 e 869–872. Distinguir retomar, bifurcar, migrar e estender um volume. Não remover a verificação de tamanho sem desacoplar o plano global.
- Em site/index.template.html linhas 1300–1316, acima de 300 capítulos o site ativa leve e histórico 20. A opção de modelo pode retornar antes de aplicar pacote externo, cânone e demais opções. Centralizar montagem das opções antes das bifurcações. Constatação por leitura. Testar no navegador real.

**Protocolo sugerido** — escrever versão temporária por obra, ramo, lote e revisão. Persistir corpo, manifesto, eventos, índices, posições do arquivo frio e estados dos geradores aleatórios. Verificar contagens e integridade. Publicar um único ponteiro para a revisão completa. Só então liberar memória. Em caso de falha, restaurar a última revisão publicada e repetir com os mesmos IDs. Suportar reconstrução dos índices pelo diário. Ao usar múltiplos armazenamentos, não pressupor transação distribuída. Testar queda entre cada escrita e recuperação em outro processo.

### 4. A confirmação precisa abranger o capítulo editado

Há transações de candidatos e separação de sorteios. Preservar. obra.js confirma alterações durante a geração, por exemplo na linha 1192, e revisa o capítulo nas linhas 1872–1876. confirmacao.js oferece revisarEConfirmar, mas a função não é chamada diretamente pelo gerador. Ela emite o rascunho uma vez antes de revisar o texto. Se a revisão altera o evento, descartar e recompilar o conjunto de efeitos. Garantir reversão também em exceções. O risco é arquitetural, sem afirmar que toda revisão já produza incoerência.

Estabelecer um diário canônico de eventos e projeções descartáveis. Cada efeito relevante registra causa, agente, objeto, localização, instante, ramo, testemunhas, origem e revisão. Relações, compromissos e conhecimento entram na mesma fronteira de confirmação. Não permitir que o sorteio de um gesto mude posse, saúde ou localização sem ação escolhida. Registrar separadamente o que ocorreu fora de cena, o que foi contado e o que cada pessoa entendeu.

### 5. Extensão e interesse são problemas distintos

obra.js linhas 377, 1497–1523, 1654 e 1837–1853 distribui alvos, limita tentativas e reserva preenchimento antigo para opção experimental. A revisão ainda pode encurtar o corpo. Não reativar preenchimento antigo como solução. O piso deve ser conferido após revisão e edição. Definir piso, margem e orçamento de tentativas por entrega. Se faltar substância, devolver capítulo incompleto com motivo e replanejar a partir da última cena válida.

No capítulo 1 de Jujutsu, o despertar é seguido por um balde, pétala, serva, folha e bancos. O capítulo 24 retoma detalhes de ambiente antes do conflito do primo. Esses elementos poderiam caracterizar o mundo, mas muitos gestos próximos competem com a pergunta central. Um exemplo gramatical efetivo foi “Talvez o Infinito ainda falha”. A correção local seria “Talvez o Infinito ainda falhe”. Corrigir isso não resolve a ausência de consequência dramática.

Para 5.000 palavras, testar seis cenas com orçamento ilustrativo de 650, 850, 1.050, 900, 950 e 750 palavras, total 5.150 antes da revisão. Descoberta, resistência, escolha, consequência, reação e nova pergunta. Para 10.000, desenvolver dois movimentos ligados pela consequência do primeiro. A soma dos blocos é uma previsão. Recontar sempre. Uma cena tranquila vale se muda expectativa, vínculo, entendimento ou decisão. Quando nenhuma escolha interessante for possível, pedir mais material de enredo em vez de fabricar gestos.

## O que aproveitar e como integrar

| Subsistema | Base presente em engine/src | Decisão e prova exigida |
|---|---|---|
| Execução | obra, nucleo, mundo, acoes, causal, eventos | Preservar operadores, projeções e diário. Separar linguagem de alteração do mundo. Trocar semente de prosa deve preservar o registro material. |
| Continuidade | memoria, armazenamento, frio, serializacao, lotes, recuperacao-hibrida | Usar busca por IDs e causa para fatos obrigatórios. BM25, sinônimos e relevância servem às lembranças opcionais. Testar arquivo frio depois de encerrar o processo. |
| Agentes | agentes, objetivos, deliberador, coletivos, teoria-mente | Decidir por informações acessíveis ao agente. Registrar benefício esperado, medo, custo e alternativa rejeitada. Uma fala de terceiro só vira crença por canal válido. |
| Enredo | narrativa, saga, arcos-narrativos, htn-niveis, ipocl, replanejamento | Reutilizar contratos e busca. Antes de integrar mais algoritmos, demonstrar que um obstáculo muda a cadeia de planos. |
| Leitor | leitor-informacional, memoria-leitor, perguntas-narrativas, preparacoes-memoria | Ligar cada promessa a uma pergunta, data de revisão, pista e condição verificável de resolução. Uma menção não paga uma dívida. |
| Emoção e ritmo | afeto, dimensoes, diretor, emocoes-multitemporais | Usar reações que alteram escolhas futuras. Medir interesse percebido em leitura cega e sinais instrumentais separadamente. |
| Prosa e diálogo | prosa, discurso, sintaxe, morfologia, dialogo, focalizacao | Proteger identidade, tempo, modalidade e resposta à pergunta antes de otimizar sinônimos. |
| Revisão | criticos, criticas, revisao, pontuacao, anotacao, confirmacao | Separar proibições, alertas e preferências. Nota alta não compensa quebra de causalidade. |
| Interfaces | site/index.template.html, tools, userscript, index.js | Manter análise de textos como ferramenta separada. Atualizar fontes e reconstruir artefatos. Não manter cópias divergentes da lógica no site e no userscript. |

A análise de alcance não encontrou caminho estático de obra.js a recuperacao-hibrida, emocoes-multitemporais, diversidade-niveis, htn-niveis, ipocl, canone ou confirmacao. Há funcionalidades relacionadas na trajetória principal, por exemplo criarNarrativa, criarAgentes, criarMemoria e criarDimensoes. Não contar duas vezes mecanismos semelhantes. Para cada integração nova, registrar chamadas, candidatos avaliados, decisão que mudou, alteração de estado e impacto no texto. Desligar o módulo em ensaio pareado com o mesmo mundo. Não remover um módulo só porque a geração não o importa.

## Linguagem escrita necessária para este produto

O objetivo é cobrir com precisão uma linguagem de eventos definida pelo autor. Um programa de regras pode validar “quem entregou qual objeto, quando e sob quais condições” se isso estiver estruturado. Não há garantia de recuperar essas informações perfeitamente de qualquer texto literário. Para cada uma das famílias discutidas anteriormente, a tabela indica o uso que justifica seu custo. Os números retomam a lista da conversa.

| Áreas anteriores | Implementação recomendada | Teste decisivo |
|---|---|---|
| 1, 2, 3, 4 · escrita, morfologia, léxico e sintaxe | Léxico de nomes, flexão, gênero, artigos, valência e concordância. Normalizar pesquisa preservando a grafia canônica. | “Ela entregou a chave a Luís” e “Luís recebeu a chave dela” preservam direção quando a referência é única. |
| 5, 6 · semântica e relações | Proposições tipadas com participantes, polaridade, aspecto, modalidade, validade, fonte e ponto de vista. | “Tentou matar”, “não matou”, “pensou que matou” e “matou” geram estados diferentes. |
| 7, 8 · pragmática e discurso | Intenção, pergunta em aberto, resposta, recusa, pressuposição, dêixis e foco referencial. | “Ainda está com ela?” exige recuperar entidade e verificar se a pressuposição é verdadeira. |
| 9, 10, 16 · figura, variação e emoção | Marcar registro, ironia, metáfora e motivo da fala no planejamento. | “Morri de vergonha” não produz óbito. Disfarçar medo não elimina sua origem. |
| 11, 12, 13 · cognição, associações e lógica | Regras tipadas, compatibilidade, intervalos, dependências, causalidade e incerteza. | Ser amigo de um amigo não implica amizade. Encontrar duas vezes o mesmo sinal não prova causalidade. |
| 14, 15, 26 · conhecimento, memória e mundo | Estado por ramo e tempo, crenças privadas, persistência de objetos, senso comum parametrizado pelo universo. | Objeto esquecido continua no cofre. Teleporte só funciona se permitido e pago. |
| 17, 18 · retórica, estilo e gênero | Alternar cena, sumário, elipse, diálogo e reflexão a serviço da pergunta dramática. | Flashback altera compreensão sem desfazer o presente. |
| 19, 20 · ambiguidade e instruções | Esquema estrito, referências por ID e comandos controlados no editor. | “Mate o irmão dele” com dois referentes possíveis fica pendente. |
| 21, 22 · transformação e PLN | Gerar a partir do estado. Usar extração, análise e alinhamento como auxiliares na revisão. | Paráfrase aceita conserva agente, paciente, custo, tempo e resultado. |
| 23, 24 · aprendizagem e revisão | Feedback editorial versionado, testes negativos e verificação independente. | Preferência de estilo não altera lei física ou verdade do cânone. |
| 25, 27 · símbolos e operações | JSON, números, calendários, unidades, operadores com pré-condições e efeitos explícitos. | Deduzir três unidades de cinco deixa duas em todos os registros. |
| 28–33 · arquitetura, representação, dados, testes e prioridades | Tratar como engenharia e validação transversal. | Reexecutar o histórico produz as mesmas projeções em outro processo. |

**Adiar** treinamento de modelo geral, tradução universal, etimologia exaustiva, reconhecimento irrestrito de intenções, classificação de todos os gêneros documentais e aprendizagem automática de todo texto importado. Uma ontologia pequena do universo com operadores testados tem aplicação imediata. Escrita pode incluir descrição de sons e gestos ficcionais sem reconhecimento de áudio ou vídeo.

## Como manter uma história interessante

1. Planejar o final em condições de mundo, sem fixar cada capítulo. Exemplo — o irmão foi localizado, a dívida do barco foi resolvida e Lara escolheu se revela a origem. A cada volume revisar quais caminhos ainda são viáveis.
2. Simular próximos arcos de modo resumido e detalhar apenas o trecho próximo. Para 10 mil capítulos, uma organização ilustrativa é 100 volumes de 100, cada qual com cinco arcos de 20. Evitar periodicidade obrigatória. Eventos distantes são previsões até a execução.
3. Gerar alternativas que um personagem realmente poderia escolher. Eliminar primeiro as impossíveis. Entre as válidas, comparar avanço, preço, conflito de valores, informação nova e repetição. Registrar a escolha recusada. Um acontecimento inesperado deve poder ser explicado em retrospecto.
4. Acompanhar tensão, incerteza, gravidade da perda, urgência, emoção e novidade separadamente. Tensão é perspectiva de perda. Emoção depende de quem avalia a perda. Um resgate pode reduzir perigo e aumentar culpa. Um capítulo calmo pode intensificar a curiosidade.
5. Manter memória afetiva com causa, intensidade, duração e condição de mudança. Uma traição altera disposição para cooperar. A reconciliação exige evidência. Personagens ausentes mantêm compromissos e limites de deslocamento.
6. Comparar cenas por objetivo, obstáculo, estratégia, custo e resultado. Se apenas os nomes mudaram, buscar opção diferente. Exigir revisão de subtramas esquecidas, sem forçar retorno de todas no mesmo capítulo.
7. Medir em janelas curtas, por arco e por volume. Acompanhar cenas sem função, obrigações vencidas, repetição literal e estrutural, tempo até consequência, escolhas com custo e segredos revelados sem fonte. Calibrar limites por gênero com leitores. Não transformar picos de tensão em meta fixa.

### Exemplo de divergência em uma transmigração

No pacote de teste, Lara procura o irmão. Na extensão proposta, uma cartógrafa acorda no corpo dela e lembra que Caetano morreria no naufrágio. Esse conhecimento pertence à memória da vida anterior. O narrador não confirma que acontecerá agora.

| Momento | Mudança | O que o motor deverá preservar |
|---|---|---|
| Cap. 1 | Lara reconhece o sinal do naufrágio e esconde a origem do conhecimento. | O leitor pode conhecer o passado. Nádia só percebe o comportamento. |
| Cap. 3 | Lara resgata Caetano e inutiliza o mapa. | Caetano vivo, mapa ilegível, previsão frustrada. Proibir o funeral decorrente daquela morte. |
| Cap. 4 | Nádia pergunta como Lara sabia. Lara mente para preservar a identidade. | Registrar o que disse, quem acreditou e o que aconteceu em camadas separadas. |
| Cap. 7 | A busca do irmão trava sem o mapa. Caetano oferece uma rota em troca de ajuda. | A perda anterior causa uma escolha nova. A dívida do salvamento não implica obediência automática. |
| Cap. 12 | Lara testa a rota. | Pagar a pergunta sobre o caminho só se houver evidência. A busca do irmão pode continuar. |
| Cap. 900 | Uma carta recupera a contradição no relato de Lara. | Consultar evento, testemunha, versão contada e cadeia de transmissão mesmo após reinício. |

O arquivo universo-v1.json é a entrada genérica extraída do teste do projeto. premissa-proposta.json é um desenho futuro para sobrepor o cenário, sem compatibilidade direta com o importador atual. O arco de 12 capítulos ilustra a primeira entrega. O capítulo 900 é um teste posterior de persistência.

### Entrada externa e revisão capítulo a capítulo

Ao solicitar dados ao Claude, fornecer o esquema e uma versão de referência. Pedir IDs estáveis, obra de origem, edição ou adaptação, referência por afirmação, fatos confirmados, interpretações e desconhecidos separados. Não preencher lacunas automaticamente. Para história original, a autoridade inicial são as decisões do autor. A importação deve apresentar conflitos e uma prévia do ramo antes de aceitar mudanças.

No piloto já é possível usar gerarObra com anotar habilitado e exportarAnotado. O capítulo 1 testado preservou o hash 3d62c0fa. Dos 412 registros, 399 tinham pelo menos um acontecimento, incluindo 62 de 62 falas. Há oito registros de quebra sem evento. Uma referência ligada não certifica que a frase exprima corretamente todos os fatos. Exportar antes da compactação. O genérico precisa da mesma interface.

**Instrução editorial sugerida**

> Reescreva em português brasileiro apenas a superfície das cenas recebidas. Preserve ordem causal, ponto de vista, quem sabe o quê, nomes, objetos, custos, cronologia, polaridade e resultados. Não transforme suspeita em certeza, tentativa em sucesso ou mentira em fato. Conserve os IDs de cena e liste os IDs de origem ao fundir frases. Devolva a revisão de base, as cenas editadas e uma lista separada de sugestões que mudariam o enredo. Se houver conflito, sinalize-o sem resolvê-lo por invenção.

Manter a edição como camada independente. Validar números, entidades, negação, falas e acontecimentos contra o contrato. Se a equivalência ficar incerta, conservar original e pedir revisão do trecho. Se uma alteração factual for desejada, criar ramo a partir do primeiro evento afetado e recalcular dependentes. Não deixar o capítulo seguinte aprender diretamente uma alteração de prosa. Assim o motor continua utilizável sem IA durante a geração.

## Entrega técnica e validação

- **Primeiro ciclo** — A01, B01 e B02. Provar que não há descarte silencioso. A05, C01 e D01 definem o contrato mínimo. A sequência completa segue as dependências do grafo.
- **Critérios rígidos propostos** — zero perda silenciosa, zero duplicação de efeitos, zero violação das regras declaradas nos casos de controle, nenhum segredo sem canal válido, nenhum capítulo entregue abaixo do piso. Registrar também tentativas bloqueadas para evitar resultado artificial de 100% por rejeição excessiva.
- **Critérios editoriais** — comparar blocos consecutivos de início, meio, fim e pós-retomada sem revelar versão. Pedir ao leitor que identifique objetivo, escolha, consequência, motivação, ponto de confusão e vontade de continuar. Contrastar versões com o mesmo cenário. Publicar discordância dos leitores, não apenas média.
- **Escala** — medir tempo mediano e p95 por capítulo, pico de RAM, bytes por capítulo e por checkpoint, fila de escrita, taxa de repetição, custo de recuperação e crescimento entre janelas sucessivas. Medir texto integral, arquivo frio e revisão juntos. Não extrapolar tempo pelo primeiro capítulo. 1.000 × 5.000 = 5 milhões, 1.000 × 10.000 = 10 milhões e 10.000 × 5.000 = 50 milhões de palavras. Cada perfil precisa de prova própria.
- **Definição de concluído** — teste positivo e negativo, exercício no gerador real, registro de decisão e efeito, compatibilidade ou migração documentada, regressão em ambos os modos e custo medido. Para tarefas editoriais, acrescentar leitura comparativa. Não considerar suficiente a presença de arquivo, exportação, teste sintético isolado ou nota automática.



# Grafo de execução consolidado

141 tarefas · 266 dependências · 31 ondas possíveis · 66 P0, 68 P1 e 7 P2. As 85 tarefas A–K foram preservadas e receberam os pré-requisitos adicionais relevantes. As 56 tarefas L–S ampliam o escopo. A prioridade individual prevalece. Áreas representam pontos de partida a confirmar no código.

## A · Linha de base e integração

obra.js, index.js, docs/desenvolvimento

| ID | Prioridade | Depende de | Implementação | Aceite mínimo |
|---|---|---|---|---|
| A01 | P0 | - | Congelar v5.46, opções, arquivos e sementes | Reproduzir os casos do kit e registrar divergências por capítulo |
| A02 | P0 | A01 | Restaurar ambiente de testes e fixar dependências | Instalação limpa com lockfile, Vitest, build e testes do site registrados |
| A03 | P0 | A01 | Reconciliar as 417 tarefas antigas e os 206 requisitos | Para cada requisito separar unidade, integração, efeito medido e pendência |
| A04 | P0 | A02 A03 | Instrumentar chamadas, decisões, recusas e efeitos | Desligar cada subsistema em pares de mesma semente e explicar diferenças de estado, não só texto |
| A05 | P0 | A01 | Tipar Evento, Estado, Cena, Plano, Fato, Capítulo e Salvo | Validadores rejeitam argumento inexistente, tempo inválido e perspectiva ausente |
| A06 | P0 | A05 A02 | Extrair configuração, planejamento, execução, realização e persistência de obra.js | Refatoração sem mudança de texto ou projeção nas sementes de controle |

## B · Persistência recuperável

lotes.js, obra.js, frio.js, serializacao.js, armazenamento.js, memoria.js

| ID | Prioridade | Depende de | Implementação | Aceite mínimo |
|---|---|---|---|---|
| B01 | P0 | A01 | Proibir descarte sem destino ou exigir modo efêmero explícito | Com janela 1 e sem destino, conservar texto ou recusar antes do capítulo 1 |
| B02 | P0 | A01 | Propagar erro assíncrono de escrita até o chamador | Falha no put impede avanço do manifesto e identifica coleção e chave |
| B03 | P0 | A05 B02 | Versionar manifesto por obra, ramo, opções, pacote, regras e motor | Troca de semente, alvo ou pacote exige nova ramificação ou recusa legível |
| B04 | P0 | B01 B03 M03 | Gravar texto, eventos, índices, RNG e checkpoint por geração com ponteiro final | Interromper antes e depois de cada gravação deixa exatamente último estado completo |
| B05 | P0 | B04 | Garantir idempotência e exclusão de escritas concorrentes | Reenviar lote não duplica eventos e dois escritores não sobrescrevem a mesma revisão |
| B06 | P0 | B04 | Limitar fila de escritas, capítulos quentes e registros em memória | Com armazenamento lento aplicar contrapressão e não liberar páginas pendentes |
| B07 | P0 | B06 | Indexar arquivo frio por entidade, fato, intervalo e causa | Consulta ao capítulo 1 após reinício encontra mesma origem que busca integral |
| B08 | P0 | B07 B05 | Exportar e restaurar backup completo em processo limpo | Apagar cache, importar e comparar textos, estado, promessas e sequência de sorteio |
| B09 | P0 | B08 | Migrar formato, ramificar e ampliar horizonte por volume | Estender 100 para 200 sem reescrever volume selado e preservar leitura do salvo antigo |
| B10 | P0 | B04 L02 | Unificar opções do site, Worker, modelo opcional e CLI | Pacote externo e limites iguais nos quatro caminhos, cota esgotada interrompe com diagnóstico |

## C · Universo e premissa externos

pacotes.js, canone.js, multiverso.js, fontes.js, camadas-dados.js

| ID | Prioridade | Depende de | Implementação | Aceite mínimo |
|---|---|---|---|---|
| C01 | P0 | A05 | Definir esquema de entrada versionado e conversor do formato 1 | Ambos os pacotes atuais convertem com lista explícita de campos sem equivalente |
| C02 | P0 | C01 | Validar referências, intervalos, ciclos e origem por afirmação | Erro aponta caminho JSON, dois fatos conflitantes e fonte de cada um |
| C03 | P0 | C02 | Separar cânone, versão da obra, alterações do autor e história realizada | Alteração permitida afeta um ramo e mantém original reproduzível |
| C04 | P0 | C03 | Modelar alma, corpo, identidade social, idade e memória de origem | Transferir alma sem duplicar itens, relações, idade física ou habilidades |
| C05 | P0 | C04 | Definir custo, conversão e proibições entre universos | Poder sem correspondência fica indisponível até haver regra autorizada |
| C06 | P0 | C03 | Transformar marcos canônicos em contratos de evento e resultado | Outra luta não confirma resgate e evento futuro ainda é pendente |
| C07 | P0 | C06 D03 | Propagar divergência a dependentes e previsões do transmigrado | Salvar vítima invalida funeral, vingança e previsão sem apagar memória da obra original |
| C08 | P0 | C05 C07 P01 | Criar assistente de importação, diferenças e pré-simulação | Claude exporta dados sem código executável e erros aparecem antes da geração |

## D · Estado e causalidade

nucleo.js, mundo.js, acoes.js, causal.js, confirmacao.js, enredo-generico.js

| ID | Prioridade | Depende de | Implementação | Aceite mínimo |
|---|---|---|---|---|
| D01 | P0 | A05 | Definir autoridade de cada campo entre núcleo, mundo, agentes e roteiro | Uma mudança de dono tem um evento e todas as projeções concordam |
| D02 | P0 | D01 | Separar fato, relato, crença, hipótese, intenção, previsão e negação | Mentira muda crença de quem acredita, sem alterar verdade do mundo |
| D03 | P0 | D02 | Registrar pré-condições, resultado, efeitos e causas com IDs estáveis | Toda mudança material tem origem consultável e efeitos de falha explícitos |
| D04 | P0 | D03 | Validar relógios, idades, simultaneidade, viagem, lesão e recuperação | Rejeitar presença impossível e distinguir lembrança de ação no presente |
| D05 | P0 | D03 | Conservar itens, recursos, habilidades e custos | Item único não aparece duas vezes e técnica esgotada falha com motivo |
| D06 | P0 | D04 D05 | Aplicar efeitos diferidos e limitar cascatas por causa e prazo | Consequência vence uma vez mesmo depois de salvar ou repetir o lote |
| D07 | P0 | D06 B04 | Transacionar a cena inteira, inclusive relações, agendas e leitor | Rejeição ou exceção restaura estado e RNG, revisão que muda ação recalcula efeitos |
| D08 | P0 | D07 A06 C01 M05 | Unificar execução do piloto e do genérico mantendo planejadores distintos | Mares de Vidro retoma no capítulo seguinte com hashes e eventos iguais |
| D09 | P0 | D08 C07 | Validar cânone no registro confirmado e calcular impacto de retcon | Mudança no capítulo 3 aponta primeira cena afetada e preserva ramo anterior |

## E · Memória individual e informação

memoria.js, recuperacao-hibrida.js, leitor-informacional.js, teoria-mente.js

| ID | Prioridade | Depende de | Implementação | Aceite mínimo |
|---|---|---|---|---|
| E01 | P0 | D02 | Registrar testemunhas, canal, fonte, confiança e tempo de aquisição | Espectador ausente não sabe segredo sem cadeia de transmissão |
| E02 | P0 | E01 | Separar visão de mundo, personagem, narrador, leitor e autor | Focalização limitada não revela informação exclusiva do autor |
| E03 | P0 | E01 B07 | Reservar fatos obrigatórios antes de ranquear lembranças | Dívida de 900 capítulos reaparece mesmo sem termos em comum |
| E04 | P0 | E03 | Integrar busca lexical, por papel, entidade e causalidade com filtro de acesso | Consultas com sinônimos recuperam fonte e nunca cruzam ramos ou donos indevidos |
| E05 | P0 | E04 | Consolidar resumos reversíveis e distinguir esquecimento de perda | Esquecer pista não apaga evento e resumo conserva polaridade e fonte |
| E06 | P0 | E02 E05 D08 | Condicionar escolha, fala e lembrança ao conjunto acessível | Trocar somente testemunha altera decisão posterior com justificativa rastreável |
| E07 | P0 | E06 C04 | Separar lembrança da vida anterior de previsão sobre o ramo | Transmigrado pode errar previsão após divergência e atualizar confiança |

## F · Planejamento e personagens

narrativa.js, agentes.js, arcos-narrativos.js, htn-niveis.js, ipocl.js, saga.js

| ID | Prioridade | Depende de | Implementação | Aceite mínimo |
|---|---|---|---|---|
| F01 | P1 | D08 C03 | Representar final desejado, condições de derrota e limites autorais | Planejador explica quando metas são incompatíveis sem inventar saída |
| F02 | P1 | F01 | Planejar obra, volume, arco, capítulo, cena e mudança dramática | Cada cena serve objetivo rastreável e horizonte distante aceita alternativas |
| F03 | P1 | F02 E06 O02 | Gerar alternativas por objetivo, intenção, crença e custo do agente | Dois agentes com informação diferente escolhem planos explicáveis |
| F04 | P1 | F03 | Resolver planos concorrentes, conflitos e efeitos fora de cena | Duas facções disputam um recurso e resultado afeta ambas |
| F05 | P1 | F03 | Planejar encadeamento causal e detectar ameaças a pré-condições | Perder chave força plano alternativo sem recolocar chave por conveniência |
| F06 | P1 | F04 F05 | Replanejar localmente com limite de busca e saída de impasse | Objetivo impossível produz falha dramática, adiamento justificado ou diagnóstico |
| F07 | P1 | F06 | Controlar progressão de poder e consequências irreversíveis | Aquisição exige treino ou evento autorizado e mantém limitações anteriores |
| F08 | P1 | F06 | Controlar subtramas, elencos, reencontros e sincronização temporal | Após 50 capítulos de ausência, retorno respeita agenda e idade |
| F09 | P1 | F08 D09 | Encerrar volumes e obra com auditoria das perguntas abertas | Cada obrigação final foi paga, transferida ou abandonada com justificativa |

## G · Tensão, emoção e interesse

dimensoes.js, emocoes-multitemporais.js, afeto.js, perguntas-narrativas.js, diversidade-niveis.js

| ID | Prioridade | Depende de | Implementação | Aceite mínimo |
|---|---|---|---|---|
| G01 | P1 | F02 | Planejar curvas por gênero, arco e cena com recuperação | Dois gêneros mudam sequência dramática além dos nomes e das notas |
| G02 | P1 | F03 | Calcular emoção por expectativa, valor, controle e responsabilidade | A mesma perda afeta aliados e adversários de modos explicáveis |
| G03 | P1 | G02 Q04 | Persistir humor, luto, trauma, confiança e reconciliação gradual | Traição altera escolhas posteriores e uma fala casual não a desfaz |
| G04 | P1 | G01 E02 | Controlar suspense, curiosidade, surpresa e ironia dramática | Segredo conhecido só pelo leitor gera suspense sem vazamento ao personagem |
| G05 | P1 | G04 F05 | Rastrear preparação, pista, promessa, prazo e pagamento | Pagamento aponta preparação prévia e muda estado ou compreensão do leitor |
| G06 | P1 | G03 G05 | Pontuar cenas por risco, custo, informação e consequência | Remover cena sem perda de função dispara corte ou fusão, inclusive cena de ação |
| G07 | P1 | G06 | Detectar repetição de situação, estratégia e desfecho por janela | Mesma disputa com nomes trocados é marcada e motivo recorrente com evolução é permitido |
| G08 | P1 | G07 F06 | Retroalimentar direção com medidas observadas e limite de correção | Platô gera nova escolha válida ou pausa, nunca catástrofe arbitrária |

## H · Linguagem escrita e montagem

sintaxe.js, morfologia.js, discurso.js, dialogo.js, prosa.js, revisao.js, obra.js

| ID | Prioridade | Depende de | Implementação | Aceite mínimo |
|---|---|---|---|---|
| H01 | P1 | D03 E02 | Compilar evento em proposições com polaridade, modalidade, tempo e foco | Negação, tentativa e sucesso produzem três leituras distintas |
| H02 | P1 | H01 | Vincular cada frase a fato, fala, interioridade ou descrição autorizada | Toda afirmação material aponta ID e não cria objeto por acidente |
| H03 | P1 | H02 | Unificar valência, concordância, regência, modo e contração em PT-BR | Bateria cobre sujeitos compostos, talvez com subjuntivo e concordância de gênero |
| H04 | P1 | H02 | Resolver pronomes, elipses, homônimos, dêixis e mudança de foco | Dois candidatos plausíveis fazem reaparecer nome ou descrição inequívoca |
| H05 | P1 | H02 E06 | Gerar diálogo por pergunta, conteúdo, objetivo, resposta ou evasão | Pergunta sobre localização recebe lugar conhecido, recusa ou ignorância motivada |
| H06 | P1 | H05 G03 | Adaptar voz, registro, subtexto, ironia e perspectiva | Troca de interlocutor altera expressão sem trocar fatos ou expor segredo |
| H07 | P1 | H04 F02 | Controlar ordem de relato, flashback, conectivos e transições | Causa posterior ao efeito narrado permanece anterior no tempo do mundo |
| H08 | P1 | H03 H06 H07 G06 | Separar orçamento de palavras por função e desenvolvimento da cena | Crescer por decisão, reação e consequência, sem loop de adereços |
| H09 | P1 | H08 G07 | Contar corpo final após revisão e bloquear entrega curta | Todos os capítulos liberados atingem piso escolhido ou retornam diagnóstico sem commit |
| H10 | P1 | H09 D07 | Verificar equivalência entre eventos previstos, realizados e narrados | Retirar frase de entrega do objeto invalida cena salvo elipse autorizada e rastreada |

## I · Revisão por IA externa

anotacao.js, revisao.js, verificadores.js, site/index.template.html

| ID | Prioridade | Depende de | Implementação | Aceite mínimo |
|---|---|---|---|---|
| I01 | P1 | H02 E02 | Exportar pacote editorial mínimo por cena e perspectiva | Inclui fatos obrigatórios, estilo e âncoras sem spoilers desnecessários |
| I02 | P1 | I01 | Definir retorno editado por ID de cena e versão base | Rejeitar base vencida, IDs desconhecidos e perda de cena obrigatória |
| I03 | P1 | I02 H10 | Comparar entidades, números, negações, tempo e efeitos declarados | Detectar mudança de mão ferida e recusa transformada em promessa |
| I04 | P1 | I03 D09 | Separar edição superficial de alteração factual em ramo | Alteração material exige aprovação, recalcula dependentes e preserva texto anterior |
| I05 | P1 | I04 B08 | Manter histórico de edições e exportar obra por volume | Restaurar original e edição, conferir ordem e contagem em novo processo |

## J · Provas de entrega

tests, tools, docs/desenvolvimento

| ID | Prioridade | Depende de | Implementação | Aceite mínimo |
|---|---|---|---|---|
| J01 | P0 | A02 A01 | Criar testes negativos e gabaritos independentes | Trocar nome, ordem, segredo, custo, posse, morte e negação dispara erro correspondente |
| J02 | P0 | C08 D08 E07 B10 J01 N06 M09 L05 R01 | Executar vertical de 12 capítulos em dois mundos livres e pilotos | Reiniciar no meio, consultar fato remoto e confrontar texto com projeção |
| J03 | P1 | J02 H10 G08 I04 F07 Q08 O10 P07 N07 | Validar 30 capítulos integrais com três sementes por cenário | Relatar por semente falhas, repetições, custos e capítulos bloqueados |
| J04 | P1 | J03 F09 B09 I05 L06 M08 O09 | Ensaiar 100 capítulos com arquivo frio e ramificação | Retomar em outro processo, alterar ramo e conferir nenhum efeito no original |
| J05 | P1 | J03 | Executar leitura cega de trechos encadeados | Comparar versões sem rótulo por clareza, vontade de continuar, motivação e surpresa justa |
| J06 | P1 | J04 J05 A04 | Homologar 1.000 × 5.000 no modo integral | 5 milhões de palavras mínimas, recuperação e auditoria causal por arco |
| J07 | P1 | J06 | Homologar 1.000 × 10.000 separadamente | 10 milhões de palavras mínimas sem queda de coerência aceita no piloto |
| J08 | P1 | J06 | Homologar 10.000 × 5.000 com reinícios, falhas e exportação | 50 milhões de palavras mínimas e consulta aos marcos 1, 10, 100, 1.000 e 9.999 |
| J09 | P1 | J07 J08 A04 | Publicar matriz final por requisito e evidência | Relatório por versão, modo e semente com custos, riscos e falhas remanescentes |

## K · Melhorias opcionais após estabilização

perfil-linguistico.js, pcfg.js, aprendizado.js, calibracao-humana.js

| ID | Prioridade | Depende de | Implementação | Aceite mínimo |
|---|---|---|---|---|
| K01 | P2 | J05 | Calibrar preferências por gênero e estilo com dados revisados | Ganhos confirmados em histórias separadas das de calibração |
| K02 | P2 | J04 | Adicionar comandos escritos de revisão com gramática restrita | Comando ambíguo gera prévia e nunca altera fatos automaticamente |
| K03 | P2 | J05 | Comparar novas gramáticas e léxico com ablação | Manter apenas melhorias observáveis sem regressão de estado |
| K04 | P2 | K01 K02 K03 J09 | Remover duplicações e opções antigas com migração | Cada remoção possui teste, substituto e compatibilidade documentada |

## L · Execução local e orçamento de recursos

package.json, engine/src/limites.js, orcamentos.js, observabilidade.js, site, tools

| ID | Prioridade | Depende de | Implementação | Aceite mínimo |
|---|---|---|---|---|
| L01 | P0 | A01 | Fixar perfil offline CPU e entradas de execução | Gerar por CLI sem rede, GPU, WebGPU, credenciais ou pesos de modelos externos |
| L02 | P0 | L01 A05 | Unificar opções e negociar capacidades por ambiente | UI, CLI e Worker informam backend, limites e opções ignoradas, nenhuma perda silenciosa |
| L03 | P0 | L01 | Medir CPU, RSS, heap, latência, fila, bytes e tempo por etapa | Relatório separa máquina real de referência, custo de estado, prosa, revisão e I/O |
| L04 | P0 | L03 B06 | Aplicar orçamento a caches, filas, busca e simulação | RAM sob pressão reduz trabalho opcional ou pausa, nunca perde fatos obrigatórios |
| L05 | P0 | L04 B10 | Executar em lotes com Worker, pausa e cancelamento seguro | Interromper enquanto grava e retomar em outro processo sem pular nem repetir um capítulo |
| L06 | P0 | L05 | Adicionar painel e CLI de diagnóstico por obra | Exibir disco restante, último commit, estimativa por lote, gargalo e retomada segura |

## M · Banco local e memória de grande escala

armazenamento.js, frio.js, serializacao.js, lotes.js, memoria.js, adaptador SQLite novo

| ID | Prioridade | Depende de | Implementação | Aceite mínimo |
|---|---|---|---|---|
| M01 | P0 | A05 L01 | Escolher driver SQLite compatível com Node alvo, implementar interface e migrations | Criar, reabrir e migrar base temporária sem rede ou servidor e documentar suporte mínimo |
| M02 | P0 | M01 D01 | Persistir diário e projeções com chaves por obra, ramo, revisão e sequência | Dois ramos com IDs locais iguais permanecem isolados, referência órfã recusada |
| M03 | P0 | M02 B03 | Transacionar lote no SQLite incluindo versão dos arquivos externos | Falha em cada etapa deixa manifesto antigo ou novo completo, nunca combinação parcial |
| M04 | P0 | M03 | Indexar tempo, posse, participantes, causas, agenda, testemunhas e texto | Plano de consulta documentado e busca por ID, sinônimo e prazo aferida separadamente |
| M05 | P0 | M04 B07 | Dividir memória de trabalho, ativa, histórica e permanente | Expulsar cache inteiro e repetir consulta obrigatória com mesma resposta e fonte |
| M06 | P0 | M05 B08 | Gerar snapshots incrementais, compactar e reconstruir projeções | Comparar replay integral, snapshot mais deltas e restauração de backup sem apagar eventos |
| M07 | P0 | M04 | Criar prova mínima de 1 milhão de eventos e 100 mil capítulos lógicos | Reabrir banco e recuperar cadeia 100000 → 97001 → 121 → 5 e dívida aberta no 5 |
| M08 | P0 | M06 M07 | Medir com eventos completos, índices, anotações e ramos | Não reutilizar números de linhas mínimas, mostrar bytes marginais e curva por janela |
| M09 | P0 | M06 B10 | Manter adaptadores do navegador e intercâmbio desktop | Testar round-trip de pacote de obra e falhas de cota e versão em cada backend suportado |

## N · Explicação causal e história individual

nucleo.js, causal.js, porques.js, anotacao.js, memoria-contratos.js, leitor-informacional.js

| ID | Prioridade | Depende de | Implementação | Aceite mínimo |
|---|---|---|---|---|
| N01 | P0 | D03 | Tipar vínculos de origem, gatilho, motivo, intenção, meio, obstáculo, resultado e efeito | Admitir múltiplas causas e ausência de prova sem fabricar raiz única |
| N02 | P0 | N01 E01 | Registrar escolha e alternativas recusadas com utilidade e evidência | Explicação retrospectiva usa valores da época, sem conhecimento adquirido depois |
| N03 | P0 | N01 M04 | Implementar consultas de ancestrais, descendentes e dependências | Consultar por evento ou pessoa com paginação e proteção contra ciclo, retornar caminhos até a fonte |
| N04 | P0 | N03 E02 | Responder quem sabia, acreditava, testemunhou, contou ou ocultou um fato | Pergunta no passado distingue verdade, crença falsa, relato e desconhecimento |
| N05 | P0 | N03 D06 | Gerenciar obrigações futuras e disparadores por condição | Promessa do capítulo 3 continua exigível no 100000 e seu pagamento não dispara duas vezes |
| N06 | P0 | N04 N05 N02 | Oferecer inspetor por cena, personagem, objeto, relação e arco | UI e CLI mostram origem, motivação, desfecho, efeitos e pendências, com visão de autor e de personagem |
| N07 | P0 | N06 D09 | Explicar efeitos de desfazer ou substituir um acontecimento | Prévia de impacto lista dependentes e incertezas, cancelamento não modifica ramo |

## O · Agentes, simulação seletiva e futuros

agentes.js, deliberador.js, coletivos.js, fora-de-cena.js, mente-motivacional.js, teoria-mente.js

| ID | Prioridade | Depende de | Implementação | Aceite mínimo |
|---|---|---|---|---|
| O01 | P1 | D02 E01 | Formalizar ficha individual, valores, metas, memória, capacidades e conflitos | Duas instâncias com mesma classe têm estados independentes e serializáveis |
| O02 | P1 | O01 N02 | Aplicar BDI e utilidade somente a alternativas factíveis | Mentira, negociação, recusa, espera e confronto explicam requisitos, ganho, risco e preço |
| O03 | P1 | O02 F02 | Integrar busca limitada por objetivos, decomposição hierárquica e vínculos de intenção | Cada passo do plano pode ser executado pelos operadores reais, bloqueio provoca reparo |
| O04 | P1 | O03 L03 | Simular futuros alternativos em estados isolados | Três opções comparáveis, simulação rejeitada não muda fatos, segredos ou sorteios de produção |
| O05 | P1 | O01 M05 | Implementar seis níveis de detalhe configuráveis por relevância e urgência | Subir e descer de nível preserva idade, localização, agenda, efeitos e obrigações |
| O06 | P1 | O05 D06 | Simular tempo fora de cena por fila e atualização sob demanda | Encontro após 500 capítulos respeita eventos, recursos e tempo mínimo de viagem |
| O07 | P1 | O06 F04 | Dar metas e informação próprias a grupos, facções e instituições | Membro não herda todo segredo da facção, mudança de liderança altera decisões futuras |
| O08 | P1 | O04 O07 G03 | Modelar experiência, medo, confiança e autocontrole na escolha | Traição evitada por um agente experiente altera estratégia, sem garantir onisciência |
| O09 | P1 | O06 L04 | Estressar 20 mil personagens e medir erro de aproximação | Comparar amostra detalhada com seletiva, zero violação de invariantes e custo por nível publicado |
| O10 | P1 | O08 F08 | Demonstrar emergência a partir de interesses, recursos e regras gerais | Dois cenários sem roteiro específico geram soluções explicáveis e consequências distintas |

## P · Autoria, universos e política editorial

pacotes.js, multiverso.js, canone.js, perfis-estilo.js, site, premissas

| ID | Prioridade | Depende de | Implementação | Aceite mínimo |
|---|---|---|---|---|
| P01 | P0 | C01 | Publicar modelos de JSON de universo, premissa, sobreposição e edição | Incluir esquema, exemplos válidos e inválidos e instrução copiável para Claude ou ChatGPT |
| P02 | P1 | P01 C04 | Testar reencarnação, transmigração, troca e retorno de corpo | Corpo criança não herda maturidade física, identidade não duplica e transferência é explícita |
| P03 | P1 | P02 C05 | Testar viagem de ida e volta entre mundos com relógios e leis diferentes | Rastrear item, habilidade incompatível, custo, tempo local e efeito de retorno |
| P04 | P1 | C03 | Criar perfil editorial local separado de leis, valores e reputação | Configurar violência, terror, linguagem, romance adulto, elipse e intensidade sem impor punição moral automática |
| P05 | P1 | P04 E02 | Validar limites editoriais e acesso por identidade, idade física e linha temporal | Conteúdo íntimo adulto exige adultos inequívocos e consentimento, dados incertos acionam tratamento seguro |
| P06 | P1 | P03 P05 E07 | Testar ramo divergente e atualização da confiança nas previsões | Sobrevivência altera funeral e alianças, fonte original e lembrança do protagonista preservadas |
| P07 | P1 | P06 I02 | Gerar pacotes de autoria e edição independentes de fornecedor | Executar sem IA, exportar só trechos autorizados e reimportar por versão sem enviar nada automaticamente |

## Q · Prosa, linguagem e interesse mensurável

prosa.js, dialogo.js, anotacao.js, semantica.js, dimensoes.js, linguística e narratologia

| ID | Prioridade | Depende de | Implementação | Aceite mínimo |
|---|---|---|---|---|
| Q01 | P1 | H01 | Montar suíte de pares mínimos em português escrito | Dez variantes de matar separam intenção, negação, relato, sonho, hipótese e resultado |
| Q02 | P1 | H04 Q01 | Resolver semântica de transferência, posse, direção e referência ambígua | Entregar e receber equivalentes atualizam uma vez, nome ambíguo impede confirmação |
| Q03 | P1 | H05 E06 | Modelar compromisso, pergunta, mentira, silêncio e pressuposição | Ouvir mentira não torna fato verdadeiro e suspeita não vira conhecimento |
| Q04 | P1 | G02 O01 | Unir reação, emoção, humor, estado persistente e traço duradouro | Reativar luto por gatilho específico, testar decaimento no tempo ficcional e mascaramento social |
| Q05 | P1 | G08 Q04 | Medir ritmo, revelação, custo e interesse por janelas e gênero | Cena tranquila altera expectativa ou relação, estagnação detectada sem forçar luta |
| Q06 | P1 | H09 Q05 | Construir perfis de 5 mil e 10 mil com orçamento adaptativo | Expansão tem função causal ou afetiva, falha de piso após revisão bloqueia publicação |
| Q07 | P1 | Q02 Q03 H10 I03 | Verificar alinhamento semântico pós-edição e ambiguidades | Mutação de número, objeto, locutor, morte ou segredo exige resolução, paráfrase íntegra passa |
| Q08 | P1 | Q06 Q07 | Distribuir testes entre histórias inéditas, piloto, dois protagonistas e gêneros | Cenário sem magia nem combate não herda portal, técnica ou título residual do piloto |

## R · Escala extrema e entrega verificável

tests/longa-duracao, tests/escala, tools/cem-mil.mjs, docs/desenvolvimento

| ID | Prioridade | Depende de | Implementação | Aceite mínimo |
|---|---|---|---|---|
| R01 | P0 | L03 M01 | Separar benchmarks de armazenamento, simulação, realização e revisão | Cada execução indica quantos capítulos foram planejados, simulados, escritos, verificados, arquivados e reabertos |
| R02 | P1 | R01 M08 O09 | Testar 100 mil passos completos de estado com informações remotas | Incluir agenda, agentes, emoções, leitor e causas, distinguir de 100 mil textos |
| R03 | P1 | J08 R02 | Projetar custo dos 100 mil integrais por janelas e preparar runner retomável | Exibir espaço disponível, custo marginal, filas, pontos de pausa e limites antes do ensaio |
| R04 | P1 | R03 | Homologar perfil extremo progressivamente em 50 mil e 100 mil × 5 mil | 250 e 500 milhões de palavras de corpo, todos os capítulos íntegros, amostras e pendências auditadas |
| R05 | P1 | R03 J07 | Configurar teto exploratório de 100 mil × 10 mil e estimar recursos | Distinguir orçamento teórico de um bilhão de palavras de execução real, não exigir para o perfil principal |
| R06 | P1 | J09 R04 R05 | Publicar relatório separado de escala extrema com limitações e retomada | Só rotular 100 mil integrais com manifesto completo, indexação, consultas remotas e provas de restauração |

## S · Experimentos de baixo custo e encerramento

tools, tests, docs/desenvolvimento

| ID | Prioridade | Depende de | Implementação | Aceite mínimo |
|---|---|---|---|---|
| S01 | P2 | A04 O04 | Comparar técnicas opcionais por benefício e custo em CPU | Tabela de aplicabilidade, A/B com mesmos limites e decisão fundamentada para cada família |
| S02 | P2 | K04 S01 | Reconciliar interfaces, documentação, testes e compatibilidade | Instalação limpa, exemplo offline, manual do autor e do desenvolvedor e matriz de regressões |
| S03 | P2 | S02 R06 | Encerrar programa completo de trabalho | Todo ID, dependência e evidência reconciliados, marcos parciais publicados separadamente e nenhuma aprovação simulada |

## Ordem topológica de referência

- Onda 1 — A01
- Onda 2 — A02, A03, A05, B01, B02, L01
- Onda 3 — A04, A06, B03, C01, D01, J01, L02, L03, M01
- Onda 4 — C02, D02, M02, P01, R01
- Onda 5 — C03, D03, E01, M03
- Onda 6 — B04, C04, C06, D04, D05, E02, M04, N01, O01, P04
- Onda 7 — B05, B06, B10, C05, C07, D06, H01, M07, N02, N03, P02, P05
- Onda 8 — B07, C08, D07, H02, L04, N04, N05, O02, P03, Q01
- Onda 9 — B08, E03, H03, H04, I01, L05, M05, N06
- Onda 10 — B09, D08, E04, I02, L06, M06, O05, Q02
- Onda 11 — D09, E05, F01, M08, M09, O06
- Onda 12 — E06, F02, N07, O09
- Onda 13 — E07, F03, G01, H05, H07, O03, R02
- Onda 14 — F04, F05, G02, G04, J02, O04, P06, Q03
- Onda 15 — F06, G05, O07, P07, Q04, S01
- Onda 16 — F07, F08, G03
- Onda 17 — F09, G06, H06, O08
- Onda 18 — G07, H08, O10
- Onda 19 — G08, H09
- Onda 20 — H10, Q05
- Onda 21 — I03, Q06
- Onda 22 — I04, Q07
- Onda 23 — I05, Q08
- Onda 24 — J03
- Onda 25 — J04, J05
- Onda 26 — J06, K01, K02, K03
- Onda 27 — J07, J08
- Onda 28 — J09, R03
- Onda 29 — K04, R04, R05
- Onda 30 — R06, S02
- Onda 31 — S03

## Comece a implementação agora

Identifique raiz e versão, confira a situação do repositório e rode a linha de base A01. Reproduza B01 e B02 e corrija o primeiro risco de perda de dados antes de avançar para as próximas tarefas prontas. A cada etapa mostre uma síntese curta com provas, atualize o estado no disco e prossiga. Não declare todo o trabalho concluído quando apenas o planejamento ou uma fase parcial estiver pronta. Se um bloqueio real exigir interrupção, entregue o que foi feito e a retomada exata.
