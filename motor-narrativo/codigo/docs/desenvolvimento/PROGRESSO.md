# Progresso da implementação da especificação mestra (v4.0 → v6.0+)

O estado autoritativo é `GRAFO_TAREFAS.json` e `REQUISITOS.json`, com dois programas: o legado (especificação mestra v6, 417 tarefas e 206 requisitos, concluído) e o programa MN (motor procedural local, desde 2026-12-24). Os números saem de `tools/desenvolvimento/calcular-progresso.mjs` (campo `porPrograma`); progresso é contado por **requisito satisfeito**, não por tarefa marcada. A reconciliação do legado (o que cada requisito tem de unidade, integração, efeito na geração e pendência) está em `docs/desenvolvimento/mn/RECONCILIACAO_LEGADO.md`.

## Incremento 203 · 2026-12-31 · v5.102.0 · programa VA concluído (22/22): variáveis preenchidas pela aplicação e blocos versáteis

- Pedidos do dono em 2026-12-31: as variáveis dos blocos devem ser preenchidas pela própria aplicação, sem o usuário, de forma determinística e coerente (probabilidade só dentro da coerência); os blocos e funções devem servir a qualquer história, com adjetivos, advérbios, substantivos e locuções verbais de acordo com o contexto. Grafo em docs/desenvolvimento/fontes/Grafo-Variaveis-Automaticas.json (tools/procedural/gerar-fonte-grafo-va.mjs), importador tools/desenvolvimento/definicao-va.mjs.
- Ponto de partida (ANALISE_VARIAVEIS.md, medido na v5.101): ficha vazia recusada, entidades só declaradas, aposta, motivo e perigo fixos por tom, objeto padrão fixo, 19 palavras de época nos textos genéricos.
- Ambientações (procedural/ambientacoes.js): fantasia, moderno, sobrenatural e ficção científica, com época, nomes, lugares por papel e coisas por tipo.
- Autopreenchimento (procedural/autopreenchimento.js): elenco, rota de lugares, objeto central (também entidade) e entidades coerentes com lugares e ambientação; valores por variantes que o estado permite; verificador de valores e de época. Age sem elenco, com ambientação pedida ou com auto: true; ficha completa sem ambientação sai igual à v5.101 (36 de 36 hashes).
- Léxico contextual (procedural/lexico-contextual.js): variáveis {~categoria} com artigo, contração e concordância; substantivos pela ambientação, adjetivos, advérbios e locuções pelo tom, pela semente do bloco. Palavras de época dos movimentos e núcleos viraram variáveis (a forma padrão é a palavra antiga); detalhes e pontes léxicos novos (movimentos-lexicos.js).
- Medidas (RELATORIO_FINAL_VA.md): 300 histórias geradas do zero sem erro nem violação; léxico corta a repetição de quadrigramas de 0,0486 para 0,0274 e as recusas por época de 713 para 0; 100 elencos distintos em 100 sementes; nenhum nome de franquia nos textos genéricos.

## Incremento 202 · 2026-12-30 · v5.101.0 · programa EN concluído (25/25): entidades narrativas no motor procedural

- Pedido do dono em 2026-12-30: ver se o motor tem entrada de personagens, lugares, objetos, criaturas, grupos, entidades e organizações, se faltam funções de outras coisas, analisar, adicionar e ajustar. Grafo em docs/desenvolvimento/fontes/Grafo-Entidades-Narrativas.json (tools/procedural/gerar-fonte-grafo-en.mjs), importador tools/desenvolvimento/definicao-en.mjs.
- Ponto de partida (ANALISE_ENTIDADES.md): ficha com personagens, lugares e um objeto; funções com papéis só de pessoa; organização só como palavra no universo.
- 13 tipos de entidade (procedural/entidades-narrativas.js): personagem, lugar, objeto, veículo, criatura, espécie, grupo, organização, entidade sobrenatural, técnica, evento, título e recurso, com letra de variável, presença, situações, efeitos e condições. Entrada pela ficha, por texto ("tipo: nome @ lugar (dono) [situação]") e pelo cânone.
- 60 funções novas em 7 famílias (catalogo-entidades.js, nucleos-entidades-1 e 2, movimentos-entidades.js), cada uma com mais de 1.000 blocos; relações, vagas e três fios novos (perda, pacto, recompensa). O catálogo do documento continua com 226; POR_ID tem 286.
- Planejador: registro, vinculação por letra, apresentação no começo e na chegada a cada lugar, um interlúdio de entidade por sequência, verificador e auditoria. Sem entidades, o texto é o mesmo da v5.100.0.
- Universo: poder do protagonista, técnicas do elenco, grupos e organizações das afiliações válidas na época (afiliações do bando de Luffy com data no lote), espécies, termos do glossário classificados (84,4% de acerto em 77 termos rotulados), aviso de poder repetido.
- Medidas (RELATORIO_FINAL_EN.md): 300 histórias com entidades e 60 em One Piece sem erro nem violação; as 60 funções aparecem em 400 sementes. Réguas: 49,9 com entidades e 57,4 sem; com universo 38,6 e sem 43,8 (era 42,1 antes das entidades).

## Incremento 201 · 2026-12-30 · v5.100.0 · programa UC concluído (23/23): universo coerente no motor procedural

- Pedido do dono em 2026-12-30: fanfic (reencarnação em One Piece) feita pelo motor procedural com plot, arcos, blocos e variáveis, sem IA externa, só com os recursos da aplicação, e com o máximo de coerência (nada de ilha do North Blue enquanto o personagem está no East Blue). Grafo em docs/desenvolvimento/fontes/Grafo-Universo-Coerente.json (tools/procedural/gerar-fonte-grafo-uc.mjs), importador tools/desenvolvimento/definicao-uc.mjs.
- Dados (canone/lotes/one-piece.py): atlas com mares, metades da Grand Line, Reino de Goa e ilhas, cada uma dentro do seu mar; ligações de navegação (liga) pela ordem dos arcos; eventos que situam Zoro, Buggy, Usopp, Sanji, Smoker, Arlong e os irmãos de Luffy. validarFranquia confere liga.
- Motor (engine/src/procedural/universo.js e nucleos-universo.js): prepararUniverso (entrada → corte no cânone, era, lugar inicial, itinerário até o antagonista do arco, elenco pelo cânone), presença, marcos e divergência pelas causas, notícias do passado, restrições das regras, valores do universo, verificador por bloco e auditoria independente. Sem rotas na base, a ordem dos acontecimentos vira caminho.
- Planejador: elenco e lugares do cânone, transição passo a passo, apresentação de quem está no lugar, antagonista distante por notícia, clímax no lugar dele; contrações antes de valores dentro do movimento (contagem exata).
- Site: universo do cânone no painel procedural (One Piece, Naruto, Jujutsu Kaisen, Bleach; pacote compacto em engine/src/dados/universo-<id>.js). Linha de comando: tools/procedural/escrever.mjs --franquia --entrada --auditar.
- Medidas (COERENCIA_UNIVERSO.md, COMPARACAO_UNIVERSO.md): 480 histórias em 4 franquias, nenhuma com erro ou violação; réguas 42.1 com universo e 43.8 sem; sem viajante o texto do procedural é o mesmo da v5.99.0.

## Incremento 200 · 2026-12-30 · v5.99.0 · programa BP concluído (26/26): blocos procedurais

- Pedido do dono em 2026-12-30: pelo menos 1.000 blocos de cada uma das 226 funções do documento "Funções de bloco para qualquer narrativa", com níveis, camadas e escalas; relações, correlações e ramificações; a história feita de forma procedural a partir dos blocos, com variáveis, memória e escolha determinística ou probabilística. Grafo em docs/desenvolvimento/fontes/Grafo-Blocos-Procedurais.json (tools/procedural/gerar-fonte-grafo-bp.mjs), importador tools/desenvolvimento/definicao-bp.mjs.
- Decisão (ANALISE_BLOCOS_PROCEDURAIS.md): em vez de 226 mil blocos inteiros, cada bloco é o núcleo da função com 3 ou 4 camadas de apoio (ambiente, gesto, desdobramento, interior, perfil, ponte, fecho). Código em engine/src/procedural/: catalogo.js (226 funções), escalas.js, movimentos.js, nucleos-1 a 6.js, montagem.js, relacoes.js, memoria.js, planejador.js (escreverProcedural), troca.js.
- Contagem exata (BLOCOS_POR_FUNCAO.md): no caso mais restrito, a função com menos blocos tem 29.145. combinações distintas de 70 a 150 palavras; nenhuma abaixo de 1.000.
- Relações: afinidade entre famílias, correlações com peso, gosto do tom; fios de preparação e pagamento, os obrigatórios pagos antes do clímax; memória da história (movimentos, trechos de 4 palavras, apresentados) e entre histórias (JSON); temperatura 0 determinística.
- Testes: 200 sementes sem erro nem bloco fora da faixa; 400 sementes cobrem as 226 funções. Repetição de movimentos dentro da história: 3.9%. Movimentos repetidos entre duas histórias: 65.9% sem memória e 59.1% com ela.
- Comparação (COMPARACAO_PROCEDURAL.md): nota das réguas 48.6 (procedural), 84.7 (motor de blocos), 55.9 (escritor anterior). O procedural ganha em variedade entre histórias (nenhum parágrafo repetido) e em cobertura; perde em trechos repetidos dentro da história e em frases que começam igual.

## Incremento 199 · 2026-12-29 · v5.98.0 · programa BL concluído (24/24): o motor de blocos

- Pedido do dono em 2026-12-29: blocos de texto com função, como templates com variáveis que mudam com a situação, o efeito e a consequência; mínimo e máximo de palavras por bloco (de 70 a 150); blocos, ramificações, conexões e vinculações escritos pelo Claude; um outro motor integrado na aplicação, com os recursos do motor anterior. Grafo em docs/desenvolvimento/fontes/Grafo-Motor-Blocos.json (tools/blocos/gerar-fonte-grafo-bl.mjs), importador tools/desenvolvimento/definicao-bl.mjs.
- Código em engine/src/blocos/: esquema.js (contrato, 23 funções ligadas à cena e sequela e às funções do narrador, validador), variaveis.js (linguagem de variáveis com concordância), estado.js (estado da ficha, condições e efeitos sem mutação), motor.js (vinculação, seleção por semente sem repetir, faixa de palavras, rastro), troca.js (instruções para o Claude e importador que valida), biblioteca-*.js (96 blocos).
- Recursos do motor anterior usados: dramaturgia.planejarEscalada (desfechos) e criarCenaESequela (ordem), deliberador.deliberar (decisões), contagem.contarPalavrasCorpo (faixa), morfologia (artigos e contrações), lexico-grande.generoDe (gênero dos lugares).
- Site: seção "Motor de blocos" com a ficha de "Escrever a história" e o rastro de cada bloco. Linha de comando: tools/blocos/escrever.mjs.
- Teste em massa (200 sementes, seis elencos, 3 a 12 cenas): nenhum erro, todos os blocos entre 91 e 135 palavras, nenhum morto agindo, nenhuma condição falsa. O escritor anterior dá o mesmo texto da v5.97.0 (hash 3a3849aaf92b) e os pilotos continuam iguais.
- Comparação (docs/desenvolvimento/COMPARACAO_BLOCOS.md): nota das réguas 84,8 contra 52,6, com a ressalva de tamanho; piora o reuso de parágrafos entre histórias diferentes (37%), porque os blocos são textos fixos.

## Incremento 198 · 2026-12-28 · v5.97.0 · programa CE concluído (85/85): a lista de 46 títulos

- Pedido do dono em 2026-12-28 21:33: uma lista de 46 títulos com links do MyAnimeList, com a ordem de buscar informações completas, fazer o grafo e aplicar. Lista em canone/catalogos-ce/lista-46.json; importador em tools/desenvolvimento/definicao-ce.mjs.
- Triagem (docs/desenvolvimento/TRIAGEM_CE.md, gerada por tools/canone/triagem-ce.mjs): 46 títulos, 38 franquias distintas, 2 já na base (Highschool of the Dead e Fairy Tail) e 36 novas. Sequências, especiais e remakes entraram na franquia de origem (Samurai Girls e Samurai After em Hyakka Ryouran; AIKa R-16 em AIKa; Nekomonogatari: Kuro em Monogatari; Shin Cutie Honey em Cutie Honey; os especiais de Manyuu Hikenchou e de Shinmai Maou).
- Cinco títulos ficaram de fora, com o motivo registrado na triagem e no catálogo de mídias: Seikon no Qwaser II, Miru Tights, Zettai Junpaku Mahou Shoujo, Iya na Kao sare nagara... Returns e Jungle de Ikou!.
- Obras ecchi entraram só com fatos de enredo, sem nada sexualizado; personagens menores de idade sem descrição física.
- Cada uma das 36 franquias novas tem três fontes ou mais, 30 termos ou mais, cinco gatilhos G3, três entradas e 12 regras. Mínimos de elenco abaixo de 15 onde a obra é curta e as fontes não sustentam mais (Hajimete no Gal 6, Hantsu × Trash 4, 1+2=Paradise 4, Mouse 7, Wulong 7 e outras).
- Matriz de crossover em canone/crossover/*-ce.json: 147 franquias e 21.462 pares. Demonstração Nanoha → Air Gear → Ikkitousen.
- Auditoria CE-H01: 216 afirmações (duas por módulo em cada franquia) conferidas por revisores separados que abriram a fonte. 157 confirmadas (72,7%); as outras 59 foram corrigidas, tiveram a fonte trocada, foram reconferidas ou removidas. Krystal saiu de Kekkon Yubiwa Monogatari (é o nome verdadeiro de Hime) e fica em foraDaAmostraAtual.

## Incremento 197 · 2026-12-28 · v5.96.0 · terceira fonte nas franquias novas do programa CD

- Pedido do dono em 2026-12-28 16:47: somar uma terceira fonte às franquias novas mais fracas, começando por Freezing e Noblesse. As 11 que tinham menos de três fontes passaram a ter três ou mais, e cada fonte nova sustenta algo no lote.
- Freezing: a lista de personagens da Wikipedia e o TV Tropes levaram o elenco de 14 para 62, com o Carnaval, a morte de Chiffon, Cassandra virando Nova N3, os Busters, Windy May e o 13º Nova Clash (arco novo). O mínimo de elenco da tarefa voltou de 10 para 25.
- Noblesse: as páginas de Rai e Rajak na wiki Fandom e uma sinopse do epílogo trouxeram as temporadas finais: Ignes Kravei, a volta de Muzaka, a morte de Rajak, Edian, Titan e o epílogo (arco novo). A batalha final contra Titan segue sem fonte acessível. Dois eventos (a Ragnarok e o epílogo) ficaram marcados como incertos, porque o revisor não conseguiu abrir as páginas. O mínimo de elenco voltou para 30.
- Black Cat: a lista de episódios registra o arco original do anime (Zero Numbers, Eden), e o anime passou a ser continuidade divergente com eventos. Ghost in the Shell: o filme de 1995 ganhou eventos próprios (Nakamura e a Seção 6). Tokyo Ghoul: o leilão, a Serpente, a prisão de Eto como Sen Takatsuki e a revelação dos Washū. Frieren: Granat, Revolte, Solitär, a viagem da mente de Frieren ao passado, Grausam e o Império do Norte (arco novo); a regra de tempo, que dizia não haver viagem no tempo, foi corrigida. To Love-Ru: o anime de 2008, quase todo original, passou a ser divergente. Vampire Bund: a Telomere, a pedra Baby Soul e as diferenças do anime. KonoSuba e DanMachi: o que cada temporada adapta. Fairy Tail: os spin-offs. One-Punch Man: a classe C de Saitama, o Soco Sério, o torneio Super Fight, Metal Knight traidor; quem derrota Orochi ficou incerto, porque as duas listas da Wikipedia discordam.
- Um quarto revisor separado conferiu as afirmações novas: 19 fora da amostra (14 confirmadas de primeira, 73,7%) e 9 que entraram na amostra sorteada. As parciais foram corrigidas. A amostra da auditoria mudou em 9 itens, porque os lotes ganharam registros; os itens que saíram ficam guardados no registro.
- O teste do catálogo de mídias passou a exigir três fontes em todos os 38 títulos.

## Incremento 196 · 2026-12-28 · v5.95.0 · programa CD concluído (63/63): a lista de 38 animes

- Pedido do dono em 2026-12-28 14:00: uma lista de 38 animes, com a ordem de ver quais faltavam, fazer o grafo e aplicar. Grafo novo: fonte em docs/desenvolvimento/fontes/Grafo-Canone-Lista38.json, importador em tools/desenvolvimento/definicao-cd.mjs.
- Triagem (docs/desenvolvimento/TRIAGEM_CD.md, gerada por tools/canone/triagem-cd.mjs): 24 já estavam na base e 14 faltavam. Os 14 novos: To Love-Ru, Black Lagoon, Black Cat, Dance in the Vampire Bund, Ghost in the Shell, KonoSuba, Noblesse, DanMachi, Tokyo Ghoul, Frieren, Fairy Tail, Freezing, Solo Leveling e One-Punch Man. Todos entraram nos níveis A, B e R.
- Obras adultas ou ecchi (To Love-Ru, Freezing, Vampire Bund) entraram só com fatos de enredo, sem nada sexualizado.
- As 24 que já existiam foram revisadas. Akame ga Kill!, Chobits e Rosario + Vampire ganharam fontes (agora três ou mais). Akame ga Kill! Zero, Hinowa ga Crush!, filmes de FMA e de Dragon Ball, Dragon Ball GT e Daima, filmes de Hunter × Hunter, The Kingdom of Magic, a série da Netflix de One Piece e o filme com atores de Bleach passaram a ter continuidade.
- Catálogos em canone/catalogos-cd/: a lista dos 38, as mídias de todos com a continuidade de cada obra e os sistemas de poder das 14 novas.
- A matriz de crossover cobre 111 franquias (familias-cd.json, compatibilidade-cd.json), e a do CC continua com 97. A demonstração leva uma maga de Frieren a Solo Leveling e a One-Punch Man.
- Três revisores separados conferiram 126 afirmações: 73 bateram de primeira (57,9%), e as 53 restantes (51 parciais, 2 não confirmadas) foram corrigidas. É a taxa mais baixa até aqui; quase tudo eram papéis ou poderes que a fonte não descrevia.
- Limites conhecidos: Noblesse só cobre até a temporada 5 (não achei fonte acessível para o fim); Freezing tem 14 personagens, que é o que a Wikipedia nomeia; dez das franquias novas usam duas fontes e Freezing usa uma.
- Os testes do CC passaram a olhar o próprio escopo, para não quebrarem quando a base cresce.

## Incremento 195 · 2026-12-28 · v5.94.0 · programa CC concluído (25/25): jogos de luta e mangás de artes marciais

- Pedido do dono em 2026-12-28: Street Fighter, The King of Fighters, Darkstalkers, Kenichi e Baki. A mensagem fala em quatro universos, mas lista cinco, e os cinco entraram. Grafo novo: fonte em docs/desenvolvimento/fontes/Grafo-Canone-Luta.json, importador em tools/desenvolvimento/definicao-cc.mjs.
- As cinco franquias estão nos níveis A, B e R, com toda mídia registrada (jogos, animes, mangás, filmes, séries). Os números: Street Fighter com 93 personagens e 40 eventos, KOF com 93 e 29, Darkstalkers com 37 e 25, Kenichi com 72 e 25, Baki com 67 e 23.
- Em Street Fighter, os eventos seguem a ordem da história (o primeiro jogo, Alpha, II, IV, V, III e 6), não a de lançamento. tools/canone/lib-jogos.mjs valida os catálogos de jogos com as duas ordens e recusa final não canônico na continuidade principal.
- Catálogos em canone/catalogos-cc/: os jogos de SF, KOF e Darkstalkers com enredo e elenco, os mestres e organizações de Kenichi (os Nove Punhos com os símbolos), as sagas de Baki e as mídias das cinco franquias.
- A matriz de crossover cobre as 97 franquias (familias-cc.json, compatibilidade-cc.json), e a do CB continua com 92. A demonstração leva um lutador de Street Fighter a Darkstalkers e a Baki.
- Três revisores separados conferiram 45 afirmações: 38 bateram de primeira (84,4%), e as 7 parciais foram corrigidas.
- Os testes do CB passaram a usar o escopo do próprio programa (as 40 do CA mais as 52 do CB), para não quebrarem quando a base cresce.

## Incremento 194 · 2026-12-27 · v5.93.0 · programa CB concluído (166/166)

- Fase F: dez catálogos em canone/catalogos-cb/. A linha do tempo da Library of Ohara tem 50 eventos datados e conferidos com One Piece, e as divergências ficam marcadas como incertas. Também há catálogos do mangá em toda franquia (61 das 92 têm mangá), das eras, eventos e Terras de Marvel e DC, dos filmes por fase, dos Riders e dispositivos das 38 séries, e de Harry Potter, Mushoku Tensei, Guilty Gear, Matrix, Blade & Soul e Cowboy Bebop. O mangá de Rosario + Vampire está separado em Temporada I e II, e o anime continua divergente.
- Fase G: as famílias de poder cobrem as 92 franquias, e as 40 do CA não mudam. A matriz tem 8372 pares, e o motivo de cada par traz a regra do mundo de origem e a de destino, com fonte. As 52 franquias novas geram capítulo. A demonstração leva um bruxo de Harry Potter à Matrix (o poder fica mais fraco) e a Kamen Rider W (o poder é convertido).
- Fase H: sete revisores separados conferiram 196 afirmações contra as fontes. 141 foram confirmadas de primeira (71,9%). As 55 restantes foram corrigidas nos lotes e nas regras ou reconferidas, quase sempre por papel de personagem sem apoio na fonte. O verificador não acha contradição nas 92 franquias. O relatório final foi gerado dos dados, e o manual ganhou as seções de regras do mundo, grupos, quadrinhos, livros e tokusatsu.
- A v5.92.0 (Kamen Rider) foi preparada, mas não chegou a ser publicada à parte: sai junto com esta.

## Incremento 193 · 2026-12-27 · v5.92.0 · programa CB em 147/166 (as 38 franquias de Kamen Rider)

- As 37 séries de TV de Kamen Rider, de 1971 a MY-TH (em exibição), e o mangá e anime Tojima Tanzaburo quer ser Kamen Rider entraram como franquias próprias. Todas estão no nível B e têm as regras do mundo.
- Os lotes usam o ajudante canone/lotes/_kr.py. Os elementos comuns da franquia (henshin, Driver, Rider Kick, kaijin, eras Showa, Heisei e Reiwa) vêm da página geral, e o resto vem da página de cada série e da lista de personagens dela.
- Finais alternativos têm continuidade própria: o filme e o especial de Ryuki, Missing Ace e o romance de Blade, Project G4, Over Quartzer, o novo mundo de Build e o romance de Ghost.
- O grupo canone/grupos/kamen-rider.json tem 38 membros e 26 pontes oficiais: Decade visita nove mundos, Zi-O recebe os Ride Watches dos Riders anteriores, os encontros dos Riders Showa, Agito continua Kuuga e Tojima tem a Shocker real.
- Lacunas: em várias séries (Agito, Black RX, Den-O, Kabuto), as fontes só trazem a premissa e títulos de episódios. Os eventos tirados de títulos dizem isso no texto. MY-TH está em exibição e vai até o episódio 16.
- A consistência continua sem contradições (92 franquias). Os hashes de controle do piloto não mudaram.

## Incremento 192 · 2026-12-27 · v5.91.0 · programa CB em 71/166 (Blade & Soul, Mushoku Tensei, Guilty Gear, Harry Potter, Marvel e DC)

- Fases D e E concluídas para 14 franquias: Cowboy Bebop, Blade & Soul, Mushoku Tensei, Guilty Gear, Harry Potter, Matrix, Marvel (quadrinhos, filmes, animação, mangá) e DC (quadrinhos, filmes, animação, mangá).
- Marvel nos quadrinhos: a linha principal da Terra-616 segue os grandes eventos editoriais, de 1939 a Rainha de Preto (2026). Ultimate, Heroes Reborn e a Era do Apocalipse são continuidades à parte.
- Nos filmes (MCU e DCEU), os eventos seguem a cronologia da história, e não a ordem de lançamento: o Capitão América de 1942 vem antes do Homem de Ferro de 2008. Os X-Men da Fox, os Homens-Aranha de Raimi e de Webb, o DCU, a trilogia de Nolan e o corte de Snyder são continuidades à parte.
- Em animação, cada série é uma continuidade. A exceção é X-Men '97, que continua a série de 1992 e fica junto com ela.
- Na DC, os reboots (Crise de 1985, Novos 52, Renascimento e Infinite Frontier) são eras da continuidade principal. Terra-2, Terra-3 e a linha do Ponto de Ignição são continuidades à parte.
- Lacunas: Superman vs. Meshi e o mangá da Liga não tinham fonte acessível. Por isso o lote de DC em mangá cobre só Batman Ninja e Justice Buster.
- Grupos `marvel` e `dc` em canone/grupos/ (sem pontes: a fonte não registra encontros oficiais entre as mídias). Os 38 lotes de Kamen Rider já estão escritos e entram na próxima versão.
- A consistência entre franquias continua sem contradições (54 franquias). Os hashes de controle do piloto não mudaram.

## Incremento 191 · 2026-12-27 · v5.90.0 · programa CB aberto: 47/166 (regras do mundo, Cowboy Bebop e Matrix)

- **Novo grafo (programa CB, 166 tarefas)**, aberto pelo pedido de 2026-12-27 14:23 com as respostas de escopo: Guilty Gear; Rosario + Vampire; Marvel e DC (universo principal, filmes, animações e mangás); Kamen Rider com todas as séries.
  - Franquias novas: Cowboy Bebop, Blade & Soul, Mushoku Tensei, Guilty Gear, Harry Potter, Matrix, Marvel e DC (quadrinhos, filmes, animação e mangá), as 37 séries de TV de Kamen Rider e o anime Tojima.
  - Também: as regras do mundo nas 40 franquias do CA, a linha do tempo da Library of Ohara para One Piece, o mangá inteiro de Rosario + Vampire e a continuidade do mangá em toda franquia que tem mangá.
- **A01 regras do mundo**: módulo `regras` com 12 perguntas fixas (sobrenatural, fonte do poder, aquisição, custo, limites, quem pode, herança, tecnologia, morte, tempo e dimensões, divindades, espécies) e o nível R na cobertura. **A02**: tipos de obra para quadrinhos, livros, peças, tokusatsu, animação e séries. **A03**: grupos de franquias com pontes canônicas, que o crossover usa.
- **R01–R40**: as 40 franquias do CA têm as 12 regras do mundo, cada resposta tirada da página citada; onde a página não traz a informação, a resposta diz isso.
- **Cowboy Bebop e Matrix**: núcleo e nível B.
- Os testes do CA que contavam "todas as franquias" passaram a usar só as 40 do programa CA.

## Incremento 190 · 2026-12-27 · v5.89.0 · programa CA concluído: 114/114

- **E21 Prison School** e **E24 Lord of the Mysteries** chegaram ao nível B. As 40 franquias estão agora nos níveis A e B. Em Lord of the Mysteries, o elenco junta as listas com fonte do volume 1 (88 nomes) e o donghua tem evento próprio.
- **H02 consistência**: `tools/canone/consistencia.mjs` confere cada continuidade já com os eventos herdados. Achou 12 contradições entre continuidades, e todas foram corrigidas: três adaptações passaram a divergentes, duas ordens foram ajustadas, entrou o evento do anime em que Pegasus sobrevive e a viagem ao passado de Cardcaptor Sakura ficou marcada. Agora são 0.
- **H01 auditoria**: quatro agentes revisores separados conferiram 120 afirmações sorteadas (três por franquia) contra a fonte citada. De primeira, 70,8% foram confirmadas (85); houve 26 parciais, 8 não confirmadas e 1 fonte inacessível. As 35 foram tratadas: 19 corrigidas, 5 com fonte trocada, 3 removidas e 8 reconferidas.
- **H03** relatório final gerado dos dados (`docs/desenvolvimento/RELATORIO_FINAL_CA.md`). **H04** manual do autor com exemplo que roda (`docs/desenvolvimento/MANUAL_AUTOR_CANONE.md`, `exemplos/canone/manual-autor.mjs`). **H05** teste de encerramento.
- Controles do piloto inalterados (o motor não mudou).

## Incremento 189 · 2026-12-27 · v5.88.0 · programa CA: 107/114 (Pokémon, Digimon, Yu-Gi-Oh!, Negima, Hell's Paradise, Sekirei; catálogos F03 e F05)

- **E11 Pokémon**: eventos de cada jogo principal e dos dois Legends, das temporadas do anime e de Pokémon Adventures.
- **E12 Digimon** e **E13 Yu-Gi-Oh!**: todas as séries derivadas ganharam eventos próprios.
- **E23 Negima**, **E18 Hell's Paradise** e **E09 Sekirei**: termos e eventos pela Wikipedia em japonês, que tem glossário e resumo por fase. Nada romântico nem sexualizado.
- **F03**: os 161 Digimon do catálogo têm nível e atributo (Reference Book para os que faltavam; os Appmon têm grau e tipo). **F05**: baralho principal de protagonistas e rivais de todas as séries de Yu-Gi-Oh!, com fonte, e testes novos para os dois catálogos.
- Suíte completa: 920 ok, 1 falha esperada. Controles do piloto inalterados.

## Incremento 188 · 2026-12-27 · v5.87.0 · programa CA: 99/114 (Code Geass, Yu Yu Hakusho, Overlord, Magi e The Seven Deadly Sins)

- As cinco franquias que antes ficaram sem fonte por episódio chegaram ao nível aprofundado pelas listas de personagens, que trazem os fatos de enredo de cada um.
- **E15 Code Geass**: 75 personagens, 40 eventos; Akito the Exiled e Re;surrection entram nas próprias continuidades.
- **E29 Yu Yu Hakusho**: 77 personagens, 51 eventos; o filme Poltergeist Report e a série da Netflix têm eventos próprios. Sensui morre da doença terminal, como diz a fonte.
- **E36 Overlord**: 110 personagens, 37 eventos. **E37 Magi**: 93 personagens, 47 eventos. **E07 The Seven Deadly Sins**: 112 personagens, 38 eventos, com o filme Prisioneiros do Céu no anime.
- Suíte completa: 914 ok, 1 falha esperada. Controles do piloto inalterados.

## Incremento 187 · 2026-12-27 · v5.86.0 · programa CA: 94/114 (dez franquias no nível aprofundado)

- **E02 Dragon Ball**: 97 personagens, 81 eventos nos 15 arcos, pelas listas de episódios de Dragon Ball e Z, pela lista de capítulos de Super e pelo filme O Renascimento de F (evento do anime). O Capitão Ginyu não morre mais na luta com Vegeta.
- **E03 Naruto**, **E04 Bleach**, **E06 My Hero Academia**, **E28 Black Clover** e **E33 InuYasha**: aprofundados pelas temporadas do anime, com eventos próprios do anime e, em Black Clover, do filme Code.
- **E08 One Piece**: 200 personagens e 76 eventos nos 11 arcos, pelos resumos de doze temporadas; o arco Ice Hunter entra como evento só do anime. Elbaph ficou com um evento só, porque a temporada dele não tem resumos.
- **E14 Zatch Bell!**: 107 personagens e 35 eventos; os termos vêm também da Wikipedia em japonês; o anime divergente tem eventos próprios.
- **E16 Berserk**: 79 personagens e 35 eventos, pelo anime de 1997, pela série de 2016 e pelo artigo do mangá. Só fatos de enredo.
- **E30 JoJo**: 127 personagens e 66 eventos nas 9 partes, pelos artigos de Stone Ocean, Steel Ball Run, JoJolion e The JoJoLands.
- Quatro marcos tinham gatilho G0 (perda) e passaram a G1 (morte-de-amigo, morte-do-amor): o teste CA-G05 pedia isso.
- Suíte completa: 907 ok, 1 falha esperada. Controles do piloto inalterados.

## Incremento 186 · 2026-12-27 · v5.85.0 · programa CA: 84/114 (Hunter x Hunter e Samurai X no nível aprofundado)

- **E19 Hunter x Hunter**: 85 personagens e 48 eventos nos 8 arcos, pela lista de episódios de 2011 e pela lista de personagens; os animes de 1999 e de 2011 contam como continuidades sem divergência registrada.
- **E34 Samurai X**: 77 personagens e 35 eventos nos 4 arcos; o anime tem eventos próprios. Usui morre pelo golpe de Saitō, não no ataque à Aoiya.
- Ficaram sem fonte confiável por episódio: Yu Yu Hakusho e Overlord (as listas não têm resumos) e The Seven Deadly Sins (os resumos lidos traziam fatos que não batem com a obra; preferi não usar).
- Suíte completa: 897 ok, 1 falha esperada. Controles do piloto inalterados.

## Incremento 185 · 2026-12-27 · v5.84.0 · programa CA: 82/114 (Jujutsu Kaisen aprofundado; glossário em português e original)

- **E01 Jujutsu Kaisen**: 118 personagens e 81 eventos nos 12 arcos (temporadas 1 e 3, filme Jujutsu Kaisen 0, lista de personagens). A morte de Uraume saiu do evento da queda de Sukuna e virou evento próprio. Os romances ganharam dois contos, com as sinopses da editora como fonte.
- **F07**: os 584 termos das 40 franquias têm forma em português, forma original e uma fonte que existe na franquia (teste novo CA-F07). Limite registrado: os nomes oficiais das edições brasileiras não foram conferidos termo a termo.
- Suíte completa: 895 ok, 1 falha esperada. Controles do piloto inalterados (o piloto de Jujutsu Kaisen não mudou com o aprofundamento).

## Incremento 184 · 2026-12-27 · v5.83.0 · programa CA: 80/114 (Demon Slayer e Fullmetal Alchemist no nível aprofundado)

- **E05 Demon Slayer**: 93 personagens e 48 eventos nos 8 arcos, das temporadas 1 e 2 e da lista de personagens; as mortes de Gyomei, Obanai e Mitsuri saíram do evento da queda de Muzan e viraram eventos próprios.
- **E40 Fullmetal Alchemist**: 74 personagens e 46 eventos pela lista de episódios de Brotherhood; eventos próprios de Brotherhood e do anime de 2003. Referência de elenco: 66 (decisão 317).
- Suíte completa: 893 ok, 1 falha esperada. Controles do piloto inalterados.

## Incremento 183 · 2026-12-27 · v5.82.0 · programa CA: 78/114 (Basilisk, Highschool of the Dead e Cardcaptor Sakura no nível aprofundado)

- **E17 Basilisk**: as baixas da guerra dos dez, uma a uma, pela lista de episódios (28 eventos); anime sem divergência registrada.
- **E31 Highschool of the Dead**: 22 eventos dos episódios e da lista de personagens; shopping e Shintoko viram um arco só, porque a fonte não os separa; o OVA da ilha é evento do anime.
- **E32 Cardcaptor Sakura**: eventos das capturas, do Julgamento Final, de Eriol e de Clear Card; o anime (divergente) com Meiling, Masaki e a carta Esperança; nenhum conteúdo romântico. Referência de elenco: 30, o total da fonte (decisão 317).
- Code Geass, Sekirei e Hell's Paradise seguem sem fonte de enredo por episódio ou capítulo na Wikipedia.
- Suíte completa: 891 ok, 1 falha esperada. Controles do piloto inalterados.

## Incremento 182 · 2026-12-27 · v5.81.0 · programa CA: 75/114 (nove franquias no nível aprofundado)

- **Nível B** (elenco nomeado da fonte, todo arco com 5 ou mais eventos, continuidades secundárias, 30 termos) em Astra Lost in Space, Chobits, Evangelion, Mirai Nikki, Spy x Family, Sakamoto Days, Rosario + Vampire, Toriko e Akame ga Kill! (E38, E39, E10, E26, E27, E25, E22, E20, E35).
- **Decisão 321**: continuidade secundária fiel conta quando declara `semDivergenciaRegistrada` com fonte; o validador recusa a marca sem fonte ou em continuidade divergente (teste positivo e negativo em CA-C03).
- Continuidades com eventos próprios, todos com fonte: o mangá e Rebuild de Evangelion, o anime e Paradox de Mirai Nikki, o filme Code: White, os animes de Chobits, Rosario, Toriko e Akame.
- Correções de dado: a morte de Reisuke (Mirai Nikki) segue a fonte; quem mata Tsukishima saiu porque as duas páginas discordam; a duplicata Aqua/Akua Shuzen foi removida; os arcos de Spy x Family foram refeitos (o sequestro dos ônibus é do Red Circus, depois do cruzeiro).
- Akame ga Kill!: a referência de elenco caiu de 60 para 45, o total que a fonte nomeia (decisão 317).
- Ficaram sem fonte suficiente para o nível B, por ora: Hell's Paradise (a Wikipedia só resume o volume 1) e Sekirei (a fonte não diz em que estágio cai cada luta).
- Suíte completa antes da ingestão dos últimos cinco lotes: 883 ok, 1 falha esperada; depois, testes do programa CA e dos artefatos gerados conferidos. Controles do piloto inalterados.

## Incremento 181 · 2026-12-27 · v5.80.0 · programa CA: 66/114 (gatilhos no diário, marcos canônicos no gerador, viagem por três mundos, catálogos)

- **B06**: `escreverObra({ gatilhosCatalogo })` devolve um diário de gatilhos à parte (os eventos do núcleo são congelados): cada evento motivado com gatilho e nível. Sem marco canônico fica o primitivo G0; não se adivinha gatilho de franquia. Texto idêntico com e sem a opção.
- **G05**: com `marcosCanonicos`, o enredo genérico transforma cada marco do ponto de corte numa cena de resolução; o diário liga o evento ao gatilho do cânone e a cadeia causal sai completa.
- **G04**: `planejarViagem` e `tools/canone/demo-viajante.mjs`: Ren atravessa Naruto, Demon Slayer e Mirai Nikki com memória, inventário e o Rasengan convertido (`docs/desenvolvimento/execucoes/ca-g04/VIAGEM.md`).
- **Catálogos**: Pokémon (1.579 formas, 22 jogos principais com região, vilões e enredo, 920 golpes, 315 habilidades, tabela de tipos, 391 itens-chave), poderes de 8 obras de batalha, os 22 caminhos de Lord of the Mysteries. Digimon e Yu-Gi-Oh! ficaram parciais e abertos (as fontes alcançáveis não cobrem atributos de todas as espécies nem os baralhos das séries novas).
- A compatibilidade de gatilhos com um universo passou a aceitar o id da franquia (antes só o objeto), o que corrigiu as pontes do crossover.
- Astra Lost in Space aprofundada: 32 eventos em 5 arcos e glossário com 30 termos (falta a continuidade do anime para o nível B).
- Suíte completa: 876 ok, 1 falha esperada; 2 falhas de arquivos gerados que ficaram velhos com a edição de dados durante a execução (índice das cosmologias e relatório final), regenerados e conferidos. Controles do piloto inalterados.

## Incremento 180 · 2026-12-27 · v5.79.0 · programa CA: 59/114 (as 40 franquias no núcleo, matriz de compatibilidade, crossover)

- **Fase D**: mais 20 núcleos no nível A — Hunter x Hunter, Toriko, Rosario + Vampire, Negima (com UQ Holder), Sakamoto Days, Mirai Nikki, Spy x Family, Black Clover, Yu Yu Hakusho, JoJo (dois universos), Highschool of the Dead, Cardcaptor Sakura (com Clear Card), InuYasha (com Yashahime), Rurouni Kenshin, Akame ga Kill!, Overlord, Magi (com Adventure of Sinbad), Astra Lost in Space, Chobits e Fullmetal Alchemist.
- **Prison School e Lord of the Mysteries** completam a fase D. Prison School: o mínimo de elenco foi revisto de 20 para 16 porque a lista completa da AniBase e a da Wikipedia têm 16 nomes. Lord of the Mysteries: a Wikipedia não tem enredo; as fontes são o dicionário oficial do Qidian, TV Tropes, The Games Wiki, um artigo da Bilibili e o sumário do volume 1.
- Onde as fontes divergem, o fato ficou de fora e a nota da tarefa diz qual (Minene em Mirai Nikki, Mine e Esdeath em Akame ga Kill, entre outros). Datas e técnicas que não estavam na página lida foram retiradas.
- **Fase G**: G01 (famílias de poder e matriz dos 1.560 pares: 460 converter, 983 enfraquecer, 117 proibir, com motivo), G02 (`compilarCrossover`: cortes próprios por mundo, conversão dos poderes do viajante, pontes canônicas entre gatilhos, capítulos gerados), G03 (as 40 franquias geram um capítulo de transmigração ou reencarnação). **F08**: índice das cosmologias gerado dos dados.
- Limite conhecido: personagem sem estreia registrada aparece em qualquer ponto da linha do tempo (Boruto no começo de Naruto); fica para o aprofundamento.
- Suíte completa rodada por partes (o ambiente reiniciou no meio da primeira tentativa): todos os arquivos passaram, com 1 falha esperada; o benchmark literário pediu o registro da v5.79, que foi gerado.
- `TIPOS_OBRA` aceita `live-action` (dramas de Prison School, Yu Yu Hakusho).
- Controles do piloto inalterados (7e9a7f316c27, 6e65cb8ef11e, 1602acf4257e8226, 98127840f3edfcbe).

## Incremento 179 · 2026-12-26 · v5.78.0 · programa CA aberto: 33/114 (cadeia causal, gatilhos em níveis, base canônica, 18 franquias)

- **Programa CA** criado a pedido do dono (fonte `docs/desenvolvimento/fontes/Grafo-Canone-Animes.json`, 114 tarefas, 40 franquias, 13 requisitos).
- **Fase A (cadeia causal)**: `ANALISE_CADEIA_CAUSAL.md` e `engine/src/cadeia-narrativa.js` — 12 etapas (gatilho, percepção, avaliação, motivo, objetivo, conflito antecipado, plano, ação, conflito encontrado, desfecho, resultado, consequências, reação), validador e explicação de eventos reais do diário.
- **Fase B (gatilhos)**: `engine/src/gatilhos.js` e `canone/gatilhos/` — G0 (18 primitivos), G1 (155 situações), G2 (130 tropos); G3/G4 vêm das franquias; G5 é a instância. Generalizar, concretizar, transpor (crossover), sugerir, instanciar.
- **Fase C (base canônica)**: `engine/src/canone-base.js` (formato, validador, estado num ponto da linha do tempo, eras, cobertura), `engine/src/canone-compilar.js` (pacote jogável com 6 modos de entrada), `tools/canone/` (ingestão, PokeAPI, cobertura, marcação).
- **Fase D (núcleos)**: Jujutsu Kaisen, Dragon Ball, Naruto/Boruto, Bleach, Demon Slayer, My Hero Academia, Nanatsu no Taizai, One Piece, Sekirei, Evangelion, Pokémon (com as 1.025 espécies), Digimon, Yu-Gi-Oh!, Zatch Bell!, Code Geass, Berserk, Basilisk, Hell's Paradise — todos no nível A da cobertura.
- Fontes: Wikipedia em inglês pelo WebFetch e PokeAPI pelo GitHub. As wikis Fandom e Bulbapedia não são acessíveis daqui; o nível B (aprofundado) depende delas ou de muito mais pesquisa.
- Suíte completa: 831 ok, 1 falha esperada e 2 falhas de contagem (testes do legado contavam os requisitos do programa CA), corrigidas e conferidas nos dois arquivos afetados. Controles do piloto inalterados.

## Incremento 178 · 2026-12-26 · v5.77.0 · programa MN encerrado: 145 concluídas, 1 dispensada, 3 não homologadas; 26/28 requisitos

- **MN-J06** concluída: 1.000 capítulos do piloto com piso de 5 mil, por lotes duráveis com troca de processo (`tools/mn/homologar-integral.mjs --supervisor`). 5.997.434 palavras de corpo, nenhum capítulo abaixo de 5 mil, todos íntegros; marcos 1, 10, 100 e 1.000 relidos; volume exportado; auditoria causal por arco: 7.930 objetivos, 102.956 eventos, nenhuma causa solta. 4 quedas por falta de memória retomadas sem perda. Mudança de motor durante a execução registrada em `execucoes/j06/mudanca-de-motor.json` (cena extra com piso a 1,3× e até 6 cenas, a partir do capítulo 571).
- **MN-J07, MN-J08, MN-R04** não homologadas por decisão do dono, com relatório parcial (`ESCALA_PARCIAL.md`): J07 medido em 100 + 30 capítulos (o piloto não sustenta 10 mil palavras por capítulo); J08 medido em 60 capítulos com queda injetada e projetado (~173 h); R04 só projetado (50 mil ≈ 4.500 h; 100 mil ≈ 17.900 h, não cabe no disco).
- **MN-R03, R05, R06** concluídas (custo marginal e limites antes do ensaio; orçamento teórico separado da execução; nada rotulado como 100 mil integrais).
- **MN-J09** matriz final (`MATRIZ_FINAL.md`); **MN-K04** remoção de modos antigos; **MN-S02** instalação limpa, exemplo offline, manuais e matriz de regressões; **MN-S03** encerramento conferido por teste.
- **MN-J05** já dispensada pelo dono (leitura cega sem leitores); **MN-K01** concluída com resultado nulo.
- Efeito do piso mais alto (alvo interno a 1,45× para pisos de 8 mil ou mais, cena extra a 1,3× e até 6 cenas): o piloto agora chega a 3 mil com alvo de 1.200 e, em capítulos isolados, a 10 mil; os testes negativos de H09 e Q06 passaram a usar piso de 20 mil (fora do alcance: ~11 mil). J07 refeita com o motor atual (`execucoes/j07c/`): média 9.039, 26 de 30 abaixo de 10 mil. `preferencias-calibradas.js` entrou no inventário das bases.
- Controles do piloto inalterados (7e9a7f316c27, 6e65cb8ef11e, 1602acf4257e8226, 98127840f3edfcbe).

## Incremento 177 · 2026-12-26 · v5.76.0 · programa MN: 135/149 e 23/28 requisitos (100 mil passos de estado)

Feita e marcada com evidência: R02.
- **O que roda** (tools/mn/cem-mil-estado.mjs): 100 mil passos de estado, sem texto, com agentes, emoções, leitor, agenda diferida e causas.
- **Resultado:** 7,3 s no total; 0,067 ms por passo no fim; cerca de 320 MB de heap.
  - 32 mil consequências agendadas, todas emitidas com a causa certa.
  - O fato e o primeiro evento do passo 1 continuam consultáveis no passo 100.000.
- **Agenda diferida com índice de pendentes e contagem por raiz:** antes ela varria tudo o que já tinha vencido. O comportamento ficou idêntico, conferido contra a versão anterior.
- **Achados:**
  - no modo só de estado, só um agente age;
  - o leitor não registra surpresa sem arcos;
  - um traço de personalidade satura em 100 mil passos.
- **Nenhuma tarefa está pronta agora:** todas as 14 restantes dependem da leitura cega com leitores reais (J05), direta ou indiretamente.

## Incremento 176 · 2026-12-26 · v5.75.0 · programa MN: 134/149 e 23/28 requisitos (custo estável em obras longas)

Feita e marcada com evidência: L07. Requisito fechado: o do custo por capítulo à medida que o histórico cresce.
- **Mudanças com texto idêntico** (450 capítulos com o hash de antes; 150 com o da v5.73):
  - a expressão de cada nome na correferência é feita uma vez, com pré-teste de substring;
  - as tentativas classificam cada personagem uma vez (vista do núcleo ou relações soltas);
  - as buscas por chave no enredo usam o índice.
- **Uma poda na memória foi testada e revertida:** dava o mesmo resultado, mas não ficava mais rápida e deixava a primeira consulta mais lenta.
- **Medição só de tempo, em processos separados** (tools/mn/medir-l07.mjs; docs/desenvolvimento/MEDICAO_L07.json):
  - na última rodada de cinco, a mediana da razão entre as janelas 1.000–2.000 e 1–100 foi 1,12 (de 0,98 a 1,17);
  - nas quinze execuções somadas, a mediana foi 1,17, com 5 acima de 1,2: a janela inicial varia muito entre execuções do mesmo código.
- **A ferramenta antiga inflava o tempo:** observava a coleta de lixo e a memória a cada capítulo.
- **R02 ficou pronta.**

## Incremento 175 · 2026-12-25 · v5.74.0 · programa MN: 133/149 e 22/28 requisitos (comandos de revisão; custo de obras longas)

Feita e marcada com evidência: K02. A L07 continua em andamento e a J05 continua bloqueada à espera de leitores reais.
- **K02 · comandos escritos de revisão** (comandos-revisao.js): gramática restrita (trocar, remover, inserir, restaurar).
  - Comando ambíguo só gera prévia e não grava nada, nem com aprovação.
  - Sem ambiguidade, passa pela separação superficial × material: a mudança de fato fica pendente até a aprovação e, aprovada, vai para um ramo novo.
- **L07:** sete varreduras viraram índices ou caches, com o mesmo texto (150 capítulos com o hash idêntico ao da v5.73; 450 capítulos com o hash de antes; hashes de controle iguais).
  - A janela 1.000–2.000 caiu de ~149 para ~143 ms por capítulo.
  - A janela 1–100 varia de 104 a 121 ms entre execuções do mesmo código, então a razão fica entre 1,17 e 1,39. Ainda não está abaixo de 1,2 de forma estável.
  - Paginar o histórico foi medido de novo, sem nada rodando em paralelo: piora a razão (1,31–1,46).

## Incremento 174 · 2026-12-25 · v5.73.0 · programa MN: 132/149 e 22/28 requisitos (validação integral, ensaio de 100 capítulos, leitura cega preparada)

Feitas e marcadas com evidência: J03, J04. J05 está bloqueada à espera de leitores reais, com o material pronto.

- **J03 · validação integral** (tools/mn/validar-integral.mjs): 5 cenários × 3 sementes × 30 capítulos no tamanho padrão. Relatório em docs/desenvolvimento/VALIDACAO_J03.md.
  - Pilotos: nenhum capítulo bloqueado, nota 52–53, cerca de 3,3 s por capítulo. Duas obras do Jujutsu ficam sem crise (dramaturgia desligada).
  - Mundos genéricos: o material acaba no capítulo 4–5 e o resto repete de 60% a 75% das frases (25 a 27 capítulos bloqueados por obra, nota 4–10).
  - O gênero não muda o enredo genérico.
- **J04 · ensaio de 100 capítulos** (tools/mn/ensaio-j04.mjs). Cada etapa roda num processo separado:
  - um processo é morto no meio de um lote e outro retoma igual à referência;
  - o arquivo frio é consultado noutro processo e bate com a varredura integral;
  - uma alteração material num ramo novo, feita noutro processo, deixa o original intacto (manifesto, selo, eventos, capítulos e volume).
- **J05 · leitura cega** (tools/mn/leitura-cega.mjs e docs/desenvolvimento/leitura-cega/): 12 pares encadeados, padrão × dramaturgia, página autônoma, chave separada, protocolo e análise com mínimos. Nenhum leitor simulado.
- **Consequência:** J06, K01 e K03 dependem da J05; daí em diante, quase todo o resto do grafo também.

## Incremento 173 · 2026-12-25 · v5.72.0 · programa MN: 130/149 e 22/28 requisitos (dramaturgia ligada à geração)

Feita e marcada com evidência: G09. Requisito fechado: REQ-MN-G (tensão, emoção e interesse).
- dramaturgia-geracao.js e opção `dramaturgia`, com as peças escalada, viradas, clímax e sequela, cada uma desligável para ablação. Sem a opção, o piloto sai igual (hashes inalterados).
- Obras de 30 capítulos: com a opção, o clímax cai no último ato em 4 de 4 obras completas e 6 de 6 curtas. Sem ela, 1 de 4 e 0 de 6.
- A/B com o mesmo avaliador (nota do corpo): Δ −0,08 nas completas e −0,11 em 12 curtas, dentro do ruído. A repetição caiu um pouco. Custo: cerca de 7% a mais de tempo.
- Ablação: cada peça perde o próprio efeito quando desligada. Tabela em docs/desenvolvimento/AB_G09.md.
- Avaliador corrigido: nome próprio depois de vírgula que também é palavra comum ("Severo") deixou de contar como erro.
- A opção não virou padrão: a prosa não melhorou de forma mensurável. Fica para a leitura cega (J05).

## Incremento 172 · 2026-12-25 · v5.71.0 · programa MN: 129/149 e 21/28 requisitos (perfis longos, alinhamento, matriz)

Feitas e marcadas com evidência: Q06, Q07, Q08. Requisito fechado: REQ-MN-Q (prosa, linguagem e interesse mensurável).
- Perfis de 5 mil e 10 mil palavras (perfis-extensos.js): alvo com piso igual; a expansão para o piso só entra com função causal ou afetiva; o que fica abaixo do piso depois da revisão não é publicado. Piloto: 5 mil publicado; 10 mil bloqueado (~7.900). Mundos livres: bloqueados por falta de material.
- Por causa disso, o piso alcançável nos mundos de teste caiu de 500 (com descrição) para 400–450 (só função); o teste da H09 foi ajustado e a nota atualizada.
- Alinhamento semântico pós-edição (alinhamento-semantico.js): número, objeto, locutor, morte, segredo e ambiguidade exigem resolução; paráfrase íntegra passa.
- Matriz de cenários (tools/mn/matriz-cenarios.mjs): inédita sem magia nem combate, dois protagonistas, pilotos e gêneros. Achados e corrigidos: metadados das frases e chaves da saída de Ilhas de Sal com termos do piloto (agora adaptados).

## Incremento 171 · 2026-12-25 · v5.70.0 · programa MN: 126/149 e 18/28 requisitos (pós-edição)

Feitas e marcadas com evidência: I03, I04, I05. Requisito fechado: REQ-MN-I (pós-edição e alinhamento).
- Comparação de fatos entre original e edição (comparar-fatos-texto.js): entidades, números, negação, tempo, lado do corpo e ato de fala, com os efeitos do registro como âncora. Mão esquerda → direita e recusa → promessa são acusadas; paráfrase fiel e edição de pontuação, não.
- Edição em ramo (edicao-ramo.js): superficial entra no mesmo ramo guardando a versão anterior; material fica pendente sem aprovação, com a prévia dos dependentes; aprovada, vai para ramo novo com o acontecimento substituído, sem tocar o ramo e o texto anteriores.
- Histórico, restauração e exportação por volume, conferidos em outro processo (ordem, contagens, impressão).
- Achado no caminho: trocar ";" por "," fazia "depois," contar como mudança de tempo (casamento por espaço); agora o tempo é casado por fronteira de palavra.

## Incremento 170 · 2026-12-25 · v5.69.0 · programa MN: 123/149 e 17/28 requisitos (piso e equivalência)

Feitas e marcadas com evidência: H09, H10. Requisito fechado: REQ-MN-H (linguagem escrita e montagem).
- Piso de corpo (opção piso): cada capítulo é contado no texto final, sem o título; abaixo do piso não sai do gerador e vem erro PISO com diagnóstico, então o lote durável não faz commit. No genérico, com piso, o capítulo ganha cenas enquanto houver material novo; quando as cenas começam a repetir, o motor para e diz que falta enredo no pacote. Resultado honesto: nos mundos de teste o piso 500 passa e 800 ou mais falha com diagnóstico; os pilotos passam quando o piso está abaixo do que escrevem. Sem piso, nada muda.
- Equivalência previsto × realizado × texto (equivalencia-texto.js): tirar a frase que conta um evento material invalida a cena, salvo elipse autorizada com motivo; frase com evento inexistente também invalida. Todos os capítulos gerados nos pilotos e no mundo livre são equivalentes.

## Incremento 169 · 2026-12-25 · v5.68.0 · programa MN: 121/149 e 16/28 requisitos (orçamento por função da cena)

Feita e marcada com evidência: H08. Primeira mudança no texto gerado do programa MN — só nos mundos livres (planejador genérico); os pilotos saem iguais.
- Orçamento de palavras por função da cena; a cena curta cresce por decisão → reação → consequência, cada passo com evento e causa, só com frase nova e sem adereço.
- A/B com o mesmo avaliador (tools/mn/avaliar-generico.mjs), nenhuma linha piora. Alvo 500: palavras/alvo 0,635 → 0,898; frases com evento 0,31 → 0,48; frases distintas 0,603 → 0,699; adereços iguais. Alvo 1.200: 0,63 → 0,88; distintas 0,35 → 0,49. Caso da auditoria mares-5000: média 1.098 → 1.647 palavras, repetição literal 86,9% → 68,3%.
- Dois ajustes feitos durante o A/B por terem piorado algo: frases de desenvolvimento repetidas aumentavam a repetição em alvos longos (agora só entra frase nunca usada, compostas de abertura + núcleo) e uma abertura minusculizava nomes próprios.
- Compatibilidade: opção semDesenvolvimento reproduz o texto anterior; a linha de base da A01 continua reproduzindo a auditoria com ela.

## Incremento 168 · 2026-12-25 · v5.67.0 · programa MN: 120/149 e 16/28 requisitos (técnicas opcionais)

Feita e marcada com evidência: S01.
- Comparação de técnicas opcionais (tools/mn/comparar-tecnicas.mjs → docs/desenvolvimento/TECNICAS_OPCIONAIS.md): sete famílias, A e B na mesma entrada e com os mesmos limites, benefício com verdade conhecida e tempo de CPU, regra única de decisão com orçamento de 5% de um capítulo.
- Decisões: incorporar recuperação híbrida (MRR 0,33 → 1 nas lembranças opcionais), emoções em quatro escalas, HTN com operadores (o obstáculo muda o plano; o esqueleto por níveis não) e confirmação transacional (10 de 10 rascunhos inválidos sem sujar o núcleo); auditar repetição por nível, IPOCL e cânone.
- Ligar cada técnica à geração continua exigindo A/B do texto; a comparação não altera o gerador.

## Incremento 167 · 2026-12-25 · v5.66.0 · programa MN: 119/149 e 16/28 requisitos (vertical de 12 capítulos)

Feita e marcada com evidência: J02.
- Vertical de 12 capítulos (tools/mn/vertical.mjs) em dois mundos livres — Mares de Vidro e o novo Cidade dos Relógios (sem magia nem combate) — e nos dois pilotos, em lotes duráveis: o processo morre no meio do 2º lote e outro retoma; os textos saem iguais aos da geração contínua e aos da obra em memória.
- Fato remoto: do diário reaberto, quem soube ou teve o quê no começo da obra, pelo índice.
- Confronto do texto com a projeção (confronto-texto.js): nomeado antes de existir, condutor de cena ausente, morto agindo e vocabulário de outro universo — zero problemas nos quatro mundos; os casos montados de propósito são achados.
- Observado (para a H09): no planejador genérico os capítulos saem com ~300 palavras para um alvo de 500.

## Incremento 166 · 2026-12-25 · v5.65.0 · programa MN: 118/149 e 16/28 requisitos (caso Lara)

Feita e marcada com evidência: P08. Requisito fechado: REQ-MN-P (transmigração e cenários especiais).
- Caso Lara (tools/mn/caso-lara.mjs): transmigração em 12 capítulos mais a carta do capítulo 900, rodando pelos módulos do motor e gravando no diário SQLite; os seis momentos da tabela do prompt conferidos no registro confirmado, a consulta do 900 depois de reabrir o banco.
- Guarda canônica (guarda-canonica.js): recusa um acontecimento que realizaria um marco invalidado pela divergência (o funeral de quem foi salvo), com a cadeia.
- Defeito achado e corrigido: com epistemologia estrita, quem testemunhava uma mentira, negação, relato ou pergunta passava a saber a verdade escondida (o "fato" do ato de fala). Agora esses atos dão só o efeito de crença próprio. Texto gerado igual (o gerador não usa a epistemologia estrita); 55 testes de epistemologia passam.

## Incremento 165 · 2026-12-25 · v5.64.0 · programa MN: 117/149 e 15/28 requisitos (prévia de impacto, projeção de custo)

Feitas e marcadas com evidência: N07, L08. Requisito fechado: REQ-MN-N (explicação causal e história individual). L07 continua aberta.
- Prévia de impacto (previa-impacto.js): desfazer ou substituir um acontecimento mostra antes dependentes por vínculo registrado, efeitos perdidos, mantidos e novos, e incertezas; cancelar não muda o ramo; confirmar cria ramo novo e recusa prévia velha.
- Projeção de custo (projecao-custo.js + tools/mn/projetar-custo.mjs): 100 a 100.000 capítulos a partir das medidas do próprio perfil; executarLotesComMargem pausa por margem de disco com cursor salvo e retoma em outro processo com o mesmo texto.
- Limitação registrada: a inclinação do custo medida numa amostra curta oscila entre execuções; a projeção marca extrapolação acima de 10× a amostra.

## Incremento 164 · 2026-12-25 · v5.63.0 · programa MN: 115/149 e 14/28 requisitos (diagnóstico e inspetor)

Feitas e marcadas com evidência: L06, N06. L07 continua aberta (sem mudança desde a v5.62).
- Diagnóstico por obra (diagnostico-obra.js): disco restante e capítulos que cabem, último commit, estimativa por lote, gargalo e retomada segura; gerarLoteDuravel registra os tempos de cada lote depois do commit; CLI tools/mn/diagnostico.mjs (código 3 quando não é seguro retomar) e painel no site.
- Inspetor (inspetor-obra.js): cena, personagem, objeto, relação e arco com origem, motivação, desfecho, efeitos e pendências; visão do autor e de um personagem; CLI tools/mn/inspecionar.mjs e painel no site.
- Achado e corrigido no caminho: os nomes dos objetivos no núcleo ficam nos termos do piloto ("dominar o Infinito" em Ilhas de Sal); o inspetor passa a resposta por obra.adaptarTermos (nova propriedade não enumerável da obra) e sai "dominar a Calmaria".
- Achado e evitado: o painel novo tinha o mesmo nome de uma função antiga do site (o inspetor de capítulo da v4.29) e a escondia; renomeado antes de publicar, com os dois painéis conferidos no teste do site.

## Incremento 163 · 2026-12-25 · v5.62.0 · programa MN: 113/149 e 14/28 requisitos (interesse por janelas, custo por capítulo)

Feita e marcada com evidência: Q05. Em andamento, sem marcar: L07.
- Interesse por janelas (interesse-janelas.js): ritmo, revelação, custo, relação e expectativa por cena e por janela, com pesos por gênero; cena tranquila com função separada da vazia; estagnação detectada com recomendações que nunca são luta. Medida sobre os eventos confirmados do gerador real; ainda não altera a geração.
- Custo por capítulo (L07): em 2.000 capítulos, a janela 1.000–2.000 custava ~4,7 vezes a 1–100. Seis varreduras do histórico que rodavam a cada frase ou tentativa viraram índices incrementais (contexto retórico, paralelos, objetivos abertos, contagem por estado, busca por id, chaves de relação). Mesmo texto: 450 capítulos idênticos à v5.61, hashes de controle e projeção iguais. A razão caiu para 1,20–1,27 conforme a execução; o aceite pede 1,2, então L07 continua aberta. O tempo de CPU por capítulo fica estável; o que resta é coleta de lixo com o heap crescendo (~70 → ~390 MB, ou ~270 MB com histórico e frio em disco) e consultas por capítulo à memória e aos arcos.
- Testes: MN-Q05 (sintético + gerador real) e dois testes de equivalência dos índices (fase-l, "MN-L07 parcial").

## Incremento 162 · 2026-12-25 · v5.61.0 · programa MN: 112/149 e 14/28 requisitos (direção, emergência, escala de personagens, intercâmbio)

Feitas e marcadas com evidência: G08, O10, P07, O09, M09. Requisitos fechados: REQ-MN-M (escala) e REQ-MN-O (agentes).
- Direção retroalimentada: platô gera correção válida e limitada, ou pausa; nunca catástrofe sem preparação.
- Emergência sem roteiro: catálogo geral, dois cenários diferentes só em recursos e crenças dão desfechos distintos e explicados.
- Lote editorial independente de fornecedor, sem rede, com reimportação por versão.
- 20.000 personagens: o regime seletivo tem erro material zero e violações zero em relação ao detalhado, e custa dezenas de vezes menos.
- Pacote de obra entre SQLite, IndexedDB, arquivos e memória, com falhas de versão, cota e adulteração.
- Nova dependência de desenvolvimento: fake-indexeddb (só para testar o adaptador do navegador em Node).
- Texto das obras de controle inalterado (7e9a7f316c27, 6e65cb8ef11e; projeção 1602acf4257e8226).

## Incremento 161 · 2026-12-25 · v5.60.0 · programa MN: 107/149 e 12/28 requisitos (encerramento, repetição, experiência, cadeias longas)

Feitas e marcadas com evidência: F09, G07, O08, P06, N08, M08. Requisito fechado: REQ-MN-F.
- Encerramento de volume ou obra auditado: cada obrigação paga, transferida ou abandonada com justificativa, e sem pergunta aberta ao leitor.
- Repetição de situação detectada sem nomes; motivo recorrente aceito se evolui.
- Experiência, medo, confiança e autocontrole mudam a estratégia sem dar onisciência.
- Ramo divergente com sobrevivência: funeral e aliança caem em cascata, fonte e lembrança preservadas. Corrigido defeito em propagarDivergencia (dependente com janela vencida contava como divergência própria).
- Cadeia de nove elos 5 → 4800 consultada depois de reiniciar o processo; ramo sem traição para no elo certo.
- Medição de escala com eventos completos, índices, anotações e ramos, com bytes marginais por janela.
- A v5.59 separou as exportações MN em engine/src/index-mn.js; esta suíte completa é a primeira depois da separação.
- Texto das obras de controle inalterado (7e9a7f316c27, 6e65cb8ef11e; projeção 1602acf4257e8226).

## Incremento 160 · 2026-12-25 · v5.59.0 · programa MN: 101/149 e 11/28 requisitos (poder, ausências, facções e um milhão de eventos)

Feitas e marcadas com evidência: F07, F08, O07, G06, P05, M07. Nenhum requisito novo fechado.
- Progressão de poder só por treino ou evento autorizado, com limitações mantidas e consequências irreversíveis.
- Subtramas sincronizadas e reencontro depois de 50 capítulos respeitando agenda e idade (corrigido o arredondamento acumulado da idade nos níveis de detalhe).
- Facções com segredos por nível e decisões que mudam com o líder; pontuação de função das cenas com corte e fusão.
- Limite para conteúdo íntimo adulto por idade física confirmada e consentimento, com tratamento seguro para dados incertos.
- Prova mínima: 1.000.000 de eventos em 100.000 capítulos lógicos; reaberto o banco, a cadeia 100000 → 97001 → 121 → 5 e a dívida aberta saem em milissegundos.
- Texto das obras de controle inalterado (7e9a7f316c27, 6e65cb8ef11e; projeção 1602acf4257e8226).

## Incremento 159 · 2026-12-25 · v5.58.0 · programa MN: 95/149 e 11/28 requisitos (futuros, transferências, viagens, retornos)

Feitas e marcadas com evidência: F06, G05, I02, O04, Q02, P03, O06. Nenhum requisito novo fechado.
- Objetivo impossível termina em falha dramática, adiamento justificado ou diagnóstico, sem inventar recurso.
- Preparação e pagamento rastreados (sem deus ex machina, com prazo); retornos editados recusados por base vencida, IDs desconhecidos e perda de cena obrigatória.
- Futuros alternativos em cópias isoladas do núcleo, sem vazar para a produção; entregar e receber como um evento só, com nome ambíguo bloqueando a confirmação.
- Viagem de ida e volta entre mundos com relógio próprio, custo, itens rastreados e efeitos de retorno; fila fora de cena com tempo mínimo de viagem e recursos.
- Texto das obras de controle inalterado (7e9a7f316c27, 6e65cb8ef11e; projeção 1602acf4257e8226).

## Incremento 158 · 2026-12-25 · v5.57.0 · programa MN: 88/149 e 11/28 requisitos (sementes separadas, planos hierárquicos, editorial)

Feitas e marcadas com evidência: D10, P04, I01, R01, O05, O03. Requisito fechado: REQ-MN-D.
- Sementes separadas de decisão, prosa e ensaio: trocar só a prosa muda o texto e mantém eventos de cada cena, estado material e estado final dos geradores de decisão. Para isso, as funções de dizer do afeto, das metas e do enredo passaram a sortear da prosa e a devolver os geradores de decisão como estavam (só quando há semente de prosa própria; sem ela, nada muda). Limite registrado: emoções das reações narradas dependem da prosa.
- Perfil editorial local (mostrar, atenuar, elipse, omitir) sem punição moral automática; pacote editorial por cena e perspectiva sem spoiler.
- Benchmark por etapa com contagem de capítulos planejados, simulados, escritos, verificados, arquivados e reabertos.
- Seis níveis de detalhe que preservam idade, local, agenda, efeitos e obrigações; plano hierárquico sobre os operadores reais com reparo em bloqueio.
- Texto das obras de controle inalterado (7e9a7f316c27, 6e65cb8ef11e; projeção 1602acf4257e8226).

## Incremento 157 · 2026-12-25 · v5.56.0 · programa MN: 82/149 e 10/28 requisitos (quem sabe o quê, planos e linguagem)

Feitas e marcadas com evidência: N04, Q03, P02, F05, F04, Q01, M06, H06. Nenhum requisito novo fechado (os de F, H, N, P e Q ainda têm tarefas abertas).
- Quem sabia, acreditava, testemunhou, contou ou ocultou um fato, num instante passado; atos de fala com efeito epistêmico correto (mentira não vira verdade, suspeita não vira saber, pressuposição é hipótese).
- Reencarnação em corpo de criança, troca e retorno, com transferência sempre explícita.
- Planos com cadeia causal e ameaça às pré-condições (perder a chave força outro caminho, sem devolver a chave); planos concorrentes por recurso, com efeito nos dois lados.
- Dez variantes de "matar" distintas em leitura e proposição; voz adaptada ao interlocutor sem trocar fatos nem expor segredo.
- Projeções do diário por snapshot e deltas, compactação e reconstrução.
- Texto das obras de controle inalterado (7e9a7f316c27, 6e65cb8ef11e; projeção 1602acf4257e8226).

## Incremento 156 · 2026-12-25 · v5.55.0 · programa MN: 74/149 e 10/28 requisitos (opções unificadas, volumes, cânone e importação)

Feitas e marcadas com evidência: L02, B10, L05, B09, C05, C07, C08, D09. Requisitos fechados nesta versão: REQ-MN-B, REQ-MN-C e REQ-MN-CR-03.
- Um só caminho de opções para site, Worker, modo com modelo e CLI, com backend, limites, ignoradas e ajustes informados. Corrigido o defeito da auditoria: o modo com modelo do site voltava antes de aplicar pacote, limites e cânone. Cota de armazenamento esgotada para com diagnóstico, no último lote bom.
- Lotes num Worker com pausa e cancelamento determinístico (MN-L05, agora marcado).
- Volumes selados e horizonte ampliado a partir do fim de um volume (checkpoint também no fim da obra); o B04 passou a esperar esse checkpoint final.
- Divergência propagada aos marcos dependentes e às previsões; conversão de poderes entre universos só com regra autorizada; assistente de importação com etapas e pré-simulação; o carregador do motor lê o formato 2 direto (pilotos convertidos geram texto idêntico).
- Retcon: cânone validado no diário confirmado, primeira cena afetada e ramo novo sem tocar no anterior.
- Texto das obras de controle inalterado (7e9a7f316c27, 6e65cb8ef11e; projeção 1602acf4257e8226).

## Incremento 155 · 2026-12-24 · v5.54.0 · programa MN: 66/149 e 7/28 requisitos (fechando requisitos)

Feitas e marcadas com evidência: E07, A04, N05, J01, B08, L04. Requisitos fechados nesta versão: REQ-MN-A, REQ-MN-E, REQ-MN-CR-02, REQ-MN-CR-07 (CR-01, CR-04 e CR-05 já estavam).
- Transmigrado: lembrança da obra separada da previsão sobre o ramo; previsão erra depois da divergência e a confiança cai com motivo.
- Instrumentação por subsistema no gerador real; cada desligamento explicado por diferença de estado, não de texto.
- Obrigações futuras duráveis com disparador por condição, exigíveis no capítulo 100000 após reabrir o banco, pagamento único.
- Gabarito independente (sem importar o motor) para nome, ordem, segredo, custo, posse, morte e negação.
- Backup completo com restauração em processo limpo, textos e sorteios iguais aos da original.
- Orçamento de memória: reduz o opcional, pausa no limite, nunca toca o obrigatório.
- MN-L05 (Worker com pausa e cancelamento) está implementado e testado, mas não foi marcado: depende de MN-B10, ainda aberta. Por isso REQ-MN-CR-03 continua aberto.
- Texto das obras de controle inalterado (7e9a7f316c27, 6e65cb8ef11e; projeção 1602acf4257e8226).

## Incremento 154 · 2026-12-24 · v5.53.0 · programa MN: 60/149 e 3/28 requisitos (linguagem, gênero e cânone por contrato)

Feitas e marcadas com evidência: P01, G01, H02, H03, H04, H05, H07, C04, C06, G04.
- Modelos de JSON com esquemas versionados, exemplos válidos e inválidos e instrução copiável (docs/modelos-json/).
- Curvas por gênero com sequência dramática própria, respiro depois de pico e replanejamento quando um capítulo não cumpre a função.
- Linguagem: frase vinculada ao que a autoriza (sem objeto criado por acidente), oração com regência, contração, sujeito composto e subjuntivo, escolha entre elipse/pronome/nome/descrição, resposta a "onde está?" pelo que o personagem sabe, ordem do relato com flashback sem voltar o relógio do mundo.
- Cânone por contrato: marco só se confirma por evento do tipo certo com participantes e resultado. O avaliador antigo deixou de chamar de "aconteceu" uma cena do tipo previsto (cena-sem-prova); o teste da auditoria v5.46 passou de it.fails a it.
- Alma, corpo e identidade social separados na transmigração, sem duplicar nada; informação do leitor separada da dos personagens (ironia dramática, curiosidade, surpresa justa, vazamento).
- Texto das obras de controle inalterado (7e9a7f316c27, 6e65cb8ef11e; projeção 1602acf4257e8226). Mudou só o relatório de cânone das obras (fidelidade agora conta prova, não cena; a medida antiga continua em fidelidadeDeCena).

## Incremento 153 · 2026-12-24 · v5.52.0 · programa MN: 50/149 e 3/28 requisitos (agentes que decidem pelo que sabem)

Feitas e marcadas com evidência: E02, E03, E04, E05, E06, F02, O01, N01, N02, O02, F03, G02, Q04, G03, N03, H01.
- Ficha formal do personagem (25 campos, classe e instâncias independentes, alteração só com motivo) e deliberação por crenças, desejos e intenções: alternativas geradas só se o agente acredita na premissa, infactíveis com o requisito que faltou, utilidade com ganho, risco e preço.
- Emoção por avaliação de cada um que soube (pena, regozijo, culpa, raiva, impotência), vida emocional com gatilho, decaimento no tempo ficcional e mascaramento social, e confiança com ferida, teto de reparo por capítulo e fala casual sem efeito real.
- Diário causal com vínculos tipados, origens múltiplas sem raiz inventada e consulta paginada por evento ou pessoa com proteção contra ciclo; decisão gravada com o retrato da época.
- Compilação de evento em proposições (polaridade, modalidade, tempo relativo, foco) com leitura distinta para sucesso, tentativa, fracasso e negação.
- Os textos das duas obras de controle não mudaram (hashes 7e9a7f316c27 e 6e65cb8ef11e; projeção 1602acf4257e8226): os módulos novos ainda não entram no texto gerado. Entrar exige A/B.

## Incremento 152 · 2026-12-24 · v5.51.0 · programa MN: 34/149 e 2/28 requisitos (o universo livre retoma igual ao piloto)

### Tarefas concluídas nesta rodada (5)

- **MN-D08** o enredo genérico ganhou a execução durável do piloto: checkpoint com manifesto, retomada, parada a pedido, eventos por capítulo e lote durável. Mares de Vidro retoma dos capítulos 1, 3 ou 5 com hashes e eventos iguais; recusa outra semente como o piloto. Os planejadores continuam distintos. Texto do genérico e do piloto inalterado.
- **MN-C02** `validarPacoteProfundo`: referências, intervalos, ciclos entre marcos, afirmações conflitantes (os dois caminhos, os dois valores, as duas fontes) e chaves de protótipo.
- **MN-C03** `criarCamadasDeCanone`: cânone congelado com impressão estável, versão da obra, alterações do autor por ramo (marco obrigatório só com autorização), história realizada pelo diário.
- **MN-F01** `criarFinalAutoral`: final, derrota, limites e irreversíveis; explica conflitos e impossibilidades sem inventar saída.
- **MN-E01** `epistemicaEstrita`: testemunhas inferidas em eventos visíveis, testemunha aprende o fato com canal e evidência, `contar` exige que quem conta saiba. Defeitos achados no núcleo antigo: presentes não viravam testemunhas, e `contar` deixava passar fato que o falante não sabia. Opcional até um A/B.

### Requisitos

REQ-MN-CR-04 (estado e texto esperados pela versão) satisfeito: A01 e D08.

### Erro meu nesta rodada

Ao criar o módulo da F01, sobrescrevi `engine/src/intencao-autoral.js`, do legado (P18-G-03). O erro apareceu como exportação duplicada; restaurei o arquivo idêntico à cópia publicada da v5.50 e conferi que nenhum outro arquivo novo existia na v5.47. O código novo está em `final-autoral.js`, e o CLAUDE.md ganhou a regra de conferir o nome antes de criar.

## Incremento 151 · 2026-12-24 · v5.50.0 · programa MN: 29/149 (tempo, conservação, efeitos diferidos, transação de cena, índices, memória em níveis, formato 2)

### Tarefas concluídas nesta rodada (10)

- **MN-D04** validador temporal (`engine/src/temporal.js`): relógio, presença física, viagem com rota, simultaneidade, recuperação e idade física; lembrança, flashback e sonho não mudam o mundo. Zero falso positivo em 1.382 eventos de quatro obras reais.
- **MN-D05** `usar_tecnica` com a condição rígida nova `recurso` (`minimo` continua aviso, porque também serve a domínio de habilidade); `conferirConservacao`.
- **MN-D06** `criarAgendaDiferida`: consequência vence uma vez (salvar, retomar ou repetir o lote não repete), cascata limitada por profundidade e por causa.
- **MN-D07** `opcoes.transacaoCena`: marco por cena via checkpointer; exceção no meio da cena restaura estado e sorteios (hash igual ao do marco, e diferente do momento da falha). `revisarEConfirmar` aceita revisão que muda a ação.
- **MN-B06** página arquivada só sai da RAM depois da escrita confirmada (falha mantém o texto); contrapressão em `gerarLote` (fila máxima 3 com limite contra 7 sem limite).
- **MN-B07** índice do frio por entidade, fato, capítulo e causa; consulta noutro processo igual à busca integral.
- **MN-M04** migração 3 (termos, agenda, FTS5); todos os planos de consulta usam índice (a busca por capítulos foi corrigida para usar `ix_eventos_cap`); p95 abaixo de 0,3 ms nesta máquina.
- **MN-M05** memória em quatro níveis; depois de expulsar tudo, mesma resposta e fonte, inclusive noutro processo.
- **MN-A06** persistência em `obra-persistencia.js`, configuração em `obra-configuracao.js`, camada declarada em cada parte; projeção de controle idêntica.
- **MN-C01** formato 2 do pacote e conversor do formato 1 (`engine/src/pacote-v2.js`, esquema em `docs/desenvolvimento/mn/esquema-pacote-v2.json`).

### Limitações honestas desta rodada

D04 e D06 são mecanismos com teste; o gerador ainda não os chama (a integração vem com D08 e os testes de escala). A transação de cena (D07) é opcional e marca o estado inteiro pelo checkpointer, que custa caro por cena.

## Incremento 150 · 2026-12-24 · v5.49.0 · programa MN: 19/149 e o primeiro requisito (nenhuma perda silenciosa)

### Tarefas concluídas nesta rodada

- **MN-D01** autoridade de cada campo (`engine/src/autoridade.js`): replay dos eventos "dono" reconstrói exatamente a posse do núcleo; auditorias de projeção (posse, local, físico, relação, saber) sem divergência; adulterar a posse sem evento é apanhado.
- **MN-M02** diário no SQLite (migração 2): obras, ramos com herança até a divergência, eventos na ordem de confirmação (posição própria; a seq do núcleo é a de criação do candidato e não serve de ordem), causas e projeções por ramo. Referência órfã e ID duplicado recusados.
- **MN-M03** lote durável (`engine/src/lote-duravel.js`): arquivos externos versionados com fsync e hash; capítulos, checkpoint, eventos e manifesto numa transação. Queda em cada uma das seis etapas deixa o manifesto anterior inteiro; a versão nova do arquivo fica listada como órfã, sem ser apagada.
- **MN-B04** `gerarLoteDuravel`: o teste mata o processo com SIGKILL em cinco etapas (antes e depois do commit); a retomada produz o mesmo texto e exatamente os mesmos eventos da geração contínua. Gancho novo `aoEventosDoCapitulo` (eventos confirmados desde o capítulo anterior, inclusive os da preparação).
- **MN-B05** impressão do lote no manifesto e revisão conferida dentro da transação: reenvio idêntico não duplica; com dois processos largando juntos, um grava e o outro recebe CONFLITO (estável em 4 rodadas).
- **MN-D02** relatar, supor, pretender, prever e negar no núcleo; `estatutoEpistemico` separa verdade do mundo, saber e registro próprio.
- **MN-D03** `origemDe` (agente, evento-causa ou regra) para toda mudança material; IDs iguais depois da retomada.

### Requisitos

REQ-MN-CR-01 (nenhuma perda silenciosa) satisfeito: B01, B02, B04 e M03 concluídas.

### Erros meus nesta rodada

Pela segunda vez, um comentário `//` no meio de uma linha engoliu código (a gravação dos registros no lote). Os testes pegaram na hora. Conferi todas as linhas do motor com comentário MN: nenhuma outra tem código depois do comentário.

## Incremento 149 · 2026-12-24 · v5.48.0 · programa MN: 12/149 (linha de base, perda de dados, retomada, SQLite, contagem, recursos)

### Tarefas concluídas (11 nesta rodada, além de MN-A00)

- **MN-A01** linha de base: `tools/mn/linha-de-base.mjs` refez os seis ensaios da auditoria (semente auditoria-546). Os seis bateram com a tabela da auditoria, **0 divergências** (por exemplo jujutsu 5000: mín. 4.896, média 5.122, 18/24 no piso, repetição 6,7%; Mares de Vidro: média 1.098 e repetição 86,9% nos dois alvos). Retomada: 4/4 pilotos reproduzem os 2 capítulos finais; genérico recusa (MN-D08). Registro por capítulo em `docs/desenvolvimento/mn/LINHA_DE_BASE.json`.
- **MN-A02** instalação limpa (npm ci do lockfile, testes, build, site). Achado: `puppeteer-core` era usado pelo teste do site e não estava declarado; fixado em 26.1.0. `engines.node >= 22`.
- **MN-A03** reconciliação do legado: dos 206 requisitos, 156 têm teste que roda o gerador, 92 têm efeito demonstrado na geração, 150 são reabertos por tarefas MN e só 10 ficam sem pendência (`docs/desenvolvimento/mn/RECONCILIACAO_LEGADO.md`). Cabeçalho do PROGRESSO corrigido.
- **MN-A05** contratos de domínio (`engine/src/contratos-mn.js`): Evento, Estado, Cena, Plano, Fato, Capítulo e Salvo com `validarDominio`; recusam entidade ou evento inexistente, tempo inválido e perspectiva ausente; objetos reais do piloto e do genérico passam.
- **MN-B01** paginar a RAM sem destino é recusado antes do capítulo 1 (antes: capítulos 1 e 2 voltavam vazios). `efemero: true` declara que o chamador guarda o texto.
- **MN-B02** falha de escrita propaga com coleção e chave: `controle.persistido` e `persistir()` rejeitam; `gerarLote` não devolve salvo.
- **MN-B03** manifesto no checkpoint; retomar com outra semente, alvo, universo ou pacote é recusado com mensagem legível, ou aceito como ramo novo (`opcoes.ramo`), registrado em `observabilidade.ramificadoDe`.
- **MN-H11** regra de contagem escrita (`engine/src/contagem.js`) e contador independente caractere a caractere: iguais em 50 capítulos.
- **MN-L01** CLI offline `tools/gerar.mjs`; teste roda num processo que proíbe rede, DNS, subprocesso e GPU (`tools/mn/sem-rede.mjs`).
- **MN-L03** medição de recursos (`tools/mn/medir-recursos.mjs`); referência 5 × 5.000 nesta máquina: RSS de pico 185 MB, heap 63 MB, p50 3,3 s por capítulo, prosa 96% do tempo.
- **MN-M01** `armazenamentoSqlite` (node:sqlite, migrações, WAL/FULL, lote transacional).

### Texto

Hashes de regressão inalterados (jujutsu 7e9a7f316c27, ilhas-de-sal 6e65cb8ef11e). VERSAO_CHECKPOINT 5.48.0: o checkpoint ganhou o manifesto.

## Incremento 148 · 2026-12-24 · v5.47.0 · programa MN importado: novo grafo de tarefas (149 tarefas, sem mudança no motor)

### O que entrou

O autor entregou a auditoria da v5.46 e a especificação do motor procedural local (`docs/desenvolvimento/fontes/Prompt-Claude-Motor.md` e `Grafo-Claude-Motor.json`, 141 tarefas de A a S). Elas viraram o **programa MN** do grafo combinado, sem mexer no legado:

- `tools/desenvolvimento/definicao-mn.mjs`: importador idempotente. Confere tabelas do prompt × JSON (141 IDs, 266 dependências, 31 ondas, 66 P0, 68 P1, 7 P2), acrescenta a situação de cada tarefa na v5.47, os vínculos com tarefas legadas e 8 tarefas novas com justificativa (A00, D10, H11, L07, L08, N08, P08, G09). `construir-grafo.mjs` as inclui com prefixo `MN-`, preservando estados e evidências.
- Requisitos novos: REQ-MN-A … REQ-MN-S (um por fase), REQ-MN-CR-01 … 08 (os critérios rígidos da seção 11) e REQ-SEC-155 (seção nova da especificação mestra, satisfeita só com MN-S03).
- Grafo combinado: 566 tarefas e 234 requisitos. Legado (V6) continua 417/417 e 206/206. MN: 1/149 tarefas (MN-A00) e 0/28 requisitos. Pronta: MN-A01. Caminho crítico: 31 tarefas.
- A página do grafo ganhou seletor de programa; o MN mostra fase, onda, referência ao prompt, situação e base no legado.

### Falhas da auditoria conferidas na v5.47

- **Reproduzidas** (it.fails em `tests/mn/auditoria-546.test.js`): MN-B01, arquivamento sem destino zera o texto dos capítulos 1 e 2; MN-C06, `avaliarCanone` confirma "Ana salva Rui" num capítulo em que Rui morre.
- **Confirmadas por leitura**: MN-B02 (erro do put só vira contador), MN-D08 (genérico recusa checkpoint e retomada em obra.js:93), MN-Q06 (limite de 40 cenas em enredo-generico.js:56).
- **Desatualizadas em relação à v5.46**: o Vitest roda no ambiente de desenvolvimento (a auditoria recebeu o zip sem node_modules); P15-A e P17 já foram concluídas, e a divisão de obra.js, a ablação e os tipos formais aparecem como base parcial de MN-A06, MN-A04 e MN-A05.

### Testes

`tests/integracao/grafo-mn.test.js` (5 testes) e `tests/mn/auditoria-546.test.js` (2 it.fails). O teste do grafo legado passou a conferir só o programa V6.

## Incremento 147 · 2026-12-24 · v5.47.0 · grafo concluído: P17 (ablação, cobertura, pendências, relatório final) e P15-A (arquivos < 60 KB, tipos formais)

### Grafo concluído

**417/417 tarefas e 206/206 requisitos (100%).** `verificar-conclusao.mjs` diz "concluído: todos os requisitos obrigatórios satisfeitos", `verificar-evidencias.mjs` acha 0 evidências ausentes, e `gerar-relatorio-final.mjs --verificar` confere. Os testes do grafo foram rodados de novo com o estado final e passam (8/8).

**Ajuste depois de fechar o grafo:** o teste "a ferramenta recusa concluir tarefa sem evidência" usava P17-D como exemplo de tarefa sem evidência. Com P17-D concluída, o exemplo deixou de valer, e a ferramenta aceitava, corretamente, porque a tarefa já tem evidência. O teste passou a conferir a recusa com uma evidência que não existe. Depois do ajuste, o arquivo passa (8/8).

### P17-A-01 · ablação de cada subsistema

- **`ablar` (`engine/src/ablacao.js`):** 12 subsistemas desligados, um por vez. Em todos, a medida esperada mudou no sentido esperado:

| desligado | medida | com → sem |
|---|---|---|
| revisão | edições da revisão | 3 → 0 |
| núcleo | eventos | 223 → 43 |
| relógio | dias passados | 11 → 6 |
| rede | tamanho da rede | 2.745 → 520 |
| metas | tamanho das metas | 1.874 → 1.747 |
| linguagem | palavras | 4.891 → 5.246 |
| narrativa | eventos | 223 → 219 |
| agentes | metas | 1.874 → 1.747 |
| críticos | edições | 3 → 0 |
| saturação (8 cap.) | recusas por saturação | 2 → 0 |
| mentiras (8 cap.) | mentiras contadas | 1 → 0 |
| diversidade (8 cap.) | barradas por repetição de sentido | 8 → 0 |

- **Achado:** sem saturação ou sem diversidade, o texto nesta amostra sai igual, porque as frases recusadas foram trocadas por equivalentes. As medidas mudam, mas o efeito no texto só aparece com mais capítulos (o BUG-028 mostra isso em 24).

### P15-A-01 · obra.js dividido por responsabilidade com contratos

- **Codemod com acorn, eslint-scope e magic-string** (`tools/refatoracao/`, dependências fora do `package.json`):
  - `gerarObra` (273 KB numa função só) virou um `obra.js` de 7 KB, que chama, em ordem, 11 módulos: `obra-preparo-01/02`, `obra-funcoes-01`, `obra-capitulo-funcoes-01`, `obra-capitulo-01…06` e `obra-fecho-01`, além de `obra-base.js` com as tabelas.
  - O escopo da obra virou o contexto `__ob`, e o de cada capítulo, `__cap`.
  - `criarAgentes` (91 KB) foi dividido da mesma forma: `agentes-fabrica-01`, `-funcoes-01/02` e `agentes-base`.
  - `camadas`, `prosa`, `nucleo` e `escritor` tiveram as declarações-folha tiradas para `*-tabelas.js`, sem ciclo.
  - `dados/valencias.js` (81 KB) passou a ser gerado em duas metades. A pipeline das bases confere as duas juntas e continua reproduzível.
- **Contratos:** cada módulo dividido exporta `CONTRATO` (responsabilidade, funções, campos de `__ob`/`__cap`/`__ag`). O teste confere que todo campo usado no código está declarado e que nenhuma parte importa de volta o módulo de origem.
- **Comportamento conferido:**
  - **Texto idêntico:** hashes 7e9a7f316c27 e 6e65cb8ef11e, piloto cdfc5529, e mais dois hashes calculados antes da divisão no teste novo.
  - **Exportações iguais** às de antes nos seis módulos.
  - **Tempo de geração igual:** 2,07 s contra 2,06 s.
- **Dois defeitos achados e corrigidos durante a divisão:**
  1. Uma variável de módulo reatribuída (`NOMES_NO_MEIO`, em `camadas.js`) não podia ser movida para outro módulo. Agora ela é limpa com `clear()`, sem reatribuição.
  2. Uma versão intermediária do codemod repetia instalações de funções. Foi conferido por aviso do esbuild e corrigido; os avisos do build voltaram a ser os mesmos de antes.
- **Maior arquivo do motor agora:** 52 KB.
- **Teste:** `tests/integracao/arquitetura.test.js › obra.js dividido por responsabilidade com contratos`.

### P15-A-02 · tipos formais (seção 120) em JSDoc com validação

- **`engine/src/tipos.js`:** traz os 21 tipos da seção 120 (WorldState, NarrativeEvent, ScenePlan, StoryCheckpoint…), com `@typedef` e esquema.
- **Teste:** passa pelo esquema um objeto real de cada sistema (retrato do núcleo, evento, efeito, frame da gramática, proposição, agente, objetivo, plano GOAP, arco, roteiro de cena, beat, plano de discurso, conversa, frase candidata, resultado de validação, lembrança, consulta e checkpoint), e todos passam. Também confirma que o validador recusa o que não bate.

### P17-B-01 · cobertura de 100% dos requisitos com evidência

- **`tests/integracao/grafo-tarefas.test.js`** confere quatro coisas:
  - todas as evidências registradas apontam para testes que existem (`verificar-evidencias.mjs`: 0 ausentes);
  - toda tarefa concluída tem evidência;
  - todo teste obrigatório existe ou está registrado como cumprido por um teste com outro nome;
  - todo requisito obrigatório está satisfeito.
- **Achado honesto:** 52 testes obrigatórios previstos na decomposição nunca existiram com aquele nome. As tarefas foram cumpridas por testes com outro nome, já registrados como evidência (por exemplo, P03-E-01 pelo teste "lugar tem pai; estar no cômodo é estar no edifício…"). A lista completa, com as evidências de cada um, está em `docs/desenvolvimento/EVIDENCIAS_COM_OUTRO_NOME.json`.

### P17-C-01 · pendências finais corrigidas ou registradas

- **`LIMITACOES_CONHECIDAS.md` reescrito** para a v5.47: 18 itens atuais, cada um com dono e próximo passo. O histórico ficou no fim, sem edição. O que a v5.47 resolveu ("obra.js continua grande") saiu da lista de atuais.
- **`BLOQUEIOS.md`:** 3 atuais, cada um com dono e próximo passo, e 2 resolvidos.

### P17-D-01 · relatório final com números reproduzíveis

- **`tools/desenvolvimento/gerar-relatorio-final.mjs`** gera `docs/desenvolvimento/RELATORIO_FINAL.md` a partir dos arquivos de estado. São 9 números, cada um com o comando que o reproduz e o arquivo de origem; `--verificar` confere o arquivo contra o estado.

### Comum

- **Texto:** idêntico.
- **Procedimento:**
  - o número da versão de checkpoint agora fica na linha 7 de `obra.js` (`VERSAO_CHECKPOINT`);
  - antes da suíte, rodar `node tools/benchmark-literario.mjs` para registrar a versão.
- **Suíte:** 648 passaram na rodada completa. A única falha foi o benchmark literário, porque eu não tinha gravado a entrada da 5.47.0 antes de rodar (passo esquecido). Gravei, rodei o arquivo de novo e passou. Total: 649 passaram, mais 1 falha esperada. **Rodada final**, com os testes de P17 e o grafo em 411/417: 652 passaram, mais 1 falha esperada.

## Incremento 146 · 2026-12-24 · v5.46.0 · P16-I-01 (100.000+), P16-B-01 (corpus linguístico), P11-D e P11-E (reescrita e confirmação transacional) e P09-G (diversidade multinível)

### Blocos fechados

P16-I, P16-B, P11-D, P11-E e P09-G. **Grafo:** 406/417 tarefas, 198/206 requisitos (96,1%).

### P16-I-01 · 100.000+ capítulos com amostragem integral

- **`tools/cem-mil.mjs` grava `docs/desenvolvimento/CEM_MIL.json`:**
  - **Semântico completo:** 100.000 capítulos em 8,8 s, com o estado em 27,1 KB.
  - **Obra real com texto:** 2.000 capítulos em modo leve. Os capítulos 1, 10, 100, 500, 1.000 e 2.000 foram realizados por inteiro e guardados (texto, hash, nota de 93,8 a 98,4). O heap ficou em no máximo 326 MB.
- **Impedimentos registrados:**
  1. 100.000 capítulos com texto levariam no mínimo cerca de 10 h.
  2. **Achado:** o custo por capítulo da obra com texto cresce, de 170 ms no início para cerca de 518 ms na segunda metade (até o capítulo 2.000), embora o estado semântico não cresça. Fica para investigação.
  3. `gerarObra` não parte de um estado semântico pronto.
- **Reprodutível:** o capítulo 10 amostrado sai com o mesmo hash numa obra nova.

### P16-B-01 · corpus de casos linguísticos difíceis

- **`tests/dados/corpus-linguistico.json`:** 73 casos rotulados de concordância, regência, crase e colocação. São duas partes:
  - **desenvolvimento** (47 casos): usada para ajustar os verificadores;
  - **validação** (26 casos): escrita depois e não usada para ajustar.
- **`engine/src/verificadores.js`:** `verificarConcordancia`, `verificarRegencia`, `verificarCrase`, `verificarColocacao` e `colocarPronome`.
- **Resultado:** 47/47 no desenvolvimento e **24/26 na validação**. As duas falhas são de crase ("chegaram a cidade baixa", "entregou a carta a ele") e ficam registradas no teste.
- **Comparação:** o crítico de concordância antigo acerta 7 de 14 casos de concordância; o verificador estrutural acerta os 14.

### P11-D-01 e P11-D-02 · revisão discursiva; revisão dramática com replanejamento

- **`reordenarParagrafo`:**
  - Num parágrafo embaralhado, a coesão medida sobe de 0,13 para mais de 0,43, respeitando as restrições de causa.
  - Falas e marcas de tempo não se movem.
  - O parágrafo que já está bom não muda.
- **`criarEditorDramatico`:**
  - Rejeita a cena sem objetivo, conflito, virada de valor ou função, ou a cena repetida, e pede novo plano.
  - Se o orçamento acabar sem conserto, devolve a cena com os motivos em aberto.

### P11-E-01 e P11-E-02 · confirmar só depois de validar

- **`revisarEConfirmar`:** durante a revisão, o núcleo ainda não tem os eventos. Eles só são confirmados com o texto revisado validado.
- **Orçamento esgotado com contradição:** descarta a transação (zero eventos) e replaneja.

### P09-G-01 e P09-G-02 · diversidade multinível

- **`repeticaoPorNivel`:** dá assinatura e hash por nível, sem penalizar a repetição intencional marcada. Mede os quatro níveis numa obra real.
- **A/B contra a v4.7:** a v4.7 saiu do histórico do Pages, e as duas foram avaliadas pelo mesmo avaliador (`pontuarCapitulo` atual), em 8 capítulos × 6 sementes × 2 universos. Diversidade: **79,67 (v4.7) → 80,98 (atual)**, sem reverter a correção de identidade.

### Comum

- **Texto:** idêntico (hashes 7e9a7f316c27, 6e65cb8ef11e; piloto cdfc5529).
- **Suíte:** 646 passaram, mais 1 falha esperada.

## Incremento 145 · 2026-12-24 · v5.45.0 · P18-J completo (J-03 benchmark de agência, J-04 fidelidade da pós-edição), P16-H-01 (benchmark literário) e P10-D-02 (voz × interlocutor e emoção)

### P18-J-03 · benchmark de agência

- **`benchmarkDeAgencia(obra)`:** mede ações sem motivo, incoerência, acordos sem desfecho, objetivos esquecidos (seis capítulos sem tentativa) e motivo citado contra o estado, em número e por 100 ações. Traz exemplos.
- **Medido em 12 capítulos:**

| universo | ações | sem motivo | incoerência | acordos abertos | esquecidos | contra o estado |
|---|---:|---:|---:|---:|---:|---:|
| Jujutsu (r1) | 55 | 0 | 0 | 1 | 1 (Kiyoshi: controlar o herdeiro) | 0 |
| Ilhas de Sal (r2) | 51 | 0 | 0 | 1 | 3 (Tomé: dominar a Calmaria…) | 0 |

- **Avaliação humana h1:** "pendente", porque não há respostas registradas. O benchmark não inventa uma nota.
- **Defeitos plantados:** cada um é acusado numa obra de mentira.

### P18-J-04 · verificação de fidelidade da pós-edição por IA

- **`verificarFidelidade(anotacoes, revisao)`:** aceita a revisão frase a frase ou em texto corrido; no texto corrido, `alinharRevisao` faz o alinhamento por semelhança.
- **O que acusa:**
  - acontecimento sumido;
  - personagem que entrou;
  - agente trocado ou removido;
  - alguém que passa a saber sem estar entre os que sabem;
  - morto agindo;
  - lugar novo.
- **Teste:** cinco defeitos plantados, todos achados com a frase; a revisão fiel não tem divergências.

### Bloco fechado

P18-J (do JSON ao livro), com os 4 testes obrigatórios. Também fecharam P16-H (benchmark literário) e P10-D (voz por personagem). **Grafo:** 393/417 tarefas, 191/206 requisitos (92,7%).

### P16-H-01 · benchmark literário com prosa humana de referência

- **`faixasHumanas` e `compararComHumanos`:** têm 12 medidas, as 9 de texto e 3 de diálogo.
- **`tools/benchmark-literario.mjs`:** grava `docs/desenvolvimento/BENCHMARK_LITERARIO.json`, uma entrada por versão (5.44.0 e 5.45.0, com texto idêntico).
- **Resultado:** **9 de 12** medidas dentro da faixa humana. Ficam fora:
  - repetição de trigramas acima (2,33 contra 0,41–1,09);
  - proporção de falas abaixo (0,30 contra 0,37–0,69);
  - narração colada na fala acima (0,69 contra 0–0,58).

### P10-D-02 · voz se adapta a interlocutor e emoção

- **`criarAjustadorDeVoz()`:** com superior, sobe o registro e trata por "senhor"; com amigo, solta; com inimigo, corta; com raiva, encurta e firma; com medo, hesita.
- **Bordões:** nenhum se repete dentro de 5 falas, e nunca há duas falas seguidas com bordão (salvo alegria).
- **Limite:** continua fora da geração, à espera de A/B.

### Comum

- **Texto:** idêntico (hashes 7e9a7f316c27, 6e65cb8ef11e; piloto cdfc5529).
- **Suíte:** 638 passaram, mais 1 falha esperada.

## Incremento 144 · 2026-12-24 · v5.44.0 · P18-J-02 (exportação anotada) e P18-J-01 (premissa e fichas em JSON → livro em outro gênero)

**Grafo:** 386/417 tarefas, 187/206 requisitos (90,8%).

### P18-J-02 · exportação anotada para pós-edição com IA

- **`gerarObra({ anotar: true })`:** cada capítulo ganha `anotacoes`, alinhadas frase a frase. Cada anotação traz:
  - acontecimento: os eventos do núcleo, com tipo e agente;
  - intenção: o ato de fala, a intenção do evento ou a intenção corrente do agente;
  - cadeia de motivos: a da ação do agente no capítulo ou, para o protagonista, a da intenção corrente, por `AG.cadeiaDaIntencao`, que é pura;
  - função do narrador;
  - quem sabe: o agente e as testemunhas.
- **`exportarAnotado`:** monta o pacote `motor-narrativo/anotado@1`, com os campos documentados e a regra de edição, e também uma versão em JSONL.
- **Texto:** idêntico com e sem anotação.
- **Cobertura em 3 capítulos:**
  - mais de 70% das frases com acontecimento e com quem sabe;
  - mais de 90% com função;
  - mais de 70% das frases com personagem têm cadeia até uma raiz conhecida.
- **Teste:** `tests/agencia/json-ao-livro.test.js › exportação anotada para pós-edição com IA`.

### P18-J-01 · premissa e fichas em JSON geram obra completa em outro gênero

- **Composição só com JSON:** as fichas de Ilhas de Sal, mais o gênero mistério, a premissa vingança e o sistema sem poderes, geram 12 capítulos com mais de 500 palavras cada, sem código novo.
- **`relatorioDeViradas(obra)`:** lê as viradas do que a obra registra e, para cada uma, dá a condição, o motivo e a intenção do protagonista. Na obra de teste (semente j3):

| virada | cap. | motivo |
|---|---:|---|
| incidente | 4 | luta no plano; funções investigação, deslocamento, combate |
| não retorno | 6 | função deslocamento |
| ponto médio | 7 | investigação no plano |
| reversão | 8 | a sorte vira de 0,23 para −0,38 |
| reconhecimento | 8 | o que a investigação mostrou |
| crise | 12 | dilema de Anselmo |

- **Achado honesto:** o clímax (confronto depois da crise) não acontece. Com outras sementes, faltam crise e clímax. É mais um sinal de que a dramaturgia (P18-K) precisa ser ligada à geração, com A/B.
- **Ajuste em `detectarViradas`:** reconhecimento e crise agora exigem um capítulo depois da virada anterior. Os 8 testes de dramaturgia continuam passando.
- **Teste:** `tests/agencia/json-ao-livro.test.js › premissa e fichas em JSON geram obra completa em outro gênero`.

### Comum

- **Texto:** idêntico (hashes 7e9a7f316c27, 6e65cb8ef11e; piloto cdfc5529).
- **Suíte:** 634 passaram, mais 1 falha esperada.

## Incremento 143 · 2026-12-24 · v5.43.0 · P11-F-01 (calibração com prosa humana) e P10-D-01 (perfil linguístico por personagem)

### Bloco fechado

P11-F (calibração revista), com BUG-034 e o teste novo. **Grafo:** 384/417 tarefas, 187/206 requisitos (90,8%).

### P11-F-01 · calibração com textos reais, não só estragos

- **Conjunto de validação humano:** `docs/desenvolvimento/validacao/prosa-humana.json` tem 40 trechos de cerca de 1.000 palavras (4 por romance) dos dez romances de Machado de Assis, em domínio público. O corpus é o "machado" do NLTK, montado por `tools/construir-prosa-humana.mjs`. O arquivo está em windows-1252, e só lido assim o travessão das falas aparece.
- **`engine/src/calibracao-humana.js`:** traz `auc`, `medirDialogoTexto` (medidas de diálogo sem metadados) e `calibrarComProsaHumana`.
- **`tools/calibrar-humano.mjs`:** calibra numa metade (20 trechos e 12 capítulos) e valida na outra.
- **Resultado da naturalidade:**
  - AUC humano × motor fora da amostra: **0,59 → 0,68**.
  - Ganham peso a variedade de vocabulário (mattr) e o peso das palavras mais usadas (topo10).
  - Perdem peso tamanho médio, nomes repetidos e eco, que não separam humano de motor (AUC ≤ 0,5).
- **Resultado do diálogo:**
  - "Perguntas respondidas", o que a dimensão de diálogo pontua, não separa humano de motor (AUC 0,49). O peso dessa dimensão cai de 2,28 para 1,14.
  - Separam bem a proporção de falas (Machado 53%, motor 33%) e a narração colada na fala (motor 69%, Machado 30%).
- **Limite:** os pesos revistos só valem quando passados (`avaliarQualidade(t, { pesos })`). A geração não muda até haver A/B.
- **Teste:** `tests/integracao/calibracao.test.js`. Reproduz as AUCs gravadas e exige ganho > 0,05 fora da amostra.

### P10-D-01 · perfil linguístico por personagem

- **`engine/src/perfil-linguistico.js`:** mede formalidade, variedade, tamanho da palavra e extensão só no trecho falado.
  - `vozesDistintas` aponta os pares parecidos.
  - `ajustarFalaAVoz` ajusta a fala à voz da ficha.
- **Achado:** no texto gerado hoje (Jujutsu, 6 capítulos), 4 dos 6 pares do elenco principal têm vozes parecidas.
- **Com o ajuste:** nenhum par fica parecido. O formal (Toji) é mais formal que o debochado (Gojo), e o seco (Megumi) fala menos que o severo (Yaga).
- **Limite:** o ajuste não está ligado à geração, porque mudaria o texto e precisa de A/B.
- **Correção:** o `\b` do JavaScript não funciona com letras acentuadas ("tá", "né"). Troquei por limites Unicode.
- **Teste:** `tests/integracao/voz.test.js`.

### Comum

- **Texto:** idêntico (hashes 7e9a7f316c27, 6e65cb8ef11e; piloto cdfc5529).
- **Suíte:** 632 passaram, mais 1 falha esperada.

## Incremento 142 · 2026-12-24 · v5.42.0 · P09-C (árvore e sentidos), P09-D (Kneser-Ney e PCFG) e P09-F (perfis de estilo)

### Blocos fechados

P09-C, P09-D e P09-F, com as subtarefas desta rodada. **Grafo:** 381/417 tarefas, 186/206 requisitos (90,3%).

### P09-C-01 · concordância e regência estruturais

- **`engine/src/arvore.js`:** `realizarOracao` monta a frase pela árvore.
- **Corpus de 13 casos difíceis:**
  - coordenação mista ("Shoko e Gojo ficaram cansados");
  - coletivo ("A turma chegou");
  - "a gente" com o gênero real ("A gente ficou cansada");
  - sujeito posposto ("Chegaram as cartas antigas");
  - plurais em -ão e -el;
  - crase no plural ("obedeceu às ordens do mestre");
  - "num barco";
  - feminino irregular ("espanhola", "boa") e adjetivo invariável ("maior").
- **Propriedade estrutural:** mudar só o gênero e o número do núcleo muda determinante, adjetivos, predicativo e verbo juntos. O mesmo objeto recebe a preposição de cada verbo (do, ao, no, sem preposição).

### P09-C-02 · desambiguação de sentidos com identificadores

- **`engine/src/sentidos.js`:** cobre banco, manga, pena e vela, com ids estáveis, pistas, sentido padrão e um sentido por discurso.

### P09-D-01 · n-gramas com Kneser-Ney modificado

- **`engine/src/ngramas-kn.js`:** ordem configurável, com três descontos por ordem.
- **Corpus de validação gerado com sementes separadas** (treino de 12 capítulos, validação de 6):

| modelo | perplexidade |
|---|---:|
| atual (KN, trigrama, D = 0,75) | 12,90 |
| KN modificado, ordem 3 | 12,93 |
| KN modificado, ordem 4 (padrão) | 11,39 |
| KN modificado, ordem 5 | 11,11 |

- **Contagens humanas (UD + Machado, só trigramas):** o KN modificado de ordem 3 dá 771,1 e o atual dá 775,5.
- **Leitura honesta:** na mesma ordem, os dois empatam; o ganho vem da ordem 4 com descontos estimados. O corpus de validação é texto gerado, porque não há prosa humana inteira no repositório, só contagens.

### P09-D-02 · gramática ponderada (PCFG)

- **`engine/src/pcfg.js`:** as regras só chegam a lugares, e uma regra com palavra solta é recusada.
- **Escolha:** pela mais provável ou por sorteio proporcional (em 2.000 sorteios, a ordem direta saiu de 4 a 9 vezes mais que a inversa, para uma razão esperada de 6). O frame sem derivação devolve null.
- **`estimarPCFG`:** estima as probabilidades de um banco de árvores, com suavização de Laplace.

### P09-F-01 e P09-F-02 · perfis de estilo; preferência, não cota

- **`engine/src/perfis-estilo.js`:** quatro perfis com parâmetros. Em 400 frases, aventura e contemplativo diferem como pedido: frase 1,6 vez ou mais longa no contemplativo, diálogo 2 vezes ou mais na aventura, descrição 2 vezes ou mais no contemplativo.
- **`preencherPorPreferencia`:** nunca usa candidato sem função para cumprir proporção, e registra a preferência não atendida.

### Comum

- **Limite:** nada disso entra na geração ainda. O texto continua com o modelo e as regras atuais até haver A/B.
- **Texto:** idêntico (hashes 7e9a7f316c27, 6e65cb8ef11e; piloto cdfc5529).
- **Suíte:** 630 passaram, mais 1 falha esperada.

## Incremento 141 · 2026-12-24 · v5.41.0 · P18-K completo (K-03, K-07, K-08), P14-C-01 (parâmetros congeláveis) e P16-G-01 (10 viagens)

### P18-K-03 · viradas por condição e clímax pela escolha do protagonista

- **`detectarViradas(capitulos)`:** reconhece cada virada pela sua condição no estado, em ordem de dependência: incidente, não retorno, ponto médio, reversão, reconhecimento, crise e clímax.
  - Deslocar o estado três capítulos desloca as viradas.
  - Sem o compromisso, nenhuma virada posterior acontece.
- **`resolverClimax`:** recusa o clímax que não sai de uma escolha do protagonista, recurso sem preparação anterior e coincidência a favor dele.

### P18-K-07 · investimento do leitor e surpresa justa

- **`investimentoDoLeitor`:** mede desejo com porquê, vulnerabilidade e competência mostrada.
- **`surpresaJusta`:** exige pistas antes e nenhuma que desminta.
- **`previsibilidade`:** é a taxa de acerto de quem aposta no desfecho mais frequente. Na escalada sorteada de 10 tentativas, a média em 100 arcos ficou abaixo de 0,6.

### P18-K-08 · subtramas entrelaçadas que convergem

- **`entrelacarSubtramas`:** classifica cada subtrama como paralelo, contraste ou ponte declarada e aponta a solta. A convergência pede que ela termine no clímax ou entregue algo que o clímax usa.

### Bloco fechado

P18-K (dramaturgia: do motivo ao drama), com os 8 testes obrigatórios em `tests/agencia/dramaturgia.test.js`. Também fecharam P14-C (versionamento e congelamento de parâmetros) e P16-G (testes multiversais). **Grafo:** 372/417 tarefas, 181/206 requisitos (87,9%).

### P14-C-01 · parâmetros versionados e congeláveis

- **`criarRegistroDeParametros`:** cada versão é identificada pela impressão do conteúdo, sem a data. A versão congelada é imutável e conferida.
- **Teste:**
  - com a correção "calma estranha → calma esquisita" congelada, a obra de 2 capítulos sai byte a byte igual;
  - a reprodução vale mesmo depois de o aprendizado ganhar outra correção que muda o texto;
  - vale também depois de exportar e reimportar o registro.

### P16-G-01 · viagens com preservação de estado (seção 111)

- **`viajarEmSequencia(viajante, destinos)`:** cada recurso é readaptado do original contra o mundo natal, então nenhuma travessia degrada a seguinte.
- **Teste com 10 saltos alternando Ilhas de Sal e Jujutsu:**
  - identidade, ferimentos, promessas, objetivos e conhecimentos intactos;
  - nenhum item some, e o isqueiro vira pederneira nas ilhas e volta a ser isqueiro no Jujutsu;
  - as técnicas voltam a funcionar em casa;
  - os ausentes não duplicam.
- **`exportarViajante`:** passou a exportar também as promessas abertas.

### Comum

- **Limite:** como antes, a dramaturgia ainda não está ligada à geração.
- **Texto:** idêntico (hashes 7e9a7f316c27, 6e65cb8ef11e; piloto cdfc5529).
- **Suíte:** 624 passaram, mais 1 falha esperada.

## Incremento 140 · 2026-12-24 · v5.40.0 · P18-K-02, P18-K-04, P18-K-05 e P18-K-06 (dramaturgia) e P09-E-01 (Centering)

### Bloco fechado

P09-E (correferência pelo Centering). **Grafo:** 364/417 tarefas, 178/206 requisitos (86,4%).

### P18-K-02 · escalada por tentativa e desfecho

- **`planejarEscalada({ tentativas, semente })`:** as fases vão da apresentação ao clímax, e cada uma pesa os desfechos (`PESOS_DESFECHO`). Obstáculo e aposta nunca diminuem até a crise e chegam ao máximo nela.
- **Medido em 300 arcos:** a parte de sim e sim-mas cai de mais de 60% na apresentação para menos de 20% na crise. Na crise nunca há "sim", e no clímax não há meio-termo.

### P18-K-04 · cena e sequela

- **`criarCenaESequela()`:** exige cena (objetivo, conflito, desfecho) e sequela (reação, dilema, decisão) alternadas. A decisão vira o objetivo da cena seguinte, e trocar de objetivo exige o motivo.

### P18-K-05 · arco interno para qualquer universo

- **`arcoInterno(ficha)`:** monta quer, crença falsa, verdade e precisa. A crença e a verdade vêm do traço (14 traços na tabela) ou, sem traço conhecido, da regra geral pela meta.
- **Cobertura:** todos os personagens com meta ou traço de todos os pacotes ganham arco. Exemplo de Ilhas de Sal: Tomé, debochado, acredita que "se eu não levar nada a sério, nada me fere".
- **`criseDoArco`:** monta o dilema que testa a crença.

### P18-K-06 · oposição com agência

- **`criarOposicao`:** cada opositor tem um plano que anda fora de cena.
- **Reação ao protagonista:**
  - se ele tira um recurso de que um passo precisa, o opositor replaneja (põe um contra-ataque antes), perde um capítulo e fica mais hostil;
  - se ele dá algo sem querer, o opositor aproveita e pula o passo.

### P09-E-01 · Centering: pronome, nome ou sujeito oculto

- **`engine/src/centering.js`:** calcula Cb e Cp e as quatro transições. `escolherReferencia` decide entre oculto, pronome e nome; com rival do mesmo gênero no centro anterior, escolhe o nome.
- **`avaliarReferencias`:** penaliza pronome ambíguo e epíteto repetido numa janela de 5 frases.
- **Teste:** `tests/linguistica/correferencia.test.js`.

### Comum

- **Testes:** `tests/agencia/dramaturgia.test.js` (escalada por tentativa e desfecho; cena e sequela; arco interno para qualquer universo; oposição com agência) e `tests/linguistica/correferencia.test.js`.
- **Limite:** nada disso está ligado à geração ainda. O `refinarReferencia` atual continua decidindo a correferência no texto. Ligar muda o texto e pede A/B.
- **Texto:** idêntico (hashes 7e9a7f316c27, 6e65cb8ef11e; piloto cdfc5529).
- **Suíte:** 619 passaram, mais 1 falha esperada.

## Incremento 139 · 2026-12-24 · v5.39.0 · P14-B-01 (aprendizado por escopo), P13-E-01 (cânone com dependências), P16-E-01 (escala semântica até 100.000) e P18-K-01 (conflito a partir dos objetivos)

### Blocos fechados

Nesta rodada também fecharam P13-E (cânone e divergências), P14-B (preferências e feedback) e P16-E (testes de escala progressivos). Eles só esperavam pelas subtarefas acima, e os testes obrigatórios passam. **Grafo:** 358/417 tarefas, 177/206 requisitos (85,9%).

### P14-B-01 · aprendizado separado por obra, estilo, personagem e usuário

- **`criarAprendizadoEscopado()`:** guarda uma configuração por escopo. O efetivo é a mescla em cascata global ← estilo ← obra ← personagem ← usuário, e as correções do mais específico vêm primeiro.
- **Promoção ao global:** `promoverAoGlobal` aceita só obra e estilo, com a regra de evidência de `promover` (≥ 2 avaliações). Usuário e personagem são recusados.
- **Teste:** `tests/integracao/aprendizado.test.js › aprendizado separado por obra, estilo, personagem e usuário`. O "suspirou fundo" que Ana rejeita não aparece para Bia nem no global.

### P13-E-01 · eventos canônicos com dependências

- **`engine/src/canone.js`:** `validarCanone` recusa dependência inexistente, dependência de evento posterior e ciclo. `alterarCanone(eventos, id, mudanca, { fidelidade })` recalcula os dependentes de forma transitiva.
  - **Adiar:** empurra os dependentes, mantendo a distância.
  - **Remover:** com fidelidade ≥ 0,5, os dependentes ficam com "precisa de nova causa". Com fidelidade menor, caem junto. O obrigatório nunca cai.
- **Teste:** `tests/integracao/canone.test.js › eventos canônicos com dependências`.

### P16-E-01 · escala 10 → 100.000 capítulos em modo semântico

- **`simularEmModoSemantico`:** agentes e núcleo andam sem texto. `tools/escala-semantica.mjs` grava `docs/desenvolvimento/ESCALA_SEMANTICA.json`. Medido neste ambiente:

| capítulos | tempo total | ms/cap no trecho | heap | estado |
|---:|---:|---:|---:|---:|
| 10 | 27 ms | 2,73 | 7,9 MB | 11,5 KB |
| 100 | 72 ms | 0,49 | 8,0 MB | 24,9 KB |
| 1.000 | 236 ms | 0,18 | 15,3 MB | 26,6 KB |
| 10.000 | 1,26 s | 0,11 | 21,3 MB | 26,9 KB |
| 100.000 | 8,2 s | 0,077 | 50 MB | 27,1 KB |

- **Leitura:** o tempo é linear e o estado exportado se estabiliza em cerca de 27 KB. O heap cresce devagar, puxado pelo núcleo.
- **Limite:** isto mede só o estado. A geração com texto continua medida nos testes de memória por capítulo.
- **Teste:** `tests/escala/progressivo.test.js › escala 10 → 100.000 capítulos em modo semântico`. Roda ao vivo até 10.000 e confere a tabela registrada.

### P18-K-01 · conflito nasce de objetivos incompatíveis, com apostas ditas antes

- **`detectarConflitos(objetivos, { mundo, recursos })`:** encontra três naturezas de conflito, cada uma com motivo.
  - **Entre agentes:** valores opostos para a mesma chave, recurso exclusivo ou oposição declarada.
  - **Interno:** o mesmo dono quer valores opostos, ou os custos somados passam dos recursos dele.
  - **Contra o mundo:** uma pré-condição que o mundo nega.
- **`criarApostas()`:** recusa a tentativa sem aposta dita num instante anterior, e a aposta válida é a mais recente.
- **Teste:** `tests/agencia/dramaturgia.test.js › conflito nasce de objetivos incompatíveis, com apostas ditas antes`.
- **Limite:** o módulo ainda não está ligado à geração. Ligá-lo muda o texto e pede A/B (P18-K-02 em diante).

### Comum

- **Texto:** idêntico (hashes 7e9a7f316c27, 6e65cb8ef11e; piloto cdfc5529).
- **Invariante 12 (seção 127):** era `it.fails` ("ainda não há eventos canônicos com dependências") e passou a passar na rodada completa. Virou um teste de propriedade de verdade: em 40 cadeias aleatórias, adiar a raiz nunca deixa um dependente antes da causa, e remover com fidelidade 0 derruba ao menos um dependente.
- **Suíte:** 613 passaram na rodada completa. A única falha foi a invariante 12, que passou quando devia falhar. Depois da conversão, o arquivo foi rodado de novo à parte (18 passaram). Total: 614 passaram, mais 1 falha esperada (antes eram 2).

## Incremento 138 · 2026-12-24 · v5.38.0 · P13-D fechado; P10-C-02 (silêncio com significado) e P09-B-03 (moldes só como fallback)

### Bloco fechado

P13-D (multiverso completo): as subtarefas e o BUG-022 estavam concluídos, com os testes passando.

### P10-C-02 · silêncio e comunicação não verbal com significado

- **`subtexto.silenciar(...)`:** registra o silêncio como ato da conversa. O significado sai da situação:
  - **recusa muda:** pergunta aberta sobre algo que o falante quer esconder. A pergunta continua aberta, e o ouvinte empático passa a suspeitar.
  - **ressentimento:** calar com mágoa ou raiva. A relação esfria.
  - **cumplicidade:** os dois sabem e cada um sabe que o outro sabe (teoria da mente). A relação se aproxima.
  - **consentimento tácito:** nos outros casos. A pergunta aberta conta como respondida.
- **Gesto e percepção:** o gesto carrega o significado. Quem tem empatia ≥ 0,5 entende; quem não tem fica com "não entendeu por quê".
- **Teste:** `tests/integracao/subtexto.test.js › silêncio e comunicação não verbal com significado`.

### P09-B-03 · moldes só como fallback controlado

- **Medida nova na obra:** `linguagem.gramatica`. Por capítulo, conta as frases de ação, quantas saíram da gramática composicional e a proporção. Também conta quantas frases de molde decidiram um fato, isto é, criaram um acontecimento por conta própria (`evOrigem: 'propria'`) em vez de realizar um do plano ou da cena.
- **Linha de base (v5.38):**
  - Jujutsu r1, 6 capítulos: 67,8% das ações pela gramática.
  - Ilhas de Sal r2: 57,8%.
  - Nenhum molde decidiu um fato.
- **Teste:** `tests/linguistica/gramatica.test.js › moldes só como fallback controlado`. Usa essa linha de base como piso, de modo que a proporção só pode crescer, e exige zero moldes com fato.
- **Achado:** o experimento `semLinguagem` não baixa a proporção (ela sobe para 0,75), porque ele desliga as frases compostas, não a gramática das ações. A asserção que eu tinha escrito supondo o contrário foi retirada.

### Comum

- **Texto:** idêntico (hashes 7e9a7f316c27, 6e65cb8ef11e; piloto cdfc5529). A medida só observa.
- **Suíte:** 609 passaram, mais 2 falhas esperadas.

## Incremento 137 · 2026-12-24 · v5.37.0 · P14-A e P15-E fechados; P13-D-02 (conversão entre universos) e P10-C-01 (subtexto pela teoria da mente)

### Blocos fechados

P14-A e P15-E tinham as subtarefas concluídas e os testes obrigatórios passando na suíte da v5.36.

### P13-D-02 · compatibilidade e conversão entre universos

- **Antes:** as técnicas já tinham conversão e bloqueio por regra (adaptador do destino, mesmo sistema, energias com algo em comum). Os itens só tinham um teste fixo de eletrônicos.
- **O que foi feito em `multiverso.adaptarItem(nome, origem, destino)`:** todo item passa por uma regra, nesta ordem:
  - conversão declarada pelo destino (`conversoes: [{ de, para, motivo }]`);
  - bloqueio declarado (`{ de, bloqueia: true, motivo }`);
  - regra de tecnologia (o item depende de eletricidade, motor ou pólvora, e o destino não tem);
  - sem regra contra, funciona.
- **Saída:** o resultado traz o estado, a regra e o motivo. `adaptarViajante` passa a usar isso, e o relatório da travessia mostra item a item.
- **Texto:** o comportamento antigo dos eletrônicos foi preservado, então o texto das travessias atuais não muda.
- **Teste:** `tests/integracao/multiverso.test.js › compatibilidade e conversão entre universos`. Verifica:
  - o celular bloqueado pela tecnologia;
  - o isqueiro convertido em pederneira pela regra do destino;
  - o amuleto bloqueado;
  - as técnicas convertida, bloqueada ou enfraquecida;
  - na travessia, o item convertido entra nas decisões com o nome novo, e o bloqueado não.

### P10-C-01 · literal × intenção × emoção demonstrada

- **`engine/src/subtexto.js` (novo):** `subtextoDaFala({ tom, falante, ouvinte, fato, interesse, emocao, autocontrole })` separa o literal, a intenção, a emoção verdadeira e a demonstrada.
  - **Estratégia, decidida pela teoria da mente:**
    - **evasiva:** quer esconder e acredita que o outro não sabe;
    - **ironia:** os dois sabem, e cada um sabe que o outro sabe;
    - **admissão a contragosto:** queria esconder, mas o outro já sabe;
    - **direta:** nos outros casos.
  - **Emoção demonstrada:** o autocontrole decide se a emoção é escondida (mostra calma) ou vaza.
- **Teste:** `tests/integracao/subtexto.test.js › literal × intenção × emoção demonstrada`. A mesma frase sobre o barco é ironia para quem sabe e informação para quem não sabe.

### Comum

- **Texto:** idêntico (hashes 7e9a7f316c27, 6e65cb8ef11e; piloto cdfc5529).
- **Limitação:** o diálogo da obra ainda usa o subtexto antigo (esconder emoção, sem ironia). Ligar o novo muda o texto e pede A/B.
- **Suíte:** 607 passaram, mais 2 falhas esperadas.

## Incremento 136 · 2026-12-24 · v5.36.0 · KB-E, P12-C e P13-C fechados; P14-A-01, P15-E-01, P13-D-01

### Blocos fechados

KB-E, P12-C e P13-C tinham as subtarefas concluídas e os testes obrigatórios passando na suíte da v5.35.

### P14-A-01 · bandits e atualização bayesiana de estratégias

- **`aprendizado.criarBanditDeEstrategias({ estrategias, rnd, exploracaoMax, prior })`:**
  - **Posteriores:** cada estratégia tem uma Beta(a, b), e a escolha é por amostra de Thompson.
  - **Exploração limitada:** se a escolha não é a de maior média e a fração de explorações já chegou ao limite, fica a de maior média, e esse caso é contado.
  - **Atualização:** `atualizar(estrategia, sucesso)` soma em a ou em b.
- **Teste:** `tests/integracao/aprendizado.test.js › bandits e atualização bayesiana de estratégias`. Com taxas reais de 0,2, 0,5 e 0,8 em 2000 rodadas:
  - a melhor estratégia fica com mais de 80% das últimas 500 escolhas;
  - a média posterior dela fica perto de 0,8;
  - a exploração fica dentro do limite (0,2, e também 0,1 e 0,05);
  - com a mesma semente, o resultado é o mesmo;
  - o prior desloca o começo;
  - quando a realidade muda, a evidência nova muda a escolha.

### P15-E-01 · avaliação de candidatos em workers determinística

- **`tools/paralelo.mjs` (novo):** `avaliarEmParalelo(candidatos, { workers })` divide os candidatos em blocos contíguos por índice. Cada bloco é avaliado num worker_thread com a nota de qualidade do motor (`avaliarQualidade`, pura). As notas são juntadas na ordem dos índices, não na ordem de chegada.
- **Desempate:** maior nota, e no empate o menor índice.
- **Teste:** `tests/escala/paralelismo.test.js › avaliação de candidatos em workers determinística`. Com 63 frases reais de uma obra, incluindo duplicatas para forçar empates, 1, 2, 3 e 4 workers dão as mesmas notas e o mesmo escolhido.

### P13-D-01 · inventário e objetivos importados influenciam as decisões

- **`multiverso.opcoesComBagagem(opcoes, viajanteAdaptado)`:**
  - **Item que funciona no destino:** tira a falta de recursos da opção que o usa e sobe a chance.
  - **Item que não funciona** (o celular nas Ilhas de Sal): não muda nada.
  - **Objetivo trazido:** pesa na opção que serve a ele.
  - **Motivos:** cada mudança deixa o motivo em `bagagem`, e o agente decide com os critérios de sempre (`compararOpcoes`).
- **Teste:** `tests/integracao/multiverso.test.js › inventário e objetivos importados influenciam cenas`. Com um viajante exportado de uma obra real, sem bagagem ele espera a maré na praia. Com a lanterna a óleo trazida do Jujutsu, entra na gruta: o item decidiu.

### Comum

- **Texto:** idêntico (hashes 7e9a7f316c27, 6e65cb8ef11e; piloto cdfc5529).
- **Limitação:** a obra com viajante ainda usa o inventário só nos gestos e na posse (v4.59), não nas decisões. Ligar `opcoesComBagagem` às decisões da obra muda o texto e pede A/B.
- **Suíte:** 605 passaram, mais 2 falhas esperadas.

## Incremento 135 · 2026-12-24 · v5.35.0 · P08-D, P10-B, P11-C e P12-D fechados; P12-C-01, P13-C-02, KB-E-01

### Blocos fechados

P08-D, P10-B, P11-C e P12-D tinham todas as subtarefas concluídas, com os testes obrigatórios passando na suíte da v5.34.

### P12-C-01 · conceito novo integrado à ontologia e à memória

- **`engine/src/conceitos-novos.js` (novo):**
  - **Esquema declarativo de técnica:** dono, tipo, custo, efeito, sistema, limites (usos por capítulo, alcance, estados exigidos) e regras "quando → então".
  - **`validarConceito`:** recusa campo desconhecido e valores fora da faixa, com motivo.
  - **`integrarConceito`:** põe a técnica no pacote, que continua passando por `validarPacote`; cria a entidade no núcleo (classe conceito, com marcas de tipo, dono e limites); grava na memória do dono o episódio de ter aprendido.
  - **`podeUsar`:** aplica os limites e as regras a cada uso.
- **Teste:** `tests/integracao/conceitos.test.js › conceito novo integrado à ontologia e à memória`. Inclui uma obra gerada com o pacote que tem a técnica nova.

### P13-C-02 · texto livre interpretado dentro da cobertura

- **`composicao-dados.interpretarPremissaLivre(texto)`:** lê frases curtas e reconhece só o que o motor cobre: meta do protagonista, meta do vilão, tema (dos 6 que o motor conhece), gênero, sistema e estilo das camadas embutidas. Uma frase pode trazer mais de uma coisa.
- **O que não foi entendido:** é listado frase a frase. Exemplos: o dragão de cristal, "o final deve ser agridoce", um tema desconhecido, "primeira pessoa" (a composição só tem narrador limitado ou onisciente). Nada é completado por palpite; sem a meta do protagonista, não há premissa e o que falta é dito.
- **Teste:** `tests/integracao/premissas.test.js › texto livre interpretado dentro da cobertura`.

### KB-E-01 · pipeline das bases

- **`tools/pipeline-bases.mjs` (novo):** para as 5 bases de `lexico/`, faz cada etapa e grava o manifesto `docs/desenvolvimento/BASES_VERSOES.json`, sem data:
  - **importar:** lê o arquivo;
  - **validar:** confere o cabeçalho com nome e versão e as linhas de dados;
  - **deduplicar:** mede as linhas idênticas e as chaves repetidas;
  - **indexar:** conta as entradas e as chaves distintas;
  - **versionar:** calcula o sha256.
- **Reconstrução:** a ferramenta reconstrói as valências numa pasta temporária e confere que o hash bate com o do repositório.
- **Teste:** `tests/integracao/bases.test.js › pipeline importar → validar → deduplicar → indexar → versionar`. Duas rodadas dão o mesmo hash de manifesto.

### Comum

- **Texto:** idêntico (hashes 7e9a7f316c27, 6e65cb8ef11e; piloto cdfc5529).
- **Suíte:** 602 passaram, mais 2 falhas esperadas.

## Incremento 134 · 2026-12-24 · v5.34.0 · P09-B-02 (subordinação, coordenação, elipse e voz passiva) e P08-D-02 (narrador não confiável)

### P09-B-02

- **Antes:** `sintaxe.js` já tinha a subordinação (cada conjunção com o modo que pede) e a coordenação com elipse do sujeito. Faltavam a voz passiva e a elipse do verbo.
- **O que foi feito em `sintaxe.js`:**
  - **`passiva({ paciente, lema, tempo, agente })`:** o paciente vira sujeito; "ser" vai no tempo pedido e concorda com ele; o particípio concorda em gênero e número; o agente entra com "por" contraído ("a porta foi aberta pelo mestre", "os selos eram quebrados por Toji").
  - **`coordenarComElipse(o1, o2)`:** com o mesmo verbo e tempo e sujeitos diferentes, a segunda oração perde o verbo ("Gojo pegou a espada, e Shoko, o arco"). Com verbos diferentes, fica a coordenação comum.
- **Teste:** `tests/linguistica/gramatica.test.js › subordinação, coordenação, elipse e voz passiva`, com cada construção em asserção própria:
  - temporal; concessiva no passado (subjuntivo imperfeito); condicional no futuro (subjuntivo futuro); final com o mesmo sujeito (infinitivo); causal anteposta;
  - aditiva, adversativa e ternária com elipse do sujeito;
  - elipse do verbo;
  - quatro passivas.

### P08-D-02

- **O que foi feito em `focalizacao.js`:** `criarFocalizacao({ confiavel, distancia })` ganha `afirmar(proposicao, { verdadeira, modelo })`.
  - **Narrador confiável:** não afirma o falso; a afirmação é recusada com motivo.
  - **Narrador não confiável:** afirma, mas o falso entra no modelo do leitor (`criarModeloDoLeitor`) como **crença do narrador**, nunca como fato.
  - **A distância decide a marca no texto:** colado (≤ 0,3), nenhuma marca, e o leitor precisa inferir; no meio, "ou assim lhe parecia"; longe (≥ 0,7), ironia explícita.
- **Teste:** `tests/integracao/focalizacao.test.js › narrador não confiável com distância controlada`.

### Comum

- **Texto:** idêntico (hashes 7e9a7f316c27, 6e65cb8ef11e; piloto cdfc5529).
- **Limitação:** a obra ainda não usa a voz passiva, a elipse do verbo nem o narrador não confiável (o narrador da obra é confiável). Ligar qualquer um muda o texto e pede A/B.
- **Suíte:** 599 passaram, mais 2 falhas esperadas.

## Incremento 133 · 2026-12-23 · v5.33.0 · dez blocos fechados e P12-D-01, P11-C-02, P13-C-01, P10-B-02

### Blocos fechados

KB-B, KB-C, KB-D, P08-E, P12-B, P13-B, P15-B, P15-D, P16-C e P16-D tinham todas as subtarefas concluídas. Os testes obrigatórios de cada um são os das subtarefas, e todos passaram na suíte da v5.32. Foram fechados com essas evidências. Isso liberou 12 requisitos: 161/206.

### P12-D-01 · softmax estável com temperatura e invalidez zerada

- **Código:** já existia. O teste novo, `tests/integracao/exploracao.test.js › softmax estável com temperatura e invalidez zerada`, confere:
  - NaN e ±infinito com probabilidade 0, e negativos válidos;
  - estabilidade com utilidades enormes (só a diferença importa);
  - temperatura alta → quase uniforme, baixa → só a melhor, inválida ou ≤ 0 → 1;
  - tudo inválido → nada a escolher;
  - o sorteio nunca escolhe o inválido e segue as probabilidades;
  - temperatura menor aproveita mais.
- **Correção:** a linha do softmax em `AUDITORIA_MATEMATICA.md` dizia que T ≤ 0 escolhe o máximo. Na verdade usa T = 1. A linha foi corrigida.

### P11-C-02 · fronteira de Pareto entre candidatos válidos

- **`pontuacao.js`:**
  - **`fronteiraDePareto(candidatos, dimensões)`:** só os válidos (o mínimo de violações duras, a ordem lexicográfica vem antes) entram. Descarta os dominados (pelo menos tão bons em tudo e melhores em algo) e diz quem domina quem.
  - **`escolherNaFronteira`:** escolhe pela soma pesada, só entre os da fronteira.
- **Teste:** `tests/integracao/multiobjetivo.test.js › fronteira de Pareto entre candidatos válidos`, com propriedade em 300 listas sorteadas: nenhum escolhido é dominado, quaisquer que sejam os pesos.

### P13-C-01 · importação de premissa em JSON validada

- **`composicao.importarPremissa(texto)`:** nunca lança. JSON inválido, campo desconhecido (cada um apontado), obrigatório ausente, tipo errado e id malformado voltam como erros.
- **Uso:** a premissa importada compõe com qualquer universo (`comporObra({ universo, premissa })`), e a obra é gerada a partir dela.
- **Teste:** `tests/integracao/premissas.test.js › importação de premissa em JSON validada`.

### P10-B-02 · pares adjacentes e reparação conversacional

- **`engine/src/reparo.js` (novo):**
  - **`avaliarPar(primeira, segunda)`:** usa os pares adjacentes do diálogo e o tipo do conteúdo da pergunta (pergunta de lugar recebe lugar).
  - **`reparar`:** havendo mal-entendido, devolve o turno de reparo.
    - Pergunta vaga ou referência ambígua: quem ouviu pede esclarecimento.
    - Resposta que não serve ou par quebrado: quem perguntou repara ("Não foi isso que eu perguntei", "Você não respondeu").
    - O reparo abre uma pergunta no estado da conversa.
- **Teste:** `tests/integracao/atos-fala.test.js › pares adjacentes e reparação conversacional`.

### Comum

- **Texto:** idêntico (hashes 7e9a7f316c27, 6e65cb8ef11e; piloto cdfc5529).
- **Limitação:** o reparo e a fronteira de Pareto ainda não são chamados pela geração. Ligar os dois muda o texto e pede A/B.
- **Suíte:** 597 passaram, mais 2 falhas esperadas.

## Incremento 132 · 2026-12-23 · v5.32.0 · KB-C-01 (relações conceituais na recuperação e na desambiguação) e KB-D-01 (bibliotecas com pré-condições)

### KB-C-01

- **Antes:** as relações de `lexico/relacoes.txt` já alimentavam o vetor de sentido, a ligação de eventos e a expansão de consulta da recuperação híbrida. Faltavam a desambiguação e uma medida de cobertura.
- **O que foi feito:**
  - **`engine/src/kb-conceitos.js` (novo):**
    - **`vizinhanca(lema)`:** os conceitos ligados ao lema.
    - **`desambiguar(palavra, contexto)`:** escolhe, entre os sentidos mais gerais da palavra (os hiperônimos da base, que misturam sentidos), o que mais se liga ao contexto, e diz por quê. Exemplos: "vela" com luz/pavio → lâmpada; "espada" com baralho/naipe → baralho, e com luta/lâmina → gládio; "cabo" com corda/navio → corda, e com faca/punho → alça.
    - **`coberturaConceitual(textos)`:** dos substantivos, verbos e adjetivos que a geração usou, quantos têm relações, por classe, e os mais frequentes sem relação.
  - **`recuperacao-hibrida.expandir(texto, { desambiguar })`:** a palavra polissêmica da consulta só se expande pelo sentido apoiado pelas outras palavras. O padrão continua sem desambiguação.
- **Medida:** numa obra de 2 capítulos (r1), 545 conceitos usados, 90,5% com relações (substantivos 87,6%, verbos 95,5%, adjetivos 90,1%).
- **Limitação:** a desambiguação usa só uma volta de vizinhança, então "vela" com barco/vento/mar não chega a "pano".
- **Teste:** `tests/integracao/bases.test.js › relações conceituais integradas à recuperação e à desambiguação`.

### KB-D-01

- **Antes:** os catálogos de conflitos e dilemas eram esquemas de texto com espaços ("contar a verdade {a:grupo} ou proteger {laco}"), sem pré-condição nem efeito.
- **O que foi feito em `engine/src/catalogos/bibliotecas.js` (novo):**
  - **Três bibliotecas:** 7 situações, 5 conflitos e 4 dilemas.
  - **Cada entrada tem:** parâmetros com tipo, pré-condições como dados (vivo, ferido, papel, objetivo, segredo, relação com comparação, diferente), efeitos ou opções com efeitos, e uma das 8 funções narrativas.
  - **`validarEntrada`:** recusa entrada com frase pronta, função desconhecida ou parâmetro não declarado.
  - **`aplicaveis(bib, estado)`:** liga os parâmetros às entidades e devolve só as instâncias cujas pré-condições valem.
  - **`instanciar`:** diz qual pré-condição falhou.
- **Teste:** `tests/integracao/bases.test.js › bibliotecas de situações, conflitos e dilemas com pré-condições`.

### Comum

- **Texto:** idêntico (hashes 7e9a7f316c27, 6e65cb8ef11e; piloto cdfc5529).
- **Limitação:** as bibliotecas ainda não são consultadas pela geração. Usá-las para escolher situações mudaria o texto e pede A/B.
- **Suíte:** 593 passaram, mais 2 falhas esperadas.

## Incremento 131 · 2026-12-23 · v5.31.0 · P09-B-01 (realização pela gramática) e KB-B-01 (valência das bases)

### P09-B-01 · intenção → frame → sintaxe → morfologia

- **Antes:** os 70 operadores da linguagem de ações (`acoes.js`) eram realizados preenchendo um modelo de texto ("{agente} caminhou até {destino}."). Saíam sempre no pretérito perfeito e na 3ª pessoa do singular, e a preposição não se contraía com o artigo do nome ("procurou a espada por a vila").
- **O que foi feito em `engine/src/gramatica.js` (novo):**
  - **`frameDoModelo`:** lê o modelo uma vez como frame. Reconhece o verbo pelo lema (via morfologia), o pronominal ("se aproximou"), a perífrase ("passar a suspeitar"), o advérbio anteposto, o adjunto anteposto ("Em {local}, …"), o sujeito composto ("{agente} e {paciente} …"), o sujeito fixo ("As horas passaram para {agente}") e os constituintes: papel com preposição, objeto direto, completiva "que …", adjuntos fixos e pontuação.
  - **`realizarPelaGramatica(id, papeis, { tempo })`:** gera a frase pela gramática.
    - **Sintaxe:** sujeito simples ou composto, sintagma verbal e sintagmas preposicionais com a preposição contraída ("pela vila", "do barco").
    - **Morfologia:** conjugação no tempo e na pessoa pedidos, com concordância do verbo no plural para sujeito composto.
    - **Saída:** devolve o texto, o frame e a árvore.
- **Resultado:** os 70 operadores saem pela gramática. 66 saem iguais ao modelo; 4 diferem só pela contração da preposição, que a gramática faz e o modelo não fazia. Qualquer operador sai em outro tempo e no plural ("Gojo e Geto passavam a suspeitar do conselho").
- **Teste:** `tests/linguistica/gramatica.test.js › realização intenção → frame → sintaxe → morfologia`.

### KB-B-01 · valência e frames verbais a partir das bases existentes

- **O que foi feito:**
  - **`tools/construir-valencias.mjs` (novo):** lê `lexico/combinacoes.txt`, com as contagens de dependências do UD e de Machado de Assis. Para os 600 verbos mais usados, mede o objeto direto, o objeto indireto, o predicativo (com a cópula) e cada preposição. Em/por com complemento de lugar ou tempo contam como adjunto, não como regência. Daí sai o frame verbal: intransitivo, transitivo direto, transitivo indireto, bitransitivo ou de ligação. O resultado vai para `engine/src/dados/valencias.js`, só com contagens, registrado no inventário de bases com origem e licença.
  - **`engine/src/valencia.js`:** `valenciaDe(lema)` junta a regência escrita à mão (`sintaxe.VALENCIA`, que manda) com a medida, que traz a proporção observada.
- **Teste:** `tests/integracao/bases.test.js › valência e frames verbais a partir das bases existentes`. Verifica:
  - gostar/precisar de, pensar/acreditar em, olhar para, sair de, chegar a;
  - ser/estar/ficar de ligação;
  - dar/pedir/entregar bitransitivos;
  - dormir intransitivo.

### Comum

- **Texto:** idêntico (hashes 7e9a7f316c27, 6e65cb8ef11e; piloto cdfc5529).
- **Limitações:**
  - A obra ainda realiza os operadores pelo modelo de texto. Trocar pela gramática corrige as 4 contrações, mas muda o texto e pede A/B.
  - A medida da valência erra em alguns verbos, como "encontrar", marcado como transitivo indireto por causa de "encontrar-se em". Por isso a regência escrita à mão manda quando existe.
- **Suíte:** 591 passaram, mais 2 falhas esperadas.

## Incremento 130 · 2026-12-23 · v5.30.0 · P12-B-01 (15 operadores criativos) e P13-B-01 (composição declarativa)

### P12-B-01 · os 15 operadores criativos da seção 105

- **Antes:** a criatividade tinha composição (`compor`) e analogia sobre situações. Uma situação é uma estrutura (agente, ação, alvo, lugar, obstáculo, consequência), não uma frase.
- **O que foi feito em `engine/src/operadores-criativos.js` (novo):** 15 operadores, todos sobre essa estrutura:
  - composição e transformação (outra ação);
  - analogia (outro ocupante com o mesmo papel);
  - inversão (os papéis se trocam e a ação vira a contrária, investigar ↔ esconder);
  - especialização (o obstáculo ganha um responsável) e generalização (sem alvo);
  - conflito (o alvo vira alguém do lado oposto);
  - escalada (obstáculo e consequência sobem um degrau) e complicação (segundo obstáculo);
  - recontextualização (outro lugar onde a ação cabe);
  - consequência (a situação seguinte nasce da consequência);
  - síntese, combinação de conceitos (a consequência de uma vira a causa do obstáculo de outra), adaptação (a ação que usa a técnica do agente) e transferência estrutural (par novo com a mesma relação de papéis).
- **Regras comuns:** toda situação gerada passa por `validarSituacao` (vivo, lugar, técnica) e tem novidade maior que zero. Ela registra o operador e a base. O rnd é o do chamador, então a mesma semente dá a mesma situação.
- **Teste:** `tests/integracao/operadores-criativos.test.js › 15 operadores criativos sobre estruturas semânticas`.

### P13-B-01 · pastas generos/, premissas/, sistemas/ e estilos/

- **O que foi feito:**
  - **Pastas novas na raiz**, cada uma com duas camadas em JSON:
    - `generos/`: mistério, aventura;
    - `premissas/`: vingança, proteção;
    - `sistemas/`: magia de sangue, sem poderes;
    - `estilos/`: intimista, crônica.
  - **Build:** `npm run pacotes` valida as camadas (`validarCamada`) e as embute em `engine/src/dados/camadas-composicao.js`.
  - **`engine/src/composicao.js`:** `comporUniverso({ pacote, genero, premissa, sistema, estilo })` devolve um pacote novo, validado por `validarPacote`, mais as opções da obra:
    - o gênero dá o `generoNarrativo` (as metas do diretor);
    - a premissa põe a meta do protagonista e a do antagonista na frente das deles;
    - o sistema troca só os eixos de regra que declara;
    - o estilo dá o narrador e a distância;
    - registra a origem de cada campo mudado, e o universo original não muda.
  - **Composição com os dados embutidos:** `comporObra({ universo, ... })`.
- **Teste:** `tests/integracao/pacotes.test.js › pastas generos/, premissas/, sistemas/ e estilos/`. Verifica:
  - as pastas e as camadas embutidas;
  - a composição Jujutsu + mistério + vingança + magia de sangue + intimista, que muda a obra;
  - as mesmas camadas nas Ilhas de Sal;
  - erros com motivo.

### Comum

- **Texto das obras sem composição:** idêntico (hashes 7e9a7f316c27, 6e65cb8ef11e; piloto cdfc5529).
- **Limitação:** os operadores criativos ainda não são chamados pela geração (a obra exporta as `ideias` compostas, como antes). Usá-los para escolher situações mudaria o texto e pede A/B.
- **Suíte:** 589 passaram, mais 2 falhas esperadas. Na primeira rodada, o teste do inventário de bases recusou o arquivo novo `camadas-composicao.js`, que ainda não tinha origem e licença declaradas; ele foi registrado em `inventario-bases.mjs`, e o teste passou de novo.

## Incremento 129 · 2026-12-23 · v5.29.0 · P08-D-01 (o narrador limitado não diz o que o focalizador não sabe) e P08-E-01 (o plano de revelação decide)

### P08-D-01 · primeira pessoa e terceira limitada

- **Antes:** a focalização limitada barrava a emoção nomeada, a sensação de corpo e o pensamento de quem não é o focalizador. Não havia primeira pessoa, nem regra para um fato que o focalizador não conhece.
- **O que foi feito em `focalizacao.js`:**
  - `criarFocalizacao({ narrador, sabe })` aceita três narradores: `onisciente`, `limitado` e `primeira`.
  - **Fato desconhecido:** com `sabe(focalizador, fato)`, uma frase que revela (`meta.revela`) um fato que o focalizador não sabe é barrada nos dois modos limitados, mesmo numa cena paralela.
  - **Primeira pessoa:** também barra a cena paralela, que ele não presenciou, a não ser a relatada (`meta.relatada`: contaram a ele).
  - **Registro:** as barreiras são contadas por motivo (`desconhecido`, `ausente`).
- **Teste:** `tests/integracao/focalizacao.test.js › primeira pessoa e terceira limitada restringem o que é dito`.

### P08-E-01 · o controle do que o leitor sabe decide revelações

- **Antes:** o mistério já recusava a revelação antes das pistas (v4.82), e os segredos do texto eram barrados por trecho (EPIST-REVELACAO-PRECOCE). Não havia plano de revelação para um segredo qualquer.
- **O que foi feito:**
  - **`narrativa.js`:**
    - **`planejarRevelacao(id, { aPartirDe, condicao, descricao })`:** cria o plano de revelação de um segredo.
    - **`podeRevelar(id, cap)`:** responde com o motivo. Mistério só depois das pistas suficientes; segredo planejado só a partir do capítulo e da condição; segredo oculto sem plano nunca; o que o leitor já sabe pode ser repetido.
    - **Contagem:** as recusas ficam em `leitor.revelacoesBarradas`.
  - **`obra.js`:** toda frase candidata com `meta.revela` passa por `podeRevelar`. Recusada, conta em `PLANO-REVELACAO`. A explicação das falsas pistas do mandante agora declara `revela: 'mandante'`.
- **Teste:** `tests/integracao/informacao-leitor.test.js › controle do que o leitor sabe decide revelações`. Verifica:
  - o mistério sem e com pistas;
  - o plano por capítulo e por condição;
  - o segredo sem plano;
  - o já revelado;
  - na obra de 30 capítulos (m1), as explicações saem no capítulo da revelação ou depois.

### Comum

- **Texto:** idêntico (hashes 7e9a7f316c27, 6e65cb8ef11e; piloto cdfc5529).
- **Limitação:** a obra ainda não liga `sabe` à focalização, porque o protagonista não tem uma lista explícita de fatos conhecidos que cubra as frases. A regra do fato desconhecido age só onde quem chama dá `sabe`. Ligar isso mudaria o texto e pede A/B.
- **Suíte:** 587 passaram, mais 2 falhas esperadas.

## Incremento 128 · 2026-12-23 · v5.28.0 · P11-C-01 (seleção lexicográfica) e P10-B-01 (26 atos de fala)

### P11-C-01 · restrições antes de preferências

- **Antes:** a pontuação de capítulo já punha um teto de 60 na nota quando havia uma contradição dura. Mas a comparação entre versões e candidatos era só pela nota total, e um capítulo com contradição e nota 60 vencia um capítulo limpo com nota 55. A revisão recusava a edição que aumentava as contradições, mas também recusava a que tirava uma contradição e baixava a nota.
- **O que foi feito em `pontuacao.js`:**
  - **`compararLexicografico(a, b)`:** menos violações duras vence sempre, e a nota só desempata. Violação inválida conta como infinita, e nota inválida como a pior.
  - **`escolherLexicografico(candidatos)`:** devolve a ordem e o motivo ("violou menos restrições duras (1 contra 2)", ou "sem violações duras; venceu pela nota (63 contra 41)").
  - **`aceitaRevisao(atual, tentativa)`:** aceita a tentativa que não seja pior por essa ordem.
- **`revisao.js`:**
  - `selecionar` aceita `avaliar` que devolve `{ duras, total }` e então escolhe pela ordem lexicográfica. Com número, o comportamento é o antigo.
  - `revisarCapitulo({ lexicografica })` aceita tirar uma contradição dura mesmo que a nota caia.
- **A/B (`revisaoLexicografica`, 8 capítulos, 24 sementes × 2 universos, mesmo avaliador):** texto idêntico nas 48 obras. Nas obras medidas, nenhuma edição tirava uma contradição baixando a nota. Por isso virou o padrão: é a regra certa e não piora nada. `experimento: { revisaoLexicografica: false }` volta ao antigo.
- **Teste:** `tests/integracao/multiobjetivo.test.js › seleção lexicográfica: restrições antes de preferências`.

### P10-B-01 · os 26 atos de fala

- **Antes:** o diálogo tinha 22 atos, e só 8 tinham consequência (relação, emoção, informação). Faltavam ensinar, explicar e revelar, da seção 92. Agradecer existia só no vocabulário antigo.
- **O que foi feito:**
  - **`engine/src/atos-fala.js` (novo):** os 26 atos (os 25 da seção 92 mais agradecer). Cada um tem intenção, conteúdo, destinatário, interpretações possíveis e efeitos declarados: compromisso, obrigação, medo, crença (verdadeira, falsa, segredo, substituída), pergunta aberta ou fechada, relação e tema.
  - **`aplicarAto(estado, ato, { falante, ouvinte, conteudo, cap })`:** aplica os efeitos a um estado de conversa explícito e devolve um novo, sem tocar no recebido. Ato desconhecido ou sem falante é recusado com motivo.
  - **No diálogo do motor:** `consequencias(ato)` passa a devolver também os efeitos declarados e a intenção.
- **Teste:** `tests/integracao/atos-fala.test.js › 26 atos de fala com conteúdo, intenção e efeitos`. Verifica que:
  - todo ato muda o estado;
  - a promessa cria compromisso e o agradecimento o cumpre;
  - a ameaça cria medo;
  - a ordem cria obrigação e a recusa a desfaz;
  - a mentira cria crença falsa e a correção a substitui;
  - a pergunta abre e a resposta fecha;
  - revelar marca segredo, e desviar e encerrar mudam o assunto.

### Comum

- **Texto:** idêntico (hashes 7e9a7f316c27, 6e65cb8ef11e; piloto cdfc5529).
- **Limitação:** os efeitos dos atos ainda não alimentam o estado da obra além do que já alimentavam (relação, emoção, informação). O compromisso e o medo criados pela fala vivem no estado de conversa de `aplicarAto`. Ligá-los aos agentes muda o texto e pede A/B próprio.
- **Suíte:** 585 passaram, mais 2 falhas esperadas.

## Incremento 127 · 2026-12-23 · v5.27.0 · P15-D-01 (orçamentos adaptativos por subsistema)

- **Antes:** havia só um orçamento de tempo global (`msPorCapitulo`). Quando estourava, o capítulo pulava a revisão. Os outros subsistemas caros (agentes fora de cena e cascata de consequências) não tinham orçamento.
- **O que foi feito:**
  - **`engine/src/orcamentos.js` (novo):** `criarOrcamentos({ agentes, cascata, revisao }, { relogio })`. Cada subsistema tem um orçamento em ms por capítulo e três níveis:
    - **agentes:** todos os relevantes com detalhe → só 2 → todos resumidos;
    - **cascata:** limite do capítulo → metade → 1 consequência;
    - **revisão:** todas as rodadas → uma a menos → pulada.
  - **Como reage a um estouro:** o subsistema **não é interrompido**, e o capítulo termina inteiro e consistente. No capítulo seguinte ele desce um nível. Depois de 3 capítulos dentro do orçamento, sobe um nível.
  - **Registro:** cada mudança guarda o capítulo, o subsistema, o gasto, o orçamento, os níveis antes e depois, o efeito e o motivo. Um estouro no nível mais baixo também é registrado ("continua degradado, sem parar").
  - **Estado e entrada:** o estado entra no checkpoint. `validarOrcamentos` recusa subsistema desconhecido e valor fora de 0 a 600000 ms.
  - **`obra.js`:** `opcoes.orcamentos` liga os orçamentos, e `opcoes.relogioOrcamento` permite injetar o relógio. Sem orçamento, nada muda. A exportação é `observabilidade.orcamentos`.
  - **`causal.js`:** `aplicar(cap, { limite })` aceita um limite menor por capítulo.
- **Texto:** idêntico sem orçamento e com orçamento folgado (hashes 7e9a7f316c27, 6e65cb8ef11e; piloto cdfc5529). **Memória:** 2,762 MB por estrutura.
- **Limitação:** o orçamento mede tempo de relógio. Com um orçamento apertado de verdade, o texto passa a depender da velocidade da máquina, o que é inerente a um orçamento de tempo. Para reproduzir uma obra, use o relógio injetado, sem orçamento, ou com orçamento folgado.
- **Teste:** `tests/escala/combinatoria.test.js › orçamentos adaptativos por subsistema com comportamento seguro`. Verifica:
  - orçamento folgado dá o mesmo texto de sem orçamento;
  - estouro constante desce os três subsistemas um nível por capítulo até o mais baixo, registra tudo, e a obra sai inteira;
  - o salvo é válido, e a retomada de um checkpoint sai idêntica;
  - caro nos 3 primeiros capítulos e barato depois: degrada e volta, um nível por vez;
  - orçamento inválido é recusado com motivo.
- **Suíte:** 583 passaram, mais 2 falhas esperadas.

## Incremento 126 · 2026-12-23 · v5.26.0 · P16-C-01 (testes de arco, clímax e pagamento) e P15-B-01 (auditoria matemática)

### P16-C-01 · os casos da seção 130 automatizados

- **Teste novo:** `tests/narratologia/dramaturgia.test.js › testes de arco, clímax e pagamento`. É uma bateria de três obras com extensões, elencos e sementes diferentes: Jujutsu com 16 capítulos (r1), Ilhas de Sal com 12 (r2) e Jujutsu com 24 (r3).
- **O que confere em cada obra:**
  - apresentação: arcos abertos no começo e exposição no capítulo 1;
  - as fases de incidente, desenvolvimento, escalada, clímax e consequência;
  - crise: pergunta que escalou ou se perdeu;
  - resolução: arcos fechados por desfecho e perguntas resolvidas;
  - descanso, com o controle de ritmo descomprimindo depois do pico;
  - reorientação;
  - mistério com pistas narradas;
  - preparação e pagamento: mais de 40% das preparações pagas dentro da obra;
  - arcos paralelos e arcos adormecidos;
  - alternância de intensidade: viradas da tensão e faixa larga;
  - saturação: a tensão alta nunca se sustenta 4 capítulos seguidos.
- **No conjunto:** cada obra tem ao menos uma retomada de arco. As curvas não são mecânicas: os intervalos entre fases variam, cada obra tem os clímax nos seus capítulos, e duas obras do mesmo universo não repetem a curva de tensão.
- **Segundo teste:** `coerência temática nas obras da bateria`. Confere o tema principal vindo do perfil, os secundários distintos e as cenas do tema.
- **Código:** só teste.

### P15-B-01 · auditoria das fórmulas da seção 121

- **Documento novo:** `docs/desenvolvimento/AUDITORIA_MATEMATICA.md`. É uma tabela com uma ou mais fórmulas para cada uma das 19 categorias (probabilidade, pesos, normalização, seleção, ranking, similaridade, relevância, memória, esquecimento, decaimento, emoção, ritmo, tensão, pressão, utilidade, recompensa, penalidade, aprendizado, calibração). Cada linha traz a fórmula, as hipóteses e o comportamento nos extremos.
- **Teste:** `tests/propriedades/matematica.test.js › auditoria de todas as fórmulas listadas na seção 121`. Ele lê a tabela e confere que as 19 categorias estão lá e que cada função existe e é exportada pelo arquivo indicado. Depois roda cada uma com 0, −1, 1, 2, NaN, ±Infinity, ±10³⁰⁰, 10⁻³⁰⁰, undefined, null e texto, e confere que o resultado é finito e está na faixa.
- **Defeitos encontrados e corrigidos:**
  - `amostraBeta` com parâmetro NaN entrava em **laço infinito**;
  - propagavam NaN ou infinito: `chanceDeSucesso`, `pesoObjetivo`, `pesosDoAgente`, `intensidadeBase`, `surpresaDe`, `alvoTensao` (tensão de fase negativa), `criarEmocional` (`sentir` e `ler`), `avaliarOCC` (desejabilidade infinita) e `avaliarOpcao` (prazo NaN).
  - **A correção:** o valor inválido vira o neutro da fórmula e o que sai da faixa vai ao limite. Dentro da faixa, o resultado é o mesmo de antes.
- **Texto:** idêntico (hashes por universo 7e9a7f316c27 e 6e65cb8ef11e; piloto cdfc5529). **Tempo:** igual ao da v5.25 (2,6 a 2,9 s por obra de medição).
- **Suíte:** 582 passaram, mais 2 falhas esperadas.

## Incremento 125 · 2026-12-23 · v5.25.0 · P16-D-01 (corrupção e recuperação de salvos e frio)

- **Antes:** já existiam as peças: `validarSalvo` (estrutura e hash por capítulo), `lerCheckpoint` e `verificarCheckpoint` (formato, versão, hash) e a impressão digital do frio. O frio já recusava arquivo truncado ("o arquivo tem X bytes, o checkpoint espera Y") e conteúdo trocado. Faltava uma porta única para ler um salvo guardado como texto: um arquivo cortado ao baixar fazia `JSON.parse` lançar.
- **O que foi feito:**
  - **`lerSalvo(texto)`** (`memoria.js`, exportado): lê e confere o salvo antes de devolvê-lo e nunca lança. Cada problema volta com um motivo:
    - `vazio`;
    - `truncado` ("salvo truncado ou não é JSON");
    - `formato`;
    - `versao` (salvo de um motor mais novo);
    - `hash` (capítulo alterado ou hash malformado);
    - `estrutura`;
    - `checkpoint` (checkpoint corrompido).
  - **Checkpoint de outra versão do motor:** não é corrupção, então vira um **aviso**. A retomada refaz os capítulos e confere cada um pelo hash.
  - **Frio:** sem mudança de código. O teste novo cobre o arquivo truncado e o conteúdo trocado (mesmo tamanho, impressão digital diferente).
- **Texto:** idêntico (piloto cdfc5529). A mudança só toca a leitura do salvo.
- **Teste:** `tests/persistencia/corrupcao.test.js › corrupção e recuperação de salvos e frio`. Verifica:
  - salvo cortado em três pontos e salvo vazio recusados com motivo; checkpoint cortado também;
  - capítulo alterado, hash malformado e checkpoint mexido recusados; a retomada do checkpoint mexido também é recusada;
  - salvo de versão mais nova recusado;
  - checkpoint de outra versão do motor retoma idêntico, refazendo os capítulos;
  - depois de todas as recusas, o salvo íntegro retoma idêntico à geração direta;
  - frio em arquivo truncado e com conteúdo trocado recusado;
  - frio em memória recupera o instante salvo.
- **Suíte:** 580 passaram, mais 2 falhas esperadas. Na primeira rodada, `frio-processos` falhou porque uma mensagem nova de arquivo truncado no frio repetia uma checagem que já existia; a mudança foi desfeita e os dois arquivos de teste passaram de novo.

## Incremento 124 · 2026-12-23 · v5.24.0 · P18-I-03 (evolução de atributos unificada no registro)

- **Antes:** cada tipo de mudança deixava rastro num lugar diferente. Os traços que mudavam iam para `evolucao` com uma causa em texto. Hábitos, especializações e traumas só apareciam nos aprendizados. Nenhuma dessas mudanças dizia qual acontecimento a tinha causado.
- **O que foi feito em `agentes.js`:**
  - **Registro único:** toda mudança de atributo passa por `registrarAtributo`. A entrada guarda quem, família (do registro de atributos da P18-I-01: traços, hábitos, competências, medos, necessidades), chave, valor antes e depois, causa e **o acontecimento que a causou**.
  - **Acontecimento:** a ação do agente vira um acontecimento (`{tipo: 'acao', id: 'B@2:atender_feridos', descricao}`), e tudo o que muda por causa dela aponta para ele: o orgulho de ter conseguido, a culpa de agir contra o próprio valor, o hábito, a especialização, o trauma e a superação do trauma, a adaptabilidade de quem desistiu. A prática do protagonista aponta o evento do núcleo (`{tipo: 'evento', id}`).
  - **`evolucao`** de cada agente guarda o id do acontecimento.
  - **`mudarAtributo(id, família, chave, d, {causa, cap, acontecimento})`:** mudança pedida de fora (arco, trama, universo). Sem acontecimento, é recusada e contada. Traço ou necessidade desconhecidos também são recusados, com o motivo.
  - **Exportação:** `agentes.atributos` traz o total, a contagem por família, quantas ficaram sem acontecimento (0), as recusadas e as últimas 30 mudanças.
- **Texto:** idêntico ao da v5.23 (hashes por universo 7e9a7f316c27 e 6e65cb8ef11e; piloto cdfc5529). **Memória:** 2,762 MB por estrutura; 8,31 KB por capítulo.
- **Limitação:** a queda e a subida das necessidades a cada capítulo (fome, cansaço) é a passagem do tempo, e não um acontecimento. Por isso fica fora do registro. As relações já tinham o próprio histórico com causa (v4.87).
- **Teste:** `tests/agencia/perfil.test.js › evolução de atributos unificada no registro`. Verifica:
  - na geração, toda mudança tem acontecimento e causa, e as famílias são as do registro;
  - a evolução de traços no agente aponta o mesmo acontecimento;
  - de fora, a mudança sem acontecimento é recusada; com acontecimento (empatia 0,9 → 0,7, "viu o irmão morrer") é registrada;
  - traço desconhecido é recusado com motivo.
- **Suíte:** 578 passaram, mais 2 falhas esperadas.

## Incremento 123 · 2026-12-23 · v5.23.0 · P18-I-02 (ficha de agente em JSON com esquema e arquétipos)

- **Antes:** um agente nascia de `personagens.json` (nome, papel, voz, metas) e de `perfis.json` (valores, desejos, ferida). Os 18 traços eram deduzidos do papel e do perfil, sem jeito de dizê-los direto. Criaturas, narrador e coletivos tinham cada um seu formato.
- **O que foi feito:**
  - **`engine/src/ficha.js`:** uma ficha única em JSON para os quatro tipos (`personagem`, `criatura`, `narrador`, `coletivo`).
    - **Esquema:** `validarFicha(f)` devolve `[{campo, motivo}]`. Recusa campo desconhecido para o tipo, traço fora do registro de atributos, número fora da faixa, papel ou voz que não existem, arquétipo de outro tipo, coletivo sem membros ou com líder de fora, e narrador que tente retirar as restrições de coerência.
    - **Arquétipos:** 14 padrões (comum, herói, mentor, rival, vilão, curandeiro, trapaceiro, guardião, predador, presa, narrador clássico, narrador de suspense, ordem hierárquica, assembleia). O arquétipo dá os padrões; o que a ficha diz manda.
    - **`fichaParaAgente(f)`:** a ficha mínima (`{nome}`) gera um agente completo: os 18 traços, papel, voz, 12 competências, valores e desejos. O mapa `origem` diz de onde veio cada campo (ficha, arquétipo ou neutro). Ficha inválida lança erro com os motivos.
    - **`elencoDasFichas(fichas)`:** transforma uma lista de fichas no que a obra usa (`P`, `perfis`, traços, competências, o narrador e os coletivos). As fichas inválidas vão para `erros`, sem derrubar as outras.
  - **`agentes.js`:** os traços numéricos da ficha (`P[id].tracosNumericos`) sobrepõem os deduzidos. Sem ficha, nada muda.
  - **`index.js`:** exporta `TIPOS_DE_FICHA`, `PAPEIS_FICHA`, `VOZES_FICHA`, `ARQUETIPOS`, `validarFicha`, `fichaParaAgente` e `elencoDasFichas`.
- **Texto:** idêntico ao da v5.22 (hashes por universo 7e9a7f316c27 e 6e65cb8ef11e; piloto cdfc5529). Os universos ainda não usam fichas; é uma porta de entrada nova. **Memória:** 2,762 MB por estrutura; 8,31 KB por capítulo.
- **Teste:** `tests/agencia/perfil.test.js › ficha de agente em JSON com esquema e arquétipos`. Verifica:
  - ficha mínima gera agente completo, com a origem de cada campo;
  - vilão com risco 0,9 da ficha e ambição 0,85 do arquétipo;
  - campo errado recusado com motivo (traço inexistente, faixa, voz, campo de outro tipo, arquétipo de outro tipo, papel);
  - criatura, narrador (sem poder retirar a coerência) e coletivo;
  - um elenco de fichas vira agentes que decidem pelos traços da ficha.
- **Suíte:** 577 passaram, mais 2 falhas esperadas.

## Incremento 122 · 2026-12-23 · v5.22.0 · P18-H-02 (motivos coletivos e conflito membro × grupo)

- **Antes:** os coletivos da v5.21 decidiam pela regra, mas não tinham motivos próprios além do objetivo. Quem votava contra uma decisão aceita simplesmente não aparecia mais.
- **O que foi feito em `coletivos.js`:**
  - **Motivos do grupo:** cada grupo tem missão (o objetivo do universo, ou `faccao.missao`), interesse (a categoria de ação que o move) e ideologia (os valores que preza). A ideologia vem de `IDEOLOGIA_DO_TIPO` por tipo (clã: lealdade, tradição e obediência; escola: disciplina e cuidado…) ou de `faccao.ideologia`.
  - **`membroContraGrupo`:** o membro age contra o grupo só se o motivo dele for mais forte que o que o prende.
    - **Motivo do membro:** o quanto ele acha a decisão pior que deixar como está, pela própria avaliação, mais o choque entre os valores dele e a ideologia do grupo.
    - **O que prende:** uma base de 0,25, a lealdade e o afeto ao líder, o dever e a coerção (o medo do líder).
    - **Registro:** as parcelas e a frase do motivo.
  - **Nas decisões:** cada membro que votou contra uma decisão aceita passa pela regra.
    - Quem cumpre fica registrado ("cumpriu: o que o prende ao grupo pesou mais").
    - Quem age contra forma uma facção dentro do grupo (`formar_faccao`), com a decisão como causa.
    - A decisão guarda a dissidência, e a exportação `coletivos.conflitos` mostra os últimos casos.
  - **`agentes.js`:** `perfilDe(id)` dá os valores e desejos do perfil (para medir o choque ideológico).
- **Texto:** idêntico ao da v5.21 (hashes por universo 7e9a7f316c27 e 6e65cb8ef11e; piloto cdfc5529). No Jujutsu, ninguém votou contra uma decisão aceita nas obras medidas, então não houve dissidência. **Desempenho:** como na v5.21.
- **Teste:** `tests/agencia/coletivos.test.js › motivos coletivos e conflito membro × grupo`. Verifica:
  - missão, interesse e ideologia do grupo;
  - numa guilda que decide proteger os membros, Davi (contra, mas leal e afeiçoado à líder) cumpre;
  - Caio (contra, sem lealdade, e despreza a lealdade que o grupo preza) age contra e forma uma facção, num evento com a decisão como causa;
  - as parcelas de cada lado; a regra pura nos extremos;
  - os motivos dos grupos na obra.
- **Suíte:** 576 passaram, mais 2 falhas esperadas. **Site:** o teste completo rodou inteiro (com as páginas antigas fechadas), com as três retomadas IDÊNTICAS e só o erro ERR_TUNNEL esperado.

## Incremento 121 · 2026-12-23 · v5.21.0 · P18-H-01 (coletivos decidindo na geração)

- **Antes:** as organizações existiam no núcleo (v4.36), com regra, conselho, facções e decisão coletiva. Mas nenhuma obra as criava: as facções do universo (`faccoes.json`) só davam a origem de personagens gerados.
- **O que foi feito:**
  - **`coletivos.js`:**
    - **Regras:** `REGRA_DO_TIPO` dá a regra de cada tipo (família, clã, seita → líder; escola, conselho → conselho; guilda, aldeia → voto), e o universo pode dar a sua. `PROPOSTAS_COLETIVAS` liga categorias de ação a propostas.
    - **`criarColetivosNaObra(N, AG, facções)`:** funda no núcleo cada facção (líder, membros, conselho) e faz cada coletivo decidir a cada capítulo pela própria regra. A proposta vem do objetivo do grupo, ou do acontecimento que a pediu (com o evento como causa).
    - **Voto de cada membro:** vota sim quem acha a proposta melhor que deixar como está, pela própria avaliação (critérios e pesos do agente; a opção leva os valores que a categoria toca).
    - **Registro:** em cena quando membros estão presentes, fora de cena senão. Cada decisão é um evento `decisao_coletiva`, com votos, placar, notas de cada membro e causa.
  - **`obra.js`:** cria os coletivos das facções do universo e faz cada um decidir no fim de cada capítulo. A decisão aceita vira objetivo do líder ("preparar os mais novos (pelo colégio jujutsu)"), com o dever para com o grupo como fonte. A exportação `coletivos` traz os grupos, a contagem por regra, em cena e fora, e as decisões.
- **A/B da decisão aceita virando objetivo do líder (`coletivosNaTrama`, mesmo avaliador, mesmas sementes):**
  - **Primeira versão** (todos votavam sim): neutro (nota nova −0,032 ± 0,068).
  - **Votos contra "deixar como está"** (decisões mistas: o colégio aceita, o clã e a seita recusam):
    - 24 capítulos contra I24st3: nota nova +0,014 ± 0,063; multi +0,044 ± 0,037; **naturalidade +0,15 ± 0,09**;
    - 8 capítulos contra D8st3: nota nova +0,131 ± 0,110 (t 1,2); antiga +0,141 ± 0,088 (t 1,6); **naturalidade +0,29 ± 0,13 (t 2,2)**;
    - nenhuma dimensão pior de forma significativa nos dois conjuntos.
  - **Conclusão:** melhorou sem piorar, então virou o padrão. `{ coletivosNaTrama: false }` desliga.
- **Texto:** **muda**. Hashes por universo: jujutsu 7e9a7f316c27 (antes 1733873aa021), ilhas-de-sal 6e65cb8ef11e (antes cdad68682e45); piloto cdfc5529 (antes 14b9e2da). As novas bases de A/B são COLT (24 capítulos) e P8CO (8 capítulos). **Desempenho:**
  - memória por estrutura: 2,762 MB (2,579 só com as decisões, sem a trama mudar); antes 2,523. O maior é `ARC.arcos`, que muda com a história; não é acúmulo;
  - por capítulo: 8,31 KB (limite 8,5);
  - tempo dentro do ruído.
- **Testes de cenário fixados:** sete testes verificam mecanismos num enredo específico de uma semente (percepção errada de relação, evento transformador por traição, janela de preparação, paralelos entre arcos, compromisso e custo de abandono). Com a trama nova, esse enredo não acontece mais nessas sementes, então esses testes passaram a rodar com `{ coletivosNaTrama: false }`.
  - O teste do armazenamento acusou um defeito real: as decisões coletivas vinham depois do retrato do capítulo. Isso foi corrigido (decidem antes), sem fixar o teste.
  - O teste de ritmo compara o controle novo com o antigo. Com os coletivos, a vantagem do controle novo some (distância ao alvo 1,761 × 1,756). A comparação foi fixada sem os coletivos, e isso está anotado em LIMITACOES_CONHECIDAS.
- **Teste:** `tests/agencia/coletivos.test.js › coletivos decidindo na geração`. Verifica:
  - as três regras: o voto da maioria contra Caio (que não preza o cuidado), o líder valendo contra a vontade de Ana, e o conselho empatado desempatado pelo líder;
  - cada decisão como evento com causa, e a pressão de um acontecimento mudando a proposta, com o evento como causa;
  - na obra, os três grupos do Jujutsu com as suas regras, decidindo a cada capítulo, em cena ou fora;
  - a decisão aceita virando objetivo do líder, e com o desligamento nada disso.
- **Suíte:** 575 passaram, mais 2 falhas esperadas (na primeira rodada, 8 falharam: o próprio teste novo, carregado no meio da edição, e os 7 de cenário descritos acima). **Site:** o teste completo travou de novo no passo da saga por falta de memória; o teste do site passou a fechar as páginas que não usa mais antes do passo, e aí rodou inteiro, com as três retomadas IDÊNTICAS e só o erro ERR_TUNNEL esperado.

## Incremento 120 · 2026-12-23 · v5.20.0 · P18-G-03 (nenhuma ação forçada sem motivo)

- **Antes:** o que a trama pedia acontecia sem perguntar se quem fazia tinha motivo. A mentira ao protagonista (14 % dos capítulos a partir do terceiro) era feita por um candidato sorteado entre os antagonistas. O autor não tinha como pedir um acontecimento, e não havia contagem de ações forçadas.
- **O que foi feito:**
  - **`engine/src/intencao-autoral.js` (novo, estado só na instância):**
    - **`motivoSuficiente`:** basta uma fonte deliberada com força ≥ 0,4, um objetivo ativo que a ação serve, ou o papel na trama (antagonista, oponente, rival, vilão). A fonte que move por impulso não conta, e o motivo da recusa fica dito ("interesse fraca demais (0.15 < 0.4)", "medo move por impulso, não por decisão").
    - **`criarIntencaoAutoral({ avaliar, preparar, executar, maxAdiamentos })`:** fila de pedidos. A cada capítulo, executa os motivados. Prepara os que não têm motivo e sabem como ganhá-lo: uma cena dá o motivo, e o pedido acontece depois dela. Adia os demais e desiste no prazo. Nunca força.
    - **Ações forçadas:** a contagem é a execução sem motivo suficiente, conferida de novo depois de executar.
    - **`tentar`:** para o que a trama pede na hora.
  - **`agentes.js`:** `motivar(id, fonte, gatilho, cap)` é a cena preparada que acende a fonte, com o gatilho.
  - **`obra.js`:**
    - **Pedidos do autor:** `opcoes.pedidos` (`{ cap, quem, oque, categoria, texto, preparacao: { texto, fonte, gatilho, por } }`), com `opcoes.maxAdiamentos`.
    - **Avaliação:** o motivo é avaliado pelo agente (a fonte que move a categoria, os objetivos ativos e o papel).
    - **Narração:** a preparação e a execução são narradas fora de cena, com o motivo na frase.
    - **A mentira da trama passa pelo mesmo crivo:** só mente quem tem motivo; senão, outro candidato com motivo, ou fica para depois. O motivo fica registrado.
    - **Exportação:** `narrador.intencaoAutoral` traz pedidos, executadas, preparadas, adiadas, desistidas, forçadas, o registro e os pendentes.
- **Texto:** idêntico. Hashes por universo iguais, piloto 14b9e2da, e as obras com mentira (sementes m1, m3) também iguais: os mentirosos sorteados já tinham motivo, sempre um objetivo ("quer controlar o herdeiro") ou interesse. **Desempenho:** memória 2,523 MB por estrutura; 8,21 KB por capítulo; tempo dentro do ruído.
- **Teste:** `tests/agencia/narrador-agente.test.js › nenhuma ação forçada sem motivo`. Verifica:
  - o motivo suficiente e as recusas com motivo;
  - na obra, três pedidos do autor:
    - Kiyoshi ameaça no capítulo pedido;
    - Megumi entregar o mapa: sem motivo, é preparado ("soltariam a irmã de Megumi em troca de um favor") e só depois acontece, com o motivo que a preparação deu, e a preparação vem antes no texto;
    - Megumi atacar o mestre: nunca motivado, é adiado duas vezes, abandonado e não aparece no texto;
  - forçadas = 0; a mentira da trama com o motivo registrado; o benchmark com zero forçadas.
- **Suíte:** 574 passaram, mais 2 falhas esperadas. **Site:** como na v5.19, o teste completo passou por todos os passos até a saga e travou nela, depois de o sistema matar um processo por falta de memória. O passo da saga sozinho passou em 26 s, e a segunda parte, rodada à parte, deu as três retomadas IDÊNTICAS.

## Incremento 119 · 2026-12-23 · v5.19.0 · P18-G-02 (as 8 funções do narrador escolhidas por deliberação)

- **Antes:** a função de cada frase saía do tipo da frase. Quando o autor dava a uma função um peso menor que 1 (`opcoes.funcoes`), cada frase dela era sorteada (`rnd() > peso²` → corta). Nada explicava por que um capítulo tinha a distribuição que tinha.
- **O que foi feito:**
  - **`diretor.js`:**
    - `FUNCAO_SERVE` diz a que objetivos do diretor cada uma das 8 funções serve (representar → tensão e clareza; interiorizar → empatia e tema; estruturar → ritmo; focalizar → curiosidade…).
    - `leitorDoCapitulo` estima o estado do leitor pelo capítulo que acabou: confusão (personagens novos), tensão parada (capítulos sem obstáculo, pressão nem aposta), repetição (função dominante acima de 50 %) e empatia baixa (pouca interiorização).
    - `deliberarFuncoes(diretor, …)` explica a distribuição: cada função leva a parte do capítulo e o objetivo a que mais serviu com os pesos daquele momento. Também decide, pelo deliberador, a ordem das 8 funções para o próximo capítulo, com o objetivo que decidiu, o sacrificado e as urgências.
  - **`obra.js`:**
    - **Diretor por obra:** no fim de cada capítulo, a distribuição explicada e o pedido do diretor vão para `narrador.diretor.porCapitulo`, com a contagem de decisões.
    - **O peso do autor deixou de ser sorteio:** vira cota cumprida por conta (fica a fração peso² das frases dessa função), sempre igual para a mesma semente, e cada corte tem o motivo ("função descrever acima da cota do autor").
    - **Experimento `diretorNasFuncoes`:** as duas funções do fim do pedido (fora representar e enunciar) passam uma vez sim, uma vez não no capítulo seguinte.
- **A/B do experimento `diretorNasFuncoes` (24 capítulos, 48 obras, contra I24st3):** pior.
  - nota nova −0,105 ± 0,076; antiga −0,189 ± 0,049 (t −3,8); multi −0,085 ± 0,033 (t −2,6);
  - 295 palavras a menos por obra; emocional −0,50 ± 0,18.
  - Conter uma função corta conteúdo, e o capítulo fica mais pobre. Pela regra, fica em experimento.
- **Padrão:**
  - **Texto:** idêntico, porque sem `opcoes.funcoes` nunca houve sorteio. Hashes por universo iguais; piloto 14b9e2da.
  - **Com `opcoes.funcoes`:** a cota não usa mais o gerador de números, então quem usa pesos vê um texto diferente do da versão anterior, igual a cada vez. A mesma limitação de antes continua: com peso 0,5 a proporção quase não cai, porque a frase cortada é trocada por outra candidata; com 0,2 cai pela metade.
  - **Desempenho:** memória 2,523 MB por estrutura; 8,21 KB por capítulo; tempo dentro do ruído.
- **Teste:** `tests/agencia/narrador-agente.test.js › as 8 funções do narrador escolhidas por deliberação`. Verifica:
  - cada função servindo a objetivos;
  - o leitor do capítulo estimado;
  - a distribuição explicada, com a ação servindo à clareza quando o leitor está confuso e à tensão quando não está;
  - o pedido com as 8 funções, motivo e urgências, e o leitor confuso e distante pedindo interiorizar ou expor antes de descrever;
  - a tensão parada pondo representar na frente;
  - na obra, os 6 capítulos explicados;
  - a cota do autor igual a cada vez, perto de peso², baixando a proporção;
  - o experimento contendo funções.
- **Suíte:** 573 passaram, mais 2 falhas esperadas. **Site:** o teste completo travou duas vezes no passo da saga (o núcleo do sistema matou um processo por falta de memória no primeiro), depois de todos os passos anteriores passarem. O passo da saga sozinho passou em 28 s (a v5.18 leva 26 s no mesmo passo), e a segunda parte do teste, rodada à parte, deu as três retomadas IDÊNTICAS. É o mesmo limite de memória do ambiente visto desde a v4.94.

## Incremento 118 · 2026-12-23 · v5.18.0 · P18-G-01 (objetivos do diretor dramático sobre a experiência do leitor)

- **Antes:** o deliberador (v5.7) já tinha o tipo "narrador", com seis critérios sobre o leitor. Mas não havia prioridade entre eles, nem tema, ritmo e voz, nem urgência pelo estado do leitor, e as restrições de coerência não valiam para o narrador (os deveres dele saíam vazios).
- **O que foi feito:**
  - **`engine/src/diretor.js` (novo, estado só na instância):** `OBJETIVOS_DIRETOR` tem nove objetivos em ordem de prioridade: clareza, tensão, curiosidade, empatia, surpresa justa, pagamento de promessas, tema, ritmo e voz. Cada objetivo é um critério declarativo lido da opção (0..1). `RESTRICOES_DIRETOR` são a coerência do mundo e a dos personagens.
  - **Peso de cada objetivo:** a prioridade (`pesoDaPrioridade`: 1,4 no primeiro, até 0,6 no último) vezes a urgência dada pelo estado do leitor (`urgencias`):
    - o leitor confuso pede clareza;
    - a tensão parada há várias cenas pede tensão;
    - as promessas velhas pedem pagamento;
    - a repetição pede ritmo;
    - o leitor distante pede empatia;
    - a surpresa sem preparo já usada reduz o peso da próxima surpresa.

    Cada urgência fica registrada com o motivo.
  - **Prioridades por gênero:** um suspense pode pôr tensão na frente.
  - **`criarDiretor({ prioridades, restricoes, coerencia })`:** a decisão passa pelo deliberador único (tipo narrador, com os critérios do diretor e as restrições como deveres).
    - A opção que fere a coerência perde, por mais pontos que tenha.
    - Se todas ferem, o diretor não escolhe nenhuma e devolve a recusa: coerência não se troca por efeito.
    - `coerencia(opcao)` é o conferente do mundo dado por quem chama (morto não age; traço contrariado sem motivo).
    - O registro de cada decisão traz a escolha, o objetivo que decidiu, o objetivo sacrificado, a opção deixada, as recusadas por coerência, as urgências e os pontos.
  - **`deliberador.js`:** o tipo narrador aceita os critérios passados por quem chama e usa como deveres só as restrições declaradas. O narrador não tem valores.
- **Texto:** idêntico (a geração ainda não chama o diretor; isso começa na P18-G-02, com as 8 funções). Hashes por universo iguais; piloto 14b9e2da. **Desempenho:** memória 2,523 MB por estrutura; 8,21 KB por capítulo; tempo dentro do ruído.
- **Teste:** `tests/agencia/narrador-agente.test.js › objetivos do diretor dramático sobre a experiência do leitor`. Verifica:
  - os nove objetivos em ordem e as duas restrições;
  - pesos decrescentes; a mesma vantagem em clareza valendo mais que em voz;
  - o conflito surpresa × clareza resolvido com o sacrificado registrado, e a mesma escolha se invertendo com o leitor confuso;
  - a tensão parada e a repetição pedindo o ataque;
  - a incoerência perdendo por mais pontos que tenha, achada pelo conferente;
  - todas incoerentes e o diretor recusando;
  - a ordem do suspense invertendo uma escolha.
- **Suíte:** 572 passaram, mais 2 falhas esperadas. **Site:** o teste completo rodou inteiro, com as três retomadas IDÊNTICAS e só o erro ERR_TUNNEL esperado do sandbox.

## Incremento 117 · 2026-12-22 · v5.17.0 · P18-F-03 (persuasão e coerção mudam motivos alheios)

- **Antes:** um agente só passava a querer algo pelos próprios objetivos, necessidades e metas. Ninguém convencia, comprava, ameaçava nem chantageava outro. A fonte `coercao` existia no catálogo (v4.97), mas só acendia pelo sinal de autoridade temida.
- **O que foi feito em `agentes.js`:**
  - **`chancePersuasao(de, alvo, meio, opt)`:** quatro meios (`TIPOS_PERSUASAO`), cada um com as três parcelas que mais pesaram:
    - **argumento:** confiança em quem fala, adaptabilidade, orgulho (contra) e o valor do perfil a que o argumento apela;
    - **oferta:** o que ganha menos o que custa, ambição, confiança, honestidade (contra);
    - **ameaça:** a ameaça precisa ser crível (a força de quem ameaça e o medo que o alvo já tem dele), prudência, orgulho e agressividade (contra);
    - **chantagem:** precisa de um segredo, e o alvo precisa acreditar que o outro sabe dele (senão a chance é mínima, com o motivo). Pesam o peso do segredo, prudência e orgulho (contra).
  - **`persuadir(de, alvo, meio, objetivo, cap, opt)`:** se der certo, o alvo ganha o objetivo pedido, com a origem (`persuasao` ou `coercao`), quem pediu, o meio e a fonte que o impôs:
    - argumento → o valor a que apela;
    - oferta → interesse;
    - ameaça e chantagem → coerção.

    A fonte acende com o gatilho ("ameaçado por Kiyoshi"), e a mudança marca uma reavaliação.
  - **O coagido age com a coerção:** a ação de um objetivo imposto tem como fonte a fonte que o impôs, com o gatilho. O hábito não toma o lugar dela, e a cadeia de porquês chega à raiz "pressão". O objetivo imposto pesa na escolha pela força dessa fonte.
  - **Na relação:** a coerção deixa marca, com ou sem sucesso. Medo e ressentimento sobem, e a ameaça que fracassa deixa mais ressentimento. O argumento aceito aumenta a confiança. Cada mudança tem a tentativa como causa.
  - **Exportação:** `agentes.persuasao` traz tentativas, sucessos, contagem por meio e as últimas tentativas, com chance, porquê e fonte.
- **Texto:** idêntico (a geração ainda não chama a persuasão; hashes por universo iguais; piloto 14b9e2da). **Desempenho:** memória 2,523 MB por estrutura; 8,21 KB por capítulo; tempo dentro do ruído.
- **Teste:** `tests/agencia/mente-motivacional.test.js › persuasão e coerção mudam motivos alheios`. Verifica:
  - a chance pelos traços (orgulho), pela relação (medo, confiança) e pela crença (o valor a que apela, a ameaça crível, a chantagem sem segredo e a que o alvo não acredita);
  - a ameaça que dá certo criando o objetivo imposto, com medo e ressentimento, e as ações de Lia tendo como fonte a coerção, com o gatilho e a cadeia até "pressão";
  - a ameaça fracassada deixando ressentimento;
  - o argumento que dá certo com a fonte do valor a que apela;
  - o meio desconhecido recusado.
- **Fecha a macro P18-F** (REQ-SEC-149).
- **Suíte:** 571 passaram, mais 2 falhas esperadas. **Site:** o teste completo rodou inteiro, com as três retomadas IDÊNTICAS e só o erro ERR_TUNNEL esperado do sandbox.

## Incremento 116 · 2026-12-22 · v5.16.0 · P18-F-02 (teoria da mente decidindo falas e mentiras na geração)

- **Antes:** a pauta de cada cena (v4.56) escolhia o que um personagem conta a outro pela verdade: "quem fala sabe e o outro não sabe". Era uma escolha onisciente, porque quem fala não tem como saber o que o outro sabe. A mentira era sorteada sem perguntar se o mentiroso achava que seria pego. A teoria da mente (v4.41) só existia nos testes do módulo.
- **O que foi feito (experimento `teoriaNaFala`):**
  - **`obra.js`:** com o experimento, a obra cria a teoria da mente sobre o núcleo da obra.
    - **A pauta da cena consulta a teoria da mente:** quem fala conta o que ACHA que o outro não sabe (2ª ordem), não repete o que acha que o outro já sabe e cala o próprio segredo.
    - **Repetir sem saber:** quando quem fala acha que o outro não sabe, mas ele sabe, o fato é contado assim mesmo e a vez fica contada como "repetiu sem saber".
    - **Contar vira `contar`:** contar numa conversa passa a ser o evento `contar` (os dois ficam sabendo que o outro sabe), em vez de `saber`. Também quando o outro já sabia, para que o falante aprenda que ele sabe.
    - **A mentira só sai se o mentiroso acha que o protagonista não sabe a verdade:** senão, cala (a mentira seria pega).
    - **Registro:** `continuidade.teoriaDaMente` traz consultas, contou, não repetiu, repetiu sem saber, ocultou, mentiu, calou e o tamanho e custo das crenças.
  - **Modo `registro`:** consulta e registra tudo, mas a escolha segue a verdade.
  - **`teoria-mente.js`:** a leitura dos eventos passou a usar os índices globais (`eventosDesde`/`totalEventos`), para continuar certa quando o núcleo tira capítulos antigos da memória. Antes, ela lia pelo índice da janela, que muda quando o núcleo pagina.
- **A/B (24 capítulos, 48 obras, contra I24st3):**
  - **`teoriaNaFala: true`:** nota nova −0,045 ± 0,075 (t −0,60); diálogos +0,08 ± 0,15; **emocional −0,42 ± 0,17 (t ≈ −2,5, pior)**; diversidade −0,17 ± 0,27. Numa obra de 8 capítulos foram 7 fatos contados, 50 não repetidos e 30 repetidos sem saber: escolher pelo que se acha muda quais fatos chegam a cada um, e isso mexe nas cenas que pesam na emoção.
  - **`teoriaNaFala: 'registro'`:** texto idêntico nas 48 obras. A piora vem da escolha, não dos eventos. Mas a memória por estrutura sobe de 2,52 para 2,87 MB (+14 %), por causa das crenças guardadas.
  - **Conclusão:** pela regra (melhorar sem piorar), os dois modos ficam em experimento. O padrão continua escolhendo pela verdade. A teoria da mente decide na geração só com o experimento.
- **Texto padrão:** idêntico (hashes por universo iguais; piloto 14b9e2da). **Desempenho padrão:** memória 2,523 MB por estrutura; 8,21 KB por capítulo; tempo dentro do ruído.
- **Teste:** `tests/agencia/mente-motivacional.test.js › teoria da mente decidindo falas e mentiras na geração`. Verifica:
  - não repetir o que se contou;
  - mentir quando acha que o outro não sabe e calar quando acha que sabe;
  - a leitura certa depois de o núcleo paginar;
  - na obra com o experimento, as consultas e as decisões pela crença;
  - o modo `registro` com o mesmo texto de antes.
- **Suíte:** 570 passaram, mais 2 falhas esperadas. **Site:** o teste completo rodou inteiro, com as três retomadas IDÊNTICAS e só o erro ERR_TUNNEL esperado do sandbox.

## Incremento 115 · 2026-12-22 · v5.15.0 · P18-F-01 (crença sobre desejos e motivos alheios)

- **Antes:** a teoria da mente (v4.41) modelava o que A acha que B SABE. Não havia crença sobre o que B QUER nem por quê. O erro de leitura de motivo não existia como matéria de história.
- **O que foi feito em `engine/src/mente-motivacional.js` (novo, estado só na instância):**
  - **Crença com caminho de mentes:** `[A, B]` quer dizer que A acredita que B quer X porque Y (2ª ordem, o padrão). `[A, B, C]` quer dizer que A acredita que B acredita que C quer X porque Y (3ª ordem, o máximo).
  - **Profundidade:** a configurada vai de 2 a 3. O que passa dela é descartado e contado. A 4ª ordem é recusada com o motivo. Ninguém acredita sobre si mesmo no meio do caminho.
  - **`lerMotivo(categoria, relacao)`:** quem vê uma ação lê o motivo comum da categoria (`LEITURA_POR_CATEGORIA`: cuidado → benevolência, engano → interesse…), torcido pela relação. Quem desconfia (confiança ≤ −3) lê interesse; quem gosta (afeto ≥ 4) lê benevolência, ou lealdade com afeto ≥ 7.
  - **`observar`:** cada testemunha lê o motivo pela própria relação com quem agiu. Em 3ª ordem, quem viu junto acredita que o outro leu igual. Com o motivo real conhecido (a fonte da cadeia de porquês), a crença é conferida.
  - **`contar`:** quem ouve passa a acreditar na versão de quem contou, não na verdade. A crença guarda a leitura anterior. Em 3ª ordem, nascem as crenças cruzadas: quem ouviu sabe que o outro acredita, e quem contou sabe que o outro ouviu.
  - **`errosDeLeitura()`:** as crenças conferidas que leram outro motivo, com o tipo (suspeita injusta, confiança enganada, motivo trocado), o evento e a frase ("Rui achava que Lia queria cuidar do ferido por interesse; era por lealdade.").
  - **`conflito(N, erro)`:** o erro vira acontecimento do núcleo. Quem suspeitou injustamente perde confiança; quem foi enganado ganha confiança, até descobrir. A frase vai como intenção e o que a pessoa viu vai como causa, uma vez por erro.
  - **`estimativa(A, B, quer, padrão)`:** o que A acha do limite de B, a crença que a negociação da v5.13 precisa.
- **Texto:** idêntico (a geração ainda não usa; isso é a P18-F-02). Hashes por universo iguais; piloto 14b9e2da. **Desempenho:** memória 2,523 MB por estrutura; 8,21 KB por capítulo; tempo dentro do ruído.
- **Teste:** `tests/agencia/mente-motivacional.test.js › crença sobre desejos e motivos alheios`. Verifica:
  - a profundidade (2 a 3); três testemunhas lendo o mesmo ato de três jeitos pela relação, e quem age não acreditando sobre si;
  - a 3ª ordem descartada no padrão; a 4ª recusada com o motivo;
  - contar passando a versão de quem conta;
  - os erros de leitura dos três tipos, com a frase, virando acontecimento com causa;
  - em 3ª ordem, quem viu junto e as crenças cruzadas de contar;
  - a estimativa para negociar;
  - com agentes simulados, o motivo real vindo da fonte de cada ação.
- **Suíte:** 569 passaram, mais 2 falhas esperadas. **Site:** o teste completo rodou inteiro, com as três retomadas IDÊNTICAS e só o erro ERR_TUNNEL esperado do sandbox.

## Incremento 114 · 2026-12-22 · v5.14.0 · P18-E-04 (quebra e traição com consequência)

- **Antes:** quebrar um acordo mudava só o estado do acordo e a chance de cumprir usada nos outros acordos (v5.12). Ninguém perdia confiança, ninguém ficava devendo, e quem soube da quebra não mudava de opinião.
- **O que foi feito em `acordos.js`:**
  - **A quebra vira um fato:** `quebrar_acordo` passou a ter o efeito `sabe` sobre o fato da quebra. `quebrarAcordo(N, { agente, acordo, motivo, testemunhas })` emite a quebra: as testemunhas veem e as outras partes ficam sabendo, cada uma por um evento com a quebra como causa.
  - **`criarConsequenciasDeQuebra(N)`** lê os eventos novos e aplica as consequências. Cada uma é um `mudar_relacao` com a quebra como causa e a intenção por extenso:
    - **confiança:** quem foi lesado perde −3 em quem quebrou, ou −5 se foi traição (a outra parte já tinha cumprido, ou havia garantia ou testemunhas do acordo);
    - **dívida:** quem quebrou fica devendo o valor do que recebeu e não pagou, no campo `divida` da relação de quem foi lesado;
    - **reputação:** cada terceiro que sabe da quebra baixa a reputação de quem quebrou em −1, ou −2 se foi traição.
  - **Quem fica sabendo depois:** quem só viu o acordo ser feito não ajusta nada. Quem fica sabendo depois, porque alguém contou, ajusta quando fica sabendo. Cada pessoa ajusta uma vez por quebra.
- **Texto:** idêntico (a geração ainda não cria acordos; hashes por universo iguais; piloto 14b9e2da). **Desempenho:** memória 2,523 MB por estrutura; 8,21 KB por capítulo; tempo dentro do ruído.
- **Teste:** `tests/agencia/acordos.test.js › quebra e traição com consequência`. Verifica:
  - a traição (Lia já tinha pago; Tomé quebrou na frente de Caio): confiança −5 e dívida 0,8 de Lia, e reputação −2 em Caio, cada uma com a quebra como causa;
  - quem sabe do fato da quebra;
  - Bento, que viu o acordo mas não a quebra, sem mudança até Caio contar, e ajustando uma vez só;
  - a chance de Tomé cumprir caindo;
  - uma quebra simples (sem traição) pesando −3;
  - o histórico pelo contrato do núcleo.
- **Fecha a macro P18-E** (REQ-SEC-148).
- **Suíte:** 568 passaram, mais 2 falhas esperadas. **Site:** o teste completo rodou inteiro, com as três retomadas IDÊNTICAS e só o erro ERR_TUNNEL esperado do sandbox.

## Incremento 113 · 2026-12-22 · v5.13.0 · P18-E-03 (negociação com propostas e concessões)

- **Antes:** o acordo nascia proposto e era aceito ou não, sem contraproposta nem concessão. Não havia como registrar que as partes não chegaram a acordo.
- **O que foi feito em `acordos.js`:**
  - **`negociar(N, { acordo, a, b, prestacao, contrapartida, limiteA, limiteB, crencaA, crencaB, concessaoA, concessaoB, rodadas })`** negocia um termo: o preço, ou seja, o valor da contrapartida.
    - Cada lado tem o seu limite e não conhece o do outro. Usa o que acha que o outro aceita.
    - A abre pedindo o que acha que B aguenta, nunca abaixo do próprio limite. B responde com o que acha que A aceita, nunca acima do próprio.
    - A cada rodada, quem recebe a oferta aceita se ela é tão boa quanto a que faria a seguir. Senão, concede uma fração da distância até o próprio limite (quem é impaciente concede mais) e revê o que acha do outro pela oferta que ouviu.
    - Quando os dois estão no limite e as ofertas não se cruzam, não há acordo: as zonas não se cruzam.
  - **No núcleo:** a abertura é `propor_acordo`, cada contraproposta ou concessão é `renegociar_acordo`, e o fim é `aceitar_acordo` ou o novo `recusar_acordo`. As ofertas ficam no acordo, em sequência (`ofertas`: rodada, quem, valor, preço, capítulo, evento e motivo).
  - **Estado novo `recusado`:** é final. A especificação lista sete estados; faltava um para a proposta que não vingou.
  - **Renegociação:** passou a mudar também os valores (`preco`, `valor`). O retrato do acordo mostra o valor de cada prestação.
  - **Retorno:** as ofertas, com a crença usada e a crença depois de ouvir o outro; o resultado; o preço; a zona de acordo, quando existe; e o motivo ("as zonas não se cruzam (Tomé quer ao menos 0.7; Lia paga no máximo 0.5)").
- **Texto:** idêntico (a geração ainda não negocia; hashes por universo iguais; piloto 14b9e2da). **Desempenho:** memória 2,523 MB por estrutura; 8,21 KB por capítulo; tempo dentro do ruído.
- **Teste:** `tests/agencia/acordos.test.js › negociação com propostas e concessões`. Verifica:
  - a sequência de ofertas, das aberturas pelo que cada um acha do outro até se cruzarem, com concessões cada vez menores;
  - as ofertas guardadas no acordo, cada uma com o seu evento, e o preço combinado;
  - a crença mudando o resultado: quem acha que o outro paga pouco abre baixo e fecha mais barato;
  - o impaciente fechando pior para si;
  - sem acordo quando as zonas não se cruzam: ninguém passa do próprio limite, o acordo termina recusado e sai das pendências;
  - o histórico pelo contrato do núcleo.
- **Suíte:** 567 passaram, mais 2 falhas esperadas. **Site:** o teste completo rodou inteiro, com as três retomadas IDÊNTICAS e só o erro ERR_TUNNEL esperado do sandbox.

## Incremento 112 · 2026-12-22 · v5.12.0 · P18-E-02 (avaliação do acordo por valor esperado e reavaliação)

- **Antes:** o acordo existia no núcleo (v5.11), mas ninguém o avaliava. Não havia conta de quanto ele vale para cada parte, nem regra para aceitar sem troca, nem reação quando a outra parte se mostrava pouco confiável.
- **O que foi feito em `acordos.js` (sem estado no módulo):**
  - **`valorEsperado`:** o que a parte recebe × confiança na outra parte × chance de a outra cumprir, menos o que custa (seção 148).
  - **`avaliarAcordo`:** a ajuda por troca só vale se compensa (valor esperado > 0), ou se outra fonte basta: benevolência, lealdade ou dever com intensidade ≥ 0,5. A explicação mostra a conta ("1 × confiança 0.8 × chance 0.75 − custo 0.3 = 0.3") ou a fonte que bastou ("mas lealdade basta (0.7)").
  - **`probabilidadeDeCumprir`:** a chance sai do que a parte fez nos acordos do núcleo. Contam os acordos que ela cumpriu, os que quebrou e os que deixou vencer, puxados para um prior de 0,6.
  - **`termosPara`:** o que cada parte recebe e quanto custa, somando os valores das prestações ainda não feitas. Os valores vêm dos papéis `valor` (a prestação) e `preco` (a contrapartida) da proposta, com 0,5 por padrão.
  - **`criarAvaliadorDeAcordos(N, { perfilDe })`:** começa com a avaliação dos acordos que já valem e lê os eventos novos do núcleo. Um evento é relevante para um acordo vigente quando envolve uma parte e mexe na conta:
    - a outra parte quebrou outro acordo;
    - a relação entre as partes mudou;
    - uma parte morreu ou foi ferida;
    - uma prestação foi feita, ou o acordo foi aceito, renegociado, recebeu adesão ou garantia.
  - **Registro da reavaliação:** cada uma guarda o valor antes e depois, o evento, o motivo, a decisão (manter, ou "deixaria de cumprir" quando o acordo deixou de compensar e nenhuma outra fonte basta) e se a parte mudou de lado. Os eventos irrelevantes são contados e ignorados. Quem decide quebrar é o agente (P18-E-04): aqui só se registra.
- **`agentes.js`:** `perfilParaAcordo(id, outro)` e `avaliarAcordo(id, outro, termos)`. A confiança vem da relação (de −10..10 para 0..1), a chance vem da honestidade do outro (0,3 + 0,6 × honestidade), e as fontes que bastam vêm das fontes motivacionais do agente.
- **Texto:** idêntico (a geração ainda não cria acordos; hashes por universo iguais; piloto 14b9e2da). **Desempenho:** memória 2,523 MB por estrutura; 8,21 KB por capítulo; tempo dentro do ruído.
- **Teste:** `tests/agencia/acordos.test.js › avaliação do acordo por valor esperado e reavaliação`. Verifica:
  - a conta do valor esperado; a troca que compensa, a que não compensa e a lealdade bastando; o interesse não bastando;
  - a chance de cumprir caindo quando Lia quebra dois acordos;
  - o evento irrelevante ignorado;
  - o acordo de Tomé com Lia reavaliado a cada quebra, com o motivo, passando a "deixaria de cumprir" e marcado como mudança de lado;
  - a relação e a prestação feita disparando reavaliação;
  - a lealdade mantendo um acordo que não compensa;
  - nos agentes, a confiança da relação subindo o valor esperado.
- **Suíte:** 566 passaram, mais 2 falhas esperadas. **Site:** o teste completo rodou inteiro, com as três retomadas IDÊNTICAS e só o erro ERR_TUNNEL esperado do sandbox.

## Incremento 111 · 2026-12-22 · v5.11.0 · P18-E-01 (acordo como entidade do núcleo)

- **Antes:** o núcleo só conhecia promessas, como objetivos com `tipoObjetivo: 'promessa'`. Não havia partes, prestações de cada lado, contrapartida, prazo, garantias nem testemunhas, e não havia estados de acordo. A pendência de promessa da memória não tinha ligação com acordos.
- **O que foi feito:**
  - **`engine/src/acordos.js` (novo, sem estado):** o acordo é uma entidade de classe `acordo`, com estado em `E.acordos[id]`. Guarda as partes, o proponente, as prestações (quem deve o quê a quem, feita ou não, em que evento e capítulo, marcando qual é a contrapartida), o prazo, as garantias, as testemunhas, o estado e o histórico (estado, capítulo, evento, quem fez e motivo).
  - **Estados:** proposto, aceito, em curso, cumprido, quebrado, renegociado, vencido.
  - **Operadores do núcleo**, com o efeito novo `acordo` e as condições `parte_acordo` e `acordo_estado`: `propor_acordo`, `aceitar_acordo` (só uma parte aceita, e só o proposto), `aderir_acordo` (mais uma parte, com a sua prestação), `dar_garantia`, `cumprir_prestacao` (em curso, e cumprido quando tudo foi feito), `quebrar_acordo` (guarda quem quebrou e por quê), `renegociar_acordo` (termos novos, com os de antes no histórico) e `vencer_acordo`.
  - **Transições:** uma transição inválida não muda o estado e fica no histórico como recusa.
  - **Consultas:** `acordo(N, nome)` dá o retrato com nomes. `acordosPendentes(N, { cap, de })` dá o que falta e quanto falta para o prazo, e está também nas consultas do núcleo. `vencerAcordos(N, cap)` emite o vencimento dos que passaram do prazo.
  - **Canal obrigatório da memória:** `criarPendenciasDeAcordo(N, MEM)` grava, para cada parte de um acordo vigente, um episódio pendente com o que deve, o que espera e o prazo. O canal obrigatório devolve esse episódio em toda consulta, seja qual for o ranking. Quando o acordo é cumprido, quebrado ou vence, a pendência é resolvida e sai do canal.
  - **Contratos:** a classe `acordo` e os papéis `acordo`, `prestacao`, `contrapartida`, `prazo` e `garantia` entraram no contrato de entidades e eventos. `acharEntidade` passou a aceitar a chave completa (`acordo:…`).
- **Texto:** idêntico, porque a geração ainda não emite acordos; isso vem na P18-E-02 e na P18-E-03. Hashes por universo iguais; piloto 14b9e2da. **Desempenho:** memória 2,523 MB por estrutura; 8,21 KB por capítulo; tempo dentro do ruído.
- **Teste:** `tests/agencia/acordos.test.js › acordo como entidade do núcleo`. Verifica:
  - a proposta com partes, prestação e contrapartida, prazo, garantia e testemunhas, numa entidade de classe `acordo`;
  - só uma parte poder aceitar (pré-condição do núcleo); o proposto ainda não é pendência;
  - depois de aceito, a pendência das duas partes voltando numa consulta de outro assunto, no meio de 40 episódios mais parecidos com a pergunta;
  - em curso e cumprido, com a pendência resolvida;
  - a transição inválida recusada no histórico;
  - quebra com autor e motivo; adesão de terceiro, garantia, renegociação com os termos antigos e vencimento pelo prazo;
  - o histórico inteiro passando pelo contrato de eventos e entidades.
- **Suíte:** 565 passaram, mais 2 falhas esperadas. **Site:** o teste completo rodou inteiro, com as três retomadas IDÊNTICAS e só o erro ERR_TUNNEL esperado do sandbox.

## Incremento 110 · 2026-12-22 · v5.10.0 · P18-D-04 (planejador de metas, HTN e replanejamento na geração)

- **Antes:** os agentes planejavam com o GOAP (um A* sobre as ações de agente).
  - Quando trocavam de objetivo, o plano em curso era perdido.
  - Quando um passo falhava, o mesmo passo era tentado de novo no capítulo seguinte, sem replanejar.
  - Quando o objetivo não tinha plano direto, ele ficava sem intenção.
  - O executor de metas de `planejador.js`, os métodos alternativos de `htn-niveis.js` e os gatilhos de `replanejamento.js` só existiam nos testes de cada módulo.
- **O que foi feito em `agentes.js`:**
  - **Registro de todo replanejamento:** cada um fica registrado com o gatilho, no vocabulário de `replanejamento.js` (`acao_fracassou`, `plano_impossivel`), mais `objetivo_mudou` e `plano_concluido` para as trocas comuns. O registro guarda o plano de antes e o de depois, se mudou, o método e o motivo.
  - **Metas concorrentes (como no executor de metas):** quando uma meta mais urgente toma a intenção, o plano em curso fica suspenso com o que faltava, quem o suspendeu e desde quando (até 4 por agente). Ao voltar ao objetivo, o plano é retomado se o próximo passo ainda vale, ou replanejado se o mundo mudou.
  - **Métodos alternativos (como no HTN):** sem plano direto, o objetivo é decomposto por partes, planejando a primeira condição que falta que tem caminho. A recusa do método direto e o método escolhido ficam no registro.
  - **Falha de passo:** com o experimento, dispara replanejamento no passo seguinte, e o custo aprendido com a falha pode mudar o plano. Sem o experimento, o agente insiste no mesmo passo, e isso também fica contado.
  - **Experimento `planosDeMetas`:** liga a retomada sem replanejar, o método por partes e o replanejamento na falha. Sem ele, os planos são os de antes, e o registro diz quando o plano novo era igual ao suspenso (retomado) ou diferente (replanejado ao retomar).
  - **Exportação:** `agentes.planos` traz o total, a contagem por gatilho e por método, os suspensos e retomados, as falhas que replanejaram, que mudaram o plano e que insistiram, os sem plano e os últimos registros.
- **A/B do experimento `planosDeMetas` (mesmo avaliador, mesmas sementes):**
  - **24 capítulos (contra I24st3):** nota nova −0,004 ± 0,014; emocional +0,06 ± 0,03; diversidade +0,09 ± 0,07.
  - **8 capítulos (a1..a24, contra D8st3):** nota nova +0,008 ± 0,010; emocional 0,00; diversidade −0,07 ± 0,07.
  - **Conclusão:** o ganho em emoção não se repetiu. É neutro nos dois conjuntos e não melhora, então pela regra fica como experimento. Numa obra de 24 capítulos, das 15 falhas que replanejaram só 1 mudou o plano: as ações de agente têm poucas alternativas, e o efeito no texto é pequeno.
- **Texto:** idêntico (hashes por universo iguais; piloto 14b9e2da). **Desempenho:** memória 2,523 MB por estrutura; 8,21 KB por capítulo; tempo dentro do ruído.
- **Teste:** `tests/agencia/deliberacao.test.js › planejador de metas, HTN e replanejamento na geração`. Verifica:
  - num simulador mínimo, a falha disparando replanejamento com o gatilho `acao_fracassou`, os planos de antes e de depois e o motivo; sem o experimento, a falha não replaneja;
  - o objetivo sem plano direto resolvido por partes ("por partes: recursos");
  - os gatilhos dentro do vocabulário de `replanejamento.js`;
  - a meta urgente suspendendo o plano em curso com o que faltava, e a volta retomando-o, com o motivo;
  - na obra, os replanejamentos registrados; sem o experimento as falhas insistem, e com ele replanejam.
- **Fecha a macro P18-D** (REQ-SEC-147).
- **Suíte:** 564 passaram, mais 2 falhas esperadas. **Site:** o teste completo rodou inteiro, com as três retomadas IDÊNTICAS e só o erro ERR_TUNNEL esperado do sandbox.

## Incremento 109 · 2026-12-22 · v5.9.0 · P18-D-03 (restrições duras antes de preferências)

- **Antes:** o deliberador (v5.7) já punha por último a opção que fere um dever, mas só lia deveres passados à mão (`agente.deveres`), e cada opção precisava vir marcada com `viola`. Os agentes da obra não tinham deveres, e a escolha de objetivo podia preferir, por pontos, um objetivo que contraria o valor mais forte do personagem. O empate de critérios não ficava registrado.
- **O que foi feito:**
  - **`deliberador.js`:** `deveresDe(agente)` junta os deveres declarados e os valores que o agente preza no máximo (padrão ≥ `DEVER_MINIMO` = 9). `violacoesDe(opcao, deveres)` junta os marcados em `viola` e os valores que a opção contraria com força total (≤ −1). `deliberar` passa a usar os dois.
  - **`agentes.js`, escolha de objetivo:** a restrição dura vem antes das preferências. Os candidatos que ferem um dever do agente vão para o fim da lista, por mais que valham, e só ficam se todos ferem. Toda opção barrada que teria vencido fica registrada com o dever ferido, quanto valia e o que ficou no lugar.
  - **Perfil:** `perfis.json` pode declarar `deveres`.
  - **Empate de critérios:** quando as duas melhores opções ficam a menos de 0,01 na nota dos critérios, vira um dilema registrado. Ficam as duas opções, as notas, a escolha, o sacrificado e como desempatou (pela utilidade, por outra escolha ou por hesitação). Esse registro fica numa lista própria: a lista de dilemas narrados não muda, para não mexer na hesitação nem no texto.
  - **Exportação:** `agentes.deveres` traz os deveres por agente, as barradas, as vezes em que todas feriam, a contagem por dever, os empates de critérios e os últimos dilemas.
- **Na obra:** no Jujutsu os deveres saem dos perfis: Gojo, liberdade; Yaga, disciplina; Megumi, lealdade; Geto, proteção dos fortes; Toji, contrato; Kiyoshi, obediência e tradição. Nenhum objetivo hoje contraria esses valores com força total, então nada foi barrado e o texto não mudou (hashes iguais; piloto 14b9e2da). Os empates de critérios aparecem: 31 em 24 capítulos no Jujutsu e 21 nas Ilhas de Sal. **Desempenho:** memória 2,523 MB por estrutura; 8,21 KB por capítulo; tempo dentro do ruído.
- **Teste:** `tests/agencia/deliberacao.test.js › restrições duras antes de preferências`. Verifica:
  - os deveres declarados e os tirados dos valores; as violações por `viola` e por valor contrariado;
  - no deliberador, a mentira com mais pontos perdendo para quem tem verdade 9, dita na explicação; e o caso em que todas ferem;
  - num simulador mínimo, a mesma personagem escolhendo enganar sem o dever e não escolhendo nunca com verdade 9, com a barrada registrada e valendo mais que a que ficou;
  - na obra, os deveres por agente e os empates de critérios registrados como dilema.
- **Suíte:** 563 passaram, mais 2 falhas esperadas. **Site:** o teste completo rodou inteiro, com as três retomadas IDÊNTICAS e só o erro ERR_TUNNEL esperado do sandbox.

## Incremento 108 · 2026-12-22 · v5.8.0 · P18-D-02 (psicologia multicamadas decidindo na geração)

- **Antes:** `psicologia.js` (v4.37) tinha decisão por traços, valores e vieses, e também conflito interno com hesitação e sacrifício de valores. Na obra, só o crítico psicológico era usado (v4.98). As escolhas de objetivo dos agentes vinham da fórmula linear de `agentes.js`, e o dilema tinha uma regra própria de hesitação.
- **O que foi feito em `agentes.js`:**
  - **Psique de cada agente:** `psiqueDe(id)` monta a psique na hora, sem estado novo a guardar. Usa os traços do agente, os valores do perfil (padrões ÷ 10) e cinco vieses tirados dos traços:
    - otimismo, do risco e da ambição;
    - aversão à perda, da prudência;
    - status quo, da paciência contra a adaptabilidade;
    - confirmação, do orgulho;
    - ancoragem, do inverso da criatividade.
  - **Escolha de objetivo:** cada candidato vira uma opção da psique (`opcaoPsique`), com os traços da categoria, os valores que ela toca, o risco, o ganho, a perda se for irreversível e o status quo se for a intenção atual. `decidir` de psicologia.js dá a utilidade e o porquê. Com o experimento `psicologia` (peso), essa utilidade soma à de antes; cada escolha que a psique mudou fica registrada com o porquê ("valor cuidado 0.8, ganho 0.45, traço empatia 0.32").
  - **Dilema:** passa por `conflitoInterno`. Uma fonte deliberada forte (≥ 0,6) vence a hesitação do prudente, e os valores que a opção deixada defendia ficam como sacrificados. Com o experimento `conflitoNaGeracao`, isso decide o dilema; sem ele, só registra.
  - **Registro:** `agentes.psicologia` traz avaliações, escolhas mudadas, dilemas, hesitações, vezes em que a motivação venceu a hesitação, valores sacrificados e as últimas mudanças.
  - **`psiqueDoAgente`** passou a aceitar `vieses`.
- **A/B (mesmo avaliador, mesmas sementes):**
  - **`psicologia: 0.15`**, 24 capítulos, 48 obras: nota nova +0,036 ± 0,071 (t 0,50); emocional −0,21 ± 0,20; nada significativo.
  - **`psicologia: 0.3`**, 24 capítulos: nota nova −0,019 ± 0,079; multi +0,055 ± 0,038 (t 1,44); diálogos +0,29 ± 0,13 (t ≈ 2,2).
  - **`psicologia: 0.3`, conferido em 8 capítulos (sementes a1..a24, contra D8st3):** o ganho não se repetiu. Nota nova −0,028 ± 0,106; diálogos −0,16 ± 0,16; emocional −0,23 ± 0,29.
  - **`conflitoNaGeracao`**, 24 capítulos: nota nova −0,042 ± 0,046 (t −0,90); diálogos −0,10 ± 0,07; mudou a nota de 27 das 48 obras, sem ganho.
  - **Conclusão:** nenhuma variante melhorou de forma que se repetisse. Pela regra do A/B, as duas integrações ficam como experimento, e o padrão continua o de antes. A psicologia avalia e registra cada escolha e cada dilema na geração; decidir de fato depende do experimento.
- **Texto:** idêntico (hashes por universo iguais; piloto 14b9e2da). **Desempenho:** memória por estrutura 2,523 MB; por capítulo 8,21 KB; tempo dentro do ruído, mesmo montando a psique a cada escolha.
- **Teste:** `tests/agencia/deliberacao.test.js › psicologia multicamadas decidindo na geração`. Verifica:
  - num simulador mínimo, com peso, quem preza o cuidado e tem empatia vai curar mesmo cansado, com o porquê; sem peso, nada muda e tudo é avaliado;
  - os vieses tirados dos traços: o prudente e paciente mantém, o ousado arrisca;
  - o conflito interno: o prudente hesita, e com motivação sacrifica;
  - na obra, com o experimento, cada mudança vem explicada; sem ele, o padrão; com `conflitoNaGeracao`, cada dilema guarda a resolução da psique.
- **Suíte:** 562 passaram, mais 2 falhas esperadas. **Site:** o teste completo rodou inteiro, com as três retomadas IDÊNTICAS e só o erro ERR_TUNNEL esperado do sandbox.

## Incremento 107 · 2026-12-22 · v5.7.0 · P18-D-01 (deliberador único para personagem, criatura, coletivo e narrador)

- **Antes:** cada lugar decidia do seu jeito. `decidirArco` ordenava os arcos por uma conta própria. `deliberarCena` recebia uma opção só e não explicava nada. O diálogo escolhia entre responder, recusar e desviar por uma árvore de condições. Os critérios de avaliação (v4.96) só eram registrados ao lado das escolhas dos agentes. Não havia caminho de decisão para criatura, coletivo nem narrador.
- **O que foi feito:**
  - **`engine/src/deliberador.js` (novo, sem estado):** `deliberar(agente, opcoes, { tipo, criterios, fontes, base, pesoCriterios, empate })` faz o caminho da seção 147. Passa pelas fontes ativas, pelas opções e pelos critérios e devolve a escolha com a explicação (a fonte que move, a pressão de fora e os critérios a favor). Devolve também o sacrifício: a melhor opção deixada de lado e o critério em que ela era melhor.
  - **Pontuação:** `base + pesoCriterios × nota`. A base é a pressão que vem de fora, por exemplo a urgência do enredo.
  - **Restrições duras primeiro:** a opção que fere um dever absoluto do agente (`viola` ∩ `deveres`) nunca vence por pontos, e a explicação diz isso. Quando as duas melhores ficam a menos de `empate`, há dilema.
  - **Os tipos mudam os dados, não o caminho:**
    - **criatura:** só os critérios de instinto (sucesso, risco, urgência, viabilidade, oportunidade);
    - **narrador:** seis critérios sobre a experiência do leitor (clareza, tensão, curiosidade, empatia, surpresa justa, pagamento de promessas), lidos da opção;
    - **coletivo:** `deliberarColetivo` faz cada membro deliberar com o próprio perfil e junta pela regra (líder, voto, conselho), dizendo quem queria outra coisa;
    - `lerDeliberacao` dá a frase da decisão.
  - **`agentes.js`:** `decidirArco` passa a ordenar os arcos pelo deliberador, com a utilidade de antes como base; o GOAP continua conferindo o caminho. `deliberarCena` passa a sua opção, com o caminho do GOAP. `tendenciaResposta` (o diálogo) põe as três respostas no deliberador, com a regra antiga como base. Tudo fica em `agentes.deliberacao`: total por origem, dilemas, quantas decisões têm fonte e as últimas com explicação, sacrifício e frase.
- **A/B do peso dos critérios (24 capítulos, 48 obras, contra I24st3), experimento `deliberadorCriterios: 2`:**
  - nota nova −0,020 ± 0,017 (t −1,17); antiga −0,017 ± 0,015 (t −1,17); multi +0,006 (t 0,66);
  - por dimensão, nada significativo: diálogos +0,10 ± 0,05; naturalidade −0,02 ± 0,03; diversidade −0,05 ± 0,09.
  - Não melhorou, então pela regra do A/B o peso dos critérios fica em experimento. Por padrão o peso é 0: a escolha é a de antes, e os critérios só explicam.
- **Texto:** idêntico (hashes por universo 1733873aa021 e cdad68682e45; piloto 14b9e2da). **Desempenho:** memória por estrutura 2,518 MB (antes 2,522); por capítulo 8,21 KB; tempo dentro do ruído.
- **Teste:** `tests/agencia/deliberacao.test.js › deliberador único para personagem, criatura, coletivo e narrador`. Verifica:
  - os quatro tipos; personagem prudente × ousado escolhendo diferente, com fonte, explicação, sacrifício e frase;
  - criatura só com critérios de instinto; narrador com os critérios do leitor;
  - coletivo por voto, líder e conselho, com os contrários; regra desconhecida recusada;
  - dever absoluto vencendo os pontos; empate como dilema; base com peso 0;
  - na obra, arco, cena e diálogo passando pelo deliberador, com a escolha do arco igual à registrada pelo protagonista; e o experimento.
- **Suíte:** 561 passaram, mais 2 falhas esperadas. **Site:** o teste completo rodou inteiro, com as três retomadas IDÊNTICAS e só o erro ERR_TUNNEL esperado do sandbox.

## Incremento 106 · 2026-12-22 · v5.6.0 · P18-I-01 (registro de atributos em famílias, declarado em dados)

- **Antes:** os atributos de um agente estavam espalhados pelo código: traços em `agentes.js`, valores e desejos em `motivos.js`, necessidades no simulador, competências como tags de prática. Nenhum lugar listava quais existem, o que cada um muda, nem provava que mudam alguma coisa. Quatro necessidades (psicológica, emocional, existencial, estratégica) eram guardadas e nunca lidas.
- **O que foi feito:**
  - **`engine/src/dados/atributos.js`:** 73 dimensões em dez famílias. São 18 traços, 12 valores, 16 desejos, 4 necessidades, 2 medos, 3 hábitos, 12 competências, 3 crenças centrais, 1 papel e 2 estilos. Cada uma declara faixa (ou valores, ou texto), neutro, sonda e os efeitos causais `{ em, via, descricao }`, onde `em` é decisão, fala, percepção ou emoção. `SEM_EFEITO` lista as quatro necessidades sem leitor, com o motivo.
  - **`engine/src/atributos.js`:** `SONDAS` ligam cada família às funções reais do motor que ela deveria mudar: `pesosDoAgente`, `intensidadeBase`, `criarFontesAgente`, `perfilVoz`, `criticoPsicologico`, `personalidadeDe`, `avaliarOpcao`, `chanceDeSucesso`, `criarMotivos`, `temasDoPerfil` e `gerarPerfil`. `ablacao(dim)` compara o neutro com cada extremo em cada lugar declarado. `montarRegistro` recusa a declaração inválida, a repetida e a que não mostra efeito em algum lugar declarado, dizendo onde. `estenderAtributos` acrescenta as dimensões do gênero.
  - **`agentes.js`:** a chance de sucesso virou `chanceDeSucesso(prior, estimativa, pratica)`, exportada, e `probPara` usa ela. A conta é a mesma.
  - **Pacotes:** o universo pode trazer `atributos.json`, validado pela mesma regra; na obra, `continuidade.registroDeAtributos` mostra total, famílias, quantas vieram do gênero e as recusadas.
- **Texto:** idêntico (hashes por universo iguais aos da v5.5; o piloto continua 14b9e2da). **Desempenho:** memória por estrutura 2,522 MB, igual; por capítulo 8,23 KB (limite 8,5); montar o registro leva cerca de 18 ms por obra; o tempo da obra ficou dentro do ruído.
- **Teste:** `tests/agencia/perfil.test.js › registro de atributos em famílias, declarado em dados`. Verifica:
  - entre 60 e 120 dimensões, nas dez famílias, sem recusa;
  - efeito declarado e provado pela ablação em cada lugar, e os quatro lugares cobertos;
  - exemplos concretos: prudência pesa o risco, ironia muda a voz, prática aumenta a chance;
  - as quatro necessidades sem leitor recusadas, e um efeito declarado no lugar errado recusado;
  - declaração inválida e repetida recusadas;
  - traço inventado sem uso recusado; valor do gênero aceito pelo pacote e mostrado na obra.
- **Suíte:** 560 passaram, mais 2 falhas esperadas (na primeira rodada, o inventário de bases acusou `dados/atributos.js` sem origem declarada; declarada, o teste passou). **Site:** o teste completo rodou inteiro, com as três retomadas IDÊNTICAS e só o erro ERR_TUNNEL esperado do sandbox.

## Incremento 105 · 2026-12-22 · v5.5.0 · P18-C-03 (transformações de objetivo com motivo)

- **Antes:** um objetivo só podia ser concluído, frustrado, abandonado, suspenso por pré-condição, alterado, substituído ou ficar impossível. Não dava para especializá-lo num passo mais preciso, adiá-lo até uma hora marcada nem entregá-lo a outro. Nenhuma transformação exigia saber qual acontecimento a causou.
- **O que foi feito em `objetivos.js`:** novo `transformarObjetivo(g, tipo, cap, { evento, motivo, novo, para, ate, transformador })`, com as transformações da seção 146. Cada uma exige acontecimento e motivo; sem um dos dois, nada muda e a recusa fica registrada.
  - **substituir:** o antigo fica "substituído"; o novo nasce ligado a ele (`substitui`).
  - **generalizar:** o antigo fica "alterado"; nasce um objetivo mais amplo (`generaliza`).
  - **especializar:** nasce um passo mais preciso, filho do original (`pai`, `especializa`), e o original continua.
  - **adiar:** fica suspenso até o capítulo `ate` e volta sozinho ("chegou a hora que tinha sido marcada").
  - **delegar:** outro (`para`) passa a persegui-lo com a mesma condição. Se o outro conseguir, o original conta como cumprido por outro.
  - **abandonar, frustrar, concluir:** os finais, com o acontecimento na transição.
  - **Permanente imutável:** pela regra da P18-C-01, só aceita substituir, generalizar e abandonar com `transformador: true`. Especializar não muda a vontade e passa.
  - **Registro:** cada transformação, feita ou recusada, vai para `transformacoes` (últimas 60), com acontecimento, motivo e o objetivo novo.
  - **`narrarTransformacao`:** dá a frase de cada uma ("Consertar o barco passou para as mãos de Tomé: Tomé entende de quilha.").
  - **Na compactação:** `adiadoAte`, `delegadoA`, `aceitaOutro` e `checarAutor` passaram a ser campos quentes.
- **Texto:** idêntico, porque é API nova e o fluxo atual não a chama (hashes por universo iguais aos da v5.4). **Desempenho:** a memória por estrutura foi de 2,522 MB; o tempo ficou dentro do ruído.
- **Teste:** `tests/agencia/objetivos-duraveis.test.js › transformações de objetivo com motivo`. Verifica:
  - a recusa sem acontecimento ou sem motivo, e a transformação desconhecida;
  - cada uma das oito transformações, com seus efeitos: o adiado volta na hora e o delegado cumprido pelo outro;
  - a recusa no objetivo já encerrado;
  - o permanente imutável (só com transformador, e especializar passa);
  - o registro com acontecimento e motivo em todas;
  - as frases.
- **Suíte:** 559 passaram, mais 2 falhas esperadas. **Site:** o teste completo rodou inteiro, com as três retomadas IDÊNTICAS e só o erro ERR_TUNNEL esperado do sandbox.
- **Fecha a macro P18-C** (REQ-SEC-146).

## Incremento 104 · 2026-12-21 · v5.4.0 · P18-C-02 (reavaliação contínua com compromisso e custo de abandono)

- **Antes:** a cada escolha, o agente comparava a intenção atual com a melhor alternativa e só trocava se o ganho passasse de um compromisso pelos traços (0,1 + 0,15 × disciplina). Faltavam três coisas:
  - nada ligava a reavaliação ao que tinha acabado de acontecer;
  - o que o agente já tinha investido não pesava;
  - nada ficava registrado.
- **O que foi feito em `agentes.js`:**
  - **Acontecimento relevante:** marca uma reavaliação pendente para o agente. Conta como relevante:
    - uma relação que mudou de verdade (|Δ| ≥ 1, fora o papel inicial), como "o respeito por Tomé mudou";
    - um objetivo dele que terminou;
    - um ferimento novo;
    - algo transformador.
  - **Reavaliação na escolha:** com uma pendente, a intenção atual é comparada com a melhor alternativa, pela utilidade e pelos critérios (`avaliarOpcao`, v4.96). O registro guarda os motivos, a intenção atual e a alternativa com a nota dos critérios, o ganho, o limiar (compromisso pela disciplina), o custo de abandono e a decisão por extenso ("manteve: o ganho (0.249) não paga o compromisso e o que já investiu (0.175 + 0.163)").
  - **Custo de abandono:** é o investido, que mora no próprio objetivo (passos dados, capítulos desde o começo). A paciência aumenta o peso dele, e a adaptabilidade diminui, até 0,25.
  - **Saída:** `agentes.reavaliacoes` traz total, trocas, mantidas, retidas pelo custo, contagem por motivo e as últimas 10. O estado (`REAV`) entra no checkpoint.
  - **Na decisão:** por padrão, a troca segue o compromisso pelos traços, e o custo de abandono é medido e registrado ao lado. Com o experimento `custoDeAbandono`, a troca só passa se o ganho pagar compromisso + custo.
- **Por que o custo ficou no experimento:**
  - **A/B do custo na decisão** (contra a v5.3): neutro nos dois tamanhos (24 capítulos: multi −0,002 ± 0,025; 8 capítulos: multi −0,002 ± 0,022, diálogos −0,10 ± 0,06, t −1,7). Ele foi adotado como padrão numa primeira rodada.
  - **Suíte:** pegou 4 falhas de história em sementes de teste:
    - em r6, a mentira de Kiyoshi deixou de acontecer, e sumiram o engano, a correção e a traição;
    - o ritmo ficou mais longe do alvo do arco;
    - a dramatização ficou sem consequência narrada.
  - **Tentativa de correção:** formas de consequência sem os nomes. Com 8 capítulos, emocional caiu −0,17 ± 0,08 (t −2,1). Reprovado e revertido.
  - **Decisão:** sem ganho no A/B, mudar a história não se paga. O custo fica no experimento `custoDeAbandono`, e o texto padrão é idêntico ao da v5.3 nos dois universos (hashes por universo iguais; hash do piloto 14b9e2da).
- **Nas obras** (r2, Ilhas de Sal, 24 capítulos, com o experimento): 14 reavaliações. Uma intenção foi retida pelo custo: Severo seguiu tentando atrair Tomé para o seu lado, com ganho 0,249 contra compromisso 0,175 mais o investido 0,163. Os motivos foram respeito, afeto, medo, confiança e um objetivo encerrado.
- **Desempenho:** a memória por estrutura (2,52 MB) e por capítulo (8,22 KB, limite 8,5) e o tempo ficaram dentro do ruído.
- **Teste:** `tests/agencia/objetivos-duraveis.test.js › reavaliação contínua com compromisso e custo de abandono`. Verifica:
  - a reavaliação a cada acontecimento relevante, com motivos das quatro classes;
  - cada registro completo, com os critérios;
  - a troca só além do limiar (e de limiar + custo com o experimento), e a manutenção explicada;
  - intenções retidas pelo custo com o experimento, e nenhuma no padrão;
  - o limiar próprio de cada agente pelos traços.
- **Suíte (versão final):** 558 passaram, mais 2 falhas esperadas. O teste antigo "o diretor estende a obra além do piloto" estourou o limite padrão de 5 s numa rodada. Ele escreve 16 capítulos e leva de 3 a 4,5 s nesta máquina, igual na v5.3, então ganhou limite explícito de 30 s. **Site:** o teste completo rodou inteiro, com as três retomadas IDÊNTICAS e só o erro ERR_TUNNEL esperado do sandbox.

## Incremento 103 · 2026-12-21 · v5.3.0 · P18-C-01 (durabilidade e mutabilidade dos objetivos)

- **Antes:** os objetivos tinham escala (curto, médio, longo) e tipo, e a regra de abandono por falhas poupava o longo. Mas nada impedia que outra parte do motor fizesse um objetivo de vida desistir, ser trocado ou mudar de forma sem motivo, e não havia objetivo que valesse enquanto durasse uma condição.
- **O que foi feito:**
  - **`objetivos.js`: durabilidade × mutabilidade.**
    - Durabilidade: momentâneo, temporário, duradouro ou permanente. Mutabilidade: imutável, revisável ou condicional.
    - `classificarObjetivo` deriva as duas da escala, do tipo e da condição (longo → permanente imutável; médio → duradouro revisável; curto → temporário; necessidade → momentâneo; promessa → duradouro condicional; com `validoEnquanto` → condicional). O que for declarado prevalece, e valor desconhecido é recusado.
    - Todo objetivo criado já nasce classificado, e os dois campos ficam quentes na compactação.
  - **Permanente imutável:** a mudança de vontade (abandonado, alterado, substituído) é recusada sem acontecimento transformador. `transicao` devolve null e conta a recusa com a causa alegada.
    - Fracassar ou ficar impossível não é mudar de vontade, então continua valendo.
    - `transformar(g, novo|null, cap, { evento, causa })` é o único caminho: sem causa, nada muda. Com causa, o objetivo é abandonado ou muda de forma, e o transformador fica registrado na transição.
  - **Temporário:** o condicional expira quando `validoEnquanto` fica falso, com causa (`motivoValidade`). O momentâneo declarado (`expiraEm`) expira quando a hora passa.
    - O estado novo, `expirado`, é final e tem narração própria ("A vontade de ficar em casa passou junto com o que a sustentava.").
    - O núcleo, o grafo causal, a consolidação e os arcos passaram a tratá-lo como final.
  - **`metas.js`:** o peso pela durabilidade declarada, para objetivo sem escala, usa os mesmos valores da escala.
  - **`continuidade.objetivosDuraveis`:** contagem por durabilidade e por mutabilidade, recusas, transformações e expirações.
- **Nas obras** (r1, Jujutsu, 24 capítulos): 124 objetivos (105 temporários, 16 duradouros, 2 permanentes, 1 momentâneo). Nenhuma recusa: nenhum caminho do motor tentou mudar um permanente sem causa.
- **Texto:** idêntico nos dois universos (hashes por universo iguais à v5.2; hash do piloto 14b9e2da), porque as regras novas só valem para o que é declarado. **Desempenho:** a memória por estrutura foi de 2,521 MB contra 2,509; o tempo ficou dentro do ruído.
- **Teste:** `tests/agencia/objetivos-duraveis.test.js › durabilidade e mutabilidade dos objetivos`. Verifica:
  - a classificação e as 12 combinações;
  - as três recusas do permanente sem transformador, e que fracassar ou ficar impossível continua valendo;
  - a transformação com evento e causa;
  - que o revisável muda sem transformador;
  - a expiração do condicional e do momentâneo, com narração, e que o permanente condicional também expira;
  - o peso;
  - na obra dos dois universos: tudo classificado, zero recusas.
- **Suíte:** 557 passaram, mais 2 falhas esperadas. **Site:** o teste completo rodou inteiro, com as três retomadas IDÊNTICAS e só o erro ERR_TUNNEL esperado do sandbox.
- **Fecha a macro P12-A** (subtarefa P12-A-01 concluída na v5.2).

## Incremento 102 · 2026-12-21 · v5.2.0 · P12-A-01 (situação = agentes + objetivos + recursos + restrições + conflito)

- **Antes:** `compor` (v4.0) sorteava peças soltas (quem, ação, obstáculo, lugar, consequência) e só aparecia no relatório (`criatividade.ideias`). As cenas do capítulo vinham das listas fixas de cada tipo de capítulo, com a conversa genérica preenchida por quem estivesse à mão.
- **O que foi feito:**
  - **Novo `comporSituacao` em `criatividade.js`.** Ele monta a situação com o que existe na obra agora:
    - **agentes:** o protagonista e um agente vivo com objetivo, vindo de `agentes.paraSituacao`, a nova API com objetivo atual, recursos, relação com G e fonte;
    - **objetivos:** o do outro e o do protagonista;
    - **recursos:** os de cada um;
    - **restrições:** vivo, lugar do universo compatível com a cena e protagonista ferido (não treina; o cuidado vira cura);
    - **conflito:** oposição (hostilidade ou antagonista), disputa (o objetivo do outro tem o protagonista como alvo), divergência (desconfiança) ou cooperação;
    - **informação:** se o protagonista sabe o que o outro quer;
    - **consequências:** as possíveis pelo tipo de conflito.
  - **Tipo de cena:** sai da categoria do objetivo (política → política, engano → segredo, estudo → investigação, ideal → aliança…). Vence a situação válida de maior força dramática: conflito, hostilidade e intensidade da fonte, menos a repetição (o mesmo outro logo em seguida perde força).
  - **No plano, antes de qualquer evento:** em cada capítulo, a primeira conversa genérica do plano vira a cena de uma situação composta, com o tipo de cena e o participante. Assim o invariante "todo evento vem do plano" continua valendo. O sorteio da escolha usa semente própria (`…|situacao|cap`), e a história não depende da linguagem. A pausa fica, porque é o respiro do capítulo. O estado (`SIT`) entra no checkpoint, e o registro sai em `continuidade.situacoesCompostas`.
  - **Experimentos:**
    - a premissa em frase própria (`premissaDaSituacao`: "Geto tinha um plano próprio, atrair Gojo para o seu lado, e Gojo estava no meio dele.") fica em `premissaSituacao`;
    - `semCenasPorSituacao` volta ao plano antigo.
- **Caminho até a versão final:**
  1. **Primeira versão**, que trocava a cena na hora de abri-la, com premissa:
     - A/B: com 24 capítulos, naturalidade −0,24 ± 0,11 (t −2,2). Reprovada.
  2. **Sem premissa, trocando conversa e pausa na hora da cena:**
     - A/B: com 24 capítulos, emocional +0,60 ± 0,22; com 8, neutro.
     - A suíte pegou **9 falhas**:
       - trocar a cena depois do plano quebrava "nenhuma frase gera evento novo" e o determinismo entre sementes de linguagem;
       - também quebrava o estado unificado e a memória por capítulo (9,02 KB/cap, contra o limite de 8,5);
       - trocar a pausa tirava o lugar da reflexão de paralelos.
  3. **Versão final:** a composição passou para o plano, só na conversa.
- **A/B da versão final** (contra a v5.1):
  - **24 capítulos:** emocional **+0,47 ± 0,23 (t +2,0)**, naturalidade −0,17 ± 0,11 (t −1,5), multi −0,017 (t −0,5);
  - **8 capítulos:** multi −0,078 ± 0,060 (t −1,3), naturalidade −0,31 ± 0,19 (t −1,6), diversidade −0,44 ± 0,47;
  - nenhuma queda significativa, mas a naturalidade tende a cair nos dois tamanhos. Fica de olho, e a próxima tarefa de situações deve medir isso;
  - novas linhas de base: I24st3 e D8st3. Hash do piloto: 14b9e2da. O texto mudou nos dois universos.
- **Correções que a mudança expôs:**
  - **Teste do mistério:** só aceitava o plural ("nunca tiveram"), e o motor também escreve "nunca teve". O teste passou a aceitar as duas formas.
  - **Explicação de falsa pista:** se a revisão tirasse a explicação do capítulo, ela continuava contando como narrada. Agora é reconciliada (`cont.explicacoesTiradasNaRevisao`).
- **Achado anterior registrado (não corrigido aqui):** a falsa pista de Severo nas Ilhas de Sal diz "trazer **Gojo** para o lado dele". O objetivo `recrutar` de `enredo.js` usa `PROTAGONISTA_PILOTO`, e aparece no texto quando a explicação é narrada. Foi para LIMITACOES_CONHECIDAS.md.
- **Nas obras:**
  - r1 (Jujutsu): 7 situações em 12 capítulos (Geto, Toji, Kiyoshi, Megumi, Shoko), com aliança, conversa e política.
  - r2 (Ilhas de Sal): 8 situações, com treino para Bento e conversa com Brás.
- **Desempenho:**
  - **Memória por estrutura:** 2,509 MB contra 2,478, dentro do ruído.
  - **Memória por capítulo** (teste BUG-031): 8,21 KB/cap, abaixo do limite de 8,5.
  - **Tempo:** dentro do ruído.
- **Teste:** `tests/integracao/situacoes.test.js › situação = agentes + objetivos + recursos + restrições + conflito`. Verifica:
  - todos os elementos tirados do estado;
  - a cena que muda com o objetivo e com o protagonista ferido;
  - o conflito pela relação;
  - as três restrições que invalidam;
  - a novidade e a premissa;
  - na obra dos dois universos: situações usadas, combinações variadas, elementos completos, o outro no capítulo e os dois experimentos.
- **Suíte (versão final):** 556 passaram, mais 2 falhas esperadas. **Site:** desta vez o teste completo rodou inteiro, sem estourar a memória: todos os passos, com as retomadas IDÊNTICAS e só o erro ERR_TUNNEL esperado do sandbox. A segunda parte, rodada de novo, deu nenhum erro.

## Incremento 101 · 2026-12-21 · v5.1.0 · P18-B-03 (consultas por quê e para quê ligadas ao grafo causal)

- **Antes:** cada ação tinha sua cadeia de motivos (v4.99), mas não havia como perguntar "por que ele fez isso?" a partir de um acontecimento, nem "o que isto motiva?". Toda interferência de agente narrada dizia o motivo ("Kiyoshi queria controlar o herdeiro…"), sempre, inclusive na repetição. Quando a repetição era recusada pelo crítico, o ato sumia do texto.
- **O que foi feito:**
  - **`porques.js` → `criarIndiceDePorques`:** guarda por agente a última cadeia de cada ação e as ligações de cada nó para os de baixo, em objetos simples, limitados pelo número finito de ações e objetivos. Tem duas consultas:
    - `porQue(agente, ação)` devolve a cadeia em níveis, da ação à raiz;
    - `paraQue(agente, nó)` devolve a árvore do que um objetivo, SER ou raiz motiva.
  - **`agentes.js`:** a API ganhou `porQue`, `paraQue` e `porQueEvento(e)`. Este último resolve a entidade do núcleo (`ent_…` → `pers:ID`) para o agente e devolve a cadeia da ação do evento `agir_fora_de_cena`. O índice entra no checkpoint (`PQI`).
  - **`causal.js`:** `criarGrafoCausal(nucleo, { motivos })` ganhou `motivoDe(id)`, e `perguntas(id)` traz `motivo`: o porquê de dentro do agente, ao lado das causas de fora. Sem a ligação, nada é inventado. A obra liga o grafo aos agentes.
  - **Política do narrador (`criarPoliticaDeMotivo`):** revela o motivo na primeira vez que o leitor vê aquele agente agir por aquele motivo, ou numa cena importante, sempre dentro de um limite de proporção (0,5; a primeira vez tem folga até 0,75). Na repetição, usa o subtexto: a mesma interferência sem o porquê, com três formas por tipo, giradas sem sorteio ("Alguém tinha falado com o conselho antes dele, e o nome de Kiyoshi apareceu mais de uma vez."). A política conta só o que foi de fato narrado e informa narradas, explicadas, subtexto, omitidas e proporção em `continuidade.motivosNarrados`. Também pode calar a repetição recente (`janelaSilencio`).
- **A/B do subtexto como padrão** (contra a v5.0):
  - **Subtexto sempre:**
    - com 24 capítulos, nada significativo (diversidade −0,34 ± 0,21);
    - com 8 capítulos, diversidade −0,42 ± 0,13, significativa nas sementes a1 a a24, e neutra nas sementes novas a25 a a48 (−0,05 ± 0,12);
    - a queda vem do efeito borboleta: a interferência que antes era recusada passa a entrar e muda o resto do capítulo.
  - **Calar a repetição por 8 capítulos:** com 8 capítulos, igual ao anterior; com 24, relevância −0,10 ± 0,04.
  - **Calar sempre:** relevância −0,07 ± 0,03.
  - Nenhuma variante passou em "melhorar sem piorar" nos dois tamanhos.
  - **Decisão:** o subtexto fica no experimento `subtextoDeMotivo`. Por padrão, a política só mede (proporção 1,0: tudo explicado, como antes). O texto padrão ficou idêntico à v5.0 nos dois universos.
- **Desempenho:** a memória por estrutura foi de 2,481 MB contra 2,478; o tempo ficou dentro do ruído.
- **Teste:** `tests/agencia/porques.test.js › consultas por quê e para quê ligadas ao grafo causal`. Verifica:
  - por quê em níveis e para quê sem duplicar;
  - o motivo de dentro do agente nas perguntas do grafo causal sobre um `agir_fora_de_cena` real, e nada sem a ligação;
  - a política: primeira vez revela, repetição em subtexto, proporção no limite, cena importante;
  - na obra, o padrão mede (1,0) e o experimento limita, com o subtexto no texto.
- **Suíte:** 555 passaram, mais 2 falhas esperadas. **Site:** em duas partes, pelo mesmo pico de memória no passo v2.1; as duas passaram, com as retomadas de checkpoint IDÊNTICAS e nenhum erro.
- **Fecha a macro P18-B** (REQ-SEC-145).

## Incremento 100 · 2026-12-21 · v5.0.0 · P18-B-02 (níveis SER a AÇÃO para todos os agentes de qualquer universo)

- **Antes:** os perfis motivacionais (desejos, padrões, SER, ferida, crença falsa, arco) eram uma constante `PERFIS` dentro de `motivos.js`, escrita para o elenco do piloto. Qualquer universo com os mesmos ids herdava os perfis do Jujutsu: Bento, mestre de quilha, tinha o SER "formar feiticeiros que sobrevivam". Nas Ilhas de Sal, nenhuma cadeia de porquês passava pelo SER.
- **O que foi feito:**
  - **Perfis viram dados do universo.** Os do piloto saíram de `motivos.js` para `universos/jujutsu/perfis.json`. O pacote aceita `perfis.json` opcional, validado: cada perfil precisa de `desejos` e de ao menos um `ser`, e o arco é positivo, negativo ou plano. `PERFIS` continua exportado para compatibilidade, lido do pacote, em `perfis-piloto.js`. `motivos.js` não tem mais perfil fixo nem termo do piloto.
  - **`gerarPerfil(ficha)`:** quando o universo não declara perfis, o perfil é gerado da ficha, sem sorteio.
    - os adjetivos dos traços dão desejos e padrões (severo dá ordem e disciplina; pragmático dá poupança e contrato);
    - as metas dão desejos e o SER: a meta é o PROJETO e o SER é a identidade por trás dela ("formar navegantes" → "deixar quem ensinou pronto para viver sem ele"), com `serDaMeta` ligando um ao outro;
    - o papel dá ferida, crença falsa, necessidade e arco, em texto próprio e sem gênero, escolhidos pelo nome.
  - **`perfisDoElenco(P, pacote)`:** usa `perfis.json` (quem não está nele fica sem perfil, como figurante), ou o campo `perfil` da ficha, ou o perfil gerado. `criarMotivos`, `criarAgentes` e a obra recebem esses perfis. Sem pacote, `criarAgentes` gera perfis em vez de cair nos do piloto.
  - **`porques.js`:** o SER da cadeia vem primeiro da ligação meta → SER do perfil, depois da categoria.
  - **`agentes.cadeiasDeMotivos`:** ganhou contagem por nível, agentes com SER na cadeia e perfis gerados.
- **Nas obras:** Ilhas de Sal r1 teve 110 cadeias, 0 sem cadeia, níveis ação, sequência, projeto (80), SER (80) e raiz, e 6 de 7 agentes com SER na cadeia; antes, nenhum. O Jujutsu continua com os perfis declarados, nenhum gerado.
- **Texto:** o Jujutsu ficou idêntico (hash por universo 1805e7c1). As Ilhas de Sal mudaram (81008366 → f1082cc3), porque os perfis gerados entram em temas, dilemas e escolhas.
- **A/B** (só a metade das Ilhas muda):
  - 24 capítulos: multi −0,028 ± 0,028 (t −1,0), diálogos −0,16 ± 0,10 (t −1,6), sem nenhuma queda significativa;
  - 8 capítulos: multi +0,005 (t +0,2), tudo dentro do ruído;
  - **aprovado como neutro**, pelo ganho de coerência: as Ilhas deixam de usar os perfis de outro universo;
  - o diálogo nas Ilhas com 24 capítulos fica de olho.
- **Desempenho:** a memória por estrutura foi igual (2,478 MB); o tempo ficou dentro do ruído.
- **Versão maior (5.0.0):** `motivos.js` não exporta mais `PERFIS`, que agora vem de `index.js`/`perfis-piloto.js`, e `criarMotivos` recebe os perfis.
- **Teste:** `tests/agencia/porques.test.js › níveis SER a AÇÃO para todos os agentes de qualquer universo`. Verifica:
  - o código de `motivos.js` sem `PERFIS` nem termos do piloto;
  - os perfis do Jujutsu vindos do pacote;
  - os perfis gerados das Ilhas, determinísticos, com SER, desejos, padrões e arco;
  - `perfis.json` declarado (quem não está nele fica sem perfil) e a validação;
  - a obra das Ilhas com todos os níveis da cadeia e o SER de 3 ou mais agentes, sem termo do piloto;
  - o piloto sem perfis gerados.
- **Suíte:** na primeira rodada, 552 passaram, 2 falharam e houve as 2 falhas esperadas. Os dois testes antigos de `motor.test.js` dependiam do perfil do piloto como padrão (`personalidadeDe(P.A)` e `criarMotivos(P, …)` sem perfis). Agora passam `M.PERFIS` explicitamente, como pede a mudança de API, e passaram reexecutados.
- **Site:** em duas partes, pelo mesmo pico de memória no passo v2.1; as duas passaram, com as retomadas de checkpoint IDÊNTICAS e nenhum erro.

## Incremento 99 · 2026-12-21 · v4.99.0 · P18-B-01 (toda intenção voluntária com cadeia de motivos até a raiz)

- **Antes:** só os objetivos do enredo do protagonista tinham cadeia até o SER (`motivos.cadeia`). As ações e intenções dos agentes tinham fonte e gatilho (v4.97), mas nenhuma cadeia: nada garantia que todo porquê chegasse a uma raiz.
- **O que foi feito:**
  - **Novo módulo `engine/src/porques.js`**, sem estado:
    - **Raízes:** as cinco da seção 145 (valor, identidade, necessidade básica, instinto e pressão externa), com o mapa fonte → raiz. Necessidade dá necessidade básica. Dever, norma e coerção dão pressão externa. Impulso, medo, emoção, hábito e prazer dão instinto. Ideologia, justiça, benevolência e reciprocidade dão valor. O resto dá identidade.
    - **`construirCadeia`:** a cadeia vai de AÇÃO → objetivo (SEQUÊNCIA, se é necessidade do momento; PROJETO, se é meta de vida) → SER (a identidade que o projeto serve, se o perfil a declara e não repete o projeto) → RAIZ (pela fonte, com o gatilho).
    - **`validarCadeia`:** confere a invariante. A cadeia termina numa raiz conhecida, tem de 2 a 6 nós, todos com texto, sem nó repetido (sem ciclos) e sem raiz no meio.
    - **`lerCadeia`:** escreve "ensinar alunos ← formar feiticeiros ← formar feiticeiros que sobrevivam ← instinto: vem fazendo sempre a mesma coisa (ensinar alunos)".
    - **`ligacoesMotivacionais`:** dá as ligações do tipo "motivacao" do grafo causal ("por que"), uma por degrau.
  - **`agentes.js`:** cada ação (`ultimasAcoes[].porque`) e cada intenção escolhida (`criteriosDeAvaliacao.ultimas[].porque`) ganha a cadeia, verificada na hora. O resultado sai em `agentes.cadeiasDeMotivos`: verificadas, sem cadeia, ciclos, profundidade média, contagem por raiz, exemplos e erros. O estado entra no checkpoint.
- **Correção na compulsão (P18-A-03):** a cadeia mostrou que Yaga ensinava "por compulsão" só por repetir todo dia. Agora a compulsão exige ter agido contra o próprio valor (dissonância); rotina longa sozinha é hábito. Um teste novo cobre isso.
- **Nas obras:** r1 (Jujutsu) teve 106 cadeias, 0 sem cadeia, 0 ciclos, profundidade média 2,84, raízes em identidade, instinto, pressão e necessidade. r2 (Ilhas de Sal) teve 100 cadeias, todas válidas.
- **Texto:** idêntico (hash do piloto 51b0f328). **Desempenho:** a memória por estrutura foi de 2,478 MB contra 2,481; o tempo ficou dentro do ruído.
- **Teste:** `tests/agencia/porques.test.js › toda intenção voluntária com cadeia de motivos até a raiz`. Verifica:
  - a raiz de cada fonte;
  - as cadeias de projeto (com SER), de necessidade, de dever e de impulso sem fonte;
  - as cinco recusas da validação;
  - as ligações causais;
  - a invariante em duas obras de universos diferentes: zero sem cadeia, zero ciclos, toda ação com "← raiz: motivo".
- **Suíte:** 553 passaram, mais 2 falhas esperadas. **Site:** em duas partes, pelo mesmo pico de memória no passo v2.1; as duas passaram, com as retomadas de checkpoint IDÊNTICAS e nenhum erro.

## Incremento 98 · 2026-12-20 · v4.98.0 · P18-A-03 (impulso, hábito e compulsão como fontes explícitas)

- **Antes:** o impulso só acendia pelo traço, sem relação com o momento. O hábito dava o gatilho da última ação repetida a qualquer ação: "conviver" saía com "vem fazendo sempre a mesma coisa (atender feridos)". Não havia compulsão, e o crítico psicológico (`criticoPsicologico`) ignorava a fonte.
- **O que foi feito:**
  - **`fontes.js`:**
    - novo gatilho `provocado` para o impulso: ele acende quando o agente acabou de ser abalado ou ferido, na medida da impulsividade ("reagiu na hora ao que acabou de acontecer");
    - novo gatilho `compulsao` para o hábito: é o hábito que continua depois de agir contra o próprio valor, ou que passou muito da conta ("não consegue parar de beber"). Pode passar do hábito comum, até 0,86, e vence no empate;
    - o gatilho de repetição diz qual ação se repete;
    - `fonteDe` ganhou `excluir`, e o novo `ler(fonte)` dá a ativação de uma fonte.
  - **`agentes.js`:**
    - o hábito só explica a ação que está sendo repetida;
    - a ação que já virou hábito e se repete pela terceira vez tem o hábito, ou a compulsão, como fonte explícita, em qualquer categoria (r1: Yaga ensinando os alunos, Shoko atendendo os feridos);
    - cada ação contra um traço forte (enganar sendo honesto, atacar sendo pacífico, arriscar sendo prudente, descansar por hábito sendo disciplinado) passa pelo crítico psicológico, com a fonte como contexto. O resultado sai em `fontesMotivacionais.contraTraco`: aceitas, fora do personagem, explicadas por fonte e as últimas 10 com motivo;
    - o contador `dissonancias` por agente alimenta a compulsão.
  - **`psicologia.js`:** o crítico recebe `contexto.fonte`. A fonte que não delibera (impulso, hábito, compulsão) conta por inteiro, e um pouco mais com o autocontrole gasto, porque passa por cima do traço. A fonte deliberada conta como motivação. O motivo aceito diz qual fonte explicou e o gatilho.
- **O que a obra mostrou:**
  - Nas sementes r1 a r7, as ações contra o traço foram de 0 a 5 por obra, todas de agentes prudentes arriscando (Toji, Brás) por missão (0,41). O crítico as marca como **fora do personagem**: a missão não chega a 0,8 da força do traço.
  - Isso fica registrado, não mexe no texto. É uma pista para a reavaliação contínua (seção 146) e para os critérios decidirem com a fonte.
  - Impulso dominante não apareceu nessas obras, porque não houve personagem impulsivo provocado. O caso é coberto no teste com um agente construído.
- **Texto:** idêntico (hash do piloto 51b0f328). **Desempenho:** a memória por estrutura foi de 2,480 MB contra 2,481; o tempo ficou dentro do ruído.
- **Teste:** `tests/agencia/motivos.test.js › impulso, hábito e compulsão como fontes explícitas`. Verifica:
  - o impulso provocado vira a fonte de uma ação violenta, com gatilho, e é bem mais fraco em quem é calmo;
  - o hábito dá lugar à compulsão;
  - o crítico rejeita a ação arriscada do prudente sem fonte, aceita com o impulso ou a compulsão, e rejeita com um impulso fraco;
  - na obra, as ações por hábito citam a própria ação, e cada ação contra o traço tem fonte, gatilho e motivo.
- **Suíte:** 552 passaram, mais 2 falhas esperadas. **Site:** em duas partes, pelo mesmo pico de memória no passo v2.1; as duas passaram, com as retomadas de checkpoint IDÊNTICAS e nenhum erro.
- **Fecha a macro P18-A** (REQ-SEC-144).

## Incremento 97 · 2026-12-20 · v4.97.0 · P18-A-01 (catálogo de fontes motivacionais com definição operacional)

- **Antes:** o que move cada agente estava espalhado: necessidades em `agentes.js`, os 16 desejos em `motivos.js`, medo e dívida como dimensões de relação. Nenhuma escolha dizia de onde vinha.
- **O que foi feito:**
  - **Novo módulo `engine/src/fontes.js`**, sem estado no módulo e sem sorteio:
    - as 19 fontes da seção 144, em dados: necessidade, desejo, dever, missão, benevolência, reciprocidade, lealdade, honra, justiça, medo, impulso, hábito, coerção, curiosidade, ideologia, emoção, norma, interesse e prazer;
    - cada fonte tem definição, gatilhos, intensidade base com o efeito dos traços, decaimento por capítulo, o que a satisfaz (categorias de objetivo), as categorias que costuma mover e se age sem deliberar (impulso, hábito, emoção, medo, prazer);
    - os 25 sinais (`SINAIS`) leem o estado do agente: necessidades, desejos, valores, papel, metas, relações (medo, dívida, gratidão, rancor, autoridade), feridos, fama, repetição de ações e abalos recentes. Cada um devolve força e gatilho em português ("tem medo de Yaga", "deve algo a Gojo", "acredita em disciplina");
    - `criarFontesAgente` aplica gatilho, decaimento e satisfação num objeto do agente e diz que fonte está por trás de uma escolha. A necessidade responde pelo gatilho da categoria: a vontade de companhia não vem do corpo cansado. A missão move também as metas de vida. Sem nada aceso, a ação ainda tem fonte e gatilho (impulso);
    - `estenderFontes` e `validarFonte`: fontes de universo em `fontes.json`, validadas no pacote (gatilho conhecido, intensidade e decaimento entre 0 e 1).
  - **`agentes.js`:**
    - a cada capítulo, as fontes de cada agente são atualizadas;
    - cumprir um objetivo satisfaz as fontes da categoria;
    - cada escolha (no registro dos critérios) e cada ação (`ultimasAcoes`) levam fonte e gatilho;
    - tudo sai em `agentes.fontesMotivacionais`: o catálogo, as atribuições por fonte, quantas satisfeitas, as ativações e as 3 fontes mais acesas de cada agente;
    - o estado fica no agente, por isso entra no checkpoint;
    - a API ganhou `fonteDe` e `fontesAtivas`.
- **Exemplo (r1, Jujutsu):**
  - Gojo: curiosidade 0,77 ("há algo que não entende"), lealdade 0,75 ("está ligado a Shoko"), necessidade 0,70;
  - Yaga: necessidade, missão e ideologia ("acredita em disciplina");
  - Kiyoshi apaga os rastros por interesse ("quer subir").
- **Defeito pego pelo teste e corrigido:** satisfazer uma fonte com subtipos não apagava o subtipo, e a necessidade continuava respondendo pelo valor antigo.
- **Texto:** idêntico, porque as fontes só registram (hash do piloto 51b0f328). **Desempenho:** a memória por estrutura, de 150 a 300 capítulos, foi de 2,481 MB contra 2,480; o tempo de 12 capítulos ficou dentro do ruído.
- **Teste:** `tests/agencia/motivos.test.js › catálogo de fontes motivacionais com definição operacional`. Verifica:
  - as 19 fontes, cada uma com definição, gatilhos válidos, intensidade, decaimento e satisfação;
  - a intensidade pelos traços (o prudente sente mais medo);
  - o decaimento sem gatilho e a satisfação pelo descanso;
  - o gatilho por categoria e a fonte padrão sem motivo maior (impulso);
  - a extensão e a validação do pacote;
  - que toda ação e toda escolha na obra têm fonte e gatilho;
  - uma fonte de pacote entrando no catálogo da obra.
- **Suíte:** 551 passaram, mais 2 falhas esperadas. **Site:** em duas partes (o mesmo pico de memória no passo v2.1). Até "conflitos" passou; dali ao fim também, com as retomadas de checkpoint (contínua, OPFS e IndexedDB) IDÊNTICAS e nenhum erro.
- **Fecha a macro P18-A?** Não: falta a P18-A-03.

## Incremento 96 · 2026-12-20 · v4.96.0 · P18-A-02 (critérios de avaliação separados das fontes)

- **Antes:** o agente escolhia o objetivo por uma utilidade única, feita de ambição, necessidade estratégica, disciplina e falhas. Não havia como dizer por que uma opção valia a pena, e o que move o agente (fonte) se confundia com como ele julga (critério).
- **O que foi feito:**
  - **Novo módulo `engine/src/criterios.js`**, sem estado:
    - os 12 critérios da seção 144, em dados (nome, definição, peso base, efeito dos traços): custo-benefício, probabilidade de sucesso, risco, urgência, viabilidade, coerência com a identidade, legitimidade moral, custo social e de reputação, oportunidade, custo de oportunidade, reversibilidade e confiança nos envolvidos;
    - `avaliarOpcao(opção, agente)`: cada critério dá uma nota de 0 a 1 e uma explicação ("se der errado, o dano é grande (80%)", "não confia em Caio", "fere o que preza (verdade)"). A nota final é a média pesada, com o que mais pesou a favor e contra;
    - `pesosDoAgente`: o peso vem dos traços (o prudente pesa o risco quatro vezes mais que o ousado);
    - `compararOpcoes`: dá a escolha e o critério que decidiu;
    - `PERFIL_CATEGORIA` e `opcaoDoObjetivo`: transformam um objetivo do simulador em opção;
    - `estenderCriterios`: critérios declarativos de universo, que leem um campo da opção.
  - **Separação das fontes:** nenhum critério lê a fonte. A mesma opção com fonte "medo" ou "dever" recebe as mesmas notas.
  - **`agentes.js`:** cada escolha de objetivo registra as notas dos 12 critérios, o porquê e se a escolha divergiu do que os critérios preferiam (`divergeDosCriterios`, quando decidiu a necessidade urgente ou o compromisso). Os dilemas ganham o campo `criterios`. Tudo isso sai em `agentes.criteriosDeAvaliacao`: avaliações, divergentes, critério decisivo por contagem e as últimas 12. O estado fica no checkpoint (`AVAL`). A API ganhou `avaliar(id, opção)` e `comparar(id, opções)`.
  - **`pacotes.js`:** `criterios.json` opcional no universo, validado (cada critério precisa de `entrada`; o peso tem de ser maior que 0).
- **Texto:** idêntico, porque os critérios só registram (hash do piloto 51b0f328).
- **Experimento `utilidadePorCriterios`:** a utilidade passa a misturar 40% da nota dos critérios. No A/B com 8 capítulos contra D8dr4, multi caiu −0,072 (t −2,0), diversidade −0,64 e naturalidade −0,14. Reprovado: fica como experimento. Os perfis por categoria ainda são grossos demais para decidir sozinhos; falta a fonte motivacional, da P18-A-01, entrar na decisão.
- **Desempenho:** a memória por estrutura, de 150 a 300 capítulos, ficou igual (2,48 MB contra 2,48). O tempo de 12 capítulos ficou dentro do ruído (cerca de 2,0 a 2,4 s nos dois lados).
- **Suíte:** 550 passaram, mais 2 falhas esperadas. **Site:** de novo em duas partes, pelo mesmo pico de memória da v4.95 no passo v2.1. Até "conflitos" passou; dali ao fim também, com retomadas IDÊNTICAS e nenhum erro.
- **Teste:** `tests/agencia/motivos.test.js › critérios de avaliação separados das fontes`. Verifica:
  - os 12 critérios, cada um com nota e explicação;
  - que a fonte não muda nada;
  - os pesos pelos traços e a comparação com o critério decisivo;
  - os critérios de universo e a validação do pacote;
  - o registro na obra e um critério de pacote entrando na avaliação dos agentes.

## Incremento 95 · 2026-12-20 · v4.95.0 · P08-C-02 (dramatização intenção → fala → reação → mudança)

- **Antes:** o ato de fala que mexia na relação (a pauta da cena: acusar, ameaçar, consolar, agradecer…) era aplicado calado no fecho da cena: a relação mudava e a emoção era sentida, mas o leitor não via nem a fala nem a reação. Era o caso da seção 75: "Yaga se ofendeu com uma frase mal colocada e passou o resto do dia sem falar com ele", contado como resultado.
- **O que foi feito** (`obra.js`, `dramatizarAto`):
  - **Fala:** quem fala diz o ato (`DLG.realizar` + voz do personagem). São até três realizações, porque os moldes giram, antes de desistir. A fala leva `ato` e `para` e é registrada na conversa.
  - **Resposta:** a fala que fere pede o par adjacente (acusar → justificar, admitir ou discordar). Quem ouviu responde curto.
  - **Reação:** quem ouviu reage no gesto (fechar a cara, desviar o olhar…). As formas giram pelo uso, e a que diz "não respondeu" fica de fora quando houve resposta.
  - **Mudança:** a relação muda com a causa `conversa: acusar`. A fala que a realizou fica ligada no registro da dramatização (`conversa: acusar · fala: "Você sabia da herança…"`). Não vai para o histórico da relação porque o hash da história não pode depender da semente de linguagem (`determinismo.test.js` pegou isso).
  - **Consequência:** se feriu, a consequência no resto do dia ("Até a noite, Kiyoshi evitou ficar no mesmo cômodo que Gojo.").
  - **Contagem:** em `continuidade.dramatizacao`: dramatizadas, por ato, respostas, sem fala, sem reação, sem consequência, e as últimas 12 com fala, campo, Δ e causa.
  - **O que não vira cena:** o trivial (|Δ| < 1, como concordar).
  - **Experimentos:** `dramatizarTodos` dramatiza também os atos de afeto; `semDramatizacao` volta ao caminho calado; `atoForcado` + `interlocutorForcado` é a sonda do teste, para forçar a ofensa com Yaga.
- **A/B** (contra a v4.94, mesmas sementes):
  - Todos os atos, primeira versão: com 24 capítulos, multi −0,12 (t −3,3); diálogos −0,47 e diversidade −0,46, porque as falas soltas não tinham ato nem resposta e "ficou em silêncio um instante" se repetia.
  - Todos os atos, com ato, resposta e reação sem contradição: com 24 capítulos, multi −0,07 (t −1,9); diálogos −0,32.
  - **Só os que ferem (padrão adotado):** com 24 capítulos, multi 0,00 (t 0,0), diálogos +0,15, sem queda significativa. Com 8 capítulos, multi **+0,079 ± 0,037 (t +2,2)**, diálogos +0,33, diversidade +0,54.
  - O afeto dramatizado repetia as mesmas reações e fica no experimento.
  - Novas linhas de base: I24dr4 e D8dr4. Hash do piloto: 51b0f328.
- **Teste:** `tests/integracao/dramatizacao.test.js › dramatização intenção → fala → reação → mudança`:
  - em três obras, cada ato dramatizado tem fala, a relação muda com |Δ| ≥ 1 e com a causa citando a fala, e o trivial não vira cena;
  - no texto, a fala vem seguida da reação, e a ofensa deixa consequência ou a falta dela é contada;
  - com `dramatizarTodos`, o afeto também vira cena;
  - com `semDramatizacao`, o bloco some;
  - na sonda, a ofensa entre Gojo e Yaga muda a confiança para baixo, com emoção negativa.
- **Suíte:** 549 passaram, mais 2 falhas esperadas. Na primeira rodada, 2 falharam: o determinismo, pela causa com a fala, e o sem-piloto, por um comentário com o nome do protagonista. As duas foram corrigidas e reexecutadas com sucesso. O texto padrão não mudou com a correção (hash 51b0f328).
- **Site:** o teste de ponta a ponta (`testar-site.mjs`) parou três vezes por falta de memória no passo v2.1, a obra de 6 capítulos no Chrome. Medido isoladamente, o Chrome chega a 5,1 GB de pico na v4.95 e a 5,8 GB na v4.94, e o pico do teste inteiro na v4.94 foi de 6,9 GB: é um limite antigo do ambiente (8 GB), não desta mudança. O teste foi rodado em duas partes: até "conflitos" passou; dali ao fim também, com retomadas IDÊNTICAS, checkpoint OPFS e IndexedDB IDÊNTICOS e nenhum erro. Fica registrado para ser tratado (o pico transitório de memória da obra no navegador).
- **Fecha a macro P08-C** (REQ-SEC-075..078).

## Incremento 94 · 2026-12-20 · v4.94.0 · P08-C-01 (decisão mostrar/resumir/omitir por importância)

- **Antes:** o espaço de cada cena era o mesmo: o alvo do capítulo dividido pelo número de cenas. Em 4 obras de 12 capítulos, uma pausa ficava com 363 palavras e um interior com 339, quase o mesmo que uma conversa (372) ou uma proposta (399). Os eventos planejados já eram todos contados (nenhum ficava elíptico), então a decisão que faltava era de duração, não de cobertura.
- **O que foi feito** (`obra.js`):
  - **Importância da cena:** valor de base por tipo (`IMPORTANCIA_TIPO_CENA`: luta e decisão 0,8, ameaça 0,7, portal, proposta e aliança 0,6… interior 0,3, viagem 0,25, pausa 0,2), mais 0,25 se é a cena central do capítulo.
  - **Modo:** a importância decide o modo: mostrar (≥ 0,7), contar (entre 0,35 e 0,7) ou resumir (< 0,35). A decisão vai na quebra de cena (`modo`, `importancia`) e é contada em `continuidade.duracao`.
  - **Redistribuição (experimento `duracaoPorImportancia`):** o espaço do capítulo é redistribuído pelos pesos de cada modo (mostrar 1,3, contar 1, resumir 0,5), e o total se mantém. Com ela, a pausa cai para 265 palavras, o interior para 205 e a viagem para 242, e proposta, ameaça e aliança sobem para 450–500.
- **A/B da redistribuição** (contra a v4.93, mesmas sementes):
  - Pesos 1,3/1/0,5: com 24 capítulos, multi −0,13 ± 0,04 (t −3,2), antiga −0,17 (t −2,4), diálogos −0,80 ± 0,18; com 8 capítulos, multi −0,19 (t −4,0), nova −0,31 (t −2,7), diversidade −1,38.
  - Pesos mais suaves (1,1/1/0,75), com 8 capítulos: nova −0,17, antiga −0,14, sem significância.
  - Só resumir (1/1/0,6), com 8 capítulos: multi −0,10 (t −2,1), naturalidade −0,45.
  - O que o motor sabe escrever numa cena importante não cresce com o espaço extra (as frases de enchimento se repetem), e a cena resumida perde o que a deixava variada. Por isso a redistribuição fica desligada, e no padrão a decisão é só registrada. O texto padrão é idêntico ao da v4.93 (hash do piloto: `2faf5418…`).
- **Teste:** `tests/integracao/dramatizacao.test.js › decisão mostrar/resumir/omitir por importância`:
  - toda cena traz o modo e a importância;
  - no experimento, a cena mostrada tem mais palavras que a contada, e a resumida, menos de dois terços da mostrada;
  - no padrão, a decisão é registrada e a proporção entre resumida e mostrada fica maior (espaço uniforme).
- **Suíte:** 548 testes passam, 2 falhas esperadas.
- **Grafo:** P08-C-01 concluída; a P08-C-02 (dramatização intenção → fala → reação → mudança) fica pronta e fecha a macro P08-C. 417 tarefas, 258 concluídas, 65,5% dos requisitos atendidos.


## Incremento 93 · 2026-12-20 · v4.93.0 · P08-C-03 (plausibilidade pragmática das ações)

- **Antes:** as frases de enchimento combinavam verbo, objeto e causa só pela compatibilidade gramatical, e saíam os três casos que a seção 76 cita: a intenção interrompida por um detalhe do ambiente que não interrompe nada ("Gojo ia soprar a poeira do incenso apagado, mas os telhados tortos pingaram; ficou só na intenção."), o contato com o que está fora do alcance ("Gojo, tateando os telhados.") e o hábito voluntário de uma ação trivial ("ele pisava no tapete de palha sem que ninguém mandasse"). Verificando as frases finais de 6 obras de 12 capítulos, 104 de 8.634 caíam num desses casos, quase todas interrupções sem causa.
- **O que foi feito:**
  - **Verificador** (`engine/src/pragmatica.js`, novo): `verificarPragmatica(texto, meta)` recusa a frase antes de ela entrar, e o produtor tenta outra forma.
    - Contexto espacial (alcance): verbo de contato (tatear, tocar, alisar, segurar, apertar, puxar, cutucar, esfregar, pegar…) cujo complemento, até o "e" seguinte, é o que a mão não alcança (telhados, céu, nuvens, horizonte, estrelas, lua, sol, copas, torres, montanhas, mar…). O olhar e "de longe" não contam como contato.
    - Finalidade e causa da interrupção: em "ia fazer X, mas Y; desistiu…", Y tem de poder interromper: um som súbito (estalou, rangeu, caiu, ecoou), alguém (chamou, chegou, voz, passos, porta), um impedimento (doeu, tropeçou) ou um motivo interno (vontade, coragem, medo). O ambiente contínuo (pingar, brilhar, farfalhar, cheirar, oscilar) não interrompe ninguém.
    - Motivação do hábito: marca de prática voluntária ("sem que ninguém mandasse", "como um ritual", "até cansar", "sempre que podia") só com ação feita de propósito, não com contato trivial (pisar, encostar, esbarrar, respirar).
    - Falas ficam de fora. As recusas ficam contadas por caso (`continuidade.pragmatica`), com um motivo fixo por caso no registro de recusas. Com `experimento.semPragmatica`, nada é verificado.
  - **Efeitos encontrados no caminho** (a suíte pegou os três):
    1. **Memória:** com mais recusas, as formas que entram no lugar instanciam mais objetos, e o inventário dos lugares visitados com frequência (`G.MUNDO.W`) passou a crescer 0,19 KB por capítulo. Antes, um lugar só esfriava (ia para o frio) quando ficava 6 capítulos sem visita. Agora também esfria o que está frio quando o inventário passa de 40 coisas (fora o lugar atual). O crescimento total voltou a 2,75 KB por capítulo (limite: 3).
    2. **Explicação do mistério:** em duas obras de teste, a frase que explica a falsa pista era recusada por repetir um trecho recente, e o motor não tentava a outra forma. Agora, se a forma sorteada repete, tenta a outra, e a explicação é marcada como central (é o pagamento do mistério).
    3. **Teste do fluxo invertido** (amostra fixa de 6 capítulos que compara dois fluxos antigos): passa a desligar a pragmática nos dois lados, para medir só a inversão do fluxo.
  - **Tentativa desfeita:** filtrar a interrupção já na geração (sem "mas" ambiental, ou trocando-o por "ouviu o estalo…") piorou a naturalidade nas obras de 24 capítulos (−0,21 ± 0,10) e a nota multidimensional (t −2,0). Fica só a recusa na entrada da frase.
- **A/B** (v4.92 × v4.93, configuração final, mesmas sementes): o texto muda bastante, porque as frases recusadas puxam outras formas.
  - 24 capítulos (48 obras): nova +0,02 ± 0,09, antiga −0,05 ± 0,07, multi −0,04 ± 0,04, naturalidade −0,16 ± 0,11, coesão −0,06 ± 0,04, −94 palavras.
  - 8 capítulos (48 obras): nova +0,13 ± 0,09, antiga −0,07 ± 0,08, multi −0,03 ± 0,06.
  - Nada é significativo em nenhum dos dois sentidos. O avaliador não enxerga o defeito que a regra corrige (é de sentido, não de forma), então a regra fica ligada, com a ressalva registrada. O hash do piloto muda para `2faf5418…`.
- **Teste:** `tests/integracao/dramatizacao.test.js › plausibilidade pragmática das ações`:
  - os três casos da seção 76 recusados;
  - as versões plausíveis aceitas (interrupção por alguém, por som súbito e por motivo interno; olhar o céu; tocar o muro e olhar o céu; treinar de propósito; costume sem marca voluntária);
  - falas livres;
  - na obra (dois universos): nenhuma frase final cai nos casos, as recusas ficam contadas e o experimento desliga.
- **Suíte:** 547 testes passam, 2 falhas esperadas.
- **Grafo:** P08-C-03 concluída. 417 tarefas, 257 concluídas, 65,5% dos requisitos atendidos (a seção 76 fecha com a macro P08-C, que ainda tem a P08-C-01 e a P08-C-02).


## Incremento 92 · 2026-12-19 · v4.92.0 · P08-C-04 (intensidade retórica com pré-condição)

- **Antes:** a seção 77 já estava quase toda feita desde a v4.61 (BUG-027, `retorica.js`): as sete expressões de importância têm pré-condição, a destacável sai e a não destacável recusa a frase. "Então tudo mudou" pede um desfecho com evento transformador, e "pela primeira vez" pede que o mesmo tipo de evento do mesmo agente não tenha acontecido antes. Faltava uma coisa: a forma relativa, "pela primeira vez em dias/semanas/meses/anos/muito tempo", ficava de fora da verificação. E todas as afirmações de primeira vez que sobram no texto são dessa forma: 35 em 8 obras de 24 capítulos (por exemplo, "Ninguém o seguiu; pela primeira vez em dias, ele respirou fundo.").
- **Caminho:** comecei escrevendo um módulo novo para a seção 77 antes de ver que `retorica.js` já a cobria. Desfiz o módulo, e a mudança ficou como extensão do que existia.
- **O que foi feito** (`engine/src/retorica.js`, `obra.js`):
  - **Pré-condição para a forma relativa** (`primeira_vez_relativa`): a afirmação é a oração que contém a expressão (`clausulaAfirmada`: "ele respirou fundo", não a frase inteira).
    - Ela só se sustenta se nada parecido foi narrado, nem afirmado como primeira vez, dentro da janela que ela mesma declara, em dias da história: dias = 7, semanas = 30, meses = 180, anos = 730, muito tempo = 365 (`JANELA_PRIMEIRA_VEZ`).
    - "Parecido" quer dizer pelo menos 70% das palavras de conteúdo da afirmação (e no mínimo duas) presentes na outra frase.
    - Sem sustentação, a expressão sai e a frase fica: "Ninguém o seguiu; ele respirou fundo."
  - **Histórico retórico** (`criarHistoricoRetorico`): as 1.500 frases narradas mais recentes e as afirmações de primeira vez, cada uma com o dia. Faz parte dos sistemas da obra (vai no checkpoint) e se desliga com `experimento.retoricaLivre`, como o resto da retórica.
- **A/B** (v4.91 × v4.92, mesmas sementes):
  - 24 capítulos: o texto muda em 22 das 48 obras; nova −0,03 ± 0,04, multi +0,01 ± 0,02, relevância +0,06 ± 0,03.
  - 8 capítulos: muda em 8 das 48; nova +0,01 ± 0,01, multi −0,01 ± 0,01.
  - Nada piora de forma significativa. O hash do piloto continua `737dffe2…`.
- **Teste:** `tests/integracao/dramatizacao.test.js › intensidade retórica com pré-condição`:
  - as oito pré-condições (as sete da seção 77 e a forma relativa);
  - "pela primeira vez" contra o histórico de eventos (a destacável sai; a comparação "como quem faz isso pela primeira vez" não conta);
  - a forma relativa dentro e fora da janela, e a mesma afirmação repetida só depois da janela;
  - "então tudo mudou" só com desfecho transformador (falhar não transforma); "finalmente", "o pior ainda estava por vir" e "nunca mais foi o mesmo" com as suas pré-condições;
  - na obra (dois universos): retórica verificada e nenhuma afirmação relativa repetida no mesmo capítulo.
- **Teste antigo atualizado:** `tests/adversariais/defeitos-v4-arquiteturais.test.js › BUG-027 …` listava as sete expressões e agora inclui a forma relativa.
- **Suíte:** 546 testes passam, 2 falhas esperadas (a rodada completa deu 545 + o BUG-027, que passou com o arquivo inteiro depois de atualizado).
- **Grafo:** P08-C-04 concluída. 417 tarefas, 256 concluídas, 65,5% dos requisitos atendidos (o requisito da seção 77 fecha com a macro P08-C).


## Incremento 91 · 2026-12-19 · v4.91.0 · P08-B-02 (progressão temática e informação conhecida/nova)

- **Antes:** o discurso não sabia o que o leitor já conhecia. Um figurante apresentado como "um mensageiro sem brasão" podia voltar como "um mensageiro sem brasão" no mesmo capítulo, como se fosse outro. E a abertura de cena dependia de cada produtor: em 16 obras de 8 capítulos, das 160 aberturas, só 66 diziam quando e 42 diziam onde (9 abriam por uma descrição solta).
- **O que foi feito** (`engine/src/discurso.js`):
  - **Como a frase abre** (`inicioDaFrase`): pelo conhecido (pronome, nome, referente já apresentado), pela moldura (tempo, lugar ou uma moldura anteposta de até quatro palavras antes da vírgula: "Bem cedo,", "Sob a chuva fina,", "Assim que a chuva parou,"), pelo novo ("um X" ainda não apresentado) ou por um definido. Fica contado em `stats.inicios`. Nas obras, as frases que abrem pelo novo ficam abaixo de 3%.
  - **Dado → novo:** os referentes apresentados com artigo indefinido ("um mensageiro sem brasão", "uma serva apressada") ficam conhecidos no capítulo. Se um deles volta a abrir uma frase como "um X", passa a "o X" (`stats.retomadas`). No capítulo seguinte, apresenta-se de novo. Falas não são mexidas.
  - **Transição de cena explícita:** depois de uma quebra, a primeira frase (de transição, descrição ou ação) tem de dizer quando ou onde (marca de tempo, lugar com ou sem preposição, ou moldura anteposta). Se não diz, ganha "Mais tarde," (`stats.transicoesExplicitadas`). Como no incremento anterior, palavra desconhecida no começo (nome de outro universo) cancela a inserção.
  - **Ajustes no caminho:**
    - a primeira lista de marcas de tempo não conhecia "Nos dias seguintes", "No meio da tarde", "Bem cedo" nem "Assim que…", e produzia "Mais tarde, nos dias seguintes…";
    - lugar sem preposição ("atravessou o pátio") não contava como lugar;
    - sumário e avaliação ficaram fora da regra.
  - Com `experimento.semProgressaoTematica`, nada disso acontece.
- **A/B** (v4.90 × v4.91, mesmas sementes):
  - 24 capítulos (48 obras): nova −0,01 ± 0,05; multi +0,03 ± 0,02; emocional +0,18 ± 0,13; diversidade +0,24 ± 0,20.
  - 8 capítulos (48 obras): nova −0,03 ± 0,06; multi −0,03 ± 0,04; diálogos −0,15 ± 0,12.
  - Nada é significativo em nenhum dos dois sentidos. A regra é da especificação e não piora, então fica ligada. O hash do piloto muda para `737dffe2…`.
- **Teste:** `tests/integracao/plano-discursivo.test.js › progressão temática e informação conhecida/nova`:
  - classificação da abertura (incluindo molduras antepostas);
  - referente apresentado volta como definido; vale no capítulo; falas intocadas;
  - transição explícita só quando falta, e não em sumário ou avaliação; nada com palavra desconhecida; experimento desligado;
  - na obra (dois universos): toda abertura de cena diz quando, onde ou quem, e menos de 3% das frases abrem pelo novo.
- **Suíte:** 545 testes passam, 2 falhas esperadas.
- **Grafo:** P08-B-02 concluída, e com ela a macro P08-B (planejamento discursivo) e o requisito da seção 74. 417 tarefas, 255 concluídas, 65,5% dos requisitos atendidos.


## Incremento 90 · 2026-12-19 · v4.90.0 · P08-B-01 (relações retóricas decidem os conectivos)

- **Antes:** o discurso (`discurso.js`) já inferia 16 relações entre frases vizinhas e retirava o conectivo que contradizia a relação conhecida. Mas a relação nunca escolhia conectivo nenhum: o conectivo só existia se o texto do enredo já trouxesse um. E, com a relação desconhecida, qualquer "mas" ficava, mesmo sem contraste nenhum. Em 6 obras de 12 capítulos, havia 154 concessões, 221 consequências e 32 contrastes sem marca.
- **O que foi feito:**
  - **Conectivo que decorre da relação** (`CONECTIVO_DA_RELACAO`): para cada relação, as formas de abertura de frase, as formas de junção entre duas orações e a taxa com que a relação ganha marca (a prosa humana deixa muita relação implícita).
    - Exemplos: causa → " porque " (só na junção, porque "Porque…" solto é fragmento); contraste → "Mas", "Só que", ", mas "; concessão → "Mesmo assim,", "Ainda assim,"; consequência → "Por isso,", "Com isso,", ", e por isso ".
    - Toda forma gerada é reconhecida de volta como expressão da mesma relação (o teste confere a tabela contra `CONECTIVOS`).
  - **Junção pela relação:** `juntar(a, b, { relacao })` usa a junção da relação: "Gojo ficou em silêncio porque não sabia o que responder.", "Gojo tentou de novo, mas o Azul não veio."
  - **Abertura pela relação** (`preparar`, opção `gerar`): a frase com relação conhecida e sem marca pode receber o conectivo dela. Nunca em fala, em frase que já abre com marcador nem quando uma das três anteriores abriu com conectivo. A relação declarada pelo produtor (`meta.relacao`) tem precedência sobre a inferida. Consequência só marca sequelas e consequências, não desfechos.
    - Nome próprio fica com maiúscula. Palavra desconhecida no começo (pode ser nome de outro universo) cancela o conectivo: a primeira versão escrevia "Ainda assim, tomé…", e o avaliador, ao ver o nome em minúscula, deixou de reconhecê-lo e marcou 13 "maiúsculas depois de vírgula" no capítulo (a nota caiu de 95 para 35).
  - **Contraste sem relação é erro:** com a relação desconhecida, "mas", "porém", "só que", "mesmo assim" e os demais contrastivos só ficam se o texto mostra o contraste (uma das duas frases nega e a outra afirma). Senão saem, e o crítico discursivo, que usa a mesma função, os aponta.
- **A/B** (v4.89 × v4.90, mesmas sementes):
  - Padrão: texto idêntico nas 48 obras de 8 capítulos. A regra do contraste não encontrou nenhum caso no texto atual, que não abre frases com contrastivo sem relação. Hash do piloto: `53f77265…`.
  - Conectivo gerado (experimento `conectivoDaRelacao`), com o nome corrigido:
    - 24 capítulos: nova −0,05 ± 0,07; relevância +0,08 ± 0,04; +138 palavras;
    - 8 capítulos: multi −0,05 ± 0,04 e naturalidade −0,26 ± 0,13 (t −2,0);
    - com metade das taxas, naturalidade −0,30 ± 0,15.
  - Por isso a geração fica desligada, e o que vai no padrão é a junção pela relação e a regra do contraste.
- **Teste:** `tests/integracao/plano-discursivo.test.js › relações retóricas decidem os conectivos`:
  - a tabela é coerente com os conectivos reconhecidos; causa só na junção;
  - junção por causa, contraste e consequência; abertura por contraste inferido e concessão;
  - maiúscula de nome e palavra desconhecida; nada de dois seguidos, de fala ou de marcador já presente; taxa;
  - geração desligada por padrão; contraste sem relação retirado, ou mantido quando o texto o prova;
  - relação conhecida decide; na obra, no experimento, conectivos nunca em fala.
- **Suíte:** 544 testes passam, 2 falhas esperadas.
- **Grafo:** P08-B-01 concluída; a P08-B-02 (progressão temática e informação conhecida/nova) fica pronta e fecha a macro P08-B. 417 tarefas, 253 concluídas, 65,0% dos requisitos atendidos.


## Incremento 89 · 2026-12-19 · v4.89.0 · P05-F-03 (eventos transformadores e evolução gradual)

- **Antes:** toda mudança de relação entrava inteira, do tamanho pedido, viesse de uma frase dita numa conversa ou de uma traição. Nada mudava devagar só porque dois personagens conviviam, e nada distinguia o evento que muda uma relação de uma vez dos que a mudam aos poucos.
- **O que foi feito** (`engine/src/agentes.js`):
  - **Evolução gradual:** pelo caminho comum, cada par e dimensão muda no máximo 1,5 por capítulo. O excesso é contido e contado (`evolucao.contidas`). O ponto de partida ("papel inicial") não conta como evolução e entra inteiro.
  - **Convivência:** quem dividiu cena no capítulo anterior, sem hostilidade (< 3) nem medo forte (< 5) entre si, se aproxima devagar: +0,15 de afeto e +0,1 de intimidade por capítulo, cada vez menos perto do máximo, com a causa "convivência". Em 33 capítulos juntos, o afeto vai de 0 a pouco mais de 3.
  - **Eventos transformadores** (`{ transformador: true }`): mudam de uma vez, sem limite, ficam marcados no histórico e deixam **cicatriz**. Por 8 capítulos, o que vai na direção contrária à ferida volta só a 30%.
    - Traição por mentira: quando a mentira é desmascarada, a confiança de quem foi enganado cai pelo menos 4 (ou a confiança que tinha + 2).
    - Traição por ferimento: quem é ferido por alguém em quem confiava (confiança ≥ 3) perde toda essa confiança e mais 3.
  - **Exportação** (`agentes.evolucao`): contidas, transformadores, convivências, cicatrizes acionadas e os últimos eventos transformadores. Com `experimento.semEvolucaoRelacional`, volta o comportamento antigo.
  - Em 3 obras de 24 capítulos: 25 a 34 mudanças contidas, 87 a 107 aproximações por convivência e, na obra em que Kiyoshi mente e é desmascarado, a traição "Kiyoshi mentiu" derruba de uma vez a confiança de Gojo nele.
- **A/B** (v4.88 × v4.89, mesmas sementes): texto idêntico nas 48 obras de 24 capítulos e nas 48 de 8. A relação dos agentes ainda não decide o que é narrado nessas obras; ela muda o estado que a simulação e as próximas etapas leem. O hash do piloto continua `53f77265…`.
- **Testes antigos ajustados:** os dois testes de unidade da P05-F-01 e da P05-F-02 usam mudanças grandes num mesmo capítulo para testar outras coisas (limites, percepção); eles passam a criar os agentes com `evolucaoRelacional: false`. As partes de obra continuam no padrão.
- **Teste:** `tests/integracao/relacoes.test.js › eventos transformadores e evolução gradual`:
  - limite por capítulo, com o excesso contado; traição de uma vez, marcada como transformadora;
  - cicatriz a 30% por 8 capítulos e depois ritmo normal; o ponto de partida inteiro;
  - convivência devagar e com retorno decrescente, e não entre hostis;
  - na obra, traição pela mentira e convivência; no experimento, nada disso.
- **Suíte:** 543 testes passam, 2 falhas esperadas.
- **Grafo:** P05-F-03 concluída, e com ela a macro P05-F (relacionamentos com causa rastreável) e o requisito da seção 51. 417 tarefas, 252 concluídas, 65,0% dos requisitos atendidos.


## Incremento 88 · 2026-12-19 · v4.88.0 · P05-F-02 (percepção da relação diferente da realidade)

- **Antes:** cada agente tinha só a relação real (o que A sente por B). Nada guardava o que A acha que B sente por ele, então não havia como um personagem se enganar sobre outro. A seção 51 pede diferenças entre percepção e realidade.
- **O que foi feito** (`engine/src/agentes.js`):
  - **Relação percebida:** `perc[A][B][dim]` é a estimativa de A para `R[B][A][dim]`, em 8 dimensões sociais (afeto, confiança, respeito, medo, hostilidade, lealdade, admiração, ressentimento). Fica registrada à parte, com causa (`historicoPerc`).
  - **Visibilidade por causa:** quando B muda o que sente por A, a percepção de A se move só pelo que dá para ver:
    - 0,7 do que foi dito ou feito diante dele (conversa, consequência, promessa cumprida ou quebrada, ferimento);
    - 0,5 de gratidão e desaprovação; 0,4 de interferências; 0,3 de admiração e raiva;
    - nada do que é descoberto ou pensado sozinho;
    - dimensões íntimas (ressentimento, inveja, atração, interesse) aparecem a 30% disso;
    - relações de longa data ("papel inicial") são conhecidas a 0,8.
    O que não aparece é contado por causa (`ocultasPorCausa`).
  - **Mentira e revelação:** quem é enganado passa a achar que o mentiroso confia nele (+1,5) e está do lado dele (+1). Quando a mentira é desmascarada, a percepção volta para o valor real, com a causa.
  - **Exportação** (`agentes.percepcao`): mudanças, enganos, correções, as 15 maiores divergências (quem, sobre quem, dimensão, o que acha, o real, a diferença), as últimas percepções e as causas ocultas. Em 6 obras de 24 capítulos, as maiores divergências são dos antagonistas: Kiyoshi, Geto e Toji acham que a hostilidade de Gojo por eles está entre 2 e 4, e ela está em 9 ou 10. A mentira aparece numa delas: Kiyoshi engana Gojo e é desmascarado, e a percepção de Gojo é corrigida.
  - **Ajuste no caminho:** a primeira tabela de visibilidade só reconhecia conversas e consequências. Gratidão, admiração e raiva (as causas das mudanças que vêm das emoções) ficavam todas invisíveis, e a confiança de Gojo em Shoko (10) aparecia para ela como −0,6. Com a visibilidade parcial dessas causas, ela vê 4,9.
- **A/B:** a percepção não entra em nenhuma decisão, então o texto é idêntico nas 48 obras de 24 capítulos e nas 48 de 8; o hash do piloto continua `53f77265…`.
- **Correção junto:** um comentário de linha na exportação dos agentes escondia `ultimasRelacoes` na versão de trabalho. O teste da P05-F-01 pegou isso antes da entrega.
- **Teste:** `tests/integracao/relacoes.test.js › percepção da relação diferente da realidade`:
  - visibilidade por causa e por dimensão;
  - "A acha que B confia nele; B não confia" (a mentira), com as duas versões registradas, cada uma com a sua causa;
  - relação de longa data conhecida; divergências e causas ocultas exportadas;
  - na obra, engano criado pela mentira e corrigido pela revelação, e antagonistas que subestimam a hostilidade do protagonista.
- **Suíte:** 542 testes passam, 2 falhas esperadas.
- **Grafo:** P05-F-02 concluída; a P05-F-03 (eventos transformadores e evolução gradual) fica pronta e fecha a macro P05-F. 417 tarefas, 250 concluídas, 64,6% dos requisitos atendidos.


## Incremento 87 · 2026-12-19 · v4.87.0 · P05-F-01 (dimensões relacionais completas, do afeto à reputação)

- **Antes:** as relações dos agentes tinham 18 das 19 dimensões da seção 51; faltava a **reputação**. A maioria das mudanças passava por `mudarRelacao`, com causa, mas duas eram escritas direto na relação do enredo, sem causa e sem registro: a confiança ganha quando o protagonista cumpria uma promessa (`enredo.js`) e a confiança perdida quando ele descobria uma mentira (`obra.js`). Além disso, o histórico guardava o delta pedido, não o aplicado: perto do limite de ±10, a soma do histórico não batia com o valor.
- **O que foi feito:**
  - **19 dimensões direcionais** (`agentes.js`): `reputacao` entra em `DIMENSOES`. É a fama de B aos olhos de A, então cada um tem a sua.
  - **Atos públicos e fama real:** `AG.reputacao(alvo, delta, causa, cap, testemunhas)` muda sempre a fama real e muda a reputação percebida só em quem viu. Os atos vêm dos eventos:
    - o protagonista vence ou falha numa luta ou num treino diante de testemunhas (+0,3 / −0,2);
    - cumpre uma promessa (+0,5, para quem recebeu a promessa);
    - um mentiroso é desmascarado (−1,5, para quem descobriu e para quem estava na cena; o evento `desmentir` passa a dizer quem mentiu).
  - **Boatos** (`AG.fofocar`): a cada dois capítulos, quem confia em alguém (confiança ≥ 2) puxa um quarto da diferença entre a opinião dele e a sua sobre a fama de um terceiro, no máximo 6 vezes por capítulo e com a causa "ouviu de X sobre Y". Assim percepção e realidade podem divergir: a exportação mostra, para cada um, a fama real, a média percebida, a divergência, os últimos atos e quem pensa o quê.
  - **Cada mudança com causa:** a mudança que chega sem causa é marcada ("sem causa registrada") e contada (`mudancasSemCausa`, zero nas obras). O histórico registra o delta de fato aplicado, e no limite nada é registrado, então a soma do histórico reconstrói cada valor. As duas escritas diretas do enredo passam pelo registro da obra (`registrarRel`), com causa ("Gojo cumpriu a promessa de levar doces da cidade", "descobriu que Kiyoshi tinha mentido"), e a promessa cumprida vira ato público na reputação.
  - **Mesmo efeito de antes:** a primeira versão mandava essas duas mudanças pelo caminho completo (`mudarRel`: derivações nos agentes e cobrança adiada da mágoa). O texto mudou em 6 de 48 obras de 24 capítulos, com naturalidade −0,04 ± 0,02. Como a tarefa é rastrear, não mudar a dinâmica, `registrarRel` aplica o mesmo valor de antes e só registra.
- **A/B** (v4.86 × v4.87, mesmas sementes): texto idêntico em todas as 48 obras de 24 capítulos e nas 48 de 8; o hash do piloto continua `53f77265…`. Com `experimento.relacoesSemCausa`, as duas escritas voltam a ser diretas.
- **Teste:** `tests/integracao/relacoes.test.js › dimensões relacionais completas (afeto a reputação)`:
  - as 19 dimensões, na ordem da seção 51;
  - direcionalidade; causa obrigatória (a ausente é marcada e contada); no limite, nada registrado;
  - a soma do histórico reconstrói cada valor;
  - ato público muda só quem viu; boato com causa e a cada dois capítulos; fama real × percebida com divergência;
  - na obra (dois universos): nenhuma mudança sem causa, atos públicos com causa e promessas cumpridas no registro.
- **Teste antigo atualizado:** `engine/test/motor.test.js › relações em 19 dimensões…` (antes "18 dimensões") esperava 18.
- **Suíte:** 541 testes passam, 2 falhas esperadas (a rodada completa deu 540 + o teste antigo, que passou sozinho depois de atualizado).
- **Grafo:** P05-F-01 concluída; a P05-F-02 (percepção da relação diferente da realidade) fica pronta. 417 tarefas, 249 concluídas, 64,6% dos requisitos atendidos (o requisito da seção 51 fecha com a macro P05-F).


## Incremento 86 · 2026-12-19 · v4.86.0 · P07-F-02 (janela narrativa e alternativas de resolução)

- **Antes:** quando passava a janela de uma preparação, ela virava "abandonada" (ou "expirada") e ficava por isso mesmo: não havia adiamento possível nem outra saída, e nada no texto dizia que aquele fio tinha sido largado. E o que ainda estava aberto quando o livro acabava (em 8 obras de 24 capítulos, 35 preparações: técnicas não dominadas, pistas sem resposta, promessas pendentes) simplesmente sumia.
- **O que foi feito** (`engine/src/narrativa.js` e `obra.js`):
  - **Alternativas por tipo** (`ALTERNATIVAS_PREP`): os caminhos bons continuam com a recuperação (dominar, voltar, cumprir, revelar). Cada tipo diz se a janela pode ser prorrogada e com que estado fecha quando passa:
    - habilidade: adiada para depois;
    - personagem: despedida (não prorroga);
    - promessa: quebrada;
    - pista: arquivada;
    - segredo: mantida;
    - profecia: adiada para depois.
  - **Janela vencida:** se a preparação é relevante (≥ 0,5) e adiável, a janela é prorrogada uma vez (metade dela, no mínimo 4 capítulos). Senão, ou depois da prorrogação, fecha pela alternativa de fechamento e entra na fila para ser dita. A pouco relevante expira registrada, sem fila.
  - **Nunca some calada:** toda saída de "aberta" é registrada (pagamento, recuperação, fechamento ou fim do livro), com contagem por tipo e alternativa e as 40 mais recentes em detalhe. A soma dos registros é igual ao número de preparações. A fila de fechamentos é narrada em até três capítulos; o que passa disso é contado como não narrado.
  - **Fechamentos narrados:** "Gojo entendeu que talvez não visse Shoko tão cedo.", "A promessa de voltar cedo tinha ficado para trás, e Gojo sabia que não ia cumpri-la.", "Gojo guardou o que tinha visto, uma marca de mão queimada na pedra do templo, sem saber ainda o que queria dizer."
  - **Fim do livro** (`encerrarPreparacoes`): o que continua aberto fica registrado como fio em aberto, com o motivo. Os dois mais relevantes são nomeados na última cena. Exemplos: "Ainda havia uma marca de mão queimada na pedra do templo, e Gojo não sabia o que aquilo queria dizer." e "O Repuxo ainda não era dele, mas um dia seria."
  - Com `experimento.semAlternativasPrep`, volta o comportamento antigo.
- **A/B** (v4.85 × v4.86, mesmas sementes e mesmo avaliador):
  - 24 capítulos (48 obras): só o último capítulo muda (em 43 obras), e as notas não se movem (nova −0,001 ± 0,003; multi −0,001 ± 0,001); no último capítulo, nova −0,015 ± 0,06; +13 palavras.
  - 8 capítulos (48 obras): nova +0,010 ± 0,003 (t 2,8), antiga +0,009 ± 0,003 (t 2,6), multi −0,002 ± 0,004.
  - Melhora sem piorar, então fica ligado. O hash do piloto muda para `53f77265…`.
  - Nas obras de teste, nenhuma janela venceu sem pagamento: as recuperações resolvem antes. Prorrogação e fechamento estão cobertos pelo teste e valem para obras longas e universos com mais fios.
- **Teste:** `tests/narratologia/preparacao.test.js › janela narrativa e alternativas de resolução`:
  - alternativas por tipo; a pouco relevante expira; a não adiável fecha; a adiável prorroga uma vez e depois fecha pela alternativa;
  - o caminho bom continua pela recuperação; fila de narração com prazo;
  - fim do livro com motivo; soma dos registros igual ao número de preparações; o caminho antigo no experimento;
  - na obra (dois universos): tudo registrado, nada abandonado em silêncio, fios em aberto só no último capítulo e no máximo dois.
- **Testes antigos atualizados:** `engine/test/motor.test.js › preparação e pagamento: janela, demanda antes de vencer, abandono registrado` esperava "abandonada" para a personagem vencida; agora ela fecha como "despedida" e entra na fila para ser dita, e a lista `abandonadas` da exportação passa a trazer toda preparação que fechou sem pagamento, com o estado. O teste da saga passou do tempo-limite de 120 s: a máquina está mais lenta (a mesma obra leva cerca de 105 s sozinha, tanto na v4.85 quanto na v4.86), e o limite subiu para 300 s.
- **Suíte:** 540 testes passam, 2 falhas esperadas.
- **Grafo:** P07-F-02 concluída, e com ela a macro P07-F (preparação e pagamento com memória persistente) e o requisito da seção 70. 417 tarefas, 248 concluídas, 64,6% dos requisitos atendidos.


## Incremento 85 · 2026-12-19 · v4.85.0 · P07-F-01 (preparações persistentes consultadas na memória)

- **Antes:** as preparações (técnica a dominar, pista, personagem apresentado, promessa, mentira) viviam só no registro do diretor. O pagamento era uma mudança de estado. A seção 70 pede que a recuperação consulte memória persistente, não só o contexto recente, e nada do que foi plantado ficava guardado onde a memória da obra pudesse procurar.
- **O que foi feito:**
  - **Memória do narrador** (`engine/src/preparacoes-memoria.js`, novo): toda preparação com plantio vira um episódio pendente numa memória episódica própria, com o mesmo mecanismo da memória dos personagens (índice BM25, frio, canal de pendências). O episódio guarda a frase do plantio, o capítulo, o dia e o lugar. Pendência não envelhece nem é arquivada; quando o capítulo sai da janela, o texto vai para o frio (com prefixo próprio nas chaves).
  - **Pagamento pela memória:** quando a preparação deixa de estar aberta, o plantio é procurado pelo conteúdo, como qualquer lembrança. Se o ranking não o trouxer, a consulta é direta, pelo índice do episódio. Depois a pendência é resolvida (`MEM.resolverPendente`) e sai do canal obrigatório. A preparação registra por onde a lembrança veio e a idade dela.
  - **Novos na memória (`memoria.js`):** `resolverPendente(dono, idx)` e `episodio(idx)`, que lê do frio se for preciso.
  - **Plantios na obra:** técnica ("o Azul ainda era só um nome que Gojo não sabia usar"), pista ("Gojo tinha encontrado …"), personagem apresentado, promessa ("Gojo tinha prometido …") e mentira ("Kiyoshi tinha garantido que …"). Em duas obras de 24 capítulos: 18 e 21 plantios; 11 e 18 lembrados no pagamento, todos pelo conteúdo, sem nenhuma falha.
  - **Por que uma memória à parte:** a primeira versão gravava os plantios na memória dos personagens. O texto mudou em 23 de 48 obras (as estatísticas globais da busca mudam com os episódios novos, e com elas as lembranças narradas), e a relevância caiu: −0,07 ± 0,03 (t −2,3). Com a memória do narrador separada, o texto padrão sai idêntico à v4.84 nas 48 obras.
  - **Eco do pagamento (experimento `ecoPreparacoes`, desligado):** numa cena quieta até três capítulos depois, o narrador lembra o plantio com o tempo que passou. Exemplos: "Meses antes, o Azul ainda era só um nome que Gojo não sabia usar. Agora era dele." e "Semanas antes, Gojo tinha prometido levar Megumi junto na próxima investigação. E não tinha cumprido."
- **A/B** (v4.84 × v4.85, 24 capítulos, 48 obras):
  - Padrão: texto idêntico nas 48 obras; o hash do piloto continua `9ebd7df1…`.
  - Com o eco: emocional +0,29 ± 0,15 (t 1,9), mas nova −0,09 ± 0,05 e antiga −0,07 ± 0,04 (t ≈ −1,9). Por isso fica desligado.
- **Teste:** `tests/narratologia/preparacao.test.js › preparações persistentes consultadas na memória`:
  - pista plantada no capítulo 1; depois, 999 capítulos com 6 episódios parecidos por capítulo, 40 outras preparações pendentes e janela de memória de 6;
  - o texto do plantio está no frio, e no capítulo 1000 o pagamento o acha pelo conteúdo (idade 999), com capítulo, dia, lugar e frase;
  - a pendência paga sai do canal obrigatório, e a consulta pelo índice funciona quando o conteúdo não basta;
  - na obra (dois universos): plantios lembrados sem falha, o eco só no experimento e o texto padrão igual com ou sem a memória do narrador.
- **Suíte:** 539 testes passam, 2 falhas esperadas (o teste de memória de 300 capítulos continua abaixo dos limites com a memória do narrador).
- **Grafo:** P07-F-01 concluída; a P07-F-02 (janela narrativa e alternativas de resolução) fica pronta e fecha a macro P07-F. 417 tarefas, 246 concluídas, 64,1% dos requisitos atendidos.

## Incremento 84 · 2026-12-19 · v4.84.0 · P07-G-02 (paralelismos e contrastes entre arcos)

- **Antes:** cada arco era acompanhado sozinho. Nada notava que conquistar a confiança de Yaga e a de Shoko tinham a mesma forma, nem que o conselheiro tentou e perdeu pelo mesmo caminho em que o protagonista ganhou.
- **O que foi feito** (`engine/src/paralelos.js`, novo):
  - **Forma do arco:** a sequência das fases por que o arco passou, reduzida a seis passos (abertura, tentativas, aperto, crise, momento decisivo, fecho), mais o desfecho (conseguiu, perdeu, aberto). A semelhança entre duas formas é 1 − distância de edição / maior comprimento.
  - **Três relações:** *eco* (mesmo dono, mesmo tipo ou tema, forma parecida, mesmo desfecho), *espelho* (donos diferentes, o resto igual) e *contraste* (mesmo tipo ou tema, começo parecido, desfechos opostos). Arcos com menos de três passos não entram. Cada par leva as razões ("mesmo tipo: relacional; mesmo tema; forma ADEXF+ × AXF+ (0,6)") e uma força para ordenar.
  - **Na obra:** a detecção roda no fim de cada capítulo e vai para `obra.paralelos` (pares, contagem por tipo). Ela não muda o texto. Em 12 obras de 24 capítulos, saíram 49 pares: 46 ecos (quase sempre as confianças conquistadas, que tocam o tema) e 3 contrastes. Nenhum espelho, porque os arcos dos outros personagens raramente passam de dois passos.
  - **Reflexão do protagonista (experimento `reflexaoParalelos`, desligado):** quando um arco do protagonista tem desfecho e rima com outro já decidido, ele percebe uma vez, numa cena quieta, no máximo a cada quatro capítulos e com cada arco em uma só. Exemplo: "Gojo se deu conta de que conquistar a confiança de Megumi e a de Yaga tinham sido, no fundo, a mesma história: o começo desconfiado, o momento em que tudo se decidiu e, por fim, o acerto." No contraste: "Tomé tinha conseguido expor o conselheiro Anselmo diante do conselho; Anselmo, não, embora tivesse tentado controlar o herdeiro e, com ele, a casa pelo mesmo caminho."
  - **Correção no caminho:** a primeira versão só enfileirava o par no capítulo em que ele era detectado, e quase nunca havia reflexão (1 em 12 obras). Agora o arco espera ter forma (três passos) e, quando tem desfecho, procura o par mais forte com outro arco já decidido: 5 reflexões em 12 obras.
- **A/B** (v4.83 × v4.84, 24 capítulos, 48 obras):
  - Padrão: texto idêntico (o hash do piloto continua `9ebd7df1…`; uma obra de 24 capítulos conferida nota por nota).
  - Com a reflexão: o texto muda em 18 obras; nova −0,032 ± 0,029, antiga +0,012, multi −0,007, relevância −0,03 ± 0,02, coesão +0,01. Nada é significativo, mas nada melhora, então a reflexão fica desligada, como manda o rollback da tarefa.
- **Teste:** `tests/narratologia/temas.test.js › paralelismos e contrastes entre arcos`:
  - forma e semelhança;
  - eco, espelho e contraste detectados, e nada entre arcos sem relação ou curtos demais;
  - títulos juntados ("a de Yaga");
  - fila, espaçamento e um arco por reflexão;
  - na obra, nos dois universos: pares detectados sem mudar o texto, e, no experimento, reflexões sem repetir arco.
- **Suíte:** 538 testes passam, 2 falhas esperadas. A primeira rodada pegou um estouro de memória: a fila de reflexões crescia mesmo com a reflexão desligada, guardando arcos inteiros (0,50 KB por capítulo; o limite por estrutura é 0,5). Agora a fila só existe no experimento e guarda o mínimo; os pares ficam numa janela de 60, e os planos do tema, numa de 12, com os totais acumulados.
- **Grafo:** P07-G-02 concluída, e com ela a macro P07-G (temas, motivos e símbolos). A seção 71 (REQ-SEC-071) fica atendida. 417 tarefas, 245 concluídas, 64,1% dos requisitos atendidos.

## Incremento 83 · 2026-12-18 · v4.83.0 · P07-G-01 (tema principal e motivos influenciam escolhas)

- **Antes:** o motor não tinha tema. O "tema da cena" era só o assunto das falas (clã, poder, perigo, futuro, amizade), e nada ligava a história a um eixo de valor. A transformação do protagonista (a crença falsa enfraquecendo) existia, mas nenhuma escolha de plano ou de pensamento a levava em conta.
- **O que foi feito** (`engine/src/temas.js`, novo):
  - **Tema como eixo de valor:** catálogo de seis temas (confiança, liberdade, poder, proteção, verdade, pertencimento). Cada um tem dois polos, a afinidade de cada tipo de cena, os assuntos de pensamento alinhados, as pistas no perfil e motivos recorrentes.
  - **De onde vem o tema:** do manifesto do universo (campo opcional `temas: { principal, secundarios }`) ou do perfil do protagonista, pontuado pela necessidade (peso 3), mentira (2), ferida (1), nível SER (1) e padrões morais. No piloto e nas Ilhas de Sal sai **confiança** (solidão → confiança), com liberdade e poder como secundários.
  - **No plano do capítulo:** quando o tema principal fica dois capítulos sem cena alinhada, o planejador ganha o método `tema: <cena>`, que troca uma cena de enchimento pela cena alinhada (bônus 2 × fome × afinidade). O método disputa com os outros e não é obrigado a vencer. Entre as cenas alinhadas, a que o tema pediu menos vezes vem primeiro. Em 8 obras de 24 capítulos, o método venceu 16 vezes (2 por obra), e os capítulos com cena do tema passaram de 55 para 70 de 192.
  - **No pensamento:** entre os assuntos de um pensamento interior, o alinhado ganha mais uma cópia na lista sorteada, sem tirar os outros. 17% dos pensamentos interiores passam a ser do tema (antes, 0%).
  - **Sem menção forçada:** sem fome não há método; a palavra do tema não se multiplica (o teste compara com a obra sem tema); a obra exporta `temas` (principal, secundários, origem, capítulos com cena do tema, métodos e pensamentos).
  - **Motivos recorrentes (experimento `motivoTema`, desligado):** uma imagem concreta do tema volta de tempos em tempos (no máximo uma por capítulo, três capítulos de intervalo, circulando entre as imagens, só em cena quieta: interior, pausa ou viagem). O polo segue a crença falsa do protagonista: enquanto ela é forte, "Gojo passou a tranca na porta antes de se deitar"; quando enfraquece, "Gojo não passou a tranca na porta; se alguém precisasse, que entrasse". O motivo mostra e não nomeia o tema.
- **A/B** (v4.82 publicada × v4.83; mesmas sementes e mesmo avaliador):
  - 24 capítulos (48 obras), configuração final (plano + pensamento): nova +0,188 ± 0,089 (t 2,11), antiga +0,152 ± 0,065 (t 2,35), multi +0,055 ± 0,041; relevância +0,11, diálogos +0,24, naturalidade +0,18; coesão 0,00. Diversidade −0,29 ± 0,32, sem significância.
  - A primeira versão do método pedia sempre a mesma cena (aliança): multi +0,037, mas coesão −0,08 ± 0,03, concentrada nos capítulos do método (−0,24). Com o rodízio entre as cenas alinhadas, a coesão voltou a −0,02 ± 0,03 e a multi subiu para +0,060 (t 2,05).
  - Motivos ligados (sobre a configuração final): emocional +0,36 ± 0,17 (t 2,1), mas nova −0,09, antiga −0,09, diálogos −0,20 e relevância −0,09, sem significância. Fora das conversas, os diálogos melhoram, mas nova e antiga continuam caindo. Por isso ficam desligados.
  - 8 capítulos (48 obras): o texto muda em todas (o pensamento alinhado aparece desde o capítulo 1), e nenhuma nota muda de forma significativa (multi +0,032 ± 0,067).
  - O hash do piloto muda: `9ebd7df1…` (antes `67fa8349…`). Com `experimento.semTema`, a obra sai como na v4.82.
- **Teste:** `tests/narratologia/temas.test.js › tema principal e motivos influenciam escolhas sem menção forçada` (tema pelo perfil ou pelo manifesto; fome e sugestão; o método do tema vence o do arco e entra no plano; peso no pensamento; motivo espaçado, por cena, pelo polo da crença, sem repetir frase) e `› na obra: o tema aparece pelas escolhas, não por repetição` (dois universos: nem todo capítulo trabalha o tema; a palavra do tema não se multiplica; motivos espaçados e sem nomear o tema; pensamentos alinhados são minoria; motivos desligados por padrão; sem o tema, nada muda).
- **Suíte:** 537 testes passam, 2 falhas esperadas.
- **Grafo:** P07-G-01 concluída (a P07-G-02, paralelismos e contrastes entre arcos, fica pronta). 417 tarefas, 243 concluídas, 63,6% dos requisitos atendidos (o requisito da seção 71 só fecha com a P07-G-02).

## Incremento 82 · 2026-12-18 · v4.82.0 · P07-E-02 (mistério com verdade oculta, pistas e falsas pistas justificáveis)

- **Antes:** os mistérios do diretor já tinham verdade oculta, pistas verdadeiras, evidências ambíguas e a hipótese do leitor. As revelações eram consistentes (em 12 obras, 23 mistérios, nenhum revelado antes de todas as pistas), mas só por convenção de quem chamava `revelar`.
  - As falsas pistas ficavam sem explicação: 54 evidências apontando para inocentes, que levaram a 18 hipóteses erradas do leitor.
  - Exemplo: os recados de Geto fizeram o leitor desconfiar dele, e nada contava por que ele andava mandando recados.
- **O que foi feito:**
  - **Revelação com portão:** `NI.revelar` recusa, e registra em `revelacoesRecusadas`, enquanto faltar pista verdadeira narrada antes do capítulo. Nenhum caminho do código revela cedo.
  - **Falsa pista com explicação:** `NI.evidencia(..., explicacao)`; a evidência que aponta para quem não é a verdade é marcada `falsa` e guarda a explicação verdadeira. Na obra, ela nasce com o objetivo do personagem ("Geto só queria trazer Gojo para o lado dele").
  - **Na revelação:** o diretor agrupa as falsas pistas por inocente (`explicacoes`, com `semExplicacao` contando as que não têm), e a obra narra até duas, as dos inocentes que mais pareceram culpados. Exemplo: "Agora as outras peças também se encaixavam: Geto só queria trazer Gojo para o lado dele; os sinais que pareciam apontar para Geto nunca tiveram a ver com quem pagou o assassino." Nas Ilhas de Sal sai com os nomes do universo (Severo, Tomé).
  - **Organização:** as duas revelações do mandante (no meio e no fim do capítulo) passaram a usar uma função só (`revelarMandante`).
- **A/B** (v4.81 publicada × v4.82; mesmas sementes e mesmo avaliador):
  - 24 capítulos (48 obras): multi +0,020 ± 0,009 (t 2,24); coesão +0,04 ± 0,02 e emocional +0,08 ± 0,04 (t ≈ 2); nova +0,019 e antiga +0,004, sem significância; 43 palavras a mais. Nenhuma dimensão cai.
  - O texto muda em 33 das 48 obras (as que chegam à revelação).
  - 8 capítulos: texto idêntico.
  - Com `experimento.semExplicarFalsas`, a revelação não conta o porquê.
- **Teste:** `tests/narratologia/misterios.test.js › mistério com verdade oculta, pistas e falsas pistas justificáveis`.
  - Verdade oculta até a revelação; a falsa pista engana o leitor de forma justa e guarda a explicação.
  - A revelação é recusada com uma pista faltando e aceita com todas; as explicações vêm agrupadas por inocente, e a falsa pista sem explicação fica contada; não revela duas vezes.
  - Na obra (3 sementes, 2 universos): a revelação é consistente e vem depois de todas as pistas, toda falsa pista do mandante tem explicação, e a explicação aparece no texto.
- **Teste antigo atualizado:** `engine/test/motor.test.js` (v3.3) esperava que a revelação sem pista acontecesse e fosse marcada inconsistente; agora ela é recusada, e o teste confere a recusa e que revelar o suspeito errado, com as pistas narradas, continua inconsistente.
- **Suíte:** 535 testes passam, 2 falhas esperadas.
- **Grafo:** P07-E-02 concluída, e com ela a macro P07-E (mistérios e perguntas narrativas persistentes). 417 tarefas, 242 concluídas, 63,6% dos requisitos atendidos.
- **Também nesta versão:** o grafo inteiro passou a ser gerado em Markdown (`tools/desenvolvimento/gerar-grafo-markdown.mjs` → `docs/desenvolvimento/GRAFO_TAREFAS.md`). Saem todas as 417 tarefas com checkbox e todos os campos, os 206 requisitos, as invariantes, o catálogo de defeitos e o histórico de alterações (notas, conclusões por data, reavaliações e decisões). `gerar-grafo-visual.mjs` chama esse gerador.
- **Limites:**
  - só o mistério do mandante e os das mentiras passam pelo diretor; as explicações automáticas usam o objetivo do personagem que deixou a falsa pista, e uma falsa pista vinda de outra fonte (um rumor) precisa trazer a sua;
  - "pistas suficientes" é "todas as pistas verdadeiras"; mistérios com pistas redundantes poderiam revelar antes, com um critério de dedução possível (a hipótese do leitor já apontando a verdade).

## Incremento 81 · 2026-12-18 · v4.81.0 · P07-E-01 (perguntas narrativas com todos os campos da seção 67)

- **O que foi feito:** `engine/src/perguntas-narrativas.js` é um registro de perguntas narrativas persistentes, em várias escalas, a partir do que a história já sustenta.
  - **Arco:** cada arco aberto vira "X vai conseguir Y?" (tipo resultado; escala volume, arco ou subarco).
  - **Mistério:** cada mistério do diretor vira a pergunta dele (tipo identidade).
  - **Pendência:** cada pendência de cena vira a pergunta da tentativa que falhou (escala cena; depende do arco).
- **Campos** (`CAMPOS_PERGUNTA`):
  - id, tipo, origem (capítulo, fonte, referência);
  - importância (tamanho do arco × valor do objetivo);
  - estado (aberta, progredindo, escalada, estagnada, adiada, resolvida, perdida, abandonada);
  - idade e última progressão;
  - expectativa gerada (o que o leitor espera, do modelo da P07-D-01) e hipóteses (resultados com probabilidade; num mistério, os suspeitos com o peso que o leitor dá);
  - dependências (arco pai e filhos);
  - evidências (tentativas e seus resultados; pistas narradas);
  - condições de resolução, impacto e arcos relacionados.
- **Contra a acumulação sem evolução:** a pergunta de arco ou mistério parada além do limite da escala (`LIMITE_ESTAGNACAO`: volume 12, arco 10, subarco 8, mistério 8 capítulos) é **escalada**, no máximo uma vez a cada 4 capítulos e 3 vezes:
  - **objetivo do protagonista:** ganha +1,5 de prioridade, e o diretor pede uma cena que o persiga (investigação, conversa, política, luta, treino, interior, ameaça, conforme o tipo do arco);
  - **objetivo de outro personagem:** ele avança quando o dono age ou fala em cena, e escalá-lo é pedir uma conversa com o dono;
  - **mistério:** pede uma investigação;
  - **resolução:** o subarco que segue parado depois de duas escaladas é **resolvido**. O objetivo é encerrado como abandonado, a história narra a transição, e as perguntas dele se fecham.
  - Pausas dentro do limite continuam permitidas (P07-A-03).
- **Primeiras versões, medidas e corrigidas:** subir a prioridade não fazia nada pelas perguntas dos antagonistas, porque a escolha de capítulo só olha os objetivos do protagonista, e eles nem apareciam em cena. Contar as ações deles como progresso e trazê-los para uma conversa fez sumir o grupo "escalada duas vezes e ainda parada" (12 em 12 obras).
- **Medido** (12 obras de 24 capítulos): perguntas de arco paradas há 8 capítulos ou mais caíram de 20 para 11. Perguntas abertas no fim: 9,3 por obra (8,1 sem a gestão; as cenas pedidas criam pendências novas). 40 capítulos ficam com 6 a 8 abertas.
- **Peso dos pedidos:** o pedido de cena de uma pergunta parada pesa 0,5 no planejador (bônus 1 em vez de 2). Com peso 1, ele passava por cima do encaixe no ritmo e piorava o controle de tensão nas sementes do piloto (distância 1,269 → 1,308); uma pergunta parada é menos urgente que uma preparação vencendo. Peso 0,25 não melhorou mais.
- **A/B** (v4.80 publicada × v4.81; 24 capítulos, 48 obras):
  - texto: nova −0,001, antiga −0,028, multi −0,047 (t −1,51); diálogos −0,13 ± 0,12, emocional −0,12 ± 0,18, diversidade −0,26 ± 0,22. Nada significativo;
  - perguntas paradas há 8 capítulos ou mais no fim: 2,31 → 2,06 por obra (t −1,55; inclui as pendências adiadas, que são pausas legítimas);
  - o controle de ritmo novo continua melhor que o antigo com a gestão ligada (distância 0,156 → 0,148, t −3,03);
  - 8 capítulos: texto idêntico (nenhuma pergunta passa do limite tão cedo);
  - com `experimento.semGestaoPerguntas`, o texto é idêntico ao da v4.80.
- **Teste da P07-C-01 revisto:** a comparação "controle novo × antigo" usava 4 sementes de um universo só, e a diferença ficava no nível do ruído (com a gestão, invertia). Ela passou a usar 6 sementes × 2 universos, como o A/B. A regra "sem oscilar" passou a olhar a direção (subir × baixar, descansar, descomprimir, aliviar): descompressão seguida de descanso não é oscilação.
- **Grafo:** P07-E-01 concluída (falta a P07-E-02 para fechar a macro). 417 tarefas, 240 concluídas, 62,6% dos requisitos atendidos.
- **Teste:** `tests/narratologia/misterios.test.js › perguntas narrativas com todos os campos da seção 67`.
  - Arco parado: é escalado no limite, espera 4 capítulos e volta a progredir quando anda; todos os campos estão preenchidos.
  - Subarco: duas escaladas e depois uma resolução, sem repetir o pedido.
  - Antagonista: avança quando age e, parado, ganha uma conversa.
  - Mistério: hipóteses com o que o leitor pensa, evidências e resolução na revelação.
  - Na obra: três ou mais escalas, todos os campos, nenhuma pergunta muito parada sem escalada, abertas limitadas.
- **Limites:**
  - personagens que não podem vir conversar (mortos, ausentes por enredo) seguem com a pergunta parada depois de três escaladas (8 em 12 obras);
  - a resolução por abandono só vale para subarcos; arcos maiores parados dependem de o enredo produzir o desfecho;
  - os campos "impacto" e "condições de resolução" são descritivos (texto); ainda não são condições verificáveis pelo núcleo.

## Incremento 80 · 2026-12-18 · v4.80.0 · P07-D-02 (improbabilidade sem plausibilidade não é recompensada)

- **O que foi feito:**
  - **Plausibilidade graduada** (`plausibilidadeResultado`, em `leitor-informacional.js`): para o resultado de uma tentativa, ela soma a sustentação no mundo (a probabilidade do resultado na distribuição que o próprio estado usou para sortear, dividida pela do mais provável) com a preparação.
    - Uma falha está preparada quando há inimigo presente, ferimento, ou o arco está em complicação, escalada ou crise.
    - Um sucesso está preparado quando há aliado presente, ou o arco está em desenvolvimento ou clímax.
    - Fórmula: 0,15 + 0,85 × razão + 0,3 se preparado, até 1.
  - **Veto antes de entrar na história:** o enredo consulta o modelo do leitor depois de sortear o resultado (`opcoes.vetarResultado` em `enredo.js`, ligado a `LI.avaliarResultado`). É absurdo o resultado com surpresa ≥ 3 bits (o leitor dava P ≤ 1/8) **e** plausibilidade < 0,35. Ele é rejeitado e trocado pelo resultado mais plausível no estado do mundo; cada veto fica em `leitorInformacional.vetos`, com bits, plausibilidade, substituto e motivo.
  - **O que não é vetado:** o raro preparado pela história (reviravolta legítima) e o raro que o leitor já temia (pouca surpresa). O veto é contra o absurdo, não contra o improvável.
  - **Sem recompensa:** a surpresa que conta para o diretor é bits × plausibilidade graduada (antes, 1 ou 0,4). A mesma improbabilidade sem sustentação vale menos.
- **Medido:** 2,2 vetos por obra de 24 capítulos (41 de 48 obras; no máximo 5). Os vetados foram quase sempre "não, e pior" num arco que vinha dando certo, sem inimigo, ferimento ou complicação que o justificasse.
- **A/B** (v4.79 publicada × v4.80; mesmas sementes e mesmo avaliador):
  - 24 capítulos (48 obras): nova −0,041 (t −0,51), antiga −0,014, multi −0,002; emocional −0,31 ± 0,19, diversidade +0,40 ± 0,27. Nada significativo.
  - 8 capítulos (48 obras): nova −0,033, antiga −0,010, multi −0,010. Nada significativo.
  - Os avaliadores automáticos não olham a causalidade. O ganho está nos 2,2 resultados absurdos por obra que deixaram de entrar.
- **Grafo:** P07-D-02 concluída, e com ela a macro P07-D (suspense, curiosidade e surpresa informacionais). 417 tarefas, 239 concluídas, 62,6% dos requisitos atendidos.
- **Texto:** muda (o hash do piloto passa a `67fa8349…`). Com `experimento.semVetoAbsurdo`, o texto é idêntico ao da v4.79 (`3686ada4…`).
- **Teste:** `tests/narratologia/suspense.test.js › improbabilidade sem plausibilidade não é recompensada`.
  - Plausibilidade graduada, com a preparação somando; o absurdo exige surpresa alta e plausibilidade baixa ao mesmo tempo.
  - O resultado absurdo é vetado e trocado pelo mais plausível, com motivo; o mesmo resultado preparado é aceito; o raro que o leitor temia é aceito.
  - A mesma improbabilidade rende menos surpresa ao diretor sem sustentação.
  - Na obra: há vetos, todos absurdos; nenhum resultado aceito é absurdo; sem o veto, não há vetos.
- **Limites:**
  - a preparação usa sinais simples do estado (inimigo, ferimento, fase do arco, aliado); preparações narradas de longo prazo (uma ameaça plantada capítulos antes) ainda não contam;
  - o veto vale para os resultados das tentativas do enredo principal; as cenas da saga e os eventos de fora de cena ainda não passam por ele.

## Incremento 79 · 2026-12-18 · v4.79.0 · P07-D-01 (suspense, curiosidade e surpresa como medidas separadas)

- **O que foi feito:** `engine/src/leitor-informacional.js`, um modelo do que o leitor espera, com as medidas informacionais da seção 66.
  - **Previsão:** para cada tentativa de um arco, o leitor espera um resultado (sim, sim mas, não, não e pior) por uma distribuição que junta a fase do arco (`EXPECTATIVA_FASE`: na crise espera-se o pior; no clímax, a vitória fica mais provável) e o que ele já viu acontecer naquele arco (contagens de Dirichlet; a expectativa da fase vale 4 tentativas). Ele prevê com o que sabia ao fim do capítulo anterior.
  - **Surpresa** = −log₂ P(acontecimento | expectativa), calculada antes de atualizar a crença; para uma revelação, a aposta do leitor no suspeito revelado (os pesos que as pistas narradas deram); para um desmentido, 2 bits. Cada surpresa vem com a plausibilidade causal (com causa 1, sem causa 0,4); a surpresa do trecho é a maior bruta × plausibilidade. O absurdo não é premiado (rejeitá-lo é a P07-D-02).
  - **Suspense** = 1 − e^(−Σ w·H/2,5), com H a entropia binária (bits) do sucesso de cada arco ativo e w = tamanho do arco (volume 1,5; arco 1; subarco 0,6) × proximidade da resolução (crise e escalada 1; estabelecimento 0,3). Cresce com o que está em jogo e perto de se decidir; um arco cujo desfecho o leitor dá como certo pesa pouco.
  - **Curiosidade** = 1 − e^(−bits/2), com os bits = entropia das explicações (suspeitos de cada mistério aberto e já apresentado) + metade da entropia das perguntas de CONHECIMENTO (cenas de investigação, segredo, percepção, ou perguntas do tipo descobrir, achar, quem, por que, onde). "Vai conseguir?" é suspense, não curiosidade.
  - **Entropia das perguntas abertas:** registrada à parte, com todas as perguntas.
  - **No diretor:** as três dimensões (P07-B-01) passam a vir do modelo (a surpresa da cena, das tentativas da cena). As fórmulas antigas ficam como reserva.
  - **Saída:** `obra.leitorInformacional`, com cada surpresa (tipo, resultado, fase, p, bits, plausibilidade), a incerteza de cada arco e cada mistério. Janela de 60 capítulos, no checkpoint.
- **Medido** (24 capítulos):
  - surpresa média de 2,0 bits por acontecimento (82 numa obra jujutsu);
  - exemplo: um "não, e pior" num arco em desenvolvimento que só tinha dado certo: P = 0,05, 4,2 bits;
  - suspense médio de 0,60 a 0,70 (desvio de 0,11 a 0,16); curiosidade de 0,47 a 0,50 (desvio de 0,15 a 0,21); surpresa de 0,62 a 0,67 (desvio de 0,10 a 0,12).
- **As três são separadas:** em 12 obras, as variações de um capítulo para o outro quase não andam juntas (suspense × curiosidade 0,21; suspense × surpresa 0,16; curiosidade × surpresa −0,01). O nível do suspense e o da curiosidade se correlacionam (0,67) porque os dois sobem enquanto a história se abre nos primeiros capítulos (mais arcos, mistérios apresentados).
  - Primeira versão descartada: com o suspense como média das entropias, ele ficava quase constante (0,95 ± 0,03). Com a curiosidade usando todas as perguntas, ela andava junto do suspense (0,87).
- **Grafo:** P07-D-01 concluída (falta a P07-D-02 para fechar a macro). 417 tarefas, 237 concluídas, 62,1% dos requisitos atendidos.
- **Texto:** inalterado (hash do piloto `3686ada4…`). O controle de ritmo usa a tensão, não estas três. A/B não se aplica.
- **Teste:** `tests/narratologia/suspense.test.js › suspense, curiosidade e surpresa como medidas separadas`.
  - Fórmulas de entropia e surpresa; o leitor espera o pior na crise e aprende com o arco; a reviravolta depois de uma sequência de vitórias rende mais bits; sem causa, a plausibilidade cai para 0,4.
  - Revelar o suspeito em que o leitor não apostava surpreende mais; o suspense cresce com a proximidade, o tamanho e o número de arcos, e cai quando o desfecho parece certo.
  - A curiosidade é a entropia das explicações, cai com pistas que concentram a suspeita e some com o mistério revelado; a pergunta de resultado entra na entropia das perguntas, mas não na curiosidade; o mistério não mexe no suspense.
  - Na obra: o diretor usa as três medidas, cada surpresa é −log₂ p, e as variações são independentes.
- **Limites:**
  - as expectativas por fase e a força 4 são pontos de partida; um leitor real também usa convenções do gênero e a importância do personagem, que o modelo ainda não vê;
  - a revelação usa os pesos de suspeitos do diretor, que só existem nos mistérios criados por ele;
  - a plausibilidade é binária (tem causa ou não); a P07-D-02 vai graduá-la e usá-la para rejeitar o absurdo.

## Incremento 78 · 2026-12-18 · v4.78.0 · P07-C-02 (memória de saturação e descanso)

- **O que foi feito** (no controlador da P07-C-01):
  - **Descompressão depois do clímax:** quando algum arco teve clímax no capítulo anterior (`ARC.doCapitulo`), o capítulo seguinte entra no modo "descompressão": pede tensão de no máximo 0,3, de uma vez, sem o limite de passo. Dura 1 capítulo, ou 2 se o clímax foi de um arco ou volume. O planejador de cenas ganha o método **descompressão**, que abre o capítulo pela sequela: uma cena interior ou de pausa vai para a frente (e, se o capítulo não tiver nenhuma, a cena mais tensa que não é a central vira interior). Ele vale como uma demanda atendida.
  - **Memória de saturação:** tensão, ação e emoção medidas acumulam o excesso sobre 0,65, e o acúmulo decai 40% por capítulo. Acima de 0,3, a dimensão está saturada, e o pedido fica pelo menos 0,1 abaixo do alvo (modo "aliviar").
  - **Memória de tipos** (experimento, desligada): penaliza repetir o tipo de capítulo dos três anteriores. Ligue com `experimento.memoriaTipos`.
  - O descanso da P07-C-01 (dois capítulos acima do alvo) continua.
- **Primeiras tentativas, medidas e descartadas** (24 capítulos, 48 obras, contra a v4.77):
  - **Só o modo no controlador:** nenhum efeito, porque a urgência da trama decide o tipo de capítulo. A tensão depois do clímax continuou igual (−0,046).
  - **Trocar uma cena por interior:** nunca se aplicava, porque os capítulos já têm cenas de respiro. O que faltava era abrir por elas.
  - **Descomprimir só depois de clímax grande:** menos efeito e notas levemente piores.
  - **Com a memória de tipos:** relevância −0,07 ± 0,03 e 58 palavras a menos (t −2,3). Ela afasta a história do arco mais urgente.
- **A/B final** (v4.77 publicada × v4.78; mesmas sementes e mesmo avaliador):
  - 24 capítulos (48 obras), descompressão: a primeira cena dos capítulos depois de um clímax tem metade da tensão (0,148 → 0,080, t −6,2, menor em 43/48).
  - 24 capítulos, texto: nova +0,016, antiga +0,041, multi +0,011, relevância −0,04 ± 0,05, diversidade +0,14 ± 0,21. Nada significativo.
  - 24 capítulos, distância ao alvo: 0,145 → 0,149 (t 1,75, não significativo). A descompressão se afasta do alvo de propósito.
  - 24 capítulos, trocas de modo: 6,4 → 7,3. São os dois modos novos, não oscilação (o teste da P07-C-01 continua proibindo sobe-desce-sobe-desce).
  - 8 capítulos (48 obras): texto idêntico.
- **Teste:** `tests/narratologia/ritmo.test.js › memória de saturação e descanso`.
  - Controlador isolado: depois do clímax de um subarco, um capítulo de descompressão com pedido ≤ 0,3, e o plano abre por interior ou pausa; depois do de um arco grande, dois; tensão alta seguida satura e alivia o pedido; sem excesso, a saturação decai.
  - Na obra (4 sementes): há decisões de descompressão, e a primeira cena depois de um clímax é mais calma que sem a descompressão.
- **Grafo:** P07-C-02 concluída, e com ela a macro P07-C (controle adaptativo de ritmo). 417 tarefas, 236 concluídas, 62,1% dos requisitos atendidos.
- **Experimentos:** `experimento.semDescompressao`, `experimento.semSaturacao`, `experimento.memoriaTipos`.
- **Limites:**
  - a descompressão age só na abertura do capítulo seguinte. A queda de tensão do capítulo inteiro depois do clímax não mudou (−0,046 → −0,032, não significativo), porque o resto do capítulo segue o arco;
  - a saturação quase nunca dispara nestas histórias: menos de um capítulo por obra passa de 0,8. Ela vale para histórias mais intensas.

## Incremento 77 · 2026-12-18 · v4.77.0 · P07-C-01 (controle por erro com suavização e histerese)

- **O que foi feito:** o diretor escolhe o tipo de capítulo por realimentação. O controlador antigo usava a tensão medida por categoria e a onda de blocos de 4 a 8 capítulos; o novo (`viesControle` em `narrativa.js`) usa:
  - **Alvo:** a meta de tensão do arco que a história segue (gênero + fase + tipo, da P07-B-02). A curva global de blocos deixou de mandar.
  - **Observado:** a tensão medida pelos acontecimentos (P07-B-01), suavizada por média móvel exponencial (meio a meio).
  - **Histerese:** o modo sai de "manter" só com |erro| > 0,12 e volta só com |erro| < 0,05 (ou quando o erro troca de lado).
  - **Pedido:** corrige 60% do erro e muda no máximo 0,2 por capítulo.
  - **Descanso:** dois capítulos acima do alvo + 0,15 pedem descanso, que dura até a tensão suavizada voltar para baixo do alvo.
  - **Alavanca:** o tipo de capítulo, pela tensão que cada tipo PRODUZIU nesta obra. É uma média das medidas com a tabela antiga como estimativa inicial (peso de duas observações): o diretor aprende com a própria história.
  - **Registro:** cada decisão traz alvo, média, erro, pedido, modo, arco e fase (`narrativa.controleRitmo.decisoes`, marcadas `controle: 'dimensoes'`).
- **A/B** (v4.76 publicada × v4.77; mesmas sementes e mesmo avaliador):
  - 24 capítulos (48 obras): a tensão medida fica mais perto do alvo do arco (0,154 → 0,145, t = −3,69, melhor em 35/48) e anda mais junto com ele (correlação 0,05 → 0,13, t = 2,81). Oscilação igual (6,4 trocas de modo por obra).
  - 24 capítulos, texto: nova +0,10 (t 1,44), antiga +0,08 (t 1,67), multi +0,05 (t 1,82); relevância +0,37 ± 0,07 (significativa). Nenhuma dimensão cai significativamente; diversidade −0,19 ± 0,21 e emocional −0,04 ± 0,19. A obra tem 110 palavras a menos (t −2,12, cerca de 0,3%).
  - 8 capítulos (48 obras): texto idêntico. O controlador só age nos capítulos de escolha livre, depois dos de plano fixo do começo.
  - Comparado à tentativa da P07-A-02 (só a fase no alvo), desta vez o alvo é melhor (gênero + fase + tipo) e a medida acompanha o drama. Em vez de trocar notas, o texto melhora.
- **Teste:** `tests/narratologia/ritmo.test.js › controle por erro (alvo − observado) com suavização e histerese`.
  - Controlador isolado: suavização, faixa morta, histerese na ida e na volta, passo máximo de 0,2, descanso e saída do descanso, erro = alvo − média.
  - Na obra (mais um teste, em 4 sementes): o alvo de cada decisão é o do arco; em mais de um terço dos capítulos ele difere da curva global; nunca há sobe-desce-sobe-desce; a tensão medida fica, em média, mais perto do alvo que com o controle antigo.
- **Grafo:** P07-C-01 concluída (a P07-C-02, saturação e descanso, completa a macro). 417 tarefas, 234 concluídas, 61,2% dos requisitos atendidos.
- **Experimento:** `experimento.controleAntigo` volta ao controle antigo.
- **Limites:**
  - a alavanca ainda é só o tipo do capítulo; a tensão depende muito do que a simulação faz acontecer, e a distância ao alvo caiu pouco (6%). A P07-C-02 (recuperação e saturação) e o plano de cenas guiado pelas metas (P12) são as próximas alavancas;
  - a medida antiga (`narrativa.ritmo`, `distanciaAlvo`) continua sendo registrada pela curva antiga, para comparação.

## Incremento 76 · 2026-12-18 · v4.76.0 · P07-B-02 (metas por arco, gênero e cena)

- **O que foi feito:** o diretor tem metas para as 28 dimensões e compara observado × alvo em cada nível (`engine/src/dimensoes.js`).
  - **Gênero:** perfil-base por gênero narrativo (`METAS_GENERO`: drama, aventura, ação, mistério, romance, terror, comédia, fantasia). O gênero vem de `opcoes.generoNarrativo`, do manifesto do universo (`generoNarrativo`, novo e opcional; jujutsu e ilhas-de-sal declaram "aventura") ou do gênero da ontologia (realista → drama, fábula → comédia…). O manifesto pode ajustar valores (`metasDiretor`).
  - **Arco:** o alvo do capítulo soma ao gênero a fase do arco que a história seguia quando o capítulo foi planejado (`METAS_FASE`, as 11 fases: a crise pede tensão, pressão e risco; a resolução, satisfação e descanso) e o tipo dele (`METAS_TIPO_ARCO`: investigativo pede curiosidade e descoberta; relacional, intimidade). Por arco: média dos alvos × média do observado nos capítulos em que ele se moveu.
  - **Cena:** o alvo da cena soma ao do capítulo o que o tipo da cena pede (`METAS_CENA`: luta pede ação e risco; conversa, intimidade; pausa, descanso). Cena fora do plano (o fecho da obra) usa o tipo que as frases dizem.
  - **Obra:** média dos alvos × média do observado.
  - **Comparação:** em cada nível, `erro = alvo − observado` por dimensão e o erro médio. O erro vira recomendações da seção 65 (`recomendar`): aumentar ou reduzir tensão, aumentar pressão, acelerar ou desacelerar, desenvolver emoções ou relações, dar descanso, abrir pergunta, pagar promessa, deixar algo dar certo, variar, retomar o que ficou para trás… Só quando |erro| > 0,15, com as maiores primeiro.
- **Medido** (jujutsu, 24 capítulos): erro médio de 0,16 por capítulo e de 0,25 por cena. As recomendações mais comuns:
  - deixar algo dar certo (14 capítulos);
  - preparar o que vem (11);
  - retomar o que ficou para trás (9);
  - aumentar pressão (8).

  Exemplo: no capítulo 10, o arco seguido estava em escalada e as cenas foram viagem, conversa, proposta e interior; o diretor pede +0,51 de pressão e +0,35 de tensão. É o desvio que a P07-C vai corrigir.
- **Memória:** o capítulo guarda só o que define o alvo (o arco seguido e o tipo de cada cena); alvo, erro e recomendações são calculados na exportação. Na primeira versão, a janela de capítulos passou de 53 para 244 KB por checkpoint; agora tem 59 KB. Crescimento total: 2,38 KB por capítulo.
- **Grafo:** P07-B-02 concluída, e com ela a macro P07-B (diretor multidimensional). 417 tarefas, 233 concluídas, 61,2% dos requisitos atendidos.
- **Texto:** inalterado (hash do piloto `3686ada4…`; trocar o gênero muda as metas e não o texto). As metas só comparam; decidir pelo erro é a P07-C.
- **Teste:** `tests/narratologia/diretor.test.js › metas por arco, gênero e cena`.
  - Perfis de gênero distintos, gênero da ontologia mapeado e ajuste do universo aplicado.
  - Fase e tipo do arco mudam o alvo; o tipo da cena muda o alvo da cena; o erro vira recomendação nos dois sentidos, e erro pequeno não recomenda nada.
  - Na obra: o erro é o alvo menos o observado em cena, capítulo, arco e obra; o gênero vem do manifesto; trocar o gênero muda as metas e não o texto.
- **Limites:**
  - os valores das metas são pontos de partida escritos à mão (a seção 65 pede calibração experimental); o erro médio de 0,16 mostra a distância entre o que o motor faz e essas metas, não a distância até um livro bom;
  - o alvo do capítulo segue um arco só (o que a história seguia); capítulos que servem dois arcos recebem as metas de um.

## Incremento 75 · 2026-12-18 · v4.75.0 · P07-B-01 (28 dimensões medidas por nível narrativo)

- **Problema:** o diretor media cerca de 14 grandezas, quase todas por contagem de categoria. A tensão vinha do tipo de cena planejado e da proporção de frases de tipo "obstáculo" ou "pressão". A seção 64 proíbe isso, e o efeito aparecia: a tensão medida andava ao contrário do drama dos capítulos (correlação −0,11 em 24 obras; positiva só em 4).
- **O que foi feito:** `engine/src/dimensoes.js` mede as 28 dimensões da seção 64:
  - tensão, pressão, risco, suspense, curiosidade, mistério, surpresa, emoção;
  - conflito interno, ação, exposição, descoberta, revelação, intimidade, comédia, atmosfera;
  - progressão, satisfação, frustração, descanso, novidade, complexidade, densidade, saturação;
  - preparação, direcionamento, impacto, continuidade.
- **De onde cada uma sai** (escrito em `FONTES_DIMENSAO`):
  - **Eventos do núcleo:** resultados de tentativas, ferimentos e curas, mudanças de relação com o seu tamanho, saberes (visíveis ou ocultos), desmentidos, escolhas com alternativa descartada, apostas, interferências hostis, transformações físicas, causas.
  - **O que o texto fez com eles:** a operação narrativa da frase, a emoção e a valência, a fala entre duas ou mais pessoas, a emoção contida.
  - **O contexto da história:** perguntas abertas e o tamanho do arco a que pertencem, arcos em crise ou escalada, prazos, mistérios e pistas, preparações plantadas e pagas, o que o leitor já conhece.
- **Princípio do leitor:**
  - um evento narrado pesa inteiro; um que ficou fora de cena pesa 0,3;
  - surpresa sem causa pesa 0,4;
  - novidade é a distância entre o trecho e os três anteriores (operações, tipos de evento, lugares, agentes).
- **Níveis:** cena (frases e eventos de cada cena, com o contexto do capítulo), capítulo, arco (média e pico dos capítulos em que o arco se moveu) e obra (média e desvio).
  - Saída: `obra.dimensoes`. Vai no checkpoint.
  - Janela de 60 capítulos; arcos e obra guardam só somas.
- **Medido** (24 obras de 24 capítulos, jujutsu e ilhas-de-sal):
  - a tensão nova acompanha o drama do capítulo: correlação +0,30 ± 0,03, positiva em 24/24 (a antiga dava −0,11);
  - impacto +0,58 e frustração +0,28 também acompanham o drama;
  - progressão acompanha as tentativas bem-sucedidas (+0,64).
  - Escalas calibradas para que um capítulo típico fique no meio da faixa (tensão média 0,55; progressão 0,60; impacto 0,59).
  - Revelação (0,03), exposição (0,11) e comédia (0,19) ficam baixas porque esses livros quase não têm revelações, exposição nem humor. Saturação fica em 0 porque nenhum trecho passou de 0,8 em tensão, ação ou emoção.
- **Grafo:** P07-B-01 concluída. 417 tarefas, 231 concluídas, 60,2% dos requisitos atendidos.
- **Texto:** inalterado (hash do piloto `3686ada4…`). As dimensões só medem; usá-las para decidir é a P07-B-02 (metas por arco, gênero e cena) e a P07-C (controle por erro).
- **Teste:** `tests/narratologia/diretor.test.js`.
  - **28 dimensões medidas por nível narrativo:** dois trechos com as mesmas categorias de frase e acontecimentos opostos medem diferente (tensão, frustração, risco, progressão, impacto); o evento narrado pesa mais que o de fora de cena; surpresa com causa pesa mais. Na obra, todos os níveis ficam entre 0 e 1, as dimensões de acontecimento variam, e a tensão nova acompanha o drama melhor que a antiga.
  - **Retomada:** pelo checkpoint, as dimensões saem idênticas.
- **Memória:** na primeira versão, as médias por arco acumulavam uma entrada para cada arco já encerrado (0,6 KB por capítulo), e o teste do BUG-031-06 (menos de 3 KB por capítulo entre os capítulos 150 e 300) pegou isso. Agora só os 60 arcos que se moveram por último guardam o detalhe (os outros ficam contados em `obra.arcosForaDaJanela`), e as somas são arredondadas. Crescimento total: 2,38 KB por capítulo.
- **Limites:**
  - os pesos de cada fonte são pontos iniciais (seção 65: calibrar experimentalmente); a calibração atual só garante faixa e variação, não a percepção de um leitor humano;
  - comédia depende de marcas de ironia e de alívio emocional que o gerador ainda produz pouco;
  - a cena usa o contexto do capítulo para suspense, pressão e complexidade (perguntas e arcos não são medidos por cena).

## Incremento 74 · 2026-12-18 · v4.74.0 · P07-A-03 (arcos adormecidos e retomados)

- **Defeito encontrado:**
  - **Como funcionava:** cada cena com objetivo abre uma pergunta do leitor; uma tentativa que falha vira pendência com prazo de 5 capítulos; vencido o prazo, o texto declarava a desistência ("acabou deixando de lado a ideia de…").
  - **O problema:** o arco só adormece aos 8 capítulos sem avanço. Então, quando pausava, as perguntas dele já tinham sido descartadas, e a personagem "desistia" do que continuava perseguindo.
  - **Medido** (16 obras de 24 capítulos, comportamento antigo): 123 desistências; em 116 o arco da pergunta continuava aberto, e em 101 a personagem voltou a perseguir exatamente a mesma coisa.
- **O que foi feito:**
  - **Perguntas ligadas aos arcos:** cada pergunta guarda o objetivo de que nasceu e o arco a que pertence (`objetivo`, `arco` em `rede.js`). O arco é decidido quando a pergunta nasce: o objetivo médio ou longo acima da tarefa curta ou, se a tarefa não tem pai, o que o capítulo persegue. Decidir depois fazia a obra com janela de memória divergir da normal no capítulo 30, porque a janela tira da lista as tarefas encerradas; o teste do BUG-031 pegou isso.
  - **O que o arco guarda:** a pergunta central ("X vai conseguir Y?") e a lista das perguntas abertas.
  - **Retrato da pausa:** ao adormecer, o arco guarda a fase, as perguntas abertas, o estado do objetivo e a última transição.
  - **Conferência na volta:** ao ser retomado, o arco registra quanto tempo dormiu, se voltou na mesma fase e quantas perguntas foram preservadas, respondidas durante a pausa (por uma cena que deu certo, com fecho narrado) ou perdidas.
  - **Pendência de arco aberto, ativo ou adormecido, não vence:** é adiada uma vez, com frase própria ("deixou para depois a ideia de…, mas não tinha esquecido: aquilo ainda ia voltar"), e fica aberta até o arco voltar ou se decidir.
  - **Desfecho do arco:** quando o arco se decide (clímax), ele responde as perguntas que levava (`resolvida` ou `perdida`).
  - **Desistência só com motivo:** pendência sem arco, ou de arco abandonado, ainda pode ser desistida.
- **Medido depois** (mesmas 16 obras): 2 desistências (1 contradita depois), 92 adiamentos, 45 fechos de pendência (eram 50).
- **Retomadas medidas** (40 capítulos; jujutsu e ilhas-de-sal na semente `arc`, mais jujutsu nas sementes `p2` e `p3`): todas voltam na mesma fase e nenhuma perde pergunta. Exemplo: o arco do Infinito dorme do capítulo 14 ao 16 e volta em desenvolvimento com as 3 perguntas.
- **A/B** (v4.73 publicada × v4.74; mesmas sementes e mesmo avaliador):
  - 8 capítulos (48 obras): nova −0,065 (t −1,79), antiga +0,011, multi −0,002. Sem a frase de adiamento, diálogos caía −0,35 (t ≈ −2,3); com ela, −0,02.
  - 24 capítulos (48 obras): nova −0,058 (t −0,86), antiga −0,093 (t −1,68), multi −0,049 (t −1,76), 73 palavras a menos por obra (t −1,29).
  - Nenhuma queda é significativa, mas a tendência é negativa em todas as notas nos 24 capítulos. Os avaliadores automáticos não detectam "desistiu e voltou a fazer"; a contradição medida caiu de 101 para 1.
- **Teste:** `tests/narratologia/arcos.test.js › arcos adormecidos e retomados`.
  - Arco sintético: adormece com a sua pergunta (que não vence), fica parado sete capítulos e volta na mesma fase com ela.
  - O desfecho do arco responde a pergunta.
  - Na obra: retomadas sem pergunta perdida, nenhuma desistência contradita, frase de adiamento presente.
- **Grafo:** P07-A-03 concluída, e com ela a macro P07-A (arcos hierárquicos, ciclo de vida, pausa e retomada). Agora são 417 tarefas, 230 concluídas e 60,2% dos requisitos atendidos. Com isso, a P07-B (diretor multidimensional) fica pronta para começar.
- **Experimento:** `experimento.abandonoPorPrazo` volta ao comportamento antigo.
- **Consultas novas da obra:** `redeAPI` (perguntas do leitor) e `objetivosAPI`, ambas não enumeráveis.
- **Limites:**
  - a pergunta é ligada ao arco pelo pai da tarefa ou pelo foco do capítulo. Quando o enredo cria tarefas sem pai fora do foco, elas continuam podendo ser desistidas;
  - a volta do arco ainda não tem uma frase própria que lembre o leitor do que ficou pendente; ela aparece quando a pendência é resolvida ("Enfim se resolveu o que tinha ficado em aberto no capítulo N…");
  - a leve tendência negativa nas notas de 24 capítulos fica anotada; a frase de adiamento é única por pendência, mas os dois moldes podem soar repetidos num livro longo.

## Incremento 73 · 2026-12-18 · v4.73.0 · P07-A-02 (ciclo de vida dos arcos por condições)

- **O que foi feito:**
  - **Onze fases** (seção 63) no registro de arcos: estabelecimento, incidente, comprometimento, desenvolvimento, complicação, escalada, crise, clímax, consequência, resolução, novo equilíbrio.
  - **Uma condição por transição**, escrita em `TRANSICOES` e lida dos objetivos que a simulação já mantém: tentativas e resultados, falhas acumuladas, custo contra valor, prazo, suspensão, desfecho, arcos filhos. Nenhuma transição depende do número do capítulo.
  - **Eventos contados no arco:** reversão (sucesso em complicação, escalada ou crise volta ao desenvolvimento), crises múltiplas, resolução parcial (arco filho resolvido), interrupção (abandono ou substituição: fecha sem clímax), retomada.
  - **Depois do clímax:** o arco continua observado. Passa à consequência no capítulo seguinte, à resolução quando nenhum arco filho continua aberto, e ao novo equilíbrio quando o dono persegue outra coisa ou o arco fica três capítulos parado.
- **Ritmo (pronto, mas desligado por padrão):**
  - o registro diz ao diretor qual arco a história está seguindo (o que se moveu por último) e em que fase ele estava ao fim do capítulo anterior (`faseParaRitmo`);
  - o diretor grava essa fase em cada capítulo do ritmo, e `alvoTensao(cap, n, fase, peso)` sabe usá-la (curva convexa: só escalada, crise e clímax sobem de verdade);
  - por padrão, o peso é 0 e o alvo continua o da onda de blocos, porque o A/B mostrou uma troca, não uma melhora limpa (abaixo).
- **Texto:** idêntico ao da v4.72. Hash do piloto `3686ada4…`; 40 capítulos de jujutsu e de ilhas-de-sal iguais; A/B de 8 capítulos (48 obras) com Δ 0.
- **A/B da ligação com o ritmo** (v4.72 publicada × experimento; 24 capítulos, 48 obras, mesmas sementes e mesmo avaliador; notas de 0 a 100):
  - **fase linear, peso 1:** a tensão se afastou do alvo em todas as obras (0,154 → 0,198), e o controlador só sabia subir. Corrigido com a curva convexa; sem ela, o BUG-033 também quebra (menos de 3 modos do controlador).
  - **curva convexa, peso 0,5:** distância ao alvo 0,154 → 0,116 (melhor em 48/48); alvo mais ligado ao drama (0,156 → 0,226). Mas a nota antiga caiu: −0,101, t = −2,02.
  - **curva convexa, peso 1:** nota nova +0,098 (t = 2,13), relevância +0,19 (t ≈ 2,1), tensão medida × drama −0,078 → −0,008. Mas emocional caiu: 89,28 → 88,81, −0,47 com t ≈ −2,5.
  - **peso 1 com sequela de tensão baixa** (consequência 0,26): emocional caiu ainda mais (−0,53). Hipótese descartada.
  - **Conclusão:** nenhuma variante melhora sem piorar alguma nota. A ligação fica como experimento (`experimento.pesoFase`) e os números estão anotados na P07-C-01 ("tensão segue o alvo do arco… sem a curva global como autoridade"), onde ela entra junto com o diretor multidimensional (P07-B).
- **Teste:** `tests/narratologia/arcos.test.js › ciclo de vida por condições (não por capítulo fixo)`.
  - Um arco sintético fica doze capítulos parado em estabelecimento.
  - Depois percorre as fases só quando a condição vale, com reversão, segunda crise, resolução parcial, clímax, consequência, resolução e novo equilíbrio.
  - Um abandono fecha sem clímax.
  - Na obra: transições a distâncias variadas, e o ritmo do diretor usa a fase do arco seguido em mais da metade dos capítulos.
- **Grafo:** P07-A-02 concluída; o A/B foi anotado na P07-C-01. 417 tarefas, 228 concluídas, 59,2% dos requisitos atendidos.
- **Experimentos:** `experimento.pesoFase` (0 a 1: quanto a fase do arco pesa no alvo) e `experimento.ritmoPorPosicao` (nem grava a fase).
- **Limites:**
  - a tensão medida pelo diretor anda levemente na direção contrária ao drama do capítulo (correlação −0,078 na v4.72): os capítulos com falhas e desfechos não são os que o medidor acha tensos. Isso tem de ser resolvido antes de ligar a fase ao alvo (P07-B, P07-C);
  - um objetivo sem tentativas registradas pula do incidente direto ao clímax quando se decide. É permitido pela seção 63 (desenvolvimento não linear), mas mostra que alguns objetivos do enredo se resolvem sem cenas de tentativa;
  - a queda em emocional com o peso 1 mostra que o ritmo guiado pela fase escolhe menos capítulos de emoção. A P07-C-01 precisa ligar a fase ao alvo sem perder a sequela emocional.

## Incremento 72 · 2026-12-17 · v4.72.0 · BUG-037 corrigido (texto do piloto nos dados de outros universos)

- **Medição antes da correção** (ilhas-de-sal, 12 capítulos): o texto dos capítulos já saía limpo, com 0 termos do piloto. Mas 60 campos da saída estruturada traziam termos do piloto:
  - objetivos e registro de objetivos, arcos;
  - memória (resumos, camadas, desfechos), fichas e memórias dos personagens, crenças e saberes;
  - metas, mistérios (pistas e revelações), afeto (cadeias e motivos), inspetor, registro.
  - Exemplos: "matar o herdeiro dos Gojo", "dominar o Infinito", "o mandante era o ancião Kiyoshi", "proposta do Geto", "energia amaldiçoada".
- **Causa:** um universo que reaproveita o enredo do piloto troca os termos só no texto final (`VOC.adaptar` em cada frase). Os dados que a obra devolve eram montados direto do estado interno, que usa os termos do piloto.
- **Correção:** `adaptarDados(dados, adaptar)` em `pacotes.js` devolve uma **cópia** dos dados com cada texto passado pelo vocabulário do universo:
  - objetos compartilhados continuam compartilhados na cópia;
  - Map e Set também são copiados;
  - listas `termos` (termos de busca em minúsculas) tratam o nome próprio ("infinito" → "calmaria").
  
  A obra aplica a cópia a todos os campos da saída, menos os capítulos (já adaptados), e às consultas da obra pronta (`perguntar`, `resumir`, `consolidar`, `inspecionar`, `rastroDoCapitulo`). O estado vivo não muda. No piloto não há vocabulário, então nada é copiado.
- **Resultado:** 0 termos do piloto na saída e nas consultas. Restam só as chaves internas em camelCase (`domInfinito`), que são identificadores e não casam com o vocabulário, e o nome da semente de calibração do avaliador (`gojo`).
- **Teste:** `tests/adversariais/defeitos-v4.test.js › BUG-037` deixou de ser `it.fails`. Varre a obra inteira e as cinco consultas, e confere que o piloto continua com os seus termos.
- **Texto:** inalterado. Hash do piloto `3686ada4…`; texto de 15 capítulos do ilhas-de-sal idêntico ao da v4.71 (`868bbb59…`). A/B não se aplica.
- **P13-A** ("Eliminar dependência do piloto") volta a concluída. Grafo: 417 tarefas, 59,2% dos requisitos atendidos.
- **Limite:**
  - num universo com vocabulário, a saída é copiada uma vez no fim da obra, o que custa memória proporcional ao tamanho dos dados exportados;
  - o enredo continua sendo o do piloto com outros nomes: é uma tradução de termos, não uma história própria do universo. Histórias próprias saem do enredo genérico e, mais adiante, da P18-J (do JSON ao livro).

## Incremento 71 · 2026-12-17 · v4.71.0 · P07-A-01 (arcos de vários tipos e escalas simultâneos)

- **O que foi feito:** registro de arcos narrativos (`engine/src/arcos-narrativos.js`), ligado ao caminho principal de geração. Ao fim de cada capítulo, ele lê os objetivos médios e longos (de qualquer dono) e mantém um arco para cada um:
  - **identidade:** `arco:<id do objetivo>`, estável entre sessões, com o arco pai quando o objetivo tem pai (o livro da saga é pai dos arcos do livro);
  - **tipo:** pessoal, relacional, investigativo, político, ação, progressão ou ameaça, tirado do que o objetivo diz (`tipoDeArco`: tipo do objetivo, pistas no texto, desejo de origem). Não usa chaves do piloto, por isso vale para qualquer universo;
  - **escala:** subarco, arco ou volume (escala do objetivo e se ele tem filhos);
  - **estado:** ativo, adormecido (suspenso ou sem avanço por 8 capítulos), retomado, ou um dos finais (resolvido, frustrado, abandonado, impossível, substituído);
  - **fase:** estabelecimento → desenvolvimento (primeiro avanço) → complicação (primeira falha) → resolução (final);
  - **histórico:** cada mudança de estado ou fase, com capítulo e causa;
  - **simultaneidade por capítulo:** média, máximo, número de tipos ao mesmo tempo, capítulos com cada tipo, primeiro capítulo com pessoal, relacional, investigativo e político juntos.
- **Medido** (40 capítulos, semente `arc`):
  - jujutsu: 14 arcos, até 8 ao mesmo tempo (média 5,5), os 7 tipos juntos; pessoal, relacional, investigativo e político ativos juntos desde o capítulo 7;
  - ilhas-de-sal: 15 arcos, mesmo padrão;
  - saga a partir do capítulo 12: 1 volume (o livro) com 5 arcos filhos.
- **Retomada:** o registro entra no checkpoint. Retomar no capítulo 15 ou 20 dá o mesmo registro da geração contínua.
- **Teste:** `tests/narratologia/arcos.test.js` (3 testes: simultaneidade, tipos, escalas, identidade e estado; retomada; classificação de tipo com frases fora do piloto).
- **Texto:** inalterado (hash `3686ada4…`). O registro só observa, então A/B não se aplica. A próxima subtarefa da P07-A (arcos que pesam no plano do capítulo) muda o texto e terá A/B.
- **Defeito achado e registrado (BUG-037):** no universo ilhas-de-sal, os objetivos do caminho principal ainda saem com texto do piloto ("herdeiro dos Gojo", "dominar o Infinito", "ancião Kiyoshi"). Está como teste que falha de propósito em `tests/adversariais/defeitos-v4.test.js`. Por isso a P13-A ("Eliminar dependência do piloto") voltou de concluída para implementada. O grafo foi para 417 tarefas e 206 requisitos, com 58,3% dos requisitos atendidos.
- **Limite:** o registro vem dos objetivos que a simulação já cria. Um tipo de arco que nenhum objetivo representa não aparece. Os arcos dos coadjuvantes só existem quando eles têm objetivo próprio.

## Reavaliação · 2026-12-17 · fase P18 (agência motivacional unificada)

- **Pedido do autor:** narrador, personagens, criaturas e grupos como agentes que escolhem. Toda ação com motivo, motivos com motivos em camadas, objetivos duráveis ou mutáveis, critérios como custo-benefício, acordos e negociações, teoria da mente o mais evoluída possível, centenas de atributos comportamentais, e um livro completo a partir de JSON, pronto para revisão com IA.
- **Auditoria do código (v4.70):**
  - a decisão dos agentes é uma fórmula linear curta, sem tipos de motivo, critérios separados, acordos nem cadeias de porquês;
  - `motivos.js` é só textura do elenco do piloto;
  - `psicologia.js`, `teoria-mente.js`, os operadores de `coletivos.js`, `planejador.js`, `htn-niveis.js` e `replanejamento.js` existem e passam nos testes, mas **não participam da geração**;
  - o narrador é um diretor com regras, sem objetivos próprios.
- **Correção de honestidade no grafo:** P05-C, P05-C-02, P05-E, P05-E-02, P05-G, P06-A e P06-E continuam concluídas, porque o critério delas era o módulo, mas ganharam a nota da auditoria e apontam para a subtarefa da P18 que faz a integração.
- **Extensão da especificação mestra:** seções 144 a 153 (fontes e critérios, cadeias de porquês, objetivos duráveis e mutáveis, deliberação unificada, acordos e negociação, teoria da mente motivacional, narrador agente, coletivos motivados, perfil extensível, do JSON ao livro).
- **Fase P18 no grafo:** 10 macrotarefas e 31 subtarefas, prioridade P0, testes em `tests/agencia/`. A P17-A (auditoria final) passa a depender da P18-J. O grafo foi de 365 para 406 tarefas e de 194 para 204 requisitos; o progresso por requisitos, de 61,9% para 59,3%.
- **Análise completa:** documento "Motivação e agência no Motor narrativo: auditoria e plano".
- **Revisão crítica do pedido (mesmo dia):**
  - **Fica:** agentes que escolhem, motivos em camadas, tipos de motivo, objetivos duráveis e mutáveis, acordos, livro a partir de JSON e pós-edição com IA.
  - **Ajustado:** o narrador é um diretor dramático com objetivos sobre a experiência do leitor, sem necessidades nem emoções próprias. Os atributos começam com 60 a 120 dimensões com efeito comprovado; o número não é meta. A teoria da mente fica limitada a 3 ordens. A cadeia de motivos é interna, e o texto revela o motivo só quando isso serve à cena.
  - **Acrescentado:** a verificação de fidelidade da pós-edição por IA (P18-J-04) e a seção 154 com a macrotarefa P18-K (dramaturgia: conflito de objetivos com apostas, escalada, viradas por condição, clímax pela escolha do protagonista, cena e sequela, arco interno, oposição com agência, investimento do leitor, surpresa justa, subtramas).
  - A fase P07 (arcos, ritmo, suspense, mistérios, preparação e pagamento, temas; 0 de 22 concluídas) e a P12-A (situação com conflito) subiram para P0 (`PRIORIDADE_MACRO` em `decomposicao.mjs`).
  - O grafo foi para 416 tarefas e 205 requisitos, com 59,0% dos requisitos atendidos. Tarefas prontas de maior prioridade: P07-A-01, P12-A-01, P18-A-01 e P18-A-02.

## Incremento 70 · 2026-12-17 · v4.70.0 · P02-G-02 (geração retomável em lotes)

- **O que foi feito:** `gerarLote(opcoes, { salvo, tamanho, armazenamento, frio })` (`engine/src/lotes.js`). Cada lote é uma sessão independente:
  - começa do zero ou do salvo paginado do lote anterior;
  - gera até `tamanho` capítulos e para depois do checkpoint;
  - espera as escritas do armazenamento;
  - devolve o salvo do próximo lote, com os hashes, os 6 textos recentes e o checkpoint.

  Entre lotes, nada fica na memória do processo. O estado vai no salvo, e os textos e o frio ficam no armazenamento e no arquivo do frio, que podem ser abertos de novo por instâncias novas. Erros com motivo: falta de tamanho, falta de armazenamento, salvo que planeja outro total.
- **Corrida do critério** (`tools/escala-lotes.mjs`; registro em `docs/desenvolvimento/escala/lotes-10000.json`):
  - 10.000 capítulos de uma vez contra 10 lotes de 1.000, **cada lote num processo separado** (o salvo passa por um arquivo JSON);
  - **a mesma obra**: resumo `8a99cc98a3edcd6b` nas duas, conferido capítulo a capítulo e lote a lote;
  - cada lote gerou só os seus 1.000, começando onde o anterior parou;
  - o salvo cresce de 2,9 MB (lote 1) a 13,6 MB (lote 9).
- **Desempenho medido, com causa corrigida:** os lotes somaram 5.677 s, contra 3.498 s da contínua (as duas corridas dividiram os 2 núcleos até a contínua terminar). O último lote levou 1.199 s, contra uns 612 s da contínua no mesmo trecho.
  - Medição limpa, sem concorrência: retomando do capítulo 1.500, 150 capítulos levavam 24,9 s contra 21,8 s na contínua. Em 300 capítulos, 9% a mais.
  - Perfil diferencial: o maior custo extra (1,8 s contra 0,09 s) era o `getOwnPropertyDescriptor` do proxy de relações, que procura com `includes`. A lista restaurada tinha os mesmos elementos, mas era 4,7 vezes mais lenta. Uma cópia dela voltava ao normal.
  - Causa: as strings vindas do JSON do checkpoint, usadas depois como chave, viram referências indiretas no V8, e comparar com elas cai no caminho lento.
  - Correção: a restauração (`serializacao.js`) devolve as strings curtas (até 64 caracteres) já internalizadas. O custo desse proxy caiu de 1.837 ms para 307 ms.
  - **Ainda sobra cerca de 19% em 1.500 capítulos** (26,0 s contra 21,8 s). É o aquecimento do compilador, com 1 s no primeiro capítulo e as expressões regulares compiladas de novo, mais pontos menores na memória e no frio. Não foi resolvido.
- **Testes:**
  - o registro dos 10 lotes (`geração retomável em lotes`);
  - lotes ao vivo com sessões novas sobre os mesmos dados (45 capítulos em 20 + 20 + 5) iguais à contínua, com erros com motivo.
- O formato persistido não muda: as strings internalizadas são as mesmas strings. `VERSAO_CHECKPOINT` mantida.
- **Texto:** inalterado (hash `3686ada4…`; A/B não se aplica). Suíte: 519 passaram, em 17 minutos, contra 19 antes.

## Incremento 69 · 2026-12-17 · v4.69.0 · P02-G-01 concluída (10.000 capítulos com heap estável)

- **Resultado** (`tools/escala-incremental.mjs`; registro em `docs/desenvolvimento/escala/registro-10000.json`):
  - **10.000 capítulos e 11.517.185 palavras em 63 minutos;**
  - **heap de 41 MB para 81 MB;**
  - **crescimento depois do aquecimento: 4,46 MB a cada 1.000 capítulos, abaixo do critério de 5.**
  - Na v4.68 foram 5,28 MB e 75 minutos, com exatamente o mesmo número de palavras: o texto dos 10.000 capítulos não mudou.
- **O que faltava:** dos 7.094 episódios da memória em 1.500 capítulos, 3.531 já estavam em segmentos no frio e 2.443 em blocos congelados. Mas o índice invertido (termo → episódio → frequência) dos personagens ativos, que nunca ficam ociosos e por isso nunca são segmentados, continuava inteiro na RAM, com cerca de 15 entradas por episódio, para sempre.
- **O que foi feito:**
  - **Entradas do índice dos blocos frios no próprio bloco:** ao congelar um bloco de 64 episódios, as entradas do índice dos não pendentes saem da RAM e vão para o fim do registro do bloco no frio. Na RAM fica um filtro Bloom dos termos do bloco: 16 bits por termo, 8 funções, guardado como texto de 6 bits por caractere e testado sem decodificar.
    - Na consulta, os blocos cujo filtro diz "pode ter" um termo são lidos, e as entradas deles entram na pontuação. A leitura é a mesma que já acontecia, porque pontuar um episódio do bloco já lia o bloco. Um falso positivo (cerca de 0,1%) só custa uma leitura.
    - O desempate do Top-K é total (nota, depois número do episódio), então a ordem em que os candidatos chegam não muda o resultado.
    - Blocos congelados por versões anteriores continuam com as entradas na RAM.
  - **Curva emocional compactada como número:** antes era uma lista de um elemento; o resumo aceita as duas formas.
- **Defeito encontrado no caminho:** a primeira versão do filtro tinha falsos negativos. `(h2 >>> 0) | 1` volta a ser um inteiro com sinal, e um passo negativo dava índice negativo. A obra de 600 capítulos divergia no 549, e o teste de blocos frios contra tudo quente falhou. Corrigido com `(h2 | 1) >>> 0`. Agora há um teste de propriedade: 0 falsos negativos e 39 falsos positivos em 40 mil consultas.
- **Conferência:**
  - 600 capítulos (modo leve, frio em disco) idênticos aos da v4.68, capítulo a capítulo;
  - teste de blocos frios contra tudo quente e da retomada no meio deles;
  - recuperação igual à varredura completa;
  - na memória de teste, as entradas na RAM caem de 975 para 530, e as que saíram são exatamente as dos episódios congelados não arquivados;
  - consulta sem termo em comum continua sem ler bloco nenhum;
  - também ficou mais rápido: 600 capítulos em 72 s contra 85 s.
- **Texto:** inalterado (hash `3686ada4…`, 600 capítulos iguais, mesmas palavras em 10.000; A/B não se aplica).

## Incremento 68 · 2026-12-17 · v4.68.0 · P02-G-01 (10.000 capítulos: feito, mas o critério de heap ainda não)

- **A corrida:** `tools/escala-incremental.mjs`.
  - Configuração: modo leve, janela de 6 capítulos, armazenamento e frio em disco, cedendo o laço de eventos a cada capítulo, heap medido depois de coletar o lixo a cada 250 capítulos.
  - Resultado (registro em `docs/desenvolvimento/escala/registro-10000.json`):
    - **10.000 capítulos e 11,5 milhões de palavras em 75 minutos;**
    - **heap de 41 MB (capítulo 1.000) para 89 MB (capítulo 10.000); RSS de 583 MB;**
    - 80 mil registros (411 MB) no disco.
  - **Crescimento depois do aquecimento: 5,28 MB a cada 1.000 capítulos, acima do critério de 5.** A tarefa continua aberta, e o teste do critério fica como `it.fails`.
- **Como cheguei lá, medindo antes de cada mudança** (heap a cada 250 capítulos e snapshots do heap nos capítulos 1.000 e 2.000, comparados por construtor, por mapa e por dono):
  1. **Medição:** um laço que nunca cede o laço de eventos não deixa as escritas assíncronas do armazenamento rodarem. Cada página fica presa numa promessa, e o heap crescia 0,16 MB por capítulo. Cedendo o laço, como o site e o Worker fazem, foi para cerca de 17 MB a cada 1.000.
  2. **Escritas pendentes:** o array `ESCRITAS` guardava todas as promessas para sempre (8 por capítulo). Agora guarda só as pendentes. `persistir()` continua contando todas.
  3. **Acessores compartilhados:** cada coisa do mundo (`aceso`, `aberto`) e cada campo de episódio congelado na memória episódica ganhava um par get/set e um contexto próprios: cerca de 21 mil pares a cada 1.000 capítulos. Agora há um par por nome de campo, e o objeto aponta para a sua instância (ou para o seu endereço no bloco) por um símbolo não enumerável. Resultado: 16,8 → 11,1 MB a cada 1.000.
  4. **Curva emocional compactada:** a lista de valores de um capítulo que já saiu do log vira a média. O resumo dá o mesmo número; um teste compara as curvas com e sem janela.
  5. **Cache de filtros Bloom do frio:** limitado a 64 entradas. Antes era um por segmento, para sempre.

  Sem checkpoints no laço, os itens 2–5 levaram a inclinação a 5,6 até o capítulo 3.000. Até o 10.000, ficou em 5,28.
- **O que ainda cresce** (snapshot, cerca de 6 MB a cada 1.000 capítulos): índices que têm uma entrada por episódio ou por entidade e ficam na RAM:
  - esqueletos e índice de termos da memória episódica;
  - `porChave` e `ultCapEnt` do núcleo;
  - `tentativaOk` e `ativouPorNome` do grafo causal;
  - segmentos do frio.

  Fechar o critério exige paginar esses índices (a parte antiga no frio, com o mesmo resultado nas consultas). É uma reforma de semântica delicada, sobretudo no grafo causal, e fica como próximo passo.
- **Também medido:** o tempo por capítulo sobe de 0,2 s (capítulo 1.000) para 0,7 s (capítulo 10.000). Existe um custo que cresce com a obra, ainda não isolado.
- **Texto:** inalterado (hash `3686ada4…`; A/B não se aplica). O formato persistido não muda: os símbolos não são serializados, e o checkpoint recria os acessores.

## Incremento 67 · 2026-12-17 · v4.67.0 · P02-E-02 (exportação do texto completo lê páginas do armazenamento)

- **O que faltava:** numa obra paginada, os capítulos antigos ficam na memória só como esqueleto (número e `arquivado`), com o texto vazio. Os textos estão na coleção `capitulos` do armazenamento. Juntar os textos de `obra.capitulos` dava um livro com buracos, e ler tudo do armazenamento de uma vez trazia a obra inteira de volta para a memória.
- **O que foi feito:**
  - `exportarTextoCompleto(fonte, { armazenamento, formato })`: gerador assíncrono, um pedaço por capítulo, em ordem.
    - Se o capítulo está na memória, usa esse texto. Se está arquivado, lê só a página dele: pela obra (`obra.lerCapitulo`) ou pelo armazenamento, no caso do salvo paginado.
    - Confere cada texto com o hash da obra (`obra.hashes`, agora exposto, ou `salvo.hashes`), ou com o da própria página.
    - Página ausente ou alterada interrompe a exportação, dizendo qual capítulo e por quê.
    - Formatos `txt` e `md` (o cabeçalho "Capítulo…" vira seção, como no site).
  - `exportarTextoPara(fonte, escrever, opcoes)`: espera cada escrita (arquivo, stream, download) antes de ler a próxima página.
- **Testes** (`tests/persistencia/paginacao.test.js`):
  - Do salvo paginado de 300 capítulos: os 300 saem em ordem e conferem com os hashes da obra contínua. As 294 páginas arquivadas são lidas uma a uma, sempre alternando leitura e escrita, então nunca há mais de uma página fora da janela na memória.
  - O `md` sai com seções.
  - Uma página adulterada para em "capítulo 7 não confere". Sem armazenamento, a mensagem diz como resolver.
  - Uma obra montada de 24 capítulos com janela de 6, exportada, sai igual ao texto da obra contínua, caractere por caractere.
- **Defeito encontrado no caminho:** o capítulo arquivado guarda `texto: ''`, não `null`. Ler `c.texto ?? null` tomava o vazio como texto. A exportação usa a marca `arquivado`.
- **Texto:** inalterado (hash `3686ada4…`; A/B não se aplica). O formato persistido não muda.
- **Suíte:** 510 testes passaram, com 2 falhas por tempo limite em `motor.test.js` (releitura e saga), testes de geração que este incremento não toca. Rodados isoladamente, a saga passa e a releitura leva 63 s (limite de 60).
  - A geração está na mesma velocidade da v4.64: 35–39 s contra 34–37 s para a obra de 10 capítulos.
  - O teste já estava no limite, e a suíte ficou mais longa com os testes de 300 capítulos rodando em paralelo.
  - O tempo limite da releitura subiu para 120 s, igual ao da saga.

## Incremento 66 · 2026-12-17 · v4.66.0 · P02-E-01 (obra paginada salva e retomada sem regenerar)

- **O que faltava:** o checkpoint completo (v4.3) e a janela de memória com os textos no armazenamento (v4.4–v4.19) já existiam, mas não havia como salvar uma obra paginada:
  - `salvarObra` espera a obra montada, com os textos na memória. O site guarda todos os capítulos do lado dele, o que contradiz a paginação;
  - parar a geração (`controle.parar`) termina o gerador sem montar a obra;
  - as escritas do armazenamento ficavam pendentes sem que quem salva soubesse quando terminavam.
- **O que foi feito:**
  - `salvarObraPaginada(checkpoint, opcoes, { recentes })` monta o salvo a partir do checkpoint do último capítulo:
    - o hash de todos os capítulos;
    - o texto só dos capítulos que o chamador ainda tem na memória (os últimos da janela);
    - os demais marcados como `arquivado`, com os textos na coleção `capitulos` do armazenamento;
    - o próprio checkpoint;
    - o campo `paginado` (quantos textos estão no armazenamento).
  - Ao parar, o gerador expõe `controle.persistido`, a promessa das escritas pendentes. Quem salva espera por ela antes de guardar.
  - O formato continua legível pelos leitores antigos (campos novos opcionais; `validarSalvo` já aceitava capítulos arquivados com hash), então `VERSAO_SALVO` não sobe.
- **Teste obrigatório** (`tests/persistencia/paginacao.test.js`): uma obra de 301 capítulos com janela de 6 para no 300, salva e retoma.
  - O salvo tem 300 hashes e 6 textos; os outros 294 estão no armazenamento, com o mesmo hash.
  - A retomada gera só o 301 (pelo checkpoint), em menos de 1 s contra cerca de 40 s para refazer, e ele sai igual ao da obra contínua.
  - Salvo adulterado (hash ou texto recente) é recusado com o motivo.
- **Medido** (300 capítulos, modo leve, 800 palavras):
  - geração: 42 s;
  - checkpoint: 15 MB no capítulo 300, contra 2,3 MB no 30. Ele cresce cerca de 0,045 MB por capítulo porque o frio padrão é em memória e vai junto no checkpoint;
  - heap: 307 MB.

  Isso não impede a retomada, mas pesa para os 10.000 capítulos de P02-G-01.
- **Texto:** inalterado (hash `3686ada4…`; A/B não se aplica).

## Incremento 65 · 2026-12-17 · v4.65.0 · BUG-035 (a ação sai da gramática composicional)

- **O defeito:** a gramática composicional (`sintaxe.js`: sintagmas com traços, regência por frame de valência, coordenação com elipse, subordinação com o modo que a conjunção pede) existia, mas quase não era usada:
  - só `agirComposto` passava por ela, com 30% de chance e só em frase longa;
  - na obra de teste, foram 2 tentativas e 0 frases;
  - as ações (`G.agir`) eram 20 moldes de texto concatenado.
- **Causa:** a realização da ação ficava no molde; a estrutura era um caminho lateral.
- **O que foi feito:** `prosa.agir` passou a montar a frase pela gramática:
  - o sujeito é SN ou pronome com traços (gênero, número, pessoa);
  - o predicado é SV, a partir do verbo, do objeto e da preposição do léxico, com contração;
  - a frase é uma das 17 construções: oração simples, com adjunto, coordenação aditiva, ternária ou adversativa com elipse do sujeito, subordinada temporal ou simultânea anteposta, reduzida de gerúndio (anteposta, posposta ou intercalada), perífrase `ia` + infinitivo e comparativa;
  - ficam como molde só três frases curtas fixas ("Silêncio.", "Ela riu.") e o molde de gesto com predicado pronto;
  - a construção usada fica na frase (`f.sintaxe`). O caminho longo (`composta`), os figurantes e o roteiro de cena (`G.oracaoDe`) também registram a construção.
  - `sintaxe.js` ganhou:
    - a subordinada `simultanea` ("enquanto");
    - o advérbio pré-verbal (`adv`);
    - `oracaoPronta`, para orações vindas de outro gerador;
    - `reduzidaGerundio` e `semPonto`;
    - a opção `pronominal`: o clítico vem do léxico da prosa e não do frame genérico, então "sentou no degrau" continua assim.
- **Defeitos encontrados no caminho:**
  - preposição final do "meio" do verbo: "com força" virava "com forç" + "a" (também em `agirComposto`);
  - gesto pronominal no infinitivo ("ele se balançar nos calcanhares") agora sai conjugado;
  - "Ele esperou." com sujeito feminino passa a "Ela esperou.".
- **Resultado:**
  - ações pela gramática: 69% na obra adversarial (2 capítulos) e 59% em 6 obras de 6 capítulos (antes: 0%);
  - o restante é combate, chegadas, notícias de agentes e frases curtas fixas, ainda em molde.
- **Texto:** idêntico ao da v4.64 (hash do piloto `3686ada4…`, 1.900 frases comparadas uma a uma). A estrutura reproduz o que o molde produzia e agora decide concordância, elipse e contração. O hash da história não muda com a semente da linguagem (3/3).
- **A/B** (48 obras × 8 capítulos, contra a v4.64): neutro, todas as diferenças com |t| < 0,3. As poucas frases que mudam vêm das três correções.
- **Teste de memória (BUG-031) corrigido na medição, não no limite:** o crescimento dos snapshots do núcleo media o tamanho no capítulo 40 e no 99. Os snapshots são renovados de tempos em tempos (o tamanho volta a cerca de 1 KB). Na história de 100 capítulos, que mudou um pouco com as correções, a renovação caiu no capítulo 40, o que deu 0,18 KB por capítulo.
  - Pela curva de 5 em 5 capítulos, as duas versões são praticamente iguais: 11,3 KB contra 11,9 KB no capítulo 99.
  - O teste passou a medir o pico até cada ponto: 0,049 KB por capítulo antes e 0,068 agora, com o limite mantido em 0,12.

## Incremento 64 · 2026-12-17 · v4.64.0 · BUG-034 (caminho para a validação humana dos avaliadores)

- **O defeito:** os avaliadores (`avaliarQualidade`, `pontuarCapitulo`) foram calibrados só contra estragos sintéticos (AUC fora da amostra). Isso mede se distinguem texto bom de texto estragado, não se concordam com leitores. As notas por volta de 90–95 pareciam validadas sem ser (seção 105: "utilizar avaliações humanas cegas quando disponíveis"; "separar calibração e validação").
- **O que foi feito:** não há avaliações humanas, e nada aqui as inventa. O que existe é o caminho completo para obtê-las e usá-las:
  - **protocolo (`PROTOCOLO_HUMANO`, h1):** seis perguntas de 1 a 5 (clareza, prosa, interesse, personagens, diálogos, variedade), cada uma ligada à dimensão automática correspondente, com instruções e mínimos (3 avaliadores, 24 trechos, alfa 0,4);
  - **pacote cego (`montarPacote`, `tools/avaliacao-humana/gerar-pagina.mjs`):** 24 trechos de 12 obras (dois universos), metade passada por um dos estragos da calibração, embaralhados, com ids anônimos. O gabarito e as notas automáticas ficam em arquivos separados;
  - **página `docs/avaliacao-humana/avaliar.html`:** autônoma; guarda as notas no navegador e exporta as respostas em JSON;
  - **análise (`analisarAvaliacoes`, `tools/avaliacao-humana/analisar.mjs`):**
    - alfa de Krippendorff (intervalar) entre avaliadores;
    - Spearman entre a média humana e a nota automática, por dimensão, separado em calibração e validação;
    - intervalo de 95% por bootstrap;
    - AUC humana contra os estragos (se os leitores percebem o estrago);
  - **estado honesto (`estadoValidacao`):** "validado" só com amostra mínima, concordância aceitável e correlação positiva fora da amostra (com o intervalo acima de zero). Simulação nunca conta como validação;
  - **exposição:** `VALIDACAO_CALIBRACAO` agora tem `sintetica` e `humana`; hoje, `humana.estado` é "sem avaliações humanas". A nota de `pontuarCapitulo` carrega `validacaoHumana` com esse estado.
- **Testes:**
  - o adversarial do BUG-034 passou a `it`, conferindo o estado e o aviso na nota;
  - outro teste confere que o pacote e a página não vazam o gabarito;
  - a estatística é conferida (alfa 1 com concordância perfeita, Spearman 1 com ordem igual);
  - avaliadores simulados correlacionados dão alfa acima de 0,6 e Spearman acima de 0,6, com intervalo acima de zero; e ficam como "simulação";
  - avaliadores que chutam dão "concordância insuficiente", e amostra pequena dá "amostra insuficiente".
- **Para fechar a validação de verdade:**
  1. pelo menos três pessoas avaliam os 24 trechos na página;
  2. os JSON exportados vão para `docs/avaliacao-humana/respostas/`;
  3. rodar `node tools/avaliacao-humana/analisar.mjs`.

  Se o estado vier "avaliador automático discorda dos humanos", a calibração precisa ser refeita com os dados humanos, separando calibração e validação.

**Texto do piloto:** idêntico (hash `3686ada4…`; A/B não se aplica).

## Incremento 63 · 2026-12-16 · v4.63.0 · BUG-033 (ritmo por arco, com realimentação)

- **O defeito:** `alvoTensao` era uma curva global (0,32 + 0,38 × posição na obra) com ciclo fixo de 4 capítulos. Numa obra de 100 mil capítulos, a tensão subiria uniformemente até o fim (seção 61).
- **A correção (seções 61 e 65):**
  - **alvo por arco (`arcoDoCapitulo`):** sequências de 24 capítulos divididas em arcos de 4 a 8, com tamanho por hash (O(1) por capítulo; 2.000 cálculos no capítulo 99.000 em menos de 200 ms);
  - **forma de cada arco:** sobe até o clímax (72% do arco) e desce na resolução, com intensidade própria (0,62 a 0,90);
  - **sem tendência global:** a média por trecho de 2.000 capítulos varia menos de 0,03 ao longo de 100 mil; só o fim da obra ganha o reforço do clímax final;
  - **realimentação:** a tensão observada é suavizada (média móvel exponencial, α=0,5); o pedido é o alvo mais 0,6 × erro, entre 0,1 e 0,95;
  - **histerese:** depois de dois capítulos acima do alvo (+0,1), descanso (pedido de no máximo 0,3, mesmo no clímax do arco) até a tensão suavizada voltar para baixo do alvo, sem oscilar. Um teste antigo ("depois de dois capítulos tensos, o arco calmo ganha") pegou a primeira versão, em que o descanso ainda pedia tensão alta no clímax;
  - **decisões registradas:** subir, baixar, manter, descanso, em `narrativa.controleRitmo`;
  - **alavanca nova:** o planejador do capítulo compõe pelo pedido. "Respiro (ritmo)" troca a cena mais tensa por uma pausa; "pressão (ritmo)" troca uma de enchimento por uma ameaça. A pontuação do plano inclui −força × distância entre a tensão do plano e o pedido (`forcaRitmo`, padrão 3);
  - **modo anterior:** `experimento.ritmoAntigo` volta à curva antiga (`alvoTensaoAntigo`).
- **Acompanhamento do alvo** (6 obras de 40 capítulos, do 9º em diante):
  - curva antiga: correlação 0,19, distância 0,22;
  - controlador sem a alavanca de composição: correlação 0,08;
  - com a alavanca: correlação 0,20, distância 0,15.
  - Limite: a tensão medida varia pouco (desvio de 0,07): as cenas mudam o tipo, mas a medida (média dos tipos de cena e proporção de frases de oposição) é estreita. Melhorar a medida é a P07-B (diretor de 28 dimensões).
- **A/B (mesmo avaliador, contra a v4.62):** 48 obras de 8 capítulos, idênticas (o plano dos primeiros capítulos vem do piloto); 24 obras de 40 capítulos, nova +0,04, antiga +0,01, 4-gramas novos +0,12. Neutro.
- **Testes:** o adversarial do BUG-033 passou a `it`; um teste novo confere arcos de 4 a 8 com subida e resolução, a ausência de tendência em 100 mil capítulos, o custo O(1), as decisões do controlador, os métodos de ritmo no plano e o modo antigo.

**Texto do piloto:** idêntico (hash `3686ada4…`).

## Incremento 62 · 2026-12-16 · v4.62.0 · BUG-028 (memória de saturação) e um defeito latente do modo de decisão

- **Benchmark da seção 103, reproduzido** (6 obras de 40 capítulos, dois universos):

  | Capítulos | 4-gramas novos | Núcleos repetidos | Frases repetidas literalmente |
  |---|---:|---:|---:|
  | 1–10 | 81,2% | 0% | 0% |
  | 11–20 | 62,9% | 16,1% | 5,9% |
  | 21–30 | 55,5% | 15,6% | 9,4% |
  | 31–40 | 51,5% | 27,6% | 11,5% |

  As maiores fontes de cópia literal são frases de catálogo: obstáculo, ação, núcleo, sequela, emoção, consequência, coda, orientação e seleção.
- **Correção (seção 103: janelas móveis e memória de saturação):**
  - a obra guarda, numa janela móvel de capítulos, quantas vezes cada sentença (de mais de 20 caracteres) apareceu, e recusa a frase que seria a terceira ocorrência dentro da janela;
  - a geração segue com outra escolha; a revisão também consulta a memória ao inserir um desvio;
  - o núcleo com evento (o desfecho, que precisa ser contado) passa, e fica contado;
  - a memória vai no checkpoint e esquece o que sai da janela;
  - opções: `janelaSaturacao` (padrão 10), `limiteSaturacao` (padrão 2), `semSaturacao`; contagens em `continuidade.saturacao`.
- **Calibração pelo A/B (mesmo avaliador, contra a v4.61):**

  | Variante | Resultado |
  |---|---|
  | janela 50, limite 1 | frases repetidas −4,0 p.p. e 4-gramas novos +0,76, mas capítulos 38 palavras mais curtos e nota antiga −0,21 (t=−3,1). Reprovada |
  | janela 25 | −3,5 p.p., mas capítulos −25 palavras e antiga −0,15 (t=−2,0). Reprovada |
  | janela 10, limite 1 | livros curtos com antiga −0,19 (t=−2,3). Reprovada |
  | **janela 10, limite 2 (adotada)** | 48×8: nova +0,03, antiga −0,01, multi 0,00; 24×40: nova −0,09, antiga −0,06, frases repetidas −0,15 p.p. (t=−2,0). Neutro na nota, menos repetição |

- **Limite honesto:** a memória evita repetição concentrada, mas não muda a queda de novidade a longo prazo (no benchmark, 51,2% de 4-gramas novos na última década; antes, 51,5%). Os catálogos são finitos: janelas maiores só trocam repetição por texto mais curto, e o avaliador percebe isso. A correção de fundo é gerar variedade: gramática composicional (P09-B) e operadores criativos (P12-B). Registrado nessas tarefas.
- **Defeito latente corrigido (do modo de decisão, v4.54):**
  - criar uma instância de objeto registra um "desfazer" no diário do mundo, e os objetos que a cena instancia no começo ficavam com esse desfazer pendente;
  - a primeira frase recusada depois apagava o objeto da cena, e o acaso do mundo (um objeto que some) passava a depender da prosa;
  - a saturação, ao recusar mais frases, revelou o problema: o hash da história divergiu em 1 de 3 obras;
  - agora a cena fecha a transação logo depois de instanciar. A invariância voltou: 12 de 12 obras com o mesmo hash da história trocando só a semente da prosa;
  - só essa correção, no A/B: neutra (nova +0,05, antiga 0,00).
- **Testes:** o BUG-028, que era um marcador, ganhou dois testes reais: nenhuma frase aparece mais de duas vezes na janela (e, sem a memória, aparece); a memória vai no checkpoint e a retomada é idêntica.

**Texto do piloto:** novo hash `3686ada4…`; `semSaturacao` dá `f3cf54af…` (a correção da instância também muda o texto).

## Incremento 61 · 2026-12-16 · v4.61.0 · BUG-027 (retórica de importância com pré-condição)

- **O defeito:** expressões de importância saíam sem lastro.
  - A principal fonte era a avaliação (Labov), dita antes do desfecho em 40% das cenas, sorteada de uma lista sem olhar o que acontecia depois: "Então aconteceu o que ninguém esperava.", "Foi aí que alguma coisa mudou.", "O que veio depois ele ia lembrar por muito tempo.".
  - Havia também "pela primeira vez", "finalmente" e "compreendeu" soltos.
- **A correção (módulo `retorica.js`):**
  - **`RETORICA_PRECONDICOES`:** as sete expressões da seção 77 (e variantes), cada uma com o requisito e o verificador:
    - transformação: desfecho sim ou "não, e pior", com evento que transforma (ferir, morrer, revelar, interferir, relação forte, consequência real);
    - baixa expectativa: "sim, mas", "não, e pior", ou interferência;
    - pela primeira vez: os eventos da cena não aconteceram antes ao mesmo agente;
    - finalmente: desfecho sim com espera anterior (objetivo de capítulo anterior, tentativas ou objetivo-pai antigo);
    - mudança duradoura;
    - compreensão: saber adquirido, ou o reconhecimento da própria emoção;
    - o pior por vir: consequência futura pendente na cascata.
  - **Frase comum:** a expressão destacável sem fundamento sai ("Finalmente, Gojo abriu a porta." vira "Gojo abriu a porta."); a outra faz a frase ser recusada. Ficam de fora o uso relativo ("pela primeira vez em dias") e a comparação ("como quem faz isso pela primeira vez").
  - **Avaliação:** fica como promessa e é conferida depois do desfecho, contra os eventos da cena. A que prometia demais sai do texto.
  - **Contagens:** em `continuidade.retorica`. Em 6 obras de 8 capítulos: 23 avaliações retiradas, 12 mantidas, 21 expressões soltas retiradas, 12 verificadas.
  - **Modo anterior:** `experimento.retoricaLivre` volta a ele (texto da v4.60, hash `82f7d2e9…`).
- **A/B (mesmo avaliador, v4.60 × v4.61):**

  | Teste | Resultado |
  |---|---|
  | 48 obras de 8 capítulos | nova −0,10 ± 0,08, antiga −0,11 ± 0,06 (t=−1,8), multi −0,03 ± 0,03 |
  | 24 obras de 40 capítulos | nova +0,22 ± 0,12, antiga +0,15 ± 0,10; frases repetidas −0,05 |

  Neutro.
- **Testes:** o adversarial do BUG-027 passou a `it`, com casos com e sem fundamento para cada expressão e a conferência da avaliação numa obra.
- **Também:** `continuidade` agora expõe `finalidadesDescricao` e `descricoesSemFinalidade` (da v4.60).

## Incremento 60 · 2026-12-16 · v4.60.0 · BUG-025 (toda descrição tem finalidade, decidida antes do texto)

- **O defeito:** a descrição era sorteada do ambiente, sem finalidade (seção 78). Era enchimento.
- **A correção:** antes de descrever, a cena decide a finalidade, pela ordem abaixo, e o detalhe segue a finalidade:
  - **atmosfera:** a primeira da cena;
  - **mudança ambiental:** a hora ou o clima mudaram desde a última descrição (detalhe de luz);
  - **estado emocional:** o protagonista sente algo forte, uma vez por cena (detalhe de luz);
  - **importância:** um objeto plantado que está na cena ("Os olhos pararam no X…" ou o próprio objeto);
  - **pista:** cena de investigação com mistério aberto, um objeto da cena;
  - **contraste:** a cena muda de tensa para calma, ou o inverso;
  - **tema:** a cena tem assunto;
  - **percepção:** o que o protagonista percebe do lugar.

  Se o detalhe pedido não sai, recua para percepção, registrada como tal. `experimento.descricaoLivre` volta ao modo anterior: o texto da v4.59, hash `302d4e11…`.
- **O que o A/B ensinou (mesmo avaliador, v4.59 × v4.60, 8 variantes):**
  - cortar as descrições sem finalidade derrubava a nota (nova −0,47, antiga −0,56, multi −0,29, todos significativos), porque as medidas de faixa humana sentem falta delas (tamanho médio das frases, peso das 10 palavras mais usadas);
  - descrever o objeto do roteiro como importante repetia moldes (diversidade −1,7); importância ficou só para o plantado;
  - acrescentar uma oração emocional ("…e até isso parecia pesar") custava 0,6 ponto; ficou opcional (`emocaoComOracao`).

  A versão adotada mantém o volume (20,3 descrições por capítulo, contra 20,2) e muda o critério de escolha.
- **A/B final:**

  | Teste | Resultado |
  |---|---|
  | 48 obras de 8 capítulos | nova −0,05 ± 0,12, antiga −0,02 ± 0,10, multi −0,03 ± 0,06; naturalidade −0,10 |
  | 48 obras de 40 capítulos | nova −0,09 ± 0,08 (t=−1,1), antiga −0,11 ± 0,07 (t=−1,6); frases repetidas −0,03; tamanho +0,4% |

  Neutro.
- **Testes:** o adversarial do BUG-025 passou a `it`. Um teste novo confere que as finalidades são da lista da seção 78, que a primeira descrição de cada cena é de atmosfera ou de percepção, que há mais de três finalidades diferentes, e que o modo anterior não registrava finalidade.
- **Fora do escopo:** o título do defeito também fala de "ações sem finalidade". O teste do critério cobre as descrições. As ações do mundo já vêm do roteiro da cena desde a v4.56; as de prosa (gestos) seguem sem finalidade registrada.

**Texto do piloto:** novo hash `82f7d2e9…`.

## Incremento 59 · 2026-12-16 · v4.59.0 · BUG-022 (o inventário do viajante influencia a geração)

- **O defeito:** `adaptarViajante` marcava o que o viajante trazia e o que deixava de funcionar no universo de destino, mas a obra não usava esse inventário. Nada aparecia no texto nem virava posse.
- **A correção:**
  - **chegada:** a frase de chegada diz o que veio nos bolsos (até três objetos, com artigo pelo gênero do léxico, e "mais algumas coisas") e o que não dá sinal de vida por falta de tecnologia;
  - **posse:** na primeira cena, o viajante guarda os objetos que funcionam, num evento `pegar` de verdade (posse no núcleo). Assim eles seguem no inventário da próxima travessia (`viajante()`); o que não funciona não vira posse;
  - **cenas:** de vez em quando (chance de 0,3 por cena, decidida pela cena) há um gesto com um pertence: olhar, conferir, apertar no bolso, ou girar entre os dedos se o objeto é pequeno. É só prosa e não muda o mundo;
  - **objeto fora do léxico:** ganha um nome feito na hora, no mesmo formato (gênero pela terminação).
- **Limite do modelo:** no núcleo, todo objeto pertence a um lugar (a entidade é lugar e nome). Por isso o pertence não é levado fisicamente de cena em cena: a posse fica registrada a partir do lugar da chegada, e os gestos são de prosa.
- **Testes:** o adversarial do BUG-022 passou a `it`. Um teste novo confere a chegada, a posse no núcleo (sem o celular), os gestos e a próxima travessia.
- **A/B com o mesmo avaliador (24 obras com viajante, 6 capítulos, v4.58 × v4.59):** nova −0,13 ± 0,26 (t=−0,5), multi +0,05 ± 0,14 (t=0,4). Neutro.

**Texto do piloto:** idêntico (hash `302d4e11…`); só obras com viajante mudam.

## Incremento 58 · 2026-12-16 · v4.58.0 · BUG-020 (a revisão reconcilia os eventos das frases que corta ou troca)

- **O defeito:** a revisão do capítulo corre depois que os eventos das frases já foram confirmados no núcleo.
  - Ela só protegia frases de certos tipos (`COM_EVENTO`) ou com incidente (`f.evento`). Por isso podia apagar a única frase que contava um acontecimento ligado por `f.ev`, e o evento ficava sem frase.
  - As trocas de texto (gramática, correferência, conectivo) não conferiam o evento da frase.
  - Reproduzido na v4.57: uma frase redundante que era a única a contar o evento `e1` foi apagada, e `e1` ficou sem frase.
- **A correção (`revisarCapitulo`):**
  - **corte:** não apaga a última frase que conta um acontecimento (`mantida`). Pode apagar uma frase cujo acontecimento continua contado em outra (`removida`); o evento da cena, que muitas frases carregam, não protege a frase;
  - **troca:** desfaz a troca de texto cujo resultado contradiz o evento da frase (`desfeita`) e registra as conferidas (`conferida`);
  - **conferência final:** todo acontecimento que alguma frase contava continua contado (`eventosPerdidos`);
  - **contagens:** `critica.revisao.reconciliados` soma as decisões da obra (mantida, removida, desfeita, conferida, perdidos).
- **Teste:** o adversarial do BUG-020 passou de `it.fails` a `it`, com dois casos construídos (a frase única mantida; a troca de pronome que contradiria "pegar o copo", desfeita) e a obra real com zero acontecimentos perdidos.
- **Ainda em aberto:** confirmar os eventos só depois da revisão é a P11-E-01 (a invariante 10 continua `it.fails`). Esta etapa resolve a divergência sem mudar a ordem: a revisão não pode mais desfazer, no texto, o que o núcleo já confirmou.

**Texto do piloto:** idêntico (hash `302d4e11…`; o modo anterior também segue igual). Nos livros medidos, a revisão não chegou a tocar frases com acontecimento: o defeito era latente.

## Incremento 57 · 2026-12-16 · v4.57.0 · P02-D-01 (todos os sorteadores no checkpoint)

- **Auditoria dinâmica:** com `Math.random` instrumentado, 3 obras (dois universos e o modo anterior) não usaram nenhum sorteio fora dos geradores com semente. A única chamada encontrada era inócua (`Math.random() < 0`, sempre falsa, num contador de observabilidade) e foi retirada.
- **Cobertura do checkpoint:** os geradores nomeados entram no checkpoint como `rng:<nome>`:
  - o da prosa (`obra`);
  - os sete por subsistema (`SUBSISTEMAS_DECISAO`, agora exportado);
  - `mundo`, `discurso`, `dialogo`, `focal`, `cascata` e `diretor`.

  O único gerador criado depois da montagem da lista (o do relógio) reaproveita um que já estava nela.
- **Teste:** numa obra de 60 capítulos, retomar em 10 pontos sorteados (com semente fixa, cruzando a troca de geração da memória de moldes no capítulo 50) dá o mesmo texto, capítulo a capítulo, e o mesmo hash da história da obra contínua.
- **O teste pega o defeito:** tirando do checkpoint os geradores por subsistema, ele falha.

  Observação: como, desde a v4.56, esses geradores são ressemeados no começo de cada capítulo, a retomada sairia idêntica mesmo sem eles; por isso o teste também confere a presença de cada um.

**Texto do piloto:** idêntico ao da v4.56 (hash `302d4e11…`).

## Incremento 56 · 2026-12-16 · v4.56.0 · P15-C-01 concluída: a decisão separada da prosa é o padrão

- **O padrão mudou:**
  - a história (o que acontece, quem sabe o quê, relações, mundo, escolhas, lutas) é decidida por cena, antes da prosa;
  - `experimento.decisaoJunta` volta ao modo anterior: o texto da v4.55 (hash `de9b19f6…`); `fluxoAntigo` continua dando o da v4.43;
  - novo texto do piloto: hash `302d4e11…`.
- **Recuperado nas obras longas:**
  - a fala pode citar um fato que os dois já sabem, como assunto (sem ensinar nada, sem evento). Isso devolve a variedade de vocabulário (0,553, igual à do modo anterior) e reduz os trechos de 3 palavras repetidos;
  - o sumário de passagem de tempo sai na mesma frequência do modo anterior (chance de 0,25 por cena).
- **Correções de retomada (checkpoint):**
  - entre capítulos, o diário do mundo fecha e as decisões do capítulo (plano, agentes, começo do enredo) recomeçam do zero, com os fluxos ressemeados, antes do checkpoint. Antes, a retomada no capítulo 60 ou 120 saía diferente;
  - a recusa por contradizer o evento planejado agora desfaz o que a frase candidata mexeu no mundo;
  - a ação elíptica do roteiro fecha a sua transação.
- **Recursos que o modo novo tinha perdido:**
  - **objeto plantado:** é o que o roteiro manda usar três vezes no mesmo capítulo. Ele volta à cena por decisão (metade das vezes, entre os objetos da cena) e pode ser colhido. Medido em 3 obras de 14 capítulos: 4 a 5 plantados, 1 a 3 colhidos;
  - **pauta:** até dois fatos por direção;
  - **leitor:** o "saber" do resumo da conversa é confirmado com a frase que o conta, e escolha, aposta e consequência ficam ligadas à frase que as realiza. O modelo do leitor vê 118 frases com informação (modo anterior: 120);
  - **chegadas:** a chegada decidida pelo incidente conta como chegada narrada.
- **Invariância:** com outra semente só da prosa, o hash da história é igual em todas as obras medidas.
- **A/B contra o modo anterior:**

  | Teste | Resultado |
  |---|---|
  | 48 obras de 8 capítulos | nova +0,15 ± 0,13, antiga +0,25 ± 0,10, multi +0,33 ± 0,08 (t=4,2) |
  | por dimensão | naturalidade +0,6, coesão +0,5, diálogos +1,2, diversidade −0,6 ± 0,6 |
  | 24 obras de 40 capítulos | nova −0,09 ± 0,12, antiga −0,03 ± 0,10 (neutro); frases repetidas −0,77 p.p. (t=−8); 4-gramas novos +0,23; capítulos 1,4% mais curtos |

- **Custo (100 capítulos):** +16% de tempo e +9% de memória.
- **Testes atualizados:**
  - o do roteiro: o padrão agora tem roteiro, e `decisaoJunta` não tem;
  - o do estado das coisas: no modo novo, só o roteiro mexe nas coisas (11 conferências em vez de 38, sem divergência). O evento de luz e porta é conferido no modo anterior.

## Incremento 55 · 2026-12-16 · v4.55.0 · P15-C-01 implementada (hash da história igual; ainda não é o padrão)

No modo `decisaoSeparada` (desligado por padrão):

- **O que faltava para a história não depender das palavras:**
  - os objetos da cena são escolhidos sem olhar o que a prosa já citou (o limite de menções por capítulo não vale para a escolha);
  - o incidente do mundo sorteia entre os objetos em ordem fixa (por nome), e não na ordem em que a prosa os mencionou;
  - o incidente decidido acontece mesmo que a frase dele não passe.
- **Hash da história (`historiaCanonica`, `hashHistoria`):**
  - é a fábula em ordem canônica: dentro de uma cena, mantém a ordem entre acontecimentos que mexem na mesma coisa (o mesmo objeto, o mesmo fato para a mesma pessoa, a mesma relação, o mesmo estado);
  - a ordem entre acontecimentos independentes é do discurso, e o hash não depende dela.
- **Medição:** com outra semente só da prosa, o hash da história saiu igual em 18 de 18 obras (v1–v6, w1–w6, várias durações). Sem o modo, ou com outra semente da obra, o hash muda.
- **Qualidade do modo:**
  - a prosa não fala com quem não está na cena;
  - uma ação a mais por cena no roteiro devolve à prosa os verbos do mundo;
  - o sumário iterativo fecha a seção anterior (a quebra vem depois dele);
  - as rodadas de luta ficam entre 6 e 10, e o resto da luta é preenchido com prosa sem acontecimento novo;
  - uma mesma frase pronta aparece no máximo 3 vezes na janela de gerações.
- **A/B, 48 obras de 8 capítulos:** nova +0,13 ± 0,14, antiga +0,16 ± 0,08, multi +0,21 ± 0,07 (t=2,9). Por dimensão: diálogos +1,0, coesão +0,6, diversidade −0,7 ± 0,5.
- **A/B, 24 obras de 40 capítulos:** frases repetidas −0,74 p.p. (t=−6), 4-gramas novos +0,20; mas nota nova −0,20 ± 0,08 (t=−2,4) e antiga −0,14 ± 0,07 (t=−2,0), puxadas pela variedade de vocabulário, por trechos de 3 palavras e por menos nomes próprios. Dar à prosa 16 verbos que não mexem no mundo (`verbosSoProsa`) não ajudou e ficou opcional.

  Como o A/B das obras longas piora, o modo **não** vira padrão, e a P15-C-01 fica como implementada, não concluída.

**Texto do piloto:** idêntico (hash `de9b19f6…`).

## Incremento 54 · 2026-12-16 · v4.54.0 · P15-C-04 e P15-C-05 (mundo, falas e enredo fora da prosa)

No modo `decisaoSeparada` (desligado por padrão):

- **O texto não muda o mundo:**
  - `MW.aplicar` não muda o clima pelo que a frase diz e não "planta" um objeto porque a prosa o mencionou cinco vezes;
  - o estado escrito por uma frase candidata (aberto, aceso…) só vira evento quando a frase é aceita. Antes, desfazer uma frase rejeitada gerava um `mudar_estado` de volta, que ficava no histórico;
  - quem fala ou age sem estar na cena tem a frase recusada, em vez de "chegar" por causa dela.
- **O acaso do mundo é da cena:**
  - os objetos da cena são instanciados no começo dela;
  - os incidentes (luz falhando, objeto sumindo, chegada) só escolhem entre esses objetos e não olham quantas vezes a prosa os citou;
  - o portão do incidente e o fluxo do mundo vêm de sementes por (obra, capítulo, cena).
- **Enredo decidido uma vez:**
  - a escolha visível do protagonista é sorteada uma vez. Se a frase não passa, outra frase diz a mesma escolha;
  - a consequência, a pendência resolvida, a aposta e a interferência acontecem mesmo quando a frase recusada não as conta. Nesse caso, uma frase mais frouxa as conta;
  - a luta tem rodadas, técnica e acertos decididos pela cena, e não pelo tamanho do texto;
  - a rede de questões e as metas também sorteiam por chamada.
- **Testemunhas:** quem estava na cena só "vê" o que ainda não sabe e o que a pauta não vai contar.
- **Medição (outra semente só da prosa):**
  - `saber` e `mudar_relacao` saíram iguais em 12 de 12 obras: v1–v6 com 4 capítulos e w1–w6 com 6;
  - objetivo, escolha, consequência, desfecho, técnica e estado do mundo também saíram iguais nas 12;
  - 5 de 6 obras saíram com todos os eventos iguais cena a cena, ignorando a ordem dentro da cena. A que resta difere num par pegar/largar do fecho do roteiro.
- **A/B do modo ligado × desligado (48 obras de 8 capítulos):**
  - nova +0,30 ± 0,14 (t=2,2), antiga +0,32 ± 0,10 (t=3,3), multi −0,05 ± 0,07;
  - por dimensão: emocional +0,6, relevância +0,4, naturalidade +0,1; diálogos −0,5, coesão −0,4, diversidade −0,8.

  Ainda não vira padrão: isso é a P15-C-01, que pede o mesmo hash de eventos (inclusive a ordem) e "melhorar sem piorar".

**Texto do piloto:** idêntico (hash `de9b19f6…`).

## Incremento 53 · 2026-12-16 · v4.53.0 · P15-C-04 em implementação (consequências das conversas fora da prosa)

No modo `decisaoSeparada` (desligado por padrão):

- **Pauta da conversa:** cada cena sorteia, por (obra, capítulo, cena), o que cada um conta ao outro e o ato que mexe na relação (concordar, consolar, discordar, acusar…).
  - As falas só transmitem o que a pauta manda. O que ficou por dizer é dito no fecho da cena, numa frase de resumo ("Antes de se separarem, Gojo contou a Shoko que…").
  - A consequência de cada linha (na relação e na emoção) deu lugar à consequência da conversa, aplicada no fecho.
- **Decisões que a prosa influenciava:**
  - as escolhas do enredo, do afeto e da saga passaram a usar a escolha de decisão (`escolherD`);
  - a promessa feita numa conversa é decidida pela cena;
  - os objetos da cena saem da lista do ambiente, e não do inventário que a prosa foi mencionando.
- **Sorteios por chamada:** cada chamada ao enredo, à saga e ao afeto sorteia de uma semente própria: (método, capítulo, cena, n-ésima chamada desse método na cena). Assim, o que a prosa chamou antes não desloca os sorteios.
- **Medição:** em 6 obras de 3 capítulos, comparando `saber` e `mudar_relacao` com outra semente só da prosa, 1 saiu igual. Nas outras, a primeira diferença passou do capítulo 1 para o 2 ou o 3.
- **Ainda diverge:**
  - a percepção dos agentes ("percebeu");
  - as testemunhas ("viu");
  - o mundo que o próprio texto muda (`MW.aplicar` e os incidentes do mundo).

  Por isso a P15-C-04 continua em implementação.
- **A/B do modo ligado × desligado (48 obras de 8 capítulos):** nova +0,02 ± 0,16, antiga −0,01 ± 0,12, multi −0,02 ± 0,08. Agora é neutro; na v4.52 a multi caía 0,11.

**Texto do piloto:** idêntico (hash `de9b19f6…`).

## Incremento 52 · 2026-12-16 · v4.52.0 · P15-C-03 (estrutura da cena fora da prosa)

- **No modo `decisaoSeparada`:** o lugar, a companhia, o marcador de tempo e o salto de tempo (sumário iterativo) de cada cena saem de geradores da própria cena (obra, capítulo, cena).
  - A escolha é por torneio, ficando com a opção menos usada, como a da prosa. Mas a contagem é própria das decisões (chaves `dec:`, guardadas no checkpoint), então não depende da escrita.
  - O salto de tempo acontece mesmo quando a prosa não consegue contá-lo; nesse caso entra uma frase mínima ("Nos dias seguintes, a rotina seguiu igual.").
- **Resultado:** com outra semente só da prosa, as 9 obras medidas (3 de 4, 6 de 8 e 3 de 5 capítulos) saem com a mesma sequência de cenas (com as extras e as replanejadas), os mesmos lugares, companhias e dias. Os eventos `iniciar_cena`, `mover` e `viver_fora_de_cena` ficaram iguais.
- **Correções no roteiro de ações da etapa anterior:**
  - a composição descartada antes de virar frase devolve a ação ao roteiro;
  - no fecho da cena, uma ação dada como contada mas sem evento no núcleo acontece sem frase;
  - a ação que o mundo não comporta (objeto sem lugar) vira "pulada";
  - o teste confere ação por ação.
- **A/B do modo ligado × desligado (48 obras de 8 capítulos):** nova −0,13 ± 0,16, antiga −0,10 ± 0,12, multi −0,11 ± 0,07. A naturalidade é a dimensão que mais cai (−0,48 ± 0,21 na medição intermediária). Isso precisa ser resolvido antes de o modo virar padrão (P15-C-01).
- **Faltam:** as consequências das falas (P15-C-04) e o enredo (P15-C-05).

**Texto do piloto:** idêntico (hash `de9b19f6…`).

## Incremento 51 · 2026-12-16 · v4.51.0 · P15-C: caminho A (separar o que acontece da forma de dizer), primeira etapa

O autor escolheu o caminho A para a P15-C-01. A medição mostrou que ele é maior do que eu tinha estimado. Por isso a tarefa foi dividida em etapas no grafo:
- **P15-C-02:** roteiro de ações por cena;
- **P15-C-03:** estrutura da cena;
- **P15-C-04:** consequências das falas;
- **P15-C-05:** enredo;
- **P15-C-01:** integração, com o teste final e o A/B.

- **P15-C-02 (concluída):** `experimento.decisaoSeparada`.
  - **Geradores por subsistema:** enredo, afeto, saga, rede, metas, plano de cena e relógio, ressemeados a cada capítulo.
  - **Roteiro da cena:** os objetos da cena e o roteiro de ações do mundo (quem, o quê, com o quê) são sorteados só por (obra, capítulo, cena).
  - **A prosa:** só escolhe verbos sem efeito no mundo e conta as ações do roteiro, cada uma planejada e validada no núcleo antes da frase.
  - **O que a cena não contou:** é contado numa frase simples no fecho dela; só em último caso fica elíptico.
  - **Números:** em 2 obras de 3 capítulos, 24 de 26 ações foram contadas dentro da cena e 2 no fecho, nenhuma elíptica. Toda ação do mundo no núcleo corresponde a uma entrada do roteiro, e outra semente da prosa dá o mesmo roteiro na mesma cena.
  - **Sem a opção:** o texto é idêntico (hash `de9b19f6…`).
- **A/B da opção ligada × desligada (48 obras de 8 capítulos):** nova −0,09 ± 0,14, antiga −0,03 ± 0,12, multi −0,18 ± 0,11. A diferença não é significativa, mas pende para baixo. A opção fica desligada até a P15-C-01.
- **O que ainda diverge com outra semente da prosa** (3 obras de 4 capítulos, nenhuma com os mesmos eventos):
  - **a estrutura da cena:** os saltos de tempo do sumário iterativo e a companhia sorteados pela prosa;
  - **as consequências das falas:** `saber`, `mudar_relacao`;
  - **o enredo:** `objetivo`, `escolher`, `consequencia`.

  São as próximas etapas.

## Incremento 50 · 2026-12-16 · v4.50.0 · P10-A e BUG-026 (conversação proposicional)

- **BUG-026 — a resposta diz o que responde:** toda fala de resposta, recusa ou admissão traz `responde`, com a pergunta (id), o texto, o tipo, quem perguntou e o modo.
  - Sem pergunta pendente, a fala responde ao turno anterior do outro.
  - Sem turno, responde ao gesto do interlocutor ("Yaga olhou para a bandeirinha como quem espera um sinal") ou à situação.
  - Em 3 obras de 3 capítulos, as 32 respostas ficaram ancoradas: 24 a uma pergunta, 8 a um turno.
- **P10-A-01 — estado da conversa:** a conversa guarda o assunto e os assuntos secundários. Também guarda:
  - as proposições: quem disse o quê, se é verdadeira e a que respondeu;
  - as perguntas abertas e as respondidas, cada pergunta com id e tipo (lugar, pessoa, tempo, causa, quantidade, modo, coisa, sim/não, vaga).
  - `DLG.estadoConversa()` devolve tudo isso.
- **P10-A-02 — resposta sobre o conteúdo:** `responderPergunta` responde com o tipo pedido (pergunta de lugar recebe lugar: "Estava no cais."). As alternativas são:
  - recusar;
  - mentir de forma coerente: outro valor do mesmo tipo e nunca a verdade; sem alternativa, recusa;
  - dizer "não sei";
  - pedir esclarecimento, quando a pergunta é vaga.
  - `respostaCompativel` confere se a resposta serve à pergunta.
- **P10-A concluída.**

**Limite:** a obra registra o que cada resposta responde, mas ainda não gera as falas por `responderPergunta`, então uma resposta pode não ser do tipo da pergunta. Ligar isso muda o texto e precisa de A/B.

**Texto do piloto:** idêntico (hash `de9b19f6…`).

**P15-C-01 continua bloqueada:** espera a decisão sobre o critério.

## Incremento 49 · 2026-12-16 · v4.49.0 · P08-A (fábula × discurso)

- **P08-A-01 — ordem, duração e frequência:** `engine/src/fabula-discurso.js`.
  - **`fabulaDe`:** os eventos do núcleo em ordem cronológica, cada um com a duração real até o seguinte.
  - **`planoDeDiscurso`:** decide, sem tocar no núcleo:
    - **ordem:** cronológica, reversa, in medias res, retrospectiva ou dada, com as anacronias marcadas (analepse e prolepse);
    - **duração textual:** cena, sumário, elipse ou pausa;
    - **frequência:** repetitiva ("mais uma vez…") ou iterativa ("Duas vezes, Rui pegou a chave.").
  - **`realizarDiscurso`:** escreve o plano. As três versões do teste contam a mesma história (mesmo `hashFabula`, nenhum evento novo).
- **P08-A-02 — duas perspectivas:** a mesma fábula contada por Ana e por Rui.
  - O que o focalizador viveu ou testemunhou entra como visto.
  - O que ele não viu entra só se alguém lhe contou depois, e o fato contado precisa nomear quem fez e o quê ("Ana só ficaria sabendo depois: Rui pegou a chave."). Senão, fica de fora.
  - A distância muda o texto: de perto, com a percepção; de longe, só o fato.
- **P08-A concluída.**

**Limite:** a obra continua contando em ordem cronológica, e as frases por tipo de evento são moldes curtos. Ligar o plano de discurso à obra muda o texto e precisa de A/B.

**Texto do piloto:** idêntico (hash `de9b19f6…`).

**P15-C-01 continua bloqueada:** espera a decisão sobre o critério (ver incremento 48).

## Incremento 48 · 2026-12-16 · v4.48.0 · P11-B (cobertura nas dimensões) — e a P15-C-01 bloqueada por critério

- **P11-B-01 — estado de cada crítico e de cada dimensão:**
  - **Críticos:** cada um dos críticos de `CRITICOS` tem resultado e cobertura em todo capítulo. Os resultados possíveis são válido, inválido, válido em parte, desconhecido e não aplicável.
  - **Dimensões:** `pontuarCapitulo` dá um estado a cada dimensão. Sem dados, a dimensão fica "desconhecido" (por exemplo, a causal sem grafo) ou "não aplicável" (diálogos num capítulo sem falas), sem nota e fora do total.
  - **Cobertura do total:** o total traz a `cobertura`, que é a fração do peso das dimensões efetivamente verificada.
  - **O exemplo da seção 96:** "Ana morreu. Ana comprou pão." sai com continuidade inválida, nunca com 100.
- **P11-B concluída** (o BUG-019 já estava resolvido). O texto do piloto não mudou (hash `de9b19f6…`): a revisão compara versões do mesmo capítulo, e tirar do total as dimensões sem dados não muda a ordem entre elas.

**P15-C-01 (RNG por subsistema), tentada e revertida:**
- **O que funcionou:** geradores próprios para enredo, afeto, saga, rede, metas, plano de cena e relógio, ressemeados a cada capítulo com uma semente derivada de (obra, subsistema, capítulo). Com `rngUnico`, o modo antigo reproduzia a v4.47 com o mesmo hash.
- **O que não atende ao critério:** "mudança só linguística não muda eventos" não se cumpre. Desde a inversão do fluxo (v4.44), cada frase planeja os seus próprios eventos a cada tentativa. Então trocar só a semente da prosa muda os eventos (pegar, largar, saber, mudar_relacao) já no capítulo 1.
- **Decisão:** o critério precisa ser redefinido antes de seguir, e isso é decisão do autor. A mudança foi revertida para não alterar o texto sem ganho medido.

## Incremento 47 · 2026-12-16 · v4.47.0 · P11-A (críticos com evidência estruturada e semântica por entidade)

- **P11-A-01 — evidência estruturada (seção 97):**
  - **Campos:** toda ocorrência traz `codigo`, `severidade`, `entidade`, `evento`, `trecho` (o texto da frase, ou a evidência quando o crítico olha eventos), `confianca` e `cobertura` (o que o crítico conseguiu verificar no capítulo).
  - **Resultado por crítico (seção 96):** a lista devolvida ganhou `.cobertura` e `.resultado`. Cada crítico sai como válido, inválido, válido em parte, desconhecido ou não aplicável.
  - **Sem dados não é válido:** sem traços dos personagens, o crítico psicológico fica "desconhecido", e não "válido". Sem falas, o de diálogo fica "não aplicável".
- **P11-A-02 — semântica por entidade (seção 95):** o crítico semântico (`contradicoesDeEstado`) liga cada adjetivo de estado à entidade que ele qualifica: o núcleo do sintagma ("folha seca") ou o sujeito da cópula ("a porta estava aberta"). Também:
  - troca o escopo a cada oração com sujeito próprio;
  - ignora o estado negado ("não estava vazia"), o modal ("talvez estivesse aberta") e o separado por marcador de tempo ("acesa; depois, apagada");
  - nos casos testados, não acusa folha seca/terra molhada nem porta aberta/janela fechada (que o filtro anterior acusava), e continua acusando porta aberta e fechada, copo cheio vazio e casa fria e quente;
  - devolve a entidade na ocorrência.
- **P11-A concluída** (com o BUG-018, já resolvido antes).

**Texto do piloto:** idêntico (hash `de9b19f6…`). A revisão continua escolhendo as mesmas frases.

## Incremento 46 · 2026-12-16 · v4.46.0 · P13-A-02 e P13-A: núcleo sem os nomes do piloto

- **Termos canônicos do piloto num lugar só:** o enredo e a obra do piloto falam a língua canônica dele ("Gojo", "clã Gojo", "Infinito"), e o vocabulário de cada universo de enredo "piloto" traduz esses termos. Até aqui esses termos estavam espalhados em `enredo.js` e `obra.js`. Agora moram em `engine/src/piloto.js` (e no pacote `universos/jujutsu`). O que foi para lá:
  - `UNIVERSO_PADRAO` e `PROTAGONISTA_PILOTO`;
  - `FAMILIA_PILOTO` e `TERMOS_DA_FAMILIA`;
  - `TERMOS_DO_PROTAGONISTA`;
  - `NOMES_PILOTO`;
  - `PLANO_PILOTO`, com o alias `PILOTO_JUJUTSU` para compatibilidade.
- **Teste:** `enredo.js`, `obra.js`, `enredo-generico.js`, `cenas.js`, `nucleo.js` e `pacotes.js` não contêm "gojo", "jujutsu" nem "satoru". O teste lê os arquivos.
  - A obra genérica não tem nenhuma entidade do piloto.
  - O piloto continua escrevendo "Gojo", agora vindo de `piloto.js`.
- **Campos renomeados no exemplo de consultas da observabilidade:** `objetivosAtivosDoProtagonista` e `ondeEstavaOProtagonistaNoCap1`. Nenhum teste nem o site usavam os nomes antigos.
- **P13-A concluída:** BUG-024, P13-A-01 e P13-A-02.

**Limite:** em `enredo.js` ainda há outros nomes do elenco do piloto (Geto, Toji, Megumi…), usados como chaves das condições do arco de cada antagonista. Eles saem com a P13-B, quando o enredo do piloto virar dados.

**Texto:** idêntico (hash `de9b19f6…`).

## Incremento 45 · 2026-12-15 · v4.45.0 · BUG-024 e P13-A-01: universo sem o piloto (enredo genérico, elenco livre)

- **BUG-024 (início do caminho crítico):** um pacote pode declarar `"enredo": "generico"`.
  - O validador deixa de exigir o que é do piloto: os sete papéis, os ambientes dele, as técnicas do protagonista, o inimigo genérico, figurantes e lugares por tipo de cena. Poderes e vocabulário ficam opcionais.
  - Exige pelo menos um personagem com papel "protagonista".
- **A obra sai por `engine/src/enredo-generico.js`:**
  - um arco com começo (estabelecer, apresentar, desenvolver), meio (investigar, complicar, descobrir, revelar, confrontar, descansar…) e fim (confrontar, resolver, transformar), montado com as funções de cena da v4.43;
  - cada cena é um contrato com o elenco e os lugares do pacote;
  - as pistas vêm das entidades do pacote, reveladas uma vez a cada personagem;
  - a descrição do lugar sai das frases sensoriais do pacote;
  - cada beat é um evento do núcleo ou um movimento de discurso.
- **Frases dos beats:** ganharam outras formas de dizer (`VARIANTES_BEAT`). O enredo genérico escolhe a forma ainda não usada na obra e aplica as contrações ("do farol", "na casa").
- **P13-A-01 · elenco livre:** um universo inventado com duas protagonistas, um antagonista, um aliado e nenhum mentor gera uma obra válida. Cada frase com evento sem violação ou com movimento de discurso, toda cena com função, um arco que estabelece e resolve, pistas no núcleo, nenhum nome do piloto, e a obra é determinística.

**Limites, ditos claramente:**
- **Prosa:** é a dos moldes de cena, bem abaixo do piloto. A nota do avaliador fica em 15–20 nos capítulos do teste, contra ~95 do piloto, e 18 % das frases se repetem.
- **Checkpoint e retomada:** ainda não existem no enredo genérico (recusa com mensagem).
- **Motor completo:** o enredo do piloto continua exigindo os seus papéis. Levar o elenco livre para ele é a P13-A-02 e a P13-B.

**Texto do piloto:** idêntico (hash `de9b19f6…`).

## Incremento 44 · 2026-12-15 · v4.44.0 · P03-G concluída: a inversão do fluxo é o padrão

**Por que a v4.26 perdia em obras longas, e a correção.** Numa frase composta ("Gojo pegou a faca e…"), a segunda oração recebia o plano da primeira e repetia a mesma ação sobre o mesmo objeto. A diversidade caía (4-gramas distintos −0,49 ± 0,18 pp em 12 obras de 40 capítulos). Agora cada ação da frase tem o seu plano (`planoPorUso`). Somado a isso:
- o plano é validado no núcleo em transação e confirmado com a frase (`planoTransacional`): sem elípticos, porque o que não foi contado não aconteceu;
- é replanejado a cada tentativa (`planoPorTentativa`).

**Correções que a medição trouxe à tona:**
- **Relação vazada por tentativa descartada:** a relação criada só por uma tentativa que caiu ficava na vista como par vazio. A vista agora aceita a remoção, e a tentativa descartada leva o par junto. A auditoria de transações voltou a 0 vazamentos.
- **Nomes da saga fora do checkpoint:** os personagens gerados pela saga não tinham o nome salvo. Na semente b09, a retomada no capítulo 120 escrevia "alguém" no lugar de "Tamiri". Era um defeito antigo, exposto pela nova história; os nomes agora entram no checkpoint.
- **Texto montado e descartado:** uma composição recusada antes de virar frase deixava a ação planejada no núcleo. Agora há marcos de transação (`NUC.marco`/`voltarAoMarco`, `MW.marcoCandidato`/`voltarAoMarcoCandidato`). A composição recusada volta ao marco: núcleo, mundo, diário, planos e posse.
- **Frases que antes ficavam como "própria":** frases fora de uma tentativa também planejam, e todas as frases de uma tentativa com plano apontam o plano. Nenhuma frase cria o próprio evento.

**A/B, mesmo avaliador, `fluxoAntigo` × padrão novo:**

| Amostra | Nota nova | Nota antiga | Outras medidas |
|---|---|---|---|
| 8 capítulos, 96 obras | +0,11 ± 0,09 | +0,05 ± 0,08 | multidimensional +0,01 ± 0,06; nenhuma dimensão pior (diversidade +0,32) |
| 40 capítulos (9–40), 36 obras | +0,08 ± 0,12 | +0,01 ± 0,09 | frases repetidas +0,04 ± 0,09 pp |

- Nos 4-gramas distintos das obras de 40 capítulos, a queda de −0,20 ± 0,09 pp vem do texto mais longo (+460 palavras por obra). Comparando as primeiras 30 mil palavras, fica em −0,07 ± 0,11.
- Custo: +5 % de tempo (5,3 → 5,6 s por obra de 40 capítulos).
- Critério ("melhorar sem piorar", nova e multidimensional): cumprido. **Adotado.**

**Texto:** a obra muda. O hash do piloto passou de `81986a65…` para `de9b19f6…`. `experimento.fluxoAntigo` reproduz a v4.43 com o mesmo hash. A retomada continua idêntica, inclusive no capítulo 120.

## Incremento 43 · 2026-12-15 · v4.43.0 · P06-F (contratos de cena, funções e beats)

- **P06-F-01 — contrato de cena:** `criarContrato` e `validarContrato` cobrem os treze campos da seção 60, mais a função da cena (`engine/src/cenas.js`).
  - O validador recusa:
    - cena sem função ou com função desconhecida;
    - campo faltando ou de tipo errado;
    - focalizador que não está entre os participantes;
    - cena sem condição de encerramento;
    - função que exige informação ou outro participante e não tem.
  - Cena recusada não toca no núcleo.
  - `FUNCAO_DO_TIPO` dá uma função a cada tipo de cena do plano. Os contratos montados com `contratoDoPlano` são válidos para todas as cenas de uma obra real de 2 capítulos.
- **P06-F-02 — funções de cena:** as quinze funções da especificação, cada uma com a sua sequência de beats. Nenhuma sequência se repete.
  - As cenas contemplativas (descansar, contextualizar, recuperar) são válidas sem transformação física. No teste, a cena de descanso não emite nenhum evento e não muda o personagem, mas encerra.
  - A mesma cena, com uma função que exige transformação, é recusada.
- **P06-F-03 — beats que geram texto:** em `realizarCena`, cada beat é um evento do núcleo ou um movimento de discurso, e cada um produz uma frase.
  - O evento é emitido no instante da cena, com o objetivo narrativo como intenção.
  - Exemplos de eventos: chegar, descobrir, revelar, confrontar, aproximar, decidir, resolver. Exemplos de movimentos de discurso: situar, observar, lembrar, interiorizar, perguntar, expor, prenunciar.
  - Quando o núcleo recusa o evento, ou falta alguém para ele acontecer, o beat vira um movimento de discurso. Nunca fica vazio.
  - Só se revela o que está em `informacoesPermitidas`.

**Limite:** o escritor da obra não usa estes beats, e as frases deles são moldes curtos e neutros, para o contrato e os testes. Usá-los na obra muda o texto e precisa de A/B. A obra sai idêntica à da v4.42.

## Incremento 42 · 2026-12-15 · v4.42.0 · P05-H (simulação fora de cena com agendamento)

- **P05-H-01 — fila agendada:** `criarForaDeCena(N, { protagonista })`. `agendar` põe um evento do núcleo numa fila de prioridade, ordenada por capítulo e pela ordem de chegada (`engine/src/fora-de-cena.js`).
  - `avancar(ateCap)` emite cada evento no instante agendado (capítulo dele, cena −1), mesmo quando o avanço chega atrasado.
  - Há repetição (`aCada`, `ate`) e cancelamento.
  - O protagonista não age nem testemunha fora de cena.
  - O que o núcleo recusa (por exemplo, ferir um morto) fica registrado com a falha.
- **P05-H-02 — populações agregadas:** só contagens por grupo e taxas de passagem entre grupos.
  - O custo por capítulo é grupos × (grupos − 1). No teste, é 12 operações tanto para 120 quanto para 30 milhões de habitantes.
  - O total se conserva exatamente, porque os restos fracionários se acumulam por fluxo.
  - Pressões temporárias (a fome, por exemplo) mudam uma taxa por alguns capítulos.
  - Quando um grupo cruza um limiar, a sociedade se transforma: o motor emite `mudar_estado` na entidade dela, e a virada fica no núcleo.
  - Determinístico.
- **P05-H-03 — reativação coerente:** `sair` fotografa a entidade quando ela deixa a cena. `reativar` devolve:
  - os eventos do histórico (também os do frio);
  - as mudanças em lugar, vivo, ferido, posse e estado;
  - as viradas das populações de que ela faz parte;
  - frases curtas para narrar.
- **Do agregado ao detalhe:** `individualizar` cria habitantes no núcleo, repartidos pela proporção do agregado (maiores restos), e `reagregar` os devolve no grupo em que estão agora. `coerencia` confere que agregado + individualizados = total.
- **Núcleo:** `retrato` aceita também IDs de entidade (`ent_…`). Isso não muda o texto.

**Limite:** a geração continua com a simulação por nível de detalhe de `agentes.js`. Ligar a fila e as populações à obra muda o texto e precisa de A/B. A obra sai idêntica à da v4.41.

## Incremento 41 · 2026-12-15 · v4.41.0 · P05-E (teoria da mente) e P05-D (emoções multitemporais)

- **P05-E-01 — crenças sobre crenças:** cada personagem acredita no que os outros sabem só pelo que ele mesmo viu ou ouviu (`engine/src/teoria-mente.js`).
  - Funciona com fatos que todos veem, com segredos descobertos sozinho, com a ação nova `contar` e com mentiras.
  - Por padrão vai até a 2ª ordem; com a profundidade 3, chega à 3ª. O número de crenças guardadas tem limite.
- **P05-E-02 — o que dizer:** a escolha usa o que o personagem acha que o outro sabe, e não a verdade, que ele não tem como ver.
  - Oculta o que acha que o outro não sabe.
  - Mente quando lhe convém, mas cala se a mentira seria pega.
  - Não repete o que o outro já sabe.
  - Muda conforme quem escuta.
- **P05-E-03 — mal-entendido:** quando A acha que B não sabe, mas B sabe, o motor registra o evento em que B soube e uma frase narrável.
  - No teste, Ana mente, Bia já sabia, e a relação entre as duas cai, com a mentira como causa.
- **P05-D-01 — quatro escalas:** emoção, humor, estado e personalidade, cada uma com intensidade, decaimento e persistência próprios (`engine/src/emocoes-multitemporais.js`).
  - O temperamento muda devagar: a mesma emoção forte, repetida, move-o aos poucos, e cada mudança fica registrada.
- **P05-D-02 — avaliação OCC:** o mesmo acontecimento gera emoções diferentes.
  - **Pela expectativa:** o inesperado gera choque ou alegria, mais intensos que o esperado.
  - **Pela responsabilidade e pelo controle:** raiva, mágoa, culpa, vergonha, orgulho, gratidão ou impotência.
- **P05-D-03 — regulação:** quem tem muito autocontrole expressa menos e acumula a tensão.
  - Passada a tolerância, a tensão estoura, e a explosão fica registrada.
  - Quem expressa não acumula.

**Limite:** a geração ainda usa a teoria da mente dos agentes e o afeto atuais. Ligar estes modelos muda o texto e precisa de A/B. A obra sai idêntica à da v4.40.

## Incremento 40 · 2026-12-15 · v4.40.0 · P06-E (replanejamento autônomo) e P06-B (intenção autoral × do personagem, IPOCL)

- **P06-E-01 — os gatilhos:** o executor de plano (`engine/src/replanejamento.js`) olha o histórico entre um passo e outro e reconhece os dez gatilhos da seção 59. Cada gatilho tem um caso próprio no teste. Quando um dispara, o executor:
  - replaneja e registra gatilho, evento e motivo;
  - executa o plano novo, sem insistir no antigo.
- **P06-E-02 — passo impossível não acontece:** antes de cada passo, o executor pergunta ao núcleo se a pré-condição vale.
  - Se não vale, o passo não é emitido e o plano é refeito.
  - Num teste com 150 planos aleatórios e o mundo mexido entre os passos, os 592 passos emitidos estavam todos válidos, e os 283 impossíveis foram recusados e replanejados.
- **P06-B-01 — o autor não força:** o que o autor quer só acontece pela mão de um personagem com motivo próprio (`engine/src/ipocl.js`).
  - Se ninguém tem motivo, o motor tenta os acontecimentos que criariam um, depois que o personagem age, com o motivo ligado como causa.
  - No teste: a descoberta leva ao ressentimento, e o ressentimento à traição. Sem motivo possível, a traição não acontece.
- **P06-B-02 — toda ação tem intenção:** `quadrosDeIntencao` monta os quadros de intenção e `acoesSemIntencao` lista as ações voluntárias sem explicação.
  - Na obra, 51 de 167 ações voluntárias não tinham intenção: pegar, largar e abrir, que a prosa faz acontecer.
  - Agora elas recebem a intenção da cena em curso, e nenhuma fica sem. O texto continua idêntico em 40 capítulos, e a retomada também.

## Incremento 39 · 2026-12-15 · v4.39.0 · P06-A: planejamento hierárquico com horizonte móvel

- **P06-A-01 — contrato por nível:** os 13 níveis da seção 55, da obra ao acontecimento (`engine/src/htn-niveis.js`).
  - Cada nó tem objetivos, restrições, dependências, estado, condição de conclusão, alternativas, ligação com pai e filhos, e orçamento.
  - As restrições da obra descem até o beat.
  - O validador pega orçamento estourado, dependência que não existe, contrato incompleto, nível invertido e estado desconhecido.
- **P06-A-02 — horizonte móvel:** só os N capítulos do horizonte descem até o acontecimento; o resto fica como esboço.
  - Ao avançar, o capítulo fechado vira resumo, e depois o arco e a saga também. O passado não é replanejado.
  - Em 20 mil capítulos, o custo ficou entre 31 e 33 decomposições por capítulo, e o número de nós vivos não cresceu.
  - 100 mil capítulos levam cerca de 3 s.
- **P06-A-03 — métodos alternativos:** cada tarefa tem métodos em ordem de preferência, com pré-condição, e o registro diz por que cada um foi recusado.
  - Exemplo: num arco de luta com o protagonista ferido e sem aliado, o motor escolhe "recuar, treinar e voltar".
  - Quando a execução falha, o pai refaz a decomposição com o próximo método e registra o motivo.
  - Sem alternativa válida, a falha também fica registrada.

**Limite:** a obra continua usando o planejador atual, com busca em feixe por capítulo. Ligar este HTN à geração muda o texto e precisa de A/B. O nível da obra cria todas as sagas de uma vez, como esboço: são 1.000 nós numa obra de 100 mil capítulos. A obra sai idêntica à da v4.38.

## Incremento 38 · 2026-12-15 · v4.38.0 · P09-A: frames semânticos

- **P09-A-01:** `engine/src/frames.js` traz 15 frames abstratos e 133 concretos.
  - Entre os abstratos está a transferência da seção 83, tal como está lá.
  - Por categoria, os concretos se dividem assim: ação 40, comunicação 18, movimento 14, pensamento 14, relação 12, emoção 10, percepção 9, conflito 9 e mudança 7.
  - Cada frame tem verbos, papéis tipados (numa hierarquia de tipos), construções e um efeito semântico ligado à ação do núcleo.
  - `validarFrame` não acusa erro em nenhum dos 148.
  - `instanciarFrame` confere tipos e papéis obrigatórios; `realizarFrame` produz a frase, por exemplo "Ana entregou a carta ao irmão.".
  - `expandirVerbos` acrescenta sinônimos do léxico numa cópia da biblioteca, sem mexer na compartilhada.
- **P09-A-02:**
  - **Herança:** o filho herda os papéis do pai e pode estreitar um tipo ou tornar um papel opcional. Também herda as construções que ainda dizem os papéis obrigatórios dele. A linhagem fica registrada, e herança em ciclo é recusada.
  - **Composição:** comprar = pagar + receber, com os papéis renomeados e os efeitos somados. Há quatro frames compostos.

**Limite:** a prosa ainda usa os moldes antigos, não os frames. Ligar os frames à geração muda o texto e precisa de A/B. A obra sai idêntica à da v4.37.

## Incremento 37 · 2026-12-15 · v4.37.0 · P05-C: psicologia multicamadas e conflitos internos

- **P05-C-01:** as 19 camadas da seção 47, cada uma com estado próprio e o seu ritmo de mudança (`engine/src/psicologia.js`).
  - Meia-vida: a emoção passa em meio capítulo, o humor em 4, o estado psicológico em 20, o medo em 80 e o trauma em 1.000.
  - Traço, valor, temperamento e vieses não voltam sozinhos e quase não se movem.
  - As ligações entre camadas são explícitas e ficam registradas: emoção vira humor e estresse; estresse acumulado vira trauma; trauma repetido muda o temperamento.
- **P05-C-02:** decisão, fala e estratégia saem dos traços, dos valores, das necessidades, dos vieses e do medo do momento, sempre com o que mais pesou.
  - **Teste:** perfis opostos escolhem confrontar × esperar ou negociar e falam ríspido × cauteloso.
  - Um medo novo muda a estratégia da mesma pessoa.
  - As psiques dos agentes da obra, feitas dos traços que eles já têm, escolhem estratégias diferentes entre si.
- **P05-C-03:** o conflito entre valores vira dilema quando os dois lados pesam quase igual.
  - Quem é prudente hesita, e o estresse sobe.
  - Quem decide sacrifica o valor da opção perdida: a dissonância sobe, o arrependimento fica possível e o registro guarda o motivo.
  - Uma motivação forte vence a hesitação.
  - O crítico psicológico só acusa "fora do personagem" quando nada no contexto explica a ação (motivação, emoção sem autocontrole ou pressão social). Agir contra um traço fraco nunca conta como fora do personagem.

**Limite:** a prosa e os agentes da obra ainda não usam este modelo. Ligar isso muda o texto e precisa de A/B. A obra sai idêntica à da v4.36.

## Incremento 36 · 2026-12-15 · v4.36.0 · P05-G: agentes coletivos

- **P05-G-01:** a organização vive no núcleo e só muda por eventos (`engine/src/coletivos.js`).
  - Tem um líder, membros com posto e peso, um conselho e uma regra de decisão própria: decide o líder, decide o voto ponderado ou decide o conselho, com o líder desempatando.
  - Com as mesmas opiniões, as três regras dão resultados diferentes: "não" no voto (3 a 4), "não" pelo líder e "sim" pelo conselho (2 a 0).
  - Cada decisão vira um evento com os votos, e refazer o histórico reconstrói a organização igual.
- **P05-G-02:**
  - **Recursos:** um membro só contribui se tiver saldo. O dinheiro sai dele e entra no caixa, e a soma de membros e caixa se conserva.
  - **Gasto:** só se o caixa cobrir.
  - **Território e reputação:** são ganhos e perdidos por eventos.
  - **Recusas:** o núcleo recusa o que viola essas regras.
- **P05-G-03:** membros formam uma facção, com motivo e causas, e derrubam o líder se tiverem mais da metade do peso, sem contar o próprio líder.
  - Sem esse apoio, a tentativa é recusada e registrada.
  - A troca de liderança guarda o motivo e as causas (a derrota que levou à facção).
  - Depois da troca, quem desempata o conselho é a nova líder.

**Limite:** a geração da obra ainda não usa esses operadores. Ligar isso muda o texto e precisa de A/B. A obra sai idêntica à da v4.35.

## Incremento 35 · 2026-12-15 · v4.35.0 · P16-F: memória longínqua (seção 129)

**O cenário:** são 100.010 capítulos no núcleo, na memória e no frio, com janela de 6 capítulos. Não há prosa: nessa escala ela não cabe na suíte. Os marcos:
- cap. 1: promessa;
- cap. 100: aquisição do amuleto;
- cap. 500: descoberta do segredo;
- cap. 1.000: perda de habilidade por esquecimento;
- caps. 2.000 e 10.000: o amuleto é guardado e depois reencontrado;
- cap. 50.000: a promessa é cumprida. Ela foi achada pelo canal obrigatório, e a lembrança pendente do cap. 1 voltou do frio;
- cap. 99.999: decisão;
- cap. 100.001: consequências, ainda valendo no 100.010.

**Verificado:** identidades, inventário, conhecimentos, promessas, relações, habilidades, dependências e causas (pelo índice do frio), recuperação e continuidade. A decisão depende dos fatos antigos: sem o segredo do capítulo 500, ela vira "calar"; sem a perda do capítulo 1.000, vira "confrontar". O cenário roda em 12,5 s, e no fim só 6 eventos ficam em memória.

**O que precisou mudar:** com 100 mil capítulos, o índice do frio ficou quadrático (200 s). Cada chave nova passava por centenas de filtros e, a cada falso positivo, abria um segmento inteiro. Duas mudanças resolveram:
- **Compactação em níveis:** 4 segmentos do mesmo nível viram 1, então o número de segmentos fica logarítmico.
- **Segmentos em páginas ordenadas:** uma busca abre só uma página de 512 entradas.

O filtro passou a ter 10 bits e 5 funções por chave, e o tempo de 100 mil capítulos caiu para 14 s. O checkpoint quase não muda: na regressão de 150 a 300 capítulos, cresce 2,33 KB/cap contra 2,29 antes. A obra sai idêntica à da v4.34.

**Limites:**
- O teste usa o frio em memória; o mesmo índice serve ao frio em arquivo.
- Um objetivo encerrado sai da projeção, então a decisão lê o estado da promessa no histórico, pelo índice.

## Incremento 34 · 2026-12-15 · v4.34.0 · P05-I: progressão universal

- **P05-I-01:** a habilidade agora vive no núcleo e só muda por evento: praticar_habilidade e ensinar_habilidade.
  - Níveis: novato, aprendiz, competente, experiente e mestre.
  - Cada subida de nível aponta o evento que a causou.
  - As fontes registram cada ganho e como ele veio. Refazer a obra só com os eventos dá o mesmo domínio.
- **P05-I-02:**
  - **Esquecimento:** depois de 3 capítulos sem praticar, o domínio cai 5% por capítulo.
  - **Ensino:** quem aprende ganha 30% do domínio de quem ensina, e quem não sabe não ensina.
  - **Transferência:** 25% do ganho vai para habilidades afins que a pessoa já tem (espada ajuda a faca, não o arco).
- **P05-I-03:** dinheiro, posto e influência mudam pelas ações pagar, receber_renda, mudar_posto e ganhar_influencia.
  - O valor de cada um é a soma dos eventos, listados por `progressaoDe`; a lista vem do histórico completo, inclusive dos capítulos que já saíram da memória.
  - Atribuir um valor direto no estado lança erro.
  - Na obra, a energia de cada personagem confere com os eventos que a mudaram.

**Limite:** a obra ainda não emite prática nem ensino, e o domínio das técnicas do piloto continua no mundo da obra. Ligar isso muda o texto e precisa de A/B. A obra sai idêntica à da v4.33.

## Incremento 33 · 2026-12-15 · v4.33.0 · P04-E: memória do leitor

- **P04-E-01:** `criarMemoriaDoLeitor` e `analisarLeitor(obra)` (`engine/src/memoria-leitor.js`) registram o que a narração contou ao leitor, separado do que os personagens sabem.
  - Unidades registradas: fatos (conhecidos ou só sugeridos), fontes de exposição, acontecimentos, pistas e perguntas.
  - Cada unidade guarda a frase em que o leitor a recebeu.
- **P04-E-02:** repetir algo que o leitor já sabe tem finalidade em quatro casos; fora deles, é repetição sem finalidade e recebe penalidade, maior quanto mais fresca a lembrança.
  - Um personagem aprende ali.
  - A informação sobe de sugerida para conhecida.
  - O leitor provavelmente esqueceu.
  - O assunto continua na mesma cena.

  Numa obra de 8 capítulos: 9 repetições sem finalidade e 33 com finalidade. As sem finalidade são, na maioria, falas que voltam ao mesmo assunto em outra cena, como a proposta do Geto.
- **P04-E-03:** a retenção cai com o tempo: meia-vida de 40 capítulos, maior para o que foi narrado mais vezes e para o que importa mais. Abaixo do limiar, `usar` devolve um lembrete com a primeira narração. No teste, um fato do capítulo 1 usado no 301 pede lembrete; reforçado no 280, não pede.

**Limite honesto:** a penalidade ainda não entra na escolha das frases, e a prosa ainda não insere o lembrete. As duas coisas mudam o texto e precisam de A/B. Por ora, o modelo mede e aponta. A obra sai idêntica à da v4.32.

## Incremento 32 · 2026-12-15 · v4.32.0 · P06-D: consequências em cascata

- **P06-D-01 — várias dimensões, encadeadas:** cada regra de cascata tem uma dimensão, entre as dez da seção 58. A consequência pode mudar o mundo de verdade: `emitir` gera eventos concretos (ferir, mudar_relacao, saber, mudar_estado…) que têm a consequência como causa e herdam a mesma linhagem, então profundidade e ciclo continuam valendo. No teste, uma explosão leva ao ferimento (física), depois à culpa (relacional) e à notícia (informacional), e por fim à reputação (social). O mundo muda nas quatro dimensões, e o grafo causal liga a reputação à explosão. As 11 regras da obra ganharam dimensão só como rótulo, e o texto não muda. A contagem fica em `cascata.porDimensao`.
- **P06-D-02:** deduplicação, atraso e controle de ciclo já existiam. Entram agora:
  - **Prioridade:** quando passa do limite por capítulo, a regra de prioridade maior passa na frente; no empate, vale a ordem de chegada.
  - **Cancelamento:** se um evento posterior desfaz o gatilho antes de a consequência vencer, ela é cancelada e o motivo fica registrado. Exemplos: curar desfaz ferir, desmentir desfaz mentir, devolver desfaz emprestar. Vale só para a mesma pessoa, o mesmo objeto ou o mesmo fato; curar outra pessoa não cancela nada.

  Nas regras atuais da obra, nenhum gatilho pode ser desfeito, então nada é cancelado (0 cancelamentos em 3 obras de 40 capítulos) e o texto sai idêntico.

## Incremento 31 · 2026-12-15 · v4.31.0 · P04-B: recuperação associativa híbrida

`criarRecuperacaoHibrida({ memoria, nucleo, grafo })` (`engine/src/recuperacao-hibrida.js`) junta quatro canais com nota e um que não depende de nota:
- **Léxico:** o BM25 da memória.
- **Expansão (P04-B-01):** sinônimos, hipônimos e hiperônimos do OpenWordNet-PT, com profundidade e orçamento limitados. "arma" acha "espada" e "gato" acha "felino". Limite: a expansão só segue cada relação no sentido em que ela está gravada; "arma" não lista "faca" entre os hipônimos, então a busca por "arma" não chega a "faca".
- **Estrutura (P04-B-02):** consulta por entidade, predicado e papel no núcleo. "Quem deu o quê a quem" acha o evento sem palavra em comum.
- **Causal (P04-B-03):** a ativação se espalha pelas causas, caindo à metade a cada passo, com número de passos limitado. "machucou" traz a briga (1 passo) e a mentira que a provocou (2 passos).
- **Obrigatórios (P04-B-05):** promessas, prazos e segredos abertos, episódios pendentes e compromissos abertos voltam sempre, fora do ranking.

**Fusão (P04-B-04):** cada canal é dividido pelo seu máximo e somado com peso; `calibrarPesos` busca os pesos em grade por MRR. Em 6 consultas de teste separadas das de treino, o MRR foi 0,50 só com o léxico e 0,83 com o híbrido. A grade não melhorou os pesos iniciais, que já davam MRR 1 no treino.

A geração continua usando a recuperação léxica. Ligar a híbrida às lembranças da prosa muda o texto e precisa de A/B. A obra sai idêntica à da v4.30.

## Incremento 30 · 2026-12-15 · v4.30.0 · P04-C: consolidação em níveis (cena → obra)

- **P04-C-01 — cena e capítulo:** `obra.resumir(n)` monta o resumo a partir do histórico do núcleo (`engine/src/consolidacao.js`), em quatro partes:
  - acontecimentos;
  - mudanças;
  - conhecimentos, incluindo o que as testemunhas aprendem;
  - pendências: promessa, prazo e segredo, abertas e fechadas.

  Cada item aponta o evento de onde veio. A leitura usa o índice do núcleo (v4.27), então funciona também em capítulos já paginados.
- **P04-C-02 — arco, saga e obra:** `obra.consolidar()` monta cada nível só com os resumos do nível de baixo. O teste refaz cada nível a partir dos de baixo e confere que sai igual. Todo item de cima mantém o evento original.
  - **Arco:** capítulos seguidos com o mesmo arco.
  - **Saga:** os livros da saga, ou um livro só.
  - **Obra.**
  - **O que guardam:**
    - os 20 acontecimentos mais pesados, mais o total;
    - a última mudança de cada sujeito e atributo;
    - a primeira vez que cada um soube de cada fato;
    - as pendências que nenhum resumo posterior fechou.
- **P04-C-03 — o resumo não substitui o fato:** `MEM.descartarConsolidados(n)` apaga da recuperação os episódios dos capítulos já consolidados; os pendentes ficam. O teste apaga esses episódios e os resumos da memória, e todas estas consultas dão a mesma resposta: onde cada um estava, quem sabe, quem possui, objetivos, promessas, pendências, relação e o resumo da obra. A continuidade vem do núcleo; o resumo serve de índice.

O texto sai idêntico: nada disso roda durante a geração.

## Incremento 29 · 2026-12-15 · v4.29.0 · P15-F: rastreio completo e inspetor por capítulo

**P15-F-01 — rastreio:** `rastrear(obra, cap, i)` leva qualquer frase até a decisão que a gerou. A cadeia é:
- **frase;**
- **sintaxe:** função lida, núcleo verbal (verbo, lema, agente) e construção;
- **evento;**
- **intenção:** a do evento, a motivação e a intenção no grafo causal, e a do agente;
- **cena:** tipo, objetivo e o evento que a abriu;
- **arco:** tipo, título, cenas e a decisão — do protagonista, com as opções e utilidades, ou do plano do universo.

A resposta também diz qual decisão está mais perto da frase: do agente, da cascata, da cena ou do arco. Numa obra de 6 capítulos sem plano fixo, as 522 frases têm a cadeia completa; 483 apontam evento próprio e as outras herdam a cena da frase vizinha. O plano do arco fica guardado por capítulo (com janela, no frio), e o rastreio funciona mesmo depois de o plano ser descartado.

**P15-F-02 — inspetor:** "Observabilidade → Inspecionar o capítulo" mostra, para cada capítulo:
- o mundo no fim dele: personagens ativos com lugar, estado e o que carregam, e as pendências;
- o que cada agente pretendia: intenção, plano e ciclos BDI;
- os candidatos: aceitos, recusados por motivo e até 8 exemplos.

Os 12 últimos capítulos vão no JSON da obra, então o painel funciona também com obra importada ou feita em segundo plano; com janela, todos ficam no frio. O teste do site confere o painel.

**Defeito da v4.27 corrigido:** quando a restauração falhava e repor o estado anterior também falhava (o arquivo frio já cortado), subia o erro da reposição, e o motivo real sumia. Agora sobe o motivo real, com a falha da reposição na mensagem. Apareceu porque agora o frio também recebe gravações depois do checkpoint.

**Custo:** o texto é idêntico. A medida de dois pontos (150→300) deu 2,42 KB/cap contra 2,02 na v4.28, mas é ruído do índice quente do frio, que oscila até 1.024 entradas. Por regressão em 16 pontos e sem o índice quente, as duas versões crescem 2,07 KB/cap.

## Incremento 28 · 2026-12-15 · v4.28.0 · P06-C (grafo causal completo) e P02-F-01 (Top-K com memória no frio)

**P06-C-01 — ligações tipadas (seção 57):** além dos tipos que já existiam (causa, motivação, condição necessária e suficiente, consequência, explicativa, correlação e coincidência), entram:
- **dependência:** retirar ← guardar, devolver ← emprestar, apagar ← acender, fechar ← abrir, equipar ← pegar;
- **evidência:** o evento citado como prova;
- **intenção:** o personagem escolheu e agiu na mesma cena;
- **antecedência:** é uma consulta sobre a ordem do histórico, sem aresta.

Coincidência e correlação continuam fora do "por quê". Na obra de 40 capítulos, o grafo ganha 71 arestas de intenção e 3 de dependência; o texto e as críticas saem idênticos.

**P06-C-02 — as sete perguntas:** `obra.perguntar(id)` (ou `grafo.perguntas(id, { cascata })`) responde por quê, quem, condições, objetivo, mudança, efeitos imediatos e consequências futuras. Os efeitos incluem os que já foram paginados, pelo índice causal da v4.27. As consequências futuras vêm da cascata: aplicadas, agendadas e possíveis pelas regras. Numa obra de 6 capítulos, de 39 acontecimentos importantes, 36 têm causa, 39 têm objetivo, 23 têm efeitos e 2 têm consequência futura.

**P02-F-01 — Top-K com a memória no frio:**
- **Resultado:** com campos frios, blocos frios e segmentos, a recuperação dá o mesmo Top-K que a varredura completa (3 sementes × 60 consultas).
- **Leituras:** ficam ≤ K + blocos visitados.
- **Defeito corrigido:** dentro de uma consulta, o cache de 8 blocos alternava, e o mesmo bloco chegava a ser lido 8 vezes (111 leituras para 13 blocos). Agora cada bloco é lido uma vez por consulta.
- **Limite que fica:** a primeira consulta de um personagem que estava ocioso reidrata todos os segmentos dele.

## Incremento 27 · 2026-12-15 · v4.27.0 · P02-C (índices persistentes) e P02-D-02/03 (versão e integridade do checkpoint)

O caminho crítico parou na P03-G-04: a inversão do fluxo não foi adotada. Este incremento fechou o que estava pronto e é pré-requisito de outras fases: a P02-C inteira (que libera a P02-F) e duas das três subtarefas da P02-D. A P02-D-01 depende da P15-C-01, RNG por subsistema, que muda o texto.

**P02-C — o que a janela pagina continua consultável:**
- **Por entidade:** `historicoDaEntidade(id, limite)`. Os eventos que saem da memória vão para o frio por id, e cada entidade tem uma cadeia de registros por capítulo; na memória fica só o último capítulo paginado de cada uma. O teste compara com a obra sem janela e dá igual, lendo só o que devolve.
- **Por tempo:** `eventosEntre(capA, capB)`.
- **Por causa:** `efeitosDe(id)`. Na janela, causa → efeitos fica em memória; quando o efeito sai, vai para o frio.
- **Pendências:** `pendencias()` dá promessas, prazos abertos e segredos, tirados da projeção, que nunca é paginada. Segredo é a nova ação `guardar_segredo`; fica pendente enquanto só os guardiões sabem. O teste roda 1.000 capítulos com janela de 6.
- **Corrigido junto:** a entidade do objetivo só recebia o tipo (promessa) no segundo evento, e `promessasPendentes` ficava vazia até lá.
- **Custo medido:** o arquivo frio cresce com os eventos — em 60 capítulos, de 0,34 para 2,25 MB. É disco, não RAM. O checkpoint, entre os capítulos 150 e 300, cresce menos que antes: 2,02 e 1,91 KB/cap, contra 2,17 e 2,04 na v4.26.

**P02-D-02/03 — checkpoint:**
- **Hash:** cobre formato, versão, meta e dados. Antes cobria só os dados, e mudar `meta.capitulo` passava. `lerCheckpoint(texto)` nunca lança: num teste com 403 bytes alterados, cada um foi recusado com motivo ou deixou o conteúdo idêntico (ex.: `\u00E9` por `\u00e9`).
- **Restauração tudo-ou-nada:** a obra confere versão, integridade e número de capítulos antes de escrever qualquer estado. Se uma escrita falha no meio, todos os subsistemas voltam ao estado anterior.
- **Outra versão:** o checkpoint de outra versão do motor é migrado refazendo a obra e conferindo cada capítulo pelo hash (`retomada.modo = 'migrada'`). Se o motor novo não reproduz o texto salvo, a retomada é recusada com a mensagem. Antes, toda obra salva no site por uma versão anterior falhava ao retomar. Checkpoint corrompido ou de outra obra é recusado.

A obra sai idêntica à v4.26: conferi 40 capítulos e a retomada no capítulo 120.

## Incremento 26 · 2026-12-15 · v4.26.0 · P03-G: inversão do fluxo implementada e medida — não adotada

**O que foi feito (P03-G-01 a 03, em `experimento.eventoAntes`):**
- **Plano da frase:** a ação do mundo (verbo + objeto), o que a fala transmite (quem passa a saber) e o que ela muda na relação são decididos e confirmados no núcleo antes de o texto existir. As tentativas da mesma frase realizam o mesmo evento; o verbo pode variar dentro do mesmo operador (pegou/recolheu/guardou). Nenhuma frase gera evento próprio.
- **Elípticos:** o evento planejado que nenhuma frase contou fica em `capitulo.elipticos` (aconteceu, não foi contado).
- **Correspondência:** a frase que desdiz o evento (pegou × largou, acendeu × apagou, abriu × fechou sobre o mesmo objeto) é rejeitada. `capitulo.coberturaPorCena` dá planejados, contados e elípticos por cena.

**A/B (P03-G-04), mesmo avaliador:**
- 8 capítulos, 48 obras: neutro — nova +0,005, antiga +0,05, multi 0,00. Por trinca de sementes a nova vai de −0,43 a +0,47, ou seja, o ruído é desse tamanho.
- 40 capítulos (9–40, 12 obras): **pior** — nova −0,13, frases repetidas +0,24 pp, 4-gramas distintos −0,55 pp.
- Variantes piores: verbo do plano fixo (nova −0,11 em 48 obras), plano novo a cada tentativa (nova −1,11 e multi −0,46 em uma trinca), plano transacional confirmado só com a frase (nova −0,17, multi −0,16).

**Decisão:** não adotado. O padrão continua o fluxo com o evento de cena antes das frases (BUG-036, 95 % das frases com evento); a obra sai idêntica à v4.25. A P03-G fica aberta. A hipótese para a perda em obras longas: cada evento que fica elíptico é uma ação do mundo (pegar, largar) que o leitor não viu; as tentativas, presas ao mesmo plano, têm menos variedade; e a diversidade cai.

## Incremento 25 · 2026-12-15 · v4.25.0 · P03-F concluída (estatuto no crítico) e BUG-036 (evento antes da frase)

**P03-F-05 · o crítico não trata hipótese como fato.** `estatutoDe(frase, proposição, est)` dá o estatuto: fato, inferência, hipótese ou possibilidade. Ele vem do motor de inferência quando a proposição está lá (`est.estatutoDe`); senão, da própria frase: o estatuto declarado, um modalizador ("talvez", "pode ter"), um relato ("diziam que", "achava que", "teria") ou uma conclusão ("só podia", "deduziu"). O crítico de continuidade só registra a morte afirmada como fato. "Diziam que Rui morreu" seguido de "Rui abriu a porta" não é mais acusado; "Rui morreu" seguido da mesma frase continua sendo. Uma morte concluída por inferência a partir de uma hipótese herda o estatuto de hipótese. Com isso a **P03-F** fica concluída. Obra idêntica.

**BUG-036 · a cena existe como evento antes da primeira frase.** Cada cena é emitida no núcleo (`iniciar_cena`: agente, lugar, outro, intenção = objetivo da cena, testemunhas) antes de qualquer frase, sem efeito no mundo. A frase que não gera evento próprio aponta o evento que realiza: o plano da cena até o desfecho, o `resolver_cena` depois dele (`f.ev`, `f.evOrigem` = 'propria' | 'cena'). Frases com evento: 17 % → 95–96 %. Texto idêntico em 40 capítulos e retomada idêntica. O grafo causal ganhou as arestas de motivação das cenas, e a densidade do ritmo não conta o plano como acontecimento.

**O que ainda não é a inversão completa (P03-G-01):** 17 % das frases ainda criam o próprio evento ao serem aceitas: pegar 31, saber 42, largar 17, mudar_relacao 7, abrir/fechar 4 (em 6 capítulos). Planejar esses eventos antes da frase muda o texto e vai precisar de A/B.

## Incremento 24 · 2026-12-15 · v4.24.0 · P03-E: espaço e tempo no núcleo

Todo o espaço e o tempo entram por eventos, então o histórico os reconstrói. Ficam em dois campos do estado, criados só quando usados (`E.esp`, `E.tempo`; redutor em `engine/src/espaco-tempo.js`). A obra sai idêntica (texto, estado, núcleo e crítica iguais em 40 capítulos): ela ainda não usa nada disto, e ligar à geração faz parte da P03-G.
- **E-01 · hierarquia:** `definir_lugar` com pai e tipo (universo → região → cidade → edifício → cômodo). `N.dentroDe(quem, lugar)`: estar na biblioteca é estar no Solar, em Porto Azul, no Vale e na Terra.
- **E-02 · rotas:** `conectar_lugares` com minutos (e porta). `N.rota` dá o caminho mínimo (Dijkstra): biblioteca → corredor → mercado → Serra → mina, 291 min, e não o atalho de 600. O meio de transporte multiplica a duração (a pé 1; cavalo 0,35; carro 0,12…).
- **E-03 · calendário:** `criarCalendario` converte o instante absoluto em data do universo e de volta (meses e horas por dia próprios). A taxa muda de universo para universo: 6 h absolutas = 60 h na fenda de dias de 20 h.
- **E-04 · percepção:** `N.perceptores(lugar)` diz quem vê e quem ouve: o próprio cômodo e os vizinhos por passagem ou porta aberta. Porta fechada bloqueia a visão e o som normal; som alto passa. Quem está longe não testemunha. O núcleo agora aceita IDs como testemunhas.
- **E-05 · prazos e efeitos temporários:** `efeito_temporario` volta ao valor anterior no minuto exato em que expira. `definir_prazo`: quando o relógio passa do prazo aberto, o núcleo emite `prazo_vencido`, causado pelo evento que passou o relógio; prazo cumprido não vence.
- **E-06 · duração e custo:** `executarAcao(..., { consumir: true })` avança o relógio pela duração do operador (a viagem leva o tempo da rota pelo meio escolhido) e desconta a energia do agente. Sem `consumir`, nada muda (é como a obra chama hoje).
- **E-07 · tempo do discurso:** `criarTempoDoDiscurso(N)` registra a ordem da narração (cena, flashback, elipse) sem mexer na fábula e aponta as anacronias.

## Incremento 23 · 2026-12-15 · v4.23.0 · BUG-023, P05-A (BDI universal) e P05-B (GOAP/A* sobre a linguagem de ações)

**BUG-023 · o protagonista decide pelo deliberador dos agentes.** Depois do piloto, o diretor deixa de escolher sozinho o arco do capítulo: oferece os arcos possíveis com a urgência da história (a pressão do enredo), e o protagonista pesa cada um com os próprios traços (o traço que o arco pede) e necessidades (cansado ou ferido evita a luta; carente busca companhia). Ele confere com o GOAP que há caminho com as ações dele e registra o dilema quando dois arcos opostos quase empatam (`AG.decidirArco`). Cada cena vira intenção dele, com plano GOAP (`AG.deliberarCena`). O piloto não muda.
A/B de 40 capítulos com o mesmo avaliador (capítulos 9–40, 12 obras em 2 universos): nota nova 94,99 → 95,09, antiga 96,03 → 96,26, frases repetidas 5,53 → 5,46 %, 4-gramas distintos 66,93 → 66,99. O peso 0,6 foi o adotado; 0,3 e 1,0 ficaram piores. A primeira trinca de sementes sozinha dava −0,01 na nova e +0,12 pp de repetição; a segunda, +0,20 e −0,25 pp.

**P05-A · BDI universal.** Cada passo de agente registra o ciclo perceber → crenças → desejos → intenção → plano → ação → observação (os últimos 5 por agente; 188 ciclos em 25 capítulos). Toda troca ou abandono de intenção tem razão: nova intenção, replanejou, o objetivo anterior foi alcançado, o novo vale claramente mais (compromisso vencido), desistiu depois de n falhas (limite pela disciplina e pela paciência), sem plano possível, o enredo encerrou o objetivo. O protagonista entra no mesmo ciclo. Obra idêntica à do BUG-023 (só registro).

**P05-B · planejador A* sobre a linguagem de ações** (`engine/src/planejador.js`, que importa só `acoes.js`): estado do núcleo e operadores declarativos.
- Relevância por regressão: só entram operadores que alcançam uma condição da meta ou uma pré-condição de outro relevante.
- Heurística admissível: o maior, entre as condições que faltam, do menor custo de quem as alcança.
- Poda por melhor custo, memoização e limite de nós.
- Ótimo em custo: com a energia como custo, `estudar` ×2 (12); com custo por passo, `praticar` ×2.
- `criarExecutorDeMetas`: a meta mais urgente suspende o plano em curso, que é retomado (ou replanejado) depois.
- Achou sozinho a cadeia `estudar → seguir → pegar_coisa → dar → ouvir → explicar` (custo 11, 384 nós), que não está escrita em lugar nenhum.
- **Limite:** o GOAP dos agentes na obra continua no vocabulário próprio deles (ACOES_AGENTE). Trocá-lo pelos operadores do núcleo é outro passo, que muda o texto e vai precisar de A/B.

## Incremento 22 · 2026-12-14 · v4.22.0 · P04-A concluída (integração medida) e P04-D: epistemologia

**P04-A · integração à geração, medida por A/B com o mesmo avaliador** (12 obras de 8 capítulos em 2 universos, mais 12 de outras sementes, mais 6 de 40 capítulos):
- *Custo procedural das técnicas* (a técnica praticada custa menos energia): fator 0,5 → nova 95,29 → 95,19; fator 0,2 → multi 90,68 → 90,53. **Não adotado**; fica em `experimento.procedural`.
- *Intenção que puxa a lembrança* (o que deu errado vira intenção de voltar àquilo quando a mesma situação se repete): em 8 capítulos, neutro (24 obras: nova +0,04, multi −0,01); em 40 capítulos, antiga 96,05 → 95,94 e frases repetidas 5,30 → 5,62 %. **Não adotado**; fica em `experimento.prospectiva`.
- A P04-A fecha porque as 15 camadas existem, são alimentadas pelos eventos de cada obra, saem na exportação e são conferidas contra o contrato numa obra real; os usos que mudariam o texto estão prontos e medidos.

**P04-D · epistemologia** (obra idêntica; checkpoint 2,37 KB/cap: a proveniência somou 0,12 e o codificador passou a pôr em tabela também os dicionários de registros simples, como `prov`, menos na raiz do checkpoint, que fica legível):
- **Proveniência** (D-01): todo saber do núcleo nasce com fonte, evidência (o evento), confiança, data e método (testemunhou, ouviu de alguém, descobriu, deduziu, leu, soube). O método vem do tipo do evento e da intenção; papéis explícitos têm precedência. Faz parte do estado, então o histórico a reconstrói. `N.saberDe`, `N.todosOsSaberes`, `validarSaber`.
- **Tipos de crença** (D-02): crença, suspeita, hipótese, rumor e mentira são registros distintos (`N.crencaDe`); nenhum vira saber. O rumor perde 30 % de confiança a cada boca (0,7 → 0,49).
- **Revisão** (D-03): o evento `evidencia_contraria` reduz a confiança e registra a revisão (data, evidência, antes, depois); abaixo de 0,2 a crença é abandonada e o personagem deixa de crer.
- **Quem fala só usa o que sabe** (D-04): as falas apoiadas num fato agora registram o fato (`fatoFala`), e o crítico `EPIST-SABER-NAO-ADQUIRIDO` acusa quando o falante não o tem. Em 3 obras, 44 falas com fato e nenhuma ocorrência; a invariante 5 continua nos testes de propriedade.

## Incremento 21 · 2026-12-14 · v4.21.0 · BUG-031 e P02-B concluídas; P04-A: as 15 camadas de memória com contrato

**BUG-031 concluída.** Com a concordância do autor da especificação, o teste adversarial da macro passou a medir o defeito que ela descreve: o crescimento contínuo, (ck[300] − ck[150]) / 150 < 3 KB com o frio em arquivo. Antes media a razão entre os checkpoints 12 e 6, que reflete o aquecimento do começo da obra. Passa. Com isso, a **P02-B** (banco persistente) também está concluída, e o caminho crítico anda para a P04.

**P04-A · memória hierárquica (seção 37)** — sem mudar a obra (texto, resumos e retomada idênticos em 120 capítulos):
- **Contratos das 15 camadas** (`engine/src/memoria-contratos.js`): para cada uma, função, retenção (política, capacidade, decaimento), recuperação (mecanismo, custo), contrato (fonte no motor, forma da saída, garantias) e um estado honesto. A camada autoral fica *parcial*: o plano do narrador está espalhado entre saga e preparações. O validador recusa camada incompleta, e `conferirCamadas` confere a saída real de `MEM.camadas()` numa obra; agora ela devolve as 15.
- **Trabalho e curto prazo separados da episódica**: foco por personagem com capacidade 4, ativação que cai pela metade a cada cena e sai abaixo de 0,15. Recebe o que se viveu e o que se acabou de lembrar. O curto prazo guarda os 8 últimos eventos e sai com mais de um capítulo.
- **Prospectiva**: intenção com gatilho (lugar, pessoa, tema) e prazo. Dispara só no contexto certo, não envelhece antes do prazo e vence depois.
- **Procedural**: prática por operador; domínio n/(n+4) que cai devagar (metade em 120 capítulos); `custoDoOperador` reduz a energia até a metade.
- **Esquecimento psicológico**: o personagem deixa de recuperar o episódio, mas o núcleo, o frio e a consulta explícita mantêm o fato.

**Falta na P04-A:** integrar à geração (as intenções e o custo procedural ainda não mudam escolhas). Fica *implementada* até essa integração passar por A/B.

## Incremento 20 · 2026-12-14 · v4.20.0 · BUG-031-07 e BUG-031-09: inventários e blocos de memória no frio — todas as subtarefas da BUG-031 concluídas

**Resultado:** (ck[300] − ck[150]) / 150 = **2,39 KB/cap** (custo) e **2,15** (outra). Obra, resumos e retomadas (capítulos 120, 130, 140) idênticos aos da v4.19 em 150 capítulos.

**BUG-031-07 · inventário de lugar fora de cena no frio.** Ao esfriar o capítulo, cada lugar não visitado há 6 capítulos manda para o frio as coisas que ninguém mais referencia: o núcleo não as acompanha, não têm dono e não foram plantadas. Assim nenhuma identidade do núcleo muda. O lugar guarda a ordem do inventário inteiro; ao voltar (entrar no lugar ou consultar o lugar atual) o mapa é refeito na mesma ordem, com as chaves do estado na mesma posição e com as luzes zeradas pela virada de capítulo. Consulta e exportação leem do frio sem trazer o lugar de volta. Em 150 capítulos, 17 voltas; o mundo exportado é idêntico (fora o contador novo `lugaresAquecidos`).

**BUG-031-09 · blocos frios de quem está ativo.** Para o protagonista, cada bloco de 64 episódios já esfriados e passados pelo arquivamento vai inteiro para o frio; no lugar de cada episódio fica um objeto só com acessores (na ordem original das chaves) que lê o bloco quando alguém precisa, e a escrita (revisões) vai direto ao frio. Pendências ficam quentes. A cota do bloco ficou mais justa sem deixar de ser exata: conta só os não pendentes (os pendentes e quem tem termo em comum já foram pontuados) e só o contexto que a consulta tem. Numa memória de 600 episódios, a consulta sem termo em comum não lê nenhum dos 7 blocos frios; com termo em comum, lê. O resultado é sempre igual ao da memória toda quente e ao da varredura completa. Episódios: 0,28 → 0,18 KB/cap.

O codificador do checkpoint passou a pôr em tabela também objetos com acessores (só os campos de dados entram, como já acontecia com o objeto avulso).

**BUG-031 (macro):** todas as subtarefas e o critério de longo prazo estão cumpridos; fica *implementada* porque o teste adversarial antigo (checkpoint 12 / checkpoint 6 < 1,25) dá 1,27 com o frio em memória dentro do checkpoint (1,22 sem ele). Ele mede o aquecimento do começo da obra: inventários na primeira visita, primeira geração de moldes, elenco entrando no núcleo.

## Incremento 19 · 2026-12-14 · v4.19.0 · BUG-031-04/05/08: memória dos episódios, capítulos e texto repetido no checkpoint (2,90 → 2,51 KB/cap)

**Critério da BUG-031-06** agora com folga: (ck[300] − ck[150]) / 150 = **2,51 KB/cap** (custo) e **2,16** (outra), frio em arquivo. Obra, resumos (capítulos, narrativa, arco, cânone, linguagem, crítica, estado, objetivos, memória, mundo, agentes, rede, núcleo, metas) e retomada (capítulo 130) idênticos à v4.18 em 150 capítulos.

- **Tabela de textos repetidos no checkpoint**: texto de 8+ caracteres que aparece mais de uma vez vai uma vez para `$S` na raiz; no lugar fica `§` + índice. Lugar, nome, intenção e catálogos deixam de se repetir em cada episódio e registro.
- **Mapas de inteiros** (listas de ocorrência do índice da memória, contagens) gravados como lista plana de diferenças; com todos os valores 1, só as chaves. Índice da memória: 0,23 → 0,09 KB/cap.
- **Capítulos compactados inteiros no frio** (BUG-031-05): na memória fica um esqueleto com o número; o resumo final e a verificação de prenúncio leem do frio. 0,16 → ~0.
- **Frases recentes pela impressão digital** (52 bits), não pelo texto: o mapa da janela de 12 capítulos encolhe sem mudar a escolha.

Por estrutura, 150 → 300 (sem contar a tabela de textos, que cresce 0,11 KB/cap): episódios 0,28, índice 0,09, lembranças do mundo 0,05, capítulos/plano/ritmo < 0,02.

**Fica aberto:**
- BUG-031-07 (inventário dos lugares no frio): só há 8 lugares e eles são visitados o tempo todo; o crescimento (0,18 KB/cap) é de coisas novas que se acumulam nos inventários, e as instâncias são chaves por identidade de objeto no núcleo (`porInstancia`) — tirá-las da RAM exige chave estável por instância.
- BUG-031-09 (blocos frios do protagonista): a poda continua sem descartar blocos (ver v4.16).
- O teste adversarial antigo da BUG-031 (checkpoint 12 / checkpoint 6 < 1,25) foi de 1,30 para 1,27; mede o aquecimento do começo da obra (frases da janela de 12 capítulos, lugares e coisas sendo criados, conteúdo do frio em memória), não o crescimento contínuo.

## Incremento 18 · 2026-12-14 · v4.18.0 · BUG-031-06: crescimento abaixo de 3 KB por capítulo (6,5 → 2,9)

**Critério da tarefa atingido:** (ck[300] − ck[150]) / 150, com o frio em arquivo, = **2,90 KB/cap** (semente custo) e **2,45** (outra); a inclinação por regressão de 150 a 300 caiu de 6,54 para 2,98. A obra até o capítulo 100 é idêntica à da v4.17, e os resumos também (narrativa, causal, mundo, estado, agentes, objetivos, rede, núcleo, crítica, memória, metas, arco — conferidos em 130 capítulos); a retomada no capítulo 120 é idêntica.

O que mudou, do maior ao menor efeito:
- **Codificador do checkpoint** em duas passagens: só objeto compartilhado ganha `$id` (antes, todos); listas e mapas de objetos simples viram tabela (`$t` com os esquemas de chaves, linhas só com valores). Lê o formato antigo. 5,25 → 3,65.
- **Índice do frio paginado**: passa de 1.024 entradas → vira um segmento gravado no próprio arquivo; na memória fica só o descritor com um filtro de Bloom (8 bits por chave). Busca do quente aos segmentos mais novos; regravar e apagar continuam valendo. 0,57 → ~0 KB/cap.
- **Contagem de uso de moldes por gerações de 50 capítulos** (BUG-031-03): o item não usado em duas gerações conta de novo como novo. Muda o texto depois do capítulo 100; A/B de 150 capítulos (capítulos 101–150, 6 obras, mesmo avaliador): nota nova 94,82 → 94,89, antiga 96,59 → 96,62, frases repetidas 7,81 → 7,57 %, 4-gramas distintos 61,09 → 61,08. Gerações de 20 capítulos baixavam a nota nova em 0,20 e não foram adotadas.
- **Logs que só a exportação lê**: plano de capítulos passados; linha do tempo do mundo em blocos no frio; livros encerrados da saga e preparações resolvidas antigas só com os campos exportados; cascata guarda contagens e as últimas 15; presença e última cena de capítulos passados; linhagem de eventos já observados; ativação de objetivos encerrados; nomes das entidades arquivadas do núcleo no frio (BUG-031-01).

**Não concluído:** a BUG-031-06 fica *implementada* porque depende de 031-04/05/07/08/09, ainda abertas (memória episódica do protagonista 0,32 + 0,24 KB/cap; metadados de capítulos 0,16; inventário de lugares). O teste adversarial antigo da BUG-031 (razão entre os checkpoints 6 e 12) continua falhando: mede o começo da obra, quando quase tudo ainda está sendo criado. A margem na semente custo é pequena (2,90).

**Verificação:** 351 testes passando, 14 falhas esperadas.

## Incremento 17 · 2026-12-14 · v4.17.0 · P16-A: as 18 invariantes da seção 127 como testes de propriedade, e fuzzing da linguagem de ações

**Invariantes (P16-A-01).** `tests/propriedades/invariantes.test.js` codifica as 18 invariantes obrigatórias. As do núcleo são conferidas a cada passo de sequências aleatórias (5 sementes × 80–150 ações de 21 operadores; a cada passo, transações descartadas, histórico reconstruído, posse, recipientes, conhecimento, crenças, identidade); as da obra (retomada, modo leve, texto × acontecimentos) rodam numa obra gerada. **16 passam; 2 ficam como `it.fails`** porque dependem do que ainda não existe: a 10 (revisão semântica antes de confirmar) é o BUG-020, e a 12 (divergência canônica que altera dependentes) é a P13-E.

**Fuzzing (P16-A-02).** 6 sementes × 400 ações sorteadas entre **todos** os 70 operadores com papéis aleatórios: nenhuma exceção, nenhum recipiente dentro de si, posse e conteúdo sempre no mesmo lugar do dono/recipiente, identidade estável e histórico que reconstrói o estado. Numa semente, 261 ações deram certo e 139 fracassaram, cobrindo 60 operadores diferentes com sucesso.

**Defeitos achados e corrigidos pelos testes** (núcleo):
- coisa pega sem lugar explícito (`pegar_coisa`, `entregar`, `devolve`) não ganhava o lugar do dono — ficava sem lugar ou com o lugar antigo até o dono se mover;
- pegar uma coisa não a tirava do recipiente (ficava ao mesmo tempo na mão e dentro do baú);
- um recipiente podia ser guardado dentro de si mesmo, ou dentro do que está dentro dele (`cabe` agora recusa ciclos).

A obra sai idêntica (hash 81986a65…), então o A/B é igual por construção.

**Experimento da busca (BUG-031-09).** `experimento.consultaSemContexto` (consulta da memória sem lugar e presentes) foi medido com o mesmo avaliador: misto (amostra a +0,16/+0,13/−0,06; b +0,13/+0,10/0; c −0,14/−0,09/−0,06). Não adotado; fica como opção desligada.

**Verificação:** 343 testes passando, 14 falhas esperadas.

## Incremento 16 · 2026-12-14 · v4.16.0 · BUG-031-09: escala fixa na busca da memória (adotada) e poda de blocos frios (medida e revertida)

**Escala fixa (adotada).** A similaridade de cada lembrança era dividida pela melhor nota da consulta — então a nota de um episódio dependia de todos os outros. Agora é `s / (c · teto da consulta)`, limitada a 1, onde o teto é a soma dos idf × (k1+1) dos termos da consulta e c = 0,062 (a razão típica máximo/teto medida em 56 consultas do protagonista). Cada episódio passa a ter nota própria. A/B com o mesmo avaliador, três amostras: nota nova 95,27→95,29, 95,95→96,05 e 95,73→95,85; avaliador antigo e multidimensional também sobem levemente; 15 de 36 obras mudaram. `experimento.normalizacaoMaximo` volta à regra antiga.

**Poda de blocos frios (revertida).** Com a escala fixa, um bloco antigo de episódios poderia ficar no frio e ser pulado pela cota sem ser lido. Implementei (blocos de 64 episódios no frio, cota com o teto da similaridade, filtro de Bloom de 512 bits por bloco com os termos, lugares e companhias) e medi: em 100 capítulos, 92 dos 95 blocos esfriados voltaram do frio, com 1 MB de regravação. Motivo: a consulta da lembrança inclui o lugar e os nomes dos presentes, que aparecem em quase todo episódio, então nenhum teto exato descarta um bloco. Revertido; o caminho possível é tirar lugar e pessoas do texto da consulta (eles já contam no componente de contexto), o que muda a escolha e precisa de A/B.

**Medição:** o crescimento por capítulo entre dois pontos de checkpoint (40 e 99) varia de 4,7 a 8,1 KB conforme a semente e a história — a diferença entre as duas regras de busca ficou dentro dessa variação. Fica para depois medir pela inclinação (regressão sobre vários pontos), que é menos sensível às estruturas que crescem em dente de serra.

**Verificação:** retomada idêntica nas 7 configurações e com janela; textos idênticos com e sem janela; 326 testes passando, 12 falhas esperadas.

## Incremento 15 · 2026-12-14 · v4.15.0 · BUG-031: memória dos personagens e do mundo (7,8 → 7,05 KB/cap)

- **Lembranças do mundo** (`MW.memorias`): no modo padrão a lembrança narrada vem da memória episódica; as lembranças do mundo só servem à exportação (as 60 últimas e o total). As importantes antigas, que ficavam para sempre esperando uma escolha que nunca acontece, saem: 0,64 → 0,34 KB/cap (0,23 em 300 capítulos). O modo antigo (`experimento.memoriaAntiga`) mantém tudo.
- **Episódios de quem não é consultado**: na geração, só a memória do protagonista é consultada (a lembrança de cada cena). Os episódios dos outros personagens, depois de 10 capítulos sem consulta, vão em segmentos para o frio junto com as entradas do índice; fica um esqueleto. A primeira consulta àquele personagem (resumo final, painel, API) traz tudo de volta, e o resultado é o mesmo (teste: consultas depois da segmentação idênticas às de uma memória que nunca saiu da RAM). Índice: 0,59 → 0,27 KB/cap.

Total sem o conteúdo do frio: 7,8 → **7,05 KB/cap** (100 caps) e 7,5 → **6,55** (300 caps); v4.11 era 15,3 e 13,6. Memória, agentes, personagens e mundo exportados são iguais com e sem janela (60 caps); retomada idêntica nas 7 configurações; A/B 0/12.

**Limite encontrado:** a memória do protagonista é consultada a cada cena, e a busca é exata sobre toda a história — a nota de similaridade é dividida pelo máximo da consulta, que depende de todos os episódios com termo em comum. Com essa regra, o índice inteiro precisa estar acessível. Tirar isso da RAM exige mudar a normalização para uma escala fixa (aí blocos antigos podem ser pulados pela cota sem serem lidos), o que muda a escolha das lembranças e precisa de A/B: nova subtarefa BUG-031-09.

## Incremento 14 · 2026-12-14 · v4.14.0 · BUG-031: estado por capítulo 15,3 → 7,8 KB (−49%), obra idêntica

Seguindo o caminho crítico. Cada mudança abaixo tira da RAM algo que a geração não lê mais, ou guarda só a parte lida; o texto, os resumos e a retomada continuam idênticos (verificado com e sem janela de memória, em 7 configurações de checkpoint, saga e Ilhas de Sal; A/B 0/12).

| Estrutura (KB por capítulo, 100 caps, janela 6) | v4.13 | v4.14 | Por quê |
|---|---|---|---|
| Histórico de mudanças de cada coisa do mundo (G.MUNDO/porInstancia) | 1,16 + 0,95 | 0,58 + 0,72 | guardava as 60 primeiras mudanças, mas só as 6 últimas delas são lidas (exportação): guarda essas 6 e conta o resto |
| Frases recentes (`usadas`) | 0,88 | 0 | a regra "não repetir em 12 capítulos" ignora as mais velhas; a poda passou a ser a cada capítulo (era a cada 10) |
| Obstáculos e gatilhos usados | 0,37 | 0 | vão para o frio por capítulo; o resumo soma e a lista volta inteira no fim |
| Ações fora de cena dos agentes | 0,46 | 0,11 | só podem ser narradas até 2 capítulos depois: as antigas saem (com a marca de narrada) |
| Arestas de saída do grafo causal | 0,38 | 0 | ao esquecer um evento, a aresta continuava na lista de saída da causa (que às vezes não é evento e nunca é esquecida) |
| Cache do planejador GOAP | crescia | ≤ 512 | é função pura (a chave tem estado, meta e custos): limpar não muda o plano — conferido com limite 4 |

Total: 10,9 (v4.12) → 7,8 KB por capítulo; em 300 capítulos, 13,6 (v4.11) → 7,5. O que resta: episódios e índice da memória (≈ 1,6), lembranças do mundo (0,64), índice do armazenamento frio (0,66), contagem de moldes (0,29 a longo prazo), conteúdo do mundo (satura com o número de coisas) e várias estruturas pequenas. A meta do BUG-031-06 (< 3 KB) ainda não foi atingida.

## Incremento 13 · 2026-12-14 · v4.13.0 · BUG-031 (episódios), bases de conhecimento (KB-A) e motor de inferência (P03-F)

**BUG-031 (caminho crítico).**
- BUG-031-04 implementado: o episódio arquivado (velho, sem pendência, pouco importante e pouco emocional) — estado que não muda mais — sai inteiro para o frio, com as entradas dele no índice invertido; na RAM fica um esqueleto com o que decide "arquivado". A recuperação continua exata, inclusive a consulta com `incluirArquivados`, que lê o frio e recalcula os termos. Teste com 960 episódios: mesmos resultados e notas, −23% em episódios + índice.
- Medido honestamente: nas obras do piloto quase nenhum episódio fica "arquivado" (importância e emoção altas), então o ganho lá é perto de zero. O que ainda cresce é o **conteúdo** do mundo — coisas citadas em cada lugar, lembranças importantes, episódios relevantes —, fatos que a geração ainda pode usar. Para limitar a RAM, eles precisam ser paginados por lugar e por pessoa e carregados quando voltam à cena: duas subtarefas novas no grafo (BUG-031-07 e 08).

**KB-A concluída.** `tools/desenvolvimento/inventario-bases.mjs` gera `INVENTARIO_BASES.{json,md}`: cada base (léxico, afixos, relações, combinações, n-gramas, dados gerados, universos) com origem, licença, tamanho, linhas, cobertura declarada no cabeçalho e os módulos do motor que a usam. 11 bases, 24,8 MB, nenhuma sem origem, licença ou uso. Isso destrava KB-B, KB-C e KB-D.

**P03-F (motor de inferência), 4 de 5 subtarefas concluídas.** `engine/src/inferencia.js`: fatos como triplas com estatuto (fato, inferência, hipótese, possibilidade); regras de produção como dados, com variáveis; encadeamento para frente até o ponto fixo (com limite de iterações); encadeamento para trás com a árvore de prova (ex.: "quem pode saber do segredo?"); justificativa com premissas em toda conclusão, e conclusão sem premissa é recusada; manutenção de verdade — retirar uma premissa retira, em cascata, só o que dependia dela (o que tem outra justificativa fica). O estatuto da conclusão é o mais fraco das premissas: hipótese nunca vira fato por inferência. `fatosDoNucleo` leva o estado do núcleo para o motor. Falta P03-F-05 por inteiro: o crítico de continuidade ainda não consulta o estatuto das proposições.

**Regressão:** texto idêntico ao da v4.12 (A/B 0/12; retomada idêntica nas 7 configurações e com janela).

## Incremento 12 · 2026-12-14 · v4.12.0 · BUG-031 (caminho crítico): estado por capítulo 15,3 → 10,9 KB

O BUG-031 bloqueia o caminho crítico (P02-B → P04 → P05…). Medido no checkpoint, com janela de memória 6 e frio, entre os capítulos 40 e 99, sem contar o conteúdo do frio (que mora no arquivo): **v4.11: 15,3 KB por capítulo → v4.12: 10,9 KB (−29%)**. A obra continua idêntica com e sem janela, e a retomada também (7 configurações + janela); A/B contra a v4.11: 0/12 obras mudaram.

| Estrutura | v4.11 | v4.12 | O que mudou |
|---|---|---|---|
| Relações temporais do núcleo | 0,73 | 0,04 | relação de objetivo encerrado é final: sai com a página |
| Snapshots + violações + recusas | 0,60 | 0,07 | violações e recusas saem com o histórico (ficam as contagens e os 8 primeiros exemplos); com janela ficam só o snapshot inicial e o último |
| Entidades do núcleo | 1,28 | 0,35 | objetivo encerrado: entidade, relação aberta e projeção saem (fica o nome, para quem o citar) |
| Contagem de uso de moldes | 1,45 | 0,87 | frase longa conta pela impressão digital de 52 bits, não pelo texto (mesma escolha) |
| Metadados de capítulos antigos | 0,70 | 0,30 | título, resumo, funções de Propp e cena central no frio; voltam no resumo final |
| Medidas de ritmo | 0,30 | 0,10 | ficam as 60 últimas + somas (uniformidade, distância do alvo, padrões repetidos) |
| Comportamentos barrados | 0,38 | 0 | a chave tem a cena: as de cenas passadas nunca mais casam |
| Objetivos (lista) | 0,54 | 0 | encerrado sem chave sai inteiro da lista (volta no resumo); contagens por estado mantidas |

**Grafo:** BUG-031-02 concluída; 01, 03 e 05 implementadas (metas ainda não atingidas, registradas na tarefa); 04 e 06 pendentes. O que mais cresce agora: episódios e índice da memória (≈ 1,6 KB/cap), as coisas novas do mundo (≈ 1,4, contando as instâncias que o checkpoint carrega pelo mapa do núcleo) e as memórias do mundo (0,64).

**Defeitos pegos e corrigidos antes de publicar:** a contagem de objetivos fechados no contrato de cena e no resumo passou a contar os que saíram da lista (o teste da janela comparou os contratos e acusou); comentário de linha engolindo código no teste novo.

**Teste novo:** `tests/escala/memoria-por-capitulo.test.js` mede o crescimento por estrutura em 100 capítulos e confere que a janela não muda a obra.

## Incremento 11 · 2026-12-14 · v4.11.0 · P03-C e P03-D concluídas, persistência entre processos (P02-B)

Seguindo o grafo pelo caminho crítico. Todas as mudanças mantêm o texto das obras idêntico ao da v4.10 (A/B em duas amostras: 0/12 obras mudaram).

**P03-C concluída (estado unificado):**
- P03-C-04 · objetivos: objetivo encerrado e compactado vai para o frio; na RAM fica só o que a geração consulta (id, chave, estado, dono, tipo, escala, descrição, pai…). O resumo final lê o objetivo inteiro de volta. 60 capítulos com janela 6: 150 de 167 objetivos fora da RAM, obra idêntica. A saga passou a guardar ids.
- P03-C-05 · mapa de fontes: nenhuma estrutura sem medida ou classe em `AUDITORIA_ESTADO.md`; o teste adversarial do BUG-032 confere físico, relações, posse, local, conhecimento e coisas.

**P03-D concluída (simulação do mundo):**
- P03-D-05 · nível de detalhe: quem volta à cena recebe de uma vez o tempo que passou fora (`viver_fora_de_cena`: rotina de comer e dormir, ferimento grave curando pelos dias), e o estado agregado é igual ao da simulação detalhada dia a dia (teste). Isso também liga as regras de corpo (P03-D-02) à obra.
- P03-D-06 · cosmologia: cada universo declara leis em `acoes.json` — proibir um operador (em Jujutsu e nas Ilhas de Sal, ninguém ressuscita) ou exigir condições (domínio só com reserva de energia; quem está esgotado não chama a maré). Lei violada é restrição dura: o núcleo recusa.
- P03-D-03 · economia ligada à trama: a verdade do mistério ("quem pagou o assassino") virou um contrato pago no núcleo, oculto, com dinheiro conservado — a pergunta passa a ter resposta consultável.

**P02-B (persistência):** subtarefas concluídas; a macrotarefa espera o BUG-031.
- P02-B-01: o frio em arquivo sobrevive ao fim do processo — parar num processo e continuar em outro dá o mesmo texto da obra feita de uma vez. O checkpoint ganhou a impressão digital do arquivo (FNV-1a incremental): arquivo truncado ou trocado é recusado com mensagem clara (testado com processos de verdade).
- P02-B-02: SQLite WASM avaliado com números (`docs/benchmarks/armazenamento-sqlite-wasm.md`) e não adotado: guarda o banco inteiro na RAM; o frio é 7× mais rápido na escrita e 5× na leitura.
- P02-B-03: no site, o checkpoint vai para um arquivo do OPFS quando o navegador tem e para o IndexedDB quando não; o teste do site para, recarrega a página e retoma com cada base — retomada idêntica nas duas.

**Grafo:** o BUG-031 (agora no caminho crítico) foi decomposto em 6 subtarefas pelas estruturas que mais crescem, medidas no checkpoint (16,8 KB por capítulo no total, 151 capítulos com janela 6). Correções grandes também podem ser decompostas. Um defeito do construtor do grafo apareceu no caminho (regenerar apagava as subtarefas de macrotarefas já concluídas); corrigido, com teste que confere que toda subtarefa listada existe e que toda tarefa tem os campos da seção 6.

**Defeitos pegos pelas verificações e corrigidos antes de publicar:** papel temático `dia` fora do vocabulário dos contratos (agora um teste confere todo papel de todo operador); comentário de linha engolindo código no script de teste entre processos; o teste de retomada do site rodando no meio da sequência (passou para o fim, depois de recarregar).

**Progresso:** 55 de 358 tarefas concluídas; 48 de 194 requisitos satisfeitos (24,7%).

## Incremento 10 · 2026-12-14 · v4.10.0 · Aplicação do grafo: estado unificado (P03-C) e regras do mundo (P03-D)

Seguindo o caminho crítico do grafo.

**Concluídas (com teste):**
- **P03-C-01 · conhecimento:** `auditarFontes` passou a conferir quem sabe cada fato (K3) e a ficha de cada personagem contra o núcleo. K3 já batia (0 divergências em 3.147 conferências). A ficha (`P[id].saber`) **nunca chegava ao núcleo** (100% divergente: "Gojo sabe dos Seis Olhos" só na ficha). Agora ela é vista do núcleo — `saber.add` emite o acontecimento `saber`; divergência 0.
- **P03-C-02 · estado das coisas:** aceso e aberto viraram vistas. Para a coisa que o núcleo conhece, ler consulta o núcleo e escrever emite `mudar_estado` (o novo operador sem agente para mudanças do próprio mundo: luz que falha, virada do capítulo); para as outras fica a cópia local. Primeira versão vazava 2 eventos por candidato recusado (o desfazer do mundo reescrevia a coisa) — o auditor de transações pegou; corrigido (escrever só emite quando o valor efetivo muda e só para a coisa que o núcleo acompanha). A retomada também quebrou na primeira versão (a reinstalação da vista apagava a cópia local vinda do checkpoint) — o teste de checkpoint pegou; corrigido.
- **P03-C-03 · energia:** mora no núcleo; o estado inicial é acontecimento (por isso o histórico ganhou a página do capítulo 0).
- **P03-D-04 · sistemas de poder por universo:** `acoes.json` declara o sistema (recurso, máximo, operador). As técnicas de combate gastam energia pelo operador do sistema do universo (`tecnica_amaldicoada`, `tecnica_mare`): custo, limite (mínimo de energia vindo do papel `$custo`) e fracasso próprio de cada universo (ferimento em Jujutsu, cansaço nas Ilhas de Sal).

**Implementadas, ainda não usadas pela geração:**
- **P03-D-02 · corpo:** efeito `tempo_corpo` (fome e sono sobem com as horas; ferimento com gravidade cura um grau por dia), condição `maximo`, operadores `passar_tempo`, `comer`, `dormir`, `ferir_gravemente`; praticar e viajar exigem não estar exausto nem faminto.
- **P03-D-03 · economia:** comprar, vender, emprestar e contratar com preço e soma conservada (teste de propriedade com 300 trocas aleatórias); sem dinheiro a troca fracassa em vez de ficar negativa. A geração ainda não usa trocas.

**Em implementação:** P03-C-04 (objetivos) — a saga guarda ids em vez de objetos, e o objetivo encerrado perde as condições (funções) ao ser compactado; falta tirar o encerrado da RAM (ligado ao BUG-031).

**Regressão:** texto idêntico ao da v4.9 (A/B: 0/12 obras mudaram; hash do piloto e da saga iguais). Retomada idêntica nas 7 configurações e com janela. 302 testes passando, 12 falhas esperadas. O auditor de transações continua em 0 vazamentos.

**Progresso:** 44 de 352 tarefas concluídas (de 40); requisitos satisfeitos 45 de 194 (23,2%) — nenhum requisito novo fechou porque cada um depende da macrotarefa inteira (P03-C e P03-D ainda abertas).

## Incremento 9 · 2026-12-14 · v4.9.0 · Grafo de tarefas completo, P03-B concluída e o mundo agindo pela linguagem de ações

**Grafo completo (seções 4, 6 e 137):** as macrotarefas abertas foram decompostas em subtarefas pequenas e verificáveis — de 146 para **352 tarefas** (110 macrotarefas, 206 subtarefas, 36 correções). Toda tarefa tem descrição, prioridade, requisitos, dependências, invariantes, critérios de aceitação, testes obrigatórios, riscos, migração, rollback e complexidade. A decomposição mora em `tools/desenvolvimento/decomposicao.mjs`; `construir-grafo.mjs` gera o grafo preservando estados e evidências, e a macrotarefa só conclui quando as subtarefas concluem. Macrotarefas já concluídas não foram decompostas. Novos artefatos: `GRAFO_TAREFAS.html` (página interativa: filtros, prontas, caminho crítico, vizinhança de dependências e todos os campos) e o detalhe das subtarefas abertas no fim de `GRAFO_TAREFAS.md`. Validação: 0 erros, 0 avisos, 0 ciclos, 0 evidências ausentes, cobertura documental de 100%.

**P03-B concluída:**
- P03-B-01: os verbos que a prosa aplica às coisas (acender, apagar, abrir, fechar, pegar e sinônimos, largar e sinônimos) viraram operadores da linguagem, com o evento do núcleo e a mudança na instância declarados (`mundo`). As duas tabelas próprias que existiam (a regex de efeitos em `mundo.js` e `VERBO_EVENTO` em `obra.js`) foram removidas: os dois leem o operador.
- P03-B-02: cada universo declara operadores e realizações próprias em `universos/<id>/acoes.json` (jujutsu: `expandir_dominio` e frases de energia amaldiçoada; ilhas-de-sal: `chamar_mare` e frases de maré interior). O pacote é validado pelo mesmo validador da linguagem (efeito desconhecido, papel não declarado, id que colide com operador genérico, realização de operador inexistente). O operador especializado saiu do código genérico.

**P03-D-01 concluída:** o verbo da prosa é executado pela linguagem de ações (`executarAcao`), em transação do candidato e com a auditoria da obra; o veto do núcleo continua valendo. `executar` ganhou `tentativa: false` (restrição dura recusa, em vez de virar fracasso) e emissão transacional.

**Regressão:** texto idêntico ao da v4.8 (hash das obras e A/B: 0/12 obras mudaram; nota nova 95,27, antiga 96,41, multidimensional 90,65 nos dois lados). Retomada por checkpoint idêntica em 4 configurações e com janela de memória. 297 testes passando, 12 falhas esperadas.

**Progresso:** 40 de 352 tarefas concluídas; 45 de 194 requisitos satisfeitos (23,2%). Prontas agora: 26 (ver `listar-tarefas-prontas.mjs`). Caminho crítico: 47 tarefas, começando por P03-C (estado unificado).

## Incremento 8 · 2026-12-13 · v4.8.0 · BUG-032 fechado (posse) e linguagem universal de ações (P03-B)

**Tarefas:** P01-BUG-032 **concluída** (físico, relações, posse e local conferidos contra o núcleo, 0 divergências; o teste adversarial deixou de ser `it.fails`); P03-B **implementada** (a linguagem existe, está validada e testada, mas a geração das obras ainda não passa por ela — isso é P03-D).

**A causa real da divergência de posse** (5–13% na v4.7) não era o mundo desfazer mudanças, como a v4.7 supôs: era identidade. Ao descartar uma transação, o núcleo devolve o número das entidades criadas pelo candidato; o mapa instância → entidade continuava apontando para o número devolvido, que logo era reusado por outra coisa. Assim "o incenso virava o manuscrito": pegar um mexia na posse do outro. Correção: mapa inverso entidade → instância (`instDe`), conferido em cada leitura e limpo no descarte. Com isso a divergência do modo antigo também cai a 0, e a vista do núcleo dá o mesmo texto que o modo antigo (12/12 obras) — por isso a posse vista do núcleo virou o **padrão** (`experimento.posseAntiga` volta ao campo do mundo, para comparação).

**Foco narrativo (dois defeitos achados no A/B):** a referência ao personagem focal usava `\b`, que falha em nomes terminados em letra acentuada ("Tomé"), e o pensamento indireto rebaixava a maiúscula de nome próprio ("Ele pensou que tomé sentiu…"). Corrigidos com limites Unicode e conferência no léxico.

**Linguagem universal de ações (`engine/src/acoes.js`, seção 33):** 59 operadores nas 15 famílias da especificação (movimento, manipulação, percepção, comunicação, cognição, aprendizado, produção, economia, sociedade, poder, investigação, emoção, relações, organização, conhecimento), nas quatro categorias (primitivo, composto, parametrizado, especializado). Cada um é um dado com todos os campos pedidos: papéis com tipos aceitos e obrigatoriedade, pré-condições, efeitos, efeitos de fracasso, duração, custo, recursos, risco, probabilidade, consequências, condições de interrupção, observabilidade, regras de universo e realizações linguísticas. `validarOperador` recusa campo ausente, condição ou efeito que o núcleo não conhece, papel usado e não declarado e composto sem passos. Funções: `instalarAcoes` (registra no núcleo; o especializado só no universo que o declara), `executarAcao` (composto executa só os passos necessários, conferidos por `previa` sem emitir nada; fracasso por pré-condição ou por sorte vira tentativa fracassada com os efeitos de fracasso), `realizarAcao` (frase a partir dos papéis, com variante de universo e papéis opcionais) e `planejarAcoes` (busca em largura sobre os operadores declarativos — a sequência sai das pré-condições e dos efeitos, sem ser programada). O núcleo ganhou condições declarativas (`estado_igual`, `minimo`, `sabe`, `no_lugar`, `nao_ferido`), o efeito `incrementa` (atributo numérico) e `previa(tipo, papéis)`. A extração da normalização de papéis foi conferida: obras com hash idêntico antes e depois.

**A/B (mesmo avaliador, publicado v4.7 × v4.8, 8 capítulos × 6 sementes × 2 universos, três amostras):**

| amostra | textos diferentes | nota nova | avaliador antigo | multidimensional | diversidade |
|---|---|---|---|---|---|
| a | 7/12 | 95,36 → 95,27 | 96,38 → 96,41 | 90,70 → 90,65 | 92,45 → 91,99 |
| b | 6/12 | 95,90 → 95,95 | 96,74 → 96,89 | 90,72 → 90,77 | 93,35 → 92,95 |
| c | 4/12 | 95,33 → 95,73 | 96,26 → 96,68 | 90,67 → 90,66 | 92,33 → 92,07 |

Média: nota nova +0,12, avaliador antigo +0,17, multidimensional ≈ 0. **Custo:** diversidade −0,37 em média. Isolado: vem da correção de identidade (sem ela, o texto não muda); o caso maior é um capítulo de *ilhas-de-sal* em que uma frase repete o sentido de outra dentro da janela de 6 frases (1 repetição em 79 frases derruba aquele capítulo de 92 para 66). Aceito porque a correção conserta uma contradição real de continuidade (um objeto assumindo o lugar de outro); fica registrado como regressão conhecida em `LIMITACOES_CONHECIDAS.md`.

**Verificação:** retomada por checkpoint idêntica em 4 configurações e com janela de memória; 294 testes passando, 12 falhas esperadas (uma a menos: BUG-032).

## Incremento 7 · 2026-12-13 · v4.7.0 · P03 iniciada: contratos semânticos (P03-A) e fontes de verdade (BUG-032)

**Tarefas:** P03-A **concluída**; BUG-032 em implementação (físico e relações resolvidos; posse experimental); auditoria das fontes em `docs/desenvolvimento/AUDITORIA_ESTADO.md`.

**Contratos semânticos (`engine/src/contratos.js`):** entidade, evento (frame com papéis temáticos, instante, pré-condições, efeitos, causas, testemunhas, intenção, estado da ação, observabilidade) e proposição (predicado, argumentos, polaridade, modalidade, confiança) — com validadores. `validarHistorico(nucleo)` confere a obra inteira, inclusive a ordem causal e a sequência sem buracos. Três obras (saga de 30 capítulos, ilhas-de-sal com figurantes, final fechado): 3.682 eventos, 542 entidades, 976 proposições, **0 violações** (a primeira rodada achou um papel não declarado, "escolhida/descartada", que entrou no vocabulário).

**Fontes de verdade (BUG-032), medido com `auditarFontes`:**
- Antes: em 59 fins de capítulo, `ferido` divergiu 33 vezes e `vivo` 46 (Toji morto na trama, vivo no núcleo — a restrição "morto não age" não o protegia); relações divergiam em 28% dos valores (mudanças da trama que nunca chegavam ao núcleo); posse em 5–13% das conferências.
- Agora: `P[id].ferido`, `P[id].vivo` e `P[a].rel[b]` são **vistas** do núcleo — ler consulta a projeção (com a transação aberta); escrever emite o acontecimento (`ferir`, `curar`, `morrer`, `mudar_relacao` com o valor novo), que passa pelas restrições e entra no histórico com as causas da cena em curso. Divergência 0 por construção, conferida nas obras de teste.
- O mundo obedece ao veto do núcleo nos efeitos de verbo (o que o núcleo recusa, o mundo não aplica).
- Posse: a vista do núcleo (`experimento.posseDoNucleo`) zera as divergências, mas piorou o A/B (nota nova 95,32 → 95,02; mais "objeto sumiu" e geradores sem candidato). Pela regra de não piorar, ficou experimental; o BUG-032 continua aberto por isso.
- O checkpoint ignora propriedades de acesso (vistas): o estado delas está no núcleo.

**A/B (mesmo avaliador, 8 capítulos × 6 sementes × 2 universos, duas amostras):** nota nova 95,32 → 95,36 e 95,75 → 95,90; avaliador antigo 96,34 → 96,38 e 96,63 → 96,74; multidimensional 90,67 → 90,70 e 90,67 → 90,72. Obras com texto diferente: 1/12 e 4/12. Custos: emocional −0,21 e diversidade −0,19 na segunda amostra (−0,03 na primeira).

**Verificação:** retomada por checkpoint idêntica em 7 configurações e com janela de memória; 283 testes passando, 13 falhas esperadas.

 2026-12-13 · v4.6.0 · Armazenamento frio síncrono (BUG-031, P02-B)

**Tarefas:** P02-B continua integrada (agora com armazenamento síncrono); BUG-031 em implementação — continua aberto, ver os números.

**O que foi feito:**
- `engine/src/frio.js`: armazenamento só de acréscimo com leitura síncrona. Na RAM fica só o índice (chave → posição e tamanho). Três bases com a mesma interface: memória (testes; sem economia), arquivo no Node (descritor aberto, leitura e escrita síncronas) e OPFS no navegador (FileSystemSyncAccessHandle, dentro de um Worker).
- Checkpoint consistente: como o arquivo só cresce, o checkpoint guarda o índice e o tamanho; a retomada corta o arquivo naquele tamanho (na base em memória, o conteúdo vai junto no checkpoint). Testado com arquivo real: escreve depois do checkpoint, restaura, e o que veio depois some.
- Episódios da memória dos personagens: os antigos guardam na RAM só o que a recuperação pontua (capítulo, importância, emoção, revisões, pendência, tamanho, lugar, companhia); o conteúdo vai para o frio e volta por leitura síncrona só para os episódios devolvidos (a lembrança narrada usa isso durante a geração).
- Memórias do mundo que ainda podem virar lembrança, fora das 60 recentes: mesma divisão.
- Site: o modo "em segundo plano" (Worker) abre um arquivo temporário no OPFS para o frio e grava as páginas no IndexedDB quando a obra usa janela de memória; o arquivo é apagado no fim.
- `observabilidade` passa a informar a janela, as páginas, o que foi para o frio e as estatísticas do frio.

**Verificação:** obra idêntica à v4.5 sem janela; com janela + frio, texto e resumo idênticos (4 configurações); retomada idêntica com o mesmo arquivo de frio; teste do site: frio OPFS no Worker com texto idêntico.

**Números, honestamente:** 300 capítulos (modo leve, janela 6, frio em arquivo): heap 21 MB no cap. 50 → 34 MB no cap. 300, ou seja, ≈ 0,05 MB por capítulo — praticamente o mesmo de antes. O frio guardou só 276 KB em 300 capítulos: os episódios e as memórias eram uma parte pequena do que cresce. A primeira versão lia o frio para cada candidato pontuado (83 mil leituras); corrigido para ler só o resultado (2,2 mil leituras).

**O que ainda cresce e por quê:** objetivos (inclusive encerrados, referenciados por preparações, arcos da saga e motivações de outros módulos), entidades e instâncias do núcleo, relações abertas, contagens de uso de moldes de frase (chaves de texto), planos e ritmo da narrativa. Cada uma dessas é segurada por referências cruzadas entre módulos — tirar da RAM exige uma fonte única de estado com identificadores em vez de objetos compartilhados, que é a fase P03 (BUG-032). O BUG-031 depende disso.

 2026-12-13 · v4.5.0 · Recuperação por índice (P02-F) e mais memória fora da RAM (BUG-031)

**Tarefas:** P01-BUG-029 **concluída** (Top-K agora com índice invertido); P02-F validada (fecha quando P02-C fechar, que depende de P02-B e do BUG-031); BUG-031 continua em implementação.

**Recuperação de memória (P02-F):**
- Índice invertido por personagem (termo → episódio → frequência): a similaridade é calculada só para quem tem termo em comum com a consulta; o episódio não guarda mais a lista de termos.
- Os episódios de cada personagem ficam em blocos de 64 com os máximos de importância, emoção, pendência e acessibilidade. Um bloco cuja cota superior não alcança o K-ésimo atual (com margem para o arredondamento e o desempate pelo mais antigo) é pulado sem ser pontuado. Pendências entram sempre (canal obrigatório).
- Teste de propriedade: 6 sementes × 60 consultas com pesos, filtros, idade mínima, arquivados e revisões variados — o Top-K é idêntico ao da varredura completa, inclusive as notas.
- 120 mil episódios: 8,7 ms por consulta só com termo (varredura: 39,9 ms); em consultas mistas, 22,7 ms × 39,1 ms da v4.4, com 24% menos memória (48 × 63 MB).
- A obra sai idêntica à v4.4 (texto e resumo).

**Mais estruturas fora da RAM com a janela:** registros de ações, aprendizados e mudanças de relação dos agentes (contagens + os últimos que o relatório mostra); memórias do mundo que não podem mais virar lembrança (pouco importantes ou já lembradas); log de emoções (contagem e curva por capítulo); perguntas narrativas fechadas, seleções e consequências (contagens por capítulo, inclusive "pendentes ao fim de cada capítulo"); tentativas de objetivos encerrados sem o texto. O histórico de emoções por personagem, que ninguém lia, ficou limitado aos recentes.

**Números (modo leve, janela efetiva 6):** estado no checkpoint 19,8 → 17,4 KB por capítulo (77,5 na v4.3); heap no capítulo 200: 28 MB com janela × 43 MB sem.

**Por que o BUG-031 não fecha:** o que ainda cresce é memória que a geração consulta de forma síncrona e imprevisível — episódios (1,5 KB/cap), objetivos (1,4), contagem de moldes (1,4), entidades e instâncias do núcleo (2,2), relações abertas, memórias importantes do mundo. Tirar isso da RAM sem mudar o texto exige leitura síncrona do armazenamento: no Node dá (arquivos), no navegador só dentro de um Worker com OPFS (acesso síncrono). Essa é a próxima frente, junto com o critério do teste do BUG-031.

 2026-12-13 · v4.4.0 · Janela de memória em todos os subsistemas (BUG-031, P02-B)

**Tarefas:** P02-B integrada com a janela de memória completa; BUG-031 em implementação — o crescimento caiu cerca de 70%, mas ainda é linear, então o defeito continua aberto (`it.fails` que mede o checkpoint).

**Método:** medi quanto cada estrutura cresce por capítulo (tamanho no checkpoint entre os capítulos 40 e 120, modo leve) e, para cada uma, quem a lê. O que a geração só consulta no capítulo corrente ou em capítulos recentes sai da memória com a janela; o que só o resumo final usa vira acumulado; o resto fica. O critério é que o texto e o resumo da obra saiam idênticos com e sem janela.

**O que sai da memória com `limites.historicoEmMemoria`** (e vai para o armazenamento, coleções `historico`, `relacoes`, `cenas`, `capitulos`, `registro`, `objetivos`, ou para `arquivarHistorico`):
- Núcleo: eventos (desde a v4.3); relações encerradas e as permanentes (saber, tentar, vínculo) — ficam as funcionais abertas e as crenças abertas, as únicas que a geração altera. As relações viraram um Map por número (antes, posição no array).
- Grafo causal: eventos, arestas, entradas e saídas, cenas, correlações, coincidências e suspeitas dos capítulos antigos; o resumo final soma o que saiu. Uma causa citada além da janela é contada (`causasAlemDaJanela`); a janela efetiva nunca é menor que o maior atraso das regras de cascata + 3 (hoje 5), e a contagem ficou 0 em todos os testes.
- Capítulos: texto para o armazenamento; na memória fica o plano, os desfechos, o valor emocional e a contagem de frases com evento (o que a obra e o resumo ainda usam).
- Crítica por capítulo, contratos de cena, conversas encerradas, resumos da memória, transições de objetivos já lidas, registro de mudanças: viram acumulados ou saem (ficam os últimos que o resumo mostra).

**Mudanças que valem sempre (sem janela), com saída idêntica à v4.2:**
- O resumo de frases (tipo, operação, função de cada frase da obra) virou contagens.
- O conhecimento, a memória procedural e relacional e a memória de curto prazo de cada personagem são agregados conforme os eventos chegam (antes, cada consulta varria a obra inteira).
- O grafo causal indexa os eventos por capítulo; o arquivamento de capítulos não varre mais a obra a cada capítulo.
- Os assuntos de conversa (listas novas a cada fala) não guardam contagem de uso: era memória que nunca seria consultada.

**Verificação:**
- Texto e resumo da obra idênticos à v4.2 sem janela (3 obras de texto e 2 de resumo completo comparados).
- Com janela: texto idêntico e resumo idêntico (fora listas de história e o exemplo "onde estava no capítulo 1") em 6 configurações: 60 capítulos (jujutsu), 50 (ilhas-de-sal), saga de 40, final fechado, figurantes nomeados e 24 capítulos de 1.500 palavras.
- Retomada por checkpoint continua idêntica em todas as configurações, com e sem janela.

**Números (modo leve, semente fixa):**

| Medida | v4.3 sem janela | v4.3 janela 10 | v4.4 janela 6 (efetiva) |
|---|---:|---:|---:|
| Estado no checkpoint, crescimento por capítulo | 77,5 KB | 77,5 KB | 19,8 KB |
| Checkpoint no capítulo 120 | — | — | 3,5 MB |
| Heap, crescimento por capítulo (100 → 200) | 0,13 MB | 0,11 MB | 0,04 MB |
| Heap no capítulo 200 | 43 MB | 40 MB | 28 MB |

**O que ainda cresce (e por quê não saiu):** memória episódica (2,1 KB/cap; é a memória de longo prazo que a recuperação consulta — precisa de índice paginado, P02-F), objetivos (1,5 KB/cap; consultados por chave e por id em vários pontos), contagens de uso de moldes de frase (1,4 KB/cap; frases que podem voltar), entidades do núcleo e instâncias (2,2 KB/cap), memórias do mundo, histórico de relações dos agentes, afeto. A 100 mil capítulos isso ainda daria alguns GB: BUG-031 continua aberto.

**Defeito encontrado e corrigido no caminho:** o armazenamento IndexedDB (v4.2) travava para sempre quando várias coleções novas eram gravadas ao mesmo tempo (atualizações de versão simultâneas). Abrir e criar coleções agora passa por uma fila. O teste do site grava a obra com janela no IndexedDB e lê o capítulo 1 de volta.

**Testes:** 274 passando, 13 falhas esperadas. Site: janela de memória no IndexedDB verificada; texto idêntico à v4.3 em 12/12 obras (tempo 9,9 s × 10,0 s).

**Limites:** com a janela, consultas sobre o passado (onde alguém estava no capítulo 1, histórico de uma pessoa, busca nos resumos de capítulos antigos) veem só a janela; o passado está no armazenamento, ainda sem leitura de volta pelas consultas. O registro de mudanças e o log de objetivos no resultado da obra trazem só a janela.

 2026-12-13 · v4.3.0 · Checkpoint completo (BUG-030, P02-D) e janela do histórico (P02-B parcial)

**Tarefas:** P01-BUG-030 **concluída**; P02-D validada (fecha quando P02-B fechar); P15-C implementada (geradores aleatórios nomeados por subsistema, com estado exportável); P02-B continua integrada, agora com a janela do histórico do núcleo; BUG-031 em implementação (continua aberto como `it.fails`, com critério real).

**Arquivos adicionados:** `engine/src/serializacao.js` (codificador de grafos de estado, pinos, fábricas de funções, checkpointer), `engine/src/estaticos.js` (dados do motor referenciados por identidade), `tests/persistencia/checkpoint.test.js`.
**Arquivos modificados:** `obra.js`, `nucleo.js`, `memoria.js`, `limites.js`, `escritor.js`, `seres.js` e todos os subsistemas com estado (`agentes`, `narrativa`, `causal`, `enredo`, `afeto`, `motivos`, `obstaculos`, `saga`, `discurso`, `dialogo`, `semantica`, `focalizacao`, `tempo`, `rede`, `metas`, `prosa`, `mundo`, `aprendizado`), site e teste do site.

**Como funciona o checkpoint:**
- Cada subsistema expõe `_estado()` (não enumerável): os contêineres que guarda no fechamento (pinos) e os escalares (`let`) por leitura/escrita. Os geradores aleatórios expõem o estado interno.
- Na criação da obra, tudo o que é alcançável pelos contêineres recebe um caminho estável. No checkpoint, esses objetos são gravados com o caminho; na retomada, o motor é construído de novo com a mesma configuração e cada um é **preenchido no lugar** — fechamentos e índices que guardaram a referência continuam válidos. Referências compartilhadas, ciclos, Map/Set, `-0`, `NaN`, `undefined` são preservados.
- Dados do motor (tabelas, léxicos, classes de seres) entram só pelo caminho e voltam como o mesmo objeto, para que contagens com chave de objeto continuem achando a chave.
- Funções criadas durante a obra (condições de objetivo, recuperação de promessas, vieses de arco, confirmação de interferências) passaram a ser **nomeadas** (fábrica + argumentos) e são recriadas na retomada. Função sem nome num objeto novo é erro com o caminho dela — nada se perde em silêncio. Um varredor procurou essas funções em 4 configurações (40, 30, 25 e 30 capítulos, checkpoint a cada 5).
- O checkpoint tem formato, versão do motor e hash; formato, versão, hash ou número de capítulos diferentes são recusados.
- `retomarObra(salvo)` usa `salvo.checkpoint` quando existe (sem regenerar nada); salvos antigos continuam retomando por regeneração com conferência de hashes.
- Site: o botão parar pede ao motor um checkpoint (opção `controle`) e o salvo no IndexedDB leva o estado completo; "Retomar" segue dele.

**Janela do histórico (BUG-031, parcial):** `limites.historicoEmMemoria = N` tira da RAM os eventos do núcleo dos capítulos anteriores aos N últimos (para o armazenamento, coleção `historico`, ou `arquivarHistorico`). Leitores incrementais usam índice absoluto; o grafo causal guarda um resumo dos eventos antigos e indexa por capítulo; snapshots do núcleo limitados a 4 (antes cresciam sem limite). Sem destino para as páginas, nada é paginado.

**Verificação:**
- Retomada idêntica à geração direta (hash de cada capítulo restante): sementes ck, s1, gojo, z, longa (5 a 30 capítulos, checkpoint no meio) e as configurações ilhas-de-sal, figurantes nomeados, leve, fechar, saga (30 capítulos, checkpoint no 17), narrador onisciente, capítulos em memória limitados; saída final da obra idêntica (fora a observabilidade).
- Texto idêntico à v4.2 em 12/12 obras (6 sementes × 2 universos, 8 capítulos); tempo 14,0 s × 14,4 s. Como o texto é o mesmo, as notas de todos os avaliadores são as mesmas: este incremento não melhora nem piora a prosa.
- Janela ligada: texto idêntico (40 capítulos; 2.151 de 2.317 eventos fora da RAM).
- 200 capítulos (modo leve): checkpoint no cap. 150 = 16,1 MB (13,5 MB com janela 10); retomar e escrever 1 capítulo ≈ 0,6 s, contra refazer 150 capítulos (≈ 13 s).

**Custos e limites, honestamente:**
- A memória ainda cresce linearmente: 0,13 MB/capítulo sem janela, 0,11 MB/capítulo com janela 10 (heap medido a cada 50 capítulos). O histórico do núcleo não era o maior consumidor. Os maiores no checkpoint de 150 capítulos com janela: relações temporais do núcleo (1,6 MB), resumo do grafo causal (1,6 MB), capítulos (1,1 MB), resumo de frases (0,8 MB), contagem de moldes (0,75 MB), contratos, objetivos e conversas (≈ 0,5 MB cada). BUG-031 segue aberto com teste que mede o crescimento do checkpoint.
- O checkpoint é completo (não incremental): cresce com a obra. Checkpoint incremental (só o que mudou) fica para P02-G.
- Consultas sobre o histórico inteiro (`historico`, `dependentesDe`, contagem de eventos por agente) passam a ver só a janela quando ela está ligada; o total de eventos por tipo continua exato.

 2026-12-13 · v4.2.0 · P01 fechada, P02 iniciada (armazenamento, índices, checkpoint do núcleo)

**Concluídas:** P01-B, P01-C, P01-D, P01-E, P01-F, P01-G, BUG-021, P02-A. **Validadas (falta dependência):** P02-C, P02-E. **Integrada:** P02-B. **Implementada:** P02-D (só o núcleo).

**Transações em todos os subsistemas (P01-B).** Nova auditoria de transação (`auditarTransacoes`) compara a pegada de cada subsistema antes e depois de cada candidato recusado. Antes da correção: o contexto da prosa mudava em 82% dos candidatos recusados, o núcleo recebia eventos definitivos de candidatos (conhecimento e relações) e o diálogo mudava de estado. Agora: zero vazamentos em prosa, personagens, enredo, afeto, agentes, núcleo (eventos e entidades), diálogo e mundo. Mecanismos: cópia e restauração do contexto da prosa; diário do candidato (desfaz conhecimento, relações nos agentes, registro); emissões feitas dentro de um candidato viram transacionais; instantâneo e restauração da conversa. Decisão registrada: o avanço de tópico depois de um candidato recusado é escolha do discurso (não repetir o tópico que falhou), não vazamento — restaurá-lo baixou a relevância de 97,1 para 95,2.
**Identidade (P01-C).** Na geração, o objeto do núcleo nasce da instância do mundo, não do par lugar+nome.
**Inventário (P01-D).** Propriedade legal × posse física × contenção (com capacidade) × equipamento × destruição; recipiente carregado leva o conteúdo; emprestar e devolver; objeto destruído não pode ser pego. Impossibilidades físicas (existe, portador, cabe) são restrições obrigatórias.
**Percepção (P01-F, BUG-021).** Testemunha não aprende o que não é observável (um saber íntimo) nem se está morta.
**Armazenamento (P02-A/B).** Interface única com três adaptadores: memória, arquivos (escrita atômica por arquivo temporário e rename, lote com diário recuperado na abertura) e IndexedDB (verificado no navegador), mais cache LRU. A obra grava capítulos arquivados e salvamentos no adaptador (`opcoes.armazenamento`, `persistir()`, `lerCapitulo(n)`). Decisão: OPFS e SQLite WASM não foram adotados; IndexedDB cobre o navegador e arquivos cobrem o Node.
**Índices (P02-C).** Eventos por capítulo, por entidade e por id no núcleo; a obra deixou de varrer o histórico por capítulo.
**Checkpoint do núcleo (P02-D, parcial).** Estado completo do núcleo com hash; restaurar não reprocessa e continua igual; corrupção e transação aberta são recusadas. A obra ainda retoma regenerando (BUG-030): os outros subsistemas não têm checkpoint.
**Correção encontrada no caminho:** frase inserida pela revisão saía sem ponto de vista (defeito da v3.5, exposto pela mudança).

**A/B (mesmo avaliador, 8 capítulos × 6 sementes, duas amostras):** avaliador novo 87,94 → 87,81 e 88,39 → 88,18; antigo 88,48 → 88,31 e 88,77 → 88,77; multidimensional 90,37 → 90,31 e 90,31 → 90,29; diálogos +0,6 nas duas; emoção +0,3 e +0,95; diversidade 83,16 → 83,21 e 84,27 → 83,44; erros gramaticais por mil 0,008 → 0,004 e 0 → 0,008. É o custo medido de fechar os vazamentos (candidatos recusados antes deixavam variação acidental); diálogos e emoção melhoraram.

**Testes:** 264 passando, 14 falhas esperadas (defeitos arquiteturais abertos). Site: IndexedDB verificado.

## Incremento 1 · 2026-12-13 · v4.1.0 · P00 completa, P01 (defeitos críticos do núcleo)

**Tarefas concluídas:** P00-A, P00-B, P00-C, P00-D, P01-A e as correções BUG-001 a BUG-019 (todas com teste).
**Em andamento (integradas, falta o resto do escopo):** P01-B, P01-C, P01-D, P01-F; P01-E validada (fecha quando P01-B fechar); BUG-029 implementado (Top-K) sem índice invertido; P15-B implementada.

**Arquivos adicionados:** `engine/src/matematica.js`; `tools/desenvolvimento/` (inventário, definição e construção do grafo, validadores, prontas, progresso, visual, evidências, conclusão, dependências, atualização de tarefa, relatórios); `tests/adversariais/defeitos-v4.test.js`, `tests/adversariais/defeitos-v4-arquiteturais.test.js`, `tests/regressao/linha-de-base.test.js`, `tests/integracao/grafo-tarefas.test.js`, `tests/propriedades/matematica.test.js`; `docs/desenvolvimento/*`; `docs/benchmarks/linha-de-base-auditoria-v4.0.json`.
**Arquivos modificados:** `nucleo.js`, `memoria.js`, `limites.js`, `obra.js`, `criticas.js`, `pontuacao.js`, `criatividade.js`, `analiseobra.js`, `arcos.js`, `escritor.js`, `index.js`, site (teto de capítulos), `engine/test/motor.test.js` (um teste antigo afirmava o defeito BUG-007).

**Correções (causa, não sintoma):**
- Núcleo autoritativo: operador desconhecido lança erro claro; operadores novos passam por `registrarAcao` com condições e efeitos validados; evento com restrição obrigatória violada não entra no histórico (vai para `rejeitados` como ação rejeitada); estados de ação (confirmada, tentada, fracassada, rejeitada) e efeitos de fracasso; exceções declarativas por marca (ex.: morto-vivo), registradas no evento.
- Transação: as ações da mesma transação enxergam os efeitos das anteriores (morrer→mover recusado; ferir→curar aceito); descartar apaga as entidades criadas pelo candidato e devolve o contador de IDs.
- Identidade: `criarEntidade` sempre cria ID novo; papéis aceitam IDs diretamente.
- Inventário: o que a pessoa carrega vai junto quando ela se move (antes, a posse sumia).
- Epistemologia: desmentir para A não derruba a crença de B no grafo.
- Histórico e relações só leitura (pop, atribuição e delete lançam erro); projeção só leitura por fora; leitura rápida interna sem proxy.
- Memória: pendências não envelhecem nem são arquivadas; canal obrigatório de pendências no resultado; Top-K parcial; máximo sem espalhar 150 mil argumentos.
- Salvamento: validação estrutural (versão, configuração, um hash por capítulo gerado, hashes bem formados); capítulos paginados salvam o hash real e retomam.
- Limites inteiros recusam frações; capítulos aceitam inteiros de 1 a 10 milhões (antes, teto 1.000), com erro claro para valores inválidos.
- Meta de palavras curta reduz o número de cenas do capítulo (1.000 palavras: 2.056 → menos de 1.400).
- Crítico semântico só aponta contradição quando as propriedades opostas são da mesma entidade.
- Continuidade: "X morreu… X age" é detectado no texto mesmo sem metadados (restrição obrigatória); sem metadados, a dimensão tem cobertura parcial e não chega a 100.
- Matemática: máximo/mínimo seguros, normalização e softmax estável; os testes de propriedade acharam um defeito no próprio utilitário (sentinela confundida com 0), corrigido.

**Regressão:** o texto do piloto é idêntico ao da v4.0 (hash de todos os capítulos, sementes p, gojo, s5); tempo igual ou menor. Suíte: 245 testes passando e 15 falhas esperadas (`it.fails`) que documentam os defeitos arquiteturais ainda abertos (BUG-020 a 036).

**Próximas tarefas prontas:** `node tools/desenvolvimento/listar-tarefas-prontas.mjs`.
