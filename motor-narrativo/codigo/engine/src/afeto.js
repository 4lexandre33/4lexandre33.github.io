/**
 * Afeto — emoção, humor e temperamento de cada personagem (Parte 23, faixa 159).
 *
 * 1. Avaliação (Scherer): todo evento é medido por novidade, relevância para um objetivo (e para o nível dele na
 *    hierarquia ser → ação), quem causou, se dá para lidar (controle) e se é justo (padrões morais).
 * 2. Famílias de emoção (Ortony, Clore & Collins — OCC): por evento (alegria, tristeza, esperança, medo, alívio,
 *    decepção), por agente (orgulho, vergonha, culpa, admiração, reprovação, gratidão, raiva), pelos outros
 *    (alegrar-se por, pena, inveja) e por objeto (afeto, aversão). Mais surpresa, frustração e determinação.
 * 3. Três tempos (ALMA, Gebhard): emoção (dura a cena e decai), humor (valência, ativação e domínio; muda devagar
 *    e volta ao temperamento) e temperamento (fixo, vem do perfil do personagem).
 * 4. Regulação (Gross): cada temperamento tem um jeito de lidar — esconder, reinterpretar, desviar a atenção,
 *    mudar a situação. A regulação muda o que aparece por fora, não o que se sente por dentro.
 * 5. Emoção com alvo vira relação: raiva de alguém baixa a confiança, gratidão sobe o afeto…
 *
 * Todos os textos deste arquivo foram escritos para o motor (banco próprio).
 */

/** Catálogo das emoções: valência, ativação e domínio (espaço PAD), família OCC e o que cada uma faz. */
import { exporEstado, escalarRng } from './serializacao.js';
export const EMOCOES = {
  alegria: { nome: 'alegria', fam: 'evento', pad: [0.8, 0.5, 0.4], adj: 'contente' },
  tristeza: { nome: 'tristeza', fam: 'evento', pad: [-0.7, -0.3, -0.4], adj: 'triste' },
  esperanca: { nome: 'esperança', fam: 'evento', pad: [0.5, 0.2, 0.1], adj: 'esperançoso' },
  medo: { nome: 'medo', fam: 'evento', pad: [-0.7, 0.7, -0.6], adj: 'com medo' },
  alivio: { nome: 'alívio', fam: 'evento', pad: [0.6, -0.4, 0.2], adj: 'aliviado' },
  decepcao: { nome: 'decepção', fam: 'evento', pad: [-0.6, -0.2, -0.3], adj: 'decepcionado' },
  frustracao: { nome: 'frustração', fam: 'evento', pad: [-0.5, 0.5, 0.1], adj: 'frustrado' },
  surpresa: { nome: 'surpresa', fam: 'evento', pad: [0.1, 0.8, 0], adj: 'surpreso' },
  determinacao: { nome: 'teimosia', fam: 'evento', pad: [0.2, 0.6, 0.6], adj: 'decidido' },
  orgulho: { nome: 'orgulho', fam: 'agente', pad: [0.6, 0.4, 0.6], adj: 'orgulhoso' },
  vergonha: { nome: 'vergonha', fam: 'agente', pad: [-0.6, 0.4, -0.6], adj: 'envergonhado' },
  culpa: { nome: 'culpa', fam: 'agente', pad: [-0.6, 0.2, -0.4], adj: 'culpado' },
  admiracao: { nome: 'admiração', fam: 'agente', pad: [0.5, 0.3, -0.1], adj: 'admirado' },
  reprovacao: { nome: 'desaprovação', fam: 'agente', pad: [-0.4, 0.3, 0.3], adj: 'contrariado' },
  gratidao: { nome: 'gratidão', fam: 'agente', pad: [0.6, 0.2, 0.1], adj: 'grato' },
  raiva: { nome: 'raiva', fam: 'agente', pad: [-0.6, 0.8, 0.5], adj: 'furioso' },
  alegrarPor: { nome: 'alegria pelo outro', fam: 'outros', pad: [0.5, 0.3, 0.2], adj: 'feliz pelo outro' },
  pena: { nome: 'pena', fam: 'outros', pad: [-0.4, -0.1, 0.1], adj: 'com pena' },
  inveja: { nome: 'inveja', fam: 'outros', pad: [-0.5, 0.3, -0.2], adj: 'com inveja' },
  afeto: { nome: 'carinho', fam: 'objeto', pad: [0.6, 0.1, 0.2], adj: 'tocado' },
  aversao: { nome: 'aversão', fam: 'objeto', pad: [-0.5, 0.2, 0.3], adj: 'enojado' },
};
export const POSITIVAS = new Set(Object.keys(EMOCOES).filter((k) => EMOCOES[k].pad[0] > 0.15));
export const NEGATIVAS = new Set(Object.keys(EMOCOES).filter((k) => EMOCOES[k].pad[0] < -0.15));

