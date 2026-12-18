// v4.75 · P07-B-01 (seção 64): as 28 dimensões do diretor multidimensional, medidas por nível narrativo.
//
// Cada dimensão sai do que ACONTECEU (eventos do núcleo: resultados de tentativas, ferimentos, mudanças de relação,
// saberes, mentiras desmentidas, escolhas, apostas…) e do que o TEXTO FEZ com isso (a operação narrativa de cada frase,
// a emoção e a valência, se o evento foi narrado ou ficou fora de cena). Não sai da categoria da cena: dois capítulos com
// as mesmas categorias de cena e de frase podem medir muito diferente, se o que acontece neles é diferente.
//
// Princípio do leitor: um evento só pesa inteiro se o texto o realizou (alguma frase aponta para ele); o que aconteceu
// fora de cena pesa 0,3. Valores entre 0 e 1 (saturação exponencial: 1 − e^(−x/k), com k calibrado para que um capítulo
// típico fique no meio da faixa).
//
// Níveis: cena (frases e eventos de cada cena, com o contexto do capítulo), capítulo, arco (média e pico dos capítulos
// em que o arco se moveu) e obra (média e desvio de todos os capítulos). Só mede: nada aqui decide o texto.
import { exporEstado } from './serializacao.js';

export const DIMENSOES = ['tensao', 'pressao', 'risco', 'suspense', 'curiosidade', 'misterio', 'surpresa', 'emocao', 'conflitoInterno', 'acao', 'exposicao', 'descoberta', 'revelacao', 'intimidade', 'comedia', 'atmosfera', 'progressao', 'satisfacao', 'frustracao', 'descanso', 'novidade', 'complexidade', 'densidade', 'saturacao', 'preparacao', 'direcionamento', 'impacto', 'continuidade'];

/** De onde cada dimensão é calculada (documentação e teste leem daqui). */
export const FONTES_DIMENSAO = {
  tensao: 'tentativas contrariadas (não, não e pior, sim mas), ferimentos, interferências hostis, apostas e quebras de confiança narradas',
  pressao: 'arcos em crise ou escalada, prazos a dois capítulos ou menos, escaladas e apostas narradas',
  risco: 'apostas, ferimentos, "não, e pior", e tentativas de arcos em crise',
  suspense: 'modelo do leitor: entropia (bits) do sucesso de cada arco ativo, pesada pelo tamanho do arco e pela proximidade da resolução (sem o modelo: perguntas abertas de arcos ativos, resultados ambíguos e mistérios com pista)',
  curiosidade: 'modelo do leitor: entropia das explicações (suspeitos dos mistérios abertos) e das perguntas abertas (sem o modelo: perguntas abertas, pistas e descobertas parciais)',
  misterio: 'mistérios ainda sem revelação, pistas do trecho e saberes ocultos',
  surpresa: 'modelo do leitor: a maior surpresa do trecho, −log2 P(acontecimento | o que o leitor esperava), vezes a plausibilidade causal (sem causa vale 0,4)',
  emocao: 'intensidade (|valência|) das emoções narradas, ferimentos e curas, e o tamanho das mudanças de relação',
  conflitoInterno: 'escolhas com alternativa descartada, dilemas e emoções contidas (sentir uma coisa e mostrar outra)',
  acao: 'transformações físicas do mundo narradas (mover, pegar, largar, ferir, curar, mudar estado, técnicas) por mil palavras',
  exposicao: 'frases de identidade e condição (N1) e saberes visíveis, por mil palavras',
  descoberta: 'saberes adquiridos por personagens em cena, pistas e descobertas narradas',
  revelacao: 'desmentidos, mistérios revelados e segredos expostos',
  intimidade: 'mudanças de relação para cima entre personagens, narradas, e conversa entre duas ou mais pessoas',
  comedia: 'ironia e alívio (emoção boa logo depois de emoção ruim)',
  atmosfera: 'parte do texto dedicada a descrever o ambiente',
  progressao: 'tentativas que dão certo, avanços de fase dos arcos, resoluções parciais e objetivos concluídos',
  satisfacao: 'perguntas respondidas, preparações pagas, mistérios revelados com consistência e arcos resolvidos',
  frustracao: 'tentativas que falham, perguntas perdidas e arcos frustrados ou impossíveis',
  descanso: 'ausência de tensão e de ação, com curas e emoções boas',
  novidade: 'distância entre o que acontece agora (operações, tipos de evento, lugares, agentes) e os três trechos anteriores',
  complexidade: 'agentes que agem, arcos ativos e perguntas abertas',
  densidade: 'eventos com efeito narrados, por mil palavras',
  saturacao: 'trechos seguidos com tensão, ação ou emoção acima de 0,8',
  preparacao: 'preparações plantadas, pistas, pendências e perguntas abertas',
  direcionamento: 'o arco em foco se moveu, e quanto do núcleo do trecho é sobre o objetivo',
  impacto: 'ferimentos, desfechos de objetivos, clímax de arcos, mudanças de relação e de estado do mundo',
  continuidade: 'eventos causados por acontecimentos de capítulos ou cenas anteriores, e perguntas antigas respondidas',
};

