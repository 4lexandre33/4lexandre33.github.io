/**
 * Motor narrativo — MN-O02: deliberação por crenças, desejos e intenções com utilidade, só entre alternativas factíveis.
 * Cada alternativa declara requisitos (o que precisa ser verdade para tentar: saber um fato, ter um recurso, estar vivo,
 * estar no lugar), o ganho para cada desejo, o risco (probabilidade de dar errado e o que se perde) e o preço (o que
 * custa com certeza). Primeiro as infactíveis saem, cada uma com o requisito que falhou; depois a utilidade ordena as
 * restantes pelos valores da ficha. Cada alternativa avaliada leva a conta inteira, para a explicação.
 * Requisito: { tipo: 'sabe'|'recurso'|'vivo'|'no_lugar', fato?, recurso?, minimo?, lugar? }.
 */
export const ACOES_SOCIAIS = Object.freeze(['mentir', 'negociar', 'recusar', 'esperar', 'confrontar']);
export function deliberarBDI(N, quem, ficha, alternativas, { aversaoRisco = null, confianca = null } = {}) {
  const id = typeof quem === 'string' && quem.startsWith('ent_') ? quem : N.pers(quem); const E = N.estado;
  const desejo = (k) => (ficha.ler('valores')?.[k] ?? ficha.ler('necessidades')?.[k] ?? 50) / 100;
  const medo = aversaoRisco ?? (1 - (ficha.ler('autocontrole') ?? 50) / 100) * 0.5 + 0.5; // quem tem pouco autocontrole pesa mais o risco
  const atende = (r) => { switch (r.tipo) { case 'sabe': return N.sabe(quem, r.fato) || N.sabe(id, r.fato); case 'recurso': return (Number(E.estado?.[id]?.[r.recurso]) || 0) >= (r.minimo ?? 1); case 'vivo': return E.fisico?.[id]?.vivo !== false; case 'confia': return !!confianca && confianca.de(quem, r.em) >= (r.minimo ?? 50); /* MN-G03 */ case 'no_lugar': return E.local?.[id] === (N.lugarId?.(r.lugar) ?? r.lugar); default: return false; } };
  const avaliadas = alternativas.map((a) => { const faltam = (a.requisitos || []).filter((r) => !atende(r));
    if (faltam.length) return { acao: a.acao, factivel: false, requisitosQueFaltam: faltam };
    const ganhos = Object.entries(a.ganho || {}).map(([k, v]) => ({ desejo: k, valor: v, peso: desejo(k), contribui: +(v * desejo(k)).toFixed(3) }));
    const risco = a.risco ? +(a.risco.probabilidade * a.risco.perda * medo).toFixed(3) : 0; const preco = a.preco?.valor ?? 0;
    const utilidade = +(ganhos.reduce((s, g) => s + g.contribui, 0) - risco - preco).toFixed(3);
    return { acao: a.acao, tipo: a.tipo ?? null, factivel: true, requisitos: a.requisitos || [], ganhos, risco: { ...(a.risco || {}), custoEsperado: risco }, preco: { ...(a.preco || {}), valor: preco }, utilidade }; });
  const factiveis = avaliadas.filter((x) => x.factivel).sort((a, b) => b.utilidade - a.utilidade || (a.acao < b.acao ? -1 : 1));
  return { quem: id, escolhida: factiveis[0]?.acao ?? null, intencao: factiveis[0] ? { acao: factiveis[0].acao, porque: factiveis[0] } : null, factiveis, infactiveis: avaliadas.filter((x) => !x.factivel) };
}

/**
 * MN-F03 · gera as alternativas de um agente a partir do objetivo, das intenções, das crenças e do custo, e delibera.
 * Cada maneira do catálogo declara a premissa (o que o agente precisa acreditar para sequer pensar nela) e os requisitos
 * (o que precisa ser verdade para tentar). Sem a crença, a maneira não é gerada e fica em `naoConsiderou` com o motivo;
 * com a crença mas sem o requisito, é gerada e sai como infactível. Intenção já assumida dá bônus declarado. O plano
 * escolhido leva a cadeia objetivo → maneira → crença que a sustentou → conta de utilidade.
 * Catálogo: { [tipoObjetivo]: [{ maneira, tipo, premissa?: fato, requisitos?, ganho, risco?, preco? }] }; `{alvo}` é trocado.
 */
