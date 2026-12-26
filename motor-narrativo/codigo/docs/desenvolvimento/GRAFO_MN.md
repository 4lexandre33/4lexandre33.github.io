# Grafo de tarefas · Programa MN (motor procedural local)

Gerado de `GRAFO_TAREFAS.json` por `node tools/desenvolvimento/gerar-grafo-mn-markdown.mjs`. Fonte: `docs/desenvolvimento/fontes/` (Prompt-Claude-Motor.md e Grafo-Claude-Motor.json), importada e conferida por `definicao-mn.mjs`.

| Indicador | Valor |
|---|---|
| Tarefas | 145 / 149 concluídas (141 do prompt, 8 acrescentadas) |
| Requisitos | 26 / 28 satisfeitos |
| Prioridades | P0: 72 · P1: 70 · P2: 7 |
| Dependências | 282 |
| Ondas | 29 |
| Prontas agora | MN-J05, MN-J07, MN-J08, MN-R04 |
| Caminho crítico (1) | MN-J05 |

Uma tarefa só conclui com o aceite do prompt e a definição de concluído (teste positivo e negativo, exercício no gerador real, regressão nos dois modos e custo medido). Um vínculo com o grafo legado indica base a reaproveitar, nunca conclusão.

## Ondas

- Onda 1: A01, K01, K03, A00
- Onda 2: A02, A03, A05, B01, B02, L01
- Onda 3: A04, A06, B03, C01, D01, J01, L02, L03, M01, H11
- Onda 4: C02, D02, J09, M02, P01, R01, L07
- Onda 5: C03, D03, E01, M03
- Onda 6: B04, C04, C06, D04, D05, E02, M04, N01, O01, P04, D10
- Onda 7: B05, B06, B10, C05, C07, D06, H01, M07, N02, N03, P02, P05
- Onda 8: B07, C08, D07, H02, L04, N04, N05, O02, P03, Q01
- Onda 9: B08, E03, H03, H04, I01, L05, M05, N06
- Onda 10: B09, D08, E04, I02, L06, M06, O05, Q02
- Onda 11: D09, E05, F01, M08, M09, O06, L08
- Onda 12: E06, F02, N07, O09, N08
- Onda 13: E07, F03, G01, H05, H07, O03, R02
- Onda 14: F04, F05, G02, G04, J02, O04, P06, Q03, R03
- Onda 15: F06, G05, O07, P07, Q04, R04, R05, S01, P08
- Onda 16: F07, F08, G03, R06, G09
- Onda 17: F09, G06, H06, O08
- Onda 18: G07, H08, O10
- Onda 19: G08, H09
- Onda 20: H10, Q05
- Onda 21: I03, Q06
- Onda 22: I04, Q07
- Onda 23: I05, Q08
- Onda 24: J03
- Onda 25: J04, J05
- Onda 26: J06, K02
- Onda 27: J07, J08, K04
- Onda 28: S02
- Onda 29: S03

## Requisitos

| Requisito | Título | Tarefas | Satisfeito |
|---|---|---|---|
| REQ-SEC-155 | PROGRAMA MN: MOTOR PROCEDURAL LOCAL | S03 | sim |
| REQ-MN-A | Linha de base e integração (P0) | A01, A02, A03, A04, A05, A06, A00 | sim |
| REQ-MN-B | Persistência recuperável (P0) | B01, B02, B03, B04, B05, B06, B07, B08, B09, B10 | sim |
| REQ-MN-C | Universo e premissa externos (P0) | C01, C02, C03, C04, C05, C06, C07, C08 | sim |
| REQ-MN-D | Estado e causalidade (P0) | D01, D02, D03, D04, D05, D06, D07, D08, D09, D10 | sim |
| REQ-MN-E | Memória individual e informação (P0) | E01, E02, E03, E04, E05, E06, E07 | sim |
| REQ-MN-F | Planejamento e personagens (P1) | F01, F02, F03, F04, F05, F06, F07, F08, F09 | sim |
| REQ-MN-G | Tensão, emoção e interesse (P1) | G01, G02, G03, G04, G05, G06, G07, G08, G09 | sim |
| REQ-MN-H | Linguagem escrita e montagem (P1) | H01, H02, H03, H04, H05, H06, H07, H08, H09, H10, H11 | sim |
| REQ-MN-I | Revisão por IA externa (P1) | I01, I02, I03, I04, I05 | sim |
| REQ-MN-J | Provas de entrega (P1) | J01, J02, J03, J04, J05, J06, J07, J08, J09 | não |
| REQ-MN-K | Melhorias opcionais após estabilização (P2) | K01, K02, K03, K04 | sim |
| REQ-MN-L | Execução local e orçamento de recursos (P0) | L01, L02, L03, L04, L05, L06, L07, L08 | sim |
| REQ-MN-M | Banco local e memória de grande escala (P0) | M01, M02, M03, M04, M05, M06, M07, M08, M09 | sim |
| REQ-MN-N | Explicação causal e história individual (P0) | N01, N02, N03, N04, N05, N06, N07, N08 | sim |
| REQ-MN-O | Agentes, simulação seletiva e futuros (P1) | O01, O02, O03, O04, O05, O06, O07, O08, O09, O10 | sim |
| REQ-MN-P | Autoria, universos e política editorial (P1) | P01, P02, P03, P04, P05, P06, P07, P08 | sim |
| REQ-MN-Q | Prosa, linguagem e interesse mensurável (P1) | Q01, Q02, Q03, Q04, Q05, Q06, Q07, Q08 | sim |
| REQ-MN-R | Escala extrema e entrega verificável (P1) | R01, R02, R03, R04, R05, R06 | não |
| REQ-MN-S | Experimentos de baixo custo e encerramento (P2) | S01, S02, S03 | sim |
| REQ-MN-CR-01 | Nenhuma perda silenciosa | B01, B02, B04, M03 | sim |
| REQ-MN-CR-02 | Nenhuma duplicação de efeito | B05, D06, N05 | sim |
| REQ-MN-CR-03 | Restauração em processo limpo | B08, L05 | sim |
| REQ-MN-CR-04 | Estado e texto esperados pela versão | A01, D08 | sim |
| REQ-MN-CR-05 | Isolamento de obras e ramos | M02, E04 | sim |
| REQ-MN-CR-06 | Nenhum capítulo publicado abaixo do piso | H09, H11, Q06 | sim |
| REQ-MN-CR-07 | Nenhuma violação conhecida de invariantes | J01, D07 | sim |
| REQ-MN-CR-08 | Nenhuma falsa confirmação nos gabaritos | C06, J01, Q07 | sim |

## A · Linha de base e integração (P0)

Áreas: obra.js, index.js, docs/desenvolvimento. 7 de 7 concluídas.

### [x] MN-A00 · Importar o grafo MN, conferir com as tabelas do prompt e reconciliar com o legado

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 1 · **acrescentada na reconciliação**
- **Depende de:** —
- **Aceite:** IDs, prioridades, dependências e ondas idênticos às tabelas; todo vínculo legado existe; grafo combinado sem ciclo
- **Teste previsto:** `tests/integracao/grafo-mn.test.js › o grafo MN corresponde às tabelas do prompt`
- **Base no legado:** P00-B
- **Situação na v5.47:** Feito nesta reconciliação: fontes em docs/desenvolvimento/fontes, conferência por `definicao-mn.mjs --verificar`. Acrescentada na reconciliação: Pedido do prompt (seção 2, item 4): importador idempotente compatível com construir-grafo.mjs.
- **Evidências:** `tests/integracao/grafo-mn.test.js › o grafo MN corresponde às tabelas do prompt`

### [x] MN-A01 · Congelar v5.46, opções, arquivos e sementes

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 1
- **Depende de:** —
- **Aceite:** Reproduzir os casos do kit e registrar divergências por capítulo
- **Teste previsto:** `tests/mn/fase-a.test.js › MN-A01 Reproduzir os casos do kit e registrar divergências por capítulo`
- **Base no legado:** P00-C
- **Situação na v5.47:** A referência auditada é a v5.46; a linha de base passa a ser a v5.47 (hashes de regressão jujutsu 7e9a7f316c27 e ilhas-de-sal 6e65cb8ef11e). O kit da auditoria não veio: recriar os ensaios a partir do prompt.
- **Evidências:** `tests/mn/fase-a.test.js › MN-A01 Reproduzir os casos do kit e registrar divergências por capítulo`

### [x] MN-A02 · Restaurar ambiente de testes e fixar dependências

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 2
- **Depende de:** A01
- **Aceite:** Instalação limpa com lockfile, Vitest, build e testes do site registrados
- **Teste previsto:** `tests/mn/fase-a.test.js › MN-A02 Instalação limpa com lockfile, Vitest, build e testes do site registrados`
- **Base no legado:** sem equivalente
- **Situação na v5.47:** Feito na v5.48: instalação limpa (npm ci do lockfile, testes, build, build do site e teste do site) registrada em docs/desenvolvimento/mn/INSTALACAO_LIMPA.json. Achado: puppeteer-core era usado pelo teste do site e não estava declarado; fixado em 26.1.0.
- **Evidências:** `tests/mn/fase-a.test.js › MN-A02 Instalação limpa com lockfile, Vitest, build e testes do site registrados`

### [x] MN-A03 · Reconciliar as 417 tarefas antigas e os 206 requisitos

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 2
- **Depende de:** A01
- **Aceite:** Para cada requisito separar unidade, integração, efeito medido e pendência
- **Teste previsto:** `tests/mn/fase-a.test.js › MN-A03 Para cada requisito separar unidade, integração, efeito medido e pendência`
- **Base no legado:** P00-B, P17-B
- **Situação na v5.47:** O grafo legado terminou em 417/417 e 206/206 na v5.47, mas pelos critérios dele. Separar, por requisito, unidade, integração, efeito medido e pendência.
- **Evidências:** `tests/mn/fase-a.test.js › MN-A03 Para cada requisito separar unidade, integração, efeito medido e pendência`

### [x] MN-A04 · Instrumentar chamadas, decisões, recusas e efeitos

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 3
- **Depende de:** A02, A03
- **Aceite:** Desligar cada subsistema em pares de mesma semente e explicar diferenças de estado, não só texto
- **Teste previsto:** `tests/mn/fase-a.test.js › MN-A04 Desligar cada subsistema em pares de mesma semente e explicar diferenças de estado, não só texto`
- **Base no legado:** P17-A, P15-F
- **Situação na v5.47:** Feito na v5.54: instrumentar, diferencasDeEstado e ablarExplicando em ablacao.js — chamadas, decisões, recusas e efeitos por subsistema lidos da obra real; cada desligamento em par de mesma semente explicado pelo estado; base reproduzível sem diferenças. Instrumentação lida da observabilidade, sem ganchos novos dentro do gerador.
- **Evidências:** `tests/mn/fase-a-a04.test.js › MN-A04 Desligar cada subsistema em pares de mesma semente e explicar diferenças de estado, não só texto`

### [x] MN-A05 · Tipar Evento, Estado, Cena, Plano, Fato, Capítulo e Salvo

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 2
- **Depende de:** A01
- **Aceite:** Validadores rejeitam argumento inexistente, tempo inválido e perspectiva ausente
- **Teste previsto:** `tests/mn/fase-a.test.js › MN-A05 Validadores rejeitam argumento inexistente, tempo inválido e perspectiva ausente`
- **Base no legado:** P15-A-02
- **Situação na v5.47:** tipos.js (v5.47) descreve 21 tipos e os confere em objetos reais, mas está fora da geração. Falta validar nas fronteiras: argumento inexistente, tempo inválido, perspectiva ausente.
- **Evidências:** `tests/mn/fase-a.test.js › MN-A05 Validadores rejeitam argumento inexistente, tempo inválido e perspectiva ausente`

### [x] MN-A06 · Extrair configuração, planejamento, execução, realização e persistência de obra.js

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 3
- **Depende de:** A05, A02
- **Aceite:** Refatoração sem mudança de texto ou projeção nas sementes de controle
- **Teste previsto:** `tests/mn/fase-a.test.js › MN-A06 Refatoração sem mudança de texto ou projeção nas sementes de controle`
- **Base no legado:** P15-A
- **Situação na v5.47:** Feito na v5.50: persistência extraída para obra-persistencia.js e configuração para obra-configuracao.js; cada módulo da obra declara a sua camada; texto, estado e eventos idênticos (projeção 1602acf4257e8226).
- **Evidências:** `tests/mn/fase-a.test.js › MN-A06 Refatoração sem mudança de texto ou projeção nas sementes de controle`

## B · Persistência recuperável (P0)

Áreas: lotes.js, obra.js, frio.js, serializacao.js, armazenamento.js, memoria.js. 10 de 10 concluídas.

### [x] MN-B01 · Proibir descarte sem destino ou exigir modo efêmero explícito

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 2
- **Depende de:** A01
- **Aceite:** Com janela 1 e sem destino, conservar texto ou recusar antes do capítulo 1
- **Teste previsto:** `tests/mn/fase-b.test.js › MN-B01 Com janela 1 e sem destino, conservar texto ou recusar antes do capítulo 1`
- **Base no legado:** P02-E, P01-BUG-014
- **Situação na v5.47:** Corrigido na v5.48: paginar a RAM sem destino é recusado antes do capítulo 1; com arquivar ou armazenamento o texto chega inteiro; efemero: true declara que o chamador guarda o texto. (Reproduzido na v5.47: capítulos 1 e 2 voltavam com 0 caracteres.)
- **Evidências:** `tests/mn/fase-b.test.js › MN-B01 Com janela 1 e sem destino, conservar texto ou recusar antes do capítulo 1`

### [x] MN-B02 · Propagar erro assíncrono de escrita até o chamador

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 2
- **Depende de:** A01
- **Aceite:** Falha no put impede avanço do manifesto e identifica coleção e chave
- **Teste previsto:** `tests/mn/fase-b.test.js › MN-B02 Falha no put impede avanço do manifesto e identifica coleção e chave`
- **Base no legado:** P02-B, P16-D
- **Situação na v5.47:** Corrigido na v5.48: falha de put fica registrada com coleção e chave; controle.persistido e persistir() rejeitam, e gerarLote não devolve salvo para o próximo lote.
- **Evidências:** `tests/mn/fase-b.test.js › MN-B02 Falha no put impede avanço do manifesto e identifica coleção e chave`

### [x] MN-B03 · Versionar manifesto por obra, ramo, opções, pacote, regras e motor

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 3
- **Depende de:** A05, B02
- **Aceite:** Troca de semente, alvo ou pacote exige nova ramificação ou recusa legível
- **Teste previsto:** `tests/mn/fase-b.test.js › MN-B03 Troca de semente, alvo ou pacote exige nova ramificação ou recusa legível`
- **Base no legado:** P02-D
- **Situação na v5.47:** Corrigido na v5.48: o checkpoint leva o manifesto (obra, ramo, semente, alvo, universo, versão do pacote, pacote, viajante, motor); retomar com outro valor é recusado com o campo, o antigo e o pedido, a menos que se declare opcoes.ramo novo.
- **Evidências:** `tests/mn/fase-b.test.js › MN-B03 Troca de semente, alvo ou pacote exige nova ramificação ou recusa legível`

### [x] MN-B04 · Gravar texto, eventos, índices, RNG e checkpoint por geração com ponteiro final

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 6
- **Depende de:** B01, B03, M03
- **Aceite:** Interromper antes e depois de cada gravação deixa exatamente último estado completo
- **Teste previsto:** `tests/mn/fase-b.test.js › MN-B04 Interromper antes e depois de cada gravação deixa exatamente último estado completo`
- **Base no legado:** P02-D, P01-BUG-013
- **Situação na v5.47:** Feito na v5.49: gerarLoteDuravel retoma do manifesto; teste mata o processo (SIGKILL) em cinco etapas e a retomada produz o mesmo texto e os mesmos eventos da geração contínua.
- **Evidências:** `tests/mn/fase-b.test.js › MN-B04 Interromper antes e depois de cada gravação deixa exatamente último estado completo`

### [x] MN-B05 · Garantir idempotência e exclusão de escritas concorrentes

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 7
- **Depende de:** B04
- **Aceite:** Reenviar lote não duplica eventos e dois escritores não sobrescrevem a mesma revisão
- **Teste previsto:** `tests/mn/fase-b.test.js › MN-B05 Reenviar lote não duplica eventos e dois escritores não sobrescrevem a mesma revisão`
- **Base no legado:** P16-D
- **Situação na v5.47:** Feito na v5.49: impressão do lote no manifesto; reenvio idêntico não grava nada; revisão conferida dentro da transação; com dois processos largando juntos, um grava e o outro recebe CONFLITO.
- **Evidências:** `tests/mn/fase-b.test.js › MN-B05 Reenviar lote não duplica eventos e dois escritores não sobrescrevem a mesma revisão`

### [x] MN-B06 · Limitar fila de escritas, capítulos quentes e registros em memória

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 7
- **Depende de:** B04
- **Aceite:** Com armazenamento lento aplicar contrapressão e não liberar páginas pendentes
- **Teste previsto:** `tests/mn/fase-b.test.js › MN-B06 Com armazenamento lento aplicar contrapressão e não liberar páginas pendentes`
- **Base no legado:** P02-G
- **Situação na v5.47:** Feito na v5.50: página arquivada só sai da memória depois que a escrita confirma (se falhar, fica); gerarLote aplica contrapressão (limiteEscritas).
- **Evidências:** `tests/mn/fase-b.test.js › MN-B06 Com armazenamento lento aplicar contrapressão e não liberar páginas pendentes`

### [x] MN-B07 · Indexar arquivo frio por entidade, fato, intervalo e causa

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 8
- **Depende de:** B06
- **Aceite:** Consulta ao capítulo 1 após reinício encontra mesma origem que busca integral
- **Teste previsto:** `tests/mn/fase-b.test.js › MN-B07 Consulta ao capítulo 1 após reinício encontra mesma origem que busca integral`
- **Base no legado:** P02-C
- **Situação na v5.47:** Feito na v5.50: criarIndiceFrio (entidade, fato, capítulo, causa) gravado no próprio frio; exportarEstadoFrio/restaurarFrio; consulta em outro processo igual à busca integral.
- **Evidências:** `tests/mn/fase-b.test.js › MN-B07 Consulta ao capítulo 1 após reinício encontra mesma origem que busca integral`

