/**
 * L1–L9 · Biblioteca de palavras por função e subtipo.
 *
 * Cada subtipo tem:
 *   v  verbos no infinitivo (o conjugador gera todas as formas)
 *   p  palavras soltas (substantivos, adjetivos, advérbios), já na forma em que aparecem
 *   l  locuções (expressões de várias palavras). Na locução:
 *        {verbo}   qualquer forma do verbo      ex.: "{dar} de ombros"
 *        a|b       uma das opções               ex.: "{cerrar} os|as punhos|mãos"
 *        *         qualquer palavra             ex.: "{ficar} * de raiva"
 *   peso  quanto um acerto soma ao subtipo (padrão 1)
 *
 * Para ampliar: acrescente palavras aqui. Nada mais precisa mudar.
 */

export const TAXONOMIA = {
  representar: {
    nome: 'Representar',
    subtipos: {
      acao: { nome: 'Ação física', def: 'O que o corpo faz em cena, uma vez, agora.', ex: 'Megumi saltou para trás e rolou pelo chão.' },
      movimento: { nome: 'Deslocamento', def: 'Ir, vir, entrar, sair: alguém muda de lugar.', ex: 'Gojo atravessou o portal.' },
      gesto: { nome: 'Gesto e reação do corpo', def: 'Expressão, postura e microações que mostram emoção sem nomeá-la.', ex: 'Ela deu de ombros e desviou o olhar.' },
      fala_direta: { nome: 'Fala direta', def: 'A fala da personagem com as próprias palavras, com travessão ou aspas.', ex: '— Vamos — disse ele.' },
      fala_relatada: { nome: 'Fala relatada', def: 'Discurso indireto ou resumido: o narrador conta o que foi dito.', ex: 'Ele disse que voltaria antes do anoitecer.' },
      sumario: { nome: 'Sumário', def: 'Muito tempo de história em poucas palavras.', ex: 'Durante semanas, treinaram sem descanso.' },
      habito: { nome: 'Ação habitual', def: 'Frequência iterativa: o que acontecia sempre, não uma vez.', ex: 'Todas as manhãs, ele corria até o rio.' },
      fala_livre: { nome: 'Fala direta livre', def: 'Fala ou pensamento da personagem em 1ª ou 2ª pessoa, sem travessão nem aspas, no meio da narração.', ex: 'Ela bateu a porta. Você não manda em mim, nunca mandou.' },
    },
  },
  expor: {
    nome: 'Expor',
    subtipos: {
      antecedente: { nome: 'Antecedente (backstory)', def: 'O que aconteceu antes da cena e explica o agora.', ex: 'Desde que cruzara o primeiro portal, nada era igual.' },
      regra_mundo: { nome: 'Regra do mundo', def: 'Como funciona o poder, a magia, a sociedade, a tecnologia.', ex: 'O Infinito funcionava pela metade naquele mundo.' },
      causa: { nome: 'Explicação causal', def: 'Porquês: liga fatos com causa e consequência.', ex: 'Ninguém subia ali, porque o teto ameaçava cair.' },
      apresentacao: { nome: 'Apresentação de personagem', def: 'Quem é alguém: idade, função, origem, papel.', ex: 'Maki era a mais velha das irmãs Zen\'in.' },
      relacao: { nome: 'Relação e situação', def: 'Laços entre personagens e o estado das coisas.', ex: 'As duas mal se falavam desde o treino.' },
      rumor: { nome: 'Fonte e rumor', def: 'Informação atribuída a alguém, a um texto ou ao boato.', ex: 'Diziam que o clã guardava um segredo.' },
    },
  },
  enunciar: {
    nome: 'Enunciar',
    subtipos: {
      intrusao: { nome: 'Intrusão do narrador', def: 'O narrador fala de si, opina em primeira pessoa.', ex: 'Confesso que nunca entendi aquele homem.' },
      apelo_leitor: { nome: 'Apelo ao leitor', def: 'O narrador se dirige a quem lê.', ex: 'Caro leitor, não se apegue a ele.' },
      metanarrativa: { nome: 'Metanarrativa', def: 'Fala da própria história ou do ato de contar.', ex: 'Mas isso é assunto para outro capítulo.' },
      testemunho: { nome: 'Testemunho', def: 'De onde vem o que se conta: "eu vi", "me contaram".', ex: 'Eu estava lá e vi tudo.' },
      incerteza: { nome: 'Incerteza do narrador', def: 'Hesitação, memória falha, narrador pouco confiável.', ex: 'Não sei ao certo se foi naquela noite.' },
      agora_narrador: { nome: 'Agora do narrador', def: 'O presente de quem conta, distante dos fatos.', ex: 'Até hoje lembro do cheiro da chuva.' },
    },
  },
  descrever: {
    nome: 'Descrever',
    subtipos: {
      topografia: { nome: 'Lugar (topografia)', def: 'Espaço, paisagem, ambiente, arquitetura.', ex: 'A ponte de pedra se estendia sobre um rio escuro.' },
      prosopografia: { nome: 'Aparência (prosopografia)', def: 'Corpo, rosto, roupas, traços físicos.', ex: 'Tinha olhos azuis e o cabelo branco desgrenhado.' },
      etopeia: { nome: 'Caráter (etopeia)', def: 'Temperamento e modo de ser, mostrado como traço estável.', ex: 'Era teimoso e generoso na mesma medida.' },
      cronografia: { nome: 'Tempo e clima (cronografia)', def: 'Hora, estação, luz do dia, clima.', ex: 'Era fim de outono e o sol já se punha.' },
      objeto: { nome: 'Objeto', def: 'Coisas: armas, roupas, móveis, artefatos.', ex: 'A espada tinha a lâmina rachada perto do cabo.' },
      sensorial: { nome: 'Sensações', def: 'Som, cheiro, gosto, tato: o que não é só visão.', ex: 'O ar cheirava a ferro e a chuva.' },
      atmosfera: { nome: 'Atmosfera', def: 'O clima emocional do lugar.', ex: 'Um silêncio pesado tomava a sala.' },
      dinamica: { nome: 'Descrição em movimento', def: 'O espaço se revela conforme alguém avança ou olha.', ex: 'À medida que subia, as paredes ficavam mais estreitas.' },
    },
  },
  interiorizar: {
    nome: 'Interiorizar',
    def: 'Tudo o que acontece por dentro de quem vive a história (pessoa, criatura, espírito ou máquina com mente): pensar, deduzir, crer, lembrar, querer, decidir, duvidar, imaginar, pressentir, sentir emoções e sensações do corpo.',
    subtipos: {
      pensamento: { nome: 'Pensamento', def: 'Raciocínio, conclusão, pergunta interna.', ex: 'Ele concluiu que não havia saída.' },
      memoria: { nome: 'Memória', def: 'Lembrança que volta à mente.', ex: 'Lembrou da primeira vez em que o viu.' },
      emocao: { nome: 'Emoção', def: 'Sentimento nomeado ou implícito.', ex: 'Sentia uma raiva antiga crescer.' },
      corpo: { nome: 'Sensação interna', def: 'O corpo por dentro: coração, estômago, respiração.', ex: 'O coração disparou.' },
      desejo: { nome: 'Desejo e medo', def: 'Querer, temer, esperar.', ex: 'Queria, mais que tudo, voltar para casa.' },
      decisao: { nome: 'Decisão', def: 'Escolha e intenção que mudam o rumo.', ex: 'Decidiu que iria sozinho.' },
      duvida: { nome: 'Dúvida', def: 'Hesitação, pergunta sem resposta.', ex: 'Será que ela tinha razão?' },
      imaginacao: { nome: 'Imaginação e sonho', def: 'Sonhar, devanear, imaginar, fantasiar, ver na mente.', ex: 'Imaginou a casa vazia, o portão aberto.' },
      intuicao: { nome: 'Intuição e pressentimento', def: 'Saber sem saber como: palpite, instinto, mau pressentimento.', ex: 'O lobo pressentiu a armadilha antes de vê-la.' },
    },
  },
  estruturar: {
    nome: 'Estruturar',
    subtipos: {
      quebra: { nome: 'Quebra de cena', def: 'Corte visual entre cenas.', ex: '◇◇◇' },
      titulo: { nome: 'Título ou cabeçalho', def: 'Capítulo, parte, cabeçalho de ponto de vista.', ex: 'POV Megumi' },
      elipse: { nome: 'Salto no tempo (elipse)', def: 'Pula um período: "três dias depois".', ex: 'Três dias depois, a cidade ainda fumegava.' },
      transicao_espaco: { nome: 'Troca de lugar', def: 'Leva a narração para outro espaço.', ex: 'Do outro lado da cidade, Yuji acordava.' },
      analepse: { nome: 'Volta ao passado (analepse)', def: 'Flashback.', ex: 'Anos antes, num telhado em Sendai, tudo começou.' },
      prolepse: { nome: 'Antecipação (prolepse)', def: 'Adianta o futuro: "mal sabia ele".', ex: 'Mal sabia ele que aquela seria a última vez.' },
      paralela: { nome: 'Montagem paralela', def: 'Ações simultâneas em lugares diferentes.', ex: 'Enquanto isso, na escola, Maki treinava.' },
      gancho: { nome: 'Gancho', def: 'Frase que fecha a cena deixando tensão.', ex: 'E então a porta se abriu.' },
      orientacao: { nome: 'Orientação', def: 'Abre a cena situando quando, onde, quem.', ex: 'Naquela noite, no dormitório, só Nobara estava acordada.' },
      moldura: { nome: 'Moldura (história dentro da história)', def: 'Uma personagem passa a narrar.', ex: 'Então o velho começou a contar.' },
      repeticao: { nome: 'Retorno (frequência repetitiva)', def: 'O mesmo fato contado de novo mais adiante, às vezes de outro ponto de vista.', ex: 'De novo, o sensei caiu do céu e o café foi ao chão.' },
    },
  },
  focalizar: {
    nome: 'Focalizar',
    subtipos: {
      percepcao: { nome: 'Percepção atribuída', def: 'Verbo de ver, ouvir, sentir com sujeito: marca quem percebe.', ex: 'Megumi viu o sensei cair.' },
      cabecalho: { nome: 'Cabeçalho de POV', def: 'Marca explícita de ponto de vista.', ex: '~ Gojo ~' },
      aparencia: { nome: 'Filtro de aparência', def: '"Parecia", "dava a impressão": o mundo filtrado por alguém.', ex: 'O homem parecia cansado.' },
      limite: { nome: 'Limite de saber', def: 'O que o focalizador não sabe ou não vê.', ex: 'Ele não sabia que estava sendo seguido.' },
      explicito: { nome: 'Ponto de vista explícito', def: '"Aos olhos de", "para ela": quem julga ou vê.', ex: 'Aos olhos de Yuji, aquilo era loucura.' },
    },
  },
  avaliar: {
    nome: 'Avaliar',
    subtipos: {
      juizo: { nome: 'Juízo de valor', def: 'Bom, mau, belo, feio, segundo o narrador.', ex: 'Era um plano ridículo.' },
      modalizacao: { nome: 'Modalização', def: 'Grau de certeza: talvez, sem dúvida.', ex: 'Provavelmente era tarde demais.' },
      ironia: { nome: 'Ironia', def: 'Diz o contrário ou com distância.', ex: 'Como sempre, chegou na hora errada.' },
      gnomico: { nome: 'Comentário geral', def: 'Verdade geral, máxima, provérbio.', ex: 'Todo herói paga um preço.' },
      intensificacao: { nome: 'Intensificação', def: 'Ênfase que aumenta o peso do fato.', ex: 'Nunca, em mil anos, alguém fora tão rápido.' },
      comparacao: { nome: 'Comparação de valor', def: 'Mede contra outros: mais, menos, o pior.', ex: 'Era o mais forte de todos.' },
      moral: { nome: 'Julgamento moral', def: 'Dever, culpa, mérito.', ex: 'Ele não devia ter mentido.' },
    },
  },
};

