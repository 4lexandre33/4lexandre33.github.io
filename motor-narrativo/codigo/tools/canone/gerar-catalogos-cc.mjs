#!/usr/bin/env node
// CC-F01 a F06: catálogos do programa CC em canone/catalogos-cc/, montados dos dados das franquias (eventos, elenco, organizações e obras).
import { writeFileSync } from 'node:fs';
import { carregarFranquia, franquiasCC } from './lib-canone.mjs';
const R = new URL('../../', import.meta.url); const out = (n, o) => writeFileSync(new URL(`canone/catalogos-cc/${n}.json`, R), JSON.stringify({ formato: 1, ...o }, null, 1) + '\n');
const elencoDe = (F, evs, estreia) => { const ids = new Set(evs.flatMap((e) => F.eventos.eventos.find((x) => x.id === e).participantes)); const nome = new Map(F.personagens.personagens.map((p) => [p.id, p]));
  for (const p of F.personagens.personagens) if (estreia && (p.tracos || []).includes('estreia em ' + estreia)) ids.add(p.id); return [...ids].filter((i) => nome.has(i)).map((i) => nome.get(i).nome); };
const adaptacoes = (F) => F.franquia.obras.filter((o) => o.cont !== F.franquia.continuidades.find((c) => c.canonicidade === 'principal').id).map((o) => { const c = F.franquia.continuidades.find((x) => x.id === o.cont);
  return { titulo: o.titulo, tipo: o.tipo, anos: o.anos || null, cont: o.cont, canonicidade: c.canonicidade, eventosProprios: F.eventos.eventos.filter((e) => e.cont === o.cont).map((e) => e.id), ...(c.semDivergenciaRegistrada ? { semDivergencia: c.semDivergenciaRegistrada } : {}) }; });
const regraDe = (F, id) => { const r = F.regras.regras.find((x) => x.id === id); return { pergunta: id, resposta: r.resposta, fontes: r.fontes }; };

/* F01 · Street Fighter */
{ const F = carregarFranquia('street-fighter'); const W = 'wp-sf', DG = 'dog-sf-linha', S6 = 'ww-sf6';
  const J = [['Street Fighter', 1987, 1, 'Street Fighter (1987)', ['ev-sf1-torneio', 'ev-sf1-sagat', 'ev-sagat-shadaloo'], [W, DG]],
    ['Street Fighter Alpha (Alpha, Alpha 2 e Alpha 3)', 1995, 2, 'Street Fighter Alpha', ['ev-akuma-gouken', 'ev-alpha2-ilha', 'ev-alpha2-oposicao', 'ev-alpha2-sagat', 'ev-abel', 'ev-charlie-cai', 'ev-ryu-raptado', 'ev-psycho-drive', 'ev-alpha3-final', 'ev-bison-rose'], [W, DG]],
    ['Street Fighter II (e revisões até Super Turbo)', 1991, 3, 'Street Fighter II', ['ev-sf2-torneio', 'ev-sf2-akuma'], [W, DG]],
    ['Street Fighter IV (Super e Ultra)', 2008, 4, 'Street Fighter IV', ['ev-sf4-gouken', 'ev-sf4-seth', 'ev-sf4-seth-cai', 'ev-balrog-ed', 'ev-gouken-akuma'], [W, DG]],
    ['Street Fighter V (Arcade e Champion Edition)', 2016, 5, 'Street Fighter V', ['ev-sf5-chains', 'ev-sf5-chaves', 'ev-sf5-helen', 'ev-sf5-karin', 'ev-sf5-necalli', 'ev-sf5-final', 'ev-sf5-bonecas', 'ev-sf5-kolin', 'ev-neo-shadaloo'], [W, DG]],
    ['Street Fighter III (New Generation, 2nd Impact e 3rd Strike)', 1997, 6, 'Street Fighter III', ['ev-sf3-torneio', 'ev-sf3-alex', 'ev-sf3-ken-sean', 'ev-sf3-oro', 'ev-3s'], [W, DG]],
    ['Street Fighter 6', 2023, 7, 'Street Fighter 6', ['ev-sf6-treino', 'ev-sf6-jp', 'ev-sf6-final'], [S6]]];
  out('street-fighter', { descricao: 'jogos principais de Street Fighter na ordem da história, com enredo, elenco e ano; conceitos de poder e adaptações', fontes: F.franquia.fontes,
    jogos: J.map(([titulo, ano, ordemHistoria, est, enredo, fontes]) => ({ titulo, ano, ordemHistoria, enredo, elenco: elencoDe(F, enredo, est), fontes })),
    conceitos: ['hado', 'satsui', 'poder-do-nada', 'psycho-power', 'shun-goku-satsu', 'shadaloo-t', 'illuminati-t', 'sin-t', 'boneca-t'].map((i) => { const t = F.glossario.termos.find((x) => x.id === i); return { termo: t.termo, def: t.def, fontes: t.fontes }; }),
    regrasDoMundo: ['fonte-do-poder', 'custo'].map((r) => regraDe(F, r)), adaptacoes: adaptacoes(F) }); }

