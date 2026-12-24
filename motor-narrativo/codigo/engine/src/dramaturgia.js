/**
 * Motor narrativo — v5.39 · P18-K-01: do motivo ao drama. O conflito nasce de objetivos incompatíveis, e a aposta é dita antes.
 *
 * Esta função não inventa conflito: ela o lê dos objetivos. `detectarConflitos(objetivos, { mundo, recursos })` devolve
 * os conflitos de três naturezas:
 * - **entre agentes**: donos diferentes que disputam o mesmo recurso exclusivo, querem valores opostos para a mesma
 *   chave do mundo, ou se declaram oponentes;
 * - **interno**: o mesmo dono quer valores opostos, ou a soma dos custos dos seus objetivos passa do que ele tem;
 * - **contra o mundo**: uma pré-condição do objetivo que o mundo nega, sem dono do outro lado.
 * Cada conflito diz quem está nele, quais objetivos e por quê.
 *
 * `criarApostas()` guarda a regra da aposta: toda tentativa precisa de uma aposta (o que se perde) dita ANTES dela,
 * num capítulo ou passo anterior. Tentativa sem aposta prévia é recusada e o motivo é registrado. Nada fica no módulo.
 *
 * Formato de objetivo aceito (o de objetivos.js, mais campos opcionais): { id, dono, descricao, quer?: { chave: valor },
 * recurso?, exclusivo?, custo?, pre?: { chave: valor }, oponentes?: [dono], estado? }
 */
const ATIVO = (o) => !o.estado || o.estado === 'ativo' || o.estado === 'emAndamento';
const opostos = (a = {}, b = {}) => Object.keys(a).filter((k) => k in b && a[k] !== b[k]);
export function detectarConflitos(objetivos = [], { mundo = {}, recursos = {} } = {}) {
  const O = objetivos.filter(ATIVO); const out = []; const visto = new Set();
  const add = (c) => { const k = `${c.tipo}|${[...c.objetivos].sort().join(',')}|${c.motivo}`; if (!visto.has(k)) { visto.add(k); out.push(c); } };
  for (let i = 0; i < O.length; i++) for (let j = i + 1; j < O.length; j++) {
    const a = O[i], b = O[j]; const ids = [a.id, b.id]; const ch = opostos(a.quer, b.quer);
    if (a.dono !== b.dono) {
      if (a.recurso && a.recurso === b.recurso && (a.exclusivo || b.exclusivo)) add({ tipo: 'entre-agentes', entre: [a.dono, b.dono], objetivos: ids, motivo: `os dois querem ${a.recurso}, e só um pode ter` });
      for (const k of ch) add({ tipo: 'entre-agentes', entre: [a.dono, b.dono], objetivos: ids, motivo: `${k}: um quer ${JSON.stringify(a.quer[k])}, o outro ${JSON.stringify(b.quer[k])}` });
      if ((a.oponentes || []).includes(b.dono) || (b.oponentes || []).includes(a.dono)) add({ tipo: 'entre-agentes', entre: [a.dono, b.dono], objetivos: ids, motivo: 'oposição declarada' });
    } else for (const k of ch) add({ tipo: 'interno', entre: [a.dono], objetivos: ids, motivo: `${a.dono} quer ${k} = ${JSON.stringify(a.quer[k])} e também ${JSON.stringify(b.quer[k])}` });
  }
  const porDono = {}; for (const o of O) if (o.custo) (porDono[o.dono] ||= []).push(o);
  for (const [d, os] of Object.entries(porDono)) if (d in recursos && os.length > 1) { const soma = os.reduce((s, o) => s + o.custo, 0); if (soma > recursos[d]) add({ tipo: 'interno', entre: [d], objetivos: os.map((o) => o.id), motivo: `custam ${soma} juntos e ${d} só tem ${recursos[d]}` }); }
  for (const o of O) for (const [k, v] of Object.entries(o.pre || {})) if (k in mundo && mundo[k] !== v) add({ tipo: 'contra-o-mundo', entre: [o.dono], objetivos: [o.id], motivo: `precisa de ${k} = ${JSON.stringify(v)}, e o mundo tem ${JSON.stringify(mundo[k])}` });
  return out;
}

