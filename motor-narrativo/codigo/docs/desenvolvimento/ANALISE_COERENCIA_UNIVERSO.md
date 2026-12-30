# Análise: coerência do universo no motor procedural (programa UC)

Gerado por `tools/procedural/relatorios-uc.mjs`. Pedido de 2026-12-30: fanfic (reencarnação em One Piece) feita só com os recursos da aplicação, com o máximo de coerência — por exemplo, nada de ilha do North Blue enquanto o personagem está no East Blue.

## Ponto de partida (v5.99.0)

- escreverProcedural lia só a ficha: sem elenco, lugares, rota, época, regras nem marcos do cânone.
- Cânone de One Piece: 18 lugares, só 3 com mar (dentro) e 0 com rota; 76 eventos, 69 com lugar (65 numa ilha); 11 mudam o estado; 200 personagens, 1 com lugar de origem.

## Recursos da aplicação usados

| recurso | onde | papel na coerência |
|---|---|---|
| base canônica (147 franquias) | canone/franquias/<id> | elenco, lugares, eras, eventos, regras, organizações e entradas |
| estado no ponto de corte | canone-base.js (estadoNoPonto, eventosDaContinuidade) | quem existe e está vivo na época da entrada |
| modos de entrada | entradas do cânone (reencarnação, transmigração, inserção, regressão) | onde e quando a história começa; transmigração usa o corpo do personagem |
| causas entre eventos | eventos.causas | o que cai quando o protagonista muda um marco (divergência) |
| sistemas e regras do mundo | sistemas, regras (programa CB) | restrições como condição do bloco |
| validador do cânone | validarFranquia | recusa rota para lugar inexistente |
| motor procedural | procedural/planejador.js | arco, sequências, fios, memória, deliberador |
| linguagem de variáveis | blocos/variaveis.js | concordância e contrações nos valores do universo |

## Lacunas e tarefas

| lacuna | tarefa | agora |
|---|---|---|
| lugares sem mar | UC-B01 | 3 de 18 → 32 de 39 |
| sem rotas | UC-B02 | 0 → 28 lugares com ligação de navegação |
| personagens sem lugar no começo da obra | UC-B03 | eventos com lugar numa ilha: 65 → 71 |
| história sem elenco, época e lugar do cânone | UC-C01, UC-C03, UC-D01 | elenco e rota pela entrada |
| transição podia saltar de mar ou voltar ao começo | UC-C02, UC-D02 | itinerário pela rota; no fim da rota não há transição |
| personagem agindo longe de onde está | UC-D03 | presença na vinculação |
| futuro do cânone sem consequência da mudança | UC-C04, UC-C05 | invalidação pelas causas; notícias só do passado |
| regras do mundo ignoradas | UC-C06 | restrições conferidas em cada bloco |
| "em o", "de o" antes de valores | UC-D06 | contração dentro do movimento |
| nenhuma conferência final | UC-D05, UC-F01 | verificador por bloco e auditoria independente |
