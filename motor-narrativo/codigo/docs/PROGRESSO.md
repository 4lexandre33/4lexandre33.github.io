# Progresso

## 2026-12-12 · v3.4.0 · Fase 6 (linguagem)

**Arquivos**
- Novos:
  - `engine/src/morfologia.js`, `sintaxe.js`, `discurso.js`, `dialogo.js`, `semantica.js`, `focalizacao.js`;
  - `engine/src/dados/colocacoes.js` (gerado);
  - `tools/construir-colocacoes.mjs` e `tools/construir-ngramas.mjs`;
  - `lexico/ngramas.txt` e `site/ngramas.txt` (só contagens).
- Modificados:
  - `obra.js`: camada de linguagem na aceitação da frase, falas pelo gerenciador de conversa, junção pela relação, ação montada pela gramática;
  - `prosa.js`: gancho de colocação e partes estruturadas do sintagma verbal;
  - `index.js`, site (painel "Linguagem", conjugador, distância narrativa, modelo de linguagem opcional e treinável), testes, `tools/testar-site.mjs`, `tools/build-site.mjs`.

**Implementado e ligado ao gerador**
- **Morfologia do PB.**
  - Todos os tempos simples do indicativo e do subjuntivo, imperativo, infinitivo pessoal, gerúndio e particípio, nas 6 pessoas.
  - Derivação clássica: subjuntivo presente pela 1ª pessoa do presente; imperfeito e futuro do subjuntivo e mais-que-perfeito pela 3ª do plural do perfeito, com é em perfeitos fortes e ê nos regulares de -er; futuro com far-, dir-, trar-.
  - Grafia: fiquei, cheguei, comecei, conheço, protejo, sigo.
  - Cerca de 60 irregulares, mais derivados por prefixo (manter, propor, prever, desfazer…).
  - Pronominais com próclise ("me sentei").
  - Nomes: plural (inclusive -ão), feminino de adjetivos, artigos, contrações.
  - Lematização reversa e troca de pessoa.
- **Gramática composicional.** Sintagmas nominal, verbal, preposicional e oração, com traços de gênero, número e pessoa unificados (falha de unificação é erro, não texto).
  - Frames de valência e regência para cerca de 50 verbos; complemento fora do frame é erro.
  - Coordenação com elipse do sujeito.
  - Subordinação com o modo que a conjunção pede: concessiva no passado → subjuntivo imperfeito; final com o mesmo sujeito → "para" + infinitivo.
  - Na geração, parte das ações de frase longa sai da gramática: coordenação com elipse ou subordinada temporal anteposta.
- **Planejador de discurso** com 16 relações (RST).
  - A relação entre frases vizinhas é inferida do que cada uma é.
  - Um conectivo no começo da frase que pede uma relação inexistente é retirado ("Por fim" sem fechamento, contraste depois de quebra de cena).
  - A junção da frase composta sai da relação: mesmo sujeito → elipse; sujeitos diferentes → simultaneidade; mesmo lugar → elaboração. "Lá fora" só entra se a segunda parte fala de algo de fora.
- **Correferência:**
  - sujeito oculto quando o tópico continua (no máximo uma vez a cada 3 frases);
  - pronome trocado pelo nome quando a frase anterior tem outro personagem do mesmo gênero;
  - apelido repetido em menos de 10 frases trocado por pronome (se seguro) ou pelo nome.
- **Diálogo com estado.**
  - A conversa guarda participantes, assunto e assuntos secundários, perguntas pendentes, respostas, objetivos, conhecimento oculto (da teoria da mente), relação, lugar, histórico e condição de encerramento.
  - 22 atos de fala com pares adjacentes: pergunta → resposta, recusa, desvio, mentira ou interrupção; acusação → justificativa, admissão ou discordância; ordem → acordo, recusa ou negociação.
  - Consequências por ato em informação (quem ouve passa a saber), emoção e relação.
  - A fala só é registrada se entra no texto.
