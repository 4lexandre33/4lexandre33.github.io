#!/usr/bin/env node
/** Gera docs/desenvolvimento/fontes/Grafo-Universo-Coerente.json: o grafo do programa UC (universo coerente no motor procedural), a partir do pedido do dono. */
import { writeFileSync } from 'node:fs';
const RAIZ = new URL('../../', import.meta.url).pathname;
const pedido = 'Pedido do dono em 2026-12-30: uma fanfic (por exemplo, reencarnação no universo de One Piece) feita pelo motor procedural, com os processos de plot e arcos virando narrativa a partir dos blocos e das variáveis, sem IA externa, só com os recursos da aplicação; coerência máxima: se o personagem está numa ilha do East Blue, não aparece ilha do North Blue; usar todos os recursos da aplicação; grafo de tarefas completo, aplicado.';
const fases = {
  A: { titulo: 'Análise de coerência', prioridade: 'P0', areas: 'docs/desenvolvimento' },
  B: { titulo: 'Dados canônicos para a coerência', prioridade: 'P0', areas: 'canone/lotes/one-piece.py, canone/franquias/one-piece, engine/src/canone-base.js, engine/src/dados/universos-procedurais.js' },
  C: { titulo: 'Motor de universo', prioridade: 'P0', areas: 'procedural/universo.js' },
  D: { titulo: 'Universo no planejador procedural', prioridade: 'P0', areas: 'procedural/planejador.js, procedural/nucleos-universo.js, procedural/montagem.js' },
  E: { titulo: 'Integração na aplicação', prioridade: 'P1', areas: 'index-mn.js, site/index.template.html, tools/procedural' },
  F: { titulo: 'Verificação e entrega', prioridade: 'P0', areas: 'tests/uc, docs' },
};
const T = (id, dependencias, tarefa, aceite, prioridade) => ({ id, fase: id[0], prioridade: prioridade || fases[id[0]].prioridade, dependencias, tarefa, aceite });
const tarefas = [
  T('A01', [], 'Análise: o que a aplicação já tem para a coerência (cânone, estado no ponto, espaço, guarda canônica, conhecimento, regras) e o que falta', 'o documento lista cada recurso usado, cada lacuna de dados medida (lugares sem mar, personagens sem lugar, eventos sem lugar) e a tarefa que a resolve'),
  T('B01', ['A01'], 'Atlas de One Piece: mares, metades da Grand Line, regiões e ilhas, cada uma dentro do seu mar, com fonte', 'toda ilha usada pela história tem mar (dentro de East Blue, Paraíso ou Novo Mundo), os quatro mares e a Grand Line existem, e toda afirmação tem fonte'),
  T('B02', ['B01'], 'Rotas entre lugares (liga) e validação das referências no cânone', 'cada ilha do atlas alcança a seguinte do caminho canônico, os quatro mares só se ligam à Grand Line pela Reverse Mountain, e o validador recusa liga para lugar inexistente'),
  T('B03', ['B01'], 'Eventos localizados: onde cada personagem do East Blue está no começo da obra', 'Zoro, Buggy, Usopp, Sanji, Smoker, Arlong e os irmãos de Luffy têm um evento com lugar que os situa, com fonte'),
  T('B04', ['B02', 'B03'], 'Dados do universo no site: pacote compacto gerado do cânone', 'o pacote compacto sai do cânone por um gerador, fica abaixo de 60 KB e traz lugares, rotas, eventos, personagens, regras e entradas'),
  T('C01', ['B03'], 'Ponto de partida: entrada (reencarnação, transmigração, inserção), corte no cânone, era e lugar inicial', 'prepararUniverso com a entrada irmao-de-dadan começa na era da infância de Luffy, no Reino de Goa (East Blue), com Ace, Sabo, Dadan e Garp vivos e por perto'),
  T('C02', ['B02', 'C01'], 'Atlas e rota: hierarquia, alcance e itinerário até o lugar do arco escolhido', 'o itinerário de Vila Moinho até Alabasta passa por Loguetown e pela Reverse Mountain, e não existe caminho que leve do East Blue ao North Blue sem a Reverse Mountain'),
  T('C03', ['C01'], 'Presença: onde cada personagem canônico está no ponto de corte; elenco montado pelo cânone', 'cada personagem do elenco tem lugar no ponto de corte (Crocodile em Alabasta, Arlong em Arlong Park), e o elenco traz quem está no lugar inicial e o antagonista do arco'),
  T('C04', ['C01'], 'Marcos e divergência: os próximos acontecimentos do cânone e o que cai quando um deles muda', 'depois da divergência num marco, todo marco que depende dele (pelas causas) fica invalidado e nunca volta como lembrança, notícia ou marco seguinte'),
  T('C05', ['C04'], 'Conhecimento: lembrança da obra separada do que o mundo sabe; notícias do que já aconteceu longe', 'as notícias só trazem acontecimentos já ocorridos no ponto de corte e em outro lugar, e a lembrança da obra fala só de marcos futuros ainda válidos'),
  T('C06', ['C01'], 'Regras do mundo: sistema de poder e restrições como condições do bloco', 'com uma fruta do diabo na ficha, nenhum bloco mostra o protagonista nadando ou mergulhando, e o poder aparece pelo nome do sistema'),
  T('C07', ['C01'], 'Vocabulário e variáveis do universo: mundo, região, poder, organização, marco, notícia, era', 'as variáveis do universo resolvem com dados do cânone e o validador de movimentos as aceita'),
  T('D01', ['C02', 'C03'], 'Elenco e lugares do cânone na história procedural', 'escreverProcedural com universo usa o elenco e o itinerário do cânone, e sem universo continua lendo só a ficha'),
  T('D02', ['D01'], 'Transições pela rota; a chegada apresenta quem está no lugar; o clímax acontece no lugar do antagonista', 'cada transição avança um passo do itinerário, e o clímax só acontece depois de chegar ao lugar do antagonista'),
  T('D03', ['D01'], 'Presença na vinculação: ninguém age fora do lugar; o antagonista distante entra por notícia', 'nenhum personagem age num bloco sem estar no lugar atual ou viajar com o protagonista'),
  T('D04', ['C07'], 'Núcleos do universo com prioridade sobre os genéricos', 'as funções de fanfic, poder, viagem, notícia e divergência têm núcleos que citam o mundo, o poder, a organização e o marco, e eles entram com peso maior'),
  T('D05', ['D03', 'C06', 'C05'], 'Verificador de coerência por bloco: recusa e troca', 'um bloco que cita lugar fora do alcance, personagem ausente, regra quebrada ou marco invalidado é recusado e trocado, com o motivo no rastro'),
  T('D06', ['C07'], 'Contrações das preposições antes de valores (em o → no), com a contagem de blocos exata', 'nenhum bloco tem "em o", "de o", "por o" ou "a o" antes de valor, e a contagem de blocos continua igual à soma dos movimentos'),
  T('E01', ['D02', 'D04', 'D05', 'B04'], 'API no motor, linha de comando e painel do site com universo e entrada', 'o motor exporta prepararUniverso, a linha de comando lê qualquer franquia, o site escreve One Piece pela entrada escolhida e o teste do site continua idêntico'),
  T('F01', ['E01', 'D06'], 'Teste em massa: 300 histórias sem nenhuma violação de coerência', 'em 300 sementes com entradas de One Piece: zero lugar fora da rota, zero personagem fora do lugar, zero regra quebrada, zero marco invalidado citado, zero erro'),
  T('F02', ['E01'], 'O mesmo mecanismo em outras franquias da base', 'Naruto e Jujutsu Kaisen escrevem pelo cânone sem erro e sem violação de presença'),
  T('F03', ['F01'], 'A/B e comparação de qualidade com e sem universo', 'o relatório compara as réguas com e sem universo nas mesmas sementes e mostra a diferença; sem universo o texto só muda nas contrações'),
  T('F04', ['F02', 'F03'], 'Manual, relatório final e pilotos inalterados', 'manual e relatório final saem dos dados, os pilotos e o escritor anterior continuam com os mesmos hashes, e as 23 tarefas estão concluídas'),
];
writeFileSync(RAIZ + 'docs/desenvolvimento/fontes/Grafo-Universo-Coerente.json', JSON.stringify({ programa: 'UC', titulo: 'Universo coerente no motor procedural', pedido, data: '2026-12-30', fases, tarefas }, null, 1) + '\n');
console.log(tarefas.length + ' tarefas');
