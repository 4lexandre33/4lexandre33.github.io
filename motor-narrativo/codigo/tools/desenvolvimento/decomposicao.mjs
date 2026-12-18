/**
 * v4.8+ · Decomposição das macrotarefas abertas em subtarefas verificáveis (seções 4, 6 e 137 da especificação mestra).
 * construir-grafo.mjs gera, para cada item, uma tarefa `<MACRO>-NN` com descrição, prioridade, requisitos e invariantes
 * herdados, critérios de aceitação, teste obrigatório (`<arquivo> › <título>`), riscos, migração, rollback e complexidade.
 * A macrotarefa passa a depender das suas subtarefas (só conclui quando todas concluírem).
 *
 * Formato: MACRO: { teste: arquivo de teste, itens: [[título, 'critério | critério', complexidade 1–8, deps?], ...] }
 * deps: omitido → depende do item anterior (o primeiro depende das dependências externas da macro); [] → só das
 * dependências externas; [n, …] → dos itens n (1-based) desta macro; strings → ids de outras tarefas.
 * Macrotarefas já concluídas não são decompostas (o trabalho e as evidências já existem).
 */
export const DECOMPOSICAO = {
  // ── P02: persistência e escala
  'P02-B': { teste: 'tests/persistencia/armazenamento.test.js', itens: [
    ['frio em arquivo sobrevive a reinício do processo', 'obra parada, processo encerrado e retomada com o mesmo arquivo dá texto idêntico | arquivo truncado é detectado e recusado com mensagem clara', 3],
    ['base SQLite WASM avaliada com números', 'tabela comparando escrita/leitura/tamanho com IndexedDB e arquivo | decisão registrada em DECISOES', 2, []],
    ['site grava o checkpoint em OPFS quando disponível e em IndexedDB senão', 'teste do site: parar, recarregar e retomar com cada base | mesma obra nas duas', 3, [1]],
  ] },
  'P02-C': { teste: 'tests/persistencia/indices.test.js', itens: [
    ['índice persistente por entidade consultado sem carregar o histórico', 'eventosDaEntidade de capítulo paginado devolve o mesmo que a obra sem janela | leitura proporcional ao resultado', 3],
    ['índice temporal (capítulo, instante) persistente', 'consulta por intervalo de capítulos paginados igual à da obra inteira', 2, []],
    ['índice causal persistente (causa → efeitos)', 'efeitos de um evento paginado recuperados sem varrer o histórico | igual à reconstrução', 3, []],
    ['índice de pendências (promessas, prazos, segredos) nunca paginado', 'pendência de capítulo 1 aparece no canal obrigatório no capítulo 1.000 com janela de 6', 2, []],
  ] },
  'P02-D': { teste: 'tests/persistencia/checkpoint.test.js', itens: [
    ['checkpoint inclui o estado de todos os RNG por subsistema', 'retomada em 10 pontos aleatórios dá hash idêntico ao da obra contínua', 2, ['P15-C-01']],
    ['checkpoint versionado com migração ou recusa explícita', 'checkpoint de versão anterior: migra ou recusa com mensagem; nunca carrega estado inconsistente', 2, []],
    ['checkpoint corrompido detectado pelo hash', 'um byte alterado → recusa | sem exceção não tratada', 1, []],
  ] },
  'P02-E': { teste: 'tests/persistencia/paginacao.test.js', itens: [
    ['obra paginada salva e retomada sem regenerar capítulos antigos', 'salvo de obra com 300 caps e janela 6 retoma do 301 | texto do 301 igual ao contínuo', 3],
    ['exportação do texto completo lê páginas do armazenamento', 'exportar obra paginada devolve todos os capítulos em ordem | sem manter tudo na RAM ao mesmo tempo', 2, []],
  ] },
  'P02-F': { teste: 'tests/persistencia/recuperacao.test.js', itens: [
    ['recuperação Top-K com índice em armazenamento paginado', 'resultado igual à varredura com episódios no frio | leituras ≤ K + blocos visitados', 3, ['P02-C']],
  ] },
  'P02-G': { teste: 'tests/escala/incremental.test.js', itens: [
    ['geração de 10.000 capítulos em modo semântico sem estouro de memória', 'heap estável (crescimento < 5 MB por 1.000 caps depois do aquecimento) | registro do maior teste feito', 5, ['P01-BUG-031']],
    ['geração retomável em lotes (parar a cada N e continuar)', '10 lotes de 1.000 = obra contínua (hash dos resumos) | sem regeneração', 3],
  ] },
  // ── correção grande decomposta (v4.10): o que ainda cresce por capítulo, medido no checkpoint (151 caps, janela 6:
  // 16,8 KB/cap no total). Cada item tira uma estrutura da RAM sem mudar a obra (texto idêntico com e sem janela).
  'P01-BUG-031': { teste: 'tests/escala/memoria-por-capitulo.test.js', itens: [
    ['entidades do núcleo de coisas fora de cena vão para o frio', 'NUC.entidades + porInstancia crescem menos de 0,3 KB/cap | consulta por id continua achando', 3, []],
    ['relações temporais fechadas saem da RAM', 'NUC.relacoes cresce menos de 0,2 KB/cap | consultas de história iguais', 3, []],
    ['contagem de uso de moldes com janela e decaimento calibrado', 'OBRA.usoMolde limitado | A/B com o mesmo avaliador não piora', 4, []],
    ['memória episódica: campos quentes mínimos e índice paginado', 'MEM.eps + MEM.indice crescem menos de 0,5 KB/cap | recuperação igual à varredura', 4, []],
    ['metadados de capítulos, memórias do mundo e planos arquivados', 'OBRA.capitulos, MW.memorias, OBRA.plano e NI.ritmo limitados | resumo final igual', 3, []],
    ['crescimento total abaixo de 3 KB por capítulo', 'teste de 300 capítulos: (ck[300] − ck[150]) / 150 < 3 KB | registro por estrutura', 2, [1, 2, 3, 4, 5, 7, 8, 9]],
    // v4.13: o que resta é o conteúdo do mundo (coisas citadas, lembranças importantes, episódios relevantes) — fatos, não lixo;
    // para limitar a RAM ele precisa ser paginado por lugar/pessoa e carregado quando volta à cena
    ['inventário de lugares fora de cena no frio, carregado ao voltar', 'coisas de lugares não visitados há N capítulos fora da RAM | ao voltar, as mesmas instâncias (mesma identidade no núcleo) e a obra idêntica', 5, []],
    ['lembranças e episódios importantes com índice por lugar e pessoa no frio', 'MW.memorias e MEM.eps/indice crescem menos de 0,3 KB/cap | lembrança escolhida igual à de antes', 5, []],
    ['recuperação do protagonista com normalização fixa e blocos frios podados pela cota', 'similaridade normalizada sem depender do máximo da consulta (A/B com o mesmo avaliador não piora) | blocos antigos ficam no frio e só são lidos quando a cota pode entrar no Top-K', 5, []],
  ] },
  // ── P03: núcleo semântico universal
  'P03-B': { teste: 'tests/integracao/acoes.test.js', itens: [
    ['verbos do mundo declarados como operadores da linguagem', 'cada verbo de mundo.js (pegar, largar, acender…) tem operador com os mesmos efeitos | texto idêntico ao usar a declaração', 3],
    ['operadores de universo carregados dos pacotes', 'universos/<id>/acoes.json validado por validarOperador | erro claro para campo ausente', 2],
  ] },
  'P03-C': { teste: 'tests/integracao/estado-unificado.test.js', itens: [
    ['conhecimento dos personagens conferido contra o núcleo', 'auditarFontes mede P.saber × núcleo × teoria da mente | divergência explicada ou 0', 3],
    ['estado das coisas (aceso, aberto, atributos) como vista do núcleo', 'divergência 0 na auditoria | A/B não piora', 3],
    ['energia dos personagens no núcleo', 'energia lida do núcleo e alterada só por eventos | checkpoint igual', 2],
    ['objetivos do enredo como entidades do núcleo com identidade estável', 'objetivo referenciado por id em todos os módulos | encerrado pode sair da RAM sem quebrar referência', 4],
    ['mapa de fontes atualizado e sem duplicado não medido', 'AUDITORIA_ESTADO.md sem linha "não medido" | teste adversarial do BUG-032 cobre todos os fatos', 2],
  ] },
  'P03-D': { teste: 'tests/integracao/simulacao.test.js', itens: [
    ['mundo executa os verbos pela linguagem de ações', 'mundo.js chama executarAcao em vez de efeitos próprios | A/B com o mesmo avaliador não piora', 5, ['P03-B-01']],
    ['regras de corpo: ferimento, cura no tempo, fome e sono', 'ferimento tem gravidade e cura por dias | fome e sono sobem com o tempo e mudam ações possíveis', 4, []],
    ['regras de recursos e economia abstrata', 'dinheiro e bens por entidade, trocas só por operadores | soma conservada em compra/venda', 3, []],
    ['sistemas de poder declarativos por universo', 'energia amaldiçoada (jujutsu) e o sistema de ilhas-de-sal como regras de pacote | custo, limite e falha', 4, []],
    ['níveis de detalhe da simulação', 'entidade fora de cena simulada em nível agregado | ao reentrar em cena o estado detalhado é coerente com o agregado', 4, [2, 3]],
    ['cosmologia e dimensões (regras por universo)', 'universo declara leis (gravidade, magia, tecnologia) e o validador recusa ação que as viola', 3, [4]],
  ] },
  'P03-E': { teste: 'tests/integracao/espaco-tempo.test.js', itens: [
    ['hierarquia espacial (universo → cômodo) no núcleo', 'lugar tem pai | estar no cômodo implica estar no edifício e na cidade', 3],
    ['conexões, rotas e tempo de viagem', 'caminho mínimo entre lugares | viagem consome o tempo da rota e o meio de transporte muda a duração', 3],
    ['calendário e relógio por universo com tempo absoluto', 'instante absoluto conversível em data do calendário | taxas temporais diferentes entre universos', 3, [1]],
    ['percepção espacial: visibilidade e alcance auditivo', 'testemunha só quem está ao alcance | porta fechada bloqueia visão', 3, [1, 2]],
    ['prazos, compromissos e efeitos temporários', 'efeito expira no instante certo | prazo vencido gera evento', 2, [3]],
    ['custo e duração dos operadores consumidos pelo tempo e pela energia', 'executar operador com duração avança o relógio da cena | energia do agente cai pelo custo', 3, [3]],
    ['tempo da história separado do tempo do discurso', 'flashback e elipse não mudam o instante da fábula | ordem narrativa ≠ ordem cronológica nos metadados', 3, [3]],
  ] },
  'P03-F': { teste: 'tests/integracao/inferencia.test.js', itens: [
    ['regras de produção com encadeamento para frente', 'fato novo dispara regras até o ponto fixo | limite de iterações e detecção de ciclo', 3],
    ['encadeamento para trás para perguntas', '"quem pode saber X?" respondido com a cadeia de justificativas', 3, []],
    ['justificativa, premissas e dependências em cada inferência', 'toda conclusão tem premissas consultáveis | conclusão sem premissa é recusada', 2, [1]],
    ['manutenção de verdade: retirar premissa retira conclusões', 'desmentir uma premissa derruba as conclusões dependentes e só elas', 3, [3]],
    ['distinção fato confirmado, inferência, hipótese e possibilidade', 'cada proposição tem estatuto | crítico não trata hipótese como fato', 2, [3]],
  ] },
  'P03-G': { teste: 'tests/integracao/fluxo-invertido.test.js', itens: [
    ['cena planejada como eventos antes de qualquer frase', 'plano de cena = lista de eventos validados pelo núcleo | nenhuma frase gera evento novo', 5],
    ['realização textual a partir dos eventos planejados', 'cada frase aponta o evento que realiza | eventos sem frase marcados como elípticos', 5],
    ['verificação de correspondência texto × eventos', 'texto que contradiz evento é rejeitado | relatório de cobertura por cena', 3],
    ['A/B da inversão contra o fluxo atual', 'nota nova e multidimensional não pioram | custos registrados', 2],
  ] },
  // ── P04: memória e conhecimento
  'P04-A': { teste: 'tests/integracao/memoria-camadas.test.js', itens: [
    ['contrato de cada uma das 15 camadas de memória', 'cada camada declara função, retenção, recuperação e contrato | validador recusa camada incompleta', 2],
    ['memória de trabalho e curto prazo separadas da episódica', 'capacidade limitada da memória de trabalho | decaimento próprio', 3],
    ['memória prospectiva (intenções futuras)', 'intenção com gatilho dispara no contexto certo | não envelhece antes do prazo', 3, []],
    ['memória procedural (como fazer)', 'habilidade praticada reduz custo do operador | esquecimento lento', 2, []],
    ['esquecimento psicológico sem apagar a realidade', 'personagem esquece, núcleo e registros de continuidade mantêm o fato', 2, []],
  ] },
  'P04-B': { teste: 'tests/integracao/recuperacao-hibrida.test.js', itens: [
    ['expansão por sinônimos e hiperônimos do OpenWordNet-PT', 'consulta "arma" recupera episódio com "espada" | profundidade e orçamento limitados', 3],
    ['recuperação por entidade, predicado e papel temático', 'consulta estruturada (quem deu o quê a quem) recupera sem palavra em comum', 3, []],
    ['propagação de ativação no grafo causal', 'causa distante de um evento recuperado entra no conjunto | limite de passos', 3, []],
    ['fusão híbrida calibrada', 'pesos normalizados e calibrados com consultas rotuladas | MRR melhor que só léxico', 3, [1, 2, 3]],
    ['canais obrigatórios: compromissos, prazos, promessas, segredos', 'nunca dependem do ranking | aparecem mesmo com nota lexical zero', 2, []],
  ] },
  'P04-C': { teste: 'tests/integracao/consolidacao.test.js', itens: [
    ['resumo estruturado por cena e capítulo', 'acontecimentos, mudanças, conhecimentos e pendências com referência aos eventos', 3],
    ['consolidação em arco, saga e obra', 'resumo de nível acima construído dos de baixo | referências preservadas', 3],
    ['resumo não substitui fato necessário à continuidade', 'apagar episódios consolidados não muda consultas de continuidade', 2],
  ] },
  'P04-D': { teste: 'tests/integracao/epistemologia.test.js', itens: [
    ['informação com fonte, evidência, confiança, data e método', 'cada saber do núcleo tem os campos | validador do contrato', 2],
    ['crença, suspeita, hipótese, rumor e mentira distintos', 'rumor propagado perde confiança | mentira não muda a verdade', 3],
    ['revisão de crença com histórico', 'evidência contrária reduz confiança e registra a revisão', 3],
    ['personagem não usa o que não sabe', 'crítico epistemológico acusa fala com conhecimento não adquirido | invariante em teste de propriedade', 3, [1]],
  ] },
  'P04-E': { teste: 'tests/integracao/memoria-leitor.test.js', itens: [
    ['modelo do leitor: fatos conhecidos, sugeridos, pistas e perguntas', 'cada informação narrada registra o que o leitor passou a saber', 3],
    ['repetição de informação sem finalidade detectada', 'reexplicar fato já narrado sem função é penalizado', 2],
    ['informação esquecível e recontextualização', 'fato de 300 capítulos atrás é relembrado antes de ser usado', 3],
  ] },
  // ── P05: agentes
  'P05-A': { teste: 'tests/integracao/bdi.test.js', itens: [
    ['ciclo BDI completo por agente', 'perceber → crenças → desejos → intenções → plano → ação → observação | cada passo registrado', 4],
    ['protagonista sob o mesmo ciclo', 'escolhas do protagonista saem do BDI, com o enredo como pressão e não roteiro | A/B não piora', 5, ['P01-BUG-023']],
    ['intenção persistente com compromisso e abandono justificado', 'intenção só é abandonada por razão registrada', 2],
  ] },
  'P05-B': { teste: 'tests/integracao/goap.test.js', itens: [
    ['GOAP sobre os operadores da linguagem de ações', 'planos com operadores declarativos e estado do núcleo | sem variáveis do piloto', 4],
    ['A* com heurística admissível, memoização e poda', 'plano ótimo em custo nos casos de teste | limite de nós respeitado', 3],
    ['metas concorrentes e planos interrompidos', 'meta mais urgente interrompe plano e o retoma depois', 3],
    ['planos não escritos como sequência', 'agente acha cadeia de 4+ operadores nunca escrita no código', 2],
  ] },
  'P05-C': { teste: 'tests/integracao/psicologia.test.js', itens: [
    ['camadas psicológicas separadas (temperamento a vieses)', 'cada camada tem estado próprio e muda em escala de tempo própria', 3],
    ['traços influenciam decisão, fala e estratégia', 'mesmo cenário com traços diferentes → decisões diferentes, explicadas', 3],
    ['conflitos internos e dilemas com resolução registrada', 'valores incompatíveis geram hesitação ou sacrifício | crítico psicológico usa o contexto', 3],
  ] },
  'P05-D': { teste: 'tests/integracao/emocoes.test.js', itens: [
    ['quatro escalas emocionais (emoção, humor, estado, personalidade)', 'intensidade, decaimento e persistência por escala | transformação lenta da personalidade', 3],
    ['avaliação OCC com expectativa, controle e responsabilidade', 'mesmo evento → emoções diferentes conforme expectativa e culpa atribuída', 3],
    ['regulação emocional por personagem', 'personagem com autocontrole alto reprime e acumula tensão', 2],
  ] },
  'P05-E': { teste: 'tests/integracao/teoria-mente.test.js', itens: [
    ['crenças de segunda ordem com profundidade configurável', 'A acredita que B acredita X | profundidade 2 por padrão, custo limitado', 3],
    ['teoria da mente escolhe o que dizer', 'personagem oculta o que acha que o outro não sabe | mente quando lhe convém', 3],
    ['crença falsa sobre crença alheia', 'erro de teoria da mente gera mal-entendido narrável', 2],
  ] },
  'P05-F': { teste: 'tests/integracao/relacoes.test.js', itens: [
    ['dimensões relacionais completas (afeto a reputação)', '19 dimensões direcionais | cada mudança com causa', 3],
    ['percepção da relação diferente da realidade', 'A acha que B confia nele; B não confia | ambos registrados', 2],
    ['eventos transformadores e evolução gradual', 'traição muda confiança de uma vez | convivência muda devagar', 2],
  ] },
  'P05-G': { teste: 'tests/integracao/coletivos.test.js', itens: [
    ['agente coletivo com liderança, membros e hierarquia', 'organização decide por regra própria (líder, voto, conselho)', 4],
    ['recursos, territórios e reputação do coletivo', 'operadores de organização mudam esses estados | soma coerente com membros', 3],
    ['divergência interna e troca de liderança', 'facção interna pode derrubar o líder com causa registrada', 3],
  ] },
  'P05-H': { teste: 'tests/integracao/fora-de-cena.test.js', itens: [
    ['fila de acontecimentos agendados fora de cena', 'evento agendado acontece no instante certo sem o protagonista', 3],
    ['simulação agregada de populações', 'custo constante por capítulo independentemente da população', 3],
    ['reativação coerente de entidades', 'ao voltar à cena, a entidade mostra o que aconteceu enquanto esteve fora', 2],
  ] },
  'P05-I': { teste: 'tests/integracao/progressao.test.js', itens: [
    ['cadeia de aquisição rastreável por habilidade', 'cada nível de domínio aponta os eventos que o causaram', 3],
    ['ensino, prática, esquecimento e transferência', 'sem prática o domínio cai | ensino transfere parte', 3],
    ['progressão econômica, social e política', 'riqueza, posto e influência mudam só por eventos', 2],
  ] },
  // ── P06: planejamento e causalidade
  'P06-A': { teste: 'tests/integracao/htn.test.js', itens: [
    ['níveis obra → beat com objetivos, restrições e conclusão', 'cada nível tem contrato | validador', 3],
    ['refinamento progressivo com horizonte móvel', 'só os próximos N capítulos ficam detalhados | custo constante por capítulo', 4],
    ['métodos HTN alternativos por tarefa narrativa', 'falha de um método escolhe outro | registro do porquê', 3],
  ] },
  'P06-B': { teste: 'tests/integracao/ipocl.test.js', itens: [
    ['intenção do autor separada da do personagem', 'acontecimento desejado pelo autor só ocorre se algum agente tiver motivo | senão replaneja', 4],
    ['quadros de intenção (IPOCL) com justificativa de ação voluntária', 'toda ação voluntária aponta a intenção do agente que a explica', 3],
  ] },
  'P06-C': { teste: 'tests/integracao/grafo-causal.test.js', itens: [
    ['tipos de ligação causal (causa, motivação, condição, correlação…)', 'cada aresta tipada | coincidência não vira causa', 3],
    ['as sete perguntas de um acontecimento respondíveis', 'por quê, quem, condições, objetivo, mudança, efeitos e consequências por consulta', 3],
  ] },
  'P06-D': { teste: 'tests/integracao/cascata.test.js', itens: [
    ['propagação de consequências em várias dimensões', 'uma ação gera efeitos físicos, sociais e informacionais encadeados', 3],
    ['deduplicação, prioridade, atraso e cancelamento', 'consequência cancelada quando a causa é desfeita | sem ciclo infinito', 3],
  ] },
  'P06-E': { teste: 'tests/integracao/replanejamento.test.js', itens: [
    ['gatilhos de replanejamento (morte, fracasso, recurso, descoberta…)', 'cada gatilho da seção 59 replaneja em teste próprio', 3],
    ['plano com pré-condição falsa nunca é executado', 'invariante "planos impossíveis são rejeitados ou recalculados" em teste de propriedade', 2],
  ] },
  'P06-F': { teste: 'tests/integracao/cenas.test.js', itens: [
    ['contrato de cena completo (seção 60)', 'todos os campos | validador recusa cena sem função', 2],
    ['funções de cena (estabelecer, complicar, revelar, descansar…)', 'a função escolhe beats diferentes | cena contemplativa válida sem transformação física', 3],
    ['beats como unidade que gera texto', 'cada beat realiza ao menos um evento ou um movimento de discurso', 3],
  ] },
  // ── P07: narratologia
  'P07-A': { teste: 'tests/narratologia/arcos.test.js', itens: [
    ['arcos de vários tipos e escalas simultâneos', 'arcos pessoal, relacional, investigativo e político ativos ao mesmo tempo | identidade e estado', 3],
    ['ciclo de vida por condições (não por capítulo fixo)', 'transição de fase do arco só quando a condição narrativa vale', 3],
    ['arcos adormecidos e retomados', 'arco pausado volta com as perguntas e o estado preservados', 2],
  ] },
  'P07-B': { teste: 'tests/narratologia/diretor.test.js', itens: [
    ['28 dimensões medidas por nível narrativo', 'cada dimensão calculada de eventos e discurso, não de contagem de categoria', 4],
    ['metas por arco, gênero e cena', 'diretor compara observado × alvo em cada nível', 3],
  ] },
  'P07-C': { teste: 'tests/narratologia/ritmo.test.js', itens: [
    ['controle por erro (alvo − observado) com suavização e histerese', 'tensão segue o alvo do arco sem oscilar | sem a curva global como autoridade', 4, ['P01-BUG-033']],
    ['memória de saturação e descanso', 'após clímax, o diretor escolhe descompressão', 2],
  ] },
  'P07-D': { teste: 'tests/narratologia/suspense.test.js', itens: [
    ['suspense, curiosidade e surpresa como medidas separadas', 'surpresa = −log2 P(e|contexto) do modelo do leitor | entropia das perguntas abertas', 3],
    ['improbabilidade sem plausibilidade não é recompensada', 'evento absurdo tem surpresa alta e plausibilidade baixa → rejeitado', 2],
  ] },
  'P07-E': { teste: 'tests/narratologia/misterios.test.js', itens: [
    ['perguntas narrativas com todos os campos da seção 67', 'idade, última progressão e condições de resolução | pergunta sem progresso por muito tempo é escalada ou resolvida', 3],
    ['mistério com verdade oculta, pistas e falsas pistas justificáveis', 'revelação só depois de pistas suficientes | falsa pista tem explicação', 3],
  ] },
  'P07-F': { teste: 'tests/narratologia/preparacao.test.js', itens: [
    ['preparações persistentes consultadas na memória', 'pagamento de preparação de 1.000 capítulos atrás com janela de memória', 3, ['P04-B']],
    ['janela narrativa e alternativas de resolução', 'preparação expira ou é paga | nunca some calada', 2],
  ] },
  'P07-G': { teste: 'tests/narratologia/temas.test.js', itens: [
    ['tema principal e motivos influenciam escolhas', 'candidato alinhado ao tema ganha peso | sem menção forçada', 3],
    ['paralelismos e contrastes entre arcos', 'detecção de paralelo estrutural entre dois arcos', 3],
  ] },
  // ── P08: discurso
  'P08-A': { teste: 'tests/integracao/fabula-discurso.test.js', itens: [
    ['ordem, duração e frequência separadas da fábula', 'mesmos eventos narrados em ordem e duração diferentes sem mudar a história', 3],
    ['narrar o mesmo acontecimento por duas perspectivas', 'duas versões, mesma fábula, focalizações diferentes', 3],
  ] },
  'P08-B': { teste: 'tests/integracao/plano-discursivo.test.js', itens: [
    ['relações retóricas decidem os conectivos', 'conectivo sai da relação (causa → "porque") | contraste sem relação é erro', 3],
    ['progressão temática e informação conhecida/nova', 'frase começa pelo conhecido | transições de cena explícitas', 3],
  ] },
  'P08-C': { teste: 'tests/integracao/dramatizacao.test.js', itens: [
    ['decisão mostrar/resumir/omitir por importância', 'acontecimento importante dramatizado; trivial resumido', 3],
    ['dramatização intenção → fala → reação → mudança', 'a ofensa de Yaga vira cena com fala e reação | relação muda com causa', 4],
    ['plausibilidade pragmática das ações', 'ações sem finalidade ou fora de contexto rejeitadas (casos da seção 76)', 3, ['P01-BUG-025']],
    ['intensidade retórica com pré-condição', '"pela primeira vez" exige verificação histórica | "então tudo mudou" exige transformação', 2, ['P01-BUG-027']],
  ] },
  'P08-D': { teste: 'tests/integracao/focalizacao.test.js', itens: [
    ['primeira pessoa e terceira limitada restringem o que é dito', 'narrador limitado não revela o que o focalizador não sabe', 3],
    ['narrador não confiável com distância controlada', 'afirmação falsa do narrador marcada como crença dele no modelo do leitor', 3],
  ] },
  'P08-E': { teste: 'tests/integracao/informacao-leitor.test.js', itens: [
    ['controle do que o leitor sabe decide revelações', 'segredo só é narrado quando o plano de revelação permite', 3],
  ] },
  // ── P09: linguagem
  'P09-A': { teste: 'tests/linguistica/frames.test.js', itens: [
    ['biblioteca de frames com papéis tipados e construções', 'frame transferência da seção 83 e ao menos 100 frames | validador', 4],
    ['herança e composição de frames', 'frame especializado herda papéis | composto combina dois', 2],
  ] },
  'P09-B': { teste: 'tests/linguistica/gramatica.test.js', itens: [
    ['realização intenção → frame → sintaxe → morfologia', 'frase gerada pela gramática para os operadores da linguagem de ações', 5],
    ['subordinação, coordenação, elipse e voz passiva', 'cada construção gerada corretamente em teste próprio', 4],
    ['moldes só como fallback controlado', 'proporção de frases por gramática medida e crescente | molde não decide fato', 3],
  ] },
  'P09-C': { teste: 'tests/linguistica/morfologia.test.js', itens: [
    ['concordância e regência estruturais (não por regex)', 'acordo de gênero e número feito na árvore | corpus de casos difíceis', 3],
    ['desambiguação de sentidos com identificadores', 'banco/manga com sentido escolhido pelo contexto', 3],
  ] },
  'P09-D': { teste: 'tests/linguistica/estatistica.test.js', itens: [
    ['n-gramas com Kneser-Ney para escolher realizações', 'perplexidade menor que o modelo atual no corpus de validação', 3],
    ['gramática ponderada (PCFG) para escolher estruturas', 'escolha de estrutura pesa probabilidade | sem gerar palavras soltas', 3],
  ] },
  'P09-E': { teste: 'tests/linguistica/correferencia.test.js', itens: [
    ['Centering: escolha de pronome, nome ou sujeito oculto', 'referência ambígua evitada | epítetos repetidos penalizados', 3],
  ] },
  'P09-F': { teste: 'tests/linguistica/estilo.test.js', itens: [
    ['perfis de estilo por gênero com parâmetros', 'aventura × contemplativo diferem em tamanho de frase, diálogo e descrição medidos', 3],
    ['estilo como preferência, não cota', 'perfil não força preencher categoria sem função', 2],
  ] },
  'P09-G': { teste: 'tests/linguistica/diversidade.test.js', itens: [
    ['repetição semântica por nível (ação, cena, conflito, arco)', 'assinaturas e hashes estruturais por nível | repetição intencional marcada não é penalizada', 3],
    ['recuperar a perda de diversidade da v4.8', 'diversidade ≥ v4.7 no A/B sem reverter a correção de identidade', 2, []],
  ] },
  // ── P10: diálogo
  'P10-A': { teste: 'tests/integracao/conversa.test.js', itens: [
    ['estado de conversa com proposições e questões abertas', 'conversa guarda assunto, perguntas e respostas anteriores', 3],
    ['resposta sobre o conteúdo perguntado', 'pergunta de lugar recebe lugar, recusa, mentira coerente ou pedido de esclarecimento', 4, ['P01-BUG-026']],
  ] },
  'P10-B': { teste: 'tests/integracao/atos-fala.test.js', itens: [
    ['26 atos de fala com conteúdo, intenção e efeitos', 'cada ato muda estado (promessa cria compromisso, ameaça cria medo)', 4],
    ['pares adjacentes e reparação conversacional', 'mal-entendido gera pedido de esclarecimento', 2],
  ] },
  'P10-C': { teste: 'tests/integracao/subtexto.test.js', itens: [
    ['literal × intenção × emoção demonstrada', 'evasiva e ironia geradas pela teoria da mente', 3],
    ['silêncio e comunicação não verbal com significado', 'silêncio registrado como ato com efeito', 2],
  ] },
  'P10-D': { teste: 'tests/integracao/voz.test.js', itens: [
    ['perfil linguístico por personagem', 'formalidade, vocabulário e extensão medidos e distintos', 3],
    ['voz se adapta a interlocutor e emoção', 'mesmo personagem fala diferente com superior e com amigo | sem bordão repetido', 3],
  ] },
  // ── P11: crítica e revisão
  'P11-A': { teste: 'tests/integracao/criticos.test.js', itens: [
    ['críticos devolvem evidência estruturada (seção 97)', 'código, severidade, entidade, evento, trecho, confiança, cobertura', 3],
    ['críticos semânticos sem regex de superfície', 'falso positivo da folha seca/terra molhada não ocorre | escopo por entidade', 3],
  ] },
  'P11-B': { teste: 'tests/integracao/cobertura.test.js', itens: [
    ['válido/inválido/desconhecido/não aplicável em todos os críticos', 'sem dados → desconhecido, nunca nota máxima', 2],
  ] },
  'P11-C': { teste: 'tests/integracao/multiobjetivo.test.js', itens: [
    ['seleção lexicográfica: restrições antes de preferências', 'estilo excelente não compensa contradição grave', 3],
    ['fronteira de Pareto entre candidatos válidos', 'candidato dominado nunca escolhido', 2],
  ] },
  'P11-D': { teste: 'tests/integracao/reescrita.test.js', itens: [
    ['revisão discursiva (ordem, foco, transições)', 'parágrafo reordenado melhora coesão medida', 3],
    ['revisão dramática e estrutural com replanejamento', 'editor rejeita cena e pede novo plano', 4],
  ] },
  'P11-E': { teste: 'tests/integracao/confirmar-apos-validar.test.js', itens: [
    ['confirmação só depois da revisão', 'eventos confirmados apenas após validar o texto revisado', 3, ['P01-BUG-020']],
    ['limite de revisão sem aceitar contradição', 'fim do orçamento com contradição → replaneja, não confirma', 2],
  ] },
  'P11-F': { teste: 'tests/integracao/calibracao.test.js', itens: [
    ['calibração com textos reais, não só estragos', 'conjunto de validação com prosa humana | pesos de naturalidade e diálogo revistos', 3],
  ] },
  // ── P12: criatividade
  'P12-A': { teste: 'tests/integracao/situacoes.test.js', itens: [
    ['situação = agentes + objetivos + recursos + restrições + conflito', 'situação composta gera cena válida | sem sequência pronta', 3],
  ] },
  'P12-B': { teste: 'tests/integracao/operadores-criativos.test.js', itens: [
    ['15 operadores criativos sobre estruturas semânticas', 'inversão, analogia e transferência estrutural geram situações novas e válidas', 4],
  ] },
  'P12-C': { teste: 'tests/integracao/conceitos.test.js', itens: [
    ['conceito novo integrado à ontologia e à memória', 'técnica nova tem regras, limites e entra no grafo | esquema declarativo', 3],
  ] },
  'P12-D': { teste: 'tests/integracao/exploracao.test.js', itens: [
    ['softmax estável com temperatura e invalidez zerada', 'NaN, infinito e negativos tratados | inválido com probabilidade 0', 2],
  ] },
  // ── P13: universalização
  'P13-A': { teste: 'tests/integracao/sem-piloto.test.js', itens: [
    ['elenco livre (sem papéis G/M/B/A obrigatórios)', 'universo com duas protagonistas e sem mentor gera obra válida', 5, ['P01-BUG-024']],
    ['enredo genérico sem nomes do piloto no núcleo', 'grep sem "jujutsu"/"Gojo" em enredo.js e obra.js', 4],
  ] },
  'P13-B': { teste: 'tests/integracao/pacotes.test.js', itens: [
    ['pastas generos/, premissas/, sistemas/ e estilos/', 'composição declarativa de universo + gênero + premissa + sistema', 3],
  ] },
  'P13-C': { teste: 'tests/integracao/premissas.test.js', itens: [
    ['importação de premissa em JSON validada', 'campos desconhecidos apontados | obra gerada a partir da premissa', 3],
    ['texto livre interpretado dentro da cobertura', 'o que não foi entendido é listado, não inventado', 3],
  ] },
  'P13-D': { teste: 'tests/integracao/multiverso.test.js', itens: [
    ['inventário e objetivos importados influenciam cenas', 'item trazido de outro universo é usado em decisão', 3, ['P01-BUG-022']],
    ['compatibilidade e conversão entre universos', 'recurso incompatível convertido ou bloqueado com regra', 3],
  ] },
  'P13-E': { teste: 'tests/integracao/canone.test.js', itens: [
    ['eventos canônicos com dependências', 'alterar evento canônico recalcula dependentes | grau de fidelidade configurável', 4, ['P01-BUG-028']],
  ] },
  // ── KB: bases de conhecimento
  'KB-A': { teste: 'tests/integracao/bases.test.js', itens: [
    ['inventário das bases com origem, licença e cobertura', 'cada arquivo de lexico/ com origem, licença, tamanho e uso no motor', 2],
  ] },
  'KB-B': { teste: 'tests/integracao/bases.test.js', itens: [
    ['valência e frames verbais a partir das bases existentes', 'verbos mais usados com valência e regência', 3],
  ] },
  'KB-C': { teste: 'tests/integracao/bases.test.js', itens: [
    ['relações conceituais integradas à recuperação e à desambiguação', 'cobertura medida por conceito usado na geração', 3],
  ] },
  'KB-D': { teste: 'tests/integracao/bases.test.js', itens: [
    ['bibliotecas de situações, conflitos e dilemas com pré-condições', 'entradas com parâmetros, efeitos e função narrativa | não são frases prontas', 3],
  ] },
  'KB-E': { teste: 'tests/integracao/bases.test.js', itens: [
    ['pipeline importar → validar → deduplicar → indexar → versionar', 'reconstrução das bases reproduzível com hash', 3],
  ] },
  // ── P14: aprendizado
  'P14-A': { teste: 'tests/integracao/aprendizado.test.js', itens: [
    ['bandits e atualização bayesiana de estratégias', 'estratégia melhor medida ganha frequência | exploração limitada', 3],
  ] },
  'P14-B': { teste: 'tests/integracao/aprendizado.test.js', itens: [
    ['aprendizado separado por obra, estilo, personagem e usuário', 'preferência do usuário não contamina o global', 2],
  ] },
  'P14-C': { teste: 'tests/integracao/aprendizado.test.js', itens: [
    ['parâmetros versionados e congeláveis', 'versão congelada reproduz obra antiga byte a byte', 2],
  ] },
  // ── P15: engenharia
  'P15-A': { teste: 'tests/integracao/arquitetura.test.js', itens: [
    ['obra.js dividido por responsabilidade com contratos', 'nenhum arquivo do motor acima de 60 KB | módulos conversam por contratos', 5],
    ['tipos formais (seção 120) em JSDoc com validação', 'WorldState, NarrativeEvent, ScenePlan… validados em tempo de teste', 3],
  ] },
  'P15-B': { teste: 'tests/propriedades/matematica.test.js', itens: [
    ['auditoria de todas as fórmulas listadas na seção 121', 'cada fórmula documentada com hipóteses | testes de extremos', 3],
  ] },
  'P15-C': { teste: 'tests/regressao/determinismo.test.js', itens: [
    // v4.51: caminho A escolhido pelo autor — separar, na prosa, o que acontece da forma de dizer. Medido na v4.51: com o
    // roteiro de ações por cena, ainda divergem a estrutura da cena, as consequências das falas e o enredo (ver PROGRESSO).
    ['RNG separado por subsistema com semente derivada da decisão', 'outra semente só da prosa (sementeLinguagem) não muda os eventos | hash dos eventos igual | A/B não piora', 4, ['P15-C-02', 'P15-C-03', 'P15-C-04', 'P15-C-05']],
    ['roteiro de ações do mundo por cena e geradores por subsistema', 'com decisaoSeparada, toda ação do mundo sai do roteiro da cena | a prosa não inventa ação do mundo | sem a opção, texto idêntico', 3, []],
    ['estrutura da cena decidida fora da prosa (lugar, companhia, saltos de tempo, cenas extras)', 'mesma sequência de cenas, lugares, companhias e dias com outra semente da prosa', 4, [2]],
    ['consequências das falas decididas pela cena (o que se aprende, como a relação muda)', 'saber e mudar_relacao iguais com outra semente da prosa', 5, [3]],
    ['objetivos, escolhas e consequências do enredo independentes da prosa', 'objetivo, escolher, consequencia e resolver_cena iguais com outra semente da prosa', 4, [4]],
  ] },
  'P15-D': { teste: 'tests/escala/combinatoria.test.js', itens: [
    ['orçamentos adaptativos por subsistema com comportamento seguro', 'orçamento estourado degrada com registro, nunca trava ou corrompe', 3],
  ] },
  'P15-E': { teste: 'tests/escala/paralelismo.test.js', itens: [
    ['avaliação de candidatos em workers determinística', 'resultado igual com 1 e N workers | desempate determinístico', 3],
  ] },
  'P15-F': { teste: 'tests/integracao/observabilidade.test.js', itens: [
    ['rastreio frase → sintaxe → evento → intenção → arco', 'qualquer frase leva à decisão que a gerou', 3],
    ['inspetor de mundo, agentes e candidatos no site', 'painel mostra estado e rejeições de um capítulo', 3],
  ] },
  // ── P18: agência motivacional unificada (seções 144–153)
  'P18-A': { teste: 'tests/agencia/motivos.test.js', itens: [
    ['catálogo de fontes motivacionais com definição operacional', '19 fontes (necessidade, desejo, dever, missão, benevolência, reciprocidade, lealdade, honra, justiça, medo, impulso, hábito/compulsão, coerção, curiosidade, ideologia, emoção, norma, interesse, prazer) com gatilho, intensidade, decaimento e satisfação | em dados, extensível por universo', 3],
    ['critérios de avaliação separados das fontes', 'custo-benefício, sucesso, risco, urgência, viabilidade, identidade, moral, reputação, oportunidade, custo de oportunidade, reversibilidade, confiança | cada critério devolve nota e explicação', 3, []],
    ['impulso, hábito e compulsão como fontes explícitas', 'ação impulsiva registrada com fonte e gatilho | o crítico psicológico aceita a ação contra o traço quando a fonte explica', 2],
  ] },
  'P18-B': { teste: 'tests/agencia/porques.test.js', itens: [
    ['toda intenção voluntária com cadeia de motivos até a raiz', 'raiz em valor, identidade, necessidade básica, instinto ou pressão externa | invariante: zero ações voluntárias sem cadeia; sem ciclos', 4],
    ['níveis SER a AÇÃO para todos os agentes de qualquer universo', 'perfis motivacionais gerados para elencos que não são o do piloto | motivos.js sem dependência de PERFIS fixos', 3],
    ['consultas por quê e para quê ligadas ao grafo causal', 'porQue(ação) devolve a cadeia em níveis | o narrador revela o motivo só quando serve à cena (subtexto); proporção de ações com motivo explicado medida e limitada', 2],
  ] },
  'P18-C': { teste: 'tests/agencia/objetivos-duraveis.test.js', itens: [
    ['durabilidade e mutabilidade dos objetivos', 'momentâneo, temporário, duradouro, permanente × imutável, revisável, condicional | permanente só muda por acontecimento transformador com causa; temporário expira com a condição', 3],
    ['reavaliação contínua com compromisso e custo de abandono', 'reavalia a cada acontecimento relevante, pelos critérios | troca só além do limiar (que depende de traços); cada reavaliação registrada', 3],
    ['transformações de objetivo com motivo', 'substituir, generalizar, especializar, adiar, delegar, abandonar | cada uma com acontecimento e motivo', 2],
  ] },
  'P18-D': { teste: 'tests/agencia/deliberacao.test.js', itens: [
    ['deliberador único para personagem, criatura, coletivo e narrador', 'fontes → opções → critérios → escolha com explicação e sacrifício | decidirArco, deliberarCena e o diálogo passam por ele', 5, []],
    ['psicologia multicamadas decidindo na geração', 'traços, valores, vieses e conflito interno de psicologia.js entram nas decisões da obra | A/B melhorar sem piorar', 4],
    ['restrições duras antes de preferências', 'opção que viola dever absoluto nunca vence por pontos | empate de critérios vira dilema registrado', 2],
    ['planejador de metas, HTN e replanejamento na geração', 'planos dos agentes pelo A* de metas e HTN existentes | falha de plano dispara replanejamento registrado', 4],
  ] },
  'P18-E': { teste: 'tests/agencia/acordos.test.js', itens: [
    ['acordo como entidade do núcleo', 'partes, prestações, contrapartidas, prazo, garantias, testemunhas e estado | pendência de acordo no canal obrigatório da memória', 3, []],
    ['avaliação do acordo por valor esperado e reavaliação', 'A ajuda B por troca só se compensa, ou se outra fonte basta | reavalia a cada acontecimento relevante', 3],
    ['negociação com propostas e concessões', 'ofertas registradas em sequência, usando o que cada um acha que o outro quer | sem acordo quando as zonas não se cruzam', 3],
    ['quebra e traição com consequência', 'quebra muda confiança, dívida e reputação com causa | terceiros que sabem ajustam', 2],
  ] },
  'P18-F': { teste: 'tests/agencia/mente-motivacional.test.js', itens: [
    ['crença sobre desejos e motivos alheios', 'A acredita que B quer X porque Y, em segunda ordem (máximo 3) | erro de leitura de motivo vira conflito narrável', 3, []],
    ['teoria da mente decidindo falas e mentiras na geração', 'diálogo da obra consulta teoria-mente.js para ocultar, revelar e mentir | A/B', 3],
    ['persuasão e coerção mudam motivos alheios', 'argumento, oferta, ameaça e chantagem com sucesso por traços, relação e crença | o coagido age com a fonte coerção', 3],
  ] },
  'P18-G': { teste: 'tests/agencia/narrador-agente.test.js', itens: [
    ['objetivos do diretor dramático sobre a experiência do leitor', 'clareza, tensão, curiosidade, empatia, surpresa justa, pagamento, tema, ritmo e voz com prioridade | restrições de coerência nunca quebradas; conflito entre objetivos resolvido pelo deliberador', 3, []],
    ['as 8 funções do narrador escolhidas por deliberação', 'representar, expor, enunciar, descrever, interiorizar, estruturar, focalizar e avaliar por objetivo, não por sorteio | distribuição explicável por capítulo; A/B', 4],
    ['nenhuma ação forçada sem motivo', 'acontecimento pedido pelo autor sem motivo é adiado ou motivado antes | contagem de ações forçadas = 0 no benchmark', 3],
  ] },
  'P18-H': { teste: 'tests/agencia/coletivos.test.js', itens: [
    ['coletivos decidindo na geração', 'organizações e facções decidem pela regra (líder, voto, conselho) em cena e fora de cena | votos e causas registrados; A/B', 4, []],
    ['motivos coletivos e conflito membro × grupo', 'missão, interesse e ideologia do grupo | membro age contra o grupo só com motivo mais forte', 3],
  ] },
  'P18-I': { teste: 'tests/agencia/perfil.test.js', itens: [
    ['registro de atributos em famílias, declarado em dados', 'de 60 a 120 dimensões iniciais (traços, valores, necessidades, desejos, medos, hábitos, competências, crenças centrais, papéis, estilos), extensível por gênero | cada uma com efeito causal declarado; ablação mostra o efeito; dimensão sem efeito é recusada', 5, []],
    ['ficha de agente em JSON com esquema e arquétipos', 'ficha mínima gera agente completo | campo errado recusado com motivo', 3],
    ['evolução de atributos unificada no registro', 'toda mudança de atributo com acontecimento causa', 2],
  ] },
  'P18-J': { teste: 'tests/agencia/json-ao-livro.test.js', itens: [
    ['premissa e fichas em JSON geram obra completa em outro gênero', 'premissa de exemplo de gênero diferente do piloto gera livro inteiro sem código novo | relatório dos motivos de cada virada', 5, []],
    ['exportação anotada para pós-edição com IA', 'texto + anotações alinhadas frase a frase (acontecimento, intenção, cadeia de motivos, função do narrador, quem sabe) | formato documentado', 3, []],
    ['benchmark de agência', 'ações sem motivo, incoerência, acordos sem desfecho, objetivos esquecidos, motivo citado contra o estado | métricas + avaliação humana h1', 3],
    ['verificação de fidelidade da pós-edição por IA', 'texto revisado analisado de volta e comparado com as anotações (acontecimentos, nomes, quem sabe o quê, vivos, lugares) | divergência listada com a frase', 3, [2]],
  ] },
  'P18-K': { teste: 'tests/agencia/dramaturgia.test.js', itens: [
    ['conflito nasce de objetivos incompatíveis, com apostas ditas antes', 'conflitos entre agentes, internos e contra o mundo detectados pelos objetivos | cada tentativa com aposta (o que se perde) anterior a ela', 4, []],
    ['escalada por tentativa e desfecho', 'sim, não, sim mas, não e pior distribuídos pelo estado do arco | obstáculos e apostas crescem até a crise', 3],
    ['viradas por condição e clímax pela escolha do protagonista', 'incidente, ponto de não retorno, ponto médio, reversão, reconhecimento, crise e clímax por condição | clímax resolvido por escolha e preparação, coincidência só contra o protagonista', 4],
    ['cena e sequela', 'cena (objetivo, conflito, desfecho) alterna com sequela (reação, dilema, decisão) | a decisão vira o objetivo da cena seguinte', 3, [1]],
    ['arco interno para qualquer universo', 'quer × precisa e crença falsa → verdade gerados para elencos fora do piloto | a crise testa a crença', 3, ['P18-B']],
    ['oposição com agência', 'antagonistas e rivais com objetivos e planos próprios que avançam fora de cena | a oposição reage ao que o protagonista faz', 3, [1]],
    ['investimento do leitor e surpresa justa', 'desejo compreensível, vulnerabilidade e competência medidos | surpresa justificável olhando para trás; previsibilidade medida', 3, [3]],
    ['subtramas entrelaçadas que convergem', 'subtramas comentam a principal por paralelo ou contraste | convergem no clímax', 3, [3]],
  ] },
  // ── P16: testes
  'P16-A': { teste: 'tests/propriedades/invariantes.test.js', itens: [
    ['as 18 invariantes da seção 127 em testes de propriedade', 'cada invariante com gerador de casos', 4],
    ['fuzzing do núcleo e da linguagem de ações', 'sequências aleatórias de operadores nunca violam invariantes', 3],
  ] },
  'P16-B': { teste: 'tests/linguistica/corpus.test.js', itens: [['corpus de casos linguísticos difíceis', 'concordância, regência, crase e colocação com casos rotulados', 3]] },
  'P16-C': { teste: 'tests/narratologia/dramaturgia.test.js', itens: [['testes de arco, clímax e pagamento', 'casos da seção 130 automatizados', 3]] },
  'P16-D': { teste: 'tests/persistencia/corrupcao.test.js', itens: [['corrupção e recuperação de salvos e frio', 'arquivo truncado, hash errado e versão errada tratados', 3]] },
  'P16-E': { teste: 'tests/escala/progressivo.test.js', itens: [['escala 10 → 100.000 capítulos em modo semântico', 'tabela de tempo e memória por escala | maior teste registrado', 4]] },
  'P16-F': { teste: 'tests/longa-duracao/memoria-longinqua.test.js', itens: [['cenário da seção 129 (promessa no cap. 1 paga no 50.000)', 'decisão no fim depende dos fatos antigos | verificado', 4]] },
  'P16-G': { teste: 'tests/integracao/multiverso.test.js', itens: [['viagens com preservação de estado (seção 111)', 'identidade, inventário, ferimentos e promessas preservados após 10 viagens', 3]] },
  'P16-H': { teste: 'tests/regressao/benchmark-literario.test.js', itens: [['benchmark literário com prosa humana de referência', 'faixas humanas por medida | relatório comparativo por versão', 3]] },
  'P16-I': { teste: 'tests/longa-duracao/cem-mil.test.js', itens: [['100.000+ capítulos com amostragem integral', 'semântico completo + capítulos amostrados realizados por inteiro | impedimentos registrados', 5]] },
  // ── P17: auditoria final
  'P17-A': { teste: 'tests/integracao/ablacao.test.js', itens: [['ablação de cada subsistema mostra influência real', 'desligar subsistema muda a medida que ele deveria mudar', 4]] },
  'P17-B': { teste: 'tests/integracao/grafo-tarefas.test.js', itens: [['cobertura de 100% dos requisitos com evidência', 'verificar-conclusao sem pendência', 2]] },
  'P17-C': { teste: 'tests/integracao/grafo-tarefas.test.js', itens: [['pendências finais corrigidas ou registradas', 'BLOQUEIOS.md e LIMITACOES sem item sem dono', 2]] },
  'P17-D': { teste: 'tests/integracao/grafo-tarefas.test.js', itens: [['relatório final com números reproduzíveis', 'RELATORIO_FINAL.md com comandos que reproduzem cada número', 2]] },
};

/** Prioridade por fase (seção 6): P0 corrige base; P1 integra inteligência; P2 amplia. */
export const PRIORIDADE = { P00: 'P0', P01: 'P0', P02: 'P0', P03: 'P0', P04: 'P1', P05: 'P1', P06: 'P1', P07: 'P1', P08: 'P1', P15: 'P1', P16: 'P1', P09: 'P2', P10: 'P2', P11: 'P1', P12: 'P2', P13: 'P1', KB: 'P2', P14: 'P2', P17: 'P0', P18: 'P0' };
// reavaliação 2026-12-17: o que decide se o livro parece um livro sobe de prioridade (sobrepõe a da fase)
export const PRIORIDADE_MACRO = { 'P07-A': 'P0', 'P07-B': 'P0', 'P07-C': 'P0', 'P07-D': 'P0', 'P07-E': 'P0', 'P07-F': 'P0', 'P07-G': 'P0', 'P12-A': 'P0' };