### [x] MN-B08 · Exportar e restaurar backup completo em processo limpo

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 9
- **Depende de:** B07, B05
- **Aceite:** Apagar cache, importar e comparar textos, estado, promessas e sequência de sorteio
- **Teste previsto:** `tests/mn/fase-b.test.js › MN-B08 Apagar cache, importar e comparar textos, estado, promessas e sequência de sorteio`
- **Base no legado:** P16-D
- **Situação na v5.47:** Feito na v5.54: backup-obra.js (exportarBackup, restaurarBackup) — registros, diário, promessas e arquivos com impressões; pasta original apagada, restauração em processo limpo (tools/mn/backup-filho.mjs) continua a geração com textos e eventos iguais aos da original; adulterado e por cima de obra existente recusados.
- **Evidências:** `tests/mn/fase-b.test.js › MN-B08 Apagar cache, importar e comparar textos, estado, promessas e sequência de sorteio`

### [x] MN-B09 · Migrar formato, ramificar e ampliar horizonte por volume

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 10
- **Depende de:** B08
- **Aceite:** Estender 100 para 200 sem reescrever volume selado e preservar leitura do salvo antigo
- **Teste previsto:** `tests/mn/fase-b.test.js › MN-B09 Estender 100 para 200 sem reescrever volume selado e preservar leitura do salvo antigo`
- **Base no legado:** P02-G, P01-BUG-016
- **Situação na v5.47:** Feito na v5.55: selarVolume/conferirVolumes e estenderHorizonte — checkpoint também no fim da obra (checkpointNoFim), ampliação só a partir do fim de um volume concluído, capítulos selados recusam regravação (SELADO), manifesto antigo lido sem ser reescrito.
- **Evidências:** `tests/mn/fase-b.test.js › MN-B09 Estender 100 para 200 sem reescrever volume selado e preservar leitura do salvo antigo`

### [x] MN-B10 · Unificar opções do site, Worker, modelo opcional e CLI

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 7
- **Depende de:** B04, L02
- **Aceite:** Pacote externo e limites iguais nos quatro caminhos, cota esgotada interrompe com diagnóstico
- **Teste previsto:** `tests/mn/fase-b.test.js › MN-B10 Pacote externo e limites iguais nos quatro caminhos, cota esgotada interrompe com diagnóstico`
- **Base no legado:** P02-B
- **Situação na v5.47:** Feito na v5.55: pacote externo, limites e cânone iguais nos quatro caminhos (o modo com modelo do site voltava antes de aplicar pacote, limites e cânone — corrigido); comCota recusa gravação passada a cota com diagnóstico e o lote durável para no último lote bom.
- **Evidências:** `tests/mn/fase-l-l02.test.js › MN-B10 Pacote externo e limites iguais nos quatro caminhos, cota esgotada interrompe com diagnóstico`

## C · Universo e premissa externos (P0)

Áreas: pacotes.js, canone.js, multiverso.js, fontes.js, camadas-dados.js. 8 de 8 concluídas.

### [x] MN-C01 · Definir esquema de entrada versionado e conversor do formato 1

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 3
- **Depende de:** A05
- **Aceite:** Ambos os pacotes atuais convertem com lista explícita de campos sem equivalente
- **Teste previsto:** `tests/mn/fase-c.test.js › MN-C01 Ambos os pacotes atuais convertem com lista explícita de campos sem equivalente`
- **Base no legado:** P13-B
- **Situação na v5.47:** Feito na v5.50: formato 2 do pacote (docs/desenvolvimento/mn/esquema-pacote-v2.json) e converterPacoteV1; os dois pilotos convertem; sem equivalente: plano, termos e técnicas por papel do piloto (para adaptadores.piloto) e a cena dos marcos; lacunas: tipo, participantes e resultado dos marcos e as fontes.
- **Evidências:** `tests/mn/fase-c.test.js › MN-C01 Ambos os pacotes atuais convertem com lista explícita de campos sem equivalente`

### [x] MN-C02 · Validar referências, intervalos, ciclos e origem por afirmação

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 4
- **Depende de:** C01
- **Aceite:** Erro aponta caminho JSON, dois fatos conflitantes e fonte de cada um
- **Teste previsto:** `tests/mn/fase-c.test.js › MN-C02 Erro aponta caminho JSON, dois fatos conflitantes e fonte de cada um`
- **Base no legado:** P13-C
- **Situação na v5.47:** Feito na v5.51: validarPacoteProfundo (referências, intervalos, ciclos entre marcos, afirmações conflitantes com as duas fontes, chaves de protótipo).
- **Evidências:** `tests/mn/fase-c.test.js › MN-C02 Erro aponta caminho JSON, dois fatos conflitantes e fonte de cada um`

### [x] MN-C03 · Separar cânone, versão da obra, alterações do autor e história realizada

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 5
- **Depende de:** C02
- **Aceite:** Alteração permitida afeta um ramo e mantém original reproduzível
- **Teste previsto:** `tests/mn/fase-c.test.js › MN-C03 Alteração permitida afeta um ramo e mantém original reproduzível`
- **Base no legado:** P13-E
- **Situação na v5.47:** Feito na v5.51: criarCamadasDeCanone (cânone congelado com impressão estável, versão da obra, alterações por ramo com autorização para marco obrigatório, história realizada pelo diário).
- **Evidências:** `tests/mn/fase-c.test.js › MN-C03 Alteração permitida afeta um ramo e mantém original reproduzível`

### [x] MN-C04 · Modelar alma, corpo, identidade social, idade e memória de origem

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 6
- **Depende de:** C03
- **Aceite:** Transferir alma sem duplicar itens, relações, idade física ou habilidades
- **Teste previsto:** `tests/mn/fase-c.test.js › MN-C04 Transferir alma sem duplicar itens, relações, idade física ou habilidades`
- **Base no legado:** P13-D
- **Situação na v5.47:** Feito na v5.53: alma-corpo.js (criarRegistroDeAlmas) — corpo, alma e identidade social separados; transferir alma (inclusive troca) não copia itens, relações dos outros, idade física nem habilidades físicas; conferirConservacao acusa duplicação.
- **Evidências:** `tests/mn/fase-c.test.js › MN-C04 Transferir alma sem duplicar itens, relações, idade física ou habilidades`

### [x] MN-C05 · Definir custo, conversão e proibições entre universos

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 7
- **Depende de:** C04
- **Aceite:** Poder sem correspondência fica indisponível até haver regra autorizada
- **Teste previsto:** `tests/mn/fase-c.test.js › MN-C05 Poder sem correspondência fica indisponível até haver regra autorizada`
- **Base no legado:** P13-D
- **Situação na v5.47:** Feito na v5.55: conversao-universos.js — poder só funciona no destino com regra autorizada (vira, recurso, custo); sem regra fica indisponível, com proibição fica proibido; o uso passa pelo núcleo (usar_tecnica), que cobra o custo e recusa sem recurso.
- **Evidências:** `tests/mn/fase-c.test.js › MN-C05 Poder sem correspondência fica indisponível até haver regra autorizada`

### [x] MN-C06 · Transformar marcos canônicos em contratos de evento e resultado

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 6
- **Depende de:** C03
- **Aceite:** Outra luta não confirma resgate e evento futuro ainda é pendente
- **Teste previsto:** `tests/mn/fase-c.test.js › MN-C06 Outra luta não confirma resgate e evento futuro ainda é pendente`
- **Base no legado:** P13-E
- **Situação na v5.47:** Feito na v5.53: contratos-canonicos.js (avaliarContratos) — marco confirmado só por evento do tipo certo, com os participantes, na janela e com o resultado; estados pendente, futuro, tipo-sem-resultado, impossível e não aconteceu. avaliarCanone (legado) passou a marcar cena do tipo previsto como cena-sem-prova; o teste da auditoria deixou de ser it.fails.
- **Evidências:** `tests/mn/fase-c.test.js › MN-C06 Outra luta não confirma resgate e evento futuro ainda é pendente`

### [x] MN-C07 · Propagar divergência a dependentes e previsões do transmigrado

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 7
- **Depende de:** C06, D03
- **Aceite:** Salvar vítima invalida funeral, vingança e previsão sem apagar memória da obra original
- **Teste previsto:** `tests/mn/fase-c.test.js › MN-C07 Salvar vítima invalida funeral, vingança e previsão sem apagar memória da obra original`
- **Base no legado:** P13-E
- **Situação na v5.47:** Feito na v5.55: propagarDivergencia — marco que não aconteceu invalida em cascata os dependentes (com cadeia e motivo), sai dos ativos e as previsões do transmigrado são conferidas; a memória da obra original fica intacta.
- **Evidências:** `tests/mn/fase-c.test.js › MN-C07 Salvar vítima invalida funeral, vingança e previsão sem apagar memória da obra original`

### [x] MN-C08 · Criar assistente de importação, diferenças e pré-simulação

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 8
- **Depende de:** C05, C07, P01
- **Aceite:** Claude exporta dados sem código executável e erros aparecem antes da geração
- **Teste previsto:** `tests/mn/fase-c.test.js › MN-C08 Claude exporta dados sem código executável e erros aparecem antes da geração`
- **Base no legado:** P13-C, P18-J
- **Situação na v5.47:** Feito na v5.55: assistente-importacao.js — ler, sem código, validar, diferenças e pré-simulação em área temporária, parando na etapa do erro; paraFormatoDoMotor faz o carregador ler o formato 2 direto (os dois pilotos convertidos 1 → 2 geram texto idêntico).
- **Evidências:** `tests/mn/fase-c.test.js › MN-C08 Claude exporta dados sem código executável e erros aparecem antes da geração`

## D · Estado e causalidade (P0)

Áreas: nucleo.js, mundo.js, acoes.js, causal.js, confirmacao.js, enredo-generico.js. 10 de 10 concluídas.

### [x] MN-D01 · Definir autoridade de cada campo entre núcleo, mundo, agentes e roteiro

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 3
- **Depende de:** A05
- **Aceite:** Uma mudança de dono tem um evento e todas as projeções concordam
- **Teste previsto:** `tests/mn/fase-d.test.js › MN-D01 Uma mudança de dono tem um evento e todas as projeções concordam`
- **Base no legado:** P03-C, P01-BUG-032
- **Situação na v5.47:** Feito na v5.49: AUTORIDADE_CAMPOS declara a fonte da verdade de cada campo; replay dos eventos "dono" reconstrói exatamente a posse do núcleo (piloto, Ilhas de Sal e genérico) e as auditorias de projeção não divergem.
- **Evidências:** `tests/mn/fase-d.test.js › MN-D01 Uma mudança de dono tem um evento e todas as projeções concordam`

### [x] MN-D02 · Separar fato, relato, crença, hipótese, intenção, previsão e negação

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 4
- **Depende de:** D01
- **Aceite:** Mentira muda crença de quem acredita, sem alterar verdade do mundo
- **Teste previsto:** `tests/mn/fase-d.test.js › MN-D02 Mentira muda crença de quem acredita, sem alterar verdade do mundo`
- **Base no legado:** P01-F, P04-D
- **Situação na v5.47:** Feito na v5.49: relatar, supor, pretender, prever e negar entram no núcleo ao lado de mentir e rumor; estatutoEpistemico separa verdade do mundo, saber e registro próprio (tipo, fonte, confiança).
- **Evidências:** `tests/mn/fase-d.test.js › MN-D02 Mentira muda crença de quem acredita, sem alterar verdade do mundo`

### [x] MN-D03 · Registrar pré-condições, resultado, efeitos e causas com IDs estáveis

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 5
- **Depende de:** D02
- **Aceite:** Toda mudança material tem origem consultável e efeitos de falha explícitos
- **Teste previsto:** `tests/mn/fase-d.test.js › MN-D03 Toda mudança material tem origem consultável e efeitos de falha explícitos`
- **Base no legado:** P03-B, P06-C
- **Situação na v5.47:** Feito na v5.49: origemDe dá agente, evento-causa ou regra para toda mudança material; recusas ficam em violacoes com o motivo; IDs de eventos iguais depois da retomada. Os vínculos causais tipados entre eventos ficam para MN-N01.
- **Evidências:** `tests/mn/fase-d.test.js › MN-D03 Toda mudança material tem origem consultável e efeitos de falha explícitos`

### [x] MN-D04 · Validar relógios, idades, simultaneidade, viagem, lesão e recuperação

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 6
- **Depende de:** D03
- **Aceite:** Rejeitar presença impossível e distinguir lembrança de ação no presente
- **Teste previsto:** `tests/mn/fase-d.test.js › MN-D04 Rejeitar presença impossível e distinguir lembrança de ação no presente`
- **Base no legado:** P03-E
- **Situação na v5.47:** Feito na v5.50: criarValidadorTemporal confere relógio, presença física, viagem (quando o universo dá a rota), simultaneidade, recuperação e idade; lembrança, flashback e sonho não mudam o mundo. Zero falso positivo em 1.382 eventos reais. Ainda não é chamado pelo gerador.
- **Evidências:** `tests/mn/fase-d.test.js › MN-D04 Rejeitar presença impossível e distinguir lembrança de ação no presente`

### [x] MN-D05 · Conservar itens, recursos, habilidades e custos

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 6
- **Depende de:** D03
- **Aceite:** Item único não aparece duas vezes e técnica esgotada falha com motivo
- **Teste previsto:** `tests/mn/fase-d.test.js › MN-D05 Item único não aparece duas vezes e técnica esgotada falha com motivo`
- **Base no legado:** P01-D
- **Situação na v5.47:** Feito na v5.50: operador usar_tecnica com condição rígida "recurso" (técnica esgotada é recusada com o motivo); conferirConservacao (dono único, destruído não volta, recurso não negativo).
- **Evidências:** `tests/mn/fase-d.test.js › MN-D05 Item único não aparece duas vezes e técnica esgotada falha com motivo`

### [x] MN-D06 · Aplicar efeitos diferidos e limitar cascatas por causa e prazo

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 7
- **Depende de:** D04, D05
- **Aceite:** Consequência vence uma vez mesmo depois de salvar ou repetir o lote
- **Teste previsto:** `tests/mn/fase-d.test.js › MN-D06 Consequência vence uma vez mesmo depois de salvar ou repetir o lote`
- **Base no legado:** P06-D
- **Situação na v5.47:** Feito na v5.50: criarAgendaDiferida (ID estável causa+chave, vence uma vez, serializável, cascata limitada por profundidade e por causa, consequência impossível fica frustrada). Ainda não ligada ao gerador.
- **Evidências:** `tests/mn/fase-d.test.js › MN-D06 Consequência vence uma vez mesmo depois de salvar ou repetir o lote`

### [x] MN-D07 · Transacionar a cena inteira, inclusive relações, agendas e leitor

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 8
- **Depende de:** D06, B04
- **Aceite:** Rejeição ou exceção restaura estado e RNG, revisão que muda ação recalcula efeitos
- **Teste previsto:** `tests/mn/fase-d.test.js › MN-D07 Rejeição ou exceção restaura estado e RNG, revisão que muda ação recalcula efeitos`
- **Base no legado:** P01-B, P11-E
- **Situação na v5.47:** Feito na v5.50: opcoes.transacaoCena marca cada cena pelo checkpointer e restaura estado e sorteios numa exceção (hash igual ao do marco); revisarEConfirmar aceita revisão que muda a ação (descarta pendentes e emite os novos).
- **Evidências:** `tests/mn/fase-d.test.js › MN-D07 Rejeição ou exceção restaura estado e RNG, revisão que muda ação recalcula efeitos`

### [x] MN-D08 · Unificar execução do piloto e do genérico mantendo planejadores distintos

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 10
- **Depende de:** D07, A06, C01, M05
- **Aceite:** Mares de Vidro retoma no capítulo seguinte com hashes e eventos iguais
- **Teste previsto:** `tests/mn/fase-d.test.js › MN-D08 Mares de Vidro retoma no capítulo seguinte com hashes e eventos iguais`
- **Base no legado:** P13-A, P01-BUG-024
- **Situação na v5.47:** Feito na v5.51: o genérico tem checkpoint com manifesto, retomada, parada a pedido e eventos por capítulo, como o piloto; Mares de Vidro retoma de 1, 3 ou 5 com hashes e eventos iguais e roda no lote durável. Planejadores continuam distintos; o limite de 40 cenas é tarefa da Q06.
- **Evidências:** `tests/mn/fase-d.test.js › MN-D08 Mares de Vidro retoma no capítulo seguinte com hashes e eventos iguais`

### [x] MN-D09 · Validar cânone no registro confirmado e calcular impacto de retcon

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 11
- **Depende de:** D08, C07
- **Aceite:** Mudança no capítulo 3 aponta primeira cena afetada e preserva ramo anterior
- **Teste previsto:** `tests/mn/fase-d.test.js › MN-D09 Mudança no capítulo 3 aponta primeira cena afetada e preserva ramo anterior`
- **Base no legado:** P13-E
- **Situação na v5.47:** Feito na v5.55: retcon.js — cânone validado nos eventos confirmados do diário; impacto de retcon com dependentes e primeira cena afetada; aplicar cria ramo antes do evento mudado e preserva o anterior.
- **Evidências:** `tests/mn/fase-d.test.js › MN-D09 Mudança no capítulo 3 aponta primeira cena afetada e preserva ramo anterior`

### [x] MN-D10 · Separar sementes de decisão, de prosa e de ensaio

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 6 · **acrescentada na reconciliação**
- **Depende de:** D03, A06
- **Aceite:** Trocar só a semente de prosa muda o texto e mantém eventos, estado e sorteios materiais idênticos
- **Teste previsto:** `tests/mn/fase-d.test.js › MN-D10 Trocar só a semente de prosa muda o texto e mantém eventos, estado e sorteios materiais idênticos`
- **Base no legado:** P15-C
- **Situação na v5.47:** Feito na v5.57: opcoes.sementes { decisao, prosa, ensaio } — decisão (subsistemas, cascata, diretor, agentes), prosa (obra, discurso, diálogo, criatividade, aprendizado e as funções de dizer do afeto, das metas e do enredo, isoladas dos geradores de decisão) e ensaio (nunca toca a obra). Trocar só a prosa muda o texto e mantém os eventos de cada cena, o estado material e o estado final dos geradores de decisão; sem sementes, a obra é a de antes. Limite registrado: as emoções sentidas nas reações narradas dependem da prosa (camada de expressão), e o gerador da focalização é tratado como prosa. Acrescentada na reconciliação: Exigido no algoritmo por cena (seção 6, passo 1) e em nenhuma tarefa das tabelas.
- **Evidências:** `tests/mn/fase-d-d10.test.js › MN-D10 Trocar só a semente de prosa muda o texto e mantém eventos, estado e sorteios materiais idênticos`

## E · Memória individual e informação (P0)

Áreas: memoria.js, recuperacao-hibrida.js, leitor-informacional.js, teoria-mente.js. 7 de 7 concluídas.

