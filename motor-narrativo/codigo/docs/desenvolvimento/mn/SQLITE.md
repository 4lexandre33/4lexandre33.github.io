# Armazenamento SQLite (MN-M01)

`armazenamentoSqlite(caminho, { migracoes, tempoEsperaMs })` em `engine/src/armazenamento.js` tem a mesma interface dos outros adaptadores (`get`, `put`, `del`, `listar`, `lote`, `estatisticas`, `fechar`).

## Suporte mínimo

- **Node ≥ 22.5**, com o módulo embutido `node:sqlite`. Não há dependência nativa, servidor nem rede. Em versões anteriores, a função recusa com mensagem que diz a versão encontrada.
- Até a versão 22 do Node, o `node:sqlite` emite um aviso "ExperimentalWarning" ao carregar. O aviso não muda o comportamento; `--no-warnings` o esconde.
- No navegador continuam IndexedDB e OPFS (ver MN-M09).

## Garantias

- `journal_mode = WAL` e `synchronous = FULL`: um commit confirmado sobrevive à queda do processo.
- `lote` roda em `BEGIN IMMEDIATE`: todas as escritas ou nenhuma. Um segundo escritor espera até `tempoEsperaMs` e então falha (exclusão de escritas concorrentes completa em MN-B05).
- Migrações numeradas em `_migracoes`: cada uma roda uma vez, numa transação; se falhar, nada fica marcado como aplicado.

## Esquema atual (versão 1)

`registros (colecao, chave, valor JSON)` com chave primária `(colecao, chave)`. As tabelas por obra, ramo, revisão e sequência (diário de eventos e projeções) entram em MN-M02.
