/**
 * T8–T15 · Os 8 detectores, um por função do narrador.
 */
import { u } from '../re.js';
import { pontuar } from '../registro.js';
import {
  PERCEPCAO, MENTE, EMOCOES, FALA, ESTADO, EXPOSICAO, ESTRUTURA_INICIO, POV_CABECALHO,
  ENUNCIACAO, AVALIATIVOS, MODALIZADORES, SENSORIAL, ESPACIAL, DEITICOS, INTERJEICOES,
  PRONOMES_3P,
} from '../lexico.js';

const conta = (lista, conjunto) => lista.reduce((n, w) => n + (conjunto.has(w) ? 1 : 0), 0);

/* ---------- T8 · Representar: ação e fala em cena ---------- */
export function representar(frase, pre) {
  if (frase.tipo === 'quebra' || frase.tipo === 'titulo') return { score: 0, pistas: [] };
  const { tempos, minus, palavras } = pre;
  const verbosFala = conta(minus, FALA);
  const estados = conta(minus, ESTADO);
  const mente = conta(minus, MENTE);
  const acao = Math.max(0, tempos.perfeito - verbosFala - mente);
  return pontuar([
    [frase.tipo === 'dialogo' ? 1.4 : 0, 'fala de personagem'],
    [verbosFala ? 0.8 : 0, 'verbo de fala'],
    [acao * 0.55, 'verbo de ação no perfeito'],
    [pre.curta && acao ? 0.3 : 0, 'frase curta de ação'],
    [-0.25 * estados, ''],
    [-0.3 * tempos.mais_que_perfeito, ''],
    [palavras.length > 35 ? -0.3 : 0, ''],
  ]);
}

/* ---------- T9 · Expor: contexto, passado anterior, regras ---------- */
export function expor(frase, pre) {
  if (frase.tipo === 'dialogo' || frase.tipo === 'quebra' || frase.tipo === 'titulo') return { score: 0, pistas: [] };
  const sinais = EXPOSICAO.map((re, i) => [re.test(frase.texto) ? [0.7, 0.45, 0.8, 0.4, 0.9, 0.45][i] : 0,
    ['marca de passado anterior', 'explicação causal', 'regra ou funcionamento', 'generalização', 'mais-que-perfeito composto', 'fonte da informação'][i]]);
  sinais[3][0] = sinais[3][0] ? 0.45 : 0;
  sinais.push([pre.tempos.mais_que_perfeito * 0.6, 'mais-que-perfeito simples']);
  sinais.push([pre.palavras.length > 25 ? 0.15 : 0, 'frase longa']);
  return pontuar(sinais);
}

/* ---------- T10 · Enunciar: a voz que conta se mostra ---------- */
export function enunciar(frase, pre, ctx) {
  if (frase.tipo === 'quebra' || frase.tipo === 'titulo' || frase.tipo === 'dialogo') return { score: 0, pistas: [] };
  const presenteDoNarrador = u(/\b(conto|lembro|confesso|admito|sei|acho|digo|penso|imagino|confesso)\b/i).test(frase.texto) && pre.primeiraPessoa > 0;
  return pontuar([
    [ENUNCIACAO[0].test(frase.texto) ? 1.4 : 0, 'fala com o leitor'],
    [ENUNCIACAO[1].test(frase.texto) ? 1.0 : 0, 'comentário sobre a própria narração'],
    [ENUNCIACAO[2].test(frase.texto) ? 0.8 : 0, '"você" do leitor'],
    [presenteDoNarrador ? 0.7 : 0, 'presente da narração em 1ª pessoa'],
    [ctx.narrador.pessoa === 1 && pre.primeiraPessoa > 0 ? 0.2 : 0, 'narrador em 1ª pessoa'],
  ]);
}

