# Progresso da implementação da especificação mestra (v4.0 → v6.0+)

O estado autoritativo é `GRAFO_TAREFAS.json` (146 tarefas) e `REQUISITOS.json` (194 requisitos). Os números abaixo saem de `tools/desenvolvimento/calcular-progresso.mjs`; progresso é contado por **requisito satisfeito**, não por tarefa marcada.

## Incremento 3 · 2026-12-13 · v4.3.0 · Checkpoint completo (BUG-030, P02-D) e janela do histórico (P02-B parcial)

**Tarefas:** P01-BUG-030 **concluída**; P02-D validada (fecha quando P02-B fechar); P15-C implementada (geradores aleatórios nomeados por subsistema, com estado exportável); P02-B continua integrada, agora com a janela do histórico do núcleo; BUG-031 em implementação (continua aberto como `it.fails`, com critério real).

**Arquivos adicionados:** `engine/src/serializacao.js` (codificador de grafos de estado, pinos, fábricas de funções, checkpointer), `engine/src/estaticos.js` (dados do motor referenciados por identidade), `tests/persistencia/checkpoint.test.js`.
**Arquivos modificados:** `obra.js`, `nucleo.js`, `memoria.js`, `limites.js`, `escritor.js`, `seres.js` e todos os subsistemas com estado (`agentes`, `narrativa`, `causal`, `enredo`, `afeto`, `motivos`, `obstaculos`, `saga`, `discurso`, `dialogo`, `semantica`, `focalizacao`, `tempo`, `rede`, `metas`, `prosa`, `mundo`, `aprendizado`), site e teste do site.

**Como funciona o checkpoint:**
- Cada subsistema expõe `_estado()` (não enumerável): os contêineres que guarda no fechamento (pinos) e os escalares (`let`) por leitura/escrita. Os geradores aleatórios expõem o estado interno.
- Na criação da obra, tudo o que é alcançável pelos contêineres recebe um caminho estável. No checkpoint, esses objetos são gravados com o caminho; na retomada, o motor é construído de novo com a mesma configuração e cada um é **preenchido no lugar** — fechamentos e índices que guardaram a referência continuam válidos. Referências compartilhadas, ciclos, Map/Set, `-0`, `NaN`, `undefined` são preservados.
- Dados do motor (tabelas, léxicos, classes de seres) entram só pelo caminho e voltam como o mesmo objeto, para que contagens com chave de objeto continuem achando a chave.
- Funções criadas durante a obra (condições de objetivo, recuperação de promessas, vieses de arco, confirmação de interferências) passaram a ser **nomeadas** (fábrica + argumentos) e são recriadas na retomada. Função sem nome num objeto novo é erro com o caminho dela — nada se perde em silêncio. Um varredor procurou essas funções em 4 configurações (40, 30, 25 e 30 capítulos, checkpoint a cada 5).
- O checkpoint tem formato, versão do motor e hash; formato, versão, hash ou número de capítulos diferentes são recusados.
- `retomarObra(salvo)` usa `salvo.checkpoint` quando existe (sem regenerar nada); salvos antigos continuam retomando por regeneração com conferência de hashes.
- Site: o botão parar pede ao motor um checkpoint (opção `controle`) e o salvo no IndexedDB leva o estado completo; "Retomar" segue dele.

**Janela do histórico (BUG-031, parcial):** `limites.historicoEmMemoria = N` tira da RAM os eventos do núcleo dos capítulos anteriores aos N últimos (para o armazenamento, coleção `historico`, ou `arquivarHistorico`). Leitores incrementais usam índice absoluto; o grafo causal guarda um resumo dos eventos antigos e indexa por capítulo; snapshots do núcleo limitados a 4 (antes cresciam sem limite). Sem destino para as páginas, nada é paginado.

**Verificação:**
- Retomada idêntica à geração direta (hash de cada capítulo restante): sementes ck, s1, gojo, z, longa (5 a 30 capítulos, checkpoint no meio) e as configurações ilhas-de-sal, figurantes nomeados, leve, fechar, saga (30 capítulos, checkpoint no 17), narrador onisciente, capítulos em memória limitados; saída final da obra idêntica (fora a observabilidade).
- Texto idêntico à v4.2 em 12/12 obras (6 sementes × 2 universos, 8 capítulos); tempo 14,0 s × 14,4 s. Como o texto é o mesmo, as notas de todos os avaliadores são as mesmas: este incremento não melhora nem piora a prosa.
- Janela ligada: texto idêntico (40 capítulos; 2.151 de 2.317 eventos fora da RAM).
- 200 capítulos (modo leve): checkpoint no cap. 150 = 16,1 MB (13,5 MB com janela 10); retomar e escrever 1 capítulo ≈ 0,6 s, contra refazer 150 capítulos (≈ 13 s).

**Custos e limites, honestamente:**
- A memória ainda cresce linearmente: 0,13 MB/capítulo sem janela, 0,11 MB/capítulo com janela 10 (heap medido a cada 50 capítulos). O histórico do núcleo não era o maior consumidor. Os maiores no checkpoint de 150 capítulos com janela: relações temporais do núcleo (1,6 MB), resumo do grafo causal (1,6 MB), capítulos (1,1 MB), resumo de frases (0,8 MB), contagem de moldes (0,75 MB), contratos, objetivos e conversas (≈ 0,5 MB cada). BUG-031 segue aberto com teste que mede o crescimento do checkpoint.
- O checkpoint é completo (não incremental): cresce com a obra. Checkpoint incremental (só o que mudou) fica para P02-G.
- Consultas sobre o histórico inteiro (`historico`, `dependentesDe`, contagem de eventos por agente) passam a ver só a janela quando ela está ligada; o total de eventos por tipo continua exato.

 2026-12-13 · v4.2.0 · P01 fechada, P02 iniciada (armazenamento, índices, checkpoint do núcleo)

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
