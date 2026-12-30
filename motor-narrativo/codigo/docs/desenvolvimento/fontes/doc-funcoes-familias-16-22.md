<!-- Seções 16 a 22 acrescentadas ao documento "Funções de bloco para qualquer narrativa" (Claude Doc dc150462-9feb-4ca5-b4e3-0a78a3381a7b) em 2026-12-30 (EN-F01). -->

## 16. Objetos

Coisas que se encontram, usam, perdem, roubam e consertam. Variável {X}; o objeto com dono só está onde o dono está.

| função | o que faz | entra quando | muda no mundo |
| --- | --- | --- | --- |
| `descobertaDeObjeto` | O objeto entra na história | Ele está na cena e ninguém o conhece | Objeto conhecido |
| `obterObjeto` | Alguém pega um objeto sem dono | Objeto conhecido, sem dono, inteiro | Ganha dono |
| `usarObjeto` | O objeto resolve um problema | É do foco e está inteiro | Nada; prova o valor |
| `perderObjeto` | O objeto some | É do foco | Perdido no lugar; abre o fio perda |
| `recuperarObjeto` | O objeto volta | Há fio perda aberto | Volta ao foco; fecha o fio |
| `rouboDeObjeto` | O oponente toma o objeto | É do foco e o oponente está ali | Passa ao oponente; abre perda |
| `objetoQuebrado` | O objeto se quebra | É do foco e está inteiro | Quebrado |
| `repararObjeto` | Alguém conserta | Objeto conhecido e quebrado | Inteiro de novo |
| `darObjeto` | O foco dá o objeto a alguém | É do foco | Novo dono; confiança sobe |
| `segredoDoObjeto` | O objeto revela algo escondido | Objeto conhecido | Abre presságio |

## 17. Veículos e viagem

Navios, carros, naves e montarias: embarcar, viajar, quebrar, consertar, ser abordado, afundar. Variável {V}.

| função | o que faz | entra quando | muda no mundo |
| --- | --- | --- | --- |
| `embarque` | O foco sobe a bordo | Veículo inteiro, não é do foco | A bordo (o veículo segue o foco) |
| `navegacao` | A viagem em si | A bordo e inteiro | Nada; ritmo de viagem |
| `avaria` | O veículo é danificado | A bordo e inteiro | Avariado |
| `consertoDoVeiculo` | O veículo é remendado | A bordo e avariado | Inteiro de novo |
| `abordagem` | O oponente invade o veículo | A bordo; oponente presente | Conflito no convés |
| `naufragio` | O veículo se perde | A bordo; uma vez por história | Afundado |

## 18. Criaturas e espécies

Feras, monstros e povos. Variáveis {K} (uma criatura) e {Q} (uma espécie ou raça).

| função | o que faz | entra quando | muda no mundo |
| --- | --- | --- | --- |
| `avistamentoDeCriatura` | A criatura aparece | Está no lugar e ninguém a viu | Criatura conhecida |
| `ataqueDeCriatura` | A criatura ataca | Selvagem ou hostil | Hostil |
| `fugaDaCriatura` | A criatura vai embora | Hostil | Longe (sai da história) |
| `domarCriatura` | O foco conquista a criatura | Selvagem ou hostil | Domada; segue o foco |
| `criaturaAliada` | A criatura ajuda o foco | Domada pelo foco | Nada; prova a lealdade |
| `cacadaDeCriatura` | O foco rastreia a criatura | Selvagem ou hostil | Nada; tensão |
| `naturezaDaEspecie` | O que se sabe de um povo | Espécie ainda não apresentada | Espécie conhecida |
| `encontroComEspecie` | Alguém mostra como vive esse povo | Espécie conhecida | Nada; compreensão |
| `preconceito` | O medo ou o ódio contra um povo | Espécie conhecida | Nada; conflito social |

## 19. Grupos e organizações

Tripulações, times, famílias e clãs ({G}); instituições, governos, ordens e escolas ({R}). Um grupo está onde está o líder; uma organização, em toda parte.

