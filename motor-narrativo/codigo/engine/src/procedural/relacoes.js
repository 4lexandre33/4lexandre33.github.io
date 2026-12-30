/**
 * Motor procedural — BP-C01 a BP-C03: relações, correlações, fios e ramificações entre as 226 funções.
 *
 * O peso de uma função logo depois de outra é o produto de:
 *   afinidade entre as famílias (AFINIDADE) × correlação declarada entre as duas funções (CORRELACOES)
 *   × gosto do tom pela família (TOM_FAMILIA) × puxão dos fios abertos que ela paga × memória (quanto já entrou).
 * As vagas da sequência (ação, conflito, desfecho, reação, dilema, decisão) têm listas próprias (VAGAS); as funções
 * de interlúdio saem do grafo. Módulo só de dados e funções puras.
 */
import { CATALOGO, POR_ID, FIOS } from './catalogo.js';

/** Afinidade entre famílias (de → para). O que não está aqui vale 1. */
const AF = {
  1: { 2: 1.5, 3: 1.3, 13: 1.2 }, 2: { 2: 0.6, 3: 1.2, 9: 1.3, 4: 1.2 }, 3: { 3: 0.5, 8: 1.5, 7: 1.3, 13: 1.2 },
  4: { 4: 0.6, 12: 1.3, 8: 1.2 }, 7: { 7: 0.4, 8: 1.4, 15: 1.4, 13: 1.2 }, 8: { 8: 0.7, 7: 1.3, 13: 1.4, 12: 1.2 },
  9: { 9: 0.8, 7: 1.3, 10: 1.3 }, 10: { 10: 0.5, 9: 1.3, 4: 1.4, 7: 1.2 }, 12: { 12: 0.5, 13: 1.4, 8: 1.3 },
  13: { 13: 0.6, 8: 1.5, 3: 1.2, 9: 1.2 }, 14: { 14: 0.9, 8: 1.3, 9: 1.3, 2: 1.4 }, 15: { 15: 0.3, 7: 1.4, 8: 1.2 },
};
export const afinidade = (de, para) => AF[de]?.[para] ?? 1;
/** Correlações: depois de `de`, a função `para` fica mais provável (peso > 1) ou menos (peso < 1). */
export const CORRELACOES = Object.freeze([
  ['encontro', 'primeiraImpressao', 4], ['primeiraImpressao', 'atrito', 2], ['atrito', 'conversa', 2], ['conversa', 'amizade', 2],
  ['atracao', 'tensaoRomantica', 4], ['tensaoRomantica', 'ciume', 2], ['tensaoRomantica', 'confissao', 3], ['ciume', 'malEntendido', 2],
  ['pista', 'investigacao', 3], ['investigacao', 'pista', 3], ['pistaFalsa', 'investigacao', 2], ['testemunho', 'pista', 2], ['documento', 'pista', 2], ['boato', 'investigacao', 2],
  ['lore', 'sistemaDePoder', 2], ['regraDoMundo', 'costume', 2], ['lugar', 'atmosfera', 2], ['clima', 'atmosfera', 2], ['criatura', 'medo', 2],
  ['presagio', 'suspense', 3], ['suspense', 'susto', 3], ['prenuncio', 'sonho', 2], ['aproximacaoDoPerigo', 'suspense', 3],
  ['apresentacaoDoAntagonista', 'demonstracaoDeForca', 3], ['demonstracaoDeForca', 'ameaca', 2], ['ameaca', 'prazo', 3], ['lacaio', 'avancoDoPlano', 2], ['corteParalelo', 'avancoDoPlano', 3],
  ['plano', 'preparacao', 3], ['preparacao', 'treino', 3], ['treino', 'montagem', 2], ['conselho', 'mentoria', 2], ['recrutamento', 'lacoDeGrupo', 2],
  ['memoria', 'flashback', 3], ['flashback', 'ferida', 2], ['passado', 'ferida', 2], ['culpa', 'conversaConsigo', 2], ['luto', 'aceitacao', 2], ['epifania', 'mudancaDeObjetivo', 2],
  ['despedida', 'passagemDeTempo', 2], ['passagemDeTempo', 'carta', 2], ['carta', 'reencontro', 2], ['visita', 'conversa', 2], ['refeicao', 'conversa', 2], ['celebracao', 'humorDeSituacao', 2],
  ['divida', 'protecao', 2], ['temaEnunciado', 'contraste', 2], ['espelho', 'escolhaMoral', 2], ['escolhaMoral', 'consequenciaMoral', 3],
  ['chegada', 'reacaoAoForasteiro', 3], ['chegada', 'reconhecimentoDoCanone', 4], ['reencarnacao', 'reconhecimentoDoCanone', 4], ['reconhecimentoDoCanone', 'encontroComCanonico', 3],
  ['encontroComCanonico', 'conhecimentoDoFuturo', 2], ['conhecimentoDoFuturo', 'cenaCanonica', 2], ['choqueDeRegras', 'poderDeOutroMundo', 2], ['identidadeRevelada', 'confiancaQuebrada', 2],
  ['respiro', 'contemplacao', 2], ['alivioComico', 'alivioComico', 0.1], ['susto', 'alivioComico', 1.5], ['noticia', 'choque', 2], ['fofoca', 'boato', 2],
]);
const COR = new Map(CORRELACOES.map(([a, b, p]) => [`${a}>${b}`, p]));
export const correlacao = (de, para) => COR.get(`${de}>${para}`) ?? 1;
/** Quanto cada tom gosta de cada família. */
export const TOM_FAMILIA = Object.freeze({
  aventura: { 2: 1.5, 5: 1.4, 12: 1.2, 10: 1.2 }, drama: { 7: 1.6, 8: 1.5, 15: 1.4, 13: 1.2 }, terror: { 12: 1.6, 10: 1.5, 2: 1.3, 9: 1.2, 13: 0.6 },
  romance: { 8: 1.9, 13: 1.4, 7: 1.3, 10: 0.7 }, misterio: { 9: 2, 3: 1.2, 10: 1.2 }, comedia: { 12: 1.5, 13: 1.6, 8: 1.3, 7: 0.7 },
});
/** Funções de cada vaga da sequência. As famílias 5, 6 e 11 só entram por estas vagas ou pelo arco. */
export const VAGAS = Object.freeze({
  acao: ['tentativa', 'infiltracao', 'investigacao', 'perseguicao', 'sabotagem', 'competicao', 'prova', 'negociacao', 'interrogatorio', 'usoDePoder', 'resgate', 'fuga', 'duelo', 'luta'],
  conflito: ['obstaculo', 'armadilha', 'emboscada', 'enigma', 'confronto', 'luta', 'cerco', 'perseguicao', 'batalha', 'usoDePoder', 'despertar'],
  desfecho: { sim: ['sim', 'sucessoPorAcaso'], simMas: ['simMas', 'vitoriaPirrica', 'empate'], nao: ['nao', 'falhaReveladora', 'vitoriaAdiada', 'retirada'], naoEPior: ['naoEPior', 'captura', 'vitoriaDoAntagonista', 'intervencao'] },
  reacao: { sim: ['reacao', 'alivio', 'reflexao'], simMas: ['reacao', 'alivio', 'reflexao'], nao: ['reacao', 'vergonha', 'culpa', 'choque'], naoEPior: ['choque', 'reacao', 'culpa', 'luto'] },
  dilema: ['dilema', 'conversaConsigo', 'reflexao', 'autoengano'],
  decisao: ['decisao'],
  climaxConflito: ['golpeFinal', 'duelo', 'luta', 'batalha', 'usoDePoder'],
});
const PROPRIAS_DE_VAGA = new Set([5, 6, 11]);
const SO_NO_ARCO = new Set(['abertura', 'prologo', 'fecho', 'epilogo', 'chegada', 'reencarnacao', 'apresentacao', 'objetivo', 'chamado', 'decisao', 'reacao', 'dilema', 'perguntaAberta', 'transicao']);
/** Funções que o grafo oferece como interlúdio entre as sequências. */
export const INTERLUDIOS = Object.freeze(CATALOGO.filter((f) => !PROPRIAS_DE_VAGA.has(f.familia) && !SO_NO_ARCO.has(f.id) && !f.fim).map((f) => f.id));

