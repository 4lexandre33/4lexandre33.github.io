/**
 * Motor narrativo — MN-C03: camadas do cânone. Quatro camadas que não se misturam:
 *  - canone: o que a obra de origem estabelece (marcos e afirmações do pacote, com fontes), congelado;
 *  - versao: qual obra, edição ou adaptação e o ponto de corte (do manifesto);
 *  - alteracoes: decisões do autor, por ramo (remover, substituir ou acrescentar um marco ou afirmação);
 *  - realizada: o que aconteceu de fato num ramo (eventos confirmados), que vem do diário e não do pacote.
 * Uma alteração nunca muda o cânone: produz o pacote efetivo de um ramo. Marco obrigatório só muda com autorização
 * explícita. O cânone tem impressão (hash) estável, e é assim que se prova que o original continua reproduzível.
 */
import { hashTexto } from './memoria.js';
const congelar = (o) => { if (o && typeof o === 'object') { Object.freeze(o); for (const v of Object.values(o)) congelar(v); } return o; };
const ordenado = (v) => (Array.isArray(v) ? v.map(ordenado) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, ordenado(v[k])])) : v);
export const impressaoDoCanone = (pacote) => hashTexto(JSON.stringify(ordenado({ marcos: pacote.marcos || [], afirmacoes: pacote.afirmacoes || [], fontes: pacote.fontes || [] })));
export function criarCamadasDeCanone(pacote) {
  const canone = congelar(structuredClone({ marcos: pacote.marcos || [], afirmacoes: pacote.afirmacoes || [], fontes: pacote.fontes || [] }));
  const versao = congelar({ obra: pacote.manifesto?.obraDeOrigem ?? pacote.manifesto?.nome ?? null, edicao: pacote.manifesto?.edicao ?? null, pontoDeCorte: pacote.manifesto?.pontoDeCorte ?? null, versaoPacote: pacote.manifesto?.versao ?? null });
  const alteracoes = new Map(); // ramo → lista
  const impressao = impressaoDoCanone(pacote);
  function alterar(ramo, alt) {
    if (!ramo) throw new Error('alteração precisa de ramo'); const { id, op, alvo, valor, autorizada = false, motivo = '' } = alt;
    if (!['remover', 'substituir', 'acrescentar'].includes(op)) throw new Error(`operação desconhecida: ${op}`);
    const [colecao, ref] = String(alvo).split(':'); if (!['marco', 'afirmacao'].includes(colecao)) throw new Error(`alvo desconhecido: ${alvo}`);
    const lista = colecao === 'marco' ? canone.marcos : canone.afirmacoes; const original = op === 'acrescentar' ? null : lista.find((x, i) => (x.id ?? String(i)) === ref);
    if (op !== 'acrescentar' && !original) throw Object.assign(new Error(`alteração de ${alvo}: não existe no cânone`), { codigo: 'ALVO_INEXISTENTE' });
    if (colecao === 'marco' && original?.politica === 'obrigatorio' && !autorizada) throw Object.assign(new Error(`marco ${ref} é obrigatório no cânone: alterar exige autorizada: true`), { codigo: 'OBRIGATORIO' });
    (alteracoes.get(ramo) || alteracoes.set(ramo, []).get(ramo)).push(congelar(structuredClone({ id: id ?? `${ramo}#${(alteracoes.get(ramo)?.length || 0) + 1}`, op, alvo, valor: valor ?? null, autorizada, motivo })));
  }
  /** pacote efetivo de um ramo: cânone + alterações daquele ramo (o principal sem alterações é o próprio cânone) */
  function efetivo(ramo = 'principal') {
    const p = structuredClone(pacote); p.marcos = structuredClone(canone.marcos); p.afirmacoes = structuredClone(canone.afirmacoes);
    for (const a of alteracoes.get(ramo) || []) { const [colecao, ref] = a.alvo.split(':'); const k = colecao === 'marco' ? 'marcos' : 'afirmacoes'; const i = p[k].findIndex((x, j) => (x.id ?? String(j)) === ref);
      if (a.op === 'remover') p[k].splice(i, 1); else if (a.op === 'substituir') p[k][i] = { ...p[k][i], ...a.valor, alteradoPor: a.id }; else p[k].push({ ...a.valor, alteradoPor: a.id }); }
    return p;
  }
  /** de que camada vem um marco no ramo: canone, alteracao (com o id) ou ausente (removido) */
  function camadaDe(ramo, marcoId) { const alt = [...(alteracoes.get(ramo) || [])].reverse().find((a) => a.alvo === 'marco:' + marcoId); if (alt) return { camada: alt.op === 'remover' ? 'removido' : 'alteracao', alteracao: alt.id }; return canone.marcos.some((m) => m.id === marcoId) ? { camada: 'canone' } : { camada: 'ausente' }; }
  return { canone, versao, impressao, alterar, efetivo, camadaDe, alteracoesDe: (r) => [...(alteracoes.get(r) || [])], realizada: (diario, obra, ramo) => diario.eventos(obra, ramo) };
}