// ───────── metas (v4.76 · P07-B-02, seções 64 e 65): o que cada nível pede de cada dimensão ─────────
// Base de todo gênero (0 a 1). Os perfis de gênero mudam só o que os distingue.
const BASE = { tensao: 0.45, pressao: 0.35, risco: 0.3, suspense: 0.5, curiosidade: 0.35, misterio: 0.3, surpresa: 0.2, emocao: 0.5, conflitoInterno: 0.45, acao: 0.45, exposicao: 0.15, descoberta: 0.3, revelacao: 0.1, intimidade: 0.4, comedia: 0.15, atmosfera: 0.3, progressao: 0.5, satisfacao: 0.45, frustracao: 0.4, descanso: 0.3, novidade: 0.45, complexidade: 0.5, densidade: 0.5, saturacao: 0.1, preparacao: 0.3, direcionamento: 0.55, impacto: 0.5, continuidade: 0.3 };
export const METAS_GENERO = {
  drama: { emocao: 0.6, conflitoInterno: 0.6, intimidade: 0.55, acao: 0.3, tensao: 0.45, descanso: 0.35 },
  aventura: { acao: 0.55, tensao: 0.55, risco: 0.45, progressao: 0.55, novidade: 0.5, descoberta: 0.4, atmosfera: 0.35, comedia: 0.2 },
  acao: { acao: 0.7, tensao: 0.6, risco: 0.55, pressao: 0.5, impacto: 0.6, descanso: 0.2, exposicao: 0.1 },
  misterio: { misterio: 0.6, curiosidade: 0.6, suspense: 0.65, descoberta: 0.5, revelacao: 0.25, preparacao: 0.5, exposicao: 0.25, acao: 0.35 },
  romance: { intimidade: 0.7, emocao: 0.65, conflitoInterno: 0.5, acao: 0.25, risco: 0.2, descanso: 0.4 },
  terror: { suspense: 0.7, risco: 0.6, atmosfera: 0.6, pressao: 0.55, misterio: 0.5, descanso: 0.15, comedia: 0.05 },
  comedia: { comedia: 0.6, descanso: 0.45, tensao: 0.3, surpresa: 0.4, intimidade: 0.45, risco: 0.15 },
  fantasia: { acao: 0.5, tensao: 0.5, atmosfera: 0.45, descoberta: 0.5, exposicao: 0.2, novidade: 0.55, misterio: 0.35 },
};
const GENERO_DE_ONTOLOGIA = { realista: 'drama', fabula: 'comedia', fantasia: 'fantasia', terror: 'terror', ficcao: 'aventura' };
/** Ajuste por fase do arco seguido (seção 63): soma ao alvo do capítulo. */
export const METAS_FASE = {
  estabelecimento: { tensao: -0.15, exposicao: 0.15, preparacao: 0.2, curiosidade: 0.1, descanso: 0.1 },
  incidente: { surpresa: 0.15, curiosidade: 0.15, tensao: 0.05, pressao: 0.05 },
  comprometimento: { direcionamento: 0.15, conflitoInterno: 0.1 },
  desenvolvimento: { progressao: 0.15, descoberta: 0.1 },
  complicacao: { tensao: 0.1, frustracao: 0.15, risco: 0.05 },
  escalada: { tensao: 0.2, pressao: 0.2, risco: 0.15, frustracao: 0.1, descanso: -0.15 },
  crise: { tensao: 0.3, pressao: 0.3, risco: 0.25, conflitoInterno: 0.2, emocao: 0.1, descanso: -0.25 },
  climax: { tensao: 0.3, impacto: 0.35, emocao: 0.2, acao: 0.15, satisfacao: 0.15, revelacao: 0.1 },
  consequencia: { emocao: 0.15, descanso: 0.15, conflitoInterno: 0.1, tensao: -0.15, impacto: 0.05 },
  resolucao: { satisfacao: 0.25, descanso: 0.2, continuidade: 0.1, tensao: -0.25 },
  novoEquilibrio: { descanso: 0.25, preparacao: 0.1, novidade: 0.05, tensao: -0.3 },
};
/** Ajuste pelo tipo do arco seguido. */
export const METAS_TIPO_ARCO = {
  investigativo: { misterio: 0.15, curiosidade: 0.15, descoberta: 0.15 }, relacional: { intimidade: 0.2, emocao: 0.1 }, politico: { pressao: 0.1, conflitoInterno: 0.1, exposicao: 0.05 },
  acao: { acao: 0.2, risco: 0.1 }, pessoal: { conflitoInterno: 0.15, emocao: 0.1 }, progressao: { progressao: 0.15, descoberta: 0.05 }, ameaca: { risco: 0.15, pressao: 0.15 },
};
/** Ajuste pelo tipo da cena (o que a cena é para fazer), sobre o alvo do capítulo. */
export const METAS_CENA = {
  luta: { acao: 0.3, tensao: 0.3, risco: 0.25, impacto: 0.15, descanso: -0.3, atmosfera: -0.1 }, ameaca: { tensao: 0.25, pressao: 0.2, risco: 0.15 },
  decisao: { conflitoInterno: 0.3, direcionamento: 0.2 }, politica: { pressao: 0.15, conflitoInterno: 0.1, exposicao: 0.1 }, segredo: { misterio: 0.2, revelacao: 0.15 },
  contencao: { tensao: 0.2, pressao: 0.2 }, investigacao: { curiosidade: 0.25, descoberta: 0.25, misterio: 0.15 }, proposta: { intimidade: 0.1, conflitoInterno: 0.15 },
  treino: { progressao: 0.25, acao: 0.1 }, percepcao: { atmosfera: 0.2, descoberta: 0.1 }, alianca: { intimidade: 0.25 }, paralela: { novidade: 0.15 },
  viagem: { atmosfera: 0.25, novidade: 0.15, descanso: 0.1 }, conversa: { intimidade: 0.25, emocao: 0.1, acao: -0.2 }, cura: { descanso: 0.35, emocao: 0.15, tensao: -0.25 },
  interior: { conflitoInterno: 0.25, emocao: 0.2, acao: -0.3 }, pausa: { descanso: 0.4, tensao: -0.3, acao: -0.3 }, reino: { pressao: 0.15, exposicao: 0.1 }, despertar: { surpresa: 0.2, emocao: 0.15 },
};
/** Recomendações da seção 65: dimensão, sinal do erro e o que o diretor deveria fazer. */
const RECOMENDA = [['tensao', 1, 'aumentar tensão'], ['tensao', -1, 'reduzir tensão'], ['pressao', 1, 'aumentar pressão'], ['acao', 1, 'acelerar ritmo'], ['acao', -1, 'desacelerar ritmo'],
  ['emocao', 1, 'desenvolver emoções'], ['intimidade', 1, 'desenvolver relações'], ['descanso', 1, 'dar descanso'], ['curiosidade', 1, 'abrir uma pergunta'], ['misterio', 1, 'plantar mistério'],
  ['satisfacao', 1, 'pagar uma promessa'], ['frustracao', -1, 'deixar algo dar certo'], ['progressao', 1, 'fazer o objetivo avançar'], ['novidade', 1, 'variar'], ['saturacao', -1, 'aliviar os estímulos'],
  ['direcionamento', 1, 'deixar claro para onde a história vai'], ['continuidade', 1, 'retomar o que ficou para trás'], ['preparacao', 1, 'preparar o que vem']];
