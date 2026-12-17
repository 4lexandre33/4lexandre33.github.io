/**
 * Motor narrativo — v1.7 · Gramática de frase (prosa composicional).
 *
 * Em vez de frases prontas, a frase é montada por peças: léxico com classes (o que se pode pegar, abrir,
 * pisar, ouvir…), verbos com moldura (pegar + algo pequeno; subir + algo subível), adjetivos com
 * concordância, orações subordinadas, gerúndio, relativas e ambiente como sujeito. Cada verbo só aceita
 * as classes de nome que fazem sentido com ele (restrição de seleção).
 *
 * Tudo aqui foi escrito para o motor; não há texto de obra alheia.
 */

// ───────────────────────── conjugação (3ª pessoa) ─────────────────────────
import { exporEstado, escalarRng } from './serializacao.js';
import * as SX from './sintaxe.js';
import { contrairPrep } from './morfologia.js';
const IRREG = {
  ver: ['viu', 'via', 'vendo', 'viram', 'viam', 'visto'],
  fazer: ['fez', 'fazia', 'fazendo', 'fizeram', 'faziam', 'feito'],
  pôr: ['pôs', 'punha', 'pondo', 'puseram', 'punham', 'posto'],
  trazer: ['trouxe', 'trazia', 'trazendo', 'trouxeram', 'traziam', 'trazido'],
  ter: ['teve', 'tinha', 'tendo', 'tiveram', 'tinham', 'tido'],
  estar: ['esteve', 'estava', 'estando', 'estiveram', 'estavam', 'estado'],
  ir: ['foi', 'ia', 'indo', 'foram', 'iam', 'ido'],
  vir: ['veio', 'vinha', 'vindo', 'vieram', 'vinham', 'vindo'],
  dizer: ['disse', 'dizia', 'dizendo', 'disseram', 'diziam', 'dito'],
  ser: ['foi', 'era', 'sendo', 'foram', 'eram', 'sido'],
  dar: ['deu', 'dava', 'dando', 'deram', 'davam', 'dado'],
  poder: ['pôde', 'podia', 'podendo', 'puderam', 'podiam', 'podido'],
  querer: ['quis', 'queria', 'querendo', 'quiseram', 'queriam', 'querido'],
  saber: ['soube', 'sabia', 'sabendo', 'souberam', 'sabiam', 'sabido'],
  cair: ['caiu', 'caía', 'caindo', 'caíram', 'caíam', 'caído'],
  sair: ['saiu', 'saía', 'saindo', 'saíram', 'saíam', 'saído'],
  abrir: ['abriu', 'abria', 'abrindo', 'abriram', 'abriam', 'aberto'],
  cobrir: ['cobriu', 'cobria', 'cobrindo', 'cobriram', 'cobriam', 'coberto'],
  escrever: ['escreveu', 'escrevia', 'escrevendo', 'escreveram', 'escreviam', 'escrito'],
  haver: ['houve', 'havia', 'havendo', 'houve', 'havia', 'havido'],
  manter: ['manteve', 'mantinha', 'mantendo', 'mantiveram', 'mantinham', 'mantido'],
  conter: ['conteve', 'continha', 'contendo', 'contiveram', 'continham', 'contido'],
  distrair: ['distraiu', 'distraía', 'distraindo', 'distraíram', 'distraíam', 'distraído'],
  atrair: ['atraiu', 'atraía', 'atraindo', 'atraíram', 'atraíam', 'atraído'],
  construir: ['construiu', 'construía', 'construindo', 'construíram', 'construíam', 'construído'],
  destruir: ['destruiu', 'destruía', 'destruindo', 'destruíram', 'destruíam', 'destruído'],
  ler: ['leu', 'lia', 'lendo', 'leram', 'liam', 'lido'],
  rir: ['riu', 'ria', 'rindo', 'riram', 'riam', 'rido'],
  sorrir: ['sorriu', 'sorria', 'sorrindo', 'sorriram', 'sorriam', 'sorrido'],
  medir: ['mediu', 'media', 'medindo', 'mediram', 'mediam', 'medido'],
  pedir: ['pediu', 'pedia', 'pedindo', 'pediram', 'pediam', 'pedido'],
  ouvir: ['ouviu', 'ouvia', 'ouvindo', 'ouviram', 'ouviam', 'ouvido'],
};
const TEMPOS = { pp: 0, imp: 1, ger: 2, ppl: 3, impl: 4, part: 5 };
export function conj(inf, t = 'pp') {
  const i = TEMPOS[t];
  if (t === 'inf') return inf;
  if (IRREG[inf]) return IRREG[inf][i];
  const r = inf.slice(0, -2), e = inf.slice(-2);
  const T = { ar: ['ou', 'ava', 'ando', 'aram', 'avam', 'ado'], er: ['eu', 'ia', 'endo', 'eram', 'iam', 'ido'], ir: ['iu', 'ia', 'indo', 'iram', 'iam', 'ido'] }[e];
  if (!T) return inf;
  return r + T[i];
}

// ───────────────────────── léxico de nomes ─────────────────────────
// formato: 'g|singular|plural|classes|ambientes'  (ambientes: casa jardim ruina mato escola rua campo · * = todos)
// classes: peq (pegável) fixo (estrutura) nat (natureza) ser (animal) sent (dá para sentar) pass (dá para atravessar)
//          sub (dá para subir) abr (abre e fecha) pis (pisa-se) col (colhe-se) luz (dá luz) agua (é água) ilum (recebe luz)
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
export const NOMES = NOMES_TXT.trim().split('\n').map((l) => {
  const [g, s, p, cl, amb] = l.split('|');
  return { g, s, p, cl: cl.split(' '), amb: amb === '*' ? ['*'] : amb.split(' ') };
});

// adjetivos: 'masculino[/feminino]|classes'  (o plural é derivado)
const ADJ_TXT = `
velho/velha|mad pap tec cer ped met
gasto/gasta|mad tec pap
úmido/úmida|mad ped tec pap veg
frio/fria|ped met cer vid
morno/morna|com cer
rachado/rachada|cer ped mad
coberto de poeira/coberta de poeira|mad pap cer ped met vid
coberto de musgo/coberta de musgo|ped
esquecido/esquecida|peq
torto/torta|mad met cera
escuro/escura|mad ped
pesado/pesada|ped met mad
leve|pap tec veg
pequeno/pequena|peq ser
manchado/manchada|pap tec mad
lascado/lascada|mad ped cer
ainda quente/ainda quente|com
desbotado/desbotada|pap tec
enferrujado/enferrujada|met
amassado/amassada|pap met
seco/seca|veg
liso/lisa|ped mad
antigo/antiga|mad ped met cer pap
novo/nova|tec pap met
estreito/estreita|fixo
largo/larga|fixo
torto de tanto uso/torta de tanto uso|mad met
bem cuidado/bem cuidada|mad cer tec
remendado/remendada|tec pap
áspero/áspera|ped mad
polido/polida|ped met mad
quebradiço/quebradiça|veg pap
gelado/gelada|met ped agua
`;
export const ADJETIVOS = ADJ_TXT.trim().split('\n').map((l) => {
  const [formas, cl] = l.split('|');
  const [m, f] = formas.split('/');
  return { m, f: f || m, cl: cl.split(' ') };
});
const plural = (w) => w.split(' ').map((p, i) => (i > 0 && /^(de|do|da|dos|das)$/.test(p) ? p : i > 0 && /^(poeira|musgo|feijão|arroz|madeira|água|mão|papel|pedra|treino|palha|rua|corvo|avisos|cerâmica|teto|o|a)$/.test(p) ? p : /[aeiouáéíóú]$/i.test(p) ? p + 's' : /l$/.test(p) ? p.slice(0, -1) + 'is' : /m$/.test(p) ? p.slice(0, -1) + 'ns' : p)).join(' ');
// v2.6 · 4.3: adjetivo de várias palavras flexiona só o núcleo ("tortos de tanto uso", não "tortos de tantos usos")
export function concordar(adj, g, pl) { const w = g === 'f' ? adj.f : adj.m; if (!pl) return w; const [n, ...resto] = w.split(' '); return resto.length ? [plural(n), ...resto].join(' ') : plural(w); }

