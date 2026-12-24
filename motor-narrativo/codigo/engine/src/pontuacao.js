/**
 * Fase 7 · pontuação multidimensional (seção 50), restrições obrigatórias (49) e calibração das métricas.
 *
 * Nove dimensões com pesos iniciais da especificação (coerência causal 18, continuidade 17, personagens 15,
 * naturalidade 15, coesão 10, diálogos 8, relevância 7, impacto emocional 5, diversidade 5). Cada dimensão parte de
 * medidas próprias, independentes entre si, e perde pontos pelas ocorrências dos críticos que pesam nela (por mil
 * palavras: texto longo não dilui erro, e diversidade acima da faixa humana não ganha ponto). Toda dimensão
 * registra os motivos. Violação de restrição obrigatória põe um teto na nota: estilo não compensa contradição.
 *
 * Calibração: cada dimensão é testada contra versões estragadas do mesmo capítulo (frases embaralhadas, erros de
 * concordância, frases duplicadas, respostas apagadas, texto inchado, vocabulário raro artificial). A
 * discriminação (AUC: chance de o original ganhar do estragado) ajusta os pesos; as versões ficam registradas.
 */
import { VALIDACAO_HUMANA } from './dados/validacao-humana.js';
import { medirTexto, avaliarQualidade, FAIXA_HUMANA } from './qualidade.js';
import { criticarCapitulo } from './criticas.js';
import { repeticaoSemantica } from './semantica.js';

/**
 * v5.28 · P11-C-01: comparação lexicográfica — restrições antes de preferências. Menos violações duras vence sempre;
 * a nota (estilo e as demais preferências) só desempata entre os que violam o mesmo tanto. Violação inválida (NaN,
 * ausente num objeto que diz ter violações) conta como infinita; nota inválida como a pior. → < 0 se a for melhor.
 */
export function compararLexicografico(a, b) {
  const v = (x) => { const d = x?.duras ?? (Array.isArray(x?.violacoes) ? x.violacoes.length : 0); return typeof d === 'number' && Number.isFinite(d) && d >= 0 ? d : Infinity; };
  const n = (x) => (typeof x?.total === 'number' && Number.isFinite(x.total) ? x.total : -Infinity);
  const dv = v(a) - v(b); if (dv) return Number.isNaN(dv) ? 0 : dv;
  const dn = n(b) - n(a); return Number.isNaN(dn) ? 0 : dn;
}
/** Escolhe entre candidatos { duras|violacoes, total } pela ordem lexicográfica, com o motivo. A ordem entre iguais é a de entrada. */
export function escolherLexicografico(cands = []) {
  if (!cands.length) return { melhor: null, ordem: [], motivo: 'nenhum candidato' };
  const ordem = cands.map((c, i) => [c, i]).sort((x, y) => compararLexicografico(x[0], y[0]) || x[1] - y[1]).map(([c]) => c);
  const [m, s] = ordem; const dur = (x) => x.duras ?? x.violacoes?.length ?? 0;
  const motivo = !s ? 'único candidato' : dur(m) < dur(s) ? `violou menos restrições duras (${dur(m)} contra ${dur(s)})` : `${dur(m) ? `${dur(m)} violações duras como o segundo` : 'sem violações duras'}; venceu pela nota (${m.total} contra ${s.total})`;
  return { melhor: m, ordem, motivo };
}
/**
 * v5.33 · P11-C-02: fronteira de Pareto entre candidatos válidos. Válidos são os que violam o mínimo de restrições duras
 * (a ordem lexicográfica vem antes). Entre eles, um candidato é dominado se outro é pelo menos tão bom em todas as
 * dimensões e melhor em alguma. → { validos, fronteira, dominados: [{ candidato, por }] }
 */
