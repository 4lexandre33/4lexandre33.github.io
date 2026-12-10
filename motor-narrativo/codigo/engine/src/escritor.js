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
  r.embaralhar = (lst) => { const a = [...lst]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  return r;
}

// ───────────────────────── língua ─────────────────────────
const FEM = /(a|ção|dade|gem|ez|ã)$/;
const MASC_A = /^(dia|mapa|planeta|poeta|problema|tema|sistema|fantasma|profeta|pirata|guia|clima)$/;
export function artigo(nome) {
  if (!nome) return '';
  if (/^(o|a|os|as|um|uma) /i.test(nome) || /^[\p{Lu}]/u.test(nome)) return nome;
  const f = FEM.test(nome) && !MASC_A.test(nome);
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
  romance: { adjL: ['tranquilo', 'florido', 'iluminado', 'quente', 'pequeno', 'cheio de gente'], ceu: ['O céu estava limpo e azul.', 'Uma brisa leve atravessava a rua.', 'A cidade acendia as primeiras luzes.'], emoNeg: ['saudade', 'ciúme', 'insegurança'], emoPos: ['alegria', 'ternura', 'esperança'] },
};
const GESTO = { medo: 'as mãos tremiam', raiva: 'cerrou os punhos', angústia: 'o peito apertou', tristeza: 'os olhos se encheram de lágrimas', culpa: 'baixou os olhos', mágoa: 'engoliu em seco', pavor: 'o coração disparou', desespero: 'a respiração falhou', saudade: 'sorriu sem vontade', ciúme: 'desviou o olhar', insegurança: 'mordeu o lábio', alívio: 'soltou o ar devagar', esperança: 'levantou a cabeça', orgulho: 'endireitou os ombros', ternura: 'sorriu de leve', paz: 'fechou os olhos por um instante', coragem: 'deu um passo à frente', calma: 'respirou fundo', alegria: 'riu sem perceber' };
const TRANSICOES = ['Na manhã seguinte,', 'Horas depois,', 'Ao cair da noite,', 'Dias se passaram.', 'Pouco depois,', 'Quando o sol nasceu,'];

// ───────────────────────── beats: papel + pré-condição + efeito + moldes ─────────────────────────
/**
 * Cada beat é uma operação da Camada 1 com papel da Camada 2.
 * pre(w) diz se o mundo permite; efeito(w) muda o mundo; moldes são as frases possíveis.
 * Slots: {P} protagonista, {A} antagonista, {B} aliado, {M} mentor, {O} objeto, {L} lugar atual, {L2} próximo lugar.
 */