// ───────────────────────── verbos com moldura ─────────────────────────
// a: o agente faz algo com {o} (classe exigida em c); se: reflexivo; prep: preposição antes do objeto
const VERBOS_TXT = `
pegar||peq
segurar||peq
girar|entre os dedos|mini
guardar|no bolso|mini
largar||peq
examinar||peq fixo ser
virar|nas mãos|peq
apertar||peq
limpar|com a manga/na barra da camisa/com a ponta dos dedos/com cuidado|peq
equilibrar|na palma da mão|mini
devolver|ao lugar|peq
soprar a poeira de||peq
tocar||fixo nat peq
apoiar a mão em||fixo
empurrar||abr peq
contornar||fixo nat
olhar para||fixo nat peq ser
observar||fixo nat ser
sentar em||sent
atravessar||pass
subir em||sub
abrir||abr
fechar||abr
pisar em||pis
afastar|do caminho|nat peq
colher||col
seguir com os olhos||ser
espantar|com um gesto|ser
medir|com os olhos/de cima a baixo/de longe|fixo nat
bater de leve em||fixo
passar os dedos por||fixo nat
encostar o ombro em||fixo
ajeitar||peq fixo
arrastar||peq
erguer|contra a luz/até a altura dos olhos/para ver melhor/com as duas mãos|peq
cheirar||com veg
esconder|atrás das costas|mini
sacudir||peq tec
dobrar|com cuidado|dobra
desenrolar||pap
recolher|do chão|peq
chutar|para longe|peq
endireitar||peq fixo
contar||ser
estudar||fixo nat peq ser
tatear||fixo
seguir||pass
espiar por trás de||fixo
agachar perto de||nat fixo peq
esperar perto de||fixo nat
ficar olhando para||fixo nat ser peq
aproximar-se de||fixo nat ser
afastar-se de||fixo nat ser
alisar||tec pap
cutucar|com o pé/com a ponta do sapato/com um graveto|peq nat
segurar com força||peq
rodear||fixo nat
encarar||fixo nat ser
farejar||com veg
bater a poeira de||tec peq
procurar algo em||fixo abr
espalhar|pelo chão|mini
arrumar||peq fixo
`;
export const verbosDeTexto = (txt) => txt.trim().split('\n').map((l) => {
  const [v, resto, cl] = l.split('|');
  const se = /^se /.test(v) || /-se\b/.test(v);
  const partes = v.replace(/^se /, '').replace('-se', '').split(' ');
  return { inf: partes[0], meio: partes.slice(1).join(' '), resto, restos: resto && resto.includes('/') ? resto.split('/') : null, cl: cl.split(' '), se };
});
export const VERBOS = verbosDeTexto(VERBOS_TXT);
// gestos sem objeto (o corpo)
const GESTOS_TXT = `
respirar fundo
parar no meio do caminho
inclinar a cabeça
cruzar os braços
erguer uma sobrancelha
coçar a nuca
apertar os olhos
morder o lábio
enfiar as mãos nos bolsos
estalar os dedos
esfregar as mãos
ajeitar a gola
bocejar sem cerimônia
endireitar as costas
olhar por cima do ombro
balançar a cabeça
segurar o riso
fechar os olhos por um instante
soltar o ar devagar
dar de ombros
passar a mão no cabelo
puxar a manga da camisa
tamborilar os dedos no joelho
desviar o olhar
encolher os ombros
apertar os punhos
espreguiçar até estalar as costas
torcer o nariz
piscar devagar
franzir a testa
levantar o queixo
abaixar a cabeça
sentar sobre os calcanhares
cutucar a bochecha com o dedo
assobiar baixinho
prender a respiração
mexer os dedos dos pés
fazer uma careta
sorrir de canto
olhar para os próprios pés
coçar o queixo
fazer uma pausa
contar nos dedos
esticar o pescoço
se balançar nos calcanhares
pigarrear
bater o pé no chão
olhar para o teto
fechar a cara
abrir um meio sorriso
apoiar o queixo na mão
`;
export const GESTOS = GESTOS_TXT.trim().split('\n').map((l) => { const p = l.split(' '); return { inf: p[0], resto: p.slice(1).join(' ') }; });

// ambiente como sujeito: verbo + quem pode fazer isso
const AMBIENTE_TXT = `
balançar|bambu cerejeira lanterna de mão fita galho fino capim alto samambaia sino rachado
ranger|porta de correr assoalho viga do teto portão degrau ponte de madeira escada banco de madeira
estalar|bambu galho fino assoalho viga do teto tronco caído
brilhar|lago poça vitrine letreiro poste lanterna de pedra janela vela
tremer|vela lanterna de mão flor branca folha seca libélula
cair|folha seca pétala galho fino pena de corvo
cantar|cigarra pardal sapo
passar|libélula corvo pardal gato de rua
pingar|teia de aranha samambaia toldo telhado
zumbir|vespa máquina de bebidas letreiro
piscar|semáforo letreiro lanterna de papel máquina de bebidas lamparina
oscilar|lanterna de papel lamparina cortina de contas bandeirinha toldo
farfalhar|cerejeira azaleia samambaia capim alto bambu
correr|esquilo gato de rua
sumir|libélula esquilo vespa corvo
escorregar|gota de chuva pétala folha seca
se mover|sombra cortina de contas trepadeira
cheirar|ameixeira azaleia flor branca incenso apagado
pousar|pardal libélula corvo vespa
`;
export const AMBIENTE = AMBIENTE_TXT.trim().split('\n').map((l) => { const [v, quem] = l.split('|'); return { inf: v, quem }; });

// sons, cheiros e luzes compostos: núcleo + fonte
export const SONS = [
  { s: 'rangido', g: 'm', fontes: ['porta de correr', 'assoalho', 'portão', 'degrau', 'ponte de madeira', 'escada', 'viga do teto', 'banco de madeira'] },
  { s: 'estalo', g: 'm', fontes: ['bambu', 'galho fino', 'assoalho', 'tronco caído', 'viga do teto'] },
  { s: 'eco', g: 'm', fontes: ['corredor', 'ginásio', 'altar', 'parede', 'escada'] },
  { s: 'zumbido', g: 'm', fontes: ['letreiro', 'poste', 'cigarra'] },
  { s: 'canto', g: 'm', fontes: ['cigarra', 'pardal', 'sapo'] },
  { s: 'murmúrio', g: 'm', fontes: ['riacho', 'lago', 'bambu'] },
  { s: 'batida', g: 'f', fontes: ['porta de correr', 'portão', 'janela', 'sino rachado'] },
  { s: 'gotejar', g: 'm', fontes: ['viga do teto', 'parede', 'telhado', 'trilho enferrujado'] },
  { s: 'farfalhar', g: 'm', fontes: ['bambu', 'samambaia', 'capim alto', 'folha seca', 'cerejeira'] },
  { s: 'grasnado', g: 'm', fontes: ['corvo'] },
];
export const CHEIROS = ['incenso', 'chá verde', 'madeira encerada', 'papel velho', 'terra molhada', 'musgo', 'mofo', 'cinza fria', 'resina', 'folha úmida', 'ferrugem', 'óleo de máquina', 'asfalto molhado', 'caldo quente', 'grama cortada', 'poeira', 'suor', 'sabão', 'chuva', 'fumaça', 'flor de cerejeira', 'arroz cozido', 'tinta fresca', 'pedra molhada'];
export const CHEIRO_AMB = { casa: ['incenso', 'chá verde', 'madeira encerada', 'papel velho', 'arroz cozido', 'sabão'], jardim: ['terra molhada', 'musgo', 'flor de cerejeira', 'pedra molhada', 'folha úmida'], ruina: ['mofo', 'cinza fria', 'ferrugem', 'poeira', 'pedra molhada'], mato: ['resina', 'folha úmida', 'terra molhada', 'musgo'], escola: ['papel velho', 'suor', 'tinta fresca', 'poeira', 'sabão'], rua: ['asfalto molhado', 'caldo quente', 'fumaça', 'óleo de máquina', 'chuva'], campo: ['grama cortada', 'poeira', 'suor', 'terra molhada'] };
export const LUZES = [
  { s: 'luz', g: 'f' }, { s: 'claridade', g: 'f' }, { s: 'sombra', g: 'f' }, { s: 'reflexo', g: 'm' }, { s: 'brilho', g: 'm' }, { s: 'penumbra', g: 'f' },
];

