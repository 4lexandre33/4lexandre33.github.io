/**
 * Motor narrativo — v5.47 · P15-A-01: obra-capitulo-funcoes-01 — parte de gerarObra (obra.js), movida para um módulo próprio.
 * Responsabilidade: instala as funções garantirMisterio.
 * Contrato: recebe o contexto da obra (__ob) e o do capítulo (__cap) e só lê e escreve os campos
 * listados em CONTRATO. Gerado por codemod; o comportamento é o mesmo de antes (texto idêntico pelos hashes).
 */
import { PISTAS, executarAcao, fabricar } from './obra-base.js';
export const CONTRATO = Object.freeze({"responsabilidade":"instala as funções garantirMisterio","modulo":"obra-capitulo-funcoes-01","funcoes":["instalarFuncoesDoCapitulo1"],"obra":["AG","E","EXP","FAB","NI","NUC","P"],"capitulo":["garantirMisterio"]});
export const CAMADA = 'planejamento'; // MN-A06

export function instalarFuncoesDoCapitulo1(__ob, __cap) {
    __cap.garantirMisterio = function garantirMisterio() { if (__ob.NI.misterios.some((m) => m.id === 'mandante') || !(__ob.E.O.lista.some((g) => g.chave === 'mandante') || (__ob.E.mundo.pistas || 0) > 0)) return; // o mistério nasce com a pergunta (ou com a primeira pista)
      __ob.NI.criarMisterio({ id: 'mandante', pergunta: 'quem pagou o assassino', verdade: 'X', pistas: PISTAS, suspeitos: ['X', 'A', 'ramo'], envolvidos: ['A2', 'X'], conhecedores: ['X', 'A2'], implica: fabricar(__ob.FAB, 'implicaMandante') });
      __ob.NI.leitor.perguntas.add('quem pagou o assassino'); __ob.NI.leitor.ocultados.add('mandante');
      // v4.10 · P03-D-03: a verdade do mistério também é fato econômico no núcleo — o mandante tinha com que pagar e contratou o
      // assassino (oculto: só os dois sabem). Dinheiro se conserva; "quem pagou" passa a ter resposta consultável no núcleo.
      if (!__ob.EXP.semNucleo && !__ob.EXP.semEconomia && __ob.P.X && __ob.P.A2) { const ex = __ob.NUC.entidade('pers:X'); if (__ob.NUC.estadoDe('X', 'dinheiro') === undefined) __ob.NUC.emitir('mudar_estado', { objeto: ex, atributo: 'dinheiro', valor: 100 }, { fonte: 'enredo', intencao: 'a fortuna do mandante' }); executarAcao(__ob.NUC, 'contratar', { agente: 'X', paciente: 'A2', tema: 'o serviço contra o herdeiro', preco: 60 }, { tentativa: false, intencao: 'pagar o assassino', emissao: { testemunhas: [] } }); }
      for (const q of ['X', 'A2']) if (__ob.AG.tom[q]) (__ob.AG.tom[q].naoSabe.G ||= new Set()).add(PISTAS[PISTAS.length - 1][1]);
    };
}