export const MANEIRAS_PADRAO = Object.freeze({
  obter: [
    { maneira: 'comprar {alvo}', tipo: 'negociar', requisitos: [{ tipo: 'recurso', recurso: 'dinheiro', minimo: 5 }], ganho: { seguranca: 4 }, preco: { valor: 2, descricao: 'o dinheiro' } },
    { maneira: 'subornar o guarda de {alvo}', tipo: 'negociar', premissa: 'guarda_de_{alvo}_aceita_suborno', requisitos: [{ tipo: 'recurso', recurso: 'dinheiro', minimo: 2 }], ganho: { liberdade: 5 }, risco: { probabilidade: 0.2, perda: 4, descricao: 'ser denunciado' }, preco: { valor: 1, descricao: 'propina' } },
    { maneira: 'pegar {alvo} pela passagem secreta', tipo: 'mentir', premissa: 'passagem_secreta_ate_{alvo}', ganho: { liberdade: 6 }, risco: { probabilidade: 0.3, perda: 3, descricao: 'ser visto' } },
    { maneira: 'exigir {alvo} à força', tipo: 'confrontar', requisitos: [{ tipo: 'vivo' }], ganho: { liberdade: 4 }, risco: { probabilidade: 0.7, perda: 8, descricao: 'apanhar' } },
    { maneira: 'esperar uma chance de ter {alvo}', tipo: 'esperar', ganho: { seguranca: 1 }, preco: { valor: 0.5, descricao: 'tempo' } },
  ],
});
export function gerarAlternativas(N, quem, ficha, objetivo, { catalogo = MANEIRAS_PADRAO, bonusIntencao = 1 } = {}) {
  const troca = (s) => (typeof s === 'string' ? s.replaceAll('{alvo}', objetivo.alvo) : s); const fundo = (x) => JSON.parse(JSON.stringify(x), (k, v) => troca(v));
  const intencoes = new Set(ficha.ler('intencoes') || []); const geradas = []; const naoConsiderou = [];
  for (const m0 of catalogo[objetivo.tipo] || []) { const m = fundo(m0);
    if (m.premissa && !N.sabe(quem, m.premissa)) { naoConsiderou.push({ maneira: m.maneira, motivo: 'não acredita na premissa', premissa: m.premissa }); continue; }
    const comIntencao = intencoes.has(m.tipo) || intencoes.has(m.maneira); const ganho = { ...m.ganho }; if (comIntencao) ganho.intencao = bonusIntencao * 100 / 100;
    geradas.push({ acao: m.maneira, tipo: m.tipo, requisitos: m.requisitos || [], ganho, risco: m.risco, preco: m.preco, origem: { objetivo, premissa: m.premissa || null, intencao: comIntencao } }); }
  const d = deliberarBDI(N, quem, ficha, geradas); const porAcao = Object.fromEntries(geradas.map((g) => [g.acao, g.origem]));
  const plano = d.escolhida ? { objetivo, maneira: d.escolhida, sustentadaPor: porAcao[d.escolhida].premissa, intencao: porAcao[d.escolhida].intencao, conta: d.intencao.porque } : null;
  return { ...d, geradas: geradas.map((g) => g.acao), naoConsiderou, plano };
}

/**
 * MN-O08 · experiência, medo, confiança e autocontrole na escolha. Para alternativas que dependem de outra pessoa
 * (`dependeDe`), o agente estima o risco de ser traído a partir do que ele tem: a experiência com traições (ficha.experiencia
 * .traicao), a confiança atual nela (criarConfianca) e o medo (ficha.medos inclui 'traicao'). Isso só muda a ESTIMATIVA
 * (crença), nunca o que ele sabe: a escolha continua sem onisciência, e pode errar (desconfiar de quem era leal).
 * Alternativas impulsivas pesam menos para quem tem autocontrole alto. Devolve a decisão com a estimativa usada.
 */
export function escolherComExperiencia(N, quem, ficha, alternativas, { confianca = null } = {}) {
  const exp = (ficha.ler('experiencia')?.traicao ?? 0) / 100; const medo = (ficha.ler('medos') || []).includes('traicao') ? 0.2 : 0; const auto = (ficha.ler('autocontrole') ?? 50) / 100;
  const estimativas = {};
  const ajustadas = alternativas.map((a) => { let x = { ...a };
    if (a.dependeDe) { const conf = confianca ? confianca.de(quem, a.dependeDe) / 100 : 0.5; const p = +Math.min(0.95, 0.1 + exp * 0.6 * (1 - conf) + medo).toFixed(3); estimativas[a.acao] = { dependeDe: a.dependeDe, probTraicao: p, base: { experiencia: exp, confianca: conf, medo } }; x = { ...x, risco: { probabilidade: p, perda: a.perdaSeTraido ?? 5, descricao: `ser traído por ${a.dependeDe}` } }; }
    if (a.impulsiva) x = { ...x, preco: { valor: (a.preco?.valor ?? 0) + auto * 2, descricao: 'contra o autocontrole' } }; return x; });
  const d = deliberarBDI(N, quem, ficha, ajustadas, { confianca }); return { ...d, estimativas };
}
