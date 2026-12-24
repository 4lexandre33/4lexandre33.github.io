# Fontes do programa MN

Documentos entregues pelo autor em 2026-12-24 e preservados sem alteração. Eles são a fonte do programa MN do grafo de tarefas.

- `Prompt-Claude-Motor.md`: auditoria da v5.46.0 e especificação do motor procedural local, com 141 tarefas (A até S) em tabelas.
- `Grafo-Claude-Motor.json`: as mesmas 141 tarefas em JSON (formato `plano-motor-local@1`).

`tools/desenvolvimento/definicao-mn.mjs` lê o JSON, confere que ele corresponde às tabelas do prompt (IDs, prioridades, dependências e ondas) e acrescenta a reconciliação com a v5.47: situação de cada tarefa, vínculos com o grafo legado e tarefas acrescentadas com justificativa. Para conferir:

    node tools/desenvolvimento/definicao-mn.mjs --verificar
