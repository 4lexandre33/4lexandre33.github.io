#!/usr/bin/env node
/**
 * Programa BP: documentos gerados pelos dados (não edite os .md à mão).
 *   ANALISE_BLOCOS_PROCEDURAIS.md (BP-A01) · BLOCOS_POR_FUNCAO.md (BP-B08) · COMPARACAO_PROCEDURAL.md (BP-G03)
 *   MANUAL_PROCEDURAL.md e RELATORIO_FINAL_BP.md (BP-G04)
 *   node tools/procedural/relatorios-bp.mjs [analise|contagem|comparacao|manual|final]   (sem argumento: todos)
 */
import { writeFileSync, readFileSync } from 'node:fs';
import {
  CATALOGO_PROCEDURAL, FAMILIAS_PROCEDURAIS, FIOS_PROCEDURAIS, CAMADAS_PROCEDURAIS, ESCALAS, contarBlocosCompostos, TONS_PROCEDURAIS, CORRELACOES, INTERLUDIOS,
  escreverProcedural, escreverComBlocos, escrever, avaliarQualidade, instrucoesMovimentos, BIBLIOTECA_BLOCOS, FICHAS_DE_MEDIDA, FUNCOES_BLOCO,
} from '../../engine/src/index.js';
import { pessoaCtx, nomeCtx } from '../../engine/src/blocos/variaveis.js';
import { generoDoNome } from '../../engine/src/blocos/estado.js';
import { FONTE_BP } from '../desenvolvimento/definicao-bp.mjs';
const RAIZ = new URL('../../', import.meta.url).pathname;
const D = (n) => RAIZ + 'docs/desenvolvimento/' + n;
const r1 = (x) => Math.round(x * 10) / 10;
const media = (l) => l.reduce((a, b) => a + b, 0) / Math.max(1, l.length);
export const FICHA_PADRAO = Object.freeze({ personagens: [{ nome: 'Yuki', genero: 'f', papel: 'protagonista' }, { nome: 'Mahito', genero: 'm', papel: 'antagonista' }, { nome: 'Ren', genero: 'm', papel: 'aliado' }, { nome: 'Tsuru', genero: 'f', papel: 'mentor' }], lugares: ['vila', 'floresta', 'templo', 'montanha'], objeto: 'amuleto', destino: 'sucesso', tom: 'aventura', cenas: 5 });

