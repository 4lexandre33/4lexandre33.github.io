/**
 * Fase 6 · diálogos com estado, voz individual e subtexto (seções 41, 42 e 43).
 *
 * Gerenciador de conversa: participantes, assunto principal e secundários, perguntas pendentes, respostas,
 * objetivos e intenções, conhecimento compartilhado e oculto, emoção, relação, lugar, histórico recente e condições
 * de encerramento. 22 atos de fala, pares adjacentes (pergunta → resposta, recusa, desvio, mentira ou interrupção;
 * acusação → justificativa, admissão ou discordância; ordem → acordo, recusa ou negociação; ameaça → recusa ou recuo…)
 * e consequências de cada fala (informação, emoção, relação).
 * Voz: formalidade, extensão, ironia, humor, expressões recorrentes com intervalo (sem caricatura), formas de
 * tratamento por interlocutor, hesitação, agressividade, estilo de argumentar e comportamento sob pressão — tudo a
 * partir da personalidade (Fase 4), dos traços do elenco e da relação com quem ouve.
 * Subtexto: o que se diz, o que se quer, o que se esconde, a emoção sentida e a mostrada, e se o outro percebe.
 */
import { ATOS_DE_FALA } from './atos-fala.js';
import { ASSUNTOS } from './prosa.js';
import { personalidadeDe } from './agentes.js';
import { exporEstado, escalarRng } from './serializacao.js';

export const ATOS = ['perguntar', 'responder', 'informar', 'solicitar', 'ordenar', 'prometer', 'concordar', 'discordar', 'recusar', 'negociar', 'acusar', 'justificar', 'corrigir', 'mentir', 'provocar', 'consolar', 'ameacar', 'persuadir', 'admitir', 'desviar', 'interromper', 'encerrar'];
// o que a cena pedia (vocabulário antigo) → ato
export const DO_ANTIGO = { provocar: 'provocar', perguntar: 'perguntar', prometer: 'prometer', brincar: 'brincar', confortar: 'consolar', agradecer: 'agradecer', ordenar: 'ordenar', avisar: 'avisar', revelar: 'informar', recusar: 'recusar', ameacar: 'ameacar', responder: 'responder', comentar: 'comentar' };
// atos que a prosa antiga já realiza bem (gramática testada): usam G.fala
export const PELA_PROSA = { perguntar: 'perguntar', responder: 'responder', recusar: 'recusar', prometer: 'prometer', provocar: 'provocar', avisar: 'avisar', comentar: 'comentar', brincar: 'comentar' };
// pares adjacentes: o que um ato pede de volta (ordem = preferência antes da personalidade)
export const PARES = {
  perguntar: ['responder', 'recusar', 'desviar', 'mentir', 'interromper'], acusar: ['justificar', 'admitir', 'discordar'], ordenar: ['concordar', 'recusar', 'negociar'],
  solicitar: ['concordar', 'recusar', 'negociar'], ameacar: ['recusar', 'concordar', 'desviar'], persuadir: ['discordar', 'concordar', 'negociar'], provocar: ['provocar', 'desviar', 'encerrar'],
  consolar: ['admitir', 'desviar', 'concordar'], informar: ['perguntar', 'concordar', 'corrigir'], prometer: ['concordar', 'discordar'], negociar: ['concordar', 'recusar'], mentir: ['concordar', 'perguntar'],
};
/* MN-K03 · candidato de léxico (experimento comDicendiAmplo): verbos de dizer a mais por ato, escritos com palavras próprias;
   só troca a escolha do verbo (uma sorte, como antes), não o que é dito nem o estado. */
const DICENDI_AMPLO = Object.freeze({ informar: ['contou', 'explicou', 'disse', 'relatou', 'avisou'], solicitar: ['pediu', 'disse', 'quis saber'], concordar: ['concordou', 'disse', 'assentiu'], discordar: ['discordou', 'rebateu', 'objetou'],
  mentir: ['garantiu', 'disse', 'jurou'], desviar: ['desconversou', 'disse', 'mudou de assunto'], encerrar: ['encerrou', 'disse', 'arrematou'], agradecer: ['agradeceu', 'disse'], justificar: ['se justificou', 'respondeu', 'explicou-se'] });
