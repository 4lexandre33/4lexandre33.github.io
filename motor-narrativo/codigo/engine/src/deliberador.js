/**
 * Deliberador único (seção 147, P18-D-01): o mesmo caminho de decisão para personagem, criatura, agente coletivo e narrador.
 *
 *   fontes ativas → opções → avaliação por critérios → escolha, com a explicação (o que mais pesou) e o sacrifício
 *   (a melhor opção deixada de lado e o que ela tinha de melhor).
 *
 * O que muda entre os tipos de agente são os DADOS, não o caminho:
 *  - personagem: os 12 critérios de criterios.js, com pesos pelos traços; fontes motivacionais de fontes.js;
 *  - criatura: só os critérios de instinto (sucesso, risco, urgência, viabilidade, oportunidade): não pesa moral,
 *    reputação nem identidade;
 *  - coletivo: cada membro delibera com o próprio perfil e a regra do grupo (líder, voto, conselho) junta as escolhas;
 *  - narrador: não é personagem (seção 150): os critérios são os objetivos sobre a experiência do leitor (clareza,
 *    tensão, curiosidade, empatia, surpresa justa, pagamento de promessas), lidos da opção; as "fontes" são esses objetivos.
 *
 * Pontuação de cada opção: `base` (a pressão que vem de fora, como a urgência do enredo, ou a utilidade já calculada pelo
 * chamador) + `pesoCriterios` × nota dos critérios. Com `pesoCriterios = 0` a escolha é a de antes, e os critérios só
 * explicam: é assim que decidirArco, deliberarCena e o diálogo passam por aqui sem mudar o texto (o experimento
 * `deliberadorCriterios` liga o peso).
 *
 * Restrições duras vêm antes das preferências (ordem lexicográfica): a opção que viola um dever absoluto do agente
 * (`opcao.viola` ∩ `agente.deveres`) nunca vence por pontos; só é escolhida se todas violam, e isso fica dito.
 * Quando as duas melhores ficam a menos de `empate`, há dilema, registrado com o que foi sacrificado.
 * Módulo sem estado: cada chamada é pura.
 */
import { CRITERIOS, avaliarOpcao, estenderCriterios } from './criterios.js';

const r3 = (x) => +x.toFixed(3);
const num = (x, d) => (typeof x === 'number' && Number.isFinite(x) ? x : d);

export const TIPOS_DE_AGENTE = Object.freeze(['personagem', 'criatura', 'coletivo', 'narrador']);
export const REGRAS_COLETIVAS = Object.freeze(['lider', 'voto', 'conselho']);

/** Critérios de instinto: a criatura julga se dá certo, se é perigoso, se é agora e se consegue, nada mais. */
export const CRITERIOS_CRIATURA = Object.freeze(Object.fromEntries(['sucesso', 'risco', 'urgencia', 'viabilidade', 'oportunidade'].map((k) => [k, CRITERIOS[k]])));

/** Os objetivos do narrador sobre a experiência do leitor (seção 150), como critérios declarativos lidos da opção. */
export const CRITERIOS_NARRADOR = estenderCriterios({
  clareza: { nome: 'clareza', definicao: 'o leitor entende o que aconteceu', peso: 1.1, entrada: 'clareza', alto: 'o leitor entende o que se passou', baixo: 'o leitor ficaria perdido' },
  tensao: { nome: 'tensão', definicao: 'o leitor sente o que está em jogo', peso: 1, entrada: 'tensao', alto: 'mantém a tensão', baixo: 'afrouxa a tensão' },
  curiosidade: { nome: 'curiosidade', definicao: 'o leitor quer saber o que vem', peso: 0.9, entrada: 'curiosidade', alto: 'deixa uma pergunta no ar', baixo: 'não deixa pergunta' },
  empatia: { nome: 'empatia', definicao: 'o leitor se importa com quem age', peso: 0.9, entrada: 'empatia', alto: 'aproxima o leitor do personagem', baixo: 'afasta o leitor do personagem' },
  surpresaJusta: { nome: 'surpresa justa', definicao: 'surpreende com o que foi preparado', peso: 0.8, entrada: 'surpresa', alto: 'surpreende com o que foi preparado', baixo: 'surpreende sem preparo, ou não surpreende' },
  pagamento: { nome: 'pagamento de promessas', definicao: 'cumpre o que a história prometeu', peso: 1, entrada: 'pagamento', alto: 'paga uma promessa da história', baixo: 'deixa a promessa esperando' },
}, {});

/** Critérios de cada tipo de agente. */
export function criteriosDoTipo(tipo, criterios = CRITERIOS) {
  if (tipo === 'criatura') return CRITERIOS_CRIATURA;
  if (tipo === 'narrador') return criterios && criterios !== CRITERIOS ? criterios : CRITERIOS_NARRADOR; // P18-G-01: o diretor dramático passa os seus
  return criterios;
}

/** Valor a partir do qual vira dever absoluto (os padrões vão de −10 a 10). */
export const DEVER_MINIMO = 9;
/**
 * P18-D-03: os deveres absolutos do agente: os declarados (`agente.deveres`, nomes de valor ou de dever) e os valores que
 * ele preza no máximo (padrão ≥ DEVER_MINIMO). Quem tem verdade 9 não mente; quem tem piedade 9 não fere.
 */
