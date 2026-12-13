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
