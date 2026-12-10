/**
 * Terceiro nível da taxonomia: subtipos dos subtipos.
 *
 * Função → subtipo → sub-subtipo. Ex.: Interiorizar → emoção → medo; Focalizar → percepção → audição.
 * O léxico grande liga dezenas de milhares de palavras a um sub-subtipo pelos hiperônimos do WordNet
 * (tools/construir-lexico.py, ÂNCORAS); a lista abaixo dá os nomes e as palavras de exemplo.
 */
export const TAXONOMIA3 = {
  'focalizar.percepcao': {
    visao: 'Visão', audicao: 'Audição', olfato: 'Olfato', paladar: 'Paladar', tato: 'Tato', sensacao: 'Sensação do corpo',
  },
  'interiorizar.emocao': {
    alegria: 'Alegria', tristeza: 'Tristeza', medo: 'Medo', ansiedade: 'Ansiedade', raiva: 'Raiva', nojo: 'Nojo', surpresa: 'Surpresa',
    amor: 'Amor', odio: 'Ódio', vergonha: 'Vergonha', culpa: 'Culpa', esperanca: 'Esperança', ciume: 'Ciúme', orgulho: 'Orgulho',
    solidao: 'Solidão', calma: 'Calma',
  },
  'interiorizar.pensamento': { raciocinio: 'Raciocínio e reflexão', deducao: 'Dedução e conclusão', crenca: 'Crença e suposição', compreensao: 'Compreensão e percepção de algo' },
  'interiorizar.memoria': { lembranca: 'Lembrança', esquecimento: 'Esquecimento', reconhecimento: 'Reconhecimento', nostalgia: 'Saudade e nostalgia' },
  'interiorizar.corpo': { dor: 'Dor', fome: 'Fome e sede', cansaco: 'Cansaço e sono', nausea: 'Náusea e tontura', arrepio: 'Arrepio e frio por dentro', coracao: 'Coração e respiração' },
  'interiorizar.desejo': { vontade: 'Vontade e anseio', intencao: 'Intenção e plano', necessidade: 'Necessidade' },
  'interiorizar.decisao': { escolha: 'Escolha', resolucao: 'Resolução', renuncia: 'Desistência e renúncia', aceitacao: 'Aceitação' },
  'interiorizar.duvida': { incerteza: 'Incerteza e hesitação', suspeita: 'Suspeita e desconfiança', pergunta: 'Pergunta a si mesmo', confusao: 'Confusão' },
  'interiorizar.imaginacao': { sonho: 'Sonho e devaneio', fantasia: 'Imaginar e fantasiar', pesadelo: 'Pesadelo e delírio' },
  'interiorizar.intuicao': { pressentimento: 'Pressentimento', instinto: 'Instinto' },
  'representar.movimento': {
    marcha: 'Andar', corrida: 'Correr', salto: 'Saltar', queda: 'Cair', subida: 'Subir e escalar', rastejo: 'Rastejar', nado: 'Nadar', deslocamento: 'Deslocar-se',
  },
  'representar.acao': {
    golpe: 'Golpear', ferimento: 'Ferir e cortar', agarrar: 'Agarrar e segurar', puxar: 'Puxar', lancar: 'Lançar', luta: 'Lutar', ataque: 'Atacar',
  },
  'representar.gesto': {
    sorriso: 'Sorrir', choro: 'Chorar', riso: 'Rir', suspiro: 'Suspirar', tremor: 'Tremer', rubor: 'Corar', careta: 'Franzir e fazer careta', aceno: 'Acenar',
  },
  'representar.fala_relatada': {
    grito: 'Gritar', sussurro: 'Sussurrar', pergunta: 'Perguntar', resposta: 'Responder', ordem: 'Ordenar', gagueira: 'Gaguejar',
  },
  'descrever.sensorial': {
    cor: 'Cor', luz: 'Luz e sombra', som: 'Som', cheiro: 'Cheiro', textura: 'Textura', temperatura: 'Temperatura', clima: 'Clima',
  },
  'avaliar.juizo': { positivo: 'Juízo positivo', negativo: 'Juízo negativo', belo: 'Belo', feio: 'Feio' },
  'expor.relacao': { parentesco: 'Parentesco' },
};