/** Sinais no corpo (sintagma nominal, para "sentiu …") e gestos (predicado, para "Fulano …"), por emoção. */
const CORPO = {
  alegria: ['um calor bom no peito', 'uma leveza nas pernas', 'vontade de rir sem motivo', 'o rosto se abrir sozinho'],
  tristeza: ['um peso atrás dos olhos', 'o peito afundar', 'a garganta fechar', 'um cansaço que não era do corpo'],
  esperanca: ['o coração bater mais depressa', 'um formigamento nas mãos', 'uma vontade nova de continuar'],
  medo: ['um frio no estômago', 'a boca secar', 'o coração disparar', 'as mãos suarem', 'a nuca arrepiar'],
  alivio: ['os ombros descerem', 'o ar voltar inteiro aos pulmões', 'as pernas amolecerem', 'um nó se desfazer no peito'],
  decepcao: ['um vazio no estômago', 'os ombros caírem', 'o gosto amargo na boca'],
  frustracao: ['os dentes trincarem', 'um calor subir pelo pescoço', 'as mãos fecharem sozinhas'],
  surpresa: ['o corpo parar no meio do gesto', 'as sobrancelhas subirem', 'um tranco no peito'],
  determinacao: ['o queixo firmar', 'os pés se plantarem no chão', 'uma força nova nos braços'],
  orgulho: ['o peito encher', 'as costas se endireitarem', 'um sorriso difícil de segurar'],
  vergonha: ['o rosto queimar', 'as orelhas esquentarem', 'vontade de sumir dali'],
  culpa: ['um aperto no estômago', 'o olhar fugir para o chão', 'um peso no meio das costas'],
  admiracao: ['os olhos se arregalarem', 'um respeito novo, quase sem querer'],
  reprovacao: ['a testa franzir', 'a boca se apertar numa linha'],
  gratidao: ['um calor nos olhos', 'a garganta apertar de um jeito bom'],
  raiva: ['o sangue subir para o rosto', 'os punhos fecharem', 'um zumbido nos ouvidos', 'o maxilar travar'],
  alegrarPor: ['uma alegria que nem era dele', 'o rosto se abrir'],
  pena: ['um aperto no peito', 'vontade de dizer alguma coisa e não saber o quê'],
  inveja: ['uma pontada feia', 'um gosto azedo na boca'],
  afeto: ['um calor manso no peito', 'vontade de ficar mais um pouco'],
  aversao: ['o estômago embrulhar', 'vontade de dar um passo para trás'],
};
const GESTO = {
  alegria: ['riu alto, sem conseguir parar', 'deu um soco no ar', 'abriu um sorriso enorme', 'quase saiu pulando'],
  tristeza: ['ficou olhando para as próprias mãos', 'mordeu o lábio', 'ficou um tempo calado', 'desviou o rosto', 'abaixou a cabeça', 'respirou fundo duas vezes'],
  esperanca: ['ergueu a cabeça', 'apertou os punhos, devagar', 'olhou para a frente'],
  medo: ['deu um passo para trás', 'engoliu em seco', 'prendeu a respiração', 'olhou para a porta sem querer'],
  alivio: ['soltou o ar de uma vez', 'deixou o corpo cair sentado', 'fechou os olhos por um instante', 'riu, mais de cansaço do que de graça'],
  decepcao: ['soltou um suspiro comprido', 'chutou uma pedrinha', 'ficou um tempo calado'],
  frustracao: ['bateu com o punho na coxa', 'resmungou alguma coisa', 'passou as mãos no cabelo com força'],
  surpresa: ['piscou duas vezes', 'ficou de boca aberta', 'parou no meio do passo'],
  determinacao: ['levantou do chão', 'limpou o rosto com a manga e recomeçou', 'firmou os pés'],
  orgulho: ['levantou o queixo', 'cruzou os braços, satisfeito', 'não segurou o sorriso'],
  vergonha: ['escondeu o rosto', 'olhou para o chão', 'coçou a nuca sem jeito'],
  culpa: ['não conseguiu olhar para ninguém', 'mordeu o lábio', 'abriu a boca para se desculpar e desistiu'],
  admiracao: ['ficou olhando, quieto', 'assobiou baixinho'],
  reprovacao: ['franziu a testa', 'balançou a cabeça devagar', 'estalou a língua'],
  gratidao: ['fez uma reverência rápida', 'agradeceu baixinho', 'segurou a manga do outro por um instante'],
  raiva: ['cerrou os punhos', 'trincou os dentes', 'deu um soco no chão', 'falou mais alto do que queria'],
  alegrarPor: ['sorriu para o outro', 'bateu no ombro dele'],
  pena: ['baixou a voz', 'olhou para o outro com cuidado', 'ficou sem saber onde pôr as mãos'],
  inveja: ['virou o rosto', 'fingiu que não tinha visto'],
  afeto: ['sorriu sem perceber', 'ficou por perto'],
  aversao: ['torceu o nariz', 'recuou um passo'],
};
/** Tendência de ação (o que a emoção empurra o corpo a fazer). */
const TENDENCIA = {
  alegria: 'quis contar para alguém', tristeza: 'quis ficar sozinho', esperanca: 'quis tentar de novo logo', medo: 'quis sair dali',
  alivio: 'quis deitar e não pensar em nada', decepcao: 'quis desistir por hoje', frustracao: 'quis quebrar alguma coisa', surpresa: 'quis entender o que tinha visto',
  determinacao: 'quis recomeçar na mesma hora', orgulho: 'quis que alguém tivesse visto', vergonha: 'quis que ninguém tivesse visto', culpa: 'quis voltar atrás',
  admiracao: 'quis aprender aquilo', reprovacao: 'quis dizer o que pensava', gratidao: 'quis retribuir', raiva: 'quis revidar', alegrarPor: 'quis comemorar junto',
  pena: 'quis ajudar', inveja: 'quis ter aquilo', afeto: 'quis ficar por perto', aversao: 'quis se afastar',
};
const INTENS = [[3, ['leve', 'pequena', 'discreta']], [6, ['clara', 'firme', 'inteira']], [99, ['enorme', 'violenta', 'funda']]];
const intensPal = (i, esc) => esc(INTENS.find(([l]) => i <= l)[1], 'intens');

