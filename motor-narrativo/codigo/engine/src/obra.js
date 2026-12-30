import { validarConfiguracao } from './obra-configuracao.js';
import { gerador } from './escritor.js';
import { exporEstado, escalarRng, criarCheckpointer, fabricar } from './serializacao.js';
import { verboDoMundo, executar as executarAcao, instalarAcoes, reentrarEmCena } from './acoes.js';
import { Objetivos } from './objetivos.js';
import { dadosDoMotor } from './estaticos.js';
import { criarFrio } from './frio.js';
export const VERSAO_CHECKPOINT = '5.100.0';
import { UNIVERSOS } from './universos.js';
import { carregarPacote, criarVocabulario, adaptarDados } from './pacotes.js';
import { gerarObraGenerica } from './enredo-generico.js';
import { UNIVERSO_PADRAO, PROTAGONISTA_PILOTO, FAMILIA_PILOTO, TERMOS_DO_PROTAGONISTA, TERMOS_DA_FAMILIA, NOMES_PILOTO, PLANO_PILOTO } from './piloto.js';
import { criarAplicador } from './aprendizado.js';
import { anotarFrases } from './anotacao.js';
import { validarLimites } from './limites.js';
import { criarOrcamentos } from './orcamentos.js';
import { hashTexto, VERSAO_SALVO } from './memoria.js';
import { gerarPersonagem, compor, comporSituacao, premissaDaSituacao } from './criatividade.js';
import { exportarViajante, frasesDeChegada, avaliarCanone, aplicarCanoneAoPlano } from './multiverso.js';
import { criarEnredo } from './enredo.js';
import { criarMundo, funcaoDe, consultarMundo } from './mundo.js';
import { criarRede, operacaoDe } from './rede.js';
import { criarMetas, pesoObjetivo, papelDeOposicao } from './metas.js';
import { rejeitarCandidato, criticoDialogo } from './criticos.js';
import { criarTeoriaDaMente } from './teoria-mente.js';
import { criarDiretor, leitorDoCapitulo, deliberarFuncoes } from './diretor.js';
import { motivoSuficiente, criarIntencaoAutoral } from './intencao-autoral.js';
import { criarColetivosNaObra } from './coletivos.js';
import { FONTES as FONTES_MOTIVO } from './fontes.js';
import { criarNucleo } from './nucleo.js';
import { criarMemoria } from './memoria.js';
import { criarAgentes } from './agentes.js';
import { criarNarrativa } from './narrativa.js';
import { criarGrafoCausal, criarCascata } from './causal.js';
import { resumirCapitulo, consolidarObra } from './consolidacao.js';
import { PISTAS } from './enredo.js';
import { criarDiscurso } from './discurso.js';
import { estenderCriterios } from './criterios.js';
import { perfisDoElenco } from './motivos.js';
import { estenderFontes } from './fontes.js';
import { criarPoliticaDeMotivo } from './porques.js';
import { estenderAtributos } from './atributos.js';
import { criarDialogo, DO_ANTIGO, PELA_PROSA, PARES } from './dialogo.js';
import { criarDiversidade, ordenarPorColocacao, colocacao, repeticaoSemantica } from './semantica.js';
import { criarFocalizacao } from './focalizacao.js';
import { registrarLemas, contrairPrep } from './morfologia.js';
import * as SX from './sintaxe.js';
import { revisarCapitulo, selecionar } from './revisao.js';
import { expressoesDe, fundamentar, criarHistoricoRetorico } from './retorica.js';
import { pontuarCapitulo, PESOS_INICIAIS } from './pontuacao.js';
import { resumirCriticas } from './criticas.js';
import { PESOS_CALIBRADOS, VERSAO_CALIBRACAO } from './dados/calibracao.js';
import { assinatura as assinaturaSem } from './semantica.js';
import { VERBOS as VERBOS_PROSA, GESTOS as GESTOS_PROSA, verbosDeTexto } from './prosa.js';
import { resolver as resolverClasse } from './seres.js';
import { criarRelogio, distancia, MOMENTOS } from './tempo.js';
import { sorteAlvo, arcoEmocional, valorEmocional, arcoDosDesfechos, FORMAS } from './arcos.js';
import { contradiz as contradizEvento, cobertura as coberturaDeEventos } from './correspondencia.js';
import { criarProsa, nomesDoAmbiente, NOMES as NOMES_PROSA, PEGA as PEGA_PROSA, SOLTA as SOLTA_PROSA, QUANDO as QUANDO2, MODO as MODO2, VIDA_ANTERIOR as VIDA2 } from './prosa.js';
import { criarAfeto, EMOCOES, POSITIVAS as POS_EMO, NEGATIVAS as NEG_EMO } from './afeto.js';
import { criarMotivos } from './motivos.js';
import { criarObstaculos } from './obstaculos.js';
import { criarSaga } from './saga.js';
import { criarArcos } from './arcos-narrativos.js';
import { criarDimensoes } from './dimensoes.js';
import { criarLeitorInformacional } from './leitor-informacional.js';
import { criarPerguntasNarrativas } from './perguntas-narrativas.js';
import { criarTemas, TEMAS } from './temas.js';
import { criarParalelos } from './paralelos.js';
import { verificarPragmatica } from './pragmatica.js';
import { criarMemoriaDePreparacoes, quandoFoi } from './preparacoes-memoria.js';
import { CATALOGOS } from './catalogos/index.js';
import { registrarGatilhosNoDiario } from './gatilhos-diario.js';
export function escreverObra(opcoes = {}) { const { gatilhosCatalogo, ...resto } = opcoes; const it = gerarObra(gatilhosCatalogo ? resto : opcoes); let r; while (!(r = it.next()).done);
  if (gatilhosCatalogo) Object.defineProperty(r.value, 'gatilhos', { value: registrarGatilhosNoDiario(r.value, gatilhosCatalogo === true ? {} : gatilhosCatalogo), enumerable: false }); /* CA-B06 */
  return r.value; }
