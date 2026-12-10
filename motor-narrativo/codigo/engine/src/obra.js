/**
 * Motor narrativo — v1.6 · A obra: capítulos longos escritos pelo próprio algoritmo (sem IA na prosa).
 *
 * Camadas:
 *   1. Diretor da trama — pontos fixos ("no capítulo 4, a primeira maldição") e restrições (quem não pode morrer);
 *      monta o plano de cada capítulo: 8–12 cenas com tipo, objetivo e o acontecimento central.
 *   2. Simulação por agentes — cada personagem tem metas, traços, energia, ferimentos, o que sabe e relações com
 *      números (afeto, confiança, medo, respeito, rivalidade). As cenas mudam esses números, e os números escolhem
 *      as próximas cenas (ferido → cena de cura; rivalidade alta → confronto; afeto alto → conversa).
 *   3. Escrita por cena — unidades (ação, fala, sentido, interior, luta) tiradas dos bancos do universo.
 *   4. Microplanejamento — quem é quem no texto (nome, "ele", apelido, sujeito oculto), juntar ações do mesmo
 *      sujeito numa frase, conectivos pela relação entre frases, e memória para não repetir frases na obra.
 * Determinístico: mesma ficha + semente = mesma obra.
 */
import { gerador } from './escritor.js';
import { UNIVERSOS } from './universos.js';

