#!/usr/bin/env node
/** BL-E04: relatório final do programa BL (docs/desenvolvimento/RELATORIO_FINAL_BL.md), gerado pelos dados. */
import { writeFileSync, readFileSync } from 'node:fs';
import { BIBLIOTECA_BLOCOS, FUNCOES_BLOCO, escreverComBlocos, medirBloco } from '../../engine/src/index.js';
import { FONTE_BL } from '../desenvolvimento/definicao-bl.mjs';
const RAIZ = new URL('../../', import.meta.url).pathname;
export const ELENCOS_EM_MASSA = Object.freeze([
  [['Yuki', 'f', 'protagonista'], ['Mahito', 'm', 'antagonista'], ['Ren', 'm', 'aliado'], ['Tsuru', 'f', 'mentor']],
  [['Ana', 'f', 'protagonista']],
  [['Bartolomeu Aurélio da Silva', 'm', 'protagonista'], ['Maria Eduarda Fonseca', 'f', 'antagonista']],
  [['Kai', 'm', 'protagonista'], ['Lia', 'f', 'aliado'], ['Bia', 'f', 'mentor']],
  [['Sora', 'f', 'protagonista'], ['Ruka', 'f', 'antagonista'], ['Mei', 'f', 'aliado'], ['Hana', 'f', 'mentor']],
  [['Gen', 'm', 'protagonista'], ['Toji', 'm', 'antagonista'], ['Leo', 'm', 'aliado'], ['Rui', 'm', 'mentor']],
]);
const LUGARES = [['vila', 'floresta', 'templo'], ['cidade'], ['porto', 'ilha', 'caverna', 'fortaleza'], ['floresta das sombras antigas', 'mosteiro abandonado no alto da serra']];
/** As fichas do teste em massa (BL-E01, BL-E02): elencos curtos e longos, os dois gêneros, os quatro destinos e tons. */
export function fichaEmMassa(s) {
  const el = ELENCOS_EM_MASSA[s % ELENCOS_EM_MASSA.length];
  return { personagens: el.map(([nome, genero, papel]) => ({ nome, genero, papel })), lugares: LUGARES[s % LUGARES.length], objeto: ['amuleto', 'espada', 'chave', 'carta', 'espada de prata do primeiro rei'][s % 5], destino: ['sucesso', 'fracasso', 'acordo', 'sacrificio'][s % 4], tom: ['aventura', 'drama', 'terror', 'romance'][(s >> 2) % 4], cenas: 3 + (s % 10), semente: String(s) };
}
export function relatorioFinalBL() {
  let grafo = null; try { grafo = JSON.parse(readFileSync(RAIZ + 'docs/desenvolvimento/GRAFO_TAREFAS.json', 'utf8')); } catch { grafo = null; }
  const tarefas = grafo ? grafo.tarefas.filter((t) => t.programa === 'BL') : [];
  const conc = tarefas.filter((t) => t.estado === 'concluida').length;
  let blocos = 0, palavras = 0, erros = 0, minP = Infinity, maxP = 0; const funcoesUsadas = new Set(); const idsUsados = new Set();
  for (let s = 1; s <= 200; s++) { const r = escreverComBlocos(fichaEmMassa(s)); blocos += r.blocos.length; palavras += r.palavras; erros += r.erros.length; for (const b of r.blocos) { minP = Math.min(minP, b.palavras); maxP = Math.max(maxP, b.palavras); funcoesUsadas.add(b.funcao); idsUsados.add(b.id); } }
  const med = BIBLIOTECA_BLOCOS.map((b) => medirBloco(b));
  let comp = ''; try { comp = readFileSync(RAIZ + 'docs/desenvolvimento/COMPARACAO_BLOCOS.md', 'utf8'); } catch { comp = ''; }
  const notas = /\| nota geral \| ([\d.]+) \| ([\d.]+) \|/.exec(comp); const reuso = /entre duas histórias \| ([\d.]+)% \| ([\d.]+)% \|/.exec(comp);
  const L = ['# Relatório final do programa BL (motor de blocos)', '', 'Gerado por `tools/blocos/relatorio-final-bl.mjs`. Não edite à mão.', '', FONTE_BL.pedido, ''];
  L.push(`Tarefas: ${conc} de ${tarefas.length || FONTE_BL.tarefas.length} concluídas.`, '');
  L.push('## Biblioteca', '', `${BIBLIOTECA_BLOCOS.length} blocos em ${Object.keys(FUNCOES_BLOCO).length} funções, escritos pelo Claude para o motor. Com os quatro elencos de medida, os blocos vão de ${Math.min(...med.map((m) => m.min))} a ${Math.max(...med.map((m) => m.max))} palavras; ${med.filter((m) => m.cabe).length} de ${med.length} cabem na própria faixa.`, '');
  L.push('## Teste em massa', '', `200 sementes, seis elencos (de um a quatro personagens, nomes curtos e longos, só mulheres, só homens, misto), quatro destinos, quatro tons, de 3 a 12 cenas: ${blocos} blocos, ${palavras.toLocaleString('pt-BR')} palavras, ${erros} erro(s). Cada bloco ficou entre ${minP} e ${maxP} palavras. Funções usadas: ${funcoesUsadas.size} de ${Object.keys(FUNCOES_BLOCO).length}; blocos usados: ${idsUsados.size} de ${BIBLIOTECA_BLOCOS.length}.`, '');
  if (notas) L.push('## Comparação com o escritor anterior', '', `Nota das réguas de qualidade: ${notas[1]} (escritor anterior) e ${notas[2]} (motor de blocos). Parágrafos repetidos entre duas histórias: ${reuso?.[1]}% e ${reuso?.[2]}%. Detalhes e ressalvas em docs/desenvolvimento/COMPARACAO_BLOCOS.md.`, '');
  L.push('## Limites conhecidos', '', '- Os blocos são textos fixos com variáveis: duas histórias diferentes repetem parágrafos inteiros. A saída é escrever mais blocos por função (o formato de troca existe para isso).', '- O motor de blocos não substitui o escritor anterior nem a obra longa: é um caminho separado, com a mesma ficha.', '- As réguas medem forma, não interesse. Nenhum leitor avaliou os textos; a avaliação de leitores segue pendente.');
  return L.join('\n') + '\n';
}
if (import.meta.url === `file://${process.argv[1]}`) { writeFileSync(RAIZ + 'docs/desenvolvimento/RELATORIO_FINAL_BL.md', relatorioFinalBL()); console.log('RELATORIO_FINAL_BL.md gravado'); }
