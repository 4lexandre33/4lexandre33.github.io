/**
 * Motor narrativo — v5.47 · P15-A-01: a base de obra.js (tabelas, moldes e auxiliares do nível do módulo), separada
 * da função geradora para que nenhum arquivo do motor passe de 60 KB. Gerado por um codemod a partir de obra.js; o
 * comportamento é o mesmo (texto idêntico pelos hashes).
 */
import { gerador } from './escritor.js';
import { exporEstado, escalarRng, criarCheckpointer, fabricar } from './serializacao.js';
import { verboDoMundo, executar as executarAcao, instalarAcoes, reentrarEmCena } from './acoes.js';
import { Objetivos } from './objetivos.js';
import { dadosDoMotor } from './estaticos.js';
import { criarFrio } from './frio.js';
import { UNIVERSOS } from './universos.js';
import { carregarPacote, criarVocabulario, adaptarDados } from './pacotes.js';
import { gerarObraGenerica } from './enredo-generico.js';
import { UNIVERSO_PADRAO, PROTAGONISTA_PILOTO, FAMILIA_PILOTO, TERMOS_DO_PROTAGONISTA, TERMOS_DA_FAMILIA, NOMES_PILOTO, PLANO_PILOTO } from './piloto.js';
import { criarAplicador } from './aprendizado.js';
import { anotarFrases } from './anotacao.js';
import { validarLimites } from './limites.js';
import { criarOrcamentos } from './orcamentos.js';
import { hashTexto, VERSAO_SALVO } from './memoria.js';
import { gerarPersonagem, compor, comporSituacao, premissaDaSituacao } from './criatividade.js';
import { exportarViajante, frasesDeChegada, avaliarCanone, aplicarCanoneAoPlano } from './multiverso.js';
import { criarEnredo } from './enredo.js';
import { criarMundo, funcaoDe, consultarMundo } from './mundo.js';
import { criarRede, operacaoDe } from './rede.js';
import { criarMetas, pesoObjetivo, papelDeOposicao } from './metas.js';
import { rejeitarCandidato, criticoDialogo } from './criticos.js';
import { criarTeoriaDaMente } from './teoria-mente.js';
import { criarDiretor, leitorDoCapitulo, deliberarFuncoes } from './diretor.js';
import { motivoSuficiente, criarIntencaoAutoral } from './intencao-autoral.js';
import { criarColetivosNaObra } from './coletivos.js';
import { FONTES as FONTES_MOTIVO } from './fontes.js';
import { criarNucleo } from './nucleo.js';
import { criarMemoria } from './memoria.js';
import { criarAgentes } from './agentes.js';
import { criarNarrativa } from './narrativa.js';
import { criarGrafoCausal, criarCascata } from './causal.js';
import { resumirCapitulo, consolidarObra } from './consolidacao.js';
import { PISTAS } from './enredo.js';
import { criarDiscurso } from './discurso.js';
import { estenderCriterios } from './criterios.js';
import { perfisDoElenco } from './motivos.js';
import { estenderFontes } from './fontes.js';
import { criarPoliticaDeMotivo } from './porques.js';
import { estenderAtributos } from './atributos.js';
import { criarDialogo, DO_ANTIGO, PELA_PROSA, PARES } from './dialogo.js';
import { criarDiversidade, ordenarPorColocacao, colocacao, repeticaoSemantica } from './semantica.js';
import { criarFocalizacao } from './focalizacao.js';
import { registrarLemas, contrairPrep } from './morfologia.js';
import * as SX from './sintaxe.js';
import { revisarCapitulo, selecionar } from './revisao.js';
import { expressoesDe, fundamentar, criarHistoricoRetorico } from './retorica.js';
import { pontuarCapitulo, PESOS_INICIAIS } from './pontuacao.js';
import { resumirCriticas } from './criticas.js';
import { PESOS_CALIBRADOS, VERSAO_CALIBRACAO } from './dados/calibracao.js';
import { assinatura as assinaturaSem } from './semantica.js';
import { VERBOS as VERBOS_PROSA, GESTOS as GESTOS_PROSA, verbosDeTexto } from './prosa.js';
import { resolver as resolverClasse } from './seres.js';
import { criarRelogio, distancia, MOMENTOS } from './tempo.js';
import { sorteAlvo, arcoEmocional, valorEmocional, arcoDosDesfechos, FORMAS } from './arcos.js';
import { contradiz as contradizEvento, cobertura as coberturaDeEventos } from './correspondencia.js';
import { criarProsa, nomesDoAmbiente, NOMES as NOMES_PROSA, PEGA as PEGA_PROSA, SOLTA as SOLTA_PROSA, QUANDO as QUANDO2, MODO as MODO2, VIDA_ANTERIOR as VIDA2 } from './prosa.js';
import { criarAfeto, EMOCOES, POSITIVAS as POS_EMO, NEGATIVAS as NEG_EMO } from './afeto.js';
import { criarMotivos } from './motivos.js';
import { criarObstaculos } from './obstaculos.js';
import { criarSaga } from './saga.js';
import { criarArcos } from './arcos-narrativos.js';
import { criarDimensoes } from './dimensoes.js';
import { criarLeitorInformacional } from './leitor-informacional.js';
import { criarPerguntasNarrativas } from './perguntas-narrativas.js';
import { criarTemas, TEMAS } from './temas.js';
import { criarParalelos } from './paralelos.js';
import { verificarPragmatica } from './pragmatica.js';
import { criarMemoriaDePreparacoes, quandoFoi } from './preparacoes-memoria.js';
import { CATALOGOS } from './catalogos/index.js';
const VERBOS_DO_MUNDO = VERBOS_PROSA.filter((v) => verboDoMundo(v.inf));

