/**
 * Motor narrativo — MN-C01: formato 2 do pacote de universo (entrada externa versionada) e conversor do formato 1.
 * O formato 2 separa o que é do universo (personagens, lugares, entidades, facções, regras, ações, poderes, vocabulário,
 * perfis, mistérios) do que é estrutura de um planejador (adaptadores.piloto: o plano de capítulos, os termos adaptados e
 * as técnicas por papel do piloto). Marcos canônicos viram contratos de evento (tipo, participantes, resultado esperado,
 * janela, política), base de MN-C06. `converterPacoteV1` devolve o pacote 2, a lista explícita de campos do formato 1 que
 * não têm equivalente no núcleo do formato 2 (e para onde foram) e as lacunas (o que o formato 2 pede e o 1 não traz).
 * O esquema JSON está em docs/desenvolvimento/mn/esquema-pacote-v2.json. Nada fica guardado no módulo.
 */
export const FORMATO_PACOTE = 2;
const MAPA_V1 = {
  manifesto: { para: 'manifesto' }, personagens: { para: 'personagens' }, lugares: { para: 'lugares' }, entidades: { para: 'entidades' }, faccoes: { para: 'faccoes' },
  regras: { para: 'regras' }, acoes: { para: 'acoes' }, perfis: { para: 'perfis' },
  poderes: { para: 'poderes', parcial: { 'poderes.tecnicas': 'técnicas indexadas pelos papéis do piloto (G, A, A2, inimigo), sem papel genérico: vão para adaptadores.piloto.tecnicasPorPapel' } },
  vocabulario: { para: 'vocabulario', parcial: { 'vocabulario.termos': 'termos de adaptação do piloto (nome do piloto → nome do universo): vão para adaptadores.piloto.termos' } },
  cronologia: { para: null, parcial: { 'cronologia.plano': 'plano de capítulos do planejador piloto: vai para adaptadores.piloto.plano' } }, /* cronologia.misterio tem equivalente: misterios[0] */
  'eventos-canonicos': { para: 'marcos', parcial: { 'eventos-canonicos[].cena': 'tipo de cena do plano não identifica o acontecimento: vira marcos[].cenaDoPlano (só sinal de planejamento)' } },
};
const MARCO_LACUNAS = ['tipo', 'participantes', 'resultadoEsperado', 'precondicoes'];
export function converterPacoteV1(v1) {
  if (!v1 || typeof v1 !== 'object') throw new Error('pacote do formato 1 ausente');
  const fmt = v1.manifesto?.formato ?? 1; if (fmt !== 1) throw new Error(`conversor do formato 1 recebeu formato ${fmt}`);
  const p = { manifesto: { ...v1.manifesto, formato: FORMATO_PACOTE, convertidoDe: 1 }, adaptadores: {} }; const semEquivalente = []; const lacunas = [];
  for (const [k, v] of Object.entries(v1)) {
    const m = MAPA_V1[k]; if (!m) { semEquivalente.push({ caminho: k, destino: 'adaptadores.desconhecido.' + k, motivo: 'campo desconhecido do formato 1' }); (p.adaptadores.desconhecido ||= {})[k] = structuredClone(v); continue; }
    if (m.para && k !== 'manifesto') p[m.para] = structuredClone(v);
    for (const [cam, motivo] of Object.entries(m.parcial || {})) { const [raiz, sub] = cam.replace('[]', '').split('.'); const tem = Array.isArray(v) ? v.some((x) => x?.[sub] !== undefined) : v?.[sub] !== undefined; if (tem) semEquivalente.push({ caminho: cam, motivo }); }
  }
  const pil = (p.adaptadores.piloto = {});
  if (v1.cronologia?.plano !== undefined) pil.plano = structuredClone(v1.cronologia.plano);
  if (v1.vocabulario?.termos !== undefined) { pil.termos = structuredClone(v1.vocabulario.termos); delete p.vocabulario.termos; }
  if (v1.poderes?.tecnicas !== undefined) { pil.tecnicasPorPapel = structuredClone(v1.poderes.tecnicas); delete p.poderes.tecnicas; }
  p.misterios = v1.cronologia?.misterio ? [structuredClone(v1.cronologia.misterio)] : [];
  p.marcos = (v1['eventos-canonicos'] || []).map((e) => ({ id: e.id, descricao: e.descricao, janela: { cap: e.cap }, politica: e.obrigatorio ? 'obrigatorio' : 'alteravel', cenaDoPlano: e.cena ?? null, tipo: null, participantes: [], precondicoes: [], resultadoEsperado: [] }));
  for (const m of p.marcos) lacunas.push({ caminho: `marcos[${m.id}]`, faltam: MARCO_LACUNAS, motivo: 'o formato 1 só diz a cena do plano; sem tipo, participantes e resultado o marco não pode ser confirmado (MN-C06)' });
  if (!v1.fontes) lacunas.push({ caminho: 'fontes', faltam: ['fontes'], motivo: 'o formato 1 não registra a origem de cada afirmação (obra, edição, referência)' });
  p.fontes = v1.fontes ? structuredClone(v1.fontes) : [];
  if (!Object.keys(pil).length) delete p.adaptadores.piloto;
  return { pacote: p, semEquivalente, lacunas };
}
/** validação mínima do formato 2 (a do esquema JSON); devolve [{ caminho, mensagem }] */
export function validarPacoteV2(p) {
  const E = []; const e = (caminho, mensagem) => E.push({ caminho, mensagem });
  if (p?.manifesto?.formato !== FORMATO_PACOTE) e('manifesto.formato', `esperado ${FORMATO_PACOTE}`); for (const k of ['id', 'nome', 'versao', 'enredo']) if (!p?.manifesto?.[k]) e('manifesto.' + k, 'obrigatório');
  for (const k of ['personagens', 'lugares', 'entidades', 'marcos', 'misterios', 'fontes']) if (!Array.isArray(p?.[k])) e(k, 'lista obrigatória');
  if (!p?.regras || typeof p.regras !== 'object') e('regras', 'objeto obrigatório');
  const ids = new Set(); for (const [i, x] of (p?.personagens || []).entries()) { if (!x?.id) e(`personagens[${i}].id`, 'obrigatório'); else if (ids.has(x.id)) e(`personagens[${i}].id`, `repetido: ${x.id}`); else ids.add(x.id); }
  for (const [i, m] of (p?.marcos || []).entries()) { if (!m?.id) e(`marcos[${i}].id`, 'obrigatório'); if (!['obrigatorio', 'alteravel', 'proibido'].includes(m?.politica)) e(`marcos[${i}].politica`, `inválida: ${m?.politica}`); if (!Number.isInteger(m?.janela?.cap) || m.janela.cap < 1) e(`marcos[${i}].janela.cap`, 'capítulo inválido'); for (const k of MARCO_LACUNAS) if (!(k in (m || {}))) e(`marcos[${i}].${k}`, 'campo ausente'); }
  return E;
}

