/**
 * Fase 5 · inteligência narrativa (seções 27, 29, 32–35 e 57 da especificação v4).
 *
 * - Diretor de ritmo: mede 14 dimensões de cada capítulo (tensão, suspense, ação, descanso, exposição, mistério,
 *   emoção, revelações, expectativa, frustração, satisfação, resolução, novidade, densidade) e compara com uma
 *   curva-alvo da obra (sobe com oscilações de tentativa e falha). Puxa a escolha do próximo arco para longe do ritmo
 *   uniforme e da repetição do mesmo padrão de conflito e desfecho.
 * - Planejamento hierárquico (HTN): obra → arco (enredo/saga) → capítulo → cena → beat. O capítulo se decompõe por
 *   métodos (o do arco, mais métodos que trocam cenas de enchimento por cenas que o estado pede: tratamento, investigação,
 *   política, respiro) e a ordem das cenas sai de uma busca em feixe (beam search) com restrições de precedência
 *   (ameaça antes da luta, luta antes da cura, proposta antes da decisão…), curva de tensão com clímax no centro do
 *   capítulo e variedade. Quando o mundo muda no meio do capítulo, as cenas que faltam são replanejadas.
 * - Contrato de cena: estado inicial, local, instante, participantes, focalizador, objetivo, conflito, informação
 *   disponível e revelável, transformação pretendida, consequências possíveis, encerramento; ao fim, a transformação
 *   realizada é comparada com a pretendida.
 * - Preparação e pagamento: registro com ID, origem, relevância, condição de recuperação, dependências, resoluções
 *   possíveis, janela flexível e estado; o que vence vira demanda de cena ou, no limite, um reconhecimento no texto.
 * - Mistérios: verdade oculta, pistas verdadeiras, evidências ambíguas, interpretações erradas, envolvidos, quem sabe,
 *   suspeitos e hipóteses do protagonista; a revelação só vale se as pistas vieram antes.
 * - Estado de informação do leitor: o que já foi apresentado, sugerido, ocultado, as pistas, expectativas, perguntas
 *   abertas, revelações e o que precisa de contexto ao voltar.
 *
 * Sem estado de módulo. Os sorteios usam o gerador do diretor da obra (o mesmo que antes embaralhava as cenas).
 */

import { exporEstado, escalarRng, fabricar } from './serializacao.js';
export const DIMENSOES_RITMO = ['tensao', 'suspense', 'acao', 'descanso', 'exposicao', 'misterio', 'emocao', 'revelacao', 'expectativa', 'frustracao', 'satisfacao', 'resolucao', 'novidade', 'densidade'];
// tensão típica de cada tipo de cena e de cada arco (0–1)
export const TENSAO_CENA = { luta: 0.95, ameaca: 0.8, decisao: 0.65, politica: 0.6, segredo: 0.6, contencao: 0.75, investigacao: 0.55, proposta: 0.55, treino: 0.45, percepcao: 0.4, alianca: 0.4, paralela: 0.4, viagem: 0.3, conversa: 0.3, cura: 0.25, interior: 0.2, pausa: 0.1, reino: 0.6, despertar: 0.2 };
// v4.78 · P07-C-02: cenas de sequela (reação ao que aconteceu); as que podem abrir um capítulo sem pedir cena anterior
const SEQUELA = new Set(['interior', 'pausa', 'cura']); const SEQUELA_ABRE = new Set(['interior', 'pausa']);
export const TENSAO_ARCO = { luta: 0.85, dano: 0.95, contencao: 0.8, politica: 0.6, ardil: 0.6, reino: 0.65, investigacao: 0.5, treino: 0.4, aliado: 0.35, conversa: 0.2 };
// precedência: toda cena B do capítulo precisa de uma A antes, se houver A no capítulo
export const PRECEDE = [['ameaca', 'luta'], ['investigacao', 'luta'], ['luta', 'cura'], ['proposta', 'segredo'], ['proposta', 'decisao'], ['segredo', 'decisao'], ['politica', 'decisao'], ['viagem', 'investigacao'], ['viagem', 'alianca']];
const FINAIS = new Set(['interior', 'decisao', 'pausa', 'conversa', 'cura']);
const ENCHIMENTO = ['pausa', 'interior', 'conversa'];
// o que cada tipo de cena pretende transformar (seção 35: nem toda cena precisa de conflito explosivo)
export const TRANSFORMA = { treino: ['estado', 'objetivo'], luta: ['mundo', 'estado', 'objetivo'], investigacao: ['conhecimento', 'objetivo'], percepcao: ['conhecimento'], conversa: ['relacao', 'emocao', 'conhecimento'], pausa: ['emocao', 'relacao'], interior: ['emocao', 'tema'], politica: ['relacao', 'mundo', 'objetivo'], segredo: ['conhecimento', 'relacao'], decisao: ['objetivo', 'expectativa'], cura: ['estado', 'relacao'], viagem: ['mundo', 'expectativa'], alianca: ['relacao', 'objetivo'], proposta: ['relacao', 'expectativa'], ameaca: ['expectativa', 'emocao'], paralela: ['mundo'], contencao: ['mundo', 'objetivo'], reino: ['mundo', 'conhecimento'] };

const t = (tipo) => TENSAO_CENA[tipo] ?? 0.35;

