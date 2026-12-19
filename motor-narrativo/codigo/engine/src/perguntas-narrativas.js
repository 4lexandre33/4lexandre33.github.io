// v4.81 · P07-E-01 (seção 67): perguntas narrativas persistentes, em várias escalas, com todos os campos da especificação.
//
// Fontes (o que a história já sustenta):
//  - cada arco aberto → "X vai conseguir Y?" (tipo resultado; escala = a do arco: volume, arco, subarco);
//  - cada mistério do diretor → a pergunta dele (tipo identidade: quem, o quê, por quê);
//  - cada pendência aberta de cena → a pergunta da tentativa que falhou (tipo pendência; escala cena; depende do arco dela).
// Campos: id, tipo, origem, importância, estado, idade, última progressão, expectativa gerada, hipóteses, dependências,
// evidências, condições de resolução, impacto e relação com arcos.
//
// Contra a acumulação sem evolução: a pergunta de arco ou de mistério parada além do limite da sua escala é ESCALADA (o
// objetivo ganha prioridade e o diretor pede uma cena que a persiga; o objetivo de um antagonista avança quando ele age em
// cena, e escalá-lo é trazê-lo para uma conversa com o protagonista); a de subarco que segue parada depois de duas escaladas
// é RESOLVIDA (o subarco é encerrado como abandonado, o que a história narra). Este módulo decide; quem aplica é a obra.
import { exporEstado } from './serializacao.js';

export const CAMPOS_PERGUNTA = ['id', 'tipo', 'origem', 'importancia', 'estado', 'idade', 'ultimaProgressao', 'expectativa', 'hipoteses', 'dependencias', 'evidencias', 'condicoesResolucao', 'impacto', 'arcos'];
export const LIMITE_ESTAGNACAO = { volume: 12, arco: 10, subarco: 8, misterio: 8 };
const IMPORTANCIA = { volume: 1.5, arco: 1, subarco: 0.6, misterio: 1.2, cena: 0.3 };
const CENA_DO_ARCO = { investigativo: 'investigacao', relacional: 'conversa', politico: 'politica', acao: 'luta', progressao: 'treino', pessoal: 'interior', ameaca: 'ameaca' };
const FINAL = { concluido: 'resolvida', cumpridoPorOutro: 'resolvida', frustrado: 'perdida', impossivel: 'perdida', abandonado: 'abandonada', substituido: 'abandonada', alterado: 'abandonada' };
const R = { sim: 'deu certo', simMas: 'deu certo com custo', nao: 'falhou', naoEPior: 'falhou e piorou' };

