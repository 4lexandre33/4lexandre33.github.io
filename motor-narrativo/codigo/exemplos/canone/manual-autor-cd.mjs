#!/usr/bin/env node
// CD-H04: exemplo que roda do manual do autor, seção 14 (listas de títulos), em Frieren.
// Passo a passo: ler a triagem da lista de 38, conferir o catálogo de mídias de Frieren, ver as regras do mundo, entrar no corpo de Fern
// quando Heiter pede ajuda a Frieren, gerar um capítulo curto e levar a viajante a Black Lagoon com a matriz do CD.
// Uso: node exemplos/canone/manual-autor-cd.mjs [palavras]
import { readFileSync } from 'node:fs';
import * as M from '../../engine/src/index.js';
import { carregarFranquia } from '../../tools/canone/lib-canone.mjs';
import { triagemCD } from '../../tools/canone/triagem-cd.mjs';
const ler = (p) => JSON.parse(readFileSync(new URL(`../../${p}`, import.meta.url), 'utf8'));

export function exemploManualCD({ palavras = 300, semente = 'manual-cd' } = {}) {
  /* 14a. triagem: Frieren é nova neste programa */
  const t = triagemCD().find((x) => x.id === 'frieren');
  /* 14b. catálogo de mídias: toda obra com continuidade */
  const F = carregarFranquia('frieren'); const midias = ler('canone/catalogos-cd/midias.json').titulos.find((x) => x.id === 'frieren').obras;
  const erros = [...M.validarFranquia(F).erros, ...midias.filter((o) => !o.canonicidade).map((o) => `obra sem continuidade: ${o.titulo}`)];
  /* 14c. regras do mundo */
  const regras = Object.fromEntries(F.regras.regras.map((r) => [r.id, r.resposta]));
  /* 14d. entrar no corpo de Fern */
  const e = M.listaDoCanone(F, 'entradas').find((x) => x.corpo === 'fern');
  const pacote = M.compilarPacote(F, { apos: e.quando, modo: 'transmigracao', corpo: 'fern', viajante: { nome: 'Ren', genero: 'f', tracos: ['estudiosa'] } });
  const obra = M.escreverObra({ pacote, semente, capitulos: 1, palavras, marcosCanonicos: true, gatilhosCatalogo: { extras: M.listaDoCanone(F, 'gatilhos') } });
  /* 14e. crossover com a matriz do CD: a magia vai a um mundo sem sobrenatural */
  const familias = ler('canone/crossover/familias-cd.json'); const B = carregarFranquia('black-lagoon');
  const regra = ler('canone/crossover/compatibilidade-cd.json').regras.find((r) => r.origem === 'frieren' && r.destino === 'black-lagoon');
  const viagem = M.planejarViagem([{ F, apos: e.quando }, { F: B, apos: 'ev-rock-fica' }], { familias, viajante: { nome: 'Ren', genero: 'f', poderes: ['Zoltraak'] } });
  return { triagem: t, obras: midias.length, erros, regras, entrada: pacote.manifesto.canone.entrada, marcos: pacote.manifesto.canone.marcos.length,
    capitulo: { titulo: obra.capitulos[0].titulo, palavras: obra.capitulos[0].palavras, inicio: obra.capitulos[0].texto.slice(0, 240) },
    crossover: { regra: regra.regra, motivo: regra.motivo, poderes: viagem.pacoteDo(1).manifesto.canone.viagem.poderes } };
}
if (import.meta.url === `file://${process.argv[1]}`) console.log(JSON.stringify(exemploManualCD({ palavras: +(process.argv[2] || 300) }), null, 1));
