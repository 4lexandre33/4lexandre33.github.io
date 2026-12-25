/**
 * Motor narrativo — MN-P08: guarda canônica. Depois de uma divergência, os marcos que dependiam do que não aconteceu
 * ficam invalidados (propagarDivergencia). A guarda recusa emitir um acontecimento que realizaria um marco invalidado —
 * o mesmo tipo com os mesmos participantes (o funeral de quem não morreu) — e diz por quê; o resto passa.
 */
import { propagarDivergencia } from './contratos-canonicos.js';
export function guardaCanonica(N, marcos) {
  return {
    permite(tipo, papeis = {}) {
      const p = propagarDivergencia(N, marcos); const ids = new Set(Object.values(papeis).filter((v) => typeof v === 'string').map((k) => (k.startsWith('ent_') ? k : N.entidade('pers:' + k))));
      for (const inv of p.invalidados) { const m = marcos.find((x) => x.id === inv.id); if (m.tipo !== tipo) continue; const part = (m.participantes || []).map((k) => N.entidade('pers:' + k));
        if (part.every((x) => ids.has(x))) return { ok: false, marco: m.id, motivo: `${m.id} foi invalidado: ${inv.motivo}`, cadeia: inv.cadeia }; }
      return { ok: true };
    },
  };
}
