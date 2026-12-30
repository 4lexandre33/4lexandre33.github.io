/**
 * Motor narrativo — CA-C01, CA-C05, CA-C07: base canônica por franquia (formato 1).
 *
 * Uma franquia é um objeto de módulos (cada um um arquivo em canone/franquias/<id>/):
 *  franquia     manifesto: obras, continuidades (principal, secundária, divergente, não canônica), gêneros, tags, fontes
 *  cosmologia   eras (do início dos tempos ao epílogo, com âncora antes/durante/depois da obra), planos e leis
 *  arcos        sagas e arcos de cada obra, na ordem, com os eventos de cada um
 *  eventos      linha do tempo: ordem global, era, arco, participantes, lugar, causas, gatilhos e o que muda no mundo
 *  personagens  identidade, espécie, família, afiliações e poderes com intervalo (desde/até evento) e estado
 *  lugares, organizacoes, sistemas (de poder), especies, itens, glossario
 *  gatilhos     G3/G4 da franquia (id "franquia:nome"), ligados ao catálogo universal
 *  entradas     pontos de entrada para transmigração, reencarnação, inserção, troca de corpo, invocação e regressão
 *
 * Regras: toda afirmação (registro) tem `fontes` que existem no manifesto; a continuidade de um registro é `cont` ou a
 * principal; referências entre módulos resolvem; causa vem antes do efeito na ordem; ninguém age depois de morrer.
 * Tudo escrito com palavras próprias: nomes e termos são referências; resumos e descrições são do motor. Módulo sem estado.
 */
import { criarCatalogoGatilhos } from './gatilhos.js';

export const FORMATO_CANONE = 1;
export const MODULOS_CANONE = Object.freeze(['franquia', 'cosmologia', 'arcos', 'eventos', 'personagens', 'lugares', 'organizacoes', 'sistemas', 'especies', 'itens', 'glossario', 'gatilhos', 'entradas', 'regras']);
export const CANONICIDADES = Object.freeze(['principal', 'secundaria', 'divergente', 'nao-canonica']);
export const TIPOS_OBRA = Object.freeze(['manga', 'anime', 'filme', 'jogo', 'romance', 'light-novel', 'novel', 'ova', 'especial', 'databook', 'manhua', 'donghua', 'webnovel', 'live-action', 'quadrinho', 'livro', 'peca', 'tokusatsu', 'animacao', 'serie']);
/** CB-A01: as perguntas fixas das regras do mundo. Cada franquia responde todas, com fonte (nível R da cobertura). */
export const PERGUNTAS_REGRAS = Object.freeze({
  sobrenatural: 'o sobrenatural (magia, poderes, energia especial) existe no mundo? em que forma?', 'fonte-do-poder': 'de onde vem o poder ou a habilidade especial',
  aquisicao: 'como alguém obtém o poder (nasce com ele, treina, ganha, rouba, faz contrato, usa um aparelho)', custo: 'o que o uso custa e que riscos traz',
  limites: 'o que o poder não pode fazer; fraquezas e regras que o contêm', 'quem-pode': 'quem pode usar e quem não pode', heranca: 'se o poder passa de pais para filhos ou por linhagem',
  tecnologia: 'o nível de tecnologia do mundo e como ela convive com o poder', morte: 'a morte é definitiva? há vida após a morte, ressurreição ou mundo dos mortos?',
  'tempo-e-dimensoes': 'viagem no tempo, outros mundos, dimensões ou multiverso: existem e como funcionam', divindades: 'deuses ou seres superiores existem e intervêm?',
  especies: 'que espécies ou povos inteligentes existem além dos humanos',
});
export const ANCORAS_ERA = Object.freeze(['antes-da-obra', 'obra', 'depois-da-obra']);
export const MODOS_ENTRADA = Object.freeze(['transmigracao', 'reencarnacao', 'insercao', 'troca-de-corpo', 'invocacao', 'regressao']);
export const CAMPOS_MUDANCA = Object.freeze(['vivo', 'afiliacao', 'lugar', 'poder', 'papel', 'aparencia', 'relacao', 'posse']);
/* módulos de lista: nome → chave da lista dentro do arquivo */
const LISTAS = { arcos: 'arcos', eventos: 'eventos', personagens: 'personagens', lugares: 'lugares', organizacoes: 'organizacoes', sistemas: 'sistemas', especies: 'especies', itens: 'itens', glossario: 'termos', gatilhos: 'gatilhos', entradas: 'entradas', regras: 'regras' };
export const listaDe = (F, mod) => (mod === 'cosmologia' ? [...(F.cosmologia?.eras || []), ...(F.cosmologia?.planos || []), ...(F.cosmologia?.leis || [])] : F[mod]?.[LISTAS[mod]] || []);