const DICENDI = {
  informar: ['contou', 'explicou', 'disse'], solicitar: ['pediu', 'disse'], ordenar: ['ordenou', 'mandou'], concordar: ['concordou', 'disse'], discordar: ['discordou', 'rebateu'], negociar: ['propôs', 'ofereceu'],
  acusar: ['acusou', 'disse, seco'], justificar: ['se justificou', 'respondeu'], corrigir: ['corrigiu'], mentir: ['garantiu', 'disse'], consolar: ['disse baixo', 'falou, mais manso'], ameacar: ['ameaçou', 'disse, sem levantar a voz'],
  persuadir: ['insistiu', 'argumentou'], admitir: ['admitiu', 'confessou'], desviar: ['desconversou', 'disse'], interromper: ['cortou', 'interrompeu'], encerrar: ['encerrou', 'disse'], agradecer: ['agradeceu', 'disse'],
};
// realizações próprias (as que a prosa não tinha). {O}/{o}: o assunto; {pr}: o que se diz dele; {de_o}/{em_o}/{sobre_o}: com contração
const MOLDES = {
  informar: ['{O} {pr}; achei que você devia saber.', 'Fiquei sabendo que {o} {pr}.', 'Só para você saber: {o} {pr}.', 'Ninguém te contou ainda, mas {o} {pr}.'],
  solicitar: ['Preciso que você veja {o} comigo.', 'Você me ajuda com {o}?', 'Dá para cuidar {de_o} hoje?', 'Queria pedir uma coisa: olha {o} por mim.'],
  ordenar: ['Cuide {de_o}. Agora.', 'Quero {o} resolvido antes do anoitecer.', 'Você vai tratar {de_o} e não vai discutir.', 'Resolva {o}. Hoje.'],
  concordar: ['Tem razão.', 'Justo.', 'Faz sentido.', 'Concordo, e não gosto de concordar.', 'Está certo.', 'Pode ser.', 'Não vou discutir.', 'É, é isso.', 'Combinado.'],
  discordar: ['Não é bem assim.', 'Discordo.', 'Você está olhando {o} pelo lado errado.', 'Não concordo, e você sabe por quê.'],
  negociar: ['Faço isso, mas quero algo em troca.', 'Se eu cuidar {de_o}, você me deixa em paz amanhã.', 'Metade agora, metade depois. É o que eu ofereço.', 'Tudo bem, mas do meu jeito.'],
  acusar: ['Foi você que mexeu {em_o}, não foi?', 'Você sabia {de_o} e não disse nada.', 'Não adianta fingir: {o} tem a sua marca.', 'Você esconde alguma coisa {sobre_o}.'],
  justificar: ['Eu tinha os meus motivos.', 'Não havia outro jeito.', 'Fiz o que precisava ser feito.', 'Se eu tivesse contado, teria sido pior.'],
  corrigir: ['Não foi assim: {o} {pr}.', 'Você ouviu errado. {O} {pr}.', 'Quase. Na verdade, {o} {pr}.'],
  mentir: ['Não sei de nada {sobre_o}.', 'Está tudo em ordem, pode ficar tranquilo.', 'Nunca ouvi falar disso.', 'Isso já foi resolvido faz tempo.'],
  consolar: ['Ei. Não foi culpa sua.', 'Vai passar. Não hoje, mas vai.', 'Você fez o que dava para fazer.', 'Senta um pouco. Ninguém vai cobrar nada agora.'],
  ameacar: ['Se continuar com isso, vai se arrepender.', 'Da próxima vez, não vou avisar.', 'Mexa {em_o} de novo e a conversa vai ser outra.', 'Eu não costumo repetir.'],
  persuadir: ['Pense bem: {o} {pr}, e só você pode mudar isso.', 'Você sabe que eu tenho razão.', 'Ninguém mais vai te oferecer isso.', 'Olhe em volta e me diga que estou errado.'],
  admitir: ['Está bem. Eu sabia.', 'Você tem razão; eu devia ter dito antes.', 'Admito: {o} {pr}.', 'Certo. Errei.'],
  desviar: ['Depois a gente fala disso.', 'Você não veio aqui para isso.', 'Engraçado você perguntar isso agora.', 'Não é hora.', 'Pergunta outra coisa.', 'Isso não é da sua conta.', 'Você acha mesmo que vou responder?', 'Hoje não.'],
  interromper: ['Espera.', 'Não, escuta.', 'Para. Deixa eu falar.', 'Um momento.'],
  encerrar: ['Chega por hoje.', 'Já falamos demais.', 'Depois continuamos.', 'É isso. Não tenho mais nada a dizer.', 'Por agora, basta.', 'Deixa para outra hora.', 'Vou indo. A gente se vê.', 'Já disse o que tinha para dizer.', 'Não vou ficar repetindo.', 'Fica para amanhã.'],
  agradecer: ['Obrigado. De verdade.', 'Eu não esqueço isso.', 'Valeu. Fico te devendo.'],
};
const contraiDe = (o) => o.replace(/^o /, 'do ').replace(/^a /, 'da ').replace(/^os /, 'dos ').replace(/^as /, 'das ');
const contraiEm = (o) => o.replace(/^o /, 'no ').replace(/^a /, 'na ').replace(/^os /, 'nos ').replace(/^as /, 'nas ');
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// expressões recorrentes por tipo de voz (cada personagem fica com até 3, e não as repete antes de 14 falas)
const EXPRESSOES = { debochado: ['Relaxa.', 'Fala sério.', 'Que drama.', 'Confia.'], severo: ['Sem desculpas.', 'De novo.', 'Concentre-se.'], formal: ['Com todo o respeito.', 'Convém lembrar.', 'Naturalmente.'], frio: ['Tanto faz.', 'Não importa.', 'Trabalho é trabalho.'], calmo: ['Calma.', 'Tudo tem seu tempo.', 'Pense nisso.'], seco: ['Hm.', 'Certo.', 'Que seja.'], ironica: ['Que surpresa.', 'Claro, claro.', 'Ótimo plano.'] };
const FORMAL_BASE = { formal: 0.9, severo: 0.7, frio: 0.55, calmo: 0.6, seco: 0.45, debochado: 0.15 };
const TITULO = { X: 'ancião', M: 'mestre' };

