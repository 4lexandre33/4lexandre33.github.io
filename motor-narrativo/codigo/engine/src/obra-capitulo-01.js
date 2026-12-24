/**
 * Motor narrativo — v5.47 · P15-A-01: obra-capitulo-01 — parte de gerarObra (obra.js), movida para um módulo próprio.
 * Responsabilidade: v4.56: entre capítulos não há frase candidata nem cena: o diário do mundo fecha, e as decisões; v5.2 · P12-A-01 (seção 104): a primeira conversa genérica do plano vira a cena de uma situação composta d; Fase 4: o mundo anda antes do capítulo; quem o plano do capítulo traz é simulado em detalhe.
 * Contrato: recebe o contexto da obra (__ob) e o do capítulo (__cap) e só lê e escreve os campos
 * listados em CONTRATO. Gerado por codemod; o comportamento é o mesmo de antes (texto idêntico pelos hashes).
 */
import { comporSituacao, gerador } from './obra-base.js';
export const CONTRATO = Object.freeze({"responsabilidade":"v4.56: entre capítulos não há frase candidata nem cena: o diário do mundo fecha, e as decisões; v5.2 · P12-A-01 (seção 104): a primeira conversa genérica do plano vira a cena de uma situação composta d; Fase 4: o mundo anda antes do capítulo; quem o plano do capítulo traz é simulado em detalhe","modulo":"obra-capitulo-01","funcoes":["capitulo1","capitulo2"],"obra":["AG","ARM","C0","CAS","CKA","CTRL","DEC","DEC_CENA","DIARIO","E","EXP","EXPR","LIM","MEMP","MW","NI","NUC","OBS","ORC","P","SATURACAO","SIT","THM","U","alvoPalavras","chamadasDec","checkpoint","dentroDeTentativa","gravarArm","opcoes","pad","planejar","ressemear"],"capitulo":["c","garantirMisterio","idxEvCap","marcar","pc","tFase"]});
export const CAMADA = 'planejamento'; // MN-A06

export function capitulo1(__ob, __cap) {
    // v4.56: entre capítulos não há frase candidata nem cena: o diário do mundo fecha, e as decisões do capítulo (plano,
    // agentes, começo do enredo) contam do zero, com os fluxos recomeçados — igual numa obra contínua e numa retomada
    { const jn = __ob.EXPR.janelaSaturacao ?? 10; for (const [k, l] of __ob.SATURACAO) if (__cap.c + 1 - l[l.length - 1] >= jn) __ob.SATURACAO.delete(k); } // v4.62: a memória de saturação esquece o que saiu da janela
    if (__ob.DEC) { __ob.MW.confirmarCandidato?.(); if (!__ob.dentroDeTentativa) __ob.DIARIO.length = 0; __ob.DEC_CENA = -1; __ob.chamadasDec.clear(); __ob.MW.definirDecisao(true, null); __ob.ressemear(__cap.c + 1); }
    if (__ob.CTRL?.checkpoint && __cap.c > __ob.C0) { __ob.CTRL.checkpoint = false; const ck = __ob.checkpoint(__cap.c); __ob.OBS.checkpoints = (__ob.OBS.checkpoints || 0) + 1; __ob.opcoes.aoCheckpoint?.(ck); }
    else if (__ob.CKA && (__cap.c > __ob.C0 || __ob.opcoes._ecoCheckpoint) && __cap.c % __ob.CKA === 0) { const ck = __ob.checkpoint(__cap.c); __ob.OBS.checkpoints = (__ob.OBS.checkpoints || 0) + 1; __ob.opcoes.aoCheckpoint?.(ck); if (__ob.ARM) __ob.gravarArm('checkpoints', __ob.pad(__cap.c), ck); }
}

