#!/usr/bin/env node
// CC-H04: exemplo que roda do manual do autor, seção 13 (jogos de luta e mangás de artes marciais), em Street Fighter.
// Passo a passo: ler a ordem da história no catálogo de jogos, validar o catálogo, ver as regras do Hado, entrar no corpo de Ryu
// logo depois do treino com Gouken, gerar um capítulo curto e levar o lutador a Baki com a matriz do CC.
// Uso: node exemplos/canone/manual-autor-cc.mjs [palavras]
import { readFileSync } from 'node:fs';
import * as M from '../../engine/src/index.js';
import { carregarFranquia } from '../../tools/canone/lib-canone.mjs';
import { validarCatalogoJogos, ordemDifereDoLancamento } from '../../tools/canone/lib-jogos.mjs';
const ler = (p) => JSON.parse(readFileSync(new URL(`../../${p}`, import.meta.url), 'utf8'));

export function exemploManualCC({ palavras = 300, semente = 'manual-cc' } = {}) {
  const F = carregarFranquia('street-fighter'); const C = ler('canone/catalogos-cc/street-fighter.json');
  /* 13a. a ordem da história não é a de lançamento: o catálogo guarda as duas, e o validador confere fontes, eventos e finais não canônicos */
  const ordem = [...C.jogos].sort((a, b) => a.ordemHistoria - b.ordemHistoria).map((j) => `${j.titulo} (${j.ano})`);
  const erros = validarCatalogoJogos(C, F);
  /* 13b. regras do mundo do ki */
  const regras = Object.fromEntries(F.regras.regras.map((r) => [r.id, r.resposta]));
  /* 13c. entrar no corpo de Ryu depois do treino com Gouken */
  const pacote = M.compilarPacote(F, { apos: 'ev-gouken-ensina', modo: 'transmigracao', corpo: 'ryu', viajante: { nome: 'Ren', genero: 'm', tracos: ['disciplinado'] } });
  const obra = M.escreverObra({ pacote, semente, capitulos: 1, palavras, marcosCanonicos: true, gatilhosCatalogo: { extras: M.listaDoCanone(F, 'gatilhos') } });
  /* 13d. crossover com a matriz do CC: o Hado vai a um mundo sem poder sobrenatural */
  const familias = ler('canone/crossover/familias-cc.json'); const B = carregarFranquia('baki');
  const regra = ler('canone/crossover/compatibilidade-cc.json').regras.find((r) => r.origem === 'street-fighter' && r.destino === 'baki');
  const viagem = M.planejarViagem([{ F, apos: 'ev-gouken-ensina' }, { F: B, apos: 'ev-campeao' }], { familias, viajante: { nome: 'Ren', genero: 'm', poderes: ['Hadoken'] } });
  return { ordem, ordemDifere: ordemDifereDoLancamento(C), erros, regras, entrada: pacote.manifesto.canone.entrada, marcos: pacote.manifesto.canone.marcos.length,
    capitulo: { titulo: obra.capitulos[0].titulo, palavras: obra.capitulos[0].palavras, inicio: obra.capitulos[0].texto.slice(0, 240) },
    crossover: { regra: regra.regra, motivo: regra.motivo, poderes: viagem.pacoteDo(1).manifesto.canone.viagem.poderes } };
}
if (import.meta.url === `file://${process.argv[1]}`) console.log(JSON.stringify(exemploManualCC({ palavras: +(process.argv[2] || 300) }), null, 1));
