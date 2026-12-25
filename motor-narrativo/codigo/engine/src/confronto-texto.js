/**
 * Motor narrativo — MN-J02: confronta o texto de cada capítulo com a projeção do registro confirmado (núcleo).
 * Por capítulo: quem o texto nomeia (personagens, por nome e apelido) e se cada um já existia naquele ponto; quem
 * conduziu cena no capítulo (agente de iniciar/resolver cena) e não aparece no texto; quem estava morto e ainda age em
 * evento posterior; e vocabulário proibido (de outro universo) vazando no texto. Divergência é listada com o capítulo
 * e o motivo — nada é corrigido aqui.
 */
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export function confrontarTextoComProjecao(obra, { proibidos = [] } = {}) {
  const N = obra.nucleoAPI; if (!N) throw new Error('confronto: a obra não traz o núcleo (nucleoAPI)');
  const evs = [...N.eventos].filter(Boolean); const ids = new Set(); for (const e of evs) { if (e.agente) ids.add(e.agente); for (const v of Object.values(e.papeis || {})) if (typeof v === 'string' && v.startsWith('ent_')) ids.add(v); }
  const pers = [...ids].map((id) => N.entidadePorId(id)).filter((e) => e?.classe === 'personagem' && e.nome);
  const rx = new Map(pers.map((p) => [p.id, new RegExp(`(^|[^\\p{L}])(${[p.nome, ...(p.apelidos || [])].filter((x) => x && x.length > 2).map(esc).join('|')})(?=[^\\p{L}]|$)`, 'u')]));
  const morte = new Map(); for (const e of evs) if (e.tipo === 'morrer' && e.papeis?.paciente && !morte.has(e.papeis.paciente)) morte.set(e.papeis.paciente, e.instante?.cap ?? 0);
  const primeira = new Map(); for (const e of evs) for (const id of [e.agente, ...Object.values(e.papeis || {})]) if (typeof id === 'string' && id.startsWith('ent_') && !primeira.has(id)) primeira.set(id, e.instante?.cap ?? 0);
  const proib = proibidos.length ? new RegExp(`(^|[^\\p{L}])(${proibidos.map(esc).join('|')})(?=[^\\p{L}]|$)`, 'iu') : null;
  const capitulos = obra.capitulos.map((c) => { const n = c.numero; const texto = c.texto || '';
    const citados = pers.filter((p) => rx.get(p.id).test(texto)).map((p) => p.id);
    const CENA = evs.some((e) => e.tipo === 'iniciar_cena'); /* planejador piloto marca as cenas; o genérico, não — aí conta quem age em cena (fora de cena, objetivos e estado não contam) */
    const conduziram = [...new Set(evs.filter((e) => e.instante?.cap === n && e.agente && (CENA ? ['iniciar_cena', 'resolver_cena'].includes(e.tipo) : !/fora_de_cena|^objetivo$|mudar_estado|decisao_coletiva|^saber$/.test(e.tipo))).map((e) => e.agente))].filter((id) => rx.has(id));
    const problemas = [];
    for (const id of citados) if ((primeira.get(id) ?? Infinity) > n) problemas.push({ tipo: 'citado-antes-de-existir', quem: N.entidadePorId(id).nome, motivo: `nomeado no capítulo ${n}, primeiro evento no ${primeira.get(id)}` });
    for (const id of conduziram) if (!citados.includes(id)) problemas.push({ tipo: 'conduz-cena-sem-aparecer', quem: N.entidadePorId(id).nome, motivo: `conduz cena no capítulo ${n} e o texto não o nomeia` });
    for (const e of evs.filter((x) => x.instante?.cap === n && x.agente && morte.has(x.agente) && morte.get(x.agente) < n && !/fora_de_cena|lembr|mudar_estado/.test(x.tipo))) problemas.push({ tipo: 'morto-age', quem: N.entidadePorId(e.agente)?.nome, motivo: `${e.tipo} no capítulo ${n}, morto no ${morte.get(e.agente)}` });
    if (proib) { const m = texto.match(proib); if (m) problemas.push({ tipo: 'vazamento', quem: null, motivo: `"${m[2]}" de outro universo no capítulo ${n}` }); }
    return { numero: n, citados: citados.map((id) => N.entidadePorId(id).nome), conduziram: conduziram.map((id) => N.entidadePorId(id).nome), problemas }; });
  return { capitulos, problemas: capitulos.flatMap((c) => c.problemas.map((p) => ({ capitulo: c.numero, ...p }))), personagens: pers.length };
}
