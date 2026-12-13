# Roadmap (a partir da especificação v4)

| Fase | Versão de referência | Estado |
|---|---|---|
| 1 · Estabilização do núcleo | 2.6 | **Feita em grande parte.** Isolamento, transação do candidato, modo leve, preenchimento, críticos de concordância, diálogo e descrição, nota sem inflação, testes de determinismo. Pendentes: separar Jujutsu do núcleo (só inventariado) e dividir `obra.js` |
| 2 · Núcleo semântico | 3.0 | **Feita em grande parte.** IDs, eventos declarativos, histórico imutável com reconstrução, regras com pré-condições, inferência básica, grafo e consultas. Pendentes: hierarquia espacial e distâncias, ordem narrada × cronológica, regras de física, economia e magia, e o texto ainda não é gerado a partir do evento (o evento registra o que a frase narra) |
| 3 · Memória avançada | 3.1 | **Feita em grande parte.** Memória por personagem em camadas, recuperação BM25 + relevância, acessibilidade e arquivamento sem perda, consolidação por capítulo, epistemologia (fonte, método, confiança, refutação), salvar, validar e retomar determinístico (IndexedDB no site). Pendentes: índice vetorial ou semântico além do BM25, memória discursiva usada para decidir o que narrar, consolidação de longo prazo (resumo de livro e de arco), salvar só o estado sem refazer a obra |
| 4 · Agentes | 3.2 | **Feita em grande parte.** BDI, 18 traços, 8 necessidades, dilemas, teoria da mente em 2 níveis, relações em 18 dimensões, GOAP com A*, aprendizado por experiência e simulação fora de cena em níveis, ligados ao texto (interferência, notícia, dilema, resposta a perguntas). Pendentes: o protagonista não planeja (o enredo decide); a teoria da mente ainda não escolhe falas; facções e organizações como agentes coletivos; ações dos agentes umas sobre as outras além de suborno e negociação |
| 5 · Inteligência narrativa | 3.3 | **Feita em grande parte.** Diretor de ritmo (14 dimensões e curva-alvo), HTN com métodos e busca em feixe para o capítulo, replanejamento, contratos de cena, preparação e pagamento com janelas e demandas, mistérios consistentes, estado do leitor, grafo causal tipado e consequências em cascata com limites. Pendentes: HTN também nos capítulos do roteiro escrito e na saga; beat como unidade de geração (hoje é o contrato); a curva de ritmo por gênero; mais regras de cascata; MCTS ou evolutivo não foram usados (sem benefício demonstrado) |
| 6 · Linguagem natural | 3.4 | **Feita em grande parte.** Morfologia completa do PB, gramática composicional com traços e regência, planejador de discurso (16 relações) com conectivo e junção pela relação, correferência, diálogo com estado e 22 atos, voz individual, subtexto, diversidade semântica, colocações na seleção, modelo de trigramas com Kneser-Ney (opcional), ponto de vista com três formas de pensamento. Pendentes: a maior parte das frases ainda sai dos moldes da prosa (a gramática gera parte das ações); narrador em primeira pessoa; narrador não confiável; estilos literários configuráveis (seção 44); o modelo de linguagem ainda não melhora a nota |
| 7 · Crítica e autorrevisão | 3.5 | Iniciada na v2.6: 3 dos 24 críticos e pontuação com teto por erro grave |
| 8 · Motor universal | 4.0 | Não iniciada |

Próximos incrementos sugeridos, nesta ordem:
1. Contrato de acontecimento (`NarrativeEvent`) emitido pelo núcleo de cada cena, com registro de eventos imutável.
2. Planejador de discurso para os conectivos.
3. Críticos temporal, epistemológico e de relevância.
4. Pacote de universo (separar `enredo.js`/`universos.js`).
