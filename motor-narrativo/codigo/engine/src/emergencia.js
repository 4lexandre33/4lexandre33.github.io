/**
 * Motor narrativo — MN-O10: emergência a partir de interesses, recursos e regras gerais, sem roteiro. Cada turno, cada
 * agente gera alternativas pelo objetivo, crenças e custo (MN-F03) a partir de um catálogo GERAL de maneiras (as mesmas
 * para todos os cenários) e executa a escolhida pelas regras do mundo: paga o custo em recurso só se a troca acontece e, se a maneira consegue
 * o alvo, o alvo passa a ser dele (posse exclusiva: quem chega depois não consegue). Nada é roteirizado por cenário: o que
 * muda entre cenários são só os recursos, as crenças e os interesses iniciais. Cada evento leva a explicação (plano).
 */
import { gerarAlternativas } from './deliberacao-bdi.js';
export function simularEmergencia(N, agentes, { turnos = 3, catalogo }) {
  const log = []; const donoDe = {};
  for (let t = 1; t <= turnos; t++) for (const ag of agentes) {
    if (donoDe[ag.objetivo.alvo] === ag.apelido) continue; // já conseguiu
    const d = gerarAlternativas(N, ag.apelido, ag.ficha, ag.objetivo, { catalogo });
    if (!d.plano) { log.push({ turno: t, quem: ag.apelido, acao: null, motivo: 'nenhuma maneira possível' }); continue; }
    const m = (catalogo[ag.objetivo.tipo] || []).find((x) => x.maneira.replaceAll('{alvo}', ag.objetivo.alvo) === d.plano.maneira);
    const livre = !donoDe[ag.objetivo.alvo]; const obtem = m.obtem && livre; if (obtem) donoDe[ag.objetivo.alvo] = ag.apelido;
    const id = N.pers(ag.apelido); if (obtem || !m.obtem) for (const r of m.requisitos || []) if (r.tipo === 'recurso' && m.consome) N.emitir('mudar_estado', { objeto: id, atributo: r.recurso, valor: (Number(N.estado.estado?.[id]?.[r.recurso]) || 0) - m.consome }); /* só paga se a troca acontece */
    const ev = N.emitir('escolher', { agente: ag.apelido, escolhida: d.plano.maneira }, { intencao: `${ag.objetivo.tipo} ${ag.objetivo.alvo}` });
    log.push({ turno: t, quem: ag.apelido, acao: d.plano.maneira, evento: ev, resultado: obtem ? 'conseguiu' : m.obtem ? `${ag.objetivo.alvo} já era de ${donoDe[ag.objetivo.alvo]}` : 'em andamento', explicacao: { sustentadaPor: d.plano.sustentadaPor, utilidade: d.plano.conta.utilidade, naoConsiderou: d.naoConsiderou.map((x) => x.maneira) } });
  }
  return { log, donoDe };
}
