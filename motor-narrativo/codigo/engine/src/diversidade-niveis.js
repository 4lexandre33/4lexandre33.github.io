/**
 * Motor narrativo — v5.46 · P09-G-01: repetição semântica por nível (ação, cena, conflito, arco).
 * Cada nível tem uma assinatura estrutural, sem palavras de superfície, e um hash curto dela:
 * - ação: verbo + classe do objeto + agente;
 * - cena: tipo + participantes + desfecho;
 * - conflito: tipo + partes (em ordem estável);
 * - arco: a sequência dos tipos de cena do capítulo.
 * `repeticaoPorNivel(itens, { janelas })` conta, por nível, as repetições dentro da janela de cada nível (ação 6
 * itens, cena 4, conflito 3, arco 3). Um item marcado como repetição intencional (`intencional: 'paralelo' | 'refrao'
 * | 'eco'`) não conta e é listado à parte. `itensDaObra(obra)` tira os itens dos capítulos (roteiro, plano, Propp).
 * Nada fica no módulo.
 */
const hash = (s) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; return h.toString(16).padStart(8, '0'); };
export function assinaturaDeNivel(nivel, x) {
  const a = nivel === 'acao' ? `${x.verbo}|${x.classeObjeto || x.objeto || '-'}|${x.quem || '-'}` : nivel === 'cena' ? `${x.tipo}|${[...(x.participantes || [])].sort().join('+')}|${x.desfecho || '-'}` : nivel === 'conflito' ? `${x.tipo}|${[...(x.partes || [])].sort().join('×')}` : `${(x.sequencia || []).join('>')}`;
  return { nivel, assinatura: a, hash: hash(`${nivel}:${a}`) };
}
export const JANELAS_NIVEL = Object.freeze({ acao: 6, cena: 4, conflito: 3, arco: 3 });
export function repeticaoPorNivel(itens = [], { janelas = JANELAS_NIVEL } = {}) {
  const por = {}; for (const it of itens) (por[it.nivel] ||= []).push(it);
  const out = {};
  for (const [nivel, lista] of Object.entries(por)) {
    const J = janelas[nivel] ?? 4; const reps = [], intencionais = []; const hs = lista.map((x) => assinaturaDeNivel(nivel, x).hash);
    lista.forEach((x, i) => { const ant = hs.slice(Math.max(0, i - J), i); if (!ant.includes(hs[i])) return; (x.intencional ? intencionais : reps).push({ i, assinatura: assinaturaDeNivel(nivel, x).assinatura, ...(x.intencional ? { como: x.intencional } : {}) }); });
    out[nivel] = { itens: lista.length, distintos: new Set(hs).size, repeticoes: reps.length, taxa: +(reps.length / Math.max(1, lista.length)).toFixed(3), intencionais, exemplos: reps.slice(0, 3) };
  }
  return out;
}
export function itensDaObra(obra) {
  const it = [];
  for (const c of obra.capitulos || []) {
    for (const r of c.roteiro || []) it.push({ nivel: 'acao', verbo: r.verbo, classeObjeto: r.objeto, quem: r.quem, cap: c.numero });
    (c.plano || []).forEach((tipo, k) => it.push({ nivel: 'cena', tipo, participantes: [], desfecho: (c.propp || [])[k] || null, cap: c.numero }));
    for (const f of c.propp || []) if (/dano|combate|luta|perseguição|proibição/.test(f)) it.push({ nivel: 'conflito', tipo: f, partes: ['G'], cap: c.numero });
    it.push({ nivel: 'arco', sequencia: c.plano || [], cap: c.numero });
  }
  return it;
}
