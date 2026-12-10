# Biblioteca grande de palavras

Três arquivos:

- `lexico.txt`: 337.028 verbetes com classe gramatical, marcas de flexão, sentido, lugar no catálogo do mundo, gênero (substantivos) e subtipo do subtipo das funções do narrador.
- `afixos.txt`: as 27.119 regras de flexão e derivação do VERO e do dicionário de Portugal. Com elas, os verbetes geram **10.774.724 formas
  distintas** (conjugações, plurais, femininos, graus, prefixos, pronomes colados), e o motor reconhece qualquer uma
  delas, com a forma de dicionário, o tempo e a pessoa.
- `relacoes.txt`: relações de sentido de 35.104 palavras (209 mil ligações): sinônimos, antônimos, mais gerais,
  mais específicos, partes, todo, grupo, membros, causa ou implica, parecidos.

## lexico.txt

324.670 palavras distintas do português, cada uma com classe gramatical; 81.814 com categoria de sentido
e 11.818 com lugar no catálogo do mundo da história. Com as flexões (plural, feminino, conjugações),
o motor reconhece perto de 1,9 milhão de formas.

## 54 milhões de palavras

`tools/contar-formas.py` conta as palavras distintas que o motor reconhece: as formas das regras de flexão (10.731.948),
os verbos com pronome átono colado em ênclise e mesóclise (37 combinações de pronome por forma verbal) e o grau produtivo
dos nomes (-inho, -zinho, -ão, -ona, -íssimo). Total: **54.225.151**, gravado no cabeçalho de `lexico.txt` (`#formas_total`).
As formas não ficam guardadas uma a uma: o motor as reconhece desfazendo o pronome e o grau e analisando a base.

## Fontes

- **Dicionário de Portugal** (pacote npm `dictionary-pt-pt`), de José João de Almeida, Rui Vilela e Alberto Simões,
  Universidade do Minho. Licença GPL/LGPL/MPL (ver `LICENCA-PORTUGAL.txt`). Dá verbetes de Portugal, grafias de antes do
  Acordo de 1990, o gênero dos substantivos e mais regras de flexão (marcas convertidas para U+E000–U+E07F).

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

## relacoes.txt

Vem do OpenWordNet-PT (relações entre conceitos e entre palavras) e dos antônimos do WordNet de Princeton,
herdados pelo conceito. Formato: `#palavras N`, a lista de palavras, `#relacoes N` e uma linha por palavra:
`<id>\t<tipo>:<ids>...`, com ids em base 36. Tipos: S sinônimos, A antônimos, G mais gerais, E mais específicos,
P partes, T faz parte de, M grupo de que faz parte, N membros, C causa ou implica, V parecidos, X sentidos.

## Como refazer

```
npm pack dictionary-pt && tar xzf dictionary-pt-*.tgz
git clone --depth 1 https://github.com/own-pt/openWordnet-PT
python3 tools/construir-lexico.py package openWordnet-PT lexico/lexico.txt pacote-pt-pt  # também escreve lexico/afixos.txt
python3 tools/construir-relacoes.py openWordnet-PT lexico/relacoes.txt
```