export function fronteiraDePareto(cands = [], dims = []) {
  const dur = (x) => { const d = x?.duras ?? x?.violacoes?.length ?? 0; return Number.isFinite(d) && d >= 0 ? d : Infinity; };
  const val = (x, d) => (Number.isFinite(x?.[d]) ? x[d] : -Infinity);
  const min = Math.min(...cands.map(dur)); const validos = cands.filter((c) => dur(c) === min && min !== Infinity);
  const domina = (a, b) => dims.every((d) => val(a, d) >= val(b, d)) && dims.some((d) => val(a, d) > val(b, d));
  const dominados = []; const fronteira = [];
  for (const c of validos) { const por = validos.find((o) => o !== c && domina(o, c)); if (por) dominados.push({ candidato: c, por }); else fronteira.push(c); }
  return { validos, fronteira, dominados };
}
/** Escolhe na fronteira de Pareto pela soma pesada das dimensões (desempate pela ordem de entrada). Nunca escolhe dominado. */
export function escolherNaFronteira(cands = [], dims = [], pesos = {}) {
  const F = fronteiraDePareto(cands, dims); if (!F.fronteira.length) return { melhor: null, ...F, motivo: 'nenhum candidato válido' };
  const nota = (c) => dims.reduce((s, d) => s + (pesos[d] ?? 1) * (Number.isFinite(c[d]) ? c[d] : 0), 0);
  const melhor = F.fronteira.reduce((m, c) => (nota(c) > nota(m) ? c : m));
  return { melhor, ...F, motivo: `${F.fronteira.length} na fronteira, ${F.dominados.length} dominados descartados; venceu pela soma pesada (${+nota(melhor).toFixed(3)})` };
}
/** Revisão: a tentativa é aceita se não for pior pela ordem lexicográfica (tirar uma contradição dura vale mais que nota). */
export const aceitaRevisao = (atual, tentativa) => compararLexicografico(tentativa, atual) <= 0;

export const PESOS_INICIAIS = { causal: 18, continuidade: 17, personagens: 15, naturalidade: 15, coesao: 10, dialogos: 8, relevancia: 7, emocional: 5, diversidade: 5 };
export const NOMES_DIMENSAO = { causal: 'coerência causal', continuidade: 'continuidade e consistência', personagens: 'personagens e motivações', naturalidade: 'naturalidade linguística', coesao: 'coesão textual', dialogos: 'qualidade dos diálogos', relevancia: 'relevância narrativa', emocional: 'impacto emocional', diversidade: 'diversidade' };
const lim = (x) => Math.max(0, Math.min(100, x));
const FUNCIONAIS = new Set(['nucleo', 'obstaculo', 'fala', 'interferencia', 'consequencia', 'orientacao', 'pista', 'aposta', 'sequela', 'pendencia', 'exposicao', 'incidente', 'memoria']);

/**
 * Pontua um capítulo. ocorrencias: as dos 24 críticos (se não vierem, são calculadas). est: estado para os críticos.
 * Devolve { total, dimensoes: { d: { nota, motivos } }, teto, duras, ocorrencias }.
 */
