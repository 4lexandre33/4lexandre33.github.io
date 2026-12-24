/**
 * Motor narrativo — MN-G01: curvas dramáticas por gênero, arco, capítulo e cena, com recuperação.
 * Cada gênero tem uma SEQUÊNCIA de funções dramáticas própria (não só alvos numéricos): o mistério anda por crime,
 * pergunta, pistas, pista falsa, suspeito e revelação; a aventura por chamado, partida, obstáculo, perda, recuperação e
 * clímax físico. Cada função tem intensidade e tipo. O plano distribui as funções pelos capítulos na ordem do gênero,
 * dá a tensão-alvo de cada capítulo, divide o capítulo em cenas (ação → reação) e põe uma cena de respiro depois de
 * cada pico. `recuperar` replaneja o resto quando um capítulo entregou menos que o alvo: a função não cumprida não some,
 * vai para o capítulo seguinte, e a curva adiante é refeita sem passar do clímax. Puro: nada guardado no módulo.
 */
const F = (funcao, intensidade, tipo) => ({ funcao, intensidade, tipo });
export const SEQUENCIAS_GENERO = Object.freeze({
  misterio: [F('crime', 0.6, 'incidente'), F('pergunta', 0.4, 'curiosidade'), F('investigacao', 0.45, 'descoberta'), F('pista', 0.5, 'descoberta'), F('pista_falsa', 0.55, 'reversao'), F('suspeito', 0.6, 'suspense'), F('confronto_com_suspeito', 0.75, 'conflito'), F('revelacao', 0.95, 'climax'), F('reinterpretacao', 0.4, 'consequencia')],
  aventura: [F('chamado', 0.4, 'incidente'), F('partida', 0.45, 'comprometimento'), F('obstaculo', 0.6, 'conflito'), F('aliado', 0.4, 'relacao'), F('perigo', 0.75, 'conflito'), F('perda', 0.8, 'reversao'), F('recuperacao', 0.45, 'respiro'), F('climax_fisico', 1, 'climax'), F('retorno', 0.3, 'consequencia')],
  romance: [F('encontro', 0.4, 'incidente'), F('atracao', 0.45, 'relacao'), F('obstaculo_interno', 0.55, 'conflito'), F('aproximacao', 0.5, 'relacao'), F('ruptura', 0.8, 'reversao'), F('saudade', 0.5, 'respiro'), F('grande_gesto', 0.9, 'climax'), F('uniao', 0.4, 'consequencia')],
  terror: [F('normalidade', 0.2, 'estabelecimento'), F('sinal', 0.45, 'suspense'), F('negacao', 0.4, 'suspense'), F('ameaca', 0.65, 'conflito'), F('isolamento', 0.7, 'suspense'), F('perseguicao', 0.9, 'conflito'), F('confronto', 1, 'climax'), F('sobrevivencia', 0.5, 'consequencia')],
});
const LIMIAR_PICO = 0.7;
function distribuir(seq, capitulos) { const out = []; for (let c = 0; c < capitulos; c++) { const i = Math.min(seq.length - 1, Math.floor((c * seq.length) / capitulos)); out.push(seq[i]); } return out; }
function cenasDoCapitulo(f, n) { const cenas = []; for (let s = 0; s < n; s++) { const fim = s === n - 1; cenas.push({ papel: fim ? 'reacao' : s === 0 ? 'abertura' : 'acao', funcao: f.funcao, tensao: +(f.intensidade * (fim ? 0.6 : s === 0 ? 0.8 : 1)).toFixed(3) }); }
  if (f.intensidade >= LIMIAR_PICO) cenas.push({ papel: 'respiro', funcao: f.funcao, tensao: +(f.intensidade * 0.35).toFixed(3), motivo: 'recuperação depois do pico' }); return cenas; }
export function planejarCurvas({ genero, capitulos, cenasPorCapitulo = 3 }) {
  const seq = SEQUENCIAS_GENERO[genero]; if (!seq) throw new Error(`gênero sem sequência: ${genero} (conhecidos: ${Object.keys(SEQUENCIAS_GENERO).join(', ')})`);
  if (!(capitulos >= seq.length)) throw new Error(`${genero} pede pelo menos ${seq.length} capítulos para a sequência inteira`);
  const funcs = distribuir(seq, capitulos);
  const caps = funcs.map((f, i) => ({ capitulo: i + 1, funcao: f.funcao, tipo: f.tipo, tensaoAlvo: f.intensidade, cenas: cenasDoCapitulo(f, cenasPorCapitulo) }));
  return { genero, capitulos: caps, sequencia: seq.map((f) => f.funcao), arco: { climax: caps.find((c) => c.tipo === 'climax').capitulo } };
}
/** replaneja do capítulo seguinte em diante quando o capítulo `cap` entregou `tensaoMedida` e talvez não cumpriu a função */
export function recuperar(plano, cap, { tensaoMedida, funcaoCumprida = true }) {
  const seq = SEQUENCIAS_GENERO[plano.genero]; const feito = plano.capitulos.slice(0, cap); const restantes = plano.capitulos.length - cap;
  const cumpridas = new Set(feito.filter((c, i) => i < cap - 1 || funcaoCumprida).map((c) => c.funcao));
  let faltam = seq.filter((f) => !cumpridas.has(f.funcao)); if (faltam.length > restantes) faltam = faltam.filter((f, i) => f.tipo === 'climax' || f.tipo === 'consequencia' || i < restantes - 2).slice(0, restantes);
  const deficit = Math.max(0, plano.capitulos[cap - 1].tensaoAlvo - tensaoMedida);
  const novos = distribuir(faltam, restantes).map((f, i) => { const alvo = f.tipo === 'climax' ? f.intensidade : Math.min(0.95, +(f.intensidade + (i === 0 ? deficit * 0.5 : 0)).toFixed(3)); return { capitulo: cap + i + 1, funcao: f.funcao, tipo: f.tipo, tensaoAlvo: alvo, cenas: cenasDoCapitulo({ ...f, intensidade: alvo }, plano.capitulos[0].cenas.filter((c) => c.papel !== 'respiro').length), replanejado: true }; });
  return { ...plano, capitulos: [...feito.map((c, i) => (i === cap - 1 ? { ...c, realizado: { tensaoMedida, funcaoCumprida } } : c)), ...novos], recuperacao: { aPartirDe: cap + 1, deficit: +deficit.toFixed(3), adiada: funcaoCumprida ? null : plano.capitulos[cap - 1].funcao } };
}
