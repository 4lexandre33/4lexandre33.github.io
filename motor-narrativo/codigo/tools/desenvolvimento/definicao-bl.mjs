/**
 * Programa BL (2026-12-29): o motor de blocos — blocos de texto com função, faixa de palavras, variáveis, condições,
 * efeitos, ramificações, conexões e vinculações, escritos pelo Claude, e um motor que os encadeia por causa e consequência.
 * Fonte: docs/desenvolvimento/fontes/Grafo-Motor-Blocos.json (gerada por tools/blocos/gerar-fonte-grafo-bl.mjs).
 */
import { readFileSync } from 'node:fs';
const RAIZ = new URL('../../', import.meta.url).pathname;
export const FONTE_BL = JSON.parse(readFileSync(RAIZ + 'docs/desenvolvimento/fontes/Grafo-Motor-Blocos.json', 'utf8'));
export const PREFIXO_BL = 'BL-';
export const SITUACAO_BL = {
  A01: "engine/src/blocos/esquema.js: contrato do bloco (função, faixa, papéis, condições, efeitos, ramificações, conexões, vinculações, texto) e validarBloco/validarBiblioteca",
  A02: "23 funções em FUNCOES_BLOCO, cada uma com família, lugar na cena e sequela, função do narrador e o que pode vir depois; os quatro desfechos da escalada têm função própria",
  A03: "engine/src/blocos/variaveis.js: {A}, {A.ele}, {A.dele}, {A.o}, {A.com}, {A:x|y}, {A&B:x|y}, {L.no}, {X.do} e valores da situação, com artigo e contrairPrep da morfologia; variável desconhecida lança erro",
  B01: "moldura: 4 aberturas (uma por tom), 5 apresentações (protagonista, antagonista, aliado, mentor), 5 transições e 3 fechos",
  B02: "cena: 3 objetivos, 6 tentativas, 5 obstáculos, 4 confrontos e 3 clímax",
  B03: "desfecho: 5 sim (2 no clímax), 3 sim mas, 4 não e 4 não e pior (1 no clímax)",
  B04: "sequela: 6 reações, 5 dilemas e 10 decisões (duas por opção do deliberador)",
  B05: "viradas: 2 revelações, 2 acordos, 2 traições, 3 perdas, 2 reconciliações, 3 crises e 7 resoluções (por destino)",
  B06: "96 blocos; validarBiblioteca sem erro: toda função tem bloco, tudo se alcança a partir da abertura e chega ao fecho; ramificações (revelação, traição, perda, acordo, reconciliação) e vínculos anterior.B",
  C01: "engine/src/blocos/estado.js: criarEstadoBlocos lê a ficha do site; aplicarEfeitos devolve estado novo congelado e a lista do que mudou",
  C02: "condições avaliadas com os papéis vinculados; nos testes, toda traição vem depois da suspeita plantada e toda revelação do informante depois do segredo plantado",
  C03: "vinculacoes(): restrições de papel (foco, papel da ficha, morto), vínculo anterior.X e preferência por continuidade; morto não recebe papel de quem age",
  C04: "sorteio por semente entre os blocos que servem, sempre entre os menos usados; mesma ficha e semente, mesmo texto",
  C05: "faixa conferida depois de preencher, com contarPalavrasCorpo (a regra do motor); bloco fora da faixa não entra",
  C06: "escalada de dramaturgia.planejarEscalada (clímax pelo destino da ficha), ordem conferida por criarCenaESequela e decisão por deliberador.deliberar com explicação",
  C07: "cada bloco do resultado traz função, condições com o valor na hora, efeitos aplicados, candidatos, uso anterior e a causa (sequência ou ramificação, com o bloco de origem)",
  D01: "escreverComBlocos, medirBloco, importarBlocos e o resto exportados em index-mn.js; o escritor anterior dá o mesmo hash da v5.97.0 (3a3849aaf92b)",
  D02: "seção Motor de blocos no site, com a ficha de Escrever a história, rastro opcional por bloco; testar-site com 3 IDÊNTICA e o painel conferido no Chrome (tools/blocos/testar-painel.mjs)",
  D03: "engine/src/blocos/troca.js: instrucoesParaClaude sai do esquema; importarBlocos confere contrato, id e faixa com os elencos de medida e diz o motivo da recusa",
  D04: "tools/blocos/relatorio-blocos.mjs gera BIBLIOTECA_BLOCOS.md (função, blocos, faixa medida, papéis, condições, efeitos, ramificações, conexões); tools/blocos/escrever.mjs escreve pela linha de comando",
  E01: "200 sementes, seis elencos (nomes de 3 letras a 4 palavras, só mulheres, só homens, misto), 3 a 12 cenas: nenhum bloco fora da faixa, nenhuma variável sem preencher",
  E02: "200 sementes: condições todas verdadeiras na hora, nenhum morto agindo, mortes e fatos do estado final batem com os efeitos registrados, nenhuma forma do outro gênero em elencos de um gênero só",
  E03: "COMPARACAO_BLOCOS.md: nota 84,8 (blocos) × 52,6 (anterior); piora o reuso de parágrafos entre histórias (37% × 0%); ressalva de tamanho (cerca de 4.000 × 190 palavras)",
  E04: "pilotos iguais (jujutsu 7e9a7f316c27, ilhas-de-sal 6e65cb8ef11e), MANUAL_AUTOR_BLOCOS.md e RELATORIO_FINAL_BL.md gerados pelos dados, 24 de 24 tarefas",
};
const ARQ_TESTE = { A: 'contrato', B: 'biblioteca', C: 'motor', D: 'integracao', E: 'verificacao' };
const DOD = 'Definição de concluído: teste positivo e negativo, nada mudado no escritor anterior, textos de controle do piloto inalterados';
export function tarefasBL() {
  const por = new Map(FONTE_BL.tarefas.map((t) => [t.id, t]));
  const nivel = new Map(); const niv = (id) => { if (nivel.has(id)) return nivel.get(id); const n = 1 + Math.max(0, ...por.get(id).dependencias.map(niv)); nivel.set(id, n); return n; };
  return FONTE_BL.tarefas.map((t) => {
    const f = FONTE_BL.fases[t.fase]; const idp = PREFIXO_BL + t.id;
    return {
      id: idp, programa: 'BL', refPrompt: t.id, fase: PREFIXO_BL + t.fase, titulo: t.tarefa, descricao: `${f.titulo}: ${t.tarefa}. Aceite mínimo: ${t.aceite}.`,
      categoria: f.titulo, tipo: 'macrotarefa', origem: 'pedido', prioridade: t.prioridade, onda: niv(t.id), legado: [],
      dependencias: t.dependencias.map((d) => PREFIXO_BL + d),
      subtarefas: [], criteriosAceitacao: [t.aceite, DOD], testesObrigatorios: [`tests/bl/${ARQ_TESTE[t.fase]}.test.js › ${idp} ${t.aceite}`],
      arquivosAfetados: f.areas.split(/,\s*/).map((a) => (/\.js$/.test(a) && !a.includes('/') ? 'engine/src/' + a : /^blocos\//.test(a) ? 'engine/src/' + a : a)),
      riscos: [t.fase === 'D' ? 'pode mexer no site: o teste do site precisa continuar idêntico' : 'texto do bloco fora da faixa ou incoerente com o estado: validador, testes em massa e rastro'],
      migracao: null, rollback: 'reverter o commit; o motor de blocos é separado e o escritor anterior não depende dele',
      estimativaComplexidade: t.fase === 'B' || t.fase === 'C' ? 4 : 3,
      notas: SITUACAO_BL[t.id] || null, estado: 'pendente', evidencias: [],
    };
  });
}
export function requisitosBL(tarefas) {
  const R = [];
  for (const [f, x] of Object.entries(FONTE_BL.fases)) R.push({ id: 'REQ-BL-' + f, origem: 'pedido do dono 2026-12-29 · ' + f, titulo: `${x.titulo} (${x.prioridade})`, tarefas: tarefas.filter((t) => t.fase === PREFIXO_BL + f).map((t) => t.id), obrigatorio: true });
  const rig = [
    ['Blocos de texto com função, como templates com variáveis que mudam com a situação', ['A01', 'A02', 'A03']],
    ['Cada bloco com mínimo e máximo de palavras (por exemplo, de 70 a 150)', ['C05', 'E01']],
    ['Blocos, ramificações, conexões e vinculações escritos pelo Claude', ['B01', 'B02', 'B03', 'B04', 'B05', 'B06', 'D03']],
    ['Efeito e consequência: o que um bloco faz muda os blocos seguintes', ['C02', 'C07', 'E02']],
    ['Outro tipo de motor, integrado na aplicação, com os recursos do motor anterior', ['C06', 'D01', 'D02']],
  ];
  rig.forEach(([titulo, ids], i) => R.push({ id: `REQ-BL-CR-${String(i + 1).padStart(2, '0')}`, origem: 'pedido do dono 2026-12-29 · critérios', titulo, tarefas: ids.map((x) => PREFIXO_BL + x), obrigatorio: true }));
  return R;
}