const VERBOS_SEM_MUNDO = VERBOS_PROSA.filter((v) => !verboDoMundo(v.inf));

const VERBOS_SO_PROSA = verbosDeTexto(`
reparar em||fixo nat peq ser
fitar||fixo nat ser
contemplar||fixo nat
inspecionar||peq fixo
acariciar||peq tec
tamborilar os dedos em||fixo
desviar os olhos de||fixo nat ser
analisar||peq fixo
inclinar-se sobre||fixo peq
rondar||fixo nat
apalpar||peq tec
sondar||fixo nat
avaliar|de longe/com calma/sem pressa|peq fixo ser
roçar os dedos em||fixo nat peq
vigiar||fixo nat ser
estudar de perto||peq fixo
`).filter((v) => !verboDoMundo(v.inf));

const POS_RX = /(^|[^\p{L}])(sorri\p{L}*|riu|ria|riam|rindo|risada\p{L}*|alegr\p{L}*|feliz\p{L}*|content\p{L}*|aliviad\p{L}*|achou graça|quase riu|satisfeit\p{L}*|animad\p{L}*)(?![\p{L}])/iu;

const NEG_RX = /(^|[^\p{L}])(chor\p{L}*|lágrima\p{L}*|desesper\p{L}*|trist\p{L}*|apavor\p{L}*|angústia|amargur\p{L}*)(?![\p{L}])/iu;

const DOR_FERIDO = ['O ombro ainda latejava a cada movimento mais brusco.', 'O ferimento repuxava quando ele esquecia e esticava o braço.', 'Cada passo lembrava a luta: o corpo ainda não tinha perdoado.', 'Doía para respirar fundo, e ele respirava raso de propósito.', 'O curativo estava úmido de novo; ele fingiu não perceber.'];

const VAZIAS2 = new Set('a o as os um uma uns umas de da do das dos em na no nas nos por pela pelo para com sem e ou mas que se como quando onde porque já não nem mais muito tão também só ainda então ele ela eles elas seu sua dele dela isso isto aquilo esse essa este esta aquele aquela era foi ser estava tinha havia é são ao aos à às num numa'.split(' '));

