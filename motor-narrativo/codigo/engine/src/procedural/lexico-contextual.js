/**
 * Motor procedural — VA-B05 e VA-B06: léxico contextual. Os blocos são genéricos; as palavras que dependem da história
 * (substantivos de época e de lugar, adjetivos, advérbios, locuções verbais) entram por variável léxica e são escolhidas
 * pela ambientação, pelo tom e pelo papel do lugar, sempre pela semente do bloco (determinístico).
 *
 *   {~categoria}         a palavra (substantivo sem artigo, adjetivo no masculino, advérbio, locução)
 *   {~categoria.o}       com artigo: o, a, os, as · .um um, uma · .no .do .ao .pelo contraem · .para "para o"
 *   {~categoria/A}       adjetivo concordando com o gênero da variável A (ou de qualquer outra letra do bloco)
 *   {~@:frio|fria}       concorda com o último substantivo léxico do movimento · .num "num, numa"
 *
 * Cada categoria tem a forma "padrao": a palavra que o movimento usava antes, para quem escreve sem ambientação
 * (preenchimento automático desligado) ter o mesmo texto de antes. Palavras próprias; nada de obra nenhuma.
 */
import { contrairPrep } from '../morfologia.js';

const S = (s, g = 'm', p = false) => ({ s, g, p });
const J = (m, f) => ({ m, f: f || m });
export const LEXICO = Object.freeze({
  /* substantivos por ambientação */
  marcadorTempo: { classe: 'sub', padrao: [S('relógio')], fantasia: [S('relógio de sol'), S('sino da torre'), S('relógio da torre')], moderno: [S('relógio'), S('relógio da parede'), S('celular')], sobrenatural: [S('relógio da parede'), S('relógio de corda'), S('pêndulo')], ficcaoCientifica: [S('cronômetro do painel'), S('contador da estação'), S('relógio de bordo')] },
  relogioParede: { classe: 'sub', padrao: [S('relógio da parede')], fantasia: [S('relógio da torre'), S('ampulheta da sala', 'f')], moderno: [S('relógio da parede'), S('relógio da cozinha')], sobrenatural: [S('relógio de pêndulo'), S('relógio da parede')], ficcaoCientifica: [S('relógio de bordo'), S('cronômetro do painel')] },
  tempoCorrendo: { classe: 'sub', padrao: [S('relógio')], fantasia: [S('tempo'), S('dia')], moderno: [S('relógio'), S('tempo')], sobrenatural: [S('relógio'), S('tempo')], ficcaoCientifica: [S('contador'), S('tempo')] },
  imagemAntiga: { classe: 'sub', padrao: [S('fotografia antiga', 'f')], fantasia: [S('retrato antigo'), S('pintura antiga', 'f')], moderno: [S('fotografia antiga', 'f'), S('foto antiga', 'f')], sobrenatural: [S('fotografia amarelada', 'f'), S('retrato antigo')], ficcaoCientifica: [S('holograma antigo'), S('imagem de arquivo', 'f')] },
  fonteDeLuz: { classe: 'sub', padrao: [S('vela', 'f')], fantasia: [S('vela', 'f'), S('tocha', 'f'), S('lamparina', 'f')], moderno: [S('abajur'), S('lâmpada', 'f'), S('luz do corredor', 'f')], sobrenatural: [S('vela', 'f'), S('lanterna', 'f'), S('lâmpada que piscava', 'f')], ficcaoCientifica: [S('luz de emergência', 'f'), S('painel aceso'), S('feixe azul')] },
  imagem: { classe: 'sub', padrao: [S('fotografia', 'f')], fantasia: [S('retrato pintado'), S('desenho a carvão'), S('miniatura')], moderno: [S('fotografia', 'f'), S('foto', 'f'), S('foto no celular', 'f')], sobrenatural: [S('fotografia amarelada', 'f'), S('retrato da família'), S('foto rasgada', 'f')], ficcaoCientifica: [S('holograma'), S('imagem de arquivo', 'f'), S('registro visual')] },
  janela: { classe: 'sub', padrao: [S('vidro')], fantasia: [S('postigo'), S('vitral'), S('batente de madeira')], moderno: [S('vidro'), S('vidraça', 'f')], sobrenatural: [S('vidro embaçado'), S('vidraça', 'f'), S('vidro rachado')], ficcaoCientifica: [S('visor'), S('vidro')] },
  mensagem: { classe: 'sub', padrao: [S('mensagem', 'f')], fantasia: [S('carta', 'f'), S('bilhete'), S('pergaminho')], moderno: [S('mensagem', 'f'), S('mensagem no celular', 'f'), S('bilhete')], sobrenatural: [S('bilhete'), S('carta', 'f'), S('mensagem', 'f')], ficcaoCientifica: [S('transmissão', 'f'), S('mensagem cifrada', 'f'), S('sinal')] },
  montaria: { classe: 'sub', padrao: [S('cavalo cansado')], fantasia: [S('cavalo cansado'), S('mula suada', 'f'), S('feno molhado')], moderno: [S('motor quente'), S('ônibus velho'), S('gasolina', 'f')], sobrenatural: [S('terra molhada', 'f'), S('carro velho'), S('cachorro molhado')], ficcaoCientifica: [S('óleo queimado'), S('propulsor quente'), S('metal aquecido')] },
  via: { classe: 'sub', padrao: [S('calçada', 'f')], fantasia: [S('praça', 'f'), S('rua de pedra', 'f'), S('soleira', 'f')], moderno: [S('calçada', 'f'), S('esquina', 'f'), S('avenida', 'f')], sobrenatural: [S('rua deserta', 'f'), S('calçada', 'f'), S('estrada', 'f')], ficcaoCientifica: [S('passarela', 'f'), S('corredor metálico'), S('plataforma', 'f')] },
  letreiro: { classe: 'sub', padrao: [S('letreiro')], fantasia: [S('tabuleta', 'f'), S('placa de madeira', 'f'), S('estandarte')], moderno: [S('letreiro'), S('luminoso'), S('outdoor')], sobrenatural: [S('letreiro'), S('placa', 'f'), S('anúncio')], ficcaoCientifica: [S('painel de anúncios'), S('letreiro holográfico'), S('aviso luminoso')] },
  recipiente: { classe: 'sub', padrao: [S('garrafa', 'f')], fantasia: [S('cântaro'), S('odre'), S('caneca', 'f')], moderno: [S('garrafa', 'f'), S('lata', 'f'), S('copo')], sobrenatural: [S('garrafa', 'f'), S('pote'), S('xícara', 'f')], ficcaoCientifica: [S('frasco'), S('cápsula', 'f'), S('cilindro')] },
  comida: { classe: 'sub', padrao: [S('pão quente')], fantasia: [S('pão quente'), S('ensopado'), S('queijo de cabra')], moderno: [S('café coado'), S('pão na chapa'), S('bolo de fubá')], sobrenatural: [S('café requentado'), S('sopa rala', 'f'), S('pão velho')], ficcaoCientifica: [S('ração concentrada', 'f'), S('caldo sintético'), S('pão de algas')] },
  cafe: { classe: 'sub', padrao: [S('café')], fantasia: [S('taverna', 'f'), S('estalagem', 'f'), S('mercado')], moderno: [S('café'), S('padaria', 'f'), S('lanchonete', 'f')], sobrenatural: [S('bar da estrada'), S('padaria', 'f'), S('café')], ficcaoCientifica: [S('refeitório'), S('cantina', 'f'), S('bar orbital')] },
  somDeFundo: { classe: 'sub', padrao: [S('sino distante')], fantasia: [S('sino distante'), S('martelo do ferreiro'), S('canto dos galos')], moderno: [S('barulho do trânsito'), S('rádio do vizinho'), S('latido distante')], sobrenatural: [S('latido distante'), S('rangido das tábuas'), S('vento nas frestas')], ficcaoCientifica: [S('zumbido das máquinas'), S('alarme distante'), S('ronco dos motores')] },
  autoridade: { classe: 'sub', padrao: [S('guarda', 'm')], fantasia: [S('guarda'), S('soldados do rei', 'm', true), S('arauto')], moderno: [S('polícia', 'f'), S('segurança'), S('fiscal')], sobrenatural: [S('delegado'), S('padre'), S('polícia', 'f')], ficcaoCientifica: [S('patrulha', 'f'), S('drone de vigia'), S('oficial de bordo')] },
  roupa: { classe: 'sub', padrao: [S('casaco')], fantasia: [S('capa', 'f'), S('túnica', 'f'), S('manto')], moderno: [S('casaco'), S('jaqueta', 'f'), S('moletom')], sobrenatural: [S('casaco escuro'), S('xale'), S('capa de chuva', 'f')], ficcaoCientifica: [S('traje de voo'), S('macacão'), S('capa térmica', 'f')] },
  arma: { classe: 'sub', padrao: [S('faca', 'f')], fantasia: [S('espada', 'f'), S('adaga', 'f'), S('lança', 'f')], moderno: [S('faca', 'f'), S('taco'), S('canivete')], sobrenatural: [S('faca de cozinha', 'f'), S('machado'), S('crucifixo')], ficcaoCientifica: [S('pistola de plasma', 'f'), S('lâmina de energia', 'f'), S('atordoador')] },
  registro: { classe: 'sub', padrao: [S('caderno')], fantasia: [S('pergaminho'), S('diário de couro'), S('livro de registros')], moderno: [S('caderno'), S('bloco de notas'), S('celular')], sobrenatural: [S('diário'), S('caderno'), S('livro velho')], ficcaoCientifica: [S('tablet'), S('registro de bordo'), S('terminal')] },
  cheiro: { classe: 'sub', padrao: [S('fumaça de lenha', 'f')], fantasia: [S('fumaça de lenha', 'f'), S('cheiro de feno'), S('cheiro de cera')], moderno: [S('cheiro de café'), S('cheiro de asfalto molhado'), S('perfume barato')], sobrenatural: [S('cheiro de mofo'), S('cheiro de terra molhada'), S('cheiro de vela queimada')], ficcaoCientifica: [S('cheiro de ozônio'), S('cheiro de metal quente'), S('ar reciclado')] },
  /* adjetivos pelo tom (concordam com a letra indicada) */
  climaDoLugar: { classe: 'adj', padrao: [J('silencioso', 'silenciosa')], aventura: [J('vivo', 'viva'), J('agitado', 'agitada'), J('barulhento', 'barulhenta')], drama: [J('silencioso', 'silenciosa'), J('pesado', 'pesada'), J('vazio', 'vazia')], terror: [J('sombrio', 'sombria'), J('opressivo', 'opressiva'), J('frio', 'fria')], romance: [J('acolhedor', 'acolhedora'), J('morno', 'morna'), J('tranquilo', 'tranquila')], misterio: [J('estranho', 'estranha'), J('quieto demais', 'quieta demais'), J('cheio de sombras', 'cheia de sombras')], comedia: [J('caótico', 'caótica'), J('barulhento', 'barulhenta'), J('animado', 'animada')] },
  estadoDeAnimo: { classe: 'adj', padrao: [J('cansado', 'cansada')], aventura: [J('decidido', 'decidida'), J('alerta'), J('inquieto', 'inquieta')], drama: [J('cansado', 'cansada'), J('abatido', 'abatida'), J('calado', 'calada')], terror: [J('tenso', 'tensa'), J('pálido', 'pálida'), J('trêmulo', 'trêmula')], romance: [J('distraído', 'distraída'), J('sorridente'), J('ansioso', 'ansiosa')], misterio: [J('desconfiado', 'desconfiada'), J('atento', 'atenta'), J('pensativo', 'pensativa')], comedia: [J('atrapalhado', 'atrapalhada'), J('animado', 'animada'), J('perdido', 'perdida')] },
  /* advérbios pelo tom */
  modoDeMover: { classe: 'adv', padrao: ['devagar'], aventura: ['depressa', 'sem hesitar', 'com passos firmes'], drama: ['devagar', 'em silêncio', 'sem pressa'], terror: ['na ponta dos pés', 'com cuidado', 'rente à parede'], romance: ['sem pressa', 'devagar', 'com leveza'], misterio: ['com atenção', 'discretamente', 'sem fazer barulho'], comedia: ['aos tropeços', 'desajeitadamente', 'meio sem jeito'] },
  modoDeFalar: { classe: 'adv', padrao: ['em voz baixa'], aventura: ['com firmeza', 'sem rodeios', 'em voz alta'], drama: ['em voz baixa', 'com a voz falhando', 'quase num sussurro'], terror: ['num sussurro', 'em voz baixa', 'quase sem som'], romance: ['com carinho', 'em voz baixa', 'sorrindo'], misterio: ['com cautela', 'medindo as palavras', 'em voz baixa'], comedia: ['atropelando as palavras', 'aos gritos', 'sem parar'] },
  derepente: { classe: 'adv', padrao: ['de repente'], aventura: ['de repente', 'num piscar de olhos', 'sem aviso'], drama: ['aos poucos', 'de repente', 'sem que ninguém percebesse'], terror: ['de repente', 'sem aviso', 'do nada'], romance: ['de repente', 'sem perceber', 'aos poucos'], misterio: ['de repente', 'sem explicação', 'num instante'], comedia: ['do nada', 'de repente', 'no pior momento'] },
  /* locuções verbais (pretérito, terceira pessoa) pelo tom */
  fugir: { classe: 'loc', padrao: ['saiu às pressas'], aventura: ['saiu às pressas', 'disparou dali', 'tratou de sumir'], drama: ['saiu sem olhar para trás', 'foi embora em silêncio', 'saiu às pressas'], terror: ['correu sem olhar para trás', 'fugiu às pressas', 'disparou dali'], romance: ['saiu às pressas', 'foi embora sem se despedir', 'escapuliu'], misterio: ['saiu sem ser visto', 'escapuliu', 'saiu às pressas'], comedia: ['deu no pé', 'saiu correndo', 'sumiu num piscar de olhos'] },
  entender: { classe: 'loc', padrao: ['entendeu de uma vez'], aventura: ['entendeu de uma vez', 'percebeu tudo', 'juntou as peças'], drama: ['entendeu de uma vez', 'sentiu o peso da verdade', 'percebeu tarde demais'], terror: ['percebeu tarde demais', 'entendeu de uma vez', 'sentiu o sangue gelar'], romance: ['entendeu de uma vez', 'se deu conta', 'percebeu o que sentia'], misterio: ['juntou as peças', 'ligou os pontos', 'entendeu de uma vez'], comedia: ['caiu a ficha', 'entendeu, enfim', 'se tocou'] },
  hesitar: { classe: 'loc', padrao: ['pensou duas vezes'], aventura: ['pensou duas vezes', 'hesitou por um instante', 'mediu o risco'], drama: ['pensou duas vezes', 'ficou em dúvida', 'travou por dentro'], terror: ['travou de medo', 'hesitou por um instante', 'pensou duas vezes'], romance: ['pensou duas vezes', 'ficou sem jeito', 'hesitou'], misterio: ['pensou duas vezes', 'avaliou as opções', 'hesitou'], comedia: ['ficou na dúvida', 'enrolou um pouco', 'pensou duas vezes'] },
  acalmar: { classe: 'loc', padrao: ['respirou fundo'], aventura: ['respirou fundo', 'recobrou o fôlego', 'firmou os pés'], drama: ['respirou fundo', 'engoliu o choro', 'se recompôs'], terror: ['prendeu a respiração', 'respirou fundo', 'tentou se acalmar'], romance: ['respirou fundo', 'sorriu para si', 'se acalmou'], misterio: ['respirou fundo', 'se recompôs', 'retomou o controle'], comedia: ['respirou fundo', 'contou até dez', 'fingiu que estava tudo bem'] },
});
export const CATEGORIAS_LEXICAS = Object.freeze(Object.keys(LEXICO));

