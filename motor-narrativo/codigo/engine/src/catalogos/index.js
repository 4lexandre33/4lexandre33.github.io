/**
 * Catálogos do abstrato ao concreto (Parte 24, faixas 167–173). Todos os esquemas foram escritos para o motor.
 *
 * Níveis: ABSTRATO (16 desejos de Reiss × camada de Maslow × orientação aproximar/manter/evitar × tipo de objetivo
 * de Schank e Abelson) → DOMÍNIO de vida → GENÉRICO (esquema com espaços tipados) → CONCRETO (esquema preenchido com
 * o vocabulário curado; calculado pelo número, nunca guardado) → INSTÂNCIA (o objetivo vivo na obra).
 */
import { criarCatalogo, realizar } from './esquema.js';
import { VOCAB, PRAZOS, sn } from './vocab.js';
import { DESEJOS } from '../motivos.js';

const M = (desejo, orientacao, tipo, dominio, plano, sucesso, fracasso, opostos, lista) =>
  lista.map(([gen, alvo], k) => ({ id: `${desejo}.${orientacao}.${k}`, gen, meta: { desejo, camada: DESEJOS[desejo]?.camada, orientacao, tipo, dominio, plano: Array.isArray(plano) ? plano[k] : plano, sucesso, fracasso, opostos, alvo } }));