/* ---------- T11 · Descrever: espaço, aparência, sensação ---------- */
export function descrever(frase, pre) {
  if (frase.tipo === 'dialogo' || frase.tipo === 'quebra' || frase.tipo === 'titulo') return { score: 0, pistas: [] };
  const { minus, tempos } = pre;
  const sensorial = conta(minus, SENSORIAL);
  const espacial = ESPACIAL.test(frase.texto);
  // "tinha ferido" é mais-que-perfeito, não estado
  const estados = Math.max(0, conta(minus, ESTADO) - (EXPOSICAO[4].test(frase.texto) ? 1 : 0));
  const concreto = sensorial > 0 || espacial;
  const imperfeitoAcao = Math.max(0, tempos.imperfeito - estados);
  return pontuar([
    [estados * (concreto ? 0.5 : 0.15), 'verbo de estado'],
    [imperfeitoAcao * 0.35, 'imperfeito durativo'],
    [Math.min(sensorial, 4) * 0.3, 'palavra sensorial'],
    [espacial ? 0.45 : 0, 'posição no espaço'],
    [pre.pergunta || pre.exclamacao ? -0.6 : 0, ''],
    [u(/\bcomo (um|uma|se)\b/i).test(frase.texto) ? 0.35 : 0, 'comparação'],
    [-0.35 * Math.max(0, tempos.perfeito - 1), ''],
    [-0.4 * conta(minus, MENTE), ''],
  ]);
}