export function deveresDe(agente) {
  const d = new Set(agente?.deveres || []);
  for (const [v, x] of Object.entries(agente?.padroes || {})) if (typeof x === 'number' && x >= DEVER_MINIMO) d.add(v);
  return [...d].sort();
}
/** Os deveres que uma opção fere: os marcados nela (`viola`) e os valores que ela contraria com força total (valor ≤ −1). */
export function violacoesDe(opcao, deveres) {
  const set = new Set(deveres || []); const out = new Set((opcao?.viola || []).filter((x) => set.has(x)));
  for (const [v, w] of Object.entries(opcao?.valores || {})) if (w <= -1 && set.has(v)) out.add(v);
  return [...out].sort();
}

/** A fonte ativa que explica uma opção: a declarada na opção, ou a mais forte do agente que move aquela categoria. */
function fonteDaOpcao(o, fontes) {
  if (o.fonte) return typeof o.fonte === 'string' ? { fonte: o.fonte, intensidade: null, gatilho: null } : o.fonte;
  const f = (fontes || []).filter((x) => !x.categorias || !o.categoria || x.categorias.includes(o.categoria)).sort((a, b) => num(b.intensidade, 0) - num(a.intensidade, 0) || String(a.fonte).localeCompare(String(b.fonte)))[0];
  return f ? { fonte: f.fonte, intensidade: num(f.intensidade, null), gatilho: f.gatilho ?? null } : null;
}

/**
 * Deliberação de um agente individual (personagem, criatura ou narrador).
 * `agente`: { nome, tracos, padroes, desejos, ser, recursos, confianca, deveres[] } (o narrador só precisa do nome).
 * `opcoes`: [{ descricao, categoria, fonte?, viola?[], ...campos que os critérios leem }].
 * `opt`: { tipo, criterios, fontes[{fonte, intensidade, gatilho, categorias?}], base[] (um número por opção),
 *          pesoCriterios (1), empate (0,03) }.
 */
export function deliberar(agente, opcoes, { tipo = 'personagem', criterios, fontes = [], base = null, pesoCriterios = 1, empate = 0.03 } = {}) {
  if (!TIPOS_DE_AGENTE.includes(tipo) || tipo === 'coletivo') throw new Error(`deliberar: tipo ${tipo} (o coletivo usa deliberarColetivo)`);
  const crit = criteriosDoTipo(tipo, criterios); const deveres = tipo === 'narrador' ? [...(agente?.deveres || [])].sort() : deveresDe(agente); // o narrador não tem valores, só as restrições que nunca quebra
  const avs = (opcoes || []).map((o, i) => {
    const av = avaliarOpcao(o, tipo === 'narrador' ? { tracos: {} } : agente || {}, { criterios: crit });
    const viola = violacoesDe(o, deveres); const b = num(base?.[i], 0);
    return { ordem: i, descricao: o.descricao ?? String(i), categoria: o.categoria ?? null, fonte: fonteDaOpcao(o, fontes), viola, base: r3(b), nota: av.nota, pontos: r3(b + pesoCriterios * av.nota), aFavor: av.aFavor, contra: av.contra, explicacao: av.explicacao, criterios: av.criterios };
  });
  if (!avs.length) return { tipo, quem: agente?.nome ?? null, escolha: null, ranking: [], explicacao: 'nenhuma opção', sacrificio: null, dilema: null, recusadasPorDever: [], todasViolam: false };
  // restrições duras primeiro: quem viola dever absoluto vai para o fim, por mais pontos que tenha
  const rank = [...avs].sort((a, b) => (a.viola.length > 0) - (b.viola.length > 0) || b.pontos - a.pontos || a.ordem - b.ordem);
  const [x, y] = rank; const recusadas = avs.filter((o) => o.viola.length).map((o) => ({ descricao: o.descricao, viola: o.viola, pontos: o.pontos }));
  const todasViolam = x.viola.length > 0;
  const venceriaPorPontos = [...avs].sort((a, b) => b.pontos - a.pontos || a.ordem - b.ordem)[0];
  // o que mais pesou: a pressão de fora (base) e os critérios a favor da escolhida
  const pesou = [];
  if (base && y && Math.abs(x.base - y.base) >= Math.abs(pesoCriterios * (x.nota - y.nota))) pesou.push(`a pressão ${x.base >= y.base ? 'a favor' : 'contra'} (${x.base} × ${y.base})`);
  for (const id of x.aFavor) pesou.push(x.criterios[id].explicacao);
  if (fonteDaOpcao(opcoes[x.ordem], fontes)?.fonte) pesou.unshift(`move: ${x.fonte.fonte}`);
  if (!todasViolam && venceriaPorPontos !== x) pesou.push(`${venceriaPorPontos.descricao} teria mais pontos, mas fere ${venceriaPorPontos.viola.join(', ')}`);
  if (todasViolam) pesou.push('todas as opções ferem um dever: ficou a que mais vale');
  // o sacrifício: a melhor opção deixada de lado e o critério em que ela era melhor
  let sacrificio = null;
  if (y) { let m = -Infinity; let crit2 = null; for (const id of Object.keys(y.criterios)) { const d = (y.criterios[id].nota - x.criterios[id].nota) * y.criterios[id].peso; if (d > m) { m = d; crit2 = id; } } sacrificio = { descricao: y.descricao, perdeu: m > 0.01 ? `${y.criterios[crit2].nome}: ${y.criterios[crit2].explicacao}` : (y.viola.length ? `fere ${y.viola.join(', ')}` : 'pouco: valiam quase o mesmo'), diferenca: r3(x.pontos - y.pontos) }; }
  const dilema = y && !y.viola.length && !x.viola.length && x.pontos - y.pontos < empate ? { opcoes: [x.descricao, y.descricao], diferenca: r3(x.pontos - y.pontos), escolha: x.descricao, sacrificio: y.descricao } : null;
  return { tipo, quem: agente?.nome ?? null, escolha: x.descricao, indice: x.ordem, ranking: rank.map((o) => ({ descricao: o.descricao, indice: o.ordem, pontos: o.pontos, nota: o.nota, base: o.base, fonte: o.fonte?.fonte ?? null, viola: o.viola })), avaliacoes: avs,
    explicacao: pesou.join('; ') || x.explicacao, sacrificio, dilema, recusadasPorDever: recusadas, todasViolam };
}

