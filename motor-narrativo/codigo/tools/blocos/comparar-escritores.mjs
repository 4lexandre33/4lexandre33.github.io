#!/usr/bin/env node
/**
 * BL-E03: mede o motor de blocos e o escritor anterior (escrever) com as mesmas réguas (qualidade.avaliarQualidade),
 * na mesma ficha e nas mesmas sementes, e grava docs/desenvolvimento/COMPARACAO_BLOCOS.md. Diz o que melhora e o que piora.
 */
import { writeFileSync } from 'node:fs';
import { escrever, escreverComBlocos, avaliarQualidade } from '../../engine/src/index.js';
const RAIZ = new URL('../../', import.meta.url).pathname;
const FICHA = { personagens: [{ nome: 'Yuki', genero: 'f', papel: 'protagonista' }, { nome: 'Mahito', genero: 'm', papel: 'antagonista' }, { nome: 'Ren', genero: 'm', papel: 'aliado' }, { nome: 'Tsuru', genero: 'f', papel: 'mentor' }], lugares: ['vila', 'floresta', 'templo', 'montanha'], objeto: 'amuleto', destino: 'sucesso', tom: 'aventura', cenas: 5 };
const media = (xs) => xs.reduce((a, b) => a + b, 0) / Math.max(1, xs.length);
const r1 = (x) => Math.round(x * 10) / 10;
export function compararEscritores({ sementes = 10 } = {}) {
  const lados = { anterior: [], blocos: [] }; const paragrafos = { anterior: [], blocos: [] };
  for (let s = 1; s <= sementes; s++) {
    const f = { ...FICHA, semente: String(s), destino: ['sucesso', 'fracasso', 'acordo', 'sacrificio'][s % 4] };
    const a = escrever(f); const b = escreverComBlocos(f);
    const ta = a.texto || ''; const tb = b.texto;
    lados.anterior.push(avaliarQualidade(ta)); lados.blocos.push(avaliarQualidade(tb));
    paragrafos.anterior.push(new Set(ta.split(/\n+/).map((x) => x.trim()).filter((x) => x.length > 40)));
    paragrafos.blocos.push(new Set(tb.split(/\n+/).map((x) => x.trim()).filter((x) => x.length > 40)));
  }
  const reuso = (lst) => { const ps = []; for (let i = 0; i < lst.length; i++) for (let j = i + 1; j < lst.length; j++) { const c = [...lst[i]].filter((x) => lst[j].has(x)).length; ps.push(c / Math.max(1, Math.min(lst[i].size, lst[j].size))); } return media(ps) * 100; };
  const resumo = Object.fromEntries(Object.entries(lados).map(([k, l]) => [k, {
    nota: r1(media(l.map((x) => x.nota))), palavras: Math.round(media(l.map((x) => x.medidas.palavras))),
    medidas: Object.fromEntries(l[0].itens.map((it) => [it.medida, { nome: it.nome, valor: r1(media(l.map((x) => x.itens.find((y) => y.medida === it.medida).valor))), nota: Math.round(media(l.map((x) => x.itens.find((y) => y.medida === it.medida).nota))) }])),
    errosDeForma: r1(media(l.map((x) => x.erros.reduce((a, e) => a + e.n, 0)))),
    reusoEntreHistorias: r1(reuso(paragrafos[k])),
  }]));
  return resumo;
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const r = compararEscritores();
  const melhor = [], pior = [];
  for (const [k, m] of Object.entries(r.blocos.medidas)) { const d = m.nota - r.anterior.medidas[k].nota; if (d >= 3) melhor.push(`${m.nome} (${r.anterior.medidas[k].nota} → ${m.nota})`); else if (d <= -3) pior.push(`${m.nome} (${r.anterior.medidas[k].nota} → ${m.nota})`); }
  const L = ['# Motor de blocos × escritor anterior', '', 'Gerado por `tools/blocos/comparar-escritores.mjs`: a mesma ficha do site, dez sementes, os quatro destinos, as mesmas réguas (`avaliarQualidade`, que compara com faixas de prosa humana). Não edite à mão.', '',
    `| medida | escritor anterior | motor de blocos |`, '|---|---|---|',
    `| nota geral | ${r.anterior.nota} | ${r.blocos.nota} |`, `| palavras por história | ${r.anterior.palavras} | ${r.blocos.palavras} |`, `| erros de forma por história | ${r.anterior.errosDeForma} | ${r.blocos.errosDeForma} |`,
    ...Object.entries(r.blocos.medidas).map(([k, m]) => `| ${m.nome} | ${r.anterior.medidas[k].valor} (nota ${r.anterior.medidas[k].nota}) | ${m.valor} (nota ${m.nota}) |`),
    `| parágrafos repetidos entre duas histórias | ${r.anterior.reusoEntreHistorias}% | ${r.blocos.reusoEntreHistorias}% |`, '',
    `Atenção ao tamanho: o escritor anterior (\`escrever\`, a história curta do site) faz cerca de ${r.anterior.palavras} palavras por ficha, e o motor de blocos, cerca de ${r.blocos.palavras}. As medidas são proporções, mas a repetição de trechos tende a crescer com o tamanho do texto, o que favorece o texto curto; a comparação não diz que um escritor substitui o outro.`, '',
    '## O que melhora', '', melhor.length ? melhor.map((x) => '- ' + x).join('\n') : '- nenhuma medida subiu 3 pontos ou mais', '',
    '## O que piora', '', pior.length ? pior.map((x) => '- ' + x).join('\n') : '- nenhuma medida caiu 3 pontos ou mais',
    `- Reuso entre histórias: os blocos são textos fixos com variáveis, então duas histórias diferentes repetem parágrafos inteiros (${r.blocos.reusoEntreHistorias}% dos parágrafos, em média, contra ${r.anterior.reusoEntreHistorias}% no escritor anterior). Dentro de uma mesma história nenhum bloco se repete enquanto houver outro possível. A saída é mais blocos por função, que o formato de troca deixa o Claude escrever.`, '',
    'As réguas medem forma (repetição, variedade, ritmo, erros), não o interesse da história. A avaliação que conta é a de leitores.'];
  writeFileSync(RAIZ + 'docs/desenvolvimento/COMPARACAO_BLOCOS.md', L.join('\n') + '\n');
  console.log(JSON.stringify({ anterior: r.anterior.nota, blocos: r.blocos.nota, reuso: [r.anterior.reusoEntreHistorias, r.blocos.reusoEntreHistorias] }));
}