/** Escolha estável: o mesmo bloco (chave), o mesmo movimento e a mesma posição dão sempre a mesma palavra. */
function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
/** As opções coerentes de uma categoria no contexto: pela ambientação (substantivos) ou pelo tom (os outros). */
export function opcoesLexicas(cat, lex) {
  const C = LEXICO[cat]; if (!C) return null;
  if (!lex) return C.padrao;
  const chave = C.classe === 'sub' ? lex.ambientacao : lex.tom;
  return C[chave] || C.padrao;
}
/** Resolve as variáveis léxicas de um movimento. ctx.lexico = { ambientacao, tom, chave }; sem ele, a forma padrão. */
export function resolverLexico(texto, ctx = {}) {
  const lex = ctx.lexico || null; let n = 0; let ultimo = null;
  return String(texto).replace(/\{~(?:@:([^|}]*)\|([^}]*)|([A-Za-z]+)(?:\.([a-z]+))?(?:\/([A-Z][0-9A-Z]?))?)\}/g, (m, cm, cf, cat, forma, letra) => {
    if (cm != null) return ultimo?.g === 'f' ? cf : cm; /* {~@:masc|fem}: concorda com o último substantivo léxico */
    const ops = opcoesLexicas(cat, lex); if (!ops?.length) return m; const i = n++;
    const e = ops[lex ? hash(`${lex.chave}|${texto}|${i}|${cat}`) % ops.length : 0];
    if (LEXICO[cat].classe === 'adj') { const g = letra ? (ctx.papeis?.[letra]?.genero === 'f' ? 'f' : 'm') : 'm'; return e[g]; }
    if (LEXICO[cat].classe !== 'sub') return e;
    ultimo = e; const art = e.p ? (e.g === 'f' ? 'as' : 'os') : (e.g === 'f' ? 'a' : 'o'); const com = `${art} ${e.s}`;
    const um = `${e.p ? (e.g === 'f' ? 'umas' : 'uns') : (e.g === 'f' ? 'uma' : 'um')} ${e.s}`;
    switch (forma) {
      case undefined: return e.s;
      case 'o': return com;
      case 'um': return um; case 'num': return 'n' + um;
      case 'no': return contrairPrep('em', com); case 'do': return contrairPrep('de', com); case 'ao': return contrairPrep('a', com); case 'pelo': return contrairPrep('por', com);
      case 'para': return `para ${com}`;
      default: return m;
    }
  });
}
/** Para o validador: as categorias e formas usadas num texto, e as desconhecidas. */
export function lexicasDe(texto) {
  const usadas = []; const erros = [];
  for (const m of String(texto).matchAll(/\{~(?:@:[^|}]*\|[^}]*|([A-Za-z]+)(?:\.([a-z]+))?(?:\/([A-Z][0-9A-Z]?))?)\}/g)) {
    const [, cat, forma, letra] = m; if (!cat) continue; usadas.push({ cat, forma: forma || null, letra: letra || null });
    if (!LEXICO[cat]) erros.push(`categoria léxica desconhecida {~${cat}}`);
    else if (forma && (LEXICO[cat].classe !== 'sub' || !['o', 'um', 'num', 'no', 'do', 'ao', 'pelo', 'para'].includes(forma))) erros.push(`forma .${forma} não cabe em {~${cat}}`);
    else if (letra && LEXICO[cat].classe !== 'adj') erros.push(`só adjetivo concorda com letra: {~${cat}/${letra}}`);
  }
  return { usadas, erros };
}