/** Temperamento por personagem: humor-base, quanto reage, como regula. Os não listados usam o padrão. */
export const TEMPERAMENTO = {
  G: { base: [0.2, 0.2, 0.4], reatividade: 1.0, regulacao: 'esconder', disfarce: ['fez uma piada para ninguém perceber', 'deu de ombros como se não fosse nada', 'sorriu de canto, para despistar', 'assobiou, fingindo pouco caso'] },
  M: { base: [0, 0, 0.5], reatividade: 0.6, regulacao: 'reinterpretar', disfarce: ['cruzou os braços, sério', 'endureceu a voz'] },
  B: { base: [0.1, -0.2, 0.3], reatividade: 0.5, regulacao: 'distrair', disfarce: ['mexeu nos frascos para ter o que fazer', 'acendeu um cigarro que não ia fumar'] },
  B2: { base: [-0.1, 0, 0.1], reatividade: 0.8, regulacao: 'esconder', disfarce: ['enfiou as mãos nos bolsos', 'ficou mais sério ainda'] },
  A: { base: [0.1, -0.1, 0.5], reatividade: 0.5, regulacao: 'reinterpretar', disfarce: ['sorriu com educação demais', 'juntou as mãos diante do corpo'] },
  A2: { base: [0, -0.3, 0.6], reatividade: 0.3, regulacao: 'esconder', disfarce: ['coçou a cicatriz da boca', 'não mudou a cara'] },
  X: { base: [-0.2, 0.1, 0.5], reatividade: 0.7, regulacao: 'mudarSituacao', disfarce: ['mudou de assunto depressa', 'mandou servir mais chá'] },
};
const TEMP_PADRAO = { base: [0, 0, 0.2], reatividade: 0.7, regulacao: 'esconder', disfarce: ['disfarçou'] };

