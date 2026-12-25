/**
 * Motor narrativo — MN-O05: seis níveis de detalhe de simulação por personagem, escolhidos por relevância e urgência.
 *  0 estatístico (só existe), 1 resumo (estado mínimo), 2 agenda (cumpre compromissos marcados), 3 agregado (efeitos
 *  por capítulo), 4 individual (decide fora de cena), 5 em cena (detalhe total, com pensamentos e falas).
 * Ao descer, o detalhe vira resumo, mas os invariantes ficam: idade, local, agenda, efeitos pendentes e obrigações.
 * Enquanto está baixo, o tempo passa: a idade avança, a agenda vencida é cumprida (o local muda) e os efeitos vencidos
 * são aplicados uma vez. Ao subir, o detalhe volta coerente com o que passou. Limiares configuráveis.
 */
export const NIVEIS_DETALHE = Object.freeze(['estatistico', 'resumo', 'agenda', 'agregado', 'individual', 'cena']);
export function nivelPara({ relevancia = 0, urgencia = 0 }, limiares = [0.1, 0.25, 0.45, 0.65, 0.85]) { const v = Math.max(relevancia, urgencia * 1.1); let n = 0; for (const l of limiares) if (v >= l) n++; return n; }
export function criarNiveisDeDetalhe() {
  const P = new Map(); const log = [];
  const avancar = (p, cap) => { const dt = cap - p.cap; if (dt <= 0) return; p.idade = +(p.idadeBase + (cap - p.capBase) / (p.capitulosPorAno || 12)).toFixed(4); /* sem arredondamento acumulado */
    for (const a of p.agenda) if (!a.feito && a.cap <= cap) { a.feito = true; if (a.local) p.local = a.local; log.push({ quem: p.id, cumpriu: a.o, cap: a.cap, nivel: p.nivel }); }
    for (const e of p.efeitos) if (!e.aplicado && e.cap <= cap) { e.aplicado = true; p.estado[e.atributo] = (p.estado[e.atributo] ?? 0) + e.delta; log.push({ quem: p.id, efeito: e.atributo, cap: e.cap, nivel: p.nivel }); }
    p.cap = cap; };
  return {
    criar(id, { idade, local, cap = 0, capitulosPorAno = 12, agenda = [], efeitos = [], obrigacoes = [], detalhe = {} }) { P.set(id, { id, idade, idadeBase: idade, capBase: cap, local, cap, capitulosPorAno, agenda: agenda.map((x) => ({ ...x })), efeitos: efeitos.map((x) => ({ ...x })), obrigacoes: [...obrigacoes], estado: {}, detalhe: structuredClone(detalhe), nivel: 5 }); },
    mudar(id, nivel, cap) { const p = P.get(id); avancar(p, cap); const de = p.nivel; p.nivel = nivel; if (nivel <= 1 && p.detalhe) { p.resumo = { humor: p.detalhe.humor ?? null, ultimoPensamento: (p.detalhe.pensamentos || []).at(-1) ?? null }; p.detalhe = null; }
      if (nivel >= 4 && !p.detalhe) p.detalhe = { humor: p.resumo?.humor ?? null, pensamentos: p.resumo?.ultimoPensamento ? [p.resumo.ultimoPensamento] : [], reconstruido: true }; log.push({ quem: id, de, para: nivel, cap }); return this.ver(id); },
    porRelevancia(id, sinais, cap, limiares) { return this.mudar(id, nivelPara(sinais, limiares), cap); },
    avancarAte(cap) { for (const p of P.values()) avancar(p, cap); },
    ver(id) { const p = P.get(id); return structuredClone({ id, nivel: p.nivel, nome: NIVEIS_DETALHE[p.nivel], idade: p.idade, local: p.local, agenda: p.agenda, efeitos: p.efeitos, obrigacoes: p.obrigacoes, estado: p.estado, detalhe: p.detalhe, cap: p.cap }); },
    get registro() { return log.map((x) => ({ ...x })); },
  };
}
