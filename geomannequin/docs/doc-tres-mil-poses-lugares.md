# +3.000 poses, objetos e veículos novos e 78 lugares prontos

Data: 2026-11-27 · Manual: capítulo 64 · Tutorial: "3.000 poses novas, objetos, veículos e lugares"

## Poses novas: 3.441
As poses são geradas por `ferramentas/gerar-poses-tres-mil.mjs` e ficam em `src/scene/poses-tres-mil.js`. A ferramenta combina, em cada família, a base do corpo, os braços e a variação. Depois poda as candidatas no mundo real: de 5.167, ficam 3.441.

Cada pose aceita:
- difere ≥ 66° (soma de 28 juntas) de **todas** as outras, tanto das 2.515 que já existiam quanto das novas;
- não tem o corpo atravessando (≤ 0,72 R);
- fica dentro dos limites;
- não tem deitado flutuando.

Foram descartadas 255 poses por o corpo atravessar e 78 por deitado flutuando.

A ordem de aceite intercala as famílias, para nenhuma família ficar só com as primeiras combinações.

Famílias (71):

| Grupo | Famílias |
|---|---|
| Anime | shōnen, garota mágica, mecha (piloto), samurai, ninja, transformação, vilão, power-up |
| Artes marciais | judô, jiu-jítsu, taekwondo, kung fu dos animais, muay thai, esgrima histórica, kendô, capoeira |
| Danças | flamenco, hula, bollywood, irlandesa, cossaco, axé, funk, valsa, jazz, sapateado, dança aérea |
| Profissões | médico, bombeiro, policial, chef, mecânico, pedreiro, agricultor, garçom, professor, astronauta, mergulhador, fotógrafo, pintor, músico de rua |
| Casa | banho, cozinhar, limpar, vestir-se, maquiagem, celular, computador, cuidar de crianças, pets |
| Esportes | ginástica, surfe, escalada, natação, atletismo, lutas olímpicas, inverno, e-sports |
| Fantasia e terror | magia, guerreiro, monstro, vítima |
| Cinema | noir, faroeste, espionagem, romance, comédia física, pôster/HQ |
| Outras | relação (gestos de uma pessoa); mãos no corpo × 8 posturas novas; pernas cruzadas na cadeira, no sofá, na banqueta, no chão e no ar |

Outros dados:
- **Pose com objeto:** 1.095 poses trazem o objeto que combina (`POSE_OBJETO`). O Catálogo marca "com objeto" e o MCP devolve `objeto_da_pose`.
- **Efeitos sugeridos:** toda pose nova tem efeitos sugeridos (`Kai pose X efeitos 2`).

## Objetos e veículos novos: 111
Ficam em `src/engine/objetos-mundo.js`. São feitos de formas primitivas com peças sólidas: desenho, colisão e contato.

Objetos por área:
- **casa:** 12 objetos;
- **comércio:** 9;
- **saúde e escola:** 8;
- **esporte:** 12;
- **ferramentas:** 10;
- **natureza:** 12;
- **fantasia e terror:** 10;
- **instrumentos:** 7.

Veículos (31):
- **terra:** ônibus de dois andares, bombeiros, viatura, táxi, limusine, jipe, buggy, carro antigo, tanque, empilhadeira, retroescavadeira, triciclo, tuk-tuk, carrinho de golfe, monociclo;
- **trilhos:** bonde, metrô, trem-bala, montanha-russa;
- **água:** caiaque, prancha de surfe, stand-up, gôndola, iate;
- **ar e fantasia:** balão, asa-delta, paraquedas, dirigível, nave, tapete voador, vassoura.

Cada veículo tem assentos nomeados. O teste de ocupantes confere que ninguém fica dentro do veículo.

