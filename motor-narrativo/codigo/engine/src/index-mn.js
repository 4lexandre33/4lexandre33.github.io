/** Motor narrativo — exportações do programa MN (separadas do index.js para manter cada arquivo abaixo de 60 KB). */
export { MODALIDADES as MODALIDADES_FATO, NIVEIS_PLANO, DOMINIOS, validarDominio, eventoDoNucleo, cenasDoCapitulo, capituloDoMotor } from './contratos-mn.js'; // MN-A05
export { REGRA_CONTAGEM, corpoDoCapitulo, contarPalavrasCorpo } from './contagem.js'; // MN-H11
export { ETAPAS_LOTE, ETAPAS_LOTE_GERADO, gravarLoteDuravel, gerarLoteDuravel, lerManifesto, arquivosOrfaos, selarVolume, conferirVolumes, executarLotesComMargem } from './lote-duravel.js'; // MN-M03, MN-B04
export { AUTORIDADE_CAMPOS, conferirPosse, conferirAutoridade, EFEITOS_MATERIAIS, origemDe, conferirConservacao } from './autoridade.js'; // MN-D01, MN-D03, MN-D05
export { CATEGORIAS_EPISTEMICAS, OPERADOR_DA_CATEGORIA, estatutoEpistemico } from './epistemico.js'; // MN-D02
export { TIPOS_ABSTRATOS, MODOS_RELATO, criarValidadorTemporal, validarLinhaDoTempo } from './temporal.js'; // MN-D04
export { criarAgendaDiferida, importarAgendaDiferida } from './diferidos.js'; // MN-D06
export { criarIndiceFrio, exportarEstadoFrio, restaurarFrio } from './indice-frio.js'; // MN-B07
export { NIVEIS_MEMORIA, criarMemoriaNiveis } from './memoria-niveis.js'; // MN-M05
export { FORMATO_PACOTE, converterPacoteV1, validarPacoteV2, validarPacoteProfundo, paraFormatoDoMotor } from './pacote-v2.js'; // MN-C01, MN-C02
export { criarCamadasDeCanone, impressaoDoCanone } from './camadas-canone.js'; // MN-C03
export { criarFinalAutoral } from './final-autoral.js'; // MN-F01
export { obrigacoesAbertas, recuperarParaCena } from './recuperacao-cena.js'; // MN-E03
export { VISOES, criarPerspectivas } from './perspectivas.js'; // MN-E02
export { indexarTextoDeEvento, buscaHibrida } from './busca-hibrida.js'; // MN-E04
export { consolidar as consolidarReversivel, expandir as expandirResumo, criarLembrancas } from './resumos-reversiveis.js'; // MN-E05
export { decidirComAcesso, falaAcessivel, registrarDecisao, explicarDecisao } from './decisao-acessivel.js'; // MN-E06, MN-N02
export { criarPlanoHierarquico } from './plano-hierarquico.js'; // MN-F02
export { CAMPOS_FICHA_MN, validarFichaMN, criarClasseDePersonagem, importarFicha } from './ficha-personagem.js'; // MN-O01
export { ACOES_SOCIAIS, deliberarBDI, MANEIRAS_PADRAO, gerarAlternativas, escolherComExperiencia } from './deliberacao-bdi.js'; // MN-O02, MN-F03
export { avaliarPerdaParaTodos } from './emocao-avaliada.js'; // MN-G02
export { criarVidaEmocional } from './vida-emocional.js'; // MN-Q04
export { criarConfianca } from './confianca-gradual.js'; // MN-G03
export { LEXICO_VERBOS, compilarEvento, lerProposicao } from './proposicoes.js'; // MN-H01
export { validarAlteracoes, validarEdicao } from './modelos-json.js'; // MN-P01
export { SEQUENCIAS_GENERO, planejarCurvas, recuperar as recuperarCurva } from './curvas-genero.js'; // MN-G01
export { verificarVinculos } from './vinculo-frases.js'; // MN-H02
export { responderPergunta as responderOnde } from './pergunta-resposta.js'; // MN-H05
export { criarReferenciador } from './expressao-referencial.js'; // MN-H04
export { VALENCIAS, concordanciaDoSujeito, realizarOracao as realizarOracaoPT } from './oracao.js'; // MN-H03
export { planejarRelato, conferirRelato } from './ordem-relato.js'; // MN-H07
export { avaliarContratos, propagarDivergencia } from './contratos-canonicos.js'; // MN-C06, MN-C07
export { criarRegistroDeAlmas } from './alma-corpo.js'; // MN-C04
export { criarInformacaoDoLeitor } from './informacao-leitor.js'; // MN-G04
export { criarConhecimentoDaObra } from './previsao-transmigrado.js'; // MN-E07
export { abrirObrigacao, situacaoDasObrigacoes, pagarObrigacao, adiarObrigacao, transferirObrigacao, abandonarObrigacao, auditarEncerramento } from './obrigacoes-futuras.js'; // MN-N05
export { COLECOES_BACKUP, exportarBackup, restaurarBackup } from './backup-obra.js'; // MN-B08
export { criarOrcamentoMemoria } from './orcamento-memoria.js'; // MN-L04
export { iniciarLoteEmWorker } from './lote-worker.js'; // MN-L05
export { OPCOES_CONHECIDAS, AMBIENTES as AMBIENTES_EXECUCAO, negociarOpcoes, comCota } from './opcoes-ambiente.js'; // MN-L02, MN-B10
export { criarConversaoEntreUniversos } from './conversao-universos.js'; // MN-C05
export { assistenteDeImportacao } from './assistente-importacao.js'; // MN-C08
export { validarCanoneNoDiario, impactoDeRetcon, aplicarRetcon } from './retcon.js'; // MN-D09
export { historiaDoFato } from './historia-fato.js'; // MN-N04
export { atoDeFala } from './atos-de-fala.js'; // MN-Q03
export { criarPlanejadorCausal } from './cadeia-causal.js'; // MN-F05
export { detectarConflitos as detectarConflitosDePlanos, resolverDisputa } from './planos-concorrentes.js'; // MN-F04
export { criarProjecao } from './projecoes-incrementais.js'; // MN-M06
export { adaptarFala } from './voz-interlocutor.js'; // MN-H06
export { EIXOS_EDITORIAIS, validarPerfilEditorial, decidirApresentacao, validarConteudoIntimo } from './perfil-editorial.js'; // MN-P04, MN-P05
export { exportarPacoteEditorial, receberRetornosEditados } from './pacote-editorial.js'; // MN-I01, MN-I02
export { NIVEIS_DETALHE, nivelPara, criarNiveisDeDetalhe } from './niveis-detalhe.js'; // MN-O05
export { criarHTN, tentarObjetivo } from './htn-operadores.js'; // MN-O03, MN-F06
export { criarRastreadorDePreparacoes } from './preparacao-pagamento.js'; // MN-G05
export { simularFuturos } from './futuros-alternativos.js'; // MN-O04
export { registrarTransferencia, transferir } from './transferencia.js'; // MN-Q02
export { criarViagemEntreMundos } from './viagem-mundos.js'; // MN-P03
export { criarFilaForaDeCena } from './fila-fora-de-cena.js'; // MN-O06
export { criarProgressaoDePoder } from './progressao-poder.js'; // MN-F07
export { criarSubtramas } from './subtramas.js'; // MN-F08
export { criarFaccoes } from './faccoes.js'; // MN-O07
export { pontuarCenas } from './funcao-cena.js'; // MN-G06
export { detectarRepeticoes } from './repeticao-situacao.js'; // MN-G07
export { criarDirecao } from './direcao-retroalimentada.js'; // MN-G08
export { simularEmergencia } from './emergencia.js'; // MN-O10
export { exportarLoteEditorial, importarLoteEditorial } from './lote-editorial.js'; // MN-P07
export { FORMATO_PACOTE_OBRA, exportarPacoteDeObra, importarPacoteDeObra } from './intercambio-obra.js'; // MN-M09
export { medirInteresse, PESOS_INTERESSE } from './interesse-janelas.js'; // MN-Q05
export { diagnosticarObra } from './diagnostico-obra.js'; // MN-L06
export { inspecionar, inspecaoEmLinhas } from './inspetor-obra.js'; // MN-N06
export { prepararMudanca } from './previa-impacto.js'; // MN-N07
export { TAMANHOS_PROJECAO, ajustarCusto, projetarCusto } from './projecao-custo.js'; // MN-L08
export { guardaCanonica } from './guarda-canonica.js'; // MN-P08
export { confrontarTextoComProjecao } from './confronto-texto.js'; // MN-J02
export { palavrasDoCorpo } from './obra.js'; // MN-H09
export { verificarEquivalencia } from './equivalencia-texto.js'; // MN-H10
export { compararFatosTexto } from './comparar-fatos-texto.js'; // MN-I03
export { aplicarEdicao, registrarTextoDaCena, lerVersoesDaCena, historicoDeEdicoes, restaurarVersao, exportarVolume } from './edicao-ramo.js'; // MN-I04, MN-I05
export { verificarAlinhamento } from './alinhamento-semantico.js'; // MN-Q07
export { PERFIS_EXTENSOS, opcoesDoPerfil, auditarExpansao } from './perfis-extensos.js'; // MN-Q06
export { PECAS_DRAMATURGIA, FASES_CAPITULO, normalizarDramaturgia, faseDoCapitulo, ajustarCenasDramaticas, janelaDeDilema } from './dramaturgia-geracao.js'; // MN-G09
export { interpretarComando, previaDoComando, executarComando } from './comandos-revisao.js'; // MN-K02
export { ETAPAS as ETAPAS_CADEIA, ETAPAS_OBRIGATORIAS, NOME_ETAPA, DESFECHOS, NIVEIS_OBJETIVO, validarCadeia as validarCadeiaNarrativa, validarRede as validarRedeDeCadeias, explicarEvento, lerCadeiaNarrativa } from './cadeia-narrativa.js'; // CA-A02, CA-A03
export { NIVEIS_GATILHO, catalogoPadrao as catalogoDeGatilhos, validarCatalogoGatilhos, criarCatalogoGatilhos } from './gatilhos.js'; // CA-B01, CA-B05
export { FORMATO_CANONE, MODULOS_CANONE, PERGUNTAS_REGRAS, CANONICIDADES, MODOS_ENTRADA, validarFranquia, continuidadeDe, eventosDaContinuidade, estadoNoPonto, linhaDasEras, coberturaFranquia, listaDe as listaDoCanone } from './canone-base.js'; // CA-C01, CA-C03, CA-C05, CA-C07
export { compilarPacote } from './canone-compilar.js'; // CA-C04, CA-C06
export { regraDeConversao, compilarCrossover, planejarViagem } from './canone-crossover.js'; // CA-G01, CA-G02, CA-G04
export { registrarGatilhosNoDiario } from './gatilhos-diario.js'; // CA-B06
export { FAIXA_PADRAO as FAIXA_BLOCOS, FUNCOES_BLOCO, FUNCAO_DO_DESFECHO, CONDICOES as CONDICOES_BLOCO, EFEITOS as EFEITOS_BLOCO, validarBloco, validarBiblioteca, conexoesDe } from './blocos/esquema.js'; // BL-A01, BL-A02, BL-B06
export { preencher as preencherBloco, resolverVariavel, capitalizarFrases } from './blocos/variaveis.js'; // BL-A03
export { criarEstadoBlocos, avaliarCondicao as avaliarCondicaoBloco, aplicarEfeitos as aplicarEfeitosBloco } from './blocos/estado.js'; // BL-C01, BL-C02
export { BIBLIOTECA_BLOCOS, FAMILIAS_DA_BIBLIOTECA } from './blocos/biblioteca.js'; // BL-B01..B06
export { escreverComBlocos, vinculacoes as vinculacoesDoBloco, prepararBloco, medirBloco, FICHAS_DE_MEDIDA } from './blocos/motor.js'; // BL-C03..C07, BL-D01
export { FORMATO_TROCA_BLOCOS, instrucoesParaClaude, importarBlocos } from './blocos/troca.js'; // BL-D03
export { CATALOGO as CATALOGO_PROCEDURAL, POR_ID as FUNCAO_PROCEDURAL, FIOS as FIOS_PROCEDURAIS, FAMILIAS_PROCEDURAIS, EMOCOES_PROCEDURAIS } from './procedural/catalogo.js'; // BP-A03, BP-C02
export { ESCALAS, CAMADAS as CAMADAS_PROCEDURAIS, moldesDe, contarNaFaixa, validarMovimento } from './procedural/escalas.js'; // BP-A02, BP-B01
export { reservasDe, montarBloco as montarBlocoComposto, contarBlocos as contarBlocosCompostos, TONS_PROCEDURAIS } from './procedural/montagem.js'; // BP-B08
export { CORRELACOES, VAGAS as VAGAS_PROCEDURAIS, INTERLUDIOS, pesoTransicao, grafoDeRelacoes } from './procedural/relacoes.js'; // BP-C01..C03
export { escolherPonderado, lerMemoriaEntreHistorias, atualizarMemoriaEntreHistorias, FORMATO_MEMORIA } from './procedural/memoria.js'; // BP-D01..D03
export { escreverProcedural } from './procedural/planejador.js'; // BP-E01..E03, BP-F01
export { instrucoesMovimentos, importarMovimentos, FORMATO_TROCA_MOVIMENTOS } from './procedural/troca.js'; // BP-F02
// programa UC (v5.100): universo coerente no motor procedural
export { prepararUniverso, atlasDe, nomeCurto, invalidarMarcos, valoresDoUniverso, conferirBloco, trechoValido, auditarCoerencia, FUNCOES_INFORMATIVAS } from './procedural/universo.js';
export { NUCLEOS_UNIVERSO } from './procedural/nucleos-universo.js';
export { VALORES_UNIVERSO } from './procedural/escalas.js';
export { preencherMovimento } from './procedural/montagem.js';
export { UNIVERSOS_PROCEDURAIS } from './dados/universos-procedurais.js';
// programa EN (v5.101): entidades narrativas no motor procedural
export { TIPOS_ENTIDADE, LETRAS_ENTIDADE, tipoDe as tipoDeEntidade, registrarEntidades, lerEntidadesTexto, entidadePresente, condicaoEntidade, aplicarEfeitosEntidade, classificarTermo, REGRAS_CLASSIFICADOR, auditarEntidades, PROIBICOES_DE_SITUACAO } from './procedural/entidades-narrativas.js';
export { CATALOGO_ENTIDADES, FAMILIAS_ENTIDADES, FIOS_ENTIDADES, APRESENTACAO_DO_TIPO } from './procedural/catalogo-entidades.js';
export { CATALOGO_TOTAL as CATALOGO_PROCEDURAL_TOTAL, FAMILIAS_TODAS as FAMILIAS_PROCEDURAIS_TODAS } from './procedural/catalogo.js';
// programa VA (v5.102): variáveis preenchidas pela aplicação, léxico contextual e blocos versáteis
export { AMBIENTACOES, ambientacaoDe } from './procedural/ambientacoes.js';
export { LEXICO, CATEGORIAS_LEXICAS, opcoesLexicas, resolverLexico, lexicasDe } from './procedural/lexico-contextual.js';
export { gerarFichaAutomatica, valoresCoerentes, conferirValores, temAnacronismoVA, ANACRONISMOS_VA } from './procedural/autopreenchimento.js';
export { DETALHE_LEXICO, PONTE_LEXICO } from './procedural/movimentos-lexicos.js';
