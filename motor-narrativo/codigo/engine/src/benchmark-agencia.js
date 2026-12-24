/**
 * Motor narrativo — v5.45 · P18-J-03: benchmark de agência.
 * Mede, numa obra gerada, os cinco defeitos de agência:
 * - ações sem motivo: ações e intenções sem cadeia de motivos até uma raiz (cadeiasDeMotivos.semCadeia);
 * - incoerência: mudanças de relação sem causa, mais ações contra um traço sem motivo que pese mais que ele;
 * - acordos sem desfecho: promessas abertas no fim da obra;
 * - objetivos esquecidos: objetivos ativos que ninguém tentou nos últimos `janela` capítulos (padrão 6);
 * - motivo citado contra o estado: a ação cujo motivo citado é mais fraco que o traço que ela contraria (o próprio
 *   motor registra isso como contraTraco não aceito).
 * Cada métrica vem em número e por 100 ações. A avaliação humana h1 entra como a página de avaliação a deixou: se não
 * houver respostas, o benchmark diz "pendente" e não inventa uma nota.
 */
import { VALIDACAO_HUMANA } from './dados/validacao-humana.js';
const FINAIS = new Set(['concluido', 'frustrado', 'abandonado', 'impossivel', 'cumpridoPorOutro', 'substituido', 'alterado', 'expirado']);
export function benchmarkDeAgencia(obra, { janela = 6, humana = VALIDACAO_HUMANA } = {}) {
  const ag = obra.agentes || {}; const nCap = (obra.capitulos || []).length; const acoes = Math.max(1, ag.acoes || 0);
  const cad = ag.cadeiasDeMotivos || {}; const ult = ag.ultimasAcoes || [];
  const contraSemMotivo = ult.filter((x) => x.contraTraco && x.contraTraco.aceita === false);
  const lista = obra.objetivos?.lista || [];
  const esquecidos = lista.filter((g) => !FINAIS.has(g.estado) && g.tipo !== 'promessa' && nCap - Math.max(g.criadoEm || 0, ...(g.tentativas || []).map((t) => t.cap), g.atualizadoEm || 0) >= janela);
  const promessas = lista.filter((g) => g.tipo === 'promessa' && !FINAIS.has(g.estado));
  const m = {
    acoesSemMotivo: cad.semCadeia ?? null,
    incoerencia: (ag.mudancasSemCausa || 0) + contraSemMotivo.length,
    acordosSemDesfecho: promessas.length,
    objetivosEsquecidos: esquecidos.length,
    motivoContraOEstado: contraSemMotivo.length,
  };
  const por100 = Object.fromEntries(Object.entries(m).map(([k, v]) => [k, v == null ? null : +((100 * v) / acoes).toFixed(2)]));
  const h1 = humana?.respostas > 0 ? { estado: 'com avaliações', avaliadores: humana.avaliadores, itens: humana.itens, resumo: humana.resumo ?? null } : { estado: 'pendente', motivo: humana?.nota || 'nenhuma avaliação humana registrada (protocolo h1)' };
  return {
    capitulos: nCap, acoes: ag.acoes || 0, cadeiasVerificadas: cad.verificadas ?? 0, metricas: m, por100Acoes: por100,
    exemplos: { contraOEstado: contraSemMotivo.slice(0, 3).map((x) => ({ cap: x.cap, quem: x.quem, acao: x.acao, motivo: x.contraTraco.motivo })), esquecidos: esquecidos.slice(0, 5).map((g) => ({ dono: g.dono, descricao: g.descricao, desde: g.criadoEm })), acordos: promessas.slice(0, 5).map((g) => g.descricao) },
    avaliacaoHumana: h1, nota: 'contraTraco vem só das 20 últimas ações registradas pelos agentes; as demais métricas cobrem a obra inteira',
  };
}
