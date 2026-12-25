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

/**
 * MN-I02 · recebe os retornos editados (edicao.json, um por cena) contra os pacotes enviados. Recusa, cada um com o
 * motivo: base vencida (a cena mudou depois do envio), cena desconhecida, IDs de origem que não estavam no pacote,
 * e perda de cena obrigatória (texto vazio, ou cena obrigatória sem retorno quando o lote pede todas). Aceita o resto
 * só como texto de superfície; mudanças factuais sugeridas viram propostas de ramo, nunca são aplicadas aqui.
 */
import { validarEdicao } from './modelos-json.js';
export function receberRetornosEditados(pacotes, retornos, { versaoAtual, obrigatorias = [], exigirTodas = false }) {
  const porCena = new Map(pacotes.map((p) => [p.cena, p])); const aceitos = []; const recusados = []; const propostasDeRamo = [];
  for (const r of retornos) { const motivo = []; const v = validarEdicao(r); if (v.length) motivo.push(...v.map((e) => `${e.caminho}: ${e.mensagem}`));
    const p = porCena.get(r.cena); if (!p) motivo.push(`cena desconhecida: ${r.cena}`);
    else { if (r.versaoBase !== (versaoAtual[r.cena] ?? p.versaoBase)) motivo.push(`base vencida: retorno sobre ${r.versaoBase}, a cena está em ${versaoAtual[r.cena]}`); const fora = (r.idsOrigem || []).filter((id) => !p.idsOrigem.includes(id)); if (fora.length) motivo.push(`IDs de origem desconhecidos: ${fora.join(', ')}`); const faltam = p.idsOrigem.filter((id) => !(r.idsOrigem || []).includes(id)); if (faltam.length && obrigatorias.includes(r.cena)) motivo.push(`perda de fato obrigatório da cena: ${faltam.join(', ')}`); }
    if (obrigatorias.includes(r.cena) && !String(r.textoProposto || '').trim()) motivo.push('perda de cena obrigatória: texto vazio');
    if (motivo.length) recusados.push({ cena: r.cena, motivos: [...new Set(motivo)] }); else { aceitos.push({ cena: r.cena, versaoBase: r.versaoBase, texto: r.textoProposto, idsOrigem: r.idsOrigem }); for (const m of r.mudancasFactuaisSugeridas || []) propostasDeRamo.push({ cena: r.cena, ...m }); } }
  if (exigirTodas) for (const c of obrigatorias) if (!retornos.some((r) => r.cena === c)) recusados.push({ cena: c, motivos: ['perda de cena obrigatória: sem retorno'] });
  return { aceitos, recusados, propostasDeRamo, ok: !recusados.length };
}
