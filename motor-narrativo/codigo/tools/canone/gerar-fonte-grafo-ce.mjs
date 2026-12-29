// Gera docs/desenvolvimento/fontes/Grafo-Canone-Lista46.json: o programa CE (segunda lista de animes do dono, 46 entradas).
// Fonte do pedido: mensagem do dono em 2026-12-28 21:33 (America/Sao_Paulo): "aqi estçao todos os outros animes veja todo, busquem informações
// compltas de todeos esses animes abaixo, faça grafo de tarefas complto e aplique" + lista de 46 títulos (com links do MyAnimeList).
// Triagem: Highschool of the Dead e Fairy Tail já estavam na base (revisão); Samurai Girls e Samurai After, AIKa e AIKa R-16 e as duas
// entradas de Manyuu Hikenchou são a mesma franquia; Nekomonogatari: Kuro entra como Monogatari; Shinmai Maou Burst Specials como Shinmai Maou no Testament.
// Cinco títulos ficam fora porque não há enredo registrável sem conteúdo sexual (alguns com crianças): ver EXCLUIDAS.
// Regra para as obras ecchi que ficam: só fatos de enredo; personagens menores de idade sem descrição física nem situação sexual.
// Rodar de novo só reescreve a fonte; o estado das tarefas mora no grafo.
import { writeFileSync } from 'node:fs';
const RAIZ = new URL('../../', import.meta.url).pathname;
export const EXISTENTES = ['highschool-of-the-dead', 'fairy-tail'];
export const EXCLUIDAS = [
  ['Seikon no Qwaser II', 'o sistema de poder é tirar uma substância do corpo de garotas, muitas menores de idade; não há como registrar as regras do mundo sem isso'],
  ['Miru Tights', 'curtas de fetiche sem enredo'],
  ['Zettai Junpaku♡Mahou Shoujo', 'promoção de cinco minutos de um doujin ecchi, sem enredo'],
  ['Iya na Kao sare nagara Opantsu Misete Moraitai Returns', 'curtas de fetiche sem enredo'],
  ['Jungle de Ikou!', 'a protagonista é uma menina de 10 anos cuja transformação é sexualizada; é o centro da obra'],
];
const N = 'só fatos de enredo, nada sexualizado; menores de idade sem descrição física nem situação sexual';
export const FRANQUIAS = [
  ['ichigo-100', 'Ichigo 100%', 'mangá de Mizuki Kawashita (principal) e anime', 15, N],
  ['air-gear', 'Air Gear', 'mangá de Oh! Great (principal), anime e OVAs', 20, N],
  ['nanoha', 'Mahou Shoujo Lyrical Nanoha', 'séries de anime (principal), filmes e mangás', 25, null],
  ['witchblade', 'Witchblade', 'anime da Gonzo de 2006 (principal), quadrinhos da Top Cow e mangá', 15, N],
  ['shokugeki-no-souma', 'Shokugeki no Souma (Food Wars!)', 'mangá de Yūto Tsukuda e Shun Saeki (principal) e anime', 30, N],
  ['high-school-dxd', 'High School DxD', 'light novels de Ichiei Ishibumi (principal), anime e mangá', 30, N],
  ['monster-musume', 'Monster Musume no Iru Nichijou', 'mangá de Okayado (principal) e anime', 15, N],
  ['monogatari', 'Monogatari (Nekomonogatari: Kuro)', 'romances de Nisio Isin (principal) e animes da Shaft', 25, N],
  ['hajimete-no-gal', 'Hajimete no Gal', 'mangá de Meguru Ueno (principal) e anime', 6, N],
  ['sora-no-otoshimono', 'Sora no Otoshimono', 'mangá de Suu Minazuki (principal), anime e filmes', 13, N],
  ['plunderer', 'Plunderer', 'mangá de Suu Minazuki (principal) e anime', 14, N],
  ['golden-boy', 'Golden Boy', 'mangá de Tatsuya Egawa (principal) e OVA', 8, N],
  ['keijo', 'Keijo!!!!!!!!', 'mangá de Daichi Sorayomi (principal) e anime', 14, N],
  ['hundred', 'Hundred', 'light novels de Jun Misaki (principal) e anime', 12, N],
  ['maken-ki', 'Maken-Ki!', 'mangá de Hiromitsu Takeda (principal) e anime', 14, N],
  ['love-hina', 'Love Hina', 'mangá de Ken Akamatsu (principal), anime e especiais', 15, N],
  ['kampfer', 'Kämpfer', 'light novels de Toshihiko Tsukiji (principal) e anime', 12, N],
  ['killing-bites', 'Killing Bites', 'mangá de Shinya Murata e Kazuasa Sumita (principal) e anime', 14, N],
  ['tenjou-tenge', 'Tenjou Tenge', 'mangá de Oh! Great (principal) e anime', 14, N],
  ['hyakka-ryouran', 'Hyakka Ryouran (Samurai Girls e Samurai After)', 'light novels de Akira Suzuki (principal) e animes', 15, N],
  ['ikkitousen', 'Ikkitousen', 'mangá de Yuji Shiozaki (principal) e animes', 25, N],
  ['eiyuu-kyoushitsu', 'Eiyuu Kyoushitsu (Classroom for Heroes)', 'light novels de Shin Araki (principal) e anime', 12, null],
  ['kekkon-yubiwa-monogatari', 'Kekkon Yubiwa Monogatari (Tales of Wedding Rings)', 'mangá de Maybe (principal) e anime', 11, N],
  ['queens-blade', 'Queen\'s Blade', 'anime de 2009 e Rebellion (principal) e livros-jogo da Hobby Japan', 20, N],
  ['bikini-warriors', 'Bikini Warriors', 'figuras da Hobby Japan e anime curto', 4, N],
  ['manyuu-hikenchou', 'Manyuu Hikenchou', 'mangá de Hideki Yamada (principal), anime e especiais', 6, N],
  ['aika', 'AIKa (e AIKa R-16)', 'OVAs de 1997 (principal), AIKa R-16 e AIKa Zero', 8, N],
  ['shinmai-maou-no-testament', 'Shinmai Maou no Testament', 'light novels de Tetsuto Uesu (principal), anime, Burst e especiais', 15, N],
  ['triage-x', 'Triage X', 'mangá de Shouji Sato (principal) e anime', 15, N],
  ['hantsu-x-trash', 'Hantsu x Trash', 'mangá de Hiyoko Kobayashi (principal) e OADs', 4, N],
  ['mouse', 'Mouse', 'mangá de Satoru Akahori e Hiroshi Itaba (principal) e anime', 6, N],
  ['princess-lover', 'Princess Lover!', 'anime de TV de 2009 (principal) e jogo da Ricotta', 8, N],
  ['cutie-honey', 'Cutie Honey (Shin Cutie Honey)', 'mangá de Go Nagai (principal), animes, Shin Cutie Honey e filmes', 12, N],
  ['burn-up', 'Burn Up!', 'OVA de 1991, Burn-Up W e Excess (principal) e Scramble', 6, N],
  ['1-2-paradise', '1+2=Paradise', 'mangá de Sumiko Kamimura (principal) e OVA', 4, N],
  ['kakutou-bijin-wulong', 'Kakutou Bijin Wulong', 'mangá de Yūgo Ishikawa (principal), anime e jogo', 6, N],
];
const tarefas = []; const T = (id, fase, prioridade, dependencias, tarefa, aceite) => tarefas.push({ id, fase, prioridade, dependencias, tarefa, aceite });
const k2 = (i) => String(i + 1).padStart(2, '0');
T('A01', 'A', 'P0', [], 'Triagem da lista de 46: o que já está na base, o que é a mesma franquia, o que fica fora e por quê, e o que falta', 'relatório de triagem gerado pelos dados, cobrindo as 46 entradas sem faltar nenhuma');
FRANQUIAS.forEach(([, nome, obras], i) => T('D' + k2(i), 'D', 'P1', ['A01'], `Núcleo canônico de ${nome} (${obras})`, 'cosmologia e origem; linha do tempo com todos os arcos; o elenco mínimo da fonte do grafo com afiliação, poderes e estado por arco; regras do mundo completas; lugares, organizações, glossário, gatilhos G3/G4 e modos de entrada, tudo com fonte; nível A completo'));
FRANQUIAS.forEach(([, nome], i) => T('E' + k2(i), 'E', 'P2', ['D' + k2(i)], `Aprofundar ${nome}: personagens nomeados, eventos por arco, continuidades secundárias e glossário`, 'cobertura de nível B: elenco nomeado das fontes, eventos por arco com causas e gatilhos, continuidades e glossário'));
EXISTENTES.forEach((id, i) => T('M' + k2(i), 'M', 'P2', ['A01'], `Revisar ${id}: todas as mídias como continuidades, pelo menos três fontes e as 12 regras do mundo`, 'toda obra conhecida registrada como continuidade com eventos ou sem divergência registrada; três ou mais fontes; nível R'));
const todosD = FRANQUIAS.map((_, i) => 'D' + k2(i)); const todosE = FRANQUIAS.map((_, i) => 'E' + k2(i));
T('F01', 'F', 'P1', [...todosD, ...EXISTENTES.map((_, i) => 'M' + k2(i))], 'Catálogo de mídias das 46 entradas: cada obra com tipo, anos e continuidade, e as entradas excluídas com o motivo', 'catálogo cobre as 46 entradas; nenhuma obra sem continuidade; cada exclusão com motivo');
T('F02', 'F', 'P2', todosD, 'Catálogo dos sistemas de poder das franquias novas, ligado às regras do mundo', 'cada sistema com níveis ou tipos e fonte, ligado à regra fonte-do-poder');
T('G01', 'G', 'P1', todosD, 'Matriz de compatibilidade ampliada às franquias novas, a partir das regras do mundo', 'todo par de franquias tem regra (converter, enfraquecer ou proibir) com motivo tirado das regras do mundo');
T('G02', 'G', 'P1', todosD, 'Gerar um capítulo de transmigração ou reencarnação em cada franquia nova', 'todas as franquias novas geram sem erro, respeitando os marcos do ponto de corte');
T('G03', 'G', 'P1', ['G01', 'G02'], 'Demonstração: um viajante atravessa Mahou Shoujo Lyrical Nanoha, Air Gear e Ikkitousen, com memória, inventário e poderes convertidos', 'obra de demonstração gerada com as conversões explicadas');
T('H01', 'H', 'P0', [...todosE, 'F01'], 'Auditoria de amostra das franquias novas contra as fontes citadas, por revisores separados', 'amostra de cada franquia conferida; erros corrigidos e taxa registrada');
T('H02', 'H', 'P0', todosE, 'Consistência temporal e de estado em todas as franquias', 'verificador sem contradição em todas as franquias');
T('H03', 'H', 'P0', [...todosE, 'F01', 'F02'], 'Relatório final de cobertura das franquias novas e revisadas, com as lacunas', 'relatório gerado pelos dados, sem número escrito à mão');
T('H04', 'H', 'P1', ['G03', 'H03'], 'Manual do autor atualizado: obras ecchi, exclusões e franquias de mídia curta', 'manual com exemplo que roda em uma franquia nova');
T('H05', 'H', 'P0', ['H01', 'H02', 'H03', 'H04'], 'Encerrar o programa CE: IDs, dependências e evidências reconciliados, nenhuma afirmação sem fonte', 'teste de encerramento passa');
const fases = {
  A: { titulo: 'Triagem da lista', prioridade: 'P0', areas: 'tools/canone' }, M: { titulo: 'Revisão das franquias existentes', prioridade: 'P2', areas: 'canone/' },
  D: { titulo: 'Franquias novas: núcleo canônico', prioridade: 'P1', areas: 'canone/' }, E: { titulo: 'Franquias novas: aprofundamento', prioridade: 'P2', areas: 'canone/' },
  F: { titulo: 'Catálogos pedidos', prioridade: 'P1', areas: 'canone/' }, G: { titulo: 'Crossover e geração com as franquias novas', prioridade: 'P1', areas: 'canone-compilar.js, canone-crossover.js, canone/crossover' },
  H: { titulo: 'Verificação e entrega', prioridade: 'P0', areas: 'tools/canone, docs' },
};
const fonte = { formato: 'plano-canone@1', base: '5.96.0', namespace: 'CE-', pedido: 'mensagem do dono, 2026-12-28 21:33 (America/Sao_Paulo)', fases, existentes: EXISTENTES, excluidas: EXCLUIDAS.map(([titulo, motivo]) => ({ titulo, motivo })),
  franquias: FRANQUIAS.map(([id, nome, obras, n, obs]) => ({ id, nome, obras, personagensMinimos: n, ...(obs ? { observacao: obs } : {}) })), tarefas };
if (import.meta.url === `file://${process.argv[1]}`) { /* importado pela triagem, só escreve quando rodado direto */
  writeFileSync(RAIZ + 'docs/desenvolvimento/fontes/Grafo-Canone-Lista46.json', JSON.stringify(fonte, null, 1));
  console.log(JSON.stringify({ tarefas: tarefas.length, franquias: FRANQUIAS.length }));
}
