/**
 * Motor narrativo — v5.46 · P11-E: revisão transacional (confirmar depois de validar).
 * `revisarEConfirmar({ nucleo, rascunho, emitirEventos, validar, revisar, replanejar, orcamento })`:
 * 1. abre a transação: os eventos do rascunho são emitidos como transacionais e ficam pendentes no núcleo;
 * 2. valida o texto. Se houver contradição, revisa (até `orcamento` revisões) e valida de novo;
 * 3. só com o texto revisado validado sem contradição, o núcleo confirma os eventos;
 * (MN-D07) se `revisar` devolver { rascunho } em vez de texto, a ação mudou: os pendentes são descartados e os eventos do
 *    rascunho novo são emitidos, e é sobre eles que a confirmação acontece.
 * 4. se o orçamento acabar com contradição, descarta tudo (nada é confirmado) e pede um novo plano a `replanejar`.
 * Devolve o texto final ou null, o estado (confirmado ou replanejar) e o registro de cada rodada.
 */
export function revisarEConfirmar({ nucleo, rascunho, emitirEventos, validar, revisar, replanejar = null, orcamento = 2 }) {
  const antes = nucleo.totalEventos(); emitirEventos(nucleo, rascunho); // transacionais: pendentes
  if (nucleo.totalEventos() !== antes) throw new Error('emitirEventos precisa emitir com { transacional: true }');
  let texto = rascunho.texto; const rodadas = []; let v = validar(texto, rascunho); rodadas.push({ rodada: 0, contradicoes: v.contradicoes });
  for (let k = 1; v.contradicoes.length && k <= orcamento; k++) {
    const r = revisar(texto, v.contradicoes, k, rascunho);
    // MN-D07: revisão que muda a ação devolve { rascunho } com outros eventos: descarta os pendentes e emite os novos (efeitos recalculados)
    if (r && typeof r === 'object' && r.rascunho) { nucleo.descartar(); rascunho = r.rascunho; emitirEventos(nucleo, rascunho); texto = r.rascunho.texto; rodadas.push({ rodada: k, acaoMudou: true }); }
    else texto = r;
    v = validar(texto, rascunho); rodadas.push({ rodada: k, contradicoes: v.contradicoes }); }
  if (!v.contradicoes.length) { nucleo.confirmar(); return { estado: 'confirmado', texto, eventosConfirmados: nucleo.totalEventos() - antes, rodadas }; }
  nucleo.descartar(); const novoPlano = replanejar ? replanejar(rascunho, v.contradicoes) : null;
  return { estado: 'replanejar', texto: null, eventosConfirmados: 0, contradicoesRestantes: v.contradicoes, novoPlano, rodadas };
}
