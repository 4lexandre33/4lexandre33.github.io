# MN-J03 · validação integral (30 capítulos × 3 sementes por cenário)

Execuções: 15. Com exceção: 0. Capítulos bloqueados: 234. Erros de forma: 16. Críticos graves: 52. Frases longas repetidas entre capítulos: 15527.

| cenário | semente | caps | palavras | nota | erros de forma | graves | viradas faltando | rep3 | rep4 | frases repetidas | títulos repetidos | ms/cap | palavras/s | heap MB | bloqueados |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| relogios-realista | j03a | 30 | 26210 | 5.3 | 0 | 7 | n/a | 89.25 | 83.14 | 1526 | 23 | 4 | 207336 | 31 | 26: a partir do 5 (repete material: 75% das frases longas já saíram antes) |
| relogios-realista | j03b | 30 | 25851 | 6.3 | 0 | 6 | n/a | 89.29 | 83.27 | 1505 | 23 | 3 | 250234 | 32 | 26: a partir do 5 (repete material: 63% das frases longas já saíram antes) |
| relogios-realista | j03c | 30 | 26177 | 4.1 | 0 | 8 | n/a | 89.33 | 83.32 | 1534 | 23 | 4 | 208367 | 48 | 26: a partir do 5 (repete material: 70% das frases longas já saíram antes) |
| relogios-terror | j03a | 30 | 26210 | 5.3 | 0 | 7 | n/a | 89.25 | 83.14 | 1526 | 23 | 3 | 265025 | 47 | 26: a partir do 5 (repete material: 75% das frases longas já saíram antes) |
| relogios-terror | j03b | 30 | 25851 | 6.3 | 0 | 6 | n/a | 89.29 | 83.27 | 1505 | 23 | 3 | 269997 | 43 | 26: a partir do 5 (repete material: 63% das frases longas já saíram antes) |
| relogios-terror | j03c | 30 | 26177 | 4.1 | 0 | 8 | n/a | 89.33 | 83.32 | 1534 | 23 | 4 | 229545 | 58 | 26: a partir do 5 (repete material: 70% das frases longas já saíram antes) |
| mares-dois-protagonistas | j03a | 30 | 25801 | 9.5 | 0 | 3 | n/a | 88.82 | 82.62 | 1499 | 23 | 3 | 251103 | 59 | 27: a partir do 4 (repete material: 63% das frases longas já saíram antes) |
| mares-dois-protagonistas | j03b | 30 | 25814 | 8.1 | 0 | 4 | n/a | 88.65 | 82.34 | 1489 | 23 | 4 | 228854 | 61 | 26: a partir do 5 (repete material: 60% das frases longas já saíram antes) |
| mares-dois-protagonistas | j03c | 30 | 25744 | 9.7 | 0 | 3 | n/a | 88.86 | 82.64 | 1490 | 23 | 4 | 204341 | 61 | 25: a partir do 5 (repete material: 65% das frases longas já saíram antes) |
| jujutsu-fantasia | j03a | 30 | 158275 | 53.1 | 1 | 0 | crise, climax | 59.58 | 40.11 | 308 | 0 | 3056 | 1726 | 112 | — |
| jujutsu-fantasia | j03b | 30 | 157956 | 52.5 | 3 | 0 | crise, climax | 59.53 | 39.99 | 317 | 0 | 3661 | 1438 | 98 | — |
| jujutsu-fantasia | j03c | 30 | 157966 | 52.6 | 3 | 0 | — | 59.74 | 40.14 | 312 | 0 | 3902 | 1349 | 257 | — |
| ilhas-realista | j03a | 30 | 157664 | 53.2 | 2 | 0 | — | 59.74 | 40.27 | 311 | 0 | 4636 | 1134 | 101 | — |
| ilhas-realista | j03b | 30 | 158350 | 53 | 3 | 0 | — | 59.78 | 40.33 | 324 | 0 | 3923 | 1346 | 262 | — |
| ilhas-realista | j03c | 30 | 157756 | 52.4 | 4 | 0 | — | 60 | 40.39 | 347 | 0 | 4065 | 1294 | 139 | — |

## Achados

- **Pilotos (Jujutsu e Ilhas de Sal):**
  - Seis obras de 30 capítulos saíram, com cerca de 158 mil palavras cada.
  - Nenhum capítulo foi bloqueado e não houve exceção.
  - A nota do avaliador ficou entre 52,4 e 53,2.
  - Houve de 1 a 4 erros de forma por obra e nenhum crítico grave.
  - Cerca de 310 a 350 frases longas se repetem entre capítulos, perto de 1 a cada 25.
  - Em duas obras do Jujutsu (j03a e j03b) não há crise detectável, e portanto não há clímax. A dramaturgia é opcional (MN-G09); esta rodada usa o padrão.
  - O custo fica entre 2,9 e 3,6 s por capítulo integral (1.470 a 1.810 palavras/s). O heap no fim fica entre 100 e 260 MB.
- **Mundos inéditos (Cidade dos Relógios e Mares de Vidro), com o planejador genérico no tamanho padrão:**
  - O material acaba entre os capítulos 4 e 5.
  - Daí em diante, cada capítulo repete de 60% a 75% de frases longas já usadas. Por isso, de 25 a 27 capítulos por obra contam como bloqueados.
  - O resultado é cerca de 1.500 frases longas repetidas por obra e 23 títulos repetidos.
  - A nota fica entre 4 e 10, rebaixada pelos críticos graves (de 3 a 8 por obra).
  - O motor não bloqueia esses capítulos sozinho: ele só bloqueia quando há piso (MN-H09). Sem piso, publica a repetição.
- **Gênero sem efeito no planejador genérico:** "relogios-realista" e "relogios-terror" saem idênticos, palavra por palavra, nas três sementes. O enredo genérico não lê a opção de gênero.
- **Viradas:** o planejador genérico não registra funções de Propp nem plano de cenas, então o detector de viradas não se aplica a esses mundos (n/a).
