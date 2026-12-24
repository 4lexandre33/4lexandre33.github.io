/**
 * Motor narrativo — MN-E05: resumo reversível e esquecimento sem perda.
 *  - consolidar(eventos): agrupa proposições (sujeito, predicado, objeto) mantendo a polaridade (afirmou × negou) e as
 *    fontes (IDs dos eventos); o resumo nunca vira uma proposição nova sem fonte, e uma negação continua negação.
 *  - expandir(resumo, diario): devolve exatamente os eventos de origem (pelo diário), na ordem.
 *  - lembranças de um personagem: esquecer tira a lembrança do acesso dele, mas o evento continua no diário; um
 *    gatilho (o mesmo objeto ou pessoa voltando) pode reativar. Perder seria apagar o evento: isso não acontece aqui.
 */
export function consolidar(eventos, { titulo = null } = {}) {
  const grupos = new Map();
  for (const e of eventos) for (const p of e.proposicoes || [{ sujeito: e.agente ?? e.participantes?.[0]?.id ?? null, predicado: e.tipo, objeto: e.papeis?.objeto ?? null, polaridade: e.polaridade ?? true }]) {
    const k = `${p.sujeito}|${p.predicado}|${p.objeto}|${p.polaridade !== false}`; const g = grupos.get(k) || { sujeito: p.sujeito, predicado: p.predicado, objeto: p.objeto, polaridade: p.polaridade !== false, fontes: [], vezes: 0 };
    g.fontes.push(e.id); g.vezes++; grupos.set(k, g); }
  const fontes = [...new Set(eventos.map((e) => e.id))];
  return { titulo, proposicoes: [...grupos.values()], fontes, deCap: Math.min(...eventos.map((e) => e.instante?.cap ?? Infinity)), ateCap: Math.max(...eventos.map((e) => e.instante?.cap ?? -Infinity)) };
}
export async function expandir(resumo, diario, obra, ramo = 'principal') { const out = []; for (const id of resumo.fontes) { const e = await diario.porId(obra, ramo, id); if (!e) throw Object.assign(new Error(`fonte do resumo não está no diário: ${id}`), { codigo: 'FONTE_PERDIDA' }); out.push(e); } return out; }
export function criarLembrancas(dono) {
  const ativas = new Map(); const esquecidas = new Map(); // id → { gatilhos }
  return {
    dono,
    lembrar(e, gatilhos = []) { esquecidas.delete(e.id); ativas.set(e.id, { id: e.id, gatilhos: new Set(gatilhos) }); },
    esquecer(id) { const x = ativas.get(id); if (!x) return false; ativas.delete(id); esquecidas.set(id, x); return true; },
    lembra: (id) => ativas.has(id),
    /** um gatilho presente na cena reativa as lembranças esquecidas que ele toca */
    reativar(gatilho) { const r = []; for (const [id, x] of esquecidas) if (x.gatilhos.has(gatilho)) { esquecidas.delete(id); ativas.set(id, x); r.push(id); } return r; },
    acessiveis: () => [...ativas.keys()], esquecidas: () => [...esquecidas.keys()],
  };
}
