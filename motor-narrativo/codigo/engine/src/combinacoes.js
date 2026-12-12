/**
 * Parte 29 · léxico combinatório: com quem cada palavra se combina.
 *
 * Lê lexico/combinacoes.txt (feito por tools/construir-combinacoes.mjs a partir de treebanks do português
 * do Brasil e da obra de Machado de Assis — só contagens) e responde:
 *  - combinacoesDe(palavra): por relação (sujeito, objeto, com preposição, qualidade, advérbio, ligação, auxiliar…),
 *    com parceiros, frequência, peso (logDice) e o sentido típico do parceiro; ramos por forma (conjugação) e por
 *    classe; o que muda de uma forma para outra; construções (andar + adjetivo, andar + gerúndio…);
 *  - explicarCombinacao(a, b): papel temático, significado, intenção implícita e comportamento no mundo;
 *  - plausibilidade(texto): pares do texto com nota (observado > herdado > desconhecido) e os estranhos;
 *  - sugerir(palavra, relação, {sentido}): melhores parceiros para uma lacuna.
 * Palavra nunca vista herda as combinações típicas do seu sentido (C2) ou da sua classe (C3).
 */
import { analisarPalavra, lexicoCarregado, SENTIDOS_PT } from './lexico-grande.js';

let CB = null, CS = null, CC = null, INFO = null;
export const combinacoesCarregadas = () => !!CB;
export const estatisticasCombinacoes = () => INFO;
export function descarregarCombinacoes() { CB = CS = CC = INFO = null; }

const CLASSE = { V: 'verbo', N: 'substantivo', A: 'adjetivo', R: 'advérbio', P: 'nome próprio', D: 'artigo/determinante', S: 'preposição', O: 'pronome', U: 'número', C: 'conjunção' };
const FUNC = {};
const fx = (c, ws) => { for (const w of ws.split(' ')) FUNC[w] = c; };
fx('D', 'o a os as um uma uns umas'); fx('S', 'ante após até com contra de desde em entre para perante por sem sob sobre trás');
fx('O', 'eu tu ele ela nós eles elas me te se lhe lhes nos mim ti si você vocês isso isto aquilo esse essa este esta aquele aquela meu minha seu sua nosso nossa quem algo alguém ninguém nada tudo');
fx('C', 'e ou mas porém contudo que porque pois quando enquanto embora nem portanto');
fx('U', 'dois duas três quatro cinco seis sete oito nove dez cem mil');
const CONTR = { pelo: 'por', pela: 'por', pelos: 'por', pelas: 'por', no: 'em', na: 'em', nos: 'em', nas: 'em', do: 'de', da: 'de', dos: 'de', das: 'de', ao: 'a', aos: 'a', 'à': 'a', 'às': 'a', num: 'em', numa: 'em', dum: 'de', duma: 'de', pro: 'para', pra: 'para' };

/** Lê o arquivo de combinações. */
export function carregarCombinacoes(texto) {
  CB = new Map(); CS = new Map(); CC = new Map(); INFO = {};
  let atual = null, alvo = CB;
  for (const linha of texto.split('\n')) {
    if (!linha) continue;
    if (linha[0] === '#') { const [k, ...v] = linha.slice(1).split(' '); INFO[k] = isNaN(+v[0]) ? v.join(' ') : +v[0]; continue; }
    const c = linha.split('\t');
    if (c[0] === 'L') { atual = { lema: c[1], cls: c[2], total: +c[3], sentido: c[4] || null, rel: new Map(), forma: new Map() }; CB.set(c[1] + '\t' + c[2], atual); (CC.get(c[1]) || CC.set(c[1], []).get(c[1])).push(c[2]); continue; }
    if (c[0] === 'S') { atual = { lema: null, cls: c[2], sentido: c[1], total: 0, rel: new Map(), forma: new Map() }; CS.set(c[1] + '\t' + c[2], atual); continue; }
    if (!atual) continue;
    if (c[0] === 'R') {
      const itens = (c[3] || '').split(' ').filter(Boolean).map((x) => { const [b, bc, n, ld, src] = x.split('/'); return { b, bc, n: +n, ld: +ld, src }; });
      const sents = (c[4] || '').split(' ').filter(Boolean).map((x) => { const i = x.lastIndexOf(':'); return [x.slice(0, i), +x.slice(i + 1)]; });
      atual.rel.set(c[1], { tot: +c[2], itens, sents }); if (!atual.lema) atual.total += +c[2];
    } else if (c[0] === 'F') {
      const m = new Map();
      for (const parte of c.slice(2)) { const [rel, tot, lista] = parte.split('='); m.set(rel, { tot: +tot, itens: (lista || '').split(' ').filter(Boolean).map((x) => { const [b, bc, n] = x.split('/'); return { b, bc, n: +n }; }) }); }
      atual.forma.set(c[1], m);
    }
  }
  return { lemas: CB.size, sentidos: CS.size, ...INFO };
}

