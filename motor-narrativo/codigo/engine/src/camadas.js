/**
 * Norma C · reconhecimento das 5 camadas da narrativa.
 *
 * Recebe o resultado do motor (frases, funções, entidades, acontecimentos) e devolve,
 * para o texto inteiro e para cada frase:
 *
 *   C5 Discurso     código D (D1–D8) e subtipo, ato de fala, foco, tempo, ritmo, distância
 *   C4 Situação     estados, eventos, ações, processos e relações concretas, com σ1 → σ2
 *   C3 Elementos    cada entidade com seu tipo O.E/O.S/O.R/O.G, estados e papéis no tempo
 *   C2 Função       o papel dramático de cada operação (gatilho, obstáculo, pista…)
 *   C1 Dinâmica     a operação primitiva (N1–N11) escolhida por um Viterbi de sequência,
 *                   com as questões Q abertas e fechadas, trajetórias T, conhecimento K,
 *                   curva de tensão, lacunas e arcos das personagens
 *
 * E liga tudo num grafo da história (frase ↔ situação ↔ elemento ↔ papel ↔ operação,
 * e frase ↔ frase), confere a coerência e oferece manipulação: inserir um papel,
 * medir o impacto de remover uma frase e reescrever a mesma situação em outra função D.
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

export { PRIMITIVAS, FAMILIAS, ONTOLOGIA, TIPOS_SITUACAO, DISCURSO, MODELOS_PAPEL, nomePapel, TOTAL_PAPEIS };

// ───────────────────────── léxico de operações ─────────────────────────

const LEMAS = new Map(); // lema → [{n, papel, peso}]
const FORMAS = new Map(); // forma → Set(lema)
for (const linha of VERBOS_OPERACAO.trim().split('\n')) {
  const m = linha.match(/^(N\d+)\.(\w+) ([\d.]+): (.+)$/);
  if (!m) continue;
  const [, n, papel, peso, vs] = m;
  for (const v0 of vs.trim().split(/\s+/)) {
    const v = v0.replace(/-se$/, '');
    if (!LEMAS.has(v)) LEMAS.set(v, []);
    const lst = LEMAS.get(v);
    if (!lst.some((x) => x.n === n && x.papel === papel)) lst.push({ n, papel, peso: Number(peso) });
    for (const f of [v, ...formas(v)]) {
      if (!FORMAS.has(f)) FORMAS.set(f, new Set());
      FORMAS.get(f).add(v);
    }
  }
}
const semAcento = (w) => w.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const FORMAS_SA = new Map();
for (const [f, ls] of FORMAS) { const k = semAcento(f); if (!FORMAS_SA.has(k)) FORMAS_SA.set(k, new Set()); for (const l of ls) FORMAS_SA.get(k).add(l); }
// v1.1 · operação herdada pelos sinônimos (S), verbos ligados (V) e hiperônimos (G) do léxico
const DERIVADAS = new Map();
const SEM_HERANCA = new Set('sorrir lembrar recordar esperar perguntar responder conversar falar olhar ver ouvir sentir zumbir soar trazer saltar pular acenar cair subir descer correr andar voar ser estar ter haver ir vir fazer dar ficar poder dever ver olhar dizer falar pensar sentir saber achar parecer pôr colocar deixar levar trazer passar tornar começar continuar voltar chegar entrar sair andar'.split(' '));
export function entradasDe(lema) {
  if (LEMAS.has(lema)) return LEMAS.get(lema);
  if (DERIVADAS.has(lema)) return DERIVADAS.get(lema);
  let out = [];
  if (relacoesCarregadas() && !SEM_HERANCA.has(lema)) {
    const r = relacoesDe(lema);
    if (r) {
      const best = new Map();
      const campo = analisarPalavra(lema)?.sentido;
      const mesmoCampo = (v) => { const s2 = analisarPalavra(v)?.sentido; return !campo || !s2 || s2 === campo; };
      for (const [lst, f] of [[r.S, 0.8]]) for (const v of (lst || []).filter(mesmoCampo)) for (const e of LEMAS.get(v) || []) {
        const k = `${e.n}.${e.papel}`;
        const w = e.peso * f;
        if (!best.has(k) || best.get(k).peso < w) best.set(k, { ...e, peso: w, via: v });
      }
      out = [...best.values()].sort((a, b) => b.peso - a.peso).slice(0, 2);
    }
  }
  DERIVADAS.set(lema, out);
  return out;
}
const FORMAS_CAUSA = new Map();
for (const v of VERBOS_CAUSA) for (const f of [v, ...formas(v)]) FORMAS_CAUSA.set(f, v);
export function lemasDeOperacao() {
  return LEMAS;
}

/** Lemas de operação de uma palavra (com e sem pronome colado; usa o léxico grande se houver). */
const NAO_VERBO = new Set('cedo logo como entre sobre contra para fora casa canto corte jogo grito volta fim medo nada tanto quanto pouco muito ainda calma luta fuga queda busca ataque golpe salto passo marcha caça'.split(' '));
function lemasDe(tok) {
  const w = tok.toLowerCase();
  if (NAO_VERBO.has(w)) return [];
  const out = new Set();
  for (const k of [w, semCliticos(w)]) for (const l of FORMAS.get(k) || []) out.add(l);
  if (!out.size) {
    const sa = semAcento(semCliticos(w));
    for (const k of [sa, sa.replace(/oi$/, 'ui'), sa.replace(/oem$/, 'uem')]) for (const l of FORMAS_SA.get(k) || []) out.add(l);
  }
  if (!out.size && lexicoCarregado() && w.length > 3) {
    const a = analisarPalavra(w);
    if (a && a.lema && /verbo/i.test(a.classe || '') && entradasDe(a.lema).length) out.add(a.lema);
  }
  return [...out];
}

const ehInfinitivo = (w) => {
  w = w.toLowerCase();
  if (LEMAS.has(w)) return true;
  if (!/(ar|er|ir|or)$/.test(w) || w.length < 4) return false;
  if (NAO_INF.has(w)) return false;
  if (lexicoCarregado()) {
    const a = analisarPalavra(w);
    return !!(a && (a.classe === 'verbo' || a.codigo === 'V'));
  }
  return true;
};
const NAO_INF = new Set('altar lugar olhar mar par bar colar lar pilar polar solar luar militar familiar mulher colher prazer poder ser dever saber jantar almoço lugar ar cor dor amor flor senhor favor calor valor rumor terror horror temor suor interior exterior anterior posterior superior inferior maior menor melhor pior'.split(' '));

// ───────────────────────── sinais de contexto ─────────────────────────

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
const MODAIS = new Set(['para', 'de', 'a', 'fim', 'modo', 'ia', 'iam', 'iria', 'iriam', 'vai', 'vão', 'vou', 'podia', 'podiam', 'pode', 'poderia', 'queria', 'queriam', 'quis', 'precisava', 'precisavam', 'tentou', 'tentaram', 'tentava', 'pretendia', 'devia', 'deviam', 'deve', 'conseguiu', 'conseguiram', 'em', 'viu', 'vi', 'via', 'vê', 'ouviu', 'ouvia', 'sentiu', 'sentia', 'observou', 'assistiu']);
const MODAIS_LEMA = new Set(['querer', 'precisar', 'pretender', 'tentar', 'desejar', 'planejar', 'decidir', 'conseguir', 'começar', 'parar', 'deixar', 'ousar', 'jurar', 'prometer', 'escolher', 'optar', 'preferir']);
const ehModal = (w) => /^(começou|começaram|parou|pararam|ousou|decidiu|decidiram|resolveu|resolveram|jurou|prometeu|tentando|querendo)$/.test(w);
const RX_DUR = u(DURATIVO);
export let SEM_MIN = 1.1; // desligado: com 0,5 não melhorou o cego 4 e custou 1 frase no texto real (ver README v1.3)
export function definirSemelhancaMinima(x) { SEM_MIN = x; }
const CONCESSIVA = u(/\b(por mais que|embora|mesmo que|ainda que|apesar d[eoa]s?)\b/i);
const SUBORD = u(/(^|[,;]\s*|\s)(quando|enquanto|assim que|logo que|depois que|antes que|embora|caso|porque|já que|uma vez que|por mais que|mesmo que|ainda que|onde)\s/gi);
/** A posição cai dentro de uma oração subordinada (até a próxima vírgula)? */
function emSubordinada(texto, pos) {
  SUBORD.lastIndex = 0;
  let m;
  while ((m = SUBORD.exec(texto))) {
    const ini = m.index + m[0].length;
    if (ini > pos) break;
    const fim = texto.indexOf(',', ini);
    if (fim === -1 ? m.index === 0 || m[1].startsWith(',') : pos < fim) return true;
  }
  return false;
}
/** Expressões fixas: o sentido vem do conjunto, não das palavras soltas. */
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
const ESTATIVOS = new Set('manter conservar guardar repousar jazer permanecer vigorar existir habitar morar viver residir pertencer manter-se'.split(' '));
const ANTES = u(/\b((anos|séculos|meses|dias|décadas|tempos|gerações) (antes|atrás)|muito tempo atrás|outrora|há (muito|séculos|anos|décadas))\b/i);
const SER_COMUM = u(/^(o |a )?(capelão|batedor|guarda|soldado|rei|rainha|príncipe|princesa|homem|mulher|menino|menina|velho|velha|mago|bruxa|guerreiro|cavaleiro|monge|padre|sacerdote|juiz|médico|motorista|policial|ladrão|criança|garoto|garota|estranho|estranha|mestre|aluno|aluna|servo|serva|pai|mãe|irmão|irmã|filho|filha|lobo|dragão|demônio|fera|criatura|monstro)\b/i);
const VINCULO = u(/\b(aliança|amizade|pacto|acordo|relação|casamento|noivado|parceria|vínculo|laço|laços|confiança|lealdade)\b/i);
const RX_LIG = u(LIGACAO);
const NEG = new Set(['não', 'nunca', 'jamais', 'nem', 'ninguém', 'nada']);
const DETERMINANTES = new Set(['o', 'a', 'os', 'as', 'um', 'uma', 'uns', 'umas', 'do', 'da', 'dos', 'das', 'no', 'na', 'nos', 'nas', 'ao', 'à', 'pelo', 'pela', 'seu', 'sua', 'seus', 'suas', 'meu', 'minha', 'teu', 'tua', 'nosso', 'nossa', 'este', 'esta', 'esse', 'essa', 'aquele', 'aquela', 'num', 'numa']);

// Transições plausíveis entre operações (bônus em log): o "Viterbi" usa estas preferências
// para resolver frases ambíguas pela sequência — depois de uma oposição, uma ação de êxito
// tende a ser resolução; depois de uma resolução, um efeito tende a ser consequência.
const TR = {
  N0: { N1: 0.12, N2: 0.08 },
  N1: { N1: 0.25, N2: 0.35, N3: 0.1, N5: 0.1 },
  N2: { N2: 0.15, N3: 0.35, N4: 0.15, N5: 0.15, N8: 0.2, N9: 0.05, N10: 0.15 },
  N3: { N3: 0.15, N4: 0.4, N5: 0.2, N6: 0.1, N7: 0.3, N10: 0.1 },
  N4: { N4: 0.15, N6: 0.2, N7: 0.35, N3: 0.15, N5: 0.1 },
  N5: { N5: 0.1, N6: 0.3, N3: 0.25, N7: 0.15, N2: 0.1 },
  N6: { N3: 0.35, N7: 0.2, N8: 0.1 },
  N7: { N8: 0.45, N1: 0.2, N11: 0.15, N2: 0.1 },
  N8: { N1: 0.2, N2: 0.25, N8: 0.1 },
  N9: { N5: 0.3, N3: 0.1, N4: 0.15 },
  N10: { N6: 0.45, N3: 0.15 },
  N11: { N1: 0.3, N8: 0.1 },
};
const VAZIO = 0.3; // força de "nenhuma operação"

// ───────────────────────── utilidades ─────────────────────────

const tokens = (texto) => {
  const out = [];
  const re = /[\p{L}][\p{L}'-]*/gu;
  let m;
  while ((m = re.exec(texto))) out.push({ t: m[0], ini: m.index, fim: m.index + m[0].length });
  return out;
};
const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);
const MASC_A = /^(dia|mapa|planeta|poeta|cometa|problema|tema|sistema|programa|clima|drama|idioma|fantasma|profeta|pirata|atleta|guia|monarca|patriarca|samurai)$/;
const femHeur = (w) => /(a|ção|dade|gem|ez)$/.test(w) && !MASC_A.test(w);
/** "adaga" → "a adaga"; nomes próprios ficam sem artigo. */
function comArtigo(nome) {
  if (!nome || /^[\p{Lu}]/u.test(nome) || /^(o|a|os|as|um|uma) /i.test(nome)) return nome;
  const g = (lexicoCarregado() && generoDe(nome)) || (femHeur(nome) ? 'f' : 'm');
  const pl = /s$/.test(nome) && !/(ás|ês|ís|ós|ús|us|is)$/.test(nome);
  return `${g === 'f' ? 'a' : 'o'}${pl ? 's' : ''} ${nome}`;
}
const contrair = (t) => t.replace(/\b(em|de|por) (o|a|os|as) /g, (_, p, a) => (p === 'em' ? 'n' : p === 'de' ? 'd' : 'pel') + (p === 'por' ? (a.startsWith('o') ? 'o' : 'a') + (a.endsWith('s') ? 's' : '') : a) + ' ').replace(/\ba (o|os) /g, 'a$1 '.replace('aa', 'ao'));
const participio = (lema) => PARTICIPIOS[lema] || conjugar(lema, 'particípio') || lema.replace(/ar$/, 'ado').replace(/[ei]r$/, 'ido');
const generoGuess = (nome) => {
  const w = String(nome || '').replace(/^(o|a|os|as|um|uma)\s+/i, '').split(/\s+/)[0].toLowerCase();
  if (/^(a|as|uma)\s/i.test(nome)) return 'f';
  if (/^(o|os|um)\s/i.test(nome)) return 'm';
  return (lexicoCarregado() && generoDe(w)) || (femHeur(w) ? 'f' : 'm');
};
/** Particípio ou estado concordando com quem muda ("a porta" → aberta). */
function concordar(palavra, portador) {
  if (!palavra || /\s/.test(palavra)) return palavra;
  const pl = /^(os|as)\s/i.test(portador || '') || (/s$/.test(portador || '') && !/(ás|ês|ís|ós|ús|us|is)$/.test(portador || ''));
  let w = palavra;
  if (generoGuess(portador) === 'f') w = w.replace(/o$/, 'a');
  if (pl && !/s$/.test(w)) w += 's';
  return w;
}
const estadoAntes = (depois) => OPOSTOS[depois.replace(/a(s?)$/, 'o$1').replace(/s$/, '')] || null;
const perfeito3 = (lema) => conjugar(lema, 'perfeito', 2) || lema;

