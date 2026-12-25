# MN-J05 · Protocolo da leitura cega

O objetivo é saber se leitores de verdade preferem a versão com a opção `dramaturgia` (MN-G09) ou a versão padrão. Esta tarefa depende de pessoas: nenhuma resposta pode ser simulada.

## O que vai para quem lê

**`avaliar.html`** é uma página autônoma: abre no navegador, sem internet. Ela traz 12 pares de trechos encadeados (o fim de um capítulo e o começo do seguinte, cerca de 900 palavras por trecho), divididos em dois conjuntos de 6 pares (A e B).

- Cada par mostra a mesma história nas duas versões, como "Trecho 1" e "Trecho 2". A ordem foi sorteada.
- Para cada par, o leitor escolhe 1, 2 ou "iguais" em quatro perguntas:
  - clareza;
  - vontade de continuar;
  - motivação dos personagens;
  - surpresa justa.
- No fim, ele baixa um arquivo `.json` com as respostas.

**Não mandar `chave.json`.** É o arquivo que diz qual trecho é qual versão.

## Quem lê e quanto

- **Quantidade:** pelo menos **5 leitores** diferentes, que não tenham acompanhado o desenvolvimento do motor.
- **Distribuição:** metade no conjunto A, metade no B. O ideal é que cada conjunto tenha pelo menos 3 pessoas.
- **Tempo:** cada leitor lê cerca de 10 mil palavras, uns 40 minutos. Pode parar e voltar, mas só baixa as respostas no fim.
- **Instrução para dar:** "Leia os dois trechos de cada par e responda o que achou. Não há resposta certa." Não diga o que está sendo comparado.

## Depois

1. Coloque os arquivos recebidos em `docs/desenvolvimento/leitura-cega/respostas/`.
2. Rode `node tools/mn/leitura-cega.mjs analisar`, que grava `resultado.json`.
3. **Leitura do resultado:**
   - **Mínimo para decidir:** 5 leitores e 30 comparações por critério. Abaixo disso, o estado fica "insuficiente".
   - **Preferência:** em cada critério, uma versão só é declarada preferida pelo teste do sinal com p < 0,05 (os empates ficam de fora).
   - **Decisão:**
     - se algum critério preferir o padrão, a dramaturgia continua opcional;
     - se algum preferir a dramaturgia e nenhum preferir o padrão, ela pode virar padrão;
     - se não houver diferença, continua opcional.

## Regenerar o material

`node tools/mn/leitura-cega.mjs gerar` refaz `pacote.json`, `chave.json` e `avaliar.html` com o motor atual. O resultado é determinístico: as mesmas sementes dão os mesmos pares.

**Atenção:** quem já respondeu respondeu ao pacote anterior, e as respostas guardam a versão dele. Não regenere no meio da coleta.
