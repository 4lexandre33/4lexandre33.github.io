/**
 * Programa CD (2026-12-28 14:00): a lista de 38 animes do dono — 14 franquias novas e a revisão das 24 que já estavam na base.
 * Fonte: docs/desenvolvimento/fontes/Grafo-Canone-Lista38.json (gerada por tools/canone/gerar-fonte-grafo-cd.mjs a partir do pedido do dono).
 * Mesmo formato de tarefa dos programas CA e CB; o estado e as evidências moram no grafo.
 */
import { readFileSync } from 'node:fs';
const RAIZ = new URL('../../', import.meta.url).pathname;
export const FONTE_CD = JSON.parse(readFileSync(RAIZ + 'docs/desenvolvimento/fontes/Grafo-Canone-Lista38.json', 'utf8'));
export const PREFIXO_CD = 'CD-';
export const SITUACAO_CD = {
  A01: "triagem dos 38 títulos gerada por tools/canone/triagem-cd.mjs em docs/desenvolvimento/TRIAGEM_CD.md: 24 já na base, 14 novos",
  D01: "lote canone/lotes/to-love-ru.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos",
  E01: "aprofundamento de to-love-ru: todas as obras como continuidades, nível B completo",
  D02: "lote canone/lotes/black-lagoon.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos",
  E02: "aprofundamento de black-lagoon: todas as obras como continuidades, nível B completo",
  D03: "lote canone/lotes/black-cat.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos",
  E03: "aprofundamento de black-cat: todas as obras como continuidades, nível B completo",
  D04: "lote canone/lotes/dance-in-the-vampire-bund.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos",
  E04: "aprofundamento de dance-in-the-vampire-bund: todas as obras como continuidades, nível B completo",
  D05: "lote canone/lotes/ghost-in-the-shell.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos",
  E05: "aprofundamento de ghost-in-the-shell: todas as obras como continuidades, nível B completo",
  D06: "lote canone/lotes/konosuba.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos",
  E06: "aprofundamento de konosuba: todas as obras como continuidades, nível B completo",
  D07: "lote canone/lotes/noblesse.py com 8 fontes; na v5.96 ganhou as temporadas finais e o epílogo pela wiki Fandom e por uma sinopse do epílogo; a batalha final contra Titan segue sem fonte acessível",
  E07: "aprofundamento de noblesse: todas as obras como continuidades, nível B completo",
  D08: "lote canone/lotes/danmachi.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos",
  E08: "aprofundamento de danmachi: todas as obras como continuidades, nível B completo",
  D09: "lote canone/lotes/tokyo-ghoul.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos",
  E09: "aprofundamento de tokyo-ghoul: todas as obras como continuidades, nível B completo",
  D10: "lote canone/lotes/frieren.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos",
  E10: "aprofundamento de frieren: todas as obras como continuidades, nível B completo",
  D11: "lote canone/lotes/fairy-tail.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos",
  E11: "aprofundamento de fairy-tail: todas as obras como continuidades, nível B completo",
  D12: "lote canone/lotes/freezing.py; na v5.96 a lista de personagens da Wikipedia e o TV Tropes levaram o elenco de 14 para 62 e o mínimo voltou a 25",
  E12: "aprofundamento de freezing: todas as obras como continuidades, nível B completo",
  D13: "lote canone/lotes/solo-leveling.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos",
  E13: "aprofundamento de solo-leveling: todas as obras como continuidades, nível B completo",
  D14: "lote canone/lotes/one-punch-man.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos",
  E14: "aprofundamento de one-punch-man: todas as obras como continuidades, nível B completo",
  M01: "prison-school revisada: obras com continuidade, 4 fontes, nível R; nível A segue em 16 de 20 personagens",
  M02: "chobits revisada: fonte japonesa somada (3 fontes), jogo e OVA registrados; nível A segue em 17 de 20 personagens, que é o que a fonte nomeia",
  M03: "kenichi revisada: obras com continuidade, três ou mais fontes e nível R",
  M04: "pokemon revisada: obras com continuidade, três ou mais fontes e nível R",
  M05: "sekirei revisada: obras com continuidade, três ou mais fontes e nível R",
  M06: "spy-x-family revisada: obras com continuidade, três ou mais fontes e nível R",
  M07: "hells-paradise revisada: obras com continuidade, três ou mais fontes e nível R",
  M08: "cowboy-bebop revisada: obras com continuidade, três ou mais fontes e nível R",
  M09: "rosario-vampire revisada: obras com continuidade, três ou mais fontes e nível R",
  M10: "hunter-x-hunter revisada: obras com continuidade, três ou mais fontes e nível R",
  M11: "akame-ga-kill revisada: obras com continuidade, três ou mais fontes e nível R",
  M12: "fullmetal-alchemist revisada: obras com continuidade, três ou mais fontes e nível R",
  M13: "my-hero-academia revisada: obras com continuidade, três ou mais fontes e nível R",
  M14: "code-geass revisada: obras com continuidade, três ou mais fontes e nível R",
  M15: "mushoku-tensei revisada: obras com continuidade, três ou mais fontes e nível R",
  M16: "jujutsu-kaisen revisada: obras com continuidade, três ou mais fontes e nível R",
  M17: "magi revisada: obras com continuidade, três ou mais fontes e nível R",
  M18: "one-piece revisada: obras com continuidade, três ou mais fontes e nível R",
  M19: "evangelion revisada: obras com continuidade, três ou mais fontes e nível R",
  M20: "naruto revisada: obras com continuidade, três ou mais fontes e nível R",
  M21: "black-clover revisada: obras com continuidade, três ou mais fontes e nível R",
  M22: "nanatsu-no-taizai revisada: obras com continuidade, três ou mais fontes e nível R",
  M23: "bleach revisada: obras com continuidade, três ou mais fontes e nível R",
  M24: "dragon-ball revisada: obras com continuidade, três ou mais fontes e nível R",
  F01: "catálogo de mídias dos 38 títulos em canone/catalogos-cd/midias.json; toda obra numa continuidade",
  F02: "catálogo dos sistemas de poder das 14 novas em canone/catalogos-cd/sistemas.json, ligados à regra fonte-do-poder",
  G01: "famílias e matriz 111×110 em canone/crossover/familias-cd.json e compatibilidade-cd.json; familias-cc.json inalterado",
  G02: "as 14 franquias novas geram capítulo sem erro a partir de uma entrada, com marcos depois do corte",
  G03: "demonstração Frieren → Solo Leveling → One-Punch Man em docs/desenvolvimento/execucoes/cd-g03/",
  H01: "auditoria por quatro revisores separados: 126 afirmações da amostra, 73 confirmadas de primeira (57,9%), 53 corrigidas; mais 19 afirmações novas das terceiras fontes (73,7% de primeira, 5 corrigidas)",
  H02: "verificador sem contradição nas 111 franquias",
  H03: "relatório final gerado em docs/desenvolvimento/RELATORIO_FINAL_CD.md",
  H04: "seção 14 do manual e exemplos/canone/manual-autor-cd.mjs em Frieren",
  H05: "teste de encerramento passa: 62 tarefas concluídas com evidência, as 14 franquias novas validadas e todo registro com fonte",
};
export const DISPENSAS_CD = Object.freeze({});
export const NAO_HOMOLOGADAS_CD = Object.freeze({});
const ARQ_TESTE = { A: 'fase-a', M: 'revisao', D: 'franquias-nucleo', E: 'franquias-aprofundamento', F: 'catalogos', G: 'crossover', H: 'encerramento' };
const DOD = 'Definição de concluído: teste positivo e negativo, dados com fonte por afirmação, validador sem erro, textos de controle do piloto inalterados quando o gerador não muda';
export function tarefasCD() {
  const base = FONTE_CD.tarefas.map((t) => ({ ...t, dependencias: [...t.dependencias] }));
  const por = new Map(base.map((t) => [t.id, t]));
  for (const id of [...Object.keys(DISPENSAS_CD), ...Object.keys(NAO_HOMOLOGADAS_CD)]) for (const t of base) { const i = t.dependencias.indexOf(id); if (i >= 0) { t.dependencias.splice(i, 1); (t.semDependenciaDispensada ||= []).push(id); } }
  const nivel = new Map(); const niv = (id) => { if (nivel.has(id)) return nivel.get(id); const t = por.get(id); const n = 1 + Math.max(0, ...t.dependencias.map(niv)); nivel.set(id, n); return n; };
  return base.map((t) => {
    const f = FONTE_CD.fases[t.fase]; const idp = PREFIXO_CD + t.id;
    return {
      id: idp, programa: 'CD', refPrompt: t.id, fase: PREFIXO_CD + t.fase, titulo: t.tarefa, descricao: `${f.titulo}: ${t.tarefa}. Aceite mínimo: ${t.aceite}.`,
      categoria: f.titulo, tipo: 'macrotarefa', origem: 'pedido', prioridade: t.prioridade, onda: niv(t.id), legado: [],
      dependencias: t.dependencias.map((d) => PREFIXO_CD + d), ...(t.semDependenciaDispensada ? { semDependenciaDispensada: t.semDependenciaDispensada.map((d) => PREFIXO_CD + d) } : {}),
      ...(DISPENSAS_CD[t.id] ? { dispensa: DISPENSAS_CD[t.id] } : {}), ...(NAO_HOMOLOGADAS_CD[t.id] ? { naoHomologada: NAO_HOMOLOGADAS_CD[t.id] } : {}),
      subtarefas: [], criteriosAceitacao: [t.aceite, DOD], testesObrigatorios: [`tests/cd/${ARQ_TESTE[t.fase]}.test.js › ${idp} ${t.aceite}`],
      arquivosAfetados: f.areas.split(/,\s*/).map((a) => (/\.js$/.test(a) && !a.includes('/') ? 'engine/src/' + a : a)),
      riscos: [/^[G]/.test(t.fase) ? 'pode mudar o texto gerado: atrás de opção até o A/B aprovar; textos de controle conferidos' : 'dado errado ou sem fonte: validador, fonte por afirmação e auditoria de amostra'],
      migracao: null, rollback: 'reverter o commit; a base canônica é dado versionado e o gerador padrão não depende dela',
      estimativaComplexidade: /^[DER]/.test(t.fase) ? 4 : t.prioridade === 'P2' ? 3 : 3,
      notas: SITUACAO_CD[t.id] || null, estado: 'pendente', evidencias: [],
    };
  });
}
export function requisitosCD(tarefas) {
  const R = [];
  for (const [f, x] of Object.entries(FONTE_CD.fases)) R.push({ id: 'REQ-CD-' + f, origem: 'pedido do dono 2026-12-28 · ' + f, titulo: `${x.titulo} (${x.prioridade})`, tarefas: tarefas.filter((t) => t.fase === PREFIXO_CD + f).map((t) => t.id), obrigatorio: x.prioridade !== 'P2' });
  const rig = [
    ['As 14 franquias da lista que faltavam, com todas as mídias e as regras do mundo', FONTE_CD.franquias.map((_, i) => 'D' + String(i + 1).padStart(2, '0'))],
    ['Triagem dos 38 títulos: o que já estava na base e o que faltava', ['A01']],
    ['As 24 franquias que já estavam na base revisadas: mídias, fontes e regras do mundo', [...FONTE_CD.existentes.map((_, i) => 'M' + String(i + 1).padStart(2, '0')), 'F01']],
    ['Toda afirmação com fonte, auditada por revisores separados', ['H01', 'H05']],
  ];
  rig.forEach(([titulo, ids], i) => R.push({ id: `REQ-CD-CR-${String(i + 1).padStart(2, '0')}`, origem: 'pedido do dono 2026-12-28 · critérios', titulo, tarefas: ids.map((x) => PREFIXO_CD + x), obrigatorio: true }));
  return R;
}
