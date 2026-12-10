/**
 * L3 · Conjugador simples do português (o suficiente para reconhecer verbos na narração).
 * Gera as formas mais usadas em ficção: presente, perfeito, imperfeito, mais-que-perfeito,
 * futuro do pretérito (1ª e 3ª pessoas), gerúndio, particípio e infinitivo.
 */

export const IRREGULARES = {
  ser: 'sou é são fui foi foram era eram fora fôramos seria seriam sendo sido ser fosse fossem seja',
  estar: 'estou está estão estive esteve estiveram estava estavam estivera estaria estariam estando estado estar estivesse',
  ter: 'tenho tem têm tive teve tiveram tinha tinham tivera teria teriam tendo tido ter tivesse',
  haver: 'hei há hão houve houveram havia haviam houvera haveria haveriam havendo havido haver houvesse',
  ir: 'vou vai vão fui foi foram ia iam fora iria iriam indo ido ir fosse',
  vir: 'venho vem vêm vim veio vieram vinha vinham viera viria viriam vindo vindo vir viesse',
  fazer: 'faço faz fazem fiz fez fizeram fazia faziam fizera faria fariam fazendo feito fazer fizesse',
  dizer: 'digo diz dizem disse disseram dizia diziam dissera diria diriam dizendo dito dizer dissesse',
  dar: 'dou dá dão dei deu deram dava davam dera daria dariam dando dado dar desse',
  ver: 'vejo vê veem vi viu viram via viam vira veria veriam vendo visto ver visse',
  pôr: 'ponho põe põem pus pôs puseram punha punham pusera poria poriam pondo posto pôr pusesse',
  saber: 'sei sabe sabem soube souberam sabia sabiam soubera saberia saberiam sabendo sabido saber soubesse',
  querer: 'quero quer querem quis quiseram queria queriam quisera quereria quereriam querendo querido querer quisesse',
  poder: 'posso pode podem pude pôde puderam podia podiam pudera poderia poderiam podendo podido poder pudesse',
  trazer: 'trago traz trazem trouxe trouxeram trazia traziam trouxera traria trariam trazendo trazido trazer',
  cair: 'caio cai caem caí caiu caíram caía caíam caíra cairia cairiam caindo caído cair',
  sair: 'saio sai saem saí saiu saíram saía saíam saíra sairia sairiam saindo saído sair',
  ouvir: 'ouço ouve ouvem ouvi ouviu ouviram ouvia ouviam ouvira ouviria ouviriam ouvindo ouvido ouvir',
  pedir: 'peço pede pedem pedi pediu pediram pedia pediam pedira pediria pediriam pedindo pedido pedir',
  sentir: 'sinto sente sentem senti sentiu sentiram sentia sentiam sentira sentiria sentiriam sentindo sentido sentir',
  seguir: 'sigo segue seguem segui seguiu seguiram seguia seguiam seguira seguiria seguindo seguido seguir',
  perder: 'perco perde perdem perdi perdeu perderam perdia perdiam perdera perderia perdendo perdido perder',
  ler: 'leio lê leem li leu leram lia liam lera leria lendo lido ler',
  crer: 'creio crê creem cri creu creram cria criam crera creria crendo crido crer',
  rir: 'rio ri riem ri riu riram ria riam rira riria rindo rido rir',
  subir: 'subo sobe sobem subi subiu subiram subia subiam subira subiria subindo subido subir',
  fugir: 'fujo foge fogem fugi fugiu fugiram fugia fugiam fugira fugiria fugindo fugido fugir',
  dormir: 'durmo dorme dormem dormi dormiu dormiram dormia dormiam dormira dormiria dormindo dormido dormir',
  mentir: 'minto mente mentem menti mentiu mentiram mentia mentiam mentira mentiria mentindo mentido mentir',
  servir: 'sirvo serve servem servi serviu serviram servia serviam servira serviria servindo servido servir',
  vestir: 'visto veste vestem vesti vestiu vestiram vestia vestiam vestira vestiria vestindo vestido vestir',
  ferir: 'firo fere ferem feri feriu feriram feria feriam ferira feriria ferindo ferido ferir',
  preferir: 'prefiro prefere preferem preferi preferiu preferiram preferia preferiam preferira preferindo preferido preferir',
  medir: 'meço mede medem medi mediu mediram media mediam medira medindo medido medir',
  valer: 'valho vale valem vali valeu valeram valia valiam valera valeria valendo valido valer',
  caber: 'caibo cabe cabem coube couberam cabia cabiam coubera caberia cabendo cabido caber',
  abrir: 'abro abre abrem abri abriu abriram abria abriam abrira abriria abrindo aberto abrir',
  cobrir: 'cubro cobre cobrem cobri cobriu cobriram cobria cobriam cobrira cobriria cobrindo coberto cobrir',
  descobrir: 'descubro descobre descobrem descobri descobriu descobriram descobria descobriam descobrira descobrindo descoberto descobrir',
  escrever: 'escrevo escreve escrevem escrevi escreveu escreveram escrevia escreviam escrevera escrevendo escrito escrever',
  morrer: 'morro morre morrem morri morreu morreram morria morriam morrera morreria morrendo morto morrido morrer',
  matar: 'mato mata matam matei matou mataram matava matavam matara mataria matando matado morto matar',
};

