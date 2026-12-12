# Progresso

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
