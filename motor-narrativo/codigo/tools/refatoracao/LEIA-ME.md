# Codemods da divisão de arquivos (v5.47 · P15-A-01)

Estes scripts dividiram os arquivos grandes do motor sem mudar o comportamento. O texto gerado ficou idêntico, conferido pelos hashes das obras.

- `dividir-obra.mjs`: divide `obra.js`.
  - O escopo de `gerarObra` vira o contexto `__ob`, e o do corpo do laço de capítulos vira `__cap`.
  - Os statements que contêm `yield`, `return` ou `break`/`continue` soltos ficam em `gerarObra`.
  - Os demais vão para `obra-preparo-*`, `obra-capitulo-*`, `obra-fecho-*` e `obra-*funcoes-*`, cada um com um `CONTRATO` dos campos de contexto que usa.
- `dividir-fabrica.mjs`: faz o mesmo para uma fábrica (`criarAgentes` → `agentes-fabrica-*`, contexto `__ag`).
- `dividir-modulo.mjs`: tira de um módulo as declarações-folha para `<nome>-tabelas.js`, sem ciclo de import.
  - Uma variável de módulo reatribuída anda junto com quem a reatribui.
- `resp.mjs`: escreve a responsabilidade de cada parte no cabeçalho e no `CONTRATO`.

Dependências (fora do `package.json`, só para rodar os codemods):

```
npm i --no-save acorn acorn-walk eslint-scope magic-string
```

Exemplo, a partir de uma cópia de `engine/src` de antes da divisão:

```
node tools/refatoracao/dividir-obra.mjs <engine/src> <saída>
node tools/refatoracao/dividir-fabrica.mjs <engine/src> <saída> agentes criarAgentes __ag agentes-fabrica
node tools/refatoracao/dividir-modulo.mjs <engine/src> camadas tabelas 52000 <saída>
```

A conferência é feita assim: os hashes de `tools` e do piloto continuam iguais, e `tests/integracao/arquitetura.test.js` compara com hashes calculados antes da divisão.