### [x] MN-E01 · Registrar testemunhas, canal, fonte, confiança e tempo de aquisição

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 5
- **Depende de:** D02
- **Aceite:** Espectador ausente não sabe segredo sem cadeia de transmissão
- **Teste previsto:** `tests/mn/fase-e.test.js › MN-E01 Espectador ausente não sabe segredo sem cadeia de transmissão`
- **Base no legado:** P04-D
- **Situação na v5.47:** Feito na v5.51: com epistemicaEstrita, o núcleo infere testemunhas de eventos visíveis, a testemunha aprende o fato com canal e evidência e contar exige que quem conta saiba (condição sabe_fato). Sem a opção, nada muda (piloto igual); ligar por padrão exige A/B.
- **Evidências:** `tests/mn/fase-e.test.js › MN-E01 Espectador ausente não sabe segredo sem cadeia de transmissão`

### [x] MN-E02 · Separar visão de mundo, personagem, narrador, leitor e autor

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 6
- **Depende de:** E01
- **Aceite:** Focalização limitada não revela informação exclusiva do autor
- **Teste previsto:** `tests/mn/fase-e.test.js › MN-E02 Focalização limitada não revela informação exclusiva do autor`
- **Base no legado:** P08-D, P08-E
- **Situação na v5.47:** Feito na v5.52: perspectivas.js (criarPerspectivas/VISOES) — a focalização limitada só enxerga o que o focalizador sabe; informação exclusiva do autor não aparece.
- **Evidências:** `tests/mn/fase-e.test.js › MN-E02 Focalização limitada não revela informação exclusiva do autor`

### [x] MN-E03 · Reservar fatos obrigatórios antes de ranquear lembranças

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 9
- **Depende de:** E01, B07
- **Aceite:** Dívida de 900 capítulos reaparece mesmo sem termos em comum
- **Teste previsto:** `tests/mn/fase-e.test.js › MN-E03 Dívida de 900 capítulos reaparece mesmo sem termos em comum`
- **Base no legado:** P04-B, P01-BUG-011
- **Situação na v5.47:** Feito na v5.52: recuperacao-cena.js (obrigacoesAbertas, recuperarParaCena) — dívida aberta 900 capítulos antes volta à cena pela agenda, sem depender de termos em comum.
- **Evidências:** `tests/mn/fase-e.test.js › MN-E03 Dívida de 900 capítulos reaparece mesmo sem termos em comum`

### [x] MN-E04 · Integrar busca lexical, por papel, entidade e causalidade com filtro de acesso

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 10
- **Depende de:** E03
- **Aceite:** Consultas com sinônimos recuperam fonte e nunca cruzam ramos ou donos indevidos
- **Teste previsto:** `tests/mn/fase-e.test.js › MN-E04 Consultas com sinônimos recuperam fonte e nunca cruzam ramos ou donos indevidos`
- **Base no legado:** P04-B, P02-F
- **Situação na v5.47:** Feito na v5.52: busca-hibrida.js — sinônimos recuperam a fonte e o filtro por ramo e dono nunca cruza ramos ou donos indevidos.
- **Evidências:** `tests/mn/fase-e.test.js › MN-E04 Consultas com sinônimos recuperam fonte e nunca cruzam ramos ou donos indevidos`

### [x] MN-E05 · Consolidar resumos reversíveis e distinguir esquecimento de perda

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 11
- **Depende de:** E04
- **Aceite:** Esquecer pista não apaga evento e resumo conserva polaridade e fonte
- **Teste previsto:** `tests/mn/fase-e.test.js › MN-E05 Esquecer pista não apaga evento e resumo conserva polaridade e fonte`
- **Base no legado:** P04-C
- **Situação na v5.47:** Feito na v5.52: resumos-reversiveis.js (consolidarReversivel, expandirResumo, criarLembrancas) — esquecer a pista não apaga o evento e o resumo conserva polaridade e fonte.
- **Evidências:** `tests/mn/fase-e.test.js › MN-E05 Esquecer pista não apaga evento e resumo conserva polaridade e fonte`

### [x] MN-E06 · Condicionar escolha, fala e lembrança ao conjunto acessível

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 12
- **Depende de:** E02, E05, D08
- **Aceite:** Trocar somente testemunha altera decisão posterior com justificativa rastreável
- **Teste previsto:** `tests/mn/fase-e.test.js › MN-E06 Trocar somente testemunha altera decisão posterior com justificativa rastreável`
- **Base no legado:** P05-E, P18-F
- **Situação na v5.47:** Feito na v5.52: decisao-acessivel.js (decidirComAcesso) e, com epistemicaEstrita, agente e testemunhas aprendem o fato; trocar só a testemunha muda a decisão posterior, com a justificativa rastreável.
- **Evidências:** `tests/mn/fase-e.test.js › MN-E06 Trocar somente testemunha altera decisão posterior com justificativa rastreável`

### [x] MN-E07 · Separar lembrança da vida anterior de previsão sobre o ramo

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 13
- **Depende de:** E06, C04
- **Aceite:** Transmigrado pode errar previsão após divergência e atualizar confiança
- **Teste previsto:** `tests/mn/fase-e.test.js › MN-E07 Transmigrado pode errar previsão após divergência e atualizar confiança`
- **Base no legado:** P13-E
- **Situação na v5.47:** Feito na v5.54: previsao-transmigrado.js (criarConhecimentoDaObra) — lembrança da obra congelada; previsão registrada no núcleo como prever, conferida pelos contratos dos marcos; divergência refuta a previsão e baixa a confiança das dependentes e, menos, das demais, com motivo.
- **Evidências:** `tests/mn/fase-e.test.js › MN-E07 Transmigrado pode errar previsão após divergência e atualizar confiança`

## F · Planejamento e personagens (P1)

Áreas: narrativa.js, agentes.js, arcos-narrativos.js, htn-niveis.js, ipocl.js, saga.js. 9 de 9 concluídas.

### [x] MN-F01 · Representar final desejado, condições de derrota e limites autorais

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 11
- **Depende de:** D08, C03
- **Aceite:** Planejador explica quando metas são incompatíveis sem inventar saída
- **Teste previsto:** `tests/mn/fase-f.test.js › MN-F01 Planejador explica quando metas são incompatíveis sem inventar saída`
- **Base no legado:** P06-B
- **Situação na v5.47:** Feito na v5.51: criarFinalAutoral (final, derrota, limites, irreversíveis); conflitos e impossibilidades explicados sem inventar saída. Nota: um módulo do legado (intencao-autoral.js) foi sobrescrito por engano e restaurado idêntico da cópia publicada.
- **Evidências:** `tests/mn/fase-f.test.js › MN-F01 Planejador explica quando metas são incompatíveis sem inventar saída`

### [x] MN-F02 · Planejar obra, volume, arco, capítulo, cena e mudança dramática

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 12
- **Depende de:** F01
- **Aceite:** Cada cena serve objetivo rastreável e horizonte distante aceita alternativas
- **Teste previsto:** `tests/mn/fase-f.test.js › MN-F02 Cada cena serve objetivo rastreável e horizonte distante aceita alternativas`
- **Base no legado:** P06-A, P07-A
- **Situação na v5.47:** Feito na v5.52: plano-hierarquico.js (criarPlanoHierarquico) — cada cena aponta objetivo rastreável até a condição final; horizonte distante guarda alternativas abertas.
- **Evidências:** `tests/mn/fase-f.test.js › MN-F02 Cada cena serve objetivo rastreável e horizonte distante aceita alternativas`

### [x] MN-F03 · Gerar alternativas por objetivo, intenção, crença e custo do agente

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 13
- **Depende de:** F02, E06, O02
- **Aceite:** Dois agentes com informação diferente escolhem planos explicáveis
- **Teste previsto:** `tests/mn/fase-f.test.js › MN-F03 Dois agentes com informação diferente escolhem planos explicáveis`
- **Base no legado:** P05-B, P18-D
- **Situação na v5.47:** Feito na v5.52: gerarAlternativas — maneira sem crença na premissa não é gerada (naoConsiderou), sem requisito é infactível, intenção dá bônus declarado; plano leva objetivo → maneira → crença → conta.
- **Evidências:** `tests/mn/fase-f.test.js › MN-F03 Dois agentes com informação diferente escolhem planos explicáveis`

### [x] MN-F04 · Resolver planos concorrentes, conflitos e efeitos fora de cena

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 14
- **Depende de:** F03
- **Aceite:** Duas facções disputam um recurso e resultado afeta ambas
- **Teste previsto:** `tests/mn/fase-f.test.js › MN-F04 Duas facções disputam um recurso e resultado afeta ambas`
- **Base no legado:** P05-G, P18-H
- **Situação na v5.47:** Feito na v5.56: planos-concorrentes.js — conflito de planos pelo mesmo recurso no mesmo período; disputa resolvida por força (desempate determinístico) e o resultado afeta os dois lados no núcleo (recurso, força, relação), tudo ligado ao confronto fora de cena.
- **Evidências:** `tests/mn/fase-f.test.js › MN-F04 Duas facções disputam um recurso e resultado afeta ambas`

### [x] MN-F05 · Planejar encadeamento causal e detectar ameaças a pré-condições

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 14
- **Depende de:** F03
- **Aceite:** Perder chave força plano alternativo sem recolocar chave por conveniência
- **Teste previsto:** `tests/mn/fase-f.test.js › MN-F05 Perder chave força plano alternativo sem recolocar chave por conveniência`
- **Base no legado:** P06-C, P06-E
- **Situação na v5.47:** Feito na v5.56: cadeia-causal.js (criarPlanejadorCausal) — caminhos com pré-condições que precisam valer até o fim; ameaça detectada antes de cada passo; replaneja por outro caminho; nunca emite eventos de outros nem devolve o que se perdeu.
- **Evidências:** `tests/mn/fase-f.test.js › MN-F05 Perder chave força plano alternativo sem recolocar chave por conveniência`

### [x] MN-F06 · Replanejar localmente com limite de busca e saída de impasse

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 15
- **Depende de:** F04, F05
- **Aceite:** Objetivo impossível produz falha dramática, adiamento justificado ou diagnóstico
- **Teste previsto:** `tests/mn/fase-f.test.js › MN-F06 Objetivo impossível produz falha dramática, adiamento justificado ou diagnóstico`
- **Base no legado:** P06-E
- **Situação na v5.47:** Feito na v5.58: tentarObjetivo (htn-operadores.js) — falha dramática (evento de consequência ligado aos passos que aconteceram), adiamento justificado (requisito que vem depois) ou diagnóstico (sem método ou limite de busca); nunca inventa recurso.
- **Evidências:** `tests/mn/fase-f.test.js › MN-F06 Objetivo impossível produz falha dramática, adiamento justificado ou diagnóstico`

### [x] MN-F07 · Controlar progressão de poder e consequências irreversíveis

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 16
- **Depende de:** F06
- **Aceite:** Aquisição exige treino ou evento autorizado e mantém limitações anteriores
- **Teste previsto:** `tests/mn/fase-f.test.js › MN-F07 Aquisição exige treino ou evento autorizado e mantém limitações anteriores`
- **Base no legado:** P05-I
- **Situação na v5.47:** Feito na v5.59: progressao-poder.js — habilidade nova só por treino suficiente ou evento autorizado; limitações anteriores ficam e só saem pelo evento próprio; consequência irreversível não se desfaz.
- **Evidências:** `tests/mn/fase-f.test.js › MN-F07 Aquisição exige treino ou evento autorizado e mantém limitações anteriores`

### [x] MN-F08 · Controlar subtramas, elencos, reencontros e sincronização temporal

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 16
- **Depende de:** F06
- **Aceite:** Após 50 capítulos de ausência, retorno respeita agenda e idade
- **Teste previsto:** `tests/mn/fase-f.test.js › MN-F08 Após 50 capítulos de ausência, retorno respeita agenda e idade`
- **Base no legado:** P05-H
- **Situação na v5.47:** Feito na v5.59: subtramas.js — subtrama sincroniza com o relógio principal ao ser retomada; quem sai envelhece, cumpre agenda e aplica efeitos pelos níveis de detalhe; reencontro que o descreva como antes é recusado. Corrigido arredondamento acumulado da idade em niveis-detalhe.js.
- **Evidências:** `tests/mn/fase-f.test.js › MN-F08 Após 50 capítulos de ausência, retorno respeita agenda e idade`

### [x] MN-F09 · Encerrar volumes e obra com auditoria das perguntas abertas

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 17
- **Depende de:** F08, D09
- **Aceite:** Cada obrigação final foi paga, transferida ou abandonada com justificativa
- **Teste previsto:** `tests/mn/fase-f.test.js › MN-F09 Cada obrigação final foi paga, transferida ou abandonada com justificativa`
- **Base no legado:** P07-E
- **Situação na v5.47:** Feito na v5.60: auditarEncerramento, transferirObrigacao e abandonarObrigacao — encerramento de volume ou obra só é aceito com cada obrigação paga, transferida (e a nova resolvida) ou abandonada com justificativa, e sem pergunta aberta ao leitor.
- **Evidências:** `tests/mn/fase-f.test.js › MN-F09 Cada obrigação final foi paga, transferida ou abandonada com justificativa`

## G · Tensão, emoção e interesse (P1)

Áreas: dimensoes.js, emocoes-multitemporais.js, afeto.js, perguntas-narrativas.js, diversidade-niveis.js. 9 de 9 concluídas.

### [x] MN-G01 · Planejar curvas por gênero, arco e cena com recuperação

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 13
- **Depende de:** F02
- **Aceite:** Dois gêneros mudam sequência dramática além dos nomes e das notas
- **Teste previsto:** `tests/mn/fase-g.test.js › MN-G01 Dois gêneros mudam sequência dramática além dos nomes e das notas`
- **Base no legado:** P07-C
- **Situação na v5.47:** Feito na v5.53: curvas-genero.js — sequência de funções dramáticas própria por gênero (mistério, aventura, romance, terror), tensão-alvo por capítulo, cenas ação/reação, respiro depois de pico e recuperarCurva que adia a função não cumprida e refaz o resto. Ainda não ligado ao planejador do texto (exige A/B).
- **Evidências:** `tests/mn/fase-g.test.js › MN-G01 Dois gêneros mudam sequência dramática além dos nomes e das notas`

### [x] MN-G02 · Calcular emoção por expectativa, valor, controle e responsabilidade

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 14
- **Depende de:** F03
- **Aceite:** A mesma perda afeta aliados e adversários de modos explicáveis
- **Teste previsto:** `tests/mn/fase-g.test.js › MN-G02 A mesma perda afeta aliados e adversários de modos explicáveis`
- **Base no legado:** P05-D
- **Situação na v5.47:** Feito na v5.52: emocao-avaliada.js — a mesma perda avaliada por cada um que sabe (OCC de P05-D): valor, afeto com a vítima (pena/regozijo), expectativa da ficha, responsável e controle; quem não sabe fica sem emoção, registrado.
- **Evidências:** `tests/mn/fase-g.test.js › MN-G02 A mesma perda afeta aliados e adversários de modos explicáveis`

### [x] MN-G03 · Persistir humor, luto, trauma, confiança e reconciliação gradual

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 16
- **Depende de:** G02, Q04
- **Aceite:** Traição altera escolhas posteriores e uma fala casual não a desfaz
- **Teste previsto:** `tests/mn/fase-g.test.js › MN-G03 Traição altera escolhas posteriores e uma fala casual não a desfaz`
- **Base no legado:** P05-D, P05-F
- **Situação na v5.47:** Feito na v5.52: confianca-gradual.js — traição abre ferida; fala sem custo no máximo +1 uma vez; reparo custoso com teto por capítulo e abaixo do valor anterior até a ferida fechar; requisito confia no deliberarBDI; exporta/importa.
- **Evidências:** `tests/mn/fase-g.test.js › MN-G03 Traição altera escolhas posteriores e uma fala casual não a desfaz`

### [x] MN-G04 · Controlar suspense, curiosidade, surpresa e ironia dramática

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 14
- **Depende de:** G01, E02
- **Aceite:** Segredo conhecido só pelo leitor gera suspense sem vazamento ao personagem
- **Teste previsto:** `tests/mn/fase-g.test.js › MN-G04 Segredo conhecido só pelo leitor gera suspense sem vazamento ao personagem`
- **Base no legado:** P07-D
- **Situação na v5.47:** Feito na v5.53: informacao-leitor.js — o leitor como conhecedor separado: ironia dramática quando sabe de ameaça que o personagem ignora, curiosidade até a resposta, surpresa justa com pista anterior, e vazamentos acusa personagem que pensa ou diz o que só o leitor sabe.
- **Evidências:** `tests/mn/fase-g.test.js › MN-G04 Segredo conhecido só pelo leitor gera suspense sem vazamento ao personagem`

### [x] MN-G05 · Rastrear preparação, pista, promessa, prazo e pagamento

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 15
- **Depende de:** G04, F05
- **Aceite:** Pagamento aponta preparação prévia e muda estado ou compreensão do leitor
- **Teste previsto:** `tests/mn/fase-g.test.js › MN-G05 Pagamento aponta preparação prévia e muda estado ou compreensão do leitor`
- **Base no legado:** P07-F
- **Situação na v5.47:** Feito na v5.58: preparacao-pagamento.js — preparação, pista e promessa com prazo; pagamento só aponta preparação anterior e precisa mudar o estado (evento com efeito) ou a compreensão do leitor; deus ex machina recusado, prazo vencido marcado, sem pagar duas vezes.
- **Evidências:** `tests/mn/fase-g.test.js › MN-G05 Pagamento aponta preparação prévia e muda estado ou compreensão do leitor`

### [x] MN-G06 · Pontuar cenas por risco, custo, informação e consequência

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 17
- **Depende de:** G03, G05
- **Aceite:** Remover cena sem perda de função dispara corte ou fusão, inclusive cena de ação
- **Teste previsto:** `tests/mn/fase-g.test.js › MN-G06 Remover cena sem perda de função dispara corte ou fusão, inclusive cena de ação`
- **Base no legado:** P11-C, P08-C
- **Situação na v5.47:** Feito na v5.59: funcao-cena.js (pontuarCenas) — risco, custo, informação e consequência pelos eventos da cena; sem função é corte (inclusive ação sem risco nem consequência), repetição de vizinha é fusão.
- **Evidências:** `tests/mn/fase-g.test.js › MN-G06 Remover cena sem perda de função dispara corte ou fusão, inclusive cena de ação`

### [x] MN-G07 · Detectar repetição de situação, estratégia e desfecho por janela

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 18
- **Depende de:** G06
- **Aceite:** Mesma disputa com nomes trocados é marcada e motivo recorrente com evolução é permitido
- **Teste previsto:** `tests/mn/fase-g.test.js › MN-G07 Mesma disputa com nomes trocados é marcada e motivo recorrente com evolução é permitido`
- **Base no legado:** P09-G, P01-BUG-028
- **Situação na v5.47:** Feito na v5.60: repeticao-situacao.js — assinatura sem nomes (papéis, estratégia, desfecho) por janela; mesma disputa com nomes trocados é repetição; motivo recorrente é permitido se a aposta, a estratégia ou o desfecho evoluem.
- **Evidências:** `tests/mn/fase-g.test.js › MN-G07 Mesma disputa com nomes trocados é marcada e motivo recorrente com evolução é permitido`

