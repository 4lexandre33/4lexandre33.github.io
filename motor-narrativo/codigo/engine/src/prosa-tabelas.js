/**
 * Motor narrativo — v5.47 · P15-A-01: prosa-tabelas.js — declarações de prosa.js que não dependem do resto do módulo
 * (tabelas e auxiliares), separadas para que nenhum arquivo do motor passe de 60 KB. Gerado por codemod; o
 * comportamento é o mesmo.
 */
import { exporEstado, escalarRng } from './serializacao.js';
import * as SX from './sintaxe.js';
import { contrairPrep } from './morfologia.js';
import { adjetivoCabe, AJUSTE_POR_ADJ } from './seres.js';

const NOMES_TXT = `
m|amuleto|amuletos|peq|casa ruina
m|relógio de bolso|relógios de bolso|peq met mini|*
f|bússola|bússolas|peq met mini|casa escola ruina
m|mapa|mapas|peq pap dobra|casa escola ruina
m|diário|diários|peq pap|casa escola
m|caderno de anotações|cadernos de anotações|peq pap|casa escola
f|carta lacrada|cartas lacrada|peq pap dobra|casa escola
f|chave de ferro|chaves de ferro|peq met mini|casa ruina
f|caixa de música|caixas de música|peq mad|casa
m|espelho de prata|espelhos de prata|peq met|casa
m|retrato|retratos|peq pap|casa
f|máscara|máscaras|peq mad|casa ruina
m|lampião|lampiões|peq met luz|casa rua ruina
m|sino|sinos|peq met|casa jardim
f|flauta|flautas|peq mad|casa jardim
m|cachimbo|cachimbos|peq mad|casa
f|bengala|bengalas|peq mad|casa rua
m|lenço bordado|lenços bordado|peq tec dobra|casa
m|manto|mantos|tec dobra|casa
m|chapéu|chapéus|peq tec|casa rua
m|cinto|cintos|peq tec|casa
m|sinete|sinetes|peq met mini|casa
f|pena de escrever|penas de escrever|peq mini|casa escola
m|ábaco|ábacos|peq mad|casa escola
f|balança|balanças|peq met|casa rua
f|luneta|lunetas|peq met|casa escola
m|candelabro|candelabros|met luz|casa ruina
m|vaso antigo|vasos antigo|cer|casa jardim ruina
f|urna|urnas|cer|casa ruina
m|relicário|relicários|peq met|casa ruina
f|estatueta|estatuetas|peq ped|casa jardim ruina
f|boneca de pano|bonecas de pano|peq tec|casa
m|pião|piões|peq mad mini|casa escola rua
m|tabuleiro de xadrez|tabuleiros de xadrez|peq mad|casa escola
m|baralho|baralhos|peq pap|casa escola
f|moeda antiga|moedas antiga|peq met mini|casa ruina rua
f|bolsa de moedas|bolsas de moedas|peq tec|casa rua
m|pente de marfim|pentes de marfim|peq mini|casa
m|frasco de perfume|frascos de perfume|peq vid|casa
m|frasco de remédio|frascos de remédio|peq vid|casa escola
f|caixa de chá|caixas de chá|peq mad|casa
f|garrafa de saquê|garrafas de saquê|peq vid|casa
f|partitura|partituras|peq pap|casa escola
m|quadro|quadros|mad|casa escola
f|colcha de retalhos|colchas de retalhos|tec dobra|casa
m|manuscrito|manuscritos|peq pap|casa escola ruina
f|fotografia|fotografias|peq pap|casa escola
f|lanterna|lanternas|peq met luz|casa rua campo jardim
f|vela de cera|velas de cera|peq cera luz|casa ruina
f|caixa de cartas|caixas de cartas|peq mad pap|casa
m|álbum de fotografias|álbuns de fotografias|peq pap|casa
m|punhal|punhais|peq met|campo ruina
f|adaga|adagas|peq met|campo ruina
f|katana|katanas|met|campo casa
m|arco|arcos|mad|campo
m|cajado|cajados|mad|campo ruina mato
m|rosário|rosários|peq mini|casa
f|xícara|xícaras|peq cer|casa escola
m|bule|bules|peq cer|casa
f|tigela|tigelas|peq cer|casa escola
m|leque|leques|peq pap mad|casa
m|pincel|pincéis|peq mad mini|casa escola
m|pergaminho|pergaminhos|peq pap dobra|casa ruina escola
m|talismã|talismãs|peq pap mini|casa ruina
f|vela|velas|peq luz cera|casa ruina
f|chave|chaves|peq met mini|casa escola
f|moeda|moedas|peq met mini|rua casa
m|caderno|cadernos|peq pap|escola casa
m|lápis|lápis|peq mad mini|escola
f|fita|fitas|peq tec mini dobra|casa jardim
m|doce de feijão|doces de feijão|peq com mini|casa rua
m|bolinho de arroz|bolinhos de arroz|peq com|casa rua escola
f|caixa de madeira|caixas de madeira|peq mad|casa ruina
f|corda|cordas|peq tec|campo ruina
f|espada de madeira|espadas de madeira|peq mad|campo escola
m|bastão|bastões|peq mad|campo escola
f|toalha|toalhas|peq tec dobra|campo escola casa
f|garrafa de água|garrafas de água|peq vid|campo escola rua
f|lanterna de mão|lanternas de mão|peq luz met|ruina rua
m|guarda-chuva|guarda-chuvas|peq tec|rua escola
m|seixo|seixos|peq nat ped mini|jardim mato campo
f|pinha|pinhas|peq nat veg|mato jardim
f|pena de corvo|penas de corvo|peq nat veg mini|mato ruina jardim
m|caco de cerâmica|cacos de cerâmica|peq cer mini|ruina
m|osso pequeno|ossos pequenos|peq ped mini|ruina mato
f|folha seca|folhas secas|peq nat pis veg|jardim mato campo
m|galho fino|galhos finos|peq nat mad veg|jardim mato
f|pétala|pétalas|peq nat veg mini|jardim
f|mesa baixa|mesas baixas|fixo mad|casa escola
f|porta de correr|portas de correr|fixo abr pass mad pap|casa
m|biombo de papel|biombos de papel|fixo abr pap mad|casa
m|tatame|tatames|fixo sent pis tec|casa escola
f|viga do teto|vigas do teto|alto mad|casa ruina
m|corredor|corredores|fixo pass mad|casa escola
f|varanda|varandas|fixo sent ilum mad|casa
m|degrau|degraus|fixo sent sub pis mad ped|casa ruina jardim escola
f|pilastra|pilastras|fixo mad|casa ruina
f|janela|janelas|fixo abr ilum vid mad|casa escola rua
m|altar|altares|fixo ped mad|ruina
m|portão|portões|fixo abr pass mad met|casa ruina escola
m|muro baixo|muros baixos|fixo sent sub ped|jardim rua campo
f|lanterna de pedra|lanternas de pedra|fixo ilum ped|jardim ruina
f|estátua rachada|estátuas rachadas|fixo ped|ruina jardim
m|sino rachado|sinos rachados|fixo met|ruina
f|parede|paredes|fixo ped|casa ruina escola rua
m|assoalho|assoalhos|fixo pis mad|casa ruina
m|banco de madeira|bancos de madeira|fixo sent mad|jardim escola campo rua
f|ponte de madeira|pontes de madeira|fixo pass sub mad|jardim mato
m|trilho enferrujado|trilhos enferrujados|fixo pis met|ruina
m|poste|postes|fixo luz met|rua campo
m|letreiro|letreiros|alto luz met|rua
f|calçada|calçadas|fixo pis ped|rua
f|vitrine|vitrines|fixo ilum vid|rua
m|telhado|telhados|fixo sub ilum mad|casa rua ruina
f|escada|escadas|fixo sub pass mad ped|casa escola ruina rua
m|quadro de avisos|quadros de avisos|fixo mad pap|escola
f|estante|estantes|fixo mad|escola casa
m|ginásio|ginásios|fixo pass mad|escola
m|boneco de treino|bonecos de treino|fixo mad tec|campo escola
m|alvo de palha|alvos de palha|fixo veg|campo
f|cerca|cercas|fixo sub mad|campo jardim
m|lago|lagos|nat agua ilum|jardim
f|carpa|carpas|nat ser|jardim
m|bambu|bambus|nat veg|jardim mato
m|musgo|musgos|nat pis|jardim ruina mato
f|cerejeira|cerejeiras|nat sub ilum veg|jardim
f|pedra grande|pedras grandes|nat sent sub ped|jardim mato campo
m|cascalho|cascalhos|nat pis|jardim
f|raiz|raízes|nat pis veg|mato jardim
m|tronco caído|troncos caídos|nat sent sub mad veg|mato
f|poça|poças|nat agua pis ilum|rua campo ruina mato
f|trilha|trilhas|nat pass pis|mato
m|riacho|riachos|nat agua pass|mato
f|samambaia|samambaias|nat veg|mato ruina
f|flor branca|flores brancas|nat col|jardim mato
m|capim alto|capins altos|nat pis|campo mato
f|terra batida|terras batidas|nat pis|campo
m|corvo|corvos|ser|ruina mato rua
m|pardal|pardais|ser|jardim campo rua
m|gato de rua|gatos de rua|ser|rua casa
f|cigarra|cigarras|ser|jardim mato campo
m|sapo|sapos|ser|jardim mato
f|libélula|libélulas|ser|jardim mato
m|incensário|incensários|fixo met|casa ruina
f|almofada|almofadas|peq tec dobra|casa
m|rolo de pergaminho|rolos de pergaminho|peq pap|casa escola
f|tigela de arroz|tigelas de arroz|peq cer com|casa
f|travessa de madeira|travessas de madeira|peq mad|casa
m|pote de chá|potes de chá|peq cer|casa
m|kimono dobrado|kimonos dobrados|peq tec|casa
m|pente de madeira|pentes de madeira|peq mad mini|casa
m|guizo|guizos|peq met mini|casa jardim
f|cortina de contas|cortinas de contas|fixo|casa
m|baú|baús|fixo abr mad|casa ruina
f|gaveta|gavetas|fixo abr mad|casa escola
m|pátio interno|pátios internos|fixo pass pis ilum|casa
f|lamparina|lamparinas|peq luz met|casa ruina
f|mesa de chá|mesas de chá|fixo mad|casa
m|vaso de bonsai|vasos de bonsai|peq cer|casa jardim
m|caminho de pedras|caminhos de pedras|fixo pass pis ped|jardim
m|lago das carpas|lagos das carpas|nat agua ilum|jardim
f|fonte de bambu|fontes de bambu|fixo veg|jardim
f|azaleia|azaleias|nat col veg|jardim
f|lanterna de papel|lanternas de papel|fixo luz pap|jardim rua casa
f|cabaça|cabaças|peq veg|jardim campo
m|regador|regadores|peq met|jardim
f|corda do sino|cordas do sino|peq tec|ruina
m|tapete de palha|tapetes de palha|fixo pis veg|ruina casa
f|oferenda podre|oferendas podres|peq com|ruina
m|selo de papel|selos de papel|peq pap mini|ruina
m|incenso apagado|incensos apagados|peq mini|ruina casa
f|teia de aranha|teias de aranha|nat|ruina mato
f|coluna caída|colunas caídas|fixo sent sub ped|ruina
m|nicho na parede|nichos na parede|fixo ped|ruina
m|caco de vidro|cacos de vidro|peq vid mini|ruina rua
f|agulha de pinheiro|agulhas de pinheiro|peq veg mini|mato
m|cogumelo|cogumelos|nat col veg|mato
m|toco de árvore|tocos de árvore|nat sent veg|mato
f|clareira|clareiras|nat pass pis ilum|mato
f|pedra coberta de líquen|pedras cobertas de líquen|nat ped sent|mato
f|vespa|vespas|ser|mato jardim
m|esquilo|esquilos|ser|mato
f|carteira escolar|carteiras escolares|fixo mad sent|escola
m|quadro-negro|quadros-negros|fixo|escola
m|giz|gizes|peq mini|escola
f|mochila|mochilas|peq tec|escola rua
m|armário de metal|armários de metal|fixo abr met|escola
m|apito|apitos|peq met mini|escola campo
f|bola de borracha|bolas de borracha|peq|escola campo
f|faixa de pano|faixas de pano|peq tec mini dobra|campo escola
m|saco de areia|sacos de areia|fixo tec|campo
f|bandeirinha|bandeirinhas|peq tec|campo
m|balde|baldes|peq met|campo jardim
m|toldo|toldos|fixo tec|rua
f|máquina de bebidas|máquinas de bebidas|fixo met luz|rua
f|bicicleta|bicicletas|fixo met|rua
m|semáforo|semáforos|alto luz met|rua
f|lata vazia|latas vazias|peq met|rua campo
m|panfleto|panfletos|peq pap mini dobra|rua escola
m|guarda-corpo|guarda-corpos|fixo met|rua ruina
f|banca de jornal|bancas de jornal|fixo|rua
m|bueiro|bueiros|fixo met pis|rua
m|copo de barro|copos de barro|peq cer|casa campo
f|colher de pau|colheres de pau|peq mad|casa
m|fogareiro|fogareiros|fixo met|casa
f|chaleira|chaleiras|peq met|casa
m|cesto de vime|cestos de vime|peq veg|casa jardim mato
f|esteira|esteiras|fixo veg pis sent|casa jardim
m|espelho de bronze|espelhos de bronze|peq met|casa
f|caligrafia emoldurada|caligrafias emolduradas|fixo pap|casa
m|tinteiro|tinteiros|peq cer mini|casa escola
f|pedra de amolar|pedras de amolar|peq ped|casa campo
m|novelo de linha|novelos de linha|peq tec mini|casa
m|sapato de madeira|sapatos de madeira|peq mad|casa jardim
m|cabide|cabides|fixo mad|casa escola
f|bacia de cobre|bacias de cobre|peq met|casa
m|pilão|pilões|peq ped|casa
f|ripa solta|ripas soltas|peq mad|ruina casa
m|prego torto|pregos tortos|peq met mini|ruina campo
f|corrente enferrujada|correntes enferrujadas|peq met|ruina
m|degrau quebrado|degraus quebrados|fixo pis mad|ruina
f|tábua podre|tábuas podres|fixo pis mad|ruina
m|banco de pedra|bancos de pedra|fixo sent ped|jardim ruina
m|pinheiro|pinheiros|nat sub veg|mato jardim
f|trepadeira|trepadeiras|nat veg|ruina jardim
f|ameixeira|ameixeiras|nat veg ilum|jardim
m|bebedouro de pássaros|bebedouros de pássaros|fixo ped agua|jardim
f|vara de pescar|varas de pescar|peq mad|jardim mato
m|graveto|gravetos|peq veg mini|mato jardim campo
f|amora|amoras|peq com col mini|mato
f|bota velha|botas velhas|peq tec|mato rua
m|livro de capa dura|livros de capa dura|peq pap|escola casa
f|régua|réguas|peq mad mini|escola
f|lousa|lousas|fixo|escola
m|bebedouro|bebedouros|fixo met agua|escola campo
m|cronômetro|cronômetros|peq met mini|campo escola
m|escudo de treino|escudos de treino|peq mad|campo
f|marca no chão|marcas no chão|fixo pis|campo
m|cartaz rasgado|cartazes rasgados|fixo pap|rua
f|moto estacionada|motos estacionadas|fixo met|rua
m|guarda-sol|guarda-sóis|fixo tec|rua
m|copo de papel|copos de papel|peq pap|rua escola
f|grade de ferro|grades de ferro|fixo met|rua ruina
`;