// ───────── nomes legíveis, papéis temáticos, significados ─────────
const NOME_REL = {
  sujeito: 'quem faz (sujeito)', 'sujeito (passiva)': 'quem sofre (sujeito da passiva)', objeto: 'o que recebe a ação (objeto)', 'objeto indireto': 'a quem se destina (objeto indireto)',
  qualidade: 'qualidade (adjetivo junto)', 'advérbio': 'advérbio (como, quando, onde, quanto)', predicativo: 'estado atribuído (predicativo)', 'verbo complemento': 'verbo que completa',
  'liga a': 'liga a um estado (verbo de ligação + adjetivo)', 'auxiliar de': 'auxiliar de outro verbo (perífrase)', 'tem auxiliar': 'verbo auxiliar que o acompanha', 'número': 'número', rege: 'nome que a preposição introduz',
  'é sujeito de': 'é sujeito do verbo', 'é objeto de': 'é objeto do verbo', 'é objeto indireto de': 'é objeto indireto do verbo', qualifica: 'nome que qualifica', modifica: 'palavra que modifica', 'é predicativo de': 'estado de quem',
  'é complemento de': 'completa o verbo', 'ligado por': 'verbo de ligação que o liga', 'regido por': 'preposição que o introduz', coordenação: 'coordenado com (e, ou)', conjunção: 'conjunção que introduz', introduz: 'oração que introduz', adjunto: 'adjunto sem preposição',
};
export const nomeRelacao = (r) => (r.startsWith('prep:') ? `com a preposição "${r.slice(5)}"` : r.startsWith('complemento de (') ? `completa uma palavra com "${r.slice(16, -1)}"` : NOME_REL[r] || r);
const ANIMADO = new Set(['noun.person', 'noun.animal', 'nome próprio', 'O', 'noun.group']);
const LUGAR = new Set(['noun.location']);
const ADV_T = { tempo: 'sempre já ontem hoje amanhã nunca antes depois logo cedo tarde agora outrora ainda', lugar: 'aqui ali aí lá atrás adiante fora dentro longe perto acima abaixo', intensidade: 'muito pouco tão mais menos bastante demais quase' };
const papelAdv = (b) => { for (const [k, ws] of Object.entries(ADV_T)) if (ws.split(' ').includes(b)) return k; return /mente$/.test(b) ? 'modo' : 'modo'; };
const AUX_G = { estar: 'ação em curso', andar: 'ação repetida ou habitual nos últimos tempos', ir: 'progressão gradual', vir: 'progressão que chega até agora', ficar: 'ação que dura', continuar: 'persistência', viver: 'hábito constante', seguir: 'continuação' };