export function pontuarCapitulo(cap, { est = {}, ocorrencias = null, pesos = PESOS_INICIAIS } = {}) {
  const ocs = ocorrencias || criticarCapitulo(cap, est);
  const F = (cap.frases || []).filter((f) => f.tipo !== 'quebra');
  const texto = cap.texto || F.map((f) => f.texto).join(' ');
  const m = medirTexto(texto); const pal = Math.max(1, m.palavras);
  const pena = (dim) => { const os = ocs.filter((o) => o.dimensao === dim); const p = os.reduce((a, o) => a + o.impacto, 0) * 1000 / pal; return { p, os }; };
  const D = {}; const mot = (d, s) => (D[d].motivos.push(s));
  const nova = (d, base, motivo) => { D[d] = { nota: base, motivos: [motivo] }; const { p, os } = pena(d); if (p) { const q = Math.min(60, p * 8); D[d].nota -= q; mot(d, `${os.length} ocorrência(s) dos críticos (${[...new Set(os.map((o) => o.codigo))].slice(0, 4).join(', ')}): −${q.toFixed(1)}`); } D[d].nota = +lim(D[d].nota).toFixed(1); };
  // causal: fração de acontecimentos importantes do capítulo com causa no grafo
  { const c = est.causal || {}; const base = c.significativosNoCap ? 100 * (1 - (c.semCausaNoCap || 0) / c.significativosNoCap) : 85; nova('causal', base, c.significativosNoCap ? `${c.significativosNoCap - (c.semCausaNoCap || 0)} de ${c.significativosNoCap} acontecimentos com causa` : 'sem dados do grafo: base 85'); }
  nova('continuidade', 100, 'parte de 100 e perde por contradição de tempo, lugar, posse, cânone e conhecimento');
  { // v6 · BUG-019 / seção 96: ausência de evidência não é validação — sem metadados, a dimensão é parcialmente desconhecida
    const fontes = { mortosAntes: !!est.mortosAntes, eventosCap: !!est.eventosCap, contratosCap: !!est.contratosCap, misterios: !!est.misterios };
    const cob = Object.values(fontes).filter(Boolean).length / 4; D.continuidade.cobertura = cob;
    if (cob < 1) { const teto0 = 100 - 20 * (1 - cob); if (D.continuidade.nota > teto0) D.continuidade.nota = teto0; mot('continuidade', `cobertura ${Math.round(cob * 100)}%: sem dados de ${Object.entries(fontes).filter(([, v]) => !v).map(([k]) => k).join(', ')} (o resto é desconhecido, não válido)`); } }
  // personagens: falas com ato e emoções atribuídas a quem existe
  { const comAto = F.filter((f) => f.tipo === 'fala' && f.ato).length, falas = F.filter((f) => f.tipo === 'fala').length; nova('personagens', 85 + (falas ? 15 * comAto / falas : 7.5), falas ? `${comAto} de ${falas} falas com intenção (ato de fala) definida` : 'capítulo sem falas'); }
  // naturalidade: as medidas de faixa humana (sem críticos)
  { const q = avaliarQualidade(texto, { semCriticos: true }); nova('naturalidade', q.base, `medidas contra a faixa de prosa humana: ${q.base}`); }
  // coesão: eco entre frases vizinhas dentro da faixa, junções com relação conhecida
  { const j = F.filter((f) => f.juncao).length; const ecoOk = m.eco <= FAIXA_HUMANA.eco[1] ? 100 : Math.max(40, 100 - (m.eco - FAIXA_HUMANA.eco[1]) * 15); nova('coesao', ecoOk, `eco entre frases vizinhas ${m.eco?.toFixed?.(2) ?? m.eco} (faixa ${FAIXA_HUMANA.eco.join('–')})${j ? `; ${j} junções com relação` : ''}`); }
  // diálogos: perguntas respondidas e variedade de atos
  { const falas = F.filter((f) => f.tipo === 'fala'); let perg = 0, resp = 0; for (let k = 0; k < F.length; k++) if (F[k].tipo === 'fala' && /\?(\s*—|$)/.test(F[k].texto)) { perg++; if (F.slice(k + 1, k + 4).some((g) => (g.tipo === 'fala' && g.quem !== F[k].quem) || /desvio|pergunta|respond/.test((g.fonte || '') + g.texto))) resp++; }
    const atos = new Set(falas.map((f) => f.ato).filter(Boolean)).size;
    nova('dialogos', falas.length ? 55 + 30 * (perg ? resp / perg : 1) + Math.min(15, atos * 1.5) : 75, falas.length ? `${resp} de ${perg} perguntas respondidas; ${atos} atos de fala diferentes` : 'capítulo sem diálogo: neutro (75)'); }
  // relevância: frases com função narrativa
  { const fun = F.filter((f) => FUNCIONAIS.has(f.tipo)).length; const fr = fun / Math.max(1, F.length); nova('relevancia', 60 + Math.min(40, fr * 160), `${(100 * fr).toFixed(0)}% das frases com função narrativa (desfecho, obstáculo, fala, consequência…)`); }
  // impacto emocional: densidade de emoção numa faixa (nem ausente, nem em toda frase) e amplitude de valência
  { const em = F.filter((f) => f.tipo === 'emocao' || f.emocao); const dens = em.length / Math.max(1, F.length); const vals = em.map((f) => f.valencia).filter((v) => v != null); const amp = vals.length ? Math.max(...vals) - Math.min(...vals) : 0;
    const base = (dens >= 0.03 && dens <= 0.15 ? 70 : dens < 0.03 ? 40 + dens * 1000 : Math.max(40, 70 - (dens - 0.15) * 200)) + Math.min(30, amp * 15); nova('emocional', base, `${(100 * dens).toFixed(1)}% de frases de emoção; amplitude de valência ${amp.toFixed(2)}`); }
  // diversidade: variedade de vocabulário e repetição de sentido — acima da faixa humana não ganha ponto
  { const r = repeticaoSemantica(cap.frases || []); const mt = m.mattr >= FAIXA_HUMANA.mattr[0] ? 100 : Math.max(50, 100 - (FAIXA_HUMANA.mattr[0] - m.mattr) * 600); nova('diversidade', mt - Math.min(30, r.porMil * 2), `variedade ${m.mattr?.toFixed?.(3)} (sem bônus acima da faixa ${FAIXA_HUMANA.mattr.join('–')}); repetição de sentido ${r.porMil}‰`); }
  // v4.48 · P11-B-01 / seção 96: cada dimensão diz se foi verificada. Sem dados não é válido nem nota máxima: a dimensão fica
  // "desconhecido" (ou "nao_aplicavel"), sem nota, e sai do total; o total traz a cobertura (fração do peso verificada)
  { const falas = F.filter((f) => f.tipo === 'fala').length, temDados = {
      causal: !!est.causal?.significativosNoCap, continuidade: true, personagens: falas > 0, naturalidade: F.length > 0, coesao: F.length > 1,
      dialogos: falas > 0, relevancia: F.length > 0, emocional: F.length > 0, diversidade: F.length > 0 };
    const naoAplica = { personagens: 'capítulo sem falas', dialogos: 'capítulo sem diálogo' };
    for (const d of Object.keys(D)) { const x = D[d]; const n = ocs.filter((o) => o.dimensao === d).length;
      if (!temDados[d]) { x.estado = naoAplica[d] ? 'nao_aplicavel' : 'desconhecido'; x.notaSemDados = x.nota; x.nota = null; mot(d, naoAplica[d] ? `não aplicável: ${naoAplica[d]}` : 'desconhecido: sem dados para verificar (não conta no total)'); }
      else x.estado = n ? 'invalido' : x.cobertura != null && x.cobertura < 1 ? 'valido_parcial' : 'valido'; } }
  const somaP = Object.values(pesos).reduce((a, x) => a + x, 0);
  const pesoConhecido = Object.entries(pesos).reduce((a, [d, w]) => a + (D[d]?.nota != null ? w : 0), 0);
  let total = Object.entries(pesos).reduce((a, [d, w]) => a + w * (D[d]?.nota ?? 0), 0) / Math.max(1e-9, pesoConhecido);
  const duras = ocs.filter((o) => o.dura); const teto = duras.length ? Math.max(30, 60 - 5 * (duras.length - 1)) : 100;
  total = Math.min(total, teto);
  return { total: +total.toFixed(1), validacaoHumana: VALIDACAO_HUMANA.estado, /* v4.64 · BUG-034: a nota diz se foi validada por leitores */ cobertura: +(pesoConhecido / somaP).toFixed(3), estados: Object.fromEntries(Object.entries(D).map(([d, x]) => [d, x.estado])), teto, duras: duras.length, motivoTeto: duras.length ? `restrição obrigatória violada (${[...new Set(duras.map((o) => o.codigo))].join(', ')}): teto ${teto}` : null, dimensoes: D, pesos, ocorrencias: ocs };
}