export function criarPerguntasNarrativas({ limites = LIMITE_ESTAGNACAO, maxEscaladas = 3, guardarFechadas = 40 } = {}) {
  const reg = new Map(); // id → pergunta (abertas e as últimas fechadas)
  const fechadas = []; // ordem de fechamento (para limitar a memória)
  const LOG = []; // escaladas e resoluções decididas
  const fechar = (q, estado, cap, causa) => { if (q.estado === estado || ['resolvida', 'perdida', 'abandonada'].includes(q.estado)) return; q.estado = estado; q.fechadaEm = cap; q.causaFim = causa; fechadas.push(q.id); while (fechadas.length > guardarFechadas) reg.delete(fechadas.shift()); };

  /**
   * Atualiza o registro depois do capítulo `cap`. `arcos`: os do registro de arcos (exportados, com perguntas); `objetivo(id)`:
   * o objetivo vivo; `previsao(arco)`: o que o leitor espera dos resultados daquele arco; `misterios`; `questoes` (as da rede).
   * Devolve as ações decididas: { tipo: 'escalar' | 'resolver', pergunta, objetivo, cena, motivo }.
   */
  const ATO = {}; // personagem → último capítulo em que agiu em cena (o objetivo de um antagonista avança pelo que ele faz)
  function observar(cap, { arcos = [], objetivo = () => null, previsao = () => null, misterios = [], questoes = [], nomeDe = (x) => x, atores = [], protagonista = 'G' } = {}) {
    const vistos = new Set(); const acoes = [];
    for (const k of atores) ATO[k] = cap;
    for (const a of arcos) {
      const id = 'pn:' + a.id; vistos.add(id); const g = objetivo(a.objetivo ?? a.id.slice(5));
      let q = reg.get(id);
      if (!q) { q = { id, tipo: 'resultado', escala: a.nivel, pergunta: `${nomeDe(a.dono)} vai conseguir ${a.titulo}?`, origem: { cap: a.abertoEm, fonte: 'arco', ref: a.id }, estado: 'aberta', escaladas: 0, escaladaEm: null }; reg.set(id, q); }
      if (a.estado !== 'ativo' && a.estado !== 'adormecido') { fechar(q, FINAL[g?.estado] || (a.estado === 'resolvido' ? 'resolvida' : 'abandonada'), a.fechadoEm ?? cap, 'desfecho do arco: ' + a.estado); }
      const tent = (g?.tentativas || []).slice(-6);
      const ultT = tent.length ? tent[tent.length - 1].cap : null; const ultF = [...(a.historico || [])].reverse().find((h) => h.campo === 'fase' || h.campo === 'evento')?.cap ?? null;
      q.escala = a.nivel; q.importancia = +((IMPORTANCIA[a.nivel] ?? 0.6) * (1 + Math.min(1, (g?.valor || 0) / 10))).toFixed(2);
      const outroDono = a.dono && a.dono !== protagonista && g?.dono !== protagonista; // objetivo de outro personagem: avança quando ele age
      q.ultimaProgressao = Math.max(q.origem.cap, ultT ?? -1, ultF ?? -1, outroDono ? ATO[g?.dono ?? a.dono] ?? -1 : -1); q.idade = cap - q.origem.cap; q.arcos = [a.id, ...(a.pai ? [a.pai] : [])];
      const P = previsao(a.objetivo ?? a.id.slice(5)); const ps = P ? P.sim + P.simMas : null;
      q.expectativa = ps == null ? null : { pSucesso: +ps.toFixed(3), resumo: ps >= 0.6 ? 'o leitor espera que dê certo' : ps <= 0.4 ? 'o leitor espera que dê errado' : 'o leitor não sabe' };
      q.hipoteses = P ? Object.entries(P).map(([h, p]) => ({ h: R[h], p: +p.toFixed(3) })) : [];
      q.evidencias = tent.map((t) => ({ cap: t.cap, tipo: 'tentativa', texto: R[t.resultado] || t.resultado })).concat((a.perguntas || []).slice(0, 3).map((p) => ({ cap: p.desde, tipo: 'pendência', texto: p.pergunta })));
      q.dependencias = [...(a.pai ? ['pn:' + a.pai] : []), ...arcos.filter((b) => b.pai === a.id && (b.estado === 'ativo' || b.estado === 'adormecido')).map((b) => 'pn:' + b.id)];
      q.condicoesResolucao = [`o objetivo "${a.titulo}" é concluído (ou cumprido por outro)`, `o objetivo fracassa ou se torna impossível`, ...(g?.prazo != null ? [`o prazo (capítulo ${g.prazo}) chega`] : []), ...(q.dependencias.length > 1 || (q.dependencias.length && !a.pai) ? ['os arcos filhos se resolvem'] : [])];
      q.impacto = a.pai ? `move o arco maior (${a.pai})` : a.nivel === 'volume' ? 'fecha o volume' : `muda o rumo de ${nomeDe(a.dono)}`;
      q.fase = a.fase;
      if (['resolvida', 'perdida', 'abandonada'].includes(q.estado)) continue;
      // estado e gestão: parada além do limite da escala → escalar; subarco parado depois de duas escaladas → resolver
      const parada = cap - q.ultimaProgressao; const lim = limites[a.nivel] ?? limites.arco;
      if (q.escaladaEm != null && q.ultimaProgressao > q.escaladaEm) { q.estado = 'progredindo'; q.escaladas = 0; q.escaladaEm = null; }
      else if (parada < lim) q.estado = q.escaladaEm != null ? 'escalada' : parada <= 2 ? 'progredindo' : 'aberta';
      else if (g && g.estado !== 'suspenso' && (q.escaladaEm == null || cap - q.escaladaEm >= 4)) {
        if (a.nivel === 'subarco' && q.escaladas >= 2) { if (q.resolucaoPedida == null) { acoes.push({ tipo: 'resolver', pergunta: id, objetivo: g.id, motivo: `parada há ${parada} capítulos depois de ${q.escaladas} escaladas` }); q.resolucaoPedida = cap; } q.estado = 'estagnada'; }
        else if (q.escaladas < maxEscaladas) { q.escaladas++; q.escaladaEm = cap; q.estado = 'escalada'; acoes.push({ tipo: 'escalar', pergunta: id, objetivo: outroDono ? null : g.id, dono: g.dono ?? a.dono, cena: outroDono ? 'conversa' : CENA_DO_ARCO[a.tipo] || 'conversa', motivo: `parada há ${parada} capítulos` }); } // o dono parado ganha palco: uma conversa com ele
        else q.estado = 'estagnada';
      } else q.estado = q.escaladaEm != null ? 'escalada' : 'estagnada';
    }
    for (const m of misterios) {
      const id = 'pn:mist:' + m.id; vistos.add(id); let q = reg.get(id);
      const pistas = (m.pistasVerdadeiras || []).filter((p) => p.narrada).map((p) => ({ cap: p.narrada, tipo: 'pista', texto: p.texto || p.id || 'pista' }));
      const apresentado = m.narradaEm != null || pistas.length; if (!q && !apresentado) continue;
      if (!q) { q = { id, tipo: 'identidade', escala: 'misterio', pergunta: m.pergunta || `qual é a verdade sobre ${m.id}?`, origem: { cap: m.narradaEm ?? pistas[0]?.cap ?? cap, fonte: 'misterio', ref: m.id }, estado: 'aberta', escaladas: 0, escaladaEm: null }; reg.set(id, q); }
      const S = m.suspeitos || {}; const tot = Object.values(S).reduce((x, y) => x + y, 0) || 1;
      q.importancia = IMPORTANCIA.misterio; q.idade = cap - q.origem.cap; q.ultimaProgressao = Math.max(q.origem.cap, ...pistas.map((p) => p.cap));
      q.hipoteses = Object.entries(S).map(([h, p]) => ({ h: nomeDe(h), p: +(p / tot).toFixed(3) })).sort((x, y) => y.p - x.p);
      q.expectativa = q.hipoteses.length ? { favorita: q.hipoteses[0].h, p: q.hipoteses[0].p, resumo: `o leitor desconfia de ${q.hipoteses[0].h}` } : null;
      q.evidencias = pistas.slice(-6); q.dependencias = []; q.arcos = (m.envolvidos || []).length ? [] : [];
      q.condicoesResolucao = [m.condicao ? `revelação quando: ${typeof m.condicao === 'string' ? m.condicao : JSON.stringify(m.condicao)}` : 'revelação depois de pistas suficientes', 'a verdade é revelada e confere com as pistas'];
      q.impacto = (m.consequencias || []).length ? `consequências: ${(m.consequencias || []).map((x) => x.texto || x).join('; ')}` : 'muda o que o leitor sabe da história';
      if (m.revelacaoFinal) { fechar(q, 'resolvida', m.revelacaoFinal.cap ?? cap, 'revelado'); continue; }
      const parada = cap - q.ultimaProgressao;
      if (q.escaladaEm != null && q.ultimaProgressao > q.escaladaEm) { q.estado = 'progredindo'; q.escaladas = 0; q.escaladaEm = null; }
      else if (parada < limites.misterio) q.estado = q.escaladaEm != null ? 'escalada' : parada <= 2 ? 'progredindo' : 'aberta';
      else if ((q.escaladaEm == null || cap - q.escaladaEm >= 4) && q.escaladas < maxEscaladas) { q.escaladas++; q.escaladaEm = cap; q.estado = 'escalada'; acoes.push({ tipo: 'escalar', pergunta: id, objetivo: null, cena: 'investigacao', motivo: `nenhuma pista nova há ${parada} capítulos` }); }
      else q.estado = q.escaladaEm != null ? 'escalada' : 'estagnada';
    }
    // pendências de cena: dependem do arco delas
    for (const p of questoes) {
      if (p.origem !== 'pendência') continue; const id = 'pn:q:' + p.id; let q = reg.get(id);
      if (!q) { if (p.desfecho) continue; q = { id, tipo: 'pendencia', escala: 'cena', pergunta: p.pergunta, origem: { cap: p.cap, fonte: 'cena', ref: p.cena }, estado: 'aberta', escaladas: 0, escaladaEm: null }; reg.set(id, q); }
      vistos.add(id); q.importancia = IMPORTANCIA.cena; q.idade = cap - q.origem.cap; q.ultimaProgressao = Math.max(q.origem.cap, p.adiada ?? -1);
      q.dependencias = p.arco ? ['pn:arco:' + p.arco] : []; q.arcos = p.arco ? ['arco:' + p.arco] : [];
      q.expectativa = null; q.hipoteses = [{ h: 'volta e se resolve', p: 0.5 }, { h: 'fica para trás', p: 0.5 }]; q.evidencias = [{ cap: p.cap, tipo: 'tentativa', texto: 'falhou' }, ...(p.adiada != null ? [{ cap: p.adiada, tipo: 'adiamento', texto: 'ficou para depois' }] : [])];
      q.condicoesResolucao = ['uma tentativa da mesma cena dá certo', 'o arco a que pertence se decide']; q.impacto = 'fecha uma ponta solta';
      if (p.desfecho) fechar(q, p.desfecho === 'abandonada' || p.desfecho === 'perdida' ? 'perdida' : 'resolvida', p.fechou ?? cap, 'pergunta da cena: ' + p.desfecho);
      else q.estado = p.adiada != null ? 'adiada' : 'aberta';
    }
    // pergunta que sumiu das fontes sem desfecho (arco que saiu da memória) fecha como encerrada
    for (const [id, q] of reg) if (!vistos.has(id) && !['resolvida', 'perdida', 'abandonada'].includes(q.estado)) fechar(q, 'abandonada', cap, 'saiu das fontes');
    for (const a of acoes) { LOG.push({ cap, ...a }); if (LOG.length > 60) LOG.shift(); }
    return { acoes };
  }
  const aberta = (q) => !['resolvida', 'perdida', 'abandonada'].includes(q.estado);
  function exportar() {
    const L = [...reg.values()].map((q) => ({ ...q, origem: { ...q.origem }, expectativa: q.expectativa ? { ...q.expectativa } : null, hipoteses: (q.hipoteses || []).map((h) => ({ ...h })), dependencias: [...(q.dependencias || [])], evidencias: (q.evidencias || []).map((e) => ({ ...e })), condicoesResolucao: [...(q.condicoesResolucao || [])], arcos: [...(q.arcos || [])] }));
    const ab = L.filter(aberta); const porEscala = ab.reduce((o, q) => ((o[q.escala] = (o[q.escala] || 0) + 1), o), {}); const porEstado = L.reduce((o, q) => ((o[q.estado] = (o[q.estado] || 0) + 1), o), {});
    return { abertas: ab.length, porEscala, porEstado, perguntas: L, decisoes: LOG.map((x) => ({ ...x })) };
  }
  return exporEstado({ observar, exportar, abertas: () => [...reg.values()].filter(aberta).length }, { reg, fechadas, LOG, ATO });
}