- **Voz individual**, derivada da personalidade (Fase 4) e dos traços: formalidade, extensão, ironia, humor, até 3 expressões recorrentes com intervalo mínimo de 14 falas (sem caricatura), tratamento por interlocutor ("jovem mestre", "ancião Kiyoshi"), hesitação, agressividade, estilo de argumentar e comportamento sob pressão (fecha, hesita ou ataca).
- **Subtexto:** emoção negativa escondida por quem tem autocontrole vira um gesto que trai, e o focalizador percebe.
- **Diversidade semântica.**
  - Assinatura por classe de verbo e de objeto, com sinônimos agrupados: "olhou a janela" = "observou a vidraça".
  - Repetição de sentido em 8 frases é barrada, salvo motivo, ênfase ou paralelismo marcados.
- **Léxico combinatório na seleção.**
  - Números verificados no arquivo: 18.205 lemas e 269.702 pares.
  - Uma tabela compacta para os 90 verbos da prosa: 78 com objetos observados (511 pares, só os mais fortes de cada relação, como o arquivo guarda) mais a distribuição de sentidos dos objetos.
  - Classes de combinação: observada, rara, inédita plausível, inédita e improvável. Nada é proibido só por faltar no corpus.
- **Modelo de linguagem não neural:** trigramas com Kneser-Ney interpolado, a partir de contagens de 4,45 milhões de palavras (UD do português + Machado de Assis), com treino incremental por um texto do usuário. Ele é opcional; veja as medidas.
- **Ponto de vista:**
  - no narrador limitado, emoção nomeada e sensação de corpo de quem não é o focalizador não entram;
  - o pensamento do focalizador sai como indireto livre, direto ("…, pensou ele") ou indireto ("Ele pensou que…", com o verbo recuado pela morfologia), pesado pela distância narrativa.

**Medidas** (A/B, 10 capítulos × 8 sementes; o caminho antigo fica em `experimento.semLinguagem`)

| Medida | Sem | Com |
|---|---|---|
| Nota nova | 83,42 | **87,32** |
| Avaliador antigo | 87,35 | **88,37** |
| Capítulos abaixo de 80 | 15 de 80 | **0** |
| Repetição de sentido (por mil frases) | 7,0 | **2,5** |
| "Enquanto isso" sem dois sujeitos | 570 | 0 |
| "Lá fora" | 290 | 226 |
| "Por fim" e "enfim" | 23 | 1 |
| Perguntas respondidas | 76% | 92% |
| Atos de fala diferentes | 7 | 20–21 |
| Apelidos por mil palavras | 2,27 | 2,15 |

- O que mais subiu no avaliador antigo: variação do tamanho das frases (79,8 → 87,9), trigramas repetidos (24,8 → 27,6) e palavras mais frequentes (82,8 → 84,9).
- No crítico, as perguntas sem resposta caíram de 0,34 para 0,06 por mil palavras.
- Ablação (4 sementes): sem o filtro de diversidade a nota fica em 87,39; sem a camada de discurso, em 87,43; com tudo, em 87,45. Essas duas partes não mexem na nota; mexem nas próprias medidas (repetição de sentido 5,5 → 2,1; "por fim" 16 → 1). O ganho de nota vem do diálogo e da junção pela relação.
- Modelo de linguagem ligado (4 sementes × 6 capítulos): fluência das frases escolhidas −7,22 → −7,12 (log-probabilidade por palavra, um pouco melhor), mas nota nova 87,23 → 86,78 e avaliador antigo 88,50 → 88,12. Ele escolhe a variante mais típica e repete mais. Por isso fica desligado por padrão, como opção experimental no site.
- Tempo: sem diferença medível (cerca de 14 s por 10 capítulos nos dois casos).
- Testes: 198 (7 novos). O teste de metas que dependia de aposta sorteada passou a conferir o mecanismo diretamente.

## 2026-12-12 · v3.3.0 · Fase 5 (inteligência narrativa)

**Arquivos**
- Novos: `engine/src/narrativa.js` (ritmo, HTN e busca em feixe, contratos de cena, preparação e pagamento, mistérios, estado do leitor) e `engine/src/causal.js` (grafo causal e cascata).
- Modificados:
  - `obra.js`: plano de capítulo, replanejamento, contratos, registro de preparações, mistério do mandante e das mentiras, regras de cascata, ritmo.
  - `enredo.js`: viés de ritmo na escolha do arco; `PISTAS` exportado.
  - `agentes.js`: ação "apagar rastros".
  - `index.js`, site (painel "Inteligência narrativa", com "por quê?"), testes e `tools/testar-site.mjs`.

