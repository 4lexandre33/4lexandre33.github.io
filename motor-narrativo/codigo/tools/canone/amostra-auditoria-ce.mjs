// CE-H01: amostra reproduzível da auditoria do programa CE — de cada uma das 36 franquias novas, dois eventos, dois personagens e duas regras do mundo,
// cada item com as fontes citadas. Grava canone/auditoria/amostra-ce-h01.json, que os revisores separados conferem. Uso: node tools/canone/amostra-auditoria-ce.mjs
import { writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { carregarFranquia, franquiasCE, RAIZ } from './lib-canone.mjs';
import { listaDe, PERGUNTAS_REGRAS } from '../../engine/src/canone-base.js';

const peso = (semente, s) => createHash('sha256').update(semente + '|' + s).digest('hex');
const escolher = (semente, lista, n) => [...lista].sort((a, b) => (peso(semente, a.id) < peso(semente, b.id) ? -1 : 1)).slice(0, n);
const texto = { eventos: (e) => e.titulo, personagens: (p) => [p.nome, p.papel, ...(p.poderes || []).map((x) => x.nome || x)].filter(Boolean).join(' · '), regras: (r) => `${PERGUNTAS_REGRAS[r.id] || r.id} → ${r.resposta}` };
export const SEMENTE_CE_H01 = 'ce-h01';
export function amostraAuditoriaCE(semente = SEMENTE_CE_H01) {
  return franquiasCE().flatMap((id) => {
    const F = carregarFranquia(id); const fontes = new Map((F.franquia.fontes || []).map((f) => [f.id, f]));
    return ['eventos', 'personagens', 'regras'].flatMap((m) => {
      const lista = listaDe(F, m).filter((r) => (r.fontes || []).some((f) => fontes.get(f)?.url)); if (!lista.length) return [];
      return escolher(semente + id + m, lista, 2).map((r) => ({ franquia: id, modulo: m, id: r.id, afirmacao: texto[m](r), fontes: r.fontes.map((f) => fontes.get(f)).filter(Boolean).map(({ id: i, titulo, url }) => ({ id: i, titulo, url })) }));
    });
  });
}
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) {
  const A = amostraAuditoriaCE(); writeFileSync(RAIZ + 'canone/auditoria/amostra-ce-h01.json', JSON.stringify({ semente: SEMENTE_CE_H01, itens: A }, null, 1) + '\n');
  console.log(JSON.stringify({ itens: A.length, franquias: new Set(A.map((x) => x.franquia)).size, porModulo: A.reduce((o, x) => ((o[x.modulo] = (o[x.modulo] || 0) + 1), o), {}) }));
}
