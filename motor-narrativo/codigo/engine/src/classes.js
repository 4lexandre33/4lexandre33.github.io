/**
 * Classes de palavras e papel semântico de cada palavra na narração.
 *
 * Classe: substantivo, nome próprio, verbo, adjetivo, advérbio, pronome, artigo, preposição,
 * conjunção, numeral, interjeição.
 * Semântica (o que a palavra faz na narrativa):
 *   verbo      ação, movimento, gesto, fala, percepção, cognição, memória, emoção, desejo, vontade,
 *              dúvida, estado, ligação, posse, mudança, aparência, sensação
 *   adjetivo   aparência, cor, sensação, caráter, juízo, estado emocional, atmosfera
 *   advérbio   tempo, lugar, modo, intensidade, dúvida, negação, afirmação, juízo
 *   substantivo  a categoria do catálogo (personagem, criatura, lugar, objeto, ...)
 */
import { BIBLIOTECA } from './biblioteca.js';
import { CATEGORIAS, PESSOAS_COMUNS, COLETIVOS, plural } from './catalogo.js';
import { formas, semCliticos } from './conjugar.js';
import { tempoDe } from './preprocessar.js';
import { analisarPalavra, lexicoCarregado, SENTIDOS_PT } from './lexico-grande.js';

const lista = (s) => (s || '').trim().split(/\s+/).filter(Boolean);

export const FECHADAS = {
  artigo: 'o a os as um uma uns umas',
  preposicao: 'de em por para pra com sem sob sobre entre até desde após ante contra perante trás do da dos das no na nos nas pelo pela pelos pelas ao à aos às num numa dum duma neste nesta nisto naquele naquela naquilo deste desta disto daquele daquela daquilo dele dela deles delas',
  pronome: 'eu tu ele ela nós vós eles elas me te se nos vos lhe lhes mim ti si comigo contigo consigo conosco meu minha meus minhas teu tua teus tuas seu sua seus suas nosso nossa nossos nossas este esta estes estas esse essa esses essas isso isto aquilo aquele aquela aqueles aquelas quem qual quais cujo cuja onde alguém ninguém algo nada tudo todos todas cada outro outra outros outras algum alguma alguns algumas nenhum nenhuma você vocês mesmo mesma próprio própria',
  conjuncao: 'e mas porém contudo todavia entretanto ou nem que porque pois se embora quando enquanto como conforme logo portanto caso senão',
  interjeicao: 'ah oh ei ui ai uau nossa caramba droga tch tsc hm hum psiu olá oi ufa opa eita',
  numeral: 'dois três quatro cinco seis sete oito nove dez onze doze vinte trinta cem cento mil milhão primeiro primeira segundo segunda terceiro terceira último última metade dobro',
};

const ADVERBIOS = {
  negacao: 'não nunca jamais nem tampouco',
  afirmacao: 'sim certamente realmente decerto',
  tempo: 'já ainda agora hoje ontem amanhã sempre depois antes logo cedo tarde então enfim breve outrora finalmente novamente jamais',
  lugar: 'aqui ali lá aí cá longe perto dentro fora acima abaixo atrás adiante embaixo detrás',
  intensidade: 'muito pouco bastante demais tão tanto quase apenas só mais menos extremamente',
  modo: 'bem mal assim depressa devagar juntos sozinho sozinha calmamente',
  duvida: 'talvez provavelmente possivelmente acaso porventura',
};

const SEM_VERBO = {
  'representar.acao': 'ação', 'representar.movimento': 'movimento', 'representar.gesto': 'gesto', 'representar.fala_direta': 'fala',
  'focalizar.percepcao': 'percepção', 'focalizar.aparencia': 'aparência', 'interiorizar.pensamento': 'cognição', 'interiorizar.memoria': 'memória',
  'interiorizar.emocao': 'emoção', 'interiorizar.desejo': 'desejo', 'interiorizar.decisao': 'vontade', 'interiorizar.duvida': 'dúvida',
  'expor.regra_mundo': 'regra', 'descrever.sensorial': 'sensação',
};
// sentido do WordNet → o mesmo rótulo que a biblioteca curada usa
const SEM_VERBO_LEX = { 'verb.motion': 'movimento', 'verb.perception': 'percepção', 'verb.cognition': 'cognição', 'verb.emotion': 'emoção', 'verb.communication': 'fala', 'verb.change': 'mudança', 'verb.possession': 'posse', 'verb.stative': 'estado', 'verb.contact': 'ação', 'verb.competition': 'ação', 'verb.body': 'gesto', 'verb.social': 'ação', 'verb.creation': 'ação', 'verb.consumption': 'ação', 'verb.weather': 'sensação' };
const LIGACAO = new Set([...formas('ser'), ...formas('estar'), ...formas('parecer'), ...formas('permanecer'), ...formas('continuar')]);
const POSSE = new Set([...formas('ter'), ...formas('possuir'), ...formas('haver')]);
const MUDANCA = new Set([...formas('tornar'), ...formas('virar'), ...formas('ficar'), ...formas('transformar')]);
const COMUNS = ['ir', 'vir', 'fazer', 'dar', 'ver', 'poder', 'querer', 'saber', 'dizer', 'pôr', 'deixar', 'começar', 'acabar', 'conseguir', 'tentar', 'precisar', 'chegar', 'passar', 'levar', 'trazer', 'encontrar', 'achar', 'esperar', 'voltar', 'morrer', 'matar', 'viver', 'nascer', 'acontecer'];

