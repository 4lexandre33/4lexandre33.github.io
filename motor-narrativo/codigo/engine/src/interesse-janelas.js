/**
 * Motor narrativo — MN-Q05: mede ritmo, revelação, custo e interesse por janelas de capítulos, com pesos por gênero,
 * a partir dos eventos confirmados do núcleo (nada vem do texto). Cada cena é classificada: de risco (alguém pode sair
 * ferido ou algo de valor se perde), tranquila com função (sem risco, mas muda uma expectativa, uma relação ou o que
 * alguém sabe) ou tranquila vazia. Uma janela está estagnada quando nenhuma cena dela mudou expectativa, relação,
 * informação ou custo — e a recomendação para sair dela nunca é luta: só alavancas sem combate, na ordem dos pesos do
 * gênero. Uma janela de cenas calmas que mudam relações não é estagnada, por mais quieta que seja.
 */
const FORA = /fora_de_cena$/; const ABERTURA = new Set(['mudar_estado', 'iniciar_cena']);
const RISCO = new Set(['ferir', 'morrer', 'lutar', 'atacar']); const REVELA = new Set(['saber', 'contar', 'mentir', 'relatar', 'negar', 'descobrir', 'revelar']);
const CUSTO = new Set(['largar', 'perder', 'sacrificar', 'ferir', 'morrer']);
/* pesos por gênero das cinco medidas; um gênero desconhecido usa o neutro */
export const PESOS_INTERESSE = Object.freeze({
  neutro: { expectativa: 1, relacao: 1, revelacao: 1, custo: 1, risco: 1 },
  romance: { expectativa: 1, relacao: 2.2, revelacao: 1, custo: 1, risco: 0.4 },
  misterio: { expectativa: 1.2, relacao: 0.7, revelacao: 2.2, custo: 0.8, risco: 0.6 },
  drama: { expectativa: 1, relacao: 1.6, revelacao: 1, custo: 1.6, risco: 0.5 },
  aventura: { expectativa: 1.4, relacao: 0.8, revelacao: 1.1, custo: 1, risco: 1.5 },
  acao: { expectativa: 1.2, relacao: 0.5, revelacao: 0.8, custo: 1.2, risco: 2 },
  terror: { expectativa: 1.3, relacao: 0.6, revelacao: 1.4, custo: 1.4, risco: 1.4 },
});
/* o que fazer numa janela parada — nenhuma alavanca é combate */
const ALAVANCAS = { revelacao: 'revelar algo que alguém escondia', relacao: 'pôr uma relação à prova (confiança, dívida, ciúme)', expectativa: 'dar a um objetivo um prazo ou um obstáculo novo', custo: 'cobrar um preço por algo já conquistado' };
const efeitoDeRelacao = (e) => e.tipo === 'mudar_relacao' || (e.efeitos || []).some((f) => f.tipo === 'relacao');
const efeitoDeExpectativa = (e) => e.tipo === 'escolher' || e.tipo === 'consequencia' || e.tipo === 'resolver_cena' || (e.tipo === 'objetivo' && e.papeis?.estado !== 'ativo');
const efeitoDeCusto = (e) => CUSTO.has(e.tipo) || (e.efeitos || []).some((f) => (f.tipo === 'incrementa' && (f.fator ?? 1) < 0) || (f.tipo === 'dono' && f.objeto == null));
const efeitoDeRisco = (e) => RISCO.has(e.tipo) || (e.efeitos || []).some((f) => f.tipo === 'fisico');
const efeitoDeRevelacao = (e) => REVELA.has(e.tipo) || (e.efeitos || []).some((f) => f.tipo === 'sabe' || f.tipo === 'crenca');

export function medirInteresse(N, { genero = 'neutro', janela = 3, piso } = {}) {
  const pesos = PESOS_INTERESSE[genero] ?? PESOS_INTERESSE.neutro; const cenas = new Map();
  for (const e of N.eventos) { const c = e.instante?.cap; if (!(c >= 1) || FORA.test(e.tipo) || ABERTURA.has(e.tipo)) continue;
    const k = `${c}:${e.instante.cena ?? 0}`; if (!cenas.has(k)) cenas.set(k, { cap: c, cena: e.instante.cena ?? 0, eventos: 0, expectativa: 0, relacao: 0, revelacao: 0, custo: 0, risco: 0 });
    const s = cenas.get(k); s.eventos++; if (efeitoDeExpectativa(e)) s.expectativa++; if (efeitoDeRelacao(e)) s.relacao++; if (efeitoDeRevelacao(e)) s.revelacao++; if (efeitoDeCusto(e)) s.custo++; if (efeitoDeRisco(e)) s.risco++; }
  const lista = [...cenas.values()].sort((a, b) => a.cap - b.cap || a.cena - b.cena).map((s) => {
    const funcoes = ['expectativa', 'relacao', 'revelacao', 'custo'].filter((f) => s[f] > 0);
    const classe = s.risco ? 'risco' : funcoes.length ? 'tranquila-com-funcao' : 'tranquila-vazia';
    const interesse = +Object.entries(pesos).reduce((t, [f, p]) => t + p * Math.min(3, s[f]), 0).toFixed(2); return { ...s, funcoes, classe, interesse }; });
  /* janelas por número de capítulo (1–3, 4–6…): um capítulo sem cena em cena conta na janela e pesa como parado */
  const ultimo = Math.max(0, ...lista.map((s) => s.cap)); const janelas = [];
  for (let de = 1; de <= ultimo; de += janela) { const ate = Math.min(ultimo, de + janela - 1); const sc = lista.filter((s) => s.cap >= de && s.cap <= ate); const soma = (f) => sc.reduce((t, s) => t + s[f], 0);
    const mudou = ['expectativa', 'relacao', 'revelacao', 'custo'].filter((f) => soma(f) > 0); const interesse = +(sc.reduce((t, s) => t + s.interesse, 0) / Math.max(1, sc.length)).toFixed(2);
    janelas.push({ de, ate, cenas: sc.length, ritmo: +(soma('eventos') / Math.max(1, sc.length)).toFixed(2), revelacao: soma('revelacao'), custo: soma('custo'), relacao: soma('relacao'), expectativa: soma('expectativa'), risco: soma('risco'),
      tranquilasComFuncao: sc.filter((s) => s.classe === 'tranquila-com-funcao').length, tranquilasVazias: sc.filter((s) => s.classe === 'tranquila-vazia').length, interesse, mudou }); }
  const pisoEf = piso ?? 0; const decisoes = [];
  for (const j of janelas) { j.estagnada = j.mudou.length === 0 || j.interesse < pisoEf;
    if (j.estagnada) { const ordem = Object.keys(ALAVANCAS).sort((a, b) => pesos[b] - pesos[a]); j.recomendacoes = ordem.map((f) => ({ alavanca: f, acao: ALAVANCAS[f] }));
      decisoes.push({ janela: `${j.de}-${j.ate}`, decisao: 'estagnada', motivo: j.mudou.length ? `interesse ${j.interesse} abaixo do piso ${pisoEf}` : 'nenhuma cena mudou expectativa, relação, informação ou custo', efeito: `sugerir ${j.recomendacoes[0].alavanca} (sem combate)` }); } }
  return { genero: PESOS_INTERESSE[genero] ? genero : 'neutro', pesos, cenas: lista, janelas, decisoes };
}