/** Valida uma franquia. `catalogo`: opcional, para conferir os pais dos gatilhos. Devolve { ok, erros, avisos, contagem }. */
export function validarFranquia(F, { catalogoBase } = {}) {
  const erros = []; const avisos = []; const E = (m) => erros.push(m); const m = F?.franquia;
  if (!m?.id) return { ok: false, erros: ['franquia sem manifesto (franquia.id)'], avisos, contagem: {} };
  if (m.formato !== FORMATO_CANONE) E(`formato ${m.formato} (esperado ${FORMATO_CANONE})`);
  for (const c of ['nome', 'obras', 'continuidades', 'fontes', 'generos']) if (!m[c] || (Array.isArray(m[c]) && !m[c].length)) E(`manifesto sem ${c}`);
  const fontes = new Set((m.fontes || []).map((f) => f.id)); for (const f of m.fontes || []) if (!f.id || !(f.titulo && (f.url || f.ref))) E(`fonte incompleta: ${f.id ?? '?'} (precisa de id, título e url ou ref)`);
  const conts = new Map((m.continuidades || []).map((c) => [c.id, c])); const principal = (m.continuidades || []).find((c) => c.canonicidade === 'principal');
  if (!principal) E('nenhuma continuidade principal');
  for (const c of m.continuidades || []) { if (!CANONICIDADES.includes(c.canonicidade)) E(`continuidade ${c.id}: canonicidade desconhecida ${c.canonicidade}`); if (c.divergeDe && !conts.has(c.divergeDe)) E(`continuidade ${c.id}: diverge de ${c.divergeDe}, que não existe`); if (c.semDivergenciaRegistrada && (c.canonicidade !== 'secundaria' || !c.semDivergenciaRegistrada.fonte)) E(`continuidade ${c.id}: sem divergência registrada só vale para continuidade secundária e com fonte`); }
  const obras = new Set((m.obras || []).map((o) => o.id)); for (const o of m.obras || []) { if (!TIPOS_OBRA.includes(o.tipo)) E(`obra ${o.id}: tipo desconhecido ${o.tipo}`); if (!conts.has(o.cont)) E(`obra ${o.id}: continuidade ${o.cont} não existe`); }
  /* ids por módulo e índice global */
  const idx = {}; for (const mod of MODULOS_CANONE.filter((x) => x !== 'franquia')) { idx[mod] = new Map(); for (const r of listaDe(F, mod)) { if (!r?.id) { E(`${mod}: registro sem id`); continue; } if (idx[mod].has(r.id)) E(`${mod}: id repetido ${r.id}`); idx[mod].set(r.id, r); } }
  const tem = (mod, id) => idx[mod].has(id); const SING = { eventos: 'evento', personagens: 'personagem', lugares: 'lugar', organizacoes: 'organização', sistemas: 'sistema', especies: 'espécie', itens: 'item', arcos: 'arco', gatilhos: 'gatilho', entradas: 'entrada', glossario: 'termo' };
  const ref = (de, mod, id) => { if (id != null && !tem(mod, id)) E(`${de}: ${SING[mod] || mod} inexistente ${id}`); };
  /* fonte e continuidade em toda afirmação */
  for (const mod of MODULOS_CANONE.filter((x) => x !== 'franquia')) for (const r of listaDe(F, mod)) {
    const fs = r.fontes; if (!Array.isArray(fs) || !fs.length) E(`${mod}/${r.id}: sem fonte`); else for (const f of fs) if (!fontes.has(f)) E(`${mod}/${r.id}: fonte desconhecida ${f}`);
    if (r.cont != null && !conts.has(r.cont)) E(`${mod}/${r.id}: continuidade desconhecida ${r.cont}`);
  }
  for (const r of listaDe(F, 'regras')) { if (!PERGUNTAS_REGRAS[r.id]) E(`regra ${r.id}: pergunta desconhecida`); if (!String(r.resposta || '').trim()) E(`regra ${r.id}: sem resposta`); for (const x of r.sistemas || []) ref(`regra ${r.id}`, 'sistemas', x); }
  const C = F.cosmologia || {};
  for (const e of C.eras || []) { if (!ANCORAS_ERA.includes(e.ancora)) E(`era ${e.id}: âncora fora de ${ANCORAS_ERA.join(', ')}`); if (!Number.isFinite(e.ordem)) E(`era ${e.id}: sem ordem`); }
  const eras = new Map((C.eras || []).map((e) => [e.id, e]));
  if (!(C.eras || []).some((e) => e.ancora === 'antes-da-obra')) avisos.push('cosmologia sem era anterior à obra');
  for (const a of listaDe(F, 'arcos')) { if (a.obra && !obras.has(a.obra)) E(`arco ${a.id}: obra inexistente ${a.obra}`); for (const ev of a.eventos || []) ref(`arco ${a.id}`, 'eventos', ev); }
  /* eventos: referências, ordem das causas e mortes */
  const evs = listaDe(F, 'eventos'); const porEv = idx.eventos;
  for (const e of evs) {
    if (!Number.isFinite(e.ordem)) E(`evento ${e.id}: sem ordem`);
    if (e.era && !eras.has(e.era)) E(`evento ${e.id}: era inexistente ${e.era}`);
    if (!e.era) E(`evento ${e.id}: sem era`);
    ref(`evento ${e.id}`, 'arcos', e.arco); ref(`evento ${e.id}`, 'lugares', e.lugar);
    for (const p of e.participantes || []) ref(`evento ${e.id}`, 'personagens', p);
    for (const c of e.causas || []) { const ec = porEv.get(c); if (!ec) E(`evento ${e.id}: causa inexistente ${c}`); else if (ec.ordem >= e.ordem) E(`evento ${e.id}: a causa ${c} não vem antes (ordem ${ec.ordem} ≥ ${e.ordem})`); }
    for (const g of e.gatilhos || []) if (!g.includes(':') && catalogoBase && !catalogoBase.some((x) => x.id === g)) E(`evento ${e.id}: gatilho desconhecido ${g}`); else if (g.includes(':')) ref(`evento ${e.id}`, 'gatilhos', g);
    for (const mu of e.muda || []) { if (!CAMPOS_MUDANCA.includes(mu.campo)) E(`evento ${e.id}: campo de mudança desconhecido ${mu.campo}`); ref(`evento ${e.id}`, 'personagens', mu.personagem); if (mu.campo === 'afiliacao' && mu.valor) ref(`evento ${e.id}`, 'organizacoes', mu.valor); if (mu.campo === 'lugar' && mu.valor) ref(`evento ${e.id}`, 'lugares', mu.valor); }
  }
  const mortes = new Map(); for (const e of [...evs].sort((a, b) => a.ordem - b.ordem)) {
    const volta = new Set((e.muda || []).filter((mu) => mu.campo === 'vivo' && mu.valor === true).map((mu) => mu.personagem)); /* quem volta à vida neste evento pode participar dele */
    for (const p of e.participantes || []) { const d = mortes.get(p); if (d && !volta.has(p) && !(e.comoEspirito || []).includes(p) && (e.cont ?? null) === (d.cont ?? null)) E(`evento ${e.id}: ${p} participa depois de morrer em ${d.id}`); }
    for (const mu of e.muda || []) { if (mu.campo === 'vivo' && mu.valor === false) mortes.set(mu.personagem, e); if (mu.campo === 'vivo' && mu.valor === true) mortes.delete(mu.personagem); }
  }
  for (const p of listaDe(F, 'personagens')) {
    if (!p.nome) E(`personagem ${p.id}: sem nome`);
    for (const a of p.afiliacoes || []) { ref(`personagem ${p.id}`, 'organizacoes', a.org); ref(`personagem ${p.id}`, 'eventos', a.desde); ref(`personagem ${p.id}`, 'eventos', a.ate); }
    for (const po of p.poderes || []) { if (po.sistema) ref(`personagem ${p.id}`, 'sistemas', po.sistema); ref(`personagem ${p.id}`, 'eventos', po.desde); }
    for (const f of p.familia || []) if (f.id) ref(`personagem ${p.id}`, 'personagens', f.id);
    if (p.especie && idx.especies.size && !tem('especies', p.especie)) E(`personagem ${p.id}: espécie inexistente ${p.especie}`);
    if (p.origem) ref(`personagem ${p.id}`, 'lugares', p.origem);
  }
  for (const l of listaDe(F, 'lugares')) { if (l.dentro) ref(`lugar ${l.id}`, 'lugares', l.dentro); for (const x of l.liga || []) ref(`lugar ${l.id} (liga)`, 'lugares', x); } /* UC-B02: rotas */
  for (const o of listaDe(F, 'organizacoes')) { if (o.sede) ref(`organização ${o.id}`, 'lugares', o.sede); for (const l of o.lideres || []) ref(`organização ${o.id}`, 'personagens', l); }
  for (const g of listaDe(F, 'gatilhos')) { if (g.universo !== m.id) E(`gatilho ${g.id}: universo ${g.universo} diferente da franquia ${m.id}`); for (const ev of g.exemplos || []) ref(`gatilho ${g.id}`, 'eventos', ev); }
  for (const en of listaDe(F, 'entradas')) { for (const mo of en.modos || []) if (!MODOS_ENTRADA.includes(mo)) E(`entrada ${en.id}: modo desconhecido ${mo}`); if (en.corpo) ref(`entrada ${en.id}`, 'personagens', en.corpo); ref(`entrada ${en.id}`, 'eventos', en.quando); }
  /* os gatilhos da franquia formam um catálogo válido com o universal */
  if (catalogoBase && listaDe(F, 'gatilhos').length) { try { criarCatalogoGatilhos({ base: catalogoBase, extras: listaDe(F, 'gatilhos') }); } catch (e) { E(String(e.message)); } }
  const contagem = Object.fromEntries(MODULOS_CANONE.filter((x) => x !== 'franquia').map((x) => [x, listaDe(F, x).length]));
  return { ok: erros.length === 0, erros: [...new Set(erros)], avisos, contagem };
}

