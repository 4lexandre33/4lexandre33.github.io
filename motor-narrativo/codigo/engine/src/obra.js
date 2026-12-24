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
import { exporEstado, escalarRng, criarCheckpointer, fabricar } from './serializacao.js';
import { verboDoMundo, executar as executarAcao, instalarAcoes, reentrarEmCena } from './acoes.js';
import { Objetivos } from './objetivos.js';
import { dadosDoMotor } from './estaticos.js';
import { criarFrio } from './frio.js';
export const VERSAO_CHECKPOINT = '5.46.0';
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
const VERBOS_DO_MUNDO = VERBOS_PROSA.filter((v) => verboDoMundo(v.inf)); const VERBOS_SEM_MUNDO = VERBOS_PROSA.filter((v) => !verboDoMundo(v.inf)); // v4.51 (listas fixas)
// v4.55 · P15-C-01: com decisaoSeparada, a prosa perde os 13 verbos que mexem no mundo; estes, que só olham, tocam ou
// rondam (nada muda de dono, de lugar nem de estado), podem devolver a ela a variedade (experimento.verbosSoProsa; o A/B não melhorou)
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
// K1: palavras de emoção que não podem aparecer em frase comum se o humor do protagonista for o oposto
const POS_RX = /(^|[^\p{L}])(sorri\p{L}*|riu|ria|riam|rindo|risada\p{L}*|alegr\p{L}*|feliz\p{L}*|content\p{L}*|aliviad\p{L}*|achou graça|quase riu|satisfeit\p{L}*|animad\p{L}*)(?![\p{L}])/iu;
const NEG_RX = /(^|[^\p{L}])(chor\p{L}*|lágrima\p{L}*|desesper\p{L}*|trist\p{L}*|apavor\p{L}*|angústia|amargur\p{L}*)(?![\p{L}])/iu;
const DOR_FERIDO = ['O ombro ainda latejava a cada movimento mais brusco.', 'O ferimento repuxava quando ele esquecia e esticava o braço.', 'Cada passo lembrava a luta: o corpo ainda não tinha perdoado.', 'Doía para respirar fundo, e ele respirava raso de propósito.', 'O curativo estava úmido de novo; ele fingiu não perceber.'];
const VAZIAS2 = new Set('a o as os um uma uns umas de da do das dos em na no nas nos por pela pelo para com sem e ou mas que se como quando onde porque já não nem mais muito tão também só ainda então ele ela eles elas seu sua dele dela isso isto aquilo esse essa este esta aquele aquela era foi ser estava tinha havia é são ao aos à às num numa'.split(' '));
// v4.0: figurantes por ambiente vêm do pacote do universo (vocabulario.figurantes)
// ── narratologia aplicada (v1.7)
// Barthes: núcleos (acontecimentos que mudam o mundo) × catálises; Labov: avaliação antes do núcleo e coda no fim da cena;
// Genette: duração (sumário iterativo e elipse entre cenas); Propp: funções do conto marcadas no plano.
const AVALIACAO = ['Foi aí que alguma coisa mudou.', 'O que veio depois ele ia lembrar por muito tempo.', 'Então aconteceu o que ninguém esperava.', 'Mais tarde, ele diria que tudo começou ali.', 'Nada naquele dia indicava o que estava para acontecer.', 'E, de repente, deixou de ser um dia comum.'];
// núcleos compostos (cada vaga com várias opções): f(sujeito, outro, assunto, escolher) → [texto, componente, valor]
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
/** v4.94 · P08-C-01: importância de base por tipo de cena (o confronto e a decisão pesam; a pausa e a viagem, pouco). */
const IMPORTANCIA_TIPO_CENA = { luta: 0.8, decisao: 0.8, ameaca: 0.7, portal: 0.6, proposta: 0.6, alianca: 0.6, investigacao: 0.55, segredo: 0.55, politica: 0.5, conversa: 0.45, treino: 0.45, cura: 0.45, percepcao: 0.4, interior: 0.3, viagem: 0.25, pausa: 0.2 };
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
// C2: mentiras genéricas e a verdade por trás (escritas para o motor)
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

// ───────────────────────── bancos combinatórios (v1.6): partes que se combinam sem repetir ─────────────────────────
/** Pensamentos montados: [abertura] + sujeito + verbo da mente + objeto. */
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

// ───────────────────────── escritor ─────────────────────────
/**
 * Escreve uma obra (vários capítulos longos) num universo.
 * @param opcoes { universo: UNIVERSO_PADRAO, capitulos: 1–100, palavras: 5000, semente, plano?: [...],
 *   fixos?: [{capitulo, central, contra, cenas}], protegidos?: ['G', ...] (não se ferem) }
 * Além do plano escrito, o diretor estende a obra em arcos de 5 capítulos (treino → investigação → luta → conversa → política/aliança).
 */
// v4.0 · multiverso: técnicas que o viajante consegue usar no destino; se perdeu a defesa ou a percepção, sobra o corpo
const RESERVA_VIAJANTE = { defesa: { nome: 'os próprios reflexos', tipo: 'defesa', custo: 0, efeito: 'ele se jogou para o lado no último instante', estado: 'reserva' }, percepcao: { nome: 'a atenção de sempre', tipo: 'percepcao', custo: 2, efeito: 'ele reparou em cada detalhe ao redor, devagar, como quem aprende a ler de novo', estado: 'reserva' } };
function tecnicasDoViajante(v) { const ok = v.habilidades.filter((t) => t.funciona); for (const tp of ['defesa', 'percepcao']) if (!ok.some((t) => t.tipo === tp)) ok.push(RESERVA_VIAJANTE[tp]); if (!ok.some((t) => t.tipo === 'ataque')) ok.push({ nome: 'os punhos', tipo: 'ataque', custo: 0, efeito: 'ele bateu com tudo o que tinha', estado: 'reserva' }); return ok; }
// termos do piloto que dizem respeito ao protagonista e aos poderes dele seguem o universo de origem do viajante
function termosComViajante(U, v) { const t = { ...(U.termos || {}) }; const o = UNIVERSOS[v.origem.id]?.termos || {}; for (const k of TERMOS_DO_PROTAGONISTA) { if (o[k]) t[k] = o[k]; else delete t[k]; } if (!o[PROTAGONISTA_PILOTO] && v.identidade.nome !== PROTAGONISTA_PILOTO) { t[PROTAGONISTA_PILOTO] = { t: v.identidade.nome }; for (const k of TERMOS_DA_FAMILIA) t[k] ||= { t: k }; } return t; }
export function escreverObra(opcoes = {}) { const it = gerarObra(opcoes); let r; while (!(r = it.next()).done); return r.value; }
/** Mesma obra, capítulo a capítulo (para a interface não travar): for (const cap of gerarObra(op)) … */
/** v4.57 · P02-D-01: os subsistemas que sorteiam de geradores próprios (cada um com o seu estado no checkpoint). */
export const SUBSISTEMAS_DECISAO = Object.freeze(['enredo', 'afeto', 'saga', 'rede', 'metas', 'planoCena', 'relogio']);
export function* gerarObra(opcoes = {}) {
  opcoes = { ...opcoes };
  const U0 = opcoes.pacote ? carregarPacote(opcoes.pacote) : UNIVERSOS[opcoes.universo || UNIVERSO_PADRAO];
  if (!U0) throw new Error(`universo desconhecido: "${opcoes.universo}". Disponíveis: ${Object.keys(UNIVERSOS).join(', ')} (ou passe opcoes.pacote)`);
  if (U0.enredo === 'generico') { if (opcoes.retomar || opcoes.checkpointACada) throw new Error('enredo genérico: checkpoint e retomada ainda não existem (refaça a obra, é barato)'); return yield* gerarObraGenerica(opcoes, U0); } // v4.45 · BUG-024
  // v4.0 · multiverso: um viajante (adaptarViajante) assume o papel de protagonista levando identidade e poderes adaptados
  const LIMV = validarLimites(opcoes.limites); if (LIMV.erros.length) throw new Error('limites inválidos: ' + LIMV.erros.join('; '));
  const LIM = LIMV.limites; // v4.0 · seção 68
  const ORC = opcoes.orcamentos ? criarOrcamentos(opcoes.orcamentos, { relogio: opcoes.relogioOrcamento || Date.now }) : null; // v5.27 · P15-D-01
  const VIAJ = opcoes.viajante || null;
  // v4.59 · BUG-022: o que o viajante trouxe e ainda funciona: um nome do léxico (ou um nome feito na hora, com o mesmo formato)
  const PERTENCES = (VIAJ?.inventario || []).map((x) => (typeof x === 'string' ? { nome: x, funciona: true } : x)).filter((x) => x?.nome && x.funciona !== false).map((x) => NOMES_PROSA.find((n) => n.s === x.nome) || { g: /a$|ção$|dade$|gem$/.test(x.nome.split(' ')[0]) ? 'f' : 'm', s: x.nome, p: x.nome.replace(/^(\S+)/, '$1s'), cl: ['peq', 'mini'], amb: ['*'] });
  const U = VIAJ ? { ...U0, tecnicas: { ...U0.tecnicas, G: tecnicasDoViajante(VIAJ) }, termos: termosComViajante(U0, VIAJ) } : U0;
  const FIGURANTES = U.figurantes; const VOC = criarVocabulario(U); // termos do piloto → termos do universo
  // seis formas de arco (Jockers; Reagan et al.): a sorte-alvo do capítulo puxa os desfechos
  const FORMA = FORMAS[opcoes.arco] ? opcoes.arco : null;
  // funções do narrador (Parte 25, F2): pesos > 1 dão mais frases da função; < 1, menos
  const PESO = { representar: 1, enunciar: 1, descrever: 1, interiorizar: 1, expor: 1, ...(opcoes.funcoes || {}) };
  const RNGS = {}; const RNG = (n) => (RNGS[n] = gerador(String(opcoes.semente ?? 'obra') + '|' + n)); // v4.3: geradores nomeados (estado no checkpoint)
  // v4.51 · P15-C-01 (caminho A): com `experimento.decisaoSeparada`, cada subsistema de decisão tem o seu gerador,
  // ressemeado por capítulo com semente derivada de (obra, subsistema, capítulo), e as ações do mundo de cada cena saem de
  // um roteiro sorteado por (obra, capítulo, cena) — a prosa ('obra') só decide a forma de dizer. `sementeLinguagem`
  // troca só a semente da prosa (a perturbação linguística dos testes).
  const EXPR = opcoes.experimento || {}; const DEC = EXPR.decisaoSeparada ?? !(EXPR.decisaoJunta || EXPR.fluxoAntigo); // v4.56 · P15-C-01: a decisão separada da prosa é o padrão; experimento.decisaoJunta volta ao modo anterior
  const rnd = EXPR.sementeLinguagem ? (RNGS.obra = gerador(String(opcoes.semente ?? 'obra') + '|obra|' + EXPR.sementeLinguagem)) : RNG('obra');
  const SUBSISTEMAS = SUBSISTEMAS_DECISAO;
  const rndDe = (n) => (!DEC ? rnd : RNGS['sub:' + n] || RNG('sub:' + n)); if (DEC) for (const n of SUBSISTEMAS) rndDe(n);
  const hashSem = (t) => { let h = 2166136261; for (const ch of t) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return h | 0; };
  const ressemear = (cap) => { if (!DEC) return; for (const n of SUBSISTEMAS) RNGS['sub:' + n].estadoRng = hashSem(`${opcoes.semente ?? 'obra'}|${n}|${cap}`); };
  const rndPC = rndDe('planoCena');
  // v4.3 · funções criadas durante a obra são nomeadas (fábrica + argumentos) para entrar no checkpoint e ser recriadas
  const FAB = {
    recTecnica: (tc) => () => (E.mundo.controle[tc] >= 1 ? 'paga' : false),
    recMentira: (mt0) => () => (mt0.desmentida ? 'revelada' : false),
    implicaMandante: () => (k) => [{}, {}, { A: 0.3, X: 1.6, ramo: 1.8 }, { X: 2.2, ramo: 0.8 }, { X: 6, ramo: 0.2, A: 0.2 }][k],
    recMandante: () => () => (NI.misterios.find((m) => m.id === 'mandante')?.revelacaoFinal ? 'paga' : false),
    recRetorno: (id0, c0) => () => ((vistoCap.get(id0) ?? 0) > c0 ? 'retornou' : false),
    recPrenuncio: (c) => () => (capitulos[c + 1] ? (capCompleto(c + 1).plano.includes('luta') ? 'paga' : 'quebrada') : false),
    recPromessa: (g) => () => (['concluido', 'cumprido'].includes(g.estado) ? 'cumprida' : ['frustrado', 'quebrada', 'abandonado'].includes(g.estado) ? 'quebrada' : false),
  };
  const alvoPalavras = Math.max(1000, Math.min(12000, Number(opcoes.palavras) || 5000));
  const INT_CENA = { atual: null }; // v4.40 · P06-B-02: intenção da cena em curso (vai para as ações que a prosa faz acontecer)
  const RASTRO = new Map(); // v4.29 · P15-F-01: capítulo → { arco, título, cenas, decisão }
  const plano = JSON.parse(JSON.stringify(opcoes.plano || U.plano || PLANO_PILOTO));
  const NIVEL_CANONE = opcoes.fidelidadeCanonica ?? 0.5; const CANONE_PLANO = aplicarCanoneAoPlano(plano, U.eventosCanonicos, NIVEL_CANONE); // v4.0 · seção 63
  // v6 · BUG-016: sem teto arbitrário de 1.000; número inteiro, finito, de 1 a 10 milhões (obras longas pedem limites de memória)
  if (opcoes.capitulos != null && !(Number.isInteger(Number(opcoes.capitulos)) && Number(opcoes.capitulos) >= 1 && Number(opcoes.capitulos) <= 1e7)) throw new Error(`capítulos inválido: ${opcoes.capitulos} (inteiro de 1 a 10.000.000)`);
  const nCap = Number(opcoes.capitulos) || plano.length;
  // diretor: estende o plano em arcos quando a obra passa do piloto
  const rndD = RNG('diretor');
  const ARCO = [
    { central: 'treino', titulos: ['Mais rápido que ontem', 'O limite do Infinito', 'Disciplina'], cenas: ['treino', 'interior', 'conversa', 'treino', 'pausa', 'treino', 'interior', 'conversa', 'treino'] },
    { central: 'investigacao', titulos: ['Rastros', 'O que o templo escondia', 'Perguntas sem dono'], cenas: ['viagem', 'investigacao', 'percepcao', 'investigacao', 'interior', 'conversa', 'investigacao', 'pausa', 'interior'] },
    { central: 'luta', contra: 'inimigo', titulos: ['Noite de maldições', 'Mais uma sombra', 'Sem plateia'], cenas: ['investigacao', 'viagem', 'luta', 'cura', 'interior', 'conversa', 'pausa', 'luta', 'interior'] },
    { central: 'conversa', titulos: ['O que não se diz', 'Doces e segredos', 'Uma tarde comum'], cenas: ['pausa', 'conversa', 'interior', 'conversa', 'pausa', 'conversa', 'interior', 'conversa', 'interior'] },
    { central: 'politica', titulos: ['A sala dos velhos', 'Herdeiro', 'Peças no tabuleiro'], cenas: ['politica', 'interior', 'segredo', 'conversa', 'politica', 'pausa', 'interior', 'conversa', 'decisao'] },
  ];
  // jogadas de Propp: cada arco é uma sequência de funções (dano → reparação, ardil → recusa, encontro de aliado, passagem entre reinos)
  ARCO.push(
    { central: 'luta', contra: 'A2', titulos: ['O preço do contrato', 'Sombras pagas', 'A volta do assassino'], cenas: ['ameaca', 'investigacao', 'conversa', 'luta', 'cura', 'interior', 'conversa', 'pausa', 'decisao'], tipo: 'dano' },
    { central: 'proposta', titulos: ['Uma oferta gentil', 'O monge', 'Palavras doces'], cenas: ['proposta', 'interior', 'conversa', 'segredo', 'pausa', 'conversa', 'interior', 'decisao', 'treino'], tipo: 'ardil' },
    { central: 'alianca', com: 'B2', titulos: ['Um aliado improvável', 'Sombras amigas', 'Dois contra o mundo'], cenas: ['viagem', 'conversa', 'investigacao', 'alianca', 'pausa', 'treino', 'conversa', 'interior', 'pausa'], tipo: 'aliado' },
    { central: 'portal', titulos: ['A fenda', 'Outro céu', 'Do outro lado'], cenas: ['percepcao', 'interior', 'investigacao', 'portal', 'interior', 'conversa', 'viagem', 'decisao', 'pausa'], tipo: 'reino' },
  );
  for (const f of opcoes.fixos || []) if (plano[f.capitulo - 1]) Object.assign(plano[f.capitulo - 1], f);
  const protegidos = new Set(opcoes.protegidos || []);

  // agentes
  const P = {};
  for (const p of U.elenco) P[p.id] = { ...p, energia: 100, ferido: false, vivo: true, saber: new Set(), rel: {} };
  if (VIAJ) { const v = VIAJ.identidade; Object.assign(P.G, { nome: v.nome, genero: v.genero, apelidos: v.apelidos, voz: v.voz, tracos: v.tracos, excecoes: v.excecoes, ferido: VIAJ.ferimentos.ferido, energia: VIAJ.ferimentos.energia, saber: new Set(VIAJ.conhecimentos), inventario: VIAJ.inventario, ausentes: VIAJ.ausentes, objetivosAnteriores: VIAJ.objetivos, memoriasAnteriores: VIAJ.memorias, viajante: true }); }
  // Fase 2: núcleo semântico — IDs, histórico de eventos imutável, projeção, grafo, regras (não usa o gerador aleatório)
  // v4.6 · BUG-031: armazenamento frio síncrono (opcoes.frio: criarFrio(baseArquivo(...)) no Node, baseOPFS no Worker);
  // com janela de memória e sem frio dado, um frio em memória mantém o mesmo comportamento (sem economia)
  const FRIO = opcoes.frio || (LIM.historicoEmMemoria ? criarFrio() : null);
  const NUC = criarNucleo({ universo: U.nome, personagens: P, frio: opcoes.experimento?.entidadesForaQuentes ? null : FRIO });
  const MEM = criarMemoria({ nucleo: NUC, frio: FRIO, normalizacaoFixa: opcoes.experimento?.normalizacaoMaximo ? null : (opcoes.experimento?.normalizacaoFixa ?? 0.062), consultaSemContexto: !!opcoes.experimento?.consultaSemContexto, blocosFrios: !opcoes.experimento?.blocosQuentes }); // v4.16 · BUG-031-09: escala fixa por padrão (A/B: melhor nas 3 amostras) // Fase 3: memória hierárquica sobre o histórico do núcleo
  // Fase 4: agentes BDI (necessidades, personalidade, GOAP, teoria da mente, relações em 18 dimensões, simulação fora de cena)
  const SIMULADOS = LIM.agentesDetalhados >= 99 ? null : ['A', 'A2', 'X', 'M', 'B', 'B2', ...Object.keys(P)].filter((k, i, a) => k !== 'G' && P[k] && a.indexOf(k) === i).slice(0, LIM.agentesDetalhados);
  const PERFIS_ELENCO = perfisDoElenco(P, U.origem); /* P18-B-02: perfis do universo, ou gerados da ficha */
  const AG = criarAgentes({ P, perfis: PERFIS_ELENCO, nucleo: NUC, semente: `${opcoes.semente ?? ''}|${U.nome}`, simulados: SIMULADOS, fatorPlanejamento: LIM.fatorPlanejamento, limiteCacheGOAP: opcoes.experimento?.limiteCacheGOAP ?? 512, evolucaoRelacional: !opcoes.experimento?.semEvolucaoRelacional, utilidadePorCriterios: !!opcoes.experimento?.utilidadePorCriterios, custoDeAbandono: !!opcoes.experimento?.custoDeAbandono, deliberadorCriterios: opcoes.experimento?.deliberadorCriterios ?? 0, psicologia: opcoes.experimento?.psicologia ?? 0, conflitoNaGeracao: !!opcoes.experimento?.conflitoNaGeracao, planosDeMetas: !!opcoes.experimento?.planosDeMetas, /* P18-C-02: experimento (A/B neutro; como padrão mudava a história de sementes de teste sem ganho) */ ...(U.origem?.criterios ? { criterios: estenderCriterios(U.origem.criterios) } : {}), ...(U.origem?.fontes ? { fontes: estenderFontes(U.origem.fontes) } : {}) });
  if (VIAJ?.personalidade && AG.A.G) { Object.assign(AG.A.G.tracos, VIAJ.personalidade); Object.assign(AG.A.G.tracosBase, VIAJ.personalidade); }
  // Fase 5: inteligência narrativa (ritmo, HTN + busca em feixe, contratos de cena, preparação e pagamento, mistérios, leitor)
  const NI = criarNarrativa({ nCap, rnd: rndD, genero: opcoes.genero || U.genero || 'realista', largura: LIM.larguraFeixe, ritmoAntigo: !!opcoes.experimento?.ritmoAntigo, forcaRitmo: opcoes.experimento?.forcaRitmo ?? 3, faseDoCapitulo: opcoes.experimento?.ritmoPorPosicao ? null : (cap) => ARC.faseParaRitmo(cap), controleDiretor: opcoes.experimento?.controleAntigo || opcoes.experimento?.ritmoPorPosicao ? null : (cap) => { const sg = ARC.faseParaRitmo(cap); const ac = ARC.doCapitulo(cap - 1); const grande = ac.climax && (ac.climaxNiveis || []).some((n) => n !== 'subarco'); return { alvo: DIM.alvoDe(sg).tensao, medidas: DIM.ultimos(3).map((x) => ({ cap: x.cap, tensao: x.tensao, acao: x.acao, emocao: x.emocao })), arco: sg?.arco ?? null, fase: sg?.fase ?? null, climax: ac.climax ? (grande ? 'grande' : 'pequeno') : null }; }, /* v4.77 · P07-C-01 */ partes: { semDescompressao: !!opcoes.experimento?.semDescompressao, semSaturacao: !!opcoes.experimento?.semSaturacao, semMemoriaTipos: !opcoes.experimento?.memoriaTipos }, /* v4.78 · P07-C-02 */ pesoFase: opcoes.experimento?.pesoFase ?? 0 , semAlternativasPrep: !!opcoes.experimento?.semAlternativasPrep}); // A/B v4.73: ligar a fase ao alvo (0,5 ou 1) melhora o ritmo mas troca notas do texto (0,5: antiga −0,10, t −2,0; 1: emocional −0,47, t −2,5). Fica desligado até a P07-C-01 // v4.73 · P07-A-02: o ritmo segue a fase do arco
  const GC = criarGrafoCausal(NUC, { semPoda: !!opcoes.experimento?.causalCompleto, motivos: (e) => AG.porQueEvento(e) }); /* P18-B-03: por quê de dentro do agente */
  const SIT = { compostas: 0, invalidas: 0, usadas: 0, narradas: 0, porConflito: {}, porCena: {}, historico: [], ultimas: [] }; /* P12-A-01: situações compostas (estado da obra, entra no checkpoint) */
  const MOTIVO_NARRADO = criarPoliticaDeMotivo(undefined, { limite: opcoes.experimento?.limiteMotivoExplicado ?? 0.5, janelaRepeticao: opcoes.experimento?.janelaSilencio ?? 0 }); /* subtexto atrás do experimento subtextoDeMotivo (o A/B não aprovou como padrão); sem ele, a política só mede */ /* P18-B-03: o narrador revela o motivo só quando serve */ // grafo causal tipado sobre o histórico do núcleo
  let dentroDeTentativa = 0; const emissoesEmTentativa = {}; const DIARIO = []; // diário do candidato: desfaz o que ele mudou fora do núcleo
  const anotar = (fn) => { if (dentroDeTentativa && !EXP.semTransacaoProsa && !planejando) DIARIO.push(fn); }; // v4.2 · P01-B: rastreia emissão definitiva feita por candidato
  // v4.7 · BUG-032: "ferido" e "vivo" de cada personagem têm uma fonte só, o núcleo. Ler consulta a projeção (com a
  // transação aberta); escrever emite o acontecimento (ferir, curar, morrer), que passa pelas restrições e fica no histórico
  // v4.7 · BUG-032: as relações entre personagens também têm uma fonte só, o núcleo. P[a].rel[b] é uma vista: ler consulta
  // a projeção; escrever (inclusive r.confianca = …) emite mudar_relacao com o valor novo. Os pares e campos usados ficam
  // registrados para a vista se comportar como o objeto de antes (mesmas chaves, mesma ordem)
  const CAMPOS_REL = ['afeto', 'confianca', 'medo', 'respeito', 'rivalidade'];
  const relPares = new Map(); const relExtras = new Map(); const vistas = new Map(); let CAUSA_REL = null;
  const temCampo = (k, c) => CAMPOS_REL.includes(c) || !!relExtras.get(k)?.includes(c);
  const ajustarRel = (a, b, c, x) => {
    const k = a + '|' + b; if (!CAMPOS_REL.includes(c)) { const l = relExtras.get(k) || relExtras.set(k, []).get(k); if (!l.includes(c)) l.push(c); }
    const antes = NUC.relacaoDe(a, b, c); if (x === antes) return;
    emitir('mudar_relacao', { agente: a, paciente: b, delta: +(x - antes).toFixed(4), valor: x }, { campo: c, intencao: CAUSA_REL?.intencao ?? 'mudança de relação', fonte: 'relacao' });
  };
  const vistaRel = (a, b) => { const k = a + '|' + b; let v = vistas.get(k); if (v) return v;
    v = new Proxy({}, { get: (_, c) => (typeof c === 'string' && temCampo(k, c) ? NUC.relacaoDe(a, b, c) : undefined), set: (_, c, x) => { ajustarRel(a, b, c, x); return true; }, has: (_, c) => temCampo(k, c),
      ownKeys: () => [...CAMPOS_REL, ...(relExtras.get(k) || [])], getOwnPropertyDescriptor: (_, c) => (temCampo(k, c) ? { enumerable: true, configurable: true, writable: true, value: NUC.relacaoDe(a, b, c) } : undefined), deleteProperty: () => true });
    vistas.set(k, v); return v; };
  const relDe = new Map();
  const relDo = (a) => { let r = relDe.get(a); if (r) return r;
    const pares = () => relPares.get(a) || [];
    r = new Proxy({}, { get: (_, b) => (typeof b === 'string' && pares().includes(b) ? vistaRel(a, b) : undefined),
      set: (_, b, obj) => { const l = relPares.get(a) || relPares.set(a, []).get(a); if (!l.includes(b)) l.push(b); for (const [c, x] of Object.entries(obj || {})) if (x !== 0 || !CAMPOS_REL.includes(c)) vistaRel(a, b)[c] = x; return true; },
      has: (_, b) => pares().includes(b), ownKeys: () => [...pares()], getOwnPropertyDescriptor: (_, b) => (pares().includes(b) ? { enumerable: true, configurable: true, writable: true, value: vistaRel(a, b) } : undefined), deleteProperty: (_, b) => { const l = relPares.get(a); const i = l ? l.indexOf(b) : -1; if (i >= 0) l.splice(i, 1); return true; } }); // v4.44: tirar o par (a tentativa descartada que o criou)
    relDe.set(a, r); return r; };
  const fonteRelacoes = () => {
    if (EXP.semNucleo) return;
    for (const id of Object.keys(P)) { const ini = P[id].rel || {}; delete P[id].rel; Object.defineProperty(P[id], 'rel', { enumerable: true, configurable: true, get: () => relDo(id), set: () => { throw new Error('rel é uma vista do núcleo'); } }); for (const [b, x] of Object.entries(ini)) relDo(id)[b] = x; }
  };
  let CAUSA_FISICA = null; // causas e intenção do que está acontecendo agora (a resolução de uma cena)
  const fonteFisica = () => {
    if (EXP.semNucleo) return;
    for (const id of Object.keys(P)) {
      const p = P[id]; const f0 = !!p.ferido, v0 = p.vivo !== false; delete p.ferido; delete p.vivo;
      Object.defineProperty(p, 'ferido', { enumerable: true, configurable: true, get: () => !!NUC.fisicoDe(id).ferido, set: (x) => { if (!!x !== !!NUC.fisicoDe(id).ferido) emitir(x ? 'ferir' : 'curar', { paciente: id }, { causas: CAUSA_FISICA?.causas || [], intencao: CAUSA_FISICA?.intencao || (x ? 'ficou ferido' : 'sarou'), fonte: 'personagem' }); } });
      Object.defineProperty(p, 'vivo', { enumerable: true, configurable: true, get: () => NUC.fisicoDe(id).vivo !== false, set: (x) => { if (x === false && NUC.fisicoDe(id).vivo !== false) emitir('morrer', { paciente: id }, { causas: CAUSA_FISICA?.causas || [], intencao: CAUSA_FISICA?.intencao || 'morreu', fonte: 'personagem' }); else if (x !== false && NUC.fisicoDe(id).vivo === false) throw new Error(`${id} está morto no núcleo: não volta por atribuição`); } });
      if (f0) p.ferido = true; if (!v0) p.vivo = false;
      // v4.10 · P03-C-03: energia também mora no núcleo; mudar é um acontecimento direto (como antes, não é desfeito com o candidato)
      if (!EXP.energiaAntiga) { const e0 = p.energia; delete p.energia; NUC.emitir('mudar_estado', { objeto: NUC.entidade('pers:' + id), atributo: 'energia', valor: e0 }, { fonte: 'personagem', intencao: 'energia inicial' }); Object.defineProperty(p, 'energia', { enumerable: true, configurable: true, get: () => NUC.estadoDe(id, 'energia') ?? e0, set: (x) => { if (x !== (NUC.estadoDe(id, 'energia') ?? e0)) NUC.emitir('mudar_estado', { objeto: NUC.entidade('pers:' + id), atributo: 'energia', valor: x }, { fonte: 'personagem', intencao: 'energia' }); } }); }
      // v4.10 · P03-C-01: a ficha de conhecimento também é vista do núcleo — saber.add emite o acontecimento 'saber'
      if (!EXP.saberAntigo) { const s0 = [...(p.saber || [])]; delete p.saber; const vista = vistaSaber(id); Object.defineProperty(p, 'saber', { enumerable: true, configurable: true, get: () => vista, set: () => { throw new Error('saber é uma vista do núcleo'); } });
      for (const f of s0) vista.add(f); }
    }
  };
  // v4.10 · P03-D-04: técnica usada = operador do sistema de poder do pacote (custo, limite e fracasso declarados em acoes.json)
  const SIS_PODER = U.origem?.acoes?.sistema || null;
  if (!opcoes.experimento?.semNucleo) instalarAcoes(NUC, { pacote: U.origem });
  // v4.22 · P04-A-04: a técnica praticada pode custar menos energia (domínio por técnica). A/B com o mesmo avaliador piorou (fator 0,5: nova −0,10; 0,2: multi −0,15) — fica em experimento.procedural
  const custoTecnica = (id, t) => (!opcoes.experimento?.procedural || !SIS_PODER ? t.custo : Math.max(1, Math.round(t.custo * (1 - (opcoes.experimento?.fatorProcedural ?? 0.5) * MEM.dominio(id, SIS_PODER.operador + ':' + t.nome)))));
  const gastarTecnica = (id, t) => { const custo = custoTecnica(id, t); if (opcoes.experimento?.semNucleo || opcoes.experimento?.energiaAntiga || !SIS_PODER) { P[id].energia -= custo; return; } executarAcao(NUC, SIS_PODER.operador, { agente: id, tema: t.nome, custo }, { tentativa: false, pacote: U.origem, intencao: 'usar ' + t.nome }); };
  /** Vista do conhecimento de um personagem no núcleo, com a interface de Set que o resto do código usa. */
  const vistaSaber = (id) => ({
    has: (f) => NUC.sabe(id, f),
    add(f) { if (!NUC.sabe(id, f)) emitir('saber', { agente: id, fato: f }, { intencao: 'ficha', fonte: 'personagem' }); return this; },
    get size() { return NUC.fatosDe(id).length; },
    [Symbol.iterator]: () => NUC.fatosDe(id)[Symbol.iterator](),
    forEach: (fn) => NUC.fatosDe(id).forEach((f) => fn(f, f)),
  });
  let planejando = 0; // v4.26 · P03-G-01: emissões do plano da frase são definitivas (o evento vem antes do texto)
  const emitir = (...a) => { if (dentroDeTentativa && !a[2]?.transacional && !planejando && !a[2]?.planejado) { if (opcoes.auditarTransacoes) emissoesEmTentativa[a[0]] = (emissoesEmTentativa[a[0]] || 0) + 1; if (!EXP.semTransacaoProsa) a[2] = { ...(a[2] || {}), transacional: true }; } return EXP.semNucleo ? null : NUC.emitir(...a); };
  let objLidos = 0; // objetivos: toda transição do registro de objetivos vira evento (promessas, metas, ameaças)
  const sincObjetivos = (O) => { if (!O?.log) return; for (; objLidos < (O.baseLog || 0) + O.log.length; objLidos++) { const x = O.log[objLidos - (O.baseLog || 0)]; emitir('objetivo', { agente: x.dono, objetivo: { id: x.id, descricao: x.descricao, tipo: x.tipo, dono: x.dono }, estado: x.para }, { intencao: x.causa || null }); } };
  const rel = (a, b) => (P[a].rel[b] ||= { afeto: 0, confianca: 0, medo: 0, respeito: 0, rivalidade: 0 });
  // v4.87 · P05-F-01: mudança de relação do enredo que antes era escrita direto: agora passa pelo registro (com causa e pela
  // vista do núcleo), sem as derivações nos agentes e sem a cobrança adiada — o mesmo efeito de antes, agora rastreável
  const registrarRel = (a, b, campo, d, cap0, causa) => { const r = rel(a, b); const antes = r[campo]; CAUSA_REL = { intencao: causa }; r[campo] = Math.max(-10, Math.min(10, r[campo] + d)); CAUSA_REL = null; if (r[campo] !== antes) registro.push({ capitulo: cap0, entidade: P[a].nome, componente: `relação com ${P[b].nome} · ${campo}`, antes, depois: r[campo], causa }); };
  const mudarRel = (a, b, campo, d, cap0, causa) => { /* v4.7: o acontecimento sai da atribuição em r[campo] (vista do núcleo), com esta causa */ if (dentroDeTentativa) { const rAg = AG.R[a]?.[b] ? { ...AG.R[a][b] } : null; const nh = AG.historicoRel?.length ?? 0; const r0 = { ...rel(a, b) }; const nReg = registro.length; anotar(() => { if (rAg) Object.assign(AG.R[a][b], rAg); else if (AG.R[a]) delete AG.R[a][b]; if (AG.historicoRel) AG.historicoRel.length = nh; registro.length = nReg; }); /* a relação volta sozinha: o núcleo descarta a transação */ void r0; } AG.deEnredo(a, b, campo, d, causa, cap0); const r = rel(a, b); const antes = r[campo]; CAUSA_REL = { intencao: causa }; r[campo] = Math.max(-10, Math.min(10, r[campo] + d)); CAUSA_REL = null; registro.push({ capitulo: cap0, entidade: P[a].nome, componente: `relação com ${P[b].nome} · ${campo}`, antes, depois: r[campo], causa });
    // K2: mágoa grande não some — volta dias depois como cobrança
    if ((d <= -2 || (antes > -2 && r[campo] <= -2)) && ['afeto', 'confianca', 'respeito'].includes(campo) && (a === 'G' || b === 'G') && agenda.length < 40) agenda.push({ dia: REL.dia + 3 + Math.floor(rnd() * 6), quem: a === 'G' ? b : a, motivo: causa, desde: cap0 }); };
  const registro = []; const REGISTRO_VIAJANTE = []; // v4.4: o que saiu do registro e a travessia de universo ainda lê
  const DO_VIAJANTE = (r) => r.componente === 'conhecimento' || r.componente === 'objetivo da cena';
  let sitRef = null; // K4: o que foi plantado e colhido prepara o próximo desfecho
  opcoes.vies = () => (FORMA ? 0.4 * sorteAlvo(FORMA, capAtual, nCap) : 0) + (sitRef?.bonusDesfecho || 0);
  // v4.80 · P07-D-02: o enredo consulta o modelo do leitor antes de aceitar um resultado (o absurdo é vetado)
  const raizArco = (g) => { let x = g, n = 0; while (x && x.escala === 'curto' && x.pai && n++ < 20) x = E.O.porId(x.pai); return x && x.escala !== 'curto' ? x.id : null; };
  const vetarResultado = opcoes.experimento?.semVetoAbsurdo ? null : ({ tipo, g, res, dist, cap, contra, outro }) => {
    const arco = raizArco(g) ?? E.foco?.(tipo)?.id ?? null; const fase = arco ? ARC.arco(arco)?.fase : null;
    const falha = res === 'nao' || res === 'naoEPior'; const preparado = falha ? (contra || !!P.G?.ferido || ['complicacao', 'escalada', 'crise'].includes(fase)) : (outro || ['desenvolvimento', 'climax'].includes(fase));
    return LI.avaliarResultado({ cap, arco, objetivo: g?.id ?? null, res, dist, preparado, tipo });
  };
  const E = criarEnredo(P, rndDe('enredo'), (l, k, o) => (DEC ? escolherD(l, 'enr:' + k, rndDe('enredo')) : escolher(l, k, o)), vetarResultado ? { ...opcoes, vetarResultado } : opcoes);
  if (!opcoes.experimento?.relacoesSemCausa) E.definirGancho('cumprida', (p, cap) => { registrarRel(p.para, 'G', 'confianca', 2, cap, `${P.G.nome} cumpriu a promessa de ${p.descricao}`); AG.reputacao('G', 0.5, `cumpriu a promessa de ${p.descricao}`, cap, [p.para]); }); // v4.87 · P05-F-01
  // Parte 23: afeto (emoção, humor, temperamento), motivos (16 desejos, hierarquia ser → ação), obstáculos e gatilhos
  let capAtual = 1;
  const AF = criarAfeto(P, rndDe('afeto'), (l, k) => (DEC ? escolherD(l, 'af:' + k, rndDe('afeto')) : escolher(l, k)), (a, b, campo, d, causa) => mudarRel(a, b, campo, d, capAtual, causa));
  const MOT = criarMotivos(P, rnd, (l, k) => escolher(l, k), (id) => E.O.lista.find((g) => g.id === id), PERFIS_ELENCO);
  const OB = criarObstaculos(rnd, (l, k) => escolher(l, k));
  const saberes = {}; // K3: quem sabe de cada fato (o protagonista sabe tudo o que viveu)
  let barradosK3 = 0;
  const SG = criarSaga({ P, E, AF, MOT, OB, rnd: rndDe('saga'), esc: (l, k) => (DEC ? escolherD(l, 'sg:' + k, rndDe('saga')) : escolher(l, k)), nCap, opcoes });
  const ARC = criarArcos({ nomeDe: (x) => P[x]?.nome ?? x }); // v4.71 · P07-A-01: arcos simultâneos com identidade e estado, lidos dos objetivos
  const DIM = criarDimensoes({ genero: opcoes.generoNarrativo || U.generoNarrativo || opcoes.genero || U.genero || 'realista', metasUniverso: U.metasDiretor }); // v4.75 · P07-B-01: 28 dimensões por cena, capítulo, arco e obra; v4.76 · P07-B-02: metas por gênero, arco e cena (só mede e compara)
  const LI = criarLeitorInformacional(); // v4.79 · P07-D-01: suspense, curiosidade e surpresa pelo modelo do leitor (bits)
  const PN = criarPerguntasNarrativas(); // v4.81 · P07-E-01: perguntas narrativas persistentes (seção 67) e gestão da estagnação
  // v4.83 · P07-G-01: tema principal e motivos (seção 71) — do manifesto ou do perfil do protagonista; pesam nas escolhas sem obrigar menção
  const THM = opcoes.experimento?.semTema ? null : criarTemas({ perfil: MOT.perfil('G'), declarados: U.temas || null, genero: P.G?.genero || 'm', rnd: rndDe('tema') });
  // v4.84 · P07-G-02: paralelismos e contrastes entre arcos (a forma de cada arco, comparada); a reflexão no texto passa pelo A/B
  // v4.85 · P07-F-01: preparações na memória persistente — o plantio vira episódio pendente; o pagamento o procura na memória
  // a memória do narrador é uma memória episódica própria (a mesma máquina: índice, frio, canal de pendências), para o plantio
  // não mexer nas lembranças dos personagens; no frio, as chaves dela têm prefixo
  const FRIO_PREP = FRIO && { gravar: (c, k, v) => FRIO.gravar('prep.' + c, k, v), ler: (c, k) => FRIO.ler('prep.' + c, k), apagar: (c, k) => FRIO.apagar('prep.' + c, k), tem: (c, k) => FRIO.tem('prep.' + c, k) };
  const MEMP = opcoes.experimento?.semMemoriaPreparacoes ? null : criarMemoria({ frio: FRIO_PREP, normalizacaoFixa: 0.062 });
  const PMEM = MEMP && criarMemoriaDePreparacoes({ MEM: MEMP });
  const diaAgora = () => { try { return REL.dia; } catch { return 0; } }; // o relógio nasce depois das primeiras preparações
  const plantarPrep = (p, texto, cap) => { if (PMEM && p && p.estado === 'aberta' && !p.memoria) PMEM.plantar(p, { cap, texto, dia: diaAgora() }); };
  const ecos = []; // pagamentos que a obra pode narrar (experimento ecoPreparacoes)
  const FIM_PREP = { feito: false }; // v4.86: o registro dos fios em aberto no fim acontece uma vez
  // v4.86 · P07-F-02: como se diz o fechamento de uma preparação (a janela passou sem pagamento) e o fio que fica em aberto no fim
  const nomeDeOrigem = (o) => (/^mentira de (.+)$/.exec(o || '') || [])[1];
  const textoFechamento = (f) => { const S = P.G.nome; const nome = f.outro && P[f.outro]?.nome;
    return { 'adiada para depois': f.tipo === 'habilidade' ? `${S} deixou o ${f.descricao} para depois; agora havia coisa mais urgente.` : null, despedida: nome && P[f.outro].vivo !== false ? `${S} entendeu que talvez não visse ${nome} tão cedo.` : null,
      quebrada: f.tipo === 'promessa' ? `A promessa de ${f.descricao} tinha ficado para trás, e ${S} sabia que não ia cumpri-la.` : null, arquivada: f.descricao ? `${S} guardou o que tinha visto, ${f.descricao}, sem saber ainda o que queria dizer.` : null,
      mantida: nomeDeOrigem(f.origem) ? `Ninguém tinha desmentido ${nomeDeOrigem(f.origem)}, e a mentira continuava de pé.` : null }[f.alternativa] || null; };
  const textoFioAberto = (p) => { const S = P.G.nome; const nome = p.outro && P[p.outro]?.nome;
    return { habilidade: `O ${p.descricao} ainda não era dele, mas um dia seria.`, pista: p.descricao ? `Ainda havia ${p.descricao}, e ${S} não sabia o que aquilo queria dizer.` : null, promessa: `Ainda faltava ${p.descricao}, e ${S} não tinha esquecido.`, personagem: nome && P[p.outro].vivo !== false ? `${S} pensou em ${nome}, que não via fazia tempo.` : null }[p.tipo] || null; };
  const HR = opcoes.experimento?.retoricaLivre ? null : criarHistoricoRetorico(); // v4.92 · P08-C-04: o que já foi narrado (e afirmado como primeira vez), com o dia
  const PAR = opcoes.experimento?.semParalelos ? null : criarParalelos({ tema: THM?.principal ? TEMAS[THM.principal].chaves : null, protagonista: 'G', nomeDe: (x) => P[x]?.nome ?? x, narrar: !!opcoes.experimento?.reflexaoParalelos });
  // v4.82 · P07-E-02: revela o mandante (o diretor recusa se faltar pista) e explica as falsas pistas — no máximo duas, a dos
  // inocentes que mais pareceram culpados, com o que eles estavam de fato fazendo
  const revelarMandante = (cap, frase, escolher) => {
    const mr = NI.revelar('mandante', 'X', cap); if (!mr || opcoes.experimento?.semExplicarFalsas) return mr;
    const mai = (t) => t.charAt(0).toUpperCase() + t.slice(1);
    for (const ex of (mr.explicacoes || []).filter((x) => x.explicacao && P[x.suspeito]).slice(0, 2)) {
      const varios = ex.evidencias > 1; const sinais = varios ? 'os sinais que pareciam apontar para ' : 'o sinal que parecia apontar para ';
      const formas = [`agora as outras peças também se encaixavam: ${ex.explicacao}; ${sinais}${P[ex.suspeito].nome} nunca ${varios ? 'tiveram' : 'teve'} a ver com ${mr.pergunta}.`, `${sinais}${P[ex.suspeito].nome} se explicava${varios ? 'm' : ''} agora: ${ex.explicacao}, e nada daquilo tinha a ver com ${mr.pergunta}.`];
      const primeira = escolher(formas, 'explicaFalsa'); // v4.93: se a forma sorteada repete um trecho recente, tenta a outra
      for (const f of [primeira, ...formas.filter((x) => x !== primeira)]) if (frase(mai(f), { tipo: 'interior', quem: 'G', funcao: 'explicar', central: true, fonte: 'mistério: falsa pista explicada', revela: 'mandante' }, 'medio')) { ex.narrada = cap; ex.textoNarrado = mai(f); break; }
    }
    return mr;
  };
  // v4.52 · P15-C-04: no modo decisaoSeparada, cada chamada ao enredo, à saga e ao afeto sorteia de uma semente própria —
  // (obra, subsistema, método, capítulo, cena, n-ésima chamada desse método na cena) —, então o que a prosa chamou antes
  // não desloca os sorteios das decisões
  let DEC_CENA = 0; const chamadasDec = new Map();
  const envolverDecisao = (nome, obj) => { if (DEC) for (const k of Object.keys(obj)) { const d = Object.getOwnPropertyDescriptor(obj, k); if (!d || typeof d.value !== 'function' || !d.writable) continue; const f = d.value; obj[k] = (...a) => { const ch = `${nome}|${k}|${capAtual}|${DEC_CENA}`; const n = (chamadasDec.get(ch) || 0) + 1; chamadasDec.set(ch, n); RNGS['sub:' + nome].estadoRng = hashSem(`${opcoes.semente ?? 'obra'}|${ch}|${n}`); return f.apply(obj, a); }; } };
  for (const [nome, obj] of [['enredo', E], ['saga', SG], ['afeto', AF]]) envolverDecisao(nome, obj);
  const escolhasPelaCrenca = [];
  const ultimoPorPai = new Map(); // último desfecho por objetivo maior (para o alívio: deu certo depois de dar errado)
  const pensadosObra = new Set();
  const NOMES_RX = new RegExp('(^|[^\\p{L}])(' + U.elenco.flatMap((p) => [p.nome, ...(p.apelidos || [])]).concat(['ele', 'ela', 'Ele', 'Ela']).map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).sort((a, b) => b.length - a.length).join('|') + ')(?![\\p{L}])', 'gu');
  const adaptacoes = {}; // A6: frase de adaptação do oponente, a usar no próximo encontro
  // diretor por objetivos (D4): depois do piloto, cada capítulo nasce do objetivo mais urgente
  const ARCO_POR_TIPO = { treino: ARCO[0], investigacao: ARCO[1], luta: ARCO[2], conversa: ARCO[3], politica: ARCO[4], dano: ARCO[5], ardil: ARCO[6], aliado: ARCO[7], reino: ARCO[8], contencao: { central: 'luta', contra: 'A', titulos: ['O amigo do outro lado', 'Maldições na cidade', 'O que sobra de uma amizade'], cenas: ['investigacao', 'conversa', 'viagem', 'luta', 'cura', 'interior', 'conversa', 'decisao', 'pausa'] } };
  const titulosUsados = new Set(plano.map((p) => p.titulo));
  const ultimosArcos = [];
  const planejar = (c) => {
    if (!EXP.ritmoPorPosicao) ARC.faseParaRitmo(c + 1); // v4.73 · P07-A-02: fixa a fase do capítulo antes de planejá-lo (também nos capítulos da saga)
    if (SG.ativa(c + 1) && (!plano[c] || (opcoes.sagaDesde != null && c + 1 >= opcoes.sagaDesde))) { plano[c] = SG.planejarCapitulo(c); let t0 = plano[c].titulo, k = 2; while (titulosUsados.has(plano[c].titulo)) plano[c].titulo = `${t0} (${k++})`; titulosUsados.add(plano[c].titulo); }
    if (!plano[c]) {
      E.definirViesRitmo(EXP.semNarrativa ? null : NI.viesArco(c + 1));
      const tipo = E.arcoUrgente(ultimosArcos, EXP.diretorDecide ? null : (cand) => AG.decidirArco('G', c + 1, cand, { peso: EXP.pesoDeliberacao ?? 0.6 }));
      ultimosArcos.push(tipo); if (ultimosArcos.length > 6) ultimosArcos.shift();
      const decisaoArco = EXP.diretorDecide ? { decisor: 'diretor', escolha: tipo } : { decisor: 'protagonista', ...(AG.ultimaDecisaoArco()?.cap === c + 1 ? AG.ultimaDecisaoArco() : { escolha: tipo }) }; // v4.29 · P15-F-01: a decisão que gerou o capítulo
      const a = ARCO_POR_TIPO[tipo] || ARCO[3];
      let cenas = [...a.cenas]; let metodoPlano = null;
      // Fase 5: a ordem (e, quando o estado pede, a composição) das cenas sai do HTN com busca em feixe; o embaralhamento antigo fica no experimento
      if (EXP.semNarrativa) for (let i = cenas.length - 1; i > 0; i--) { const j = Math.floor(rndD() * (i + 1)); [cenas[i], cenas[j]] = [cenas[j], cenas[i]]; }
      else { const pl = NI.planejarCapitulo(c + 1, { cenas, central: a.central, arco: tipo, ferido: P.G.ferido, tema: THM && !EXP.semMetodoTema ? THM.sugerir(c + 1, cenas) : null }); cenas = pl.cenas; metodoPlano = pl.metodo; }
      let titulo = a.titulos.find((t) => !titulosUsados.has(t));
      if (!titulo) { const foco = E.foco(tipo); const b0 = foco ? cap(foco.descricao) : a.titulos[0]; titulo = b0; let k = 2; while (titulosUsados.has(titulo)) titulo = `${b0}, parte ${k++}`; }
      titulosUsados.add(titulo);
      const contra = tipo === 'dano' ? (E.mundo.toji === 'ativo' ? 'A2' : 'inimigo') : a.contra;
      const com = tipo === 'aliado' ? E.alvoAliado() : a.com;
      plano[c] = { titulo, central: a.central, contra, com, cenas, arco: tipo, decisaoArco, ...(metodoPlano ? { metodo: metodoPlano } : {}) };
      for (const f of opcoes.fixos || []) if (f.capitulo === c + 1) Object.assign(plano[c], f);
    }
    return plano[c];
  };
  const usadas = new Map(); // frase → capítulo em que apareceu por último
  const JANELA = 12; // a mesma frase não volta antes de 12 capítulos
  const GERACAO_MOLDE = 50;
  const usoMolde = new Map();
  // v4.18 · BUG-031-03: contagem por gerações — a cada GERACAO_MOLDE capítulos a geração atual vira a velha e a velha some;
  // um item conta pelo valor da geração atual ou, se não foi usado nela, pelo da velha. O que não volta em 2 gerações é esquecido
  // (conta de novo como nunca usado). experimento.usoMoldeEterno volta à contagem da obra inteira.
  const usoMoldeVelho = new Map();
  // v4.62 · BUG-028 (seção 103): memória de saturação — sentença (chave) → capítulos em que apareceu, numa janela móvel
  const SATURACAO = new Map();
  // v4.12 · BUG-031-03: frase longa (gerada, quase sempre única) conta pela impressão digital, não pelo texto inteiro — a
  // escolha é a mesma (só difere numa colisão de 52 bits); a memória por item cai de ~80 bytes para um número
  const chaveMolde = (x) => { if (typeof x !== 'string' || x.length <= 24) return x; let h1 = 0x811c9dc5, h2 = 0x01000193; for (let i = 0; i < x.length; i++) { const c = x.charCodeAt(i); h1 = Math.imul(h1 ^ c, 16777619) >>> 0; h2 = Math.imul(h2 ^ c, 2246822519) >>> 0; } return (h1 * 1048576 + (h2 & 0xfffff)) ; };
  /** Escolhe de uma lista evitando o que já foi usado (memória da obra inteira). */
  // v4.52 · P15-C-03: escolha de decisão — mesmo torneio do `escolher` (fica com a opção menos usada), mas com o gerador
  // da decisão e uma contagem que só as decisões alimentam (chaves 'dec:'), então não depende da prosa
  const escolherD = (lst, chave, g) => { if (!lst.length) return undefined; const kk = 'dec:' + chave; let m = usoMolde.get(kk); if (!m) usoMolde.set(kk, (m = new Map())); let melhor = null, nMelhor = Infinity; const t = Math.min(lst.length, 5); for (let i = 0; i < t; i++) { const x = lst[Math.floor(g() * lst.length)]; const kx = chaveMolde(x); const n = m.get(kx) ?? 0; if (n < nMelhor) { melhor = x; nMelhor = n; if (n === 0) break; } } m.set(chaveMolde(melhor), nMelhor + 1); return melhor; };
  const escolher = (lst, chave, { efemero = false } = {}) => { // v4.4: efemero = itens recriados a cada chamada (nunca reencontrados): a contagem não é guardada
    // contagem de uso por chave e por item (memória da obra); escolhe por torneio: sorteia algumas opções e fica com a menos usada
    let m = usoMolde.get(chave); if (!m) usoMolde.set(chave, (m = new Map()));
    if (!lst.length) return undefined;
    let melhor = null, nMelhor = Infinity;
    const t = Math.min(lst.length, 5);
    const mv = usoMoldeVelho.get(chave);
    for (let i = 0; i < t; i++) { const x = lst[Math.floor(rnd() * lst.length)]; const kx = chaveMolde(x); const n = m.get(kx) ?? mv?.get(kx) ?? 0; if (n < nMelhor) { melhor = x; nMelhor = n; if (n === 0) break; } }
    if (!efemero) m.set(chaveMolde(melhor), nMelhor + 1);
    return melhor;
  };

  // Fase 5: consequências em cascata (regras → eventos de consequência no núcleo → novas regras, com limites)
  const idDeEnt = (ent) => Object.keys(P).find((k) => NUC.pers(k) === ent) || null;
  const REGRAS_CASCATA = [
    { id: 'tratamento', dimensao: 'fisica', atraso: 0, quando: (e) => (e.tipo === 'resolver_cena' && e.papeis.resultado === 'naoEPior' && idDeEnt(e.agente) === 'G' && P.G.ferido ? 'G' : null),
      efeito: (x, alvo, p, cap) => { NI.demandar('cura', 'ferido na cena: precisa de tratamento', cap + 1); if (AG.A.G) AG.A.G.necessidades.fisica = Math.min(1, AG.A.G.necessidades.fisica + 0.3); return { descricao: 'precisa de tratamento', agente: 'G' }; } },
    { id: 'reputacao', dimensao: 'social', atraso: 1, quando: (e) => (e.tipo === 'interferir' && ['boato', 'apoio'].includes(e.papeis.tipo) ? 'G' : null),
      efeito: () => { E.mundo.reputacao = (E.mundo.reputacao || 0) - 1; return { descricao: 'reputação abalada', agente: 'G', texto: escolher([`Na casa, as conversas paravam quando ${P.G.nome} passava; o que tinham dito dele já corria sozinho.`, `Dois criados se calaram quando ele entrou na cozinha; a história contada sobre ele tinha chegado antes.`, `Um primo distante deixou de cumprimentá-lo no corredor; ${P.G.nome} entendeu o recado sem precisar perguntar.`], 'cascRep') }; } },
    { id: 'pressao_conselho', dimensao: 'politica', atraso: 1, quando: (e) => (e.tipo === 'consequencia' && e.papeis.papel === 'reputacao' && (E.mundo.reputacao || 0) <= -2 && P.X && P.X.vivo !== false ? 'X' : null),
      efeito: (x, alvo, p, cap) => { if (AG.A.X) AG.A.X.estado.G_sem_apoio = true; NI.demandar('politica', 'o conselho pressiona', cap + 2); E.mundo.reputacao = -1; return { descricao: 'pressão do conselho', agente: 'X', texto: 'O conselho marcou uma reunião sem avisá-lo; quando ele soube, a pauta já estava escrita.' }; } },
    { id: 'poder_visto', dimensao: 'informacional', atraso: 0, quando: (e) => { if (e.tipo !== 'resolver_cena' || idDeEnt(e.agente) !== 'G' || !['sim', 'simMas'].includes(e.papeis.resultado)) return null; return (e.testemunhas || []).map(idDeEnt).find((i) => i && P[i] && i !== 'G' && (P[i].papel === 'antagonista' || ['A', 'A2', 'X'].includes(i))) || null; },
      efeito: (x, alvo, p) => { if (AG.A[alvo]) AG.A[alvo].estado.info_G = Math.min(6, (AG.A[alvo].estado.info_G || 0) + 1); NUC.emitir('saber', { agente: alvo, fato: 'o poder de ' + P.G.nome }, { intencao: 'viu de perto', causas: [p.gatilho], fonte: 'cascata' }); return { descricao: 'o poder dele foi visto', agente: alvo }; } },
    { id: 'investigacao_oponente', dimensao: 'informacional', atraso: 2, quando: (e) => (e.tipo === 'consequencia' && e.papeis.papel === 'poder_visto' ? idDeEnt(e.agente) : null),
      efeito: (x, alvo) => { if (!P[alvo] || P[alvo].vivo === false) return { cancelar: true }; if (AG.A[alvo]) AG.A[alvo].estado.segredo_G = true; return { descricao: 'alguém passou a investigá-lo', agente: alvo, texto: escolher(['Alguém andava perguntando sobre ele aos criados; ninguém sabia dizer quem.', 'Um mensageiro sem brasão tinha feito perguntas demais sobre os horários dele.', 'Os guardas do portão comentaram que um estranho quis saber onde ele treinava.'], 'cascInv') }; } },
    { id: 'adaptacao', dimensao: 'psicologica', atraso: 1, quando: (e) => (e.tipo === 'consequencia' && e.papeis.papel === 'investigacao_oponente' ? idDeEnt(e.agente) : null),
      efeito: (x, alvo) => { if (!P[alvo]) return { cancelar: true }; adaptacoes[alvo] ||= `${P[alvo].nome} tinha estudado as lutas dele; dessa vez mantinha distância e esperava o primeiro erro.`; return { descricao: 'novo obstáculo: o oponente se adaptou', agente: alvo }; } },
    { id: 'desconfianca', dimensao: 'relacional', atraso: 1, quando: (e) => (e.tipo === 'desmentir' ? cont.mentiras.find((m) => m.verdade === e.papeis.fato)?.id || null : null),
      efeito: (x, alvo) => { if (!P[alvo]) return { cancelar: true }; AG.mudarRelacao('G', alvo, 'confianca', -1.5, 'a mentira descoberta', capAtual); return { descricao: 'desconfiança depois da mentira', agente: 'G', texto: `Depois daquilo, ${P.G.nome} passou a conferir duas vezes tudo o que ${P[alvo].nome} dizia.` }; } },
    { id: 'ressentimento', dimensao: 'emocional', atraso: 1, quando: (e) => { if (e.tipo !== 'objetivo' || !['frustrado', 'quebrada'].includes(e.papeis.estado)) return null; const ent = NUC.entidadePorId(e.papeis.objetivo); if (ent?.tipoObjetivo !== 'promessa') return null; const g = E.O.lista.find((o) => o.tipo === 'promessa' && o.descricao === ent.nome); return g?.para && P[g.para] && P[g.para].vivo !== false ? g.para : null; },
      efeito: (x, alvo) => { AG.mudarRelacao(alvo, 'G', 'ressentimento', 2, 'promessa quebrada', capAtual); return { descricao: 'ressentimento pela promessa quebrada', agente: alvo, texto: `${P[alvo].nome} não tocou no assunto da promessa, e o silêncio pesava mais que uma cobrança.` }; } },
    { id: 'gratidao', dimensao: 'relacional', atraso: 0, quando: (e) => { const i = e.tipo === 'curar' && e.agente ? idDeEnt(e.agente) : null; return i && i !== 'G' ? i : null; },
      efeito: (x, alvo) => { AG.mudarRelacao('G', alvo, 'gratidao', 1.5, 'cuidou dele', capAtual); return { descricao: 'gratidão por quem cuidou dele', agente: 'G' }; } },
    { id: 'rastros', dimensao: 'informacional', atraso: 1, quando: (e) => { if (e.tipo !== 'saber' || idDeEnt(e.agente) !== 'G') return null; const m = /^interferência de (.+)$/.exec(e.papeis.fato || ''); return m ? Object.keys(P).find((k) => P[k].nome === m[1]) || null : null; },
      efeito: (x, alvo) => { const a = AG.A[alvo]; if (!a || a.objetivos.some((o) => o.id === alvo + ':rastros')) return { cancelar: true }; a.objetivos.push({ id: alvo + ':rastros', descricao: 'apagar os próprios rastros', pred: { rastros_apagados: true }, categoria: 'engano', origem: 'consequencia', estado: 'ativo', falhas: 0, utilidade: 0 }); return { descricao: 'novo objetivo: apagar os próprios rastros', agente: alvo }; } },
    { id: 'mandante_descoberto', dimensao: 'narrativa', atraso: 0, quando: (e) => (e.tipo === 'objetivo' && ['concluido', 'cumprido'].includes(e.papeis.estado) && /quem pagou o assassino/.test(NUC.entidadePorId(e.papeis.objetivo)?.nome || '') && P.X ? 'X' : null),
      efeito: () => { if (cont.mandanteDescoberto) return { cancelar: true }; cont.mandanteDescoberto = capAtual; AG.mudarRelacao('G', 'X', 'hostilidade', 3, 'descobriu o mandante', capAtual); return { descricao: 'o mandante descoberto muda a relação', agente: 'G' }; } },
  ];
  const CAS = criarCascata({ nucleo: NUC, regras: REGRAS_CASCATA, ctx: { ehPersonagem: (i) => !!P[i] }, rnd: RNG('cascata'), profundidadeMax: LIM.cascataProfundidade, porCapitulo: LIM.cascataPorCapitulo });
  const vistoCap = new Map(); // em que capítulo cada personagem esteve em cena por último
  const nomeSuspeito = (s) => (s === 'ramo' ? 'alguém de um ramo rival da família' : P[s]?.nome || s);
  for (const tc of ['Azul', 'Vermelho']) if ((E.mundo.controle?.[tc] ?? 1) === 0) plantarPrep(NI.preparar({ tipo: 'habilidade', chave: 'tec:' + tc, origem: 'técnica do clã', descricao: tc, relevancia: 0.6, janela: [1, nCap], demanda: 'treino', recuperacao: fabricar(FAB, 'recTecnica', tc) }), `o ${tc} ainda era só um nome que ${P.G.nome} não sabia usar`, 1);
  const capCompleto = (i) => (capitulos[i]?.frioQ ? FRIO.ler('capq', capitulos[i].numero) : capitulos[i]); // v4.19
  const capitulos = []; let arquivadosAte = 0, compactadosAte = 0; // v4.4: os capítulos antes deste índice já foram arquivados (sem varrer a obra a cada capítulo)
  // Fase 6: linguagem — discurso e correferência, diálogo com estado e voz, diversidade semântica, colocações, focalização
  registrarLemas([...new Set([...VERBOS_PROSA.map((v) => v.inf), ...GESTOS_PROSA.map((g) => g.inf), 'olhar', 'observar', 'fitar', 'encarar', 'pegar', 'segurar', 'largar', 'soltar', 'andar', 'caminhar', 'sentar', 'encostar', 'suspirar', 'sorrir', 'pensar', 'lembrar', 'esperar', 'tocar', 'abrir', 'fechar', 'acender', 'apagar', 'virar', 'girar', 'falar', 'perguntar', 'responder', 'parar', 'ficar', 'chegar', 'entrar', 'voltar', 'levantar', 'baixar', 'falhar', 'acabar', 'mudar', 'durar', 'pesar', 'doer', 'ajudar', 'cansar', 'demorar', 'parecer', 'precisar'])]);
  const SEM_LING = !!opcoes.experimento?.semLinguagem;
  const LM = SEM_LING ? null : opcoes.modeloLinguagem || null;
  const DISC = criarDiscurso({ P, rnd: RNG('discurso'), gerar: !!opcoes.experimento?.conectivoDaRelacao, progressao: !opcoes.experimento?.semProgressaoTematica }); // v4.90 · P08-B-01: gerar o conectivo pela relação fica no experimento (A/B: naturalidade caiu com 8 capítulos)
  const DLG = criarDialogo({ P, rnd: RNG('dialogo'), AG, AF, rel: (a, b) => P[a]?.rel?.[b], lm: LM });
  const DIV = criarDiversidade({ janela: 8 });
  const FOC = criarFocalizacao({ narrador: opcoes.narrador === 'onisciente' ? 'onisciente' : 'limitado', focalizador: 'G', distancia: opcoes.distanciaNarrativa ?? 0.4, rnd: RNG('focal'), nomesFocal: [P.G.nome, ...(P.G.apelidos || [])] });
  const LING = { colocacoes: {}, sintaxe: 0, sintaxeTentativas: 0, porCap: [], moldesFato: [], totAcoes: 0, totGram: 0, totMoldesFato: 0 };
  // Fase 7: crítica e autorrevisão
  const CRIT = { fora: { n: 0, total: 0, antes: 0, comTeto: 0, dimensoes: {}, porCritico: {}, porCodigo: {} }, barradas: {}, capitulos: [], candidatos: { decisoes: 0, gerados: 0 }, revisao: { edicoes: {}, rodadas: 0, revertidas: 0, convergiu: 0, palavrasRemovidas: 0, porCodigo: {} } };
  // v4.0 · observabilidade: tempo por fase, memória, candidatos rejeitados com o motivo (diferença dos contadores)
  const OBS = { inspetor: [], rejCap: null, t0Cap: 0, fases: { plano: 0, escrita: 0, revisao: 0, fecho: 0 }, porCapitulo: [], memoriaMB: [], rejeitadas: [], motivos: {}, orcamentoEstourado: 0, arquivados: 0, snapshots: 0,
    contar: () => { const o = { ...cont.criticos }; for (const [k, v] of Object.entries(CRIT.barradas)) o['barrada:' + k] = v; if (APR) { o['aprendizado:construção'] = APR.stats.rejeitadasConstrucao; o['aprendizado:família'] = APR.stats.rejeitadasBandit; } return o; },
    rejeitar(t, meta, c0) { const c1 = OBS.contar(); const m = Object.keys(c1).filter((k) => (c1[k] || 0) > (c0[k] || 0)); const motivo = m.length ? m.join(', ') : OBS.ultimo || 'outro filtro (peso da função, comportamento)'; OBS.ultimo = null; if (OBS.rejCap) { const R = OBS.rejCap; R.n++; R.porMotivo[motivo] = (R.porMotivo[motivo] || 0) + 1; if (R.amostra.length < 8) R.amostra.push({ texto: String(t || '').slice(0, 120), tipo: meta.tipo || null, quem: meta.quem || null, motivo }); } /* v4.29 · P15-F-02: recusas do capítulo para o inspetor */ OBS.motivos[motivo] = (OBS.motivos[motivo] || 0) + 1; if (OBS.rejeitadas.length < 60) OBS.rejeitadas.push({ cap: OBS.cap, texto: String(t || '').slice(0, 160), tipo: meta.tipo, quem: meta.quem, motivo }); else if ((OBS.nRej = (OBS.nRej || 0) + 1) % 25 === 0) OBS.rejeitadas[60 + (OBS.nRej / 25) % 20 | 0] = { cap: OBS.cap, texto: String(t || '').slice(0, 160), tipo: meta.tipo, quem: meta.quem, motivo }; } };
  const HASHES = [];
  // v4.2 · P02-B: armazenamento persistente opcional — capítulos arquivados e salvamentos vão para o adaptador (memória,
  // arquivos ou IndexedDB); as escritas são assíncronas e ficam em ESCRITAS até persistir()
  const ARM = opcoes.armazenamento || null; const pad = (n) => String(n).padStart(9, '0');
  // v4.68 · P02-G-01: só as escritas pendentes ficam guardadas (antes, toda promessa ficava no array para sempre: 8 por capítulo)
  const PENDENTES = new Set(); let NESCRITAS = 0; const ESCRITAS = { get todas() { return [...PENDENTES]; } };
  const gravarArm = (col, k, v) => { if (!ARM) return; NESCRITAS++; const p = Promise.resolve().then(() => ARM.put(col, k, v)).catch((e) => { OBS.errosArmazenamento = (OBS.errosArmazenamento || 0) + 1; OBS.ultimoErroArmazenamento = e.message; }).finally(() => PENDENTES.delete(p)); PENDENTES.add(p); };
  // v4.0 · desfecho: o último capítulo fecha cada fio pelo estado real do mundo (texto próprio, variantes por estado)
  const desfechoFinal = () => {
    const m = E.mundo; const g = P.G.nome; const T = []; const ali = [...(m.aliados || [])].map((x) => P[x]?.nome).filter(Boolean);
    const imp = E.O.lista.find((x) => x.chave === 'imperio');
    T.push(`Anos depois, quando alguém perguntava como tudo tinha começado, ${g} contava a história de um menino que acordou duas vezes, e quase ninguém acreditava na primeira parte.`);
    T.push(m.exposto ? `${P.X.nome} nunca mais sentou no conselho. O livro de contas ficou guardado numa gaveta que ${g} não abria, mas sabia onde estava.` : `${P.X.nome} continuou no conselho, sorrindo demais, e ${g} aprendeu a conviver com isso de olhos abertos.`);
    T.push({ derrotado: `O assassino sem energia não voltou. Do encontro final restou uma cicatriz pequena e o costume de olhar para trás nas escadas.`, tregua: `${P.A2.nome} cumpriu a trégua do jeito dele: sumiu, e de vez em quando chegava um bilhete sem assinatura avisando de algum perigo.`, convertido: `${P.A2.nome} passou a andar por perto, sem explicar por quê, e ninguém mais tentou cobrar a cabeça do herdeiro.` }[m.toji] || `A caçada nunca terminou de verdade; ${g} só aprendeu a não viver em função dela.`);
    T.push(m.getoContido ? `${P.A.nome} ficou preso à própria derrota, e as maldições dele não voltaram à cidade.` : m.geto?.rompeu ? `${P.A.nome} seguiu o caminho que escolheu, longe, e os dois nunca mais se falaram como amigos.` : `${P.A.nome} ainda mandava recados de tempos em tempos, e ${g} ainda respondia que não.`);
    if (ali.length > 1) T.push(`${ali.join(', ').replace(/, ([^,]*)$/, ' e $1')} ficaram. Nem sempre concordavam com ele, mas apareciam quando importava.`);
    else if (ali.length) T.push(`${ali[0]} ficou. Os dois nem sempre concordavam, mas ${ali[0]} aparecia quando importava.`);
    else T.push(`${P.B2.nome} e ${P.B.nome} continuaram por perto, cada um do seu jeito, mesmo sem nunca terem prometido nada.`);
    const dom = E.O.lista.filter((x) => /^dom/.test(x.chave || '') && x.estado === 'concluido').map((x) => x.chave);
    T.push(dom.includes('domInfinito') ? `O Infinito já não tremia. O que antes exigia contas desesperadas virou hábito, como respirar.` : `O Infinito ainda pedia esforço nos dias ruins, e ${g} tinha parado de achar isso uma vergonha.`);
    T.push(m.passagem ? `A fenda tinha sido atravessada uma vez, e ${g} sabia que existia mais coisa além deste mundo. Guardou a certeza como quem guarda uma chave.` : `A fenda no ar continuou abrindo e fechando nas noites de lua fraca. ${g} ainda não tinha atravessado, e não tinha pressa.`);
    const L = SG?.resumo?.()?.livros || []; const ganhos = L.filter((x) => x.ganhou).length; const perdas = L.filter((x) => x.ganhou === false).length; const NUMX = ['nenhum', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez']; const nx = (k) => NUMX[k] || String(k);
    if (L.length) T.push(`Dos inimigos que vieram depois, ${ganhos === 1 ? 'um foi vencido' : nx(ganhos) + ' foram vencidos'}${perdas ? ` e ${perdas === 1 ? 'um deixou' : nx(perdas) + ' deixaram'} marcas que não saíram` : ''}. Cada um ensinou alguma coisa que ninguém tinha pedido para aprender.`);
    T.push(imp?.estado === 'concluido' ? `O lugar onde ninguém era peça de ninguém existia. Era menor do que ele tinha sonhado, e mais barulhento, e era dele.` : `O lugar onde ninguém seria peça de ninguém ainda não existia. Mas já tinha nome, tinha gente disposta, e tinha começado.`);
    T.push(`Naquela noite, ${g} subiu ao telhado da mansão, olhou a cidade lá embaixo e, pela primeira vez em muito tempo, não fez plano nenhum.`);
    return T;
  };
  const SEGREDOS = [{ texto: 'o mandante era o ancião Kiyoshi', revelado: () => !!NI.misterios.find((m) => m.id === 'mandante')?.revelacaoFinal }];
  const RE_NOMES = new RegExp('^(' + [...new Set([...NOMES_PILOTO, ...U.elenco.flatMap((x) => [x.nome, ...(x.apelidos || []).filter((a) => /^\p{Lu}/u.test(a))]), ...Object.values(U.tecnicas).flat().map((t) => t.nome.charAt(0).toUpperCase() + t.nome.slice(1))])].map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'u');
  // v4.0 · aprendizado por feedback: correções, construções rejeitadas e famílias mal avaliadas (com evidência humana)
  const APR = opcoes.aprendizado ? criarAplicador(opcoes.aprendizado, { rnd: RNG('aprendizado'), nomes: U.elenco.flatMap((x) => [x.nome, ...(x.apelidos || [])].join(' ').split(/\s+/)).filter((w) => /^\p{Lu}/u.test(w)) }) : null;
  // v4.0 · conteúdo novo: o figurante que volta ganha nome do estilo do universo (conferido contra palavras já usadas)
  // opcional: no A/B baixou a nota (87,94 → 87,69)
  const CRIA = opcoes.figurantesNomeados !== true ? null : { rnd: RNG('criatividade'), vistos: new Map(), gerados: [], palavras: new Set(), usados: new Set(U.elenco.map((x) => x.nome.toLowerCase())) };
  const figuranteDe = (f) => { // "uma serva" → 1ª e 2ª vez "uma serva"; 3ª "uma serva chamada Hana"; depois "Hana"
    if (!CRIA || !U.nomesGerador || !/^(um|uma|o|a) /.test(f) || / de /.test(f) && f.split(' ').length > 4) return f;
    const nucleo = f.replace(/^(um|uma|o|a) /, ''); const x = CRIA.vistos.get(nucleo) || { n: 0, p: null }; x.n++; CRIA.vistos.set(nucleo, x);
    if (x.n < 3) return f; // só quem volta pela terceira vez ganha nome, e no máximo 2 + 1 a cada 3 capítulos
    if (!x.p && CRIA.gerados.length >= 2 + Math.floor(nCap / 3)) return f;
    if (!x.p) { const fem = /^(uma|a) /.test(f); x.p = gerarPersonagem({ U, rnd: CRIA.rnd, usados: CRIA.usados, ehPalavra: (w) => CRIA.palavras.has(w), genero: fem ? 'f' : 'm', oficio: nucleo, funcao: 'figurante recorrente' }); if (!x.p) return f; CRIA.usados.add(x.p.nome.toLowerCase()); CRIA.gerados.push(x.p); return `${fem ? 'uma' : 'um'} ${nucleo} ${fem ? 'chamada' : 'chamado'} ${x.p.nome}`; }
    return x.p.nome;
  };
  const SELECAO = !!opcoes.selecaoCandidatos; // seleção entre candidatos: medida no A/B e deixada opcional
  const PESOS_CRIT = opcoes.pesosCritica || PESOS_CALIBRADOS || PESOS_INICIAIS;
  const HOOKS_PROSA = { sentimento: () => AF.sentimentoAtual('G'), corpo: () => AF.corpoAtual('G'), humor: () => AF.valencia('G'),
    ordenarObjetos: SEM_LING ? null : (v, cand) => ordenarPorColocacao(v, cand), escolheuObjeto: (v, n) => { const k = colocacao(v, n.s).classe; LING.colocacoes[k] = (LING.colocacoes[k] || 0) + 1; } };
  const G = criarProsa(rnd, escolher, HOOKS_PROSA);
  // Parte 25: o mundo como banco de dados — inventário persistente, requisitos, eventos, memória, exposição
  const MW = criarMundo({ esfriarInventarioGrande: !opcoes.experimento?.semEsfriarInventarioGrande, lembrancasDoMundo: !!opcoes.experimento?.memoriaAntiga, inventarioFrio: !opcoes.experimento?.inventarioQuente, posseDe: opcoes.experimento?.posseAntiga || opcoes.experimento?.semNucleo ? null : (i) => NUC.posseDeInstancia(i), /* v4.8 · BUG-032: a posse é do núcleo */ frio: FRIO, U, rnd: RNG('mundo'), NOMES: NOMES_PROSA, nomesDe: nomesDoAmbiente, P, genero: opcoes.genero || U.genero || 'realista', ...(opcoes.experimento?.capInv ? { capInv: opcoes.experimento.capInv } : {}), ...(opcoes.experimento?.limiteCap ? { limiteCap: opcoes.experimento.limiteCap } : {}) });
  // v4.44 · P03-G-04: o fluxo invertido é o padrão — cada ação da frase é planejada e validada no núcleo antes do texto,
  // confirmada com a frase aceita (sem elípticos), replanejada a cada tentativa e uma por oração. `fluxoAntigo` volta ao
  // fluxo da v4.43 (evento de cena antes das frases, a frase cria o próprio evento ao ser aceita).
  const EXP0 = opcoes.experimento || {};
  const EXP = EXP0.fluxoAntigo ? EXP0 : { eventoAntes: true, planoTransacional: true, planoPorTentativa: true, planoPorUso: true, ...EXP0 };
  sitRef = MW.sit;
  // Parte 27: relógio da história, presença, consequências agendadas, mentiras, prenúncios
  const REL = criarRelogio({ semRetrocesso: !opcoes.experimento?.semCritica }); // Fase 7: hora do dia que voltaria atrás vira o dia seguinte
  const NARRADOR = opcoes.narrador === 'onisciente' ? 'onisciente' : 'limitado';
  const RD = criarRede({ rnd: rndDe('rede') });
  // v2.6: tipo, operação e função de cada frase (sobrevive ao modo leve) — v4.4 · BUG-031: só as contagens que o resumo usa
  const resumoFrases = { funcoes: {}, nF: 0, total: 0, comOp: 0, porOperacao: {}, matriz: {} };
  const MT = criarMetas({ rnd: rndDe('metas') }); envolverDecisao('rede', RD); envolverDecisao('metas', MT); // Parte 29: aposta, urgência, oposição com papéis e objetivos próprios, POV // Parte 28: perguntas, seleções e consequências (a camada 1 no gerador)
  const cont = { criticos: {}, chegadasNarradas: 0, falasDeAusentesSemReparo: 0, curasPeloTempo: 0, prenuncios: 0, cobrancas: [], mentiras: [], ironias: 0, exposicoesFocalizadas: 0, excecoesNarradas: 0, comoSoube: {} };
  // P18-F-02 (seção 149): com o experimento teoriaNaFala, a teoria da mente (teoria-mente.js) decide o que se conta, o que se cala e quando mentir: pelo que quem fala ACHA que o outro sabe, não pela verdade
  const TOM = EXP.teoriaNaFala ? criarTeoriaDaMente(NUC, { profundidade: 2 }) : null; if (TOM) cont.teoriaDaMente = { consultas: 0, contou: 0, naoRepetiu: 0, repetiuSemSaber: 0, ocultou: 0, mentiu: 0, calou: 0 };
  // P18-G-02 (seção 150): o diretor dramático explica a distribuição das 8 funções de cada capítulo e delibera o que o próximo pede
  // P18-G-03 (seção 150): o que o autor (ou a trama) pede só acontece com motivo suficiente de quem faz; senão é preparado, adiado ou abandonado
  const avaliarPedido = (p) => { const ag = AG.A[p.quem]; const cat = p.categoria || 'engano'; const fa = ag ? AG.fonteDe(p.quem, cat) : null; const casa = fa && FONTES_MOTIVO[fa.fonte]?.categorias?.includes(cat); const obj = ag?.objetivos?.find((o) => o.estado === 'ativo' && (p.categorias || [cat]).includes(o.categoria)); return motivoSuficiente({ fonte: fa ? (casa ? fa : { ...fa, intensidade: (fa.intensidade || 0) * 0.25 }) : null, objetivo: obj?.descricao ?? null, papel: P[p.quem]?.papel ?? null }); };
  const AUT = { frase: null };
  const IA = criarIntencaoAutoral({ avaliar: avaliarPedido, maxAdiamentos: opcoes.maxAdiamentos ?? 3,
    preparar: (p, cap) => { if (!p.preparacao || !AUT.frase) return null; if (!AUT.frase(p.preparacao.texto, { tipo: 'incidente', quem: p.preparacao.por || p.quem, funcao: 'representar', fonte: 'preparação do pedido do autor', paralela: true }, true)) return null; AG.motivar(p.quem, p.preparacao.fonte, p.preparacao.gatilho, cap); return p.preparacao.texto; },
    executar: (p, cap, motivo) => !!AUT.frase && !!AUT.frase(p.texto, { tipo: 'acao', quem: p.quem, funcao: 'representar', fonte: 'pedido do autor', motivo, paralela: true }, true) });
  for (const p of opcoes.pedidos || []) IA.pedir(p);
  // P18-H-01 (seção 151): as facções do universo viram coletivos no núcleo e decidem a cada capítulo pela própria regra
  const COL = criarColetivosNaObra(NUC, AG, (U.faccoes || []).map((f) => ({ ...f, membros: (f.membros || []).filter((m) => P[m]) })), { aoDecidir: EXP.coletivosNaTrama !== false ? (o, r, prop, cap) => {
    // padrão desde a v5.21 (A/B: naturalidade +0,15 e +0,29): a decisão aceita vira objetivo do líder, com o dever para com o grupo como fonte; { coletivosNaTrama: false } desliga
    if (r.resultado !== 'sim' || !AG.A[o.lider]) return; const ag = AG.A[o.lider]; const id = `${o.lider}:coletivo:${o.id}:${prop.categoria}`;
    if (ag.objetivos.some((x) => x.id === id && x.estado === 'ativo')) return;
    ag.objetivos.push({ id, descricao: `${prop.texto} (pelo ${o.nome})`, categoria: prop.categoria, pred: { ['coletivo_' + prop.categoria]: true }, origem: 'coletivo', estado: 'ativo', falhas: 0, por: o.nome, fonteForcada: 'dever', desde: cap }); AG.motivar(o.lider, 'dever', `decisão do ${o.nome}`, cap);
  } : null });
  COL.iniciar(1);
  const DIRETOR = criarDiretor(); const NARR = { porCapitulo: [], nomesVistos: new Set(), capsSemConflito: 0, contidas: new Set(), contadorContencao: {}, cotas: {}, decisoesDeCorte: { manteve: 0, cortou: 0 } };
  const achaQueSabe = (de, para, fato) => { cont.teoriaDaMente.consultas++; return TOM.cre([de, para], fato).valor === 'sabe'; };
  const agenda = []; // K2: consequências marcadas para um dia
  const sincronizarHora = () => { MW.sit.hora = REL.hora(); MW.sit.dia = REL.dia; };
  MW.exp = EXP;
  if (!EXP.semInventario) G.definirMundo(MW);
  // Fase 2: efeito de verbo da prosa → evento pendente no núcleo (confirmado só se a frase for aceita)
  const NUC_ACOES = { emitir, previa: (...a) => NUC.previa(...a), eventoPorId: (x) => NUC.eventoPorId(x), ultimoPendenteRecusado: () => NUC.ultimoPendenteRecusado() }; // o mundo executa pela obra (transação de candidato, auditoria)
  // v4.10 · P03-C-02: o mundo lê aceso/aberto das coisas no núcleo e, quando muda uma coisa que o núcleo conhece, emite o
  // acontecimento direto no núcleo (fora da transação: essas mudanças do mundo nunca foram desfeitas com o candidato)
  if (!EXP.semNucleo && !EXP.coisasAntigas) MW.definirEstadoNucleo?.((i, k) => NUC.estadoDeInstancia(i, k), (i, k, v) => { const ent = NUC.entidadeDeInstancia(i); if (ent) (DEC ? emitir : NUC.emitir)('mudar_estado', /* v4.54: com decisaoSeparada, o estado escrito por uma frase candidata espera a frase (desfazer não vira evento) */ { objeto: ent, atributo: k, valor: v === undefined ? null : v }, { fonte: 'mundo', intencao: 'o mundo mudou' }); }, (i) => !!NUC.entidadeDeInstancia(i));
  MW.definirAoEfeito?.((inf, i, quem, lugar, planejado = false) => { const op = verboDoMundo(inf); if (!op || !lugar) return; const id = Object.keys(P).find((k) => P[k].nome === quem) || quem; /* v4.9 · P03-D-01: o verbo da prosa é executado pela linguagem de ações (operador declarado), em transação */ const r = executarAcao(NUC_ACOES, op.mundo.evento, { agente: id, objeto: { lugar, nome: i.s, instancia: i } }, { tentativa: false, intencao: EXP.semIntencaoNaProsa ? null : INT_CENA.atual, causas: [], emissao: planejado ? { planejado: true, fonte: inf } : { transacional: true, fonte: inf } }); return EXP.semNucleo ? true : r.ok; }); // v4.2 · P01-C: a instância do mundo é a identidade
  const fem = (w, g) => (g !== 'f' ? w : w.replace(/or$/, 'ora').replace(/o$/, 'a'));
  /** F3: exposição de um personagem (só o que a ficha tem; uma vez na obra). */
  const exposicaoDe = (id) => {
    const p = P[id]; const pf = MOT.perfil?.(id);
    // C5: narrador limitado não conta o que o focalizador não sabe — só o que se vê, ou o que o protagonista já sabe
    if (NARRADOR === 'limitado' && p.gerado) { cont.exposicoesFocalizadas++; return escolher([`${p.nome} tinha o jeito de quem carregava alguma coisa antiga; ${P.G.nome} não sabia o quê.`, `Havia em ${p.nome} um cansaço que não combinava com a idade; de onde vinha, ninguém tinha contado.`], 'expFoc'); }
    if (NARRADOR === 'limitado' && !p.gerado && p.metas?.length) { cont.exposicoesFocalizadas++; const tr = (p.tracos || []).slice(0, 2).map((t) => fem(t, p.genero)); return escolher([`${P.G.nome} conhecia ${p.nome} o bastante para saber: ${tr.join(' e ') || 'difícil de ler'}, e com um objetivo que não escondia — ${p.metas[0]}.`, `Pelo que ${P.G.nome} já tinha visto, ${p.nome} era ${tr.join(' e ') || 'difícil de ler'}; e queria, acima de tudo, ${p.metas[0]}.`], 'expFocP'); }
    if (p.gerado && pf?.ferida) return escolher([`${p.nome} carregava uma história que não contava a ninguém: ${pf.ferida}.`, `Pouca gente sabia de onde vinha ${p.nome}; ${p.genero === 'f' ? 'ela' : 'ele'} ${pf.ferida.replace(/^foi /, 'tinha sido ')}, e isso ainda pesava.`], 'expG');
    const ap = p.apelidos?.[0]; const tr = (p.tracos || []).slice(0, 2).map((t) => fem(t, p.genero)); const meta = p.metas?.[0];
    return escolher([
      `${p.nome}${ap ? ', ' + ap + ',' : ''} era ${tr.join(' e ') || 'difícil de ler'}${meta ? '; no fundo, queria ' + meta : ''}.`,
      `Quem conhecia ${p.nome} sabia: ${tr.join(', ') || 'reservad' + (p.genero === 'f' ? 'a' : 'o')}${meta ? ', e com um só objetivo — ' + meta : ''}.`,
    ], 'expP');
  };
  // v2.6 · 4.3: o traço concorda com o lugar ("a mansão ... vazia", "os jardins ... ficavam")
  const TRACO_LUGAR = { coberto: (f, pl) => (pl ? 'tinham' : 'tinha') + ' teto e paredes que guardavam os sons', habitado: (f, pl) => `quase nunca ${pl ? 'ficavam' : 'ficava'} ${f ? 'vazia' : 'vazio'}${pl ? 's' : ''}`, aberto: (f, pl) => (pl ? 'ficavam' : 'ficava') + ' a céu aberto', natural: (f, pl) => (pl ? 'eram' : 'era') + ' mais natureza do que construção', desaba: (f, pl) => (pl ? 'estavam' : 'estava') + ' caindo aos pedaços' };
  const generoLugar = (L) => { const a = (L.curto || '').split(' ')[0].toLowerCase(); return { f: ['a', 'as', 'uma', 'umas'].includes(a), pl: ['os', 'as', 'uns', 'umas'].includes(a) }; };
  const exposicaoLugar = (L) => `${L.curto.replace(/^./, (x) => x.toUpperCase())} ${(L.tracos || []).map((t) => TRACO_LUGAR[t]?.(generoLugar(L).f, generoLugar(L).pl)).filter(Boolean).join(' e ') || (generoLugar(L).pl ? 'tinham' : 'tinha') + ' uma história própria'}${(L.tracos || []).includes('desaba') ? '; ninguém entrava ali sem motivo' : ''}.`;
  /** F4: lembrança de um episódio vivido (memória episódica), disparada pelo lugar ou por alguém. */
  const textoLembranca = (ep, cap, atual = '') => {
    const d = cap - ep.cap; const tempo = d <= 6 ? 'poucos dias antes' : d <= 20 ? 'algumas semanas antes' : d <= 60 ? 'meses antes' : 'muito tempo antes';
    const res = { sim: 'tinha dado certo', simMas: 'tinha dado certo, mas custou caro', nao: 'não tinha dado certo', naoEPior: 'tinha dado tudo errado' }[ep.resultado] || 'ninguém sabia dizer como tinha terminado';
    const oque = String(ep.oque).replace(/\s*\([^)]*\)/g, '').trim();
    const comQuem = (ep.com || []).find((x) => MW.sit.presentes.includes(x) && P[x]);
    // Fase 3: a busca por assunto costuma trazer a tentativa anterior do mesmo objetivo; repetir a descrição inteira
    // logo depois de a cena tê-la dito vira eco (trigramas repetidos), então a lembrança aponta para ela sem repeti-la
    if (atual && oque === String(atual).replace(/\s*\([^)]*\)/g, '').trim()) {
      const quem = comQuem ? ` com ${P[comQuem].nome}` : ep.lugar === MW.sit.lugar ? ', ali mesmo' : '';
      return escolher([`Não era a primeira vez: ${tempo}, ele já tinha tentado o mesmo${quem}, e ${res}.`, `Ele já tinha passado por isso ${tempo}${quem}; ${res}.`, `A última vez que tentou aquilo${quem} tinha sido ${tempo}, e ${res}.`], 'lembI');
    }
    if (ep.lugar === MW.sit.lugar) return escolher([`Foi ali mesmo, ${tempo}, que ele tentou ${oque} — e ${res}.`, `Aquele lugar trazia de volta a tentativa de ${oque}, ${tempo} — e ${res}.`, `Ele reconheceu o lugar; ${tempo}, ali, tinha tentado ${oque}, e ${res}.`], 'lembL');
    if (comQuem) return escolher([`Ver ${P[comQuem].nome} trouxe de volta ${tempo}, quando tentaram ${oque}: ${res}.`, `Com ${P[comQuem].nome} ali, foi impossível não lembrar de ${tempo}, da vez em que tentaram ${oque} — ${res}.`], 'lembP');
    // Fase 3: lembrança puxada pelo assunto (recuperação por relevância), não só pelo lugar ou pela companhia
    return escolher([`Não era a primeira vez: ${tempo}, ele já tinha tentado ${oque}, e ${res}.`, `Aquilo lembrava outra tentativa, ${tempo}: ${oque} — e ${res}.`, `Ele pensou na vez, ${tempo}, em que quis ${oque}; ${res}.`], 'lembT');
  };
  /** EV: realiza o texto de um evento com a instância do inventário (número e atributo fixos). */
  const realizarEvento = (t, o, quem) => { const sn = () => (o ? G.sn(o.n, { i: o, adj: 0.3 }) : 'algo'); return t.replace('{a:O}', 'a ' + sn()).replace('{de:O}', 'de ' + sn()).replace('{em:O}', 'em ' + sn()).replace('{O}', sn()).replace('{P}', quem || 'alguém'); };
  const DICENDI2 = { comentar: ['disse', 'comentou', 'murmurou', 'observou', 'falou'], perguntar: ['perguntou', 'quis saber', 'arriscou'], provocar: ['provocou', 'zombou', 'alfinetou'], avisar: ['avisou', 'advertiu', 'disse baixo'], recusar: ['respondeu', 'retrucou', 'encerrou'], prometer: ['prometeu', 'garantiu', 'disse'], responder: ['respondeu', 'devolveu', 'admitiu', 'concordou'] };
  const ATO = { provocar: 'provocar', perguntar: 'perguntar', prometer: 'prometer', brincar: 'comentar', confortar: 'responder', agradecer: 'responder', ordenar: 'avisar', avisar: 'avisar', revelar: 'comentar', recusar: 'recusar', ameacar: 'avisar' };
  fonteFisica(); fonteRelacoes(); // v4.7 · BUG-032: daqui em diante, ferido/vivo e as relações vêm do núcleo
  // v4.7 · BUG-032: auditoria das fontes de verdade (opcoes.auditarFontes): ao fim de cada capítulo, confere os fatos que
  // ainda vivem em mais de um lugar contra o núcleo e conta as divergências (o que diverge é uma realidade contraditória)
  const FONTES = { fisico: { verificados: 0, divergentes: 0 }, posse: { verificados: 0, divergentes: 0 }, local: { verificados: 0, divergentes: 0 }, relacao: { verificados: 0, divergentes: 0, maiorDiferenca: 0 }, saber: { verificados: 0, divergentes: 0 }, fichas: { verificados: 0, divergentes: 0 }, coisas: { verificados: 0, divergentes: 0 }, energia: { verificados: 0, divergentes: 0 }, exemplos: [] };
  function auditarFontes(cap) {
    if (EXP.semNucleo) return; const EN = NUC.estadoInterno; const PC = NUC._estado().pinos.porChave; const entP = (k) => PC.get('pers:' + k) || null; /* sem criar entidade: a auditoria não mexe no estado */ const ex = (t) => { if (FONTES.exemplos.length < 20) FONTES.exemplos.push(`cap ${cap}: ${t}`); };
    for (const id of Object.keys(P)) { const ent = entP(id); const f = EN.fisico[ent] || { vivo: true, ferido: false }; FONTES.fisico.verificados++; if (!!f.ferido !== !!P[id].ferido || (f.vivo !== false) !== (P[id].vivo !== false)) { FONTES.fisico.divergentes++; ex(`${id} físico`); } }
    const porInst = NUC._estado().pinos.porInstancia; let PN = null; const porNome = () => (PN ||= new Map([...NUC._estado().pinos.entidades.values()].filter((e) => e.classe === 'personagem').map((e) => [e.nome, e.id])));
    // posse: o mundo lê o núcleo (posseDe); o campo antigo da instância não pode ter sido escrito por ninguém
    const POSSE_VISTA = !EXP.posseAntiga && !EXP.semNucleo;
    for (const L of MW._estado().pinos.lugares.values()) for (const i of L.inv.values()) { const ent = porInst.get(i); if (!ent) continue; FONTES.posse.verificados++;
      if (POSSE_VISTA) { if (i.dono != null) { FONTES.posse.divergentes++; ex(`posse de ${i.s}: campo do mundo escrito (${i.dono})`); } continue; }
      const dn = EN.posse[ent] || null; const idDono = i.dono ? (P[i.dono] ? i.dono : Object.keys(P).find((k) => P[k].nome === i.dono)) : null; const dm = i.dono ? (idDono ? entP(idDono) : (porNome().get(i.dono) || 'nome:' + i.dono)) : null;
      if (dn !== dm) { FONTES.posse.divergentes++; ex(`posse de ${i.s}: mundo ${i.dono || '—'} × núcleo ${NUC.entidadePorId(dn)?.nome || '—'}`); } }
    if (MW.sit.lugar) { FONTES.local.verificados++; const ln = NUC.entidadePorId(EN.local[entP('G')])?.nome || null; if (ln !== (MW.sit.lugar.nome || MW.sit.lugar)) { FONTES.local.divergentes++; ex(`lugar de G: mundo ${MW.sit.lugar.nome || MW.sit.lugar} × núcleo ${ln}`); } }
    for (const a of Object.keys(P)) for (const [b, r] of Object.entries(P[a].rel || {})) for (const [campo, v] of Object.entries(r)) { if (!P[b]) continue; FONTES.relacao.verificados++; const vn = EN.rel[entP(a) + '|' + entP(b) + '|' + campo] || 0; const d = Math.abs(vn - v); if (d > 1e-6) { FONTES.relacao.divergentes++; FONTES.relacao.maiorDiferenca = Math.max(FONTES.relacao.maiorDiferenca, +d.toFixed(2)); ex(`relação ${a}→${b} ${campo}: personagens ${v} × núcleo ${+vn.toFixed(2)}`); } }
    // v4.10 · P03-C-02: estado das coisas (aceso, aberto) da instância × núcleo, para as instâncias que o núcleo conhece
    for (const L of MW._estado().pinos.lugares.values()) for (const i of L.inv.values()) { const ent = porInst.get(i); if (!ent) continue; for (const k of ['aceso', 'aberto']) { const vn = EN.estado[ent]?.[k]; const vm = i.estado[k]; /* o que o mundo lê */ if (vn === undefined) continue; FONTES.coisas.verificados++; if ((vn === null ? undefined : vn) !== vm) { FONTES.coisas.divergentes++; ex(`coisa: ${i.s}.${k} mundo ${vm} × núcleo ${vn}`); } } }
    // v4.10 · P03-C-01: conhecimento — K3 (`saberes`: quem sabe cada fato) e a ficha (`P[id].saber`) conferidos com o saber do núcleo
    for (const [fato, ids] of Object.entries(saberes)) for (const id of ids) { FONTES.saber.verificados++; if (!(EN.saber[fato] || []).includes(entP(id))) { FONTES.saber.divergentes++; ex(`saber: ${id} sabe "${fato}" na trama, não no núcleo`); } }
    for (const id of Object.keys(P)) for (const f of P[id].saber) { FONTES.fichas.verificados++; if (!(EN.saber[f] || []).includes(entP(id))) { FONTES.fichas.divergentes++; ex(`ficha: ${id} sabe "${f}" só na ficha`); } }
  }
  let local = U.lugares[0];
  // v4.3 · P02-D/BUG-030: checkpoint completo — todos os subsistemas, o estado da obra e os geradores aleatórios.
  // A retomada constrói o motor de novo com a mesma configuração, preenche o estado no lugar e segue do capítulo salvo.
  const ESTADO_OBRA = exporEstado({}, { RASTRO, INT_CENA, relPares, relExtras, P, U, plano, ARCO, ARCO_POR_TIPO, capitulos, registro, REGISTRO_VIAJANTE, emissoesEmTentativa, DIARIO, saberes, escolhasPelaCrenca, ultimoPorPai, pensadosObra, adaptacoes, ultimosArcos, titulosUsados, usadas, usoMolde, usoMoldeVelho, SATURACAO, vistoCap, LING, CRIT, OBS, HASHES, resumoFrases, cont, agenda, protegidos, PESO, SEGREDOS, REGRAS_CASCATA, SIT, ...(CRIA ? { CRIA } : {}) }, {
    dentroDeTentativa: [() => { if (dentroDeTentativa) throw new Error('checkpoint dentro de um candidato'); return 0; }, () => {}],
    objLidos: [() => objLidos, (x) => { objLidos = x; }], sitRef: [() => sitRef, (x) => { sitRef = x; }], capAtual: [() => capAtual, (x) => { capAtual = x; }],
    barradosK3: [() => barradosK3, (x) => { barradosK3 = x; }], local: [() => local, (x) => { local = x; }], arquivadosAte: [() => arquivadosAte, (x) => { arquivadosAte = x; }], compactadosAte: [() => compactadosAte, (x) => { compactadosAte = x; }],
    ...Object.fromEntries(Object.entries(RNGS).map(([k, r]) => ['rng:' + k, escalarRng(r)])) });
  const SISTEMAS = { NUC, MEM, AG, NI, GC, CAS, E, AF, MOT, OB, SG, ARC, DIM, LI, PN, MOTIVO_NARRADO, ...(THM ? { THM } : {}), ...(PAR ? { PAR } : {}), ...(HR ? { HR } : {}), ...(PMEM ? { MEMP, PMEM } : {}), DISC, DLG, DIV, FOC, G, MW, REL, RD, MT, ...(APR ? { APR } : {}), ...(FRIO ? { FRIO } : {}), ...(ORC ? { ORC } : {}), OBRA: ESTADO_OBRA };
  const CKA = Math.max(0, Math.floor(Number(opcoes.checkpointACada) || 0));
  const CTRL = opcoes.controle || null; // v4.3: { checkpoint, parar } — pedido do chamador (ex.: botão parar do site)
  const CKP = !(CKA || opcoes.retomar || CTRL) ? null : criarCheckpointer({ sistemas: SISTEMAS, estaticos: dadosDoMotor(), classes: { Objetivos }, versao: VERSAO_CHECKPOINT, referencias: { classe: resolverClasse }, fabricas: { ...FAB, ...E.FABRICAS, ...SG.FABRICAS, ...AG.FABRICAS, ...NI.FABRICAS } });
  const checkpoint = (c) => CKP.exportar({ capitulo: c, capitulosPlanejados: nCap, semente: opcoes.semente ?? null, hashes: [...HASHES] });
  // v4.4 · BUG-031: a janela vale só com destino para o que sai (sem ele, nada é apagado) e nunca menor que o maior
  // atraso das regras de cascata + 3 (uma consequência cita a causa alguns capítulos depois)
  const JANELA_MEM = LIM.historicoEmMemoria && (ARM || opcoes.arquivarHistorico) ? Math.max(LIM.historicoEmMemoria, 3 + Math.max(0, ...REGRAS_CASCATA.map((r) => r.atraso || 0))) : 0;
  const arquivarPagina = (colecao, chave, pagina) => { const pg = JSON.parse(JSON.stringify(pagina)); gravarArm(colecao, chave, pg); opcoes.arquivarHistorico?.({ colecao, chave, ...pg }); OBS.paginas = (OBS.paginas || 0) + 1; };
  function compactarAte(ate) {
    const saem = NUC.paginar(ate);
    if (saem.length) { GC.esquecer(saem); OBS.eventosPaginados = (OBS.eventosPaginados || 0) + saem.length; const pags = new Map(); for (const ev of saem) (pags.get(ev.instante.cap) || pags.set(ev.instante.cap, []).get(ev.instante.cap)).push(ev);
      for (const [cp, evs] of pags) arquivarPagina('historico', pad(cp), { capitulo: cp, eventos: evs }); }
    const rels = NUC.paginarRelacoes(ate); if (rels.length) { OBS.relacoesPaginadas = (OBS.relacoesPaginadas || 0) + rels.length; arquivarPagina('relacoes', pad(ate), { ateCapitulo: ate, relacoes: rels }); }
    OBS.episodiosNoFrio = (OBS.episodiosNoFrio || 0) + MEM.esfriar(ate); MEMP?.esfriar(ate); // v4.85: o plantio antigo também vai para o frio
    if (!EXP.obstaculosQuentes) OB.compactar(ate, FRIO); // v4.14 · BUG-031
    const tObj = E.O.compactarLog(ate, objLidos); if (!opcoes.experimento?.objetivosQuentes) E.O.esfriar(FRIO, ate); /* v4.10 · P03-C-04 */ const rsm = MEM.compactar(ate); if (tObj.length || rsm.length) arquivarPagina('objetivos', pad(ate), { ateCapitulo: ate, transicoes: tObj, resumos: rsm });
    const rds = RD.compactar(ate); if (rds.questoes.length || rds.selecoes.length || rds.consequencias.length) arquivarPagina('rede', pad(ate), { ateCapitulo: ate, ...rds });
    const ags = AG.compactar(ate); const mws = MW.compactar(ate); const afs = AF.compactar(ate); if (ags.acoes.length || ags.aprendizados.length || ags.relacoes.length || mws.length || afs.length) arquivarPagina('personagens', pad(ate), { ateCapitulo: ate, ...ags, memoriasDoMundo: mws, emocoes: afs });
    OBS.memoriasNoFrio = (OBS.memoriasNoFrio || 0) + MW.esfriar(ate); // depois de compactar: só as que ainda podem virar lembrança
    const ctr = NI.compactar(ate); const cvs = DLG.compactar(ate); if (ctr.length || cvs.length) arquivarPagina('cenas', pad(ate), { ateCapitulo: ate, contratos: ctr, conversas: cvs });
    // capítulos: o texto vai para o armazenamento; na memória fica o que a obra ainda consulta (plano, desfechos, contagens)
    for (; compactadosAte < capitulos.length && capitulos[compactadosAte].numero <= ate; compactadosAte++) {
      const k = compactadosAte; const x = capitulos[k]; const ve = valorEmocional(x.texto);
      if (!x.arquivado) { opcoes.arquivar?.({ numero: x.numero, titulo: x.titulo, texto: x.texto, frases: x.frases, palavras: x.palavras }); gravarArm('capitulos', pad(x.numero), { numero: x.numero, titulo: x.titulo, texto: x.texto, frases: x.frases, palavras: x.palavras, hash: HASHES[k] }); x.hash = HASHES[k]; x.resumo = x.texto.slice(x.titulo.length + 1, x.titulo.length + 241).trim(); x.texto = ''; x.arquivado = true; OBS.arquivados++; }
      x.valorEmocional = ve; x.frasesComEvento = x.frases.filter((f) => f.evento).length; x.frases = x.frases.filter((f) => f.tipo === 'nucleo' && f.resultado).map((f) => ({ tipo: f.tipo, resultado: f.resultado })); x.compacto = true;
      // v4.12 · BUG-031-05: o que só o resumo final lê (título, resumo, funções de Propp, cena central) vai para o frio
      if (FRIO && !EXP.capitulosQuentes && !x.frioCap) { FRIO.gravar('cap', x.numero, { titulo: x.titulo, resumo: x.resumo, propp: x.propp, central: x.central }); delete x.titulo; delete x.resumo; delete x.propp; delete x.central; x.frioCap = true; }
      // v4.19 · BUG-031-05: o resto do capítulo compactado (plano, desfechos, contagens) também vai para o frio; fica um esqueleto com o número
      if (FRIO && !EXP.capitulosQuentes && !x.frioQ) { FRIO.gravar('capq', x.numero, x); capitulos[k] = { numero: x.numero, arquivado: true, frioQ: true }; }
    }
    // crítica por capítulo: soma no acumulado; registro de mudanças: fica o que a travessia de universo ainda usa
    let nc = 0; while (nc < CRIT.capitulos.length - 40 && CRIT.capitulos[nc].cap <= ate) nc++; // os 40 últimos ficam (o resumo os mostra)
    for (const x of CRIT.capitulos.splice(0, nc)) { const F = CRIT.fora; F.n++; F.total += x.total; F.antes += x.antes; if (x.teto < 100) F.comTeto++; for (const [d, v] of Object.entries(x.dimensoes)) F.dimensoes[d] = (F.dimensoes[d] || 0) + v; for (const [k, v] of Object.entries(x.criticas.porCritico)) F.porCritico[k] = (F.porCritico[k] || 0) + v; for (const [k, v] of Object.entries(x.criticas.porCodigo)) F.porCodigo[k] = (F.porCodigo[k] || 0) + v; }
    let nr = 0; while (nr < registro.length && registro[nr].capitulo <= ate) nr++;
    if (nr) { const velhos = registro.splice(0, nr); arquivarPagina('registro', pad(ate), { ateCapitulo: ate, registro: velhos }); REGISTRO_VIAJANTE.push(...velhos.filter(DO_VIAJANTE)); REGISTRO_VIAJANTE.splice(0, Math.max(0, REGISTRO_VIAJANTE.length - 12)); }
  }
  let C0 = 0;
  if (opcoes.retomar) { // v4.27 · P02-D-02: confere tudo antes de escrever qualquer estado
    const v = CKP.verificar(opcoes.retomar); if (!v.ok) { const e = new Error(v.erro); e.motivo = v.motivo; e.versaoCheckpoint = v.versao; throw e; }
    const m0 = opcoes.retomar.meta; if (m0.capitulosPlanejados !== nCap) { const e = new Error(`checkpoint de uma obra com ${m0.capitulosPlanejados} capítulos; pedida com ${nCap}`); e.motivo = 'obra'; throw e; }
    const meta = CKP.restaurar(opcoes.retomar); C0 = meta.capitulo; OBS.retomadaEm = C0; }
  for (let c = C0; c < nCap; c++) {
    // v4.56: entre capítulos não há frase candidata nem cena: o diário do mundo fecha, e as decisões do capítulo (plano,
    // agentes, começo do enredo) contam do zero, com os fluxos recomeçados — igual numa obra contínua e numa retomada
    { const jn = EXPR.janelaSaturacao ?? 10; for (const [k, l] of SATURACAO) if (c + 1 - l[l.length - 1] >= jn) SATURACAO.delete(k); } // v4.62: a memória de saturação esquece o que saiu da janela
    if (DEC) { MW.confirmarCandidato?.(); if (!dentroDeTentativa) DIARIO.length = 0; DEC_CENA = -1; chamadasDec.clear(); MW.definirDecisao(true, null); ressemear(c + 1); }
    if (CTRL?.checkpoint && c > C0) { CTRL.checkpoint = false; const ck = checkpoint(c); OBS.checkpoints = (OBS.checkpoints || 0) + 1; opcoes.aoCheckpoint?.(ck); }
    else if (CKA && (c > C0 || opcoes._ecoCheckpoint) && c % CKA === 0) { const ck = checkpoint(c); OBS.checkpoints = (OBS.checkpoints || 0) + 1; opcoes.aoCheckpoint?.(ck); if (ARM) gravarArm('checkpoints', pad(c), ck); }
    if (CTRL?.parar) { CTRL.persistido = Promise.all(ESCRITAS.todas); return; } // parada a pedido, depois do checkpoint: o gerador termina sem montar a obra; v4.66 · P02-E-01: quem salva espera as escritas do armazenamento (controle.persistido) antes de guardar o salvo paginado
    OBS.t0Cap = Date.now(); OBS.cap = c + 1; OBS.rejCap = { n: 0, porMotivo: {}, amostra: [] }; const idxEvCap = NUC.totalEventos(); let tFase = OBS.t0Cap; const marcar = (f) => { const n = Date.now(); OBS.fases[f] += n - tFase; tFase = n; };
    const pc = planejar(c);
    MEMP?.definirTrabalho({ cap: c + 1 }); // v4.85 · P07-F-01: o relógio da memória do narrador
    // v6 · BUG-017: cada cena tem um custo mínimo de texto; com meta curta, o capítulo fica com menos cenas (a central e as primeiras)
    if (alvoPalavras / pc.cenas.length < 260 && pc.cenas.length > 3) { const k = Math.max(3, Math.floor(alvoPalavras / 260)); const ci = pc.cenas.indexOf(pc.central); const manter = new Set(pc.cenas.map((_, i) => i).filter((i) => i < k - (ci >= k ? 1 : 0)).concat(ci >= 0 ? [ci] : [])); pc.cenas = pc.cenas.filter((_, i) => manter.has(i)); }
    // v5.2 · P12-A-01 (seção 104): a primeira conversa genérica do plano vira a cena de uma situação composta do estado
    // da obra (padrão desde o A/B; semCenasPorSituacao volta ao plano antigo). A decisão entra no plano, antes de qualquer evento.
    if (!EXP.semCenasPorSituacao && !NI.demandas.some((x) => x.outro && !x.usada && x.ate >= c + 1)) {
      const iS = pc.cenas.findIndex((t, i) => t === 'conversa' && (i > 0 || pc.cenas.length < 3) && t !== pc.central); /* a pausa fica: é o respiro do capítulo (e onde cabem a reflexão e o paralelo) */
      if (iS >= 0) { const sc = comporSituacao({ P, U, protagonista: { id: 'G', nome: P.G.nome, ferido: !!P.G.ferido, recursos: null, objetivo: E.O.abertos((g0) => g0.dono === 'G')[0]?.descricao || null }, candidatos: Object.keys(P).filter((i) => i !== 'G' && P[i].vivo !== false).map((i) => AG.paraSituacao(i)), historico: SIT.historico, rnd: gerador(`${opcoes.semente ?? 'obra'}|situacao|${c + 1}`) });
        SIT.compostas++; SIT.invalidas += sc.invalidas || 0; if (sc.situacao) { pc.cenas = pc.cenas.map((t, i) => (i === iS ? sc.situacao.cena : t)); SIT.porCena = { [iS]: sc.situacao }; pc.situacao = { agente: sc.situacao.agente, cena: sc.situacao.cena, conflito: sc.situacao.conflito }; } }
    }
    THM?.registrarPlano(c + 1, pc.cenas, pc.metodo || null); // v4.83 · P07-G-01: o tema lê as cenas que o capítulo vai de fato ter (piloto, saga ou planejador)
    // Fase 4: o mundo anda antes do capítulo; quem o plano do capítulo traz é simulado em detalhe
    { const js = JSON.stringify(pc); const rel = Object.keys(P).filter((id) => id !== 'G' && js.includes(`"${id}"`)); const sim = (nv) => AG.simular(c + 1, { relevantes: nv === 0 ? rel : nv === 1 ? rel.slice(0, 2) : [] }); if (ORC) ORC.medir('agentes', c + 1, sim); else sim(0); }
    if (!EXP.semNarrativa) { if (ORC) ORC.medir('cascata', c + 1, (nv) => CAS.aplicar(c + 1, nv ? { limite: nv === 1 ? Math.max(1, Math.floor(LIM.cascataPorCapitulo / 2)) : 1 } : {})); else CAS.aplicar(c + 1); } else CAS.observar(c + 1);
    garantirMisterio();
    function garantirMisterio() { if (NI.misterios.some((m) => m.id === 'mandante') || !(E.O.lista.some((g) => g.chave === 'mandante') || (E.mundo.pistas || 0) > 0)) return; // o mistério nasce com a pergunta (ou com a primeira pista)
      NI.criarMisterio({ id: 'mandante', pergunta: 'quem pagou o assassino', verdade: 'X', pistas: PISTAS, suspeitos: ['X', 'A', 'ramo'], envolvidos: ['A2', 'X'], conhecedores: ['X', 'A2'], implica: fabricar(FAB, 'implicaMandante') });
      NI.leitor.perguntas.add('quem pagou o assassino'); NI.leitor.ocultados.add('mandante');
      // v4.10 · P03-D-03: a verdade do mistério também é fato econômico no núcleo — o mandante tinha com que pagar e contratou o
      // assassino (oculto: só os dois sabem). Dinheiro se conserva; "quem pagou" passa a ter resposta consultável no núcleo.
      if (!EXP.semNucleo && !EXP.semEconomia && P.X && P.A2) { const ex = NUC.entidade('pers:X'); if (NUC.estadoDe('X', 'dinheiro') === undefined) NUC.emitir('mudar_estado', { objeto: ex, atributo: 'dinheiro', valor: 100 }, { fonte: 'enredo', intencao: 'a fortuna do mandante' }); executarAcao(NUC, 'contratar', { agente: 'X', paciente: 'A2', tema: 'o serviço contra o herdeiro', preco: 60 }, { tentativa: false, intencao: 'pagar o assassino', emissao: { testemunhas: [] } }); }
      for (const q of ['X', 'A2']) if (AG.tom[q]) (AG.tom[q].naoSabe.G ||= new Set()).add(PISTAS[PISTAS.length - 1][1]);
    }
    const noticiasCap = new Set();
    const mortosNoInicio = new Set(Object.keys(P).filter((k) => P[k].vivo === false)); const ausentes0 = cont.falasDeAusentesSemReparo || 0;
    if (!EXP.semLinguagem) { DISC.novoCapitulo(); DIV.novoCapitulo(); }
    capAtual = c + 1; // v4.56: as decisões do começo do capítulo contam do zero (também numa retomada)
    if (c === 0) E.inicializar(); else E.inicioCapitulo(c + 1);
    ressemear(c + 1); if (c > 0) REL.novoCapitulo(rndDe('relogio')); sincronizarHora(); MW.sit.cap = c + 1;
    AF.decair(0.35); // dias entre capítulos: a emoção baixa, o humor volta ao temperamento
    P.G.energia = P.G.ferido ? 60 : 100; // entre capítulos, descanso
    const frases = []; marcar('plano');
    if (VIAJ && c === 0) for (const t of frasesDeChegada(VIAJ, U.energia)) frases.push({ texto: t, tipo: 'acao', quem: 'G', funcao: 'expor', fonte: 'chegada do viajante', pov: 'G', semVoc: true });
    else if (VIAJ && VIAJ.ausentes.length && c > 0 && rnd() < 0.6) { const r = VIAJ.ausentes[c % VIAJ.ausentes.length]; frases.push({ texto: [`${P.G.nome} pensou em ${r.nome}, que tinha ficado em ${VIAJ.origem.nome}.`, `Às vezes ${P.G.nome} se pegava esperando ver ${r.nome} numa esquina, e lembrava que não ia.`, `Havia dias em que ${r.nome} fazia mais falta do que o próprio mundo.`, `${P.G.nome} guardou uma coisa para contar a ${r.nome}, se um dia voltasse.`][c % 4], tipo: 'interior', quem: 'G', funcao: 'expor', fonte: 'memória do viajante', pov: 'G', semVoc: true }); }
    let palavras = 0;
    const ctx = { ultimo: null, mencoes: {}, penultimoOutros: [], lembrancas: 0 };
    // ── orçamento de repetição: trechos de 4 palavras e começos de frase já usados no capítulo
    const vistos4 = new Set();
    const comecos = new Map();
    const recentes = [];
    let somaTam = 0, nTam = 0;
    const toks = (t) => t.toLowerCase().match(/[\p{L}\d]+/gu) || [];
    const vistos3 = new Map();
    const conteudo = (w) => w.filter((x) => x.length > 3 && !VAZIAS2.has(x));
    // ritmo humano: o tamanho da próxima frase é sorteado (curta, média, longa, muito longa)
    let faixaAlvo = null;
    const sortearFaixa = () => { const r = rnd(); faixaAlvo = r < 0.17 ? [1, 7] : r < 0.40 ? [8, 16] : r < 0.70 ? [17, 28] : [29, 70]; };
    const reforcarLonga = () => { faixaAlvo = rnd() < 0.6 ? [17, 28] : [12, 22]; }; // distribuição medida em prosa humana
    sortearFaixa();
    let antConteudo = new Set(); // palavras de conteúdo das duas últimas frases (atualizado a cada frase aceita)
    const contar4 = (w, max) => { let r = 0; for (let i = 0; i + 4 <= w.length; i++) if (vistos4.has(w[i] + ' ' + w[i + 1] + ' ' + w[i + 2] + ' ' + w[i + 3]) && ++r > max) return r; return r; };
    const contar3 = (w, max) => { let r = 0; for (let i = 0; i + 3 <= w.length; i++) if (vistos3.has(w[i] + ' ' + w[i + 1] + ' ' + w[i + 2]) && ++r > max) return r; return r; };
    const contar3ok = (w) => contar3(w, Math.max(1, Math.floor(w.length / 8))) <= Math.max(1, Math.floor(w.length / 8));
    // v4.55: com decisaoSeparada, uma frase pronta (sentença inteira) não volta mais de duas vezes na janela de gerações;
    // só a prosa depende disso (as decisões já não dependem de a frase passar)
    const SEG_REP = (t) => t.split(/(?<=[.!?])\s+/).filter((x) => x.length > 20);
    const vezesFrase = (x) => { const k = chaveMolde(x); return usoMolde.get('dec:frase')?.get(k) ?? usoMoldeVelho.get('dec:frase')?.get(k) ?? 0; };
    const JANELA_SAT = EXPR.janelaSaturacao ?? 10, SAT = (cont.saturacao ||= { recusadas: 0, centraisRepetidas: 0 });
    const LIM_SAT = EXPR.limiteSaturacao ?? 2; // quantas vezes a mesma sentença pode aparecer dentro da janela
    const saturada = (t) => { for (const x of SEG_REP(t)) { const l = SATURACAO.get(chaveMolde(x)); if (l && l.filter((cx) => c + 1 - cx < JANELA_SAT).length >= LIM_SAT) return true; } return false; };
    const marcarSaturacao = (t) => { for (const x of SEG_REP(t)) { const k = chaveMolde(x); const l = SATURACAO.get(k); if (l) { l.push(c + 1); if (l.length > 4) l.shift(); } else SATURACAO.set(k, [c + 1]); } };
    const marcarFrase = (t) => { if (!EXP.semSaturacao) marcarSaturacao(t); if (!DEC) return; let m = usoMolde.get('dec:frase'); if (!m) usoMolde.set('dec:frase', (m = new Map())); for (const x of SEG_REP(t)) m.set(chaveMolde(x), vezesFrase(x) + 1); };
    const checar = (t, frouxo = false, fala = false) => {
      const w = toks(t);
      if (!w.length) return false;
      if (DEC && SEG_REP(t).some((x) => vezesFrase(x) >= (EXPR.limiteFrase ?? 3))) return false;
      const limite = frouxo === true ? Math.max(1, Math.floor(w.length / 6)) : (w.length >= 16 ? 1 : 0);
      if (!frouxo) {
        // testes baratos primeiro (mesmo resultado, menos trabalho)
        if (!fala && faixaAlvo && (w.length < faixaAlvo[0] || w.length > faixaAlvo[1])) return false;
        const ini = w[0] + ' ' + (w[1] || '');
        if ((comecos.get(ini) || 0) >= 2 || recentes.slice(-8).includes(ini)) return false;
        let eco = 0; const vistosEco = new Set();
        for (const x of w) if (x.length > 3 && !VAZIAS2.has(x) && antConteudo.has(x) && !vistosEco.has(x)) { vistosEco.add(x); if (++eco > 1) return false; }
        if (contar4(w, limite) > limite) return false;
        if (!contar3ok(w)) return false;
        return true; // (testado: barrar trechos de capítulos anteriores derrubou a nota de 81 para 58 — rejeitado; ver README v1.7)
      }
      if (contar4(w, limite) > limite) return false;
      if (frouxo === 'medio') return contar3(w, 99) <= Math.max(1, Math.floor(w.length / 5)) && !recentes.slice(-3).includes(w.slice(0, 2).join(' ')) && (w.length >= 12 || rnd() < 0.25);
      return true;
    };
    const aceita = (t) => checar(t, false);
    // para partes de uma frase composta: só a repetição conta (o tamanho é o da frase inteira)
    const checarParte = (t) => { const w = toks(t); return contar4(w, 0) === 0 && contar3(w, Math.floor(w.length / 8)) <= Math.floor(w.length / 8); };
    const pparte = () => ({ aceita: checarParte, amb: local.amb, props: ctx.props, topico: rnd() < 0.5 ? ctx.topico : null });
    const minus = (t) => (RE_NOMES.test(t) ? t : t.charAt(0).toLowerCase() + t.slice(1));
    /** Frase composta: duas orações aprovadas juntas por um conectivo (só quando o ritmo pede frase longa). */
    const composta = (a, b, tipo, quem, c3 = null, extra = {}) => {
      if (c3 && b && !/[?!]$/.test(c3) && !/[?!]$/.test(b)) b = b.replace(/\.$/, '') + escolher([', e ', '; ', ' — '], 'con3') + minus(c3);
      if (!a || !b || /[?!]$/.test(a) || /[?!]$/.test(b) || /^(Ele esperou|Ela esperou|Nada aconteceu|Silêncio|Ninguém veio|Só isso|Ainda não|Quase|Bom|Pronto|Paciência)\./.test(a + b)) return false;
      if (!EXP.semLinguagem) { const fora = local.amb.some((x) => ['jardim', 'mato', 'campo', 'rua'].includes(x));
        const pontua = (x) => LM.pontuar(a.replace(/\.$/, '') + x + minus(b));
        const j = DISC.juntar(a, b, { foraDisponivel: fora, escolher: (l) => (LM ? l.reduce((m, x) => (pontua(x) > pontua(m) ? x : m), l[0]) : escolher(l, 'conDisc' + tipo)) });
        return j ? frase(j.texto, { tipo, quem, juncao: j.relacao, ...extra }) : false; }
      const con = escolher(['; ', ' — ', ', e ', '. Lá fora, ', '; enquanto isso, ', '. Do lado de fora, ', '; perto dali, '], 'con' + tipo);
      const b2 = con === '. Lá fora, ' ? minus(b) : minus(b);
      const fora = con === '. Lá fora, ' || con === '. Do lado de fora, ';
      if (fora && /lá fora|lado de fora/i.test(b)) return false;
      if (fora && !local.amb.some((x) => ['jardim', 'mato', 'campo', 'rua'].includes(x))) return false;
      return frase(a.replace(/\.$/, '') + con + b2, { tipo, quem, ...extra });
    };
    const longa = () => faixaAlvo && faixaAlvo[0] >= 17 && rnd() < 0.85;
    const muitoLonga = () => faixaAlvo && faixaAlvo[0] >= 29;
    const pctx = () => ({ aceita, amb: local.amb, props: ctx.props, topico: rnd() < 0.5 ? ctx.topico : null });
    // ── microplanejamento: como se refere a cada um
    const ref = (id) => {
      const p = P[id];
      G.definirPosse(ctx.donos, p.nome);
      ctx.mencoes[id] = (ctx.mencoes[id] || 0) + 1;
      const outroMesmoGenero = ctx.penultimoOutros.some((o) => o !== id && P[o]?.genero === p.genero);
      let r;
      if (ctx.ultimo === id && !outroMesmoGenero && rnd() < 0.35) r = p.genero === 'f' ? 'ela' : 'ele';
      else if (ctx.mencoes[id] > 2 && p.apelidos?.length && rnd() < 0.25) r = escolher(p.apelidos, 'ap' + id);
      else r = p.nome;
      ctx.penultimoOutros = [id];
      ctx.ultimo = id;
      return r;
    };
    // v2.6 · transação: a frase aprovada confirma o que o texto dela mexeu no mundo; a rejeitada desfaz (4.6)
    // v2.6 · 48: críticos antes de aceitar — concordância e elemento repetido rejeitam o candidato (ou corrigem, se for núcleo);
    // fala que só repete a anterior também volta
    let ultimaFala = null;
    const criticar0 = (t, meta) => {
      if (EXP.semCriticos || typeof t !== 'string') return t;
      const rj = rejeitarCandidato(t);
      if (rj) { cont.criticos[rj.codigo] = (cont.criticos[rj.codigo] || 0) + 1; if (meta.central || meta.tipo === 'nucleo') return rj.correcao ? t.replace(rj.evidencia, rj.correcao) : t; return null; }
      if (meta.tipo === 'fala' && ultimaFala && criticoDialogo(`${ultimaFala}\n${t}`).some((o) => o.codigo === 'DIAL-ECO')) { cont.criticos['DIAL-ECO'] = (cont.criticos['DIAL-ECO'] || 0) + 1; return null; }
      return t;
    };
    // v4.61 · BUG-027: o que a cena já sabe para fundamentar uma expressão de importância
    const contextoRetorico = () => { const evs = (NUC.eventosDoCapitulo(c + 1) || []).filter((e) => e.instante.cena === cenaAtual); const antes = new Set(); for (const e of NUC.eventos || []) if (!(e.instante.cap === c + 1 && e.instante.cena === cenaAtual)) antes.add(e.tipo + '|' + e.papeis?.agente);
      return { eventos: evs, resultado: ctx.resultadoCena ?? null, jaAconteceu: (tipo, ag) => antes.has(tipo + '|' + ag), objetivoVelho: !!ctx.objetivoVelho, pendenteFuturo: (CAS.pendentes || []).some((p) => p.em > c + 1), historico: HR, dia: REL.dia }; };
    const RET = (cont.retorica ||= { verificadas: 0, removidas: 0, recusadas: 0, avaliacoesRetiradas: 0, avaliacoesMantidas: 0 });
    const frase = (t, meta = {}, frouxo = false) => { if (t && !EXP.semSaturacao && saturada(t)) { if (meta.central || meta.evento) SAT.centraisRepetidas++; else { SAT.recusadas++; OBS.ultimo = 'frase saturada (janela de capítulos)'; return false; } } if (!EXP.retoricaLivre && t && meta.tipo !== 'avaliacao' && expressoesDe(t).length) { const r = fundamentar(t, { ...contextoRetorico(), tipoFrase: meta.tipo }); RET.verificadas += r.verificadas.length; RET.removidas += r.removidas.length; if (!r.ok) { RET.recusadas++; OBS.ultimo = 'retórica sem fundamento'; return false; } t = r.texto; } if (EXP.eventoAntes && SLOT?.usado && (EXP.planoPorUso ? SLOT.planos : SLOT.plano ? [SLOT.plano] : []).some((p) => contradizEvento(t, { tipo: verboDoMundo(p.v.inf)?.mundo?.evento, objetoNome: p.n.s }))) { cont.contradicoesRejeitadas = (cont.contradicoesRejeitadas || 0) + 1; if (DEC) { if (!EXP.semTransacao && MW.desfazerCandidato) MW.desfazerCandidato(); NUC.descartar(); } /* v4.56: a recusa também desfaz o que o candidato mexeu */ return false; } /* v4.26 · P03-G-03: o texto não pode desdizer o evento planejado */ OBS.ultimo = null; const c0 = OBS.contar(); const viol = !EXP.semNucleo && !meta.central && NUC.pendenteViolado(); if (viol) cont.criticos['PRE-CONDICAO'] = (cont.criticos['PRE-CONDICAO'] || 0) + 1; const t2 = viol ? null : criticar0(t, meta); if (t2 === null) { if (!EXP.semTransacao && MW.desfazerCandidato) MW.desfazerCandidato(); NUC.descartar(); OBS.ultimo = viol ? 'pré-condição pendente' : !t ? 'gerador sem candidato' : 'crítico local da frase'; OBS.rejeitar(t, meta, c0); return false; } t = t2; const ok = frase0(t, meta, frouxo); if (ok) marcarFrase(t); if (ok && meta.tipo === 'fala') ultimaFala = t; if (!EXP.semTransacao && MW.confirmarCandidato) (ok ? MW.confirmarCandidato() : MW.desfazerCandidato()); const n0 = NUC.totalEventos(); ok ? NUC.confirmar() : NUC.descartar(); if (ok) { const nv = NUC.totalEventos() > n0 ? NUC.eventosDesde(n0, n0 + 6).map((e) => e.id) : null; if (EXP.eventoAntes && frases.length) frases[frases.length - 1].idxCena ??= cenaAtual; if (nv && frases.length) { frases[frases.length - 1].ev = nv; frases[frases.length - 1].evOrigem = AVULSO.n ? 'plano' : 'propria'; } else if (cenaEv && frases.length && !EXP.semEventoDeCena) { frases[frases.length - 1].ev = [cenaEv]; frases[frases.length - 1].evOrigem = 'cena'; } } else OBS.rejeitar(t, meta, c0); AVULSO.n = 0; return ok; };
    // v4.56: com decisaoSeparada, o acontecimento decidido que a frase anterior acabou de contar fica ligado a ela (o leitor e os críticos veem a frase que o realiza)
    const ligarUltima = (id) => { if (DEC && id && frases.length) { const f = frases[frases.length - 1]; if (!f.ev || f.evOrigem === 'cena') { f.ev = [id]; f.evOrigem = 'plano'; } else if (!f.ev.includes(id)) f.ev.push(id); } return id; };
    const elipticos = []; const roteiroLog = []; let cenaAtual = -1; // v4.26 · P03-G-02: eventos planejados que nenhuma frase contou
    let cenaEv = null; // v4.25 · BUG-036: o evento da cena (planejado antes das frases) que a frase sem evento próprio realiza
    const rej0 = (m) => { OBS.ultimo = m; return false; };
    const frase0 = (t, meta = {}, frouxo = false) => {
      if (!t) return rej0('gerador sem candidato');
      t = cap(contrair(t.replace(/\s+/g, ' ').replace(/\s([,.;:!?])/g, '$1').replace(/,\./g, '.').replace(/\.\./g, '.').trim()));
      if (!t) return false;
      if (APR) { const r = APR.filtrar(t, meta); if (!r.ok) return rej0('aprendizado'); t = r.texto; }
      if (!EXP.semCritica && !meta.central && meta.tipo !== 'nucleo') { // Fase 7: restrições obrigatórias na geração
        if (meta.quem && P[meta.quem]?.vivo === false && ['acao', 'fala'].includes(meta.tipo) && !meta.paralela) { CRIT.barradas['CANON-MORTO'] = (CRIT.barradas['CANON-MORTO'] || 0) + 1; return false; }
        if (meta.revela != null && [].concat(meta.revela).some((id) => !NI.podeRevelar(id, c + 1).pode)) { CRIT.barradas['PLANO-REVELACAO'] = (CRIT.barradas['PLANO-REVELACAO'] || 0) + 1; return false; } /* v5.29 · P08-E-01 */
        if (meta.tipo !== 'fala' && SEGREDOS.some((sg) => !sg.revelado() && t.includes(sg.texto))) { CRIT.barradas['EPIST-REVELACAO-PRECOCE'] = (CRIT.barradas['EPIST-REVELACAO-PRECOCE'] || 0) + 1; return false; }
      }
      if (!EXP.semLinguagem) { // Fase 6: ponto de vista, forma do pensamento, conectivo pela relação, correferência, repetição de sentido
        if (!FOC.pode(meta)) return rej0('foco: o focalizador não pode saber');
        if (meta.tipo === 'interior' && meta.quem === 'G' && !meta.pensamento && !meta.paralela) { const pz = FOC.pensamento(t, 'G'); if (pz.modo !== 'livre') { t = pz.texto; meta = { ...meta, pensamentoModo: pz.modo }; } }
        if (!EXP.semDiscursoF6) t = DISC.preparar(t, meta, frases[frases.length - 1], frases.slice(-4));
        if (!EXP.semPragmatica) { const pg = verificarPragmatica(t, meta); if (!pg.ok) { const PG = (cont.pragmatica ||= { recusadas: 0, porCaso: {} }); PG.recusadas++; PG.porCaso[pg.caso] = (PG.porCaso[pg.caso] || 0) + 1; return rej0(`pragmática: ${pg.caso}`); } } // v4.93 · P08-C-03 (motivo fixo por caso: o motivo detalhado com o trecho faria crescer o registro de recusas)
        if (!EXP.semDiversidade && !DIV.verificar(t, meta)) return rej0('repetição de sentido');
      }
      const kU = EXP.usadasTexto ? t : chaveMolde(t); // v4.19 · BUG-031: a frase recente é lembrada pela impressão digital (52 bits), não pelo texto
      if (usadas.has(kU) && c - usadas.get(kU) < JANELA) return rej0('frase idêntica recente');
      // T5: um pensamento com causa nunca se repete na obra (o mesmo molde com outro nome também conta)
      const tN = meta.pensamento ? t.replace(NOMES_RX, 'S') : null;
      if (tN && pensadosObra.has(tN)) return rej0('pensamento já usado na obra');
      // K1: coerência emocional — frase comum não pode contradizer o humor do protagonista (só frases de emoção podem)
      if (!meta.emocao && ['acao', 'interior', 'descricao', 'sumario', 'transicao'].includes(meta.tipo) && (!meta.quem || meta.quem === 'G')) {
        const v = AF.valencia('G'), dm = AF.dominante('G', 2);
        const triste = dm ? NEG_EMO.has(dm.e) : v < -0.12, alegre = dm ? POS_EMO.has(dm.e) : v > 0.3;
        if (triste && POS_RX.test(t)) return rej0('emoção oposta ao humor');
        if (alegre && NEG_RX.test(t)) return rej0('emoção oposta ao humor');
      }
      // V2: a frase não pode pressupor o que a situação não tem (chá sem chá, chuva que não começou, sol à noite)
      if (!EXP.semRequisitos && !meta.central && meta.tipo !== 'nucleo' && !MW.permite(t)) return rej0('requisito do mundo (objeto, lugar)');
      // Parte 26: o personagem só faz o que pode agora (ferido não corre nem pula; sem energia não luta; morto não fala)
      let excecaoAqui = null;
      if (meta.quem && P[meta.quem] && !meta.central && meta.tipo !== 'nucleo' && meta.tipo !== 'memoria' && meta.tipo !== 'exposicao') {
        let pp = MW.pessoaPode(meta.quem, t, P);
        // E4: na luta, a adrenalina deixa o ferido correr ou pular uma vez — e cobra depois (X3); gasta orçamento (X4)
        if (!pp.pode && pp.porque === 'ferido' && ['luta', 'ameaca'].includes(ctx.cena) && !EXP.semExcecoes) { MW.condicao(meta.quem, { id: 'adrenalina', permite: ['correr', 'saltar', 'escalar'], contra: ['ferido'], usos: 1, custo: { saude: -15, energia: -10 }, porque: 'a adrenalina falou mais alto que a dor' }); pp = MW.pessoaPode(meta.quem, t, P); }
        if (!pp.pode) { MW.contagem.violacoesSemBloqueio++; if (!EXP.semComportamentos) { MW.contagem.comportamentosBarrados++; MW.contagem.barradosPorComportamento[pp.porque] = (MW.contagem.barradosPorComportamento[pp.porque] || 0) + 1; return rej0('comportamento do personagem'); } }
        else if (pp.excecao) { if (EXP.semExcecoes) return rej0('exceção'); excecaoAqui = pp; }
      }
      // P3: quem fala ou age precisa estar na cena — reparo: a chegada é narrada antes (em vez de só barrar)
      const ausente = meta.quem && P[meta.quem] && meta.quem !== 'G' && ['fala', 'acao'].includes(meta.tipo) && !meta.paralela && ctx.cena && ctx.cena !== 'abertura' && !MW.sit.presentes.includes(meta.quem);
      // F2: pesos das funções do narrador
      const fn = funcaoDe(meta);
      const protegida = meta.central || meta.objetivo || ['nucleo', 'quebra', 'transicao', 'selecao', 'consequencia', 'pendencia', 'aposta', 'pressao', 'interferencia'].includes(meta.tipo);
      // P18-G-02: a função de peso baixo não é mais sorteada: a cota (peso²) é cumprida por conta, sem acaso, e o corte fica com o motivo
      if (PESO[fn] < 1 && !protegida) { const q = (NARR.cotas[fn] ||= { vistas: 0, mantidas: 0 }); q.vistas++; if (q.mantidas + 1 > q.vistas * PESO[fn] * PESO[fn] + 1e-9) { NARR.decisoesDeCorte.cortou++; return rej0(`função ${fn} acima da cota do autor (peso ${PESO[fn]})`); } q.mantidas++; NARR.decisoesDeCorte.manteve++; }
      // com o experimento diretorNasFuncoes, a função que o diretor mandou conter no capítulo passa uma vez sim, uma vez não
      if (EXP.diretorNasFuncoes && NARR.contidas.has(fn) && !protegida) { const k = (NARR.contadorContencao[fn] = (NARR.contadorContencao[fn] || 0) + 1); if (k % 2 === 0) { NARR.decisoesDeCorte.cortou++; return rej0(`o diretor conteve ${fn} neste capítulo`); } }
      if (!checar(t, frouxo, meta.tipo === 'fala')) return rej0('repetição de trecho ou começo');
      if (ausente && DEC) return rej0('quem fala ou age não está na cena (a presença é decidida pela cena, não pela prosa)'); // v4.54 · P15-C-04
      if (ausente) {
        if (EXP.semPresenca) cont.falasDeAusentesSemReparo++;
        else { const nm = P[meta.quem].nome; const ch = escolher([`${nm} apareceu na porta.`, `Foi nessa hora que ${nm} chegou.`, `${nm} se aproximou sem fazer barulho.`, `${nm} entrou e ficou por perto.`], 'chegou'); MW.sit.presentes.push(meta.quem); frases.push({ texto: ch, tipo: 'acao', quem: meta.quem, funcao: 'representar', fonte: 'reparo de presença', pov: 'G' }); cont.chegadasNarradas++; }
      }
      // X2/X5: a exceção se justifica no texto antes de valer (a primeira vez, ou sempre que é condição) e cobra o custo
      if (excecaoAqui) { const x = excecaoAqui.excecao; if (!x.plantada || x.fonte !== 'indivíduo') { frases.push({ texto: cap(x.porque) + '.', tipo: 'interior', quem: meta.quem, funcao: 'expor', fonte: 'exceção (' + x.fonte + ')' }); cont.excecoesNarradas++; } MW.registrarExcecao(excecaoAqui.e, x, P[meta.quem].nome); }
      MW.aplicar(t, meta.tipo);
      meta = { ...meta, funcao: fn };
      { const op = operacaoDe(meta, t); if (op) meta.op = op; }
      meta.pov = meta.paralela && meta.quem ? meta.quem : 'G'; MT.focaliza(meta.pov); // PV1: quem conduz a frase // R1: o átomo comum leva a operação da camada 1
      usadas.set(kU, c);
      if (tN) pensadosObra.add(tN);
      const w = toks(t);
      for (let i = 0; i + 4 <= w.length; i++) vistos4.add(w.slice(i, i + 4).join(' '));
      for (let i = 0; i + 3 <= w.length; i++) { const k3 = w.slice(i, i + 3).join(' '); vistos3.set(k3, (vistos3.get(k3) || 0) + 1); }
      sortearFaixa();
      const ini = w.slice(0, 2).join(' ');
      comecos.set(ini, (comecos.get(ini) || 0) + 1); recentes.push(ini);
      somaTam += w.length; nTam++;
      frases.push({ texto: t, ...meta }); if (CRIA) for (const w of t.toLowerCase().match(/[\p{L}]+/gu) || []) CRIA.palavras.add(w);
      if (HR && meta.tipo !== 'fala' && !/^—/.test(t)) HR.narrou(t, REL.dia); // v4.92 · P08-C-04
      if (!EXP.semLinguagem) { DISC.aceitou(t); DIV.aceitou(t, meta);
        if (meta.dlg) { const { ato: a22, id: i0, com: c0, linha: l0 } = meta.dlg; { let resp = DLG.registrar(a22, i0, c0, l0, { topico: ctx.topico }); if (!resp && /^(responder|admitir|recusar)/.test(a22)) { /* v4.50 · BUG-026: sem pergunta nem turno, a resposta é ao gesto do interlocutor (ou à situação) */ const k0 = frases.length - 1; let alvo = null; for (let k = k0 - 1; k >= Math.max(0, k0 - 8) && !alvo; k--) if (frases[k].quem === c0 && frases[k].tipo !== 'quebra') alvo = frases[k]; const ult = alvo || frases[k0 - 1]; if (ult) resp = { pergunta: null, texto: ult.texto.slice(0, 80), tipo: alvo ? (alvo.tipo === 'fala' ? 'turno' : 'gesto') : 'situacao', de: alvo ? c0 : null, modo: a22 }; } if (resp) frases[frases.length - 1].responde = resp; } const cqP = meta.dlg.cq; const cq = DEC ? {} : cqP || DLG.consequencias(a22); /* v4.52 · P15-C-04: com pauta, a consequência é da conversa (fecho da cena), não de cada linha */ if (cq.relacao && c0 && P[c0] && !cqP) mudarRel(c0, i0, cq.relacao[0], cq.relacao[1], c + 1, 'fala: ' + a22); if (cq.emocao && c0 && P[c0]) AF.sentir({ quem: c0, desej: cq.emocao, importancia: 0.35, causador: i0, cap: c + 1, causa: 'o que ' + P[i0].nome + ' disse' }); delete frases[frases.length - 1].dlg; } }
      antConteudo = new Set(frases.slice(-2).flatMap((f) => toks(f.texto)).filter((x) => x.length > 3 && !VAZIAS2.has(x)));
      palavras += contar(t);
      return true;
    };
    // v4.2 · P01-B: auditoria de transação — com opcoes.auditarTransacoes, compara a pegada de cada subsistema antes do
    // candidato e depois de ele ser recusado; o que mudar é vazamento de um candidato rejeitado para o estado confirmado
    const pegadas = () => { const J = (x) => { try { return JSON.stringify(x, (k, v) => (v instanceof Set ? [...v].sort() : v instanceof Map ? [...v] : typeof v === 'function' ? undefined : v)); } catch { return '?'; } };
      return { prosa: J({ ...ctx, ultimo: ctx.ultimo, barradosK3: undefined, topico: undefined, linhasTopico: undefined, fatoAtual: undefined, falaComFato: undefined, novaTroca: undefined, falaAnterior: undefined }), personagens: J(Object.fromEntries(Object.entries(P).map(([k, p]) => [k, { e: p.energia, f: p.ferido, v: p.vivo, s: p.saber, r: p.rel }]))), enredo: J(E.mundo), afeto: J(AF.estado), agentes: J(Object.fromEntries(Object.entries(AG.A).map(([k, a]) => [k, { n: a.necessidades, c: [...(a.crencas || [])], i: a.intencao }]))), nucleoEventos: String(NUC.totalEventos()), nucleoEntidades: String(NUC.exportar().entidades), dialogo: J(DLG.atual), mundo: J(MW.exp) }; };
    const AUD = opcoes.auditarTransacoes ? (OBS.vazamentos = {}) : null;
    const copiarCtx = () => { const c = {}; for (const [k, v] of Object.entries(ctx)) c[k] = v instanceof Set ? new Set(v) : v instanceof Map ? new Map(v) : Array.isArray(v) ? v.slice() : v && typeof v === 'object' && !(typeof v.next === 'function') ? (Object.getPrototypeOf(v) === Object.prototype ? { ...v } : v) : v; return c; };
    // o avanço de tópico depois de um candidato recusado é decisão do discurso (não repetir o tópico que falhou), não vazamento:
    // medido no A/B, restaurar também o tópico baixou a relevância (97,1 → 95,2)
    const CTX_LIVRE = new Set(EXP.ctxLivre || ['topico', 'linhasTopico', 'fatoAtual', 'falaComFato', 'novaTroca', 'falaAnterior']); const restaurarCtx = (c) => { for (const k of CTX_LIVRE) { if (k in ctx) c[k] = ctx[k]; else delete c[k]; } const manter = ctx.barradosK3; for (const k of Object.keys(ctx)) if (!(k in c)) delete ctx[k]; for (const [k, v] of Object.entries(c)) { if (ctx[k] && v && typeof v === 'object' && ctx[k] !== v && Object.getPrototypeOf(v) === Object.prototype && !Array.isArray(v)) { for (const x of Object.keys(ctx[k])) delete ctx[k][x]; Object.assign(ctx[k], v); } else ctx[k] = v; } if (manter !== undefined) ctx.barradosK3 = manter; };
    const TX_PROSA = !EXP.semTransacaoProsa; // v4.2 · P01-B: candidato recusado não deixa marca no contexto da prosa
    // v4.26 · P03-G-01: a frase tem um plano — o evento que ela vai contar é decidido e confirmado no núcleo antes do texto.
    // Todas as tentativas da mesma frase realizam o mesmo plano; se nenhuma for aceita (ou a aceita não o usar), o evento
    // fica elíptico: aconteceu e não foi contado.
    let SLOT = null; let ROT = null; let GD = null; let PAUTA = null; const AVULSO = { n: 0 }; // v4.44: planos feitos fora de um slot, até a próxima frase
    // v4.44 · P03-G-03: texto montado e descartado sem virar frase (composição recusada) leva junto o que planejou
    const comMarco = (fn) => {
      if (!EXP.eventoAntes) return fn();
      const m = { n: NUC.marco(), w: MW.marcoCandidato?.(), d: DIARIO.length, uso: SLOT?.uso, np: SLOT?.planos.length, rp: SLOT?.rotProx, av: AVULSO.n, donos: ctx.donos ? { ...ctx.donos } : null, nf: frases.length };
      const r = fn(); if (r || frases.length !== m.nf) return r;
      NUC.voltarAoMarco(m.n); if (m.w != null) MW.voltarAoMarcoCandidato(m.w); while (DIARIO.length > m.d) DIARIO.pop()();
      if (SLOT && m.np != null) { SLOT.planos.length = Math.min(SLOT.planos.length, m.np); SLOT.uso = m.uso; SLOT.rotProx = m.rp; /* v4.52: a ação do roteiro volta a esperar */ } AVULSO.n = m.av;
      if (m.donos) { for (const x of Object.keys(ctx.donos)) delete ctx.donos[x]; Object.assign(ctx.donos, m.donos); }
      return r;
    };
    const reaplicarPlanoNaPosse = () => { if (SLOT && ctx.donos) for (const [s0, q] of SLOT.donos) { if (q == null) delete ctx.donos[s0]; else ctx.donos[s0] = q; } };
    const novosDesde = (n0) => (NUC.totalEventos() > n0 ? NUC.eventosDesde(n0, NUC.totalEventos()).map((e) => e.id) : []);
    const comoPlano = (fn) => { const n0 = NUC.totalEventos(); planejando++; let r; try { r = fn(); } finally { planejando--; } const ids = novosDesde(n0); SLOT.eventos.push(...ids); return { r, ids }; };
    // v4.51 · P15-C-01: roteiro das ações do mundo da cena (o quê, quem, com o quê), sorteado só por (obra, capítulo, cena)
    const itemRoteiro = (R, j, modo) => ({ cap: R.cap, cena: R.cena, indice: j, verbo: R.acoes[j].v.inf, evento: verboDoMundo(R.acoes[j].v.inf)?.mundo?.evento ?? null, objeto: R.acoes[j].n.s, quem: R.acoes[j].quem, modo });
    const montarRoteiro = (c0, k0, tipo0, lugar0, props) => {
      const r = gerador(`${opcoes.semente ?? 'obra'}|roteiro|${c0 + 1}|${k0}`);
      const n = ({ luta: 2, treino: 2, pausa: 1, conversa: 1, interior: 1 }[tipo0] ?? 1) + (r() < 0.35 ? 1 : 0) + (EXPR.roteiroMais ?? 1); /* v4.55: uma ação a mais por cena devolve à prosa a variedade dos verbos do mundo */ const acoes = [];
      for (let j = 0; j < n * 8 && acoes.length < n; j++) { const v = VERBOS_DO_MUNDO[Math.floor(r() * VERBOS_DO_MUNDO.length)]; const cand = G.nomesDe(lugar0.amb, v.cl).filter((x) => props.includes(x.s)); if (!cand.length) continue; acoes.push({ v, n: cand[Math.floor(r() * cand.length)], quem: 'G' }); }
      return { acoes, prox: 0, puladas: 0, elipticas: 0, cap: c0 + 1, cena: k0 };
    };
    if (DEC) { const lista = EXPR.verbosSoProsa ? [...VERBOS_SEM_MUNDO, ...VERBOS_SO_PROSA] : VERBOS_SEM_MUNDO; /* v4.55: os verbos só de prosa ficam opcionais (A/B não melhorou) */ HOOKS_PROSA.verbosPermitidos = () => lista; }
    // fim da cena: a ação do roteiro que a prosa não contou é contada agora, numa frase simples; se nem assim, acontece
    // sem frase (elíptica, contada no relatório) — a história é a mesma, qualquer que seja a forma de dizer
    // v4.52 · P15-C-04: a pauta da conversa da cena — o que cada um conta ao outro e como a conversa mexe na relação —
    // sorteada por (obra, capítulo, cena) no começo da cena; as falas só realizam. O que a cena não chegou a dizer é dito no
    // fecho dela, numa frase de resumo (ou sem frase, em último caso)
    const ATOS_DA_CENA = { conversa: ['concordar', 'consolar', 'discordar'], pausa: ['concordar', 'agradecer'], alianca: ['concordar', 'agradecer'], treino: ['concordar', 'discordar'], politica: ['discordar', 'acusar'], segredo: ['acusar', 'discordar'], cura: ['agradecer', 'consolar'], ameaca: ['ameacar'], luta: ['ameacar'] };
    /** P18-F-02: quem fala conta o que ACHA que o outro não sabe (2ª ordem), cala o próprio segredo e não repete o que acha que o outro já sabe. */
    const escolhaDaFala = (de, para, f) => {
      const T = cont.teoriaDaMente; const seg = NUC.estadoInterno.segredos?.[f[1]]; const eDe = NUC.acharEntidade(de);
      if (seg && eDe && seg.guardioes.includes(eDe)) { T.ocultou++; return false; }
      if (achaQueSabe(de, para, f[1])) { T.naoRepetiu++; return false; }
      if (sabe(para, f)) T.repetiuSemSaber++; else T.contou++; return true;
    };
    const montarPauta = (c0, k0, tipo0, outro0) => {
      const g = gerador(`${opcoes.semente ?? 'obra'}|pauta|${c0 + 1}|${k0}`); const pauta = { fatos: [], rel: [], prox: 0, cap: c0 + 1, cena: k0, outro: outro0, ditos: 0, resumidos: 0, elipticos: 0 };
      if (!outro0 || !P[outro0]) return pauta;
      // v4.56: até dois fatos por direção, entre os assuntos que quem fala sabe e o outro não (antes: um, sorteado por E.falaDeFato)
      for (const [de, para] of [['G', outro0], [outro0, 'G']]) { const L = E.assuntos().filter((f) => sabe(de, f) && (TOM ? (EXP.teoriaNaFala === 'registro' ? (escolhaDaFala(de, para, f), !sabe(para, f)) : escolhaDaFala(de, para, f)) : !sabe(para, f))).sort((x, y) => (x[1] < y[1] ? -1 : 1)); for (let j = 0; j < 2 && L.length; j++) { if (g() >= (j ? 0.45 : 0.75)) break; const f = L.splice(Math.floor(g() * L.length), 1)[0]; pauta.fatos.push({ de, para, fato: f[1], tupla: f }); } }
      const atos = ATOS_DA_CENA[tipo0] || []; if (atos.length && g() < 0.7) { const ato = atos[Math.floor(g() * atos.length)]; const cq = DLG.consequencias(ato); if (cq.relacao) pauta.rel.push({ de: g() < 0.5 ? 'G' : outro0, ato, campo: cq.relacao[0], delta: cq.relacao[1] }); }
      /* v4.95: experimento de sonda — força um ato (p.ex. a frase mal colocada do protagonista que ofende o mestre) quando o interlocutor da cena é o indicado */
      if (EXP.atoForcado && (!EXP.interlocutorForcado || P[outro0].nome === EXP.interlocutorForcado) && !pauta.rel.length) { const cq = DLG.consequencias(EXP.atoForcado); if (cq.relacao) pauta.rel.push({ de: 'G', ato: EXP.atoForcado, campo: cq.relacao[0], delta: cq.relacao[1] }); }
      return pauta;
    };
    // intenção → fala → interpretação/reação → mudança (emocional e de relação, aplicada por quem chama, com a causa) → consequência
    const REACAO = { negativa: ['fechou a cara e não respondeu', 'desviou o olhar e ficou quieto um tempo', 'apertou os lábios, e a resposta não veio', 'ouviu em silêncio, e alguma coisa no rosto se fechou', 'virou o rosto para o outro lado', 'cruzou os braços e não olhou mais para ele'], positiva: ['ficou em silêncio um instante, e o rosto se desfez um pouco', 'baixou os olhos, sem saber o que fazer com aquilo', 'demorou a responder, mas não desviou o olhar'], medo: ['deu meio passo para trás sem perceber', 'engoliu em seco e não disse nada'] };
    const CONSEQ_NEG = ['Pelo resto do dia, {O} quase não falou com {F}.', 'Depois disso, {O} passou a responder {F} só com o necessário.', 'Até a noite, {O} evitou ficar no mesmo cômodo que {F}.'];
    const usoReacao = new Map();
    const dramatizarAto = (ato, de, ouv, cap0) => {
      if (!P[de] || !P[ouv]) return null; const cq = DLG.consequencias(ato); const val = ato === 'ameacar' ? 'medo' : (cq.emocao ?? (cq.relacao?.[1] ?? 0)) < 0 ? 'negativa' : 'positiva';
      const dr = (cont.dramatizacao ||= { dramatizadas: 0, semFala: 0, porAto: {} }); let linha = null;
      // a fala tenta até três realizações do ato (os moldes giram) antes de a cena ficar sem fala; aí volta o caminho silencioso
      for (let tentativa = 0; tentativa < 3 && !linha; tentativa++) { let l = DLG.realizar(ato, ctx.topico); if (!l) break; l = DLG.vozear(l, ato, de, ouv).texto;
        const dic = DLG.dicendi(ato) || 'disse'; const corpo = /[?!]$/.test(l) ? l : l.replace(/\.$/, ''); const [verbo, ...modo] = dic.split(', ');
        if (frase(`— ${corpo} — ${verbo} ${P[de].nome}${modo.length ? ', ' + modo.join(', ') : ''}.`, { tipo: 'fala', quem: de, para: ouv, ato, fonte: 'dramatização: fala', funcao: 'dialogar' }, 'medio')) linha = l; }
      if (!linha) { dr.semFala++; return null; }
      DLG.registrar(ato, de, ouv, linha); let respondeu = false;
      // a fala que fere ou ameaça pede resposta de volta (par adjacente): quem ouviu responde curto antes de a reação aparecer no gesto
      if (val !== 'positiva' && PARES[ato]) { for (const resp of PARES[ato]) { let l2 = DLG.realizar(resp, ctx.topico); if (!l2) continue; l2 = DLG.vozear(l2, resp, ouv, de).texto; const c2 = /[?!]$/.test(l2) ? l2 : l2.replace(/\.$/, ''); const [v2, ...m2] = (DLG.dicendi(resp) || 'respondeu').split(', ');
        if (frase(`— ${c2} — ${v2} ${P[ouv].nome}${m2.length ? ', ' + m2.join(', ') : ''}.`, { tipo: 'fala', quem: ouv, para: de, ato: resp, fonte: 'dramatização: resposta', funcao: 'dialogar' }, 'medio')) { DLG.registrar(resp, ouv, de, l2); dr.respostas = (dr.respostas || 0) + 1; respondeu = true; break; } } }
      // a reação tenta as formas da lista (e uma abertura diferente) até uma passar pelos críticos; se nenhuma passar, conta
      const formas = REACAO[val].filter((fm) => !respondeu || !/respond|resposta/.test(fm)).sort((x, y) => (usoReacao.get(x) || 0) - (usoReacao.get(y) || 0)); let reagiu = false;
      for (const fm of formas) { for (const ab of ['', 'Por um instante, ']) { const nm = ab ? P[ouv].nome : P[ouv].nome; if (frase(`${ab}${nm} ${fm}.`, { tipo: 'acao', quem: ouv, fonte: 'dramatização: reação', funcao: 'representar' }, 'medio')) { reagiu = true; usoReacao.set(fm, (usoReacao.get(fm) || 0) + 1); break; } } if (reagiu) break; }
      if (!reagiu) dr.semReacao = (dr.semReacao || 0) + 1;
      if (val !== 'positiva' && reagiu && !CONSEQ_NEG.map((c) => c.replace('{O}', P[ouv].nome).replace('{F}', P[de].nome)).some((c) => frase(c, { tipo: 'consequencia', quem: ouv, fonte: 'dramatização: consequência' }, 'medio'))) dr.semConsequencia = (dr.semConsequencia || 0) + 1;
      dr.dramatizadas++; dr.porAto[ato] = (dr.porAto[ato] || 0) + 1; (dr.ultimas ||= []).push({ cap: cap0, ato, de: P[de].nome, para: P[ouv].nome, linha }); if (dr.ultimas.length > 12) dr.ultimas.shift();
      return { linha, val };
    };
    const fecharPauta = () => {
      if (!DEC || !PAUTA) return; const Pt = PAUTA; PAUTA = null;
      for (let j = Pt.prox; j < Pt.fatos.length; j++) { const x = Pt.fatos[j]; if (sabe(x.para, x.tupla)) { if (TOM) { dentroDeTentativa++; try { emitir('contar', { agente: x.de, paciente: x.para, fato: x.fato }, { intencao: 'já sabia' }); } finally { dentroDeTentativa--; } } continue; } const nD = DIARIO.length; dentroDeTentativa++; try { ensinar(x.para, x.fato, 'ouviu de ' + P[x.de].nome, x.de); } finally { dentroDeTentativa--; } /* v4.56: o saber fica pendente e é confirmado com a frase que o conta (o leitor vê a frase ligada ao fato) */ const ok = frase(`${escolher(['Antes de se separarem', 'Mais tarde', 'No caminho de volta'], 'pautaQuando')}, ${P[x.de].nome} contou a ${P[x.para].nome} que ${x.fato}.`, { tipo: 'sumario', quem: x.de, fonte: 'pauta da cena', funcao: 'expor' }, 'medio'); DIARIO.length = Math.min(DIARIO.length, nD); /* o saber fica (com ou sem a frase): não há o que desfazer depois */ if (!ok) { ensinar(x.para, x.fato, 'ouviu de ' + P[x.de].nome); NUC.confirmar(); } if (ok) Pt.resumidos++; else Pt.elipticos++; }
      for (const r of Pt.rel) { const ouvinte = r.de === 'G' ? Pt.outro : 'G';
        // v4.95 · P08-C-02 (seção 75): o ato que fere a relação de forma importante (|Δ| ≥ 1: acusação, ameaça) é dramatizado (os de afeto só com dramatizarTodos; o A/B só aprovou os que ferem): a fala de quem diz,
        // a reação de quem ouve (a interpretação no gesto) e, se feriu, a consequência no resto do dia; o trivial continua implícito
        const dr = EXP.semDramatizacao || Math.abs(r.delta) < 1 || (!EXP.dramatizarTodos && r.delta > 0 && r.campo !== 'medo') ? null : dramatizarAto(r.ato, r.de, ouvinte, Pt.cap);
        /* a causa na história é o ato (decisão); a fala que o realizou (prosa, outra semente de linguagem) fica ligada na dramatização, para a história não depender da linguagem */
        const causaR = 'conversa: ' + r.ato; mudarRel(ouvinte, r.de, r.campo, r.delta, Pt.cap, causaR); NUC.confirmar();
        if (dr) Object.assign(cont.dramatizacao.ultimas.at(-1), { campo: r.campo, delta: r.delta, causa: `${causaR} · fala: "${dr.linha.slice(0, 50)}"`, emocao: dr.val }); const em = DLG.consequencias(r.ato).emocao; if (em) AF.sentir({ quem: ouvinte, desej: em, importancia: 0.35, causador: r.de, cap: Pt.cap, causa: 'o que ' + P[r.de].nome + ' disse' }); }
      cont.pautaFatos = (cont.pautaFatos || 0) + Pt.fatos.length; cont.pautaDitos = (cont.pautaDitos || 0) + Pt.ditos; cont.pautaResumidos = (cont.pautaResumidos || 0) + Pt.resumidos; cont.pautaElipticos = (cont.pautaElipticos || 0) + Pt.elipticos;
    };
    const fecharRoteiro = () => {
      if (DEC && !dentroDeTentativa) MW.confirmarCandidato?.(); // v4.56: o que ficou no diário do mundo já está no texto aceito; a cena fecha a transação (e o checkpoint não leva desfazer pendente)
      fecharPauta();
      if (!DEC || !ROT) return; const R = ROT;
      for (let t = 0; t < 3 && R.prox < R.acoes.length; t++) { const a = R.acoes[R.prox]; const antes = R.prox; ROT = R; G.definirPosse(ctx.donos, P[a.quem].nome); tentar(() => { const v = G.vp(local.amb, 'pp'); const t = v && (G.oracaoDe(P[a.quem].nome, v) || `${P[a.quem].nome} ${v.texto}.`); return !!v && frase(t, { tipo: 'acao', quem: a.quem, funcao: 'representar', fonte: 'roteiro da cena', sintaxe: 'oração simples' }, 'medio'); }); if (R.prox === antes) break; if (roteiroLog.length && roteiroLog[roteiroLog.length - 1].modo === 'cena' && roteiroLog[roteiroLog.length - 1].indice === antes) roteiroLog[roteiroLog.length - 1].modo = 'fecho'; }
      while (R.prox < R.acoes.length) { const a = R.acoes[R.prox++]; const i = G.instancia(a.n, false); const qn = P[a.quem]?.nome ?? a.quem; const t0 = NUC.totalEventos(); if (MW.efeitoVerboValidado(a.v.inf, i, qn) !== false) { NUC.confirmar(); MW.confirmarCandidato?.(); } else MW.desfazerCandidato?.(); /* v4.56: a ação elíptica fecha a sua transação no mundo também (senão uma frase recusada depois a desfaria) */ if (NUC.totalEventos() > t0) { R.elipticas++; roteiroLog.push(itemRoteiro(R, R.prox - 1, 'eliptica')); cont.roteiroElipticas = (cont.roteiroElipticas || 0) + 1; if (ctx.donos) { if (PEGA_PROSA.has(a.v.inf)) ctx.donos[a.n.s] = qn; else if (SOLTA_PROSA.has(a.v.inf)) delete ctx.donos[a.n.s]; } } else { R.puladas++; roteiroLog.push(itemRoteiro(R, R.prox - 1, 'pulada')); } }
      // conferência: cada ação dada como contada tem o seu evento no núcleo; a que se perdeu (texto descartado depois de
      // planejada) acontece agora, sem frase — o roteiro se cumpre inteiro, qualquer que seja a forma de dizer
      { const nm = (e) => `${e.tipo}:${NUC.entidadePorId?.(e.papeis?.objeto)?.nome ?? ''}`; const vistos = (NUC.eventosDoCapitulo?.(R.cap) || []).filter((e) => e.instante.cena === R.cena && verboDoMundo(e.fonte || '')).map(nm);
        for (const it of roteiroLog.filter((x) => x.cap === R.cap && x.cena === R.cena && (x.modo === 'cena' || x.modo === 'fecho'))) { const k0 = vistos.indexOf(`${it.evento}:${it.objeto}`); if (k0 >= 0) { vistos.splice(k0, 1); continue; }
          const a = R.acoes[it.indice]; const qn = P[a.quem]?.nome ?? a.quem; const t0 = NUC.totalEventos(); if (MW.efeitoVerboValidado(a.v.inf, G.instancia(a.n, false), qn) !== false) NUC.confirmar(); if (NUC.totalEventos() > t0) { it.modo = 'eliptica'; R.elipticas++; } else { it.modo = 'pulada'; R.puladas++; } } } // pulada: o mundo não tinha como (objeto sem lugar, estado impossível)
      cont.roteiroAcoes = (cont.roteiroAcoes || 0) + R.acoes.length; cont.roteiroPuladas = (cont.roteiroPuladas || 0) + R.puladas; ROT = null;
    };
    if (EXP.eventoAntes) {
      if (!EXP.planoVerboFixo) HOOKS_PROSA.operadorDoVerbo = (inf) => verboDoMundo(inf)?.mundo?.evento || null;
      HOOKS_PROSA.acaoDoSlot = (quem) => {
        if (DEC && SLOT && !SLOT.planos[SLOT.uso] && ROT) { // a próxima ação do roteiro, se é deste personagem
          const j = SLOT.rotProx ?? ROT.prox; const a = ROT.acoes[j]; if (!a || (P[a.quem]?.nome ?? a.quem) !== quem) return null;
          const i = G.instancia(a.n, false); if (MW.efeitoVerboValidado(a.v.inf, i, quem) === false) { roteiroLog.push(itemRoteiro(ROT, j, 'pulada')); ROT.prox++; ROT.puladas++; return null; }
          const p = { v: a.v, n: a.n, i, quem, tentativa: SLOT.tentativa, roteiro: j }; SLOT.planos[SLOT.uso++] = p; SLOT.plano = p; SLOT.usado = true; SLOT.rotProx = j + 1;
          if (ctx.donos && quem) { if (PEGA_PROSA.has(a.v.inf)) { SLOT.donos.push([a.n.s, quem]); ctx.donos[a.n.s] = quem; } else if (SOLTA_PROSA.has(a.v.inf)) { SLOT.donos.push([a.n.s, null]); delete ctx.donos[a.n.s]; } }
          cont.planejados = (cont.planejados || 0) + 1; return p;
        }
        if (EXP.planoPorUso && SLOT) { const p = SLOT.planos[SLOT.uso]; if (!p || p.quem !== quem) return null; if (EXP.planoTransacional && p.tentativa !== SLOT.tentativa) { if (MW.efeitoVerboValidado(p.v.inf, p.i, quem) === false) return null; p.tentativa = SLOT.tentativa; } SLOT.uso++; SLOT.usado = true; return p; }
        if (!SLOT?.plano || SLOT.plano.quem !== quem) return null;
        // plano transacional: o evento foi validado antes do texto e só é confirmado com a frase; numa nova tentativa (a anterior
        // foi descartada), o mesmo evento é emitido de novo — a ação não muda, só a forma de contá-la
        if (EXP.planoTransacional && SLOT.plano.tentativa !== SLOT.tentativa) { const { v, i } = SLOT.plano; if (MW.efeitoVerboValidado(v.inf, i, quem) === false) return null; SLOT.plano.tentativa = SLOT.tentativa; }
        SLOT.usado = true; return SLOT.plano;
      };
      HOOKS_PROSA.planejarAcao = (v, n, i, quem) => {
        if (DEC && verboDoMundo(v.inf)) return false; // com roteiro, ação do mundo só a do roteiro
        if (EXP.planoPorUso && SLOT && !SLOT.planos[SLOT.uso] && i && verboDoMundo(v.inf) && MW.efeitoVerboPlanejado) {
          // v4.44 · P03-G-04: um plano por ação da frase — a 2ª oração de uma frase composta planeja a sua própria ação
          // (antes ela repetia o plano da 1ª, com o mesmo objeto, e a diversidade caía nas obras longas)
          const r = EXP.planoTransacional ? MW.efeitoVerboValidado(v.inf, i, quem) : comoPlano(() => MW.efeitoVerboPlanejado(v.inf, i, quem)).r; if (r === false) return false;
          const p = { v, n, i, quem, tentativa: SLOT.tentativa }; SLOT.planos[SLOT.uso++] = p; SLOT.plano = p; SLOT.usado = true; if (PEGA_PROSA.has(v.inf)) SLOT.donos.push([n.s, quem]); else if (SOLTA_PROSA.has(v.inf)) SLOT.donos.push([n.s, null]);
          cont.planejados = (cont.planejados || 0) + 1; return true;
        }
        // v4.44 · P03-G-01: frase montada fora de uma tentativa (sem slot) também planeja: o núcleo valida a ação antes do
        // texto, em transação, e ela é confirmada com a frase (ou descartada com ela)
        if (EXP.planoPorUso && !SLOT && EXP.planoTransacional && i && verboDoMundo(v.inf) && MW.efeitoVerboValidado) {
          if (MW.efeitoVerboValidado(v.inf, i, quem) === false) return false;
          if (ctx.donos && quem && (PEGA_PROSA.has(v.inf) || SOLTA_PROSA.has(v.inf))) { const s0 = n.s, antes = ctx.donos[s0]; MW.registrarDesfazer?.(() => { if (antes === undefined) delete ctx.donos[s0]; else ctx.donos[s0] = antes; }); }
          AVULSO.n++; cont.planejados = (cont.planejados || 0) + 1; return true;
        }
        if (EXP.planoPorUso) return undefined;
        if (!SLOT || SLOT.plano || !i || !verboDoMundo(v.inf) || !MW.efeitoVerboPlanejado) return undefined;
        const r = EXP.planoTransacional ? MW.efeitoVerboValidado(v.inf, i, quem) : comoPlano(() => MW.efeitoVerboPlanejado(v.inf, i, quem)).r; if (r === false) return false;
        SLOT.plano = { v, n, i, quem, tentativa: SLOT.tentativa }; SLOT.usado = true; if (PEGA_PROSA.has(v.inf)) SLOT.donos.push([n.s, quem]); else if (SOLTA_PROSA.has(v.inf)) SLOT.donos.push([n.s, null]);
        cont.planejados = (cont.planejados || 0) + 1; return true;
      };
    }
    const fecharSlot = (ok) => {
      const S = SLOT; SLOT = null; if (ok && S && PAUTA && S.pautaJ != null) { const x = PAUTA.fatos[S.pautaJ]; if (x && sabe(x.para, x.tupla)) { PAUTA.ditos++; if (S.pautaJ === PAUTA.prox) while (PAUTA.prox < PAUTA.fatos.length && sabe(PAUTA.fatos[PAUTA.prox].para, PAUTA.fatos[PAUTA.prox].tupla)) PAUTA.prox++; } }
      if (ok && S && ROT && S.rotProx != null && S.usado) { for (let j = ROT.prox; j < S.rotProx; j++) roteiroLog.push(itemRoteiro(ROT, j, 'cena')); ROT.prox = Math.max(ROT.prox, S.rotProx); } if (S && EXP.planoTransacional && ok && S.usado) { for (const f0 of (EXP.planoPorUso ? frases.slice(S.nf0 ?? frases.length - 1) : [frases[frases.length - 1]])) if (f0 && f0.evOrigem === 'propria') { f0.evOrigem = 'plano'; cont.realizados = (cont.realizados || 0) + f0.ev.length; } }
      if (!S || !S.eventos.length) return;
      const f = frases[frases.length - 1];
      if (ok && S.usado && f) { f.ev = [...S.eventos, ...(f.evOrigem === 'propria' ? f.ev : [])]; f.evOrigem = 'plano'; cont.realizados = (cont.realizados || 0) + S.eventos.length; }
      else { elipticos.push({ cap: c + 1, cena: cenaAtual, eventos: S.eventos, motivo: ok ? 'a frase aceita não usou o plano' : 'nenhuma tentativa aceita' }); cont.elipticos = (cont.elipticos || 0) + S.eventos.length; }
    };
    const tentar = (fazer, n = 9) => {
      if (!EXP.eventoAntes || dentroDeTentativa || SLOT) return tentar0(fazer, n);
      SLOT = { plano: null, planos: [], uso: 0, nf0: frases.length, eventos: [], donos: [], usado: false, fatos: new Set(), rel: false };
      let ok = false; try { ok = tentar0(() => { SLOT.tentativa = (SLOT.tentativa || 0) + 1; SLOT.uso = 0; SLOT.rotProx = null; SLOT.pautaJ = null; if (EXP.planoPorTentativa && SLOT.usado) { SLOT.planos = []; SLOT.cq = null; SLOT.elipticosAntes = (SLOT.elipticosAntes || 0) + 1; SLOT.plano = null; SLOT.rel = false; } SLOT.usado = false; reaplicarPlanoNaPosse(); return fazer(); }, n); } finally { fecharSlot(ok); }
      return ok;
    };
    const tentar0 = (fazer, n = 9) => { const longo = faixaAlvo && faixaAlvo[0] >= 17; for (let k = 0; k < n; k++) { const snap = ctx.donos ? { ...ctx.donos } : null; const relK = EXP.eventoAntes ? Object.keys(P).map((x) => [x, Object.keys(P[x].rel || {})]) : null; /* v4.44: entradas de relação criadas pela tentativa descartada saem com ela */ const c0 = TX_PROSA ? copiarCtx() : null; const d0 = TX_PROSA ? DLG.instantaneo() : null; const p0 = AUD ? pegadas() : null; const nDiario = DIARIO.length; dentroDeTentativa++; let okT; try { okT = fazer(); } finally { dentroDeTentativa--; } if (okT) { if (!dentroDeTentativa) { DIARIO.length = 0; if (!EXP.semTransacaoProsa) { NUC.confirmar(); if (!EXP.semTransacao) MW.confirmarCandidato?.(); } } return true; } if (!EXP.semTransacaoProsa) { while (DIARIO.length > nDiario) DIARIO.pop()(); if (!dentroDeTentativa) { NUC.descartar(); if (!EXP.semTransacao) MW.desfazerCandidato?.(); } } /* v4.7 · BUG-032: mundo e núcleo confirmam e desfazem juntos */ if (c0) restaurarCtx(c0); if (d0) DLG.restaurar(d0); if (relK) for (const [x, ks] of relK) { const r = P[x].rel; if (!r) continue; const ant = new Set(ks); for (const y of Object.keys(r)) if (!ant.has(y) && Object.values(r[y]).every((v) => !v)) delete r[y]; } if (AUD) { const p1 = pegadas(); for (const x of Object.keys(p0)) if (p0[x] !== p1[x]) { AUD[x] = (AUD[x] || 0) + 1; if (x === 'prosa' && opcoes.auditarTransacoes === 'detalhe') { const a0 = JSON.parse(p0[x]), a1 = JSON.parse(p1[x]); for (const kk of new Set([...Object.keys(a0), ...Object.keys(a1)])) if (JSON.stringify(a0[kk]) !== JSON.stringify(a1[kk])) AUD['prosa.' + kk] = (AUD['prosa.' + kk] || 0) + 1; } } AUD.tentativas = (AUD.tentativas || 0) + 1; } if (snap) { for (const x of Object.keys(ctx.donos)) delete ctx.donos[x]; Object.assign(ctx.donos, snap); } if (k === 4) (longo ? reforcarLonga() : sortearFaixa()); if (k === 7) sortearFaixa(); } return false; };
    // ── unidades de texto
    // Fase 6: ação montada pela gramática (sintagmas com traços → coordenação com elipse ou subordinada temporal)
    const agirComposto = (id) => {
      LING.sintaxeTentativas++;
      const p = P[id]; const s0 = ref(id); const v1 = G.vp(local.amb, 'pp', null, ctx.props); if (!v1?.partes) return null;
      const sujeito = /^(ele|ela)$/i.test(s0) ? SX.PRON(3, { g: p.genero }) : SX.SN({ nucleo: s0, g: p.genero, proprio: true });
      const svDe = (pt) => { let obj = pt.obj, meio = pt.meio || ''; const mp = /^(?:(.*?)\s+)?(de|em|a|por)$/.exec(meio); if (mp) { obj = contrairPrep(mp[2], obj); meio = mp[1] || ''; } /* v4.65: "com força" não é "com forç" + "a" */ return SX.sv({ lema: pt.se ? pt.inf + '-se' : pt.inf, compl: { obj: [meio, obj].filter(Boolean).join(' ') }, adjuntos: pt.resto ? [pt.resto] : [] }); };
      try {
        const o1 = SX.ORACAO({ sujeito, sv: svDe(v1.partes) });
        if (rnd() < 0.55) { const v2 = G.vp(local.amb, 'pp', null, ctx.props); if (!v2?.partes || v2.nome === v1.nome) return null; return SX.coordenar([o1, SX.ORACAO({ sujeito, sv: svDe(v2.partes) })]); }
        const a2 = G.ambiente(local.amb, 'pp'); if (!a2) return null;
        return SX.subordinar(o1, { texto: () => a2, sujeito: null, sv: { tempo: 'perfeito' }, tr: {} }, 'temporal', { antes: true });
      } catch { return null; }
    };
    const acao = (id, opts = {}) => tentar(() => {
      if (!EXP.semLinguagem && !opts.classes && longa() && rnd() < 0.3) { if (comMarco(() => { const tc = agirComposto(id); return !!(tc && frase(tc, { tipo: 'acao', quem: id, sintaxe: 'composta (coordenação ou subordinada temporal)' })); })) { LING.sintaxe++; return true; } }
      const s = ref(id);
      if (longa()) { if (comMarco(() => { const a = G.agir(s, local.amb, pparte(), opts); const cx = G.ultimaConstrucao(); const b = rnd() < 0.6 ? G.descrever(local.amb, pparte()) : (id === 'G' ? G.pensar('ele', TEMA_PROP2[ctx.tema] || ctx.tema || 'futuro', pparte()) : G.agir(P[id].genero === 'f' ? 'ela' : 'ele', local.amb, pparte(), opts)); const c3 = muitoLonga() ? (rnd() < 0.5 ? G.descrever(local.amb, pparte()) : G.agir(P[id].genero === 'f' ? 'ela' : 'ele', local.amb, pparte(), opts)) : null; return composta(a, b, 'acao', id, c3, cx ? { sintaxe: cx } : {}); })) return true; }
      { const t = G.agir(s, local.amb, pctx(), opts); const cx = G.ultimaConstrucao(); return frase(t, { tipo: 'acao', quem: id, ...(cx ? { sintaxe: cx } : {}) }); } // v4.65 · BUG-035: a construção da gramática fica na frase
    });
    const acaoLista = (id, lista, chave) => tentar(() => { const s = ref(id); const v = escolher(lista, chave); return frase(`${s} ${v}${rnd() < 0.4 ? ', ' + escolher(MODO2, 'modo2') : ''}.`, { tipo: 'acao', quem: id }); }, 3);
    // transições de objetivos (concluído, suspenso, alterado, promessa vencida…) viram frases e ficam no registro
    const narrarObjetivos = () => { for (const { texto, t } of E.narrarPendentes()) { if (frase(texto, { tipo: 'nucleo', quem: t.dono, objetivo: true, transicao: t.para }, true)) { registro.push({ capitulo: c + 1, entidade: P[t.dono]?.nome || t.dono, componente: `objetivo (${t.escala}${t.tipo !== 'objetivo' ? ', ' + t.tipo : ''})`, antes: t.de, depois: t.para, causa: `${t.descricao} — ${t.causa}` }); reagirTransicao(t); } } };
    // a mudança de estado de um objetivo também é um evento avaliado (OCC): concluir alegra, frustrar decepciona,
    // o plano do inimigo ficar impossível alivia; a necessidade cumprida traz a autorrevelação (N4)
    const reagirTransicao = (t) => {
      const doG = t.dono === 'G'; const imp = { curto: 0.4, medio: 0.75, longo: 1 }[t.escala] || 0.6;
      if (doG && t.chave === 'confiar' && t.para === 'concluido') { MOT.crencaMuda('G', -10); frase(MOT.revelacao('G', ref('G')), { tipo: 'interior', quem: 'G', gatilho: true, pensamento: 'revelacao' }, true); }
      if (doG && t.para === 'concluido') reagir('G', { desej: 0.8, importancia: imp, causador: 'self', origem: 'objetivo' }, { chance: 0.7 });
      else if (doG && ['frustrado', 'abandonado', 'impossivel'].includes(t.para)) reagir('G', { desej: -0.7, importancia: imp, causador: 'mundo', controle: 0.3, origem: 'objetivo' }, { chance: 0.7 });
      else if (!doG && ['impossivel', 'frustrado'].includes(t.para) && ['A2', 'A', 'X'].includes(t.dono)) { AF.sentir({ quem: t.dono, desej: -0.8, importancia: imp, causador: 'G', controle: 0.4, cap: c + 1, causa: t.descricao }); reagir('G', { desej: 0.6, importancia: imp, confirma: false, origem: 'objetivo' }, { chance: 0.6 }); }
      else if (t.tipo === 'promessa' && t.para === 'frustrado') reagir('G', { desej: -0.6, importancia: 0.6, causador: 'self', justo: -0.6, origem: 'promessa' }, { chance: 0.8 });
    };
    // figurantes: gente do lugar que passa (dá vida à cena e varia o sujeito)
    // ── Parte 23: emoção com causa, pensamento com gatilho, eco emocional, lembrança com gatilho, corpo ferido
    // K3: ninguém fala do que não sabe. O protagonista sabe o que viveu; os antagonistas, o que é deles;
    // os outros só depois de estar na cena em que aconteceu ou de ouvir alguém contar
    const sabe = (id, f) => id === 'G' || ['A2', 'A', 'X'].includes(id) || !!saberes[f[1]]?.has(id);
    const ensinar = (id, nome, como = 'ouviu', de = null) => { if (TOM && de && P[de]) emitir('contar', { agente: de, paciente: id, fato: nome }, { intencao: como }); else emitir('saber', { agente: id, fato: nome }, { intencao: como }); const tinha = saberes[nome]?.has(id); (saberes[nome] ||= new Set()).add(id); const k = (cont.comoSoube[nome] ||= {}); const n = P[id]?.nome || id; const novo = !k[n]; if (novo) k[n] = { como, dia: REL.dia, cap: c + 1 }; anotar(() => { if (!tinha) saberes[nome]?.delete(id); if (novo) delete k[n]; }); };
    const fatoPara = (id) => { const f = E.falaDeFato(id); if (!f) return null; if (sabe(id, f)) return f; ctx.barradosK3 = (ctx.barradosK3 || 0) + 1; barradosK3++; return null; };
    const reagir = (quem, ev, { modo = null, causa = null, chance = 1 } = {}) => {
      const d = AF.sentir({ ...ev, quem, cap: c + 1 });
      if (!d || rnd() > chance) return d;
      tentar(() => { const S = ref(quem); const f = AF.frase(quem, d, S, { causa, modo }); return f && frase(f.texto, { tipo: 'emocao', quem, emocao: d.e, valencia: EMOCOES[d.e].pad[0], modo: f.modo, causa: ev.origem || 'evento' }, 'medio'); }, 4)
        || tentar(() => { const S = ref(quem); const f = AF.frase(quem, d, S, { causa, modo }); return f && frase(f.texto, { tipo: 'emocao', quem, emocao: d.e, valencia: EMOCOES[d.e].pad[0], modo: f.modo, causa: ev.origem || 'evento' }, true); }, 3);
      return d;
    };
    const pensarComCausa = (d, resultado, g) => {
      let tipoP = AF.tipoDePensamento(d, resultado, !!ctx.outro);
      if (!tipoP) return false;
      const ser = g ? MOT.serDe(g) : null;
      if ((tipoP === 'serAmeacado' || tipoP === 'serReforcado') && !ser) tipoP = tipoP === 'serAmeacado' ? 'ruminar' : 'planejar';
      if (tipoP === 'lerOutro' && ctx.outro && rnd() < 0.4) { const t = MOT.lerFerida(ctx.outro, ref('G'), P[ctx.outro].nome); if (t && frase(t, { tipo: 'interior', quem: 'G', gatilho: true, pensamento: 'lerOutro' }, 'medio')) return true; }
      return tentar(() => frase(AF.pensamento(tipoP, { S: ref('G'), X: ser?.descricao || '', D: g?.descricao || '', O: ctx.outro ? P[ctx.outro].nome : '' }), { tipo: 'interior', quem: 'G', gatilho: true, pensamento: tipoP }, 'medio'), 3);
    };
    const ecoEmocional = () => tentar(() => { const e = AF.eco('G', ref('G')); return e && frase(e.texto, { tipo: 'emocao', quem: 'G', emocao: e.e, valencia: EMOCOES[e.e].pad[0], modo: 'eco', causa: 'eco' }); }, 3);
    const lembrar = () => tentar(() => { const ns = G.nomesDe(local.amb).filter((n) => n.cl.some((x) => ['peq', 'mini', 'pap', 'cer', 'tec', 'com', 'vid', 'met'].includes(x)) && !n.cl.some((x) => ['fixo', 'pis', 'pass', 'agua', 'abr'].includes(x))); if (!ns.length) return false; const n = escolher(ns, 'lembN'); const va = escolher(VIDA2.acoes, 'va'), vq = escolher(VIDA2.quando, 'vq'); const t = escolher([`${cap(G.sn(n, { adj: 0 }))} lembrou ${ref('G')} de ${va} ${vq}, e por um instante a outra vida ficou mais perto que esta.`, `Bastou olhar ${contrair('para ' + G.sn(n, { adj: 0 }))} para ${ref('G')} voltar, sem querer, ao tempo em que costumava ${va} ${vq}.`], 'lembT'); if (frase(t, { tipo: 'interior', quem: 'G', gatilho: true, pensamento: 'lembrar', lembranca: true })) { OB.gatilho('lembranca', c + 1, ctx.cena); return true; } return false; }, 3);
    const doerFerido = () => P.G.ferido && frase(escolher(DOR_FERIDO, 'dorF'), { tipo: 'interior', quem: 'G', corpo: true }, 'medio');
    // R3: cena do ponto de vista de um aliado, com o plano dele (trama paralela)
    const cenaParalela = () => {
      const r = SG.resolverParalela(c + 1);
      if (!r) { encher(() => { rnd() < 0.5 ? pensar('meta') : sentir(); }, 20); return; }
      const id = r.id; ctx.outro = null; ctx.ultimo = null;
      frase(r.textos[0], { tipo: 'orientacao', quem: id, paralela: true, objetivo: true }, true);
      const fim = meta; meta = palavras + (fim - palavras) * 0.5;
      encher(() => { const r0 = rnd(); if (r0 < 0.6) acao(id); else if (r0 < 0.8) figurante(); else sentir(); }, 30);
      for (const t of r.textos.slice(1)) frase(t, { tipo: 'nucleo', quem: id, paralela: true, objetivo: true, resultado: r.resultado }, true);
      reagir(id, { desej: { sim: 0.8, simMas: 0.35, nao: -0.55, naoEPior: -0.9 }[r.resultado], importancia: 0.7, causador: 'self', origem: 'paralela' }, { modo: 'mostrada', chance: 0.8 });
      registro.push({ capitulo: c + 1, entidade: r.focal, componente: 'trama paralela', antes: null, depois: { sim: 'sim', simMas: 'sim, mas', nao: 'não', naoEPior: 'não, e pior' }[r.resultado], causa: r.textos[1]?.slice(0, 120) });
      narrarObjetivos();
      meta = fim; encher(() => { rnd() < 0.6 ? acao(id) : sentir(); }, 20);
    };
    const figurante = () => tentar(() => { const f = figuranteDe(escolher(FIGURANTES[local.amb[0]] || ['alguém'], 'fig' + local.amb[0])); G.definirPosse(ctx.donos, f); ctx.ultimo = null; return frase(G.agir(f, local.amb, pctx()), { tipo: 'acao', quem: 'figurante' }); }, 4);
    // v4.60 · BUG-025: a descrição tem finalidade decidida antes do texto (seção 78), e o detalhe segue a finalidade; sem
    // finalidade, a cena não descreve (experimento.descricaoLivre volta ao modo anterior)
    const TENSAS = new Set(['luta', 'ameaca', 'segredo', 'investigacao', 'politica']); const ctxAnterior = { tipo: null };
    const finalidadeDescricao = () => {
      if (EXP.descricaoLivre) return { finalidade: null };
      const d = (ctx.descr ||= { n: 0, hora: null, clima: null, emo: false, objs: new Set(), q: {} }); const sit = MW.sit; const q = (k, max) => (d.q[k] || 0) < max;
      if (d.n === 0) return { finalidade: 'atmosfera', q: 'atmosfera' };
      if (d.hora !== sit.hora || d.clima !== sit.clima) return { finalidade: 'mudança ambiental', foco: { so: 'luz' } };
      const dom = AF.dominante?.('G', 3); if (dom && !d.emo && !(EXPR.finSem || []).includes('estado emocional')) return { finalidade: 'estado emocional', emo: true, foco: { so: 'luz' }, valencia: EMOCOES[dom.e]?.pad?.[0] ?? 0 };
      const pl = (ctx.props || []).map((x) => NOMES_PROSA.find((n) => n.s === x)).filter((n) => n && !d.objs.has(n.s));
      const imp = pl.find((n) => MW.lugares.get(local.nome)?.inv.get(n.s)?.plantado) || (EXPR.importanciaRoteiro ? (ROT?.acoes || []).map((a) => a.n).find((n) => n && !d.objs.has(n.s)) : null); /* v4.60: importância é do que a história marcou (plantado); o objeto do roteiro já aparece na ação */
      if (imp && !(EXPR.finSem || []).includes('importância')) return { finalidade: 'importância', foco: { so: 'objeto', n: imp } };
      if (ctx.tipo === 'investigacao' && NI.misterios.some((m) => !m.revelacaoFinal) && pl.length) return { finalidade: 'pista', foco: { so: 'objeto', n: pl[0] } };
      // as de cota: percepção (o que o protagonista ouve ou sente, alternando), contraste (a cena muda de clima em relação à
      // anterior), tema (o detalhe que acompanha o assunto da cena), atmosfera (um respiro no meio da cena)
      if (q('percepção', EXPR.cotaPercepcao ?? 0)) return { finalidade: 'percepção', foco: { so: (d.q['percepção'] || 0) % 2 ? 'som' : 'luz' }, q: 'percepção' };
      if (q('contraste', 1) && ctxAnterior.tipo && (TENSAS.has(ctxAnterior.tipo) !== TENSAS.has(ctx.tipo))) return { finalidade: 'contraste', q: 'contraste' };
      if (q('tema', 1) && ctx.tema) return { finalidade: 'tema', q: 'tema' };
      if (q('atmosfera', EXPR.cotaAtmosfera ?? 3)) return { finalidade: 'atmosfera', q: 'atmosfera' };
      if (!EXPR.semPercepcaoLivre) { const k = d.q.livre = (d.q.livre || 0) + 1; const so = EXPR.percepcaoComFoco ? [null, 'som', null, 'luz'][k % 4] : null; return { finalidade: 'percepção', ...(so ? { foco: { so } } : {}) }; } // o que o protagonista percebe do lugar (seção 78: percepção e focalização), alternando o sentido
      return null;
    };
    const sentir = () => tentar(() => {
      const fin0 = finalidadeDescricao(); const fin = fin0 && EXPR.finSoRotulo ? { finalidade: fin0.finalidade } : fin0; if (!fin) { cont.descricoesSemFinalidade = (cont.descricoesSemFinalidade || 0) + 1; return false; }
      const marcarFin = (ok) => { if (ok && fin.finalidade) { const d = ctx.descr; d.n++; d.hora = MW.sit.hora; d.clima = MW.sit.clima; if (fin.emo) d.emo = true; if (fin.foco?.n) d.objs.add(fin.foco.n.s); if (fin.q) d.q[fin.q] = (d.q[fin.q] || 0) + 1; const f = frases[frases.length - 1]; if (f && f.tipo === 'descricao') f.finalidade = fin.finalidade; (cont.finalidades ||= {})[fin.finalidade] = (cont.finalidades[fin.finalidade] || 0) + 1; } return ok; };
      if (fin.emo && EXPR.emocaoComOracao) { // (opcional: no A/B, a oração acrescentada piorou) o lugar visto pela emoção: o detalhe de luz, e o que ele parece a quem sente
        const b = G.descrever(local.amb, pctx(), fin.foco); if (!b) return false;
        const fim = fin.valencia < 0 ? escolher(['ou era ele que via tudo mais escuro', 'e tudo parecia mais apertado do que era', 'e até isso parecia pesar', 'e o lugar parecia mais longe de tudo'], 'emoNeg') : escolher(['e por um momento tudo pareceu mais leve', 'e até aquilo parecia bonito', 'e o lugar parecia mais claro do que era'], 'emoPos');
        return marcarFin(frase(b.replace(/\.$/, '') + ', ' + fim + '.', { tipo: 'descricao', finalidade: fin.finalidade }));
      }
      if (fin.foco && fin.foco.so !== 'objeto' && longa() && composta(G.descrever(local.amb, pparte(), fin.foco), G.descrever(local.amb, pparte()), 'descricao', undefined, null, { finalidade: fin.finalidade })) return marcarFin(true); // a finalidade abre a frase; o resto do lugar a acompanha
      if (fin.foco) { if (marcarFin(frase(G.descrever(local.amb, pctx(), fin.foco), { tipo: 'descricao', finalidade: fin.finalidade }))) return true;
        if (EXPR.semRecuoPercepcao) return false; fin.finalidade = 'percepção'; fin.foco = null; fin.emo = false; } // v4.60: o detalhe pedido não saiu — fica a percepção do lugar (registrada como tal)
      if (longa() && composta(G.descrever(local.amb, pparte()), G.descrever(local.amb, pparte()), 'descricao', undefined, muitoLonga() ? G.descrever(local.amb, pparte()) : null, fin.finalidade ? { finalidade: fin.finalidade } : {})) return marcarFin(true);
      if (SELECAO && !EXP.semCritica && !EXP.semSelecaoDescricao) { // Fase 7 (opcional, desligada por padrão: no A/B não melhorou): alguns candidatos, escolhido primeiro pelo sentido (assinatura nova), depois pela forma
        const alvoTam = faixaAlvo ? (faixaAlvo[0] + faixaAlvo[1]) / 2 : 14;
        const sel = selecionar(() => G.descrever(local.amb, pctx()), (t) => { const w = toks(t); let sc = 0; const a = assinaturaSem(t, { tipo: 'descricao' }); if (a && DIV.contem(a)) sc -= 3; for (let i = 0; i + 3 <= w.length; i++) sc -= 0.5 * (vistos3.get(w.slice(i, i + 3).join(' ')) || 0); sc -= (comecos.get(w.slice(0, 2).join(' ')) || 0); sc -= Math.abs(w.length - alvoTam) / 6; return sc; }, { complexidade: longa() ? 0.5 : 0.2, min: 2, max: Math.min(6, LIM.candidatos) });
        if (sel.gerados) { CRIT.candidatos.decisoes++; CRIT.candidatos.gerados += sel.gerados; }
        if (sel.melhor && sel.nota < -2.5) { CRIT.candidatos.descartadas = (CRIT.candidatos.descartadas || 0) + 1; return false; } // nenhum candidato acrescenta: melhor não descrever
        return marcarFin(sel.melhor ? frase(sel.melhor, { tipo: 'descricao', ...(fin.finalidade ? { finalidade: fin.finalidade } : {}) }) : false);
      }
      return marcarFin(frase(G.descrever(local.amb, pctx()), { tipo: 'descricao', ...(fin.finalidade ? { finalidade: fin.finalidade } : {}) }));
    });
    const pensar = (tema) => tentar(() => {
      const dm = AF.dominante('G', 2.5);
      if (dm && rnd() < 0.2 && pensarComCausa(dm, null, ctx.objCena)) return true;
      // o tema do pensamento vem do estado: a emoção viva ou o objetivo da cena (gatilho); sorteio só sem nenhum dos dois
      const dm2 = AF.dominante('G', 1.2); let gat = null;
      if (dm2) { tema = { medo: 'medo', raiva: 'poder', frustracao: 'poder', tristeza: 'identidade', decepcao: 'identidade', vergonha: 'identidade', culpa: 'identidade', alegria: 'determinacao', orgulho: 'determinacao', determinacao: 'determinacao', esperanca: 'meta', alivio: 'meta' }[dm2.e] || tema; gat = 'emocao'; }
      else if (ctx.objCena) { const sr = MOT.serDe(ctx.objCena); if (sr) { tema = { 'ser:forte': 'poder', 'ser:livre': 'meta', 'ser:proteger': 'identidade' }[sr.chave] || tema; gat = 'objetivo'; } }
      const s = ref('G');
      // pensamento sobre um objetivo ou fato vivo (D1) em metade das vezes
      const fato = rnd() < 0.5 ? E.falaDeFato() : null;
      if (fato) { const t = G.pensar(s, 'futuro', { ...pctx(), topicoObj: fato }); if (t && frase(t, { tipo: 'interior', quem: 'G', objetivo: true })) return true; }
      if (longa() && composta(G.pensar(s, TEMA_PROP2[tema] || tema, pparte()), rnd() < 0.5 ? G.agir('ele', local.amb, pparte()) : G.descrever(local.amb, pparte()), 'interior', 'G', muitoLonga() ? G.descrever(local.amb, pparte()) : null, { gatilho: gat || undefined })) return true;
      return frase(G.pensar(s, TEMA_PROP2[tema] || tema, pctx()), { tipo: 'interior', quem: 'G', gatilho: gat || undefined });
    });
    // I5: uma revelação feita ao protagonista deixa reação (muda o que ele sente ou como vê quem falou)
    // v2.6 · 41: par adjacente — pergunta feita a alguém presente recebe resposta, recusa ou desvio na hora
    const responderPergunta = (de, para) => {
      cont.perguntas = (cont.perguntas || 0) + 1;
      if (EXP.semParesAdjacentes || !para || !P[para] || para === de || para === 'inimigo' || P[para].vivo === false) { cont.perguntasSemDestino = (cont.perguntasSemDestino || 0) + 1; return; }
      // Fase 4: a personalidade decide o primeiro movimento (quem é fechado recusa, quem é pouco honesto desvia)
      const tend = EXP.semAgentes ? 'responder' : AG.tendenciaResposta(para, de); cont.tendencias = cont.tendencias || {}; cont.tendencias[tend] = (cont.tendencias[tend] || 0) + 1;
      if (!EXP.semLinguagem) { const d = DLG.decidir(para, de, 'responder'); const alvo = ['responder', 'recusar', 'desviar', 'mentir', 'interromper', 'admitir'].includes(d.ato) ? d.ato : 'responder'; if (falar0(para, alvo, de, true) || falar0(para, 'responder', de, true)) { cont.paresAdjacentes = (cont.paresAdjacentes || 0) + 1; return; } }
      else if (tend !== 'desviar' && (tend === 'recusar' ? falar0(para, 'recusar', de) || falar0(para, 'responder', de) : falar0(para, 'responder', de) || falar0(para, 'recusar', de))) { cont.paresAdjacentes = (cont.paresAdjacentes || 0) + 1; return; }
      if (frase(`${P[para].nome} ${escolher(['não respondeu de imediato e desviou os olhos', 'deixou a pergunta no ar por um instante', 'fingiu não ter ouvido a pergunta', 'respondeu só com um gesto vago'], 'desvio')}.`, { tipo: 'acao', quem: para, funcao: 'representar', fonte: 'desvio de pergunta' }, true)) cont.paresAdjacentes = (cont.paresAdjacentes || 0) + 1;
    };
    const falar = (id, ato0, com) => { const ok = falar0(id, ato0, com); if (ok && (ato0 === 'perguntar' || /\?\s*(—|$)/.test(ultimaFala || ''))) responderPergunta(id, com); if (ok && ato0 === 'revelar' && com === 'G' && !EXP.semRede && rnd() < 0.5) frase(RD.reacao(ref('G'), c + 1, 'o que ' + P[id].nome + ' revelou'), { tipo: 'interior', quem: 'G', reacao: true, funcao: 'interiorizar' }, 'medio'); return ok; };
    const foraDaCena = (x) => x && x !== 'G' && P[x] && ctx.cena && ctx.cena !== 'abertura' && !MW.sit.presentes.includes(x);
    const falar0 = (id, ato0, com, forcado = false) => (DEC && (foraDaCena(id) || foraDaCena(com)) ? false : falar1(id, ato0, com, forcado)); // v4.55: com decisaoSeparada, ninguém fala com quem não está na cena
    const falar1 = (id, ato0, com, forcado = false) => tentar(() => {
      // Fase 6: o gerenciador de conversa decide o ato (par adjacente, situação) e a voz realiza a fala
      if (!EXP.semLinguagem && com && P[com] && !DLG.atual) DLG.abrir({ participantes: [id, com], assunto: ctx.topico, lugar: local.nome, cap: c + 1 });
      const dec = EXP.semLinguagem ? null : forcado ? { ato: DO_ANTIGO[ato0] || ato0 } : DLG.decidir(id, com, ato0);
      const ato22 = dec?.ato || null;
      const ato = ato22 ? (PELA_PROSA[ato22] || ato22) : ATO[ato0] || ato0;
      if (!ctx.topico || ctx.linhasTopico++ > 4 + Math.floor(rnd() * 4)) { ctx.topico = G.assunto(ctx.tema || 'amizade'); ctx.linhasTopico = 0; }
      // o mesmo fato vale para a troca inteira (pergunta → resposta → réplica): só muda quando começa uma troca nova
      const prevF = frases[frases.length - 1];
      const trocaEmCurso = prevF?.tipo === 'fala' && prevF.quem !== id && !ctx.novaTroca;
      if (!trocaEmCurso || (['A2', 'A', 'X'].includes(id) && ctx.fatoAtual && E.falaDeFato(id)?.[1] !== ctx.fatoAtual[1]) || (ctx.fatoAtual && !sabe(id, ctx.fatoAtual))) { ctx.fatoAtual = rnd() < 0.6 ? fatoPara(id) : null; ctx.novaTroca = false; }
      const pautaJ = DEC && PAUTA ? PAUTA.fatos.findIndex((x, j) => j >= PAUTA.prox && x.de === id && x.para === com && !sabe(com, x.tupla)) : -1;
      const fato = DEC ? (pautaJ >= 0 ? PAUTA.fatos[pautaJ].tupla : null) : ctx.fatoAtual; // v4.52: com pauta, a fala só transmite o que a pauta manda
      // v4.56: o assunto da fala pode ser um fato que os dois já sabem (não ensina nada, não vira evento); só o que a pauta manda é transmitido
      const assunto = fato || (DEC && !EXPR.semAssuntoSabido && ctx.fatoAtual && com && P[com] && sabe(com, ctx.fatoAtual) && sabe(id, ctx.fatoAtual) ? ctx.fatoAtual : null);
      // v4.26 · P03-G-01: o que a fala transmite (quem passa a saber) e o que ela muda na relação são decididos e confirmados
      // no núcleo antes da linha; a linha só realiza. Se nenhuma tentativa der certo, o evento fica elíptico.
      let cqPlano = null;
      if (EXP.eventoAntes && SLOT && !EXP.semPlanoNaFala && EXP.planoTransacional) {
        // plano transacional: o que a fala transmite e muda é emitido (validado) antes da linha e confirmado com a frase
        if (fato && com) { ensinar(com, fato[1], 'ouviu de ' + P[id].nome, id); SLOT.usado = true; if (DEC && pautaJ >= 0) SLOT.pautaJ = pautaJ; }
        if (ato22 && com && P[com] && !DEC) { if (!SLOT.cq || SLOT.cq.ato !== ato22) SLOT.cq = { ato: ato22, ...DLG.consequencias(ato22) }; cqPlano = SLOT.cq; if (cqPlano.relacao) { mudarRel(com, id, cqPlano.relacao[0], cqPlano.relacao[1], c + 1, 'fala: ' + ato22); SLOT.usado = true; } }
      } else if (EXP.eventoAntes && SLOT && !EXP.semPlanoNaFala) {
        if (fato && com && !SLOT.fatos.has(com + '|' + fato[1])) { comoPlano(() => ensinar(com, fato[1], 'ouviu de ' + P[id].nome, id)); SLOT.fatos.add(com + '|' + fato[1]); }
        if (fato && com) SLOT.usado = true;
        if (ato22 && com && P[com] && !SLOT.rel) { cqPlano = DLG.consequencias(ato22); SLOT.rel = true; if (cqPlano.relacao) { comoPlano(() => mudarRel(com, id, cqPlano.relacao[0], cqPlano.relacao[1], c + 1, 'fala: ' + ato22)); SLOT.usado = true; } }
      }
      const avaliarFala = (t) => { const a = (ultimaFala || '').toLowerCase().match(/[\p{L}]+/gu) || []; const b = t.toLowerCase(); let sc = 0; for (let i = 0; i + 3 <= a.length; i++) if (b.includes(a.slice(i, i + 3).join(' '))) sc -= 3; sc += Math.min(2, Math.abs((t.match(/\S+/g) || []).length - a.length) / 6); return sc; };
      const realizarSel = () => { if (!SELECAO || EXP.semCritica || EXP.semSelecaoFala) return DLG.realizar(ato22, ctx.topico); const sel = selecionar(() => DLG.realizar(ato22, ctx.topico), LM ? (t) => avaliarFala(t) + LM.pontuar(t) : avaliarFala, { complexidade: 0.3, min: 2, max: Math.min(4, LIM.candidatos) }); if (sel.gerados) { CRIT.candidatos.decisoes++; CRIT.candidatos.gerados += sel.gerados; } return sel.melhor; };
      let linha = ato22 && !PELA_PROSA[ato22] ? realizarSel() : G.fala(P[id].voz, ctx.tema || 'amizade', { aceita: (t) => checar(t, false, true), amb: local.amb, topico: ctx.topico, topicoObj: assunto, com: com && P[com] ? P[com].nome : null }, ato);
      let subtexto = null;
      if (ato22 && linha) { const vz = DLG.vozear(linha, ato22, id, com); linha = vz.texto; subtexto = DLG.subtexto(ato22, id, com); }
      const dlg = ato22 ? { ato: ato22, id, com, linha, ...(cqPlano ? { cq: cqPlano } : {}) } : null; // registrado só se a fala entrar no texto (frase0)
      ctx.falaComFato = !!fato;
      if (fato && com && linha && !(EXP.eventoAntes && SLOT && !EXP.semPlanoNaFala)) ensinar(com, fato[1], 'ouviu de ' + P[id].nome, id); // quem ouve passa a saber (K3)
      if (!linha) return false;
      const semPonto = linha.replace(/\.$/, '');
      const nome = P[id].nome;
      const prev = frases[frases.length - 1];
      const r0 = rnd();
      ctx.ultimo = id; ctx.penultimoOutros = [id];
      if (prev?.tipo === 'fala' && prev.quem === com && ctx.falaAnterior === id && r0 < 0.4) { return frase(`— ${linha}`, { tipo: 'fala', quem: id, ato: ato22 || ato, objetivo: ctx.falaComFato, fatoFala: (DEC ? assunto : fato)?.[1] ?? null, dlg }); }
      ctx.falaAnterior = id;
      let dic = (ato22 && DLG.dicendi(ato22)) || escolher(DICENDI2[ato] || ['disse'], 'dic' + ato);
      if (subtexto) dic += ', ' + subtexto.gesto;
      if (r0 < 0.45) return frase(`— ${semPonto} — ${dic} ${nome}.`, { tipo: 'fala', quem: id, ato: ato22 || ato, objetivo: ctx.falaComFato, fatoFala: (DEC ? assunto : fato)?.[1] ?? null, dlg });
      if (r0 < 0.62) { const g = G.vp(local.amb, 'ger', null, ctx.props); return g && frase(`— ${semPonto} — ${dic} ${nome}, ${g.texto}.`, { tipo: 'fala', quem: id, ato: ato22 || ato, objetivo: ctx.falaComFato, fatoFala: (DEC ? assunto : fato)?.[1] ?? null, dlg }); }
      // gesto antes, fala depois (atribuição pela ação)
      const t0 = G.agir(nome, local.amb, pctx()); const cx = t0 ? G.ultimaConstrucao() : null; const ok = frase(t0 || `${nome} ${G.gesto('pp')}.`, { tipo: 'acao', quem: id, ...(cx ? { sintaxe: cx } : {}) });
      if (!ok) return false;
      return frase(`— ${linha}`, { tipo: 'fala', quem: id, ato: ato22 || ato, objetivo: ctx.falaComFato, fatoFala: (DEC ? assunto : fato)?.[1] ?? null, dlg }, true) || true;
    });
    const abrirCena = (k, lugar, tipo) => {
      ctx.ultimo = null; if (!EXP.semLinguagem) DLG.fechar();
      const novoLugar = lugar.nome !== local.nome;
      const anterior = local;
      local = lugar;
      MW.entrar(lugar, { tipoCena: tipo, presentes: ['G'], cap: c + 1 });
      NUC.definirInstante({ cap: c + 1, cena: k, dia: REL.dia, m: REL.m }); cenaAtual = k; sincObjetivos(E.O); MEM.definirTrabalho({ cap: c + 1, cena: k, lugar: lugar.nome, presentes: ['G'], tema: tipo }); ctx.evMover = emitir('mover', { agente: 'G', local: lugar.nome }, { intencao: 'cena de ' + tipo });
      // objetos da cena: 3 a 4 coisas do inventário do lugar que vão voltar ao longo dela
      if (DEC) MW.definirDecisao(true, null);
      const cands = G.nomesDe(lugar.amb, ['peq', 'fixo', 'nat']).filter((n) => EXP.propsLivres || DEC || (MW.lugares.get(lugar.nome)?.inv.has(n.s) || !!MW.lugares.get(lugar.nome)?.frioInv?.ordem.includes(n.s)));
      ctx.fatoAtual = null; ctx.donos ||= {}; ctx.props = []; ctxAnterior.tipo = ctx.tipo ?? null; ctx.descr = null; ctx.tipo = tipo; ctx.resultadoCena = null; ctx.avalPend = null; ctx.objetivoVelho = false; /* v4.60: finalidade das descrições é por cena */ const rP = DEC ? gerador(`${opcoes.semente ?? 'obra'}|props|${c + 1}|${k}`) : null; for (let i = 0; i < 4 && cands.length; i++) { const n = rP ? cands[Math.floor(rP() * cands.length)] : escolher(cands, 'props' + lugar.nome); if (!ctx.props.includes(n.s)) ctx.props.push(n.s); } if (rP) { const pl = cands.filter((n) => { const i0 = MW.lugares.get(lugar.nome)?.inv.get(n.s); return i0?.plantado && !i0.colhido && !i0.estado?.sumiu; }); if (pl.length && rP() < 0.5) { const n = pl[Math.floor(rP() * pl.length)]; if (!ctx.props.includes(n.s)) ctx.props[ctx.props.length ? ctx.props.length - 1 : 0] = n.s; } } /* v4.56: o objeto plantado volta à cena por decisão (e pode ser colhido) */
      if (DEC) { RNGS.mundo.estadoRng = hashSem(`${opcoes.semente ?? 'obra'}|mundo|${c + 1}|${k}`); for (const s0 of ctx.props) { const n0 = cands.find((x) => x.s === s0); if (n0) G.instancia(n0, false); } MW.definirDecisao(true, ctx.props); MW.definirDecisao(true, null); ROT = montarRoteiro(c, k, tipo, lugar, ctx.props); MW.definirDecisao(true, ctx.props); /* v4.62: os objetos do roteiro não dependem de quantas vezes a prosa citou cada um */ for (const a of ROT.acoes) MW.usoDecidido?.(G.instancia(a.n, false)); if (!dentroDeTentativa) MW.confirmarCandidato?.(); /* v4.62: os objetos que a cena instanciou ficam (uma frase recusada depois não os apaga) */ PAUTA = null; }
      ctx.topico = null;
      // T2/T3: a transição sai do relógio (nunca volta no tempo sem dizer que o dia virou); viajar longe gasta tempo
      const virouNaViagem = novoLugar && k > 0 ? REL.viajar(distancia(anterior, lugar)) : false;
      const escQ = GD ? (l, ch) => escolherD(l, ch || 'quando', GD.quando) : escolher;
      const q = virouNaViagem ? escQ(['Na manhã seguinte', 'Numa manhã nublada'], 'qViagem') : EXP.semRelogio ? escQ(QUANDO2, 'quando') : REL.escolher(QUANDO2, escQ, 'quando', GD ? GD.quando : rnd);
      if (!EXP.semRelogio) REL.aplicar(q, c + 1); sincronizarHora();
      const mov = escolher(['foi até', 'voltou para', 'atravessou', 'chegou a', 'seguiu para', 'passou por'], 'mov');
      tentar(() => frase(k === 0 && c === 0 ? `${P.G.nome} acordou ${/^a /.test(lugar.curto) ? 'na' : 'no'} ${lugar.curto.replace(/^(a|o) /, '')}.`
        : novoLugar ? `${q}, ${ref('G')} ${mov} ${lugar.curto}.` : `${q}, ${G.ambiente(lugar.amb, 'pp') || 'nada mudou'}.`, { tipo: 'transicao', cena: tipo }, true), 3);
      // v4.59 · BUG-022: ao chegar, ele guarda o que trouxe (a posse fica no núcleo e segue numa próxima travessia); depois, de vez
      // em quando a cena decide um gesto com um desses pertences (só prosa: olhar, girar, conferir — nada muda no mundo)
      if (PERTENCES.length && c === 0 && k === 0) for (const n of PERTENCES) { const i = G.instancia(n, false); if (i && MW.efeitoVerboValidado('guardar', i, P.G.nome) !== false) { NUC.confirmar(); MW.confirmarCandidato?.(); } else MW.desfazerCandidato?.(); }
      if (PERTENCES.length && !(k === 0 && c === 0) && (GD ? GD.plot() : rnd()) < 0.3) { const n = PERTENCES[Math.floor((GD ? GD.plot() : rnd()) * PERTENCES.length)]; const o = (n.g === 'f' ? 'a ' : 'o ') + n.s; tentar(() => frase(`${ref('G')} ${escolher([`tirou ${o} do bolso e ficou olhando um tempo`, ...(n.cl.includes('mini') ? [`girou ${o} entre os dedos, sem pensar`] : []), `conferiu se ${o} ainda estava ali`, `apertou ${o} no bolso, como quem segura um pedaço de casa`, `pensou em ${o}, a última coisa que tinha vindo com ele`], 'pertence')}.`, { tipo: 'interior', quem: 'G', funcao: 'interiorizar', fonte: 'pertence do viajante' }, 'medio'), 3); }
      ctx.ultimo = 'G'; ctx.penultimoOutros = ['G'];
      sentir();
      if (rnd() < 0.6) sentir();
    };
    // ── cenas
    const lugarPara = (tipo) => {
      const L = U.lugares;
      const por = U.lugaresPorCena;
      const nomes = por[tipo] || L.map((l) => l.nome);
      return L.find((l) => l.nome === (GD ? escolherD(nomes, 'lug' + tipo, GD.lugar) : escolher(nomes, 'lug' + tipo))) || L[0];
    };
    const outroDe = (tipo) => (pc.saga && SG.companhia() && ['conversa', 'pausa', 'alianca', 'treino', 'viagem', 'investigacao'].includes(tipo) && (GD ? GD.outro() : rnd()) < 0.6 ? SG.companhia() : tipo === 'treino' ? 'M' : tipo === 'cura' ? 'B' : tipo === 'politica' || tipo === 'segredo' ? 'X' : tipo === 'alianca' ? (pc.com || 'B2') : ((l) => (GD ? escolherD(l, 'outro', GD.outro) : escolher(l, 'outro')))(['M', 'B', 'B2'].filter((x) => P[x]?.vivo)));
    const alvoCena = alvoPalavras / pc.cenas.length;
    // v4.94 · P08-C-01 (seção 75): duração pela importância. Cada cena vale pelo tipo e por ser a central do capítulo; a importante
    // é mostrada com mais espaço, a trivial é resumida (menos frases), e o total do capítulo se mantém. Experimento (desligado):
    // no A/B, piorou as notas globais e os diálogos
    const importanciaCena = (tp) => Math.min(1, (IMPORTANCIA_TIPO_CENA[tp] ?? 0.4) + (tp === pc.central ? 0.25 : 0));
    const modoCena = (imp) => (imp >= 0.7 ? 'mostrar' : imp < 0.35 ? 'resumir' : 'contar');
    const PESO_MODO = { mostrar: 1.3, contar: 1, resumir: 0.5 };
    const alvoDaCena = (k) => { if (!EXP.duracaoPorImportancia) return alvoCena; const ws = cenas.map((tp) => PESO_MODO[modoCena(importanciaCena(tp))]); const soma = ws.reduce((a, x) => a + x, 0) || 1; return alvoPalavras * ws[k] / soma; };
    let meta = 0;
    // F2: funções com peso > 1 ganham frases extras a cada passo (interiorizar, descrever, representar, expor)
    const extrasDeFuncao = () => {
      const vezes = (w) => { let x = Math.max(0, 2 * (w - 1)), k = 0; while (x > 0) { if (rnd() < Math.min(1, x)) k++; x -= 1; } return k; };
      for (let k = vezes(PESO.interiorizar); k > 0; k--) pensar(escolher(['meta', 'identidade', 'poder', 'medo', 'determinacao'], 'xInt'));
      for (let k = vezes(PESO.descrever); k > 0; k--) sentir();
      for (let k = vezes(PESO.representar); k > 0; k--) acao('G');
      for (let k = vezes(PESO.expor) ? 1 : 0; k > 0; k--) exporAlgo();
    };
    /** F2: sorteio do preenchimento pelos pesos — devolve um r0 na faixa da função escolhida (interior | descrição | ação). */
    const sortearFuncao = (cI = 0.4) => { const wI = cI * PESO.interiorizar, wD = (0.7 - cI) * PESO.descrever, wR = 0.3 * PESO.representar; const x = rnd() * (wI + wD + wR); return x < wI ? cI * (x / wI) : x < wI + wD ? cI + (0.7 - cI) * ((x - wI) / wD) : 0.7 + 0.3 * ((x - wI - wD) / wR); };
    const exporAlgo = () => {
      const tec = (U.tecnicas.G || []).find((x) => !MW.sabe('tec:' + x.nome));
      if (tec) { MW.expor('tec:' + tec.nome); return frase(`${tec.nome.replace(/^./, (x) => x.toUpperCase())} funcionava assim: ${tec.efeito}.`, { tipo: 'exposicao', funcao: 'expor', fonte: 'técnica' }, true); }
      const pres = MW.sit.presentes.find((id) => id !== 'G' && P[id] && !MW.sabe('pessoa:' + id));
      if (pres) { MW.expor('pessoa:' + pres); return frase(exposicaoDe(pres), { tipo: 'exposicao', funcao: 'expor', fonte: 'ficha' }, true); }
      return false;
    };
    const encher = (passo, limite = 90) => { let n = 0, falhas = 0; while (palavras < meta && n++ < limite && falhas < 12) { const antes = palavras; passo(n); extrasDeFuncao(); falhas = palavras === antes ? falhas + 1 : 0; } };
    const conversa = (a, b, atosA, atosB) => { if (!EXP.semLinguagem) { DLG.fechar(); DLG.abrir({ participantes: [a, b], assunto: ctx.topico, lugar: local.nome, cap: c + 1 }); } return conversa0(a, b, atosA, atosB); };
    const conversa0 = (a, b, atosA, atosB) => encher(() => { if (!EXP.semLinguagem && DLG.atual?.encerrada) { acao(rnd() < 0.5 ? a : b); if (rnd() < 0.4) pensar(escolher(['identidade', 'meta'], 'tc')); return; } ctx.emConversa = true; ctx.novaTroca = rnd() < 0.5 || !ctx.fatoAtual; falar(a, escolher(atosA, 'ca' + a), b); if (rnd() < 0.5) acao(b); falar(b, escolher(atosB, 'cb' + b), a); ctx.emConversa = false; if (rnd() < 0.3) pensar(escolher(['identidade', 'meta'], 'tc')); if (rnd() < 0.25) sentir(); });
    const CENA = {
      interior: () => { const temas0 = c === 0 ? ['despertar', 'identidade', 'meta'] : ['meta', 'identidade', 'poder', 'medo', 'determinacao']; const temas = THM && !EXP.semPesoTema ? THM.pesarPensamentos(temas0) : temas0; encher(() => { const tm = escolher(temas, 'tema' + c); THM?.registrarPensamento(tm); pensar(tm); if (rnd() < 0.5) acao('G'); if (rnd() < 0.35) sentir(); if (rnd() < 0.25) figurante(); }); },
      conversa: (o) => { conversa('G', o, ['perguntar', 'brincar', 'provocar', 'confortar', 'prometer'], ['responder', 'comentar', 'perguntar', 'avisar']); if (!ctx.prometeu && (GD ? GD.plot() : rnd()) < 0.3) { ctx.prometeu = true; E.prometer(o, c + 1); narrarObjetivos(); } },
      treino: () => { encher(() => { if (!acaoLista('G', ACOES.treinoG, 'tg')) acao('G', { classes: ['peq', 'fixo'] }); if (rnd() < 0.6) acaoLista('M', ACOES.treinoM, 'tm') || acao('M'); if (rnd() < 0.5) falar('M', escolher(['ordenar', 'avisar', 'perguntar'], 'tM'), 'G'); if (rnd() < 0.3) falar('G', 'brincar', 'M'); if (rnd() < 0.3) pensar('poder'); if (rnd() < 0.3) sentir(); }); P.G.energia = Math.max(20, P.G.energia - 15); },
      percepcao: () => { const t = U.tecnicas.G.find((x) => x.tipo === 'percepcao'); frase(`Com ${t.nome}, ${t.efeito}.`, { tipo: 'acao', quem: 'G' }, true); encher(() => { acao('G', { classes: ['fixo', 'nat', 'ser'] }); pensar(escolher(['poder', 'meta'], 'tp')); sentir(); }); if (!P.G.saber.has('os Seis Olhos')) { P.G.saber.add('os Seis Olhos'); registro.push({ capitulo: c + 1, entidade: P.G.nome, componente: 'conhecimento', antes: null, depois: 'os Seis Olhos', causa: 'despertar do poder' }); } },
      investigacao: () => { encher(() => { if (!acaoLista('G', ACOES.investiga, 'iv')) acao('G', { classes: ['fixo', 'peq'] }); sentir(); if (rnd() < 0.4) pensar('meta'); }); },
      viagem: () => { encher(() => { if (!acaoLista('G', ACOES.viagem, 'vg')) acao('G'); sentir(); if (rnd() < 0.4) figurante(); if (rnd() < 0.5) pensar(escolher(['determinacao', 'meta'], 'tv')); }); },
      pausa: () => { const o = outroDe('pausa'); encher(() => { if (!acaoLista('G', ACOES.pausa, 'pz')) acao('G'); falar('G', 'brincar', o); falar(o, escolher(['responder', 'comentar'], 'po'), 'G'); if (rnd() < 0.4) sentir(); }); },
      politica: () => { conversa('X', 'G', ['ordenar', 'avisar', 'perguntar'], ['recusar', 'provocar', 'perguntar']); },
      segredo: () => { encher(() => { falar('X', 'perguntar', 'G'); pensar('identidade'); falar('G', escolher(['brincar', 'recusar'], 'sg'), 'X'); if (rnd() < 0.4) acao('G'); }); if (!P.X.saber.has('desconfia') && E.mundo.suspeita >= 2) { registro.push({ capitulo: c + 1, entidade: P.X.nome, componente: 'conhecimento', antes: null, depois: 'desconfia que o herdeiro mudou', causa: 'segredo em risco' }); P.X.saber.add('desconfia'); } },
      alianca: () => { const o = pc.com || 'B2'; CENA.conversa(o); },
      ameaca: () => { const a = pc.contra && pc.contra !== 'inimigo' ? pc.contra : 'A2'; encher(() => { falar(a, 'ameacar', 'G'); pensar('medo'); sentir(); if (rnd() < 0.4) acao('G'); }, 40); },
      proposta: () => { conversa('A', 'G', ['perguntar', 'prometer', 'revelar'], ['perguntar', 'recusar', 'provocar']); },
      decisao: () => { encher(() => { pensar('determinacao'); if (rnd() < 0.5) acao('G'); if (rnd() < 0.3) sentir(); }, 40); for (const t of E.decidir(c + 1).textos) frase(t, { tipo: 'nucleo', quem: 'G', objetivo: true }, true); narrarObjetivos(); },
      portal: () => { if (E.mundo.fenda === 0) frase(`Naquela noite, os Seis Olhos viram algo que não pertencia àquele mundo: uma fenda fina no ar, como um risco de giz num quadro negro.`, { tipo: 'acao', quem: 'G', central: true }, true); encher(() => { pensar(escolher(['meta', 'determinacao'], 'tpt')); sentir(); if (rnd() < 0.4) acao('G'); }, 40); if (!P.G.saber.has('existe algo além deste mundo')) { P.G.saber.add('existe algo além deste mundo'); registro.push({ capitulo: c + 1, entidade: P.G.nome, componente: 'conhecimento', antes: null, depois: 'existe algo além deste mundo', causa: 'a fenda' }); } if (E.mundo.fenda === 0) E.mundo.fenda = 1; },
      cura: () => { if (!P.G.ferido && c > 0) { CENA.conversa('B'); return; } encher(() => { acaoLista('B', ['passou as mãos sobre o ferimento', 'limpou o corte', 'concentrou a energia nos dedos', 'enfaixou o braço dele', 'conferiu os pontos', 'pediu que ele ficasse quieto', 'trocou o curativo', 'apertou a atadura'], 'cb') || acao('B'); falar('B', escolher(['confortar', 'perguntar', 'avisar'], 'cB'), 'G'); falar('G', escolher(['agradecer', 'brincar'], 'cG'), 'B'); if (rnd() < 0.3) sentir(); }); P.G.energia = 100; },
      luta: () => {
        const aId = pc.contra === 'inimigo' || !pc.contra || (pc.contra === 'A2' && E.mundo.toji !== 'ativo') || (pc.contra === 'A' && E.mundo.getoContido) ? null : pc.contra;
        const nomeA = aId ? P[aId].nome : escolher(U.inimigoGenerico, 'ini');
        const tecG = U.tecnicas.G.filter((t) => t.tipo !== 'percepcao');
        let rodada = 0; let hpA = aId === 'A2' ? 5 : 3;
        const quemA = () => (aId ? P[aId].nome : (rnd() < 0.5 ? cap(nomeA) : escolher(['A coisa', 'O inimigo', 'A criatura'], 'qa')));
        if (!aId) frase(`${cap(nomeA)} surgiu da escuridão, maior do que qualquer coisa que ${ref('G')} já tinha visto naquele mundo.`, { tipo: 'acao', central: true }, true);
        else falar(aId, 'ameacar', 'G');
        let avisouCansaco = false; const hp0 = hpA; let lado = null, nVant = 0;
        const fl = GD ? GD.luta : rnd; const nRod = GD ? (EXPR.rodadasLuta ?? 6) + Math.floor(fl() * 5) : 18; // v4.54 · P15-C-04: com decisaoSeparada, a luta (rodadas, técnica, acertos) é decidida pela cena, não pelo tamanho do texto
        while ((GD ? true : (palavras < meta || hpA > 0)) && rodada++ < nRod) {
          // ataque do inimigo
          tentar(() => frase(`${quemA()} ${escolher(['avançou', 'saltou', 'girou no ar', 'investiu', 'se jogou para a frente', 'veio rasteiro'], 'ia')} ${escolher(['pela esquerda', 'de cima', 'sem aviso', 'rente ao chão', 'em linha reta', 'por trás de uma coluna', 'num ângulo estranho'], 'ib')} e ${escolher(['mirou', 'tentou acertar', 'foi direto para', 'buscou'], 'ic')} ${escolher(['o rosto', 'o ombro', 'as costas', 'o peito', 'as pernas', 'a garganta', 'o braço esquerdo'], 'id')} ${escolher(['dele', 'do garoto'], 'ie')}.`, { tipo: 'acao', quem: aId || 'inimigo' }), 4);
          ctx.ultimo = aId; ctx.penultimoOutros = [aId];
          const inf = tecG[0];
          if (P.G.energia > 30 && !(aId === 'A2' && fl() < 0.45)) {
            tentar(() => frase(`${escolher(['O golpe', 'O ataque', 'A investida', 'O impacto', 'A garra', 'O punho'], 'ga')} ${escolher(['parou a um palmo', 'perdeu a força no ar', 'desacelerou até quase parar', 'ficou preso no vazio', 'se desfez no meio do caminho'], 'gb')} ${escolher(['diante dele', 'antes de tocá-lo', 'sem chegar perto', 'como se batesse em vidro', 'contra o Infinito'], 'gc')}.`, { tipo: 'acao', quem: 'G' }), 4);
            gastarTecnica('G', inf);
          } else {
            acao('G');
          }
          // resposta do protagonista: técnica com efeito no lugar
          const tg = GD ? escolherD(tecG.slice(1), 'tgc', fl) : escolher(tecG.slice(1), 'tgc');
          if (P.G.energia >= custoTecnica('G', tg)) {
            const alvos = G.nomesDe(local.amb, ['fixo', 'nat', 'peq']);
            tentar(() => { const n = escolher(alvos, 'alvo'); const f = n.g === 'f'; const efeito = tg.nome.includes('Azul') ? escolher([`arrancou ${G.sn(n, { adj: 0 })} do chão`, `puxou ${G.sn(n, { adj: 0 })} para um ponto no ar`, `dobrou o espaço e arrastou ${G.sn(n, { adj: 0 })}`, `fez ${G.sn(n, { adj: 0 })} girar em direção ao inimigo`], 'efA') : escolher([`jogou ${G.sn(n, { adj: 0 })} longe`, `partiu ${G.sn(n, { adj: 0 })} ao meio`, `abriu um buraco ${contrair('em ' + G.sn(n, { adj: 0 }))}`, `empurrou tudo, até ${G.sn(n, { adj: 0 })}, para trás`], 'efV'); return frase(`${cap(ref('G') || 'ele')} ${escolher(['usou', 'soltou', 'lançou', 'respondeu com', 'devolveu com'], 'tv')} ${tg.nome}, e a força ${efeito}.`, { tipo: 'acao', quem: 'G' }); }, 5);
            gastarTecnica('G', tg); hpA -= aId === 'A2' && fl() < 0.5 ? 0 : 1;
          } else if (!avisouCansaco) { avisouCansaco = true; frase(`A energia de ${P.G.nome} estava quase no fim; ${escolher(['o Infinito tremeu como vidro trincado', 'a vista escureceu nas bordas', 'os dedos já não obedeciam'], 'fad')}.`, { tipo: 'acao', quem: 'G' }, true); }
          else { acao('G'); hpA -= fl() < 0.5 ? 1 : 0; }
          // L2: a vantagem muda de lado e o texto diz quando
          if (!EXP.semRede && nVant < 2) { const l2 = hpA <= hp0 / 2 && P.G.energia > 35 ? 'G' : P.G.energia < 35 ? 'A' : null; if (l2 && l2 !== lado) { lado = l2; if (frase(RD.vantagem(l2, ref('G'), aId ? P[aId].nome : 'o inimigo', c + 1), { tipo: 'vantagem', quem: 'G', funcao: 'representar' }, 'medio')) nVant++; } }
          if (rnd() < 0.5) sentir();
          if (rnd() < 0.35) falar('G', escolher(['provocar', 'avisar'], 'lg'), aId);
          if (rnd() < 0.25) pensar(escolher(['poder', 'medo'], 'tl'));
          if (!GD && palavras > meta * 1.6) break;
        }
        // v4.55: com decisaoSeparada, as rodadas são da cena; o que falta de texto vem de prosa sem acontecimento novo
        if (GD) encher(() => { tentar(() => frase(`${quemA()} ${escolher(['avançou de novo', 'recuou um passo', 'girou para o lado', 'mediu a distância', 'esperou uma brecha', 'rosnou baixo'], 'iaF')}, ${escolher(['sem pressa', 'rente ao chão', 'atento a qualquer movimento', 'com os olhos fixos nele', 'num ângulo estranho'], 'ibF')}.`, { tipo: 'acao', quem: aId || undefined }, true)); if (rnd() < 0.6) sentir(); else acao('G'); if (rnd() < 0.3) pensar(escolher(['poder', 'medo'], 'tlF')); }, 30);
        // o desfecho (sim / não / sim, mas / não, e pior) vem do enredo, depois da luta
      },
    };
    // saga: abertura de livro, dilema escolhido e o oponente agindo fora de cena
    if (pc.saga) { frases.push({ texto: '◇◇◇', tipo: 'quebra', funcao: 'estruturar', cena: 'abertura' }); for (const t of SG.abertura(c + 1)) frase(t, { tipo: 'orientacao', quem: 'G', saga: true, objetivo: true }, true); narrarObjetivos(); }
    // T5 · K2 · C2/C4: o que o relógio e a memória do mundo trazem no começo do capítulo
    const continuidadeDoDia = () => {
      // PA3: um opositor avança o próprio objetivo e atrapalha o do protagonista (interferência indireta)
      // Fase 4: só vira texto a interferência que um opositor de fato executou na simulação (tipo e objetivo dele);
      // os sorteios do caminho antigo continuam sendo feitos, para não deslocar o resto da obra
      if (!EXP.semMetas && c >= 1) {
        const sorte = (DEC ? rndPC() : rnd()) < 0.35; const real = EXP.semAgentes ? null : AG.interferenciaPara(c + 1);
        let p = null, it = null;
        if (sorte) { const ops = Object.entries(P).filter(([id, q]) => id !== 'G' && q.vivo !== false && papelDeOposicao(q)); if (ops.length) { p = ops[Math.floor((DEC ? rndPC() : rnd()) * ops.length)][1]; it = MT.interferencia(null, p, c + 1); } }
        if (!EXP.semAgentes) { it = null; p = null; if (real && (sorte || real.chega <= c - 1)) { p = P[real.agente]; const revelar = !EXP.subtextoDeMotivo ? true : MOTIVO_NARRADO.decidir({ agente: real.agente, motivo: real.objetivo || '' }); it = MT.interferenciaDe(p, real.tipo, real.objetivo, { revelar }); if (it && !revelar && EXP.subtextoDeMotivo && MOTIVO_NARRADO.calar({ agente: real.agente, cap: c + 1 })) it.silencio = true; } else if (real) AG.devolver(real); }
        if (p && it && ((it.silencio && DEC) || frase(it.texto, { tipo: 'interferencia', quem: 'G', funcao: 'expor', fonte: real && it.tipo === real.tipo ? `agente ${p.nome}: ${real.acao.replace(/_/g, ' ')} (cap. ${real.cap})` : 'objetivo de ' + p.nome }, 'medio') || (DEC && (frase(it.texto, { tipo: 'interferencia', quem: 'G', funcao: 'expor', fonte: 'objetivo de ' + p.nome }, 'livre'), true)))) { /* v4.54: com decisaoSeparada, a interferência decidida acontece mesmo se a frase não passar */ it.registrar(); real?.confirmar?.(); if (real && it.revelou != null) if (!it.silencio) MOTIVO_NARRADO.registrar({ agente: real.agente, motivo: real.objetivo || '', revelou: it.revelou, cap: c + 1 }); if (real && !EXP.semNarrativa && ['A', 'X'].includes(real.agente)) NI.evidencia('mandante', real.agente, real.tipo === 'recado' ? 1.4 : 1.25, c + 1, it.texto.slice(0, 70), (() => { const og = E.O.abertos((g) => g.dono === real.agente && g.escala !== 'curto')[0]; return og ? `${P[real.agente].nome} só queria ${og.descricao}` : `${P[real.agente].nome} tinha os próprios motivos`; })()); /* v4.82 · P07-E-02: a falsa pista nasce com a explicação verdadeira */ emitir('interferir', { agente: Object.keys(P).find((k) => P[k] === p), tipo: it.tipo }, { intencao: real?.objetivo || (p.metas || [])[0] || null }); MW.sit.bonusDesfecho = (MW.sit.bonusDesfecho || 0) - 0.06; registro.push({ capitulo: c + 1, entidade: p.nome, componente: 'interferência', antes: null, depois: it.tipo, causa: 'objetivo próprio: ' + (real?.objetivo || (p.metas || [])[0] || '—') }); }
        else if (real && p) AG.devolver(real);
      }
      if (!EXP.semNarrativa && !EXP.f5SemLinhas) {
        const cq = CAS.proximaNarracao(c + 1); if (cq) frase(cq.texto, { tipo: 'consequencia', quem: 'G', funcao: 'expor', fonte: 'cascata: ' + cq.regra }, 'medio');
        const hl = NI.linhaDeHipotese(c + 1, nomeSuspeito); if (hl && frase(hl.texto, { tipo: 'interior', quem: 'G', funcao: 'interiorizar', fonte: 'mistério: hipótese' }, 'medio')) hl.confirmar();
        const dv = NI.devidas(c + 1).find((x) => x.tipo === 'personagem' && P[x.outro] && P[x.outro].vivo !== false);
        // v4.86 · P07-F-02: preparação relevante que fechou sem pagamento (a janela passou) é dita, não some calada
        const fe = EXP.semAlternativasPrep ? null : NI.proximoFechamento(c + 1); const tfe = fe && textoFechamento(fe);
        if (tfe && frase(tfe, { tipo: 'interior', quem: 'G', funcao: 'interiorizar', fonte: `preparação: ${fe.alternativa}` }, 'medio')) NI.fechamentoNarrado(fe, c + 1);
        if (dv && frase(`Ninguém tinha notícias de ${P[dv.outro].nome} havia dias; ${P.G.nome} se pegou pensando onde ${P[dv.outro].genero === 'f' ? 'ela' : 'ele'} andaria.`, { tipo: 'interior', quem: 'G', funcao: 'interiorizar', fonte: 'preparação: reconhecida' }, 'medio')) { NI.pagar(dv.chave, c + 1, 'reconhecida'); NI.leitor.contextualizados++; }
      }
      // v4.74 · P07-A-03: a pendência vencida de um arco ainda aberto (ativo ou adormecido) é adiada uma vez, não abandonada: o arco a leva até voltar ou se decidir
      for (const q of RD.vencidas(c + 1, EXP.abandonoPorPrazo ? null : (x) => x.adiada != null && ARC.preserva(x, E.O)).slice(0, 1)) {
        if (!EXP.abandonoPorPrazo && ARC.preserva(q, E.O)) { frase(RD.textoAdiamento(ref('G'), q), { tipo: 'pendencia', quem: 'G', papel: 'adiamento', funcao: 'expor' }, 'medio'); q.adiada = c + 1; continue; }
        if (frase(RD.textoAbandono(ref('G'), q), { tipo: 'pendencia', quem: 'G', papel: 'abandono', funcao: 'expor' }, 'medio')) RD.fechar(q, 'abandonada', c + 1); else RD.fechar(q, 'abandonada', c + 1);
      }
      if (P.G.ferido) { P.G.feridoDesde ??= REL.dia; if (REL.dia - P.G.feridoDesde >= 5 && !EXP.semRelogio) { P.G.feridoDesde = null; cont.curasPeloTempo++; emitir('curar', { paciente: 'G' }, { intencao: 'cinco dias de descanso' }); /* v4.7: a cura é o acontecimento; ferido passa a ler o núcleo */ frase(escolher(['O ombro já não doía como antes; os dias tinham feito o que a teimosia não fazia.', 'A ferida tinha fechado sozinha, devagar, sem pedir licença.'], 'curaT'), { tipo: 'interior', quem: 'G', funcao: 'interiorizar', fonte: 'relógio: cicatrização' }, true); registro.push({ capitulo: c + 1, entidade: P.G.nome, componente: 'vida', antes: 'ferido', depois: 'curado', causa: 'cinco dias de descanso' }); } } else P.G.feridoDesde = null;
      const vence = agenda.filter((a) => a.dia <= REL.dia && P[a.quem] && P[a.quem].vivo !== false);
      if (vence.length && !EXP.semConsequencias) { const a = vence[0]; agenda.splice(agenda.indexOf(a), 1); const nm = P[a.quem].nome; if (frase(escolher([`${nm} não tinha esquecido o que aconteceu; fez questão de lembrar, com poucas palavras.`, `${nm} ainda guardava aquilo e deixou claro, sem precisar dizer tudo.`, `Dias depois, ${nm} tocou no assunto de novo, como quem cobra uma conta.`], 'cobra'), { tipo: 'acao', quem: a.quem, funcao: 'representar', fonte: `consequência do cap. ${a.desde}: ${a.motivo}` }, true)) cont.cobrancas.push({ cap: c + 1, dia: REL.dia, quem: nm, motivo: a.motivo, desde: a.desde }); }
      // C2: mentira dita com confiança; C4: no narrador onisciente, o leitor sabe na hora; no limitado, descobre junto
      const ativa = cont.mentiras.find((m) => !m.desmentida);
      // Fase 5: a revelação não cai do céu — uma pista vem antes (mistério da mentira)
      if (ativa && !EXP.semNarrativa && !EXP.semMentiras && !ativa.pista && c + 1 >= ativa.desmentirEm - 1) {
        const dica = escolher(['ninguém mais confirmava a história', 'os detalhes mudavam cada vez que ele perguntava', 'havia marcas que contradiziam aquilo', 'um criado baixou os olhos quando o assunto surgiu'], 'dicaMentira');
        if (frase(`Uma coisa não fechava no que ${ativa.quem} tinha dito: ${dica}.`, { tipo: 'pista', quem: 'G', funcao: 'expor', fonte: 'mistério: pista da mentira' }, 'medio')) { ativa.pista = c + 1; ativa.dica = dica; const mm0 = NI.misterios.find((m) => m.id === 'mentira:' + ativa.cap); if (mm0) mm0.pistasVerdadeiras[0].texto = dica; NI.pista('mentira:' + ativa.cap, 0, c + 1); if (ativa.desmentirEm <= c + 1) ativa.desmentirEm = c + 2; }
      }
      AUT.frase = frase; if ((opcoes.pedidos || []).length) IA.processar(c + 1); /* P18-G-03: os pedidos do autor que vencem neste capítulo */
      if (ativa && c + 1 >= ativa.desmentirEm && !EXP.semMentiras && (EXP.semNarrativa || (ativa.pista && ativa.pista < c + 1))) { NI.revelar('mentira:' + ativa.cap, ativa.id, c + 1); ativa.desmentida = c + 1; emitir('desmentir', { paciente: 'G', fato: ativa.verdade, falso: ativa.mentira, ...(EXP.relacoesSemCausa ? {} : { mentiroso: ativa.id }) }, { intencao: 'descoberta', causas: [] }); if (EXP.relacoesSemCausa) rel('G', ativa.id).confianca = Math.max(-10, rel('G', ativa.id).confianca - 3); else registrarRel('G', ativa.id, 'confianca', -3, c + 1, `descobriu que ${ativa.quem} tinha mentido`); /* v4.87 · P05-F-01: pelo registro, com causa */ frase(`${P.G.nome} descobriu que ${ativa.quem} tinha mentido: ${ativa.verdade}.`, { tipo: 'interior', quem: 'G', funcao: 'interiorizar', fonte: `mentira do cap. ${ativa.cap}` }, true); if (!EXP.semRede) frase(RD.reacao(ref('G'), c + 1, 'mentira de ' + ativa.quem), { tipo: 'interior', quem: 'G', reacao: true, funcao: 'interiorizar' }, 'medio'); registro.push({ capitulo: c + 1, entidade: P.G.nome, componente: 'crença', antes: ativa.mentira, depois: ativa.verdade, causa: 'a mentira veio à tona' }); }
      else if (!ativa && c >= 2 && rndPC() < 0.14 && !EXP.semMentiras) {
        const cands = ['X', 'A', SG.livro?.oponente].filter((x) => x && P[x] && P[x].vivo !== false);
        if (cands.length) { let id = cands[Math.floor(rndPC() * cands.length)]; const mm = MENTIRAS[Math.floor(rndPC() * MENTIRAS.length)];
          // P18-G-03: a trama pede uma mentira; só mente quem tem motivo (senão outro candidato com motivo, ou fica para depois)
          if (!avaliarPedido({ quem: id, categoria: 'engano', categorias: ['engano', 'politica', 'violencia'] }).suficiente) { const alt = cands.find((x) => avaliarPedido({ quem: x, categoria: 'engano', categorias: ['engano', 'politica', 'violencia'] }).suficiente); if (alt) id = alt; }
          const pedidoMentira = { quem: id, oque: 'mentir ao protagonista', categoria: 'engano', categorias: ['engano', 'politica', 'violencia'] };
          if (!avaliarPedido(pedidoMentira).suficiente) IA.tentar(pedidoMentira, c + 1, () => false);
          else if (TOM && achaQueSabe(id, 'G', mm.v)) cont.teoriaDaMente.calou++; /* P18-F-02: a mentira seria pega — quem mentiria acha que o protagonista sabe a verdade */
          else if (frase(`— ${mm.m.replace(/^./, (x) => x.toUpperCase())}. Pode confiar — garantiu ${P[id].nome}.`, { tipo: 'fala', quem: id, funcao: 'enunciar', fonte: 'mentira' }, true)) {
            emitir('mentir', { agente: id, paciente: 'G', fato: mm.v, falso: mm.m }, { intencao: 'enganar' }); if (TOM) cont.teoriaDaMente.mentiu++; IA.tentar(pedidoMentira, c + 1, () => true);
            cont.mentiras.push({ cap: c + 1, id, quem: P[id].nome, mentira: mm.m, verdade: mm.v, desmentirEm: c + 3 + Math.floor(rndPC() * 5), desmentida: null });
            { const mt0 = cont.mentiras[cont.mentiras.length - 1]; NI.criarMisterio({ id: 'mentira:' + (c + 1), pergunta: `o que ${P[id].nome} escondia`, verdade: id, pistas: [['(a definir)', 'a história não se sustentava']], suspeitos: [id], envolvidos: [id], conhecedores: [id] });
              plantarPrep(NI.preparar({ tipo: 'segredo', chave: 'mentira:' + (c + 1), origem: `mentira de ${P[id].nome}`, descricao: mm.v, relevancia: 0.7, janela: [c + 1, mt0.desmentirEm + 4], recuperacao: fabricar(FAB, 'recMentira', mt0) }), `${P[id].nome} tinha garantido que ${mm.m}`, c + 1);
              if (NARRADOR !== 'onisciente') NI.leitor.ocultados.add('mentira:' + (c + 1)); }
            if (NARRADOR === 'onisciente') { frase(`Não era verdade: ${mm.v}.`, { tipo: 'exposicao', funcao: 'expor', fonte: 'ironia dramática (narrador onisciente)' }, true); cont.ironias++; }
          } }
      }
    };
    // Fase 5: contrato de cena (estado inicial → transformação realizada)
    const MUNDO_EVT = new Set(['ferir', 'curar', 'morrer', 'abrir', 'fechar', 'acender', 'apagar', 'consequencia', 'interferir', 'mover']); // pegar e largar objetos não contam como mudança do mundo
    let idxMundo = NUC.totalEventos(), nMundo = 0; const contarMundo = () => { for (; idxMundo < NUC.totalEventos(); idxMundo++) if (MUNDO_EVT.has(NUC.eventos[idxMundo].tipo)) nMundo++; return nMundo; };
    const estadoNarr = (outro) => ({ eventosMundo: contarMundo(), ferido: !!P.G.ferido, energia: P.G.energia, relacao: outro && P[outro] ? JSON.stringify([P.G.rel[outro], P[outro].rel?.G]) : '', conhecimento: P.G.saber.size, pistas: E.mundo.pistas || 0, valencia: AF.valencia('G'), objetivosFechados: E.O.contarEstados(['concluido', 'frustrado', 'cumprido', 'abandonado']), objetivosAbertos: E.O.abertos().length, questoes: RD.totalQuestoes(), interiores: frases.filter((f) => f.tipo === 'interior').length });
    let contratoAtual = null; let feridoAoAbrir = P.G.ferido; let pistasAoAbrir = E.mundo.pistas || 0;
    const fecharContratoAtual = () => { if (contratoAtual) { NI.fecharContrato(contratoAtual, estadoNarr(contratoAtual.participantes.find((x) => x !== 'G'))); contratoAtual = null; } };
    let centralFeita = false; let pressaoFeita = false;
    // o simulador ajusta o plano: ferido → a próxima cena vira cura
    const cenas = [...pc.cenas]; let cenasExtras = 0;
    for (let k = 0; k < cenas.length; k++) {
      // v2.6 · 4.8: se o capítulo vai ficar curto, o diretor acrescenta uma cena com objetivo (desenvolvimento de verdade)
      // em vez de encher o fim com frases soltas; no máximo 2 por capítulo
      if (!EXP.preenchimentoAntigo && k === cenas.length - 1 && cenasExtras < 2 && palavras + 1.6 * alvoCena < alvoPalavras * 0.9) {
        const ops = ['conversa', 'treino', 'investigacao', 'politica'].filter((x) => pc.cenas.includes(x) || x === 'conversa');
        cenas.push(ops[Math.floor(rndPC() * ops.length)]); cenasExtras++; cont.cenasExtras = (cont.cenasExtras || 0) + 1;
      }
      fecharContratoAtual();
      // pistas encontradas na cena anterior entram no mistério e no registro de preparações
      if ((E.mundo.pistas || 0) > pistasAoAbrir) { garantirMisterio(); for (let kp = pistasAoAbrir; kp < E.mundo.pistas; kp++) { NI.pista('mandante', kp, c + 1); plantarPrep(NI.preparar({ tipo: 'pista', chave: 'pista:' + kp, origem: `cap ${c + 1}`, descricao: PISTAS[kp]?.[0], relevancia: 0.8, janela: [c + 1, c + 41], recuperacao: fabricar(FAB, 'recMandante') }), PISTAS[kp]?.[0] && `${P.G.nome} tinha encontrado ${PISTAS[kp][0]}`, c + 1); } if (E.mundo.pistas >= PISTAS.length) revelarMandante(c + 1, frase, escolher); }
      pistasAoAbrir = E.mundo.pistas || 0;
      if (!EXP.semNarrativa && k > 0 && P.G.ferido && !feridoAoAbrir && cenas[k] !== 'cura') { const novo = NI.replanejar(c + 1, cenas.slice(k), { central: pc.central, motivo: 'ferido na cena anterior', pede: 'cura', k }); cenas.splice(k, cenas.length - k, ...novo); }
      feridoAoAbrir = P.G.ferido;
      let tipo = cenas[k];
      if (EXP.semNarrativa && P.G.ferido && k > 0 && cenas[k - 1] === 'luta' && tipo !== 'cura') tipo = 'cura';
      if (DEC) for (const n of SUBSISTEMAS) if (n !== 'relogio' && n !== 'planoCena') RNGS['sub:' + n].estadoRng = hashSem(`${opcoes.semente ?? 'obra'}|${n}|${c + 1}|${k}`); // v4.52: o enredo, o afeto e os demais sorteiam a partir da cena
      DEC_CENA = k; chamadasDec.clear();
      GD = DEC ? Object.fromEntries(['lugar', 'outro', 'quando', 'iter', 'plot', 'luta'].map((x) => [x, gerador(`${opcoes.semente ?? 'obra'}|estrutura:${x}|${c + 1}|${k}`)])) : null; // v4.52 · P15-C-03: a estrutura da cena sai de geradores da cena
      const lugar = lugarPara(tipo);
      const impCena = importanciaCena(tipo), modo = modoCena(impCena), alvoK = alvoDaCena(k); // a decisão é sempre registrada; o espaço só muda no experimento duracaoPorImportancia
      meta = palavras + alvoK; (cont.duracao ||= { mostrar: 0, contar: 0, resumir: 0 })[modo]++;
      fecharRoteiro(); frases.push({ texto: '◇◇◇', tipo: 'quebra', funcao: 'estruturar', cena: tipo, modo, importancia: +impCena.toFixed(2) });
      ctx.tema = TEMA_CENA[tipo] || 'amizade'; ctx.cena = tipo;
      // Genette (duração): entre cenas, às vezes um sumário iterativo comprime dias em uma frase
      if (GD) { // v4.52 · P15-C-03: o salto de tempo é decisão da cena; a prosa só conta (ou diz o mínimo)
        if (k > 0 && GD.iter() < (EXPR.chanceSumario ?? 0.25)) { const i0 = frases.length; /* v4.56: 0,25 dá a mesma frequência de sumários do padrão (lá, 0,45 menos as tentativas que falham) */ const est = REL.estacao(); const iqs = ITER_QUANDO.filter((x) => (x !== 'Naquele inverno' || est === 'inverno') && (!['Por quase um mês', 'Naquele inverno', 'Enquanto a estação mudava'].includes(x) || GD.iter() < 0.12)); const iq = escolherD(iqs.length ? iqs : ['Nos dias seguintes'], 'iterq', GD.iter);
          const ok = tentar(() => { const v1 = G.vp(lugar.amb, 'imp'), v2 = G.vp(lugar.amb, 'imp'); return !!(v1 && v2 && v1.nome !== v2.nome) && frase(`${iq}, ${ref('G')} ${v1.texto} ${escolher(ITER_FREQ, 'iterf')}, e ${v2.texto} ${escolher(ITER_FREQ, 'iterf')}.`, { tipo: 'sumario', quem: 'G' }); }, 4);
          if (!ok) frase(`${iq}, ${escolher(['os dias passaram sem nada de novo', 'a rotina seguiu igual', 'nada mudou muito', 'o tempo correu devagar'], 'iterVazio')}.`, { tipo: 'sumario', quem: 'G', fonte: 'salto de tempo da cena' }, 'medio');
          REL.iterar(iq); sincronizarHora();
          if (frases[i0 - 1]?.tipo === 'quebra' && frases.length > i0) frases.push(frases.splice(i0 - 1, 1)[0]); /* v4.55: o sumário fecha a seção anterior; a quebra vem depois dele, antes da abertura da cena */ }
      } else if (k > 0 && rnd() < 0.45) tentar(() => { const v1 = G.vp(lugar.amb, 'imp'), v2 = G.vp(lugar.amb, 'imp'); return v1 && v2 && v1.nome !== v2.nome && (() => { const est = REL.estacao(); const iqs = ITER_QUANDO.filter((x) => (x !== 'Naquele inverno' || est === 'inverno') && (!['Por quase um mês', 'Naquele inverno', 'Enquanto a estação mudava'].includes(x) || rnd() < 0.12)); const iq = escolher(iqs.length ? iqs : ['Nos dias seguintes'], 'iterq'); const ok = frase(`${iq}, ${ref('G')} ${v1.texto} ${escolher(ITER_FREQ, 'iterf')}, e ${v2.texto} ${escolher(ITER_FREQ, 'iterf')}.`, { tipo: 'sumario', quem: 'G' }); if (ok) { REL.iterar(iq); sincronizarHora(); } return ok; })(); }, 4);
      abrirCena(k, lugar, tipo);
      narrarObjetivos();
      // OB3: o prazo perto aparece como pressão (uma vez por capítulo)
      if (!EXP.semMetas && !pressaoFeita && tipo !== 'paralela') { const gp = E.O.abertos((g) => g.dono === 'G' && g.prazo && g.prazo >= c + 1 && g.prazo - (c + 1) <= 1)[0]; if (gp && rnd() < 0.6) { const pz = MT.pressao(gp, c + 1); if (frase(pz.texto, { tipo: 'pressao', quem: 'G', funcao: 'interiorizar' }, 'medio')) { pz.registrar(); pressaoFeita = true; } } }
      if (tipo === 'paralela') { cenaParalela(); AF.decair(0.6); continue; }
      // objetivo curto da cena (Swain: objetivo → obstáculo → desfecho) ligado a um objetivo maior
      ctx.outro = ['treino', 'cura', 'politica', 'segredo', 'alianca', 'pausa', 'conversa'].includes(tipo) ? outroDe(tipo) : null;
      const sitK = SIT.porCena[k]?.cena === tipo ? SIT.porCena[k] : null; if (SIT.porCena[k]) delete SIT.porCena[k]; if (sitK) { if (P[sitK.agente]?.vivo !== false) { ctx.outro = sitK.agente; ctx.situacao = sitK; const ok = !EXP.premissaSituacao ? false : frase(premissaDaSituacao(sitK, { nomeG: P.G.nome, vez: SIT.porConflito[sitK.conflito] || 0 }), { tipo: 'premissa', quem: sitK.agente, fonte: 'situação composta', funcao: 'expor' }, 'medio'); SIT.historico.push({ assinatura: sitK.assinatura, cap: c + 1 }); if (SIT.historico.length > 30) SIT.historico.shift(); SIT.usadas++; if (ok) SIT.narradas++; SIT.porConflito[sitK.conflito] = (SIT.porConflito[sitK.conflito] || 0) + 1; SIT.ultimas.push({ cap: c + 1, cena: sitK.cena, agente: sitK.nomeAgente, conflito: sitK.conflito, objetivo: sitK.objetivos.dele, consequencia: sitK.consequencia, restricoes: sitK.restricoes, informacao: sitK.informacao }); if (SIT.ultimas.length > 10) SIT.ultimas.shift(); } }
      if (!EXP.semNarrativa && !sitK && ['conversa', 'pausa'].includes(tipo)) { const d = NI.demandas.find((x) => x.outro && !x.usada && x.ate >= c + 1 && x.outro !== 'G' && P[x.outro] && P[x.outro].vivo !== false); if (d) { ctx.outro = d.outro; d.usada = c + 1; } }
      const contra = tipo === 'luta' && pc.saga ? 'inimigo' : tipo === 'luta' ? (pc.contra === 'A2' && E.mundo.toji === 'ativo' ? 'A2' : pc.contra === 'A' && !E.mundo.getoContido ? 'A' : 'inimigo') : null;
      // gatilho da cena (G2/G3): o que a põe em movimento
      const gTipo = contra ? 'ameaca' : tipo === 'decisao' ? 'decisao' : (tipo === 'investigacao' && E.mundo.pistas > 0) ? 'informacao' : (k > 0 && (ctx.resultado === 'nao' || ctx.resultado === 'naoEPior')) ? 'consequencia' : (ctx.outro && !ctx.vistos?.has(ctx.outro)) ? 'chegada' : E.O.abertos((g) => g.tipo === 'promessa' && g.prazo && g.prazo - (c + 1) <= 1).length ? 'prazo' : null;
      (ctx.vistos ||= new Set()); if (ctx.outro) ctx.vistos.add(ctx.outro);
      if (DEC) PAUTA = montarPauta(c, k, tipo, ctx.outro); // v4.52 · P15-C-04
      // P3: quem a própria cena traz (o treino tem o mestre; a luta, o inimigo; a política, o ancião)
      const INTR = { treino: ['M'], politica: ['X'], segredo: ['X'], proposta: ['A'], ameaca: [pc.contra && pc.contra !== 'inimigo' ? pc.contra : 'A2'], luta: [contra], cura: ['B'], alianca: [pc.com || 'B2'] }[tipo] || [];
      MW.sit.presentes = ['G', ...(ctx.outro ? [ctx.outro] : []), ...INTR.filter((x) => x && P[x])];
      if (!EXP.semNucleo && !EXP.semNivelDetalhe) for (const id of MW.sit.presentes) if (P[id] && P[id].vivo !== false) reentrarEmCena(NUC, id, REL.dia); // v4.10 · P03-D-05
      if (k === 0) continuidadeDoDia();
      // F3: expor quem entra pela primeira vez (uma vez na obra, só quando a cena pede)
      const expos = !!(ctx.outro && P[ctx.outro] && MW.expor('pessoa:' + ctx.outro)); if (expos) frase(exposicaoDe(ctx.outro), { tipo: 'exposicao', quem: ctx.outro, funcao: 'expor', fonte: 'ficha de ' + P[ctx.outro].nome }, true);
      if (expos) { const id0 = ctx.outro, c0 = c + 1, pp = P[id0]; plantarPrep(NI.preparar({ tipo: 'personagem', chave: 'pers:' + id0, origem: `apresentado no cap. ${c0}`, descricao: pp.nome, relevancia: pp.papel === 'antagonista' ? 0.8 : pp.metas?.length ? 0.6 : 0.35, janela: [c0 + 1, c0 + 10], demanda: 'conversa', outro: id0, recuperacao: fabricar(FAB, 'recRetorno', id0, c0) }), `${pp.nome} tinha aparecido pela primeira vez`, c0); }
      else if (!EXP.semNarrativa && !EXP.f5SemLinhas && ctx.outro && P[ctx.outro] && vistoCap.has(ctx.outro) && c + 1 - vistoCap.get(ctx.outro) > 6) { if (frase(`Fazia semanas que ${P.G.nome} não via ${P[ctx.outro].nome}; a última vez tinha sido ${c + 1 - vistoCap.get(ctx.outro) > 12 ? 'numa outra estação' : 'antes de tudo aquilo'}.`, { tipo: 'orientacao', quem: ctx.outro, funcao: 'expor', fonte: 'leitor: contexto' }, 'medio')) NI.leitor.contextualizados++; }
      for (const x of MW.sit.presentes) vistoCap.set(x, c + 1);
      // Fase 4: o aliado chega trazendo o que fez fora de cena, ou o dilema que a simulação criou para ele
      if (!EXP.semAgentes && !expos && ctx.outro && P[ctx.outro] && !noticiasCap.size) { // uma por capítulo, e não logo depois da apresentação (nome em cima de nome)
        const nt = AG.noticiaDe(ctx.outro, c + 1); if (nt && frase(nt.texto, { tipo: 'acao', quem: ctx.outro, funcao: 'representar', fonte: 'agente: ' + nt.tipo }, 'medio')) { nt.confirmar(); noticiasCap.add(ctx.outro); } }
      if (MW.expor('lugar:' + lugar.nome) && rnd() < 0.8) frase(exposicaoLugar(lugar), { tipo: 'exposicao', funcao: 'expor', fonte: 'lugar ' + lugar.nome }, true);
      // F4: lembrança disparada pelo lugar ou por quem está ali (memória episódica)
      if (tipo !== 'luta' && (ctx.lembrancas || 0) < 2 && rnd() < 0.4) { const gAtual = E.O.abertos((g) => g.dono === 'G').sort((a, b) => pesoObjetivo(b, c + 1) - pesoObjetivo(a, c + 1))[0]; const intP = EXP.memoriaAntiga || !EXP.prospectiva ? null : MEM.intencoesPara('G', { lugar: local.nome, presentes: [ctx.outro].filter(Boolean), tema: tipo, cap: c + 1 })[0]; /* v4.22: a intenção que casa com a cena puxa a lembrança do que ficou pendente */ const ep = EXP.memoriaAntiga ? MW.lembrancaPara('G', c + 1) : MEM.lembrancaPara('G', { texto: [tipo, ctx.tema, intP?.oque ?? gAtual?.descricao].filter(Boolean).join(' '), lugar: local.nome, presentes: MW.sit.presentes, cap: c + 1 }); if (ep && intP) MEM.cumprirIntencao(intP.id); if (ep && ++ctx.lembrancas) frase(textoLembranca(ep, c + 1, EXP.memoriaAntiga ? '' : gAtual?.descricao), { tipo: 'memoria', quem: 'G', funcao: 'interiorizar', fonte: 'memória do cap. ' + ep.cap }, true); }
      if (gTipo) { const gt = OB.gatilho(gTipo, c + 1, tipo, { O: ctx.outro ? P[ctx.outro].nome : 'alguém' }); if (gt && rnd() < 0.3) frase(gt, { tipo: 'orientacao', quem: 'G', gatilho: gTipo }, 'medio'); }
      if (contra && adaptacoes[contra]) { frase(adaptacoes[contra], { tipo: 'orientacao', quem: contra, oposicao: true }, 'medio'); adaptacoes[contra] = null; }
      if (gTipo === 'ameaca' && contra && contra !== 'inimigo') AF.sentir({ quem: 'G', desej: -0.6, importancia: 0.7, prospectivo: true, controle: 0.4, cap: c + 1, causa: P[contra]?.nome });
      const ehCentral = pc.saga && tipo === pc.central && !centralFeita; if (ehCentral) centralFeita = true;
      const ini = pc.saga ? SG.iniciarCena(tipo, c + 1, ctx.outro, ehCentral) : E.iniciarCena(tipo, c + 1, ctx.outro, contra);
      ctx.objetivoVelho = !!(ini.g && ((ini.g.criadoEm ?? c + 1) < c + 1 || (ini.g.tentativas?.length || 0) > 0 || (ini.g.pai && (ini.g.pai.criadoEm ?? c + 1) < c + 1))); // v4.61: havia espera (para "finalmente")
      if (!EXP.semEventoDeCena) INT_CENA.atual = ini.g?.descricao || tipo; // v4.40 · P06-B-02: as ações da prosa nesta cena têm a intenção da cena
      if (!EXP.semEventoDeCena) cenaEv = NUC.emitir('iniciar_cena', { agente: 'G', local: lugar.nome, paciente: ctx.outro && P[ctx.outro] ? ctx.outro : undefined }, { intencao: ini.g?.descricao || tipo, fonte: 'plano de cena', testemunhas: (MW.sit?.presentes || []).filter((x) => P[x]) }); // v4.25 · BUG-036: a cena existe como evento antes da primeira frase
      if (ini.g && !EXP.diretorDecide) AG.deliberarCena('G', c + 1, tipo, ini.g.descricao); // v4.23 · BUG-023
      ctx.objCena = ini.g;
      // v4.74 · P07-A-03: o arco da pergunta da cena é decidido agora (a janela de memória pode tirar a tarefa da lista depois):
      // o primeiro objetivo médio ou longo acima da tarefa, ou o que o capítulo persegue quando a tarefa não diz o pai
      const focoCap = (() => { let g = ini.g, n = 0; while (g && g.escala === 'curto' && g.pai && n++ < 20) g = E.O.porId(g.pai); return g && g.escala !== 'curto' ? g.id : (pc.saga ? SG.arco?.gId : E.foco(pc.arco)?.id) ?? null; })();
      const qCena = ini.g && !EXP.semRede ? RD.abrir(c + 1, tipo, ini.g.descricao, 'objetivo', ini.g.id, focoCap) : null; ctx.descartada = null;
      if (ini.orientacao) frase(ini.orientacao, { tipo: 'orientacao', quem: 'G', objetivo: true }, true);
      const obst = !ini.g ? null : pc.saga ? OB.doCatalogo(CATALOGOS.obstaculos.sortear((mt) => (tipo === 'luta') === mt.ativo || rnd() < 0.25, rnd), tipo) : OB.para(tipo, contra && contra !== 'inimigo' ? contra : null);
      MT.obstaculo(obst, contra && contra !== 'inimigo' ? contra : null); // IM2/IM3: obstáculo passivo × oposição ativa com dono
      contratoAtual = NI.abrirContrato(c + 1, k, tipo, { estado: estadoNarr(ctx.outro), local: lugar.nome, instante: { dia: REL.dia }, participantes: [...MW.sit.presentes], objetivo: ini.g?.descricao, conflito: obst?.texto || (contra ? P[contra]?.nome || contra : null), disponiveis: [...P.G.saber].slice(-5), revelaveis: [...NI.preps.values()].filter((x) => x.estado === 'aberta' && x.demanda === tipo).map((x) => x.id) });
      const metaCena = meta;
      if (tipo !== 'luta') meta = palavras + alvoK * (0.5 + rnd() * 0.25);
      (CENA[tipo] || CENA.interior)(ctx.outro || (ctx.outro = outroDe(tipo)));
      // v4.83 · P07-G-01: o motivo recorrente do tema, quando a cena comporta e já passou tempo desde o último (o polo segue a crença).
      // Experimento (desligado): no A/B, subiu a nota emocional mas baixou as notas globais
      if (THM && EXP.motivoTema) { const mt = THM.motivo(c + 1, tipo, MOT.crenca('G'), P.G.nome); if (mt && frase(mt.texto, { tipo: 'interior', quem: 'G', funcao: 'interiorizar', fonte: `tema: motivo ${mt.motivo} (${mt.polo === 'neg' ? 'polo de partida' : 'polo de chegada'})` })) THM.registrarMotivo(c + 1, tipo, mt); }
      // v4.86 · P07-F-02: no último capítulo, o que ficou em aberto é registrado e (no máximo dois fios) nomeado, na última cena
      if (c + 1 === nCap && !EXP.semAlternativasPrep && !FIM_PREP.feito && k === cenas.length - 1) { FIM_PREP.feito = true; const ab = NI.encerrarPreparacoes(c + 1); let n = 0;
        for (const p of ab) { if (n >= 2) break; const t = textoFioAberto(p); if (t && frase(t, { tipo: 'interior', quem: 'G', funcao: 'interiorizar', fonte: `preparação: fio em aberto (${p.tipo})` }, 'medio')) { p.noFim.narrado = c + 1; n++; } } }
      // v4.85 · P07-F-01: o eco de uma preparação paga, com o que a memória guardou do plantio (experimento ecoPreparacoes)
      if (PMEM && EXP.ecoPreparacoes && ['interior', 'pausa', 'viagem'].includes(tipo) && ctx.ecoCap !== c + 1) { while (ecos.length && c + 1 - ecos[0].cap > 3) ecos.shift(); const ec = ecos[0];
        const fecho = ec && { habilidade: 'Agora era dele.', pista: 'Só agora aquilo fazia sentido.', segredo: `Era mentira: ${ec.extra}.`, promessa: ec.estado === 'quebrada' ? 'E não tinha cumprido.' : 'E tinha cumprido.' }[ec.tipo];
        if (ec && fecho && frase(`${quandoFoi(ec.dias).replace(/^./, (x) => x.toUpperCase())}, ${ec.oque}. ${fecho}`, { tipo: 'interior', quem: 'G', funcao: 'interiorizar', fonte: `preparação: eco (${ec.tipo}, ${ec.estado})` })) { ecos.shift(); ctx.ecoCap = c + 1; } }
      // v4.84 · P07-G-02: quando um arco do protagonista fecha rimando (ou contrastando) com outro, ele percebe — uma vez, em cena quieta.
      // Experimento (desligado): no A/B, nenhuma nota subiu (nova −0,03 e relevância −0,03, sem significância)
      if (PAR && EXP.reflexaoParalelos && ['interior', 'pausa', 'viagem'].includes(tipo)) { const rp = PAR.reflexao(c + 1); if (rp && frase(rp.texto, { tipo: 'interior', quem: 'G', funcao: 'interiorizar', fonte: `paralelo entre arcos: ${rp.par.tipo}` })) PAR.registrar(c + 1, rp); }
      // EV: um acontecimento disponível na situação (pré-condições), que pode liberar outros
      if (DEC) RNGS.mundo.estadoRng = hashSem(`${opcoes.semente ?? 'obra'}|acaso|${c + 1}|${k}`); // v4.54: o acaso do mundo sorteia da cena
      if (!EXP.semEventos && tipo !== 'luta' && (GD ? GD.plot() : rnd()) < 0.3) { const ev = MW.acontecer(realizarEvento); if (ev && (frase(ev.texto, { tipo: 'incidente', funcao: 'representar', fonte: 'evento ' + ev.evento, evento: ev.evento }, true) || DEC)) { /* v4.55: com decisaoSeparada, o incidente decidido acontece mesmo se a frase não passar */ ev.commit(); if (ev.quem && DEC) cont.chegadasNarradas = (cont.chegadasNarradas || 0) + 1; /* v4.56: a chegada é decidida pela cena e narrada pelo incidente */ if (ev.quem && !ctx.outro) ctx.outro = ev.quem; } }
      // Labov: avaliação antes do núcleo; Barthes: o núcleo é o desfecho, que muda o mundo e os objetivos
      if (ini.g) {
        if (obst) frase(obst.texto, { tipo: 'obstaculo', quem: 'G', classe: obst.classe, ativo: obst.ativo }, true);
        if (rnd() < 0.4 && frase(escolher(AVALIACAO, 'aval'), { tipo: 'avaliacao' }, true)) ctx.avalPend = frases[frases.length - 1]; // v4.61: promessa conferida depois do desfecho
        // R5: a crença falsa decide de verdade — com a crença forte, ele recusa a ajuda e vai sozinho (e paga por isso)
        let sozinho = false;
        if (ctx.outro && ['treino', 'luta', 'investigacao', 'viagem', 'segredo'].includes(tipo) && (MOT.crenca('G') ?? 0) >= 6 && rnd() < 0.3) { sozinho = true; const t = MOT.escolhaPelaCrenca('G', ref('G')); if (t) frase(t, { tipo: 'interior', quem: 'G', crenca: MOT.crenca('G'), escolha: 'sozinho' }, 'medio'); escolhasPelaCrenca.push({ cap: c + 1, tipo, crenca: MOT.crenca('G') }); }
        // OB4: a aposta é dita antes da tentativa
        if (!EXP.semMetas && (ehCentral || contra || pesoObjetivo(ini.g.pai || ini.g, c + 1) >= 14) && (GD ? GD.plot() : rnd()) < 0.45) { const ap = MT.aposta(tipo, ref('G'), ini.g, c + 1); cont.apostasTentadas = (cont.apostasTentadas || 0) + 1; if (frase(ap.texto, { tipo: 'aposta', quem: 'G', funcao: 'interiorizar' }, 'medio') || (DEC && (frase(ap.texto, { tipo: 'aposta', quem: 'G', funcao: 'interiorizar' }, 'livre'), true))) { ap.registrar(); ctx.evAposta = ligarUltima(emitir('aposta', { agente: 'G' }, { intencao: ini.g.descricao })); } }
        // G5: seleção visível — as duas vias, e a que fica para trás
        if (qCena && tipo !== 'decisao' && (GD ? GD.plot() : rnd()) < 0.75) for (let t2 = 0; t2 < (DEC ? 1 : 3); t2++) { /* v4.54: com decisaoSeparada, a escolha é sorteada uma vez; só o dizer pode mudar */ const s = RD.selecao(tipo, ref('G'), { sozinho, cap: c + 1 }); if (frase(s.texto, { tipo: 'selecao', quem: 'G', funcao: 'interiorizar' }, 'medio') || (DEC && (frase(s.texto, { tipo: 'selecao', quem: 'G', funcao: 'interiorizar' }, 'livre') || frase(`${ref('G')} escolheu ${s.escolhida}, e não ${s.descartada}.`, { tipo: 'selecao', quem: 'G', funcao: 'interiorizar' }, 'livre') || true))) { s.registrar(); ctx.descartada = s.descartada; ctx.evSelecao = ligarUltima(emitir('escolher', { agente: 'G', escolhida: s.escolhida, descartada: s.descartada }, { intencao: ini.g.descricao })); break; } }
        const r0bonus = MW.sit.bonusDesfecho || 0;
        CAUSA_FISICA = { causas: [ctx.evSelecao, ctx.evAposta, ctx.evMover].filter(Boolean), intencao: 'desfecho da cena: ' + (ini.g?.descricao || tipo) }; // o que acontecer ao corpo durante a resolução tem estas causas
        if (DEC) for (const n of ['enredo', 'saga', 'afeto']) RNGS['sub:' + n].estadoRng = hashSem(`${opcoes.semente ?? 'obra'}|${n}|desfecho|${c + 1}|${k}`); // v4.52: o desfecho da cena sorteia do zero, sem herdar o que a prosa consumiu
        const r = pc.saga ? SG.resolverCena(tipo, ini.g, c + 1, sozinho ? null : ctx.outro, sozinho) : E.resolverCena(tipo, ini.g, c + 1, sozinho ? null : ctx.outro, contra, protegidos);
        CAUSA_FISICA = null;
        const evNucleo = emitir('resolver_cena', { agente: 'G', objetivo: ini.g, resultado: r.resultado, paciente: contra && contra !== 'inimigo' ? contra : null }, { causas: [ctx.evSelecao, ctx.evAposta, ctx.evMover], testemunhas: MW.sit.presentes.filter((x) => x !== 'G'), intencao: ini.g.descricao });
        if (evNucleo && !EXP.semEventoDeCena) cenaEv = evNucleo; // daqui em diante as frases realizam o desfecho
        // v4.7 · BUG-032: o ferimento já entrou no núcleo no momento em que aconteceu (antes, só aqui e às vezes nunca)
        ctx.evSelecao = ctx.evAposta = null;
        if (r0bonus) MW.sit.bonusDesfecho = 0;
        if (sozinho && (r.resultado === 'nao' || r.resultado === 'naoEPior')) MOT.crencaMuda('G', -0.7); // ir sozinho e falhar ensina
        if (obst) { const ro = OB.resolver(obst, r.resultado, c + 1); frase(ro.venceu ? `${ref('G')} ${ro.texto}.` : cap(ro.texto) + '.', { tipo: 'obstaculo', quem: 'G', classe: obst.classe, vencido: ro.venceu }, true); }
        for (const t of r.textos) frase(t, { tipo: 'nucleo', quem: 'G', central: true, objetivo: true, resultado: r.resultado, evento: evNucleo }, true);
        // R2/G6: a resolução fecha a pergunta e sempre deixa consequência; uma pendência antiga do mesmo tipo pode fechar aqui (I6)
        if (qCena) {
          RD.fechar(qCena, r.resultado, c + 1);
          const bom = r.resultado === 'sim' || r.resultado === 'simMas';
          const pend = bom && RD.pendenciaPara(tipo, c + 1); if (pend && (frase(RD.textoFechoPendencia(pend), { tipo: 'pendencia', quem: 'G', papel: 'resolvida', funcao: 'expor' }, 'medio') || (DEC && (frase(RD.textoFechoPendencia(pend), { tipo: 'pendencia', quem: 'G', papel: 'resolvida', funcao: 'expor' }, 'livre'), true)))) RD.fechar(pend, 'resolvida', c + 1);
          const outroNm = ctx.outro && P[ctx.outro] ? P[ctx.outro].nome : null;
          let k2 = null; for (let t2 = 0; t2 < (DEC ? 1 : 4) && !k2; t2++) { const kk = RD.consequencia(r.resultado, tipo, ref('G'), outroNm, { cap: c + 1, q: qCena, desc: ini.g.descricao }); if (frase(kk.texto, { tipo: 'consequencia', quem: 'G', papel: kk.papel, funcao: kk.papel === 'custo' ? 'representar' : 'expor' }, 'medio') || (DEC && (frase(kk.texto, { tipo: 'consequencia', quem: 'G', papel: kk.papel, funcao: 'expor' }, 'livre'), true))) k2 = kk; }
          if (k2) {
            k2.registrar(); ligarUltima(emitir('consequencia', { agente: 'G', papel: k2.papel, resultado: r.resultado }, { causas: [evNucleo], intencao: ini.g.descricao }));
            if (k2.papel === 'recompensa' && ctx.outro && P[ctx.outro]) mudarRel(ctx.outro, 'G', 'respeito', 1, c + 1, 'consequência: ' + tipo);
            if (k2.papel === 'custo') P.G.energia = Math.max(0, P.G.energia - 10);
            if (!bom) RD.pendente(c + 1, tipo, ini.g.descricao, ini.g.id, focoCap);
            if (!bom && ctx.descartada && rnd() < 0.5) frase(`Talvez ${ctx.descartada} tivesse sido melhor.`, { tipo: 'interior', quem: 'G', escolha: true, funcao: 'interiorizar' }, 'medio');
          }
        }
        // v4.61 · BUG-027: a avaliação dita antes do desfecho é conferida contra o que aconteceu; promessa falsa sai do texto
        ctx.resultadoCena = r.resultado;
        if (ctx.avalPend && !EXP.retoricaLivre) { const fA = ctx.avalPend; ctx.avalPend = null; const rr = fundamentar(fA.texto, { ...contextoRetorico(), tipoFrase: 'avaliacao' }); if (!rr.ok) { const i = frases.lastIndexOf(fA); if (i >= 0) { frases.splice(i, 1); palavras -= contar(fA.texto); } RET.avaliacoesRetiradas++; } else { RET.avaliacoesMantidas++; RET.verificadas += rr.verificadas.length; } }
        // avaliação do desfecho (Scherer/OCC) → emoção → pensamento com causa; quem estava junto também reage
        const DES = { sim: 0.8, simMas: 0.35, nao: -0.55, naoEPior: -0.9 }[r.resultado] ?? 0;
        const opoSaga = pc.saga && SG.livro?.oponente && P[SG.livro.oponente] && (tipo === 'luta' || rnd() < 0.4) ? SG.livro.oponente : null;
        const causadorMau = opoSaga || (contra && contra !== 'inimigo' ? contra : tipo === 'politica' ? 'X' : tipo === 'proposta' ? 'A' : 'mundo');
        const ajudante = ['alianca', 'conversa', 'pausa', 'cura', 'treino'].includes(tipo) && ctx.outro ? ctx.outro : 'self';
        const ev = { desej: DES, importancia: MOT.pesoDe(ini.g), causador: DES < 0 ? causadorMau : ajudante, controle: { treino: 0.7, investigacao: 0.6, luta: 0.35, politica: 0.3, ameaca: 0.3 }[tipo] ?? 0.5, inesperado: r.resultado === 'naoEPior' ? 0.8 : (obst?.forca === 3 && DES > 0 ? 0.6 : 0.3), justo: DES < 0 ? (tipo === 'politica' ? -0.7 : P[causadorMau] ? -(MOT.perfil('G')?.padroes?.justica || 5) / 14 : 0) : (ajudante !== 'self' ? (MOT.perfil('G')?.padroes?.lealdade || 5) / 20 : 0), esforco: obst?.forca || 1, prevFalha: DES > 0 && (ultimoPorPai.get(ini.g.pai?.id ?? tipo) === 'ruim'), origem: 'nucleo' };
        ultimoPorPai.set(ini.g.pai?.id ?? tipo, DES < 0 ? 'ruim' : 'bom');
        const dG = reagir('G', ev, { causa: DES < 0 && P[causadorMau] ? P[causadorMau].nome : null, chance: 0.9 });
        // MN2: o episódio fica na memória de quem viveu (com lugar, companhia, emoção e importância)
        const epi = { oque: ini.g.descricao, resultado: r.resultado, com: ctx.outro ? [ctx.outro] : [], emocao: AF.dominante('G', 0)?.e || null, importancia: Math.min(1, Math.abs(DES) * 0.6 + (MOT.pesoDe(ini.g) || 0.3) * 0.6) };
        MW.lembrar('G', epi); if (ctx.outro && P[ctx.outro]) MW.lembrar(ctx.outro, { ...epi, com: ['G'] });
        // v4.22 · P04-A-03 (experimento.prospectiva): o que deu errado vira intenção de voltar a isso quando a mesma situação se repetir.
        // A/B com o mesmo avaliador: 8 capítulos neutro (24 obras: nova +0,04, multi −0,01); 40 capítulos, antiga −0,11 e frases repetidas +0,32 pp — não adotado
        if (DES < 0 && EXP.prospectiva) MEM.pretender('G', ini.g.descricao, { tema: tipo, pessoa: ctx.outro || null, prazo: c + 1 + 20 });
        { const epM = { ...epi, cap: c + 1, lugar: local.nome, tema: tipo, evento: evNucleo, pendente: DES < 0 }; MEM.gravar('G', epM); if (ctx.outro && P[ctx.outro]) MEM.gravar(ctx.outro, { ...epM, com: ['G'] }); }
        if (dG && rnd() < 0.6) pensarComCausa(dG, r.resultado, ini.g);
        if (ctx.outro && P[ctx.outro] && rnd() < 0.5) reagir(ctx.outro, { sobre: 'G', desej: DES, importancia: 0.6, origem: 'outro' }, { modo: 'mostrada', chance: 0.6 });
        if (contra && P[contra] && DES > 0) { AF.sentir({ quem: contra, desej: -DES, importancia: 0.8, causador: 'G', controle: 0.6, cap: c + 1, causa: 'a derrota' }); const ad = OB.adaptar(contra); adaptacoes[contra] = ad.frase; if (rnd() < 0.5) reagir(contra, { desej: -0.3, importancia: 0.4, causador: 'G', controle: 0.6, origem: 'oponente' }, { modo: 'mostrada', chance: 0.7 }); }
        // necessidade (N3): ser ajudado e dar certo desafia a crença falsa; ficar sozinho e dar errado a reforça
        if (ajudante !== 'self' && DES > 0) MOT.crencaMuda('G', -0.5); else if (DES < 0 && !ctx.outro) MOT.crencaMuda('G', +0.3);
        registro.push({ capitulo: c + 1, entidade: P.G.nome, componente: 'objetivo da cena', antes: ini.g.descricao, depois: { sim: 'sim', simMas: 'sim, mas', nao: 'não', naoEPior: 'não, e pior' }[r.resultado], causa: tipo });
        // o objetivo da cena termina com a cena (sem narração): não fica aberto para sempre
        if (E.O.lista.includes(ini.g) && !['concluido', 'frustrado'].includes(ini.g.estado)) E.O.transicao(ini.g, r.resultado === 'sim' || r.resultado === 'simMas' ? 'concluido' : 'frustrado', c + 1, 'fim da cena');
        narrarObjetivos();
        ctx.resultado = r.resultado;
      }
      meta = metaCena;
      if (tipo !== 'luta') (CENA[tipo] || CENA.interior)(ctx.outro);
      // sequela: reação → dilema → decisão
      if (ini.g && rnd() < 0.55) {
        for (const t of E.sequela(ini.g, ctx.resultado)) frase(t, { tipo: 'sequela', quem: 'G', objetivo: true }, true);
        // H7: dilema entre dois objetivos que servem a "seres" diferentes
        if (rnd() < 0.25) { const dl = MOT.dilema(E.O.abertos((g) => g.dono === 'G' && g.escala === 'medio')); if (dl) frase(dl.texto, { tipo: 'sequela', quem: 'G', dilema: true }, 'medio'); }
      }
      // N3: a crença falsa aparece numa escolha (aceitar ou recusar ajuda)
      if (ctx.outro && ['treino', 'cura', 'luta', 'alianca'].includes(tipo) && rnd() < 0.2) { const t = MOT.escolhaPelaCrenca('G', ref('G')); if (t) frase(t, { tipo: 'interior', quem: 'G', crenca: MOT.crenca('G') }, 'medio'); }
      if (ini.g && rnd() < 0.4) frase(escolher(CODAS, 'coda'), { tipo: 'coda' }, true);
      ctx.objCena = null;
      const comp = ['interior', 'decisao', 'portal'].includes(tipo) ? null : (ctx.outro || outroDe(tipo));
      encher(() => { const r0 = rnd(); if (comp && r0 < 0.36) { falar('G', escolher(['perguntar', 'brincar', 'provocar'], 'xG'), comp); falar(comp, escolher(['responder', 'comentar'], 'xo'), 'G'); } else if (r0 < 0.42 && AF.dominante('G', 2) && rnd() < 0.5) ecoEmocional(); else if (r0 < 0.45 && P.G.ferido) doerFerido(); else if (r0 < 0.48) lembrar(); else if (r0 < 0.52) sentir(); else if (r0 < 0.65) acao('G'); else if (r0 < 0.8) figurante(); else pensar(escolher(['meta', 'identidade', 'determinacao', 'poder'], 'ex')); }, 40);
      AF.decair(0.6); // fim da cena: a emoção baixa
      if (ini.g) for (const x of MW.sit.presentes) if (x !== 'G') for (const f of E.assuntos()) { if (DEC && (sabe(x, f) || PAUTA?.fatos.some((y) => y.para === x && y.fato === f[1]))) continue; /* v4.54: o que a pauta vai contar, ou já contou, não vira "viu" */ ensinar(x, f[1], 'viu'); } // P4: testemunhas — quem estava na cena viu
    }
    fecharContratoAtual();
    if ((E.mundo.pistas || 0) > pistasAoAbrir) { garantirMisterio(); for (let kp = pistasAoAbrir; kp < E.mundo.pistas; kp++) NI.pista('mandante', kp, c + 1); if (E.mundo.pistas >= PISTAS.length) revelarMandante(c + 1, frase, escolher); }
    // fecho: se faltou chegar ao alvo, uma cena curta de reflexão à noite
    if (palavras < alvoPalavras) {
      frases.push({ texto: '◇◇◇', tipo: 'quebra', funcao: 'estruturar', cena: 'fecho' });
      ctx.ultimo = null; ctx.tema = 'futuro';
      frase(`${escolher(['Naquela noite', 'Mais tarde', 'Quando a casa enfim dormiu', 'Já deitado', 'Perto da meia-noite'], 'fecho' + c)}, ${ref('G')} ficou um tempo olhando o escuro.`, { tipo: 'transicao', cena: 'fecho' }, true);
      meta = alvoPalavras;
      const p0 = palavras;
      encher(() => { const r0 = rnd(); if (r0 < 0.5) pensar(escolher(['meta', 'identidade', 'determinacao', 'poder', 'medo'], 'fx')); else if (r0 < 0.75) sentir(); else acao('G'); }, EXP.preenchimentoAntigo ? 160 : 30);
      cont.palavrasDeFecho = (cont.palavrasDeFecho || 0) + (palavras - p0);
      // último recurso: frouxo (aceita alguma repetição) para não deixar o capítulo curto
      let n = 0;
      const medio = { aceita: (t) => checar(t, 'medio'), amb: local.amb, props: ctx.props };
      while (EXP.preenchimentoAntigo && palavras < alvoPalavras && n++ < 900) { const s = ref('G'); const r0 = sortearFuncao(); frase(r0 < 0.4 ? G.pensar(s, escolher(['futuro', 'poder', 'cla', 'perigo', 'amizade'], 'fz'), medio) : r0 < 0.7 ? G.descrever(local.amb, medio) : G.agir(r0 < 0.85 ? s : escolher(FIGURANTES[local.amb[0]] || ['alguém'], 'fig'), local.amb, medio), { tipo: r0 < 0.4 ? 'interior' : r0 < 0.7 ? 'descricao' : 'acao', quem: 'G' }, n < 600 ? 'medio' : true); }
    }
    // garantia de tamanho: nunca entrega capítulo abaixo do alvo
    let g0 = 0;
    // v2.6 · 4.8: o laço que aceitava qualquer frase para bater a meta só roda no modo antigo
    while (EXP.preenchimentoAntigo && palavras < alvoPalavras && g0++ < 3000) { const s0 = ref('G'); const r0 = sortearFuncao(0.35); const base = { aceita: () => true, amb: local.amb, props: ctx.props }; frase(r0 < 0.35 ? G.pensar(s0, escolher(['futuro', 'poder', 'cla', 'perigo', 'amizade'], 'fz2'), base) : r0 < 0.7 ? G.descrever(local.amb, base) : G.agir(s0, local.amb, base), { tipo: r0 < 0.35 ? 'interior' : r0 < 0.7 ? 'descricao' : 'acao', quem: 'G' }, true); }
    // S4: prenúncio — o gerador sabe que o próximo capítulo tem confronto e deixa um aviso
    const proxLuta = pc.saga ? SG.proximoPasso?.()?.op === 'enfrentar' : plano[c + 1]?.central === 'luta';
    fecharRoteiro();
    if (proxLuta && c + 1 < nCap && rnd() < 0.7 && !EXP.semPrenuncio) { if (frase(escolher(['Alguma coisa no ar dizia que a calma não ia durar.', 'Ele dormiu mal, com a sensação de que o dia seguinte ia cobrar caro.', 'Lá fora, tudo parecia quieto demais.', 'Naquela noite, até o silêncio parecia esperar alguma coisa.'], 'pren'), { tipo: 'interior', quem: 'G', funcao: 'expor', fonte: 'prenúncio do próximo capítulo' }, true)) (cont.prenuncios++, NI.preparar({ tipo: 'profecia', chave: 'pren:' + (c + 1), origem: `prenúncio no cap. ${c + 1}`, descricao: 'confronto anunciado', relevancia: 0.6, janela: [c + 2, c + 2], recuperacao: fabricar(FAB, 'recPrenuncio', c) })); }
    if (opcoes.fechar && c === nCap - 1) { frases.push({ texto: '◇◇◇', tipo: 'quebra', funcao: 'estruturar', cena: 'desfecho' }); for (const t of desfechoFinal()) frases.push({ texto: t, tipo: 'desfecho', quem: 'G', funcao: 'expor', fonte: 'desfecho da obra', pov: 'G', central: true }); } // v4.0 · história completa
    if (frases[0]?.tipo === 'quebra') frases.shift();
    let titulo = `Capítulo ${c + 1} — ${opcoes.fechar && c === nCap - 1 ? 'O que ficou' : pc.titulo}`;
    if (VOC.ativo) { titulo = VOC.adaptar(titulo); for (const f of frases) if (!f.semVoc) f.texto = VOC.adaptar(f.texto); } // v4.0: vocabulário do universo
    let texto = [titulo, '', ...paragrafos(frases)].join('\n');
    marcar('escrita');
    { // Fase 7: críticos do capítulo, revisão em passagens e pontuação multidimensional
      GC.atualizar();
      const estCrit = { sabeFato: (quem, fato) => quem === 'G' || ['A2', 'A', 'X'].includes(quem) || !!saberes[fato]?.has(quem), causal: GC.doCapitulo(c + 1), eventosCap: NUC.eventosDoCapitulo(c + 1), misterios: NI.misterios.map((m) => ({ pergunta: m.pergunta, revelacaoFinal: m.revelacaoFinal, textoVerdade: m.id === 'mandante' ? VOC.adaptar(SEGREDOS[0].texto) : null })), tracos: Object.fromEntries(Object.keys(AG.A).map((k) => [k, AG.A[k].tracos])), contratosCap: NI.contratos.filter((x) => x.cap === c + 1), mortosAntes: mortosNoInicio, controle: null, narrador: NARRADOR, ausentesSemReparo: (cont.falasDeAusentesSemReparo || 0) - ausentes0, pendenciasVencidas: RD.vencidas(c + 1).length, abandonadas: [...NI.preps.values()].filter((x) => x.estado === 'abandonada' && x.resolvida === c + 1).length, misteriosInconsistentes: NI.misterios.filter((m) => m.revelacaoFinal?.cap === c + 1 && m.consistente === false).length };
      const montar = (fs) => [titulo, '', ...paragrafos(fs)].join('\n');
      const capC = { numero: c + 1, titulo, plano: pc.cenas, frases, texto };
      let pont;
      if (!EXP.semCritica && !EXP.semRevisao) {
        const estourou = LIM.msPorCapitulo && Date.now() - OBS.t0Cap > LIM.msPorCapitulo; if (estourou) OBS.orcamentoEstourado++;
        const revisar = (nv) => revisarCapitulo(capC, { est: estCrit, montar, P, maxRodadas: estourou || nv >= 2 ? 0 : Math.max(0, LIM.rodadasRevisao - nv), lexicografica: EXP.revisaoLexicografica !== false, /* P11-C-01: A/B neutro (texto idêntico em 48 obras) */ evitar: EXP.semSaturacao ? null : saturada, eventoDe: (id) => { const e = NUC.eventoPorId(id); return e ? { tipo: e.tipo, objetoNome: e.papeis?.objeto ? NUC.entidadePorId?.(e.papeis.objeto)?.nome : undefined } : null; } });
        const rv = ORC ? ORC.medir('revisao', c + 1, revisar) : revisar(0); /* v5.27 · P15-D-01 */
        { const R = (CRIT.revisao.reconciliados ||= { mantida: 0, removida: 0, desfeita: 0, conferida: 0, perdidos: 0 }); for (const x of rv.reconciliados) R[x.acao] = (R[x.acao] || 0) + 1; R.perdidos += rv.eventosPerdidos.length; } // v4.58 · BUG-020
        frases.splice(0, frases.length, ...rv.frases); if (!EXP.semSaturacao) for (const f of frases) if (f.revisao && f.texto) marcarSaturacao(f.texto); texto = rv.texto; /* v5.2: a explicação da falsa pista que a revisão tirou deixa de contar como narrada */ for (const mx of NI.misterios) for (const ex of mx.explicacoes || []) if (ex.narrada === c + 1 && ex.textoNarrado && !texto.includes(ex.textoNarrado.slice(0, 40))) { ex.narrada = null; cont.explicacoesTiradasNaRevisao = (cont.explicacoesTiradasNaRevisao || 0) + 1; } palavras = frases.reduce((a, f) => a + (f.tipo === 'quebra' ? 0 : contar(f.texto)), 0);
        for (const e of rv.edicoes) { const k = e.revertida ? 'revertidas' : e.passo; CRIT.revisao.edicoes[k] = (CRIT.revisao.edicoes[k] || 0) + 1; if (!e.revertida) CRIT.revisao.porCodigo[e.codigo] = (CRIT.revisao.porCodigo[e.codigo] || 0) + 1; }
        CRIT.revisao.rodadas += rv.rodadas; if (rv.convergiu) CRIT.revisao.convergiu++; CRIT.revisao.palavrasRemovidas += rv.palavrasRemovidas;
        pont = pontuarCapitulo({ ...capC, frases, texto }, { est: estCrit, pesos: PESOS_CRIT });
        CRIT.capitulos.push({ cap: c + 1, total: pont.total, antes: rv.antes.total, duras: pont.duras, teto: pont.teto, motivoTeto: pont.motivoTeto, dimensoes: Object.fromEntries(Object.entries(pont.dimensoes).map(([d, v]) => [d, v.nota])), motivos: Object.fromEntries(Object.entries(pont.dimensoes).map(([d, v]) => [d, v.motivos])), criticas: resumirCriticas(pont.ocorrencias, palavras), edicoes: rv.edicoes.length });
      } else { pont = pontuarCapitulo(capC, { est: estCrit, pesos: PESOS_CRIT }); CRIT.capitulos.push({ cap: c + 1, total: pont.total, antes: pont.total, duras: pont.duras, teto: pont.teto, dimensoes: Object.fromEntries(Object.entries(pont.dimensoes).map(([d, v]) => [d, v.nota])), criticas: resumirCriticas(pont.ocorrencias, palavras), edicoes: 0 }); }
    }
    marcar('revisao');
    // Z2: memória limitada — frases mais velhas que a janela saem do mapa (não podem mais ser barradas mesmo)
    for (const [t, cc] of usadas) if (c - cc >= JANELA) usadas.delete(t);
    { const pc0 = plano[c]; // v4.29 · P15-F-01: o que o rastreio precisa do plano (arco, cenas, decisão) fica por capítulo; com janela, o antigo vai para o frio
      if (pc0) RASTRO.set(c + 1, { arco: pc0.arco ?? null, titulo: pc0.titulo, central: pc0.central, cenas: [...(capitulos[capitulos.length - 1]?.plano || pc0.cenas || [])], decisao: pc0.decisaoArco || { decisor: 'plano do universo (capítulo fixo ou da saga)' } });
      if (FRIO && JANELA_MEM) for (const k of [...RASTRO.keys()]) if (k <= c + 1 - JANELA_MEM) { FRIO.gravar('rastro', String(k), RASTRO.get(k)); RASTRO.delete(k); } }
    if (!EXP.planoQuente && c >= 2) plano[c - 2] = null; // v4.18 · BUG-031-05: o plano de capítulos passados não é mais lido (o capítulo guarda as cenas)
    if (!EXP.usoMoldeEterno && (c + 1) % (EXP.geracaoMolde ?? GERACAO_MOLDE) === 0) { usoMoldeVelho.clear(); for (const [k, v] of usoMolde) usoMoldeVelho.set(k, v); usoMolde.clear(); }
    const necessidade = +(['B2', 'B', 'M'].reduce((a0, x) => a0 + (P.G.rel[x]?.confianca || 0), 0) / 3).toFixed(2);
    { /* v5.38 · P09-B-03: quanto da ação saiu da gramática, e se algum molde decidiu um fato (evento criado pela própria frase) */
      const acoes = frases.filter((f) => f.tipo === 'acao'); const gram = acoes.filter((f) => f.sintaxe).length; const moldesFato = frases.filter((f) => f.tipo === 'acao' && !f.sintaxe && f.evOrigem === 'propria');
      LING.porCap.push({ cap: c + 1, acoes: acoes.length, gramatica: gram, proporcao: acoes.length ? +(gram / acoes.length).toFixed(3) : 0, moldesQueDecidemFato: moldesFato.length }); if (LING.porCap.length > 200) LING.porCap.shift();
      for (const f of moldesFato) if (LING.moldesFato.length < 10) LING.moldesFato.push({ cap: c + 1, texto: f.texto, fonte: f.fonte ?? null }); LING.totAcoes += acoes.length; LING.totGram += gram; LING.totMoldesFato += moldesFato.length; }
    capitulos.push({ ...(EXP.eventoAntes ? { elipticos, coberturaPorCena: coberturaDeEventos({ frases, elipticos }) } : {}), ...(DEC ? { roteiro: roteiroLog } : {}), necessidade, arco: pc.arco || null, numero: c + 1, titulo, plano: pc.cenas, central: pc.central, propp: [...new Set(pc.cenas.map((t) => PROPP[t]).filter(Boolean))], frases, palavras, texto });
    sincObjetivos(E.O); { const obs = ARC.observar(c + 1, E.O, { questoes: RD.questoes, focoId: (pc.saga ? SG.arco?.gId : E.foco(pc.arco)?.id) ?? null }); if (!EXP.abandonoPorPrazo) for (const f of obs.fechadas) RD.fechar(RD.questoes.find((q) => q.id === f.questao), f.desfecho, c + 1); } PAR?.observar(c + 1, ARC.exportar().arcos); /* v4.74 · P07-A-03: o desfecho do arco responde as perguntas dele; v4.84 · P07-G-02: pares de arcos */ MEM.consolidar(c + 1); // Fase 3: consolidação estruturada do capítulo (índice para os eventos)
    { // Fase 5: ritmo medido, promessas no registro de preparações, estado do leitor, revisão das janelas
      const cc = capitulos[capitulos.length - 1];
      NI.medir(cc, { eventos: NUC.eventosDoCapitulo(c + 1), questoesAbertas: RD.questoes.filter((q) => !q.desfecho).length, questoesFechadas: RD.questoes.filter((q) => q.fechou === c + 1).length, novos: frases.filter((f) => f.tipo === 'exposicao').length });
      { // v4.75 · P07-B-01: as 28 dimensões, de eventos e discurso (contexto: perguntas, arcos, mistérios, preparações, prazos)
        const cap = c + 1; const AC = ARC.doCapitulo(cap); const PESO = { volume: 1.5, arco: 1, subarco: 0.6 };
        const Q = { abertasPeso: 0, abertas: 0, abertasTotal: 0, respondidas: 0, perdidas: 0, respondidasAntigas: 0 };
        for (const q of RD.questoes) {
          if (!q.desfecho) { Q.abertasTotal++; Q.abertasPeso += q.arco && AC.niveis[q.arco] ? PESO[AC.niveis[q.arco]] || 0.6 : 0.4; if (q.cap === cap) Q.abertas++; }
          else if (q.fechou === cap) { if (q.desfecho === 'abandonada' || q.desfecho === 'perdida') Q.perdidas++; else { Q.respondidas++; if (q.cap < cap) Q.respondidasAntigas++; } }
        }
        const MI = NI.misterios || []; const PR = [...(NI.preps?.values?.() || [])];
        const focoId = (pc.saga ? SG.arco?.gId : E.foco(pc.arco)?.id) ?? null;
        const arcoDe = (e) => { const ch = NUC.entidadePorId(e.papeis?.objetivo)?.chave; if (!ch || !String(ch).startsWith('obj_')) return null; let g = E.O.porId(String(ch).slice(4)), n = 0; while (g && g.escala === 'curto' && g.pai && n++ < 20) g = E.O.porId(g.pai); return g && g.escala !== 'curto' ? g.id : focoId; }; // tarefa sem pai: o arco que o capítulo persegue
        const objetivoDe = (e) => { const ch = NUC.entidadePorId(e.papeis?.objetivo)?.chave; return ch && String(ch).startsWith('obj_') ? String(ch).slice(4) : null; };
        const INFO = LI.observar(cap, { eventos: NUC.eventosDoCapitulo(cap) || [], arcoDe, objetivoDe, arcos: ARC.resumoAtivos(), misterios: MI, questoes: RD.questoes });
        { // v4.81 · P07-E-01: perguntas narrativas; a parada é escalada (prioridade + cena pedida) ou, se pequena e já escalada, resolvida
          const narr = new Set((cc.frases || []).flatMap((f) => [...(f.ev || []), ...(f.evento ? [f.evento] : [])]));
          const atores = [...new Set((NUC.eventosDoCapitulo(cap) || []).filter((e) => narr.has(e.id) && !['iniciar_cena', 'viver_fora_de_cena', 'agir_fora_de_cena'].includes(e.tipo)).map((e) => idDeEnt(e.agente)).filter(Boolean), ...(cc.frases || []).filter((f) => f.quem && P[f.quem] && ['fala', 'acao', 'nucleo', 'obstaculo', 'interferencia', 'pressao'].includes(f.tipo)).map((f) => f.quem))];
          const R = PN.observar(cap, { arcos: ARC.paraPerguntas(cap), objetivo: (id) => E.O.porId(id), previsao: (a) => LI.preverArco(a), misterios: MI, questoes: RD.questoes, nomeDe: (x) => P[x]?.nome ?? x, atores, protagonista: 'G' });
          if (!EXP.semGestaoPerguntas) for (const ac of R.acoes) {
            const g = ac.objetivo ? E.O.porId(ac.objetivo) : null;
            if (ac.tipo === 'escalar') { if (g) g.prioridade = +((g.prioridade || 0) + 1.5).toFixed(2); NI.demandar(ac.cena, 'pergunta parada: ' + ac.pergunta, cap + 2, { peso: 0.5, ...(!ac.objetivo && ac.dono && P[ac.dono] ? { outro: ac.dono } : {}) }); }
            else if (ac.tipo === 'resolver' && g && !['concluido', 'frustrado', 'abandonado', 'impossivel', 'cumpridoPorOutro', 'substituido'].includes(g.estado)) { const t = E.O.transicao(g, 'abandonado', cap, 'deixou de importar'); if (t) E.registrar(t); }
          }
        }
        const SEG = ARC.faseParaRitmo(cap); // o arco que a história seguia quando o capítulo foi planejado
        DIM.medirCapitulo(cap, { frases: cc.frases || [], eventos: NUC.eventosDoCapitulo(cap) || [], palavras: cc.palavras, arcosMovidos: AC.movidos, seguido: SEG, cenasPlano: cc.plano || [], ctx: {
          arcos: AC, questoes: Q, prazosProximos: E.O.lista.filter((g) => g.escala !== 'curto' && g.prazo != null && !['concluido', 'frustrado', 'abandonado', 'impossivel', 'cumpridoPorOutro', 'substituido'].includes(g.estado) && g.prazo - cap >= 0 && g.prazo - cap <= 2).length,
          misteriosAbertos: MI.filter((m) => !m.revelacaoFinal).length, misteriosComPista: MI.filter((m) => !m.revelacaoFinal && m.pistasVerdadeiras.some((x) => x.narrada)).length,
          pistas: MI.reduce((a, m) => a + m.pistasVerdadeiras.filter((x) => x.narrada === cap).length, 0), revelados: MI.filter((m) => m.revelacaoFinal?.cap === cap).length, reveladosConsistentes: MI.filter((m) => m.revelacaoFinal?.cap === cap && m.consistente).length,
          preparadas: PR.filter((x) => x.criada === cap).length, pagas: PR.filter((x) => x.resolvida === cap && x.estado !== 'abandonada').length,
          informacao: INFO, surpresaCena: (i) => LI.porCena(INFO, i),
          apresentadosTotal: NI.leitor?.apresentados?.size ?? 0, focoMoveu: !!focoId && AC.movidos.includes('arco:' + focoId) } });
      }
      for (const g of E.O.lista) if (g.tipo === 'promessa' && !NI.preps.has('prom:' + g.id)) plantarPrep(NI.preparar({ tipo: 'promessa', chave: 'prom:' + g.id, origem: `promessa a ${g.paraNome || g.para}`, descricao: g.descricao, relevancia: 0.7, janela: [g.criadoEm, (g.prazo ?? g.criadoEm + 4) + 1], resolucoes: ['cumprida', 'quebrada'], demanda: 'conversa', outro: g.para, recuperacao: fabricar(FAB, 'recPromessa', g) }), `${P.G.nome} tinha prometido ${g.descricao}`, g.criadoEm);
      for (const f of frases) NI.lerFrase(f, c + 1);
      NI.leitor.expectativas = new Set([...NI.preps.values()].filter((x) => x.estado === 'aberta').map((x) => x.chave));
      NI.revisarPreparacoes(c + 1); GC.atualizar();
      if (c + 1 === nCap && !EXP.semAlternativasPrep && !FIM_PREP.feito) { FIM_PREP.feito = true; NI.encerrarPreparacoes(c + 1); } // sem cena quieta no fim: registra sem nomear
      // v4.85 · P07-F-01: preparação que deixou de estar aberta procura o plantio na memória e resolve a pendência; a paga
      // com relevância vira um eco possível (narrado só no experimento ecoPreparacoes)
      if (PMEM) for (const p of NI.preps.values()) { if (!p.memoria || p.memoria.fim != null || p.estado === 'aberta') continue; const m = PMEM.pagar(p, c + 1); p.memoria.fim = c + 1; if (m) { p.memoria.via = m.via; p.memoria.idade = m.idade; if (p.relevancia >= 0.5 && ['paga', 'revelada', 'cumprida', 'quebrada'].includes(p.estado)) { ecos.push({ cap: c + 1, tipo: p.tipo, estado: p.estado, oque: m.ep.oque, dias: m.ep.dia != null ? diaAgora() - m.ep.dia : null, extra: p.descricao }); if (ecos.length > 8) ecos.shift(); } } }
    }
    marcar('fecho');
    if (opcoes.auditarFontes) auditarFontes(c + 1);
    { const ult0 = capitulos[capitulos.length - 1]; // v4.29 · P15-F-02
      // só quem agiu ou pretendia algo neste capítulo (o elenco cresce com figurantes; o retrato não pode crescer junto)
      const agiram = new Set(NUC.eventosDoCapitulo(c + 1).map((e) => String(NUC.entidadePorId(e.agente)?.chave || '').replace(/^pers:/, '')));
      const ativosCap = Object.keys(P).filter((id) => AG.A[id] && (id === 'G' || agiram.has(id) || (AG.A[id].bdi || []).some((x) => x.cap === c + 1))).slice(0, 12); // retrato do capítulo para o inspetor (mundo no fim dele, agentes, candidatos)
      const ins = { cap: c + 1, titulo: ult0.titulo, mundo: NUC.retrato(ativosCap), agentes: ativosCap.map((id) => { const a = AG.A[id]; return { id, nome: P[id].nome, intencao: a.intencao?.descricao || null, plano: [...(a.intencao?.plano || [])].slice(0, 4), ciclos: (a.bdi || []).filter((x) => x.cap === c + 1).map((x) => ({ intencao: x.intencao || null, acao: x.acao || null, observacao: x.observacao || null })) }; }),
        candidatos: { aceitas: (ult0.frases || []).length, recusadas: OBS.rejCap?.n || 0, porMotivo: { ...(OBS.rejCap?.porMotivo || {}) }, amostra: [...(OBS.rejCap?.amostra || [])] } };
      OBS.inspetor.push(ins); if (FRIO && JANELA_MEM) FRIO.gravar('inspetor', String(c + 1), ins); if (OBS.inspetor.length > 12) OBS.inspetor.shift(); OBS.rejCap = null; }
    { const ult = capitulos[capitulos.length - 1]; HASHES.push(hashTexto(ult.texto)); OBS.porCapitulo.push({ cap: c + 1, ms: Date.now() - OBS.t0Cap, palavras: ult.palavras, eventos: NUC.totalEventos() - idxEvCap });
      if ((c + 1) % 25 === 0 && typeof process !== 'undefined' && process.memoryUsage) OBS.memoriaMB.push({ cap: c + 1, heapMB: Math.round(process.memoryUsage().heapUsed / 1e6) });
      COL.decidir(c + 1, { presentes: [...(MW.sit.presentes || [])] }); /* P18-H-01: os coletivos decidem antes do retrato do capítulo (o salvo inclui as decisões) */
      if (LIM.snapshotACada && (c + 1) % LIM.snapshotACada === 0 && (opcoes.aoSnapshot || ARM)) { OBS.snapshots++; const salvoLeve = ({ tipo: 'motor-narrativo/obra', versaoSalvo: VERSAO_SALVO, versaoMotor: VERSAO_CHECKPOINT, salvoEm: null, leve: true, opcoes: JSON.parse(JSON.stringify(Object.fromEntries(Object.entries(opcoes).filter(([k, v]) => typeof v !== 'function' && !['armazenamento', 'modeloLinguagem', 'retomar', 'controle', '_ecoCheckpoint', 'frio'].includes(k) && !(v && typeof v === 'object' && typeof v.pontuar === 'function'))))), capitulosPlanejados: nCap, capitulosGerados: c + 1, hashes: [...HASHES], capitulos: [] }); opcoes.aoSnapshot?.(salvoLeve); if (ARM) { gravarArm('salvos', pad(c + 1), salvoLeve); gravarArm('nucleo', pad(c + 1), NUC.exportarEstado()); } } }
    if (opcoes.anotar) { const ult = capitulos[capitulos.length - 1]; /* v5.44 · P18-J-02: anotação frase a frase (opcional; não muda o texto) */
      ult.anotacoes = anotarFrases(ult.frases || [], { eventoPorId: (id) => NUC.eventoPorId(id), nomeDe: (x) => NUC.entidadePorId?.(x)?.nome || P[x]?.nome || x, acoes: AG.acoesDoCapitulo(c + 1), intencaoDe: (q) => AG.A[q]?.intencao?.descricao || null, cadeiaDe: (q, acao) => AG.cadeiaDaIntencao(q, acao) }); }
    yield capitulos[capitulos.length - 1];
    if (LIM.capitulosEmMemoria) for (let k = arquivadosAte; k < capitulos.length - LIM.capitulosEmMemoria; k++, arquivadosAte = k) { const x = capitulos[k]; if (x.arquivado) continue; opcoes.arquivar?.({ numero: x.numero, titulo: x.titulo, texto: x.texto, frases: x.frases, palavras: x.palavras }); gravarArm('capitulos', pad(x.numero), { numero: x.numero, titulo: x.titulo, texto: x.texto, frases: x.frases, palavras: x.palavras, hash: HASHES[k] }); x.hash = HASHES[k]; x.resumo = x.texto.slice(x.titulo.length + 1, x.titulo.length + 241).trim(); x.texto = ''; x.frases = []; x.arquivado = true; OBS.arquivados++; } // v4.0 · paginação
    // Z2: modo leve (obras muito longas): depois de entregue, o capítulo guarda só o texto e as frases de núcleo
    // v2.6 · 4.7: as estatísticas guardam um resumo mínimo de cada frase ANTES do modo leve descartar os metadados
    for (const f of capitulos[capitulos.length - 1].frases) { const R = resumoFrases; const fn = f.funcao || funcaoDe(f); R.funcoes[fn] = (R.funcoes[fn] || 0) + 1; R.nF++; if (f.tipo === 'quebra') continue; R.total++; if (!f.op) continue; R.comOp++; const n = f.op.split('.')[0]; R.porOperacao[n] = (R.porOperacao[n] || 0) + 1; (R.matriz[n] ||= {})[fn || '—'] = (R.matriz[n][fn || '—'] || 0) + 1; }
    { // P18-G-02: o diretor no fim do capítulo — explica a distribuição e decide o que o próximo pede
      const cc = capitulos[capitulos.length - 1]; const contagem = {}; let novos = 0; let conflito = false;
      for (const f of cc.frases) { const fn = f.funcao || funcaoDe(f); contagem[fn] = (contagem[fn] || 0) + 1; if (f.quem && P[f.quem] && !NARR.nomesVistos.has(f.quem)) { NARR.nomesVistos.add(f.quem); novos++; } if (['obstaculo', 'incidente', 'aposta', 'pressao', 'interferencia'].includes(f.tipo)) conflito = true; }
      NARR.capsSemConflito = conflito ? 0 : NARR.capsSemConflito + 1;
      const dl = deliberarFuncoes(DIRETOR, { cap: cc.n ?? capitulos.length, contagem, leitor: leitorDoCapitulo({ contagem, novosNomes: Math.max(0, novos - (capitulos.length === 1 ? 2 : 0)), capsSemConflito: NARR.capsSemConflito }) });
      NARR.porCapitulo.push(dl); if (NARR.porCapitulo.length > 30) NARR.porCapitulo.shift();
      NARR.contidas = new Set(dl.pede.slice(-2).filter((fn) => !['representar', 'enunciar'].includes(fn))); NARR.contadorContencao = {};
    }
    if (opcoes.leve) { const cc = capitulos[capitulos.length - 1]; cc.frases = cc.frases.filter((f) => f.tipo === 'nucleo').map((f) => ({ tipo: f.tipo, texto: f.texto, resultado: f.resultado, ...(f.paralela ? { paralela: true } : {}) })); }
    // v4.3/v4.4 · BUG-031: janela de memória — o que pertence a capítulos anteriores aos N últimos sai da RAM para o
    // armazenamento (ou para `arquivarHistorico`); cada subsistema guarda só o que a geração ainda consulta e os totais
    if (JANELA_MEM && c + 1 - JANELA_MEM >= 1) compactarAte(c + 1 - JANELA_MEM);
  }
  for (let i = 0; i < capitulos.length; i++) if (capitulos[i].frioQ) capitulos[i] = FRIO.ler('capq', capitulos[i].numero); // v4.19 · BUG-031-05: o resumo final lê os capítulos inteiros
  const estado = Object.values(P).map((p) => ({ nome: p.nome, energia: p.energia, ferido: p.ferido, vivo: p.vivo, saber: [...p.saber], relacoes: p.rel }));
  const aliases = U.elenco.map((p) => [p.nome, ...(p.apelidos || [])].join('|'));
  const OLC = E.O.todos(FRIO); const OBT = FRIO ? OB.todos(FRIO) : { usados: OB.usados, gatilhos: OB.lista }; // v4.14: obstáculos de volta do frio // v4.10 · P03-C-04: o resumo lê o objetivo inteiro (do frio, se esfriou)
  const objetivos = {
    lista: OLC.map(({ condicao, impossivel, pre, frio: _f, compacto: _c, ...g }) => ({ ...g, dono: P[g.dono]?.nome || g.dono, para: g.para ? P[g.para]?.nome : undefined })),
    log: E.O.log.map((t) => ({ ...t, dono: P[t.dono]?.nome || t.dono })),
    mundo: { ...E.mundo, aliados: [...E.mundo.aliados].map((x) => P[x]?.nome), promessasCumpridas: [...E.mundo.promessasCumpridas] },
    necessidade: Array.from({ length: capitulos.length }, (_, i) => capitulos[i].necessidade),
  };
  // Parte 23: o coração da obra — emoções por personagem, motivos e hierarquia, obstáculos, gatilhos, conhecimento
  const cadeias = OLC.filter((g) => g.dono === 'G' && g.escala !== 'curto').map((g) => ({ descricao: g.descricao, estado: g.estado, escala: g.escala, cadeia: MOT.cadeia(g).map((n) => `${n.nivel}: ${n.descricao}`) }));
  const nomeDe = (id) => P[id]?.nome || id;
  const afR = AF.resumo();
  const afeto = {
    emocoes: { log: afR.log.map((r) => ({ ...r, quem: nomeDe(r.quem), alvo: r.alvo ? nomeDe(r.alvo) : null })), porPersonagem: Object.fromEntries(Object.entries(afR.porPersonagem).map(([k, v]) => [nomeDe(k), v])), humorFinal: Object.fromEntries(Object.entries(afR.humorFinal).map(([k, v]) => [nomeDe(k), v])) },
    motivos: Object.fromEntries(Object.entries(MOT.resumo().perfis).map(([k, v]) => [nomeDe(k), v])),
    cadeias, obstaculos: OB.resumo(), obstaculosLista: OBT.usados, gatilhos: OBT.gatilhos,
    saga: SG.resumo(), escolhasPelaCrenca, catalogos: null,
    conhecimento: { fatos: Object.fromEntries(Object.entries(saberes).map(([f, ids]) => [f, [...ids].map(nomeDe)])), falasBarradas: barradosK3 },
  };
  // Parte 25: mundo (banco de dados), funções do narrador e arco
  const mundo = MW.exportar();
  mundo.fichas = Object.fromEntries(Object.keys(P).filter((id) => P[id].nome && id !== 'inimigo').map((id) => [P[id].nome, MW.ficha(id, {
    tem: { tecnicas: (U.tecnicas[id] || []).map((t) => t.nome), relacoes: Object.fromEntries(Object.entries(P[id].rel || {}).map(([k, v]) => [P[k]?.nome || k, v])) },
    deve: E.O.lista.filter((g) => g.dono === id && g.tipo === 'promessa' && !['concluido', 'frustrado', 'abandonado'].includes(g.estado)).map((g) => g.descricao),
    precisa: MOT.perfil(id)?.necessidade || null,
    quer: E.O.lista.filter((g) => g.dono === id && g.escala !== 'curto' && !['concluido', 'frustrado', 'abandonado'].includes(g.estado)).map((g) => g.descricao).slice(0, 8),
    crencas: [...(P[id].saber || [])].slice(0, 12),
  })]));
  // Parte 26: as classes usadas na obra (herança, comportamentos com a classe de origem, bloqueios)
  const classesUsadas = new Set(['pessoa']); for (const L of mundo.lugares) for (const i of L.inventario) if (i.classe) classesUsadas.add(i.classe);
  mundo.classes = Object.fromEntries([...classesUsadas].map((k) => { const R = resolverClasse(k); return [k, { animado: R.animado, linhagem: R.linhagem, comportamentos: Object.fromEntries(Object.entries(R.comportamentos).map(([n, b]) => [n, { verbos: b.verbos, de: R.origem[n] }])), bloqueios: [...new Set(R.bloqueios.map((b) => b.porque))], atributos: Object.keys(R.atributos) }]; }));
  const funcoes = resumoFrases.funcoes; const nF = resumoFrases.nF;
  const coletivos = { orgs: COL.orgs, contagem: COL.contagem, conflitos: COL.conflitos.slice(-10), decisoes: COL.registro.slice(-15).map(({ evento, ...r }) => ({ ...r, evento })), experimento: EXP.coletivosNaTrama !== false };
  const narrador = { intencaoAutoral: { ...IA.contagem, registro: IA.registro.slice(-15), pendentes: IA.pendentes.map((p) => ({ quem: p.quem, oque: p.oque, cap: p.cap, adiamentos: p.adiamentos })) }, diretor: { porCapitulo: NARR.porCapitulo.slice(-12).map((x) => ({ cap: x.cap, explica: x.explica, pede: x.pede, objetivo: x.objetivo, motivo: x.motivo, urgencias: x.urgencias })), contagem: DIRETOR.contagem, cortes: { ...NARR.decisoesDeCorte }, experimento: !!EXP.diretorNasFuncoes }, pesos: PESO, proporcao: Object.fromEntries(Object.entries(funcoes).map(([k, v]) => [k, +(100 * v / Math.max(1, nF)).toFixed(1)])) };
  const arco = capitulos.length >= 4 ? { alvo: FORMA, desfechos: arcoDosDesfechos({ capitulos }), texto: arcoEmocional(capitulos.map((x) => (x.compacto ? x.valorEmocional : x.texto))) } : { alvo: FORMA };
  G.definirMundo(null);
  // Parte 27: continuidade (relógio, presença, exceções, preparação e pagamento, consequências, mentiras, pendências)
  const continuidade = {
    relogio: REL.exportar(), narrador: NARRADOR, genero: opcoes.genero || U.genero || 'realista',
    saturacao: cont.saturacao || null, retorica: cont.retorica || null, pragmatica: cont.pragmatica || null, duracao: cont.duracao || null, motivosNarrados: MOTIVO_NARRADO.relatorio(), /* P18-B-03 */ registroDeAtributos: (() => { const r = estenderAtributos(U.origem?.atributos || []); return { total: r.total, porFamilia: r.porFamilia, doGenero: (U.origem?.atributos || []).length, recusadas: r.recusadas.map((x) => x.chave + ': ' + x.motivo) }; })(), /* P18-I-01 */ objetivosDuraveis: (() => { const pd = {}, pm = {}; for (const g of E.O.lista) { pd[g.durabilidade] = (pd[g.durabilidade] || 0) + 1; pm[g.mutabilidade] = (pm[g.mutabilidade] || 0) + 1; } return { porDurabilidade: pd, porMutabilidade: pm, recusadas: E.O.mudancas?.recusadas || 0, transformadas: E.O.mudancas?.transformadas || 0, expirados: E.O.mudancas?.expirados || 0, recusas: (E.O.mudancas?.recusas || []).slice(-5) }; })(), /* P18-C-01 */ situacoesCompostas: !EXP.semCenasPorSituacao ? { compostas: SIT.compostas, invalidas: SIT.invalidas, usadas: SIT.usadas, narradas: SIT.narradas, porConflito: { ...SIT.porConflito }, ultimas: SIT.ultimas.slice() } : null, /* P12-A-01 */ dramatizacao: EXP.semDramatizacao ? null : { dramatizadas: 0, semFala: 0, porAto: {}, ...cont.dramatizacao, ultimas: cont.dramatizacao?.ultimas || [] }, finalidadesDescricao: cont.finalidades || null, descricoesSemFinalidade: cont.descricoesSemFinalidade || 0, // v4.60–61
    chegadasNarradas: cont.chegadasNarradas, falasDeAusentesSemReparo: cont.falasDeAusentesSemReparo, curasPeloTempo: cont.curasPeloTempo, prenuncios: cont.prenuncios,
    cobrancas: cont.cobrancas, cobrancasPendentes: agenda.length, mentiras: cont.mentiras, ironias: cont.ironias, ...(cont.teoriaDaMente ? { teoriaDaMente: { ...cont.teoriaDaMente, crencas: TOM.tamanho, custo: { ...TOM.custo } } } : {}), /* P18-F-02 */ exposicoesFocalizadas: cont.exposicoesFocalizadas,
    excecoes: { usadas: mundo.excecoesUsadas, narradas: cont.excecoesNarradas, orcamentoPor10Caps: mundo.orcamentoExcecoes.limite },
    plantados: { total: mundo.plantados.length, colhidos: mundo.plantados.filter((x) => x.colhido).length, abertos: mundo.plantados.filter((x) => !x.colhido).slice(-20) },
    comoSoube: cont.comoSoube,
    pendencias: { pistas: mundo.situacao.pistasAbertas, promessas: E.O.lista.filter((g) => g.tipo === 'promessa' && !['concluido', 'frustrado', 'abandonado'].includes(g.estado)).map((g) => g.descricao), mentirasNaoDescobertas: cont.mentiras.filter((m) => !m.desmentida).map((m) => m.mentira), cobrancasAgendadas: agenda.map((a) => ({ dia: a.dia, quem: P[a.quem]?.nome, motivo: a.motivo })) },
  };
  const rede = RD.exportar(resumoFrases);
  sincObjetivos(E.O);
  const nucleo = (() => {
    const x = NUC.exportar(); const C = NUC.consultas; const Es = NUC.estado;
    const fato0 = Object.keys(Es.saber)[0]; const obj0 = Object.keys(Es.posse)[0];
    const ultCons = [...NUC.eventos].reverse().find((ev) => ev.tipo === 'consequencia');
    x.exemplos = { quemSabe: fato0 ? C.quemSabe(fato0.slice(0, 30)) : [], objetosComDono: Object.keys(Es.posse).slice(0, 6).map((id) => C.quemPossui(NUC.entidadePorId?.(id)?.nome || '')[0]).filter(Boolean), objetivosAtivosDoProtagonista: C.objetivosAtivos(NUC.pers('G')), porQueUltimaConsequencia: ultCons ? C.porQue(ultCons.id) : [], promessasPendentes: C.promessasPendentes(), ondeEstavaOProtagonistaNoCap1: C.ondeEstava(P.G.nome, 1) };
    x.frasesComEvento = capitulos.reduce((n, cp) => n + (cp.compacto ? cp.frasesComEvento : cp.frases.filter((f) => f.evento).length), 0);
    return x;
  })();
  const metas = { ...MT.exportar(P), maisPesados: OLC.filter((g) => g.dono === 'G').map((g) => ({ descricao: g.descricao, escala: g.escala, estado: g.estado, prazo: g.prazo ?? null, aposta: g.aposta || null, peso: pesoObjetivo(g, nCap) })).sort((a, b) => b.peso - a.peso).slice(0, 12) };
  const memoria = { ...MEM.exportar(), camadasDoProtagonista: MEM.camadas('G', { narrativa: { perguntasAbertas: rede.questoes.emAberto.length, pendencias: rede.questoes.emAberto.slice(0, 8) }, discursiva: { leitorJaSabe: (mundo.leitorSabe || []).length ?? null }, leitor: { expostos: (mundo.leitorSabe || []).length }, autoral: (() => { const sg = SG.resumo(); const ps = [...(NI._estado().pinos.preps?.values() || [])]; return { livros: sg.livros.length, livroAtual: SG.livro?.titulo ?? null, arcoAtual: SG.arco?.tipo ?? SG.arco?.id ?? null, preparacoesAbertas: ps.filter((p) => p.estado === 'aberta').length, preparacoesPagas: ps.filter((p) => p.estado === 'paga').length }; })() }), resumos: MEM.resumos.slice(-12) };
  const agentes = AG.exportar();
  const narrativa = { ...NI.exportar(), causal: GC.exportar(), cascata: CAS.exportar() };
  const CF0 = CRIT.fora; const nCrit = CF0.n + CRIT.capitulos.length; // v4.4: o acumulado dos capítulos que saíram da memória + os da janela
  const media0 = (k) => +(CRIT.capitulos.reduce((a, x) => a + x[k], CF0[k]) / Math.max(1, nCrit)).toFixed(2);
  const critica = { versaoCalibracao: VERSAO_CALIBRACAO, pesos: PESOS_CRIT, pesosIniciais: PESOS_INICIAIS, notaMedia: media0('total'), notaAntesDaRevisao: media0('antes'), dimensoesMedias: Object.fromEntries(Object.keys(PESOS_INICIAIS).map((d) => [d, +(CRIT.capitulos.reduce((a, x) => a + x.dimensoes[d], CF0.dimensoes[d] || 0) / Math.max(1, nCrit)).toFixed(1)])), capitulosComTeto: CF0.comTeto + CRIT.capitulos.filter((x) => x.teto < 100).length, ocorrenciasPorCritico: CRIT.capitulos.reduce((m, x) => { for (const [k, v] of Object.entries(x.criticas.porCritico)) m[k] = (m[k] || 0) + v; return m; }, { ...CF0.porCritico }), ocorrenciasPorCodigo: CRIT.capitulos.reduce((m, x) => { for (const [k, v] of Object.entries(x.criticas.porCodigo)) m[k] = (m[k] || 0) + v; return m; }, { ...CF0.porCodigo }), barradasNaGeracao: { ...CRIT.barradas, 'TEMP-RETROCESSO': REL.retrocessosEvitados }, revisao: CRIT.revisao, candidatos: { ...CRIT.candidatos, ligada: SELECAO, media: +(CRIT.candidatos.gerados / Math.max(1, CRIT.candidatos.decisoes)).toFixed(2) }, porCapitulo: CRIT.capitulos.slice(-40).map(({ motivos, ...x }) => ({ ...x, criticas: { total: x.criticas.total, duras: x.criticas.duras, impactoPorMil: x.criticas.impactoPorMil } })), motivosUltimo: CRIT.capitulos[CRIT.capitulos.length - 1]?.motivos || null };
  const linguagem = { discurso: DISC.stats, dialogo: DLG.exportar(), diversidade: DIV.stats, repeticaoSemantica: repeticaoSemantica(capitulos.flatMap((cc) => (cc.compacto ? [] : cc.frases))), colocacoes: LING.colocacoes, frasesPelaGramatica: LING.sintaxe, tentativasPelaGramatica: LING.sintaxeTentativas, gramatica: { acoes: LING.totAcoes, comGramatica: LING.totGram, proporcao: LING.totAcoes ? +(LING.totGram / LING.totAcoes).toFixed(3) : 0, porCapitulo: LING.porCap.map((x) => ({ ...x })), moldesQueDecidemFato: LING.totMoldesFato, exemplosMoldesComFato: LING.moldesFato.map((x) => ({ ...x })) }, focalizacao: FOC.stats, narrador: FOC.narrador, distanciaNarrativa: FOC.distancia, modeloDeLinguagem: LM ? LM.tamanho() : null };
  const criatividade = { figurantesNomeados: CRIA ? CRIA.gerados.map(({ nome, genero, oficio, funcao, origem, regras }) => ({ nome, genero, oficio, funcao, origem, regras })) : null, ideias: compor({ P, U, rnd: gerador(String(opcoes.semente ?? 'obra') + '|ideias'), n: 3 }) };
  const aprendizado = APR ? { versao: APR.versao, construcoesRejeitadas: APR.rejeitadas, regras: APR.regras, ...APR.stats } : null;
  const totMs = OBS.porCapitulo.reduce((x, y) => x + y.ms, 0);
  const observabilidade = { limites: LIM, orcamentos: ORC ? ORC.exportar() : null, /* P15-D-01 */ tempoTotalMs: totMs, msPorCapitulo: +(totMs / Math.max(1, OBS.porCapitulo.length)).toFixed(0), fases: OBS.fases, porCapitulo: OBS.porCapitulo.slice(-200), memoriaMB: OBS.memoriaMB, rejeicoesPorMotivo: OBS.motivos, rejeitadasAmostra: OBS.rejeitadas, inspetor: JSON.parse(JSON.stringify(OBS.inspetor)), orcamentoEstourado: OBS.orcamentoEstourado, vazamentos: OBS.vazamentos ? { ...OBS.vazamentos, emissoes: emissoesEmTentativa } : null, capitulosArquivados: OBS.arquivados, snapshots: OBS.snapshots, hashes: HASHES, eventos: NUC.totalEventos(), ...(JANELA_MEM ? { janelaMemoria: JANELA_MEM, paginas: OBS.paginas || 0, eventosPaginados: OBS.eventosPaginados || 0, relacoesPaginadas: OBS.relacoesPaginadas || 0, episodiosNoFrio: OBS.episodiosNoFrio || 0, memoriasNoFrio: OBS.memoriasNoFrio || 0, frio: FRIO?.estatisticas() || null } : {}), ...(OBS.retomadaEm != null ? { retomadaEm: OBS.retomadaEm } : {}), checkpoints: OBS.checkpoints || 0, ...(opcoes.auditarFontes ? { fontes: FONTES } : {}) };
  const multiverso = VIAJ ? { viajante: VIAJ.identidade.nome, origem: VIAJ.origem.nome, destino: U.nome, relatorio: VIAJ.relatorio } : null;
  const canone = { ...avaliarCanone(U.eventosCanonicos, capitulos, { nivel: NIVEL_CANONE }), inseridosNoPlano: CANONE_PLANO.inseridos };
  for (const x of capitulos) if (x.frioCap) { Object.assign(x, FRIO.ler('cap', x.numero)); delete x.frioCap; } // v4.12: o resumo final volta inteiro
  const saida = { universo: U.nome, universoId: U.id, versaoPacote: U.versao, multiverso, canone, aprendizado, criatividade, observabilidade, nucleo, memoria, agentes, coletivos, narrativa, arcosNarrativos: ARC.exportar(), temas: THM ? THM.exportar() : null, preparacoesNaMemoria: PMEM ? PMEM.exportar() : null, paralelos: PAR ? PAR.exportar() : null, dimensoes: DIM.exportar(), leitorInformacional: LI.exportar(), perguntasNarrativas: PN.exportar(), linguagem, critica, rede, metas, capitulos, registro, estado, objetivos, afeto, mundo, narrador, arco, continuidade, personagens: aliases, palavras: capitulos.reduce((s, c) => s + c.palavras, 0) };
  // v4.72 · BUG-037: fora do piloto, os dados estruturados saem com os termos do universo (o texto dos capítulos já sai)
  const VD = VOC.ativo ? (x) => adaptarDados(x, VOC.adaptar) : (x) => x;
  if (VOC.ativo) for (const k of Object.keys(saida)) if (k !== 'capitulos') saida[k] = VD(saida[k]);
  const comVoc = (f) => (VOC.ativo ? (...a) => VD(f(...a)) : f); // consultas da obra pronta também saem nos termos do universo
  Object.defineProperty(saida, 'nucleoAPI', { value: NUC, enumerable: false });
  // v4.27 · P06-C-02: as sete perguntas de um acontecimento (por quê, quem, condições, objetivo, mudança, efeitos, consequências)
  Object.defineProperty(saida, 'perguntar', { value: comVoc((id) => GC.perguntas(id, { cascata: CAS })), enumerable: false });
  Object.defineProperty(saida, 'grafoCausal', { value: GC, enumerable: false });
  Object.defineProperty(saida, 'memoriaAPI', { value: MEM, enumerable: false });
  Object.defineProperty(saida, 'agentesAPI', { value: AG, enumerable: false });
  Object.defineProperty(saida, 'redeAPI', { value: RD, enumerable: false }); // v4.74: perguntas do leitor (consulta e teste)
  Object.defineProperty(saida, 'objetivosAPI', { value: E.O, enumerable: false });
  Object.defineProperty(saida, 'persistir', { value: async () => { await Promise.all(ESCRITAS.todas); if (ARM) await ARM.put('obra', 'resumo', { universo: U.id, capitulos: capitulos.length, palavras: saida.palavras, hashes: HASHES }); return { escritas: NESCRITAS, erros: OBS.errosArmazenamento || 0, ultimoErro: OBS.ultimoErroArmazenamento || null }; }, enumerable: false });
  Object.defineProperty(saida, 'hashes', { value: [...HASHES], enumerable: false }); // v4.67 · P02-E-02: a exportação confere cada capítulo lido do armazenamento
  Object.defineProperty(saida, 'lerCapitulo', { value: async (n) => { const x = capitulos[n - 1]; if (!x) return null; if (!x.arquivado) return x; if (!ARM) throw new Error(`capítulo ${n} arquivado sem armazenamento: use opcoes.armazenamento ou o callback arquivar`); await Promise.all(ESCRITAS.todas); return ARM.get('capitulos', pad(n)); }, enumerable: false });
  Object.defineProperty(saida, 'viajante', { value: () => exportarViajante({ P, AG, E, NUC, U, capitulos, registro: [...REGISTRO_VIAJANTE, ...registro] }), enumerable: false }); // v4.0: para atravessar a outro universo
  // v4.30 · P04-C: resumos estruturados (cena e capítulo, do histórico pelo índice) e consolidação em arco, saga e obra (dos de baixo)
  Object.defineProperty(saida, 'resumir', { value: comVoc((n) => resumirCapitulo(NUC, n)), enumerable: false });
  Object.defineProperty(saida, 'consolidar', { value: comVoc(() => { const caps = capitulos.map((x, i) => resumirCapitulo(NUC, i + 1)); const lv = SG.resumo()?.livros || []; const livros = lv.length ? [{ n: 1, titulo: 'piloto', inicio: 1, fim: lv[0].inicio - 1 }, ...lv] : null; return { capitulos: caps, ...consolidarObra(caps, { arcoDe: (n) => { const r = RASTRO.get(n) || (FRIO ? FRIO.ler('rastro', String(n)) : null); return r?.arco ?? null; }, livros }) }; }), enumerable: false });
  Object.defineProperty(saida, 'inspecionar', { value: comVoc((n) => OBS.inspetor.find((x) => x.cap === n) || (FRIO ? FRIO.ler('inspetor', String(n)) ?? null : null)), enumerable: false }); // v4.29 · P15-F-02
  Object.defineProperty(saida, 'rastroDoCapitulo', { value: comVoc((n) => RASTRO.get(n) || (FRIO ? FRIO.ler('rastro', String(n)) ?? null : null)), enumerable: false }); // v4.29 · P15-F-01
  Object.defineProperty(saida, 'narrativaAPI', { value: { NI, GC, CAS }, enumerable: false }); // consultas e reconstrução em memória (não vai para JSON)
  return saida;
}

/** Agrupa as frases em parágrafos: fala sozinha, ações e descrições em blocos de até 4. */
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
