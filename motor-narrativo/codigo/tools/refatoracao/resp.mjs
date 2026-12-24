import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const D = '/home/claude/motor-narrativo/engine/src/';
for (const f of readdirSync(D).filter((x) => /^(obra-(preparo|capitulo|fecho|funcoes|capitulo-funcoes)|agentes-fabrica)/.test(x))) {
  let s = readFileSync(D + f, 'utf8');
  const funcs = [...s.matchAll(/__(?:ob|cap|ag)\.([A-Za-z_$][\w$]*) = function\*? ?[A-Za-z_$]*\(/g)].map((m) => m[1]);
  const fases = [...s.matchAll(/^\s*\/\/ ((?:Fase \d+|v\d+\.\d+(?: · [A-Z0-9-]+)?)[^\n]{0,90})/gm)].map((m) => m[1].replace(/\s+/g, ' ').trim()).filter((x, i, a) => a.indexOf(x) === i).slice(0, 6);
  const resp = funcs.length && f.includes('funcoes') ? `instala as funções ${funcs.slice(0, 14).join(', ')}${funcs.length > 14 ? ` e mais ${funcs.length - 14}` : ''}` : fases.length ? fases.join('; ') : 'passos de preparação';
  s = s.replace(/ \* Contrato: /, ` * Responsabilidade: ${resp.replace(/\*\//g, '* /')}.\n * Contrato: `);
  s = s.replace(/export const CONTRATO = Object\.freeze\(\{/, `export const CONTRATO = Object.freeze({"responsabilidade":${JSON.stringify(resp)},`);
  writeFileSync(D + f, s); console.log(f, '|', resp.slice(0, 140));
}
