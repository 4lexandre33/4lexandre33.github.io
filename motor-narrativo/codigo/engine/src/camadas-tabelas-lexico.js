/**
 * Motor narrativo — v5.47 · P15-A-01: camadas-tabelas-lexico.js — declarações de camadas-tabelas.js que não dependem do resto do módulo
 * (tabelas e auxiliares), separadas para que nenhum arquivo do motor passe de 60 KB. Gerado por codemod; o
 * comportamento é o mesmo.
 */
import { formas, semCliticos } from './conjugar.js';
import { lerSentido } from './sentido.js';
import { tempoDe } from './preprocessar.js';
import { u } from './re.js';
import { analisarPalavra, lexicoCarregado, conjugar, generoDe, relacoesCarregadas, relacoesDe } from './lexico-grande.js';
import {
  PRIMITIVAS, ORDEM_N, FAMILIAS, nomePapel, VERBOS_OPERACAO, MOVIMENTO_FRACO, ONTOLOGIA, CATEGORIA_PARA_O, ESTADOS_TIPO,
  PADROES_RELACAO, LIGACAO, PADROES_REGRA, TIPOS_SITUACAO, INVOLUNTARIO, DURATIVO, DISCURSO, FUNCAO_PARA_D, SUBTIPO_PARA_D,
  ATOS_DE_FALA, MODELOS_PAPEL, TOTAL_PAPEIS, NOMES_OPERACAO, VERBOS_CAUSA, PARTICIPIOS, OPOSTOS, CENARIO, SENTIDO_PARA_O, FAMILIA_DO_O, CARGA,
} from './camadas-dados.js';

const RX = {
  con: u(/\b(por isso|por causa disso|em consequência|como (resultado|consequência)|desde então|portanto|em (razão|decorrência) d|com isso|graças a|o que fez com que|daí em diante|por conta disso|assim,)/i),
  per: u(/\b(de repente|subitamente|de súbito|repentinamente|inesperadamente|sem aviso|até que|foi quando|nesse instante|naquele instante|mas então)\b/i),
  adv: u(/\b(mas|porém|contudo|entretanto|no entanto|todavia)\b/i),
  falha: u(/\b(ninguém conseguia|ninguém conseguiu|não conseguia|não conseguiu|não conseguiram|não pôde|não puderam|não podia|não podiam|impossível|em vão|sem sucesso|tarde demais)\b/i),
  fracasso: u(/\b(em vão|sem sucesso|tarde demais|fracass|falhou|falharam)/i),
  fim: u(/\b(finalmente|por fim|enfim|no fim|afinal de contas|no final)\b/i),
  prop: u(/\b(para|a fim de|de modo a|com o objetivo de|na tentativa de)\s+(\p{L}+)/i),
  rumo: u(/\b(rumo a|em direção a|em busca d[eoa]s?|atrás d[eoa]s?|à procura d[eoa]s?|ao encontro d[eoa]s?)\b/i),
  dis: u(/\b(aos poucos|pouco a pouco|gradualmente|com o passar|com os anos|com o tempo|lentamente|foi se|foram se|ia se|deixou de|deixaram de|simplesmente se)\b/i),
  bif: u(/\b((dois|duas|três|vários|várias|novos|novas|outros|outras) (caminhos|rotas|saídas|opções|possibilidades|alternativas|trilhas|túneis|portas|destinos|passagens)|encruzilhada|bifurc)/i),
  sel: u(/\b(em vez d[eoa]|ao invés d[eoa]|deixando|preterindo|entre .{1,40} e .{1,40},? (escolheu|optou|ficou com))/i),
  rev: u(/\b(percebeu que|percebeu, então|descobriu que|soube que|entendeu que|revelou que|compreendeu que|constatou que|notou que|viu que|confirmou que|reconheceu que)\b/i),
  desm: u(/\b(na verdade|na realidade|não passava de|afinal,? (era|eram|tinha))\b/i),
  ofu: u(/\b(já não (sabia|lembrava|se lembrava|reconhecia)|não se lembrava|não conseguia lembrar|apagou|apagaram|confus|névoa|neblina)/i),
  est: u(/^(havia|existia|existiam|era uma vez|vivia|viviam|morava|moravam|naquele tempo|há muito tempo|naquela época)\b/i),
  copula: u(/\b(era|eram|estava|estavam|havia|tinha|tinham|mantinha-se|mantinham-se|permanecia|permaneciam|jazia|repousava|vigorava|ficava|continuava|continuavam)\b/i),
  ident: u(/\b(chamava-se|se chamava|era conhecid[oa]|eram conhecid[oa]s)\b/i),
  habito: u(/\b(todos os dias|todas as (manhãs|noites|tardes)|sempre|costumava|costumavam|toda (manhã|noite|tarde)|a cada)\b/i),
  tent: u(/\b(tentou|tentaram|tentava|tentavam|tentei|tentamos|tentei|esforçou-se|esforçaram-se)\b/i),
  custo: u(/\b(custou|custaram|ao preço d|à custa d|pagou caro|pagaram caro)/i),
  pend: u(/\b(novo problema|nova ameaça|mas agora|agora,? (precisava|precisavam|teria|teriam)|ainda restava|ainda faltava)\b/i),
  pista: u(/\b(pista|pistas|pegada|pegadas|rastro|rastros|marca|marcas|vestígio|vestígios|indício|indícios|sinal|sinais|bilhete|inscrição|inscrições|símbolo|mancha|manchas|sangue|digital|digitais|sinete)\b/i),
  barreira: u(/\b(porta|portão|muralha|muro|parede|grade|abismo|passagem|ponte|caminho|saída|entrada|corredor|túnel|comporta|trava|tranca|barreira)\b/i),
  luta: u(/\b(batalha|luta|guerra|duelo|disputa|jogo|partida|combate|aposta)\b/i),
  pergunta: /\?\s*$/,
  questao: u(/\b(quem|por que|porque|o que|como|onde|será que)\b/i),
};

