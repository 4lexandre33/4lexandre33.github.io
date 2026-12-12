# Progresso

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