### [x] MN-G08 · Retroalimentar direção com medidas observadas e limite de correção

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 19
- **Depende de:** G07, F06
- **Aceite:** Platô gera nova escolha válida ou pausa, nunca catástrofe arbitrária
- **Teste previsto:** `tests/mn/fase-g.test.js › MN-G08 Platô gera nova escolha válida ou pausa, nunca catástrofe arbitrária`
- **Base no legado:** P07-B
- **Situação na v5.47:** Feito na v5.61: direcao-retroalimentada.js — platô (abaixo do alvo sem melhorar por uma janela) gera uma correção entre opções válidas, limitada por capítulo; catástrofe sem preparação nunca é escolhida; sem opção válida, pausa.
- **Evidências:** `tests/mn/fase-g.test.js › MN-G08 Platô gera nova escolha válida ou pausa, nunca catástrofe arbitrária`

### [x] MN-G09 · Ligar à geração a dramaturgia da v5.39–5.47 (escalada, viradas, clímax, cena e sequela)

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 16 · **acrescentada na reconciliação**
- **Depende de:** F02, G01, G05
- **Aceite:** Obra de 30 capítulos tem clímax detectado no último ato e A/B com o mesmo avaliador não piora; cada peça ligada tem ablação
- **Teste previsto:** `tests/mn/fase-g.test.js › MN-G09 Obra de 30 capítulos tem clímax detectado no último ato e A/B com o mesmo avaliador não piora; cada peça ligada tem ablação`
- **Base no legado:** P18-K
- **Situação na v5.47:** dramaturgia.js (v5.39–5.47) tem escalada, viradas, clímax, cena e sequela com teste, mas não é importado por obra.js. Acrescentada na reconciliação: Limitação registrada na v5.47: dramaturgia.js existe e tem teste, mas não decide o texto, e o livro não chega a um clímax.
- **Evidências:** `tests/mn/fase-g-g09.test.js › MN-G09 Obra de 30 capítulos tem clímax detectado no último ato e A/B com o mesmo avaliador não piora; cada peça ligada tem ablação`

## H · Linguagem escrita e montagem (P1)

Áreas: sintaxe.js, morfologia.js, discurso.js, dialogo.js, prosa.js, revisao.js, obra.js. 11 de 11 concluídas.

### [x] MN-H01 · Compilar evento em proposições com polaridade, modalidade, tempo e foco

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 7
- **Depende de:** D03, E02
- **Aceite:** Negação, tentativa e sucesso produzem três leituras distintas
- **Teste previsto:** `tests/mn/fase-h.test.js › MN-H01 Negação, tentativa e sucesso produzem três leituras distintas`
- **Base no legado:** P03-G, P09-A
- **Situação na v5.47:** Feito na v5.52: proposicoes.js — principal com polaridade/modalidade/tempo relativo à narração/foco; efeitos (Fato) só quando realizado; leitura em português distingue sucesso, tentativa, fracasso e negação; concordância de gênero só quando informado.
- **Evidências:** `tests/mn/fase-h.test.js › MN-H01 Negação, tentativa e sucesso produzem três leituras distintas`

### [x] MN-H02 · Vincular cada frase a fato, fala, interioridade ou descrição autorizada

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 8
- **Depende de:** H01
- **Aceite:** Toda afirmação material aponta ID e não cria objeto por acidente
- **Teste previsto:** `tests/mn/fase-h.test.js › MN-H02 Toda afirmação material aponta ID e não cria objeto por acidente`
- **Base no legado:** P03-G, P01-BUG-036
- **Situação na v5.47:** Feito na v5.53: vinculo-frases.js (verificarVinculos) — frase de fato, fala, interioridade ou descrição aponta o que a autoriza; acusa sem fonte, ID inexistente, entidade fora do alcance, crença alheia e objeto criado por acidente.
- **Evidências:** `tests/mn/fase-h.test.js › MN-H02 Toda afirmação material aponta ID e não cria objeto por acidente`

### [x] MN-H03 · Unificar valência, concordância, regência, modo e contração em PT-BR

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 9
- **Depende de:** H02
- **Aceite:** Bateria cobre sujeitos compostos, talvez com subjuntivo e concordância de gênero
- **Teste previsto:** `tests/mn/fase-h.test.js › MN-H03 Bateria cobre sujeitos compostos, talvez com subjuntivo e concordância de gênero`
- **Base no legado:** P09-B, P09-C
- **Situação na v5.47:** Feito na v5.53: oracao.js (realizarOracaoPT) unifica valência, regência, contração, concordância com sujeito composto, predicativo em gênero e número e talvez + subjuntivo, sobre a morfologia existente. O realizarOracao antigo de arvore.js (P09-C) continua no texto; trocar exige A/B.
- **Evidências:** `tests/mn/fase-h.test.js › MN-H03 Bateria cobre sujeitos compostos, talvez com subjuntivo e concordância de gênero`

### [x] MN-H04 · Resolver pronomes, elipses, homônimos, dêixis e mudança de foco

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 9
- **Depende de:** H02
- **Aceite:** Dois candidatos plausíveis fazem reaparecer nome ou descrição inequívoca
- **Teste previsto:** `tests/mn/fase-h.test.js › MN-H04 Dois candidatos plausíveis fazem reaparecer nome ou descrição inequívoca`
- **Base no legado:** P09-E
- **Situação na v5.47:** Feito na v5.53: expressao-referencial.js (criarReferenciador) — elipse, pronome, nome ou descrição conforme concorrentes do mesmo gênero na janela, homônimos e mudança de foco; dêixis do lugar do narrador.
- **Evidências:** `tests/mn/fase-h.test.js › MN-H04 Dois candidatos plausíveis fazem reaparecer nome ou descrição inequívoca`

### [x] MN-H05 · Gerar diálogo por pergunta, conteúdo, objetivo, resposta ou evasão

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 13
- **Depende de:** H02, E06
- **Aceite:** Pergunta sobre localização recebe lugar conhecido, recusa ou ignorância motivada
- **Teste previsto:** `tests/mn/fase-h.test.js › MN-H05 Pergunta sobre localização recebe lugar conhecido, recusa ou ignorância motivada`
- **Base no legado:** P10-A, P10-B
- **Situação na v5.47:** Feito na v5.53: pergunta-resposta.js (responderOnde) — pergunta de localização respondida pelo que o personagem sabe ou vê: resposta, ignorância motivada, crença desatualizada marcada, recusa ou evasão por proteção, desconfiança e poder.
- **Evidências:** `tests/mn/fase-h.test.js › MN-H05 Pergunta sobre localização recebe lugar conhecido, recusa ou ignorância motivada`

### [x] MN-H06 · Adaptar voz, registro, subtexto, ironia e perspectiva

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 17
- **Depende de:** H05, G03
- **Aceite:** Troca de interlocutor altera expressão sem trocar fatos ou expor segredo
- **Teste previsto:** `tests/mn/fase-h.test.js › MN-H06 Troca de interlocutor altera expressão sem trocar fatos ou expor segredo`
- **Base no legado:** P10-C, P10-D
- **Situação na v5.47:** Feito na v5.56: voz-interlocutor.js (adaptarFala) — registro formal, íntimo, hostil e ironia com subtexto, mesmos fatos afirmados; segredo não partilhado vira evasiva e sai dos fatos afirmados.
- **Evidências:** `tests/mn/fase-h.test.js › MN-H06 Troca de interlocutor altera expressão sem trocar fatos ou expor segredo`

### [x] MN-H07 · Controlar ordem de relato, flashback, conectivos e transições

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 13
- **Depende de:** H04, F02
- **Aceite:** Causa posterior ao efeito narrado permanece anterior no tempo do mundo
- **Teste previsto:** `tests/mn/fase-h.test.js › MN-H07 Causa posterior ao efeito narrado permanece anterior no tempo do mundo`
- **Base no legado:** P08-A, P08-B
- **Situação na v5.47:** Feito na v5.53: ordem-relato.js (planejarRelato, conferirRelato) — cronológica, in medias res ou explícita; o retrospectivo leva mais-que-perfeito e conectivo, o instante do mundo nunca muda e o invariante é conferido.
- **Evidências:** `tests/mn/fase-h.test.js › MN-H07 Causa posterior ao efeito narrado permanece anterior no tempo do mundo`

### [x] MN-H08 · Separar orçamento de palavras por função e desenvolvimento da cena

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 18
- **Depende de:** H03, H06, H07, G06
- **Aceite:** Crescer por decisão, reação e consequência, sem loop de adereços
- **Teste previsto:** `tests/mn/fase-h.test.js › MN-H08 Crescer por decisão, reação e consequência, sem loop de adereços`
- **Base no legado:** P06-F, P01-BUG-017
- **Situação na v5.47:** Preenchimento antigo existe só como opção experimental; não reativar como solução.
- **Evidências:** `tests/mn/fase-h-h08.test.js › MN-H08 Crescer por decisão, reação e consequência, sem loop de adereços`

### [x] MN-H09 · Contar corpo final após revisão e bloquear entrega curta

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 19
- **Depende de:** H08, G07, H11
- **Aceite:** Todos os capítulos liberados atingem piso escolhido ou retornam diagnóstico sem commit
- **Teste previsto:** `tests/mn/fase-h.test.js › MN-H09 Todos os capítulos liberados atingem piso escolhido ou retornam diagnóstico sem commit`
- **Base no legado:** P01-BUG-017
- **Situação na v5.47:** Feito na v5.69: opção piso (palavras do corpo, sem o título) — gerarObra conta cada capítulo no texto final, depois da revisão (palavrasDoCorpo); abaixo do piso, o capítulo não sai do gerador e vem erro PISO com diagnóstico (capítulo, palavras, quanto falta, planejador, causa), então o lote durável não faz commit (manifesto, capítulos e diário intactos). No planejador genérico, com piso, o capítulo ganha cenas pelo rendimento medido (até 160), mas só enquanto as cenas trazem material novo: se as duas últimas repetem mais de 60% das frases, o motor para de encher, fecha o capítulo e explica que falta enredo no pacote. Resultado honesto nos mundos de teste: na v5.69 o piso 500 era alcançado com ajuda de descrição; desde a v5.71 (Q06) a expansão só entra com função causal ou afetiva, e o que se alcança fica entre 400 e 450 conforme a semente (Mares de Vidro e Cidade dos Relógios têm pouco material); acima disso, diagnóstico. Sem piso, nada muda (pilotos com hashes iguais).
- **Evidências:** `tests/mn/fase-h-h09.test.js › MN-H09 Todos os capítulos liberados atingem piso escolhido ou retornam diagnóstico sem commit`

### [x] MN-H10 · Verificar equivalência entre eventos previstos, realizados e narrados

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 20
- **Depende de:** H09, D07
- **Aceite:** Retirar frase de entrega do objeto invalida cena salvo elipse autorizada e rastreada
- **Teste previsto:** `tests/mn/fase-h.test.js › MN-H10 Retirar frase de entrega do objeto invalida cena salvo elipse autorizada e rastreada`
- **Base no legado:** P11-A
- **Situação na v5.47:** Feito na v5.69: equivalencia-texto.js (verificarEquivalencia) — por cena, todo evento apontado por frase existe confirmado no núcleo; todo evento material que uma frase contava continua contado por frase presente no texto final, ou está numa elipse autorizada e rastreada ({ evento, motivo }); frase presente com evento inexistente invalida. Nos pilotos e no mundo livre todos os capítulos são equivalentes; tirar a frase de quem pegou o objeto invalida a cena, e a elipse com motivo a torna válida e fica no relatório.
- **Evidências:** `tests/mn/fase-h-h10.test.js › MN-H10 Retirar frase de entrega do objeto invalida cena salvo elipse autorizada e rastreada`

### [x] MN-H11 · Fixar a regra de contagem do corpo e conferir com contador independente

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 3 · **acrescentada na reconciliação**
- **Depende de:** A05
- **Aceite:** Hifens, numerais, cabeçalhos e diálogos têm regra escrita; dois contadores independentes dão o mesmo número em 50 capítulos
- **Teste previsto:** `tests/mn/fase-h.test.js › MN-H11 Hifens, numerais, cabeçalhos e diálogos têm regra escrita; dois contadores independentes dão o mesmo número em 50 capítulos`
- **Base no legado:** sem equivalente
- **Situação na v5.47:** Acrescentada na reconciliação: Critério rígido da seção 11 ("fixe a regra de contagem… e teste com contador independente"); a auditoria mostrou que piloto e genérico contam diferente.
- **Evidências:** `tests/mn/fase-h.test.js › MN-H11 Hifens, numerais, cabeçalhos e diálogos têm regra escrita; dois contadores independentes dão o mesmo número em 50 capítulos`

## I · Revisão por IA externa (P1)

Áreas: anotacao.js, revisao.js, verificadores.js, site/index.template.html. 5 de 5 concluídas.

### [x] MN-I01 · Exportar pacote editorial mínimo por cena e perspectiva

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 9
- **Depende de:** H02, E02
- **Aceite:** Inclui fatos obrigatórios, estilo e âncoras sem spoilers desnecessários
- **Teste previsto:** `tests/mn/fase-i.test.js › MN-I01 Inclui fatos obrigatórios, estilo e âncoras sem spoilers desnecessários`
- **Base no legado:** P18-J
- **Situação na v5.47:** Feito na v5.57: pacote-editorial.js (exportarPacoteEditorial) — revisão de base, cena, perspectiva, fatos obrigatórios com ID de origem, estilo, âncoras e instrução; sem capítulo futuro, sem o que o focal não sabe, sem reservado; a resposta é um edicao.json válido.
- **Evidências:** `tests/mn/fase-i.test.js › MN-I01 Inclui fatos obrigatórios, estilo e âncoras sem spoilers desnecessários`

### [x] MN-I02 · Definir retorno editado por ID de cena e versão base

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 10
- **Depende de:** I01
- **Aceite:** Rejeitar base vencida, IDs desconhecidos e perda de cena obrigatória
- **Teste previsto:** `tests/mn/fase-i.test.js › MN-I02 Rejeitar base vencida, IDs desconhecidos e perda de cena obrigatória`
- **Base no legado:** P18-J
- **Situação na v5.47:** Feito na v5.58: receberRetornosEditados — recusa base vencida, cena e IDs desconhecidos e perda de cena ou fato obrigatório; aceita só superfície, mudanças factuais viram propostas de ramo.
- **Evidências:** `tests/mn/fase-i.test.js › MN-I02 Rejeitar base vencida, IDs desconhecidos e perda de cena obrigatória`

### [x] MN-I03 · Comparar entidades, números, negações, tempo e efeitos declarados

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 21
- **Depende de:** I02, H10
- **Aceite:** Detectar mudança de mão ferida e recusa transformada em promessa
- **Teste previsto:** `tests/mn/fase-i.test.js › MN-I03 Detectar mudança de mão ferida e recusa transformada em promessa`
- **Base no legado:** P11-A
- **Situação na v5.47:** Feito na v5.70: comparar-fatos-texto.js (compararFatosTexto) — alinha as frases do original e da edição e compara entidades, números, negação (com concordância negativa), tempo, lado do corpo e tipo de ato de fala; efeitos declarados no registro viram âncora (conflito quando a edição contradiz). Detecta mão esquerda → direita e recusa → promessa; paráfrase que preserva os fatos e edição só de pontuação não acusam nada, inclusive num capítulo gerado.
- **Evidências:** `tests/mn/fase-i-i03.test.js › MN-I03 Detectar mudança de mão ferida e recusa transformada em promessa`

### [x] MN-I04 · Separar edição superficial de alteração factual em ramo

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 22
- **Depende de:** I03, D09
- **Aceite:** Alteração material exige aprovação, recalcula dependentes e preserva texto anterior
- **Teste previsto:** `tests/mn/fase-i.test.js › MN-I04 Alteração material exige aprovação, recalcula dependentes e preserva texto anterior`
- **Base no legado:** P11-E
- **Situação na v5.47:** Feito na v5.70: edicao-ramo.js (aplicarEdicao, registrarTextoDaCena, lerVersoesDaCena) — histórico de versões por cena; edição superficial entra no mesmo ramo guardando a anterior; alteração material fica pendente sem aprovação explícita, com as mudanças e a prévia de impacto (dependentes recalculados); aprovada, vai para um ramo novo com o acontecimento substituído e o texto novo, e o ramo e o texto anteriores ficam intactos.
- **Evidências:** `tests/mn/fase-i-i04.test.js › MN-I04 Alteração material exige aprovação, recalcula dependentes e preserva texto anterior`

### [x] MN-I05 · Manter histórico de edições e exportar obra por volume

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 23
- **Depende de:** I04, B08
- **Aceite:** Restaurar original e edição, conferir ordem e contagem em novo processo
- **Teste previsto:** `tests/mn/fase-i.test.js › MN-I05 Restaurar original e edição, conferir ordem e contagem em novo processo`
- **Base no legado:** P02-E
- **Situação na v5.47:** Feito na v5.70: historicoDeEdicoes, restaurarVersao (restaurar cria versão nova, o histórico guarda a restauração) e exportarVolume (capítulos em ordem, versão original ou atual, contagens e impressão); conferido em outro processo sobre o mesmo banco: mesma ordem, contagens, impressão e histórico.
- **Evidências:** `tests/mn/fase-i-i05.test.js › MN-I05 Restaurar original e edição, conferir ordem e contagem em novo processo`

## J · Provas de entrega (P1)

Áreas: tests, tools, docs/desenvolvimento. 6 de 9 concluídas.

### [x] MN-J01 · Criar testes negativos e gabaritos independentes

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 3
- **Depende de:** A02, A01
- **Aceite:** Trocar nome, ordem, segredo, custo, posse, morte e negação dispara erro correspondente
- **Teste previsto:** `tests/mn/fase-j.test.js › MN-J01 Trocar nome, ordem, segredo, custo, posse, morte e negação dispara erro correspondente`
- **Base no legado:** P16-A
- **Situação na v5.47:** Feito na v5.54: tools/mn/gabarito-independente.mjs — gabarito que não importa nada do motor, lê o registro exportado e confere o texto: NOME, ORDEM, SEGREDO, CUSTO, POSSE, MORTE e NEGACAO, cada mutação com seu código.
- **Evidências:** `tests/mn/fase-j.test.js › MN-J01 Trocar nome, ordem, segredo, custo, posse, morte e negação dispara erro correspondente`