**Implementado e ligado ao gerador**
- **Diretor de ritmo.**
  - Mede 14 dimensões por capítulo: tensão, suspense, ação, descanso, exposição, mistério, emoção, revelação, expectativa, frustração, satisfação, resolução, novidade e densidade.
  - Compara a tensão com uma curva-alvo da obra, que sobe com picos a cada 3 capítulos e um vale depois.
  - Puxa a escolha do arco seguinte para a curva e penaliza o mesmo padrão (arco + avanço ou falha) três vezes seguidas.
- **Planejamento hierárquico (HTN):** obra → arco (enredo/saga) → capítulo → cena → beat (o contrato da cena).
  - Métodos de decomposição do capítulo: o do arco; os que trocam uma cena de enchimento pelo que o estado pede (tratamento, investigação, política, encontro com um personagem, treino); e "respiro" depois de dois capítulos acima do alvo.
  - Busca em feixe (largura 6) escolhe a ordem com restrições duras de precedência (ameaça e investigação antes da luta, luta antes da cura, proposta e segredo antes da decisão, viagem antes da investigação).
  - Também pesam: clímax entre 40% e 90% do capítulo, curva de tensão interna, nada repetido em seguida, final com respiro e decisão tarde.
  - Ficam registradas as alternativas avaliadas e a pontuação de cada uma.
  - Os 10 capítulos do roteiro escrito ficam como estão: o plano entra a partir do 11.
- **Replanejamento:** se o protagonista sai ferido de uma cena, as cenas que faltam são replanejadas com a cura na frente.
- **Contrato de cena** com estado inicial, local, instante, participantes, focalizador, objetivo, conflito, informação disponível e revelável, transformação pretendida, consequências possíveis e encerramento. Ao fim, a transformação realizada (mundo, estado, relação, conhecimento, emoção, objetivo, expectativa, tema) é comparada com a pretendida. Uma cena não precisa de conflito se transforma relação ou emoção.
- **Preparação e pagamento.**
  - Cada item tem ID, origem, relevância, condição de recuperação, resoluções possíveis, janela e estado.
  - Fontes: promessas, pistas, personagens apresentados, prenúncios, segredos (mentiras) e técnicas.
  - Quando a janela vai vencer, o item vira demanda para o plano do capítulo (por exemplo, uma conversa com o personagem esquecido). No limite, vira uma frase que o reconhece.
  - Abandono inadvertido fica registrado; foram 0 nas medições.
- **Mistérios.**
  - O do mandante: verdade (Kiyoshi), 5 pistas verdadeiras, suspeitos (Kiyoshi, Geto, um ramo rival), evidências ambíguas vindas das interferências reais dos agentes e hipótese do protagonista, com as interpretações erradas registradas e às vezes narradas.
  - Cada mentira vira um mistério: uma pista ("uma coisa não fechava…") precisa vir antes da revelação, e a revelação espera por ela.
  - A consistência é conferida: verdade = fato e todas as pistas antes.
- **Estado do leitor:** fatos apresentados, sugestões, o que está oculto, pistas vistas, expectativas, perguntas abertas, revelações. Um personagem que volta depois de mais de 6 capítulos ganha uma frase de contexto.
- **Grafo causal tipado** sobre o histórico do núcleo.
  - Tipos de aresta: causa, motivação (inclusive pelo nome do objetivo), condição necessária, condição suficiente, consequência e informação explicativa.
  - Correlação (mesma cena) e coincidência (ação fora de cena no mesmo capítulo) ficam separadas e não contam como causa.
  - Também acusa causa declarada entre agentes sem caminho de conhecimento.
  - Consulta "por quê?" no site.
- **Consequências em cascata.**
  - 11 regras (tratamento, reputação, pressão do conselho, poder visto, investigação do oponente, adaptação, desconfiança, ressentimento, gratidão, novo objetivo de apagar rastros, mandante descoberto).
  - Cada consequência vira evento no núcleo com a causa e pode disparar outra.
  - Limites: profundidade 3, 3 por gatilho, 8 por capítulo, deduplicação por regra e alvo em 3 capítulos, e nenhuma regra repete na própria linhagem.

