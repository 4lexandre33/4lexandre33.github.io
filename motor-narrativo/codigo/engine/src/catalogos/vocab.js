/**
 * Vocabulário curado dos catálogos (Parte 24, C4–C7). Escrito para o motor: palavras comuns, com gênero e número,
 * escolhidas para que qualquer combinação soe plausível. Formato: 'palavra|g' (m/f) ou 'palavra|g|p' (plural).
 * O léxico grande entra só onde é limpo (nomes de emoção e gesto, em palavras.json).
 */
const L = (s) => s.trim().split(/\s*;\s*/).filter(Boolean).map((x) => { const [w, g, n] = x.split('|'); return { w, g: g || 'm', p: n === 'p' }; });

export const VOCAB = {
  parente: L(`pai|m; mãe|f; irmão|m; irmã|f; avô|m; avó|f; tio|m; tia|f; primo|m; prima|f; filho|m; filha|f; sobrinho|m; sobrinha|f;
    neto|m; neta|f; padrinho|m; madrinha|f; padrasto|m; madrasta|f; enteado|m; enteada|f; cunhado|m; cunhada|f; sogro|m; sogra|f;
    bisavô|m; bisavó|f; irmão mais velho|m; irmã mais velha|f; irmão caçula|m; irmã caçula|f; meio-irmão|m; meia-irmã|f;
    pai adotivo|m; mãe adotiva|f; noivo|m; noiva|f; marido|m; esposa|f; tio-avô|m; tia-avó|f`),
  laco: L(`mestre|m; mestra|f; amigo de infância|m; amiga de infância|f; discípulo|m; discípula|f; protetor|m; protetora|f;
    companheiro de armas|m; companheira de armas|f; antigo rival|m; antiga rival|f; melhor amigo|m; melhor amiga|f; primeiro amor|m;
    benfeitor|m; benfeitora|f; velho aliado|m; velha aliada|f; antigo mestre|m; parceiro de viagem|m; parceira de viagem|f;
    vizinho de sempre|m; vizinha de sempre|f; colega de turma|m; padrinho de batismo|m; ama de leite|f; tutor|m; tutora|f`),
  posse: L(`espada|f; adaga|f; arco|m; lança|f; escudo|m; armadura|f; elmo|m; anel|m; colar|m; broche|m; pulseira|f; medalhão|m;
    amuleto|m; talismã|m; relógio de bolso|m; bússola|f; mapa|m; diário|m; caderno de anotações|m; carta lacrada|f; livro de orações|m;
    grimório|m; pergaminho|m; chave de ferro|f; cofre|m; caixa de música|f; espelho de prata|m; retrato|m; máscara|f; coroa|f; cetro|m;
    cálice|m; lampião|m; sino|m; flauta|f; violino|m; alaúde|m; tambor|m; cachimbo|m; bengala|f; cajado|m; leque|m; lenço bordado|m;
    manto|m; capa|f; chapéu|m; luvas|f|p; botas|f|p; cinto|m; selo da família|m; sinete|m; estandarte|m; brasão|m; pena de escrever|f;
    tinteiro|m; ábaco|m; balança|f; astrolábio|m; luneta|f; candelabro|m; vaso antigo|m; urna|f; relicário|m; terço|m; rosário|m;
    estatueta|f; boneca de pano|f; cavalo de madeira|m; pião|m; tabuleiro de xadrez|m; baralho|m; dado de osso|m; moeda antiga|f;
    bolsa de moedas|f; colar de pérolas|m; brinco|m; diadema|m; tiara|f; pente de marfim|m; frasco de perfume|m; frasco de veneno|m;
    frasco de remédio|m; caixa de chá|f; garrafa de vinho|f; barco|m; carroça|f; cavalo|m; égua|f; falcão|m; cão de caça|m;
    receita da avó|f; partitura|f; quadro|m; tapeçaria|f; colcha de retalhos|f; manuscrito|m; contrato|m; testamento|m; título de posse|m;
    escritura|f; certidão|f; lista de nomes|f; código cifrado|m; chave do cofre|f; anel de noivado|m; aliança|f; medalha|f; troféu|m;
    sabre|m; machado|m; martelo|m; foice|f; besta|f; punhal|m; mosquete|m; pistola|f; arpão|m; rede de pesca|f; bigorna|f;
    lanterna|f; vela de cera|f; sinete de ouro|m; caixa de cartas|f; álbum de fotografias|m; fotografia|f; mecha de cabelo|f`),
  bem: L(`honra|f; nome|m; título|m; herança|f; terra|f; casa da família|f; posto|m; cargo|m; lugar no conselho|m; liberdade|f;
    reputação|f; fortuna|f; palavra dada|f; confiança do povo|f; direito ao trono|m; comando da tropa|m; oficina do pai|f;
    loja da família|f; fazenda|f; barco da família|m; lugar na escola|m; cadeira de mestre|f; voto|m; licença|f; bênção|f;
    paz da aldeia|f; colheita|f; rebanho|m; ofício|m; saúde|f; memória|f; voz|f; visão|f; juventude|f; tempo|m`),
  lugar: L(`aldeia|f; vila|f; cidade natal|f; capital|f; porto|m; fortaleza|f; castelo|m; templo|m; santuário|m; mosteiro|m;
    biblioteca|f; arquivo|m; mercado|m; taverna|f; estalagem|f; ponte|f; farol|m; mina|f; floresta|f; pântano|m; deserto|m;
    montanha|f; vale|m; ilha|f; caverna|f; ruína|f; cemitério|m; prisão|f; palácio|m; quartel|m; escola|f; academia|f; hospital|m;
    fábrica|f; estação|f; porão|m; sótão|m; jardim|m; poço|m; torre|f; muralha|f; fronteira|f; estrada velha|f; rio|m; lago|m;
    praia|f; campo|m; fazenda|f; moinho|m; oficina|f; forja|f; casa de banhos|f; teatro|m; arena|f; praça|f; beco|m; cais|m;
    estaleiro|m; armazém|m; celeiro|m; estábulo|m; capela|f; catedral|f; sala do trono|f; salão do conselho|m; cripta|f; catacumbas|f|p;
    passagem secreta|f; jardim interno|m; observatório|m; ateliê|m; laboratório|m; enfermaria|f; acampamento|m; aldeia vizinha|f;
    cidade portuária|f; posto de fronteira|m; casa abandonada|f; casa de chá|f; pousada|f; feira|f; bosque|m; desfiladeiro|m;
    cachoeira|f; gruta|f; colina|f; planície|f; ilha distante|f; cidade em ruínas|f; vila de pescadores|f; mosteiro da montanha|m`),
  pessoa: L(`ferreiro|m; curandeira|f; mercador|m; capitão|m; guarda|m; soldado|m; sacerdote|m; sacerdotisa|f; monge|m; juiz|m; escrivão|m;
    ladrão|m; ladra|f; contrabandista|m; mercenário|m; mercenária|f; caçador|m; caçadora|f; pescador|m; marinheiro|m; médico|m; médica|f;
    professora|f; professor|m; viúva|f; viúvo|m; órfão|m; órfã|f; estrangeiro|m; estrangeira|f; espião|m; espiã|f; mensageiro|m;
    conselheiro|m; conselheira|f; rainha|f; rei|m; príncipe|m; princesa|f; duque|m; duquesa|f; general|m; bibliotecária|f;
    cartógrafo|m; alquimista|m; feiticeira|f; feiticeiro|m; bardo|m; cozinheira|f; taberneiro|m; estalajadeira|f; mendigo|m; carcereiro|m;
    coveiro|m; parteira|f; tecelã|f; carpinteiro|m; pedreiro|m; padeiro|m; costureira|f; boticário|m; banqueiro|m; agiota|m;
    governador|m; prefeito|m; xerife|m; detetive|m; jornalista|f; poeta|m; pintora|f; músico|m; ator|m; atriz|f; dançarina|f;
    aprendiz de ferreiro|m; criada|f; mordomo|m; cocheiro|m; barqueiro|m; guia da montanha|m; eremita|m; peregrina|f; profeta|m;
    vidente|f; herdeiro|m; herdeira|f; viajante|m; refugiada|f; desertor|m; pirata|m; capitã do porto|f; mestre de obras|m`),
  grupo: L(`clã|m; guilda|f; ordem|f; conselho|m; exército|m; bando|m; irmandade|f; seita|f; corte|f; família rival|f; tribo|f;
    tripulação|f; guarnição|f; confraria|f; milícia|f; guarda da cidade|f; igreja|f; academia|f; companhia de comércio|f;
    sociedade secreta|f; liga dos mercadores|f; casa nobre|f; ordem dos cavaleiros|f; escola rival|f; trupe de artistas|f;
    quadrilha|f; cartel|m; sindicato|m; senado|m; tribunal|m; inquisição|f; resistência|f; rebeldes|m|p; nômades|m|p;
    caçadores de recompensa|m|p; peregrinos|m|p; aldeões|m|p; anciãos|m|p; estudantes|m|p; soldados do rei|m|p`),
  ameaca: L(`lobo|m; urso|m; dragão|m; fantasma|m; espírito|m; demônio|m; maldição|f; praga|f; monstro|m; serpente gigante|f;
    bando de saqueadores|m; assassino|m; caçador de cabeças|m; exército invasor|m; feiticeiro renegado|m; besta da floresta|f;
    criatura do pântano|f; tirano|m; usurpador|m; impostor|m; traidor|m; chantagista|m; agiota|m; inquisidor|m; carrasco|m;
    espírito vingativo|m; sombra sem rosto|f; doença sem nome|f; fera ferida|f; matilha|f`),
  fenomeno: L(`tempestade|f; nevasca|f; enchente|f; seca|f; incêndio|m; terremoto|m; neblina|f; epidemia|f; eclipse|m; inverno longo|m;
    fome|f; guerra|f; revolta|f; geada|f; ventania|f; maré alta|f; deslizamento|m; nevoeiro|m; chuva de granizo|f; onda de calor|f;
    escuridão|f; avalanche|f; ciclone|m; peste|f; colheita perdida|f`),
  valor: L(`lealdade|f; justiça|f; verdade|f; tradição|f; liberdade|f; honra|f; misericórdia|f; dever|m; família|f; fé|f;
    coragem|f; humildade|f; ambição|f; ordem|f; compaixão|f; obediência|f; independência|f; sabedoria|f; beleza|f; trabalho|m`),
  parte: L(`mãos|f|p; dedos|m|p; ombros|m|p; peito|m; garganta|f; estômago|m; joelhos|m|p; pernas|f|p; nuca|f; rosto|m; olhos|m|p;
    lábios|m|p; maxilar|m; voz|f; respiração|f; coração|m; testa|f; costas|f|p; pescoço|m; punhos|m|p; pálpebras|f|p; queixo|m; ventre|m`),
  intensificador: L(`sem parar|m; por um instante|m; de leve|m; com força|m; sem que ele quisesse|m; mais do que devia|m; por muito tempo|m; aos poucos|m`),
};