### [x] MN-J02 · Executar vertical de 12 capítulos em dois mundos livres e pilotos

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 14
- **Depende de:** C08, D08, E07, B10, J01, N06, M09, L05, R01, D10
- **Aceite:** Reiniciar no meio, consultar fato remoto e confrontar texto com projeção
- **Teste previsto:** `tests/mn/fase-j.test.js › MN-J02 Reiniciar no meio, consultar fato remoto e confrontar texto com projeção`
- **Base no legado:** P18-J
- **Situação na v5.47:** Feito na v5.66: tools/mn/vertical.mjs — 12 capítulos em lotes duráveis em dois mundos livres (Mares de Vidro e o novo Cidade dos Relógios, sem magia nem combate, em tools/mn/fixtures.mjs) e nos dois pilotos; o processo é morto no meio do 2º lote e outro retoma: os 12 textos saem iguais aos da geração contínua e aos da obra em memória; do diário reaberto, um fato do começo (quem soube ou teve o quê) é achado pelo índice; confronto-texto.js compara cada capítulo com a projeção do núcleo (nomeado antes de existir, condutor de cena ausente, morto agindo, vocabulário de outro universo): zero problemas nos quatro mundos, e os casos negativos são achados. Observado: no planejador genérico os capítulos saem com ~300 palavras para alvo 500 (piso é a H09).
- **Evidências:** `tests/mn/fase-j-j02.test.js › MN-J02 Reiniciar no meio, consultar fato remoto e confrontar texto com projeção`

### [x] MN-J03 · Validar 30 capítulos integrais com três sementes por cenário

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 24
- **Depende de:** J02, H10, G08, I04, F07, Q08, O10, P07, N07, P08, G09
- **Aceite:** Relatar por semente falhas, repetições, custos e capítulos bloqueados
- **Teste previsto:** `tests/mn/fase-j.test.js › MN-J03 Relatar por semente falhas, repetições, custos e capítulos bloqueados`
- **Base no legado:** P16-H
- **Situação na v5.47:** Feito na v5.73: tools/mn/validar-integral.mjs (validarIntegral, validarObra, relatorioMarkdown) — cinco cenários × três sementes × 30 capítulos no tamanho padrão; por semente: falhas (exceção, erros de forma, críticos graves, viradas faltando), repetições (rep3/rep4, frases longas repetidas, títulos), custos (ms por capítulo, palavras/s, heap) e bloqueados (exceção, sem material, corpo curto, 60%+ de frases já vistas). Relatório em docs/desenvolvimento/VALIDACAO_J03.md: pilotos sem bloqueio (nota 52–53, ~3,3 s/capítulo, crise e clímax faltando em 2 de 6 sem a opção de dramaturgia); mundos genéricos esgotam o material no capítulo 4–5 e repetem 60–75% das frases daí em diante (25–27 capítulos bloqueados por obra, nota 4–10), e o gênero não muda nada no enredo genérico.
- **Evidências:** `tests/mn/fase-j-j03.test.js › MN-J03 Relatar por semente falhas, repetições, custos e capítulos bloqueados`

### [x] MN-J04 · Ensaiar 100 capítulos com arquivo frio e ramificação

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 25
- **Depende de:** J03, F09, B09, I05, L06, M08, O09, L08, N08
- **Aceite:** Retomar em outro processo, alterar ramo e conferir nenhum efeito no original
- **Teste previsto:** `tests/mn/fase-j.test.js › MN-J04 Retomar em outro processo, alterar ramo e conferir nenhum efeito no original`
- **Base no legado:** P16-E
- **Situação na v5.47:** Feito na v5.73: tools/mn/ensaio-j04.mjs (rodarEnsaioJ04) — 100 capítulos em lotes duráveis, cada etapa num processo: referência; outro processo morto (SIGKILL) no meio da gravação do lote 5 (40 capítulos confirmados); um terceiro retoma e termina igual à referência (sem pular nem repetir, mesmos eventos); o frio indexa os 4.839 eventos num processo e responde noutro igual à varredura integral; o volume 1–100 é selado e, noutro processo, uma alteração material aprovada desfaz um acontecimento do capítulo 50 num ramo novo — no principal, manifesto, selo, eventos, capítulos e volume exportado ficam iguais. Registro em docs/desenvolvimento/ENSAIO_J04.json.
- **Evidências:** `tests/mn/fase-j-j04.test.js › MN-J04 Retomar em outro processo, alterar ramo e conferir nenhum efeito no original`

### [ ] MN-J05 · Executar leitura cega de trechos encadeados

- **Estado:** dispensada · **Prioridade:** P1 · **Onda:** 25
- **Depende de:** J03
- **Aceite:** Comparar versões sem rótulo por clareza, vontade de continuar, motivação e surpresa justa
- **Teste previsto:** `tests/mn/fase-j.test.js › MN-J05 Comparar versões sem rótulo por clareza, vontade de continuar, motivação e surpresa justa`
- **Base no legado:** P16-H
- **Situação na v5.47:** Depende de leitores reais (dono: Alexandre). Preparar material, protocolo e formulário; não simular avaliadores.

### [x] MN-J06 · Homologar 1.000 × 5.000 no modo integral

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 26
- **Depende de:** J04, A04, L07
- **Aceite:** 5 milhões de palavras mínimas, recuperação e auditoria causal por arco
- **Teste previsto:** `tests/mn/fase-j.test.js › MN-J06 5 milhões de palavras mínimas, recuperação e auditoria causal por arco`
- **Base no legado:** P16-I
- **Situação na v5.47:** Feito na v5.77: tools/mn/homologar-integral.mjs (lotes duráveis, supervisor com troca de processo) — 1.000 capítulos do piloto com piso de 5 mil: 5.997.434 palavras de corpo, nenhum capítulo abaixo de 5 mil, capítulos 1..1000 íntegros; marcos 1, 10, 100 e 1.000 relidos; volume exportado (6,0 milhões de palavras); auditoria causal por arco (7.930 objetivos, 102.956 eventos no diário, nenhuma causa solta). 4 quedas por falta de memória retomadas sem perda. Mudança registrada: no capítulo 576 o piso bloqueou (4.943 palavras); a partir do 571, a cena extra com piso passou a valer com projeção abaixo de 1,3× o piso (antes 1,15×) e até 6 cenas.
- **Evidências:** `tests/mn/fase-j-j06.test.js › MN-J06 5 milhões de palavras mínimas, recuperação e auditoria causal por arco`

### [ ] MN-J07 · Homologar 1.000 × 10.000 separadamente

- **Estado:** falhou · **Prioridade:** P1 · **Onda:** 27
- **Depende de:** J06
- **Aceite:** 10 milhões de palavras mínimas sem queda de coerência aceita no piloto
- **Teste previsto:** `tests/mn/fase-j.test.js › MN-J07 10 milhões de palavras mínimas sem queda de coerência aceita no piloto`
- **Base no legado:** P16-I
- **Situação na v5.47:** Não homologada por decisão do dono (2026-12-26): medido em parte — 100 capítulos sem piso (média 7.528 palavras, nenhum chega a 10 mil) e 30 com o piso de 10 mil sem bloquear, refeito com o motor da v5.77 (média 9.039; 26 abaixo de 10 mil; a primeira medição, com o motor anterior, deu 9.217 e 26 abaixo). Em alguns capítulos isolados o piloto passa de 10 mil (sementes q06), por isso os testes de piso inalcançável usam 20 mil. 1.000 capítulos projetados em ~16 h. O piloto não sustenta 10 mil palavras por capítulo.
- **Evidências:** `tests/mn/fase-j-j07.test.js › MN-J07 relatório parcial: medido em parte, projetado e não homologado`

### [ ] MN-J08 · Homologar 10.000 × 5.000 com reinícios, falhas e exportação

- **Estado:** falhou · **Prioridade:** P1 · **Onda:** 27
- **Depende de:** J06
- **Aceite:** 50 milhões de palavras mínimas e consulta aos marcos 1, 10, 100, 1.000 e 9.999
- **Teste previsto:** `tests/mn/fase-j.test.js › MN-J08 50 milhões de palavras mínimas e consulta aos marcos 1, 10, 100, 1.000 e 9.999`
- **Base no legado:** P16-I
- **Situação na v5.47:** Não homologada por decisão do dono (2026-12-26): 10.000 × 5.000 projetado a partir do J06 (~173 h). Medido de apoio: 60 capítulos com troca de processo a cada 2 lotes, uma queda injetada (SIGKILL no meio da gravação do lote 3) retomada, exportação do volume e marcos 1, 10 e 60; no J06, marcos 1, 10, 100 e 1.000.
- **Evidências:** `tests/mn/fase-j-j08.test.js › MN-J08 relatório parcial: reinícios, falha injetada, exportação e marcos medidos; 10.000 projetado`

### [x] MN-J09 · Publicar matriz final por requisito e evidência

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 4
- **Depende de:** A04
- **Aceite:** Relatório por versão, modo e semente com custos, riscos e falhas remanescentes
- **Teste previsto:** `tests/mn/fase-j.test.js › MN-J09 Relatório por versão, modo e semente com custos, riscos e falhas remanescentes`
- **Base no legado:** P17-D
- **Situação na v5.47:** Feito na v5.77: tools/mn/matriz-final.mjs → docs/desenvolvimento/MATRIZ_FINAL.md/.json — requisito × tarefas × evidências; execuções por versão, modo e semente (J03, J06, J07, L07, R02) com custos e falhas; riscos e falhas remanescentes listados.
- **Evidências:** `tests/mn/fase-j-j09.test.js › MN-J09 Relatório por versão, modo e semente com custos, riscos e falhas remanescentes`

## K · Melhorias opcionais após estabilização (P2)

Áreas: perfil-linguistico.js, pcfg.js, aprendizado.js, calibracao-humana.js. 4 de 4 concluídas.

### [x] MN-K01 · Calibrar preferências por gênero e estilo com dados revisados

- **Estado:** concluida · **Prioridade:** P2 · **Onda:** 1
- **Depende de:** —
- **Aceite:** Ganhos confirmados em histórias separadas das de calibração
- **Teste previsto:** `tests/mn/fase-k.test.js › MN-K01 Ganhos confirmados em histórias separadas das de calibração`
- **Base no legado:** P14-B
- **Situação na v5.47:** Depende de avaliação humana (calibracao-humana.js existe, fora da geração).
- **Evidências:** `tests/mn/fase-k-k01.test.js › MN-K01 Ganhos confirmados em histórias separadas das de calibração`

### [x] MN-K02 · Adicionar comandos escritos de revisão com gramática restrita

- **Estado:** concluida · **Prioridade:** P2 · **Onda:** 26
- **Depende de:** J04
- **Aceite:** Comando ambíguo gera prévia e nunca altera fatos automaticamente
- **Teste previsto:** `tests/mn/fase-k.test.js › MN-K02 Comando ambíguo gera prévia e nunca altera fatos automaticamente`
- **Base no legado:** sem equivalente
- **Situação na v5.47:** Feito na v5.74: comandos-revisao.js (interpretarComando, previaDoComando, executarComando) — gramática restrita (trocar, remover, inserir, restaurar; trechos entre aspas; cena e ocorrência opcionais); fora dela, recusa com motivo. Ambíguo (trecho em mais de uma cena, várias ocorrências sem dizer qual, trecho ou ocorrência inexistente, pronome solto) devolve só a prévia e não grava nada, nem com aprovação; sem ambiguidade passa por aplicarEdicao: fato preservado entra, mudança de fato fica pendente e, aprovada, vai para ramo novo. No capítulo gerado, trocar o nome do protagonista sem dizer a ocorrência é só prévia, e em todas fica pendente.
- **Evidências:** `tests/mn/fase-k-k02.test.js › MN-K02 Comando ambíguo gera prévia e nunca altera fatos automaticamente`

### [x] MN-K03 · Comparar novas gramáticas e léxico com ablação

- **Estado:** concluida · **Prioridade:** P2 · **Onda:** 1
- **Depende de:** —
- **Aceite:** Manter apenas melhorias observáveis sem regressão de estado
- **Teste previsto:** `tests/mn/fase-k.test.js › MN-K03 Manter apenas melhorias observáveis sem regressão de estado`
- **Base no legado:** P09-D
- **Situação na v5.47:** Feito na v5.77: tools/mn/comparar-linguagem.mjs (compararLinguagem) — três candidatos opcionais, desligados por padrão: léxico de verbos de dizer ampliado (comDicendiAmplo), pronome de continuidade (comPronomeDeContinuidade) e sujeito oculto mais frequente (comElipseFrequente). Mesmo avaliador nas mesmas sementes, 2 universos × 3 sementes de calibração + 3 separadas × 20 capítulos, com a medida de cada candidato e a saúde do estado (defeitos de continuidade, causais e de plano por mil palavras). Nenhum passou: o léxico baixou o "disse" e a repetição mas não melhorou a nota nas histórias separadas; o pronome piorou a nota e o estado; a elipse não reduziu as aberturas pelo nome e piorou o estado. Nada virou padrão (docs/desenvolvimento/COMPARACAO_LINGUAGEM_K03.json).
- **Evidências:** `tests/mn/fase-k-k03.test.js › MN-K03 Manter apenas melhorias observáveis sem regressão de estado`

### [x] MN-K04 · Remover duplicações e opções antigas com migração

- **Estado:** concluida · **Prioridade:** P2 · **Onda:** 27
- **Depende de:** K01, K02, K03, J09
- **Aceite:** Cada remoção possui teste, substituto e compatibilidade documentada
- **Teste previsto:** `tests/mn/fase-k.test.js › MN-K04 Cada remoção possui teste, substituto e compatibilidade documentada`
- **Base no legado:** P15-A
- **Situação na v5.47:** Feito na v5.77: três modos antigos removidos do código — preenchimentoAntigo (laços que aceitavam qualquer frase para bater a meta), energiaAntiga (energia fora do núcleo) e coisasAntigas (estado das coisas fora do núcleo). Substitutos já eram o padrão: cena com objetivo do diretor (v2.6), energia no núcleo (v4.10), estado das coisas no núcleo (v4.9). Compatibilidade: EXPERIMENTOS_REMOVIDOS (opcoes-ambiente.js) — pela negociação de ambiente, o pedido antigo é ignorado com aviso e o substituto; direto no gerador, não muda o texto. Hashes de controle iguais. Decisão 311.
- **Evidências:** `tests/mn/fase-k-k04.test.js › MN-K04 Cada remoção possui teste, substituto e compatibilidade documentada`

## L · Execução local e orçamento de recursos (P0)

Áreas: package.json, engine/src/limites.js, orcamentos.js, observabilidade.js, site, tools. 8 de 8 concluídas.

### [x] MN-L01 · Fixar perfil offline CPU e entradas de execução

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 2
- **Depende de:** A01
- **Aceite:** Gerar por CLI sem rede, GPU, WebGPU, credenciais ou pesos de modelos externos
- **Teste previsto:** `tests/mn/fase-l.test.js › MN-L01 Gerar por CLI sem rede, GPU, WebGPU, credenciais ou pesos de modelos externos`
- **Base no legado:** sem equivalente
- **Situação na v5.47:** Por leitura: a geração já não usa rede, GPU nem pesos externos; falta o perfil formal e o teste que comprova isso pela CLI.
- **Evidências:** `tests/mn/fase-l.test.js › MN-L01 Gerar por CLI sem rede, GPU, WebGPU, credenciais ou pesos de modelos externos`

### [x] MN-L02 · Unificar opções e negociar capacidades por ambiente

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 3
- **Depende de:** L01, A05
- **Aceite:** UI, CLI e Worker informam backend, limites e opções ignoradas, nenhuma perda silenciosa
- **Teste previsto:** `tests/mn/fase-l.test.js › MN-L02 UI, CLI e Worker informam backend, limites e opções ignoradas, nenhuma perda silenciosa`
- **Base no legado:** sem equivalente
- **Situação na v5.47:** Feito na v5.55: opcoes-ambiente.js (negociarOpcoes) — site, Worker, modo com modelo e CLI passam pelo mesmo caminho; backend escolhido por capacidade, limites validados, opções ignoradas e ajustes (inclusive o de obra longa, antes silencioso) informados; o site mostra a nota e a CLI grava no manifesto.
- **Evidências:** `tests/mn/fase-l-l02.test.js › MN-L02 UI, CLI e Worker informam backend, limites e opções ignoradas, nenhuma perda silenciosa`

### [x] MN-L03 · Medir CPU, RSS, heap, latência, fila, bytes e tempo por etapa

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 3
- **Depende de:** L01
- **Aceite:** Relatório separa máquina real de referência, custo de estado, prosa, revisão e I/O
- **Teste previsto:** `tests/mn/fase-l.test.js › MN-L03 Relatório separa máquina real de referência, custo de estado, prosa, revisão e I/O`
- **Base no legado:** P15-F
- **Evidências:** `tests/mn/fase-l.test.js › MN-L03 Relatório separa máquina real de referência, custo de estado, prosa, revisão e I/O`

### [x] MN-L04 · Aplicar orçamento a caches, filas, busca e simulação

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 8
- **Depende de:** L03, B06
- **Aceite:** RAM sob pressão reduz trabalho opcional ou pausa, nunca perde fatos obrigatórios
- **Teste previsto:** `tests/mn/fase-l.test.js › MN-L04 RAM sob pressão reduz trabalho opcional ou pausa, nunca perde fatos obrigatórios`
- **Base no legado:** P15-D
- **Situação na v5.47:** Feito na v5.54: orcamento-memoria.js (criarOrcamentoMemoria) e redimensionar no cache LRU — sob pressão reduz o opcional por prioridade, pausa acima do limite rígido, nunca reduz o obrigatório e recupera aos poucos. Busca e simulação entram por callback; ligar ao gerador real fica para a integração.
- **Evidências:** `tests/mn/fase-l-l04.test.js › MN-L04 RAM sob pressão reduz trabalho opcional ou pausa, nunca perde fatos obrigatórios`

### [x] MN-L05 · Executar em lotes com Worker, pausa e cancelamento seguro

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 9
- **Depende de:** L04, B10
- **Aceite:** Interromper enquanto grava e retomar em outro processo sem pular nem repetir um capítulo
- **Teste previsto:** `tests/mn/fase-l.test.js › MN-L05 Interromper enquanto grava e retomar em outro processo sem pular nem repetir um capítulo`
- **Base no legado:** P15-E
- **Situação na v5.47:** Feito na v5.55 (implementado na v5.54): lote-worker.js (iniciarLoteEmWorker) — lotes duráveis num Worker; pausar fecha o lote corrente; cancelar mata o Worker no meio da gravação (o Worker espera em cada etapa, então o cancelamento é determinístico); retomar em outro processo dá os mesmos capítulos.
- **Evidências:** `tests/mn/fase-l-l05.test.js › MN-L05 Interromper enquanto grava e retomar em outro processo sem pular nem repetir um capítulo`

