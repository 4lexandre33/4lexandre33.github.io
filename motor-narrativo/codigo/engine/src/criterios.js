/**
 * Critérios de avaliação (seção 144, P18-A-02) — separados das fontes motivacionais.
 *
 * A fonte diz O QUE move o agente (necessidade, dever, medo…); o critério diz COMO ele julga se uma opção vale a pena.
 * Aqui nada lê a fonte: um critério só olha a opção (o que custa, o que dá, a chance, o risco, o prazo, os recursos, os
 * valores que toca, quem vê, quem está envolvido…) e o agente (traços, valores, desejos, identidade, recursos, confiança).
 * Cada critério devolve uma nota (0–1, 1 = a favor da opção) e uma explicação em português; o peso de cada critério para
 * o agente vem dos traços (o prudente pesa o risco, o orgulhoso a reputação, o impulsivo quase não pesa a reversibilidade).
 *
 * Os 12 critérios da especificação estão em CRITERIOS (dados: nome, definição, peso base e o efeito de cada traço).
 * Um universo pode acrescentar critérios declarativos (entrada da opção, se inverte, explicações) por `estenderCriterios`.
 * Módulo sem estado: cada chamada é pura.
 */

const lim = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const r3 = (x) => +x.toFixed(3);
const num = (x, d) => (typeof x === 'number' && Number.isFinite(x) ? x : d);

/** Os 12 critérios (dados). `tracos`: quanto cada traço (0–1, centrado em 0,5) muda o peso do critério para o agente. */
export const CRITERIOS = Object.freeze({
  custoBeneficio: { nome: 'custo-benefício', definicao: 'o ganho esperado pesa mais que o que a opção custa', peso: 1.2, tracos: { ambicao: 0.4, inteligencia: 0.3 } },
  sucesso: { nome: 'probabilidade de sucesso', definicao: 'a chance de a opção dar certo', peso: 1, tracos: { prudencia: 0.4, risco: -0.4 } },
  risco: { nome: 'risco', definicao: 'o tamanho do dano se der errado (nota alta = pouco risco)', peso: 1, tracos: { prudencia: 0.8, risco: -0.8, impulsividade: -0.4 } },
  urgencia: { nome: 'urgência', definicao: 'quanto falta para ser tarde demais', peso: 0.8, tracos: { impulsividade: 0.4, paciencia: -0.4 } },
  viabilidade: { nome: 'viabilidade', definicao: 'há recursos e caminho para executar', peso: 1.1, tracos: { inteligencia: 0.3, disciplina: 0.3 } },
  identidade: { nome: 'coerência com a identidade', definicao: 'a opção combina com quem o agente acredita ser', peso: 0.9, tracos: { orgulho: 0.6, adaptabilidade: -0.4 } },
  moral: { nome: 'legitimidade moral', definicao: 'a opção respeita os valores do agente', peso: 1, tracos: { honestidade: 0.5, empatia: 0.3, lealdade: 0.2 } },
  reputacao: { nome: 'custo social e de reputação', definicao: 'o que os outros vão pensar, se virem', peso: 0.7, tracos: { orgulho: 0.6, sociabilidade: 0.4 } },
  oportunidade: { nome: 'oportunidade', definicao: 'a janela está aberta agora', peso: 0.7, tracos: { adaptabilidade: 0.4, criatividade: 0.2 } },
  custoOportunidade: { nome: 'custo de oportunidade', definicao: 'o que se perde de não fazer a melhor alternativa', peso: 0.8, tracos: { inteligencia: 0.4, ambicao: 0.2 } },
  reversibilidade: { nome: 'reversibilidade', definicao: 'dá para voltar atrás se der errado', peso: 0.6, tracos: { prudencia: 0.6, impulsividade: -0.6 } },
  confianca: { nome: 'confiança nos envolvidos', definicao: 'quem mais participa é de confiança', peso: 0.8, tracos: { empatia: 0.2, prudencia: 0.3, sociabilidade: 0.2 } },
});

