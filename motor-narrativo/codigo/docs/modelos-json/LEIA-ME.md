# Modelos de JSON (MN-P01)

| Arquivo | Esquema | Validador no motor | Exemplos |
|---|---|---|---|
| universo.json | `universo.schema.json` (pacote formato 2, versão no `$id`) | `validarPacoteProfundo` | `exemplos/universo.valido.json`, `exemplos/universo.invalido.json` |
| premissa.json | `premissa.schema.json` | `importarPremissa` | `exemplos/premissa.valido.json`, `exemplos/premissa.invalido.json` |
| alteracoes.json (sobreposição do autor) | `alteracoes.schema.json` | `validarAlteracoes` | `exemplos/alteracoes.valido.json`, `exemplos/alteracoes.invalido.json` |
| edicao.json (pós-edição de cena) | `edicao.schema.json` | `validarEdicao` | `exemplos/edicao.valido.json`, `exemplos/edicao.invalido.json` |

O universo de exemplo é Mares de Vidro (ficção original, o mesmo de `tests/integracao/sem-piloto.test.js`). Os exemplos válidos passam e os inválidos falham com o erro de cada campo; o teste é `tests/mn/fase-p.test.js › MN-P01`. Pacotes do formato 1 continuam aceitos e se convertem com `converterPacoteV1`, que lista o que não tem equivalente.

A instrução copiável para pedir esses arquivos a uma IA de fora está em `INSTRUCAO_AUTORIA.md`.
