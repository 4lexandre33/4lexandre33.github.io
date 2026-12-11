/**
 * Listas de palavras usadas pelas heurísticas (português do Brasil).
 * Tudo em minúsculas e sem variação de acento onde isso importa pouco.
 * Para ampliar: acrescente palavras aqui; os detectores leem estes conjuntos.
 */
import { u } from './re.js';

const set = (s) => new Set(s.trim().split(/\s+/));

export const ABREVIACOES = set(`
  sr sra srta dr dra prof profa sto sta av pág pag cap vol etc ex obs nº n
  mr mrs ms st jr
`);

export const PRONOMES_1P = set('eu me mim comigo meu minha meus minhas nós nos conosco nosso nossa nossos nossas');
export const PRONOMES_3P = set('ele ela eles elas dele dela deles delas');

/** Verbos de percepção: marcam QUEM está vendo (focalizar). */
export const PERCEPCAO = set(`
  viu vira via viam olhou olhava olhavam observou observava notou notava reparou reparava
  encarou encarava avistou avistava ouviu ouvia escutou escutava cheirou sentiu sentia
  percebeu percebia vislumbrou fitou fitava mirou espiou espiava assistiu contemplou contemplava
  enxergou enxergava distinguiu flagrou testemunhou acompanhou
  vi olhei notei ouvi escutei percebi reparei encarei avistei senti observei vejo olho
`);

/** Verbos de mente: pensamento, memória, emoção (interiorizar). */
export const MENTE = set(`
  pensou pensava pensavam imaginou imaginava lembrou lembrava recordou recordava esqueceu
  sabia soube achou achava acreditou acreditava duvidou duvidava temeu temia desejou desejava
  queria quis odiava odiou amava amou sentiu sentia perguntou-se indagou-se questionou-se
  refletiu refletia ponderou ponderava considerou considerava decidiu decidia supôs supunha
  suspeitou suspeitava compreendeu compreendia entendeu entendia
  sonhou sonhava torcia torceu receava receou ansiava estranhou estranhava
  pensei pensava lembrei lembro recordei imaginei sei sabia soube achei acho quis queria
  esperava esperei temia temi desejei duvidei acreditei senti sentia decidi entendi
`);

export const EMOCOES = set(`
  raiva medo saudade culpa vergonha alívio angústia tristeza alegria ódio amor inveja ciúme
  ciúmes ansiedade pânico pavor ternura desejo frustração orgulho solidão nostalgia dor
  esperança desespero remorso tédio irritação euforia
`);

/** Verbos de fala (atribuição de diálogo → representar). */
export const FALA = set(`
  disse dizia falou falava respondeu respondia perguntou perguntava gritou gritava sussurrou
  sussurrava murmurou murmurava resmungou exclamou retrucou rebateu completou continuou
  insistiu explicou admitiu confessou provocou zombou riu suspirou chamou ordenou pediu
  implorou comentou acrescentou interrompeu
  falei respondi perguntei gritei sussurrei murmurei
`);

/** Verbos de estado (descrever, no imperfeito). */
export const ESTADO = set(`
  era eram estava estavam havia haviam tinha tinham parecia pareciam ficava ficavam
  permanecia permaneciam jazia jaziam pendia pendiam brilhava brilhavam cobria cobriam
  cercava cercavam erguia-se estendia-se espalhava-se pairava pairavam
`);

/** Perfeito irregular comum (representar). */
export const PERFEITO_IRREGULAR = set(`
  foi foram fez fizeram disse disseram viu viram veio vieram pôs puseram quis quiseram
  teve tiveram deu deram soube souberam trouxe trouxeram esteve estiveram houve pôde puderam
  saiu saíram caiu caíram
`);

export const IMPERFEITO_IRREGULAR = set('era eram tinha tinham havia haviam estava estavam ia iam punha punham vinha vinham');

/** Palavras que terminam como verbo mas não são (falsos positivos das terminações). */
export const NAO_VERBO = set(`
  dia dias via tia família famílias gia magia energia alegria agonia companhia academia
  sabedoria história histórias memória memórias glória vitória maioria teoria categoria
  harmonia ironia fantasia poesia melodia ia mia pia guia frio rio tio fio desafio navio
  meu eu seu céu chapéu véu ou sou estou vou dou nou bambu
  lava cava trava nava ava diva para cara clara rara vara ira mera era fera esfera atmosfera
  agora hora fora embora ora senhora aurora
  ouro couro louro tesouro
  nada cada pouco tudo muito todo olhos braços mãos lado passado
`);

