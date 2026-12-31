/**
 * Motor procedural — VA-B01: ambientações. Cada uma diz a época (para o verificador de anacronismo), como se formam
 * os nomes, que lugares existem (com o papel de cada um: habitado, selvagem, sagrado, passagem) e que coisas existem,
 * por tipo de entidade. Nada aqui é de uma obra: são moldes para qualquer história. Módulo só de dados.
 *   {N} no molde = um nome gerado (VA-B02)
 */
export const AMBIENTACOES = Object.freeze({
  fantasia: {
    nome: 'fantasia', epoca: 'medieval', temPoder: true,
    nomes: { silabas: ['ar', 'el', 'ri', 'on', 'da', 'mi', 'ka', 'lo', 've', 'sa', 'ra', 'tha', 'li', 'mor', 'en', 'is', 'al', 'dru'], m: ['an', 'or', 'in', 'us', 'ric', 'el'], f: ['a', 'ia', 'ella', 'ys', 'ine', 'wen'] },
    lugares: [
      { molde: 'vila de {N}', papel: 'habitado', genero: 'f' }, { molde: 'floresta de {N}', papel: 'selvagem', genero: 'f' }, { molde: 'templo de {N}', papel: 'sagrado', genero: 'm' },
      { molde: 'castelo de {N}', papel: 'habitado', genero: 'm' }, { molde: 'desfiladeiro de {N}', papel: 'passagem', genero: 'm' }, { molde: 'pântano de {N}', papel: 'selvagem', genero: 'm' },
      { molde: 'porto de {N}', papel: 'passagem', genero: 'm' }, { molde: 'ruínas de {N}', papel: 'sagrado', genero: 'f', plural: true },
    ],
    coisas: {
      objeto: ['espada antiga', 'amuleto de prata', 'mapa rasgado', 'anel de pedra negra', 'cálice dourado', 'livro de capa de couro', 'chave de ferro'],
      veiculo: ['Andorinha', 'Corvo Cinzento', 'Estrela do Norte'], criatura: ['lobo gigante', 'dragão jovem', 'grifo ferido', 'serpente do pântano', 'urso de pelo branco'],
      especie: ['elfos', 'anões', 'gigantes'], grupo: ['Irmandade de {N}', 'Companhia de {N}'], organizacao: ['Guarda Real', 'Ordem de {N}', 'Conselho dos Magos'],
      entidade: ['Espírito de {N}', 'Deusa do Lago', 'Sombra Antiga'], tecnica: ['Chama de {N}', 'Lâmina do Vento', 'Escudo de Luz'],
      evento: ['Festival da Colheita', 'Torneio de {N}'], titulo: ['cavaleiro da coroa', 'capitã da guarda', 'guardião do templo'], recurso: ['moedas de ouro', 'provisões'],
    },
  },
  moderno: {
    nome: 'moderno', epoca: 'atual', temPoder: false,
    nomes: { proprios: { m: ['Bruno', 'Diego', 'Felipe', 'Igor', 'Lucas', 'Otávio', 'Rafael', 'Tiago', 'Caio', 'Henrique', 'Vítor', 'André'], f: ['Ana', 'Carla', 'Elisa', 'Helena', 'Júlia', 'Marina', 'Nina', 'Paula', 'Sofia', 'Vera', 'Lívia', 'Beatriz'] }, silabas: ['vi', 'la', 'mon', 'ter', 'san', 'bel', 'ri', 'cam', 'por', 'al'], m: ['o', 'ão'], f: ['a', 'ina'] },
    lugares: [
      { molde: 'bairro {N}', papel: 'habitado', genero: 'm' }, { molde: 'parque {N}', papel: 'selvagem', genero: 'm' }, { molde: 'capela de {N}', papel: 'sagrado', genero: 'f' },
      { molde: 'centro de {N}', papel: 'habitado', genero: 'm' }, { molde: 'estação {N}', papel: 'passagem', genero: 'f' }, { molde: 'escola {N}', papel: 'habitado', genero: 'f' },
      { molde: 'mata de {N}', papel: 'selvagem', genero: 'f' },
    ],
    coisas: {
      objeto: ['caderno de capa azul', 'chave do arquivo', 'pen drive', 'foto antiga', 'relógio do avô', 'carta sem remetente'],
      veiculo: ['Fusca Azul', 'Corcel Velho', 'Barco do Seu Zé'], criatura: ['cão de rua', 'gato preto'],
      especie: [], grupo: ['Turma da {N}', 'Banda {N}'], organizacao: ['Polícia Civil', 'Colégio {N}', 'Construtora {N}'],
      entidade: [], tecnica: [], evento: ['Festa Junina da {N}', 'Feira de Ciências'], titulo: ['capitã do time', 'gerente da loja', 'representante da turma'], recurso: ['economias', 'dinheiro do mês'],
    },
  },
  sobrenatural: {
    nome: 'sobrenatural', epoca: 'atual', temPoder: true,
    nomes: { proprios: { m: ['Davi', 'Marcos', 'Renato', 'Samuel', 'Túlio', 'Gabriel', 'Lauro', 'Ícaro'], f: ['Alice', 'Clara', 'Irene', 'Laura', 'Olívia', 'Rita', 'Selma', 'Teresa'] }, silabas: ['mor', 'ce', 'ga', 'lu', 'tre', 'vo', 'na', 'si'], m: ['o', 'us'], f: ['a', 'ia'] },
    lugares: [
      { molde: 'cidadezinha de {N}', papel: 'habitado', genero: 'f' }, { molde: 'bosque de {N}', papel: 'selvagem', genero: 'm' }, { molde: 'igreja velha de {N}', papel: 'sagrado', genero: 'f' },
      { molde: 'casarão {N}', papel: 'habitado', genero: 'm' }, { molde: 'cemitério de {N}', papel: 'sagrado', genero: 'm' }, { molde: 'estrada de {N}', papel: 'passagem', genero: 'f' },
    ],
    coisas: {
      objeto: ['diário manchado', 'espelho de mão', 'chave enferrujada', 'boneca de pano', 'fotografia rasgada'],
      veiculo: ['Caminhonete Velha'], criatura: ['cão sem olhos', 'vulto do bosque', 'corvo que fala'],
      especie: [], grupo: ['Clube de {N}', 'Família {N}'], organizacao: ['Paróquia de {N}', 'Polícia Local'],
      entidade: ['Coisa do Porão', 'Espírito de {N}', 'Mulher de Branco'], tecnica: ['oração de proteção', 'sal na soleira'],
      evento: ['Festa da Padroeira', 'Noite de Finados'], titulo: ['zeladora da igreja', 'delegado da cidade'], recurso: ['velas', 'sal grosso'],
    },
  },
  ficcaoCientifica: {
    nome: 'ficção científica', epoca: 'futurista', temPoder: true,
    nomes: { silabas: ['ka', 'zo', 'ri', 'xa', 'te', 'nu', 'vo', 'ly', 'qu', 'sen', 'dar', 'ix'], m: ['on', 'ar', 'ex', 'us'], f: ['a', 'ys', 'ia', 'elle'] },
    lugares: [
      { molde: 'estação {N}', papel: 'habitado', genero: 'f' }, { molde: 'colônia {N}', papel: 'habitado', genero: 'f' }, { molde: 'deserto de {N}', papel: 'selvagem', genero: 'm' },
      { molde: 'santuário de {N}', papel: 'sagrado', genero: 'm' }, { molde: 'cinturão de {N}', papel: 'passagem', genero: 'm' }, { molde: 'cúpula {N}', papel: 'habitado', genero: 'f' },
    ],
    coisas: {
      objeto: ['cristal de dados', 'chip de memória', 'mapa estelar', 'bússola gravitacional', 'cápsula selada'],
      veiculo: ['Nave {N}', 'Cargueiro Aurora', 'Cápsula Sete'], criatura: ['drone de caça', 'besta das areias', 'criatura de vidro'],
      especie: ['androides', 'ciborgues', '{N}ianos'], grupo: ['Tripulação da {N}', 'Esquadrão {N}'], organizacao: ['Federação de {N}', 'Corporação {N}', 'Patrulha Orbital'],
      entidade: ['Inteligência {N}', 'Voz do Vazio'], tecnica: ['implante de reflexos', 'escudo de plasma', 'salto de fase'],
      evento: ['Eclipse de {N}', 'Corrida Orbital'], titulo: ['comandante da frota', 'piloto-chefe'], recurso: ['créditos', 'combustível'],
    },
  },
});
/** VA-B01: a ambientação da ficha, ou a do tom quando a ficha não diz. */
const DO_TOM = { aventura: 'fantasia', terror: 'sobrenatural', misterio: 'moderno', romance: 'moderno', drama: 'moderno', comedia: 'moderno' };
const SINONIMOS = { fantasia: 'fantasia', medieval: 'fantasia', moderno: 'moderno', atual: 'moderno', urbano: 'moderno', sobrenatural: 'sobrenatural', terror: 'sobrenatural', 'ficcao cientifica': 'ficcaoCientifica', ficcaocientifica: 'ficcaoCientifica', scifi: 'ficcaoCientifica', 'sci-fi': 'ficcaoCientifica', futurista: 'ficcaoCientifica' };
export function ambientacaoDe(ficha = {}, tom = 'aventura') {
  const s = String(ficha.ambientacao || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  return SINONIMOS[s] || (AMBIENTACOES[ficha.ambientacao] ? ficha.ambientacao : DO_TOM[tom] || 'fantasia');
}
