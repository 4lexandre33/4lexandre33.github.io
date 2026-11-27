# Mangá de ação: 3.011 poses, 3.000 objetos, 3.000 lugares e 3.000 cenas prontas

Data: 2026-11-27 · Manual: capítulo 65 · Tutorial: "Mangá de ação: poses, objetos, lugares e cenas"

**Original.** Tudo é inspirado no clima dos mangás de ação: piratas, torneios, vilas ninja, espadas e espíritos, feitiçaria, guildas de magia e ondas de energia. Não há nenhum personagem, emblema, nome de técnica ou cena de obra protegida, e os nomes são genéricos.

## Poses: 3.011
As poses são geradas por `ferramentas/gerar-poses-shonen.mjs` e ficam em `src/scene/poses-shonen.js`. De 4.670 candidatas, foram aceitas 3.011.

Cada pose aceita:
- difere ≥ 66° de **todas** as outras do programa (8.964 no total), sem molejo, e ≥ 62° com molejo;
- não tem o corpo atravessando (≤ 0,72 R);
- fica dentro dos limites;
- não tem deitado flutuando.

Foram descartadas 230 por atravessar e 40 por flutuar.

**Como o nome se forma:** família + base + braços, com variação opcional (OlhaLado, Tronco, Recua, Frente) e `Esq` para a versão espelhada.

**As 19 famílias:** ondaEnergia, aura, pirataAventura, espadachim, feiticeiro, ninjaVila, magoGuilda, chegada, rival, ferido, comedia, banquete, juramento, voo, golpeFinal, vilaoPoder, treino, reacao, posturaLuta.

**As 19 bases:** Arco, Aberta, LadoBaixo, Ar, Pouso, Recuo, CorridaInclinada, Empe, Peso, Sentado, Chao, Joelho, Ajoelhado, Deitado, Brucos, Ponta, UmPe, Flutuando, Voo.

## Objetos: 200 × 15 modelos = 3.000
Os objetos ficam em `src/engine/objetos-shonen.js`.

O modelo combina a cor e o estado:
- **cores:** vermelho, azul, dourado, preto, branco;
- **estados:**
  - novo;
  - quebrado: um terço das peças fica torto ou deslocado, com cinco pedras de entulho;
  - energizado: dois anéis no chão e seis faíscas.

No texto: `objeto bauTesouro "Baú" em (1,0) modelo dourado-quebrado`. O Catálogo lista cada modelo como um item, com miniatura.

**Grupos:** pirata (33), torneio (24), batalha (7), energia (14), ninja (32), espiritual (29), maldição (31), guilda (30).

**Veículos e assentos:**
- bote: remador, proa;
- navioPirata: timoneiro, proa, gavea, conves1-4, popa1-2;
- tremMagico: banco1-3;
- barcoGuilda: banco1-4;
- nuvemVoadora: piloto em pé de lado, sentado;
- naveRedonda: piloto, passageiro.

**Plataformas:** no ringue, no palco da taverna e no telhado da vila, a pessoa **sobe no tampo**. Antes ela era empurrada para fora.

O prompt de imagem tem os nomes em inglês dos 200 objetos.

## Lugares: 120 × 25 variantes = 3.000
Os lugares ficam em `src/scene/locais-shonen.js`. São seis famílias de vinte lugares cada:
- Piratas e mar;
- Torneio e treino;
- Vila ninja;
- Espadas e espíritos;
- Feitiçaria e maldições;
- Guilda de magia.

O total de lugares prontos passa a 198.

**Como a variante funciona:** a variante é `ESTADO-CLIMA`.
- **Estados:**
  - intacto;
  - destruído: crateras, pilares quebrados e entulho;
  - festival: lanternas e bandeirolas;
  - abandonado: mato, pedras e telhas;
  - energizado: círculos, esferas e pilares de luz.
- **Clima ou hora:**
  - dia;
  - noite: tochas;
  - entardecer;
  - chuva: poças;
  - neve: montes de neve.

**Exemplo:** `local preset arena-torneio variante destruido-noite nome "Arena"`. O lugar traz a hora e o clima, e o quadro herda os dois. Para mudar, use `quadro 1 local "Arena" hora noite`.

**Nome e objetos:**
- Com variante, o nome ganha um sufixo; dê `nome` para usar um nome curto.
- Os objetos extras escolhem pontos livres. A amostragem cobre os muros e a área de cada objeto, e nenhuma das 3.000 variantes tem peças atravessadas.

## Cenas prontas: 3.000
As cenas ficam em `src/scene/preconfig-shonen.js`. Cada uma combina 40 situações × 3 encenações × 25 planos.

