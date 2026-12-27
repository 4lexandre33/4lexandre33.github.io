/**
 * Programa CA (2026-12-26): base canônica de animes, gatilhos em níveis e cadeia causal narrativa.
 * Fonte: docs/desenvolvimento/fontes/Grafo-Canone-Animes.json (gerada por tools/canone/gerar-fonte-grafo-ca.mjs a partir do
 * pedido do dono). Mesmo formato de tarefa do programa MN; o estado e as evidências moram no grafo.
 */
import { readFileSync } from 'node:fs';
const RAIZ = new URL('../../', import.meta.url).pathname;
export const FONTE_CA = JSON.parse(readFileSync(RAIZ + 'docs/desenvolvimento/fontes/Grafo-Canone-Animes.json', 'utf8'));
export const PREFIXO_CA = 'CA-';
export const SITUACAO_CA = {
  D07: 'Feito na v5.78: núcleo de The Seven Deadly Sins (canone/lotes e canone/franquias), com fontes da Wikipedia; nível A completo pela cobertura.',
  D08: 'Feito na v5.78: núcleo de One Piece (canone/lotes e canone/franquias), com fontes da Wikipedia; nível A completo pela cobertura.',
  D09: 'Feito na v5.78: núcleo de Sekirei (canone/lotes e canone/franquias), com fontes da Wikipedia; nível A completo pela cobertura.',
  D10: 'Feito na v5.78: núcleo de Neon Genesis Evangelion (canone/lotes e canone/franquias), com fontes da Wikipedia; nível A completo pela cobertura.',
  D11: 'Feito na v5.78: núcleo de Pokémon (jogos e anime; espécies da PokeAPI) (canone/lotes e canone/franquias), com fontes da Wikipedia; nível A completo pela cobertura.',
  D12: 'Feito na v5.78: núcleo de Digimon (Adventure, 02 e Tamers) (canone/lotes e canone/franquias), com fontes da Wikipedia; nível A completo pela cobertura.',
  D13: 'Feito na v5.78: núcleo de Yu-Gi-Oh! (canone/lotes e canone/franquias), com fontes da Wikipedia; nível A completo pela cobertura.',
  D14: 'Feito na v5.78: núcleo de Zatch Bell! (canone/lotes e canone/franquias), com fontes da Wikipedia; nível A completo pela cobertura.',
  D15: 'Feito na v5.78: núcleo de Code Geass (canone/lotes e canone/franquias), com fontes da Wikipedia; nível A completo pela cobertura.',
  D16: 'Feito na v5.78: núcleo de Berserk (canone/lotes e canone/franquias), com fontes da Wikipedia; nível A completo pela cobertura.',
  D17: 'Feito na v5.78: núcleo de Basilisk (canone/lotes e canone/franquias), com fontes da Wikipedia; nível A completo pela cobertura.',
  D18: "Feito na v5.78: núcleo de Hell's Paradise (canone/lotes e canone/franquias), com fontes da Wikipedia; nível A completo pela cobertura.",
  A01: 'Feito na v5.78: docs/desenvolvimento/ANALISE_CADEIA_CAUSAL.md — a cadeia do dono fica, com 5 etapas acrescentadas (disposição, percepção, avaliação, plano, reação), conflito antecipado ou encontrado, resultado separado de consequência, e o laço consequência → gatilho.',
  A02: 'Feito na v5.78: engine/src/cadeia-narrativa.js — 12 etapas, ordem parcial, motivo com raiz na disposição, desfecho de Swain, consequência com dimensão e prazo; validarRede confere as ligações entre cadeias.',
  A03: 'Feito na v5.78: explicarEvento monta a cadeia de um evento real do diário; cada etapa diz se foi registrada, inferida (com a regra) ou está ausente (com o motivo).',
  B01: 'Feito na v5.78: engine/src/gatilhos.js — níveis G0 a G5, vários pais, pai sempre mais abstrato, sem ciclo, todo gatilho chega a um primitivo; tropo G2 precisa de pai G1.',
  B02: 'Feito na v5.78: canone/gatilhos/g0.json — 18 primitivos com avaliações, fontes motivacionais, desejos, objetivos, conflitos, desfechos e consequências que apontam para outros primitivos.',
  B03: 'Feito na v5.78: canone/gatilhos/g1.json — 155 situações arquetípicas ligadas a G0.',
  B04: 'Feito na v5.78: canone/gatilhos/g2.json — 130 tropos (transmigração, reencarnação, isekai, inserção, regressão, crossover, batalha, mecha, horror, jogo mortal, monstros parceiros, cartas, espionagem, romance e outros).',
  B05: 'Feito na v5.78: generalizar, concretizar pelo universo, transpor entre franquias (sobe até onde ainda faz sentido e desce no destino), sugerir e instanciar (G5).',
  C01: 'Feito na v5.78: engine/src/canone-base.js — formato 1 da franquia (13 módulos), validador com integridade referencial, fonte e continuidade por afirmação, causa antes do efeito e ninguém agindo depois de morrer.',
  C02: 'Feito na v5.78: tools/canone/lib-canone.mjs (ingerir sem duplicar, gravar, carregar) e tools/canone/ingerir-pokeapi.mjs (1.025 espécies de Pokémon do banco aberto da PokeAPI).',
  C03: 'Feito na v5.78: coberturaFranquia (níveis A, B e C) e tools/canone/cobertura.mjs → COBERTURA_CANONE.md.',
  C04: 'Feito na v5.78: engine/src/canone-compilar.js — pacote de enredo genérico a partir de um ponto de corte: elenco vivo, lugares com sentidos, regras, objetos e os próximos marcos canônicos; gera capítulo.',
  C05: 'Feito na v5.78: estadoNoPonto — quem existe, está vivo, onde, com que afiliação e poder depois de um evento, em qualquer continuidade (divergentes herdam a principal até divergir).',
  C06: 'Feito na v5.78: modos de entrada transmigração, reencarnação, inserção, troca de corpo, invocação e regressão no compilador.',
  C07: 'Feito na v5.78: eras com âncora antes, durante e depois da obra; linhaDasEras ordena do início dos tempos ao epílogo.',
  D01: 'Feito na v5.78: núcleo de Jujutsu Kaisen (canone/lotes e canone/franquias), com fontes da Wikipedia; nível A completo pela cobertura.',
  D02: 'Feito na v5.78: núcleo de Dragon Ball (canone/lotes e canone/franquias), com fontes da Wikipedia; nível A completo pela cobertura.',
  D03: 'Feito na v5.78: núcleo de Naruto e Boruto (canone/lotes e canone/franquias), com fontes da Wikipedia; nível A completo pela cobertura.',
  D04: 'Feito na v5.78: núcleo de Bleach (canone/lotes e canone/franquias), com fontes da Wikipedia; nível A completo pela cobertura.',
  D05: 'Feito na v5.78: núcleo de Demon Slayer (canone/lotes e canone/franquias), com fontes da Wikipedia; nível A completo pela cobertura.',
  D06: 'Feito na v5.78: núcleo de My Hero Academia (canone/lotes e canone/franquias), com fontes da Wikipedia; nível A completo pela cobertura.',
};
export const DISPENSAS_CA = Object.freeze({});
export const NAO_HOMOLOGADAS_CA = Object.freeze({});
const ARQ_TESTE = { A: 'fase-a', B: 'fase-b', C: 'fase-c', D: 'franquias-nucleo', E: 'franquias-aprofundamento', F: 'catalogos', G: 'crossover', H: 'encerramento' };
const DOD = 'Definição de concluído: teste positivo e negativo, dados com fonte por afirmação, validador sem erro, textos de controle do piloto inalterados quando o gerador não muda';
export function tarefasCA() {
  const base = FONTE_CA.tarefas.map((t) => ({ ...t, dependencias: [...t.dependencias] }));
  const por = new Map(base.map((t) => [t.id, t]));
  for (const id of [...Object.keys(DISPENSAS_CA), ...Object.keys(NAO_HOMOLOGADAS_CA)]) for (const t of base) { const i = t.dependencias.indexOf(id); if (i >= 0) { t.dependencias.splice(i, 1); (t.semDependenciaDispensada ||= []).push(id); } }
  const nivel = new Map(); const niv = (id) => { if (nivel.has(id)) return nivel.get(id); const t = por.get(id); const n = 1 + Math.max(0, ...t.dependencias.map(niv)); nivel.set(id, n); return n; };
  return base.map((t) => {
    const f = FONTE_CA.fases[t.fase]; const idp = PREFIXO_CA + t.id;
    return {
      id: idp, programa: 'CA', refPrompt: t.id, fase: PREFIXO_CA + t.fase, titulo: t.tarefa, descricao: `${f.titulo}: ${t.tarefa}. Aceite mínimo: ${t.aceite}.`,
      categoria: f.titulo, tipo: 'macrotarefa', origem: 'pedido', prioridade: t.prioridade, onda: niv(t.id), legado: [],
      dependencias: t.dependencias.map((d) => PREFIXO_CA + d), ...(t.semDependenciaDispensada ? { semDependenciaDispensada: t.semDependenciaDispensada.map((d) => PREFIXO_CA + d) } : {}),
      ...(DISPENSAS_CA[t.id] ? { dispensa: DISPENSAS_CA[t.id] } : {}), ...(NAO_HOMOLOGADAS_CA[t.id] ? { naoHomologada: NAO_HOMOLOGADAS_CA[t.id] } : {}),
      subtarefas: [], criteriosAceitacao: [t.aceite, DOD], testesObrigatorios: [`tests/ca/${ARQ_TESTE[t.fase]}.test.js › ${idp} ${t.aceite}`],
      arquivosAfetados: f.areas.split(/,\s*/).map((a) => (/\.js$/.test(a) && !a.includes('/') ? 'engine/src/' + a : a)),
      riscos: [/^[ABG]/.test(t.fase) ? 'pode mudar o texto gerado: atrás de opção até o A/B aprovar; textos de controle conferidos' : 'dado errado ou sem fonte: validador, fonte por afirmação e auditoria de amostra'],
      migracao: null, rollback: 'reverter o commit; a base canônica é dado versionado e o gerador padrão não depende dela',
      estimativaComplexidade: /^[DE]/.test(t.fase) ? 4 : t.prioridade === 'P2' ? 3 : 3,
      notas: SITUACAO_CA[t.id] || null, estado: 'pendente', evidencias: [],
    };
  });
}
export function requisitosCA(tarefas) {
  const R = [];
  for (const [f, x] of Object.entries(FONTE_CA.fases)) R.push({ id: 'REQ-CA-' + f, origem: 'pedido do dono 2026-12-26 · ' + f, titulo: `${x.titulo} (${x.prioridade})`, tarefas: tarefas.filter((t) => t.fase === PREFIXO_CA + f).map((t) => t.id), obrigatorio: x.prioridade !== 'P2' });
  const rig = [
    ['Toda afirmação canônica tem fonte e a continuidade de onde vem', ['C01', 'H01', 'H05']],
    ['Gatilhos em níveis do abstrato ao concreto, todos ligados a um primitivo', ['B01', 'B02', 'B03', 'B04', 'B05']],
    ['A cadeia causal explica cada evento motivado, do gatilho às consequências', ['A01', 'A02', 'A03', 'G05']],
    ['Crossover possível entre quaisquer franquias da base', ['G01', 'G02', 'G04']],
    ['Linha do tempo de cada franquia do início dos tempos ao ponto mais recente', ['C07', 'F08', 'H02']],
  ];
  rig.forEach(([titulo, ids], i) => R.push({ id: `REQ-CA-CR-${String(i + 1).padStart(2, '0')}`, origem: 'pedido do dono 2026-12-26 · critérios', titulo, tarefas: ids.map((x) => PREFIXO_CA + x), obrigatorio: true }));
  return R;
}