/** Nome de um sub-subtipo ("interiorizar.emocao.medo" → "Medo"). */
export function nome3(chave) {
  if (!chave) return '';
  const p = chave.split('.');
  const t = TAXONOMIA3[p[0] + '.' + p[1]];
  return (t && t[p[2]]) || p[2] || '';
}

/** Gestos e sensações que mostram cada emoção (para "mostre, não conte"). */
export const GESTOS_POR_EMOCAO = {
  alegria: ['abriu um sorriso largo', 'riu sem motivo', 'os olhos brilharam'],
  tristeza: ['um nó se formou na garganta', 'os olhos marejaram', 'baixou a cabeça'],
  medo: ['engoliu em seco', 'as mãos suavam', 'deu um passo para trás'],
  ansiedade: ['mordeu o lábio', 'olhou o relógio de novo', 'andou de um lado para o outro'],
  raiva: ['cerrou os punhos', 'rangeu os dentes', 'o maxilar travou'],
  nojo: ['torceu o nariz', 'o estômago revirou', 'afastou o prato'],
  surpresa: ['arregalou os olhos', 'a boca ficou aberta', 'parou no meio do passo'],
  amor: ['não conseguiu parar de olhar', 'sorriu sem perceber', 'o coração disparou'],
  odio: ['o olhar endureceu', 'cuspiu as palavras', 'apertou a mandíbula'],
  vergonha: ['ficou vermelho até as orelhas', 'baixou os olhos', 'escondeu o rosto nas mãos'],
  culpa: ['não conseguiu sustentar o olhar', 'a voz falhou', 'apertou as mãos no colo'],
  esperanca: ['endireitou os ombros', 'segurou a respiração', 'olhou para a porta mais uma vez'],
  ciume: ['apertou o copo com força', 'fingiu não olhar', 'o sorriso saiu torto'],
  orgulho: ['ergueu o queixo', 'estufou o peito', 'sorriu de canto'],
  solidao: ['olhou para a cadeira vazia', 'o silêncio pesou', 'abraçou os próprios joelhos'],
  calma: ['os ombros relaxaram', 'respirou fundo', 'a voz saiu mansa'],
};

/** Atmosfera de uma cena pela soma dos sub-subtipos (campo semântico). */
export const ATMOSFERAS = [
  { nome: 'tensa', sinais: ['medo', 'ansiedade', 'surpresa', 'tremor', 'sussurro'] },
  { nome: 'violenta', sinais: ['raiva', 'odio', 'golpe', 'ferimento', 'luta', 'ataque', 'grito'] },
  { nome: 'melancólica', sinais: ['tristeza', 'solidao', 'culpa', 'choro', 'suspiro'] },
  { nome: 'afetuosa', sinais: ['amor', 'alegria', 'sorriso', 'riso', 'esperanca'] },
  { nome: 'calma', sinais: ['calma', 'marcha'] },
  { nome: 'sombria', sinais: ['luz:escuro', 'temperatura:frio', 'nojo', 'feio'] },
];

/** Exemplos prontos de cada sentido, para sugerir quando a cena só usa a visão. */
export const EXEMPLOS_SENTIDOS = {
  som: ['o rangido da madeira', 'um zumbido distante', 'o eco dos passos'],
  cheiro: ['cheiro de mofo', 'um aroma de café', 'o fedor de ferrugem'],
  textura: ['a parede áspera', 'o tecido macio', 'o corrimão pegajoso'],
  temperatura: ['o ar gelado', 'um calor abafado', 'o chão frio sob os pés'],
  paladar: ['gosto de sangue na boca', 'o amargo do chá'],
};