/** Continuidade de um registro (a dele ou a principal). */
export const continuidadeDe = (F, r) => r?.cont ?? F.franquia.continuidades.find((c) => c.canonicidade === 'principal').id;
/** Eventos de uma continuidade (a principal mais os que pertencem à pedida), na ordem. Divergentes herdam da base até divergirem. */
export function eventosDaContinuidade(F, cont = null) {
  const prin = continuidadeDe(F, null); const alvo = cont || prin; const c = F.franquia.continuidades.find((x) => x.id === alvo); if (!c) throw new Error(`continuidade ${alvo} não existe`);
  const aceitas = new Set([alvo]); if (c.canonicidade !== 'principal') aceitas.add(c.divergeDe || prin);
  const corte = c.divergeEm != null ? listaDe(F, 'eventos').find((e) => e.id === c.divergeEm)?.ordem ?? Infinity : Infinity;
  return listaDe(F, 'eventos').filter((e) => { const ec = continuidadeDe(F, e); if (ec === alvo) return true; if (!aceitas.has(ec)) return false; return alvo === prin || e.ordem < corte; }).sort((a, b) => a.ordem - b.ordem);
}

/**
 * CA-C05: estado do mundo depois de um evento (inclusive), numa continuidade. Para cada personagem: vivo, lugar,
 * afiliações e poderes que valem naquele ponto, e o último evento que o mudou.
 */
