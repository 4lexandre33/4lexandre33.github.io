#!/usr/bin/env node
// CB-G01: famílias de poder das 52 franquias novas somadas às 40 do CA (familias.json fica com 40, preso pelo teste do CA),
// e a matriz 92×91 de conversão com o motivo completado pelas regras do mundo de cada lado.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { regraDeConversao } from '../../engine/src/canone-crossover.js';
import { carregarFranquia, franquiasCA, franquiasCB } from './lib-canone.mjs';
const R = new URL('../../', import.meta.url); const ler = (p) => JSON.parse(readFileSync(new URL(p, R), 'utf8'));
const CA = ler('canone/crossover/familias.json');
const NOVAS = {
  'cowboy-bebop': ['sem-poder', 'corpo'], 'blade-and-soul': ['energia-interna', 'corpo'], 'mushoku-tensei': ['magia', 'corpo'], 'guilty-gear': ['magia', 'corpo'], 'harry-potter': ['magia', 'objeto'], matrix: ['tecnologia', 'maquina'],
  marvel: ['biologico', 'corpo'], 'marvel-filmes': ['tecnologia', 'maquina'], 'marvel-animacao': ['biologico', 'corpo'], 'marvel-manga': ['biologico', 'corpo'], dc: ['biologico', 'corpo'], 'dc-filmes': ['biologico', 'corpo'], 'dc-animacao': ['biologico', 'corpo'], 'dc-manga': ['sem-poder', 'corpo'],
  'kamen-rider-1971': ['biologico', 'corpo'], 'kamen-rider-v3': ['biologico', 'corpo'], 'kamen-rider-x': ['biologico', 'corpo'], 'kamen-rider-amazon': ['artefato', 'objeto'], 'kamen-rider-stronger': ['biologico', 'corpo'], 'kamen-rider-skyrider': ['biologico', 'corpo'], 'kamen-rider-super-1': ['biologico', 'corpo'], 'kamen-rider-black': ['biologico', 'corpo'], 'kamen-rider-black-rx': ['biologico', 'corpo'],
  'kamen-rider-kuuga': ['artefato', 'objeto'], 'kamen-rider-agito': ['biologico', 'alma'], 'kamen-rider-ryuki': ['contrato', 'vinculo'], 'kamen-rider-555': ['tecnologia', 'maquina'], 'kamen-rider-blade': ['artefato', 'objeto'], 'kamen-rider-hibiki': ['energia-interna', 'corpo'], 'kamen-rider-kabuto': ['tecnologia', 'maquina'], 'kamen-rider-den-o': ['contrato', 'parceiro'], 'kamen-rider-kiva': ['contrato', 'parceiro'], 'kamen-rider-decade': ['artefato', 'objeto'],
  'kamen-rider-w': ['artefato', 'objeto'], 'kamen-rider-ooo': ['artefato', 'objeto'], 'kamen-rider-fourze': ['tecnologia', 'maquina'], 'kamen-rider-wizard': ['magia', 'alma'], 'kamen-rider-gaim': ['artefato', 'objeto'], 'kamen-rider-drive': ['tecnologia', 'maquina'], 'kamen-rider-ghost': ['contrato', 'alma'], 'kamen-rider-ex-aid': ['tecnologia', 'maquina'], 'kamen-rider-build': ['tecnologia', 'maquina'], 'kamen-rider-zi-o': ['artefato', 'objeto'],
  'kamen-rider-zero-one': ['tecnologia', 'maquina'], 'kamen-rider-saber': ['magia', 'objeto'], 'kamen-rider-revice': ['contrato', 'parceiro'], 'kamen-rider-geats': ['artefato', 'objeto'], 'kamen-rider-gotchard': ['criaturas', 'parceiro'], 'kamen-rider-gavv': ['criaturas', 'parceiro'], 'kamen-rider-zeztz': ['tecnologia', 'maquina'], 'kamen-rider-my-th': ['artefato', 'objeto'], 'kamen-rider-tojima': ['sem-poder', 'corpo'] };
/* poderes que só existem pela regra do mundo de origem (além das três do CA): na Matrix as habilidades só valem dentro da simulação */
const EXCLUSIVAS_CB = { matrix: 'regras' };
const ids = [...franquiasCA(), ...franquiasCB()].sort(); /* escopo do CB; o programa CC amplia em familias-cc.json */
const franquias = { ...CA.franquias, ...NOVAS };
const faltam = ids.filter((i) => !franquias[i]); if (faltam.length) throw new Error('franquias sem família: ' + faltam.join(', '));
const familias = { formato: 1, descricao: 'Famílias de poder de todas as franquias (CB-G01): as 40 do CA mais as 52 do programa CB, escritas a partir das regras do mundo de cada uma (canone/regras/<id>.json).', familias: CA.familias, franquias: Object.fromEntries(ids.map((i) => [i, franquias[i]])) };
writeFileSync(new URL('canone/crossover/familias-cb.json', R), JSON.stringify(familias, null, 1) + '\n');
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
writeFileSync(new URL('canone/crossover/compatibilidade-cb.json', R), JSON.stringify({ formato: 1, geradoDe: 'canone/crossover/familias-cb.json e canone/regras/', franquias: ids.length, pares: regras.length, contagem, regras }, null, 1) + '\n');
console.log(ids.length, 'franquias,', regras.length, 'pares', contagem);
