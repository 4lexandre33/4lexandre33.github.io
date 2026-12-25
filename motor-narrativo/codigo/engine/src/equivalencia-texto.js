/**
 * Motor narrativo — MN-H10: equivalência entre eventos previstos, realizados e texto. Cada frase do capítulo aponta os
 * eventos que conta (frase.ev). A verificação confere, por cena:
 *  - previsto e realizado: todo evento apontado por uma frase existe confirmado no núcleo;
 *  - realizado e texto: todo evento material que alguma frase contava continua contado por uma frase presente no texto
 *    final — ou está numa elipse autorizada e rastreada ({ evento, motivo }); sem isso, a cena fica inválida;
 *  - texto e realizado: frase presente que aponta evento inexistente também invalida a cena.
 * Evento material: muda posse, lugar, estado, corpo, saber, relação, objetivo ou destrói algo.
 */
const MATERIAIS = new Set(['dono', 'esta_em', 'estado', 'fisico', 'sabe', 'cre', 'relacao', 'objetivo', 'destruido', 'proprietario', 'incrementa', 'tempo_corpo', 'tentou']);
const material = (e) => (e?.efeitos || []).some((f) => MATERIAIS.has(f.tipo));
export function verificarEquivalencia(capitulo, N, { texto = capitulo.texto, elipses = capitulo.elipticos || [] } = {}) {
  const autorizadas = new Map(elipses.filter((x) => x && x.evento && x.motivo).map((x) => [x.evento, x.motivo]));
  const porEvento = new Map(); for (const f of capitulo.frases || []) for (const id of f.ev || []) (porEvento.get(id) || porEvento.set(id, []).get(id)).push(f);
  const cenas = new Map(); const cena = (k) => cenas.get(k) || cenas.set(k, { cena: k, problemas: [], elipses: [] }).get(k);
  for (const [id, fs] of porEvento) { const e = N.eventoPorId(id); const k = fs[0].idxCena ?? e?.instante?.cena ?? 0; const presentes = fs.filter((f) => texto.includes(f.texto));
    if (!e) { if (presentes.length) cena(k).problemas.push({ tipo: 'frase-sem-evento', evento: id, frase: presentes[0].texto }); continue; }
    if (!material(e)) continue;
    if (presentes.length) continue;
    if (autorizadas.has(id)) { cena(k).elipses.push({ evento: id, tipo: e.tipo, motivo: autorizadas.get(id) }); continue; }
    cena(k).problemas.push({ tipo: 'evento-sem-frase', evento: id, acao: e.tipo, efeitos: e.efeitos.map((f) => f.tipo), frase: fs[0].texto }); }
  const lista = [...cenas.values()].sort((a, b) => a.cena - b.cena); for (const c of lista) c.valida = c.problemas.length === 0;
  return { capitulo: capitulo.numero, valido: lista.every((c) => c.valida), cenas: lista, invalidas: lista.filter((c) => !c.valida).map((c) => c.cena), eventosVerificados: porEvento.size };
}