function falanteDe(f) {
  const m = f.texto.match(/[—–]\s*(?:\p{L}+\s+)?(disse|perguntou|respondeu|gritou|sussurrou|murmurou|falou|exclamou|retrucou|ameaçou|prometeu|confessou|mentiu|ordenou|pediu|declarou|implorou|rosnou|riu|suspirou)\s+([\p{Lu}][\p{L}'-]*|ele|ela)/u);
  return m ? m[2] : null;
}
function falaPura(f) {
  let t = f.texto.replace(/^\s*[—–-]\s*/, '');
  const k = t.search(/\s[—–]\s/);
  if (k > 0) t = t.slice(0, k);
  return t.trim();
}

function atoDeFala(texto) {
  for (const [cod, re] of ATOS_DE_FALA) if (u(re).test(texto)) return cod;
  if (/\?\s*$/.test(texto)) return 'D5.2';
  return 'D5.1';
}
function atoRelatado(texto) {
  if (/\b(perguntou|indagou|quis saber)\b/i.test(texto)) return 'D5.2';
  if (/\b(ordenou|mandou|pediu|exigiu|implorou|suplicou)\b/i.test(texto)) return 'D5.3';
  if (/\b(prometeu|jurou|garantiu que (iria|ia))\b/i.test(texto)) return 'D5.4';
  if (u(/\b(agradeceu|desculpou-se|xingou|lamentou|parabenizou)\b/i).test(texto)) return 'D5.5';
  if (u(/\b(declarou|nomeou|proclamou|sentenciou|batizou)\b/i).test(texto)) return 'D5.6';
  if (/\b(cumprimentou|saudou|despediu-se)\b/i.test(texto)) return 'D5.7';
  return 'D5.1';
}

// ───────────────────────── C1 · candidatos por frase ─────────────────────────

/** v1.4: reação do corpo (as mãos tremiam, soltou o ar, cerrou os punhos) é interior, não operação de enredo. */
const ATMOSFERA = u(/^(?:[^,]{0,40},\s*)?(?:o|a|os|as|um|uma|nenhuma|nenhum)\s+(?:chuva|tempestade fina|vento|brisa|céu|nuvens?|sol|lua|estrelas?|névoa|neblina|frio|calor|ar|silêncio|noite|tarde|manhã|bando de pássaros|corvo|pétalas|música|cheiro|luz|luzes|primeiras luzes|horas|fim de tarde|chuva fina)\b/i);
const ATMO_VERBO = u(/\b(passavam|caíam|subia|escondia|aumentava|pesava|brilhavam|estava|estavam|era|eram|cobria|cobriam|trazia|caía|caiu|começou a cair|brilhava|brilhavam|iluminava|soprava|sopravam|passava|mudou de direção|cruzou o céu|enchiam|tingia|pairava|vinha|vinham|batia|tomou conta|não parava|aquecia|se acendiam|custavam|rangia|grasnou|nasceu|se punha|voavam|cheirava|sumiu|continuava|chegou)\b/i);
const EMOCAO_INTERIOR = u(/\b(?:(?:uma onda|um arrepio|uma pontada|um aperto|um calafrio) de (?:medo|raiva|alívio|esperança|culpa|saudade|tristeza|angústia|mágoa|pavor|desespero|ciúme|insegurança|orgulho|ternura|paz|coragem|calma|alegria|vergonha|ódio|nervosismo|ansiedade|emoção|emoções|lágrimas|dor)\s+(?:atravessou|tomou conta de|invadiu|percorreu|subiu por)|(?:tentou|tentava|tentaram) (?:disfarçar|esconder|controlar|conter|engolir) (?:o|a|os|as|seu|sua|seus|suas) (?:medo|raiva|alívio|esperança|culpa|saudade|tristeza|angústia|mágoa|pavor|desespero|ciúme|insegurança|orgulho|ternura|paz|coragem|calma|alegria|vergonha|ódio|nervosismo|ansiedade|emoção|emoções|lágrimas|dor))\b/gi);
const GESTO_SOMATICO = u(/\b(?:(?:as mãos|os joelhos|as pernas|a voz|o queixo|os lábios|o corpo|os dedos)\s+(?:tremiam|tremia|tremeram|tremeu|falharam|falhou|cederam|vacilaram)|(?:o coração|o peito|a garganta|o estômago)\s+(?:disparou|disparava|apertou|apertava|acelerou|fechou|afundou|gelou|deu um salto)|soltou o ar|soltou um suspiro|prendeu a respiração|respirou fundo|cerrou os punhos|baixou os olhos|desviou o olhar|mordeu o lábio|engoliu em seco|endireitou os ombros|levantou a cabeça|fechou os olhos|sorriu sem vontade|sorriu de leve|riu sem perceber|a respiração falhou|os olhos se encheram de lágrimas)\b/gi);
function candidatos(f, info) {
  const c = new Map();
  const add = (n, papel, s, pista, extra = {}) => {
    if (s <= 0) return;
    const a = c.get(n);
    // a mesma operação sinalizada por outro verbo soma evidência
    const outro = a && extra.lema && a.lema && a.lema !== extra.lema;
    if (!a || s > a.score) c.set(n, { n, papel, score: Math.min(1, s + (outro ? 0.08 : 0)), pistas: [...(a ? a.pistas : []), pista], ...extra, multi: !!(outro || a?.multi) });
    else { a.pistas.push(pista); if (outro) { a.score = Math.min(1, a.score + 0.08); a.multi = true; } }
  };
  const texto = f.texto;
  if (f.tipo === 'quebra' || f.tipo === 'titulo') return c;
  const toks = tokens(texto);
  const low = texto.toLowerCase();
  const perguntaNaFala = f.tipo === 'dialogo' && /\?\s*$/.test(falaPura(f));
  const fatorFala = 1;
  const vozNarrador = f.tipo === 'narracao' && u(/^\s*(confesso|admito|acho|sei|juro|acredito|reconheço|confesso que|não sei)\b/i).test(texto);
  const fimFala = f.tipo === 'dialogo' ? (() => { const k = texto.slice(2).search(/\s[—–]\s/); return k >= 0 ? k + 2 : texto.length; })() : 0;

  // v1.4: frase de atmosfera (chuva, vento, céu, silêncio…) sem nenhum ser em cena: descrição, não operação
  const comSer = (info?.menc || []).some((m) => m.categoria === 'personagem') || /\b(ele|ela|eles|elas|eu|nós|você|vocês)\b/i.test(texto);
  if (!comSer && ATMOSFERA.test(texto) && ATMO_VERBO.test(texto.replace(/^[^,]{0,40},\s*/, ''))) return c;
  // salto grande de tempo sem ninguém em cena ('Meses se passaram.', 'As estações mudaram, e a vida seguiu.'): moldura, não operação
  if (!comSer && /^\s*(?:(?:dias|semanas|meses|anos|décadas) se passaram|um ano se passou|muito tempo depois|as estações mudaram|o tempo passou|a vida seguiu)\b/i.test(texto)) return c;
  const somatico = [...texto.matchAll(GESTO_SOMATICO), ...texto.matchAll(EMOCAO_INTERIOR)].map((m) => [m.index, m.index + m[0].length]);
  const interiorEmocional = somatico.length > 0 && EMOCAO_INTERIOR.test(texto); EMOCAO_INTERIOR.lastIndex = 0;
  for (let k = 0; k < toks.length; k++) {
    const tk = toks[k];
    if (somatico.some(([a, b]) => tk.ini >= a && tk.ini < b)) continue;
    const lemas = lemasDe(tk.t);
    if (!lemas.length) continue;
    let tempo = tempoDe(tk.t);
    if (!tempo && /(ia|iam)$/.test(tk.t.toLowerCase()) && lemas.some((l) => /[ei]r$/.test(l) && [conjugar(l, 'imperfeito', 2), conjugar(l, 'imperfeito', 5)].includes(tk.t.toLowerCase()))) tempo = 'imperfeito';
    const emFala = tk.ini < fimFala;
    const antes = toks.slice(Math.max(0, k - 2), k).map((x) => x.t.toLowerCase());
    const negado = antes.some((x) => NEG.has(x));
    const depois = texto.slice(tk.fim, tk.fim + 60).toLowerCase();
    // infinitivo complemento ("para alcançar", "tentou abrir", "queria fugir"): é meta, não operação feita
    const ant1 = antes[antes.length - 1] || '';
    const complemento = lemas.includes(tk.t.toLowerCase()) && (MODAIS.has(ant1) || [...lemasDe(ant1)].some((l) => MODAIS_LEMA.has(l)) || ehModal(ant1));
    if (complemento) continue;
    if (DETERMINANTES.has(ant1) && !(tempo && /(ia|iam|ava|avam|ou|eu|iu|aram|eram|iram)$/.test(tk.t.toLowerCase()))) continue;
    if (lemas.includes(tk.t.toLowerCase()) && !/^(ao|sem|após)$/.test(ant1)) continue; // infinitivo solto ("viu o mestre cair"): não é ação feita
    const sub = emSubordinada(texto, tk.ini);
    if (f.tipo === 'narracao' && /^(confesso|admito|conto|juro|prometo|revelo|confessei|admiti)$/i.test(tk.t)) continue; // voz do narrador (D6.5) // "o comando", "a luta": substantivo, não verbo
    const auxAntes = /^(foi|foram|fora|é|são|era|eram|tinha|tinham|havia|haviam|tem|têm|sido|ter|ser|estava|estavam|ficou|ficaram)$/.test(ant1);
    const ehPart = /(ad|id)[oa]s?$/.test(tk.t.toLowerCase()) && (!auxAntes || /^(estava|estavam|ficou|ficaram|está|estão|tinha|tinham)$/.test(ant1) && !/(ad|id)[oa]s?$/.test(ant1) && /^(estava|estavam|está|estão)$/.test(ant1));
    if (ehPart) continue; // particípio como adjetivo ("corredor inundado", "trava emperrada")
    const subj = /(sse|ssem|ssemos)$/.test(tk.t.toLowerCase());
    if (subj) continue; // subjuntivo: ação pedida, temida ou impedida, não feita
    for (const lema of lemas) {
      for (const e of entradasDe(lema)) {
        let { n, papel } = e;
        let s = e.peso * fatorFala;
        const p = [`${tk.t} (${lema}${e.via ? ', como ' + e.via : ''})`];
        if (emFala) s *= ['N2', 'N3', 'N4', 'N7'].includes(n) ? 0.55 : 0.8;
        if (emFala && perguntaNaFala) s *= 0.35;
        if (sub) s *= 0.6;
        if (vozNarrador) s *= 0.4;
        if (lema === 'esconder' && n === 'N3' && !/-se$|^se$/.test(tk.t + ' ' + ant1) && !/\bse\s+escond/i.test(texto)) continue;
        if (lema === 'esconder' && n === 'N9' && (/-se$/.test(tk.t) || /\bse\s+escond/i.test(texto))) continue;
        if (tempo === 'imperfeito') {
          if (n === 'N1') s *= 1.15;
          else if (['N2', 'N5', 'N6', 'N7'].includes(n)) s *= 0.78;
        }
        if (n === 'N1' && tempo && tempo !== 'imperfeito') s *= 0.5;
        if (subj) s *= 0.6;
        if (tempo === 'futuro_pret') s *= 0.7;
        if (negado) {
          if (n === 'N7' && papel === 'sucesso' && tempo === 'imperfeito') { n = 'N4'; papel = 'obstaculo'; s = 0.6; p.push('não conseguia: oposição em curso'); }
          else if (n === 'N7' && papel === 'sucesso') { papel = 'fracasso'; p.push('negado: fracasso'); }
          else if (n === 'N2' || n === 'N5') s *= 0.4;
          else if (n === 'N3') s *= 0.5;
        }
        if (n === 'N3' && papel === 'travessia' && MOVIMENTO_FRACO.has(lema) && !RX.rumo.test(depois) && !/^\s+(para|até|pel[oa]s?|em direção)/.test(depois)) s *= 0.6;
        if (lema === 'perder' && RX.luta.test(depois)) { n = 'N7'; papel = 'fracasso'; s = 0.72; p.push('perdeu a disputa'); }
        if (lema === 'contar' && !/(verdade|segredo|tudo|que )/.test(depois)) s *= 0.5;
        if (lema === 'encontrar' || lema === 'achar') {
          if (RX.pista.test(depois)) { papel = 'pista'; s = Math.max(s, 0.75); }
          else if (/^\s+(o |a )?[\p{Lu}]/u.test(texto.slice(tk.fim, tk.fim + 12))) s *= 0.7; // encontrar alguém
        }
        if (lema === 'seguir' && n === 'N3' && papel === 'perseguicao' && !/^\s+(o |a )?[\p{Lu}]/u.test(texto.slice(tk.fim, tk.fim + 12))) papel = 'travessia';
        if (lema === 'conseguir' && /^\s+\p{L}+(ar|er|ir)\b/u.test(texto.slice(tk.fim, tk.fim + 20))) s = Math.max(s, 0.72);
        if (lema === 'salvar' || lema === 'resgatar') { n = 'N7'; papel = 'resgate'; }
        if ((lema === 'abandonar' || lema === 'desistir') && /(busca|procura|plano|missão|ideia)/.test(depois)) { n = 'N7'; papel = 'abandono'; s = 0.7; }
        if (lema === 'deixar' || lema === 'deixou') continue;
        if (n === 'N2' && papel !== 'ruptura' && VINCULO.test(texto)) { papel = 'ruptura'; s = Math.max(s, 0.66); }
        add(n, papel, s, p.join(' · '), { verbo: tk.t, lema, ini: tk.ini, fim: tk.fim, tempo, negado });
      }
    }
  }

  // tentativa: "tentou abrir" → direção; "tentou…, mas" → oposição
  if (RX.tent.test(texto) && !interiorEmocional) {
    add('N3', 'objetivo', 0.55 * fatorFala, 'tentativa');
    if ((RX.adv.test(texto) || RX.falha.test(texto))) add('N4', 'obstaculo', 0.62 * fatorFala, 'tentativa frustrada');
  }
  if (RX.falha.test(texto)) {
    if (RX.fracasso.test(texto)) add('N7', 'fracasso', 0.66, 'em vão / sem sucesso');
    else add('N4', 'obstaculo', 0.58, 'não conseguiu / não pôde');
  }
  if (RX.adv.test(texto) && (c.has('N3') || c.has('N7')) && !c.has('N4')) add('N4', 'obstaculo', 0.42, 'adversativa contra a trajetória');
  const pr = texto.match(RX.prop);
  if (pr && ehInfinitivo(pr[2])) {
    const meta = texto.slice(pr.index).replace(/[.!?…]+$/, '');
    const ja = c.get('N3');
    add('N3', ja ? ja.papel : 'objetivo', Math.max(0.6, (ja?.score || 0) + 0.15) * fatorFala, `propósito: "${meta.slice(0, 40)}"`, { meta, ...(ja ? { verbo: ja.verbo, lema: ja.lema, ini: ja.ini, fim: ja.fim } : {}) });
  }
  if (RX.rumo.test(texto)) {
    const ja = c.get('N3');
    if (ja) { ja.score = Math.min(1, ja.score + 0.15); ja.pistas.push('rumo a / em busca de'); }
    else add('N3', /busca|procura/.test(low) ? 'busca' : 'travessia', 0.5, 'rumo a / em busca de');
  }
  const conIni = RX.con.exec(texto);
  if (conIni) {
    const papel = RX.custo.test(texto) ? 'custo' : /\b(punid|castigad|condenad|banid|exilad|expuls|pres[oa]s?\b)/i.test(texto) ? 'punicao' : /\b(recompens|premiad|honrad|condecorad|recebeu)/i.test(texto) ? 'recompensa' : RX.pend.test(texto) ? 'pendencia' : /\b(espalhou|espalhar|todos souberam|a notícia)/i.test(texto) ? 'propagacao' : 'alteracao';
    const jaN8 = c.get('N8');
    add('N8', jaN8 && jaN8.papel !== 'alteracao' ? jaN8.papel : papel, conIni.index < 25 ? 0.78 : 0.6, `conector de consequência: "${conIni[0]}"`);
  } else if (RX.custo.test(texto)) add('N8', 'custo', 0.6, 'custo');
  if (RX.pend.test(texto)) add('N8', 'pendencia', 0.55, 'nova pendência');
  if (RX.per.test(texto)) {
    const ja = c.get('N2');
    if (ja) { ja.score = Math.min(1, ja.score + 0.15); ja.pistas.push('de repente / foi quando'); }
    else if (info.eventos.length) add('N2', 'gatilho', 0.5, 'de repente + acontecimento');
  }
  if (RX.fim.test(texto)) {
    const ja = c.get('N7');
    if (ja) { ja.score = Math.min(1, ja.score + 0.15); ja.pistas.push('finalmente / por fim'); }
    else if (info.eventos.length) add('N7', 'sucesso', 0.42, 'finalmente + acontecimento');
  }
  if (RX.dis.test(texto)) {
    const ja = c.get('N11');
    if (ja) { ja.score = Math.min(1, ja.score + 0.2); ja.pistas.push('aos poucos / com o tempo'); }
    else if (/\b(deixou de|deixaram de)\s+(procurar|lutar|buscar|esperar|tentar)/i.test(texto)) add('N11', 'desistencia', 0.62, 'deixou de');
    else if (u(/\b(rancor|ódio|raiva|amor|amizade|medo|vínculo|guerra|conflito|disputa|rivalidade)\b/i).test(texto)) add('N11', /amizade|amor|vínculo/i.test(texto) ? 'extincao' : 'esvaziamento', 0.6, 'sentimento ou conflito que se apaga');
  }
  const delim = /\b(restavam|restava|só havia|havia apenas|apenas duas|apenas dois)\b.{0,40}\b(opções|caminhos|saídas|escolhas|alternativas)/i.test(texto);
  const bif = RX.bif.test(texto) && !delim;
  if (bif) add('N10', /separ|divid|grupo/.test(low) ? 'divisao' : 'encruzilhada', 0.78, 'dois caminhos / encruzilhada');
  if (/\b(podia|poderia|podiam)\b.{3,60}\bou\b/i.test(texto) && /\bmas não (os|as) (dois|duas)|apenas um|só um/i.test(texto)) add('N10', 'dilema_aberto', 0.7, 'ou… ou, não os dois');
  if (/\b(restavam|restava|só havia|havia apenas|apenas duas|apenas dois)\b.{0,40}\b(opções|caminhos|saídas|escolhas|alternativas)/i.test(texto)) add('N6', 'delimitacao', 0.76, 'opções contadas');
  if (RX.sel.test(texto)) {
    const ja = c.get('N6');
    if (ja) { ja.score = Math.min(1, ja.score + 0.15); ja.pistas.push('em vez de / deixando'); }
    else add('N6', 'escolha', 0.55, 'em vez de / deixando');
  }
  if (RX.rev.test(texto)) {
    const ja = c.get('N5');
    if (ja) { ja.score = Math.min(1, ja.score + 0.15); ja.pistas.push('percebeu que / descobriu que'); }
    else add('N5', 'descoberta', 0.62, 'percebeu que / soube que');
  }
  if (RX.desm.test(texto)) add('N5', 'desmistificacao', 0.66, 'na verdade / não passava de');
  if (RX.ofu.test(texto)) {
    const ja = c.get('N9');
    if (ja) ja.score = Math.min(1, ja.score + 0.2);
    else add('N9', /lembr/.test(low) ? 'esquecimento' : /apag/.test(low) ? 'apagamento' : 'ruido', 0.58, 'perda de clareza');
  }
  // v1.1 · papéis pelo contexto
  if (/^\s*(um|uma|uns|umas|alguém)\s/i.test(texto) && u(/\b(chegou|chegaram|entrou|entraram|apareceu|apareceram|surgiu|surgiram|irrompeu|invadiu|invadiram|adentrou|veio|vieram|bateu à porta)\b/i).test(texto)) add('N2', 'intrusao', 0.72, 'alguém de fora chega');
  if (!RX.bif.test(texto) && u(/\b(abriu|abriram|abriu-se|se abriu|se abriram|destrancou|destrancaram|liberou|cedeu passagem|deu passagem)\b/i).test(texto) && RX.barreira.test(texto) && (RX.fim.test(texto) || u(/\b(para (ele|ela|eles|elas|nós|todos)|livre|caminho|passagem|saída)\b/i).test(texto))) add('N2', 'oportunidade', 0.72, 'caminho que se abre');
  if (u(/\b(empat|nenhum dos dois|impasse|sem vencedor|ninguém venceu|nem um nem outro)/i).test(texto)) add('N7', 'impasse', 0.8, 'ninguém vence');
  if (u(/\b(assinaram|assinou|selaram|selou|firmaram|firmou|fizeram as pazes|apertaram as mãos)\b/i).test(texto) && u(/\b(tratado|acordo|paz|pacto|trégua|aliança|contrato|mãos)\b/i).test(texto)) add('N7', 'acordo', 0.76, 'acordo firmado');
  if (u(/\b(como recompensa|em recompensa|como prêmio|em troca|recompensou|premiou)\b/i).test(texto)) add('N8', 'recompensa', 0.76, 'recompensa');
  if (u(/\b(de propósito|propositalmente|falsificad|forjad|adulterad|era falso|era falsa)/i).test(texto)) add('N9', 'mentira', 0.62, 'falsidade deliberada');
  if (f.tipo === 'dialogo' && u(/\b(fui eu|era eu|eu (matei|menti|roubei|traí|escondi|fiz isso)|a verdade é|confesso|tenho que (te |lhe )?contar)\b/i).test(texto.slice(0, fimFala))) add('N5', 'segredo', 0.76, 'confissão na fala');
  for (const [re, n, papel, peso, nome] of EXPRESSOES) if (re.test(texto)) add(n, papel, peso, `expressão: ${nome}`);
  if (CONCESSIVA.test(texto) && (/\b(não|nunca|nem)\b/i.test(texto) || RX.falha.test(texto))) add('N4', 'obstaculo', 0.68, 'por mais que… não');
  if (u(/\b(separava|separavam|bloqueava|bloqueavam|isolava|isolavam|barrava|barravam)\b/i).test(texto)) add('N4', 'barramento', 0.66, 'algo se interpõe');
  if (u(/\b(tinha|tinham|tenho|temos|tive) (que|de) \p{L}+r\b|\b(precisava|precisavam|precisava de)\b/i).test(texto) && f.tipo === 'narracao' && !/\?\s*$/.test(texto)) add('N3', 'objetivo', 0.6, 'tinha que / precisava');
  if (f.tipo === 'dialogo' && u(/\b(é você|foi você|era você|(o|a) (traidor|traidora|culpado|culpada|assassino|assassina) é)\b/i).test(texto.slice(0, fimFala))) add('N5', 'identificacao', 0.7, 'acusação na fala');
  nominais(texto, toks, add);
  const semVerboForte = ![...c.values()].some((x) => x.n !== 'N1' && x.score >= 0.5);
  if (RX.est.test(texto)) add('N1', 'referencia', 0.66, 'havia / existia / vivia');
  if (RX.ident.test(texto)) add('N1', 'identidade', 0.62, 'chamava-se / era conhecido');
  if (/^\s*[\p{Lu}][\p{L}'-]*(\s+[\p{Lu}][\p{L}'-]*)?\s+(era|é|eram|são)\s+(o|a|os|as|um|uma)\s/u.test(texto) && semVerboForte) add('N1', 'identidade', 0.56, 'X era o/um…');
  if (RX.habito.test(texto) && semVerboForte) add('N1', 'normalidade', 0.5, 'hábito');
  if (info.relacoes.length && semVerboForte) add('N1', 'vinculo', 0.52, 'relação vigente');
  if (info.regras.length && semVerboForte) add('N1', 'regra', 0.58, 'regra do mundo');
  if (info.estados.length && semVerboForte && RX.copula.test(texto)) add('N1', 'referencia', 0.5, 'estado vigente');
  // v1.3 · leitor por protótipos: só quando as regras não têm certeza
  const maxRegra = Math.max(0, ...[...c.values()].map((x) => x.score));
  if (maxRegra < 0.4 && f.tipo === 'narracao' && f.dominante === 'representar' && !f.funcoes?.interiorizar?.ativo && !vozNarrador && !/\?\s*$/.test(texto) && toks.length >= 3) {
    const L = lerSentido(texto);
    if (L && L.confianca >= 0.4 && L.semelhanca >= SEM_MIN) add(L.n, L.papel, 0.3 + 0.3 * L.confianca, `protótipos (${Math.round(L.confianca * 100)}%): parecida com "${L.vizinhos[0].texto}"`, { prototipo: true });
  }
  if (f.tipo === 'dialogo') {
    const fala = falaPura(f);
    if (u(/\b(vou te|vou lhe|vai pagar|vai se arrepender|se você|se der mais|ou eu|você vai morrer|eu te mato)\b/i).test(fala)) add('N2', 'ameaca', 0.62, 'ameaça na fala');
    else if (u(/\b(prometo|juro)\b/i).test(fala)) add('N3', 'intencao', 0.5, 'promessa na fala');
  }
  return c;
}

/** v1.1 · nomes de ação: "a fuga de Kenji deixou…" (causa) ou "a traição mudou tudo" (a própria operação). */
const CAUSAL_ANTES = u(/\b(por causa d[oa]s?|devido [àa]s?|após [oa]s?|depois d[oa]s?|em razão d[oa]s?|graças [àa]s?|com [oa]s?)\s*$/i);
function nominais(texto, toks, add) {
  for (let k = 0; k < toks.length; k++) {
    const w = toks[k].t.toLowerCase();
    const nom = NOMES_OPERACAO[w] || NOMES_OPERACAO[w.replace(/s$/, '')];
    if (!nom) continue;
    const ant = (toks[k - 1]?.t || '').toLowerCase();
    if (!DETERMINANTES.has(ant) && !/^(sua|seu|tal|essa|esta|aquela)$/.test(ant)) continue;
    const [n, papel] = nom;
    const antes = texto.slice(0, toks[k].ini);
    if (CAUSAL_ANTES.test(antes)) { add('N8', 'alteracao', 0.62, `por causa d${ant.endsWith('a') ? 'a' : 'o'} ${w}`); continue; }
    const sujeito = toks.slice(0, k).every((x) => DETERMINANTES.has(x.t.toLowerCase()) || /^[\p{Lu}]/u.test(x.t) === false && x.t.length < 4);
    let verbo = null;
    for (let j = k + 1; j < toks.length && j < k + 8; j++) {
      const t = toks[j].t.toLowerCase();
      if (FORMAS_CAUSA.has(t)) { verbo = FORMAS_CAUSA.get(t); break; }
      if (lemasDe(t).length) { verbo = '!'; break; }
      if (tempoDe(t)) { verbo = '?'; break; }
    }
    const mudaTudo = u(/^\s*(de \p{L}+\s+)?(mudou|mudara|abalou|transformou|virou|destruiu|arruinou|acabou com)\b/i).test(texto.slice(toks[k].fim));
    if (sujeito && n === 'N3' && ['levar', 'trazer'].includes(verbo)) { add(n, papel, 0.74, `"${w}" leva a algum lugar`); continue; }
    if (sujeito && verbo && !['?', '!'].includes(verbo)) {
      const pc = verbo === 'custar' ? 'custo' : ['render', 'valer', 'garantir', 'conceder', 'dar'].includes(verbo) ? 'recompensa' : verbo === 'condenar' ? 'punicao' : 'alteracao';
      add('N8', pc, 0.74, `"${w}" causa: ${verbo}`);
    } else add(n, papel, sujeito && mudaTudo ? 0.72 : verbo === '!' ? 0.35 : sujeito ? 0.6 : 0.4, `nome de ação: ${w}`, { lema: w });
  }
}

/** Viterbi sobre as frases: a operação principal de cada frase, pela evidência e pela sequência. */
function viterbi(listas, quebras) {
  const estados = ['∅', ...ORDEM_N];
  const memorias = ['N0', ...ORDEM_N];
  const emissao = (c, s) => {
    if (s === '∅') return Math.log(VAZIO);
    const x = c.get(s);
    return x && x.score >= 0.25 ? Math.log(x.score + 0.02) : -9;
  };
  let V = new Map([['∅|N0', { v: 0, trilha: [] }]]);
  for (let i = 0; i < listas.length; i++) {
    const c = listas[i];
    const nv = new Map();
    for (const [k, { v, trilha }] of V) {
      let mem = k.split('|')[1];
      if (quebras[i]) mem = 'N0';
      for (const s of estados) {
        const e = emissao(c, s);
        if (e < -8) continue;
        const bonus = s === '∅' ? 0 : 0.8 * (TR[mem]?.[s] || 0);
        const m2 = s === '∅' ? mem : s;
        const chave = `${s}|${m2}`;
        const total = v + e + bonus;
        if (!nv.has(chave) || nv.get(chave).v < total) nv.set(chave, { v: total, trilha: [...trilha, s] });
      }
    }
    // poda para manter o custo baixo em textos longos
    V = new Map([...nv].sort((a, b) => b[1].v - a[1].v).slice(0, 40));
  }
  const melhor = [...V.values()].sort((a, b) => b.v - a.v)[0];
  return melhor ? melhor.trilha : listas.map(() => '∅');
}

// ───────────────────────── C3/C4 · extração por frase ─────────────────────────

const OBJ_CENARIO = new Map();
for (const o of ['O.E7', 'O.E6', 'O.E5', 'O.E4', 'O.E3', 'O.E2']) for (const w of CENARIO[o].split(' ')) if (!OBJ_CENARIO.has(w)) OBJ_CENARIO.set(w, o);
const PRIOR_SENT = ['noun.person', 'noun.animal', 'noun.group', 'noun.location', 'noun.artifact', 'noun.object', 'noun.substance', 'noun.food', 'noun.plant', 'noun.body'];
const NAO_NOME = new Set('Garoto Fique Pode Fala Lembre Cuidado Mesmo Todo Engraçado Imagina Vai Respira Pensa Escute Atenção Muito Tá Hum Sério Valeu Obrigado Perdão Jovem Desde Ninguém Acontece Eu Postura Errar Força Nada Passo Relaxa Tenta Isso Quanto Quem Por Precisa Impressionante Alguém Venha Seria Toda Há Os Não Escuta Olha Havia Dava Veja Espera Calma Relaxa Que Quantos Quantas Qual Quem Desde Até Talvez Confesso Fala Vai Vou Bora Mano Foi Era Sem Rápido Devagar Obrigado Sim Não Ah Oh Ei Hm Droga Tchau Ele Ela Eles Elas Mas E Então Depois Quando Se Não Já Ainda Talvez Nunca Sempre Aquele Aquela Isso Aquilo Este Esta Esse Essa Por Para Com Sem Em No Na Nos Nas Um Uma O A Os As De Do Da Ao À Eu Tu Você Nós Vós Vocês Meu Minha Seu Sua Naquela Naquele Nesse Nessa Neste Nesta Enquanto Como Onde Porque Pois Logo Assim Ninguém Alguém Tudo Nada Cada Todo Toda Todos Todas Agora Hoje Ontem Amanhã Sim Lá Aqui Ali Mais Muito Pouco'.split(' '));
const RELACIONAIS = new Set('frente lado meio fundo cima baixo volta redor centro beira perto longe direita esquerda costas vez tempo jeito modo forma maneira parte resto'.split(' '));
let NOMES_NO_MEIO = new Set();
const dentroDeItalico = (t, pos) => { const a = t.slice(0, pos).split('*').length - 1; return a % 2 === 1; };
const tipoLexical = (w) => {
  if (RELACIONAIS.has(w)) return null;
  const sing = w.replace(/(ões|ães)$/, 'ão').replace(/s$/, '');
  if (OBJ_CENARIO.has(w)) return { lema: w, o: OBJ_CENARIO.get(w) };
  if (OBJ_CENARIO.has(sing)) return { lema: sing, o: OBJ_CENARIO.get(sing) };
  if (!lexicoCarregado()) return null;
  const a = analisarPalavra(w);
  if (!a || !/substantivo/.test(a.classe || '')) return null;
  const X = (relacoesCarregadas() && relacoesDe(a.lema)?.X) || [a.sentido];
  if (!PRIOR_SENT.includes(a.sentido) && a.sentido !== 'noun.communication') return null; // o sentido principal tem de ser concreto
  if (X.includes('noun.communication') && X.some((x) => ['noun.artifact', 'noun.substance', 'noun.object'].includes(x))) return { lema: a.lema, o: 'O.E7' };
  const sent = PRIOR_SENT.includes(a.sentido) ? a.sentido : null;
  if (!sent) return null;
  let o = SENTIDO_PARA_O[sent];
  if (o === 'O.E5' && (a.mundo === 'grupo.instituicao' || OBJ_CENARIO.get(a.lema) === 'O.E6')) o = 'O.E6';
  return { lema: a.lema, o };
};
/** v1.1 · elementos que o catálogo não traz: substantivos concretos (léxico + cenário) e nomes próprios novos. */
function mencoesLexicais(f, menc) {
  if (f.tipo === 'quebra' || f.tipo === 'titulo') return [];
  const out = [];
  const ocupado = (ini, fim) => menc.some((m) => m.ini < fim && m.fim > ini) || out.some((m) => m.ini < fim && m.fim > ini);
  const toks = tokens(f.texto);
  for (let k = 0; k < toks.length; k++) {
    const tk = toks[k];
    const ini = f.inicio + tk.ini, fim = f.inicio + tk.fim;
    if (ocupado(ini, fim)) continue;
    const ant = (toks[k - 1]?.t || '').toLowerCase();
    if (/^[\p{Lu}]/u.test(tk.t) && dentroDeItalico(f.texto, tk.ini)) continue;
    if (/^[\p{Lu}]/u.test(tk.t) && k > 1 && /^d[eoa]s?$/i.test(toks[k - 1].t) && /^[\p{Lu}]/u.test(toks[k - 2].t)) continue; // "Rei das Maldições": parte de um nome
    if (/^[\p{Lu}]/u.test(tk.t) && (k === 0 || /[.!?…—:]\s*$/.test(f.texto.slice(0, tk.ini))) && !NOMES_NO_MEIO.has(tk.t)) {
      const lw = tk.t.toLowerCase();
      if (NAO_NOME.has(tk.t) || /^(\d|um|dois|três|quatro|cinco|seis|sete|oito|nove|dez|vinte|trinta|cem|mil|sessenta|setenta|oitenta|noventa|quarenta|cinquenta)/i.test(lw)) continue;
      if (lexicoCarregado() && analisarPalavra(lw) && !/próprio/.test(analisarPalavra(lw).classe || '')) continue;
      if (lemasDe(lw).length || tempoDe(lw)) continue;
      const prox = toks[k + 1]?.t || '';
      if (!(tempoDe(prox) || lemasDe(prox).length || /^,$/.test(f.texto[tk.fim]))) continue;
    }
    if (/^[\p{Lu}]/u.test(tk.t) && !NAO_NOME.has(tk.t) && (k > 0 || toks.length > 1)) {
      // nome próprio novo: "Haruto", "Mahito", "Sendai"
      let j = k; let nome = tk.t;
      while (toks[j + 1] && (/^[\p{Lu}]/u.test(toks[j + 1].t) || (/^(d[eoa]s?)$/.test(toks[j + 1].t) && toks[j + 2] && /^[\p{Lu}]/u.test(toks[j + 2].t)))) { j++; nome += ' ' + toks[j].t; }
      if (k === 0 && !toks[1]) continue;
      const depois = toks[j + 1]?.t || '';
      const lugar = /^(em|no|na|para|de|até)$/i.test(ant) && !/(ou|eu|iu|ava|ia)$/.test(depois);
      const lex = lexicoCarregado() ? analisarPalavra(tk.t) : null;
      if (lex && lex.classe && !/nome|próprio|substantivo/.test(lex.classe) && k === 0) continue;
      const cab = tipoLexical(tk.t.toLowerCase());
      const comArt = /^(o|a|os|as|um|uma|do|da|no|na|ao|à|pelo|pela)$/.test(ant);
      const o = lugar || /^lugar/.test(lex?.mundo || '') ? 'O.E4' : comArt && cab ? cab.o : 'O.E1';
      out.push({ nome, categoria: o === 'O.E1' ? 'personagem' : 'lugar', subtipo: 'novo', o, id: 'N:' + nome, ini, fim: f.inicio + toks[j].fim });
      k = j;
      continue;
    }
    if (!DETERMINANTES.has(ant) && !/^(sua|seu|suas|seus|meu|minha|tal|cada|velho|velha|antigo|antiga|grande)$/.test(ant)) continue;
    const w = tk.t.toLowerCase();
    if (NOMES_OPERACAO[w] || w.length < 3) continue;
    const t = tipoLexical(w);
    if (!t) continue;
    out.push({ nome: t.lema, categoria: 'lexico', subtipo: null, o: t.o, id: 'L:' + t.lema, ini, fim });
  }
  return out;
}

/** O sujeito como texto ("A Cripta das Três Chaves"), quando não é uma entidade reconhecida. */
function sujeitoTexto(texto) {
  let t = texto.replace(/^\s*[^,]{1,25},\s*/, (m) => (/^\s*(por isso|então|depois|assim|naquela|naquele|com isso|logo|portanto|em seguida|mais tarde)/i.test(m) ? '' : m));
  const m = t.match(/^\s*(?:(?:[OoAa]s?|[Uu]ma?|[Aa]quel[ea]|[Ee]st[ea]|[Ee]ss[ea])\s+)?([\p{L}'-]+(?:\s+(?:d[eoa]s?)\s+[\p{L}'-]+|\s+[\p{Lu}][\p{L}'-]*)*)/u);
  if (!m) return null;
  const w = m[1].trim();
  if (/^(ele|ela|eles|elas|não|nunca|então|depois|naquela|naquele|quando|mas|e|se|já|desde|até|quantos|quantas|que|qual|quem|onde|como|três|dois|duas|um|uma|mil|cem|horas|dias|anos|ninguém|alguém|nada|tudo|talvez|sem|por|para|com|em|de|ao|à)$/i.test(w.split(/\s/)[0])) return null;
  return w.split(/\s+/).slice(0, 5).join(' ');
}

function estadosDa(f, menc) {
  const out = [];
  const toks = tokens(f.texto);
  for (const [cod, raizes] of Object.entries(ESTADOS_TIPO)) {
    const rs = raizes.split(' ');
    for (const tk of toks) {
      const w = tk.t.toLowerCase();
      if (rs.some((r) => (r.length <= 4 ? w === r || w === r + 's' || w === r + 'a' || w === r + 'o' || w === r + 'as' || w === r + 'os' : w.startsWith(r)))) {
        if (cod !== 'O.S2' && !RX.copula.test(f.texto) && !/\b(ficou|ficaram|tornou-se|caiu|jazia|mantinha-se|parecia|pareciam|estava|estavam)\b/i.test(f.texto)) continue;
        const portador = menc.filter((m) => m.ini - f.inicio <= tk.ini).slice(-1)[0] || null;
        const nome = portador ? portador.nome : sujeitoTexto(f.texto) || menc[0]?.nome || null;
        out.push({ codigo: cod, valor: w, portador: nome, portadorId: portador ? portador.id : null });
        break;
      }
    }
  }
  return out;
}

function relacoesDa(f, menc) {
  const out = [];
  const ap = f.texto.match(/([\p{Lu}][\p{L}'-]+(?:\s[\p{Lu}][\p{L}'-]+)?),\s+(?:o|a)\s+([^,.;]{3,45}),/u);
  if (ap) out.push({ codigo: 'O.R1', marca: 'aposto', a: ap[1], b: ap[2].trim(), aId: null, bId: null });
  const tem = RX_LIG.test(f.texto) || /\b(pertenc|comand|lider|obedec|represent|simboliz|signific|possu|ligava|ligavam|conectava|jurisdi)/i.test(f.texto);
  if (!tem) return out;
  for (const [cod, re] of PADROES_RELACAO) {
    const m = u(re).exec(f.texto);
    if (!m) continue;
    if (cod === 'O.R8' && menc.length < 2 && !/separad|entre/i.test(m[0])) continue;
    const a = menc[0] || null;
    const b = menc.find((x) => x.nome !== a?.nome) || null;
    const aNome = a?.nome || sujeitoTexto(f.texto);
    if (!aNome) continue;
    out.push({ codigo: cod, marca: m[0], a: aNome, b: b?.nome || null, aId: a?.id || null, bId: b?.id || null });
  }
  return out;
}

function regrasDa(f) {
  const out = [];
  if (f.tipo === 'quebra' || f.tipo === 'titulo') return out;
  for (const [cod, re] of PADROES_REGRA) {
    const m = u(re).exec(f.texto);
    if (!m) continue;
    if (f.tipo === 'dialogo' && cod !== 'O.G6') continue;
    out.push({ codigo: cod, marca: m[0] });
  }
  return out;
}

// ───────────────────────── C5 · discurso ─────────────────────────

function discursoDa(f, sits, contexto) {
  const fn = f.funcoes || {};
  const out = { ativas: [] };
  for (const nome of Object.keys(FUNCAO_PARA_D)) {
    const x = fn[nome];
    if (!x || !x.ativo) continue;
    const sub = (x.subsubtipo && SUBTIPO_PARA_D[`${nome}.${x.subtipo}.${x.subsubtipo}`]) || SUBTIPO_PARA_D[`${nome}.${x.subtipo}`] || null;
    out.ativas.push({ funcao: nome, d: FUNCAO_PARA_D[nome], sub });
  }
  const rep = fn.representar || {};
  const fala = f.tipo === 'dialogo' || (rep.ativo && ['fala_direta', 'fala_relatada', 'fala_livre'].includes(rep.subtipo));
  let d = FUNCAO_PARA_D[f.dominante] || 'D1';
  let sub = null;
  let dominante = f.dominante;
  // D7 e D8 controlam o acesso e o ritmo; só ficam à frente quando a frase não traz conteúdo
  if ((d === 'D7' || d === 'D8') && f.tipo === 'narracao') {
    const cont = Object.keys(FUNCAO_PARA_D).filter((n) => !['focalizar', 'estruturar'].includes(n) && fn[n]?.ativo).sort((a, b) => fn[b].score - fn[a].score)[0];
    if (cont) { dominante = cont; d = FUNCAO_PARA_D[cont]; }
    else if (sits.some((s) => ['ACA', 'EVE', 'PRO'].includes(s.tipo))) { dominante = 'representar'; d = 'D1'; }
    out.controle = FUNCAO_PARA_D[f.dominante];
  }
  if (fala) {
    d = 'D5';
    if (f.tipo === 'dialogo') {
      const t = falaPura(f);
      sub = atoDeFala(t);
      const verboFala = (f.texto.match(/[—–]\s*(\p{L}+)\s+[\p{Lu}]/u) || [])[1] || '';
      if (/^(ordenou|mandou|exigiu|implorou|suplicou|pediu)$/.test(verboFala)) sub = 'D5.3';
      else if (/^(perguntou|indagou)$/.test(verboFala)) sub = 'D5.2';
      else if (/^(prometeu|jurou|ameaçou)$/.test(verboFala)) sub = 'D5.4';
      else if (/^(agradeceu|desculpou-se|xingou|praguejou)$/.test(verboFala)) sub = 'D5.5';
      out.modo = 'direto';
      out.fala = t;
    } else {
      sub = atoRelatado(f.texto);
      out.modo = rep.subtipo === 'fala_livre' ? 'indireto livre' : 'indireto';
    }
    out.enunciador = contexto.falante || null;
  } else if (/\b(conversaram|discutiram|falaram|negociaram|trocaram palavras)\b/i.test(f.texto) && !fn.interiorizar?.ativo) {
    d = 'D5'; sub = 'D5.1'; out.modo = 'narrativizado';
  } else {
    const ativ = out.ativas.find((a) => a.d === d && dominante === a.funcao);
    sub = ativ?.sub || null;
    if (d === 'D1') {
      const tipos = new Set(sits.filter((s) => !s.relatado).map((s) => s.tipo));
      const muda = sits.some((s) => s.muda);
      sub = tipos.has('PRO') ? 'D1.5' : muda && tipos.has('EVE') ? 'D1.4' : tipos.has('ACA') ? 'D1.2' : tipos.has('EVE') ? 'D1.1' : tipos.has('EST') ? 'D1.3' : sub || 'D1.2';
    }
    if (d === 'D3') {
      if (u(/\b(porque|pois|já que|uma vez que|visto que|por causa d)/i).test(f.texto)) sub = 'D3.4a';
      else if (u(/\b(é preciso|era preciso|deve-se|devia-se|basta|primeiro,|para isso)/i).test(f.texto)) sub = 'D3.4b';
      else if (u(/^\s*(se|caso)\b|\b(a menos que|desde que|contanto que)\b/i).test(f.texto)) sub = 'D3.4c';
      else if (u(/\b(para que|a fim de que|com o objetivo de)\b/i).test(f.texto)) sub = 'D3.4d';
      else sub = sub || 'D3.1';
    }
    if (d === 'D4') {
      if (!sub) sub = 'D4.2';
      if (u(/\b(planejou|planejava|traçou um plano|calculou|primeiro .{2,40} depois)\b/i).test(f.texto)) sub = 'D4.10';
      else if (u(/\b(pretendia|tinha a intenção|tencionava|estava decidid[oa] a|ia +\p{L}+r)\b/i).test(f.texto) && sub === 'D4.7') sub = 'D4.8';
      if (fn.focalizar?.ativo && fn.focalizar.subtipo === 'percepcao' && !fn.interiorizar?.subtipo) sub = 'D4.1';
    }
    if (d === 'D6' && !sub) sub = dominante === 'enunciar' ? 'D6.5' : 'D6.1';
    if (d === 'D2' && !sub) sub = 'D2.5';
    if (d === 'D7' && !sub) sub = 'D7.1';
    if (d === 'D8' && !sub) sub = 'D8.3';
  }
  if (!fala && f.tipo === 'narracao' && ANTES.test(f.texto) && /\b(fora|foram|tinha|tinham|havia|haviam|\p{L}+ara|\p{L}+era|\p{L}+ira)\b/u.test(f.texto) && !fn.interiorizar?.ativo) { d = 'D3'; sub = 'D3.2'; }
  if (f.tipo === 'quebra' || f.tipo === 'titulo') { d = 'D8'; sub = 'D8.3'; }
  out.d = d;
  out.sub = sub;
  out.nome = DISCURSO[d].nome;
  out.subNome = sub ? DISCURSO[d.replace(/\..*/, '')]?.subs[sub] || DISCURSO[sub.slice(0, 2)]?.subs[sub] : null;
  // controladores
  const foc = fn.focalizar || {};
  out.foco = { quem: foc.quem || null, grau: contexto.grau };
  const est = fn.estruturar || {};
  out.tempo = {
    ordem: sits.some((s) => s.ordem === 'antes') || est.subtipo === 'analepse' ? 'analepse' : sits.some((s) => s.ordem === 'depois') || est.subtipo === 'prolepse' ? 'prolepse' : 'cronológica',
    ritmo: est.ativo && est.subtipo === 'elipse' ? 'elipse'
      : rep.subtipo === 'habito' || sits.some((s) => s.habitual) ? 'iterativo'
      : rep.subtipo === 'sumario' || u(/\b(durante (anos|meses|semanas|dias)|anos se passaram|meses depois|com o passar)\b/i).test(f.texto) ? 'sumário'
      : ['D2', 'D3', 'D6'].includes(d) && !sits.some((s) => s.tipo === 'ACA' || s.tipo === 'EVE') ? 'pausa' : 'cena',
  };
  out.distancia = f.tipo === 'dialogo' ? 'mimese (mínima)' : fn.interiorizar?.ativo && fn.interiorizar.modo === 2 ? 'indireto livre (média)' : out.modo === 'indireto' || out.modo === 'narrativizado' || out.tempo.ritmo === 'sumário' ? 'diegese (máxima)' : 'narração (média-alta)';
  if (est.ativo && ['quebra', 'titulo', 'transicao_espaco', 'paralela', 'moldura', 'gancho'].includes(est.subtipo)) out.discursiva = est.subtipo;
  return out;
}

// ───────────────────────── montagem ─────────────────────────

/**
 * Calcula as 5 camadas a partir do resultado de analisar().
 * @returns {{porFrase:Object[], c1:Object, c2:Object, c3:Object, c4:Object, c5:Object, grafo:Object, coerencia:Object[], paragrafos:Object[], resumo:Object}}
 */
export function calcularCamadas(resultado) {
  const frases = resultado.frases || [];
  const evs = resultado.eventos ? resultado.eventos.eventos : [];
  const entidades = resultado.mundo ? resultado.mundo.entidades : [];
  const nomesSeres = new Set([
    ...(resultado.elenco || []).map((p) => p.nome),
    ...entidades.filter((e) => e.categoria === 'personagem' || e.categoria === 'criatura').map((e) => e.nome),
  ]);
  const idPorNome = new Map(entidades.map((e) => [e.nome, e.id]));
  NOMES_NO_MEIO = new Set();
  for (const f of frases) for (const tk of tokens(f.texto).slice(1)) if (/^[\p{Lu}]/u.test(tk.t) && !/[.!?…—:]\s*$/.test(f.texto.slice(0, tk.ini))) NOMES_NO_MEIO.add(tk.t);
  for (const e of entidades) NOMES_NO_MEIO.add(e.nome.split(' ')[0]);

  // ── C3 · elementos
  const elementos = [];
  const vetados = [];
  const elPorId = new Map();
  for (const e of entidades) {
    if (e.categoria === 'evento') { vetados.push({ nome: e.nome, motivo: 'acontecimento nomeado é Situação (C4), não Elemento' }); continue; }
    if (e.categoria === 'tempo') { vetados.push({ nome: e.nome, motivo: 'marca de tempo é âncora da Situação (C4)' }); continue; }
    const [o, familia] = CATEGORIA_PARA_O[`${e.categoria}.${e.subtipo}`] || CATEGORIA_PARA_O[e.categoria] || ['O.E2', 'Objetos e tecnologia'];
    const el = { id: e.id, nome: e.nome, o, oNome: ONTOLOGIA[o].nome, grupo: ONTOLOGIA[o].grupo, familia, categoria: e.categoria, subtipo: e.subtipo, mencoes: e.mencoes, frases: e.frases || [], estados: [], papeis: [], relacoes: [] };
    elementos.push(el);
    elPorId.set(e.id, el);
  }
  const relacoes = [];
  const MAPA_REL = { possui: 'O.R4', 'está em': 'O.R8', conversam: 'O.R9' };
  for (const r of resultado.mundo ? resultado.mundo.relacoes : []) {
    const cod = MAPA_REL[r.tipo];
    if (!cod) continue;
    relacoes.push({ codigo: cod, nome: ONTOLOGIA[cod].nome, a: r.a, b: r.b, frase: null, marca: r.tipo, vezes: r.vezes });
  }
  const regras = [];

  // ── por frase: menções, estados, relações, regras, eventos
  let ultimoAgente = null;
  let falanteAnterior = null;
  const infos = frases.map((f, i) => {
    const menc0 = (f.entidades || []).map((m) => ({ ...m, id: idPorNome.get(m.nome) || m.nome })).filter((m) => m.categoria !== 'tempo' && m.categoria !== 'evento');
    const lexs = mencoesLexicais(f, (f.entidades || []));
    for (const m of lexs) {
      let el = elPorId.get(m.id) || elementos.find((e) => e.nome.toLowerCase() === m.nome.toLowerCase());
      if (!el) {
        el = { id: m.id, nome: m.nome, o: m.o, oNome: ONTOLOGIA[m.o].nome, grupo: ONTOLOGIA[m.o].grupo, familia: FAMILIA_DO_O[m.o], categoria: m.categoria, subtipo: m.subtipo, mencoes: 0, frases: [], estados: [], papeis: [], relacoes: [], novo: true };
        elementos.push(el); elPorId.set(el.id, el); idPorNome.set(el.nome, el.id);
      }
      m.id = el.id;
      if (el.novo) { el.mencoes++; if (!el.frases.includes(i)) el.frases.push(i); }
      if (el.o === 'O.E1') nomesSeres.add(el.nome);
    }
    const menc = [...menc0, ...lexs].sort((a, b) => a.ini - b.ini);
    const eventos = evs.filter((e) => e.frase === i);
    const estados = f.tipo === 'narracao' ? estadosDa(f, menc) : [];
    const rels = f.tipo !== 'quebra' ? relacoesDa(f, menc) : [];
    const rgs = regrasDa(f);
    let falante = null;
    if (f.tipo === 'dialogo') {
      falante = falanteDe(f);
      if (falante === 'ele' || falante === 'ela') falante = ultimoAgente;
      if (!falante) falante = falanteAnterior && frases[i - 2]?.tipo === 'dialogo' ? null : null;
      if (falante) falanteAnterior = falante;
    }
    const sujeito = menc.find((m) => m.categoria === 'personagem' || m.categoria === 'criatura');
    if (sujeito) ultimoAgente = sujeito.nome;
    return { menc, eventos, estados, relacoes: rels, regras: rgs, falante };
  });

  // ── C4 · situações
  const situacoes = [];
  const sitPorFrase = frases.map(() => []);
  const ultimoEstado = new Map(); // portador → valor
  frases.forEach((f, i) => {
    const info = infos[i];
    const dur = RX_DUR.test(f.texto);
    for (let e of info.eventos) {
      if (['encontrar', 'achar'].includes(e.lema) && /-se$/.test(e.verbo)) continue; // "encontram-se separados" = estar
      const tempo = tempoDe(e.verbo);
      {
        const pv = f.inicio + Math.max(0, f.texto.indexOf(e.verbo));
        const antesV = info.menc.filter((m) => m.fim <= pv).slice(-1)[0];
        if (antesV && !nomesSeres.has(antesV.nome) && pv - antesV.fim <= 25 && e.agente && !f.texto.slice(antesV.fim - f.inicio, pv - f.inicio).includes(e.agente)) e = { ...e, agente: null };
      }
      if (!e.agente) {
        const pos = f.texto.indexOf(e.verbo);
        const suj = info.menc.filter((m) => m.ini - f.inicio < pos && nomesSeres.has(m.nome)).slice(-1)[0];
        const sujT = !suj && pos > 0 ? sujeitoTexto(f.texto.slice(0, pos)) : null;
        if (suj) e.agente = suj.nome;
        else if (sujT && (SER_COMUM.test(sujT) || /^[\p{Lu}][\p{Ll}'-]+$/u.test(sujT) && !/^\s*(O|A|Os|As)\s/.test(f.texto))) e.agente = sujT;
      }
      const agenteSer = e.agente && (nomesSeres.has(e.agente) || SER_COMUM.test(e.agente) || /^[\p{Lu}]/u.test(e.agente));
      let tipo = e.frequencia === 'habitual' || ESTATIVOS.has(e.lema) ? 'EST'
        : dur || (tempo === 'imperfeito' && ['mundo', 'vida'].includes(e.tipo)) ? 'PRO'
        : agenteSer && !INVOLUNTARIO.has(e.lema) ? 'ACA' : 'EVE';
      const muda = ['mundo', 'vida', 'poder'].includes(e.tipo) || ['perda', 'ganho', 'troca', 'criacao', 'manipulacao', 'ruptura', 'aproximacao'].includes(e.subtipo);
      const posV = f.inicio + Math.max(0, f.texto.indexOf(e.verbo));
      const quem = e.alvo || info.menc.find((m) => m.ini > posV && !nomesSeres.has(m.nome))?.nome || e.agente || info.menc[0]?.nome || null;
      const sit = {
        id: situacoes.length, frase: i, tipo, tipoNome: TIPOS_SITUACAO[tipo].nome, subtipo: `${e.tipo}.${e.subtipo}`, lema: e.lema, verbo: e.verbo,
        agente: e.agente, alvo: e.alvo, lugar: e.lugar && f.texto.includes(e.lugar) ? e.lugar : null, lugarDaCena: e.lugar, quando: e.quando, ordem: e.ordem, modo: e.modo, relatado: e.relatado,
        habitual: e.frequencia === 'habitual', virtual: e.modo !== 'aconteceu', evento: e.id,
        participantes: [...new Set([e.agente, e.alvo, e.instrumento, e.lugar].filter(Boolean))],
        descricao: `${e.agente || cap(quem || '—')} · ${e.lema}${e.alvo ? ' → ' + e.alvo : ''}${e.lugar ? ' @ ' + e.lugar : ''}`,
      };
      if (muda && quem && !sit.virtual) {
        const dep = concordar(participio(e.lema), quem);
        sit.muda = { portador: quem, antes: ultimoEstado.get(quem) || (estadoAntes(participio(e.lema)) ? concordar(estadoAntes(participio(e.lema)), quem) : null), depois: dep };
        ultimoEstado.set(quem, sit.muda.depois);
      }
      sit.validacao = { realidade: !sit.virtual && !sit.relatado, tempo: true, independencia: true, cenico: sit.participantes.length > 0 };
      situacoes.push(sit); sitPorFrase[i].push(sit.id);
    }
    // estado posto por verbo estativo ("repousava sobre", "vigora no templo", "jaz")
    if (f.tipo === 'narracao' && !info.eventos.length) {
      const m = f.texto.match(u(/\b(repousava|repousavam|repousa|repousam|jazia|jaziam|jaz|permanecia|permaneciam|permanece|vigora|vigorava|vigoram|existia|existiam|existe|habitava|habitavam|habita|morava|moravam|mora|vivia|viviam|vive|mantinha-se|mantinham-se|mantém-se|ficava|ficavam)\b/i));
      if (m) {
        const quem = sujeitoTexto(f.texto) || info.menc[0]?.nome || null;
        const sit = { id: situacoes.length, frase: i, tipo: 'EST', tipoNome: 'Estado', subtipo: /vigor/i.test(m[0]) ? 'O.G3' : 'O.S1', valor: m[0], participantes: quem ? [quem] : [], descricao: `${quem || '—'} · ${m[0]}`, ordem: 'agora', virtual: false, relatado: false };
        sit.subtipoNome = ONTOLOGIA[sit.subtipo].nome;
        sit.validacao = { realidade: true, tempo: true, independencia: true, cenico: sit.participantes.length > 0 };
        situacoes.push(sit); sitPorFrase[i].push(sit.id);
      }
    }
    // verbo de ação ou processo que o catálogo de acontecimentos não traz
    if (f.tipo === 'narracao') {
      let feitos = 0;
      const jaVerbos = new Set(info.eventos.map((e) => e.verbo.toLowerCase()));
      for (const tk of tokens(f.texto)) {
        if (feitos >= 3 || jaVerbos.has(tk.t.toLowerCase())) continue;
        if (sitPorFrase[i].length && !/^(e|mas|depois|então)$/i.test(tokens(f.texto.slice(0, tk.ini)).slice(-1)[0]?.t || '') && !/,\s*$/.test(f.texto.slice(0, tk.ini))) continue;
        const tm = tempoDe(tk.t) || (/(ía|íam)$/.test(tk.t) ? 'imperfeito' : null);
        if (!tm || !['perfeito', 'imperfeito'].includes(tm) || /^(era|eram|estava|estavam|tinha|tinham|havia|ia|iam|foi|foram)$/i.test(tk.t)) continue;
        if (tm === 'imperfeito' && !RX_DUR.test(f.texto)) continue;
        const an = lexicoCarregado() ? analisarPalavra(tk.t) : null;
        const lema = an?.lema || tk.t.toLowerCase().replace(/(ou|ava|avam|aram)$/, 'ar').replace(/(eu|eram)$/, 'er').replace(/(iu|iram)$/, 'ir').replace(/ia(m)?$/, 'er');
        const suj = info.menc.filter((m) => m.ini - f.inicio < tk.ini && nomesSeres.has(m.nome)).slice(-1)[0]?.nome || sujeitoTexto(f.texto.slice(0, tk.ini));
        const ser = suj && (nomesSeres.has(suj) || SER_COMUM.test(suj) || /^[\p{Lu}][\p{Ll}'-]+$/u.test(suj) && !/^\s*(O|A|Os|As)\s/.test(f.texto));
        const tipo = tm === 'imperfeito' ? 'PRO' : ser && !INVOLUNTARIO.has(lema) ? 'ACA' : 'EVE';
        const sit = { id: situacoes.length, frase: i, tipo, tipoNome: TIPOS_SITUACAO[tipo].nome, subtipo: 'verbo', lema, verbo: tk.t, agente: ser ? suj : null, alvo: null, participantes: suj ? [suj] : [], descricao: `${suj || '—'} · ${lema}`, ordem: 'agora', modo: 'aconteceu', virtual: false, relatado: false };
        sit.validacao = { realidade: true, tempo: true, independencia: true, cenico: sit.participantes.length > 0 };
        situacoes.push(sit); sitPorFrase[i].push(sit.id);
        feitos++;
      }
    }
    // voz passiva sem acontecimento reconhecido: "a basílica foi fechada"
    if (f.tipo === 'narracao') {
      const pm = f.texto.match(/\b(foi|foram)\s+(\p{L}+?)(ad[oa]s?|id[oa]s?)\b/u);
      if (pm && !info.eventos.some((e) => f.texto.indexOf(e.verbo) >= pm.index)) {
        const raiz = pm[2];
        const lema = pm[3].startsWith('a') ? raiz + 'ar' : (LEMAS.has(raiz + 'ir') || /(ir|uir)$/.test(raiz + 'ir') && !LEMAS.has(raiz + 'er') ? raiz + 'ir' : raiz + 'er');
        const quem = sujeitoTexto(f.texto) || info.menc[0]?.nome || null;
        const por = f.texto.slice(pm.index).match(/\bpel[oa]s?\s+([\p{L}'-]+)/u);
        const sit = {
          id: situacoes.length, frase: i, tipo: por && nomesSeres.has(por[1]) ? 'ACA' : 'EVE', subtipo: 'passiva', lema, verbo: pm[0],
          agente: por ? por[1] : null, alvo: quem, participantes: [quem, por?.[1]].filter(Boolean), ordem: 'agora', modo: 'aconteceu', virtual: false, relatado: false,
          descricao: `${quem || '—'} · ${pm[2]}${pm[3]}`, muda: quem ? { portador: quem, antes: ultimoEstado.get(quem) || null, depois: pm[2] + pm[3] } : undefined,
        };
        sit.tipoNome = TIPOS_SITUACAO[sit.tipo].nome;
        sit.validacao = { realidade: true, tempo: true, independencia: true, cenico: sit.participantes.length > 0 };
        if (quem) ultimoEstado.set(quem, pm[2] + pm[3]);
        situacoes.push(sit); sitPorFrase[i].push(sit.id);
      }
    }
    for (const st of info.estados) {
      const sit = {
        id: situacoes.length, frase: i, tipo: 'EST', tipoNome: 'Estado', subtipo: st.codigo, subtipoNome: ONTOLOGIA[st.codigo].nome, valor: st.valor,
        participantes: st.portador ? [st.portador] : [], descricao: `${st.portador || '—'} · ${st.valor} (${ONTOLOGIA[st.codigo].nome.toLowerCase()})`,
        ordem: 'agora', virtual: false, relatado: false,
      };
      sit.validacao = { realidade: true, tempo: true, independencia: true, cenico: sit.participantes.length > 0 };
      if (st.portador) ultimoEstado.set(st.portador, st.valor);
      situacoes.push(sit); sitPorFrase[i].push(sit.id);
      const el = elPorId.get(st.portadorId);
      if (el) el.estados.push({ frase: i, codigo: st.codigo, valor: st.valor });
    }
    for (const r of info.relacoes) {
      const sit = {
        id: situacoes.length, frase: i, tipo: 'REL', tipoNome: 'Relação concreta', subtipo: r.codigo, subtipoNome: ONTOLOGIA[r.codigo].nome,
        participantes: [r.a, r.b].filter(Boolean), descricao: `${r.a || '—'} ${r.marca} ${r.b || ''}`.trim(), ordem: 'agora', virtual: false, relatado: f.tipo === 'dialogo',
      };
      sit.validacao = { realidade: true, tempo: true, independencia: true, cenico: sit.participantes.length > 0 };
      situacoes.push(sit); sitPorFrase[i].push(sit.id);
      relacoes.push({ codigo: r.codigo, nome: ONTOLOGIA[r.codigo].nome, a: r.a, b: r.b, frase: i, marca: r.marca });
      for (const id of [r.aId, r.bId]) { const el = elPorId.get(id); if (el) el.relacoes.push({ frase: i, codigo: r.codigo, com: id === r.aId ? r.b : r.a }); }
    }
    for (const g of info.regras) {
      regras.push({ codigo: g.codigo, nome: ONTOLOGIA[g.codigo].nome, frase: i, marca: g.marca, texto: f.texto, elementos: info.menc.map((m) => m.nome) });
    }
  });

  // ── C1 · operações (candidatos + Viterbi)
  const listas = frases.map((f, i) => candidatos(f, infos[i]));
  const quebras = frases.map((f) => f.tipo === 'quebra' || f.tipo === 'titulo');
  const trilha = viterbi(listas, quebras);
  const operacoes = [];
  const opPorFrase = frases.map(() => ({ principal: null, secundarias: [] }));
  const papelDoPortador = (op, i) => {
    const info = infos[i];
    const ev = info.eventos.find((e) => e.lema === op.lema) || null;
    const absIni = op.ini != null ? frases[i].inicio + op.ini : null;
    const antes = absIni != null ? info.menc.filter((m) => m.ini < absIni) : [];
    const depois = absIni != null ? info.menc.filter((m) => m.ini > absIni) : info.menc;
    const sujeito = antes.slice(-1)[0] || null;
    const objeto = depois[0] || null;
    const antesTxt = op.ini != null ? frases[i].texto.slice(0, op.ini) : '';
    const nomeColado = (antesTxt.match(/(?:^|[\s,;])([\p{Lu}][\p{L}'-]+)\s+$/u) || [])[1];
    const colado = absIni != null && sujeito && absIni - sujeito.fim <= 3 && (nomesSeres.has(sujeito.nome) || /^[\p{Lu}]/u.test(sujeito.nome));
    const sujeitoCoisa = sujeito && !nomesSeres.has(sujeito.nome) && absIni != null && absIni - sujeito.fim <= 25 && !/^\s*(ele|ela)\b/i.test(frases[i].texto);
    const pron = /^\s*(ele|ela|eles|elas)\b/i.test(frases[i].texto);
    const dono = pron ? (() => { for (let k = i - 1; k >= 0 && k >= i - 8; k--) { const o = opPorFrase[k].principal; if (o && o.n === 'N3' && o.agente) return o.agente; } return null; })() : null;
    const primeiroTok = tokens(frases[i].texto)[0];
    const pt = primeiroTok ? primeiroTok.t.toLowerCase() : '';
    const oculto = !sujeito && f2Narr(i) && primeiroTok && (op.ini === primeiroTok.ini || (op.ini == null && (tempoDe(pt) || lemasDe(pt).length || /^(precisava|tinha|queria|devia|podia|sabia|pensava)$/.test(pt)))) ? ultimoAgenteAte(i) : null; // sujeito oculto: "Precisava encontrar o pai."
    const agente = oculto ? oculto : sujeitoCoisa ? null : (colado ? sujeito.nome : null) || dono || (nomeColado && !/^(O|A|Os|As|Um|Uma|Ele|Ela|Mas|E|Então|Depois|Ninguém)$/.test(nomeColado) ? nomeColado : null) || ev?.agente || (sujeito && nomesSeres.has(sujeito.nome) ? sujeito.nome : null) || (/^\s*(ele|ela)\b/i.test(frases[i].texto) ? ultimoAgenteAte(i) : null) || infos[i].falante;
    const alvo = ev?.alvo || objeto?.nome || null;
    let portador = null;
    if (op.n === 'N4') portador = sujeito && !nomesSeres.has(sujeito.nome) ? sujeito.nome : (objeto?.nome || agente);
    else if (op.n === 'N5') portador = objeto?.nome || alvo;
    else if (op.n === 'N2') portador = sujeito?.nome || alvo || agente;
    else if (op.n === 'N3' || op.n === 'N6') portador = alvo;
    else portador = agente || sujeito?.nome || null;
    return { agente, alvo, portador };
  };
  function f2Narr(i) { return frases[i].tipo === 'narracao'; }
  function ultimoAgenteAte(i) {
    for (let k = i - 1; k >= 0 && k >= i - 6; k--) {
      const s = infos[k].menc.find((m) => nomesSeres.has(m.nome));
      if (s) return s.nome;
    }
    return null;
  }

  frases.forEach((f, i) => {
    const c = listas[i];
    const esc = trilha[i];
    const mk = (x, principal) => {
      const quem = papelDoPortador(x, i);
      const op = {
        id: operacoes.length, frase: i, n: x.n, sigla: PRIMITIVAS[x.n].sigla, nome: PRIMITIVAS[x.n].nome, papel: x.papel, papelNome: nomePapel(x.n, x.papel),
        score: Math.round(x.score * 100) / 100, principal, verbo: x.verbo || null, lema: x.lema || null, pistas: x.pistas, meta: x.meta || null, ...quem,
      };
      operacoes.push(op);
      return op;
    };
    if (esc !== '∅' && c.has(esc)) opPorFrase[i].principal = mk(c.get(esc), true);
    for (const x of [...c.values()].sort((a, b) => b.score - a.score)) {
      if (x.n === esc || x.score < 0.5 || opPorFrase[i].secundarias.length >= 2) continue;
      opPorFrase[i].secundarias.push(mk(x, false));
    }
  });

  // ── C4 ← C1: a situação usa o mesmo agente que a operação (uma só leitura de quem faz)
  frases.forEach((f, i) => {
    for (const op of [opPorFrase[i].principal, ...opPorFrase[i].secundarias].filter(Boolean)) {
      if (!op.lema || !op.agente) continue;
      const st = sitPorFrase[i].map((id) => situacoes[id]).find((x) => x.lema === op.lema);
      if (!st || st.agente === op.agente) continue;
      st.agente = op.agente;
      if (st.tipo === 'EVE' && (nomesSeres.has(op.agente) || /^[\p{Lu}]/u.test(op.agente)) && !INVOLUNTARIO.has(st.lema)) { st.tipo = 'ACA'; st.tipoNome = TIPOS_SITUACAO.ACA.nome; }
      st.participantes = [...new Set([op.agente, ...st.participantes])];
      st.descricao = `${op.agente} · ${st.lema}${st.alvo ? ' → ' + st.alvo : ''}${st.lugar ? ' @ ' + st.lugar : ''}`;
    }
  });

  // ── C2 · papel pelo contexto (gatilho, escalação, barramento…)
  let perNaCena = 0;
  let resDesde = true;
  frases.forEach((f, i) => {
    if (quebras[i]) { perNaCena = 0; resDesde = true; }
    for (const op of [opPorFrase[i].principal, ...opPorFrase[i].secundarias].filter(Boolean)) {
      if (op.n === 'N2') {
        const cx = listas[i].get('N2');
        if (cx && cx.multi && ['perda', 'gatilho'].includes(op.papel)) { op.detalhe = op.papelNome; op.papel = 'crise'; }
        if (perNaCena === 0 && op.principal) op.gatilho = true;
        else if (perNaCena > 0 && !resDesde && ['perda', 'gatilho'].includes(op.papel) && op.principal) { op.detalhe = op.papelNome; op.papel = 'escalacao'; }
        perNaCena++; resDesde = false;
      }
      if (op.n === 'N4' && ['obstaculo', 'bloqueio'].includes(op.papel) && op.portador && RX.barreira.test(op.portador)) { op.detalhe = op.papelNome; op.papel = 'barramento'; }
      if (op.n === 'N5' && op.papel === 'descoberta' && RX.pista.test(frases[i].texto)) { op.detalhe = op.papelNome; op.papel = 'pista'; }
      if (op.n === 'N7') resDesde = true;
      op.papelNome = nomePapel(op.n, op.papel);
    }
  });

  // ── Q (questões), T (trajetórias), K (conhecimento), tensão
  const questoes = [];
  const trajetorias = [];
  const conhecimento = {};
  const tensao = [];
  let t = 0;
  const abertas = () => questoes.filter((q) => !q.desfecho);
  const ligacoes = [];
  frases.forEach((f, i) => {
    const ops = [opPorFrase[i].principal, ...opPorFrase[i].secundarias].filter(Boolean);
    for (const op of ops) {
      const quem = op.agente || op.portador || 'alguém';
      if (op.n === 'N2' || op.n === 'N9' || op.n === 'N10') {
        const pergunta = op.n === 'N2' ? (op.papel === 'ameaca' ? `A ameaça contra ${op.alvo || quem} vai se cumprir?` : `O que vai acontecer depois de "${op.verbo || op.papelNome.toLowerCase()}"${op.portador ? ` (${op.portador})` : ''}?`)
          : op.n === 'N9' ? `A verdade sobre ${op.portador || 'o que foi encoberto'} vai vir à tona?` : `Que caminho será tomado?`;
        questoes.push({ id: questoes.length, abre: i, op: op.id, tipo: op.n === 'N9' ? 'epistêmica' : op.n === 'N10' ? 'escolha' : 'mundo', pergunta, participantes: [op.agente, op.alvo, op.portador].filter(Boolean), desfecho: null, fecha: null, custos: [] });
        op.abre = questoes.length - 1;
      }
      const comMeta = op.meta || ['busca', 'fuga', 'perseguicao', 'plano', 'objetivo', 'intencao'].includes(op.papel) || RX.rumo.test(f.texto);
      if (op.n === 'N3' && op.principal && f.tipo === 'narracao' && comMeta) {
        const meta = op.meta ? op.meta.replace(/^(para|a fim de|de modo a)\s+/i, '') : op.alvo ? `${op.lema || 'chegar a'} ${op.alvo}` : op.papelNome.toLowerCase();
        trajetorias.push({ id: trajetorias.length, agente: op.agente, meta, inicio: i, op: op.id, papel: op.papel, oposicoes: [], desfecho: null, fim: null });
        const motivo = [...abertas()].reverse().find((x) => x.tipo === 'mundo' && x.resposta == null);
        if (motivo) { motivo.resposta = trajetorias.length - 1; ligacoes.push({ de: i, para: motivo.abre, tipo: 'responde à perturbação' }); }
        questoes.push({ id: questoes.length, abre: i, op: op.id, tipo: 'trajetória', pergunta: `${op.agente || 'A personagem'} vai conseguir ${meta}?`, participantes: [op.agente, op.alvo].filter(Boolean), desfecho: null, fecha: null, custos: [], trajetoria: trajetorias.length - 1 });
        op.abre = questoes.length - 1;
      }
      if (op.n === 'N4') {
        const tr = [...trajetorias].reverse().find((x) => !x.desfecho && (!op.agente || !x.agente || x.agente === op.agente || x.agente === op.alvo)) || [...trajetorias].reverse().find((x) => !x.desfecho);
        if (tr) { tr.oposicoes.push(i); ligacoes.push({ de: i, para: tr.inicio, tipo: 'opõe-se à trajetória' }); op.trajetoria = tr.id; }
        const q = abertas().slice(-1)[0];
        if (q) q.custos.push(i);
      }
      if (op.n === 'N6') {
        const q = [...abertas()].reverse().find((x) => x.tipo === 'escolha');
        if (q) { q.desfecho = 'escolhido'; q.fecha = i; op.fecha = q.id; ligacoes.push({ de: i, para: q.abre, tipo: 'escolhe entre os caminhos' }); }
      }
      if (op.n === 'N5') {
        const q = [...abertas()].reverse().find((x) => x.tipo === 'epistêmica');
        if (q) { q.desfecho = 'revelado'; q.fecha = i; op.fecha = q.id; ligacoes.push({ de: i, para: q.abre, tipo: 'revela o encoberto' }); }
        const k = op.agente || 'leitor';
        const m = f.texto.match(/\bque\s+(.{3,80}?)[.!?…]?$/i);
        (conhecimento[k] ||= []).push({ frase: i, info: m ? m[1] : (op.alvo || op.verbo || ''), via: 'REV', papel: op.papel, corrige: op.papel === 'desmistificacao' });
      }
      if (op.n === 'N9') {
        const k = op.agente || op.alvo || 'leitor';
        (conhecimento[k] ||= []).push({ frase: i, info: op.alvo || op.verbo || '', via: 'OFU', papel: op.papel });
      }
      if ((op.n === 'N7' || op.n === 'N11') && op.principal) {
        const tr = [...trajetorias].reverse().find((x) => !x.desfecho && (!op.agente || !x.agente || x.agente === op.agente)) || null;
        let q = tr ? questoes.find((x) => x.trajetoria === tr.id && !x.desfecho) : null;
        if (!q) q = [...abertas()].reverse().find((x) => !op.agente || x.participantes.includes(op.agente) || x.participantes.includes(op.alvo)) || (op.agente ? null : abertas().slice(-1)[0]);
        const desf = op.n === 'N11' ? 'dissolvida' : op.papel === 'fracasso' ? 'fracasso' : op.papel === 'abandono' ? 'abandono' : op.papel === 'impasse' ? 'impasse' : op.papel === 'acordo' ? 'acordo' : 'sucesso';
        if (tr) { tr.desfecho = desf === 'sucesso' ? 'alcançada' : desf === 'fracasso' ? 'frustrada' : desf; tr.fim = i; }
        if (q && desf !== 'impasse') { q.desfecho = desf; q.fecha = i; op.fecha = q.id; ligacoes.push({ de: i, para: q.abre, tipo: `resolve (${desf})` }); }
        if (tr) for (const m of questoes.filter((x) => x.resposta === tr.id && !x.desfecho)) { m.desfecho = desf === 'sucesso' ? 'contida' : desf; m.fecha = i; ligacoes.push({ de: i, para: m.abre, tipo: 'encerra a perturbação' }); }
        else if (!q) op.semQuestao = true;
      }
      if (op.n === 'N8') {
        let alvo = null;
        for (let k = i - 1; k >= 0 && k >= i - 8; k--) {
          const o = opPorFrase[k].principal;
          if (o && ['N7', 'N2', 'N4', 'N6'].includes(o.n)) { alvo = k; break; }
        }
        if (alvo != null) { op.decorreDe = alvo; ligacoes.push({ de: i, para: alvo, tipo: 'decorre de' }); }
        else op.semCausa = true;
      }
      if (op.portador) {
        const el = elementos.find((e) => e.nome === op.portador);
        if (el) el.papeis.push({ frase: i, n: op.n, papel: op.papel, nome: op.papelNome });
      }
    }
    const pr = opPorFrase[i].principal;
    const delta = pr ? PRIMITIVAS[pr.n].tensao * (0.6 + 0.4 * pr.score) : 0;
    const sec = opPorFrase[i].secundarias.reduce((s, o) => s + PRIMITIVAS[o.n].tensao * 0.3, 0);
    t = Math.max(0, Math.min(1, t * (quebras[i] ? 0.7 : 0.94) + delta + sec));
    tensao.push(Math.round(t * 1000) / 1000);
  });

  // pistas e pagamentos (C2 · F5 e D8.2): uma pista é paga por uma revelação ou resolução posterior que partilha elemento
  const pagamentos = [];
  for (const op of operacoes) {
    if (!((op.n === 'N5' && op.papel === 'pista') || (op.n === 'N2' && op.papel === 'ameaca'))) continue;
    const els = new Set([op.portador, op.alvo, op.agente].filter(Boolean));
    const paga = operacoes.find((o) => o.frase > op.frase && (o.n === 'N5' || o.n === 'N7') && o.papel !== 'pista' && [o.portador, o.alvo, o.agente].some((x) => x && els.has(x)));
    pagamentos.push({ semente: op.frase, papel: op.papelNome, pagamento: paga ? paga.frase : null });
    if (paga) ligacoes.push({ de: paga.frase, para: op.frase, tipo: 'paga a pista' });
  }
  // promessas (O.G6) esperam cumprimento
  for (const r of regras.filter((x) => x.codigo === 'O.G6')) {
    const els = new Set(r.elementos);
    const cumpre = operacoes.find((o) => o.frase > r.frase && ['N7', 'N8'].includes(o.n) && [o.agente, o.alvo, o.portador].some((x) => x && els.has(x)));
    pagamentos.push({ semente: r.frase, papel: 'Promessa vinculante', pagamento: cumpre ? cumpre.frase : null });
  }

  // ── v1.1 · C4: presença na cena, ordem da fábula e testes calculados
  {
    let presentes = new Set();
    let lugarCena = null;
    frases.forEach((f, i) => {
      if (quebras[i]) { presentes = new Set(); lugarCena = null; return; }
      for (const m of infos[i].menc) {
        if (nomesSeres.has(m.nome)) presentes.add(m.nome);
        if (m.categoria === 'lugar' || elPorId.get(m.id)?.o === 'O.E4') lugarCena = m.nome;
      }
      for (const id of sitPorFrase[i]) {
        const st = situacoes[id];
        st.presentes = [...presentes];
        st.lugarDaCena = st.lugarDaCena || lugarCena;
        st.validacao = {
          realidade: !st.virtual && !st.relatado,
          tempo: !!(st.quando || st.ordem),
          independencia: st.tipo !== 'EST' || st.subtipo !== 'O.S4' || !frases[i].funcoes?.avaliar?.ativo,
          cenico: (st.participantes.length > 0 || st.presentes.length > 0) && !!(st.lugar || st.lugarDaCena || st.tipo === 'REL' || st.tipo === 'EST'),
        };
        st.valida = Object.values(st.validacao).every(Boolean);
      }
    });
  }
  const RANK = { antes: 0, agora: 1, depois: 2 };
  const fabula = situacoes.filter((x) => !x.virtual && !x.relatado).map((x) => x.id).sort((a, b) => (RANK[situacoes[a].ordem] ?? 1) - (RANK[situacoes[b].ordem] ?? 1) || situacoes[a].frase - situacoes[b].frase);

  // ── v1.1 · C1: virada de cada cena (valor no início × no fim) e ritmo
  const carga = (o) => CARGA[`${o.n}.${o.papel}`] ?? CARGA[o.n] ?? 0;
  const sinal = (x) => (x > 0 ? '+' : x < 0 ? '−' : '=');
  const cenasC1 = [];
  {
    let ini = 0;
    const fechar = (a, b) => {
      const ops = [];
      for (let k = a; k <= b; k++) if (opPorFrase[k]?.principal) ops.push(opPorFrase[k].principal);
      if (!ops.length && b - a < 1) return;
      const cs = ops.map(carga).filter((x) => x !== 0);
      const inicio = cs.length ? cs[0] : 0;
      const fim = cs.length ? cs[cs.length - 1] : 0;
      cenasC1.push({ cena: cenasC1.length, frases: [a, b], operacoes: ops.map((o) => o.sigla), inicio: sinal(inicio), fim: sinal(fim), virada: cs.length >= 2 && inicio !== fim, tensaoMax: Math.max(0, ...tensao.slice(a, b + 1)) });
    };
    frases.forEach((f, i) => { if (quebras[i]) { if (i > ini) fechar(ini, i - 1); ini = i + 1; } });
    if (ini < frases.length) fechar(ini, frases.length - 1);
  }
  const ritmo = [];
  for (const c of cenasC1) if (c.frases[1] - c.frases[0] >= 5 && !c.virada) ritmo.push({ tipo: 'cena sem virada', frase: c.frases[0], gravidade: 'dica', mensagem: `A cena das frases ${c.frases[0] + 1}–${c.frases[1] + 1} termina com o mesmo valor com que começou (${c.inicio} → ${c.fim}). Uma cena costuma virar: algo melhora ou piora.` });
  for (const tr of trajetorias) if (tr.desfecho === 'alcançada' && !tr.oposicoes.length && tr.fim - tr.inicio <= 2) ritmo.push({ tipo: 'resolução fácil', frase: tr.fim, gravidade: 'dica', mensagem: `${tr.agente || 'A personagem'} conseguiu "${tr.meta}" sem nenhum obstáculo no caminho.` });
  const narrs = frases.filter((f) => f.tipo === 'narracao').length;
  const pp = operacoes.find((o) => o.n === 'N2' && o.principal);
  if (narrs >= 12 && pp && pp.frase / frases.length > 0.3) ritmo.push({ tipo: 'início lento', frase: 0, gravidade: 'dica', mensagem: `A primeira perturbação só aparece na frase ${pp.frase + 1} (${Math.round((pp.frase / frases.length) * 100)}% do texto).` });
  if (narrs >= 12 && !pp) ritmo.push({ tipo: 'sem perturbação', frase: 0, gravidade: 'dica', mensagem: 'Nada desestabiliza a situação inicial: falta um gatilho.' });

  // ── v1.1 · C2: actantes (Greimas)
  const cont = (arr) => { const m = new Map(); for (const x of arr.filter(Boolean)) m.set(x, (m.get(x) || 0) + 1); return [...m].sort((a, b) => b[1] - a[1]).map(([k]) => k); };
  const sujeito = cont(trajetorias.map((t) => t.agente))[0] || cont(operacoes.filter((o) => o.principal && nomesSeres.has(o.agente)).map((o) => o.agente))[0] || null;
  const actantes = { sujeito, objeto: null, oponentes: [], adjuvantes: [], destinador: null, destinatario: null };
  if (sujeito) {
    const minhas = trajetorias.filter((t) => t.agente === sujeito);
    actantes.objeto = cont(minhas.map((t) => operacoes[t.op]?.alvo || t.meta))[0] || null;
    actantes.oponentes = cont([
      ...operacoes.filter((o) => o.n === 'N4' && (o.trajetoria != null && trajetorias[o.trajetoria]?.agente === sujeito || o.alvo === sujeito)).map((o) => (o.agente && o.agente !== sujeito ? o.agente : o.portador)),
      ...operacoes.filter((o) => ['N2', 'N9'].includes(o.n) && o.alvo === sujeito && o.agente !== sujeito).map((o) => o.agente),
    ]).filter((x) => x && x !== sujeito).slice(0, 4);
    actantes.adjuvantes = cont([
      ...operacoes.filter((o) => o.n === 'N7' && o.papel === 'resgate' && o.alvo === sujeito).map((o) => o.agente),
      ...evs.filter((e) => e.alvo === sujeito && e.agente && e.agente !== sujeito && ['aproximacao', 'cura', 'troca'].includes(e.subtipo)).map((e) => e.agente),
    ]).filter((x) => x && x !== sujeito && !actantes.oponentes.includes(x)).slice(0, 4);
    actantes.destinador = cont(evs.filter((e) => e.alvo === sujeito && e.subtipo === 'pedido' && e.agente !== sujeito).map((e) => e.agente))[0] || null;
    actantes.destinatario = cont(operacoes.filter((o) => o.agente === sujeito && ['N7', 'N8'].includes(o.n) && o.alvo && nomesSeres.has(o.alvo)).map((o) => o.alvo))[0] || null;
  }

  // ── v1.1 · C2: elementos de Tchekhov (apresentados com peso e nunca usados)
  const usados = new Set([...operacoes.flatMap((o) => [o.portador, o.alvo, o.agente]), ...situacoes.filter((x) => x.tipo === 'ACA' || x.tipo === 'EVE').flatMap((x) => x.participantes)].filter(Boolean));
  const tchekhov = elementos.filter((e) => ['O.E2', 'O.E7'].includes(e.o) && e.frases.length && e.frases[0] < frases.length / 2 && frases.length >= 8 && !usados.has(e.nome) && frases[e.frases[0]].funcoes?.descrever?.ativo && e.subtipo !== 'mobilia').slice(0, 6).map((e) => ({ elemento: e.nome, frase: e.frases[0] }));
  for (const t of tchekhov) ritmo.push({ tipo: 'Tchekhov', frase: t.frase, gravidade: 'dica', mensagem: `${t.elemento} é apresentado com destaque e não volta a ter papel na história.` });

  // ── C5 · foco (grau e estabilidade)
  const cenaDe = [];
  let cena = 0;
  frases.forEach((f, i) => { if (quebras[i] && i > 0) cena++; cenaDe.push(cena); });
  const mentesPorCena = new Map();
  frases.forEach((f, i) => {
    const q = f.funcoes?.interiorizar?.ativo ? f.funcoes.interiorizar.quem : null;
    if (q && q !== 'narrador') { if (!mentesPorCena.has(cenaDe[i])) mentesPorCena.set(cenaDe[i], new Set()); mentesPorCena.get(cenaDe[i]).add(q); }
  });
  const focosPorCena = new Map();
  const porFrase = frases.map((f, i) => {
    const foc = f.funcoes?.focalizar || {};
    const mentes = mentesPorCena.get(cenaDe[i]) || new Set();
    const grau = (resultado.narrador?.pessoa === 1) ? 'interna' : mentes.size >= 2 ? 'zero' : foc.quem && foc.quem !== 'narrador' ? 'interna' : 'externa';
    if (foc.quem) { if (!focosPorCena.has(cenaDe[i])) focosPorCena.set(cenaDe[i], new Set()); focosPorCena.get(cenaDe[i]).add(foc.quem); }
    const sits = sitPorFrase[i].map((id) => situacoes[id]);
    const c5 = discursoDa(f, sits, { grau, falante: infos[i].falante });
    const ops = opPorFrase[i];
    return {
      indice: i,
      c5,
      c4: sitPorFrase[i],
      c3: [...new Set(infos[i].menc.map((m) => m.id))].filter((id) => elPorId.has(id)),
      c2: [ops.principal, ...ops.secundarias].filter(Boolean).map((o) => ({ n: o.n, papel: o.papel, nome: o.papelNome, portador: o.portador })),
      c1: { principal: ops.principal ? ops.principal.id : null, secundarias: ops.secundarias.map((o) => o.id) },
      tensao: tensao[i],
      cena: cenaDe[i],
    };
  });
  const todosFocos = new Set([...focosPorCena.values()].flatMap((s) => [...s]));
  const estabilidade = [...focosPorCena.values()].some((s) => s.size > 1) ? 'múltipla' : todosFocos.size > 1 ? 'variável' : 'fixa';
  for (const p of pagamentos) {
    porFrase[p.semente].c5.informacional = 'semeadura';
    if (p.pagamento != null) porFrase[p.pagamento].c5.informacional = 'pagamento';
  }

  // ── ligações entre frases por participante comum (correlação local)
  for (let i = 1; i < frases.length; i++) {
    const a = new Set(porFrase[i].c3);
    for (let k = i - 1; k >= Math.max(0, i - 3); k--) {
      const comum = porFrase[k].c3.filter((x) => a.has(x));
      if (comum.length) { ligacoes.push({ de: i, para: k, tipo: 'mesmo elemento', elementos: comum.map((id) => elPorId.get(id)?.nome) }); break; }
    }
  }
  for (const e of evs) for (const c of e.causas || []) ligacoes.push({ de: e.frase, para: evs[c].frase, tipo: 'causa' });

  // ── parágrafos e continuidade
  const pars = new Map();
  frases.forEach((f, i) => { if (!pars.has(f.paragrafo)) pars.set(f.paragrafo, []); pars.get(f.paragrafo).push(i); });
  const paragrafos = [];
  let anterior = null;
  for (const [p, idx] of pars) {
    const els = new Set(idx.flatMap((i) => porFrase[i].c3));
    const conta = {};
    for (const i of idx) { const o = opPorFrase[i].principal; if (o) conta[o.n] = (conta[o.n] || 0) + 1; }
    const dom = Object.entries(conta).sort((a, b) => b[1] - a[1])[0];
    const inter = anterior ? [...els].filter((x) => anterior.has(x)).length : 0;
    const uniao = anterior ? new Set([...els, ...anterior]).size : 0;
    paragrafos.push({
      paragrafo: p, frases: idx, operacao: dom ? dom[0] : null, tensao: Math.round((idx.reduce((s, i) => s + tensao[i], 0) / idx.length) * 100) / 100,
      elementos: [...els].map((id) => elPorId.get(id)?.nome).filter(Boolean).slice(0, 6),
      continuidade: anterior ? Math.round((uniao ? inter / uniao : 0) * 100) / 100 : null,
    });
    anterior = els;
  }

  // ── curva, fases, lacunas, arcos
  let clima = 0;
  tensao.forEach((x, i) => { if (x > tensao[clima]) clima = i; });
  const primeiroPer = operacoes.find((o) => o.n === 'N2' && o.principal);
  const ultimoRes = [...operacoes].reverse().find((o) => o.n === 'N7');
  const fases = {
    exposicao: [0, primeiroPer ? Math.max(0, primeiroPer.frase - 1) : frases.length - 1],
    complicacao: primeiroPer ? [primeiroPer.frase, clima] : null,
    climax: operacoes.length ? clima : null,
    desfecho: ultimoRes && ultimoRes.frase >= clima ? [ultimoRes.frase, frases.length - 1] : null,
  };
  const lacunas = questoes.filter((q) => !q.desfecho).map((q) => ({ questao: q.id, frase: q.abre, pergunta: q.pergunta }));
  const arcos = {};
  for (const op of operacoes) {
    for (const nome of new Set([op.agente, op.alvo].filter((x) => x && (nomesSeres.has(x) || /^[\p{Lu}]/u.test(x))))) (arcos[nome] ||= []).push({ frase: op.frase, n: op.n, sigla: op.sigla, papel: op.papelNome, como: op.agente === nome ? 'agente' : 'paciente' });
  }
  const arcosResumo = Object.fromEntries(Object.entries(arcos).map(([k, v]) => [k, v.filter((x, j) => j === 0 || x.sigla !== v[j - 1].sigla).map((x) => x.sigla).join(' → ')]));

  // ── coerência
  const coerencia = [];
  for (const q of lacunas) coerencia.push({ tipo: 'lacuna', frase: q.frase, gravidade: 'aviso', mensagem: `Questão aberta sem desfecho: ${q.pergunta}` });
  for (const p of pagamentos.filter((x) => x.pagamento == null)) coerencia.push({ tipo: 'sem pagamento', frase: p.semente, gravidade: 'dica', mensagem: `${p.papel} sem pagamento depois (nada a revela, cumpre ou resolve).` });
  for (const op of operacoes.filter((o) => o.semQuestao)) coerencia.push({ tipo: 'resolução sem questão', frase: op.frase, gravidade: 'dica', mensagem: `"${op.verbo || op.papelNome}" resolve algo que o texto não abriu antes.` });
  for (const op of operacoes.filter((o) => o.semCausa && o.principal)) coerencia.push({ tipo: 'consequência sem causa', frase: op.frase, gravidade: 'dica', mensagem: 'Consequência sem desfecho ou perturbação perto dela.' });
  for (const op of operacoes.filter((o) => o.n === 'N4' && o.principal && o.trajetoria == null && ['obstaculo', 'bloqueio', 'barramento'].includes(o.papel))) coerencia.push({ tipo: 'oposição sem trajetória', frase: op.frase, gravidade: 'dica', mensagem: 'Obstáculo sem um objetivo claro para impedir: diga o que a personagem quer antes.' });
  const mortos = new Map();
  for (const e of evs) {
    if (e.tipo === 'vida' && e.subtipo === 'morte' && e.modo === 'aconteceu' && !e.relatado && e.ordem !== 'antes') {
      const quem = e.lema === 'morrer' || e.lema === 'falecer' ? e.agente : e.alvo;
      if (quem && nomesSeres.has(quem) && !mortos.has(quem)) mortos.set(quem, e.frase);
    }
  }
  for (const e of evs) {
    const m = mortos.get(e.agente);
    if (m != null && e.frase > m && e.modo === 'aconteceu' && !e.relatado && e.ordem === 'agora' && !(e.tipo === 'vida' && ['cura', 'nascimento'].includes(e.subtipo)) && e.tipo !== 'mente') {
      coerencia.push({ tipo: 'morto que age', frase: e.frase, gravidade: 'erro', mensagem: `${e.agente} morreu na frase ${m + 1}, mas aqui ${e.verbo}.` });
      mortos.delete(e.agente);
    }
  }
  const sabe = {};
  for (const [k, lst] of Object.entries(conhecimento)) for (const x of lst) {
    if (x.via !== 'REV' || !x.info) continue;
    const ch = `${k}|${x.info.toLowerCase().slice(0, 40)}`;
    if (sabe[ch] != null) coerencia.push({ tipo: 'revelação repetida', frase: x.frase, gravidade: 'dica', mensagem: `${k} já sabia disso desde a frase ${sabe[ch] + 1}.` });
    else sabe[ch] = x.frase;
  }
  coerencia.push(...ritmo);
  coerencia.sort((a, b) => a.frase - b.frase);

  // ── grafo da história
  const nos = [];
  const arestas = [];
  frases.forEach((f, i) => {
    if (quebras[i]) return;
    nos.push({ id: `f${i}`, camada: 5, rotulo: porFrase[i].c5.sub || porFrase[i].c5.d });
    for (const s of porFrase[i].c4) { arestas.push({ de: `f${i}`, para: `s${s}`, tipo: 'realiza' }); }
    for (const o of [opPorFrase[i].principal, ...opPorFrase[i].secundarias].filter(Boolean)) {
      arestas.push({ de: `f${i}`, para: `n${o.id}`, tipo: 'opera' });
      if (o.portador && idPorNome.has(o.portador)) arestas.push({ de: `n${o.id}`, para: `e${idPorNome.get(o.portador)}`, tipo: `papel: ${o.papelNome}` });
    }
  });
  for (const s of situacoes) {
    nos.push({ id: `s${s.id}`, camada: 4, rotulo: `${s.tipo} · ${s.descricao}` });
    for (const p of s.participantes) if (idPorNome.has(p)) arestas.push({ de: `s${s.id}`, para: `e${idPorNome.get(p)}`, tipo: 'envolve' });
  }
  for (const e of elementos) nos.push({ id: `e${e.id}`, camada: 3, rotulo: `${e.o} · ${e.nome}` });
  for (const o of operacoes) nos.push({ id: `n${o.id}`, camada: 1, rotulo: `${o.n} ${o.sigla} · ${o.papelNome}` });
  for (const l of ligacoes) arestas.push({ de: `f${l.de}`, para: `f${l.para}`, tipo: l.tipo });

  const contaN = Object.fromEntries(ORDEM_N.map((n) => [n, operacoes.filter((o) => o.n === n && o.principal).length]));
  const contaPapel = {};
  for (const o of operacoes) contaPapel[`${o.n}.${o.papel}`] = (contaPapel[`${o.n}.${o.papel}`] || 0) + 1;
  const contaD = {};
  for (const p of porFrase) if (!quebras[p.indice]) contaD[p.c5.d] = (contaD[p.c5.d] || 0) + 1;
  const contaS = {};
  for (const s of situacoes) contaS[s.tipo] = (contaS[s.tipo] || 0) + 1;
  const contaO = {};
  for (const e of elementos) contaO[e.o] = (contaO[e.o] || 0) + 1;

  return {
    porFrase,
    c1: { operacoes, porPrimitiva: contaN, questoes, trajetorias, conhecimento, tensao, fases, lacunas, arcos, arcosResumo, cenas: cenasC1 },
    c2: { porPapel: contaPapel, pagamentos, actantes, tchekhov },
    c3: { elementos, relacoes, regras, porTipo: contaO, vetados },
    c4: { situacoes, porTipo: contaS, fabula },
    c5: { porFuncao: contaD, estabilidade, focalizadores: [...todosFocos] },
    grafo: { nos, arestas, ligacoes },
    coerencia,
    paragrafos,
    resumo: {
      operacoes: operacoes.filter((o) => o.principal).length, papeis: Object.keys(contaPapel).length, elementos: elementos.length,
      situacoes: situacoes.length, regras: regras.length, relacoes: relacoes.length, questoes: questoes.length, lacunas: lacunas.length,
      climax: fases.climax, avisos: coerencia.length,
    },
  };
}

// ───────────────────────── manipular ─────────────────────────

/** Elementos da cena da frase i, para preencher frases-modelo. */
export function contextoDaCena(resultado, i) {
  const cam = resultado.camadas;
  const frases = resultado.frases;
  const cena = cam ? cam.porFrase[i]?.cena : 0;
  const idx = frases.map((_, k) => k).filter((k) => !cam || cam.porFrase[k].cena === cena);
  const ents = new Map();
  for (const k of idx) for (const m of frases[k].entidades || []) {
    const ch = `${m.categoria}|${m.nome}`;
    ents.set(ch, { ...m, n: (ents.get(ch)?.n || 0) + 1, ultima: k });
  }
  const lista = [...ents.values()];
  const seres = lista.filter((e) => e.categoria === 'personagem' || e.categoria === 'criatura').sort((a, b) => b.n - a.n);
  const perto = (cat) => lista.filter((e) => cat.includes(e.categoria)).sort((a, b) => Math.abs(a.ultima - i) - Math.abs(b.ultima - i))[0]?.nome;
  return {
    A: seres[0]?.nome || 'ele',
    B: comArtigo(seres[1]?.nome) || 'o outro',
    L: comArtigo(perto(['lugar'])) || 'o lugar',
    O: comArtigo(perto(['objeto']) || perto(['natureza'])) || 'o objeto',
  };
}

/** Frases-modelo para inserir um papel (ex.: 'N4.obstaculo') depois da frase i. */
export function sugerirInsercao(resultado, i, chave) {
  const [n] = chave.split('.');
  const ctx = contextoDaCena(resultado, i);
  const modelos = MODELOS_PAPEL[chave] || [];
  const preencher = (s) => contrair(s.replace(/\{([ABLO])\}/g, (_, k) => ctx[k])).replace(/^(—\s)?(.)/, (m) => m.toUpperCase());
  return { chave, n, papel: nomePapel(n, chave.split('.')[1]), primitiva: PRIMITIVAS[n]?.nome, contexto: ctx, frases: modelos.map(preencher) };
}

/** Insere um texto depois da frase i (no mesmo parágrafo). */
export function inserirDepois(texto, resultado, i, nova) {
  const f = resultado.frases[i];
  if (!f) return texto + (texto.endsWith('\n') ? '' : ' ') + nova;
  return texto.slice(0, f.fim) + ' ' + nova.trim() + texto.slice(f.fim);
}

/** Remove a frase i do texto. */
export function removerFrase(texto, resultado, i) {
  const f = resultado.frases[i];
  if (!f) return texto;
  let ini = f.inicio;
  let fim = f.fim;
  while (fim < texto.length && texto[fim] === ' ') fim++;
  if (ini > 0 && texto[ini - 1] === ' ' && (fim >= texto.length || texto[fim] === '\n')) ini--;
  return texto.slice(0, ini) + texto.slice(fim);
}

/** O que a história perde se a frase i sair. */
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

/**
 * A mesma situação (C4) escrita por outras funções do discurso (C5):
 * prova da independência discursiva e atalho para reescrever.
 */
export function transformarSituacao(sit, opcoes = {}) {
  if (!sit || !sit.lema) return [];
  const A = sit.agente || opcoes.agente || 'Ele';
  const alvo = sit.alvo ? ` ${comArtigo(sit.alvo)}` : '';
  const lugar = sit.lugar && sit.lugar !== sit.alvo ? contrair(` em ${comArtigo(sit.lugar)} `).trimEnd() : '';
  const pf = perfeito3(sit.lema);
  const out = [
    { d: 'D1.2', nome: 'Representar · ação', texto: `${cap(A)} ${pf}${alvo}${lugar}.` },
    { d: 'D4.1', nome: 'Interiorizar · percepção', texto: `${cap(A)} sentiu o instante em que ${pf}${alvo}, como se o corpo agisse antes da mente.` },
    { d: 'D4.8', nome: 'Interiorizar · intenção', texto: `${cap(A)} pensou em ${sit.lema}${alvo}${lugar}.` },
    { d: 'D5.4', nome: 'Enunciar · comissivo', texto: `— Vou ${sit.lema}${alvo} — disse ${A}.` },
    { d: 'D5.1', nome: 'Enunciar · assertivo (relato)', texto: `— Eu ${conjugar(sit.lema, 'perfeito', 0) || pf}${alvo}${lugar} — contou ${A}.` },
    { d: 'D3.2', nome: 'Expor · anteceder', texto: `Tempos antes, ${A} já havia ${participio(sit.lema)}${alvo}${lugar}.` },
    { d: 'D8.1', nome: 'Estruturar · sumário', texto: `Durante dias, ${A} voltou a ${sit.lema}${alvo}${lugar}, sempre do mesmo jeito.` },
    { d: 'D2.4', nome: 'Descrever · gesto', texto: `${cap(A)} tinha o porte de quem acabara de ${sit.lema}${alvo}.` },
  ];
  return out.filter((x) => !opcoes.so || opcoes.so.includes(x.d));
}

/** Chaves de todos os papéis (para menus). */
export function listaDePapeis() {
  const out = [];
  for (const [n, fam] of Object.entries(FAMILIAS)) for (const [k, nome] of Object.entries(fam.papeis)) out.push({ chave: `${n}.${k}`, n, sigla: PRIMITIVAS[n].sigla, familia: fam.nome, nome });
  return out;
}
