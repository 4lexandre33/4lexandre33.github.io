/* Núcleo headless do GeoMannequin.
   Usa os módulos do app sem duplicar código:
   - motor de desenho (src/engine): importado normalmente, compartilhado por todas as cenas;
   - cena e comandos (src/scene): cada "mundo" recebe uma cópia própria desses módulos,
     para que várias conversas tenham cenas independentes no mesmo servidor. */
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import * as ENGINE from "../../src/engine/index.js";

const HERE = dirname(fileURLToPath(import.meta.url));
const first = (...c) => c.find(p => existsSync(p));
/* no repositório: ../../src/scene e ../../css; no pacote dist/: ./scene e ./temas.css */
export const SCENE_DIR = process.env.GM_SCENE_DIR || first(join(HERE, "scene"), join(HERE, "..", "..", "src", "scene"), join(HERE, "..", "src", "scene"));
const CSS_TEMAS = first(join(HERE, "temas.css"), join(HERE, "..", "..", "css", "temas.css"), join(HERE, "..", "css", "temas.css"));

/* tokens de cor do CSS (claro e escuro) para resolver var(--x) sem navegador */
function cssTokens(css) {
  const light = {}, dark = {};
  const rootM = /:root\s*\{([^}]*)\}/.exec(css);
  const darkM = /:root\[data-theme="dark"\]\s*\{([^}]*)\}/.exec(css);
  const eat = (txt, o) => { for (const m of (txt || "").matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) o[m[1]] = m[2].trim(); };
  eat(rootM && rootM[1], light); eat(darkM && darkM[1], dark);
  return { light, dark: Object.assign({}, light, dark) };
}

/* módulo ES → trecho de função: tira import/export (o gerador escreve cada import em uma linha) */
function unmodule(src) {
  return src
    .replace(/^import\s[^\n]*\n/gm, "")
    .replace(/^export\s*\{[^}]*\};?\s*$/gm, "")
    .replace(/^export\s+(function|const|let|async function)\b/gm, "$1");
}

