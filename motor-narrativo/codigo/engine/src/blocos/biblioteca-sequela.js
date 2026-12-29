/** Motor de blocos — BL-B04: blocos de sequela (reação, dilema e decisão), escritos para o motor. */
const FOCO = { A: { foco: true } };
const ALIADO = { papelFicha: ['aliado', 'mentor'] };
const ANT = { papelFicha: ['antagonista'] };
const RECONCILIA = { funcao: 'reconciliacao', quando: [{ tensao: ['>=', 2] }], peso: 0.6 };
export const BLOCOS_SEQUELA = Object.freeze([
  {
    id: 'reacao-depois', funcao: 'reacao', papeis: FOCO, condicoes: [{ desfecho: ['sim', 'simMas'] }],
    texto: 'Mais tarde, longe do perigo, {A} deixou o corpo cair num canto e ficou um bom tempo olhando para o nada. As mãos ainda tremiam um pouco. Era {emocao} o que sentia, misturado a um cansaço que chegava aos ossos. Repassou cada momento do que tinha acontecido, como se precisasse confirmar que tinha sido real. Lembrou do medo, das hesitações, das decisões tomadas em frações de segundo. Algumas tinham sido boas por pura sorte. Outras, {A} preferia esquecer. Aos poucos, a respiração voltou ao normal. E, com ela, voltou também a consciência de que nada estava resolvido ainda.',
  },
  {
    id: 'reacao-chao', funcao: 'reacao', papeis: FOCO, condicoes: [{ desfecho: ['nao', 'naoEPior'] }],
    texto: 'A primeira coisa que veio foi {emocao}. Depois, a vontade de desistir. {A} se sentou no chão, encostad{A:o|a} na parede fria, e deixou que tudo viesse de uma vez: as falhas, os erros, as vozes que diziam desde o começo que aquilo era loucura. Talvez tivessem razão. Talvez {A} nunca tivesse sido a pessoa certa para aquilo. Ficou assim por muito tempo, até que a raiva de si mesm{A:o|a} começou a virar outra coisa, mais fria e mais útil. Ainda doía. Ia doer por um bom tempo. Mas a dor, pelo menos, era a prova de que ainda havia alguma coisa por que lutar.',
  },
  {
    id: 'reacao-companhia', funcao: 'reacao', papeis: { A: { foco: true }, B: ALIADO }, condicoes: [{ rel: ['A', 'B', '>=', 1] }], efeitos: [{ rel: ['A', 'B', 1] }],
    texto: '{B} encontrou {A} pouco depois, sentad{A:o|a} sozinh{A:o|a}, com o olhar perdido. Não perguntou nada. Sentou ao lado {A.dele} e esperou. Por um bom tempo, {A&B:os dois|as duas} ficaram em silêncio, ouvindo os barulhos distantes {L.do}. Foi {A} quem falou primeiro, com a voz rouca: contou o que tinha acontecido, o que tinha sentido, o que tinha medo de sentir dali em diante. {B} ouviu tudo sem interromper. Quando {A} terminou, {B} apenas disse que era normal sentir {emocao}, que qualquer um sentiria, e que isso não fazia {A.dele} uma pessoa mais fraca. {A} não respondeu. Mas alguma coisa por dentro se acalmou um pouco.',
  },
  {
    id: 'reacao-ferida', funcao: 'reacao', papeis: FOCO, condicoes: [{ ferido: 'A' }],
    texto: 'O ferimento latejava a cada batida do coração, lembrando {A} do preço do que tinha tentado. Limpou o machucado como pôde, com a água que restava e um pedaço de pano rasgado da própria roupa, mordendo os lábios para não gritar. Doía, mas a dor do corpo era quase um alívio perto da outra, a que não se limpava com água. {A} pensou em tudo o que tinha dado errado e sentiu {emocao} subir devagar, como febre. Deitou de lado, encolhid{A:o|a}, e tentou dormir. Não conseguiu. Ficou acordad{A:o|a} até o céu clarear, ouvindo o próprio coração bater.',
  },
  {
    id: 'dilema-preco', funcao: 'dilema', papeis: FOCO,
    texto: 'O problema era que não havia escolha boa. {A} podia insistir no caminho que já conhecia, com todos os riscos que ele trazia, ou tentar algo novo, sem saber onde ia dar. Podia pedir ajuda e arriscar envolver quem não merecia pagar pelos seus erros, ou seguir sozinh{A:o|a} e carregar tudo nas costas. Cada alternativa tinha um preço, e cada preço parecia alto demais. {A} passou a noite pesando os dois lados, como se fosse possível encontrar a resposta certa à força de pensar. Não era. Em algum momento, entendeu que qualquer decisão ia doer. A questão era só qual dor podia suportar.',
  },
  {
    id: 'dilema-vozes', funcao: 'dilema', papeis: FOCO,
    texto: '{A} sabia o que queria fazer. O difícil era saber se devia. Uma parte {A.dele} gritava para seguir em frente sem medir as consequências, porque cada dia de espera deixava ainda mais em risco {aposta}. Outra parte, mais quieta e mais antiga, pedia cautela e lembrava das vezes em que a pressa tinha custado caro. As duas vozes discutiam sem parar, e nenhuma convencia a outra. {A} pensou nas pessoas que dependiam {A.dele}, nas que já tinham se machucado, nas que ainda podiam se machucar. Pensou em si mesm{A:o|a}, com uma honestidade que doía. E, aos poucos, a pergunta mudou: não era mais o que fazer, mas quem queria ser depois.',
  },
  {
    id: 'dilema-inimigo', funcao: 'dilema', papeis: { A: { foco: true }, B: ANT },
    texto: 'Havia uma possibilidade que {A} não queria considerar, mas que voltava sempre: falar com {B}. Não para se render, mas para entender. Talvez houvesse um acordo possível, um ponto em que os interesses {A&B:dos dois|das duas} se cruzassem sem que ninguém precisasse ser destruído. Ou talvez fosse só ingenuidade, a mesma que já tinha custado tão caro. {A} pesou tudo: o risco de ser enganad{A:o|a}, o custo de continuar lutando, as pessoas que podiam sair feridas de um jeito ou de outro. Era humilhante pensar em negociar com quem tinha causado tanto mal. Mas orgulho não salvava ninguém, e {A} sabia disso melhor do que gostaria.',
  },
  {
    id: 'decisao-insistir', funcao: 'decisao', papeis: FOCO, condicoes: [{ decisao: ['insistir'] }], efeitos: [{ emocao: ['A', 'determinacao'] }], ramificacoes: [RECONCILIA],
    texto: 'No fim, {A} decidiu tentar de novo. Não por teimosia, ou não só por teimosia, mas porque cada erro tinha ensinado alguma coisa, e seria um desperdício abandonar tudo justo agora. Pegou um pedaço de carvão e começou a rabiscar no chão o que sabia: os caminhos, os horários, os pontos fracos que tinha visto. Riscou, corrigiu, riscou de novo. Quando terminou, o desenho não era bonito, mas fazia sentido. Desta vez seria diferente. Desta vez, {A} sabia onde estavam as armadilhas. Ou pelo menos achava que sabia, o que, naquelas circunstâncias, era o mais perto de certeza que ia conseguir.',
  },
  {
    id: 'decisao-ajuda', funcao: 'decisao', papeis: { A: { foco: true }, B: ALIADO }, condicoes: [{ decisao: ['ajuda'] }, { rel: ['A', 'B', '>=', 1] }], efeitos: [{ rel: ['A', 'B', 1] }, { fato: 'juntos(A,B)' }],
    texto: '{A} decidiu que não ia mais fazer tudo sozinh{A:o|a}. Foi uma decisão difícil, porque admitir que precisava de ajuda era admitir que não dava conta, e isso doía num lugar antigo. Mesmo assim, foi procurar {B}, que estava no lugar de sempre. Antes que pudesse se arrepender, contou tudo: o plano, os erros, o medo. {B} ouviu em silêncio e, quando {A} terminou, fez uma única pergunta: quando começamos? {A} sentiu um nó se desfazer no peito. Não estava mais sozinh{A:o|a}. E, de repente, o que parecia impossível passou a parecer apenas muito difícil, o que já era uma diferença enorme.',
  },
  {
    id: 'decisao-negociar', funcao: 'decisao', papeis: { A: { foco: true }, B: ANT }, condicoes: [{ decisao: ['negociar'] }], efeitos: [{ fato: 'encontro(A,B)' }],
    ramificacoes: [{ funcao: 'acordo', quando: [{ semFato: 'acordo(A,B)' }], peso: 0.85 }],
    texto: 'Contra todos os conselhos e contra o próprio orgulho, {A} decidiu procurar {B} para conversar. Não sabia se ia ouvir uma proposta ou uma ameaça, nem se sairia de lá inteir{A:o|a}. Sabia apenas que lutar do mesmo jeito não estava levando a lugar nenhum, e que às vezes a coragem mais difícil é a de sentar diante do inimigo e ouvir o que ele tem a dizer. Mandou o recado por alguém de confiança. A resposta veio mais rápido do que esperava: {B} aceitava o encontro. {A} passou a noite em claro, ensaiando o que diria, e de manhã descobriu que tinha esquecido tudo.',
  },
  {
    id: 'decisao-recuar', funcao: 'decisao', papeis: FOCO, condicoes: [{ decisao: ['recuar'] }], efeitos: [{ curar: 'A' }, { tensao: -1 }], ramificacoes: [RECONCILIA],
    texto: '{A} decidiu recuar. Não era fuga, repetia para si mesm{A:o|a}, era estratégia: dar tempo ao tempo, curar as feridas, observar de longe até entender melhor o que estava enfrentando. Mesmo assim, a sensação era de derrota. Cada dia parad{A:o|a} parecia um dia entregue ao outro lado. {A} ocupou as horas com tarefas pequenas, conversas banais, cuidados que tinha deixado de lado. Aos poucos, descobriu que a pausa tinha um valor que não esperava. Começou a ver coisas que antes passavam despercebidas: padrões, falhas, pequenas rachaduras. Quando enfim se sentiu pront{A:o|a}, já não era a mesma pessoa que tinha recuado.',
  },
  {
    id: 'decisao-arriscar', funcao: 'decisao', papeis: FOCO, condicoes: [{ decisao: ['arriscar'] }], efeitos: [{ emocao: ['A', 'determinacao'] }, { tensao: 1 }],
    texto: 'Não havia mais tempo para cautela. {A} sabia disso com uma clareza assustadora. Cada tentativa cuidadosa tinha falhado ou custado caro, e o outro lado ficava mais forte a cada dia de hesitação. Restava uma única saída, e era a mais perigosa de todas: {decisao}. Se desse errado, não haveria segunda chance. {A} aceitou isso com uma calma que surpreendeu a si mesm{A:o|a}. Escreveu algumas palavras num pedaço de papel, dobrou e guardou no bolso, para o caso de não voltar. Depois arrumou o pouco que tinha, olhou uma última vez para {L.o} e saiu antes que a coragem acabasse.',
  },
  {
    id: 'reacao-silencio', funcao: 'reacao', papeis: FOCO,
    texto: 'Naquela noite, {A} não conseguiu comer. Ficou sentad{A:o|a} diante do prato, mexendo na comida sem levar nada à boca, ouvindo os barulhos de fora como se viessem de muito longe. Sentia {emocao}, mas não só isso: havia também uma espécie de vazio, como se uma parte {A.dele} ainda estivesse lá atrás, no lugar onde tudo tinha acontecido. Tentou pensar em outra coisa. Não deu. As imagens voltavam sozinhas, sempre as mesmas, cada vez mais nítidas. Por fim, desistiu de lutar contra elas e deixou que viessem. Era o único jeito de, um dia, conseguir deixá-las ir.',
  },
  {
    id: 'reacao-raiva', funcao: 'reacao', papeis: FOCO, condicoes: [{ desfecho: ['nao', 'naoEPior', 'simMas'] }],
    texto: '{A} chutou a primeira coisa que encontrou pela frente e se arrependeu na hora, mais pela dor no pé do que pelo gesto. Depois andou de um lado para o outro, falando sozinh{A:o|a}, repetindo o que devia ter feito e não fez. Sentia {emocao}, e o sentimento era grande demais para caber parado no peito. Precisava sair de algum jeito. Aos poucos, porém, o cansaço venceu. {A} se sentou, apoiou a cabeça nas mãos e ficou assim por muito tempo. Quando enfim levantou o rosto, a fúria tinha ido embora. No lugar dela, ficou uma pergunta simples e difícil: e agora, o que fazer?',
  },
  {
    id: 'dilema-tempo', funcao: 'dilema', papeis: FOCO,
    texto: 'O tempo corria contra {A}, e isso tornava tudo mais difícil. Agir rápido significava agir sem pensar direito, e as últimas vezes em que tinha feito isso não tinham terminado bem. Esperar, por outro lado, significava dar ao outro lado mais tempo para se preparar. {A} ficou acordad{A:o|a} até tarde, olhando para o teto, pesando cada possibilidade como quem pesa pedras numa balança torta. Nenhuma pesava menos que as outras. Todas tinham um custo, e alguns custos não seriam pagos só por {A.ele}. Era isso o que mais doía: saber que a escolha, qualquer que fosse, ia atingir outras pessoas também.',
  },
  {
    id: 'dilema-lealdade', funcao: 'dilema', papeis: { A: { foco: true }, B: ALIADO }, condicoes: [{ rel: ['A', 'B', '>=', 0] }],
    texto: 'O que mais pesava na decisão era {B}. Se {A} seguisse pelo caminho mais perigoso, {B} ia querer ir junto, e {A} sabia que não conseguiria impedir. Se escolhesse o caminho mais seguro, talvez ninguém se ferisse, mas o objetivo ficaria mais distante, e o tempo não esperava. {A} pensou nas vezes em que {B} tinha arriscado tudo por {A.ele}, sem pedir nada em troca. Pensou também em como seria perder {B} por causa de uma escolha sua. A ideia era insuportável. E, no entanto, decidir só para proteger {B} também parecia uma forma de traição.',
  },
  {
    id: 'decisao-insistir-plano', funcao: 'decisao', papeis: FOCO, condicoes: [{ decisao: ['insistir'] }], efeitos: [{ emocao: ['A', 'determinacao'] }],
    texto: '{A} acordou com a decisão já tomada, como se o sono tivesse resolvido o que a vigília não conseguiu. Ia tentar de novo. Não da mesma forma, nem com a mesma pressa, mas ia. Passou a manhã reunindo o que precisava e corrigindo, um a um, os erros da última vez. Onde tinha sido apressad{A:o|a}, seria paciente. Onde tinha confiado demais, ia desconfiar. Não era garantia de nada, e {A} sabia disso. Mas havia uma diferença enorme entre tentar de novo por teimosia e tentar de novo por ter aprendido alguma coisa. E, dessa vez, {A} tinha aprendido.',
  },
  {
    id: 'decisao-ajuda-carta', funcao: 'decisao', papeis: { A: { foco: true }, B: ALIADO }, condicoes: [{ decisao: ['ajuda'] }, { rel: ['A', 'B', '>=', 1] }], efeitos: [{ rel: ['A', 'B', 1] }, { fato: 'juntos(A,B)' }],
    texto: 'Escrever o pedido foi mais difícil do que {A} imaginava. Começou três vezes, rasgou duas. Na terceira, desistiu das frases bonitas e escreveu só a verdade: que não conseguia sozinh{A:o|a}, que precisava de {B}, que entenderia se a resposta fosse não. Mandou o recado antes que pudesse mudar de ideia. A resposta veio no mesmo dia, em pessoa. {B} apareceu na porta com uma bolsa nas costas e uma expressão que misturava preocupação e alívio. — Achei que você nunca ia pedir — disse. {A} não soube o que responder. Só abriu a porta e deixou {B} entrar.',
  },
  {
    id: 'decisao-negociar-sinal', funcao: 'decisao', papeis: { A: { foco: true }, B: ANT }, condicoes: [{ decisao: ['negociar'] }], efeitos: [{ fato: 'encontro(A,B)' }],
    ramificacoes: [{ funcao: 'acordo', quando: [{ semFato: 'acordo(A,B)' }], peso: 0.85 }],
    texto: 'A ideia veio aos poucos e, quando chegou inteira, assustou {A}: e se, em vez de continuar lutando, tentasse conversar com {B}? Era arriscado, talvez inútil, talvez uma armadilha. Mas tudo o que tinha feito até ali tinha custado caro e trazido pouco. {A} passou o dia pensando em como fazer, o que dizer, o que oferecer e o que jamais aceitaria. No fim da tarde, deixou um sinal combinado num lugar onde sabia que {B} ia ver. Depois esperou, com o coração apertado. Não sabia se estava sendo corajos{A:o|a} ou só desesperad{A:o|a}. Talvez fossem a mesma coisa.',
  },
  {
    id: 'decisao-recuar-descanso', funcao: 'decisao', papeis: FOCO, condicoes: [{ decisao: ['recuar'] }], efeitos: [{ curar: 'A' }, { tensao: -1 }],
    texto: 'O corpo decidiu antes da cabeça: {A} precisava parar. Dormiu quase um dia inteiro e acordou com fome, com dor, mas com a mente mais clara do que em muito tempo. Resolveu que ia esperar. Não para sempre, só o bastante para recuperar as forças e entender o que tinha dado errado. Usou os dias seguintes para observar, ouvir, juntar pedaços de informação que antes não tinha tido paciência de procurar. Descobriu coisas que mudavam o jeito de ver o problema. Quando enfim sentiu que estava pront{A:o|a}, já não tinha pressa. Tinha um plano, e isso valia mais do que pressa.',
  },
  {
    id: 'decisao-arriscar-tudo', funcao: 'decisao', papeis: FOCO, condicoes: [{ decisao: ['arriscar'] }], efeitos: [{ emocao: ['A', 'determinacao'] }, { tensao: 1 }],
    texto: '{A} decidiu que não ia mais medir os passos. Se fosse para perder, que fosse tentando tudo de uma vez, e não aos poucos, numa sequência de pequenas derrotas. Havia uma liberdade estranha naquela decisão, quase uma alegria. Passou a noite preparando o que precisava, sem dormir, com uma energia que não sentia havia dias. Pela manhã, olhou em volta como quem se despede, guardou cada detalhe na memória e respirou fundo. O plano era simples: {decisao}. Simples e perigoso. Mas, depois de tanto tempo tentando ser prudente, {A} queria pelo menos uma vez apostar alto.',
  },
]);