/** Perfil linguístico de um personagem (seção 42), derivado da personalidade e dos traços. */
export function perfilVoz(p, tr = personalidadeDe(p)) {
  const irono = (p.tracos || []).some((x) => /irônic|debochad/.test(x));
  const base = FORMAL_BASE[p.voz] ?? 0.5;
  const tipo = irono && p.voz !== 'debochado' ? 'ironica' : p.voz || 'seco';
  const exprs = (EXPRESSOES[tipo] || EXPRESSOES.seco).slice(0, 3);
  return {
    formalidade: +Math.max(0, Math.min(1, base + 0.15 * (tr.disciplina - 0.5) - 0.1 * (tr.impulsividade - 0.5))).toFixed(2),
    extensao: +(0.3 + 0.5 * tr.sociabilidade + 0.2 * tr.inteligencia).toFixed(2), complexidade: +tr.inteligencia.toFixed(2), objetividade: +(1 - 0.5 * tr.sociabilidade).toFixed(2),
    ironia: irono ? 0.75 : 0.15, humor: +(p.voz === 'debochado' ? 0.8 : 0.2 + 0.3 * tr.sociabilidade).toFixed(2), expressoes: exprs,
    hesitacao: +(0.4 * tr.prudencia + 0.3 * (1 - tr.risco) - 0.3 * tr.orgulho).toFixed(2), agressividade: +tr.agressividade.toFixed(2),
    argumentacao: tr.honestidade < 0.3 ? 'manipulador' : ['mentor', 'figurante'].includes(p.papel) || tr.orgulho > 0.7 ? 'autoridade' : tr.inteligencia > 0.62 ? 'racional' : tr.empatia > 0.6 ? 'emocional' : 'direto',
    sobPressao: tr.autocontrole > 0.62 ? 'fecha' : tr.agressividade > 0.6 ? 'ataca' : 'hesita',
  };
}
const PREF_ARG = { racional: 'Pense: ', autoridade: 'Porque eu digo, e basta: ', emocional: 'Eu me importo, por isso digo: ', manipulador: 'Ninguém mais vai te dizer isso: ', direto: '' };

const RESPONDEM = new Set(['responder', 'admitir', 'recusar']);
const PROPOE = new Set(['informar', 'admitir', 'responder', 'corrigir', 'mentir', 'prometer', 'ameacar', 'acusar']);

/** v4.50 · P10-A: o tipo de conteúdo que a pergunta pede. */
const PAL = (l) => new RegExp(`(?<!\\p{L})(${l})(?!\\p{L})`, 'u'); // fronteira de palavra que entende acento
const TIPOS_PERGUNTA = [
  ['lugar', PAL('onde|aonde|de onde|em que lugar|pra onde|para onde')], ['pessoa', PAL('quem|de quem|com quem')],
  ['tempo', PAL('quando|que horas|desde quando|até quando|em que dia')], ['causa', PAL('por que|por quê|pra quê|para quê')],
  ['quantidade', PAL('quanto|quantos|quantas')], ['modo', PAL('como')], ['coisa', PAL('o que|que coisa|qual|quais')],
];
const SIM_NAO = PAL('você|tu|vocês|ele|ela|isso|já|ainda|vai|foi|é|está|tem|sabe|viu|ouviu|quer|pode');
export function tipoDePergunta(texto) {
  const t = String(texto).toLowerCase();
  for (const [tipo, re] of TIPOS_PERGUNTA) if (re.test(t)) return tipo;
  if (/\?/.test(t) && SIM_NAO.test(t)) return 'sim_nao';
  return /\?/.test(t) ? 'vaga' : null;
}