/**
 * MN-C02 · validação profunda do formato 2. Além da forma: referências (IDs citados que não existem), intervalos
 * (janela de marco, validade de/até), ciclos (dependências entre marcos), afirmações conflitantes (mesmo sujeito e
 * predicado com valores diferentes, cada uma com a sua fonte) e chaves perigosas (__proto__, constructor, prototype).
 * Cada erro traz o caminho JSON; o de conflito traz os dois caminhos, os dois valores e as duas fontes.
 */
export function validarPacoteProfundo(p) {
  const E = [...validarPacoteV2(p)]; const e = (caminho, mensagem, extra = {}) => E.push({ caminho, mensagem, ...extra });
  const PERIGOSAS = new Set(['__proto__', 'constructor', 'prototype']);
  const andar = (v, cam) => { if (!v || typeof v !== 'object') return; for (const k of Object.keys(v)) { if (PERIGOSAS.has(k)) e(`${cam}.${k}`, 'chave proibida (dado executável ou de protótipo)'); andar(v[k], Array.isArray(v) ? `${cam}[${k}]` : `${cam}.${k}`); } };
  andar(p, '$');
  const ids = new Set([...(p.personagens || []).map((x) => x.id), ...(p.entidades || []).map((x) => x.id), ...(p.faccoes || []).map((x) => x.id)]); const lugares = new Set((p.lugares || []).map((l) => l.nome));
  const fontes = new Set((p.fontes || []).map((f) => f.id));
  (p.faccoes || []).forEach((f, i) => (f.membros || []).forEach((m, j) => { if (!ids.has(m)) e(`$.faccoes[${i}].membros[${j}]`, `referência a ID inexistente: ${m}`); }));
  const marcos = new Map((p.marcos || []).map((m) => [m.id, m]));
  (p.marcos || []).forEach((m, i) => { (m.participantes || []).forEach((x, j) => { const id = typeof x === 'string' ? x : x?.id; if (!ids.has(id)) e(`$.marcos[${i}].participantes[${j}]`, `referência a ID inexistente: ${id}`); });
    if (m.local && !lugares.has(m.local)) e(`$.marcos[${i}].local`, `lugar inexistente: ${m.local}`);
    if (m.janela?.ate != null && m.janela.ate < m.janela.cap) e(`$.marcos[${i}].janela.ate`, `janela termina (${m.janela.ate}) antes de começar (${m.janela.cap})`);
    for (const [j, d] of (m.dependencias || []).entries()) { if (!marcos.has(d)) e(`$.marcos[${i}].dependencias[${j}]`, `marco inexistente: ${d}`); else if (marcos.get(d).janela?.cap > m.janela?.cap) e(`$.marcos[${i}].dependencias[${j}]`, `depende de ${d}, que vem depois (cap ${marcos.get(d).janela.cap} > ${m.janela.cap})`); }
    if (m.fonte && !fontes.has(m.fonte)) e(`$.marcos[${i}].fonte`, `fonte inexistente: ${m.fonte}`); });
  // ciclos entre marcos (dependências)
  const cor = new Map(); const pilha = []; const dfs = (id) => { cor.set(id, 1); pilha.push(id); for (const d of marcos.get(id)?.dependencias || []) { if (!marcos.has(d)) continue; if (cor.get(d) === 1) { const ciclo = pilha.slice(pilha.indexOf(d)).concat(d); e(`$.marcos[${[...marcos.keys()].indexOf(id)}].dependencias`, `ciclo entre marcos: ${ciclo.join(' → ')}`, { ciclo }); } else if (!cor.get(d)) dfs(d); } pilha.pop(); cor.set(id, 2); };
  for (const id of marcos.keys()) if (!cor.get(id)) dfs(id);
  // afirmações: origem obrigatória e conflitos entre afirmações sobre o mesmo sujeito e predicado
  const vistos = new Map(); (p.afirmacoes || []).forEach((a, i) => { const cam = `$.afirmacoes[${i}]`; if (!a.fonte) e(cam + '.fonte', 'afirmação sem fonte'); else if (!fontes.has(a.fonte)) e(cam + '.fonte', `fonte inexistente: ${a.fonte}`);
    if (a.sujeito && !ids.has(a.sujeito)) e(cam + '.sujeito', `referência a ID inexistente: ${a.sujeito}`);
    if (a.validade && a.validade.ate != null && a.validade.ate < a.validade.de) e(cam + '.validade', `validade termina antes de começar (${a.validade.de}..${a.validade.ate})`);
    const k = `${a.sujeito}|${a.predicado}`; const ant = vistos.get(k);
    const sobrepoe = (x, y) => (x.validade?.de ?? -Infinity) <= (y.validade?.ate ?? Infinity) && (y.validade?.de ?? -Infinity) <= (x.validade?.ate ?? Infinity);
    if (ant && JSON.stringify(ant.a.valor) !== JSON.stringify(a.valor) && sobrepoe(ant.a, a) && (a.modalidade ?? 'fato') === 'fato' && (ant.a.modalidade ?? 'fato') === 'fato') e(cam, `afirmações conflitantes sobre ${a.sujeito}.${a.predicado}: ${JSON.stringify(ant.a.valor)} (fonte ${ant.a.fonte}) × ${JSON.stringify(a.valor)} (fonte ${a.fonte})`, { conflito: [{ caminho: ant.cam, valor: ant.a.valor, fonte: ant.a.fonte }, { caminho: cam, valor: a.valor, fonte: a.fonte }] });
    else if (!ant) vistos.set(k, { a, cam }); });
  return E;
}