// ── MOTIVOS (faixa 168) ─────────────────────────────────────────────────────────────────────────────
const MOTIVOS = [
  ...M('familia', 'aproximar', 'realizacao', 'família', ['recuperar', 'descobrir', 'cumprir', 'reunir', 'reconciliar', 'salvar'], 'alegria', 'tristeza', ['independencia', 'poder'], [
    ['recuperar {posse} {de:parente}', '{posse} {de:parente}'], ['descobrir o paradeiro {de:parente}', 'o paradeiro {de:parente}'],
    ['cumprir a última vontade {de:parente}', 'a última vontade {de:parente}'], ['reunir a família {em:lugarGrande}', 'a família'],
    ['fazer as pazes {com:parente}', '{parente}'], ['salvar {parente} {de:fenomeno}', '{parente}']]),
  ...M('familia', 'manter', 'preservacao', 'família', ['proteger', 'proteger', 'pagar', 'proteger'], 'alivio', 'medo', ['independencia'], [
    ['proteger {parente} {de:ameaca}', '{parente}'], ['manter {bemFamilia} nas mãos da família', '{bemFamilia}'],
    ['pagar a dívida {de:parente}', 'a dívida {de:parente}'], ['manter {parente} longe {de:ameaca}', '{parente}']]),
  ...M('vinganca', 'aproximar', 'realizacao', 'justiça pessoal', ['vingar', 'vingar', 'descobrir', 'recuperar', 'expor', 'vingar'], 'alivio', 'raiva', ['tranquilidade', 'aceitacao'], [
    ['vingar a morte {de:parente}', 'a morte {de:parente}'], ['fazer {ameacaHumana} pagar pelo que fez {a:parente}', '{ameacaHumana}'],
    ['descobrir quem incendiou {lugar}', 'o incêndio {de:lugar}'], ['recuperar {bemFamilia} que {grupo} ~grupo:tomou|tomaram~ {de:parente}', '{bemFamilia}'],
    ['expor {pessoa} que traiu {parente}', '{pessoa}'], ['punir {grupo} pela traição {de:laco}', '{grupo}']]),
  ...M('poder', 'aproximar', 'realizacao', 'poder', ['conquistar', 'derrubar', 'conquistar', 'conquistar'], 'orgulho', 'frustracao', ['tranquilidade', 'idealismo'], [
    ['tomar o controle {de:grupo}', 'o controle {de:grupo}'], ['derrubar {pessoaPoder} {de:lugarGrande}', '{pessoaPoder}'],
    ['conquistar {bemPoder} {em:grupo}', '{bemPoder}'], ['governar {lugarGrande}', '{lugarGrande}']]),
  ...M('poder', 'manter', 'preservacao', 'poder', ['defender', 'proteger'], 'orgulho', 'medo', ['idealismo'], [
    ['impedir que {grupo} tome {lugarGrande}', '{lugarGrande}'], ['manter {bemPoder} contra a ambição {de:grupo}', '{bemPoder}']]),
  ...M('independencia', 'evitar', 'delta', 'liberdade', ['fugir', 'fugir', 'pagar', 'recuperar', 'fugir'], 'alivio', 'frustracao', ['familia', 'ordem', 'aceitacao'], [
    ['sair de baixo das ordens {de:grupo}', 'a liberdade'], ['deixar {lugar} para sempre', '{lugar}'],
    ['pagar a dívida {com:pessoa} e ficar livre', 'a dívida'], ['recuperar {bemPessoal}', '{bemPessoal}'], ['fugir {de:grupo}', 'a fuga']]),
  ...M('curiosidade', 'aproximar', 'realizacao', 'saber', ['descobrir', 'descobrir', 'decifrar', 'descobrir', 'aprender', 'descobrir'], 'alegria', 'frustracao', ['tranquilidade', 'ordem'], [
    ['descobrir a verdadeira origem {de:posse}', 'a origem {de:posse}'], ['descobrir o que aconteceu {em:lugar}', 'o que aconteceu {em:lugar}'],
    ['decifrar {escrita}', '{escrita}'], ['encontrar a entrada secreta {de:lugarGuarda}', 'a entrada secreta {de:lugarGuarda}'],
    ['aprender o ofício {de:pessoa}', 'o ofício {de:pessoa}'], ['entender a fraqueza {de:ameaca}', 'a fraqueza {de:ameaca}']]),
  ...M('aceitacao', 'aproximar', 'realizacao', 'pertencimento', ['convencer', 'convencer', 'superar', 'convencer'], 'alegria', 'vergonha', ['independencia'], [
    ['ser aceito {por:grupo}', '{grupo}'], ['conquistar o respeito {de:laco}', 'o respeito {de:laco}'],
    ['provar o próprio valor diante {de:grupo}', 'o próprio valor'], ['ganhar a bênção {de:parente}', 'a bênção {de:parente}']]),
  ...M('ordem', 'manter', 'preservacao', 'comunidade', ['defender', 'defender', 'reconstruir', 'defender'], 'alivio', 'frustracao', ['independencia', 'vinganca'], [
    ['restaurar a paz {em:lugarGrande}', 'a paz {em:lugarGrande}'], ['fazer valer a lei {em:lugarGrande}', 'a lei'],
    ['reconstruir {lugar}', '{lugar}'], ['organizar a defesa {de:lugarGrande} contra {ameaca}', '{lugarGrande}']]),
  ...M('poupanca', 'manter', 'instrumental', 'dinheiro', ['pagar', 'conseguir', 'proteger', 'pagar'], 'alivio', 'medo', ['honra', 'idealismo'], [
    ['pagar a dívida {de:parente}', 'a dívida {de:parente}'], ['juntar dinheiro para comprar {posse}', '{posse}'],
    ['salvar {bemFamilia} da ruína', '{bemFamilia}'], ['cobrar o que {pessoa} devia', 'a dívida {de:pessoa}']]),
  ...M('honra', 'aproximar', 'realizacao', 'honra', ['cumprir', 'expor', 'cumprir', 'superar'], 'orgulho', 'vergonha', ['poupanca', 'tranquilidade'], [
    ['cumprir a promessa feita {a:parente}', 'a promessa feita {a:parente}'], ['limpar o nome {de:parente}', 'o nome {de:parente}'],
    ['devolver {posse} {a:pessoa}', '{posse}'], ['vencer {laco} num duelo justo', '{laco}']]),
  ...M('idealismo', 'aproximar', 'delta', 'justiça', ['derrubar', 'derrubar', 'defender', 'convencer', 'salvar'], 'orgulho', 'raiva', ['poder', 'poupanca'], [
    ['libertar {lugarGrande} {de:pessoaPoder}', '{lugarGrande}'], ['acabar com a injustiça {de:grupo}', 'a injustiça {de:grupo}'],
    ['proteger os mais fracos {de:lugarGrande}', 'os mais fracos'], ['mudar as regras {de:grupo}', 'as regras {de:grupo}'], ['salvar {lugarGrande} {de:fenomeno}', '{lugarGrande}']]),
  ...M('contato', 'aproximar', 'prazer', 'amizade', ['reconciliar', 'reunir', 'proteger', 'convencer'], 'alegria', 'tristeza', ['independencia'], [
    ['fazer as pazes {com:laco}', '{laco}'], ['reencontrar {laco}', '{laco}'], ['ficar ao lado {de:laco} até o fim', '{laco}'], ['conquistar a amizade {de:pessoa}', 'a amizade {de:pessoa}']]),
  ...M('status', 'aproximar', 'realizacao', 'reconhecimento', ['superar', 'conquistar', 'superar', 'superar'], 'orgulho', 'vergonha', ['tranquilidade'], [
    ['vencer o torneio {de:lugarGrande}', 'o torneio {de:lugarGrande}'], ['ganhar {bemPoder}', '{bemPoder}'], ['superar {laco}', '{laco}'], ['ter o nome lembrado {em:lugarGrande}', 'o próprio nome']]),
  ...M('romance', 'aproximar', 'prazer', 'amor', ['convencer', 'convencer', 'proteger', 'reunir'], 'alegria', 'tristeza', ['independencia', 'honra'], [
    ['conquistar o coração {de:pessoaRomance}', 'o coração {de:pessoaRomance}'], ['casar {com:pessoaRomance}', '{pessoaRomance}'],
    ['proteger {pessoaRomance} {de:ameaca}', '{pessoaRomance}'], ['reencontrar {pessoaRomance} {em:lugar}', '{pessoaRomance}']]),
  ...M('comer', 'manter', 'satisfacao', 'sobrevivência', ['conseguir', 'proteger'], 'alivio', 'medo', ['status'], [
    ['conseguir comida para {lugarGrande} durante {fenomenoLongo}', 'comida para {lugarGrande}'], ['salvar a colheita {de:fenomeno}', 'a colheita']]),
  ...M('exercicio', 'aproximar', 'realizacao', 'corpo', ['superar', 'atravessar', 'superar'], 'orgulho', 'frustracao', ['tranquilidade'], [
    ['vencer {pessoa} numa prova de força', '{pessoa}'], ['atravessar {lugarDificil} a pé', '{lugarDificil}'], ['treinar até superar {laco}', '{laco}']]),
  ...M('tranquilidade', 'evitar', 'crise', 'segurança', ['fugir', 'esconder', 'fugir', 'convencer', 'proteger'], 'alivio', 'medo', ['vinganca', 'status', 'poder'], [
    ['fugir {de:ameaca}', '{ameaca}'], ['esconder {parente} {de:grupo}', '{parente}'], ['encontrar um lugar seguro longe {de:ameaca}', 'um lugar seguro'],
    ['evitar a guerra entre {grupo} e {grupo2}', 'a paz'], ['manter {lugar} longe {de:fenomeno}', '{lugar}']]),
];

