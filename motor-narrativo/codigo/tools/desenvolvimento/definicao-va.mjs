/**
 * Programa VA (2026-12-31): variáveis preenchidas pela própria aplicação, com coerência — ambientações, nomes, elenco, lugares e entidades automáticos, valores pelo estado, anacronismo, procedência e semente.
 * Fonte: docs/desenvolvimento/fontes/Grafo-Variaveis-Automaticas.json (gerada por tools/procedural/gerar-fonte-grafo-va.mjs).
 */
import { readFileSync } from 'node:fs';
const RAIZ = new URL('../../', import.meta.url).pathname;
export const FONTE_VA = JSON.parse(readFileSync(RAIZ + 'docs/desenvolvimento/fontes/Grafo-Variaveis-Automaticas.json', 'utf8'));
export const PREFIXO_VA = 'VA-';
export const SITUACAO_VA = {
  A01: "docs/desenvolvimento/ANALISE_VARIAVEIS.md (tools/procedural/relatorios-va.mjs) contra fontes/va-ponto-de-partida.json (v5.101): ficha vazia recusada, entidades só declaradas, aposta, motivo e perigo fixos por tom, objeto padrão amuleto, 19 palavras de época em 1.539 textos; cada lacuna ligada a uma tarefa",
  A02: "planejador.js procedenciaDe: cada bloco traz procedencia por letra (ficha, cânone, gerado) e por valor (estado, cânone, ficha, padrão)",
  B01: "procedural/ambientacoes.js: fantasia (medieval), moderno e sobrenatural (atual), ficção científica (futurista); nomes por sílabas ou listas próprias, lugares por papel, coisas por tipo de entidade; ambientacaoDe pela ficha ou pelo tom",
  B02: "autopreenchimento.js nomePessoa/nomeLugar com gerarNome (criatividade.js) pela semente; recusa palavra comum e sílaba ou consoante repetida (lista fixa, sem depender de dicionário carregado)",
  B03: "gerarFichaAutomatica: elenco de quatro papéis, rota de 3 a 4 lugares pelos papéis (ROTAS), objeto central da ambientação; só age sem elenco, com ambientação pedida ou com auto: true; ficha completa volta igual",
  B04: "gerarEntidades: criatura no lugar selvagem, entidade no sagrado, técnica só com poder e com dono, grupo com líder aliado, evento onde se vive, veículo, título, organização; objeto central também vira entidade",
  B05: "procedural/lexico-contextual.js LEXICO: substantivos por ambientação (20 categorias), adjetivos com masculino e feminino, advérbios e locuções verbais pelos seis tons; forma padrão = a palavra antiga",
  B06: "resolverLexico: {~cat}, .o .um .num .no .do .ao .pelo .para, {~cat/A} concordando com a letra, {~@:m|f}; chamado em preencherMovimento (mesma palavra na contagem e na montagem); validarMovimento recusa categoria e forma desconhecidas",
  B07: "movimentos e núcleos com palavras de época passaram a variáveis léxicas (cheiro de pão e cavalo, relógio, café da esquina, fotografia, vidro da janela, caderno, mensagem, garrafa, calçada); movimentos-lexicos.js com detalhes e pontes léxicos (só com contexto léxico); auditoria de versatilidade: 0 nomes de franquia em 2.604 textos",
  C01: "valoresCoerentes: variantes de aposta, motivo e perigo por tom e pelo estado (objeto com alguém, perdido ou quebrado; criatura hostil por perto; organização ativa; entidade manifesta; pacto), escolhidas pela semente depois do filtro",
  C02: "conferirValores: vazio, variável sobrando, fora da época, morto, ausente, criatura domada, entidade selada, objeto perdido; conferido no estado de antes de cada bloco; 0 problemas em 300 histórias",
  C03: "o objeto central gerado é o {X} antigo e também entidade de tipo objeto (dono: o antagonista); funções de entidade com X o vinculam; o objetivo segue com quem ele está",
  C04: "ANACRONISMOS_VA (medieval, atual) e recusa no laço de montagem: bloco com palavra fora da época é trocado; sem o léxico, 713 blocos recusados em 32 histórias, com o léxico 0",
  C05: "opcoesLexicas pela ambientação (substantivos) e pelo tom (adjetivos, advérbios, locuções); medirMassaVA confere que nenhuma palavra exclusiva de outra ambientação aparece: 0 em 300 histórias",
  D01: "toda escolha usa rndDe(semente) ou hash(chave do bloco): a mesma semente dá a mesma ficha e o mesmo texto; temperatura 0 determinística; o sorteio dos valores e das palavras acontece sobre as opções já filtradas",
  D02: "medirVariedadeVA: em 100 sementes de fantasia, 100 elencos, 100 rotas e 100 conjuntos de entidades distintos",
  E01: "escreverProcedural: opcoes.auto (false desliga, true preenche ficha parcial), opcoes.ambientacao, entidades: [] desliga só as entidades, lexico: false só para o A/B; r.gerado com a ficha, os campos e a procedência",
  E02: "site: caixa “deixar a aplicação preencher” e escolha de ambientação no painel procedural, ficha gerada mostrada no resultado; tools/procedural/escrever.mjs --auto --ambientacao",
  F01: "medirMassaVA: 300 histórias (75 por ambientação), 18.632 blocos, 0 erros, 0 variáveis cruas, 0 fora da faixa, 0 violações de entidade, de valor, de época e de léxico",
  F02: "COMPARACAO_VARIAVEIS.md: a mesma semente repete o texto (10 de 10) e 100 sementes dão 100 elencos distintos",
  F03: "A/B nas mesmas sementes: léxico reduz repetição de quadrigramas 0,0486 → 0,0274 e recusas por época 713 → 0, e sobe a nota das réguas na mesma ficha; auto:false e fichas completas: 36 de 36 hashes iguais aos da v5.101 (fontes/va-ab-antes.json)",
  F04: "MANUAL_VARIAVEIS.md e RELATORIO_FINAL_VA.md gerados pelos dados; pilotos jujutsu 7e9a7f316c27 e ilhas-de-sal 6e65cb8ef11e e escritor anterior 3a3849aaf92b inalterados",
};
const ARQ_TESTE = { A: 'analise', B: 'geracao', C: 'valores', D: 'semente', E: 'integracao', F: 'verificacao' };
const DOD = 'Definição de concluído: teste positivo e negativo, nada mudado no escritor anterior, textos de controle do piloto e do escritor anterior inalterados';
export function tarefasVA() {
  const por = new Map(FONTE_VA.tarefas.map((t) => [t.id, t]));
  const nivel = new Map(); const niv = (id) => { if (nivel.has(id)) return nivel.get(id); const n = 1 + Math.max(0, ...por.get(id).dependencias.map(niv)); nivel.set(id, n); return n; };
  return FONTE_VA.tarefas.map((t) => {
    const f = FONTE_VA.fases[t.fase]; const idp = PREFIXO_VA + t.id;
    return {
      id: idp, programa: 'VA', refPrompt: t.id, fase: PREFIXO_VA + t.fase, titulo: t.tarefa, descricao: `${f.titulo}: ${t.tarefa}. Aceite mínimo: ${t.aceite}.`,
      categoria: f.titulo, tipo: 'macrotarefa', origem: 'pedido', prioridade: t.prioridade, onda: niv(t.id), legado: [],
      dependencias: t.dependencias.map((d) => PREFIXO_VA + d),
      subtarefas: [], criteriosAceitacao: [t.aceite, DOD], testesObrigatorios: [`tests/va/${ARQ_TESTE[t.fase]}.test.js › ${idp} ${t.aceite}`],
      arquivosAfetados: f.areas.split(/,\s*/).map((a) => (/\.js$/.test(a) && !a.includes('/') ? 'engine/src/' + a : /^procedural\//.test(a) ? 'engine/src/' + a : a)),
      riscos: [t.fase === 'E' ? 'pode mexer no site: o teste do site precisa continuar idêntico' : 'texto do bloco fora da faixa ou incoerente com o estado: validador, testes em massa e rastro'],
      migracao: null, rollback: 'reverter o commit; auto:false reproduz o comportamento anterior',
      estimativaComplexidade: t.fase === 'B' || t.fase === 'C' ? 4 : 3,
      notas: SITUACAO_VA[t.id] || null, estado: 'pendente', evidencias: [],
    };
  });
}
export function requisitosVA(tarefas) {
  const R = [];
  for (const [f, x] of Object.entries(FONTE_VA.fases)) R.push({ id: 'REQ-VA-' + f, origem: 'pedido do dono 2026-12-30 · ' + f, titulo: `${x.titulo} (${x.prioridade})`, tarefas: tarefas.filter((t) => t.fase === PREFIXO_VA + f).map((t) => t.id), obrigatorio: true });
  const rig = [
    ['Variáveis preenchidas pela própria aplicação, sem precisar do usuário', ['B01', 'B02', 'B03', 'B04', 'E01', 'E02']],
    ['Preenchimento coerente: só o que faz sentido no estado da história', ['C01', 'C02', 'C03', 'C04', 'F01']],
    ['Determinístico, com probabilidade dentro da coerência', ['D01', 'D02', 'F02']],
    ['Verificar e ajustar o que existe', ['A01', 'A02', 'F03']],
    ['Blocos versáteis para qualquer história, com adjetivos, advérbios, substantivos e locuções pelo contexto', ['B05', 'B06', 'B07', 'C05']],
  ];
  rig.forEach(([titulo, ids], i) => R.push({ id: `REQ-VA-CR-${String(i + 1).padStart(2, '0')}`, origem: 'pedido do dono 2026-12-30 · critérios', titulo, tarefas: ids.map((x) => PREFIXO_VA + x), obrigatorio: true }));
  return R;
}
