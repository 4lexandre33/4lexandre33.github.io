/**
 * Motor narrativo — v2.1 · O mundo como banco de dados (Parte 25).
 *
 * Camadas (do abstrato ao concreto), as mesmas para qualquer história:
 *   M0 ontologia universal      ser · coisa · substância · lugar · grupo · informação · evento · estado · relação · regra
 *   M1 propriedades             permanente / duradoura / transitória (a natureza do v1.5)
 *   M2 tipos por herança        coisa → portátil → escrita… ; os nomes da prosa caem num tipo pelas classes
 *   M3 instâncias               cada coisa citada vira uma instância: número, atributo, estado, zona e dono FIXOS
 *   M4 situação                 lugar atual, quem está, hora, clima, inventário — o retrato do agora
 *
 * Em cima disso:
 *   S  mapa e inventário        o lugar ganha inventário pelo tipo na primeira visita e o guarda (semente estável)
 *   A  affordances              o que cada coisa proporciona (pelas classes), com pré-condições e efeitos
 *   V2 verificador              REQUISITOS: frase que pressupõe algo (chá, chuva, sol, trem) só sai se a situação tiver
 *   MN ficha mental             tem · deve · precisa · quer · lembra (+ memória episódica e crença ≠ fato)
 *   EV eventos                  esquemas com pré-condições, efeitos, cadeias (libera / impede / agenda) e relógios
 *   F  funções do narrador      cada frase com função (representar, interiorizar, expor, …) e fonte no modelo
 *   B  consultas                onde está X? quem sabe Y? o que dá para fazer aqui? o que pode acontecer agora?
 */

import { usarExcecao, GENEROS, realizar as realizarSer, animar, classeDe, pode as podeSer, afetar, executar, resolver, acesa as acesaSer, VERBO_COMPORTAMENTO } from './seres.js';
import { exporEstado, codificar, decodificar } from './serializacao.js';
import { verboDoMundo } from './acoes.js';

// ───────────────────────── M0 · M2 ontologia ─────────────────────────
export const ONTOLOGIA = {
  ser: { pai: null, nome: 'ser' }, coisa: { pai: null, nome: 'coisa' }, substancia: { pai: null, nome: 'substância' },
  lugar: { pai: null, nome: 'lugar' }, grupo: { pai: null, nome: 'grupo' }, informacao: { pai: null, nome: 'informação' },
  evento: { pai: null, nome: 'evento' }, estado: { pai: null, nome: 'estado' }, relacao: { pai: null, nome: 'relação' }, regra: { pai: null, nome: 'regra' },
  'ser.pessoa': { pai: 'ser', nome: 'pessoa' }, 'ser.animal': { pai: 'ser', nome: 'animal' }, 'ser.planta': { pai: 'ser', nome: 'planta' },
  'coisa.portatil': { pai: 'coisa', nome: 'coisa portátil' }, 'coisa.miuda': { pai: 'coisa.portatil', nome: 'coisa miúda' },
  'coisa.escrita': { pai: 'coisa.portatil', nome: 'escrito' }, 'coisa.vestimenta': { pai: 'coisa.portatil', nome: 'vestimenta' },
  'coisa.arma': { pai: 'coisa.portatil', nome: 'arma' }, 'coisa.recipiente': { pai: 'coisa', nome: 'recipiente' },
  'coisa.luz': { pai: 'coisa', nome: 'fonte de luz' }, 'coisa.fixa': { pai: 'coisa', nome: 'coisa fixa' },
  'coisa.assento': { pai: 'coisa.fixa', nome: 'assento' }, 'coisa.passagem': { pai: 'coisa.fixa', nome: 'passagem' },
  'coisa.fragil': { pai: 'coisa', nome: 'coisa frágil' }, 'lugar.feicao': { pai: 'lugar', nome: 'feição do lugar' },
  'substancia.comida': { pai: 'substancia', nome: 'comida' }, 'substancia.agua': { pai: 'substancia', nome: 'água' },
};
export const ancestrais = (t) => { const r = []; for (let x = t; x; x = ONTOLOGIA[x]?.pai) r.push(x); return r; };
const ARMAS = new Set(['punhal', 'adaga', 'katana', 'arco', 'cajado', 'espada', 'lança', 'faca']);
const VESTE = new Set(['manto', 'chapéu', 'cinto', 'lenço bordado', 'faixa de pano', 'máscara']);
const RECIP = /^(bule|xícara|tigela|caixa|baú|gaveta|armário|urna|vaso|frasco|garrafa|bolsa|pote|copo|cesto|bacia|jarro|relicário)/;
/** M2: tipos de um nome da prosa (pelas classes e pelo próprio nome). */
export function tiposDe(n) {
  const c = new Set(n.cl), t = new Set();
  if (c.has('ser')) t.add('ser.animal');
  if (c.has('veg') && c.has('fixo')) t.add('ser.planta');
  if (c.has('peq')) t.add('coisa.portatil');
  if (c.has('mini')) t.add('coisa.miuda');
  if (c.has('pap') && c.has('peq')) t.add('coisa.escrita');
  if (ARMAS.has(n.s)) t.add('coisa.arma');
  if (VESTE.has(n.s)) t.add('coisa.vestimenta');
  if (RECIP.test(n.s) || (c.has('abr') && !c.has('pass') && !/^(porta|portão|janela|biombo)/.test(n.s))) t.add('coisa.recipiente');
  if (c.has('luz')) t.add('coisa.luz');
  if (c.has('fixo')) t.add('coisa.fixa');
  if (c.has('sent')) t.add('coisa.assento');
  if (c.has('pass')) t.add('coisa.passagem');
  if (c.has('vid') || c.has('cer')) t.add('coisa.fragil');
  if (c.has('com')) t.add('substancia.comida');
  if (c.has('agua')) t.add('substancia.agua');
  if (c.has('nat') || c.has('pis')) t.add('lugar.feicao');
  if (!t.size) t.add('coisa');
  return [...t];
}

// ───────────────────────── A · affordances ─────────────────────────
/** O que cada tipo proporciona: ação → {exige (estado), efeito (estado)}. Herdado pela ontologia. */
export const AFFORDANCES = {
  'coisa.portatil': { pegar: {}, carregar: {}, largar: {}, esconder: {}, examinar: {}, entregar: {} },
  'coisa.miuda': { 'guardar no bolso': {}, 'girar entre os dedos': {} },
  'coisa.escrita': { ler: {}, rasgar: { efeito: { estado: 'rasgado' } }, queimar: { efeito: { estado: 'queimado' } } },
  'coisa.vestimenta': { vestir: {}, tirar: {} },
  'coisa.arma': { empunhar: {}, ferir: {}, defender: {} },
  'coisa.recipiente': { abrir: { exige: { aberto: false }, efeito: { aberto: true } }, fechar: { exige: { aberto: true }, efeito: { aberto: false } }, 'guardar algo dentro': {}, 'procurar dentro': {} },
  'coisa.luz': { acender: { exige: { aceso: false }, efeito: { aceso: true } }, apagar: { exige: { aceso: true }, efeito: { aceso: false } }, iluminar: { exige: { aceso: true } } },
  'coisa.fixa': { 'apoiar-se': {}, 'esconder-se atrás': {}, examinar: {} },
  'coisa.assento': { sentar: {} },
  'coisa.passagem': { atravessar: {}, bloquear: {} },
  'coisa.fragil': { quebrar: { efeito: { estado: 'quebrado' } } },
  'substancia.comida': { comer: {}, oferecer: {} },
  'substancia.agua': { beber: {}, molhar: {}, 'ver o reflexo': {} },
  'ser.animal': { observar: {}, alimentar: {}, espantar: {} },
  'ser.planta': { tocar: {}, 'colher folhas': {}, 'sentar à sombra': {} },
  'lugar.feicao': { tocar: {}, 'atravessar com cuidado': {} },
  coisa: { examinar: {} },
};
export function affordancesDe(n) {
  const r = {};
  for (const t of tiposDe(n)) for (const a of ancestrais(t)) Object.assign(r, Object.fromEntries(Object.entries(AFFORDANCES[a] || {}).filter(([k]) => !(k in r))));
  return r;
}

// ───────────────────────── V2 · requisitos de frases ─────────────────────────
/**
 * Frases prontas que pressupõem algo na situação. Cada regra: padrão no texto → teste na situação.
 * A situação tem: tem(regex de nome no inventário), amb (tipos do lugar), hora, clima, lugarTraco.
 */
