/**
 * Motor narrativo — v5.39 · P18-K-01: do motivo ao drama. O conflito nasce de objetivos incompatíveis, e a aposta é dita antes.
 *
 * Esta função não inventa conflito: ela o lê dos objetivos. `detectarConflitos(objetivos, { mundo, recursos })` devolve
 * os conflitos de três naturezas:
 * - **entre agentes**: donos diferentes que disputam o mesmo recurso exclusivo, querem valores opostos para a mesma
 *   chave do mundo, ou se declaram oponentes;
 * - **interno**: o mesmo dono quer valores opostos, ou a soma dos custos dos seus objetivos passa do que ele tem;
 * - **contra o mundo**: uma pré-condição do objetivo que o mundo nega, sem dono do outro lado.
 * Cada conflito diz quem está nele, quais objetivos e por quê.
 *
 * `criarApostas()` guarda a regra da aposta: toda tentativa precisa de uma aposta (o que se perde) dita ANTES dela,
 * num capítulo ou passo anterior. Tentativa sem aposta prévia é recusada e o motivo é registrado. Nada fica no módulo.
 *
 * Formato de objetivo aceito (o de objetivos.js, mais campos opcionais): { id, dono, descricao, quer?: { chave: valor },
 * recurso?, exclusivo?, custo?, pre?: { chave: valor }, oponentes?: [dono], estado? }
 */
const ATIVO = (o) => !o.estado || o.estado === 'ativo' || o.estado === 'emAndamento';
const opostos = (a = {}, b = {}) => Object.keys(a).filter((k) => k in b && a[k] !== b[k]);
export function detectarConflitos(objetivos = [], { mundo = {}, recursos = {} } = {}) {
  const O = objetivos.filter(ATIVO); const out = []; const visto = new Set();
  const add = (c) => { const k = `${c.tipo}|${[...c.objetivos].sort().join(',')}|${c.motivo}`; if (!visto.has(k)) { visto.add(k); out.push(c); } };
  for (let i = 0; i < O.length; i++) for (let j = i + 1; j < O.length; j++) {
    const a = O[i], b = O[j]; const ids = [a.id, b.id]; const ch = opostos(a.quer, b.quer);
    if (a.dono !== b.dono) {
      if (a.recurso && a.recurso === b.recurso && (a.exclusivo || b.exclusivo)) add({ tipo: 'entre-agentes', entre: [a.dono, b.dono], objetivos: ids, motivo: `os dois querem ${a.recurso}, e só um pode ter` });
      for (const k of ch) add({ tipo: 'entre-agentes', entre: [a.dono, b.dono], objetivos: ids, motivo: `${k}: um quer ${JSON.stringify(a.quer[k])}, o outro ${JSON.stringify(b.quer[k])}` });
      if ((a.oponentes || []).includes(b.dono) || (b.oponentes || []).includes(a.dono)) add({ tipo: 'entre-agentes', entre: [a.dono, b.dono], objetivos: ids, motivo: 'oposição declarada' });
    } else for (const k of ch) add({ tipo: 'interno', entre: [a.dono], objetivos: ids, motivo: `${a.dono} quer ${k} = ${JSON.stringify(a.quer[k])} e também ${JSON.stringify(b.quer[k])}` });
  }
  const porDono = {}; for (const o of O) if (o.custo) (porDono[o.dono] ||= []).push(o);
  for (const [d, os] of Object.entries(porDono)) if (d in recursos && os.length > 1) { const soma = os.reduce((s, o) => s + o.custo, 0); if (soma > recursos[d]) add({ tipo: 'interno', entre: [d], objetivos: os.map((o) => o.id), motivo: `custam ${soma} juntos e ${d} só tem ${recursos[d]}` }); }
  for (const o of O) for (const [k, v] of Object.entries(o.pre || {})) if (k in mundo && mundo[k] !== v) add({ tipo: 'contra-o-mundo', entre: [o.dono], objetivos: [o.id], motivo: `precisa de ${k} = ${JSON.stringify(v)}, e o mundo tem ${JSON.stringify(mundo[k])}` });
  return out;
}

/** Registro de apostas e tentativas: a aposta tem de vir antes. Instante = { cap, passo }. */
export function criarApostas() {
  const apostas = new Map(); const log = []; const recusas = [];
  const antes = (x, y) => x.cap < y.cap || (x.cap === y.cap && (x.passo ?? 0) < (y.passo ?? 0));
  return {
    declarar(objetivo, { perde, cap, passo = 0, quem = null }) { if (!perde) throw new Error('aposta sem o que se perde'); const a = { objetivo, perde, cap, passo, quem }; apostas.set(objetivo, [...(apostas.get(objetivo) || []), a]); log.push({ evento: 'aposta', ...a }); return a; },
    /** devolve { ok, aposta } ou { ok: false, motivo }; a aposta válida é a mais recente anterior à tentativa */
    tentar(objetivo, { cap, passo = 0, desfecho = null }) {
      const t = { cap, passo }; const prev = (apostas.get(objetivo) || []).filter((a) => antes(a, t));
      if (!prev.length) { const r = { ok: false, objetivo, cap, passo, motivo: (apostas.get(objetivo) || []).length ? 'a aposta só foi dita depois da tentativa' : 'tentativa sem aposta dita antes' }; recusas.push(r); return r; }
      const aposta = prev.at(-1); log.push({ evento: 'tentativa', objetivo, cap, passo, desfecho, aposta: aposta.perde }); return { ok: true, aposta };
    },
    log: () => log.map((x) => ({ ...x })), recusas: () => recusas.map((x) => ({ ...x })),
  };
}
