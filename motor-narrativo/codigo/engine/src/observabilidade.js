/**
 * Motor narrativo — v4.0 · Rastreio de uma frase (Fase 8, seção 70).
 *
 * rastrear(obra, capitulo, i) segue uma frase até a proposição (o fato do acontecimento), o acontecimento no núcleo,
 * o agente e a intenção dele, as causas (grafo causal), a realização (molde, fonte, junção, sintaxe, ato de fala) e os
 * críticos que apontaram algo nela. Funciona com a obra gerada na mesma página (precisa das consultas em memória:
 * nucleoAPI, agentesAPI, narrativaAPI); com uma obra carregada de JSON devolve só o que está na própria frase.
 */
import { criticarCapitulo } from './criticas.js';

export function rastrear(obra, capitulo, i, { analisar = null } = {}) {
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
  // v4.29 · P15-F-01: a cadeia completa — frase → sintaxe → evento → intenção → cena → arco — e a decisão que a gerou
  let sintaxe = null;
  if (analisar) { try { const a = analisar(f.texto, { leve: true }); const sit = a?.camadas?.c4?.situacoes?.[0] || null; const c5 = a?.camadas?.porFrase?.[0]?.c5 || null;
    sintaxe = { construcao: f.op || null, funcaoLida: c5 ? { funcao: c5.nome, sub: c5.subNome } : null, nucleo: sit ? { tipo: sit.tipoNome, verbo: sit.verbo, lema: sit.lema, agente: sit.agente, alvo: sit.alvo, modo: sit.modo } : null }; } catch { sintaxe = { construcao: f.op || null, funcaoLida: null, nucleo: null }; } }
  else sintaxe = { construcao: f.op || null, funcaoLida: null, nucleo: null };
  // frase sem evento (transição, descrição, exposição): pertence à cena da frase com evento mais próxima
  const evDe = (fr) => (fr?.ev || []).map((id) => porId.get(id) || NUC?.buscarEvento?.(id)).filter(Boolean);
  let evCena = evDe(f)[0] || null; let herdado = false;
  for (let d = 1; !evCena && d < (cap.frases?.length || 0); d++) { evCena = evDe(cap.frases[i + d])[0] || evDe(cap.frases[i - d])[0] || null; herdado = !!evCena; }
  const nCena = evCena?.instante?.cena ?? null;
  const inicio = NUC && nCena != null ? NUC.eventos.find((e) => e.tipo === 'iniciar_cena' && e.instante.cap === capitulo && e.instante.cena === nCena) || null : null;
  const plano = obra.rastroDoCapitulo?.(capitulo) || null;
  const cena = nCena == null ? null : { indice: nCena, tipo: plano?.cenas?.[nCena] ?? null, evento: inicio?.id || null, objetivo: inicio?.intencao || null, herdadaDaFraseVizinha: herdado };
  const intencao = eventos.length ? { doEvento: eventos[0].intencao, motivacao: (NA?.GC?.ligacoes?.(eventos[0].id)?.entrada || []).filter((a) => ['motivacao', 'intencao'].includes(a.tipo)).map((a) => ({ relacao: a.tipo, de: a.de, tipo: porId.get(a.de)?.tipo || null, intencao: porId.get(a.de)?.intencao || null })), doAgente: agente?.intencao || null } : cena ? { doEvento: null, motivacao: [], doAgente: agente?.intencao || null, daCena: cena.objetivo } : null;
  const arco = plano ? { tipo: plano.arco ?? null, titulo: plano.titulo, central: plano.central, cenas: [...(plano.cenas || [])], decisao: plano.decisao || null } : null;
  // a decisão mais próxima da frase: a escolha do agente, a regra da cascata, o plano da cena ou o arco do capítulo
  const e0 = eventos[0] ? porId.get(eventos[0].id) : null;
  const escolha = intencao?.motivacao?.find((m) => m.relacao === 'intencao');
  const decisao = escolha ? { nivel: 'agente', evento: escolha.de, descricao: escolha.intencao || 'escolha do personagem' }
    : e0?.fonte === 'cascata' ? { nivel: 'cascata', evento: e0.id, descricao: e0.intencao, regra: e0.papeis?.papel || null }
    : cena?.evento ? { nivel: 'cena', evento: cena.evento, descricao: cena.objetivo || cena.tipo }
    : arco?.decisao ? { nivel: 'arco', descricao: `arco de ${arco.tipo}`, ...arco.decisao } : null;
  const cadeia = { frase: { tipo: f.tipo, funcao: f.funcao }, sintaxe, evento: eventos.map((e) => e.id), intencao, cena, arco };
  return { capitulo, i, texto: f.texto, realizacao, agente, eventos, causas, criticos, sintaxe, cena, intencao, arco, decisao, cadeia, completo: !!NUC };
}
