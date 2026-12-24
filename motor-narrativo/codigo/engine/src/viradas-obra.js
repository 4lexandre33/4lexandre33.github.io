/**
 * Motor narrativo — v5.44 · P18-J-01: relatório dos motivos de cada virada de uma obra gerada.
 * Converte o que a obra já registra em estado por capítulo e passa esse estado a `detectarViradas` (P18-K-03).
 * O que a obra registra:
 * - cenas do plano e funções de Propp;
 * - curva de desfechos do arco;
 * - dilemas dos agentes;
 * - mistérios revelados.
 * Cada virada vem com o motivo (o que, no capítulo, satisfez a condição) e a intenção corrente do protagonista naquele
 * ponto (a mais frequente nas anotações do capítulo; gere a obra com { anotar: true }). Regras de leitura:
 * - conflito: luta ou ameaça no plano, ou as funções dano ou combate;
 * - compromisso: as funções partida, reação do herói ou deslocamento;
 * - revelação que muda: investigação, revelação ou mistério com pista, a partir do ponto de não retorno;
 * - fortuna: a curva bruta do arco, centrada na média;
 * - descoberta: as funções reconhecimento ou desmascaramento, ou mistério revelado, ou investigação depois do ponto médio;
 * - opções que custam: um dilema no capítulo (toda saída sacrifica algo);
 * - confronto: luta no plano ou as funções combate ou vitória.
 */
import { detectarViradas } from './dramaturgia.js';
const tem = (l, ...xs) => (l || []).some((x) => xs.some((y) => String(x).includes(y)));
export function estadoPorCapitulo(obra) {
  const caps = obra.capitulos || []; const bruto = obra.arco?.desfechos?.bruto || []; const media = bruto.length ? bruto.reduce((a, b) => a + b, 0) / bruto.length : 0;
  const dilemas = obra.agentes?.dilemas || []; const misterios = obra.narrativa?.misterios || [];
  const revelados = new Set((Array.isArray(misterios) ? misterios : misterios.lista || []).map((m) => m.revelacaoFinal?.cap ?? m.revelado).filter(Boolean));
  return caps.map((c, i) => {
    const plano = c.plano || [], propp = c.propp || []; const cap = c.numero; const dl = dilemas.filter((d) => d.cap === cap);
    return {
      cap, plano, propp, dilemas: dl.map((d) => `${d.quem}: ${d.opcoes.join(' × ')}`),
      conflitos: tem(plano, 'luta', 'ameaca') || tem(propp, 'dano', 'combate') ? 1 : 0,
      compromisso: tem(propp, 'partida', 'reação do herói', 'deslocamento'),
      revelacao: { muda: tem(plano, 'investigacao', 'revelacao') || tem(propp, 'investigação', 'informação') || revelados.has(cap) },
      fortuna: bruto[i] != null ? +(bruto[i] - media).toFixed(3) : null,
      descobre: tem(propp, 'reconhecimento', 'desmascaramento') || revelados.has(cap) ? 'reconhecimento' : tem(plano, 'investigacao') ? 'o que a investigação mostrou' : null,
      opcoes: dl.length ? [{ custo: 1 }, { custo: 1 }] : [],
      confronto: tem(plano, 'luta') || tem(propp, 'combate', 'vitória'),
    };
  });
}
export function relatorioDeViradas(obra) {
  const E = estadoPorCapitulo(obra); const R = detectarViradas(E); const porCap = Object.fromEntries(E.map((e) => [e.cap, e]));
  // intenção do protagonista no capítulo: a mais frequente nas anotações (gere com { anotar: true }); sem anotações, null
  const intencao = (cap) => { const an = (obra.capitulos || []).find((c) => c.numero === cap)?.anotacoes || []; const n = {}; for (const a of an) if (a.quem === 'G' && a.intencao && !/^ato de fala/.test(a.intencao)) n[a.intencao] = (n[a.intencao] || 0) + 1; return Object.entries(n).sort((a, b) => b[1] - a[1])[0]?.[0] || null; };
  const motivo = (k, v) => { const e = porCap[v.cap]; const base = { incidente: `cenas ${e.plano.join(', ')}; funções ${e.propp.join(', ')}`, naoRetorno: `funções ${e.propp.filter((x) => /partida|reação|deslocamento/.test(x)).join(', ')}`, pontoMedio: `cenas ${e.plano.join(', ')}`, reversao: v.motivo, reconhecimento: e.descobre, crise: `dilema: ${e.dilemas[0] || '—'}`, climax: `cenas ${e.plano.join(', ')}` }[k]; return base; };
  return { viradas: R.ordem.map((k) => ({ virada: k, cap: R.viradas[k].cap, condicao: R.viradas[k].motivo, motivo: motivo(k, R.viradas[k]), intencaoDoProtagonista: intencao(R.viradas[k].cap) })), faltando: R.faltando, capitulos: E.length };
}
