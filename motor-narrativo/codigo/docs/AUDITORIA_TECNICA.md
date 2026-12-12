# Auditoria técnica — v2.5.0 → v2.6.0

Auditoria feita no código, conferindo cada ponto da especificação (`docs/ESPECIFICACAO_MOTOR_NARRATIVO_V4.md`, seção 4).

## Linha de base (v2.5.0)

- 13.117 linhas de JavaScript em `engine/src`.
  - Maiores módulos: `camadas.js` (1.518), `obra.js` (1.001 linhas longas, cerca de 118 KB), `prosa.js` (896), `escritor.js` (814).
- 162 testes Vitest passando (instalados e executados).
- Benchmark com 4 sementes × 10 capítulos (208 mil palavras), avaliado pelo avaliador novo:
  - nota média 63,27; os 40 capítulos ficaram abaixo de 80;
  - pelo avaliador antigo, a nota seria 86,25.

## Problemas da seção 4, conferidos

| Item | Situação na v2.5.0 | Evidência | v2.6.0 |
|---|---|---|---|
| 4.1 Diálogos desconectados | Confirmado | 0,63 pergunta sem resposta e 0,32 eco por mil palavras | Pares adjacentes: pergunta recebe resposta, recusa ou desvio. Fala que só repete a anterior é rejeitada. Sem resposta: 0,35/mil; eco: 0 |
| 4.2 Descrições redundantes | Confirmado | 1,09 elemento repetido na mesma frase por mil palavras | Crítico rejeita o candidato. Repetidos: 0,005/mil |
| 4.3 Erros gramaticais | Confirmado: "mansão … vazio", "reflexo … mais fraca", "(a Yaga)", "tortos de tantos usos" | Gênero: 0,058/mil; número: 0,005/mil | Corrigidos na origem (traço do lugar concorda, fim da frase de luz concorda, promessa com regência, adjetivo composto flexiona só o núcleo) e crítico de concordância no gerador. Gênero e número: 0 |
| 4.4 Nota inflada | Confirmado | O texto da auditoria tirava 70,8 | Críticos descontam, e erro grave impõe teto. O mesmo texto tira 10,8 |
| 4.5 Estado global | Confirmado (`POSSE` e `MUNDO` em `prosa.js`) | Duas obras intercaladas com `gerarObra` divergiam da geração isolada | Estado movido para a instância de `criarProsa`. Intercalada = isolada (teste) |
| 4.6 Candidato rejeitado mexe no mundo | Confirmado | `tentar` só restaurava a posse; instâncias, adjetivos, atributos, estado e dono ficavam | Diário de transação em `mundo.js`: frase aprovada confirma, rejeitada desfaz. Cerca de 5.700 candidatos desfeitos em 3 capítulos |
| 4.7 Modo leve perde estatísticas | Confirmado | Rede: 1.122 frases no normal × 20 no leve; funções 100% "representar" | Resumo mínimo por frase guardado antes do descarte. Leve = normal (teste) |
| 4.8 Preenchimento | Parcial | Laço "garantia de tamanho" com `aceita: () => true`; na prática quase nunca rodava (1 capítulo em 36) | Laços que aceitavam qualquer frase só rodam com `experimento.preenchimentoAntigo`. Capítulo curto ganha até 2 cenas com objetivo. A meta virou preferência: o menor capítulo medido teve 4.783 de 5.000 palavras |
| 4.9 Dependência de Jujutsu | Confirmado | Referências por módulo: `enredo.js` 127, `obra.js` 71, `universos.js` 30, `personagens.js` 17, `obstaculos.js` 12, `biblioteca.js` 12 | Só inventariado. Não separado (Fase 8) |
| 4.10 Acoplamento de `obra.js` | Confirmado | Orquestração, cena, diálogo, continuidade, metas e saída no mesmo arquivo | Não dividido nesta fase. Os novos sistemas entraram como módulos (`criticos.js`) |

## Itens da especificação ainda não feitos

São os das fases 2 a 8:
- representação semântica intermediária e grafo de conhecimento;
- registro de eventos e memória hierárquica;
- persistência e retomada;
- agentes com crenças, desejos e intenções, e planejamento hierárquico e por objetivos;
- gramática composicional e planejador de discurso;
- pacotes de universo e multiverso;
- workers.

Ver `ROADMAP.md` e `LIMITACOES_CONHECIDAS.md`.