/** Sinais de exposição: passado anterior, explicação, generalização. */
export const EXPOSICAO = [
  u(/\b(desde|anos atrás|há anos|naquela época|na época|antigamente|outrora|costumava|costumavam)\b/i),
  u(/\b(porque|pois|afinal|já que|uma vez que|por isso|por causa d[eao]s?)\b/i),
  u(/\b(funcionava|funciona|significava|significa|permitia|permite|consistia|consiste|chamava-se|chamado|conhecido como|era capaz de)\b/i),
  u(/\b(sempre|nunca|geralmente|normalmente|todos sabiam|como todos|ninguém)\b/i),
  u(/\b(segundo|de acordo com|conforme) (o |a |os |as )?[\wÀ-ÿ]+/i),
  u(/\b(tinha|havia|tinham|haviam)\s+\w+(ado|ido|ada|ida|ados|idos|to|ita|eito|osto)\b/i),
];

/** Marcas de estrutura: transições de tempo, lugar e cena. */
export const ESTRUTURA_INICIO = [
  u(/^([\wÀ-ÿ]+\s+)?(dias?|semanas?|meses|anos?|horas?|minutos?|segundos?|noites?)\s+(depois|antes|mais tarde|atrás)\b/i),
  u(/^(no dia seguinte|na manhã seguinte|naquela (noite|manhã|tarde)|enquanto isso|ao mesmo tempo|mais tarde|horas depois|dias depois|anos antes|anos depois|tempos depois|meses depois|logo depois|antes disso|depois disso|de volta a|em outro lugar|do outro lado|no presente|no passado)\b/i),
  u(/^(primeiro|em seguida|por fim|finalmente|então|assim que|quando)\b/i),
];

export const QUEBRA_CENA = /^\s*([*~#\-=_•◇◆○●♦✦★☆+]\s*){3,}\s*$|^\s*[◇◆♦✦★☆❖]+\s*$/;

export const TITULO = u(/^\s*(?:(?:cap[íi]tulo|chapter|parte|pr[óo]logo|ep[íi]logo|interl[úu]dio)\b|(?:arco|livro|ato|volume|temporada|saga)\s+(?:[ivxlc]+|\d+|um|dois|tr[êe]s)\b).{0,60}$/i);

/** Marcadores de ponto de vista comuns em fanfic: "POV Megumi", "Megumi's POV", "~ Gojo ~". */
export const POV_CABECALHO = [
  /^\s*(?:pov|p\.o\.v\.?|ponto de vista)\s*[:\-–—]?\s*(?:d[eoa]\s+)?([A-ZÀ-Ý][\wÀ-ÿ'-]+(?:\s+[A-ZÀ-Ý][\wÀ-ÿ'-]+)?)\s*$/i,
  /^\s*([A-ZÀ-Ý][\wÀ-ÿ'-]+(?:\s+[A-ZÀ-Ý][\wÀ-ÿ'-]+)?)(?:'s)?\s*(?:pov|p\.o\.v\.?)\s*$/i,
  /^\s*[~\-–—=*]+\s*([A-ZÀ-Ý][\wÀ-ÿ'-]+(?:\s+[A-ZÀ-Ý][\wÀ-ÿ'-]+)?)\s*[~\-–—=*]+\s*$/,
];

/** Narrador falando de si, do leitor ou da própria história (enunciar). */
export const ENUNCIACAO = [
  u(/\b(caro leitor|cara leitora|leitor|leitora|leitores)\b/i),
  u(/\b(esta história|essa história|vou contar|conto isso|deixe-me|deixa eu|como eu disse|como já disse|confesso|admito|devo dizer|preciso dizer|não sei dizer|lembro (bem|que|de)|até hoje)\b/i),
  u(/\b(você|vocês)\s+(deve|pode|já|talvez|precisa|vai)\b/i),
];

