// Gera docs/desenvolvimento/fontes/Grafo-Canone-Expansao.json: o programa CB (expansão da base canônica para quadrinhos, livros,
// filmes, tokusatsu e jogos, e as regras do mundo de todo universo). Fonte do pedido: mensagem do dono em 2026-12-27 14:23
// (America/Sao_Paulo), com as respostas de escopo (Guilty Gear; Rosario + Vampire; Marvel e DC no universo principal, filmes,
// animações e mangás; Kamen Rider com todas as séries). Rodar de novo só reescreve a fonte; o estado das tarefas mora no grafo.
import { writeFileSync } from 'node:fs';
const RAIZ = new URL('../../', import.meta.url).pathname;
const KR = [
  // séries de TV de Kamen Rider, em ordem: [id curto, nome, ano, observação]
  ['1971', 'Kamen Rider (1971)', 1971, 'o mangá original de Ishinomori e Shin Kamen Rider (2023) entram como continuidades'],
  ['v3', 'Kamen Rider V3', 1973, ''], ['x', 'Kamen Rider X', 1974, ''], ['amazon', 'Kamen Rider Amazon', 1974, 'Kamen Rider Amazons (2016) como continuidade própria'],
  ['stronger', 'Kamen Rider Stronger', 1975, ''], ['skyrider', 'Kamen Rider (Skyrider)', 1979, ''], ['super-1', 'Kamen Rider Super-1', 1980, 'ZX (especial de 1984) fica na ponte da era Showa'],
  ['black', 'Kamen Rider Black', 1987, 'Kamen Rider Black Sun (2022) como continuidade própria'], ['black-rx', 'Kamen Rider Black RX', 1988, ''],
  ['kuuga', 'Kamen Rider Kuuga', 2000, ''], ['agito', 'Kamen Rider Agito', 2001, 'o filme de 2026 entra como continuação'], ['ryuki', 'Kamen Rider Ryuki', 2002, 'Kamen Rider: Dragon Knight (EUA) como continuidade própria'],
  ['555', 'Kamen Rider 555 (Faiz)', 2003, ''], ['blade', 'Kamen Rider Blade', 2004, ''], ['hibiki', 'Kamen Rider Hibiki', 2005, ''], ['kabuto', 'Kamen Rider Kabuto', 2006, ''],
  ['den-o', 'Kamen Rider Den-O', 2007, ''], ['kiva', 'Kamen Rider Kiva', 2008, ''], ['decade', 'Kamen Rider Decade', 2009, 'ponte oficial entre os mundos das séries Heisei'],
  ['w', 'Kamen Rider W', 2009, 'Fūto PI (mangá e anime) como continuação'], ['ooo', 'Kamen Rider OOO', 2010, ''], ['fourze', 'Kamen Rider Fourze', 2011, ''], ['wizard', 'Kamen Rider Wizard', 2012, ''],
  ['gaim', 'Kamen Rider Gaim', 2013, ''], ['drive', 'Kamen Rider Drive', 2014, ''], ['ghost', 'Kamen Rider Ghost', 2015, ''], ['ex-aid', 'Kamen Rider Ex-Aid', 2016, ''],
  ['build', 'Kamen Rider Build', 2017, ''], ['zi-o', 'Kamen Rider Zi-O', 2018, 'ponte oficial com as séries Heisei'], ['zero-one', 'Kamen Rider Zero-One', 2019, ''],
  ['saber', 'Kamen Rider Saber', 2020, ''], ['revice', 'Kamen Rider Revice', 2021, ''], ['geats', 'Kamen Rider Geats', 2022, ''], ['gotchard', 'Kamen Rider Gotchard', 2023, ''],
  ['gavv', 'Kamen Rider Gavv', 2024, ''], ['zeztz', 'Kamen Rider Zeztz', 2025, ''], ['my-th', 'Kamen Rider MY-TH', 2026, 'em exibição desde setembro de 2026: o que ainda não foi ao ar não entra'],
];
export const FRANQUIAS = [
  // [id, nome, obras/continuidades, personagens mínimos no núcleo, observação]
  ['cowboy-bebop', 'Cowboy Bebop', 'anime (principal), filme Knockin\' on Heaven\'s Door, dois mangás, série live-action da Netflix', 20, ''],
  ['blade-and-soul', 'Blade & Soul', 'jogo MMORPG (principal), anime de 2014, Blade & Soul Revolution e quadrinhos', 20, 'o anime tem enredo próprio'],
  ['mushoku-tensei', 'Mushoku Tensei', 'web novel e light novel (principal), mangá, anime', 40, 'há conteúdo adulto: só fatos de enredo'],
  ['guilty-gear', 'Guilty Gear', 'jogos de luta (principal, de Guilty Gear a Strive), anime Strive: Dual Rulers, romances e dramas', 30, ''],
  ['harry-potter', 'Harry Potter', 'os sete livros (principal), os oito filmes, Animais Fantásticos e A Criança Amaldiçoada', 60, 'não existe anime de Harry Potter; os filmes e Animais Fantásticos entram como continuidades'],
  ['matrix', 'Matrix', 'os quatro filmes (principal), Animatrix, jogos (Enter the Matrix, The Matrix Online, Path of Neo) e quadrinhos', 25, ''],
  ['marvel', 'Marvel (quadrinhos)', 'Terra-616 (principal), Ultimate (Terra-1610 e Terra-6160) e outras Terras', 80, 'multiverso: cada Terra é uma continuidade'],
  ['marvel-filmes', 'Marvel nos filmes (MCU e outros)', 'MCU (Terra-199999, filmes e séries, fases e sagas), X-Men da Fox, Homem-Aranha da Sony', 60, ''],
  ['marvel-animacao', 'Marvel em animação', 'X-Men: The Animated Series e X-Men \'97, Spider-Man (1994), The Spectacular Spider-Man, Avengers: Earth\'s Mightiest Heroes, filmes animados', 40, 'cada série é uma continuidade'],
  ['marvel-manga', 'Marvel em mangá', 'Spider-Man (mangá de Ikegami), X-Men (mangá), Marvel Anime e outras versões em mangá', 15, ''],
  ['dc', 'DC (quadrinhos)', 'Terra principal (Nova Terra, Novos 52, Renascimento e Infinite Frontier), Crises e Terras do multiverso', 80, 'reboots marcados como continuidades'],
  ['dc-filmes', 'DC nos filmes (DCEU, DCU e outros)', 'DCEU (2013–2023), DCU (desde 2025), trilogia Batman de Nolan e outros filmes', 50, ''],
  ['dc-animacao', 'DC em animação', 'DCAU (Batman: TAS, Superman: TAS, Liga da Justiça), Young Justice, Teen Titans, DCAMU e outras', 40, 'cada série é uma continuidade'],
  ['dc-manga', 'DC em mangá', 'Batman: Justice Buster, Batman Ninja, Superman vs. Meshi, Batman e a Liga da Justiça (mangá) e outros', 15, ''],
  ...KR.map(([k, nome, ano, obs]) => [`kamen-rider-${k}`, nome, `série de TV de ${ano} (principal), filmes, especiais e mangás`, 15, obs]),
  ['kamen-rider-tojima', 'Tojima Tanzaburo Wants to Be a Kamen Rider', 'mangá (principal) e anime (2025–2026)', 15, 'obra sobre um fã que quer ser Kamen Rider, com Riders da era Showa'],
];
const nKR = (k) => 'kamen-rider-' + k;
const tarefas = []; const T = (id, fase, prioridade, dependencias, tarefa, aceite) => tarefas.push({ id, fase, prioridade, dependencias, tarefa, aceite });
const pos = (id, f = 'D') => f + String(FRANQUIAS.findIndex((x) => x[0] === id) + 1).padStart(2, '0');
// A · regras do mundo e formato para outras mídias
T('A01', 'A', 'P0', [], 'Modelo das regras do mundo: o sobrenatural existe? de onde vem o poder, como se obtém, custo, limites, quem pode usar, herança, tecnologia, morte e pós-vida, tempo e dimensões, divindades, espécies', 'questionário fixo no formato, validador recusa regra sem fonte ou pergunta sem resposta, nível R na cobertura');
T('A02', 'A', 'P0', ['A01'], 'Tipos de obra e continuidades para quadrinhos (Terras, reboots e crises), séries live-action e tokusatsu, livros, peças e jogos', 'franquia de quadrinhos com duas Terras e um reboot validada; tipo de obra desconhecido recusado');
T('A03', 'A', 'P0', ['A02'], 'Grupos de franquias (multisséries como Kamen Rider, Marvel e DC) com pontes canônicas entre os membros', 'grupo com pontes válidas; ponte para franquia inexistente recusada; crossover usa a ponte');
// R · regras do mundo nas 40 franquias do programa CA
const CA40 = ['jujutsu-kaisen', 'dragon-ball', 'naruto', 'bleach', 'demon-slayer', 'my-hero-academia', 'nanatsu-no-taizai', 'one-piece', 'sekirei', 'evangelion', 'pokemon', 'digimon', 'yu-gi-oh', 'zatch-bell', 'code-geass', 'berserk', 'basilisk', 'hells-paradise', 'hunter-x-hunter', 'toriko', 'prison-school', 'rosario-vampire', 'negima', 'lord-of-mysteries', 'sakamoto-days', 'mirai-nikki', 'spy-x-family', 'black-clover', 'yu-yu-hakusho', 'jojo', 'highschool-of-the-dead', 'cardcaptor-sakura', 'inuyasha', 'rurouni-kenshin', 'akame-ga-kill', 'overlord', 'magi', 'astra-lost-in-space', 'chobits', 'fullmetal-alchemist'];
CA40.forEach((id, i) => T('R' + String(i + 1).padStart(2, '0'), 'R', 'P1', ['A01'], `Regras do mundo de ${id}`, 'questionário das regras do mundo completo, cada resposta com fonte, nível R na cobertura'));
// D · núcleo das franquias novas
FRANQUIAS.forEach(([id, nome, obras, n], i) => T('D' + String(i + 1).padStart(2, '0'), 'D', 'P1', ['A01', 'A02', ...(id.startsWith('kamen-rider') || /^(marvel|dc)/.test(id) ? ['A03'] : [])], `Núcleo canônico de ${nome} (${obras})`, `cosmologia e origem; linha do tempo com todos os arcos; pelo menos ${n} personagens com afiliação, poderes e estado por arco; regras do mundo completas; lugares, organizações, glossário, gatilhos G3/G4 e modos de entrada, tudo com fonte; nível A completo`));
// E · aprofundamento das franquias novas
FRANQUIAS.forEach(([id, nome], i) => { const k = String(i + 1).padStart(2, '0'); T('E' + k, 'E', 'P2', ['D' + k], `Aprofundar ${nome}: personagens nomeados, eventos por arco, continuidades secundárias e glossário`, 'cobertura de nível B: elenco nomeado das fontes, eventos por arco com causas e consequências, continuidades secundárias marcadas'); });
// F · catálogos e aprofundamentos pedidos
T('F01', 'F', 'P1', ['A01'], 'One Piece: linha do tempo datada da Library of Ohara (thelibraryofohara.com), do passado remoto ao presente, conferida com as outras fontes', 'eventos datados com o ano relativo; divergências com as outras fontes marcadas como incertas');
T('F02', 'F', 'P1', ['A01'], 'Rosario + Vampire: o mangá inteiro (Temporadas I e II), com elenco, eventos e glossário do mangá separados do anime', 'eventos do mangá nas duas temporadas; o anime continua divergente e marcado');
T('F03', 'F', 'P1', ['A02', ...FRANQUIAS.map((_, i) => 'D' + String(i + 1).padStart(2, '0'))], 'Mangá em toda franquia: toda adaptação ou obra em mangá registrada como continuidade, com eventos próprios ou sem divergência registrada', 'nenhuma franquia com mangá conhecido sem a continuidade do mangá, com fonte');
T('F04', 'F', 'P2', [pos('marvel'), pos('dc')], 'Marvel e DC: eras editoriais, grandes eventos e as Terras do multiverso', 'cada era e cada grande evento com ano e fonte; Terras com a continuidade de cada uma');
T('F05', 'F', 'P2', [pos('marvel-filmes'), pos('dc-filmes')], 'Filmes de Marvel e DC: cada filme e série com o lugar na linha do tempo (fases, sagas, universos)', 'todos os filmes e séries listados na fonte, com ordem e continuidade');
T('F06', 'F', 'P2', KR.map(([k]) => pos(nKR(k))), 'Kamen Rider: catálogo de Riders de todas as séries (usuário, dispositivo de transformação, formas principais)', 'cada série com os Riders principais e os dispositivos, com fonte');
T('F07', 'F', 'P2', [pos('harry-potter')], 'Harry Potter: feitiços, criaturas, objetos mágicos, Casas e as regras da magia', 'catálogos com fonte; regras da magia ligadas às regras do mundo');
T('F08', 'F', 'P2', [pos('mushoku-tensei')], 'Mushoku Tensei: sistema de magia (níveis, escolas, encantamentos), estilos de espada e raças', 'níveis e escolas completos pela fonte');
T('F09', 'F', 'P2', [pos('guilty-gear')], 'Guilty Gear: linha do tempo dos jogos (Cruzada, Gears, Magia) e o elenco jogável de cada jogo', 'cada jogo principal com enredo e elenco, com fonte');
T('F10', 'F', 'P2', [pos('matrix')], 'Matrix: regras da simulação, versões da Matrix e ciclos do Escolhido, e as obras derivadas na ordem', 'regras e ciclos com fonte; Animatrix e jogos na linha do tempo');
T('F11', 'F', 'P2', [pos('blade-and-soul'), pos('cowboy-bebop')], 'Blade & Soul (escolas marciais, classes e raças) e Cowboy Bebop (sistema solar colonizado, Gates, sindicatos)', 'catálogos com fonte, ligados às regras do mundo');
// G · crossover e geração
const todosD = FRANQUIAS.map((_, i) => 'D' + String(i + 1).padStart(2, '0'));
T('G01', 'G', 'P1', [...todosD, ...CA40.map((_, i) => 'R' + String(i + 1).padStart(2, '0'))], 'Matriz de compatibilidade ampliada às franquias novas, a partir das regras do mundo (magia, tecnologia, tokusatsu, quadrinhos)', 'todo par de franquias tem regra (converter, enfraquecer ou proibir) com motivo tirado das regras do mundo');
T('G02', 'G', 'P1', todosD, 'Gerar um capítulo de transmigração ou reencarnação em cada franquia nova', 'todas as franquias novas geram sem erro, respeitando os marcos do ponto de corte');
T('G03', 'G', 'P1', ['G01', 'G02', 'A03'], 'Demonstração: um viajante atravessa Harry Potter, Matrix e Kamen Rider, com memória, inventário e poderes convertidos pelas regras do mundo', 'obra de demonstração gerada com as conversões explicadas');
// H · verificação e entrega
const todosE = FRANQUIAS.map((_, i) => 'E' + String(i + 1).padStart(2, '0')); const todosR = CA40.map((_, i) => 'R' + String(i + 1).padStart(2, '0'));
T('H01', 'H', 'P0', [...todosE, ...todosR, 'F01', 'F02', 'F03'], 'Auditoria de amostra (franquias novas e regras do mundo) contra as fontes citadas, por revisores separados', 'amostra de cada franquia nova e das regras do mundo conferida; erros corrigidos e taxa registrada');
T('H02', 'H', 'P0', todosE, 'Consistência temporal e de estado em todas as franquias (novas e antigas)', 'verificador sem contradição em todas as franquias');
T('H03', 'H', 'P0', [...todosE, ...todosR, 'F01', 'F02', 'F03', 'F04', 'F05', 'F06', 'F07', 'F08', 'F09', 'F10', 'F11'], 'Relatório final de cobertura (níveis A, B, C e R) de todas as franquias, com as lacunas', 'relatório gerado pelos dados, sem número escrito à mão');
T('H04', 'H', 'P1', ['G03', 'H03'], 'Manual do autor atualizado: regras do mundo, grupos de franquias, quadrinhos, tokusatsu e livros', 'manual com exemplo que roda em uma franquia nova');
T('H05', 'H', 'P0', ['H01', 'H02', 'H03', 'H04'], 'Encerrar o programa CB: IDs, dependências e evidências reconciliados, nenhuma afirmação sem fonte', 'teste de encerramento passa');
const fases = {
  A: { titulo: 'Regras do mundo e formato para outras mídias', prioridade: 'P0', areas: 'canone-base.js, canone/, tools/canone' },
  R: { titulo: 'Regras do mundo nas franquias existentes', prioridade: 'P1', areas: 'canone/' },
  D: { titulo: 'Franquias novas: núcleo canônico', prioridade: 'P1', areas: 'canone/' },
  E: { titulo: 'Franquias novas: aprofundamento', prioridade: 'P2', areas: 'canone/' },
  F: { titulo: 'Catálogos e aprofundamentos pedidos', prioridade: 'P1', areas: 'canone/' },
  G: { titulo: 'Crossover e geração com as franquias novas', prioridade: 'P1', areas: 'canone-compilar.js, canone-crossover.js, canone/crossover' },
  H: { titulo: 'Verificação e entrega', prioridade: 'P0', areas: 'tools/canone, docs' },
};
const fonte = { formato: 'plano-canone@1', base: '5.89.0', namespace: 'CB-', pedido: 'mensagem do dono, 2026-12-27 14:23 (America/Sao_Paulo), com respostas de escopo', fases, franquias: FRANQUIAS.map(([id, nome, obras, n, obs]) => ({ id, nome, obras, personagensMinimos: n, observacao: obs || null })), regrasEmFranquiasCA: CA40, tarefas };
writeFileSync(RAIZ + 'docs/desenvolvimento/fontes/Grafo-Canone-Expansao.json', JSON.stringify(fonte, null, 1));
console.log(JSON.stringify({ tarefas: tarefas.length, franquias: FRANQUIAS.length }));