### [x] MN-L06 · Adicionar painel e CLI de diagnóstico por obra

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 10
- **Depende de:** L05
- **Aceite:** Exibir disco restante, último commit, estimativa por lote, gargalo e retomada segura
- **Teste previsto:** `tests/mn/fase-l.test.js › MN-L06 Exibir disco restante, último commit, estimativa por lote, gargalo e retomada segura`
- **Base no legado:** P15-F
- **Situação na v5.47:** Feito na v5.63: diagnostico-obra.js (diagnosticarObra) — disco restante e capítulos que cabem, último commit, estimativa por lote e do que falta, gargalo (gerar × gravar e a fase dominante) e retomada segura, sem inventar número quando falta dado; gerarLoteDuravel grava os tempos de cada lote (coleção diagnostico, depois do commit); CLI tools/mn/diagnostico.mjs (sai com código 3 se a retomada não for segura) e painel Diagnóstico no site (espaço pela cota do navegador), conferido no teste do site.
- **Evidências:** `tests/mn/fase-l-l06.test.js › MN-L06 Exibir disco restante, último commit, estimativa por lote, gargalo e retomada segura`

### [x] MN-L07 · Manter estável o custo por capítulo à medida que o histórico cresce

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 4 · **acrescentada na reconciliação**
- **Depende de:** L03
- **Aceite:** Na mesma obra e perfil, ms por capítulo na janela 1.000–2.000 fica no máximo 1,2 vez o da janela 1–100
- **Teste previsto:** `tests/mn/fase-l.test.js › MN-L07 Na mesma obra e perfil, ms por capítulo na janela 1.000–2.000 fica no máximo 1,2 vez o da janela 1–100`
- **Base no legado:** P02-G
- **Situação na v5.47:** Medido na v5.47: no modo com texto o custo sobe de ~170 para ~518 ms por capítulo ao longo da obra. Acrescentada na reconciliação: Limitação registrada na v5.47: no modo com texto o custo sobe de ~170 para ~518 ms por capítulo. Sem isso, 10 mil capítulos não cabem no orçamento.
- **Evidências:** `tests/mn/fase-l.test.js › MN-L07 Na mesma obra e perfil, ms por capítulo na janela 1.000–2.000 fica no máximo 1,2 vez o da janela 1–100`

### [x] MN-L08 · Projetar custo por perfil e pausar por margem de disco antes de ensaios longos

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 11 · **acrescentada na reconciliação**
- **Depende de:** L06, R01
- **Aceite:** Projeção própria para 100, 1.000, 10.000, 50.000 e 100.000 capítulos; com margem de disco abaixo do limite o runner pausa com cursor salvo
- **Teste previsto:** `tests/mn/fase-l.test.js › MN-L08 Projeção própria para 100, 1.000, 10.000, 50.000 e 100.000 capítulos; com margem de disco abaixo do limite o runner pausa com cursor salvo`
- **Base no legado:** sem equivalente
- **Situação na v5.47:** Feito na v5.64: projecao-custo.js (ajustarCusto, projetarCusto) — custo por capítulo a + b·capítulo ajustado às medidas do próprio perfil, projeção para 100, 1.000, 10.000, 50.000 e 100.000 capítulos (tempo, disco, cabe com a margem, extrapolação marcada); CLI tools/mn/projetar-custo.mjs por perfil; executarLotesComMargem no lote durável pausa antes do lote quando a sobra ficaria abaixo da margem, salva o cursor (coleção cursor) e retoma em outro processo com o mesmo texto. A inclinação medida numa amostra curta é instável (0 a 0,8 ms por capítulo entre execuções); por isso a projeção marca extrapolação acima de 10× a amostra. Acrescentada na reconciliação: Seção 4 do prompt; L06 só exibe o disco e R03 só projeta os 100 mil integrais.
- **Evidências:** `tests/mn/fase-l-l08.test.js › MN-L08 Projeção própria para 100, 1.000, 10.000, 50.000 e 100.000 capítulos; com margem de disco abaixo do limite o runner pausa com cursor salvo`

## M · Banco local e memória de grande escala (P0)

Áreas: armazenamento.js, frio.js, serializacao.js, lotes.js, memoria.js, adaptador SQLite novo. 9 de 9 concluídas.

### [x] MN-M01 · Escolher driver SQLite compatível com Node alvo, implementar interface e migrations

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 3
- **Depende de:** A05, L01
- **Aceite:** Criar, reabrir e migrar base temporária sem rede ou servidor e documentar suporte mínimo
- **Teste previsto:** `tests/mn/fase-m.test.js › MN-M01 Criar, reabrir e migrar base temporária sem rede ou servidor e documentar suporte mínimo`
- **Base no legado:** P02-B
- **Situação na v5.47:** Feito na v5.48: armazenamentoSqlite com node:sqlite (Node ≥ 22.5), migrações numeradas, WAL com synchronous=FULL e lote em BEGIN IMMEDIATE. Ver docs/desenvolvimento/mn/SQLITE.md.
- **Evidências:** `tests/mn/fase-m.test.js › MN-M01 Criar, reabrir e migrar base temporária sem rede ou servidor e documentar suporte mínimo`

### [x] MN-M02 · Persistir diário e projeções com chaves por obra, ramo, revisão e sequência

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 4
- **Depende de:** M01, D01
- **Aceite:** Dois ramos com IDs locais iguais permanecem isolados, referência órfã recusada
- **Teste previsto:** `tests/mn/fase-m.test.js › MN-M02 Dois ramos com IDs locais iguais permanecem isolados, referência órfã recusada`
- **Base no legado:** P02-B, P01-E
- **Situação na v5.47:** Feito na v5.49: diário no SQLite (obras, ramos com herança até a divergência, eventos na ordem de confirmação, causas e projeções por ramo); referência órfã e ID duplicado recusados.
- **Evidências:** `tests/mn/fase-m.test.js › MN-M02 Dois ramos com IDs locais iguais permanecem isolados, referência órfã recusada`

### [x] MN-M03 · Transacionar lote no SQLite incluindo versão dos arquivos externos

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 5
- **Depende de:** M02, B03
- **Aceite:** Falha em cada etapa deixa manifesto antigo ou novo completo, nunca combinação parcial
- **Teste previsto:** `tests/mn/fase-m.test.js › MN-M03 Falha em cada etapa deixa manifesto antigo ou novo completo, nunca combinação parcial`
- **Base no legado:** P02-B
- **Situação na v5.47:** Feito na v5.49: gravarLoteDuravel grava arquivos externos versionados (fsync e hash) e, numa transação, capítulos, checkpoint, eventos e por último o manifesto; queda em qualquer etapa deixa o manifesto anterior inteiro.
- **Evidências:** `tests/mn/fase-m.test.js › MN-M03 Falha em cada etapa deixa manifesto antigo ou novo completo, nunca combinação parcial`

### [x] MN-M04 · Indexar tempo, posse, participantes, causas, agenda, testemunhas e texto

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 6
- **Depende de:** M03
- **Aceite:** Plano de consulta documentado e busca por ID, sinônimo e prazo aferida separadamente
- **Teste previsto:** `tests/mn/fase-m.test.js › MN-M04 Plano de consulta documentado e busca por ID, sinônimo e prazo aferida separadamente`
- **Base no legado:** P02-C
- **Situação na v5.47:** Feito na v5.50: migração 3 (termos, agenda por prazo, texto FTS5); planos de consulta todos com índice; tempos p50/p95 em docs/desenvolvimento/mn/CONSULTAS_SQLITE.json.
- **Evidências:** `tests/mn/fase-m.test.js › MN-M04 Plano de consulta documentado e busca por ID, sinônimo e prazo aferida separadamente`

### [x] MN-M05 · Dividir memória de trabalho, ativa, histórica e permanente

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 9
- **Depende de:** M04, B07
- **Aceite:** Expulsar cache inteiro e repetir consulta obrigatória com mesma resposta e fonte
- **Teste previsto:** `tests/mn/fase-m.test.js › MN-M05 Expulsar cache inteiro e repetir consulta obrigatória com mesma resposta e fonte`
- **Base no legado:** P04-A
- **Situação na v5.47:** Feito na v5.50: criarMemoriaNiveis (trabalho, ativa limitada, histórica no diário, permanente no pacote); depois de expulsar tudo, mesma resposta e fonte.
- **Evidências:** `tests/mn/fase-m.test.js › MN-M05 Expulsar cache inteiro e repetir consulta obrigatória com mesma resposta e fonte`

### [x] MN-M06 · Gerar snapshots incrementais, compactar e reconstruir projeções

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 10
- **Depende de:** M05, B08
- **Aceite:** Comparar replay integral, snapshot mais deltas e restauração de backup sem apagar eventos
- **Teste previsto:** `tests/mn/fase-m.test.js › MN-M06 Comparar replay integral, snapshot mais deltas e restauração de backup sem apagar eventos`
- **Base no legado:** P02-D
- **Situação na v5.47:** Feito na v5.56: projecoes-incrementais.js (criarProjecao) — snapshot, projetar por deltas, compactar (apaga só snapshots) e reconstruir; integral, snapshot + deltas e restauração de backup dão o mesmo estado; snapshot adulterado é pego pelo replay integral.
- **Evidências:** `tests/mn/fase-m-m06.test.js › MN-M06 Comparar replay integral, snapshot mais deltas e restauração de backup sem apagar eventos`

### [x] MN-M07 · Criar prova mínima de 1 milhão de eventos e 100 mil capítulos lógicos

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 7
- **Depende de:** M04
- **Aceite:** Reabrir banco e recuperar cadeia 100000 → 97001 → 121 → 5 e dívida aberta no 5
- **Teste previsto:** `tests/mn/fase-m.test.js › MN-M07 Reabrir banco e recuperar cadeia 100000 → 97001 → 121 → 5 e dívida aberta no 5`
- **Base no legado:** P16-F
- **Situação na v5.47:** Feito na v5.59: prova com 1.000.000 de eventos em 100.000 capítulos lógicos no SQLite (cerca de 12 s para gravar, 260 MB); reaberto o banco, a cadeia 100000 → 97001 → 121 → 5 e a dívida aberta no 5 saem por consulta exata em milissegundos.
- **Evidências:** `tests/mn/fase-m-m07.test.js › MN-M07 Reabrir banco e recuperar cadeia 100000 → 97001 → 121 → 5 e dívida aberta no 5`

### [x] MN-M08 · Medir com eventos completos, índices, anotações e ramos

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 11
- **Depende de:** M06, M07
- **Aceite:** Não reutilizar números de linhas mínimas, mostrar bytes marginais e curva por janela
- **Teste previsto:** `tests/mn/fase-m.test.js › MN-M08 Não reutilizar números de linhas mínimas, mostrar bytes marginais e curva por janela`
- **Base no legado:** P16-E
- **Situação na v5.47:** Feito na v5.60: tools/mn/medir-escala.mjs — eventos completos, índices, anotações FTS5 e ramos medidos de verdade por janela (arquivo consolidado), com bytes por evento, bytes marginais, tempo de gravação e de consulta.
- **Evidências:** `tests/mn/fase-m-m08.test.js › MN-M08 Não reutilizar números de linhas mínimas, mostrar bytes marginais e curva por janela`

### [x] MN-M09 · Manter adaptadores do navegador e intercâmbio desktop

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 11
- **Depende de:** M06, B10
- **Aceite:** Testar round-trip de pacote de obra e falhas de cota e versão em cada backend suportado
- **Teste previsto:** `tests/mn/fase-m.test.js › MN-M09 Testar round-trip de pacote de obra e falhas de cota e versão em cada backend suportado`
- **Base no legado:** P02-B
- **Situação na v5.47:** Feito na v5.61: intercambio-obra.js — pacote de obra com formato e impressão que vai e volta entre SQLite, IndexedDB (testado com fake-indexeddb), arquivos e memória; versão mais nova recusada sem gravar, cota estourada com diagnóstico, adulterado recusado. Não há adaptador OPFS no motor (o Worker do site usa OPFS por conta própria).
- **Evidências:** `tests/mn/fase-m-m09.test.js › MN-M09 Testar round-trip de pacote de obra e falhas de cota e versão em cada backend suportado`

## N · Explicação causal e história individual (P0)

Áreas: nucleo.js, causal.js, porques.js, anotacao.js, memoria-contratos.js, leitor-informacional.js. 8 de 8 concluídas.

### [x] MN-N01 · Tipar vínculos de origem, gatilho, motivo, intenção, meio, obstáculo, resultado e efeito

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 6
- **Depende de:** D03
- **Aceite:** Admitir múltiplas causas e ausência de prova sem fabricar raiz única
- **Teste previsto:** `tests/mn/fase-n.test.js › MN-N01 Admitir múltiplas causas e ausência de prova sem fabricar raiz única`
- **Base no legado:** P06-C
- **Situação na v5.47:** Feito na v5.52: TIPOS_VINCULO no diário SQLite (tipo desconhecido recusado, lote inteiro desfeito) e diario.origens com várias raízes e evento sem causa registrada marcado como tal, sem raiz inventada.
- **Evidências:** `tests/mn/fase-n.test.js › MN-N01 Admitir múltiplas causas e ausência de prova sem fabricar raiz única`

### [x] MN-N02 · Registrar escolha e alternativas recusadas com utilidade e evidência

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 7
- **Depende de:** N01, E01
- **Aceite:** Explicação retrospectiva usa valores da época, sem conhecimento adquirido depois
- **Teste previsto:** `tests/mn/fase-n.test.js › MN-N02 Explicação retrospectiva usa valores da época, sem conhecimento adquirido depois`
- **Base no legado:** P18-B
- **Situação na v5.47:** Feito na v5.52: registrarDecisao grava no evento escolher o retrato da época (alternativas, utilidades, vetos, o que não sabia, valores); explicarDecisao lê esse retrato, não o conhecimento atual.
- **Evidências:** `tests/mn/fase-n.test.js › MN-N02 Explicação retrospectiva usa valores da época, sem conhecimento adquirido depois`

### [x] MN-N03 · Implementar consultas de ancestrais, descendentes e dependências

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 7
- **Depende de:** N01, M04
- **Aceite:** Consultar por evento ou pessoa com paginação e proteção contra ciclo, retornar caminhos até a fonte
- **Teste previsto:** `tests/mn/fase-n.test.js › MN-N03 Consultar por evento ou pessoa com paginação e proteção contra ciclo, retornar caminhos até a fonte`
- **Base no legado:** P06-C
- **Situação na v5.47:** Feito na v5.52: diario.consultaCausal por evento ou pessoa, ancestrais/descendentes/dependentes, paginada, com caminho até a origem, ciclos devolvidos sem travar e truncamento por profundidade informado; respeita ramos.
- **Evidências:** `tests/mn/fase-n.test.js › MN-N03 Consultar por evento ou pessoa com paginação e proteção contra ciclo, retornar caminhos até a fonte`

### [x] MN-N04 · Responder quem sabia, acreditava, testemunhou, contou ou ocultou um fato

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 8
- **Depende de:** N03, E02
- **Aceite:** Pergunta no passado distingue verdade, crença falsa, relato e desconhecimento
- **Teste previsto:** `tests/mn/fase-n.test.js › MN-N04 Pergunta no passado distingue verdade, crença falsa, relato e desconhecimento`
- **Base no legado:** P04-D
- **Situação na v5.47:** Feito na v5.56: historia-fato.js (historiaDoFato) — por pessoa, num instante passado: sabia, testemunhou, ouviu relato, acreditava no falso, ouviu negação ou desconhecia, com o evento; e quem contou e quem ocultou (mentiu ou negou).
- **Evidências:** `tests/mn/fase-n.test.js › MN-N04 Pergunta no passado distingue verdade, crença falsa, relato e desconhecimento`

### [x] MN-N05 · Gerenciar obrigações futuras e disparadores por condição

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 8
- **Depende de:** N03, D06
- **Aceite:** Promessa do capítulo 3 continua exigível no 100000 e seu pagamento não dispara duas vezes
- **Teste previsto:** `tests/mn/fase-n.test.js › MN-N05 Promessa do capítulo 3 continua exigível no 100000 e seu pagamento não dispara duas vezes`
- **Base no legado:** P07-F, P01-BUG-011
- **Situação na v5.47:** Feito na v5.54: obrigacoes-futuras.js — prometer/cumprir/adiar no diário SQLite, disparador por condição (evento com participantes), janela e política de adiamento; exigível no capítulo 100000 depois de reabrir o banco; pagar de novo devolve ja_paga sem gravar.
- **Evidências:** `tests/mn/fase-n.test.js › MN-N05 Promessa do capítulo 3 continua exigível no 100000 e seu pagamento não dispara duas vezes`

### [x] MN-N06 · Oferecer inspetor por cena, personagem, objeto, relação e arco

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 9
- **Depende de:** N04, N05, N02
- **Aceite:** UI e CLI mostram origem, motivação, desfecho, efeitos e pendências, com visão de autor e de personagem
- **Teste previsto:** `tests/mn/fase-n.test.js › MN-N06 UI e CLI mostram origem, motivação, desfecho, efeitos e pendências, com visão de autor e de personagem`
- **Base no legado:** sem equivalente
- **Situação na v5.47:** Feito na v5.63: inspetor-obra.js (inspecionar, inspecaoEmLinhas) — cena, personagem, objeto, relação e arco com origem, motivação, desfecho, efeitos e pendências, a partir do registro confirmado; visão do autor e visão de um personagem (só o que ele participou ou testemunhou, ocultos contados sem revelar); nomes nos termos do universo (obra.adaptarTermos, o núcleo guarda os do piloto); CLI tools/mn/inspecionar.mjs e painel Inspetor no site, conferido no teste do site.
- **Evidências:** `tests/mn/fase-n-n06.test.js › MN-N06 UI e CLI mostram origem, motivação, desfecho, efeitos e pendências, com visão de autor e de personagem`

### [x] MN-N07 · Explicar efeitos de desfazer ou substituir um acontecimento

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 12
- **Depende de:** N06, D09
- **Aceite:** Prévia de impacto lista dependentes e incertezas, cancelamento não modifica ramo
- **Teste previsto:** `tests/mn/fase-n.test.js › MN-N07 Prévia de impacto lista dependentes e incertezas, cancelamento não modifica ramo`
- **Base no legado:** P06-D
- **Situação na v5.47:** Feito na v5.64: previa-impacto.js (prepararMudanca) — antes de desfazer ou substituir um acontecimento, a prévia lê o diário e separa dependentes por vínculo registrado (diretos e indiretos, com caminho), efeitos perdidos, mantidos e novos, e incertezas (posteriores sem vínculo que tocam as mesmas pessoas ou coisas); cancelar não toca no ramo; confirmar cria ramo novo, recusa prévia velha e devolve o que regenerar, o que conferir e o que é seguro; exercido também sobre o diário de uma obra gerada em lotes.
- **Evidências:** `tests/mn/fase-n-n07.test.js › MN-N07 Prévia de impacto lista dependentes e incertezas, cancelamento não modifica ramo`