const AVALIACAO = ['Foi aí que alguma coisa mudou.', 'O que veio depois ele ia lembrar por muito tempo.', 'Então aconteceu o que ninguém esperava.', 'Mais tarde, ele diria que tudo começou ali.', 'Nada naquele dia indicava o que estava para acontecer.', 'E, de repente, deixou de ser um dia comum.'];

const NUCLEOS = {
  treino: [(S, O, A, e) => [`${e(['Pela primeira vez', 'No fim da tarde', 'Depois de muitas tentativas', 'Quase sem perceber', 'Contra todas as apostas'], 'nt1')}, o Infinito ${e(['aguentou', 'segurou', 'resistiu a'], 'nt2')} ${e(['três', 'cinco', 'sete', 'dez', 'doze'], 'nt3')} ${e(['respirações', 'golpes de Yaga', 'pedras seguidas', 'contagens lentas'], 'nt4')} sem ${e(['tremer', 'falhar', 'ceder', 'piscar'], 'nt5')}.`, 'controle do Infinito', 'mais firme'],
    (S, O, A, e) => [`${O || 'Yaga'} ${e(['parou o treino no meio', 'cruzou os braços', 'ficou um tempo calado'], 'nt6')} e, sem elogio nenhum, ${e(['mudou o exercício para um mais difícil', 'mandou dobrar a distância', 'tirou a venda dos olhos dele e pôs outra mais grossa'], 'nt7')}.`, 'nível do treino', 'mais alto']],
  investigacao: [(S, O, A, e) => { const p = e(['um selo com o brasão de outro clã', 'um pedaço de tecido escuro rasgado', 'uma pegada pequena demais para um adulto', 'um amuleto ainda morno', 'um bilhete com uma data marcada', 'uma marca de mão queimada na pedra', 'um fio de energia que não se apagava'], 'ni2'); return [`${e(['Atrás do altar', 'Debaixo de uma tábua solta', 'No fundo de um nicho', 'Entre as cinzas', 'Preso numa fresta'], 'ni1')}, ${S} encontrou ${p}.`, 'pista', p]; }],
  conversa: [(S, O, A, e) => [`${e(['Pela primeira vez', 'No meio da conversa', 'Sem querer', 'Antes de ir embora', 'Quase num sussurro'], 'nc1')}, ${O || 'ela'} ${e(['contou o que sabia sobre', 'admitiu ter medo de', 'prometeu ajudar com', 'perguntou de verdade sobre', 'mudou de opinião sobre'], 'nc2')} ${A || 'aquilo'}.`.replace(/\b(sobre|de|com) (o|a) /, (m, p, a) => ({ de: 'd', sobre: 'sobre ', com: 'com ' }[p] === 'd' ? 'd' + a + ' ' : m)), 'confiança', 'maior']],
  pausa: [(S, O, A, e) => [`Por ${e(['algumas horas', 'uma tarde inteira', 'um tempo que pareceu curto', 'um bom pedaço do dia'], 'np1')}, ${e(['ninguém lembrou que ele era herdeiro de nada', 'o clã deixou de existir', 'os dois foram só crianças', 'nada pesou'], 'np2')}.`, 'paz', 'breve']],
  politica: [(S, O, A, e) => [`O conselho decidiu ${e(['dar ao herdeiro um guarda novo, o que na prática queria dizer um espião', 'adiantar a cerimônia', 'proibir as saídas noturnas', 'que o herdeiro estudaria com um tutor escolhido pelos anciãos'], 'npo')}.`, 'pressão do clã', 'maior']],
  percepcao: [(S, O, A, e) => [`Os Seis Olhos mostraram ${e(['um fio de energia saindo da mansão', 'uma mancha escura perto do muro norte', 'um rastro que ninguém mais via'], 'npe1')} , ${e(['que seguia para a cidade', 'que sumia no chão', 'que voltava sempre ao mesmo lugar'], 'npe2')}.`, 'pista', 'rastro de energia']],
  viagem: [(S, O, A, e) => [`No caminho, ${S} ${e(['percebeu que alguém seguia os seus passos', 'viu a mesma silhueta duas vezes', 'notou um corvo que não saía de perto'], 'nv1')}, ${e(['sempre à mesma distância', 'sem nunca se aproximar', 'como uma sombra paciente'], 'nv2')}.`, 'perseguidor', 'percebido']],
};