No quadro: `cena preset shonen.choque-energia.afastados.contra-heroico com Kai, Mira`.

Cada cena:
- arruma o elenco: posição, giro e pose;
- põe os objetos de cena;
- põe a câmera.

## Catálogo e MCP
- **Catálogo:** "Objetos › Mangá de ação › grupo" e "Lugares › Mangá de ação › família". Ao todo, são 3.538 objetos e 3.198 lugares.
- **MCP:**
  - `locais_prontos` aceita `variante`;
  - `catalogo_poses` devolve a linha já com o modelo ou a variante.

## Testes
`testes/shonen.mjs` confere:
- **poses:** as 3.011, com ≥ 66° de todas as outras, sem atravessar, as 19 famílias e os exemplos do manual;
- **objetos:** os 3.000 modelos geram peças válidas; quebrado e energizado mudam as peças; a cor muda com o modelo;
- **navio:** compila com o timoneiro;
- **ringue:** a pessoa sobe no tampo;
- **lugares:** os 198, com as 25 variantes, compilando sem atravessar;
- **hora e clima:** o quadro herda os dois do lugar;
- **cenas:** as 3.000, com poses que existem, compilando;
- **Catálogo:** linhas e buscas;
- **inglês e manual:** os nomes em inglês dos objetos e o capítulo 65.

## Teste cego (agente só com o capítulo 65) e correções
O agente fez 8 tarefas, e todas compilaram:
- navio na chuva à noite;
- arena destruída com cena pronta;
- vila ninja em festival;
- praça espiritual abandonada na neve;
- escola de feitiçaria energizada;
- banquete da guilda;
- nuvem voadora e gávea;
- três cenas prontas.

Quatro tarefas precisaram de uma segunda tentativa.

**Corrigido:**
- **Cor do modelo:** dois objetos com o mesmo modelo (por exemplo, dois baús pretos) perdiam a cor por causa da checagem de "cor repetida". Agora cada objeto fica com a cor do seu modelo.
- **Espadachim:** as poses com espada larga agora seguram a espada.
- **Veículo:**
  - **tipo no lugar do nome:** `Kai embarca nuvemVoadora` explica que é preciso pôr o veículo com um nome e lista todos os veículos;
  - **assento errado:** a última palavra da linha vira o assento, e o erro mostra a lista certa.
- **Tamanho:** os objetos com `tamanho` não cresciam no desenho, só na colisão. Agora as peças acompanham a medida; por exemplo, o ringue de 16 m aparece com 16 m.
- **Pessoa em cima de plataforma:** ficava escondida, desenhada por baixo do tampo. Isso valia também para o `palco` antigo. Agora é desenhada por cima.
- **Degraus:** a pessoa fica na altura do degrau em que pisa.
- **Atravessáveis:** círculos, cratera, cúpula, barreira, pilar de luz, fumaça e rastros não empurram mais ninguém.
- **Trono e banquete:** nas cenas prontas, o vilão senta no trono e dois sentam em cadeiras à mesa.
- **Navio:** quem está na gávea fica no cesto, ao lado do mastro, e não dentro dele.
- **Neve:** as manchas de neve ficaram maiores e em maior número.
- **Veículos novos:** bote, trem mágico, barco da guilda, nuvem e nave ficaram ocos, com piso; quem embarca não atravessa o casco.
- **Cenas prontas:** as 3.000 enquadram todas as cabeças, e ninguém fica dentro dos objetos da cena.
- **Catálogo:** a miniatura de cada modelo e de cada variante é desenhada na hora, porque o atlas só tem a base.
- **Manual:**
  - como pôr e embarcar o veículo;
  - `base` para voar;
  - hora e clima: só com variante, e só a hora muda no quadro;
  - quantas pessoas cada situação pede;
  - como ficar em cima de objetos.

## Limitações
- **Lugares ao ar livre:** ficam esparsos na escala real, porque os objetos mantêm o tamanho.
- **Poses geradas:** algumas ficam estranhas, mesmo dentro dos limites.
- **Meditação:** nas cenas prontas, as pernas não ficam assentadas no chão.
- **Altura dos objetos de cena:** não há altura de base; tudo fica no chão.
- **Ondas de energia:** são rastros e esferas, não um feixe contínuo.
- **Clima:** a chuva e a neve não são desenhadas no ar; aparecem só no chão (poças e manchas) e no prompt de imagem.
- **Objetos do lugar e da cena pronta:** uma cena pronta não desvia dos objetos do lugar. Quem cai dentro de um é empurrado para fora, com aviso.
- **Plano frontal do trono:** a cadeira pode cobrir quem está sentado.
