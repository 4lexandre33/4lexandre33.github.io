/**
 * Catálogo do mundo narrativo: o que existe na história, por categoria e subtipo.
 *
 * As categorias seguem as do HAREM (avaliação de entidades mencionadas em português:
 * pessoa, local, organização, acontecimento, coisa, tempo, abstração) e as classes
 * semânticas de substantivos do WordNet (animal, artefato, corpo, comida, planta,
 * fenômeno, substância, grupo), adaptadas à ficção: criaturas fantásticas, poderes,
 * personagens sem nome.
 *
 * Cada subtipo tem `p`: substantivos no singular (o plural é gerado), separados por espaço;
 * expressões de várias palavras ficam com _ no lugar do espaço ("campo_de_batalha").
 */

export const CATEGORIAS = {
  personagem: {
    nome: 'Personagens', cor: '#1c7ed6',
    subtipos: {
      nomeado: { nome: 'Com nome', def: 'Personagem chamado por nome próprio.' },
      sem_nome: { nome: 'Sem nome', def: 'Referido por descrição: "o velho", "a garota de capa".' },
      coletivo: { nome: 'Coletivo', def: 'Grupo agindo como um só: "os soldados", "a multidão".' },
      narrador: { nome: 'Narrador', def: 'O "eu" que conta, na narrativa em 1ª pessoa.' },
    },
  },
  criatura: {
    nome: 'Criaturas', cor: '#2b8a3e',
    subtipos: {
      domestico: { nome: 'Animal doméstico', p: 'cachorro cão cadela gato gata gatinho filhote cavalo égua potro vaca boi porco ovelha cabra galinha galo pato coelho hamster papagaio canário peixinho pônei burro jumento mula' },
      selvagem: { nome: 'Animal selvagem', p: 'lobo loba raposa urso ursa leão leoa tigre tigresa onça jaguar pantera leopardo guepardo elefante girafa zebra rinoceronte hipopótamo macaco gorila chimpanzé cervo veado alce javali esquilo rato ratazana morcego coiote hiena lince texugo lontra castor gambá camelo canguru coala panda' },
      ave: { nome: 'Ave', p: 'pássaro passarinho ave águia falcão gavião corvo coruja pombo pomba gaivota andorinha pardal beija-flor pavão cisne garça urubu abutre condor arara tucano pinguim' },
      reptil: { nome: 'Réptil ou anfíbio', p: 'cobra serpente víbora jararaca cascavel lagarto lagartixa crocodilo jacaré tartaruga cágado sapo rã salamandra camaleão iguana' },
      aquatico: { nome: 'Animal aquático', p: 'peixe tubarão baleia golfinho polvo lula água-viva caranguejo siri camarão lagosta enguia arraia carpa salmão truta piranha foca morsa estrela-do-mar' },
      inseto: { nome: 'Inseto ou aracnídeo', p: 'inseto mosca mosquito abelha vespa formiga barata besouro borboleta mariposa grilo gafanhoto libélula vagalume joaninha cupim aranha escorpião carrapato pulga piolho lagarta minhoca verme lesma' },
      fantastica: { nome: 'Criatura fantástica', p: 'dragão dragoa wyvern serpe fênix grifo unicórnio pégaso quimera hidra basilisco mantícora kraken leviatã sereia tritão centauro minotauro ciclope gigante titã fada duende gnomo troll ogro goblin kitsune tanuki kappa tengu nue kirin baku' },
      morto_vivo: { nome: 'Morto-vivo', p: 'zumbi vampiro vampira múmia esqueleto carniçal lich espectro aparição assombração revenant' },
      espirito: { nome: 'Espírito, demônio ou maldição', p: 'fantasma espírito alma demônio demônia diabo diabinho íncubo súcubo youkai yokai oni maldição shikigami possessão entidade sombra wraith poltergeist banshee djinn gênio' },
      divino: { nome: 'Ser divino', p: 'deus deusa divindade anjo arcanjo querubim serafim semideus kami messias' },
      raca: { nome: 'Raça fantástica', p: 'elfo elfa anão anã orc orque hobbit halfling meio-elfo feérico licantropo lobisomem metamorfo shinigami kitsune-mimi beastkin' },
      constructo: { nome: 'Constructo ou máquina', p: 'golem robô androide ciborgue autômato boneco marionete mecha drone' },
      monstro: { nome: 'Monstro', p: 'monstro fera besta criatura aberração abominação coisa bicho' },
    },
  },
  lugar: {
    nome: 'Lugares', cor: '#f08c00',
    subtipos: {
      natural: { nome: 'Natureza', p: 'floresta mata bosque selva montanha monte morro colina serra vale planície campo campina pradaria deserto duna caverna gruta penhasco despenhadeiro abismo cratera vulcão pântano charco clareira trilha savana tundra geleira cânion' },
      agua: { nome: 'Água', p: 'rio riacho córrego lago lagoa mar oceano praia costa baía enseada cachoeira cascata fonte poço ilha península golfo canal margem' },
      urbano: { nome: 'Cidade e rua', p: 'rua avenida beco viela praça calçada esquina estrada rodovia ponte viaduto túnel bairro centro periferia subúrbio favela mercado feira parque estacionamento porto cais estação plataforma aeroporto ponto_de_ônibus' },
      edificacao: { nome: 'Construção', p: 'casa mansão apartamento prédio edifício torre castelo palácio fortaleza muralha templo santuário igreja catedral capela mosteiro convento escola academia colégio universidade hospital clínica loja restaurante bar taverna estalagem pousada hotel fábrica armazém celeiro cabana choupana barraco ruína ruínas masmorra prisão cadeia arena estádio biblioteca museu teatro cinema delegacia quartel mesquita dojo' },
      interior: { nome: 'Cômodo e interior', p: 'porta portão janela parede teto chão piso muro degrau quarto sala cozinha banheiro corredor escada escadaria porão sótão varanda sacada terraço telhado jardim quintal pátio garagem salão saguão recepção dormitório refeitório enfermaria laboratório escritório biblioteca_particular adega cela calabouço sala_de_aula vestiário' },
      regiao: { nome: 'Região e território', p: 'reino império país nação estado província distrito condado região território capital cidade vila aldeia vilarejo povoado fronteira continente mundo terra colônia feudo' },
      celeste: { nome: 'Céu e espaço', p: 'céu firmamento horizonte espaço planeta lua sol estrela galáxia órbita nave_espacial estação_espacial cosmo universo' },
      fantastico: { nome: 'Plano fantástico', p: 'dimensão plano domínio submundo inferno paraíso limbo abismo_sombrio reino_espiritual mundo_espiritual multiverso portal fenda vazio pesadelo sonho barreira' },
    },
  },
  objeto: {
    nome: 'Objetos', cor: '#7048e8',
    subtipos: {
      arma: { nome: 'Arma', p: 'espada katana lâmina adaga punhal faca machado lança arco flecha besta escudo maça martelo foice tridente alabarda cimitarra sabre florete chicote clava bastão nunchaku shuriken kunai arma pistola revólver rifle fuzil espingarda metralhadora granada bomba canhão munição bala' },
      ferramenta: { nome: 'Ferramenta', p: 'martelo serrote chave_de_fenda alicate pá enxada picareta corda corrente cadeado gancho agulha linha tesoura lupa bússola mapa lanterna vela tocha lampião isqueiro fósforo' },
      vestuario: { nome: 'Roupa', p: 'roupa camisa camiseta blusa casaco jaqueta capa manto túnica vestido saia calça bermuda shorts uniforme quimono kimono yukata armadura capacete luva luvas bota botas sapato sapatos sandália tênis chapéu capuz cachecol gravata cinto meia meias pijama' },
      acessorio: { nome: 'Joia e acessório', p: 'anel colar pulseira brinco medalhão amuleto pingente coroa tiara diadema broche relógio óculos venda máscara faixa fita laço mochila bolsa carteira' },
      mobilia: { nome: 'Móvel', p: 'mesa cadeira cama sofá poltrona banco estante armário gaveta prateleira cômoda escrivaninha baú espelho tapete cortina trono altar lareira futon tatame' },
      recipiente: { nome: 'Recipiente', p: 'copo xícara caneca taça garrafa jarra jarro tigela prato panela caixa caixote cesta saco sacola frasco vidro pote barril balde jarro_de_água' },
      escrita: { nome: 'Escrita e obra', p: 'livro caderno diário carta bilhete mensagem envelope pergaminho grimório manuscrito jornal revista mapa_antigo foto fotografia retrato quadro pintura desenho contrato documento convite' },
      tecnologia: { nome: 'Tecnologia', p: 'celular telefone computador notebook tablet televisão rádio câmera fone tela teclado controle videogame console drone_de_combate chip cartão' },
      veiculo: { nome: 'Veículo', p: 'carro moto motocicleta bicicleta ônibus caminhão trem metrô avião helicóptero barco navio canoa jangada carruagem carroça nave submarino táxi ambulância' },
      musica: { nome: 'Instrumento musical', p: 'violão guitarra piano violino flauta tambor bateria harpa sino trompete baixo shamisen koto' },
      magico: { nome: 'Artefato mágico', p: 'varinha cajado orbe cristal talismã runa selo pergaminho_mágico poção elixir relíquia artefato grimório_proibido dedo_de_sukuna objeto_amaldiçoado' },
      comida: { nome: 'Comida e bebida', p: 'comida pão bolo biscoito arroz feijão carne peixe_assado sopa ramen lámen sushi onigiri fruta maçã laranja chá café leite água vinho cerveja saquê sake suco doce chocolate sorvete refeição jantar almoço café_da_manhã' },
      valor: { nome: 'Dinheiro e valor', p: 'dinheiro moeda nota ouro prata joia tesouro gema diamante rubi esmeralda safira pérola' },
      lazer: { nome: 'Brinquedo e lazer', p: 'boneca boneco bola brinquedo pipa jogo carta_de_baralho dado peão quebra-cabeça' },
    },
  },
  natureza: {
    nome: 'Natureza e matéria', cor: '#0c8599',
    subtipos: {
      planta: { nome: 'Planta', p: 'árvore árvores flor flores rosa lírio girassol cerejeira sakura bambu pinheiro carvalho salgueiro grama capim mato arbusto folha folhas galho galhos raiz tronco semente erva musgo cogumelo vinha hera' },
      fenomeno: { nome: 'Fenômeno e clima', p: 'chuva garoa tempestade trovão relâmpago raio vento brisa ventania tornado furacão neve nevasca granizo neblina névoa nevoeiro geada sol calor frio arco-íris aurora eclipse terremoto maremoto tsunami enchente incêndio fogo chama chamas fumaça faísca' },
      materia: { nome: 'Substância e material', p: 'água sangue lágrima lágrimas suor terra areia pedra rocha barro lama poeira cinza cinzas pó gelo vapor óleo veneno ferro aço madeira vidro couro seda tecido papel metal ouro_líquido' },
    },
  },
  corpo: {
    nome: 'Corpo', cor: '#a61e4d',
    subtipos: {
      parte: { nome: 'Parte do corpo', p: 'cabeça rosto face testa sobrancelha olho olhos pálpebra cílios nariz boca lábio lábios dente dentes língua queixo bochecha orelha pescoço nuca ombro ombros braço braços cotovelo pulso mão mãos dedo dedos unha unhas peito costas barriga estômago cintura quadril perna pernas joelho pé pés tornozelo coração pulmão pele cabelo cabelos garganta coluna espinha' },
      marca: { nome: 'Marca e ferimento', p: 'cicatriz ferida machucado hematoma corte arranhão queimadura tatuagem sarda pinta sinal' },
    },
  },
  grupo: {
    nome: 'Grupos e organizações', cor: '#5c940d',
    subtipos: {
      familia: { nome: 'Família e clã', p: 'família clã linhagem dinastia casa_real' },
      instituicao: { nome: 'Instituição', p: 'escola academia universidade colégio hospital governo conselho tribunal igreja templo_central biblioteca_real guilda associação sociedade' },
      militar: { nome: 'Militar e ordem', p: 'exército tropa tropas batalhão esquadrão pelotão legião guarda ordem cavaleiros milícia frota armada' },
      faccao: { nome: 'Facção', p: 'gangue máfia seita culto bando quadrilha facção rebelião resistência irmandade' },
      equipe: { nome: 'Equipe', p: 'time equipe grupo dupla trio esquadra turma classe tripulação' },
    },
  },
  poder: {
    nome: 'Poderes e magia', cor: '#c2255c',
    subtipos: {
      tecnica: { nome: 'Técnica', p: 'técnica golpe estilo kata postura técnica_inata técnica_amaldiçoada expansão_de_domínio domínio_simples' },
      magia: { nome: 'Magia e feitiço', p: 'magia feitiço encantamento conjuração invocação maldição bênção profecia ilusão barreira_mágica selo_mágico' },
      habilidade: { nome: 'Habilidade e dom', p: 'poder poderes habilidade dom talento quirk aura sexto_sentido visão regeneração' },
      energia: { nome: 'Energia', p: 'energia chakra mana ki qi energia_amaldiçoada energia_reversa reiatsu nen' },
      ritual: { nome: 'Ritual e pacto', p: 'ritual pacto contrato juramento voto sacrifício cerimônia_de_invocação' },
    },
  },
  evento: {
    nome: 'Acontecimentos', cor: '#e8590c',
    subtipos: {
      combate: { nome: 'Combate', p: 'luta batalha guerra duelo combate briga ataque emboscada invasão cerco confronto massacre treino treinamento' },
      celebracao: { nome: 'Celebração', p: 'festa festival baile casamento aniversário banquete celebração formatura natal ano-novo' },
      cerimonia: { nome: 'Cerimônia', p: 'funeral enterro velório cerimônia coroação julgamento execução ritual_de_passagem' },
      desastre: { nome: 'Desastre', p: 'acidente explosão desabamento incêndio_florestal catástrofe tragédia epidemia praga' },
      jornada: { nome: 'Viagem e missão', p: 'viagem jornada missão expedição fuga resgate perseguição caçada busca aventura' },
      encontro: { nome: 'Encontro', p: 'reunião encontro conversa entrevista aula prova exame consulta' },
    },
  },
  tempo: {
    nome: 'Tempo', cor: '#495057',
    subtipos: {
      periodo: { nome: 'Parte do dia', p: 'manhã tarde noite madrugada amanhecer anoitecer entardecer crepúsculo alvorada meio-dia meia-noite' },
      estacao: { nome: 'Estação', p: 'primavera verão outono inverno' },
      duracao: { nome: 'Duração', p: 'segundo minuto hora dia semana mês ano década século instante momento' },
      epoca: { nome: 'Época', p: 'era época idade_média tempos_antigos passado futuro infância juventude velhice' },
    },
  },
  abstrato: {
    nome: 'Ideias e valores', cor: '#868e96',
    subtipos: {
      valor: { nome: 'Valor e ideal', p: 'honra justiça liberdade verdade lealdade coragem vingança paz poder_absoluto destino sorte fé esperança glória' },
      relacao: { nome: 'Relação', p: 'amizade amor rivalidade inimizade aliança promessa dívida traição confiança' },
      segredo: { nome: 'Segredo e informação', p: 'segredo mistério enigma pista rumor boato lenda notícia verdade_oculta' },
    },
  },
};