/** Registro de apostas e tentativas: a aposta tem de vir antes. Instante = { cap, passo }. */
export function criarApostas() {
  const apostas = new Map(); const log = []; const recusas = [];
  const antes = (x, y) => x.cap < y.cap || (x.cap === y.cap && (x.passo ?? 0) < (y.passo ?? 0));
  return {
    declarar(objetivo, { perde, cap, passo = 0, quem = null }) { if (!perde) throw new Error('aposta sem o que se perde'); const a = { objetivo, perde, cap, passo, quem }; apostas.set(objetivo, [...(apostas.get(objetivo) || []), a]); log.push({ evento: 'aposta', ...a }); return a; },
    /** devolve { ok, aposta } ou { ok: false, motivo }; a aposta válida é a mais recente anterior à tentativa */
    tentar(objetivo, { cap, passo = 0, desfecho = null }) {
      const t = { cap, passo }; const prev = (apostas.get(objetivo) || []).filter((a) => antes(a, t));
      if (!prev.length) { const r = { ok: false, objetivo, cap, passo, motivo: (apostas.get(objetivo) || []).length ? 'a aposta só foi dita depois da tentativa' : 'tentativa sem aposta dita antes' }; recusas.push(r); return r; }
      const aposta = prev.at(-1); log.push({ evento: 'tentativa', objetivo, cap, passo, desfecho, aposta: aposta.perde }); return { ok: true, aposta };
    },
    log: () => log.map((x) => ({ ...x })), recusas: () => recusas.map((x) => ({ ...x })),
  };
}

const rndDe = (semente) => { let h = 0x811c9dc5; for (const ch of String(semente)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 0x01000193) >>> 0; } let a = h || 1; return () => { a = (Math.imul(a ^ (a >>> 15), 0x2c1b3c6d) + 0x6d2b79f5) >>> 0; a ^= a >>> 12; return (a >>> 0) / 4294967296; }; };

/**
 * v5.40 · P18-K-02: escalada por tentativa e desfecho.
 * O arco tem fases. Cada fase pesa os quatro desfechos de um jeito: no começo predominam o "sim" e o "sim, mas"; no
 * agravamento e na crise, o "não" e o "não, e pior"; no clímax decide a escolha (sim ou não e pior, sem meio termo).
 * `planejarEscalada({ tentativas, semente })` sorteia os desfechos pela fase de cada tentativa. Obstáculo e aposta nunca
 * diminuem até a crise e chegam ao máximo nela; o clímax mantém o tamanho da crise.
 */
export const FASES_ARCO = Object.freeze(['apresentacao', 'complicacao', 'ponto-medio', 'agravamento', 'crise', 'climax']);
export const PESOS_DESFECHO = Object.freeze({
  apresentacao: { sim: 0.45, simMas: 0.35, nao: 0.15, naoEPior: 0.05 },
  complicacao: { sim: 0.25, simMas: 0.35, nao: 0.25, naoEPior: 0.15 },
  'ponto-medio': { sim: 0.3, simMas: 0.3, nao: 0.2, naoEPior: 0.2 },
  agravamento: { sim: 0.1, simMas: 0.2, nao: 0.35, naoEPior: 0.35 },
  crise: { sim: 0.0, simMas: 0.1, nao: 0.3, naoEPior: 0.6 },
  climax: { sim: 0.6, simMas: 0, nao: 0, naoEPior: 0.4 },
});
export const faseDaTentativa = (i, n) => (n <= 1 ? 'climax' : i === n - 1 ? 'climax' : i === n - 2 ? 'crise' : FASES_ARCO[Math.min(3, Math.floor((i / Math.max(1, n - 2)) * 4))]);
export function planejarEscalada({ tentativas = 8, semente = 'arco' } = {}) {
  const rnd = rndDe(semente + '|escalada'); const out = []; let obst = 1, aposta = 1;
  for (let i = 0; i < tentativas; i++) {
    const fase = faseDaTentativa(i, tentativas); const P = PESOS_DESFECHO[fase]; let x = rnd(), desfecho = 'naoEPior';
    for (const [k, p] of Object.entries(P)) { if (x < p) { desfecho = k; break; } x -= p; }
    if (fase !== 'climax') { const sobe = desfecho === 'nao' || desfecho === 'naoEPior' ? 2 : 1; obst += sobe; aposta += desfecho === 'naoEPior' ? 2 : 1; }
    if (fase === 'crise') { obst = Math.max(obst, ...out.map((t) => t.obstaculo)) + 1; aposta = Math.max(aposta, ...out.map((t) => t.aposta)) + 1; }
    out.push({ tentativa: i + 1, fase, desfecho, obstaculo: obst, aposta });
  }
  return out;
}