/** Papel temático do parceiro B na relação, pelo sentido de B (e de A, quando ajuda). */
export function papelTematico(rel, sB, sA = null, b = '') {
  const s = sB || '';
  if (rel === 'sujeito') return ANIMADO.has(s) ? 'agente' : 'causa ou tema';
  if (rel === 'sujeito (passiva)') return 'paciente';
  if (rel === 'objeto') return s === 'noun.person' ? 'paciente (pessoa)' : 'paciente ou tema';
  if (rel === 'objeto indireto') return 'destinatário';
  if (rel === 'qualidade' || rel === 'liga a' || rel === 'predicativo') return 'qualidade ou estado';
  if (rel === 'advérbio') return papelAdv(b);
  if (rel === 'auxiliar de') return 'perífrase';
  if (!rel.startsWith('prep:')) return null;
  const p = rel.slice(5);
  const mov = sA === 'verb.motion';
  if (p === 'por') return LUGAR.has(s) ? 'trajeto' : s === 'noun.time' ? 'duração' : ANIMADO.has(s) ? 'agente ou favor' : 'causa ou meio';
  if (p === 'com') return ANIMADO.has(s) ? 'companhia' : s === 'noun.artifact' ? 'instrumento' : ['noun.feeling', 'noun.attribute', 'noun.cognition'].includes(s) ? 'modo' : 'acompanhamento';
  if (p === 'em') return LUGAR.has(s) || s === 'noun.artifact' ? 'lugar' : s === 'noun.time' ? 'tempo' : 'âmbito';
  if (p === 'de') return mov && s === 'noun.artifact' ? 'meio (transporte)' : LUGAR.has(s) ? 'origem' : s === 'noun.time' ? 'tempo' : ANIMADO.has(s) ? 'posse ou origem' : 'matéria ou assunto';
  if (p === 'para' || p === 'a') return LUGAR.has(s) ? 'destino' : ANIMADO.has(s) ? 'destinatário' : s === 'noun.act' ? 'finalidade' : 'direção';
  return { sem: 'ausência', contra: 'oposição', sobre: 'assunto ou posição', 'até': 'limite', entre: 'posição entre', sob: 'posição abaixo', desde: 'início', ante: 'posição à frente', perante: 'presença' }[p] || 'circunstância';
}
const COMPORTAMENTO = {
  'verb.motion': (papel) => (['destino', 'trajeto', 'origem', 'lugar'].includes(papel) ? 'muda a posição de quem age' : 'quem age se move'),
  'verb.possession': (papel) => (papel === 'destinatário' ? 'muda o dono da coisa' : 'mexe com posse'),
  'verb.contact': () => 'afeta a coisa fisicamente', 'verb.perception': () => 'quem percebe passa a saber', 'verb.communication': (papel) => (papel === 'destinatário' ? 'o destinatário passa a saber' : 'algo é dito'),
  'verb.consumption': () => 'a coisa se gasta', 'verb.creation': () => 'algo passa a existir', 'verb.change': () => 'algo muda de estado', 'verb.emotion': () => 'muda o que alguém sente', 'verb.social': () => 'muda uma relação',
  'verb.competition': () => 'há disputa e um vencedor', 'verb.cognition': () => 'muda o que alguém pensa ou sabe', 'verb.stative': () => 'descreve um estado (nada muda)', 'verb.body': () => 'mexe com o corpo', 'verb.weather': () => 'muda o tempo (clima)',
};
const INTENCAO = (lemaA, rel, papel, b, sA, sB) => {
  if (papel === 'companhia' && sA === 'verb.motion') return 'vínculo ou convivência entre os dois';
  if (b === 'atrás' && sA === 'verb.motion') return 'busca ou perseguição';
  if (rel === 'liga a' && /emotion|feeling/.test(sB || '') ) return 'estado que dura e que os outros notam';
  if (rel === 'liga a' && lemaA === 'andar') return 'estado prolongado, de uns tempos para cá';
  if (rel === 'auxiliar de') return AUX_G[lemaA] || 'perífrase verbal';
  if (papel === 'oposição') return 'hostilidade ou resistência';
  if (papel === 'ausência') return 'falta de algo esperado';
  if (sA === 'verb.perception' && sB === 'noun.person') return 'atenção ou interesse por alguém';
  if (sA === 'verb.communication' && papel === 'destinatário') return 'confiança ou abertura com quem ouve';
  if (papel === 'meio (transporte)') return 'como se desloca';
  if (papel === 'instrumento') return 'com o que se faz';
  return null;
};

