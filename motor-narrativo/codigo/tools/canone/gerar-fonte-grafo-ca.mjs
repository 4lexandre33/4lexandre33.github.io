// Gera docs/desenvolvimento/fontes/Grafo-Canone-Animes.json: o programa CA (base canônica de animes, gatilhos em níveis, cadeia causal).
// Fonte do pedido: mensagem do dono em 2026-12-26 19:44 (America/Sao_Paulo). Rodar de novo só reescreve a fonte; o estado das tarefas mora no grafo.
import { writeFileSync } from 'node:fs';
const RAIZ = new URL('../../', import.meta.url).pathname;
export const FRANQUIAS = [
  // [id, nome, obras/continuidades, personagens mínimos no núcleo, observação]
  ['jujutsu-kaisen', 'Jujutsu Kaisen', 'mangá (principal), anime, filme 0', 40, 'universo do piloto (Gojo); acrescentada porque o piloto depende dela'],
  ['dragon-ball', 'Dragon Ball', 'Dragon Ball, Z, Super (mangá e anime), GT (não canônico), filmes', 50, ''],
  ['naruto', 'Naruto e Boruto', 'Naruto (mangá principal), Shippuden (anime), Boruto: Naruto Next Generations e Two Blue Vortex, novels Hiden e Shinden', 60, 'Boruto é a mesma linha do tempo'],
  ['bleach', 'Bleach', 'mangá, anime, Thousand-Year Blood War, novels Can\'t Fear Your Own World', 50, ''],
  ['demon-slayer', 'Demon Slayer (Kimetsu no Yaiba)', 'mangá, anime, filmes', 35, ''],
  ['my-hero-academia', 'My Hero Academia (Boku no Hero Academia)', 'mangá, anime, Vigilantes, filmes', 50, ''],
  ['nanatsu-no-taizai', 'The Seven Deadly Sins (Nanatsu no Taizai)', 'mangá, anime, Four Knights of the Apocalypse', 35, 'Four Knights é continuação'],
  ['one-piece', 'One Piece', 'mangá, anime (fillers marcados), filmes, SBS e databooks', 60, ''],
  ['sekirei', 'Sekirei', 'mangá, anime', 25, 'conteúdo adulto: só fatos de enredo, nada explícito'],
  ['evangelion', 'Neon Genesis Evangelion', 'série de TV, End of Evangelion, mangá, Rebuild (continuidade divergente)', 25, ''],
  ['pokemon', 'Pokémon', 'jogos principais (gerações I a IX e enredo de cada um), anime (Ash e Horizons), mangá Adventures (continuidade à parte)', 50, 'jogos e anime são continuidades separadas'],
  ['digimon', 'Digimon', 'Adventure, 02, Tamers, Frontier, Savers, Xros Wars, Appmon, Adventure 2020, Ghost Game, Tri e Last Evolution, jogos', 40, 'várias continuidades'],
  ['yu-gi-oh', 'Yu-Gi-Oh!', 'mangá original, Duel Monsters, GX, 5D\'s, ZEXAL, ARC-V, VRAINS, SEVENS, Go Rush', 40, 'várias séries'],
  ['zatch-bell', 'Zatch Bell! (Konjiki no Gash!!)', 'mangá, anime, Gash 2', 35, ''],
  ['code-geass', 'Code Geass', 'R1, R2, filmes (Re;surrection), Akito', 30, ''],
  ['berserk', 'Berserk', 'mangá (principal), animes e filmes', 30, 'violência gráfica: só fatos de enredo'],
  ['basilisk', 'Basilisk', 'mangá e anime (Kōga Ninpō Chō), Ōka Ninpō Chō', 25, ''],
  ['hells-paradise', 'Hell\'s Paradise (Jigokuraku)', 'mangá, anime', 25, ''],
  ['hunter-x-hunter', 'Hunter x Hunter', 'mangá, anime 1999 e 2011', 45, ''],
  ['toriko', 'Toriko', 'mangá, anime', 30, 'cruzamentos oficiais com One Piece e Dragon Ball'],
  ['prison-school', 'Prison School', 'mangá, anime', 16, 'conteúdo adulto: só fatos de enredo; mínimo revisto de 20 para 16 porque o elenco completo da AniBase e da Wikipedia tem 16 nomes'],
  ['rosario-vampire', 'Rosario + Vampire', 'mangá (temporadas I e II), anime', 25, 'conteúdo adulto: só fatos de enredo'],
  ['negima', 'Mahou Sensei Negima! e UQ Holder!', 'Negima (mangá, animes), UQ Holder! (continuação)', 40, 'personagens menores de idade: nenhum conteúdo sexualizado'],
  ['lord-of-mysteries', 'Lord of Mysteries', 'romance (volume 1 a 8), donghua, Circle of Inevitability (continuação)', 40, ''],
  ['sakamoto-days', 'Sakamoto Days', 'mangá, anime', 30, ''],
  ['mirai-nikki', 'Mirai Nikki (Future Diary)', 'mangá, anime, Redial', 20, ''],
  ['spy-x-family', 'Spy x Family', 'mangá, anime, filme', 20, ''],
  ['black-clover', 'Black Clover', 'mangá, anime, filme', 40, ''],
  ['yu-yu-hakusho', 'Yu Yu Hakusho', 'mangá, anime', 30, ''],
  ['jojo', 'JoJo\'s Bizarre Adventure', 'partes 1 a 9 (Phantom Blood a The JOJOLands), animes', 50, 'partes 7 em diante em outro universo'],
  ['highschool-of-the-dead', 'Highschool of the Dead', 'mangá, anime', 20, 'conteúdo adulto e violência: só fatos de enredo'],
  ['cardcaptor-sakura', 'Cardcaptor Sakura', 'mangá, anime, Clear Card', 25, 'pontes oficiais com o multiverso CLAMP (Tsubasa, xxxHolic)'],
  ['inuyasha', 'InuYasha', 'mangá, anime, The Final Act, Yashahime (continuação do anime)', 35, ''],
  ['rurouni-kenshin', 'Rurouni Kenshin (Samurai X)', 'mangá, anime 1996 e 2023, Hokkaido-hen', 30, ''],
  ['akame-ga-kill', 'Akame ga Kill!', 'mangá, Zero (prólogo), anime (final divergente)', 30, ''],
  ['overlord', 'Overlord', 'romance (light novel), anime', 40, ''],
  ['magi', 'Magi (The Labyrinth of Magic e Adventure of Sinbad)', 'Magi (mangá, anime), Adventure of Sinbad (prequela)', 35, 'mesmo universo; Sinbad é a prequela'],
  ['astra-lost-in-space', 'Astra Lost in Space', 'mangá, anime', 15, ''],
  ['chobits', 'Chobits', 'mangá, anime', 15, 'pontes oficiais com o multiverso CLAMP'],
  ['fullmetal-alchemist', 'Fullmetal Alchemist', 'mangá e Brotherhood (principal), anime 2003 (continuidade divergente)', 35, ''],
];
const tarefas = []; const T = (id, fase, prioridade, dependencias, tarefa, aceite) => tarefas.push({ id, fase, prioridade, dependencias, tarefa, aceite });
// A · cadeia causal
T('A01', 'A', 'P0', [], 'Analisar a cadeia gatilho → motivo → objetivo → ação → conflito → desfecho → resultado → consequência contra a teoria narrativa e o motor', 'ANALISE_CADEIA_CAUSAL.md diz o que fica, o que entra, o que muda e o que sai, com o módulo do motor de cada etapa');
T('A02', 'A', 'P0', ['A01'], 'Esquema e validador da cadeia narrativa (etapas, ordem parcial, conflito antes da ação, laço consequência → gatilho, reação)', 'cadeia válida aceita; cadeia sem raiz, com ciclo ou com etapa fora de ordem recusada com o motivo');
T('A03', 'A', 'P0', ['A02'], 'Explicar qualquer evento do diário pela cadeia completa, usando os módulos que já existem', 'um evento real do piloto devolve a cadeia do gatilho às consequências; os textos de controle não mudam');
// B · gatilhos em níveis
T('B01', 'B', 'P0', ['A01'], 'Modelo dos níveis de gatilho G0 (primitivo) a G5 (instância na obra), com vários pais e sem ciclos', 'pai sempre de nível menor, sem ciclo, todo gatilho de nível 1 a 4 chega a um G0');
T('B02', 'B', 'P0', ['B01'], 'Catálogo G0: gatilhos primitivos universais com avaliações, motivos, objetivos, conflitos, desfechos e consequências típicas', 'pelo menos 16 primitivos, cada um com todos os campos');
T('B03', 'B', 'P0', ['B02'], 'Catálogo G1: situações arquetípicas que valem em qualquer história', 'pelo menos 150 gatilhos ligados a G0');
T('B04', 'B', 'P0', ['B03'], 'Catálogo G2: gêneros e tropos (transmigração, reencarnação, isekai, inserção, batalha, torneio, mecha, horror de sobrevivência, jogo mortal, monstros parceiros, duelo de cartas, espionagem, romance)', 'pelo menos 120 gatilhos ligados a G1');
T('B05', 'B', 'P0', ['B04'], 'Operações: generalizar, concretizar pelo universo, transpor para outro universo (crossover) e sugerir pelo estado', 'um gatilho G4 de uma franquia vira um G3 ou G4 compatível de outra; nada incompatível é sugerido');
T('B06', 'B', 'P1', ['A03', 'B05'], 'Gerador aceita gatilho do catálogo e o diário registra o nível', 'opção desligada: textos de controle idênticos; ligada: todo evento motivado tem gatilho com nível');
// C · base canônica
T('C01', 'C', 'P0', ['A02', 'B01'], 'Formato da base canônica por franquia (manifesto, continuidades, canonicidade, módulos) com validador, integridade referencial e fonte por afirmação', 'franquia de exemplo válida; referência quebrada, afirmação sem fonte ou continuidade desconhecida recusadas');
T('C02', 'C', 'P0', ['C01'], 'Ferramentas de ingestão com registro de fonte e normalização de nomes (pt-BR e original)', 'ingestão de um conjunto real gera fichas válidas com fonte; repetir não duplica');
T('C03', 'C', 'P0', ['C01'], 'Cobertura medida por franquia nos níveis A (núcleo), B (aprofundado) e C (exaustivo)', 'COBERTURA_CANONE.md gerado pelos dados, com lacunas listadas');
T('C04', 'C', 'P0', ['C01'], 'Compilar base canônica em pacote jogável (formato 2) por continuidade e ponto de corte', 'pacote compilado passa no validador de pacotes e gera um capítulo');
T('C05', 'C', 'P0', ['C01'], 'Consulta do estado do mundo num ponto da linha do tempo (quem vive, onde, com que poder e afiliação)', 'perguntas sobre dois pontos diferentes dão respostas diferentes e certas');
T('C06', 'C', 'P1', ['C04'], 'Modos de entrada: transmigração, reencarnação, inserção, troca de corpo, invocação e regressão', 'cada modo muda o pacote compilado como o esquema diz');
T('C07', 'C', 'P0', ['C01'], 'Eras e "início dos tempos": da origem do universo ao epílogo mais recente, com âncoras relativas', 'toda franquia pode ordenar a cosmologia antes da obra e depois dela');
// D · núcleo por franquia
const dD = ['C01', 'C02', 'C03', 'C07', 'B04'];
FRANQUIAS.forEach(([id, nome, obras, n], i) => T('D' + String(i + 1).padStart(2, '0'), 'D', 'P1', dD, `Núcleo canônico de ${nome} (${obras})`, `cosmologia e origem; linha do tempo do ponto mais antigo ao mais recente com todos os arcos; pelo menos ${n} personagens com afiliação, poderes e estado por arco; sistema de poder; lugares e organizações; gatilhos G3/G4 ligados a G2/G1; pontos de entrada; fonte em toda afirmação`));
// E · aprofundamento por franquia
FRANQUIAS.forEach(([id, nome], i) => { const k = String(i + 1).padStart(2, '0'); T('E' + k, 'E', 'P2', ['D' + k], `Aprofundar ${nome}: personagens nomeados, eventos por arco, continuidades secundárias e glossário`, 'cobertura de nível B: elenco nomeado das fontes, eventos por arco com causas e consequências, continuidades secundárias marcadas'); });
// F · catálogos exaustivos
const pos = (id) => 'D' + String(FRANQUIAS.findIndex((f) => f[0] === id) + 1).padStart(2, '0');
T('F01', 'F', 'P2', [pos('pokemon')], 'Pokémon: todas as espécies e formas (tipos, geração, evoluções, região) e o enredo de cada jogo principal', 'número de espécies igual ao da fonte; cada jogo principal com região, vilões e enredo');
T('F02', 'F', 'P2', ['F01'], 'Pokémon: golpes, habilidades, tabela de tipos e itens-chave', 'tabela de tipos completa; golpes e habilidades contados contra a fonte');
T('F03', 'F', 'P2', [pos('digimon')], 'Digimon: espécies, níveis de evolução e atributos do elenco das séries', 'parceiros e evoluções de todas as séries; espécies com nível e atributo');
T('F04', 'F', 'P2', [pos('one-piece'), pos('jojo'), pos('bleach'), pos('my-hero-academia'), pos('naruto'), pos('hunter-x-hunter'), pos('black-clover'), pos('demon-slayer')], 'Catálogos de poderes: frutas do diabo, Stands, zanpakutō, individualidades, técnicas e kekkei genkai, Nen, grimórios, respirações', 'cada catálogo com os poderes nomeados da obra principal, dono e regra');
T('F05', 'F', 'P2', [pos('yu-gi-oh')], 'Yu-Gi-Oh!: cartas e arquétipos usados pelos personagens e as regras de duelo de cada era', 'baralho principal de cada protagonista e rival; regras por série');
T('F06', 'F', 'P2', [pos('lord-of-mysteries')], 'Lord of Mysteries: os 22 caminhos e suas sequências, artefatos selados e divindades', '22 caminhos com sequências 9 a 0');
T('F07', 'F', 'P2', ['E01'], 'Glossário pt-BR e original de todas as franquias (nomes oficiais no Brasil quando existirem)', 'todo termo com forma original e forma em português, e a fonte');
T('F08', 'F', 'P2', ['C07', ...FRANQUIAS.map((_, i) => 'D' + String(i + 1).padStart(2, '0'))], 'Índice das cosmologias: do início dos tempos de cada franquia lado a lado', 'índice gerado pelos dados de todas as franquias');
// G · crossover e geração
const todosD = FRANQUIAS.map((_, i) => 'D' + String(i + 1).padStart(2, '0'));
T('G01', 'G', 'P1', todosD, 'Matriz de compatibilidade dos sistemas de poder entre as franquias e regras de conversão padrão', 'todo par de franquias tem compatibilidade e regra (converter, enfraquecer ou proibir) com motivo');
T('G02', 'G', 'P1', ['G01', 'C04', 'C06', 'B05'], 'Compilar crossover de duas ou mais franquias (ponto de corte em cada, relógios, conversões e pontes canônicas)', 'crossover compilado passa no validador e gera capítulos');
T('G03', 'G', 'P1', ['C04', 'C06', ...todosD], 'Gerar um capítulo de transmigração ou reencarnação em cada franquia', 'todas as franquias geram sem erro, respeitando os marcos do ponto de corte');
T('G04', 'G', 'P1', ['G02', 'G03'], 'Demonstração: um viajante atravessa três franquias com continuidade', 'obra de demonstração com memória, inventário e poderes convertidos entre os três mundos');
T('G05', 'G', 'P1', ['B06', 'G03'], 'Gatilhos de nível G3/G4 das franquias movendo os personagens no gerador', 'nas obras geradas, eventos canônicos aparecem com o gatilho e a cadeia completa');
// H · verificação e entrega
const todosE = FRANQUIAS.map((_, i) => 'E' + String(i + 1).padStart(2, '0'));
T('H01', 'H', 'P0', [...todosE, 'F01', 'F02', 'F03', 'F04', 'F05', 'F06'], 'Auditoria de amostra das afirmações contra as fontes citadas, feita por um revisor separado', 'amostra de cada franquia conferida; erros corrigidos e taxa registrada');
T('H02', 'H', 'P0', todosE, 'Consistência temporal e de estado (ninguém age depois de morto, idades possíveis, afiliações sem sobreposição)', 'verificador sem contradição em todas as franquias');
T('H03', 'H', 'P0', ['C03', ...todosE, 'F07', 'F08'], 'Relatório final de cobertura por franquia e nível, com as lacunas', 'relatório gerado pelos dados, sem número escrito à mão');
T('H04', 'H', 'P1', ['G04', 'H03'], 'Manual do autor para a base canônica (franquia, continuidade, ponto de corte, modo de entrada, crossover)', 'manual com exemplo que roda');
T('H05', 'H', 'P0', ['H01', 'H02', 'H03', 'H04', 'G05'], 'Encerrar o programa CA: IDs, dependências e evidências reconciliados, nenhuma afirmação sem fonte', 'teste de encerramento passa');
const fases = {
  A: { titulo: 'Cadeia causal narrativa', prioridade: 'P0', areas: 'cadeia-narrativa.js, motivos.js, fontes.js, objetivos.js, causal.js, porques.js, docs/desenvolvimento' },
  B: { titulo: 'Gatilhos em níveis', prioridade: 'P0', areas: 'gatilhos.js, canone/gatilhos, fontes.js' },
  C: { titulo: 'Base canônica: formato, ingestão e consultas', prioridade: 'P0', areas: 'canone-base.js, canone/, tools/canone' },
  D: { titulo: 'Franquias: núcleo canônico', prioridade: 'P1', areas: 'canone/' },
  E: { titulo: 'Franquias: aprofundamento', prioridade: 'P2', areas: 'canone/' },
  F: { titulo: 'Catálogos exaustivos', prioridade: 'P2', areas: 'canone/' },
  G: { titulo: 'Crossover e geração', prioridade: 'P1', areas: 'canone-compilar.js, multiverso.js, conversao-universos.js, viagem-mundos.js' },
  H: { titulo: 'Verificação e entrega', prioridade: 'P0', areas: 'tools/canone, docs' },
};
const fonte = { formato: 'plano-canone@1', base: '5.77.0', namespace: 'CA-', pedido: 'mensagem do dono, 2026-12-26 19:44 (America/Sao_Paulo)', fases, franquias: FRANQUIAS.map(([id, nome, obras, n, obs]) => ({ id, nome, obras, personagensMinimos: n, observacao: obs || null })), tarefas };
writeFileSync(RAIZ + 'docs/desenvolvimento/fontes/Grafo-Canone-Animes.json', JSON.stringify(fonte, null, 1));
console.log(JSON.stringify({ tarefas: tarefas.length, franquias: FRANQUIAS.length }));