**Medidas** (A/B, 20 capítulos × 16 sementes = 320 capítulos, mesmo avaliador; o caminho antigo fica em `experimento.semNarrativa`)

| Medida | Sem | Com |
|---|---|---|
| Nota nova (média) | 83,62 | 83,94 |
| Nota nova, só capítulos 11–20 (onde o plano entra) | 83,80 | 84,39 |
| Avaliador antigo | 86,84 | 86,75 (−0,09, dentro do ruído) |
| Capítulos abaixo de 80 | 49 | 32 |
| Precedência violada | 204 | 16 (as que restam: cura depois de ferimento no treino, antes de uma luta) |
| Mesma cena em seguida | 91 | 24 |
| Fim de capítulo sem respiro | 150 | 136 |
| Mistérios revelados sem pista antes (8 primeiras sementes) | 13 | 1 (a pista que veio antes do mistério existir; corrigido, 0 na semente do caso) |
| Preparações abandonadas | 0 | 0 |

- A distância média até a curva-alvo quase não mudou (0,22 nos dois casos). A variação da tensão entre capítulos ficou parecida (0,06 nos dois casos).
- Em 30 capítulos (semente p):
  - 27 consequências em cascata (15 diretas, 6 de nível 2, 6 de nível 3) e 13 duplicatas bloqueadas;
  - acontecimentos importantes sem causa: 16 de 480;
  - 4 mistérios, todos consistentes;
  - contratos de cena cumpridos: 242 de 270 (3 cenas sem transformação).
- Tempo: cerca de 8% a 13% a mais, conforme a rodada.
- Testes: 191 (8 novos). Um teste de metas dependia de um sorteio raro e passou a somar quatro sementes.

## 2026-12-12 · v3.2.0 · Fase 4 (agentes)

**Arquivos**
- Novo: `engine/src/agentes.js`.
- Modificados:
  - `obra.js`: simulação antes de cada capítulo; interferência, notícia de fora de cena e dilema vindos dos agentes; resposta a perguntas pela personalidade.
  - `metas.js`: interferência a partir de uma ação simulada, mais o tipo "recado".
  - `index.js`, site (painel "Agentes"), testes e `tools/testar-site.mjs`.

**Implementado e ligado ao gerador**
- **Agentes BDI.**
  - Crenças: vêm do núcleo (o que soube, mentira, refutação).
  - Desejos: vêm das necessidades e das metas do elenco.
  - Intenção: um objetivo com plano.
  - Ciclo por capítulo: perceber, atualizar crenças, necessidades, escolher objetivo, planejar, agir, observar, aprender.
  - Os objetivos que o enredo encerra, o agente também encerra: o enredo é a autoridade.
  - Os aliados também têm vida própria (aulas, plantão, a irmã), não só os opositores.
- **Personalidade em 18 traços.**
  - Derivada dos adjetivos do elenco, dos 16 desejos e dos valores do perfil.
  - Entra no custo das ações: honestidade encarece o engano, prudência encarece o risco, agressividade barateia a violência, paciência aceita ações longas.
  - Entra também na escolha do objetivo, no compromisso com a intenção, no limite de falhas antes de desistir, na profundidade do planejamento (impulsivo planeja menos), na primeira resposta a uma pergunta (recusar, responder ou desviar) e no peso das mudanças de relação.
  - Os traços mudam por experiência, sempre com causa registrada (trauma, desistência, engano racionalizado).
- **Necessidades em 8 tipos** (física, psicológica, emocional, social, material, intelectual, existencial, estratégica). O déficit cresce conforme a personalidade e é satisfeito por ações. Necessidade forte vira objetivo e concorre com as metas.
- **Conflito interno.** Dois objetivos de categorias opostas com utilidade próxima viram dilema na simulação. Pode haver:
  - hesitação (o agente perde o capítulo);
  - sacrifício;
  - arrependimento (se o escolhido falha);
  - dissonância entre valor e ação;
  - abandono depois de muitas falhas.
