# Auditoria da versão 4.0 (P00-A)

Gerada por `tools/desenvolvimento/inventario.mjs` e `gerar-relatorios.mjs`.

## Totais conferidos no repositório

| Indicador | Auditoria anterior | Agora |
|---|---:|---:|
| Módulos JavaScript | — | 318 |
| Linhas dos módulos | 16.650 | 39.081 |
| Tamanho de obra.js | 175 KB | 10.3 KB |
| Módulos no caminho da geração (alcançáveis de obra.js) | — | 111 |

Módulos fora do caminho da geração (usados pela análise de texto do site, pela API ou sem uso): ablacao.js, alinhamento-semantico.js, alma-corpo.js, analiseobra.js, armazenamento.js, arvore.js, assistente-importacao.js, atos-de-fala.js, autoridade.js, avaliacao-humana.js, backup-obra.js, benchmark-agencia.js, benchmark-literario.js, biblioteca.js, blocos/biblioteca-cena.js, blocos/biblioteca-desfecho.js, blocos/biblioteca-moldura.js, blocos/biblioteca-sequela.js, blocos/biblioteca-viradas.js, blocos/biblioteca.js, blocos/esquema.js, blocos/estado.js, blocos/motor.js, blocos/troca.js, blocos/variaveis.js, busca-hibrida.js, cadeia-causal.js, calibracao-humana.js, camadas-canone.js, camadas-tabelas-lexico.js, camadas-tabelas.js, camadas.js, canone-base.js, canone-compilar.js, canone-crossover.js, canone.js, casar.js, catalogo.js, catalogos/bibliotecas.js, centering.js, classes.js, comandos-revisao.js, combinacoes.js, comparar-fatos-texto.js, composicao-dados.js, composicao.js, conceitos-novos.js, confianca-gradual.js, confirmacao.js, confronto-texto.js, conjugar.js, contagem.js, continuidade.js, contratos-canonicos.js, contratos-mn.js, contratos.js, conversao-universos.js, correferencia.js, curvas-genero.js, dados/calibracao-humana.js, dados/camadas-composicao.js, dados/universo-bleach.js, dados/universo-jujutsu-kaisen.js, dados/universo-naruto.js, dados/universo-one-piece.js, dados/universos-procedurais.js, dados/valencias-2.js, dados/valencias.js, decisao-acessivel.js, deliberacao-bdi.js, detectores/index.js, diagnostico-obra.js, diferidos.js, direcao-retroalimentada.js, diversidade-niveis.js, dramaturgia.js, edicao-ramo.js, emergencia.js, emocao-avaliada.js, emocoes-multitemporais.js, emocoes.js, entidades.js, epistemico.js, equivalencia-texto.js, escala-semantica.js, estrutura.js, eventos.js, expressao-referencial.js, fabula-discurso.js, faccoes.js, ficha-personagem.js, ficha.js, fidelidade.js, fila-fora-de-cena.js, final-autoral.js, fora-de-cena.js, frames.js, funcao-cena.js, futuros-alternativos.js, gramatica.js, guarda-canonica.js, historia-fato.js, htn-niveis.js, htn-operadores.js, index-mn.js, index.js, indice-frio.js, inferencia.js, informacao-leitor.js, inspetor-obra.js, intencoes.js, intercambio-obra.js, interesse-janelas.js, ipocl.js, kb-conceitos.js, leitorseres.js, lexico-grande.js, lexico.js, lote-duravel.js, lote-editorial.js, lote-worker-alvo.js, lote-worker.js, lotes.js, memoria-contratos.js, memoria-leitor.js, memoria-niveis.js, mente-motivacional.js, modelos-json.js, ngramas-kn.js, niveis-detalhe.js, obrigacoes-futuras.js, observabilidade.js, opcoes-ambiente.js, operadores-criativos.js, oracao.js, orcamento-memoria.js, ordem-relato.js, pacote-editorial.js, pcfg.js, perfil-editorial.js, perfil-linguistico.js, perfis-estilo.js, perfis-extensos.js, perfis-piloto.js, pergunta-resposta.js, personagens.js, perspectivas.js, planejador.js, plano-hierarquico.js, planos-concorrentes.js, preparacao-pagamento.js, preprocessar.js, previa-impacto.js, previsao-transmigrado.js, procedural/catalogo-entidades.js, procedural/catalogo.js, procedural/entidades-narrativas.js, procedural/escalas.js, procedural/memoria.js, procedural/montagem.js, procedural/movimentos-entidades.js, procedural/movimentos.js, procedural/nucleos-1.js, procedural/nucleos-2.js, procedural/nucleos-3.js, procedural/nucleos-4.js, procedural/nucleos-5.js, procedural/nucleos-6.js, procedural/nucleos-entidades-1.js, procedural/nucleos-entidades-2.js, procedural/nucleos-universo.js, procedural/nucleos.js, procedural/planejador.js, procedural/relacoes.js, procedural/troca.js, procedural/universo.js, progressao-poder.js, projecao-custo.js, projecoes-incrementais.js, proposicoes.js, re.js, recuperacao-cena.js, recuperacao-hibrida.js, registro.js, reparo.js, repeticao-situacao.js, replanejamento.js, resumos-reversiveis.js, retcon.js, revisao-discursiva.js, segmentar.js, sentido.js, sentidos.js, subtexto.js, subtramas.js, sugestoes.js, taxonomia3.js, temporal.js, tipos.js, transferencia.js, valencia.js, verificadores.js, viagem-mundos.js, vida-emocional.js, vinculo-frases.js, viradas-obra.js, voz-interlocutor.js.

## Módulos