/**
 * v5.40 · P18-K-04: cena e sequela.
 * A cena (objetivo, conflito, desfecho) alterna com a sequela (reação, dilema, decisão), e a decisão da sequela vira o
 * objetivo da cena seguinte. `criarCenaESequela()` recusa duas cenas ou duas sequelas seguidas, cena sem as três partes,
 * e cena cujo objetivo não é a decisão anterior (a não ser que o motivo da troca seja dito).
 */
export function criarCenaESequela() {
  const seq = []; const recusas = []; const ultimo = () => seq.at(-1);
  const recusar = (motivo) => { recusas.push(motivo); return { ok: false, motivo }; };
  return {
    cena({ objetivo, conflito, desfecho, trocaPorque = null } = {}) {
      if (ultimo()?.tipo === 'cena') return recusar('cena depois de cena: falta a sequela');
      if (!objetivo || !conflito || !desfecho) return recusar('cena precisa de objetivo, conflito e desfecho');
      const dec = ultimo()?.decisao; if (dec && dec !== objetivo && !trocaPorque) return recusar(`o objetivo da cena devia ser a decisão anterior: "${dec}"`);
      const c = { tipo: 'cena', objetivo, conflito, desfecho, ...(trocaPorque ? { trocaPorque } : {}) }; seq.push(c); return { ok: true, cena: c };
    },
    sequela({ reacao, dilema, decisao } = {}) {
      if (ultimo()?.tipo !== 'cena') return recusar('sequela sem cena antes');
      if (!reacao || !dilema || !decisao) return recusar('sequela precisa de reação, dilema e decisão');
      const s = { tipo: 'sequela', reacao, dilema, decisao, reageA: ultimo().desfecho }; seq.push(s); return { ok: true, sequela: s };
    },
    proximoObjetivo: () => (ultimo()?.tipo === 'sequela' ? ultimo().decisao : null),
    sequencia: () => seq.map((x) => ({ ...x })), recusas: () => [...recusas],
  };
}

/**
 * v5.40 · P18-K-05: arco interno para qualquer universo.
 * Do que a ficha já tem (traços, metas, papel) sai o arco: o que quer (a meta), a crença falsa (pelo traço), a verdade
 * que a desmente e o que precisa (viver a verdade). Traço desconhecido cai na regra geral, a partir da meta, então
 * nenhum personagem com meta fica sem arco. `criseDoArco` monta a crise que testa a crença: conseguir o que quer pelo
 * caminho da crença, ou abrir mão para viver a verdade.
 */