- **Teoria da mente, 2 níveis.** "A crê que B sabe X" (vale para quem estava na mesma cena), "quem mente crê que o outro não sabe" e "quem viu suspeita do engano". Crenças de segunda ordem falsas são detectadas contra o núcleo. Uso concreto: o opositor que crê ter sido descoberto troca o engano pela ação aberta.
- **Relações em 18 dimensões**, direcionais e com histórico de causa.
  - As 5 dimensões do enredo alimentam as derivadas (intimidade, admiração, ressentimento, hostilidade, inveja), moduladas pela personalidade de quem sente.
  - Ações fora de cena criam dívida e obrigação.
- **GOAP com A\*.**
  - 20 ações com pré-condição, efeito, custo, duração, risco e chance de sucesso.
  - Encadeamento para trás para podar o que não ajuda, heurística admissível, limite de expansões e cache por agente e por custos atuais.
  - Exemplo achado sem roteiro: vigiar → vigiar → preparar armadilha → atacar.
- **Aprendizado.**
  - Habilidade por prática; chance de sucesso aprendida por ação.
  - Hábito por repetição; erros; trauma por falha arriscada e superação depois.
  - Especialização; transmissão (Gojo aprende treino com Yaga quando treinam juntos).
  - Mudança de crença e abandono de objetivo.
- **Fora de cena.**
  - Níveis de detalhe: detalhado para quem o capítulo traz ou teve contato recente; resumido a cada 2 capítulos; agregado só nas necessidades. Opositor nunca cai para agregado.
  - Agenda para ações longas; efeitos que se desfazem com o tempo; reativação que recupera os passos pendentes.
  - As ações viram eventos `agir_fora_de_cena` no núcleo.
- **No texto:**
  - A interferência de opositor só aparece quando um agente de fato a executou. O tipo e o objetivo vêm dele, e o protagonista passa a saber.
  - O aliado que entra na cena pode trazer o que fez fora dela, ou o dilema que viveu. Isso acontece uma vez por capítulo e nunca logo depois da apresentação dele.
  - O caminho antigo continua em `experimento.semAgentes`.

**Medidas**
- A/B, 10 capítulos × 16 sementes (160 capítulos), mesmo avaliador:
  - nota nova 83,43 com agentes × 83,34 sem;
  - avaliador antigo 87,36 × 87,33;
  - capítulos abaixo de 80: 32 × 31;
  - por conjunto: 83,22 × 83,52 nas 8 primeiras sementes e 83,64 × 83,16 nas 8 seguintes.
  - Leitura: empate dentro do ruído.
- Interferências: 16 com agentes e 15 sem, em 80 capítulos; agora cada uma tem causa simulada. Notícias de fora de cena: cerca de 0,5 por capítulo.
- Em 30 capítulos (semente p): 133 ações, 356 mudanças de relação com causa, 2 dilemas, 5 crenças de segunda ordem falsas.
- Aprendizados nesses 30 capítulos: 44 objetivos alcançados, 12 especializações, 3 hábitos, 3 traumas e 3 superados, 2 abandonos, 3 transmissões e 3 mudanças de crença.
- Tempo: sem diferença medível (cerca de 12 s por 10 capítulos nos dois casos).
- Testes: 183 (8 novos de agentes). O e2e do site cobre o painel e o "planejar agora".

## 2026-12-12 · v3.1.0 · Fase 3 (memória)

**Arquivos**
- Novo: `engine/src/memoria.js`.
- Modificados: `obra.js` (gravação, recuperação e consolidação ligadas ao gerador), `mundo.js` (fim do corte 400→300 das memórias), `index.js`, site (painel "Memória", salvar e retomar no navegador, importar e exportar JSON), testes e `tools/testar-site.mjs`.

