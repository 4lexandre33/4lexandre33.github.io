/** Motor de blocos — BL-B02: blocos de cena (objetivo, tentativa, obstáculo, confronto e clímax), escritos para o motor. */
const FOCO = { A: { foco: true } };
const ALIADO = { papelFicha: ['aliado', 'mentor'] };
const ANT = { papelFicha: ['antagonista'] };
export const BLOCOS_CENA = Object.freeze([
  {
    id: 'objetivo-noite', funcao: 'objetivo', papeis: FOCO, efeitos: [{ emocao: ['A', 'determinacao'] }],
    texto: 'Naquela noite, {A} tomou uma decisão. Não foi uma decisão bonita, dessas que aparecem nas canções, cheias de música e certeza. Foi uma decisão cansada, feita no escuro, entre um pensamento ruim e outro. Precisava {objetivo}. Não havia mais ninguém em condições de fazer isso, e esperar só deixaria as coisas piores. Sabia que o caminho ia ser difícil e que talvez não voltasse inteir{A:o|a}. Sabia também o que estava em jogo: {aposta}. Repetiu isso para si mesm{A:o|a} algumas vezes, até que as palavras perdessem o peso e virassem apenas um fato. Então apagou a luz e tentou dormir, sem muito sucesso.',
  },
  {
    id: 'objetivo-descoberta', funcao: 'objetivo', papeis: { A: { foco: true }, B: ANT }, condicoes: [{ tem: ['B', 'X'] }], efeitos: [{ emocao: ['A', 'raiva'] }, { rel: ['A', 'B', -1] }],
    texto: 'Tudo ficou claro no instante em que {A} soube que {X.o} estava com {B}. Até ali, havia dúvidas, hipóteses, conversas que davam voltas e não chegavam a lugar nenhum. Agora não havia mais o que discutir. Era preciso {objetivo}, e era preciso fazer isso antes que {B} descobrisse como usar o que tinha nas mãos. {A} sentiu o medo chegar e, logo atrás dele, uma raiva fria que {A.o} deixou estranhamente calm{A:o|a}. Se era aquilo o que o destino tinha reservado, que fosse. Ninguém mais ia pagar pelos erros dos outros enquanto {A.ele} pudesse fazer alguma coisa.',
  },
  {
    id: 'objetivo-conversa', funcao: 'objetivo', papeis: { A: { foco: true }, B: ALIADO }, efeitos: [{ rel: ['A', 'B', 1] }],
    texto: 'Foi {B} quem disse primeiro, numa conversa que tinha começado falando de outra coisa. Disse que alguém precisava {objetivo} e que, gostando ou não, esse alguém era {A}. {A} riu, achando que fosse brincadeira. Depois viu a cara {B.dele} e parou de rir. Discutiram por horas. {A} listou todos os motivos para não ir, e {B} respondeu a cada um com uma paciência irritante. No fim, já de madrugada, {A} ficou em silêncio por um longo tempo. Pensou no que estava em jogo, {aposta}, e entendeu que não tinha escolha. Quando enfim respondeu, foi com uma palavra só: sim.',
  },
  {
    id: 'tentativa-cuidado', funcao: 'tentativa', papeis: FOCO,
    texto: '{A} começou pelo caminho mais simples, o que qualquer pessoa sensata escolheria. Estudou {L.o} com cuidado, contou os passos, observou quem entrava e quem saía, anotou as horas em que tudo ficava mais quieto. Depois esperou. Esperar era a parte mais difícil: o corpo queria agir, e a cabeça inventava mil razões para fazer tudo de uma vez. Quando a hora enfim chegou, {A} se moveu devagar, rente às sombras, prestando atenção a cada ruído. Por alguns instantes, pareceu que ia dar certo. O coração batia tão alto que {A.ele} tinha a impressão de que qualquer um ali podia ouvir.',
  },
  {
    id: 'tentativa-impulso', funcao: 'tentativa', papeis: FOCO,
    texto: 'Não houve plano elaborado dessa vez. {A} simplesmente foi. Atravessou {L.o} sem olhar para os lados, com a decisão firme de quem já pensou demais e não quer pensar mais nada. Algumas pessoas {A.o} olharam com espanto, outras fingiram não ver. Havia uma espécie de alegria estranha naquilo, uma leveza que vinha de ter parado de calcular. {A} sabia que era imprudente. Sabia que, se alguma coisa desse errado, não teria para onde correr. Mas também sabia que todos os caminhos cuidadosos tinham falhado ou levado tempo demais, e que tempo, agora, era justamente o que faltava.',
  },
  {
    id: 'tentativa-dupla', funcao: 'tentativa', papeis: { A: { foco: true }, B: ALIADO }, condicoes: [{ rel: ['A', 'B', '>=', 1] }],
    texto: '{A} e {B} dividiram o trabalho do jeito que tinham combinado. {B} ficaria com a parte que exigia paciência; {A}, com a que exigia coragem. Pareceu uma boa ideia na hora. Na prática, {A&B:cada um passou o tempo todo preocupado com o outro|cada uma passou o tempo todo preocupada com a outra}, olhando para trás, esperando um sinal que não vinha. Mesmo assim, avançaram. Atravessaram {L.o} por caminhos que ninguém usava, trocando poucas palavras, quase só gestos. Em certo momento, {B} tocou o braço {A.dele} e apontou para a frente, sem dizer nada. {A} entendeu na hora. Era ali. Respirou fundo, contou até três e seguiu.',
  },
  {
    id: 'tentativa-de-novo', funcao: 'tentativa', papeis: FOCO, condicoes: [{ decisao: ['insistir'] }],
    texto: 'Dessa vez, {A} fez diferente. Tinha passado a noite repassando cada erro das tentativas anteriores e resolvido seguir o que escolhera: {decisao}. Não era um plano perfeito, mas era o seu, e havia algum conforto nisso. Saiu cedo, com o corpo ainda dolorido e a cabeça estranhamente clara. {L.o} parecia menor à luz da manhã, menos ameaçador do que nas lembranças. Talvez fosse só cansaço. Talvez fosse a sensação de que, depois de tanto tropeçar, enfim tinha entendido alguma coisa. {A} avançou passo a passo, atent{A:o|a} a tudo, pront{A:o|a} para recuar ao primeiro sinal de perigo.',
  },
  {
    id: 'obstaculo-perigo', funcao: 'obstaculo', papeis: FOCO, efeitos: [{ tensao: 1 }],
    texto: 'Foi então que tudo mudou. Um ruído, um passo fora do lugar, uma porta que devia estar aberta e não estava. {A} parou e, no silêncio que veio depois, entendeu que não estava sozinh{A:o|a}. Havia ali {perigo}, e {A.ele} tinha caminhado direto para dentro. Por um instante, o corpo inteiro congelou. A cabeça corria em todas as direções ao mesmo tempo, procurando saídas, desculpas, qualquer coisa. Não havia tempo para pensar direito. Só para escolher entre seguir em frente e ver no que dava, ou voltar e perder tudo o que tinha conquistado até ali. {A} escolheu seguir.',
  },
  {
    id: 'obstaculo-caminho', funcao: 'obstaculo', papeis: FOCO, efeitos: [{ tensao: 1 }],
    texto: 'O problema apareceu onde menos se esperava. O caminho que {A} tinha estudado com tanto cuidado simplesmente não existia mais: alguém tinha mudado as coisas de lugar, ou talvez elas nunca tivessem sido como {A.ele} imaginava. Cada passo para a frente revelava uma nova dificuldade, e cada dificuldade custava tempo, força e um pouco da confiança que restava. {A} sentiu a frustração subir pela garganta. Teve vontade de gritar, de quebrar alguma coisa, de culpar alguém. Em vez disso, parou, respirou e olhou de novo. Havia uma passagem estreita e arriscada, que ninguém em sã consciência tentaria. Era o que sobrava.',
  },
  {
    id: 'obstaculo-vigiado', funcao: 'obstaculo', papeis: { A: { foco: true }, B: ANT }, condicoes: [{ semFato: 'segredo(B)' }],
    efeitos: [{ tensao: 1 }, { segredo: 'alguém muito próximo vinha contando a {B} cada passo que {A} dava' }, { fato: 'segredo(B)' }],
    ramificacoes: [{ funcao: 'confronto', quando: [{ fase: ['agravamento', 'crise'] }], peso: 0.2 }],
    texto: 'Antes que {A} pudesse avançar, veio o aviso: {B} já sabia. Ninguém soube dizer como, talvez por um descuido, talvez por traição, talvez apenas porque {B} sempre parecia saber de tudo. Os caminhos estavam vigiados, as portas, trancadas, e as pessoas que antes ajudavam agora desviavam o olhar. {A} sentiu o chão sumir por um momento. Todo o cuidado, todas as horas de preparação, e ainda assim {B} estava um passo à frente. Mas havia uma coisa que {A} tinha aprendido nos últimos dias: quem está sempre um passo à frente também pode tropeçar. Bastava descobrir onde.',
  },
  {
    id: 'confronto-espera', funcao: 'confronto', papeis: { A: { foco: true }, B: ANT }, efeitos: [{ tensao: 1 }],
    texto: '{B} estava esperando, como se soubesse a hora exata em que {A} ia chegar. Não fugiu, não chamou ninguém, não fez nenhum gesto de ameaça. Apenas olhou. — Você demorou — disse, com uma calma que doía mais do que qualquer grito. {A} não respondeu. Tinha ensaiado tantas frases para aquele momento, e agora nenhuma servia. {A&B:Os dois|As duas} ficaram frente a frente por um tempo que pareceu longo demais. Então {B} deu um passo à frente, e o ar mudou. Não havia mais conversa possível. O que tinha de acontecer entre {A&B:os dois|as duas} ia acontecer agora, ali mesmo, {L.no}, diante de quem quisesse ver.',
  },
  {
    id: 'confronto-devolve', funcao: 'confronto', papeis: { A: { foco: true }, B: ANT }, condicoes: [{ tem: ['B', 'X'] }], efeitos: [{ tensao: 1 }, { rel: ['A', 'B', -1] }],
    texto: '— Devolve {X.o} — disse {A}, e a própria voz soou estranha, mais firme do que se sentia. {B} riu baixo, como quem ouve uma criança pedir a lua. — Devolver? — repetiu. — Você nem sabe o que está pedindo. A conversa durou pouco. {B} falou de coisas que {A} não entendia, de acordos antigos, de dívidas que vinham de muito antes do nascimento {A&B:dos dois|das duas}. {A} ouviu tudo sem baixar os olhos. Quando {B} terminou, houve um silêncio pesado. E então, sem aviso, {A} avançou. Não pensou, não planejou. O corpo simplesmente decidiu antes da cabeça, e já não havia como voltar.',
  },
  {
    id: 'confronto-palavras', funcao: 'confronto', papeis: { A: { foco: true }, B: ANT }, efeitos: [{ rel: ['A', 'B', -1] }, { emocao: ['A', 'raiva'] }],
    texto: '{A} e {B} se encontraram no pior lugar possível, no meio {L.do}, sem ter para onde recuar. Por um momento, {A&B:nenhum dos dois|nenhuma das duas} se mexeu. Havia entre {A&B:eles|elas} uma história inteira de desconfiança e ressentimento, e {A&B:cada um parecia esperar que o outro começasse|cada uma parecia esperar que a outra começasse}. Foi {B} quem falou primeiro, com palavras escolhidas para ferir: disse que {A} era frac{A:o|a}, que tinha chegado até ali por sorte, que ia perder tudo o que amava. {A} sentiu cada palavra entrar como uma agulha. Mas, em vez de responder, apertou os punhos e esperou. Sabia que a raiva era exatamente o que {B} queria.',
  },
  {
    id: 'climax-duelo', funcao: 'climax', papeis: { A: { foco: true }, B: ANT }, efeitos: [{ tensao: 2 }],
    texto: 'Tudo o que tinha acontecido até ali levava àquele instante. {A} e {B}, frente a frente, {L.no}, sem ninguém para interferir. Não havia mais segredos entre {A&B:os dois|as duas}, nem desculpas, nem caminhos laterais. Havia apenas {X.o}, o que estava em jogo, {aposta}, e a certeza de que só um sairia dali com o que queria. {B} atacou primeiro, com toda a força acumulada em anos de espera. {A} recuou, tropeçou, levantou de novo. Cada movimento custava mais do que o anterior. Em algum momento, deixou de pensar em vencer e passou a pensar só em não desistir. E foi aí, no limite, que viu a brecha.',
  },
  {
    id: 'climax-porta', funcao: 'climax', papeis: FOCO, efeitos: [{ tensao: 2 }],
    texto: 'Quando chegou a hora, não houve aviso. {A} estava {L.no}, sozinh{A:o|a} diante da última porta, e soube sem que ninguém precisasse dizer: era agora ou nunca. Todo o medo dos últimos dias voltou de uma vez, inteiro, pesado como pedra. As pernas tremiam. A respiração falhava. {A} pensou em tudo o que tinha perdido para chegar até ali e em tudo o que ainda podia perder. Pensou no que estava em jogo: {aposta}. E então, de um jeito que nunca conseguiu explicar depois, o medo simplesmente parou de importar. Não sumiu; só deixou de mandar. {A} deu o passo que faltava, e o mundo inteiro pareceu prender a respiração.',
  },
  {
    id: 'climax-juntos', funcao: 'climax', papeis: { A: { foco: true }, B: ALIADO }, condicoes: [{ rel: ['A', 'B', '>=', 1] }], efeitos: [{ tensao: 2 }, { rel: ['A', 'B', 1] }],
    texto: 'No momento decisivo, {A} não estava sozinh{A:o|a}. {B} estava ao seu lado, como tinha prometido, e isso mudava tudo. Juntos, enfrentaram o que ainda havia entre {A&B:os dois|as duas} e {X.o}: o cansaço, o medo, as feridas abertas nas tentativas anteriores. Houve um instante em que tudo pareceu perdido, em que {A} caiu e não conseguiu se levantar. Foi a mão {B.dele} que {A.o} puxou de volta. — Ainda não acabou — disse {B}, ofegante. {A} olhou para {B} e, pela primeira vez em muito tempo, sentiu vontade de rir. Ficou de pé, limpou o sangue do rosto e voltou para a luta.',
  },
  {
    id: 'tentativa-disfarce', funcao: 'tentativa', papeis: FOCO,
    texto: 'O plano de {A} dependia de passar despercebid{A:o|a}. Trocou de roupa, prendeu o cabelo de outro jeito, ensaiou um modo de andar que não era o seu. Era ridículo, e {A.ele} sabia, mas às vezes o ridículo funciona melhor do que a coragem. Misturou-se às pessoas {L.do} como se tivesse nascido ali, respondendo aos cumprimentos com acenos curtos, evitando olhar nos olhos de quem quer que fosse. Cada minuto parecia uma hora. Cada rosto parecia desconfiar. Mesmo assim, foi avançando, um passo de cada vez, cada vez mais perto do lugar onde tudo ia se decidir.',
  },
  {
    id: 'tentativa-madrugada', funcao: 'tentativa', papeis: FOCO,
    texto: '{A} esperou a hora mais escura da madrugada, quando até os mais atentos cochilam. Saiu sem fazer barulho, com o frio entrando pela roupa e a respiração formando nuvens pequenas diante do rosto. {L.o} parecia outro lugar àquela hora, cheio de sombras que mudavam de forma conforme a lua aparecia e sumia entre as nuvens. {A} conhecia cada pedra do caminho, ou achava que conhecia. Contou mentalmente os passos, como tinha ensaiado, e tentou não pensar no que estava em jogo. Pensar não ajudava. O que ajudava era seguir em frente, devagar, sem parar.',
  },
  {
    id: 'obstaculo-tempo', funcao: 'obstaculo', papeis: FOCO, efeitos: [{ tensao: 1 }],
    texto: 'O tempo, que já era pouco, acabou antes da hora. {A} percebeu tarde demais que tinha calculado mal: o que devia levar minutos estava levando muito mais, e cada atraso puxava outro. Ouviu passos ao longe, depois mais perto. Ouviu vozes. Alguém estava vindo, e logo. {A} sentiu o pânico subir e precisou de toda a força que tinha para não sair correndo. Olhou em volta, procurando uma saída, um esconderijo, qualquer coisa. Não havia nada. Só restava uma escolha, e as duas pontas dela eram ruins: terminar o que tinha começado ou abandonar tudo ali mesmo.',
  },
  {
    id: 'obstaculo-tom', funcao: 'obstaculo', papeis: FOCO, efeitos: [{ tensao: 1 }],
    texto: 'Havia alguma coisa errada {L.no}, e {A} sentiu antes mesmo de entender. Talvez fosse o silêncio, talvez o cheiro, talvez só a intuição que vem de muitos dias com medo. Parou e esperou. Do escuro veio {perigo}, e tudo o que {A} tinha planejado perdeu o sentido de uma vez. Não era o que esperava. Não era nada que soubesse enfrentar. Por um instante, quis desaparecer, voltar no tempo, ser outra pessoa em outro lugar. Mas não havia como. Estava ali, e o que estava diante {A.dele} não ia simplesmente ir embora porque {A.ele} queria.',
  },
  {
    id: 'confronto-sem-saida', funcao: 'confronto', papeis: { A: { foco: true }, B: ANT }, condicoes: [{ fase: ['agravamento', 'crise', 'ponto-medio'] }], efeitos: [{ tensao: 1 }, { emocao: ['A', 'medo'] }],
    texto: 'Dessa vez foi {B} quem encontrou {A}, e não o contrário. Apareceu de repente, saindo das sombras como se sempre tivesse estado ali, e bloqueou a única saída. — Achou mesmo que eu não ia perceber? — perguntou, quase com pena. {A} não respondeu. Mediu a distância, as chances, a força que ainda tinha. Nada estava a seu favor. {B} sabia disso e sorria. Por um momento, {A} pensou em pedir uma trégua, em negociar, em ganhar tempo com palavras. Depois viu o olhar {B.dele} e entendeu que não havia conversa possível. Só havia uma coisa a fazer, e {A} fez.',
  },
]);
