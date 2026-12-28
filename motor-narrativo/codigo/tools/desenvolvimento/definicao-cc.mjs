/**
 * Programa CC (2026-12-28): jogos de luta e mangás de artes marciais (Street Fighter, The King of Fighters, Darkstalkers, Kenichi e Baki).
 * Fonte: docs/desenvolvimento/fontes/Grafo-Canone-Luta.json (gerada por tools/canone/gerar-fonte-grafo-cc.mjs a partir do pedido do dono).
 * Mesmo formato de tarefa dos programas CA e CB; o estado e as evidências moram no grafo.
 */
import { readFileSync } from 'node:fs';
const RAIZ = new URL('../../', import.meta.url).pathname;
export const FONTE_CC = JSON.parse(readFileSync(RAIZ + 'docs/desenvolvimento/fontes/Grafo-Canone-Luta.json', 'utf8'));
export const PREFIXO_CC = 'CC-';
export const SITUACAO_CC = {
  H05: "encerramento: 25 tarefas CC com dependências dentro do programa, 24 concluídas com evidência que existe; nas cinco franquias todo registro cita fonte do manifesto; validador sem erro",
  A01: "tools/canone/lib-jogos.mjs: validarCatalogoJogos confere ordem da história única, ano, fonte e eventos da continuidade principal, e recusa final não canônico na principal; o catálogo de Street Fighter tem a ordem da história (1987, 1995, 1991, 2008, 2016, 1997, 2023) diferente da de lançamento",
  D01: "street-fighter ingerido (canone/lotes/street-fighter.py): 93 personagens, 40 eventos na ordem da história (SF, Alpha, II, IV, V, III, 6), Ansatsuken e Satsui no Hado, Shadaloo, S.I.N., Illuminati, regras do mundo do ki; adaptações como continuidades sem divergência registrada; nível A",
  D02: "king-of-fighters ingerido: 93 personagens, 29 eventos das sagas Orochi, NESTS, Ash e Nova Era, clãs Kusanagi, Yagami e Yata, regras do mundo do sangue dos clãs; nível A",
  D03: "darkstalkers ingerido: 37 personagens, 25 eventos (história do Makai, Night Warriors, Vampire Savior), 16 espécies, casas nobres e classes; nível A",
  D04: "kenichi ingerido: 72 personagens, 25 eventos das sagas de Ragnarok e de Yami/YOMI até o Sol Poente Eterno, com anime e OVAs como continuidades com eventos próprios; nível A",
  D05: "baki ingerido: 67 personagens, 23 eventos das sagas Grappler Baki, Baki, Hanma Baki, Baki-Dou, Bakidou e Baki Rahen; nível A",
  E01: "street-fighter no nível B: elenco igual ao citado, arcos com 5+ eventos encadeados, glossário de 31 termos",
  E02: "king-of-fighters no nível B: elenco igual ao citado, arcos das quatro sagas, glossário de 31 termos",
  E03: "darkstalkers no nível B: elenco igual ao citado, três arcos, glossário de 31 termos",
  E04: "kenichi no nível B: elenco igual ao citado, três arcos, glossário de 31 termos",
  E05: "baki no nível B: elenco igual ao citado, quatro arcos, glossário de 31 termos",
  F01: "canone/catalogos-cc/street-fighter.json: sete jogos na ordem da história com enredo, elenco e ano, conceitos (Hado, Satsui, Psycho Power, Shadaloo) e 12 adaptações ligadas às continuidades",
  F02: "canone/catalogos-cc/king-of-fighters.json: 15 jogos com saga, enredo, times e lutadores; clãs; ligações com Fatal Fury, Art of Fighting, Ikari Warriors e Psycho Soldier",
  F03: "canone/catalogos-cc/darkstalkers.json: três jogos com enredo, os três altos nobres, as sete famílias nobres, as classes, as espécies com o elenco e as adaptações",
  F04: "canone/catalogos-cc/kenichi.json: seis mestres de Ryozanpaku, os Nove Punhos com os símbolos, a Lâmina Hachiou, YOMI, os Oito Punhos de Ragnarok, níveis e a comparação entre mangá, anime e OVAs",
  F05: "canone/catalogos-cc/baki.json: seis sagas com anos, volumes, enredo e animes, a família Hanma e os cinco condenados",
  F06: "canone/catalogos-cc/midias.json: toda obra em mangá, anime, quadrinho ou romance das cinco franquias com a continuidade e eventos próprios ou sem divergência registrada com fonte",
  G01: "canone/crossover/familias-cc.json (97 franquias; as 92 do CB iguais) e compatibilidade-cc.json (tools/canone/gerar-familias-cc.mjs): 9312 pares, converter 2580, enfraquecer 6348, proibir 384, com o motivo pelas regras do mundo dos dois lados",
  G02: "as cinco franquias do CC compilam um capítulo de transmigração ou reencarnação, passam no validador e respeitam marcos e elenco vivo no corte",
  G03: "tools/canone/demo-cc.mjs: Ren, lutador de Street Fighter, vai a Darkstalkers e a Baki (o Hado enfraquece nos dois), com memória e inventário acumulados (docs/desenvolvimento/execucoes/cc-g03/VIAGEM.md)",
  H01: "auditoria por três revisores separados de 45 afirmações (três eventos, três personagens e três regras de cada franquia): 38 confirmadas de primeira (84,4%), 7 parciais corrigidas nos lotes (canone/auditoria/auditoria-cc-h01.json)",
  H02: "verificador de consistência sem contradição nas 97 franquias",
  H03: "docs/desenvolvimento/RELATORIO_FINAL_CC.md gerado por tools/canone/relatorio-final-cc.mjs, sem número escrito à mão",
  H04: "manual do autor com a seção 13 (jogos de luta e mangás de artes marciais) e o exemplo exemplos/canone/manual-autor-cc.mjs, que roda em Street Fighter",
};
export const DISPENSAS_CC = Object.freeze({});
export const NAO_HOMOLOGADAS_CC = Object.freeze({});
const ARQ_TESTE = { A: 'fase-a', D: 'franquias-nucleo', E: 'franquias-aprofundamento', F: 'catalogos', G: 'crossover', H: 'encerramento' };
const DOD = 'Definição de concluído: teste positivo e negativo, dados com fonte por afirmação, validador sem erro, textos de controle do piloto inalterados quando o gerador não muda';
export function tarefasCC() {
  const base = FONTE_CC.tarefas.map((t) => ({ ...t, dependencias: [...t.dependencias] }));
  const por = new Map(base.map((t) => [t.id, t]));
  for (const id of [...Object.keys(DISPENSAS_CC), ...Object.keys(NAO_HOMOLOGADAS_CC)]) for (const t of base) { const i = t.dependencias.indexOf(id); if (i >= 0) { t.dependencias.splice(i, 1); (t.semDependenciaDispensada ||= []).push(id); } }
  const nivel = new Map(); const niv = (id) => { if (nivel.has(id)) return nivel.get(id); const t = por.get(id); const n = 1 + Math.max(0, ...t.dependencias.map(niv)); nivel.set(id, n); return n; };
  return base.map((t) => {
    const f = FONTE_CC.fases[t.fase]; const idp = PREFIXO_CC + t.id;
    return {
      id: idp, programa: 'CC', refPrompt: t.id, fase: PREFIXO_CC + t.fase, titulo: t.tarefa, descricao: `${f.titulo}: ${t.tarefa}. Aceite mínimo: ${t.aceite}.`,
      categoria: f.titulo, tipo: 'macrotarefa', origem: 'pedido', prioridade: t.prioridade, onda: niv(t.id), legado: [],
      dependencias: t.dependencias.map((d) => PREFIXO_CC + d), ...(t.semDependenciaDispensada ? { semDependenciaDispensada: t.semDependenciaDispensada.map((d) => PREFIXO_CC + d) } : {}),
      ...(DISPENSAS_CC[t.id] ? { dispensa: DISPENSAS_CC[t.id] } : {}), ...(NAO_HOMOLOGADAS_CC[t.id] ? { naoHomologada: NAO_HOMOLOGADAS_CC[t.id] } : {}),
      subtarefas: [], criteriosAceitacao: [t.aceite, DOD], testesObrigatorios: [`tests/cc/${ARQ_TESTE[t.fase]}.test.js › ${idp} ${t.aceite}`],
      arquivosAfetados: f.areas.split(/,\s*/).map((a) => (/\.js$/.test(a) && !a.includes('/') ? 'engine/src/' + a : a)),
      riscos: [/^[G]/.test(t.fase) ? 'pode mudar o texto gerado: atrás de opção até o A/B aprovar; textos de controle conferidos' : 'dado errado ou sem fonte: validador, fonte por afirmação e auditoria de amostra'],
      migracao: null, rollback: 'reverter o commit; a base canônica é dado versionado e o gerador padrão não depende dela',
      estimativaComplexidade: /^[DER]/.test(t.fase) ? 4 : t.prioridade === 'P2' ? 3 : 3,
      notas: SITUACAO_CC[t.id] || null, estado: 'pendente', evidencias: [],
    };
  });
}
export function requisitosCC(tarefas) {
  const R = [];
  for (const [f, x] of Object.entries(FONTE_CC.fases)) R.push({ id: 'REQ-CC-' + f, origem: 'pedido do dono 2026-12-28 · ' + f, titulo: `${x.titulo} (${x.prioridade})`, tarefas: tarefas.filter((t) => t.fase === PREFIXO_CC + f).map((t) => t.id), obrigatorio: x.prioridade !== 'P2' });
  const rig = [
    ['Street Fighter, The King of Fighters, Darkstalkers, Kenichi e Baki com todas as mídias (jogos, anime, mangá, filmes)', [...FONTE_CC.franquias.map((_, i) => 'D' + String(i + 1).padStart(2, '0')), 'F06']],
    ['Linha do tempo dos jogos de luta na ordem da história', ['A01', 'F01', 'F02', 'F03']],
    ['Regras do mundo (ki, Hado, magia, artes marciais) registradas em cada universo', FONTE_CC.franquias.map((_, i) => 'D' + String(i + 1).padStart(2, '0'))],
    ['Toda afirmação com fonte, auditada por revisores separados', ['H01', 'H05']],
  ];
  rig.forEach(([titulo, ids], i) => R.push({ id: `REQ-CC-CR-${String(i + 1).padStart(2, '0')}`, origem: 'pedido do dono 2026-12-28 · critérios', titulo, tarefas: ids.map((x) => PREFIXO_CC + x), obrigatorio: true }));
  return R;
}