// ── PLANOS (faixa 169): método → passos; cada passo tem uma operação, uma cena e um texto ({A} alvo, {L} lugar, {P} pessoa)
const P = (nome, passos) => ({ nome, passos: passos.map(([op, x]) => ({ op, x })) });
export const PLANOS = {
  recuperar: [P('investigar e tomar de volta', [['descobrir', 'descobrir onde estava {A}'], ['deslocar', 'chegar até {L}'], ['obter', 'pegar {A} sem ser visto'], ['enfrentar', 'escapar de quem guardava {A}']]),
    P('negociar', [['descobrir', 'achar quem tinha {A}'], ['negociar', 'oferecer uma troca justa por {A}'], ['convencer', 'convencer {P} a cumprir o trato']]),
    P('desafiar o dono atual', [['preparar', 'se preparar para disputar {A}'], ['enfrentar', 'desafiar quem estava com {A}'], ['obter', 'levar {A} de volta para casa']])],
  proteger: [P('vigiar', [['preparar', 'reforçar a guarda em volta de {A}'], ['descobrir', 'descobrir de onde viria o perigo'], ['enfrentar', 'enfrentar a primeira ameaça a {A}']]),
    P('esconder', [['esconder', 'tirar {A} de vista'], ['deslocar', 'levar {A} para {L}'], ['convencer', 'convencer {P} a guardar o segredo']]),
    P('juntar defensores', [['reunir', 'reunir gente disposta a defender {A}'], ['preparar', 'treinar os voluntários'], ['enfrentar', 'resistir ao primeiro ataque']])],
  descobrir: [P('investigar', [['descobrir', 'juntar as primeiras pistas sobre {A}'], ['convencer', 'fazer {P} contar o que sabia'], ['descobrir', 'ligar as pistas'], ['revelar', 'confirmar a verdade sobre {A}']]),
    P('buscar a fonte', [['deslocar', 'ir até {L}, onde havia registros'], ['obter', 'conseguir acesso aos registros'], ['descobrir', 'ler o que ninguém tinha lido sobre {A}']])],
  vingar: [P('caçar o culpado', [['descobrir', 'descobrir quem estava por trás de {A}'], ['deslocar', 'seguir o rastro até {L}'], ['preparar', 'se preparar para o confronto'], ['enfrentar', 'confrontar o culpado']]),
    P('justiça em público', [['descobrir', 'juntar provas sobre {A}'], ['convencer', 'convencer {P} a testemunhar'], ['revelar', 'expor o culpado diante de todos']])],
  conquistar: [P('merecer', [['preparar', 'provar que merecia {A}'], ['convencer', 'ganhar o apoio de {P}'], ['revelar', 'reivindicar {A} em público']]),
    P('disputar', [['descobrir', 'conhecer os rivais na disputa por {A}'], ['enfrentar', 'vencer o rival mais forte'], ['negociar', 'firmar alianças para garantir {A}']])],
  fugir: [P('escapar', [['preparar', 'planejar a saída em segredo'], ['obter', 'conseguir o necessário para partir'], ['deslocar', 'partir de noite, sem olhar para trás'], ['esconder', 'apagar o próprio rastro']])],
  convencer: [P('ganhar a confiança', [['convencer', 'puxar conversa sem pressa'], ['cuidar', 'ajudar quando ninguém pedia'], ['revelar', 'dizer o que sentia de verdade']]),
    P('mostrar com fatos', [['preparar', 'fazer algo que provasse o próprio valor'], ['revelar', 'mostrar o resultado a quem importava'], ['convencer', 'pedir, enfim, o que queria']])],
  salvar: [P('curar', [['descobrir', 'descobrir o que podia salvar {A}'], ['deslocar', 'buscar o remédio em {L}'], ['cuidar', 'cuidar até o perigo passar']]),
    P('resgatar', [['descobrir', 'descobrir onde {A} corria perigo'], ['deslocar', 'chegar a tempo'], ['enfrentar', 'tirar {A} do perigo']])],
  reconciliar: [P('conversa franca', [['convencer', 'procurar o outro depois de muito tempo'], ['revelar', 'admitir o próprio erro'], ['negociar', 'aceitar as condições para recomeçar']])],
  derrubar: [P('reunir a oposição', [['descobrir', 'descobrir os segredos de {A}'], ['reunir', 'reunir quem também queria a queda'], ['revelar', 'expor {A} diante do povo'], ['enfrentar', 'resistir à reação']])],
  defender: [P('defesa', [['reunir', 'reunir os moradores'], ['preparar', 'erguer defesas para {A}'], ['enfrentar', 'resistir ao ataque']]),
    P('acordo', [['descobrir', 'descobrir o que o outro lado queria'], ['negociar', 'propor um acordo'], ['convencer', 'fazer todos aceitarem os termos']])],
  pagar: [P('trabalho', [['preparar', 'aceitar trabalho de qualquer tipo'], ['obter', 'juntar o valor aos poucos'], ['negociar', 'quitar {A} e pedir o recibo']]),
    P('novo acordo', [['convencer', 'pedir mais prazo a {P}'], ['negociar', 'oferecer outra forma de pagar {A}']])],
  cumprir: [P('promessa', [['preparar', 'lembrar exatamente o que tinha prometido'], ['deslocar', 'ir até onde a promessa levava'], ['decidir', 'cumprir {A} mesmo quando custava caro']])],
  superar: [P('treino', [['preparar', 'treinar todos os dias'], ['enfrentar', 'testar a si mesmo contra {A}'], ['preparar', 'corrigir o que tinha falhado']])],
  reunir: [P('reunir', [['descobrir', 'descobrir onde cada um estava'], ['deslocar', 'viajar atrás deles'], ['convencer', 'convencer cada um a voltar']])],
  esconder: [P('sumir', [['esconder', 'mudar de lugar sem avisar ninguém'], ['convencer', 'inventar uma história que convencesse'], ['esconder', 'manter a mentira de pé']])],
  decifrar: [P('decifrar', [['descobrir', 'estudar {A} linha por linha'], ['deslocar', 'procurar em {L} quem entendesse aquela escrita'], ['descobrir', 'achar a chave que faltava']])],
  expor: [P('provas', [['descobrir', 'juntar provas contra {A}'], ['esconder', 'guardar as provas em lugar seguro'], ['revelar', 'mostrar a verdade a quem importava']])],
  aprender: [P('aprendiz', [['convencer', 'pedir para ser aceito como aprendiz'], ['preparar', 'aprender o básico com paciência'], ['preparar', 'fazer o primeiro trabalho sozinho']])],
  reconstruir: [P('obra', [['reunir', 'juntar ajuda e material'], ['preparar', 'erguer de novo {A}'], ['negociar', 'convencer os vizinhos a voltar']])],
  atravessar: [P('travessia', [['preparar', 'preparar a travessia'], ['deslocar', 'atravessar {A}'], ['enfrentar', 'sobreviver ao pior trecho']])],
  conseguir: [P('buscar', [['descobrir', 'descobrir onde ainda havia o que faltava'], ['negociar', 'trocar o que tinha pelo necessário'], ['deslocar', 'trazer tudo de volta em segurança']])],
};
/** Operação → tipo de cena do gerador. */
export const CENA_DA_OPERACAO = { descobrir: 'investigacao', deslocar: 'viagem', obter: 'segredo', convencer: 'conversa', negociar: 'alianca', enfrentar: 'luta', preparar: 'treino', esconder: 'segredo', revelar: 'politica', cuidar: 'cura', reunir: 'alianca', decidir: 'decisao' };
/** Desfecho de cada operação ({S} quem, {X} o passo no infinitivo). Quatro resultados de Swain. */
export const DESFECHO_DA_OPERACAO = {
  _: { sim: ['Deu certo: {S} conseguiu {X}.', 'No fim do dia, {S} tinha conseguido {X}, e o passo seguinte ficou claro.'], simMas: ['{S} conseguiu {X}, mas a um preço que ainda ia cobrar.', '{S} conseguiu {X}, só que alguém percebeu o interesse dele.'], nao: ['{S} tentou {X} e não chegou a lugar nenhum.', 'Não foi dessa vez: {X} ficou para depois.'], naoEPior: ['{S} tentou {X} e acabou chamando a atenção de quem não devia.', 'Tentar {X} deu errado, e o erro custou mais do que o tempo perdido.'] },
  enfrentar: { sim: ['{S} enfrentou o que precisava enfrentar e venceu: {X}, feito.'], simMas: ['{S} venceu, mas saiu ferido: {X} tinha custado caro.'], nao: ['{S} teve de recuar; {X} ainda não era possível.'], naoEPior: ['{S} perdeu a luta e o terreno: {X} ficou mais longe.'] },
  convencer: { sim: ['As palavras certas vieram, e {S} conseguiu {X}.'], simMas: ['{S} conseguiu {X}, mas teve de prometer algo em troca.'], nao: ['Ninguém se deixou convencer: {X} não aconteceu.'], naoEPior: ['A conversa azedou, e {X} virou uma briga.'] },
  descobrir: { sim: ['Uma peça se encaixou, e {S} conseguiu {X}.'], simMas: ['{S} conseguiu {X}, mas a resposta trouxe outra pergunta.'], nao: ['A pista esfriou antes que {S} conseguisse {X}.'], naoEPior: ['Procurando {X}, {S} descobriu que alguém sabia que ele procurava.'] },
  deslocar: { sim: ['A viagem correu sem surpresas, e {S} conseguiu {X}.'], simMas: ['{S} conseguiu {X}, mas o caminho tinha sido mais duro do que parecia.'], nao: ['O caminho fechou, e {X} teve de esperar.'], naoEPior: ['No meio do caminho, {S} se perdeu: {X} virou um problema maior.'] },
};
export const OPERACOES = Object.keys(CENA_DA_OPERACAO);

