/**
 * Motor narrativo — v5.47 · P15-A-01: camadas-tabelas.js — declarações de camadas.js que não dependem do resto do módulo
 * (tabelas e auxiliares), separadas para que nenhum arquivo do motor passe de 60 KB. Gerado por codemod; o
 * comportamento é o mesmo.
 */
import { formas, semCliticos } from './conjugar.js';
import { lerSentido } from './sentido.js';
import { tempoDe } from './preprocessar.js';
import { u } from './re.js';
import { analisarPalavra, lexicoCarregado, conjugar, generoDe, relacoesCarregadas, relacoesDe } from './lexico-grande.js';
import {
  PRIMITIVAS, ORDEM_N, FAMILIAS, nomePapel, VERBOS_OPERACAO, MOVIMENTO_FRACO, ONTOLOGIA, CATEGORIA_PARA_O, ESTADOS_TIPO,
  PADROES_RELACAO, LIGACAO, PADROES_REGRA, TIPOS_SITUACAO, INVOLUNTARIO, DURATIVO, DISCURSO, FUNCAO_PARA_D, SUBTIPO_PARA_D,
  ATOS_DE_FALA, MODELOS_PAPEL, TOTAL_PAPEIS, NOMES_OPERACAO, VERBOS_CAUSA, PARTICIPIOS, OPOSTOS, CENARIO, SENTIDO_PARA_O, FAMILIA_DO_O, CARGA,
} from './camadas-dados.js';
import { EXPRESSOES, RX } from './camadas-tabelas-lexico.js';
export { impactoDeRemover } from './camadas-tabelas-lexico.js';


const LEMAS = new Map();

const FORMAS = new Map();

const semAcento = (w) => w.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

const FORMAS_SA = new Map();

const DERIVADAS = new Map();

const SEM_HERANCA = new Set('sorrir lembrar recordar esperar perguntar responder conversar falar olhar ver ouvir sentir zumbir soar trazer saltar pular acenar cair subir descer correr andar voar ser estar ter haver ir vir fazer dar ficar poder dever ver olhar dizer falar pensar sentir saber achar parecer pôr colocar deixar levar trazer passar tornar começar continuar voltar chegar entrar sair andar'.split(' '));

export function entradasDe(lema) {
  if (LEMAS.has(lema)) return LEMAS.get(lema);
  if (DERIVADAS.has(lema)) return DERIVADAS.get(lema);
  let out = [];
  if (relacoesCarregadas() && !SEM_HERANCA.has(lema)) {
    const r = relacoesDe(lema);
    if (r) {
      const best = new Map();
      const campo = analisarPalavra(lema)?.sentido;
      const mesmoCampo = (v) => { const s2 = analisarPalavra(v)?.sentido; return !campo || !s2 || s2 === campo; };
      for (const [lst, f] of [[r.S, 0.8]]) for (const v of (lst || []).filter(mesmoCampo)) for (const e of LEMAS.get(v) || []) {
        const k = `${e.n}.${e.papel}`;
        const w = e.peso * f;
        if (!best.has(k) || best.get(k).peso < w) best.set(k, { ...e, peso: w, via: v });
      }
      out = [...best.values()].sort((a, b) => b.peso - a.peso).slice(0, 2);
    }
  }
  DERIVADAS.set(lema, out);
  return out;
}

const FORMAS_CAUSA = new Map();

export function lemasDeOperacao() {
  return LEMAS;
}

const NAO_VERBO = new Set('cedo logo como entre sobre contra para fora casa canto corte jogo grito volta fim medo nada tanto quanto pouco muito ainda calma luta fuga queda busca ataque golpe salto passo marcha caça'.split(' '));

function lemasDe(tok) {
  const w = tok.toLowerCase();
  if (NAO_VERBO.has(w)) return [];
  const out = new Set();
  for (const k of [w, semCliticos(w)]) for (const l of FORMAS.get(k) || []) out.add(l);
  if (!out.size) {
    const sa = semAcento(semCliticos(w));
    for (const k of [sa, sa.replace(/oi$/, 'ui'), sa.replace(/oem$/, 'uem')]) for (const l of FORMAS_SA.get(k) || []) out.add(l);
  }
  if (!out.size && lexicoCarregado() && w.length > 3) {
    const a = analisarPalavra(w);
    if (a && a.lema && /verbo/i.test(a.classe || '') && entradasDe(a.lema).length) out.add(a.lema);
  }
  return [...out];
}

const ehInfinitivo = (w) => {
  w = w.toLowerCase();
  if (LEMAS.has(w)) return true;
  if (!/(ar|er|ir|or)$/.test(w) || w.length < 4) return false;
  if (NAO_INF.has(w)) return false;
  if (lexicoCarregado()) {
    const a = analisarPalavra(w);
    return !!(a && (a.classe === 'verbo' || a.codigo === 'V'));
  }
  return true;
};

const NAO_INF = new Set('altar lugar olhar mar par bar colar lar pilar polar solar luar militar familiar mulher colher prazer poder ser dever saber jantar almoço lugar ar cor dor amor flor senhor favor calor valor rumor terror horror temor suor interior exterior anterior posterior superior inferior maior menor melhor pior'.split(' '));



const MODAIS = new Set(['para', 'de', 'a', 'fim', 'modo', 'ia', 'iam', 'iria', 'iriam', 'vai', 'vão', 'vou', 'podia', 'podiam', 'pode', 'poderia', 'queria', 'queriam', 'quis', 'precisava', 'precisavam', 'tentou', 'tentaram', 'tentava', 'pretendia', 'devia', 'deviam', 'deve', 'conseguiu', 'conseguiram', 'em', 'viu', 'vi', 'via', 'vê', 'ouviu', 'ouvia', 'sentiu', 'sentia', 'observou', 'assistiu']);

const MODAIS_LEMA = new Set(['querer', 'precisar', 'pretender', 'tentar', 'desejar', 'planejar', 'decidir', 'conseguir', 'começar', 'parar', 'deixar', 'ousar', 'jurar', 'prometer', 'escolher', 'optar', 'preferir']);

const ehModal = (w) => /^(começou|começaram|parou|pararam|ousou|decidiu|decidiram|resolveu|resolveram|jurou|prometeu|tentando|querendo)$/.test(w);

const RX_DUR = u(DURATIVO);

export let SEM_MIN = 1.1;

export function definirSemelhancaMinima(x) { SEM_MIN = x; }

const CONCESSIVA = u(/\b(por mais que|embora|mesmo que|ainda que|apesar d[eoa]s?)\b/i);

const SUBORD = u(/(^|[,;]\s*|\s)(quando|enquanto|assim que|logo que|depois que|antes que|embora|caso|porque|já que|uma vez que|por mais que|mesmo que|ainda que|onde)\s/gi);

function emSubordinada(texto, pos) {
  SUBORD.lastIndex = 0;
  let m;
  while ((m = SUBORD.exec(texto))) {
    const ini = m.index + m[0].length;
    if (ini > pos) break;
    const fim = texto.indexOf(',', ini);
    if (fim === -1 ? m.index === 0 || m[1].startsWith(',') : pos < fim) return true;
  }
  return false;
}



const ESTATIVOS = new Set('manter conservar guardar repousar jazer permanecer vigorar existir habitar morar viver residir pertencer manter-se'.split(' '));

const ANTES = u(/\b((anos|séculos|meses|dias|décadas|tempos|gerações) (antes|atrás)|muito tempo atrás|outrora|há (muito|séculos|anos|décadas))\b/i);

const SER_COMUM = u(/^(o |a )?(capelão|batedor|guarda|soldado|rei|rainha|príncipe|princesa|homem|mulher|menino|menina|velho|velha|mago|bruxa|guerreiro|cavaleiro|monge|padre|sacerdote|juiz|médico|motorista|policial|ladrão|criança|garoto|garota|estranho|estranha|mestre|aluno|aluna|servo|serva|pai|mãe|irmão|irmã|filho|filha|lobo|dragão|demônio|fera|criatura|monstro)\b/i);

const VINCULO = u(/\b(aliança|amizade|pacto|acordo|relação|casamento|noivado|parceria|vínculo|laço|laços|confiança|lealdade)\b/i);

const RX_LIG = u(LIGACAO);