const COR = 'vermelho vermelha azul verde amarelo amarela roxo roxa preto preta branco branca cinza cinzento cinzenta dourado dourada prateado prateada rosa laranja marrom violeta carmesim escarlate negro negra alvo alva';
const EMOCIONAL = 'cansado cansada triste feliz alegre nervoso nervosa ansioso ansiosa assustado assustada furioso furiosa irritado irritada calmo calma tranquilo tranquila preocupado preocupada envergonhado envergonhada confuso confusa surpreso surpresa animado animada apavorado apavorada aliviado aliviada magoado magoada sozinho sozinha';

let IDX = null;
function indice() {
  if (IDX) return IDX;
  const fech = new Map();
  for (const [cl, s] of Object.entries(FECHADAS)) for (const w of lista(s)) if (!fech.has(w)) fech.set(w, cl);
  const adv = new Map();
  for (const [sem, s] of Object.entries(ADVERBIOS)) for (const w of lista(s)) if (!adv.has(w)) adv.set(w, sem);
  const verbo = new Map();
  for (const [ch, e] of Object.entries(BIBLIOTECA)) {
    for (const v of lista(e.v)) for (const f of formas(v)) if (!verbo.has(f)) verbo.set(f, SEM_VERBO[ch] || ch.split('.')[1]);
  }
  for (const v of COMUNS) for (const f of formas(v)) if (!verbo.has(f)) verbo.set(f, 'ação');
  const adj = new Map();
  const addAdj = (s, sem) => { for (const w of lista(s)) if (!adj.has(w)) adj.set(w, sem); };
  addAdj(COR, 'cor');
  addAdj(EMOCIONAL, 'estado emocional');
  addAdj(BIBLIOTECA['avaliar.juizo'].p, 'juízo');
  addAdj(BIBLIOTECA['descrever.etopeia'].p, 'caráter');
  addAdj(BIBLIOTECA['descrever.atmosfera'].p, 'atmosfera');
  addAdj(lista(BIBLIOTECA['descrever.prosopografia'].p).filter((w) => /[oa]$/.test(w) && !/^(cabelo|olho|rosto|braço|pescoço|corpo|queixo)/.test(w)).join(' '), 'aparência');
  addAdj(lista(BIBLIOTECA['descrever.sensorial'].p).filter((w) => /(o|a|e|l)$/.test(w) && !/^(cheiro|aroma|odor|perfume|fedor|som|ruído|barulho|estrondo|zumbido|chiado|eco|sussurro|silêncio|gosto|sabor|textura|frio|calor|brilho|reflexo|sombra|penumbra|claridade|escuridão|luz|cor|fragrância)$/.test(w)).join(' '), 'sensação');
  const subst = new Map();
  for (const [cat, c] of Object.entries(CATEGORIAS)) {
    for (const [sub, s] of Object.entries(c.subtipos)) {
      for (const p of lista(s.p)) {
        if (p.includes('_')) continue;
        for (const f of [p, ...plural(p)]) if (!subst.has(f)) subst.set(f, `${cat}.${sub}`);
      }
    }
  }
  for (const p of lista(PESSOAS_COMUNS)) for (const f of [p, ...plural(p)]) if (!subst.has(f)) subst.set(f, 'personagem.sem_nome');
  for (const p of lista(COLETIVOS)) if (!subst.has(p)) subst.set(p, 'personagem.coletivo');
  IDX = { fech, adv, verbo, adj, subst };
  return IDX;
}

const AVALIATIVO_MENTE = /^(felizmente|infelizmente|obviamente|evidentemente|claramente|lamentavelmente|naturalmente|surpreendentemente|estranhamente|curiosamente)$/;
const INTENSO_MENTE = /^(extremamente|absurdamente|terrivelmente|incrivelmente|totalmente|completamente|absolutamente|profundamente|perfeitamente|levemente|ligeiramente)$/;