const LIMIAR_RECOMENDA = 0.15;

/** Perfil-base de um gênero (com ajustes de universo, se houver). */
export function metasDoGenero(genero = 'drama', extra = null) {
  const g = METAS_GENERO[genero] ? genero : GENERO_DE_ONTOLOGIA[genero] || 'drama';
  const r = { ...BASE, ...METAS_GENERO[g], ...((extra && extra[g]) || {}) }; return { genero: g, alvo: r };
}
const somar = (a, d, f = 1) => { const r = { ...a }; for (const [k, v] of Object.entries(d || {})) if (k in r) r[k] = r[k] + f * v; return r; };
const prender = (a) => Object.fromEntries(Object.entries(a).map(([k, v]) => [k, +Math.max(0, Math.min(1, v)).toFixed(3)]));
/** Alvo do capítulo: gênero + fase e tipo do arco seguido. */
export function alvoCapitulo(base, seguido = null) { let a = { ...base }; if (seguido) { a = somar(a, METAS_FASE[seguido.fase], 0.8); a = somar(a, METAS_TIPO_ARCO[seguido.tipo], 0.7); } return prender(a); }
/** Alvo da cena: o do capítulo + o que o tipo da cena pede. */
export const alvoCena = (alvoCap, tipo) => prender(somar(alvoCap, METAS_CENA[tipo], 0.6));
const erroDe = (alvo, obs) => Object.fromEntries(DIMENSOES.map((k) => [k, +((alvo[k] ?? 0) - (obs[k] ?? 0)).toFixed(3)]));
/** O que o erro pede (os maiores primeiro). */
export function recomendar(erro, limiar = LIMIAR_RECOMENDA) { return RECOMENDA.filter(([k, s]) => s * (erro[k] ?? 0) > limiar).map(([k, s, o]) => ({ acao: o, dimensao: k, erro: erro[k] })).sort((a, b) => Math.abs(b.erro) - Math.abs(a.erro)); }

