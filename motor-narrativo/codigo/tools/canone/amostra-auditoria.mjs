// CA-H01: sorteia, de forma reproduzível, a amostra da auditoria — de cada franquia, um evento, um personagem e um termo do glossário,
// cada um com as fontes citadas (título e endereço). Grava canone/auditoria/amostra-h01.json, que o revisor separado confere.
// Uso: node tools/canone/amostra-auditoria.mjs [semente]
import { writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { listarFranquias, carregarFranquia, RAIZ } from './lib-canone.mjs';
import { listaDe } from '../../engine/src/canone-base.js';

const peso = (semente, s) => createHash('sha256').update(semente + '|' + s).digest('hex');
const escolher = (semente, lista) => [...lista].sort((a, b) => (peso(semente, a.id) < peso(semente, b.id) ? -1 : 1))[0];
const texto = { eventos: (e) => e.titulo, personagens: (p) => [p.nome, p.papel, ...(p.poderes || []).map((x) => x.nome), ...(p.tracos || [])].filter(Boolean).join(' · '), glossario: (t) => `${t.termo}${t.original ? ` (${t.original})` : ''}: ${t.def}` };

/** A amostra: [{franquia, modulo, id, afirmacao, fontes:[{id,titulo,url}]}]. */
export function amostraAuditoria(semente = 'ca-h01', ids = listarFranquias()) {
  return ids.flatMap((id) => {
    const F = carregarFranquia(id); const fontes = new Map((F.franquia.fontes || []).map((f) => [f.id, f]));
    return ['eventos', 'personagens', 'glossario'].flatMap((m) => {
      const lista = listaDe(F, m).filter((r) => (r.fontes || []).some((f) => fontes.get(f)?.url)); if (!lista.length) return [];
      const r = escolher(semente + id + m, lista);
      return [{ franquia: id, modulo: m, id: r.id, afirmacao: texto[m](r), fontes: r.fontes.map((f) => fontes.get(f)).filter(Boolean).map(({ id: i, titulo, url }) => ({ id: i, titulo, url })) }];
    });
  });
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) {
  const A = amostraAuditoria(process.argv[2]); mkdirSync(RAIZ + 'canone/auditoria', { recursive: true });
  writeFileSync(RAIZ + 'canone/auditoria/amostra-h01.json', JSON.stringify({ semente: process.argv[2] || 'ca-h01', itens: A }, null, 1) + '\n');
  console.log(JSON.stringify({ itens: A.length, franquias: new Set(A.map((x) => x.franquia)).size }));
}
