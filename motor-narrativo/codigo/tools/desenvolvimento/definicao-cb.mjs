/**
 * Programa CB (2026-12-27): expansão da base canônica (quadrinhos, livros, filmes, tokusatsu e jogos) e regras do mundo de todo universo.
 * Fonte: docs/desenvolvimento/fontes/Grafo-Canone-Expansao.json (gerada por tools/canone/gerar-fonte-grafo-cb.mjs a partir do
 * pedido do dono e das respostas de escopo). Mesmo formato de tarefa do programa CA; o estado e as evidências moram no grafo.
 */
import { readFileSync } from 'node:fs';
const RAIZ = new URL('../../', import.meta.url).pathname;
export const FONTE_CB = JSON.parse(readFileSync(RAIZ + 'docs/desenvolvimento/fontes/Grafo-Canone-Expansao.json', 'utf8'));
export const PREFIXO_CB = 'CB-';
export const SITUACAO_CB = {
  D11: "DC (quadrinhos) ingerido: 98 personagens, 49 eventos em 5 arcos (de 1960 a 2026), regras R; os reboots (Crise, Novos 52, Renascimento, Infinite Frontier) são eras, e Terra-2, Terra-3 e Ponto de Ignição são continuidades.",
  E11: "DC no nível B: elenco 98/98, cinco arcos com 5+ eventos, as três Terras com eventos próprios, glossário 31.",
  D12: "DC nos filmes ingerido: DCEU pela cronologia interna (Primeira Guerra a 2023) como principal; DCU (Superman 2025), trilogia de Nolan e corte de Snyder à parte; 81 personagens, 28 eventos, regras R.",
  E12: "DC nos filmes no nível B: elenco 81/81, quatro arcos com 5+ eventos, glossário 30.",
  D13: "DC em animação ingerido: DCAU como principal; Justiça Jovem, Jovens Titãs (2003) e DCAMU/Tomorrowverse à parte; 62 personagens, 26 eventos, regras R.",
  E13: "DC em animação no nível B: elenco 62/62, quatro arcos (um por obra) com 5+ eventos, glossário 30.",
  D14: "DC em mangá ingerido: Batman Ninja como principal (10 eventos) e Batman: Justice Buster à parte; 20 personagens, regras R. Superman vs. Meshi e o mangá da Liga ficaram sem fonte acessível.",
  E14: "DC em mangá no nível B: elenco 20/20, arco de Batman Ninja com 10 eventos, glossário 30.",
  D08: "Marvel nos filmes ingerido: MCU pela cronologia interna (Fases Um a Três e Saga do Multiverso), X-Men da Fox, Homem-Aranha de Raimi e de Webb; 118 personagens, 50 eventos, regras do mundo R.",
  E08: "Marvel nos filmes no nível B: elenco 118/118, quatro arcos com 5+ eventos, as três continuidades secundárias com eventos próprios, glossário 31.",
  D09: "Marvel em animação ingerido: X-Men (1992) e X-Men '97 numa continuidade, Homem-Aranha (1994), O Espetacular e Os Vingadores (EMH) cada um a sua; 72 personagens, 28 eventos, regras R.",
  E09: "Marvel em animação no nível B: elenco 72/72, cinco arcos (um por série) com 5+ eventos, glossário 30.",
  D10: "Marvel em mangá ingerido: Spider-Man de Ikegami (Terra-70019) como principal, Marvel Anime da Madhouse como secundária e X-Men: The Manga sem divergência registrada; 36 personagens, 12 eventos, regras R.",
  E10: "Marvel em mangá no nível B: elenco 36/36, dois arcos com 6 eventos cada, glossário 30.",
  D02: "Blade & Soul ingerido: 25 personagens, 22 eventos, regras do mundo R; o anime é continuidade divergente a partir de ev-tomo.",
  E02: "Blade & Soul no nível B: elenco 25/25, arcos com 5+ eventos, glossário 30+.",
  D03: "Mushoku Tensei ingerido: 64 personagens, 35 eventos em 5 arcos, regras do mundo R (magia, Deuses, Mana).",
  E03: "Mushoku Tensei no nível B: elenco 64/61, arcos com 5+ eventos, glossário 30+.",
  D04: "Guilty Gear ingerido: 39 personagens, 31 eventos, regras do mundo R (magia como ciência, Gears).",
  E04: "Guilty Gear no nível B: elenco 39/39; arco-gg completado com ev-justice-selada.",
  D05: "Harry Potter ingerido: 62 personagens, 52 eventos em 7 arcos (um por livro), regras do mundo R.",
  E05: "Harry Potter no nível B: elenco 62/62, filmes e Animais Fantásticos registrados como continuidades.",
  D07: "Marvel (quadrinhos, Terra-616) ingerido: 135 personagens, 45 eventos em 5 arcos por era de eventos editoriais, regras do mundo R; consistência da base sem contradições.",
  E07: "Marvel no nível B: elenco 135/135 (amostra das páginas de Vingadores, X-Men e eventos), Ultimate, Heroes Reborn e Era do Apocalipse com eventos próprios, glossário 30.",
  R01: "Feito na v5.90: as 12 regras do mundo de jujutsu-kaisen em canone/regras/jujutsu-kaisen.json, cada resposta tirada da página citada (em geral o artigo da obra na Wikipedia); onde a página não traz a informação, a resposta diz isso.",
  R02: "Feito na v5.90: as 12 regras do mundo de dragon-ball em canone/regras/dragon-ball.json, cada resposta tirada da página citada (em geral o artigo da obra na Wikipedia); onde a página não traz a informação, a resposta diz isso.",
  R03: "Feito na v5.90: as 12 regras do mundo de naruto em canone/regras/naruto.json, cada resposta tirada da página citada (em geral o artigo da obra na Wikipedia); onde a página não traz a informação, a resposta diz isso.",
  R04: "Feito na v5.90: as 12 regras do mundo de bleach em canone/regras/bleach.json, cada resposta tirada da página citada (em geral o artigo da obra na Wikipedia); onde a página não traz a informação, a resposta diz isso.",
  R05: "Feito na v5.90: as 12 regras do mundo de demon-slayer em canone/regras/demon-slayer.json, cada resposta tirada da página citada (em geral o artigo da obra na Wikipedia); onde a página não traz a informação, a resposta diz isso.",
  R06: "Feito na v5.90: as 12 regras do mundo de my-hero-academia em canone/regras/my-hero-academia.json, cada resposta tirada da página citada (em geral o artigo da obra na Wikipedia); onde a página não traz a informação, a resposta diz isso.",
  R07: "Feito na v5.90: as 12 regras do mundo de nanatsu-no-taizai em canone/regras/nanatsu-no-taizai.json, cada resposta tirada da página citada (em geral o artigo da obra na Wikipedia); onde a página não traz a informação, a resposta diz isso.",
  R08: "Feito na v5.90: as 12 regras do mundo de one-piece em canone/regras/one-piece.json, cada resposta tirada da página citada (em geral o artigo da obra na Wikipedia); onde a página não traz a informação, a resposta diz isso.",
  R09: "Feito na v5.90: as 12 regras do mundo de sekirei em canone/regras/sekirei.json, cada resposta tirada da página citada (em geral o artigo da obra na Wikipedia); onde a página não traz a informação, a resposta diz isso.",
  R10: "Feito na v5.90: as 12 regras do mundo de evangelion em canone/regras/evangelion.json, cada resposta tirada da página citada (em geral o artigo da obra na Wikipedia); onde a página não traz a informação, a resposta diz isso.",
  R11: "Feito na v5.90: as 12 regras do mundo de pokemon em canone/regras/pokemon.json, cada resposta tirada da página citada (em geral o artigo da obra na Wikipedia); onde a página não traz a informação, a resposta diz isso.",
  R12: "Feito na v5.90: as 12 regras do mundo de digimon em canone/regras/digimon.json, cada resposta tirada da página citada (em geral o artigo da obra na Wikipedia); onde a página não traz a informação, a resposta diz isso.",
  R13: "Feito na v5.90: as 12 regras do mundo de yu-gi-oh em canone/regras/yu-gi-oh.json, cada resposta tirada da página citada (em geral o artigo da obra na Wikipedia); onde a página não traz a informação, a resposta diz isso.",
  R14: "Feito na v5.90: as 12 regras do mundo de zatch-bell em canone/regras/zatch-bell.json, cada resposta tirada da página citada (em geral o artigo da obra na Wikipedia); onde a página não traz a informação, a resposta diz isso.",
  R15: "Feito na v5.90: as 12 regras do mundo de code-geass em canone/regras/code-geass.json, cada resposta tirada da página citada (em geral o artigo da obra na Wikipedia); onde a página não traz a informação, a resposta diz isso.",
  R16: "Feito na v5.90: as 12 regras do mundo de berserk em canone/regras/berserk.json, cada resposta tirada da página citada (em geral o artigo da obra na Wikipedia); onde a página não traz a informação, a resposta diz isso.",
  R17: "Feito na v5.90: as 12 regras do mundo de basilisk em canone/regras/basilisk.json, cada resposta tirada da página citada (em geral o artigo da obra na Wikipedia); onde a página não traz a informação, a resposta diz isso.",
  R18: "Feito na v5.90: as 12 regras do mundo de hells-paradise em canone/regras/hells-paradise.json, cada resposta tirada da página citada (em geral o artigo da obra na Wikipedia); onde a página não traz a informação, a resposta diz isso.",
  R19: "Feito na v5.90: as 12 regras do mundo de hunter-x-hunter em canone/regras/hunter-x-hunter.json, cada resposta tirada da página citada (em geral o artigo da obra na Wikipedia); onde a página não traz a informação, a resposta diz isso.",
  R20: "Feito na v5.90: as 12 regras do mundo de toriko em canone/regras/toriko.json, cada resposta tirada da página citada (em geral o artigo da obra na Wikipedia); onde a página não traz a informação, a resposta diz isso.",
  R21: "Feito na v5.90: as 12 regras do mundo de prison-school em canone/regras/prison-school.json, cada resposta tirada da página citada (em geral o artigo da obra na Wikipedia); onde a página não traz a informação, a resposta diz isso.",
  R22: "Feito na v5.90: as 12 regras do mundo de rosario-vampire em canone/regras/rosario-vampire.json, cada resposta tirada da página citada (em geral o artigo da obra na Wikipedia); onde a página não traz a informação, a resposta diz isso.",
  R23: "Feito na v5.90: as 12 regras do mundo de negima em canone/regras/negima.json, cada resposta tirada da página citada (em geral o artigo da obra na Wikipedia); onde a página não traz a informação, a resposta diz isso.",
  R24: "Feito na v5.90: as 12 regras do mundo de lord-of-mysteries em canone/regras/lord-of-mysteries.json, cada resposta tirada da página citada (em geral o artigo da obra na Wikipedia); onde a página não traz a informação, a resposta diz isso.",
  R25: "Feito na v5.90: as 12 regras do mundo de sakamoto-days em canone/regras/sakamoto-days.json, cada resposta tirada da página citada (em geral o artigo da obra na Wikipedia); onde a página não traz a informação, a resposta diz isso.",
  R26: "Feito na v5.90: as 12 regras do mundo de mirai-nikki em canone/regras/mirai-nikki.json, cada resposta tirada da página citada (em geral o artigo da obra na Wikipedia); onde a página não traz a informação, a resposta diz isso.",
  R27: "Feito na v5.90: as 12 regras do mundo de spy-x-family em canone/regras/spy-x-family.json, cada resposta tirada da página citada (em geral o artigo da obra na Wikipedia); onde a página não traz a informação, a resposta diz isso.",
  R28: "Feito na v5.90: as 12 regras do mundo de black-clover em canone/regras/black-clover.json, cada resposta tirada da página citada (em geral o artigo da obra na Wikipedia); onde a página não traz a informação, a resposta diz isso.",
  R29: "Feito na v5.90: as 12 regras do mundo de yu-yu-hakusho em canone/regras/yu-yu-hakusho.json, cada resposta tirada da página citada (em geral o artigo da obra na Wikipedia); onde a página não traz a informação, a resposta diz isso.",
  R30: "Feito na v5.90: as 12 regras do mundo de jojo em canone/regras/jojo.json, cada resposta tirada da página citada (em geral o artigo da obra na Wikipedia); onde a página não traz a informação, a resposta diz isso.",
  R31: "Feito na v5.90: as 12 regras do mundo de highschool-of-the-dead em canone/regras/highschool-of-the-dead.json, cada resposta tirada da página citada (em geral o artigo da obra na Wikipedia); onde a página não traz a informação, a resposta diz isso.",
  R32: "Feito na v5.90: as 12 regras do mundo de cardcaptor-sakura em canone/regras/cardcaptor-sakura.json, cada resposta tirada da página citada (em geral o artigo da obra na Wikipedia); onde a página não traz a informação, a resposta diz isso.",
  R33: "Feito na v5.90: as 12 regras do mundo de inuyasha em canone/regras/inuyasha.json, cada resposta tirada da página citada (em geral o artigo da obra na Wikipedia); onde a página não traz a informação, a resposta diz isso.",
  R34: "Feito na v5.90: as 12 regras do mundo de rurouni-kenshin em canone/regras/rurouni-kenshin.json, cada resposta tirada da página citada (em geral o artigo da obra na Wikipedia); onde a página não traz a informação, a resposta diz isso.",
  R35: "Feito na v5.90: as 12 regras do mundo de akame-ga-kill em canone/regras/akame-ga-kill.json, cada resposta tirada da página citada (em geral o artigo da obra na Wikipedia); onde a página não traz a informação, a resposta diz isso.",
  R36: "Feito na v5.90: as 12 regras do mundo de overlord em canone/regras/overlord.json, cada resposta tirada da página citada (em geral o artigo da obra na Wikipedia); onde a página não traz a informação, a resposta diz isso.",
  R37: "Feito na v5.90: as 12 regras do mundo de magi em canone/regras/magi.json, cada resposta tirada da página citada (em geral o artigo da obra na Wikipedia); onde a página não traz a informação, a resposta diz isso.",
  R38: "Feito na v5.90: as 12 regras do mundo de astra-lost-in-space em canone/regras/astra-lost-in-space.json, cada resposta tirada da página citada (em geral o artigo da obra na Wikipedia); onde a página não traz a informação, a resposta diz isso.",
  R39: "Feito na v5.90: as 12 regras do mundo de chobits em canone/regras/chobits.json, cada resposta tirada da página citada (em geral o artigo da obra na Wikipedia); onde a página não traz a informação, a resposta diz isso.",
  R40: "Feito na v5.90: as 12 regras do mundo de fullmetal-alchemist em canone/regras/fullmetal-alchemist.json, cada resposta tirada da página citada (em geral o artigo da obra na Wikipedia); onde a página não traz a informação, a resposta diz isso.",
  D01: "Feito na v5.90: núcleo de Cowboy Bebop (52 personagens, 33 eventos, as 26 sessões, o filme entre as sessões 22 e 23 e o mangá de Yutaka Nanten), pela Wikipedia (obra, episódios e personagens), com as regras do mundo.",
  E01: "Feito na v5.90: Cowboy Bebop no nível B (elenco de 52 contra os 39 nomes da lista de personagens, 4 arcos com 5 ou mais eventos, 31 termos); a série da Netflix e Shooting Star ficam sem divergência registrada.",
  D06: "Feito na v5.90: núcleo de Matrix (39 personagens, 34 eventos dos quatro filmes, Animatrix com eventos próprios, jogos e quadrinhos), pelas páginas da franquia e de cada filme, com as regras do mundo.",
  E06: "Feito na v5.90: Matrix no nível B (39 personagens nomeados, cada filme com 5 ou mais eventos, 30 termos).",
  A01: 'Feito na v5.90: módulo regras (canone/franquias/<id>/regras.json) com as 12 perguntas fixas de PERGUNTAS_REGRAS (sobrenatural, fonte do poder, aquisição, custo, limites, quem pode, herança, tecnologia, morte, tempo e dimensões, divindades, espécies); o validador recusa pergunta desconhecida, resposta vazia, regra sem fonte e sistema inexistente; a cobertura ganhou o nível R; L.regra no _base.py.',
  A02: 'Feito na v5.90: tipos de obra quadrinho, livro, peca, tokusatsu, animacao e serie; Terras do multiverso são continuidades, e um reboot é continuidade divergente a partir de um evento (testado com duas Terras e um relançamento).',
  A03: 'Feito na v5.90: grupos de franquias em canone/grupos/<id>.json (membros, fontes e pontes canônicas entre membros), com validador em tools/canone/lib-grupos.mjs; compilarCrossover({ grupos }) leva as pontes do par de mundos para o manifesto (sem grupos, a saída é a mesma de antes).',
};
export const DISPENSAS_CB = Object.freeze({});
export const NAO_HOMOLOGADAS_CB = Object.freeze({});
const ARQ_TESTE = { A: 'fase-a', R: 'regras-do-mundo', D: 'franquias-nucleo', E: 'franquias-aprofundamento', F: 'catalogos', G: 'crossover', H: 'encerramento' };
const DOD = 'Definição de concluído: teste positivo e negativo, dados com fonte por afirmação, validador sem erro, textos de controle do piloto inalterados quando o gerador não muda';
export function tarefasCB() {
  const base = FONTE_CB.tarefas.map((t) => ({ ...t, dependencias: [...t.dependencias] }));
  const por = new Map(base.map((t) => [t.id, t]));
  for (const id of [...Object.keys(DISPENSAS_CB), ...Object.keys(NAO_HOMOLOGADAS_CB)]) for (const t of base) { const i = t.dependencias.indexOf(id); if (i >= 0) { t.dependencias.splice(i, 1); (t.semDependenciaDispensada ||= []).push(id); } }
  const nivel = new Map(); const niv = (id) => { if (nivel.has(id)) return nivel.get(id); const t = por.get(id); const n = 1 + Math.max(0, ...t.dependencias.map(niv)); nivel.set(id, n); return n; };
  return base.map((t) => {
    const f = FONTE_CB.fases[t.fase]; const idp = PREFIXO_CB + t.id;
    return {
      id: idp, programa: 'CB', refPrompt: t.id, fase: PREFIXO_CB + t.fase, titulo: t.tarefa, descricao: `${f.titulo}: ${t.tarefa}. Aceite mínimo: ${t.aceite}.`,
      categoria: f.titulo, tipo: 'macrotarefa', origem: 'pedido', prioridade: t.prioridade, onda: niv(t.id), legado: [],
      dependencias: t.dependencias.map((d) => PREFIXO_CB + d), ...(t.semDependenciaDispensada ? { semDependenciaDispensada: t.semDependenciaDispensada.map((d) => PREFIXO_CB + d) } : {}),
      ...(DISPENSAS_CB[t.id] ? { dispensa: DISPENSAS_CB[t.id] } : {}), ...(NAO_HOMOLOGADAS_CB[t.id] ? { naoHomologada: NAO_HOMOLOGADAS_CB[t.id] } : {}),
      subtarefas: [], criteriosAceitacao: [t.aceite, DOD], testesObrigatorios: [`tests/cb/${ARQ_TESTE[t.fase]}.test.js › ${idp} ${t.aceite}`],
      arquivosAfetados: f.areas.split(/,\s*/).map((a) => (/\.js$/.test(a) && !a.includes('/') ? 'engine/src/' + a : a)),
      riscos: [/^[G]/.test(t.fase) ? 'pode mudar o texto gerado: atrás de opção até o A/B aprovar; textos de controle conferidos' : 'dado errado ou sem fonte: validador, fonte por afirmação e auditoria de amostra'],
      migracao: null, rollback: 'reverter o commit; a base canônica é dado versionado e o gerador padrão não depende dela',
      estimativaComplexidade: /^[DER]/.test(t.fase) ? 4 : t.prioridade === 'P2' ? 3 : 3,
      notas: SITUACAO_CB[t.id] || null, estado: 'pendente', evidencias: [],
    };
  });
}
export function requisitosCB(tarefas) {
  const R = [];
  for (const [f, x] of Object.entries(FONTE_CB.fases)) R.push({ id: 'REQ-CB-' + f, origem: 'pedido do dono 2026-12-27 · ' + f, titulo: `${x.titulo} (${x.prioridade})`, tarefas: tarefas.filter((t) => t.fase === PREFIXO_CB + f).map((t) => t.id), obrigatorio: x.prioridade !== 'P2' });
  const rig = [
    ['Regras do mundo (poderes, magia, como funcionam) registradas em todo universo, de qualquer mídia', ['A01', ...FONTE_CB.regrasEmFranquiasCA.map((_, i) => 'R' + String(i + 1).padStart(2, '0'))]],
    ['Quadrinhos, livros, filmes, tokusatsu e jogos com continuidades próprias', ['A02', 'A03', 'F04', 'F05']],
    ['Informações do mangá em toda franquia que tem mangá', ['F02', 'F03']],
    ['Toda afirmação com fonte, auditada por revisores separados', ['H01', 'H05']],
  ];
  rig.forEach(([titulo, ids], i) => R.push({ id: `REQ-CB-CR-${String(i + 1).padStart(2, '0')}`, origem: 'pedido do dono 2026-12-27 · critérios', titulo, tarefas: ids.map((x) => PREFIXO_CB + x), obrigatorio: true }));
  return R;
}