// ── OBSTÁCULOS (faixa 172): classe, força e modos de vencer
const O = (classe, forca, vencer, gen) => ({ id: `${classe}.${gen.slice(0, 18)}`, gen, meta: { classe, ativo: classe.startsWith('A'), forca, vencer } });
const OBSTACULOS = [
  O('P1', 2, ['contornar', 'superar'], 'o caminho até {lugar} estava bloqueado por {um:fenomeno}'), O('P1', 3, ['superar', 'aceitar'], '{lugar} ficava do outro lado {de:lugarDificil}'),
  O('P1', 2, ['contornar', 'superar'], 'a entrada {de:lugarGuarda} estava trancada por dentro'), O('P1', 2, ['contornar', 'aceitar'], '{um:fenomeno} fechou as estradas que levavam {a:lugarGrande}'),
  O('P2', 2, ['contornar', 'aceitar'], 'faltava dinheiro para pagar {a:pessoa}'), O('P2', 2, ['contornar', 'superar'], 'era preciso {um:posse}, e não havia nenhum à mão'),
  O('P2', 1, ['contornar', 'aceitar'], 'ninguém {em:lugarGrande} ajudava sem receber antes'), O('P2', 3, ['superar', 'aceitar'], 'o tempo era curto: {fenomeno} chegaria antes'),
  O('P3', 3, ['contornar', 'superar'], 'a lei {de:grupo} proibia entrar {em:lugarGuarda}'), O('P3', 2, ['contornar', 'aceitar'], 'a tradição dizia que só {pessoaPoder} podia decidir aquilo'),
  O('P3', 2, ['superar', 'aceitar'], 'um juramento antigo {a:grupo} impedia o passo seguinte'),
  O('P4', 2, ['superar', 'aceitar'], 'o medo {de:ameaca} voltava toda noite'), O('P4', 2, ['superar', 'aceitar'], 'a culpa pelo que tinha acontecido {em:lugar} ainda pesava'),
  O('P4', 2, ['superar', 'contornar'], 'era difícil confiar em qualquer pessoa {de:grupo}'), O('P4', 1, ['aceitar', 'superar'], 'o corpo ainda não tinha se recuperado depois {de:fenomeno}'),
  O('P5', 2, ['contornar', 'superar'], 'ninguém sabia onde estava {posse}'), O('P5', 2, ['contornar', 'superar'], 'as únicas pistas tinham se perdido {em:fenomeno}'),
  O('P5', 2, ['contornar', 'superar'], '{pessoa} mentia sobre o que tinha visto {em:lugar}'),
  O('P6', 1, ['aceitar', 'contornar'], '{um:fenomeno} chegou sem aviso'), O('P6', 1, ['contornar', 'aceitar'], 'um mal-entendido {com:pessoa} atrasou tudo'),
  O('A1', 3, ['superar', 'contornar'], '{ameaca} esperava {em:lugar}'), O('A1', 3, ['superar', 'contornar'], '{pessoa} queria o mesmo e tinha chegado primeiro'),
  O('A2', 2, ['superar', 'contornar'], '{laco} queria a mesma coisa e não ia ceder'),
  O('A3', 2, ['contornar', 'superar'], '{parente} proibiu, com medo de perdê-lo'), O('A3', 2, ['superar', 'contornar'], '{laco} achou a ideia perigosa demais e tentou impedir'),
  O('A4', 2, ['contornar', 'superar'], '{grupo} ~grupo:vigiava|vigiavam~ cada passo'), O('A4', 2, ['contornar', 'aceitar'], '{grupo} ~grupo:exigiu|exigiram~ uma permissão que levaria meses'),
  O('P1', 2, ['contornar', 'superar'], 'para chegar {a:lugarGuarda} era preciso passar {por:lugarDificil}'), O('P2', 2, ['contornar', 'superar'], '{pessoa} {em:lugarGrande} só ajudava em troca {de:posseValiosa}'),
  O('P2', 2, ['aceitar', 'contornar'], 'a única pessoa que sabia o caminho era {pessoa}, e {pessoa2} vigiava cada passo dela'), O('P3', 2, ['contornar', 'superar'], 'o costume {de:lugarGrande} não deixava estrangeiros entrarem {em:lugarGuarda}'),
  O('P4', 2, ['superar', 'aceitar'], 'a lembrança {de:parente} voltava toda vez que via {um:posse}'), O('P5', 2, ['contornar', 'superar'], 'o mapa que levava {a:lugarGuarda} tinha se perdido {em:lugar}'),
  O('P5', 2, ['contornar', 'superar'], '{pessoa} sabia a verdade, mas tinha medo {de:ameaca}'), O('P6', 1, ['aceitar', 'contornar'], '{pessoa} o reconheceu {em:lugar} na pior hora'),
  O('A1', 3, ['superar', 'contornar'], '{ameaca} tinha cercado {lugar}'), O('A1', 3, ['superar', 'contornar'], '{pessoa} pagou {a:grupo} para impedir a passagem'),
  O('A3', 2, ['contornar', 'superar'], '{parente} escondeu {posse} para que ele desistisse'), O('A4', 3, ['contornar', 'superar'], '{grupo} ~grupo:fechou|fecharam~ {lugar} até segunda ordem'),
];

