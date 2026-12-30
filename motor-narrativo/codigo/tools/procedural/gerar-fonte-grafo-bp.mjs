#!/usr/bin/env node
/** Gera docs/desenvolvimento/fontes/Grafo-Blocos-Procedurais.json: o grafo do programa BP (blocos procedurais), a partir do pedido do dono. */
import { writeFileSync } from 'node:fs';
const RAIZ = new URL('../../', import.meta.url).pathname;
const pedido = 'Pedido do dono em 2026-12-30: pelo menos 1.000 blocos de cada função das 226 do documento "Funções de bloco para qualquer narrativa", com níveis, camadas e escalas; relações, correlações e ramificações; o sistema fazendo a história de forma procedural a partir dos blocos, com variáveis internas que se alteram e memória; determinístico e probabilístico; analisar como fazer, ver o que melhorar para permitir isso, grafo de tarefas completo, aplicado.';
const fases = {
  A: { titulo: 'Análise, escalas e catálogo', prioridade: 'P0', areas: 'procedural/escalas.js, procedural/catalogo.js, docs/desenvolvimento' },
  B: { titulo: 'Gramática de movimentos e 1.000 blocos por função', prioridade: 'P0', areas: 'procedural/movimentos.js, procedural/nucleos-*.js' },
  C: { titulo: 'Relações, correlações, fios e ramificações', prioridade: 'P0', areas: 'procedural/relacoes.js' },
  D: { titulo: 'Memória e modos de escolha', prioridade: 'P0', areas: 'procedural/memoria.js' },
  E: { titulo: 'Planejador procedural', prioridade: 'P0', areas: 'procedural/planejador.js' },
  F: { titulo: 'Integração na aplicação', prioridade: 'P1', areas: 'index-mn.js, site/index.template.html, tools/procedural' },
  G: { titulo: 'Verificação e entrega', prioridade: 'P0', areas: 'tests/bp, docs' },
};
const T = (id, dependencias, tarefa, aceite, prioridade) => ({ id, fase: id[0], prioridade: prioridade || fases[id[0]].prioridade, dependencias, tarefa, aceite });
const NUC = 'cada função do grupo tem pelo menos 3 núcleos escritos para o motor, com os papéis do catálogo, e os blocos montados com eles ficam na faixa de palavras com qualquer elenco de medida';
const tarefas = [
  T('A01', [], 'Análise do motor de blocos e do que falta para a história procedural', 'o documento de análise mede o ponto de partida (23 de 226 funções, reuso entre histórias, roteiro fixo, sem memória entre histórias) e liga cada lacuna a uma tarefa do grafo'),
  T('A02', ['A01'], 'Escalas e camadas: arco, sequência, bloco, movimento e variável; camadas do bloco ligadas às funções do narrador', 'cada escala tem contrato e conferência própria, e cada movimento declara a camada do narrador que ocupa'),
  T('A03', ['A02'], 'Catálogo das 226 funções no código: família, escala, papéis, emoção, tensão, efeitos e fios', 'as 226 funções do documento estão no catálogo com id único, família, papéis, emoção e efeito, e as 23 do motor de blocos batem com as do catálogo'),
  T('B01', ['A02'], 'Bloco composto: moldes de ordem por família, movimentos com variantes e contagem exata de combinações na faixa', 'o validador recusa movimento sem camada, variável sem papel ou molde sem núcleo, e a contagem de blocos na faixa é exata, feita pela soma das palavras de cada movimento'),
  T('B02', ['B01'], 'Movimentos compartilhados: interior por emoção, desdobramento por família, fecho por tensão e ambiente por tom', 'cada emoção, família, sentido de tensão e tom tem pelo menos 6 variantes, todas sem papéis além do foco, do lugar e do objeto'),
  T('B03', ['A03', 'B01'], 'Núcleos das famílias 1 a 3: estrutura, mundo e personagem', NUC),
  T('B04', ['A03', 'B01'], 'Núcleos das famílias 4 a 6: objetivo, ação e desfechos', NUC),
  T('B05', ['A03', 'B01'], 'Núcleos das famílias 7 e 8: interioridade e relações', NUC),
  T('B06', ['A03', 'B01'], 'Núcleos das famílias 9 a 11: informação, antagonismo e viradas', NUC),
  T('B07', ['A03', 'B01'], 'Núcleos das famílias 12 a 15: ritmo, cotidiano, fanfic e tema', NUC),
  T('B08', ['B02', 'B03', 'B04', 'B05', 'B06', 'B07'], 'Pelo menos 1.000 blocos distintos por função', 'as 226 funções têm, cada uma, pelo menos 1.000 combinações distintas dentro da faixa de 70 a 150 palavras com os quatro elencos de medida'),
  T('C01', ['A03'], 'Grafo de relações entre funções: afinidade entre famílias e correlações com peso', 'toda função tem entrada e saída no grafo, e os pesos de transição saem da afinidade e das correlações declaradas'),
  T('C02', ['C01'], 'Fios abertos: preparação e pagamento (pista e dedução, pressentimento e revelação, dívida e resgate...)', 'toda preparação abre um fio com os pagamentos possíveis, e nenhuma história termina com fio obrigatório aberto'),
  T('C03', ['C01'], 'Ramificações pelo estado: condições e efeitos do catálogo decidem o que pode vir depois', 'uma função só entra com as condições dela verdadeiras, e os efeitos mudam as funções possíveis em seguida'),
  T('D01', ['A02'], 'Memória da história: fatos, fios, quem já apareceu, funções e movimentos usados', 'nenhum movimento se repete na mesma história enquanto houver outro, e ninguém age antes de ser apresentado'),
  T('D02', ['D01'], 'Memória entre histórias, em JSON, que afasta os movimentos já usados', 'com a memória entre histórias, o reuso de movimentos entre duas histórias cai em relação ao reuso sem ela, e a memória volta em JSON'),
  T('D03', ['D01'], 'Modos determinístico e probabilístico, com temperatura', 'temperatura 0 escolhe sempre o maior peso, a mesma semente dá o mesmo texto e, em muitas sementes, a frequência das escolhas segue os pesos'),
  T('E01', ['C01', 'C02'], 'Planejador de arco: viradas da estrutura sobre a escalada do motor anterior', 'o arco passa pelas viradas em ordem, com o clímax decidido pelo destino da ficha'),
  T('E02', ['E01', 'C03', 'D01'], 'Planejador de sequência: cena e sequela com funções escolhidas pelo grafo, pelo estado, pela memória e pelos fios', 'cada tentativa é cena e sequela, e as funções entre elas saem do grafo com o motivo anotado'),
  T('E03', ['E02', 'B08', 'D02', 'D03'], 'escreverProcedural: a história inteira montada só com blocos, com rastro', 'escreverProcedural escreve a partir da ficha do site, com rastro de escala, família, função, movimentos e motivo de cada bloco'),
  T('F01', ['E03'], 'API no motor, painel no site e linha de comando', 'o motor exporta escreverProcedural, o site tem o modo procedural com temperatura e memória, e o teste do site continua idêntico'),
  T('F02', ['B01'], 'Troca com o Claude para escrever movimentos novos, com importador que valida', 'as instruções saem do esquema e o importador aceita movimento válido e recusa o que foge das regras, com o motivo'),
  T('G01', ['E03'], 'Teste em massa: 200 sementes, elencos variados, gêneros e fanfic', 'em 200 sementes nenhum erro, nenhum bloco fora da faixa, nenhuma variável crua, nenhum morto agindo e nenhum fio obrigatório aberto'),
  T('G02', ['E03'], 'Cobertura: as 226 funções aparecem nas histórias', 'em 400 sementes com todos os gêneros e com e sem fanfic, cada uma das 226 funções aparece pelo menos uma vez'),
  T('G03', ['E03'], 'Qualidade e reuso medidos contra os dois escritores anteriores', 'relatório com as réguas de qualidade e o reuso entre histórias dos três escritores, dito o que melhora e o que piora'),
  T('G04', ['F01', 'F02', 'G01', 'G02', 'G03'], 'Entrega: pilotos, manual, relatório final e suíte', 'os textos de controle do piloto e do escritor anterior continuam iguais, o manual e o relatório saem dos dados e as tarefas do programa estão concluídas'),
];
writeFileSync(RAIZ + 'docs/desenvolvimento/fontes/Grafo-Blocos-Procedurais.json', JSON.stringify({ formato: 'grafo-pedido/1', namespace: 'BP', pedido, fases, tarefas }, null, 1) + '\n');
console.log(tarefas.length + ' tarefas');