/** Sufixos por terminação: [presente eu, presente ele, presente eles, perfeito eu, perfeito ele, perfeito eles,
 * imperfeito ele, imperfeito eles, mais-que-perfeito, futuro do pretérito, fut. pret. eles, gerúndio, particípio, infinitivo, subj. imperfeito] */
const SUFIXOS = {
  ar: ['o', 'a', 'am', 'ei', 'ou', 'aram', 'ava', 'avam', 'ara', 'aria', 'ariam', 'ando', 'ado', 'ar', 'asse', 'ávamos', 'amos'],
  er: ['o', 'e', 'em', 'i', 'eu', 'eram', 'ia', 'iam', 'era', 'eria', 'eriam', 'endo', 'ido', 'er', 'esse', 'íamos', 'emos'],
  ir: ['o', 'e', 'em', 'i', 'iu', 'iram', 'ia', 'iam', 'ira', 'iria', 'iriam', 'indo', 'ido', 'ir', 'isse', 'íamos', 'imos'],
};

const cache = new Map();

/** Todas as formas de um verbo no infinitivo ("lembrar-se" também serve). */
export function formas(lema) {
  const l = lema.toLowerCase().replace(/-se$/, '').trim();
  if (cache.has(l)) return cache.get(l);
  let out;
  if (IRREGULARES[l]) out = IRREGULARES[l].split(' ');
  else {
    const m = l.match(/^(.*)(ar|er|ir|or)$/);
    if (!m) out = [l];
    // compor, dispor, supor, propor: o prefixo + as formas de pôr
    else if (m[2] === 'or') out = IRREGULARES['pôr'].split(' ').map((f) => m[1].slice(0, -1) + f.replace('pôr', 'por'));
    else {
      const [, raiz, t] = m;
      out = SUFIXOS[t].map((s) => raiz + s);
      // perfeito da 1ª pessoa com mudança de grafia: ficar→fiquei, chegar→cheguei, começar→comecei
      if (t === 'ar') {
        if (raiz.endsWith('c')) out.push(raiz.slice(0, -1) + 'quei');
        if (raiz.endsWith('g')) out.push(raiz + 'uei');
        if (raiz.endsWith('ç')) out.push(raiz.slice(0, -1) + 'cei');
      }
      if ((t === 'er' || t === 'ir') && /[gc]$/.test(raiz)) out.push(raiz.slice(0, -1) + (raiz.endsWith('g') ? 'jo' : 'ço'));
    }
  }
  const set = new Set(out.filter(Boolean));
  cache.set(l, set);
  return set;
}

/** Tira o pronome colado ("lembrou-se" → "lembrou", "olhou-a" → "olhou"). */
export function semCliticos(palavra) {
  return palavra.toLowerCase().replace(/-(se|me|te|lhe|lhes|nos|vos|o|a|os|as|lo|la|los|las|no|na)$/, '');
}
