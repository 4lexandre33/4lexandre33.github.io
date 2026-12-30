/**
 * Motor procedural — EN-D01 a EN-D04: núcleos das famílias 16 (objetos), 17 (veículos), 18 (criaturas e espécies) e
 * 19 (grupos e organizações). Letras: X objeto, V veículo, K criatura, Q espécie, G grupo, R organização; {X.o} "a espada",
 * {X.do} "da espada", {X:o|a} pelo gênero. Grupo e organização aparecem como complemento, nunca como sujeito de verbo
 * (o nome pode ser plural: "os Piratas").
 */
export const NUCLEOS_ENTIDADES_1 = Object.freeze({
  /* 16 · objetos */
  descobertaDeObjeto: [
    'Foi por acaso que {A} encontrou {X.o}, meio escondid{X:o|a} entre coisas esquecidas {L.do}. Bastou segurar uma vez para sentir que aquilo tinha história.',
    '{A} viu {X.o} pela primeira vez no fundo de um baú velho. Não sabia ainda para que servia, mas não conseguiu tirar os olhos dali.',
    'Ninguém {L.no} parecia dar valor {X.ao}. {A}, ao contrário, percebeu na hora que estava diante de algo raro.',
  ],
  obterObjeto: [
    '{A} estendeu a mão e pegou {X.o}. Pesava mais do que parecia, como se carregasse junto a responsabilidade de quem tivesse aquilo antes.',
    'Depois de muito procurar, {X.o} enfim ficou com {A}. Guardou com cuidado, perto do corpo, onde ninguém pudesse tirar.',
    '{A} pagou caro, mas conseguiu {X.o}. Agora era seu, e isso mudava o que podia fazer dali em diante.',
  ],
  usarObjeto: [
    'Na hora certa, {A} usou {X.o}. Funcionou do jeito que esperava, e por um instante tudo pareceu possível.',
    '{A} tirou {X.o} do esconderijo e fez o que precisava ser feito. Quem viu não entendeu bem como tinha sido possível.',
    'Sem {X.o}, {A} não teria conseguido. Com {X.o} na mão, o impossível ficou apenas difícil. Guardou de volta com cuidado, já pensando na próxima vez.',
  ],
  perderObjeto: [
    '{A} procurou nos bolsos, na bolsa, no chão. {X.o} tinha sumido, e a sensação de vazio foi imediata.',
    'Na confusão, {X.o} escorregou das mãos de {A} e desapareceu {L.no}. Quando percebeu, já era tarde. Procurou até escurecer, sem sorte.',
    '{A} só notou a falta {X.do} horas depois. Refez o caminho inteiro, mas não encontrou nem sinal.',
  ],
  recuperarObjeto: [
    '{A} reconheceu {X.o} de longe e correu até lá. Quando enfim segurou de novo, as mãos tremiam de alívio.',
    'Depois de tudo, {X.o} voltou para {A}. Estava um pouco marcad{X:o|a}, mas inteir{X:o|a}, e isso era o que importava.',
    '{A} não desistiu de procurar, e a teimosia valeu a pena: {X.o} estava ali, esperando para ser encontrad{X:o|a}.',
  ],
  rouboDeObjeto: [
    '{B} esperou o momento de distração e levou {X.o} das mãos de {A}. Quando {A} reagiu, {B} já estava longe.',
    'Foi rápido demais. {B} arrancou {X.o} de {A} e sumiu, deixando para trás apenas um sorriso de deboche.',
    '{A} acordou e {X.o} não estava mais lá. Não precisou pensar muito para saber quem tinha levado: {B}.',
  ],
  objetoQuebrado: [
    'Com um estalo seco, {X.o} se partiu nas mãos de {A}. Por um momento, ninguém disse nada.',
    '{A} olhou para os pedaços {X.do} espalhados no chão e sentiu que algo mais tinha se quebrado junto.',
    'O golpe atingiu {X.o} em cheio. Quando a poeira baixou, {A} viu que não tinha mais conserto fácil.',
  ],
  repararObjeto: [
    '{A} passou a noite inteira consertando {X.o}, peça por peça. De manhã, funcionava de novo, ainda que com cicatrizes.',
    'Com paciência e as ferramentas certas, {A} devolveu {X.ao} a forma de antes. Não ficou perfeit{X:o|a}, mas ficou inteir{X:o|a}.',
    'Alguém {L.no} sabia consertar {X.o}, e {A} pagou o que pediram sem discutir. Dois dias depois, recebeu de volta, quase como nov{X:o|a}.',
  ],
  darObjeto: [
    '{A} colocou {X.o} nas mãos de {O}. Não era fácil abrir mão, mas sabia que ali estaria em boas mãos.',
    'Sem dizer muito, {A} deu {X.o} para {O}. {O} entendeu o tamanho do gesto e guardou com cuidado.',
    '{A} decidiu que {X.o} faria mais falta a {O} do que a si mesm{A:o|a}, e entregou sem hesitar.',
  ],
  segredoDoObjeto: [
    'Olhando de perto, {A} percebeu marcas {X.no} que ninguém tinha notado. Havia ali um segredo esperando para ser lido.',
    '{X.o} reagiu de um jeito estranho quando {A} chegou perto de certo lugar. Não era um objeto comum, e agora estava claro.',
    'Alguém tinha escondido algo dentro {X.do}. {A} descobriu por acaso e passou a desconfiar de tudo o que sabia.',
  ],
  /* 17 · veículos e viagem */
  embarque: [
    '{A} subiu a bordo {V.do} com o coração acelerado. Dali em diante, o caminho seria outro, e não havia volta.',
    'O convés {V.do} rangeu sob os pés de {A}. Era a primeira vez que embarcava, e cada som parecia uma promessa.',
    '{A} olhou {V.o} de cima a baixo antes de embarcar. Não era {V:o mais bonito|a mais bonita}, mas parecia firme.',
  ],
  navegacao: [
    '{V.o} cortava as ondas sem pressa, e {A} aprendia a ler o vento e as nuvens como quem aprende uma língua nova.',
    'Dias de viagem a bordo {V.do} ensinaram a {A} que a paciência também é uma forma de coragem.',
    'De pé na proa {V.do}, {A} via o horizonte se abrir. Em algum lugar adiante estava o que procurava.',
  ],
  avaria: [
    'Um barulho alto veio do fundo {V.do}, e logo a água começou a entrar. {A} correu para ver o tamanho do estrago.',
    '{V.o} perdeu velocidade de repente, gemendo como um animal ferido. Alguma coisa importante tinha quebrado. {A} desceu para ver e não gostou do que encontrou.',
    'O choque sacudiu {V.o} inteir{V:o|a}. Quando {A} conseguiu se levantar, viu rachaduras onde antes não havia nada.',
  ],
  consertoDoVeiculo: [
    '{A} passou horas remendando {V.o}, com as mãos sujas e a esperança limpa. No fim, {V.o} voltou a responder.',
    'Com madeira nova e muita teimosia, {A} conseguiu deixar {V.o} pront{V:o|a} para seguir viagem. As mãos doíam, mas o orgulho compensava.',
    'O conserto {V.do} não ficou bonito, mas ficou firme. Era o suficiente para continuar. {A} bateu de leve no casco, como quem agradece a um velho amigo.',
  ],
  abordagem: [
    'Ganchos voaram e prenderam {V.o}. Em segundos, {B} e sua gente estavam a bordo, e {A} teve de lutar no convés.',
    '{B} encostou de lado e pulou para dentro {V.do} antes que alguém reagisse. A briga começou ali mesmo.',
    'A abordagem foi rápida e barulhenta. {A} defendeu {V.o} com tudo o que tinha, sabendo que perder ali era perder tudo.',
  ],
  naufragio: [
    '{V.o} afundou devagar, e {A} assistiu sem poder fazer nada. Agarrado aos destroços, pensou em tudo o que ficava para trás.',
    'Não houve como salvar {V.o}. Quando a última parte sumiu na água, {A} sentiu um silêncio pesado no peito.',
    'O casco cedeu de vez, e {V.o} se foi. {A} sobreviveu, mas a viagem nunca mais seria a mesma.',
  ],
  /* 18 · criaturas e espécies */
  avistamentoDeCriatura: [
    '{A} viu {K.o} de longe, entre as árvores. Era maior do que qualquer história tinha contado, e se movia sem fazer barulho.',
    'Primeiro veio o cheiro, depois as pegadas, e só então {A} viu {K.o}. Ficou imóvel, sem saber se devia correr.',
    'Ninguém {L.no} acreditava em {K}, até que {A} viu com os próprios olhos. A partir dali, nunca mais riu das histórias dos velhos.',
  ],
  ataqueDeCriatura: [
    '{K.o} avançou sem aviso, e {A} mal teve tempo de se jogar para o lado. O chão tremeu onde estava um segundo antes.',
    'Um rugido encheu o ar, e {K.o} atacou. {A} sentiu o vento do golpe passar rente ao rosto.',
    '{A} chegou perto demais, e {K.o} não perdoou. O ataque foi rápido, brutal e cheio de raiva.',
  ],
  fugaDaCriatura: [
    '{K.o} recuou, ferid{K:o|a} e assustad{K:o|a}, e sumiu na escuridão. {A} só voltou a respirar quando o silêncio voltou.',
    'Depois de um último rugido, {K.o} deu as costas e foi embora. {A} sabia que talvez não fosse a última vez.',
    '{A} acendeu o fogo e {K.o} se afastou, contrariad{K:o|a}. Por ora, o perigo tinha passado. Ninguém dormiu direito naquela noite.',
  ],
  domarCriatura: [
    '{A} estendeu a mão devagar, sem medo aparente. {K.o} hesitou, cheirou, e por fim deixou que tocasse.',
    'Foram dias de paciência, comida e voz baixa. No fim, {K.o} passou a seguir {A} por onde fosse.',
    '{A} não tentou vencer {K.o} pela força. Venceu pela calma, e ganhou um companheiro que ninguém esperava.',
  ],
  criaturaAliada: [
    '{K.o} se colocou na frente de {A} sem que ninguém pedisse. Havia lealdade naquele gesto, e {A} sentiu.',
    'Com {K.o} ao lado, {A} andava mais tranquil{A:o|a}. Poucos se atreviam a chegar perto. Era uma companhia silenciosa, mas fiel.',
    '{K.o} farejou o perigo antes de todos e avisou {A} com um grunhido baixo. Graças a isso, houve tempo de se esconder.',
  ],
  cacadaDeCriatura: [
    '{A} seguiu os rastros {K.do} por horas, mata adentro. Cada galho quebrado contava um pouco mais do caminho.',
    'A caçada {K.do} exigiu tudo de {A}: silêncio, paciência e um pouco de sorte. Mais de uma vez, quase desistiu.',
    '{A} armou a espera perto da água, onde {K.o} costumava beber. Agora era só aguentar a espera.',
  ],
  naturezaDaEspecie: [
    'Os mais velhos {L.do} sabiam muito sobre {Q.o}: de onde vinham, como viviam e por que tanta gente tinha medo deles.',
    '{A} ouviu histórias sobre {Q.o} desde que chegou. Algumas eram verdade, outras pareciam inventadas por medo.',
    'Pouca gente entendia de verdade {Q.o}. {A} quis entender, e o que descobriu era bem diferente do que diziam.',
  ],
  encontroComEspecie: [
    '{O} contou a {A} como era viver entre {Q.o}, com costumes que ninguém de fora conhecia. Cada detalhe desmentia uma história que {A} tinha ouvido.',
    '{A} e {O} conversaram por horas sobre {Q.o}, sentados perto do fogo. Cada resposta trazia mais perguntas, e nenhuma delas era simples.',
    'Foi {O} quem apresentou a {A} o mundo {Q.do}, com seus orgulhos, suas festas e suas feridas antigas. {A} ouviu em silêncio, sem interromper.',
    'Conhecer {Q.o} de perto, pelas mãos de {O}, mudou o jeito como {A} via o mundo. Nada era tão simples quanto contavam {L.no}.',
  ],

  preconceito: [
    '{L} inteir{L:o|a} parecia ter uma opinião pronta sobre {Q.o}, e quase nenhuma era boa. {A} viu de perto o que isso fazia com as pessoas.',
    'Bastou mencionar {Q.o} para o clima mudar na sala. {A} percebeu que ali havia um medo antigo, e injusto.',
    '{A} ouviu insultos contra {Q.o} e não conseguiu ficar calad{A:o|a}. Aquilo custou caro, mas foi o certo.',
  ],
  /* 19 · grupos e organizações */
  apresentacaoDoGrupo: [
    '{A} ouviu falar {G.do} antes de conhecer qualquer membro. Diziam que eram unidos como família e perigosos como tempestade.',
    'Foi em {L} que {A} cruzou com {G.o} pela primeira vez. Bastou um olhar para entender que ali havia laços fortes.',
    'Todo mundo {L.no} conhecia {G.o}. Alguns admiravam, outros temiam, mas ninguém ignorava. {A} logo entendeu por quê.',
  ],
  entradaNoGrupo: [
    '{A} foi aceit{A:o|a} {G.no} numa noite simples, com comida, risada e promessas que valiam mais do que papel.',
    'Depois de provar o que valia, {A} ganhou um lugar {G.no}. Pela primeira vez em muito tempo, sentiu que pertencia.',
    'Ninguém fez discurso. Apenas abriram espaço, e {A} passou a fazer parte {G.do}. Foi simples, e por isso mesmo inesquecível.',
  ],
  reuniaoDoGrupo: [
    'A gente {G.do} se reuniu em volta da mesa, e {A} ouviu cada um falar. No fim, todos sabiam o que fazer.',
    'Na reunião {G.do}, as vozes se cruzaram, discordaram e enfim se acertaram. {A} saiu de lá mais confiante.',
    'Era bom estar entre os seus. {A} olhou em volta e viu, em cada rosto {G.do}, um motivo para continuar.',
  ],
  conflitoNoGrupo: [
    'A discussão começou baixa e terminou aos gritos. Pela primeira vez, a gente {G.do} parecia dividida, e {A} estava no meio.',
    '{A} viu a briga crescer dentro {G.do} e não soube de que lado ficar. Cada lado tinha um pouco de razão.',
    'Uma decisão mal explicada bastou para rachar {G.o}. {A} sentiu o peso de ter ajudado a causar aquilo.',
  ],
  saidaDoGrupo: [
    '{A} juntou suas coisas em silêncio e deixou {G.o}. Doía, mas ficar doeria mais. Não olhou para trás até estar longe.',
    'Ninguém tentou impedir quando {A} saiu {G.do}. Talvez fosse o que todos esperavam. Mesmo assim, a falta de uma despedida pesou.',
    '{A} se despediu {G.do} com poucas palavras. Algumas portas só se fecham para que outras se abram.',
  ],
  rivalidadeEntreGrupos: [
    'Entre {G.o} e {R.o} havia uma rixa antiga, e {A} acabou no meio dela sem querer.',
    'Bastava alguém {G.do} cruzar com alguém {R.do} para o ar ficar pesado. {A} aprendeu a ler os sinais.',
    '{A} percebeu que a disputa entre {G.o} e {R.o} ia muito além do orgulho: havia contas antigas a acertar.',
  ],
  ordemDaOrganizacao: [
    'Um aviso {R.do} foi pregado em todas as paredes {L.do}. A partir dali, as regras eram outras, e {A} não gostou do que leu.',
    '{R.o} deu uma ordem, e {L} inteir{L:o|a} obedeceu. {A} viu o medo nos olhos de quem cumpria.',
    'A nova ordem {R.do} chegou com soldados e carimbos. {A} entendeu que ia ser mais difícil se mover dali em diante.',
  ],
  perseguicaoDaOrganizacao: [
    'A gente {R.do} estava em toda parte, procurando por {A}. Cada esquina podia esconder uma armadilha.',
    '{A} viu o uniforme {R.do} no fim da rua e mudou de caminho. A caçada tinha começado de verdade.',
    'Não havia descanso: {R.o} queria {A}, e não ia parar até conseguir. Dormir na mesma cama duas noites seguidas virou luxo.',
  ],
  recompensaPelaCabeca: [
    'O cartaz tinha o rosto de {A} e um número que fazia qualquer um pensar duas vezes. {R.o} queria {A}, viv{A:o|a} ou não.',
    '{A} descobriu que {R.o} tinha posto um preço em sua cabeça. Dali em diante, todo estranho podia ser um caçador.',
    'Quando viu a recompensa oferecida {R.pelo}, {A} riu de nervoso. Era muito dinheiro por uma pessoa só.',
  ],
  infiltracaoNaOrganizacao: [
    '{A} vestiu o uniforme {R.do} e entrou pela porta da frente. O coração batia tão alto que parecia que todos podiam ouvir.',
    'Por dentro, {R.o} era ainda maior do que {A} imaginava. Cada corredor guardava um segredo. Bastava um passo errado para tudo ir por água abaixo.',
    'Fingindo ser um dos seus, {A} passou dias dentro {R.do}, ouvindo e anotando tudo. Ninguém desconfiou, ou pelo menos ninguém disse nada.',
  ],
  negociacaoComOrganizacao: [
    '{A} sentou à mesa com a gente {R.do}. Cada palavra era medida, cada silêncio, uma ameaça.',
    'Negociar com {R.o} era como andar na beira de um penhasco. {A} sabia que um passo errado custaria caro.',
    '{A} ofereceu o que tinha, e {R.o} pediu mais. No fim, chegaram a um acordo que ninguém amava.',
  ],
  hierarquiaDaOrganizacao: [
    '{A} aprendeu depressa como funcionava {R.o}: quem mandava, quem obedecia e quem fingia obedecer. Era um jogo antigo, com regras que ninguém escrevia.',
    'Por fora, {R.o} parecia uma coisa só. Por dentro, {A} descobriu camadas e mais camadas de poder.',
    'Todo mundo {L.no} sabia o peso {R.do}. {A} ainda estava descobrindo até onde ia esse peso.',
  ],
});
