/**
 * Programa MN (2026-12-24) · fonte: docs/desenvolvimento/fontes/Grafo-Claude-Motor.json e Prompt-Claude-Motor.md.
 *
 * Importador idempotente pedido no prompt (seção 2, item 4): lê as 141 tarefas do JSON, confere que correspondem às
 * tabelas do prompt e acrescenta a reconciliação com a v5.47:
 *  - situação de cada tarefa no código atual (o que foi reproduzido, o que existe fora da geração, o que falta);
 *  - vínculos muitos-para-muitos com tarefas do grafo legado (a capacidade antiga é reaproveitada, não contada de novo);
 *  - tarefas acrescentadas (ADICOES), cada uma com justificativa e as tarefas que passam a depender dela.
 * Os IDs recebem o prefixo `MN-` no grafo combinado; o ID curto continua sendo a referência ao prompt.
 *
 * `node definicao-mn.mjs --verificar` imprime a conferência e sai com código 1 se algo divergir.
 */
import { readFileSync } from 'node:fs';
const RAIZ = new URL('../../', import.meta.url).pathname;
const F = RAIZ + 'docs/desenvolvimento/fontes/';
export const FONTE = JSON.parse(readFileSync(F + 'Grafo-Claude-Motor.json', 'utf8'));
const PROMPT = readFileSync(F + 'Prompt-Claude-Motor.md', 'utf8');
export const PREFIXO = 'MN-';

// ── tarefas acrescentadas na reconciliação: [id, fase, prioridade, deps, tarefa, aceite, entraEm, justificativa]
export const ADICOES = [
  ['A00', 'A', 'P0', [], 'Importar o grafo MN, conferir com as tabelas do prompt e reconciliar com o legado',
    'IDs, prioridades, dependências e ondas idênticos às tabelas; todo vínculo legado existe; grafo combinado sem ciclo', [],
    'Pedido do prompt (seção 2, item 4): importador idempotente compatível com construir-grafo.mjs.'],
  ['D10', 'D', 'P0', ['D03', 'A06'], 'Separar sementes de decisão, de prosa e de ensaio',
    'Trocar só a semente de prosa muda o texto e mantém eventos, estado e sorteios materiais idênticos', ['J02'],
    'Exigido no algoritmo por cena (seção 6, passo 1) e em nenhuma tarefa das tabelas.'],
  ['H11', 'H', 'P0', ['A05'], 'Fixar a regra de contagem do corpo e conferir com contador independente',
    'Hifens, numerais, cabeçalhos e diálogos têm regra escrita; dois contadores independentes dão o mesmo número em 50 capítulos', ['H09'],
    'Critério rígido da seção 11 ("fixe a regra de contagem… e teste com contador independente"); a auditoria mostrou que piloto e genérico contam diferente.'],
  ['L07', 'L', 'P0', ['L03'], 'Manter estável o custo por capítulo à medida que o histórico cresce',
    'Na mesma obra e perfil, ms por capítulo na janela 1.000–2.000 fica no máximo 1,2 vez o da janela 1–100', ['J06', 'R02'],
    'Limitação registrada na v5.47: no modo com texto o custo sobe de ~170 para ~518 ms por capítulo. Sem isso, 10 mil capítulos não cabem no orçamento.'],
  ['L08', 'L', 'P0', ['L06', 'R01'], 'Projetar custo por perfil e pausar por margem de disco antes de ensaios longos',
    'Projeção própria para 100, 1.000, 10.000, 50.000 e 100.000 capítulos; com margem de disco abaixo do limite o runner pausa com cursor salvo', ['J04'],
    'Seção 4 do prompt; L06 só exibe o disco e R03 só projeta os 100 mil integrais.'],
  ['N08', 'N', 'P0', ['N03', 'N04', 'M07', 'D09'], 'Consultar a cadeia de nove elos (5 → 4.800) com arquivo frio, segredo parcial e ramo evitado',
    'De cada consequência chega-se à humilhação do capítulo 5 depois de reiniciar o processo; no ramo sem traição a cadeia para no elo certo', ['J04'],
    'Teste nomeado na seção 10 do prompt e nos textos anexos; nenhuma tarefa das tabelas o executa.'],
  ['P08', 'P', 'P1', ['P06', 'N06', 'C07'], 'Executar o caso Lara: transmigração em 12 capítulos e carta no capítulo 900',
    'Os seis momentos da tabela do prompt são conferidos no registro confirmado; a consulta do capítulo 900 funciona depois de reiniciar', ['J03'],
    'Produto mínimo útil descrito no prompt ("Exemplo de divergência em uma transmigração"); só aparecia como exemplo.'],
  ['G09', 'G', 'P1', ['F02', 'G01', 'G05'], 'Ligar à geração a dramaturgia da v5.39–5.47 (escalada, viradas, clímax, cena e sequela)',
    'Obra de 30 capítulos tem clímax detectado no último ato e A/B com o mesmo avaliador não piora; cada peça ligada tem ablação', ['J03'],
    'Limitação registrada na v5.47: dramaturgia.js existe e tem teste, mas não decide o texto, e o livro não chega a um clímax.'],
];

// ── vínculos com o grafo legado (a capacidade antiga é base a reaproveitar, não evidência da tarefa nova)
const B = (n) => 'P01-BUG-' + String(n).padStart(3, '0');
export const LEGADO = {
  A00: ['P00-B'], A01: ['P00-C'], A02: [], A03: ['P00-B', 'P17-B'], A04: ['P17-A', 'P15-F'], A05: ['P15-A-02'], A06: ['P15-A'],
  B01: ['P02-E', B(14)], B02: ['P02-B', 'P16-D'], B03: ['P02-D'], B04: ['P02-D', B(13)], B05: ['P16-D'], B06: ['P02-G'], B07: ['P02-C'], B08: ['P16-D'], B09: ['P02-G', B(16)], B10: ['P02-B'],
  C01: ['P13-B'], C02: ['P13-C'], C03: ['P13-E'], C04: ['P13-D'], C05: ['P13-D'], C06: ['P13-E'], C07: ['P13-E'], C08: ['P13-C', 'P18-J'],
  D01: ['P03-C', B(32)], D02: ['P01-F', 'P04-D'], D03: ['P03-B', 'P06-C'], D04: ['P03-E'], D05: ['P01-D'], D06: ['P06-D'], D07: ['P01-B', 'P11-E'], D08: ['P13-A', B(24)], D09: ['P13-E'], D10: ['P15-C'],
  E01: ['P04-D'], E02: ['P08-D', 'P08-E'], E03: ['P04-B', B(11)], E04: ['P04-B', 'P02-F'], E05: ['P04-C'], E06: ['P05-E', 'P18-F'], E07: ['P13-E'],
  F01: ['P06-B'], F02: ['P06-A', 'P07-A'], F03: ['P05-B', 'P18-D'], F04: ['P05-G', 'P18-H'], F05: ['P06-C', 'P06-E'], F06: ['P06-E'], F07: ['P05-I'], F08: ['P05-H'], F09: ['P07-E'],
  G01: ['P07-C'], G02: ['P05-D'], G03: ['P05-D', 'P05-F'], G04: ['P07-D'], G05: ['P07-F'], G06: ['P11-C', 'P08-C'], G07: ['P09-G', B(28)], G08: ['P07-B'], G09: ['P18-K'],
  H01: ['P03-G', 'P09-A'], H02: ['P03-G', B(36)], H03: ['P09-B', 'P09-C'], H04: ['P09-E'], H05: ['P10-A', 'P10-B'], H06: ['P10-C', 'P10-D'], H07: ['P08-A', 'P08-B'], H08: ['P06-F', B(17)], H09: [B(17)], H10: ['P11-A'], H11: [],
  I01: ['P18-J'], I02: ['P18-J'], I03: ['P11-A'], I04: ['P11-E'], I05: ['P02-E'],
  J01: ['P16-A'], J02: ['P18-J'], J03: ['P16-H'], J04: ['P16-E'], J05: ['P16-H'], J06: ['P16-I'], J07: ['P16-I'], J08: ['P16-I'], J09: ['P17-D'],
  K01: ['P14-B'], K02: [], K03: ['P09-D'], K04: ['P15-A'],
  L01: [], L02: [], L03: ['P15-F'], L04: ['P15-D'], L05: ['P15-E'], L06: ['P15-F'], L07: ['P02-G'], L08: [],
  M01: ['P02-B'], M02: ['P02-B', 'P01-E'], M03: ['P02-B'], M04: ['P02-C'], M05: ['P04-A'], M06: ['P02-D'], M07: ['P16-F'], M08: ['P16-E'], M09: ['P02-B'],
  N01: ['P06-C'], N02: ['P18-B'], N03: ['P06-C'], N04: ['P04-D'], N05: ['P07-F', B(11)], N06: [], N07: ['P06-D'], N08: ['P16-F'],
  O01: ['P18-I'], O02: ['P05-A', 'P18-D'], O03: ['P05-B', 'P06-B'], O04: [], O05: ['P05-H'], O06: ['P05-H'], O07: ['P05-G', 'P18-H'], O08: ['P05-C'], O09: ['P16-E'], O10: ['P12-A'],
  P01: ['P13-C'], P02: ['P13-D'], P03: ['P13-D'], P04: [], P05: [], P06: ['P13-E'], P07: ['P18-J'], P08: [],
  Q01: ['P16-B'], Q02: ['P01-D'], Q03: ['P10-B', 'P10-C'], Q04: ['P05-D'], Q05: ['P07-C'], Q06: ['P06-F'], Q07: ['P11-A'], Q08: ['P13-A', B(37)],
  R01: ['P00-C'], R02: ['P16-I'], R03: ['P16-I'], R04: ['P16-I'], R05: [], R06: ['P17-D'],
  S01: ['P09-D', 'P17-A'], S02: [], S03: ['P17-D'],
};

