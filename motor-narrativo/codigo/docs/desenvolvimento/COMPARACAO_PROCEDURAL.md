# Três escritores na mesma ficha

Gerado por `tools/procedural/relatorios-bp.mjs comparacao`: a ficha do site, oito sementes, os quatro destinos, as mesmas réguas (`avaliarQualidade`). Não edite à mão.

| medida | escritor anterior | motor de blocos | motor procedural |
|---|---|---|---|
| nota geral | 55.9 | 84.7 | 48.6 |
| palavras por história | 186 | 4032 | 4046 |
| trechos de 4 palavras repetidos | 1 (72) | 0.8 (99) | 2.6 (15) |
| trechos de 3 palavras repetidos | 1.9 (93) | 3.8 (77) | 6.1 (18) |
| variedade de vocabulário | 0.6 (91) | 0.5 (83) | 0.5 (79) |
| tamanho médio das frases | 8.1 (56) | 13.1 (96) | 12.3 (89) |
| variação no tamanho das frases | 0.2 (0) | 0.5 (51) | 0.3 (0) |
| frases começando igual | 4.3 (100) | 17.5 (100) | 28.1 (60) |
| palavras ecoando em frases vizinhas | 18.1 (0) | 3.9 (100) | 5.2 (95) |
| nomes próprios repetidos | 7 (25) | 1.7 (93) | 1.9 (97) |
| peso das 10 palavras mais usadas | 36.7 (0) | 12 (80) | 14.1 (59) |
| parágrafos repetidos entre duas histórias | 0% | 38.5% | 0% |

## O que melhora em relação ao motor de blocos

- nomes próprios repetidos (93 → 97)
- Variedade entre histórias: parágrafos inteiros repetidos caem de 38.5% para 0%.
- Cobertura: 226 funções em vez de 23, escolhidas por relações, fios e memória.

## O que piora

- trechos de 4 palavras repetidos (99 → 15)
- trechos de 3 palavras repetidos (77 → 18)
- variedade de vocabulário (83 → 79)
- tamanho médio das frases (96 → 89)
- variação no tamanho das frases (51 → 0)
- frases começando igual (100 → 60)
- palavras ecoando em frases vizinhas (100 → 95)
- peso das 10 palavras mais usadas (80 → 59)
- Frases voltam dentro da mesma história: 3.9% dos usos de movimento são repetidos, porque as camadas de apoio são compartilhadas. O motor de blocos não repete nenhum parágrafo dentro de uma história.
- Entre histórias, 64.9% dos movimentos de uma aparecem na outra (com a memória entre histórias, 59.1% contra 65.9%).
- O texto procedural é mais genérico que o dos blocos inteiros: cada frase precisa servir a muitas situações.

As réguas medem forma, não interesse. A avaliação que conta é a de leitores, que ainda não houve.
