#!/usr/bin/env node
// CA-H04: exemplo que roda do manual do autor (docs/desenvolvimento/MANUAL_AUTOR_CANONE.md). Passo a passo: escolher a franquia,
// a continuidade e o ponto de corte, ver o estado do mundo ali, escolher o modo de entrada, gerar um capítulo curto e montar um
// crossover de dois mundos. Uso: node exemplos/canone/manual-autor.mjs [palavras]
import { readFileSync } from 'node:fs';
import * as M from '../../engine/src/index.js';
import { carregarFranquia } from '../../tools/canone/lib-canone.mjs';

export function exemploManual({ palavras = 300, semente = 'manual-ca' } = {}) {
  /* 1. franquia e continuidade: a principal é a que vale sem `cont`; as outras estão em F.franquia.continuidades */
  const F = carregarFranquia('yu-yu-hakusho');
  const continuidades = F.franquia.continuidades.map((c) => `${c.id} (${c.canonicidade})`);
  /* 2. ponto de corte: um evento da continuidade escolhida; o estado do mundo é o de logo depois dele */
  const eventos = M.eventosDaContinuidade(F, 'manga'); const corte = eventos.find((e) => e.id === 'ev-yusuke-morre');
  const estado = M.estadoNoPonto(F, { apos: corte.id, cont: 'manga' });
  /* 3. modo de entrada: um dos MODOS_ENTRADA; na transmigração o viajante ocupa o corpo de um personagem */
  const pacote = M.compilarPacote(F, { apos: corte.id, cont: 'manga', modo: 'transmigracao', corpo: 'kuwabara', viajante: { nome: 'Ren', genero: 'm', tracos: ['curioso'] } });
  /* 4. a obra: os marcos canônicos que vêm depois do corte entram como pontos que a história pode cumprir ou desviar */
  const obra = M.escreverObra({ pacote, semente, capitulos: 1, palavras, marcosCanonicos: true, gatilhosCatalogo: { extras: M.listaDoCanone(F, 'gatilhos') } });
  /* 5. crossover: dois mundos em sequência; os poderes do viajante passam pela regra de compatibilidade entre as famílias */
  const familias = JSON.parse(readFileSync(new URL('../../canone/crossover/familias.json', import.meta.url), 'utf8'));
  const viagem = M.planejarViagem([{ F, apos: corte.id, cont: 'manga' }, { F: carregarFranquia('naruto'), apos: 'ev-time-7-formado' }], { familias, viajante: { nome: 'Ren', genero: 'm', poderes: ['Reigun'] } });
  const segundo = viagem.pacoteDo(1).manifesto.canone.viagem;
  return {
    continuidades, corte: corte.titulo, vivosNoCorte: Object.values(estado.personagens).filter((p) => p.vivo).length,
    modos: M.MODOS_ENTRADA, entrada: pacote.manifesto.canone.entrada, marcos: pacote.manifesto.canone.marcos.length,
    capitulo: { titulo: obra.capitulos[0].titulo, palavras: obra.capitulos[0].palavras, inicio: obra.capitulos[0].texto.slice(0, 240) },
    crossover: { poderes: segundo.poderes, memoria: segundo.memoria.length },
  };
}

if (import.meta.url === `file://${process.argv[1]}`) console.log(JSON.stringify(exemploManual({ palavras: +(process.argv[2] || 300) }), null, 1));