export const BEATS = {
  'N1.referencia': { pre: () => true, efeito: () => {}, moldes: ['Havia em {L} uma paz que ninguém questionava.', '{L} permanecia igual havia muitos anos.', 'Em {L}, todos se conheciam.'] },
  'N1.identidade': { pre: () => true, efeito: () => {}, moldes: ['{P} era conhecid{a:P} em {L} por nunca desistir.', '{P} era conhecid{a:P} por proteger {L} como ninguém.', 'Todos sabiam que {P} guardava {O}.'] },
  'N1.vinculo': { pre: (w) => !!w.B, efeito: () => {}, moldes: ['{P} e {B} eram amigos desde a infância.', '{B} vivia ao lado de {P} desde sempre.'] },
  'N2.perda': { pre: (w) => w.objeto.dono === 'P', efeito: (w) => { w.objeto.dono = 'A'; w.Q.push('recuperar'); }, moldes: ['Naquela noite, {A} roubou {O} de {P}.', '{A} invadiu {L} e levou {O}.', 'Quando {P} voltou, {O} tinha desaparecido.'] },
  'N2.ameaca': { pre: (w) => w.vivo.A, efeito: (w) => { w.Q.push('ameaça'); }, moldes: ['— Se você vier atrás de mim, vai se arrepender — ameaçou {A}.', '{A} ameaçou destruir {L} inteira.'] },
  'N2.escalacao': { pre: (w) => w.Q.length > 0, efeito: (w) => { if (w.B) w.ferido.B = true; }, moldes: ['E, como se não bastasse, {A} feriu {B}.', 'A situação piorou: {A} atacou {B} pelas costas.'], so: (w) => !!w.B },
  'N2.crise': { pre: () => true, efeito: () => {}, moldes: ['De repente, o teto de {L} desabou.', 'Um incêndio se espalhou por {L} em segundos.'] },
  'N3.objetivo': { pre: (w) => w.objeto.dono !== 'P', efeito: (w) => { w.T = 'recuperar'; }, moldes: ['{P} precisava recuperar {O} antes do amanhecer.', '{P} jurou que traria {O} de volta.', '{P} decidiu ir atrás de {A}.'] },
  'N3.plano': { pre: (w) => w.T, efeito: () => {}, moldes: ['{P} traçou um plano: primeiro {L2}, depois {A}.', '{M} explicou a {P} o caminho até {L2}.'], so: () => true },
  'N3.travessia': { pre: (w) => w.T, efeito: (w) => { w.lugar = w.proxLugar(); }, moldes: ['{P} atravessou {L2} em direção ao esconderijo de {A}.', '{P} partiu rumo a {L2} sem olhar para trás.', '{P} seguiu em busca de {A} até {L2}.'] },
  'N3.busca': { pre: (w) => w.T, efeito: () => {}, moldes: ['{P} vasculhou {L} em busca de qualquer sinal de {O}.', '{P} procurou {A} por toda {L}.'] },
  'N4.obstaculo': { pre: (w) => w.T, efeito: (w) => { w.custos++; }, moldes: ['Mas a ponte tinha caído, e o caminho estava bloqueado.', 'Uma tempestade impediu {P} de seguir adiante.', 'Por mais que tentasse, {P} não conseguia passar.'] },
  'N4.confronto': { pre: (w) => w.vivo.A && w.vivo.P, efeito: (w) => { w.ferido.P = true; w.custos++; }, moldes: ['{A} atacou {P} antes que {ele:P} pudesse reagir.', '{P} e {A} lutaram até o chão tremer.', '{A} enfrentou {P} no meio de {L}.'] },
  'N4.cerco': { pre: (w) => w.vivo.A, efeito: (w) => { w.custos++; }, moldes: ['Os homens de {A} cercaram {P} por todos os lados.', '{P} ficou encurralad{a:P} entre as paredes de {L}.'] },
  'N5.pista': { pre: () => true, efeito: (w) => { w.sabe.add('pista'); }, moldes: ['{P} encontrou pegadas que levavam a {L2}.', '{P} notou uma marca estranha no chão de {L}.'] },
  'N5.descoberta': { pre: (w) => w.sabe.has('pista') || w.mentira, efeito: (w) => { w.sabe.add('verdade'); w.mentira = false; }, moldes: ['{P} descobriu que {A} tinha escondido {O} em {L2}.', '{P} percebeu que tinha sido enganad{a:P} desde o começo.', 'Foi então que a verdade veio à tona.'] },
  'N5.segredo': { pre: (w) => !!w.M, efeito: (w) => { w.sabe.add('segredo'); }, moldes: ['— Fui eu quem deixou {A} entrar — confessou {M}.', '{M} revelou a {P} o segredo de {O}.'], so: (w) => !!w.M },
  'N9.mentira': { pre: (w) => w.vivo.A, efeito: (w) => { w.mentira = true; w.Q.push('verdade'); }, moldes: ['{A} mentiu sobre o paradeiro de {O}.', '{A} fingiu ser um aliado de {P}.'] },
  'N10.encruzilhada': { pre: (w) => w.T, efeito: (w) => { w.dilema = true; }, moldes: ['O caminho se dividia em duas trilhas.', '{P} podia salvar {B} ou alcançar {A}, mas não os dois.'] },
  'N6.escolha': { pre: (w) => w.dilema, efeito: (w) => { w.dilema = false; }, moldes: ['{P} escolheu a trilha da esquerda, deixando a outra para trás.', 'Entre {B} e {O}, {P} ficou com {B}.', '{P} decidiu seguir sozinh{a:P}.'] },
  'N6.decisao': { pre: () => true, efeito: () => {}, moldes: ['{P} decidiu enfrentar {A} de uma vez.', 'Depois de muito pensar, {P} abriu mão do medo e avançou.'] },
  'N7.sucesso': { pre: (w) => w.vivo.P, efeito: (w) => { w.objeto.dono = 'P'; w.fechar(); }, moldes: ['Por fim, {P} derrotou {A} e recuperou {O}.', 'Finalmente, {P} conseguiu trazer {O} de volta.'] },
  'N7.fracasso': { pre: () => true, efeito: (w) => { w.fechar(); }, moldes: ['{P} tentou com todas as forças, mas falhou.', 'O plano deu errado, e {A} escapou com {O}.'] },
  'N7.acordo': { pre: (w) => w.vivo.A, efeito: (w) => { w.fechar(); }, moldes: ['No fim, {P} e {A} fizeram as pazes.', '{P} e {A} selaram um acordo de paz.'] },
  'N7.resgate': { pre: (w) => !!w.B, efeito: (w) => { w.ferido.B = false; w.fechar(); }, moldes: ['{P} salvou {B} no último instante.', '{P} resgatou {B} das ruínas de {L}.'], so: (w) => !!w.B },
  'N8.custo': { pre: () => true, efeito: () => {}, moldes: ['A vitória custou caro: {P} nunca mais seria {a:P} mesm{a:P}.', 'O preço da vitória foi alto para {P}.'] },
  'N8.recompensa': { pre: () => true, efeito: () => {}, moldes: ['Como recompensa, {L} inteira celebrou o nome de {P}.', 'Em troca, {M} entregou a {P} a chave de {L}.'] },
  'N8.alteracao': { pre: () => true, efeito: () => {}, moldes: ['Desde aquele dia, {L} nunca mais foi a mesma.', 'Por isso, {P} passou a ser lembrad{a:P} por todos.'] },
  'N11.dissipacao': { pre: () => true, efeito: () => {}, moldes: ['Com o passar dos anos, o rancor entre {P} e {A} foi passando.', 'Aos poucos, o medo de {P} se dissolveu.'] },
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
  const climax = t.indexOf(Math.max(...t)) / (n - 1);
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
  frases.push({ texto: cap(contrair(`${artigo(w.lugar)} era ${concordarCom(rnd.escolher(tom.adjL), FEM.test(w.lugar))}.`)), beat: null, d: 'D2.2' });
  plano.enredo.forEach((b, i) => {
    if (i && i % porCena === 0) {
      cena++;
      frases.push({ texto: '◇◇◇', beat: null, d: 'D8.3' });
      const novo = (lst) => { const l = lst.filter((x) => !usados.has(x)); const x = rnd.escolher(l.length ? l : lst); usados.add(x); return x; };
      const tr = novo(TRANSICOES);
      frases.push({ texto: /,$/.test(tr) ? tr.replace(/,$/, `, ${novo(tom.ceu).replace(/^(\p{Lu})/u, (m) => m.toLowerCase())}`) : `${tr} ${novo(tom.ceu)}`, beat: null, d: 'D8.1' });
    }
    const B = BEATS[b];
    const lugarAntes = w.lugar;
    const lugar2 = ficha.lugares[Math.min(ficha.lugares.length - 1, w.li + 1)];
    B.efeito(w);
    const opcoes = rnd.embaralhar(B.moldes).filter((m) => !usados.has(m));
    const n = b.split('.')[0];
    let escolhida = null;
    let confirmada = false;
    for (const m of opcoes.length ? opcoes : B.moldes) {
      const t = preencher(m, ficha, b === 'N3.travessia' ? lugarAntes : w.lugar, lugar2);
      const lido = ler ? ler(t) : null;
      if (!escolhida) escolhida = t;
      if (!ler || lido === n) { escolhida = t; confirmada = !!ler; usados.add(m); break; }
    }
    frases.push({ texto: escolhida, beat: b, n, papel: nomePapel(n, b.split('.')[1]), confirmada, cena });
    // interior (D4): reação proporcional à carga da operação
    const carga = ['N2', 'N4', 'N9'].includes(n) ? -1 : ['N7', 'N5'].includes(n) && b !== 'N7.fracasso' ? 1 : 0;
    if (carga && rnd() < 0.55) {
      const lst = (carga < 0 ? tom.emoNeg : tom.emoPos).filter((e) => !usados.has('emo:' + e));
      const emo = rnd.escolher(lst.length ? lst : carga < 0 ? tom.emoNeg : tom.emoPos);
      usados.add('emo:' + emo);
      const P = ficha.papel.P;
      frases.push({ texto: cap(`${P.nome} sentiu ${emo} crescer por dentro; ${GESTO[emo] || 'respirou fundo'}.`), beat: null, d: 'D4.6' });
    }
  });
  const texto = frases.map((f) => f.texto).join(' ').replace(/ ?◇◇◇ ?/g, '\n\n◇◇◇\n\n');
  const comBeat = frases.filter((f) => f.beat);
  return {
    texto, frases, plano: plano.enredo, nota: Math.round(plano.nota * 100) / 100, tensao: tensaoDe(plano.enredo),
    fidelidade: ler ? Math.round((comBeat.filter((f) => f.confirmada).length / comBeat.length) * 100) : null,
    semente: ficha.semente, ficha,
  };
}