export const SUBSISTEMAS_DECISAO = Object.freeze(['enredo', 'afeto', 'saga', 'rede', 'metas', 'planoCena', 'relogio']);
import { preparar1, preparar2 } from './obra-preparo-01.js';
import { preparar3, preparar4, preparar5 } from './obra-preparo-02.js';
import { preparar6 } from './obra-fecho-01.js';
import { capitulo1, capitulo2 } from './obra-capitulo-01.js';
import { capitulo3 } from './obra-capitulo-02.js';
import { capitulo4 } from './obra-capitulo-03.js';
import { capitulo5 } from './obra-capitulo-04.js';
import { capitulo6 } from './obra-capitulo-05.js';
import { capitulo7, capitulo8 } from './obra-capitulo-06.js';
import { instalarFuncoes1 } from './obra-funcoes-01.js';
import { instalarFuncoesDoCapitulo1 } from './obra-capitulo-funcoes-01.js';
import { paragrafos, VAZIAS2, cap, contrair, contar, POS_RX, NEG_RX, VERBOS_DO_MUNDO, VERBOS_SEM_MUNDO, VERBOS_SO_PROSA, TEMA_PROP2, DOR_FERIDO, IMPORTANCIA_TIPO_CENA, ACOES, MENTIRAS, TEMA_CENA, CODAS, ITER_QUANDO, ITER_FREQ, AVALIACAO, PROPP } from './obra-base.js';
export { medirCapitulo, paragrafos } from './obra-base.js';

/** MN-H09: palavras do corpo do capítulo (sem a linha do título), contadas no texto final, depois da revisão. */
export const palavrasDoCorpo = (texto) => { const linhas = String(texto || '').split('\n'); const corpo = /^Cap[ií]tulo\s/.test(linhas[0] || '') ? linhas.slice(1).join('\n') : linhas.join('\n'); return (corpo.match(/\S+/g) || []).length; };
/**
 * MN-H09: com `opcoes.piso`, nenhum capítulo abaixo do piso é entregue. O capítulo é contado no texto final (depois da
 * revisão); se ficar curto, a geração para com um erro de código PISO e o diagnóstico (capítulo, palavras, quanto falta,
 * por quê) — o capítulo não sai do gerador, então um lote durável não faz commit. Sem piso, nada muda.
 */
