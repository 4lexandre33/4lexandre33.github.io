# Análise: do motor de blocos ao motor procedural

Gerado por `tools/procedural/relatorios-bp.mjs analise`. Não edite à mão.

Pedido do dono em 2026-12-30: pelo menos 1.000 blocos de cada função das 226 do documento "Funções de bloco para qualquer narrativa", com níveis, camadas e escalas; relações, correlações e ramificações; o sistema fazendo a história de forma procedural a partir dos blocos, com variáveis internas que se alteram e memória; determinístico e probabilístico; analisar como fazer, ver o que melhorar para permitir isso, grafo de tarefas completo, aplicado.

## Ponto de partida (motor de blocos, v5.98)

| medida | valor | o que faltava | tarefa |
|---|---|---|---|
| funções com bloco | 23 de 226 | as outras 203 funções do documento | BP-A03, BP-B03 a BP-B07 |
| blocos | 96, cada um um texto inteiro fixo | 1.000 por função | BP-B01, BP-B08 |
| parágrafos repetidos entre duas histórias | 38.5% | variedade entre histórias | BP-D02 |
| roteiro | fixo (abertura, apresentações, cena e sequela, clímax) | funções escolhidas por relações e correlações | BP-C01, BP-E02 |
| preparação e pagamento | só segredo e suspeita, ligados à mão | fios abertos que pedem pagamento | BP-C02 |
| memória | só dentro da história, por bloco inteiro | memória de frases e entre histórias | BP-D01, BP-D02 |
| modo | probabilístico por semente | determinístico e probabilístico, com temperatura | BP-D03 |

## Decisão: combinar camadas em vez de escrever 226 mil blocos inteiros

Mil blocos inteiros para cada uma das 226 funções seriam 226 mil parágrafos, mais de 20 milhões de palavras. Em vez disso, cada bloco é montado com o núcleo da função (de 3 a 8 variantes escritas para ela) e 3 ou 4 camadas de apoio (ambiente, gesto, desdobramento, interior, perfil, ponte, fecho), cada uma com variantes escritas para o motor. A contagem de blocos distintos é exata e passa de 1.000 em todas as funções (BLOCOS_POR_FUNCAO.md).

O preço da escolha: as camadas de apoio são compartilhadas, então frases voltam dentro de uma história longa e entre histórias. A memória afasta o que já foi usado, mas não zera a repetição.

## Escalas e camadas

- **arco**: as viradas da estrutura sobre a escalada de desfechos
- **sequencia**: cena (objetivo, ação, desfecho) e sequela (reação, dilema, decisão)
- **bloco**: um parágrafo de 70 a 150 palavras com uma função do catálogo
- **movimento**: uma ou duas frases com uma camada do narrador
- **variavel**: nome, pronome, artigo ou valor da situação

- camada **ambiente** ocupa a função do narrador "descrever"
- camada **nucleo** ocupa a função do narrador "representar"
- camada **desdobramento** ocupa a função do narrador "focalizar"
- camada **interior** ocupa a função do narrador "interiorizar"
- camada **perfil** ocupa a função do narrador "expor"
- camada **detalhe** ocupa a função do narrador "representar"
- camada **ponte** ocupa a função do narrador "estruturar"
- camada **fecho** ocupa a função do narrador "avaliar"

## Resultado medido

- Repetição de movimentos dentro de uma história procedural: 3.9% dos usos.
- Movimentos repetidos entre duas histórias: 65.9% sem memória entre histórias e 59.1% com ela.
- Parágrafos inteiros repetidos entre duas histórias: 0% (motor de blocos: 38.5%).
- Nota das réguas de qualidade: 48.6 (procedural), 84.7 (motor de blocos), 55.9 (escritor anterior).

## O que ainda melhoraria

- Mais variantes nas camadas de apoio mais usadas (gesto e ponte), que concentram a repetição.
- Núcleos que citem mais o estado do mundo (quem morreu, quem traiu, onde está o objeto), para o texto acompanhar melhor a causa e consequência.
- Leitores avaliando os textos: as réguas medem forma, não interesse.