// ── CONFLITOS (faixa 172): as 36 situações dramáticas de Polti, resumidas com palavras nossas, × nível
const C = (n, nome, gen, nivel) => ({ id: `polti${n}`, gen, meta: { situacao: n, nome, nivel } });
const CONFLITOS = [
  C(1, 'súplica', '{pessoa} implora proteção {a:pessoaPoder} contra {ameaca}', 'social'), C(2, 'salvamento', '{laco} chega para salvar {parente} {de:ameaca}', 'pessoal'),
  C(3, 'vingança de um crime', '{parente} persegue {pessoa} por um crime antigo {em:lugar}', 'pessoal'), C(4, 'vingança entre parentes', '{parente} quer vingar {parente2} contra alguém da própria família', 'pessoal'),
  C(5, 'perseguição', '{pessoa} foge {de:grupo} por algo que fez {em:lugar}', 'social'), C(6, 'desastre', '{um:fenomeno} destrói {lugarGrande} e muda o poder {de:grupo}', 'cósmico'),
  C(7, 'vítima da crueldade ou do azar', '{pessoa} perde tudo por causa {de:pessoaPoder}', 'social'), C(8, 'revolta', '{grupo} ~grupo:se levanta|se levantam~ contra {pessoaPoder}', 'social'),
  C(9, 'tentativa ousada', '{pessoa} tenta tomar {posseValiosa} ^posseValiosa:guardado|guardada^ {em:lugarGuarda}', 'pessoal'), C(10, 'rapto', '{ameaca} leva {parente} para {lugarGuarda}', 'pessoal'),
  C(11, 'enigma', '{pessoa} precisa decifrar {escrita} para não perder {bemPessoal}', 'interno'), C(12, 'obter algo', '{pessoa} tenta obter {bemPoder} {de:grupo}, por astúcia ou força', 'social'),
  C(13, 'ódio entre parentes', '{parente} e {parente2} se odeiam por causa {de:bemFamilia}', 'pessoal'), C(14, 'rivalidade entre parentes', '{parente} e {parente2} disputam {bemFamilia}', 'pessoal'),
  C(15, 'adultério que mata', 'um caso escondido termina em morte {em:lugar}', 'pessoal'), C(16, 'loucura', '{pessoa} perde o juízo depois {de:fenomeno}', 'interno'),
  C(17, 'imprudência fatal', 'um descuido {de:pessoa} custa a vida {de:parente}', 'interno'), C(18, 'amor proibido sem saber', 'dois apaixonados descobrem um laço de sangue que não sabiam {em:lugar}', 'pessoal'),
  C(19, 'matar um parente sem saber', '{pessoa} fere {parente} sem reconhecê-lo', 'pessoal'), C(20, 'sacrifício por um ideal', '{pessoa} abre mão {de:bemPessoal} pela {nu:valor}', 'interno'),
  C(21, 'sacrifício pela família', '{pessoa} abre mão {de:bemPessoal} para salvar {parente}', 'interno'), C(22, 'tudo por uma paixão', '{pessoa} sacrifica {bemFamilia} por amor {a:pessoaRomance}', 'interno'),
  C(23, 'sacrificar quem se ama', '{pessoaPoder} precisa entregar {parente} {a:grupo}', 'interno'), C(24, 'rivais desiguais', '{pessoa} disputa {pessoaRomance} {com:pessoaPoder}', 'pessoal'),
  C(25, 'adultério', 'a traição {de:laco} vem à tona {em:lugar}', 'pessoal'), C(26, 'crimes de amor', 'um amor que a lei {de:grupo} condena', 'social'),
  C(27, 'descobrir a desonra de quem se ama', '{pessoa} descobre o que {parente} fez {em:lugar}', 'interno'), C(28, 'amor impedido', '{grupo} ~grupo:impede|impedem~ o casamento {de:pessoa} {com:pessoaRomance}', 'social'),
  C(29, 'amar um inimigo', '{pessoa} se apaixona por alguém {de:grupo} inimigo', 'interno'), C(30, 'ambição', '{pessoa} faz de tudo {por:bemPoder}', 'interno'),
  C(31, 'conflito com um deus', '{pessoa} desafia o que se diz sagrado {em:lugar}', 'cósmico'), C(32, 'ciúme injusto', '{pessoa} desconfia {de:laco} sem motivo', 'interno'),
  C(33, 'erro de julgamento', '{pessoaPoder} condena {pessoa} por engano', 'social'), C(34, 'remorso', '{pessoa} não esquece o que fez {a:parente}', 'interno'),
  C(35, 'reencontro', '{parente} reaparece {em:lugar} depois de anos', 'pessoal'), C(36, 'perder quem se ama', '{pessoa} vê {parente} partir sem poder fazer nada', 'interno'),
];