export const REQUISITOS = [
  { rx: /\bch[áa] (esfri|esquent)|gole de ch[áa]|xícara de ch[áa]|serviu o ch[áa]|o ch[áa]\b/i, ok: (s) => s.tem(/^(bule|xícara|caixa de chá|pote de chá|chaleira|tigela)/) || s.amb.includes('casa'), por: 'chá' },
  { rx: /\b(a água ferveu|chaleira)/i, ok: (s) => s.amb.includes('casa'), por: 'cozinha' },
  { rx: /banco de trás|no ônibus|no trem\b|plataforma vazia/i, ok: (s) => s.amb.includes('rua') && s.tipoCena === 'viagem', por: 'veículo' },
  { rx: /\b(a chuva parou|parou de chover)\b/i, ok: (s) => s.clima === 'chuva', efeito: (s) => { s.clima = 'seco'; }, por: 'chuva' },
  { rx: /\b(começou a chover|a chuva voltou|chuva fina)\b/i, ok: (s) => s.clima !== 'chuva', efeito: (s) => { s.clima = 'chuva'; }, por: 'tempo seco' },
  { rx: /\b(o sol bateu|sol a pino|luz do meio-dia|sol forte)\b/i, ok: (s) => s.hora !== 'noite' && s.clima !== 'chuva', por: 'dia claro' },
  { rx: /\b(a lua|luar|estrelas apareceram)\b/i, ok: (s) => s.hora === 'noite' || s.hora === 'tarde', por: 'noite' },
  { rx: /\bo sino tocou|sino tocou\b/i, ok: (s) => s.tem(/^sino/) || s.amb.some((a) => ['casa', 'escola', 'jardim'].includes(a)), por: 'sino' },
  { rx: /\b(lago|carpas)\b/i, ok: (s) => s.tem(/^(lago|carpa)/) || s.temLugar(/lago/), por: 'lago' },
  { rx: /\bo gato da casa\b/i, ok: (s) => s.amb.includes('casa'), por: 'casa' },
  { rx: /\b(lareira|fogão)\b/i, ok: (s) => s.amb.includes('casa'), por: 'casa' },
];
const HORAS = [[/\b(manhã|bem cedo|primeira luz|amanhecer|antes que alguém acordasse)\b/i, 'manha'], [/\b(almoço|meio da tarde|tarde\b|sol já baixava|à tarde)\b/i, 'tarde'], [/\b(noite|jantar|meia-noite|anoitecer)\b/i, 'noite']];

// L4 · palavras fora da época do universo
export const ANACRONISMOS = {
  medieval: /\b(celular|carro|ônibus|trem|semáforo|máquina de bebidas|e-?mails?|letreiro|poste|motos?|asfalto|relógio de pulso|televisão|computador|plástico|elevador)\b/i,
  antiga: /\b(celular|carro|ônibus|trem|semáforo|máquina de bebidas|e-?mails?|letreiro|poste|motos?|asfalto|relógio|televisão|computador|plástico|elevador|pólvora|óculos)\b/i,
  futurista: null,
};
export const temAnacronismo = (texto, epoca) => !!ANACRONISMOS[epoca]?.test(texto);
// ───────────────────────── EV · esquemas de evento ─────────────────────────
/**
 * Eventos genéricos com pré-condições (na situação e na mente), efeitos, cadeia e textos.
 * {O} = objeto do inventário que satisfez o papel; {P} = pessoa presente; {L} = lugar.
 * Cada esquema × objetos que cabem no papel × lugares = eventos concretos.
 */
export const EVENTOS = [
  { id: 'achar-escondido', tipo: 'descoberta', papel: 'coisa.recipiente', pre: (s, o) => !o.estado?.revistado, efeito: (s, o, W) => { o.estado.revistado = true; W.plantar(o, 'guardava uma pista'); }, libera: ['investigar-origem'],
    textos: [{ t: 'Dentro {de:O}, alguém tinha deixado um bilhete dobrado em quatro, com uma letra que ele não conhecia.', pista: 'o bilhete dobrado em quatro' }, { t: 'No fundo {de:O} havia uma marca recente, como se alguém tivesse mexido ali pouco antes.', pista: 'a marca recente no fundo {de:O}' }] },
  { id: 'investigar-origem', tipo: 'investigação', papel: null, pre: (s) => s.pistas.length > 0, efeito: (s, o, W) => W.resolverPista(), libera: [],
    textos: ['Ele voltou {a:pista} e comparou com o que já sabia; as peças ainda não fechavam, mas agora havia uma direção.', '{Pista} não saía da cabeça; perguntou a quem podia e ouviu uma resposta torta, mas útil.'] },
  { id: 'luz-falha', tipo: 'ambiente', papel: 'coisa.luz', pre: (s, o) => o.estado.aceso !== false && s.hora === 'noite' && o.vezes > 0, efeito: (s, o) => { o.estado.aceso = false; }, libera: ['acender-de-novo'],
    textos: ['{O} tremeu e se apagou, e por um instante ninguém se mexeu no escuro.', 'Sem aviso, {O} apagou; o lugar ficou de outra cor.'] },
  { id: 'acender-de-novo', tipo: 'ação', papel: 'coisa.luz', pre: (s, o) => o.estado.aceso === false, efeito: (s, o) => { o.estado.aceso = true; }, libera: [],
    textos: ['Ele acendeu {O} de novo, protegendo a chama com a mão.', 'Alguém riscou um fósforo e {O} voltou a iluminar o canto.'] },
  { id: 'quebra', tipo: 'acidente', papel: 'coisa.fragil', pre: (s, o) => (o.attr?.integridade ?? 100) > 30, efeito: (s, o) => { o.estado.estado = 'quebrado'; executar(o, 'quebrar', { causa: 'caiu e quebrou', cap: s.cap }); }, libera: ['culpa-quebra'],
    textos: ['Um cotovelo distraído e {O} foi ao chão, em pedaços.', '{O} escorregou e se partiu com um estalo que fez todo mundo olhar.'] },
  { id: 'culpa-quebra', tipo: 'social', papel: null, pre: (s) => s.presentes.length > 1, efeito: () => {}, libera: [],
    textos: ['Ninguém disse de quem era a culpa pelo que tinha quebrado, mas todo mundo pensou.', 'Juntaram os cacos em silêncio; quem tinha derrubado pediu desculpas baixinho.'] },
  { id: 'chuva-chega', tipo: 'clima', papel: null, pre: (s) => s.clima !== 'chuva' && s.aberto, efeito: (s, o, W) => { s.clima = 'chuva'; W.molharTudo(); }, libera: ['abrigo'],
    textos: ['As primeiras gotas caíram grossas, e logo a chuva tomou conta de tudo.', 'O céu fechou de repente; começou a chover sem cerimônia.'] },
  { id: 'abrigo', tipo: 'ação', papel: 'coisa.fixa', pre: (s) => s.clima === 'chuva', efeito: () => {}, libera: [],
    textos: ['Correram para debaixo {de:O} e esperaram, encharcados, rindo sem motivo.', 'Ficaram encostados {em:O}, vendo a água escorrer.'] },
  { id: 'chuva-para', tipo: 'clima', papel: null, pre: (s) => s.clima === 'chuva', efeito: (s) => { s.clima = 'seco'; }, libera: [],
    textos: ['A chuva parou tão de repente quanto tinha começado; o chão ficou brilhando.', 'Aos poucos a chuva afinou e parou, e o ar ficou com cheiro de terra.'] },
  { id: 'animal-aparece', tipo: 'ambiente', papel: 'ser.animal', pre: (s, o) => !o.estado.visto, efeito: (s, o) => { o.estado.visto = true; }, libera: ['animal-volta'],
    textos: ['{O} {mover} bem perto e ficou parado, sem medo.', 'Um movimento no canto: {O} {mover}, curioso, a dois passos.', '{O} apareceu do nada e ficou ali, sem medo de ninguém.'] },
  { id: 'animal-volta', tipo: 'ambiente', papel: 'ser.animal', pre: (s, o) => o.estado.visto, efeito: () => {}, libera: [],
    textos: ['{O} da outra vez estava lá de novo e {som}, como se tivesse marcado hora.', 'Lá estava {O} outra vez, no mesmo lugar de antes.'] },
  { id: 'chegada', tipo: 'social', papel: null, pre: (s) => s.ausentes.length > 0, efeito: (s, o, W) => W.chegar(), libera: ['conversa-chegada'],
    textos: ['Passos no corredor: {P} apareceu sem avisar.', '{P} chegou bem nessa hora, como quem não queria nada.'] },
  { id: 'conversa-chegada', tipo: 'social', papel: null, pre: (s) => s.presentes.length > 1, efeito: () => {}, libera: [],
    textos: ['A conversa mudou de rumo com a chegada, e ninguém reclamou.', 'Com mais gente ali, o assunto ficou mais leve, ou pelo menos pareceu.'] },
  { id: 'mensagem', tipo: 'informação', papel: null, pre: (s) => s.amb.some((a) => ['casa', 'escola'].includes(a)), efeito: () => {}, libera: ['investigar-origem'],
    textos: [{ t: 'Um mensageiro deixou um recado na porta e foi embora antes que perguntassem de quem era.', pista: 'o recado deixado na porta' }, { t: 'Alguém tinha deixado um recado sob a porta: poucas palavras, nenhuma assinatura.', pista: 'o recado sem assinatura' }] },
  { id: 'objeto-sumiu', tipo: 'mistério', papel: 'coisa.portatil', pre: (s, o, donoDe = (x) => x.dono) => !donoDe(o) && !o.estado.sumiu && o.vezes >= 2 && !['nat', 'veg', 'fixo', 'pass'].some((c) => o.n.cl.includes(c)), efeito: (s, o) => { o.estado.sumiu = true; }, libera: ['investigar-origem', 'objeto-volta'],
    textos: ['{O} não estava mais onde ele lembrava de ter visto.', 'Procurou {O} com os olhos: tinha sumido.'] },
  { id: 'objeto-volta', tipo: 'mistério', papel: 'coisa.portatil', pre: (s, o) => o.estado.sumiu, efeito: (s, o) => { o.estado.sumiu = false; }, libera: [],
    textos: ['{O}, que tinha sumido, estava de volta no lugar — como se nunca tivesse saído.', 'E lá estava {O} de novo, sem explicação.'] },
  // S2 · a coisa plantada volta e serve (arma de Tchekhov) — e prepara o próximo desfecho (K4)
  { id: 'colher-plantado', tipo: 'pagamento', papel: 'coisa', pre: (s, o) => o.plantado && !o.colhido && s.cap - o.plantado.cap >= 2 && !o.estado.sumiu, efeito: (s, o, W) => W.colher(o), libera: [],
    textos: ['{O}, o mesmo de antes, finalmente fez sentido: era exatamente o que faltava para o próximo passo.', 'Ele voltou {a:O}; não estava ali por acaso, e agora sabia por quê.', 'Foi {O} que resolveu a dúvida que vinha arrastando havia dias.'] },
];
/** Relógios (EV4): eventos agendados por capítulo, que acontecem se a condição ainda valer. */
export const RELOGIOS = [
  { id: 'festival', cada: 23, textos: ['A cidade se enfeitou para o festival da estação; havia lanternas em todas as portas.', 'Era dia de festival, e até os mais sérios andavam com um doce na mão.'] },
  { id: 'estacao', cada: 31, textos: ['A estação virou sem pedir licença: o ar mudou de cheiro e as noites ficaram mais longas.', 'Já era outra estação; as árvores sabiam antes de todo mundo.'] },
];