export const CRENCAS_POR_TRACO = Object.freeze({
  debochado: ['se eu não levar nada a sério, nada me fere', 'levar a sério quem importa é o que protege'],
  protetor: ['preciso dar conta de todos sozinho', 'deixar que os outros ajudem também é proteger'],
  severo: ['afeto amolece e quem amolece perde', 'a firmeza que não escuta só ensina medo'],
  orgulhoso: ['pedir ajuda é admitir que não valho nada', 'quem pede ajuda continua inteiro'],
  ambicioso: ['só vou valer alguma coisa no topo', 'o que eu valho não está no lugar onde chego'],
  desconfiado: ['quem se aproxima quer alguma coisa de mim', 'confiar é um risco que vale correr com alguns'],
  impulsivo: ['quem pensa demais perde a chance', 'esperar também é agir'],
  leal: ['ser leal é obedecer sem perguntar', 'às vezes a lealdade exige dizer não'],
  timido: ['se eu aparecer, vão ver que não sou suficiente', 'ser visto não me diminui'],
  cinico: ['ninguém faz nada de graça', 'algumas pessoas fazem, e eu posso ser uma delas'],
  frio: ['sentir é uma fraqueza que os outros usam', 'o que eu sinto também é força'],
  rebelde: ['toda regra existe para me prender', 'algumas regras protegem quem eu amo'],
  curioso: ['saber tudo me deixa a salvo', 'há coisas que só se entende vivendo, não sabendo'],
  justo: ['a regra vale mais que a pessoa', 'a justiça que esquece a pessoa vira crueldade'],
});
const semAcento = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
export function arcoInterno(p = {}) {
  const metas = p.metas || []; const tracos = (p.tracos || []).map(semAcento); if (!metas.length && !tracos.length) return null;
  const quer = metas[0] || 'ser reconhecido';
  const t = tracos.find((x) => CRENCAS_POR_TRACO[x]);
  const [crencaFalsa, verdade] = t ? CRENCAS_POR_TRACO[t] : [`só vou estar bem quando conseguir ${quer}`, `o que me falta não se resolve com ${quer}`];
  return { quem: p.id ?? p.nome, nome: p.nome, quer, crencaFalsa, verdade, precisa: verdade, origem: t ? `traço: ${t}` : 'regra geral (pela meta)' };
}
export function criseDoArco(arco) {
  if (!arco) return null;
  return { testa: arco.crencaFalsa, dilema: `${arco.nome} pode ${arco.quer} agindo como sempre (porque ${arco.crencaFalsa}), ou abrir mão disso`,
    opcoes: [{ escolha: 'quer', consegue: arco.quer, crenca: 'confirmada', custo: 'o que precisa fica para trás' }, { escolha: 'precisa', consegue: arco.precisa, crenca: 'abandonada', custo: `${arco.quer} fica em risco` }] };
}

/**
 * v5.40 · P18-K-06: oposição com agência.
 * Cada antagonista ou rival tem objetivo e plano próprios (passos com o que cada um precisa). `avancar(cap)` anda um passo
 * de cada plano fora de cena, se ninguém o barrou. `reagir(acao)` olha o que o protagonista fez: se a ação tira algo de que
 * um passo precisa, o opositor replaneja (põe um passo de contra-ataque antes) e sobe a sua hostilidade; se a ação o ajuda
 * sem querer, ele aproveita e pula o passo. Tudo vai para o registro, com o capítulo e o motivo.
 */
export function criarOposicao(opositores = []) {
  const O = opositores.map((o) => ({ id: o.id, objetivo: o.objetivo, plano: o.plano.map((p) => ({ ...p })), feito: [], hostilidade: o.hostilidade ?? 1, barrado: null }));
  const reg = []; const por = (id) => O.find((o) => o.id === id);
  return {
    avancar(cap) {
      for (const o of O) {
        const p = o.plano[0]; if (!p) continue;
        if (o.barrado) { reg.push({ cap, quem: o.id, evento: 'barrado', passo: p.passo, motivo: o.barrado }); o.barrado = null; continue; }
        o.plano.shift(); o.feito.push(p.passo); reg.push({ cap, quem: o.id, evento: 'avancou', passo: p.passo, foraDeCena: true });
        if (!o.plano.length) reg.push({ cap, quem: o.id, evento: 'objetivo-cumprido', objetivo: o.objetivo });
      }
    },
    reagir({ cap, tira = [], da = [], descricao = '' } = {}) {
      const out = [];
      for (const o of O) {
        const i = o.plano.findIndex((p) => (p.precisa || []).some((r) => tira.includes(r)));
        if (i >= 0) { const alvo = o.plano[i]; const r = (alvo.precisa || []).find((x) => tira.includes(x)); const contra = { passo: `recuperar ${r}`, precisa: [], contraAtaque: true };
          o.plano.splice(i, 0, contra); o.hostilidade += 1; o.barrado = `o protagonista tirou ${r}`; const e = { cap, quem: o.id, evento: 'replanejou', por: descricao, contra: contra.passo, hostilidade: o.hostilidade }; reg.push(e); out.push(e); continue; }
        const j = o.plano.findIndex((p) => p.obtem && da.includes(p.obtem));
        if (j >= 0) { const p = o.plano.splice(j, 1)[0]; const e = { cap, quem: o.id, evento: 'aproveitou', por: descricao, pulou: p.passo }; reg.push(e); out.push(e); }
      }
      return out;
    },
    estado: (id) => { const o = por(id); return o && { plano: o.plano.map((p) => p.passo), feito: [...o.feito], hostilidade: o.hostilidade }; },
    registro: () => reg.map((x) => ({ ...x })),
  };
}

