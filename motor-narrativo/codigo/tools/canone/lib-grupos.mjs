// CB-A03: grupos de franquias (multisséries como Kamen Rider, Marvel e DC). Cada grupo mora em canone/grupos/<id>.json:
// { id, nome, membros: [ids de franquia], fontes: [{ id, titulo, url }], pontes: [{ id, de: { franquia, evento? }, para: { franquia, evento? }, descricao, fontes: [ids] }] }.
// Uma ponte é um encontro oficial entre membros (crossover canônico); compilarCrossover({ grupos }) a leva para o manifesto.
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { RAIZ, listarFranquias, carregarFranquia } from './lib-canone.mjs';
import { listaDe } from '../../engine/src/canone-base.js';
export const DIR_GRUPOS = RAIZ + 'canone/grupos/';
export const listarGrupos = () => (existsSync(DIR_GRUPOS) ? readdirSync(DIR_GRUPOS).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5)).sort() : []);
export const carregarGrupo = (id) => JSON.parse(readFileSync(DIR_GRUPOS + id + '.json', 'utf8'));
/** Erros de um grupo. `existe(fid)` diz se a franquia existe; `evento(fid, ev)` diz se o evento existe nela. */
export function validarGrupo(G, { existe = (fid) => listarFranquias().includes(fid), evento = (fid, ev) => listaDe(carregarFranquia(fid), 'eventos').some((e) => e.id === ev) } = {}) {
  const E = []; const fontes = new Set((G.fontes || []).map((f) => f.id));
  if (!G.id || !G.nome) E.push('grupo sem id ou nome'); if (!(G.membros || []).length) E.push(`grupo ${G.id}: sem membros`);
  for (const f of G.fontes || []) if (!f.id || !f.titulo || !f.url) E.push(`grupo ${G.id}: fonte incompleta ${f.id ?? '?'}`);
  for (const m of G.membros || []) if (!existe(m)) E.push(`grupo ${G.id}: franquia inexistente ${m}`);
  const ids = new Set();
  for (const p of G.pontes || []) {
    if (ids.has(p.id)) E.push(`ponte repetida ${p.id}`); ids.add(p.id);
    for (const lado of ['de', 'para']) { const x = p[lado]; if (!x?.franquia) { E.push(`ponte ${p.id}: sem ${lado}`); continue; } if (!(G.membros || []).includes(x.franquia)) E.push(`ponte ${p.id}: ${x.franquia} não é membro do grupo`); else if (!existe(x.franquia)) E.push(`ponte ${p.id}: franquia inexistente ${x.franquia}`); else if (x.evento && !evento(x.franquia, x.evento)) E.push(`ponte ${p.id}: evento inexistente ${x.franquia}/${x.evento}`); }
    if (!String(p.descricao || '').trim()) E.push(`ponte ${p.id}: sem descrição`);
    if (!(p.fontes || []).length) E.push(`ponte ${p.id}: sem fonte`); for (const f of p.fontes || []) if (!fontes.has(f)) E.push(`ponte ${p.id}: fonte desconhecida ${f}`);
  }
  return E;
}
