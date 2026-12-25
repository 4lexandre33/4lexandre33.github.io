import { perfisDoElenco } from './motivos.js';
import { CRITERIOS, avaliarOpcao, compararOpcoes, opcaoDoObjetivo } from './criterios.js';
import { deliberar, lerDeliberacao, deveresDe, violacoesDe } from './deliberador.js';
import { avaliarAcordo as avaliarAcordoVE, FONTES_SEM_TROCA } from './acordos.js';
import { FONTES, criarFontesAgente } from './fontes.js';
import { criticoPsicologico, psiqueDoAgente, decidir as decidirPsique, conflitoInterno } from './psicologia.js';
import { construirCadeia, validarCadeia, lerCadeia, criarIndiceDePorques } from './porques.js';
import { exporEstado, escalarRng, fabricar } from './serializacao.js';
import { parte1, parte2, parte3, parte4, parte5, parte6, parte7, parte8, parte9, parte10, parte11, parte12, parte13, parte14, parte15, parte16, parte17, parte18, parte19 } from './agentes-fabrica-01.js';
import { instalarFuncoes1 } from './agentes-fabrica-funcoes-01.js';
import { instalarFuncoes2 } from './agentes-fabrica-funcoes-02.js';
import { planejarGOAP, ACOES_AGENTE } from './agentes-base.js';
export { ACOES_AGENTE, DIMENSOES, NECESSIDADES, TRACOS, chanceDeSucesso, personalidadeDe, planejarGOAP } from './agentes-base.js';

