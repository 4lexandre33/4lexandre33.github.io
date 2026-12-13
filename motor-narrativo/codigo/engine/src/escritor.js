/**
 * Escritor determinístico: da ficha à história.
 *
 *   ficha (personagens, lugares, objeto, início, destino, tom, cenas, semente)
 *     → planejador   busca em feixe sobre a gramática de enredo (camadas 1 e 2)
 *     → simulador    estado do mundo W, conhecimento K, questões Q (camadas 3 e 4)
 *     → realizador   moldes por papel e função do discurso (camada 5)
 *     → leitor       o próprio motor lê cada frase e confere a operação
 *
 * Mesma ficha + mesma semente = mesmo texto. Nada é sorteado fora da semente.
 */
import { maxDe } from './matematica.js';
import { PRIMITIVAS, nomePapel } from './camadas-dados.js';

// ───────────────────────── semente ─────────────────────────
export function gerador(semente) {
  let h = 2166136261;
  for (const c of String(semente ?? 'mesa')) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  const r = () => {
    h = (h + 0x6d2b79f5) | 0;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  r.escolher = (lst) => lst[Math.floor(r() * lst.length)];
  // v4.3 · P15-C/BUG-030: estado do gerador exportável (retomada sem regenerar continua a mesma sequência)
  Object.defineProperty(r, 'estadoRng', { get: () => h, set: (x) => { h = x | 0; } });
  r.embaralhar = (lst) => { const a = [...lst]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  return r;
}

// ───────────────────────── língua ─────────────────────────
const FEM = /(a|ção|dade|gem|ez|ã)$/;
const MASC_A = /^(dia|mapa|planeta|poeta|problema|tema|sistema|fantasma|profeta|pirata|guia|clima)$/;
/** Femininos que não terminam em -a/-ção/-dade… (a ponte, a torre, a capital). */
const FEM_EXTRA = new Set('foice planície prisão mansão ponte torre capital catedral fonte árvore noite paz lei cruz nave chave mão ordem nuvem cidadela base sede rede corte'.split(' '));
export const ehFem = (nome) => { const n = String(nome || '').toLowerCase().trim(); return FEM_EXTRA.has(n) || (FEM.test(n) && !MASC_A.test(n)); };
export function artigo(nome) {
  if (!nome) return '';
  if (/^(o|a|os|as|um|uma) /i.test(nome) || /^[\p{Lu}]/u.test(nome)) return nome;
  const f = ehFem(nome);
  const pl = /s$/.test(nome) && !/(ás|ês|ís|ós|ús|us|is)$/.test(nome);
  return `${f ? 'a' : 'o'}${pl ? 's' : ''} ${nome}`;
}
const contrair = (t) => t
  .replace(/\bEm (o|a|os|as) /g, (_, a) => `N${a} `).replace(/\bDe (o|a|os|as) /g, (_, a) => `D${a} `)
  .replace(/\b(de|em|por) (o|a|os|as) /g, (_, p, a) => ({ de: 'd', em: 'n', por: 'pel' }[p]) + (p === 'por' ? (a[0] === 'o' ? 'o' : 'a') + (a.endsWith('s') ? 's' : '') : a) + ' ')
  .replace(/\ba (o|os) /g, (_, a) => `a${a} `.replace('aa', 'ao').replace('ao', 'ao'))
  .replace(/\ba a /g, 'à ').replace(/\ba as /g, 'às ').replace(/\bao /g, 'ao ');
const cap = (s) => s.replace(/^(\s*[—–-]?\s*)(\p{Ll})/u, (_, a, b) => a + b.toUpperCase());
/** {cansado:P} → cansada se P for feminino. */
function concordarCom(adj, fem) {
  if (!fem) return adj;
  if (/ /.test(adj)) { const [a, ...r] = adj.split(' '); return [concordarCom(a, fem), ...r].join(' '); }
  if (/o$/.test(adj)) return adj.replace(/o$/, 'a');
  if (/os$/.test(adj)) return adj.replace(/os$/, 'as');
  if (/ês$/.test(adj)) return adj.replace(/ês$/, 'esa');
  if (/or$/.test(adj)) return adj + 'a';
  return adj;
}

// ───────────────────────── tom: palavras de clima ─────────────────────────
const TOM = {
  aventura: { adjL: ['antigo', 'silencioso', 'iluminado', 'estreito', 'imenso', 'esquecido'], ceu: ['O sol se punha atrás das montanhas.', 'O vento trazia cheiro de terra molhada.', 'Nuvens pesadas cobriam o céu.'], emoNeg: ['medo', 'raiva', 'angústia'], emoPos: ['alívio', 'esperança', 'orgulho'] },
  drama: { adjL: ['vazio', 'frio', 'cinzento', 'silencioso', 'pequeno', 'abafado'], ceu: ['A chuva fina não parava.', 'A tarde caía devagar.', 'Nada se movia lá fora.'], emoNeg: ['tristeza', 'culpa', 'mágoa'], emoPos: ['alívio', 'ternura', 'paz'] },
  terror: { adjL: ['escuro', 'úmido', 'abandonado', 'gelado', 'estreito', 'podre'], ceu: ['A lua sumiu atrás das nuvens.', 'Um silêncio pesado tomou conta de tudo.', 'O frio vinha de lugar nenhum.'], emoNeg: ['pavor', 'medo', 'desespero'], emoPos: ['alívio', 'coragem', 'calma'] },
  romance: { adjL: ['tranquilo', 'florido', 'iluminado', 'quente', 'pequeno', 'cheio de gente'], ceu: ['O céu estava limpo e azul.', 'Uma brisa leve passava por ali.', 'As primeiras luzes se acendiam ao longe.'], emoNeg: ['saudade', 'ciúme', 'insegurança'], emoPos: ['alegria', 'ternura', 'esperança'] },
};
/** Céus extras por tom (para histórias longas não repetirem). */
const CEU_EXTRA = {
  aventura: ['A lua cheia iluminava o caminho.', 'O céu estava limpo e azul.', 'Uma chuva fina começou a cair.', 'O ar estava pesado e quente.', 'Um bando de pássaros cruzou o céu.', 'O vento mudou de direção.'],
  drama: ['O céu continuava cinzento.', 'Ninguém falava em voz alta.', 'As horas custavam a passar.', 'A noite chegou sem estrelas.', 'O sol da manhã não aquecia nada.', 'Um cheiro de chuva pairava no ar.'],
  terror: ['Uma névoa espessa cobria o chão.', 'A chuva não parava.', 'Nenhuma estrela brilhava no céu.', 'Um corvo grasnou ao longe.', 'Algo rangia na escuridão.', 'O sol nasceu pálido e sem calor.'],
  romance: ['As estrelas enchiam o céu.', 'O sol da manhã aquecia o rosto.', 'Pétalas voavam com o vento.', 'O fim de tarde tingia tudo de laranja.', 'Uma música distante vinha de algum lugar.', 'O ar cheirava a flores.'],
};
/** Céus compostos (sujeito de clima + predicado): mais de 30 frases de atmosfera, todas lidas como descrição. */
const CEU_COMPOSTO = [
  ['O vento', ['soprava devagar', 'soprava com força', 'soprava sem parar', 'trazia vozes distantes']],
  ['A chuva', ['caía devagar', 'caía sem parar', 'caía com força', 'não parava']],
  ['As nuvens', ['cobriam o céu', 'vinham do norte', 'passavam depressa']],
  ['A névoa', ['cobria o chão', 'subia devagar', 'escondia o horizonte']],
  ['O céu', ['estava cinzento', 'continuava escuro', 'estava limpo']],
  ['O frio', ['vinha de todos os lados', 'aumentava a cada hora']],
  ['O silêncio', ['era quase total', 'pesava sobre tudo']],
  ['A lua', ['brilhava alta', 'iluminava o caminho']],
  ['As estrelas', ['brilhavam fracas', 'enchiam o céu']],
  ['O sol', ['brilhava forte', 'se punha devagar', 'nasceu pálido']],
].flatMap(([s, ps]) => ps.map((p) => `${s} ${p}.`));
const EMO_EXTRA = {
  aventura: [['pavor', 'desespero'], ['coragem', 'alegria']], drama: [['mágoa', 'desespero'], ['paz', 'ternura']],
  terror: [['angústia', 'desespero'], ['esperança', 'coragem']], romance: [['tristeza', 'mágoa'], ['calma', 'paz']],
};
/** Período de uma transição ou de um céu: não se diz "De madrugada, o sol se punha". */
const periodo = (t) => (/sol se punha|tarde caía|fim de tarde|entardecer/i.test(t) ? 'tarde' : /noite|madrugada|lua|estrela|escurid|continuava escuro/i.test(t) ? 'noite' : /manhã|amanhecer|sol nasceu|meio-dia|céu estava limpo|sol da manhã|sol brilhava/i.test(t) ? 'dia' : 'qualquer');
const combina = (tr, ceu) => { const a = periodo(tr), b = periodo(ceu); return a === 'qualquer' ? true : b === 'qualquer' || a === b; };
/** v1.4: mais gestos por emoção (o primeiro é o de sempre). Todos são reações do corpo: o leitor os lê como interior. */
const GESTOS_EXTRA = {
  medo: ['o coração disparou', 'prendeu a respiração'], raiva: ['o queixo tremia', 'mordeu o lábio'], angústia: ['engoliu em seco', 'a garganta apertou'],
  tristeza: ['baixou os olhos', 'a voz falhou'], culpa: ['desviou o olhar', 'engoliu em seco'], mágoa: ['baixou os olhos', 'o peito apertou'],
  pavor: ['as pernas tremiam', 'prendeu a respiração'], desespero: ['os joelhos cederam', 'o peito apertou'], saudade: ['fechou os olhos', 'a garganta apertou'],
  ciúme: ['cerrou os punhos', 'mordeu o lábio'], insegurança: ['desviou o olhar', 'as mãos tremiam'], alívio: ['fechou os olhos', 'respirou fundo'],
  esperança: ['endireitou os ombros', 'respirou fundo'], orgulho: ['levantou a cabeça', 'sorriu de leve'], ternura: ['fechou os olhos', 'respirou fundo'],
  paz: ['respirou fundo', 'sorriu de leve'], coragem: ['endireitou os ombros', 'levantou a cabeça'], calma: ['fechou os olhos', 'soltou o ar devagar'], alegria: ['sorriu de leve', 'levantou a cabeça'],
};
/** Quadros de interior: {P} nome, {E} emoção, {aE} emoção com artigo, {G} gesto. */
const QUADROS_INTERIOR = [
  '{P} sentiu {E} crescer por dentro; {G}.',
  'Por dentro, {P} sentia {E}; {G}.',
  '{P} tentou disfarçar {aE}, mas {G}.',
  '{G}: {P} sentia {E}.',
  'Uma onda de {E} atravessou {P}; {G}.',
];
const GESTO = { medo: 'as mãos tremiam', raiva: 'cerrou os punhos', angústia: 'o peito apertou', tristeza: 'os olhos se encheram de lágrimas', culpa: 'baixou os olhos', mágoa: 'engoliu em seco', pavor: 'o coração disparou', desespero: 'a respiração falhou', saudade: 'sorriu sem vontade', ciúme: 'desviou o olhar', insegurança: 'mordeu o lábio', alívio: 'soltou o ar devagar', esperança: 'levantou a cabeça', orgulho: 'endireitou os ombros', ternura: 'sorriu de leve', paz: 'fechou os olhos por um instante', coragem: 'deu um passo à frente', calma: 'respirou fundo', alegria: 'riu sem perceber' };
const TRANSICOES = ['Na manhã seguinte,', 'Horas depois,', 'Ao cair da noite,', 'Dias se passaram.', 'Pouco depois,', 'Quando o sol nasceu,'];

// ───────────────────────── beats: papel + pré-condição + efeito + moldes ─────────────────────────
/**
 * Cada beat é uma operação da Camada 1 com papel da Camada 2.
 * pre(w) diz se o mundo permite; efeito(w) muda o mundo; moldes são as frases possíveis.
 * Slots: {P} protagonista, {A} antagonista, {B} aliado, {M} mentor, {O} objeto, {L} lugar atual, {L2} próximo lugar.
 */
export const BEATS = {
  'N1.referencia': { pre: () => true, efeito: () => {}, moldes: ['Havia em {L} uma paz que ninguém questionava.', '{L} permanecia igual havia muitos anos.', 'Em {L}, todos se conheciam.', 'Nada de novo acontecia em {L} havia muito tempo.', 'As árvores de {L} cresciam havia séculos.', 'As águas de {L} eram calmas naquele tempo.'] },
  'N1.identidade': { pre: () => true, efeito: () => {}, moldes: ['{P} era conhecid{a:P} em {L} por nunca desistir.', '{P} era conhecid{a:P} por proteger {L} como ninguém.', 'Todos sabiam que {P} guardava {O}.', '{P} era {a:P} mais teimos{a:P} de {L}.'] },
  'N1.vinculo': { pre: (w) => !!w.B, efeito: () => {}, moldes: ['{P} e {B} eram amig{os:PB} desde a infância.', '{B} vivia ao lado de {P} desde sempre.', '{P} confiava em {B} mais do que em qualquer pessoa.', '{B} e {P} nunca se separavam.'] },
  'N2.perda': { pre: (w) => w.objeto.dono === 'P', efeito: (w) => { w.objeto.dono = 'A'; w.Q.push('recuperar'); }, moldes: ['Durante a noite, {A} roubou {O} de {P}.', '{A} invadiu {L} e levou {O}.', 'Quando {P} voltou, {O} tinha desaparecido.'] },
  'N2.ameaca': { pre: (w) => w.vivo.A, efeito: (w) => { w.Q.push('ameaça'); }, moldes: ['— Se você vier atrás de mim, vai se arrepender — ameaçou {A}.', '{A} ameaçou destruir {L} inteir{a:L}.', 'Uma mensagem de {A} chegou: ninguém estaria a salvo.'] },
  'N2.escalacao': { pre: (w) => w.Q.length > 0, efeito: (w) => { if (w.B) w.ferido.B = true; }, moldes: ['E, como se não bastasse, {A} feriu {B}.', 'A situação piorou: {A} atacou {B} pelas costas.', 'Como se não bastasse, {B} caiu doente.'], so: (w) => !!w.B },
  'N2.crise': { pre: () => true, efeito: () => {}, moldes: ['De repente, o teto de {L} desabou.', 'Um incêndio se espalhou por {L} em segundos.', 'De repente, uma tempestade violenta caiu sobre {L}.', 'De repente, o chão de {L} começou a tremer.', 'Uma enchente invadiu {L} durante a noite.', 'As águas de {L} subiram de repente.', 'Um deslizamento de terra atingiu {L}.'] },
  'N3.objetivo': { pre: (w) => w.objeto.dono !== 'P', efeito: (w) => { w.T = 'recuperar'; }, moldes: ['{P} precisava recuperar {O} antes do amanhecer.', '{P} jurou que traria {O} de volta.', '{P} decidiu ir atrás de {A}.', '{P} prometeu que encontraria {O}, custasse o que custasse.', '{P} resolveu recuperar {O} com as próprias mãos.'] },
  'N3.plano': { pre: (w) => w.T, efeito: () => {}, moldes: ['{P} traçou um plano: primeiro {L2}, depois {A}.', '{M} explicou a {P} o caminho até {L2}.', '{P} e {M} combinaram um plano para chegar a {L2}.', 'O plano era simples: entrar em {L2} sem ser vist{a:P}.'], so: () => true },
  'N3.travessia': { pre: (w) => w.T, efeito: (w) => { w.lugar = w.proxLugar(); }, moldes: ['{P} atravessou {L2} em direção ao esconderijo de {A}.', '{P} partiu rumo a {L2} sem olhar para trás.', '{P} seguiu em busca de {A} até {L2}.', '{P} viajou dias inteiros até chegar a {L2}.', '{P} deixou {L} para trás e partiu para {L2}.', '{P} cruzou {L2} de barco.', '{P} subiu pelas trilhas de {L2}.'] },
  'N3.busca': { pre: (w) => w.T, efeito: () => {}, moldes: ['{P} vasculhou {L} em busca de qualquer sinal de {O}.', '{P} procurou {A} por tod{a:L} {L}.', '{P} procurou pistas de {O} em cada canto de {L}.'] },
  'N4.obstaculo': { pre: (w) => w.T, efeito: (w) => { w.custos++; }, moldes: ['Mas a ponte tinha caído, e o caminho estava bloqueado.', 'Uma tempestade impediu {P} de seguir adiante.', 'Por mais que tentasse, {P} não conseguia passar.', 'Os guardas não deixaram {P} passar.', 'Um desabamento fechou o caminho até {L2}.', 'Os guardas de {A} impediram {P} de entrar em {L2}.', 'A correnteza de {L} impedia {P} de atravessar.', 'Os espinhos de {L} fecharam o caminho de {P}.'] },
  'N4.confronto': { pre: (w) => w.vivo.A && w.vivo.P, efeito: (w) => { w.ferido.P = true; w.custos++; }, moldes: ['{A} atacou {P} antes que {ele:P} pudesse reagir.', '{P} e {A} lutaram até o chão tremer.', '{A} enfrentou {P} no meio de {L}.', '{A} desafiou {P} para um duelo.', '{P} enfrentou {A} cara a cara.', '{A} atacou {P} no meio de {L}.', '{P} e {A} se enfrentaram diante de todos em {L}.', '{A} e {P} lutaram sob as árvores de {L}.', '{P} ergueu {O} contra {A}.'] },
  'N4.cerco': { pre: (w) => w.vivo.A, efeito: (w) => { w.custos++; }, moldes: ['Os homens de {A} cercaram {P} por todos os lados.', '{P} ficou encurralad{a:P} entre as paredes de {L}.', 'Os soldados de {A} fecharam todas as saídas.', '{P} se viu cercad{a:P} pelos aliados de {A}.'] },
  'N5.pista': { pre: () => true, efeito: (w) => { w.sabe.add('pista'); }, moldes: ['{P} encontrou pegadas que levavam a {L2}.', '{P} notou uma marca estranha no chão de {L}.', 'Um velho contou a {P} que tinha visto {A} rumo a {L2}.', '{P} achou pegadas na lama de {L}.'] },
  'N5.descoberta': { pre: (w) => w.sabe.has('pista') || w.mentira, efeito: (w) => { w.sabe.add('verdade'); w.mentira = false; }, moldes: ['{P} descobriu que {A} tinha escondido {O} em {L2}.', '{P} percebeu que tinha sido enganad{a:P} desde o começo.', 'Foi então que a verdade veio à tona.', '{P} descobriu onde {A} escondia {O}.', 'Só então {P} entendeu o que {A} queria de verdade.', '{P} descobriu que {A} estava em {L2}.', '{P} descobriu que {O} nunca tinha saído de {L}.', '{P} descobriu em {O} onde {A} se escondia.'] },
  'N5.segredo': { pre: (w) => !!w.M, efeito: (w) => { w.sabe.add('segredo'); }, moldes: ['— Fui eu quem deixou {A} entrar — confessou {M}.', '{M} revelou a {P} o segredo de {O}.', '{M} confessou que conhecia {A} desde a juventude.', '— Eu sei onde {O} está — admitiu {M}.', '{M} revelou a {P} que {A} já tinha estado em {L}.', '— Eu sei quem levou {O} — confessou {M}.'], so: (w) => !!w.M },
  'N9.mentira': { pre: (w) => w.vivo.A, efeito: (w) => { w.mentira = true; w.Q.push('verdade'); }, moldes: ['{A} mentiu sobre o paradeiro de {O}.', '{A} fingiu ser um aliado de {P}.', '{A} espalhou o boato de que {P} era um traidor.', '{A} enganou {P} com uma promessa falsa.', '{A} mentiu para {P} sobre {O}.', '{A} enganou {P} sobre o caminho até {L2}.'] },
  'N10.encruzilhada': { pre: (w) => w.T, efeito: (w) => { w.dilema = true; }, moldes: ['O caminho se dividia em duas trilhas.', '{P} podia salvar {B} ou alcançar {A}, mas não as duas coisas.', 'Havia dois caminhos, e só um levava a {A}.', 'Em {L}, o caminho se dividia em dois.', 'Na saída de {L}, havia duas trilhas.'] },
  'N6.escolha': { pre: (w) => w.dilema, efeito: (w) => { w.dilema = false; }, moldes: ['{P} escolheu a trilha da esquerda, deixando a outra para trás.', 'Entre {B} e {O}, {P} ficou com {B}.', '{P} decidiu seguir sozinh{a:P}.', '{P} escolheu proteger {B} em vez de perseguir {A}.', 'Sem hesitar, {P} preferiu o caminho mais curto.'] },
  'N6.decisao': { pre: () => true, efeito: () => {}, moldes: ['{P} decidiu enfrentar {A} de uma vez.', 'Depois de muito pensar, {P} abriu mão do medo e avançou.', '{P} resolveu que não fugiria mais.', 'Naquela noite, {P} tomou sua decisão: ia até o fim.', '{P} decidiu que enfrentaria {A} em {L}.', '{P} resolveu que não fugiria mais de {A}.'] },
  'N7.sucesso': { pre: (w) => w.vivo.P, efeito: (w) => { w.objeto.dono = 'P'; w.fechar(); }, moldes: ['Por fim, {P} derrotou {A} e recuperou {O}.', 'Finalmente, {P} conseguiu trazer {O} de volta.', '{P} venceu {A} e retomou {O}.'] },
  'N7.fracasso': { pre: () => true, efeito: (w) => { w.fechar(); }, moldes: ['{P} tentou com todas as forças, mas falhou.', 'O plano deu errado, e {A} escapou com {O}.', 'Apesar de tudo, {P} perdeu a luta.', '{A} venceu, e {P} ficou sem nada.'] },
  'N7.acordo': { pre: (w) => w.vivo.A, efeito: (w) => { w.fechar(); }, moldes: ['No fim, {P} e {A} fizeram as pazes.', '{P} e {A} selaram um acordo de paz.', '{P} e {A} chegaram a um acordo.', 'Depois de muito discutir, {P} e {A} fizeram um pacto.'] },
  'N7.resgate': { pre: (w) => !!w.B, efeito: (w) => { w.ferido.B = false; w.fechar(); }, moldes: ['{P} salvou {B} no último instante.', '{P} resgatou {B} das ruínas de {L}.', '{P} tirou {B} do perigo a tempo.', 'No último segundo, {P} libertou {B}.'], so: (w) => !!w.B },
  'N8.custo': { pre: () => true, efeito: () => {}, moldes: ['A vitória custou caro: {P} nunca mais seria {a:P} mesm{a:P}.', 'O preço da vitória foi alto para {P}.', 'A vitória deixou cicatrizes em {P}.', '{P} venceu, mas perdeu muito pelo caminho.'] },
  'N8.recompensa': { pre: () => true, efeito: () => {}, moldes: ['Como recompensa, {L} inteir{a:L} celebrou o nome de {P}.', 'Em troca, {M} entregou a {P} a chave de {L}.', 'Como recompensa, {P} recebeu a gratidão de todos.', '{P} foi recebid{a:P} com festa por todos.'] },
  'N8.alteracao': { pre: () => true, efeito: () => {}, moldes: ['Desde aquele dia, {L} nunca mais foi {a:L} mesm{a:L}.', 'Por isso, {P} passou a ser lembrad{a:P} por todos.', 'Depois daquilo, {P} nunca mais foi {a:P} mesm{a:P}.', 'A partir daquele dia, tudo mudou para {P}.'] },
  // v1.4: beats para sequências longas (cada sequência abre uma questão e a fecha)
  'N1.regra': { pre: () => true, efeito: () => {}, moldes: ['Em {L}, ninguém saía depois do anoitecer.', 'A lei de {L} proibia carregar armas.'] },
  'N2.oportunidade': { pre: (w) => w.T, efeito: () => {}, moldes: ['{P} ouviu falar de uma passagem secreta.', 'Um velho mercador ofereceu ajuda a {P}.', 'Um desconhecido ofereceu ajuda a {P}.', 'Em {L}, {P} ouviu falar de uma passagem secreta.', 'Um velho de {L} ofereceu ajuda a {P}.'] },
  'N3.fuga': { pre: (w) => w.vivo.P, efeito: () => {}, moldes: ['{P} fugiu antes que {A} voltasse.', '{P} escapou por pouco, sem fôlego.', '{P} conseguiu fugir pela saída dos fundos.', '{P} correu sem olhar para trás.', '{P} escapou de {A} pela janela.', '{P} fugiu de {L} antes do amanhecer.', '{P} escapou das mãos de {A}.', '{P} fugiu de {A} pelos fundos de {L}.', '{P} escapou de {L} por uma passagem estreita.', '{P} fugiu a nado pelas águas de {L}.', '{P} fugiu por entre as árvores de {L}.'] },
  'N4.bloqueio': { pre: (w) => w.T, efeito: (w) => { w.custos++; }, moldes: ['Os guardas de {A} bloquearam a entrada de {L}.', 'Uma muralha de pedra bloqueava a passagem.', 'Um portão de ferro trancava a entrada.', 'A passagem estava bloqueada por rochas.', 'Os guardas de {A} bloquearam a saída de {L}.'] },
  'N5.confirmacao': { pre: (w) => w.sabe.has('pista'), efeito: (w) => { w.sabe.add('verdade'); }, moldes: ['As marcas confirmaram o que {P} suspeitava.'] },
  'N6.priorizacao': { pre: (w) => w.T, efeito: () => {}, moldes: ['{P} decidiu que {O} vinha antes de tudo.', 'Para {P}, recuperar {O} era o que mais importava agora.', 'Acima de qualquer coisa, {P} queria {O} de volta.', 'Para {P}, {B} vinha em primeiro lugar.'] },
  'N8.pendencia': { pre: () => true, efeito: () => {}, moldes: ['Mas {A} ainda estava solt{a:A}, em algum lugar.', 'Ainda assim, uma pergunta ficou sem resposta.', 'Mas {A} ainda estava por aí.', 'Nada estava resolvido de verdade.'] },
  'N10.nova_rota': { pre: (w) => w.T, efeito: () => {}, moldes: ['{P} encontrou outro caminho, mais longo e mais perigoso.', 'Sem alternativa, {P} seguiu por uma trilha esquecida.', '{P} tomou outro rumo, pelas montanhas.', '{P} encontrou um atalho que ninguém usava.', 'Sem alternativa, {P} seguiu por uma trilha esquecida rumo a {L2}.', '{P} encontrou outro caminho até {L2}.'] },
  'N11.dissipacao': { pre: () => true, efeito: () => {}, moldes: ['Com o passar dos anos, o rancor entre {P} e {A} foi passando.', 'Aos poucos, o medo de {P} se dissolveu.', 'Com o tempo, a raiva de {P} desapareceu.', 'Pouco a pouco, a dor de {P} foi passando.'] },
};

/** Desfecho escolhido pela ficha → beat de resolução e de consequência. */
const DESFECHO = {
  sucesso: ['N7.sucesso', 'N8.recompensa'],
  fracasso: ['N7.fracasso', 'N8.alteracao'],
  acordo: ['N7.acordo', 'N11.dissipacao'],
  sacrificio: ['N7.sucesso', 'N8.custo'],
  revelacao: ['N5.descoberta', 'N8.alteracao'],
  resgate: ['N7.resgate', 'N8.alteracao'],
};
/** Blocos do meio (cada um é uma pequena sequência coerente). */
const BLOCOS = [
  ['N4.obstaculo'], ['N4.confronto'], ['N4.cerco'], ['N5.pista', 'N5.descoberta'], ['N9.mentira', 'N5.descoberta'],
  ['N10.encruzilhada', 'N6.escolha'], ['N2.escalacao'], ['N3.travessia'], ['N3.busca', 'N5.pista'], ['N5.segredo'], ['N2.crise'], ['N2.ameaca'],
];

// ───────────────────────── simulador ─────────────────────────
function mundo(ficha) {
  const w = {
    B: !!ficha.papel.B, M: !!ficha.papel.M, objeto: { dono: 'P' }, vivo: { P: true, A: true, B: true, M: true }, ferido: {},
    Q: [], T: null, sabe: new Set(), mentira: false, dilema: false, custos: 0, li: 0, lugares: ficha.lugares,
  };
  w.lugar = ficha.lugares[0];
  w.proxLugar = () => ficha.lugares[Math.min(ficha.lugares.length - 1, ++w.li)];
  w.fechar = () => { w.Q = []; w.T = null; };
  return w;
}
/** Simula um enredo; devolve null se algum beat não puder acontecer. */
function simular(ficha, enredo) {
  const w = mundo(ficha);
  for (const b of enredo) {
    const B = BEATS[b];
    if (!B || !B.pre(w) || (B.so && !B.so(w))) return null;
    B.efeito(w);
  }
  return w;
}

// ───────────────────────── planejador ─────────────────────────
const tensaoDe = (enredo) => {
  let t = 0;
  return enredo.map((b) => { const n = b.split('.')[0]; t = Math.max(0, Math.min(1, t * 0.92 + PRIMITIVAS[n].tensao)); return t; });
};
function pontuar(enredo, w) {
  const t = tensaoDe(enredo);
  const n = t.length;
  const alvo = t.map((_, i) => { const x = i / (n - 1); return x < 0.75 ? 0.15 + 0.85 * (x / 0.75) : 1 - 2.4 * (x - 0.75); });
  const erro = t.reduce((s, v, i) => s + (v - Math.max(0, alvo[i])) ** 2, 0) / n;
  const variedade = new Set(enredo.map((b) => b.split('.')[0])).size / 11;
  const repet = enredo.filter((b, i) => i && b === enredo[i - 1]).length;
  const climax = t.indexOf(maxDe(t, 0)) / (n - 1);
  return 1 - erro * 2 + variedade * 0.5 - repet * 0.3 - Math.abs(climax - 0.75) * 0.6 - (w.Q.length ? 0.5 : 0);
}
/**
 * Busca em feixe: monta muitos enredos (exposição + gatilho + objetivo + blocos do meio + clímax + desfecho),
 * simula cada um, descarta os incoerentes e fica com o de melhor nota.
 */
export function planejar(ficha, rnd, tentativas = 60) {
  const [res, con] = DESFECHO[ficha.destino] || DESFECHO.sucesso;
  const meio = Math.max(2, (ficha.cenas || 5) - 2);
  let melhor = null;
  for (let k = 0; k < tentativas; k++) {
    const enredo = ['N1.referencia', 'N1.identidade'];
    if (ficha.papel.B) enredo.push('N1.vinculo');
    enredo.push(rnd() < 0.7 ? 'N2.perda' : 'N2.ameaca', 'N3.objetivo');
    if (ficha.lugares.length > 1) enredo.push('N3.travessia');
    if (ficha.papel.M && rnd() < 0.6) enredo.push('N3.plano');
    for (let j = 0; j < meio; j++) enredo.push(...rnd.escolher(BLOCOS));
    enredo.push('N6.decisao', 'N4.confronto', res, con);
    const w = simular(ficha, enredo);
    if (!w) continue;
    const nota = pontuar(enredo, w);
    if (!melhor || nota > melhor.nota) melhor = { enredo, nota, mundo: w };
  }
  return melhor;
}

// ───────────────────────── realizador ─────────────────────────
function preencher(molde, ficha, lugar, lugar2) {
  const p = ficha.papel;
  const fem = (k) => p[k]?.genero === 'f';
  let s = molde
    .replace(/\{a:L\}/g, () => (ehFem(lugar) ? 'a' : 'o'))
    .replace(/\{os:(\w)(\w)\}/g, (_, x, y) => (fem(x) && fem(y) ? 'as' : 'os'))
    .replace(/\{a:(\w)\}/g, (_, k) => (fem(k) ? 'a' : 'o'))
    .replace(/\{ele:(\w)\}/g, (_, k) => (fem(k) ? 'ela' : 'ele'))
    .replace(/\{([PABM])\}/g, (_, k) => p[k]?.nome || 'alguém')
    .replace(/\{O\}/g, artigo(ficha.objeto))
    .replace(/\{L\}/g, artigo(lugar))
    .replace(/\{L2\}/g, artigo(lugar2));
  return cap(contrair(s));
}

/**
 * Escreve a história a partir da ficha.
 * @param ficha {personagens:[{nome,genero,papel}], lugares:[], objeto, inicio, destino, tom, cenas, semente}
 * @param ler   função opcional (texto) → operação principal lida (o leitor do motor), para conferir cada frase
 */
export function escrever(ficha0, ler = null) {
  const ficha = normalizarFicha(ficha0);
  const rnd = gerador(ficha.semente);
  const plano = planejar(ficha, rnd);
  if (!plano) return { erro: 'Nenhum enredo coerente com essa ficha. Acrescente um aliado ou mais lugares.' };
  const tom = TOM[ficha.tom] || TOM.aventura;
  const usados = new Set();
  const frases = [];
  const w = mundo(ficha);
  let cena = 0;
  const porCena = Math.ceil(plano.enredo.length / (ficha.cenas || 5));
  if (ficha.inicio) frases.push({ texto: cap(ficha.inicio.trim().replace(/([^.!?])$/, '$1.')), beat: null, d: 'D3' });
  frases.push({ texto: cap(contrair(`${artigo(w.lugar)} era ${concordarCom(rnd.escolher(tom.adjL), ehFem(w.lugar))}.`)), beat: null, d: 'D2.2' });
  plano.enredo.forEach((b, i) => {
    if (i && i % porCena === 0) {
      cena++;
      frases.push({ texto: '◇◇◇', beat: null, d: 'D8.3' });
      const novo = (lst) => { const l = lst.filter((x) => !usados.has(x)); const x = rnd.escolher(l.length ? l : lst); usados.add(x); return x; };
      const tr = novo(TRANSICOES);
      frases.push({ texto: /,$/.test(tr) ? tr.replace(/,$/, `, ${novo(tom.ceu.filter((c) => combina(tr, c))).replace(/^(\p{Lu})/u, (m) => m.toLowerCase())}`) : `${tr} ${novo(tom.ceu)}`, beat: null, d: 'D8.1' });
    }
    const r = realizarBeat(b, w, ficha, rnd, usados, ler);
    frases.push({ ...r, cena });
    const int = interior(b, rnd, usados, tom, ficha);
    if (int) frases.push(int);
  });
  const texto = frases.map((f) => f.texto).join(' ').replace(/ ?◇◇◇ ?/g, '\n\n◇◇◇\n\n');
  const comBeat = frases.filter((f) => f.beat);
  return {
    texto, frases, plano: plano.enredo, nota: Math.round(plano.nota * 100) / 100, tensao: tensaoDe(plano.enredo),
    fidelidade: ler ? Math.round((comBeat.filter((f) => f.confirmada).length / comBeat.length) * 100) : null,
    semente: ficha.semente, ficha,
  };
}

/** Moldes em que a protagonista usa o objeto: só valem se ela estiver com ele. */
const USA_OBJETO_P = new Set(['{P} ergueu {O} contra {A}.', '{P} descobriu em {O} onde {A} se escondia.', 'Todos sabiam que {P} guardava {O}.']);
/** Interior (D4): reação da protagonista proporcional à carga da operação (às vezes). */
function interior(b, rnd, usados, tom, ficha, prob = 0.55) {
  const n = b.split('.')[0];
  const carga = ['N2', 'N4', 'N9'].includes(n) || ['N7.fracasso', 'N8.custo', 'N8.pendencia'].includes(b) ? -1 : ['N7', 'N5'].includes(n) ? 1 : 0;
  if (!carga || rnd() >= prob) return null;
  const extra = EMO_EXTRA[ficha.tom] || [[], []];
  const todas = carga < 0 ? [...tom.emoNeg, ...extra[0]] : [...tom.emoPos, ...extra[1]];
  const lst = todas.filter((e) => !usados.has('emo:' + e));
  const emo = rnd.escolher(lst.length ? lst : todas);
  usados.add('emo:' + emo);
  if (!lst.length) for (const e of todas) if (e !== emo) usados.delete('emo:' + e); // recomeça o ciclo de emoções
  const P = ficha.papel.P;
  const gestos = [GESTO[emo] || 'respirou fundo', ...(GESTOS_EXTRA[emo] || [])];
  const quadro = QUADROS_INTERIOR[Math.floor(rnd() * QUADROS_INTERIOR.length)];
  const G = gestos[Math.floor(rnd() * gestos.length)];
  // gesto que começa com verbo ("cerrou os punhos") precisa do sujeito quando abre a frase
  const Gini = /^(o|a|os|as) /.test(G) ? G : `${P.nome} ${G}`;
  const texto = quadro.startsWith('{G}') ? quadro.replace('{G}', cap(Gini)) : quadro.replace('{G}', G);
  return { texto: cap(texto.replace('{P}', P.nome).replace('{aE}', artigo(emo)).replace('{E}', emo)), beat: null, d: 'D4.6' };
}

/**
 * Escolhe e preenche a frase de um beat: só moldes que fazem sentido com o lugar, o objeto e o elenco
 * (verificarMolde), de preferência ainda não usados, e — havendo leitor — o primeiro que o leitor reconhece.
 */
function realizarBeat(b, w, ficha, rnd, usados, ler) {
  const B = BEATS[b];
  const lugarAntes = w.lugar;
  const lugar2 = ficha.lugares[Math.min(ficha.lugares.length - 1, w.li + 1)];
  B.efeito(w);
  const L = b === 'N3.travessia' ? lugarAntes : w.lugar;
  const L2 = b === 'N3.travessia' ? w.lugar : lugar2;
  const recusados = [];
  const comSentido = B.moldes.filter((m) => {
    // continuidade: quem usa o objeto precisa tê-lo agora (o mundo sabe com quem ele está)
    const motivo = (USA_OBJETO_P.has(m) && w.objeto.dono !== 'P' ? `${ficha.papel.P?.nome} não está com ${ficha.objeto}` : null) || verificarMolde(m, { L, L2, O: ficha.objeto, papel: ficha.papel });
    if (motivo) recusados.push({ molde: m, motivo });
    return !motivo;
  });
  const base = comSentido.length ? comSentido : B.moldes;
  const novos = rnd.embaralhar(base).filter((m) => !usados.has(m));
  const n = b.split('.')[0];
  let escolhida = null, molde = null, confirmada = false;
  for (const m of novos.length ? novos : rnd.embaralhar(base)) {
    const t = preencher(m, ficha, L, L2);
    if (!escolhida) { escolhida = t; molde = m; }
    if (!ler || ler(t) === n) { escolhida = t; molde = m; confirmada = !!ler; break; }
  }
  usados.add(molde);
  return { texto: escolhida, beat: b, n, papel: nomePapel(n, b.split('.')[1]), confirmada, molde, recusados, semSentido: !comSentido.length };
}

export function normalizarFicha(f = {}) {
  const ps = (f.personagens && f.personagens.length ? f.personagens : [{ nome: 'Kenji', genero: 'm', papel: 'protagonista' }, { nome: 'Sora', genero: 'f', papel: 'antagonista' }]).map((p) => ({ nome: String(p.nome || '').trim() || 'Alguém', genero: p.genero === 'f' ? 'f' : 'm', papel: p.papel || 'protagonista' }));
  const por = (r) => ps.find((p) => p.papel === r);
  const papel = { P: por('protagonista') || ps[0], A: por('antagonista') || ps.find((p) => p !== ps[0]) || { nome: 'o inimigo', genero: 'm' }, B: por('aliado'), M: por('mentor') };
  const lugares = (f.lugares && f.lugares.length ? f.lugares : ['vila', 'floresta', 'castelo']).map((x) => String(x).trim()).filter(Boolean);
  return { ...f, personagens: ps, papel, lugares, objeto: (f.objeto || 'espada').trim(), destino: f.destino || 'sucesso', tom: f.tom || 'aventura', cenas: Math.max(3, Math.min(12, Number(f.cenas) || 5)), semente: String(f.semente ?? 'mesa') };
}

// ───────────────────────── sentido das combinações ─────────────────────────
/** Traços de cada lugar e objeto do banco (o que cada um permite). */
const T = (s) => new Set(s.split(' '));
export const TRACOS_LUGAR = {
  coberto: T('castelo cripta masmorra caverna torre templo santuário biblioteca academia taverna palácio estação escola fortaleza cabana catedral mina farol abadia mosteiro prisão quartel moinho mansão teatro igreja celeiro armazém estalagem'),
  aberto: T('vila floresta montanha vale deserto ponte porto cidade ilha pântano praça mercado arena ruína jardim muralha oásis geleira vulcão aldeia capital fronteira estrada clareira cemitério lago rio praia lagoa bosque colina planície selva fazenda cais acampamento labirinto'),
  habitado: T('vila cidade aldeia capital porto mercado praça taverna academia escola palácio castelo estação abadia mosteiro prisão quartel fazenda cais mansão teatro igreja estalagem acampamento'),
  queima: T('vila floresta castelo torre templo santuário biblioteca academia taverna palácio estação escola cabana catedral abadia mercado aldeia cidade capital navio jardim bosque selva mosteiro quartel fazenda moinho mansão teatro igreja celeiro armazém estalagem acampamento'),
  aquatico: T('porto ilha navio lago rio praia lagoa cais pântano oásis'),
  natural: T('floresta montanha vale bosque colina planície selva clareira pântano jardim geleira vulcão'),
  desaba: T('castelo cripta masmorra caverna torre templo santuário biblioteca academia taverna palácio estação escola fortaleza cabana catedral mina farol abadia ponte muralha ruína mosteiro prisão quartel moinho mansão teatro igreja celeiro armazém estalagem'),
};
export const TRACOS_OBJETO = {
  joia: T('anel colar amuleto medalhão tiara bracelete coroa talismã pingente broche gema'),
  arma: T('espada adaga escudo arco lança machado cajado báculo elmo punhal sabre foice besta'),
  escrito: T('livro diário carta pergaminho grimório mapa tomo selo'),
  magico: T('amuleto grimório orbe cristal talismã báculo cetro espelho máscara pedra gema sino harpa flauta pena'),
  guardavel: T('espada adaga anel colar amuleto mapa chave livro diário carta relicário coroa cetro medalhão pergaminho grimório cálice selo frasco máscara tiara bracelete talismã espelho cristal orbe tomo pingente broche punhal sabre pena relógio pedra gema flauta'),
};
/** Exigências de cada molde: que traço o lugar ou o objeto precisa ter para a frase fazer sentido. */
export const EXIGE = {
  'Em {L}, todos se conheciam.': { L: 'habitado' },
  'De repente, o teto de {L} desabou.': { L: 'coberto' },
  'Um incêndio se espalhou por {L} em segundos.': { L: 'queima' },
  '{P} atravessou {L2} em direção ao esconderijo de {A}.': { L2: 'aberto' },
  '{P} ficou encurralad{a:P} entre as paredes de {L}.': { L: 'coberto' },
  'Em troca, {M} entregou a {P} a chave de {L}.': { L: 'coberto' },
  'Como recompensa, {L} inteir{a:L} celebrou o nome de {P}.': { L: 'habitado' },
  '{P} resgatou {B} das ruínas de {L}.': { L: 'desaba' },
  'Todos sabiam que {P} guardava {O}.': { O: 'guardavel' },
  '{M} revelou a {P} o segredo de {O}.': { O: 'magico' },
  '{A} ameaçou destruir {L} inteir{a:L}.': { L: 'habitado' },
  'Em {L}, ninguém saía depois do anoitecer.': { L: 'habitado' },
  'A lei de {L} proibia carregar armas.': { L: 'habitado' },
  '{P} conseguiu fugir pela saída dos fundos.': { L: 'coberto' },
  'Os guardas de {A} bloquearam a entrada de {L}.': { L: 'coberto' },
  '{P} decidiu que {O} vinha antes de tudo.': { O: 'guardavel' },
  'Uma enchente invadiu {L} durante a noite.': { L: 'habitado' },
  'As árvores de {L} cresciam havia séculos.': { L: 'natural' },
  'As águas de {L} eram calmas naquele tempo.': { L: 'aquatico' },
  'As águas de {L} subiram de repente.': { L: 'aquatico' },
  'Um deslizamento de terra atingiu {L}.': { L: 'natural' },
  '{P} cruzou {L2} de barco.': { L2: 'aquatico' },
  '{P} subiu pelas trilhas de {L2}.': { L2: 'natural' },
  'A correnteza de {L} impedia {P} de atravessar.': { L: 'aquatico' },
  'Os espinhos de {L} fecharam o caminho de {P}.': { L: 'natural' },
  '{P} achou pegadas na lama de {L}.': { L: 'natural' },
  '{P} fugiu a nado pelas águas de {L}.': { L: 'aquatico' },
  '{P} fugiu por entre as árvores de {L}.': { L: 'natural' },
  '{A} e {P} lutaram sob as árvores de {L}.': { L: 'natural' },
  '{P} ergueu {O} contra {A}.': { O: 'arma' },
  '{P} descobriu em {O} onde {A} se escondia.': { O: 'escrito' },
  '{P} fugiu de {A} pelos fundos de {L}.': { L: 'coberto' },
  'Os guardas de {A} bloquearam a saída de {L}.': { L: 'coberto' },
  'Um velho de {L} ofereceu ajuda a {P}.': { L: 'habitado' },
  '{P} escapou de {A} pela janela.': { L: 'coberto' },
  'Os soldados de {A} fecharam todas as saídas.': { L: 'coberto' },
  '{P} foi recebid{a:P} com festa por todos.': { L: 'habitado' },
};
const CONHECIDOS_L = new Set(Object.values(TRACOS_LUGAR).flatMap((x) => [...x]).concat('navio arena cemitério'.split(' ')));
const CONHECIDOS_O = new Set(Object.values(TRACOS_OBJETO).flatMap((x) => [...x]).concat('lanterna bússola baú cofre'.split(' ')));
const base = (v) => String(v || '').toLowerCase().replace(/^(o|a|os|as) /, '').trim();
const cabe = (molde, slot, valor) => {
  const req = EXIGE[molde]?.[slot];
  if (!req) return true;
  const v = base(valor);
  const [tracos, conhecidos] = slot === 'O' ? [TRACOS_OBJETO, CONHECIDOS_O] : [TRACOS_LUGAR, CONHECIDOS_L];
  if (!conhecidos.has(v)) return true; // palavra fora do banco (lugar inventado pelo autor): sem como saber, aceita
  return tracos[req].has(v);
};
const NOME_SLOT = { P: 'protagonista', A: 'antagonista', B: 'aliado', M: 'mentor' };
/** O molde faz sentido com estes lugares e objeto? Devolve o motivo da recusa, se houver. */
export function verificarMolde(molde, { L, L2, O, papel } = {}) {
  if (papel) for (const k of new Set((molde.match(/\{([PABM])\}/g) || []).map((x) => x[1]))) if (!papel[k]) return `falta ${NOME_SLOT[k]}`;
  if (L2 != null && /\{L2\}/.test(molde) && L != null && base(L2) === base(L)) return 'próximo lugar igual ao atual';
  for (const [slot, v] of [['L', L], ['L2', L2], ['O', O]]) {
    // a exigência vale mesmo sem o slot no texto: "fugiu pela saída dos fundos" pede um lugar coberto
    if (v == null || (!new RegExp(`\\{${slot}\\}`).test(molde) && !EXIGE[molde]?.[slot])) continue;
    if (!cabe(molde, slot, v)) return `${slot === 'O' ? 'objeto' : 'lugar'} "${v}" não é ${EXIGE[molde][slot]}`;
  }
  return null;
}

// ───────────────────────── biblioteca combinatória ─────────────────────────
/** Banco de nomes, lugares e objetos para a biblioteca (a história usa os da ficha). */
const SILABAS = 'a ka ki ko ku sa shi su ta to na ni no ha hi ho ma mi mo ya yu yo ra ri ro ru re ke se te ne me ze ji da do ga go ba bo'.split(' ');
const NOMES_BASE = 'Kenji Sora Yuki Haru Rin Aiko Takeshi Mei Ren Hana Daichi Kaori Sakura Riku Akira Emi Kaito Nami Shun Yuna Gojo Megumi Nobara Yuji Maki Toji Naoya Sayaka Kenta Hiro Lin Rei Ayumi Shoto Mai Hinata Riko Kaede Tadashi Mizuki Ana Bruno Carla Diego Elisa Felipe Gabriela Heitor Iara João Lara Mateus Nina Otávio Paula Rafael Sofia Tiago Vitória'.split(' ');
/** Nomes: 60 de base + 1.600 gerados por duas sílabas (Kaito, Mirei, Haruki…). */
const NOMES_GERADOS = SILABAS.flatMap((a) => SILABAS.map((b) => (a + b)[0].toUpperCase() + (a + b).slice(1)));
export const BANCO = {
  nomes: [...new Set([...NOMES_BASE, ...NOMES_GERADOS])],
  lugares: 'vila floresta castelo cripta masmorra caverna torre templo santuário porto cidade montanha vale deserto ponte biblioteca academia taverna palácio ruína ilha pântano estação escola praça mercado navio arena fortaleza cabana catedral mina farol abadia cemitério jardim muralha oásis geleira vulcão aldeia capital fronteira estrada clareira lago rio praia lagoa bosque colina planície selva mosteiro prisão quartel fazenda moinho cais mansão teatro igreja celeiro armazém estalagem acampamento labirinto'.split(' '),
  objetos: 'espada adaga anel colar amuleto mapa chave livro diário carta relicário coroa cetro lanterna bússola medalhão pergaminho grimório escudo arco cálice selo frasco máscara elmo machado lança tiara bracelete talismã espelho cristal orbe tomo baú cofre báculo cajado pingente broche punhal sabre foice besta pena relógio pedra gema sino harpa flauta'.split(' '),
};
/** Falling factorial n·(n−1)·…·(n−k+1), em BigInt. */
const arranjo = (n, k) => { let r = 1n; for (let i = 0; i < k; i++) r *= BigInt(n - i); return r; };
const cacheEspaco = new WeakMap();
/**
 * Espaço de um molde: quantas frases brutas ele gera, quantas fazem sentido e por que as outras são recusadas.
 * Regras: (1) cada papel é uma pessoa diferente (nomes distintos); (2) o lugar/objeto precisa do traço que o molde exige;
 * (3) o próximo lugar ({L2}) não pode ser o mesmo que o atual ({L}).
 */
function espacoDoMolde(m, banco) {
  let porBanco = cacheEspaco.get(banco);
  if (!porBanco) cacheEspaco.set(banco, (porBanco = new Map()));
  if (porBanco.has(m)) return porBanco.get(m);
  const pess = [...new Set((m.match(/\{([PABM])\}/g) || []).map((x) => x[1]))];
  const temL = /\{L\}/.test(m), temL2 = /\{L2\}/.test(m), temO = /\{O\}/.test(m);
  const nN = banco.nomes.length, nL = banco.lugares.length, nO = banco.objetos.length;
  const Ls = temL ? banco.lugares.filter((l) => cabe(m, 'L', l)) : [null];
  const L2s = temL2 ? banco.lugares.filter((l) => cabe(m, 'L2', l)) : [null];
  const pares = [];
  for (const a of Ls) for (const b of L2s) if (!(temL && temL2 && a === b)) pares.push([a, b]);
  const Os = temO ? banco.objetos.filter((o) => cabe(m, 'O', o)) : [null];
  const pessBruto = (BigInt(nN) * 2n) ** BigInt(pess.length);
  const pessValido = arranjo(nN, pess.length) * 2n ** BigInt(pess.length);
  const bruto = pessBruto * BigInt(temL ? nL : 1) * BigInt(temL2 ? nL : 1) * BigInt(temO ? nO : 1);
  const valido = pessValido * BigInt(pares.length) * BigInt(Os.length);
  const recusas = {};
  if (pess.length > 1) recusas['mesmo nome em dois papéis'] = bruto - bruto / pessBruto * pessValido;
  const req = EXIGE[m] || {};
  for (const [slot, tr] of Object.entries(req)) {
    const fora = (slot === 'O' ? nO - Os.length : nL - (slot === 'L' ? Ls.length : L2s.length));
    const total = slot === 'O' ? nO : nL;
    if (fora > 0) recusas[`${slot === 'O' ? 'objeto' : 'lugar'} sem o traço "${tr}" (${fora} de ${total})`] = (bruto * BigInt(fora)) / BigInt(total);
  }
  if (temL && temL2) recusas['ir para o mesmo lugar onde já está'] = (bruto * BigInt(Ls.filter((l) => L2s.includes(l)).length)) / BigInt(nL * nL);
  const e = { molde: m, pessoas: pess, bruto, valido, recusas, Ls, pares, Os };
  porBanco.set(m, e);
  return e;
}
/** Quantas frases diferentes cada beat consegue gerar com o banco (BigInt): brutas e com sentido. */
export function contarCombinacoes(banco = BANCO) {
  let frases = 0n, validas = 0n;
  const porBeat = {}, porBeatValido = {};
  for (const [k, b] of Object.entries(BEATS)) {
    let tot = 0n, ok = 0n;
    for (const m of b.moldes) { const e = espacoDoMolde(m, banco); tot += e.bruto; ok += e.valido; }
    porBeat[k] = tot; porBeatValido[k] = ok;
    frases += tot; validas += ok;
  }
  // frases de apoio: descrição de lugar, interior, transição (todas fazem sentido por construção)
  const tons = Object.values(TOM);
  const nL = BigInt(banco.lugares.length), nN = BigInt(banco.nomes.length);
  const apoio = BigInt(tons.reduce((s, t) => s + t.adjL.length, 0)) * nL + nN * 2n * BigInt(Object.keys(GESTO).length) + BigInt(TRANSICOES.length * tons.reduce((s, t) => s + t.ceu.length, 0));
  frases += apoio; validas += apoio;
  const media = validas / BigInt(Object.keys(BEATS).length);
  const paragrafos = media ** 3n;
  return { frases, validas, apoio, porBeat, porBeatValido, paragrafos, palavrasReais: 54225151 };
}
/**
 * Catálogo completo: cada molde com operação, papel, exigências, frases brutas, frases com sentido,
 * taxa e motivos de recusa. É o registro do que faz e do que não faz sentido.
 */
export function catalogoDeCombinacoes(banco = BANCO) {
  const linhas = [];
  for (const [k, b] of Object.entries(BEATS)) {
    for (const m of b.moldes) {
      const e = espacoDoMolde(m, banco);
      const n0 = k.split('.')[0];
      linhas.push({
        beat: k, operacao: n0, papel: nomePapel(n0, k.split('.')[1]), molde: m, exige: EXIGE[m] || {}, pessoas: e.pessoas,
        bruto: e.bruto, valido: e.valido, taxa: e.bruto ? Number((e.valido * 10000n) / e.bruto) / 100 : 100,
        recusas: Object.fromEntries(Object.entries(e.recusas).map(([r, v]) => [r, String(v)])),
      });
    }
  }
  const tot = contarCombinacoes(banco);
  return { linhas, brutas: tot.frases, validas: tot.validas, taxa: Number((tot.validas * 10000n) / tot.frases) / 100 };
}
/** Decodifica o índice n (0 ≤ n < válidas do molde) em uma frase: lugar(es), objeto, nomes distintos e gêneros. */
function decodificarMolde(k, m, e, n, banco) {
  n = BigInt(n);
  const ficha = { papel: {}, lugares: [], objeto: '' };
  const take = (r) => { const v = Number(n % BigInt(r)); n /= BigInt(r); return v; };
  const [lugar, lugar2] = e.pares[take(e.pares.length)];
  ficha.objeto = e.Os[take(e.Os.length)] || '';
  const livres = [...banco.nomes];
  for (const s of e.pessoas) {
    const g = take(2);
    const i = take(livres.length);
    ficha.papel[s] = { nome: livres[i], genero: g ? 'f' : 'm' };
    livres.splice(i, 1);
  }
  const n0 = k.split('.')[0];
  return { beat: k, operacao: n0, papel: nomePapel(n0, k.split('.')[1]), molde: m, texto: preencher(m, ficha, lugar || '', lugar2 || '') };
}
/** Amostra determinística de q frases com sentido de um molde (para conferir o catálogo). */
export function amostrarMolde(k, m, q = 5, semente = 'amostra', banco = BANCO) {
  const e = espacoDoMolde(m, banco);
  const rnd = gerador(semente + '|' + m);
  const out = [];
  for (let i = 0; i < q; i++) {
    // índice aleatório grande: combina várias saídas do gerador
    let n = 0n;
    for (let j = 0; j < 4; j++) n = n * 4294967296n + BigInt(Math.floor(rnd() * 4294967296));
    out.push(decodificarMolde(k, m, e, n % e.valido, banco));
  }
  return out;
}
/** Problemas de forma numa frase gerada (sobras de molde, contração esquecida, espaço duplo). */
export function problemasDeForma(t) {
  const p = [];
  if (/[{}]/.test(t)) p.push('sobra de molde');
  if (/\b(de|em|por) (o|a|os|as) /.test(t)) p.push('contração esquecida');
  if (/(^|\s)a (o|os) /.test(t)) p.push('contração esquecida (ao)');
  if (/  /.test(t)) p.push('espaço duplo');
  if (/^[\p{Ll}]/u.test(t.replace(/^— /, ''))) p.push('começa com minúscula');
  return p;
}
/** A frase de número N entre as frases COM SENTIDO (sempre a mesma; N vai de 0 a validas−1). */
export function fraseNumero(N, banco = BANCO) {
  let n = BigInt(N);
  if (n < 0n) return null;
  for (const [k, b] of Object.entries(BEATS)) {
    for (const m of b.moldes) {
      const e = espacoDoMolde(m, banco);
      if (n >= e.valido) { n -= e.valido; continue; }
      return { numero: String(N), ...decodificarMolde(k, m, e, n, banco) };
    }
  }
  return null;
}

// ───────────────────────── v1.4 · história longa em níveis ─────────────────────────
/**
 * Hierarquia que o escritor longo usa e registra:
 *   arco  → uma história completa (objetivo próprio, objeto, antagonista, lugares), com 3 atos;
 *   ato   → I (mundo comum → gatilho → compromisso), II (sequências de complicação, com ponto médio), III (decisão → clímax → desfecho);
 *   sequência → uma questão aberta e fechada (2–3 cenas); termina numa operação que fecha (descoberta, escolha, fuga, nova rota, resolução…);
 *   cena  → um tempo e um lugar contínuos; abre com transição de tempo e/ou descrição do lugar; tem 1–3 beats;
 *   beat  → uma operação da Camada 1 (frase principal) + as frases de apoio que a cercam (descrição, interior).
 */
const SEQ_MEIO = {
  busca: { cenas: [['N3.busca'], ['N5.pista'], ['N5.descoberta']], revela: true },
  mentira: { cenas: [['N9.mentira'], ['N5.descoberta']], revela: true },
  segredo: { cenas: [['N5.segredo'], ['N6.priorizacao']], revela: true, exige: 'M' },
  dilema: { cenas: [['N10.encruzilhada'], ['N6.escolha']], exige: 'B' },
  obstaculo: { cenas: [['N4.obstaculo'], ['N10.nova_rota']] },
  bloqueio: { cenas: [['N4.bloqueio'], ['N2.oportunidade', 'N10.nova_rota']] },
  confronto: { cenas: [['N4.confronto'], ['N3.fuga']] },
  cerco: { cenas: [['N4.cerco'], ['N3.fuga']] },
  escalacao: { cenas: [['N2.escalacao'], ['N3.fuga']], exige: 'B' },
  crise: { cenas: [['N2.crise'], ['N3.fuga']] },
};
const PULOS_DE_ARCO = ['Meses se passaram.', 'Um ano se passou.', 'As estações mudaram, e a vida seguiu.', 'Muito tempo depois, a calma voltou.', 'Anos se passaram.', 'Semanas se passaram sem notícias.'];
const MAIS_TRANSICOES = ['No dia seguinte,', 'Mais tarde,', 'Ao amanhecer,', 'Naquela mesma noite,', 'Algumas horas depois,', 'De madrugada,', 'Dois dias depois,', 'Ao meio-dia,'];
const ROMANO = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

/** Planeja um arco: atos → sequências → cenas → beats, simulando o mundo para só aceitar o que pode acontecer. */
function planejarArco(fa, rnd, nSeq, destino, ultimo, primeiro) {
  const w = mundo(fa);
  // um beat só entra se pode acontecer (pré-condição) E se tem pelo menos uma frase que faz sentido ali
  const temMolde = (b, w2) => {
    const antes = w2.lugar;
    const L2 = fa.lugares[Math.min(fa.lugares.length - 1, w2.li + 1)];
    return BEATS[b].moldes.some((m) => !verificarMolde(m, { L: antes, L2: b === 'N3.travessia' ? L2 : L2, O: fa.objeto, papel: fa.papel }));
  };
  const ok = (beats) => { const w2 = clonarMundo(w); for (const b of beats) { const B = BEATS[b]; if (!B || !B.pre(w2) || (B.so && !B.so(w2)) || !temMolde(b, w2)) return false; B.efeito(w2); } return true; };
  const aplicar = (beats) => { for (const b of beats) BEATS[b].efeito(w); };
  const atos = [];
  // Ato I — uma sequência: mundo comum, gatilho, compromisso
  const c1 = ['N1.referencia', 'N1.identidade'];
  if (fa.papel.B && primeiro) c1.push('N1.vinculo'); else if (rnd() < 0.5 && temMolde('N1.regra', w)) c1.push('N1.regra');
  const c2 = rnd() < 0.4 ? ['N2.ameaca', 'N2.perda'] : ['N2.perda'];
  const c3 = ['N3.objetivo'];
  if (fa.papel.M && rnd() < 0.6) c3.push('N3.plano');
  aplicar([...c1, ...c2, ...c3]);
  atos.push({ ato: 1, sequencias: [{ tipo: 'abertura', cenas: [c1, c2, c3] }] });
  // Ato II — viagem (se houver para onde ir) + sequências do meio; a do meio é de revelação (ponto médio)
  const seqs2 = [];
  if (fa.lugares.length > 1) { const v = [['N3.travessia'], ['N4.obstaculo'], ['N10.nova_rota']]; if (ok(v.flat())) { aplicar(v.flat()); seqs2.push({ tipo: 'viagem', cenas: v }); } }
  const meioIdx = Math.floor((nSeq + seqs2.length) / 2);
  let anterior = null, tentativas = 0;
  while (seqs2.length < nSeq + (fa.lugares.length > 1 ? 1 : 0) && tentativas++ < 200) {
    const querRevelar = seqs2.length === meioIdx;
    const pool = Object.keys(SEQ_MEIO).filter((k) => k !== anterior && (!querRevelar || SEQ_MEIO[k].revela) && (!SEQ_MEIO[k].exige || fa.papel[SEQ_MEIO[k].exige]));
    const tipo = rnd.escolher(pool);
    let cenas = SEQ_MEIO[tipo].cenas.map((c) => [...c]);
    if (tipo === 'busca' && !ok(cenas.flat())) continue;
    if (tipo === 'mentira' && rnd() < 0.5) cenas = [['N9.mentira'], ['N5.pista'], ['N5.descoberta']];
    if (!ok(cenas.flat())) continue;
    aplicar(cenas.flat());
    seqs2.push({ tipo, cenas, pontoMedio: querRevelar || undefined });
    anterior = tipo;
  }
  atos.push({ ato: 2, sequencias: seqs2 });
  // Ato III — decisão e clímax; depois o desfecho (e, se a história continua, uma pendência que liga ao próximo arco)
  let [res, con] = DESFECHO[destino] || DESFECHO.sucesso;
  if (!ok(['N6.decisao', 'N4.confronto', res])) [res, con] = DESFECHO.sucesso;
  const climax = [['N6.decisao'], ['N4.confronto', res]];
  aplicar(climax.flat());
  const fim = [con];
  if (!ultimo && destino !== 'fracasso' && rnd() < 0.7) fim.push('N8.pendencia');
  atos.push({ ato: 3, sequencias: [{ tipo: 'clímax', cenas: climax }, { tipo: 'desfecho', cenas: [fim] }] });
  return atos;
}
function clonarMundo(w) {
  const c = { ...w, objeto: { ...w.objeto }, vivo: { ...w.vivo }, ferido: { ...w.ferido }, Q: [...w.Q], sabe: new Set(w.sabe) };
  c.proxLugar = () => w.lugares[Math.min(w.lugares.length - 1, ++c.li)];
  c.fechar = () => { c.Q = []; c.T = null; };
  return c;
}

/**
 * Escreve uma história longa dividida em arcos, atos, sequências, cenas e beats — e registra, frase a frase,
 * a que nível cada uma pertence (o gabarito). Determinística: mesma ficha + semente = mesmo texto.
 * @param ficha0 ficha normal + { arcos: 1–12, sequencias: 2–8 por ato II, marcadores: true }
 */
export function escreverLonga(ficha0, ler = null) {
  const ficha = normalizarFicha(ficha0);
  const nArcos = Math.max(1, Math.min(12, Number(ficha0.arcos) || 3));
  const nSeq = Math.max(2, Math.min(8, Number(ficha0.sequencias) || 3));
  const marcadores = ficha0.marcadores !== false;
  const rnd = gerador(ficha.semente + '|longa');
  const tom = TOM[ficha.tom] || TOM.aventura;
  const usados = new Set();
  const antags = ficha.personagens.filter((p) => p.papel === 'antagonista');
  if (!antags.length) antags.push(ficha.papel.A);
  // lugares: os da ficha primeiro, depois do banco (para arcos novos irem a lugares novos)
  const extras = rnd.embaralhar(BANCO.lugares.filter((l) => !ficha.lugares.includes(l)));
  const todosLugares = [...ficha.lugares, ...extras];
  const objetosUsados = new Set([ficha.objeto]);
  const frases = [];
  const plano = [];
  const id = { ato: 0, seq: 0, cena: 0, beat: 0 };
  let destinoAnterior = null, objeto = ficha.objeto;
  const transicoes = [...TRANSICOES, ...MAIS_TRANSICOES];
  const novo = (lst, chave) => { const l = lst.filter((x) => !usados.has(chave + x)); if (!l.length) for (const x of lst) usados.delete(chave + x); const x = rnd.escolher(l.length ? l : lst); usados.add(chave + x); return x; };

  // v1.5 · memória da história (continuidade entre arcos): o que muda num arco persiste nos seguintes
  const P0 = ficha.papel.P;
  const H = { vida: 'vivo', cicatrizes: [], objetos: [], antag: {}, conhecimento: [], aliados: [], registro: [] };
  const reg = (arco, entidade, componente, antes, depois, causa) => H.registro.push({ arco, entidade, componente, antes, depois, causa });
  const lembrar = (b, k, A, objeto) => {
    if (b === 'N2.perda') reg(k, objeto, 'dono', P0.nome, A.nome, 'roubo');
    if (b === 'N4.confronto' && H.vida === 'vivo') { H.vida = 'ferido'; reg(k, P0.nome, 'vida', 'vivo', 'ferido', `luta contra ${A.nome}`); H.ultimaLuta = A.nome; }
    if (b === 'N8.custo') { H.cicatrizes.push(A.nome); reg(k, P0.nome, 'traços', null, `cicatriz (${A.nome})`, 'o preço da vitória'); }
    if (b === 'N7.sucesso' || b === 'N7.resgate') { if (!H.objetos.includes(objeto)) H.objetos.push(objeto); H.antag[A.nome] = 'derrotado'; reg(k, objeto, 'dono', A.nome, P0.nome, 'vitória'); reg(k, A.nome, 'estado', 'livre', 'derrotad' + (A.genero === 'f' ? 'a' : 'o'), 'clímax'); }
    if (b === 'N7.fracasso') { H.antag[A.nome] = 'venceu:' + objeto; reg(k, A.nome, 'posse', null, objeto, 'fracasso de ' + P0.nome); }
    if (b === 'N7.acordo') { H.antag[A.nome] = 'aliado'; reg(k, A.nome, 'relação', 'hostil', 'aliado', 'acordo'); }
    if (/^N5\.(descoberta|segredo|confirmacao)$/.test(b)) { H.conhecimento.push(`${b} (arco ${k + 1})`); reg(k, P0.nome, 'conhecimento', null, b.split('.')[1], 'arco ' + (k + 1)); }
  };
  /** Frases que lembram o que persistiu dos arcos anteriores (o leitor confere: só entra o que ele lê como estado ou como apoio). */
  const lembrancas = (k, A, objeto) => {
    if (k === 0) return [];
    const out = [];
    const P = P0.nome;
    const ant = H.objetos.filter((o) => o !== objeto && !H.lembrados?.has(o)).slice(-1)[0];
    if (ant) { (H.lembrados ||= new Set()).add(ant); out.push(`${P} ainda guardava ${artigo(ant)} da última aventura.`); }
    if (H.cicatrizes.length) out.push(`${P} ainda tinha a cicatriz daquela noite.`);
    else if (H.ultimaLuta && !H.marcaDita) { H.marcaDita = true; out.push(`${P} ainda trazia no braço a marca da última batalha.`); }
    const est = H.antag[A.nome];
    if (est === 'derrotado') out.push(`${A.nome} estava livre de novo.`);
    if (est && est.startsWith('venceu:')) out.push(`${A.nome} ainda tinha ${artigo(est.slice(7))}.`);
    for (const [nome, e] of Object.entries(H.antag)) if (e === 'aliado' && nome !== A.nome && !H.aliados.includes(nome)) { H.aliados.push(nome); out.push(`${nome} agora era aliad${antags.find((x) => x.nome === nome)?.genero === 'f' ? 'a' : 'o'} de ${P}.`); }
    return out.map(cap);
  };
  for (let k = 0; k < nArcos; k++) {
    const ultimo = k === nArcos - 1;
    const A = antags[k % antags.length];
    if (k > 0 && destinoAnterior !== 'fracasso') {
      const livres = [...TRACOS_OBJETO.guardavel].filter((o) => !objetosUsados.has(o));
      objeto = rnd.escolher(livres.length ? livres : [...TRACOS_OBJETO.guardavel]);
      objetosUsados.add(objeto);
    }
    const ini = (k * 2) % Math.max(1, todosLugares.length);
    const lugares = [0, 1, 2].map((j) => todosLugares[(ini + j) % todosLugares.length]).filter((x, j, a) => a.indexOf(x) === j);
    let destino = ficha.destino;
    if (!ultimo) {
      const op = ['sucesso', 'revelacao', 'sucesso', 'fracasso', ...(ficha.papel.B ? ['resgate'] : [])].filter((d) => !(d === 'fracasso' && destinoAnterior === 'fracasso'));
      destino = rnd.escolher(op);
    }
    const fa = { ...ficha, papel: { ...ficha.papel, A }, lugares, objeto };
    const atos = planejarArco(fa, rnd, nSeq, destino, ultimo, k === 0);
    const titulo = `Arco ${ROMANO[k] || k + 1} — ${cap(artigo(objeto))}`;
    plano.push({ arco: k, titulo, antagonista: A.nome, objeto, lugares, destino, atos });
    // realização
    const w = mundo(fa);
    let descrito = null;
    if (marcadores) frases.push({ texto: titulo, tipo: 'titulo', arco: k });
    atos.forEach((ato) => {
      ato.sequencias.forEach((sq) => {
        sq.cenas.forEach((cenaBeats, ci) => {
          const nivel = { arco: k, ato: id.ato, seq: id.seq, cena: id.cena };
          if (frases.length && !(marcadores && frases[frases.length - 1].tipo === 'titulo')) {
            if (marcadores) frases.push({ texto: '◇◇◇', tipo: 'quebra' });
          }
          const abertura = [];
          if (ci === 0 && ato.ato === 1 && sq.tipo === 'abertura' && k > 0) abertura.push(novo(PULOS_DE_ARCO, 'pulo:'));
          else if (!(k === 0 && id.cena === 0)) {
            const tr = novo(transicoes, 'tr:');
            const ceus = [...tom.ceu, ...(CEU_EXTRA[ficha.tom] || CEU_EXTRA.aventura), ...CEU_COMPOSTO].filter((c) => combina(tr, c));
            const ceu = novo(ceus, 'ceu:');
            abertura.push(/,$/.test(tr) ? tr.replace(/,$/, `, ${ceu.replace(/^(\p{Lu})/u, (m) => m.toLowerCase())}`) : `${tr} ${ceu}`);
          }
          if (descrito !== w.lugar) { abertura.push(cap(contrair(`${artigo(w.lugar)} era ${concordarCom(novo(tom.adjL, 'adj:'), ehFem(w.lugar))}.`))); descrito = w.lugar; }
          const beatAbre = id.beat;
          for (const t of abertura) frases.push({ texto: t, d: 'D8.1', ...nivel, beat: beatAbre, apoio: true });
          for (const b of cenaBeats) {
            const r = realizarBeat(b, w, fa, rnd, usados, ler);
            frases.push({ ...r, ...nivel, beat: id.beat, chave: b });
            lembrar(b, k, A, objeto);
            const int = interior(b, rnd, usados, tom, fa, 0.6);
            if (int) frases.push({ ...int, ...nivel, beat: id.beat, apoio: true });
            id.beat++;
          }
          // primeira cena de um arco novo: o que persistiu (objeto guardado, cicatriz, inimigo que volta, aliado novo)
          if (ci === 0 && ato.ato === 1 && sq.tipo === 'abertura') {
            for (const t of lembrancas(k, A, objeto)) {
              const l = ler ? ler(t) : null;
              if (l === null) frases.push({ texto: t, d: 'D1.3', ...nivel, beat: id.beat - 1, apoio: true, continuidade: true });
              else if (l === 'N1') { frases.push({ texto: t, beat: id.beat, n: 'N1', papel: nomePapel('N1', 'referencia'), confirmada: true, ...nivel, chave: 'N1.referencia', continuidade: true }); id.beat++; }
            }
          }
          id.cena++;
        });
        id.seq++;
      });
      id.ato++;
    });
    destinoAnterior = destino;
    // entre arcos o tempo passa: ferimento sara (fica a lembrança), emoções se dissolvem
    if (H.vida === 'ferido' && !ultimo) { H.vida = 'vivo'; reg(k, P0.nome, 'vida', 'ferido', 'vivo', 'o tempo passou'); }
  }
  // texto com e sem marcadores; posição de cada frase no texto (para alinhar com a leitura)
  const montar = (comMarcas) => {
    let texto = '';
    const pos = [];
    let naLinha = 0;
    frases.forEach((f, i) => {
      if (f.tipo === 'titulo' || f.tipo === 'quebra') {
        if (!comMarcas) { pos[i] = null; return; }
        texto = texto.replace(/\s*$/, '') + (texto ? '\n\n' : '') ;
        pos[i] = texto.length; texto += f.texto + '\n\n'; naLinha = 0; return;
      }
      if (!comMarcas && naLinha >= 5) { texto = texto.replace(/\s*$/, '') + '\n\n'; naLinha = 0; }
      if (texto && !/\s$/.test(texto)) texto += ' ';
      pos[i] = texto.length; texto += f.texto; naLinha++;
    });
    return { texto: texto.trim(), pos };
  };
  const com = montar(true), sem = montar(false);
  const comBeat = frases.filter((f) => f.beat != null && !f.apoio && f.chave);
  const palavras = frases.filter((f) => !f.tipo).reduce((s, f) => s + f.texto.split(/\s+/).length, 0);
  return {
    texto: com.texto, posicoes: com.pos, textoSemMarcas: sem.texto, posicoesSemMarcas: sem.pos,
    frases, plano,
    contagem: { arcos: nArcos, atos: id.ato, sequencias: id.seq, cenas: id.cena, beats: id.beat, frases: frases.filter((f) => !f.tipo).length, palavras },
    fidelidade: ler ? Math.round((comBeat.filter((f) => f.confirmada).length / comBeat.length) * 100) : null,
    semSentido: comBeat.filter((f) => f.semSentido).length,
    continuidade: { registro: H.registro, final: { vida: H.vida, objetos: H.objetos, cicatrizes: H.cicatrizes, antagonistas: H.antag, conhecimento: H.conhecimento }, lembrancas: frases.filter((f) => f.continuidade).map((f) => f.texto) },
    verificacao: {
      forma: frases.filter((f) => !f.tipo && problemasDeForma(f.texto).length).length,
      distintas: new Set(frases.filter((f) => !f.tipo).map((f) => f.texto)).size,
      recusadasPorSentido: frases.reduce((s, f) => s + (f.recusados?.length || 0), 0),
    },
    semente: ficha.semente, ficha,
  };
}
