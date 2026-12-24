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