/** Substantivos de pessoa: com artigo e sem nome próprio viram personagem sem nome ("o velho"). */
export const PESSOAS_COMUNS = `homem mulher velho velha idoso idosa garoto garota menino menina moço moça rapaz jovem criança bebê
  senhor senhora sujeito cara estranho estranha desconhecido desconhecida forasteiro forasteira viajante andarilho
  soldado soldada guarda guerreiro guerreira cavaleiro samurai ninja mercenário mercenária caçador caçadora
  médico médica enfermeiro enfermeira professor professora mestre mestra aluno aluna estudante sensei padre freira
  monge sacerdote sacerdotisa feiticeiro feiticeira bruxo bruxa mago maga rei rainha príncipe princesa imperador
  imperatriz lorde dama general capitão capitã comandante policial detetive ladrão ladra assassino assassina
  mendigo mendiga vendedor vendedora comerciante taberneiro taberneira servo serva criado criada mordomo
  irmão irmã pai mãe filho filha avô avó tio tia primo prima neto neta marido esposa noivo noiva
  líder chefe herói heroína vilão vilã inimigo inimiga aliado aliada sobrevivente prisioneiro prisioneira
  pescador pescadora fazendeiro fazendeira ferreiro motorista piloto marinheiro pirata mensageiro espião espiã`;

export const COLETIVOS = 'multidão povo soldados guardas aldeões moradores alunos estudantes pessoas homens mulheres crianças inimigos aliados feiticeiros bruxos monges sacerdotes piratas bandidos cavaleiros guerreiros espectadores clientes passageiros';

/** Plural simples do português. */
export function plural(p) {
  if (/ão$/.test(p)) return [p.replace(/ão$/, 'ões'), p.replace(/ão$/, 'ães'), p.replace(/ão$/, 'ãos')];
  if (/[aeiouáéíóúâêô]$/.test(p)) return [p + 's'];
  if (/m$/.test(p)) return [p.replace(/m$/, 'ns')];
  if (/al$/.test(p)) return [p.replace(/al$/, 'ais')];
  if (/el$/.test(p)) return [p.replace(/el$/, 'éis')];
  if (/ol$/.test(p)) return [p.replace(/ol$/, 'óis')];
  if (/il$/.test(p)) return [p.replace(/il$/, 'is')];
  if (/[rz]$/.test(p)) return [p + 'es'];
  if (/s$/.test(p)) return [p];
  return [p + 's'];
}