const EXPRESSOES = [
  [/\b(veio à tona|vieram à tona|veio a público|caiu a ficha|caiu em si|se deu conta|deu-se conta|ligou os pontos|juntou as peças|juntando as peças|juntar as peças|entendeu tudo|entendi tudo|compreendeu tudo)\b/i, 'N5', 'decifracao', 0.74, 'cair a ficha / vir à tona'],
  [/\b(abriu mão|abriram mão|abrir mão|abri mão|desistiu de vez)\b/i, 'N6', 'veto', 0.74, 'abrir mão'],
  [/\b(deu as costas|virou as costas)\b/i, 'N2', 'ruptura', 0.7, 'dar as costas'],
  [/\b(deu errado|deu tudo errado|foi por água abaixo|não deu certo|saiu pela culatra|foi em vão|foi um fracasso)\b/i, 'N7', 'fracasso', 0.78, 'deu errado'],
  [/\b(deu certo|deu tudo certo|missão cumprida|conseguimos|consegui!|vencemos|ganhamos)\b/i, 'N7', 'sucesso', 0.74, 'deu certo'],
  [/\b(não sobrou nada|não restou nada|virou pó|virou cinzas|veio abaixo|foi pelos ares|pegou fogo|ardeu em chamas)\b/i, 'N2', 'perda', 0.74, 'não sobrou nada'],
  [/\b(o|seu) mundo (dele|dela|deles|delas|inteiro)? ?(desmoronou|caiu|acabou|desabou)\b/i, 'N2', 'perda', 0.76, 'o mundo desmoronou'],
  [/\bdesde (aquele|então|esse|este|o) ?(dia|momento|instante|noite|ano)?\b/i, 'N8', 'alteracao', 0.66, 'desde aquele dia'],
  [/\bo preço d[aeo]s? .{2,30} (foi|seria|era)\b/i, 'N8', 'custo', 0.74, 'o preço de… foi'],
  [/^\s*graças (a|à|ao|aos|às)\b/i, 'N8', 'alteracao', 0.68, 'graças a'],
  [/\b(foi passando|foi sumindo|foi se apagando|foi diminuindo|foi esfriando|foi se dissolvendo|foi se desfazendo)\b/i, 'N11', 'dissipacao', 0.74, 'foi passando'],
  [/\b(os anos|o tempo) (apagaram|apagou|curaram|curou|levaram|levou|dissolveram|dissolveu)\b/i, 'N11', 'dissipacao', 0.78, 'o tempo apagou'],
  [/\b(ninguém se lembrava|ninguém lembrava|não (se )?lembrava mais|caiu no esquecimento|ficou esquecid)/i, 'N9', 'esquecimento', 0.74, 'ninguém se lembrava'],
  [/\bo plano (era|seria|consistia)\b/i, 'N3', 'plano', 0.72, 'o plano era'],
  [/\b(vir(ou|ar|aram) (pó|cinzas?|ruínas?|escombros))\b/i, 'N2', 'perda', 0.74, 'virar pó'],
  [/\b(todos se conheciam|todo mundo se conhecia|como sempre|como de costume|como todos os dias)\b/i, 'N1', 'normalidade', 0.66, 'como sempre'],
  [/\b(\S+ (horas|dias|semanas|meses|anos) depois|pouco depois|mais tarde)\b.*\bainda\b/i, 'N8', 'alteracao', 0.62, 'tempo depois, ainda…'],
  [/\b(saltou para trás|pulou para trás|se esquivou|esquivou-se|desviou do golpe|desviou-se)\b/i, 'N3', 'fuga', 0.6, 'esquiva'],
  [/\b(passou (a um palmo|raspando|de raspão|rente)|por um triz|por pouco não|quase (o |a )?(acertou|atingiu|matou|pegou))\b/i, 'N2', 'ameaca', 0.66, 'por um triz'],
  // v1.4: construções de enredo frequentes em histórias longas (cada uma marca o começo ou o fim de uma sequência)
  [/\b(partiu|partiram|parti|seguiu viagem|seguiram viagem|pôs-se a caminho|se pôs a caminho) (rumo|para|em direção|com destino|em busca)\b/i, 'N3', 'travessia', 0.8, 'partir rumo a'],
  [/\b(jurou|juraram|jurei|prometeu|prometeram|prometi) que (traria|ia|iria|faria|voltaria|encontraria|recuperaria|salvaria|vingaria)\b/i, 'N3', 'objetivo', 0.8, 'jurou que traria'],
  [/\b(decidiu|decidiram|resolveu|resolveram) (ir atrás|procurar|buscar|recuperar|encontrar|resgatar|perseguir|caçar)\b/i, 'N3', 'intencao', 0.82, 'decidiu ir atrás'],
  [/\b(explicou|mostrou|desenhou|ensinou|indicou) .{0,25}\b(o caminho|a rota|a trilha|um plano|o plano)\b/i, 'N3', 'plano', 0.8, 'explicou o caminho'],
  [/\b(tempestade|incêndio|terremoto|enchente|inundação|explosão|avalanche|nevasca|praga|epidemia|deslizamento|desabamento|maremoto|seca)\b.{0,30}\b(caiu|atingiu|destruiu|se espalhou|varreu|devastou|tomou conta)\b/i, 'N2', 'crise', 0.8, 'a tempestade caiu'],
  [/\b(caminho|passagem|estrada|ponte|entrada|saída|porta|portão) (estava|estavam|ficou|ficaram|tinha sido) (bloquead|fechad|interditad|destruíd|caíd)/i, 'N4', 'bloqueio', 0.8, 'o caminho estava bloqueado'],
  [/\b(fizeram|fizemos|fazer|fez) as pazes\b/i, 'N7', 'acordo', 0.82, 'fazer as pazes'],
  [/\b(ninguém (saía|entrava|podia|ousava)|(a lei|a regra|o costume|a tradição) d[aeo]s? .{1,30} (proibia|obrigava|mandava|exigia|permitia))\b/i, 'N1', 'regra', 0.8, 'ninguém saía / a lei proibia'],
  [/\b(ouviu|ouviram|ouvi) falar d[eaos]|(ofereceu|ofereceram|oferecia) (ajuda|abrigo|uma chance|uma saída)\b/i, 'N2', 'oportunidade', 0.78, 'ouviu falar de'],
  [/\b(conseguiu|conseguiram|consegui) (fugir|escapar|sair|se esconder)\b/i, 'N3', 'fuga', 0.84, 'conseguiu fugir'],
  [/\b(era|é|seria) o que mais importava|\bvinha antes de tudo|acima de qualquer coisa|\bem primeiro lugar\b/i, 'N6', 'priorizacao', 0.8, 'o que mais importava'],
  [/\b(ainda estava|ainda estavam|continuava|continuavam) (solt|livre|à solta|por aí|em algum lugar)|\bficou sem resposta\b|\bnada estava resolvido\b/i, 'N8', 'pendencia', 0.8, 'ainda estava solto'],
  [/\b(encontrou|achou|tomou|pegou) (outro|um novo|um outro|um) (caminho|rumo|atalho)|\bsem alternativa\b|\bpor uma trilha (esquecida|abandonada|estreita)/i, 'N10', 'nova_rota', 0.84, 'outro caminho'],
  [/\bnunca mais (foi|seria|seriam|foram|era) (o|a|os|as) mesm[oa]s?\b|\ba partir daquele (dia|momento|instante)\b/i, 'N8', 'alteracao', 0.8, 'nunca mais foi o mesmo'],
  [/\b(libertou|libertaram|libertei|resgatou|resgataram)\b|\btirou .{1,25} do perigo\b/i, 'N7', 'resgate', 0.8, 'libertou / tirou do perigo'],
  [/\b(fizeram|fizemos|selaram|firmaram) (um|o) (pacto|acordo|trato)\b|\bchegaram a um acordo\b/i, 'N7', 'acordo', 0.82, 'fizeram um pacto'],
  [/\b(foi|foram) (recebid|aclamad|celebrad|homenagead)[oa]s? (como (herói|heroína|heróis)|com festa)\b/i, 'N8', 'recompensa', 0.8, 'recebido como herói'],
  [/\bnunca se separavam\b|\bconfiava em .{1,20} mais do que\b/i, 'N1', 'vinculo', 0.78, 'nunca se separavam'],
  [/\b(ergueu|levantou|apontou|brandiu|empunhou|sacou) .{1,25} contra\b/i, 'N4', 'confronto', 0.82, 'ergueu a arma contra'],
  [/\bdesafiou .{1,25} (para|a) (um|uma) (duelo|luta|combate|batalha)\b/i, 'N4', 'confronto', 0.82, 'desafiou para um duelo'],
  [/\b(espalhou|espalharam) (o|um) boato\b|\bpromessa falsa\b/i, 'N9', 'mentira', 0.8, 'espalhou o boato'],
  [/\bse viu (cercad|encurralad)/i, 'N4', 'cerco', 0.82, 'se viu cercado'],
  [/\b(correu|fugiu|escapou|disparou) sem olhar para trás\b/i, 'N3', 'fuga', 0.84, 'correu sem olhar para trás'],
  [/\bnão (deixou|deixaram|deixava|deixavam) .{1,25} passar\b/i, 'N4', 'bloqueio', 0.8, 'não deixaram passar'],
  [/\bmas perdeu muito\b|\bcustou caro\b/i, 'N8', 'custo', 0.78, 'custou caro'],
  [/\b(tinha|havia|tinham|haviam) (desaparecido|sumido)\b/i, 'N2', 'perda', 0.78, 'tinha desaparecido'],
  [/\b(a situação|as coisas|tudo) (piorou|ficou pior|se complicou)|\bcomo se não bastasse\b/i, 'N2', 'escalacao', 0.82, 'a situação piorou'],
].map(([re, ...r]) => [u(re), ...r]);