/** Avaliadores embutidos dos 12 critérios: (opção, agente) → { nota, explicacao }. */
const AVALIAR = {
  custoBeneficio(o) {
    const b = num(o.beneficio, 0.5); const c = num(o.custo, 0.3); const n = lim(0.5 + (b - c) * 0.8);
    return { nota: n, explicacao: b >= c ? `o ganho (${pct(b)}) compensa o custo (${pct(c)})` : `custa mais (${pct(c)}) do que rende (${pct(b)})` };
  },
  sucesso(o) {
    const p = num(o.chance, 0.5);
    return { nota: p, explicacao: p >= 0.65 ? `deve dar certo (${pct(p)} de chance)` : p <= 0.35 ? `provavelmente falha (${pct(p)} de chance)` : `pode dar certo ou não (${pct(p)})` };
  },
  risco(o) {
    const r = num(o.risco, 0.3); const n = lim(1 - r);
    return { nota: n, explicacao: r >= 0.6 ? `se der errado, o dano é grande (${pct(r)})` : r <= 0.25 ? 'pouco a perder se der errado' : `há algum perigo (${pct(r)})` };
  },
  urgencia(o) {
    if (o.prazo == null || Number.isNaN(o.prazo)) return { nota: 0.4, explicacao: 'não há pressa' }; /* P15-B-01: prazo NaN = sem prazo */
    const p = Math.max(0, o.prazo); const n = lim(1 - p / 6);
    return { nota: n, explicacao: p <= 1 ? 'é agora ou nunca' : `há ${p} capítulos antes de ser tarde` };
  },
  viabilidade(o, a) {
    if (o.caminho === false) return { nota: 0.05, explicacao: 'não há caminho conhecido para fazer isso' };
    const precisa = num(o.recursos, 0); const tem = num(a.recursos, 0);
    const n = lim((o.caminho === true ? 0.75 : 0.55) + (precisa ? Math.min(0.25, (tem - precisa) * 0.12) : 0.15));
    return { nota: n, explicacao: precisa > tem ? `faltam recursos (tem ${tem}, precisa de ${precisa})` : o.caminho === true ? 'há um caminho e os meios para segui-lo' : 'parece possível com o que tem' };
  },
  identidade(o, a) {
    const tags = o.identidade || []; const ser = a.ser || {}; const des = a.desejos || {};
    const casa = tags.filter((t) => t in ser || (des[t] ?? 0) >= 6); const contra = tags.filter((t) => (des[t] ?? 5) <= 2);
    const n = lim(0.5 + 0.25 * casa.length - 0.25 * contra.length);
    return { nota: n, explicacao: casa.length ? `é coisa de quem ${a.ser?.[casa[0]] ? 'quer ' + a.ser[casa[0]] : 'preza ' + casa[0]}` : contra.length ? `destoa de quem é (${contra[0]})` : 'nem combina nem destoa de quem é' };
  },
  moral(o, a) {
    const val = o.valores || {}; const pad = a.padroes || {}; let s = 0; let melhor = null; let pior = null;
    for (const [v, sinal] of Object.entries(val)) { const w = (pad[v] ?? 0) / 10 * sinal; s += w; if (!melhor || w > melhor[1]) melhor = [v, w]; if (!pior || w < pior[1]) pior = [v, w]; }
    const n = lim(0.5 + s * 0.4);
    return { nota: n, explicacao: pior && pior[1] < -0.2 ? `fere o que preza (${pior[0]})` : melhor && melhor[1] > 0.2 ? `é justo pelo que preza (${melhor[0]})` : 'não pesa na consciência' };
  },
  reputacao(o) {
    const vis = num(o.visivel, 0.5); const d = num(o.reputacao, 0); const n = lim(0.5 + d * vis * 0.9);
    return { nota: n, explicacao: vis < 0.2 ? 'ninguém vai saber' : d < -0.15 ? 'vai pegar mal, se souberem' : d > 0.15 ? 'melhora a imagem diante dos outros' : 'não muda a imagem diante dos outros' };
  },
  oportunidade(o) {
    if (o.janela == null) return { nota: 0.5, explicacao: 'a ocasião não muda nada' };
    const n = lim(num(o.janela, 0.5));
    return { nota: n, explicacao: n >= 0.65 ? 'a ocasião é agora' : n <= 0.35 ? 'não é o momento' : 'a ocasião é razoável' };
  },
  custoOportunidade(o) {
    if (o.alternativa == null) return { nota: 0.6, explicacao: 'não há alternativa melhor à vista' };
    const alt = num(o.alternativa, 0); const proprio = num(o.beneficio, 0.5); const n = lim(0.5 + (proprio - alt) * 0.9);
    return { nota: n, explicacao: alt > proprio + 0.05 ? `deixa de lado algo que valeria mais (${pct(alt)})` : 'não perde nada melhor ao escolher isso' };
  },
  reversibilidade(o) {
    const rv = o.reversivel; const n = rv === false ? 0.15 : rv === true ? 0.85 : 0.5;
    return { nota: n, explicacao: rv === false ? 'não tem volta' : rv === true ? 'dá para voltar atrás' : 'talvez dê para desfazer' };
  },
  confianca(o, a) {
    const env = o.envolvidos || []; if (!env.length) return { nota: 0.6, explicacao: 'não depende de mais ninguém' };
    const cs = env.map((id) => [id, num(a.confianca?.[id], 0)]); const media = cs.reduce((s, [, c]) => s + c, 0) / cs.length;
    const pior = cs.reduce((m, c) => (c[1] < m[1] ? c : m)); const n = lim(0.5 + media * 0.5);
    return { nota: n, explicacao: pior[1] < -0.2 ? `não confia em ${a.nomes?.[pior[0]] || pior[0]}` : media > 0.2 ? 'confia em quem está junto' : 'não sabe bem se pode contar com os outros' };
  },
};
const pct = (x) => `${Math.round(lim(x) * 100)}%`;

