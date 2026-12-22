/**
 * Motor narrativo — v4.37 · P05-C: psicologia computacional multicamadas (seções 47 e 48).
 *
 * Cada camada tem estado próprio e muda na sua escala de tempo: um estímulo puxa a camada para longe da linha de base e
 * ela volta com a meia-vida dela (emoção volta em meio capítulo; humor em alguns; estado psicológico em semanas; traço,
 * valor e temperamento quase não se movem, só por acontecimento forte e repetido). As camadas não se misturam por conta
 * própria: o que liga uma à outra são regras explícitas (emoções viram humor; estresse que se acumula vira trauma; trauma
 * repetido desloca o temperamento) — e cada passagem fica no registro.
 *
 * Traços, valores e vieses entram na decisão, na fala e na estratégia, sempre com a explicação (as contribuições que
 * mais pesaram). Conflito interno: dois valores que apontam para lados opostos com força parecida viram dilema — hesita
 * quem é prudente; quem escolhe sacrifica um valor, e a dissonância sobe o estado psicológico e deixa arrependimento
 * possível. O crítico psicológico olha o contexto: agir contra o traço é aceitável quando a motivação basta.
 */

/** Camadas, escala e meia-vida em capítulos (Infinity = não volta sozinha). */
export const CAMADAS_PSIQUE = {
  temperamento: { escala: 'vida', meiaVida: Infinity, taxa: 0.02 },
  personalidade: { escala: 'vida', meiaVida: Infinity, taxa: 0.05 },
  valores: { escala: 'vida', meiaVida: Infinity, taxa: 0.05 },
  moralidade: { escala: 'vida', meiaVida: Infinity, taxa: 0.05 },
  identidade: { escala: 'arco', meiaVida: 200, taxa: 0.2 },
  crencas: { escala: 'arco', meiaVida: 120, taxa: 0.5 },
  necessidades: { escala: 'capitulo', meiaVida: 2, taxa: 1 },
  desejos: { escala: 'capitulo', meiaVida: 3, taxa: 1 },
  emocoes: { escala: 'cena', meiaVida: 0.5, taxa: 1 },
  humor: { escala: 'capitulo', meiaVida: 4, taxa: 0.3 },
  estadoPsicologico: { escala: 'arco', meiaVida: 20, taxa: 0.5 },
  habitos: { escala: 'arco', meiaVida: 60, taxa: 0.1 },
  medos: { escala: 'arco', meiaVida: 80, taxa: 0.5 },
  traumas: { escala: 'vida', meiaVida: 1000, taxa: 0.3 },
  vieses: { escala: 'vida', meiaVida: Infinity, taxa: 0.02 },
  autocontrole: { escala: 'cena', meiaVida: 1, taxa: 1 },
  memoriaEmocional: { escala: 'arco', meiaVida: 150, taxa: 0.4 },
  expectativas: { escala: 'capitulo', meiaVida: 5, taxa: 0.6 },
  adaptacao: { escala: 'arco', meiaVida: Infinity, taxa: 0.05 },
};
export const TRACOS_PSIQUE = ['ambicao', 'prudencia', 'curiosidade', 'empatia', 'impulsividade', 'agressividade', 'honestidade', 'lealdade', 'orgulho', 'disciplina', 'paciencia', 'sociabilidade', 'criatividade', 'risco', 'competitividade'];
export const VIESES = ['confirmacao', 'otimismo', 'aversaoPerda', 'ancoragem', 'statusQuo'];

const clamp = (x, a = -1, b = 1) => Math.max(a, Math.min(b, x));