/* ---------- T12 · Interiorizar: entrar na mente (modos de Cohn) ---------- */
export function interiorizar(frase, pre, ctx) {
  if (frase.tipo === 'quebra' || frase.tipo === 'titulo') return { score: 0, pistas: [], quem: null, modo: null };
  const { minus, tempos } = pre;
  const mente = conta(minus, MENTE);
  const emocao = conta(minus, EMOCOES);
  const texto = frase.texto;

  // Modo 3 · monólogo citado: "pensou" junto de fala/itálico/aspas, ou fala que é pensamento
  const citado = (mente > 0 && (frase.fala > 0.3 || /["“«*_]/.test(texto) || frase.italicos?.length))
    || u(/\b(pensou|perguntou-se|disse a si mesm[oa]|murmurou para si)\b/i).test(texto) && frase.tipo === 'dialogo';

  // Modo 2 · indireto livre: pergunta/exclamação/interjeição na narração, ou dêitico de presente com passado
  const narracao = frase.tipo === 'narracao';
  const pergExcl = narracao && (pre.pergunta || pre.exclamacao);
  const interj = narracao && INTERJEICOES.test(texto);
  const deitico = narracao && DEITICOS.test(texto) && (tempos.imperfeito + tempos.perfeito + tempos.futuro_pret) > 0;
  const semVerbo = tempos.perfeito + tempos.imperfeito + tempos.mais_que_perfeito + tempos.futuro_pret === 0;
  // fragmento sem verbo ("Outro mundo.", "Rápido demais.") soa como pensamento de quem está no foco
  const fragmento = narracao && pre.palavras.length <= 5 && tempos.perfeito === 0 && !ESTADO_INICIAL.test(texto)
    && (semVerbo || pre.palavras.length <= 3) && (ctx.focoAtual || (semVerbo && pre.palavras.length <= 3 && ctx.ultimoNome));
  const tagFinal = narracao && /,\s*(claro|óbvio|né|lógico|pelo visto|aparentemente)[.!?]?$/i.test(texto);
  const livre = pergExcl || interj || tagFinal || (deitico && (mente || tempos.futuro_pret || pre.curta)) || fragmento;

  // Modo 1 · psiconarração: verbo de mente ou emoção nomeada, sem os sinais acima
  const psico = mente > 0 || emocao > 0;

  const r = pontuar([
    [citado ? 1.3 : 0, 'pensamento citado'],
    [pergExcl ? 0.9 : 0, 'pergunta/exclamação na narração'],
    [interj ? 0.9 : 0, 'interjeição na narração'],
    [tagFinal ? 0.9 : 0, 'comentário colado ao pensamento ("…, claro.")'],
    [deitico && livre ? 0.6 : 0, 'agora/aqui com verbo no passado'],
    [fragmento && livre ? 0.6 : 0, 'fragmento de pensamento'],
    [tempos.futuro_pret && narracao ? 0.35 : 0, 'futuro do pretérito'],
    [mente * 0.75, 'verbo de pensamento ou memória'],
    [emocao * 0.45, 'emoção nomeada'],
    [frase.tipo === 'dialogo' && !citado ? -1 : 0, ''],
  ]);
  const modo = r.score < 0.2 ? null : citado ? 3 : livre ? 2 : psico ? 1 : 2;

  // De quem é a mente: sujeito com nome perto do verbo de mente; senão o foco atual
  let quem = null;
  if (r.score >= 0.2) {
    const iMente = minus.findIndex((w) => MENTE.has(w) || EMOCOES.has(w));
    const nomes = pre.nomes;
    if (nomes.length && iMente >= 0) {
      const antes = nomes.filter((n) => n.pos < iMente);
      quem = (antes.length ? antes[antes.length - 1] : nomes[0]).nome;
    } else if (nomes.length === 1 && psico) {
      quem = nomes[0].nome;
    }
    if (!quem && ctx.narrador.pessoa === 1 && pre.primeiraPessoa > 0) quem = 'narrador';
    // pronome no começo ("Ela sabia...") resolve pelo gênero antes de cair no foco atual
    const pron = minus.slice(0, 3).find((w) => w === 'ele' || w === 'ela');
    if (!quem && pron && ctx.resolverPronome) quem = ctx.resolverPronome(pron);
    if (!quem) quem = ctx.focoAtual || ctx.ultimaMente || ctx.ultimoNome || null;
  }
  return { ...r, quem, modo };
}
const ESTADO_INICIAL = u(/^(era|estava|havia|tinha)\b/i);

/* ---------- T13 · Estruturar: ordem, cortes, transições ---------- */
export function estruturar(frase, pre, ctx) {
  if (frase.tipo === 'quebra') return { score: 0.95, pistas: ['quebra de cena'], marca: 'quebra' };
  if (frase.tipo === 'titulo') return { score: 0.9, pistas: ['título ou cabeçalho'], marca: 'titulo' };
  const t = frase.texto;
  const inicioTempo = ESTRUTURA_INICIO[0].test(t) || ESTRUTURA_INICIO[1].test(t);
  const analepse = u(/\b(anos antes|dias antes|lembrou-se de quando|naquele tempo|tempos atrás|anos atrás)\b/i).test(t);
  const prolepse = u(/\b(mais tarde ele|anos depois ela|ele ainda não sabia|ela ainda não sabia|só (descobriria|saberia|entenderia))\b/i).test(t);
  const primeiraDoParagrafo = ctx.anterior && ctx.anterior.paragrafo !== frase.paragrafo;
  const r = pontuar([
    [inicioTempo ? 1.3 : 0, 'transição de tempo ou lugar'],
    [ESTRUTURA_INICIO[2].test(t) && primeiraDoParagrafo ? 0.35 : 0, 'conector de sequência'],
    [analepse ? 0.9 : 0, 'volta ao passado (analepse)'],
    [prolepse ? 1.0 : 0, 'antecipação (prolepse)'],
    [ctx.depoisDeQuebra ? 0.25 : 0, 'abre cena nova'],
  ]);
  return { ...r, marca: analepse ? 'analepse' : prolepse ? 'prolepse' : inicioTempo ? 'transicao' : null };
}

/* ---------- T14 · Focalizar: por quais olhos ---------- */
export function focalizar(frase, pre, ctx) {
  if (frase.tipo === 'quebra') return { score: 0, pistas: [], quem: null, marcado: false };
  // Cabeçalho de POV ("POV Megumi") é a marca mais forte
  if (frase.tipo === 'titulo') {
    for (const re of POV_CABECALHO) {
      const m = frase.texto.match(re);
      if (m) {
        const nome = ctx.personagens.get(m[1].toLowerCase()) || m[1];
        return { score: 1, pistas: ['cabeçalho de ponto de vista'], quem: nome, marcado: true };
      }
    }
    return { score: 0, pistas: [], quem: null, marcado: false };
  }
  if (frase.tipo === 'dialogo') return { score: 0, pistas: [], quem: null, marcado: false };

  const { minus, nomes } = pre;
  const iPerc = minus.findIndex((w) => PERCEPCAO.has(w));
  let quem = null;
  const pistas = [];
  let soma = 0;
  if (iPerc >= 0) {
    // sujeito: o nome mais próximo antes do verbo de percepção
    const antes = nomes.filter((n) => n.pos < iPerc && iPerc - n.pos <= 6);
    if (antes.length) {
      quem = antes[antes.length - 1].nome;
      soma += 1.2;
      pistas.push(`percepção atribuída a ${quem}`);
    } else if (pre.primeiraPessoa > 0 && ctx.narrador.pessoa === 1) {
      quem = 'narrador';
      soma += 0.9;
      pistas.push('percepção do narrador em 1ª pessoa');
    } else if (minus.slice(Math.max(0, iPerc - 3), iPerc).some((w) => PRONOMES_3P.has(w))) {
      const pron = minus.slice(Math.max(0, iPerc - 3), iPerc).find((w) => PRONOMES_3P.has(w));
      quem = (ctx.resolverPronome && ctx.resolverPronome(pron)) || ctx.focoAtual || ctx.ultimoNome || null;
      soma += quem ? 0.7 : 0.4;
      pistas.push('percepção com pronome');
    }
  }
  if (u(/\bdo ponto de vista de\b|\bpelos olhos de\b/i).test(frase.texto)) {
    const n = nomes[nomes.length - 1];
    if (n) {
      quem = n.nome;
      soma += 1.5;
      pistas.push('marca explícita de ponto de vista');
    }
  }
  // Nome abrindo a frase depois de quebra de cena costuma trocar o foco
  if (!quem && ctx.depoisDeQuebra && nomes.length && nomes[0].pos <= 1) {
    quem = nomes[0].nome;
    soma += 0.4;
    pistas.push('personagem abre a cena');
  }
  const score = soma <= 0 ? 0 : 1 - Math.exp(-soma);
  return { score, pistas, quem, marcado: Boolean(quem) };
}

/* ---------- T15 · Avaliar: o juízo do narrador ---------- */
export function avaliar(frase, pre) {
  if (frase.tipo === 'quebra' || frase.tipo === 'titulo' || frase.tipo === 'dialogo') return { score: 0, pistas: [] };
  // o que está entre aspas ou *itálico* é voz de personagem, não juízo do narrador
  let semCitacao = frase.texto.replace(/\*[^*]+\*|_[^_]+_|"[^"]*"|“[^”]*”|«[^»]*»/g, ' ');
  for (const t of frase.italicos || []) semCitacao = semCitacao.replace(t, ' ');
  const minus = semCitacao.toLowerCase().match(/[a-zà-ÿ]+/g) || [];
  const n = conta(minus, AVALIATIVOS);
  return pontuar([
    [n * 0.75, 'palavra de juízo'],
    [MODALIZADORES.test(semCitacao) ? 0.55 : 0, 'modalizador'],
    [u(/\b(mais|menos) \w+ (do )?que\b/i).test(frase.texto) ? 0.25 : 0, 'comparação de valor'],
    [u(/\b(como sempre|é claro|típico|obviamente)\b/i).test(semCitacao) ? 0.5 : 0, 'ironia'],
    [u(/\b(deveria|não deveria|devia ter)\b/i).test(frase.texto) ? 0.45 : 0, 'julgamento moral'],
  ]);
}

export const DETECTORES = { representar, expor, enunciar, descrever, interiorizar, estruturar, focalizar, avaliar };
