/**
 * Motor narrativo — v4.0 · Rastreio de uma frase (Fase 8, seção 70).
 *
 * rastrear(obra, capitulo, i) segue uma frase até a proposição (o fato do acontecimento), o acontecimento no núcleo,
 * o agente e a intenção dele, as causas (grafo causal), a realização (molde, fonte, junção, sintaxe, ato de fala) e os
 * críticos que apontaram algo nela. Funciona com a obra gerada na mesma página (precisa das consultas em memória:
 * nucleoAPI, agentesAPI, narrativaAPI); com uma obra carregada de JSON devolve só o que está na própria frase.
 */
import { criticarCapitulo } from './criticas.js';

export function rastrear(obra, capitulo, i) {
  const cap = obra.capitulos?.[capitulo - 1]; if (!cap) return { erro: `capítulo ${capitulo} não existe` };
  if (cap.arquivado) return { erro: `capítulo ${capitulo} foi arquivado (memória limitada); carregue o texto de volta para rastrear` };
  const f = cap.frases?.[i]; if (!f) return { erro: `frase ${i} não existe no capítulo ${capitulo}` };
  const NUC = obra.nucleoAPI, AG = obra.agentesAPI, NA = obra.narrativaAPI;
  const porId = NUC ? new Map(NUC.eventos.map((e) => [e.id, e])) : new Map();
  const nm = (x) => (typeof x === 'string' && NUC?.entidadePorId?.(x)?.nome) || x;
  const eventos = (f.ev || []).map((id) => porId.get(id)).filter(Boolean).map((e) => { const papeis = Object.fromEntries(Object.entries(e.papeis || {}).map(([k, v]) => [k, nm(v)])); return { id: e.id, tipo: e.tipo, agente: nm(e.agente), papeis, intencao: e.intencao || null, instante: e.instante, proposicao: e.papeis?.fato || [nm(e.agente), e.tipo, papeis.objeto || papeis.paciente || papeis.alvo || '', papeis.local ? `em ${papeis.local}` : ''].filter(Boolean).join(' ') }; });
  const causas = NA?.GC ? eventos.map((e) => ({ evento: e.id, porQue: NA.GC.porQue(e.id, 2) })) : [];
  const ag = f.quem && AG?.A?.[f.quem] ? AG.A[f.quem] : null;
  const agente = f.quem ? { id: f.quem, nome: ag?.nome || f.quem, intencao: ag?.intencao ? (ag.intencao.descricao || ag.intencao.chave || ag.intencao) : null, objetivos: ag ? (ag.objetivos || []).slice(0, 3).map((o) => o.descricao || o.chave || String(o)) : [] } : null;
  const criticos = criticarCapitulo(cap, {}).filter((o) => o.frase === i).map((o) => ({ codigo: o.codigo, critico: o.critico, severidade: o.severidade, motivo: o.motivo, correcao: o.correcao }));
  const realizacao = { tipo: f.tipo, funcao: f.funcao, fonte: f.fonte || null, operacao: f.op || null, juncao: f.juncao || null, sintaxe: f.sintaxe || null, ato: f.ato || null, pensamento: f.pensamento || f.pensamentoModo || null, pov: f.pov || null, gatilho: f.gatilho || null };
  return { capitulo, i, texto: f.texto, realizacao, agente, eventos, causas, criticos, completo: !!NUC };
}