// ───────── entrada de uma palavra ─────────
function analisar(palavra) {
  const w = String(palavra || '').toLowerCase().trim();
  if (CONTR[w]) return { lema: CONTR[w], cls: 'S', forma: null, sentido: null };
  if (FUNC[w]) return { lema: w, cls: FUNC[w], forma: null, sentido: null };
  const a = lexicoCarregado() ? analisarPalavra(w) : null;
  const cls = a ? ({ V: 'V', N: 'N', A: 'A', J: 'A', R: 'R', P: 'P' }[a.codigo] || null) : null;
  return { lema: (a?.lema || w).toLowerCase(), cls, forma: a?.codigo === 'V' ? a.traços?.tempo || null : null, sentido: a ? (a.mundo?.startsWith('lugar') ? 'noun.location' : a.mundo?.startsWith('personagem') ? 'noun.person' : a.sentido) : null };
}
const nomeSentido = (s) => (SENTIDOS_PT?.[s] || ({ 'nome próprio': 'nome próprio', O: 'pronome', N: 'substantivo', V: 'verbo', A: 'adjetivo', R: 'advérbio', P: 'nome próprio', D: 'artigo', S: 'preposição', U: 'número', C: 'conjunção' }[s]) || s);

/** Combinações de uma palavra: observadas, ou herdadas pelo sentido ou pela classe. */
export function combinacoesDe(palavra, { relacao = null, forma = null, limite = 12, classe = null } = {}) {
  if (!CB) return null;
  const an = analisar(palavra);
  const classes = CC.get(an.lema) || [];
  const cls = classe || (an.cls && classes.includes(an.cls) ? an.cls : classes[0] || an.cls);
  let e = CB.get(an.lema + '\t' + cls), fonte = 'observada';
  if (!e && an.sentido) { e = CS.get(an.sentido + '\t' + cls); fonte = 'herdada pelo sentido (' + nomeSentido(an.sentido) + ')'; }
  if (!e && cls) { e = [...CS.values()].filter((x) => x.cls === cls).sort((a, b) => b.total - a.total)[0]; fonte = 'herdada pela classe (' + (CLASSE[cls] || cls) + ')'; }
  if (!e) return { palavra, lema: an.lema, classe: CLASSE[cls] || null, fonte: 'desconhecida', relacoes: [] };
  const sA = e.sentido || an.sentido;
  const rels = [...e.rel.entries()].filter(([r]) => !relacao || r === relacao).map(([r, x]) => {
    const parceiros = x.itens.slice(0, limite).map((p) => { const sB = p.bc === 'P' ? 'nome próprio' : analisar(p.b).sentido; const papel = papelTematico(r, sB, sA, p.b); return { palavra: p.b, classe: CLASSE[p.bc] || p.bc, freq: p.n, peso: p.ld, fonte: { u: 'treebanks', m: 'Machado', um: 'os dois', s: 'classe' }[p.src] || p.src, papel }; });
    const papelTipico = x.sents[0] ? papelTematico(r, x.sents[0][0], sA) : null;
    return { relacao: r, nome: nomeRelacao(r), total: x.tot, parceiros, sentidos: x.sents.map(([s, v]) => ({ sentido: s, nome: nomeSentido(s), parte: v })), papel: papelTipico, comportamento: COMPORTAMENTO[sA]?.(papelTipico) || null, intencao: INTENCAO(an.lema, r, papelTipico, x.itens[0]?.b, sA, x.sents[0]?.[0]) };
  });
  // B1/B2 · por forma e o que muda de uma forma para outra
  const porForma = {}; const diferencas = [];
  const tot = [...e.rel.values()].reduce((s, x) => s + x.tot, 0) || 1;
  for (const [f, m] of e.forma) {
    if (forma && f !== forma) continue;
    const tf = [...m.values()].reduce((s, x) => s + x.tot, 0) || 1;
    porForma[f] = [...m.entries()].sort((a, b) => b[1].tot - a[1].tot).map(([r, x]) => ({ relacao: r, nome: nomeRelacao(r), total: x.tot, parceiros: x.itens.map((p) => p.b) }));
    for (const [r, x] of m) { const geral = e.rel.get(r)?.tot || 0; const a1 = x.tot / tf, a0 = geral / tot; if (x.tot >= 3 && a1 > a0 * 1.8 && a1 > 0.08) diferencas.push({ forma: f, relacao: r, nome: nomeRelacao(r), naForma: +(100 * a1).toFixed(0), noGeral: +(100 * a0).toFixed(0) }); }
  }
  diferencas.sort((a, b) => b.naForma / Math.max(1, b.noGeral) - a.naForma / Math.max(1, a.noGeral));
  // M5 · construções
  const construcoes = [];
  const lig = e.rel.get('liga a'); if (lig && lig.tot >= 5) construcoes.push({ padrao: `${an.lema} + adjetivo`, exemplo: `${an.lema} ${lig.itens[0]?.b || ''}`.trim(), significado: an.lema === 'andar' ? 'estado prolongado (andar triste = está triste há um tempo)' : 'atribui um estado' });
  const aux = e.rel.get('auxiliar de'); if (aux && aux.tot >= 3) construcoes.push({ padrao: `${an.lema} + gerúndio`, exemplo: `${an.lema} + ${aux.itens[0]?.b || ''} no gerúndio`, significado: AUX_G[an.lema] || 'perífrase' });
  const outras = classes.filter((c) => c !== cls).map((c) => ({ classe: CLASSE[c] || c, total: CB.get(an.lema + '\t' + c).total, relacoes: [...CB.get(an.lema + '\t' + c).rel.keys()].slice(0, 5).map(nomeRelacao) }));
  const suj = e.rel.get('sujeito'); const anim = suj ? suj.sents.filter(([s]) => ANIMADO.has(s)).reduce((s, [, v]) => s + v, 0) : null;
  return {
    palavra, lema: an.lema, classe: CLASSE[cls] || cls, forma: an.forma, sentido: sA, nomeSentido: sA ? nomeSentido(sA) : null, fonte, total: e.total,
    relacoes: rels.sort((a, b) => b.total - a.total), porForma, diferencas: diferencas.slice(0, 10), construcoes, outrasClasses: outras,
    restricoes: anim != null && suj.tot >= 8 ? [anim >= 0.6 ? `o sujeito costuma ser animado (${Math.round(anim * 100)}%)` : `o sujeito pode ser coisa ou ideia (animado só ${Math.round(anim * 100)}%)`] : [],
  };
}

