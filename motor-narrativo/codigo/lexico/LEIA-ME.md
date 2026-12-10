# Biblioteca grande de palavras (lexico.txt)

324.670 palavras distintas do português, cada uma com classe gramatical; 81.814 com categoria de sentido
e 11.818 com lugar no catálogo do mundo da história. Com as flexões (plural, feminino, conjugações),
o motor reconhece perto de 1,9 milhão de formas.

## Fontes

- **VERO – Verificador Ortográfico Livre** (Hunspell pt-BR), de Raimundo Santos Moura e equipe,
  pacote npm `dictionary-pt`. Licença LGPLv3 e MPL (ver `LICENCA-VERO.txt`). Dá os verbetes e as
  marcas de flexão que dizem se a palavra é verbo, nome ou adjetivo.
- **OpenWordNet-PT** (github.com/own-pt/openWordnet-PT), de Valeria de Paiva, Alexandre Rademaker e
  colaboradores. Licença CC BY-SA 4.0. Dá a classe gramatical, a categoria de sentido (as categorias
  do WordNet: pessoa, animal, artefato, lugar, movimento, percepção...) e, pelos hiperônimos, o subtipo
  do catálogo (arma, veículo, edificação, ave, réptil, lugar com água...).

Como o arquivo combina dados das duas fontes, ele é distribuído nos termos da CC BY-SA 4.0
(com atribuição às duas fontes acima), sem prejuízo da licença do VERO para os verbetes.

## Formato

Uma seção por classe: `@V` verbo, `@N` substantivo, `@A` adjetivo, `@J` substantivo ou adjetivo,
`@R` advérbio, `@P` nome próprio. Cada linha: `<n><resto>[\t<sentido>[\t<mundo>]]`, onde `n`
(base 36) é quantas letras repetem da palavra anterior. Os códigos de sentido e de mundo estão nas
linhas `#sentidos` e `#mundo`. Sentido marcado com `~` foi deduzido pela terminação da palavra.

## Como refazer

```
npm pack dictionary-pt && tar xzf dictionary-pt-*.tgz
git clone --depth 1 https://github.com/own-pt/openWordnet-PT
python3 tools/construir-lexico.py package openWordnet-PT lexico/lexico.txt
```