**Implementado e ligado ao gerador**
- **Memória por personagem.** Cada episódio fica na memória de quem viveu e de quem estava junto. A memória de um personagem não vaza para outro.
- **Camadas** num instante: trabalho, curto prazo, episódica, semântica, procedural, emocional, relacional, prospectiva, narrativa (perguntas abertas), discursiva (o que o leitor já sabe) e permanente (o histórico do núcleo).
- **Recuperação por relevância.** BM25 sobre os termos do episódio, combinado com R = 0,30 similaridade + 0,20 importância + 0,15 emoção + 0,15 contexto (mesmo lugar, mesma companhia) + 0,10 recência + 0,10 pendência, ponderado pela acessibilidade.
  - A lembrança narrada na obra usa o assunto da cena e o objetivo atual, além do lugar e da companhia. Antes vinha só de lugar e companhia.
  - Na lembrança narrada, a recência não conta (o peso dela passa para a similaridade): o leitor ainda tem o recente na cabeça.
  - Cada episódio é narrado como lembrança uma vez só.
- **Esquecimento sem perda.** A acessibilidade cai com a idade e sobe com importância, emoção e revisões. Um episódio antigo e pouco importante fica arquivado, mas nada é apagado. O fato continua no histórico do núcleo.
- **Consolidação.** No fim de cada capítulo, um resumo estruturado: desfechos de objetivos com o ID do evento, estados de objetivo, saberes, saldo de relações, mudanças físicas, lugares e termos. É pesquisável com `buscarResumos`.
- **Epistemologia** (a partir do núcleo): para cada fato, se o personagem sabe, crê (falso) ou teve a crença refutada, com fonte, método (testemunhou, ouviu de alguém, deduziu), confiança e capítulo.
- **Sem corte arbitrário.** Saiu o corte 400→300 da memória do mundo. O total é exportado.
- **Persistência.**
  - `salvarObra` grava configuração, textos, hash FNV-1a de cada capítulo e histórico.
  - `validarSalvo` acusa capítulo alterado ou versão de salvo mais nova.
  - `retomarObra` refaz a obra com a mesma semente, confere capítulo a capítulo o hash dos já salvos e continua do ponto de parada. Se o motor ou os dados mudaram, a retomada recusa em vez de continuar divergente.
  - No site: obra parada ou terminada é salva no IndexedDB. Lista com retomar, exportar JSON e apagar; também importa JSON.

**Medidas**
- Retomada determinística: salvar após 2 de 5 capítulos e retomar dá os mesmos 5 textos da geração contínua (teste). No site, salvar após 1 de 3 e retomar também dá texto idêntico (e2e). Salvo adulterado é recusado.
- A/B, 10 capítulos × 8 sementes, mesmo avaliador. A lembrança antiga fica como referência em `experimento.memoriaAntiga`.
  - Nota nova: 83,52 com a lembrança por relevância e 83,50 com a antiga. Conjunto 1: 83,71 × 83,39. Conjunto 2: 83,32 × 83,60.
  - Avaliador antigo: 87,39 × 87,52.
  - Capítulos abaixo de 80: 15 × 13 de 80.
  - Leitura: empate dentro do ruído. A lembrança muda uma frase por capítulo, e isso altera os sorteios seguintes. Nas mesmas condições, apostas e pressões mudam para os dois lados conforme o conjunto de sementes: 13 × 15 apostas em 18 sementes.
- Lembranças narradas (30 capítulos × 2 sementes): 80 com a recuperação nova e 73 com a antiga. As de 10 ou mais capítulos atrás foram 11 nos dois casos.
- Tempo de geração: 13,3 s × 13,0 s por 10 capítulos (média de 2 rodadas, variação entre rodadas de ±1 s). `recuperar` custa cerca de 0,1 ms com 140 episódios. O bloco `memoria` da saída tem cerca de 40 kB em 10 capítulos.
- Testes: 175 (4 novos de memória e persistência). Um teste de metas dependia de um único sorteio raro, uma aposta em 6 capítulos; passou a somar duas sementes.

## 2026-12-12 · v3.0.0 · Fase 2 (núcleo semântico)

**Arquivos**
- Novo: `engine/src/nucleo.js`.
- Modificados: `obra.js` (emissão dos eventos e transação), `mundo.js` (ganchos de efeito), `index.js`, site (painel "Núcleo semântico") e testes.