/** O que significa a combinação de A com B (relação achada nos dados, ou deduzida pelo sentido). */
export function explicarCombinacao(a, b, relacao = null) {
  if (!CB) return null;
  // "andar com" + "irmã": a preposição escrita junto de A decide a relação
  const m = String(a).trim().match(/^(\S+)\s+(\S+)$/); if (m && !relacao) { const p = CONTR[m[2].toLowerCase()] || m[2].toLowerCase(); if (FUNC[p] === 'S' || p === 'a') { a = m[1]; relacao = 'prep:' + p; } }
  const A = combinacoesDe(a, { limite: 40 }); if (!A) return null;
  const bb = analisar(b);
  for (const r of A.relacoes) {
    if (relacao && r.relacao !== relacao) continue;
    const p = r.parceiros.find((x) => x.palavra === bb.lema || x.palavra === String(b).toLowerCase());
    if (p) return { a: A.lema, b: p.palavra, relacao: r.relacao, nome: r.nome, papel: p.papel, comportamento: COMPORTAMENTO[A.sentido]?.(p.papel) || null, intencao: INTENCAO(A.lema, r.relacao, p.papel, p.palavra, A.sentido, bb.sentido), peso: p.peso, freq: p.freq, fonte: A.fonte === 'observada' ? 'observada (' + p.fonte + ')' : A.fonte };
  }
  // sem o par exato: pelo sentido de B nas relações de A
  const cand = A.relacoes.filter((r) => !relacao || r.relacao === relacao).map((r) => ({ r, parte: r.sentidos.find((s) => s.sentido === bb.sentido)?.parte || 0 })).sort((x, y) => y.parte * Math.log(2 + y.r.total) - x.parte * Math.log(2 + x.r.total))[0];
  if (cand && cand.parte > 0) { const papel = papelTematico(cand.r.relacao, bb.sentido, A.sentido, bb.lema); return { a: A.lema, b: bb.lema, relacao: cand.r.relacao, nome: cand.r.nome, papel, comportamento: COMPORTAMENTO[A.sentido]?.(papel) || null, intencao: INTENCAO(A.lema, cand.r.relacao, papel, bb.lema, A.sentido, bb.sentido), peso: null, parteDoSentido: cand.parte, fonte: 'deduzida pelo sentido de "' + bb.lema + '" (' + nomeSentido(bb.sentido) + ')' }; }
  return { a: A.lema, b: bb.lema, relacao: relacao || null, fonte: 'sem registro', papel: null };
}