/* F02 · The King of Fighters */
{ const F = carregarFranquia('king-of-fighters'); const W = 'wp-kof', TR = 'tvt-kof-resumo', NA = 'fandom-snk-nova-era';
  const J = [["KOF '94", 1994, 'Orochi', ['ev-94-black-noah', 'ev-94-colecao', 'ev-94-kyo-vence']], ["KOF '95", 1995, 'Orochi', ['ev-95-iori', 'ev-95-saisyu', 'ev-95-omega']], ["KOF '96", 1996, 'Orochi', ['ev-96-chizuru', 'ev-96-goenitz', 'ev-96-riot']],
    ["KOF '97", 1997, 'Orochi', ['ev-97-leona', 'ev-97-orochi']], ["KOF '98", 1998, 'dream match, sem história', []], ["KOF '99", 1999, 'NESTS', ['ev-99-krizalid', 'ev-99-zero']], ['KOF 2000', 2000, 'NESTS', ['ev-2000-cannon']], ['KOF 2001', 2001, 'NESTS', ['ev-2001-estacao', 'ev-2001-igniz']],
    ['KOF 2002', 2002, 'edição especial, sem história', []], ['KOF 2003', 2003, 'Ash', ['ev-2003-ash', 'ev-2003-espelho']], ['KOF XI', 2005, 'Ash', ['ev-xi-magaki', 'ev-xi-magatama']], ['KOF XII', 2009, 'sem história', []],
    ['KOF XIII', 2010, 'Ash', ['ev-xiii-saiki', 'ev-xiii-ash']], ['KOF XIV', 2016, 'Nova Era', ['ev-xiv-antonov', 'ev-xiv-verse', 'ev-xiv-mortos']], ['KOF XV', 2022, 'Nova Era', ['ev-xv-torneio', 'ev-xv-final']]];
  const orgs = (ids) => [...new Set(ids.flatMap((e) => F.eventos.eventos.find((x) => x.id === e).participantes).flatMap((p) => (F.personagens.personagens.find((x) => x.id === p)?.afiliacoes || []).map((a) => a.org)))].map((o) => F.organizacoes.organizacoes.find((x) => x.id === o)?.nome).filter(Boolean);
  out('king-of-fighters', { descricao: 'jogos da série principal de KOF por saga, com enredo, times e lutadores; ligações com as outras séries da SNK', fontes: F.franquia.fontes,
    jogos: J.map(([titulo, ano, saga, enredo], i) => ({ titulo, ano, ordemHistoria: i + 1, saga, enredo, times: orgs(enredo), lutadores: elencoDe(F, enredo), fontes: enredo.length ? [W, TR, ...(ano >= 2016 ? [NA] : [])] : [W] })),
    clas: ['kusanagi', 'yagami', 'yata'].map((o) => { const x = F.organizacoes.organizacoes.find((y) => y.id === o); return { id: o, nome: x.nome, lideres: x.lideres, fontes: x.fontes }; }),
    ligacoes: [['Fatal Fury', 'o torneio nasce com Geese Howard e o Time Fatal Fury'], ['Art of Fighting', 'o torneio começa canonicamente durante Art of Fighting 2; Ryo entrou em Fatal Fury Special'], ['Ikari Warriors', 'o time militar de Heidern entrou em KOF \'94'], ['Psycho Soldier', 'o time de Athena e Chin entrou em KOF \'94']].map(([serie, ligacao]) => ({ serie, ligacao, fontes: [W, TR] })),
    regrasDoMundo: ['fonte-do-poder', 'custo'].map((r) => regraDe(F, r)), adaptacoes: adaptacoes(F) }); }

