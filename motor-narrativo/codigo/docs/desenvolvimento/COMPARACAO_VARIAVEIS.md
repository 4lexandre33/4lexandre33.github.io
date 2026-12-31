# Comparação: variáveis automáticas (VA-F02, VA-F03)

Gerado por `tools/procedural/relatorios-va.mjs` com as mesmas sementes nos dois lados.

## Léxico contextual ligado e desligado (fichas geradas, 8 sementes × 4 ambientações)

| | repetição de quadrigramas | blocos recusados por época | vocabulário |
|---|---|---|---|
| sem léxico | 0.0486 | 713 | 2905 |
| com léxico | 0.0274 | 0 | 3032 |

## A mesma ficha manual com ambientação: léxico desligado × ligado (nota das réguas, 8 sementes)

| ambientação | sem léxico | com léxico |
|---|---|---|
| fantasia | 48.2 | 66.3 |
| moderno | 48.2 | 62.7 |
| sobrenatural | 48.2 | 66.1 |
| ficcaoCientifica | 48.2 | 63.2 |

## Ficha gerada contra ficha manual (réguas de qualidade, 8 sementes, tom aventura)

Fichas diferentes: os lugares gerados têm nome composto ("castelo de Miine"), o que repete trechos de três e quatro palavras a cada menção; a comparação justa do léxico é a tabela acima.

| régua | ficha gerada (fantasia) | ficha manual |
|---|---|---|
| nota | 45.5 | 47.9 |
| trechos de 4 palavras repetidos | 6 | 12 |
| trechos de 3 palavras repetidos | 2 | 19 |
| variedade de vocabulário | 79 | 79 |
| tamanho médio das frases | 89 | 89 |
| variação no tamanho das frases | 0 | 0 |
| frases começando igual | 60 | 60 |
| palavras ecoando em frases vizinhas | 97 | 95 |
| nomes próprios repetidos | 100 | 97 |
| peso das 10 palavras mais usadas | 58 | 59 |

## Determinismo e variedade (100 sementes, fantasia)

- A mesma semente repetiu o texto em 10 de 10.
- Elencos distintos: 100; rotas de lugares: 100; conjuntos de entidades: 100.

## Sem preenchimento automático

Com `auto: false` (e com fichas completas sem ambientação) o texto é o da v5.101: 36 de 36 hashes iguais aos de `fontes/va-ab-antes.json`.
