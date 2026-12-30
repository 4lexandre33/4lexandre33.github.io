# Com e sem universo: réguas de qualidade

Gerado por `tools/procedural/relatorios-uc.mjs`. Mesmas 8 sementes, mesmo elenco e mesmos lugares (os do cânone); "sem universo" é o motor procedural lendo só a ficha, com viajante.

| medida | sem universo | com universo |
|---|---|---|
| nota geral | 43.8 | 42.1 |
| trechos de 4 palavras repetidos | 3 | 0 |
| trechos de 3 palavras repetidos | 6 | 0 |
| variedade de vocabulário | 78 | 77 |
| tamanho médio das frases | 90 | 91 |
| variação no tamanho das frases | 0 | 0 |
| frases começando igual | 61 | 39 |
| palavras ecoando em frases vizinhas | 92 | 95 |
| nomes próprios repetidos | 100 | 98 |
| peso das 10 palavras mais usadas | 57 | 62 |

As réguas medem o texto (repetição, variedade, ritmo), não a coerência com o cânone. A coerência é medida à parte, em COERENCIA_UNIVERSO.md.

Sem universo e sem viajante, o texto do motor procedural é o mesmo da v5.99.0 (hashes em `docs/desenvolvimento/fontes/uc-ab-antes.json`). Com viajante, muda nas contrações ("lembrava do Japão" em vez de "lembrava de o Japão") e, como o número de palavras do bloco muda, às vezes na escolha das camadas.
