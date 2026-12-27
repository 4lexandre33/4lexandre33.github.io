#!/usr/bin/env node
// CA-G04: demonstração — um viajante atravessa três franquias com continuidade (memória, inventário e poderes convertidos).
// Uso: node tools/canone/demo-viajante.mjs [capítulos por mundo]. Grava docs/desenvolvimento/execucoes/ca-g04/.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import * as M from '../../engine/src/index.js';
import { carregarFranquia } from './lib-canone.mjs';
const R = new URL('../../', import.meta.url);
export function demoViajante({ capitulos = 2, palavras = 900, semente = 'ca-g04' } = {}) {
  const familias = JSON.parse(readFileSync(new URL('canone/crossover/familias.json', R), 'utf8'));
  const mundos = [{ F: carregarFranquia('naruto'), apos: 'ev-time-7-formado', invocadoPor: 'kakashi-hatake' }, { F: carregarFranquia('demon-slayer'), apos: 'ev-selecao-final', invocadoPor: 'tanjiro-kamado' }, { F: carregarFranquia('mirai-nikki'), apos: 'ev-yuki-diario', invocadoPor: 'yukiteru' }];
  const V = M.planejarViagem(mundos, { familias, viajante: { nome: 'Ren', genero: 'm', poderes: ['Rasengan'], inventario: [{ nome: 'uma bandana de Konoha', origem: 'naruto' }] } });
  const etapas = [];
  for (let i = 0; i < mundos.length; i++) {
    const p = V.pacoteDo(i); const o = M.escreverObra({ pacote: p, semente: `${semente}-${i}`, capitulos, palavras, marcosCanonicos: true, gatilhosCatalogo: { extras: M.listaDoCanone(mundos[i].F, 'gatilhos') } });
    const vistos = (o.marcosRealizados || []).map((m) => p.manifesto.canone.marcos.find((x) => x.id === m.marco)?.descricao).filter(Boolean);
    etapas.push({ mundo: mundos[i].F.franquia.id, nome: mundos[i].F.franquia.nome, viagem: p.manifesto.canone.viagem, marcos: o.marcosRealizados, capitulos: o.capitulos.map((c) => ({ titulo: c.titulo, palavras: c.palavras, texto: c.texto })) });
    V.aoTerminarMundo(i, { marcosVistos: vistos });
  }
  return etapas;
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const E = demoViajante({ capitulos: +(process.argv[2] || 2) }); const dir = new URL('docs/desenvolvimento/execucoes/ca-g04/', R); mkdirSync(dir, { recursive: true });
  writeFileSync(new URL('viagem.json', dir), JSON.stringify(E.map(({ capitulos, ...x }) => ({ ...x, capitulos: capitulos.map(({ texto, ...c }) => c) })), null, 1) + '\n');
  const md = ['# Demonstração: Ren atravessa três mundos', '', 'Gerado por `tools/canone/demo-viajante.mjs`. Em cada mundo o viajante leva a memória e o inventário dos anteriores; o poder de origem (Rasengan) é convertido pela matriz de compatibilidade.', ''];
  for (const e of E) { md.push(`## ${e.nome}`, '', `- Poder: ${e.viagem.poderes.regra} (${e.viagem.poderes.motivo}); ativos: ${e.viagem.poderes.ativos.join(', ') || 'nenhum'}; selados: ${e.viagem.poderes.selados.join(', ') || 'nenhum'}`, `- Memória: ${e.viagem.memoria.map((m) => `${m.mundo}: ${m.oque}`).join('; ') || 'nenhuma'}`, `- Inventário: ${e.viagem.inventario.map((x) => x.nome).join('; ')}`, '');
    for (const c of e.capitulos) md.push(c.texto, ''); }
  writeFileSync(new URL('VIAGEM.md', dir), md.join('\n')); console.log(JSON.stringify(E.map((e) => ({ mundo: e.mundo, poder: e.viagem.poderes.regra, memoria: e.viagem.memoria.length, inventario: e.viagem.inventario.length, capitulos: e.capitulos.length }))));
}
