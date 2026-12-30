/**
 * Motor procedural — UC-D04: núcleos que citam o universo da franquia (valores de universo.js), para qualquer franquia
 * da base. Só entram quando a história é escrita com universo, e com peso maior que os núcleos genéricos.
 *   {mundo} nome da obra · {regiao} mar ou região do lugar atual · {poder} o poder do protagonista ou o sistema de poder
 *   {org} a organização que manda · {marco} o próximo acontecimento do cânone ainda válido · {noticia} algo que já
 *   aconteceu longe · {era} a época do cânone · {ameaca} o antagonista e o lugar onde ele espera
 */
export const NUCLEOS_UNIVERSO = Object.freeze({
  reencarnacao: [
    '{A} morreu em {origem} e acordou bebê, num berço estranho, ouvindo vozes que falavam de {regiao}. Levou meses para entender que tinha renascido dentro de {mundo}.',
    'A última coisa que {A} lembrava de {origem} era uma luz forte. A primeira coisa daquela vida nova foi o cheiro de maresia {L.do}, em {mundo}, durante {era}.',
    'Renascer não doeu. Doeu perceber, aos poucos, que aquele lugar chamado {L} ficava em {regiao}, e que {regiao} só existia nas páginas de {mundo}.',
  ],
  chegada: [
    '{A} caiu de um céu sem nuvens bem no meio {L.do}. As roupas de {origem} chamavam atenção, e o nome {regiao}, dito por um estranho, fez o estômago gelar.',
    'Num instante, {A} estava em {origem}; no seguinte, pisava o chão {L.do}, em {regiao}, ouvindo falar de {org} como quem fala do tempo.',
  ],
  reconhecimentoDoCanone: [
    'Foi ouvindo falar de {org} que {A} entendeu tudo: aquilo era {mundo}, na época de {era}. E, se a história seguisse igual, logo viria {marco}.',
    '{A} conhecia aquele mundo de cor. Sabia onde ficava {regiao}, quem mandava em {org} e o que estava para acontecer: {marco}.',
    'As peças se encaixaram de repente. {A} estava em {mundo}, antes de {marco}, e era a única pessoa ali que sabia disso.',
  ],
  conhecimentoDoFuturo: [
    '{A} se lembrava do que vinha pela frente como quem lembra de um livro lido muitas vezes: {marco}. Lembrar, porém, não garantia que fosse acontecer igual.',
    'Toda noite {A} repassava o que sabia de {mundo}. O próximo passo da história era {marco}, e cada escolha podia mudar isso.',
  ],
  pontoDeDivergencia: [
    '{A} decidiu que não ia deixar acontecer como na obra. Ali, {L.no}, a história de {mundo} saiu do trilho, e {marco} já não estava garantido.',
    'Bastou um gesto de {A} para tudo mudar. O que devia ser {marco} tomou outro rumo, e daquele ponto em diante nenhuma lembrança valia como certeza.',
    'Foi a primeira vez que {A} mudou o curso de {mundo} de propósito. A lembrança de {marco} continuava inteira, mas o mundo já não obedecia a ela.',
  ],
  eventoAlterado: [
    'Na obra, a essa altura viria {marco}. Ali, {L.no}, foi diferente, e {A} percebeu que tinha sido por causa {A:dele mesmo|dela mesma}, sem saber se para melhor.',
    '{A} esperou pelo que conhecia e não veio. Sem {marco} no caminho, cada pessoa ao redor tomava decisões que ninguém tinha escrito.',
  ],
  usoDePoder: [
    '{A} chamou {poder} e sentiu a resposta na pele, quente e obediente. O preço veio logo depois, num cansaço que pesava nos ossos.',
    'Com {poder}, {A} fez o que nenhuma pessoa comum faria. Quem viu ficou calado, e a notícia ia correr {regiao} antes do anoitecer.',
    '{A} ainda não controlava {poder} por inteiro. Funcionou, mas por pouco, e deixou claro o quanto faltava aprender.',
  ],
  poderDeOutroMundo: [
    '{A} tinha {poder}, e em {mundo} isso dizia muito. Usar sem cuidado, porém, chamaria a atenção de {org}, e isso era tudo o que não queria.',
    'O que {A} conseguia fazer com {poder} assustava até quem já tinha visto de tudo {L.no}. Ninguém sabia que {A.ele} vinha de outro mundo.',
  ],
  sistemaDePoder: [
    'Em {mundo}, poder tinha regra e tinha preço. {A} aprendeu que {poder} era só uma parte do que existia, e que cada dom cobrava algo em troca.',
    '{A} passou dias tentando entender {poder}. Quanto mais aprendia, mais via que aquele mundo tinha regras próprias, e que ninguém escapava delas.',
  ],
  regraDoMundo: [
    '{A} aprendeu do jeito difícil uma regra de {mundo}: com {poder}, algumas coisas ficavam proibidas para sempre. Não havia esperteza que mudasse isso.',
    'Em {regiao}, todo mundo conhecia o peso de {org}. {A} entendeu depressa que quebrar certas regras ali custava mais do que a vida.',
  ],
  treino: [
    '{A} treinava todo dia longe dos olhos curiosos {L.do}, tentando dominar {poder}. Cada fracasso ensinava um pouco mais do que qualquer acerto.',
    'O corpo de {A} doía de tanto treinar. Ainda assim, {poder} respondia melhor a cada semana, e isso bastava para continuar.',
  ],
  viagem: [
    '{A} deixou {L} para trás e seguiu por {regiao} rumo {L2.ao}. O mar era largo, o tempo, curto, e a rota, a mesma que tanta gente já tinha feito.',
    'A viagem até {L2} levou dias. {A} passou boa parte deles olhando o horizonte de {regiao} e pensando no que vinha pela frente.',
  ],
  transicao: [
    'Depois {L.do}, a rota levou {A} {L2.ao}, ainda em {regiao}. Cada parada deixava a sensação de que o caminho de {mundo} se estreitava.',
    'Quando {A} chegou {L2.ao}, as notícias já tinham chegado antes. Em {regiao}, tudo corria mais rápido do que um barco.',
  ],
  travessia: [
    'Atravessar até {L2} era o trecho mais perigoso de {regiao}. {A} sabia disso pela obra, e saber não deixava o coração mais calmo.',
    '{A} cruzou o caminho até {L2} sem olhar para trás. Do outro lado, as regras de {mundo} seriam ainda mais duras.',
  ],
  noticia: [
    'O jornal chegou {L.ao} com uma notícia de longe: {noticia}. {A} leu duas vezes, porque na obra aquilo tinha mudado tudo.',
    'Alguém trouxe a notícia para {L}: {noticia}. Em {regiao}, todos comentavam, e {A} era o único que já conhecia aquela história.',
    'Correu pelo cais um aviso sobre {ameaca}. {A} ouviu em silêncio, porque sabia que, cedo ou tarde, teria de ir até lá.',
  ],
  boato: [
    'Diziam {L.no} que {ameaca}. Ninguém tinha visto com os próprios olhos, mas ninguém duvidava, e {A} menos ainda.',
    'Falava-se baixo sobre {ameaca}. {A} conhecia aquele nome de outra vida, e o boato não era exagero.',
  ],
  hierarquia: [
    'Em {mundo}, {org} ficava acima de quase tudo. {A} aprendeu a reconhecer os uniformes {L.do} e a baixar os olhos na hora certa.',
    'Quem mandava em {regiao} era {org}, e ninguém {L.no} esquecia disso. {A} ainda não tinha força para desafiar aquela ordem.',
  ],
  lore: [
    'Os mais velhos {L.do} contavam histórias de {era}. {A} ouvia calado, comparando cada detalhe com o que lembrava da obra.',
    'Toda criança em {regiao} sabia de cor uma história antiga: {noticia}. Para {A}, era estranho ouvir aquilo como fato e não como lenda.',
  ],
  rota: [
    '{A} estudou o caminho até {L2}. Em {regiao}, só havia uma rota segura, e quem saía dela raramente voltava para contar.',
    'O mapa mostrava {L2} logo adiante. {A} sabia que dali em diante cada ilha tinha seu perigo e seu preço.',
  ],
  encontroComCanonico: [
    '{A} viu {O} pela primeira vez {L.no} e quase não acreditou. Era igual ao que lembrava de {mundo}, só que de carne e osso.',
    'Conhecer {O} assim, sem aviso, deixou {A} sem palavras. Na obra, aquele encontro nunca tinha acontecido.',
  ],
  cenaCanonica: [
    '{A} reconheceu a cena antes que terminasse: era exatamente como na obra. Por um momento, {mundo} pareceu seguir o roteiro de sempre.',
    'Tudo o que acontecia {L.no} já estava escrito na memória de {A}. A diferença era que agora {A.ele} estava ali, no meio de tudo.',
  ],
  choqueDeRegras: [
    'O que era normal em {origem} soava absurdo em {mundo}. {A} cometeu o erro de falar alto sobre {org}, e o silêncio ao redor foi resposta suficiente.',
    '{A} esqueceu por um instante onde estava. Em {regiao}, ninguém agia daquele jeito, e os olhares deixaram isso claro.',
  ],
  lugar: [
    '{L} era uma das muitas paradas de {regiao}, e tinha o jeito próprio dos lugares de {mundo}: barulho de porto e gente com pressa.',
    '{A} reconheceu {L} pelas descrições da obra. Ver de perto, porém, era outra coisa: maior, mais sujo, mais vivo.',
  ],
  estabelecimento: [
    '{L} amanheceu como sempre, alheio ao que estava por vir. {A} andava pelas ruas pensando em {ameaca}.',
    'A vida {L.no} seguia o ritmo de {regiao}. {A} já sabia, porém, que aquela calma tinha prazo.',
  ],
  objetivo: [
    '{A} decidiu: ia até {ameaca} e acabaria com aquilo antes que a obra se repetisse. O caminho passava por {regiao} inteiro.',
    'Não bastava saber o que vinha. {A} queria chegar antes, mudar o rumo e enfrentar {ameaca}, custasse o que custasse.',
  ],
  apresentacaoDoAntagonista: [
    '{B} era exatamente como {A} lembrava da obra, e pior de perto. Bastou um olhar para entender por que {regiao} inteiro tinha medo.',
    'Ninguém {L.no} ousava dizer o nome de {B} em voz alta. Quando enfim {A} viu {B}, entendeu o motivo.',
  ],
});