const cap = (s) => s.replace(/^(\s*[—"“«]?\s*)(\p{Ll})/u, (m, a, b) => a + b.toUpperCase());
const contar = (t) => (t.match(/[\p{L}\d]+/gu) || []).length;
const ART = (s) => s; // nomes de técnica já vêm com artigo

// ───────────────────────── bancos de frases (escritos para a obra; nada copiado) ─────────────────────────
const TEMPO = ['Na manhã seguinte,', 'Horas depois,', 'Ao entardecer,', 'Naquela noite,', 'Dois dias depois,', 'Pouco antes do amanhecer,', 'Mais tarde,', 'No fim da tarde,', 'Ao meio-dia,', 'Uma semana depois,', 'Três dias se passaram, e', 'Quando o sol já ia alto,', 'Depois do jantar,', 'Logo cedo,'];
const SENTIDOS = {
  som: ['Dava para ouvir {x}.', 'O único som era {x}.', 'Ao longe, vinha {x}.', '{X} enchia o silêncio.', 'De vez em quando, chegava {x}.', 'Por baixo de tudo, havia {x}.'],
  cheiro: ['Havia no ar um cheiro de {x}.', 'O lugar cheirava a {x}.', 'Um cheiro de {x} vinha de algum canto.', 'O ar trazia {x}, fraco e insistente.', 'Tudo ali tinha um fundo de {x}.'],
  luz: ['{X} {desenhava} formas no chão.', 'Tudo ali parecia tingido por {x}.', '{X} mal {deixava} ver o fundo.', '{X} {alongava} as sombras.', 'Os olhos se acostumaram devagar com {x}.'],
  tato: ['Dava para sentir {x}.', '{X} {lembrava} a todos onde estavam.', 'Na pele, só {x}.', '{X} não {deixava} ninguém relaxar.'],
};
/** Contrações do português: em o → no, de a → da, por os → pelos, a o → ao. */
function contrair(t) {
  return t.replace(/\b(em|de|por) (o|a|os|as)\b/g, (m, p, a) => ({ em: 'n', de: 'd', por: 'pel' }[p] + (p === 'por' ? a : a)).replace(/^peloo/, 'pelo'))
    .replace(/\bpel(o|a|os|as)\b/g, 'pel$1').replace(/(^|\s)a o\b/g, '$1ao').replace(/(^|\s)a os\b/g, '$1aos');
}
/** Concordância do verbo com o sujeito (sombras curtas → desenhavam) e contrações (por o → pelo). */
function ajustar(molde, x) {
  const plural = /^(os|as)\s|^\p{L}+s\s|^\p{L}+s$/u.test(x) && !/^(o|a)\s/.test(x);
  let t = molde.replace(/\{(desenhava|deixava|alongava|lembrava)\}/g, (_, v) => (plural ? v.replace(/a$/, 'am') : v));
  t = t.replace('{x}', x).replace('{X}', x.charAt(0).toUpperCase() + x.slice(1));
  return t.replace(/\bpor o\b/g, 'pelo').replace(/\bpor a\b/g, 'pela').replace(/\bpor os\b/g, 'pelos').replace(/\bpor as\b/g, 'pelas').replace(/\bde o\b/g, 'do').replace(/\bde a\b/g, 'da').replace(/\bcom o sol\b/g, 'com o sol');
}
const INTERIOR = {
  despertar: [
    'Na vida anterior, {S} nunca tinha acordado num quarto tão grande.',
    '{S} olhou para as próprias mãos pequenas e precisou de um minuto inteiro para aceitar que eram dele.',
    'As lembranças de outra vida voltavam em pedaços: um apartamento apertado, uma tela acesa de madrugada.',
    '{S} sabia o nome daquele corpo antes de alguém dizê-lo em voz alta.',
    'Era estranho ter cinco anos de idade e trinta anos de memória.',
  ],
  meta: [
    '{S} conhecia aquele mundo de outro jeito: das páginas que tinha lido na vida anterior.',
    'Se a história seguisse o caminho que ele lembrava, muita gente morreria antes do tempo.',
    '{S} anotou mentalmente o que sabia do futuro e o que já tinha mudado.',
    'Cada escolha dele afastava um pouco mais aquele mundo do que estava escrito.',
    'O que ele sabia do futuro era uma vantagem — até o dia em que deixasse de valer.',
  ],
  identidade: [
    'Ninguém podia saber que o herdeiro dos Gojo tinha outra alma.',
    '{S} sorria do jeito que o Gojo sorriria, mas pensava do jeito que ele mesmo pensava.',
    'Às vezes, o corpo reagia antes da cabeça, como se lembrasse de coisas que ele nunca tinha vivido.',
    '{S} se perguntou quanto daquele menino ainda existia ali dentro.',
  ],
  poder: [
    'Os Seis Olhos não davam descanso: cada fio de energia ao redor pedia atenção.',
    '{S} sentia a energia correndo sob a pele como água num cano estreito demais.',
    'Usar o Infinito exigia contas que a cabeça de uma criança mal conseguia fazer.',
    'Quanto mais ele via, mais pesada ficava a cabeça.',
  ],
  medo: [
    '{S} sabia que havia gente disposta a pagar muito pela cabeça dele.',
    'Ser o mais forte não queria dizer ser invencível — não ainda.',
    'O medo veio baixo, quase educado, e se instalou no peito de {S}.',
  ],
  determinacao: [
    'Se aquele mundo ia ter um imperador, seria alguém que soubesse o preço de cada escolha.',
    '{S} decidiu que não seria peça no jogo de ninguém.',
    'Um dia, ele iria além daquele mundo. Primeiro, precisava sobreviver a ele.',
    '{S} prometeu a si mesmo que ninguém que confiasse nele seria deixado para trás.',
  ],
};
const GESTOS = {
  debochado: ['sorriu de canto', 'pôs as mãos atrás da cabeça', 'arqueou uma sobrancelha', 'soltou uma risada curta', 'deu de ombros'],
  severo: ['cruzou os braços', 'franziu a testa', 'esperou em silêncio', 'bateu de leve na mesa'],
  seco: ['desviou o olhar', 'suspirou', 'ficou em silêncio por um momento', 'ajeitou a manga da roupa'],
  calmo: ['inclinou a cabeça', 'sorriu sem mostrar os dentes', 'juntou as mãos diante do corpo'],
  frio: ['não mudou de expressão', 'girou a lâmina entre os dedos', 'mediu a distância com os olhos'],
  formal: ['fez uma reverência curta', 'ajeitou o quimono', 'pigarreou antes de falar'],
};
/** Falas combinatórias: molde do ato × proposição do tema da cena (escrito para esta obra, sem citar a original). */
const PROPS = {
  cla: ['o conselho decide tudo por mim', 'os anciãos têm medo do que eu posso fazer', 'o clã precisa de um herdeiro obediente', 'alguém dentro desta casa vende informações', 'a tradição vale mais que as pessoas', 'meu nome pesa mais do que eu', 'as regras daqui foram feitas para proteger os velhos', 'ninguém nesta casa diz o que pensa', 'cada reunião do conselho é uma armadilha', 'o herdeiro não pode errar nunca'],
  poder: ['o Infinito tem um limite', 'os Seis Olhos enxergam mais do que deviam', 'controle vem antes de força', 'a energia amaldiçoada cansa como qualquer músculo', 'nenhuma técnica é perfeita', 'força demais assusta até os aliados', 'eu ainda não sei até onde consigo ir', 'cada erro no treino é um erro a menos na luta', 'talento sem disciplina não dura', 'a parte difícil é parar na hora certa'],
  perigo: ['tem gente pagando pela minha cabeça', 'aquela maldição não apareceu por acaso', 'alguém está nos observando', 'o próximo ataque vai ser pior', 'o homem daquela noite ainda está por perto', 'as maldições estão ficando mais fortes', 'quem mandou aquele homem conhece esta casa', 'um erro agora custa caro', 'o perigo vem de onde ninguém olha', 'a noite é a hora preferida deles'],
  futuro: ['as coisas podem ser diferentes', 'um dia ninguém vai mandar na gente', 'dá para construir algo melhor', 'o mundo é maior do que este clã', 'existe alguma coisa além deste mundo', 'quem é forte devia proteger, não mandar', 'dá para mudar as regras se alguém tiver coragem', 'o lugar certo para nós ainda não existe'],
  amizade: ['ninguém precisa enfrentar isso sozinho', 'a gente se vira melhor junto', 'eu confio em você mais do que deveria', 'você merece mais do que essa vida', 'rir de vez em quando também é treino', 'um dia ruim não define ninguém', 'ter alguém por perto muda tudo', 'pedir ajuda não é fraqueza', 'ninguém aqui está sozinho de verdade', 'cansaço também é sinal de que a gente tentou', 'dá para errar e continuar', 'tem gente que se importa, mesmo calada', 'até os mais fortes precisam de descanso', 'um doce resolve metade dos problemas', 'a gente ainda tem tempo', 'amanhã pode ser melhor'],
};
const MOLDES = {
  perguntar: ['Você acha mesmo que {p}?', 'Desde quando {p}?', 'E se {p}?', 'Quem te disse que {p}?', 'Você também percebeu que {p}?', 'Ninguém mais acha que {p}?', 'Por que todo mundo finge que não {p}?'],
  revelar: ['Eu sei que {p}.', 'O problema é que {p}.', 'Ninguém fala, mas {p}.', 'Acontece que {p}.', 'Pensa comigo: {p}.', 'Eu percebi uma coisa: {p}.'],
  recusar: ['Eu sei que {p}, mas a resposta continua sendo não.', 'Mesmo sabendo que {p}, eu não vou mudar de ideia.', 'Não me importa se {p}.'],
  avisar: ['Cuidado: {p}.', 'Não esqueça que {p}.', 'Lembre-se de que {p}.', 'Fique atento, porque {p}.'],
  confortar: ['Mesmo sabendo que {p}, lembra que você não está sozinho.', 'Eu sei que {p}. Mas hoje você foi bem.', 'Respira. Eu sei que {p}, mas a gente dá um jeito.'],
  provocar: ['Vai me dizer que {p}?', 'Engraçado: {p}, e mesmo assim aqui estamos.', 'Todo mundo sabe que {p}. Até você.'],
  prometer: ['Eu sei que {p}, e mesmo assim vou dar um jeito.', 'Pode apostar: mesmo sabendo que {p}, eu não recuo.'],
  brincar: ['Se {p}, eu vou precisar de mais doce.', 'Tá, {p}. Alguém anota isso.', 'Então {p}? Que novidade.'],
  ordenar: ['Escute bem: {p}. Aja de acordo.', 'Não discuta. {P}.'],
  agradecer: ['Valeu. Eu sei que {p}, e mesmo assim você ficou.', 'Obrigado por lembrar que {p}.', 'Precisava ouvir isso: {p}.', 'Fico te devendo essa. No fundo, {p}.'],
};
const TEMA_CENA = { politica: 'cla', segredo: 'cla', treino: 'poder', percepcao: 'poder', ameaca: 'perigo', luta: 'perigo', investigacao: 'perigo', proposta: 'futuro', alianca: 'futuro', decisao: 'futuro', portal: 'futuro', conversa: 'amizade', pausa: 'amizade', cura: 'amizade' };
const GESTO_COMB = { v: ['olhou para', 'desviou os olhos para', 'apontou com o queixo para', 'se virou para'], o: ['a janela', 'o chão', 'as próprias mãos', 'a porta', 'o teto', 'a xícara esquecida', 'o jardim lá fora', 'a sombra no canto'] };
/** Falas por voz e por ato de fala. {A} = com quem fala. */
const FALAS = {
  debochado: {
    provocar: ['Só isso? Eu esperava pelo menos um aquecimento.', 'Você treinou a semana inteira pra isso?', 'Relaxa, eu nem comecei.', 'Tenta de novo. Dessa vez, com vontade.'],
    perguntar: ['E aí, {A}, alguém vai me explicar o que está acontecendo?', 'Isso é um teste ou vocês só gostam de drama?', 'Quanto tempo a gente tem antes de dar tudo errado?'],
    prometer: ['Eu resolvo. Sempre resolvo.', 'Ninguém encosta em quem está comigo.', 'Pode deixar. Dessa vez eu fico.'],
    recusar: ['Não. E não adianta pedir com essa cara.', 'Passo. Tenho coisa melhor pra fazer.', 'Hoje não, {A}.'],
    brincar: ['Se eu ficar mais bonito, vou precisar de um segundo Infinito só pra afastar os fãs.', 'Alguém trouxe doce? Eu luto melhor com açúcar.', 'Calma, {A}. Ruga cedo não combina com você.'],
    confortar: ['Ei. Respira. Eu estou aqui.', 'Ninguém vai te machucar enquanto eu estiver olhando.', 'Você foi bem, {A}. Melhor do que eu esperava.'],
    ameacar: ['Dá mais um passo e você descobre o que é distância de verdade.', 'Eu sou paciente. Até não ser mais.'],
    revelar: ['Eu sei mais do que pareço saber, {A}.', 'Tem coisa nesse mundo que eu já vi acontecer — e não vou deixar repetir.'],
    agradecer: ['Valeu, {A}. Fico te devendo uma.', 'Obrigado. Sério.'],
  },
  severo: {
    ordenar: ['De novo. Até sair certo.', 'Postura. O resto vem depois.', 'Ninguém sai daqui antes de acertar dez seguidas.'],
    perguntar: ['Você sabe o que está pedindo, {A}?', 'Por que você luta?', 'Quanto da sua força você controla de verdade?'],
    recusar: ['Não. Você ainda não está pronto.', 'Isso não está em discussão.'],
    confortar: ['Errar faz parte. Desistir, não.', 'Você está melhor do que ontem. Isso basta por hoje.'],
    avisar: ['Força sem controle é só destruição.', 'Lá fora, ninguém vai esperar você ficar pronto.'],
  },
  seco: {
    perguntar: ['Você está machucado ou só fazendo cena?', 'Vai me contar o que aconteceu ou eu adivinho?', 'Precisa mesmo fazer tudo sozinho?'],
    recusar: ['Não vou fingir que isso foi uma boa ideia.', 'Nem pensar.'],
    confortar: ['Fica quieto e deixa eu terminar o curativo.', 'Você vai ficar bem. Chato, mas bem.'],
    provocar: ['Alguém aqui precisa crescer, e não sou eu.', 'Impressionante. Agora tenta sem se exibir.'],
    agradecer: ['Tá. Obrigado.', 'Eu não ia conseguir sozinho.'],
  },
  calmo: {
    perguntar: ['Você nunca se perguntou por que protege quem não te protege, {A}?', 'O que um mundo desses fez por você?'],
    prometer: ['Venha comigo, e ninguém vai mandar em você outra vez.', 'Eu posso te mostrar um caminho diferente.'],
    ameacar: ['Seria uma pena ter que convencer você de outro jeito.', 'Toda paciência tem fim, {A}.'],
    revelar: ['Os anciãos têm medo de você. Sempre tiveram.', 'Há mais gente querendo sua cabeça do que você imagina.'],
  },
  frio: {
    ameacar: ['Nada pessoal. É trabalho.', 'Já matei feiticeiros mais velhos que você.', 'O contrato diz a cabeça. O resto é opcional.'],
    provocar: ['Os Seis Olhos não veem tudo, garoto.', 'Você depende demais do que nasceu com você.'],
    recusar: ['Não negocio com o alvo.'],
  },
  formal: {
    ordenar: ['O herdeiro fará o que o conselho decidir.', 'Retire-se. Este assunto é dos mais velhos.'],
    avisar: ['O clã inteiro depende do senhor, jovem mestre.', 'Há olhos sobre esta casa. Muitos olhos.'],
    perguntar: ['O jovem mestre está se sentindo bem?', 'Posso saber onde o senhor esteve?'],
  },
};
const DICENDI = { provocar: ['provocou', 'disse', 'zombou'], perguntar: ['perguntou', 'quis saber'], prometer: ['prometeu', 'garantiu'], recusar: ['respondeu', 'retrucou'], brincar: ['brincou', 'disse'], confortar: ['disse', 'murmurou'], ameacar: ['avisou', 'disse em voz baixa', 'rosnou'], revelar: ['contou', 'admitiu'], agradecer: ['disse', 'murmurou'], ordenar: ['ordenou', 'mandou'], avisar: ['avisou', 'lembrou'] };
const ACOES = {
  treinoG: ['tentou fazer uma pedrinha parar no ar', 'segurou a respiração para medir a energia', 'contou até cem com o Infinito ligado', 'sentiu as pernas tremerem', 'esfregou os olhos cansados', 'riu do próprio erro', 'mudou o ângulo dos braços', 'mirou num tronco do outro lado do campo', 'sentou para recuperar o fôlego', 'apertou os punhos até os dedos doerem', 'concentrou a energia nas palmas das mãos', 'respirou devagar, contando as batidas do coração', 'tentou manter o Infinito ativo por mais alguns segundos', 'errou o alvo por um palmo', 'caiu sentado na terra', 'levantou sem reclamar', 'limpou o suor da testa com o antebraço', 'repetiu o movimento mais uma vez', 'fechou os olhos para enxergar melhor com os Seis Olhos', 'sentiu a energia escapar entre os dedos', 'firmou os pés no chão', 'ignorou a dor nos braços'],
  treinoM: ['jogou uma pedra sem aviso', 'apontou para o alvo seguinte', 'anotou algo num caderninho', 'mandou recomeçar com um gesto', 'ficou de costas, ouvindo', 'ajustou o cronômetro', 'cruzou os braços', 'corrigiu a postura dele com um toque no ombro', 'marcou outro alvo no chão', 'observou em silêncio', 'contou os segundos em voz baixa', 'balançou a cabeça devagar'],
  investiga: ['examinou as marcas na parede', 'seguiu um rastro fraco de energia', 'encontrou um talismã partido ao meio', 'agachou para tocar o chão', 'contou as pegadas que entravam e não saíam', 'percebeu que a energia ali era antiga', 'afastou uma cortina de teias', 'iluminou um canto escuro', 'achou um selo de papel queimado nas bordas', 'notou que os pássaros evitavam aquele lugar', 'encostou a mão numa coluna gelada', 'reconheceu o cheiro de uma maldição recente', 'abriu uma porta emperrada com o ombro', 'desceu uma escada estreita', 'parou diante de um altar rachado', 'encontrou arranhões fundos no assoalho', 'recolheu um amuleto esquecido', 'olhou para cima e viu marcas no teto', 'ouviu algo se mexer atrás da parede', 'guardou no bolso um fragmento de osso'],
  viagem: ['pegou o atalho pelo bosque', 'foi até a plataforma vazia esperar o trem', 'contou as lanternas da rua', 'pulou um muro baixo', 'seguiu o rio por um bom tempo', 'dormiu um pouco no banco de trás', 'acenou para um vendedor de rua', 'subiu a ladeira sem diminuir o passo', 'atravessou o portão principal', 'seguiu pela estrada de terra', 'subiu os degraus de pedra', 'desceu do carro sem esperar ninguém', 'cruzou a ponte de madeira', 'parou para olhar o caminho de volta'],
  defesa: ['girou o corpo e o golpe pegou só o ar', 'escorregou por baixo do braço do inimigo', 'usou uma pilastra como escudo', 'recuou três passos de uma vez', 'pulou por cima da lâmina', 'se jogou atrás de uma pedra', 'desviou para o lado no último instante', 'rolou pelo chão e voltou de pé', 'bloqueou com o antebraço', 'saltou para trás', 'abaixou a cabeça, e o golpe passou raspando'],
  pausa: ['dividiu um bolinho com o gato da casa', 'deitou de costas para ver as nuvens', 'brincou com a água do lago', 'fingiu dormir para não ser chamado', 'contou as rachaduras do teto', 'mastigou um doce devagar', 'equilibrou uma xícara na cabeça', 'tomou um gole de chá', 'abriu um pacote de doces', 'deitou de costas no tatame', 'olhou o céu pela janela', 'esticou as pernas', 'rabiscou alguma coisa num caderno'],
};
const TERRENO = { coberto: ['Uma parede inteira desabou atrás deles.', 'Vigas do teto caíram numa chuva de poeira.', 'As portas de papel se rasgaram com o impacto.'], natural: ['Dois troncos tombaram com um estalo seco.', 'O chão se abriu numa fenda comprida.', 'Folhas e terra subiram como uma onda.'], aberto: ['O chão rachou em linhas finas.', 'Uma nuvem de poeira cobriu tudo.', 'O impacto ecoou longe.'] };

// ───────────────────────── bancos combinatórios (v1.6): partes que se combinam sem repetir ─────────────────────────
/** Pensamentos montados: [abertura] + sujeito + verbo da mente + objeto. */
const MENTE = {
  aberturas: ['', '', '', '', '', 'Por um instante,', 'Naquele momento,', 'Quase sem querer,', 'Antes de dormir,', 'Pela décima vez,', 'Sem querer,', 'Mais uma vez,', 'No fundo,', 'Em silêncio,', 'Enquanto isso,', 'Por algum motivo,', 'De novo,'],
  verbos: ['ficou remoendo', 'deixou a mente voltar para', 'repassou na cabeça', 'pesou mais uma vez', 'teve medo de esquecer', 'guardou para si', 'pensou em', 'lembrou de', 'voltou a pensar em', 'não conseguia esquecer', 'tentou não pensar em', 'se pegou pensando em', 'comparou tudo com', 'fez as contas sobre'],
  objetos: {
    despertar: ['a vida que tinha deixado para trás', 'o apartamento apertado da outra vida', 'o barulho do trânsito que não existia mais', 'o próprio nome antigo, que ninguém ali conhecia', 'a última noite antes de acordar naquele corpo', 'as mãos pequenas demais para as lembranças que carregavam', 'o rosto que via no espelho e ainda não reconhecia', 'o cheiro de café que nunca mais sentiria igual'],
    meta: ['o futuro que conhecia das páginas', 'as mortes que ainda podiam ser evitadas', 'o dia em que a história começaria de verdade', 'os nomes que ainda iam aparecer', 'cada desvio que já tinha causado', 'o que mudaria se ele falasse demais', 'a ordem dos acontecimentos que lembrava', 'quem ainda nem tinha nascido naquele mundo'],
    identidade: ['o menino que existia antes dele', 'o jeito certo de sorrir como um Gojo', 'as perguntas que os anciãos faziam baixo', 'o segredo que não podia contar a ninguém', 'o quanto já se parecia com aquele corpo', 'a voz que às vezes saía mais infantil do que queria', 'os hábitos que o corpo trazia sem pedir licença'],
    poder: ['o peso dos Seis Olhos atrás da testa', 'a energia que corria rápido demais', 'a matemática do Infinito', 'o limite que ainda não conhecia', 'o cansaço que vinha depois de cada técnica', 'a distância entre ver e controlar', 'o que faria quando fosse adulto'],
    medo: ['os assassinos que o clã mencionava aos sussurros', 'o preço que tinham posto na cabeça dele', 'o que aconteceria se falhasse uma vez só', 'os olhos que o seguiam pelos corredores', 'as sombras que pareciam se mexer à noite'],
    determinacao: ['o império que ainda não tinha nome', 'as pessoas que queria proteger', 'o mundo além daquele mundo', 'o dia em que ninguém mandaria nele', 'o tipo de líder que não queria ser', 'a promessa que tinha feito a si mesmo'],
  },
};
/** Ações montadas: predicado + modo opcional + cauda opcional. */
const MODOS = ['', '', '', '', '', '', 'devagar', 'sem pressa', 'com cuidado', 'de repente', 'em silêncio', 'quase sem perceber', 'de novo', 'com atenção'];
const CAUDAS = ['', '', '', '', '', '', '', '', '', '', '', '', 'sem tirar os olhos do chão', 'enquanto contava mentalmente', 'como se ninguém estivesse olhando', 'com um suspiro', 'sem dizer nada', 'com o coração acelerado', 'antes que alguém percebesse', 'mordendo o lábio', 'quase rindo de si mesmo', 'com a testa franzida', 'sem pensar muito', 'meio distraído', 'com as orelhas atentas', 'prendendo a respiração', 'com uma calma estranha', 'fingindo que não era nada', 'ainda meio sonolento'];
/** Falas montadas: abertura + núcleo (o núcleo vem das listas de FALAS). */
const ABERTURAS_FALA = {
  debochado: ['', '', 'Ei,', 'Olha só,', 'Sério?', 'Fala sério,', 'Hum.', 'Tá bom.', 'Espera aí,', 'Nossa,', 'Pronto,', 'Escuta só,'],
  severo: ['', '', 'Escute.', 'Atenção.', 'Muito bem.'],
  seco: ['', '', 'Olha,', 'Tá.', 'Hum.'],
  calmo: ['', '', 'Veja,', 'Pense bem,', 'Sabe,'],
  frio: ['', '', 'Escuta,', 'Garoto,'],
  formal: ['', '', 'Jovem mestre,', 'Com todo o respeito,', 'Perdão,'],
};

// ───────────────────────── diretor da trama ─────────────────────────
/** Plano padrão do piloto (10 capítulos). Cada capítulo tem o acontecimento central e o tom. */
export const PILOTO_JUJUTSU = [
  { titulo: 'O menino que acordou duas vezes', central: 'despertar', cenas: ['interior', 'conversa', 'percepcao', 'pausa', 'politica', 'interior', 'conversa', 'investigacao', 'interior'] },
  { titulo: 'Seis Olhos', central: 'percepcao', cenas: ['conversa', 'percepcao', 'treino', 'interior', 'pausa', 'investigacao', 'percepcao', 'conversa', 'interior'] },
  { titulo: 'A distância que não acaba', central: 'treino', cenas: ['viagem', 'treino', 'conversa', 'treino', 'pausa', 'treino', 'interior', 'conversa', 'treino'] },
  { titulo: 'A primeira maldição', central: 'luta', contra: 'inimigo', cenas: ['investigacao', 'viagem', 'investigacao', 'luta', 'cura', 'conversa', 'interior', 'pausa', 'interior'] },
  { titulo: 'O conselho dos anciãos', central: 'politica', cenas: ['politica', 'interior', 'conversa', 'politica', 'pausa', 'segredo', 'interior', 'conversa', 'politica'] },
  { titulo: 'Sombras novas', central: 'alianca', com: 'B2', cenas: ['viagem', 'conversa', 'investigacao', 'conversa', 'treino', 'pausa', 'conversa', 'interior', 'alianca'] },
  { titulo: 'O contrato', central: 'ameaca', contra: 'A2', cenas: ['politica', 'investigacao', 'ameaca', 'interior', 'treino', 'conversa', 'pausa', 'investigacao', 'ameaca'] },
  { titulo: 'O homem sem energia', central: 'luta', contra: 'A2', cenas: ['viagem', 'investigacao', 'luta', 'interior', 'luta', 'cura', 'interior', 'conversa', 'interior'] },
  { titulo: 'Depois da queda', central: 'cura', cenas: ['cura', 'interior', 'conversa', 'pausa', 'treino', 'conversa', 'interior', 'treino', 'conversa'] },
  { titulo: 'A proposta do monge', central: 'proposta', contra: 'A', cenas: ['viagem', 'conversa', 'proposta', 'interior', 'conversa', 'pausa', 'interior', 'decisao', 'portal'] },
];

// ───────────────────────── escritor ─────────────────────────
/**
 * Escreve uma obra (vários capítulos longos) num universo.
 * @param opcoes { universo: 'jujutsu', capitulos: 1–100, palavras: 5000, semente, plano?: [...],
 *   fixos?: [{capitulo, central, contra, cenas}], protegidos?: ['G', ...] (não se ferem) }
 * Além do plano escrito, o diretor estende a obra em arcos de 5 capítulos (treino → investigação → luta → conversa → política/aliança).
 */
export function escreverObra(opcoes = {}) {
  const U = UNIVERSOS[opcoes.universo || 'jujutsu'];
  const rnd = gerador(String(opcoes.semente ?? 'obra') + '|obra');
  const alvoPalavras = Math.max(1000, Math.min(12000, Number(opcoes.palavras) || 5000));
  const plano = JSON.parse(JSON.stringify(opcoes.plano || PILOTO_JUJUTSU));
  const nCap = Math.max(1, Math.min(100, Number(opcoes.capitulos) || plano.length));
  // diretor: estende o plano em arcos quando a obra passa do piloto
  const rndD = gerador(String(opcoes.semente ?? 'obra') + '|diretor');
  const ARCO = [
    { central: 'treino', titulos: ['Mais rápido que ontem', 'O limite do Infinito', 'Disciplina'], cenas: ['treino', 'interior', 'conversa', 'treino', 'pausa', 'treino', 'interior', 'conversa', 'treino'] },
    { central: 'investigacao', titulos: ['Rastros', 'O que o templo escondia', 'Perguntas sem dono'], cenas: ['viagem', 'investigacao', 'percepcao', 'investigacao', 'interior', 'conversa', 'investigacao', 'pausa', 'interior'] },
    { central: 'luta', contra: 'inimigo', titulos: ['Noite de maldições', 'Mais uma sombra', 'Sem plateia'], cenas: ['investigacao', 'viagem', 'luta', 'cura', 'interior', 'conversa', 'pausa', 'luta', 'interior'] },
    { central: 'conversa', titulos: ['O que não se diz', 'Doces e segredos', 'Uma tarde comum'], cenas: ['pausa', 'conversa', 'interior', 'conversa', 'pausa', 'conversa', 'interior', 'conversa', 'interior'] },
    { central: 'politica', titulos: ['A sala dos velhos', 'Herdeiro', 'Peças no tabuleiro'], cenas: ['politica', 'interior', 'segredo', 'conversa', 'politica', 'pausa', 'interior', 'conversa', 'decisao'] },
  ];
  const base = plano.length;
  for (let c = base; c < nCap; c++) {
    const k = c - base;
    const a = ARCO[k % ARCO.length];
    const volta = Math.floor(k / ARCO.length);
    const cenas = [...a.cenas];
    for (let i = cenas.length - 1; i > 0; i--) { const j = Math.floor(rndD() * (i + 1)); [cenas[i], cenas[j]] = [cenas[j], cenas[i]]; }
    plano.push({ titulo: a.titulos[volta % a.titulos.length] + (volta >= a.titulos.length ? ` ${Math.floor(volta / a.titulos.length) + 1}` : ''), central: a.central, contra: a.contra, cenas });
  }
  for (const f of opcoes.fixos || []) if (plano[f.capitulo - 1]) Object.assign(plano[f.capitulo - 1], f);
  const protegidos = new Set(opcoes.protegidos || []);

  // agentes
  const P = {};
  for (const p of U.elenco) P[p.id] = { ...p, energia: 100, ferido: false, vivo: true, saber: new Set(), rel: {} };
  const rel = (a, b) => (P[a].rel[b] ||= { afeto: 0, confianca: 0, medo: 0, respeito: 0, rivalidade: 0 });
  const mudarRel = (a, b, campo, d, cap0, causa) => { const r = rel(a, b); const antes = r[campo]; r[campo] = Math.max(-10, Math.min(10, r[campo] + d)); registro.push({ capitulo: cap0, entidade: P[a].nome, componente: `relação com ${P[b].nome} · ${campo}`, antes, depois: r[campo], causa }); };
  const registro = [];
  const usadas = new Map(); // frase → capítulo em que apareceu por último
  const JANELA = 12; // a mesma frase não volta antes de 12 capítulos
  const usoMolde = new Map();
  /** Escolhe de uma lista evitando o que já foi usado (memória da obra inteira). */
  const escolher = (lst, chave) => {
    const k = (x) => chave + '|' + x;
    const livres = lst.filter((x) => !usoMolde.has(k(x)));
    const pool = livres.length ? livres : [...lst].sort((a, b) => usoMolde.get(k(a)) - usoMolde.get(k(b))).slice(0, Math.max(1, Math.ceil(lst.length / 2)));
    const x = pool[Math.floor(rnd() * pool.length)];
    usoMolde.set(k(x), (usoMolde.get(k(x)) || 0) + 1);
    return x;
  };

  const capitulos = [];
  let local = U.lugares[0];
  for (let c = 0; c < nCap; c++) {
    const pc = plano[c];
    P.G.energia = P.G.ferido ? 60 : 100; // entre capítulos, descanso
    const frases = [];
    let palavras = 0;
    const ctx = { ultimo: null, mencoes: {}, penultimoOutros: [] };
    // ── microplanejamento: como se refere a cada um
    const ref = (id, inicio) => {
      const p = P[id];
      ctx.mencoes[id] = (ctx.mencoes[id] || 0) + 1;
      const outroMesmoGenero = ctx.penultimoOutros.some((o) => o !== id && P[o]?.genero === p.genero);
      let r;
      if (ctx.ultimo === id && !outroMesmoGenero && rnd() < 0.45) r = '';
      else if (ctx.ultimo === id && !outroMesmoGenero) r = p.genero === 'f' ? 'ela' : 'ele';
      else if (ctx.mencoes[id] > 2 && p.apelidos?.length && rnd() < 0.22) r = escolher(p.apelidos, 'ap' + id);
      else r = p.nome;
      ctx.penultimoOutros = [id];
      ctx.ultimo = id;
      return r;
    };
    const frase = (t, meta = {}) => {
      t = cap(contrair(t.replace(/\s+/g, ' ').replace(/\s([,.;:!?])/g, '$1').replace(/,\./g, '.').trim()));
      if (!t) return false;
      if (usadas.has(t) && c - usadas.get(t) < JANELA) return false; // nem no capítulo nem nos 12 anteriores
      usadas.set(t, c);
      frases.push({ texto: t, ...meta });
      palavras += contar(t);
      return true;
    };
    /** Tenta até 6 variações até achar uma frase nova. */
    const tentar = (fazer) => { for (let k = 0; k < 6; k++) if (fazer()) return true; return false; };
    /** Ação: sujeito + 1 a 3 predicados (agregação) + modo e cauda opcionais. */
    const predCap = new Set();
    const acao = (id, preds0, conectivo = '') => {
      // no mesmo capítulo, o mesmo gesto não se repete (só ações curtas de combate podem voltar)
      const preds = preds0.filter((x) => !predCap.has(x) || ctx.cena === 'luta');
      if (!preds.length) return false;
      return tentar(() => {
      const ctx0 = { ...ctx, mencoes: { ...ctx.mencoes } };
      let s = ref(id);
      if (!s && !conectivo) s = P[id].genero === 'f' ? 'ela' : 'ele'; // sujeito nulo só depois de conectivo
      const unicos = [...new Set(preds)];
      const lista = unicos.length === 1 ? unicos[0] : unicos.slice(0, -1).join(', ') + ' e ' + unicos[unicos.length - 1];
      const modo = unicos.length === 1 && ctx.cena !== 'luta' && !/\b(e|com|de novo|devagar|instante|raspando|força)\b/.test(unicos[0]) ? escolher(MODOS, 'modo') : '';
      const cauda = modo ? '' : escolher(CAUDAS, 'cauda');
      const ok = frase(`${conectivo ? conectivo + ' ' : ''}${s ? s + ' ' : ''}${lista}${modo ? ' ' + modo : ''}${cauda ? ', ' + cauda : ''}.`, { tipo: 'acao', quem: id });
      if (!ok) Object.assign(ctx, ctx0);
      else for (const x of unicos) predCap.add(x);
      return ok;
    });
    };
    const falar = (id, ato, com) => tentar(() => {
      const voz = FALAS[P[id].voz] || FALAS.debochado;
      const atos = voz[ato] ? ato : Object.keys(voz)[0];
      const tema = ctx.tema || 'amizade';
      const usarComb = MOLDES[ato] && rnd() < 0.6;
      let nucleo;
      if (usarComb) { const pr = escolher(PROPS[tema], 'pr' + tema); nucleo = escolher(MOLDES[ato], 'mol' + ato).replace('{p}', pr).replace('{P}', pr.charAt(0).toUpperCase() + pr.slice(1)); }
      else nucleo = escolher(voz[atos], 'fala' + id + atos).replace('{A}', com ? P[com].nome : '');
      nucleo = nucleo.replace(/,\s*([,.?!])/g, '$1').replace(/\s+([,.?!])/g, '$1');
      const ab = escolher(ABERTURAS_FALA[P[id].voz] || [''], 'abf' + id);
      const linha = ab ? (/,$/.test(ab) ? `${ab} ${nucleo.charAt(0).toLowerCase()}${nucleo.slice(1)}` : `${ab} ${nucleo}`) : nucleo;
      const verbo = escolher(DICENDI[atos] || ['disse'], 'dic' + atos);
      const s = P[id].nome; // em fala, o nome evita ambiguidade
      ctx.ultimo = id; ctx.penultimoOutros = [id];
      // pontuação de diálogo: "— Relaxa, eu nem comecei — disse Gojo." (o ponto final sai antes do travessão)
      const semPonto = linha.replace(/\.$/, '');
      const prev = frases[frases.length - 1];
      const r0 = rnd();
      // alternância a dois: depois da fala do outro, a linha pode vir sem atribuição
      if (prev?.tipo === 'fala' && prev.quem === com && ctx.falaAnterior === id && r0 < 0.35) return frase(`— ${linha}`, { tipo: 'fala', quem: id, ato: atos });
      ctx.falaAnterior = id;
      if (r0 < 0.65) return frase(`— ${semPonto} — ${verbo} ${s}.`, { tipo: 'fala', quem: id, ato: atos });
      const gesto = rnd() < 0.5 ? escolher(GESTOS[P[id].voz] || GESTOS.calmo, 'g' + id) : `${escolher(GESTO_COMB.v, 'gv')} ${escolher(GESTO_COMB.o, 'go')}`;
      return frase(`${s} ${gesto}. — ${linha}`, { tipo: 'fala', quem: id, ato: atos });
    });
    const sentir = (lugar) => tentar(() => {
      const sentido = escolher(['som', 'cheiro', 'luz', 'tato'], 'sent');
      const x = escolher(lugar[sentido], 'sx' + lugar.nome + sentido);
      const molde = escolher(SENTIDOS[sentido], 'sm' + sentido);
      return frase(ajustar(molde, x), { tipo: 'descricao' });
    });
    const TEMA_PROP = { meta: 'futuro', determinacao: 'futuro', medo: 'perigo', poder: 'poder', identidade: 'cla', despertar: 'futuro' };
    const pensar = (tema) => tentar(() => {
      // pergunta interior / juízo, com a proposição do tema (varia a forma do pensamento)
      if (rnd() < 0.25 && TEMA_PROP[tema]) {
        const pr = escolher(PROPS[TEMA_PROP[tema]], 'pr' + TEMA_PROP[tema]);
        const f = escolher(['E se {p}?', 'Talvez {p}. Talvez não.', 'Era difícil admitir, mas {p}.', 'Uma ideia não o deixava em paz: {p}.', 'Ninguém dizia em voz alta, mas {p}.', 'Ele tinha quase certeza de que {p}.', 'O pior era saber que {p}.'], 'pint');
        ctx.ultimo = 'G';
        return frase(f.replace('{p}', pr), { tipo: 'interior', quem: 'G' });
      }
      const s = ref('G');
      if (rnd() < 0.55 && MENTE.objetos[tema]) {
        const ab = escolher(MENTE.aberturas, 'mab');
        const t = `${ab ? ab + ' ' : ''}${s || 'ele'} ${escolher(MENTE.verbos, 'mv')} ${escolher(MENTE.objetos[tema], 'mo' + tema)}.`;
        return frase(t, { tipo: 'interior', quem: 'G' });
      }
      const t = escolher(INTERIOR[tema], 'int' + tema);
      return frase(t.replace('{S}', s || 'ele'), { tipo: 'interior', quem: 'G' });
    });
    const abrirCena = (k, lugar, tipo) => {
      ctx.ultimo = null;
      const tr = k === 0 ? '' : escolher(TEMPO, 'tempo');
      const novoLugar = lugar.nome !== local.nome;
      local = lugar;
      if (tr) frase(`${tr} ${novoLugar ? `${ref('G')} estava ${/clã|mansão|cidade|floresta/.test(lugar.nome) ? 'na' : 'no'} ${lugar.nome}` : escolher(['o dia parecia comprido demais', 'nada parecia ter mudado', 'o ar estava pesado', 'o vento tinha mudado de direção', 'tudo ficou em silêncio por um momento', 'o tempo parecia andar devagar'], 'trx')}.`, { tipo: 'transicao', cena: tipo });
      else { const art = /clã|mansão|cidade|floresta/.test(lugar.nome) ? 'na' : 'no'; tentar(() => { ctx.ultimo = null; const para = art === 'na' ? 'para a' : 'para o'; return frase(`${escolher([`${P.G.nome} estava ${art}`, `No fim da tarde, ${P.G.nome} estava ${art}`, `Logo cedo, ${P.G.nome} seguiu ${para}`, `${P.G.nome} passou a manhã ${art}`, `Depois do almoço, ${P.G.nome} foi ${para}`, `Naquele dia, ${P.G.nome} tinha ido ${para}`], 'ab0')} ${lugar.nome}.`, { tipo: 'transicao', cena: tipo }); }); ctx.ultimo = 'G'; ctx.penultimoOutros = ['G']; }
      sentir(lugar);
      if (rnd() < 0.6) sentir(lugar);
    };
    // ── cenas: cada tipo gera unidades até o alvo de palavras da cena
    const lugarPara = (tipo) => {
      const L = U.lugares;
      const por = { interior: ['mansão do clã Gojo', 'jardim de pedras'], treino: ['campo de treino', 'jardim de pedras'], luta: ['templo abandonado', 'floresta de bambu', 'túnel abandonado', 'cidade baixa'], investigacao: ['templo abandonado', 'túnel abandonado', 'cidade baixa', 'floresta de bambu'], politica: ['mansão do clã Gojo'], cura: ['colégio jujutsu', 'mansão do clã Gojo'], viagem: ['floresta de bambu', 'cidade baixa', 'jardim de pedras'], pausa: ['mansão do clã Gojo', 'jardim de pedras', 'colégio jujutsu'], conversa: ['jardim de pedras', 'colégio jujutsu', 'mansão do clã Gojo'], percepcao: ['jardim de pedras', 'mansão do clã Gojo'] };
      const nomes = por[tipo] || L.map((l) => l.nome);
      return L.find((l) => l.nome === escolher(nomes, 'lug' + tipo)) || L[0];
    };
    const outroDe = (tipo) => (tipo === 'treino' ? 'M' : tipo === 'cura' ? 'B' : tipo === 'politica' ? 'X' : tipo === 'alianca' ? (pc.com || 'B2') : escolher(['M', 'B', 'B2'].filter((x) => P[x]?.vivo), 'outro'));
    const alvoCena = alvoPalavras / pc.cenas.length;
    const CENA = {
      interior: () => { const temas = c === 0 ? ['despertar', 'identidade', 'meta'] : ['meta', 'identidade', 'poder', 'medo', 'determinacao']; let n = 0; while (palavras < meta && n++ < 56) { pensar(escolher(temas, 'tema' + c)); if (rnd() < 0.4) acao('G', [escolher(ACOES.pausa, 'pz')]); } },
      conversa: (o) => { let n = 0; const atosG = ['perguntar', 'brincar', 'provocar', 'confortar', 'prometer', 'agradecer']; while (palavras < meta && n++ < 72) { falar('G', escolher(atosG, 'aG'), o); const vo = FALAS[P[o].voz] || FALAS.seco; falar(o, escolher(Object.keys(vo).filter((x) => x !== 'ordenar'), 'a' + o), 'G'); if (rnd() < 0.35) pensar(escolher(['identidade', 'meta'], 'tc')); } mudarRel('G', o, 'afeto', 1, c + 1, 'conversa'); mudarRel(o, 'G', 'confianca', 1, c + 1, 'conversa'); },
      treino: () => { let n = 0; while (palavras < meta && n++ < 64) { acao('G', [escolher(ACOES.treinoG, 'tg'), escolher(ACOES.treinoG, 'tg')], n > 1 && rnd() < 0.3 ? escolher(['Então,', 'Mais uma vez,', 'Sem parar,'], 'cn') : ''); acao('M', [escolher(ACOES.treinoM, 'tm')]); if (rnd() < 0.5) falar('M', escolher(['ordenar', 'avisar', 'confortar'], 'tM'), 'G'); if (rnd() < 0.3) pensar('poder'); } P.G.energia = Math.max(20, P.G.energia - 15); mudarRel('M', 'G', 'respeito', 1, c + 1, 'treino'); },
      percepcao: () => { let n = 0; while (palavras < meta && n++ < 48) { const t = U.tecnicas.G.find((x) => x.tipo === 'percepcao'); frase(`Com ${t.nome}, ${t.efeito}.`, { tipo: 'acao', quem: 'G' }); acao('G', [escolher(ACOES.investiga, 'iv')]); pensar(escolher(['poder', 'meta'], 'tp')); sentir(local); } P.G.saber.add('os Seis Olhos'); registro.push({ capitulo: c + 1, entidade: 'Gojo', componente: 'conhecimento', antes: null, depois: 'os Seis Olhos', causa: 'despertar do poder' }); },
      investigacao: () => { let n = 0; while (palavras < meta && n++ < 48) { acao('G', [escolher(ACOES.investiga, 'iv'), escolher(ACOES.investiga, 'iv')], n > 1 ? escolher(['Logo depois,', 'Então', 'Mais adiante,'], 'ci') : ''); sentir(local); if (rnd() < 0.4) pensar('meta'); } },
      viagem: () => { let n = 0; while (palavras < meta && n++ < 40) { acao('G', [escolher(ACOES.viagem, 'vg'), escolher(ACOES.viagem, 'vg')]); sentir(local); if (rnd() < 0.5) pensar(escolher(['determinacao', 'meta'], 'tv')); } },
      pausa: () => { const o = outroDe('pausa'); let n = 0; while (palavras < meta && n++ < 40) { acao('G', [escolher(ACOES.pausa, 'pz'), escolher(ACOES.pausa, 'pz')]); falar('G', 'brincar', o); falar(o, escolher(Object.keys(FALAS[P[o].voz] || FALAS.seco), 'po'), 'G'); } mudarRel(o, 'G', 'afeto', 1, c + 1, 'momento leve'); },
      politica: () => { let n = 0; while (palavras < meta && n++ < 48) { falar('X', escolher(['ordenar', 'avisar', 'perguntar'], 'px'), 'G'); falar('G', escolher(['recusar', 'provocar', 'perguntar'], 'pg'), 'X'); if (rnd() < 0.4) pensar(escolher(['identidade', 'medo'], 'tpol')); } mudarRel('X', 'G', 'medo', 1, c + 1, 'conselho'); mudarRel('G', 'X', 'confianca', -1, c + 1, 'conselho'); },
      segredo: () => { let n = 0; while (palavras < meta && n++ < 40) { falar('X', 'perguntar', 'G'); pensar('identidade'); falar('G', escolher(['brincar', 'recusar'], 'sg'), 'X'); } registro.push({ capitulo: c + 1, entidade: 'Kiyoshi', componente: 'conhecimento', antes: null, depois: 'desconfia que o herdeiro mudou', causa: 'segredo em risco' }); P.X.saber.add('desconfia'); },
      alianca: () => { const o = pc.com || 'B2'; CENA.conversa(o); acao(o, ['estendeu a mão', 'esperou']); acao('G', ['apertou a mão dele sem pensar duas vezes']); mudarRel('G', o, 'confianca', 3, c + 1, 'aliança'); mudarRel(o, 'G', 'confianca', 3, c + 1, 'aliança'); },
      ameaca: () => { const a = pc.contra || 'A2'; let n = 0; while (palavras < meta && n++ < 32) { falar(a === 'inimigo' ? 'A2' : a, 'ameacar', 'G'); pensar('medo'); sentir(local); } mudarRel('G', a === 'inimigo' ? 'A2' : a, 'medo', 1, c + 1, 'ameaça'); },
      proposta: () => { const a = 'A'; let n = 0; while (palavras < meta && n++ < 40) { falar(a, escolher(['perguntar', 'prometer', 'revelar'], 'pr'), 'G'); falar('G', escolher(['perguntar', 'recusar', 'provocar'], 'prg'), a); pensar(escolher(['meta', 'determinacao'], 'tpr')); } mudarRel('G', a, 'rivalidade', 2, c + 1, 'proposta recusada'); },
      decisao: () => { let n = 0; while (palavras < meta && n++ < 24) pensar('determinacao'); frase(`${ref('G')} decidiu, ali mesmo, que construiria algo seu — um lugar onde ninguém seria peça de ninguém.`, { tipo: 'acao', quem: 'G', central: true }); registro.push({ capitulo: c + 1, entidade: 'Gojo', componente: 'meta', antes: 'sobreviver', depois: 'fundar algo seu (semente do Império)', causa: 'decisão' }); },
      portal: () => { frase(`Naquela noite, os Seis Olhos viram algo que não pertencia àquele mundo: uma fenda fina no ar, como um risco de giz num quadro negro.`, { tipo: 'acao', quem: 'G', central: true }); let n = 0; while (palavras < meta && n++ < 24) { pensar(escolher(['meta', 'determinacao'], 'tpt')); sentir(local); } P.G.saber.add('existe algo além deste mundo'); registro.push({ capitulo: c + 1, entidade: 'Gojo', componente: 'conhecimento', antes: null, depois: 'existe algo além deste mundo', causa: 'a fenda' }); },
      cura: () => { if (!P.G.ferido && c > 0) { CENA.conversa('B'); return; } let n = 0; while (palavras < meta && n++ < 40) { acao('B', [escolher(['passou as mãos sobre o ferimento', 'limpou o corte com cuidado', 'concentrou a energia nos dedos', 'enfaixou o braço dele'], 'cb')]); falar('B', escolher(['confortar', 'perguntar'], 'cB'), 'G'); falar('G', escolher(['agradecer', 'brincar'], 'cG'), 'B'); } if (P.G.ferido) { P.G.ferido = false; registro.push({ capitulo: c + 1, entidade: 'Gojo', componente: 'vida', antes: 'ferido', depois: 'vivo', causa: 'cura de Shoko' }); } P.G.energia = 100; },
      luta: () => {
        const aId = pc.contra === 'inimigo' || !pc.contra ? null : pc.contra;
        const nomeA = aId ? P[aId].nome : escolher(U.inimigoGenerico, 'ini');
        const tecA = aId ? U.tecnicas[aId] || U.tecnicas.inimigo : U.tecnicas.inimigo;
        const tecG = U.tecnicas.G.filter((t) => t.tipo !== 'percepcao');
        let rodada = 0; let hpA = aId === 'A2' ? 5 : 3;
        if (!aId) frase(`${cap(nomeA)} surgiu da escuridão, maior do que qualquer coisa que ${ref('G')} já tinha visto naquele mundo.`, { tipo: 'acao', central: true });
        else falar(aId, 'ameacar', 'G');
        let avisouCansaco = false;
        const CORPO = ['acertou um chute baixo', 'girou e golpeou com o cotovelo', 'avançou de surpresa e acertou o queixo', 'atirou uma pedra com toda a força', 'usou o impulso da queda para golpear', 'fingiu recuar e voltou com um soco', 'pisou forte e acertou o joelho do inimigo'];
        while ((palavras < meta || hpA > 0) && rodada++ < 14) {
          // às vezes Gojo toma a iniciativa
          if (rodada > 1 && rnd() < 0.4) {
            const tg0 = escolher(tecG.slice(1), 'tgc');
            if (P.G.energia >= tg0.custo + 10) { frase(`${escolher(['Dessa vez,', 'Sem esperar,', 'Antes que o inimigo se recuperasse,', 'Aproveitando a brecha,'], 'ini' + c)} ${ref('G') || 'ele'} usou ${tg0.nome}: ${tg0.efeito}.`, { tipo: 'acao', quem: 'G' }); P.G.energia -= tg0.custo; hpA -= 1; }
            else acao('G', [escolher(CORPO, 'corpo')], escolher(['Sem energia sobrando,', 'No braço mesmo,', 'Do jeito que dava,'], 'corpo0'));
          }
          const ta = escolher(tecA, 'ta' + nomeA);
          frase(aId ? `${P[aId].nome} atacou com ${ta.nome}: ${ta.efeito}.` : `${cap(nomeA)} atacou com ${ta.nome}: ${ta.efeito}.`, { tipo: 'acao', quem: aId || 'inimigo' });
          ctx.ultimo = aId; ctx.penultimoOutros = [aId];
          // defesa: o Infinito segura enquanto há energia; contra quem não tem energia (Toji), falha às vezes
          const inf = tecG[0];
          if (P.G.energia > 30 && !(aId === 'A2' && rnd() < 0.45)) { frase(`${ref('G')} manteve ${inf.nome}, e ${inf.efeito}.`, { tipo: 'acao', quem: 'G' }); P.G.energia -= inf.custo; }
          else { acao('G', [escolher(ACOES.defesa, 'df')]); if (rnd() < 0.5 && !protegidos.has('G')) { P.G.ferido = true; frase(`Um corte abriu no ombro de ${P.G.nome}.`, { tipo: 'acao', quem: 'G' }); registro.push({ capitulo: c + 1, entidade: 'Gojo', componente: 'vida', antes: 'vivo', depois: 'ferido', causa: `luta contra ${nomeA}` }); } }
          const tg = escolher(tecG.slice(1), 'tgc');
          if (P.G.energia >= tg.custo) { frase(`${cap(ref('G') || 'ele')} respondeu com ${tg.nome}: ${tg.efeito}.`, { tipo: 'acao', quem: 'G' }); P.G.energia -= tg.custo; hpA -= aId === 'A2' && rnd() < 0.5 ? 0 : 1; }
          else if (!avisouCansaco) { avisouCansaco = true; frase(`A energia de ${P.G.nome} estava quase no fim; ${escolher(['o Infinito tremeu como vidro trincado', 'a vista escureceu nas bordas', 'os dedos já não obedeciam'], 'fad')}.`, { tipo: 'acao', quem: 'G' }); }
          else { acao('G', [escolher(CORPO, 'corpo')]); hpA -= rnd() < 0.5 ? 1 : 0; }
          if (rnd() < 0.45) frase(escolher(TERRENO[local.tracos.includes('coberto') ? 'coberto' : local.tracos.includes('natural') ? 'natural' : 'aberto'], 'ter' + local.nome), { tipo: 'descricao' });
          if (rnd() < 0.35) falar('G', escolher(['provocar', 'ameacar'], 'lg'), aId);
          if (rnd() < 0.25) pensar(escolher(['poder', 'medo'], 'tl'));
          if (palavras > meta * 1.6) break;
        }
        if (aId === 'A2' && P.G.ferido) { frase(`${P.A2.nome} recuou para as sombras antes do golpe final. Não era derrota; era paciência.`, { tipo: 'acao', central: true }); mudarRel('G', 'A2', 'rivalidade', 3, c + 1, 'luta'); }
        else if (aId) { frase(`${P[aId].nome} caiu de joelhos, sem ar, e desapareceu antes que ${P.G.nome} pudesse alcançá-lo.`, { tipo: 'acao', central: true }); mudarRel('G', aId, 'rivalidade', 2, c + 1, 'luta'); }
        else { frase(`${cap(nomeA)} se desfez em fumaça escura, e o silêncio voltou de uma vez.`, { tipo: 'acao', central: true }); registro.push({ capitulo: c + 1, entidade: cap(nomeA), componente: 'vida', antes: 'viva', depois: 'destruída', causa: 'luta' }); }
      },
    };
    let meta = 0;
    // o simulador ajusta o plano: ferido → a próxima cena vira cura; rivalidade alta → cena de ameaça
    const cenas = [...pc.cenas];
    for (let k = 0; k < cenas.length; k++) {
      let tipo = cenas[k];
      if (P.G.ferido && k > 0 && cenas[k - 1] === 'luta' && tipo !== 'cura') tipo = 'cura';
      const lugar = lugarPara(tipo);
      meta = palavras + alvoCena;
      frases.push({ texto: '◇◇◇', tipo: 'quebra', cena: tipo });
      ctx.tema = TEMA_CENA[tipo] || 'amizade'; ctx.cena = tipo;
      abrirCena(k, lugar, tipo);
      (CENA[tipo] || CENA.interior)(outroDe(tipo));
      // completa a cena se ficou curta (sem repetir frase)
      let extra = 0;
      while (palavras < meta && extra++ < 8) { if (rnd() < 0.5) sentir(local); else pensar(escolher(['meta', 'identidade', 'determinacao', 'poder'], 'ex')); }
    }
    // fecho do capítulo: se faltou chegar ao alvo, uma cena curta de reflexão à noite
    if (palavras < alvoPalavras) {
      frases.push({ texto: '◇◇◇', tipo: 'quebra', cena: 'fecho' });
      ctx.ultimo = null; ctx.tema = 'futuro';
      frase(`${escolher(['Naquela noite,', 'Mais tarde,', 'Quando a casa enfim dormiu,', 'Já deitado,'], 'fecho' + c)} ${ref('G')} ficou um tempo olhando o escuro.`, { tipo: 'transicao', cena: 'fecho' });
      let n = 0;
      while (palavras < alvoPalavras && n++ < 120) { const r0 = rnd(); if (r0 < 0.6) pensar(escolher(['meta', 'identidade', 'determinacao', 'poder', 'medo'], 'fx')); else if (r0 < 0.8) sentir(local); else acao('G', [escolher(ACOES.pausa, 'pz')]); }
    }
    if (frases[0]?.tipo === 'quebra') frases.shift();
    const titulo = `Capítulo ${c + 1} — ${pc.titulo}`;
    const texto = [titulo, '', ...paragrafos(frases)].join('\n');
    capitulos.push({ numero: c + 1, titulo, plano: pc.cenas, central: pc.central, frases, palavras, texto });
  }
  const estado = Object.values(P).map((p) => ({ nome: p.nome, energia: p.energia, ferido: p.ferido, vivo: p.vivo, saber: [...p.saber], relacoes: p.rel }));
  const aliases = U.elenco.map((p) => [p.nome, ...(p.apelidos || [])].join('|'));
  return { universo: U.nome, capitulos, registro, estado, personagens: aliases, palavras: capitulos.reduce((s, c) => s + c.palavras, 0) };
}

/** Agrupa as frases em parágrafos: fala sozinha, ações e descrições em blocos de até 4. */
function paragrafos(frases) {
  const out = [];
  let atual = [];
  const fechar = () => { if (atual.length) out.push(atual.join(' '), ''); atual = []; };
  for (const f of frases) {
    if (f.tipo === 'quebra') { fechar(); out.push('◇◇◇', ''); continue; }
    if (f.tipo === 'fala' || /^—/.test(f.texto)) { fechar(); out.push(f.texto, ''); continue; }
    atual.push(f.texto);
    if (atual.length >= 4) fechar();
  }
  fechar();
  return out;
}

/** Medidas de qualidade de um capítulo (repetição, variedade, ritmo). */
export function medirCapitulo(cap0) {
  const fr = cap0.frases.filter((f) => f.tipo !== 'quebra').map((f) => f.texto);
  const tam = fr.map(contar);
  const media = tam.reduce((s, x) => s + x, 0) / Math.max(1, tam.length);
  const desvio = Math.sqrt(tam.reduce((s, x) => s + (x - media) ** 2, 0) / Math.max(1, tam.length));
  const pal = fr.join(' ').toLowerCase().match(/[\p{L}]+/gu) || [];
  const g4 = new Map();
  for (let i = 0; i + 3 < pal.length; i++) { const k = pal.slice(i, i + 4).join(' '); g4.set(k, (g4.get(k) || 0) + 1); }
  const rep4 = [...g4.values()].filter((v) => v > 1).reduce((s, v) => s + v - 1, 0) / Math.max(1, pal.length - 3);
  const tipos = {};
  for (const f of cap0.frases) if (f.tipo !== 'quebra') tipos[f.tipo] = (tipos[f.tipo] || 0) + 1;
  return { palavras: cap0.palavras, frases: fr.length, distintas: new Set(fr).size, mediaPalavrasPorFrase: Math.round(media * 10) / 10, variacaoTamanho: Math.round(desvio * 10) / 10, repeticao4gramas: Math.round(rep4 * 1000) / 10, tipos };
}