const sat = (x, k) => (x <= 0 ? 0 : 1 - Math.exp(-x / k));
const r3 = (x) => +Math.max(0, Math.min(1, x)).toFixed(3);
const AMBIENTE = new Set(['iniciar_cena', 'viver_fora_de_cena', 'agir_fora_de_cena']);
const FISICOS = new Set(['mover', 'pegar', 'largar', 'ferir', 'curar', 'mudar_estado', 'tecnica_amaldicoada', 'interferir', 'tecnica']);
const RES = { nao: 0.7, naoEPior: 1.2, simMas: 0.4, sim: 0.15 };

/**
 * Mede um trecho (cena ou capítulo). `ctx` traz o que vem do capítulo e da história: perguntas, arcos, mistérios,
 * preparações, prazos, e a assinatura dos trechos anteriores (para novidade e saturação).
 */
export function medirTrecho({ frases = [], eventos = [], palavras = 0 }, ctx = {}) {
  const F = frases.filter((f) => f.tipo !== 'quebra'); const W = Math.max(0.25, (palavras || F.reduce((a, f) => a + (f.texto ? f.texto.split(/\s+/).length : 0), 0)) / 1000);
  const narrados = new Set(); for (const f of F) { for (const id of f.ev || []) narrados.add(id); if (f.evento) narrados.add(f.evento); }
  const w = (e) => (narrados.has(e.id) ? 1 : 0.3);
  const E = eventos.filter((e) => !AMBIENTE.has(e.tipo)); const de = (t) => E.filter((e) => e.tipo === t);
  const sum = (L, fn) => L.reduce((a, x) => a + fn(x), 0);
  const ops = (re) => F.filter((f) => f.op && re.test(f.op) && ((f.ev && f.ev.length) || f.evento));
  const res = de('resolver_cena'); const rel = de('mudar_relacao'); const fer = de('ferir'), cur = de('curar'), apo = de('aposta');
  const emo = F.filter((f) => typeof f.valencia === 'number');
  const arcos = ctx.arcos || {}; const q = ctx.questoes || {};
  const v = {};
  v.tensao = sat(sum(res, (e) => (RES[e.papeis?.resultado] || 0) * w(e)) + sum(fer, w) + sum(de('interferir').filter((e) => e.papeis?.tipo !== 'apoio'), (e) => 0.6 * w(e)) + sum(apo, (e) => 0.5 * w(e))
    + sum(rel.filter((e) => (e.papeis?.delta ?? 0) < 0), (e) => 0.15 * Math.abs(e.papeis.delta) * w(e)) + 0.3 * ops(/^N4\.(confronto|obstaculo|sabotagem)|^N2\.ameaca/).length, 3);
  v.pressao = sat((arcos.crise || 0) + 0.5 * (arcos.escalada || 0) + 0.8 * (ctx.prazosProximos || 0) + 0.3 * ops(/^N2\.escalacao/).length + sum(apo, (e) => 0.5 * w(e)), 1.8);
  v.risco = sat(sum(apo, (e) => 0.8 * w(e)) + sum(fer, w) + sum(res.filter((e) => e.papeis?.resultado === 'naoEPior'), (e) => 0.8 * w(e)) + 0.5 * (arcos.crise || 0) * (res.length ? 1 : 0), 1.8);
  const INF = ctx.informacao; // v4.79 · P07-D-01: com o modelo do leitor, suspense, curiosidade e surpresa vêm em bits
  v.suspense = INF ? INF.suspense : sat((q.abertasPeso || 0) + 0.5 * res.filter((e) => e.papeis?.resultado === 'simMas').length + 0.7 * (ctx.misteriosComPista || 0), 4);
  v.curiosidade = INF ? INF.curiosidade : sat(0.6 * (q.abertas || 0) + (ctx.pistas || 0) + 0.5 * ops(/^N5\.pista/).length + 0.3 * (ctx.apresentados || 0), 2);
  v.misterio = sat(0.7 * (ctx.misteriosAbertos || 0) + (ctx.pistas || 0) + 0.3 * de('saber').filter((e) => e.observavel === 'oculto').length, 2);
  { // surpresa: só é fundamentada se o evento tem causa (o texto preparou); sem causa vale 0,4
    const fund = (e) => (e && e.causas && e.causas.length ? 1 : 0.4);
    const contra = res.filter((e) => { const ult = ctx.ultimoResultado?.(e.papeis?.objetivo); const bom = /^sim/.test(e.papeis?.resultado || ''); return ult != null && ult !== bom; });
    v.surpresa = INF ? (ctx.cenaInfo != null ? +(1 - Math.exp(-ctx.cenaInfo / 2.5)).toFixed(3) : INF.surpresa) : sat((arcos.reversoes || 0) + sum(de('desmentir'), fund) + 1.5 * (ctx.revelados || 0) + sum(contra, (e) => 0.6 * fund(e) * w(e)), 1.5);
  }
  v.emocao = sat((sum(emo, (f) => Math.abs(f.valencia)) + sum([...fer, ...cur], (e) => 0.5 * w(e)) + sum(rel, (e) => 0.2 * Math.abs(e.papeis?.delta ?? 0) * w(e))) / W, 3);
  v.conflitoInterno = sat(sum(de('escolher').filter((e) => e.papeis?.descartada), (e) => 0.4 * w(e)) + ops(/^N4\.dilema/).length + 0.5 * F.filter((f) => f.modo === 'regulada').length, 2);
  v.acao = sat(sum(E.filter((e) => FISICOS.has(e.tipo)), w) / W, 9);
  v.exposicao = sat((F.filter((f) => /^N1\./.test(f.op || '')).length + 0.5 * de('saber').filter((e) => e.observavel !== 'oculto').length) / W, 1.5);
  v.descoberta = sat(sum(de('saber'), w) * 0.5 + ops(/^N5\.(descoberta|pista)/).length * 0.5, 2);
  v.revelacao = sat(de('desmentir').length + 1.5 * (ctx.revelados || 0) + 0.7 * F.filter((f) => /^N5\.(desmistificacao|segredo)/.test(f.op || '')).length, 1);
  { const falantes = new Set(F.filter((f) => f.tipo === 'fala' && f.quem).map((f) => f.quem));
    v.intimidade = sat(sum(rel.filter((e) => (e.papeis?.delta ?? 0) > 0), (e) => e.papeis.delta * w(e)) + (falantes.size >= 2 ? 0.05 * F.filter((f) => f.tipo === 'fala').length : 0), 3); }
  { let alivio = 0; for (let i = 1; i < emo.length; i++) if (emo[i].valencia > 0.2 && emo[i - 1].valencia < -0.2) alivio++;
    v.comedia = sat(0.7 * F.filter((f) => /ironia|humor|piada/.test(f.fonte || '')).length + 0.5 * alivio, 1.5); }
  v.atmosfera = r3(3 * F.filter((f) => f.funcao === 'descrever' || f.tipo === 'descricao').length / Math.max(1, F.length) - 0.3);
  v.progressao = sat(sum(res, (e) => ({ sim: 1, simMas: 0.6 }[e.papeis?.resultado] || 0) * w(e)) + (arcos.avancos || 0) + 0.8 * (arcos.parciais || 0) + de('objetivo').filter((e) => e.papeis?.estado === 'concluido').length, 5);
  v.satisfacao = sat(0.6 * (q.respondidas || 0) + (ctx.pagas || 0) + 1.5 * (ctx.reveladosConsistentes || 0) + 1.5 * (arcos.resolvidos || 0), 4);
  v.frustracao = sat(sum(res, (e) => ({ nao: 0.7, naoEPior: 1 }[e.papeis?.resultado] || 0) * w(e)) + 0.6 * (q.perdidas || 0) + 1.5 * (arcos.frustrados || 0) + de('objetivo').filter((e) => ['frustrado', 'impossivel'].includes(e.papeis?.estado)).length, 3);
  v.descanso = r3((1 - v.tensao) * (1 - v.acao) * 0.7 + 0.3 * sat(sum(cur, w) + emo.filter((f) => f.valencia > 0.2).length * 0.3, 2));
  { // novidade: distância (Jaccard) entre a assinatura do trecho e a dos três anteriores
    const sig = new Set([...F.map((f) => 'o:' + (f.op || '')).filter((x) => x !== 'o:'), ...E.map((e) => 't:' + e.tipo), ...E.map((e) => 'l:' + (e.local || '')).filter((x) => x !== 'l:'), ...E.map((e) => 'a:' + (e.agente || '')).filter((x) => x !== 'a:')]);
    const ant = new Set((ctx.assinaturasAnteriores || []).flat()); let inter = 0; for (const x of sig) if (ant.has(x)) inter++;
    const uni = sig.size + ant.size - inter; v.novidade = r3(ant.size ? 1 - inter / Math.max(1, uni) : 0.5); v.__assinatura = [...sig];
  }
  v.complexidade = sat(new Set(E.filter((e) => narrados.has(e.id)).map((e) => e.agente).filter(Boolean)).size + 0.5 * (arcos.ativos || 0) + 0.2 * (q.abertasTotal || 0), 8);
  v.densidade = sat(E.filter((e) => narrados.has(e.id) && ((e.efeitos && e.efeitos.length) || ['resolver_cena', 'escolher', 'aposta'].includes(e.tipo))).length / W, 12);
  { const ant = ctx.intensosAnteriores || []; const agora = Math.max(v.tensao, v.acao, v.emocao) > 0.8 ? 1 : 0; v.saturacao = r3((agora + ant.slice(-2).reduce((a, x) => a + x, 0)) / 3 * (agora ? 1 : 0.5)); v.__intenso = agora; }
  v.preparacao = sat(0.8 * (ctx.preparadas || 0) + 0.5 * (ctx.pistas || 0) + 0.4 * F.filter((f) => /^N8\.pendencia/.test(f.op || '')).length + 0.2 * (q.abertas || 0), 2);
  { const nuc = F.filter((f) => ['nucleo', 'obstaculo', 'acao', 'selecao'].includes(f.tipo)); v.direcionamento = r3(0.5 * (ctx.focoMoveu ? 1 : 0) + 0.5 * Math.min(1, 3 * (nuc.length ? nuc.filter((f) => f.objetivo || f.central).length / nuc.length : 0))); }
  v.impacto = sat(sum(fer, w) + 1.5 * de('objetivo').filter((e) => ['concluido', 'frustrado', 'impossivel', 'abandonado'].includes(e.papeis?.estado)).length + 2 * (arcos.climax || 0) + sum(rel, (e) => 0.3 * Math.abs(e.papeis?.delta ?? 0) * w(e)) + 0.2 * sum(de('mudar_estado'), w), 8);
  { const ids = new Set(E.map((e) => e.id)); const comCausa = E.filter((e) => (e.causas || []).some((c) => !ids.has(c))); const antigas = q.respondidasAntigas || 0;
    v.continuidade = r3(E.length ? 0.8 * sat(comCausa.length / E.length, 0.25) + Math.min(0.2, 0.1 * antigas) : 0); }
  for (const k of DIMENSOES) v[k] = r3(v[k]);
  return v;
}