/**
 * v5.40 · P18-K-03: viradas por condição e clímax pela escolha do protagonista.
 * As viradas não caem em capítulos fixos: cada uma é reconhecida quando a sua condição aparece no estado, na ordem em
 * que uma depende da anterior, e cada uma num capítulo depois da anterior (v5.44; a reversão é a exceção, porque
 * acompanha a curva da sorte).
 * - incidente: o primeiro conflito;
 * - ponto de não retorno: um compromisso que não se desfaz;
 * - ponto médio: uma revelação que muda o entendimento do objetivo;
 * - reversão: a sorte do protagonista troca de sinal com força (|Δ| ≥ 0,5);
 * - reconhecimento: ele descobre a verdade que desmente a crença;
 * - crise: todas as opções (pelo menos duas) custam;
 * - clímax: o confronto final.
 * `resolverClimax` só aceita a resolução que vem de uma escolha do protagonista, com recursos preparados antes. Uma
 * coincidência só é aceita se pesa contra ele.
 * Estado por capítulo: { cap, conflitos, compromisso, revelacao: { muda }, fortuna, descobre, opcoes: [{ custo }], confronto }.
 */
export const VIRADAS = Object.freeze(['incidente', 'naoRetorno', 'pontoMedio', 'reversao', 'reconhecimento', 'crise', 'climax']);
export function detectarViradas(capitulos = []) {
  const V = {}; const reversoes = []; let fortAnt = null;
  for (const c of capitulos) {
    if (!V.incidente && (c.conflitos || 0) > 0) V.incidente = { cap: c.cap, motivo: 'primeiro conflito' };
    else if (V.incidente && !V.naoRetorno && c.compromisso) V.naoRetorno = { cap: c.cap, motivo: 'compromisso que não se desfaz' };
    else if (V.naoRetorno && !V.pontoMedio && c.revelacao?.muda) V.pontoMedio = { cap: c.cap, motivo: 'revelação muda o objetivo' };
    if (V.incidente && fortAnt != null && c.fortuna != null && Math.sign(c.fortuna) !== Math.sign(fortAnt) && Math.abs(c.fortuna - fortAnt) >= 0.5) reversoes.push({ cap: c.cap, de: fortAnt, para: c.fortuna });
    if (c.fortuna != null) fortAnt = c.fortuna;
    if (V.pontoMedio && !V.reconhecimento && c.cap > V.pontoMedio.cap && c.descobre) V.reconhecimento = { cap: c.cap, motivo: `descobre: ${c.descobre}` };
    if (V.reconhecimento && !V.crise && c.cap > V.reconhecimento.cap && (c.opcoes || []).length >= 2 && c.opcoes.every((o) => (o.custo || 0) > 0)) V.crise = { cap: c.cap, motivo: 'toda saída custa' };
    else if (V.crise && !V.climax && c.cap > V.crise.cap && c.confronto) V.climax = { cap: c.cap, motivo: 'confronto final' };
  }
  const posMedio = reversoes.filter((r) => V.pontoMedio && r.cap >= V.pontoMedio.cap); if (posMedio.length) V.reversao = { cap: posMedio[0].cap, motivo: `a sorte vira de ${posMedio[0].de} para ${posMedio[0].para}` };
  return { viradas: V, ordem: VIRADAS.filter((k) => V[k]), faltando: VIRADAS.filter((k) => !V[k]), reversoes };
}
export function resolverClimax({ cap, escolha = null, recursos = [], coincidencias = [] } = {}) {
  const problemas = [];
  if (!escolha || escolha.quem !== 'protagonista') problemas.push('o clímax não foi resolvido por uma escolha do protagonista');
  for (const r of recursos) if (r.preparadoEm == null || r.preparadoEm >= cap) problemas.push(`sem preparação antes do clímax: ${r.nome}`);
  for (const c of coincidencias) if ((c.efeito ?? 0) > 0) problemas.push(`coincidência a favor do protagonista: ${c.descricao}`);
  return { valido: problemas.length === 0, problemas };
}

