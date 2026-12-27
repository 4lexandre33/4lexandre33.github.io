#!/usr/bin/env node
// CB-H04: exemplo que roda do manual do autor, seções 8 a 12 (programa CB), numa franquia nova: Kamen Rider Decade.
// Passo a passo: ler as regras do mundo, achar as pontes do grupo Kamen Rider, ver as Terras de Marvel e os livros de Harry Potter,
// entrar no corpo de Tsukasa logo depois que ele vira Decade, gerar um capítulo curto e levar o viajante a Harry Potter com a matriz do CB.
// Uso: node exemplos/canone/manual-autor-cb.mjs [palavras]
import { readFileSync } from 'node:fs';
import * as M from '../../engine/src/index.js';
import { carregarFranquia } from '../../tools/canone/lib-canone.mjs';
const ler = (p) => JSON.parse(readFileSync(new URL(`../../${p}`, import.meta.url), 'utf8'));

export function exemploManualCB({ palavras = 300, semente = 'manual-cb' } = {}) {
  /* 8. regras do mundo: as 12 perguntas fixas (M.PERGUNTAS_REGRAS), cada resposta com fonte; o sistema que dá o poder vem ligado */
  const F = carregarFranquia('kamen-rider-decade');
  const regras = Object.fromEntries(F.regras.regras.map((r) => [r.id, r.resposta]));
  /* 9. grupos de franquias: as pontes dizem onde uma série encontra a outra (de um evento para outra franquia) */
  const grupo = ler('canone/grupos/kamen-rider.json'); const pontes = grupo.pontes.filter((p) => p.de.franquia === F.franquia.id).map((p) => p.para.franquia);
  /* 10. quadrinhos: cada Terra é uma continuidade; os relançamentos são eras da principal */
  const terras = carregarFranquia('marvel').franquia.continuidades.map((c) => `${c.id} (${c.canonicidade})`);
  /* 11. livros: obras do tipo livro; filmes e peça entram como obras com a continuidade delas */
  const hp = carregarFranquia('harry-potter'); const livros = hp.franquia.obras.filter((o) => o.tipo === 'livro').map((o) => o.titulo);
  /* 12. tokusatsu: a entrada no corpo do protagonista logo depois do evento de transformação */
  const pacote = M.compilarPacote(F, { apos: 'ev-decade', modo: 'transmigracao', corpo: 'tsukasa', viajante: { nome: 'Ren', genero: 'm', tracos: ['curioso'] } });
  const obra = M.escreverObra({ pacote, semente, capitulos: 1, palavras, marcosCanonicos: true, gatilhosCatalogo: { extras: M.listaDoCanone(F, 'gatilhos') } });
  /* crossover com a matriz do CB: famílias das 92 franquias, motivo com as regras do mundo de cada lado */
  const familias = ler('canone/crossover/familias-cb.json'); const matriz = ler('canone/crossover/compatibilidade-cb.json').regras.find((r) => r.origem === F.franquia.id && r.destino === 'harry-potter');
  const viagem = M.planejarViagem([{ F, apos: 'ev-decade' }, { F: hp, apos: 'ev-hagrid' }], { familias, viajante: { nome: 'Ren', genero: 'm', poderes: ['Decadriver'] } });
  const segundo = viagem.pacoteDo(1).manifesto.canone.viagem;
  return {
    franquia: F.franquia.nome, tipoObra: F.franquia.obras[0].tipo, regras, pontes, terras, livros,
    entrada: pacote.manifesto.canone.entrada, marcos: pacote.manifesto.canone.marcos.length,
    capitulo: { titulo: obra.capitulos[0].titulo, palavras: obra.capitulos[0].palavras, inicio: obra.capitulos[0].texto.slice(0, 240) },
    crossover: { regra: matriz.regra, motivo: matriz.motivo, poderes: segundo.poderes, memoria: segundo.memoria.length },
  };
}

if (import.meta.url === `file://${process.argv[1]}`) console.log(JSON.stringify(exemploManualCB({ palavras: +(process.argv[2] || 300) }), null, 1));