/** perfil: { tracos, valores, temperamento, vieses, base:{camada:{chave:valor}} } — tudo opcional, com 0,5 / 0 neutros. */
export function criarPsique(perfil = {}, { nome = 'personagem' } = {}) {
  const base = {}, desvio = {}, ultimo = {}; const registro = [];
  for (const c of Object.keys(CAMADAS_PSIQUE)) { base[c] = { ...(perfil.base?.[c] || {}) }; desvio[c] = {}; ultimo[c] = {}; }
  Object.assign(base.personalidade, Object.fromEntries(TRACOS_PSIQUE.map((t) => [t, perfil.tracos?.[t] ?? 0.5])));
  Object.assign(base.valores, perfil.valores || {}); Object.assign(base.temperamento, { reatividade: 0.5, energia: 0.5, ...(perfil.temperamento || {}) });
  Object.assign(base.vieses, Object.fromEntries(VIESES.map((v) => [v, perfil.vieses?.[v] ?? 0.3])));
  base.autocontrole.reserva ??= 1; base.estadoPsicologico.estresse ??= 0; base.humor.valencia ??= 0;

  /** Valor da camada no capítulo `cap`: base + desvio que decai pela meia-vida (as camadas lentas guardam o deslocamento). */
  function ler(camada, chave, cap) {
    const C = CAMADAS_PSIQUE[camada]; const b = base[camada][chave] ?? 0; const d = desvio[camada][chave] ?? 0; if (!d) return +b.toFixed(4);
    const t = Math.max(0, cap - (ultimo[camada][chave] ?? cap)); const f = C.meiaVida === Infinity ? 1 : 0.5 ** (t / C.meiaVida);
    return +(b + d * f).toFixed(4);
  }
  /** Um estímulo na camada (multiplicado pela taxa dela): soma ao desvio atual já decaído. */
  function estimular(camada, chave, delta, cap, motivo = null) {
    const C = CAMADAS_PSIQUE[camada]; if (!C) throw new Error(`camada desconhecida: ${camada}`);
    const atual = ler(camada, chave, cap) - (base[camada][chave] ?? 0); const novo = atual + delta * C.taxa;
    if (C.meiaVida === Infinity) { base[camada][chave] = +clamp((base[camada][chave] ?? 0) + delta * C.taxa, -1, 1.5).toFixed(4); desvio[camada][chave] = 0; }
    else { desvio[camada][chave] = +novo.toFixed(4); ultimo[camada][chave] = cap; }
    registro.push({ cap, camada, chave, delta: +(delta * C.taxa).toFixed(4), motivo });
    return ler(camada, chave, cap);
  }
  /** Ligações explícitas entre camadas: uma emoção forte mexe no humor; estresse alto acumulado vira trauma; trauma repetido desloca o temperamento. */
  function sentir(emocao, intensidade, cap, motivo = null) {
    estimular('emocoes', emocao, intensidade, cap, motivo);
    const val = ['alegria', 'alivio', 'orgulho', 'esperanca'].includes(emocao) ? 1 : -1;
    estimular('humor', 'valencia', val * intensidade, cap, `emoção ${emocao}`);
    if (val < 0) estimular('estadoPsicologico', 'estresse', intensidade * 0.6, cap, `emoção ${emocao}`);
    if (val < 0 && ler('estadoPsicologico', 'estresse', cap) > 0.8) { estimular('traumas', motivo || emocao, 0.5, cap, 'estresse acumulado'); if (ler('traumas', motivo || emocao, cap) > 0.6) estimular('temperamento', 'reatividade', 0.5, cap, 'trauma repetido'); }
    estimular('memoriaEmocional', motivo || emocao, intensidade * val, cap, motivo);
  }
  const traco = (t, cap) => ler('personalidade', t, cap);
  const estado = (cap) => Object.fromEntries(Object.keys(CAMADAS_PSIQUE).map((c) => [c, Object.fromEntries([...new Set([...Object.keys(base[c]), ...Object.keys(desvio[c])])].map((k) => [k, ler(c, k, cap)]))]));
  return { nome, ler, estimular, sentir, traco, estado, get registro() { return registro; } };
}

/**
 * C-02 · decisão: cada opção diz quanto puxa por traço, por valor e por necessidade ({ tracos:{t:peso}, valores:{v:peso},
 * risco, ganho, perda }). Vieses mexem: aversão à perda pesa a perda, otimismo desconta o risco, status quo favorece 'manter'.
 * Devolve a escolha, a utilidade de cada opção e as contribuições que mais pesaram (a explicação).
 */
