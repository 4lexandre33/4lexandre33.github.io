# Instrução copiável para Claude ou ChatGPT

Use quando quiser que uma IA de fora monte os arquivos de entrada do motor. Anexe os esquemas desta pasta (`universo.schema.json`, `premissa.schema.json`, `alteracoes.schema.json`, `edicao.schema.json`) e, como referência, os exemplos válidos de `exemplos/`. O motor valida tudo ao importar: nada é aceito em silêncio, e cada erro aponta o caminho JSON.

## Para montar universo, premissa e alterações

> Monte, em JSON e em português brasileiro, os arquivos `universo.json`, `premissa.json` e `alteracoes.json`, seguindo exatamente os esquemas anexados (o universo é o formato 2). Regras:
> 1. Use IDs estáveis, curtos e sem espaço; quem aparece em marcos, facções ou afirmações precisa existir com esse ID.
> 2. Diga a obra de origem, a edição ou adaptação e o ponto de corte no manifesto (`obraDeOrigem`, `edicao`, `pontoDeCorte`). Para história original, a fonte é "decisões do autor".
> 3. Toda afirmação tem fonte (um `id` da lista `fontes`) e modalidade: separe fato confirmado (`realizado`), interpretação ou crença (`crido`), o que é só possível (`possivel`) e o que ninguém sabe (não escreva: deixe de fora).
> 4. Não complete lacuna como se fosse certeza. Se não souber, não invente: deixe o campo vazio ou fora e diga isso numa lista separada fora do JSON.
> 5. Marcos canônicos são contratos: tipo do acontecimento, participantes, resultado esperado, janela de capítulos (`cap` e `ate`), pré-condições e política (`obrigatorio`, `alteravel` ou `proibido`).
> 6. Alterações do autor nunca mudam o cânone: vão em `alteracoes.json`, por ramo, com motivo; marco obrigatório só com `"autorizada": true`.
> 7. Não coloque código, fórmulas para executar, nem chaves `__proto__`, `constructor` ou `prototype`. O motor recusa.

## Para editar a superfície de uma cena (pós-edição)

> Reescreva em português brasileiro apenas a superfície das cenas recebidas. Preserve ordem causal, ponto de vista, quem sabe o quê, nomes, objetos, custos, cronologia, polaridade e resultados. Não transforme suspeita em certeza, tentativa em sucesso ou mentira em fato. Conserve os IDs de cena e liste os IDs de origem ao fundir frases. Devolva um `edicao.json` por cena, no esquema anexado, com a revisão de base, o texto proposto e, separada, a lista de sugestões que mudariam o enredo (`mudancasFactuaisSugeridas`). Se houver conflito, sinalize-o sem resolvê-lo por invenção.

O motor nunca aplica uma mudança factual vinda de uma edição: ela vira proposta de ramo e precisa de decisão do autor.
