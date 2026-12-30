/**
 * Programa BP (2026-12-30): blocos procedurais — 226 funções, 1.000 blocos por função por combinação de movimentos, relações, fios, memória e planejador procedural.
 * efeitos, ramificações, conexões e vinculações, escritos pelo Claude, e um motor que os encadeia por causa e consequência.
 * Fonte: docs/desenvolvimento/fontes/Grafo-Blocos-Procedurais.json (gerada por tools/procedural/gerar-fonte-grafo-bp.mjs).
 */
import { readFileSync } from 'node:fs';
const RAIZ = new URL('../../', import.meta.url).pathname;
export const FONTE_BP = JSON.parse(readFileSync(RAIZ + 'docs/desenvolvimento/fontes/Grafo-Blocos-Procedurais.json', 'utf8'));
export const PREFIXO_BP = 'BP-';
export const SITUACAO_BP = {
  A01: "docs/desenvolvimento/ANALISE_BLOCOS_PROCEDURAIS.md, gerado por tools/procedural/relatorios-bp.mjs: ponto de partida medido (23 de 226 funções, 96 blocos inteiros, reuso de parágrafos entre histórias, roteiro fixo, sem memória entre histórias), cada lacuna ligada a uma tarefa e a decisão de combinar camadas em vez de escrever 226 mil blocos inteiros",
  A02: "engine/src/procedural/escalas.js: escalas arco, sequência, bloco, movimento e variável; camadas ambiente, núcleo, desdobramento, interior, perfil, detalhe, ponte e fecho, cada uma com a função do narrador que ocupa; moldes de 3 ou 4 camadas de apoio",
  A03: "engine/src/procedural/catalogo.js: as 226 funções em 15 famílias, com papéis (A, P, B, C, O), emoção, tensão, efeitos, fios e limites; as 23 do motor de blocos marcadas e iguais",
  B01: "validarMovimento e contarNaFaixa (convolução das palavras de cada movimento); a referência variada ao foco troca só nome de uma palavra por pronome, para a soma continuar exata",
  B02: "engine/src/procedural/movimentos.js: ambiente 12 por tom, detalhe 14 por tom mais 20 comuns, desdobramento 8 a 12 por família, interior 10 por emoção, perfil 8, ponte 20 e fecho 14 por sentido da tensão",
  B03: "nucleos-1.js: 45 funções (estrutura, mundo, personagem), 3 núcleos cada, mais 5 a mais para estabelecimento, transição e apresentação",
  B04: "nucleos-2.js: 47 funções (objetivo, ação, desfechos), 3 núcleos cada, mais 5 a mais para tentativa, obstáculo e os quatro desfechos",
  B05: "nucleos-3.js: 43 funções (interioridade, relações e romance), 3 núcleos cada, mais 5 a mais para reação, dilema e decisão; plurais de par com {A&O:...|...}",
  B06: "nucleos-4.js: 43 funções (informação, antagonismo, viradas), 3 núcleos cada",
  B07: "nucleos-5.js: 48 funções (ritmo, cotidiano, fanfic, tema), 3 núcleos cada",
  B08: "BLOCOS_POR_FUNCAO.md: no caso mais restrito (meio da sequência, sem ambiente nem fecho), a função com menos tem mais de 1.000 blocos distintos na faixa de 70 a 150 palavras, com os quatro elencos e os seis tons; nenhuma abaixo de 1.000",
  C01: "engine/src/procedural/relacoes.js: afinidade entre famílias, 66 correlações com peso, gosto do tom por família, vagas da sequência e interlúdios; toda função de interlúdio tem entrada e saída",
  C02: "18 tipos de fio (pista, segredo, mal-entendido, romance, resposta, futuro, cânone, captura e outros), obrigatórios pagos antes do clímax pelo mesmo personagem; nenhum aberto no fim em 120 histórias",
  C03: "condições do catálogo avaliadas na hora (registradas no rastro); dedução só depois de pista, reencontro só depois de despedida, compromisso ou rejeição só depois de confissão",
  D01: "memória da história: movimento já usado só volta quando não sobra outro que caiba (registrado como forçado); ninguém age antes de ser apresentado; memória de trechos de 4 palavras afasta repetição",
  D02: "memória entre histórias em JSON (memoria-procedural/1): o reuso de movimentos entre duas histórias cai com ela",
  D03: "escolherPonderado: temperatura 0 determinística, sorteio ponderado por semente acima de 0; frequências seguem os pesos em 20 mil sorteios",
  E01: "arco: abertura (prólogo e chegada opcionais), apresentações, chamado ou incidente, objetivo, primeira virada, ponto médio, tudo perdido, crise, segunda virada, clímax pelo destino, resolução e fecho",
  E02: "cada tentativa passa pelo verificador de cena e sequela; interlúdios com motivo do grafo (afinidade, correlação, fio pago); decisões pelo deliberador",
  E03: "escreverProcedural(ficha, opcoes) com rastro de escala, família, função, vaga, motivo, papéis, molde, movimentos, palavras, condições, efeitos e fios",
  F01: "exportado em index-mn.js; seção Motor procedural no site (tom, temperatura, viajante, memória entre histórias no navegador, rastro), conferida no Chrome; testar-site com 3 IDÊNTICA; tools/procedural/escrever.mjs",
  F02: "engine/src/procedural/troca.js: instrucoesMovimentos sai dos dados; importarMovimentos recusa camada, chave, papel, variável e fim de frase errados; os aceitos entram por opcoes.movimentos",
  G01: "200 sementes, seis elencos, seis tons, com e sem viajante: nenhum erro, todos os blocos de 70 a 150 palavras, nenhuma variável crua, nenhum morto agindo, nenhum fio obrigatório aberto",
  G02: "400 sementes: as 226 funções aparecem pelo menos uma vez",
  G03: "COMPARACAO_PROCEDURAL.md: nota das réguas 48.6 (procedural) × 84.7 (blocos) × 55.9 (anterior); melhora a variedade entre histórias (0% de parágrafos repetidos) e a cobertura; piora a repetição de trechos dentro da história",
  G04: "pilotos e escritor anterior iguais; manual, contagem e relatório final gerados pelos dados; 26 de 26 tarefas",
};
const ARQ_TESTE = { A: 'analise', B: 'movimentos', C: 'relacoes', D: 'memoria', E: 'planejador', F: 'integracao', G: 'verificacao' };
const DOD = 'Definição de concluído: teste positivo e negativo, nada mudado no escritor anterior, textos de controle do piloto e do escritor anterior inalterados';
export function tarefasBP() {
  const por = new Map(FONTE_BP.tarefas.map((t) => [t.id, t]));
  const nivel = new Map(); const niv = (id) => { if (nivel.has(id)) return nivel.get(id); const n = 1 + Math.max(0, ...por.get(id).dependencias.map(niv)); nivel.set(id, n); return n; };
  return FONTE_BP.tarefas.map((t) => {
    const f = FONTE_BP.fases[t.fase]; const idp = PREFIXO_BP + t.id;
    return {
      id: idp, programa: 'BP', refPrompt: t.id, fase: PREFIXO_BP + t.fase, titulo: t.tarefa, descricao: `${f.titulo}: ${t.tarefa}. Aceite mínimo: ${t.aceite}.`,
      categoria: f.titulo, tipo: 'macrotarefa', origem: 'pedido', prioridade: t.prioridade, onda: niv(t.id), legado: [],
      dependencias: t.dependencias.map((d) => PREFIXO_BP + d),
      subtarefas: [], criteriosAceitacao: [t.aceite, DOD], testesObrigatorios: [`tests/bp/${ARQ_TESTE[t.fase]}.test.js › ${idp} ${t.aceite}`],
      arquivosAfetados: f.areas.split(/,\s*/).map((a) => (/\.js$/.test(a) && !a.includes('/') ? 'engine/src/' + a : /^procedural\//.test(a) ? 'engine/src/' + a : a)),
      riscos: [t.fase === 'F' ? 'pode mexer no site: o teste do site precisa continuar idêntico' : 'texto do bloco fora da faixa ou incoerente com o estado: validador, testes em massa e rastro'],
      migracao: null, rollback: 'reverter o commit; o motor procedural é separado e os escritores anteriores não dependem dele',
      estimativaComplexidade: t.fase === 'B' || t.fase === 'E' ? 4 : 3,
      notas: SITUACAO_BP[t.id] || null, estado: 'pendente', evidencias: [],
    };
  });
}
export function requisitosBP(tarefas) {
  const R = [];
  for (const [f, x] of Object.entries(FONTE_BP.fases)) R.push({ id: 'REQ-BP-' + f, origem: 'pedido do dono 2026-12-30 · ' + f, titulo: `${x.titulo} (${x.prioridade})`, tarefas: tarefas.filter((t) => t.fase === PREFIXO_BP + f).map((t) => t.id), obrigatorio: true });
  const rig = [
    ['Pelo menos 1.000 blocos de cada função', ['B08', 'G02']],
    ['Níveis, camadas e escalas nos blocos', ['A02', 'B01']],
    ['Relações, correlações e ramificações entre funções', ['C01', 'C02', 'C03']],
    ['O sistema faz a história de forma procedural a partir dos blocos', ['E01', 'E02', 'E03', 'G01']],
    ['Memória; determinístico e probabilístico', ['D01', 'D02', 'D03']],
    ['Analisar e ver como melhorar para permitir isso', ['A01', 'G03']],
  ];
  rig.forEach(([titulo, ids], i) => R.push({ id: `REQ-BP-CR-${String(i + 1).padStart(2, '0')}`, origem: 'pedido do dono 2026-12-30 · critérios', titulo, tarefas: ids.map((x) => PREFIXO_BP + x), obrigatorio: true }));
  return R;
}