let FACTORY = null, META = null;
export function loadApp() {
  if (!SCENE_DIR) throw new Error("GeoMannequin: pasta src/scene não encontrada.");
  const ordem = JSON.parse(readFileSync(join(SCENE_DIR, "ordem.json"), "utf8"));
  const sceneSrc = ordem.modulos.map(f => `/* ---- ${f} ---- */\n` + unmodule(readFileSync(join(SCENE_DIR, f), "utf8"))).join("\n");
  const tok = cssTokens(CSS_TEMAS ? readFileSync(CSS_TEMAS, "utf8") : "");
  const names = Object.keys(ENGINE).filter(n => /^[A-Za-z_$][\w$]*$/.test(n));
  const src = `
"use strict";
const {${names.join(",")}}=E;
const TOK=${JSON.stringify(tok)};
const STUB=new Proxy({},{get:(t,k)=>k in t?t[k]:(k==="value"?"":undefined),set:(t,k,v)=>{t[k]=v;return true}});
const document={documentElement:{dataset:{}},getElementById:()=>STUB};const window={};
const getComputedStyle=()=>({getPropertyValue:k=>((document.documentElement.dataset.theme==="dark")?TOK.dark:TOK.light)[k]||""});
${sceneSrc}
${ordem.iniciar.map(f => f + "();").join("\n")}
return {
  get P(){return P}, SCN, cena, camera, tema, LOG, handFrameV3,
  CL, CL_FUNCOES, CL_PLANOS, CL_ANGULOS, CL_CLIMAS, CL_CAMPOS, CL_PROMPT, clFicha, clRegistrarPacote, clCelula, clClassificar, clApagar, clLimpar, clBuscar, clEscolher, clConsulta, clResumo, clListar, clPacotes, clEstatisticas, clExportar, clImportar, clDefinirImagem, clExpandirTexto, clQuadroSvg, clClassificada, ltExpandir, ltExpandirName, ltPoses, LT_CATEGORIAS, PI_CORES, PI_FORMATOS, PI_ANGULOS, PI_VARIAR, piNomeCor, piHex, piCoresNoTexto, piLer, piExpandir, piAnalisar, piGerar, piMontar, piPaleta, piMapaSvg, piGradeSvg, piPaletaSvg, piPlantaSvg, piArquivos, piMiniaturasUsadas, piPose, piObj, piRazao,
  get L(){return L}, setLayer:(k,v)=>{L[k]=!!v;mode=null},
  setPreset:n=>{if(!PRESETS[n])throw new Error("Modo desconhecido: use 'manequim', 'construcao' ou 'ecorche'.");setPreset(n)},
  get mode(){return mode},
  get style(){return styleName}, setStyle:n=>{if(!STYLES[n])throw new Error("Estilo desconhecido. Opções: "+Object.keys(STYLES).join(", ")+".");styleName=n;PAL_EXPORT=STYLES[n]},
  get theme(){return THEMES[themeIdx][0]},
  autoFit, sceneState, loadScene, applyState, apiFor, eyeHeight,
  renderScene, sceneList, W, H, PRESETS, STYLES, BODIES, BPOSES, POSTURES, FACES, ALIAS, SL, LAY, EXAMPLES, REF, MAXM,
  instColors, isDark, DEF, POSEKEYS,
  cenaCamadasSvg, fotoSvg, listaCamadas, arquivosCamadas,
  COL, colisoesDaCena, listaColisoes, resolverPar, resolverTodas, desfazerColisao, permitirContato, setModoColisao, setPreferir,
  composicaoDaCena, ajustarComposicao, setComposicao,
  todasPoses, GESTOS, TIPOS_OBJETO, ARTICULACOES,
  leituraBlocking, svgPlanta, svgPerfil, encaixar, eixoPerfil, moverManequim, girarManequim, apontarManequim, alturaManequim, moverCamera, moverAlvo, abrirCone, cameraNoMundo, M_R, comFundo,
  moverObjeto, girarObjeto, medidasObjeto, selecionarObjeto, corObjeto, pegadaNoChao, distEscala, faixaLente,
  lerRoteiro, executarRoteiro, renderizarQuadro, manifestoQuadros, pastaQuadro, paginaQuadros, folhaDeContato, MODELOS_ROTEIRO, recorteQuadro, OP_NOMES, PARTES_SEG, PASSES_QUADRO, openPoseJson,
  compilarName, validarName, fichaDoQuadro, pecasDaFicha, paginasDoName, legendaDeCores, manifestoName, bibliotecaLocais, localDoPalco, abrirLocalNoPalco, NM_CORES, NM_BORDA, manualName, EXEMPLO_FILME, catalogoDsl, catalogoItens, PROMPTS_NAME, EXEMPLO_NAME,
  acharObjeto, retimar, instantesVideo, linhaDaFala, falarNoTempo, AN_PARTES, GESTOS_CONVERSA, ATITUDES, TONS_FALA, PAPEIS_CONVERSA, CURVAS, aplicarGestoConversa, aplicarAtitude, ajusteFino, falar, aplicarPapel, criarAnimacao, amostrar, aplicarAnimacao, animacaoDePoses, animacaoDeFotos, encadear, emCamadas, validarAnimacao, bibliotecaAnimacoes, quadrosDaAnimacao, anPoseValores, videoDoName, videoDoFilme, roteiroDoFilme, svgComLegenda, alternativasDeQuadro, nmAvisosComposicao, pdSobrepor, cfSilhueta, framesDaAnimacao, criarGif, olharNatural, anguloNaCabeca, apoioNoTempo, pesDoManequim, travarPes, animacaoGiro, animacaoAndarAte,
  pdCodigoPose, pdCodigoAnimacao, pdComandos, PD_JUNTAS, PD_LADOS, PD_PARTES, PD_DOC, PD_TRECHOS, PD_ATALHOS, PD_NADOS, pdNorm, pdJunta, pdFaixaMov, pdAplicarJunta, pdExtrairJuntas, pdBase, pdTodasPoses, pdValoresPose, pdChavesDasPartes, pdAtalho, pdMiniatura, pdMiniaturaJunta, pdMiniaturaAnimacao, pdMiniaturaItem, pdParams, pdChaveEm, pdTrecho, pdAteAngulo, pdReverter, pdEspelharAnim, pdAbsoluta, pdJuntar, pdRepetir, pdVaiEVolta, pdAmplitude, pdEsticar, pdTroca, pdSoma, pdTira, pdFixar, pdCamada, pdCiclo, pdCompletar,
  MANEQUINS, mqConferir, mqLinha, mqFormaDe, acrescentarParte, tirarParte, PARTES_FORMA, parteDe, lugarDe, aplicarForma, removerForma, formaPose, formaPostura, FORMA_POSTURAS, atualizarFormas, listaFormas, FORMAS, formaDef,
  POSES_NARRATIVAS_INFO, listaPosesNarrativas, pxLer, INTERACOES_NARRATIVAS, listaInteracoesNarrativas, GRUPOS_POSES, POSES_CORPO, POSE0, MARCO_ALIAS, MARCOS, cxUsoObjeto, efeitosDaPose, efeitosSugeridos, PC_MODOS, PC_ALIAS, POSE_PERNAS, POSE_MAOS, SITUACOES, ST_FAMILIAS, stAchar, stLinhas, stLerLinha, stPreset, listaSituacoes, stFamilias, gpAchar, gpLinhas, gpLerLinha, listaGruposPoses, CX_EIXOS, cxBuscar, cxFacetas, cxArvore, cxItem, cxLinha, cxMiniatura, cxMiniaturaGrupo, cxResumo, cxIndice, cxNorm, INTERACOES_EXTRA, listaInteracoesExtras, POSES_EXTRA_INFO, listaPosesExtras, listaPosesAcao2, listaAnimAcao2, POSES_ACAO2_INFO, EXPRESSOES_EXTRA, AMA, AMA_VERBOS, telaDoMundo, partesLocais, vtPontoPessoa, aplicarLinhaNoPalco, dslDoPalco, BC_SUGESTOES, vcTrilhoAmostras, NM_GOLPE, PEGADAS_FORMAS, NM_DUELO, CATALOGO_EFEITOS: CATALOGO, nrDemoTexto, QD_ESPECIES, listaAnimacoesCriatura, analisarHistoria, listaLacunas, limparLacunas, importarLacunas, nrListarSub, nrArvore, NR_SUB_TOTAL, NS_TEMAS, listaLocaisProntos, localPronto, listaVeiculos, vcEmbarcar, pontosLocaisDoObjeto, CR_VERBOS, ALADO_VERBOS, listaAnimacoesCriatura, CR_POSES, AMA_POSE_ANIM, animacaoAnimal, listaAnimacoesAnimal, amaAmostrar, amaNoMundo, amaAuditar, acTodas, acQuadro, acListas, acTexto, PRECONFIG, pcDemoTexto, PC_ENQ, pcAchar, pcArvore, pcBuscar, pcProximos, pcCamera, pcAplicarCamera, pcArranjoTexto, pcExemplo, CF_BASES, AV_POSES, capsulas, restGround, autoColisoes, NR, NR_FAMILIAS, NR_TONS, NR_VERSOES, NR_FORMATOS, NR_ESTRUTURAS, nrReceita, nrTexto, nrHistoria, nrMontarTexto, nrExpandirTexto, nrListar, nrTotalVariantes, nrProximos, nrBuscar, nrDemoTexto, nrAchar, nrVerificar, listaGolpes, GOLPES, GL_CLASSES, amMontavel, AV_VERBOS, listaAnimacoesAve, AV_ESPECIES, OBJ_MAO, PEGADA_PADRAO, pontoDoObjeto, pontosLocaisDoObjeto, AD_ACOES, AD_ESPERAS, adAcao, adAcaoPara, adEspera, adTipoDe, cfCameraNoTempo, cfChao, hqPaginas, hqWebtoon, hqFatia, HQ_FORMATOS, cabecasNaTela, amCriar, amAchar, amPose, amPoseMarcha, amAssentar, amAtualizarMontaria, amChaoMundo, amPassada, amCiclo, hqBaloes, cameraNoMundo, roteiroDoFilme, AM_POSES, AM_MARCHAS, QD_ESPECIES, qdPontoMundo, qdEsqueleto, mvCalibrarMover, mvDeslocamentoDoPe, mvPassadaDaPose, auditarAnimacoes, aaMedir, cfAplicar, cfEstaticaAtual, cfPessoa, cfPonto, cfDescrever,
  pMundo, cameraNoMundo, registrarLocomocao, lcPulo, lcMergulho, lcNadoCiclo, lcNadar, lcEngatinharCiclo, lcRastejarCiclo, lcAgachadoCiclo, lcPorDistancia, lcCair, lcLevantar, lcRolar, lcAguaEm, lcNaLinhaDaAgua, lcNivelAgua, LC_NADO, LC_PULOS,
  eixosDaJunta, moverJunta, zerarJunta, planoDoArrasto, nomeDaJunta, poseCmd, codigoDaPose, lerCodigoDePose, posesSalvas, salvarPose, PARTES_POSE, parteDaChave,
  faixa, limitesAcoplados, ajustarAoPerfil, EXPRESSOES, chavesRosto, chavesFormato, GRUPOS_ROSTO, BASE_ROSTO, resolverAlvo, orbitarCamera, pivoCamera, vistaAtual, azimutesGiro, nomeVista, VISTAS_8, elevacaoDe, azimuteDe, AZIMUTES
};`;
  const make = new Function("E", src);
  FACTORY = () => make(ENGINE);
  META = { scene: SCENE_DIR, modulos: ordem.modulos.length };
  return META;
}

/* um mundo = uma cena independente */
export function createWorld() {
  if (!FACTORY) loadApp();
  return FACTORY();
}
export function appMeta() { if (!FACTORY) loadApp(); return META; }