/** Pensamentos por tipo (faixa 160). {S} pessoa, {D} descrição do objetivo, {X} ser (nível alto), {O} outro. */
const PENSAMENTOS = {
  ruminar: [
    'A tentativa de {D} voltava inteira na cabeça de {S}, sempre parando no mesmo erro.',
    '{S} não parava de pensar em como tinha deixado escapar a chance de {D}.',
    'Faltou pouco para {D}, e era justamente esse pouco que não deixava {S} dormir.',
    '{S} repassou a cena inteira na cabeça, procurando o momento exato em que tinha errado.',
    'Por mais que tentasse, {S} não parava de voltar ao instante em que tudo tinha desandado.',
    '{S} contou de novo, um por um, os erros daquela tarde, como quem confere uma conta.',
    'A cena voltava inteira toda vez que {S} fechava os olhos, sempre parando no mesmo ponto.',
    '{S} tentou pensar em outra coisa e acabou, de novo, no mesmo lugar: o erro.',
    'Tinha alguma coisa que ele não tinha visto, e {S} revirou a memória atrás dela.',
  ],
  contrafactual: [
    'Se tivesse ido com mais calma, talvez tivesse conseguido {D}, pensou {S}.',
    'Com um pouco mais de cuidado, dava para {D}; {S} tinha certeza disso agora.',
    'Se tivesse sido mais paciente, talvez tivesse dado certo, pensou {S}.',
    'E se tivesse esperado um segundo a mais? A pergunta não largava {S}.',
    'Havia um jeito melhor de ter feito aquilo, e {S} só conseguia enxergar agora, tarde demais.',
    'Bastava uma escolha diferente, uma só, pensou {S}, e o dia teria outro fim.',
    'Bastava ter prestado atenção no lugar certo, {S} disse a si mesmo, e a culpa pesou de novo.',
  ],
  planejar: [
    '{S} começou a pensar no que ainda faltava para {D} de vez.',
    'Para {D} de novo, e melhor, {S} já sabia o que mudar.',
    'Agora que tinha conseguido {D}, {S} olhava para o passo seguinte.',
    'Da próxima vez ia ser diferente: {S} já sabia por onde começar.',
    '{S} guardou o que tinha funcionado, peça por peça, para usar de novo.',
    'Agora que sabia o caminho, {S} já desenhava o próximo passo de cabeça.',
    'O que tinha dado certo hoje podia dar certo amanhã também, se {S} não se distraísse.',
    '{S} fez uma lista mental do que ainda faltava, curta e possível.',
    'Ainda com o coração acelerado, {S} começou a pensar no passo seguinte.',
  ],
  avaliar: [
    '{S} tinha chegado perto de {D}; perto, mas não lá.',
    'Conseguir {D} pela metade ainda era conseguir, avaliou {S}, sem muito entusiasmo.',
    'Não tinha sido uma vitória limpa, avaliou {S}, mas era alguma coisa.',
    '{S} pesou o que tinha ganhado e o que tinha custado, e a conta quase fechou.',
    'Valeu a pena? {S} achou que sim, mas não teria apostado muito nisso.',
    'Metade do caminho, pensou {S}. Só metade, mas a metade certa.',
  ],
  duvidar: [
    'Será que ia mesmo conseguir {D}? A dúvida acompanhou {S} pelo resto do dia.',
    'E se não fosse capaz, no fim das contas? A pergunta voltou, mais baixa, e ficou.',
    '{S} se perguntou, pela primeira vez, se estava mesmo no caminho certo.',
    'Talvez os anciãos tivessem razão sobre ele, {S} pensou, e odiou o pensamento.',
    'Uma dúvida pequena tinha entrado, e {S} sabia que dúvidas pequenas crescem.',
  ],
  culparSe: [
    'Se não tinha conseguido {D}, a culpa era dele, e {S} sabia.',
    'A culpa era dele, e {S} sabia disso melhor do que ninguém.',
    '{S} não precisava que ninguém dissesse: tinha sido ele.',
    'Não adiantava procurar outro culpado; {S} sabia exatamente onde tinha falhado.',
  ],
  serAmeacado: [
    'Se não conseguia nem isso, como ia {X}?',
    'Cada tropeço daquele tamanho deixava mais longe a ideia de {X}.',
    'Era para {X} que ele fazia tudo aquilo, e hoje a distância tinha aumentado.',
  ],
  serReforcado: [
    'Era um passo pequeno, mas na direção certa: {X} parecia um pouco menos impossível.',
    'Pela primeira vez em dias, {X} pareceu uma coisa que alguém como ele podia fazer.',
    'No fundo, era por isso: {X}. E hoje tinha chegado um pouco mais perto.',
  ],
  lerOutro: [
    '{S} tentou adivinhar o que {O} queria de verdade, por trás das palavras.',
    'Pelo jeito como {O} tinha olhado, {S} desconfiou que havia mais coisa ali.',
    '{S} ficou pensando no que {O} não tinha dito.',
  ],
};
export const TIPOS_PENSAMENTO = Object.keys(PENSAMENTOS);