// adjuntos (lugar relativo, tempo, modo)
export const ONDE_DENTRO = ['perto da cozinha', 'atrás do biombo', 'no quarto vizinho', 'no fim do corredor', 'no corredor ao lado', 'atrás de uma porta', 'em algum quarto', 'no andar de cima', 'perto da entrada', 'num canto escuro', 'do outro lado da parede', 'a poucos passos', 'no fundo da sala'];
export const ONDE_FORA = ['perto do portão', 'no alto das árvores', 'do lado de lá', 'por trás das pedras', 'no caminho de volta', 'lá fora', 'do outro lado', 'mais adiante', 'logo atrás', 'bem longe', 'perto do muro', 'entre as árvores', 'a poucos passos', 'acima da cabeça dele'];
export const SUB_TEMPO = ['Quando a água ferveu', 'Depois que o mensageiro saiu', 'Assim que o sol bateu na parede', 'Antes que alguém chamasse', 'Logo depois do almoço', 'Quando o vento parou', 'Mal o barulho acabou', 'Enquanto ninguém olhava', 'Assim que a porta se fechou', 'Quando o sino tocou pela segunda vez', 'Depois que os passos sumiram', 'Antes que o chá esfriasse', 'Logo que a luz mudou', 'Assim que ficou sozinho', 'Quando ninguém mais olhava', 'Depois de um tempo', 'Sem que ninguém pedisse', 'Antes de responder', 'Quando a conversa acabou', 'Depois do último gole de chá'];
export const ESTADOS = ['com a impressão de estar sendo observado', 'mais cansado do que admitia', 'com fome de repente', 'contando os próprios passos', 'com uma pergunta presa na boca', 'esquecido do tempo', 'parado no meio do caminho', 'com a cabeça longe', 'sem saber o que fazer com as mãos', 'esperando que alguém dissesse alguma coisa', 'meio sem jeito', 'quieto por um bom tempo', 'olhando para o nada', 'com a sensação de ter esquecido alguma coisa', 'de ouvidos atentos', 'com um sorriso que não explicava'];
export const ONDE = ['lá fora', 'do outro lado', 'em algum canto', 'logo atrás', 'mais adiante', 'perto da entrada', 'acima da cabeça dele', 'no fundo', 'a poucos passos', 'bem longe', 'ao lado', 'num canto escuro'];
export const QUANDO = ['Na manhã seguinte', 'Dois dias depois', 'Pouco antes do almoço', 'Quando o sol já baixava', 'Depois do jantar', 'Antes que alguém acordasse', 'No meio da tarde', 'Com a primeira luz', 'Horas mais tarde', 'Ao cair da noite', 'Na volta do treino', 'Assim que a chuva parou', 'Naquela mesma tarde', 'Bem cedo', 'Perto da meia-noite', 'Três dias depois', 'Numa manhã nublada', 'Quando ninguém olhava'];
export const MODO = ['sem tirar os olhos dali', 'com um cuidado quase exagerado', 'só por fazer', 'de leve', 'devagarinho', 'sem nenhuma cerimônia', 'como um adulto faria', 'do jeito que tinham ensinado', 'com a ponta dos dedos', 'sem vontade nenhuma', 'devagar', 'sem pressa', 'com cuidado', 'quase sem pensar', 'com uma calma estranha', 'de um jeito distraído', 'sem fazer barulho', 'como se fosse importante', 'como quem não quer nada', 'meio a contragosto', 'com atenção demais', 'com as duas mãos'];

// vida anterior (lembranças do reencarnado): verbo no imperfeito + objeto + quando
export const VIDA_ANTERIOR = {
  acoes: ['pegar o ônibus das seis', 'responder e-mails que ninguém lia', 'esquentar a marmita no micro-ondas', 'contar moedas para o café', 'olhar o relógio a cada cinco minutos', 'dormir com o celular na mão', 'subir quatro andares de escada', 'pagar boletos no último dia', 'fingir que entendia as reuniões', 'ouvir o vizinho tocar violão', 'comer macarrão instantâneo', 'perder o último trem', 'decorar senhas que mudavam todo mês', 'fazer hora extra sem receber', 'esperar o elevador que nunca chegava', 'dividir o aluguel com um desconhecido', 'cozinhar arroz demais', 'assistir séries até de madrugada', 'esquecer o guarda-chuva no ônibus', 'treinar discursos que nunca fazia', 'regar uma planta que secou mesmo assim', 'pedir desculpas por coisas que não fez', 'comprar café na mesma esquina', 'ler mangá escondido no banheiro do escritório', 'contar os dias até as férias', 'ligar para a mãe aos domingos'],
  quando: ['toda segunda-feira', 'no fim do mês', 'depois do expediente', 'quase todo dia', 'nas noites de chuva', 'aos domingos', 'antes de tudo isso', 'naquela outra cidade', 'nos invernos mais longos', 'quando ainda tinha trinta anos', 'nas semanas de fechamento', 'no último ano daquela vida', 'sem que ninguém notasse'],
};

