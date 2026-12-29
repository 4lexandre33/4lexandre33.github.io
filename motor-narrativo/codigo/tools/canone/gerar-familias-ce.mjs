#!/usr/bin/env node
// CE-G01: famílias de poder das 36 franquias novas do CE somadas às 111 do CD (familias-cd.json fica com 111, preso pelo teste do CD),
// e a matriz 147×146 de conversão com o motivo completado pelas regras do mundo de cada lado.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { regraDeConversao } from '../../engine/src/canone-crossover.js';
import { carregarFranquia, franquiasCA, franquiasCB, franquiasCC, franquiasCD, franquiasCE } from './lib-canone.mjs';
const R = new URL('../../', import.meta.url); const ler = (p) => JSON.parse(readFileSync(new URL(p, R), 'utf8'));
const CD = ler('canone/crossover/familias-cd.json'); const CA = { familias: CD.familias, franquias: CD.franquias };
const NOVAS = { 'ichigo-100': ['sem-poder', 'nenhuma'], 'air-gear': ['tecnologia', 'objeto'], nanoha: ['magia', 'objeto'], witchblade: ['artefato', 'objeto'], 'shokugeki-no-souma': ['sem-poder', 'nenhuma'],
  'high-school-dxd': ['biologico', 'corpo'], 'monster-musume': ['biologico', 'corpo'], monogatari: ['criaturas', 'alma'], 'hajimete-no-gal': ['sem-poder', 'nenhuma'], 'sora-no-otoshimono': ['tecnologia', 'maquina'],
  plunderer: ['tecnologia', 'corpo'], 'golden-boy': ['sem-poder', 'nenhuma'], keijo: ['sem-poder', 'nenhuma'], hundred: ['tecnologia', 'objeto'], 'maken-ki': ['energia-interna', 'objeto'],
  'love-hina': ['sem-poder', 'nenhuma'], kampfer: ['contrato', 'objeto'], 'killing-bites': ['biologico', 'corpo'], 'tenjou-tenge': ['energia-interna', 'corpo'], 'hyakka-ryouran': ['contrato', 'vinculo'],
  ikkitousen: ['artefato', 'alma'], 'eiyuu-kyoushitsu': ['magia', 'corpo'], 'kekkon-yubiwa-monogatari': ['contrato', 'vinculo'], 'queens-blade': ['magia', 'corpo'], 'bikini-warriors': ['magia', 'corpo'],
  'manyuu-hikenchou': ['energia-interna', 'corpo'], aika: ['sem-poder', 'nenhuma'], 'shinmai-maou-no-testament': ['contrato', 'vinculo'], 'triage-x': ['sem-poder', 'nenhuma'], 'hantsu-x-trash': ['sem-poder', 'nenhuma'],
  mouse: ['sem-poder', 'nenhuma'], 'princess-lover': ['sem-poder', 'nenhuma'], 'cutie-honey': ['tecnologia', 'maquina'], 'burn-up': ['sem-poder', 'nenhuma'], '1-2-paradise': ['sem-poder', 'nenhuma'], 'kakutou-bijin-wulong': ['energia-interna', 'corpo'] };
/* tiradas da regra fonte-do-poder de cada franquia: comédias escolares, esportes e ação policial sem poder; Air Gear, Hundred: aparelhos (A-T, armas Hundred); Nanoha: magia por Devices;
   Witchblade e Ikkitousen: um objeto que carrega o poder (o bracelete, a magatama); DxD, Monster Musume, Killing Bites: o corpo da espécie; Monogatari: aberrações; Sora no Otoshimono e Cutie Honey: androides;
   Plunderer: o Count e a cirurgia dos Ases; Maken-Ki: Element canalizado por um Maken; Kämpfer: o bracelete do Moderador; Samurai Girls, Wedding Rings e Shinmai Maou: contratos; Tenjou Tenge, Manyuu e Wulong: ki e técnica */
/* poderes que só existem pela regra do mundo de origem (além das três do CA): na Matrix as habilidades só valem dentro da simulação */
const EXCLUSIVAS_CB = { matrix: 'regras' };
const ids = [...franquiasCA(), ...franquiasCB(), ...franquiasCC(), ...franquiasCD(), ...franquiasCE()].sort();
const franquias = { ...CA.franquias, ...NOVAS };
const faltam = ids.filter((i) => !franquias[i]); if (faltam.length) throw new Error('franquias sem família: ' + faltam.join(', '));
const familias = { formato: 1, descricao: 'Famílias de poder de todas as franquias (CE-G01): as 111 dos programas CA a CD mais as 36 do programa CE, escritas a partir das regras do mundo de cada uma.', familias: CA.familias, franquias: Object.fromEntries(ids.map((i) => [i, franquias[i]])) };
writeFileSync(new URL('canone/crossover/familias-ce.json', R), JSON.stringify(familias, null, 1) + '\n');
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
writeFileSync(new URL('canone/crossover/compatibilidade-ce.json', R), JSON.stringify({ formato: 1, geradoDe: 'canone/crossover/familias-ce.json e as regras do mundo das franquias', franquias: ids.length, pares: regras.length, contagem, regras }, null, 1) + '\n');
console.log(ids.length, 'franquias,', regras.length, 'pares', contagem);