const cap1 = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const fmt = (t, v) => t.replace(/\{(\w)\}/g, (_, k) => v[k] ?? '');

/**
 * Cria o sistema de afeto de uma obra.
 * @param {object} P personagens (id → {nome, genero, …}); @param rnd sorteio; @param esc escolher(lista, chave)
 * @param {(a,b,campo,d,causa)=>void} mudarRel chamada quando uma emoção com alvo muda uma relação
 */
export function criarAfeto(P, rnd, esc, mudarRel = () => {}, { antagonistas = ['A', 'A2', 'X'] } = {}) {
  const st = {};
  const tmp = (id) => TEMPERAMENTO[id] || TEMP_PADRAO;
  const estado = (id) => (st[id] ||= { em: {}, humor: [...tmp(id).base], historico: [] });
  const log = [];

  /** Avaliação (Scherer + OCC). ev: {quem, desej (−1..1), importancia (0..1), causador ('self'|id|'mundo'),
   *  inesperado (0..1), controle (0..1), justo (−1..1), prospectivo (bool), confirma (true|false|null), sobre (id), causa (texto)} */
  function avaliar(ev) {
    const { quem } = ev; const t = tmp(quem);
    const d = ev.desej ?? 0, imp = ev.importancia ?? 0.5, ines = ev.inesperado ?? 0.3, ctl = ev.controle ?? 0.5, jus = ev.justo ?? 0;
    const base = 10 * Math.abs(d) * (0.4 + 0.6 * imp) * (0.7 + 0.5 * ines) * t.reatividade;
    const out = [];
    const add = (e, f = 1, alvo = null) => { const i = Math.min(10, base * f); if (i >= 0.8) out.push({ e, i: +i.toFixed(1), alvo }); };
    if (ev.sobre && ev.sobre !== quem) {
      // pelos outros: depende de quanto gosta de quem foi afetado
      const r = P[quem]?.rel?.[ev.sobre]; const contra = antagonistas.includes(quem) !== antagonistas.includes(ev.sobre); const gosto = (r ? (r.afeto + r.confianca) / 2 : 1) - (contra ? 4 : 0);
      const rival = (r?.rivalidade || 0) >= 3;
      // inveja só com rivalidade ou antipatia clara; relação morna não gera nada (indiferença)
      if (d > 0) { if (gosto >= -1 && !rival) add('alegrarPor', 0.7, ev.sobre); else if (rival || (contra && gosto <= -3)) add('inveja', 0.6, ev.sobre); }
      else if (d < 0) { if (gosto >= -1) add('pena', 0.6, ev.sobre); else if (contra && gosto <= -3) add('alegria', 0.5, ev.sobre); }
    } else if (ev.prospectivo) {
      add(d > 0 ? 'esperanca' : 'medo', ctl < 0.4 && d < 0 ? 1.1 : 0.8);
    } else if (ev.confirma === false) {
      add(d > 0 ? 'alivio' : 'decepcao'); // o temido não veio / o esperado não veio
    } else {
      if (d > 0) add(ev.prevFalha ? 'alivio' : 'alegria', ev.prevFalha ? 1.05 : 1); // deu certo depois de dar errado: alívio
      const outroCausou = ev.causador && ev.causador !== 'mundo' && ev.causador !== 'self' && P[ev.causador];
      if (d < 0) add(ctl >= 0.6 ? 'frustracao' : 'tristeza', (ctl >= 0.6 ? 0.9 : 1) * (outroCausou ? 0.5 : 1));
      if (d < 0 && ctl >= 0.5 && imp >= 0.5) add('determinacao', 0.6);
      if (ev.causador === 'self') { if (d > 0 && jus >= 0) add('orgulho', 0.45 + 0.25 * (ev.esforco || 1)); if (d < 0) add(jus < 0 ? 'culpa' : 'vergonha', 0.7); }
      else if (ev.causador && ev.causador !== 'mundo' && P[ev.causador]) {
        if (d > 0) add('gratidao', 0.8, ev.causador); if (d < 0) add(jus < 0 || ctl >= 0.5 ? 'raiva' : 'medo', 0.9, ev.causador);
        if (jus > 0.3) add('admiracao', 0.5, ev.causador); if (jus < -0.3) add('reprovacao', 0.5, ev.causador);
      }
    }
    if (ines >= 0.7) add('surpresa', 0.5);
    return out;
  }

  /** Aplica um evento: avalia, soma as emoções, move o humor e as relações; devolve a emoção dominante nova. */
  function sentir(ev) {
    const s = estado(ev.quem); const novas = avaliar(ev);
    for (const n of novas) {
      s.em[n.e] = Math.min(10, (s.em[n.e] || 0) + n.i);
      const p = EMOCOES[n.e].pad, k = Math.min(0.5, n.i / 20);
      s.humor = s.humor.map((h, j) => +(h + (p[j] - h) * k).toFixed(3));
      if (n.alvo && P[n.alvo]) {
        const efeito = { raiva: [['confianca', -1]], gratidao: [['afeto', 1], ['confianca', 1]], admiracao: [['respeito', 1]], reprovacao: [['respeito', -1]], medo: [['medo', 1]], pena: [['afeto', 1]], inveja: [['rivalidade', 1]] }[n.e];
        if (efeito && n.i >= 3) for (const [campo, dd] of efeito) mudarRel(ev.quem, n.alvo, campo, dd, `${EMOCOES[n.e].nome}: ${ev.causa || 'o que aconteceu'}`);
      }
    }
    const dom = novas.sort((a, b) => b.i - a.i)[0] || null;
    if (dom) { const reg = { cap: ev.cap, quem: ev.quem, emocao: dom.e, intensidade: dom.i, causa: ev.causa || '', alvo: dom.alvo, todas: novas.map((x) => x.e) }; s.historico.push(reg); if (s.historico.length > 40) s.historico.splice(0, s.historico.length - 20); log.push(reg); } // v4.5: o histórico por personagem não é lido por ninguém: fica só o recente
    return dom ? { ...dom, todas: novas } : null;
  }

  /** Decaimento por cena (emoção) e retorno lento do humor ao temperamento. */
  function decair(fator = 0.55) {
    for (const id of Object.keys(st)) {
      const s = st[id];
      for (const e of Object.keys(s.em)) { s.em[e] = +(s.em[e] * fator).toFixed(2); if (s.em[e] < 0.5) delete s.em[e]; }
      const b = tmp(id).base; s.humor = s.humor.map((h, j) => +(h + (b[j] - h) * 0.15).toFixed(3));
    }
  }
  const dominante = (id, min = 2) => { const s = estado(id); let m = null; for (const [e, i] of Object.entries(s.em)) if (i >= min && (!m || i > m.i)) m = { e, i }; return m; };
  const humor = (id) => estado(id).humor;
  const valencia = (id) => estado(id).humor[0];

  /** Uma frase de reação (nomeada, mostrada, regulada ou tendência). {S}=quem já referido; causa opcional. */
  function frase(id, emo, S, { causa = null, modo = null, ponto = true } = {}) {
    const E = EMOCOES[emo.e]; if (!E) return null;
    const t = tmp(id); const neg = NEGATIVAS.has(emo.e);
    const m = modo || (neg && t.regulacao === 'esconder' && rnd() < 0.35 ? 'regulada' : esc(['nomeada', 'mostrada', 'mostrada', 'corpo', 'tendencia'], 'modoEmo'));
    const nome = E.nome, int = intensPal(emo.i, esc), corpo = esc(CORPO[emo.e] || ['um aperto no peito'], 'corpo' + emo.e), gesto = esc(GESTO[emo.e] || ['ficou quieto'], 'gesto' + emo.e);
    const pc = causa ? esc([`, por causa de ${causa}`, ` — tudo por ${causa}`, `, e a causa tinha nome: ${causa}`], 'pcausa') : '';
    const L = {
      nomeada: [
        `${S} sentiu ${artigo(nome)} ${int} subir${pc}.`,
        `Era ${nome}, ${int}, o que ${S} sentia agora${pc}.`,
        `${cap1(artigo(nome))} chegou de uma vez${pc}, e ${S} não teve como fingir.`,
        `Havia ${nome} ali, ${int}, e ${S} não tentou esconder.`,
      ],
      mostrada: [`${S} ${gesto}.`, `${S} ${gesto}${pc}.`, `Sem dizer nada, ${S} ${gesto}.`],
      corpo: [`${S} sentiu ${corpo}${pc}.`, `${S} sentiu ${corpo} e entendeu que era ${nome}.`, `${S} reconheceu ${artigo(nome)} pelo que fazia com ${P[id]?.genero === 'f' ? 'ela' : 'ele'}: ${corpo}.`],
      tendencia: [`${S} ${TENDENCIA[emo.e]}${pc}.`, `Por um instante, ${S} ${TENDENCIA[emo.e]}; não fez nada.`, `${S} sentiu ${corpo} e ${TENDENCIA[emo.e]}.`],
      regulada: [`${S} ${esc(t.disfarce, 'disf' + id)}, mas por dentro era ${nome}.`, `Por fora, ${S} ${esc(t.disfarce, 'disf' + id)}; por dentro, sentia ${corpo}.`],
    };
    let r = esc(L[m] || L.mostrada, 'fr' + m + emo.e);
    if (!ponto) r = r.replace(/\.$/, '');
    return { texto: r.replace(/^(\p{Ll})/u, (x) => x.toUpperCase()), modo: m };
  }
  /** Eco: a emoção que sobrou continua no corpo (continuidade emocional). */
  function eco(id, S) {
    const d = dominante(id, 2); if (!d) return null; const E = EMOCOES[d.e];
    const corpo = esc(CORPO[d.e] || ['um resto de aperto no peito'], 'ecoC' + d.e);
    return { e: d.e, texto: esc([
      `Ainda sobrava em ${S} um resto de ${E.nome}.`,
      `${cap1(artigo(E.nome))} de antes não tinha ido embora de todo; ${S} ainda sentia ${corpo}.`,
      `${S} continuava ${E.adj}, mesmo tentando pensar em outra coisa.`,
      `De vez em quando, sem aviso, ${S} voltava a sentir ${corpo}.`,
    ], 'eco' + d.e).replace(/^(\p{Ll})/u, (x) => x.toUpperCase()) };
  }
  /** Pensamento com causa: tipo escolhido pela emoção e pelo desfecho. */
  function pensamento(tipo, vars) { let L = PENSAMENTOS[tipo]; if (!L) return null; L = L.filter((t) => (!t.includes('{D}') || vars.D) && (!t.includes('{X}') || vars.X) && (!t.includes('{O}') || vars.O)); if (!L.length) return null; return cap1(fmt(esc(L, 'pens' + tipo), vars)); }
  function tipoDePensamento(emo, resultado, temOutro) {
    if (!emo) return temOutro ? 'lerOutro' : null;
    const e = emo.e;
    if (['culpa', 'vergonha'].includes(e)) return esc(['culparSe', 'contrafactual', 'serAmeacado'], 'tpC');
    if (['tristeza', 'decepcao', 'frustracao'].includes(e)) return esc(['ruminar', 'contrafactual', 'serAmeacado', 'duvidar'], 'tpT');
    if (['medo'].includes(e)) return esc(['duvidar', 'planejar'], 'tpM');
    if (['determinacao', 'esperanca'].includes(e)) return 'planejar';
    if (['alegria', 'orgulho', 'alivio'].includes(e)) return resultado === 'simMas' ? 'avaliar' : esc(['serReforcado', 'planejar'], 'tpA');
    if (['raiva', 'reprovacao', 'gratidao', 'admiracao'].includes(e) && temOutro) return 'lerOutro';
    return resultado === 'simMas' ? 'avaliar' : null;
  }
  /** Palavras de sentimento coerentes com o estado (para as frases do escritor que citam um sentimento). */
  const sentimentoAtual = (id) => { const d = dominante(id, 1.5); return d ? EMOCOES[d.e].nome : null; };
  const corpoAtual = (id) => { const d = dominante(id, 1.5); return d ? esc(CORPO[d.e], 'corpoAt' + d.e) : null; };

  // v4.5 · BUG-031: o log de capítulos ≤ ateCap vira contagem e curva por capítulo (o que o resumo calcula dele)
  const LF = { por: {} };
  const somar = (por, r) => { const p = (por[r.quem] ||= { contagem: {}, curva: {} }); p.contagem[r.emocao] = (p.contagem[r.emocao] || 0) + 1; const v = EMOCOES[r.emocao].pad[0] * r.intensidade; const c = p.curva; if (typeof c[r.cap] === 'number') c[r.cap] = [c[r.cap]]; (c[r.cap] ||= []).push(v); };
  // v4.68 · P02-G-01: capítulo compactado não recebe mais valores; a lista vira a média (o resumo divide a soma pelo
  // tamanho: [média] dá o mesmo número que a lista inteira, e cada capítulo passa a custar um número por personagem)
  function compactar(ateCap) { let n = 0; while (n < log.length && log[n].cap <= ateCap) n++; const saem = log.splice(0, n); for (const r of saem) somar(LF.por, r);
    for (const r of saem) { const c = LF.por[r.quem].curva; const vs = c[r.cap]; if (Array.isArray(vs)) c[r.cap] = vs.length > 1 ? vs.reduce((a, b) => a + b, 0) / vs.length : vs[0]; } /* v4.69: o número, sem a lista */
    return saem; }
  function resumo() {
    const por = structuredClone(LF.por);
    for (const r of log) { const p = (por[r.quem] ||= { contagem: {}, curva: {} }); p.contagem[r.emocao] = (p.contagem[r.emocao] || 0) + 1; const v = EMOCOES[r.emocao].pad[0] * r.intensidade; const c = p.curva; if (typeof c[r.cap] === 'number') c[r.cap] = [c[r.cap]]; (c[r.cap] ||= []).push(v); }
    for (const p of Object.values(por)) p.curva = Object.entries(p.curva).map(([c, vs]) => [+c, +(typeof vs === 'number' ? vs : vs.reduce((a, b) => a + b, 0) / vs.length).toFixed(2)]);
    return { log, porPersonagem: por, humorFinal: Object.fromEntries(Object.entries(st).map(([k, s]) => [k, s.humor])) };
  }
  return exporEstado({ compactar, avaliar, sentir, decair, dominante, humor, valencia, frase, eco, pensamento, tipoDePensamento, sentimentoAtual, corpoAtual, resumo, estado, temperamento: tmp }, { st, log, LF }, {});
}

/** Artigo definido para os nomes de emoção do catálogo. */
export function artigo(nome) {
  const fem = /(ção|são|dão|dade|eza|ança|ença|ia|ura|a)$/.test(nome.split(' ')[0]) && !/^(medo|alívio|orgulho|carinho|ódio)/.test(nome);
  return (fem ? 'a ' : 'o ') + nome;
}