export const nomeDe = (x) => x.w;
/** Artigo, contrações e concordância (o/a/os/as; do/da; no/na; ao/à; pelo/pela; um/uma). */
export function sn(x, modo = 'o') {
  const g = x.g === 'f', p = x.p;
  const art = { o: g ? (p ? 'as' : 'a') : (p ? 'os' : 'o'), um: g ? (p ? 'umas' : 'uma') : (p ? 'uns' : 'um'), de: g ? (p ? 'das' : 'da') : (p ? 'dos' : 'do'), em: g ? (p ? 'nas' : 'na') : (p ? 'nos' : 'no'), a: g ? (p ? 'às' : 'à') : (p ? 'aos' : 'ao'), por: g ? (p ? 'pelas' : 'pela') : (p ? 'pelos' : 'pelo'), seu: g ? (p ? 'suas' : 'sua') : (p ? 'seus' : 'seu'), nu: '' }[modo] ?? '';
  return (art ? art + ' ' : '') + x.w;
}

// subconjuntos (para que cada esquema só receba palavras que fazem sentido nele)
const sub = (lista, nomes) => { const S = new Set(nomes.split(';').map((x) => x.trim())); const r = VOCAB[lista].filter((x) => S.has(x.w)); if (r.length !== S.size) throw new Error('subconjunto com palavra fora da lista: ' + [...S].filter((w) => !r.some((x) => x.w === w)).join(', ')); return r; };
Object.assign(VOCAB, {
  bemPoder: sub('bem', 'título; posto; cargo; lugar no conselho; direito ao trono; comando da tropa; voto; cadeira de mestre; licença'),
  bemFamilia: sub('bem', 'herança; terra; casa da família; oficina do pai; loja da família; fazenda; barco da família; nome; honra; rebanho; colheita'),
  bemPessoal: sub('bem', 'liberdade; saúde; memória; voz; visão; juventude; reputação; nome; ofício; tempo'),
  pessoaPoder: sub('pessoa', 'rei; rainha; duque; duquesa; governador; prefeito; general; juiz; xerife; conselheiro; banqueiro; agiota; capitão'),
  pessoaRomance: sub('pessoa', 'estrangeira; estrangeiro; princesa; príncipe; curandeira; bibliotecária; capitão; dançarina; músico; pintora; herdeira; herdeiro; viajante; poeta; professora; costureira; marinheiro; médica; feiticeira; atriz'),
  lugarGrande: sub('lugar', 'aldeia; vila; cidade natal; capital; porto; fortaleza; castelo; ilha; vila de pescadores; cidade portuária; aldeia vizinha; mosteiro da montanha'),
  lugarDificil: sub('lugar', 'deserto; montanha; pântano; floresta; desfiladeiro; ilha distante; planície; cidade em ruínas'),
  lugarGuarda: sub('lugar', 'fortaleza; castelo; templo; mosteiro; biblioteca; arquivo; prisão; palácio; quartel; cripta; catacumbas; torre; armazém; porão; sótão; caverna; ruína; casa abandonada; observatório; laboratório'),
  escrita: sub('posse', 'diário; caderno de anotações; carta lacrada; grimório; pergaminho; manuscrito; código cifrado; mapa; partitura; testamento; lista de nomes; livro de orações; receita da avó'),
  ameacaHumana: sub('ameaca', 'assassino; caçador de cabeças; tirano; usurpador; impostor; traidor; chantagista; agiota; inquisidor; carrasco; bando de saqueadores; exército invasor; feiticeiro renegado'),
  posseValiosa: sub('posse', 'espada; armadura; anel; colar de pérolas; medalhão; amuleto; talismã; mapa; grimório; cofre; coroa; cetro; cálice; selo da família; sinete; estandarte; relicário; moeda antiga; bolsa de moedas; diadema; testamento; título de posse; escritura; lista de nomes; código cifrado; chave do cofre; sinete de ouro; manuscrito; contrato; cavalo; barco; quadro; tapeçaria; sabre'),
  fenomenoLongo: sub('fenomeno', 'seca; inverno longo; fome; colheita perdida; guerra; enchente; peste; epidemia'),
});
/** Prazo (eixo extra dos motivos): vira o prazo do objetivo. */
export const PRAZOS = [{ texto: '', caps: null }, ...['antes do inverno', 'antes da festa da colheita', 'antes do casamento', 'antes da lua cheia', 'antes que a guerra chegue', 'antes do fim do ano', 'antes do julgamento', 'antes que o navio parta', 'antes da coroação', 'antes que seja tarde', 'em sete dias', 'até o próximo verão', 'antes que o segredo se espalhe', 'antes da próxima tempestade', 'antes que o dinheiro acabe'].map((t, k) => ({ texto: t, caps: [8, 15, 10, 4, 20, 25, 6, 5, 12, 3, 2, 30, 6, 7, 9][k] }))];