export const PECAS = {
  abA: ['Com uma pontada de curiosidade', 'Sem pedir licença', 'Ainda meio tonto', 'Quase sem fôlego', 'Com a desculpa de descansar', 'Para passar o tempo', 'Sem saber bem por quê', 'Sem dizer nada', 'Por um momento', 'Distraído', 'De repente', 'Ainda pensativo', 'Mais uma vez', 'Por fim', 'Só então', 'Sem pressa', 'Num impulso', 'Quase rindo', 'Com o rosto sério', 'Meio sonolento', 'De costas para a porta', 'Ainda de pé', 'Sem olhar para ninguém', 'Do nada', 'Por teimosia', 'Por puro tédio', 'Com algum esforço'],
  fic: ['à espera de uma resposta', 'mordendo a bochecha', 'com o coração aos pulos', 'como quem decora um lugar', 'esperando', 'parado ali', 'olhando o nada', 'quieto por um tempo', 'um instante sem se mexer', 'de braços cruzados', 'com a testa franzida', 'em silêncio', 'meio perdido', 'de olhos fechados', 'com a respiração presa', 'escutando', 'imóvel', 'sem graça', 'pensativo', 'atento a qualquer barulho'],
  cq: ['procura uma resposta', 'confere se ainda existe', 'mede o tamanho do mundo', 'não tem outra coisa a fazer', 'guarda um segredo', 'espera um sinal', 'reaprende a usar as mãos', 'pede desculpas a alguém', 'faz isso pela primeira vez', 'tenta lembrar um nome', 'esconde o que sente', 'treina para uma prova'],
  mas: ['ele parou', 'a vontade passou', 'ele esqueceu o que fazia', 'ele mudou de ideia', 'a coragem sumiu', 'achou melhor não', 'o momento passou', 'riu da própria ideia', 'ficou só na intenção', 'deixou para depois'],
  esp: ['ficou um tempo ali', 'deixou o tempo passar', 'esperou que algo acontecesse', 'contou até dez em silêncio', 'respirou até a vontade passar', 'deixou os pensamentos correrem', 'escutou o próprio coração', 'tentou não pensar em nada', 'quase cochilou', 'mediu as próprias forças'],
  cab: ['longe dali', 'numa outra vida', 'no que tinha ouvido de manhã', 'em perguntas sem resposta', 'num rosto que já nem lembrava direito', 'num prédio cinzento de outra cidade', 'no barulho de um trem', 'em contas que não fechavam', 'no cheiro de café requentado', 'numa música que não existia mais ali'],
  porMomento: ['Por um longo momento', 'Durante um tempo', 'Por alguns segundos', 'Enquanto durou', 'Por um instante comprido', 'Pelo tempo de uma respiração'],
  comoSe: ['como se o mundo pudesse esperar', 'como se tivesse todo o tempo', 'como se fosse importante', 'como se ninguém o visse', 'como se aquilo fosse um ritual', 'como se o resto não existisse', 'como se tivesse feito isso a vida toda', 'como se alguém fosse cobrar depois'],
  resto: ['deixou o resto para depois', 'esqueceu o que ia fazer', 'não pensou em mais nada', 'achou que bastava', 'deu o assunto por encerrado', 'fingiu que era normal', 'se deu por satisfeito'],
  sfim: ['e logo sumia', 'quase sem querer', 'sem pressa nenhuma', 'como um aviso', 'e depois mais nada', 'aos pedaços', 'de vez em quando', 'num ritmo preguiçoso', 'e voltava', 'cada vez mais longe'],
  resp: ['respondia', 'se misturava a isso', 'vinha junto', 'ficava por cima', 'cobria tudo', 'chegava atrasado', 'fazia coro'],
  chfim: ['dava vontade de espirrar', 'trazia lembranças que não eram dele', 'deixava o ar mais pesado', 'grudava na roupa', 'enchia o espaço', 'vinha e ia com o vento', 'era a primeira coisa que se notava', 'parecia mais forte perto do chão', 'lembrava outra época', 'subia devagar', 'ficava no fundo da garganta', 'não deixava ninguém esquecer onde estava'],
  lfim: ['tremia de leve', 'se espalhava pelo chão', 'mudava a cada minuto', 'deixava tudo mais quieto', 'mal chegava até o canto', 'desenhava riscos compridos', 'parecia mais velha do que o lugar', 'escorregava pelas paredes'],
  lmud: ['mudou de lugar', 'ficou mais fraca', 'tremeu um pouco', 'se apagou por um segundo', 'voltou mais forte'],
  amfim: ['ninguém parecia notar', 'era o único movimento', 'o resto ficava parado', 'o mundo seguia sem pressa', 'parecia que ia durar para sempre', 'ninguém se importava'],
  dfimPl: ['tinham marcas de outras épocas', 'pareciam esperar alguma coisa', 'estavam ali havia anos', 'chamavam a atenção sem motivo', 'pareciam menores de perto'],
  dfim: ['tinha um arranhão comprido de um lado', 'parecia ter visto muita coisa', 'tinha marcas de mãos pequenas', 'estava ali havia anos', 'ocupava metade da vista', 'chamava a atenção sem motivo', 'parecia esperar alguma coisa', 'guardava marcas de outras épocas', 'tinha um ar de coisa esquecida', 'parecia menor de perto', 'carregava a poeira de muitos invernos'],
  lfim2: ['mal chegava ao chão', 'pintava tudo de outra cor', 'parecia mais fraca do que antes', 'se movia com o vento', 'deixava as sombras compridas'],
  det: ['sem pressa', 'teimosamente', 'como sempre', 'num ritmo que dava sono', 'de tempos em tempos', 'sem razão aparente'],
  par: ['uma lembrança', 'um aviso', 'uma casa antiga', 'o começo de alguma coisa', 'um sonho mal lembrado', 'uma pergunta'],
  pdir: ['pensou ele', 'ele pensou', 'disse a si mesmo', 'repetiu por dentro', 'concluiu sem vontade', 'admitiu, a contragosto', 'lembrou de repente', 'reconheceu', 'disse para si', 'achou, sem dizer nada', 'decidiu ali mesmo'],
  aval: ['Estranho', 'Engraçado', 'Injusto', 'Curioso', 'Ridículo', 'Absurdo', 'Previsível', 'Triste'],
  nin: ['parecia se importar', 'dizia nada', 'fazia nada a respeito', 'achava isso estranho', 'tocava no assunto', 'perguntava o porquê'],
  quaseRiu: ['quase riu de si mesmo', 'sentiu uma saudade boba', 'balançou a cabeça', 'não soube se ria ou não', 'achou tudo muito longe', 'sentiu falta de coisas pequenas'],
  sentimento: ['cansaço', 'pressa', 'saudade', 'raiva', 'curiosidade', 'vergonha', 'teimosia', 'inveja', 'alívio'],
  corpo: ['o peito apertado', 'as mãos frias', 'um nó na garganta', 'o estômago revirar', 'os ombros pesados', 'a nuca arrepiar', 'o rosto esquentar', 'as pernas fracas'],
  adulto: ['teria resolvido isso com uma planilha', 'teria fingido que não era com ele', 'teria pedido demissão', 'teria ligado para alguém', 'teria dormido sobre o assunto', 'teria pedido uma pizza e esquecido'],
  talvezFim: ['Talvez fosse só o sono falando, ou o cansaço de um dia comprido demais.', 'Era cedo para saber, e ninguém naquela casa ia responder por ele.', 'Ninguém ia confirmar, e perguntar seria pior.', 'Melhor não pensar muito, pelo menos até o dia seguinte.', 'Ou talvez fosse só vontade de que fosse assim.'],
  conseguiu: ['não adiantou', 'durou pouco', 'foi inútil', 'a ideia voltou', 'não conseguiu'],
};

export { NOMES_TXT };
