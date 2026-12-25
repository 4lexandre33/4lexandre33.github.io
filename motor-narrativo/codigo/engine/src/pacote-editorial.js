/**
 * Motor narrativo — MN-I01: pacote editorial mínimo de uma cena, por perspectiva, para revisão humana ou por IA externa
 * (a resposta volta como edicao.json, MN-P01). Contém: a revisão de base, a cena, a perspectiva (focal), os fatos
 * obrigatórios da cena (os eventos confirmados dela, compilados em proposições com ID de origem), o estilo pedido e as
 * âncoras (trechos que não podem mudar). Não leva spoiler desnecessário: nada de capítulos futuros, nada que o focal
 * não sabe (a menos que aconteça na própria cena diante dele) e nenhum fato marcado como reservado.
 */
import { compilarEvento, lerProposicao } from './proposicoes.js';
export function exportarPacoteEditorial(N, { versaoBase, cap, cena, focal, estilo = {}, ancoras = [], reservados = [] }) {
  const daCena = N.eventos.filter((e) => e.instante.cap === cap && e.instante.cena === cena && !['iniciar_cena', 'objetivo'].includes(e.tipo));
  const visivel = (e) => { const fato = e.papeis?.fato; if (fato && reservados.includes(fato)) return false; if (e.observavel === 'oculto' && e.papeis?.agente !== N.pers(focal)) return false; return true; };
  const obrig = daCena.filter(visivel).map((e) => { const c = compilarEvento(N, e); return { id: e.id, leitura: lerProposicao(c.principal), proposicao: c.principal, efeitos: c.efeitos }; });
  const focalSabe = (N.fatosDe(focal) || []).filter((f) => !reservados.includes(f));
  return { formato: 1, versaoBase, cena: `c${cap}-s${cena}`, perspectiva: focal, fatosObrigatorios: obrig, idsOrigem: obrig.map((x) => x.id), oQueOFocalSabe: focalSabe, estilo, ancoras,
    instrucao: 'Reescreva só a superfície. Preserve os fatos obrigatórios (IDs), a perspectiva e as âncoras. Não acrescente fato. Devolva edicao.json.' };
}
