/**
 * Motor narrativo — MN-B07: índice secundário do arquivo frio. Cada evento arquivado vai para o frio (coleção `evf`) e
 * entra em listas por termo: entidade (agente, participantes e testemunhas), fato (o que se soube ou se creu), capítulo
 * e causa. As listas são gravadas no próprio frio em blocos de tamanho fixo, então sobrevivem ao reinício junto com o
 * arquivo; na memória fica só o contador de blocos de cada termo (que vai no estado exportado).
 * `exportarEstadoFrio` e `restaurarFrio` levam o frio (e este índice) de um processo para outro.
 */
import { codificar, decodificar } from './serializacao.js';
export function criarIndiceFrio(frio, { bloco = 128, contagem = {} } = {}) {
  const C = { ...contagem }; // termo → { blocos, ultimo } (tamanho do último bloco)
  const termosDe = (e) => { const t = new Set(); for (const x of [e.agente, ...Object.values(e.papeis || {}), ...(e.testemunhas || [])]) if (typeof x === 'string' && x.startsWith('ent_')) t.add('ent:' + x);
    for (const f of e.efeitos || []) { if (['sabe', 'cre'].includes(f.tipo) && typeof f.objeto === 'string') t.add('fato:' + f.objeto); if (typeof f.sujeito === 'string' && f.sujeito.startsWith('ent_')) t.add('ent:' + f.sujeito); }
    if (e.instante?.cap != null) t.add('cap:' + e.instante.cap); for (const c of e.causas || []) t.add('causa:' + (typeof c === 'string' ? c : c.id)); return [...t]; };
  function indexar(e) {
    frio.gravar('evf', e.id, e);
    for (const t of termosDe(e)) { const c = (C[t] ||= { blocos: 1, ultimo: 0 }); if (c.ultimo >= bloco) { c.blocos++; c.ultimo = 0; } const k = `${t}#${c.blocos}`; const l = frio.ler('idx', k) || []; l.push(e.id); frio.gravar('idx', k, l); c.ultimo = l.length; }
  }
  const lista = (t) => { const c = C[t]; if (!c) return []; const out = []; for (let b = 1; b <= c.blocos; b++) out.push(...(frio.ler('idx', `${t}#${b}`) || [])); return out; };
  /** eventos que satisfazem todos os critérios dados (entidade, fato, capítulos de..até, causa), em ordem de arquivamento */
  function buscar({ entidade, fato, de, ate, causa } = {}) {
    const conj = []; if (entidade) conj.push(lista('ent:' + entidade)); if (fato) conj.push(lista('fato:' + fato)); if (causa) conj.push(lista('causa:' + causa));
    if (de != null || ate != null) { const ids = []; for (let c = de ?? 1; c <= (ate ?? de ?? 1); c++) ids.push(...lista('cap:' + c)); conj.push(ids); }
    if (!conj.length) return []; const [p, ...r] = conj; const sets = r.map((x) => new Set(x)); return p.filter((id) => sets.every((s) => s.has(id))).map((id) => frio.ler('evf', id));
  }
  /** origem de uma entidade: o primeiro evento arquivado que a envolve (opcionalmente dentro de um intervalo de capítulos) */
  const origemDe = (entidade, op = {}) => buscar({ entidade, ...op })[0] || null;
  return { indexar, buscar, origemDe, termosDe, estado: () => ({ bloco, contagem: JSON.parse(JSON.stringify(C)) }) };
}
export function exportarEstadoFrio(frio, indice = null) { const e = frio._estado(); return { frio: codificar({ indice: e.pinos.indice, segs: e.pinos.segs, st: e.pinos.st, ...e.ler() }), indice: indice?.estado() ?? null }; }
export function restaurarFrio(frio, salvo) {
  const e = frio._estado(); const d = decodificar(salvo.frio);
  e.pinos.indice.clear(); for (const [k, v] of d.indice) e.pinos.indice.set(k, v); e.pinos.segs.splice(0, e.pinos.segs.length, ...d.segs); Object.assign(e.pinos.st, d.st);
  e.escrever({ tamanho: d.tamanho, digital: d.digital, ...(d.texto != null ? { texto: d.texto } : {}) });
  return salvo.indice ? criarIndiceFrio(frio, salvo.indice) : null;
}
