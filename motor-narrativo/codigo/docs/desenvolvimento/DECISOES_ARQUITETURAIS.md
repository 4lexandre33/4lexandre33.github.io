# Decisões arquiteturais

1. **Grafo de tarefas gerado de uma definição em código** (`tools/desenvolvimento/definicao-grafo.mjs`). Regenerar preserva estado e evidências. Concluir exige evidência que aponta para um teste existente e todas as dependências concluídas (a ferramenta recusa).
2. **Evento inválido não entra no histórico.** A alternativa (confirmar e marcar violação) mantinha o núcleo como observador. A tentativa recusada fica em `rejeitados`, para auditoria; uma tentativa narrativamente válida que fracassa usa `{ tentativa: true }` e os efeitos de fracasso do operador.
3. **Projeção transacional só das chaves lidas** (físico e posse) em vez de clonar o estado a cada candidato: as pré-condições conhecidas só leem essas chaves, e o custo fica proporcional aos pendentes (1–3 eventos). Operadores registrados só podem usar condições que o núcleo sabe checar.
4. **Somente leitura por Proxy** no histórico, nas relações e na projeção expostos; o código interno usa os objetos crus e leituras rápidas (`totalEventos`, `eventosDesde`).
5. **Transporte:** posse física acompanha o portador. A antiga inferência "quem sai deixa para trás" contrariava a seção 19; o teste antigo foi atualizado.
6. **Sem dados não é válido:** dimensões com metadados ausentes têm cobertura < 1 e teto proporcional; a obra gerada passa todos os metadados (cobertura 1), então a nota interna das obras não muda.
7. **Teto de capítulos removido com validação** (inteiro, 1 a 10 milhões). A memória ainda cresce cerca de 1,1 MB por capítulo; obras muito longas dependem de P02 (persistência e paginação do histórico).