## Lugares prontos: de 12 para 78
Ficam em `src/scene/locais-prontos-2.js`. São 66 lugares novos:
- **casa:** cozinha, banheiro, sala de jantar, lavanderia, garagem, quintal, varanda, sótão, porão, quarto de criança;
- **cidade:** rua com faixa, praça, beco, estacionamento, posto, feira, mercado, shopping, cinema, teatro, restaurante, bar, café, padaria, barbearia;
- **trabalho e instituições:** escritório, reunião, sala de aula, biblioteca, laboratório, quarto de hospital, centro cirúrgico, recepção, delegacia, tribunal, igreja, academia, estúdio de música, palco de show, estúdio de TV;
- **transporte:** estação de trem, plataforma do metrô, portão de embarque, pista, porto;
- **natureza:** praia, montanha, deserto, caverna, cachoeira, selva, campo, fazenda, acampamento, neve;
- **fantasia, terror e sci-fi:** masmorra, cemitério, casa assombrada, laboratório do cientista louco, corredor da nave, ponte de comando, ringue, dojô, templo, ruínas, mercado medieval.

Cada lugar tem:
- chão;
- paredes com porta e janela;
- os objetos montados (os de verdade: dá para `senta-em` e `usa`);
- marcas onde as pessoas ficam;
- uma câmera sugerida.

Largura e profundidade escalam o desenho. Também valem sinônimos: hospital, metrô, aeroporto, ringue, escola…

Classes de chão novas: `neve` e `gelo`.

## Integração e correções
- **Catálogo:**
  - novo tipo "Lugares prontos";
  - os objetos e os lugares agora têm miniatura. Antes ficavam em branco: a miniatura esperava o atlas e guardava o vazio;
  - grupos novos de objetos: Comércio, Saúde e escola, Natureza, Fantasia e terror;
  - a busca pelo nome exato do objeto põe o objeto primeiro ("moto" → a moto).
- **Câmeras prontas de 15 veículos novos:** `veiculo.bombeiro|viatura|taxi|jipe|buggy|tuktuk|monociclo|caiaque|surfe|gondola|balao|asadelta|nave|tapete|vassoura`, cada um com 5 planos.
- **Legenda:** mostra "moto", não o nome interno "pc-moto".
- **Garupa:** abraça o piloto. As mãos ficam na frente da barriga dele (moto, scooter, custom, jet ski).
- **Na prancha (skate, surfe, stand-up):**
  - o corpo fica solto: o quadril desce, os joelhos dobram cerca de 60°, os braços abrem e a cabeça vira para onde vai;
  - na prancha de surfe, o assento novo `remando` deita a pessoa de bruços.
- **Saxofone:** o bocal fica na boca e as mãos ficam no peito.
- **Prompt de imagem:** os nomes em inglês dos 111 objetos novos.
- **MCP:**
  - `catalogo_poses` aceita `tipo: "lugar"` (com câmera e marcas) e devolve `objeto_da_pose`;
  - `locais_prontos` lista os 78 lugares.

## Testes
`testes/tres-mil-lugares.mjs` confere:
- 3.441 poses registradas;
- diferença ≥ 66° de todas as outras;
- nenhum corpo atravessando;
- 71 famílias;
- efeitos sugeridos;
- objetos das poses;
- 111 objetos;
- surfista remando;
- skatista com os joelhos dobrados;
- garupa com as mãos perto da barriga do piloto;
- 15 câmeras de veículos × 2 planos;
- legenda sem "pc-";
- 78 lugares compilando sem peças atravessadas, com marcas e câmera;
- sinônimos;
- Catálogo (lugares, busca "moto", miniaturas, grupos).

## Limitações
- As poses são geradas por combinação. Algumas ficam estranhas, mesmo dentro dos limites e sem atravessar: "split" aéreo pouco aberto, jiu-jítsu de lado torto, deitado de lado com uma perna esticada.
- Nos lugares de interior, a câmera de fora é bloqueada pelas paredes da frente. A câmera sugerida é alta e de costas (3/4-costas). A câmera ainda gira sozinha quando uma parede tapa o alvo.
- A montanha usa patamares em degraus, não um relevo contínuo.
- Na estação, a cobertura tampa a plataforma na vista de cima.
- A pista do aeroporto usa um avião pequeno: o avião grande passa de 51 m e foge da escala do palco.
- O navio do porto é o modelo antigo (velas).
- Nas famílias de pernas cruzadas por lugar, poucas poses passaram na poda (28). A maioria ficou parecida demais com as que já existiam.
- A legenda do veículo diz "embarca moto", não "pilota a moto".
