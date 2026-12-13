# Arquitetura atual (v2.6.0)

Fluxo principal: `gerarObra(opcoes)` em `engine/src/obra.js`. É um gerador que entrega um capítulo por `yield`; `escreverObra` o consome inteiro.

## Módulos e responsabilidades

| Módulo | Responsabilidade | Estado próprio |
|---|---|---|
| `obra.js` | Orquestra capítulos e cenas, diálogo, continuidade, transação da frase, críticos no aceite, saída | Por obra (fechamentos dentro de `gerarObra`) |
| `prosa.js` | Realização: sintagma nominal, verbo, descrição, gesto, fala | Por instância de `criarProsa` desde a v2.6 (posse e mundo) |
| `mundo.js` | Inventário das cenas, classes, exceções, eventos, relógios, requisitos; diário de transação do candidato | Por obra |
| `enredo.js` / `objetivos.js` / `motivos.js` | Objetivos, promessas, cadeias de motivo | Por obra |
| `saga.js` | Livros, oponente, plano | Por obra |
| `afeto.js` | Emoção e corpo | Por obra |
| `tempo.js` | Relógio da história | Por obra |
| `rede.js` | Operações da camada 1 por frase; perguntas, seleções, consequências | Por obra |
| `metas.js` | Peso do objetivo, aposta, prazo, oposição, POV | Por obra |
| `nucleo.js` (v3.0) | Entidades com ID, histórico de eventos imutável, projeção reconstruível, regras, grafo de conhecimento, consultas | Por obra (`criarNucleo`) |
| `memoria.js` (v3.1) | Memória por personagem em camadas, recuperação BM25 + relevância, acessibilidade, consolidação por capítulo, epistemologia, salvar/validar/retomar | Por obra (`criarMemoria`); funções de salvo sem estado |
| `agentes.js` (v3.2) | Agentes BDI: personalidade, necessidades, dilemas, teoria da mente, relações em 18 dimensões, GOAP (A*), aprendizado, simulação fora de cena | Por obra (`criarAgentes`), com gerador próprio derivado da semente |
| `narrativa.js` (v3.3) | Diretor de ritmo, HTN + busca em feixe do capítulo, replanejamento, contratos de cena, preparação e pagamento, mistérios, estado do leitor | Por obra (`criarNarrativa`), sorteios do gerador do diretor |
| `causal.js` (v3.3) | Grafo causal tipado sobre o núcleo e motor de consequências em cascata com limites | Por obra (`criarGrafoCausal`, `criarCascata`) |
| `morfologia.js` (v3.4) | Conjugação completa do PB, irregulares, grafia, plural, feminino, contrações, lematização | Funções puras (índice de lemas preenchido por quem chama) |
| `sintaxe.js` (v3.4) | Sintagmas com traços, unificação, valência e regência, coordenação com elipse, subordinação com modo | Funções puras |
| `discurso.js` (v3.4) | Relações RST, conectivo e junção pela relação, correferência | Por obra (`criarDiscurso`) |
| `dialogo.js` (v3.4) | Gerenciador de conversa, 22 atos, pares adjacentes, voz individual, subtexto | Por obra (`criarDialogo`) |
| `semantica.js` (v3.4) | Assinatura semântica e diversidade, colocações, modelo de trigramas com Kneser-Ney | Por obra (`criarDiversidade`, `criarModeloNgramas`) |
| `focalizacao.js` (v3.4) | Ponto de vista e formas do pensamento | Por obra (`criarFocalizacao`) |
| `criticas.js` (v3.5) | 24 críticos com ocorrências estruturadas, restrições obrigatórias | Funções puras (recebem o estado do capítulo) |
| `pontuacao.js` (v3.5) | Nota em 9 dimensões com motivos e teto, estragos, calibração | Funções puras |
| `revisao.js` (v3.5) | Revisão em 15 passagens com reavaliação e reversão; seleção entre candidatos | Funções puras (por capítulo) |
| `dados/calibracao.js` (v3.5) | Pesos calibrados, AUCs e validação (gerado por `tools/calibrar.mjs`) | Constante |
| `pacotes.js` (v4.0) | Formato, validação e carregamento de pacotes de universo; vocabulário com concordância | Funções puras (vocabulário por obra) |
| `dados/pacotes.js` (v4.0) | Pacotes embutidos (gerado de `universos/<id>/*.json` por `tools/construir-pacotes.mjs`) | Constante |
| `multiverso.js` (v4.0) | Viajante entre universos, compatibilidade por eixo, adaptação de técnicas, fidelidade canônica | Funções puras |
| `aprendizado.js` (v4.0) | Avaliações, correções, bandit, camadas global e obra, aplicador | Funções puras sobre JSON versionado |
| `criatividade.js` (v4.0) | Composição validada, analogia, novidade, nomes e conteúdo procedural | Funções puras |
| `limites.js` (v4.0) | Limites e orçamento, LRU | Constante e fábrica |
| `observabilidade.js` (v4.0) | Rastreio de uma frase até evento, agente, causas, realização e críticos | Função pura sobre a obra |
| `criticos.js` (novo) | Concordância, diálogo, descrição: ocorrências estruturadas | Sem estado; tabelas imutáveis |
| `qualidade.js` | Medidas contra a faixa humana + críticos + teto por erro grave | Sem estado |
| `combinacoes.js` | Léxico combinatório | Cache imutável depois de carregado |
| `lexico-grande.js` | Léxico grande | Cache imutável depois de carregado |
| `camadas.js` | Leitor por camadas (análise de texto) | `NOMES_NO_MEIO` é reiniciado a cada análise (seguro, porque a análise é síncrona) |

## Caminho de uma frase

Candidato gerado pela prosa (pode mexer no mundo pelo diário) → `frase()`:
1. críticos rejeitam (ou corrigem, se for núcleo);
2. checagem de repetição, requisitos do mundo, presença, exceções;
3. aceita → `confirmarCandidato` + `NUC.confirmar`; rejeita → `desfazerCandidato` + `NUC.descartar`. Evento pendente que viola restrição obrigatória (morto age, cura sem ferida) também rejeita a frase.

## Estado compartilhado permitido

Só tabelas imutáveis (NOMES, ADJETIVOS, VERBOS, catálogos) e caches de dados carregados (léxico, combinações), que não mudam depois de carregados.
