/** Motor de blocos — BL-B05: blocos de virada e relação (revelação, acordo, traição, perda, reconciliação, crise e resolução), escritos para o motor. */
const FOCO = { A: { foco: true } };
const ALIADO = { papelFicha: ['aliado', 'mentor'] };
const ANT = { papelFicha: ['antagonista'] };
const ANTES_DO_CLIMAX = { fase: ['apresentacao', 'complicacao', 'ponto-medio', 'agravamento', 'crise'] };
export const BLOCOS_VIRADAS = Object.freeze([
  {
    id: 'revelacao-informante', funcao: 'revelacao', papeis: { A: { foco: true }, B: ANT }, condicoes: [{ fato: 'segredo(B)' }, { naoSabe: ['A', 'segredo(B)'] }],
    efeitos: [{ saber: ['A', 'segredo(B)'] }, { emocao: ['A', 'raiva'] }, { tensao: 1 }],
    texto: 'A verdade apareceu do jeito mais banal possível, numa frase dita sem querer por alguém que não devia saber de nada. {A} ouviu e, por um instante, achou que tinha entendido errado. Pediu que repetissem. Não tinha entendido errado. Descobriu ali que {segredo}. De repente, tudo fez sentido: as portas trancadas na hora certa, os passos antecipados, a sensação constante de estar sendo observad{A:o|a}. {A} sentiu o estômago revirar. Não era só raiva; era também uma espécie de alívio amargo, o de enfim saber contra o que estava lutando. Agora, pelo menos, podia lutar de olhos abertos.',
  },
  {
    id: 'revelacao-confissao', funcao: 'revelacao', papeis: { A: { foco: true }, B: ALIADO }, condicoes: [{ semFato: 'confessou(B)' }, { rel: ['A', 'B', '>=', 1] }],
    efeitos: [{ fato: 'confessou(B)' }, { saber: ['A', 'passado(B)'] }, { rel: ['A', 'B', 1] }],
    texto: '{B} esperou que estivessem sozinhos para contar. Falou devagar, escolhendo as palavras, sem olhar para {A}. Contou que já tinha estado naquela mesma situação, muitos anos antes, e que tinha falhado. Contou quem tinha pago o preço daquela falha e como, desde então, carregava aquilo todos os dias. {A} ouviu sem conseguir dizer nada. Tudo o que achava saber sobre {B} se rearranjou em poucos minutos, como as peças de um quebra-cabeça que de repente mostram outra figura. Quando {B} terminou, havia lágrimas nos olhos {B.dele}. — Não quero que você repita o meu erro — disse. — Só isso.',
  },
  {
    id: 'acordo-neutro', funcao: 'acordo', papeis: { A: { foco: true }, B: ANT }, condicoes: [{ semFato: 'acordo(A,B)' }],
    efeitos: [{ fato: 'acordo(A,B)' }, { rel: ['A', 'B', 1] }, { rel: ['B', 'A', 1] }, { tensao: -1 }],
    texto: 'O encontro aconteceu num lugar neutro, longe de olhares curiosos. {A} e {B} se sentaram frente a frente, {A&B:cada um desconfiando de cada gesto do outro|cada uma desconfiando de cada gesto da outra}. A conversa começou dura, cheia de acusações e silêncios. Mas, aos poucos, alguma coisa foi cedendo. Descobriram que queriam coisas diferentes, mas não opostas, e que havia um espaço estreito onde {A&B:os dois|as duas} podiam ganhar alguma coisa sem que {A&B:o outro|a outra} perdesse tudo. Não era amizade. Estava longe disso. Era um acordo frágil, sustentado mais pela necessidade do que pela confiança. Apertaram as mãos sem sorrir. {A&B:Os dois|As duas} sabiam que qualquer deslize podia desfazer tudo.',
  },
  {
    id: 'acordo-trato', funcao: 'acordo', papeis: { A: { foco: true }, B: ANT }, vinculos: { B: 'anterior.B' }, condicoes: [{ semFato: 'acordo(A,B)' }, { fato: 'encontro(A,B)' }],
    efeitos: [{ fato: 'acordo(A,B)' }, { rel: ['A', 'B', 1] }, { rel: ['B', 'A', 1] }, { tensao: -1 }],
    texto: '{B} ouviu a proposta com um interesse que não se preocupou em esconder. Fez perguntas, contrapropostas, exigências que {A} achou absurdas e depois, pensando melhor, apenas difíceis. Negociaram por horas. Houve momentos em que tudo pareceu prestes a desabar e outros em que quase riram {A&B:juntos|juntas} de alguma ironia. No fim, chegaram a um entendimento: {A&B:cada um|cada uma} cederia uma parte, e {A&B:nenhum dos dois|nenhuma das duas} atacaria {A&B:o outro|a outra} enquanto o trato valesse. {A} saiu de lá exaust{A:o|a} e sem saber se tinha feito a coisa certa. Mas, pela primeira vez em muito tempo, o caminho à frente parecia um pouco menos escuro.',
  },
  {
    id: 'traicao-noite', funcao: 'traicao', papeis: { A: { foco: true }, B: { papelFicha: ['aliado'] } }, vinculos: { B: 'anterior.B' }, condicoes: [ANTES_DO_CLIMAX, { fato: 'suspeita(A,B)' }, { semFato: 'traiu(B,A)' }, { tem: ['A', 'X'] }],
    efeitos: [{ rel: ['A', 'B', -3] }, { fato: 'traiu(B,A)' }, { tirarFato: 'suspeita(A,B)' }, { dar: ['X', 'B'] }, { emocao: ['A', 'tristeza'] }, { tensao: 2 }],
    texto: 'A suspeita virou certeza numa noite sem lua. {A} viu {B} conversando em voz baixa com alguém que não devia estar ali e entendeu tudo antes mesmo de ouvir as palavras. Cada favor, cada conselho, cada sorriso dos últimos dias ganhou outra cor. {B} percebeu que tinha sido vist{B:o|a} e, por um instante, {A&B:os dois|as duas} apenas se olharam. Não houve gritos. {B} não tentou se explicar, e {A} não perguntou. Havia uma tristeza enorme naquele silêncio, maior até que a raiva. Quando {B} enfim virou as costas e foi embora, levou consigo {X.o} e uma parte de {A} que nunca mais voltaria.',
  },
  {
    id: 'traicao-armadilha', funcao: 'traicao', papeis: { A: { foco: true }, B: { papelFicha: ['aliado'] } }, condicoes: [ANTES_DO_CLIMAX, { fato: 'suspeita(A,B)' }, { semFato: 'traiu(B,A)' }],
    efeitos: [{ rel: ['A', 'B', -3] }, { fato: 'traiu(B,A)' }, { tirarFato: 'suspeita(A,B)' }, { emocao: ['A', 'tristeza'] }, { tensao: 2 }],
    texto: '{A} descobriu da pior maneira: entrando na armadilha que {B} tinha ajudado a preparar. Não houve dúvida possível. Os detalhes que só {A&B:os dois|as duas} conheciam, o caminho que só {A&B:os dois|as duas} tinham combinado, tudo estava lá, usado contra {A}. Escapou por pouco, mais por sorte do que por mérito, e passou a noite tentando entender por quê. Dinheiro? Medo? Alguma promessa feita por quem estava do outro lado? Nenhuma resposta servia. O que mais doía não era o perigo que tinha corrido. Era lembrar de todas as vezes em que tinha confiado sem pensar duas vezes, e saber que nunca mais conseguiria fazer isso.',
  },
  {
    id: 'perda-escudo', funcao: 'perda', papeis: { A: { foco: true }, B: ALIADO }, condicoes: [ANTES_DO_CLIMAX, { rel: ['A', 'B', '>=', 1] }],
    efeitos: [{ matar: 'B' }, { fato: 'perdeu(A,B)' }, { emocao: ['A', 'tristeza'] }, { tensao: 2 }],
    texto: 'Aconteceu rápido demais para que alguém pudesse impedir. {B} se pôs entre {A} e o perigo, sem hesitar, do jeito que sempre tinha feito. Só que, dessa vez, não houve como sair ile{B:so|sa}. {A} chegou a tempo de segurar {B} nos braços e de ouvir as últimas palavras, ditas num fôlego curto que quase não se ouvia. Depois, mais nada. O mundo continuou fazendo barulho em volta, mas para {A} tudo tinha parado. Ficou ali muito tempo, sem conseguir soltar, sem conseguir chorar, sem conseguir entender como uma pessoa inteira podia simplesmente deixar de estar ali.',
  },
  {
    id: 'perda-sacrificio', funcao: 'perda', papeis: { A: { foco: true }, B: ALIADO }, condicoes: [{ fase: ['climax'] }, { destino: ['sacrificio'] }],
    efeitos: [{ matar: 'B' }, { fato: 'sacrificio(B)' }, { emocao: ['A', 'tristeza'] }],
    texto: 'Só depois {A} entendeu o preço da vitória. {B} tinha ficado para trás, segurando a passagem para que {A} pudesse chegar até o fim, e não tinha conseguido sair. Quando {A} voltou, já não havia nada a fazer. {B} estava deitad{B:o|a} no chão, com uma expressão estranhamente tranquila, como quem tinha feito exatamente o que queria fazer. {A} se ajoelhou ao lado {B.dele} e segurou a mão já fria. Tudo o que tinha conquistado pesava agora de outro jeito. Valia a pena, dizia a cabeça. Valia, mas custava. E {A} ia carregar esse custo pelo resto da vida, com amor e com dor, sem nunca saber separar os dois.',
  },
  {
    id: 'perda-preco', funcao: 'perda', papeis: FOCO, peso: 0.25, condicoes: [{ fase: ['climax'] }, { destino: ['sacrificio'] }],
    efeitos: [{ ferir: 'A' }, { fato: 'sacrificio(A)' }],
    texto: 'A vitória cobrou o seu preço logo em seguida. {A} sentiu primeiro um frio estranho, depois uma fraqueza que subia das pernas para o peito. O que tinha feito para chegar até ali tinha custado mais do que imaginava, e parte desse custo não tinha volta. Nunca mais seria a mesma pessoa. Alguma coisa {A.dele}, talvez a força, talvez a inocência, talvez os anos que ainda teria pela frente, tinha ficado para trás naquele último esforço. {A} soube disso com uma certeza tranquila. E, curiosamente, não se arrependeu. Tinha escolhido aquele preço. E, se fosse preciso, escolheria de novo, sem pensar duas vezes.',
  },
  {
    id: 'reconciliacao-chuva', funcao: 'reconciliacao', papeis: { A: { foco: true }, B: { papelFicha: ['aliado'] } }, condicoes: [{ fato: 'traiu(B,A)' }, { semFato: 'perdoou(A,B)' }, { tensao: ['>=', 3] }],
    efeitos: [{ rel: ['A', 'B', 4] }, { fato: 'perdoou(A,B)' }, { emocao: ['A', 'esperanca'] }],
    texto: '{B} voltou numa noite de chuva, encharcad{B:o|a} e de cabeça baixa. Não pediu para entrar. Ficou parad{B:o|a} na porta, esperando que {A} decidisse. Por muito tempo, {A} não disse nada. Havia tanto a acusar que não sabia por onde começar. Foi {B} quem quebrou o silêncio, contando tudo: as ameaças que tinha recebido, a escolha impossível, a vergonha que carregava desde então. Não pediu perdão. Disse apenas que entenderia se {A} nunca mais quisesse vê-l{B:o|a}. {A} olhou para {B} por um longo tempo. Depois, sem uma palavra, abriu espaço na porta.',
  },
  {
    id: 'reconciliacao-falta', funcao: 'reconciliacao', papeis: { A: { foco: true }, B: ALIADO }, condicoes: [{ rel: ['A', 'B', '<=', 0] }, { semFato: 'perdoou(A,B)' }, { semFato: 'traiu(B,A)' }],
    efeitos: [{ rel: ['A', 'B', 2] }, { fato: 'perdoou(A,B)' }, { tirarFato: 'suspeita(A,B)' }],
    texto: 'Foi {A} quem procurou {B}, depois de muitos dias de silêncio entre {A&B:os dois|as duas}. Tinha ensaiado um discurso inteiro, cheio de razões e justificativas, mas quando ficou frente a frente com {B}, tudo o que conseguiu dizer foi que sentia falta. {B} desviou o olhar, e por um momento pareceu que ia mandar {A} embora. Depois suspirou. Admitiu que também tinha errado, que tinha dito coisas que não devia, que o orgulho tinha falado mais alto. Não resolveram tudo naquela conversa. Algumas feridas ainda iam demorar a fechar. Mas, quando se despediram, já não eram mais {A&B:dois estranhos|duas estranhas}.',
  },
  {
    id: 'crise-fundo', funcao: 'crise', papeis: FOCO, efeitos: [{ emocao: ['A', 'determinacao'] }, { tensao: 1 }],
    texto: 'Foi naquela noite que {A} chegou ao fundo. Tudo o que podia dar errado tinha dado, e o que ainda restava parecia pequeno demais diante do que vinha pela frente. Sentad{A:o|a} sozinh{A:o|a} no escuro, {A} pensou seriamente em desistir. Imaginou como seria simplesmente ir embora, esquecer tudo, começar de novo em algum lugar onde ninguém soubesse o seu nome. A ideia era tentadora, quase doce. Mas, por baixo dela, havia uma pergunta que não ia embora: quem ia fazer aquilo, se não fosse {A.ele}? A resposta era ninguém. E foi essa resposta, amarga e inevitável, que {A.o} fez levantar quando o dia nasceu.',
  },
  {
    id: 'crise-crenca', funcao: 'crise', papeis: FOCO, efeitos: [{ emocao: ['A', 'determinacao'] }, { tensao: 1 }],
    texto: 'Havia uma crença que {A} carregava desde sempre, tão antiga que nem parecia crença, e sim um fato: a de que precisava dar conta de tudo sozinh{A:o|a}, que pedir ajuda era fraqueza, que só valia alguma coisa quem nunca caía. Naquela hora, cercad{A:o|a} pelos próprios erros, a crença começou a rachar. {A} olhou para trás e viu, com uma clareza dolorosa, todas as vezes em que esse orgulho tinha custado caro, a si e a quem estava por perto. Doeu admitir. Doeu muito. Mas, do outro lado da dor, havia uma leveza nova. Pela primeira vez, {A} não precisava ser perfeit{A:o|a}. Só precisava continuar.',
  },
  {
    id: 'crise-recado', funcao: 'crise', papeis: { A: { foco: true }, B: ANT }, condicoes: [{ semFato: 'acordo(A,B)' }], efeitos: [{ emocao: ['A', 'determinacao'] }, { tensao: 1 }, { rel: ['A', 'B', -1] }],
    texto: '{B} mandou um recado, curto e sem assinatura, mas {A} soube na hora de quem era. Dizia que ainda havia tempo de desistir, que ninguém precisava sair mais ferido, que bastava entregar o que restava e ir embora. Por um momento, {A} quase acreditou. Estava cansad{A:o|a}, machucad{A:o|a}, sem forças. Seria tão fácil. Leu o recado de novo, e de novo, até que as palavras perderam o sentido. Então entendeu: era exatamente isso que {B} queria, que desistisse por cansaço, sem nem precisar ser derrotad{A:o|a}. {A} rasgou o papel em pedaços pequenos e jogou no fogo. A resposta seria dada pessoalmente.',
  },
  {
    id: 'resolucao-sucesso', funcao: 'resolucao', papeis: FOCO, condicoes: [{ destino: ['sucesso'] }, { tem: ['A', 'X'] }],
    texto: 'Nos dias que se seguiram, a notícia correu {L.o} inteir{L:o|a}, e cada um a contava de um jeito. {A} preferia não ouvir. Tinha voltado com {X.o}, tinha cumprido o que prometera, e isso bastava. As pessoas {A.o} olhavam de outro modo agora, com respeito, às vezes com um pouco de medo, e {A} não sabia muito bem o que fazer com isso. A vida, aos poucos, voltou ao normal. Mas o normal já não era o mesmo de antes. Havia nele uma camada nova, feita de tudo o que tinha sido vivido, e {A} carregava essa camada com cuidado, como se carrega uma coisa frágil e muito valiosa.',
  },
  {
    id: 'resolucao-partida-inimigo', funcao: 'resolucao', papeis: { A: { foco: true }, B: ANT }, condicoes: [{ destino: ['sucesso'] }],
    texto: '{B} foi embora {L.do} na mesma semana, derrotad{B:o|a}, sem olhar para trás. Ninguém sabia para onde ia, e ninguém fez questão de perguntar. {A} assistiu de longe à partida, com sentimentos misturados que não sabia nomear. Tinha vencido. Deveria sentir alegria, orgulho, alívio. Sentia um pouco de tudo isso, mas sentia também uma espécie de pena, a pena de ver alguém tão inteiro reduzido àquilo. Guardou {X.o} num lugar seguro e prometeu a si mesm{A:o|a} que nunca mais deixaria que caísse em mãos erradas. Depois foi para casa, dormiu doze horas seguidas e acordou com fome, como qualquer pessoa viva.',
  },
  {
    id: 'resolucao-fracasso', funcao: 'resolucao', papeis: FOCO, condicoes: [{ destino: ['fracasso'] }],
    texto: 'Não houve vitória. {A} voltou para casa de mãos vazias, com o corpo cheio de marcas e a cabeça cheia de perguntas sem resposta. {X.o} estava perdid{X:o|a}, talvez para sempre, e com isso tinha ido embora uma parte do mundo que {A} conhecia. Os primeiros dias foram os piores. Depois, devagar, a vida começou a pedir de volta o seu espaço: as pessoas precisavam comer, as casas precisavam de conserto, o tempo continuava passando. {A} aprendeu a conviver com a derrota como se aprende a conviver com uma cicatriz. Não esquecia. Mas descobriu que ainda era possível fazer algo de bom, mesmo depois de perder o que mais importava.',
  },
  {
    id: 'resolucao-paz-estranha', funcao: 'resolucao', papeis: { A: { foco: true }, B: ANT }, condicoes: [{ destino: ['acordo'] }],
    texto: 'O acordo com {B} durou mais do que qualquer um esperava. Não foi fácil: houve desconfianças, pequenas quebras, ameaças de que tudo voltaria a ser como antes. Mas, contra todas as previsões, o trato se manteve. {A} e {B} nunca chegaram a ser {A&B:amigos|amigas}, e {A&B:nenhum dos dois|nenhuma das duas} fingia que eram. Ainda assim, aprenderam a se respeitar, do jeito cauteloso de quem conhece bem a força {A&B:do outro|da outra}. {X.o} ficou guardad{X:o|a} num lugar que {A&B:os dois|as duas} conheciam e que {A&B:nenhum dos dois|nenhuma das duas} tocava. Era uma paz estranha, construída sobre uma guerra que quase aconteceu. Mas era paz, e {A} tinha aprendido a dar valor a isso.',
  },
  {
    id: 'resolucao-meio-termo', funcao: 'resolucao', papeis: FOCO, condicoes: [{ destino: ['acordo'] }],
    texto: 'No fim, ninguém venceu de verdade, e talvez tenha sido por isso que tudo acabou bem. {A} entendeu que insistir na vitória completa só traria mais dor e escolheu outro caminho: cedeu onde podia ceder, exigiu aquilo de que não podia abrir mão e deixou o resto para o tempo resolver. Houve quem achasse que era fraqueza. {A} deixou que achassem. Sabia o quanto tinha custado chegar àquele meio-termo e sabia também quantas vidas aquilo tinha poupado. {X.o} voltou ao lugar de onde nunca devia ter saído, e {L.o}, aos poucos, reaprendeu a dormir em paz.',
  },
  {
    id: 'resolucao-enterro', funcao: 'resolucao', papeis: { A: { foco: true }, B: { morto: true } }, condicoes: [{ destino: ['sacrificio'] }, { fato: 'sacrificio(B)' }],
    texto: 'Enterraram {B} numa manhã clara, do jeito que {B.ele} teria gostado. Muita gente veio, mais do que {A} esperava, e cada um tinha uma história para contar sobre {B}: uma gentileza, uma teimosia, uma piada fora de hora. {A} ouviu todas em silêncio. Quando chegou a sua vez de falar, disse só algumas palavras, porque as outras não cabiam na garganta. Depois voltou para casa com {X.o}, que agora significava outra coisa. Não era mais só um objeto. Era o que {B} tinha deixado, a prova de que tinha valido a pena. {A} prometeu cuidar daquilo, e de tudo o que {B} amava, pelo resto da vida.',
  },
  {
    id: 'resolucao-marca', funcao: 'resolucao', papeis: FOCO, condicoes: [{ destino: ['sacrificio'] }, { fato: 'sacrificio(A)' }],
    texto: 'O preço ficou marcado em {A} para sempre. Nos meses seguintes, as pessoas notavam a diferença: o jeito mais lento de andar, os silêncios mais longos, um cansaço que não passava com o sono. Algumas perguntavam o que tinha acontecido. {A} sorria e mudava de assunto. Não havia como explicar que tinha trocado uma parte de si pela segurança de todos, e que faria tudo de novo. {X.o} estava a salvo. {L.o} estava a salvo. Quem amava estava a salvo. Diante disso, o que tinha perdido parecia, na maioria dos dias, um preço justo. Nos outros dias, {A} simplesmente seguia em frente.',
  },
]);