/**
 * MN-C08 · leva um pacote do formato 2 de volta à forma que o carregador do motor lê (formato 1), para que o pacote
 * publicado em docs/modelos-json gere obra direto. Faz o caminho inverso de converterPacoteV1: adaptadores do piloto
 * voltam para cronologia, vocabulário e poderes; marcos viram eventos canônicos; mistérios[0] volta para a cronologia;
 * fontes (lista) viram o objeto { id: fonte }. Marcos e afirmações continuam disponíveis no pacote 2 para os
 * contratos (MN-C06) — o carregador antigo só não os usa.
 */
export function paraFormatoDoMotor(p2) {
  if ((p2?.manifesto?.formato ?? 1) !== FORMATO_PACOTE) return p2;
  const { adaptadores = {}, marcos = [], misterios = [], fontes = [], afirmacoes, manifesto, ...resto } = structuredClone(p2);
  const { convertidoDe, ...man } = manifesto; const v1 = { manifesto: { ...man, formato: 1 }, ...resto, ...(adaptadores.desconhecido || {}) };
  const pil = adaptadores.piloto || {};
  if (pil.termos !== undefined) v1.vocabulario = { ...(v1.vocabulario || {}), termos: pil.termos };
  if (pil.tecnicasPorPapel !== undefined) v1.poderes = { ...(v1.poderes || {}), tecnicas: pil.tecnicasPorPapel };
  if (pil.plano !== undefined || misterios.length) v1.cronologia = { ...(v1.cronologia || {}), ...(pil.plano !== undefined ? { plano: pil.plano } : {}), ...(misterios.length ? { misterio: misterios[0] } : {}) };
  /* só marcos com cena do plano viram eventos canônicos do carregador antigo; os de contrato (tipo, participantes, resultado) são conferidos por avaliarContratos */
  const comCena = marcos.filter((m) => m.cenaDoPlano); if (comCena.length) v1['eventos-canonicos'] = comCena.map((m) => ({ id: m.id, descricao: m.descricao, cap: m.janela?.cap, cena: m.cenaDoPlano, ...(m.politica === 'obrigatorio' ? { obrigatorio: true } : {}) }));
  /* 'fontes' do formato 1 são fontes de energia/sinais (com gatilhos); as do formato 2 são referências bibliográficas, que o carregador não usa */
  const lista = Array.isArray(fontes) ? fontes : Object.entries(fontes || {}).map(([id, f]) => ({ id, ...f })); const deSinais = lista.filter((f) => Array.isArray(f?.gatilhos)); if (deSinais.length) v1.fontes = Array.isArray(fontes) ? Object.fromEntries(deSinais.map((f) => [f.id, f])) : fontes;
  return v1;
}