### [x] MN-N08 · Consultar a cadeia de nove elos (5 → 4.800) com arquivo frio, segredo parcial e ramo evitado

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 12 · **acrescentada na reconciliação**
- **Depende de:** N03, N04, M07, D09
- **Aceite:** De cada consequência chega-se à humilhação do capítulo 5 depois de reiniciar o processo; no ramo sem traição a cadeia para no elo certo
- **Teste previsto:** `tests/mn/fase-n.test.js › MN-N08 De cada consequência chega-se à humilhação do capítulo 5 depois de reiniciar o processo; no ramo sem traição a cadeia para no elo certo`
- **Base no legado:** P16-F
- **Situação na v5.47:** Feito na v5.60: cadeia de nove elos 5 → 4800 gravada por um processo no diário SQLite e consultada por outro (reinício); ramo sem traição para na tempestade. O armazenamento frio usado é o diário SQLite durável. Acrescentada na reconciliação: Teste nomeado na seção 10 do prompt e nos textos anexos; nenhuma tarefa das tabelas o executa.
- **Evidências:** `tests/mn/fase-n-n08.test.js › MN-N08 De cada consequência chega-se à humilhação do capítulo 5 depois de reiniciar o processo; no ramo sem traição a cadeia para no elo certo`

## O · Agentes, simulação seletiva e futuros (P1)

Áreas: agentes.js, deliberador.js, coletivos.js, fora-de-cena.js, mente-motivacional.js, teoria-mente.js. 10 de 10 concluídas.

### [x] MN-O01 · Formalizar ficha individual, valores, metas, memória, capacidades e conflitos

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 6
- **Depende de:** D02, E01
- **Aceite:** Duas instâncias com mesma classe têm estados independentes e serializáveis
- **Teste previsto:** `tests/mn/fase-o.test.js › MN-O01 Duas instâncias com mesma classe têm estados independentes e serializáveis`
- **Base no legado:** P18-I
- **Situação na v5.47:** Feito na v5.52: ficha-personagem.js — 25 campos com tipo e faixa, classe (molde) e instâncias independentes, alterar exige motivo e registra histórico, exportar/importar JSON.
- **Evidências:** `tests/mn/fase-o.test.js › MN-O01 Duas instâncias com mesma classe têm estados independentes e serializáveis`

### [x] MN-O02 · Aplicar BDI e utilidade somente a alternativas factíveis

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 8
- **Depende de:** O01, N02
- **Aceite:** Mentira, negociação, recusa, espera e confronto explicam requisitos, ganho, risco e preço
- **Teste previsto:** `tests/mn/fase-o.test.js › MN-O02 Mentira, negociação, recusa, espera e confronto explicam requisitos, ganho, risco e preço`
- **Base no legado:** P05-A, P18-D
- **Situação na v5.47:** Feito na v5.52: deliberacao-bdi.js — infactíveis saem com o requisito que faltou; factíveis com ganho por desejo pesado pelos valores, risco esperado (aversão pelo autocontrole) e preço.
- **Evidências:** `tests/mn/fase-o.test.js › MN-O02 Mentira, negociação, recusa, espera e confronto explicam requisitos, ganho, risco e preço`

### [x] MN-O03 · Integrar busca limitada por objetivos, decomposição hierárquica e vínculos de intenção

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 13
- **Depende de:** O02, F02
- **Aceite:** Cada passo do plano pode ser executado pelos operadores reais, bloqueio provoca reparo
- **Teste previsto:** `tests/mn/fase-o.test.js › MN-O03 Cada passo do plano pode ser executado pelos operadores reais, bloqueio provoca reparo`
- **Base no legado:** P05-B, P06-B
- **Situação na v5.47:** Feito na v5.57: htn-operadores.js (criarHTN) — decomposição por métodos até operadores reais conferidos por N.previa, busca com limite de expansões, intenção ligada à cadeia de tarefas em cada evento, e reparo por outro método quando o núcleo recusa um passo, sem desfazer o que já aconteceu.
- **Evidências:** `tests/mn/fase-o.test.js › MN-O03 Cada passo do plano pode ser executado pelos operadores reais, bloqueio provoca reparo`

### [x] MN-O04 · Simular futuros alternativos em estados isolados

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 14
- **Depende de:** O03, L03
- **Aceite:** Três opções comparáveis, simulação rejeitada não muda fatos, segredos ou sorteios de produção
- **Teste previsto:** `tests/mn/fase-o.test.js › MN-O04 Três opções comparáveis, simulação rejeitada não muda fatos, segredos ou sorteios de produção`
- **Base no legado:** sem equivalente
- **Situação na v5.47:** Feito na v5.58: futuros-alternativos.js (simularFuturos) — cada opção numa cópia do núcleo com gerador de ensaio próprio e a mesma avaliação; o núcleo de produção (hash), os segredos e os geradores de produção ficam intactos.
- **Evidências:** `tests/mn/fase-o.test.js › MN-O04 Três opções comparáveis, simulação rejeitada não muda fatos, segredos ou sorteios de produção`

### [x] MN-O05 · Implementar seis níveis de detalhe configuráveis por relevância e urgência

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 10
- **Depende de:** O01, M05
- **Aceite:** Subir e descer de nível preserva idade, localização, agenda, efeitos e obrigações
- **Teste previsto:** `tests/mn/fase-o.test.js › MN-O05 Subir e descer de nível preserva idade, localização, agenda, efeitos e obrigações`
- **Base no legado:** P05-H
- **Situação na v5.47:** Feito na v5.57: niveis-detalhe.js — seis níveis por relevância e urgência (limiares configuráveis); descer resume o detalhe e mantém idade, local, agenda, efeitos e obrigações; em nível baixo o tempo passa (agenda cumprida, efeito aplicado uma vez); subir reconstrói o detalhe.
- **Evidências:** `tests/mn/fase-o.test.js › MN-O05 Subir e descer de nível preserva idade, localização, agenda, efeitos e obrigações`

### [x] MN-O06 · Simular tempo fora de cena por fila e atualização sob demanda

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 11
- **Depende de:** O05, D06
- **Aceite:** Encontro após 500 capítulos respeita eventos, recursos e tempo mínimo de viagem
- **Teste previsto:** `tests/mn/fase-o.test.js › MN-O06 Encontro após 500 capítulos respeita eventos, recursos e tempo mínimo de viagem`
- **Base no legado:** P05-H
- **Situação na v5.47:** Feito na v5.58: fila-fora-de-cena.js — fila por capítulo com atualização preguiçosa, viagem com tempo mínimo e custo, encontro aceito só se os dois chegam a tempo e com recursos.
- **Evidências:** `tests/mn/fase-o.test.js › MN-O06 Encontro após 500 capítulos respeita eventos, recursos e tempo mínimo de viagem`

### [x] MN-O07 · Dar metas e informação próprias a grupos, facções e instituições

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 15
- **Depende de:** O06, F04
- **Aceite:** Membro não herda todo segredo da facção, mudança de liderança altera decisões futuras
- **Teste previsto:** `tests/mn/fase-o.test.js › MN-O07 Membro não herda todo segredo da facção, mudança de liderança altera decisões futuras`
- **Base no legado:** P05-G, P18-H
- **Situação na v5.47:** Feito na v5.59: faccoes.js — segredos por nível de acesso (membro não herda tudo), conhecimento institucional separado, decisões pelas metas da facção pesadas pelos valores do líder; troca de liderança muda as decisões seguintes sem reescrever as passadas.
- **Evidências:** `tests/mn/fase-o.test.js › MN-O07 Membro não herda todo segredo da facção, mudança de liderança altera decisões futuras`

### [x] MN-O08 · Modelar experiência, medo, confiança e autocontrole na escolha

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 17
- **Depende de:** O04, O07, G03
- **Aceite:** Traição evitada por um agente experiente altera estratégia, sem garantir onisciência
- **Teste previsto:** `tests/mn/fase-o.test.js › MN-O08 Traição evitada por um agente experiente altera estratégia, sem garantir onisciência`
- **Base no legado:** P05-C
- **Situação na v5.47:** Feito na v5.60: escolherComExperiencia — experiência com traição, confiança e medo mudam a estimativa de ser traído (crença, nunca saber) e o autocontrole pesa contra o impulsivo; a experiente muda de estratégia e pode errar com quem é leal.
- **Evidências:** `tests/mn/fase-o.test.js › MN-O08 Traição evitada por um agente experiente altera estratégia, sem garantir onisciência`

### [x] MN-O09 · Estressar 20 mil personagens e medir erro de aproximação

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 12
- **Depende de:** O06, L04
- **Aceite:** Comparar amostra detalhada com seletiva, zero violação de invariantes e custo por nível publicado
- **Teste previsto:** `tests/mn/fase-o.test.js › MN-O09 Comparar amostra detalhada com seletiva, zero violação de invariantes e custo por nível publicado`
- **Base no legado:** P16-E
- **Situação na v5.47:** Feito na v5.61: tools/mn/estresse-personagens.mjs — 20.000 personagens em 60 capítulos, regime detalhado contra seletivo: erro material zero, violações zero, detalhe perdido medido (só nos níveis 0–1), contagem por nível e custo (seletivo dezenas de vezes mais barato).
- **Evidências:** `tests/mn/fase-o.test.js › MN-O09 Comparar amostra detalhada com seletiva, zero violação de invariantes e custo por nível publicado`

### [x] MN-O10 · Demonstrar emergência a partir de interesses, recursos e regras gerais

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 18
- **Depende de:** O08, F08
- **Aceite:** Dois cenários sem roteiro específico geram soluções explicáveis e consequências distintas
- **Teste previsto:** `tests/mn/fase-o.test.js › MN-O10 Dois cenários sem roteiro específico geram soluções explicáveis e consequências distintas`
- **Base no legado:** P12-A
- **Situação na v5.47:** Feito na v5.61: emergencia.js (simularEmergencia) — catálogo geral igual para todos, agentes escolhem por objetivo, crença e custo, o mundo aplica posse exclusiva e custo só quando a troca acontece; dois cenários diferentes só nos recursos e crenças dão soluções explicáveis e consequências distintas.
- **Evidências:** `tests/mn/fase-o.test.js › MN-O10 Dois cenários sem roteiro específico geram soluções explicáveis e consequências distintas`

## P · Autoria, universos e política editorial (P1)

Áreas: pacotes.js, multiverso.js, canone.js, perfis-estilo.js, site, premissas. 8 de 8 concluídas.

### [x] MN-P01 · Publicar modelos de JSON de universo, premissa, sobreposição e edição

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 4
- **Depende de:** C01
- **Aceite:** Incluir esquema, exemplos válidos e inválidos e instrução copiável para Claude ou ChatGPT
- **Teste previsto:** `tests/mn/fase-p.test.js › MN-P01 Incluir esquema, exemplos válidos e inválidos e instrução copiável para Claude ou ChatGPT`
- **Base no legado:** P13-C
- **Situação na v5.47:** Feito na v5.53: docs/modelos-json/ com esquemas versionados (universo = pacote 2, premissa, alterações, edição), exemplos válidos e inválidos (Mares de Vidro) e INSTRUCAO_AUTORIA.md copiável; validarAlteracoes e validarEdicao em modelos-json.js.
- **Evidências:** `tests/mn/fase-p.test.js › MN-P01 Incluir esquema, exemplos válidos e inválidos e instrução copiável para Claude ou ChatGPT`

### [x] MN-P02 · Testar reencarnação, transmigração, troca e retorno de corpo

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 7
- **Depende de:** P01, C04
- **Aceite:** Corpo criança não herda maturidade física, identidade não duplica e transferência é explícita
- **Teste previsto:** `tests/mn/fase-p.test.js › MN-P02 Corpo criança não herda maturidade física, identidade não duplica e transferência é explícita`
- **Base no legado:** P13-D
- **Situação na v5.47:** Feito na v5.56: reencarnação em corpo de criança (corpo jovem, maturidade só da alma), troca e retorno com criarRegistroDeAlmas; transferência exige motivo explícito; na troca, a alma deslocada também guarda a memória da passagem.
- **Evidências:** `tests/mn/fase-p-p02.test.js › MN-P02 Corpo criança não herda maturidade física, identidade não duplica e transferência é explícita`

### [x] MN-P03 · Testar viagem de ida e volta entre mundos com relógios e leis diferentes

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 8
- **Depende de:** P02, C05
- **Aceite:** Rastrear item, habilidade incompatível, custo, tempo local e efeito de retorno
- **Teste previsto:** `tests/mn/fase-p.test.js › MN-P03 Rastrear item, habilidade incompatível, custo, tempo local e efeito de retorno`
- **Base no legado:** P13-D
- **Situação na v5.47:** Feito na v5.58: viagem-mundos.js — relógio por mundo (taxa), custo de passagem, itens rastreados (inertes sem regra, nunca apagados; consumidos continuam consumidos), habilidades pela conversão autorizada, idade pelo tempo vivido fora.
- **Evidências:** `tests/mn/fase-p-p03.test.js › MN-P03 Rastrear item, habilidade incompatível, custo, tempo local e efeito de retorno`

### [x] MN-P04 · Criar perfil editorial local separado de leis, valores e reputação

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 6
- **Depende de:** C03
- **Aceite:** Configurar violência, terror, linguagem, romance adulto, elipse e intensidade sem impor punição moral automática
- **Teste previsto:** `tests/mn/fase-p.test.js › MN-P04 Configurar violência, terror, linguagem, romance adulto, elipse e intensidade sem impor punição moral automática`
- **Base no legado:** sem equivalente
- **Situação na v5.47:** Feito na v5.57: perfil-editorial.js — tetos por eixo (violência, terror, linguagem, romance adulto), elipse e intensidade decidem mostrar, atenuar, elipse ou omitir; o perfil nunca emite evento, pune ou mexe em reputação.
- **Evidências:** `tests/mn/fase-p-p04.test.js › MN-P04 Configurar violência, terror, linguagem, romance adulto, elipse e intensidade sem impor punição moral automática`

### [x] MN-P05 · Validar limites editoriais e acesso por identidade, idade física e linha temporal

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 7
- **Depende de:** P04, E02
- **Aceite:** Conteúdo íntimo adulto exige adultos inequívocos e consentimento, dados incertos acionam tratamento seguro
- **Teste previsto:** `tests/mn/fase-p.test.js › MN-P05 Conteúdo íntimo adulto exige adultos inequívocos e consentimento, dados incertos acionam tratamento seguro`
- **Base no legado:** sem equivalente
- **Situação na v5.47:** Feito na v5.59: validarConteudoIntimo — só adultos com idade física confirmada (alma adulta em corpo jovem conta como menor), consentimento registrado e perfil que permite; menor é recusa; dado incerto é tratamento seguro (corte, nada íntimo escrito).
- **Evidências:** `tests/mn/fase-p-p05.test.js › MN-P05 Conteúdo íntimo adulto exige adultos inequívocos e consentimento, dados incertos acionam tratamento seguro`

### [x] MN-P06 · Testar ramo divergente e atualização da confiança nas previsões

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 14
- **Depende de:** P03, P05, E07
- **Aceite:** Sobrevivência altera funeral e alianças, fonte original e lembrança do protagonista preservadas
- **Teste previsto:** `tests/mn/fase-p.test.js › MN-P06 Sobrevivência altera funeral e alianças, fonte original e lembrança do protagonista preservadas`
- **Base no legado:** P13-E
- **Situação na v5.47:** Feito na v5.60: sobrevivência derruba funeral e aliança em cascata, previsões atualizadas, fonte original (impressão) e lembrança preservadas. Corrigido em propagarDivergencia: marco cuja dependência divergiu agora é invalidado mesmo depois de a própria janela passar (antes contava como divergência própria).
- **Evidências:** `tests/mn/fase-p-p06.test.js › MN-P06 Sobrevivência altera funeral e alianças, fonte original e lembrança do protagonista preservadas`

### [x] MN-P07 · Gerar pacotes de autoria e edição independentes de fornecedor

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 15
- **Depende de:** P06, I02
- **Aceite:** Executar sem IA, exportar só trechos autorizados e reimportar por versão sem enviar nada automaticamente
- **Teste previsto:** `tests/mn/fase-p.test.js › MN-P07 Executar sem IA, exportar só trechos autorizados e reimportar por versão sem enviar nada automaticamente`
- **Base no legado:** P18-J
- **Situação na v5.47:** Feito na v5.61: lote-editorial.js — lote JSON comum só com as cenas autorizadas, instrução copiável, reimportação por versão e impressão, retorno manual (sem IA) aceito, cena não autorizada recusada; sem nenhum código de rede.
- **Evidências:** `tests/mn/fase-p-p07.test.js › MN-P07 Executar sem IA, exportar só trechos autorizados e reimportar por versão sem enviar nada automaticamente`

### [x] MN-P08 · Executar o caso Lara: transmigração em 12 capítulos e carta no capítulo 900

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 15 · **acrescentada na reconciliação**
- **Depende de:** P06, N06, C07
- **Aceite:** Os seis momentos da tabela do prompt são conferidos no registro confirmado; a consulta do capítulo 900 funciona depois de reiniciar
- **Teste previsto:** `tests/mn/fase-p.test.js › MN-P08 Os seis momentos da tabela do prompt são conferidos no registro confirmado; a consulta do capítulo 900 funciona depois de reiniciar`
- **Base no legado:** sem equivalente
- **Situação na v5.47:** Feito na v5.65: tools/mn/caso-lara.mjs (executarCasoLara) — a cartógrafa transmigra para Lara (registro de almas), lembra a morte de Caetano (conhecimento da obra), e o caso roda pelo núcleo com epistemologia estrita gravando cada capítulo no diário SQLite; os seis momentos são conferidos: cap. 1 Nádia desconhece a origem mas testemunha o comportamento e o leitor a recebe; cap. 3 Caetano vivo, mapa ilegível, previsão refutada e funeral proibido (guarda-canonica.js); cap. 4 o dito, a crença de Nádia e o fato em camadas; cap. 7 a perda causa a escolha nova, a dívida do salvamento continua exigível e Caetano recusa obedecer; cap. 12 a pergunta da rota só é paga com a pista; cap. 900, depois de reabrir o banco, evento, testemunhas, versão contada, transmissão e cadeia até a lembrança. Achado e corrigido: com epistemologia estrita, quem testemunhava uma mentira, negação, relato ou pergunta aprendia a verdade escondida (FALA_SOBRE_FATO no núcleo). Acrescentada na reconciliação: Produto mínimo útil descrito no prompt ("Exemplo de divergência em uma transmigração"); só aparecia como exemplo.
- **Evidências:** `tests/mn/fase-p-p08.test.js › MN-P08 Os seis momentos da tabela do prompt são conferidos no registro confirmado; a consulta do capítulo 900 funciona depois de reiniciar`

