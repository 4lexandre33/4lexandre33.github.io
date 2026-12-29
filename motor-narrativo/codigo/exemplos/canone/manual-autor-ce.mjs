#!/usr/bin/env node
// CE-H04: exemplo que roda do manual do autor, seção 15 (obras ecchi, exclusões e mídia curta), em Mahou Shoujo Lyrical Nanoha.
// Passo a passo: ler a triagem da lista de 46 e as exclusões, conferir o catálogo de mídias de Nanoha, ver as regras do mundo, entrar no corpo de Teana
// quando Hayate forma a Riot Force 6, gerar um capítulo curto e levar a viajante a Love Hina com a matriz do CE.
// Uso: node exemplos/canone/manual-autor-ce.mjs [palavras]
import { readFileSync } from 'node:fs';
import * as M from '../../engine/src/index.js';
import { carregarFranquia } from '../../tools/canone/lib-canone.mjs';
import { triagemCE } from '../../tools/canone/triagem-ce.mjs';
const ler = (p) => JSON.parse(readFileSync(new URL(`../../${p}`, import.meta.url), 'utf8'));

export function exemploManualCE({ palavras = 300, semente = 'manual-ce' } = {}) {
  /* 15a. triagem: Nanoha é nova neste programa; as excluídas trazem o motivo */
  const T = triagemCE(); const t = T.find((x) => x.id === 'nanoha'); const excluidas = T.filter((x) => x.situacao === 'excluída').map((x) => ({ titulo: x.titulo, motivo: x.motivo }));
  /* 15b. catálogo de mídias: toda obra com continuidade */
  const F = carregarFranquia('nanoha'); const midias = ler('canone/catalogos-ce/midias.json').titulos.find((x) => x.id === 'nanoha').obras;
  const erros = [...M.validarFranquia(F).erros, ...midias.filter((o) => !o.canonicidade).map((o) => `obra sem continuidade: ${o.titulo}`)];
  /* 15c. regras do mundo */
  const regras = Object.fromEntries(F.regras.regras.map((r) => [r.id, r.resposta]));
  /* 15d. entrar no corpo de Teana, recruta da Riot Force 6 */
  const e = M.listaDoCanone(F, 'entradas').find((x) => x.corpo === 'teana');
  const pacote = M.compilarPacote(F, { apos: e.quando, modo: 'transmigracao', corpo: 'teana', viajante: { nome: 'Ren', genero: 'f', tracos: ['estudiosa'] } });
  const obra = M.escreverObra({ pacote, semente, capitulos: 1, palavras, marcosCanonicos: true, gatilhosCatalogo: { extras: M.listaDoCanone(F, 'gatilhos') } });
  /* 15e. crossover com a matriz do CE: a magia vai a um mundo sem sobrenatural */
  const familias = ler('canone/crossover/familias-ce.json'); const B = carregarFranquia('love-hina');
  const regra = ler('canone/crossover/compatibilidade-ce.json').regras.find((r) => r.origem === 'nanoha' && r.destino === 'love-hina');
  const viagem = M.planejarViagem([{ F, apos: e.quando }, { F: B, apos: 'ev-expulso' }], { familias, viajante: { nome: 'Ren', genero: 'f', poderes: ['Divine Buster'] } });
  return { triagem: t, excluidas, obras: midias.length, erros, regras, entrada: pacote.manifesto.canone.entrada, marcos: pacote.manifesto.canone.marcos.length,
    capitulo: { titulo: obra.capitulos[0].titulo, palavras: obra.capitulos[0].palavras, inicio: obra.capitulos[0].texto.slice(0, 240) },
    crossover: { regra: regra.regra, motivo: regra.motivo, poderes: viagem.pacoteDo(1).manifesto.canone.viagem.poderes } };
}
if (import.meta.url === `file://${process.argv[1]}`) console.log(JSON.stringify(exemploManualCE({ palavras: +(process.argv[2] || 300) }), null, 1));
