# Relatório final do programa BL (motor de blocos)

Gerado por `tools/blocos/relatorio-final-bl.mjs`. Não edite à mão.

Pedido do dono em 2026-12-29: blocos de texto com função, como templates com variáveis que mudam com a situação, o efeito e a consequência; cada bloco com mínimo e máximo de palavras (por exemplo, de 70 a 150); blocos, ramificações, conexões e vinculações escritos pelo próprio Claude; um outro tipo de motor integrado na aplicação, usando os recursos do motor anterior; grafo de tarefas completo, aplicado.

Tarefas: 24 de 24 concluídas.

## Biblioteca

96 blocos em 23 funções, escritos pelo Claude para o motor. Com os quatro elencos de medida, os blocos vão de 91 a 142 palavras; 96 de 96 cabem na própria faixa.

## Teste em massa

200 sementes, seis elencos (de um a quatro personagens, nomes curtos e longos, só mulheres, só homens, misto), quatro destinos, quatro tons, de 3 a 12 cenas: 11255 blocos, 1.174.189 palavras, 0 erro(s). Cada bloco ficou entre 91 e 135 palavras. Funções usadas: 23 de 23; blocos usados: 94 de 96.

## Comparação com o escritor anterior

Nota das réguas de qualidade: 52.6 (escritor anterior) e 84.8 (motor de blocos). Parágrafos repetidos entre duas histórias: 0% e 37%. Detalhes e ressalvas em docs/desenvolvimento/COMPARACAO_BLOCOS.md.

## Limites conhecidos

- Os blocos são textos fixos com variáveis: duas histórias diferentes repetem parágrafos inteiros. A saída é escrever mais blocos por função (o formato de troca existe para isso).
- O motor de blocos não substitui o escritor anterior nem a obra longa: é um caminho separado, com a mesma ficha.
- As réguas medem forma, não interesse. Nenhum leitor avaliou os textos; a avaliação de leitores segue pendente.
