#!/usr/bin/env node
/** Gera docs/desenvolvimento/fontes/Grafo-Motor-Blocos.json: o grafo do programa BL (motor de blocos), a partir do pedido do dono. */
import { writeFileSync } from 'node:fs';
const RAIZ = new URL('../../', import.meta.url).pathname;
const pedido = 'Pedido do dono em 2026-12-29: blocos de texto com função, como templates com variáveis que mudam com a situação, o efeito e a consequência; cada bloco com mínimo e máximo de palavras (por exemplo, de 70 a 150); blocos, ramificações, conexões e vinculações escritos pelo próprio Claude; um outro tipo de motor integrado na aplicação, usando os recursos do motor anterior; grafo de tarefas completo, aplicado.';
const fases = {
  A: { titulo: 'Contrato do bloco', prioridade: 'P0', areas: 'blocos/esquema.js, blocos/variaveis.js' },
  B: { titulo: 'Biblioteca de blocos escrita pelo Claude', prioridade: 'P0', areas: 'engine/src/blocos' },
  C: { titulo: 'Motor de blocos', prioridade: 'P0', areas: 'blocos/estado.js, blocos/motor.js' },
  D: { titulo: 'Integração na aplicação', prioridade: 'P1', areas: 'index-mn.js, site/index.template.html, tools/blocos' },
  E: { titulo: 'Verificação e entrega', prioridade: 'P0', areas: 'tests/bl, docs' },
};
const T = (id, dependencias, tarefa, aceite, prioridade) => ({ id, fase: id[0], prioridade: prioridade || fases[id[0]].prioridade, dependencias, tarefa, aceite });
const B_ACEITE = 'todos os blocos das funções da família escritos para o motor, cada um dentro da própria faixa de palavras com qualquer elenco de teste, com condições, efeitos e conexões';
const tarefas = [
  T('A01', [], 'Esquema do bloco e validador: função, faixa de palavras, papéis, condições, efeitos, ramificações, conexões, vinculações e texto', 'o validador recusa bloco sem função, com faixa de palavras inválida, variável sem papel declarado, efeito ou condição de tipo desconhecido e conexão para função que não existe'),
  T('A02', ['A01'], 'Funções de bloco ligadas à cena e sequela, às viradas e às funções do narrador', 'cada função tem família, lugar na cena e sequela e função do narrador dominante, e cada desfecho da escalada do motor tem uma função de bloco'),
  T('A03', ['A01'], 'Linguagem de variáveis com concordância: nomes, pronomes, artigos e contrações de personagem, lugar e objeto', 'nome, pronomes, artigos e contrações saem certos no masculino e no feminino, e variável desconhecida é erro, nunca texto cru'),
  T('B01', ['A02', 'A03'], 'Blocos de moldura: abertura, apresentação, transição e fecho', B_ACEITE),
  T('B02', ['A02', 'A03'], 'Blocos de cena: objetivo, tentativa, obstáculo e confronto', B_ACEITE),
  T('B03', ['A02', 'A03'], 'Blocos de desfecho: sim, sim mas, não e não e pior', B_ACEITE),
  T('B04', ['A02', 'A03'], 'Blocos de sequela: reação, dilema e decisão', B_ACEITE),
  T('B05', ['A02', 'A03'], 'Blocos de virada e relação: revelação, acordo, traição, perda, reconciliação, crise, clímax e resolução', B_ACEITE),
  T('B06', ['B01', 'B02', 'B03', 'B04', 'B05'], 'Ramificações, conexões e vinculações da biblioteca', 'toda função tem bloco, todo bloco é alcançável a partir da abertura e chega a um fecho, e toda ramificação aponta para uma função com bloco'),
  T('C01', ['A01'], 'Estado do mundo dos blocos: personagens, relações, saberes, fatos, emoções, objeto e tensão, sem mutação', 'o estado sai da mesma ficha do Escrever a história e cada passo devolve um estado novo sem mudar o anterior'),
  T('C02', ['C01'], 'Condições e efeitos: causa e consequência entre blocos', 'um bloco só entra com as condições verdadeiras no estado, e os efeitos dele mudam o estado que decide os blocos seguintes'),
  T('C03', ['C01', 'A03'], 'Vinculação de papéis a personagens, com continuidade de um bloco ao seguinte', 'os papéis respeitam as restrições do bloco, o vínculo com o bloco anterior é mantido e morto nunca recebe papel de quem age'),
  T('C04', ['C02', 'C03', 'B06'], 'Seleção determinística por semente, com conexões, ramificações e antirrepetição', 'a mesma ficha e a mesma semente dão o mesmo texto, sementes diferentes dão textos diferentes e nenhum bloco se repete enquanto houver outro possível'),
  T('C05', ['C04'], 'Faixa de palavras garantida depois de preencher as variáveis', 'todo bloco do texto final fica entre o mínimo e o máximo de palavras dele, contados como o motor conta'),
  T('C06', ['C04'], 'Dramaturgia do motor anterior: cena e sequela alternadas, escalada de desfechos e decisão pelo deliberador', 'a sequência passa pelo verificador de cena e sequela sem recusa, os desfechos seguem a escalada e cada decisão vem do deliberador com explicação'),
  T('C07', ['C04'], 'Rastro: por que cada bloco entrou e o que mudou no mundo', 'cada bloco do texto traz a função, as condições que o liberaram, os efeitos que aplicou e o bloco que o causou'),
  T('D01', ['C05', 'C06', 'C07'], 'API do motor de blocos no motor (index-mn.js), com a mesma ficha do Escrever a história', 'escreverComBlocos sai do pacote do motor e escreve a partir da ficha do site sem tocar no escritor anterior', 'P0'),
  T('D02', ['D01'], 'Painel na Mesa do narrador: escrever com blocos e ver cada bloco com o rastro', 'o site tem o botão de escrever com blocos, mostra os blocos com função e palavras e o teste do site continua idêntico'),
  T('D03', ['A01'], 'Formato de troca para o Claude criar blocos novos: instruções e importador que valida', 'as instruções saem dos dados do esquema e o importador aceita bloco válido e recusa bloco fora das regras, com o motivo'),
  T('D04', ['B06', 'C05'], 'Ferramenta de linha de comando e relatório da biblioteca', 'o relatório lista cada função com os blocos, as faixas de palavras medidas e as conexões, gerado pelos dados'),
  T('E01', ['D01'], 'Faixa de palavras em massa: muitas sementes e elencos variados', 'em 200 sementes com elencos de nomes curtos e longos, masculinos e femininos, nenhum bloco sai da faixa e nenhuma variável fica sem preencher'),
  T('E02', ['D01'], 'Coerência: mortos não agem, condições valem na hora do bloco e o gênero concorda', 'em 200 sementes nenhuma condição falsa, nenhum morto agindo, nenhum efeito sem registro e nenhuma concordância errada de pronome'),
  T('E03', ['D01'], 'Qualidade medida com as réguas do motor e comparação honesta com o escritor anterior', 'relatório com as medidas dos dois escritores na mesma ficha, dito o que melhora e o que piora'),
  T('E04', ['D02', 'D03', 'D04', 'E01', 'E02', 'E03'], 'Entrega: textos de controle do piloto, manual do autor de blocos, relatório final e suíte', 'os textos de controle do piloto continuam iguais, o manual e o relatório saem dos dados e as tarefas do programa estão concluídas'),
];
writeFileSync(RAIZ + 'docs/desenvolvimento/fontes/Grafo-Motor-Blocos.json', JSON.stringify({ formato: 'grafo-pedido/1', namespace: 'BL', pedido, fases, tarefas }, null, 1) + '\n');
console.log(tarefas.length + ' tarefas');