export function estadoNoPonto(F, { apos, cont = null } = {}) {
  const evs = eventosDaContinuidade(F, cont); const alvo = evs.find((e) => e.id === apos); if (!alvo) throw new Error(`evento ${apos} não está na continuidade ${cont || 'principal'}`);
  const ord = new Map(listaDe(F, 'eventos').map((e) => [e.id, e.ordem])); const ate = alvo.ordem;
  const est = {};
  for (const p of listaDe(F, 'personagens')) {
    const estreia = p.estreia ? ord.get(p.estreia) : null;
    est[p.id] = { nome: p.nome, existe: estreia == null || estreia <= ate, vivo: true, lugar: p.origem ?? null, papel: p.papel ?? null,
      afiliacoes: (p.afiliacoes || []).filter((a) => (a.desde == null || ord.get(a.desde) <= ate) && (a.ate == null || ord.get(a.ate) > ate)).map((a) => a.org),
      poderes: (p.poderes || []).filter((po) => po.desde == null || ord.get(po.desde) <= ate).map((po) => po.nome), mudouEm: null };
  }
  for (const e of evs) { if (e.ordem > ate) break; for (const mu of e.muda || []) { const s = est[mu.personagem]; if (!s) continue; s.mudouEm = e.id;
    if (mu.campo === 'vivo') s.vivo = mu.valor; else if (mu.campo === 'lugar') s.lugar = mu.valor; else if (mu.campo === 'papel') s.papel = mu.valor;
    else if (mu.campo === 'afiliacao') { if (mu.sai) s.afiliacoes = s.afiliacoes.filter((a) => a !== mu.valor); else if (!s.afiliacoes.includes(mu.valor)) s.afiliacoes.push(mu.valor); }
    else if (mu.campo === 'poder') { if (mu.perde) s.poderes = s.poderes.filter((x) => x !== mu.valor); else if (!s.poderes.includes(mu.valor)) s.poderes.push(mu.valor); } } }
  return { apos, ordem: ate, era: alvo.era, arco: alvo.arco ?? null, personagens: est };
}