/* F03 · Darkstalkers */
{ const F = carregarFranquia('darkstalkers'); const W = 'wp-darkstalkers', SW = 'sw-darkstalkers-historia';
  const J = [['Darkstalkers: The Night Warriors (Vampire)', 1994, ['ev-fusao', 'ev-torneio', 'ev-pyron', 'ev-huitzil', 'ev-donovan']], ["Night Warriors: Darkstalkers' Revenge (Vampire Hunter)", 1995, ['ev-hsien-ko', 'ev-raptor']],
    ['Vampire Savior (Darkstalkers 3) e as versões Hunter 2 e Savior 2', 1997, ['ev-belial-morre', 'ev-ozom', 'ev-jedah-volta', 'ev-majigen', 'ev-lilith-solta', 'ev-qbee', 'ev-victor', 'ev-hannya', 'ev-cecil', 'ev-morrigan-lilith']]];
  out('darkstalkers', { descricao: 'jogos de Darkstalkers com enredo, as casas nobres e as classes do Makai, as espécies do elenco e as adaptações', fontes: F.franquia.fontes,
    jogos: J.map(([titulo, ano, enredo], i) => ({ titulo, ano, ordemHistoria: i + 1, enredo, elenco: elencoDe(F, enredo), fontes: [W, 'hg101-darkstalkers'] })),
    altosNobres: ['aensland', 'voshtal', 'dohma'].map((o) => { const x = F.organizacoes.organizacoes.find((y) => y.id === o); return { casa: x.nome, lider: x.lideres[0], fontes: x.fontes }; }),
    familiasNobres: ['maximoff', 'lepe', 'hartland', 'kreutz', 'drey', 'gilman', 'funechika'].map((o) => { const x = F.organizacoes.organizacoes.find((y) => y.id === o); return { casa: x.nome, lider: x.lideres[0], fontes: x.fontes }; }),
    classes: F.sistemas.sistemas[0].niveis.map((n) => ({ classe: n, fontes: [SW] })),
    especies: F.especies.especies.map((e) => ({ id: e.id, nome: e.nome, personagens: F.personagens.personagens.filter((p) => p.especie === e.id).map((p) => p.nome), fontes: e.fontes })).filter((e) => e.personagens.length),
    regrasDoMundo: ['especies', 'fonte-do-poder', 'tempo-e-dimensoes'].map((r) => regraDe(F, r)), adaptacoes: adaptacoes(F) }); }

/* F04 · Kenichi */
{ const F = carregarFranquia('kenichi'); const PL = 'wp-kenichi-personagens';
  const simb = { senzui: 'Sombra', ogata: 'Fluxo', gaidar: 'Gelo', silcardo: 'Rei', diego: 'Aço', hongo: 'Céu', mikumo: 'Água', agaard: 'Chama', cyril: 'Vazio', sogetsu: 'Lua' };
  const pp = (id) => F.personagens.personagens.find((p) => p.id === id);
  out('kenichi', { descricao: 'mestres de Ryozanpaku e as artes, Yami (Nove Punhos com os símbolos, Lâmina Hachiou), YOMI com os mestres, Ragnarok, níveis de força e a comparação entre mangá, anime e OVAs', fontes: F.franquia.fontes,
    mestresRyozanpaku: ['hayato', 'sakaki', 'apachai', 'shigure', 'akisame', 'kensei'].map((i) => ({ nome: pp(i).nome, arte: pp(i).poderes.map((x) => x.nome), fontes: pp(i).fontes })),
    novePunhos: Object.entries(simb).map(([i, s]) => ({ nome: pp(i).nome, simbolo: s, arte: pp(i).poderes.map((x) => x.nome), fontes: [PL] })),
    laminaHachiou: F.personagens.personagens.filter((p) => p.afiliacoes.some((a) => a.org === 'hachiou')).map((p) => ({ nome: p.nome, fontes: p.fontes })),
    yomi: F.personagens.personagens.filter((p) => p.afiliacoes.some((a) => a.org === 'yomi')).map((p) => ({ nome: p.nome, arte: p.poderes.map((x) => x.nome), fontes: p.fontes })),
    oitoPunhosRagnarok: ['odin', 'berserker', 'kaname', 'loki', 'siegfried', 'tanimoto', 'thor', 'kisara'].map((i, k) => ({ posicao: k + 1, nome: pp(i).nome, fontes: [PL] })),
    niveis: F.sistemas.sistemas[0].niveis.map((n) => ({ nivel: n, fontes: [PL] })), principios: F.cosmologia.leis.filter((l) => l.id === 'lei-katsujin').map((l) => ({ nome: l.nome, descricao: l.descricao, fontes: l.fontes })),
    animeMangaComparados: [{ obra: 'anime de 2006', cont: 'anime', diferenca: 'termina no fim da saga de Ragnarok, sem Yami e YOMI', eventos: ['ev-anime-fim'], fontes: ['wp-kenichi-episodios'] }, { obra: 'OVAs (2012–2014)', cont: 'ova', diferenca: 'continuam de Ragnarok até o começo de YOMI; Radin morre numa avalanche', eventos: ['ev-ova-radin'], fontes: ['wp-kenichi-episodios'] }],
    adaptacoes: adaptacoes(F) }); }

