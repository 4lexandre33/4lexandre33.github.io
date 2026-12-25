/**
 * Motor narrativo — MN-Q03: compromisso, pergunta, mentira, silêncio e pressuposição como atos de fala sobre o núcleo.
 * Cada ato vira o evento certo, com o efeito epistêmico certo:
 *  - afirmar: se quem fala sabe que é verdade, 'contar' (o ouvinte passa a saber); se o conteúdo é falso, 'mentir'
 *    (o ouvinte passa a crer no falso; o mundo não muda e ninguém passa a saber o falso);
 *  - prometer: compromisso de quem fala ('pretender' com o conteúdo) — ninguém passa a saber que vai acontecer;
 *  - perguntar: o ouvinte ganha a pressuposição da pergunta como hipótese ('supor'), não como saber;
 *  - silenciar: nada é transmitido; se o ouvinte desconfia, fica uma suspeita ('supor'), nunca saber;
 *  - suspeitar: hipótese própria.
 * `estatutoEpistemico` (MN-E03) separa verdade no mundo, saber e crença para conferir.
 */
export function atoDeFala(N, ato) {
  const { tipo, quem, para, conteudo, verdade = null, pressupoe = null, desconfia = false } = ato;
  switch (tipo) {
    case 'afirmar': if (verdade && verdade !== conteudo) return { evento: N.emitir('mentir', { agente: quem, paciente: para, fato: verdade, falso: conteudo }), efeito: 'crença falsa no ouvinte' };
      return { evento: N.emitir('contar', { agente: quem, paciente: para, fato: conteudo }), efeito: 'ouvinte sabe' };
    case 'prometer': return { evento: N.emitir('pretender', { agente: quem, fato: `promete:${conteudo}` }), efeito: 'compromisso de quem fala' };
    case 'perguntar': return { evento: pressupoe ? N.emitir('supor', { agente: para, fato: pressupoe }) : null, efeito: pressupoe ? 'pressuposição como hipótese no ouvinte' : 'nenhum' };
    case 'silenciar': return { evento: desconfia ? N.emitir('supor', { agente: para, fato: `suspeita:${conteudo}` }) : null, efeito: desconfia ? 'suspeita no ouvinte' : 'nada transmitido' };
    case 'suspeitar': return { evento: N.emitir('supor', { agente: quem, fato: conteudo }), efeito: 'hipótese própria' };
    default: throw new Error(`ato de fala desconhecido: ${tipo}`);
  }
}