const NEG = new Set(['não', 'nunca', 'jamais', 'nem', 'ninguém', 'nada']);

const DETERMINANTES = new Set(['o', 'a', 'os', 'as', 'um', 'uma', 'uns', 'umas', 'do', 'da', 'dos', 'das', 'no', 'na', 'nos', 'nas', 'ao', 'à', 'pelo', 'pela', 'seu', 'sua', 'seus', 'suas', 'meu', 'minha', 'teu', 'tua', 'nosso', 'nossa', 'este', 'esta', 'esse', 'essa', 'aquele', 'aquela', 'num', 'numa']);

const TR = {
  N0: { N1: 0.12, N2: 0.08 },
  N1: { N1: 0.25, N2: 0.35, N3: 0.1, N5: 0.1 },
  N2: { N2: 0.15, N3: 0.35, N4: 0.15, N5: 0.15, N8: 0.2, N9: 0.05, N10: 0.15 },
  N3: { N3: 0.15, N4: 0.4, N5: 0.2, N6: 0.1, N7: 0.3, N10: 0.1 },
  N4: { N4: 0.15, N6: 0.2, N7: 0.35, N3: 0.15, N5: 0.1 },
  N5: { N5: 0.1, N6: 0.3, N3: 0.25, N7: 0.15, N2: 0.1 },
  N6: { N3: 0.35, N7: 0.2, N8: 0.1 },
  N7: { N8: 0.45, N1: 0.2, N11: 0.15, N2: 0.1 },
  N8: { N1: 0.2, N2: 0.25, N8: 0.1 },
  N9: { N5: 0.3, N3: 0.1, N4: 0.15 },
  N10: { N6: 0.45, N3: 0.15 },
  N11: { N1: 0.3, N8: 0.1 },
};

const VAZIO = 0.3;

const tokens = (texto) => {
  const out = [];
  const re = /[\p{L}][\p{L}'-]*/gu;
  let m;
  while ((m = re.exec(texto))) out.push({ t: m[0], ini: m.index, fim: m.index + m[0].length });
  return out;
};

const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);

const MASC_A = /^(dia|mapa|planeta|poeta|cometa|problema|tema|sistema|programa|clima|drama|idioma|fantasma|profeta|pirata|atleta|guia|monarca|patriarca|samurai)$/;

const femHeur = (w) => /(a|ção|dade|gem|ez)$/.test(w) && !MASC_A.test(w);

function comArtigo(nome) {
  if (!nome || /^[\p{Lu}]/u.test(nome) || /^(o|a|os|as|um|uma) /i.test(nome)) return nome;
  const g = (lexicoCarregado() && generoDe(nome)) || (femHeur(nome) ? 'f' : 'm');
  const pl = /s$/.test(nome) && !/(ás|ês|ís|ós|ús|us|is)$/.test(nome);
  return `${g === 'f' ? 'a' : 'o'}${pl ? 's' : ''} ${nome}`;
}

const contrair = (t) => t.replace(/\b(em|de|por) (o|a|os|as) /g, (_, p, a) => (p === 'em' ? 'n' : p === 'de' ? 'd' : 'pel') + (p === 'por' ? (a.startsWith('o') ? 'o' : 'a') + (a.endsWith('s') ? 's' : '') : a) + ' ').replace(/\ba (o|os) /g, 'a$1 '.replace('aa', 'ao'));

const participio = (lema) => PARTICIPIOS[lema] || conjugar(lema, 'particípio') || lema.replace(/ar$/, 'ado').replace(/[ei]r$/, 'ido');

const generoGuess = (nome) => {
  const w = String(nome || '').replace(/^(o|a|os|as|um|uma)\s+/i, '').split(/\s+/)[0].toLowerCase();
  if (/^(a|as|uma)\s/i.test(nome)) return 'f';
  if (/^(o|os|um)\s/i.test(nome)) return 'm';
  return (lexicoCarregado() && generoDe(w)) || (femHeur(w) ? 'f' : 'm');
};

function concordar(palavra, portador) {
  if (!palavra || /\s/.test(palavra)) return palavra;
  const pl = /^(os|as)\s/i.test(portador || '') || (/s$/.test(portador || '') && !/(ás|ês|ís|ós|ús|us|is)$/.test(portador || ''));
  let w = palavra;
  if (generoGuess(portador) === 'f') w = w.replace(/o$/, 'a');
  if (pl && !/s$/.test(w)) w += 's';
  return w;
}

const estadoAntes = (depois) => OPOSTOS[depois.replace(/a(s?)$/, 'o$1').replace(/s$/, '')] || null;

const perfeito3 = (lema) => conjugar(lema, 'perfeito', 2) || lema;