// assuntos de conversa e pensamento: cada assunto traz o que faz sentido dizer dele (presente, sem "eu"/"você")
// formato: [gênero, núcleo, [predicados]]
export const ASSUNTOS = {
  cla: [
    ['m', 'conselho', ['quer um herdeiro obediente', 'se reúne de novo amanhã', 'decide tudo sem perguntar a ninguém', 'tem medo do que esse garoto pode virar', 'não perdoa erro nenhum', 'conta cada passo do herdeiro']],
    ['f', 'tradição', ['pesa mais do que as pessoas', 'não muda só porque alguém quer', 'serve para proteger os velhos', 'tem regra para tudo, até para rir']],
    ['m', 'nome Gojo', ['abre portas e cria inimigos', 'pesa nas costas de uma criança', 'vale mais do que uma vida inteira de trabalho', 'chega antes da pessoa em qualquer lugar']],
    ['f', 'herança', ['vem cheia de regras', 'não é um presente', 'tem dono desde antes do nascimento']],
    ['f', 'cerimônia do mês que vem', ['vai encher a mansão de visitas', 'exige roupa nova e sorriso falso', 'serve para mostrar o herdeiro como troféu']],
    ['m', 'mapa da propriedade', ['tem salas que ninguém usa', 'mostra uma porta que não existe mais', 'foi desenhado por alguém com medo']],
    ['m', 'ancião Kiyoshi', ['sorri demais para quem não confia em ninguém', 'faz perguntas que já sabe responder', 'anda pelos corredores à noite']],
  ],
  poder: [
    ['m', 'Infinito', ['ainda falha com o cansaço', 'para tudo, menos a fome', 'precisa de mais controle', 'ficou mais estável esta semana', 'treme quando a concentração escapa']],
    ['f', 'energia', ['acaba mais rápido do que devia', 'responde melhor de manhã', 'escapa com a raiva', 'cresce um pouco a cada dia']],
    ['m', 'treino', ['vai ser mais pesado amanhã', 'não termina antes do pôr do sol', 'rendeu mais do que ontem', 'cobra cada minuto de preguiça']],
    ['f', 'técnica nova', ['ainda está crua', 'cobra um preço alto', 'precisa de um nome melhor', 'funciona uma vez em cada três']],
    ['f', 'concentração', ['some quando o estômago ronca', 'melhora depois do chá', 'é metade da técnica']],
    ['m', 'corpo de criança', ['cansa antes da cabeça', 'não alcança a prateleira de cima', 'cresce mais devagar do que a energia']],
    ['m', 'Azul', ['puxa coisas demais de uma vez', 'dobra o espaço por um segundo', 'ainda não obedece direito']],
  ],
  perigo: [
    ['f', 'maldição do templo', ['deixou marcas que não somem', 'não estava sozinha', 'apareceu de novo perto da cidade', 'era mais velha do que parecia']],
    ['m', 'homem daquela noite', ['não usa energia nenhuma', 'conhece os caminhos da mansão', 'trabalha por dinheiro', 'não tem pressa']],
    ['m', 'contrato', ['tem o nome do herdeiro', 'ainda está valendo', 'paga mais do que qualquer um recusaria']],
    ['m', 'ferimento', ['vai deixar cicatriz', 'abre de novo com qualquer esforço', 'fechou mais rápido do que devia']],
    ['f', 'sombra no corredor', ['passou duas vezes esta semana', 'some quando alguém acende a luz', 'não tem dono conhecido']],
    ['m', 'cheiro de queimado', ['veio do depósito', 'não tinha explicação', 'ainda estava no ar de manhã']],
    ['m', 'túnel velho', ['guarda alguma coisa lá no fundo', 'engole o som dos passos', 'não aparece em mapa nenhum']],
  ],
  futuro: [
    ['m', 'plano', ['precisa de mais gente', 'começa pequeno', 'não cabe dentro deste clã', 'depende de um pouco de sorte']],
    ['f', 'fenda no ar', ['apareceu de novo', 'leva para algum outro lugar', 'não devia existir', 'fica maior a cada noite']],
    ['m', 'mundo lá fora', ['é bem maior do que este clã', 'não espera ninguém crescer', 'tem gente esperando ajuda']],
    ['f', 'outra vida', ['parece cada vez mais distante', 'ensinou a desconfiar de chefes', 'deixou algumas manias']],
    ['m', 'primeiro aliado', ['ainda não apareceu', 'vai precisar de coragem', 'talvez já esteja por perto']],
    ['m', 'futuro', ['não está escrito em lugar nenhum', 'depende do que for feito agora', 'chega mais rápido do que parece']],
  ],
  amizade: [
    ['m', 'doce que sobrou', ['sumiu da cozinha', 'estava ótimo', 'tem dono, e o dono não divide']],
    ['f', 'conversa de ontem', ['ficou rondando a cabeça', 'não precisava ter acabado daquele jeito', 'mudou alguma coisa entre eles']],
    ['m', 'dia de folga', ['acabou rápido demais', 'virou treino escondido', 'ainda não foi aprovado por ninguém']],
    ['f', 'promessa', ['continua de pé', 'vale mais do que qualquer regra', 'foi feita meio de brincadeira']],
    ['m', 'gato da cozinha', ['come melhor do que os serventes', 'some sempre na hora do banho', 'escolheu um dono e não foi o herdeiro']],
    ['f', 'aposta de ontem', ['ainda não foi paga', 'foi meio injusta', 'envolvia três doces e um segredo']],
    ['f', 'chuva', ['não para desde cedo', 'deixou o pátio cheio de poças', 'atrasou o treino da tarde']],
  ],
};
// vozes: aberturas e fechos de fala
export const VOZ = {
  debochado: { ab: ['Ei', 'Olha só', 'Ah, qual é', 'Relaxa', 'Hmm', 'Espera', 'Fala sério', 'Nossa'], fe: ['né?', 'Fácil.', 'Juro.', 'Ou quase isso.', 'Confia.', 'Pode rir.'] },
  severo: { ab: ['Escute', 'Concentre-se', 'De novo', 'Atenção', 'Chega'], fe: ['Sem desculpas.', 'Entendido?', 'Agora.', 'Mais uma vez.'] },
  seco: { ab: ['Tá', 'Certo', 'Hum', 'Olha', 'Bom'], fe: ['Só isso.', 'Pronto.', 'Tanto faz.', 'Vai por mim.'] },
  formal: { ab: ['Jovem mestre', 'Com todo o respeito', 'Senhor', 'Perdoe a franqueza'], fe: ['O clã espera isso do senhor.', 'É a tradição.', 'Pense nisso.'] },
  calmo: { ab: ['Satoru', 'Pense bem', 'Veja', 'Escute'], fe: ['Não precisa responder agora.', 'Você sabe disso.', 'Eu espero.'] },
  frio: { ab: ['Garoto', 'Olha aqui', 'Escuta'], fe: ['Nada pessoal.', 'É só trabalho.', 'Não vai doer muito.'] },
};

// ───────────────────────── peças de frase (cada lista é uma vaga com muitas alternativas) ─────────────────────────
export const PREFIXOS = {
  comentar: ['Fique sabendo que', 'Pelo que eu sei,', 'Desconfio que', 'Tenho a impressão de que', 'A verdade é que', 'Ouvi dizer que', 'Acho que', 'Pra mim,', 'O problema é que', 'Ninguém fala, mas', 'Pelo que eu vi,', 'Se quer saber,', 'Não sei você, mas pra mim', 'Uma coisa é certa:', 'Pode anotar:', 'Pelo jeito,', 'Dizem por aí que', 'Do meu ponto de vista,'],
  perguntar: ['Você já percebeu que', 'Alguém te avisou que', 'Será mesmo que', 'Você sabia que', 'Então é verdade que', 'Você acha que', 'Será que', 'É verdade que', 'Desde quando', 'Quem disse que', 'É impressão minha ou', 'Alguém já te contou que', 'Então é sério que', 'Você reparou que', 'Por acaso você sabia que'],
  provocar: ['Vai me dizer que', 'Todo mundo já sabe que', 'Engraçado como', 'Logo você vem me dizer que', 'Até as paredes sabem que', 'Você é o último a perceber que'],
  avisar: ['Anote aí:', 'Melhor saber logo:', 'Não diga que não avisei:', 'Lembre-se de que', 'Cuidado:', 'Não esqueça que', 'Preste atenção, porque', 'Fique de olho:', 'Guarde isso:', 'Escute bem:', 'Antes que reclame, saiba que', 'Só para constar:'],
  responder: ['Pode até ser. Só lembro que', 'Concordo. Também acho que', 'Bom, pra mim', 'Engraçado você falar isso, porque', 'Sei lá. Pelo menos', 'Talvez. Mas', 'Não sei. Só sei que', 'É. E', 'Pode ser. O que me preocupa é que', 'Duvido. Pra mim,', 'Também acho. E', 'Nem tanto. Mas', 'Faz sentido. Ainda assim,', 'Hum. Mesmo assim,', 'Verdade. Só que'],
};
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

// ───────────────────────── montagem ─────────────────────────
const art = (n, pl, def = true) => (def ? (n.g === 'f' ? (pl ? 'as' : 'a') : (pl ? 'os' : 'o')) : (n.g === 'f' ? (pl ? 'umas' : 'uma') : (pl ? 'uns' : 'um')));
/** Contrações do português (aplicadas à frase pronta). */
export function contrair(t) {
  // fronteiras com \p{L} (o \b do JavaScript não conhece acento: "por aí" não pode virar "pelaí")
  const F = '(?![\\p{L}])', I = '(?<![\\p{L}])';
  return t
    .replace(new RegExp(`${I}([Ee])m (o|a|os|as|um|uma)${F}`, 'gu'), (m, e, a) => ({ o: 'no', a: 'na', os: 'nos', as: 'nas', um: 'num', uma: 'numa' }[a].replace(/^n/, e === 'E' ? 'N' : 'n')))
    .replace(new RegExp(`${I}([Dd])e (o|a|os|as)${F}`, 'gu'), (m, d, a) => d + a)
    .replace(new RegExp(`${I}([Pp])or (o|a|os|as)${F}`, 'gu'), (m, p, a) => (p === 'P' ? 'Pel' : 'pel') + a)
    .replace(new RegExp(`${I}a (o|os)${F}`, 'gu'), 'a$1')
    .replace(new RegExp(`${I}a a${F}`, 'gu'), 'à').replace(new RegExp(`${I}a as${F}`, 'gu'), 'às');
}

/**
 * Cria a gramática ligada a um gerador e a uma memória de escolhas.
 * @param rnd gerador determinístico; @param escolher (lista, chave) → item (LRU da obra)
 */
