# Os 86 manequins: formas de corpo e criaturas

Data: 2026-11-28 · Manual: capítulo 66 · Tutorial: "86 manequins: formas de corpo e criaturas"

**Ideia.** Um manequim é um plano corporal. Muitos seres usam o mesmo plano e só mudam a escala e os detalhes: o manequim de cachorro serve para cavalo; o humano serve para gigante. A lista dos 86 fica em `src/scene/manequins.js`. No Catálogo, o tipo "Manequins (corpos)" traz 86 grupos e 249 espécies. No MCP, a ferramenta é `manequins`.

## Formas a partir do humano
O código fica em `src/engine/corpos.js` (geradores e definições) e `src/scene/formas.js` (cena).

A pessoa continua sendo o manequim humano: poses, rosto, expressões, falas e animações valem todas. A forma esconde a parte trocada e põe anexos. Os anexos são objetos do tipo `anexo`, com as peças calculadas a cada atualização a partir das juntas: pelve, peito, costas, cabeça, ombros, quadris, joelhos e tornozelos. Eles acompanham a pose, a escala e o giro.

**Modos:**
- **Troca a parte de baixo:** as pernas somem do desenho e da colisão, e o anexo encosta no chão ou flutua. Vale para:
  - sereia e tritão;
  - naga e lâmia;
  - fantasma, gênio e espectro;
  - centauro, taurocentauro e "leãotauro" (o corpo vem do manequim de quadrúpede, sem cabeça);
  - aracne e drider;
  - elemental de fogo, de água e de pedra;
  - esfinge e mantícora (só a cabeça humana fica);
  - lobisomem, fauno, minotauro e homem-gato (pernas de bicho, com jarrete e pata ou casco).
- **Soma partes:** o humano inteiro continua e ganha:
  - cauda: lagarto, demônio, macaco, raposa, gato, lobo, kaiju, escorpião;
  - asas: de penas, de membrana ou de inseto;
  - braços extras: 4 ou 6;
  - cabeças extras: cópias só da cabeça, no desenho;
  - galhos (ente);
  - armadura (mecha).
- **Só proporção:** atarracado, esguio, brutamontes, gigante, titã, elfo, orc…

**No texto:**
- `Kai sereia` no elenco;
- `Kai forma centauro` ou `Kai sem-forma` no quadro;
- `Kai forma-pose nadando` (postura pronta);
- `Kai cauda curva 40` (pose de um anexo);
- `Kai forma-altura 4` (altura acima do chão).

**Posturas prontas:** sereia (5), naga (5), fantasma (4), centauro (5), esfinge (3), aracne (2), alado (4), cauda (4), braços (2), elemental (2).

**Integração:**
- **Salvar e carregar:** guardam a forma, a pose dos anexos e o que desfazer.
- **Barra de comando:** a forma passa no texto do palco.
- **Colisão:** o anexo não colide com o dono.
- **Prompt de imagem:** descreve o corpo, por exemplo "centaur: human torso on a four-legged animal body". O anexo não aparece como objeto.

**Mudanças no motor:**
- **Plataformas:** a pessoa em cima de uma plataforma era desenhada por baixo do tampo; agora é desenhada por cima (`camadas.js`).
- **Quadrúpede:** ganhou a opção `semCabeca`, uma ou mais cabeças extras (`cabecas`) e pares extras de patas (`pares`).

## Animais e criaturas novos
**Quadrúpedes:** saurópode, rato, coelho, esquilo, hamster, capivara, toupeira, cavalo de 8 patas, fera de 6 patas, cão de 3 cabeças, quimera, hidra.

**Aves:** dodô, ave do terror.

**Pinípedes:** morsa (com presas), leão-marinho.

**Membrana:** morcego, pterossauro.

**19 planos novos** (em `src/engine/criaturas-2.js`, 57 espécies):
- **saltador:** canguru, wallaby, coelho em pé;
- **inseto voador:** libélula, abelha, vespa, borboleta, mariposa, besouro;
- **molusco:** lesma, caracol;
- **verme:** sanguessuga, verme gigante;
- **raia:** raia, manta, linguado;
- **plesio:** plesiossauro, mosassauro, monstro do lago;
- **radial:** água-viva, estrela-do-mar, ouriço, anêmona;
- **miriápode:** centopeia, lacraia, embuá;
- **gosma:** slime, ameba, gelatina viva;
- **orbe:** olho flutuante, espírito-esfera, fogo-fátuo;
- **planta:** planta carnívora, flor-monstro, mandrágora;
- **cogumelo:** cogumelo andante;
- **mímico:** baú, casa com pernas, armário;
- **enxame:** insetos, corvos, espíritos;
- **máquinas:**
  - andador (mecha de pernas invertidas);
  - robô aranha;
  - esteira (tanque-robô, robô doméstico);
  - drone.

