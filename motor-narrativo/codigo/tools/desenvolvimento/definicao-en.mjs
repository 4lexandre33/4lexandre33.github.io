/**
 * Programa EN (2026-12-30): entidades narrativas no motor procedural — 13 tipos de entidade, registro, estado, presença, cânone, 60 funções novas, relações e verificador.
 * Fonte: docs/desenvolvimento/fontes/Grafo-Entidades-Narrativas.json (gerada por tools/procedural/gerar-fonte-grafo-en.mjs).
 */
import { readFileSync } from 'node:fs';
const RAIZ = new URL('../../', import.meta.url).pathname;
export const FONTE_EN = JSON.parse(readFileSync(RAIZ + 'docs/desenvolvimento/fontes/Grafo-Entidades-Narrativas.json', 'utf8'));
export const PREFIXO_EN = 'EN-';
export const SITUACAO_EN = {
  A01: "docs/desenvolvimento/ANALISE_ENTIDADES.md (tools/procedural/relatorios-en.mjs) contra fontes/en-ponto-de-partida.json: ficha com personagens, lugares e um objeto; 226 funções com papéis só de pessoa; organização só como {org}; 828 organizações, 1.617 espécies, 3 itens e 4.448 termos no cânone sem uso na história",
  A02: "procedural/entidades-narrativas.js TIPOS_ENTIDADE: 13 tipos com letra (X V K Q G R N T E Y M), presença e situações; tipoDe aceita sinônimos",
  B01: "registrarEntidades: tipo, nome, gênero e plural deduzidos, lugar, dono, líder, situação, quantidade; recusa sem nome, tipo desconhecido, dono, líder ou lugar inexistente",
  B02: "lerEntidadesTexto: \"tipo: nome @ lugar (dono) [líder: x] [situação]\", com acento e sinônimo, erro com o número da linha",
  B03: "aplicarEfeitosEntidade (31 efeitos) e condicaoEntidade (14 condições), puros",
  B04: "entidadePresente: dono, lugar (com as regiões do universo), líder, toda parte; distante só em funções de informação",
  C01: "classificarTermo: 12 regras, a palavra que aparece primeiro no núcleo da definição vence; 84,4% de acerto em 77 termos rotulados (fontes/en-glossario-rotulado.json)",
  C02: "prepararUniverso: poder do protagonista, técnicas do elenco, grupos e organizações das afiliações válidas na época (afiliações com data no lote de One Piece), espécies, termos classificados como distantes, aviso de poder repetido",
  C03: "letras de entidade com artigo, contração e plural pela linguagem dos blocos; validador aceita só as letras dos papéis",
  D01: "catalogo-entidades.js família 16 (10 funções), nucleos-entidades-1.js, desdobramento em movimentos-entidades.js",
  D02: "família 17 (6 funções)",
  D03: "família 18 (9 funções)",
  D04: "família 19 (12 funções)",
  D05: "família 20 (8 funções), nucleos-entidades-2.js",
  D06: "família 21 (5 funções)",
  D07: "família 22 (10 funções)",
  D08: "FUNCOES_DE_ENTIDADE.md: a menor das 60 tem mais de 1.000 blocos no meio da sequência com nomes curtos e longos",
  E01: "relacoes.js: afinidade e tom das famílias 16 a 22, 40 correlações novas, vagas de ação e conflito, interlúdios; fios perda, pacto e recompensa",
  E02: "planejador.js: registro, vinculação por letra com presença e condições, efeitos, apresentação no começo e na chegada, um interlúdio de entidade por sequência; sem entidades os hashes são os da v5.100.0 (fontes/en-ab-antes.json)",
  E03: "conferirEntidades por bloco (só nomes próprios; nome de entidade vinculada é menção) e auditarEntidades (presença, apresentação, situação, dono, citação)",
  F01: "index-mn.js; --entidades na linha de comando; editor de entidades no painel procedural; seções 16 a 22 no documento de funções (cópia em fontes/doc-funcoes-familias-16-22.md); testar-site com 3 IDÊNTICA",
  G01: "RELATORIO_FINAL_EN.md: 300 histórias com entidades e 60 de One Piece, nenhum erro nem violação",
  G02: "400 sementes: as 60 funções novas aparecem",
  G03: "COMPARACAO_ENTIDADES.md (réguas com e sem entidades); sem entidades o texto é o da v5.100.0",
  G04: "manual e relatório pelos dados; pilotos com os mesmos hashes; 25 de 25 tarefas",
};
const ARQ_TESTE = { A: 'analise', B: 'registro', C: 'canone', D: 'funcoes', E: 'planejador', F: 'integracao', G: 'verificacao' };
const DOD = 'Definição de concluído: teste positivo e negativo, nada mudado no escritor anterior, textos de controle do piloto e do escritor anterior inalterados';
export function tarefasEN() {
  const por = new Map(FONTE_EN.tarefas.map((t) => [t.id, t]));
  const nivel = new Map(); const niv = (id) => { if (nivel.has(id)) return nivel.get(id); const n = 1 + Math.max(0, ...por.get(id).dependencias.map(niv)); nivel.set(id, n); return n; };
  return FONTE_EN.tarefas.map((t) => {
    const f = FONTE_EN.fases[t.fase]; const idp = PREFIXO_EN + t.id;
    return {
      id: idp, programa: 'EN', refPrompt: t.id, fase: PREFIXO_EN + t.fase, titulo: t.tarefa, descricao: `${f.titulo}: ${t.tarefa}. Aceite mínimo: ${t.aceite}.`,
      categoria: f.titulo, tipo: 'macrotarefa', origem: 'pedido', prioridade: t.prioridade, onda: niv(t.id), legado: [],
      dependencias: t.dependencias.map((d) => PREFIXO_EN + d),
      subtarefas: [], criteriosAceitacao: [t.aceite, DOD], testesObrigatorios: [`tests/en/${ARQ_TESTE[t.fase]}.test.js › ${idp} ${t.aceite}`],
      arquivosAfetados: f.areas.split(/,\s*/).map((a) => (/\.js$/.test(a) && !a.includes('/') ? 'engine/src/' + a : /^procedural\//.test(a) ? 'engine/src/' + a : a)),
      riscos: [t.fase === 'F' ? 'pode mexer no site: o teste do site precisa continuar idêntico' : 'texto do bloco fora da faixa ou incoerente com o estado: validador, testes em massa e rastro'],
      migracao: null, rollback: 'reverter o commit; sem entidades na ficha o motor procedural escreve como antes',
      estimativaComplexidade: t.fase === 'D' || t.fase === 'E' ? 4 : 3,
      notas: SITUACAO_EN[t.id] || null, estado: 'pendente', evidencias: [],
    };
  });
}
export function requisitosEN(tarefas) {
  const R = [];
  for (const [f, x] of Object.entries(FONTE_EN.fases)) R.push({ id: 'REQ-EN-' + f, origem: 'pedido do dono 2026-12-30 · ' + f, titulo: `${x.titulo} (${x.prioridade})`, tarefas: tarefas.filter((t) => t.fase === PREFIXO_EN + f).map((t) => t.id), obrigatorio: true });
  const rig = [
    ['Entrada de personagens, lugares, objetos, criaturas, grupos, entidades e organizações (de tudo)', ['A02', 'B01', 'B02', 'C02']],
    ['Funções de outras coisas além de personagens e lugares', ['D01', 'D02', 'D03', 'D04', 'D05', 'D06', 'D07', 'D08', 'G02']],
    ['Coerência das entidades na história (estado, presença, situação)', ['B03', 'B04', 'E02', 'E03', 'G01']],
    ['Verificar, analisar e ajustar, vendo todas as possibilidades', ['A01', 'C01', 'C03', 'E01', 'G03']],
  ];
  rig.forEach(([titulo, ids], i) => R.push({ id: `REQ-EN-CR-${String(i + 1).padStart(2, '0')}`, origem: 'pedido do dono 2026-12-30 · critérios', titulo, tarefas: ids.map((x) => PREFIXO_EN + x), obrigatorio: true }));
  return R;
}