/** Critérios de um universo (declarativos): { id: { nome, definicao, peso, tracos, entrada, inverter, alto, baixo } }. */
export function estenderCriterios(extra = {}, base = CRITERIOS) {
  const out = { ...base };
  for (const [id, c] of Object.entries(extra || {})) {
    if (!c || typeof c !== 'object' || !c.entrada || typeof c.entrada !== 'string') throw new Error(`critério ${id}: falta "entrada" (o campo da opção que ele lê)`);
    out[id] = Object.freeze({ nome: c.nome || id, definicao: c.definicao || '', peso: num(c.peso, 0.7), tracos: { ...(c.tracos || {}) }, entrada: c.entrada, inverter: !!c.inverter, alto: c.alto || `${c.nome || id}: a favor`, baixo: c.baixo || `${c.nome || id}: contra` });
  }
  return Object.freeze(out);
}

/** Peso de cada critério para este agente: o peso base mudado pelos traços (centrados em 0,5). */
export function pesosDoAgente(a, criterios = CRITERIOS) {
  const t = a.tracos || {}; const out = {};
  for (const [id, c] of Object.entries(criterios)) { let w = c.peso; for (const [k, f] of Object.entries(c.tracos || {})) w *= 1 + f * (lim(num(t[k], 0.5)) - 0.5) * 2; out[id] = r3(Math.max(0.05, w)); } /* P15-B-01: traço inválido ou fora de [0, 1] conta como neutro ou no limite */
  return out;
}

/**
 * Avalia uma opção para um agente: cada critério dá nota e explicação; a nota final é a média pesada.
 * `opcao`: { descricao, beneficio, custo, chance, risco, prazo, recursos, caminho, identidade[], valores{v:±1}, visivel,
 *            reputacao, janela, alternativa, reversivel, envolvidos[] } — o que faltar recebe um valor neutro.
 * `agente`: { tracos, padroes, desejos, ser, recursos, confianca{id: −1..1}, nomes{id: nome} }.
 */
export function avaliarOpcao(opcao, agente, { criterios = CRITERIOS } = {}) {
  const pesos = pesosDoAgente(agente, criterios); const notas = {}; let soma = 0; let pw = 0;
  for (const [id, c] of Object.entries(criterios)) {
    let res;
    if (AVALIAR[id] && !c.entrada) res = AVALIAR[id](opcao || {}, agente || {});
    else { const v = lim(num(opcao?.[c.entrada], 0.5)); const n = c.inverter ? 1 - v : v; res = { nota: n, explicacao: n >= 0.5 ? c.alto : c.baixo }; }
    const nota = r3(lim(res.nota)); notas[id] = { nota, peso: pesos[id], explicacao: res.explicacao, nome: c.nome };
    soma += nota * pesos[id]; pw += pesos[id];
  }
  const nota = r3(pw ? soma / pw : 0.5);
  // o que mais pesou a favor e contra: contribuição = (nota − 0,5) × peso
  const ordem = Object.entries(notas).map(([id, x]) => [id, (x.nota - 0.5) * x.peso]).sort((p, q) => q[1] - p[1] || p[0].localeCompare(q[0]));
  const aFavor = ordem.filter(([, v]) => v > 0.05).slice(0, 2).map(([id]) => id); const contra = ordem.filter(([, v]) => v < -0.05).slice(-2).reverse().map(([id]) => id);
  const partes = [aFavor.length ? 'a favor: ' + aFavor.map((id) => notas[id].explicacao).join('; ') : null, contra.length ? 'contra: ' + contra.map((id) => notas[id].explicacao).join('; ') : null].filter(Boolean);
  return { descricao: opcao?.descricao ?? null, nota, criterios: notas, aFavor, contra, explicacao: partes.join(' · ') || 'nada pesa muito nem a favor nem contra' };
}

