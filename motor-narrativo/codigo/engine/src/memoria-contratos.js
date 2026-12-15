/**
 * Motor narrativo — v4.21 · P04-A-01 · contratos das 15 camadas de memória (seção 37 da especificação mestra).
 *
 * Cada camada declara: função (para que serve), retenção (o que guarda, quanto e como esquece), recuperação (como se
 * consulta) e contrato (de onde vem no motor, a forma da saída e o que garante). `estado` diz, sem enfeitar, quanto da
 * camada existe hoje: 'implementada' (estrutura própria com retenção e recuperação), 'parcial' (existe, mas com lacuna
 * registrada em `lacuna`) ou 'ausente'. O validador recusa camada incompleta; `conferirCamadas` confere a saída real de
 * MEM.camadas() contra a forma declarada.
 */

const forma = (tipo, campos = []) => ({ tipo, campos });

export const CAMADAS_MEMORIA = [
  { id: 'trabalho', nome: 'memória de trabalho', estado: 'implementada',
    funcao: 'o que está em foco agora para o personagem (eventos da cena, lembranças recém-recuperadas)',
    retencao: { politica: 'capacidade fixa; ativação cai a cada troca de cena e o item sai abaixo do piso; cheio, sai o menos ativo', capacidade: 4, decaimento: 'ativação × 0,5 por cena; sai abaixo de 0,15' },
    recuperacao: { mecanismo: 'leitura direta do foco (MEM.emFoco)', custo: 'O(capacidade)' },
    contrato: { fonte: 'memoria.js · focar/decairTrabalho (AGG.mt)', saida: forma('lista', ['chave', 'tipo', 'ativacao', 'desde']), garante: ['nunca mais que a capacidade', 'ativação em (0, 1]', 'independe da memória episódica (apagar episódios não mexe no foco)'] } },
  { id: 'curtoPrazo', nome: 'memória de curto prazo', estado: 'implementada',
    funcao: 'os últimos eventos vividos ou testemunhados, na ordem',
    retencao: { politica: 'os 8 últimos e só do capítulo atual e do anterior', capacidade: 8, decaimento: 'sai com a idade (mais de 1 capítulo)' },
    recuperacao: { mecanismo: 'lista em ordem de chegada', custo: 'O(8)' },
    contrato: { fonte: 'memoria.js · absorver (AGG.curto)', saida: forma('lista', ['id', 'tipo', 'cap']), garante: ['no máximo 8', 'ordem dos eventos do núcleo'] } },
  { id: 'recente', nome: 'memória recente', estado: 'implementada',
    funcao: 'episódios dos últimos capítulos, ainda vívidos e sempre acessíveis',
    retencao: { politica: 'episódios com idade até 6 capítulos ficam quentes (o frio começa depois)', capacidade: null, decaimento: 'passa a episódica fria com a janela' },
    recuperacao: { mecanismo: 'os episódios do dono com cap ≥ atual − 6', custo: 'O(recentes)' },
    contrato: { fonte: 'memoria.js · episódios ainda não esfriados', saida: forma('resumo', ['total', 'desde']), garante: ['conteúdo completo sem ler o frio'] } },
  { id: 'episodica', nome: 'memória episódica', estado: 'implementada',
    funcao: 'o que o personagem viveu, com lugar, pessoas, resultado e emoção',
    retencao: { politica: 'nunca removida; esfria (conteúdo no frio), arquiva (pouco importante e antiga) e congela em blocos', capacidade: null, decaimento: 'acessibilidade A(t) = (0,35 + 0,4I + 0,3E + 0,1R) / (1 + Δt/60)' },
    recuperacao: { mecanismo: 'BM25 exato com índice invertido + contexto, importância, emoção, recência e pendência; poda por cota de bloco; canal obrigatório de pendências', custo: 'candidatos com termo em comum + blocos cuja cota alcança o K-ésimo' },
    contrato: { fonte: 'memoria.js · gravar/recuperar/esfriar', saida: forma('resumo', ['total', 'acessiveis', 'arquivados', 'poucoAcessiveis']), garante: ['recuperação igual à varredura completa', 'pendência não envelhece'] } },
  { id: 'semantica', nome: 'memória semântica', estado: 'implementada',
    funcao: 'o que o personagem sabe, crê ou teve refutado, com fonte, método, confiança e data',
    retencao: { politica: 'permanente; crença refutada fica marcada, não apagada', capacidade: null, decaimento: 'nenhum (só refutação)' },
    recuperacao: { mecanismo: 'por fato (MEM.conhecimento)', custo: 'O(fatos do personagem)' },
    contrato: { fonte: 'memoria.js · absorver (eventos saber/mentir/desmentir)', saida: forma('lista', ['fato', 'estado', 'metodo', 'fonte', 'confianca', 'desde']), garante: ['crença falsa não altera a verdade do núcleo'] } },
  { id: 'procedural', nome: 'memória procedural', estado: 'implementada',
    funcao: 'como fazer: práticas e operadores que o personagem domina',
    retencao: { politica: 'contagem por operador praticado (e por prática da cena), com o capítulo da última vez', capacidade: null, decaimento: 'lento: domínio n/(n+4) dividido por (1 + Δt/120)' },
    recuperacao: { mecanismo: 'domínio por operador (MEM.dominio) → custo efetivo (custoDoOperador)', custo: 'O(1)' },
    contrato: { fonte: 'memoria.js · absorver (ações bem-sucedidas do agente); acoes.js · custoDoOperador', saida: forma('mapa'), garante: ['prática reduz a energia do operador até a metade', 'sem prática cai devagar, nunca zera de uma vez'] } },
  { id: 'emocional', nome: 'memória emocional', estado: 'implementada',
    funcao: 'os episódios mais marcantes (emoção alta), que colorem o humor e as escolhas',
    retencao: { politica: 'episódios com emoção ≥ 0,75 nunca são arquivados (o arquivamento exige emoção < 0,6)', capacidade: null, decaimento: 'mais lento: a emoção entra na acessibilidade' },
    recuperacao: { mecanismo: 'filtro por emoção; peso emo na relevância', custo: 'O(episódios do dono)' },
    contrato: { fonte: 'memoria.js · episódios com emo ≥ 0,75; afeto.js (humor)', saida: forma('lista', ['cap', 'oque', 'resultado', 'emocao']), garante: ['episódio marcante não é arquivado'] } },
  { id: 'relacional', nome: 'memória relacional', estado: 'implementada',
    funcao: 'o saldo das relações com cada pessoa, pelo que aconteceu entre eles',
    retencao: { politica: 'soma das mudanças de relação por pessoa', capacidade: null, decaimento: 'nenhum' },
    recuperacao: { mecanismo: 'por pessoa', custo: 'O(1)' },
    contrato: { fonte: 'memoria.js · absorver (mudar_relacao)', saida: forma('mapa'), garante: ['igual à soma dos eventos do núcleo'] } },
  { id: 'prospectiva', nome: 'memória prospectiva', estado: 'implementada',
    funcao: 'o que o personagem pretende fazer: objetivos ativos do núcleo e intenções com gatilho e prazo',
    retencao: { politica: 'intenção aberta até ser cumprida ou vencer o prazo; objetivo enquanto ativo', capacidade: null, decaimento: 'não envelhece antes do prazo' },
    recuperacao: { mecanismo: 'intenções cujo gatilho (lugar, pessoa, tema) casa com o contexto (MEM.intencoesPara)', custo: 'O(intenções abertas)' },
    contrato: { fonte: 'memoria.js · pretender/intencoesPara/cumprirIntencao; nucleo.js · objetivosAtivos', saida: forma('lista'), garante: ['dispara só no contexto do gatilho', 'não vence antes do prazo', 'objetivos vêm do núcleo'] } },
  { id: 'narrativa', nome: 'memória narrativa', estado: 'implementada',
    funcao: 'o que a história deixou em aberto: perguntas, pendências, promessas ao leitor',
    retencao: { politica: 'enquanto aberto; resolvido fica contado', capacidade: null, decaimento: 'prazo da preparação (janela)' },
    recuperacao: { mecanismo: 'rede de questões e preparações (narrativa.js)', custo: 'O(abertas)' },
    contrato: { fonte: 'narrativa.js · questões e preparações (extras.narrativa)', saida: forma('objeto'), garante: ['promessa não some por envelhecimento'] } },
  { id: 'discursiva', nome: 'memória discursiva', estado: 'implementada',
    funcao: 'o que já foi dito e como: tópicos, referentes e conversas em curso',
    retencao: { politica: 'histórico curto por conversa (12 turnos)', capacidade: 12, decaimento: 'turnos antigos saem' },
    recuperacao: { mecanismo: 'última fala e tópico da conversa (dialogo.js, discurso.js)', custo: 'O(1)' },
    contrato: { fonte: 'dialogo.js/discurso.js (extras.discursiva)', saida: forma('objeto'), garante: ['correferência resolvida pelo histórico recente'] } },
  { id: 'leitor', nome: 'memória do leitor', estado: 'implementada',
    funcao: 'o que o leitor já sabe (fatos expostos), para não repetir nem pressupor o que não foi mostrado',
    retencao: { politica: 'permanente: fato exposto uma vez fica sabido', capacidade: null, decaimento: 'nenhum' },
    recuperacao: { mecanismo: 'conjunto de chaves expostas (mundo.js · expor)', custo: 'O(1)' },
    contrato: { fonte: 'mundo.js · leitorSabe (extras.leitor)', saida: forma('resumo', ['expostos']), garante: ['exposição não se repete'] } },
  { id: 'historica', nome: 'memória histórica', estado: 'implementada',
    funcao: 'o que de fato aconteceu no mundo, independentemente de quem lembra',
    retencao: { politica: 'permanente: log de eventos do núcleo (páginas antigas no arquivo)', capacidade: null, decaimento: 'nenhum — esquecimento de personagem não a apaga' },
    recuperacao: { mecanismo: 'consultas do núcleo por entidade, tipo e instante; reconstrução do estado', custo: 'índices do núcleo' },
    contrato: { fonte: 'nucleo.js · log e índices', saida: forma('resumo', ['eventos']), garante: ['o histórico reconstrói o estado autoritativo'] } },
  { id: 'autoral', nome: 'memória autoral', estado: 'parcial', lacuna: 'o plano do narrador está espalhado (preparações, saga, arcos); falta uma vista única',
    funcao: 'o que o autor planejou e prometeu: arcos, livros da saga, preparações a pagar',
    retencao: { politica: 'enquanto a obra durar; o que já foi pago fica contado', capacidade: null, decaimento: 'nenhum' },
    recuperacao: { mecanismo: 'saga.js (livro e arco atuais), narrativa.js (preparações)', custo: 'O(1)' },
    contrato: { fonte: 'saga.js/narrativa.js (extras.autoral)', saida: forma('objeto'), garante: ['preparação aberta tem prazo'] } },
  { id: 'permanente', nome: 'memória permanente', estado: 'implementada',
    funcao: 'o que nunca se perde: o arquivo da obra (eventos, capítulos, frio)',
    retencao: { politica: 'tudo, em disco (frio em arquivo, OPFS ou IndexedDB)', capacidade: null, decaimento: 'nenhum' },
    recuperacao: { mecanismo: 'leitura do frio por coleção e chave; checkpoint', custo: 'índice paginado com filtro de Bloom' },
    contrato: { fonte: 'frio.js · núcleo (total de eventos)', saida: forma('resumo', ['eventos']), garante: ['retomada idêntica', 'impressão digital confere o arquivo'] } },
];

