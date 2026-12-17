/**
 * v4.64 · BUG-034 (seções 101 e 105): validação humana da calibração dos avaliadores.
 *
 * Os avaliadores automáticos (avaliarQualidade, pontuarCapitulo) foram calibrados só contra estragos sintéticos; isso
 * mede se distinguem o texto bom do estragado, não se concordam com leitores. Este módulo é o caminho para a validação
 * humana cega:
 *   1. montarPacote: trechos de capítulos, metade estragada (os mesmos estragos da calibração), embaralhados, com ids
 *      anônimos; o gabarito (de onde veio cada trecho) fica separado.
 *   2. a página de avaliação (tools/avaliacao-humana/gerar-pagina.mjs) mostra os trechos sem nenhuma pista e recolhe
 *      notas de 1 a 5 por dimensão; exporta um JSON.
 *   3. analisarAvaliacoes: concordância entre avaliadores (alfa de Krippendorff, intervalar), correlação de Spearman
 *      entre a média humana e o avaliador automático por dimensão, com intervalo por bootstrap, separada em conjunto de
 *      calibração e de validação; e se os humanos percebem os estragos (AUC humana).
 *   4. estadoValidacao: só diz "validado" com amostra suficiente, concordância aceitável e correlação positiva no
 *      conjunto de validação. Sem dados humanos, diz isso — nenhuma nota do motor é apresentada como validada por pessoas.
 *
 * Nada aqui inventa avaliações. Os testes usam avaliadores simulados, marcados como tais, só para conferir a matemática.
 */

export const PROTOCOLO_HUMANO = Object.freeze({
  versao: 'h1',
  escala: [1, 5],
  // dimensões da seção 101 que um leitor consegue julgar num trecho curto, com a dimensão do avaliador automático que corresponde
  dimensoes: [
    { id: 'clareza', pergunta: 'Dá para entender o que acontece?', automatica: 'coesao' },
    { id: 'prosa', pergunta: 'O texto soa natural, como escrito por uma pessoa?', automatica: 'naturalidade' },
    { id: 'interesse', pergunta: 'Você continuaria lendo?', automatica: 'relevancia' },
    { id: 'personagens', pergunta: 'Os personagens agem de modo coerente?', automatica: 'personagens' },
    { id: 'dialogos', pergunta: 'Os diálogos funcionam (perguntas respondidas, falas plausíveis)?', automatica: 'dialogos' },
    { id: 'variedade', pergunta: 'O texto evita repetir as mesmas frases e construções?', automatica: 'diversidade' },
  ],
  instrucoes: 'Leia cada trecho e dê uma nota de 1 (muito ruim) a 5 (muito bom) para cada pergunta. Não há trechos "certos": alguns foram alterados, outros não, e você não sabe quais. Não tente adivinhar a origem; avalie o que leu.',
  minimos: { avaliadores: 3, itens: 24, alfa: 0.4 },
});

// ───────── pacote cego ─────────
/**
 * caps: capítulos com frases. estragos: { nome: (F, rnd) => F2 }. Devolve { itens: [{ id, texto }], gabarito: { id: { cap, estrago } } }.
 * Cada capítulo dá um trecho de até `frasesPorTrecho` frases; metade dos trechos passa por um estrago.
 */
export function montarPacote(caps, { estragos = {}, rnd, frasesPorTrecho = 14, semente = 'pacote' } = {}) {
  const nomes = Object.keys(estragos); const itens = [], gabarito = {};
  caps.forEach((c, i) => {
    const F = (c.frases || []).filter((f) => f.texto && f.tipo !== 'quebra'); if (F.length < 6) return;
    const ini = Math.floor(rnd() * Math.max(1, F.length - frasesPorTrecho)); const trecho = F.slice(ini, ini + frasesPorTrecho);
    const estrago = i % 2 === 1 && nomes.length ? nomes[Math.floor(rnd() * nomes.length)] : null;
    const F2 = estrago ? estragos[estrago](trecho, rnd) : trecho;
    const id = idAnonimo(`${semente}|${i}`); itens.push({ id, texto: F2.map((f) => f.texto).join(' '), frases: F2 }); gabarito[id] = { cap: c.numero, indice: i, estrago };
  });
  for (let i = itens.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [itens[i], itens[j]] = [itens[j], itens[i]]; }
  return { protocolo: PROTOCOLO_HUMANO.versao, itens: itens.map(({ id, texto }) => ({ id, texto })), _frases: Object.fromEntries(itens.map((x) => [x.id, x.frases])), gabarito };
}
const idAnonimo = (s) => { let h = 2166136261; for (const ch of s) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return 'T' + (h >>> 0).toString(36).toUpperCase().padStart(7, '0'); };