/** Curva-alvo de tensão da obra: sobe da abertura ao fim, com picos a cada 3 capítulos e vale logo depois (tentativa e falha). */
/** A curva antiga (até a v4.62): subida global com ciclo fixo de 4. Fica para comparação e para `ritmoAntigo`. */
export function alvoTensaoAntigo(cap, nCap) {
  const x = nCap > 1 ? (cap - 1) / (nCap - 1) : 0.5;
  const ciclo = [0.0, 0.12, 0.22, -0.18][(cap - 1) % 4];
  return Math.max(0.1, Math.min(0.95, 0.32 + 0.38 * x + ciclo + (x > 0.9 ? 0.15 : 0)));
}
// v4.63 · BUG-033 (seções 61 e 65): ritmo por arco, não por curva global. Os capítulos se agrupam em sequências de 24;
// cada sequência se divide em arcos de 4 a 8 capítulos (tamanho por hash da sequência — O(1) por capítulo, mesmo com
// 100 mil); cada arco sobe até o clímax e desce na resolução, com intensidade própria. Nada cresce uniformemente: só
// o fim da obra (quando o tamanho é conhecido) ganha o reforço do clímax final.
const hashU = (a, b = 0) => { let h = (Math.imul(a + 0x9e3779b9, 0x85ebca6b) ^ Math.imul(b + 0x7f4a7c15, 0xc2b2ae35)) >>> 0; h = Math.imul(h ^ (h >>> 16), 0x45d9f3b) >>> 0; h = Math.imul(h ^ (h >>> 16), 0x45d9f3b) >>> 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const SEQ = 24;
/** Arco do capítulo: { indice, inicio, tamanho, fase (0..1), intensidade }. */
export function arcoDoCapitulo(cap) {
  const b = Math.floor((cap - 1) / SEQ), base = b * SEQ; const tam = []; let soma = 0;
  for (let j = 0; soma < SEQ; j++) { const r = SEQ - soma; const L = r <= 8 ? r : 4 + Math.floor(hashU(b, j) * (Math.min(8, r - 4) - 4 + 1)); tam.push(L); soma += L; } // 4 a 8, e a sobra nunca fica menor que 4
  let ini = base + 1, j = 0; while (cap >= ini + tam[j]) { ini += tam[j]; j++; }
  const L = tam[j]; return { indice: b * 8 + j, inicio: ini, tamanho: L, fase: L > 1 ? (cap - ini) / (L - 1) : 1, intensidade: 0.62 + 0.28 * hashU(b, 100 + j) };
}
/**
 * Tensão-alvo do capítulo. v4.73 · P07-A-02: com `fase` (a do arco que a história está seguindo, vinda do registro de
 * arcos), o alvo sai da fase do ciclo de vida, que só muda por condição narrativa; o teto depende do tamanho do arco
 * (um volume vai mais alto que um subarco). Sem `fase` (começo da obra, nenhum arco aberto, ritmo antigo), os blocos de
 * 4 a 8 capítulos continuam valendo.
 */
export function alvoTensao(cap, nCap, fase = null, peso = 1) {
  if (!Number.isFinite(cap)) cap = 1; if (!Number.isFinite(nCap)) nCap = Math.max(1, cap); if (!Number.isFinite(peso)) peso = 1; /* P15-B-01 */
  if (fase && !Number.isFinite(fase.tensao)) fase = null;
  if (fase && typeof fase.tensao === 'number' && peso > 0) {
    // curva convexa: o meio do arco (desenvolvimento, complicação) fica perto da média da onda e só escalada, crise e
    // clímax sobem de verdade — com a fase linear o alvo ficava acima do texto e o controlador só sabia subir
    const lo = 0.2, hi = fase.nivel === 'volume' ? 0.86 : fase.nivel === 'arco' ? 0.8 : 0.72; const x = nCap > 1 ? (cap - 1) / (nCap - 1) : 0;
    const pf = Math.max(0.1, Math.min(0.95, lo + (hi - lo) * Math.pow(Math.max(0, fase.tensao), 1.6) + (nCap > 8 && x > 0.9 ? 0.12 : 0)));
    return peso >= 1 ? pf : peso * pf + (1 - peso) * alvoTensao(cap, nCap);
  }
  const a = arcoDoCapitulo(cap); const pc = 0.72;
  const f = a.fase <= pc ? Math.pow(a.fase / pc, 1.2) : 1 - ((a.fase - pc) / (1 - pc)) * 0.75; // sobe até o clímax, desce na resolução
  const lo = 0.24; const x = nCap > 1 ? (cap - 1) / (nCap - 1) : 0;
  return Math.max(0.1, Math.min(0.95, lo + (a.intensidade - lo) * f + (nCap > 8 && x > 0.9 ? 0.12 : 0)));
}

/** Pontua uma sequência de cenas (quanto maior, melhor). Usada inteira e por prefixo na busca em feixe. */
export function pontuarSequencia(seq, { central = null, n = seq.length, restantes = [], cap1 = false } = {}) {
  let s = 0; const motivos = [];
  // restrições duras: precedência e posição
  for (let k = 0; k < seq.length; k++) {
    for (const [a, b] of PRECEDE) if (seq[k] === b) { const temA = seq.includes(a) || restantes.includes(a); if (temA && !seq.slice(0, k).includes(a)) { s -= 100; motivos.push(`${b} antes de ${a}`); } }
  }
  if (seq.length === n) {
    if (!FINAIS.has(seq[n - 1])) { s -= 3; motivos.push('fim sem respiro'); }
    const iv = seq.indexOf('viagem'); if (iv > 0) s -= 0.8 * iv;
    const id = seq.indexOf('decisao'); if (id >= 0 && id < n * 0.55) { s -= 4; motivos.push('decisão cedo demais'); }
    if (!cap1 && seq[0] === 'interior') s -= 1;
  }
  // clímax: a primeira cena central fica entre 45% e 85% do capítulo
  const pc = central ? seq.indexOf(central) : -1; const pico = pc >= 0 ? pc / Math.max(1, n - 1) : 0.65;
  if (pc >= 0 && (pico < 0.4 || pico > 0.9)) { s -= 3; motivos.push('clímax fora do lugar'); }
  // curva de tensão do capítulo: sobe até o clímax e desce
  for (let k = 0; k < seq.length; k++) {
    const x = k / Math.max(1, n - 1); const alvo = x <= pico ? 0.25 + 0.65 * (x / Math.max(0.01, pico)) : 0.9 - 0.6 * ((x - pico) / Math.max(0.01, 1 - pico));
    s -= 1.2 * Math.abs(t(seq[k]) - alvo);
    if (k && seq[k] === seq[k - 1]) s -= 1.2;
    if (k && t(seq[k]) > 0.74 && t(seq[k - 1]) > 0.74) s -= 0.8;
  }
  return { s: +s.toFixed(3), motivos };
}

/** Busca em feixe sobre a ordem de um multiconjunto de cenas. */
export function buscarOrdem(multiset, { central = null, largura = 6, rnd = Math.random, cap1 = false, ruido = 0.04 } = {}) {
  const n = multiset.length; let feixe = [{ seq: [], resto: [...multiset], s: 0 }]; let examinados = 0;
  for (let k = 0; k < n; k++) {
    const prox = [];
    for (const b of feixe) for (const tipo of [...new Set(b.resto)].sort()) {
      const resto = [...b.resto]; resto.splice(resto.indexOf(tipo), 1); const seq = [...b.seq, tipo];
      const { s } = pontuarSequencia(seq, { central, n, restantes: resto, cap1 }); examinados++;
      prox.push({ seq, resto, s: s + (rnd() - 0.5) * ruido });
    }
    prox.sort((a, b) => b.s - a.s); feixe = prox.slice(0, largura);
  }
  const fim = feixe.map((b) => ({ seq: b.seq, ...pontuarSequencia(b.seq, { central, n, cap1 }) })).sort((a, b) => b.s - a.s);
  return { melhor: fim[0], alternativas: fim.slice(1, 3), examinados };
}

/**
 * v4.86 · P07-F-02 (seção 70): alternativas de resolução por tipo de preparação. Os caminhos bons ficam com a recuperação
 * (dominar a técnica, voltar à cena, cumprir a promessa...). Aqui ficam o adiamento (`adiavel`: a janela pode ser prorrogada
 * uma vez) e o fechamento, o estado com que a preparação sai quando a janela passa sem pagamento — nunca em silêncio.
 */
export const ALTERNATIVAS_PREP = {
  habilidade: { caminhos: ['paga'], adiavel: true, fechamento: 'adiada para depois' },
  personagem: { caminhos: ['retornou', 'reconhecida'], adiavel: false, fechamento: 'despedida' },
  promessa: { caminhos: ['cumprida', 'quebrada'], adiavel: true, fechamento: 'quebrada' },
  pista: { caminhos: ['paga'], adiavel: true, fechamento: 'arquivada' },
  segredo: { caminhos: ['revelada'], adiavel: true, fechamento: 'mantida' },
  profecia: { caminhos: ['paga'], adiavel: true, fechamento: 'adiada para depois' },
  padrao: { caminhos: ['paga'], adiavel: false, fechamento: 'abandonada' },
};

export function criarNarrativa({ nCap, rnd, genero = 'realista', largura = 6, ritmoAntigo = false, forcaRitmo = 3, faseDoCapitulo = null, pesoFase = 1, controleDiretor = null, partes = {}, semAlternativasPrep = false } = {}) {
  const faseDe = (cap) => (faseDoCapitulo ? faseDoCapitulo(cap) : null); // v4.73 · P07-A-02
  const CTL = { ema: null, descanso: null, decisoes: [] }; // v4.63: estado do controlador de ritmo (vai no checkpoint)
  const FABRICAS = { niSemImplicacao: () => () => ({}), niVies: (quer, pad, peso = 3) => (tipo) => {
      const ta = TENSAO_ARCO[tipo] ?? 0.4; let b = -peso * Math.abs(ta - quer);
      if (pad.length === 2 && pad[0] === pad[1] && pad[0].startsWith(tipo + ':')) b -= 1.5;
      return +b.toFixed(3);
    },
    // v4.77 · P07-C-01: o mesmo viés, mas com a tensão que cada tipo de capítulo PRODUZ nesta obra (modelo aprendido)
    niViesModelo: (quer, pad, peso, tab, recentes = []) => (tipo) => {
      const ta = tab[tipo] ?? 0.3 + 0.55 * (TENSAO_ARCO[tipo] ?? 0.4); let b = -peso * Math.abs(ta - quer);
      if (pad.length === 2 && pad[0] === pad[1] && pad[0].startsWith(tipo + ':')) b -= 1.5;
      b -= 0.5 * recentes.filter((x) => x === tipo).length; // v4.78 · P07-C-02: memória dos tipos usados nos últimos capítulos
      return +b.toFixed(3);
    } };
  const ritmo = []; // medidas por capítulo (v4.12 · BUG-031: com janela, ficam as 60 últimas; RT acumula a obra inteira)
  const RT = { n: 0, somaT: 0, somaT2: 0, somaDist: 0, repetidos: 0 };
  const planos = []; const replanejamentos = []; const contratos = []; const preps = new Map(); const misterios = []; let prepSeq = 0;
  const fechamentos = []; const RES = { porTipo: {}, recentes: [], prorrogadas: 0, narrados: 0, semNarracao: 0, abertasNoFim: 0 }; // v4.86 · P07-F-02
  const leitor = { apresentados: new Set(), sugeridos: [], ocultados: new Set(), pistas: [], expectativas: new Set(), perguntas: new Set(), revelacoes: [], contextualizados: 0, ultimoVisto: new Map() };
  const demandas = []; // { tipo: cena pedida, motivo, ate: cap, outro? }

  // ───────── diretor de ritmo ─────────
  function medir(capObj, { eventos = [], questoesAbertas = 0, questoesFechadas = 0, novos = 0 } = {}) {
    const F = (capObj.frases || []).filter((f) => f.tipo !== 'quebra'); const n = Math.max(1, F.length);
    const conta = (fn) => F.filter(fn).length / n; const evt = (tp) => eventos.filter((e) => e.tipo === tp);
    const res = evt('resolver_cena').map((e) => e.papeis?.resultado);
    const plano = capObj.plano || [];
    const v = {
      tensao: +(plano.reduce((a, x) => a + t(x), 0) / Math.max(1, plano.length) * 0.6 + conta((f) => ['obstaculo', 'interferencia', 'aposta', 'pressao'].includes(f.tipo) || f.oposicao) * 4).toFixed(3),
      suspense: +Math.min(1, questoesAbertas / 8).toFixed(3), acao: +conta((f) => f.tipo === 'acao').toFixed(3), descanso: +(plano.filter((x) => ['pausa', 'interior', 'cura'].includes(x)).length / Math.max(1, plano.length)).toFixed(3),
      exposicao: +conta((f) => f.tipo === 'exposicao').toFixed(3), misterio: +Math.min(1, conta((f) => /pista|segredo|mist/.test(f.fonte || '') || f.tipo === 'pista') * 10 + (plano.includes('investigacao') ? 0.3 : 0)).toFixed(3),
      emocao: +conta((f) => f.tipo === 'interior' || f.tipo === 'sentimento' || f.corpo).toFixed(3), revelacao: evt('desmentir').length + capObj.frases.filter((f) => /revela/.test(f.fonte || '')).length,
      expectativa: +conta((f) => f.objetivo || f.tipo === 'pressao' || /prenúncio|promessa/.test(f.fonte || '')).toFixed(3),
      frustracao: res.filter((r) => r === 'nao' || r === 'naoEPior').length / Math.max(1, res.length), satisfacao: res.filter((r) => r === 'sim').length / Math.max(1, res.length),
      resolucao: +Math.min(1, questoesFechadas / 6).toFixed(3), novidade: +Math.min(1, novos / 6).toFixed(3), densidade: +(eventos.filter((e) => e.tipo !== 'iniciar_cena').length / Math.max(1, (capObj.palavras || 1) / 1000)).toFixed(2), /* v4.25: o evento de plano de cena não é acontecimento */
    };
    v.tensao = +Math.min(1, v.tensao).toFixed(3); v.frustracao = +v.frustracao.toFixed(2); v.satisfacao = +v.satisfacao.toFixed(2);
    const padrao = `${capObj.arco || '—'}:${v.frustracao > v.satisfacao ? 'falha' : 'avanço'}`;
    ritmo.push({ cap: capObj.numero, ...v, alvo: +(ritmoAntigo ? alvoTensaoAntigo(capObj.numero, nCap) : alvoTensao(capObj.numero, nCap, faseDe(capObj.numero), pesoFase)).toFixed(3), fase: ritmoAntigo ? null : faseDe(capObj.numero)?.fase ?? null, arco: capObj.arco || null, padrao });
    CTL.ema = CTL.ema == null ? v.tensao : +(0.5 * v.tensao + 0.5 * CTL.ema).toFixed(4); // suavização temporal
    { const x = ritmo[ritmo.length - 1], a = ritmo[ritmo.length - 2], b = ritmo[ritmo.length - 3]; RT.n++; RT.somaT += x.tensao; RT.somaT2 += x.tensao * x.tensao; RT.somaDist += Math.abs(x.tensao - x.alvo); if (a && b && x.padrao === a.padrao && x.padrao === b.padrao) RT.repetidos++; }
    return v;
  }
  /** Viés para a escolha do arco do capítulo `cap`: aproxima da curva-alvo e foge do mesmo padrão repetido. */
  /**
   * v4.77 · P07-C-01 (seção 65): controle por erro com a tensão MEDIDA pelos acontecimentos (dimensões do diretor) e o
   * alvo do ARCO seguido (gênero + fase + tipo), sem a curva global de blocos.
   * - observado: média móvel exponencial da tensão medida dos capítulos já escritos;
   * - histerese: o modo só sai de "manter" com |erro| > 0,12 e só volta com |erro| < 0,05 (ou quando o erro troca de lado);
   * - o pedido corrige 60% do erro e muda no máximo 0,2 por capítulo (sem oscilar);
   * - descanso: depois de dois capítulos acima do alvo + 0,15, pede descanso até a tensão suavizada voltar para baixo do alvo;
   * - descompressão (v4.78): depois de um clímax, o capítulo seguinte (os dois seguintes, se foi o de um arco ou volume) pede tensão baixa e abre pela sequela;
   * - saturação (v4.78): tensão, ação e emoção acumulam o excesso sobre 0,65 (decai 40% por capítulo); saturada, o pedido alivia;
   * - alavanca: o tipo de capítulo, pela tensão que cada tipo produziu nesta obra (média com a tabela como estimativa
   *   inicial, peso de duas observações).
   */
  function viesControle(cap) {
    const C = controleDiretor(cap); if (!C || typeof C.alvo !== 'number') return null;
    const M = (CTL.mod ||= { ult: 0, t: {} });
    for (const m of C.medidas || []) { if (m.cap <= M.ult) continue; const r = ritmo.find((x) => x.cap === m.cap); const tipo = r?.arco;
      if (tipo) { const e = (M.t[tipo] ||= { n: 0, s: 0 }); e.n++; e.s = +(e.s + m.tensao).toFixed(4); }
      CTL.emaD = CTL.emaD == null ? m.tensao : +(0.5 * m.tensao + 0.5 * CTL.emaD).toFixed(4); (CTL.ultD ||= []).push(m.tensao); if (CTL.ultD.length > 2) CTL.ultD.shift(); M.ult = m.cap; }
    const alvo = C.alvo; const ema = CTL.emaD ?? alvo; const erro = alvo - ema;
    let modo = CTL.modoD || 'manter';
    if (modo === 'manter') { if (erro > 0.12) modo = 'subir'; else if (erro < -0.12) modo = 'baixar'; }
    else if (Math.abs(erro) < 0.05 || (modo === 'subir' && erro < 0) || (modo === 'baixar' && erro > 0)) modo = 'manter';
    CTL.modoD = modo;
    if (!CTL.descanso && CTL.ultD?.length === 2 && CTL.ultD.every((x) => x > alvo + 0.15)) CTL.descanso = cap; else if (CTL.descanso && ema < alvo) CTL.descanso = null;
    // v4.78 · P07-C-02: memória de saturação (tensão, ação, emoção acumulam o que passa de 0,65 e decaem 40% por capítulo)
    // e descompressão depois de um clímax (1 capítulo; 2 se o arco era grande)
    const S = (CTL.sat ||= { tensao: 0, acao: 0, emocao: 0, ult: 0 });
    for (const m of C.medidas || []) { if (m.cap <= S.ult) continue; for (const k of ['tensao', 'acao', 'emocao']) S[k] = +(0.6 * S[k] + Math.max(0, (m[k] ?? 0) - 0.65)).toFixed(4); S.ult = m.cap; }
    const saturado = partes.semSaturacao ? [] : ['tensao', 'acao', 'emocao'].filter((k) => S[k] > 0.3);
    if (C.climax && !partes.semDescompressao) CTL.descomp = { ate: cap + (C.climax === 'grande' ? 1 : 0), desde: cap }; // 2 capítulos depois do clímax de um arco ou volume
    const descomp = CTL.descomp && cap <= CTL.descomp.ate; if (CTL.descomp && cap > CTL.descomp.ate) CTL.descomp = null;
    let quer = descomp ? Math.min(alvo, 0.3) : CTL.descanso ? Math.min(alvo, 0.35) : modo === 'manter' ? alvo : alvo + 0.6 * erro;
    if (!descomp && saturado.length) quer = Math.min(quer, alvo - 0.1);
    if (CTL.querD != null && !descomp) quer = Math.max(CTL.querD - 0.2, Math.min(CTL.querD + 0.2, quer)); quer = +Math.max(0.1, Math.min(0.95, quer)).toFixed(3); CTL.querD = quer; // a descompressão pode cair de uma vez
    const tab = {}; for (const tipo of Object.keys(TENSAO_ARCO)) { const e = M.t[tipo]; const pri = 0.3 + 0.55 * TENSAO_ARCO[tipo]; tab[tipo] = +((2 * pri + (e ? e.s : 0)) / (2 + (e ? e.n : 0))).toFixed(3); }
    CTL.decisoes.push({ cap, alvo: +alvo.toFixed(3), ema: +ema.toFixed(3), erro: +erro.toFixed(3), quer, modo: descomp ? 'descompressao' : CTL.descanso ? 'descanso' : saturado.length ? 'aliviar' : modo, saturado, arco: C.arco ?? null, fase: C.fase ?? null, controle: 'dimensoes' }); if (CTL.decisoes.length > 60) CTL.decisoes.shift();
    const recentes = partes.semMemoriaTipos ? [] : ritmo.slice(-3).map((x) => x.arco).filter(Boolean);
    return fabricar(FABRICAS, 'niViesModelo', quer, ritmo.slice(-2).map((x) => x.padrao), forcaRitmo, tab, recentes);
  }
  function viesArco(cap) {
    if (controleDiretor && !ritmoAntigo) { const v = viesControle(cap); if (v) return v; }
    if (ritmoAntigo) { const alvo = alvoTensaoAntigo(cap, nCap); const ult = ritmo.slice(-2); const media = ult.length ? ult.reduce((a, x) => a + x.tensao, 0) / ult.length : alvo; return fabricar(FABRICAS, 'niVies', Math.max(0.1, Math.min(0.95, alvo + (alvo - media) * 0.5)), ult.map((x) => x.padrao)); }
    // v4.63 · seção 65: realimentação. erro = alvo − observado (média móvel exponencial); o pedido corrige parte do erro,
    // dentro de limites; histerese: depois de dois capítulos acima do alvo, descanso até a tensão suavizada voltar para
    // baixo dele (sem oscilar); no começo de arco, a tensão recomeça baixa
    const fc = faseDe(cap); const alvo = alvoTensao(cap, nCap, fc, pesoFase); const ult = ritmo.slice(-2);
    const ema = CTL.ema ?? alvo; const erro = alvo - ema;
    if (!CTL.descanso && ult.length === 2 && ult.every((x) => x.tensao > x.alvo + 0.1)) CTL.descanso = cap;
    else if (CTL.descanso && ema < alvo) CTL.descanso = null;
    const quer = Math.max(0.1, Math.min(0.95, CTL.descanso ? Math.min(alvo, 0.3) : alvo + 0.6 * erro /* descanso é descanso, mesmo no clímax do arco */));
    const pesoVies = forcaRitmo; CTL.decisoes.push({ cap, alvo: +alvo.toFixed(3), ema: +ema.toFixed(3), quer: +quer.toFixed(3), modo: CTL.descanso ? 'descanso' : erro > 0.08 ? 'subir' : erro < -0.08 ? 'baixar' : 'manter', arco: fc ? fc.arco : arcoDoCapitulo(cap).indice, fase: fc?.fase ?? null }); if (CTL.decisoes.length > 60) CTL.decisoes.shift();
    const pad = ult.map((x) => x.padrao);
    return fabricar(FABRICAS, 'niVies', quer, pad, pesoVies); // v4.3: função nomeada (entra no checkpoint)
  }
  function uniformidade() { // desvio padrão da tensão medida (ritmo uniforme = baixo)
    if (RT.n < 2) return null; if (RT.n === ritmo.length) { const m = ritmo.reduce((a, x) => a + x.tensao, 0) / ritmo.length; return +Math.sqrt(ritmo.reduce((a, x) => a + (x.tensao - m) ** 2, 0) / ritmo.length).toFixed(3); }
    const m = RT.somaT / RT.n; return +Math.sqrt(Math.max(0, RT.somaT2 / RT.n - m * m)).toFixed(3); // parte da obra já saiu da RAM: pelas somas
  }

  // ───────── HTN: capítulo → cenas (métodos + busca em feixe) ─────────
  /**
   * Decompõe a tarefa "capítulo" do arco em cenas. Métodos: o do arco e os que trocam uma cena de enchimento pelo que
   * o estado pede (demanda de tratamento, de investigação, de política, de encontro, ou de respiro depois de capítulos tensos).
   */
  function planejarCapitulo(cap, { cenas, central = null, arco = null, ferido = false, saga = false, tema = null } = {}) {
    const metodos = [{ nome: 'do arco', ms: [...cenas] }];
    const trocar = (ms, nova) => { const out = [...ms]; for (const e of ENCHIMENTO) { const i = out.lastIndexOf(e); if (i >= 0 && out.filter((x) => x === e).length > 1) { out[i] = nova; return out; } } return null; };
    const dem = demandas.filter((d) => d.ate >= cap && !d.atendida);
    const pede = new Set(dem.map((d) => d.tipo)); if (ferido) pede.add('cura');
    const pesoPedido = (tp) => (tp === 'cura' && ferido ? 1 : Math.max(0, ...dem.filter((d) => d.tipo === tp).map((d) => d.peso ?? 1))); // v4.81: pedido de pergunta parada pesa 0,5
    for (const tp of pede) if (!cenas.includes(tp)) { const ms = trocar(cenas, tp); if (ms) metodos.push({ nome: `demanda: ${tp}`, ms, demanda: tp }); }
    if (pede.size > 1) { let ms = [...cenas]; const feitas = []; for (const tp of pede) if (!ms.includes(tp)) { const m2 = trocar(ms, tp); if (m2) { ms = m2; feitas.push(tp); } } if (feitas.length > 1) metodos.push({ nome: `demandas: ${feitas.join(', ')}`, ms, demanda: feitas }); }
    // v4.83 · P07-G-01: o tema principal sem cena há dois capítulos vira um método (uma cena de enchimento dá lugar à cena alinhada); disputa com os outros
    if (tema && !cenas.includes(tema.tipo)) { const ms = trocar(cenas, tema.tipo); if (ms) metodos.push({ nome: `tema: ${tema.tipo}`, ms, tema }); }
    const ult = ritmo.slice(-2); const quente = ult.length === 2 && ult.every((x) => x.tensao > (ritmoAntigo ? alvoTensaoAntigo : alvoTensao)(x.cap, nCap) + 0.08);
    if (quente) { const i = cenas.findIndex((x, j) => t(x) > 0.7 && x !== central && cenas.indexOf(x) !== j); if (i >= 0) { const ms = [...cenas]; ms[i] = 'pausa'; metodos.push({ nome: 'respiro', ms }); } }
    // v4.63 · seção 65: o pedido do controlador (alvo corrigido pelo erro) também escolhe a composição — respiro quando o
    // plano está acima dele, pressão (uma ameaça no lugar de uma cena de enchimento) quando está abaixo
    const quer = !ritmoAntigo && CTL.decisoes.length && CTL.decisoes[CTL.decisoes.length - 1].cap === cap ? CTL.decisoes[CTL.decisoes.length - 1].quer : null;
    const tPlano = (ms) => ms.reduce((a, x) => a + t(x), 0) / Math.max(1, ms.length);
    if (quer != null) {
      if (tPlano(cenas) > quer + 0.06 && !metodos.some((m) => m.nome === 'respiro')) { let im = -1; cenas.forEach((x, j) => { if (x !== central && t(x) > 0.5 && (im < 0 || t(x) > t(cenas[im]))) im = j; }); if (im >= 0) { const ms = [...cenas]; ms[im] = 'pausa'; metodos.push({ nome: 'respiro (ritmo)', ms, ritmo: true }); } }
      if (tPlano(cenas) < quer - 0.06) { const ms = trocar(cenas, 'ameaca'); if (ms) metodos.push({ nome: 'pressão (ritmo)', ms, ritmo: true }); }
    }
    // v4.78 · P07-C-02: depois de um clímax, o diretor pede descompressão — a cena mais tensa que não é a central vira
    // sequela (reação e reflexão: uma cena interior), e o método vale como uma demanda
    const ultDec = CTL.decisoes.length ? CTL.decisoes[CTL.decisoes.length - 1] : null;
    if (!ritmoAntigo && ultDec && ultDec.cap === cap && ultDec.modo === 'descompressao') {
      let ms = [...cenas];
      if (!ms.some((x) => SEQUELA.has(x))) { let im = -1; ms.forEach((x, j) => { if (x !== central && (im < 0 || t(x) > t(ms[im]))) im = j; }); if (im >= 0) ms[im] = 'interior'; }
      metodos.push({ nome: 'descompressão', ms, descompressao: true });
    }
    let melhor = null; const avaliados = [];
    for (const m of metodos) {
      const r = buscarOrdem(m.ms, { central, rnd, cap1: cap === 1, largura });
      // descompressão: o capítulo abre pela reação (sequela) ao clímax — uma cena interior ou de pausa vai para a frente
      if (m.descompressao && !SEQUELA_ABRE.has(r.melhor.seq[0])) { const seq = [...r.melhor.seq]; const i = seq.findIndex((x) => SEQUELA_ABRE.has(x)); if (i > 0) { seq.unshift(...seq.splice(i, 1)); r.melhor = { seq, ...pontuarSequencia(seq, { central, n: seq.length, cap1: cap === 1 }) }; } }
      // demanda atendida vale ponto (o plano serve ao estado); respiro só vale se o ritmo pede; a descompressão pedida vale como demanda
      const bonus = (m.demanda ? 2 * [].concat(m.demanda).reduce((a, tp) => a + pesoPedido(tp), 0) : 0) + (m.descompressao ? 2 : 0) + (m.tema ? 2 * m.tema.peso : 0) + (m.nome === 'respiro' ? 1.5 : 0) + (quer != null ? -forcaRitmo * Math.abs(tPlano(r.melhor.seq) - quer) : 0);
      const s = +(r.melhor.s + bonus).toFixed(3);
      avaliados.push({ metodo: m.nome, seq: r.melhor.seq, s, motivos: r.melhor.motivos, examinados: r.examinados });
      if (!melhor || s > melhor.s) melhor = { ...m, seq: r.melhor.seq, s, r };
    }
    for (const d of dem) if (melhor.seq.includes(d.tipo)) d.atendida = cap;
    const plano = { cap, arco, central, saga, metodo: melhor.nome, cenas: melhor.seq, pontuacao: melhor.s, motivos: melhor.r.melhor.motivos, alternativas: avaliados.filter((a) => a.metodo !== melhor.nome || a.seq.join() !== melhor.seq.join()).slice(0, 3), original: [...cenas] };
    planos.push(plano); return plano;
  }
  /** Replaneja as cenas que faltam quando o mundo muda no meio do capítulo (ex.: ferido na luta → a cura vem antes). */
  function replanejar(cap, restantes, { central = null, motivo, pede = null, k } = {}) {
    let ms = [...restantes];
    if (pede && !ms.includes(pede)) { const i = ms.findIndex((x) => ENCHIMENTO.includes(x)); if (i >= 0) ms[i] = pede; else ms.push(pede); }
    const r = buscarOrdem(ms, { central: ms.includes(central) ? central : null, rnd, ruido: 0, largura });
    let seq = r.melhor.seq; if (pede) { seq = [pede, ...seq.filter((x, i) => i !== seq.indexOf(pede))]; }
    replanejamentos.push({ cap, aposCena: k, motivo, antes: restantes, depois: seq }); return seq;
  }
  function demandar(tipo, motivo, ate, extra = {}) { if (!demandas.some((d) => d.tipo === tipo && !d.atendida && d.ate >= ate - 1)) demandas.push({ tipo, motivo, ate, ...extra }); }

  // ───────── contratos de cena ─────────
  function abrirContrato(cap, k, tipo, { estado, local, instante, participantes, objetivo, conflito, disponiveis = [], revelaveis = [], encerramento }) {
    const c = { cap, cena: k, tipo, estadoInicial: estado, local, instante, participantes, focalizador: 'G', objetivo: objetivo || null, conflito: conflito || null, informacoesDisponiveis: disponiveis, revelaveis, transformacaoPretendida: TRANSFORMA[tipo] || ['emocao'], consequenciasPossiveis: objetivo ? ['sim', 'simMas', 'nao', 'naoEPior'] : [], encerramento: encerramento || (objetivo ? 'desfecho do objetivo' : 'extensão da cena') };
    contratos.push(c); return c;
  }
  function fecharContrato(c, estado) {
    const a = c.estadoInicial, b = estado; const real = [];
    if (b.eventosMundo > a.eventosMundo) real.push('mundo');
    if (b.ferido !== a.ferido || Math.abs((b.energia ?? 0) - (a.energia ?? 0)) >= 10) real.push('estado');
    if (b.relacao !== a.relacao) real.push('relacao');
    if (b.conhecimento > a.conhecimento || b.pistas > a.pistas) real.push('conhecimento');
    if (Math.abs((b.valencia ?? 0) - (a.valencia ?? 0)) >= 0.12) real.push('emocao');
    if (b.objetivosFechados > a.objetivosFechados || b.objetivosAbertos !== a.objetivosAbertos) real.push('objetivo');
    if (b.questoes > a.questoes) real.push('expectativa');
    if (b.interiores > a.interiores) real.push('tema');
    c.transformacaoRealizada = real; c.cumprido = c.transformacaoPretendida.some((x) => real.includes(x)); c.morta = real.length === 0;
    return c;
  }

  // ───────── preparação e pagamento ─────────
  function preparar({ tipo, origem, chave, relevancia = 0.5, janela, resolucoes = ['paga'], dependencias = [], recuperacao = null, descricao, demanda = null, outro = null, alternativas = null }) {
    if (preps.has(chave)) return preps.get(chave);
    // v4.86 · P07-F-02: as alternativas de resolução (o caminho bom, o adiamento possível e o fechamento quando a janela passa)
    const alt = alternativas || ALTERNATIVAS_PREP[tipo] || ALTERNATIVAS_PREP.padrao;
    const p = { id: `prep_${String(++prepSeq).padStart(4, '0')}`, tipo, origem, chave, descricao, relevancia, janela, resolucoes, dependencias, recuperacao, estado: 'aberta', demanda, outro, criada: janela[0], alternativas: alt };
    preps.set(chave, p); return p;
  }
  function pagar(chave, cap, como = 'paga', detalhe = null) { const p = preps.get(chave); if (p && p.estado === 'aberta') { p.estado = como; p.resolvida = cap; p.detalhe = detalhe; registrarResolucao(p, cap, como); return p; } return null; }
  /** v4.86 · P07-F-02: toda saída de "aberta" fica registrada (contagem por tipo e alternativa; as 40 mais recentes em detalhe). */
  function registrarResolucao(p, cap, como) { const k = p.tipo + ':' + como; RES.porTipo[k] = (RES.porTipo[k] || 0) + 1; RES.recentes.push({ cap, id: p.id, tipo: p.tipo, como }); if (RES.recentes.length > 40) RES.recentes.shift(); }
  /** Próximo fechamento a narrar (o mais antigo ainda dentro de três capítulos; o que passou disso é contado como não narrado). */
  function proximoFechamento(cap) { while (fechamentos.length && cap - fechamentos[0].cap > 3) { fechamentos.shift(); RES.semNarracao++; } return fechamentos[0] || null; }
  function fechamentoNarrado(f, cap) { const i = fechamentos.indexOf(f); if (i >= 0) fechamentos.splice(i, 1); RES.narrados++; const p = preps.get(f.chave); if (p && p.fechamento) p.fechamento.narrado = cap; }
  /**
   * Fim do livro: o que continua aberto não some — fica registrado como fio em aberto, com o motivo, e os relevantes são
   * devolvidos (do mais relevante para o menos) para a obra decidir se os nomeia no último capítulo.
   */
  function encerrarPreparacoes(cap) {
    const abertas = [...preps.values()].filter((p) => p.estado === 'aberta');
    for (const p of abertas) { p.noFim = { cap, motivo: cap <= p.janela[1] ? 'janela ainda aberta quando o livro acabou' : 'vencida no último capítulo' }; registrarResolucao(p, cap, 'em aberto no fim'); }
    RES.abertasNoFim = abertas.length;
    return abertas.filter((p) => p.relevancia >= 0.5).sort((a, b) => b.relevancia - a.relevancia || a.criada - b.criada);
  }
  /** Fim de capítulo: vence o que passou da janela; o que vence no próximo capítulo vira demanda de cena. */
  function revisarPreparacoes(cap) {
    for (const p of preps.values()) {
      if (p.estado !== 'aberta') continue;
      if (p.recuperacao) { const r = p.recuperacao(cap); if (r) { p.estado = r === true ? 'paga' : r; p.resolvida = cap; registrarResolucao(p, cap, p.estado); continue; } }
      if (cap > p.janela[1]) {
        if (semAlternativasPrep) { p.estado = p.relevancia >= 0.5 ? 'abandonada' : 'expirada'; p.resolvida = cap; continue; }
        // v4.86 · P07-F-02: a janela passou. Relevante e adiável: prorroga uma vez (metade da janela, no mínimo 4 capítulos).
        // Depois, ou se não for adiável, fecha pela alternativa de fechamento — e a relevante entra na fila para ser narrada
        const A = p.alternativas;
        if (p.relevancia >= 0.5 && A.adiavel && !p.prorrogada) { const ext = Math.max(4, Math.round((p.janela[1] - p.janela[0]) / 2)); p.janela = [p.janela[0], cap + ext]; p.prorrogada = cap; RES.prorrogadas++; continue; }
        p.estado = p.relevancia >= 0.5 ? A.fechamento : 'expirada'; p.resolvida = cap; p.fechamento = { cap, alternativa: p.estado, motivo: 'janela' };
        registrarResolucao(p, cap, p.estado);
        if (p.relevancia >= 0.5) { fechamentos.push({ cap, chave: p.chave, tipo: p.tipo, alternativa: p.estado, descricao: p.descricao, origem: p.origem, outro: p.outro }); if (fechamentos.length > 12) { RES.semNarracao++; fechamentos.shift(); } }
        continue;
      }
      if (p.demanda && p.janela[1] - cap <= 1 && p.relevancia >= 0.5) demandar(p.demanda, `preparação ${p.id} (${p.tipo}) vence`, p.janela[1], { prep: p.chave, outro: p.outro });
    }
  }
  const devidas = (cap) => [...preps.values()].filter((p) => p.estado === 'aberta' && p.relevancia >= 0.5 && p.janela[1] <= cap);

  // ───────── mistérios ─────────
  function criarMisterio({ id, pergunta, verdade, pistas, suspeitos, envolvidos = [], conhecedores = [], implica = fabricar(FABRICAS, 'niSemImplicacao'), condicao }) {
    const m = { id, pergunta, verdade, pistasVerdadeiras: pistas.map((p) => ({ texto: p[0], implica: p[1], narrada: null })), evidenciasAmbiguas: [], falsasInterpretacoes: [], envolvidos, conhecedores, suspeitos: Object.fromEntries(suspeitos.map((s) => [s, 1])), hipotese: null, condicao, revelacoesIntermediarias: [], revelacaoFinal: null, consequencias: [], implica, consistente: null, hipoteseNarrada: null };
    misterios.push(m); return m;
  }
  function normalizar(m) { const tot = Object.values(m.suspeitos).reduce((a, x) => a + x, 0) || 1; for (const k of Object.keys(m.suspeitos)) m.suspeitos[k] = +(m.suspeitos[k] / tot).toFixed(3); }
  function hipotese(m, cap) {
    normalizar(m); const [top] = Object.entries(m.suspeitos).sort((a, b) => b[1] - a[1]);
    if (top && top[0] !== m.hipotese) { m.hipotese = top[0]; if (top[0] !== m.verdade) m.falsasInterpretacoes.push({ cap, suspeito: top[0], peso: top[1] }); }
    return m.hipotese;
  }
  function pista(mId, k, cap) {
    const m = misterios.find((x) => x.id === mId); if (!m || !m.pistasVerdadeiras[k] || m.pistasVerdadeiras[k].narrada) return;
    const p = m.pistasVerdadeiras[k]; p.narrada = cap; leitor.pistas.push({ cap, misterio: mId, texto: p.texto }); leitor.sugeridos.push({ cap, texto: p.implica });
    for (const [s, f] of Object.entries(m.implica(k) || {})) if (s in m.suspeitos) m.suspeitos[s] *= f;
    m.revelacoesIntermediarias.push({ cap, texto: p.implica });
    hipotese(m, cap);
  }
  /**
   * Evidência ambígua: algo narrado que faz o leitor suspeitar de alguém. v4.82 · P07-E-02: a que aponta para quem NÃO é a
   * verdade é uma falsa pista, e nasce com a explicação verdadeira (o que aquele personagem estava de fato fazendo), que
   * a revelação vai contar.
   */
  function evidencia(mId, suspeito, fator, cap, texto, explicacao = null) {
    const m = misterios.find((x) => x.id === mId); if (!m || m.revelacaoFinal || !(suspeito in m.suspeitos)) return;
    m.suspeitos[suspeito] *= fator; m.evidenciasAmbiguas.push({ cap, suspeito, texto, falsa: suspeito !== m.verdade, explicacao }); hipotese(m, cap);
  }
  /** v4.82 · P07-E-02: pistas suficientes = todas as pistas verdadeiras já narradas antes do capítulo (o leitor pôde deduzir). */
  const pistasSuficientes = (m, cap) => m.pistasVerdadeiras.length > 0 && m.pistasVerdadeiras.every((p) => p.narrada && p.narrada <= cap);
  /**
   * Revelação. v4.82 · P07-E-02: recusada (e registrada) enquanto faltar pista verdadeira — ninguém revela cedo. Revelada,
   * devolve as explicações das falsas pistas (uma por inocente que pareceu culpado), para o texto contar.
   */
  /** v5.29 · P08-E-01: plano de revelação de um segredo: a partir de um capítulo e/ou quando uma condição se cumpre. */
  const planosRevelacao = new Map(); let revelacoesBarradas = 0;
  function planejarRevelacao(id, { aPartirDe = null, condicao = null, descricao = null } = {}) { planosRevelacao.set(id, { aPartirDe, condicao, descricao }); leitor.ocultados.add(id); }
  /** O texto pode revelar `id` neste capítulo? Mistério: só depois das pistas suficientes; segredo: só pelo plano. */
  function podeRevelar(id, cap) {
    const nao = (motivo) => { revelacoesBarradas++; return { pode: false, motivo }; };
    const m = misterios.find((x) => x.id === id);
    if (m?.revelacaoFinal || leitor.revelacoes.some((r) => r.misterio === id)) return { pode: true, motivo: 'o leitor já sabe' };
    if (m) { const f = m.pistasVerdadeiras.filter((p) => !p.narrada || p.narrada > cap).length; return f ? nao(`faltam ${f} pistas verdadeiras`) : { pode: true, motivo: 'pistas suficientes' }; }
    const pl = planosRevelacao.get(id);
    if (pl) { if (pl.aPartirDe != null && cap < pl.aPartirDe) return nao(`o plano revela a partir do capítulo ${pl.aPartirDe}`); if (pl.condicao && !pl.condicao(cap)) return nao(`condição do plano ainda não cumprida: ${pl.descricao || 'condição'}`); return { pode: true, motivo: 'o plano permite' }; }
    if (leitor.ocultados.has(id)) return nao('segredo oculto sem plano de revelação');
    return { pode: true, motivo: 'não é segredo' };
  }
  function revelar(mId, revelado, cap) {
    const m = misterios.find((x) => x.id === mId); if (!m || m.revelacaoFinal) return null;
    const faltam = m.pistasVerdadeiras.filter((p) => !p.narrada || p.narrada > cap).length;
    if (!pistasSuficientes(m, cap)) { (m.revelacoesRecusadas ||= []).push({ cap, revelado, faltam }); return null; }
    const porSuspeito = new Map(); for (const e of m.evidenciasAmbiguas) if (e.falsa) { const x = porSuspeito.get(e.suspeito) || { suspeito: e.suspeito, evidencias: 0, desde: e.cap, explicacao: null }; x.evidencias++; x.explicacao ||= e.explicacao; porSuspeito.set(e.suspeito, x); }
    m.explicacoes = [...porSuspeito.values()].sort((a, b) => b.evidencias - a.evidencias); m.semExplicacao = m.explicacoes.filter((x) => !x.explicacao).length;
    m.revelacaoFinal = { cap, revelado }; m.consistente = revelado === m.verdade && faltam === 0; m.pistasFaltando = faltam;
    leitor.revelacoes.push({ cap, misterio: mId, verdade: revelado }); leitor.ocultados.delete(mId); leitor.perguntas.delete(m.pergunta);
    return m;
  }
  /** Uma linha interior quando a suspeita do protagonista muda (a interpretação errada também é narrada). */
  function linhaDeHipotese(cap, nomeDe) {
    for (const m of misterios) {
      if (m.revelacaoFinal || !m.hipotese || m.hipotese === m.hipoteseNarrada || Object.keys(m.suspeitos).length < 2) continue;
      const peso = m.suspeitos[m.hipotese]; if (peso < 0.45) continue;
      const quem = nomeDe(m.hipotese); const texto = m.hipotese === m.verdade ? `As peças começavam a apontar para ${quem}, e ele não gostava do desenho que se formava.` : `Por enquanto, ele desconfiava de ${quem}; as peças pareciam encaixar, ainda que nem todas.`;
      return { texto, confirmar: () => { m.hipoteseNarrada = m.hipotese; m.narradaEm = cap; } };
    }
    return null;
  }

  // ───────── leitor ─────────
  function lerFrase(f, cap) {
    if (f.tipo === 'exposicao' && f.fonte) leitor.apresentados.add(f.fonte);
    if (f.tipo === 'pista' || /pista/.test(f.fonte || '')) leitor.pistas.push({ cap, texto: f.texto.slice(0, 80) });
    if (f.quem) leitor.ultimoVisto.set(f.quem, cap);
  }
  /** Quanto tempo o leitor está sem ver algo: acima de 6 capítulos, a volta pede uma frase de contexto. */
  const precisaContexto = (chave, cap) => { const v = leitor.ultimoVisto.get(chave); return v != null && cap - v > 6; };

  /** v4.4 · BUG-031: contratos de cenas de capítulos ≤ ateCap saem da memória; o resumo guarda as contagens. */
  const CF = { total: 0, cumpridos: 0, mortas: 0, porTransformacao: {} };
  function compactar(ateCap) {
    { let r = 0; while (ritmo.length - r > 60 && ritmo[r].cap <= ateCap) r++; if (r) ritmo.splice(0, r); } // v4.12 · BUG-031-05
    { /* v4.18 · BUG-031: preparação resolvida há tempo e fora das 40 últimas fica só com o que a exportação mostra */ let i = 0; const n = preps.size; for (const [ch, p] of preps) { if (i++ >= n - 40) break; if (p.enxuta || p.estado === 'aberta' || !(p.resolvida <= ateCap)) continue; preps.set(ch, { enxuta: true, id: p.id, tipo: p.tipo, chave: p.chave, descricao: p.descricao, janela: p.janela, estado: p.estado, resolvida: p.resolvida }); } }
    let k = 0; const saem = [];
    for (const c of contratos) { if (c.cap <= ateCap && c !== contratos[contratos.length - 1]) { saem.push(c); CF.total++; if (c.cumprido) CF.cumpridos++; if (c.morta) CF.mortas++; for (const x of c.transformacaoRealizada || []) CF.porTransformacao[x] = (CF.porTransformacao[x] || 0) + 1; } else contratos[k++] = c; }
    contratos.length = k; return saem;
  }
  function exportar() {
    const ps = [...preps.values()]; const porEstado = ps.reduce((m, p) => ((m[p.estado] = (m[p.estado] || 0) + 1), m), {});
    const cs = contratos;
    return {
      controleRitmo: { decisoes: CTL.decisoes.slice(-60), modos: CTL.decisoes.reduce((m, x) => ((m[x.modo] = (m[x.modo] || 0) + 1), m), {}), ema: CTL.ema, descanso: CTL.descanso }, // v4.63
      
      ritmo: ritmo.slice(-60), uniformidadeTensao: uniformidade(), distanciaAlvo: RT.n ? +((RT.n === ritmo.length ? ritmo.reduce((a, x) => a + Math.abs(x.tensao - x.alvo), 0) : RT.somaDist) / RT.n).toFixed(3) : null,
      padroesRepetidos: RT.repetidos,
      planos: planos.slice(-30).map((p) => ({ cap: p.cap, arco: p.arco, metodo: p.metodo, cenas: p.cenas, original: p.original, pontuacao: p.pontuacao, motivos: p.motivos, alternativas: p.alternativas.map((a) => ({ metodo: a.metodo, cenas: a.seq, pontuacao: a.s })) })),
      metodos: planos.reduce((m, p) => ((m[p.metodo] = (m[p.metodo] || 0) + 1), m), {}), violacoesNoPlano: planos.reduce((a, p) => a + p.motivos.filter((x) => / antes de /.test(x)).length, 0),
      replanejamentos: replanejamentos.slice(-20), nReplanejamentos: replanejamentos.length,
      contratos: { total: CF.total + cs.length, cumpridos: CF.cumpridos + cs.filter((c) => c.cumprido).length, mortas: CF.mortas + cs.filter((c) => c.morta).length, porTransformacao: cs.flatMap((c) => c.transformacaoRealizada || []).reduce((m, x) => ((m[x] = (m[x] || 0) + 1), m), { ...CF.porTransformacao }), ultimos: cs.slice(-6) },
      preparacoes: { total: ps.length, porEstado, resolucoes: { ...RES, porTipo: { ...RES.porTipo }, recentes: RES.recentes.slice(-20) }, fechamentosPendentes: fechamentos.length, abandonadas: ps.filter((p) => p.estado === 'abandonada' || p.fechamento).map((p) => ({ id: p.id, tipo: p.tipo, descricao: p.descricao, janela: p.janela, estado: p.estado, narrado: p.fechamento?.narrado ?? null })), /* v4.86: as que fecharam sem pagamento */ lista: ps.slice(-25).map(({ recuperacao, ...p }) => p) },
      misterios: misterios.map(({ implica, condicao, ...m }) => m),
      leitor: { revelacoesBarradas, apresentados: leitor.apresentados.size, sugeridos: leitor.sugeridos.length, ocultados: [...leitor.ocultados], pistas: leitor.pistas.length, expectativas: leitor.expectativas.size, perguntasAbertas: [...leitor.perguntas], revelacoes: leitor.revelacoes, contextualizados: leitor.contextualizados },
      demandas: demandas.slice(-20),
    };
  }

  return exporEstado({ planejarRevelacao, podeRevelar, compactar, FABRICAS, medir, viesArco, uniformidade, planejarCapitulo, replanejar, demandar, demandas, abrirContrato, fecharContrato, preparar, pagar, revisarPreparacoes, devidas, preps, proximoFechamento, fechamentoNarrado, encerrarPreparacoes, criarMisterio, pista, evidencia, revelar, linhaDeHipotese, misterios, leitor, lerFrase, precisaContexto, exportar, ritmo, planos, contratos, controle: CTL }, { ritmo, planos, replanejamentos, contratos, preps, misterios, leitor, demandas, CF, RT, CTL, RES, fechamentos }, { prepSeq: [() => prepSeq, (x) => { prepSeq = x; }], revelacoesBarradas: [() => revelacoesBarradas, (x) => { revelacoesBarradas = x; }] });
}