/* F05 · Baki */
{ const F = carregarFranquia('baki'); const W = 'wp-baki';
  const S = [['Grappler Baki', '1991–1999', 42, ['ev-campeao', 'ev-max-1', 'ev-max-shibukawa', 'ev-max-retsu', 'ev-max-final'], ['ova-1994', 'anime-2001']], ['Baki (New Grappler Baki)', '1999–2005', 31, ['ev-fuga', 'ev-dorian', 'ev-spec', 'ev-doyle', 'ev-sikorsky', 'ev-yanagi', 'ev-raitai', 'ev-alai'], ['netflix']],
    ['Hanma Baki', '2005–2012', 37, ['ev-bosch', 'ev-oliva-guevara', 'ev-pickle', 'ev-pai-filho'], ['netflix', 'kengan']], ['Baki-Dou', '2014–2018', 22, ['ev-musashi', 'ev-retsu', 'ev-musashi-fim'], ['netflix']], ['Bakidou', '2018–2023', 17, ['ev-sukune'], []], ['Baki Rahen', '2023–', null, ['ev-rahen'], []]];
  const tit = (id) => F.eventos.eventos.find((e) => e.id === id).titulo;
  out('baki', { descricao: 'as sagas do mangá com anos, volumes, enredo e lutas, a família Hanma, os condenados, Pickle, Musashi e os animes de cada saga', fontes: F.franquia.fontes,
    sagas: S.map(([titulo, anos, volumes, enredo, animes], i) => ({ ordem: i + 1, titulo, anos, volumes, enredo: enredo.map((e) => ({ id: e, titulo: tit(e) })), animes, fontes: [W] })),
    familiaHanma: F.personagens.personagens.filter((p) => p.afiliacoes.some((a) => a.org === 'hanma')).map((p) => ({ nome: p.nome, fontes: p.fontes })),
    condenados: F.personagens.personagens.filter((p) => p.afiliacoes.some((a) => a.org === 'condenados')).map((p) => ({ nome: p.nome, fontes: p.fontes })),
    adaptacoes: adaptacoes(F) }); }

/* F06 · mangá e anime nas cinco franquias */
{ const T = { manga: 'mangá', anime: 'anime', quadrinho: 'quadrinho', novel: 'romance' };
  out('midias', { descricao: 'toda obra em mangá, anime, quadrinho ou romance das cinco franquias do CC, com a continuidade e se tem eventos próprios ou sem divergência registrada', franquias: Object.fromEntries(franquiasCC().map((id) => { const F = carregarFranquia(id);
    return [id, F.franquia.obras.filter((o) => T[o.tipo]).map((o) => { const c = F.franquia.continuidades.find((x) => x.id === o.cont); return { titulo: o.titulo, tipo: T[o.tipo], cont: o.cont, canonicidade: c.canonicidade, eventosProprios: F.eventos.eventos.filter((e) => (e.cont || (c.canonicidade === 'principal' ? o.cont : null)) === o.cont).length, ...(c.semDivergenciaRegistrada ? { semDivergencia: c.semDivergenciaRegistrada } : {}) }; })]; })) }); }
console.log('catálogos do CC gerados');