const MOLDE_RESPOSTA = {
  lugar: (x) => `Estava em ${x}.`, pessoa: (x) => `Foi ${x}.`, tempo: (x) => `${x.charAt(0).toUpperCase() + x.slice(1)}.`, causa: (x) => `Porque ${x}.`,
  quantidade: (x) => `${x.charAt(0).toUpperCase() + x.slice(1)}.`, modo: (x) => `${x.charAt(0).toUpperCase() + x.slice(1)}.`, coisa: (x) => `${x.charAt(0).toUpperCase() + x.slice(1)}.`, sim_nao: (x) => (x ? 'Sim.' : 'Não.'),
};
const contr = (t) => t.replace(/\bem o\b/g, 'no').replace(/\bem a\b/g, 'na').replace(/\bem os\b/g, 'nos').replace(/\bem as\b/g, 'nas');

/**
 * v4.50 · P10-A-02: resposta sobre o conteúdo perguntado. A resposta é do tipo que a pergunta pede (lugar recebe lugar),
 * ou é uma recusa, uma mentira coerente (outro valor do mesmo tipo, nunca a verdade), um "não sei" ou um pedido de
 * esclarecimento (pergunta vaga). opcoes: { verdade, sabe, quer, mentir, alternativas: [valores do mesmo tipo], escolher }.
 */
export function responderPergunta(pergunta, { verdade = null, sabe = true, quer = true, mentir = false, alternativas = [], escolher = (l) => l[0] } = {}) {
  const tipo = tipoDePergunta(pergunta);
  if (!tipo || tipo === 'vaga') return { modo: 'esclarecer', tipo, conteudo: null, texto: escolher(['Sobre o quê?', 'Como assim?', 'O que você quer saber, exatamente?']) };
  if (!sabe) return { modo: 'desconhece', tipo, conteudo: null, texto: escolher(['Não sei.', 'Não faço ideia.', 'Isso eu não sei dizer.']) };
  if (mentir) { const outras = alternativas.filter((x) => x !== verdade); if (outras.length) { const x = escolher(outras); return { modo: 'mentir', tipo, conteudo: x, verdadeira: false, texto: contr(MOLDE_RESPOSTA[tipo](x)) }; } }
  if (!quer || mentir) return { modo: 'recusar', tipo, conteudo: null, texto: escolher(['Isso não é da sua conta.', 'Prefiro não dizer.', 'Não vou responder isso.']) };
  if (verdade == null) return { modo: 'desconhece', tipo, conteudo: null, texto: 'Não sei.' };
  return { modo: 'responder', tipo, conteudo: verdade, verdadeira: true, texto: contr(MOLDE_RESPOSTA[tipo](verdade)) };
}
/** A resposta serve à pergunta? Recusa, "não sei" e esclarecimento servem sempre; resposta e mentira, só com conteúdo do mesmo tipo. */
export function respostaCompativel(pergunta, resposta, { valoresDoTipo = null } = {}) {
  if (['recusar', 'esclarecer', 'desconhece'].includes(resposta.modo)) return true;
  if (resposta.tipo !== tipoDePergunta(pergunta) || resposta.conteudo == null || resposta.conteudo === '') return false;
  return !valoresDoTipo || valoresDoTipo.includes(resposta.conteudo);
}