export function normalizarFicha(f = {}) {
  const ps = (f.personagens && f.personagens.length ? f.personagens : [{ nome: 'Kenji', genero: 'm', papel: 'protagonista' }, { nome: 'Sora', genero: 'f', papel: 'antagonista' }]).map((p) => ({ nome: String(p.nome || '').trim() || 'Alguém', genero: p.genero === 'f' ? 'f' : 'm', papel: p.papel || 'protagonista' }));
  const por = (r) => ps.find((p) => p.papel === r);
  const papel = { P: por('protagonista') || ps[0], A: por('antagonista') || ps.find((p) => p !== ps[0]) || { nome: 'o inimigo', genero: 'm' }, B: por('aliado'), M: por('mentor') };
  const lugares = (f.lugares && f.lugares.length ? f.lugares : ['vila', 'floresta', 'castelo']).map((x) => String(x).trim()).filter(Boolean);
  return { ...f, personagens: ps, papel, lugares, objeto: (f.objeto || 'espada').trim(), destino: f.destino || 'sucesso', tom: f.tom || 'aventura', cenas: Math.max(3, Math.min(12, Number(f.cenas) || 5)), semente: String(f.semente ?? 'mesa') };
}

// ───────────────────────── biblioteca combinatória ─────────────────────────
/** Banco de nomes, lugares e objetos para a biblioteca (a história usa os da ficha). */
const SILABAS = 'a ka ki ko ku sa shi su ta to na ni no ha hi ho ma mi mo ya yu yo ra ri ro ru re ke se te ne me ze ji da do ga go ba bo'.split(' ');
const NOMES_BASE = 'Kenji Sora Yuki Haru Rin Aiko Takeshi Mei Ren Hana Daichi Kaori Sakura Riku Akira Emi Kaito Nami Shun Yuna Gojo Megumi Nobara Yuji Maki Toji Naoya Sayaka Kenta Hiro Lin Rei Ayumi Shoto Mai Hinata Riko Kaede Tadashi Mizuki Ana Bruno Carla Diego Elisa Felipe Gabriela Heitor Iara João Lara Mateus Nina Otávio Paula Rafael Sofia Tiago Vitória'.split(' ');
/** Nomes: 60 de base + 1.600 gerados por duas sílabas (Kaito, Mirei, Haruki…). */
const NOMES_GERADOS = SILABAS.flatMap((a) => SILABAS.map((b) => (a + b)[0].toUpperCase() + (a + b).slice(1)));
export const BANCO = {
  nomes: [...new Set([...NOMES_BASE, ...NOMES_GERADOS])],
  lugares: 'vila floresta castelo cripta masmorra caverna torre templo santuário porto cidade montanha vale deserto ponte biblioteca academia taverna palácio ruína ilha pântano estação escola praça mercado navio arena fortaleza cabana catedral mina farol abadia cemitério jardim muralha oásis geleira vulcão aldeia capital fronteira estrada clareira'.split(' '),
  objetos: 'espada adaga anel colar amuleto mapa chave livro diário carta relicário coroa cetro lanterna bússola medalhão pergaminho grimório escudo arco cálice selo frasco máscara elmo machado lança tiara bracelete talismã espelho cristal orbe tomo baú cofre báculo cajado'.split(' '),
};
/** Quantas frases diferentes cada beat consegue gerar com o banco (BigInt). */
export function contarCombinacoes(banco = BANCO) {
  const nN = BigInt(banco.nomes.length);
  const nL = BigInt(banco.lugares.length);
  const nO = BigInt(banco.objetos.length);
  let frases = 0n;
  const porBeat = {};
  for (const [k, b] of Object.entries(BEATS)) {
    let tot = 0n;
    for (const m of b.moldes) {
      const pess = new Set(m.match(/\{([PABM])\}/g) || []).size;
      let c = 1n;
      for (let i = 0; i < pess; i++) c *= nN * 2n; // nome × gênero
      if (/\{L\}/.test(m)) c *= nL;
      if (/\{L2\}/.test(m)) c *= nL;
      if (/\{O\}/.test(m)) c *= nO;
      tot += c;
    }
    porBeat[k] = tot;
    frases += tot;
  }
  // frases de apoio: descrição de lugar, interior, transição
  const tons = Object.values(TOM);
  const apoio = BigInt(tons.reduce((s, t) => s + t.adjL.length, 0)) * nL + nN * 2n * BigInt(Object.keys(GESTO).length) + BigInt(TRANSICOES.length * tons.reduce((s, t) => s + t.ceu.length, 0));
  frases += apoio;
  // parágrafo = 3 a 6 frases de beats em sequência: estimativa pelo produto (limite inferior: mesmos personagens)
  const media = frases / BigInt(Object.keys(BEATS).length);
  const paragrafos = media ** 3n;
  return { frases, apoio, porBeat, paragrafos, palavrasReais: 54225151 };
}
/** A frase de número N da biblioteca (sempre a mesma). */
export function fraseNumero(N, banco = BANCO) {
  let n = BigInt(N);
  const { porBeat } = contarCombinacoes(banco);
  for (const [k, tot] of Object.entries(porBeat)) {
    if (n >= tot) { n -= tot; continue; }
    for (const m of BEATS[k].moldes) {
      const slots = [...new Set(m.match(/\{([PABMOL]2?)\}/g) || [])];
      const radices = slots.map((s) => (s === '{O}' ? banco.objetos.length : s.startsWith('{L') ? banco.lugares.length : banco.nomes.length * 2));
      const c = radices.reduce((a, r) => a * BigInt(r), 1n);
      if (n >= c) { n -= c; continue; }
      const ficha = { papel: {}, lugares: [], objeto: '' };
      let lugar = '', lugar2 = '';
      for (let i = 0; i < slots.length; i++) {
        const r = BigInt(radices[i]);
        const v = Number(n % r); n /= r;
        const s = slots[i];
        if (s === '{O}') ficha.objeto = banco.objetos[v];
        else if (s === '{L}') lugar = banco.lugares[v];
        else if (s === '{L2}') lugar2 = banco.lugares[v];
        else ficha.papel[s[1]] = { nome: banco.nomes[v >> 1], genero: v & 1 ? 'f' : 'm' };
      }
      const n0 = k.split('.')[0];
      return { numero: String(N), beat: k, operacao: n0, papel: nomePapel(n0, k.split('.')[1]), texto: preencher(m, ficha, lugar, lugar2) };
    }
  }
  return null;
}
