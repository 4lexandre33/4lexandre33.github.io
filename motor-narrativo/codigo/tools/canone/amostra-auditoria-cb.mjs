// CB-H01: amostra reproduzível da auditoria do programa CB — de cada franquia nova, um evento, um personagem e uma regra do mundo;
// de cada franquia do CA, uma regra do mundo (as regras delas entraram no CB, tarefas R01–R40). Cada item leva as fontes citadas.
// Grava canone/auditoria/amostra-cb-h01.json, que os revisores separados conferem. Uso: node tools/canone/amostra-auditoria-cb.mjs
import { writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { carregarFranquia, franquiasCA, franquiasCB, RAIZ } from './lib-canone.mjs';
import { listaDe, PERGUNTAS_REGRAS } from '../../engine/src/canone-base.js';

const peso = (semente, s) => createHash('sha256').update(semente + '|' + s).digest('hex');
const escolher = (semente, lista) => [...lista].sort((a, b) => (peso(semente, a.id) < peso(semente, b.id) ? -1 : 1))[0];
const texto = { eventos: (e) => e.titulo, personagens: (p) => [p.nome, p.papel, ...(p.poderes || []).map((x) => x.nome || x)].filter(Boolean).join(' · '), regras: (r) => `${PERGUNTAS_REGRAS[r.id] || r.id} → ${r.resposta}` };
export const SEMENTE_CB_H01 = 'cb-h01';
export function amostraAuditoriaCB(semente = SEMENTE_CB_H01) {
  const ca = new Set(franquiasCA());
  return [...franquiasCA(), ...franquiasCB()].sort().flatMap((id) => {
    const F = carregarFranquia(id); const fontes = new Map((F.franquia.fontes || []).map((f) => [f.id, f]));
    return (ca.has(id) ? ['regras'] : ['eventos', 'personagens', 'regras']).flatMap((m) => {
      const lista = listaDe(F, m).filter((r) => (r.fontes || []).some((f) => fontes.get(f)?.url)); if (!lista.length) return [];
      const r = escolher(semente + id + m, lista);
      return [{ franquia: id, modulo: m, id: r.id, afirmacao: texto[m](r), fontes: r.fontes.map((f) => fontes.get(f)).filter(Boolean).map(({ id: i, titulo, url }) => ({ id: i, titulo, url })) }];
    });
  });
}
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) {
  const A = amostraAuditoriaCB(); writeFileSync(RAIZ + 'canone/auditoria/amostra-cb-h01.json', JSON.stringify({ semente: SEMENTE_CB_H01, itens: A }, null, 1) + '\n');
  console.log(JSON.stringify({ itens: A.length, franquias: new Set(A.map((x) => x.franquia)).size, porModulo: A.reduce((o, x) => ((o[x.modulo] = (o[x.modulo] || 0) + 1), o), {}) }));
}