// ── situação na v5.47, conferida em 2026-12-24 (reproduzido = executado agora; por leitura = lido no código atual)
export const SITUACAO = {
  R02: 'Feito na v5.76: tools/mn/cem-mil-estado.mjs (cemMilEstado) — 100 mil passos de estado sem texto: agentes (AG.simular; as ações do passo entram no núcleo), emoções por evento, leitor informacional, agenda diferida (eco 50 passos depois, emitido com a causa) e causas conferidas; informações remotas nos marcos (fato do passo 1, primeiro evento, causa do último eco). Em 100 mil passos: 7,3 s, 0,067 ms por passo no fim, heap ~320 MB, 64 mil eventos, 32 mil ecos todos ligados à causa certa, fato e evento do passo 1 consultáveis. A agenda diferida passou a ter índice de pendentes e contagem por raiz (mesmo comportamento, conferido contra a versão anterior), porque varria tudo o que já tinha vencido. Achados: no modo só de estado, apenas um agente (Toji) age; o leitor recebe os eventos mas, sem arcos, não registra surpresa; o neuroticismo do agente que age satura em 1 depois de 100 mil passos. Registro em docs/desenvolvimento/CEM_MIL_ESTADO.json; o relatório diz que é estado, não "100 mil capítulos com texto".',
  K02: 'Feito na v5.74: comandos-revisao.js (interpretarComando, previaDoComando, executarComando) — gramática restrita (trocar, remover, inserir, restaurar; trechos entre aspas; cena e ocorrência opcionais); fora dela, recusa com motivo. Ambíguo (trecho em mais de uma cena, várias ocorrências sem dizer qual, trecho ou ocorrência inexistente, pronome solto) devolve só a prévia e não grava nada, nem com aprovação; sem ambiguidade passa por aplicarEdicao: fato preservado entra, mudança de fato fica pendente e, aprovada, vai para ramo novo. No capítulo gerado, trocar o nome do protagonista sem dizer a ocorrência é só prévia, e em todas fica pendente.',
  J04: 'Feito na v5.73: tools/mn/ensaio-j04.mjs (rodarEnsaioJ04) — 100 capítulos em lotes duráveis, cada etapa num processo: referência; outro processo morto (SIGKILL) no meio da gravação do lote 5 (40 capítulos confirmados); um terceiro retoma e termina igual à referência (sem pular nem repetir, mesmos eventos); o frio indexa os 4.839 eventos num processo e responde noutro igual à varredura integral; o volume 1–100 é selado e, noutro processo, uma alteração material aprovada desfaz um acontecimento do capítulo 50 num ramo novo — no principal, manifesto, selo, eventos, capítulos e volume exportado ficam iguais. Registro em docs/desenvolvimento/ENSAIO_J04.json.',
  J05: 'Bloqueada à espera de leitores reais (dono: Alexandre). Preparado na v5.73: tools/mn/leitura-cega.mjs e docs/desenvolvimento/leitura-cega/ — 12 pares encadeados (fim de um capítulo e começo do seguinte, ~900 palavras), padrão × dramaturgia, ordem sorteada, chave separada, página autônoma que exporta as respostas, protocolo (mínimo de 5 leitores e 30 comparações por critério; teste do sinal p < 0,05) e análise que não decide sem respostas reais. Nenhum leitor simulado.',
  J03: 'Feito na v5.73: tools/mn/validar-integral.mjs (validarIntegral, validarObra, relatorioMarkdown) — cinco cenários × três sementes × 30 capítulos no tamanho padrão; por semente: falhas (exceção, erros de forma, críticos graves, viradas faltando), repetições (rep3/rep4, frases longas repetidas, títulos), custos (ms por capítulo, palavras/s, heap) e bloqueados (exceção, sem material, corpo curto, 60%+ de frases já vistas). Relatório em docs/desenvolvimento/VALIDACAO_J03.md: pilotos sem bloqueio (nota 52–53, ~3,3 s/capítulo, crise e clímax faltando em 2 de 6 sem a opção de dramaturgia); mundos genéricos esgotam o material no capítulo 4–5 e repetem 60–75% das frases daí em diante (25–27 capítulos bloqueados por obra, nota 4–10), e o gênero não muda nada no enredo genérico.',
  G09: 'Feito na v5.72: dramaturgia-geracao.js, opção dramaturgia (true ou peças desligáveis) — fase do capítulo pela posição; peças escalada (obstáculo do agravamento em diante), viradas (incidente, revelação no meio, dilema forçado na crise com janela relativa de 25%), clímax (luta guardada para crise e clímax) e sequela (reação depois da cena, decisão depois da luta). Obras de 30 capítulos: clímax no último ato em 4/4 completas e 6/6 curtas (sem a opção, 1/4 e 0/6); nota do mesmo avaliador Δ −0,08 (completas) e −0,11 (12 curtas), dentro do ruído; ablação de cada peça em docs/desenvolvimento/AB_G09.md. Fica como opção: o padrão só muda depois da leitura cega (J05). Avaliador corrigido: nome próprio depois de vírgula ("Severo") não conta como erro.',
  Q06: 'Feito na v5.71: perfis-extensos.js (PERFIS_EXTENSOS 5mil e 10mil, opcoesDoPerfil, auditarExpansao) — perfil é alvo com piso igual; o genérico estende pelo rendimento medido, e a cena acrescentada só para o piso entra só com função causal (evento, decisão, consequência) ou afetiva (reação, lembrança, interioridade), sem descrição nem exposição; capítulo abaixo do piso depois da revisão não é publicado (PISO, sem commit). Piloto: 5 mil publicado (≥ 5.000 por capítulo); 10 mil bloqueado (~7.900 palavras); mundos livres bloqueados por falta de material.',
  Q07: 'Feito na v5.71: alinhamento-semantico.js (verificarAlinhamento) — sobre compararFatosTexto, acusa como pendência que exige resolução: número, objeto, locutor de fala, morte (nova ou sumida), segredo revelado e ambiguidade (pronome com dois candidatos onde havia nome); paráfrase íntegra passa; no capítulo gerado, identidade e pontuação passam e trocar o locutor acusa.',
  Q08: 'Feito na v5.71: tools/mn/matriz-cenarios.mjs (rodarMatriz) — cinco cenários (inédita sem magia nem combate em dois gêneros, inédita com dois protagonistas, piloto em fantasia, piloto adaptado em realista); o resíduo do piloto (personagens, títulos, técnicas, portal) sai de uma obra do próprio piloto; nenhum resíduo, magia ou combate no cenário inédito, os dois protagonistas são foco. Achados e corrigidos: metadados das frases e chaves da saída de Ilhas de Sal saíam com termos do piloto ("fatoFala": "Infinito", controle.Infinito, mundo.toji); agora passam pelo vocabulário do universo. Resta um identificador interno (texto de calibração com a semente "gojo").',
  I03: 'Feito na v5.70: comparar-fatos-texto.js (compararFatosTexto) — alinha as frases do original e da edição e compara entidades, números, negação (com concordância negativa), tempo, lado do corpo e tipo de ato de fala; efeitos declarados no registro viram âncora (conflito quando a edição contradiz). Detecta mão esquerda → direita e recusa → promessa; paráfrase que preserva os fatos e edição só de pontuação não acusam nada, inclusive num capítulo gerado.',
  I04: 'Feito na v5.70: edicao-ramo.js (aplicarEdicao, registrarTextoDaCena, lerVersoesDaCena) — histórico de versões por cena; edição superficial entra no mesmo ramo guardando a anterior; alteração material fica pendente sem aprovação explícita, com as mudanças e a prévia de impacto (dependentes recalculados); aprovada, vai para um ramo novo com o acontecimento substituído e o texto novo, e o ramo e o texto anteriores ficam intactos.',
  I05: 'Feito na v5.70: historicoDeEdicoes, restaurarVersao (restaurar cria versão nova, o histórico guarda a restauração) e exportarVolume (capítulos em ordem, versão original ou atual, contagens e impressão); conferido em outro processo sobre o mesmo banco: mesma ordem, contagens, impressão e histórico.',
  H10: 'Feito na v5.69: equivalencia-texto.js (verificarEquivalencia) — por cena, todo evento apontado por frase existe confirmado no núcleo; todo evento material que uma frase contava continua contado por frase presente no texto final, ou está numa elipse autorizada e rastreada ({ evento, motivo }); frase presente com evento inexistente invalida. Nos pilotos e no mundo livre todos os capítulos são equivalentes; tirar a frase de quem pegou o objeto invalida a cena, e a elipse com motivo a torna válida e fica no relatório.',
  H09: 'Feito na v5.69: opção piso (palavras do corpo, sem o título) — gerarObra conta cada capítulo no texto final, depois da revisão (palavrasDoCorpo); abaixo do piso, o capítulo não sai do gerador e vem erro PISO com diagnóstico (capítulo, palavras, quanto falta, planejador, causa), então o lote durável não faz commit (manifesto, capítulos e diário intactos). No planejador genérico, com piso, o capítulo ganha cenas pelo rendimento medido (até 160), mas só enquanto as cenas trazem material novo: se as duas últimas repetem mais de 60% das frases, o motor para de encher, fecha o capítulo e explica que falta enredo no pacote. Resultado honesto nos mundos de teste: na v5.69 o piso 500 era alcançado com ajuda de descrição; desde a v5.71 (Q06) a expansão só entra com função causal ou afetiva, e o que se alcança fica entre 400 e 450 conforme a semente (Mares de Vidro e Cidade dos Relógios têm pouco material); acima disso, diagnóstico. Sem piso, nada muda (pilotos com hashes iguais).',
  H08: 'Feito na v5.68: no planejador genérico (enredo-generico.js), orçamento de palavras por função da cena (PESO_FUNCAO: confronto 1,4, revelação 1,3 … descanso 0,6); a cena abaixo do orçamento cresce por decisão, reação de quem está junto e consequência, cada passo com evento no núcleo e causa do anterior, só com frase ainda não usada na obra e nunca por adereço. A/B com o mesmo avaliador (tools/mn/avaliar-generico.mjs, dois mundos livres, três sementes), nenhuma linha piora: alvo 500 — palavras/alvo 0,635 → 0,898, frases com evento 0,31 → 0,48, frases distintas 0,603 → 0,699, adereços iguais; alvo 1.200 — 0,63 → 0,88 e distintas 0,35 → 0,49; caso da auditoria mares-5000: média 1.098 → 1.647 palavras e repetição literal 86,9% → 68,3%. Compatibilidade: semDesenvolvimento reproduz o texto anterior (a linha de base da A01 usa esse modo); os pilotos não passam pelo genérico (hashes iguais). O piso de corpo (5.000 palavras) continua com a H09.',
  S01: 'Feito na v5.67: tools/mn/comparar-tecnicas.mjs e docs/desenvolvimento/TECNICAS_OPCIONAIS.md — as sete famílias fora do caminho da geração (recuperação híbrida, emoções em quatro escalas, repetição estrutural, HTN por níveis × com operadores, IPOCL, cânone com dependências, confirmação transacional) rodam A e B na mesma entrada e com os mesmos limites, com métrica de verdade conhecida e tempo de CPU; regra única de decisão (orçamento: 5% do custo medido de um capítulo). Resultado: incorporar recuperação híbrida (lembranças opcionais), emoções multitemporais, HTN com operadores e confirmação transacional; auditar repetição por nível, IPOCL e cânone. São decisões: ligar cada uma à geração continua exigindo A/B do texto (G09, H08 e as próximas).',
  J02: 'Feito na v5.66: tools/mn/vertical.mjs — 12 capítulos em lotes duráveis em dois mundos livres (Mares de Vidro e o novo Cidade dos Relógios, sem magia nem combate, em tools/mn/fixtures.mjs) e nos dois pilotos; o processo é morto no meio do 2º lote e outro retoma: os 12 textos saem iguais aos da geração contínua e aos da obra em memória; do diário reaberto, um fato do começo (quem soube ou teve o quê) é achado pelo índice; confronto-texto.js compara cada capítulo com a projeção do núcleo (nomeado antes de existir, condutor de cena ausente, morto agindo, vocabulário de outro universo): zero problemas nos quatro mundos, e os casos negativos são achados. Observado: no planejador genérico os capítulos saem com ~300 palavras para alvo 500 (piso é a H09).',
  P08: 'Feito na v5.65: tools/mn/caso-lara.mjs (executarCasoLara) — a cartógrafa transmigra para Lara (registro de almas), lembra a morte de Caetano (conhecimento da obra), e o caso roda pelo núcleo com epistemologia estrita gravando cada capítulo no diário SQLite; os seis momentos são conferidos: cap. 1 Nádia desconhece a origem mas testemunha o comportamento e o leitor a recebe; cap. 3 Caetano vivo, mapa ilegível, previsão refutada e funeral proibido (guarda-canonica.js); cap. 4 o dito, a crença de Nádia e o fato em camadas; cap. 7 a perda causa a escolha nova, a dívida do salvamento continua exigível e Caetano recusa obedecer; cap. 12 a pergunta da rota só é paga com a pista; cap. 900, depois de reabrir o banco, evento, testemunhas, versão contada, transmissão e cadeia até a lembrança. Achado e corrigido: com epistemologia estrita, quem testemunhava uma mentira, negação, relato ou pergunta aprendia a verdade escondida (FALA_SOBRE_FATO no núcleo).',
  N07: 'Feito na v5.64: previa-impacto.js (prepararMudanca) — antes de desfazer ou substituir um acontecimento, a prévia lê o diário e separa dependentes por vínculo registrado (diretos e indiretos, com caminho), efeitos perdidos, mantidos e novos, e incertezas (posteriores sem vínculo que tocam as mesmas pessoas ou coisas); cancelar não toca no ramo; confirmar cria ramo novo, recusa prévia velha e devolve o que regenerar, o que conferir e o que é seguro; exercido também sobre o diário de uma obra gerada em lotes.',
  L08: 'Feito na v5.64: projecao-custo.js (ajustarCusto, projetarCusto) — custo por capítulo a + b·capítulo ajustado às medidas do próprio perfil, projeção para 100, 1.000, 10.000, 50.000 e 100.000 capítulos (tempo, disco, cabe com a margem, extrapolação marcada); CLI tools/mn/projetar-custo.mjs por perfil; executarLotesComMargem no lote durável pausa antes do lote quando a sobra ficaria abaixo da margem, salva o cursor (coleção cursor) e retoma em outro processo com o mesmo texto. A inclinação medida numa amostra curta é instável (0 a 0,8 ms por capítulo entre execuções); por isso a projeção marca extrapolação acima de 10× a amostra.',
  L06: 'Feito na v5.63: diagnostico-obra.js (diagnosticarObra) — disco restante e capítulos que cabem, último commit, estimativa por lote e do que falta, gargalo (gerar × gravar e a fase dominante) e retomada segura, sem inventar número quando falta dado; gerarLoteDuravel grava os tempos de cada lote (coleção diagnostico, depois do commit); CLI tools/mn/diagnostico.mjs (sai com código 3 se a retomada não for segura) e painel Diagnóstico no site (espaço pela cota do navegador), conferido no teste do site.',
  N06: 'Feito na v5.63: inspetor-obra.js (inspecionar, inspecaoEmLinhas) — cena, personagem, objeto, relação e arco com origem, motivação, desfecho, efeitos e pendências, a partir do registro confirmado; visão do autor e visão de um personagem (só o que ele participou ou testemunhou, ocultos contados sem revelar); nomes nos termos do universo (obra.adaptarTermos, o núcleo guarda os do piloto); CLI tools/mn/inspecionar.mjs e painel Inspetor no site, conferido no teste do site.',
  Q05: 'Feito na v5.62: interesse-janelas.js (medirInteresse, PESOS_INTERESSE) — ritmo, revelação, custo, relação e expectativa por cena e por janela de capítulos, a partir dos eventos confirmados; cena tranquila com função (muda expectativa, relação ou informação) separada da tranquila vazia; janela estagnada quando nada mudou, com recomendações sem combate na ordem dos pesos do gênero e decisão registrada; no gerador real (Ilhas de Sal, 9 capítulos) nenhuma janela estagnada, custo abaixo de 2 ms. Ainda não liga à geração (medida e diagnóstico).',
  L07: 'Feito na v5.75: ao todo catorze varreduras que cresciam com a obra viraram índices ou caches com texto idêntico (450 capítulos com o hash de antes; 150 com o da v5.73): contexto retórico, paralelos, objetivos, relações nas tentativas (v5.62); objetivo por id e por chave no enredo, perguntas abertas, idf por consulta, perguntas por arco, vista de arco fechado, forma em cache (v5.74); expressão de nome na correferência e classificação de personagens nas tentativas (v5.75). Medição só de tempo em processos separados (tools/mn/medir-l07.mjs, docs/desenvolvimento/MEDICAO_L07.json): última rodada de cinco, mediana 1,12 (0,98–1,17); somando as quinze execuções, mediana 1,17, mas 5 delas passaram de 1,2 — a janela 1–100 varia muito entre execuções do mesmo código. Heap ainda cresce até ~300–550 MB.',
  M09: 'Feito na v5.61: intercambio-obra.js — pacote de obra com formato e impressão que vai e volta entre SQLite, IndexedDB (testado com fake-indexeddb), arquivos e memória; versão mais nova recusada sem gravar, cota estourada com diagnóstico, adulterado recusado. Não há adaptador OPFS no motor (o Worker do site usa OPFS por conta própria).',
  O09: 'Feito na v5.61: tools/mn/estresse-personagens.mjs — 20.000 personagens em 60 capítulos, regime detalhado contra seletivo: erro material zero, violações zero, detalhe perdido medido (só nos níveis 0–1), contagem por nível e custo (seletivo dezenas de vezes mais barato).',
  P07: 'Feito na v5.61: lote-editorial.js — lote JSON comum só com as cenas autorizadas, instrução copiável, reimportação por versão e impressão, retorno manual (sem IA) aceito, cena não autorizada recusada; sem nenhum código de rede.',
  O10: 'Feito na v5.61: emergencia.js (simularEmergencia) — catálogo geral igual para todos, agentes escolhem por objetivo, crença e custo, o mundo aplica posse exclusiva e custo só quando a troca acontece; dois cenários diferentes só nos recursos e crenças dão soluções explicáveis e consequências distintas.',
  G08: 'Feito na v5.61: direcao-retroalimentada.js — platô (abaixo do alvo sem melhorar por uma janela) gera uma correção entre opções válidas, limitada por capítulo; catástrofe sem preparação nunca é escolhida; sem opção válida, pausa.',
  M08: 'Feito na v5.60: tools/mn/medir-escala.mjs — eventos completos, índices, anotações FTS5 e ramos medidos de verdade por janela (arquivo consolidado), com bytes por evento, bytes marginais, tempo de gravação e de consulta.',
  N08: 'Feito na v5.60: cadeia de nove elos 5 → 4800 gravada por um processo no diário SQLite e consultada por outro (reinício); ramo sem traição para na tempestade. O armazenamento frio usado é o diário SQLite durável.',
  P06: 'Feito na v5.60: sobrevivência derruba funeral e aliança em cascata, previsões atualizadas, fonte original (impressão) e lembrança preservadas. Corrigido em propagarDivergencia: marco cuja dependência divergiu agora é invalidado mesmo depois de a própria janela passar (antes contava como divergência própria).',
  O08: 'Feito na v5.60: escolherComExperiencia — experiência com traição, confiança e medo mudam a estimativa de ser traído (crença, nunca saber) e o autocontrole pesa contra o impulsivo; a experiente muda de estratégia e pode errar com quem é leal.',
  F09: 'Feito na v5.60: auditarEncerramento, transferirObrigacao e abandonarObrigacao — encerramento de volume ou obra só é aceito com cada obrigação paga, transferida (e a nova resolvida) ou abandonada com justificativa, e sem pergunta aberta ao leitor.',
  P05: 'Feito na v5.59: validarConteudoIntimo — só adultos com idade física confirmada (alma adulta em corpo jovem conta como menor), consentimento registrado e perfil que permite; menor é recusa; dado incerto é tratamento seguro (corte, nada íntimo escrito).',
  G06: 'Feito na v5.59: funcao-cena.js (pontuarCenas) — risco, custo, informação e consequência pelos eventos da cena; sem função é corte (inclusive ação sem risco nem consequência), repetição de vizinha é fusão.',
  O07: 'Feito na v5.59: faccoes.js — segredos por nível de acesso (membro não herda tudo), conhecimento institucional separado, decisões pelas metas da facção pesadas pelos valores do líder; troca de liderança muda as decisões seguintes sem reescrever as passadas.',
  F08: 'Feito na v5.59: subtramas.js — subtrama sincroniza com o relógio principal ao ser retomada; quem sai envelhece, cumpre agenda e aplica efeitos pelos níveis de detalhe; reencontro que o descreva como antes é recusado. Corrigido arredondamento acumulado da idade em niveis-detalhe.js.',
  F07: 'Feito na v5.59: progressao-poder.js — habilidade nova só por treino suficiente ou evento autorizado; limitações anteriores ficam e só saem pelo evento próprio; consequência irreversível não se desfaz.',
  O06: 'Feito na v5.58: fila-fora-de-cena.js — fila por capítulo com atualização preguiçosa, viagem com tempo mínimo e custo, encontro aceito só se os dois chegam a tempo e com recursos.',
  P03: 'Feito na v5.58: viagem-mundos.js — relógio por mundo (taxa), custo de passagem, itens rastreados (inertes sem regra, nunca apagados; consumidos continuam consumidos), habilidades pela conversão autorizada, idade pelo tempo vivido fora.',
  Q02: 'Feito na v5.58: transferencia.js — entregar e receber viram o mesmo evento transferir (de → para), sem mudar a posse duas vezes; só quem tem entrega; nome ambíguo não confirma e devolve os candidatos.',
  O04: 'Feito na v5.58: futuros-alternativos.js (simularFuturos) — cada opção numa cópia do núcleo com gerador de ensaio próprio e a mesma avaliação; o núcleo de produção (hash), os segredos e os geradores de produção ficam intactos.',
  I02: 'Feito na v5.58: receberRetornosEditados — recusa base vencida, cena e IDs desconhecidos e perda de cena ou fato obrigatório; aceita só superfície, mudanças factuais viram propostas de ramo.',
  G05: 'Feito na v5.58: preparacao-pagamento.js — preparação, pista e promessa com prazo; pagamento só aponta preparação anterior e precisa mudar o estado (evento com efeito) ou a compreensão do leitor; deus ex machina recusado, prazo vencido marcado, sem pagar duas vezes.',
  F06: 'Feito na v5.58: tentarObjetivo (htn-operadores.js) — falha dramática (evento de consequência ligado aos passos que aconteceram), adiamento justificado (requisito que vem depois) ou diagnóstico (sem método ou limite de busca); nunca inventa recurso.',
  O03: 'Feito na v5.57: htn-operadores.js (criarHTN) — decomposição por métodos até operadores reais conferidos por N.previa, busca com limite de expansões, intenção ligada à cadeia de tarefas em cada evento, e reparo por outro método quando o núcleo recusa um passo, sem desfazer o que já aconteceu.',
  R01: 'Feito na v5.57: tools/mn/bench-etapas.mjs — conta capítulos planejados, simulados, escritos, verificados, arquivados e reabertos (conferidos por hash), com tempos de planejamento, simulação+realização (o motor as intercala), revisão, armazenamento e reabertura.',
  P04: 'Feito na v5.57: perfil-editorial.js — tetos por eixo (violência, terror, linguagem, romance adulto), elipse e intensidade decidem mostrar, atenuar, elipse ou omitir; o perfil nunca emite evento, pune ou mexe em reputação.',
  D10: 'Feito na v5.57: opcoes.sementes { decisao, prosa, ensaio } — decisão (subsistemas, cascata, diretor, agentes), prosa (obra, discurso, diálogo, criatividade, aprendizado e as funções de dizer do afeto, das metas e do enredo, isoladas dos geradores de decisão) e ensaio (nunca toca a obra). Trocar só a prosa muda o texto e mantém os eventos de cada cena, o estado material e o estado final dos geradores de decisão; sem sementes, a obra é a de antes. Limite registrado: as emoções sentidas nas reações narradas dependem da prosa (camada de expressão), e o gerador da focalização é tratado como prosa.',
  H06: 'Feito na v5.56: voz-interlocutor.js (adaptarFala) — registro formal, íntimo, hostil e ironia com subtexto, mesmos fatos afirmados; segredo não partilhado vira evasiva e sai dos fatos afirmados.',
  M06: 'Feito na v5.56: projecoes-incrementais.js (criarProjecao) — snapshot, projetar por deltas, compactar (apaga só snapshots) e reconstruir; integral, snapshot + deltas e restauração de backup dão o mesmo estado; snapshot adulterado é pego pelo replay integral.',
  Q01: 'Feito na v5.56: dez variantes de matar (realizado, tentado, frustrado, negado, intenção, desejo, relato, sonho, hipótese, possibilidade) com leitura e proposição distintas; só o realizado põe a morte no mundo.',
  F04: 'Feito na v5.56: planos-concorrentes.js — conflito de planos pelo mesmo recurso no mesmo período; disputa resolvida por força (desempate determinístico) e o resultado afeta os dois lados no núcleo (recurso, força, relação), tudo ligado ao confronto fora de cena.',
  F05: 'Feito na v5.56: cadeia-causal.js (criarPlanejadorCausal) — caminhos com pré-condições que precisam valer até o fim; ameaça detectada antes de cada passo; replaneja por outro caminho; nunca emite eventos de outros nem devolve o que se perdeu.',
  P02: 'Feito na v5.56: reencarnação em corpo de criança (corpo jovem, maturidade só da alma), troca e retorno com criarRegistroDeAlmas; transferência exige motivo explícito; na troca, a alma deslocada também guarda a memória da passagem.',
  Q03: 'Feito na v5.56: atos-de-fala.js (atoDeFala) — afirmar verdade (contar) ou falso (mentir), prometer (compromisso), perguntar (pressuposição como hipótese), silenciar (nada ou suspeita), suspeitar; mentira não vira verdade no mundo e suspeita não vira saber.',
  N04: 'Feito na v5.56: historia-fato.js (historiaDoFato) — por pessoa, num instante passado: sabia, testemunhou, ouviu relato, acreditava no falso, ouviu negação ou desconhecia, com o evento; e quem contou e quem ocultou (mentiu ou negou).',
  D09: 'Feito na v5.55: retcon.js — cânone validado nos eventos confirmados do diário; impacto de retcon com dependentes e primeira cena afetada; aplicar cria ramo antes do evento mudado e preserva o anterior.',
  C08: 'Feito na v5.55: assistente-importacao.js — ler, sem código, validar, diferenças e pré-simulação em área temporária, parando na etapa do erro; paraFormatoDoMotor faz o carregador ler o formato 2 direto (os dois pilotos convertidos 1 → 2 geram texto idêntico).',
  C05: 'Feito na v5.55: conversao-universos.js — poder só funciona no destino com regra autorizada (vira, recurso, custo); sem regra fica indisponível, com proibição fica proibido; o uso passa pelo núcleo (usar_tecnica), que cobra o custo e recusa sem recurso.',
  C07: 'Feito na v5.55: propagarDivergencia — marco que não aconteceu invalida em cascata os dependentes (com cadeia e motivo), sai dos ativos e as previsões do transmigrado são conferidas; a memória da obra original fica intacta.',
  B09: 'Feito na v5.55: selarVolume/conferirVolumes e estenderHorizonte — checkpoint também no fim da obra (checkpointNoFim), ampliação só a partir do fim de um volume concluído, capítulos selados recusam regravação (SELADO), manifesto antigo lido sem ser reescrito.',
  L02: 'Feito na v5.55: opcoes-ambiente.js (negociarOpcoes) — site, Worker, modo com modelo e CLI passam pelo mesmo caminho; backend escolhido por capacidade, limites validados, opções ignoradas e ajustes (inclusive o de obra longa, antes silencioso) informados; o site mostra a nota e a CLI grava no manifesto.',
  L05: 'Feito na v5.55 (implementado na v5.54): lote-worker.js (iniciarLoteEmWorker) — lotes duráveis num Worker; pausar fecha o lote corrente; cancelar mata o Worker no meio da gravação (o Worker espera em cada etapa, então o cancelamento é determinístico); retomar em outro processo dá os mesmos capítulos.',
  L04: 'Feito na v5.54: orcamento-memoria.js (criarOrcamentoMemoria) e redimensionar no cache LRU — sob pressão reduz o opcional por prioridade, pausa acima do limite rígido, nunca reduz o obrigatório e recupera aos poucos. Busca e simulação entram por callback; ligar ao gerador real fica para a integração.',
  B08: 'Feito na v5.54: backup-obra.js (exportarBackup, restaurarBackup) — registros, diário, promessas e arquivos com impressões; pasta original apagada, restauração em processo limpo (tools/mn/backup-filho.mjs) continua a geração com textos e eventos iguais aos da original; adulterado e por cima de obra existente recusados.',
  J01: 'Feito na v5.54: tools/mn/gabarito-independente.mjs — gabarito que não importa nada do motor, lê o registro exportado e confere o texto: NOME, ORDEM, SEGREDO, CUSTO, POSSE, MORTE e NEGACAO, cada mutação com seu código.',
  N05: 'Feito na v5.54: obrigacoes-futuras.js — prometer/cumprir/adiar no diário SQLite, disparador por condição (evento com participantes), janela e política de adiamento; exigível no capítulo 100000 depois de reabrir o banco; pagar de novo devolve ja_paga sem gravar.',
  E07: 'Feito na v5.54: previsao-transmigrado.js (criarConhecimentoDaObra) — lembrança da obra congelada; previsão registrada no núcleo como prever, conferida pelos contratos dos marcos; divergência refuta a previsão e baixa a confiança das dependentes e, menos, das demais, com motivo.',
  G04: 'Feito na v5.53: informacao-leitor.js — o leitor como conhecedor separado: ironia dramática quando sabe de ameaça que o personagem ignora, curiosidade até a resposta, surpresa justa com pista anterior, e vazamentos acusa personagem que pensa ou diz o que só o leitor sabe.',
  C04: 'Feito na v5.53: alma-corpo.js (criarRegistroDeAlmas) — corpo, alma e identidade social separados; transferir alma (inclusive troca) não copia itens, relações dos outros, idade física nem habilidades físicas; conferirConservacao acusa duplicação.',
  H07: 'Feito na v5.53: ordem-relato.js (planejarRelato, conferirRelato) — cronológica, in medias res ou explícita; o retrospectivo leva mais-que-perfeito e conectivo, o instante do mundo nunca muda e o invariante é conferido.',
  H05: 'Feito na v5.53: pergunta-resposta.js (responderOnde) — pergunta de localização respondida pelo que o personagem sabe ou vê: resposta, ignorância motivada, crença desatualizada marcada, recusa ou evasão por proteção, desconfiança e poder.',
  H04: 'Feito na v5.53: expressao-referencial.js (criarReferenciador) — elipse, pronome, nome ou descrição conforme concorrentes do mesmo gênero na janela, homônimos e mudança de foco; dêixis do lugar do narrador.',
  H03: 'Feito na v5.53: oracao.js (realizarOracaoPT) unifica valência, regência, contração, concordância com sujeito composto, predicativo em gênero e número e talvez + subjuntivo, sobre a morfologia existente. O realizarOracao antigo de arvore.js (P09-C) continua no texto; trocar exige A/B.',
  H02: 'Feito na v5.53: vinculo-frases.js (verificarVinculos) — frase de fato, fala, interioridade ou descrição aponta o que a autoriza; acusa sem fonte, ID inexistente, entidade fora do alcance, crença alheia e objeto criado por acidente.',
  G01: 'Feito na v5.53: curvas-genero.js — sequência de funções dramáticas própria por gênero (mistério, aventura, romance, terror), tensão-alvo por capítulo, cenas ação/reação, respiro depois de pico e recuperarCurva que adia a função não cumprida e refaz o resto. Ainda não ligado ao planejador do texto (exige A/B).',
  P01: 'Feito na v5.53: docs/modelos-json/ com esquemas versionados (universo = pacote 2, premissa, alterações, edição), exemplos válidos e inválidos (Mares de Vidro) e INSTRUCAO_AUTORIA.md copiável; validarAlteracoes e validarEdicao em modelos-json.js.',
  E06: 'Feito na v5.52: decisao-acessivel.js (decidirComAcesso) e, com epistemicaEstrita, agente e testemunhas aprendem o fato; trocar só a testemunha muda a decisão posterior, com a justificativa rastreável.',
  E05: 'Feito na v5.52: resumos-reversiveis.js (consolidarReversivel, expandirResumo, criarLembrancas) — esquecer a pista não apaga o evento e o resumo conserva polaridade e fonte.',
  H01: 'Feito na v5.52: proposicoes.js — principal com polaridade/modalidade/tempo relativo à narração/foco; efeitos (Fato) só quando realizado; leitura em português distingue sucesso, tentativa, fracasso e negação; concordância de gênero só quando informado.',
  N03: 'Feito na v5.52: diario.consultaCausal por evento ou pessoa, ancestrais/descendentes/dependentes, paginada, com caminho até a origem, ciclos devolvidos sem travar e truncamento por profundidade informado; respeita ramos.',
  Q04: 'Feito na v5.52: vida-emocional.js — gatilho específico reativa a emoção, enfraquecendo com o tempo ficcional; mascaramento em público pelo autocontrole; emoção acima do limiar vira trauma na ficha com motivo.',
  G02: 'Feito na v5.52: emocao-avaliada.js — a mesma perda avaliada por cada um que sabe (OCC de P05-D): valor, afeto com a vítima (pena/regozijo), expectativa da ficha, responsável e controle; quem não sabe fica sem emoção, registrado.',
  F03: 'Feito na v5.52: gerarAlternativas — maneira sem crença na premissa não é gerada (naoConsiderou), sem requisito é infactível, intenção dá bônus declarado; plano leva objetivo → maneira → crença → conta.',
  O02: 'Feito na v5.52: deliberacao-bdi.js — infactíveis saem com o requisito que faltou; factíveis com ganho por desejo pesado pelos valores, risco esperado (aversão pelo autocontrole) e preço.',
  N02: 'Feito na v5.52: registrarDecisao grava no evento escolher o retrato da época (alternativas, utilidades, vetos, o que não sabia, valores); explicarDecisao lê esse retrato, não o conhecimento atual.',
  N01: 'Feito na v5.52: TIPOS_VINCULO no diário SQLite (tipo desconhecido recusado, lote inteiro desfeito) e diario.origens com várias raízes e evento sem causa registrada marcado como tal, sem raiz inventada.',
  O01: 'Feito na v5.52: ficha-personagem.js — 25 campos com tipo e faixa, classe (molde) e instâncias independentes, alterar exige motivo e registra histórico, exportar/importar JSON.',
  F02: 'Feito na v5.52: plano-hierarquico.js (criarPlanoHierarquico) — cada cena aponta objetivo rastreável até a condição final; horizonte distante guarda alternativas abertas.',
  E02: 'Feito na v5.52: perspectivas.js (criarPerspectivas/VISOES) — a focalização limitada só enxerga o que o focalizador sabe; informação exclusiva do autor não aparece.',
  E01: 'Feito na v5.51: com epistemicaEstrita, o núcleo infere testemunhas de eventos visíveis, a testemunha aprende o fato com canal e evidência e contar exige que quem conta saiba (condição sabe_fato). Sem a opção, nada muda (piloto igual); ligar por padrão exige A/B.',
  C02: 'Feito na v5.51: validarPacoteProfundo (referências, intervalos, ciclos entre marcos, afirmações conflitantes com as duas fontes, chaves de protótipo).',
  C01: 'Feito na v5.50: formato 2 do pacote (docs/desenvolvimento/mn/esquema-pacote-v2.json) e converterPacoteV1; os dois pilotos convertem; sem equivalente: plano, termos e técnicas por papel do piloto (para adaptadores.piloto) e a cena dos marcos; lacunas: tipo, participantes e resultado dos marcos e as fontes.',
  M05: 'Feito na v5.50: criarMemoriaNiveis (trabalho, ativa limitada, histórica no diário, permanente no pacote); depois de expulsar tudo, mesma resposta e fonte.',
  M04: 'Feito na v5.50: migração 3 (termos, agenda por prazo, texto FTS5); planos de consulta todos com índice; tempos p50/p95 em docs/desenvolvimento/mn/CONSULTAS_SQLITE.json.',
  B07: 'Feito na v5.50: criarIndiceFrio (entidade, fato, capítulo, causa) gravado no próprio frio; exportarEstadoFrio/restaurarFrio; consulta em outro processo igual à busca integral.',
  B06: 'Feito na v5.50: página arquivada só sai da memória depois que a escrita confirma (se falhar, fica); gerarLote aplica contrapressão (limiteEscritas).',
  D06: 'Feito na v5.50: criarAgendaDiferida (ID estável causa+chave, vence uma vez, serializável, cascata limitada por profundidade e por causa, consequência impossível fica frustrada). Ainda não ligada ao gerador.',
  D05: 'Feito na v5.50: operador usar_tecnica com condição rígida "recurso" (técnica esgotada é recusada com o motivo); conferirConservacao (dono único, destruído não volta, recurso não negativo).',
  D04: 'Feito na v5.50: criarValidadorTemporal confere relógio, presença física, viagem (quando o universo dá a rota), simultaneidade, recuperação e idade; lembrança, flashback e sonho não mudam o mundo. Zero falso positivo em 1.382 eventos reais. Ainda não é chamado pelo gerador.',
  B05: 'Feito na v5.49: impressão do lote no manifesto; reenvio idêntico não grava nada; revisão conferida dentro da transação; com dois processos largando juntos, um grava e o outro recebe CONFLITO.',
  B04: 'Feito na v5.49: gerarLoteDuravel retoma do manifesto; teste mata o processo (SIGKILL) em cinco etapas e a retomada produz o mesmo texto e os mesmos eventos da geração contínua.',
  M03: 'Feito na v5.49: gravarLoteDuravel grava arquivos externos versionados (fsync e hash) e, numa transação, capítulos, checkpoint, eventos e por último o manifesto; queda em qualquer etapa deixa o manifesto anterior inteiro.',
  M02: 'Feito na v5.49: diário no SQLite (obras, ramos com herança até a divergência, eventos na ordem de confirmação, causas e projeções por ramo); referência órfã e ID duplicado recusados.',
  D03: 'Feito na v5.49: origemDe dá agente, evento-causa ou regra para toda mudança material; recusas ficam em violacoes com o motivo; IDs de eventos iguais depois da retomada. Os vínculos causais tipados entre eventos ficam para MN-N01.',
  D02: 'Feito na v5.49: relatar, supor, pretender, prever e negar entram no núcleo ao lado de mentir e rumor; estatutoEpistemico separa verdade do mundo, saber e registro próprio (tipo, fonte, confiança).',
  D01: 'Feito na v5.49: AUTORIDADE_CAMPOS declara a fonte da verdade de cada campo; replay dos eventos "dono" reconstrói exatamente a posse do núcleo (piloto, Ilhas de Sal e genérico) e as auditorias de projeção não divergem.',
  A00: 'Feito nesta reconciliação: fontes em docs/desenvolvimento/fontes, conferência por `definicao-mn.mjs --verificar`.',
  A01: 'A referência auditada é a v5.46; a linha de base passa a ser a v5.47 (hashes de regressão jujutsu 7e9a7f316c27 e ilhas-de-sal 6e65cb8ef11e). O kit da auditoria não veio: recriar os ensaios a partir do prompt.',
  A02: 'Feito na v5.48: instalação limpa (npm ci do lockfile, testes, build, build do site e teste do site) registrada em docs/desenvolvimento/mn/INSTALACAO_LIMPA.json. Achado: puppeteer-core era usado pelo teste do site e não estava declarado; fixado em 26.1.0.',
  A03: 'O grafo legado terminou em 417/417 e 206/206 na v5.47, mas pelos critérios dele. Separar, por requisito, unidade, integração, efeito medido e pendência.',
  A04: 'Feito na v5.54: instrumentar, diferencasDeEstado e ablarExplicando em ablacao.js — chamadas, decisões, recusas e efeitos por subsistema lidos da obra real; cada desligamento em par de mesma semente explicado pelo estado; base reproduzível sem diferenças. Instrumentação lida da observabilidade, sem ganchos novos dentro do gerador.',
  A05: 'tipos.js (v5.47) descreve 21 tipos e os confere em objetos reais, mas está fora da geração. Falta validar nas fronteiras: argumento inexistente, tempo inválido, perspectiva ausente.',
  A06: 'Feito na v5.50: persistência extraída para obra-persistencia.js e configuração para obra-configuracao.js; cada módulo da obra declara a sua camada; texto, estado e eventos idênticos (projeção 1602acf4257e8226).',
  B01: 'Corrigido na v5.48: paginar a RAM sem destino é recusado antes do capítulo 1; com arquivar ou armazenamento o texto chega inteiro; efemero: true declara que o chamador guarda o texto. (Reproduzido na v5.47: capítulos 1 e 2 voltavam com 0 caracteres.)',
  B02: 'Corrigido na v5.48: falha de put fica registrada com coleção e chave; controle.persistido e persistir() rejeitam, e gerarLote não devolve salvo para o próximo lote.',
  B03: 'Corrigido na v5.48: o checkpoint leva o manifesto (obra, ramo, semente, alvo, universo, versão do pacote, pacote, viajante, motor); retomar com outro valor é recusado com o campo, o antigo e o pedido, a menos que se declare opcoes.ramo novo.',
  B10: 'Feito na v5.55: pacote externo, limites e cânone iguais nos quatro caminhos (o modo com modelo do site voltava antes de aplicar pacote, limites e cânone — corrigido); comCota recusa gravação passada a cota com diagnóstico e o lote durável para no último lote bom.',
  C06: 'Feito na v5.53: contratos-canonicos.js (avaliarContratos) — marco confirmado só por evento do tipo certo, com os participantes, na janela e com o resultado; estados pendente, futuro, tipo-sem-resultado, impossível e não aconteceu. avaliarCanone (legado) passou a marcar cena do tipo previsto como cena-sem-prova; o teste da auditoria deixou de ser it.fails.',
  C03: 'Feito na v5.51: criarCamadasDeCanone (cânone congelado com impressão estável, versão da obra, alterações por ramo com autorização para marco obrigatório, história realizada pelo diário).',
  D07: 'Feito na v5.50: opcoes.transacaoCena marca cada cena pelo checkpointer e restaura estado e sorteios numa exceção (hash igual ao do marco); revisarEConfirmar aceita revisão que muda a ação (descarta pendentes e emite os novos).',
  D08: 'Feito na v5.51: o genérico tem checkpoint com manifesto, retomada, parada a pedido e eventos por capítulo, como o piloto; Mares de Vidro retoma de 1, 3 ou 5 com hashes e eventos iguais e roda no lote durável. Planejadores continuam distintos; o limite de 40 cenas é tarefa da Q06.',
  E04: 'Feito na v5.52: busca-hibrida.js — sinônimos recuperam a fonte e o filtro por ramo e dono nunca cruza ramos ou donos indevidos.',
  E03: 'Feito na v5.52: recuperacao-cena.js (obrigacoesAbertas, recuperarParaCena) — dívida aberta 900 capítulos antes volta à cena pela agenda, sem depender de termos em comum.',
  F01: 'Feito na v5.51: criarFinalAutoral (final, derrota, limites, irreversíveis); conflitos e impossibilidades explicados sem inventar saída. Nota: um módulo do legado (intencao-autoral.js) foi sobrescrito por engano e restaurado idêntico da cópia publicada.',
  G03: 'Feito na v5.52: confianca-gradual.js — traição abre ferida; fala sem custo no máximo +1 uma vez; reparo custoso com teto por capítulo e abaixo do valor anterior até a ferida fechar; requisito confia no deliberarBDI; exporta/importa.',
  G07: 'Feito na v5.60: repeticao-situacao.js — assinatura sem nomes (papéis, estratégia, desfecho) por janela; mesma disputa com nomes trocados é repetição; motivo recorrente é permitido se a aposta, a estratégia ou o desfecho evoluem.',
  G09: 'dramaturgia.js (v5.39–5.47) tem escalada, viradas, clímax, cena e sequela com teste, mas não é importado por obra.js.',
  H08: 'Preenchimento antigo existe só como opção experimental; não reativar como solução.',
  I01: 'Feito na v5.57: pacote-editorial.js (exportarPacoteEditorial) — revisão de base, cena, perspectiva, fatos obrigatórios com ID de origem, estilo, âncoras e instrução; sem capítulo futuro, sem o que o focal não sabe, sem reservado; a resposta é um edicao.json válido.',
  J05: 'Depende de leitores reais (dono: Alexandre). Preparar material, protocolo e formulário; não simular avaliadores.',
  K01: 'Depende de avaliação humana (calibracao-humana.js existe, fora da geração).',
  L01: 'Por leitura: a geração já não usa rede, GPU nem pesos externos; falta o perfil formal e o teste que comprova isso pela CLI.',
  L07: 'Medido na v5.47: no modo com texto o custo sobe de ~170 para ~518 ms por capítulo ao longo da obra.',
  M01: 'Feito na v5.48: armazenamentoSqlite com node:sqlite (Node ≥ 22.5), migrações numeradas, WAL com synchronous=FULL e lote em BEGIN IMMEDIATE. Ver docs/desenvolvimento/mn/SQLITE.md.',
  M07: 'Feito na v5.59: prova com 1.000.000 de eventos em 100.000 capítulos lógicos no SQLite (cerca de 12 s para gravar, 260 MB); reaberto o banco, a cadeia 100000 → 97001 → 121 → 5 e a dívida aberta no 5 saem por consulta exata em milissegundos.',
  O05: 'Feito na v5.57: niveis-detalhe.js — seis níveis por relevância e urgência (limiares configuráveis); descer resume o detalhe e mantém idade, local, agenda, efeitos e obrigações; em nível baixo o tempo passa (agenda cumprida, efeito aplicado uma vez); subir reconstrói o detalhe.',
  Q06: 'Por leitura: enredo-generico.js:56 limita o capítulo a 40 cenas, o que satura acima de ~1.800 palavras. Na auditoria, 10 mil palavras deram ~7.700 nos pilotos.',
  R02: 'CEM_MIL.json registra 100 mil passos de agentes e núcleo com 3 personagens. Faltam agenda, emoções, leitor e causas.',
  S03: 'Encerramento administrativo; só depois de R06.',
};

