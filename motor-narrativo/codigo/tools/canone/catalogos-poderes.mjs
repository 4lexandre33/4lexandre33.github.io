#!/usr/bin/env node
// CA-F04: catálogos de poderes das obras de batalha, gerados dos dados de cada franquia (poder nomeado, dono, regra do sistema).
import { writeFileSync, mkdirSync } from 'node:fs';
import { listaDe } from '../../engine/src/canone-base.js';
import { carregarFranquia } from './lib-canone.mjs';
export const CATALOGOS_PODER = { 'one-piece': 'frutas do diabo e haki', jojo: 'Stands e Hamon', bleach: 'zanpakutō e poderes espirituais', 'my-hero-academia': 'individualidades', naruto: 'técnicas e kekkei genkai', 'hunter-x-hunter': 'Nen e habilidades Hatsu', 'black-clover': 'magias de grimório', 'demon-slayer': 'respirações e artes de sangue' };
export function catalogoDePoderes(fid) {
  const F = carregarFranquia(fid); const sis = listaDe(F, 'sistemas'); const regras = sis.flatMap((s) => [...(s.regras || []), ...(s.limites || [])]);
  const poderes = []; for (const p of listaDe(F, 'personagens')) for (const n0 of p.poderes || []) { const n = typeof n0 === 'string' ? n0 : n0.nome; poderes.push({ nome: n, dono: p.id, donoNome: p.nome, fontes: p.fontes }); }
  return { franquia: fid, catalogo: CATALOGOS_PODER[fid], sistema: sis.map((s) => s.nome), regras, total: poderes.length, poderes };
}
if (import.meta.url === `file://${process.argv[1]}`) { const dir = new URL('../../canone/catalogos/poderes/', import.meta.url); mkdirSync(dir, { recursive: true });
  const res = {}; for (const fid of Object.keys(CATALOGOS_PODER)) { const c = catalogoDePoderes(fid); writeFileSync(new URL(fid + '.json', dir), JSON.stringify(c, null, 1) + '\n'); res[fid] = c.total; } console.log(JSON.stringify(res)); }