/** Contextos de medida: os quatro elencos de medida, com valores curtos e longos. */
export function contextosDeMedida() {
  return FICHAS_DE_MEDIDA.map((f, i) => {
    const p = (k) => pessoaCtx(f.personagens[k]); const n = (x, t) => nomeCtx({ nome: x, genero: generoDoNome(x) }, t); const longo = i === 1;
    return { papeis: { A: p(0), P: p(0), B: p(1), C: p(2), O: p(3), L: n(f.lugares[0]), L2: n(f.lugares[1]), X: n(f.objeto, 'objeto') },
      valores: { objetivo: longo ? `tomar a ${f.objeto} de volta das mãos de ${f.personagens[1].nome}` : 'proteger a chave', aposta: longo ? `tudo o que ainda prende ${f.personagens[0].nome} às pessoas que ama` : 'a verdade sobre o que aconteceu', motivo: longo ? 'porque uma promessa antiga pesa mais do que o medo' : 'porque fugir já não adianta', perigo: longo ? 'uma verdade que ninguém queria dizer em voz alta' : 'uma armadilha que ninguém tinha previsto', emocao: 'medo', decisao: longo ? 'tentar de novo pelo mesmo caminho, só que com mais cuidado' : 'recuar e esperar a hora certa', segredo: longo ? `alguém muito próximo vinha contando a ${f.personagens[1].nome} cada passo de ${f.personagens[0].nome}` : 'nada era o que parecia desde o começo', origem: longo ? 'o mundo de onde tinha vindo' : 'casa', universo: longo ? 'aquele mundo estranho e desconhecido' : 'ali' } };
  });
}
/** BP-B08: para cada função, o menor número de blocos na faixa entre os elencos e tons, no meio da sequência (sem ambiente nem fecho) e com tudo liberado. */
export function contagemPorFuncao() {
  const ctxs = contextosDeMedida();
  return CATALOGO_PROCEDURAL.map((f) => {
    let meio = Infinity, livre = Infinity, min = Infinity, max = 0;
    for (const c of ctxs) for (const tom of TONS_PROCEDURAIS) {
      const a = contarBlocosCompostos(f.id, c, { tom, ambiente: false, fecho: false }); const b = contarBlocosCompostos(f.id, c, { tom });
      meio = Math.min(meio, a.cabem); livre = Math.min(livre, b.cabem); min = Math.min(min, b.min); max = Math.max(max, b.max);
    }
    return { funcao: f.id, familia: f.familia, meio, livre, min, max };
  });
}
function repeticao(r) { const c = {}; for (const b of r.blocos) for (const m of b.movimentos || []) c[m] = (c[m] || 0) + 1; const tot = Object.values(c).reduce((a, b) => a + b, 0); return tot ? (Object.values(c).reduce((a, v) => a + v - 1, 0) / tot) * 100 : 0; }
/** BP-G03 e BP-A01: medidas dos três escritores na mesma ficha e nas mesmas sementes. */
export function medirEscritores({ sementes = 8 } = {}) {
  const lados = { anterior: [], blocos: [], procedural: [] }; const pars = { anterior: [], blocos: [], procedural: [] }; const movs = []; const repDentro = [];
  for (let s = 1; s <= sementes; s++) {
    const f = { ...FICHA_PADRAO, semente: String(s), destino: ['sucesso', 'fracasso', 'acordo', 'sacrificio'][s % 4] };
    const t = { anterior: escrever(f).texto || '', blocos: escreverComBlocos(f).texto, procedural: null };
    const rp = escreverProcedural(f); t.procedural = rp.texto; movs.push(new Set(rp.blocos.flatMap((b) => b.movimentos))); repDentro.push(repeticao(rp));
    for (const k of Object.keys(lados)) { lados[k].push(avaliarQualidade(t[k])); pars[k].push(new Set(t[k].split(/\n+/).map((x) => x.trim()).filter((x) => x.length > 40))); }
  }
  const reuso = (l) => { const ps = []; for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length; j++) { const c = [...l[i]].filter((x) => l[j].has(x)).length; ps.push(c / Math.max(1, Math.min(l[i].size, l[j].size))); } return media(ps) * 100; };
  const resumo = Object.fromEntries(Object.entries(lados).map(([k, l]) => [k, { nota: r1(media(l.map((x) => x.nota))), palavras: Math.round(media(l.map((x) => x.medidas.palavras))), reusoParagrafos: r1(reuso(pars[k])), medidas: Object.fromEntries(l[0].itens.map((it) => [it.medida, { nome: it.nome, valor: r1(media(l.map((x) => x.itens.find((y) => y.medida === it.medida).valor))), nota: Math.round(media(l.map((x) => x.itens.find((y) => y.medida === it.medida).nota))) }])) }]));
  resumo.procedural.reusoMovimentos = r1(reuso(movs)); resumo.procedural.repeticaoDentro = r1(media(repDentro));
  const F = { ...FICHA_PADRAO, cenas: 5 }; let sem = 0, com = 0;
  for (let s = 1; s <= 6; s++) { const a = escreverProcedural({ ...F, semente: String(s) }); const b0 = escreverProcedural({ ...F, semente: String(s + 100) }); const b1 = escreverProcedural({ ...F, semente: String(s + 100) }, { memoria: a.memoria }); const ua = new Set(a.blocos.flatMap((x) => x.movimentos)); const r = (b) => { const m = b.blocos.flatMap((x) => x.movimentos); return m.filter((x) => ua.has(x)).length / m.length; }; sem += r(b0); com += r(b1); }
  resumo.procedural.memoriaEntreHistorias = { sem: r1((sem / 6) * 100), com: r1((com / 6) * 100) };
  return resumo;
}
export function textoAnalise(m) {
  const L = ['# Análise: do motor de blocos ao motor procedural', '', 'Gerado por `tools/procedural/relatorios-bp.mjs analise`. Não edite à mão.', '', FONTE_BP.pedido, ''];
  L.push('## Ponto de partida (motor de blocos, v5.98)', '', `| medida | valor | o que faltava | tarefa |`, '|---|---|---|---|',
    `| funções com bloco | ${Object.keys(FUNCOES_BLOCO).length} de ${CATALOGO_PROCEDURAL.length} | as outras ${CATALOGO_PROCEDURAL.length - Object.keys(FUNCOES_BLOCO).length} funções do documento | BP-A03, BP-B03 a BP-B07 |`,
    `| blocos | ${BIBLIOTECA_BLOCOS.length}, cada um um texto inteiro fixo | 1.000 por função | BP-B01, BP-B08 |`,
    `| parágrafos repetidos entre duas histórias | ${m.blocos.reusoParagrafos}% | variedade entre histórias | BP-D02 |`,
    '| roteiro | fixo (abertura, apresentações, cena e sequela, clímax) | funções escolhidas por relações e correlações | BP-C01, BP-E02 |',
    '| preparação e pagamento | só segredo e suspeita, ligados à mão | fios abertos que pedem pagamento | BP-C02 |',
    '| memória | só dentro da história, por bloco inteiro | memória de frases e entre histórias | BP-D01, BP-D02 |',
    '| modo | probabilístico por semente | determinístico e probabilístico, com temperatura | BP-D03 |', '');
  L.push('## Decisão: combinar camadas em vez de escrever 226 mil blocos inteiros', '', 'Mil blocos inteiros para cada uma das 226 funções seriam 226 mil parágrafos, mais de 20 milhões de palavras. Em vez disso, cada bloco é montado com o núcleo da função (de 3 a 8 variantes escritas para ela) e 3 ou 4 camadas de apoio (ambiente, gesto, desdobramento, interior, perfil, ponte, fecho), cada uma com variantes escritas para o motor. A contagem de blocos distintos é exata e passa de 1.000 em todas as funções (BLOCOS_POR_FUNCAO.md).', '', 'O preço da escolha: as camadas de apoio são compartilhadas, então frases voltam dentro de uma história longa e entre histórias. A memória afasta o que já foi usado, mas não zera a repetição.', '');
  L.push('## Escalas e camadas', '', ...Object.entries(ESCALAS).map(([k, v]) => `- **${k}**: ${v}`), '', ...Object.entries(CAMADAS_PROCEDURAIS).map(([k, v]) => `- camada **${k}** ocupa a função do narrador "${v}"`), '');
  L.push('## Resultado medido', '', `- Repetição de movimentos dentro de uma história procedural: ${m.procedural.repeticaoDentro}% dos usos.`, `- Movimentos repetidos entre duas histórias: ${m.procedural.memoriaEntreHistorias.sem}% sem memória entre histórias e ${m.procedural.memoriaEntreHistorias.com}% com ela.`, `- Parágrafos inteiros repetidos entre duas histórias: ${m.procedural.reusoParagrafos}% (motor de blocos: ${m.blocos.reusoParagrafos}%).`, `- Nota das réguas de qualidade: ${m.procedural.nota} (procedural), ${m.blocos.nota} (motor de blocos), ${m.anterior.nota} (escritor anterior).`, '');
  L.push('## O que ainda melhoraria', '', '- Mais variantes nas camadas de apoio mais usadas (gesto e ponte), que concentram a repetição.', '- Núcleos que citem mais o estado do mundo (quem morreu, quem traiu, onde está o objeto), para o texto acompanhar melhor a causa e consequência.', '- Leitores avaliando os textos: as réguas medem forma, não interesse.');
  return L.join('\n') + '\n';
}
export function textoContagem(c) {
  const L = ['# Blocos por função', '', 'Gerado por `tools/procedural/relatorios-bp.mjs contagem`. Não edite à mão.', '', 'Para cada função, o menor número de blocos distintos dentro da faixa de 70 a 150 palavras, entre os quatro elencos de medida e os seis tons. "No meio da sequência" é o caso mais restrito (sem ambiente nem fecho); "liberado" conta todos os moldes.', ''];
  L.push(`Funções: ${c.length}. Menor contagem no meio da sequência: ${Math.min(...c.map((x) => x.meio)).toLocaleString('pt-BR')}. Funções abaixo de 1.000: ${c.filter((x) => x.meio < 1000).length}.`, '');
  for (const [fam, nome] of Object.entries(FAMILIAS_PROCEDURAIS)) {
    L.push(`## ${fam}. ${nome}`, '', '| função | no meio da sequência | liberado | palavras (mín–máx) |', '|---|---|---|---|');
    for (const x of c.filter((y) => String(y.familia) === fam)) L.push(`| ${x.funcao} | ${x.meio.toLocaleString('pt-BR')} | ${x.livre.toLocaleString('pt-BR')} | ${x.min}–${x.max} |`);
    L.push('');
  }
  return L.join('\n');
}
export function textoComparacao(m) {
  const L = ['# Três escritores na mesma ficha', '', 'Gerado por `tools/procedural/relatorios-bp.mjs comparacao`: a ficha do site, oito sementes, os quatro destinos, as mesmas réguas (`avaliarQualidade`). Não edite à mão.', '',
    '| medida | escritor anterior | motor de blocos | motor procedural |', '|---|---|---|---|',
    `| nota geral | ${m.anterior.nota} | ${m.blocos.nota} | ${m.procedural.nota} |`, `| palavras por história | ${m.anterior.palavras} | ${m.blocos.palavras} | ${m.procedural.palavras} |`,
    ...Object.keys(m.procedural.medidas).map((k) => `| ${m.procedural.medidas[k].nome} | ${m.anterior.medidas[k].valor} (${m.anterior.medidas[k].nota}) | ${m.blocos.medidas[k].valor} (${m.blocos.medidas[k].nota}) | ${m.procedural.medidas[k].valor} (${m.procedural.medidas[k].nota}) |`),
    `| parágrafos repetidos entre duas histórias | ${m.anterior.reusoParagrafos}% | ${m.blocos.reusoParagrafos}% | ${m.procedural.reusoParagrafos}% |`, ''];
  const melhor = [], pior = [];
  for (const [k, x] of Object.entries(m.procedural.medidas)) { const d = x.nota - m.blocos.medidas[k].nota; if (d >= 3) melhor.push(`${x.nome} (${m.blocos.medidas[k].nota} → ${x.nota})`); else if (d <= -3) pior.push(`${x.nome} (${m.blocos.medidas[k].nota} → ${x.nota})`); }
  L.push('## O que melhora em relação ao motor de blocos', '', ...(melhor.length ? melhor.map((x) => '- ' + x) : ['- nenhuma régua subiu 3 pontos ou mais']), `- Variedade entre histórias: parágrafos inteiros repetidos caem de ${m.blocos.reusoParagrafos}% para ${m.procedural.reusoParagrafos}%.`, '- Cobertura: 226 funções em vez de 23, escolhidas por relações, fios e memória.', '');
  L.push('## O que piora', '', ...(pior.length ? pior.map((x) => '- ' + x) : ['- nenhuma régua caiu 3 pontos ou mais']), `- Frases voltam dentro da mesma história: ${m.procedural.repeticaoDentro}% dos usos de movimento são repetidos, porque as camadas de apoio são compartilhadas. O motor de blocos não repete nenhum parágrafo dentro de uma história.`, `- Entre histórias, ${m.procedural.reusoMovimentos}% dos movimentos de uma aparecem na outra (com a memória entre histórias, ${m.procedural.memoriaEntreHistorias.com}% contra ${m.procedural.memoriaEntreHistorias.sem}%).`, '- O texto procedural é mais genérico que o dos blocos inteiros: cada frase precisa servir a muitas situações.', '', 'As réguas medem forma, não interesse. A avaliação que conta é a de leitores, que ainda não houve.');
  return L.join('\n') + '\n';
}
export function textoManual() {
  const L = ['# Manual do motor procedural', '', 'Gerado por `tools/procedural/relatorios-bp.mjs manual`. Não edite à mão.', ''];
  L.push('## Como a história é montada', '', '1. **Arco**: abertura, apresentações (todos os personagens), chamado ou incidente, objetivo; depois as viradas (primeira virada, ponto médio, falsa vitória ou falsa derrota, tudo perdido, crise, segunda virada, clímax, resolução) sobre a escalada de desfechos do motor anterior. Com viajante entre mundos, entram chegada ou reencarnação e o reconhecimento do cânone.', '2. **Sequência**: cada tentativa tem ação, conflito e desfecho; reação, dilema e decisão (pelo deliberador). A ordem é conferida pelo verificador de cena e sequela.', `3. **Interlúdio**: entre as sequências, funções escolhidas pelo grafo (${INTERLUDIOS.length} funções; afinidade entre famílias, ${CORRELACOES.length} correlações, gosto do tom), pelos fios abertos e pela memória.`, '4. **Bloco**: núcleo da função + 3 ou 4 camadas de apoio, escolhidas pela memória. O ambiente entra no começo de cena; o fecho, no fim de uma parte.', '5. **Fios**: preparações abrem fios; os obrigatórios são pagos antes do clímax, pelo personagem que os abriu.', '');
  L.push('## Fios', '', '| fio | pagam | obrigatório |', '|---|---|---|', ...Object.entries(FIOS_PROCEDURAIS).map(([k, v]) => `| ${k} | ${v.pagam.join(', ')} | ${v.obrigatorio ? 'sim' : 'não'} |`), '');
  L.push('## Memória e modos', '', '- `escreverProcedural(ficha, { temperatura })`: temperatura 0 é determinístico (sempre o maior peso); 1 é o sorteio ponderado normal; acima de 1, mais aleatório.', '- `opcoes.memoria`: a memória entre histórias da história anterior (`resultado.memoria`, em JSON). Movimentos já usados ficam menos prováveis.', '- `opcoes.fanfic`: `true` ou `{ origem, universo }` liga as funções de viajante entre mundos.', '- `opcoes.movimentos`: movimentos extras, no formato que `importarMovimentos` devolve.', '');
  L.push('## Pedir movimentos novos ao Claude', '', '```', instrucoesMovimentos({ camada: 'nucleo', chaves: ['luta', 'conversa'], quantos: 2 }), '```', '', 'Passe a resposta por `importarMovimentos()`: movimento fora das regras volta recusado, com o motivo.', '');
  L.push('## Comandos', '', '- `node tools/procedural/escrever.mjs [ficha.json] [--semente N] [--tom misterio] [--temperatura 0] [--fanfic] [--memoria mem.json] [--rastro]`', '- `node tools/procedural/relatorios-bp.mjs`: regenera os documentos do programa.', '- No site, a seção "Motor procedural" usa a ficha de "Escrever a história".');
  return L.join('\n') + '\n';
}
export function textoFinal(m, c) {
  let grafo = null; try { grafo = JSON.parse(readFileSync(D('GRAFO_TAREFAS.json'), 'utf8')); } catch { grafo = null; }
  const ts = grafo ? grafo.tarefas.filter((t) => t.programa === 'BP') : []; const conc = ts.filter((t) => t.estado === 'concluida').length;
  const L = ['# Relatório final do programa BP (blocos procedurais)', '', 'Gerado por `tools/procedural/relatorios-bp.mjs final`. Não edite à mão.', '', FONTE_BP.pedido, '', `Tarefas: ${conc} de ${ts.length || FONTE_BP.tarefas.length} concluídas.`, ''];
  L.push('## Números', '', `- Funções: ${CATALOGO_PROCEDURAL.length}, em ${Object.keys(FAMILIAS_PROCEDURAIS).length} famílias.`, `- Blocos distintos na faixa por função: no mínimo ${Math.min(...c.map((x) => x.meio)).toLocaleString('pt-BR')} no caso mais restrito; ${c.filter((x) => x.meio >= 1000).length} de ${c.length} funções com 1.000 ou mais.`, `- Repetição de movimentos dentro de uma história: ${m.procedural.repeticaoDentro}%. Entre histórias: ${m.procedural.memoriaEntreHistorias.sem}% sem memória, ${m.procedural.memoriaEntreHistorias.com}% com memória.`, `- Nota das réguas: ${m.procedural.nota} (procedural), ${m.blocos.nota} (blocos), ${m.anterior.nota} (anterior).`, '');
  L.push('## Limites conhecidos', '', '- Os blocos são combinações: a frase de apoio é compartilhada e volta em histórias longas.', '- O texto é mais genérico que o dos blocos inteiros do motor de blocos.', '- Nenhum leitor avaliou os textos.');
  return L.join('\n') + '\n';
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const q = process.argv[2]; const tudo = !q;
  const m = tudo || ['analise', 'comparacao', 'final'].includes(q) ? medirEscritores() : null;
  const c = tudo || ['contagem', 'final'].includes(q) ? contagemPorFuncao() : null;
  if (tudo || q === 'analise') writeFileSync(D('ANALISE_BLOCOS_PROCEDURAIS.md'), textoAnalise(m));
  if (tudo || q === 'contagem') writeFileSync(D('BLOCOS_POR_FUNCAO.md'), textoContagem(c) + '\n');
  if (tudo || q === 'comparacao') writeFileSync(D('COMPARACAO_PROCEDURAL.md'), textoComparacao(m));
  if (tudo || q === 'manual') writeFileSync(D('MANUAL_PROCEDURAL.md'), textoManual());
  if (tudo || q === 'final') writeFileSync(D('RELATORIO_FINAL_BP.md'), textoFinal(m, c));
  if (m) console.log(JSON.stringify({ notas: [m.anterior.nota, m.blocos.nota, m.procedural.nota], rep: m.procedural.repeticaoDentro, mem: m.procedural.memoriaEntreHistorias }));
}