/**
 * Medidor da obra. `medirCapitulo(cap, entrada)` mede o capítulo e as suas cenas; guarda a janela dos últimos
 * capítulos, a soma por arco (capítulos em que o arco se moveu) e a soma da obra.
 */
export function criarDimensoes({ janela = 60, maxArcos = 60, genero = 'drama', metasUniverso = null } = {}) {
  const G = metasDoGenero(genero, metasUniverso);
  const caps = []; // { cap, dims, cenas: [dims] }
  const ARCO = {}; // id → { n, soma: {}, pico: {} }
  const OBRA = { n: 0, soma: {}, soma2: {} };
  const MEM = { assinaturas: [], intensos: [], ultimo: {} }; // últimos trechos (novidade, saturação) e último resultado por objetivo (surpresa)
  function medirCapitulo(cap, { frases = [], eventos = [], palavras = 0, ctx = {}, arcosMovidos = [], seguido = null, cenasPlano = [] } = {}) {
    if (typeof ctx.apresentadosTotal === 'number') { ctx = { ...ctx, apresentados: Math.max(0, ctx.apresentadosTotal - (MEM.apresentados || 0)) }; MEM.apresentados = ctx.apresentadosTotal; }
    const ultimoResultado = (obj) => (obj && obj in MEM.ultimo ? MEM.ultimo[obj] : null);
    // cenas: frases por idxCena, eventos por instante.cena (contexto do capítulo, assinatura encadeada cena a cena)
    const idx = [...new Set(frases.map((f) => f.idxCena).filter((x) => x != null))].sort((a, b) => a - b);
    const cenas = []; let assin = MEM.assinaturas.slice(-3), intens = MEM.intensos.slice(-2);
    for (const i of idx) {
      const fs = frases.filter((f) => f.idxCena === i); const es = eventos.filter((e) => e.instante?.cena === i);
      const d = medirTrecho({ frases: fs, eventos: es }, { ...ctx, cenaInfo: ctx.surpresaCena ? ctx.surpresaCena(i) : null, ultimoResultado, assinaturasAnteriores: assin, intensosAnteriores: intens, arcos: { ...(ctx.arcos || {}), reversoes: 0, avancos: 0, parciais: 0, resolvidos: 0, frustrados: 0, climax: 0 }, questoes: { ...(ctx.questoes || {}), respondidas: 0, perdidas: 0, abertas: 0 }, pistas: 0, revelados: 0, reveladosConsistentes: 0, pagas: 0, preparadas: 0 });
      assin = [...assin.slice(-2), d.__assinatura]; intens = [...intens.slice(-1), d.__intenso]; delete d.__assinatura; delete d.__intenso; cenas.push(d);
      d.__tipo = cenasPlano[i] ?? fs.find((f) => typeof f.cena === 'string')?.cena ?? 'outra'; // cena fora do plano (o fecho da obra): o tipo que as frases dizem
    }
    const d = medirTrecho({ frases, eventos, palavras }, { ...ctx, ultimoResultado, assinaturasAnteriores: MEM.assinaturas.slice(-3), intensosAnteriores: MEM.intensos.slice(-2) });
    MEM.assinaturas.push(d.__assinatura); MEM.intensos.push(d.__intenso); delete d.__assinatura; delete d.__intenso;
    if (MEM.assinaturas.length > 3) MEM.assinaturas.shift(); if (MEM.intensos.length > 2) MEM.intensos.shift();
    for (const e of eventos) if (e.tipo === 'resolver_cena' && e.papeis?.objetivo) MEM.ultimo[e.papeis.objetivo] = /^sim/.test(e.papeis.resultado || '');
    { const ks = Object.keys(MEM.ultimo); if (ks.length > 200) for (const k of ks.slice(0, ks.length - 200)) delete MEM.ultimo[k]; }
    // metas: capítulo (gênero + arco seguido) e cenas (+ tipo da cena); erro = alvo − observado
    // guarda só o que define o alvo (arco seguido e tipo de cada cena); alvo, erro e recomendações saem na exportação
    const seg = seguido ? { arco: seguido.arco, fase: seguido.fase, tipo: seguido.tipo ?? null } : null; const alvo = alvoCapitulo(G.alvo, seg);
    for (const c of cenas) { c.tipo = c.__tipo; delete c.__tipo; }
    caps.push({ cap, ...d, cenas, seguido: seg }); if (caps.length > janela) caps.shift();
    OBRA.na = OBRA.na || {}; for (const k of DIMENSOES) OBRA.na[k] = +((OBRA.na[k] || 0) + alvo[k]).toFixed(3);
    OBRA.n++; for (const k of DIMENSOES) { OBRA.soma[k] = +((OBRA.soma[k] || 0) + d[k]).toFixed(3); OBRA.soma2[k] = +((OBRA.soma2[k] || 0) + d[k] * d[k]).toFixed(4); }
    for (const id of arcosMovidos) { const A = (ARCO[id] ||= { n: 0, soma: {}, pico: {}, alvo: {} }); A.n++; A.ult = cap; A.alvo ||= {}; for (const k of DIMENSOES) { A.soma[k] = +((A.soma[k] || 0) + d[k]).toFixed(3); A.pico[k] = Math.max(A.pico[k] || 0, d[k]); A.alvo[k] = +((A.alvo[k] || 0) + alvo[k]).toFixed(3); } }
    // memória limitada: só os arcos que se moveram por último guardam o detalhe (os demais ficam contados)
    { const ids = Object.keys(ARCO); if (ids.length > maxArcos) { ids.sort((a, b) => ARCO[a].ult - ARCO[b].ult); for (const id of ids.slice(0, ids.length - maxArcos)) { delete ARCO[id]; OBRA.arcosForaDaJanela = (OBRA.arcosForaDaJanela || 0) + 1; } } }
    return d;
  }
  const media = (S, n) => Object.fromEntries(DIMENSOES.map((k) => [k, +((S[k] || 0) / Math.max(1, n)).toFixed(3)]));
  function exportar() {
    return {
      dimensoes: DIMENSOES, fontes: FONTES_DIMENSAO,
      capitulos: caps.map((c) => {
        const { cenas, seguido, ...obs } = c; const alvo = alvoCapitulo(G.alvo, seguido); const erro = erroDe(alvo, obs); const em = (e) => +(DIMENSOES.reduce((a, k) => a + Math.abs(e[k]), 0) / DIMENSOES.length).toFixed(3);
        return { ...obs, cenas: cenas.map(({ tipo, ...x }) => { const ec = erroDe(alvoCena(alvo, tipo), x); return { ...x, meta: { tipo, erro: ec, erroMedio: em(ec) } }; }), meta: { seguido: seguido ? { ...seguido } : null, alvo, erro, recomendacoes: recomendar(erro).slice(0, 4), erroMedio: em(erro) } };
      }),
      arcos: Object.fromEntries(Object.entries(ARCO).map(([id, A]) => { const m = media(A.soma, A.n), al = media(A.alvo || {}, A.n), er = erroDe(al, m); return [id, { capitulos: A.n, media: m, pico: Object.fromEntries(DIMENSOES.map((k) => [k, +(A.pico[k] || 0).toFixed(3)])), alvo: al, erro: er, recomendacoes: recomendar(er).slice(0, 4) }]; })),
      genero: G.genero, alvoGenero: { ...G.alvo },
      obra: { capitulos: OBRA.n, arcosForaDaJanela: OBRA.arcosForaDaJanela || 0, media: media(OBRA.soma, OBRA.n), alvo: media(OBRA.na || {}, OBRA.n), erro: erroDe(media(OBRA.na || {}, OBRA.n), media(OBRA.soma, OBRA.n)), desvio: Object.fromEntries(DIMENSOES.map((k) => { const m = (OBRA.soma[k] || 0) / Math.max(1, OBRA.n); return [k, +Math.sqrt(Math.max(0, (OBRA.soma2[k] || 0) / Math.max(1, OBRA.n) - m * m)).toFixed(3)]; })) },
    };
  }
  return exporEstado({ medirCapitulo, exportar, ultimo: () => caps[caps.length - 1] ?? null, ultimos: (n) => caps.slice(-n), alvoDe: (seguido) => alvoCapitulo(G.alvo, seguido) }, { caps, ARCO, OBRA, MEM });
}
