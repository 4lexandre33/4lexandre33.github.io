/**
 * Motor narrativo — v5.47 · P15-A-01: agentes-fabrica-funcoes-02 — parte de criarAgentes (agentes.js), movida para um módulo próprio.
 * Responsabilidade: instala as funções passo, simular, interferenciaPara, devolver, noticiaDe, tendenciaResposta, registrarDeliberacao, decidirArco, deliberarCena, exportar.
 * Contrato: recebe o contexto da fábrica (__ag) e só lê e escreve os campos
 * listados em CONTRATO. Gerado por codemod; o comportamento é o mesmo de antes (texto idêntico pelos hashes).
 */
import { ACOES_AGENTE, DURA, FORA_DE_CENA, RENOVA, TRACOS, aplicarEfe, conflitoInterno, deliberar, deveresDe, fabricar, lerDeliberacao, lim, opcaoDoObjetivo, opostos, planejarGOAP, satisfaz } from './agentes-base.js';
export const CONTRATO = Object.freeze({"responsabilidade":"instala as funções passo, simular, interferenciaPara, devolver, noticiaDe, tendenciaResposta, registrarDeliberacao, decidirArco, deliberarCena, exportar","modulo":"agentes-fabrica-funcoes-02","funcoes":["instalarFuncoes2"],"obra":["A","AF0","ARCO_AGENTE","AVAL","BDI","CT","DELIB","DEV","EVO","FABRICAS","LIMITE_CACHE_GOAP","LIMITE_GRADUAL","MOT","NDG","OPCOES_RESPOSTA","P","PERC","PERS","PLN","PQ","PSI","R","RATR","REAV","REP","ToM","acoesLog","acontecimentoDaAcao","agenda","aprender","aprendizados","assinatura","atualizarFontes","atualizarNecessidades","cacheGOAP","candidatos","conflitoNaGeracao","contraTraco","conviver","criterios","custoDeAbandono","custoDeAbandonoLigado","custoPara","decidirArco","decisoesG","deliberadorCriterios","deliberarCena","devolver","dilemas","divergencias","escolher","escolher0","evolucaoRelacional","exportar","fama","fatorPlanejamento","filaG","fofocar","fontes","fontesParaDeliberar","historicoPerc","historicoRel","ids","interferenciaPara","janelaDilema","limiarCompromisso","motiv","mudarRelacao","mudarTraco","nomeDe","noticiaDe","nucleo","opcaoPsique","paraCriterios","passo","perceber","perfis","pesoPsique","planosDeMetas","porqueDe","praticar","probPara","psiqueDe","registrarAtributo","registrarCiclo","registrarDeliberacao","registrarPlano","rnd","simular","tendenciaResposta","tom","transformadosLog","trocarIntencao"],"capitulo":[]});