/** CA-C07: eras ordenadas do início dos tempos ao epílogo, com os eventos de cada uma. */
export function linhaDasEras(F, cont = null) {
  const evs = eventosDaContinuidade(F, cont); const A = { 'antes-da-obra': 0, obra: 1, 'depois-da-obra': 2 };
  return [...(F.cosmologia?.eras || [])].sort((a, b) => A[a.ancora] - A[b.ancora] || a.ordem - b.ordem).map((e) => ({ id: e.id, nome: e.nome, ancora: e.ancora, ordem: e.ordem, eventos: evs.filter((x) => x.era === e.id).map((x) => x.id) }));
}

/**
 * CA-C03: cobertura de uma franquia em três níveis. A (núcleo): o que o programa exige para a franquia ser usável;
 * B (aprofundado): elenco nomeado e eventos por arco; C (exaustivo): catálogos contra a contagem da fonte. Cada critério
 * diz o valor medido e o alvo; nada é estimado.
 */
export function coberturaFranquia(F, { personagensMinimos = 20 } = {}) {
  const m = F.franquia; const ref = m.referencias || {}; const arcos = listaDe(F, 'arcos'); const evs = listaDe(F, 'eventos'); const pers = listaDe(F, 'personagens');
  const prin = continuidadeDe(F, null); const arcosPrin = arcos.filter((a) => continuidadeDe(F, a) === prin);
  const nomesArcos = new Set(arcos.map((a) => a.nome)); const refArcos = ref.arcos || [];
  const eras = F.cosmologia?.eras || []; const c = (criterio, valor, alvo, ok = typeof valor === 'number' ? valor >= alvo : !!valor) => ({ criterio, valor, alvo, ok });
  const comEventos = arcos.filter((a) => (a.eventos || []).length || evs.some((e) => e.arco === a.id)).length;
  const A = [
    c('validador sem erro', validarFranquia(F).erros.length, 0, validarFranquia(F).erros.length === 0),
    c('eras antes da obra', eras.filter((e) => e.ancora === 'antes-da-obra').length, 1), c('era da obra', eras.filter((e) => e.ancora === 'obra').length, 1),
    c('lista de arcos de referência com fonte', refArcos.length, 1, refArcos.length > 0 && !!ref.fonte),
    c('arcos de referência cobertos', refArcos.filter((n) => nomesArcos.has(n)).length, refArcos.length || 1),
    c('todo arco com evento', comEventos, arcos.length || 1),
    c('personagens', pers.length, personagensMinimos),
    c('personagens com papel ou afiliação', pers.filter((p) => p.papel || (p.afiliacoes || []).length).length, Math.min(pers.length, personagensMinimos) || 1),
    c('sistemas de poder ou de regras', listaDe(F, 'sistemas').length, 1), c('lugares', listaDe(F, 'lugares').length, 5), c('organizações', listaDe(F, 'organizacoes').length, 1),
    c('gatilhos G3/G4', listaDe(F, 'gatilhos').length, 5), c('pontos de entrada', listaDe(F, 'entradas').length, 3),
    c('eventos da obra principal', evs.filter((e) => continuidadeDe(F, e) === prin).length, 2 * (arcosPrin.length || 1)),
  ];
  const porArco = arcos.map((a) => evs.filter((e) => e.arco === a.id).length);
  const B = [
    c('elenco nomeado da fonte', pers.length, ref.personagensNomeados || Infinity, ref.personagensNomeados ? pers.length >= 0.9 * ref.personagensNomeados : false),
    c('arcos com pelo menos 5 eventos', porArco.filter((n) => n >= 5).length, arcos.length || 1),
    c('continuidades secundárias com eventos marcados ou sem divergência registrada na fonte', m.continuidades.filter((x) => x.canonicidade !== 'principal' && (evs.some((e) => e.cont === x.id) || (x.canonicidade === 'secundaria' && !!x.semDivergenciaRegistrada?.fonte))).length, m.continuidades.filter((x) => x.canonicidade !== 'principal').length),
    c('glossário', listaDe(F, 'glossario').length, 30),
  ];
  const C = Object.entries(ref.catalogos || {}).map(([mod, alvo]) => c(`catálogo ${mod}`, listaDe(F, mod).length, alvo));
  const regras = new Map(listaDe(F, 'regras').map((r) => [r.id, r])); const R = Object.keys(PERGUNTAS_REGRAS).map((k) => c(`regra do mundo: ${k}`, regras.has(k) && (regras.get(k).fontes || []).length > 0, true));
  const nivel = (L) => ({ ok: L.length > 0 && L.every((x) => x.ok), feitos: L.filter((x) => x.ok).length, total: L.length, criterios: L });
  return { id: m.id, nome: m.nome, A: nivel(A), B: nivel(B), C: C.length ? nivel(C) : { ok: false, feitos: 0, total: 0, criterios: [], semCatalogo: true }, R: nivel(R) };
}