export function criarAgentes({ P, nucleo = null, semente = '', perfis = perfisDoElenco(P), simulados = null, fatorPlanejamento = 1, limiteCacheGOAP = 512, evolucaoRelacional = true, criterios = CRITERIOS, utilidadePorCriterios = false, fontes = FONTES, custoDeAbandono: custoDeAbandonoLigado = false, deliberadorCriterios = 0, psicologia: pesoPsique = 0, conflitoNaGeracao = false, planosDeMetas = false } = {}) {
  const __ag = { P, nucleo, semente, perfis, simulados, fatorPlanejamento, limiteCacheGOAP, evolucaoRelacional, criterios, utilidadePorCriterios, fontes, custoDeAbandonoLigado, deliberadorCriterios, pesoPsique, conflitoNaGeracao, planosDeMetas }; // v5.47 · P15-A-01: o escopo de criarAgentes vira o contexto
  instalarFuncoes1(__ag);
  instalarFuncoes2(__ag);
  parte1(__ag);
  parte2(__ag);
  parte3(__ag);
  parte4(__ag);
  parte5(__ag);
  parte6(__ag);
  parte7(__ag);
  parte8(__ag);
  parte9(__ag);
  parte10(__ag);
  parte11(__ag);
  parte12(__ag);
  parte13(__ag);
  parte14(__ag);
  parte15(__ag);
  parte16(__ag);
  parte17(__ag);
  parte18(__ag);
  parte19(__ag);


  return exporEstado({ /** MN-G09 */ definirJanelaDilema: (j) => { __ag.janelaDilema = j ?? null; }, /** P18-I-03 */ mudarAtributo: __ag.mudarAtributo, registroDeAtributos: () => ({ n: __ag.RATR.n, porFamilia: { ...__ag.RATR.porFamilia }, recusadas: __ag.RATR.recusadas, ultimas: __ag.RATR.ultimas.map((x) => ({ ...x })) }),
    /** P12-A-01: o que a composição de situações precisa de um agente (objetivo atual, recursos, relação com G, fonte) */
    paraSituacao: (id) => { const ag = __ag.A[id]; if (!ag || ag.ativo === false) return null; const it = ag.intencao; const o = (it && ag.objetivos.find((x) => x.id === it.objetivo)) || ag.objetivos.find((x) => x.estado === 'ativo'); return { id, nome: ag.nome, papel: ag.papel, objetivo: o ? { descricao: o.descricao, categoria: o.categoria, origem: o.origem, alvo: o.alvo ?? null } : null, recursos: ag.estado.recursos || 0, relG: { ...(__ag.R[id]?.G || {}) }, fonte: o ? __ag.motiv(id).fonteDe(o.categoria, { meta: o.origem === 'meta' }) : null }; },
    porQue: (id, acao) => __ag.indicePQ().porQue(id, acao), paraQue: (id, chave, prof) => __ag.indicePQ().paraQue(id, chave, prof),
    /** por quê de um evento do núcleo (agir_fora_de_cena): a cadeia da ação daquele agente */ porQueEvento: (e) => { if (!e || e.tipo !== 'agir_fora_de_cena' || !e.agente) return null; const ag = __ag.A[e.agente] ? e.agente : String(__ag.nucleo?.entidadePorId?.(e.agente)?.chave || '').split(':').slice(1).join(':'); if (!__ag.A[ag]) return null; e = { ...e, agente: ag }; const acao = String(e.intencao || '').split(' · ')[0]; return acao ? __ag.indicePQ().porQue(e.agente, acao) : null; },
    /** P18-E-02: o que o agente acha de um acordo com `outro`: confiança pela relação, chance pela honestidade do outro
     * (ou pela dada), e as fontes que bastam sem troca. `termos`: { recebe, custa, prob? }. */
    perfilDe: (id) => (__ag.perfis[id] ? { padroes: { ...(__ag.perfis[id].padroes || {}) }, desejos: { ...(__ag.perfis[id].desejos || {}) } } : null), /* P18-H-02 */
    persuadir: __ag.persuadir, chancePersuasao: __ag.chancePersuasao, TIPOS_PERSUASAO: __ag.TIPOS_PERSUASAO,
    /** v5.44 · P18-J-02: as ações de um capítulo (só leitura; cópia), para a exportação anotada. */
    acoesDoCapitulo: (cap) => __ag.acoesLog.filter((x) => x.cap === cap).map((x) => ({ ...x })),
    /** v5.44 · P18-J-02: cadeia de motivos da intenção corrente (pura: não conta nas estatísticas de porquês). */
    cadeiaDaIntencao: (id, acao = 'agir') => { const ag = __ag.A[id]; const it = ag?.intencao; if (!it?.descricao) return null; const cad = construirCadeia({ acao, objetivo: { id: it.objetivo, descricao: it.descricao, categoria: it.categoria, origem: it.origem }, fonte: it.fonte ? (typeof it.fonte === 'string' ? { fonte: it.fonte, gatilho: it.gatilho } : it.fonte) : __ag.motiv(id).fonteDe(it.categoria || 'meta', { meta: true }), agente: { nome: ag.nome, papel: ag.papel, ser: __ag.perfis[id]?.ser, serDaMeta: __ag.perfis[id]?.serDaMeta } }); return validarCadeia(cad).ok ? lerCadeia(cad) : null; },
    /** P18-G-03: uma cena preparada pelo narrador dá um motivo (acende a fonte com o gatilho). */
    motivar: (id, fonte, gatilho, cap, intensidade = null) => { const ag = __ag.A[id]; if (!ag || !__ag.fontes[fonte]) return false; const at = ((ag.motivacao ||= { at: {}, n: 0 }).at); at[fonte] = { i: Math.max(at[fonte]?.i || 0, intensidade ?? Math.max(0.6, __ag.fontes[fonte].intensidade ?? 0.6)), gatilho, desde: at[fonte]?.desde ?? cap, ultimo: cap }; __ag.marcarRelevante(id, 'algo mudou de vez: ' + gatilho, cap); return true; },
    perfilParaAcordo: (id, outro) => ({ confianca: +Math.max(0, Math.min(1, 0.5 + (__ag.R[id]?.[outro]?.confianca || 0) / 20)).toFixed(3), fontes: Object.fromEntries(FONTES_SEM_TROCA.map((f) => [f, __ag.motiv(id).ler(f)?.intensidade ?? 0])) }),
    avaliarAcordo: (id, outro, termos = {}) => { const pf = { confianca: +Math.max(0, Math.min(1, 0.5 + (__ag.R[id]?.[outro]?.confianca || 0) / 20)).toFixed(3), fontes: Object.fromEntries(FONTES_SEM_TROCA.map((f) => [f, __ag.motiv(id).ler(f)?.intensidade ?? 0])) }; return { ...avaliarAcordoVE({ ...termos, confianca: termos.confianca ?? pf.confianca, prob: termos.prob ?? +(0.3 + 0.6 * (__ag.A[outro]?.tracos.honestidade ?? 0.5)).toFixed(3), fontes: pf.fontes }), confianca: termos.confianca ?? pf.confianca }; },
    fonteDe: (id, categoria, opt) => __ag.motiv(id).fonteDe(categoria, opt), fontesAtivas: (id, k) => __ag.motiv(id).ativas(k), avaliar: (id, opcao) => avaliarOpcao(opcao, __ag.paraCriterios(id), { criterios: __ag.criterios }), comparar: (id, opcoes) => compararOpcoes(opcoes, __ag.paraCriterios(id), { criterios: __ag.criterios }), ultimaDecisaoArco: () => { const d = __ag.decisoesG[__ag.decisoesG.length - 1]; return d ? { cap: d.cap, escolha: d.escolha, urgente: d.urgente, mudou: d.mudou, opcoes: d.opcoes.map((x) => [...x]), plano: d.plano ? [...d.plano] : null, dilema: d.dilema } : null; }, compactar: __ag.compactar, FABRICAS: __ag.FABRICAS, A: __ag.A, R: __ag.R, tom: __ag.tom, ToM: __ag.ToM, simular: __ag.simular, perceber: __ag.perceber, interferenciaPara: __ag.interferenciaPara, devolver: __ag.devolver, noticiaDe: __ag.noticiaDe, tendenciaResposta: __ag.tendenciaResposta, deEnredo: __ag.deEnredo, reputacao: __ag.reputacao, fofocar: __ag.fofocar, conviver: __ag.conviver, cicatriz: __ag.cicatriz, presenca: __ag.presenca, mudarPercepcao: __ag.mudarPercepcao, divergencias: __ag.divergencias, perc: __ag.perc, historicoPerc: __ag.historicoPerc, mudarRelacao: __ag.mudarRelacao, custoPara: __ag.custoPara, probPara: __ag.probPara, planejar: (id, pred) => planejarGOAP(__ag.A[id].estado, pred, ACOES_AGENTE, __ag.custoPara(id), { cache: __ag.cacheGOAP, cacheChave: __ag.assinatura(id) }), exportar: __ag.exportar, decidirArco: __ag.decidirArco, deliberarCena: __ag.deliberarCena, historicoRel: __ag.historicoRel, dilemas: __ag.dilemas, aprendizados: __ag.aprendizados, acoes: __ag.acoesLog }, { A: __ag.A, R: __ag.R, historicoRel: __ag.historicoRel, AF0: __ag.AF0, tom: __ag.tom, agenda: __ag.agenda, filaG: __ag.filaG, dilemas: __ag.dilemas, aprendizados: __ag.aprendizados, acoesLog: __ag.acoesLog, cacheGOAP: __ag.cacheGOAP, presenca: __ag.presenca, idDe: __ag.idDe, decisoesG: __ag.decisoesG, NDG: __ag.NDG, BDI: __ag.BDI, fama: __ag.fama, REP: __ag.REP, perc: __ag.perc, historicoPerc: __ag.historicoPerc, PERC: __ag.PERC, gradual: __ag.gradual, cicatriz: __ag.cicatriz, EVO: __ag.EVO, transformadosLog: __ag.transformadosLog, AVAL: __ag.AVAL, MOT: __ag.MOT, CT: __ag.CT, PQ: __ag.PQ, PQI: __ag.PQI, REAV: __ag.REAV, DELIB: __ag.DELIB, PSI: __ag.PSI, DEV: __ag.DEV, vistosDev: __ag.vistosDev, PLN: __ag.PLN, PERS: __ag.PERS }, { lidos: [() => __ag.lidos, (x) => { __ag.lidos = x; }], rnd: escalarRng(__ag.rnd) });
}