/** Compara opções e diz qual vence e por quê (o critério que mais separou a escolhida da segunda). */
export function compararOpcoes(opcoes, agente, opt = {}) {
  const av = opcoes.map((o) => avaliarOpcao(o, agente, opt)).map((x, i) => ({ ...x, ordem: i })).sort((a, b) => b.nota - a.nota || a.ordem - b.ordem);
  const [x, y] = av; let decisivo = null;
  if (x && y) { let m = -Infinity; for (const id of Object.keys(x.criterios)) { const d = (x.criterios[id].nota - y.criterios[id].nota) * x.criterios[id].peso; if (d > m) { m = d; decisivo = id; } } }
  return { avaliacoes: av, escolha: x?.descricao ?? null, decisivo, porque: decisivo ? `${x.criterios[decisivo].nome}: ${x.criterios[decisivo].explicacao}` : x?.explicacao ?? null };
}

/**
 * Perfil de opção de um objetivo do agente, pela categoria (o que agir assim costuma custar, arriscar e tocar).
 * Só valores de partida: a opção concreta pode sobrescrever qualquer campo.
 */
export const PERFIL_CATEGORIA = Object.freeze({
  violencia: { beneficio: 0.6, custo: 0.5, chance: 0.5, risco: 0.75, reversivel: false, visivel: 0.8, reputacao: -0.2, valores: { justica: 1, piedade: -1, cuidado: -1 }, identidade: ['forte', 'vinganca', 'poder'] },
  cuidado: { beneficio: 0.6, custo: 0.3, chance: 0.65, risco: 0.2, reversivel: true, visivel: 0.5, reputacao: 0.4, valores: { cuidado: 1, lealdade: 1, piedade: 1 }, identidade: ['proteger', 'familia', 'curar', 'formar'] },
  social: { beneficio: 0.45, custo: 0.15, chance: 0.6, risco: 0.15, reversivel: true, visivel: 0.6, reputacao: 0.1, valores: { lealdade: 0.5 }, identidade: ['contato', 'aceitacao'] },
  politica: { beneficio: 0.6, custo: 0.3, chance: 0.45, risco: 0.4, reversivel: true, visivel: 0.4, reputacao: 0, valores: { tradicao: 0.5, obediencia: 0.5, liberdade: -0.5 }, identidade: ['poder', 'status', 'ordem'] },
  engano: { beneficio: 0.55, custo: 0.2, chance: 0.5, risco: 0.45, reversivel: false, visivel: 0.3, reputacao: -0.6, valores: { verdade: -1, franqueza: -1, contrato: -0.5 }, identidade: ['poder'] },
  estudo: { beneficio: 0.45, custo: 0.2, chance: 0.7, risco: 0.05, reversivel: true, visivel: 0.2, reputacao: 0.1, valores: {}, identidade: ['curiosidade'] },
  treino: { beneficio: 0.5, custo: 0.35, chance: 0.75, risco: 0.15, reversivel: true, visivel: 0.3, reputacao: 0.1, valores: { disciplina: 1 }, identidade: ['forte', 'exercicio', 'livre'] },
  descanso: { beneficio: 0.35, custo: 0.05, chance: 0.9, risco: 0.05, reversivel: true, visivel: 0.2, reputacao: 0, valores: {}, identidade: ['tranquilidade'] },
  trabalho: { beneficio: 0.45, custo: 0.35, chance: 0.75, risco: 0.1, reversivel: true, visivel: 0.3, reputacao: 0.1, valores: { disciplina: 0.5, contrato: 0.5 }, identidade: ['poupanca', 'ordem'] },
  ideal: { beneficio: 0.7, custo: 0.5, chance: 0.35, risco: 0.5, reversivel: false, visivel: 0.8, reputacao: 0.2, valores: { justica: 1, liberdade: 0.5 }, identidade: ['idealismo', 'livre'] },
});

/** Opção a partir de um objetivo (categoria + o que o simulador já sabe: falhas, caminho, prazo, envolvidos). */
export function opcaoDoObjetivo(o, extra = {}) {
  const base = PERFIL_CATEGORIA[o.categoria] || PERFIL_CATEGORIA.social;
  const falhas = o.falhas || 0;
  return { ...base, descricao: o.descricao, categoria: o.categoria, chance: lim(base.chance - 0.1 * falhas, 0.05, 0.95), ...extra };
}
