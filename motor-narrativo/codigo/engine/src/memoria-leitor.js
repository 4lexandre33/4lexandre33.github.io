/**
 * Motor narrativo — v4.33 · P04-E: memória do leitor.
 *
 * O que o LEITOR sabe não é o que os personagens sabem nem o que o mundo registra: é o que a narração contou, com a
 * força com que contou. Cada frase narrada passa por `narrar`, que registra as unidades de informação dela:
 *  - fato (papeis.fato do evento: saber, desmentir → conhecido; mentir, rumor → sugerido, porque o leitor sabe só que
 *    alguém afirmou), quem do elenco passou a saber (para distinguir repetição de cena de personagem aprendendo);
 *  - fonte de exposição (ficha de alguém, lugar, memória de um capítulo);
 *  - acontecimento (o evento próprio da frase);
 *  - pista e pergunta (frases do tipo pista; falas que perguntam).
 * Repetir uma unidade já conhecida só tem finalidade quando: um personagem aprende ali (o leitor assiste à transmissão),
 * o estado sobe (sugerido → conhecido), ou o leitor provavelmente esqueceu (recontextualização). Fora disso, é
 * repetição sem finalidade, e a penalidade é maior quanto mais fresca a lembrança (P04-E-02). O assunto que continua na
 * mesma cena (uma conversa sobre ele) não é reexplicação.
 * Retenção: meia-vida em capítulos que cresce com as vezes que o fato foi narrado e com a importância; abaixo do limiar,
 * o fato precisa ser relembrado antes de ser usado — `usar` devolve o lembrete, com a primeira narração (P04-E-03).
 */

const IMPORTANCIA = { fato: 0.8, fonte: 0.5, acontecimento: 0.4, pista: 0.9, pergunta: 0.7 };
const NIVEL = { pergunta: 0, sugerido: 1, pista: 1, conhecido: 2 };

export function criarMemoriaDoLeitor({ meiaVida = 40, limiar = 0.35 } = {}) {
  const unidades = new Map(); const sabe = new Set();
  const ret = (u, cap) => { const mv = meiaVida * (1 + 0.5 * Math.min(6, u.vezes - 1)) * (0.5 + u.importancia); return Math.exp(-Math.LN2 * Math.max(0, cap - u.ultima.cap) / mv); };
  const retencao = (chave, cap) => { const u = unidades.get(chave); return u ? +ret(u, cap).toFixed(4) : 0; };

  /** Registra uma frase narrada. info: [{ chave, tipo, estado, texto, quem? }] — use `unidadesDaFrase` para extrair. */
  function narrar(info, { cap, i = null, cena = null } = {}) {
    const novos = [], repetidos = [];
    for (const x of info) {
      const u = unidades.get(x.chave);
      if (!u) { unidades.set(x.chave, { chave: x.chave, tipo: x.tipo, estado: x.estado, texto: x.texto, importancia: IMPORTANCIA[x.tipo] ?? 0.5, primeira: { cap, i }, ultima: { cap, i, cena }, vezes: 1 }); novos.push(x.chave); if (x.quem) sabe.add(x.quem + '|' + x.chave); continue; }
      const r = ret(u, cap);
      let finalidade = null;
      if (x.quem && !sabe.has(x.quem + '|' + x.chave)) finalidade = 'personagem aprende';
      else if ((NIVEL[x.estado] ?? 0) > (NIVEL[u.estado] ?? 0)) finalidade = 'mudança de estado';
      else if (r < limiar) finalidade = 'recontextualização';
      else if (cena != null && u.ultima.cap === cap && u.ultima.cena === cena) finalidade = 'conversa em curso'; // o assunto segue na mesma cena: não é reexplicar
      const penalidade = finalidade ? 0 : +r.toFixed(3); // repetir o que está fresco pesa mais
      repetidos.push({ chave: x.chave, finalidade, penalidade, retencao: +r.toFixed(3), desde: { ...u.primeira } });
      if (x.quem) sabe.add(x.quem + '|' + x.chave);
      if ((NIVEL[x.estado] ?? 0) > (NIVEL[u.estado] ?? 0)) u.estado = x.estado;
      u.vezes++; u.ultima = { cap, i, cena };
    }
    return { novos, repetidos, penalidade: +repetidos.reduce((s, r) => s + r.penalidade, 0).toFixed(3) };
  }

  /** P04-E-03: antes de usar um fato — se o leitor provavelmente esqueceu, o lembrete (com a primeira narração). */
  function usar(chave, cap) {
    const u = unidades.get(chave); if (!u) return { conhecido: false, relembrar: false, lembrete: null };
    const r = ret(u, cap); const relembrar = r < limiar;
    return { conhecido: true, retencao: +r.toFixed(4), relembrar, lembrete: relembrar ? { chave, texto: u.texto, primeira: { ...u.primeira }, ultima: { ...u.ultima }, capitulosDesde: cap - u.ultima.cap } : null };
  }
  /** Antes de uma cena: os fatos que ela vai usar e que precisam de lembrete, na ordem em que aparecem. */
  const planejarLembretes = (chaves, cap) => chaves.map((k) => usar(k, cap)).filter((x) => x.relembrar).map((x) => x.lembrete);

  const estado = () => ({ conhecidos: [...unidades.values()].filter((u) => u.estado === 'conhecido').length, sugeridos: [...unidades.values()].filter((u) => u.estado === 'sugerido').length, pistas: [...unidades.values()].filter((u) => u.tipo === 'pista').length, perguntas: [...unidades.values()].filter((u) => u.estado === 'pergunta').length, total: unidades.size });
  return { narrar, usar, planejarLembretes, retencao, estado, unidade: (k) => (unidades.get(k) ? { ...unidades.get(k) } : null), get unidades() { return unidades; } };
}