// ── EMOÇÕES (faixa 171): parte do corpo × reação × intensidade, por família
const partes = (nomes) => { const S = new Set(nomes.split(';').map((x) => x.trim())); return VOCAB.parte.filter((x) => S.has(x.w)); };
const LISTAS_EMO = { ...VOCAB, pTremor: partes('mãos; dedos; joelhos; pernas; voz; lábios; queixo; ombros; pálpebras'), pCalor: partes('rosto; testa; pescoço; nuca; peito'), pAperto: partes('peito; garganta; estômago; coração; ventre; punhos; maxilar'), pPeso: partes('ombros; costas; pernas; pálpebras; peito'), pVivo: partes('coração; peito; respiração; olhos; mãos'), pFrio: partes('mãos; dedos; nuca; estômago; costas; pernas') };
const E = (fam, gens) => gens.map(([gen, l], k) => ({ id: `${fam}.${k}`, gen, listas: { parte: l }, meta: { familia: fam } }));
const QUANDO_EMO = ['quando ouviu aquele nome', 'quando a porta se abriu', 'ao lembrar do que tinha acontecido', 'diante de todos', 'assim que ficou sozinho', 'quando a carta chegou', 'ao ver o estrago', 'quando o outro olhou para ele', 'no meio da conversa', 'antes de responder', 'quando entendeu o que aquilo queria dizer', 'ao ouvir os passos no corredor', 'quando o silêncio ficou comprido', 'na hora de decidir', 'quando a notícia se espalhou', 'ao reconhecer aquela voz', 'quando tudo acabou', 'no instante em que pisou ali', 'quando ninguém mais olhava', 'ao lembrar da promessa'].map((w) => ({ w, g: 'm', p: false }));
const INT_EMO = VOCAB.intensificador.filter((x) => !['de leve', 'aos poucos'].includes(x.w));
LISTAS_EMO.quando = QUANDO_EMO; LISTAS_EMO.intensificador = INT_EMO;
const EXPRESSOES = [
  ...E('medo', [['{parte} ~tremia|tremiam~ {nu:intensificador} {nu:quando}', 'pTremor'], ['{parte} ~gelou|gelaram~ {nu:quando}', 'pFrio'], ['{parte} ~se apertou|se apertaram~ {nu:quando}', 'pAperto']]),
  ...E('raiva', [['{parte} ~ardia|ardiam~ {nu:intensificador} {nu:quando}', 'pCalor'], ['{parte} ~travou|travaram~ {nu:quando}', 'pAperto'], ['{parte} ~tremia|tremiam~ de raiva {nu:quando}', 'pTremor']]),
  ...E('tristeza', [['{parte} ~pesava|pesavam~ {nu:intensificador} {nu:quando}', 'pPeso'], ['{parte} ~se fechou|se fecharam~ {nu:quando}', 'pAperto']]),
  ...E('vergonha', [['{parte} ~queimava|queimavam~ {nu:intensificador} {nu:quando}', 'pCalor']]),
  ...E('alegria', [['{parte} ~disparou|dispararam~ {nu:quando}', 'pVivo'], ['{parte} ~ficou leve|ficaram leves~ {nu:quando}', 'pPeso']]),
  ...E('alivio', [['{parte} ~relaxou|relaxaram~ {nu:quando}', 'pPeso'], ['{parte} ~se soltou|se soltaram~ {nu:quando}', 'pAperto']]),
  ...E('ansiedade', [['{parte} ~formigava|formigavam~ {nu:intensificador} {nu:quando}', 'pFrio'], ['{parte} ~se apertou|se apertaram~ de novo {nu:quando}', 'pAperto']]),
  ...E('culpa', [['{parte} ~pesou|pesaram~ {nu:quando}', 'pPeso'], ['{parte} ~se encolheu|se encolheram~ {nu:quando}', 'pAperto']]),
  ...E('surpresa', [['{parte} ~parou|pararam~ de repente {nu:quando}', 'pVivo']]),
  ...E('determinacao', [['{parte} ~se firmou|se firmaram~ {nu:quando}', 'pTremor']]),
];

