#!/usr/bin/env node
/** Gera docs/desenvolvimento/fontes/Grafo-Entidades-Narrativas.json: o grafo do programa EN (entidades narrativas no motor procedural), a partir do pedido do dono. */
import { writeFileSync } from 'node:fs';
const RAIZ = new URL('../../', import.meta.url).pathname;
const pedido = 'Pedido do dono em 2026-12-30: ver se o motor tem entrada de personagens, lugares, objetos, criaturas, grupos, entidades, organizações (se tem de tudo); ver se faltam funções de outras coisas; verificar, analisar, adicionar e ajustar; grafo de tarefas completo, o máximo possível, vendo todas as possibilidades.';
const fases = {
  A: { titulo: 'Análise e tipos de entidade', prioridade: 'P0', areas: 'docs/desenvolvimento, procedural/entidades-narrativas.js' },
  B: { titulo: 'Registro, estado e presença das entidades', prioridade: 'P0', areas: 'procedural/entidades-narrativas.js' },
  C: { titulo: 'Entidades do cânone e linguagem de variáveis', prioridade: 'P0', areas: 'procedural/entidades-narrativas.js, procedural/universo.js, procedural/escalas.js' },
  D: { titulo: 'Funções novas por tipo de entidade', prioridade: 'P0', areas: 'procedural/catalogo-entidades.js, procedural/nucleos-entidades-1.js, procedural/nucleos-entidades-2.js, procedural/movimentos-entidades.js' },
  E: { titulo: 'Relações, planejador e verificador', prioridade: 'P0', areas: 'procedural/relacoes.js, procedural/planejador.js, procedural/universo.js' },
  F: { titulo: 'Integração na aplicação', prioridade: 'P1', areas: 'index-mn.js, site/index.template.html, tools/procedural' },
  G: { titulo: 'Verificação e entrega', prioridade: 'P0', areas: 'tests/en, docs' },
};
const T = (id, dependencias, tarefa, aceite, prioridade) => ({ id, fase: id[0], prioridade: prioridade || fases[id[0]].prioridade, dependencias, tarefa, aceite });
const NUC = (n) => `as ${n} funções da família estão no catálogo com papéis, efeitos e condições, cada uma com pelo menos 3 núcleos, e a família tem desdobramento próprio`;
const tarefas = [
  T('A01', [], 'Análise: o que existe hoje para cada tipo de coisa (ficha, cânone, estado, variável, funções, presença, verificador, site)', 'o documento mede a matriz de tipos × capacidades no ponto de partida (só personagens, lugares e um objeto na ficha; organização só como palavra) e liga cada lacuna a uma tarefa'),
  T('A02', ['A01'], 'Tipos de entidade: personagem, lugar, objeto, veículo, criatura, espécie, grupo, organização, entidade sobrenatural, técnica, evento, título e recurso', 'os 13 tipos têm papel (letra da variável), regra de presença e situações possíveis, e o validador recusa tipo desconhecido'),
  T('B01', ['A02'], 'Registro de entidades a partir da ficha (tipo, nome, gênero, plural, lugar, dono, líder, descrição)', 'a ficha aceita entidades de todos os tipos, com gênero e plural deduzidos quando faltam, e recusa entidade sem nome, de tipo desconhecido ou com dono que não existe'),
  T('B02', ['B01'], 'Entidades em texto, uma por linha (para o site e a linha de comando)', 'lerEntidadesTexto lê "tipo: nome @ lugar (dono)" com acentos e sinônimos dos tipos, e aponta a linha que não entendeu'),
  T('B03', ['B01'], 'Estado das entidades na história: lugar, dono, situação, membros, quem conhece; efeitos e condições próprios', 'os efeitos obter, perder, roubar, dar, quebrar, reparar, domar, embarcar, afiliar, sair, manifestar, selar, pacto, aprender, titular, ganhar e gastar mudam o estado sem tocar no recebido, e as condições leem o estado'),
  T('B04', ['B03'], 'Presença por tipo: pelo lugar, pelo dono, pelo líder ou em toda parte', 'um objeto com dono só está onde o dono está, uma criatura domada acompanha o foco, uma organização sem sede está em toda parte e um grupo está onde o líder está'),
  T('C01', ['A02'], 'Classificador dos termos do glossário do cânone em tipos de entidade', 'os termos do glossário das 147 franquias são classificados por regras escritas (navio → veículo, agência → organização, técnica → técnica...) com taxa medida, e One Piece tem pelo menos um veículo, um objeto, uma técnica e uma organização'),
  T('C02', ['C01', 'B04'], 'O universo traz as entidades do cânone com presença coerente', 'prepararUniverso devolve organizações (com sede e líderes), espécies do elenco, técnicas dos personagens do elenco, o poder do protagonista e os termos classificados, cada um com regra de presença'),
  T('C03', ['A02'], 'Variáveis de entidade na linguagem dos blocos, com concordância e plural', 'as letras X, V, K, Q, G, R, N, T, E, Y e M resolvem com artigo, contração e plural ("os Piratas", "da Marinha"), e o validador aceita só as letras dos papéis da função'),
  T('D01', ['B03', 'C03'], 'Funções de objetos: descobrir, obter, usar, perder, recuperar, roubo, quebrar, reparar, dar e segredo do objeto', NUC(10)),
  T('D02', ['B03', 'C03'], 'Funções de veículos: embarque, navegação, avaria, conserto, abordagem e naufrágio', NUC(6)),
  T('D03', ['B03', 'C03'], 'Funções de criaturas e espécies: avistamento, ataque, fuga, domar, criatura aliada, caçada, natureza da espécie, encontro com a espécie e preconceito', NUC(9)),
  T('D04', ['B03', 'C03'], 'Funções de grupos e organizações: apresentação, entrada, reunião, conflito interno, saída, rivalidade, ordem, perseguição, recompensa, infiltração, negociação e hierarquia', NUC(12)),
  T('D05', ['B03', 'C03'], 'Funções de entidades sobrenaturais: manifestação, pacto, cobrança do pacto, invocação, possessão, selamento, oferenda e profecia', NUC(8)),
  T('D06', ['B03', 'C03'], 'Funções de poderes e técnicas: aprender, demonstrar, evoluir, limite e técnica anulada', NUC(5)),
  T('D07', ['B03', 'C03'], 'Funções do mundo vivo: tempestade, desastre, festival, evento público, guerra ao longe, promoção, perda do título, recompensa, escassez e comércio', NUC(10)),
  T('D08', ['D01', 'D02', 'D03', 'D04', 'D05', 'D06', 'D07'], 'Pelo menos 1.000 blocos por função nova', 'as 60 funções novas têm, cada uma, pelo menos 1.000 combinações distintas de 70 a 150 palavras com os elencos e entidades de medida'),
  T('E01', ['D08'], 'Relações das famílias novas: afinidade, correlações, tom, vagas, interlúdios e fios novos', 'toda função nova tem entrada e saída no grafo, as de conflito entram nas vagas de ação e conflito, e os fios perda, pacto e recompensa têm pagamento'),
  T('E02', ['E01', 'B04'], 'Planejador com entidades: vinculação, efeitos, apresentação e rastro; sem entidades, o texto é o mesmo', 'escreverProcedural com entidades vincula cada letra a uma entidade presente, aplica os efeitos, apresenta as entidades e registra no rastro; sem entidades, os hashes são os de antes'),
  T('E03', ['E02', 'C02'], 'Verificador e auditoria de entidades: presença e situação', 'nenhum bloco usa objeto perdido ou quebrado como se estivesse inteiro, criatura domada não ataca, entidade selada não age e nenhuma entidade aparece longe de onde está'),
  T('F01', ['E03', 'B02'], 'API, linha de comando, painel do site e documento de funções atualizado', 'o motor exporta o registro e as funções novas, a linha de comando aceita --entidades, o site tem o editor de entidades, o documento de funções ganha as famílias novas e o teste do site continua idêntico'),
  T('G01', ['F01'], 'Teste em massa com entidades da ficha e do cânone', 'em 300 histórias com entidades de todos os tipos (ficha e One Piece) nenhum erro, nenhum bloco fora da faixa, nenhuma variável crua e nenhuma violação de entidade'),
  T('G02', ['G01'], 'Cobertura: todas as funções novas aparecem', 'em 400 sementes com entidades, cada uma das 60 funções novas aparece pelo menos uma vez'),
  T('G03', ['G01'], 'A/B e qualidade com e sem entidades', 'sem entidades o texto do procedural é o mesmo da versão anterior, e o relatório compara as réguas com e sem entidades nas mesmas sementes'),
  T('G04', ['G02', 'G03'], 'Manual, relatório final e pilotos inalterados', 'manual e relatório final saem dos dados, os pilotos e o escritor anterior continuam com os mesmos hashes, e as 25 tarefas estão concluídas'),
];
writeFileSync(RAIZ + 'docs/desenvolvimento/fontes/Grafo-Entidades-Narrativas.json', JSON.stringify({ programa: 'EN', titulo: 'Entidades narrativas no motor procedural', pedido, data: '2026-12-30', fases, tarefas }, null, 1) + '\n');
console.log(tarefas.length + ' tarefas');