/**
 * Deliberação de um agente coletivo (seção 151): cada membro delibera com o próprio perfil; a regra junta.
 *  - lider: vale a escolha do líder (`grupo.lider`, ou o primeiro membro);
 *  - voto: a mais votada (empate: a de mais pontos somados, depois a ordem);
 *  - conselho: soma dos pontos de cada membro, pesada pelo peso dele (`membro.peso`, padrão 1).
 * `grupo`: { nome, regra, lider, missao, membros: [{ id, agente, peso }] }. A missão do grupo pode entrar como `base`.
 */
export function deliberarColetivo(grupo, opcoes, opt = {}) {
  const regra = grupo?.regra || 'voto'; if (!REGRAS_COLETIVAS.includes(regra)) throw new Error(`regra coletiva desconhecida: ${regra}`);
  const membros = grupo?.membros || []; if (!membros.length) throw new Error(`coletivo ${grupo?.nome || ''} sem membros`);
  const porMembro = membros.map((m) => ({ id: m.id, peso: num(m.peso, 1), d: deliberar(m.agente, opcoes, { ...opt, tipo: 'personagem' }) }));
  const votos = {}; const soma = {};
  for (const m of porMembro) { votos[m.d.escolha] = (votos[m.d.escolha] || 0) + 1; for (const r of m.d.ranking) soma[r.indice] = (soma[r.indice] || 0) + m.peso * (r.viola.length ? -1 : r.pontos); }
  let indice;
  if (regra === 'lider') indice = (porMembro.find((m) => m.id === grupo.lider) || porMembro[0]).d.indice;
  else if (regra === 'voto') indice = opcoes.map((o, i) => i).sort((a, b) => (votos[opcoes[b].descricao] || 0) - (votos[opcoes[a].descricao] || 0) || soma[b] - soma[a] || a - b)[0];
  else indice = opcoes.map((o, i) => i).sort((a, b) => soma[b] - soma[a] || a - b)[0];
  const escolha = opcoes[indice].descricao;
  const contra = porMembro.filter((m) => m.d.escolha !== escolha).map((m) => ({ id: m.id, queria: m.d.escolha }));
  const segunda = opcoes.map((o, i) => i).filter((i) => i !== indice).sort((a, b) => soma[b] - soma[a] || a - b)[0];
  return { tipo: 'coletivo', quem: grupo.nome ?? null, regra, escolha, indice, votos, pontos: Object.fromEntries(Object.entries(soma).map(([i, v]) => [opcoes[i].descricao, r3(v)])),
    explicacao: regra === 'lider' ? `decidiu ${grupo.lider || porMembro[0].id}, que lidera` : regra === 'voto' ? `${votos[escolha] || 0} de ${membros.length} votos` : `o conselho somou ${r3(soma[indice])} pontos`,
    sacrificio: segunda != null ? { descricao: opcoes[segunda].descricao, perdeu: `${r3(soma[segunda])} pontos no grupo` } : null, contrarios: contra, membros: porMembro.map((m) => ({ id: m.id, escolha: m.d.escolha, explicacao: m.d.explicacao })) };
}

/** Uma frase para a decisão (para o registro e para quem quiser narrar). */
export function lerDeliberacao(d) {
  if (!d?.escolha) return 'não havia o que escolher';
  const quem = d.quem || (d.tipo === 'narrador' ? 'o narrador' : 'alguém');
  const sac = d.sacrificio ? `, deixando de lado ${d.sacrificio.descricao} (${d.sacrificio.perdeu})` : '';
  return `${quem} escolheu ${d.escolha}${sac}: ${d.explicacao}${d.dilema ? ' — foi um dilema' : ''}.`;
}
