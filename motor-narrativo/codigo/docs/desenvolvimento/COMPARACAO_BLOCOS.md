# Motor de blocos × escritor anterior

Gerado por `tools/blocos/comparar-escritores.mjs`: a mesma ficha do site, dez sementes, os quatro destinos, as mesmas réguas (`avaliarQualidade`, que compara com faixas de prosa humana). Não edite à mão.

| medida | escritor anterior | motor de blocos |
|---|---|---|
| nota geral | 52.6 | 84.8 |
| palavras por história | 191 | 4024 |
| erros de forma por história | 0 | 0 |
| trechos de 4 palavras repetidos | 1.4 (nota 62) | 0.8 (nota 99) |
| trechos de 3 palavras repetidos | 2.5 (nota 84) | 3.8 (nota 78) |
| variedade de vocabulário | 0.6 (nota 91) | 0.5 (nota 82) |
| tamanho médio das frases | 8.1 (nota 56) | 13.1 (nota 96) |
| variação no tamanho das frases | 0.2 (nota 0) | 0.5 (nota 52) |
| frases começando igual | 4.6 (nota 100) | 17.4 (nota 100) |
| palavras ecoando em frases vizinhas | 18.4 (nota 0) | 3.9 (nota 100) |
| nomes próprios repetidos | 7 (nota 23) | 1.7 (nota 93) |
| peso das 10 palavras mais usadas | 36.7 (nota 0) | 12 (nota 80) |
| parágrafos repetidos entre duas histórias | 0% | 37% |

Atenção ao tamanho: o escritor anterior (`escrever`, a história curta do site) faz cerca de 191 palavras por ficha, e o motor de blocos, cerca de 4024. As medidas são proporções, mas a repetição de trechos tende a crescer com o tamanho do texto, o que favorece o texto curto; a comparação não diz que um escritor substitui o outro.

## O que melhora

- trechos de 4 palavras repetidos (62 → 99)
- tamanho médio das frases (56 → 96)
- variação no tamanho das frases (0 → 52)
- palavras ecoando em frases vizinhas (0 → 100)
- nomes próprios repetidos (23 → 93)
- peso das 10 palavras mais usadas (0 → 80)

## O que piora

- trechos de 3 palavras repetidos (84 → 78)
- variedade de vocabulário (91 → 82)
- Reuso entre histórias: os blocos são textos fixos com variáveis, então duas histórias diferentes repetem parágrafos inteiros (37% dos parágrafos, em média, contra 0% no escritor anterior). Dentro de uma mesma história nenhum bloco se repete enquanto houver outro possível. A saída é mais blocos por função, que o formato de troca deixa o Claude escrever.

As réguas medem forma (repetição, variedade, ritmo, erros), não o interesse da história. A avaliação que conta é a de leitores.