export function decidir(psi, opcoes, cap = 0, contexto = {}) {
  const ut = opcoes.map((o) => {
    const contrib = [];
    for (const [t, w] of Object.entries(o.tracos || {})) contrib.push([`traço ${t}`, w * (psi.traco(t, cap) - 0.5) * 2]);
    for (const [v, w] of Object.entries(o.valores || {})) contrib.push([`valor ${v}`, w * psi.ler('valores', v, cap)]);
    for (const [n, w] of Object.entries(o.necessidades || {})) contrib.push([`necessidade ${n}`, w * psi.ler('necessidades', n, cap)]);
    if (o.risco) contrib.push(['risco', -o.risco * (1 - psi.traco('risco', cap)) * (1 - psi.ler('vieses', 'otimismo', cap) * 0.5)]);
    if (o.perda) contrib.push(['viés aversão à perda', -o.perda * (1 + psi.ler('vieses', 'aversaoPerda', cap))]);
    if (o.ganho) contrib.push(['ganho', o.ganho * (0.5 + psi.traco('ambicao', cap) / 2)]);
    if (o.manter) contrib.push(['viés status quo', psi.ler('vieses', 'statusQuo', cap) * 0.5]);
    if (contexto.medo && o.enfrenta) contrib.push([`medo de ${contexto.medo}`, -psi.ler('medos', contexto.medo, cap)]);
    const u = contrib.reduce((s, [, x]) => s + x, 0);
    return { id: o.id, u: +u.toFixed(4), contribuicoes: contrib.map(([k, x]) => [k, +x.toFixed(4)]).sort((a, b) => Math.abs(b[1]) - Math.abs(a[1])) };
  }).sort((a, b) => b.u - a.u || (a.id < b.id ? -1 : 1));
  const [x] = ut; return { escolha: x.id, utilidades: ut.map((o) => [o.id, o.u]), porque: x.contribuicoes.slice(0, 3) };
}

/** C-02 · fala: o jeito de dizer sai dos traços e do estado do momento (registro, comprimento, rodeios, aspereza). */
export function estiloDeFala(psi, cap = 0) {
  const ag = psi.traco('agressividade', cap), so = psi.traco('sociabilidade', cap), pr = psi.traco('prudencia', cap), em = psi.traco('empatia', cap);
  const est = psi.ler('estadoPsicologico', 'estresse', cap), auto = psi.ler('autocontrole', 'reserva', cap);
  const aspereza = +clamp(ag * 0.8 + est * 0.4 - em * 0.3 - (auto - 0.5) * 0.2, 0, 1).toFixed(3);
  const rodeio = +clamp(pr * 0.6 + (1 - ag) * 0.2 - est * 0.2, 0, 1).toFixed(3);
  const extensao = so > 0.6 ? 'longa' : so < 0.4 ? 'curta' : 'média';
  const registro = aspereza > 0.5 ? 'ríspido' : rodeio > 0.55 ? 'cauteloso' : em > 0.65 ? 'acolhedor' : 'direto';
  return { registro, aspereza, rodeio, extensao, porque: [['agressividade', ag], ['empatia', em], ['prudência', pr], ['estresse', est]].map(([k, v]) => [k, +(+v).toFixed(3)]) };
}

/** C-02 · estratégia diante de um oponente: confrontar, negociar, enganar, esperar ou recuar — pela decisão acima. */
export function estrategia(psi, cap = 0, contexto = {}) {
  return decidir(psi, [
    { id: 'confrontar', tracos: { agressividade: 1, orgulho: 0.6, risco: 0.5 }, risco: 0.6, enfrenta: true },
    { id: 'negociar', tracos: { sociabilidade: 0.8, empatia: 0.6, paciencia: 0.4 } },
    { id: 'enganar', tracos: { criatividade: 0.6, ambicao: 0.5 }, valores: { honestidade: -1 } },
    { id: 'esperar', tracos: { paciencia: 1, prudencia: 0.8 }, manter: true },
    { id: 'recuar', tracos: { prudencia: 0.7, agressividade: -0.5 }, perda: 0.3 },
  ], cap, contexto);
}

/**
 * C-03 · conflito interno: valores incompatíveis puxando para opções opostas. Se as duas pesam quase igual (diferença
 * menor que `limiar`), é dilema: quem é prudente hesita (adia); senão escolhe e sacrifica o outro valor — a dissonância
 * sobe o estado psicológico e o registro guarda arrependimento possível. A motivação (necessidade, ameaça a alguém que
 * se ama) pode vencer a tendência: agir contra o traço fica explicado.
 */