// ── DILEMAS (faixa 170)
const D = (tipo, gen, lados) => ({ id: `${tipo}.${gen.slice(0, 14)}`, gen, meta: { tipo, lados } });
const DILEMAS = [
  D('lealdade × verdade', 'contar a verdade {a:grupo} ou proteger {laco}', ['honra', 'contato']), D('dever × desejo', 'cumprir o dever {com:grupo} ou ir atrás {de:pessoaRomance}', ['ordem', 'romance']),
  D('eu × grupo', 'salvar {parente} ou salvar {lugarGrande}', ['familia', 'idealismo']), D('agora × depois', 'aceitar {bemPoder} agora ou esperar {por:bemFamilia}', ['status', 'familia']),
  D('dois bens', 'ficar ao lado {de:laco} ou ao lado {de:parente}', ['contato', 'familia']), D('dois males', 'entregar {posseValiosa} {a:ameacaHumana} ou deixar {lugar} sem defesa', ['poupanca', 'ordem']),
  D('vingança × perdão', 'vingar {parente} ou perdoar {pessoa}', ['vinganca', 'tranquilidade']), D('liberdade × família', 'partir para longe {de:lugarGrande} ou cuidar {de:parente}', ['independencia', 'familia']),
  D('ambição × lealdade', 'aceitar a oferta {de:grupo} ou ficar {com:laco}', ['poder', 'contato']), D('segurança × justiça', 'ficar quieto e seguro ou denunciar {pessoaPoder}', ['tranquilidade', 'idealismo']),
  D('saber × paz', 'descobrir o que aconteceu {em:lugar} ou deixar o passado em paz', ['curiosidade', 'tranquilidade']), D('honra × vida', 'manter a palavra dada {a:pessoa} ou salvar a própria pele', ['honra', 'tranquilidade']),
];

// ── OUTROS (faixa 173)
const G = (tipo, gen, efeitos) => ({ id: `${tipo}.${gen.slice(0, 14)}`, gen, meta: { tipo, efeitos } });
const GATILHOS = [
  G('perda', 'a morte {de:parente}', ['luto', 'novo objetivo: vingar ou cumprir a última vontade', 'herança em disputa']), G('chegada', 'a chegada {de:pessoa} {em:lugarGrande}', ['notícia', 'desconfiança', 'proposta']),
  G('ameaça', 'a notícia de que {grupo} marchava para {lugarGrande}', ['medo', 'preparar defesa', 'fuga de moradores']), G('informação', 'uma carta que revelava o paradeiro {de:parente}', ['viagem', 'esperança']),
  G('desastre', '{um:fenomeno} {em:lugarGrande}', ['fome', 'migração', 'oportunidade para os gananciosos']), G('roubo', 'o roubo {de:posse} {de:parente}', ['raiva', 'investigação']),
  G('traição', 'a traição {de:laco}', ['raiva', 'desconfiança', 'vínculo rompido']), G('oferta', 'uma oferta {de:grupo} boa demais para ser verdade', ['tentação', 'dilema']),
  G('prazo', 'o aviso de que {bemFamilia} seria tomado em poucos dias', ['urgência', 'medo']), G('descoberta', 'a descoberta {de:escrita} ^escrita:escondido|escondida^ {em:lugarGuarda}', ['curiosidade', 'novo mistério']),
];
const SEGREDOS = ['quem matou {parente}', 'o verdadeiro dono {de:posse}', 'onde {grupo} ~grupo:escondia|escondiam~ {posseValiosa}', 'o que {pessoa} fez {em:lugar} anos atrás', 'a entrada secreta {de:lugarGuarda}', 'quem traiu {grupo} por dentro', 'por que {parente} foi embora', 'a dívida que {parente} nunca contou'].map((gen, k) => ({ id: 'seg' + k, gen, meta: { tipo: 'segredo' } }));
const COMPROMISSOS = [['promessa', 'prometer {a:parente} voltar antes {de:fenomeno}'], ['juramento', 'jurar diante {de:grupo} defender {lugarGrande}'], ['dívida', 'dever {posseValiosa} {a:pessoa}'], ['ameaça', 'ameaçar contar o segredo {de:pessoa} {a:grupo}'], ['promessa', 'prometer {a:laco} nunca mais mentir'], ['dívida', 'dever a vida {a:pessoa}']].map(([tipo, gen], k) => ({ id: 'comp' + k, gen, meta: { tipo } }));
const FERIDAS = [['perdeu {parente} {em:fenomeno}', 'nada do que se ama dura'], ['foi traído {por:laco}', 'confiar é dar a faca para o outro'], ['cresceu {em:lugar} sem ninguém por perto', 'é mais seguro não precisar de ninguém'], ['foi humilhado diante {de:grupo}', 'só o poder protege da vergonha'], ['viu {lugarGrande} cair sem poder fazer nada', 'quem é fraco não tem direito a nada'], ['foi expulso {de:grupo}', 'nunca vai pertencer a lugar nenhum'], ['carregou a culpa pela morte {de:parente}', 'não merece ser feliz'], ['foi abandonado por {parente}', 'quem ama sempre vai embora']].map(([gen, mentira], k) => ({ id: 'fer' + k, gen, meta: { mentira } }));