| Módulo | Linhas | KB | Exportações | Importado por | Na geração | Responsabilidade declarada |
|---|---:|---:|---:|---:|---|---|
| index.js | 867 | 54.3 | 10 | 0 | não | T16–T19 · Contexto entre frases, transições, API pública e camada de IA opcional. |
| camadas.js | 814 | 47.7 | 1 | 2 | não | Norma C · reconhecimento das 5 camadas da narrativa. |
| camadas-tabelas.js | 786 | 48.2 | 10 | 2 | não | Motor narrativo — v5.47 · P15-A-01: camadas-tabelas.js — declarações de camadas.js que não dependem do resto do módulo |
| escritor.js | 782 | 49.8 | 17 | 5 | sim | Escritor determinístico: da ficha à história. |
| prosa.js | 680 | 49.9 | 29 | 10 | sim | Motor narrativo — v1.7 · Gramática de frase (prosa composicional). |
| procedural/movimentos.js | 676 | 42.4 | 8 | 2 | não | Motor procedural — BP-B02: movimentos compartilhados, escritos para o motor. |
| lexico-grande.js | 675 | 35.5 | 27 | 14 | não | Léxico grande: mais de 300 mil verbetes do português com classe gramatical e categoria de sentido. |
| mundo.js | 588 | 53.3 | 14 | 5 | sim | Motor narrativo — v2.1 · O mundo como banco de dados (Parte 25). |
| memoria.js | 515 | 49.5 | 11 | 12 | sim | Fase 3 da especificação v4 · memória hierárquica, recuperação por relevância, consolidação, epistemologia e |
| eventos.js | 509 | 29.3 | 3 | 1 | não | E1–E9 · Acontecimentos (eventos) da história. |
| biblioteca.js | 475 | 32.9 | 2 | 3 | não | L1–L9 · Biblioteca de palavras por função e subtipo. |
| narrativa.js | 474 | 45.5 | 12 | 5 | sim | Fase 5 · inteligência narrativa (seções 27, 29, 32–35 e 57 da especificação v4). |
| camadas-dados.js | 436 | 38.6 | 30 | 7 | sim | Norma C · tabelas das 5 camadas da narrativa. |
| nucleo.js | 394 | 47.8 | 2 | 11 | sim | Fase 2 da especificação v4 · núcleo semântico. |
| enredo.js | 379 | 38.3 | 2 | 6 | sim | Motor narrativo — v1.8 · Enredo por objetivos (esqueleto do piloto; termos canônicos em piloto.js). |
| obra-base.js | 358 | 36.1 | 2 | 14 | sim | Motor narrativo — v5.47 · P15-A-01: a base de obra.js (tabelas, moldes e auxiliares do nível do módulo), separada |
| procedural/planejador.js | 349 | 33.5 | 1 | 1 | não | Motor procedural — BP-E01 a BP-E03: a história montada só com blocos compostos. |
| agentes-fabrica-funcoes-01.js | 347 | 43.9 | 2 | 1 | sim | Motor narrativo — v5.47 · P15-A-01: agentes-fabrica-funcoes-01 — parte de criarAgentes (agentes.js), movida para um módulo próprio. |
| obra-capitulo-03.js | 343 | 54.5 | 3 | 1 | sim | Motor narrativo — v5.47 · P15-A-01: obra-capitulo-03 — parte de gerarObra (obra.js), movida para um módulo próprio. |
| afeto.js | 338 | 25.2 | 7 | 4 | sim | Afeto — emoção, humor e temperamento de cada personagem (Parte 23, faixa 159). |
| obra-capitulo-02.js | 329 | 49.4 | 3 | 1 | sim | Motor narrativo — v5.47 · P15-A-01: obra-capitulo-02 — parte de gerarObra (obra.js), movida para um módulo próprio. |
| acordos.js | 325 | 28.9 | 20 | 5 | sim | Acordos como entidade do núcleo (seção 148, P18-E-01). |
| sugestoes.js | 321 | 19 | 3 | 1 | não | Sugestões durante a escrita, por regra (sem IA, instantâneas). |
| obra-preparo-01.js | 310 | 47.7 | 4 | 1 | sim | Motor narrativo — v5.47 · P15-A-01: obra-preparo-01 — parte de gerarObra (obra.js), movida para um módulo próprio. |
| estrutura.js | 294 | 18.5 | 2 | 2 | não | Motor narrativo — v1.4 · Estrutura em níveis: arco ⊃ ato ⊃ sequência ⊃ cena ⊃ beat. |
| procedural/catalogo.js | 290 | 17.6 | 7 | 6 | não | Motor procedural — BP-A03: o catálogo das 226 funções do documento "Funções de bloco para qualquer narrativa". |
| prosa-tabelas.js | 290 | 17.8 | 1 | 2 | sim | Motor narrativo — v5.47 · P15-A-01: prosa-tabelas.js — declarações de prosa.js que não dependem do resto do módulo |
| continuidade.js | 281 | 19.3 | 5 | 2 | não | Motor narrativo — v1.5 · Continuidade: o mundo da história como entidades com componentes (modelo ECS). |
| dramaturgia.js | 272 | 20.8 | 18 | 2 | não | Motor narrativo — v5.39 · P18-K-01: do motivo ao drama. O conflito nasce de objetivos incompatíveis, e a aposta é dita antes. |
| acoes.js | 270 | 35.3 | 16 | 7 | sim | Motor narrativo — v4.8 · Linguagem universal de ações (P03-B, seção 33 da especificação mestra). |
| dialogo.js | 268 | 27.8 | 9 | 6 | sim | Fase 6 · diálogos com estado, voz individual e subtexto (seções 41, 42 e 43). |
| catalogos/index.js | 260 | 33.2 | 10 | 5 | sim | Catálogos do abstrato ao concreto (Parte 24, faixas 167–173). Todos os esquemas foram escritos para o motor. |
| obra-capitulo-05.js | 259 | 49 | 3 | 1 | sim | Motor narrativo — v5.47 · P15-A-01: obra-capitulo-05 — parte de gerarObra (obra.js), movida para um módulo próprio. |
| agentes-fabrica-funcoes-02.js | 256 | 34.3 | 2 | 1 | sim | Motor narrativo — v5.47 · P15-A-01: agentes-fabrica-funcoes-02 — parte de criarAgentes (agentes.js), movida para um módulo próprio. |
| objetivos.js | 254 | 22.8 | 12 | 5 | sim | Motor narrativo — v1.8 · Objetivos (o que cada um quer, precisa, prometeu) e o ciclo de vida deles. |
| seres.js | 253 | 23.2 | 23 | 9 | sim | Motor narrativo — v2.2 · Seres e coisas: atributos, comportamentos, herança e polimorfismo (Parte 26). |
| procedural/universo.js | 251 | 24 | 10 | 3 | não | Motor procedural — programa UC: o universo de uma franquia da base canônica dentro da história procedural. |
| procedural/entidades-narrativas.js | 247 | 22.7 | 14 | 3 | não | Motor procedural — programa EN: entidades narrativas além de personagens e lugares. |
| procedural/nucleos-5.js | 244 | 21.5 | 1 | 1 | não | Motor procedural — BP-B07: núcleos das famílias 12 a 15 (ritmo, cotidiano, fanfic, tema), escritos para o motor. |
| armazenamento.js | 243 | 31.3 | 7 | 2 | não | Motor narrativo — v4.2 · Armazenamento hierárquico (P02-A/P02-B, seção 24). |
| procedural/nucleos-2.js | 239 | 21.7 | 1 | 1 | não | Motor procedural — BP-B04: núcleos das famílias 4 a 6 (objetivo, ação, desfechos), escritos para o motor. |
| arcos-narrativos.js | 238 | 23.1 | 7 | 3 | sim | Motor narrativo — v4.71 · P07-A-01: arcos narrativos simultâneos, de vários tipos e escalas (seções 62 e 63). |
| saga.js | 238 | 21.5 | 1 | 4 | sim | Saga — motivos decidem o enredo em obras longas (Parte 24, faixas 174–176). |
| detectores/index.js | 235 | 11.8 | 9 | 2 | não | T8–T15 · Os 8 detectores, um por função do narrador. |
| dimensoes.js | 234 | 25.1 | 12 | 5 | sim | De onde cada dimensão é calculada (documentação e teste leem daqui). |
| causal.js | 232 | 25.5 | 5 | 7 | sim | Fase 5 · grafo causal e consequências em cascata (seções 30 e 31 da especificação v4). |
| morfologia.js | 231 | 18.8 | 13 | 16 | sim | Fase 6 · morfologia do português do Brasil (seção 36: verbos irregulares e particularidades do PB). |
| procedural/nucleos-1.js | 229 | 21.2 | 1 | 1 | não | Motor procedural — BP-B03: núcleos das famílias 1 a 3 (estrutura, mundo, personagem), escritos para o motor. |
| serializacao.js | 222 | 20.8 | 12 | 39 | sim | Motor narrativo — v4.3 · Serialização de grafos de estado (P02-D, BUG-030). |
| combinacoes.js | 220 | 19.7 | 10 | 1 | não | Parte 29 · léxico combinatório: com quem cada palavra se combina. |
| entidades.js | 219 | 10.5 | 1 | 1 | não | Reconhece o mundo da história: personagens (com e sem nome), criaturas, lugares, objetos, |
| procedural/nucleos-3.js | 219 | 19.6 | 1 | 1 | não | Motor procedural — BP-B05: núcleos das famílias 7 e 8 (interioridade, relações e romance), escritos para o motor. |
| procedural/nucleos-4.js | 219 | 19.2 | 1 | 1 | não | Motor procedural — BP-B06: núcleos das famílias 9 a 11 (informação, antagonismo, viradas), escritos para o motor. |
| discurso.js | 218 | 20 | 11 | 5 | sim | Fase 6 · planejador de discurso e correferência (seções 37 e 40). |
| aprendizado.js | 216 | 18.1 | 19 | 4 | sim | Motor narrativo — v4.0 · Aprendizado por feedback (Fase 8, seção 52). |
| criticas.js | 216 | 29.3 | 7 | 6 | sim | Fase 7 · os 24 críticos especializados (seção 48) e a separação entre restrição obrigatória e preferência (seção 49). |
| agentes-fabrica-01.js | 215 | 17.7 | 20 | 1 | sim | Motor narrativo — v5.47 · P15-A-01: agentes-fabrica-01 — parte de criarAgentes (agentes.js), movida para um módulo próprio. |
| blocos/motor.js | 215 | 17.5 | 6 | 2 | não | Motor de blocos — BL-C03 a BL-C07: vinculação, seleção, faixa de palavras, dramaturgia e rastro. |
| pacotes.js | 210 | 21.7 | 12 | 7 | sim | Motor narrativo — v4.0 · Pacotes de universo (Fase 8, seção 61). |
| multiverso.js | 209 | 17.9 | 10 | 5 | sim | Motor narrativo — v4.0 · Multiverso e fidelidade canônica (Fase 8, seções 62 e 63). |
| obra-preparo-02.js | 207 | 39.7 | 5 | 1 | sim | Motor narrativo — v5.47 · P15-A-01: obra-preparo-02 — parte de gerarObra (obra.js), movida para um módulo próprio. |
| frames.js | 206 | 24 | 13 | 1 | não | Motor narrativo — v4.38 · P09-A: frames semânticos (seção 83). |
| rede.js | 203 | 16.2 | 2 | 4 | sim | Parte 28 · a rede: a camada 1 (operações narrativas) dentro do gerador. |
| motivos.js | 202 | 18.2 | 5 | 12 | sim | Motivos — do abstrato ao concreto (Parte 23, faixas 153–155). |
| procedural/nucleos-entidades-1.js | 200 | 14.6 | 1 | 1 | não | Motor procedural — EN-D01 a EN-D04: núcleos das famílias 16 (objetos), 17 (veículos), 18 (criaturas e espécies) e |
| nucleo-tabelas.js | 194 | 21.6 | 14 | 2 | sim | Motor narrativo — v5.47 · P15-A-01: nucleo-tabelas.js — declarações de nucleo.js que não dependem do resto do módulo |
| coletivos.js | 190 | 17.7 | 12 | 6 | sim | Motor narrativo — v4.36 · P05-G: agentes coletivos (organizações, clãs, conselhos, facções). |
| classes.js | 188 | 13.9 | 3 | 3 | não | Classes de palavras e papel semântico de cada palavra na narração. |
| segmentar.js | 187 | 6.3 | 3 | 2 | não | T5 · Divide o texto em parágrafos e frases, guardando as posições no texto original. |
| criatividade.js | 186 | 15.5 | 14 | 5 | sim | Motor narrativo — v4.0 · Criatividade combinatória e conteúdo novo (Fase 8, seções 55 e 56). |
| personagens.js | 185 | 11.8 | 1 | 1 | não | Identificação de personagens. |
| qualidade.js | 180 | 9.6 | 9 | 6 | sim | Qualidade do texto (v1.7): medidas objetivas comparadas a uma faixa de prosa humana. |
| cenas.js | 179 | 17.8 | 11 | 2 | sim | Motor narrativo — v4.43 · P06-F: cenas funcionais (seção 60) — contrato de cena, funções de cena e beats. |
| temas.js | 177 | 12.2 | 4 | 4 | sim | Temas e motivos (seção 71 · P07-G-01). |
| canone-base.js | 173 | 18.5 | 15 | 4 | não | Motor narrativo — CA-C01, CA-C05, CA-C07: base canônica por franquia (formato 1). |
| fora-de-cena.js | 173 | 13.7 | 1 | 1 | não | Motor narrativo — v4.42 · P05-H: simulação fora de cena com agendamento (seção 53). |
| criterios.js | 170 | 14.1 | 7 | 9 | sim | Critérios de avaliação (seção 144, P18-A-02) — separados das fontes motivacionais. |
| enredo-generico.js | 170 | 22.1 | 2 | 2 | sim | Motor narrativo — v4.45 · BUG-024: enredo genérico, sem o esqueleto do piloto. |
| psicologia.js | 170 | 13.9 | 10 | 4 | sim | Motor narrativo — v4.37 · P05-C: psicologia computacional multicamadas (seções 47 e 48). |
| blocos/esquema.js | 169 | 15.4 | 21 | 3 | não | Motor de blocos — BL-A01, BL-A02: o contrato do bloco. |
| emocoes.js | 167 | 13.5 | 2 | 2 | não | Leitor de emoções, motivos, gatilhos, oposição, obstáculos e necessidade em QUALQUER texto (Parte 23, faixa 161). |
| catalogo.js | 166 | 15.5 | 4 | 4 | não | Catálogo do mundo narrativo: o que existe na história, por categoria e subtipo. |
| pontuacao.js | 165 | 17.8 | 10 | 6 | sim | Fase 7 · pontuação multidimensional (seção 50), restrições obrigatórias (49) e calibração das métricas. |
| agentes-base.js | 161 | 14 | 7 | 5 | sim | Motor narrativo — v5.47 · P15-A-01: a base de agentes.js (tabelas e auxiliares do nível do módulo), separada |
| analiseobra.js | 161 | 10.1 | 4 | 2 | não | Motor narrativo — v1.7 · Análise da obra (forma + narratologia). |
| fabula-discurso.js | 159 | 14.1 | 6 | 1 | não | Motor narrativo — v4.49 · P08-A: separação entre fábula e discurso (seção 73). |
| lexico.js | 159 | 9.6 | 24 | 6 | não | Listas de palavras usadas pelas heurísticas (português do Brasil). |
| casar.js | 158 | 6.2 | 4 | 1 | não | Casa uma frase com a biblioteca: palavras, formas verbais e locuções de várias palavras. |
| obra.js | 150 | 10.3 | 5 | 6 | sim | MN-H09: palavras do corpo do capítulo (sem a linha do título), contadas no texto final, depois da revisão. |
| deliberador.js | 146 | 12.4 | 11 | 4 | sim | Deliberador único (seção 147, P18-D-01): o mesmo caminho de decisão para personagem, criatura, agente coletivo e narrador. |
| htn-niveis.js | 146 | 13.7 | 5 | 1 | não | Motor narrativo — v4.39 · P06-A: planejamento hierárquico em níveis, com horizonte móvel (seção 55). |
| fontes.js | 143 | 17.7 | 6 | 10 | sim | Fontes motivacionais (seção 144, P18-A-01) — O QUE move o agente; o COMO ele julga fica em criterios.js. |
| sintaxe.js | 142 | 11.1 | 16 | 6 | sim | Fase 6 · gramática composicional (seção 36): a frase sai de estruturas com traços, não de um molde fechado. |
| recuperacao-hibrida.js | 141 | 10.1 | 5 | 1 | não | Motor narrativo — v4.31 · P04-B: recuperação associativa híbrida (léxica, semântica, estrutural e causal). |
| leitor-informacional.js | 139 | 12.4 | 9 | 3 | sim | O que o leitor espera de uma tentativa em cada fase do arco (antes de ver o que acontece nele). |
| obra-capitulo-04.js | 138 | 27.6 | 3 | 1 | sim | Motor narrativo — v5.47 · P15-A-01: obra-capitulo-04 — parte de gerarObra (obra.js), movida para um módulo próprio. |
| cadeia-narrativa.js | 136 | 14.2 | 13 | 3 | sim | Motor narrativo — CA-A02 e CA-A03: a cadeia causal narrativa (análise em docs/desenvolvimento/ANALISE_CADEIA_CAUSAL.md). |
| gatilhos.js | 136 | 10.8 | 4 | 5 | sim | Motor narrativo — CA-B01 e CA-B05: gatilhos em níveis, do abstrato ao concreto. |
| diretor.js | 134 | 11.1 | 10 | 4 | sim | O narrador como diretor dramático (seção 150, P18-G-01). |
| procedural/nucleos-entidades-2.js | 131 | 9.4 | 1 | 1 | não | Motor procedural — EN-D05 a EN-D07: núcleos das famílias 20 (entidades e o sobrenatural), 21 (poderes e técnicas) e |
| obstaculos.js | 128 | 13.4 | 5 | 4 | sim | Obstáculos passivos, oposição ativa e gatilhos (Parte 23, faixas 156–158). |
| porques.js | 128 | 8.8 | 9 | 6 | sim | Cadeias de porquês (seção 145, P18-B-01): toda intenção voluntária tem um motivo, e todo motivo tem motivo, até uma raiz. |
| memoria-contratos.js | 127 | 12.4 | 5 | 1 | não | Motor narrativo — v4.21 · P04-A-01 · contratos das 15 camadas de memória (seção 37 da especificação mestra). |
| sentido.js | 126 | 6.5 | 3 | 4 | não | Leitor por protótipos: entende o sentido de uma frase comparando-a com frases-exemplo rotuladas. |
| espaco-tempo.js | 124 | 9.5 | 11 | 3 | sim | Motor narrativo — v4.24 · P03-E · espaço e tempo no núcleo. |
| paralelos.js | 124 | 11.8 | 5 | 3 | sim | Paralelismos e contrastes entre arcos (seção 71 · P07-G-02). |
| camadas-tabelas-lexico.js | 119 | 12.7 | 1 | 2 | não | Motor narrativo — v5.47 · P15-A-01: camadas-tabelas-lexico.js — declarações de camadas-tabelas.js que não dependem do resto do módulo |
| procedural/nucleos-universo.js | 119 | 8.7 | 1 | 2 | não | Motor procedural — UC-D04: núcleos que citam o universo da franquia (valores de universo.js), para qualquer franquia |
| blocos/estado.js | 118 | 8 | 7 | 2 | não | Motor de blocos — BL-C01, BL-C02: o estado do mundo e a causa e consequência entre blocos. |
| frio.js | 116 | 10.2 | 3 | 3 | sim | Motor narrativo — v4.6 · Armazenamento frio síncrono (BUG-031). |
| mente-motivacional.js | 114 | 8.9 | 5 | 1 | não | Teoria da mente motivacional (seção 149, P18-F-01): o que cada um acredita que os outros QUEREM e POR QUÊ. |
| obra-fecho-01.js | 114 | 23.6 | 3 | 1 | sim | Motor narrativo — v5.47 · P15-A-01: obra-fecho-01 — parte de gerarObra (obra.js), movida para um módulo próprio. |
| semantica.js | 114 | 9 | 6 | 9 | sim | Fase 6 · diversidade semântica, léxico combinatório na seleção e modelo de linguagem não neural (seções 38, 39, 46). |
| avaliacao-humana.js | 113 | 9.5 | 8 | 1 | não | v4.64 · BUG-034 (seções 101 e 105): validação humana da calibração dos avaliadores. |
| index-mn.js | 113 | 11.4 | 0 | 1 | não | Motor narrativo — exportações do programa MN (separadas do index.js para manter cada arquivo abaixo de 60 KB). |
| ficha.js | 112 | 12.6 | 7 | 1 | não | Ficha de agente em JSON (seção 152, P18-I-02): personagem, criatura, narrador e coletivo, validados por esquema, com |
| preprocessar.js | 112 | 4.3 | 6 | 8 | não | T6 · Pré-processamento: palavras, tempos verbais e personagens. |
| canone-crossover.js | 110 | 11.7 | 3 | 1 | não | Motor narrativo — CA-G01 e CA-G02: compatibilidade entre sistemas de poder e compilação de crossover. |
| perguntas-narrativas.js | 110 | 12.3 | 3 | 3 | sim | Atualiza o registro depois do capítulo `cap`. `arcos`: os do registro de arcos (exportados, com perguntas); `objetivo(id)`: |
| planejador.js | 109 | 8.4 | 5 | 1 | não | Motor narrativo — v4.23 · P05-B · planejador A* sobre os operadores declarativos da linguagem de ações. |
| pacote-v2.js | 107 | 12 | 5 | 3 | sim | Motor narrativo — MN-C01: formato 2 do pacote de universo (entrada externa versionada) e conversor do formato 1. |
| lote-duravel.js | 104 | 13.4 | 2 | 2 | não | Motor narrativo — MN-M03: lote durável. Arquivos externos são gravados com nome versionado (nunca por cima da versão |
| blocos/biblioteca-viradas.js | 103 | 17.6 | 1 | 1 | não | Motor de blocos — BL-B05: blocos de virada e relação (revelação, acordo, traição, perda, reconciliação, crise e resolução), escritos para o motor. |
| metas.js | 103 | 9.5 | 6 | 4 | sim | Parte 29 · objetivos com peso, aposta e urgência; oposição com papéis e objetivos próprios; ponto de vista. |
| criticos.js | 102 | 8.1 | 5 | 5 | sim | v2.6 · críticos especializados (seção 48 da especificação), primeira leva. |
| contratos.js | 101 | 7.6 | 8 | 1 | não | Motor narrativo — v4.7 · Contratos semânticos (P03-A, seções 31 e 32 da especificação mestra). |
| gramatica.js | 100 | 7.5 | 2 | 1 | não | Motor narrativo — v5.31 · P09-B-01: realização pela gramática, de intenção a frame, sintaxe e morfologia. |
| procedural/relacoes.js | 100 | 10 | 9 | 2 | não | Motor procedural — BP-C01 a BP-C03: relações, correlações, fios e ramificações entre as 226 funções. |
| retorica.js | 100 | 7.9 | 7 | 3 | sim | v4.61 · BUG-027 / seção 77 — intensidade retórica fundamentada. |
| revisao.js | 100 | 10.7 | 3 | 3 | sim | Fase 7 · autorrevisão em várias passagens (seção 51), reescrita controlada e seleção de candidatos (seção 47). |
| inferencia.js | 99 | 7.7 | 3 | 1 | não | Motor narrativo — v4.13 · Motor de inferência com justificativa (P03-F, seção 36 da especificação mestra). |
| atributos.js | 98 | 8.7 | 7 | 4 | sim | Registro de atributos em famílias, declarado em dados (seção 152, P18-I-01). |
| catalogos/vocab.js | 97 | 11.7 | 4 | 2 | sim | Vocabulário curado dos catálogos (Parte 24, C4–C7). Escrito para o motor: palavras comuns, com gênero e número, |
| procedural/catalogo-entidades.js | 96 | 9.6 | 4 | 4 | não | Motor procedural — EN-D01 a EN-D07: as 60 funções de entidades (famílias 16 a 22), além das 226 do documento. |
| canone-compilar.js | 95 | 12.7 | 1 | 2 | não | Motor narrativo — CA-C04 e CA-C06: compilar a base canônica de uma franquia num pacote jogável. |
| teoria-mente.js | 95 | 7.3 | 2 | 3 | sim | Motor narrativo — v4.41 · P05-E: teoria da mente configurável (crenças sobre crenças, seção 50). |
| blocos/biblioteca-sequela.js | 94 | 15.6 | 1 | 1 | não | Motor de blocos — BL-B04: blocos de sequela (reação, dilema e decisão), escritos para o motor. |
| conjugar.js | 94 | 6.5 | 3 | 7 | não | L3 · Conjugador simples do português (o suficiente para reconhecer verbos na narração). |
| memoria-leitor.js | 94 | 7.6 | 3 | 1 | não | Motor narrativo — v4.33 · P04-E: memória do leitor. |
| perfil-linguistico.js | 94 | 8.1 | 6 | 1 | não | Motor narrativo — v5.43 · P10-D-01: perfil linguístico por personagem. |
| blocos/biblioteca-cena.js | 93 | 15.3 | 1 | 1 | não | Motor de blocos — BL-B02: blocos de cena (objetivo, tentativa, obstáculo, confronto e clímax), escritos para o motor. |
| catalogos/bibliotecas.js | 92 | 9 | 8 | 1 | não | Motor narrativo — v5.32 · KB-D-01: bibliotecas de situações, conflitos e dilemas com pré-condições. |
| obra-capitulo-06.js | 91 | 16 | 4 | 1 | sim | Motor narrativo — v5.47 · P15-A-01: obra-capitulo-06 — parte de gerarObra (obra.js), movida para um módulo próprio. |
| taxonomia3.js | 90 | 5.7 | 5 | 2 | não | Terceiro nível da taxonomia: subtipos dos subtipos. |
| consolidacao.js | 89 | 8.5 | 4 | 3 | sim | Motor narrativo — v4.30 · P04-C: consolidação em níveis (cena → capítulo → arco → saga → obra). |
| procedural/escalas.js | 89 | 6.5 | 13 | 5 | não | Motor procedural — BP-A02 e BP-B01: escalas, camadas e o bloco composto. |
| contratos-mn.js | 87 | 8.6 | 7 | 2 | não | Motor narrativo — MN-A05: contratos de domínio (Evento, Estado, Cena, Plano, Fato, Capítulo, Salvo) com validação de |
| procedural/nucleos-6.js | 86 | 8.3 | 1 | 1 | não | Motor procedural — núcleos a mais para as funções que entram em toda tentativa (sequência), escritos para o motor. |
| procedural/montagem.js | 85 | 5.8 | 8 | 3 | não | Motor procedural — BP-B01 e BP-B08: monta um bloco composto e conta quantos blocos distintos cada função tem. |
| catalogos/esquema.js | 83 | 5 | 2 | 1 | sim | Motor de catálogos por esquema (Parte 24, faixa 167). |
| revisao-discursiva.js | 83 | 6.9 | 5 | 1 | não | Motor narrativo — v5.46 · P11-D-01: revisão discursiva (ordem, foco, transições). |
| atos-fala.js | 82 | 9.7 | 4 | 3 | sim | Motor narrativo — v5.28 · P10-B-01: os 26 atos de fala (seção 92) com conteúdo, intenção, destinatário, |
| schema.js | 82 | 2.5 | 4 | 3 | sim | T1 · Esquema de saída do motor. |
| arcos.js | 80 | 6.6 | 8 | 4 | sim | Motor narrativo — v2.1 · As seis formas de arco emocional. |
| comandos-revisao.js | 80 | 8.6 | 1 | 1 | não | Motor narrativo — v5.74 · MN-K02: comandos escritos de revisão com gramática restrita. |
| dramaturgia-geracao.js | 79 | 6.1 | 6 | 2 | sim | Motor narrativo — v5.72 · MN-G09: a dramaturgia da v5.39–5.47 ligada à geração do piloto. |
| blocos/biblioteca-desfecho.js | 78 | 13.1 | 1 | 1 | não | Motor de blocos — BL-B03: blocos de desfecho (sim; sim, mas; não; não, e pior), escritos para o motor. |
| conceitos-novos.js | 78 | 5.3 | 4 | 1 | não | Motor narrativo — v5.35 · P12-C-01: conceito novo integrado à ontologia e à memória. |
| procedural/movimentos-entidades.js | 77 | 4.2 | 1 | 1 | não | Motor procedural — EN-D01 a EN-D07: desdobramento das famílias 16 a 22 (a camada que focaliza o que o núcleo abriu). |
| blocos/variaveis.js | 76 | 4.5 | 7 | 3 | não | Motor de blocos — BL-A03: a linguagem de variáveis dos blocos, com concordância. |
| composicao.js | 76 | 6.4 | 4 | 2 | não | Motor narrativo — v5.30 · P13-B-01: composição declarativa de universo + gênero + premissa + sistema (+ estilo). |
| dados/atributos.js | 75 | 8.6 | 2 | 3 | sim | Registro de atributos do agente (seção 152, P18-I-01) — DADOS. |
| blocos/biblioteca-moldura.js | 74 | 12.3 | 1 | 1 | não | Motor de blocos — BL-B01: blocos de moldura (abertura, apresentação, transição e fecho), escritos para o motor. |
| emocoes-multitemporais.js | 72 | 6.7 | 3 | 3 | não | Motor narrativo — v4.41 · P05-D: emoções em quatro escalas de tempo, avaliação OCC e regulação (seção 49). |
| inspetor-obra.js | 72 | 10.1 | 2 | 1 | não | Motor narrativo — MN-N06: inspetor por cena, personagem, objeto, relação e arco, o mesmo para o painel do site e para a |
| operadores-criativos.js | 72 | 9.3 | 3 | 1 | não | Motor narrativo — v5.30 · P12-B-01: os 15 operadores criativos da seção 105, sobre estruturas semânticas. |
| ablacao.js | 70 | 5.6 | 6 | 1 | não | Motor narrativo — v5.47 · P17-A-01: ablação de cada subsistema. |
| deliberacao-bdi.js | 69 | 7.5 | 5 | 2 | não | Motor narrativo — MN-O02: deliberação por crenças, desejos e intenções com utilidade, só entre alternativas factíveis. |
| intencoes.js | 67 | 4.5 | 1 | 2 | não | Motor narrativo — v1.8 · Leitor de intenções (objetivos em qualquer texto). |
| replanejamento.js | 66 | 5.5 | 2 | 1 | não | Motor narrativo — v4.40 · P06-E: replanejamento autônomo (seção 59). |
| tipos.js | 65 | 5.2 | 3 | 1 | não | Motor narrativo — v5.47 · P15-A-02: tipos formais da seção 120, em JSDoc, com validação de esquema. |
| diagnostico-obra.js | 64 | 6.8 | 1 | 1 | não | Motor narrativo — MN-L06: diagnóstico de uma obra em geração, o mesmo para o painel do site e para a CLI. Recebe o que |
| focalizacao.js | 64 | 5.7 | 2 | 4 | sim | Fase 6 · ponto de vista de verdade (seção 45): o focalizador decide o que pode ser narrado, e o pensamento do |
| subtexto.js | 64 | 5.7 | 3 | 1 | não | Motor narrativo — v5.37 · P10-C-01: literal × intenção × emoção demonstrada, com evasiva e ironia decididas pela teoria da mente. |
| blocos/troca.js | 63 | 5.4 | 3 | 1 | não | Motor de blocos — BL-D03: formato de troca para o Claude criar blocos novos. |
| orcamentos.js | 63 | 4.3 | 5 | 3 | sim | Motor narrativo — v5.27 · P15-D-01: orçamentos adaptativos por subsistema, com comportamento seguro. |
| autoridade.js | 62 | 5.7 | 6 | 1 | não | Motor narrativo — MN-D01: autoridade de cada campo do estado. Para cada campo: quem é a fonte da verdade (núcleo, |
| ngramas-kn.js | 62 | 4.7 | 3 | 1 | não | Motor narrativo — v5.42 · P09-D-01: n-gramas com Kneser-Ney modificado (Chen e Goodman) para escolher realizações. |
| registro.js | 62 | 1.7 | 3 | 2 | não | T7 · Registro de detectores. |
| verificadores.js | 61 | 6.1 | 6 | 1 | não | Motor narrativo — v5.46 · P16-B-01: verificadores estruturais de concordância, regência, crase e colocação |
| agentes.js | 60 | 8.8 | 1 | 7 | sim | MN-G09 |
| obrigacoes-futuras.js | 60 | 7.1 | 0 | 1 | não | Motor narrativo — MN-N05: obrigações futuras com disparador por condição, guardadas no diário durável. |
| previa-impacto.js | 60 | 6.1 | 0 | 2 | não | Motor narrativo — MN-N07: explicar, antes de fazer, o que acontece se um acontecimento for desfeito ou substituído. |
| obra-funcoes-01.js | 59 | 9.8 | 3 | 1 | sim | Motor narrativo — v5.47 · P15-A-01: obra-funcoes-01 — parte de gerarObra (obra.js), movida para um módulo próprio. |
| tempo.js | 59 | 4.5 | 5 | 4 | sim | Motor narrativo — v2.3 · Relógio da história e distâncias (Parte 27, T1–T6, P1). |
| arvore.js | 57 | 4.2 | 5 | 2 | não | Motor narrativo — v5.42 · P09-C-01: concordância e regência pela árvore (não por regex). |
| correferencia.js | 57 | 3.6 | 2 | 2 | não | Motor narrativo — v1.6 · Correferência: quem é "ele", "ela", "o albino", "a ladra". |
| edicao-ramo.js | 57 | 6 | 0 | 2 | não | Motor narrativo — MN-I04: separa edição superficial de alteração factual. Cada cena tem um histórico de versões de |
| leitorseres.js | 57 | 4.9 | 1 | 1 | não | Motor narrativo — v2.2 · Leitor de comportamentos (Parte 26): confere num texto qualquer se cada coisa faz o que a |
| ipocl.js | 56 | 4.3 | 4 | 1 | não | Motor narrativo — v4.40 · P06-B: intenção do autor × intenção do personagem (princípios do IPOCL, Riedl & Young). |
| intencao-autoral.js | 54 | 4.5 | 2 | 3 | sim | Intenção autoral × motivação do personagem (seção 150, P18-G-03): o narrador não força ação sem motivo suficiente. |
| calibracao-humana.js | 53 | 5 | 3 | 2 | não | Motor narrativo — v5.43 · P11-F-01: calibração com textos reais, não só com estragos. |
| fidelidade.js | 53 | 5.3 | 2 | 1 | não | Motor narrativo — v5.45 · P18-J-04: verificação de fidelidade da pós-edição por IA. |
| kb-conceitos.js | 53 | 4.1 | 3 | 1 | não | Motor narrativo — v5.32 · KB-C-01: relações conceituais (lexico/relacoes.txt) integradas à recuperação e à |
| opcoes-ambiente.js | 53 | 6.1 | 5 | 1 | não | Motor narrativo — MN-L02 e MN-B10: um só caminho de opções para o site, o Worker, o modo com modelo e a CLI. |
| preparacoes-memoria.js | 52 | 3.1 | 3 | 3 | sim | Preparações na memória persistente (seção 70 · P07-F-01). |
| escritor-tabelas.js | 51 | 11.6 | 1 | 2 | sim | Motor narrativo — v5.47 · P15-A-01: escritor-tabelas.js — declarações de escritor.js que não dependem do resto do módulo |
| htn-operadores.js | 51 | 4.2 | 2 | 1 | não | Motor narrativo — MN-O03: busca limitada por objetivos, decomposição hierárquica e vínculos de intenção, sobre os |
| interesse-janelas.js | 51 | 5.5 | 2 | 1 | não | Motor narrativo — MN-Q05: mede ritmo, revelação, custo e interesse por janelas de capítulos, com pesos por gênero, |
| procedural/troca.js | 51 | 4.1 | 4 | 1 | não | Motor procedural — BP-F02: troca com o Claude para escrever movimentos novos. |
| comparar-fatos-texto.js | 50 | 6.6 | 1 | 4 | não | Motor narrativo — MN-I03: compara um texto original e uma edição em busca de mudanças de fato, não de estilo: |
| pcfg.js | 50 | 3.9 | 3 | 1 | não | Motor narrativo — v5.42 · P09-D-02: gramática ponderada (PCFG) para escolher estruturas. |
| pragmatica.js | 50 | 4.7 | 2 | 3 | sim | Plausibilidade pragmática das ações (seção 76 · P08-C-03). |
| observabilidade.js | 49 | 5.7 | 1 | 1 | não | Motor narrativo — v4.0 · Rastreio de uma frase (Fase 8, seção 70). |
| perfis-estilo.js | 48 | 4 | 4 | 1 | não | Motor narrativo — v5.42 · P09-F: perfis de estilo por gênero, com parâmetros, e estilo como preferência, não cota. |
| centering.js | 47 | 3.7 | 5 | 2 | não | Motor narrativo — v5.40 · P09-E-01: correferência pela teoria do Centering (Grosz, Joshi e Weinstein). |
| contratos-canonicos.js | 47 | 4.4 | 2 | 3 | não | Motor narrativo — MN-C06: marcos canônicos como contratos de evento e resultado. Um marco só é confirmado por um |
| lotes.js | 47 | 3.6 | 0 | 1 | não | Gera o próximo lote de uma obra. |
| proposicoes.js | 47 | 5.6 | 3 | 2 | não | Motor narrativo — MN-H01: compila um evento confirmado em proposições com polaridade, modalidade, tempo e foco, e |
| reparo.js | 47 | 3.4 | 2 | 1 | não | Motor narrativo — v5.33 · P10-B-02: pares adjacentes e reparação conversacional. |
| viradas-obra.js | 46 | 3.9 | 2 | 1 | não | Motor narrativo — v5.44 · P18-J-01: relatório dos motivos de cada virada de uma obra gerada. |
| canone.js | 45 | 3.8 | 2 | 1 | não | Motor narrativo — v5.39 · P13-E-01: eventos canônicos com dependências. |
| composicao-dados.js | 45 | 3.5 | 2 | 1 | não | v5.30 · P13-B-01: a composição com as camadas embutidas (geradas de generos/, premissas/, sistemas/, estilos/). |
| obra-persistencia.js | 45 | 6.5 | 4 | 1 | sim | Motor narrativo — MN-A06: persistência da obra (extraída de obra-preparo-02.js, sem mudar o comportamento). |
| limites.js | 44 | 3.3 | 3 | 4 | sim | Motor narrativo — v4.0 · Controle de explosão combinatória e de orçamento (Fase 8, seções 67 e 68). |
| anotacao.js | 43 | 3.6 | 3 | 3 | sim | Motor narrativo — v5.44 · P18-J-02: exportação anotada para pós-edição com IA. |
| temporal.js | 41 | 4.6 | 4 | 1 | não | Motor narrativo — MN-D04: validação temporal incremental. Confere cada evento contra o que já aconteceu: |
| alinhamento-semantico.js | 40 | 4.5 | 1 | 1 | não | Motor narrativo — MN-Q07: alinhamento semântico depois da edição. Sobre a comparação de fatos (compararFatosTexto), |
| alma-corpo.js | 40 | 4.4 | 1 | 1 | não | Motor narrativo — MN-C04: alma, corpo, identidade social, idade e memória de origem como registros separados. |
| camadas-canone.js | 39 | 4.2 | 2 | 2 | não | Motor narrativo — MN-C03: camadas do cânone. Quatro camadas que não se misturam: |
| correspondencia.js | 39 | 2.4 | 3 | 4 | sim | Motor narrativo — v4.26 · P03-G-03 · correspondência entre texto e eventos. |
| diversidade-niveis.js | 39 | 2.9 | 4 | 1 | não | Motor narrativo — v5.46 · P09-G-01: repetição semântica por nível (ação, cena, conflito, arco). |
| obra-capitulo-01.js | 39 | 6.1 | 4 | 1 | sim | Motor narrativo — v5.47 · P15-A-01: obra-capitulo-01 — parte de gerarObra (obra.js), movida para um módulo próprio. |
| estaticos.js | 38 | 1.9 | 1 | 2 | sim | Motor narrativo — v4.3 · Dados do motor (tabelas, catálogos, léxicos) que o estado de uma obra referencia por identidade. |
| procedural/memoria.js | 38 | 2.7 | 6 | 2 | não | Motor procedural — BP-D01 a BP-D03: memória e modos de escolha. |
| sentidos.js | 38 | 3.3 | 2 | 1 | não | Motor narrativo — v5.42 · P09-C-02: desambiguação de sentidos com identificadores. |
| benchmark-agencia.js | 37 | 3 | 1 | 1 | não | Motor narrativo — v5.45 · P18-J-03: benchmark de agência. |
| curvas-genero.js | 37 | 4.9 | 3 | 1 | não | Motor narrativo — MN-G01: curvas dramáticas por gênero, arco, capítulo e cena, com recuperação. |
| plano-hierarquico.js | 37 | 3.9 | 1 | 1 | não | Motor narrativo — MN-F02: plano hierárquico obra → volume → arco → capítulo → cena, com horizonte móvel. |
| decisao-acessivel.js | 36 | 4.1 | 4 | 1 | não | Motor narrativo — MN-E06: escolha, fala e lembrança condicionadas ao que o personagem pode acessar. |
| indice-frio.js | 36 | 3.5 | 3 | 1 | não | Motor narrativo — MN-B07: índice secundário do arquivo frio. Cada evento arquivado vai para o frio (coleção `evf`) e |
| ficha-personagem.js | 35 | 3.5 | 4 | 1 | não | Motor narrativo — MN-O01: ficha formal do personagem (seção 9 do prompt). Vinte e cinco campos, com tipo e faixa; |
| final-autoral.js | 35 | 3.6 | 1 | 1 | não | Motor narrativo — MN-F01: final autoral em condições de mundo (complementa intencao-autoral.js, P18-G-03). O autor diz o final desejado (condições que devem |
| modelos-json.js | 35 | 3.4 | 2 | 2 | não | Motor narrativo — MN-P01: validadores dos modelos de JSON de entrada que ainda não tinham um (sobreposição do autor e |
| pacote-editorial.js | 35 | 3.9 | 2 | 2 | não | Motor narrativo — MN-I01: pacote editorial mínimo de uma cena, por perspectiva, para revisão humana ou por IA externa |
| piloto.js | 35 | 3.4 | 7 | 4 | sim | Motor narrativo — v4.46 · P13-A-02: o esqueleto do piloto, isolado do núcleo. |
| vida-emocional.js | 35 | 2.7 | 1 | 1 | não | Motor narrativo — MN-Q04: reação, emoção, humor, estado persistente e traço duradouro num só personagem. |
| perfil-editorial.js | 34 | 3.7 | 4 | 1 | não | Motor narrativo — MN-P04: perfil editorial local, separado das leis do mundo, dos valores dos personagens e da |
| perspectivas.js | 34 | 2.6 | 2 | 1 | não | Motor narrativo — MN-E02: cinco visões separadas do mesmo fato. |
| assistente-importacao.js | 33 | 4 | 1 | 1 | não | Motor narrativo — MN-C08: assistente de importação de pacote externo (o que o Claude ou o ChatGPT exportam), em |
| benchmark-literario.js | 33 | 2.6 | 3 | 1 | não | Motor narrativo — v5.45 · P16-H-01: benchmark literário com prosa humana de referência. |
| oracao.js | 33 | 3.3 | 3 | 1 | não | Motor narrativo — MN-H03: realização de uma oração em PT-BR num lugar só — valência (argumentos do verbo), regência |
| projecao-custo.js | 33 | 3.2 | 3 | 1 | não | Motor narrativo — MN-L08: projeção de custo por perfil, a partir de medidas do próprio perfil (nada de constantes de |
| memoria-niveis.js | 32 | 2.6 | 2 | 1 | não | Motor narrativo — MN-M05: memória em quatro níveis. Trabalho (a cena: o que está sendo usado agora), ativa (cache |
| backup-obra.js | 31 | 3.3 | 1 | 1 | não | Motor narrativo — MN-B08: backup completo de uma obra num só documento JSON e restauração em processo limpo. |
| emocao-avaliada.js | 31 | 2.5 | 1 | 1 | não | Motor narrativo — MN-G02: emoção calculada por expectativa, valor, controle e responsabilidade, para cada um que |
| preferencias-calibradas.js | 31 | 2.5 | 2 | 1 | sim | Motor narrativo — v5.77 · MN-K01: preferências por gênero e estilo calibradas. |
| diferidos.js | 30 | 2.9 | 2 | 1 | não | Motor narrativo — MN-D06: efeitos diferidos. Uma consequência é agendada com causa (evento que a gera), prazo (dia do |
| expressao-referencial.js | 30 | 2.8 | 1 | 1 | não | Motor narrativo — MN-H04: escolha da expressão que refere alguém na frase (geração; o lado da leitura é |
| resumos-reversiveis.js | 30 | 2.5 | 2 | 1 | não | Motor narrativo — MN-E05: resumo reversível e esquecimento sem perda. |
| vinculo-frases.js | 30 | 3.6 | 1 | 1 | não | Motor narrativo — MN-H02: cada frase vinculada ao que a autoriza. Tipos: 'fato' (aponta eventos confirmados), |
| confronto-texto.js | 29 | 3.6 | 1 | 1 | não | Motor narrativo — MN-J02: confronta o texto de cada capítulo com a projeção do registro confirmado (núcleo). |
| gatilhos-diario.js | 29 | 2 | 1 | 2 | sim | Motor narrativo — CA-B06: o diário da obra registra, para cada evento motivado, o gatilho do catálogo e o nível dele. |
| retcon.js | 29 | 2.7 | 0 | 2 | não | Motor narrativo — MN-D09: cânone validado no registro confirmado (o diário durável, não o estado em memória) e |
| universos.js | 29 | 1.8 | 2 | 3 | sim | Motor narrativo — v1.6 · Bancos por universo (dados). |
| orcamento-memoria.js | 28 | 2.2 | 1 | 1 | não | Motor narrativo — MN-L04: orçamento de memória sobre caches, filas, busca e simulação. |
| ordem-relato.js | 28 | 3.1 | 2 | 1 | não | Motor narrativo — MN-H07: ordem do relato separada do tempo do mundo. Recebe eventos (com instante e causas) e uma |
| cadeia-causal.js | 27 | 2.6 | 1 | 1 | não | Motor narrativo — MN-F05: encadeamento causal de um plano e detecção de ameaças às pré-condições. |
| informacao-leitor.js | 27 | 2.5 | 1 | 1 | não | Motor narrativo — MN-G04: suspense, curiosidade, surpresa e ironia dramática a partir de quem sabe o quê. |
| niveis-detalhe.js | 27 | 3.1 | 3 | 2 | não | Motor narrativo — MN-O05: seis níveis de detalhe de simulação por personagem, escolhidos por relevância e urgência. |
| recuperacao-cena.js | 27 | 2.2 | 0 | 1 | não | Motor narrativo — MN-E03: recuperação para a cena em duas fases. Primeiro, as obrigações e fatos obrigatórios por |
| confirmacao.js | 26 | 2.3 | 1 | 1 | não | Motor narrativo — v5.46 · P11-E: revisão transacional (confirmar depois de validar). |
| direcao-retroalimentada.js | 26 | 2.4 | 1 | 1 | não | Motor narrativo — MN-G08: direção retroalimentada pelas medidas observadas, com limite de correção. A cada capítulo |
| fila-fora-de-cena.js | 26 | 2.8 | 1 | 1 | não | Motor narrativo — MN-O06: tempo fora de cena por fila, com atualização preguiçosa. Cada personagem fora de cena tem a |
| planos-concorrentes.js | 26 | 2.5 | 2 | 1 | não | Motor narrativo — MN-F04: planos concorrentes, conflito por recurso e efeitos fora de cena. |
| subtramas.js | 26 | 1.9 | 1 | 1 | não | Motor narrativo — MN-F08: subtramas, elencos, reencontros e sincronização temporal. Cada subtrama tem elenco e um |
| transferencia.js | 26 | 2.4 | 2 | 1 | não | Motor narrativo — MN-Q02: semântica de transferência, posse e direção. "Lara entrega a chave a Caetano" e "Caetano |
| equivalencia-texto.js | 25 | 2.4 | 1 | 1 | não | Motor narrativo — MN-H10: equivalência entre eventos previstos, realizados e texto. Cada frase do capítulo aponta os |
| historia-fato.js | 25 | 2.6 | 1 | 1 | não | Motor narrativo — MN-N04: quem sabia, acreditava, testemunhou, contou ou ocultou um fato, num instante do passado. |
| pergunta-resposta.js | 25 | 2.6 | 1 | 1 | não | Motor narrativo — MN-H05: diálogo por pergunta, conteúdo, objetivo, resposta ou evasão. Para uma pergunta de |
| progressao-poder.js | 25 | 3.2 | 1 | 1 | não | Motor narrativo — MN-F07: progressão de poder e consequências irreversíveis. Uma habilidade nova só entra por treino |
| atos-de-fala.js | 24 | 2 | 1 | 1 | não | Motor narrativo — MN-Q03: compromisso, pergunta, mentira, silêncio e pressuposição como atos de fala sobre o núcleo. |
| confianca-gradual.js | 24 | 2.9 | 1 | 1 | não | Motor narrativo — MN-G03: confiança persistente com reconciliação gradual. |
| preparacao-pagamento.js | 24 | 2.2 | 1 | 1 | não | Motor narrativo — MN-G05: preparação, pista, promessa, prazo e pagamento. Cada preparação é plantada num capítulo, com |
| viagem-mundos.js | 24 | 2.5 | 1 | 1 | não | Motor narrativo — MN-P03: viagem de ida e volta entre mundos, cada um com o seu relógio. Cada mundo tem a razão do seu |
| voz-interlocutor.js | 24 | 2.1 | 1 | 1 | não | Motor narrativo — MN-H06: voz, registro, subtexto, ironia e perspectiva adaptados ao interlocutor, sem trocar os |
| emergencia.js | 23 | 2.2 | 1 | 1 | não | Motor narrativo — MN-O10: emergência a partir de interesses, recursos e regras gerais, sem roteiro. Cada turno, cada |
| faccoes.js | 23 | 2.4 | 1 | 1 | não | Motor narrativo — MN-O07: grupos, facções e instituições com metas e informação próprias. A facção sabe coisas (o |
| matematica.js | 23 | 2.2 | 7 | 6 | sim | Motor narrativo — v4.1 · utilidades numéricas seguras (P15-B, seção 121). |
| previsao-transmigrado.js | 23 | 2.2 | 1 | 1 | não | Motor narrativo — MN-E07: a lembrança da vida anterior (o que o transmigrado leu ou viu da obra) é separada da |
| escala-semantica.js | 22 | 1.9 | 2 | 1 | não | Motor narrativo — v5.39 · P16-E-01: escala em modo semântico. |
| lote-worker.js | 22 | 2.1 | 0 | 1 | não | Motor narrativo — MN-L05: geração em lotes duráveis dentro de um Worker (node:worker_threads), com pausa e |
| busca-hibrida.js | 21 | 2.5 | 0 | 1 | não | Motor narrativo — MN-E04: busca híbrida no diário com filtro de acesso. Junta quatro caminhos — texto (FTS5 com |
| conversao-universos.js | 21 | 2 | 1 | 1 | não | Motor narrativo — MN-C05: custo, conversão e proibição de poderes entre universos. |
| funcao-cena.js | 21 | 2.5 | 1 | 1 | não | Motor narrativo — MN-G06: pontuação de cenas por risco, custo, informação e consequência, a partir dos eventos |
| intercambio-obra.js | 21 | 2 | 1 | 1 | não | Motor narrativo — MN-M09: pacote de obra para intercâmbio entre os armazenamentos suportados (memória, arquivos, |
| lote-editorial.js | 21 | 2.1 | 2 | 1 | não | Motor narrativo — MN-P07: pacotes de autoria e edição independentes de fornecedor. Exporta um lote editorial (JSON |
| obra-capitulo-funcoes-01.js | 21 | 2.3 | 3 | 1 | sim | Motor narrativo — v5.47 · P15-A-01: obra-capitulo-funcoes-01 — parte de gerarObra (obra.js), movida para um módulo próprio. |
| valencia.js | 20 | 1.6 | 3 | 1 | não | v5.31 · KB-B-01: valência e frames verbais. Junta a regência escrita à mão em `sintaxe.VALENCIA` (que manda quando |
| epistemico.js | 19 | 1.4 | 3 | 1 | não | Motor narrativo — MN-D02: estatuto epistêmico de uma proposição. Fato é o que o mundo registra como verdade |
| projecoes-incrementais.js | 19 | 1.9 | 1 | 1 | não | Motor narrativo — MN-M06: snapshots incrementais de uma projeção sobre o diário, compactação e reconstrução. |
| futuros-alternativos.js | 18 | 1.6 | 1 | 1 | não | Motor narrativo — MN-O04: simulação de futuros alternativos em estados isolados. Cada opção roda numa cópia do núcleo |
| repeticao-situacao.js | 18 | 1.9 | 1 | 1 | não | Motor narrativo — MN-G07: repetição de situação, estratégia e desfecho por janela de capítulos. Cada situação é |
| guarda-canonica.js | 17 | 1.1 | 1 | 1 | não | Motor narrativo — MN-P08: guarda canônica. Depois de uma divergência, os marcos que dependiam do que não aconteceu |
| contagem.js | 15 | 1.3 | 3 | 1 | não | Motor narrativo — MN-H11: regra de contagem do corpo do capítulo (a mesma da auditoria v5.46). |
| perfis-extensos.js | 15 | 1.5 | 3 | 1 | não | Motor narrativo — MN-Q06: perfis de capítulo longo (5 mil e 10 mil palavras de corpo) com orçamento adaptativo. |
| procedural/nucleos.js | 14 | 1.1 | 3 | 1 | não | Motor procedural — os núcleos das 226 funções, juntos (BP-B03 a BP-B07), com os núcleos a mais das funções frequentes. |
| lote-worker-alvo.js | 12 | 1.2 | 0 | 0 | não | MN-L05 · lado de dentro do Worker: um lote durável por vez; o principal manda seguir ou parar. |
| obra-configuracao.js | 12 | 0.9 | 2 | 1 | sim | Motor narrativo — MN-A06: configuração da obra (extraída de obra.js). Confere as opções antes de qualquer capítulo. |
| re.js | 12 | 0.4 | 1 | 7 | não | \b do JavaScript só reconhece letras ASCII: "atrás\b" ou "\bé" falham. |
| blocos/biblioteca.js | 9 | 0.7 | 2 | 3 | não | Motor de blocos — BL-B06: a biblioteca inteira, escrita pelo Claude para o motor (ramificações, conexões e vinculações nos próprios blocos). |
| dados/calibracao.js | 8 | 2 | 5 | 4 | sim |  |
| dados/universos-procedurais.js | 7 | 0.5 | 1 | 1 | não |  |
| dados/colocacoes.js | 6 | 32.2 | 3 | 2 | sim |  |
| perfis-piloto.js | 5 | 0.2 | 1 | 1 | não | Compatibilidade: os perfis do elenco do piloto, lidos dos dados do universo (universos/jujutsu/perfis.json). |
| dados/calibracao-humana.js | 4 | 1.2 | 1 | 0 | não |  |
| dados/gatilhos-g0g1.js | 4 | 41.3 | 2 | 1 | sim |  |
| dados/valencias.js | 4 | 39.8 | 1 | 1 | não |  |
| dados/camadas-composicao.js | 3 | 1.9 | 1 | 1 | não |  |
| dados/gatilhos-g2.js | 3 | 32.9 | 1 | 1 | sim |  |
| dados/pacotes.js | 3 | 30.2 | 1 | 4 | sim |  |
| dados/preferencias-calibradas.js | 3 | 0.2 | 1 | 1 | sim |  |
| dados/universo-bleach.js | 3 | 31.8 | 1 | 1 | não |  |
| dados/universo-jujutsu-kaisen.js | 3 | 41 | 1 | 1 | não |  |
| dados/universo-naruto.js | 3 | 42.2 | 1 | 1 | não |  |
| dados/universo-one-piece.js | 3 | 45.9 | 1 | 1 | não |  |
| dados/valencias-2.js | 3 | 39.7 | 1 | 1 | não |  |
| dados/validacao-humana.js | 3 | 0.4 | 1 | 3 | sim |  |

## Classificação dos sistemas (seção 2)

| Macrotarefa | Sistema | Classificação na auditoria | Estado atual |
|---|---|---|---|
| P00-A | Inventário completo dos módulos | parcial | concluida |
| P00-B | Grafo de tarefas, requisitos e rastreabilidade | inexistente | concluida |
| P00-C | Linha de base e benchmarks reproduzidos | parcial | concluida |
| P00-D | Reprodução dos defeitos BUG-001…036 | inexistente | concluida |
| P01-A | Núcleo autoritativo: evento inválido não confirma; operadores registrados | nao_autoritativo | concluida |
| P01-B | Transações: projeção temporária, rollback de eventos e entidades | incorreto | concluida |
| P01-C | Identidade de entidades separada de nome e lugar | incorreto | concluida |
| P01-D | Inventário e propriedade (transporte, posse, propriedade, recipientes) | incorreto | concluida |
| P01-E | Histórico imutável encapsulado; reconstrução = estado | incorreto | concluida |
| P01-F | Integridade epistemológica (revelar a A não muda B) | incorreto | concluida |
| P01-G | Regressões críticas BUG-001…019 com testes | inexistente | concluida |
| P02-A | Abstração de armazenamento | inexistente | concluida |
| P02-B | Banco persistente (IndexedDB/OPFS/SQLite/arquivo) | parcial | concluida |
| P02-C | Índices (entidade, tempo, causal, pendências) | parcial | concluida |
| P02-D | Checkpoints reais com estado e RNG | superficial | concluida |
| P02-E | Paginação e salvamento de obras paginadas | incorreto | concluida |
| P02-F | Recuperação eficiente (Top-K, sem ordenar tudo) | nao_escalavel | concluida |
| P02-G | Geração incremental sem limite de 1.000 capítulos | parcial | concluida |
| P03-A | Contratos semânticos (proposição, frame, evento) | parcial | concluida |
| P03-B | DSL de ações com operadores declarativos | parcial | concluida |
| P03-C | Estado autoritativo unificado (P, MW, NUC, AG, E, AF, MEM, NI) | nao_autoritativo | concluida |
| P03-D | Simulação universal do mundo | parcial | concluida |
| P03-E | Espaço e tempo (hierarquia, rotas, calendário) | parcial | concluida |
| P03-F | Inferência com justificativa e manutenção de verdade | superficial | concluida |
| P03-G | Inversão do fluxo: evento antes da frase | parcial | concluida |
| P04-A | Memória hierárquica (15 camadas, contratos) | parcial | concluida |
| P04-B | Recuperação associativa híbrida (léxica, semântica, causal) | parcial | concluida |
| P04-C | Consolidação em níveis (cena → obra) | parcial | concluida |
| P04-D | Epistemologia completa (fonte, evidência, confiança) | parcial | concluida |
| P04-E | Memória do leitor | parcial | concluida |
| P05-A | BDI universal incluindo o protagonista | parcial | concluida |
| P05-B | GOAP sobre estado semântico real | parcial | concluida |
| P05-C | Psicologia multicamadas e conflitos internos | parcial | concluida |
| P05-D | Emoções multitemporais (OCC/Scherer) | parcial | concluida |
| P05-E | Teoria da mente configurável | parcial | concluida |
| P05-F | Relacionamentos com causa rastreável | parcial | concluida |
| P05-G | Agentes coletivos | inexistente | concluida |
| P05-H | Simulação fora de cena com agendamento | parcial | concluida |
| P05-I | Progressão universal de habilidades | superficial | concluida |
| P06-A | HTN hierárquico com horizonte móvel | parcial | concluida |
| P06-B | Intenção autoral × intenção do personagem (IPOCL) | inexistente | concluida |
| P06-C | Grafo causal completo | parcial | concluida |
| P06-D | Consequências em cascata | parcial | concluida |
| P06-E | Replanejamento autônomo | parcial | concluida |
| P06-F | Contratos de cena e beats | parcial | concluida |
| P07-A | Arcos hierárquicos e fractais | parcial | concluida |
| P07-B | Diretor multidimensional (28 dimensões) | parcial | concluida |
| P07-C | Controle adaptativo de ritmo (substitui a curva global) | incorreto | concluida |
| P07-D | Suspense, curiosidade e surpresa informacionais | inexistente | concluida |
| P07-E | Mistérios e perguntas narrativas persistentes | parcial | concluida |
| P07-F | Preparação e pagamento com memória persistente | parcial | concluida |
| P07-G | Temas, motivos e símbolos | superficial | concluida |
| P08-A | Separação fábula × discurso | parcial | concluida |
| P08-B | Planejamento discursivo | parcial | concluida |
| P08-C | Dramatização, plausibilidade pragmática e retórica fundamentada | inexistente | concluida |
| P08-D | Focalização real (1ª pessoa, não confiável…) | parcial | concluida |
| P08-E | Informação do leitor | parcial | concluida |
| P09-A | Frames semânticos | superficial | concluida |
| P09-B | Gramática composicional como caminho principal | parcial | concluida |
| P09-C | Morfologia, léxico e desambiguação | parcial | concluida |
| P09-D | Modelos estatísticos não neurais | parcial | concluida |
| P09-E | Correferência (Centering) | parcial | concluida |
| P09-F | Estilo literário configurável | superficial | concluida |
| P09-G | Diversidade semântica multinível | parcial | concluida |
| P10-A | Conversação proposicional | superficial | concluida |
| P10-B | Atos de fala com conteúdo | parcial | concluida |
| P10-C | Pragmática e subtexto | parcial | concluida |
| P10-D | Voz individual adaptativa | parcial | concluida |
| P11-A | Críticos estruturados com semântica | parcial | concluida |
| P11-B | Cobertura: válido/inválido/desconhecido/não aplicável | inexistente | concluida |
| P11-C | Avaliação multiobjetivo lexicográfica | parcial | concluida |
| P11-D | Reescrita dramática e estrutural | superficial | concluida |
| P11-E | Revisão transacional (confirmar após validar) | incorreto | concluida |
| P11-F | Calibração revista (não só estragos) | insuficiente | concluida |
| P12-A | Composição de situações integrada | nao_integrado | concluida |
| P12-B | Operadores criativos | superficial | concluida |
| P12-C | Conceitos novos integrados à ontologia | parcial | concluida |
| P12-D | Probabilidades adaptativas (softmax estável) | inexistente | concluida |
| P13-A | Eliminar dependência do piloto | incorreto | concluida |
| P13-B | Pacotes independentes e composição | parcial | concluida |
| P13-C | Importação de premissas | inexistente | concluida |
| P13-D | Multiverso completo (inventário e objetivos influenciam) | parcial | concluida |
| P13-E | Cânone e divergências com recálculo | parcial | concluida |
| KB-A | Auditoria das bases existentes | inexistente | concluida |
| KB-B | Recursos linguísticos | parcial | concluida |
| KB-C | Recursos semânticos | parcial | concluida |
| KB-D | Bibliotecas narratológicas | parcial | concluida |
| KB-E | Pipeline de conhecimento | parcial | concluida |
| P14-A | Aprendizado estatístico | parcial | concluida |
| P14-B | Preferências e feedback | parcial | concluida |
| P14-C | Versionamento e congelamento de parâmetros | parcial | concluida |
| P15-A | Refatoração arquitetural de obra.js | insuficiente | concluida |
| P15-B | Auditoria matemática (NaN, overflow, spreads) | inexistente | concluida |
| P15-C | Determinismo e RNG por subsistema e decisão | parcial | concluida |
| P15-D | Controle combinatório adaptativo | parcial | concluida |
| P15-E | Paralelismo determinístico | parcial | concluida |
| P15-F | Observabilidade completa | parcial | concluida |
| P16-A | Testes adversariais e de propriedades (invariantes) | parcial | concluida |
| P16-B | Testes linguísticos (corpus) | parcial | concluida |
| P16-C | Testes narratológicos | parcial | concluida |
| P16-D | Testes de persistência e corrupção | parcial | concluida |
| P16-E | Testes de escala progressivos | parcial | concluida |
| P16-F | Teste de memória longínqua | inexistente | concluida |
| P16-G | Testes multiversais | parcial | concluida |
| P16-H | Benchmark literário integral | insuficiente | concluida |
| P16-I | Validação de 100 mil+ capítulos | inexistente | concluida |
| P17-A | Auditoria de integração e ablação | inexistente | concluida |
| P17-B | Verificação de cobertura | inexistente | concluida |
| P17-C | Correção de pendências finais | inexistente | concluida |
| P17-D | Relatório final | inexistente | concluida |
| P18-A | Fontes motivacionais e critérios de avaliação | inexistente | concluida |
| P18-B | Cadeias de porquês (grafo motivacional em camadas) | superficial | concluida |
| P18-C | Objetivos com durabilidade, mutabilidade e reavaliação | parcial | concluida |
| P18-D | Deliberação unificada (psicologia e planejamento na geração) | desconectado | concluida |
| P18-E | Acordos, reciprocidade e negociação | inexistente | concluida |
| P18-F | Teoria da mente motivacional na geração | desconectado | concluida |
| P18-G | Narrador como diretor dramático | inexistente | concluida |
| P18-H | Agentes coletivos motivados na geração | desconectado | concluida |
| P18-I | Perfil de agente extensível e ficha em JSON | parcial | concluida |
| P18-J | Do JSON ao livro, pronto para revisão | inexistente | concluida |
| P18-K | Dramaturgia: do motivo ao drama | superficial | concluida |
| MN-A01 | Congelar v5.46, opções, arquivos e sementes | undefined | concluida |
| MN-A02 | Restaurar ambiente de testes e fixar dependências | undefined | concluida |
| MN-A03 | Reconciliar as 417 tarefas antigas e os 206 requisitos | undefined | concluida |
| MN-A04 | Instrumentar chamadas, decisões, recusas e efeitos | undefined | concluida |
| MN-A05 | Tipar Evento, Estado, Cena, Plano, Fato, Capítulo e Salvo | undefined | concluida |
| MN-A06 | Extrair configuração, planejamento, execução, realização e persistência de obra.js | undefined | concluida |
| MN-B01 | Proibir descarte sem destino ou exigir modo efêmero explícito | undefined | concluida |
| MN-B02 | Propagar erro assíncrono de escrita até o chamador | undefined | concluida |
| MN-B03 | Versionar manifesto por obra, ramo, opções, pacote, regras e motor | undefined | concluida |
| MN-B04 | Gravar texto, eventos, índices, RNG e checkpoint por geração com ponteiro final | undefined | concluida |
| MN-B05 | Garantir idempotência e exclusão de escritas concorrentes | undefined | concluida |
| MN-B06 | Limitar fila de escritas, capítulos quentes e registros em memória | undefined | concluida |
| MN-B07 | Indexar arquivo frio por entidade, fato, intervalo e causa | undefined | concluida |
| MN-B08 | Exportar e restaurar backup completo em processo limpo | undefined | concluida |
| MN-B09 | Migrar formato, ramificar e ampliar horizonte por volume | undefined | concluida |
| MN-B10 | Unificar opções do site, Worker, modelo opcional e CLI | undefined | concluida |
| MN-C01 | Definir esquema de entrada versionado e conversor do formato 1 | undefined | concluida |
| MN-C02 | Validar referências, intervalos, ciclos e origem por afirmação | undefined | concluida |
| MN-C03 | Separar cânone, versão da obra, alterações do autor e história realizada | undefined | concluida |
| MN-C04 | Modelar alma, corpo, identidade social, idade e memória de origem | undefined | concluida |
| MN-C05 | Definir custo, conversão e proibições entre universos | undefined | concluida |
| MN-C06 | Transformar marcos canônicos em contratos de evento e resultado | undefined | concluida |
| MN-C07 | Propagar divergência a dependentes e previsões do transmigrado | undefined | concluida |
| MN-C08 | Criar assistente de importação, diferenças e pré-simulação | undefined | concluida |
| MN-D01 | Definir autoridade de cada campo entre núcleo, mundo, agentes e roteiro | undefined | concluida |
| MN-D02 | Separar fato, relato, crença, hipótese, intenção, previsão e negação | undefined | concluida |
| MN-D03 | Registrar pré-condições, resultado, efeitos e causas com IDs estáveis | undefined | concluida |
| MN-D04 | Validar relógios, idades, simultaneidade, viagem, lesão e recuperação | undefined | concluida |
| MN-D05 | Conservar itens, recursos, habilidades e custos | undefined | concluida |
| MN-D06 | Aplicar efeitos diferidos e limitar cascatas por causa e prazo | undefined | concluida |
| MN-D07 | Transacionar a cena inteira, inclusive relações, agendas e leitor | undefined | concluida |
| MN-D08 | Unificar execução do piloto e do genérico mantendo planejadores distintos | undefined | concluida |
| MN-D09 | Validar cânone no registro confirmado e calcular impacto de retcon | undefined | concluida |
| MN-E01 | Registrar testemunhas, canal, fonte, confiança e tempo de aquisição | undefined | concluida |
| MN-E02 | Separar visão de mundo, personagem, narrador, leitor e autor | undefined | concluida |
| MN-E03 | Reservar fatos obrigatórios antes de ranquear lembranças | undefined | concluida |
| MN-E04 | Integrar busca lexical, por papel, entidade e causalidade com filtro de acesso | undefined | concluida |
| MN-E05 | Consolidar resumos reversíveis e distinguir esquecimento de perda | undefined | concluida |
| MN-E06 | Condicionar escolha, fala e lembrança ao conjunto acessível | undefined | concluida |
| MN-E07 | Separar lembrança da vida anterior de previsão sobre o ramo | undefined | concluida |
| MN-F01 | Representar final desejado, condições de derrota e limites autorais | undefined | concluida |
| MN-F02 | Planejar obra, volume, arco, capítulo, cena e mudança dramática | undefined | concluida |
| MN-F03 | Gerar alternativas por objetivo, intenção, crença e custo do agente | undefined | concluida |
| MN-F04 | Resolver planos concorrentes, conflitos e efeitos fora de cena | undefined | concluida |
| MN-F05 | Planejar encadeamento causal e detectar ameaças a pré-condições | undefined | concluida |
| MN-F06 | Replanejar localmente com limite de busca e saída de impasse | undefined | concluida |
| MN-F07 | Controlar progressão de poder e consequências irreversíveis | undefined | concluida |
| MN-F08 | Controlar subtramas, elencos, reencontros e sincronização temporal | undefined | concluida |
| MN-F09 | Encerrar volumes e obra com auditoria das perguntas abertas | undefined | concluida |
| MN-G01 | Planejar curvas por gênero, arco e cena com recuperação | undefined | concluida |
| MN-G02 | Calcular emoção por expectativa, valor, controle e responsabilidade | undefined | concluida |
| MN-G03 | Persistir humor, luto, trauma, confiança e reconciliação gradual | undefined | concluida |
| MN-G04 | Controlar suspense, curiosidade, surpresa e ironia dramática | undefined | concluida |
| MN-G05 | Rastrear preparação, pista, promessa, prazo e pagamento | undefined | concluida |
| MN-G06 | Pontuar cenas por risco, custo, informação e consequência | undefined | concluida |
| MN-G07 | Detectar repetição de situação, estratégia e desfecho por janela | undefined | concluida |
| MN-G08 | Retroalimentar direção com medidas observadas e limite de correção | undefined | concluida |
| MN-H01 | Compilar evento em proposições com polaridade, modalidade, tempo e foco | undefined | concluida |
| MN-H02 | Vincular cada frase a fato, fala, interioridade ou descrição autorizada | undefined | concluida |
| MN-H03 | Unificar valência, concordância, regência, modo e contração em PT-BR | undefined | concluida |
| MN-H04 | Resolver pronomes, elipses, homônimos, dêixis e mudança de foco | undefined | concluida |
| MN-H05 | Gerar diálogo por pergunta, conteúdo, objetivo, resposta ou evasão | undefined | concluida |
| MN-H06 | Adaptar voz, registro, subtexto, ironia e perspectiva | undefined | concluida |
| MN-H07 | Controlar ordem de relato, flashback, conectivos e transições | undefined | concluida |
| MN-H08 | Separar orçamento de palavras por função e desenvolvimento da cena | undefined | concluida |
| MN-H09 | Contar corpo final após revisão e bloquear entrega curta | undefined | concluida |
| MN-H10 | Verificar equivalência entre eventos previstos, realizados e narrados | undefined | concluida |
| MN-I01 | Exportar pacote editorial mínimo por cena e perspectiva | undefined | concluida |
| MN-I02 | Definir retorno editado por ID de cena e versão base | undefined | concluida |
| MN-I03 | Comparar entidades, números, negações, tempo e efeitos declarados | undefined | concluida |
| MN-I04 | Separar edição superficial de alteração factual em ramo | undefined | concluida |
| MN-I05 | Manter histórico de edições e exportar obra por volume | undefined | concluida |
| MN-J01 | Criar testes negativos e gabaritos independentes | undefined | concluida |
| MN-J02 | Executar vertical de 12 capítulos em dois mundos livres e pilotos | undefined | concluida |
| MN-J03 | Validar 30 capítulos integrais com três sementes por cenário | undefined | concluida |
| MN-J04 | Ensaiar 100 capítulos com arquivo frio e ramificação | undefined | concluida |
| MN-J05 | Executar leitura cega de trechos encadeados | undefined | dispensada |
| MN-J06 | Homologar 1.000 × 5.000 no modo integral | undefined | concluida |
| MN-J07 | Homologar 1.000 × 10.000 separadamente | undefined | falhou |
| MN-J08 | Homologar 10.000 × 5.000 com reinícios, falhas e exportação | undefined | falhou |
| MN-J09 | Publicar matriz final por requisito e evidência | undefined | concluida |
| MN-K01 | Calibrar preferências por gênero e estilo com dados revisados | undefined | concluida |
| MN-K02 | Adicionar comandos escritos de revisão com gramática restrita | undefined | concluida |
| MN-K03 | Comparar novas gramáticas e léxico com ablação | undefined | concluida |
| MN-K04 | Remover duplicações e opções antigas com migração | undefined | concluida |
| MN-L01 | Fixar perfil offline CPU e entradas de execução | undefined | concluida |
| MN-L02 | Unificar opções e negociar capacidades por ambiente | undefined | concluida |
| MN-L03 | Medir CPU, RSS, heap, latência, fila, bytes e tempo por etapa | undefined | concluida |
| MN-L04 | Aplicar orçamento a caches, filas, busca e simulação | undefined | concluida |
| MN-L05 | Executar em lotes com Worker, pausa e cancelamento seguro | undefined | concluida |
| MN-L06 | Adicionar painel e CLI de diagnóstico por obra | undefined | concluida |
| MN-M01 | Escolher driver SQLite compatível com Node alvo, implementar interface e migrations | undefined | concluida |
| MN-M02 | Persistir diário e projeções com chaves por obra, ramo, revisão e sequência | undefined | concluida |
| MN-M03 | Transacionar lote no SQLite incluindo versão dos arquivos externos | undefined | concluida |
| MN-M04 | Indexar tempo, posse, participantes, causas, agenda, testemunhas e texto | undefined | concluida |
| MN-M05 | Dividir memória de trabalho, ativa, histórica e permanente | undefined | concluida |
| MN-M06 | Gerar snapshots incrementais, compactar e reconstruir projeções | undefined | concluida |
| MN-M07 | Criar prova mínima de 1 milhão de eventos e 100 mil capítulos lógicos | undefined | concluida |
| MN-M08 | Medir com eventos completos, índices, anotações e ramos | undefined | concluida |
| MN-M09 | Manter adaptadores do navegador e intercâmbio desktop | undefined | concluida |
| MN-N01 | Tipar vínculos de origem, gatilho, motivo, intenção, meio, obstáculo, resultado e efeito | undefined | concluida |
| MN-N02 | Registrar escolha e alternativas recusadas com utilidade e evidência | undefined | concluida |
| MN-N03 | Implementar consultas de ancestrais, descendentes e dependências | undefined | concluida |
| MN-N04 | Responder quem sabia, acreditava, testemunhou, contou ou ocultou um fato | undefined | concluida |
| MN-N05 | Gerenciar obrigações futuras e disparadores por condição | undefined | concluida |
| MN-N06 | Oferecer inspetor por cena, personagem, objeto, relação e arco | undefined | concluida |
| MN-N07 | Explicar efeitos de desfazer ou substituir um acontecimento | undefined | concluida |
| MN-O01 | Formalizar ficha individual, valores, metas, memória, capacidades e conflitos | undefined | concluida |
| MN-O02 | Aplicar BDI e utilidade somente a alternativas factíveis | undefined | concluida |
| MN-O03 | Integrar busca limitada por objetivos, decomposição hierárquica e vínculos de intenção | undefined | concluida |
| MN-O04 | Simular futuros alternativos em estados isolados | undefined | concluida |
| MN-O05 | Implementar seis níveis de detalhe configuráveis por relevância e urgência | undefined | concluida |
| MN-O06 | Simular tempo fora de cena por fila e atualização sob demanda | undefined | concluida |
| MN-O07 | Dar metas e informação próprias a grupos, facções e instituições | undefined | concluida |
| MN-O08 | Modelar experiência, medo, confiança e autocontrole na escolha | undefined | concluida |
| MN-O09 | Estressar 20 mil personagens e medir erro de aproximação | undefined | concluida |
| MN-O10 | Demonstrar emergência a partir de interesses, recursos e regras gerais | undefined | concluida |
| MN-P01 | Publicar modelos de JSON de universo, premissa, sobreposição e edição | undefined | concluida |
| MN-P02 | Testar reencarnação, transmigração, troca e retorno de corpo | undefined | concluida |
| MN-P03 | Testar viagem de ida e volta entre mundos com relógios e leis diferentes | undefined | concluida |
| MN-P04 | Criar perfil editorial local separado de leis, valores e reputação | undefined | concluida |
| MN-P05 | Validar limites editoriais e acesso por identidade, idade física e linha temporal | undefined | concluida |
| MN-P06 | Testar ramo divergente e atualização da confiança nas previsões | undefined | concluida |
| MN-P07 | Gerar pacotes de autoria e edição independentes de fornecedor | undefined | concluida |
| MN-Q01 | Montar suíte de pares mínimos em português escrito | undefined | concluida |
| MN-Q02 | Resolver semântica de transferência, posse, direção e referência ambígua | undefined | concluida |
| MN-Q03 | Modelar compromisso, pergunta, mentira, silêncio e pressuposição | undefined | concluida |
| MN-Q04 | Unir reação, emoção, humor, estado persistente e traço duradouro | undefined | concluida |
| MN-Q05 | Medir ritmo, revelação, custo e interesse por janelas e gênero | undefined | concluida |
| MN-Q06 | Construir perfis de 5 mil e 10 mil com orçamento adaptativo | undefined | concluida |
| MN-Q07 | Verificar alinhamento semântico pós-edição e ambiguidades | undefined | concluida |
| MN-Q08 | Distribuir testes entre histórias inéditas, piloto, dois protagonistas e gêneros | undefined | concluida |
| MN-R01 | Separar benchmarks de armazenamento, simulação, realização e revisão | undefined | concluida |
| MN-R02 | Testar 100 mil passos completos de estado com informações remotas | undefined | concluida |
| MN-R03 | Projetar custo dos 100 mil integrais por janelas e preparar runner retomável | undefined | concluida |
| MN-R04 | Homologar perfil extremo progressivamente em 50 mil e 100 mil × 5 mil | undefined | falhou |
| MN-R05 | Configurar teto exploratório de 100 mil × 10 mil e estimar recursos | undefined | concluida |
| MN-R06 | Publicar relatório separado de escala extrema com limitações e retomada | undefined | concluida |
| MN-S01 | Comparar técnicas opcionais por benefício e custo em CPU | undefined | concluida |
| MN-S02 | Reconciliar interfaces, documentação, testes e compatibilidade | undefined | concluida |
| MN-S03 | Encerrar programa completo de trabalho | undefined | concluida |
| MN-A00 | Importar o grafo MN, conferir com as tabelas do prompt e reconciliar com o legado | undefined | concluida |
| MN-D10 | Separar sementes de decisão, de prosa e de ensaio | undefined | concluida |
| MN-H11 | Fixar a regra de contagem do corpo e conferir com contador independente | undefined | concluida |
| MN-L07 | Manter estável o custo por capítulo à medida que o histórico cresce | undefined | concluida |
| MN-L08 | Projetar custo por perfil e pausar por margem de disco antes de ensaios longos | undefined | concluida |
| MN-N08 | Consultar a cadeia de nove elos (5 → 4.800) com arquivo frio, segredo parcial e ramo evitado | undefined | concluida |
| MN-P08 | Executar o caso Lara: transmigração em 12 capítulos e carta no capítulo 900 | undefined | concluida |
| MN-G09 | Ligar à geração a dramaturgia da v5.39–5.47 (escalada, viradas, clímax, cena e sequela) | undefined | concluida |
| CA-A01 | Analisar a cadeia gatilho → motivo → objetivo → ação → conflito → desfecho → resultado → consequência contra a teoria narrativa e o motor | undefined | concluida |
| CA-A02 | Esquema e validador da cadeia narrativa (etapas, ordem parcial, conflito antes da ação, laço consequência → gatilho, reação) | undefined | concluida |
| CA-A03 | Explicar qualquer evento do diário pela cadeia completa, usando os módulos que já existem | undefined | concluida |
| CA-B01 | Modelo dos níveis de gatilho G0 (primitivo) a G5 (instância na obra), com vários pais e sem ciclos | undefined | concluida |
| CA-B02 | Catálogo G0: gatilhos primitivos universais com avaliações, motivos, objetivos, conflitos, desfechos e consequências típicas | undefined | concluida |
| CA-B03 | Catálogo G1: situações arquetípicas que valem em qualquer história | undefined | concluida |
| CA-B04 | Catálogo G2: gêneros e tropos (transmigração, reencarnação, isekai, inserção, batalha, torneio, mecha, horror de sobrevivência, jogo mortal, monstros parceiros, duelo de cartas, espionagem, romance) | undefined | concluida |
| CA-B05 | Operações: generalizar, concretizar pelo universo, transpor para outro universo (crossover) e sugerir pelo estado | undefined | concluida |
| CA-B06 | Gerador aceita gatilho do catálogo e o diário registra o nível | undefined | concluida |
| CA-C01 | Formato da base canônica por franquia (manifesto, continuidades, canonicidade, módulos) com validador, integridade referencial e fonte por afirmação | undefined | concluida |
| CA-C02 | Ferramentas de ingestão com registro de fonte e normalização de nomes (pt-BR e original) | undefined | concluida |
| CA-C03 | Cobertura medida por franquia nos níveis A (núcleo), B (aprofundado) e C (exaustivo) | undefined | concluida |
| CA-C04 | Compilar base canônica em pacote jogável (formato 2) por continuidade e ponto de corte | undefined | concluida |
| CA-C05 | Consulta do estado do mundo num ponto da linha do tempo (quem vive, onde, com que poder e afiliação) | undefined | concluida |
| CA-C06 | Modos de entrada: transmigração, reencarnação, inserção, troca de corpo, invocação e regressão | undefined | concluida |
| CA-C07 | Eras e "início dos tempos": da origem do universo ao epílogo mais recente, com âncoras relativas | undefined | concluida |
| CA-D01 | Núcleo canônico de Jujutsu Kaisen (mangá (principal), anime, filme 0) | undefined | concluida |
| CA-D02 | Núcleo canônico de Dragon Ball (Dragon Ball, Z, Super (mangá e anime), GT (não canônico), filmes) | undefined | concluida |
| CA-D03 | Núcleo canônico de Naruto e Boruto (Naruto (mangá principal), Shippuden (anime), Boruto: Naruto Next Generations e Two Blue Vortex, novels Hiden e Shinden) | undefined | concluida |
| CA-D04 | Núcleo canônico de Bleach (mangá, anime, Thousand-Year Blood War, novels Can't Fear Your Own World) | undefined | concluida |
| CA-D05 | Núcleo canônico de Demon Slayer (Kimetsu no Yaiba) (mangá, anime, filmes) | undefined | concluida |
| CA-D06 | Núcleo canônico de My Hero Academia (Boku no Hero Academia) (mangá, anime, Vigilantes, filmes) | undefined | concluida |
| CA-D07 | Núcleo canônico de The Seven Deadly Sins (Nanatsu no Taizai) (mangá, anime, Four Knights of the Apocalypse) | undefined | concluida |
| CA-D08 | Núcleo canônico de One Piece (mangá, anime (fillers marcados), filmes, SBS e databooks) | undefined | concluida |
| CA-D09 | Núcleo canônico de Sekirei (mangá, anime) | undefined | concluida |
| CA-D10 | Núcleo canônico de Neon Genesis Evangelion (série de TV, End of Evangelion, mangá, Rebuild (continuidade divergente)) | undefined | concluida |
| CA-D11 | Núcleo canônico de Pokémon (jogos principais (gerações I a IX e enredo de cada um), anime (Ash e Horizons), mangá Adventures (continuidade à parte)) | undefined | concluida |
| CA-D12 | Núcleo canônico de Digimon (Adventure, 02, Tamers, Frontier, Savers, Xros Wars, Appmon, Adventure 2020, Ghost Game, Tri e Last Evolution, jogos) | undefined | concluida |
| CA-D13 | Núcleo canônico de Yu-Gi-Oh! (mangá original, Duel Monsters, GX, 5D's, ZEXAL, ARC-V, VRAINS, SEVENS, Go Rush) | undefined | concluida |
| CA-D14 | Núcleo canônico de Zatch Bell! (Konjiki no Gash!!) (mangá, anime, Gash 2) | undefined | concluida |
| CA-D15 | Núcleo canônico de Code Geass (R1, R2, filmes (Re;surrection), Akito) | undefined | concluida |
| CA-D16 | Núcleo canônico de Berserk (mangá (principal), animes e filmes) | undefined | concluida |
| CA-D17 | Núcleo canônico de Basilisk (mangá e anime (Kōga Ninpō Chō), Ōka Ninpō Chō) | undefined | concluida |
| CA-D18 | Núcleo canônico de Hell's Paradise (Jigokuraku) (mangá, anime) | undefined | concluida |
| CA-D19 | Núcleo canônico de Hunter x Hunter (mangá, anime 1999 e 2011) | undefined | concluida |
| CA-D20 | Núcleo canônico de Toriko (mangá, anime) | undefined | concluida |
| CA-D21 | Núcleo canônico de Prison School (mangá, anime) | undefined | concluida |
| CA-D22 | Núcleo canônico de Rosario + Vampire (mangá (temporadas I e II), anime) | undefined | concluida |
| CA-D23 | Núcleo canônico de Mahou Sensei Negima! e UQ Holder! (Negima (mangá, animes), UQ Holder! (continuação)) | undefined | concluida |
| CA-D24 | Núcleo canônico de Lord of Mysteries (romance (volume 1 a 8), donghua, Circle of Inevitability (continuação)) | undefined | concluida |
| CA-D25 | Núcleo canônico de Sakamoto Days (mangá, anime) | undefined | concluida |
| CA-D26 | Núcleo canônico de Mirai Nikki (Future Diary) (mangá, anime, Redial) | undefined | concluida |
| CA-D27 | Núcleo canônico de Spy x Family (mangá, anime, filme) | undefined | concluida |
| CA-D28 | Núcleo canônico de Black Clover (mangá, anime, filme) | undefined | concluida |
| CA-D29 | Núcleo canônico de Yu Yu Hakusho (mangá, anime) | undefined | concluida |
| CA-D30 | Núcleo canônico de JoJo's Bizarre Adventure (partes 1 a 9 (Phantom Blood a The JOJOLands), animes) | undefined | concluida |
| CA-D31 | Núcleo canônico de Highschool of the Dead (mangá, anime) | undefined | concluida |
| CA-D32 | Núcleo canônico de Cardcaptor Sakura (mangá, anime, Clear Card) | undefined | concluida |
| CA-D33 | Núcleo canônico de InuYasha (mangá, anime, The Final Act, Yashahime (continuação do anime)) | undefined | concluida |
| CA-D34 | Núcleo canônico de Rurouni Kenshin (Samurai X) (mangá, anime 1996 e 2023, Hokkaido-hen) | undefined | concluida |
| CA-D35 | Núcleo canônico de Akame ga Kill! (mangá, Zero (prólogo), anime (final divergente)) | undefined | concluida |
| CA-D36 | Núcleo canônico de Overlord (romance (light novel), anime) | undefined | concluida |
| CA-D37 | Núcleo canônico de Magi (The Labyrinth of Magic e Adventure of Sinbad) (Magi (mangá, anime), Adventure of Sinbad (prequela)) | undefined | concluida |
| CA-D38 | Núcleo canônico de Astra Lost in Space (mangá, anime) | undefined | concluida |
| CA-D39 | Núcleo canônico de Chobits (mangá, anime) | undefined | concluida |
| CA-D40 | Núcleo canônico de Fullmetal Alchemist (mangá e Brotherhood (principal), anime 2003 (continuidade divergente)) | undefined | concluida |
| CA-E01 | Aprofundar Jujutsu Kaisen: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CA-E02 | Aprofundar Dragon Ball: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CA-E03 | Aprofundar Naruto e Boruto: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CA-E04 | Aprofundar Bleach: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CA-E05 | Aprofundar Demon Slayer (Kimetsu no Yaiba): personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CA-E06 | Aprofundar My Hero Academia (Boku no Hero Academia): personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CA-E07 | Aprofundar The Seven Deadly Sins (Nanatsu no Taizai): personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CA-E08 | Aprofundar One Piece: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CA-E09 | Aprofundar Sekirei: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CA-E10 | Aprofundar Neon Genesis Evangelion: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CA-E11 | Aprofundar Pokémon: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CA-E12 | Aprofundar Digimon: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CA-E13 | Aprofundar Yu-Gi-Oh!: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CA-E14 | Aprofundar Zatch Bell! (Konjiki no Gash!!): personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CA-E15 | Aprofundar Code Geass: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CA-E16 | Aprofundar Berserk: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CA-E17 | Aprofundar Basilisk: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CA-E18 | Aprofundar Hell's Paradise (Jigokuraku): personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CA-E19 | Aprofundar Hunter x Hunter: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CA-E20 | Aprofundar Toriko: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CA-E21 | Aprofundar Prison School: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CA-E22 | Aprofundar Rosario + Vampire: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CA-E23 | Aprofundar Mahou Sensei Negima! e UQ Holder!: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CA-E24 | Aprofundar Lord of Mysteries: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CA-E25 | Aprofundar Sakamoto Days: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CA-E26 | Aprofundar Mirai Nikki (Future Diary): personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CA-E27 | Aprofundar Spy x Family: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CA-E28 | Aprofundar Black Clover: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CA-E29 | Aprofundar Yu Yu Hakusho: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CA-E30 | Aprofundar JoJo's Bizarre Adventure: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CA-E31 | Aprofundar Highschool of the Dead: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CA-E32 | Aprofundar Cardcaptor Sakura: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CA-E33 | Aprofundar InuYasha: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CA-E34 | Aprofundar Rurouni Kenshin (Samurai X): personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CA-E35 | Aprofundar Akame ga Kill!: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CA-E36 | Aprofundar Overlord: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CA-E37 | Aprofundar Magi (The Labyrinth of Magic e Adventure of Sinbad): personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CA-E38 | Aprofundar Astra Lost in Space: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CA-E39 | Aprofundar Chobits: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CA-E40 | Aprofundar Fullmetal Alchemist: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CA-F01 | Pokémon: todas as espécies e formas (tipos, geração, evoluções, região) e o enredo de cada jogo principal | undefined | concluida |
| CA-F02 | Pokémon: golpes, habilidades, tabela de tipos e itens-chave | undefined | concluida |
| CA-F03 | Digimon: espécies, níveis de evolução e atributos do elenco das séries | undefined | concluida |
| CA-F04 | Catálogos de poderes: frutas do diabo, Stands, zanpakutō, individualidades, técnicas e kekkei genkai, Nen, grimórios, respirações | undefined | concluida |
| CA-F05 | Yu-Gi-Oh!: cartas e arquétipos usados pelos personagens e as regras de duelo de cada era | undefined | concluida |
| CA-F06 | Lord of Mysteries: os 22 caminhos e suas sequências, artefatos selados e divindades | undefined | concluida |
| CA-F07 | Glossário pt-BR e original de todas as franquias (nomes oficiais no Brasil quando existirem) | undefined | concluida |
| CA-F08 | Índice das cosmologias: do início dos tempos de cada franquia lado a lado | undefined | concluida |
| CA-G01 | Matriz de compatibilidade dos sistemas de poder entre as franquias e regras de conversão padrão | undefined | concluida |
| CA-G02 | Compilar crossover de duas ou mais franquias (ponto de corte em cada, relógios, conversões e pontes canônicas) | undefined | concluida |
| CA-G03 | Gerar um capítulo de transmigração ou reencarnação em cada franquia | undefined | concluida |
| CA-G04 | Demonstração: um viajante atravessa três franquias com continuidade | undefined | concluida |
| CA-G05 | Gatilhos de nível G3/G4 das franquias movendo os personagens no gerador | undefined | concluida |
| CA-H01 | Auditoria de amostra das afirmações contra as fontes citadas, feita por um revisor separado | undefined | concluida |
| CA-H02 | Consistência temporal e de estado (ninguém age depois de morto, idades possíveis, afiliações sem sobreposição) | undefined | concluida |
| CA-H03 | Relatório final de cobertura por franquia e nível, com as lacunas | undefined | concluida |
| CA-H04 | Manual do autor para a base canônica (franquia, continuidade, ponto de corte, modo de entrada, crossover) | undefined | concluida |
| CA-H05 | Encerrar o programa CA: IDs, dependências e evidências reconciliados, nenhuma afirmação sem fonte | undefined | concluida |
| CB-A01 | Modelo das regras do mundo: o sobrenatural existe? de onde vem o poder, como se obtém, custo, limites, quem pode usar, herança, tecnologia, morte e pós-vida, tempo e dimensões, divindades, espécies | undefined | concluida |
| CB-A02 | Tipos de obra e continuidades para quadrinhos (Terras, reboots e crises), séries live-action e tokusatsu, livros, peças e jogos | undefined | concluida |
| CB-A03 | Grupos de franquias (multisséries como Kamen Rider, Marvel e DC) com pontes canônicas entre os membros | undefined | concluida |
| CB-R01 | Regras do mundo de jujutsu-kaisen | undefined | concluida |
| CB-R02 | Regras do mundo de dragon-ball | undefined | concluida |
| CB-R03 | Regras do mundo de naruto | undefined | concluida |
| CB-R04 | Regras do mundo de bleach | undefined | concluida |
| CB-R05 | Regras do mundo de demon-slayer | undefined | concluida |
| CB-R06 | Regras do mundo de my-hero-academia | undefined | concluida |
| CB-R07 | Regras do mundo de nanatsu-no-taizai | undefined | concluida |
| CB-R08 | Regras do mundo de one-piece | undefined | concluida |
| CB-R09 | Regras do mundo de sekirei | undefined | concluida |
| CB-R10 | Regras do mundo de evangelion | undefined | concluida |
| CB-R11 | Regras do mundo de pokemon | undefined | concluida |
| CB-R12 | Regras do mundo de digimon | undefined | concluida |
| CB-R13 | Regras do mundo de yu-gi-oh | undefined | concluida |
| CB-R14 | Regras do mundo de zatch-bell | undefined | concluida |
| CB-R15 | Regras do mundo de code-geass | undefined | concluida |
| CB-R16 | Regras do mundo de berserk | undefined | concluida |
| CB-R17 | Regras do mundo de basilisk | undefined | concluida |
| CB-R18 | Regras do mundo de hells-paradise | undefined | concluida |
| CB-R19 | Regras do mundo de hunter-x-hunter | undefined | concluida |
| CB-R20 | Regras do mundo de toriko | undefined | concluida |
| CB-R21 | Regras do mundo de prison-school | undefined | concluida |
| CB-R22 | Regras do mundo de rosario-vampire | undefined | concluida |
| CB-R23 | Regras do mundo de negima | undefined | concluida |
| CB-R24 | Regras do mundo de lord-of-mysteries | undefined | concluida |
| CB-R25 | Regras do mundo de sakamoto-days | undefined | concluida |
| CB-R26 | Regras do mundo de mirai-nikki | undefined | concluida |
| CB-R27 | Regras do mundo de spy-x-family | undefined | concluida |
| CB-R28 | Regras do mundo de black-clover | undefined | concluida |
| CB-R29 | Regras do mundo de yu-yu-hakusho | undefined | concluida |
| CB-R30 | Regras do mundo de jojo | undefined | concluida |
| CB-R31 | Regras do mundo de highschool-of-the-dead | undefined | concluida |
| CB-R32 | Regras do mundo de cardcaptor-sakura | undefined | concluida |
| CB-R33 | Regras do mundo de inuyasha | undefined | concluida |
| CB-R34 | Regras do mundo de rurouni-kenshin | undefined | concluida |
| CB-R35 | Regras do mundo de akame-ga-kill | undefined | concluida |
| CB-R36 | Regras do mundo de overlord | undefined | concluida |
| CB-R37 | Regras do mundo de magi | undefined | concluida |
| CB-R38 | Regras do mundo de astra-lost-in-space | undefined | concluida |
| CB-R39 | Regras do mundo de chobits | undefined | concluida |
| CB-R40 | Regras do mundo de fullmetal-alchemist | undefined | concluida |
| CB-D01 | Núcleo canônico de Cowboy Bebop (anime (principal), filme Knockin' on Heaven's Door, dois mangás, série live-action da Netflix) | undefined | concluida |
| CB-D02 | Núcleo canônico de Blade & Soul (jogo MMORPG (principal), anime de 2014, Blade & Soul Revolution e quadrinhos) | undefined | concluida |
| CB-D03 | Núcleo canônico de Mushoku Tensei (web novel e light novel (principal), mangá, anime) | undefined | concluida |
| CB-D04 | Núcleo canônico de Guilty Gear (jogos de luta (principal, de Guilty Gear a Strive), anime Strive: Dual Rulers, romances e dramas) | undefined | concluida |
| CB-D05 | Núcleo canônico de Harry Potter (os sete livros (principal), os oito filmes, Animais Fantásticos e A Criança Amaldiçoada) | undefined | concluida |
| CB-D06 | Núcleo canônico de Matrix (os quatro filmes (principal), Animatrix, jogos (Enter the Matrix, The Matrix Online, Path of Neo) e quadrinhos) | undefined | concluida |
| CB-D07 | Núcleo canônico de Marvel (quadrinhos) (Terra-616 (principal), Ultimate (Terra-1610 e Terra-6160) e outras Terras) | undefined | concluida |
| CB-D08 | Núcleo canônico de Marvel nos filmes (MCU e outros) (MCU (Terra-199999, filmes e séries, fases e sagas), X-Men da Fox, Homem-Aranha da Sony) | undefined | concluida |
| CB-D09 | Núcleo canônico de Marvel em animação (X-Men: The Animated Series e X-Men '97, Spider-Man (1994), The Spectacular Spider-Man, Avengers: Earth's Mightiest Heroes, filmes animados) | undefined | concluida |
| CB-D10 | Núcleo canônico de Marvel em mangá (Spider-Man (mangá de Ikegami), X-Men (mangá), Marvel Anime e outras versões em mangá) | undefined | concluida |
| CB-D11 | Núcleo canônico de DC (quadrinhos) (Terra principal (Nova Terra, Novos 52, Renascimento e Infinite Frontier), Crises e Terras do multiverso) | undefined | concluida |
| CB-D12 | Núcleo canônico de DC nos filmes (DCEU, DCU e outros) (DCEU (2013–2023), DCU (desde 2025), trilogia Batman de Nolan e outros filmes) | undefined | concluida |
| CB-D13 | Núcleo canônico de DC em animação (DCAU (Batman: TAS, Superman: TAS, Liga da Justiça), Young Justice, Teen Titans, DCAMU e outras) | undefined | concluida |
| CB-D14 | Núcleo canônico de DC em mangá (Batman: Justice Buster, Batman Ninja, Superman vs. Meshi, Batman e a Liga da Justiça (mangá) e outros) | undefined | concluida |
| CB-D15 | Núcleo canônico de Kamen Rider (1971) (série de TV de 1971 (principal), filmes, especiais e mangás) | undefined | concluida |
| CB-D16 | Núcleo canônico de Kamen Rider V3 (série de TV de 1973 (principal), filmes, especiais e mangás) | undefined | concluida |
| CB-D17 | Núcleo canônico de Kamen Rider X (série de TV de 1974 (principal), filmes, especiais e mangás) | undefined | concluida |
| CB-D18 | Núcleo canônico de Kamen Rider Amazon (série de TV de 1974 (principal), filmes, especiais e mangás) | undefined | concluida |
| CB-D19 | Núcleo canônico de Kamen Rider Stronger (série de TV de 1975 (principal), filmes, especiais e mangás) | undefined | concluida |
| CB-D20 | Núcleo canônico de Kamen Rider (Skyrider) (série de TV de 1979 (principal), filmes, especiais e mangás) | undefined | concluida |
| CB-D21 | Núcleo canônico de Kamen Rider Super-1 (série de TV de 1980 (principal), filmes, especiais e mangás) | undefined | concluida |
| CB-D22 | Núcleo canônico de Kamen Rider Black (série de TV de 1987 (principal), filmes, especiais e mangás) | undefined | concluida |
| CB-D23 | Núcleo canônico de Kamen Rider Black RX (série de TV de 1988 (principal), filmes, especiais e mangás) | undefined | concluida |
| CB-D24 | Núcleo canônico de Kamen Rider Kuuga (série de TV de 2000 (principal), filmes, especiais e mangás) | undefined | concluida |
| CB-D25 | Núcleo canônico de Kamen Rider Agito (série de TV de 2001 (principal), filmes, especiais e mangás) | undefined | concluida |
| CB-D26 | Núcleo canônico de Kamen Rider Ryuki (série de TV de 2002 (principal), filmes, especiais e mangás) | undefined | concluida |
| CB-D27 | Núcleo canônico de Kamen Rider 555 (Faiz) (série de TV de 2003 (principal), filmes, especiais e mangás) | undefined | concluida |
| CB-D28 | Núcleo canônico de Kamen Rider Blade (série de TV de 2004 (principal), filmes, especiais e mangás) | undefined | concluida |
| CB-D29 | Núcleo canônico de Kamen Rider Hibiki (série de TV de 2005 (principal), filmes, especiais e mangás) | undefined | concluida |
| CB-D30 | Núcleo canônico de Kamen Rider Kabuto (série de TV de 2006 (principal), filmes, especiais e mangás) | undefined | concluida |
| CB-D31 | Núcleo canônico de Kamen Rider Den-O (série de TV de 2007 (principal), filmes, especiais e mangás) | undefined | concluida |
| CB-D32 | Núcleo canônico de Kamen Rider Kiva (série de TV de 2008 (principal), filmes, especiais e mangás) | undefined | concluida |
| CB-D33 | Núcleo canônico de Kamen Rider Decade (série de TV de 2009 (principal), filmes, especiais e mangás) | undefined | concluida |
| CB-D34 | Núcleo canônico de Kamen Rider W (série de TV de 2009 (principal), filmes, especiais e mangás) | undefined | concluida |
| CB-D35 | Núcleo canônico de Kamen Rider OOO (série de TV de 2010 (principal), filmes, especiais e mangás) | undefined | concluida |
| CB-D36 | Núcleo canônico de Kamen Rider Fourze (série de TV de 2011 (principal), filmes, especiais e mangás) | undefined | concluida |
| CB-D37 | Núcleo canônico de Kamen Rider Wizard (série de TV de 2012 (principal), filmes, especiais e mangás) | undefined | concluida |
| CB-D38 | Núcleo canônico de Kamen Rider Gaim (série de TV de 2013 (principal), filmes, especiais e mangás) | undefined | concluida |
| CB-D39 | Núcleo canônico de Kamen Rider Drive (série de TV de 2014 (principal), filmes, especiais e mangás) | undefined | concluida |
| CB-D40 | Núcleo canônico de Kamen Rider Ghost (série de TV de 2015 (principal), filmes, especiais e mangás) | undefined | concluida |
| CB-D41 | Núcleo canônico de Kamen Rider Ex-Aid (série de TV de 2016 (principal), filmes, especiais e mangás) | undefined | concluida |
| CB-D42 | Núcleo canônico de Kamen Rider Build (série de TV de 2017 (principal), filmes, especiais e mangás) | undefined | concluida |
| CB-D43 | Núcleo canônico de Kamen Rider Zi-O (série de TV de 2018 (principal), filmes, especiais e mangás) | undefined | concluida |
| CB-D44 | Núcleo canônico de Kamen Rider Zero-One (série de TV de 2019 (principal), filmes, especiais e mangás) | undefined | concluida |
| CB-D45 | Núcleo canônico de Kamen Rider Saber (série de TV de 2020 (principal), filmes, especiais e mangás) | undefined | concluida |
| CB-D46 | Núcleo canônico de Kamen Rider Revice (série de TV de 2021 (principal), filmes, especiais e mangás) | undefined | concluida |
| CB-D47 | Núcleo canônico de Kamen Rider Geats (série de TV de 2022 (principal), filmes, especiais e mangás) | undefined | concluida |
| CB-D48 | Núcleo canônico de Kamen Rider Gotchard (série de TV de 2023 (principal), filmes, especiais e mangás) | undefined | concluida |
| CB-D49 | Núcleo canônico de Kamen Rider Gavv (série de TV de 2024 (principal), filmes, especiais e mangás) | undefined | concluida |
| CB-D50 | Núcleo canônico de Kamen Rider Zeztz (série de TV de 2025 (principal), filmes, especiais e mangás) | undefined | concluida |
| CB-D51 | Núcleo canônico de Kamen Rider MY-TH (série de TV de 2026 (principal), filmes, especiais e mangás) | undefined | concluida |
| CB-D52 | Núcleo canônico de Tojima Tanzaburo Wants to Be a Kamen Rider (mangá (principal) e anime (2025–2026)) | undefined | concluida |
| CB-E01 | Aprofundar Cowboy Bebop: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E02 | Aprofundar Blade & Soul: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E03 | Aprofundar Mushoku Tensei: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E04 | Aprofundar Guilty Gear: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E05 | Aprofundar Harry Potter: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E06 | Aprofundar Matrix: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E07 | Aprofundar Marvel (quadrinhos): personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E08 | Aprofundar Marvel nos filmes (MCU e outros): personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E09 | Aprofundar Marvel em animação: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E10 | Aprofundar Marvel em mangá: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E11 | Aprofundar DC (quadrinhos): personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E12 | Aprofundar DC nos filmes (DCEU, DCU e outros): personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E13 | Aprofundar DC em animação: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E14 | Aprofundar DC em mangá: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E15 | Aprofundar Kamen Rider (1971): personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E16 | Aprofundar Kamen Rider V3: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E17 | Aprofundar Kamen Rider X: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E18 | Aprofundar Kamen Rider Amazon: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E19 | Aprofundar Kamen Rider Stronger: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E20 | Aprofundar Kamen Rider (Skyrider): personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E21 | Aprofundar Kamen Rider Super-1: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E22 | Aprofundar Kamen Rider Black: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E23 | Aprofundar Kamen Rider Black RX: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E24 | Aprofundar Kamen Rider Kuuga: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E25 | Aprofundar Kamen Rider Agito: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E26 | Aprofundar Kamen Rider Ryuki: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E27 | Aprofundar Kamen Rider 555 (Faiz): personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E28 | Aprofundar Kamen Rider Blade: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E29 | Aprofundar Kamen Rider Hibiki: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E30 | Aprofundar Kamen Rider Kabuto: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E31 | Aprofundar Kamen Rider Den-O: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E32 | Aprofundar Kamen Rider Kiva: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E33 | Aprofundar Kamen Rider Decade: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E34 | Aprofundar Kamen Rider W: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E35 | Aprofundar Kamen Rider OOO: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E36 | Aprofundar Kamen Rider Fourze: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E37 | Aprofundar Kamen Rider Wizard: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E38 | Aprofundar Kamen Rider Gaim: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E39 | Aprofundar Kamen Rider Drive: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E40 | Aprofundar Kamen Rider Ghost: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E41 | Aprofundar Kamen Rider Ex-Aid: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E42 | Aprofundar Kamen Rider Build: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E43 | Aprofundar Kamen Rider Zi-O: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E44 | Aprofundar Kamen Rider Zero-One: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E45 | Aprofundar Kamen Rider Saber: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E46 | Aprofundar Kamen Rider Revice: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E47 | Aprofundar Kamen Rider Geats: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E48 | Aprofundar Kamen Rider Gotchard: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E49 | Aprofundar Kamen Rider Gavv: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E50 | Aprofundar Kamen Rider Zeztz: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E51 | Aprofundar Kamen Rider MY-TH: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-E52 | Aprofundar Tojima Tanzaburo Wants to Be a Kamen Rider: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CB-F01 | One Piece: linha do tempo datada da Library of Ohara (thelibraryofohara.com), do passado remoto ao presente, conferida com as outras fontes | undefined | concluida |
| CB-F02 | Rosario + Vampire: o mangá inteiro (Temporadas I e II), com elenco, eventos e glossário do mangá separados do anime | undefined | concluida |
| CB-F03 | Mangá em toda franquia: toda adaptação ou obra em mangá registrada como continuidade, com eventos próprios ou sem divergência registrada | undefined | concluida |
| CB-F04 | Marvel e DC: eras editoriais, grandes eventos e as Terras do multiverso | undefined | concluida |
| CB-F05 | Filmes de Marvel e DC: cada filme e série com o lugar na linha do tempo (fases, sagas, universos) | undefined | concluida |
| CB-F06 | Kamen Rider: catálogo de Riders de todas as séries (usuário, dispositivo de transformação, formas principais) | undefined | concluida |
| CB-F07 | Harry Potter: feitiços, criaturas, objetos mágicos, Casas e as regras da magia | undefined | concluida |
| CB-F08 | Mushoku Tensei: sistema de magia (níveis, escolas, encantamentos), estilos de espada e raças | undefined | concluida |
| CB-F09 | Guilty Gear: linha do tempo dos jogos (Cruzada, Gears, Magia) e o elenco jogável de cada jogo | undefined | concluida |
| CB-F10 | Matrix: regras da simulação, versões da Matrix e ciclos do Escolhido, e as obras derivadas na ordem | undefined | concluida |
| CB-F11 | Blade & Soul (escolas marciais, classes e raças) e Cowboy Bebop (sistema solar colonizado, Gates, sindicatos) | undefined | concluida |
| CB-G01 | Matriz de compatibilidade ampliada às franquias novas, a partir das regras do mundo (magia, tecnologia, tokusatsu, quadrinhos) | undefined | concluida |
| CB-G02 | Gerar um capítulo de transmigração ou reencarnação em cada franquia nova | undefined | concluida |
| CB-G03 | Demonstração: um viajante atravessa Harry Potter, Matrix e Kamen Rider, com memória, inventário e poderes convertidos pelas regras do mundo | undefined | concluida |
| CB-H01 | Auditoria de amostra (franquias novas e regras do mundo) contra as fontes citadas, por revisores separados | undefined | concluida |
| CB-H02 | Consistência temporal e de estado em todas as franquias (novas e antigas) | undefined | concluida |
| CB-H03 | Relatório final de cobertura (níveis A, B, C e R) de todas as franquias, com as lacunas | undefined | concluida |
| CB-H04 | Manual do autor atualizado: regras do mundo, grupos de franquias, quadrinhos, tokusatsu e livros | undefined | concluida |
| CB-H05 | Encerrar o programa CB: IDs, dependências e evidências reconciliados, nenhuma afirmação sem fonte | undefined | concluida |
| CC-A01 | Linha do tempo de jogos de luta: eventos na ordem da história, com o jogo de origem e o ano de lançamento, e a separação entre enredo canônico e finais de personagem não canônicos | undefined | concluida |
| CC-D01 | Núcleo canônico de Street Fighter (jogos de luta (principal, de Street Fighter a Street Fighter 6, na ordem da história: Alpha, I, II, IV, V, III, 6), animes e filmes (Street Fighter II: The Animated Movie, Street Fighter II V, Alpha, os filmes live-action), série animada dos EUA e mangás) | undefined | concluida |
| CC-D02 | Núcleo canônico de The King of Fighters (jogos de luta (principal, de KOF '94 a KOF XV, por sagas: Orochi, NESTS, Ash e a saga de Verse), spin-offs (Maximum Impact, KOF 2000 e Kyo), animes e mangás, ligações com Fatal Fury, Art of Fighting, Ikari Warriors e Psycho Soldier) | undefined | concluida |
| CC-D03 | Núcleo canônico de Darkstalkers (jogos de luta (principal: Darkstalkers, Night Warriors, Vampire Savior e as revisões), o OVA Night Warriors, a série animada dos EUA, mangás e romances) | undefined | concluida |
| CC-D04 | Núcleo canônico de Kenichi: O Discípulo Mais Forte da História (mangá de Syun Matsuena (principal, 61 volumes), anime de 2006 (divergente no fim), OVAs e o mangá anterior (Tatsujin Kenichi)) | undefined | concluida |
| CC-D05 | Núcleo canônico de Baki (mangá de Keisuke Itagaki em sagas (principal: Grappler Baki, Baki, Hanma Baki, Baki-Dou, Baki Rahen e as seguintes), OVA de 1994, anime de 2001 e o da Netflix (2018 em diante), spin-offs e o encontro com Kengan Ashura) | undefined | concluida |
| CC-E01 | Aprofundar Street Fighter: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CC-E02 | Aprofundar The King of Fighters: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CC-E03 | Aprofundar Darkstalkers: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CC-E04 | Aprofundar Kenichi: O Discípulo Mais Forte da História: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CC-E05 | Aprofundar Baki: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CC-F01 | Street Fighter: cada jogo principal na ordem da história, com enredo, elenco e o ano; Shadaloo, Satsui no Hado, o Hado e o Psycho Power; animes, filmes e mangás com a continuidade de cada um | undefined | concluida |
| CC-F02 | The King of Fighters: as sagas com os torneios, os times de cada edição, os clãs (Kusanagi, Yagami, Yata), Orochi, NESTS, Those from the Past e Verse; ligação com Fatal Fury e Art of Fighting | undefined | concluida |
| CC-F03 | Darkstalkers: os jogos com o enredo, as três casas nobres do Makai, as espécies de monstros do elenco e as adaptações (OVA, série dos EUA, mangás) | undefined | concluida |
| CC-F04 | Kenichi: os mestres de Ryozanpaku e as artes de cada um, Yami (Um Golpe Nove Reis, Oito Punhos de Yami), Shinpaku e Ragnarok, os níveis de força e os estilos Sei e Dou; anime e mangá comparados | undefined | concluida |
| CC-F05 | Baki: as sagas do mangá com os torneios e as lutas centrais, a família Hanma, os prisioneiros condenados, Pickle, Musashi, e os animes de cada saga | undefined | concluida |
| CC-F06 | Mangá e anime nas cinco franquias: toda adaptação registrada como continuidade, com eventos próprios ou sem divergência registrada | undefined | concluida |
| CC-G01 | Matriz de compatibilidade ampliada às cinco franquias, a partir das regras do mundo (ki, Hado, magia do Makai, artes marciais sem poder) | undefined | concluida |
| CC-G02 | Gerar um capítulo de transmigração ou reencarnação em cada franquia nova | undefined | concluida |
| CC-G03 | Demonstração: um lutador atravessa Street Fighter, Darkstalkers e Baki, com memória, inventário e técnicas convertidas pelas regras do mundo | undefined | concluida |
| CC-H01 | Auditoria de amostra das cinco franquias contra as fontes citadas, por revisores separados | undefined | concluida |
| CC-H02 | Consistência temporal e de estado em todas as franquias | undefined | concluida |
| CC-H03 | Relatório final de cobertura (níveis A, B, C e R) das cinco franquias, com as lacunas | undefined | concluida |
| CC-H04 | Manual do autor atualizado: jogos de luta e mangás de artes marciais | undefined | concluida |
| CC-H05 | Encerrar o programa CC: IDs, dependências e evidências reconciliados, nenhuma afirmação sem fonte | undefined | concluida |
| CD-A01 | Triagem da lista de 38: quais já estão na base, com que nível, e quais faltam (com os nomes equivalentes, como Boku no Hero = my-hero-academia) | undefined | concluida |
| CD-D01 | Núcleo canônico de To Love-Ru (mangá (To Love-Ru e To Love-Ru Darkness) como continuidade principal, animes e OVAs; conteúdo ecchi com estudantes: só fatos de enredo) | undefined | concluida |
| CD-D02 | Núcleo canônico de Black Lagoon (mangá de Rei Hiroe (principal), anime de 2006, The Second Barrage e Roberta's Blood Trail) | undefined | concluida |
| CD-D03 | Núcleo canônico de Black Cat (mangá de Kentaro Yabuki (principal) e anime de 2005, que diverge) | undefined | concluida |
| CD-D04 | Núcleo canônico de Dance in the Vampire Bund (mangá de Nozomu Tamaki (principal), anime de 2010 e continuações (Age of Scarlet Order, Secret Chronicles); só fatos de enredo) | undefined | concluida |
| CD-D05 | Núcleo canônico de Ghost in the Shell (mangá de Masamune Shirow (principal), filmes de Oshii, Stand Alone Complex, Arise, SAC_2045 e o filme live-action, cada um como continuidade) | undefined | concluida |
| CD-D06 | Núcleo canônico de KonoSuba (light novel de Natsume Akatsuki (principal), mangá, anime, filme Legend of Crimson e spin-offs) | undefined | concluida |
| CD-D07 | Núcleo canônico de Noblesse (webtoon de Son Jeho e Lee Kwangsu (principal), anime de 2020 e ONAs) | undefined | concluida |
| CD-D08 | Núcleo canônico de DanMachi (light novel de Fujino Ōmori (principal), Sword Oratoria e os animes) | undefined | concluida |
| CD-D09 | Núcleo canônico de Tokyo Ghoul (mangá de Sui Ishida (Tokyo Ghoul e :re, principal), anime com √A divergente e filmes live-action) | undefined | concluida |
| CD-D10 | Núcleo canônico de Frieren (mangá de Kanehito Yamada e Tsukasa Abe (principal) e anime) | undefined | concluida |
| CD-D11 | Núcleo canônico de Fairy Tail (mangá de Hiro Mashima (principal), anime, filmes e 100 Years Quest) | undefined | concluida |
| CD-D12 | Núcleo canônico de Freezing (manhwa de Dall-Young Lim e Kwang-Hyun Kim (principal) e anime; só fatos de enredo) | undefined | concluida |
| CD-D13 | Núcleo canônico de Solo Leveling (web novel de Chugong (principal), webtoon, anime e Ragnarok) | undefined | concluida |
| CD-D14 | Núcleo canônico de One Punch Man (webcomic de ONE e mangá de Yusuke Murata (principal) e anime) | undefined | concluida |
| CD-E01 | Aprofundar To Love-Ru: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CD-E02 | Aprofundar Black Lagoon: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CD-E03 | Aprofundar Black Cat: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CD-E04 | Aprofundar Dance in the Vampire Bund: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CD-E05 | Aprofundar Ghost in the Shell: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CD-E06 | Aprofundar KonoSuba: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CD-E07 | Aprofundar Noblesse: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CD-E08 | Aprofundar DanMachi: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CD-E09 | Aprofundar Tokyo Ghoul: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CD-E10 | Aprofundar Frieren: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CD-E11 | Aprofundar Fairy Tail: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CD-E12 | Aprofundar Freezing: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CD-E13 | Aprofundar Solo Leveling: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CD-E14 | Aprofundar One Punch Man: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CD-M01 | Revisar prison-school: todas as mídias (mangá, anime, filmes, novels, jogos) como continuidades, pelo menos três fontes e as 12 regras do mundo | undefined | concluida |
| CD-M02 | Revisar chobits: todas as mídias (mangá, anime, filmes, novels, jogos) como continuidades, pelo menos três fontes e as 12 regras do mundo | undefined | concluida |
| CD-M03 | Revisar kenichi: todas as mídias (mangá, anime, filmes, novels, jogos) como continuidades, pelo menos três fontes e as 12 regras do mundo | undefined | concluida |
| CD-M04 | Revisar pokemon: todas as mídias (mangá, anime, filmes, novels, jogos) como continuidades, pelo menos três fontes e as 12 regras do mundo | undefined | concluida |
| CD-M05 | Revisar sekirei: todas as mídias (mangá, anime, filmes, novels, jogos) como continuidades, pelo menos três fontes e as 12 regras do mundo | undefined | concluida |
| CD-M06 | Revisar spy-x-family: todas as mídias (mangá, anime, filmes, novels, jogos) como continuidades, pelo menos três fontes e as 12 regras do mundo | undefined | concluida |
| CD-M07 | Revisar hells-paradise: todas as mídias (mangá, anime, filmes, novels, jogos) como continuidades, pelo menos três fontes e as 12 regras do mundo | undefined | concluida |
| CD-M08 | Revisar cowboy-bebop: todas as mídias (mangá, anime, filmes, novels, jogos) como continuidades, pelo menos três fontes e as 12 regras do mundo | undefined | concluida |
| CD-M09 | Revisar rosario-vampire: todas as mídias (mangá, anime, filmes, novels, jogos) como continuidades, pelo menos três fontes e as 12 regras do mundo | undefined | concluida |
| CD-M10 | Revisar hunter-x-hunter: todas as mídias (mangá, anime, filmes, novels, jogos) como continuidades, pelo menos três fontes e as 12 regras do mundo | undefined | concluida |
| CD-M11 | Revisar akame-ga-kill: todas as mídias (mangá, anime, filmes, novels, jogos) como continuidades, pelo menos três fontes e as 12 regras do mundo | undefined | concluida |
| CD-M12 | Revisar fullmetal-alchemist: todas as mídias (mangá, anime, filmes, novels, jogos) como continuidades, pelo menos três fontes e as 12 regras do mundo | undefined | concluida |
| CD-M13 | Revisar my-hero-academia: todas as mídias (mangá, anime, filmes, novels, jogos) como continuidades, pelo menos três fontes e as 12 regras do mundo | undefined | concluida |
| CD-M14 | Revisar code-geass: todas as mídias (mangá, anime, filmes, novels, jogos) como continuidades, pelo menos três fontes e as 12 regras do mundo | undefined | concluida |
| CD-M15 | Revisar mushoku-tensei: todas as mídias (mangá, anime, filmes, novels, jogos) como continuidades, pelo menos três fontes e as 12 regras do mundo | undefined | concluida |
| CD-M16 | Revisar jujutsu-kaisen: todas as mídias (mangá, anime, filmes, novels, jogos) como continuidades, pelo menos três fontes e as 12 regras do mundo | undefined | concluida |
| CD-M17 | Revisar magi: todas as mídias (mangá, anime, filmes, novels, jogos) como continuidades, pelo menos três fontes e as 12 regras do mundo | undefined | concluida |
| CD-M18 | Revisar one-piece: todas as mídias (mangá, anime, filmes, novels, jogos) como continuidades, pelo menos três fontes e as 12 regras do mundo | undefined | concluida |
| CD-M19 | Revisar evangelion: todas as mídias (mangá, anime, filmes, novels, jogos) como continuidades, pelo menos três fontes e as 12 regras do mundo | undefined | concluida |
| CD-M20 | Revisar naruto: todas as mídias (mangá, anime, filmes, novels, jogos) como continuidades, pelo menos três fontes e as 12 regras do mundo | undefined | concluida |
| CD-M21 | Revisar black-clover: todas as mídias (mangá, anime, filmes, novels, jogos) como continuidades, pelo menos três fontes e as 12 regras do mundo | undefined | concluida |
| CD-M22 | Revisar nanatsu-no-taizai: todas as mídias (mangá, anime, filmes, novels, jogos) como continuidades, pelo menos três fontes e as 12 regras do mundo | undefined | concluida |
| CD-M23 | Revisar bleach: todas as mídias (mangá, anime, filmes, novels, jogos) como continuidades, pelo menos três fontes e as 12 regras do mundo | undefined | concluida |
| CD-M24 | Revisar dragon-ball: todas as mídias (mangá, anime, filmes, novels, jogos) como continuidades, pelo menos três fontes e as 12 regras do mundo | undefined | concluida |
| CD-F01 | Catálogo de mídias dos 38 títulos: cada obra (mangá, anime, filme, novel, jogo) com tipo, anos e continuidade | undefined | concluida |
| CD-F02 | Catálogo dos sistemas de poder das 14 franquias novas (níveis, ranques, tipos), ligado às regras do mundo | undefined | concluida |
| CD-G01 | Matriz de compatibilidade ampliada às 14 franquias novas, a partir das regras do mundo | undefined | concluida |
| CD-G02 | Gerar um capítulo de transmigração ou reencarnação em cada franquia nova | undefined | concluida |
| CD-G03 | Demonstração: um viajante atravessa Frieren, Solo Leveling e One Punch Man, com memória, inventário e poderes convertidos pelas regras do mundo | undefined | concluida |
| CD-H01 | Auditoria de amostra das 14 franquias novas e das revisões contra as fontes citadas, por revisores separados | undefined | concluida |
| CD-H02 | Consistência temporal e de estado em todas as franquias | undefined | concluida |
| CD-H03 | Relatório final de cobertura (níveis A, B, C e R) dos 38 títulos, com as lacunas | undefined | concluida |
| CD-H04 | Manual do autor atualizado: triagem de listas e revisão de franquias existentes | undefined | concluida |
| CD-H05 | Encerrar o programa CD: IDs, dependências e evidências reconciliados, nenhuma afirmação sem fonte | undefined | concluida |
| CE-A01 | Triagem da lista de 46: o que já está na base, o que é a mesma franquia, o que fica fora e por quê, e o que falta | undefined | concluida |
| CE-D01 | Núcleo canônico de Ichigo 100% (mangá de Mizuki Kawashita (principal) e anime) | undefined | concluida |
| CE-D02 | Núcleo canônico de Air Gear (mangá de Oh! Great (principal), anime e OVAs) | undefined | concluida |
| CE-D03 | Núcleo canônico de Mahou Shoujo Lyrical Nanoha (séries de anime (principal), filmes e mangás) | undefined | concluida |
| CE-D04 | Núcleo canônico de Witchblade (anime da Gonzo de 2006 (principal), quadrinhos da Top Cow e mangá) | undefined | concluida |
| CE-D05 | Núcleo canônico de Shokugeki no Souma (Food Wars!) (mangá de Yūto Tsukuda e Shun Saeki (principal) e anime) | undefined | concluida |
| CE-D06 | Núcleo canônico de High School DxD (light novels de Ichiei Ishibumi (principal), anime e mangá) | undefined | concluida |
| CE-D07 | Núcleo canônico de Monster Musume no Iru Nichijou (mangá de Okayado (principal) e anime) | undefined | concluida |
| CE-D08 | Núcleo canônico de Monogatari (Nekomonogatari: Kuro) (romances de Nisio Isin (principal) e animes da Shaft) | undefined | concluida |
| CE-D09 | Núcleo canônico de Hajimete no Gal (mangá de Meguru Ueno (principal) e anime) | undefined | concluida |
| CE-D10 | Núcleo canônico de Sora no Otoshimono (mangá de Suu Minazuki (principal), anime e filmes) | undefined | concluida |
| CE-D11 | Núcleo canônico de Plunderer (mangá de Suu Minazuki (principal) e anime) | undefined | concluida |
| CE-D12 | Núcleo canônico de Golden Boy (mangá de Tatsuya Egawa (principal) e OVA) | undefined | concluida |
| CE-D13 | Núcleo canônico de Keijo!!!!!!!! (mangá de Daichi Sorayomi (principal) e anime) | undefined | concluida |
| CE-D14 | Núcleo canônico de Hundred (light novels de Jun Misaki (principal) e anime) | undefined | concluida |
| CE-D15 | Núcleo canônico de Maken-Ki! (mangá de Hiromitsu Takeda (principal) e anime) | undefined | concluida |
| CE-D16 | Núcleo canônico de Love Hina (mangá de Ken Akamatsu (principal), anime e especiais) | undefined | concluida |
| CE-D17 | Núcleo canônico de Kämpfer (light novels de Toshihiko Tsukiji (principal) e anime) | undefined | concluida |
| CE-D18 | Núcleo canônico de Killing Bites (mangá de Shinya Murata e Kazuasa Sumita (principal) e anime) | undefined | concluida |
| CE-D19 | Núcleo canônico de Tenjou Tenge (mangá de Oh! Great (principal) e anime) | undefined | concluida |
| CE-D20 | Núcleo canônico de Hyakka Ryouran (Samurai Girls e Samurai After) (light novels de Akira Suzuki (principal) e animes) | undefined | concluida |
| CE-D21 | Núcleo canônico de Ikkitousen (mangá de Yuji Shiozaki (principal) e animes) | undefined | concluida |
| CE-D22 | Núcleo canônico de Eiyuu Kyoushitsu (Classroom for Heroes) (light novels de Shin Araki (principal) e anime) | undefined | concluida |
| CE-D23 | Núcleo canônico de Kekkon Yubiwa Monogatari (Tales of Wedding Rings) (mangá de Maybe (principal) e anime) | undefined | concluida |
| CE-D24 | Núcleo canônico de Queen's Blade (anime de 2009 e Rebellion (principal) e livros-jogo da Hobby Japan) | undefined | concluida |
| CE-D25 | Núcleo canônico de Bikini Warriors (figuras da Hobby Japan e anime curto) | undefined | concluida |
| CE-D26 | Núcleo canônico de Manyuu Hikenchou (mangá de Hideki Yamada (principal), anime e especiais) | undefined | concluida |
| CE-D27 | Núcleo canônico de AIKa (e AIKa R-16) (OVAs de 1997 (principal), AIKa R-16 e AIKa Zero) | undefined | concluida |
| CE-D28 | Núcleo canônico de Shinmai Maou no Testament (light novels de Tetsuto Uesu (principal), anime, Burst e especiais) | undefined | concluida |
| CE-D29 | Núcleo canônico de Triage X (mangá de Shouji Sato (principal) e anime) | undefined | concluida |
| CE-D30 | Núcleo canônico de Hantsu x Trash (mangá de Hiyoko Kobayashi (principal) e OADs) | undefined | concluida |
| CE-D31 | Núcleo canônico de Mouse (mangá de Satoru Akahori e Hiroshi Itaba (principal) e anime) | undefined | concluida |
| CE-D32 | Núcleo canônico de Princess Lover! (anime de TV de 2009 (principal) e jogo da Ricotta) | undefined | concluida |
| CE-D33 | Núcleo canônico de Cutie Honey (Shin Cutie Honey) (mangá de Go Nagai (principal), animes, Shin Cutie Honey e filmes) | undefined | concluida |
| CE-D34 | Núcleo canônico de Burn Up! (OVA de 1991, Burn-Up W e Excess (principal) e Scramble) | undefined | concluida |
| CE-D35 | Núcleo canônico de 1+2=Paradise (mangá de Sumiko Kamimura (principal) e OVA) | undefined | concluida |
| CE-D36 | Núcleo canônico de Kakutou Bijin Wulong (mangá de Yūgo Ishikawa (principal), anime e jogo) | undefined | concluida |
| CE-E01 | Aprofundar Ichigo 100%: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CE-E02 | Aprofundar Air Gear: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CE-E03 | Aprofundar Mahou Shoujo Lyrical Nanoha: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CE-E04 | Aprofundar Witchblade: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CE-E05 | Aprofundar Shokugeki no Souma (Food Wars!): personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CE-E06 | Aprofundar High School DxD: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CE-E07 | Aprofundar Monster Musume no Iru Nichijou: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CE-E08 | Aprofundar Monogatari (Nekomonogatari: Kuro): personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CE-E09 | Aprofundar Hajimete no Gal: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CE-E10 | Aprofundar Sora no Otoshimono: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CE-E11 | Aprofundar Plunderer: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CE-E12 | Aprofundar Golden Boy: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CE-E13 | Aprofundar Keijo!!!!!!!!: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CE-E14 | Aprofundar Hundred: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CE-E15 | Aprofundar Maken-Ki!: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CE-E16 | Aprofundar Love Hina: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CE-E17 | Aprofundar Kämpfer: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CE-E18 | Aprofundar Killing Bites: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CE-E19 | Aprofundar Tenjou Tenge: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CE-E20 | Aprofundar Hyakka Ryouran (Samurai Girls e Samurai After): personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CE-E21 | Aprofundar Ikkitousen: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CE-E22 | Aprofundar Eiyuu Kyoushitsu (Classroom for Heroes): personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CE-E23 | Aprofundar Kekkon Yubiwa Monogatari (Tales of Wedding Rings): personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CE-E24 | Aprofundar Queen's Blade: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CE-E25 | Aprofundar Bikini Warriors: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CE-E26 | Aprofundar Manyuu Hikenchou: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CE-E27 | Aprofundar AIKa (e AIKa R-16): personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CE-E28 | Aprofundar Shinmai Maou no Testament: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CE-E29 | Aprofundar Triage X: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CE-E30 | Aprofundar Hantsu x Trash: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CE-E31 | Aprofundar Mouse: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CE-E32 | Aprofundar Princess Lover!: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CE-E33 | Aprofundar Cutie Honey (Shin Cutie Honey): personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CE-E34 | Aprofundar Burn Up!: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CE-E35 | Aprofundar 1+2=Paradise: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CE-E36 | Aprofundar Kakutou Bijin Wulong: personagens nomeados, eventos por arco, continuidades secundárias e glossário | undefined | concluida |
| CE-M01 | Revisar highschool-of-the-dead: todas as mídias como continuidades, pelo menos três fontes e as 12 regras do mundo | undefined | concluida |
| CE-M02 | Revisar fairy-tail: todas as mídias como continuidades, pelo menos três fontes e as 12 regras do mundo | undefined | concluida |
| CE-F01 | Catálogo de mídias das 46 entradas: cada obra com tipo, anos e continuidade, e as entradas excluídas com o motivo | undefined | concluida |
| CE-F02 | Catálogo dos sistemas de poder das franquias novas, ligado às regras do mundo | undefined | concluida |
| CE-G01 | Matriz de compatibilidade ampliada às franquias novas, a partir das regras do mundo | undefined | concluida |
| CE-G02 | Gerar um capítulo de transmigração ou reencarnação em cada franquia nova | undefined | concluida |
| CE-G03 | Demonstração: um viajante atravessa Mahou Shoujo Lyrical Nanoha, Air Gear e Ikkitousen, com memória, inventário e poderes convertidos | undefined | concluida |
| CE-H01 | Auditoria de amostra das franquias novas contra as fontes citadas, por revisores separados | undefined | concluida |
| CE-H02 | Consistência temporal e de estado em todas as franquias | undefined | concluida |
| CE-H03 | Relatório final de cobertura das franquias novas e revisadas, com as lacunas | undefined | concluida |
| CE-H04 | Manual do autor atualizado: obras ecchi, exclusões e franquias de mídia curta | undefined | concluida |
| CE-H05 | Encerrar o programa CE: IDs, dependências e evidências reconciliados, nenhuma afirmação sem fonte | undefined | concluida |
| BL-A01 | Esquema do bloco e validador: função, faixa de palavras, papéis, condições, efeitos, ramificações, conexões, vinculações e texto | undefined | concluida |
| BL-A02 | Funções de bloco ligadas à cena e sequela, às viradas e às funções do narrador | undefined | concluida |
| BL-A03 | Linguagem de variáveis com concordância: nomes, pronomes, artigos e contrações de personagem, lugar e objeto | undefined | concluida |
| BL-B01 | Blocos de moldura: abertura, apresentação, transição e fecho | undefined | concluida |
| BL-B02 | Blocos de cena: objetivo, tentativa, obstáculo e confronto | undefined | concluida |
| BL-B03 | Blocos de desfecho: sim, sim mas, não e não e pior | undefined | concluida |
| BL-B04 | Blocos de sequela: reação, dilema e decisão | undefined | concluida |
| BL-B05 | Blocos de virada e relação: revelação, acordo, traição, perda, reconciliação, crise, clímax e resolução | undefined | concluida |
| BL-B06 | Ramificações, conexões e vinculações da biblioteca | undefined | concluida |
| BL-C01 | Estado do mundo dos blocos: personagens, relações, saberes, fatos, emoções, objeto e tensão, sem mutação | undefined | concluida |
| BL-C02 | Condições e efeitos: causa e consequência entre blocos | undefined | concluida |
| BL-C03 | Vinculação de papéis a personagens, com continuidade de um bloco ao seguinte | undefined | concluida |
| BL-C04 | Seleção determinística por semente, com conexões, ramificações e antirrepetição | undefined | concluida |
| BL-C05 | Faixa de palavras garantida depois de preencher as variáveis | undefined | concluida |
| BL-C06 | Dramaturgia do motor anterior: cena e sequela alternadas, escalada de desfechos e decisão pelo deliberador | undefined | concluida |
| BL-C07 | Rastro: por que cada bloco entrou e o que mudou no mundo | undefined | concluida |
| BL-D01 | API do motor de blocos no motor (index-mn.js), com a mesma ficha do Escrever a história | undefined | concluida |
| BL-D02 | Painel na Mesa do narrador: escrever com blocos e ver cada bloco com o rastro | undefined | concluida |
| BL-D03 | Formato de troca para o Claude criar blocos novos: instruções e importador que valida | undefined | concluida |
| BL-D04 | Ferramenta de linha de comando e relatório da biblioteca | undefined | concluida |
| BL-E01 | Faixa de palavras em massa: muitas sementes e elencos variados | undefined | concluida |
| BL-E02 | Coerência: mortos não agem, condições valem na hora do bloco e o gênero concorda | undefined | concluida |
| BL-E03 | Qualidade medida com as réguas do motor e comparação honesta com o escritor anterior | undefined | concluida |
| BL-E04 | Entrega: textos de controle do piloto, manual do autor de blocos, relatório final e suíte | undefined | concluida |
| BP-A01 | Análise do motor de blocos e do que falta para a história procedural | undefined | concluida |
| BP-A02 | Escalas e camadas: arco, sequência, bloco, movimento e variável; camadas do bloco ligadas às funções do narrador | undefined | concluida |
| BP-A03 | Catálogo das 226 funções no código: família, escala, papéis, emoção, tensão, efeitos e fios | undefined | concluida |
| BP-B01 | Bloco composto: moldes de ordem por família, movimentos com variantes e contagem exata de combinações na faixa | undefined | concluida |
| BP-B02 | Movimentos compartilhados: interior por emoção, desdobramento por família, fecho por tensão e ambiente por tom | undefined | concluida |
| BP-B03 | Núcleos das famílias 1 a 3: estrutura, mundo e personagem | undefined | concluida |
| BP-B04 | Núcleos das famílias 4 a 6: objetivo, ação e desfechos | undefined | concluida |
| BP-B05 | Núcleos das famílias 7 e 8: interioridade e relações | undefined | concluida |
| BP-B06 | Núcleos das famílias 9 a 11: informação, antagonismo e viradas | undefined | concluida |
| BP-B07 | Núcleos das famílias 12 a 15: ritmo, cotidiano, fanfic e tema | undefined | concluida |
| BP-B08 | Pelo menos 1.000 blocos distintos por função | undefined | concluida |
| BP-C01 | Grafo de relações entre funções: afinidade entre famílias e correlações com peso | undefined | concluida |
| BP-C02 | Fios abertos: preparação e pagamento (pista e dedução, pressentimento e revelação, dívida e resgate...) | undefined | concluida |
| BP-C03 | Ramificações pelo estado: condições e efeitos do catálogo decidem o que pode vir depois | undefined | concluida |
| BP-D01 | Memória da história: fatos, fios, quem já apareceu, funções e movimentos usados | undefined | concluida |
| BP-D02 | Memória entre histórias, em JSON, que afasta os movimentos já usados | undefined | concluida |
| BP-D03 | Modos determinístico e probabilístico, com temperatura | undefined | concluida |
| BP-E01 | Planejador de arco: viradas da estrutura sobre a escalada do motor anterior | undefined | concluida |
| BP-E02 | Planejador de sequência: cena e sequela com funções escolhidas pelo grafo, pelo estado, pela memória e pelos fios | undefined | concluida |
| BP-E03 | escreverProcedural: a história inteira montada só com blocos, com rastro | undefined | concluida |
| BP-F01 | API no motor, painel no site e linha de comando | undefined | concluida |
| BP-F02 | Troca com o Claude para escrever movimentos novos, com importador que valida | undefined | concluida |
| BP-G01 | Teste em massa: 200 sementes, elencos variados, gêneros e fanfic | undefined | concluida |
| BP-G02 | Cobertura: as 226 funções aparecem nas histórias | undefined | concluida |
| BP-G03 | Qualidade e reuso medidos contra os dois escritores anteriores | undefined | concluida |
| BP-G04 | Entrega: pilotos, manual, relatório final e suíte | undefined | concluida |
| UC-A01 | Análise: o que a aplicação já tem para a coerência (cânone, estado no ponto, espaço, guarda canônica, conhecimento, regras) e o que falta | undefined | concluida |
| UC-B01 | Atlas de One Piece: mares, metades da Grand Line, regiões e ilhas, cada uma dentro do seu mar, com fonte | undefined | concluida |
| UC-B02 | Rotas entre lugares (liga) e validação das referências no cânone | undefined | concluida |
| UC-B03 | Eventos localizados: onde cada personagem do East Blue está no começo da obra | undefined | concluida |
| UC-B04 | Dados do universo no site: pacote compacto gerado do cânone | undefined | concluida |
| UC-C01 | Ponto de partida: entrada (reencarnação, transmigração, inserção), corte no cânone, era e lugar inicial | undefined | concluida |
| UC-C02 | Atlas e rota: hierarquia, alcance e itinerário até o lugar do arco escolhido | undefined | concluida |
| UC-C03 | Presença: onde cada personagem canônico está no ponto de corte; elenco montado pelo cânone | undefined | concluida |
| UC-C04 | Marcos e divergência: os próximos acontecimentos do cânone e o que cai quando um deles muda | undefined | concluida |
| UC-C05 | Conhecimento: lembrança da obra separada do que o mundo sabe; notícias do que já aconteceu longe | undefined | concluida |
| UC-C06 | Regras do mundo: sistema de poder e restrições como condições do bloco | undefined | concluida |
| UC-C07 | Vocabulário e variáveis do universo: mundo, região, poder, organização, marco, notícia, era | undefined | concluida |
| UC-D01 | Elenco e lugares do cânone na história procedural | undefined | concluida |
| UC-D02 | Transições pela rota; a chegada apresenta quem está no lugar; o clímax acontece no lugar do antagonista | undefined | concluida |
| UC-D03 | Presença na vinculação: ninguém age fora do lugar; o antagonista distante entra por notícia | undefined | concluida |
| UC-D04 | Núcleos do universo com prioridade sobre os genéricos | undefined | concluida |
| UC-D05 | Verificador de coerência por bloco: recusa e troca | undefined | concluida |
| UC-D06 | Contrações das preposições antes de valores (em o → no), com a contagem de blocos exata | undefined | concluida |
| UC-E01 | API no motor, linha de comando e painel do site com universo e entrada | undefined | concluida |
| UC-F01 | Teste em massa: 300 histórias sem nenhuma violação de coerência | undefined | concluida |
| UC-F02 | O mesmo mecanismo em outras franquias da base | undefined | concluida |
| UC-F03 | A/B e comparação de qualidade com e sem universo | undefined | concluida |
| UC-F04 | Manual, relatório final e pilotos inalterados | undefined | concluida |
| EN-A01 | Análise: o que existe hoje para cada tipo de coisa (ficha, cânone, estado, variável, funções, presença, verificador, site) | undefined | concluida |
| EN-A02 | Tipos de entidade: personagem, lugar, objeto, veículo, criatura, espécie, grupo, organização, entidade sobrenatural, técnica, evento, título e recurso | undefined | concluida |
| EN-B01 | Registro de entidades a partir da ficha (tipo, nome, gênero, plural, lugar, dono, líder, descrição) | undefined | concluida |
| EN-B02 | Entidades em texto, uma por linha (para o site e a linha de comando) | undefined | concluida |
| EN-B03 | Estado das entidades na história: lugar, dono, situação, membros, quem conhece; efeitos e condições próprios | undefined | concluida |
| EN-B04 | Presença por tipo: pelo lugar, pelo dono, pelo líder ou em toda parte | undefined | concluida |
| EN-C01 | Classificador dos termos do glossário do cânone em tipos de entidade | undefined | concluida |
| EN-C02 | O universo traz as entidades do cânone com presença coerente | undefined | concluida |
| EN-C03 | Variáveis de entidade na linguagem dos blocos, com concordância e plural | undefined | concluida |
| EN-D01 | Funções de objetos: descobrir, obter, usar, perder, recuperar, roubo, quebrar, reparar, dar e segredo do objeto | undefined | concluida |
| EN-D02 | Funções de veículos: embarque, navegação, avaria, conserto, abordagem e naufrágio | undefined | concluida |
| EN-D03 | Funções de criaturas e espécies: avistamento, ataque, fuga, domar, criatura aliada, caçada, natureza da espécie, encontro com a espécie e preconceito | undefined | concluida |
| EN-D04 | Funções de grupos e organizações: apresentação, entrada, reunião, conflito interno, saída, rivalidade, ordem, perseguição, recompensa, infiltração, negociação e hierarquia | undefined | concluida |
| EN-D05 | Funções de entidades sobrenaturais: manifestação, pacto, cobrança do pacto, invocação, possessão, selamento, oferenda e profecia | undefined | concluida |
| EN-D06 | Funções de poderes e técnicas: aprender, demonstrar, evoluir, limite e técnica anulada | undefined | concluida |
| EN-D07 | Funções do mundo vivo: tempestade, desastre, festival, evento público, guerra ao longe, promoção, perda do título, recompensa, escassez e comércio | undefined | concluida |
| EN-D08 | Pelo menos 1.000 blocos por função nova | undefined | concluida |
| EN-E01 | Relações das famílias novas: afinidade, correlações, tom, vagas, interlúdios e fios novos | undefined | concluida |
| EN-E02 | Planejador com entidades: vinculação, efeitos, apresentação e rastro; sem entidades, o texto é o mesmo | undefined | concluida |
| EN-E03 | Verificador e auditoria de entidades: presença e situação | undefined | concluida |
| EN-F01 | API, linha de comando, painel do site e documento de funções atualizado | undefined | concluida |
| EN-G01 | Teste em massa com entidades da ficha e do cânone | undefined | concluida |
| EN-G02 | Cobertura: todas as funções novas aparecem | undefined | concluida |
| EN-G03 | A/B e qualidade com e sem entidades | undefined | concluida |
| EN-G04 | Manual, relatório final e pilotos inalterados | undefined | concluida |
| VA-A01 | Análise: cada variável dos blocos, quem a preenche hoje (usuário, cânone, aplicação), como escolhe e que coerência confere | undefined | concluida |
| VA-A02 | Procedência de cada variável no rastro (ficha, cânone, gerado, estado) | undefined | concluida |
| VA-B01 | Ambientações: fantasia, moderno, sobrenatural e ficção científica, com época, nomes, lugares e coisas de cada uma | undefined | concluida |
| VA-B02 | Nomes procedurais determinísticos por ambientação, com gênero e sem repetir | undefined | concluida |
| VA-B03 | Elenco, lugares e objeto central automáticos quando a ficha não traz | undefined | concluida |
| VA-B04 | Entidades automáticas coerentes com a ambientação e com os lugares | undefined | concluida |
| VA-B05 | Léxico contextual: substantivos, adjetivos, advérbios e locuções verbais por ambientação, tom e registro | undefined | concluida |
| VA-B06 | Variáveis léxicas na linguagem dos blocos ({~categoria}), com artigo, contração e concordância, escolhidas pela semente e com a contagem exata | undefined | concluida |
| VA-B07 | Blocos versáteis: palavras de época e de lugar dos movimentos genéricos passam a ser variáveis léxicas; auditoria de versatilidade | undefined | concluida |
| VA-C01 | Valores derivados do estado da história: objetivo, aposta, perigo, segredo, motivo e decisão | undefined | concluida |
| VA-C02 | Regras de coerência dos valores e verificador | undefined | concluida |
| VA-C03 | O objeto das funções antigas ({X}) segue o objeto central da história | undefined | concluida |
| VA-C04 | Verificador de anacronismo pela época da ambientação | undefined | concluida |
| VA-C05 | Coerência do léxico: a palavra escolhida combina com a ambientação, o tom, o lugar e o estado | undefined | concluida |
| VA-D01 | Tudo pela semente: geração e escolha; sorteio só entre opções coerentes | undefined | concluida |
| VA-D02 | Variedade entre sementes | undefined | concluida |
| VA-E01 | escreverProcedural com ficha vazia ou parcial; opção para desligar; a ficha gerada volta ao usuário | undefined | concluida |
| VA-E02 | Site e linha de comando: deixar a aplicação preencher | undefined | concluida |
| VA-F01 | Teste em massa com a ficha vazia nas quatro ambientações | undefined | concluida |
| VA-F02 | Determinismo e variedade medidos | undefined | concluida |
| VA-F03 | A/B e qualidade: automático contra ficha manual; auto:false igual ao anterior | undefined | concluida |
| VA-F04 | Manual, relatório final e pilotos inalterados | undefined | concluida |
