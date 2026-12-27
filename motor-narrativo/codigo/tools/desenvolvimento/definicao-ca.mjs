/**
 * Programa CA (2026-12-26): base canônica de animes, gatilhos em níveis e cadeia causal narrativa.
 * Fonte: docs/desenvolvimento/fontes/Grafo-Canone-Animes.json (gerada por tools/canone/gerar-fonte-grafo-ca.mjs a partir do
 * pedido do dono). Mesmo formato de tarefa do programa MN; o estado e as evidências moram no grafo.
 */
import { readFileSync } from 'node:fs';
const RAIZ = new URL('../../', import.meta.url).pathname;
export const FONTE_CA = JSON.parse(readFileSync(RAIZ + 'docs/desenvolvimento/fontes/Grafo-Canone-Animes.json', 'utf8'));
export const PREFIXO_CA = 'CA-';
export const SITUACAO_CA = {
  D07: 'Feito na v5.78: núcleo de The Seven Deadly Sins (canone/lotes e canone/franquias), com fontes da Wikipedia; nível A completo pela cobertura.',
  D08: 'Feito na v5.78: núcleo de One Piece (canone/lotes e canone/franquias), com fontes da Wikipedia; nível A completo pela cobertura.',
  D09: 'Feito na v5.78: núcleo de Sekirei (canone/lotes e canone/franquias), com fontes da Wikipedia; nível A completo pela cobertura.',
  D10: 'Feito na v5.78: núcleo de Neon Genesis Evangelion (canone/lotes e canone/franquias), com fontes da Wikipedia; nível A completo pela cobertura.',
  D11: 'Feito na v5.78: núcleo de Pokémon (jogos e anime; espécies da PokeAPI) (canone/lotes e canone/franquias), com fontes da Wikipedia; nível A completo pela cobertura.',
  D12: 'Feito na v5.78: núcleo de Digimon (Adventure, 02 e Tamers) (canone/lotes e canone/franquias), com fontes da Wikipedia; nível A completo pela cobertura.',
  D13: 'Feito na v5.78: núcleo de Yu-Gi-Oh! (canone/lotes e canone/franquias), com fontes da Wikipedia; nível A completo pela cobertura.',
  D14: 'Feito na v5.78: núcleo de Zatch Bell! (canone/lotes e canone/franquias), com fontes da Wikipedia; nível A completo pela cobertura.',
  D15: 'Feito na v5.78: núcleo de Code Geass (canone/lotes e canone/franquias), com fontes da Wikipedia; nível A completo pela cobertura.',
  D16: 'Feito na v5.78: núcleo de Berserk (canone/lotes e canone/franquias), com fontes da Wikipedia; nível A completo pela cobertura.',
  D17: 'Feito na v5.78: núcleo de Basilisk (canone/lotes e canone/franquias), com fontes da Wikipedia; nível A completo pela cobertura.',
  D18: "Feito na v5.78: núcleo de Hell's Paradise (canone/lotes e canone/franquias), com fontes da Wikipedia; nível A completo pela cobertura.",
  D19: "Feito na v5.79: núcleo de Hunter x Hunter (8 arcos até a expedição de Kakin, 56 personagens, Nen com votos), fontes da Wikipedia; nível A completo pela cobertura.",
  D20: "Feito na v5.79: núcleo de Toriko (eras de Acacia, IGO, Bishoku-kai e NEO, 33 personagens); a página da obra não tem enredo, então os arcos de referência vêm da lista de personagens; nível A completo pela cobertura.",
  D21: "Feito na v5.79: núcleo de Prison School (16 personagens, 5 arcos, só fatos de enredo). O mínimo foi revisto de 20 para 16 porque a lista completa da AniBase e a da Wikipedia têm 16 nomes; a estimativa inicial estava errada, e nada foi inventado para completar.",
  D22: "Feito na v5.79: núcleo de Rosario + Vampire (Temporadas I e II até o fim de Alucard, 40 personagens, 17 espécies); o anime fica como continuidade divergente; nível A completo pela cobertura.",
  D23: "Feito na v5.79: núcleo de Negima com UQ Holder como continuação (as 31 alunas da 3-A, Ala Rubra, Cosmo Entelecheia, final e o neto Tōta); os animes de 2005 e o Anime Final ficam divergentes e Negima!? como não canônico. Elenco com menores: nada sexualizado.",
  D24: "Feito na v5.79: núcleo de Lord of the Mysteries (44 personagens, 5 épocas, os 22 caminhos com Sequências 9 a 0, Clube do Tarô, Tingen, Backlund e o sono do Louco). A Wikipedia não traz enredo; as fontes são o dicionário oficial do Qidian, TV Tropes, The Games Wiki, um artigo da Bilibili e o sumário do volume 1. Os arcos de referência são agrupamentos com fonte, não os 8 volumes.",
  D25: "Feito na v5.79: núcleo de Sakamoto Days (44 personagens, JAA, Ordem, grupo de Slur, presos do corredor da morte); a fonte não dá a ordem fina dos acontecimentos, então os arcos seguem a ordem em que a lista os narra.",
  D26: "Feito na v5.79: núcleo de Mirai Nikki (os 12 donos de diário com destino, os três mundos e o epílogo); as fontes divergem sobre o destino de Minene e o mundo em que Yuno se mata, e esses pontos ficaram de fora.",
  D27: "Feito na v5.79: núcleo de Spy x Family (35 personagens, WISE, Jardim, SSS, Eden, 6 arcos até o Red Circus); a obra está em andamento.",
  D28: "Feito na v5.79: núcleo de Black Clover (62 personagens, esquadrões, elfos, Tríade Sombria, demônios e Lucius); a página da obra não tem enredo, então os arcos vêm dos grupos e destinos da lista de personagens.",
  D29: "Feito na v5.79: núcleo de Yu Yu Hakusho (7 arcos do primeiro caso ao final, 43 personagens, três mundos); os filmes ficam como não canônicos, como a fonte diz.",
  D30: "Feito na v5.79: núcleo de JoJo (as 9 partes, 74 personagens); as Partes 1–6 formam o primeiro universo e as 7–9 o segundo, registrado como continuidade própria.",
  D31: "Feito na v5.79: núcleo de Highschool of the Dead (obra inacabada; 23 personagens, 5 arcos até Shintoko); a lista da Wikipedia nomeia 19, e os outros 4 vêm do elenco de dublagem, da Anibase e da Comic Vine. Só fatos de enredo.",
  D32: "Feito na v5.79: núcleo de Cardcaptor Sakura com Clear Card (29 personagens, 5 arcos); o anime fica divergente (carta Esperança, Meiling). Elenco infantil: sem romance.",
  D33: "Feito na v5.79: núcleo de InuYasha (51 personagens, de Midoriko e Tōga ao final e Yashahime); o anime fica divergente no fim de Naraku e Yashahime como continuação do anime.",
  D34: "Feito na v5.79: núcleo de Rurouni Kenshin (37 personagens, Bakumatsu, Tóquio, Quioto, Jinchū e o prólogo de Hokkaido); só a lista de personagens foi lida, e os anos das obras ficaram em branco por não estarem nela.",
  D35: "Feito na v5.79: núcleo de Akame ga Kill! (36 personagens, 19 eventos do mangá até o fim do Império); a fonte se contradiz sobre Mine e sobre o fim de Esdeath com Tatsumi, e esses pontos ficaram de fora.",
  D36: "Feito na v5.79: núcleo de Overlord (65 personagens, 6 arcos da chegada ao Reino Santo); a ordem dos eventos é a que a própria lista deduz, e o País dos Elfos não está na fonte.",
  D37: "Feito na v5.79: núcleo de Magi com Adventure of Sinbad (47 personagens, Alma Torran, Sindria, Kou, Al-Thamen e o final).",
  D38: "Feito na v5.79: núcleo de Astra Lost in Space (17 personagens, a história oculta e os clones, até Kanata comprar a Astra).",
  D39: "Feito na v5.79: núcleo de Chobits (17 personagens, Freya e Elda, o programa final, o final); só fatos de enredo.",
  D40: "Feito na v5.79: núcleo de Fullmetal Alchemist (39 personagens, de Xerxes ao epílogo); Brotherhood e o anime de 2003 ficam como continuidades secundárias.",
  E19: "Feito na v5.85: Hunter x Hunter no nível B (85 personagens, 48 eventos nos 8 arcos, 30 termos), pela lista de episódios de 2011 e pela lista de personagens; os animes de 1999 e de 2011 contam como continuidades sem divergência registrada.",
  E34: "Feito na v5.85: Samurai X no nível B (77 personagens, 35 eventos nos 4 arcos, 30 termos), pela lista de personagens; o anime tem eventos próprios (Raijūta assassino, Senkaku morto por Sōjirō, Chō contra Amakusa). Corrigida a morte de Usui, que é de Saitō e não do ataque à Aoiya.",
  E21: "Feito na v5.89: Prison School no nível B (16 personagens nomeados, 31 eventos nos 5 arcos, 30 termos), pela Wikipedia em japonês; o drama conta como continuidade sem divergência registrada e o anime tem evento próprio. Só fatos de enredo, sem nada sexualizado.",
  E24: "Feito na v5.89: Lord of the Mysteries no nível B (88 personagens, 19 eventos nos 3 arcos, 31 termos). O elenco junta as listas de Beyonders por caminho da Wiki, o guia lotm.carrd.co, o Qidian, a Bilibili e o TV Tropes, e personagensNomeados passou a ser o total dessa união (88), com nota no manifesto. O donghua tem evento próprio, pelas diferenças registradas pela FandomWire.",
  H01: "Feito na v5.89: Quatro agentes revisores, que não escreveram os dados, conferiram contra a fonte citada uma amostra reproduzível (tools/canone/amostra-auditoria.mjs) de 120 afirmações: um evento, um personagem e um termo de cada franquia. De primeira: 85 confirmadas (70,8%), 26 parciais, 8 não confirmadas e 1 fonte inacessível. As 35 foram tratadas: 19 corrigidas, 5 com fonte trocada, 3 removidas e 8 reconferidas (papel padrão \"neutro\" ou trecho lido pela busca). Registro em canone/auditoria/auditoria-h01.json.",
  H02: "Feito na v5.89: tools/canone/consistencia.mjs confere cada continuidade com os eventos que ela herda: ninguém age nem muda de estado depois de morrer, idades possíveis, genealogia sem ciclo e afiliações sem repetição. Achou 12 contradições, todas corrigidas: Akame ga Kill! (anime), Sekirei (anime) e Yu Yu Hakusho (Netflix) passaram a divergentes; Black Clover e Evangelion tiveram a ordem ajustada; Yu-Gi-Oh! ganhou o evento do anime em que Pegasus sobrevive; Cardcaptor Sakura marca a viagem ao passado. Agora: 0 contradições em 40 franquias.",
  H03: "Feito na v5.89: tools/canone/relatorio-final-ca.mjs gera docs/desenvolvimento/RELATORIO_FINAL_CA.md só dos dados (níveis, totais, consistência, auditoria e lacunas); o teste regenera o texto e compara com o arquivo.",
  H04: "Feito na v5.89: docs/desenvolvimento/MANUAL_AUTOR_CANONE.md cobre franquia, continuidade, ponto de corte, modo de entrada, crossover, como escrever um lote e as verificações. O exemplo exemplos/canone/manual-autor.mjs roda no teste: Yu Yu Hakusho com transmigração no corpo de Kuwabara, um capítulo e uma viagem até Naruto.",
  H05: "Feito na v5.89: o teste de encerramento confere as 114 tarefas do CA (todas concluídas, com evidência que existe e dependências válidas), roda o validador nas 40 franquias e exige fonte do manifesto em todo registro de todo módulo e da cosmologia.",
  E09: "Feito na v5.88: Sekirei no nível B (65 personagens, 31 eventos nas 5 fases, 30 termos), pela lista de personagens e pela Wikipedia em japonês; o anime tem eventos próprios. Só fatos de enredo.",
  E11: "Feito na v5.88: Pokémon no nível B (117 personagens, 105 eventos nos 19 arcos, 31 termos), pelos artigos de cada jogo principal e dos dois Legends, pelas temporadas do anime e por Pokémon Adventures, que entra como continuidade própria.",
  E12: "Feito na v5.88: Digimon no nível B (110 personagens, 66 eventos nos 8 arcos, 31 termos), pelas listas de episódios de Adventure, 02 e Tamers, pelos filmes Kizuna e The Beginning e pelos artigos de Frontier, Data Squad, Fusion, App Monsters, Adventure 2020, Ghost Game e Beatbreak, cada uma com eventos próprios.",
  E13: "Feito na v5.88: Yu-Gi-Oh! no nível B (152 personagens, 63 eventos nos 8 arcos, 31 termos), pela lista de personagens, pela Wikipedia em japonês, por The Dark Side of Dimensions e pelos artigos das sete séries seguintes, cada uma com eventos próprios.",
  E18: "Feito na v5.88: Hell's Paradise no nível B (38 personagens, 21 eventos nos 3 arcos, 30 termos), pela Wikipedia em japonês; o anime conta como continuidade sem divergência registrada.",
  E23: "Feito na v5.88: Negima no nível B (69 personagens, 48 eventos nos 7 arcos, 32 termos), pela Wikipedia em japonês e em inglês; os dois animes e o Anime Final têm eventos próprios. Nada romântico nem sexualizado.",
  F03: "Feito na v5.88: Os 161 Digimon do catálogo de parceiros têm nível e atributo: 100 pelo jogo de cartas, 56 pelo Digimon Reference Book (cópia do projeto DigimonQL) e 5 Appmon com grau e tipo do Appmon Reference Book (teste CA-F03).",
  F05: "Feito na v5.88: Cada série de Yu-Gi-Oh! tem regras e o baralho principal do protagonista e do rival com fonte (teste CA-F05); Sevens e Go Rush!! não têm rival fixo nas fontes, e o baralho de Yuhi e Yuamu fica como lacuna.",
  E07: "Feito na v5.87: The Seven Deadly Sins no nível B (112 personagens, 38 eventos nos 5 arcos, 30 termos), pela lista de personagens (incluindo a sequência Four Knights) e pelo filme Prisioneiros do Céu, que entra como evento do anime.",
  E15: "Feito na v5.87: Code Geass no nível B (75 personagens, 40 eventos nos 6 arcos, 31 termos), pela lista de personagens, por Akito the Exiled e por Re;surrection, que entra como evento da continuidade dos filmes.",
  E29: "Feito na v5.87: Yu Yu Hakusho no nível B (77 personagens, 51 eventos nos 7 arcos, 30 termos), pela lista de personagens, pelo filme Poltergeist Report e pela série da Netflix; o anime tem eventos próprios. Sensui morre da doença, não na luta.",
  E36: "Feito na v5.87: Overlord no nível B (110 personagens, 37 eventos nos 6 arcos, 31 termos), pela lista de personagens; o anime conta como continuidade sem divergência registrada.",
  E37: "Feito na v5.87: Magi no nível B (93 personagens, 47 eventos nos 7 arcos, 31 termos), pela lista de personagens e pelo artigo da obra; o anime conta como continuidade sem divergência registrada.",
  E02: "Feito na v5.86: Dragon Ball no nível B (97 personagens, 81 eventos nos 15 arcos, 31 termos), pelas listas de episódios de Dragon Ball e Dragon Ball Z, pela lista de capítulos de Dragon Ball Super e pelo filme O Renascimento de F, que entra como evento do anime. A Força Ginyu foi corrigida: o capitão não morre na luta com Vegeta.",
  E03: "Feito na v5.86: Naruto no nível B (92 personagens, 74 eventos nos 11 arcos, 31 termos), pelas temporadas de Naruto e Shippuden, por The Last como evento do anime e pelos capítulos de Boruto. O gatilho do marco da ponte passou de G0 a G1 (morte-de-amigo).",
  E04: "Feito na v5.86: Bleach no nível B (143 personagens, 46 eventos nos 7 arcos, 30 termos), pelas temporadas 1, 3, 4 (Bount, só do anime) e 16; a morte de Tsukishima passou para o evento próprio.",
  E06: "Feito na v5.86: My Hero Academia no nível B (112 personagens, 59 eventos nos 9 arcos, 30 termos), pelas temporadas 1 a 6, com eventos só do anime e o epílogo.",
  E08: "Feito na v5.86: One Piece no nível B (200 personagens, 76 eventos nos 11 arcos, 30 termos), pelos resumos das temporadas 1, 4, 6, 9, 10, 13, 14, 15, 17, 19, 20 e 21 do anime; o arco Ice Hunter entra como evento só do anime. Limite: Elbaph tem só um evento, porque a temporada que o cobre não tem resumos.",
  E14: "Feito na v5.86: Zatch Bell! no nível B (107 personagens, 35 eventos nos 5 arcos, 34 termos), pela lista de personagens e pelos termos da Wikipedia em japonês; o anime, divergente, tem eventos próprios (Zeno não se arrepende, final em aberto com Zatch e Brago).",
  E16: "Feito na v5.86: Berserk no nível B (79 personagens, 35 eventos nos 5 arcos, 31 termos), pela lista de episódios de 1997, pela série de 2016 e pelo artigo do mangá; o anime conta como continuidade sem divergência registrada. Conteúdo adulto: só fatos de enredo.",
  E28: "Feito na v5.86: Black Clover no nível B (143 personagens, 28 eventos nos 4 arcos, 30 termos), pela temporada 1 e pelo filme Code (Conrad); o anime conta como continuidade sem divergência registrada.",
  E30: "Feito na v5.86: JoJo's Bizarre Adventure no nível B (127 personagens, 66 eventos nas 9 partes, 30 termos), pela lista de personagens e pelos artigos de Stone Ocean, Steel Ball Run, JoJolion e The JoJoLands; Esidisi e Wamuu morrem nos próprios eventos.",
  E33: "Feito na v5.86: InuYasha no nível B (90 personagens, 34 eventos nos 5 arcos, 31 termos), pelas temporadas 1 e 3 (Bando dos Sete) e por Yashahime; o anime passou a continuidade secundária sem divergência registrada.",
  E01: "Feito na v5.84: Jujutsu Kaisen no nível B (118 personagens, 81 eventos nos 12 arcos, 30 termos), pelas temporadas 1 e 3, pelo filme Jujutsu Kaisen 0 e pela lista de personagens; o anime conta como continuidade sem divergência registrada; os romances têm dois contos registrados pelas sinopses da editora. Referência de elenco: 116, o que a lista da fonte nomeia (decisão 317).",
  F07: "Feito na v5.84: todos os 584 termos das 40 franquias têm forma em português, forma original e fonte que existe na franquia (teste CA-F07). Limite: a forma em português é a tradução usada pelo motor; os nomes oficiais das edições brasileiras não foram conferidos termo a termo, porque nenhuma fonte acessível os reúne.",
  E05: "Feito na v5.83: Demon Slayer no nível B (93 personagens, 48 eventos nos 8 arcos, 30 termos), pelas páginas das temporadas 1 e 2 e pela lista de personagens; o anime conta como continuidade sem divergência registrada. As mortes de Gyomei, Obanai e Mitsuri viraram eventos próprios, depois da queda de Muzan.",
  E40: "Feito na v5.83: Fullmetal Alchemist no nível B (74 personagens, 46 eventos nos 7 arcos, 30 termos), pela lista de episódios de Brotherhood; Brotherhood (Isaac McDougal) e o anime de 2003 (Dante, Sloth como Trisha, Shamballa) têm eventos próprios. Referência de elenco: 66, o que a lista da fonte nomeia (decisão 317).",
  E17: "Feito na v5.82: Basilisk no nível B (31 personagens, 28 eventos com todas as baixas da guerra dos dez pela lista de episódios, 30 termos); o anime conta como continuidade sem divergência registrada.",
  E31: "Feito na v5.82: Highschool of the Dead no nível B (23 personagens, 22 eventos, 30 termos); os arcos do shopping e de Shintoko viraram um só (Depois do pulso), porque a fonte não os separa; o OVA da ilha é evento próprio do anime.",
  E32: "Feito na v5.82: Cardcaptor Sakura no nível B (30 personagens, toda a lista da fonte; 28 eventos; 30 termos); o anime, divergente, tem eventos próprios (Meiling, Masaki, a carta Esperança); sem nada romântico. O arco Resolução foi juntado ao de Eriol.",
  E10: "Feito na v5.81: Evangelion no nível B (37 personagens, 34 eventos em 4 arcos com os Anjos da série, 31 termos); o mangá de Sadamoto e Rebuild têm eventos próprios marcados (fontes: lista de episódios, The End of Evangelion, Rebuild e mangá).",
  E20: "Feito na v5.81: Toriko no nível B (57 personagens, 20 eventos, 30 termos); o anime tem evento próprio (os especiais com One Piece e Dragon Ball Z).",
  E22: "Feito na v5.81: Rosario + Vampire no nível B (56 personagens, 25 eventos, 30 termos); o anime, divergente, tem eventos próprios (Apsara, Kuyo, Issa como terceiro Senhor das Trevas). Removida a duplicata Aqua/Akua Shuzen.",
  E25: "Feito na v5.81: Sakamoto Days no nível B (64 personagens, 25 eventos, 30 termos); o anime conta como continuidade sem divergência registrada (decisão 321).",
  E26: "Feito na v5.81: Mirai Nikki no nível B (28 personagens, 24 eventos, 30 termos, com os nomes dos diários); anime e Paradox com eventos próprios. Corrigida a morte de Reisuke (Yukiteru o detém; ele morre depois de dar o antídoto) e retirado quem mata Tsukishima, que as duas fontes contam diferente.",
  E27: "Feito na v5.81: Spy x Family no nível B (51 personagens, 36 eventos das três temporadas, 30 termos); o filme Code: White tem eventos próprios e o anime conta como continuidade sem divergência registrada. Os arcos foram refeitos: o sequestro dos ônibus é do Red Circus e vem depois do cruzeiro.",
  E35: "Feito na v5.81: Akame ga Kill! no nível B (45 personagens, toda a lista da fonte; 25 eventos; 30 termos); o anime tem eventos próprios (Tatsumi morre; Esdeath se congela com o corpo dele). A referência de elenco caiu de 60 para 45 porque a fonte nomeia 45 (decisão 317).",
  E39: "Feito na v5.81: Chobits no nível B (17 personagens, 19 eventos, 30 termos); o anime tem eventos próprios (a queda de Freya, o episódio extra da faculdade).",
  E38: "Feito na v5.81: Astra Lost in Space no nível B (17/17 personagens, 5 arcos com 5 ou mais eventos, 30 termos); o anime conta como continuidade fiel porque a fonte o descreve inteiro sem registrar mudanças (decisão 321).",
  B06: "Feito na v5.80: escreverObra aceita gatilhosCatalogo e devolve um diário à parte (os eventos do núcleo são congelados) com o gatilho e o nível de cada evento motivado; sem marco canônico fica o primitivo G0, sem adivinhar gatilho de franquia. Textos idênticos com e sem a opção.",
  F01: "Feito na v5.80: 1.025 espécies e 1.579 formas da PokeAPI (canone/catalogos/pokemon/formas.json) e os 22 jogos principais com região, vilões e enredo pela Wikipedia (jogos.json).",
  F02: "Feito na v5.80: 920 golpes, 315 habilidades, tabela de tipos 18×18 e 391 itens-chave da PokeAPI, contados contra os CSV.",
  F03: "Parcial, aberta: parceiros e evoluções de 10 séries (Adventure a Beatbreak) pela Wikipedia; nível e atributo de 100 das 161 espécies pelos dados oficiais do jogo de cartas (coleções até BT8). Faltam bebês, Appmon e séries novas: o banco oficial e os sites com tabelas completas não abrem daqui.",
  F04: "Feito na v5.80: catálogos de poderes de One Piece, JoJo, Bleach, My Hero Academia, Naruto, Hunter x Hunter, Black Clover e Demon Slayer gerados da base (35 a 97 poderes cada, com dono e regras do sistema); crescem com o aprofundamento.",
  F05: "Parcial, aberta: regras de cada série (dos Jogos das Sombras ao Rush Duel) e baralhos de Yugi, Atem, Kaiba, Joey, Pegasus, Mai, Paradox, Yusei, Jack e Yuya; as páginas lidas não dão os baralhos de Jaden, Yuma, Yusaku, Yuga e outros.",
  F06: "Feito na v5.80: os 22 caminhos com as Sequências 9 a 0 (artigo da Bilibili), as divindades e um artefato selado (dicionário do Qidian).",
  F08: "Feito na v5.79: índice das cosmologias gerado dos dados (docs/desenvolvimento/INDICE_COSMOLOGIAS.md e .json): 40 franquias, 172 eras.",
  G01: "Feito na v5.79: famílias de poder por franquia (canone/crossover/familias.json, escritas à mão a partir dos sistemas) e matriz gerada com os 1.560 pares: 460 converter, 983 enfraquecer, 117 proibir, cada um com motivo (engine/src/canone-crossover.js).",
  G02: "Feito na v5.79: compilarCrossover junta duas ou mais franquias, cada uma no seu ponto de corte, converte os poderes do viajante, acha pontes canônicas entre gatilhos e gera capítulos. Limite: personagens sem estreia registrada aparecem em qualquer ponto (Boruto no começo de Naruto), a corrigir no aprofundamento.",
  G03: "Feito na v5.79: as 40 franquias compilam uma entrada de transmigração ou reencarnação e geram um capítulo, com marcos só depois do corte e elenco vivo no corte.",
  G04: "Feito na v5.80: planejarViagem e tools/canone/demo-viajante.mjs: Ren vai de Naruto a Demon Slayer e Mirai Nikki com memória, inventário e o Rasengan convertido (converter, converter, enfraquecer); obra em docs/desenvolvimento/execucoes/ca-g04/.",
  G05: "Feito na v5.80: com marcosCanonicos, o enredo genérico transforma cada marco do ponto de corte numa cena de resolução; o diário de gatilhos liga o evento ao gatilho do cânone (G2–G4) e explicarEvento devolve a cadeia completa.",
  A01: 'Feito na v5.78: docs/desenvolvimento/ANALISE_CADEIA_CAUSAL.md — a cadeia do dono fica, com 5 etapas acrescentadas (disposição, percepção, avaliação, plano, reação), conflito antecipado ou encontrado, resultado separado de consequência, e o laço consequência → gatilho.',
  A02: 'Feito na v5.78: engine/src/cadeia-narrativa.js — 12 etapas, ordem parcial, motivo com raiz na disposição, desfecho de Swain, consequência com dimensão e prazo; validarRede confere as ligações entre cadeias.',
  A03: 'Feito na v5.78: explicarEvento monta a cadeia de um evento real do diário; cada etapa diz se foi registrada, inferida (com a regra) ou está ausente (com o motivo).',
  B01: 'Feito na v5.78: engine/src/gatilhos.js — níveis G0 a G5, vários pais, pai sempre mais abstrato, sem ciclo, todo gatilho chega a um primitivo; tropo G2 precisa de pai G1.',
  B02: 'Feito na v5.78: canone/gatilhos/g0.json — 18 primitivos com avaliações, fontes motivacionais, desejos, objetivos, conflitos, desfechos e consequências que apontam para outros primitivos.',
  B03: 'Feito na v5.78: canone/gatilhos/g1.json — 155 situações arquetípicas ligadas a G0.',
  B04: 'Feito na v5.78: canone/gatilhos/g2.json — 130 tropos (transmigração, reencarnação, isekai, inserção, regressão, crossover, batalha, mecha, horror, jogo mortal, monstros parceiros, cartas, espionagem, romance e outros).',
  B05: 'Feito na v5.78: generalizar, concretizar pelo universo, transpor entre franquias (sobe até onde ainda faz sentido e desce no destino), sugerir e instanciar (G5).',
  C01: 'Feito na v5.78: engine/src/canone-base.js — formato 1 da franquia (13 módulos), validador com integridade referencial, fonte e continuidade por afirmação, causa antes do efeito e ninguém agindo depois de morrer.',
  C02: 'Feito na v5.78: tools/canone/lib-canone.mjs (ingerir sem duplicar, gravar, carregar) e tools/canone/ingerir-pokeapi.mjs (1.025 espécies de Pokémon do banco aberto da PokeAPI).',
  C03: 'Feito na v5.78: coberturaFranquia (níveis A, B e C) e tools/canone/cobertura.mjs → COBERTURA_CANONE.md.',
  C04: 'Feito na v5.78: engine/src/canone-compilar.js — pacote de enredo genérico a partir de um ponto de corte: elenco vivo, lugares com sentidos, regras, objetos e os próximos marcos canônicos; gera capítulo.',
  C05: 'Feito na v5.78: estadoNoPonto — quem existe, está vivo, onde, com que afiliação e poder depois de um evento, em qualquer continuidade (divergentes herdam a principal até divergir).',
  C06: 'Feito na v5.78: modos de entrada transmigração, reencarnação, inserção, troca de corpo, invocação e regressão no compilador.',
  C07: 'Feito na v5.78: eras com âncora antes, durante e depois da obra; linhaDasEras ordena do início dos tempos ao epílogo.',
  D01: 'Feito na v5.78: núcleo de Jujutsu Kaisen (canone/lotes e canone/franquias), com fontes da Wikipedia; nível A completo pela cobertura.',
  D02: 'Feito na v5.78: núcleo de Dragon Ball (canone/lotes e canone/franquias), com fontes da Wikipedia; nível A completo pela cobertura.',
  D03: 'Feito na v5.78: núcleo de Naruto e Boruto (canone/lotes e canone/franquias), com fontes da Wikipedia; nível A completo pela cobertura.',
  D04: 'Feito na v5.78: núcleo de Bleach (canone/lotes e canone/franquias), com fontes da Wikipedia; nível A completo pela cobertura.',
  D05: 'Feito na v5.78: núcleo de Demon Slayer (canone/lotes e canone/franquias), com fontes da Wikipedia; nível A completo pela cobertura.',
  D06: 'Feito na v5.78: núcleo de My Hero Academia (canone/lotes e canone/franquias), com fontes da Wikipedia; nível A completo pela cobertura.',
};
export const DISPENSAS_CA = Object.freeze({});
export const NAO_HOMOLOGADAS_CA = Object.freeze({});
const ARQ_TESTE = { A: 'fase-a', B: 'fase-b', C: 'fase-c', D: 'franquias-nucleo', E: 'franquias-aprofundamento', F: 'catalogos', G: 'crossover', H: 'encerramento' };
const DOD = 'Definição de concluído: teste positivo e negativo, dados com fonte por afirmação, validador sem erro, textos de controle do piloto inalterados quando o gerador não muda';
export function tarefasCA() {
  const base = FONTE_CA.tarefas.map((t) => ({ ...t, dependencias: [...t.dependencias] }));
  const por = new Map(base.map((t) => [t.id, t]));
  for (const id of [...Object.keys(DISPENSAS_CA), ...Object.keys(NAO_HOMOLOGADAS_CA)]) for (const t of base) { const i = t.dependencias.indexOf(id); if (i >= 0) { t.dependencias.splice(i, 1); (t.semDependenciaDispensada ||= []).push(id); } }
  const nivel = new Map(); const niv = (id) => { if (nivel.has(id)) return nivel.get(id); const t = por.get(id); const n = 1 + Math.max(0, ...t.dependencias.map(niv)); nivel.set(id, n); return n; };
  return base.map((t) => {
    const f = FONTE_CA.fases[t.fase]; const idp = PREFIXO_CA + t.id;
    return {
      id: idp, programa: 'CA', refPrompt: t.id, fase: PREFIXO_CA + t.fase, titulo: t.tarefa, descricao: `${f.titulo}: ${t.tarefa}. Aceite mínimo: ${t.aceite}.`,
      categoria: f.titulo, tipo: 'macrotarefa', origem: 'pedido', prioridade: t.prioridade, onda: niv(t.id), legado: [],
      dependencias: t.dependencias.map((d) => PREFIXO_CA + d), ...(t.semDependenciaDispensada ? { semDependenciaDispensada: t.semDependenciaDispensada.map((d) => PREFIXO_CA + d) } : {}),
      ...(DISPENSAS_CA[t.id] ? { dispensa: DISPENSAS_CA[t.id] } : {}), ...(NAO_HOMOLOGADAS_CA[t.id] ? { naoHomologada: NAO_HOMOLOGADAS_CA[t.id] } : {}),
      subtarefas: [], criteriosAceitacao: [t.aceite, DOD], testesObrigatorios: [`tests/ca/${ARQ_TESTE[t.fase]}.test.js › ${idp} ${t.aceite}`],
      arquivosAfetados: f.areas.split(/,\s*/).map((a) => (/\.js$/.test(a) && !a.includes('/') ? 'engine/src/' + a : a)),
      riscos: [/^[ABG]/.test(t.fase) ? 'pode mudar o texto gerado: atrás de opção até o A/B aprovar; textos de controle conferidos' : 'dado errado ou sem fonte: validador, fonte por afirmação e auditoria de amostra'],
      migracao: null, rollback: 'reverter o commit; a base canônica é dado versionado e o gerador padrão não depende dela',
      estimativaComplexidade: /^[DE]/.test(t.fase) ? 4 : t.prioridade === 'P2' ? 3 : 3,
      notas: SITUACAO_CA[t.id] || null, estado: 'pendente', evidencias: [],
    };
  });
}
export function requisitosCA(tarefas) {
  const R = [];
  for (const [f, x] of Object.entries(FONTE_CA.fases)) R.push({ id: 'REQ-CA-' + f, origem: 'pedido do dono 2026-12-26 · ' + f, titulo: `${x.titulo} (${x.prioridade})`, tarefas: tarefas.filter((t) => t.fase === PREFIXO_CA + f).map((t) => t.id), obrigatorio: x.prioridade !== 'P2' });
  const rig = [
    ['Toda afirmação canônica tem fonte e a continuidade de onde vem', ['C01', 'H01', 'H05']],
    ['Gatilhos em níveis do abstrato ao concreto, todos ligados a um primitivo', ['B01', 'B02', 'B03', 'B04', 'B05']],
    ['A cadeia causal explica cada evento motivado, do gatilho às consequências', ['A01', 'A02', 'A03', 'G05']],
    ['Crossover possível entre quaisquer franquias da base', ['G01', 'G02', 'G04']],
    ['Linha do tempo de cada franquia do início dos tempos ao ponto mais recente', ['C07', 'F08', 'H02']],
  ];
  rig.forEach(([titulo, ids], i) => R.push({ id: `REQ-CA-CR-${String(i + 1).padStart(2, '0')}`, origem: 'pedido do dono 2026-12-26 · critérios', titulo, tarefas: ids.map((x) => PREFIXO_CA + x), obrigatorio: true }));
  return R;
}