// ───────── calibração: versões estragadas do capítulo ─────────
const GENERO_TROCA = [['o ', 'a '], ['velho', 'velha'], ['vazio', 'vazia'], ['fechado', 'fechada'], ['frio', 'fria'], ['quieto', 'quieta']];
export const ESTRAGOS = {
  embaralhar: (F, rnd) => { const a = [...F]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
  concordancia: (F, rnd) => F.map((f) => (f.tipo !== 'fala' && rnd() < 0.15 ? { ...f, texto: f.texto.replace(/\b(o|a) (\p{Ll}{4,}(?:o|a|e|em|ão|z|r|l))\b/u, (m0, d, n) => `${d === 'o' ? 'a' : 'o'} ${n}`).replace(/\b(A|O) (\p{Ll}+) (ficava|estava|era|parecia) (\p{Ll}+?)(o|a)\b/u, (m0, art, n, v, adj, g) => `${art} ${n} ${v} ${adj}${g === 'o' ? 'a' : 'o'}`).replace(/\b(os|as) (\p{Ll}+s) (ficava|estava|era)\b/u, '$1 $2 $3') } : f)),
  duplicar: (F, rnd) => F.flatMap((f) => (f.tipo !== 'fala' && f.tipo !== 'quebra' && rnd() < 0.12 ? [f, { ...f }] : [f])),
  semResposta: (F) => F.filter((f, i) => !(f.tipo === 'fala' && F[i - 1]?.tipo === 'fala' && /\?(\s*—|$)/.test(F[i - 1].texto))),
  inchar: (F) => [...F, ...F.filter((f) => f.tipo === 'descricao' || f.tipo === 'acao').slice(0, 40).map((f) => ({ ...f }))],
  vocabularioRaro: (F, rnd) => { const raras = ['inefável', 'umbráculo', 'pervicaz', 'cerúleo', 'nefelibata', 'idiossincrático', 'quimérico', 'perene', 'lânguido', 'efêmero']; return F.map((f) => (rnd() < 0.3 ? { ...f, texto: f.texto.replace(/\b(\p{Ll}{5,})\b/u, () => raras[Math.floor(rnd() * raras.length)]) } : f)); },
};
const montarTexto = (F) => F.map((f) => f.texto).join(' ');

/**
 * Discriminação (AUC) de cada dimensão, do total e do avaliador antigo contra cada estrago.
 * caps: capítulos com frases; devolve { auc: { estrago: { dimensao|total|antigo: auc } }, pesosCalibrados }.
 */
export function calibrar(caps, { rnd = Math.random, pesos = PESOS_INICIAIS, est = () => ({}), busca = 3000 } = {}) {
  const D = Object.keys(pesos); const dims = [...D, 'total', 'antigo']; const ganhos = {}; const n = {}; const pares = {};
  for (const [nome, estragar] of Object.entries(ESTRAGOS)) {
    ganhos[nome] = Object.fromEntries(dims.map((d) => [d, 0])); n[nome] = 0; pares[nome] = [];
    for (const c of caps) {
      const orig = pontuarCapitulo(c, { est: est(c), pesos }); const F2 = estragar(c.frases, rnd); const c2 = { ...c, frases: F2, texto: montarTexto(F2) };
      const ruim = pontuarCapitulo(c2, { est: est(c), pesos });
      const ant = [avaliarQualidade(c.texto).nota, avaliarQualidade(c2.texto).nota];
      n[nome]++; pares[nome].push([D.map((d) => orig.dimensoes[d].nota), D.map((d) => ruim.dimensoes[d].nota), orig.teto, ruim.teto]);
      for (const d of D) ganhos[nome][d] += orig.dimensoes[d].nota > ruim.dimensoes[d].nota ? 1 : orig.dimensoes[d].nota === ruim.dimensoes[d].nota ? 0.5 : 0;
      ganhos[nome].total += orig.total > ruim.total ? 1 : orig.total === ruim.total ? 0.5 : 0;
      ganhos[nome].antigo += ant[0] > ant[1] ? 1 : ant[0] === ant[1] ? 0.5 : 0;
    }
  }
  const auc = Object.fromEntries(Object.entries(ganhos).map(([e, g]) => [e, Object.fromEntries(Object.entries(g).map(([d, v]) => [d, +(v / n[e]).toFixed(3)]))]));
  const disc = Object.fromEntries(D.map((d) => [d, Object.values(auc).reduce((a, x) => a + (x[d] - 0.5), 0) / Object.keys(auc).length]));
  // pesos calibrados: busca aleatória em torno da hipótese inicial. Objetivo = pior AUC entre os estragos (anti-gaming:
  // nenhum estrago pode ganhar nota) + 0,25 × AUC média − afastamento da hipótese inicial. Pesos entre 1/3 e 3× o inicial.
  const somaP = D.reduce((a, d) => a + pesos[d], 0);
  const aucDe = (w) => { const sw = w.reduce((a, x) => a + x, 0); const r = {}; for (const [e, ps] of Object.entries(pares)) { let g = 0; for (const [o, b, to, tb] of ps) { const so = Math.min(to, o.reduce((a, x, k) => a + x * w[k], 0) / sw), sb = Math.min(tb, b.reduce((a, x, k) => a + x * w[k], 0) / sw); g += so > sb + 1e-9 ? 1 : Math.abs(so - sb) <= 1e-9 ? 0.5 : 0; } r[e] = g / ps.length; } return r; };
  const objetivo = (w) => { const a = Object.values(aucDe(w)); const dist = D.reduce((s, d, k) => s + Math.abs(Math.log(w[k] / pesos[d])), 0) / D.length; return Math.min(...a) + 0.25 * a.reduce((x, y) => x + y, 0) / a.length - 0.02 * dist; };
  let melhor = D.map((d) => pesos[d]); let vMelhor = objetivo(melhor); const inicial = { auc: aucDe(melhor), objetivo: vMelhor };
  for (let it = 0; it < busca; it++) { const base = it % 3 === 0 ? D.map((d) => pesos[d]) : melhor; const w = base.map((x, k) => Math.min(3 * pesos[D[k]], Math.max(pesos[D[k]] / 3, x * Math.exp((rnd() - 0.5) * (it < busca / 2 ? 1.6 : 0.6))))); const v = objetivo(w); if (v > vMelhor) { vMelhor = v; melhor = w; } }
  const sw = melhor.reduce((a, x) => a + x, 0);
  const pesosCalibrados = Object.fromEntries(D.map((d, k) => [d, +(melhor[k] * somaP / sw).toFixed(2)]));
  const aucCal = aucDe(D.map((d) => pesosCalibrados[d]));
  for (const e of Object.keys(auc)) auc[e].totalCalibrado = +aucCal[e].toFixed(3);
  return { auc, discriminacao: disc, pesosCalibrados, objetivo: { inicial: +inicial.objetivo.toFixed(3), calibrado: +vMelhor.toFixed(3) } };
}
