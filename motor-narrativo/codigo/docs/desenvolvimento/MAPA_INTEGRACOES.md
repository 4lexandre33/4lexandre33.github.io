# Mapa de integrações

Quem importa quem (gerado do código).

| Módulo | Importa | É importado por |
|---|---|---|
| ablacao.js | — | index.js |
| acoes.js | nucleo.js | gramatica.js, index.js, mundo.js, obra-base.js, obra.js, pacotes.js, planejador.js |
| acordos.js | — | agentes-base.js, agentes.js, index.js, nucleo-tabelas.js, nucleo.js |
| afeto.js | serializacao.js | estaticos.js, index.js, obra-base.js, obra.js |
| agentes-base.js | motivos.js, criterios.js, deliberador.js, acordos.js, fontes.js, psicologia.js, porques.js, serializacao.js | agentes-fabrica-01.js, agentes-fabrica-funcoes-01.js, agentes-fabrica-funcoes-02.js, agentes.js, agentes.js |
| agentes-fabrica-01.js | agentes-base.js | agentes.js |
| agentes-fabrica-funcoes-01.js | agentes-base.js | agentes.js |
| agentes-fabrica-funcoes-02.js | agentes-base.js | agentes.js |
| agentes.js | motivos.js, criterios.js, deliberador.js, acordos.js, fontes.js, psicologia.js, porques.js, serializacao.js, agentes-fabrica-01.js, agentes-fabrica-funcoes-01.js, agentes-fabrica-funcoes-02.js, agentes-base.js, agentes-base.js | atributos.js, dialogo.js, escala-semantica.js, estaticos.js, index.js, obra-base.js, obra.js |
| alinhamento-semantico.js | comparar-fatos-texto.js | index-mn.js |
| alma-corpo.js | — | index-mn.js |
| analiseobra.js | matematica.js, qualidade.js | index.js, index.js |
| anotacao.js | — | index.js, obra-base.js, obra.js |
| aprendizado.js | serializacao.js | index.js, index.js, obra-base.js, obra.js |
| arcos-narrativos.js | serializacao.js | index.js, obra-base.js, obra.js |
| arcos.js | matematica.js | estaticos.js, index.js, obra-base.js, obra.js |
| armazenamento.js | — | index.js, lote-worker-alvo.js |
| arvore.js | morfologia.js | index.js, verificadores.js |
| assistente-importacao.js | pacote-v2.js | index-mn.js |
| atos-de-fala.js | — | index-mn.js |
| atos-fala.js | — | dialogo.js, index.js, reparo.js |
| atributos.js | dados/atributos.js, criterios.js, fontes.js, dialogo.js, psicologia.js, agentes.js, motivos.js, temas.js | index.js, obra-base.js, obra.js, pacotes.js |
| autoridade.js | — | index-mn.js |
| avaliacao-humana.js | — | index.js |
| backup-obra.js | — | index-mn.js |
| benchmark-agencia.js | dados/validacao-humana.js | index.js |
| benchmark-literario.js | qualidade.js, calibracao-humana.js | index.js |
| biblioteca.js | — | casar.js, classes.js, index.js |
| blocos/biblioteca-cena.js | — | blocos/biblioteca.js |
| blocos/biblioteca-desfecho.js | — | blocos/biblioteca.js |
| blocos/biblioteca-moldura.js | — | blocos/biblioteca.js |
| blocos/biblioteca-sequela.js | — | blocos/biblioteca.js |
| blocos/biblioteca-viradas.js | — | blocos/biblioteca.js |
| blocos/biblioteca.js | blocos/biblioteca-moldura.js, blocos/biblioteca-cena.js, blocos/biblioteca-desfecho.js, blocos/biblioteca-sequela.js, blocos/biblioteca-viradas.js | blocos/motor.js, blocos/troca.js, index-mn.js |
| blocos/esquema.js | — | blocos/motor.js, blocos/troca.js, index-mn.js |
| blocos/estado.js | blocos/lexico-grande.js | blocos/motor.js, index-mn.js |
| blocos/motor.js | blocos/esquema.js, blocos/variaveis.js, blocos/estado.js, blocos/biblioteca.js, blocos/dramaturgia.js, blocos/deliberador.js, blocos/contagem.js, blocos/morfologia.js | blocos/troca.js, index-mn.js |
| blocos/troca.js | blocos/esquema.js, blocos/variaveis.js, blocos/motor.js, blocos/biblioteca.js | index-mn.js |
| blocos/variaveis.js | blocos/morfologia.js | blocos/motor.js, blocos/troca.js, index-mn.js |
| busca-hibrida.js | — | index-mn.js |
| cadeia-causal.js | — | index-mn.js |
| cadeia-narrativa.js | porques.js, causal.js | gatilhos-diario.js, gatilhos.js, index-mn.js |
| calibracao-humana.js | — | benchmark-literario.js, index.js |
| camadas-canone.js | memoria.js | index-mn.js, modelos-json.js |
| camadas-dados.js | — | camadas-tabelas-lexico.js, camadas-tabelas.js, camadas.js, escritor-tabelas.js, escritor.js, estrutura.js, sentido.js |
| camadas-tabelas-lexico.js | conjugar.js, sentido.js, preprocessar.js, re.js, lexico-grande.js, camadas-dados.js | camadas-tabelas.js, camadas-tabelas.js |
| camadas-tabelas.js | conjugar.js, sentido.js, preprocessar.js, re.js, lexico-grande.js, camadas-dados.js, camadas-tabelas-lexico.js, camadas-tabelas-lexico.js | camadas.js, camadas.js |
| camadas.js | conjugar.js, sentido.js, preprocessar.js, re.js, lexico-grande.js, camadas-dados.js, camadas-tabelas.js, camadas-tabelas.js | index.js, index.js |
| canone-base.js | gatilhos.js | canone-compilar.js, canone-compilar.js, canone-crossover.js, index-mn.js |
| canone-compilar.js | canone-base.js, gatilhos.js, canone-base.js | canone-crossover.js, index-mn.js |
| canone-crossover.js | canone-compilar.js, canone-base.js, gatilhos.js | index-mn.js |
| canone.js | — | index.js |
| casar.js | lexico-grande.js, biblioteca.js, conjugar.js | index.js |
| catalogo.js | — | classes.js, entidades.js, index.js, personagens.js |
| catalogos/bibliotecas.js | — | index.js |
| catalogos/esquema.js | catalogos/vocab.js | catalogos/index.js |
| catalogos/index.js | catalogos/esquema.js, catalogos/vocab.js, catalogos/motivos.js | estaticos.js, index.js, obra-base.js, obra.js, saga.js |
| catalogos/vocab.js | — | catalogos/esquema.js, catalogos/index.js |
| causal.js | serializacao.js | cadeia-narrativa.js, estaticos.js, gatilhos.js, index.js, obra-base.js, obra.js, porques.js |
| cenas.js | — | enredo-generico.js, index.js |
| centering.js | — | index.js, revisao-discursiva.js |
| classes.js | biblioteca.js, catalogo.js, conjugar.js, preprocessar.js, lexico-grande.js | entidades.js, index.js, sugestoes.js |
| coletivos.js | criterios.js | index.js, index.js, nucleo-tabelas.js, nucleo.js, obra-base.js, obra.js |
| comandos-revisao.js | edicao-ramo.js, comparar-fatos-texto.js | index-mn.js |
| combinacoes.js | lexico-grande.js | index.js |
| comparar-fatos-texto.js | — | alinhamento-semantico.js, comandos-revisao.js, edicao-ramo.js, index-mn.js |
| composicao-dados.js | dados/camadas-composicao.js, composicao.js, dados/pacotes.js | index.js |
| composicao.js | pacotes.js, dimensoes.js | composicao-dados.js, index.js |
| conceitos-novos.js | pacotes.js | index.js |
| confianca-gradual.js | — | index-mn.js |
| confirmacao.js | — | index.js |
| confronto-texto.js | — | index-mn.js |
| conjugar.js | — | camadas-tabelas-lexico.js, camadas-tabelas.js, camadas.js, casar.js, classes.js, eventos.js, lexico-grande.js |
| consolidacao.js | — | index.js, obra-base.js, obra.js |
| contagem.js | — | index-mn.js |
| continuidade.js | — | index.js, index.js |
| contratos-canonicos.js | — | guarda-canonica.js, index-mn.js, previsao-transmigrado.js |
| contratos-mn.js | — | index-mn.js, lote-worker-alvo.js |
| contratos.js | nucleo.js | index.js |
| conversao-universos.js | — | index-mn.js |
| correferencia.js | — | index.js, index.js |
| correspondencia.js | — | index.js, obra-base.js, obra.js, revisao.js |
| criatividade.js | matematica.js | estaticos.js, index.js, obra-base.js, obra.js, operadores-criativos.js |
| criterios.js | — | agentes-base.js, agentes.js, atributos.js, coletivos.js, deliberador.js, diretor.js, index.js, obra-base.js, obra.js |
| criticas.js | criticos.js, qualidade.js, morfologia.js, semantica.js, discurso.js, narrativa.js, semantica.js | index.js, obra-base.js, obra.js, observabilidade.js, pontuacao.js, revisao.js |
| criticos.js | prosa.js | criticas.js, estaticos.js, obra-base.js, obra.js, qualidade.js |
| curvas-genero.js | — | index-mn.js |
| dados/atributos.js | — | atributos.js, ficha.js, index.js |
| dados/calibracao-humana.js | — | — |
| dados/calibracao.js | — | index.js, index.js, obra-base.js, obra.js |
| dados/camadas-composicao.js | — | composicao-dados.js |
| dados/colocacoes.js | — | estaticos.js, semantica.js |
| dados/gatilhos-g0g1.js | — | gatilhos.js |
| dados/gatilhos-g2.js | — | gatilhos.js |
| dados/pacotes.js | — | composicao-dados.js, index.js, perfis-piloto.js, universos.js |
| dados/preferencias-calibradas.js | — | preferencias-calibradas.js |
| dados/universo-bleach.js | — | dados/universos-procedurais.js |
| dados/universo-jujutsu-kaisen.js | — | dados/universos-procedurais.js |
| dados/universo-naruto.js | — | dados/universos-procedurais.js |
| dados/universo-one-piece.js | — | dados/universos-procedurais.js |
| dados/universos-procedurais.js | dados/universo-one-piece.js, dados/universo-naruto.js, dados/universo-jujutsu-kaisen.js, dados/universo-bleach.js | index-mn.js |
| dados/valencias-2.js | — | dados/valencias.js |
| dados/valencias.js | dados/valencias-2.js | valencia.js |
| dados/validacao-humana.js | — | benchmark-agencia.js, index.js, pontuacao.js |
| decisao-acessivel.js | — | index-mn.js |
| deliberacao-bdi.js | — | emergencia.js, index-mn.js |
| deliberador.js | criterios.js | agentes-base.js, agentes.js, diretor.js, index.js |
| detectores/index.js | detectores/re.js, detectores/registro.js, detectores/lexico.js | index.js, index.js |
| diagnostico-obra.js | — | index-mn.js |
| dialogo.js | atos-fala.js, prosa.js, agentes.js, serializacao.js | atributos.js, estaticos.js, index.js, obra-base.js, obra.js, reparo.js |
| diferidos.js | — | index-mn.js |
| dimensoes.js | serializacao.js | composicao.js, index.js, obra-base.js, obra.js, preferencias-calibradas.js |
| direcao-retroalimentada.js | — | index-mn.js |
| diretor.js | criterios.js, deliberador.js | ficha.js, index.js, obra-base.js, obra.js |
| discurso.js | morfologia.js, serializacao.js | criticas.js, estaticos.js, index.js, obra-base.js, obra.js |
| diversidade-niveis.js | — | index.js |
| dramaturgia-geracao.js | — | index-mn.js, obra-preparo-01.js |
| dramaturgia.js | — | index.js, viradas-obra.js |
| edicao-ramo.js | comparar-fatos-texto.js, previa-impacto.js | comandos-revisao.js, index-mn.js |
| emergencia.js | deliberacao-bdi.js | index-mn.js |
| emocao-avaliada.js | emocoes-multitemporais.js | index-mn.js |
| emocoes-multitemporais.js | — | emocao-avaliada.js, index.js, vida-emocional.js |
| emocoes.js | — | index.js, index.js |
| enredo-generico.js | nucleo.js, cenas.js, prosa.js, serializacao.js, memoria.js | obra-base.js, obra.js |
| enredo.js | piloto.js, objetivos.js, serializacao.js, serializacao.js | estaticos.js, index.js, obra-base.js, obra-base.js, obra.js, obra.js |
| entidades.js | lexico-grande.js, catalogo.js, lexico.js, classes.js | index.js |
| epistemico.js | — | index-mn.js |
| equivalencia-texto.js | — | index-mn.js |
| escala-semantica.js | agentes.js, nucleo.js | index.js |
| escritor-tabelas.js | matematica.js, camadas-dados.js | escritor.js, escritor.js |
| escritor.js | matematica.js, camadas-dados.js, escritor-tabelas.js, escritor-tabelas.js | futuros-alternativos.js, index.js, obra-base.js, obra.js, sentido.js |
| espaco-tempo.js | — | index.js, nucleo-tabelas.js, nucleo.js |
| estaticos.js | prosa.js, mundo.js, seres.js, enredo.js, saga.js, afeto.js, motivos.js, obstaculos.js, dialogo.js, discurso.js, narrativa.js, agentes.js, causal.js, rede.js, metas.js, tempo.js, arcos.js, objetivos.js, semantica.js, criticos.js, focalizacao.js, nucleo.js, morfologia.js, multiverso.js, criatividade.js, catalogos/index.js, dados/colocacoes.js | obra-base.js, obra.js |
| estrutura.js | camadas-dados.js | index.js, index.js |
| eventos.js | conjugar.js, preprocessar.js, re.js, lexico-grande.js | index.js |
| expressao-referencial.js | — | index-mn.js |
| fabula-discurso.js | — | index.js |
| faccoes.js | — | index-mn.js |
| ficha-personagem.js | — | index-mn.js |
| ficha.js | dados/atributos.js, diretor.js | index.js |
| fidelidade.js | — | index.js |
| fila-fora-de-cena.js | — | index-mn.js |
| final-autoral.js | — | index-mn.js |
| focalizacao.js | morfologia.js, serializacao.js | estaticos.js, index.js, obra-base.js, obra.js |
| fontes.js | motivos.js | agentes-base.js, agentes.js, atributos.js, gatilhos.js, index.js, obra-base.js, obra-base.js, obra.js, obra.js, pacotes.js |
| fora-de-cena.js | — | index.js |
| frames.js | — | index.js |
| frio.js | — | index.js, obra-base.js, obra.js |
| funcao-cena.js | — | index-mn.js |
| futuros-alternativos.js | nucleo.js, escritor.js | index-mn.js |
| gatilhos-diario.js | cadeia-narrativa.js, gatilhos.js | index-mn.js, obra.js |
| gatilhos.js | dados/gatilhos-g0g1.js, dados/gatilhos-g2.js, causal.js, fontes.js, motivos.js, cadeia-narrativa.js | canone-base.js, canone-compilar.js, canone-crossover.js, gatilhos-diario.js, index-mn.js |
| gramatica.js | morfologia.js, acoes.js | index.js |
| guarda-canonica.js | contratos-canonicos.js | index-mn.js |
| historia-fato.js | — | index-mn.js |
| htn-niveis.js | — | index.js |
| htn-operadores.js | — | index-mn.js |
| index-mn.js | contratos-mn.js, contagem.js, lote-duravel.js, autoridade.js, epistemico.js, temporal.js, diferidos.js, indice-frio.js, memoria-niveis.js, pacote-v2.js, camadas-canone.js, final-autoral.js, recuperacao-cena.js, perspectivas.js, busca-hibrida.js, resumos-reversiveis.js, decisao-acessivel.js, plano-hierarquico.js, ficha-personagem.js, deliberacao-bdi.js, emocao-avaliada.js, vida-emocional.js, confianca-gradual.js, proposicoes.js, modelos-json.js, curvas-genero.js, vinculo-frases.js, pergunta-resposta.js, expressao-referencial.js, oracao.js, ordem-relato.js, contratos-canonicos.js, alma-corpo.js, informacao-leitor.js, previsao-transmigrado.js, obrigacoes-futuras.js, backup-obra.js, orcamento-memoria.js, lote-worker.js, opcoes-ambiente.js, conversao-universos.js, assistente-importacao.js, retcon.js, historia-fato.js, atos-de-fala.js, cadeia-causal.js, planos-concorrentes.js, projecoes-incrementais.js, voz-interlocutor.js, perfil-editorial.js, pacote-editorial.js, niveis-detalhe.js, htn-operadores.js, preparacao-pagamento.js, futuros-alternativos.js, transferencia.js, viagem-mundos.js, fila-fora-de-cena.js, progressao-poder.js, subtramas.js, faccoes.js, funcao-cena.js, repeticao-situacao.js, direcao-retroalimentada.js, emergencia.js, lote-editorial.js, intercambio-obra.js, interesse-janelas.js, diagnostico-obra.js, inspetor-obra.js, previa-impacto.js, projecao-custo.js, guarda-canonica.js, confronto-texto.js, obra.js, equivalencia-texto.js, comparar-fatos-texto.js, edicao-ramo.js, alinhamento-semantico.js, perfis-extensos.js, dramaturgia-geracao.js, comandos-revisao.js, cadeia-narrativa.js, gatilhos.js, canone-base.js, canone-compilar.js, canone-crossover.js, gatilhos-diario.js, blocos/esquema.js, blocos/variaveis.js, blocos/estado.js, blocos/biblioteca.js, blocos/motor.js, blocos/troca.js, procedural/catalogo.js, procedural/escalas.js, procedural/montagem.js, procedural/relacoes.js, procedural/memoria.js, procedural/planejador.js, procedural/troca.js, procedural/universo.js, procedural/nucleos-universo.js, procedural/escalas.js, procedural/montagem.js, dados/universos-procedurais.js, procedural/entidades-narrativas.js, procedural/catalogo-entidades.js, procedural/catalogo.js | index.js |
| index.js | intencoes.js, emocoes.js, schema.js, segmentar.js, preprocessar.js, personagens.js, casar.js, entidades.js, classes.js, catalogo.js, biblioteca.js, re.js, sugestoes.js, taxonomia3.js, eventos.js, lexico-grande.js, registro.js, detectores/index.js, schema.js, camadas.js, sentido.js, escritor.js, estrutura.js, continuidade.js, correferencia.js, correferencia.js, obra.js, piloto.js, universos.js, continuidade.js, estrutura.js, camadas.js, segmentar.js, registro.js, detectores/index.js, lexico.js, preprocessar.js, qualidade.js, analiseobra.js, intencoes.js, emocoes.js, afeto.js, motivos.js, perfis-piloto.js, obstaculos.js, analiseobra.js, catalogos/index.js, saga.js, mundo.js, seres.js, leitorseres.js, tempo.js, seres.js, mundo.js, arcos.js, objetivos.js, enredo.js, obra.js, rede.js, combinacoes.js, metas.js, nucleo.js, acoes.js, memoria.js, inferencia.js, memoria.js, agentes.js, atributos.js, dados/atributos.js, acordos.js, mente-motivacional.js, diretor.js, intencao-autoral.js, ficha.js, deliberador.js, criterios.js, fontes.js, porques.js, narrativa.js, causal.js, consolidacao.js, memoria-leitor.js, coletivos.js, coletivos.js, replanejamento.js, teoria-mente.js, emocoes-multitemporais.js, fora-de-cena.js, fabula-discurso.js, cenas.js, ipocl.js, htn-niveis.js, frames.js, psicologia.js, recuperacao-hibrida.js, morfologia.js, sintaxe.js, discurso.js, dialogo.js, semantica.js, focalizacao.js, criticas.js, pontuacao.js, revisao.js, dados/calibracao.js, dados/calibracao.js, dados/validacao-humana.js, avaliacao-humana.js, pacotes.js, dados/pacotes.js, multiverso.js, aprendizado.js, criatividade.js, limites.js, observabilidade.js, matematica.js, nucleo.js, armazenamento.js, serializacao.js, obra.js, frio.js, contratos.js, memoria-contratos.js, planejador.js, espaco-tempo.js, correspondencia.js, retorica.js, lotes.js, arcos-narrativos.js, dimensoes.js, leitor-informacional.js, perguntas-narrativas.js, temas.js, paralelos.js, pragmatica.js, preparacoes-memoria.js, pontuacao.js, orcamentos.js, atos-fala.js, operadores-criativos.js, composicao.js, composicao-dados.js, gramatica.js, valencia.js, kb-conceitos.js, catalogos/bibliotecas.js, pontuacao.js, reparo.js, conceitos-novos.js, aprendizado.js, multiverso.js, subtexto.js, canone.js, escala-semantica.js, dramaturgia.js, centering.js, arvore.js, sentidos.js, ngramas-kn.js, pcfg.js, perfis-estilo.js, calibracao-humana.js, perfil-linguistico.js, anotacao.js, viradas-obra.js, benchmark-agencia.js, benchmark-literario.js, fidelidade.js, verificadores.js, revisao-discursiva.js, confirmacao.js, diversidade-niveis.js, ablacao.js, tipos.js, index-mn.js | — |
| indice-frio.js | serializacao.js | index-mn.js |
| inferencia.js | — | index.js |
| informacao-leitor.js | — | index-mn.js |
| inspetor-obra.js | — | index-mn.js |
| intencao-autoral.js | — | index.js, obra-base.js, obra.js |
| intencoes.js | qualidade.js | index.js, index.js |
| intercambio-obra.js | memoria.js | index-mn.js |
| interesse-janelas.js | — | index-mn.js |
| ipocl.js | — | index.js |
| kb-conceitos.js | lexico-grande.js | index.js |
| leitor-informacional.js | serializacao.js | index.js, obra-base.js, obra.js |
| leitorseres.js | prosa.js, seres.js | index.js |
| lexico-grande.js | conjugar.js | camadas-tabelas-lexico.js, camadas-tabelas.js, camadas.js, casar.js, classes.js, combinacoes.js, entidades.js, eventos.js, index.js, kb-conceitos.js, recuperacao-hibrida.js, sentido.js, sentido.js, sugestoes.js |
| lexico.js | re.js | entidades.js, index.js, personagens.js, preprocessar.js, segmentar.js, sugestoes.js |
| limites.js | — | index.js, obra-base.js, obra.js, opcoes-ambiente.js |
| lote-duravel.js | — | index-mn.js, lote-worker-alvo.js |
| lote-editorial.js | pacote-editorial.js, memoria.js | index-mn.js |
| lote-worker-alvo.js | armazenamento.js, lote-duravel.js, obra.js, contratos-mn.js | — |
| lote-worker.js | — | index-mn.js |
| lotes.js | obra.js, memoria.js | index.js |
| matematica.js | — | analiseobra.js, arcos.js, criatividade.js, escritor-tabelas.js, escritor.js, index.js |
| memoria-contratos.js | — | index.js |
| memoria-leitor.js | — | index.js |
| memoria-niveis.js | — | index-mn.js |
| memoria.js | serializacao.js, schema.js | camadas-canone.js, enredo-generico.js, index.js, index.js, intercambio-obra.js, lote-editorial.js, lotes.js, obra-base.js, obra-base.js, obra.js, obra.js, planos-concorrentes.js |
| mente-motivacional.js | — | index.js |
| metas.js | serializacao.js | estaticos.js, index.js, obra-base.js, obra.js |
| modelos-json.js | camadas-canone.js | index-mn.js, pacote-editorial.js |
| morfologia.js | — | arvore.js, criticas.js, discurso.js, estaticos.js, focalizacao.js, gramatica.js, index.js, obra-base.js, obra.js, oracao.js, pacotes.js, prosa-tabelas.js, prosa.js, semantica.js, sintaxe.js, verificadores.js |
| motivos.js | serializacao.js | agentes-base.js, agentes.js, atributos.js, estaticos.js, fontes.js, gatilhos.js, index.js, obra-base.js, obra-base.js, obra.js, obra.js, saga.js |
| multiverso.js | prosa.js, pacotes.js | estaticos.js, index.js, index.js, obra-base.js, obra.js |
| mundo.js | seres.js, serializacao.js, acoes.js | estaticos.js, index.js, index.js, obra-base.js, obra.js |
| narrativa.js | serializacao.js | criticas.js, estaticos.js, index.js, obra-base.js, obra.js |
| ngramas-kn.js | — | index.js |
| niveis-detalhe.js | — | index-mn.js, subtramas.js |
| nucleo-tabelas.js | serializacao.js, coletivos.js, acordos.js, espaco-tempo.js | nucleo.js, nucleo.js |
| nucleo.js | serializacao.js, coletivos.js, acordos.js, espaco-tempo.js, nucleo-tabelas.js, nucleo-tabelas.js | acoes.js, contratos.js, enredo-generico.js, escala-semantica.js, estaticos.js, futuros-alternativos.js, index.js, index.js, obra-base.js, obra.js, pacotes.js |
| objetivos.js | — | enredo.js, estaticos.js, index.js, obra-base.js, obra.js |
| obra-base.js | escritor.js, serializacao.js, acoes.js, objetivos.js, estaticos.js, frio.js, universos.js, pacotes.js, enredo-generico.js, piloto.js, aprendizado.js, anotacao.js, limites.js, orcamentos.js, memoria.js, criatividade.js, multiverso.js, enredo.js, mundo.js, rede.js, metas.js, criticos.js, teoria-mente.js, diretor.js, intencao-autoral.js, coletivos.js, fontes.js, nucleo.js, memoria.js, agentes.js, narrativa.js, causal.js, consolidacao.js, enredo.js, discurso.js, criterios.js, motivos.js, fontes.js, porques.js, atributos.js, dialogo.js, semantica.js, focalizacao.js, morfologia.js, sintaxe.js, revisao.js, retorica.js, pontuacao.js, criticas.js, dados/calibracao.js, semantica.js, prosa.js, seres.js, tempo.js, arcos.js, correspondencia.js, prosa.js, afeto.js, motivos.js, obstaculos.js, saga.js, arcos-narrativos.js, dimensoes.js, leitor-informacional.js, perguntas-narrativas.js, temas.js, paralelos.js, pragmatica.js, preparacoes-memoria.js, catalogos/index.js | obra-capitulo-01.js, obra-capitulo-02.js, obra-capitulo-03.js, obra-capitulo-04.js, obra-capitulo-05.js, obra-capitulo-06.js, obra-capitulo-funcoes-01.js, obra-fecho-01.js, obra-funcoes-01.js, obra-persistencia.js, obra-preparo-01.js, obra-preparo-02.js, obra.js, obra.js |
| obra-capitulo-01.js | obra-base.js | obra.js |
| obra-capitulo-02.js | obra-base.js | obra.js |
| obra-capitulo-03.js | obra-base.js | obra.js |
| obra-capitulo-04.js | obra-base.js | obra.js |
| obra-capitulo-05.js | obra-base.js | obra.js |
| obra-capitulo-06.js | obra-base.js | obra.js |
| obra-capitulo-funcoes-01.js | obra-base.js | obra.js |
| obra-configuracao.js | — | obra.js |
| obra-fecho-01.js | obra-base.js | obra.js |
| obra-funcoes-01.js | obra-base.js | obra.js |
| obra-persistencia.js | obra-base.js | obra-preparo-02.js |
| obra-preparo-01.js | preferencias-calibradas.js, dramaturgia-geracao.js, obra-base.js | obra.js |
| obra-preparo-02.js | obra-persistencia.js, obra-base.js | obra.js |
| obra.js | obra-configuracao.js, escritor.js, serializacao.js, acoes.js, objetivos.js, estaticos.js, frio.js, universos.js, pacotes.js, enredo-generico.js, piloto.js, aprendizado.js, anotacao.js, limites.js, orcamentos.js, memoria.js, criatividade.js, multiverso.js, enredo.js, mundo.js, rede.js, metas.js, criticos.js, teoria-mente.js, diretor.js, intencao-autoral.js, coletivos.js, fontes.js, nucleo.js, memoria.js, agentes.js, narrativa.js, causal.js, consolidacao.js, enredo.js, discurso.js, criterios.js, motivos.js, fontes.js, porques.js, atributos.js, dialogo.js, semantica.js, focalizacao.js, morfologia.js, sintaxe.js, revisao.js, retorica.js, pontuacao.js, criticas.js, dados/calibracao.js, semantica.js, prosa.js, seres.js, tempo.js, arcos.js, correspondencia.js, prosa.js, afeto.js, motivos.js, obstaculos.js, saga.js, arcos-narrativos.js, dimensoes.js, leitor-informacional.js, perguntas-narrativas.js, temas.js, paralelos.js, pragmatica.js, preparacoes-memoria.js, catalogos/index.js, gatilhos-diario.js, obra-preparo-01.js, obra-preparo-02.js, obra-fecho-01.js, obra-capitulo-01.js, obra-capitulo-02.js, obra-capitulo-03.js, obra-capitulo-04.js, obra-capitulo-05.js, obra-capitulo-06.js, obra-funcoes-01.js, obra-capitulo-funcoes-01.js, obra-base.js, obra-base.js | index-mn.js, index.js, index.js, index.js, lote-worker-alvo.js, lotes.js |
| obrigacoes-futuras.js | — | index-mn.js |
| observabilidade.js | criticas.js | index.js |
| obstaculos.js | serializacao.js | estaticos.js, index.js, obra-base.js, obra.js |
| opcoes-ambiente.js | limites.js | index-mn.js |
| operadores-criativos.js | criatividade.js | index.js |
| oracao.js | morfologia.js | index-mn.js |
| orcamento-memoria.js | — | index-mn.js |
| orcamentos.js | serializacao.js | index.js, obra-base.js, obra.js |
| ordem-relato.js | — | index-mn.js |
| pacote-editorial.js | proposicoes.js, modelos-json.js | index-mn.js, lote-editorial.js |
| pacote-v2.js | — | assistente-importacao.js, index-mn.js, pacotes.js |
| pacotes.js | pacote-v2.js, atributos.js, fontes.js, morfologia.js, acoes.js, nucleo.js | composicao.js, conceitos-novos.js, index.js, multiverso.js, obra-base.js, obra.js, universos.js |
| paralelos.js | serializacao.js | index.js, obra-base.js, obra.js |
| pcfg.js | — | index.js |
| perfil-editorial.js | — | index-mn.js |
| perfil-linguistico.js | — | index.js |
| perfis-estilo.js | — | index.js |
| perfis-extensos.js | — | index-mn.js |
| perfis-piloto.js | dados/pacotes.js | index.js |
| pergunta-resposta.js | — | index-mn.js |
| perguntas-narrativas.js | serializacao.js | index.js, obra-base.js, obra.js |
| personagens.js | lexico.js, preprocessar.js, catalogo.js | index.js |
| perspectivas.js | — | index-mn.js |
| piloto.js | — | enredo.js, index.js, obra-base.js, obra.js |
| planejador.js | acoes.js | index.js |
| plano-hierarquico.js | — | index-mn.js |
| planos-concorrentes.js | memoria.js | index-mn.js |
| pontuacao.js | dados/validacao-humana.js, qualidade.js, criticas.js, semantica.js | index.js, index.js, index.js, obra-base.js, obra.js, revisao.js |
| porques.js | causal.js, serializacao.js | agentes-base.js, agentes.js, cadeia-narrativa.js, index.js, obra-base.js, obra.js |
| pragmatica.js | — | index.js, obra-base.js, obra.js |
| preferencias-calibradas.js | dados/preferencias-calibradas.js, dimensoes.js | obra-preparo-01.js |
| preparacao-pagamento.js | — | index-mn.js |
| preparacoes-memoria.js | serializacao.js | index.js, obra-base.js, obra.js |
| preprocessar.js | lexico.js | camadas-tabelas-lexico.js, camadas-tabelas.js, camadas.js, classes.js, eventos.js, index.js, index.js, personagens.js |
| previa-impacto.js | retcon.js | edicao-ramo.js, index-mn.js |
| previsao-transmigrado.js | contratos-canonicos.js | index-mn.js |
| procedural/catalogo-entidades.js | — | index-mn.js, procedural/catalogo.js, procedural/entidades-narrativas.js, procedural/planejador.js |
| procedural/catalogo.js | procedural/catalogo-entidades.js | index-mn.js, index-mn.js, procedural/montagem.js, procedural/planejador.js, procedural/relacoes.js, procedural/troca.js |
| procedural/entidades-narrativas.js | procedural/blocos/estado.js, procedural/catalogo-entidades.js | index-mn.js, procedural/planejador.js, procedural/universo.js |
| procedural/escalas.js | procedural/blocos/esquema.js | index-mn.js, index-mn.js, procedural/montagem.js, procedural/planejador.js, procedural/troca.js |
| procedural/memoria.js | — | index-mn.js, procedural/planejador.js |
| procedural/montagem.js | procedural/escalas.js, procedural/movimentos.js, procedural/nucleos.js, procedural/catalogo.js, procedural/blocos/variaveis.js, procedural/morfologia.js, procedural/nucleos-universo.js, procedural/movimentos-entidades.js, procedural/contagem.js, procedural/blocos/esquema.js | index-mn.js, index-mn.js, procedural/planejador.js |
| procedural/movimentos-entidades.js | — | procedural/montagem.js |
| procedural/movimentos.js | — | procedural/montagem.js, procedural/troca.js |
| procedural/nucleos-1.js | — | procedural/nucleos.js |
| procedural/nucleos-2.js | — | procedural/nucleos.js |
| procedural/nucleos-3.js | — | procedural/nucleos.js |
| procedural/nucleos-4.js | — | procedural/nucleos.js |
| procedural/nucleos-5.js | — | procedural/nucleos.js |
| procedural/nucleos-6.js | — | procedural/nucleos.js |
| procedural/nucleos-entidades-1.js | — | procedural/nucleos.js |
| procedural/nucleos-entidades-2.js | — | procedural/nucleos.js |
| procedural/nucleos-universo.js | — | index-mn.js, procedural/montagem.js |
| procedural/nucleos.js | procedural/nucleos-1.js, procedural/nucleos-2.js, procedural/nucleos-3.js, procedural/nucleos-4.js, procedural/nucleos-5.js, procedural/nucleos-6.js, procedural/nucleos-entidades-1.js, procedural/nucleos-entidades-2.js | procedural/montagem.js |
| procedural/planejador.js | procedural/catalogo.js, procedural/montagem.js, procedural/escalas.js, procedural/relacoes.js, procedural/memoria.js, procedural/blocos/estado.js, procedural/blocos/variaveis.js, procedural/dramaturgia.js, procedural/blocos/motor.js, procedural/contagem.js, procedural/morfologia.js, procedural/universo.js, procedural/blocos/estado.js, procedural/entidades-narrativas.js, procedural/catalogo-entidades.js, procedural/universo.js | index-mn.js |
| procedural/relacoes.js | procedural/catalogo.js | index-mn.js, procedural/planejador.js |
| procedural/troca.js | procedural/escalas.js, procedural/catalogo.js, procedural/movimentos.js, procedural/blocos/variaveis.js | index-mn.js |
| procedural/universo.js | procedural/canone-base.js, procedural/entidades-narrativas.js | index-mn.js, procedural/planejador.js, procedural/planejador.js |
| progressao-poder.js | — | index-mn.js |
| projecao-custo.js | — | index-mn.js |
| projecoes-incrementais.js | — | index-mn.js |
| proposicoes.js | — | index-mn.js, pacote-editorial.js |
| prosa-tabelas.js | serializacao.js, sintaxe.js, morfologia.js, seres.js | prosa.js, prosa.js |
| prosa.js | serializacao.js, sintaxe.js, morfologia.js, seres.js, prosa-tabelas.js, prosa-tabelas.js | criticos.js, dialogo.js, enredo-generico.js, estaticos.js, leitorseres.js, multiverso.js, obra-base.js, obra-base.js, obra.js, obra.js |
| psicologia.js | — | agentes-base.js, agentes.js, atributos.js, index.js |
| qualidade.js | criticos.js | analiseobra.js, benchmark-literario.js, criticas.js, index.js, intencoes.js, pontuacao.js |
| re.js | — | camadas-tabelas-lexico.js, camadas-tabelas.js, camadas.js, eventos.js, index.js, lexico.js, segmentar.js |
| recuperacao-cena.js | — | index-mn.js |
| recuperacao-hibrida.js | lexico-grande.js | index.js |
| rede.js | serializacao.js | estaticos.js, index.js, obra-base.js, obra.js |
| registro.js | — | index.js, index.js |
| reparo.js | dialogo.js, atos-fala.js | index.js |
| repeticao-situacao.js | — | index-mn.js |
| replanejamento.js | — | index.js |
| resumos-reversiveis.js | — | index-mn.js |
| retcon.js | — | index-mn.js, previa-impacto.js |
| retorica.js | serializacao.js | index.js, obra-base.js, obra.js |
| revisao-discursiva.js | centering.js | index.js |
| revisao.js | criticas.js, pontuacao.js, correspondencia.js | index.js, obra-base.js, obra.js |
| saga.js | catalogos/index.js, motivos.js, serializacao.js | estaticos.js, index.js, obra-base.js, obra.js |
| schema.js | — | index.js, index.js, memoria.js |
| segmentar.js | re.js, lexico.js | index.js, index.js |
| semantica.js | morfologia.js, dados/colocacoes.js, serializacao.js | criticas.js, criticas.js, estaticos.js, index.js, obra-base.js, obra-base.js, obra.js, obra.js, pontuacao.js |
| sentido.js | escritor.js, camadas-dados.js, lexico-grande.js, lexico-grande.js | camadas-tabelas-lexico.js, camadas-tabelas.js, camadas.js, index.js |
| sentidos.js | — | index.js |
| seres.js | serializacao.js | estaticos.js, index.js, index.js, leitorseres.js, mundo.js, obra-base.js, obra.js, prosa-tabelas.js, prosa.js |
| serializacao.js | — | afeto.js, agentes-base.js, agentes.js, aprendizado.js, arcos-narrativos.js, causal.js, dialogo.js, dimensoes.js, discurso.js, enredo-generico.js, enredo.js, enredo.js, focalizacao.js, index.js, indice-frio.js, leitor-informacional.js, memoria.js, metas.js, motivos.js, mundo.js, narrativa.js, nucleo-tabelas.js, nucleo.js, obra-base.js, obra.js, obstaculos.js, orcamentos.js, paralelos.js, perguntas-narrativas.js, porques.js, preparacoes-memoria.js, prosa-tabelas.js, prosa.js, rede.js, retorica.js, saga.js, semantica.js, seres.js, temas.js |
| sintaxe.js | morfologia.js | index.js, obra-base.js, obra.js, prosa-tabelas.js, prosa.js, valencia.js |
| subtexto.js | — | index.js |
| subtramas.js | niveis-detalhe.js | index-mn.js |
| sugestoes.js | lexico.js, classes.js, lexico-grande.js, taxonomia3.js | index.js |
| taxonomia3.js | — | index.js, sugestoes.js |
| temas.js | serializacao.js | atributos.js, index.js, obra-base.js, obra.js |
| tempo.js | — | estaticos.js, index.js, obra-base.js, obra.js |
| temporal.js | — | index-mn.js |
| teoria-mente.js | — | index.js, obra-base.js, obra.js |
| tipos.js | — | index.js |
| transferencia.js | — | index-mn.js |
| universos.js | dados/pacotes.js, pacotes.js | index.js, obra-base.js, obra.js |
| valencia.js | sintaxe.js, dados/valencias.js | index.js |
| verificadores.js | morfologia.js, arvore.js | index.js |
| viagem-mundos.js | — | index-mn.js |
| vida-emocional.js | emocoes-multitemporais.js | index-mn.js |
| vinculo-frases.js | — | index-mn.js |
| viradas-obra.js | dramaturgia.js | index.js |
| voz-interlocutor.js | — | index-mn.js |