const CODAS = ['Quando tudo acabou, ficou só o barulho de sempre.', 'Ele guardou aquilo para pensar depois.', 'O resto do dia passou devagar, como se nada tivesse acontecido.', 'Era pouco, mas era alguma coisa.', 'Ninguém comentou o assunto no jantar.', 'Naquela noite, demorou a dormir.'];

const ITER_QUANDO = ['Nos dias seguintes', 'Durante aquela semana', 'Pelas manhãs', 'Por quase um mês', 'Naquele inverno', 'Ao longo dos dias', 'Por várias tardes seguidas', 'Enquanto a estação mudava'];

const ITER_FREQ = ['quase todo dia', 'sempre que podia', 'sem que ninguém mandasse', 'até cansar', 'de manhã bem cedo', 'quando a casa dormia', 'como um ritual'];

const PROPP = { despertar: 'situação inicial', interior: 'situação inicial', treino: 'qualificação (prova preparatória)', percepcao: 'recepção do meio mágico', investigacao: 'investigação', conversa: 'mediação', pausa: 'equilíbrio', politica: 'proibição', segredo: 'ardil do antagonista', ameaca: 'dano (ameaça)', proposta: 'ardil do antagonista', luta: 'combate', cura: 'auxílio do doador', alianca: 'aliado (auxiliar)', decisao: 'partida (decisão do herói)', portal: 'deslocamento entre reinos', viagem: 'deslocamento' };

const TEMA_PROP2 = { meta: 'futuro', determinacao: 'futuro', medo: 'perigo', poder: 'poder', identidade: 'cla', despertar: 'futuro' };

