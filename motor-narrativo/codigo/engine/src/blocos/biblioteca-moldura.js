/** Motor de blocos — BL-B01: blocos de moldura (abertura, apresentação, transição e fecho), escritos para o motor. */
const FOCO = { A: { foco: true } };
const ALIADO = { papelFicha: ['aliado', 'mentor'] };
export const BLOCOS_MOLDURA = Object.freeze([
  {
    id: 'abertura-aventura', funcao: 'abertura', condicoes: [{ tom: ['aventura'] }],
    texto: 'O dia começou cedo {L.no}, como sempre começava, com o barulho das primeiras portas se abrindo e o cheiro de pão saindo dos fornos. Quem olhasse de longe não veria nada de errado. As crianças corriam entre as casas, os velhos discutiam o preço das coisas, e o vento trazia notícias de lugares que ninguém ali conhecia. Mas havia uma inquietação no ar, dessas que não se explicam. Fazia dias que se falava {X.do} em voz baixa, e cada um contava a história de um jeito diferente. Ninguém sabia ainda, mas aquela manhã seria a última de uma longa paz, e o caminho que começava ali ia levar alguém para muito longe de casa.',
  },
  {
    id: 'abertura-drama', funcao: 'abertura', condicoes: [{ tom: ['drama'] }],
    texto: 'Há lugares que guardam as pessoas e há lugares que as prendem. {L.o} era as duas coisas ao mesmo tempo. Ali tudo tinha nome e história: o banco onde alguém esperou por anos, a janela que nunca mais se abriu, a rua onde uma promessa foi feita e quebrada na mesma noite. Quem nascia ali aprendia cedo a carregar o passado dos outros junto com o seu. Naquele fim de tarde, a luz entrava torta pelas frestas e deixava tudo com cara de lembrança. Alguma coisa estava para mudar, e todos sentiam isso, até os que fingiam não sentir. A mudança tinha começado com {X.o}, e ninguém ainda tinha coragem de dizer isso em voz alta.',
  },
  {
    id: 'abertura-terror', funcao: 'abertura', condicoes: [{ tom: ['terror'] }],
    texto: 'A primeira coisa que se notava {L.no} era o silêncio. Não o silêncio bom das noites calmas, mas um silêncio atento, como se alguma coisa estivesse escutando. Os cachorros tinham parado de latir havia três noites. As pessoas trancavam as portas mais cedo e evitavam olhar pelas janelas depois que escurecia. Ninguém dizia o motivo, mas todos sabiam que tinha a ver com {X.o} e com o que tinha acontecido na última vez em que alguém mexeu naquilo. As velhas rezavam baixinho. Os mais novos riam alto demais, do jeito de quem ri para não pensar. E, a cada noite, a escuridão parecia chegar um pouco antes da hora.',
  },
  {
    id: 'abertura-romance', funcao: 'abertura', condicoes: [{ tom: ['romance'] }],
    texto: 'Havia uma graça própria nas manhãs {L.do}, uma luz macia que deixava tudo mais bonito do que de fato era. As flores nas janelas, as conversas pela metade, o cheiro de chuva que sempre parecia estar a caminho. Era um lugar onde as pessoas se conheciam demais e, ao mesmo tempo, quase nada. Todo mundo sabia a cor favorita do vizinho, mas ninguém sabia o que ele sentia de verdade. Talvez por isso tantas coisas importantes ficassem tanto tempo sem ser ditas. Naquela estação, porém, alguma coisa estava fora do lugar. Tinha a ver com {X.o} e com duas pessoas que ainda não sabiam o quanto iam mudar a vida uma da outra.',
  },
  {
    id: 'apresentacao-protagonista-quieto', funcao: 'apresentacao', papeis: FOCO,
    texto: '{A} tinha o hábito de acordar antes de todo mundo e ficar alguns minutos parad{A:o|a}, ouvindo o mundo começar. Não era de muitas palavras, mas quem prestava atenção percebia que {A.ele} via tudo: o cansaço no rosto dos outros, o que ficava por dizer, a mentira pequena escondida numa frase gentil. Tinha medo, como qualquer um, mas tinha também uma teimosia antiga, que já {A.o} tinha tirado de muita encrenca e jogado em outras tantas. Quando alguma coisa precisava ser feita, {A.ele} demorava a decidir. Depois que decidia, não havia quem {A.o} fizesse voltar atrás. Era assim desde pequen{A:o|a}, e ninguém esperava que fosse mudar.',
  },
  {
    id: 'apresentacao-protagonista-inquieto', funcao: 'apresentacao', papeis: FOCO,
    texto: 'Quem conhecia {A} costumava dizer que {A.ele} tinha nascido no lugar errado. Pensava rápido demais para a calma {L.do} e sonhava longe demais para quem nunca tinha saído dali. Ria fácil, brigava mais fácil ainda e tinha um jeito de entrar nas conversas como quem abre uma janela num quarto abafado. Por trás de tudo isso, havia uma ferida que {A.ele} não mostrava a ninguém e uma vontade enorme de provar que valia alguma coisa. Os mais velhos olhavam para {A} com um misto de carinho e preocupação. Sabiam que gente assim ou faz coisas grandes ou se perde no caminho, e quase nunca fica no meio.',
  },
  {
    id: 'apresentacao-antagonista', funcao: 'apresentacao', papeis: { A: { papelFicha: ['antagonista'] } },
    texto: 'Já {A} era outra história. Poucos sabiam de onde {A.ele} tinha vindo, e os que sabiam preferiam não falar. Tinha a voz calma de quem nunca precisou gritar para ser obedecid{A:o|a} e um olhar que pesava cada pessoa como se fosse uma peça num tabuleiro. Não fazia o mal por prazer, ou pelo menos não só por prazer. Tinha um objetivo, e para {A.ele} qualquer coisa que estivesse no caminho era apenas um obstáculo a remover. O que tornava {A} perigos{A:o|a} de verdade era a paciência. Sabia esperar como poucos. E tudo o que {A.ele} queria, havia muito tempo, passava {X.pelo}.',
  },
  {
    id: 'apresentacao-aliado', funcao: 'apresentacao', papeis: { A: { papelFicha: ['aliado'] } },
    texto: 'Havia também {A}, que estava sempre por perto quando as coisas apertavam. Não era o tipo de pessoa que pede atenção; preferia resolver os problemas em silêncio e só depois contar, se alguém perguntasse. Tinha uma lealdade que às vezes beirava a teimosia e um senso de humor que aparecia nas horas mais impróprias. Muita gente {A.o} subestimava, e {A.ele} deixava, porque achava útil. Os amigos sabiam que podiam contar {A.com} para qualquer coisa, menos para ficar parad{A:o|a} enquanto alguém que {A.ele} amava corria perigo. E isso, nos dias que estavam por vir, ia fazer toda a diferença.',
  },
  {
    id: 'apresentacao-mentor', funcao: 'apresentacao', papeis: { A: { papelFicha: ['mentor'] } },
    texto: 'E havia {A}, que tinha visto mais invernos do que gostava de admitir. Falava pouco e ouvia muito, e quando enfim dizia alguma coisa, todo mundo parava para escutar. Diziam que {A.ele} já tinha enfrentado coisas parecidas no passado e que tinha pago caro por isso, mas {A.ele} nunca confirmava nem negava. Tinha um jeito de fazer perguntas que obrigava os outros a encontrar as próprias respostas, o que às vezes irritava mais do que ajudava. Por trás da calma, porém, havia um cansaço antigo e um medo bem escondido: o de ver alguém repetir os seus erros sem que pudesse fazer nada para impedir.',
  },
  {
    id: 'transicao-estrada', funcao: 'transicao', papeis: FOCO, condicoes: [{ variosLugares: true }], efeitos: [{ mover: ['A', 'L2'] }],
    texto: 'O caminho até {L2.o} levou mais tempo do que {A} esperava. A paisagem mudava devagar e, com ela, mudava também alguma coisa por dentro. Cada passo afastava {A} do que tinha acontecido e, ao mesmo tempo, {A.o} aproximava do que ainda estava por vir. Houve horas de silêncio, horas de dúvida e uma ou duas em que quase desistiu. Mas a lembrança do que estava em jogo, {aposta}, era um peso que não deixava parar. Quando enfim avistou {L2.o}, o sol já ia baixo, e a luz dava ao lugar uma cara estranha, ao mesmo tempo convidativa e ameaçadora, como uma porta deixada entreaberta.',
  },
  {
    id: 'transicao-partida', funcao: 'transicao', papeis: FOCO, condicoes: [{ variosLugares: true }], efeitos: [{ mover: ['A', 'L2'] }],
    texto: '{A} deixou {L.o} antes do amanhecer, sem se despedir de ninguém. Não era falta de afeto; era medo de que, se olhasse para trás, não tivesse coragem de ir. A estrada até {L2.o} era conhecida só de histórias, e as histórias não falavam bem dela. Pelo caminho, {A} repassou tudo o que tinha dado errado e tudo o que ainda podia dar. Sentiu {emocao} ir e vir, como uma maré. Lembrou por que estava ali, {motivo}, e isso bastou para seguir em frente. Ao meio-dia, já não reconhecia mais nada à sua volta. Era como entrar em outro mundo, com regras que ainda teria de aprender.',
  },
  {
    id: 'transicao-dias', funcao: 'transicao', papeis: FOCO, efeitos: [{ curar: 'A' }],
    texto: 'Os dias seguintes passaram devagar {L.no}. {A} tentava manter a rotina, mas tudo parecia diferente: as mesmas ruas, as mesmas vozes e, ainda assim, a sensação de que o chão tinha se deslocado um pouco. Dormia mal e acordava com a cabeça cheia de planos que se desfaziam antes do café. Às vezes, no meio de uma conversa qualquer, lembrava de repente o que estava em jogo, {aposta}, e perdia o fio do que estava dizendo. Os outros notavam e não perguntavam. Havia entre todos uma espécie de acordo silencioso: enquanto ninguém falasse em voz alta, era possível fingir que a próxima tentativa ainda estava longe.',
  },
  {
    id: 'transicao-companhia', funcao: 'transicao', papeis: { A: { foco: true }, B: ALIADO }, condicoes: [{ variosLugares: true }, { rel: ['A', 'B', '>=', 1] }], efeitos: [{ mover: ['A', 'L2'] }, { rel: ['A', 'B', 1] }, { rel: ['B', 'A', 1] }],
    texto: '{A} e {B} seguiram {A&B:juntos|juntas} até {L2.o}, {A&B:cada um|cada uma} com os próprios pensamentos. Por um bom trecho, {A&B:nenhum dos dois|nenhuma das duas} disse nada. Depois, quase sem perceber, começaram a conversar sobre coisas pequenas: comida, lembranças, gente que tinham conhecido. Era um jeito de não falar do que importava, e {A&B:os dois|as duas} sabiam disso. Em certo momento, {B} parou no meio da estrada e perguntou se {A} tinha certeza do que estava fazendo. {A} demorou a responder. Por fim, disse que não, que não tinha certeza de nada, mas que ia mesmo assim. {B} sorriu, balançou a cabeça e voltou a andar ao lado {A.dele}.',
  },
  {
    id: 'fecho-versoes', funcao: 'fecho', papeis: FOCO,
    texto: 'Muito tempo depois, quando contavam aquela história {L.no}, cada um contava de um jeito. Uns exageravam os perigos, outros diminuíam os erros, e quase ninguém lembrava os detalhes que de fato importaram: um olhar, uma escolha feita no último segundo, uma palavra que quase não foi dita. {A} ouvia essas versões em silêncio e não corrigia ninguém. Tinha aprendido que as histórias são assim, que mudam de dono e de forma conforme passam de boca em boca. O que tinha acontecido de verdade ficava guardado {A.com}, num lugar onde nenhuma versão podia alcançar. E isso, de algum modo, bastava.',
  },
  {
    id: 'fecho-noite', funcao: 'fecho', papeis: FOCO,
    texto: 'A noite caiu devagar sobre {L.o}, como se o mundo inteiro estivesse cansado. {A} ficou do lado de fora por muito tempo, olhando o céu sem pensar em nada em particular. Pela primeira vez em muitos dias, não havia nada urgente para resolver, nenhum plano, nenhuma ameaça esperando na próxima curva. Era estranho. O corpo ainda estava preparado para correr, e a cabeça ainda procurava perigos que já não existiam. Aos poucos, porém, o silêncio deixou de assustar. {A} respirou fundo, sentiu o ar frio encher o peito e entendeu que aquilo, aquela calma frágil e sem garantia, era o que tinha restado. E que era muito.',
  },
  {
    id: 'fecho-manha', funcao: 'fecho', papeis: { A: { foco: true }, B: ALIADO }, condicoes: [{ rel: ['A', 'B', '>=', 1] }],
    texto: 'Na manhã seguinte, {A} acordou com o barulho de alguém mexendo nas coisas lá fora. Era {B}, que tinha levantado cedo para preparar alguma coisa quente, como se fosse um dia qualquer. Por um instante, {A} ficou só olhando, sem coragem de interromper. Tanta coisa tinha acontecido, e ainda assim ali estava {B}, fazendo café, resmungando com o fogo, sendo exatamente quem sempre foi. {A} percebeu que era isso o que tinha defendido o tempo todo, mais do que qualquer objeto ou vitória: essas pequenas permanências. Saiu, sentou ao lado {B.dele} sem dizer nada, e {A&B:os dois|as duas} ficaram ali, vendo o dia começar.',
  },
  {
    id: 'transicao-preparo', funcao: 'transicao', papeis: FOCO,
    texto: 'Antes de tentar de novo, {A} precisava se preparar. Passou dias inteiros {L.no}, reunindo o pouco que tinha, consertando o que estava quebrado, conversando com quem talvez soubesse de alguma coisa útil. A maioria não sabia de nada. Uns poucos sabiam demais e preferiam não dizer. Mesmo assim, aos poucos, as peças foram se juntando. {A} começou a entender melhor o que enfrentava e, junto com o entendimento, veio uma calma nova, diferente do medo de antes. Não era confiança, ainda não. Era só a sensação de estar, enfim, olhando para o problema de frente, sem fechar os olhos.',
  },
]);
