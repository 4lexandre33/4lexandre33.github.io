# MN-G09 · A/B da dramaturgia ligada à geração

Opção `dramaturgia` (v5.72). Sem ela, o texto do piloto não muda (hashes 7e9a7f316c27 / 6e65cb8ef11e, projeção 1602acf4257e8226).

**Avaliador, igual nos dois lados:**
- `avaliarQualidade` sobre o corpo dos capítulos (sem as linhas de título);
- `relatorioDeViradas` para a estrutura.

## Obras completas (30 capítulos, cerca de 158 mil palavras cada)

| universo | semente | lado | nota | rep3 | crise → clímax | tempo |
|---|---|---|---|---|---|---|
| jujutsu | g09 | sem | 52,9 | 59,73 | 15 → 17 | 127 s |
| jujutsu | g09 | com | 53,0 | 59,42 | 23 → 26 | 133 s |
| jujutsu | g09b | sem | 53,1 | 59,54 | sem crise nem clímax | 128 s |
| jujutsu | g09b | com | 53,0 | 59,55 | 15 → 23 | 132 s |
| ilhas-de-sal | g09 | sem | 53,1 | 59,74 | 22 → 25 | 121 s |
| ilhas-de-sal | g09 | com | 52,8 | 59,81 | 14 → 23 | 132 s |
| ilhas-de-sal | g09b | sem | 52,8 | 59,90 | 15 → 17 | 109 s |
| ilhas-de-sal | g09b | com | 52,8 | 59,62 | 13 → 23 | 119 s |

**Resultado:**
- Clímax no último ato (capítulo acima de 20): 4 de 4 com a opção; 1 de 4 sem ela.
- Nota: Δ médio −0,08, entre −0,3 e +0,1.
- Repetição de trigramas: Δ médio −0,13 (menor é melhor).
- Custo: cerca de 7% a mais de tempo por obra.

## Doze pares curtos (30 capítulos × 300 palavras, 6 sementes × 2 universos)

**Nota do corpo:** 56,11 sem a opção, 56,00 com ela. O pior par ficou em −0,6.

**Origem do Δ:**
- variação no tamanho das frases −0,9;
- variedade de vocabulário +0,2;
- acúmulo de descrição +5 ocorrências em 12 obras.

Nenhuma diferença passa do ruído entre sementes, que fica em ±1 por par.

**Decisão:** não piora além do ruído e melhora a estrutura. A opção fica disponível. Ela não vira padrão por enquanto, porque a prosa não melhorou de forma mensurável e trocar o padrão muda o texto do piloto. A decisão sobre o padrão fica para a leitura cega com leitores reais (MN-J05).

## Ablação (os mesmos 12 pares curtos)

| configuração | clímax > 20 | lutas antes da crise | capítulos tensos do agravamento ao fim (de 120) | reação depois de luta/ameaça | decisão depois de luta | dilemas na crise |
|---|---|---|---|---|---|---|
| sem a opção | 0/6 | 42 | 83 | — | 0/60 | 5 |
| todas as peças | 6/6 | 0 | 119 | 59/75 | 7/23 | 11 |
| sem escalada | 6/6 | 0 | 76 | 13/18 | 18/27 | 11 |
| sem viradas | 4/6 | 0 | 118 | 61/70 | 7/22 | 5 |
| sem clímax | 1/6 | 41 | 118 | 65/82 | 33/55 | 9 |
| sem sequela | 6/6 | 0 | 120 | 34/71 | 0/30 | 10 |

**Leitura:**
- O clímax no último ato depende da peça clímax, que guarda o confronto.
- A peça viradas (dilema na crise) garante que haja crise antes dele.
- A escalada mantém o obstáculo do agravamento em diante.
- A sequela traz a reação depois da cena e a decisão depois da luta.
- A revelação do ponto médio já existia nessas sementes (6/6 em todas as configurações); nelas, essa parte da peça viradas não mudou nada.

## Achado no avaliador

"maiúscula depois de vírgula" contava ", Severo" (nome do antagonista de Ilhas de Sal) como erro, porque "severo" também aparece como adjetivo.

**Correção:** uma palavra com maiúscula no meio da frase, depois de minúscula, passa a ser tratada como nome. O erro verdadeiro continua sendo acusado. A correção vale para os dois lados do A/B.