// ───────────────────────── F · funções do narrador ─────────────────────────
export const FUNCOES_NARRADOR = ['representar', 'enunciar', 'descrever', 'interiorizar', 'expor', 'estruturar', 'focalizar', 'avaliar'];
/** Função de uma frase gerada pelo tipo (a fonte vem junto quando há). */
export function funcaoDe(f) {
  if (f.funcao) return f.funcao;
  switch (f.tipo) {
    case 'acao': case 'nucleo': case 'obstaculo': case 'incidente': case 'sequela': return 'representar';
    case 'fala': return 'enunciar';
    case 'descricao': return 'descrever';
    case 'interior': case 'emocao': case 'memoria': return 'interiorizar';
    case 'orientacao': case 'exposicao': case 'sumario': return 'expor';
    case 'transicao': case 'quebra': return 'estruturar';
    case 'avaliacao': return 'avaliar';
    case 'foco': return 'focalizar';
    default: return f.paralela ? 'focalizar' : 'representar';
  }
}

// ───────────────────────── o mundo de uma obra ─────────────────────────
/**
 * @param U universo (lugares, elenco) · @param rnd · @param NOMES nomes da prosa · @param nomesDe (amb, cls) → nomes
 */
export function criarMundo({ U, rnd, NOMES, nomesDe, P, capInv = 999, inicial = 14, limiteCap = 999, genero = 'realista', orcamentoExcecoes = 3, frio = null, posseDe = null, lembrancasDoMundo = true, inventarioFrio = true, capitulosParaEsfriarLugar = 6, esfriarInventarioGrande = true }) {
  // v4.7 · BUG-032: com núcleo, quem carrega uma coisa é o que o núcleo diz (posseDe); sem ele, o campo da instância
  const donoDe = (i) => (posseDe ? posseDe(i) : i.dono);
  const lugares = new Map(); // nome → {nome, amb, tracos, inv: Map(s → inst), visitas, zonas}
  const sit = { lugar: null, hora: 'manha', clima: 'seco', cap: 0, tipoCena: null, presentes: ['G'], pistas: [], aberto: false };
  const linha = []; // EV6: linha do tempo causal
  const LINF = { blocos: 0 }; // v4.18 · BUG-031: blocos antigos da linha do tempo no frio (só a exportação os lê)
  const liberados = new Set(EVENTOS.filter((e) => !EVENTOS.some((x) => x.libera.includes(e.id)) || ['chegada', 'mensagem', 'achar-escondido', 'luz-falha', 'quebra', 'chuva-chega', 'animal-aparece', 'objeto-sumiu'].includes(e.id)).map((e) => e.id));
  const memorias = {}; // MN2: id → [{cap, lugar, com, oque, resultado, emocao, importancia}]
  const leitorSabe = new Set(); // F3: o que o leitor já sabe (fatos expostos)
  const contagem = { comportamentosBarrados: 0, barradosPorComportamento: {}, violacoesSemBloqueio: 0, atributosMudados: 0, barradosPor: {}, requisitosBarrados: 0, eventos: 0, lembrancas: 0, exposicoes: 0, instancias: 0 };
  const ZONAS = ['perto da porta', 'junto à parede', 'no meio', 'num canto', 'perto da janela', 'ao fundo'];
  const CAP_INV = capInv;

  function lugarDe(L) {
    let x = aquecerLugar(lugares.get(L.nome));
    if (!x) {
      x = { nome: L.nome, curto: L.curto, amb: L.amb, tracos: L.tracos || [], inv: new Map(), visitas: 0, aberto: (L.tracos || []).includes('aberto') || L.amb.some((a) => ['jardim', 'mato', 'campo', 'rua'].includes(a)) };
      lugares.set(L.nome, x);
      // S3: povoar pelo tipo do lugar, com o gerador da obra (semente estável → mesma obra, mesmo inventário)
      const cands = nomesDe(L.amb).slice();
      const n0 = Math.min(cands.length, inicial);
      for (let i = 0; i < n0; i++) { const k = Math.floor(rnd() * cands.length); instanciar(x, cands.splice(k, 1)[0]); }
    }
    return x;
  }
  /** M3: instância de um nome num lugar (número, atributo, estado, zona fixos). */
  function instanciar(Lx, n, pl = null) {
    let i = Lx.inv.get(n.s);
    if (!i) {
      const tipos = tiposDe(n);
      i = { s: n.s, n, tipos, pl: !!pl, adjs: [], estado: { aceso: undefined, aberto: tipos.includes('coisa.recipiente') ? false : undefined }, zona: ZONAS[Math.floor(rnd() * ZONAS.length)], dono: null, vezes: 0, desde: sit.cap };
      animar(i, classeDe(n)); if (Lx.aberto) i.aoArLivre = true;
      vistaCoisa(i); Lx.inv.set(n.s, i); contagem.instancias++;
    }
    return i;
  }
  const L0 = () => (sit.lugar ? aquecerLugar(lugares.get(sit.lugar)) : null);

  // ── v4.20 · BUG-031-07: inventário de lugar fora de cena no frio. Só sai da RAM a coisa que o núcleo não acompanha, sem
  // dono e não plantada (ninguém mais a referencia); a ordem do inventário inteiro fica no lugar (`frioInv.ordem`), e ao
  // voltar o mapa é refeito na mesma ordem. As luzes zeradas pela virada de capítulo enquanto a coisa estava fria são zeradas ao voltar.
  let idxNome = null; const indiceNome = (n) => { if (!idxNome) { idxNome = new Map(); (NOMES || []).forEach((x, k) => { if (!idxNome.has(x)) idxNome.set(x, k); }); } return idxNome.get(n); };
  const fria = (i) => !i.plantado && !i.dono && !donoDe(i) && !(conhecida?.(i)) && indiceNome(i.n) != null && i.R && !Object.getOwnPropertyDescriptor(i, 'n')?.get;
  function codItem(i) {
    const { n, R, estado, ...resto } = i; const ord = Object.keys(i); const est = {}; const ordE = Object.keys(estado || {});
    for (const k of ordE) { const d = Object.getOwnPropertyDescriptor(estado, k); if (!d.get) est[k] = estado[k]; }
    return { ni: indiceNome(n), ord, ordE, c: codificar({ resto, est }) };
  }
  function decItem(r) {
    const { resto, est } = decodificar(r.c); const i = {};
    for (const k of r.ord) { if (k === 'n') i.n = NOMES[r.ni]; else if (k === 'R') i.R = resolver(resto.classe); else if (k === 'estado') i.estado = {}; else i[k] = resto[k]; }
    const e = i.estado; for (const k of r.ordE) { if (CAMPOS_VISTA.includes(k)) e[k] = undefined; else e[k] = est[k]; } // as vistas vêm na posição original
    for (const k of CAMPOS_VISTA) if (('_' + k) in est) e['_' + k] = est['_' + k];
    vistaCoisaEmOrdem(i, r.ordE); return i;
  }
  function vistaCoisaEmOrdem(i, ordE) { // como vistaCoisa, mas mantendo a ordem original das chaves do estado
    const est = i.estado; const vals = {}; for (const k of ordE) vals[k] = Object.getOwnPropertyDescriptor(est, k); for (const k of Object.keys(est)) delete est[k];
    ligar(est, i); for (const k of ordE) { if (CAMPOS_VISTA.includes(k)) Object.defineProperty(est, k, ACESSOR[k]); else Object.defineProperty(est, k, vals[k]); }
  }
  function esfriarLugar(x) {
    const frios = [...x.inv].filter(([, i]) => fria(i)); if (!frios.length) return 0;
    const ordem = [...x.inv.keys(), ...(x.frioInv?.ordem.filter((k) => !x.inv.has(k)) || [])];
    const rec = x.frioInv ? frio.ler('inv', x.nome) : {}; for (const [k, i] of frios) { rec[k] = codItem(i); x.inv.delete(k); }
    frio.gravar('inv', x.nome, rec); x.frioInv = { ordem, capLuz: sit.capLuz }; return frios.length;
  }
  function itensFrios(x) { const rec = frio.ler('inv', x.nome) || {}; const m = new Map(); for (const k of x.frioInv.ordem) if (rec[k]) m.set(k, decItem(rec[k])); return m; }
  function aquecerLugar(x) {
    if (!x?.frioInv) return x; const voltam = itensFrios(x); const quentes = new Map(x.inv); x.inv.clear();
    for (const k of x.frioInv.ordem) { const i = quentes.get(k) ?? voltam.get(k); if (!i) continue; if (voltam.get(k) === i && x.frioInv.capLuz !== sit.capLuz && i.tipos.includes('coisa.luz')) i.estado.aceso = undefined; x.inv.set(k, i); quentes.delete(k); }
    for (const [k, i] of quentes) x.inv.set(k, i);
    frio.apagar('inv', x.nome); delete x.frioInv; contagem.lugaresAquecidos = (contagem.lugaresAquecidos || 0) + 1; return x;
  }
  /** Inventário inteiro, na ordem, sem trazer o lugar de volta (para consultas e exportação). */
  const inventarioDe = (x) => (x.frioInv ? (() => { const voltam = itensFrios(x); const r = []; for (const k of x.frioInv.ordem) { const i = x.inv.get(k) ?? voltam.get(k); if (i) r.push(i); } for (const [k, i] of x.inv) if (!x.frioInv.ordem.includes(k)) r.push(i); return r; })() : [...x.inv.values()]);

  // ── situação (M4)
  function entrar(L, { tipoCena, presentes = ['G'], cap, quando } = {}) {
    const Lx = lugarDe(L); Lx.visitas++; Lx.capVisita = cap ?? sit.cap;
    sit.cena = (sit.cena || 0) + 1; sit.lugar = L.nome; sit.tipoCena = tipoCena; sit.presentes = presentes; sit.cap = cap ?? sit.cap; sit.aberto = Lx.aberto;
    if (quando) avancarHora(quando);
    // luzes seguem a hora (acesas à noite, apagadas de dia) até alguém acender ou apagar; o novo capítulo zera o estado
    if (sit.capLuz !== sit.cap) { sit.capLuz = sit.cap; for (const x of lugares.values()) for (const i of x.inv.values()) if (i.tipos.includes('coisa.luz')) i.estado.aceso = undefined; }
    // atributos que mudam com o tempo: o que molhou seca, a comida perde frescor, a chama acesa gasta cera
    for (const i of Lx.inv.values()) {
      if (!i.R) continue;
      if (i.attr.umidade > 10 && sit.clima !== 'chuva') { afetar(i, 'umidade', -15, 'secou com o tempo', sit.cap); }
      if (i.attr.frescor !== undefined && Lx.visitas > 1) afetar(i, 'frescor', -3, 'o tempo passou', sit.cap);
      if (i.attr.cera !== undefined && acesaSer(i, { sit })) { if (afetar(i, 'cera', -6, 'queimou acesa', sit.cap)) contagem.atributosMudados++; }
    }
    // S4: o que a pessoa carrega vai junto
    for (const [, x] of lugares) for (const [s, i] of x.inv) if (donoDe(i) && presentes.includes(donoDe(i)) && x !== Lx) { x.inv.delete(s); Lx.inv.set(s, i); }
    // numa revisita, o lugar pode ganhar uma coisa nova (a vida continua), sem passar do teto
    if (Lx.visitas > 1 && Lx.inv.size < CAP_INV && rnd() < 0.3) { const c = nomesDe(L.amb).filter((n) => !Lx.inv.has(n.s)); if (c.length) instanciar(Lx, c[Math.floor(rnd() * c.length)]); }
    return Lx;
  }
  function avancarHora(texto) { for (const [rx, h] of HORAS) if (rx.test(texto)) { sit.hora = h; break; } }
  /** Nomes aceitos agora: os do inventário; um nome novo só entra se ainda houver espaço (e vira instância). */
  function aceitaNome(n) {
    const Lx = L0(); if (!Lx) return true;
    if (DECISAO.ativo && !DECISAO.objetos) return !Lx.inv.get(n.s)?.estado.sumiu; // v4.55: escolher os objetos da cena não olha o que a prosa citou
    // orçamento de saliência: uma coisa já citada muitas vezes no capítulo cede a vez (ninguém fala da janela 30 vezes)
    if (Lx.inv.has(n.s)) { const i = Lx.inv.get(n.s); return !i.estado.sumiu && (i.capVisto !== sit.cap || i.vezesCap < limiteCap); }
    return Lx.inv.size < CAP_INV;
  }
  // v2.6 · transação do candidato: o que uma frase ainda não aprovada mexe no mundo (coisa nova na cena, número,
  // adjetivo, estado, dono) fica num diário; aprovada, confirma; rejeitada, desfaz tudo (4.6 da especificação)
  const JRN = [];
  let aoEfeito = null; // Fase 2: o núcleo semântico recebe cada efeito de verbo como evento (pendente até a frase ser aceita)
  const registrarDesfazer = (fn) => { JRN.push(fn); };
  const confirmarCandidato = () => { JRN.length = 0; };
  const marcoCandidato = () => JRN.length; const voltarAoMarcoCandidato = (k) => { while (JRN.length > k) { try { JRN.pop()(); } catch { /* melhor esforço */ } } }; // v4.44
  const desfazerCandidato = () => { if (JRN.length) contagem.candidatosDesfeitos = (contagem.candidatosDesfeitos || 0) + 1; while (JRN.length) { try { JRN.pop()(); } catch { /* desfazer é melhor esforço */ } } };
  function inst(n, plPedido) {
    const Lx = L0(); if (!Lx) return null;
    const nova = !Lx.inv.has(n.s);
    const i = Lx.inv.get(n.s) || instanciar(Lx, n, plPedido);
    if (nova) registrarDesfazer(() => { if (Lx.inv.get(n.s) === i) Lx.inv.delete(n.s); });
    else { const pl0 = i.pl, cn0 = i.cenaNumero; registrarDesfazer(() => { i.pl = pl0; i.cenaNumero = cn0; }); }
    // o número se decide na primeira menção (como na prosa livre) e depois fica
    // o número se decide na primeira menção da cena e vale até a cena acabar (numa outra cena, pode haver outras iguais)
    if (i.cenaNumero !== sit.cena && plPedido != null) { i.pl = plPedido; i.cenaNumero = sit.cena; }
    return i;
  }
  /** Situação para os requisitos (V2) e eventos. */
  function situacao() {
    const Lx = L0();
    const nomes = Lx ? [...Lx.inv.keys()] : [];
    return { ...sit, amb: Lx?.amb || [], tem: (rx) => nomes.some((s) => rx.test(s)), temLugar: (rx) => rx.test(sit.lugar || ''), ausentes: Object.keys(P).filter((id) => P[id].vivo !== false && !sit.presentes.includes(id) && id !== 'inimigo') };
  }
  /** V2: a frase pode sair na situação atual? Aplica os efeitos de estado (chuva parou → seco). */
  /* MN-L07: a mesma situação, com a lista de nomes do inventário do lugar lida só se algum requisito perguntar (o
     inventário cresce com a obra e permite é chamado a cada frase; aqui a consulta é síncrona, sem mudança no meio) */
  function situacaoParaRequisitos() {
    const Lx = L0(); let nomes = null;
    return { ...sit, amb: Lx?.amb || [], tem: (rx) => (nomes ||= Lx ? [...Lx.inv.keys()] : []).some((s) => rx.test(s)), temLugar: (rx) => rx.test(sit.lugar || ''), get ausentes() { return Object.keys(P).filter((id) => P[id].vivo !== false && !sit.presentes.includes(id) && id !== 'inimigo'); } };
  }
  function permite(texto) {
    const s = situacaoParaRequisitos();
    if (U?.epoca && ANACRONISMOS[U.epoca]?.test(texto)) { contagem.requisitosBarrados++; contagem.barradosPor['anacronismo'] = (contagem.barradosPor['anacronismo'] || 0) + 1; return false; }
    for (const r of REQUISITOS) if (r.rx.test(texto) && !r.ok(s)) { contagem.requisitosBarrados++; contagem.barradosPor[r.por] = (contagem.barradosPor[r.por] || 0) + 1; return false; }
    return true;
  }
  /** Depois que a frase saiu: conta as menções reais (só frases aceitas contam), efeitos de estado e a hora. */
  function aplicar(texto, tipo) {
    const Lx = L0();
    if (Lx) { const t = ' ' + texto.toLowerCase().replace(/[^\p{L}\s-]/gu, ' ') + ' '; for (const i of Lx.inv.values()) if (t.includes(' ' + i.s + ' ') || t.includes(' ' + i.n.p + ' ')) { if (i.R?.linhagem.includes('luz') && !acesa(i) && new RegExp('(' + i.s + '|' + i.n.p + ')( \\S+)? (brilhava|brilhou|piscava|piscou|tremia|tremeu|tremeluzia|iluminava)').test(t)) contagem.luzApagadaAgindo = (contagem.luzApagadaAgindo || 0) + 1; i.vezes++; if (i.capVisto !== sit.cap) { i.capVisto = sit.cap; i.vezesCap = 0; } i.vezesCap++; if (i.vezesCap === 5 && !DECISAO.ativo && !i.plantado && i.n.cl.includes('peq') && !['nat', 'veg', 'pis', 'ser'].some((c) => i.n.cl.includes(c))) { i.plantado = { cap: sit.cap, por: 'citado com insistência' }; plantados.push(i); } } }
    if (!DECISAO.ativo) for (const r of REQUISITOS) if (r.rx.test(texto) && r.efeito) r.efeito(sit);
    if (tipo === 'transicao') avancarHora(texto);
  }
  /** O sujeito de um verbo de ambiente pode fazer isso agora? (luz apagada não brilha; quebrada não pisca; animal dormindo não canta) */
  const AMB_COMP = { brilhar: 'iluminar', piscar: 'piscar', tremer: 'tremer a chama', cantar: 'emitir som', zumbir: 'emitir som', passar: 'mover', pousar: 'mover', correr: 'mover', sumir: 'mover' };
  function ambientePode(n, inf) {
    const Lx = L0(); if (!Lx) return true;
    const i = Lx.inv.get(n.s) || instanciar(Lx, n); const comp = AMB_COMP[inf]; if (!comp || !i.R) return !i.estado?.sumiu;
    if (comp === 'tremer a chama' && !i.R.linhagem.includes('luz')) return true; // a flor treme; só a chama precisa estar acesa
    if (comp === 'emitir som' && i.classe === 'luz.eletrica') return podeSer(i, 'zumbir', W2).pode;
    if (comp !== 'mover' && comp !== 'emitir som' && !i.R.linhagem.includes('luz')) return true;
    const r = podeSer(i, comp, W2); if (!r.pode) { const k = sit.cena + '|' + n.s + '|' + inf; if (vistosBloq.cena !== sit.cena) { vistosBloq.clear(); vistosBloq.cena = sit.cena; } /* v4.12 · BUG-031: a chave tem a cena — as de cenas passadas nunca mais casam */ if (!vistosBloq.has(k)) { vistosBloq.add(k); contagem.comportamentosBarrados++; contagem.barradosPorComportamento[r.porque] = (contagem.barradosPorComportamento[r.porque] || 0) + 1; } }
    return r.pode;
  }
  /** Um personagem pode fazer o que a frase diz? (ferido não corre nem pula; sem energia não luta; morto não fala) */
  function pessoa(id, Pp = P) {
    const p = Pp[id]; if (!p) return null;
    const e = pessoas[id] ||= animar({ attr: {}, estado: {}, excecoes: (p.excecoes || []).map((x) => ({ ...x })), condicoes: [] }, 'pessoa');
    e.attr.energia = p.energia ?? 100; e.estado.ferido = !!p.ferido; e.estado.morto = p.vivo === false;
    if (sit.cap - W2.orcamento.desde >= 10) { W2.orcamento.usados = 0; W2.orcamento.desde = sit.cap; } // orçamento renova a cada 10 capítulos
    return e;
  }
  /** O personagem pode fazer o que a frase diz? Devolve também a exceção que o permitiu (para justificar e cobrar). */
  function pessoaPode(id, texto, Pp) {
    const e = pessoa(id, Pp); if (!e) return { pode: true };
    for (const [rx, comp] of VERBO_COMPORTAMENTO) { if (!['correr', 'saltar', 'escalar', 'falar', 'perceber'].includes(comp) || !rx.test(texto)) continue; const r = podeSer(e, comp, W2); if (!r.pode) return { pode: false, porque: r.porque, comp }; if (r.excecao) return { pode: true, excecao: r.excecao, comp, e }; }
    return { pode: true };
  }
  /** Concede uma condição temporária (adrenalina) — exceção que cobra depois. */
  function condicao(id, cond) { const e = pessoa(id); if (e && !(e.condicoes || []).some((c) => c.id === cond.id && c.usos > 0)) e.condicoes.push({ ...cond }); }
  function registrarExcecao(e, x, quem) { const r = usarExcecao(e, x, W2, { cap: sit.cap, quem }); if (r && x.fonte === 'indivíduo') { const orig = (e.excecoes || []).find((y) => y.porque === x.porque); if (orig) orig.plantada = true; } return r; }
  const pessoas = {}; const vistosBloq = new Set();
  // exceções: do gênero (universo), orçamento por 10 capítulos, registro de cada uso com justificativa
  const W2 = { sit, excecoesUniverso: (GENEROS[genero] || GENEROS.realista).excecoes, orcamento: { limite: orcamentoExcecoes, usados: 0, desde: 1 }, excecoesUsadas: [],
    escuro: () => { const Lx = L0(); return sit.hora === 'noite' && !!Lx && !Lx.aberto && ![...Lx.inv.values()].some((i) => i.R?.linhagem.includes('luz') && acesa(i)); } };
  /** Uma luz está acesa? (estado explícito ou, sem ele, a hora). */
  // de noite, as luzes de lugar habitado se acendem; em lugar abandonado ninguém acende nada
  const acesa = (i) => (i?.attr?.cera === undefined || i.attr.cera > 0) && (i?.attr?.integridade ?? 100) >= 30 && (i?.estado?.aceso ?? (sit.hora === 'noite' && !(L0()?.tracos || []).includes('desaba')));
  /** A: o que dá para fazer aqui (por instância), respeitando estado. */
  function possiveis() {
    const Lx = L0(); if (!Lx) return [];
    const r = [];
    for (const i of Lx.inv.values()) {
      if (i.estado.sumiu) continue;
      for (const [acao, d] of Object.entries(affordancesDe(i.n))) {
        if (d.exige && Object.entries(d.exige).some(([k, v]) => (k === 'aceso' ? acesa(i) : (i.estado[k] ?? false)) !== v)) continue;
        r.push({ acao, objeto: i.s });
      }
    }
    return r;
  }
  // v4.10 · P03-C-02: aceso/aberto de uma coisa são vistas — lê o núcleo quando ele conhece a coisa; senão o valor local
  // (`_aceso`, `_aberto`). Escrever numa coisa que o núcleo conhece emite o acontecimento (fora da transação: as mudanças do
  // próprio mundo, como a luz que falha, nunca foram desfeitas com o candidato).
  let estadoNucleo = null, aoEstado = null, conhecida = null;
  const CAMPOS_VISTA = ['aceso', 'aberto'];
  // v4.68 · P02-G-01: os acessores são os mesmos para todas as coisas (um par por campo, criado uma vez); cada estado
  // aponta para a sua instância por um símbolo não enumerável. Antes, cada coisa ganhava um par de funções e um contexto
  // por campo — cerca de 3 MB a cada 1.000 capítulos, só disso.
  const INST = Symbol('instancia');
  const ACESSOR = Object.fromEntries(CAMPOS_VISTA.map((k) => [k, { enumerable: true, configurable: true,
    get() { const i = this[INST]; const n = estadoNucleo?.(i, k); return n === undefined ? this['_' + k] : n === null ? undefined : n; },
    // coisa que o núcleo acompanha: escrever é emitir (se muda o valor efetivo); a cópia local fica só para as que ele não conhece
    set(v) { const i = this[INST]; if (!estadoNucleo || !conhecida?.(i)) { this['_' + k] = v; return; } const n = estadoNucleo(i, k); const atual = n === undefined ? this['_' + k] : n === null ? undefined : n; if (atual !== v) aoEstado?.(i, k, v); } }]));
  const ligar = (est, i) => { if (est[INST] !== i) Object.defineProperty(est, INST, { value: i, enumerable: false, configurable: true, writable: true }); };
  function vistaCoisa(i) {
    const est = i?.estado; if (!est || Object.getOwnPropertyDescriptor(est, 'aceso')?.get) return;
    ligar(est, i);
    for (const k of CAMPOS_VISTA) { if (!(('_' + k) in est)) { const v0 = est[k]; est['_' + k] = v0; } delete est[k]; /* na retomada, a cópia local já veio do checkpoint */
      Object.defineProperty(est, k, ACESSOR[k]); }
  }
  /** Efeito de um verbo da prosa sobre a instância (acender/apagar/abrir/fechar/quebrar/pegar/largar). */
  function efeitoVerbo(inf, i, quem) {
    if (!i?.estado) return;
    { const a0 = i.estado.aceso, b0 = i.estado.aberto, d0 = i.dono; registrarDesfazer(() => { i.estado.aceso = a0; i.estado.aberto = b0; if (!posseDe) i.dono = d0; }); }
    // v4.7 · BUG-032: o núcleo é a autoridade — se ele recusou o acontecimento (restrição obrigatória), o mundo não muda
    if (aoEfeito?.(inf, i, quem, L0()?.nome) === false) return;
    // v4.9 · P03-B-01: o efeito vem do operador declarado na linguagem de ações (acoes.js), não de uma tabela própria
    const op = verboDoMundo(inf); if (!op) return;
    if (op.mundo.estado) Object.assign(i.estado, op.mundo.estado);
    else if (!posseDe && 'posse' in op.mundo) i.dono = op.mundo.posse === 'agente' ? quem : null; // com núcleo, o evento emitido acima já é a mudança
  }

  /** v4.26 · P03-G-01: o verbo como evento planejado antes da frase — confirmado no núcleo, sem desfazer se a frase cair
   * (fica elíptico: aconteceu, não foi contado). false = o núcleo recusou (o verbo não pode ser usado). */
  /** Validado pelo núcleo antes do texto, confirmado junto com a frase (transação): false = recusado. */
  function efeitoVerboValidado(inf, i, quem) {
    if (!i?.estado) return true;
    { const a0 = i.estado.aceso, b0 = i.estado.aberto, d0 = i.dono; registrarDesfazer(() => { i.estado.aceso = a0; i.estado.aberto = b0; if (!posseDe) i.dono = d0; }); }
    const r = aoEfeito?.(inf, i, quem, L0()?.nome); if (r === false) return false;
    const op = verboDoMundo(inf); if (!op) return true;
    if (op.mundo.estado) Object.assign(i.estado, op.mundo.estado);
    else if (!posseDe && 'posse' in op.mundo) i.dono = op.mundo.posse === 'agente' ? quem : null;
    return true;
  }
  function efeitoVerboPlanejado(inf, i, quem) {
    if (!i?.estado) return true;
    if (aoEfeito?.(inf, i, quem, L0()?.nome, true) === false) return false;
    const op = verboDoMundo(inf); if (!op) return true;
    if (op.mundo.estado) Object.assign(i.estado, op.mundo.estado);
    else if (!posseDe && 'posse' in op.mundo) i.dono = op.mundo.posse === 'agente' ? quem : null;
    return true;
  }

  // ── EV · eventos disponíveis, cadeias e relógios
  function disponiveis() {
    const Lx = L0(); if (!Lx) return [];
    const s = situacao(); const r = [];
    const nAcaso = acasoPorCap[sit.cap] || 0;
    for (const e of EVENTOS) {
      if (!liberados.has(e.id) && e.id !== 'colher-plantado') continue;
      if (ACASO.has(e.id) && nAcaso >= 2) continue; // K3: limite de acaso por capítulo
      if (!e.papel) { if (e.pre(s, null)) r.push({ e, o: null }); continue; }
      for (const i of (DECISAO.ativo ? [...Lx.inv.values()].sort((x, y) => (x.s < y.s ? -1 : x.s > y.s ? 1 : 0)) : Lx.inv.values())) { if (DECISAO.ativo && DECISAO.objetos && !DECISAO.objetos.has(i.s)) continue; const i2 = DECISAO.ativo ? new Proxy(i, { get: (x, k) => (k === 'vezes' ? Math.max(2, x.vezes) : x[k]) }) : i; if (i.tipos.some((t) => ancestrais(t).includes(e.papel)) && e.pre(s, i2, donoDe)) { r.push({ e, o: i }); } }
    }
    return r;
  }
  let chegando = null;
  // v4.54 · P15-C-04: modo de decisão — o texto não muda o mundo (clima, objeto plantado por insistência) e o acaso do mundo
  // escolhe só entre os objetos que a cena decidiu, sem olhar quantas vezes a prosa os mencionou
  const DECISAO = { ativo: false, objetos: null };
  const W = {
    pistaNova: (p) => sit.pistas.push({ p, cap: sit.cap }),
    resolverPista: () => sit.pistas.shift(),
    chegar: () => { if (chegando) sit.presentes.push(chegando); },
    plantar: (o, por) => { if (o && !o.plantado) { o.plantado = { cap: sit.cap, por }; plantados.push(o); } },
    // v4.56 · P15-C-01: no modo de decisão, o objeto plantado é o que o roteiro manda usar três vezes no mesmo capítulo (o roteiro
    // decide), não o que a prosa citou cinco vezes
    usoDecidido: (o) => { if (!o) return; if (o.usoCap !== sit.cap) { o.usoCap = sit.cap; o.usoVezes = 0; } o.usoVezes++; if (o.usoVezes === 3 && !o.plantado && o.n.cl.includes('peq') && !['nat', 'veg', 'pis', 'ser'].some((c) => o.n.cl.includes(c))) { o.plantado = { cap: sit.cap, por: 'usado com insistência' }; plantados.push(o); } },
    colher: (o) => { o.colhido = sit.cap; sit.bonusDesfecho = (sit.bonusDesfecho || 0) + 0.08; if (sit.pistas.length) sit.pistas.shift(); },
    // polimorfismo: a chuva molha tudo ao ar livre e APAGA as chamas; a luz elétrica continua
    molharTudo: () => { const Lx = L0(); if (!Lx) return; for (const i of Lx.inv.values()) { if (!i.R) continue; if (afetar(i, 'umidade', +60, 'chuva', sit.cap)) contagem.atributosMudados++; if (i.R.linhagem.includes('luz.chama')) i.estado.aceso = false; } },
  };
  const recentes = []; const pendentesCadeia = new Set(); const plantados = []; const liberadoPor = {}; const acasoPorCap = {};
  const ACASO = new Set(['chegada', 'mensagem', 'objeto-volta', 'achar-escondido', 'animal-aparece']);
  /**
   * EV2 + EV5: escolhe um evento disponível (peso maior para o que uma cadeia acabou de liberar, menor para o que se
   * repetiu há pouco) e devolve o texto com commit(): os efeitos só valem se a frase sair.
   */
  function acontecer(realizar) {
    const d = disponiveis(); if (!d.length) return null;
    const pesos = d.map(({ e, o }) => Math.max(0.05, 1 + (pendentesCadeia.has(e.id) ? 2.5 : 0) + (e.id === 'colher-plantado' ? (sit.cap - o.plantado.cap > 10 ? 5 : 2.5) : 0) - 0.9 * recentes.filter((x) => x === e.id).length));
    let r = rnd() * pesos.reduce((a, b) => a + b, 0), k = 0; while (k < d.length - 1 && (r -= pesos[k]) > 0) k++;
    const { e, o } = d[k];
    chegando = null;
    if (e.id === 'chegada') { const a = situacao().ausentes.filter((id) => P[id]?.nome && !P[id].gerado || (P[id]?.gerado && rnd() < 0.3)); if (!a.length) return null; chegando = a[Math.floor(rnd() * a.length)]; }
    const quem = chegando ? P[chegando].nome : null;
    const tx = e.textos[Math.floor(rnd() * e.textos.length)];
    let t = typeof tx === 'string' ? tx : tx.t;
    if (/\{(a:)?[Pp]ista\}/.test(t)) { const pi = sit.pistas[0]?.p; if (!pi) return null; t = t.replace('{a:pista}', 'a ' + pi).replace('{Pista}', pi.replace(/^./, (x) => x.toUpperCase())); }
    // polimorfismo: o mesmo comportamento vira o verbo da classe (o corvo voa, o gato passa sem barulho, a carpa nada)
    if (/\{(mover|som)\}/.test(t)) { if (!o?.R) return null; const mv = realizarSer(o, 'mover', rnd), sm = realizarSer(o, 'emitir som', rnd); if ((t.includes('{mover}') && (!mv || !podeSer(o, 'mover', W2).pode)) || (t.includes('{som}') && (!sm || !podeSer(o, 'emitir som', W2).pode))) return null; t = t.replace('{mover}', mv).replace('{som}', sm); }
    t = realizar(t, o, quem);
    const pistaTxt = typeof tx === 'string' || !tx.pista ? null : realizar(tx.pista, o, quem);
    const ch = chegando;
    return { texto: t, evento: e.id, objeto: o?.s, quem: ch, commit: () => {
      chegando = ch; e.efeito(sit, o, W); if (pistaTxt) W.pistaNova(pistaTxt);
      for (const l of e.libera) { liberados.add(l); pendentesCadeia.add(l); liberadoPor[l] = { evento: e.id, cap: sit.cap, objeto: o?.s || null }; }
      if (ACASO.has(e.id)) acasoPorCap[sit.cap] = (acasoPorCap[sit.cap] || 0) + 1;
      pendentesCadeia.delete(e.id);
      recentes.push(e.id); if (recentes.length > 6) recentes.shift();
      contagem.eventos++;
      linha.push({ cap: sit.cap, dia: sit.dia, hora: sit.hora, lugar: sit.lugar, evento: e.id, tipo: e.tipo, objeto: o?.s || null, quem, causa: e.libera.length ? 'liberou: ' + e.libera.join(', ') : null, porque: liberadoPor[e.id] ? `veio de ${liberadoPor[e.id].evento} (cap. ${liberadoPor[e.id].cap}${liberadoPor[e.id].objeto ? ', ' + liberadoPor[e.id].objeto : ''})` : (e.id === 'colher-plantado' ? `plantado no cap. ${o.plantado.cap} (${o.plantado.por})` : null) });
    } };
  }
  function relogio(cap) { const r = RELOGIOS.find((x) => cap > 1 && cap % x.cada === 0); if (!r) return null; linha.push({ cap, lugar: sit.lugar, evento: r.id, tipo: 'relógio' }); return r.textos[Math.floor(rnd() * r.textos.length)]; }

  // ── MN · memória episódica e ficha mental
  function lembrar(id, ep) { (memorias[id] ||= []).push({ ...ep, lugar: ep.lugar ?? sit.lugar, cap: ep.cap ?? sit.cap }); } // v3.1: nada é cortado (antes: acima de 400 ficavam só os 300 mais importantes); a memória hierárquica arquiva em vez de apagar
  /** Lembrança disparada pelo lugar ou por quem está presente (F4). Só episódios importantes e antigos, cada um uma vez. */
  // v4.5 · BUG-031: sai o que de capítulos ≤ ateCap não pode mais virar lembrança (pouco importante ou já lembrado) e
  // não está entre os 60 últimos que o relatório mostra; a ordem dos que ficam não muda
  const memoriasFora = {};
  // v4.6: memórias que ainda podem virar lembrança mas já saíram das 60 recentes guardam na RAM só o que a escolha usa
  const MQ = new Set(['cap', 'lugar', 'com', 'importancia', 'lembrado', 'fk']); let memSeq = 0;
  const memCompleta = (e) => (e?.fk != null && frio ? { ...frio.ler('mem', e.fk), ...e } : e);
  function esfriar(ateCap) {
    if (!frio) return 0; let n = 0;
    let nl = 0; while (nl < linha.length && linha[nl].cap <= ateCap) nl++;
    if (nl >= 32) { frio.gravar('linha', ++LINF.blocos, linha.splice(0, nl)); n++; }
    // v4.93: lugar visitado há pouco, mas com inventário grande (mais de 40 coisas), também esfria o que está frio (o lugar atual, não)
    if (inventarioFrio) for (const x of lugares.values()) if (x.nome !== sit.lugar && ((x.capVisita ?? 0) <= ateCap - capitulosParaEsfriarLugar || (esfriarInventarioGrande && x.inv.size > 40))) n += esfriarLugar(x);
    for (const m of Object.values(memorias)) for (let i = 0; i < m.length - 60; i++) { const e = m[i]; if (e.fk != null || e.cap > ateCap) continue; const fria = {}; for (const k of Object.keys(e)) if (!MQ.has(k)) { fria[k] = e[k]; delete e[k]; } e.fk = ++memSeq; frio.gravar('mem', e.fk, fria); n++; }
    return n;
  }
  function compactar(ateCap) {
    const saem = [];
    for (const [id, m] of Object.entries(memorias)) { const corte = m.length - 60; let k = 0; m.forEach((e, i) => { if (i < corte && e.cap <= ateCap && (e.lembrado || !(e.importancia >= 0.6) || !lembrancasDoMundo)) { /* v4.15 · BUG-031-08: sem as lembranças do mundo (o padrão usa a memória episódica), as importantes também saem */ saem.push({ id, ...memCompleta(e) }); memoriasFora[id] = (memoriasFora[id] || 0) + 1; } else m[k++] = e; }); m.length = k; }
    return saem;
  }
  function lembrancaPara(id, cap) {
    const m = memorias[id]; if (!m) return null;
    const c = m.filter((e) => !e.lembrado && cap - e.cap >= 3 && e.importancia >= 0.6 && (e.lugar === sit.lugar || (e.com || []).some((x) => sit.presentes.includes(x) && x !== id)));
    if (!c.length) return null;
    c.sort((a, b) => b.importancia - a.importancia);
    c[0].lembrado = true; contagem.lembrancas++;
    return memCompleta(c[0]);
  }
  function ficha(id, extra = {}) {
    const posses = []; for (const x of lugares.values()) for (const i of x.inv.values()) if (donoDe(i) === id) posses.push(i.s);
    return { tem: { posses, ...extra.tem }, deve: extra.deve || [], precisa: extra.precisa || null, quer: extra.quer || [], lembra: (memorias[id] || []).slice(-8).map((e) => `cap. ${e.cap}, ${e.lugar}: ${e.oque} (${e.resultado || '—'})`), crencas: extra.crencas || [] };
  }

  // ── F3 · exposição: um fato só uma vez, e só quando a cena pede
  function expor(chave) { if (leitorSabe.has(chave)) return false; leitorSabe.add(chave); contagem.exposicoes++; return true; }

  // ── B · consultas
  function onde(nomeCoisa) { const r = []; for (const x of lugares.values()) { const i = x.inv.get(nomeCoisa) ?? (x.frioInv?.ordem.includes(nomeCoisa) ? inventarioDe(x).find((y) => y.s === nomeCoisa) : undefined); if (i) r.push({ lugar: x.nome, zona: i.zona, dono: donoDe(i) ? P[donoDe(i)]?.nome || donoDe(i) : null, estado: i.estado }); } return r; }
  function exportar() {
    return {
      situacao: { lugar: sit.lugar, hora: sit.hora, clima: sit.clima, pistasAbertas: sit.pistas.map((p) => p.p) },
      lugares: [...lugares.values()].map((x) => ({ nome: x.nome, visitas: x.visitas, aberto: x.aberto, inventario: inventarioDe(x).map((i) => ({ nome: i.pl ? i.n.p : i.s, singular: i.s, tipos: i.tipos, atributo: i.adjs?.join(', ') || null, zona: i.zona, dono: donoDe(i) ? P[donoDe(i)]?.nome || donoDe(i) : null, estado: Object.fromEntries(Object.entries(i.estado).filter(([, v]) => v !== undefined)), classe: i.classe, linhagem: i.R?.linhagem, atributos: i.attr ? Object.fromEntries(Object.entries(i.attr).map(([k, v]) => [k, Math.round(v)])) : null, historico: i.historico?.slice(-6), comportamentos: i.R ? Object.keys(i.R.comportamentos) : [], citado: i.vezes, proporciona: Object.keys(affordancesDe(i.n)).slice(0, 8) })) })),
      linhaDoTempo: LINF.blocos && frio ? [...Array.from({ length: LINF.blocos }, (_, i) => frio.ler('linha', i + 1)).flat(), ...linha] : linha,
      memorias: Object.fromEntries(Object.entries(memorias).map(([id, m]) => [P[id]?.nome || id, m.slice(-60)])), // exportação mostra os 60 últimos; o total fica em memoriasTotal
      memoriasTotal: Object.fromEntries(Object.entries(memorias).map(([id, m]) => [P[id]?.nome || id, (memoriasFora[id] || 0) + m.length])),
      leitorSabe: [...leitorSabe],
      contagem,
      eventosLiberados: [...liberados],
      plantados: plantados.map((i) => ({ nome: i.s, cap: i.plantado.cap, por: i.plantado.por, colhido: i.colhido ?? null })),
      excecoesUsadas: W2.excecoesUsadas,
      orcamentoExcecoes: { limite: W2.orcamento.limite },
    };
  }
  return exporEstado({ usoDecidido: (o) => W.usoDecidido(o), definirDecisao: (ativo, objetos = null) => { DECISAO.ativo = !!ativo; DECISAO.objetos = objetos ? new Set(objetos) : null; }, compactar, esfriar, efeitoVerboPlanejado, efeitoVerboValidado, definirAoEfeito: (fn) => { aoEfeito = fn; }, definirEstadoNucleo: (ler, escrever, conhece) => { estadoNucleo = ler; aoEstado = escrever; conhecida = conhece; }, registrarDesfazer, confirmarCandidato, desfazerCandidato, marcoCandidato, voltarAoMarcoCandidato, W2, pessoa, condicao, registrarExcecao, ambientePode, pessoaPode, acesa, exp: null, espiar: (n) => L0()?.inv.get(n.s) || null, sabe: (k) => leitorSabe.has(k), sit, lugares, entrar, aceitaNome, inst, permite, aplicar, possiveis, efeitoVerbo, disponiveis, acontecer, relogio, lembrar, lembrancaPara, ficha, expor, onde, exportar, situacao, contagem, avancarHora }, { lugares, sit, linha, LINF, liberados, memorias, memoriasFora, MQ, leitorSabe, contagem, JRN, pessoas, vistosBloq, W2, W, recentes, pendentesCadeia, plantados, liberadoPor, acasoPorCap }, { chegando: [() => chegando, (x) => { chegando = x; }], memSeq: [() => memSeq, (x) => { memSeq = x; }], vistas: [() => 1, () => { for (const L of lugares.values()) for (const i of L.inv.values()) vistaCoisa(i); }] });
}