export const ESTADOS_CAMADA = ['implementada', 'parcial', 'ausente'];

/** Problemas de uma camada (lista vazia = válida). */
export function validarCamada(c) {
  const p = []; const tem = (x) => typeof x === 'string' && x.trim().length > 0;
  if (!c || typeof c !== 'object') return ['camada não é objeto'];
  if (!tem(c.id)) p.push('sem id'); if (!tem(c.nome)) p.push('sem nome'); if (!tem(c.funcao)) p.push(`${c.id}: sem função`);
  if (!ESTADOS_CAMADA.includes(c.estado)) p.push(`${c.id}: estado inválido`);
  if (c.estado !== 'implementada' && !tem(c.lacuna)) p.push(`${c.id}: camada ${c.estado} sem lacuna registrada`);
  if (!c.retencao || !tem(c.retencao.politica) || !tem(c.retencao.decaimento) || !('capacidade' in c.retencao)) p.push(`${c.id}: retenção incompleta (política, capacidade, decaimento)`);
  if (!c.recuperacao || !tem(c.recuperacao.mecanismo) || !tem(c.recuperacao.custo)) p.push(`${c.id}: recuperação incompleta (mecanismo, custo)`);
  if (!c.contrato || !tem(c.contrato.fonte) || !c.contrato.saida?.tipo || !Array.isArray(c.contrato.garante) || !c.contrato.garante.length) p.push(`${c.id}: contrato incompleto (fonte, saída, garantias)`);
  return p;
}

