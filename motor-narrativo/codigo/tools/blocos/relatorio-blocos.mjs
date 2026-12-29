#!/usr/bin/env node
/** BL-D04: relatório da biblioteca de blocos (docs/desenvolvimento/BIBLIOTECA_BLOCOS.md), gerado pelos dados. */
import { writeFileSync } from 'node:fs';
import { BIBLIOTECA_BLOCOS, FUNCOES_BLOCO, validarBiblioteca, medirBloco, conexoesDe } from '../../engine/src/index.js';
const RAIZ = new URL('../../', import.meta.url).pathname;
export function relatorioBlocos(blocos = BIBLIOTECA_BLOCOS) {
  const v = validarBiblioteca(blocos); const medidas = new Map(blocos.map((b) => [b.id, medirBloco(b)]));
  const todas = [...medidas.values()];
  const L = ['# Biblioteca de blocos', '', 'Gerado por `tools/blocos/relatorio-blocos.mjs` a partir de `engine/src/blocos/biblioteca-*.js`. Não edite à mão.', ''];
  L.push(`Blocos: ${blocos.length}. Funções: ${Object.keys(FUNCOES_BLOCO).length}. Validador: ${v.ok ? 'sem erro' : v.erros.length + ' erro(s)'}. Faixa medida com os quatro elencos de medida: de ${Math.min(...todas.map((m) => m.min))} a ${Math.max(...todas.map((m) => m.max))} palavras; ${todas.filter((m) => m.cabe).length} de ${todas.length} blocos dentro da própria faixa.`, '');
  L.push('Os elencos de medida têm nomes curtos (Ana, Rui) e longos (Bartolomeu Aurélio da Silva), os dois gêneros e todos os papéis da ficha. A medida ignora as condições e preenche só as restrições dos papéis.', '');
  for (const [f, def] of Object.entries(FUNCOES_BLOCO)) {
    const bs = blocos.filter((b) => b.funcao === f);
    L.push(`## ${def.nome} (\`${f}\`)`, '', `Família: ${def.familia}. Cena e sequela: ${def.cenaSequela ? def.cenaSequela + (def.parte ? ' · ' + def.parte : '') : 'fora'}. Função do narrador: ${def.narrador}. Pode vir depois: ${def.segue.join(', ') || '(fim)'}.`, '');
    L.push('| bloco | faixa | medido | papéis | condições | efeitos | ramificações | conexões |', '|---|---|---|---|---|---|---|---|');
    for (const b of bs) {
      const m = medidas.get(b.id);
      L.push(`| ${b.id} | ${m.faixa.min}–${m.faixa.max} | ${m.min}–${m.max}${m.cabe ? '' : ' **fora**'} | ${Object.entries(b.papeis || {}).map(([p, r]) => p + (r.foco ? ' (foco)' : r.papelFicha ? ' (' + r.papelFicha.join('/') + ')' : r.morto ? ' (morto)' : '')).join(', ') || '—'} | ${(b.condicoes || []).map((c) => Object.keys(c)[0]).join(', ') || '—'} | ${(b.efeitos || []).map((e) => Object.keys(e)[0]).join(', ') || '—'} | ${(b.ramificacoes || []).map((r) => `${r.funcao} (${r.peso ?? 0.5})`).join(', ') || '—'} | ${conexoesDe(b).join(', ')} |`);
    }
    L.push('');
  }
  return { texto: L.join('\n'), validacao: v, medidas: todas };
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const r = relatorioBlocos();
  writeFileSync(RAIZ + 'docs/desenvolvimento/BIBLIOTECA_BLOCOS.md', r.texto + '\n');
  console.log(`BIBLIOTECA_BLOCOS.md: ${r.medidas.length} blocos, validador ${r.validacao.ok ? 'ok' : 'com erros'}`);
}