/**
 * v5.40 · P18-K-07: investimento do leitor e surpresa justa.
 * `investimentoDoLeitor(p)` mede de 0 a 1:
 * - desejo compreensível: dito e com um porquê;
 * - vulnerabilidade: o que pode perder e as feridas;
 * - competência: o que faz bem, mostrado em cena.
 * `surpresaJusta(evento, pistas)` diz que a surpresa é justificável quando, olhando para trás, há pistas plantadas antes
 * que apontam para ela (≥ 1, e nenhuma pista desmente). `previsibilidade(desfechos)` é a fração de desfechos que o
 * leitor acertaria apostando no mais frequente até ali.
 */
export function investimentoDoLeitor(p = {}) {
  const desejo = (p.desejo ? 0.5 : 0) + (p.desejo && p.porque ? 0.5 : 0);
  const vulnerabilidade = Math.min(1, ((p.podePerder || []).length * 0.3) + ((p.feridas || []).length * 0.2));
  const competencia = Math.min(1, ((p.competencias || []).length * 0.25) + ((p.competenciasMostradas || []).length * 0.25));
  const total = +((desejo + vulnerabilidade + competencia) / 3).toFixed(3);
  const faltas = [!desejo && 'desejo não dito', desejo === 0.5 && 'desejo sem porquê', !vulnerabilidade && 'nada a perder', !(p.competenciasMostradas || []).length && 'competência só dita, nunca mostrada'].filter(Boolean);
  return { desejo, vulnerabilidade: +vulnerabilidade.toFixed(3), competencia: +competencia.toFixed(3), total, faltas };
}
export function surpresaJusta(evento, pistas = []) {
  const antes = pistas.filter((x) => x.cap < evento.cap && x.aponta === evento.chave); const contra = pistas.filter((x) => x.cap < evento.cap && x.desmente === evento.chave);
  return { justa: antes.length >= 1 && contra.length === 0, pistas: antes.map((x) => x.cap), contra: contra.map((x) => x.cap), motivo: !antes.length ? 'nenhuma pista antes: surpresa gratuita' : contra.length ? 'uma pista anterior desmente a surpresa' : 'olhando para trás, as pistas apontavam para ela' };
}
export function previsibilidade(desfechos = []) {
  const n = {}; let acertos = 0;
  desfechos.forEach((d, i) => { if (i) { const mais = Object.entries(n).sort((a, b) => b[1] - a[1])[0][0]; if (mais === d) acertos++; } n[d] = (n[d] || 0) + 1; });
  return desfechos.length > 1 ? +(acertos / (desfechos.length - 1)).toFixed(3) : 0;
}

/**
 * v5.40 · P18-K-08: subtramas entrelaçadas que convergem.
 * Uma subtrama comenta a principal por paralelo (mesmo tema, desfecho com o mesmo sinal) ou por contraste (mesmo tema,
 * sinal oposto). Subtrama de outro tema, sem ponte declarada, fica "solta" e é apontada. Toda subtrama converge no
 * clímax: termina nele, ou entrega algo que o clímax usa. Uma subtrama que termina depois do clímax, ou antes dele
 * sem entregar nada, também é apontada.
 * principal: { tema, valencia, climax: cap, usaNoClimax: [itens] }
 * subtrama: { id, tema, valencia, inicio, fim, entrega?: item, ponte?: texto }
 */
export function entrelacarSubtramas(principal, subtramas = []) {
  const out = subtramas.map((s) => {
    const mesmoTema = s.tema === principal.tema;
    const relacao = mesmoTema ? (Math.sign(s.valencia) === Math.sign(principal.valencia) ? 'paralelo' : 'contraste') : s.ponte ? 'ponte' : 'solta';
    const converge = s.fim === principal.climax ? 'termina no clímax' : s.fim < principal.climax && s.entrega && (principal.usaNoClimax || []).includes(s.entrega) ? `entrega ${s.entrega} ao clímax` : null;
    const problemas = [];
    if (relacao === 'solta') problemas.push(`${s.id}: não comenta a principal (tema ${s.tema}, sem ponte)`);
    if (s.fim > principal.climax) problemas.push(`${s.id}: termina depois do clímax`);
    else if (!converge) problemas.push(`${s.id}: não converge no clímax`);
    return { id: s.id, relacao, converge, problemas };
  });
  return { subtramas: out, problemas: out.flatMap((x) => x.problemas), ok: out.every((x) => !x.problemas.length) };
}