export function capitulo2(__ob, __cap) { // parada a pedido, depois do checkpoint: o gerador termina sem montar a obra; v4.66 · P02-E-01: quem salva espera as escritas do armazenamento (controle.persistido) antes de guardar o salvo paginado
    __ob.OBS.t0Cap = Date.now(); __ob.OBS.cap = __cap.c + 1; __ob.OBS.rejCap = { n: 0, porMotivo: {}, amostra: [] }; __cap.idxEvCap = __ob.NUC.totalEventos(); __cap.tFase = __ob.OBS.t0Cap; __cap.marcar = (f) => { const n = Date.now(); __ob.OBS.fases[f] += n - __cap.tFase; __cap.tFase = n; };
    __cap.pc = __ob.planejar(__cap.c);
    __ob.MEMP?.definirTrabalho({ cap: __cap.c + 1 }); // v4.85 · P07-F-01: o relógio da memória do narrador
    // v6 · BUG-017: cada cena tem um custo mínimo de texto; com meta curta, o capítulo fica com menos cenas (a central e as primeiras)
    if (__ob.alvoPalavras / __cap.pc.cenas.length < 260 && __cap.pc.cenas.length > 3) { const k = Math.max(3, Math.floor(__ob.alvoPalavras / 260)); const ci = __cap.pc.cenas.indexOf(__cap.pc.central); const manter = new Set(__cap.pc.cenas.map((_, i) => i).filter((i) => i < k - (ci >= k ? 1 : 0)).concat(ci >= 0 ? [ci] : [])); __cap.pc.cenas = __cap.pc.cenas.filter((_, i) => manter.has(i)); }
    // v5.2 · P12-A-01 (seção 104): a primeira conversa genérica do plano vira a cena de uma situação composta do estado
    // da obra (padrão desde o A/B; semCenasPorSituacao volta ao plano antigo). A decisão entra no plano, antes de qualquer evento.
    if (!__ob.EXP.semCenasPorSituacao && !__ob.NI.demandas.some((x) => x.outro && !x.usada && x.ate >= __cap.c + 1)) {
      const iS = __cap.pc.cenas.findIndex((t, i) => t === 'conversa' && (i > 0 || __cap.pc.cenas.length < 3) && t !== __cap.pc.central); /* a pausa fica: é o respiro do capítulo (e onde cabem a reflexão e o paralelo) */
      if (iS >= 0) { const sc = comporSituacao({ P: __ob.P, U: __ob.U, protagonista: { id: 'G', nome: __ob.P.G.nome, ferido: !!__ob.P.G.ferido, recursos: null, objetivo: __ob.E.O.abertos((g0) => g0.dono === 'G')[0]?.descricao || null }, candidatos: Object.keys(__ob.P).filter((i) => i !== 'G' && __ob.P[i].vivo !== false).map((i) => __ob.AG.paraSituacao(i)), historico: __ob.SIT.historico, rnd: gerador(`${__ob.opcoes.semente ?? 'obra'}|situacao|${__cap.c + 1}`) });
        __ob.SIT.compostas++; __ob.SIT.invalidas += sc.invalidas || 0; if (sc.situacao) { __cap.pc.cenas = __cap.pc.cenas.map((t, i) => (i === iS ? sc.situacao.cena : t)); __ob.SIT.porCena = { [iS]: sc.situacao }; __cap.pc.situacao = { agente: sc.situacao.agente, cena: sc.situacao.cena, conflito: sc.situacao.conflito }; } }
    }
    __ob.THM?.registrarPlano(__cap.c + 1, __cap.pc.cenas, __cap.pc.metodo || null); // v4.83 · P07-G-01: o tema lê as cenas que o capítulo vai de fato ter (piloto, saga ou planejador)
    // Fase 4: o mundo anda antes do capítulo; quem o plano do capítulo traz é simulado em detalhe
    { const js = JSON.stringify(__cap.pc); const rel = Object.keys(__ob.P).filter((id) => id !== 'G' && js.includes(`"${id}"`)); const sim = (nv) => __ob.AG.simular(__cap.c + 1, { relevantes: nv === 0 ? rel : nv === 1 ? rel.slice(0, 2) : [] }); if (__ob.ORC) __ob.ORC.medir('agentes', __cap.c + 1, sim); else sim(0); }
    if (!__ob.EXP.semNarrativa) { if (__ob.ORC) __ob.ORC.medir('cascata', __cap.c + 1, (nv) => __ob.CAS.aplicar(__cap.c + 1, nv ? { limite: nv === 1 ? Math.max(1, Math.floor(__ob.LIM.cascataPorCapitulo / 2)) : 1 } : {})); else __ob.CAS.aplicar(__cap.c + 1); } else __ob.CAS.observar(__cap.c + 1);
    __cap.garantirMisterio();
}