/**
 * Classifica cada palavra de um texto.
 * @param {string} texto
 * @param {Map<string,string>} [nomes]  personagens conhecidos (minúsculas → nome)
 * @returns {Array<{t, classe, sem, ini, fim}>}
 */
export function anatomia(texto, nomes = new Map()) {
  const I = indice();
  const out = [];
  const re = /[A-Za-zÀ-ÿ]+(?:['’-][A-Za-zÀ-ÿ]+)*/g;
  let m;
  let i = 0;
  while ((m = re.exec(texto))) {
    const t = m[0];
    const w = t.toLowerCase();
    const b = semCliticos(w);
    const ant = out[out.length - 1];
    let classe = null;
    let sem = null;
    let lema = null;
    let lx = null;
    const inicio = i === 0 || /[.!?—–"“]\s*$/.test(texto.slice(Math.max(0, m.index - 3), m.index));
    if (/^[A-ZÀ-Ý]/.test(t) && (nomes.has(w) || (!inicio && !I.fech.has(w)))) { classe = 'nome próprio'; sem = nomes.has(w) ? 'personagem' : 'nome'; }
    else if (I.fech.has(w) && !(w === 'a' && ant && ant.classe === 'verbo')) {
      classe = I.fech.get(w);
      // "o/a" depois de verbo é pronome ("viu-a"/"a viu"); "que" é conjunção ou pronome: simplifica
    } else if (I.adv.has(w)) { classe = 'advérbio'; sem = I.adv.get(w); }
    else if (/mente$/.test(w) && w.length > 6) { classe = 'advérbio'; sem = AVALIATIVO_MENTE.test(w) ? 'juízo' : INTENSO_MENTE.test(w) ? 'intensidade' : 'modo'; }
    else if ((LIGACAO.has(b) || POSSE.has(b)) && !(ant && ant.classe === 'artigo')) {
      classe = 'verbo'; sem = LIGACAO.has(b) ? 'ligação' : 'posse';
    } else if (I.subst.has(w) && !(ant && (ant.classe === 'pronome' && /^(se|me|te|lhe|nos)$/.test(ant.t.toLowerCase())))) {
      classe = 'substantivo'; sem = I.subst.get(w);
    } else if (I.verbo.has(w) || I.verbo.has(b) || LIGACAO.has(b) || POSSE.has(b) || MUDANCA.has(b)) {
      classe = 'verbo';
      sem = LIGACAO.has(b) ? 'ligação' : POSSE.has(b) ? 'posse' : MUDANCA.has(b) ? 'mudança' : I.verbo.get(w) || I.verbo.get(b) || 'ação';
    } else if (!I.adj.has(w) && (lx = lexicoCarregado() ? analisarPalavra(t) : null)) {
      // léxico grande: classe e sentido de mais de 300 mil verbetes
      const depoisDeDet = ant && (ant.classe === 'artigo' || ant.classe === 'preposição' || (ant.classe === 'pronome' && /^(meu|minha|seu|sua|teu|tua|nosso|nossa|este|esta|esse|essa|aquele|aquela|meus|minhas|seus|suas)$/.test(ant.t.toLowerCase())));
      const sujeitoAntes = ant && /^(eu|ele|ela|nós|eles|elas|você|se|me|te|lhe|nos|não|já|que|quem)$/.test(ant.t.toLowerCase());
      if (lx.tambemVerbo && sujeitoAntes) { classe = 'verbo'; lema = lx.tambemVerbo; sem = 'ação'; }
      else {
        lema = lx.lema;
        classe = lx.codigo === 'J' ? (depoisDeDet ? 'substantivo' : ant && ant.classe === 'substantivo' ? 'adjetivo' : 'substantivo') : lx.classe;
        if (classe === 'nome próprio') classe = 'nome próprio';
        sem = lx.mundo && classe === 'substantivo' ? lx.mundo : (lx.rotulo || (classe === 'verbo' ? 'ação' : null));
        if (classe === 'verbo' && SEM_VERBO_LEX[lx.sentido]) sem = SEM_VERBO_LEX[lx.sentido];
      }
    } else if (tempoDe(b) && !(ant && ant.classe === 'artigo')) {
      classe = 'verbo';
      sem = LIGACAO.has(b) ? 'ligação' : POSSE.has(b) ? 'posse' : MUDANCA.has(b) ? 'mudança' : I.verbo.get(w) || I.verbo.get(b) || 'ação';
    } else if (I.adj.has(w)) { classe = 'adjetivo'; sem = I.adj.get(w); }
    else if (/(ção|ções|dade|dades|mento|mentos|ismo|ura|uras|eza|ezas|agem|agens|ância|ência|ude|or|ores)$/.test(w) && w.length > 4) { classe = 'substantivo'; sem = 'abstrato'; }
    else if (/(oso|osa|osos|osas|ável|ível|áveis|íveis|ivo|iva|ivos|ivas|ente|entes|ante|antes|ado|ada|ido|ida|ico|ica|ento|enta)$/.test(w) && w.length > 4) { classe = 'adjetivo'; sem = 'qualidade'; }
    else if (ant && (ant.classe === 'artigo' || ant.classe === 'preposicao')) { classe = 'substantivo'; sem = 'coisa'; }
    else { classe = 'outro'; }
    let tracos = lx && lx.traços ? lx.traços : null;
    let narr = lx && lx.narrativa ? lx.narrativa : null;
    if (lexicoCarregado() && !lx && ['verbo', 'substantivo', 'adjetivo'].includes(classe)) {
      const l2 = analisarPalavra(t);
      if (l2 && (l2.classe === classe || l2.classe.includes(classe))) { if (!lema) lema = l2.lema; tracos = l2.traços || null; narr = l2.narrativa || null; }
    }
    // particípio depois de nome funciona como adjetivo: "as espadas quebradas"
    if (classe === 'verbo' && tracos && tracos.tempo === 'particípio' && ant && ant.classe === 'substantivo') { classe = 'adjetivo'; sem = 'estado'; }
    out.push({ t, ...(lema && lema !== w ? { lema } : {}), ...(tracos ? { tracos } : {}), ...(narr ? { narr } : {}), classe: classe === 'preposicao' ? 'preposição' : classe === 'conjuncao' ? 'conjunção' : classe === 'interjeicao' ? 'interjeição' : classe, sem, ini: m.index, fim: m.index + t.length });
    i++;
  }
  return out;
}

/** Como cada classe de palavra serve às funções do narrador (usado no documento e no site). */
export const MAPA_SEMANTICO = [
  { classe: 'Verbo', sem: 'ação, movimento, gesto', funcao: 'Representar' },
  { classe: 'Verbo', sem: 'fala', funcao: 'Representar (fala)' },
  { classe: 'Verbo', sem: 'percepção, aparência', funcao: 'Focalizar' },
  { classe: 'Verbo', sem: 'cognição, memória, emoção, desejo, vontade, dúvida', funcao: 'Interiorizar' },
  { classe: 'Verbo', sem: 'estado, ligação (no imperfeito)', funcao: 'Descrever' },
  { classe: 'Verbo', sem: 'mais-que-perfeito, regra', funcao: 'Expor' },
  { classe: 'Substantivo', sem: 'lugar, objeto, corpo, natureza, tempo', funcao: 'Descrever (topografia, objeto, prosopografia, cronografia)' },
  { classe: 'Substantivo', sem: 'personagem, criatura, grupo', funcao: 'Representar e Focalizar (quem age e quem vê)' },
  { classe: 'Substantivo', sem: 'poder, evento, grupo', funcao: 'Expor (regras e contexto do mundo)' },
  { classe: 'Substantivo', sem: 'emoção, valor', funcao: 'Interiorizar e Avaliar' },
  { classe: 'Adjetivo', sem: 'aparência, cor, sensação, atmosfera', funcao: 'Descrever' },
  { classe: 'Adjetivo', sem: 'caráter', funcao: 'Descrever (etopeia)' },
  { classe: 'Adjetivo', sem: 'juízo', funcao: 'Avaliar' },
  { classe: 'Adjetivo', sem: 'estado emocional', funcao: 'Interiorizar (ou Descrever, visto de fora)' },
  { classe: 'Advérbio', sem: 'tempo', funcao: 'Estruturar' },
  { classe: 'Advérbio', sem: 'lugar', funcao: 'Descrever e Estruturar' },
  { classe: 'Advérbio', sem: 'modo', funcao: 'Representar' },
  { classe: 'Advérbio', sem: 'intensidade, juízo, dúvida', funcao: 'Avaliar' },
  { classe: 'Pronome', sem: 'eu, você (fora da fala)', funcao: 'Enunciar' },
  { classe: 'Interjeição', sem: 'na narração', funcao: 'Interiorizar (indireto livre)' },
  { classe: 'Conjunção', sem: 'causa (porque, pois)', funcao: 'Expor' },
];
