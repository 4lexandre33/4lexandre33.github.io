# Decisões arquiteturais

1. **Grafo de tarefas gerado de uma definição em código** (`tools/desenvolvimento/definicao-grafo.mjs`). Regenerar preserva estado e evidências. Concluir exige evidência que aponta para um teste existente e todas as dependências concluídas (a ferramenta recusa).
2. **Evento inválido não entra no histórico.** A alternativa (confirmar e marcar violação) mantinha o núcleo como observador. A tentativa recusada fica em `rejeitados`, para auditoria; uma tentativa narrativamente válida que fracassa usa `{ tentativa: true }` e os efeitos de fracasso do operador.
3. **Projeção transacional só das chaves lidas** (físico e posse) em vez de clonar o estado a cada candidato: as pré-condições conhecidas só leem essas chaves, e o custo fica proporcional aos pendentes (1–3 eventos). Operadores registrados só podem usar condições que o núcleo sabe checar.
4. **Somente leitura por Proxy** no histórico, nas relações e na projeção expostos; o código interno usa os objetos crus e leituras rápidas (`totalEventos`, `eventosDesde`).
5. **Transporte:** posse física acompanha o portador. A antiga inferência "quem sai deixa para trás" contrariava a seção 19; o teste antigo foi atualizado.
6. **Sem dados não é válido:** dimensões com metadados ausentes têm cobertura < 1 e teto proporcional; a obra gerada passa todos os metadados (cobertura 1), então a nota interna das obras não muda.
7. **Teto de capítulos removido com validação** (inteiro, 1 a 10 milhões). A memória ainda cresce cerca de 1,1 MB por capítulo; obras muito longas dependem de P02 (persistência e paginação do histórico).
8. **Transação por candidato na obra**: cópia do contexto da prosa, diário de desfazer para efeitos fora do núcleo, emissões transacionais dentro do candidato e instantâneo da conversa. A auditoria de transação é o teste de aceitação (zero vazamentos).
9. **Avanço de tópico fica fora do rollback**: é decisão do discurso; o A/B mostrou perda de relevância ao restaurá-lo.
10. **Identidade de objeto = instância do mundo** (WeakMap instância → entidade), não o nome.
11. **Restrições físicas duras**: existe, portador e cabe passam a recusar o evento; posse alheia continua aviso (o enredo usa tomada de posse).
12. **Armazenamento**: IndexedDB no navegador e arquivos no Node, com cache LRU; OPFS e SQLite WASM avaliados e não adotados agora (sem ganho de função sobre IndexedDB para chave-valor; custo de dependência e tamanho).
13. **Checkpoint em camadas**: começa pelo núcleo (autoritativo e serializável); os demais subsistemas da obra (agentes, memória, narrativa, enredo, prosa) ainda vivem em closures e precisam de exportar/restaurar próprios para eliminar a retomada por regeneração (BUG-030).
14. **Checkpoint por preenchimento no lugar** em vez de reescrever cada subsistema como dados puros: cada um expõe seus contêineres; a retomada reconstrói o motor e preenche os mesmos objetos. Custa pouco código por subsistema e não muda o comportamento (texto idêntico), mas exige que funções guardadas no estado tenham nome (fábricas). Alternativa descartada: estado declarativo completo (refatoração de todos os módulos; fica como direção para P03).
15. **Dados do motor por identidade** (`estaticos.js`): tabelas e léxicos não entram no checkpoint; só o caminho. Classes de seres resolvidas são marcadas por nome (`REF`).
16. **Janela do histórico só com destino**: sem armazenamento ou `arquivarHistorico`, o histórico fica inteiro na RAM — paginar para lugar nenhum apagaria a história. Janela mínima 2 (os leitores incrementais leem no capítulo seguinte).
17. **Parada pelo motor** (`controle: { checkpoint, parar }`): o gerador termina o capítulo em curso, grava o checkpoint no início do próximo e para; antes, o site fechava o gerador e só podia salvar hashes.