export function impactoDeRemover(resultado, i) {
  const cam = resultado.camadas;
  if (!cam) return [];
  const out = [];
  const ops = cam.c1.operacoes.filter((o) => o.frase === i);
  for (const q of cam.c1.questoes) {
    if (q.abre === i) out.push({ gravidade: q.fecha != null ? 'alto' : 'médio', texto: `Some a questão "${q.pergunta}"${q.fecha != null ? `, e a frase ${q.fecha + 1} passa a resolver algo que não foi aberto` : ''}.` });
    if (q.fecha === i) out.push({ gravidade: 'alto', texto: `A questão "${q.pergunta}" (frase ${q.abre + 1}) fica sem desfecho.` });
    if (q.custos.includes(i)) out.push({ gravidade: 'baixo', texto: `A trajetória fica mais fácil: some uma oposição a "${q.pergunta}".` });
  }
  for (const p of cam.c2.pagamentos) {
    if (p.semente === i && p.pagamento != null) out.push({ gravidade: 'alto', texto: `A frase ${p.pagamento + 1} paga uma ${p.papel.toLowerCase()} que deixaria de existir.` });
    if (p.pagamento === i) out.push({ gravidade: 'médio', texto: `A ${p.papel.toLowerCase()} da frase ${p.semente + 1} fica sem pagamento.` });
  }
  for (const l of cam.grafo.ligacoes) if (l.para === i && (l.tipo === 'causa' || l.tipo === 'decorre de')) out.push({ gravidade: 'médio', texto: `A frase ${l.de + 1} ${l.tipo === 'causa' ? 'é consequência' : 'decorre'} desta.` });
  for (const e of cam.c3.elementos) if (e.frases.length === 1 && e.frases[0] === i) out.push({ gravidade: 'baixo', texto: `${e.nome} (${e.oNome.toLowerCase()}) só aparece aqui e sairia da história.` });
  for (const [k, lst] of Object.entries(cam.c1.conhecimento)) for (const x of lst) if (x.frase === i) out.push({ gravidade: 'médio', texto: `${k} deixa de saber: ${x.info}.` });
  if (!out.length && ops.length) out.push({ gravidade: 'baixo', texto: `Sai uma ${ops[0].nome.toLowerCase()} (${ops[0].papelNome.toLowerCase()}) sem ligações com o resto.` });
  if (!out.length) out.push({ gravidade: 'baixo', texto: 'Nada depende desta frase: pode sair sem quebrar a história.' });
  return out;
}

export { EXPRESSOES, RX };