export function instalarFuncoes2(__ag) {
  __ag.escolher0 = function escolher0(id, cap, c) {
    const ag = __ag.A[id]; if (!c.length) return null;
    const [x, y] = c;
    if (ag.intencao && ag.intencao.objetivo !== x.o.id) { // compromisso: só troca se o novo valer claramente mais (paciência e disciplina seguram)
      const atual = c.find((z) => z.o.id === ag.intencao.objetivo);
      if (atual && x.u - atual.u < __ag.limiarCompromisso(id) + (__ag.custoDeAbandonoLigado ? __ag.custoDeAbandono(id, cap) : 0)) return atual.o;
    }
    if (y && x.u - y.u < 0.12 && opostos(x.o.categoria, y.o.categoria)) {
      let hesita = ag.tracos.prudencia + ag.tracos.paciencia > ag.tracos.impulsividade + 0.7 && !__ag.dilemas.some((d) => d.agente === id && d.cap === cap - 1);
      // P18-D-02: o conflito interno de psicologia.js decide o dilema: hesita quem é prudente, a não ser que uma fonte forte
      // (motivação) empurre; quem escolhe sacrifica os valores que a outra opção defendia (ficam no registro)
      const fx = __ag.motiv(id).fonteDe(x.o.categoria, { meta: x.o.origem === 'meta' }); const motivacao = fx.intensidade >= 0.6 && fx.deliberada !== false ? fx.fonte : null;
      const ci = conflitoInterno(__ag.psiqueDe(id), { cap, limiar: Infinity, motivacao, opcoes: [{ ...__ag.opcaoPsique(x.o), id: 'x', tracos: {}, risco: 0, ganho: x.u, perda: 0 }, { ...__ag.opcaoPsique(y.o), id: 'y', tracos: {}, risco: 0, ganho: y.u, perda: 0 }] });
      __ag.PSI.dilemas++; const hesitaPsi = ci.resolucao === 'hesitou' && !__ag.dilemas.some((d) => d.agente === id && d.cap === cap - 1);
      if (hesitaPsi !== hesita) { if (hesita && !hesitaPsi) __ag.PSI.motivacaoVenceu++; if (__ag.pesoPsique || __ag.conflitoNaGeracao) hesita = hesitaPsi; }
      if (hesita) __ag.PSI.hesitacoes++; const psY = __ag.psiqueDe(id); const sacrificou = hesita ? [] : Object.entries(__ag.opcaoPsique(y.o).valores).filter(([v, w]) => w > 0 && psY.ler('valores', v, cap) > 0).map(([v]) => v);
      if (sacrificou.length) { __ag.PSI.sacrificios++; for (const v of sacrificou) __ag.PSI.valoresSacrificados[v] = (__ag.PSI.valoresSacrificados[v] || 0) + 1; }
      const d = { cap, agente: id, quem: ag.nome, opcoes: [x.o.descricao, y.o.descricao], categorias: [x.o.categoria, y.o.categoria], utilidades: [x.u, y.u], escolha: hesita ? null : x.o.descricao, sacrificio: hesita ? null : y.o.descricao, hesitou: hesita, narrado: false, psique: { resolucao: ci.resolucao, motivacao, valoresSacrificados: sacrificou } };
      __ag.dilemas.push(d);
      if (hesita) return null; // a hesitação custa um capítulo: o agente não age
      if (y.o.origem === 'meta') y.o.adiada = (y.o.adiada || 0) + 1;
      if (y.o.necessidade === 'fisica') __ag.aprender(id, 'sacrificio', `deixou de lado ${y.o.descricao} para ${x.o.descricao}`, cap);
      d.objetivoEscolhido = x.o.id;
    }
    return x.o;
  };

  // ───────── agir (um passo do plano) ─────────
  __ag.passo = function passo(id, cap) {
    const ag = __ag.A[id];
    if (ag.ocupadoAte >= cap) return null;
    const desejos0 = __ag.candidatos(id).map((z) => [z.o.descricao, z.u]); // o que desejava antes de agir (para o registro)
    const o = __ag.escolher(id, cap); if (!o) { __ag.registrarCiclo(id, { cap, desejos: __ag.candidatos(id).slice(0, 3).map((z) => [z.o.descricao, z.u]), intencao: null, plano: null, acao: null, observacao: __ag.candidatos(id).length ? 'hesitou' : 'nada a desejar' }); return null; }
    let it = ag.intencao;
    const falhouAntes = !!it && it.objetivo === o.id && it.falhou != null && it.plano?.length > 0;
    if (falhouAntes && !__ag.planosDeMetas) { __ag.PLN.falhasQueInsistiram++; delete it.falhou; }
    if (!it || it.objetivo !== o.id || !it.plano?.length || !satisfaz(ag.estado, ACOES_AGENTE[it.plano[0]].pre) || (__ag.planosDeMetas && falhouAntes)) {
      const lim0 = Math.round((120 + 400 * (1 - ag.tracos.impulsividade) * (0.5 + ag.tracos.inteligencia)) * __ag.fatorPlanejamento); // impulsivo planeja menos fundo
      if (__ag.cacheGOAP.size > __ag.LIMITE_CACHE_GOAP) __ag.cacheGOAP.clear(); // v4.14 · BUG-031: cache de função pura (a chave tem estado, meta e custos) — limpar não muda o plano
      const gatilho = !it || it.objetivo !== o.id ? 'objetivo_mudou' : !it.plano?.length ? 'plano_concluido' : !satisfaz(ag.estado, ACOES_AGENTE[it.plano[0]].pre) ? 'plano_impossivel' : 'acao_fracassou';
      const planoAntes = it && it.objetivo === o.id ? [...(it.plano || [])] : null; if (gatilho === 'acao_fracassou') __ag.PLN.falhasQueReplanejaram++;
      const su = ag.suspensos?.[o.id]; const suspensoValido = su && su.plano.length && satisfaz(ag.estado, ACOES_AGENTE[su.plano[0]].pre);
      let r; let metodo = 'direto';
      if (__ag.planosDeMetas && suspensoValido) { r = { plano: [...su.plano], custo: su.custo }; metodo = 'retomado'; }
      else r = planejarGOAP(ag.estado, o.pred, ACOES_AGENTE, __ag.custoPara(id), { maxExpansoes: lim0, cache: __ag.cacheGOAP, cacheChave: __ag.assinatura(id) + ':' + lim0 });
      if (su && metodo !== 'retomado') { if (suspensoValido && r.plano && r.plano.join() === su.plano.join()) metodo = 'retomado'; else if (r.plano) metodo = 'replanejado ao retomar'; }
      // HTN: sem plano direto, o método alternativo decompõe o objetivo por partes (a primeira condição que falta que tem caminho)
      if (!r.plano && __ag.planosDeMetas) for (const [k, v] of Object.entries(o.pred)) { if (satisfaz(ag.estado, { [k]: v })) continue; const r2 = planejarGOAP(ag.estado, { [k]: v }, ACOES_AGENTE, __ag.custoPara(id), { maxExpansoes: lim0, cache: __ag.cacheGOAP, cacheChave: __ag.assinatura(id) + ':' + lim0 }); if (r2.plano) { r = r2; metodo = 'por partes: ' + k; break; } }
      if (su) { if (metodo === 'retomado') __ag.PLN.retomados++; else if (metodo === 'replanejado ao retomar') __ag.PLN.replanejadosAoRetomar++; delete ag.suspensos[o.id]; }
      if (!r.plano) __ag.PLN.semPlano++;
      __ag.registrarPlano(id, cap, { gatilho, metodo: r.plano ? metodo : 'sem plano', objetivo: o.descricao, antes: planoAntes, depois: r.plano ? [...r.plano] : null, mudou: planoAntes && planoAntes.length && r.plano ? planoAntes.join() !== r.plano.join() : null, suspensoDesde: su?.desde ?? null, motivo: gatilho === 'acao_fracassou' ? `${planoAntes?.[0] ?? 'o passo'} falhou` : gatilho === 'plano_impossivel' ? `${planoAntes?.[0]}: pré-condição deixou de valer` : gatilho === 'plano_concluido' ? 'o plano acabou sem cumprir o objetivo' : su ? `volta a ${o.descricao}, suspenso desde o capítulo ${su.desde} por ${su.por}` : 'objetivo novo' });
      if (!r.plano) { o.falhas++; __ag.trocarIntencao(id, null, 'sem plano possível para o objetivo', cap); __ag.registrarCiclo(id, { cap, desejos: __ag.candidatos(id).slice(0, 3).map((z) => [z.o.descricao, z.u]), intencao: o.descricao, plano: null, acao: null, observacao: 'sem plano' }); return null; }
      const replan = !!it && it.objetivo === o.id;
      it = __ag.trocarIntencao(id, { objetivo: o.id, descricao: o.descricao, plano: [...r.plano], custo: r.custo, desde: cap, replanejamentos: (replan ? (it.replanejamentos || 0) + 1 : 0) }, !ag.intencao ? 'nova intenção' : ag.intencao.objetivo === o.id ? 'replanejou' : !__ag.candidatos(id).some((z) => z.o.id === ag.intencao.objetivo) ? 'o objetivo anterior foi alcançado ou deixou de ser desejo' : 'objetivo novo vale claramente mais (compromisso vencido)', cap);
    }
    const nome = it.plano[0]; const a = ACOES_AGENTE[nome]; const planoAntes = [...it.plano];
    const p = __ag.probPara(id, nome, a); const ok = __ag.rnd() < p; const aco = __ag.acontecimentoDaAcao(id, cap, nome, ok); /* P18-I-03 */
    const e = (ag.estimativas[nome] ||= { s: 0, f: 0 }); ok ? e.s++ : e.f++;
    for (const tg of a.tags) __ag.praticar(id, tg, ok, cap, ok ? '' : nome, aco);
    if (ok) {
      ag.estado = aplicarEfe(ag.estado, a.efe); it.plano.shift();
      if (satisfaz(ag.estado, o.pred) || (o.necessidade && a.necessidade === o.necessidade)) __ag.MOT.satisfeitas += __ag.motiv(id).satisfazer(o.categoria, cap).length; /* P18-A-01: cumprir apaga as fontes que a categoria satisfaz */
      for (const [k, v] of Object.entries(a.efe)) if (v === true && DURA[k]) ag.marcas[k] = cap;
      if (a.necessidade) ag.necessidades[a.necessidade] = +lim(ag.necessidades[a.necessidade] - 0.45, 0, 1).toFixed(3);
      if (a.tags.includes('descanso')) ag.estado.descansado = false; // descansar resolve agora, não para sempre
      if (o.necessidade && a.necessidade === o.necessidade) { for (const k of Object.keys(o.pred)) if (typeof o.pred[k] === 'boolean') ag.estado[k] = false; it.plano = []; }
      ag.sequencia = ag.sequencia.acao === nome ? { acao: nome, n: ag.sequencia.n + 1 } : { acao: nome, n: 1 };
      if (ag.sequencia.n === 3 && !ag.habitos[nome]) { ag.habitos[nome] = cap; __ag.aprender(id, 'habito', `criou o hábito de ${nome.replace(/_/g, ' ')}`, cap); __ag.registrarAtributo(id, 'habitos', nome, null, cap, 'repetiu três vezes', cap, aco); }
      if (a.desonesta && ag.tracos.honestidade > 0.55) { // dissonância entre valor e ação: culpa ou racionalização
        __ag.aprender(id, 'dissonancia', `agiu contra o próprio valor (${nome.replace(/_/g, ' ')})`, cap); ag.dissonancias = (ag.dissonancias || 0) + 1;
        ag.necessidades.emocional = lim(ag.necessidades.emocional + 0.2, 0, 1); __ag.mudarTraco(id, 'honestidade', -0.02, 'racionalizou um engano', cap, aco);
      }
      if (o.origem === 'meta' && satisfaz(ag.estado, o.pred)) { o.vezes = (o.vezes || 0) + 1; __ag.aprender(id, 'objetivo', `chegou ao que queria: ${o.descricao}`, cap); if (o.vezes === 1) __ag.mudarTraco(id, 'orgulho', 0.02, 'conseguiu o que queria', cap, aco); for (const k of RENOVA) if (k in o.pred) ag.estado[k] = 0; }
    } else {
      o.falhas++; if (it) it.falhou = cap; /* P18-D-04: a falha dispara replanejamento no próximo passo (com planosDeMetas) */
      if (a.risco >= 0.3 && !ag.traumas.some((x) => x.tag === a.tags[0] && !x.superado)) { ag.traumas.push({ tag: a.tags[0], desde: cap, acao: nome }); __ag.aprender(id, 'trauma', `ficou marcado por falhar em ${nome.replace(/_/g, ' ')}`, cap); __ag.registrarAtributo(id, 'medos', a.tags[0], null, 'trauma', `ficou marcado por falhar em ${nome.replace(/_/g, ' ')}`, cap, aco); __ag.mudarTraco(id, 'prudencia', 0.03, 'falhou num risco alto', cap, aco); }
      const d = __ag.dilemas.find((x) => x.agente === id && x.objetivoEscolhido === o.id && !x.arrependido);
      if (d) { d.arrependido = cap; __ag.aprender(id, 'arrependimento', `arrependeu-se de ter escolhido ${o.descricao} em vez de ${d.sacrificio}`, cap); }
      const limite = 2 + Math.round(ag.tracos.disciplina * 3 + ag.tracos.paciencia * 2);
      if (o.origem === 'meta' && o.falhas >= limite) { o.estado = 'abandonado'; o.encerradoEm = cap; __ag.trocarIntencao(id, null, `desistiu depois de ${o.falhas} falhas (limite ${limite}, pela disciplina e paciência)`, cap); __ag.aprender(id, 'abandono', `desistiu de ${o.descricao} depois de ${o.falhas} falhas`, cap); __ag.mudarTraco(id, 'adaptabilidade', 0.03, 'desistiu e mudou de rumo', cap, aco); }
    }
    if (a.dur > 1) ag.ocupadoAte = cap + a.dur - 1;
    /* até a ação sem motivo aparente tem fonte e gatilho; o hábito só explica a ação que está sendo repetida */
    let fa = o.fonteForcada && __ag.motiv(id).ler(o.fonteForcada) ? { ...__ag.motiv(id).ler(o.fonteForcada), gatilho: __ag.motiv(id).ler(o.fonteForcada).gatilho } : __ag.motiv(id).fonteDe(o.categoria, { meta: o.origem === 'meta' }); /* P18-F-03: quem foi coagido age com a coerção */ if (!o.fonteForcada && fa.fonte === 'habito' && !(ag.sequencia.acao === nome && ag.sequencia.n >= 2)) fa = __ag.motiv(id).fonteDe(o.categoria, { meta: o.origem === 'meta', excluir: ['habito'] });
    /* P18-A-03: a ação que já virou hábito e está sendo repetida tem o hábito como fonte explícita (ou a compulsão, se passou da conta), seja qual for a categoria */
    if (!o.fonteForcada && ag.habitos[nome] != null && ag.sequencia.acao === nome && ag.sequencia.n >= 3) { const h = __ag.motiv(id).ler('habito'); if (h && h.intensidade >= 0.25) fa = h; }
    const reg = { cap, agente: id, quem: ag.nome, acao: nome, objetivo: o.descricao, sucesso: ok, prob: +p.toFixed(2), lod: ag.lod, fonte: fa.fonte, gatilho: fa.gatilho }; o.passos = (o.passos || 0) + 1; o.investidoDesde ??= cap; /* P18-C-02: o que já investiu (custo de abandono) */
    const ct = __ag.contraTraco(id, a, nome, fa, cap); if (ct) reg.contraTraco = ct;
    reg.porque = __ag.porqueDe(id, nome, o, fa); /* P18-B-01: cadeia de motivos até a raiz */
    __ag.registrarCiclo(id, { cap, desejos: desejos0.filter((d, i) => i < 3 || d[0] === o.descricao), intencao: o.descricao, plano: planoAntes, acao: nome, observacao: ok ? 'sucesso' : 'falha', esperado: +p.toFixed(2) });
    __ag.acoesLog.push(reg);
    if (ok && a.visivel) ag.foraDeCena.push(reg);
    if (ok && a.contraG) {
      const conclui = cap + a.dur - 1;
      (a.dur > 1 ? __ag.agenda : __ag.filaG).push({ ...reg, tipo: a.contraG, chega: conclui, quemSabe: [id] });
      if (__ag.nucleo) __ag.nucleo.emitir('agir_fora_de_cena', { agente: id, paciente: 'G' }, { intencao: `${nome} · ${o.descricao}`, fonte: 'agentes' });
      (__ag.tom[id].naoSabe.G ||= new Set()).add('interferencia:' + id); // age crendo que o protagonista não sabe
    } else if (ok && __ag.nucleo && ag.lod === 'detalhado') __ag.nucleo.emitir('agir_fora_de_cena', { agente: id }, { intencao: `${nome} · ${o.descricao}`, fonte: 'agentes' });
    if (ok && nome === 'subornar') { const alvo = ['X', 'A', 'A2'].find((x) => x !== id && __ag.A[x] && __ag.P[x].vivo !== false); if (alvo) { __ag.mudarRelacao(alvo, id, 'divida', 2, 'aceitou um suborno', cap); __ag.mudarRelacao(alvo, id, 'obrigacao', 1, 'aceitou um suborno', cap); } }
    if (ok && nome === 'negociar') { const alvo = ['X', 'A'].find((x) => x !== id && __ag.A[x]); if (alvo) __ag.mudarRelacao(id, alvo, 'interesse', 1, 'negociou', cap); }
    return reg;
  };

  /**
   * Simulação fora de cena (seção 26), uma vez por capítulo, antes de o capítulo ser escrito.
   * relevantes: quem o plano do capítulo traz (detalhado). Os outros andam resumidos (a cada 2 capítulos) ou
   * agregados (só necessidades) e, quando voltam a importar, recuperam os passos pendentes de uma vez (reativação).
   */
  __ag.simular = function simular(cap, { relevantes = [] } = {}) {
    __ag.perceber(cap); __ag.fofocar(cap); if (__ag.evolucaoRelacional) __ag.conviver(cap);
    __ag.nucleo?.definirInstante({ cap, cena: -1 }); // o que acontece fora de cena fica no começo do capítulo, antes da primeira cena
    for (const ag of Object.values(__ag.A)) {
      if (__ag.P[ag.id].vivo === false) { ag.lod = 'inativo'; continue; }
      const rel0 = relevantes.includes(ag.id) || cap - ag.ultimoContato <= 2;
      const antes = ag.lod;
      // opositor (antagonista, ou com objetivo violento ou político ativo) age mesmo longe do protagonista: nunca cai para agregado
      const opositor = ag.papel === 'antagonista' || ag.objetivos.some((o) => o.estado === 'ativo' && ['violencia', 'politica'].includes(o.categoria));
      ag.lod = rel0 ? 'detalhado' : !opositor && cap - ag.ultimoContato > 5 ? 'agregado' : 'resumido';
      __ag.atualizarNecessidades(ag.id, cap);
      __ag.atualizarFontes(ag.id, cap);
      for (const [k, c0] of Object.entries(ag.marcas)) if (cap - c0 >= DURA[k]) { ag.estado[k] = false; delete ag.marcas[k]; }
      if (cap % 4 === 0 && ag.estado.G_simpatiza > 0) ag.estado.G_simpatiza--; // a simpatia conquistada esfria sem contato
      if (!ag.simula) continue;
      if (ag.lod === 'agregado') { ag.pendentesAgregados++; continue; }
      if (ag.lod === 'resumido' && cap % 2) { ag.pendentesAgregados++; continue; }
      if (antes === 'agregado' && ag.pendentesAgregados) { const n = Math.min(3, ag.pendentesAgregados); for (let i = 0; i < n; i++) __ag.passo(ag.id, cap); __ag.aprender(ag.id, 'reativacao', `voltou à cena; ${n} passo(s) fora de cena recuperados`, cap); ag.pendentesAgregados = 0; }
      __ag.passo(ag.id, cap); ag.ultimoTick = cap;
    }
    for (const x of __ag.agenda.filter((y) => y.chega <= cap)) { __ag.agenda.splice(__ag.agenda.indexOf(x), 1); __ag.filaG.push(x); }
  };

  /** A ação de um opositor contra o protagonista que pode virar texto neste capítulo (a mais antiga, uma por vez). */
  __ag.interferenciaPara = function interferenciaPara(cap) {
    const i = __ag.filaG.findIndex((x) => x.chega <= cap && __ag.P[x.agente]?.vivo !== false); if (i < 0) return null;
    const x = __ag.filaG.splice(i, 1)[0];
    return { ...x, confirmar: fabricar(__ag.FABRICAS, 'agConfirmarInterferencia', x, cap) }; // v4.3: função nomeada (pode voltar à fila e entrar no checkpoint)
  };
  /** Devolve à fila uma interferência que não chegou ao texto neste capítulo (volta para a frente da fila). */
  __ag.devolver = function devolver(x) { if (x && !x.narradoEm) __ag.filaG.unshift(x); };
  /** Uma frase sobre o que o aliado fez fora de cena ou sobre um dilema dele, quando ele aparece (uma vez cada). */
  __ag.noticiaDe = function noticiaDe(id, cap) {
    const ag = __ag.A[id]; if (!ag || id === 'G') return null;
    const d = __ag.dilemas.find((x) => x.agente === id && !x.narrado && cap - x.cap <= 3);
    if (d) return { texto: d.hesitou ? `${ag.nome} parecia ${__ag.P[id].genero === 'f' ? 'dividida' : 'dividido'} entre ${d.opcoes[0]} e ${d.opcoes[1]}, sem decidir nenhum dos dois.` : `${ag.nome} tinha escolhido ${d.escolha}, e dava para ver o que isso custara: ${d.sacrificio} ficou para depois.`, tipo: 'dilema', confirmar: () => { d.narrado = cap; } };
    const f = ag.foraDeCena.filter((x) => !ag.narrados.has(x) && cap - x.cap <= 2 && FORA_DE_CENA[x.acao]).at(-1);
    if (f) return { texto: FORA_DE_CENA[f.acao](ag.nome, __ag.P[id].genero === 'f'), tipo: 'fora de cena', confirmar: fabricar(__ag.FABRICAS, 'agNarrado', id, f) };
    return null;
  };
  /** Diálogo (seção 20): como este personagem tende a lidar com uma pergunta do outro. */
  __ag.tendenciaResposta = function tendenciaResposta(id, de) {
    const t = __ag.A[id]?.tracos; if (!t) return 'responder';
    const r = __ag.R[id]?.[de] || {};
    // P18-D-01: passa pelo deliberador único. A regra de antes vira a pressão (base) de cada opção; os critérios explicam
    const recusa = t.sociabilidade < 0.35 || (t.orgulho > 0.65 && (r.confianca || 0) < 0) || (r.hostilidade || 0) > 3;
    const d = deliberar(__ag.paraCriterios(id), __ag.OPCOES_RESPOSTA(de, __ag.nomeDe(de)), { base: [0.5, recusa ? 1 : 0, t.honestidade < 0.3 ? 0.9 : 0], pesoCriterios: 0 });
    __ag.registrarDeliberacao('dialogo', id, null, d); return d.escolha;
  };
  __ag.registrarDeliberacao = function registrarDeliberacao(origem, id, cap, d, extra = {}) {
    __ag.DELIB.n++; __ag.DELIB.porOrigem[origem] = (__ag.DELIB.porOrigem[origem] || 0) + 1; if (d.dilema) __ag.DELIB.dilemas++; if (d.ranking[0]?.fonte) __ag.DELIB.comFonte++;
    if (origem !== 'dialogo' || __ag.DELIB.porOrigem.dialogo <= 3 || d.dilema) { __ag.DELIB.ultimas.push({ origem, cap, quem: __ag.A[id]?.nome ?? id, escolha: d.escolha, explicacao: d.explicacao, sacrificio: d.sacrificio && d.sacrificio.descricao + ' (' + d.sacrificio.perdeu + ')', dilema: !!d.dilema, frase: lerDeliberacao({ ...d, quem: __ag.A[id]?.nome }), ...extra }); if (__ag.DELIB.ultimas.length > 15) __ag.DELIB.ultimas.shift(); }
    return d;
  };
  __ag.decidirArco = function decidirArco(id, cap, cand, { peso = 0.6 } = {}) {
    const ag = __ag.A[id]; if (!ag || !cand.length) return cand[0]?.[0] ?? null;
    const t = ag.tracos; const nec = ag.necessidades;
    const util = cand.map(([tipo, u], i) => {
      const [cat, , traco] = __ag.ARCO_AGENTE[tipo] || ['social', () => ({}), 'adaptabilidade'];
      let v = u + peso * ((t[traco] ?? 0.5) - 0.5) * 2; // o traço que o arco pede, centrado em 0,5
      if (cat === 'violencia') v -= peso * Math.max(0, (nec.fisica ?? 0) - 0.55) * 2; // cansado/ferido evita a luta
      if (cat === 'social') v += peso * Math.max(0, (nec.social ?? 0) - 0.55) * 2;
      return { tipo, cat, u, v: +v.toFixed(3), ordem: i };
    });
    // P18-D-01: a ordem das opções vem do deliberador único: base = a utilidade de antes (pressão do enredo + traço +
    // necessidade); critérios com peso deliberadorCriterios (0 por padrão: só explicam). O GOAP confere o caminho depois.
    const d = deliberar(__ag.paraCriterios(id), util.map((c) => opcaoDoObjetivo({ categoria: c.cat, descricao: 'arco de ' + c.tipo })), { base: util.map((c) => c.v), pesoCriterios: __ag.deliberadorCriterios, fontes: __ag.fontesParaDeliberar(id), empate: 0.12 });
    const ordemD = d.ranking.map((r) => util[r.indice]); if (ordemD[0] !== [...util].sort((a, b) => b.v - a.v || a.ordem - b.ordem)[0]) __ag.DELIB.mudadasPelosCriterios++;
    util.splice(0, util.length, ...ordemD);
    let escolha = null;
    for (const c of util) { // o arco precisa ter caminho com as ações do protagonista
      const pred = (__ag.ARCO_AGENTE[c.tipo]?.[1] || (() => ({})))(ag.estado);
      const r = planejarGOAP(ag.estado, pred, ACOES_AGENTE, __ag.custoPara(id), { maxExpansoes: 200, cache: __ag.cacheGOAP, cacheChave: __ag.assinatura(id) + ':arco:' + c.tipo });
      if (r.plano) { escolha = { ...c, plano: r.plano }; break; }
    }
    escolha ||= util[0];
    const [x, y] = util; let dilema = null;
    let y2 = y; if (__ag.janelaDilema && !(y && x.v - y.v < 0.12 && opostos(x.cat, y.cat))) y2 = util.slice(1, 4).find((c) => opostos(x.cat, c.cat) && x.v - c.v < __ag.janelaDilema * Math.abs(x.v)) || y; /* MN-G09: na crise a janela de empate se amplia */
    if (y2 && x.v - y2.v < (__ag.janelaDilema ? Math.max(0.12, __ag.janelaDilema * Math.abs(x.v)) : 0.12) && opostos(x.cat, y2.cat)) { const y = y2; dilema = { ...(y2 !== y || x.v - y2.v >= 0.12 ? { forcado: 'crise' } : {}), cap, agente: id, quem: ag.nome, opcoes: [x.tipo, y.tipo], categorias: [x.cat, y.cat], utilidades: [x.v, y.v], escolha: escolha.tipo, sacrificio: escolha.tipo === x.tipo ? y.tipo : x.tipo, hesitou: false, narrado: true, protagonista: true }; __ag.dilemas.push(dilema); }
    __ag.NDG.n++; if (escolha.tipo !== cand[0][0]) __ag.NDG.mudou++; if (dilema) __ag.NDG.dilemas++; __ag.decisoesG.push({ cap, escolha: escolha.tipo, urgente: cand[0][0], mudou: escolha.tipo !== cand[0][0], opcoes: util.slice(0, 4).map((c) => [c.tipo, c.v]), plano: escolha.plano || null, dilema: !!dilema });
    if (__ag.decisoesG.length > 20) __ag.decisoesG.shift();
    __ag.registrarDeliberacao('arco', id, cap, escolha.tipo === util[0].tipo ? d : { ...d, escolha: 'arco de ' + escolha.tipo, explicacao: d.explicacao + '; o primeiro não tinha caminho' }, { opcoes: d.ranking.slice(0, 4).map((r) => [r.descricao, r.pontos]) });
    __ag.trocarIntencao(id, { objetivo: 'arco:' + escolha.tipo, descricao: 'arco de ' + escolha.tipo, plano: [...(escolha.plano || [])], custo: 0, desde: cap, replanejamentos: 0 }, 'capítulo novo: o arco foi escolhido de novo', cap);
    __ag.registrarCiclo(id, { cap, desejos: util.slice(0, 3).map((c) => [c.tipo, c.v]), intencao: 'arco de ' + escolha.tipo, plano: escolha.plano || null, acao: 'arco:' + escolha.tipo, observacao: 'pressão do enredo: ' + cand[0][0] + (dilema ? ' · dilema' : '') });
    return escolha.tipo;
  };

  /** v4.23 · BUG-023: a cena que o protagonista vai viver passa pelo mesmo deliberador: o objetivo da cena vira intenção
   * dele, com plano GOAP pelas ações dele (o registro diz quando não há caminho). Não muda a cena: só uma opção chega aqui. */
  __ag.deliberarCena = function deliberarCena(id, cap, tipo, descricao) {
    const ag = __ag.A[id]; if (!ag) return null; const pred = (__ag.ARCO_AGENTE[tipo]?.[1] || (() => ({ convivio: true })))(ag.estado);
    const r = planejarGOAP(ag.estado, pred, ACOES_AGENTE, __ag.custoPara(id), { maxExpansoes: 200, cache: __ag.cacheGOAP, cacheChave: __ag.assinatura(id) + ':cena:' + tipo });
    __ag.NDG.n++; __ag.NDG.cenas++; if (!r.plano) __ag.NDG.cenasSemCaminho++;
    const cat = __ag.ARCO_AGENTE[tipo]?.[0] || 'social'; __ag.registrarDeliberacao('cena', id, cap, deliberar(__ag.paraCriterios(id), [opcaoDoObjetivo({ categoria: cat, descricao: descricao || tipo }, { caminho: !!r.plano })], { fontes: __ag.fontesParaDeliberar(id), pesoCriterios: __ag.deliberadorCriterios }));
    __ag.trocarIntencao(id, { objetivo: 'cena:' + tipo, descricao: descricao || tipo, plano: [...(r.plano || [])], custo: r.custo ?? 0, desde: cap, replanejamentos: 0 }, 'a cena pediu um objetivo imediato', cap);
    __ag.registrarCiclo(id, { cap, desejos: [[descricao || tipo, 1]], intencao: descricao || tipo, plano: r.plano || null, acao: 'cena:' + tipo, observacao: r.plano ? 'em curso' : 'sem caminho' });
    return ag.intencao;
  };

  __ag.exportar = function exportar() {
    const ag = Object.values(__ag.A).map((x) => ({
      id: x.id, nome: x.nome, papel: x.papel, lod: x.lod, tracos: x.tracos,
      tracosMudados: Object.fromEntries(TRACOS.filter((k) => x.tracos[k] !== x.tracosBase[k]).map((k) => [k, [x.tracosBase[k], x.tracos[k]]])),
      ultimosCiclosBDI: (x.bdi || []).map((c) => ({ ...c })), trocasDeIntencao: (x.trocasDeIntencao || []).map((c) => ({ ...c })),
      necessidades: x.necessidades, estado: x.estado, intencao: x.intencao && { objetivo: x.intencao.descricao, plano: x.intencao.plano, custo: x.intencao.custo, desde: x.intencao.desde, replanejamentos: x.intencao.replanejamentos },
      objetivos: x.objetivos.map((o) => ({ descricao: o.descricao, estado: o.estado, falhas: o.falhas, encerradoEm: o.encerradoEm || null })),
      crencas: [...x.crencas].slice(-12).map(([f, c]) => ({ fato: f, ...c })), habilidades: x.habilidades, habitos: Object.keys(x.habitos), traumas: x.traumas, evolucao: x.evolucao.slice(-10),
      relacoes: Object.fromEntries(Object.entries(__ag.R[x.id] || {}).map(([b, r]) => [__ag.nomeDe(b), Object.fromEntries(Object.entries(r).filter(([, v]) => v))])),
      creQueSabem: Object.fromEntries(Object.entries(__ag.tom[x.id].sabe).map(([b, s]) => [__ag.nomeDe(b), [...s].slice(0, 8)])),
      creQueNaoSabem: Object.fromEntries(Object.entries(__ag.tom[x.id].naoSabe).map(([b, s]) => [__ag.nomeDe(b), [...s]])),
    }));
    const porTipo = (l, k) => l.reduce((m, x) => ((m[x[k]] = (m[x[k]] || 0) + 1), m), {});
    const soma = (a, b) => { const o = { ...a }; for (const [k, v] of Object.entries(b)) o[k] = (o[k] || 0) + v; return o; };
    return {
      agentes: ag, acoes: __ag.AF0.acoes + __ag.acoesLog.length, acoesPorTipo: soma(__ag.AF0.acoesPorTipo, porTipo(__ag.acoesLog, 'acao')), sucessoAcoes: +((__ag.AF0.sucesso + __ag.acoesLog.filter((x) => x.sucesso).length) / Math.max(1, __ag.AF0.acoes + __ag.acoesLog.length)).toFixed(2),
      bdi: { ciclos: __ag.BDI.ciclos, trocasDeIntencao: __ag.BDI.trocas, trocasPorRazao: { ...__ag.BDI.porRazao } },
      decisoesDoProtagonista: __ag.NDG.n, decisoesDeCena: __ag.NDG.cenas, cenasSemCaminho: __ag.NDG.cenasSemCaminho, decisoesQueMudaramOArco: __ag.NDG.mudou, dilemasDoProtagonista: __ag.NDG.dilemas, ultimasDecisoesDoProtagonista: __ag.decisoesG.slice(-10),
      porNivel: soma(__ag.AF0.porNivel, porTipo(__ag.acoesLog, 'lod')), ultimasAcoes: __ag.acoesLog.slice(-20), dilemas: __ag.dilemas.slice(-15), nDilemas: __ag.dilemas.length,
      aprendizados: __ag.aprendizados.slice(-30), aprendizadosPorTipo: soma(__ag.AF0.aprendizadosPorTipo, porTipo(__ag.aprendizados, 'tipo')), mudancasDeRelacao: __ag.AF0.mudancas + __ag.historicoRel.length, mudancasSemCausa: __ag.REP.semCausa, // v4.87 · P05-F-01
      reputacoes: Object.fromEntries(__ag.ids.filter((b) => __ag.fama[b] || __ag.ids.some((a) => __ag.R[a]?.[b]?.reputacao)).map((b) => { const vs = __ag.ids.filter((a) => a !== b && __ag.R[a]?.[b]?.reputacao).map((a) => [__ag.nomeDe(a), __ag.R[a][b].reputacao]); const media = vs.length ? +(vs.reduce((x, [, v]) => x + v, 0) / (__ag.ids.length - 1)).toFixed(2) : 0; const real = __ag.fama[b]?.soma || 0;
        return [__ag.nomeDe(b), { real, percebidaMedia: media, divergencia: +(media - real).toFixed(2), atos: __ag.fama[b]?.atos || 0, ultimosAtos: [...(__ag.fama[b]?.ultimos || [])], porQuem: Object.fromEntries(vs.sort((x, y) => Math.abs(y[1]) - Math.abs(x[1])).slice(0, 6)) }]; })),
      reavaliacoes: { total: __ag.REAV.n, trocas: __ag.REAV.trocas, mantidas: __ag.REAV.mantidas, retidasPeloCusto: __ag.REAV.retidasPeloCusto, custoNaDecisao: __ag.custoDeAbandonoLigado, porMotivo: { ...__ag.REAV.porMotivo }, ultimas: __ag.REAV.ultimas.slice(-10) }, /* P18-C-02 */
      cadeiasDeMotivos: { verificadas: __ag.PQ.verificadas, semCadeia: __ag.PQ.invalidas, ciclos: __ag.PQ.ciclos, profundidadeMedia: __ag.PQ.verificadas ? +(__ag.PQ.profundidade / __ag.PQ.verificadas).toFixed(2) : 0, porRaiz: { ...__ag.PQ.porRaiz }, porNivel: { ...__ag.PQ.porNivel }, agentesComSer: Object.keys(__ag.PQ.agentesComSer).sort(), perfisGerados: __ag.ids.filter((i) => __ag.perfis[i]?.gerado).map(__ag.nomeDe), exemplos: __ag.PQ.exemplos.slice(-5), erros: __ag.PQ.erros.slice() }, /* P18-B-01 */
      fontesMotivacionais: { catalogo: Object.keys(__ag.fontes), atribuicoes: __ag.MOT.atribuicoes, semMotivoMaior: __ag.MOT.semMotivoMaior, satisfeitas: __ag.MOT.satisfeitas, porFonte: { ...__ag.MOT.porFonte }, ativacoes: __ag.ids.reduce((s0, i) => s0 + (__ag.A[i].motivacao?.n || 0), 0), contraTraco: { aceitas: __ag.CT.aceitas, foraDoPersonagem: __ag.CT.fora, explicadasPor: { ...__ag.CT.porFonte }, ultimas: __ag.CT.ultimas.slice(-10) }, /* P18-A-03 */ ativasPorAgente: Object.fromEntries(__ag.ids.filter((i) => __ag.A[i].motivacao && Object.keys(__ag.A[i].motivacao.at).length).map((i) => [__ag.nomeDe(i), __ag.motiv(i).ativas(3)])) }, /* P18-A-01 */
      persuasao: { tentativas: __ag.PERS.tentativas, sucessos: __ag.PERS.sucessos, porTipo: JSON.parse(JSON.stringify(__ag.PERS.porTipo)), ultimas: __ag.PERS.ultimas.slice(-10) }, /* P18-F-03 */
      planos: { metasConcorrentes: __ag.planosDeMetas, total: __ag.PLN.planos, porGatilho: { ...__ag.PLN.porGatilho }, porMetodo: { ...__ag.PLN.porMetodo }, suspensos: __ag.PLN.suspensos, retomados: __ag.PLN.retomados, replanejadosAoRetomar: __ag.PLN.replanejadosAoRetomar, falhasQueReplanejaram: __ag.PLN.falhasQueReplanejaram, falhasQueMudaramOPlano: __ag.PLN.falhasQueMudaramOPlano, falhasQueInsistiram: __ag.PLN.falhasQueInsistiram, semPlano: __ag.PLN.semPlano, ultimos: __ag.PLN.ultimos.slice(-12) }, /* P18-D-04 */
      deveres: { porAgente: Object.fromEntries(__ag.ids.map((i) => [__ag.nomeDe(i), deveresDe(__ag.paraCriterios(i))]).filter(([, d]) => d.length)), barradas: __ag.DEV.barradas, todasFeriam: __ag.DEV.todasFeriam, porDever: { ...__ag.DEV.porDever }, ultimas: __ag.DEV.ultimas.slice(-10), empatesDeCriterios: __ag.DEV.empatesDeCriterios, dilemasDeCriterios: __ag.DEV.dilemasDeCriterios.slice(-10) }, /* P18-D-03 */
      psicologia: { peso: __ag.pesoPsique, conflitoNaGeracao: __ag.conflitoNaGeracao, avaliacoes: __ag.PSI.avaliacoes, mudouEscolha: __ag.PSI.mudouEscolha, dilemas: __ag.PSI.dilemas, hesitacoes: __ag.PSI.hesitacoes, motivacaoVenceuHesitacao: __ag.PSI.motivacaoVenceu, sacrificios: __ag.PSI.sacrificios, valoresSacrificados: { ...__ag.PSI.valoresSacrificados }, ultimas: __ag.PSI.ultimas.slice(-10) }, /* P18-D-02 */
      deliberacao: { total: __ag.DELIB.n, porOrigem: { ...__ag.DELIB.porOrigem }, dilemas: __ag.DELIB.dilemas, comFonte: __ag.DELIB.comFonte, mudadasPelosCriterios: __ag.DELIB.mudadasPelosCriterios, pesoCriterios: __ag.deliberadorCriterios, ultimas: __ag.DELIB.ultimas.slice(-10) }, /* P18-D-01 */
      criteriosDeAvaliacao: { avaliacoes: __ag.AVAL.n, divergentes: __ag.AVAL.divergentes, criterioDecisivo: { ...__ag.AVAL.decisivo }, ultimas: __ag.AVAL.ultimas.slice(-12), criterios: Object.keys(__ag.criterios) }, /* P18-A-02 */
      atributos: { mudancas: __ag.RATR.n, porFamilia: { ...__ag.RATR.porFamilia }, semAcontecimento: __ag.RATR.ultimas.filter((x) => !x.acontecimento).length, recusadas: __ag.RATR.recusadas, ultimas: __ag.RATR.ultimas.map((x) => ({ ...x })) }, /* P18-I-03 */
      boatos: __ag.REP.boatos, atosPublicos: __ag.REP.atos, evolucao: { ...__ag.EVO, limiteGradual: __ag.LIMITE_GRADUAL, ultimosTransformadores: __ag.transformadosLog.slice(-10) }, /* v4.89 · P05-F-03 */
      percepcao: { ocultasPorCausa: Object.fromEntries(Object.entries(__ag.PERC.ocultas).sort((a, b) => b[1] - a[1]).slice(0, 12)), mudancas: __ag.PERC.mudancas, enganos: __ag.PERC.enganos, correcoes: __ag.PERC.correcoes, divergencias: __ag.divergencias().slice(0, 15), totalDivergencias: __ag.divergencias().length, ultimas: __ag.historicoPerc.slice(-15) }, /* v4.88 · P05-F-02 */ ultimasRelacoes: __ag.historicoRel.slice(-15),
      contraProtagonista: { emFila: __ag.filaG.length, agendadas: __ag.agenda.length }, crencasFalsasDe2aOrdem: __ag.ToM.falsas().slice(0, 12), suspeitas: Object.entries(__ag.tom).flatMap(([a, m]) => m.suspeita.map((s) => ({ quem: __ag.nomeDe(a), suspeita: `${__ag.nomeDe(s.de)} engana ${__ag.nomeDe(s.engana)}`, cap: s.cap }))).slice(0, 12),
    };
  };
}