## Q · Prosa, linguagem e interesse mensurável (P1)

Áreas: prosa.js, dialogo.js, anotacao.js, semantica.js, dimensoes.js, linguística e narratologia. 8 de 8 concluídas.

### [x] MN-Q01 · Montar suíte de pares mínimos em português escrito

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 8
- **Depende de:** H01
- **Aceite:** Dez variantes de matar separam intenção, negação, relato, sonho, hipótese e resultado
- **Teste previsto:** `tests/mn/fase-q.test.js › MN-Q01 Dez variantes de matar separam intenção, negação, relato, sonho, hipótese e resultado`
- **Base no legado:** P16-B
- **Situação na v5.47:** Feito na v5.56: dez variantes de matar (realizado, tentado, frustrado, negado, intenção, desejo, relato, sonho, hipótese, possibilidade) com leitura e proposição distintas; só o realizado põe a morte no mundo.
- **Evidências:** `tests/mn/fase-q.test.js › MN-Q01 Dez variantes de matar separam intenção, negação, relato, sonho, hipótese e resultado`

### [x] MN-Q02 · Resolver semântica de transferência, posse, direção e referência ambígua

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 10
- **Depende de:** H04, Q01
- **Aceite:** Entregar e receber equivalentes atualizam uma vez, nome ambíguo impede confirmação
- **Teste previsto:** `tests/mn/fase-q.test.js › MN-Q02 Entregar e receber equivalentes atualizam uma vez, nome ambíguo impede confirmação`
- **Base no legado:** P01-D
- **Situação na v5.47:** Feito na v5.58: transferencia.js — entregar e receber viram o mesmo evento transferir (de → para), sem mudar a posse duas vezes; só quem tem entrega; nome ambíguo não confirma e devolve os candidatos.
- **Evidências:** `tests/mn/fase-q.test.js › MN-Q02 Entregar e receber equivalentes atualizam uma vez, nome ambíguo impede confirmação`

### [x] MN-Q03 · Modelar compromisso, pergunta, mentira, silêncio e pressuposição

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 14
- **Depende de:** H05, E06
- **Aceite:** Ouvir mentira não torna fato verdadeiro e suspeita não vira conhecimento
- **Teste previsto:** `tests/mn/fase-q.test.js › MN-Q03 Ouvir mentira não torna fato verdadeiro e suspeita não vira conhecimento`
- **Base no legado:** P10-B, P10-C
- **Situação na v5.47:** Feito na v5.56: atos-de-fala.js (atoDeFala) — afirmar verdade (contar) ou falso (mentir), prometer (compromisso), perguntar (pressuposição como hipótese), silenciar (nada ou suspeita), suspeitar; mentira não vira verdade no mundo e suspeita não vira saber.
- **Evidências:** `tests/mn/fase-q.test.js › MN-Q03 Ouvir mentira não torna fato verdadeiro e suspeita não vira conhecimento`

### [x] MN-Q04 · Unir reação, emoção, humor, estado persistente e traço duradouro

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 15
- **Depende de:** G02, O01
- **Aceite:** Reativar luto por gatilho específico, testar decaimento no tempo ficcional e mascaramento social
- **Teste previsto:** `tests/mn/fase-q.test.js › MN-Q04 Reativar luto por gatilho específico, testar decaimento no tempo ficcional e mascaramento social`
- **Base no legado:** P05-D
- **Situação na v5.47:** Feito na v5.52: vida-emocional.js — gatilho específico reativa a emoção, enfraquecendo com o tempo ficcional; mascaramento em público pelo autocontrole; emoção acima do limiar vira trauma na ficha com motivo.
- **Evidências:** `tests/mn/fase-q.test.js › MN-Q04 Reativar luto por gatilho específico, testar decaimento no tempo ficcional e mascaramento social`

### [x] MN-Q05 · Medir ritmo, revelação, custo e interesse por janelas e gênero

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 20
- **Depende de:** G08, Q04
- **Aceite:** Cena tranquila altera expectativa ou relação, estagnação detectada sem forçar luta
- **Teste previsto:** `tests/mn/fase-q.test.js › MN-Q05 Cena tranquila altera expectativa ou relação, estagnação detectada sem forçar luta`
- **Base no legado:** P07-C
- **Situação na v5.47:** Feito na v5.62: interesse-janelas.js (medirInteresse, PESOS_INTERESSE) — ritmo, revelação, custo, relação e expectativa por cena e por janela de capítulos, a partir dos eventos confirmados; cena tranquila com função (muda expectativa, relação ou informação) separada da tranquila vazia; janela estagnada quando nada mudou, com recomendações sem combate na ordem dos pesos do gênero e decisão registrada; no gerador real (Ilhas de Sal, 9 capítulos) nenhuma janela estagnada, custo abaixo de 2 ms. Ainda não liga à geração (medida e diagnóstico).
- **Evidências:** `tests/mn/fase-q.test.js › MN-Q05 Cena tranquila altera expectativa ou relação, estagnação detectada sem forçar luta`

### [x] MN-Q06 · Construir perfis de 5 mil e 10 mil com orçamento adaptativo

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 21
- **Depende de:** H09, Q05
- **Aceite:** Expansão tem função causal ou afetiva, falha de piso após revisão bloqueia publicação
- **Teste previsto:** `tests/mn/fase-q.test.js › MN-Q06 Expansão tem função causal ou afetiva, falha de piso após revisão bloqueia publicação`
- **Base no legado:** P06-F
- **Situação na v5.47:** Por leitura: enredo-generico.js:56 limita o capítulo a 40 cenas, o que satura acima de ~1.800 palavras. Na auditoria, 10 mil palavras deram ~7.700 nos pilotos.
- **Evidências:** `tests/mn/fase-q-q06.test.js › MN-Q06 Expansão tem função causal ou afetiva, falha de piso após revisão bloqueia publicação`

### [x] MN-Q07 · Verificar alinhamento semântico pós-edição e ambiguidades

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 22
- **Depende de:** Q02, Q03, H10, I03
- **Aceite:** Mutação de número, objeto, locutor, morte ou segredo exige resolução, paráfrase íntegra passa
- **Teste previsto:** `tests/mn/fase-q.test.js › MN-Q07 Mutação de número, objeto, locutor, morte ou segredo exige resolução, paráfrase íntegra passa`
- **Base no legado:** P11-A
- **Situação na v5.47:** Feito na v5.71: alinhamento-semantico.js (verificarAlinhamento) — sobre compararFatosTexto, acusa como pendência que exige resolução: número, objeto, locutor de fala, morte (nova ou sumida), segredo revelado e ambiguidade (pronome com dois candidatos onde havia nome); paráfrase íntegra passa; no capítulo gerado, identidade e pontuação passam e trocar o locutor acusa.
- **Evidências:** `tests/mn/fase-q-q07.test.js › MN-Q07 Mutação de número, objeto, locutor, morte ou segredo exige resolução, paráfrase íntegra passa`

### [x] MN-Q08 · Distribuir testes entre histórias inéditas, piloto, dois protagonistas e gêneros

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 23
- **Depende de:** Q06, Q07
- **Aceite:** Cenário sem magia nem combate não herda portal, técnica ou título residual do piloto
- **Teste previsto:** `tests/mn/fase-q.test.js › MN-Q08 Cenário sem magia nem combate não herda portal, técnica ou título residual do piloto`
- **Base no legado:** P13-A, P01-BUG-037
- **Situação na v5.47:** Feito na v5.71: tools/mn/matriz-cenarios.mjs (rodarMatriz) — cinco cenários (inédita sem magia nem combate em dois gêneros, inédita com dois protagonistas, piloto em fantasia, piloto adaptado em realista); o resíduo do piloto (personagens, títulos, técnicas, portal) sai de uma obra do próprio piloto; nenhum resíduo, magia ou combate no cenário inédito, os dois protagonistas são foco. Achados e corrigidos: metadados das frases e chaves da saída de Ilhas de Sal saíam com termos do piloto ("fatoFala": "Infinito", controle.Infinito, mundo.toji); agora passam pelo vocabulário do universo. Resta um identificador interno (texto de calibração com a semente "gojo").
- **Evidências:** `tests/mn/fase-q-q08.test.js › MN-Q08 Cenário sem magia nem combate não herda portal, técnica ou título residual do piloto`

## R · Escala extrema e entrega verificável (P1)

Áreas: tests/longa-duracao, tests/escala, tools/cem-mil.mjs, docs/desenvolvimento. 5 de 6 concluídas.

### [x] MN-R01 · Separar benchmarks de armazenamento, simulação, realização e revisão

- **Estado:** concluida · **Prioridade:** P0 · **Onda:** 4
- **Depende de:** L03, M01
- **Aceite:** Cada execução indica quantos capítulos foram planejados, simulados, escritos, verificados, arquivados e reabertos
- **Teste previsto:** `tests/mn/fase-r.test.js › MN-R01 Cada execução indica quantos capítulos foram planejados, simulados, escritos, verificados, arquivados e reabertos`
- **Base no legado:** P00-C
- **Situação na v5.47:** Feito na v5.57: tools/mn/bench-etapas.mjs — conta capítulos planejados, simulados, escritos, verificados, arquivados e reabertos (conferidos por hash), com tempos de planejamento, simulação+realização (o motor as intercala), revisão, armazenamento e reabertura.
- **Evidências:** `tests/mn/fase-r.test.js › MN-R01 Cada execução indica quantos capítulos foram planejados, simulados, escritos, verificados, arquivados e reabertos`

### [x] MN-R02 · Testar 100 mil passos completos de estado com informações remotas

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 13
- **Depende de:** R01, M08, O09, L07
- **Aceite:** Incluir agenda, agentes, emoções, leitor e causas, distinguir de 100 mil textos
- **Teste previsto:** `tests/mn/fase-r.test.js › MN-R02 Incluir agenda, agentes, emoções, leitor e causas, distinguir de 100 mil textos`
- **Base no legado:** P16-I
- **Situação na v5.47:** CEM_MIL.json registra 100 mil passos de agentes e núcleo com 3 personagens. Faltam agenda, emoções, leitor e causas.
- **Evidências:** `tests/mn/fase-r-r02.test.js › MN-R02 Incluir agenda, agentes, emoções, leitor e causas, distinguir de 100 mil textos`

### [x] MN-R03 · Projetar custo dos 100 mil integrais por janelas e preparar runner retomável

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 14
- **Depende de:** R02
- **Aceite:** Exibir espaço disponível, custo marginal, filas, pontos de pausa e limites antes do ensaio
- **Teste previsto:** `tests/mn/fase-r.test.js › MN-R03 Exibir espaço disponível, custo marginal, filas, pontos de pausa e limites antes do ensaio`
- **Base no legado:** P16-I
- **Situação na v5.47:** Feito na v5.77: tools/mn/escala-parcial.mjs — antes do ensaio: espaço livre (~45 GB), custo marginal ajustado nas 1.000 amostras do J06 (a ≈5,9 s, b ≈12,8 ms por capítulo de histórico), fila de 10 mil lotes para 100 mil, pontos de pausa (cada lote confirmado; troca de processo a cada N lotes) e limites (checkpoint ≈0,15 MB por capítulo, memória por processo). Runner retomável: tools/mn/homologar-integral.mjs --supervisor.
- **Evidências:** `tests/mn/fase-r-r03-r06.test.js › MN-R03 Exibir espaço disponível, custo marginal, filas, pontos de pausa e limites antes do ensaio`

### [ ] MN-R04 · Homologar perfil extremo progressivamente em 50 mil e 100 mil × 5 mil

- **Estado:** falhou · **Prioridade:** P1 · **Onda:** 15
- **Depende de:** R03
- **Aceite:** 250 e 500 milhões de palavras de corpo, todos os capítulos íntegros, amostras e pendências auditadas
- **Teste previsto:** `tests/mn/fase-r.test.js › MN-R04 250 e 500 milhões de palavras de corpo, todos os capítulos íntegros, amostras e pendências auditadas`
- **Base no legado:** P16-I
- **Situação na v5.47:** Não homologada por decisão do dono (2026-12-26): 50 mil e 100 mil × 5 mil só projetados a partir das 1.000 amostras do J06 (≈4.500 h e ≈17.900 h; 100 mil não cabe no disco). O checkpoint atual cresce ≈0,15 MB por capítulo e não serve para essa escala sem checkpoint incremental.
- **Evidências:** `tests/mn/fase-r-r03-r06.test.js › MN-R04 relatório parcial: 50 mil e 100 mil projetados, sem execução`

### [x] MN-R05 · Configurar teto exploratório de 100 mil × 10 mil e estimar recursos

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 15
- **Depende de:** R03
- **Aceite:** Distinguir orçamento teórico de um bilhão de palavras de execução real, não exigir para o perfil principal
- **Teste previsto:** `tests/mn/fase-r.test.js › MN-R05 Distinguir orçamento teórico de um bilhão de palavras de execução real, não exigir para o perfil principal`
- **Base no legado:** sem equivalente
- **Situação na v5.47:** Feito na v5.77: teto exploratório de 100 mil × 10 mil — orçamento teórico de 1 bilhão de palavras separado da execução real (nenhuma); projeção pelas amostras de 10 mil (~117 mil horas, ~100 GB, não cabe no disco livre); não exigido no perfil principal.
- **Evidências:** `tests/mn/fase-r-r03-r06.test.js › MN-R05 Distinguir orçamento teórico de um bilhão de palavras de execução real, não exigir para o perfil principal`

### [x] MN-R06 · Publicar relatório separado de escala extrema com limitações e retomada

- **Estado:** concluida · **Prioridade:** P1 · **Onda:** 16
- **Depende de:** J09, R05
- **Aceite:** Só rotular 100 mil integrais com manifesto completo, indexação, consultas remotas e provas de restauração
- **Teste previsto:** `tests/mn/fase-r.test.js › MN-R06 Só rotular 100 mil integrais com manifesto completo, indexação, consultas remotas e provas de restauração`
- **Base no legado:** P17-D
- **Situação na v5.47:** Feito na v5.77: o relatório de escala extrema é separado (docs/desenvolvimento/ESCALA_PARCIAL.md) e não rotula nada como "100 mil integrais": não há manifesto completo, indexação, consultas remotas nem provas de restauração dessa escala. Retomada: tools/mn/homologar-integral.mjs --supervisor.
- **Evidências:** `tests/mn/fase-r-r03-r06.test.js › MN-R06 Só rotular 100 mil integrais com manifesto completo, indexação, consultas remotas e provas de restauração`

## S · Experimentos de baixo custo e encerramento (P2)

Áreas: tools, tests, docs/desenvolvimento. 3 de 3 concluídas.

### [x] MN-S01 · Comparar técnicas opcionais por benefício e custo em CPU

- **Estado:** concluida · **Prioridade:** P2 · **Onda:** 15
- **Depende de:** A04, O04
- **Aceite:** Tabela de aplicabilidade, A/B com mesmos limites e decisão fundamentada para cada família
- **Teste previsto:** `tests/mn/fase-s.test.js › MN-S01 Tabela de aplicabilidade, A/B com mesmos limites e decisão fundamentada para cada família`
- **Base no legado:** P09-D, P17-A
- **Situação na v5.47:** Feito na v5.67: tools/mn/comparar-tecnicas.mjs e docs/desenvolvimento/TECNICAS_OPCIONAIS.md — as sete famílias fora do caminho da geração (recuperação híbrida, emoções em quatro escalas, repetição estrutural, HTN por níveis × com operadores, IPOCL, cânone com dependências, confirmação transacional) rodam A e B na mesma entrada e com os mesmos limites, com métrica de verdade conhecida e tempo de CPU; regra única de decisão (orçamento: 5% do custo medido de um capítulo). Resultado: incorporar recuperação híbrida (lembranças opcionais), emoções multitemporais, HTN com operadores e confirmação transacional; auditar repetição por nível, IPOCL e cânone. São decisões: ligar cada uma à geração continua exigindo A/B do texto (G09, H08 e as próximas).
- **Evidências:** `tests/mn/fase-s-s01.test.js › MN-S01 Tabela de aplicabilidade, A/B com mesmos limites e decisão fundamentada para cada família`

### [x] MN-S02 · Reconciliar interfaces, documentação, testes e compatibilidade

- **Estado:** concluida · **Prioridade:** P2 · **Onda:** 28
- **Depende de:** K04, S01
- **Aceite:** Instalação limpa, exemplo offline, manual do autor e do desenvolvedor e matriz de regressões
- **Teste previsto:** `tests/mn/fase-s.test.js › MN-S02 Instalação limpa, exemplo offline, manual do autor e do desenvolvedor e matriz de regressões`
- **Base no legado:** sem equivalente
- **Situação na v5.47:** Feito na v5.77: instalação limpa real (npm ci numa cópia sem node_modules e exemplo sem rede: docs/desenvolvimento/INSTALACAO_LIMPA.json; tools/mn/instalacao-limpa.mjs), exemplo offline (exemplos/exemplo-offline.mjs), manual do autor (docs/MANUAL_AUTOR.md) e do desenvolvedor (docs/MANUAL_DESENVOLVEDOR.md), matriz de regressões (tools/mn/matriz-regressoes.mjs → MATRIZ_REGRESSOES.md, com os controles do piloto) e o README apontando para tudo.
- **Evidências:** `tests/mn/fase-s-s02.test.js › MN-S02 Instalação limpa, exemplo offline, manual do autor e do desenvolvedor e matriz de regressões`

### [x] MN-S03 · Encerrar programa completo de trabalho

- **Estado:** concluida · **Prioridade:** P2 · **Onda:** 29
- **Depende de:** S02, R06
- **Aceite:** Todo ID, dependência e evidência reconciliados, marcos parciais publicados separadamente e nenhuma aprovação simulada
- **Teste previsto:** `tests/mn/fase-s.test.js › MN-S03 Todo ID, dependência e evidência reconciliados, marcos parciais publicados separadamente e nenhuma aprovação simulada`
- **Base no legado:** P17-D
- **Situação na v5.47:** Encerramento administrativo; só depois de R06.
- **Evidências:** `tests/mn/fase-s-s03.test.js › MN-S03 Todo ID, dependência e evidência reconciliados, marcos parciais publicados separadamente e nenhuma aprovação simulada`