/** Fios que esta função paga entre os abertos. */
export const fiosQuePaga = (id, abertos) => abertos.filter((fi) => (FIOS[fi.tipo]?.pagam || []).includes(id));
/**
 * Peso de `para` logo depois de `de`, no contexto: tom, fios abertos, progresso da história (0 a 1) e usos na memória.
 * Zero quando a função já entrou todas as vezes que podia, é de fanfic sem viajante, ou exige um fio que não está aberto.
 */
export function pesoTransicao(de, para, { tom = 'aventura', abertos = [], progresso = 0, usos = {}, fanfic = false, ultimaFamilia = null } = {}) {
  const f = POR_ID[para]; if (!f) return 0;
  if (f.fanfic && !fanfic) return 0;
  if (f.vezes != null && (usos[para] || 0) >= f.vezes) return 0;
  const paga = fiosQuePaga(para, abertos).length;
  if (f.exigeFio && !paga) return 0;
  const famDe = POR_ID[de]?.familia ?? 1;
  let p = afinidade(famDe, f.familia) * correlacao(de, para) * (TOM_FAMILIA[tom]?.[f.familia] ?? 1);
  if (paga) p *= 2 + 6 * progresso;
  if (f.abre && progresso > 0.7) p *= 0.15;
  if (f.abre && abertos.some((x) => x.tipo === f.abre)) p *= 0.3;
  p /= 1 + 2 * (usos[para] || 0);
  if (ultimaFamilia != null && f.familia === ultimaFamilia) p *= 0.5;
  return p;
}
/** O grafo inteiro: para cada função de interlúdio, as que podem vir depois com peso positivo num contexto neutro. */
export function grafoDeRelacoes({ fanfic = true } = {}) {
  const nos = [...INTERLUDIOS];
  const arestas = {};
  for (const a of nos) arestas[a] = nos.filter((b) => pesoTransicao(a, b, { fanfic, abertos: Object.keys(FIOS).map((tipo) => ({ tipo })) }) > 0);
  return { nos, arestas };
}