| função | o que faz | entra quando | muda no mundo |
| --- | --- | --- | --- |
| `apresentacaoDoGrupo` | O grupo entra na história | Ninguém o conhece | Grupo conhecido |
| `entradaNoGrupo` | O foco passa a fazer parte | Grupo conhecido, foco de fora | Foco vira membro |
| `reuniaoDoGrupo` | O grupo decide junto | Foco é membro | Unido |
| `conflitoNoGrupo` | O grupo racha | Foco é membro e o grupo está unido | Dividido |
| `saidaDoGrupo` | O foco vai embora do grupo | Foco é membro | Deixa de ser membro |
| `rivalidadeEntreGrupos` | Dois grupos se enfrentam | Os dois conhecidos | Nada; tensão |
| `ordemDaOrganizacao` | A organização impõe uma regra | Organização conhecida | Nada; pressão |
| `perseguicaoDaOrganizacao` | A organização caça o foco | Há recompensa pelo foco | Paga o fio recompensa |
| `recompensaPelaCabeca` | A organização põe preço no foco | Organização conhecida, sem caçada | Caça o foco; abre recompensa |
| `infiltracaoNaOrganizacao` | O foco entra disfarçado | Organização conhecida | Nada; risco |
| `negociacaoComOrganizacao` | O foco negocia com a organização | Organização conhecida | Pode pagar o fio recompensa |
| `hierarquiaDaOrganizacao` | Quem manda e quem obedece | Organização não apresentada | Organização conhecida |

## 20. Entidades e o sobrenatural

Deuses, espíritos, demônios e maldições. Variável {N}.

| função | o que faz | entra quando | muda no mundo |
| --- | --- | --- | --- |
| `manifestacaoDaEntidade` | A entidade aparece | Nem selada nem manifesta | Manifesta |
| `pactoComEntidade` | O foco faz um acordo | Manifesta e sem pacto | Pacto; abre o fio pacto |
| `cobrancaDoPacto` | A entidade cobra o preço | Há pacto com o foco | Pacto quitado; fecha o fio |
| `invocacao` | O foco chama a entidade | Conhecida, adormecida ou selada | Manifesta |
| `possessao` | A entidade toma alguém | Manifesta | Nada; terror |
| `selamento` | O foco prende a entidade | Manifesta | Selada (não age) |
| `oferenda` | Respeito aos costumes antigos | Não selada | Entidade conhecida |
| `profecia` | A entidade anuncia o futuro | Não selada | Entidade conhecida; abre presságio |

## 21. Poderes e técnicas

Golpes, magias, estilos e frutas: aprender, mostrar, evoluir, chegar ao limite, ser anulado. Variável {T}; a técnica com dono só aparece com o dono.

| função | o que faz | entra quando | muda no mundo |
| --- | --- | --- | --- |
| `aprenderTecnica` | O foco aprende uma técnica | Técnica sem dono | Passa a ser do foco |
| `demonstracaoDeTecnica` | O foco mostra o que sabe | É do foco e não está anulada | Técnica conhecida |
| `evolucaoDaTecnica` | A técnica sobe de nível | É do foco | Dominada (volta se estava anulada) |
| `limiteDaTecnica` | A técnica não vai além | É do foco e não está anulada | Nada; humildade |
| `tecnicaAnulada` | O oponente anula a técnica | É do foco; oponente presente | Anulada |

## 22. Mundo vivo

O que acontece em volta: fenômenos, eventos públicos, cargos e dinheiro. Variáveis {E} (evento), {Y} (título) e {M} (recurso).

| função | o que faz | entra quando | muda no mundo |
| --- | --- | --- | --- |
| `tempestade` | O tempo vira | A qualquer momento | Nada; perigo |
| `desastre` | Terremoto, incêndio, enchente | Uma vez por história | Nada; perda coletiva |
| `festival` | Uma festa ou torneio começa | Evento anunciado | Acontecendo |
| `eventoPublico` | O evento chega ao auge e termina | Evento acontecendo | Passado |
| `guerraAoLonge` | Uma guerra distante chega por notícia | Uma vez por história | Nada; ameaça |
| `promocao` | O foco recebe um cargo | Título vago | Ocupado pelo foco |
| `perdaDoTitulo` | O foco perde o cargo | Título do foco | Vago |
| `recompensa` | O foco ganha dinheiro ou bens | A qualquer momento | Recurso sobe |
| `escassez` | O recurso acaba | Recurso conhecido | Recurso desce |
| `comercio` | O foco troca ou compra | Tem recurso | Recurso desce |