/** Melhores parceiros de uma palavra numa relação, opcionalmente só de um sentido. */
export function sugerir(palavra, relacao, { sentido = null, limite = 8 } = {}) {
  const A = combinacoesDe(palavra, { relacao, limite: 60 }); if (!A) return [];
  const r = A.relacoes[0]; if (!r) return [];
  return r.parceiros.filter((p) => !sentido || analisar(p.palavra).sentido === sentido).slice(0, limite);
}

// ───────── plausibilidade de um texto ─────────
const tokens = (t) => (String(t).toLowerCase().match(/[a-zà-ÿ]+(?:-[a-zà-ÿ]+)*/g) || []);
/** Pares do texto (verbo + preposição + nome, nome + adjetivo, verbo + advérbio, ligação + adjetivo) com nota. */
export function plausibilidade(texto, { minimoParaJulgar = 120 } = {}) {
  if (!CB) return null;
  const toks = tokens(texto).map((w) => ({ w, ...analisar(w) }));
  const pares = [];
  const julgar = (A, rel, B) => {
    const e = CB.get(A.lema + '\t' + A.cls); let nota = 0.5, fonte = 'desconhecida', papel = null;
    const x = e?.rel.get(rel);
    if (x && x.itens.some((p) => p.b === B.lema)) { nota = 1; fonte = 'observada'; }
    else if (rel === 'qualidade') { nota = x ? 0.6 : 0.5; fonte = x ? 'herdada pela classe' : 'desconhecida'; } // adjetivo quase não tem sentido fino: não se julga estranho
    else if (x) { const parte = x.sents.find(([s]) => s === (B.sentido || B.cls))?.[1] || 0; if (parte >= 0.05) { nota = 0.6 + Math.min(0.3, parte); fonte = 'herdada pelo sentido'; } else {
      // só é estranha se nem a palavra nem a classe de sentido dela costumam ter parceiro desse sentido
      const cl = A.sentido ? CS.get(A.sentido + '\t' + A.cls)?.rel.get(rel) : null; const pc = cl?.sents.find(([s]) => s === (B.sentido || B.cls))?.[1] || 0;
      if (x.tot >= minimoParaJulgar && B.sentido && cl && cl.tot >= 400 && pc < 0.006 && !x.sents.some(([s]) => s === B.cls)) { nota = 0.15; fonte = 'estranha'; } else { nota = pc >= 0.02 ? 0.55 : 0.45; fonte = pc >= 0.02 ? 'herdada pela classe de sentido' : 'pouco comum'; }
    } }
    else if (e && e.total >= minimoParaJulgar * 4 && rel.startsWith('prep:') && B.sentido) { nota = 0.3; fonte = 'preposição rara para esta palavra'; }
    papel = papelTematico(rel, B.sentido, A.sentido, B.lema);
    pares.push({ a: A.w, b: B.w, relacao: rel, nome: nomeRelacao(rel), nota, fonte, papel });
  };
  for (let i = 0; i < toks.length - 1; i++) {
    const a = toks[i], b = toks[i + 1];
    if (a.cls === 'V') {
      let j = i + 1; if (toks[j]?.cls === 'R') j++;
      if (toks[j]?.cls === 'S') { let k = j + 1; while (k < j + 3 && ['D', 'A', 'O'].includes(toks[k]?.cls) && toks[k + 1]?.cls === 'N') k++; if (toks[k]?.cls === 'N') julgar(a, 'prep:' + toks[j].lema, toks[k]); }
      if (b.cls === 'R') julgar(a, 'advérbio', b);
      if (b.cls === 'D' && toks[i + 2]?.cls === 'N' && a.forma !== 'particípio') julgar(a, 'objeto', toks[i + 2]);
    }
    if (a.cls === 'N' && b.cls === 'A' && b.sentido) julgar(a, 'qualidade', b);
  }
  const julgados = pares.filter((p) => p.fonte !== 'desconhecida');
  return { pares, cobertura: pares.length ? +(julgados.length / pares.length).toFixed(2) : null, media: julgados.length ? +(julgados.reduce((s, p) => s + p.nota, 0) / julgados.length).toFixed(2) : null, estranhas: pares.filter((p) => p.nota < 0.35) };
}