const cap = (s) => s.replace(/^(\s*[—"“«]?\s*)(\p{Ll})/u, (m, a, b) => a + b.toUpperCase());

const contar = (t) => (t.match(/[\p{L}\d]+/gu) || []).length;

const ART = (s) => s;

const TEMPO = ['Na manhã seguinte,', 'Horas depois,', 'Ao entardecer,', 'Naquela noite,', 'Dois dias depois,', 'Pouco antes do amanhecer,', 'Mais tarde,', 'No fim da tarde,', 'Ao meio-dia,', 'Uma semana depois,', 'Três dias se passaram, e', 'Quando o sol já ia alto,', 'Depois do jantar,', 'Logo cedo,'];

const SENTIDOS = {
  som: ['Dava para ouvir {x}.', 'O único som era {x}.', 'Ao longe, vinha {x}.', '{X} enchia o silêncio.', 'De vez em quando, chegava {x}.', 'Por baixo de tudo, havia {x}.'],
  cheiro: ['Havia no ar um cheiro de {x}.', 'O lugar cheirava a {x}.', 'Um cheiro de {x} vinha de algum canto.', 'O ar trazia {x}, fraco e insistente.', 'Tudo ali tinha um fundo de {x}.'],
  luz: ['{X} {desenhava} formas no chão.', 'Tudo ali parecia tingido por {x}.', '{X} mal {deixava} ver o fundo.', '{X} {alongava} as sombras.', 'Os olhos se acostumaram devagar com {x}.'],
  tato: ['Dava para sentir {x}.', '{X} {lembrava} a todos onde estavam.', 'Na pele, só {x}.', '{X} não {deixava} ninguém relaxar.'],
};

function contrair(t) {
  return t.replace(/\b(em|de|por) (o|a|os|as)\b/g, (m, p, a) => ({ em: 'n', de: 'd', por: 'pel' }[p] + (p === 'por' ? a : a)).replace(/^peloo/, 'pelo'))
    .replace(/\bpel(o|a|os|as)\b/g, 'pel$1').replace(/(^|\s)a o\b/g, '$1ao').replace(/(^|\s)a os\b/g, '$1aos');
}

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
    `Ninguém podia saber que o herdeiro dos ${FAMILIA_PILOTO} tinha outra alma.`,
    `{S} sorria do jeito que o ${PROTAGONISTA_PILOTO} sorriria, mas pensava do jeito que ele mesmo pensava.`,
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

const IMPORTANCIA_TIPO_CENA = { luta: 0.8, decisao: 0.8, ameaca: 0.7, portal: 0.6, proposta: 0.6, alianca: 0.6, investigacao: 0.55, segredo: 0.55, politica: 0.5, conversa: 0.45, treino: 0.45, cura: 0.45, percepcao: 0.4, interior: 0.3, viagem: 0.25, pausa: 0.2 };

const TEMA_CENA = { politica: 'cla', segredo: 'cla', treino: 'poder', percepcao: 'poder', ameaca: 'perigo', luta: 'perigo', investigacao: 'perigo', proposta: 'futuro', alianca: 'futuro', decisao: 'futuro', portal: 'futuro', conversa: 'amizade', pausa: 'amizade', cura: 'amizade' };

const GESTO_COMB = { v: ['olhou para', 'desviou os olhos para', 'apontou com o queixo para', 'se virou para'], o: ['a janela', 'o chão', 'as próprias mãos', 'a porta', 'o teto', 'a xícara esquecida', 'o jardim lá fora', 'a sombra no canto'] };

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

const MENTIRAS = [
  { m: 'o selo do templo continuava inteiro', v: 'o selo tinha sido rompido dias antes' }, { m: 'ninguém tinha entrado no depósito', v: 'alguém tinha passado a noite no depósito' },
  { m: 'a carta tinha sido queimada', v: 'a carta estava guardada numa gaveta trancada' }, { m: 'o mensageiro nunca chegou', v: 'o mensageiro chegou e foi mandado embora' },
  { m: 'o velho mestre foi embora por vontade própria', v: 'o velho mestre tinha sido expulso' }, { m: 'o acordo ainda valia', v: 'o acordo tinha sido desfeito em segredo' },
  { m: 'a dívida estava paga', v: 'a dívida continuava em aberto' }, { m: 'não havia ninguém vigiando a casa', v: 'havia alguém vigiando a casa noite e dia' },
];

const ACOES = {
  treinoG: ['tentou fazer uma pedrinha parar no ar', 'segurou a respiração para medir a energia', 'contou até cem com o Infinito ligado', 'sentiu as pernas tremerem', 'esfregou os olhos cansados', 'riu do próprio erro', 'mudou o ângulo dos braços', 'mirou num tronco do outro lado do campo', 'sentou para recuperar o fôlego', 'apertou os punhos até os dedos doerem', 'concentrou a energia nas palmas das mãos', 'respirou devagar, contando as batidas do coração', 'tentou manter o Infinito ativo por mais alguns segundos', 'errou o alvo por um palmo', 'caiu sentado na terra', 'levantou sem reclamar', 'limpou o suor da testa com o antebraço', 'repetiu o movimento mais uma vez', 'fechou os olhos para enxergar melhor com os Seis Olhos', 'sentiu a energia escapar entre os dedos', 'firmou os pés no chão', 'ignorou a dor nos braços'],
  treinoM: ['jogou uma pedra sem aviso', 'apontou para o alvo seguinte', 'anotou algo num caderninho', 'mandou recomeçar com um gesto', 'ficou de costas, ouvindo', 'ajustou o cronômetro', 'cruzou os braços', 'corrigiu a postura dele com um toque no ombro', 'marcou outro alvo no chão', 'observou em silêncio', 'contou os segundos em voz baixa', 'balançou a cabeça devagar'],
  investiga: ['examinou as marcas na parede', 'seguiu um rastro fraco de energia', 'encontrou um talismã partido ao meio', 'agachou para tocar o chão', 'contou as pegadas que entravam e não saíam', 'percebeu que a energia ali era antiga', 'afastou uma cortina de teias', 'iluminou um canto escuro', 'achou um selo de papel queimado nas bordas', 'notou que os pássaros evitavam aquele lugar', 'encostou a mão numa coluna gelada', 'reconheceu o cheiro de uma maldição recente', 'abriu uma porta emperrada com o ombro', 'desceu uma escada estreita', 'parou diante de um altar rachado', 'encontrou arranhões fundos no assoalho', 'recolheu um amuleto esquecido', 'olhou para cima e viu marcas no teto', 'ouviu algo se mexer atrás da parede', 'guardou no bolso um fragmento de osso'],
  viagem: ['pegou o atalho pelo bosque', 'foi até a plataforma vazia esperar o trem', 'contou as lanternas da rua', 'pulou um muro baixo', 'seguiu o rio por um bom tempo', 'dormiu um pouco no banco de trás', 'acenou para um vendedor de rua', 'subiu a ladeira sem diminuir o passo', 'atravessou o portão principal', 'seguiu pela estrada de terra', 'subiu os degraus de pedra', 'desceu do carro sem esperar ninguém', 'cruzou a ponte de madeira', 'parou para olhar o caminho de volta'],
  defesa: ['girou o corpo e o golpe pegou só o ar', 'escorregou por baixo do braço do inimigo', 'usou uma pilastra como escudo', 'recuou três passos de uma vez', 'pulou por cima da lâmina', 'se jogou atrás de uma pedra', 'desviou para o lado no último instante', 'rolou pelo chão e voltou de pé', 'bloqueou com o antebraço', 'saltou para trás', 'abaixou a cabeça, e o golpe passou raspando'],
  pausa: ['dividiu um bolinho com o gato da casa', 'deitou de costas para ver as nuvens', 'brincou com a água do lago', 'fingiu dormir para não ser chamado', 'contou as rachaduras do teto', 'mastigou um doce devagar', 'equilibrou uma xícara na cabeça', 'tomou um gole de chá', 'abriu um pacote de doces', 'deitou de costas no tatame', 'olhou o céu pela janela', 'esticou as pernas', 'rabiscou alguma coisa num caderno'],
};

const TERRENO = { coberto: ['Uma parede inteira desabou atrás deles.', 'Vigas do teto caíram numa chuva de poeira.', 'As portas de papel se rasgaram com o impacto.'], natural: ['Dois troncos tombaram com um estalo seco.', 'O chão se abriu numa fenda comprida.', 'Folhas e terra subiram como uma onda.'], aberto: ['O chão rachou em linhas finas.', 'Uma nuvem de poeira cobriu tudo.', 'O impacto ecoou longe.'] };

const MENTE = {
  aberturas: ['', '', '', '', '', 'Por um instante,', 'Naquele momento,', 'Quase sem querer,', 'Antes de dormir,', 'Pela décima vez,', 'Sem querer,', 'Mais uma vez,', 'No fundo,', 'Em silêncio,', 'Enquanto isso,', 'Por algum motivo,', 'De novo,'],
  verbos: ['ficou remoendo', 'deixou a mente voltar para', 'repassou na cabeça', 'pesou mais uma vez', 'teve medo de esquecer', 'guardou para si', 'pensou em', 'lembrou de', 'voltou a pensar em', 'não conseguia esquecer', 'tentou não pensar em', 'se pegou pensando em', 'comparou tudo com', 'fez as contas sobre'],
  objetos: {
    despertar: ['a vida que tinha deixado para trás', 'o apartamento apertado da outra vida', 'o barulho do trânsito que não existia mais', 'o próprio nome antigo, que ninguém ali conhecia', 'a última noite antes de acordar naquele corpo', 'as mãos pequenas demais para as lembranças que carregavam', 'o rosto que via no espelho e ainda não reconhecia', 'o cheiro de café que nunca mais sentiria igual'],
    meta: ['o futuro que conhecia das páginas', 'as mortes que ainda podiam ser evitadas', 'o dia em que a história começaria de verdade', 'os nomes que ainda iam aparecer', 'cada desvio que já tinha causado', 'o que mudaria se ele falasse demais', 'a ordem dos acontecimentos que lembrava', 'quem ainda nem tinha nascido naquele mundo'],
    identidade: ['o menino que existia antes dele', `o jeito certo de sorrir como um ${FAMILIA_PILOTO}`, 'as perguntas que os anciãos faziam baixo', 'o segredo que não podia contar a ninguém', 'o quanto já se parecia com aquele corpo', 'a voz que às vezes saía mais infantil do que queria', 'os hábitos que o corpo trazia sem pedir licença'],
    poder: ['o peso dos Seis Olhos atrás da testa', 'a energia que corria rápido demais', 'a matemática do Infinito', 'o limite que ainda não conhecia', 'o cansaço que vinha depois de cada técnica', 'a distância entre ver e controlar', 'o que faria quando fosse adulto'],
    medo: ['os assassinos que o clã mencionava aos sussurros', 'o preço que tinham posto na cabeça dele', 'o que aconteceria se falhasse uma vez só', 'os olhos que o seguiam pelos corredores', 'as sombras que pareciam se mexer à noite'],
    determinacao: ['o império que ainda não tinha nome', 'as pessoas que queria proteger', 'o mundo além daquele mundo', 'o dia em que ninguém mandaria nele', 'o tipo de líder que não queria ser', 'a promessa que tinha feito a si mesmo'],
  },
};

const MODOS = ['', '', '', '', '', '', 'devagar', 'sem pressa', 'com cuidado', 'de repente', 'em silêncio', 'quase sem perceber', 'de novo', 'com atenção'];

const CAUDAS = ['', '', '', '', '', '', '', '', '', '', '', '', 'sem tirar os olhos do chão', 'enquanto contava mentalmente', 'como se ninguém estivesse olhando', 'com um suspiro', 'sem dizer nada', 'com o coração acelerado', 'antes que alguém percebesse', 'mordendo o lábio', 'quase rindo de si mesmo', 'com a testa franzida', 'sem pensar muito', 'meio distraído', 'com as orelhas atentas', 'prendendo a respiração', 'com uma calma estranha', 'fingindo que não era nada', 'ainda meio sonolento'];

const ABERTURAS_FALA = {
  debochado: ['', '', 'Ei,', 'Olha só,', 'Sério?', 'Fala sério,', 'Hum.', 'Tá bom.', 'Espera aí,', 'Nossa,', 'Pronto,', 'Escuta só,'],
  severo: ['', '', 'Escute.', 'Atenção.', 'Muito bem.'],
  seco: ['', '', 'Olha,', 'Tá.', 'Hum.'],
  calmo: ['', '', 'Veja,', 'Pense bem,', 'Sabe,'],
  frio: ['', '', 'Escuta,', 'Garoto,'],
  formal: ['', '', 'Jovem mestre,', 'Com todo o respeito,', 'Perdão,'],
};

const RESERVA_VIAJANTE = { defesa: { nome: 'os próprios reflexos', tipo: 'defesa', custo: 0, efeito: 'ele se jogou para o lado no último instante', estado: 'reserva' }, percepcao: { nome: 'a atenção de sempre', tipo: 'percepcao', custo: 2, efeito: 'ele reparou em cada detalhe ao redor, devagar, como quem aprende a ler de novo', estado: 'reserva' } };

function tecnicasDoViajante(v) { const ok = v.habilidades.filter((t) => t.funciona); for (const tp of ['defesa', 'percepcao']) if (!ok.some((t) => t.tipo === tp)) ok.push(RESERVA_VIAJANTE[tp]); if (!ok.some((t) => t.tipo === 'ataque')) ok.push({ nome: 'os punhos', tipo: 'ataque', custo: 0, efeito: 'ele bateu com tudo o que tinha', estado: 'reserva' }); return ok; }

function termosComViajante(U, v) { const t = { ...(U.termos || {}) }; const o = UNIVERSOS[v.origem.id]?.termos || {}; for (const k of TERMOS_DO_PROTAGONISTA) { if (o[k]) t[k] = o[k]; else delete t[k]; } if (!o[PROTAGONISTA_PILOTO] && v.identidade.nome !== PROTAGONISTA_PILOTO) { t[PROTAGONISTA_PILOTO] = { t: v.identidade.nome }; for (const k of TERMOS_DA_FAMILIA) t[k] ||= { t: k }; } return t; }

export function paragrafos(frases) {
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

export { ACOES, AVALIACAO, CATALOGOS, CODAS, DOR_FERIDO, DO_ANTIGO, EMOCOES, FONTES_MOTIVO, FORMAS, GESTOS_PROSA, IMPORTANCIA_TIPO_CENA, ITER_FREQ, ITER_QUANDO, MENTIRAS, MODO2, NEG_EMO, NEG_RX, NOMES_PILOTO, NOMES_PROSA, Objetivos, PARES, PEGA_PROSA, PELA_PROSA, PESOS_CALIBRADOS, PESOS_INICIAIS, PISTAS, PLANO_PILOTO, POS_EMO, POS_RX, PROPP, QUANDO2, SOLTA_PROSA, SX, TEMAS, TEMA_CENA, TEMA_PROP2, UNIVERSOS, UNIVERSO_PADRAO, VAZIAS2, VERBOS_DO_MUNDO, VERBOS_PROSA, VERBOS_SEM_MUNDO, VERBOS_SO_PROSA, VERSAO_CALIBRACAO, VERSAO_SALVO, VIDA2, adaptarDados, anotarFrases, aplicarCanoneAoPlano, arcoDosDesfechos, arcoEmocional, assinaturaSem, avaliarCanone, cap, carregarPacote, coberturaDeEventos, colocacao, compor, comporSituacao, consolidarObra, contar, contradizEvento, contrair, contrairPrep, criarAfeto, criarAgentes, criarAplicador, criarArcos, criarCascata, criarCheckpointer, criarColetivosNaObra, criarDialogo, criarDimensoes, criarDiretor, criarDiscurso, criarDiversidade, criarEnredo, criarFocalizacao, criarFrio, criarGrafoCausal, criarHistoricoRetorico, criarIntencaoAutoral, criarLeitorInformacional, criarMemoria, criarMemoriaDePreparacoes, criarMetas, criarMotivos, criarMundo, criarNarrativa, criarNucleo, criarObstaculos, criarOrcamentos, criarParalelos, criarPerguntasNarrativas, criarPoliticaDeMotivo, criarProsa, criarRede, criarRelogio, criarSaga, criarTemas, criarTeoriaDaMente, criarVocabulario, criticoDialogo, dadosDoMotor, deliberarFuncoes, distancia, escalarRng, estenderAtributos, estenderCriterios, estenderFontes, executarAcao, exporEstado, exportarViajante, expressoesDe, fabricar, frasesDeChegada, funcaoDe, fundamentar, gerador, gerarPersonagem, hashTexto, instalarAcoes, leitorDoCapitulo, motivoSuficiente, nomesDoAmbiente, operacaoDe, ordenarPorColocacao, papelDeOposicao, perfisDoElenco, pesoObjetivo, pontuarCapitulo, premissaDaSituacao, quandoFoi, reentrarEmCena, registrarLemas, rejeitarCandidato, repeticaoSemantica, resolverClasse, resumirCapitulo, resumirCriticas, revisarCapitulo, selecionar, sorteAlvo, tecnicasDoViajante, termosComViajante, validarLimites, valorEmocional, verboDoMundo, verificarPragmatica };