export function* gerarObra(opcoes = {}) {
  if (!opcoes.piso) return yield* gerarObra0(opcoes);
  if (!Number.isInteger(opcoes.piso) || opcoes.piso < 1) throw Object.assign(new Error(`piso inválido: ${opcoes.piso} (inteiro positivo de palavras do corpo)`), { codigo: 'PISO_INVALIDO' });
  const it = gerarObra0(opcoes); let r;
  while (!(r = it.next()).done) { const c = r.value; const n = palavrasDoCorpo(c.texto);
    if (n < opcoes.piso) { const diagnostico = { capitulo: c.numero, palavras: n, piso: opcoes.piso, faltam: opcoes.piso - n, planejador: c.generico ? 'genérico' : 'piloto', cenas: c.cenas?.length ?? null,
        causa: c.generico ? (c.semMaterial ? 'o mundo não tem material novo para o piso: as últimas cenas repetiam frases já usadas (é preciso mais enredo no pacote, não encher)' : c.limiteDeCenas ? `o planejador genérico chegou ao limite de ${c.limiteDeCenas} cenas` : 'as cenas planejadas não renderam o piso') : 'o capítulo do piloto, depois da revisão, ficou abaixo do piso' };
      if (opcoes.pisoSemBloqueio) { c.abaixoDoPiso = diagnostico; c.palavrasCorpo = n; yield c; continue; } /* MN-J07: medição — o capítulo curto vem marcado em vez de bloquear (nunca no uso normal) */
      throw Object.assign(new Error(`capítulo ${c.numero} com ${n} palavras de corpo, abaixo do piso de ${opcoes.piso} (faltam ${diagnostico.faltam}): ${diagnostico.causa}. Nada foi entregue deste capítulo.`), { codigo: 'PISO', diagnostico }); }
    c.palavrasCorpo = n; yield c; }
  return r.value;
}
function* gerarObra0(opcoes = {}) {
  validarConfiguracao(opcoes); // MN-A06: configuração em obra-configuracao.js
  const __ob = { opcoes, $VERSAO_CHECKPOINT: VERSAO_CHECKPOINT, $SUBSISTEMAS_DECISAO: SUBSISTEMAS_DECISAO }; // v5.47 · P15-A-01: o escopo de gerarObra vira o contexto da obra
  instalarFuncoes1(__ob);
  preparar1(__ob);

  if (__ob.U0.enredo === 'generico') return yield* gerarObraGenerica({ ...__ob.opcoes, _versaoCheckpoint: VERSAO_CHECKPOINT }, __ob.U0); // MN-D08: o genérico tem checkpoint, retomada, manifesto, parada e eventos como o piloto
  preparar2(__ob);
  preparar3(__ob);
  preparar4(__ob);
  preparar5(__ob);

  for (let c = __ob.C0; c < __ob.nCap; c++) {
    const __cap = { c }; // o escopo do corpo do capítulo vira o contexto do capítulo
    instalarFuncoesDoCapitulo1(__ob, __cap);
    capitulo1(__ob, __cap);

    if (__ob.CTRL?.parar) { const p = __ob.aguardarEscritas(); p.catch(() => {}); __ob.CTRL.persistido = p; return; } // MN-B02: rejeita se alguma escrita falhou
    try {
    capitulo2(__ob, __cap);
    capitulo3(__ob, __cap);
    capitulo4(__ob, __cap);
    capitulo5(__ob, __cap);
    capitulo6(__ob, __cap);
    capitulo7(__ob, __cap);
    } catch (e) { // MN-D07: exceção no meio de uma cena restaura o marco da cena (estado de todos os subsistemas e sorteios) antes de subir
      if (__ob.opcoes.transacaoCena && __ob.$marcoCena) { const m = __ob.$marcoCena; const hashNaFalha = __ob.CKP.exportar({ capitulo: __cap.c, cena: m.cena }).hash; __ob.CKP.restaurar(m.estado); e.restaurado = { cap: m.cap, cena: m.cena, hashMarco: m.estado.hash, hashNaFalha, hashDepois: __ob.CKP.exportar({ capitulo: __cap.c, cena: m.cena }).hash }; }
      throw e;
    }

    yield __ob.capitulos[__ob.capitulos.length - 1];
    capitulo8(__ob, __cap);
  }
  if (__ob.opcoes.checkpointNoFim && __ob.nCap > __ob.C0) { const ck = __ob.checkpoint(__ob.nCap); __ob.OBS.checkpoints = (__ob.OBS.checkpoints || 0) + 1; __ob.opcoes.aoCheckpoint?.(ck); } /* MN-B09: fim de volume retomável (ampliar o horizonte depois) */
  preparar6(__ob);
 // consultas e reconstrução em memória (não vai para JSON)
  return __ob.saida;
}