**Poses e animações:**
- 10 poses de criatura novas;
- 15 animações novas: pular, voar como inseto, pousado, rastejar, emergir, nadar, pulsar, quicar, flutuar, voar como drone, abocanhar, balançar, andar de patas, esteira, girar a torre.
- O verbo `anda` escolhe a animação certa para cada plano.

## Rodada 2: aperfeiçoamento e 18 corpos novos
Data: 2026-11-28.

**Postura base** (`src/engine/forma-post.js`): cada forma pode somar desvios à pose, em graus — coluna, pescoço, cabeça, flexão e abertura do braço, cotovelo, quadril, joelho e tornozelo (`p.fmPost`). O desvio vale por cima de qualquer pose ou animação. Exemplos: zumbi com os braços à frente; troll, yeti e gorila curvados, com braços até o joelho; goblin de joelhos dobrados; corcunda; rastejante de quatro.

**Escala da cabeça** (`p.fmCabeca`, de 0,35 a 2,6): escala o quadro da cabeça em volta do queixo. Vale para grey, chibi e gnomo, para a cabeça gigante e a minúscula, e encolhe a cabeça humana por dentro da cabeça de bicho.

**Proporções fora dos controles:** salvar e carregar agora guardam `formaProp`. Antes, o carregamento cortava braço, perna e pescoço nos limites dos controles, e por isso slender, troll e grey saíam iguais ao humano.

**Emendas lisas:**
- Tubos com `emenda` não desenham a tampa nem o anel; as esferas das juntas têm `semContorno`.
- Vale para sereia, naga, fantasma, caudas e tentáculos.
- A "cintura" veste a pelve humana e vira a primeira peça do anexo.
- O centauro troca as caixas do quadrúpede por tubos e põe a cintura humana sobre o peito do cavalo.
- A esfinge mantém o pescoço do leão até o queixo humano (antes, a cabeça ficava solta).

**Peças novas:**
- cabeça de bicho: touro, lobo, chacal, raposa, gato, lagarto, corvo, morcego e peixe; a boca abre com a mandíbula do rosto;
- adornos: chifres, carneiro, fauno, orelhas de elfo, goblin e raposa, presas, olho único e auréola;
- pernas de ave;
- braços da forma: dois cotovelos, tentáculo, braço-asa e toco (o braço humano some do desenho e da colisão);
- pernas de tentáculo;
- lençol, manto com capuz, ossos, faixas, nadadeiras e corcova.
- **Redesenhados:** elemental de fogo (línguas que sobem), de água (cone e ondas em espiral) e de pedra (rochas lapidadas); as asas (raiz nas escápulas, coberteiras); o ente (casca e galhos dos ombros); o mecha; o golem de pedra.

**18 manequins novos (69 a 86):**
- pescoço longo, braços longos, dois cotovelos, pernas longas;
- pernas de ave, harpia, corcunda, rastejante;
- braços de tentáculo, cila, sem braços, cabeça gigante ou minúscula;
- fantasma de lençol, espectro de manto, esqueleto, múmia;
- cabeça de bicho (anúbis, homem-peixe, homem-raposa, homem-lobo), ciclope.

**Filme:** quando a pessoa anda, o anexo anda junto (`poseAuto` em `formas.js`). As patas do centauro e da aracne seguem o passo humano, a cauda balança, e a névoa, a cauda de peixe e os tentáculos ondulam.

**Enquadramento:**
- Assuntos muito grandes (o kaiju) ganham mais passos de câmera, e a lente abre quando a distância chega ao máximo.
- O plano geral enquadra quem tem forma pelo corpo de verdade.
- A cabeça extra entra na colisão.

## Testes
`testes/manequins.mjs` confere:
- a lista dos 68 e todas as espécies;
- as 63 espécies de forma compilando e desenhando;
- sem pernas na colisão e o anexo no chão ou flutuando;
- a esfinge com só cabeça e pescoço;
- o anexo acompanhando quando a pessoa anda e gira;
- todas as posturas;
- a pose numérica do anexo;
- `sem-forma`;
- a cabeça extra;
- o erro de forma inexistente;
- salvar e carregar;
- a barra do palco;
- o prompt de imagem;
- as espécies de criatura compilando e desenhando;
- patas e cabeças extras;
- as animações no filme;
- Catálogo, linhas, busca e manual.

## Limitações
- **Animação dos anexos:** o anexo segue o passo humano. Asas e posturas mudam por plano, e não há ciclo próprio de bater asas no filme.
- **Cabeça extra:** é cópia da cabeça (mesma expressão).
- **Cabeça de bicho:** cobre a cabeça humana encolhida. Por isso as expressões do rosto não aparecem; só a boca do bicho abre.
- **Estilo:** os anexos são peças sólidas (tubos e elipsoides), mais simples que a malha anatômica do humano.
- **Enquadramento:** as câmeras prontas enquadram a pessoa; asas e caudas grandes podem sair do quadro.
- **Criaturas novas:** são desenhos por plano (sem ossos no modo esqueleto) e algumas poses gerais não mexem em todas.