**Implementado e ligado ao gerador**
- **IDs estáveis.** Personagens, lugares e objetos (por lugar), além dos objetivos, ganham ID estável e independente do nome.
- **NarrativeEvent declarativo.** Cada acontecimento registra tipo, agente, papéis, lugar, instante, pré-condições, efeitos, causas, testemunhas e intenção. São registrados assim:
  - mover;
  - pegar, largar, acender, apagar, abrir, fechar;
  - resolver cena, escolher, apostar, consequência;
  - ferir, curar;
  - saber, mentir, desmentir;
  - mudar relação, objetivo, interferir.
- **Histórico só de acréscimo.** Os eventos ficam congelados (Object.freeze) e a sequência não tem buracos. A projeção (posse, local, físico, saber, crença, refutado, relações, objetivos, estado das coisas) é reconstruível até qualquer sequência, com snapshot a cada 250 eventos.
- **Transação.** Os eventos da frase candidata ficam pendentes. Frase aceita confirma; frase rejeitada descarta.
- **Regras declarativas por ação**, com pré-condições e efeitos.
  - Restrições obrigatórias: morto não age; não se cura quem não está ferido. A frase candidata que as viola é rejeitada.
  - Posse de outro vira aviso registrado.
- **Inferência.** Testemunhas passam a saber; refutar uma mentira derruba a crença; quem morre deixa de possuir; quem sai de um lugar deixa ali o que pegou.
- **Grafo de conhecimento.** Relações sujeito–predicado–objeto com origem, início, fim, confiança e quem conhece, indexadas por sujeito, predicado e objeto.
- **Consultas.** Quem possui, quem sabe, onde estava (por capítulo), por que (cadeia de causas), promessas e objetivos ativos, histórico de uma entidade e o que depende de um fato. No site e na API: `consultarNucleo(obra.nucleoAPI, pergunta)`.
- **Rastreio.** A frase de núcleo da cena guarda o ID do evento que narra.

**Medidas** (5 capítulos × 4 sementes)
- O texto é idêntico com e sem núcleo, porque o núcleo não usa o gerador aleatório. A nota fica igual: 83,39 e 83,60 em dois conjuntos de 4 sementes.
- Custo de tempo: cerca de +3%.
- Cerca de 220 eventos por capítulo.
- 49 avisos de posse em 20 capítulos. São objetos pegos enquanto estavam com outro personagem no mesmo lugar, uma continuidade que o gerador ainda não evita.
- Testes: 171.

**Tentativa descartada.** Rejeitar também a posse de outro mudava o texto e baixava a nota em cerca de 0,2 em 8 sementes. Pela regra de melhorar sem piorar, a posse de outro ficou como aviso.

## 2026-12-12 · v2.6.0 · Fase 1 (estabilização do núcleo)

**Arquivos modificados**
- `engine/src/prosa.js`
- `engine/src/mundo.js`
- `engine/src/obra.js`
- `engine/src/enredo.js`
- `engine/src/objetivos.js`
- `engine/src/qualidade.js`
- `engine/test/motor.test.js`

**Arquivo novo:** `engine/src/criticos.js`.

**Documentação:**
- `docs/AUDITORIA_TECNICA.md`
- `docs/ARQUITETURA_ATUAL.md`
- `docs/ROADMAP.md`
- `docs/LIMITACOES_CONHECIDAS.md`
- `docs/ESPECIFICACAO_MOTOR_NARRATIVO_V4.md`

**Benchmark** (4 sementes × 10 capítulos, mesmo avaliador novo para as duas versões):

| | v2.5.0 | v2.6.0 |
|---|---|---|
| Nota (avaliador novo) | 63,27 | 83,39 |
| Capítulos abaixo de 80 | 40 de 40 | 6 de 40 |
| Nota (avaliador antigo) | 86,25 | 87,56 |
| Concordância de gênero, por mil palavras | 0,058 | 0 |
| Concordância de número, por mil palavras | 0,005 | 0 |
| Elemento repetido na frase, por mil palavras | 1,091 | 0,005 |
| Eco no diálogo, por mil palavras | 0,322 | 0 |
| Pergunta sem resposta, por mil palavras | 0,63 | 0,35 |
| Acúmulo de orações, por mil palavras | 0,236 | 0,206 |

**Testes:** 168 (162 anteriores + 6 da v2.6).

**Próximos passos:** ver `ROADMAP.md`.