export const PAPEIS = {
  propp: ['herói', 'vilão', 'doador', 'ajudante', 'princesa (ou o objeto buscado) e quem a guarda', 'mandante', 'falso herói'],
  greimas: ['sujeito', 'objeto', 'destinador', 'destinatário', 'adjuvante', 'oponente'],
  vogler: ['herói', 'mentor', 'guardião do limiar', 'arauto', 'camaleão', 'sombra', 'pícaro', 'aliado'],
};
export const VINCULOS = [
  { tipo: 'família', sobe: ['cuidar', 'proteger', 'cumprir promessa'], desce: ['abandonar', 'mentir', 'escolher outro'] },
  { tipo: 'mestre e aprendiz', sobe: ['aprender', 'obedecer com razão', 'superar o mestre com respeito'], desce: ['desobedecer', 'desprezar a lição'] },
  { tipo: 'rivalidade', sobe: ['vencer', 'humilhar'], desce: ['salvar o rival', 'lutar lado a lado'] },
  { tipo: 'dívida', sobe: ['cobrar', 'atrasar'], desce: ['pagar', 'perdoar'] },
  { tipo: 'juramento', sobe: ['cumprir', 'renovar'], desce: ['quebrar', 'esquecer'] },
  { tipo: 'amizade', sobe: ['ajudar sem pedir', 'guardar segredo'], desce: ['trair', 'sumir quando precisavam'] },
  { tipo: 'amor', sobe: ['estar presente', 'confessar'], desce: ['ciúme', 'mentira', 'distância'] },
];

/** Os catálogos montados (enumerados por número; nada é guardado item a item). */
export const CATALOGOS = {
  motivos: criarCatalogo('motivo', MOTIVOS, { extras: [{ nome: 'prazo', valores: PRAZOS }] }),
  obstaculos: criarCatalogo('obstaculo', OBSTACULOS),
  conflitos: criarCatalogo('conflito', CONFLITOS),
  expressoes: criarCatalogo('expressao', EXPRESSOES, { listas: LISTAS_EMO }),
  dilemas: criarCatalogo('dilema', DILEMAS),
  gatilhos: criarCatalogo('gatilho', GATILHOS),
  segredos: criarCatalogo('segredo', SEGREDOS),
  compromissos: criarCatalogo('compromisso', COMPROMISSOS),
  feridas: criarCatalogo('ferida', FERIDAS),
};
/** Catálogo de planos (concretos): método × alvo do motivo genérico × lugar × pessoa. Contado pelos motivos que usam cada plano. */
export function contarPlanos() {
  let total = 0; const por = {};
  for (const e of CATALOGOS.motivos.esquemasDe()) { const ms = PLANOS[e.meta.plano] || []; const n = Math.round(e.n / PRAZOS.length) * ms.length * VOCAB.lugar.length; por[e.meta.plano] = (por[e.meta.plano] || 0) + n; total += n; }
  return { total, metodos: Object.values(PLANOS).flat().length, passos: Object.values(PLANOS).flat().reduce((s, m) => s + m.passos.length, 0), por };
}
/** Cenas possíveis: tipo de cena × lugar × classe de obstáculo. */
export const contarCenas = (tipos = 16) => tipos * VOCAB.lugar.length * 10;

export function resumoDosCatalogos() {
  const r = {};
  for (const [k, c] of Object.entries(CATALOGOS)) r[k] = { total: c.total, genericos: c.genericos };
  r.planos = { total: contarPlanos().total, genericos: contarPlanos().metodos };
  r.cenas = { total: contarCenas(), genericos: 16 };
  r.vocabulario = Object.fromEntries(Object.entries(VOCAB).map(([k, v]) => [k, v.length]));
  r.motivosPorDesejo = CATALOGOS.motivos.contar('desejo').por;
  r.total = Object.values(r).reduce((s, x) => s + (x.total || 0), 0);
  return r;
}
export { VOCAB, realizar, sn };
