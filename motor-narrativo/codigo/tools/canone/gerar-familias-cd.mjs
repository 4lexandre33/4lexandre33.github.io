#!/usr/bin/env node
// CD-G01: famílias de poder das 14 franquias novas do CD somadas às 97 do CC (familias-cc.json fica com 97, preso pelo teste do CC),
// e a matriz 97×96 de conversão com o motivo completado pelas regras do mundo de cada lado.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { regraDeConversao } from '../../engine/src/canone-crossover.js';
import { carregarFranquia, franquiasCA, franquiasCB, franquiasCC, franquiasCD } from './lib-canone.mjs';
const R = new URL('../../', import.meta.url); const ler = (p) => JSON.parse(readFileSync(new URL(p, R), 'utf8'));
const CC = ler('canone/crossover/familias-cc.json'); const CA = { familias: CC.familias, franquias: CC.franquias };
const NOVAS = { 'to-love-ru': ['biologico', 'corpo'], 'black-lagoon': ['sem-poder', 'corpo'], 'black-cat': ['energia-interna', 'corpo'], 'dance-in-the-vampire-bund': ['biologico', 'corpo'], 'ghost-in-the-shell': ['tecnologia', 'maquina'], konosuba: ['magia', 'corpo'], noblesse: ['biologico', 'corpo'], danmachi: ['contrato', 'vinculo'], 'tokyo-ghoul': ['biologico', 'corpo'], frieren: ['magia', 'corpo'], 'fairy-tail': ['magia', 'corpo'], freezing: ['tecnologia', 'corpo'], 'solo-leveling': ['contrato', 'alma'], 'one-punch-man': ['biologico', 'corpo'] }; /* To Love-Ru: raça alienígena; Black Lagoon: só armas; Black Cat: o Tao; Vampire Bund e Noblesse: sangue de raça; GitS: próteses; KonoSuba, Frieren e Fairy Tail: magia aprendida; DanMachi: a bênção do deus da Familia; Tokyo Ghoul: o kagune; Freezing: Estigmas implantados; Solo Leveling: o Sistema e o poder herdado de Ashborn; One-Punch Man: espers e monstros nascem com o poder (Saitama, por treino) */
/* poderes que só existem pela regra do mundo de origem (além das três do CA): na Matrix as habilidades só valem dentro da simulação */
const EXCLUSIVAS_CB = { matrix: 'regras' };
const ids = [...franquiasCA(), ...franquiasCB(), ...franquiasCC(), ...franquiasCD()].sort();
const franquias = { ...CA.franquias, ...NOVAS };
const faltam = ids.filter((i) => !franquias[i]); if (faltam.length) throw new Error('franquias sem família: ' + faltam.join(', '));
const familias = { formato: 1, descricao: 'Famílias de poder de todas as franquias (CD-G01): as 97 dos programas CA, CB e CC mais as 14 do programa CD, escritas a partir das regras do mundo de cada uma.', familias: CA.familias, franquias: Object.fromEntries(ids.map((i) => [i, franquias[i]])) };
writeFileSync(new URL('canone/crossover/familias-cd.json', R), JSON.stringify(familias, null, 1) + '\n');
const regra = Object.fromEntries(ids.map((i) => { const F = carregarFranquia(i); const r = Object.fromEntries((F.regras?.regras || []).map((x) => [x.id, x])); return [i, r]; }));
const curto = (t) => (t.length > 140 ? t.slice(0, 137).replace(/\s+\S*$/, '') + '…' : t);
const regras = []; const contagem = { converter: 0, enfraquecer: 0, proibir: 0 };
for (const o of ids) for (const d of ids) { if (o === d) continue;
  let r = regraDeConversao(familias, o, d);
  if (EXCLUSIVAS_CB[o] && familias.franquias[o][0] !== 'sem-poder') r = { regra: 'proibir', fator: 0, motivo: `o poder de ${o} só existe pela regra daquele mundo` };
  const ro = regra[o]['fonte-do-poder'], rd = regra[d]['sobrenatural'];
  const base = { origem: o, destino: d, ...r, regrasDoMundo: { origem: ro ? { pergunta: 'fonte-do-poder', resposta: curto(ro.resposta), fontes: ro.fontes } : null, destino: rd ? { pergunta: 'sobrenatural', resposta: curto(rd.resposta), fontes: rd.fontes } : null } };
  base.motivo = `${r.motivo}. Na origem, ${base.regrasDoMundo.origem ? base.regrasDoMundo.origem.resposta : 'sem regra registrada'}; no destino, ${base.regrasDoMundo.destino ? base.regrasDoMundo.destino.resposta : 'sem regra registrada'}`;
  contagem[r.regra]++; regras.push(base); }
writeFileSync(new URL('canone/crossover/compatibilidade-cd.json', R), JSON.stringify({ formato: 1, geradoDe: 'canone/crossover/familias-cd.json e as regras do mundo das franquias', franquias: ids.length, pares: regras.length, contagem, regras }, null, 1) + '\n');
console.log(ids.length, 'franquias,', regras.length, 'pares', contagem);