// ───────── estatística ─────────
const media = (a) => a.reduce((x, y) => x + y, 0) / a.length;
const postos = (a) => { const o = a.map((v, i) => [v, i]).sort((x, y) => x[0] - y[0]); const r = new Array(a.length); for (let i = 0; i < o.length;) { let j = i; while (j + 1 < o.length && o[j + 1][0] === o[i][0]) j++; const m = (i + j) / 2 + 1; for (let k = i; k <= j; k++) r[o[k][1]] = m; i = j + 1; } return r; };
const pearson = (x, y) => { const mx = media(x), my = media(y); let c = 0, vx = 0, vy = 0; for (let i = 0; i < x.length; i++) { c += (x[i] - mx) * (y[i] - my); vx += (x[i] - mx) ** 2; vy += (y[i] - my) ** 2; } return vx && vy ? c / Math.sqrt(vx * vy) : 0; };
export const spearman = (x, y) => pearson(postos(x), postos(y));
/** Alfa de Krippendorff, métrica intervalar. dados: { item: [nota, nota, …] } (notas de avaliadores diferentes; faltantes omitidas). */
export function alfaKrippendorff(dados) {
  const unidades = Object.values(dados).filter((v) => v.length >= 2); const n = unidades.reduce((a, v) => a + v.length, 0); if (n < 2) return null;
  let Do = 0; for (const v of unidades) { let s = 0; for (let i = 0; i < v.length; i++) for (let j = 0; j < v.length; j++) if (i !== j) s += (v[i] - v[j]) ** 2; Do += s / (v.length - 1); } Do /= n;
  const todos = unidades.flat(); let De = 0; for (let i = 0; i < todos.length; i++) for (let j = 0; j < todos.length; j++) if (i !== j) De += (todos[i] - todos[j]) ** 2; De /= n * (n - 1);
  return De ? 1 - Do / De : null;
}
/** Intervalo de 95% por bootstrap (reamostra os itens). */
export function bootstrap(pares, estat, { rnd, n = 1000 } = {}) {
  const v = []; for (let b = 0; b < n; b++) { const amostra = pares.map(() => pares[Math.floor(rnd() * pares.length)]); const x = estat(amostra); if (Number.isFinite(x)) v.push(x); }
  v.sort((a, b) => a - b); return v.length ? [v[Math.floor(0.025 * v.length)], v[Math.floor(0.975 * v.length)]] : null;
}

// ───────── análise ─────────
/**
 * respostas: [{ avaliador, item, notas: { dimensao: 1..5 } }]; gabarito do pacote; automatico: { item: { dimensao: nota } }
 * (as notas do avaliador automático para os mesmos trechos). Divide os itens em calibração e validação (metade cada,
 * pela ordem do id). Devolve concordância, correlações com intervalo, AUC humana contra os estragos e o estado.
 */
export function analisarAvaliacoes(respostas, { gabarito = {}, automatico = {}, rnd, simuladas = false } = {}) {
  const P = PROTOCOLO_HUMANO; const avaliadores = new Set(respostas.map((r) => r.avaliador)); const itens = [...new Set(respostas.map((r) => r.item))].sort();
  const porDim = {};
  for (const d of P.dimensoes) {
    const dados = {}; for (const r of respostas) { const v = r.notas?.[d.id]; if (Number.isFinite(v)) (dados[r.item] ||= []).push(v); }
    const medias = Object.fromEntries(Object.entries(dados).map(([k, v]) => [k, media(v)]));
    const parte = (lista) => lista.filter((k) => medias[k] != null && automatico[k]?.[d.automatica] != null).map((k) => [medias[k], automatico[k][d.automatica]]);
    const cal = parte(itens.filter((_, i) => i % 2 === 0)), val = parte(itens.filter((_, i) => i % 2 === 1));
    const rho = (ps) => (ps.length >= 4 ? spearman(ps.map((p) => p[0]), ps.map((p) => p[1])) : null);
    porDim[d.id] = { automatica: d.automatica, alfa: alfaKrippendorff(dados), itens: Object.keys(dados).length,
      spearmanCalibracao: rho(cal), spearmanValidacao: rho(val), intervaloValidacao: val.length >= 6 ? bootstrap(val, (a) => rho(a), { rnd }) : null };
  }
  // os humanos percebem os estragos? (média geral do item: original > estragado)
  const mediaItem = Object.fromEntries(itens.map((k) => [k, media(respostas.filter((r) => r.item === k).flatMap((r) => Object.values(r.notas || {}).filter(Number.isFinite)))]));
  const orig = itens.filter((k) => gabarito[k] && !gabarito[k].estrago), estr = itens.filter((k) => gabarito[k]?.estrago);
  let g = 0, n = 0; for (const a of orig) for (const b of estr) { g += mediaItem[a] > mediaItem[b] ? 1 : mediaItem[a] === mediaItem[b] ? 0.5 : 0; n++; }
  const r = { protocolo: P.versao, simuladas, avaliadores: avaliadores.size, itens: itens.length, respostas: respostas.length, porDimensao: porDim, aucHumanaEstragos: n ? +(g / n).toFixed(3) : null };
  r.estado = estadoValidacao(r); return r;
}

/** "validado" só com amostra, concordância e correlação positiva fora da amostra em todas as dimensões com dados. */
export function estadoValidacao(r) {
  const m = PROTOCOLO_HUMANO.minimos;
  if (!r || !r.respostas) return 'sem avaliações humanas';
  if (r.simuladas) return 'simulação (não é validação humana)';
  if (r.avaliadores < m.avaliadores || r.itens < m.itens) return 'amostra insuficiente';
  const dims = Object.values(r.porDimensao).filter((d) => d.spearmanValidacao != null);
  if (!dims.length || dims.some((d) => (d.alfa ?? 0) < m.alfa)) return 'concordância insuficiente entre avaliadores';
  return dims.every((d) => d.spearmanValidacao > 0 && (d.intervaloValidacao?.[0] ?? -1) > 0) ? 'validado' : 'avaliador automático discorda dos humanos';
}

/** Estado quando não há nenhum dado humano (o que vai para VALIDACAO_CALIBRACAO.humana até haver). */
export const SEM_DADOS_HUMANOS = Object.freeze({ protocolo: PROTOCOLO_HUMANO.versao, estado: 'sem avaliações humanas', avaliadores: 0, itens: 0, respostas: 0,
  nota: 'As notas do motor foram calibradas só contra estragos sintéticos; nenhuma foi validada por leitores. Para validar: node tools/avaliacao-humana/gerar-pagina.mjs, avaliar às cegas, e node tools/avaliacao-humana/analisar.mjs.' });
