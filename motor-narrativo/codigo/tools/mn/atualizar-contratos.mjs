/** Acrescenta ao CONTRATO de cada módulo dividido (obra-*, agentes-fabrica*) os campos de contexto que o código passou a usar. */
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const SRC = new URL('../../engine/src/', import.meta.url).pathname;
for (const f of readdirSync(SRC).filter((x) => /^(obra-(preparo|capitulo|fecho|funcoes|capitulo-funcoes)|agentes-fabrica)/.test(x))) {
  const s = readFileSync(SRC + f, 'utf8'); const m = s.match(/export const CONTRATO = Object\.freeze\((.*)\);\n/); if (!m) continue;
  const C = JSON.parse(m[1]); const src = s.replace(m[0], ''); const ag = /^agentes/.test(f);
  const usa = (re) => [...new Set([...src.matchAll(re)].map((x) => x[1]))];
  const novos = usa(ag ? /__ag\.([A-Za-z_$][\w$]*)/g : /__ob\.([A-Za-z_$][\w$]*)/g).filter((u) => !C.obra.includes(u));
  const novosCap = ag ? [] : usa(/__cap\.([A-Za-z_$][\w$]*)/g).filter((u) => !C.capitulo.includes(u));
  if (!novos.length && !novosCap.length) continue;
  C.obra = [...C.obra, ...novos].sort(); if (!ag) C.capitulo = [...C.capitulo, ...novosCap].sort();
  writeFileSync(SRC + f, s.replace(m[0], `export const CONTRATO = Object.freeze(${JSON.stringify(C)});\n`)); console.log(f, [...novos, ...novosCap].join(' '));
}