/** O vocabulário. Strings separadas por espaço; locuções em listas. */
export const BIBLIOTECA = {
  'representar.acao': {
    v: `abrir fechar pegar agarrar segurar soltar largar puxar empurrar jogar lançar arremessar atirar bater socar chutar golpear
      cortar rasgar quebrar partir esmagar apertar torcer erguer levantar baixar abaixar carregar arrastar derrubar tombar
      saltar pular rolar escorregar tropeçar desviar esquivar bloquear defender atacar investir disparar
      correr acelerar parar frear girar virar agachar ajoelhar deitar sentar levantar-se erguer-se debruçar inclinar
      lavar secar cozinhar servir beber comer mastigar engolir morder lamber cuspir vestir despir calçar amarrar desamarrar
      escrever desenhar ler digitar apagar acender ligar desligar tocar bater-se lutar duelar treinar golpear perfurar
      invocar conjurar lançar-se materializar teleportar explodir incendiar congelar curar sangrar cair tossir espirrar
      abraçar beijar empurrar-se segurar-se agarrar-se estender esticar recolher guardar sacar empunhar brandir apontar
      mirar acertar errar esquivar-se retirar arrancar enfiar cravar enterrar cavar subir descer escalar nadar mergulhar`,
    l: ['{dar} um soco', '{dar} um chute', '{dar} um tapa', '{partir} para cima', '{pôr} a mão', '{pôr} as mãos', '{abrir} fogo',
      '{tomar} impulso', '{pegar} impulso', '{ficar} de pé', '{pôr-se} de pé', '{cair} de joelhos', '{cair} no chão', '{perder} o equilíbrio'],
    peso: 0.7,
  },
  'representar.movimento': {
    v: `ir vir chegar partir sair entrar voltar retornar regressar atravessar cruzar caminhar andar marchar seguir passar
      aproximar afastar avançar recuar subir descer fugir escapar perseguir acompanhar alcançar contornar rodear vagar
      percorrer adentrar invadir deixar abandonar embarcar desembarcar mudar mover deslocar transportar teleportar aterrissar
      decolar pousar rumar dirigir pilotar cavalgar galopar voar flutuar despencar desabar`,
    l: ['{ir} embora', '{dar} meia-volta', '{dar} a volta', '{pôr} os pés', '{tomar} o rumo', '{pegar} o caminho', '{seguir} em frente',
      '{abrir} caminho', '{dar} um passo', '{dar} passos', 'de volta a|ao|à', 'em direção a|ao|à', 'rumo a|ao|à'],
    peso: 0.7,
  },
  'representar.gesto': {
    v: `sorrir rir gargalhar franzir piscar corar enrubescer suspirar bufar fungar engolir estremecer tremer arrepiar
      encolher acenar assentir negar balançar inclinar cruzar morder lamber estalar tamborilar coçar esfregar apertar
      cerrar crispar relaxar fechar arregalar estreitar desviar encarar fitar baixar erguer mexer contorcer retorcer
      soluçar chorar lacrimejar gemer grunhir resmungar pigarrear`,
    p: 'sorriso sorrisinho careta carranca suspiro olhar sobrancelha sobrancelhas lábio lábios punho punhos ombros testa queixo',
    l: ['{dar} de ombros', '{encolher} os ombros', '{revirar} os olhos', '{arquear} a|uma sobrancelha', '{erguer} a|uma sobrancelha',
      '{franzir} a testa', '{franzir} o cenho', '{cerrar} os|as punhos|mãos|dentes', '{morder} o lábio', '{prender} a respiração',
      '{soltar} o ar', '{soltar} um suspiro', '{baixar} os olhos', '{baixar} a cabeça', '{desviar} o olhar', '{cruzar} os braços',
      '{balançar} a cabeça', '{assentir} com a cabeça', '{engolir} em seco', '{estalar} a língua', '{estalar} os dedos',
      '{passar} a mão pelo|pelos cabelo|cabelos', '{coçar} a nuca', '{fechar} os olhos', '{apertar} os olhos', '{arregalar} os olhos',
      '{esboçar} um sorriso', '{abrir} um sorriso', '{torcer} o nariz', '{ranger} os dentes', '{pôr} as mãos nos bolsos',
      '{ficar} vermelho|vermelha', '{ficar} pálido|pálida', 'com os olhos marejados', 'de cabeça baixa', 'de braços cruzados'],
    peso: 1,
  },
  'representar.fala_direta': {
    v: `dizer falar responder perguntar gritar berrar sussurrar murmurar resmungar exclamar retrucar rebater replicar
      completar continuar insistir explicar admitir confessar provocar zombar chamar ordenar pedir implorar comentar
      acrescentar interromper protestar reclamar anunciar declarar avisar alertar cochichar balbuciar gaguejar rosnar
      sibilar vociferar urrar cantarolar debochar ironizar concordar discordar corrigir emendar arriscar tentar`,
    peso: 0.6,
  },
  'representar.fala_relatada': {
    l: ['{dizer} que', '{falar} que', '{contar} que', '{explicar} que', '{avisar} que', '{garantir} que', '{prometer} que',
      '{jurar} que', '{responder} que', '{perguntar} se', '{pedir} que', '{mandar} que', '{ordenar} que', '{insistir} que',
      '{afirmar} que', '{declarar} que', '{anunciar} que', '{admitir} que', '{confessar} que', '{comentar} que', '{alegar} que',
      '{sugerir} que', '{lembrar} que', '{reclamar} que', '{queixar-se} de', '{falar} sobre', '{falar} de', '{conversar} sobre',
      '{discutir} sobre', '{trocar} algumas palavras', '{trocar} palavras', 'em voz baixa', 'aos gritos'],
    peso: 1.2,
  },
  'representar.sumario': {
    l: ['durante semanas|meses|anos|dias|horas', 'por semanas|meses|anos|dias|horas', 'ao longo de|dos|das', 'nos dias|meses|anos seguintes',
      'pelas semanas|horas seguintes', 'aos poucos', 'pouco a pouco', 'com o tempo', 'com o passar do|dos tempo|anos|dias',
      'semanas se passaram', 'dias se passaram', 'meses se passaram', 'anos se passaram', 'o resto do|da dia|tarde|noite'],
    peso: 1.3,
  },
  'representar.habito': {
    p: 'costumava costumavam costumeiramente habitualmente',
    l: ['todas as manhãs|tardes|noites|vezes|semanas', 'todos os dias|anos|domingos|sábados', 'toda manhã|tarde|noite|vez|semana',
      'todo dia|ano|mês|fim', 'sempre que', 'cada vez que', 'de vez em quando', 'às vezes', 'volta e meia', 'como de costume',
      'como sempre fazia', 'uma vez por', 'por hábito', 'de manhã cedo'],
    peso: 1.2,
  },

  'expor.antecedente': {
    p: 'outrora antigamente',
    l: ['desde que', 'desde a|o', 'anos atrás', 'há anos', 'há muito tempo', 'muito tempo atrás', 'naquela época', 'na época',
      'tempos atrás', 'antes de tudo', 'no passado', 'quando era criança', 'quando ainda era', 'desde pequeno|pequena|criança',
      'nunca mais', 'já tinha|havia', 'tinha sido', 'havia sido', 'tinha acontecido', 'havia acontecido'],
    peso: 1.1,
  },
  'expor.regra_mundo': {
    v: 'funcionar permitir proibir impedir consistir significar exigir depender garantir regular governar controlar',
    p: `técnica técnicas energia magia feitiço feitiços maldição maldições ritual rituais clã clãs lei leis regra regras
      sistema reino império academia escola guilda ordem conselho domínio expansão habilidade habilidades poder poderes
      chakra mana quirk aura selo selos contrato contratos tecnologia nível níveis rank classe`,
    l: ['era capaz de', 'eram capazes de', 'só podia|podiam', 'não podia|podiam', 'era proibido', 'era permitido', 'chamava-se',
      'chamado de', 'chamada de', 'conhecido como', 'conhecida como', 'segundo a lei|regra|tradição', 'de acordo com a lei|regra|tradição',
      'servia para', 'tinha o poder de', 'o preço de', 'em troca de'],
    peso: 0.8,
  },
  'expor.causa': {
    p: 'porque pois portanto logo consequentemente assim',
    l: ['já que', 'uma vez que', 'visto que', 'por isso', 'por causa de|do|da|dos|das', 'graças a|ao|à', 'devido a|ao|à',
      'por conta de|do|da', 'de modo que', 'de forma que', 'foi por isso que', 'era por isso que', 'o motivo era', 'a razão era',
      'o que explicava', 'o que significava', 'como resultado'],
    peso: 0.7,
  },
  'expor.apresentacao': {
    p: `filho filha irmão irmã pai mãe avô avó tio tia primo prima neto neta herdeiro herdeira líder chefe capitão capitã
      professor professora sensei aluno aluna estudante mestre mestra discípulo rei rainha príncipe princesa feiticeiro
      feiticeira guerreiro guerreira soldado ninja samurai caçador caçadora anos`,
    l: ['era o|a mais velho|velha|novo|nova', 'era o|a único|única', 'tinha * anos', 'de * anos', 'nascido em', 'nascida em',
      'vindo de', 'vinda de', 'era conhecido|conhecida', 'era um|uma dos|das'],
    peso: 0.6,
  },
  'expor.relacao': {
    p: 'amigo amiga amigos rival rivais inimigo inimiga aliado aliada parceiro parceira namorado namorada noivo noiva marido esposa',
    l: ['não se falavam', 'mal se falavam', 'mal conversavam', 'não conversavam', 'mal se olhavam', 'se conheciam', 'eram amigos|amigas|rivais|irmãos', 'desde a infância', 'a relação entre',
      'entre os dois', 'entre as duas', 'devia a|ao', 'estava em dívida', 'confiava em', 'não confiava em'],
    peso: 0.7,
  },
  'expor.rumor': {
    peso: 1.3,
    l: ['diziam que', 'dizia-se que', 'contavam que', 'falava-se que', 'segundo a|o|os|as', 'de acordo com', 'conforme', 'segundo dizem',
      'reza a lenda', 'conta a lenda', 'pelo que se sabia', 'ao que parecia', 'os boatos', 'o boato', 'a lenda dizia', 'era voz corrente'],
  },

  'enunciar.intrusao': {
    l: ['confesso que', 'admito que', 'devo dizer', 'preciso dizer', 'eu acho que', 'para mim', 'na minha opinião', 'eu diria',
      'cá entre nós', 'sinceramente', 'francamente', 'não vou mentir'],
    peso: 1.4,
  },
  'enunciar.apelo_leitor': {
    l: ['caro leitor', 'cara leitora', 'querido leitor', 'querida leitora', 'você deve', 'você pode', 'você já', 'você vai', 'vocês devem',
      'imagine', 'imaginem', 'como você', 'acredite', 'acreditem', 'não se preocupe', 'não se preocupem', 'se você'],
    peso: 1.4,
  },
  'enunciar.metanarrativa': {
    l: ['esta história', 'essa história', 'vou contar', 'conto isso', 'como eu disse', 'como já disse', 'como contei', 'voltemos a|ao',
      'mas isso é outra história', 'mas isso fica para', 'neste capítulo', 'no próximo capítulo', 'no capítulo anterior',
      'antes que eu me esqueça', 'deixe-me', 'deixa eu', 'mas estou me adiantando', 'mas não vamos', 'onde eu estava'],
    peso: 1.4,
  },
  'enunciar.testemunho': {
    l: ['eu estava lá', 'me contaram', 'me disseram', 'ouvi dizer', 'vi com meus próprios olhos', 'testemunhei'],
    peso: 1.3,
  },
  'enunciar.incerteza': {
    l: ['não sei ao certo', 'não me lembro', 'não lembro bem', 'se não me engano', 'se bem me lembro', 'talvez eu esteja',
      'pode ser que eu', 'não tenho certeza', 'minha memória', 'não sei dizer'],
    peso: 1.3,
  },
  'enunciar.agora_narrador': {
    l: ['até hoje', 'ainda hoje', 'hoje sei', 'hoje entendo', 'anos depois, eu', 'agora que penso', 'olhando para trás', 'naquele tempo eu'],
    peso: 1.2,
  },

  'descrever.topografia': {
    p: `rua ruas avenida beco praça cidade vila aldeia vilarejo bairro prédio prédios casa casas mansão castelo torre torres
      ponte rio lago mar oceano praia floresta bosque mata montanha montanhas colina vale campo planície deserto caverna
      gruta templo santuário igreja escola sala salas quarto corredor corredores escada escadas porão sótão telhado teto
      parede paredes janela janelas porta portas portão chão piso muro muros jardim pátio telhados estrada trilha caminho
      horizonte céu nuvens penhasco abismo ruínas escombros cais porto estação plataforma trilhos dormitório refeitório
      biblioteca arena campo-de-treino palácio salão masmorra`,
    l: ['ao longe', 'ao fundo', 'no alto', 'lá embaixo', 'à esquerda', 'à direita', 'ao redor', 'em volta', 'por toda parte',
      'se estendia|estendiam', 'se erguia|erguiam', 'dava para', 'de frente para', 'cercado de|por', 'cercada de|por'],
    peso: 0.6,
  },
  'descrever.prosopografia': {
    p: `cabelo cabelos fios mechas franja olhos olho íris pupilas rosto face bochechas nariz boca lábios dentes queixo
      pescoço ombros braços mãos dedos unhas pele cicatriz cicatrizes tatuagem sardas barba bigode altura corpo cintura
      pernas pés uniforme roupa roupas casaco capa vestido camisa calça botas óculos venda máscara loiro loira ruivo ruiva
      moreno morena grisalho grisalha careca alto alta baixo baixa magro magra robusto robusta esguio esguia musculoso
      musculosa pálido pálida bronzeado desgrenhado desgrenhada liso lisa cacheado cacheada ondulado curto curta comprido`,
    peso: 0.6,
  },
  'descrever.etopeia': {
    p: `teimoso teimosa orgulhoso orgulhosa gentil generoso generosa calado calada tímido tímida arrogante humilde
      paciente impaciente leal desleal astuto astuta ingênuo ingênua frio fria caloroso calorosa sério séria brincalhão
      brincalhona preguiçoso preguiçosa esforçado esforçada ambicioso ambiciosa vaidoso vaidosa corajoso corajosa medroso
      medrosa cruel bondoso bondosa ranzinza reservado reservada explosivo explosiva temperamento caráter
      personalidade jeito natureza`,
    l: ['era do tipo que', 'era o tipo de', 'tinha o hábito de', 'nunca foi de', 'não era de', 'por natureza', 'no fundo, era'],
    peso: 0.7,
  },
  'descrever.cronografia': {
    p: `manhã tarde noite madrugada amanhecer anoitecer entardecer crepúsculo aurora alvorada meio-dia meia-noite
      primavera verão outono inverno chuva chuvisco garoa tempestade trovão trovões relâmpago neve nevasca geada neblina
      névoa nevoeiro vento brisa sol lua estrelas luar calor frio umidade`,
    l: ['o sol nascia|se punha|brilhava', 'a lua brilhava', 'era fim de', 'era começo de', 'no fim da tarde', 'no meio da noite',
      'caía a noite', 'a noite caía', 'chovia', 'nevava', 'ventava', 'fazia frio|calor'],
    peso: 0.7,
  },
  'descrever.objeto': {
    p: `espada espadas lâmina lâminas cabo bainha arma armas arco flecha flechas lança escudo armadura adaga faca revólver
      pistola livro livros carta cartas mapa diário caixa baú chave chaves anel colar medalhão relógio celular telefone
      copo xícara garrafa mesa cadeira cama sofá estante armário espelho quadro vela lampião lanterna cajado varinha
      pergaminho frasco poção cristal joia moeda moedas mochila bolsa`,
    peso: 0.5,
  },
  'descrever.sensorial': {
    p: `cheiro cheiros aroma odor perfume fedor fragrância som sons ruído ruídos barulho estrondo zumbido chiado eco
      sussurro silêncio gosto sabor amargo doce salgado azedo textura áspero áspera macio macia liso rugoso gelado gelada
      quente morno morna úmido úmida seco seca pegajoso pegajosa viscoso frio fria calor brilho reflexo sombra sombras
      penumbra claridade escuridão luz luzes cor cores vermelho vermelha azul verde amarelo amarela roxo roxa preto preta
      branco branca cinza cinzento cinzenta dourado dourada prateado prateada carmesim escarlate`,
    v: 'cheirar feder perfumar ecoar zumbir chiar estalar crepitar ranger ressoar retumbar reluzir cintilar brilhar faiscar arder',
    l: ['cheirava a', 'tinha gosto de', 'tinha cheiro de', 'o som de', 'o cheiro de', 'o gosto de'],
    peso: 0.6,
  },
  'descrever.atmosfera': {
    p: 'opressivo opressiva sombrio sombria lúgubre melancólico melancólica sinistro sinistra acolhedor acolhedora tenso tensa sereno serena pesado pesada abafado abafada',
    l: ['um silêncio pesado', 'um silêncio constrangedor', 'o ar estava', 'pairava no ar', 'havia algo de', 'tudo parecia'],
    peso: 0.8,
  },
  'descrever.dinamica': {
    l: ['à medida que', 'conforme avançava|subia|descia|entrava', 'quanto mais', 'a cada passo', 'aos poucos surgia|surgiam',
      'foi revelando', 'se revelava', 'surgia diante', 'surgiu diante'],
    peso: 1.2,
  },

  'interiorizar.pensamento': {
    v: 'pensar refletir ponderar concluir deduzir calcular raciocinar perceber entender compreender considerar imaginar supor perguntar-se indagar-se questionar-se',
    l: ['{dar-se} conta', '{cair} a ficha', '{passar} pela cabeça', '{vir} à mente', '{ocorrer}-lhe', 'na cabeça dele|dela', 'em sua mente', 'para si mesmo|mesma'],
    peso: 0.9,
  },
  'interiorizar.memoria': {
    v: 'lembrar lembrar-se recordar recordar-se rememorar esquecer reviver',
    p: 'lembrança lembranças memória memórias recordação recordações',
    l: ['{vir} à memória', '{voltar} à memória', 'a imagem de', 'como se fosse ontem', 'da primeira vez', 'da última vez'],
    peso: 1,
  },
  'interiorizar.emocao': {
    p: `raiva medo saudade culpa vergonha alívio angústia tristeza alegria ódio amor inveja ciúme ciúmes ansiedade pânico
      pavor ternura frustração orgulho solidão nostalgia dor esperança desespero remorso tédio irritação euforia mágoa
      rancor ressentimento carinho afeto pena compaixão nojo repulsa fúria ira desprezo arrependimento felicidade êxtase`,
    v: 'sentir amar odiar temer invejar detestar adorar lamentar sofrer emocionar irritar enfurecer envergonhar arrepender',
    l: ['{ficar} com raiva|medo|vergonha|ciúmes', '{sentir} falta', 'de coração partido', 'com o coração apertado', 'morto de medo|vergonha',
      'morta de medo|vergonha', 'um nó na garganta'],
    peso: 0.9,
  },
  'interiorizar.corpo': {
    l: ['o coração disparou', 'o coração acelerou', 'o coração batia', 'o coração apertou', 'o estômago revirou', 'um frio na barriga',
      'frio na espinha', 'arrepio na espinha', 'as mãos suavam', 'a respiração falhou', 'a garganta secou', 'o peito apertou',
      'as pernas tremiam', 'o sangue gelou', 'o rosto queimava', 'o rosto esquentou', 'a cabeça latejava', 'a vista escureceu',
      'sentiu o rosto', 'sentiu as mãos', 'sentiu o peito', 'sentiu o coração'],
    peso: 1.3,
  },
  'interiorizar.desejo': {
    v: 'querer desejar ansiar esperar torcer temer recear sonhar almejar',
    l: ['mais que tudo', 'mais do que tudo', 'se ao menos', 'quem dera', 'tomara que', 'tinha medo de', 'morria de vontade', 'precisava de'],
    peso: 0.9,
  },
  'interiorizar.decisao': {
    v: 'decidir resolver escolher planejar prometer jurar determinar',
    l: ['{tomar} uma decisão', '{pôr} na cabeça', 'de uma vez por todas', 'não ia desistir', 'estava decidido|decidida', 'nem que fosse'],
    peso: 1,
  },
  'interiorizar.imaginacao': {
    v: 'imaginar sonhar devanear fantasiar idealizar visualizar delirar',
    p: 'sonho devaneio fantasia imaginação delírio pesadelo visão miragem quimera',
    l: ['em sonho', 'no sonho', 'na imaginação', '{imaginar} que', 'sonhou com', 'via na mente', 'como se pudesse ver'],
    peso: 1,
  },
  'interiorizar.intuicao': {
    v: 'pressentir intuir adivinhar farejar',
    p: 'pressentimento intuição palpite instinto presságio',
    l: ['mau pressentimento', 'algo lhe dizia', 'algo dizia que', 'por instinto', 'sem saber por quê', 'sentia que algo', 'tinha a impressão de', 'o instinto dizia'],
    peso: 1.1,
  },
  'interiorizar.duvida': {
    v: 'duvidar hesitar vacilar',
    p: 'será talvez',
    l: ['e se', 'será que', 'por que ele|ela', 'por que não', 'o que ele|ela faria', 'como ele|ela poderia', 'não sabia se', 'não sabia o que'],
    peso: 1,
  },

  'estruturar.elipse': {
    l: ['* dias|semanas|meses|anos|horas|minutos depois', 'dias depois', 'horas depois', 'semanas depois', 'meses depois', 'anos depois',
      'no dia seguinte', 'na manhã seguinte', 'na noite seguinte', 'na semana seguinte', 'mais tarde', 'tempos depois', 'logo depois',
      'pouco depois', 'algum tempo depois', 'depois disso', 'quando acordou', 'ao amanhecer'],
    peso: 1.3,
  },
  'estruturar.transicao_espaco': {
    l: ['do outro lado de|do|da', 'em outro lugar', 'longe dali', 'não muito longe', 'de volta a|ao|à', 'na outra ponta', 'no mesmo lugar'],
    peso: 1.1,
  },
  'estruturar.analepse': {
    l: ['anos antes', 'dias antes', 'meses antes', 'semanas antes', 'tempos atrás', 'anos atrás', 'naquele tempo', 'lembrou-se de quando',
      'tudo começou', 'foi assim que', 'muito antes'],
    peso: 1.2,
  },
  'estruturar.prolepse': {
    l: ['mal sabia ele|ela|eles', 'ainda não sabia', 'ele ainda não sabia', 'ela ainda não sabia', 'só descobriria', 'só saberia',
      'só entenderia', 'anos depois, ele|ela', 'seria a última vez', 'aquela seria', 'nunca mais o|a veria', 'mais tarde, ele|ela entenderia'],
    peso: 1.4,
  },
  'estruturar.paralela': {
    l: ['enquanto isso', 'ao mesmo tempo', 'nesse mesmo instante', 'naquele mesmo momento', 'no mesmo instante', 'enquanto * acontecia'],
    peso: 1.4,
  },
  'estruturar.orientacao': {
    l: ['naquela noite|manhã|tarde', 'naquele dia', 'naquele momento', 'era uma vez', 'certa vez', 'certo dia', 'numa manhã|tarde|noite'],
    peso: 1,
  },
  'estruturar.moldura': {
    l: ['{começar} a contar', '{contar} a história', 'era uma vez', 'a história que', 'foi assim que tudo'],
    peso: 1.2,
  },

  'focalizar.percepcao': {
    v: `ver olhar observar notar reparar encarar avistar ouvir escutar cheirar sentir perceber vislumbrar fitar mirar espiar
      assistir contemplar enxergar distinguir flagrar testemunhar acompanhar examinar analisar inspecionar estudar`,
    l: ['{pôr} os olhos', '{correr} os olhos', '{seguir} com os olhos', '{prestar} atenção', 'pelo canto do olho', 'diante dos seus olhos'],
    peso: 0.8,
  },
  'focalizar.aparencia': {
    v: 'parecer aparentar',
    l: ['dava a impressão', 'tinha a impressão', 'como se', 'tinha cara de', 'tinha jeito de', 'tinha ar de'],
    peso: 0.9,
  },
  'focalizar.limite': {
    l: ['não sabia que', 'não via que', 'não percebeu que', 'não notou que', 'sem saber que', 'sem perceber que', 'sem notar',
      'não fazia ideia', 'não tinha ideia', 'nem imaginava'],
    peso: 1.2,
  },
  'focalizar.explicito': {
    l: ['aos olhos de', 'aos seus olhos', 'pelos olhos de', 'do ponto de vista de', 'para ele', 'para ela', 'na visão de', 'na opinião de'],
    peso: 1.2,
  },

  'avaliar.juizo': {
    p: `ridículo ridícula absurdo absurda terrível terríveis horrível horríveis maravilhoso maravilhosa cruel cruéis idiota
      idiotas patético patética lindo linda belo bela feio feia perfeito perfeita estúpido estúpida injusto injusta justo
      justa trágico trágica ingênuo ingênua tolo tola inútil genial brilhante medíocre mesquinho mesquinha nobre covarde
      inacreditável lamentável vergonhoso vergonhosa digno digna pobre coitado coitada infeliz miserável sublime grotesco
      grotesca admirável deplorável esplêndido magnífico magnífica desastroso desastrosa péssimo péssima ótimo ótima`,
    peso: 0.8,
  },
  'avaliar.modalizacao': {
    p: 'talvez provavelmente possivelmente certamente decerto evidentemente obviamente aparentemente supostamente claramente',
    l: ['sem dúvida', 'com certeza', 'de fato', 'na verdade', 'pelo visto', 'ao que tudo indica', 'quem sabe', 'é possível que', 'é provável que'],
    peso: 0.9,
  },
  'avaliar.ironia': {
    l: ['como sempre', 'é claro', 'claro que', 'naturalmente', 'que surpresa', 'para variar', 'como era de se esperar', 'quem diria',
      'que ótimo', 'muito bem', 'brilhante ideia', 'grande ideia'],
    peso: 1,
  },
  'avaliar.gnomico': {
    l: ['todo homem|herói|mundo|guerreiro', 'toda mulher|pessoa|guerra', 'ninguém escapa', 'a vida é', 'o amor é', 'o tempo cura',
      'como diz o ditado', 'como dizem', 'é sempre assim', 'nunca é fácil', 'há coisas que', 'há quem', 'quem tem', 'quem nunca'],
    peso: 1.2,
  },
  'avaliar.intensificacao': {
    p: 'absurdamente terrivelmente incrivelmente extremamente totalmente completamente absolutamente profundamente demais tão tanto',
    l: ['nunca na vida', 'nunca, em', 'em mil anos', 'mais do que nunca', 'de longe', 'de jeito nenhum', 'nem um pouco', 'por completo'],
    peso: 0.7,
  },
  'avaliar.comparacao': {
    l: ['o mais * de todos|todas', 'a mais * de todos|todas', 'o pior', 'a pior', 'o melhor', 'a melhor', 'mais * do que', 'menos * do que',
      'nada comparado', 'sem igual', 'como nenhum outro|outra'],
    peso: 1,
  },
  'avaliar.moral': {
    l: ['não devia', 'não deveria', 'devia ter', 'deveria ter', 'não tinha o direito', 'era errado', 'era certo', 'merecia', 'não merecia', 'a culpa era'],
    peso: 1.2,
  },
};
