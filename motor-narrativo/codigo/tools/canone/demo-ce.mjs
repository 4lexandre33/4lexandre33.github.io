#!/usr/bin/env node
// CE-G03: demonstração — uma maga atravessa Mahou Shoujo Lyrical Nanoha, Air Gear e Ikkitousen com memória, inventário e magia convertidos
// pela matriz do CE (familias-ce.json), e cada conversão explicada pelas regras do mundo dos dois lados.
// Uso: node tools/canone/demo-ce.mjs [capítulos por mundo]. Grava docs/desenvolvimento/execucoes/ce-g03/.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import * as M from '../../engine/src/index.js';
import { carregarFranquia } from './lib-canone.mjs';
const R = new URL('../../', import.meta.url); const ler = (p) => JSON.parse(readFileSync(new URL(p, R), 'utf8'));
export function demoCE({ capitulos = 1, palavras = 800, semente = 'ce-g03' } = {}) {
  const familias = ler('canone/crossover/familias-ce.json'); const matriz = new Map(ler('canone/crossover/compatibilidade-ce.json').regras.map((r) => [`${r.origem}>${r.destino}`, r]));
  const mundos = [{ F: carregarFranquia('nanoha'), apos: 'ev-raising', invocadoPor: 'nanoha' }, { F: carregarFranquia('air-gear'), apos: 'ev-kogarasumaru', invocadoPor: 'ikki' }, { F: carregarFranquia('ikkitousen'), apos: 'ev-chegada', invocadoPor: 'hakufu' }];
  const V = M.planejarViagem(mundos, { familias, viajante: { nome: 'Ren', genero: 'm', poderes: ['Divine Buster'], inventario: [{ nome: 'um Device de treino', origem: 'nanoha' }] } });
  const etapas = [];
  for (let i = 0; i < mundos.length; i++) {
    const p = V.pacoteDo(i); const fid = mundos[i].F.franquia.id;
    const o = M.escreverObra({ pacote: p, semente: `${semente}-${i}`, capitulos, palavras, marcosCanonicos: true, gatilhosCatalogo: { extras: M.listaDoCanone(mundos[i].F, 'gatilhos') } });
    const vistos = (o.marcosRealizados || []).map((m) => p.manifesto.canone.marcos.find((x) => x.id === m.marco)?.descricao).filter(Boolean);
    const conv = i === 0 ? null : matriz.get(`nanoha>${fid}`);
    etapas.push({ mundo: fid, nome: mundos[i].F.franquia.nome, viagem: p.manifesto.canone.viagem, conversao: conv && { regra: conv.regra, fator: conv.fator, motivo: conv.motivo, regrasDoMundo: conv.regrasDoMundo }, marcos: o.marcosRealizados, capitulos: o.capitulos.map((c) => ({ titulo: c.titulo, palavras: c.palavras, texto: c.texto })) });
    V.aoTerminarMundo(i, { marcosVistos: vistos });
  }
  return etapas;
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const E = demoCE({ capitulos: +(process.argv[2] || 1) }); const dir = new URL('docs/desenvolvimento/execucoes/ce-g03/', R); mkdirSync(dir, { recursive: true });
  writeFileSync(new URL('viagem.json', dir), JSON.stringify(E.map(({ capitulos, ...x }) => ({ ...x, capitulos: capitulos.map(({ texto, ...c }) => c) })), null, 1) + '\n');
  const md = ['# Demonstração CE: Ren atravessa Mahou Shoujo Lyrical Nanoha, Air Gear e Ikkitousen', '', 'Gerado por `tools/canone/demo-ce.mjs`. O viajante aprende o Divine Buster com Nanoha; em cada mundo leva a memória e o inventário dos anteriores, e a técnica de origem é convertida pela matriz do programa CE, com o motivo tirado das regras do mundo de cada lado.', ''];
  for (const e of E) { md.push(`## ${e.nome}`, '');
    if (e.conversao) md.push(`- Conversão: **${e.conversao.regra}** (fator ${e.conversao.fator}). ${e.conversao.motivo}.`, `  - Regra de origem (${e.conversao.regrasDoMundo.origem.pergunta}): ${e.conversao.regrasDoMundo.origem.resposta} — fontes: ${e.conversao.regrasDoMundo.origem.fontes.join(', ')}`, `  - Regra de destino (${e.conversao.regrasDoMundo.destino.pergunta}): ${e.conversao.regrasDoMundo.destino.resposta} — fontes: ${e.conversao.regrasDoMundo.destino.fontes.join(', ')}`);
    md.push(`- Poder: ${e.viagem.poderes.regra}; ativos: ${e.viagem.poderes.ativos.join(', ') || 'nenhum'}; selados: ${e.viagem.poderes.selados.join(', ') || 'nenhum'}`, `- Memória: ${e.viagem.memoria.map((m) => `${m.mundo}: ${m.oque}`).join('; ') || 'nenhuma'}`, `- Inventário: ${e.viagem.inventario.map((x) => x.nome).join('; ')}`, '');
    for (const c of e.capitulos) md.push(c.texto, ''); }
  writeFileSync(new URL('VIAGEM.md', dir), md.join('\n')); console.log(JSON.stringify(E.map((e) => ({ mundo: e.mundo, poder: e.viagem.poderes.regra, conv: e.conversao?.regra, memoria: e.viagem.memoria.length, inventario: e.viagem.inventario.length, capitulos: e.capitulos.length }))));
}