export const PEGA = new Set(['pegar', 'segurar', 'guardar', 'apertar', 'recolher', 'esconder', 'erguer', 'girar', 'equilibrar', 'virar', 'arrastar', 'sacudir']);
export const SOLTA = new Set(['largar', 'devolver', 'espalhar', 'chutar']);
import { adjetivoCabe, AJUSTE_POR_ADJ } from './seres.js';
// atributos que não podem valer juntos para a mesma coisa
const CONFLITOS_ADJ = [
  [['novo', 'bem cuidado', 'polido', 'liso'], ['velho', 'gasto', 'antigo', 'desbotado', 'enferrujado', 'lascado', 'rachado', 'amassado', 'remendado', 'torto de tanto uso', 'quebradiço', 'coberto de poeira', 'manchado', 'esquecido']],
  [['frio', 'gelado'], ['morno', 'ainda quente']], [['úmido'], ['seco']], [['pesado'], ['leve']], [['estreito'], ['largo']], [['liso', 'polido'], ['áspero']],
];
export function compativel(adjs, a) { if (!adjs?.length) return true; for (const [X, Y] of CONFLITOS_ADJ) { if (X.includes(a) && adjs.some((b) => Y.includes(b))) return false; if (Y.includes(a) && adjs.some((b) => X.includes(b))) return false; } return true; }
/** Nomes de um ambiente, sem filtro de inventário (usado para povoar os lugares). */
export const nomesDoAmbiente = (amb, cls) => NOMES.filter((n) => (n.amb.includes('*') || amb.some((a) => n.amb.includes(a))) && (!cls || cls.some((c) => n.cl.includes(c))));
export function criarProsa(rnd, escolher, hooks = {}) {
  // v2.6 · estado POR OBRA (antes era do módulo e vazava entre obras geradas ao mesmo tempo):
  // quem age e o mapa objeto → dono da cena; e o mundo da obra (inventário persistente)
  const POSSE = { donos: null, quem: null };
  const MUNDO = { W: null };
  const definirPosse = (donos, quem) => { POSSE.donos = donos; POSSE.quem = quem; };
  const definirMundo = (W) => { MUNDO.W = W; };
  const um = (l, k) => escolher(l, k);
  const chance = (p) => rnd() < p;
  const nomesDe = (amb, cls) => { const b = nomesDoAmbiente(amb, cls); if (!MUNDO.W) return b; const f = b.filter((n) => MUNDO.W.aceitaNome(n)); return f.length ? f : b.filter((n) => !MUNDO.W.espiar(n)?.estado.sumiu); };
  /** Instância da coisa na cena: o número pedido só vale na primeira vez; depois fica o da instância. */
  // coisas contáveis (portáteis e fixas) ficam com número e atributo fixos; seres e elementos soltos da paisagem
  // (corvos, folhas, pétalas, musgo) existem em quantidade, e "um corvo" / "os corvos" não se contradizem
  const COLETIVO = (n) => ['ser', 'nat', 'veg', 'pis', 'col'].some((c) => n.cl.includes(c)) && !n.cl.includes('fixo');
  const I = (n, pl) => { if (!MUNDO.W) return null; const i = MUNDO.W.inst(n, pl); return COLETIVO(n) ? { pl, adjs: (i.adjs ||= []), coletivo: true, ref: i } : i; };
  const achar = (s) => NOMES.find((n) => n.s === s);

  /** Sintagma nominal: artigo + nome (+ adjetivo). */
  function sn(n, { def = true, pl = false, adj = 0.35, i = null } = {}) {
    if (i) pl = i.pl;
    let t = `${art(n, pl, def)} ${pl ? n.p : n.s}`;
    if (chance(adj)) {
      // a mesma coisa pode ganhar outros atributos, mas nunca um que contradiga o que já foi dito (polida × enferrujada)
      const as = ADJETIVOS.filter((a) => a.cl.some((c) => n.cl.includes(c)) && ![a.m, a.f].some((x) => (' ' + n.s + ' ' + n.p + ' ').includes(' ' + x.split(' ')[0].slice(0, -1))) && (!i || ((i.adjs?.length >= 3 ? i.adjs.includes(a.m) : compativel(i.adjs, a.m)) && (MUNDO.W?.exp?.semComportamentos || adjetivoCabe(i.ref || i, a.m)))));
      if (as.length) { const a = um(as, 'adj'); if (i) { (i.adjs ||= []); if (!i.adjs.includes(a.m)) { const adjs = i.adjs; adjs.push(a.m); const aj = AJUSTE_POR_ADJ[a.m], e = i.ref || i; let antes; if (aj && e.attr && !MUNDO.W?.exp?.semComportamentos) { antes = e.attr[aj[0]]; e.attr[aj[0]] = aj[1]; } MUNDO.W?.registrarDesfazer?.(() => { const k = adjs.lastIndexOf(a.m); if (k >= 0) adjs.splice(k, 1); if (aj && e.attr && antes !== undefined) e.attr[aj[0]] = antes; }); } } t += ' ' + concordar(a, n.g, pl); }
    }
    return t;
  }
  /** Verbo de ação com objeto compatível com o lugar. */
  function vp(amb, tempo = 'pp', classes = null, props = null) {
    for (let k = 0; k < 10; k++) {
      const donos = POSSE.donos, quem = POSSE.quem;
      // v4.26 · P03-G-01: a ação já planejada para esta frase (evento confirmado no núcleo antes do texto) é a que se realiza
      const plano = hooks.acaoDoSlot?.(quem);
      let v, n, i, planejouAgora = false;
      if (plano) {
        ({ v, n, i } = plano);
        // a ação é a mesma (operador e objeto), a forma de dizer pode variar: outro verbo do mesmo operador que caiba no objeto
        if (hooks.operadorDoVerbo) { const op = hooks.operadorDoVerbo(v.inf); const alt = VERBOS.filter((x) => hooks.operadorDoVerbo(x.inf) === op && x.cl.some((c) => n.cl.includes(c))); if (alt.length > 1) v = um(alt, 'vbplano' + op); }
      }
      else {
        v = um(hooks.verbosPermitidos ? hooks.verbosPermitidos(VERBOS) : VERBOS, 'vb' + tempo); // v4.51: com roteiro de cena, a prosa não inventa ação do mundo
        const cand = nomesDe(amb, v.cl).filter((x) => !classes || classes.some((c) => x.cl.includes(c)));
        if (!cand.length) continue;
        // posse: o que está na mão de outro não se usa (continuidade de objetos)
        if (donos && quem) { for (let j = cand.length - 1; j >= 0; j--) if (donos[cand[j].s] && donos[cand[j].s] !== quem) cand.splice(j, 1); if (!cand.length) continue; }
        // objetos da cena (props) primeiro: a cena tem coisas que voltam
        const daCena = props ? cand.filter((x) => props.includes(x.s)) : [];
        if (props && !daCena.length && k < 6) continue;
        n = daCena.length && chance(0.8) ? um(daCena, 'prop') : um(hooks.ordenarObjetos ? hooks.ordenarObjetos(v.inf, cand) : cand, 'obj' + v.inf); hooks.escolheuObjeto?.(v.inf, n);
        i = I(n, n.cl.includes('peq') ? chance(0.15) : chance(0.1));
        if (hooks.planejarAcao) { const r = hooks.planejarAcao(v, n, i, quem); if (r === false) continue; if (r === true) { planejouAgora = true; if (donos && quem) { if (PEGA.has(v.inf)) donos[n.s] = quem; else if (SOLTA.has(v.inf)) delete donos[n.s]; } } }
      }
      const pl = i ? i.pl : (n.cl.includes('peq') ? chance(0.15) : chance(0.1));
      const obj = sn(n, { def: chance(0.75), pl, i });
      const verbo = conj(v.inf, tempo) + (v.meio ? ' ' + v.meio : '');
      const planejada = plano || planejouAgora;
      if (!planejada) {
        if (donos && quem) { const antes = donos[n.s]; if (PEGA.has(v.inf)) donos[n.s] = quem; else if (SOLTA.has(v.inf)) delete donos[n.s]; MUNDO.W?.registrarDesfazer?.(() => { if (antes === undefined) delete donos[n.s]; else donos[n.s] = antes; }); }
        if (i && MUNDO.W) MUNDO.W.efeitoVerbo(v.inf, i, quem);
      }
      const resto = v.restos ? um(v.restos, 'resto' + v.inf) : v.resto;
      return { texto: `${v.se ? 'se ' : ''}${verbo} ${obj}${resto ? ' ' + resto : ''}`, nome: n, verbo: v.inf, partes: { inf: v.inf, meio: v.meio, se: v.se, obj, resto } };
    }
    return null;
  }
  function gesto(tempo = 'pp') { const g = um(GESTOS, 'gesto' + tempo); return `${conj(g.inf, tempo)} ${g.resto}`.trim(); }
  /** Ambiente como sujeito: "o bambu estalou" / "as cigarras cantavam". */
  function ambiente(amb, tempo = 'pp') {
    for (let k = 0; k < 8; k++) {
      const a = um(AMBIENTE, 'amb' + tempo);
      const cand = nomesDe(amb).filter((n) => a.quem.includes(n.s) && (!MUNDO.W || MUNDO.W.exp?.semComportamentos || MUNDO.W.ambientePode(n, a.inf)));
      if (!cand.length) continue;
      const n = um(cand, 'ambn' + a.inf);
      const i = I(n, chance(0.3)); const pl = i ? i.pl : chance(0.3);
      const t = tempo === 'pp' ? (pl ? 'ppl' : 'pp') : (pl ? 'impl' : 'imp');
      const extra = chance(0.4) ? ' ' + um(onde(amb), 'onde') : '';
      return `${sn(n, { pl, adj: 0.25, i })} ${conj(a.inf, t)}${extra}`;
    }
    return null;
  }
  function som(amb) {
    for (let k = 0; k < 8; k++) {
      const s = um(SONS, 'som');
      const fontes = nomesDe(amb).filter((n) => s.fontes.includes(n.s));
      if (!fontes.length) continue;
      const f = um(fontes, 'somf' + s.s);
      const fi = I(f, chance(0.3)); const pl = fi ? fi.pl : chance(0.3);
      return `${s.g === 'f' ? 'a' : 'o'} ${s.s} de ${art(f, pl)} ${pl ? f.p : f.s}`;
    }
    return null;
  }
  function cheiro(amb) { const base = amb.flatMap((a) => CHEIRO_AMB[a] || []); const l = base.length ? base : CHEIROS; const a = um(l, 'ch'); let b = um(l, 'ch'); if (b === a) b = um(CHEIROS, 'ch2'); const h = um(['cheiro', 'cheiro', 'odor', 'aroma'], 'chh'); return chance(0.5) ? `${h} de ${a}` : `${h} de ${a} e ${b}`; }
  function luz(amb) {
    const l = um(LUZES, 'luz');
    // luz apagada não ilumina; de dia, a luz vem de fora e cai sobre as coisas fixas do lugar
    const W = MUNDO.W, dia = W && W.sit.hora !== 'noite';
    const fontes = nomesDe(amb, dia ? ['ilum', 'luz', 'agua', 'fixo'] : ['ilum', 'luz', 'agua']).filter((f) => !(W && f.cl.includes('luz') && !W.acesa(W.espiar(f) || {})));
    const f = fontes.length ? um(fontes, 'luzf' + l.s) : null;
    if (!f) return null; const fi = I(f, false); const pl = fi ? fi.pl : false;
    return `${l.g === 'f' ? 'a' : 'o'} ${l.s} ${f.cl.includes('luz') ? 'de' : 'sobre'} ${art(f, pl)} ${pl ? f.p : f.s}`;
  }

  // ── frases de descrição do lugar (5 sentidos), com moldes variados
  // v4.60 · BUG-025: foco = { so: 'luz' | 'som' | 'objeto', n } restringe os moldes ao detalhe que a finalidade pede
  function descrever(amb, ctx, foco = null) {
    const s = som(amb), c = cheiro(amb), l = luz(amb), a = ambiente(amb, 'imp'), a2 = ambiente(amb, 'pp');
    // v2.6 · 4.3: o fim da frase concorda com o gênero da luz ("o reflexo ficou mais fraco", não "mais fraca")
    const cl = (t) => (l && /^o /.test(l) ? t.replace(/\bfraca\b/g, 'fraco').replace(/\bvelha\b/g, 'velho') : t);
    const moldes = [
      () => s && `Dava para ouvir ${s} ${um(onde(amb), 'onde')}.`,
      () => s && a && l && `${cap1(s)} vinha ${um(onde(amb), 'onde')}; ${a}, e ${l} ${cl(um(PECAS.lfim2, 'lfim2'))}.`,
      () => a && `Tudo parecia parado, a não ser por um detalhe: ${a} ${um(onde(amb), 'onde')}, ${um(PECAS.det, 'det')}.`,
      () => c && s && `O ${c} se misturava ${contrair('a ' + s)}, e ${um(['por um instante aquilo pareceu', 'por um segundo aquilo lembrou', 'sem motivo nenhum aquilo lembrou'], 'pip')} ${um(PECAS.par, 'par')}.`,
      () => s && `${cap1(s)} ${um(['chegava de longe', 'vinha de longe', 'soava ao longe', 'chegava abafado', 'vinha de algum lugar'], 'cdl')}, ${um(PECAS.sfim, 'sfim')}.`,
      () => s && a && `${um(['Em algum lugar', 'Não muito longe', 'Num canto qualquer', 'Por perto'], 'eal')}, ${a}, e ${s} ${um(PECAS.resp, 'resp')}.`,
      () => `Havia no ar um ${c}.`,
      () => `O ${c} ${um(PECAS.chfim, 'chfim')}.`,
      () => l && `${cap1(l)} ${cl(um(PECAS.lfim, 'lfim'))}.`,
      () => a && `${cap1(a)}.`,
      () => a2 && l && `${cap1(a2)}, e ${l} ${cl(um(PECAS.lmud, 'lmud'))}.`,
      () => a && `Lá fora, ${a}; ${um(PECAS.amfim, 'amfim')}.`,
      () => { const n = um(nomesDe(amb, ['fixo', 'nat']), 'desc'); if (!n) return null; const i = I(n, false); const pl = i ? i.pl : false; return `${cap1(sn(n, { adj: 1, i }))} ${pl ? um(PECAS.dfimPl, 'dfimPl') : um(PECAS.dfim, 'dfim')}.`; },
    ];
    if (foco?.so === 'objeto' && foco.n) { const n = foco.n, i = I(n, false), pl = i ? i.pl : false; return tentarMoldes([() => `${cap1(sn(n, { adj: 1, i }))} ${pl ? um(PECAS.dfimPl, 'dfimPl') : um(PECAS.dfim, 'dfim')}.`, () => `${um(['Os olhos pararam', 'O olhar parou', 'A atenção ficou presa'], 'parou')} ${contrair('em ' + sn(n, { adj: 0, i }))}, ${um(['como se aquilo tivesse algo a dizer', 'sem um motivo claro', 'por mais tempo do que devia', 'quase sem querer'], 'parouFim')}.`], 'descObj', ctx); }
    if (foco?.so === 'luz') return tentarMoldes([moldes[1], moldes[8], moldes[10]], 'descLuz', ctx);
    if (foco?.so === 'som') return tentarMoldes([moldes[0], moldes[4], moldes[5]], 'descSom', ctx);
    return tentarMoldes(moldes, 'desc', ctx);
  }

  // ── ação de alguém (sujeito vem pronto: nome, pronome ou vazio)
  // v4.65 · BUG-035: a ação sai da gramática composicional (sintaxe.js): o sujeito é um SN ou pronome com traços, o
  // predicado é um SV montado do verbo, do objeto e da regência, e a frase é coordenação, subordinação (temporal,
  // simultânea), reduzida de gerúndio ou perífrase com auxiliar — a estrutura decide a ordem, a elipse do sujeito, a
  // conjugação e as contrações. Só as frases curtas fixas ("Silêncio.") continuam como molde. A construção usada fica
  // em ultimaConstrucao() para a frase registrar (f.sintaxe).
  let ULTIMA_CONSTRUCAO = null;
  const sujeitoSX = (su) => (/^(ele|ela)$/i.test(su) ? SX.PRON(3, { g: /^ela$/i.test(su) ? 'f' : 'm' }) : SX.SN({ nucleo: su, proprio: true }));
  const svSX = (x, tempo = 'perfeito', extra = {}) => {
    const pt = x.partes; let obj = pt.obj, meio = pt.meio || '';
    const mp = /^(?:(.*?)\s+)?(de|em|a|por|para|com)$/.exec(meio); if (mp) { obj = contrairPrep(mp[2], obj); meio = mp[1] || ''; }
    // o clítico vem do léxico da prosa (verbo marcado com "se"), não do frame genérico: "sentou no degrau" continua como está
    return SX.sv({ lema: pt.se ? pt.inf + '-se' : pt.inf, pronominal: false, tempo, compl: { obj: [meio, obj].filter(Boolean).join(' ') }, adjuntos: [pt.resto, ...(extra.adjuntos || [])].filter(Boolean), aux: extra.aux || null, adv: extra.adv || null });
  };
  const svGesto = (g) => { const se = g.inf === 'se'; const [lema, ...r] = se ? g.resto.split(' ') : [g.inf, ...g.resto.split(' ')]; return SX.sv({ lema: se ? lema + '-se' : lema, pronominal: false, adjuntos: [r.join(' ')].filter(Boolean) }); };
  const svFixo = (lema, adjunto) => SX.sv({ lema, pronominal: false, adjuntos: [adjunto] });
  function agir(S, amb, ctx, opts = {}) {
    ULTIMA_CONSTRUCAO = null;
    const pr = ctx?.props;
    const v1 = vp(amb, 'pp', opts.classes, pr), v2 = vp(amb, 'pp', opts.classes, pr), g = vp(amb, 'ger', opts.classes, pr);
    const ge = um(GESTOS, 'gestopp'), geG = um(GESTOS, 'gestoger');
    const a = ambiente(amb, 'imp'), a2 = ambiente(amb, 'pp');
    const su = S || 'ele';
    const sj = sujeitoSX(su);
    const O = (x, extra) => SX.ORACAO({ sujeito: sj, sv: svSX(x, 'perfeito', extra) });
    const Oe = (sv, antes = '') => SX.ORACAO({ sujeito: sj, sv, antes }); // mesma pessoa, para a elipse na coordenação
    const ger = (x) => SX.reduzidaGerundio(svSX(x));
    const gerGesto = () => SX.reduzidaGerundio(svGesto(geG));
    const fim = (t) => cap1(t.replace(/\.?$/, '.'));
    const SXm = (nome, f) => () => { const t = f(); if (t) ULTIMA_CONSTRUCAO = nome; return t; };
    const MOLDE = (f) => () => { const t = f(); if (t) ULTIMA_CONSTRUCAO = null; return t; };
    const moldes = [
      SXm('oração simples', () => v1 && fim(O(v1).texto())),
      SXm('oração + adjunto de modo', () => v1 && fim(O(v1, { adjuntos: [um(MODO, 'modo')] }).texto())),
      SXm('coordenação aditiva com elipse', () => v1 && v2 && v1.nome !== v2.nome && SX.coordenar([O(v1), Oe(svSX(v2), 'depois')])),
      SXm('oração + reduzida de gerúndio', () => v1 && g && v1.nome !== g.nome && fim(`${O(v1).texto()}, ${ger(g)}`)),
      SXm('subordinada simultânea anteposta', () => v1 && a && SX.subordinar(O(v1), SX.oracaoPronta(a, 'imperfeito'), 'simultanea', { antes: true })),
      SXm('subordinada temporal anteposta', () => v1 && a2 && SX.subordinar(SX.oracaoPronta(a2), O(v1), 'temporal', { antes: true })),
      SXm('oração + adjunto anteposto', () => v1 && fim(SX.ORACAO({ sujeito: sj, sv: svSX(v1), antes: um(PECAS.abA, 'abA') + ',' }).texto())),
      SXm('coordenação ternária com elipse', () => v1 && SX.coordenar([Oe(svGesto(ge)), O(v1), Oe(svFixo('ficar', um(PECAS.fic, 'fic')))])),
      SXm('perífrase interrompida (adversativa)', () => v1 && a2 && `${SX.semPonto(SX.coordenar([SX.ORACAO({ sujeito: sj, sv: svSX(v1, 'imperfeito', { aux: 'ir' }) }), SX.oracaoPronta(a2)], 'mas'))}; ${um(['desistiu', 'mudou de ideia', 'esqueceu o que fazia', 'deixou para depois', 'achou melhor não', 'ficou só na intenção', 'riu da própria ideia'], 'mas2')}.`),
      MOLDE(() => g && `${cap1(gerGesto())}, ${su} ${um(PECAS.esp, 'esp')}.`),
      SXm('oração + comparativa', () => v1 && fim(O(v1, { adjuntos: ['como quem ' + um(PECAS.cq, 'cq')] }).texto())),
      SXm('oração simples (gesto)', () => fim(Oe(svGesto(ge)).texto())),
      MOLDE(() => `${um([/^ela$/i.test(su) ? 'Ela esperou.' : 'Ele esperou.', 'Nada aconteceu.', 'Silêncio.', 'Ninguém veio.', 'Só isso.', 'Ainda não.', 'Quase.', 'Bom.', 'Pronto.', 'Paciência.'], 'curto')}`),
      MOLDE(() => `${cap1(su)} ${um(['riu', 'suspirou', 'esperou', 'parou', 'piscou', 'hesitou', 'se calou', 'desistiu', 'insistiu', 'recomeçou'], 'curto2')}.`),
      SXm('adjunto + oração + reduzida + coordenada', () => { if (!(v1 && g && a && v1.nome !== g.nome)) return null; const ab = um(SUB_TEMPO, 'sub'); const o = SX.ORACAO({ sujeito: sj, sv: svSX(v1), antes: ab + ',' }).texto(); return fim(`${o}, ${ger(g)}, e ${um(['por um momento', 'por um segundo', 'de repente', 'logo em seguida'], 'pum')} ${a}`); }),
      SXm('coordenação + subordinada simultânea', () => v1 && a2 && fim(`${SX.semPonto(SX.coordenar([O(v1), Oe(svFixo('ficar', um(ESTADOS, 'est')))]))}, enquanto ${a2.replace(/^(\S+ \S+)/, '$1')} ${um(onde(amb), 'onde')}`)),
      SXm('coordenação com reduzida intercalada', () => { if (!(v1 && v2 && g && v1.nome !== v2.nome)) return null; const o2 = Oe(svSX(v2), 'depois').texto({ oculto: true }); const o3 = Oe(svFixo('ficar', um(ESTADOS, 'est'))); return fim(`${O(v1).texto()}, ${o2} e, ${ger(g)}, ${o3.texto({ oculto: true })}`); }),
      SXm('coordenação adversativa', () => v1 && SX.coordenar([O(v1), SX.oracaoPronta(`a cabeça estava em outro lugar, ${um(PECAS.cab, 'cab')}`)], 'mas')),
      SXm('adjunto + coordenada com advérbio', () => { if (!(v1 && a)) return null; const pm = um(PECAS.porMomento, 'pm'); const o = SX.ORACAO({ sujeito: sj, sv: svSX(v1, 'perfeito', { adv: 'só', adjuntos: [um(MODO, 'modo')] }) }).texto(); return fim(`${pm}, ${a}, e ${o}, ${um(PECAS.comoSe, 'cs')}`); }),
      SXm('reduzida de gerúndio anteposta + coordenação', () => g && v1 && g.nome !== v1.nome && `${cap1(ger(g))}, ${O(v1).texto()} e ${um(PECAS.resto, 'resto')}.`),
    ];
    const t = tentarMoldes(moldes, 'agir', ctx, opts.semMolde);
    if (!t) ULTIMA_CONSTRUCAO = null;
    return t;
  }
  const ultimaConstrucao = () => ULTIMA_CONSTRUCAO;
  /** v4.65: "Nome + SV" pela gramática (roteiro de cena, figurantes). */
  function oracaoDe(su, x) { if (!x?.partes) return null; ULTIMA_CONSTRUCAO = 'oração simples'; return cap1(SX.ORACAO({ sujeito: sujeitoSX(su), sv: svSX(x) }).texto()) + '.'; }
  const infDe = (v) => v.texto.replace(/^(se )?(\S+)/, (m, se, verbo) => (se || '') + (VERBOS.find((x) => conj(x.inf, 'pp') === verbo)?.inf || verbo));

  // ── pensamento (livre indireto, lembrança, pergunta)
  function pensar(S, tema, ctx) {
    const as = ASSUNTOS[tema] || ASSUNTOS.futuro;
    const [g, n, preds] = ctx?.topicoObj || (ctx?.topico && (ASSUNTOS[ctx.topico[0]] || []).find((x) => x[1] === ctx.topico[1])) || um(as, 'ass' + tema);
    const o = `${g === 'f' ? 'a' : 'o'} ${n}`;
    const pr = um(preds, 'pred' + n);
    const va = um(VIDA_ANTERIOR.acoes, 'va'); let vq = um(VIDA_ANTERIOR.quando, 'vq'); if (/domingo|todo dia|todo mês|cinco minutos/.test(va) && /domingo|todo dia|segunda|fim do mês/.test(vq)) vq = 'naquela outra cidade';
    const su = S || 'ele';
    const moldes = [
      () => `${cap1(o)} ${pr}, ${um(PECAS.pdir, 'pdir')}.`,
      () => `${cap1(su)} pensou ${contrair('em ' + o)} e, por um instante, esqueceu onde estava.`,
      () => `Na outra vida, ele costumava ${va} ${vq}; aqui, ${o} ${pr}.`,
      () => `Antes, a vida era ${va} ${vq}. Agora havia ${o}, e ${o} ${pr}.`,
      () => `${um(PECAS.aval, 'aval')}: ${o} ${pr}, e ninguém ${um(PECAS.nin, 'nin')}.`,
      () => `${cap1(su)} se perguntou por quanto tempo ainda seria assim, se ${o} ${pr}.`,
      () => (hooks.humor ? hooks.humor() >= -0.1 : true) && `${cap1(su)} ${um(['se lembrou de', 'lembrou de repente de', 'voltou a pensar em'], 'slde')} ${va} ${vq} e ${um(PECAS.quaseRiu, 'qr')}.`,
      // o sentimento citado é o que o personagem sente agora (afeto.js); sem emoção viva, a frase não é usada
      () => { const se = hooks.sentimento ? hooks.sentimento() : um(PECAS.sentimento, 'sent'); return se && se !== 'medo' && `Não era medo. Era outra coisa, mais parecida com ${se}, e tinha a ver com ${o}.`; },
      () => `${cap1(su)} ${um(['tentou não pensar', 'fez força para não pensar', 'procurou não pensar'], 'tnp')} ${contrair('em ' + o)}; ${um(PECAS.conseguiu, 'cons')}, porque ${o} ${pr}.`,
      () => `Talvez ${o} ${pr}. ${um(PECAS.talvezFim, 'tf')}`,
      () => { const co = hooks.corpo ? hooks.corpo() : um(PECAS.corpo, 'corpo'); return co && `${cap1(su)} sentiu ${co} ${um(['ao lembrar que', 'só de pensar que', 'quando lembrou que', 'ao se dar conta de que'], 'alq')} ${o} ${pr}.`; },
      () => `Quando era adulto, em outro corpo, ${su} ${um(PECAS.adulto, 'adulto')}; agora tinha cinco palmos de altura e ${o} ${pr}.`,
    ];
    return tentarMoldes(moldes, 'pensar', ctx);
  }

  // ── fala: abertura da voz + núcleo (sobre o assunto em curso) + fecho
  function fala(voz, tema, ctx, ato = 'comentar') {
    const V = VOZ[voz] || VOZ.seco;
    const as = ASSUNTOS[tema] || ASSUNTOS.amizade;
    const top = ctx?.topicoObj || (ctx?.topico && (ASSUNTOS[ctx.topico[0]] || []).find((x) => x[1] === ctx.topico[1]));
    const [g, n, preds] = top || um(as, 'fass' + tema);
    const o = `${g === 'f' ? 'a' : 'o'} ${n}`;
    const ele = g === 'f' ? 'ela' : 'ele';
    const pr = um(preds, 'fpred' + n);
    let pr2 = um(preds, 'fpred' + n); if (pr2 === pr) pr2 = um(preds, 'fpred' + n);
    const resolvido = g === 'f' ? 'resolvida' : 'resolvido';
    const pf = (k) => um(PREFIXOS[k], 'pf' + k);
    const nucleos = {
      comentar: [() => `${cap1(o)} ${pr}.`, () => `${pf('comentar')} ${o} ${pr}.`, () => `${pf('comentar')} ${o} ${pr}.`, () => `Sabe ${o}? ${cap1(pr)}.`],
      perguntar: [() => `${pf('perguntar')} ${o} ${pr}?`, () => `${pf('perguntar')} ${o} ${pr}?`, () => `E ${o}?`, () => `O que você sabe ${contrair('de ' + o)}?`],
      provocar: [() => `${pf('provocar')} ${o} ${pr}?`.replace(/^(Todo mundo já sabe que|Engraçado como|Até as paredes sabem que|Você é o último a perceber que)(.*)\?$/, '$1$2.')],
      avisar: [() => `${pf('avisar')} ${o} ${pr}.`, () => `${pf('avisar')} ${o} ${pr}.`],
      recusar: [() => `Não. Sei que ${ele} ${pr}, mas a resposta é não.`, () => `Nem pensar. ${cap1(o)} ${pr}, e isso não muda nada.`, () => `Hoje não. ${cap1(o)} ${pr}.`, () => `Pode esquecer. ${cap1(o)} ${pr}, eu sei, e mesmo assim não.`],
      prometer: [() => `Deixa ${o} comigo.`, () => `Eu resolvo ${o}, prometo.`, () => `Até amanhã ${o} está ${resolvido}.`, () => `Pode confiar: ${o} não vai ser problema.`, () => `Prometo cuidar ${contrair('de ' + o)} antes do jantar.`],
      responder: [() => `${pf('responder')} ${ele} ${pr2}.`, () => `${pf('responder')} ${ele} ${pr2}.`, () => `${pf('responder')} ${o} ${pr2}.`],
    };
    const lst = nucleos[ato] || nucleos.comentar;
    const comAbertura = !['responder', 'recusar'].includes(ato);
    const segundo = { comentar: 'perguntar', perguntar: 'comentar', provocar: 'comentar', avisar: 'comentar', responder: 'perguntar', recusar: 'avisar', prometer: 'comentar' }[ato];
    const moldes = lst.map((f) => () => {
      let nu = f(); if (!nu) return null;
      // fala com duas partes (afirma e pergunta, responde e devolve) — falas de gente têm fôlego
      if (segundo && chance(0)) { const g2 = (nucleos[segundo] || [])[Math.floor(rnd() * (nucleos[segundo] || []).length)]; const n2 = g2 && g2(); if (n2 && n2 !== nu) nu = `${nu} ${n2}`; }
      // vocativo no fim: "…, Shoko?"
      if (ctx?.com && chance(0.3)) nu = nu.replace(/([.?!])$/, `, ${ctx.com}$1`);
      const ab = comAbertura && chance(0.4) ? um(V.ab, 'ab' + voz) : '';
      let t = ab ? `${ab}, ${nu.charAt(0).toLowerCase()}${nu.slice(1)}` : nu;
      if (!/\?$/.test(t) && chance(0.25)) { const fe = um(V.fe, 'fe' + voz); t = /^\p{Ll}/u.test(fe) ? t.replace(/\.$/, ', ' + fe) : t + ' ' + fe; }
      return t;
    });
    return tentarMoldes(moldes, 'fala' + ato, ctx, true);
  }
  /** Escolhe um assunto para uma troca de falas (fica fixo por algumas réplicas). */
  function assunto(tema) { const [g, n] = um(ASSUNTOS[tema] || ASSUNTOS.amizade, 'topico' + tema); return [tema in ASSUNTOS ? tema : 'amizade', n, g]; }

  // escolhe moldes em ordem embaralhada; devolve o primeiro texto que a checagem do contexto aceitar
  function tentarMoldes(moldes, chave, ctx, cru = false) {
    const idx = moldes.map((_, i) => i);
    for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    // dá preferência ao tamanho que falta para o ritmo humano
    for (const i of idx) {
      const t = moldes[i]();
      if (!t) continue;
      const pronto = cru ? t : contrair(t);
      if (!ctx?.aceita || ctx.aceita(pronto)) return pronto;
    }
    return null;
  }

  return exporEstado({ instancia: I, sn, vp, gesto, ambiente, som, cheiro, luz, descrever, agir, ultimaConstrucao, oracaoDe, pensar, fala, assunto, nomesDe, achar, definirPosse, definirMundo }, { POSSE, MUNDO }, {});
}
function onde(amb) { return amb.some((a) => ['casa', 'escola', 'ruina'].includes(a)) ? ONDE_DENTRO : ONDE_FORA; }
const cap1 = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