export function conflitoInterno(psi, { cap = 0, opcoes, limiar = 0.15, motivacao = null }) {
  const d = decidir(psi, opcoes, cap); const [a, b] = d.utilidades; const dif = +(a[1] - (b?.[1] ?? -Infinity)).toFixed(4);
  const valoresDe = (id) => Object.entries(opcoes.find((o) => o.id === id)?.valores || {}).filter(([, w]) => w > 0).map(([v]) => v); // os valores que a opção perdida defendia
  if (b && dif < limiar) {
    const hesita = psi.traco('prudencia', cap) + psi.traco('paciencia', cap) > psi.traco('impulsividade', cap) + 0.7 && !motivacao;
    if (hesita) { psi.estimular('estadoPsicologico', 'estresse', 0.2, cap, 'hesitação'); return { tipo: 'dilema', resolucao: 'hesitou', opcoes: [a[0], b[0]], diferenca: dif, porque: d.porque }; }
    const sacrificado = valoresDe(b[0]).filter((v) => psi.ler('valores', v, cap) > 0);
    psi.estimular('estadoPsicologico', 'dissonancia', 0.4 * Math.max(1, sacrificado.length), cap, `sacrificou ${sacrificado.join(', ') || b[0]}`);
    return { tipo: 'dilema', resolucao: 'sacrificio', escolha: a[0], sacrificou: sacrificado.length ? sacrificado : [b[0]], diferenca: dif, arrependimentoPossivel: true, motivacao, porque: d.porque };
  }
  return { tipo: 'sem conflito', escolha: a[0], diferenca: dif, porque: d.porque };
}

/**
 * C-03 · crítico psicológico com contexto: uma ação contra um traço forte é "fora do personagem" só quando nada no
 * contexto a explica (motivação forte, emoção do momento, pressão social, autocontrole esgotado).
 * acao: { contra: { traco, sentido: -1|1 } }, contexto: { motivacao (0..1), emocao (0..1), pressao (0..1), fonte }.
 * v4.98 · P18-A-03: `contexto.fonte` ({ fonte, nome, intensidade, gatilho, deliberada }) é a fonte motivacional da ação
 * (fontes.js). Impulso, hábito e compulsão, as fontes que agem sem deliberar, explicam a ação contra o traço justamente
 * porque passam por cima dele: o hábito de quem é disciplinado, o impulso de quem é prudente. Fonte deliberada (dever,
 * medo de alguém, lealdade) entra como motivação comum.
 */
export function criticoPsicologico(psi, acao, contexto = {}, cap = 0) {
  const t = acao.contra?.traco; if (!t) return { ok: true, motivo: 'a ação não contraria traço' };
  const forca = Math.abs(psi.traco(t, cap) - 0.5) * 2; // 0 (neutro) .. 1 (extremo)
  if (forca < 0.4) return { ok: true, motivo: `${t} é um traço fraco nesta pessoa (${forca.toFixed(2)}): agir contra não é sair do personagem` };
  const f = contexto.fonte; const fi = f && f.intensidade > 0 ? f.intensidade : 0;
  // a fonte que não delibera vale por inteiro (e um pouco mais quando o autocontrole está gasto); a deliberada, como motivação
  const fonteExp = f && fi ? [[f.deliberada === false ? `${f.nome || f.fonte} (${f.gatilho || 'sem gatilho'})` : `motivação: ${f.nome || f.fonte} (${f.gatilho || 'sem gatilho'})`, f.deliberada === false ? Math.min(1, fi * (1.15 - psi.ler('autocontrole', 'reserva', cap) * 0.3)) : fi * 0.9]] : [];
  const explicacao = [...fonteExp, ['motivação', contexto.motivacao || 0], ['emoção do momento', (contexto.emocao || 0) * (1 - psi.ler('autocontrole', 'reserva', cap) * 0.5)], ['pressão social', (contexto.pressao || 0) * psi.traco('sociabilidade', cap)]].sort((a, b) => b[1] - a[1]);
  const peso = explicacao[0][1] + explicacao.slice(1).reduce((s, x) => s + x[1] * 0.3, 0);
  if (peso >= forca * 0.8) return { ok: true, motivo: `contraria ${t} (${forca.toFixed(2)}), explicado por ${explicacao[0][0]} (${explicacao[0][1].toFixed(2)})` };
  return { ok: false, codigo: 'PSI-FORA-DO-PERSONAGEM', motivo: `contraria ${t} (${forca.toFixed(2)}) sem motivo no contexto (maior: ${explicacao[0][0]} ${explicacao[0][1].toFixed(2)})` };
}

/** Adaptador: a psique a partir de um agente da obra (traços e necessidades que os agentes já têm). */
export function psiqueDoAgente(ag, { valores = {}, vieses } = {}) {
  return criarPsique({ tracos: { ...ag.tracos, risco: ag.tracos?.risco ?? ag.tracos?.toleranciaRisco ?? 0.5 }, valores: { honestidade: (ag.tracos?.honestidade ?? 0.5) - 0.5, lealdade: (ag.tracos?.lealdade ?? 0.5) - 0.5, ...valores }, vieses, base: { necessidades: { ...(ag.necessidades || {}) } } }, { nome: ag.nome });
}
