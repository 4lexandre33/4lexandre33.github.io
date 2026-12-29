/**
 * Programa CE (2026-12-28 21:33): a segunda lista de animes do dono (46 entradas) — 36 franquias novas, a revisão de duas e cinco exclusões com motivo.
 * Fonte: docs/desenvolvimento/fontes/Grafo-Canone-Lista46.json (gerada por tools/canone/gerar-fonte-grafo-ce.mjs a partir do pedido do dono).
 * Mesmo formato de tarefa dos programas CA e CB; o estado e as evidências moram no grafo.
 */
import { readFileSync } from 'node:fs';
const RAIZ = new URL('../../', import.meta.url).pathname;
export const FONTE_CE = JSON.parse(readFileSync(RAIZ + 'docs/desenvolvimento/fontes/Grafo-Canone-Lista46.json', 'utf8'));
export const PREFIXO_CE = 'CE-';
export const SITUACAO_CE = {
  A01: "triagem gerada por tools/canone/triagem-ce.mjs a partir de canone/catalogos-ce/lista-46.json: 46 títulos, 38 franquias distintas, 2 já na base, 5 excluídos com motivo, títulos repetidos da mesma franquia marcados",
  M01: "highschool-of-the-dead revisada: seis fontes, todas as obras com continuidade e nível R completo",
  M02: "fairy-tail revisada: três fontes (a terceira veio na v5.96), todas as obras com continuidade e nível R completo",
  D01: "lote canone/lotes/ichigo-100.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos; obra ecchi tratada só com fatos de enredo",
  D02: "lote canone/lotes/air-gear.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos; obra ecchi tratada só com fatos de enredo",
  D03: "lote canone/lotes/nanoha.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos; obra ecchi tratada só com fatos de enredo",
  D04: "lote canone/lotes/witchblade.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos; obra ecchi tratada só com fatos de enredo",
  D05: "lote canone/lotes/shokugeki-no-souma.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos; obra ecchi tratada só com fatos de enredo",
  D06: "lote canone/lotes/high-school-dxd.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos; obra ecchi tratada só com fatos de enredo",
  D07: "lote canone/lotes/monster-musume.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos; obra ecchi tratada só com fatos de enredo",
  D08: "lote canone/lotes/monogatari.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos; obra ecchi tratada só com fatos de enredo",
  D09: "lote canone/lotes/hajimete-no-gal.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos; obra ecchi tratada só com fatos de enredo",
  D10: "lote canone/lotes/sora-no-otoshimono.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos; obra ecchi tratada só com fatos de enredo",
  D11: "lote canone/lotes/plunderer.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos; obra ecchi tratada só com fatos de enredo",
  D12: "lote canone/lotes/golden-boy.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos; obra ecchi tratada só com fatos de enredo",
  D13: "lote canone/lotes/keijo.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos; obra ecchi tratada só com fatos de enredo",
  D14: "lote canone/lotes/hundred.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos; obra ecchi tratada só com fatos de enredo",
  D15: "lote canone/lotes/maken-ki.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos; obra ecchi tratada só com fatos de enredo",
  D16: "lote canone/lotes/love-hina.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos; obra ecchi tratada só com fatos de enredo",
  D17: "lote canone/lotes/kampfer.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos; obra ecchi tratada só com fatos de enredo",
  D18: "lote canone/lotes/killing-bites.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos; obra ecchi tratada só com fatos de enredo",
  D19: "lote canone/lotes/tenjou-tenge.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos; obra ecchi tratada só com fatos de enredo",
  D20: "lote canone/lotes/hyakka-ryouran.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos; obra ecchi tratada só com fatos de enredo",
  D21: "lote canone/lotes/ikkitousen.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos; obra ecchi tratada só com fatos de enredo",
  D22: "lote canone/lotes/eiyuu-kyoushitsu.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos; obra ecchi tratada só com fatos de enredo",
  D23: "lote canone/lotes/kekkon-yubiwa-monogatari.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos; obra ecchi tratada só com fatos de enredo",
  D24: "lote canone/lotes/queens-blade.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos; obra ecchi tratada só com fatos de enredo",
  D25: "lote canone/lotes/bikini-warriors.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos; obra ecchi tratada só com fatos de enredo",
  D26: "lote canone/lotes/manyuu-hikenchou.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos; obra ecchi tratada só com fatos de enredo",
  D27: "lote canone/lotes/aika.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos; obra ecchi tratada só com fatos de enredo",
  D28: "lote canone/lotes/shinmai-maou-no-testament.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos; obra ecchi tratada só com fatos de enredo",
  D29: "lote canone/lotes/triage-x.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos; obra ecchi tratada só com fatos de enredo",
  D30: "lote canone/lotes/hantsu-x-trash.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos; obra ecchi tratada só com fatos de enredo",
  D31: "lote canone/lotes/mouse.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos; obra ecchi tratada só com fatos de enredo",
  D32: "lote canone/lotes/princess-lover.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos; obra ecchi tratada só com fatos de enredo",
  D33: "lote canone/lotes/cutie-honey.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos; obra ecchi tratada só com fatos de enredo",
  D34: "lote canone/lotes/burn-up.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos; obra ecchi tratada só com fatos de enredo",
  D35: "lote canone/lotes/1-2-paradise.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos; obra ecchi tratada só com fatos de enredo",
  D36: "lote canone/lotes/kakutou-bijin-wulong.py escrito com três ou mais fontes da web e ingerido; níveis A, B e R completos; obra ecchi tratada só com fatos de enredo",
  E01: "aprofundamento de ichigo-100: todas as obras como continuidades, nível B completo; elenco mínimo ajustado ao que as fontes nomeiam",
  E02: "aprofundamento de air-gear: todas as obras como continuidades, nível B completo; elenco mínimo ajustado ao que as fontes nomeiam",
  E03: "aprofundamento de nanoha: todas as obras como continuidades, nível B completo; elenco mínimo ajustado ao que as fontes nomeiam",
  E04: "aprofundamento de witchblade: todas as obras como continuidades, nível B completo; elenco mínimo ajustado ao que as fontes nomeiam",
  E05: "aprofundamento de shokugeki-no-souma: todas as obras como continuidades, nível B completo; elenco mínimo ajustado ao que as fontes nomeiam",
  E06: "aprofundamento de high-school-dxd: todas as obras como continuidades, nível B completo; elenco mínimo ajustado ao que as fontes nomeiam",
  E07: "aprofundamento de monster-musume: todas as obras como continuidades, nível B completo; elenco mínimo ajustado ao que as fontes nomeiam",
  E08: "aprofundamento de monogatari: todas as obras como continuidades, nível B completo; elenco mínimo ajustado ao que as fontes nomeiam",
  E09: "aprofundamento de hajimete-no-gal: todas as obras como continuidades, nível B completo; elenco mínimo ajustado ao que as fontes nomeiam",
  E10: "aprofundamento de sora-no-otoshimono: todas as obras como continuidades, nível B completo; elenco mínimo ajustado ao que as fontes nomeiam",
  E11: "aprofundamento de plunderer: todas as obras como continuidades, nível B completo; elenco mínimo ajustado ao que as fontes nomeiam",
  E12: "aprofundamento de golden-boy: todas as obras como continuidades, nível B completo; elenco mínimo ajustado ao que as fontes nomeiam",
  E13: "aprofundamento de keijo: todas as obras como continuidades, nível B completo; elenco mínimo ajustado ao que as fontes nomeiam",
  E14: "aprofundamento de hundred: todas as obras como continuidades, nível B completo; elenco mínimo ajustado ao que as fontes nomeiam",
  E15: "aprofundamento de maken-ki: todas as obras como continuidades, nível B completo; elenco mínimo ajustado ao que as fontes nomeiam",
  E16: "aprofundamento de love-hina: todas as obras como continuidades, nível B completo; elenco mínimo ajustado ao que as fontes nomeiam",
  E17: "aprofundamento de kampfer: todas as obras como continuidades, nível B completo; elenco mínimo ajustado ao que as fontes nomeiam",
  E18: "aprofundamento de killing-bites: todas as obras como continuidades, nível B completo; elenco mínimo ajustado ao que as fontes nomeiam",
  E19: "aprofundamento de tenjou-tenge: todas as obras como continuidades, nível B completo; elenco mínimo ajustado ao que as fontes nomeiam",
  E20: "aprofundamento de hyakka-ryouran: todas as obras como continuidades, nível B completo; elenco mínimo ajustado ao que as fontes nomeiam",
  E21: "aprofundamento de ikkitousen: todas as obras como continuidades, nível B completo; elenco mínimo ajustado ao que as fontes nomeiam",
  E22: "aprofundamento de eiyuu-kyoushitsu: todas as obras como continuidades, nível B completo; elenco mínimo ajustado ao que as fontes nomeiam",
  E23: "aprofundamento de kekkon-yubiwa-monogatari: todas as obras como continuidades, nível B completo; elenco mínimo ajustado ao que as fontes nomeiam",
  E24: "aprofundamento de queens-blade: todas as obras como continuidades, nível B completo; elenco mínimo ajustado ao que as fontes nomeiam",
  E25: "aprofundamento de bikini-warriors: todas as obras como continuidades, nível B completo; elenco mínimo ajustado ao que as fontes nomeiam",
  E26: "aprofundamento de manyuu-hikenchou: todas as obras como continuidades, nível B completo; elenco mínimo ajustado ao que as fontes nomeiam",
  E27: "aprofundamento de aika: todas as obras como continuidades, nível B completo; elenco mínimo ajustado ao que as fontes nomeiam",
  E28: "aprofundamento de shinmai-maou-no-testament: todas as obras como continuidades, nível B completo; elenco mínimo ajustado ao que as fontes nomeiam",
  E29: "aprofundamento de triage-x: todas as obras como continuidades, nível B completo; elenco mínimo ajustado ao que as fontes nomeiam",
  E30: "aprofundamento de hantsu-x-trash: todas as obras como continuidades, nível B completo; elenco mínimo ajustado ao que as fontes nomeiam",
  E31: "aprofundamento de mouse: todas as obras como continuidades, nível B completo; elenco mínimo ajustado ao que as fontes nomeiam",
  E32: "aprofundamento de princess-lover: todas as obras como continuidades, nível B completo; elenco mínimo ajustado ao que as fontes nomeiam",
  E33: "aprofundamento de cutie-honey: todas as obras como continuidades, nível B completo; elenco mínimo ajustado ao que as fontes nomeiam",
  E34: "aprofundamento de burn-up: todas as obras como continuidades, nível B completo; elenco mínimo ajustado ao que as fontes nomeiam",
  E35: "aprofundamento de 1-2-paradise: todas as obras como continuidades, nível B completo; elenco mínimo ajustado ao que as fontes nomeiam",
  E36: "aprofundamento de kakutou-bijin-wulong: todas as obras como continuidades, nível B completo; elenco mínimo ajustado ao que as fontes nomeiam",
  F01: "tools/canone/gerar-catalogos-ce.mjs gera canone/catalogos-ce/midias.json com as 46 entradas: obras com continuidade e as cinco exclusões com o motivo",
  F02: "canone/catalogos-ce/sistemas.json com os sistemas das 36 franquias novas, tipos e fontes, ligados à regra fonte-do-poder",
  G01: "tools/canone/gerar-familias-ce.mjs: famílias das 36 franquias novas somadas às 111 do CD (familias-cd.json intacto) e matriz 147×146 com o motivo tirado das regras do mundo",
  G02: "as 36 franquias novas geram um capítulo de transmigração ou reencarnação sem erro, com marcos depois do corte; a entrada de corpo de DxD passou para depois da volta de Issei",
  G03: "tools/canone/demo-ce.mjs: Ren atravessa Nanoha, Air Gear e Ikkitousen; magia enfraquece em Air Gear e converte em Ikkitousen, com memória e inventário acumulados",
  H01: "216 afirmações (2 por módulo em cada uma das 36 franquias) conferidas por revisores separados que abriram a fonte; 157 confirmadas (72,7%), 59 corrigidas, removidas, com fonte trocada ou reconferidas; Krystal saiu (é o nome verdadeiro de Hime) e fica registrada fora da amostra atual",
  H02: "verificador de consistência sem contradição nas 147 franquias; a idade de 400 anos lida no traço de Sorata (Mouse) foi reescrita",
  H03: "relatório final do programa com triagem dos 46 títulos (38 franquias distintas, 36 novas, 2 já trabalhadas, 5 exclusões), taxa de auditoria e três fontes por franquia",
  H04: "seção 15 do manual (obras ecchi, exclusões e mídia curta) e exemplos/canone/manual-autor-ce.mjs, que roda em Nanoha e leva a viajante a Love Hina",
  H05: "teste de encerramento confere as 85 tarefas do programa concluídas",
};
export const DISPENSAS_CE = Object.freeze({});
export const NAO_HOMOLOGADAS_CE = Object.freeze({});
const ARQ_TESTE = { A: 'fase-a', M: 'revisao', D: 'franquias-nucleo', E: 'franquias-aprofundamento', F: 'catalogos', G: 'crossover', H: 'encerramento' };
const DOD = 'Definição de concluído: teste positivo e negativo, dados com fonte por afirmação, validador sem erro, textos de controle do piloto inalterados quando o gerador não muda';
export function tarefasCE() {
  const base = FONTE_CE.tarefas.map((t) => ({ ...t, dependencias: [...t.dependencias] }));
  const por = new Map(base.map((t) => [t.id, t]));
  for (const id of [...Object.keys(DISPENSAS_CE), ...Object.keys(NAO_HOMOLOGADAS_CE)]) for (const t of base) { const i = t.dependencias.indexOf(id); if (i >= 0) { t.dependencias.splice(i, 1); (t.semDependenciaDispensada ||= []).push(id); } }
  const nivel = new Map(); const niv = (id) => { if (nivel.has(id)) return nivel.get(id); const t = por.get(id); const n = 1 + Math.max(0, ...t.dependencias.map(niv)); nivel.set(id, n); return n; };
  return base.map((t) => {
    const f = FONTE_CE.fases[t.fase]; const idp = PREFIXO_CE + t.id;
    return {
      id: idp, programa: 'CE', refPrompt: t.id, fase: PREFIXO_CE + t.fase, titulo: t.tarefa, descricao: `${f.titulo}: ${t.tarefa}. Aceite mínimo: ${t.aceite}.`,
      categoria: f.titulo, tipo: 'macrotarefa', origem: 'pedido', prioridade: t.prioridade, onda: niv(t.id), legado: [],
      dependencias: t.dependencias.map((d) => PREFIXO_CE + d), ...(t.semDependenciaDispensada ? { semDependenciaDispensada: t.semDependenciaDispensada.map((d) => PREFIXO_CE + d) } : {}),
      ...(DISPENSAS_CE[t.id] ? { dispensa: DISPENSAS_CE[t.id] } : {}), ...(NAO_HOMOLOGADAS_CE[t.id] ? { naoHomologada: NAO_HOMOLOGADAS_CE[t.id] } : {}),
      subtarefas: [], criteriosAceitacao: [t.aceite, DOD], testesObrigatorios: [`tests/ce/${ARQ_TESTE[t.fase]}.test.js › ${idp} ${t.aceite}`],
      arquivosAfetados: f.areas.split(/,\s*/).map((a) => (/\.js$/.test(a) && !a.includes('/') ? 'engine/src/' + a : a)),
      riscos: [/^[G]/.test(t.fase) ? 'pode mudar o texto gerado: atrás de opção até o A/B aprovar; textos de controle conferidos' : 'dado errado ou sem fonte: validador, fonte por afirmação e auditoria de amostra'],
      migracao: null, rollback: 'reverter o commit; a base canônica é dado versionado e o gerador padrão não depende dela',
      estimativaComplexidade: /^[DER]/.test(t.fase) ? 4 : t.prioridade === 'P2' ? 3 : 3,
      notas: SITUACAO_CE[t.id] || null, estado: 'pendente', evidencias: [],
    };
  });
}
export function requisitosCE(tarefas) {
  const R = [];
  for (const [f, x] of Object.entries(FONTE_CE.fases)) R.push({ id: 'REQ-CE-' + f, origem: 'pedido do dono 2026-12-28 21:33 · ' + f, titulo: `${x.titulo} (${x.prioridade})`, tarefas: tarefas.filter((t) => t.fase === PREFIXO_CE + f).map((t) => t.id), obrigatorio: x.prioridade !== 'P2' });
  const rig = [
    ['As franquias novas da segunda lista, com todas as mídias e as regras do mundo', FONTE_CE.franquias.map((_, i) => 'D' + String(i + 1).padStart(2, '0'))],
    ['Triagem das 46 entradas: o que já estava na base, o que é a mesma franquia e o que fica fora, com motivo', ['A01']],
    ['As franquias que já estavam na base revisadas: mídias, fontes e regras do mundo', [...FONTE_CE.existentes.map((_, i) => 'M' + String(i + 1).padStart(2, '0')), 'F01']],
    ['Toda afirmação com fonte, auditada por revisores separados; nada sexualizado nas obras ecchi', ['H01', 'H05']],
  ];
  rig.forEach(([titulo, ids], i) => R.push({ id: `REQ-CE-CR-${String(i + 1).padStart(2, '0')}`, origem: 'pedido do dono 2026-12-28 21:33 · critérios', titulo, tarefas: ids.map((x) => PREFIXO_CE + x), obrigatorio: true }));
  return R;
}