/** Consultas sobre um mundo exportado (B1): onde está X? quem sabe? o que dá para fazer? */
export function consultarMundo(mx, pergunta) {
  const q = String(pergunta || '').toLowerCase().trim();
  let m;
  if ((m = q.match(/^onde (est[áa]|fica|ficou)\s+(o |a |os |as )?(.+?)\??$/))) {
    const alvo = m[3];
    const r = []; for (const L of mx.lugares) for (const i of L.inventario) if (i.nome.toLowerCase().includes(alvo) || i.singular.toLowerCase().includes(alvo)) r.push(`${i.nome}: ${L.nome}, ${i.zona}${i.dono ? ', com ' + i.dono : ''}${i.estado?.sumiu ? ' (sumiu)' : ''}`);
    return r.length ? r : ['não aparece no mundo da obra'];
  }
  if ((m = q.match(/^o que (d[áa]|se pode) (para )?fazer (em|no|na) (.+?)\??$/))) {
    const L = mx.lugares.find((x) => x.nome.toLowerCase().includes(m[4])); if (!L) return ['lugar desconhecido'];
    return L.inventario.slice(0, 12).map((i) => `${i.nome}: ${i.proporciona.join(', ')}`);
  }
  if ((m = q.match(/^por ?que (.+?)\??$/))) {
    const alvo = m[1].replace(/^(o|a|os|as) /, '');
    const r = mx.linhaDoTempo.filter((e) => (e.evento + ' ' + (e.objeto || '') + ' ' + (e.quem || '')).toLowerCase().includes(alvo.split(' ').slice(-1)[0])).slice(-5).map((e) => `cap. ${e.cap}, ${e.lugar}: ${e.evento}${e.objeto ? ' (' + e.objeto + ')' : ''} — ${e.porque || 'sem causa anterior registrada'}`);
    const x = (mx.excecoesUsadas || []).filter((e) => (e.comportamento + ' ' + e.regra + ' ' + (e.quem || '')).toLowerCase().includes(alvo.split(' ').slice(-1)[0])).map((e) => `cap. ${e.cap}: ${e.quem || ''} ${e.comportamento} apesar de "${e.regra}" — ${e.porque} (${e.fonte})`);
    return r.concat(x).length ? r.concat(x) : ['nada registrado com esse nome'];
  }
  if ((m = q.match(/^quando (foi|aconteceu|houve) (.+?)\??$/))) { const alvo = m[2].split(' ').slice(-1)[0]; const r = mx.linhaDoTempo.filter((e) => (e.evento + ' ' + (e.objeto || '')).toLowerCase().includes(alvo)).map((e) => `dia ${e.dia ?? '?'}, ${e.hora || ''} (cap. ${e.cap}): ${e.evento}${e.objeto ? ' — ' + e.objeto : ''}`); return r.length ? r : ['não aconteceu'];  }
  if ((m = q.match(/^o que (\S+) lembra\??$/))) { const k = Object.keys(mx.memorias).find((n) => n.toLowerCase().startsWith(m[1])); return k ? mx.memorias[k].slice(-10).map((e) => `cap. ${e.cap}, ${e.lugar}: ${e.oque}`) : ['sem lembranças registradas']; }
  if (/^(o que|que) (tem|há) (em|no|na) /.test(q)) { const nome = q.replace(/^(o que|que) (tem|há) (em|no|na) /, '').replace(/\?$/, ''); const L = mx.lugares.find((x) => x.nome.toLowerCase().includes(nome)); return L ? L.inventario.map((i) => `${i.nome}${i.atributo ? ' (' + i.atributo + ')' : ''} — ${i.zona}`) : ['lugar desconhecido']; }
  return ['perguntas aceitas: "onde está X?", "o que tem em LUGAR?", "o que dá para fazer em LUGAR?", "o que NOME lembra?", "por que X?", "quando foi X?"'];
}