export function criarDialogo({ P, rnd, AG = null, AF = null, rel = () => ({}), dicendiAmplo = false }) {
  const perfis = {}; const tr = (id) => AG?.A?.[id]?.tracos || personalidadeDe(P[id]);
  const perfil = (id) => (perfis[id] ||= perfilVoz(P[id], tr(id)));
  const usoExpr = new Map(); const usoMolde = new Map(); let linhas = 0;
  const conversas = []; let atual = null;
  const stats = { atos: {}, pares: { abertos: 0, fechados: 0, porResposta: {} }, subtexto: 0, percebido: 0, expressoes: 0, tratamentos: {}, hesitacoes: 0, pressao: 0, encerradas: 0, consequencias: { informacao: 0, emocao: 0, relacao: 0 } };
  const pick = (l) => l[Math.floor(rnd() * l.length)];

  function abrir({ participantes, assunto = null, lugar = null, objetivos = {}, cap }) {
    atual = { participantes, assunto, secundarios: [], pendentes: [], respostas: [], proposicoes: [], nq: 0, objetivos, intencoes: {}, compartilhado: [], oculto: {}, emocao: {}, relacao: {}, lugar, historico: [], cap, turnos: 0, encerrada: false };
    for (const a of participantes) for (const b of participantes) if (a !== b) { atual.relacao[`${a}>${b}`] = { ...(rel(a, b) || {}) }; atual.oculto[a] = (AG?.tom?.[a]?.naoSabe?.[b] ? [...AG.tom[a].naoSabe[b]] : []); }
    conversas.push(atual); return atual;
  }
  /** v4.4 · BUG-031: conversas encerradas em capítulos ≤ ateCap saem da memória (o resumo guarda as contagens). */
  const DF = { conversas: 0, perguntasSemResposta: 0 };
  function compactar(ateCap) { let k = 0; const saem = []; for (const c of conversas) { if (c !== atual && c.encerrada && c.cap != null && c.cap <= ateCap) { saem.push(c); DF.conversas++; DF.perguntasSemResposta += c.pendentes.length; } else conversas[k++] = c; } conversas.length = k; return saem; }
  function fechar() { if (atual && !atual.encerrada) { atual.encerrada = true; } atual = null; }
  const emocao = (id) => (AF ? { val: AF.valencia(id), dom: AF.dominante(id, 0) } : { val: 0, dom: null });

  /** Decide o ato de fala: par adjacente pendente primeiro; depois a intenção da cena, filtrada pela situação. */
  function decidir(fal, ouv, pedido) {
    const c = atual; const t = tr(fal); const r = c?.relacao[`${fal}>${ouv}`] || rel(fal, ouv) || {};
    const ultimo = c?.historico[c.historico.length - 1];
    const pend = c?.pendentes.find((q) => q.para === fal);
    if (pend || (ultimo && ultimo.de === ouv && PARES[ultimo.ato])) {
      const pede = pend ? 'perguntar' : ultimo.ato; let ops = PARES[pede];
      const peso = (a) => ({
        responder: 1 + t.sociabilidade, recusar: (t.sociabilidade < 0.35 ? 1.4 : 0.3) + ((r.hostilidade || 0) > 3 ? 1 : 0), desviar: t.honestidade < 0.35 ? 1.2 : 0.25, mentir: t.honestidade < 0.3 && (c?.oculto[fal]?.length || 0) > 0 ? 1.2 : 0, interromper: t.impulsividade > 0.65 ? 0.5 : 0.05,
        justificar: 0.8 + t.orgulho, admitir: t.honestidade > 0.6 ? 1.2 : 0.2, discordar: 0.5 + t.orgulho * 0.8, concordar: 0.5 + (r.respeito || 0) * 0.15 + (r.medo || 0) * 0.2 + t.empatia * 0.3, negociar: t.inteligencia > 0.6 ? 0.8 : 0.3,
        provocar: (r.rivalidade || 0) * 0.3 + (perfil(fal).ironia > 0.5 ? 0.9 : 0.2), encerrar: t.autocontrole > 0.6 ? 0.5 : 0.2, ameacar: t.agressividade > 0.6 ? 0.8 : 0.05, corrigir: 0.4, perguntar: 0.4 + t.curiosidade * 0.6,
      }[a] ?? 0.3);
      ops = ops.filter((a) => peso(a) > 0); let tot = ops.reduce((s, a) => s + peso(a), 0), x = rnd() * tot;
      for (const a of ops) { x -= peso(a); if (x <= 0) return { ato: a, motivo: `par de ${pede}`, pend }; }
      return { ato: ops[0], motivo: `par de ${pede}`, pend };
    }
    let ato = DO_ANTIGO[pedido] || pedido || 'comentar';
    // a situação ajusta a intenção: consolo só se o outro está mal; acusação e ameaça precisam de hostilidade; persuasão vem de objetivo
    const eo = emocao(ouv);
    if (ato === 'consolar' && eo.val > -0.1) ato = 'comentar';
    if (ato === 'comentar' && eo.val < -0.35 && t.empatia > 0.55) ato = 'consolar';
    if (ato === 'comentar' && (r.hostilidade || 0) > 4 && t.agressividade > 0.5) ato = rnd() < 0.5 ? 'acusar' : 'ameacar';
    if (ato === 'comentar' && AG?.A?.[fal]?.intencao?.plano?.includes('aproximar_G') && ouv === 'G') ato = 'persuadir';
    if (ato === 'informar' && !(c?.oculto[fal]?.length)) ato = 'comentar';
    if (c && !c.encerrada && !c.pediuFim && c.turnos >= 8 && rnd() < 0.35) { ato = 'encerrar'; c.pediuFim = true; }
    return { ato, motivo: ato === (DO_ANTIGO[pedido] || pedido) ? 'intenção da cena' : 'ajuste pela situação' };
  }

  /** Realiza um ato próprio (não coberto pela prosa) com o assunto da conversa. */
  function realizar(ato, topico) {
    const lst = MOLDES[ato]; if (!lst) return null;
    const [tema, n, g] = topico || []; const ent = n ? (ASSUNTOS[tema] || []).find((x) => x[1] === n) : null;
    const o = n ? `${g === 'f' ? 'a' : 'o'} ${n}` : 'isso'; const pr = ent ? pick(ent[2]) : null;
    const usaveis = lst.filter((m) => (!/\{pr\}/.test(m) || pr) && (!/\{[oO]|_o\}/.test(m) || n));
    const pool = usaveis.length ? usaveis : lst.filter((x) => !/\{/.test(x)); const menor = Math.min(...pool.map((x) => usoMolde.get(x) || 0)); const m = pick(pool.filter((x) => (usoMolde.get(x) || 0) === menor)); usoMolde.set(m, (usoMolde.get(m) || 0) + 1);
    if (!m) return null;
    return m.replace('{O}', cap(o)).replace('{o}', o).replace('{pr}', pr || '').replace('{de_o}', contraiDe(o)).replace('{em_o}', contraiEm(o)).replace('{sobre_o}', 'sobre ' + o);
  }

  /** Forma de tratamento de quem fala para quem ouve (posição, intimidade, formalidade). */
  function tratamento(fal, ouv) {
    const pf = perfil(fal); const r = rel(fal, ouv) || {}; const ro = rel(ouv, fal) || {};
    if (TITULO[ouv] && (pf.formalidade > 0.4 || fal === 'G')) return `${TITULO[ouv]} ${P[ouv].nome}`;
    if (fal === 'X' && ouv === 'G') return pf.formalidade > 0.6 ? 'jovem mestre' : 'herdeiro';
    if ((ro.autoridade || 0) < 0 && (r.autoridade || 0) > 2) return P[ouv].nome;
    if ((r.afeto || 0) > 4 && P[ouv].apelidos?.length && pf.formalidade < 0.4) return P[ouv].nome;
    return P[ouv].nome;
  }

  /** Aplica a voz: tratamento, expressão recorrente (com intervalo), hesitação, pressão, ironia, argumentação, agressividade. */
  function vozear(linha, ato, fal, ouv) {
    const pf = perfil(fal); linhas++; let t = linha; const marcas = [];
    const em = emocao(fal); const pressao = !!(em.dom && em.dom.i > 0.85 && rnd() < 0.5);
    if (pressao) { stats.pressao++; if (pf.sobPressao === 'fecha') { t = t.split(/(?<=[.!?])\s/)[0]; marcas.push('fecha sob pressão'); } else if (pf.sobPressao === 'hesita' && !/^Eu…/.test(t) && ['responder', 'admitir', 'justificar', 'solicitar', 'desviar', 'concordar'].includes(ato)) { t = `Eu… ${t.charAt(0).toLowerCase()}${t.slice(1)}`; marcas.push('hesita'); stats.hesitacoes++; } else if (['recusar', 'discordar', 'ordenar'].includes(ato)) { t = t.replace(/[.!]?$/, '. E não me faça repetir.'); marcas.push('ataca sob pressão'); } }
    else if (pf.hesitacao > 0.45 && ['responder', 'admitir', 'justificar', 'solicitar'].includes(ato) && rnd() < 0.15) { t = `Eu… ${t.charAt(0).toLowerCase()}${t.slice(1)}`; marcas.push('hesita'); stats.hesitacoes++; }
    if (ato === 'persuadir' || ato === 'justificar') { const pa = PREF_ARG[pf.argumentacao]; if (pa && rnd() < 0.5) { t = pa + t.charAt(0).toLowerCase() + t.slice(1); marcas.push('argumenta: ' + pf.argumentacao); } }
    if (pf.ironia > 0.5 && ['concordar', 'comentar', 'responder'].includes(ato) && rnd() < 0.25) { t = t.replace(/[.!]?$/, '. Que novidade.'); marcas.push('ironia'); }
    if (pf.formalidade > 0.7) t = t.replace(/\btá\b/g, 'está').replace(/\bpra\b/g, 'para').replace(/\bné\?/g, 'não é?');
    // expressão recorrente: no máximo uma a cada 14 falas do mesmo personagem
    const ult = usoExpr.get(fal) ?? -99; if (linhas - ult >= 14 && rnd() < 0.18 && !pressao) { const ex = pick(pf.expressoes); if (!t.includes(ex)) { t = /\?$/.test(t) ? `${ex} ${t}` : `${t} ${ex}`; usoExpr.set(fal, linhas); stats.expressoes++; marcas.push('expressão recorrente'); } }
    // tratamento (vocativo) quando a fala se dirige ao outro
    if (['ordenar', 'solicitar', 'consolar', 'acusar', 'ameacar', 'persuadir'].includes(ato) && rnd() < 0.35 && ouv && P[ouv]) { const tt = tratamento(fal, ouv); t = t.replace(/([.?!])$/, `, ${tt}$1`); stats.tratamentos[tt] = (stats.tratamentos[tt] || 0) + 1; marcas.push('tratamento'); }
    return { texto: t, marcas };
  }

  /** Subtexto: emoção forte e negativa escondida por quem tem autocontrole → gesto que trai; o outro percebe se tem empatia. */
  function subtexto(ato, fal, ouv) {
    const em = emocao(fal); const t = tr(fal);
    if (!em.dom || !['medo', 'raiva', 'tristeza', 'vergonha', 'culpa', 'frustracao', 'decepcao'].includes(em.dom.e) || em.dom.i < 0.35 || t.autocontrole < 0.5 || !['concordar', 'responder', 'desviar', 'encerrar', 'mentir', 'comentar'].includes(ato)) return null;
    stats.subtexto++;
    const percebe = ouv && tr(ouv).empatia > 0.6 || (ouv === 'G'); if (percebe) stats.percebido++;
    return { literal: ato, intencao: 'esconder', emocaoVerdadeira: em.dom.e, emocaoMostrada: 'calma', percebido: !!percebe, gesto: pick(['sem tirar os olhos do chão', 'com a voz firme demais', 'apertando as mãos uma na outra', 'sem olhar para ninguém', 'rápido demais']) };
  }

  /** Registra a fala: pares adjacentes, consequências (aplicadas por quem chama via callbacks). */
  function registrar(ato, fal, ouv, texto, extra = {}) {
    stats.atos[ato] = (stats.atos[ato] || 0) + 1;
    const c = atual; if (!c) return;
    c.turnos++; c.historico.push({ ato, de: fal, para: ouv, texto: texto.slice(0, 80) }); if (c.historico.length > 12) c.historico.shift();
    const pend = c.pendentes.findIndex((q) => q.para === fal); let responde = null;
    if (pend >= 0 && ['responder', 'recusar', 'desviar', 'mentir', 'interromper', 'admitir'].includes(ato)) { const q = c.pendentes.splice(pend, 1)[0]; stats.pares.fechados++; stats.pares.porResposta[ato] = (stats.pares.porResposta[ato] || 0) + 1; c.respostas.push({ pergunta: q.texto, resposta: ato, id: q.id ?? null, tipo: q.tipo ?? null }); responde = { pergunta: q.id ?? null, texto: q.texto, tipo: q.tipo ?? tipoDePergunta(q.texto), de: q.de, modo: ato }; }
    // v4.50 · BUG-026: resposta sem pergunta pendente responde ao turno anterior do outro (a proposição que ele trouxe)
    else if (RESPONDEM.has(ato)) { const t0 = [...c.historico].reverse().find((h, i) => i > 0 && h.de !== fal); if (t0) responde = { pergunta: null, texto: t0.texto, tipo: 'turno', de: t0.de, modo: ato }; }
    if (ato === 'perguntar' || /\?$/.test(texto)) { c.nq = (c.nq || 0) + 1; c.pendentes.push({ id: `q${c.nq}`, de: fal, para: ouv, texto: texto.slice(0, 80), tipo: tipoDePergunta(texto) }); stats.pares.abertos++; }
    // v4.50 · P10-A-01: o que foi afirmado entra como proposição da conversa (quem disse, o quê, verdadeira ou não, e a que respondeu)
    if (PROPOE.has(ato)) { (c.proposicoes ||= []).push({ de: fal, para: ouv, texto: texto.slice(0, 100), ato, verdadeira: ato !== 'mentir', responde: responde?.pergunta ?? null }); if (c.proposicoes.length > 16) c.proposicoes.shift(); }
    if (ato === 'encerrar') { c.encerrada = true; stats.encerradas++; }
    if (extra.topico && !c.secundarios.some((x) => x[1] === extra.topico[1]) && c.assunto?.[1] !== extra.topico[1]) c.secundarios.push(extra.topico);
    return responde;
  }
  /** v4.50 · P10-A-01: o estado proposicional da conversa atual (assunto, proposições, perguntas abertas e respondidas). */
  function estado() {
    const c = atual; if (!c) return null;
    return { participantes: [...c.participantes], assunto: c.assunto, secundarios: c.secundarios.map((x) => x), proposicoes: (c.proposicoes || []).map((x) => ({ ...x })), abertas: c.pendentes.map((q) => ({ ...q })), respondidas: c.respostas.map((r) => ({ ...r })), turnos: c.turnos, encerrada: c.encerrada };
  }
  /** Consequências da fala, por ato: o que muda na informação, na emoção e na relação. */
  function consequencias(ato) {
    const out = { relacao: null, emocao: null, informa: false, efeitos: ATOS_DE_FALA[ato]?.efeitos ?? [], intencao: ATOS_DE_FALA[ato]?.intencao ?? null }; /* P10-B-01: os efeitos declarados do ato */
    if (['informar', 'admitir', 'corrigir', 'responder'].includes(ato)) out.informa = true;
    if (ato === 'consolar') { out.emocao = 0.3; out.relacao = ['afeto', 1]; }
    if (ato === 'acusar') { out.emocao = -0.3; out.relacao = ['confianca', -1]; }
    if (ato === 'ameacar') { out.emocao = -0.4; out.relacao = ['medo', 1]; }
    if (ato === 'concordar') out.relacao = ['afeto', 0.5];
    if (ato === 'recusar' || ato === 'discordar') out.relacao = ['confianca', -0.5];
    if (ato === 'agradecer') out.relacao = ['afeto', 1];
    if (out.informa) stats.consequencias.informacao++; if (out.emocao) stats.consequencias.emocao++; if (out.relacao) stats.consequencias.relacao++;
    return out;
  }
  const dicendi = (ato) => { const T = dicendiAmplo && DICENDI_AMPLO[ato] ? DICENDI_AMPLO[ato] : DICENDI[ato]; return T ? pick(T) : null; };
  function exportar() {
    return { conversas: DF.conversas + conversas.length, encerradas: stats.encerradas, atos: stats.atos, atosDistintos: Object.keys(stats.atos).length, pares: stats.pares, perguntasSemResposta: conversas.reduce((s, c) => s + c.pendentes.length, DF.perguntasSemResposta), subtexto: stats.subtexto, subtextoPercebido: stats.percebido, expressoesRecorrentes: stats.expressoes, tratamentos: stats.tratamentos, hesitacoes: stats.hesitacoes, falasSobPressao: stats.pressao, consequencias: stats.consequencias, perfis: Object.fromEntries(Object.keys(perfis).map((k) => [P[k]?.nome || k, perfis[k]])), ultimas: conversas.slice(-3).map((c) => ({ participantes: c.participantes.map((x) => P[x]?.nome), assunto: c.assunto?.[1] || null, secundarios: c.secundarios.map((x) => x[1]), turnos: c.turnos, historico: c.historico.slice(-6), pendentes: c.pendentes.length, encerrada: c.encerrada })) };
  }
  // v4.2 · P01-B: instantâneo e restauração da conversa para desfazer o que um candidato recusado mudou
  const copia = (c) => (c ? Object.fromEntries(Object.entries(c).map(([k, v]) => [k, Array.isArray(v) ? v.map((x) => (x && typeof x === 'object' && !Array.isArray(x) ? { ...x } : x)) : v && typeof v === 'object' && Object.getPrototypeOf(v) === Object.prototype ? { ...v } : v])) : null);
  const instantaneo = () => ({ atual, copia: copia(atual), n: conversas.length });
  const restaurar = (x) => { conversas.length = x.n; atual = x.atual; if (atual && x.copia) { for (const k of Object.keys(atual)) if (!(k in x.copia)) delete atual[k]; Object.assign(atual, x.copia); } };
  return exporEstado({ compactar, abrir, fechar, instantaneo, restaurar, get atual() { return atual; }, estadoConversa: estado, decidir, realizar, vozear, subtexto, registrar, consequencias, dicendi, perfil, tratamento, exportar, stats, ATOS }, { perfis, usoExpr, usoMolde, conversas, stats, DF }, { linhas: [() => linhas, (x) => { linhas = x; }], atual: [() => atual, (x) => { atual = x; }] });
}