/** Valida o conjunto: as 15 camadas da especificação, sem repetição, todas válidas. */
export function validarCamadas(lista = CAMADAS_MEMORIA) {
  const p = lista.flatMap(validarCamada); const ids = lista.map((c) => c.id);
  if (new Set(ids).size !== ids.length) p.push('camada repetida'); if (lista.length !== 15) p.push(`são ${lista.length} camadas, a especificação pede 15`);
  return p;
}

/** Confere a saída de MEM.camadas() contra a forma declarada em cada contrato. */
export function conferirCamadas(saida, lista = CAMADAS_MEMORIA) {
  const p = [];
  for (const c of lista) {
    if (!(c.id in saida)) { p.push(`${c.id}: ausente da saída`); continue; }
    const v = saida[c.id]; const f = c.contrato.saida;
    if (v == null) { if (c.estado === 'implementada' && !['narrativa', 'discursiva', 'autoral', 'leitor'].includes(c.id)) p.push(`${c.id}: vazia`); continue; }
    if (f.tipo === 'lista' && !Array.isArray(v)) p.push(`${c.id}: deveria ser lista`);
    if ((f.tipo === 'mapa' || f.tipo === 'objeto' || f.tipo === 'resumo') && (typeof v !== 'object' || Array.isArray(v))) p.push(`${c.id}: deveria ser objeto`);
    const itens = f.tipo === 'lista' ? v : f.tipo === 'resumo' ? [v] : [];
    for (const x of itens) for (const k of f.campos) if (!(k in x)) { p.push(`${c.id}: falta o campo ${k}`); break; }
  }
  return p;
}
