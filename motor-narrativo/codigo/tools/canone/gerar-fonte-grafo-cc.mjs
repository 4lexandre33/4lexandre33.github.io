// Gera docs/desenvolvimento/fontes/Grafo-Canone-Luta.json: o programa CC (jogos de luta e mangás de artes marciais).
// Fonte do pedido: mensagem do dono em 2026-12-28 07:27 (America/Sao_Paulo): "Street fighter, the king of fighters, Darkstalkers,
// Kenichi, né? Baki. [...] adicione esses 4 universos [...] buscar informações completas [...] todas as informações possíveis"
// (a mensagem diz quatro e lista cinco: entram os cinco). Escopo: toda mídia de cada universo (jogos, anime, mangá, filmes, séries).
// Rodar de novo só reescreve a fonte; o estado das tarefas mora no grafo.
import { writeFileSync } from 'node:fs';
const RAIZ = new URL('../../', import.meta.url).pathname;
export const FRANQUIAS = [
  // [id, nome, obras/continuidades, personagens mínimos no núcleo, observação]
  ['street-fighter', 'Street Fighter', 'jogos de luta (principal, de Street Fighter a Street Fighter 6, na ordem da história: Alpha, I, II, IV, V, III, 6), animes e filmes (Street Fighter II: The Animated Movie, Street Fighter II V, Alpha, os filmes live-action), série animada dos EUA e mangás', 40, 'a ordem da história difere da ordem de lançamento'],
  ['king-of-fighters', 'The King of Fighters', 'jogos de luta (principal, de KOF \'94 a KOF XV, por sagas: Orochi, NESTS, Ash e a saga de Verse), spin-offs (Maximum Impact, KOF 2000 e Kyo), animes e mangás, ligações com Fatal Fury, Art of Fighting, Ikari Warriors e Psycho Soldier', 50, 'a série principal tem linha do tempo própria; Maximum Impact e o filme live-action ficam à parte'],
  ['darkstalkers', 'Darkstalkers', 'jogos de luta (principal: Darkstalkers, Night Warriors, Vampire Savior e as revisões), o OVA Night Warriors, a série animada dos EUA, mangás e romances', 20, 'Vampire Savior é a continuação no Makai; a série dos EUA tem enredo próprio'],
  ['kenichi', 'Kenichi: O Discípulo Mais Forte da História', 'mangá de Syun Matsuena (principal, 61 volumes), anime de 2006 (divergente no fim), OVAs e o mangá anterior (Tatsujin Kenichi)', 50, 'Ryozanpaku contra Yami; os níveis de força (discípulo, expert, mestre) e os estilos Sei e Dou'],
  ['baki', 'Baki', 'mangá de Keisuke Itagaki em sagas (principal: Grappler Baki, Baki, Hanma Baki, Baki-Dou, Baki Rahen e as seguintes), OVA de 1994, anime de 2001 e o da Netflix (2018 em diante), spin-offs e o encontro com Kengan Ashura', 50, 'há violência explícita: só fatos de enredo; o encontro com Kengan Ashura fica como ponte não canônica'],
];
const tarefas = []; const T = (id, fase, prioridade, dependencias, tarefa, aceite) => tarefas.push({ id, fase, prioridade, dependencias, tarefa, aceite });
const k2 = (i) => String(i + 1).padStart(2, '0'); const pos = (id) => k2(FRANQUIAS.findIndex((x) => x[0] === id));
// A · formato
T('A01', 'A', 'P0', [], 'Linha do tempo de jogos de luta: eventos na ordem da história, com o jogo de origem e o ano de lançamento, e a separação entre enredo canônico e finais de personagem não canônicos', 'catálogo de jogos com ordem da história diferente da ordem de lançamento validado; final não canônico recusado como evento da continuidade principal');
// D · núcleo
FRANQUIAS.forEach(([, nome, obras, n], i) => T('D' + k2(i), 'D', 'P1', ['A01'], `Núcleo canônico de ${nome} (${obras})`, `cosmologia e origem; linha do tempo com todos os arcos; pelo menos ${n} personagens com afiliação, poderes e estado por arco; regras do mundo completas; lugares, organizações, glossário, gatilhos G3/G4 e modos de entrada, tudo com fonte; nível A completo`));
// E · aprofundamento
FRANQUIAS.forEach(([, nome], i) => T('E' + k2(i), 'E', 'P2', ['D' + k2(i)], `Aprofundar ${nome}: personagens nomeados, eventos por arco, continuidades secundárias e glossário`, 'cobertura de nível B: elenco nomeado das fontes, eventos por arco com causas e consequências, continuidades secundárias marcadas'));
// F · catálogos
T('F01', 'F', 'P1', ['A01', 'D' + pos('street-fighter')], 'Street Fighter: cada jogo principal na ordem da história, com enredo, elenco e o ano; Shadaloo, Satsui no Hado, o Hado e o Psycho Power; animes, filmes e mangás com a continuidade de cada um', 'cada jogo principal com lugar na história, enredo e elenco, com fonte; animes, filmes e mangás ligados às continuidades');
T('F02', 'F', 'P1', ['A01', 'D' + pos('king-of-fighters')], 'The King of Fighters: as sagas com os torneios, os times de cada edição, os clãs (Kusanagi, Yagami, Yata), Orochi, NESTS, Those from the Past e Verse; ligação com Fatal Fury e Art of Fighting', 'cada jogo principal com saga, enredo e times, com fonte; ligações com as outras séries da SNK registradas');
T('F03', 'F', 'P2', ['A01', 'D' + pos('darkstalkers')], 'Darkstalkers: os jogos com o enredo, as três casas nobres do Makai, as espécies de monstros do elenco e as adaptações (OVA, série dos EUA, mangás)', 'jogos e adaptações com fonte; espécies e casas ligadas às regras do mundo');
T('F04', 'F', 'P2', ['D' + pos('kenichi')], 'Kenichi: os mestres de Ryozanpaku e as artes de cada um, Yami (Um Golpe Nove Reis, Oito Punhos de Yami), Shinpaku e Ragnarok, os níveis de força e os estilos Sei e Dou; anime e mangá comparados', 'mestres, organizações e níveis com fonte; divergência do anime marcada');
T('F05', 'F', 'P2', ['D' + pos('baki')], 'Baki: as sagas do mangá com os torneios e as lutas centrais, a família Hanma, os prisioneiros condenados, Pickle, Musashi, e os animes de cada saga', 'cada saga com ano, enredo e lutas, com fonte; animes ligados às sagas');
T('F06', 'F', 'P1', FRANQUIAS.map((_, i) => 'D' + k2(i)), 'Mangá e anime nas cinco franquias: toda adaptação registrada como continuidade, com eventos próprios ou sem divergência registrada', 'nenhuma das cinco franquias com mangá ou anime conhecido sem a continuidade dele, com fonte');
// G · crossover e geração
const todosD = FRANQUIAS.map((_, i) => 'D' + k2(i)); const todosE = FRANQUIAS.map((_, i) => 'E' + k2(i));
T('G01', 'G', 'P1', todosD, 'Matriz de compatibilidade ampliada às cinco franquias, a partir das regras do mundo (ki, Hado, magia do Makai, artes marciais sem poder)', 'todo par de franquias tem regra (converter, enfraquecer ou proibir) com motivo tirado das regras do mundo');
T('G02', 'G', 'P1', todosD, 'Gerar um capítulo de transmigração ou reencarnação em cada franquia nova', 'todas as franquias novas geram sem erro, respeitando os marcos do ponto de corte');
T('G03', 'G', 'P1', ['G01', 'G02'], 'Demonstração: um lutador atravessa Street Fighter, Darkstalkers e Baki, com memória, inventário e técnicas convertidas pelas regras do mundo', 'obra de demonstração gerada com as conversões explicadas');
// H · verificação e entrega
T('H01', 'H', 'P0', [...todosE, 'F06'], 'Auditoria de amostra das cinco franquias contra as fontes citadas, por revisores separados', 'amostra de cada franquia conferida; erros corrigidos e taxa registrada');
T('H02', 'H', 'P0', todosE, 'Consistência temporal e de estado em todas as franquias', 'verificador sem contradição em todas as franquias');
T('H03', 'H', 'P0', [...todosE, 'F01', 'F02', 'F03', 'F04', 'F05', 'F06'], 'Relatório final de cobertura (níveis A, B, C e R) das cinco franquias, com as lacunas', 'relatório gerado pelos dados, sem número escrito à mão');
T('H04', 'H', 'P1', ['G03', 'H03'], 'Manual do autor atualizado: jogos de luta e mangás de artes marciais', 'manual com exemplo que roda em uma franquia nova');
T('H05', 'H', 'P0', ['H01', 'H02', 'H03', 'H04'], 'Encerrar o programa CC: IDs, dependências e evidências reconciliados, nenhuma afirmação sem fonte', 'teste de encerramento passa');
const fases = {
  A: { titulo: 'Formato para jogos de luta', prioridade: 'P0', areas: 'canone-base.js, canone/, tools/canone' },
  D: { titulo: 'Franquias novas: núcleo canônico', prioridade: 'P1', areas: 'canone/' },
  E: { titulo: 'Franquias novas: aprofundamento', prioridade: 'P2', areas: 'canone/' },
  F: { titulo: 'Catálogos pedidos', prioridade: 'P1', areas: 'canone/' },
  G: { titulo: 'Crossover e geração com as franquias novas', prioridade: 'P1', areas: 'canone-compilar.js, canone-crossover.js, canone/crossover' },
  H: { titulo: 'Verificação e entrega', prioridade: 'P0', areas: 'tools/canone, docs' },
};
const fonte = { formato: 'plano-canone@1', base: '5.93.0', namespace: 'CC-', pedido: 'mensagem do dono, 2026-12-28 07:27 (America/Sao_Paulo)', fases, franquias: FRANQUIAS.map(([id, nome, obras, n, obs]) => ({ id, nome, obras, personagensMinimos: n, observacao: obs || null })), tarefas };
writeFileSync(RAIZ + 'docs/desenvolvimento/fontes/Grafo-Canone-Luta.json', JSON.stringify(fonte, null, 1));
console.log(JSON.stringify({ tarefas: tarefas.length, franquias: FRANQUIAS.length }));
