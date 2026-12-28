// Gera docs/desenvolvimento/fontes/Grafo-Canone-Lista38.json: o programa CD (lista de 38 animes do dono).
// Fonte do pedido: mensagem do dono em 2026-12-28 14:00 (America/Sao_Paulo): "faça o mesmo com esses animes abaixo, verifiqeu se quais ainda
// não foram trabalhados, etc, faça grafo de tarefas completo e aplique" + lista de 38 títulos. 24 já estavam na base (Boku no Hero = my-hero-academia);
// as 14 que faltam entram como franquias novas; as 24 existentes passam por revisão de mídias, fontes e regras do mundo.
// Rodar de novo só reescreve a fonte; o estado das tarefas mora no grafo.
import { writeFileSync } from 'node:fs';
const RAIZ = new URL('../../', import.meta.url).pathname;
export const EXISTENTES = ['prison-school', 'chobits', 'kenichi', 'pokemon', 'sekirei', 'spy-x-family', 'hells-paradise', 'cowboy-bebop', 'rosario-vampire', 'hunter-x-hunter', 'akame-ga-kill', 'fullmetal-alchemist', 'my-hero-academia', 'code-geass', 'mushoku-tensei', 'jujutsu-kaisen', 'magi', 'one-piece', 'evangelion', 'naruto', 'black-clover', 'nanatsu-no-taizai', 'bleach', 'dragon-ball'];
export const FRANQUIAS = [
  ['to-love-ru', 'To Love-Ru', 'mangá (To Love-Ru e To Love-Ru Darkness) como continuidade principal, animes e OVAs; conteúdo ecchi com estudantes: só fatos de enredo', 30, 'nada sexualizado'],
  ['black-lagoon', 'Black Lagoon', 'mangá de Rei Hiroe (principal), anime de 2006, The Second Barrage e Roberta\'s Blood Trail', 30, null],
  ['black-cat', 'Black Cat', 'mangá de Kentaro Yabuki (principal) e anime de 2005, que diverge', 30, null],
  ['dance-in-the-vampire-bund', 'Dance in the Vampire Bund', 'mangá de Nozomu Tamaki (principal), anime de 2010 e continuações (Age of Scarlet Order, Secret Chronicles); só fatos de enredo', 25, 'nada sexualizado'],
  ['ghost-in-the-shell', 'Ghost in the Shell', 'mangá de Masamune Shirow (principal), filmes de Oshii, Stand Alone Complex, Arise, SAC_2045 e o filme live-action, cada um como continuidade', 30, 'continuidades separadas'],
  ['konosuba', 'KonoSuba', 'light novel de Natsume Akatsuki (principal), mangá, anime, filme Legend of Crimson e spin-offs', 30, null],
  ['noblesse', 'Noblesse', 'webtoon de Son Jeho e Lee Kwangsu (principal), anime de 2020 e ONAs', 30, null],
  ['danmachi', 'DanMachi', 'light novel de Fujino Ōmori (principal), Sword Oratoria e os animes', 40, null],
  ['tokyo-ghoul', 'Tokyo Ghoul', 'mangá de Sui Ishida (Tokyo Ghoul e :re, principal), anime com √A divergente e filmes live-action', 40, null],
  ['frieren', 'Frieren', 'mangá de Kanehito Yamada e Tsukasa Abe (principal) e anime', 30, null],
  ['fairy-tail', 'Fairy Tail', 'mangá de Hiro Mashima (principal), anime, filmes e 100 Years Quest', 50, null],
  ['freezing', 'Freezing', 'manhwa de Dall-Young Lim e Kwang-Hyun Kim (principal) e anime; só fatos de enredo', 25, 'nada sexualizado'],
  ['solo-leveling', 'Solo Leveling', 'web novel de Chugong (principal), webtoon, anime e Ragnarok', 30, null],
  ['one-punch-man', 'One Punch Man', 'webcomic de ONE e mangá de Yusuke Murata (principal) e anime', 50, null],
];
const tarefas = []; const T = (id, fase, prioridade, dependencias, tarefa, aceite) => tarefas.push({ id, fase, prioridade, dependencias, tarefa, aceite });
const k2 = (i) => String(i + 1).padStart(2, '0'); const pos = (id) => k2(FRANQUIAS.findIndex((x) => x[0] === id));
// A · triagem
T('A01', 'A', 'P0', [], 'Triagem da lista de 38: quais já estão na base, com que nível, e quais faltam (com os nomes equivalentes, como Boku no Hero = my-hero-academia)', 'relatório de triagem gerado pelos dados, cobrindo os 38 títulos sem faltar nenhum');
// D · núcleo
FRANQUIAS.forEach(([, nome, obras, n], i) => T('D' + k2(i), 'D', 'P1', ['A01'], `Núcleo canônico de ${nome} (${obras})`, `cosmologia e origem; linha do tempo com todos os arcos; pelo menos ${n} personagens com afiliação, poderes e estado por arco; regras do mundo completas; lugares, organizações, glossário, gatilhos G3/G4 e modos de entrada, tudo com fonte; nível A completo`));
// E · aprofundamento
FRANQUIAS.forEach(([, nome], i) => T('E' + k2(i), 'E', 'P2', ['D' + k2(i)], `Aprofundar ${nome}: personagens nomeados, eventos por arco, continuidades secundárias e glossário`, 'cobertura de nível B: elenco nomeado das fontes, eventos por arco com causas e consequências, continuidades secundárias marcadas'));
// M · revisão das existentes
EXISTENTES.forEach((id, i) => T('M' + k2(i), 'M', 'P2', ['A01'], `Revisar ${id}: todas as mídias (mangá, anime, filmes, novels, jogos) como continuidades, pelo menos três fontes e as 12 regras do mundo`, 'toda obra conhecida registrada como continuidade com eventos ou sem divergência registrada; três ou mais fontes; nível R'));
// F · catálogos
const todosD0 = FRANQUIAS.map((_, i) => 'D' + k2(i));
T('F01', 'F', 'P1', [...todosD0, ...EXISTENTES.map((_, i) => 'M' + k2(i))], 'Catálogo de mídias dos 38 títulos: cada obra (mangá, anime, filme, novel, jogo) com tipo, anos e continuidade', 'catálogo cobre os 38 títulos; nenhuma obra sem continuidade');
T('F02', 'F', 'P2', todosD0, 'Catálogo dos sistemas de poder das 14 franquias novas (níveis, ranques, tipos), ligado às regras do mundo', 'cada sistema com níveis ou tipos e fonte, ligado à regra fonte-do-poder');
// G · crossover e geração
const todosD = FRANQUIAS.map((_, i) => 'D' + k2(i)); const todosE = FRANQUIAS.map((_, i) => 'E' + k2(i));
T('G01', 'G', 'P1', todosD, 'Matriz de compatibilidade ampliada às 14 franquias novas, a partir das regras do mundo', 'todo par de franquias tem regra (converter, enfraquecer ou proibir) com motivo tirado das regras do mundo');
T('G02', 'G', 'P1', todosD, 'Gerar um capítulo de transmigração ou reencarnação em cada franquia nova', 'todas as franquias novas geram sem erro, respeitando os marcos do ponto de corte');
T('G03', 'G', 'P1', ['G01', 'G02'], 'Demonstração: um viajante atravessa Frieren, Solo Leveling e One Punch Man, com memória, inventário e poderes convertidos pelas regras do mundo', 'obra de demonstração gerada com as conversões explicadas');
// H · verificação e entrega
T('H01', 'H', 'P0', [...todosE, 'F01'], 'Auditoria de amostra das 14 franquias novas e das revisões contra as fontes citadas, por revisores separados', 'amostra de cada franquia conferida; erros corrigidos e taxa registrada');
T('H02', 'H', 'P0', todosE, 'Consistência temporal e de estado em todas as franquias', 'verificador sem contradição em todas as franquias');
T('H03', 'H', 'P0', [...todosE, 'F01', 'F02'], 'Relatório final de cobertura (níveis A, B, C e R) dos 38 títulos, com as lacunas', 'relatório gerado pelos dados, sem número escrito à mão');
T('H04', 'H', 'P1', ['G03', 'H03'], 'Manual do autor atualizado: triagem de listas e revisão de franquias existentes', 'manual com exemplo que roda em uma franquia nova');
T('H05', 'H', 'P0', ['H01', 'H02', 'H03', 'H04'], 'Encerrar o programa CD: IDs, dependências e evidências reconciliados, nenhuma afirmação sem fonte', 'teste de encerramento passa');
const fases = {
  A: { titulo: 'Triagem da lista', prioridade: 'P0', areas: 'tools/canone' },
  M: { titulo: 'Revisão das franquias existentes', prioridade: 'P2', areas: 'canone/' },
  D: { titulo: 'Franquias novas: núcleo canônico', prioridade: 'P1', areas: 'canone/' },
  E: { titulo: 'Franquias novas: aprofundamento', prioridade: 'P2', areas: 'canone/' },
  F: { titulo: 'Catálogos pedidos', prioridade: 'P1', areas: 'canone/' },
  G: { titulo: 'Crossover e geração com as franquias novas', prioridade: 'P1', areas: 'canone-compilar.js, canone-crossover.js, canone/crossover' },
  H: { titulo: 'Verificação e entrega', prioridade: 'P0', areas: 'tools/canone, docs' },
};
const fonte = { formato: 'plano-canone@1', base: '5.94.0', namespace: 'CD-', pedido: 'mensagem do dono, 2026-12-28 14:00 (America/Sao_Paulo)', fases, existentes: EXISTENTES, franquias: FRANQUIAS.map(([id, nome, obras, n, obs]) => ({ id, nome, obras, personagensMinimos: n, observacao: obs || null })), tarefas };
writeFileSync(RAIZ + 'docs/desenvolvimento/fontes/Grafo-Canone-Lista38.json', JSON.stringify(fonte, null, 1));
console.log(JSON.stringify({ tarefas: tarefas.length, franquias: FRANQUIAS.length }));