/** Unidades de informação de uma frase da obra (com o núcleo para ler os eventos dela). */
export function unidadesDaFrase(f, N) {
  const out = []; const nome = (id) => (typeof id === 'string' && id.startsWith('ent_') ? N?.entidadePorId?.(id)?.nome ?? id : id);
  const evs = (f.ev || []).map((id) => N?.buscarEvento?.(id)).filter(Boolean);
  for (const e of evs) {
    if (e.papeis?.fato) {
      const estado = ['mentir', 'rumor'].includes(e.tipo) ? 'sugerido' : 'conhecido';
      out.push({ chave: 'fato:' + (e.tipo === 'mentir' ? e.papeis.falso || e.papeis.fato : e.papeis.fato), tipo: 'fato', estado, texto: String(e.papeis.fato), quem: nome(e.agente ?? e.papeis.agente) });
    } else if (f.evOrigem === 'propria' || f.evOrigem === 'plano') out.push({ chave: 'acontecimento:' + e.id, tipo: 'acontecimento', estado: 'conhecido', texto: f.texto });
  }
  if (f.tipo === 'exposicao' && f.fonte) out.push({ chave: 'fonte:' + f.fonte, tipo: 'fonte', estado: 'conhecido', texto: f.texto });
  if (f.tipo === 'pista' || /pista/.test(f.fonte || '')) out.push({ chave: 'pista:' + (f.fonte || f.texto.slice(0, 60)), tipo: 'pista', estado: 'pista', texto: f.texto });
  if (f.tipo === 'fala' && f.ato === 'perguntar' && !f.fatoFala) out.push({ chave: 'pergunta:' + f.texto.toLowerCase().replace(/[^\p{L} ]/gu, '').trim().slice(0, 60), tipo: 'pergunta', estado: 'pergunta', texto: f.texto });
  if (f.fatoFala && !out.some((x) => x.chave === 'fato:' + f.fatoFala)) out.push({ chave: 'fato:' + f.fatoFala, tipo: 'fato', estado: 'conhecido', texto: f.fatoFala, quem: null });
  return out;
}

/** Passa a obra inteira (os capítulos ainda com frases) pela memória do leitor. */
export function analisarLeitor(obra, opcoes = {}) {
  const L = criarMemoriaDoLeitor(opcoes); const N = obra.nucleoAPI || null;
  const porCapitulo = []; const exemplos = []; let semFinalidade = 0, comFinalidade = 0, registradas = 0, frasesComInfo = 0;
  obra.capitulos.forEach((c, k) => {
    const cap = k + 1; let pen = 0, nov = 0, sf = 0;
    (c.frases || []).forEach((f, i) => {
      const u = unidadesDaFrase(f, N); if (!u.length) return; frasesComInfo++;
      const cena = (f.ev || []).map((id) => N?.buscarEvento?.(id)?.instante?.cena).find((x) => x != null) ?? null;
      const r = L.narrar(u, { cap, i, cena }); registradas += u.length; nov += r.novos.length; pen += r.penalidade;
      for (const x of r.repetidos) { if (x.finalidade) comFinalidade++; else { semFinalidade++; sf++; if (exemplos.length < 12) exemplos.push({ cap, i, chave: x.chave, texto: f.texto, desde: x.desde, retencao: x.retencao }); } }
    });
    porCapitulo.push({ cap, novos: nov, repeticoesSemFinalidade: sf, penalidade: +pen.toFixed(3) });
  });
  return { porCapitulo, frasesComInfo, unidadesRegistradas: registradas, repeticoes: { semFinalidade, comFinalidade }, penalidadeTotal: +porCapitulo.reduce((s, x) => s + x.penalidade, 0).toFixed(3), exemplos, estado: L.estado(), memoria: L };
}