/** Juízo de valor (avaliar). */
export const AVALIATIVOS = set(`
  felizmente infelizmente obviamente evidentemente claramente certamente naturalmente
  lamentavelmente estupidamente tolamente sabiamente ingenuamente absurdamente ridiculamente
  ridículo ridícula absurdo absurda terrível terríveis horrível horríveis maravilhoso maravilhosa
  cruel cruéis idiota idiotas patético patética lindo linda belo bela feio feia perfeito perfeita
  estúpido estúpida injusto injusta justo justa trágico trágica ingênuo ingênua tolo tola
  inútil inúteis genial brilhante medíocre mesquinho mesquinha nobre covarde corajoso corajosa
  típico típica irônico irônica inacreditável lamentável vergonhoso vergonhosa digno digna
  pobre coitado coitada infeliz miserável sublime grotesco grotesca
`);

export const MODALIZADORES = u(/\b(talvez|provavelmente|sem dúvida|com certeza|é claro|claro que|de fato|na verdade|aparentemente|supostamente|quem diria|pelo visto)\b/i);

/** Sensorial e espacial (descrever). */
export const SENSORIAL = set(`
  luz luzes sombra sombras cor cores cheiro cheiros aroma odor som sons ruído silêncio brilho
  frio calor vento chuva neve névoa poeira céu chão parede paredes janela janelas porta teto
  pele cabelo cabelos olhos rosto voz textura sabor gosto vermelho vermelha azul verde preto
  preta branco branca cinza dourado dourada prateado prateada escuro escura claro clara
  enorme pequeno pequena alto alta largo larga estreito estreita úmido úmida seco seca
  macio macia áspero áspera quente gelado gelada morno morna
`);

export const ESPACIAL = u(/\b(sobre|sob|entre|diante d[eoa]s?|atrás d[eoa]s?|ao lado d[eoa]s?|em frente|acima|abaixo|ao redor|à esquerda|à direita|no alto|no fundo|ao longe|perto d[eoa]s?|longe d[eoa]s?)\b/i);

/** Dêiticos de presente que, com verbo no passado, sinalizam indireto livre. */
export const DEITICOS = u(/\b(agora|aqui|hoje|amanhã|ontem|neste momento|já não|ainda)\b/i);

export const INTERJEICOES = u(/^(droga|merda|ah|oh|ei|nossa|caramba|maldição|tch|tsc|hm+|hum|uau|céus|deus|claro|ótimo|perfeito|típico|sério)\b/i);

export const STOPWORDS_NOMES = set(`
  Bom Silêncio Paciência Quase Talvez Antes Agora Durante Enquanto Desistir Aja Tenho Pense Pensa Errar Fica Fico Dessa Desta Chato Chata Olhos Ruga Nossa Precisava Nem Frestas Faixas Dá Tá Obrigado Obrigada Valeu Sombras Ninguém Garoto Fique Pode Fala Lembre Cuidado Mesmo Todo Engraçado Imagina Vai Respira Pensa Escute Escuta Olha Havia Dava Veja Espera Calma Relaxa Atenção Sério Valeu Perdão Jovem Desde Acontece Postura Errar Força Passo Tenta Quanto Precisa Impressionante Alguém Venha Seria Toda Há
  O A Os As Um Uma Uns Umas E Mas Porém Então Quando Enquanto Depois Antes Ele Ela Eles Elas
  Eu Você Nós Não Sim Se Que Quem Onde Como Por Para Com Sem Sobre No Na Nos Nas Do Da Dos
  Das Ao Aos À Às Em Este Esta Esse Essa Aquele Aquela Isso Isto Aquilo Mais Menos Muito
  Tudo Nada Nunca Sempre Ainda Já Agora Aqui Ali Lá Talvez Claro Droga Ah Oh Ei Hm Hum
  Capítulo Parte Prólogo Epílogo POV Senhor Senhora Sr Sra Dr Dra Deus Céus Nossa Meu Minha
  Seu Sua Seus Suas Nosso Nossa Cada Todo Toda Todos Todas Outro Outra Primeiro Primeira
  Também Só Apenas Mesmo Assim Logo Afinal Porque Pois Desde Até Três Dois Duas Quatro
  Cinco Seis Sete Oito Nove Dez Naquela Naquele Naquilo Dias Anos Horas Meses Semanas
`);
