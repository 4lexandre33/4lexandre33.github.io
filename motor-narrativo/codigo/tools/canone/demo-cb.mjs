#!/usr/bin/env node
// CB-G03: demonstração — um viajante atravessa Harry Potter, Matrix e Kamen Rider W com memória, inventário e poderes convertidos
// pela matriz do CB (familias-cb.json), e cada conversão explicada pelas regras do mundo dos dois lados.
// Uso: node tools/canone/demo-cb.mjs [capítulos por mundo]. Grava docs/desenvolvimento/execucoes/cb-g03/.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import * as M from '../../engine/src/index.js';
import { carregarFranquia } from './lib-canone.mjs';
const R = new URL('../../', import.meta.url); const ler = (p) => JSON.parse(readFileSync(new URL(p, R), 'utf8'));
export function demoCB({ capitulos = 1, palavras = 800, semente = 'cb-g03' } = {}) {
  const familias = ler('canone/crossover/familias-cb.json'); const matriz = new Map(ler('canone/crossover/compatibilidade-cb.json').regras.map((r) => [`${r.origem}>${r.destino}`, r]));
  const mundos = [{ F: carregarFranquia('harry-potter'), apos: 'ev-hagrid', invocadoPor: 'harry' }, { F: carregarFranquia('matrix'), apos: 'ev-m1-desperta', invocadoPor: 'morpheus' }, { F: carregarFranquia('kamen-rider-w'), apos: 'ev-w', invocadoPor: 'shotaro' }];
  const V = M.planejarViagem(mundos, { familias, viajante: { nome: 'Ren', genero: 'm', poderes: ['Expelliarmus'], inventario: [{ nome: 'uma varinha de azevinho', origem: 'harry-potter' }] } });
  const etapas = [];
  for (let i = 0; i < mundos.length; i++) {
    const p = V.pacoteDo(i); const fid = mundos[i].F.franquia.id;
    const o = M.escreverObra({ pacote: p, semente: `${semente}-${i}`, capitulos, palavras, marcosCanonicos: true, gatilhosCatalogo: { extras: M.listaDoCanone(mundos[i].F, 'gatilhos') } });
    const vistos = (o.marcosRealizados || []).map((m) => p.manifesto.canone.marcos.find((x) => x.id === m.marco)?.descricao).filter(Boolean);
    const conv = i === 0 ? null : matriz.get(`harry-potter>${fid}`);
    etapas.push({ mundo: fid, nome: mundos[i].F.franquia.nome, viagem: p.manifesto.canone.viagem, conversao: conv && { regra: conv.regra, fator: conv.fator, motivo: conv.motivo, regrasDoMundo: conv.regrasDoMundo }, marcos: o.marcosRealizados, capitulos: o.capitulos.map((c) => ({ titulo: c.titulo, palavras: c.palavras, texto: c.texto })) });
    V.aoTerminarMundo(i, { marcosVistos: vistos });
  }
  return etapas;
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const E = demoCB({ capitulos: +(process.argv[2] || 1) }); const dir = new URL('docs/desenvolvimento/execucoes/cb-g03/', R); mkdirSync(dir, { recursive: true });
  writeFileSync(new URL('viagem.json', dir), JSON.stringify(E.map(({ capitulos, ...x }) => ({ ...x, capitulos: capitulos.map(({ texto, ...c }) => c) })), null, 1) + '\n');
  const md = ['# Demonstração CB: Ren atravessa Harry Potter, Matrix e Kamen Rider W', '', 'Gerado por `tools/canone/demo-cb.mjs`. O viajante nasce bruxo; em cada mundo leva a memória e o inventário dos anteriores, e o feitiço de origem é convertido pela matriz do programa CB, com o motivo tirado das regras do mundo de cada lado.', ''];
  for (const e of E) { md.push(`## ${e.nome}`, '');
    if (e.conversao) md.push(`- Conversão: **${e.conversao.regra}** (fator ${e.conversao.fator}). ${e.conversao.motivo}.`, `  - Regra de origem (${e.conversao.regrasDoMundo.origem.pergunta}): ${e.conversao.regrasDoMundo.origem.resposta} — fontes: ${e.conversao.regrasDoMundo.origem.fontes.join(', ')}`, `  - Regra de destino (${e.conversao.regrasDoMundo.destino.pergunta}): ${e.conversao.regrasDoMundo.destino.resposta} — fontes: ${e.conversao.regrasDoMundo.destino.fontes.join(', ')}`);
    md.push(`- Poder: ${e.viagem.poderes.regra}; ativos: ${e.viagem.poderes.ativos.join(', ') || 'nenhum'}; selados: ${e.viagem.poderes.selados.join(', ') || 'nenhum'}`, `- Memória: ${e.viagem.memoria.map((m) => `${m.mundo}: ${m.oque}`).join('; ') || 'nenhuma'}`, `- Inventário: ${e.viagem.inventario.map((x) => x.nome).join('; ')}`, '');
    for (const c of e.capitulos) md.push(c.texto, ''); }
  writeFileSync(new URL('VIAGEM.md', dir), md.join('\n')); console.log(JSON.stringify(E.map((e) => ({ mundo: e.mundo, poder: e.viagem.poderes.regra, conv: e.conversao?.regra, memoria: e.viagem.memoria.length, inventario: e.viagem.inventario.length, capitulos: e.capitulos.length }))));
}