function falanteDe(f) {
  const m = f.texto.match(/[—–]\s*(?:\p{L}+\s+)?(disse|perguntou|respondeu|gritou|sussurrou|murmurou|falou|exclamou|retrucou|ameaçou|prometeu|confessou|mentiu|ordenou|pediu|declarou|implorou|rosnou|riu|suspirou)\s+([\p{Lu}][\p{L}'-]*|ele|ela)/u);
  return m ? m[2] : null;
}

function falaPura(f) {
  let t = f.texto.replace(/^\s*[—–-]\s*/, '');
  const k = t.search(/\s[—–]\s/);
  if (k > 0) t = t.slice(0, k);
  return t.trim();
}

function atoDeFala(texto) {
  for (const [cod, re] of ATOS_DE_FALA) if (u(re).test(texto)) return cod;
  if (/\?\s*$/.test(texto)) return 'D5.2';
  return 'D5.1';
}

function atoRelatado(texto) {
  if (/\b(perguntou|indagou|quis saber)\b/i.test(texto)) return 'D5.2';
  if (/\b(ordenou|mandou|pediu|exigiu|implorou|suplicou)\b/i.test(texto)) return 'D5.3';
  if (/\b(prometeu|jurou|garantiu que (iria|ia))\b/i.test(texto)) return 'D5.4';
  if (u(/\b(agradeceu|desculpou-se|xingou|lamentou|parabenizou)\b/i).test(texto)) return 'D5.5';
  if (u(/\b(declarou|nomeou|proclamou|sentenciou|batizou)\b/i).test(texto)) return 'D5.6';
  if (/\b(cumprimentou|saudou|despediu-se)\b/i.test(texto)) return 'D5.7';
  return 'D5.1';
}

const ATMOSFERA = u(/^(?:[^,]{0,40},\s*)?(?:o|a|os|as|um|uma|nenhuma|nenhum)\s+(?:chuva|tempestade fina|vento|brisa|céu|nuvens?|sol|lua|estrelas?|névoa|neblina|frio|calor|ar|silêncio|noite|tarde|manhã|bando de pássaros|corvo|pétalas|música|cheiro|luz|luzes|primeiras luzes|horas|fim de tarde|chuva fina)\b/i);

const ATMO_VERBO = u(/\b(passavam|caíam|subia|escondia|aumentava|pesava|brilhavam|estava|estavam|era|eram|cobria|cobriam|trazia|caía|caiu|começou a cair|brilhava|brilhavam|iluminava|soprava|sopravam|passava|mudou de direção|cruzou o céu|enchiam|tingia|pairava|vinha|vinham|batia|tomou conta|não parava|aquecia|se acendiam|custavam|rangia|grasnou|nasceu|se punha|voavam|cheirava|sumiu|continuava|chegou)\b/i);

const EMOCAO_INTERIOR = u(/\b(?:(?:uma onda|um arrepio|uma pontada|um aperto|um calafrio) de (?:medo|raiva|alívio|esperança|culpa|saudade|tristeza|angústia|mágoa|pavor|desespero|ciúme|insegurança|orgulho|ternura|paz|coragem|calma|alegria|vergonha|ódio|nervosismo|ansiedade|emoção|emoções|lágrimas|dor)\s+(?:atravessou|tomou conta de|invadiu|percorreu|subiu por)|(?:tentou|tentava|tentaram) (?:disfarçar|esconder|controlar|conter|engolir) (?:o|a|os|as|seu|sua|seus|suas) (?:medo|raiva|alívio|esperança|culpa|saudade|tristeza|angústia|mágoa|pavor|desespero|ciúme|insegurança|orgulho|ternura|paz|coragem|calma|alegria|vergonha|ódio|nervosismo|ansiedade|emoção|emoções|lágrimas|dor))\b/gi);

const GESTO_SOMATICO = u(/\b(?:(?:as mãos|os joelhos|as pernas|a voz|o queixo|os lábios|o corpo|os dedos)\s+(?:tremiam|tremia|tremeram|tremeu|falharam|falhou|cederam|vacilaram)|(?:o coração|o peito|a garganta|o estômago)\s+(?:disparou|disparava|apertou|apertava|acelerou|fechou|afundou|gelou|deu um salto)|soltou o ar|soltou um suspiro|prendeu a respiração|respirou fundo|cerrou os punhos|baixou os olhos|desviou o olhar|mordeu o lábio|engoliu em seco|endireitou os ombros|levantou a cabeça|fechou os olhos|sorriu sem vontade|sorriu de leve|riu sem perceber|a respiração falhou|os olhos se encheram de lágrimas)\b/gi);

function candidatos(f, info) {
  const c = new Map();
  const add = (n, papel, s, pista, extra = {}) => {
    if (s <= 0) return;
    const a = c.get(n);
    // a mesma operação sinalizada por outro verbo soma evidência
    const outro = a && extra.lema && a.lema && a.lema !== extra.lema;
    if (!a || s > a.score) c.set(n, { n, papel, score: Math.min(1, s + (outro ? 0.08 : 0)), pistas: [...(a ? a.pistas : []), pista], ...extra, multi: !!(outro || a?.multi) });
    else { a.pistas.push(pista); if (outro) { a.score = Math.min(1, a.score + 0.08); a.multi = true; } }
  };
  const texto = f.texto;
  if (f.tipo === 'quebra' || f.tipo === 'titulo') return c;
  const toks = tokens(texto);
  const low = texto.toLowerCase();
  const perguntaNaFala = f.tipo === 'dialogo' && /\?\s*$/.test(falaPura(f));
  const fatorFala = 1;
  const vozNarrador = f.tipo === 'narracao' && u(/^\s*(confesso|admito|acho|sei|juro|acredito|reconheço|confesso que|não sei)\b/i).test(texto);
  const fimFala = f.tipo === 'dialogo' ? (() => { const k = texto.slice(2).search(/\s[—–]\s/); return k >= 0 ? k + 2 : texto.length; })() : 0;

  // v1.4: frase de atmosfera (chuva, vento, céu, silêncio…) sem nenhum ser em cena: descrição, não operação
  const comSer = (info?.menc || []).some((m) => m.categoria === 'personagem') || /\b(ele|ela|eles|elas|eu|nós|você|vocês)\b/i.test(texto);
  if (!comSer && ATMOSFERA.test(texto) && ATMO_VERBO.test(texto.replace(/^[^,]{0,40},\s*/, ''))) return c;
  // salto grande de tempo sem ninguém em cena ('Meses se passaram.', 'As estações mudaram, e a vida seguiu.'): moldura, não operação
  if (!comSer && /^\s*(?:(?:dias|semanas|meses|anos|décadas) se passaram|um ano se passou|muito tempo depois|as estações mudaram|o tempo passou|a vida seguiu)\b/i.test(texto)) return c;
  const somatico = [...texto.matchAll(GESTO_SOMATICO), ...texto.matchAll(EMOCAO_INTERIOR)].map((m) => [m.index, m.index + m[0].length]);
  const interiorEmocional = somatico.length > 0 && EMOCAO_INTERIOR.test(texto); EMOCAO_INTERIOR.lastIndex = 0;
  for (let k = 0; k < toks.length; k++) {
    const tk = toks[k];
    if (somatico.some(([a, b]) => tk.ini >= a && tk.ini < b)) continue;
    const lemas = lemasDe(tk.t);
    if (!lemas.length) continue;
    let tempo = tempoDe(tk.t);
    if (!tempo && /(ia|iam)$/.test(tk.t.toLowerCase()) && lemas.some((l) => /[ei]r$/.test(l) && [conjugar(l, 'imperfeito', 2), conjugar(l, 'imperfeito', 5)].includes(tk.t.toLowerCase()))) tempo = 'imperfeito';
    const emFala = tk.ini < fimFala;
    const antes = toks.slice(Math.max(0, k - 2), k).map((x) => x.t.toLowerCase());
    const negado = antes.some((x) => NEG.has(x));
    const depois = texto.slice(tk.fim, tk.fim + 60).toLowerCase();
    // infinitivo complemento ("para alcançar", "tentou abrir", "queria fugir"): é meta, não operação feita
    const ant1 = antes[antes.length - 1] || '';
    const complemento = lemas.includes(tk.t.toLowerCase()) && (MODAIS.has(ant1) || [...lemasDe(ant1)].some((l) => MODAIS_LEMA.has(l)) || ehModal(ant1));
    if (complemento) continue;
    if (DETERMINANTES.has(ant1) && !(tempo && /(ia|iam|ava|avam|ou|eu|iu|aram|eram|iram)$/.test(tk.t.toLowerCase()))) continue;
    if (lemas.includes(tk.t.toLowerCase()) && !/^(ao|sem|após)$/.test(ant1)) continue; // infinitivo solto ("viu o mestre cair"): não é ação feita
    const sub = emSubordinada(texto, tk.ini);
    if (f.tipo === 'narracao' && /^(confesso|admito|conto|juro|prometo|revelo|confessei|admiti)$/i.test(tk.t)) continue; // voz do narrador (D6.5) // "o comando", "a luta": substantivo, não verbo
    const auxAntes = /^(foi|foram|fora|é|são|era|eram|tinha|tinham|havia|haviam|tem|têm|sido|ter|ser|estava|estavam|ficou|ficaram)$/.test(ant1);
    const ehPart = /(ad|id)[oa]s?$/.test(tk.t.toLowerCase()) && (!auxAntes || /^(estava|estavam|ficou|ficaram|está|estão|tinha|tinham)$/.test(ant1) && !/(ad|id)[oa]s?$/.test(ant1) && /^(estava|estavam|está|estão)$/.test(ant1));
    if (ehPart) continue; // particípio como adjetivo ("corredor inundado", "trava emperrada")
    const subj = /(sse|ssem|ssemos)$/.test(tk.t.toLowerCase());
    if (subj) continue; // subjuntivo: ação pedida, temida ou impedida, não feita
    for (const lema of lemas) {
      for (const e of entradasDe(lema)) {
        let { n, papel } = e;
        let s = e.peso * fatorFala;
        const p = [`${tk.t} (${lema}${e.via ? ', como ' + e.via : ''})`];
        if (emFala) s *= ['N2', 'N3', 'N4', 'N7'].includes(n) ? 0.55 : 0.8;
        if (emFala && perguntaNaFala) s *= 0.35;
        if (sub) s *= 0.6;
        if (vozNarrador) s *= 0.4;
        if (lema === 'esconder' && n === 'N3' && !/-se$|^se$/.test(tk.t + ' ' + ant1) && !/\bse\s+escond/i.test(texto)) continue;
        if (lema === 'esconder' && n === 'N9' && (/-se$/.test(tk.t) || /\bse\s+escond/i.test(texto))) continue;
        if (tempo === 'imperfeito') {
          if (n === 'N1') s *= 1.15;
          else if (['N2', 'N5', 'N6', 'N7'].includes(n)) s *= 0.78;
        }
        if (n === 'N1' && tempo && tempo !== 'imperfeito') s *= 0.5;
        if (subj) s *= 0.6;
        if (tempo === 'futuro_pret') s *= 0.7;
        if (negado) {
          if (n === 'N7' && papel === 'sucesso' && tempo === 'imperfeito') { n = 'N4'; papel = 'obstaculo'; s = 0.6; p.push('não conseguia: oposição em curso'); }
          else if (n === 'N7' && papel === 'sucesso') { papel = 'fracasso'; p.push('negado: fracasso'); }
          else if (n === 'N2' || n === 'N5') s *= 0.4;
          else if (n === 'N3') s *= 0.5;
        }
        if (n === 'N3' && papel === 'travessia' && MOVIMENTO_FRACO.has(lema) && !RX.rumo.test(depois) && !/^\s+(para|até|pel[oa]s?|em direção)/.test(depois)) s *= 0.6;
        if (lema === 'perder' && RX.luta.test(depois)) { n = 'N7'; papel = 'fracasso'; s = 0.72; p.push('perdeu a disputa'); }
        if (lema === 'contar' && !/(verdade|segredo|tudo|que )/.test(depois)) s *= 0.5;
        if (lema === 'encontrar' || lema === 'achar') {
          if (RX.pista.test(depois)) { papel = 'pista'; s = Math.max(s, 0.75); }
          else if (/^\s+(o |a )?[\p{Lu}]/u.test(texto.slice(tk.fim, tk.fim + 12))) s *= 0.7; // encontrar alguém
        }
        if (lema === 'seguir' && n === 'N3' && papel === 'perseguicao' && !/^\s+(o |a )?[\p{Lu}]/u.test(texto.slice(tk.fim, tk.fim + 12))) papel = 'travessia';
        if (lema === 'conseguir' && /^\s+\p{L}+(ar|er|ir)\b/u.test(texto.slice(tk.fim, tk.fim + 20))) s = Math.max(s, 0.72);
        if (lema === 'salvar' || lema === 'resgatar') { n = 'N7'; papel = 'resgate'; }
        if ((lema === 'abandonar' || lema === 'desistir') && /(busca|procura|plano|missão|ideia)/.test(depois)) { n = 'N7'; papel = 'abandono'; s = 0.7; }
        if (lema === 'deixar' || lema === 'deixou') continue;
        if (n === 'N2' && papel !== 'ruptura' && VINCULO.test(texto)) { papel = 'ruptura'; s = Math.max(s, 0.66); }
        add(n, papel, s, p.join(' · '), { verbo: tk.t, lema, ini: tk.ini, fim: tk.fim, tempo, negado });
      }
    }
  }

  // tentativa: "tentou abrir" → direção; "tentou…, mas" → oposição
  if (RX.tent.test(texto) && !interiorEmocional) {
    add('N3', 'objetivo', 0.55 * fatorFala, 'tentativa');
    if ((RX.adv.test(texto) || RX.falha.test(texto))) add('N4', 'obstaculo', 0.62 * fatorFala, 'tentativa frustrada');
  }
  if (RX.falha.test(texto)) {
    if (RX.fracasso.test(texto)) add('N7', 'fracasso', 0.66, 'em vão / sem sucesso');
    else add('N4', 'obstaculo', 0.58, 'não conseguiu / não pôde');
  }
  if (RX.adv.test(texto) && (c.has('N3') || c.has('N7')) && !c.has('N4')) add('N4', 'obstaculo', 0.42, 'adversativa contra a trajetória');
  const pr = texto.match(RX.prop);
  if (pr && ehInfinitivo(pr[2])) {
    const meta = texto.slice(pr.index).replace(/[.!?…]+$/, '');
    const ja = c.get('N3');
    add('N3', ja ? ja.papel : 'objetivo', Math.max(0.6, (ja?.score || 0) + 0.15) * fatorFala, `propósito: "${meta.slice(0, 40)}"`, { meta, ...(ja ? { verbo: ja.verbo, lema: ja.lema, ini: ja.ini, fim: ja.fim } : {}) });
  }
  if (RX.rumo.test(texto)) {
    const ja = c.get('N3');
    if (ja) { ja.score = Math.min(1, ja.score + 0.15); ja.pistas.push('rumo a / em busca de'); }
    else add('N3', /busca|procura/.test(low) ? 'busca' : 'travessia', 0.5, 'rumo a / em busca de');
  }
  const conIni = RX.con.exec(texto);
  if (conIni) {
    const papel = RX.custo.test(texto) ? 'custo' : /\b(punid|castigad|condenad|banid|exilad|expuls|pres[oa]s?\b)/i.test(texto) ? 'punicao' : /\b(recompens|premiad|honrad|condecorad|recebeu)/i.test(texto) ? 'recompensa' : RX.pend.test(texto) ? 'pendencia' : /\b(espalhou|espalhar|todos souberam|a notícia)/i.test(texto) ? 'propagacao' : 'alteracao';
    const jaN8 = c.get('N8');
    add('N8', jaN8 && jaN8.papel !== 'alteracao' ? jaN8.papel : papel, conIni.index < 25 ? 0.78 : 0.6, `conector de consequência: "${conIni[0]}"`);
  } else if (RX.custo.test(texto)) add('N8', 'custo', 0.6, 'custo');
  if (RX.pend.test(texto)) add('N8', 'pendencia', 0.55, 'nova pendência');
  if (RX.per.test(texto)) {
    const ja = c.get('N2');
    if (ja) { ja.score = Math.min(1, ja.score + 0.15); ja.pistas.push('de repente / foi quando'); }
    else if (info.eventos.length) add('N2', 'gatilho', 0.5, 'de repente + acontecimento');
  }
  if (RX.fim.test(texto)) {
    const ja = c.get('N7');
    if (ja) { ja.score = Math.min(1, ja.score + 0.15); ja.pistas.push('finalmente / por fim'); }
    else if (info.eventos.length) add('N7', 'sucesso', 0.42, 'finalmente + acontecimento');
  }
  if (RX.dis.test(texto)) {
    const ja = c.get('N11');
    if (ja) { ja.score = Math.min(1, ja.score + 0.2); ja.pistas.push('aos poucos / com o tempo'); }
    else if (/\b(deixou de|deixaram de)\s+(procurar|lutar|buscar|esperar|tentar)/i.test(texto)) add('N11', 'desistencia', 0.62, 'deixou de');
    else if (u(/\b(rancor|ódio|raiva|amor|amizade|medo|vínculo|guerra|conflito|disputa|rivalidade)\b/i).test(texto)) add('N11', /amizade|amor|vínculo/i.test(texto) ? 'extincao' : 'esvaziamento', 0.6, 'sentimento ou conflito que se apaga');
  }
  const delim = /\b(restavam|restava|só havia|havia apenas|apenas duas|apenas dois)\b.{0,40}\b(opções|caminhos|saídas|escolhas|alternativas)/i.test(texto);
  const bif = RX.bif.test(texto) && !delim;
  if (bif) add('N10', /separ|divid|grupo/.test(low) ? 'divisao' : 'encruzilhada', 0.78, 'dois caminhos / encruzilhada');
  if (/\b(podia|poderia|podiam)\b.{3,60}\bou\b/i.test(texto) && /\bmas não (os|as) (dois|duas)|apenas um|só um/i.test(texto)) add('N10', 'dilema_aberto', 0.7, 'ou… ou, não os dois');
  if (/\b(restavam|restava|só havia|havia apenas|apenas duas|apenas dois)\b.{0,40}\b(opções|caminhos|saídas|escolhas|alternativas)/i.test(texto)) add('N6', 'delimitacao', 0.76, 'opções contadas');
  if (RX.sel.test(texto)) {
    const ja = c.get('N6');
    if (ja) { ja.score = Math.min(1, ja.score + 0.15); ja.pistas.push('em vez de / deixando'); }
    else add('N6', 'escolha', 0.55, 'em vez de / deixando');
  }
  if (RX.rev.test(texto)) {
    const ja = c.get('N5');
    if (ja) { ja.score = Math.min(1, ja.score + 0.15); ja.pistas.push('percebeu que / descobriu que'); }
    else add('N5', 'descoberta', 0.62, 'percebeu que / soube que');
  }
  if (RX.desm.test(texto)) add('N5', 'desmistificacao', 0.66, 'na verdade / não passava de');
  if (RX.ofu.test(texto)) {
    const ja = c.get('N9');
    if (ja) ja.score = Math.min(1, ja.score + 0.2);
    else add('N9', /lembr/.test(low) ? 'esquecimento' : /apag/.test(low) ? 'apagamento' : 'ruido', 0.58, 'perda de clareza');
  }
  // v1.1 · papéis pelo contexto
  if (/^\s*(um|uma|uns|umas|alguém)\s/i.test(texto) && u(/\b(chegou|chegaram|entrou|entraram|apareceu|apareceram|surgiu|surgiram|irrompeu|invadiu|invadiram|adentrou|veio|vieram|bateu à porta)\b/i).test(texto)) add('N2', 'intrusao', 0.72, 'alguém de fora chega');
  if (!RX.bif.test(texto) && u(/\b(abriu|abriram|abriu-se|se abriu|se abriram|destrancou|destrancaram|liberou|cedeu passagem|deu passagem)\b/i).test(texto) && RX.barreira.test(texto) && (RX.fim.test(texto) || u(/\b(para (ele|ela|eles|elas|nós|todos)|livre|caminho|passagem|saída)\b/i).test(texto))) add('N2', 'oportunidade', 0.72, 'caminho que se abre');
  if (u(/\b(empat|nenhum dos dois|impasse|sem vencedor|ninguém venceu|nem um nem outro)/i).test(texto)) add('N7', 'impasse', 0.8, 'ninguém vence');
  if (u(/\b(assinaram|assinou|selaram|selou|firmaram|firmou|fizeram as pazes|apertaram as mãos)\b/i).test(texto) && u(/\b(tratado|acordo|paz|pacto|trégua|aliança|contrato|mãos)\b/i).test(texto)) add('N7', 'acordo', 0.76, 'acordo firmado');
  if (u(/\b(como recompensa|em recompensa|como prêmio|em troca|recompensou|premiou)\b/i).test(texto)) add('N8', 'recompensa', 0.76, 'recompensa');
  if (u(/\b(de propósito|propositalmente|falsificad|forjad|adulterad|era falso|era falsa)/i).test(texto)) add('N9', 'mentira', 0.62, 'falsidade deliberada');
  if (f.tipo === 'dialogo' && u(/\b(fui eu|era eu|eu (matei|menti|roubei|traí|escondi|fiz isso)|a verdade é|confesso|tenho que (te |lhe )?contar)\b/i).test(texto.slice(0, fimFala))) add('N5', 'segredo', 0.76, 'confissão na fala');
  for (const [re, n, papel, peso, nome] of EXPRESSOES) if (re.test(texto)) add(n, papel, peso, `expressão: ${nome}`);
  if (CONCESSIVA.test(texto) && (/\b(não|nunca|nem)\b/i.test(texto) || RX.falha.test(texto))) add('N4', 'obstaculo', 0.68, 'por mais que… não');
  if (u(/\b(separava|separavam|bloqueava|bloqueavam|isolava|isolavam|barrava|barravam)\b/i).test(texto)) add('N4', 'barramento', 0.66, 'algo se interpõe');
  if (u(/\b(tinha|tinham|tenho|temos|tive) (que|de) \p{L}+r\b|\b(precisava|precisavam|precisava de)\b/i).test(texto) && f.tipo === 'narracao' && !/\?\s*$/.test(texto)) add('N3', 'objetivo', 0.6, 'tinha que / precisava');
  if (f.tipo === 'dialogo' && u(/\b(é você|foi você|era você|(o|a) (traidor|traidora|culpado|culpada|assassino|assassina) é)\b/i).test(texto.slice(0, fimFala))) add('N5', 'identificacao', 0.7, 'acusação na fala');
  nominais(texto, toks, add);
  const semVerboForte = ![...c.values()].some((x) => x.n !== 'N1' && x.score >= 0.5);
  if (RX.est.test(texto)) add('N1', 'referencia', 0.66, 'havia / existia / vivia');
  if (RX.ident.test(texto)) add('N1', 'identidade', 0.62, 'chamava-se / era conhecido');
  if (/^\s*[\p{Lu}][\p{L}'-]*(\s+[\p{Lu}][\p{L}'-]*)?\s+(era|é|eram|são)\s+(o|a|os|as|um|uma)\s/u.test(texto) && semVerboForte) add('N1', 'identidade', 0.56, 'X era o/um…');
  if (RX.habito.test(texto) && semVerboForte) add('N1', 'normalidade', 0.5, 'hábito');
  if (info.relacoes.length && semVerboForte) add('N1', 'vinculo', 0.52, 'relação vigente');
  if (info.regras.length && semVerboForte) add('N1', 'regra', 0.58, 'regra do mundo');
  if (info.estados.length && semVerboForte && RX.copula.test(texto)) add('N1', 'referencia', 0.5, 'estado vigente');
  // v1.3 · leitor por protótipos: só quando as regras não têm certeza
  const maxRegra = Math.max(0, ...[...c.values()].map((x) => x.score));
  if (maxRegra < 0.4 && f.tipo === 'narracao' && f.dominante === 'representar' && !f.funcoes?.interiorizar?.ativo && !vozNarrador && !/\?\s*$/.test(texto) && toks.length >= 3) {
    const L = lerSentido(texto);
    if (L && L.confianca >= 0.4 && L.semelhanca >= SEM_MIN) add(L.n, L.papel, 0.3 + 0.3 * L.confianca, `protótipos (${Math.round(L.confianca * 100)}%): parecida com "${L.vizinhos[0].texto}"`, { prototipo: true });
  }
  if (f.tipo === 'dialogo') {
    const fala = falaPura(f);
    if (u(/\b(vou te|vou lhe|vai pagar|vai se arrepender|se você|se der mais|ou eu|você vai morrer|eu te mato)\b/i).test(fala)) add('N2', 'ameaca', 0.62, 'ameaça na fala');
    else if (u(/\b(prometo|juro)\b/i).test(fala)) add('N3', 'intencao', 0.5, 'promessa na fala');
  }
  return c;
}

const CAUSAL_ANTES = u(/\b(por causa d[oa]s?|devido [àa]s?|após [oa]s?|depois d[oa]s?|em razão d[oa]s?|graças [àa]s?|com [oa]s?)\s*$/i);

function nominais(texto, toks, add) {
  for (let k = 0; k < toks.length; k++) {
    const w = toks[k].t.toLowerCase();
    const nom = NOMES_OPERACAO[w] || NOMES_OPERACAO[w.replace(/s$/, '')];
    if (!nom) continue;
    const ant = (toks[k - 1]?.t || '').toLowerCase();
    if (!DETERMINANTES.has(ant) && !/^(sua|seu|tal|essa|esta|aquela)$/.test(ant)) continue;
    const [n, papel] = nom;
    const antes = texto.slice(0, toks[k].ini);
    if (CAUSAL_ANTES.test(antes)) { add('N8', 'alteracao', 0.62, `por causa d${ant.endsWith('a') ? 'a' : 'o'} ${w}`); continue; }
    const sujeito = toks.slice(0, k).every((x) => DETERMINANTES.has(x.t.toLowerCase()) || /^[\p{Lu}]/u.test(x.t) === false && x.t.length < 4);
    let verbo = null;
    for (let j = k + 1; j < toks.length && j < k + 8; j++) {
      const t = toks[j].t.toLowerCase();
      if (FORMAS_CAUSA.has(t)) { verbo = FORMAS_CAUSA.get(t); break; }
      if (lemasDe(t).length) { verbo = '!'; break; }
      if (tempoDe(t)) { verbo = '?'; break; }
    }
    const mudaTudo = u(/^\s*(de \p{L}+\s+)?(mudou|mudara|abalou|transformou|virou|destruiu|arruinou|acabou com)\b/i).test(texto.slice(toks[k].fim));
    if (sujeito && n === 'N3' && ['levar', 'trazer'].includes(verbo)) { add(n, papel, 0.74, `"${w}" leva a algum lugar`); continue; }
    if (sujeito && verbo && !['?', '!'].includes(verbo)) {
      const pc = verbo === 'custar' ? 'custo' : ['render', 'valer', 'garantir', 'conceder', 'dar'].includes(verbo) ? 'recompensa' : verbo === 'condenar' ? 'punicao' : 'alteracao';
      add('N8', pc, 0.74, `"${w}" causa: ${verbo}`);
    } else add(n, papel, sujeito && mudaTudo ? 0.72 : verbo === '!' ? 0.35 : sujeito ? 0.6 : 0.4, `nome de ação: ${w}`, { lema: w });
  }
}

function viterbi(listas, quebras) {
  const estados = ['∅', ...ORDEM_N];
  const memorias = ['N0', ...ORDEM_N];
  const emissao = (c, s) => {
    if (s === '∅') return Math.log(VAZIO);
    const x = c.get(s);
    return x && x.score >= 0.25 ? Math.log(x.score + 0.02) : -9;
  };
  let V = new Map([['∅|N0', { v: 0, trilha: [] }]]);
  for (let i = 0; i < listas.length; i++) {
    const c = listas[i];
    const nv = new Map();
    for (const [k, { v, trilha }] of V) {
      let mem = k.split('|')[1];
      if (quebras[i]) mem = 'N0';
      for (const s of estados) {
        const e = emissao(c, s);
        if (e < -8) continue;
        const bonus = s === '∅' ? 0 : 0.8 * (TR[mem]?.[s] || 0);
        const m2 = s === '∅' ? mem : s;
        const chave = `${s}|${m2}`;
        const total = v + e + bonus;
        if (!nv.has(chave) || nv.get(chave).v < total) nv.set(chave, { v: total, trilha: [...trilha, s] });
      }
    }
    // poda para manter o custo baixo em textos longos
    V = new Map([...nv].sort((a, b) => b[1].v - a[1].v).slice(0, 40));
  }
  const melhor = [...V.values()].sort((a, b) => b.v - a.v)[0];
  return melhor ? melhor.trilha : listas.map(() => '∅');
}

const OBJ_CENARIO = new Map();

const PRIOR_SENT = ['noun.person', 'noun.animal', 'noun.group', 'noun.location', 'noun.artifact', 'noun.object', 'noun.substance', 'noun.food', 'noun.plant', 'noun.body'];

const NAO_NOME = new Set('Garoto Fique Pode Fala Lembre Cuidado Mesmo Todo Engraçado Imagina Vai Respira Pensa Escute Atenção Muito Tá Hum Sério Valeu Obrigado Perdão Jovem Desde Ninguém Acontece Eu Postura Errar Força Nada Passo Relaxa Tenta Isso Quanto Quem Por Precisa Impressionante Alguém Venha Seria Toda Há Os Não Escuta Olha Havia Dava Veja Espera Calma Relaxa Que Quantos Quantas Qual Quem Desde Até Talvez Confesso Fala Vai Vou Bora Mano Foi Era Sem Rápido Devagar Obrigado Sim Não Ah Oh Ei Hm Droga Tchau Ele Ela Eles Elas Mas E Então Depois Quando Se Não Já Ainda Talvez Nunca Sempre Aquele Aquela Isso Aquilo Este Esta Esse Essa Por Para Com Sem Em No Na Nos Nas Um Uma O A Os As De Do Da Ao À Eu Tu Você Nós Vós Vocês Meu Minha Seu Sua Naquela Naquele Nesse Nessa Neste Nesta Enquanto Como Onde Porque Pois Logo Assim Ninguém Alguém Tudo Nada Cada Todo Toda Todos Todas Agora Hoje Ontem Amanhã Sim Lá Aqui Ali Mais Muito Pouco'.split(' '));

const RELACIONAIS = new Set('frente lado meio fundo cima baixo volta redor centro beira perto longe direita esquerda costas vez tempo jeito modo forma maneira parte resto'.split(' '));

const NOMES_NO_MEIO = new Set();

const dentroDeItalico = (t, pos) => { const a = t.slice(0, pos).split('*').length - 1; return a % 2 === 1; };

const tipoLexical = (w) => {
  if (RELACIONAIS.has(w)) return null;
  const sing = w.replace(/(ões|ães)$/, 'ão').replace(/s$/, '');
  if (OBJ_CENARIO.has(w)) return { lema: w, o: OBJ_CENARIO.get(w) };
  if (OBJ_CENARIO.has(sing)) return { lema: sing, o: OBJ_CENARIO.get(sing) };
  if (!lexicoCarregado()) return null;
  const a = analisarPalavra(w);
  if (!a || !/substantivo/.test(a.classe || '')) return null;
  const X = (relacoesCarregadas() && relacoesDe(a.lema)?.X) || [a.sentido];
  if (!PRIOR_SENT.includes(a.sentido) && a.sentido !== 'noun.communication') return null; // o sentido principal tem de ser concreto
  if (X.includes('noun.communication') && X.some((x) => ['noun.artifact', 'noun.substance', 'noun.object'].includes(x))) return { lema: a.lema, o: 'O.E7' };
  const sent = PRIOR_SENT.includes(a.sentido) ? a.sentido : null;
  if (!sent) return null;
  let o = SENTIDO_PARA_O[sent];
  if (o === 'O.E5' && (a.mundo === 'grupo.instituicao' || OBJ_CENARIO.get(a.lema) === 'O.E6')) o = 'O.E6';
  return { lema: a.lema, o };
};

function mencoesLexicais(f, menc) {
  if (f.tipo === 'quebra' || f.tipo === 'titulo') return [];
  const out = [];
  const ocupado = (ini, fim) => menc.some((m) => m.ini < fim && m.fim > ini) || out.some((m) => m.ini < fim && m.fim > ini);
  const toks = tokens(f.texto);
  for (let k = 0; k < toks.length; k++) {
    const tk = toks[k];
    const ini = f.inicio + tk.ini, fim = f.inicio + tk.fim;
    if (ocupado(ini, fim)) continue;
    const ant = (toks[k - 1]?.t || '').toLowerCase();
    if (/^[\p{Lu}]/u.test(tk.t) && dentroDeItalico(f.texto, tk.ini)) continue;
    if (/^[\p{Lu}]/u.test(tk.t) && k > 1 && /^d[eoa]s?$/i.test(toks[k - 1].t) && /^[\p{Lu}]/u.test(toks[k - 2].t)) continue; // "Rei das Maldições": parte de um nome
    if (/^[\p{Lu}]/u.test(tk.t) && (k === 0 || /[.!?…—:]\s*$/.test(f.texto.slice(0, tk.ini))) && !NOMES_NO_MEIO.has(tk.t)) {
      const lw = tk.t.toLowerCase();
      if (NAO_NOME.has(tk.t) || /^(\d|um|dois|três|quatro|cinco|seis|sete|oito|nove|dez|vinte|trinta|cem|mil|sessenta|setenta|oitenta|noventa|quarenta|cinquenta)/i.test(lw)) continue;
      if (lexicoCarregado() && analisarPalavra(lw) && !/próprio/.test(analisarPalavra(lw).classe || '')) continue;
      if (lemasDe(lw).length || tempoDe(lw)) continue;
      const prox = toks[k + 1]?.t || '';
      if (!(tempoDe(prox) || lemasDe(prox).length || /^,$/.test(f.texto[tk.fim]))) continue;
    }
    if (/^[\p{Lu}]/u.test(tk.t) && !NAO_NOME.has(tk.t) && (k > 0 || toks.length > 1)) {
      // nome próprio novo: "Haruto", "Mahito", "Sendai"
      let j = k; let nome = tk.t;
      while (toks[j + 1] && (/^[\p{Lu}]/u.test(toks[j + 1].t) || (/^(d[eoa]s?)$/.test(toks[j + 1].t) && toks[j + 2] && /^[\p{Lu}]/u.test(toks[j + 2].t)))) { j++; nome += ' ' + toks[j].t; }
      if (k === 0 && !toks[1]) continue;
      const depois = toks[j + 1]?.t || '';
      const lugar = /^(em|no|na|para|de|até)$/i.test(ant) && !/(ou|eu|iu|ava|ia)$/.test(depois);
      const lex = lexicoCarregado() ? analisarPalavra(tk.t) : null;
      if (lex && lex.classe && !/nome|próprio|substantivo/.test(lex.classe) && k === 0) continue;
      const cab = tipoLexical(tk.t.toLowerCase());
      const comArt = /^(o|a|os|as|um|uma|do|da|no|na|ao|à|pelo|pela)$/.test(ant);
      const o = lugar || /^lugar/.test(lex?.mundo || '') ? 'O.E4' : comArt && cab ? cab.o : 'O.E1';
      out.push({ nome, categoria: o === 'O.E1' ? 'personagem' : 'lugar', subtipo: 'novo', o, id: 'N:' + nome, ini, fim: f.inicio + toks[j].fim });
      k = j;
      continue;
    }
    if (!DETERMINANTES.has(ant) && !/^(sua|seu|suas|seus|meu|minha|tal|cada|velho|velha|antigo|antiga|grande)$/.test(ant)) continue;
    const w = tk.t.toLowerCase();
    if (NOMES_OPERACAO[w] || w.length < 3) continue;
    const t = tipoLexical(w);
    if (!t) continue;
    out.push({ nome: t.lema, categoria: 'lexico', subtipo: null, o: t.o, id: 'L:' + t.lema, ini, fim });
  }
  return out;
}

function sujeitoTexto(texto) {
  let t = texto.replace(/^\s*[^,]{1,25},\s*/, (m) => (/^\s*(por isso|então|depois|assim|naquela|naquele|com isso|logo|portanto|em seguida|mais tarde)/i.test(m) ? '' : m));
  const m = t.match(/^\s*(?:(?:[OoAa]s?|[Uu]ma?|[Aa]quel[ea]|[Ee]st[ea]|[Ee]ss[ea])\s+)?([\p{L}'-]+(?:\s+(?:d[eoa]s?)\s+[\p{L}'-]+|\s+[\p{Lu}][\p{L}'-]*)*)/u);
  if (!m) return null;
  const w = m[1].trim();
  if (/^(ele|ela|eles|elas|não|nunca|então|depois|naquela|naquele|quando|mas|e|se|já|desde|até|quantos|quantas|que|qual|quem|onde|como|três|dois|duas|um|uma|mil|cem|horas|dias|anos|ninguém|alguém|nada|tudo|talvez|sem|por|para|com|em|de|ao|à)$/i.test(w.split(/\s/)[0])) return null;
  return w.split(/\s+/).slice(0, 5).join(' ');
}

function estadosDa(f, menc) {
  const out = [];
  const toks = tokens(f.texto);
  for (const [cod, raizes] of Object.entries(ESTADOS_TIPO)) {
    const rs = raizes.split(' ');
    for (const tk of toks) {
      const w = tk.t.toLowerCase();
      if (rs.some((r) => (r.length <= 4 ? w === r || w === r + 's' || w === r + 'a' || w === r + 'o' || w === r + 'as' || w === r + 'os' : w.startsWith(r)))) {
        if (cod !== 'O.S2' && !RX.copula.test(f.texto) && !/\b(ficou|ficaram|tornou-se|caiu|jazia|mantinha-se|parecia|pareciam|estava|estavam)\b/i.test(f.texto)) continue;
        const portador = menc.filter((m) => m.ini - f.inicio <= tk.ini).slice(-1)[0] || null;
        const nome = portador ? portador.nome : sujeitoTexto(f.texto) || menc[0]?.nome || null;
        out.push({ codigo: cod, valor: w, portador: nome, portadorId: portador ? portador.id : null });
        break;
      }
    }
  }
  return out;
}

function relacoesDa(f, menc) {
  const out = [];
  const ap = f.texto.match(/([\p{Lu}][\p{L}'-]+(?:\s[\p{Lu}][\p{L}'-]+)?),\s+(?:o|a)\s+([^,.;]{3,45}),/u);
  if (ap) out.push({ codigo: 'O.R1', marca: 'aposto', a: ap[1], b: ap[2].trim(), aId: null, bId: null });
  const tem = RX_LIG.test(f.texto) || /\b(pertenc|comand|lider|obedec|represent|simboliz|signific|possu|ligava|ligavam|conectava|jurisdi)/i.test(f.texto);
  if (!tem) return out;
  for (const [cod, re] of PADROES_RELACAO) {
    const m = u(re).exec(f.texto);
    if (!m) continue;
    if (cod === 'O.R8' && menc.length < 2 && !/separad|entre/i.test(m[0])) continue;
    const a = menc[0] || null;
    const b = menc.find((x) => x.nome !== a?.nome) || null;
    const aNome = a?.nome || sujeitoTexto(f.texto);
    if (!aNome) continue;
    out.push({ codigo: cod, marca: m[0], a: aNome, b: b?.nome || null, aId: a?.id || null, bId: b?.id || null });
  }
  return out;
}

function regrasDa(f) {
  const out = [];
  if (f.tipo === 'quebra' || f.tipo === 'titulo') return out;
  for (const [cod, re] of PADROES_REGRA) {
    const m = u(re).exec(f.texto);
    if (!m) continue;
    if (f.tipo === 'dialogo' && cod !== 'O.G6') continue;
    out.push({ codigo: cod, marca: m[0] });
  }
  return out;
}

function discursoDa(f, sits, contexto) {
  const fn = f.funcoes || {};
  const out = { ativas: [] };
  for (const nome of Object.keys(FUNCAO_PARA_D)) {
    const x = fn[nome];
    if (!x || !x.ativo) continue;
    const sub = (x.subsubtipo && SUBTIPO_PARA_D[`${nome}.${x.subtipo}.${x.subsubtipo}`]) || SUBTIPO_PARA_D[`${nome}.${x.subtipo}`] || null;
    out.ativas.push({ funcao: nome, d: FUNCAO_PARA_D[nome], sub });
  }
  const rep = fn.representar || {};
  const fala = f.tipo === 'dialogo' || (rep.ativo && ['fala_direta', 'fala_relatada', 'fala_livre'].includes(rep.subtipo));
  let d = FUNCAO_PARA_D[f.dominante] || 'D1';
  let sub = null;
  let dominante = f.dominante;
  // D7 e D8 controlam o acesso e o ritmo; só ficam à frente quando a frase não traz conteúdo
  if ((d === 'D7' || d === 'D8') && f.tipo === 'narracao') {
    const cont = Object.keys(FUNCAO_PARA_D).filter((n) => !['focalizar', 'estruturar'].includes(n) && fn[n]?.ativo).sort((a, b) => fn[b].score - fn[a].score)[0];
    if (cont) { dominante = cont; d = FUNCAO_PARA_D[cont]; }
    else if (sits.some((s) => ['ACA', 'EVE', 'PRO'].includes(s.tipo))) { dominante = 'representar'; d = 'D1'; }
    out.controle = FUNCAO_PARA_D[f.dominante];
  }
  if (fala) {
    d = 'D5';
    if (f.tipo === 'dialogo') {
      const t = falaPura(f);
      sub = atoDeFala(t);
      const verboFala = (f.texto.match(/[—–]\s*(\p{L}+)\s+[\p{Lu}]/u) || [])[1] || '';
      if (/^(ordenou|mandou|exigiu|implorou|suplicou|pediu)$/.test(verboFala)) sub = 'D5.3';
      else if (/^(perguntou|indagou)$/.test(verboFala)) sub = 'D5.2';
      else if (/^(prometeu|jurou|ameaçou)$/.test(verboFala)) sub = 'D5.4';
      else if (/^(agradeceu|desculpou-se|xingou|praguejou)$/.test(verboFala)) sub = 'D5.5';
      out.modo = 'direto';
      out.fala = t;
    } else {
      sub = atoRelatado(f.texto);
      out.modo = rep.subtipo === 'fala_livre' ? 'indireto livre' : 'indireto';
    }
    out.enunciador = contexto.falante || null;
  } else if (/\b(conversaram|discutiram|falaram|negociaram|trocaram palavras)\b/i.test(f.texto) && !fn.interiorizar?.ativo) {
    d = 'D5'; sub = 'D5.1'; out.modo = 'narrativizado';
  } else {
    const ativ = out.ativas.find((a) => a.d === d && dominante === a.funcao);
    sub = ativ?.sub || null;
    if (d === 'D1') {
      const tipos = new Set(sits.filter((s) => !s.relatado).map((s) => s.tipo));
      const muda = sits.some((s) => s.muda);
      sub = tipos.has('PRO') ? 'D1.5' : muda && tipos.has('EVE') ? 'D1.4' : tipos.has('ACA') ? 'D1.2' : tipos.has('EVE') ? 'D1.1' : tipos.has('EST') ? 'D1.3' : sub || 'D1.2';
    }
    if (d === 'D3') {
      if (u(/\b(porque|pois|já que|uma vez que|visto que|por causa d)/i).test(f.texto)) sub = 'D3.4a';
      else if (u(/\b(é preciso|era preciso|deve-se|devia-se|basta|primeiro,|para isso)/i).test(f.texto)) sub = 'D3.4b';
      else if (u(/^\s*(se|caso)\b|\b(a menos que|desde que|contanto que)\b/i).test(f.texto)) sub = 'D3.4c';
      else if (u(/\b(para que|a fim de que|com o objetivo de)\b/i).test(f.texto)) sub = 'D3.4d';
      else sub = sub || 'D3.1';
    }
    if (d === 'D4') {
      if (!sub) sub = 'D4.2';
      if (u(/\b(planejou|planejava|traçou um plano|calculou|primeiro .{2,40} depois)\b/i).test(f.texto)) sub = 'D4.10';
      else if (u(/\b(pretendia|tinha a intenção|tencionava|estava decidid[oa] a|ia +\p{L}+r)\b/i).test(f.texto) && sub === 'D4.7') sub = 'D4.8';
      if (fn.focalizar?.ativo && fn.focalizar.subtipo === 'percepcao' && !fn.interiorizar?.subtipo) sub = 'D4.1';
    }
    if (d === 'D6' && !sub) sub = dominante === 'enunciar' ? 'D6.5' : 'D6.1';
    if (d === 'D2' && !sub) sub = 'D2.5';
    if (d === 'D7' && !sub) sub = 'D7.1';
    if (d === 'D8' && !sub) sub = 'D8.3';
  }
  if (!fala && f.tipo === 'narracao' && ANTES.test(f.texto) && /\b(fora|foram|tinha|tinham|havia|haviam|\p{L}+ara|\p{L}+era|\p{L}+ira)\b/u.test(f.texto) && !fn.interiorizar?.ativo) { d = 'D3'; sub = 'D3.2'; }
  if (f.tipo === 'quebra' || f.tipo === 'titulo') { d = 'D8'; sub = 'D8.3'; }
  out.d = d;
  out.sub = sub;
  out.nome = DISCURSO[d].nome;
  out.subNome = sub ? DISCURSO[d.replace(/\..*/, '')]?.subs[sub] || DISCURSO[sub.slice(0, 2)]?.subs[sub] : null;
  // controladores
  const foc = fn.focalizar || {};
  out.foco = { quem: foc.quem || null, grau: contexto.grau };
  const est = fn.estruturar || {};
  out.tempo = {
    ordem: sits.some((s) => s.ordem === 'antes') || est.subtipo === 'analepse' ? 'analepse' : sits.some((s) => s.ordem === 'depois') || est.subtipo === 'prolepse' ? 'prolepse' : 'cronológica',
    ritmo: est.ativo && est.subtipo === 'elipse' ? 'elipse'
      : rep.subtipo === 'habito' || sits.some((s) => s.habitual) ? 'iterativo'
      : rep.subtipo === 'sumario' || u(/\b(durante (anos|meses|semanas|dias)|anos se passaram|meses depois|com o passar)\b/i).test(f.texto) ? 'sumário'
      : ['D2', 'D3', 'D6'].includes(d) && !sits.some((s) => s.tipo === 'ACA' || s.tipo === 'EVE') ? 'pausa' : 'cena',
  };
  out.distancia = f.tipo === 'dialogo' ? 'mimese (mínima)' : fn.interiorizar?.ativo && fn.interiorizar.modo === 2 ? 'indireto livre (média)' : out.modo === 'indireto' || out.modo === 'narrativizado' || out.tempo.ritmo === 'sumário' ? 'diegese (máxima)' : 'narração (média-alta)';
  if (est.ativo && ['quebra', 'titulo', 'transicao_espaco', 'paralela', 'moldura', 'gancho'].includes(est.subtipo)) out.discursiva = est.subtipo;
  return out;
}

export function contextoDaCena(resultado, i) {
  const cam = resultado.camadas;
  const frases = resultado.frases;
  const cena = cam ? cam.porFrase[i]?.cena : 0;
  const idx = frases.map((_, k) => k).filter((k) => !cam || cam.porFrase[k].cena === cena);
  const ents = new Map();
  for (const k of idx) for (const m of frases[k].entidades || []) {
    const ch = `${m.categoria}|${m.nome}`;
    ents.set(ch, { ...m, n: (ents.get(ch)?.n || 0) + 1, ultima: k });
  }
  const lista = [...ents.values()];
  const seres = lista.filter((e) => e.categoria === 'personagem' || e.categoria === 'criatura').sort((a, b) => b.n - a.n);
  const perto = (cat) => lista.filter((e) => cat.includes(e.categoria)).sort((a, b) => Math.abs(a.ultima - i) - Math.abs(b.ultima - i))[0]?.nome;
  return {
    A: seres[0]?.nome || 'ele',
    B: comArtigo(seres[1]?.nome) || 'o outro',
    L: comArtigo(perto(['lugar'])) || 'o lugar',
    O: comArtigo(perto(['objeto']) || perto(['natureza'])) || 'o objeto',
  };
}

export function sugerirInsercao(resultado, i, chave) {
  const [n] = chave.split('.');
  const ctx = contextoDaCena(resultado, i);
  const modelos = MODELOS_PAPEL[chave] || [];
  const preencher = (s) => contrair(s.replace(/\{([ABLO])\}/g, (_, k) => ctx[k])).replace(/^(—\s)?(.)/, (m) => m.toUpperCase());
  return { chave, n, papel: nomePapel(n, chave.split('.')[1]), primitiva: PRIMITIVAS[n]?.nome, contexto: ctx, frases: modelos.map(preencher) };
}

export function inserirDepois(texto, resultado, i, nova) {
  const f = resultado.frases[i];
  if (!f) return texto + (texto.endsWith('\n') ? '' : ' ') + nova;
  return texto.slice(0, f.fim) + ' ' + nova.trim() + texto.slice(f.fim);
}

export function removerFrase(texto, resultado, i) {
  const f = resultado.frases[i];
  if (!f) return texto;
  let ini = f.inicio;
  let fim = f.fim;
  while (fim < texto.length && texto[fim] === ' ') fim++;
  if (ini > 0 && texto[ini - 1] === ' ' && (fim >= texto.length || texto[fim] === '\n')) ini--;
  return texto.slice(0, ini) + texto.slice(fim);
}



export function transformarSituacao(sit, opcoes = {}) {
  if (!sit || !sit.lema) return [];
  const A = sit.agente || opcoes.agente || 'Ele';
  const alvo = sit.alvo ? ` ${comArtigo(sit.alvo)}` : '';
  const lugar = sit.lugar && sit.lugar !== sit.alvo ? contrair(` em ${comArtigo(sit.lugar)} `).trimEnd() : '';
  const pf = perfeito3(sit.lema);
  const out = [
    { d: 'D1.2', nome: 'Representar · ação', texto: `${cap(A)} ${pf}${alvo}${lugar}.` },
    { d: 'D4.1', nome: 'Interiorizar · percepção', texto: `${cap(A)} sentiu o instante em que ${pf}${alvo}, como se o corpo agisse antes da mente.` },
    { d: 'D4.8', nome: 'Interiorizar · intenção', texto: `${cap(A)} pensou em ${sit.lema}${alvo}${lugar}.` },
    { d: 'D5.4', nome: 'Enunciar · comissivo', texto: `— Vou ${sit.lema}${alvo} — disse ${A}.` },
    { d: 'D5.1', nome: 'Enunciar · assertivo (relato)', texto: `— Eu ${conjugar(sit.lema, 'perfeito', 0) || pf}${alvo}${lugar} — contou ${A}.` },
    { d: 'D3.2', nome: 'Expor · anteceder', texto: `Tempos antes, ${A} já havia ${participio(sit.lema)}${alvo}${lugar}.` },
    { d: 'D8.1', nome: 'Estruturar · sumário', texto: `Durante dias, ${A} voltou a ${sit.lema}${alvo}${lugar}, sempre do mesmo jeito.` },
    { d: 'D2.4', nome: 'Descrever · gesto', texto: `${cap(A)} tinha o porte de quem acabara de ${sit.lema}${alvo}.` },
  ];
  return out.filter((x) => !opcoes.so || opcoes.so.includes(x.d));
}

export function listaDePapeis() {
  const out = [];
  for (const [n, fam] of Object.entries(FAMILIAS)) for (const [k, nome] of Object.entries(fam.papeis)) out.push({ chave: `${n}.${k}`, n, sigla: PRIMITIVAS[n].sigla, familia: fam.nome, nome });
  return out;
}

export { ESTATIVOS, FORMAS, FORMAS_CAUSA, FORMAS_SA, LEMAS, NOMES_NO_MEIO, OBJ_CENARIO, RX, RX_DUR, SER_COMUM, candidatos, cap, concordar, discursoDa, estadoAntes, estadosDa, falanteDe, lemasDe, mencoesLexicais, participio, regrasDa, relacoesDa, semAcento, sujeitoTexto, tokens, viterbi };
