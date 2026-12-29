/** Motor de blocos — BL-B03: blocos de desfecho (sim; sim, mas; não; não, e pior), escritos para o motor. */
const FOCO = { A: { foco: true } };
const ALIADO = { papelFicha: ['aliado', 'mentor'] };
const ANT = { papelFicha: ['antagonista'] };
const ANTES_DO_CLIMAX = { fase: ['apresentacao', 'complicacao', 'ponto-medio', 'agravamento', 'crise'] };
const NO_CLIMAX = { fase: ['climax'] };
const REVELA = { funcao: 'revelacao', quando: [{ tensao: ['>=', 3] }], peso: 0.5 };
const SACRIFICIO = { funcao: 'perda', quando: [{ destino: ['sacrificio'] }], peso: 1 };
const PERDA = { funcao: 'perda', quando: [{ tensao: ['>=', 6] }, { fase: ['agravamento', 'crise'] }], peso: 0.35 };
const TRAI = { funcao: 'traicao', quando: [{ tensao: ['>=', 3] }], peso: 0.45 };
export const BLOCOS_DESFECHO = Object.freeze([
  {
    id: 'sim-deu-certo', funcao: 'sim', papeis: FOCO, condicoes: [ANTES_DO_CLIMAX], efeitos: [{ emocao: ['A', 'alivio'] }, { tensao: -1 }], ramificacoes: [REVELA],
    texto: 'E deu certo. Não do jeito perfeito que {A} tinha imaginado, com tudo no lugar e ninguém se ferindo, mas deu certo. Por alguns segundos, {A} nem acreditou. Ficou parad{A:o|a}, esperando a armadilha, o golpe, a voz que diria que era tudo engano. Nada disso veio. Só o silêncio e a constatação lenta de que, pela primeira vez em muito tempo, alguma coisa tinha saído como planejado. {A} sentiu as pernas fraquejarem e precisou se apoiar na parede. Riu sozinh{A:o|a}, um riso curto e nervoso. Era só um passo, e sabia disso. Mas era um passo na direção certa.',
  },
  {
    id: 'sim-de-pe', funcao: 'sim', papeis: FOCO, condicoes: [ANTES_DO_CLIMAX], efeitos: [{ emocao: ['A', 'esperanca'] }, { tensao: -1 }], ramificacoes: [REVELA],
    texto: 'Quando a poeira baixou, {A} ainda estava de pé, e o caminho à frente estava livre. Tinha conseguido. O corpo doía em lugares que {A.ele} nem sabia que existiam, mas a cabeça estava leve como não ficava havia dias. Olhou em volta, conferindo se não tinha esquecido nada, se ninguém {A.o} seguia, se o que tinha conquistado era mesmo real. Era. Por um momento, permitiu-se sentir orgulho. Depois, como sempre, veio a pergunta inevitável: e agora? Porque cada pequena vitória só deixava mais visível o tamanho do que ainda faltava fazer, e {A} sabia que a parte difícil mal tinha começado.',
  },
  {
    id: 'sim-final-nas-maos', funcao: 'sim', papeis: FOCO, condicoes: [NO_CLIMAX], efeitos: [{ dar: ['X', 'A'] }, { emocao: ['A', 'alivio'] }, { tensao: -3 }], ramificacoes: [SACRIFICIO],
    texto: 'E então acabou. Assim, de repente, do jeito que as coisas grandes às vezes acabam: sem fanfarra, sem testemunhas, sem nenhuma sensação de grandeza. {A} estava de pé, ofegante, e {X.o} estava enfim nas suas mãos. Demorou a entender. Olhou para {X.o} como se fosse a primeira vez, virou de um lado e de outro, apertou contra o peito. Era real. Depois de tudo, era real. As lágrimas vieram sem pedir licença, e {A} não fez nenhum esforço para segurar. Tinha carregado medo demais por tempo demais. Agora, enfim, podia soltar um pouco daquele peso que vinha arrastando desde o começo.',
  },
  {
    id: 'sim-final-queda', funcao: 'sim', papeis: { A: { foco: true }, B: ANT }, condicoes: [NO_CLIMAX], efeitos: [{ dar: ['X', 'A'] }, { ferir: 'B' }, { emocao: ['A', 'alivio'] }, { tensao: -3 }], ramificacoes: [SACRIFICIO],
    texto: 'O último golpe não foi o mais forte, mas foi o mais certo. {B} cambaleou, tentou se firmar e não conseguiu. Caiu de joelhos e, pela primeira vez desde que tudo começou, havia no rosto {B.dele} algo parecido com espanto. {A} não comemorou. Ficou ali, de pé, olhando para quem tinha causado tanta dor, e descobriu que não sentia o ódio que esperava sentir. Só cansaço. Estendeu a mão e pegou {X.o}, que tinha rolado para longe na queda. Pesava menos do que imaginava. Ou talvez fosse {A} quem estivesse mais forte do que antes, depois de tudo o que tinha passado.',
  },
  {
    id: 'simmas-rastro', funcao: 'simMas', papeis: FOCO, condicoes: [ANTES_DO_CLIMAX], efeitos: [{ emocao: ['A', 'desconfianca'] }, { tensao: 1 }], ramificacoes: [REVELA],
    texto: 'Conseguiu, mas o preço veio logo. {A} mal teve tempo de sentir alívio antes de perceber o que tinha deixado para trás: uma pista, um rastro, alguém que tinha visto mais do que devia. A vitória ainda estava ali, mas agora pesava diferente, como uma moeda que pode ser falsa. {A} repassou cada passo, tentando lembrar onde tinha errado, e não encontrou resposta. Talvez não tivesse errado em nada. Talvez fosse só assim que as coisas funcionavam: cada porta aberta deixava outra entreaberta atrás. De um jeito ou de outro, alguém agora sabia onde {A} estava. E esse alguém não ia esperar muito para agir.',
  },
  {
    id: 'simmas-ferido', funcao: 'simMas', papeis: { A: { foco: true }, B: ALIADO }, condicoes: [ANTES_DO_CLIMAX, { rel: ['A', 'B', '>=', 0] }, { naoFerido: 'B' }], efeitos: [{ ferir: 'B' }, { emocao: ['A', 'culpa'] }, { tensao: 1 }],
    texto: 'Deu certo, mas {B} saiu ferid{B:o|a}. Não era nada grave, {B.ele} garantiu, com aquele sorriso que sempre usava para esconder a dor, mas {A} viu o sangue e viu também o jeito como {B} evitava apoiar o peso no lado machucado. A conquista do dia ficou amarga de repente. {A} quis dizer alguma coisa, pedir desculpas, prometer que não ia acontecer de novo, mas as palavras não vieram. {B} percebeu e tocou o ombro {A.dele}. — Valeu a pena — disse. {A} não teve coragem de discordar em voz alta. Mas guardou a dúvida, e ela ficou ali, crescendo devagar.',
  },
  {
    id: 'simmas-facil-demais', funcao: 'simMas', papeis: { A: { foco: true }, B: { papelFicha: ['aliado'] } }, condicoes: [ANTES_DO_CLIMAX, { semFato: 'suspeita(A,B)' }, { semFato: 'traiu(B,A)' }],
    efeitos: [{ rel: ['A', 'B', -1] }, { fato: 'suspeita(A,B)' }, { emocao: ['A', 'desconfianca'] }, { tensao: 1 }], ramificacoes: [{ funcao: 'traicao', quando: [{ fato: 'suspeita(A,B)' }], peso: 0.4 }],
    texto: 'Funcionou, e foi exatamente isso que deixou {A} desconfiad{A:o|a}. Fácil demais. As portas certas abertas na hora certa, os guardas distraídos no momento exato, como se alguém tivesse preparado o caminho. {A} lembrou de quem sabia do plano. Era uma lista curta, e um dos nomes nela era {B}. Afastou o pensamento na hora, com raiva de si mesm{A:o|a} por ter pensado aquilo. {B} era de confiança. Sempre tinha sido. Mesmo assim, a dúvida tinha encontrado uma fresta, e dúvidas, uma vez dentro, não costumam ir embora sozinhas. {A} resolveu observar mais de perto, sem dizer nada a ninguém.',
  },
  {
    id: 'nao-maos-vazias', funcao: 'nao', papeis: FOCO, condicoes: [ANTES_DO_CLIMAX], efeitos: [{ emocao: ['A', 'raiva'] }, { tensao: 1 }], ramificacoes: [TRAI],
    texto: 'Não deu. Simples assim, sem drama, sem uma explicação clara do que tinha dado errado. Num momento, tudo parecia sob controle; no seguinte, {A} estava recuando de mãos vazias, com a sensação amarga de ter chegado perto demais para aceitar o fracasso com calma. Ninguém {A.o} perseguiu. Ninguém precisou. A derrota bastava. {A} voltou pelo mesmo caminho por onde tinha vindo, cada passo mais pesado que o anterior, repetindo para si mesm{A:o|a} que ainda havia outras chances. Não acreditava muito nisso. Mas era o que tinha, e às vezes uma mentira pequena é o que mantém alguém de pé até o dia seguinte.',
  },
  {
    id: 'nao-humilhado', funcao: 'nao', papeis: { A: { foco: true }, B: ANT }, condicoes: [ANTES_DO_CLIMAX], efeitos: [{ rel: ['A', 'B', -1] }, { emocao: ['A', 'raiva'] }, { tensao: 1 }],
    texto: '{B} venceu aquela rodada sem nem precisar se esforçar muito. Bastou um movimento, uma palavra, uma vantagem que {A} não tinha visto, e tudo desmoronou. {A} se viu obrigad{A:o|a} a recuar, humilhad{A:o|a}, enquanto {B} observava com um meio sorriso, como quem assiste a um espetáculo previsível. — Volte quando estiver pront{A:o|a} — disse {B}, sem pressa. Aquilo doeu mais do que qualquer ferida. {A} foi embora sem olhar para trás, mas levou consigo cada detalhe daquele rosto, daquela voz, daquele desprezo. Ia lembrar de tudo. E, da próxima vez, ia estar pront{A:o|a} de verdade.',
  },
  {
    id: 'nao-pista-errada', funcao: 'nao', papeis: FOCO, condicoes: [ANTES_DO_CLIMAX], efeitos: [{ emocao: ['A', 'vergonha'] }, { tensao: 1 }], ramificacoes: [REVELA],
    texto: 'A tentativa terminou antes do que devia. {A} chegou ao ponto onde tudo devia se resolver e encontrou só ausência: o que procurava não estava ali, talvez nunca tivesse estado. Tinha seguido a pista errada, ou a certa tarde demais. Ficou um longo tempo parad{A:o|a}, sem saber o que fazer com as mãos, com a raiva, com o tempo perdido. Havia uma vergonha difícil de engolir em ter acreditado tanto. Mas, no fundo da frustração, começava a nascer uma pergunta útil: se não estava ali, então onde? E quem tinha feito questão de que {A} acreditasse no contrário?',
  },
  {
    id: 'naoepior-ferido', funcao: 'naoEPior', papeis: FOCO, condicoes: [ANTES_DO_CLIMAX], efeitos: [{ ferir: 'A' }, { emocao: ['A', 'medo'] }, { tensao: 2 }], ramificacoes: [PERDA, TRAI],
    texto: 'Não só deu errado como deu errado do pior jeito possível. {A} perdeu o que tinha ido buscar e, de quebra, saiu ferid{A:o|a}, sem saber direito como. Houve um barulho, uma dor aguda, e depois só a corrida desesperada para longe dali, sem pensar em nada além de continuar se movendo. Quando enfim parou, escondid{A:o|a} num canto escuro, as mãos tremiam tanto que mal conseguia examinar o ferimento. Não era mortal. Mas era um aviso. {A} entendeu, ali, que não podia mais contar com a sorte, e que quem estava do outro lado não ia ter piedade da próxima vez.',
  },
  {
    id: 'naoepior-tomado', funcao: 'naoEPior', papeis: { A: { foco: true }, B: ANT }, condicoes: [ANTES_DO_CLIMAX], efeitos: [{ dar: ['X', 'B'] }, { emocao: ['A', 'vergonha'] }, { tensao: 2 }], ramificacoes: [PERDA],
    texto: 'O desastre foi completo. {B} não apenas frustrou a tentativa como tomou de {A} a única vantagem que ainda restava. Em poucos minutos, tudo o que tinha sido conquistado com tanto esforço passou para as mãos erradas. {A} assistiu sem poder fazer nada, pres{A:o|a} num canto, e ouviu {B} rir baixinho. — Obrigad{B:o|a} — disse {B}, com uma gentileza cruel. — Você me poupou muito trabalho. A frase ficou ecoando muito tempo depois que {B} foi embora. {A} tinha piorado tudo. Agora não se tratava mais de vencer; tratava-se de consertar o estrago que {A.ele} mesm{A:o|a} tinha feito.',
  },
  {
    id: 'naoepior-fuga', funcao: 'naoEPior', papeis: FOCO, condicoes: [ANTES_DO_CLIMAX, { tom: ['aventura', 'terror'] }], efeitos: [{ emocao: ['A', 'medo'] }, { tensao: 2 }], ramificacoes: [PERDA],
    texto: 'Foi pior do que qualquer previsão. {^perigo} estava à espera de {A}, e não havia como evitar. Em poucos instantes, a tentativa virou fuga, e a fuga virou pesadelo. {A} correu sem direção, caiu, levantou, caiu de novo. Perdeu o caminho, perdeu o fôlego, quase perdeu a cabeça. Quando enfim conseguiu se esconder, estava mais longe do objetivo do que no começo e com a certeza incômoda de ter deixado rastros por toda parte. A noite seria longa. E a próxima tentativa, se houvesse uma, ia exigir muito mais do que coragem e boa vontade.',
  },
  {
    id: 'naoepior-final', funcao: 'naoEPior', papeis: FOCO, condicoes: [NO_CLIMAX], efeitos: [{ emocao: ['A', 'tristeza'] }, { ferir: 'A' }],
    texto: 'Até o fim, {A} acreditou que ia conseguir. Foi essa crença que tornou a queda tão dura. No instante decisivo, quando tudo dependia de um único movimento, o corpo falhou, a mão hesitou, e a chance passou como água entre os dedos. {X.o} ficou fora de alcance, agora para sempre. {A} caiu de joelhos, sem forças nem para gritar. Ao redor, o mundo seguia indiferente: o vento, o barulho distante, a luz que mudava de cor. Nada parou para lamentar. {A} ficou ali por muito tempo, entendendo devagar que algumas derrotas não têm volta, e que a sua era uma delas.',
  },
  {
    id: 'sim-passo', funcao: 'sim', papeis: FOCO, condicoes: [ANTES_DO_CLIMAX], efeitos: [{ emocao: ['A', 'esperanca'] }, { tensao: -1 }],
    texto: 'Funcionou. {A} demorou alguns segundos para acreditar, e só quando estava longe o bastante permitiu que o coração desacelerasse. Tinha conseguido o que queria, ou pelo menos uma parte. Era pouco perto do que faltava, mas era real, concreto, uma prova de que o caminho existia. Sentou-se numa pedra à beira da estrada e ficou olhando para as próprias mãos, que ainda tremiam. Pensou em todas as vezes em que tinha duvidado de si mesm{A:o|a}. Não ia apagar aquelas dúvidas com uma vitória só. Mas, pela primeira vez em muitos dias, elas falavam um pouco mais baixo.',
  },
  {
    id: 'nao-quase', funcao: 'nao', papeis: FOCO, condicoes: [ANTES_DO_CLIMAX], efeitos: [{ emocao: ['A', 'raiva'] }, { tensao: 1 }],
    texto: 'Foi por pouco. Tão pouco que {A} chegou a sentir o gosto da vitória antes de ela escapar. Faltou um segundo, um passo, uma decisão tomada um instante antes. Quando entendeu que tinha perdido a chance, já era tarde, e o que restava era recuar antes que as coisas piorassem. {A} recuou, mas com uma raiva que fazia as mãos fecharem sozinhas. Não era raiva de ninguém em particular; era raiva do acaso, do tempo, de si mesm{A:o|a}. Repetiu mentalmente cada movimento, procurando o erro. Encontrou vários. E guardou todos, um por um, para não repetir nenhum.',
  },
]);