const RIGIDOS = [
  ['Nenhuma perda silenciosa', ['B01', 'B02', 'B04', 'M03']], ['Nenhuma duplicação de efeito', ['B05', 'D06', 'N05']],
  ['Restauração em processo limpo', ['B08', 'L05']], ['Estado e texto esperados pela versão', ['A01', 'D08']],
  ['Isolamento de obras e ramos', ['M02', 'E04']], ['Nenhum capítulo publicado abaixo do piso', ['H09', 'H11', 'Q06']],
  ['Nenhuma violação conhecida de invariantes', ['J01', 'D07']], ['Nenhuma falsa confirmação nos gabaritos', ['C06', 'J01', 'Q07']],
];
const DOD = 'Definição de concluído do prompt: teste positivo e negativo, exercício no gerador real, decisão e efeito registrados, compatibilidade ou migração documentada, regressão nos dois modos e custo medido';
const TEXTO = new Set(['F', 'G', 'H', 'I', 'Q']); const PERSISTE = new Set(['B', 'M']);

// ── conferência: tabelas do prompt × JSON
export function conferir() {
  const erros = []; const tab = new Map(); let fase = null;
  for (const l of PROMPT.split('\n')) {
    const h = l.match(/^## ([A-S]) · (.+)$/); if (h) { fase = h[1]; continue; }
    const m = l.match(/^\| ([A-S]\d\d) \| (P\d) \| ([^|]*) \| ([^|]+) \| ([^|]+) \|$/);
    if (m) tab.set(m[1], { fase, prioridade: m[2], dependencias: m[3].trim() === '-' ? [] : m[3].trim().split(/\s+/), tarefa: m[4].trim(), aceite: m[5].trim() });
  }
  const js = new Map(FONTE.tarefas.map((t) => [t.id, t]));
  if (tab.size !== js.size) erros.push(`tabelas ${tab.size} × JSON ${js.size}`);
  for (const [id, t] of tab) { const j = js.get(id); if (!j) { erros.push(`${id}: só nas tabelas`); continue; }
    if (j.prioridade !== t.prioridade) erros.push(`${id}: prioridade ${j.prioridade} × ${t.prioridade}`);
    if (j.fase !== t.fase) erros.push(`${id}: fase`);
    if ([...j.dependencias].sort().join() !== [...t.dependencias].sort().join()) erros.push(`${id}: dependências ${j.dependencias} × ${t.dependencias}`);
    if (j.tarefa !== t.tarefa) erros.push(`${id}: texto da tarefa`); if (j.aceite !== t.aceite) erros.push(`${id}: aceite`); }
  for (const id of js.keys()) if (!tab.has(id)) erros.push(`${id}: só no JSON`);
  // ondas do prompt = ondas do JSON, e cada tarefa fica numa onda depois de todas as suas dependências
  const ondasMd = [...PROMPT.matchAll(/^- Onda (\d+) — (.+)$/gm)].map((m) => m[2].split(', ').map((x) => x.trim()));
  if (JSON.stringify(ondasMd) !== JSON.stringify(FONTE.ondas)) erros.push('ondas do prompt × JSON');
  const onda = new Map(); FONTE.ondas.forEach((o, i) => o.forEach((id) => onda.set(id, i)));
  for (const t of FONTE.tarefas) { if (!onda.has(t.id)) erros.push(`${t.id}: sem onda`); for (const d of t.dependencias) if (!(onda.get(d) < onda.get(t.id))) erros.push(`${t.id}: onda não vem depois de ${d}`); }
  const ndeps = FONTE.tarefas.reduce((a, t) => a + t.dependencias.length, 0);
  return { tarefas: js.size, dependencias: ndeps, ondas: FONTE.ondas.length, prioridades: FONTE.tarefas.reduce((m, t) => ((m[t.prioridade] = (m[t.prioridade] || 0) + 1), m), {}), erros };
}

// ── tarefas no formato do grafo combinado
export function tarefasMN() {
  const base = FONTE.tarefas.map((t) => ({ ...t, dependencias: [...t.dependencias], origem: 'prompt' }));
  const por = new Map(base.map((t) => [t.id, t]));
  for (const [id, fase, prioridade, dependencias, tarefa, aceite, entraEm, justificativa] of ADICOES) {
    base.push({ id, fase, prioridade, dependencias, tarefa, aceite, origem: 'reconciliacao', justificativa }); por.set(id, base.at(-1));
    for (const alvo of entraEm) por.get(alvo).dependencias.push(id);
  }
  // ondas recalculadas com as adições (nível topológico)
  const nivel = new Map(); const niv = (id) => { if (nivel.has(id)) return nivel.get(id); const t = por.get(id); const n = 1 + Math.max(0, ...t.dependencias.map(niv)); nivel.set(id, n); return n; };
  const fases = FONTE.fases;
  return base.map((t) => {
    const f = fases[t.fase]; const idp = PREFIXO + t.id;
    const situacao = [SITUACAO[t.id], t.justificativa ? 'Acrescentada na reconciliação: ' + t.justificativa : null].filter(Boolean).join(' ');
    return {
      id: idp, programa: 'MN', refPrompt: t.id, fase: PREFIXO + t.fase, titulo: t.tarefa, descricao: `${f.titulo}: ${t.tarefa}. Aceite mínimo: ${t.aceite}.`,
      categoria: f.titulo, tipo: 'macrotarefa', origem: t.origem, prioridade: t.prioridade, onda: niv(t.id),
      dependencias: t.dependencias.map((d) => PREFIXO + d), subtarefas: [], legado: LEGADO[t.id] || [],
      criteriosAceitacao: [t.aceite, DOD], testesObrigatorios: [t.id === 'A00' ? 'tests/integracao/grafo-mn.test.js › o grafo MN corresponde às tabelas do prompt' : `tests/mn/fase-${t.fase.toLowerCase()}.test.js › ${idp} ${t.aceite}`],
      arquivosAfetados: f.areas.split(/,\s*/).map((a) => (/\.js$/.test(a) && !a.includes('/') ? 'engine/src/' + a : a)),
      riscos: [TEXTO.has(t.fase) ? 'muda o texto gerado: exige A/B com o mesmo avaliador (melhorar sem piorar)' : 'regressão de desempenho, memória ou formato: medir antes e depois'],
      migracao: PERSISTE.has(t.fase) ? 'formato persistido muda: subir VERSAO_CHECKPOINT e migrar ou recusar o salvo antigo com mensagem clara' : null,
      rollback: TEXTO.has(t.fase) ? 'atrás de opção experimental até o A/B aprovar; reverter o commit se a suíte ou o A/B regredirem' : 'reverter o commit; salvos antigos continuam legíveis',
      estimativaComplexidade: /^[JR]/.test(t.fase) ? 5 : t.prioridade === 'P2' ? 2 : 3,
      notas: situacao || null, estado: 'pendente', evidencias: [],
    };
  });
}

export function requisitosMN(tarefas) {
  const R = [];
  for (const [f, x] of Object.entries(FONTE.fases)) R.push({ id: 'REQ-MN-' + f, origem: 'Prompt-Claude-Motor.md · ' + f, titulo: `${x.titulo} (${x.prioridade})`, tarefas: tarefas.filter((t) => t.fase === PREFIXO + f).map((t) => t.id), obrigatorio: x.prioridade !== 'P2' });
  RIGIDOS.forEach(([titulo, ids], i) => R.push({ id: `REQ-MN-CR-${String(i + 1).padStart(2, '0')}`, origem: 'Prompt-Claude-Motor.md · seção 11 (critérios rígidos)', titulo, tarefas: ids.map((x) => PREFIXO + x), obrigatorio: true }));
  return R;
}

if (process.argv[1] && new URL(import.meta.url).pathname === process.argv[1]) {
  const c = conferir(); const T = tarefasMN(); const por = new Map(T.map((t) => [t.id, t]));
  for (const t of T) for (const d of t.dependencias) if (!por.has(d)) c.erros.push(`${t.id}: dependência inexistente ${d}`);
  const faltaLeg = FONTE.tarefas.concat(ADICOES.map(([id]) => ({ id }))).filter((t) => !(t.id in LEGADO)).map((t) => t.id); if (faltaLeg.length) c.erros.push('sem vínculo legado declarado: ' + faltaLeg.join(' '));
  console.log(JSON.stringify({ ...c, adicionadas: ADICOES.length, total: T.length, ondasRecalculadas: Math.max(...T.map((t) => t.onda)) }));
  for (const e of c.erros) console.log('ERRO ' + e);
  if (process.argv.includes('--verificar') && c.erros.length) process.exit(1);
}
