/**
 * Fase 4 · agentes (seções 19–26 da especificação v4).
 *
 * Cada personagem é um agente BDI: crenças (vindas do núcleo), desejos (vindos das necessidades e do perfil),
 * intenções (um objetivo escolhido com um plano). O ciclo, a cada capítulo, é:
 *   perceber → interpretar → atualizar crenças → necessidades → escolher objetivo → planejar → agir → observar → aprender.
 *
 * - Personalidade em 18 traços (0–1), derivada dos traços do elenco, dos desejos e dos valores do perfil, e que muda
 *   por experiência (sempre com causa registrada). Os traços entram no custo das ações, na escolha do objetivo, na
 *   persistência, na forma de responder no diálogo e no peso das mudanças de relação.
 * - Necessidades em 8 tipos, com déficit que cresce e é satisfeito por ações; necessidade forte vira objetivo.
 * - Conflito interno: dois objetivos incompatíveis com utilidade próxima formam um dilema na simulação (hesitação,
 *   sacrifício, arrependimento, dissonância entre valor e ação, abandono).
 * - Teoria da mente com 2 níveis no máximo: "A crê que B sabe X", "A suspeita que C engana B", "A crê que B não sabe".
 * - Relações em 18 dimensões, direcionais, com histórico e causa de cada mudança.
 * - GOAP: busca A* sobre ações com pré-condições, efeitos, custo, duração, risco, recursos e chance de sucesso.
 * - Aprendizado: habilidade por prática, estimativa de sucesso por ação, hábitos, erros, traumas e sua superação,
 *   especialização, transmissão de conhecimento e abandono de objetivos.
 * - Simulação fora de cena em níveis de detalhe (detalhado, resumido, agregado), com agenda e reativação.
 *
 * Sem estado de módulo: tudo vive na instância de criarAgentes. Usa um gerador próprio, derivado da semente, para não
 * mexer nos sorteios da prosa.
 */
import { perfisDoElenco } from './motivos.js';
import { CRITERIOS, avaliarOpcao, compararOpcoes, opcaoDoObjetivo } from './criterios.js';
import { deliberar, lerDeliberacao, deveresDe, violacoesDe } from './deliberador.js';
import { avaliarAcordo as avaliarAcordoVE, FONTES_SEM_TROCA } from './acordos.js';
import { FONTES, criarFontesAgente } from './fontes.js';
import { criticoPsicologico, psiqueDoAgente, decidir as decidirPsique, conflitoInterno } from './psicologia.js';
import { construirCadeia, validarCadeia, lerCadeia, criarIndiceDePorques } from './porques.js';
import { exporEstado, escalarRng, fabricar } from './serializacao.js';

export const TRACOS = ['ambicao', 'curiosidade', 'impulsividade', 'prudencia', 'empatia', 'agressividade', 'honestidade', 'lealdade', 'orgulho', 'disciplina', 'autocontrole', 'inteligencia', 'criatividade', 'risco', 'adaptabilidade', 'sociabilidade', 'paciencia', 'competitividade'];
export const NECESSIDADES = ['fisica', 'psicologica', 'emocional', 'social', 'material', 'intelectual', 'existencial', 'estrategica'];
export const DIMENSOES = ['afeto', 'confianca', 'respeito', 'medo', 'rivalidade', 'admiracao', 'gratidao', 'ressentimento', 'dependencia', 'obrigacao', 'intimidade', 'atracao', 'inveja', 'interesse', 'divida', 'autoridade', 'lealdade', 'hostilidade', 'reputacao']; // v4.87 · P05-F-01: reputação (a fama de B aos olhos de A) completa as 19 da seção 51

// adjetivo do elenco → deslocamento dos traços
const ADJ = {
  debochado: { orgulho: 0.2, impulsividade: 0.15, sociabilidade: 0.1, autocontrole: -0.1 },
  curioso: { curiosidade: 0.3, criatividade: 0.1 }, curiosa: { curiosidade: 0.3, criatividade: 0.1 },
  protetor: { empatia: 0.2, lealdade: 0.2, agressividade: 0.05 }, protetora: { empatia: 0.2, lealdade: 0.2 },
  severo: { disciplina: 0.25, autocontrole: 0.15, paciencia: -0.05, empatia: -0.05 },
  justo: { honestidade: 0.25, lealdade: 0.1 }, justa: { honestidade: 0.25, lealdade: 0.1 },
  calmo: { paciencia: 0.25, autocontrole: 0.2, impulsividade: -0.2 }, calma: { paciencia: 0.25, autocontrole: 0.2, impulsividade: -0.2 },
  'irônico': { inteligencia: 0.1, orgulho: 0.05, sociabilidade: -0.05 }, 'irônica': { inteligencia: 0.1, orgulho: 0.05, sociabilidade: -0.05 },
  'sério': { disciplina: 0.2, sociabilidade: -0.1, impulsividade: -0.1 }, 'séria': { disciplina: 0.2, sociabilidade: -0.1, impulsividade: -0.1 },
  leal: { lealdade: 0.3, honestidade: 0.1 },
  manipulador: { honestidade: -0.35, inteligencia: 0.2, empatia: -0.15, adaptabilidade: 0.15 },
  frio: { empatia: -0.3, autocontrole: 0.25, agressividade: 0.1 }, fria: { empatia: -0.3, autocontrole: 0.25, agressividade: 0.1 },
  'pragmático': { prudencia: 0.15, adaptabilidade: 0.2, honestidade: -0.05 },
  desconfiado: { prudencia: 0.25, sociabilidade: -0.2 }, desconfiada: { prudencia: 0.25, sociabilidade: -0.2 },
  ambicioso: { ambicao: 0.3, competitividade: 0.2 }, ambiciosa: { ambicao: 0.3, competitividade: 0.2 },
};
// desejo do perfil (0–10; 5 é neutro) → traços, com peso
const DES = {
  poder: { ambicao: 1, competitividade: 0.5 }, independencia: { orgulho: 0.5, sociabilidade: -0.5 }, curiosidade: { curiosidade: 1 },
  aceitacao: { sociabilidade: 1 }, ordem: { disciplina: 1, prudencia: 0.5 }, poupanca: { prudencia: 1 }, honra: { honestidade: 0.5, orgulho: 0.5 },
  idealismo: { ambicao: 0.5 }, contato: { sociabilidade: 1 }, familia: { lealdade: 0.5, empatia: 0.5 }, status: { competitividade: 1, orgulho: 0.5 },
  vinganca: { agressividade: 1 }, exercicio: { disciplina: 0.5, risco: 0.5 }, tranquilidade: { risco: -1, prudencia: 0.5, agressividade: -0.5 },
};
// valor do perfil (−10 a 10) → traços
const VAL = {
  lealdade: { lealdade: 1 }, justica: { honestidade: 0.5, empatia: 0.5 }, disciplina: { disciplina: 1 }, franqueza: { honestidade: 1 }, cuidado: { empatia: 1 },
  contrato: { honestidade: 0.5, disciplina: 0.5 }, piedade: { empatia: 1 }, protecaoDosFortes: { empatia: -0.5, ambicao: 0.5 }, tradicao: { adaptabilidade: -1 },
  obediencia: { disciplina: 0.5, adaptabilidade: -0.5 }, verdade: { honestidade: 1 }, liberdade: { adaptabilidade: 0.5 },
};
const lim = (x, a = 0.05, b = 0.95) => Math.max(a, Math.min(b, x));

/** Personalidade inicial de um personagem (determinística). */
/** Chance de sucesso: prior da ação + histórico (sucessos/falhas) + prática na tag (a competência, até 4). Pura (P18-I-01: sonda). */
export function chanceDeSucesso(prior, estimativa = { s: 0, f: 0 }, pratica = 0) {
  /* P15-B-01: prior em [0, 1] (inválido → 0,5), contagens e prática não negativas e finitas; o resultado fica em [0, 0,97] */
  const fin = (x, d) => (typeof x === 'number' && Number.isFinite(x) ? x : d);
  const e = estimativa || { s: 0, f: 0 }; const p0 = Math.max(0, Math.min(1, fin(prior, 0.5))); const s = Math.max(0, fin(e.s, 0)), f = Math.max(0, fin(e.f, 0));
  return Math.max(0, Math.min(0.97, (p0 * 2 + s) / (2 + s + f) + 0.04 * Math.min(4, Math.max(0, fin(pratica, 0)))));
}
export function personalidadeDe(p, perfil = p?.perfil ?? null) {
  const t = Object.fromEntries(TRACOS.map((k) => [k, 0.5]));
  for (const a of p.tracos || []) for (const [k, d] of Object.entries(ADJ[a] || {})) t[k] += d;
  for (const [d, v] of Object.entries(perfil?.desejos || {})) for (const [k, w] of Object.entries(DES[d] || {})) t[k] += (v - 5) * 0.03 * w;
  for (const [d, v] of Object.entries(perfil?.padroes || {})) for (const [k, w] of Object.entries(VAL[d] || {})) t[k] += v * 0.02 * w;
  for (const k of TRACOS) t[k] = +lim(t[k]).toFixed(3);
  return t;
}

/**
 * Ações dos agentes (GOAP, seção 28). pre: condições sobre o estado do agente ('>=n' numérico ou valor exato);
 * efe: +n soma, valor fixa. custo base, dur em capítulos, risco 0–1, prob de sucesso, tags (aprendizado e conflito),
 * desonesta (pesa contra a honestidade), contraG (atinge o protagonista e pode chegar ao texto como interferência),
 * necessidade que satisfaz, visivel (o que aliados fazem às claras e o texto pode mencionar depois).
 */
export const ACOES_AGENTE = {
  vigiar: { pre: {}, efe: { info_G: 1 }, custo: 1, dur: 1, risco: 0.1, prob: 0.8, tags: ['investigar'] },
  investigar: { pre: { info_G: '>=1' }, efe: { info_G: 1, segredo_G: true }, custo: 2, dur: 1, risco: 0.2, prob: 0.6, tags: ['investigar'], necessidade: 'intelectual' },
  trabalhar: { pre: {}, efe: { recursos: 2 }, custo: 2, dur: 1, risco: 0.05, prob: 0.9, tags: ['trabalho'], necessidade: 'material', visivel: true },
  subornar: { pre: { recursos: '>=2' }, efe: { aliados: 1, recursos: -2 }, custo: 1.5, dur: 1, risco: 0.3, prob: 0.7, tags: ['engano', 'social'], desonesta: true },
  negociar: { pre: {}, efe: { aliados: 1 }, custo: 2.5, dur: 1, risco: 0.15, prob: 0.5, tags: ['social'], necessidade: 'social' },
  recrutar: { pre: { recursos: '>=2' }, efe: { capanga: true, recursos: -2 }, custo: 1.5, dur: 1, risco: 0.2, prob: 0.7, tags: ['violencia', 'social'] },
  espalhar_boato: { pre: { info_G: '>=1' }, efe: { boato: true, G_sem_apoio: true }, custo: 1.5, dur: 1, risco: 0.25, prob: 0.65, tags: ['engano'], desonesta: true, contraG: 'boato' },
  pressionar_conselho: { pre: { aliados: '>=1' }, efe: { conselho: true, G_sem_apoio: true }, custo: 2, dur: 1, risco: 0.2, prob: 0.6, tags: ['politica'], contraG: 'apoio' },
  preparar_armadilha: { pre: { info_G: '>=2' }, efe: { armadilha: true }, custo: 2, dur: 2, risco: 0.3, prob: 0.7, tags: ['violencia', 'plano'], contraG: 'armadilha' },
  enviar_capanga: { pre: { capanga: true }, efe: { info_G: 1, capanga: false, testou_G: true }, custo: 1.5, dur: 1, risco: 0.35, prob: 0.6, tags: ['violencia'], contraG: 'capanga' },
  atacar: { pre: { armadilha: true, info_G: '>=2' }, efe: { confronto: true }, custo: 3, dur: 1, risco: 0.7, prob: 0.35, tags: ['violencia'] },
  treinar: { pre: {}, efe: { forca: 1 }, custo: 2, dur: 1, risco: 0.1, prob: 0.8, tags: ['treino'], necessidade: 'estrategica', visivel: true },
  descansar: { pre: {}, efe: { descansado: true }, custo: 1, dur: 1, risco: 0, prob: 1, tags: ['descanso'], necessidade: 'fisica', visivel: true },
  aproximar_G: { pre: { info_G: '>=1' }, efe: { G_simpatiza: 1 }, custo: 2, dur: 1, risco: 0.2, prob: 0.55, tags: ['social'], contraG: 'recado' },
  pregar: { pre: {}, efe: { seguidores: 1 }, custo: 2, dur: 1, risco: 0.2, prob: 0.6, tags: ['social', 'ideal'], necessidade: 'existencial' },
  ensinar_alunos: { pre: {}, efe: { alunos: 1 }, custo: 2, dur: 1, risco: 0.05, prob: 0.75, tags: ['treino', 'cuidado'], necessidade: 'existencial', visivel: true },
  cuidar_irma: { pre: {}, efe: { irma_segura: true }, custo: 2, dur: 1, risco: 0.05, prob: 0.7, tags: ['cuidado'], necessidade: 'emocional', visivel: true },
  atender_feridos: { pre: {}, efe: { feridos_atendidos: 1 }, custo: 1.5, dur: 1, risco: 0.05, prob: 0.85, tags: ['cuidado'], necessidade: 'existencial', visivel: true },
  estudar: { pre: {}, efe: { saber: 1 }, custo: 2, dur: 1, risco: 0, prob: 0.8, tags: ['estudo'], necessidade: 'intelectual', visivel: true },
  apagar_rastros: { pre: {}, efe: { rastros_apagados: true }, custo: 1.5, dur: 1, risco: 0.2, prob: 0.7, tags: ['engano'], desonesta: true },
  conviver: { pre: {}, efe: { convivio: true }, custo: 1.5, dur: 1, risco: 0.05, prob: 0.85, tags: ['social'], necessidade: 'social', visivel: true },
};
// o que cada meta do elenco quer como estado (predicado do GOAP); a descrição casa por expressão
const METAS = [
  [/contrato/, { confronto: true }, 'violencia'], [/controlar o herdeiro|herdeiro obediente/, { G_sem_apoio: true, conselho: true }, 'politica'],
  [/atrair|para o seu lado|trazer gojo/i, { G_simpatiza: '>=2' }, 'social'], [/mudar o mundo/, { seguidores: '>=3' }, 'ideal'],
  [/proteger a irmã|família/, { irma_segura: true }, 'cuidado'], [/curar/, { feridos_atendidos: '>=2' }, 'cuidado'],
  [/formar feiticeiros|alunos/, { alunos: '>=2' }, 'cuidado'], [/forte|dominar/, { forca: '>=2' }, 'treino'],
];
const NEC_OBJ = { fisica: [{ descansado: true }, 'descanso'], material: [{ recursos: '>=3' }, 'trabalho'], intelectual: [{ saber: '>=1' }, 'estudo'], social: [{ convivio: true }, 'social'] };
// categorias que puxam para lados opostos (conflito interno, seção 22)
const OPOSTOS = [['violencia', 'cuidado'], ['engano', 'cuidado'], ['descanso', 'violencia'], ['descanso', 'politica'], ['descanso', 'treino'], ['social', 'violencia'], ['trabalho', 'ideal']];
const opostos = (a, b) => OPOSTOS.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
// quanto cada necessidade cresce por capítulo (déficit), antes da personalidade
const DERIVA = { fisica: 0.08, psicologica: 0.04, emocional: 0.05, social: 0.06, material: 0.05, intelectual: 0.04, existencial: 0.03, estrategica: 0.06 };

// o mundo reage: um efeito conseguido não dura para sempre (capítulos até se desfazer)
const DURA = { boato: 2, G_sem_apoio: 3, conselho: 5, armadilha: 4, confronto: 1, testou_G: 2, irma_segura: 3, convivio: 2, segredo_G: 99 };
const RENOVA = ['alunos', 'feridos_atendidos']; // vocação: cumprida a meta, começa outra turma, outro plantão
const satisfaz = (estado, pred) => Object.entries(pred).every(([k, v]) => (typeof v === 'string' && v.startsWith('>=') ? (estado[k] || 0) >= +v.slice(2) : (estado[k] ?? false) === v));
const aplicarEfe = (estado, efe) => { const s = { ...estado }; for (const [k, v] of Object.entries(efe)) s[k] = typeof v === 'number' ? Math.max(0, Math.min(6, (s[k] || 0) + v)) : v; return s; };
const chave = (s) => Object.keys(s).sort().map((k) => k + '=' + s[k]).join(',');
const faltam = (s, pred) => Object.entries(pred).reduce((n, [k, v]) => n + (satisfaz(s, { [k]: v }) ? 0 : typeof v === 'string' ? Math.max(1, +v.slice(2) - (s[k] || 0)) : 1), 0);

/**
 * GOAP com A* (seção 28): menor custo total do estado ao predicado. Heurística admissível: cada condição que falta
 * custa ao menos o menor custo de ação (cada ação resolve no máximo um ponto de condição por vez).
 */
export function planejarGOAP(estado, objetivo, acoes, custoDe, { maxExpansoes = 400, cache = null, cacheChave = null } = {}) {
  const k0 = (cacheChave ?? '') + '|' + chave(estado) + '→' + chave(objetivo);
  if (cache?.has(k0)) return cache.get(k0);
  // só as ações que ajudam: as que mexem num fato do objetivo, ou na pré-condição de uma ação que ajuda (encadeamento para trás)
  const relevantes = new Set(Object.keys(objetivo)); let mudou = true;
  while (mudou) { mudou = false; for (const a of Object.values(acoes)) if (Object.keys(a.efe).some((k) => relevantes.has(k))) for (const k of Object.keys(a.pre)) if (!relevantes.has(k)) { relevantes.add(k); mudou = true; } }
  const lista = Object.entries(acoes).filter(([, a]) => Object.entries(a.efe).some(([k, v]) => relevantes.has(k) && (typeof v !== 'number' || v > 0)));
  if (!lista.length) { const r0 = { plano: null, custo: Infinity, expansoes: 0 }; cache?.set(k0, r0); return r0; }
  const cMin = Math.min(...lista.map(([n, a]) => custoDe(n, a)));
  const h = (s) => faltam(s, objetivo) * cMin;
  const aberto = [{ s: estado, g: 0, f: h(estado), plano: [] }]; const visto = new Map([[chave(estado), 0]]); let exp = 0, res = null;
  while (aberto.length && exp < maxExpansoes) {
    aberto.sort((a, b) => a.f - b.f || a.plano.length - b.plano.length || a.plano.join().localeCompare(b.plano.join()));
    const n = aberto.shift(); exp++;
    if (satisfaz(n.s, objetivo)) { res = { plano: n.plano, custo: +n.g.toFixed(3), expansoes: exp }; break; }
    if (n.plano.length >= 6) continue;
    for (const [nome, a] of lista) {
      if (!satisfaz(n.s, a.pre)) continue;
      const s2 = aplicarEfe(n.s, a.efe); const k = chave(s2); const g = n.g + custoDe(nome, a);
      if (visto.has(k) && visto.get(k) <= g) continue;
      visto.set(k, g); aberto.push({ s: s2, g, f: g + h(s2), plano: [...n.plano, nome] });
    }
  }
  res ||= { plano: null, custo: Infinity, expansoes: exp };
  cache?.set(k0, res);
  return res;
}

const rndDe = (semente) => { let h = 0x811c9dc5; for (const ch of String(semente)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 0x01000193) >>> 0; } let a = h || 1; const r = () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; Object.defineProperty(r, 'estadoRng', { get: () => a, set: (x) => { a = x >>> 0; } }); return r; };

/** Fala de um agente que o texto pode usar quando o aliado aparece (o mundo andou enquanto o protagonista não via). */
const FORA_DE_CENA = {
  trabalhar: (n, f) => `${n} tinha passado os últimos dias cuidando dos próprios assuntos, longe dali.`,
  treinar: (n, f) => `${n} vinha treinando ${f ? 'sozinha' : 'sozinho'}; dava para ver nas mãos.`,
  descansar: (n, f) => `${n} parecia mais ${f ? 'descansada' : 'descansado'} do que da última vez.`,
  atender_feridos: (n) => `${n} tinha passado a noite atendendo feridos e ainda cheirava a desinfetante.`,
  ensinar_alunos: (n) => `${n} vinha de uma aula com os alunos mais novos e ainda tinha giz nos dedos.`,
  cuidar_irma: (n) => `${n} tinha ido ver a irmã antes de vir, mas não disse nada sobre isso.`,
  estudar: (n) => `${n} tinha passado horas debruçado sobre registros antigos.`,
  conviver: (n) => `${n} vinha de um almoço com gente do colégio, de humor melhor que o de costume.`,
};

export function criarAgentes({ P, nucleo = null, semente = '', perfis = perfisDoElenco(P), simulados = null, fatorPlanejamento = 1, limiteCacheGOAP = 512, evolucaoRelacional = true, criterios = CRITERIOS, utilidadePorCriterios = false, fontes = FONTES, custoDeAbandono: custoDeAbandonoLigado = false, deliberadorCriterios = 0, psicologia: pesoPsique = 0, conflitoNaGeracao = false, planosDeMetas = false } = {}) { /* P18-A-02 */
  const rnd = rndDe(semente + '|agentes');
  const FABRICAS = { // v4.3 · funções guardadas no estado, recriadas pelo nome na retomada
    agConfirmarInterferencia: (x, cap) => () => { // o protagonista percebeu: agora ele sabe, e a relação muda
      x.narradoEm = cap; (tom[x.agente].sabe.G ||= new Set()).add('interferencia:' + x.agente); tom[x.agente].naoSabe.G?.delete('interferencia:' + x.agente);
      mudarRelacao('G', x.agente, 'hostilidade', 1.5, `percebeu a interferência (${x.acao.replace(/_/g, ' ')})`, cap); mudarRelacao('G', x.agente, 'confianca', -1, 'interferência', cap);
      if (nucleo) nucleo.emitir('saber', { agente: 'G', fato: 'interferência de ' + nomeDe(x.agente) }, { intencao: 'percebeu', fonte: 'agentes' });
    },
    agNarrado: (id, f) => () => { A[id].narrados.add(f); },
  };
  const ids = Object.keys(P);
  const A = {}; // estado dos agentes
  const R = {}; // relações: R[a][b] = { dim: valor }
  const historicoRel = []; // { cap, de, para, dim, delta, causa, evento }
  // v4.87 · P05-F-01: a fama real de cada um (a soma dos atos públicos, testemunhados ou não) — a reputação percebida pode divergir dela
  const fama = {}; const REP = { semCausa: 0, boatos: 0, atos: 0 };
  // v4.88 · P05-F-02: o que A acha que B sente por ele — perc[A][B][dim] estima R[B][A][dim]; a percepção só se move pelo que A
  // vê (o que B diz ou faz diante dele) e pelo que mentiras e revelações lhe contam. Fica registrada ao lado da relação real
  // v4.89 · P05-F-03: evolução gradual (por capítulo, cada par e dimensão muda no máximo LIMITE_GRADUAL pelo caminho comum; a
  // convivência soma devagar) e eventos transformadores (traição: de uma vez, sem limite, e deixam cicatriz — o que vai na
  // direção contrária volta a 30% por 8 capítulos)
  const LIMITE_GRADUAL = 1.5; const gradual = new Map(); const cicatriz = {}; const EVO = { contidas: 0, transformadores: 0, conviveu: 0, cicatrizadas: 0 }; const transformadosLog = [];
  const perc = {}; const historicoPerc = []; const PERC = { mudancas: 0, enganos: 0, correcoes: 0, ocultas: {} };
  const tom = {}; // teoria da mente: tom[A] = { sabe: {B: Set(fato)}, naoSabe: {B: Set}, suspeita: [{de, engana}] }
  const agenda = []; // ações longas e consequências adiadas
  const filaG = []; // ações que atingem o protagonista e ainda não chegaram ao texto
  const dilemas = []; const aprendizados = []; const acoesLog = [];
  // v4.5 · BUG-031: registros só do relatório — o que é de capítulos ≤ ateCap vira contagem (ficam os últimos que o relatório mostra)
  const AF0 = { acoes: 0, acoesPorTipo: {}, sucesso: 0, porNivel: {}, aprendizadosPorTipo: {}, mudancas: 0 };
  function compactar(ateCap) {
    const conta = (m, k) => { m[k] = (m[k] || 0) + 1; };
    const cortar = (l, manter, f) => { let n = 0; while (n < l.length - manter && l[n].cap <= ateCap) n++; const saem = l.splice(0, n); for (const x of saem) f(x); return saem; };
    // v4.14 · BUG-031: o que o agente fez fora de cena só pode ser narrado até 2 capítulos depois — o resto sai (e a marca de narrado junto)
    for (const ag of Object.values(A)) { let n = 0; while (n < ag.foraDeCena.length && ag.foraDeCena[n].cap <= ateCap) n++; for (const x of ag.foraDeCena.splice(0, n)) ag.narrados.delete(x); }
    return {
      acoes: cortar(acoesLog, 20, (x) => { AF0.acoes++; conta(AF0.acoesPorTipo, x.acao); conta(AF0.porNivel, x.lod); if (x.sucesso) AF0.sucesso++; }),
      aprendizados: cortar(aprendizados, 30, (x) => conta(AF0.aprendizadosPorTipo, x.tipo)),
      relacoes: cortar(historicoRel, 15, () => { AF0.mudancas++; }),
    };
  }
  const cacheGOAP = new Map(); const LIMITE_CACHE_GOAP = limiteCacheGOAP;
  let lidos = 0; const presenca = new Map(); // cap:cena → Set(ids)
  const nucId = (x) => (nucleo ? nucleo.pers(x) : x);
  const idDe = new Map(ids.map((i) => [nucId(i), i]));
  const nomeDe = (i) => P[i]?.nome || i;

  const rel = (a, b) => ((R[a] ||= {})[b] ||= Object.fromEntries(DIMENSOES.map((d) => [d, 0])));
  /** Muda uma dimensão de relação com causa rastreável; a personalidade de quem sente modula o tamanho. */
  const REAV /* P18-C-02, declarado antes de mudarRelacao (papel inicial já marca) */ = { n: 0, trocas: 0, mantidas: 0, retidasPeloCusto: 0, porMotivo: {}, pendente: {}, ultimas: [] };
  function mudarRelacao(a, b, dim, d, causa, cap, evento = null, { transformador = false } = {}) {
    if (!P[a] || !P[b] || a === b || !d) return 0;
    const t = A[a]?.tracos; let m = 1;
    if (t) {
      if (dim === 'ressentimento' || dim === 'hostilidade') m = 0.6 + 0.8 * t.orgulho;
      else if (dim === 'gratidao' || dim === 'afeto') m = 0.6 + 0.8 * t.empatia;
      else if (dim === 'medo') m = 0.6 + 0.8 * (1 - t.risco);
      else if (dim === 'confianca' && d < 0) m = 0.6 + 0.8 * t.prudencia;
      else if (dim === 'inveja') m = 0.4 + 1.2 * t.competitividade;
    }
    if (!causa) { REP.semCausa++; causa = 'sem causa registrada'; } // v4.87 · P05-F-01: toda mudança tem causa; a que chega sem é contada
    let x = +(d * m).toFixed(2);
    if (evolucaoRelacional && cap != null && causa !== 'papel inicial') { // o ponto de partida não é evolução
      const ci = cicatriz[a]?.[b]?.[dim]; if (ci && cap <= ci.ate && Math.sign(x) !== ci.sinal && !transformador) { x = +(x * 0.3).toFixed(2); EVO.cicatrizadas++; } // a ferida reabre o caminho devagar
      if (transformador) { EVO.transformadores++; transformadosLog.push({ cap, de: nomeDe(a), para: nomeDe(b), dim, pedido: x, causa }); if (transformadosLog.length > 20) transformadosLog.shift(); ((cicatriz[a] ||= {})[b] ||= {})[dim] = { ate: cap + 8, sinal: Math.sign(x), causa }; }
      else { const k = `${a}|${b}|${dim}|${cap}`; const ja = gradual.get(k) || 0; const cabe = Math.sign(x) * Math.max(0, LIMITE_GRADUAL - Math.abs(ja)); const usa = Math.abs(x) > Math.abs(cabe) ? cabe : x; if (usa !== x) EVO.contidas++; x = +usa.toFixed(2); if (x) gradual.set(k, +(ja + x).toFixed(2)); if (gradual.size > 400) for (const kk of gradual.keys()) { if (+kk.slice(kk.lastIndexOf('|') + 1) < cap) gradual.delete(kk); else break; } }
      if (!x) return 0;
    }
    const r = rel(a, b); const antes = r[dim]; r[dim] = +Math.max(-10, Math.min(10, r[dim] + x)).toFixed(2); const dd = +(r[dim] - antes).toFixed(2); if ((Math.abs(dd) >= 1 || transformador) && causa !== 'papel inicial') marcarRelevante(a, transformador ? `algo mudou de vez com ${nomeDe(b)}` : `${({ respeito: 'o respeito por', afeto: 'o afeto por', medo: 'o medo de', confianca: 'a confiança em', ressentimento: 'o ressentimento contra', hostilidade: 'a hostilidade contra', gratidao: 'a gratidão a', divida: 'a dívida com', lealdade: 'a lealdade a', inveja: 'a inveja de' })[dim] || `a relação (${dim}) com`} ${nomeDe(b)} mudou`, cap); /* P18-C-02 */
    if (!dd) return 0; // no limite, nada mudou: nada a registrar
    historicoRel.push({ cap, de: nomeDe(a), para: nomeDe(b), dim, delta: dd, causa, evento, ...(transformador ? { transformador: true } : {}) });
    const v = visibilidade(causa, dim); if (v) mudarPercepcao(b, a, dim, +(dd * v).toFixed(2), 'percebeu: ' + causa, cap); else if (DIM_PERC.includes(dim)) { const pf = (causa.split(':')[0] || '').slice(0, 30); PERC.ocultas[pf] = +((PERC.ocultas[pf] || 0) + Math.abs(dd)).toFixed(2); } // v4.88: o que se viu; o resto fica oculto (contado por causa)
    return dd;
  }
  /**
   * v4.87 · P05-F-01: ato público de `alvo`. A fama real muda sempre; a reputação percebida muda em quem viu (ou soube).
   * Quem não viu só fica sabendo por boato (ver `fofocar`), então percepção e realidade podem divergir.
   */
  function reputacao(alvo, delta, causa, cap, testemunhas = [], evento = null) {
    if (!P[alvo] || !delta) return;
    const f = (fama[alvo] ||= { soma: 0, atos: 0, ultimos: [] }); f.soma = +(f.soma + delta).toFixed(2); f.atos++; f.ultimos.push({ cap, delta, causa }); if (f.ultimos.length > 5) f.ultimos.shift(); REP.atos++;
    for (const w of new Set(testemunhas)) if (w !== alvo && A[w]) mudarRelacao(w, alvo, 'reputacao', delta, causa, cap, evento);
  }
  /**
   * v4.89 · P05-F-03: convivência — quem dividiu cenas no capítulo anterior, sem hostilidade entre si, se aproxima devagar
   * (afeto e intimidade, com retorno decrescente perto do máximo). Cada par, uma vez por capítulo.
   */
  function conviver(cap) {
    const pares = new Set();
    for (const [k, s0] of presenca) { if (+k.slice(0, k.indexOf(':')) !== cap - 1) continue; const l = [...s0].filter((i) => A[i] && P[i].vivo !== false).sort(); for (let i = 0; i < l.length; i++) for (let j = 0; j < l.length; j++) if (i !== j) pares.add(l[i] + '|' + l[j]); }
    for (const pr of [...pares].sort()) { const [a, b] = pr.split('|'); const r = rel(a, b); if (r.hostilidade >= 3 || r.medo >= 5) continue;
      const da = +(0.15 * (1 - Math.max(0, r.afeto) / 10)).toFixed(2), di = +(0.1 * (1 - Math.max(0, r.intimidade) / 10)).toFixed(2);
      if (mudarRelacao(a, b, 'afeto', da, 'convivência', cap)) EVO.conviveu++; mudarRelacao(a, b, 'intimidade', di, 'convivência', cap); }
  }
  /** Boato: quem confia em alguém absorve parte da opinião dele sobre a fama de um terceiro (no máximo 6 por capítulo, a cada 2). */
  function fofocar(cap) {
    if (cap % 2) return; let n = 0;
    const vivos = ids.filter((i) => A[i] && P[i].vivo !== false).sort();
    for (const a of vivos) for (const c of vivos) {
      if (a === c || n >= 6 || (R[c]?.[a]?.confianca || 0) < 2) continue;
      for (const b of Object.keys(R[a] || {}).sort()) {
        if (b === c || n >= 6) continue; const va = R[a][b].reputacao || 0; if (Math.abs(va) < 1) continue;
        const vc = R[c]?.[b]?.reputacao || 0; if (Math.abs(va - vc) < 1) continue;
        if (mudarRelacao(c, b, 'reputacao', +(0.25 * (va - vc)).toFixed(2), `ouviu de ${nomeDe(a)} sobre ${nomeDe(b)}`, cap)) { n++; REP.boatos++; }
      }
    }
  }
  const DIM_PERC = ['afeto', 'confianca', 'respeito', 'medo', 'hostilidade', 'lealdade', 'admiracao', 'ressentimento'];
  const ESCONDIDAS = new Set(['ressentimento', 'inveja', 'atracao', 'interesse']);
  /** Quanto de uma mudança de B por A chega à percepção de A: o que foi dito ou feito diante dele aparece; o que é íntimo, pouco ou nada. */
  function visibilidade(causa, dim) {
    const c = causa || ''; if (c === 'papel inicial') return 0.8; // relação de longa data: cada um sabe mais ou menos onde está com o outro
    // o que é dito ou feito diante do outro aparece bem; o que é sentido aparece em parte (gratidão se agradece, raiva escapa);
    // o que só se pensa ou se descobre sozinho, não aparece
    let v = /^(conversa|fala|consequência|desfecho da cena):|cumpriu a promessa|promessa quebrada|negociou|aceitou|foi ferido/.test(c) ? 0.7
      : /^(gratidão|desaprovação)/.test(c) ? 0.5 : /^(interferência|percebeu a interferência)/.test(c) ? 0.4 : /^(admiração|raiva)/.test(c) ? 0.3 : 0;
    if (v && ESCONDIDAS.has(dim)) v *= 0.3; return v;
  }
  const percDe = (a, b) => ((perc[a] ||= {})[b] ||= Object.fromEntries(DIM_PERC.map((d) => [d, 0])));
  /** Muda o que `a` acha que `b` sente por ele (com causa); registrado à parte da relação real. */
  function mudarPercepcao(a, b, dim, d, causa, cap) {
    if (!P[a] || !P[b] || a === b || !d || !DIM_PERC.includes(dim)) return 0;
    const r = percDe(a, b); const antes = r[dim]; r[dim] = +Math.max(-10, Math.min(10, r[dim] + d)).toFixed(2); const dd = +(r[dim] - antes).toFixed(2); if (!dd) return 0;
    historicoPerc.push({ cap, quem: nomeDe(a), sobre: nomeDe(b), dim, delta: dd, causa: causa || 'sem causa registrada' }); PERC.mudancas++;
    if (historicoPerc.length > 60) historicoPerc.shift();
    return dd;
  }
  /** Divergências: onde o que A acha que B sente difere do que B sente de fato (|diferença| ≥ limiar). */
  function divergencias(limiar = 1.5) {
    const out = [];
    for (const [a, ps] of Object.entries(perc)) for (const [b, r] of Object.entries(ps)) for (const d of DIM_PERC) { const real = R[b]?.[a]?.[d] || 0; const dif = +(r[d] - real).toFixed(2); if (Math.abs(dif) >= limiar) out.push({ quem: nomeDe(a), sobre: nomeDe(b), dim: d, acha: r[d], real, diferenca: dif }); }
    return out.sort((x, y) => Math.abs(y.diferenca) - Math.abs(x.diferenca) || x.quem.localeCompare(y.quem));
  }
  // ligação com as 5 dimensões que o enredo já move, mais as derivadas (não simétricas)
  function deEnredo(a, b, campo, d, causa, cap) {
    if (!A[a] || !A[b]) return;
    mudarRelacao(a, b, campo, d, causa, cap);
    if (campo === 'afeto' && d > 0) mudarRelacao(a, b, 'intimidade', d * 0.3, causa, cap);
    if (campo === 'respeito' && d > 0) mudarRelacao(a, b, 'admiracao', d * 0.5, causa, cap);
    if ((campo === 'confianca' || campo === 'afeto') && d < 0) mudarRelacao(a, b, 'ressentimento', -d * 0.5, causa, cap);
    if (campo === 'medo' && d > 0) mudarRelacao(a, b, 'hostilidade', d * 0.3, causa, cap);
    if (campo === 'rivalidade' && d > 0) mudarRelacao(a, b, 'inveja', d * 0.3, causa, cap);
  }

  for (const id of ids) {
    const p = P[id]; const perfil = perfis[id];
    const tracos = { ...personalidadeDe(p, perfil), ...(p.tracosNumericos || {}) }; /* P18-I-02: a ficha pode dar os traços em número */
    const objetivos = (p.metas || []).map((m, i) => { const x = METAS.find(([re]) => re.test(m)); return { id: `${id}:m${i}`, descricao: m, pred: x ? x[1] : { forca: '>=2' }, categoria: x ? x[2] : 'treino', origem: 'meta', estado: 'ativo', falhas: 0, utilidade: 0 }; });
    A[id] = {
      id, nome: p.nome, papel: p.papel, tracos, tracosBase: { ...tracos }, evolucao: [],
      necessidades: Object.fromEntries(NECESSIDADES.map((n) => [n, 0.2])), crencas: new Map(), objetivos, intencao: null,
      estado: { recursos: 1, info_G: id === 'X' || id === 'M' ? 1 : 0, aliados: 0 }, habilidades: {}, estimativas: {}, habitos: {}, sequencia: { acao: null, n: 0 },
      motivacao: { at: {}, n: 0 }, traumas: [], erros: [], marcas: {}, lod: 'resumido', ultimoTick: 0, ultimoContato: 0, pendentesAgregados: 0, ocupadoAte: 0, foraDeCena: [], narrados: new Set(),
      simula: id !== 'G' && (!simulados || simulados.includes(id)),
    };
    tom[id] = { sabe: {}, naoSabe: {}, suspeita: [] };
  }
  // relações iniciais que o papel já dá (autoridade do ancião e do mestre, interesse dos antagonistas)
  const inicial = [['X', 'G', 'autoridade', 4], ['M', 'G', 'autoridade', 3], ['A', 'G', 'interesse', 4], ['A', 'G', 'admiracao', 2], ['A2', 'G', 'interesse', 3], ['B2', 'G', 'interesse', 1], ['G', 'M', 'respeito', 1]];
  for (const [a, b, d, v] of inicial) if (A[a] && A[b]) mudarRelacao(a, b, d, v, 'papel inicial', 0);

  const tr = (id) => A[id].tracos;
  const assinatura = (id) => { const f = custoPara(id); return id + ':' + Object.entries(ACOES_AGENTE).map(([n, a]) => f(n, a)).join(','); };
  /** Custo de uma ação para este agente: personalidade, aprendizado, hábitos e traumas (decisões e estratégias). */
  const custoPara = (id) => (nome, a) => {
    const t = tr(id); const ag = A[id];
    let c = a.custo * (1 + a.risco * (1.6 * t.prudencia + 0.8 * (1 - t.risco) - 0.6));
    if (a.desonesta) c *= 0.6 + 1.4 * t.honestidade;
    // teoria da mente: se crê que o protagonista já sabe que ele age contra, o engano perde valor e a ação às claras ganha
    if (a.contraG && tom[id]?.sabe.G?.has('interferencia:' + id)) c *= a.desonesta ? 1.6 : 0.85;
    if (a.tags.includes('violencia')) c *= 1.3 - 0.6 * t.agressividade;
    if (a.tags.includes('social')) c *= 1.3 - 0.6 * t.sociabilidade;
    if (a.dur > 1) c *= 1.4 - 0.8 * t.paciencia;
    if (ag.habitos[nome]) c *= 0.8;
    if (ag.traumas.some((x) => !x.superado && a.tags.includes(x.tag))) c *= 1.5;
    const e = ag.estimativas[nome]; if (e) c *= 1 + 0.6 * (a.prob - probPara(id, nome, a));
    return +Math.max(0.2, c).toFixed(3);
  };
  /** Chance de sucesso aprendida: prior da ação + histórico do agente + prática na tag. */
  function probPara(id, nome, a) {
    const e = A[id].estimativas[nome] || { s: 0, f: 0 };
    const pratica = Math.max(...a.tags.map((tg) => A[id].habilidades[tg]?.s || 0), 0);
    return chanceDeSucesso(a.prob, e, pratica);
  }

  // ───────── perceber: lê o núcleo desde a última vez (crenças, teoria da mente, objetivos do enredo) ─────────
  function perceber(cap) {
    if (!nucleo) return;
    const evs = nucleo.eventos;
    for (; lidos < evs.length; lidos++) {
      const ev = evs[lidos]; const k = `${ev.instante.cap}:${ev.instante.cena}`;
      for (const kk of presenca.keys()) { if (+kk.slice(0, kk.indexOf(':')) >= ev.instante.cap - 2) break; presenca.delete(kk); } // v4.18 · BUG-031: só a cena do evento é lida; cenas de capítulos passados saem
      const ag = idDe.get(ev.papeis.agente); const pa = idDe.get(ev.papeis.paciente);
      if (ev.tipo === 'resolver_cena' || ev.tipo === 'mover') { const s = presenca.get(k) || new Set(); if (ag) s.add(ag); for (const w of ev.testemunhas || []) { const i = idDe.get(w); if (i) s.add(i); } presenca.set(k, s); }
      if (ev.tipo === 'resolver_cena') for (const w of ev.testemunhas || []) { const i = idDe.get(w); if (i) A[i].ultimoContato = ev.instante.cap; }
      if (ev.tipo === 'saber' && ag) {
        A[ag].crencas.set(ev.papeis.fato, { valor: true, fonte: ev.intencao || 'soube', confianca: 1, desde: ev.instante.cap, evento: ev.id }); A[ag].percebidos = (A[ag].percebidos || 0) + 1;
        // 2 níveis: quem estava na mesma cena crê que este sabe; ele crê o mesmo dos outros que também souberam ali
        for (const w of presenca.get(k) || []) if (w !== ag && tom[w]) { (tom[w].sabe[ag] ||= new Set()).add(ev.papeis.fato); tom[w].naoSabe[ag]?.delete(ev.papeis.fato); }
      }
      if (ev.tipo === 'mentir' && ag && pa) {
        A[pa].crencas.set(ev.papeis.falso, { valor: true, fonte: nomeDe(ag), confianca: 0.6, desde: ev.instante.cap, evento: ev.id }); A[pa].percebidos = (A[pa].percebidos || 0) + 1;
        (tom[ag].naoSabe[pa] ||= new Set()).add(ev.papeis.fato); // quem mente crê que o outro não sabe a verdade
        for (const w of presenca.get(k) || []) if (w !== ag && w !== pa && tom[w]) tom[w].suspeita.push({ de: ag, engana: pa, fato: ev.papeis.fato, cap: ev.instante.cap });
        // v4.88 · P05-F-02: quem é enganado acha que o mentiroso confia nele e está do lado dele; nada disso é real
        if (mudarPercepcao(pa, ag, 'confianca', 1.5, `${nomeDe(ag)} contou que ${ev.papeis.falso}`, ev.instante.cap)) PERC.enganos++;
        mudarPercepcao(pa, ag, 'lealdade', 1, `${nomeDe(ag)} contou que ${ev.papeis.falso}`, ev.instante.cap);
      }
      if (ev.tipo === 'desmentir' && pa && ev.papeis.mentiroso) { const mt = idDe.get(ev.papeis.mentiroso) || ev.papeis.mentiroso; reputacao(mt, -1.5, `descobriu que ${nomeDe(mt)} mentia`, ev.instante.cap, [pa, ...(presenca.get(k) || [])], ev.id);
        if (evolucaoRelacional && A[pa] && A[mt]) { const c0 = R[pa]?.[mt]?.confianca || 0; mudarRelacao(pa, mt, 'confianca', -Math.max(4, c0 + 2), `traição: ${nomeDe(mt)} mentiu`, ev.instante.cap, ev.id, { transformador: true }); } // v4.89 · P05-F-03: de uma vez
        if (A[pa] && A[mt]) { const pr = percDe(pa, mt); let corrigiu = false; for (const d of ['confianca', 'lealdade', 'afeto']) { const real = R[mt]?.[pa]?.[d] || 0; if (pr[d] - real > 0.5 && mudarPercepcao(pa, mt, d, +(real - pr[d]).toFixed(2), `descobriu que ${nomeDe(mt)} mentia`, ev.instante.cap)) corrigiu = true; } if (corrigiu) PERC.correcoes++; } }
      if (ev.tipo === 'desmentir' && pa) {
        const c = A[pa].crencas.get(ev.papeis.falso); if (c) { c.valor = false; c.refutadaEm = ev.instante.cap; aprender(pa, 'crenca', `deixou de crer em "${ev.papeis.falso}"`, ev.instante.cap); }
        A[pa].crencas.set(ev.papeis.fato, { valor: true, fonte: 'descoberta', confianca: 1, desde: ev.instante.cap, evento: ev.id });
      }
      if (ev.tipo === 'objetivo' && ag && A[ag]) { // o enredo é a autoridade: o que ele encerra, o agente encerra
        const d = nucleo.entidadePorId(ev.papeis.objetivo)?.nome || ''; const o = A[ag].objetivos.find((x) => x.estado === 'ativo' && (d.includes(x.descricao) || x.descricao.includes(d)));
        if (o && ['concluido', 'cumprido', 'frustrado', 'impossivel', 'abandonado', 'cancelado'].includes(ev.papeis.estado)) { o.estado = ev.papeis.estado; o.encerradoEm = ev.instante.cap; marcarRelevante(ag, `${o.descricao}: ${ev.papeis.estado}`, ev.instante.cap); if (A[ag].intencao?.objetivo === o.id) trocarIntencao(ag, null, 'o enredo encerrou o objetivo (' + ev.papeis.estado + ')', ev.instante.cap); }
      }
      if (ev.tipo === 'resolver_cena' && ag === 'G') { // o protagonista aprende com o desfecho das próprias cenas
        const tag = ev.intencao && /treino|infinito|segurar|dominar/i.test(ev.intencao) ? 'treino' : ev.papeis.paciente ? 'luta' : 'social';
        praticar('G', tag, ['sim', 'simMas'].includes(ev.papeis.resultado), ev.instante.cap, ev.intencao, { tipo: 'evento', id: ev.id, descricao: `${ev.tipo}${ev.intencao ? ' · ' + ev.intencao : ''}` });
        const mestre = (ev.testemunhas || []).map((w) => idDe.get(w)).find((i) => i === 'M');
        if (mestre && tag === 'treino' && (A.M.habilidades.treino?.s || 0) > (A.G.habilidades.treino?.s || 0)) transmitir('M', 'G', 'treino', ev.instante.cap);
        { const vistos = (ev.testemunhas || []).map((w) => idDe.get(w)).filter(Boolean); const res = ev.papeis.resultado; if (vistos.length && ['sim', 'nao'].includes(res) && tag !== 'social') reputacao('G', res === 'sim' ? 0.3 : -0.2, `viu ${nomeDe('G')} ${res === 'sim' ? 'vencer' : 'falhar'}${tag === 'treino' ? ' no treino' : ''}`, ev.instante.cap, vistos, ev.id); }
        for (const w of ev.testemunhas || []) { const i = idDe.get(w); if (i && A[i] && ev.papeis.resultado === 'sim' && tr(i).competitividade > 0.6 && ['antagonista', 'figurante'].includes(A[i].papel)) mudarRelacao(i, 'G', 'inveja', 0.5, 'viu o protagonista vencer', ev.instante.cap, ev.id); }
      }
      if (ev.tipo === 'ferir' && pa && A[pa]) { A[pa].necessidades.fisica = lim(A[pa].necessidades.fisica + 0.3, 0, 1); if (ag && A[ag]) { mudarRelacao(pa, ag, 'medo', 1, 'foi ferido', ev.instante.cap, ev.id); const c0 = R[pa]?.[ag]?.confianca || 0; if (evolucaoRelacional && c0 >= 3) mudarRelacao(pa, ag, 'confianca', -(c0 + 3), `traição: ${nomeDe(ag)} o feriu`, ev.instante.cap, ev.id, { transformador: true }); } } // v4.89: ferido por quem confiava
    }
  }

  // ───────── aprender (seção 25): nunca incremento automático; sempre a partir de um acontecimento ─────────
  // v4.23 · P05-A-01/03: ciclo BDI registrado (perceber → crenças → desejos → intenções → plano → ação → observação) e
  // toda troca ou abandono de intenção com a razão. Só os últimos ciclos e trocas de cada agente ficam; os totais ficam contados.
  const BDI = { ciclos: 0, trocas: 0, porRazao: {} };
  function registrarCiclo(id, c) { const ag = A[id]; const x = { ...c, perceber: ag.percebidos || 0, crencas: ag.crencas.size }; ag.percebidos = 0; (ag.bdi ||= []).push(x); if (ag.bdi.length > 5) ag.bdi.shift(); BDI.ciclos++; return x; }
  // ───────── P18-F-03 (seção 149): persuasão e coerção mudam os motivos dos outros ─────────
  // argumento, oferta, ameaça e chantagem: a chance sai dos traços de quem é convencido, da relação com quem tenta e do
  // que ele acredita (a ameaça precisa ser crível; a chantagem, que o outro saiba mesmo do segredo). Se der certo, o alvo
  // passa a querer o objetivo pedido, com a fonte do meio usado: argumento → o valor a que apela (ou interesse), oferta →
  // interesse, ameaça e chantagem → coerção (e o coagido age com a coerção como fonte, registrada em cada ação).
  // A coerção, com ou sem sucesso, deixa marca na relação (medo, ressentimento), com a tentativa como causa.
  const PERS = { tentativas: 0, sucessos: 0, porTipo: {}, ultimas: [] };
  const TIPOS_PERSUASAO = ['argumento', 'oferta', 'ameaca', 'chantagem'];
  function chancePersuasao(de, alvo, tipo, { apelo = null, oferta = 0.5, custo = 0.3, forca = 0.5, segredo = null, alvoCreQueSabe = true } = {}) {
    const t = A[alvo].tracos; const r = R[alvo]?.[de] || {}; const pd = perfis[alvo]?.padroes || {}; const c2 = (x) => ((x ?? 0.5) - 0.5) * 2;
    const conf = Math.max(-1, Math.min(1, (r.confianca || 0) / 10)); const medo = Math.max(0, Math.min(1, (r.medo || 0) / 10)); const parte = [];
    const add = (k, v) => { parte.push([k, +v.toFixed(3)]); return v; };
    let p = 0;
    if (tipo === 'argumento') { p = add('base', 0.3) + add('confiança em quem fala', 0.25 * conf) + add('adaptabilidade', 0.15 * c2(t.adaptabilidade)) + add('orgulho', -0.15 * c2(t.orgulho)) + add('o valor a que apela', apelo && pd[apelo] != null ? 0.25 * Math.max(-1, Math.min(1, pd[apelo] / 10)) : 0); }
    else if (tipo === 'oferta') { p = add('base', 0.25) + add('o que ganha menos o que custa', 0.5 * (oferta - custo)) + add('ambição', 0.15 * c2(t.ambicao)) + add('confiança em quem oferece', 0.15 * conf) + add('honestidade', -0.1 * c2(t.honestidade)); }
    else if (tipo === 'ameaca') { const cred = Math.max(0, Math.min(1, 0.5 * forca + 0.5 * medo)); p = add('base', 0.15) + add('ameaça crível', 0.45 * cred) + add('prudência', 0.15 * c2(t.prudencia)) + add('orgulho', -0.2 * c2(t.orgulho)) + add('agressividade', -0.15 * c2(t.agressividade)); }
    else if (tipo === 'chantagem') { if (!segredo) return { chance: 0, porque: [['sem segredo', 0]], motivo: 'chantagem sem segredo' }; if (!alvoCreQueSabe) return { chance: 0.05, porque: [['não acredita que o outro saiba', 0]], motivo: `${A[alvo].nome} não acredita que ${A[de].nome} saiba do segredo` }; p = add('base', 0.2) + add('o peso do segredo', 0.5 * Math.max(0, Math.min(1, segredo.peso ?? 0.6))) + add('prudência', 0.15 * c2(t.prudencia)) + add('orgulho', -0.2 * c2(t.orgulho)); }
    return { chance: +Math.max(0.05, Math.min(0.95, p)).toFixed(3), porque: parte.sort((a, b) => Math.abs(b[1]) - Math.abs(a[1])).slice(0, 3), motivo: null };
  }
  function persuadir(de, alvo, tipo, objetivo, cap, opt = {}) {
    if (!A[de] || !A[alvo] || de === alvo) return null; if (!TIPOS_PERSUASAO.includes(tipo)) throw new Error(`meio de persuasão desconhecido: ${tipo} (${TIPOS_PERSUASAO.join(', ')})`);
    const ch = chancePersuasao(de, alvo, tipo, opt); const ok = ch.chance > 0.05 && rnd() < ch.chance; PERS.tentativas++; (PERS.porTipo[tipo] ||= { tentativas: 0, sucessos: 0 }).tentativas++;
    const fonte = tipo === 'ameaca' || tipo === 'chantagem' ? 'coercao' : tipo === 'oferta' ? 'interesse' : opt.apelo && fontes[opt.apelo] ? opt.apelo : 'interesse';
    const causa = `${A[de].nome} tentou ${({ argumento: 'convencer', oferta: 'comprar', ameaca: 'ameaçar', chantagem: 'chantagear' })[tipo]} ${A[alvo].nome}`;
    let o = null;
    if (ok) {
      PERS.sucessos++; PERS.porTipo[tipo].sucessos++;
      o = { id: `${alvo}:${tipo}:${de}:${cap}`, descricao: objetivo.descricao, categoria: objetivo.categoria || 'social', pred: { ...(objetivo.pred || {}) }, origem: tipo === 'argumento' || tipo === 'oferta' ? 'persuasao' : 'coercao', estado: 'ativo', falhas: 0, por: de, meio: tipo, fonteForcada: fonte, desde: cap };
      A[alvo].objetivos.push(o);
      const at = ((A[alvo].motivacao ||= { at: {}, n: 0 }).at); const gat = { argumento: `convencido por ${A[de].nome}`, oferta: `oferta de ${A[de].nome}`, ameaca: `ameaçado por ${A[de].nome}`, chantagem: `chantageado por ${A[de].nome}` }[tipo];
      at[fonte] = { i: Math.max(at[fonte]?.i || 0, fontes[fonte]?.intensidade ?? 0.6), gatilho: gat, desde: at[fonte]?.desde ?? cap, ultimo: cap }; marcarRelevante(alvo, 'algo mudou de vez: ' + causa, cap);
    }
    if (tipo === 'ameaca' || tipo === 'chantagem') { mudarRelacao(alvo, de, 'medo', ok ? 2 : 1, causa, cap); mudarRelacao(alvo, de, 'ressentimento', ok ? 2 : 3, causa, cap); }
    else if (tipo === 'argumento' && ok) mudarRelacao(alvo, de, 'confianca', 1, causa, cap);
    const reg = { cap, de: A[de].nome, alvo: A[alvo].nome, tipo, chance: ch.chance, sucesso: ok, porque: ch.porque, motivo: ch.motivo, objetivo: objetivo.descricao, fonte: ok ? fonte : null };
    PERS.ultimas.push(reg); if (PERS.ultimas.length > 15) PERS.ultimas.shift(); return { ...reg, objetivoCriado: o?.id ?? null };
  }

  // ───────── P18-D-04 (seção 147): planos dos agentes como metas concorrentes, métodos alternativos e replanejamento registrado ─────────
  // O vocabulário dos gatilhos é o de replanejamento.js (GATILHOS); 'objetivo_mudou' e 'plano_concluido' são as trocas comuns
  const PLN = { planos: 0, porGatilho: {}, porMetodo: {}, suspensos: 0, retomados: 0, replanejadosAoRetomar: 0, falhasQueReplanejaram: 0, falhasQueMudaramOPlano: 0, falhasQueInsistiram: 0, semPlano: 0, ultimos: [] };
  function registrarPlano(id, cap, r) {
    PLN.planos++; if (r.gatilho === 'acao_fracassou' && r.mudou) PLN.falhasQueMudaramOPlano++; PLN.porGatilho[r.gatilho] = (PLN.porGatilho[r.gatilho] || 0) + 1; PLN.porMetodo[r.metodo] = (PLN.porMetodo[r.metodo] || 0) + 1;
    if (r.gatilho !== 'objetivo_mudou' || r.metodo !== 'direto') { PLN.ultimos.push({ cap, quem: A[id].nome, ...r }); if (PLN.ultimos.length > 15) PLN.ultimos.shift(); }
  }
  function trocarIntencao(id, nova, razao, cap) {
    const ag = A[id]; const velha = ag.intencao;
    if (velha && (!nova || velha.objetivo !== nova.objetivo)) { (ag.trocasDeIntencao ||= []).push({ cap, de: velha.descricao, para: nova?.descricao ?? null, razao }); if (ag.trocasDeIntencao.length > 6) ag.trocasDeIntencao.shift(); BDI.trocas++; BDI.porRazao[razao] = (BDI.porRazao[razao] || 0) + 1; }
    // P18-D-04: o plano interrompido por outra meta fica suspenso com o que faltava (como no executor de metas de planejador.js)
    if (velha && velha.plano?.length && (!nova || velha.objetivo !== nova.objetivo) && !/^(arco|cena):/.test(String(velha.objetivo)) && nova && !/^(arco|cena):/.test(String(nova.objetivo))) { const su = (ag.suspensos ||= {}); su[velha.objetivo] = { plano: [...velha.plano], custo: velha.custo, desde: cap, por: nova.descricao }; const ks = Object.keys(su); if (ks.length > 4) delete su[ks.sort((a, b) => su[a].desde - su[b].desde || a.localeCompare(b))[0]]; PLN.suspensos++; }
    ag.intencao = nova; return nova;
  }
  function aprender(id, tipo, texto, cap, extra = {}) { aprendizados.push({ cap, quem: nomeDe(id), tipo, texto, ...extra }); }
  /* P18-I-03: toda mudança de atributo passa por aqui, com o acontecimento que a causou (a ação do agente, ou o evento do núcleo) */
  const RATR = { n: 0, porFamilia: {}, recusadas: 0, ultimas: [] };
  function registrarAtributo(id, familia, chave, de, para, causa, cap, acontecimento) {
    RATR.n++; RATR.porFamilia[familia] = (RATR.porFamilia[familia] || 0) + 1;
    RATR.ultimas.push({ cap, quem: nomeDe(id), familia, chave, de, para, causa, acontecimento }); if (RATR.ultimas.length > 30) RATR.ultimas.shift();
  }
  const acontecimentoDaAcao = (id, cap, nome, ok) => ({ tipo: 'acao', id: `${id}@${cap}:${nome}`, descricao: `${nomeDe(id)} ${ok ? 'fez' : 'falhou em'} ${nome.replace(/_/g, ' ')}` });
  function mudarTraco(id, k, d, causa, cap, acontecimento) { const t = tr(id); const antes = t[k]; t[k] = +lim(t[k] + d).toFixed(3); if (t[k] !== antes) { A[id].evolucao.push({ cap, traco: k, de: antes, para: t[k], causa, acontecimento: acontecimento?.id ?? null }); registrarAtributo(id, 'tracos', k, antes, t[k], causa, cap, acontecimento); } }
  /** P18-I-03: mudança de atributo pedida de fora (arco, trama, universo); sem acontecimento que a cause, é recusada */
  function mudarAtributo(id, familia, chave, d, { causa = '', cap = null, acontecimento = null } = {}) {
    if (!A[id]) return { recusada: true, motivo: 'agente desconhecido' };
    if (!acontecimento || !acontecimento.id) { RATR.recusadas++; return { recusada: true, motivo: 'sem acontecimento que cause a mudança' }; }
    if (!causa) causa = acontecimento.descricao || acontecimento.id;
    if (familia === 'tracos') { if (!(chave in A[id].tracos)) return { recusada: true, motivo: `traço desconhecido: ${chave}` }; const antes = A[id].tracos[chave]; mudarTraco(id, chave, d, causa, cap, acontecimento); return { de: antes, para: A[id].tracos[chave] }; }
    if (familia === 'necessidades') { const ns = A[id].necessidades; if (!(chave in ns)) return { recusada: true, motivo: `necessidade desconhecida: ${chave}` }; const antes = ns[chave]; ns[chave] = +lim(antes + d, 0, 1).toFixed(3); if (ns[chave] !== antes) registrarAtributo(id, familia, chave, antes, ns[chave], causa, cap, acontecimento); return { de: antes, para: ns[chave] }; }
    return { recusada: true, motivo: `família sem mudança direta: ${familia}` };
  }
  function praticar(id, tag, sucesso, cap, oque = '', aco = null) {
    const h = (A[id].habilidades[tag] ||= { s: 0, f: 0 });
    sucesso ? h.s++ : h.f++;
    if (sucesso && h.s === 4) { aprender(id, 'especializacao', `especializou-se em ${tag}`, cap); registrarAtributo(id, 'competencias', tag, 'praticante', 'especialista', `especializou-se em ${tag}`, cap, aco); }
    const tz = A[id].traumas.find((x) => x.tag === tag && !x.superado);
    if (sucesso && tz && cap - tz.desde >= 2) { tz.superado = cap; aprender(id, 'trauma superado', `voltou a arriscar em ${tag} e deu certo`, cap); registrarAtributo(id, 'medos', tag, 'trauma', 'superado', `voltou a arriscar em ${tag} e deu certo`, cap, aco); mudarTraco(id, 'risco', 0.04, 'superou um medo', cap, aco); }
    if (!sucesso && oque) { A[id].erros.push({ cap, oque }); if (A[id].erros.length > 40) A[id].erros.shift(); }
  }
  function transmitir(de, para, tag, cap) {
    const h = (A[para].habilidades[tag] ||= { s: 0, f: 0 }); h.s++;
    aprender(para, 'transmissao', `aprendeu ${tag} com ${nomeDe(de)}`, cap);
  }

  // ───────── necessidades (seção 21) ─────────
  function atualizarNecessidades(id, cap, passos = 1) {
    const ag = A[id]; const t = ag.tracos; const p = P[id];
    const peso = { fisica: 1, psicologica: 1.4 - t.risco, emocional: 0.6 + t.empatia * 0.8, social: 0.4 + t.sociabilidade * 1.2, material: 0.6 + t.prudencia * 0.8, intelectual: 0.4 + t.curiosidade * 1.2, existencial: 0.5 + t.ambicao, estrategica: 0.4 + t.ambicao * 0.6 + t.competitividade * 0.4 };
    for (const n of NECESSIDADES) ag.necessidades[n] = +lim(ag.necessidades[n] + DERIVA[n] * peso[n] * passos, 0, 1).toFixed(3);
    if (p.ferido || (p.energia ?? 100) < 40) ag.necessidades.fisica = lim(ag.necessidades.fisica + 0.2, 0, 1);
    if (ag.traumas.some((x) => !x.superado)) ag.necessidades.psicologica = lim(ag.necessidades.psicologica + 0.05, 0, 1);
  }

  // ───────── P18-D-02: a psique de cada agente, feita na hora dos traços, dos valores do perfil e de vieses tirados dos traços ─────────
  const PSI = { avaliacoes: 0, mudouEscolha: 0, dilemas: 0, hesitacoes: 0, motivacaoVenceu: 0, sacrificios: 0, valoresSacrificados: {}, ultimas: [] };
  const DEV = { barradas: 0, todasFeriam: 0, porDever: {}, ultimas: [], empatesDeCriterios: 0, dilemasDeCriterios: [] };
  const vistosDev = new Set();
  function registrarDever(id, fere, ficou) {
    const ch = id + '|' + fere.o.id + '|' + (ficou?.o.id ?? '-'); if (vistosDev.has(ch)) return; vistosDev.add(ch); if (vistosDev.size > 400) vistosDev.clear();
    if (!ficou) { DEV.todasFeriam++; return; } DEV.barradas++; for (const v of fere.viola) DEV.porDever[v] = (DEV.porDever[v] || 0) + 1;
    DEV.ultimas.push({ quem: A[id].nome, barrada: fere.o.descricao, fere: fere.viola, valia: fere.u, ficou: ficou.o.descricao, valiaFicou: ficou.u }); if (DEV.ultimas.length > 12) DEV.ultimas.shift();
  }
  const TRACO_DA_CATEGORIA = { violencia: { agressividade: 1, competitividade: 0.4 }, cuidado: { empatia: 1, lealdade: 0.4 }, social: { sociabilidade: 1 }, politica: { ambicao: 0.8, competitividade: 0.5 }, engano: { criatividade: 0.6, honestidade: -1 }, estudo: { curiosidade: 1 }, treino: { disciplina: 1, competitividade: 0.3 }, descanso: { prudencia: 0.5, paciencia: 0.5 }, trabalho: { disciplina: 0.8, prudencia: 0.3 }, ideal: { orgulho: 0.5, lealdade: 0.5, ambicao: 0.3 } };
  function psiqueDe(id) {
    const ag = A[id]; const t = ag.tracos; const pd = perfis[id]?.padroes || {}; const c = (x) => +Math.max(0, Math.min(1, x)).toFixed(3);
    const valores = Object.fromEntries(Object.entries(pd).map(([k, v]) => [k, +Math.max(-1, Math.min(1, v / 10)).toFixed(3)]));
    const vieses = { otimismo: c(0.3 + 0.4 * (t.risco - 0.5) + 0.2 * (t.ambicao - 0.5)), aversaoPerda: c(0.3 + 0.5 * (t.prudencia - 0.5)), statusQuo: c(0.3 + 0.4 * (t.paciencia - 0.5) - 0.4 * ((t.adaptabilidade ?? 0.5) - 0.5)), confirmacao: c(0.3 + 0.4 * (t.orgulho - 0.5)), ancoragem: c(0.3 + 0.3 * (0.5 - t.criatividade)) };
    return psiqueDoAgente(ag, { valores, vieses });
  }
  function opcaoPsique(o, atual = false) {
    const b = opcaoDoObjetivo(o); return { id: o.id, tracos: TRACO_DA_CATEGORIA[o.categoria] || { sociabilidade: 0.5 }, valores: b.valores || {}, risco: b.risco, ganho: b.beneficio, perda: b.reversivel ? 0 : b.custo, manter: atual };
  }
  // ───────── escolher objetivo, com conflito interno (seções 21 e 22) ─────────
  function candidatos(id) {
    const ag = A[id]; const t = ag.tracos; const out = [];
    for (const o of ag.objetivos) if (o.estado === 'ativo' && !satisfaz(ag.estado, o.pred)) out.push({ o, u: +(0.45 + 0.25 * t.ambicao + 0.2 * ag.necessidades.estrategica + 0.15 * t.disciplina - 0.06 * o.falhas + (o.fonteForcada ? 0.5 * (motiv(id).ler(o.fonteForcada)?.intensidade || 0) : 0)).toFixed(3) }); /* P18-F-03: o objetivo imposto pesa pela força da fonte que o impôs */
    for (const [n, [pred, cat]] of Object.entries(NEC_OBJ)) if (ag.necessidades[n] > 0.55 && !satisfaz(ag.estado, pred)) out.push({ o: { id: `${id}:nec:${n}`, descricao: { fisica: 'recuperar as forças', material: 'juntar recursos', intelectual: 'entender o que está acontecendo', social: 'estar com alguém' }[n], pred, categoria: cat, origem: 'necessidade', necessidade: n, estado: 'ativo', falhas: 0 }, u: +(0.25 + 0.6 * ag.necessidades[n] + (n === 'fisica' ? 0.2 * t.prudencia : 0) - (n === 'fisica' ? 0.15 * t.impulsividade : 0)).toFixed(3) });
    // P18-D-02 (seção 147): a psicologia multicamadas (traços, valores e vieses de psicologia.js) entra na utilidade,
    // com peso pesoPsique (experimento `psicologia`; 0 = só registra). O viés de status quo favorece a intenção atual.
    if (out.length) { const ps = psiqueDe(id); const it = ag.intencao?.objetivo; for (const c of out) { const d = decidirPsique(ps, [opcaoPsique(c.o, c.o.id === it)]); c.psi = d.utilidades[0][1]; c.psiPorque = d.porque; if (pesoPsique) c.u = +(c.u + pesoPsique * c.psi).toFixed(3); } PSI.avaliacoes += out.length; }
    // v4.96 · P18-A-02: com utilidadePorCriterios, a utilidade mistura a nota dos critérios de avaliação (experimento)
    if (utilidadePorCriterios) for (const c of out) c.u = +(0.6 * c.u + 0.4 * avaliarOpcao(opcaoDoObjetivo(c.o), paraCriterios(id), { criterios }).nota).toFixed(3);
    out.sort((a, b) => b.u - a.u || a.o.id.localeCompare(b.o.id));
    // P18-D-03 (seção 147): restrição dura antes de preferência. A opção que fere um dever absoluto do agente vai para o fim,
    // por mais que valha; só é escolhida se todas ferem (e isso fica dito)
    const dv = deveresDe(paraCriterios(id)); if (!dv.length || !out.length) return out;
    for (const c of out) c.viola = violacoesDe(opcaoDoObjetivo(c.o), dv);
    const ok = out.filter((c) => !c.viola.length); if (ok.length === out.length) return out;
    const fere = out.filter((c) => c.viola.length); if (fere[0] === out[0]) registrarDever(id, fere[0], ok[0] || null);
    return [...ok, ...fere];
  }
  // ───────── critérios de avaliação (seção 144): separados das fontes; cada escolha fica com as notas e o porquê ─────────
  const AVAL = { n: 0, divergentes: 0, decisivo: {}, ultimas: [] };
  function paraCriterios(id) {
    const ag = A[id]; const pf = perfis[id] || {}; const conf = {}; const nomes = {};
    for (const b of ids) if (b !== id) { conf[b] = Math.max(-1, Math.min(1, (R[id]?.[b]?.confianca || 0) / 10)); nomes[b] = nomeDe(b); }
    return { tracos: ag.tracos, padroes: pf.padroes || {}, desejos: pf.desejos || {}, ser: pf.ser || {}, deveres: pf.deveres || [], recursos: ag.estado.recursos || 0, confianca: conf, nomes };
  }
  // ───────── fontes motivacionais (seção 144, P18-A-01): o que move cada agente, com gatilho, intensidade e decaimento ─────────
  const MOT = { satisfeitas: 0, porFonte: {}, atribuicoes: 0, semMotivoMaior: 0 };
  const motiv = (id) => criarFontesAgente(fontes, (A[id].motivacao ||= { at: {}, n: 0 }));
  function contextoFontes(id, cap) {
    const ag = A[id]; const pf = perfis[id] || {}; const rel = {}; const nomes = {};
    for (const b of ids) if (b !== id && R[id]?.[b]) { rel[b] = R[id][b]; nomes[b] = nomeDe(b); }
    const abalo = transformadosLog.filter((x) => cap - x.cap <= 1 && (x.de === ag.nome || x.para === ag.nome)).length;
    return { necessidades: ag.necessidades, tracos: ag.tracos, desejos: pf.desejos || {}, gostos: pf.gostos || {}, padroes: pf.padroes || {}, papel: ag.papel, metas: ag.objetivos.filter((o) => o.origem === 'meta' && o.estado === 'ativo').length,
      rel, nomes, feridos: ids.filter((b) => P[b]?.ferido), ferido: !!P[id].ferido, fama: fama[id]?.soma || 0, repeticao: ag.sequencia.n, acaoRepetida: ag.sequencia.acao, habitos: Object.keys(ag.habitos), dissonancias: ag.dissonancias || 0, abalo };
  }
  // v4.98 · P18-A-03: ação contra um traço forte passa pelo crítico psicológico com a fonte como contexto; impulso, hábito e
  // compulsão explicam (passam por cima do traço); sem fonte que explique, fica registrada como fora do personagem
  const CT = { aceitas: 0, fora: 0, porFonte: {}, ultimas: [] };
  function contraTraco(id, a, nome, fa, cap) {
    const t = A[id].tracos; const tags = a.tags || []; let contra = null;
    if (a.desonesta && t.honestidade > 0.65) contra = 'honestidade';
    else if (tags.includes('violencia') && t.agressividade < 0.35) contra = 'agressividade';
    else if ((a.risco || 0) >= 0.3 && t.prudencia > 0.7) contra = 'prudencia';
    else if (tags.includes('descanso') && t.disciplina > 0.75 && fa.fonte === 'habito') contra = 'disciplina';
    if (!contra) return null;
    const r = criticoPsicologico(psiqueDoAgente(A[id]), { contra: { traco: contra, sentido: -1 } }, { fonte: fa }, cap);
    if (r.ok) { CT.aceitas++; CT.porFonte[fa.fonte] = (CT.porFonte[fa.fonte] || 0) + 1; } else CT.fora++;
    const reg = { cap, quem: A[id].nome, acao: nome, traco: contra, fonte: fa.fonte, gatilho: fa.gatilho, deliberada: fa.deliberada, aceita: r.ok, motivo: r.motivo };
    CT.ultimas.push(reg); if (CT.ultimas.length > 20) CT.ultimas.shift();
    return { traco: contra, aceita: r.ok, motivo: r.motivo };
  }
  // v4.99 · P18-B-01 (seção 145): toda intenção voluntária e toda ação com cadeia de motivos até a raiz, verificada
  const PQ = { verificadas: 0, invalidas: 0, ciclos: 0, profundidade: 0, porRaiz: {}, porNivel: {}, agentesComSer: {}, exemplos: [], erros: [] };
  const PQI = { ultima: {}, desce: {} }; const indicePQ = () => criarIndiceDePorques(PQI);
  function porqueDe(id, acao, o, fa) {
    const cad = construirCadeia({ acao, objetivo: o, fonte: fa, agente: { nome: A[id].nome, papel: A[id].papel, ser: perfis[id]?.ser, serDaMeta: perfis[id]?.serDaMeta } }); const v = validarCadeia(cad);
    PQ.verificadas++; PQ.profundidade += cad.length; for (const n of cad) PQ.porNivel[n.nivel] = (PQ.porNivel[n.nivel] || 0) + 1; if (cad.some((n) => n.nivel === 'ser')) PQ.agentesComSer[A[id].nome] = true; const r = cad[cad.length - 1]; PQ.porRaiz[r.tipo] = (PQ.porRaiz[r.tipo] || 0) + 1;
    if (!v.ok) { PQ.invalidas++; if (v.erros.some((e) => e.startsWith('ciclo'))) PQ.ciclos++; if (PQ.erros.length < 10) PQ.erros.push({ quem: A[id].nome, acao, erros: v.erros }); }
    if (v.ok) indicePQ().registrar(id, cad); /* P18-B-03: índice para as consultas por quê / para quê */
    const txt = lerCadeia(cad); if (acao) { PQ.exemplos.push({ quem: A[id].nome, porque: txt }); if (PQ.exemplos.length > 8) PQ.exemplos.shift(); }
    return txt;
  }
  function atualizarFontes(id, cap) { const fer = !!P[id]?.ferido; if (fer && !A[id].feridoVisto) marcarRelevante(id, 'ferimento', cap); A[id].feridoVisto = fer; motiv(id).atualizar(contextoFontes(id, cap), cap); }
  function fonteDaEscolha(id, o) { const f = motiv(id).fonteDe(o.categoria, { meta: o.origem === 'meta' }); MOT.atribuicoes++; MOT.porFonte[f.fonte] = (MOT.porFonte[f.fonte] || 0) + 1; if (!f.intensidade) MOT.semMotivoMaior++; return f; }
  function registrarAvaliacao(id, cap, cs, escolhido) {
    if (!cs.length) return null;
    const alt = cs.slice(0, 3); const ops = alt.map((c, i) => opcaoDoObjetivo(c.o, { alternativa: i === 0 ? (alt[1] ? opcaoDoObjetivo(alt[1].o).beneficio : null) : opcaoDoObjetivo(alt[0].o).beneficio }));
    const cmp = compararOpcoes(ops, paraCriterios(id), { criterios }); const esc = cmp.avaliacoes.find((x) => x.descricao === escolhido?.descricao) || cmp.avaliacoes[0];
    AVAL.n++; if (cmp.decisivo) AVAL.decisivo[cmp.decisivo] = (AVAL.decisivo[cmp.decisivo] || 0) + 1;
    const fm = escolhido ? fonteDaEscolha(id, escolhido) : null;
    const reg = { cap, agente: id, quem: A[id].nome, escolha: escolhido?.descricao ?? null, fonte: fm?.fonte ?? null, gatilho: fm?.gatilho ?? null, porque: escolhido ? porqueDe(id, null, escolhido, fm) : null, nota: esc.nota, explicacao: esc.explicacao, melhorPelosCriterios: cmp.escolha, divergeDosCriterios: !!escolhido && cmp.escolha !== escolhido.descricao, decisivo: cmp.decisivo, porque: cmp.porque, notas: Object.fromEntries(Object.entries(esc.criterios).map(([k, v]) => [k, v.nota])) };
    { const [p1, p2] = cmp.avaliacoes; if (p2 && Math.abs(p1.nota - p2.nota) < 0.01) { DEV.empatesDeCriterios++; DEV.dilemasDeCriterios.push({ cap, quem: A[id].nome, opcoes: [p1.descricao, p2.descricao], notas: [p1.nota, p2.nota], escolha: escolhido?.descricao ?? null, sacrificio: escolhido ? [p1.descricao, p2.descricao].filter((x) => x !== escolhido.descricao) : null, desempate: !escolhido ? 'hesitou' : [p1.descricao, p2.descricao].includes(escolhido.descricao) ? 'a utilidade (fonte e necessidade) desempatou' : 'escolheu outra coisa, pela utilidade' }); if (DEV.dilemasDeCriterios.length > 12) DEV.dilemasDeCriterios.shift(); reg.empateDeCriterios = true; } } /* P18-D-03 */
    if (reg.divergeDosCriterios) AVAL.divergentes++; /* a escolha veio de outra coisa (necessidade urgente, compromisso): fica visível */
    AVAL.ultimas.push(reg); if (AVAL.ultimas.length > 30) AVAL.ultimas.shift();
    return reg;
  }
  // ───────── v5.4 · P18-C-02 (seção 146): reavaliação contínua com compromisso e custo de abandono ─────────
  // Cada acontecimento relevante para o agente (relação que mudou de verdade, um objetivo dele que terminou, ferimento, algo
  // transformador) marca uma reavaliação: na próxima escolha, a intenção atual é comparada com a melhor alternativa, pela
  // utilidade e pelos critérios (criterios.js). Só troca além do limiar: compromisso (0,1 + 0,15 × disciplina) mais o custo
  // de abandonar o que já investiu (tempo na intenção, replanejamentos), que pesa mais em quem é paciente; com o experimento
  // custoDeAbandono o custo entra na decisão; sem ele, é medido e registrado ao lado. Toda reavaliação fica registrada.
  function marcarRelevante(id, motivo, cap) { if (!A[id]) return; const l = (REAV.pendente[id] ||= []); if (l.length < 4 && !l.includes(motivo)) l.push(motivo); }
  function custoDeAbandono(id, cap) {
    const it = A[id].intencao; if (!it || /^(arco|cena):/.test(String(it.objetivo))) return 0; const t = A[id].tracos;
    const o = A[id].objetivos.find((x) => x.id === it.objetivo); if (!o) return 0; /* o investido mora no objetivo: passos dados e tempo desde que começou */
    return +Math.min(0.25, (0.012 * Math.min(10, o.passos || 0) + 0.008 * Math.min(10, Math.max(0, cap - (o.investidoDesde ?? cap)))) * (0.5 + t.paciencia) * (0.6 + 0.8 * (1 - t.adaptabilidade))).toFixed(3);
  }
  const limiarCompromisso = (id) => +(0.1 + 0.15 * A[id].tracos.disciplina).toFixed(3);
  function reavaliar(id, cap, c, escolhido) {
    const motivos = REAV.pendente[id]; if (!motivos?.length) return null; delete REAV.pendente[id];
    const ag = A[id]; const atual = ag.intencao && c.find((z) => z.o.id === ag.intencao.objetivo); const melhorOutra = c.find((z) => !atual || z.o.id !== atual.o.id);
    if (!atual || !melhorOutra) return null;
    const pc = paraCriterios(id); const na = avaliarOpcao(opcaoDoObjetivo(atual.o), pc, { criterios }).nota; const nb = avaliarOpcao(opcaoDoObjetivo(melhorOutra.o), pc, { criterios }).nota;
    const ganho = +(melhorOutra.u - atual.u).toFixed(3); const lim = limiarCompromisso(id); const custo = custoDeAbandono(id, cap);
    const trocou = !!escolhido && escolhido.id !== atual.o.id; const retidaPeloCusto = !trocou && ganho >= lim && ganho < lim + custo;
    REAV.n++; if (trocou) REAV.trocas++; else REAV.mantidas++; if (retidaPeloCusto) REAV.retidasPeloCusto++; for (const m of motivos) { const k = /^algo mudou de vez/.test(m) ? 'transformador' : m === 'ferimento' ? 'ferimento' : / mudou$/.test(m) ? 'relação: ' + m.split(' ')[1] : 'objetivo terminou'; REAV.porMotivo[k] = (REAV.porMotivo[k] || 0) + 1; }
    const reg = { cap, quem: ag.nome, motivos: [...motivos], atual: atual.o.descricao, alternativa: melhorOutra.o.descricao, ganho, limiar: lim, custoAbandono: custo, criterios: { atual: na, alternativa: nb }, trocou, decisao: trocou ? `trocou: a alternativa valia ${ganho} a mais (limiar ${lim}${custoDeAbandonoLigado ? ` + custo ${custo}` : ''})` : ganho < lim ? `manteve: o ganho (${ganho}) não passa do compromisso (${lim})` : `manteve: o ganho (${ganho}) não paga o compromisso e o que já investiu (${lim} + ${custo})` };
    REAV.ultimas.push(reg); if (REAV.ultimas.length > 20) REAV.ultimas.shift();
    return reg;
  }
  function escolher(id, cap) { const c0 = candidatos(id); if (pesoPsique && c0.length > 1) { const sem = [...c0].sort((a, b) => (b.u - pesoPsique * b.psi) - (a.u - pesoPsique * a.psi) || a.o.id.localeCompare(b.o.id))[0]; if (sem !== c0[0]) { PSI.mudouEscolha++; PSI.ultimas.push({ cap, quem: A[id].nome, escolha: c0[0].o.descricao, semPsique: sem.o.descricao, porque: c0[0].psiPorque.map(([k, v]) => `${k} ${v}`).join(', ') }); if (PSI.ultimas.length > 12) PSI.ultimas.shift(); } } const r = escolher0(id, cap, c0); reavaliar(id, cap, c0, r); if (c0.length) { const reg = registrarAvaliacao(id, cap, c0, r); const d = dilemas[dilemas.length - 1]; if (reg && d && d.agente === id && d.cap === cap && !d.criterios) d.criterios = { nota: reg.nota, porque: reg.porque, explicacao: reg.explicacao }; } return r; }
  function escolher0(id, cap, c) {
    const ag = A[id]; if (!c.length) return null;
    const [x, y] = c;
    if (ag.intencao && ag.intencao.objetivo !== x.o.id) { // compromisso: só troca se o novo valer claramente mais (paciência e disciplina seguram)
      const atual = c.find((z) => z.o.id === ag.intencao.objetivo);
      if (atual && x.u - atual.u < limiarCompromisso(id) + (custoDeAbandonoLigado ? custoDeAbandono(id, cap) : 0)) return atual.o;
    }
    if (y && x.u - y.u < 0.12 && opostos(x.o.categoria, y.o.categoria)) {
      let hesita = ag.tracos.prudencia + ag.tracos.paciencia > ag.tracos.impulsividade + 0.7 && !dilemas.some((d) => d.agente === id && d.cap === cap - 1);
      // P18-D-02: o conflito interno de psicologia.js decide o dilema: hesita quem é prudente, a não ser que uma fonte forte
      // (motivação) empurre; quem escolhe sacrifica os valores que a outra opção defendia (ficam no registro)
      const fx = motiv(id).fonteDe(x.o.categoria, { meta: x.o.origem === 'meta' }); const motivacao = fx.intensidade >= 0.6 && fx.deliberada !== false ? fx.fonte : null;
      const ci = conflitoInterno(psiqueDe(id), { cap, limiar: Infinity, motivacao, opcoes: [{ ...opcaoPsique(x.o), id: 'x', tracos: {}, risco: 0, ganho: x.u, perda: 0 }, { ...opcaoPsique(y.o), id: 'y', tracos: {}, risco: 0, ganho: y.u, perda: 0 }] });
      PSI.dilemas++; const hesitaPsi = ci.resolucao === 'hesitou' && !dilemas.some((d) => d.agente === id && d.cap === cap - 1);
      if (hesitaPsi !== hesita) { if (hesita && !hesitaPsi) PSI.motivacaoVenceu++; if (pesoPsique || conflitoNaGeracao) hesita = hesitaPsi; }
      if (hesita) PSI.hesitacoes++; const psY = psiqueDe(id); const sacrificou = hesita ? [] : Object.entries(opcaoPsique(y.o).valores).filter(([v, w]) => w > 0 && psY.ler('valores', v, cap) > 0).map(([v]) => v);
      if (sacrificou.length) { PSI.sacrificios++; for (const v of sacrificou) PSI.valoresSacrificados[v] = (PSI.valoresSacrificados[v] || 0) + 1; }
      const d = { cap, agente: id, quem: ag.nome, opcoes: [x.o.descricao, y.o.descricao], categorias: [x.o.categoria, y.o.categoria], utilidades: [x.u, y.u], escolha: hesita ? null : x.o.descricao, sacrificio: hesita ? null : y.o.descricao, hesitou: hesita, narrado: false, psique: { resolucao: ci.resolucao, motivacao, valoresSacrificados: sacrificou } };
      dilemas.push(d);
      if (hesita) return null; // a hesitação custa um capítulo: o agente não age
      if (y.o.origem === 'meta') y.o.adiada = (y.o.adiada || 0) + 1;
      if (y.o.necessidade === 'fisica') aprender(id, 'sacrificio', `deixou de lado ${y.o.descricao} para ${x.o.descricao}`, cap);
      d.objetivoEscolhido = x.o.id;
    }
    return x.o;
  }

  // ───────── agir (um passo do plano) ─────────
  function passo(id, cap) {
    const ag = A[id];
    if (ag.ocupadoAte >= cap) return null;
    const desejos0 = candidatos(id).map((z) => [z.o.descricao, z.u]); // o que desejava antes de agir (para o registro)
    const o = escolher(id, cap); if (!o) { registrarCiclo(id, { cap, desejos: candidatos(id).slice(0, 3).map((z) => [z.o.descricao, z.u]), intencao: null, plano: null, acao: null, observacao: candidatos(id).length ? 'hesitou' : 'nada a desejar' }); return null; }
    let it = ag.intencao;
    const falhouAntes = !!it && it.objetivo === o.id && it.falhou != null && it.plano?.length > 0;
    if (falhouAntes && !planosDeMetas) { PLN.falhasQueInsistiram++; delete it.falhou; }
    if (!it || it.objetivo !== o.id || !it.plano?.length || !satisfaz(ag.estado, ACOES_AGENTE[it.plano[0]].pre) || (planosDeMetas && falhouAntes)) {
      const lim0 = Math.round((120 + 400 * (1 - ag.tracos.impulsividade) * (0.5 + ag.tracos.inteligencia)) * fatorPlanejamento); // impulsivo planeja menos fundo
      if (cacheGOAP.size > LIMITE_CACHE_GOAP) cacheGOAP.clear(); // v4.14 · BUG-031: cache de função pura (a chave tem estado, meta e custos) — limpar não muda o plano
      const gatilho = !it || it.objetivo !== o.id ? 'objetivo_mudou' : !it.plano?.length ? 'plano_concluido' : !satisfaz(ag.estado, ACOES_AGENTE[it.plano[0]].pre) ? 'plano_impossivel' : 'acao_fracassou';
      const planoAntes = it && it.objetivo === o.id ? [...(it.plano || [])] : null; if (gatilho === 'acao_fracassou') PLN.falhasQueReplanejaram++;
      const su = ag.suspensos?.[o.id]; const suspensoValido = su && su.plano.length && satisfaz(ag.estado, ACOES_AGENTE[su.plano[0]].pre);
      let r; let metodo = 'direto';
      if (planosDeMetas && suspensoValido) { r = { plano: [...su.plano], custo: su.custo }; metodo = 'retomado'; }
      else r = planejarGOAP(ag.estado, o.pred, ACOES_AGENTE, custoPara(id), { maxExpansoes: lim0, cache: cacheGOAP, cacheChave: assinatura(id) + ':' + lim0 });
      if (su && metodo !== 'retomado') { if (suspensoValido && r.plano && r.plano.join() === su.plano.join()) metodo = 'retomado'; else if (r.plano) metodo = 'replanejado ao retomar'; }
      // HTN: sem plano direto, o método alternativo decompõe o objetivo por partes (a primeira condição que falta que tem caminho)
      if (!r.plano && planosDeMetas) for (const [k, v] of Object.entries(o.pred)) { if (satisfaz(ag.estado, { [k]: v })) continue; const r2 = planejarGOAP(ag.estado, { [k]: v }, ACOES_AGENTE, custoPara(id), { maxExpansoes: lim0, cache: cacheGOAP, cacheChave: assinatura(id) + ':' + lim0 }); if (r2.plano) { r = r2; metodo = 'por partes: ' + k; break; } }
      if (su) { if (metodo === 'retomado') PLN.retomados++; else if (metodo === 'replanejado ao retomar') PLN.replanejadosAoRetomar++; delete ag.suspensos[o.id]; }
      if (!r.plano) PLN.semPlano++;
      registrarPlano(id, cap, { gatilho, metodo: r.plano ? metodo : 'sem plano', objetivo: o.descricao, antes: planoAntes, depois: r.plano ? [...r.plano] : null, mudou: planoAntes && planoAntes.length && r.plano ? planoAntes.join() !== r.plano.join() : null, suspensoDesde: su?.desde ?? null, motivo: gatilho === 'acao_fracassou' ? `${planoAntes?.[0] ?? 'o passo'} falhou` : gatilho === 'plano_impossivel' ? `${planoAntes?.[0]}: pré-condição deixou de valer` : gatilho === 'plano_concluido' ? 'o plano acabou sem cumprir o objetivo' : su ? `volta a ${o.descricao}, suspenso desde o capítulo ${su.desde} por ${su.por}` : 'objetivo novo' });
      if (!r.plano) { o.falhas++; trocarIntencao(id, null, 'sem plano possível para o objetivo', cap); registrarCiclo(id, { cap, desejos: candidatos(id).slice(0, 3).map((z) => [z.o.descricao, z.u]), intencao: o.descricao, plano: null, acao: null, observacao: 'sem plano' }); return null; }
      const replan = !!it && it.objetivo === o.id;
      it = trocarIntencao(id, { objetivo: o.id, descricao: o.descricao, plano: [...r.plano], custo: r.custo, desde: cap, replanejamentos: (replan ? (it.replanejamentos || 0) + 1 : 0) }, !ag.intencao ? 'nova intenção' : ag.intencao.objetivo === o.id ? 'replanejou' : !candidatos(id).some((z) => z.o.id === ag.intencao.objetivo) ? 'o objetivo anterior foi alcançado ou deixou de ser desejo' : 'objetivo novo vale claramente mais (compromisso vencido)', cap);
    }
    const nome = it.plano[0]; const a = ACOES_AGENTE[nome]; const planoAntes = [...it.plano];
    const p = probPara(id, nome, a); const ok = rnd() < p; const aco = acontecimentoDaAcao(id, cap, nome, ok); /* P18-I-03 */
    const e = (ag.estimativas[nome] ||= { s: 0, f: 0 }); ok ? e.s++ : e.f++;
    for (const tg of a.tags) praticar(id, tg, ok, cap, ok ? '' : nome, aco);
    if (ok) {
      ag.estado = aplicarEfe(ag.estado, a.efe); it.plano.shift();
      if (satisfaz(ag.estado, o.pred) || (o.necessidade && a.necessidade === o.necessidade)) MOT.satisfeitas += motiv(id).satisfazer(o.categoria, cap).length; /* P18-A-01: cumprir apaga as fontes que a categoria satisfaz */
      for (const [k, v] of Object.entries(a.efe)) if (v === true && DURA[k]) ag.marcas[k] = cap;
      if (a.necessidade) ag.necessidades[a.necessidade] = +lim(ag.necessidades[a.necessidade] - 0.45, 0, 1).toFixed(3);
      if (a.tags.includes('descanso')) ag.estado.descansado = false; // descansar resolve agora, não para sempre
      if (o.necessidade && a.necessidade === o.necessidade) { for (const k of Object.keys(o.pred)) if (typeof o.pred[k] === 'boolean') ag.estado[k] = false; it.plano = []; }
      ag.sequencia = ag.sequencia.acao === nome ? { acao: nome, n: ag.sequencia.n + 1 } : { acao: nome, n: 1 };
      if (ag.sequencia.n === 3 && !ag.habitos[nome]) { ag.habitos[nome] = cap; aprender(id, 'habito', `criou o hábito de ${nome.replace(/_/g, ' ')}`, cap); registrarAtributo(id, 'habitos', nome, null, cap, 'repetiu três vezes', cap, aco); }
      if (a.desonesta && ag.tracos.honestidade > 0.55) { // dissonância entre valor e ação: culpa ou racionalização
        aprender(id, 'dissonancia', `agiu contra o próprio valor (${nome.replace(/_/g, ' ')})`, cap); ag.dissonancias = (ag.dissonancias || 0) + 1;
        ag.necessidades.emocional = lim(ag.necessidades.emocional + 0.2, 0, 1); mudarTraco(id, 'honestidade', -0.02, 'racionalizou um engano', cap, aco);
      }
      if (o.origem === 'meta' && satisfaz(ag.estado, o.pred)) { o.vezes = (o.vezes || 0) + 1; aprender(id, 'objetivo', `chegou ao que queria: ${o.descricao}`, cap); if (o.vezes === 1) mudarTraco(id, 'orgulho', 0.02, 'conseguiu o que queria', cap, aco); for (const k of RENOVA) if (k in o.pred) ag.estado[k] = 0; }
    } else {
      o.falhas++; if (it) it.falhou = cap; /* P18-D-04: a falha dispara replanejamento no próximo passo (com planosDeMetas) */
      if (a.risco >= 0.3 && !ag.traumas.some((x) => x.tag === a.tags[0] && !x.superado)) { ag.traumas.push({ tag: a.tags[0], desde: cap, acao: nome }); aprender(id, 'trauma', `ficou marcado por falhar em ${nome.replace(/_/g, ' ')}`, cap); registrarAtributo(id, 'medos', a.tags[0], null, 'trauma', `ficou marcado por falhar em ${nome.replace(/_/g, ' ')}`, cap, aco); mudarTraco(id, 'prudencia', 0.03, 'falhou num risco alto', cap, aco); }
      const d = dilemas.find((x) => x.agente === id && x.objetivoEscolhido === o.id && !x.arrependido);
      if (d) { d.arrependido = cap; aprender(id, 'arrependimento', `arrependeu-se de ter escolhido ${o.descricao} em vez de ${d.sacrificio}`, cap); }
      const limite = 2 + Math.round(ag.tracos.disciplina * 3 + ag.tracos.paciencia * 2);
      if (o.origem === 'meta' && o.falhas >= limite) { o.estado = 'abandonado'; o.encerradoEm = cap; trocarIntencao(id, null, `desistiu depois de ${o.falhas} falhas (limite ${limite}, pela disciplina e paciência)`, cap); aprender(id, 'abandono', `desistiu de ${o.descricao} depois de ${o.falhas} falhas`, cap); mudarTraco(id, 'adaptabilidade', 0.03, 'desistiu e mudou de rumo', cap, aco); }
    }
    if (a.dur > 1) ag.ocupadoAte = cap + a.dur - 1;
    /* até a ação sem motivo aparente tem fonte e gatilho; o hábito só explica a ação que está sendo repetida */
    let fa = o.fonteForcada && motiv(id).ler(o.fonteForcada) ? { ...motiv(id).ler(o.fonteForcada), gatilho: motiv(id).ler(o.fonteForcada).gatilho } : motiv(id).fonteDe(o.categoria, { meta: o.origem === 'meta' }); /* P18-F-03: quem foi coagido age com a coerção */ if (!o.fonteForcada && fa.fonte === 'habito' && !(ag.sequencia.acao === nome && ag.sequencia.n >= 2)) fa = motiv(id).fonteDe(o.categoria, { meta: o.origem === 'meta', excluir: ['habito'] });
    /* P18-A-03: a ação que já virou hábito e está sendo repetida tem o hábito como fonte explícita (ou a compulsão, se passou da conta), seja qual for a categoria */
    if (!o.fonteForcada && ag.habitos[nome] != null && ag.sequencia.acao === nome && ag.sequencia.n >= 3) { const h = motiv(id).ler('habito'); if (h && h.intensidade >= 0.25) fa = h; }
    const reg = { cap, agente: id, quem: ag.nome, acao: nome, objetivo: o.descricao, sucesso: ok, prob: +p.toFixed(2), lod: ag.lod, fonte: fa.fonte, gatilho: fa.gatilho }; o.passos = (o.passos || 0) + 1; o.investidoDesde ??= cap; /* P18-C-02: o que já investiu (custo de abandono) */
    const ct = contraTraco(id, a, nome, fa, cap); if (ct) reg.contraTraco = ct;
    reg.porque = porqueDe(id, nome, o, fa); /* P18-B-01: cadeia de motivos até a raiz */
    registrarCiclo(id, { cap, desejos: desejos0.filter((d, i) => i < 3 || d[0] === o.descricao), intencao: o.descricao, plano: planoAntes, acao: nome, observacao: ok ? 'sucesso' : 'falha', esperado: +p.toFixed(2) });
    acoesLog.push(reg);
    if (ok && a.visivel) ag.foraDeCena.push(reg);
    if (ok && a.contraG) {
      const conclui = cap + a.dur - 1;
      (a.dur > 1 ? agenda : filaG).push({ ...reg, tipo: a.contraG, chega: conclui, quemSabe: [id] });
      if (nucleo) nucleo.emitir('agir_fora_de_cena', { agente: id, paciente: 'G' }, { intencao: `${nome} · ${o.descricao}`, fonte: 'agentes' });
      (tom[id].naoSabe.G ||= new Set()).add('interferencia:' + id); // age crendo que o protagonista não sabe
    } else if (ok && nucleo && ag.lod === 'detalhado') nucleo.emitir('agir_fora_de_cena', { agente: id }, { intencao: `${nome} · ${o.descricao}`, fonte: 'agentes' });
    if (ok && nome === 'subornar') { const alvo = ['X', 'A', 'A2'].find((x) => x !== id && A[x] && P[x].vivo !== false); if (alvo) { mudarRelacao(alvo, id, 'divida', 2, 'aceitou um suborno', cap); mudarRelacao(alvo, id, 'obrigacao', 1, 'aceitou um suborno', cap); } }
    if (ok && nome === 'negociar') { const alvo = ['X', 'A'].find((x) => x !== id && A[x]); if (alvo) mudarRelacao(id, alvo, 'interesse', 1, 'negociou', cap); }
    return reg;
  }

  /**
   * Simulação fora de cena (seção 26), uma vez por capítulo, antes de o capítulo ser escrito.
   * relevantes: quem o plano do capítulo traz (detalhado). Os outros andam resumidos (a cada 2 capítulos) ou
   * agregados (só necessidades) e, quando voltam a importar, recuperam os passos pendentes de uma vez (reativação).
   */
  function simular(cap, { relevantes = [] } = {}) {
    perceber(cap); fofocar(cap); if (evolucaoRelacional) conviver(cap);
    nucleo?.definirInstante({ cap, cena: -1 }); // o que acontece fora de cena fica no começo do capítulo, antes da primeira cena
    for (const ag of Object.values(A)) {
      if (P[ag.id].vivo === false) { ag.lod = 'inativo'; continue; }
      const rel0 = relevantes.includes(ag.id) || cap - ag.ultimoContato <= 2;
      const antes = ag.lod;
      // opositor (antagonista, ou com objetivo violento ou político ativo) age mesmo longe do protagonista: nunca cai para agregado
      const opositor = ag.papel === 'antagonista' || ag.objetivos.some((o) => o.estado === 'ativo' && ['violencia', 'politica'].includes(o.categoria));
      ag.lod = rel0 ? 'detalhado' : !opositor && cap - ag.ultimoContato > 5 ? 'agregado' : 'resumido';
      atualizarNecessidades(ag.id, cap);
      atualizarFontes(ag.id, cap);
      for (const [k, c0] of Object.entries(ag.marcas)) if (cap - c0 >= DURA[k]) { ag.estado[k] = false; delete ag.marcas[k]; }
      if (cap % 4 === 0 && ag.estado.G_simpatiza > 0) ag.estado.G_simpatiza--; // a simpatia conquistada esfria sem contato
      if (!ag.simula) continue;
      if (ag.lod === 'agregado') { ag.pendentesAgregados++; continue; }
      if (ag.lod === 'resumido' && cap % 2) { ag.pendentesAgregados++; continue; }
      if (antes === 'agregado' && ag.pendentesAgregados) { const n = Math.min(3, ag.pendentesAgregados); for (let i = 0; i < n; i++) passo(ag.id, cap); aprender(ag.id, 'reativacao', `voltou à cena; ${n} passo(s) fora de cena recuperados`, cap); ag.pendentesAgregados = 0; }
      passo(ag.id, cap); ag.ultimoTick = cap;
    }
    for (const x of agenda.filter((y) => y.chega <= cap)) { agenda.splice(agenda.indexOf(x), 1); filaG.push(x); }
  }

  /** A ação de um opositor contra o protagonista que pode virar texto neste capítulo (a mais antiga, uma por vez). */
  function interferenciaPara(cap) {
    const i = filaG.findIndex((x) => x.chega <= cap && P[x.agente]?.vivo !== false); if (i < 0) return null;
    const x = filaG.splice(i, 1)[0];
    return { ...x, confirmar: fabricar(FABRICAS, 'agConfirmarInterferencia', x, cap) }; // v4.3: função nomeada (pode voltar à fila e entrar no checkpoint)
  }
  /** Devolve à fila uma interferência que não chegou ao texto neste capítulo (volta para a frente da fila). */
  function devolver(x) { if (x && !x.narradoEm) filaG.unshift(x); }
  /** Uma frase sobre o que o aliado fez fora de cena ou sobre um dilema dele, quando ele aparece (uma vez cada). */
  function noticiaDe(id, cap) {
    const ag = A[id]; if (!ag || id === 'G') return null;
    const d = dilemas.find((x) => x.agente === id && !x.narrado && cap - x.cap <= 3);
    if (d) return { texto: d.hesitou ? `${ag.nome} parecia ${P[id].genero === 'f' ? 'dividida' : 'dividido'} entre ${d.opcoes[0]} e ${d.opcoes[1]}, sem decidir nenhum dos dois.` : `${ag.nome} tinha escolhido ${d.escolha}, e dava para ver o que isso custara: ${d.sacrificio} ficou para depois.`, tipo: 'dilema', confirmar: () => { d.narrado = cap; } };
    const f = ag.foraDeCena.filter((x) => !ag.narrados.has(x) && cap - x.cap <= 2 && FORA_DE_CENA[x.acao]).at(-1);
    if (f) return { texto: FORA_DE_CENA[f.acao](ag.nome, P[id].genero === 'f'), tipo: 'fora de cena', confirmar: fabricar(FABRICAS, 'agNarrado', id, f) };
    return null;
  }
  /** Diálogo (seção 20): como este personagem tende a lidar com uma pergunta do outro. */
  function tendenciaResposta(id, de) {
    const t = A[id]?.tracos; if (!t) return 'responder';
    const r = R[id]?.[de] || {};
    // P18-D-01: passa pelo deliberador único. A regra de antes vira a pressão (base) de cada opção; os critérios explicam
    const recusa = t.sociabilidade < 0.35 || (t.orgulho > 0.65 && (r.confianca || 0) < 0) || (r.hostilidade || 0) > 3;
    const d = deliberar(paraCriterios(id), OPCOES_RESPOSTA(de, nomeDe(de)), { base: [0.5, recusa ? 1 : 0, t.honestidade < 0.3 ? 0.9 : 0], pesoCriterios: 0 });
    registrarDeliberacao('dialogo', id, null, d); return d.escolha;
  }
  // ───────── teoria da mente: consultas ─────────
  const ToM = {
    creQueSabe: (a, b, fato) => !!tom[a]?.sabe[b]?.has(fato),
    creQueNaoSabe: (a, b, fato) => !!tom[a]?.naoSabe[b]?.has(fato),
    suspeitas: (a) => tom[a]?.suspeita || [],
    /** Crença de segunda ordem errada: A crê que B sabe (ou não sabe) X, e o núcleo diz o contrário. */
    falsas() {
      const out = []; const sabeDe = (b, f) => !!A[b]?.crencas.get(f)?.valor || (f.startsWith('interferencia:') && !!tom[f.split(':')[1]]?.sabe[b]?.has(f));
      for (const [a, m] of Object.entries(tom)) {
        for (const [b, fs] of Object.entries(m.naoSabe)) for (const f of fs) if (sabeDe(b, f)) out.push({ quem: nomeDe(a), cre: `${nomeDe(b)} não sabe de "${f}"`, verdade: 'sabe' });
        for (const [b, fs] of Object.entries(m.sabe)) for (const f of fs) if (!sabeDe(b, f) && !f.startsWith('interferencia:')) out.push({ quem: nomeDe(a), cre: `${nomeDe(b)} sabe de "${f}"`, verdade: 'não sabe' });
      }
      return out;
    },
  };

  // ───────── v4.23 · BUG-023: o protagonista decide pelo mesmo deliberador dos agentes ─────────
  // O diretor oferece os arcos possíveis com a urgência da história; o protagonista pesa cada um pelos próprios traços e
  // necessidades (as mesmas de qualquer agente), confere com o GOAP que há um caminho para o arco (com as ações dele) e
  // registra o dilema quando dois arcos opostos valem quase o mesmo. A escolha volta para o diretor.
  // ───────── P18-D-01 (seção 147): o deliberador único registra cada decisão do protagonista e do diálogo ─────────
  const DELIB = { n: 0, porOrigem: {}, dilemas: 0, comFonte: 0, mudadasPelosCriterios: 0, ultimas: [] };
  const OPCOES_RESPOSTA = (de, nome) => [
    { descricao: 'responder', categoria: 'social', beneficio: 0.5, custo: 0.1, chance: 0.8, risco: 0.15, reversivel: true, visivel: 0.5, reputacao: 0.2, valores: { franqueza: 1, verdade: 0.5 }, envolvidos: [de] },
    { descricao: 'recusar', categoria: 'social', beneficio: 0.3, custo: 0.05, chance: 0.9, risco: 0.2, reversivel: true, visivel: 0.5, reputacao: -0.2, valores: { lealdade: -0.3 }, identidade: ['orgulho'], envolvidos: [de] },
    { descricao: 'desviar', categoria: 'engano', beneficio: 0.35, custo: 0.1, chance: 0.6, risco: 0.3, reversivel: true, visivel: 0.3, reputacao: -0.3, valores: { verdade: -1, franqueza: -1 }, envolvidos: [de] },
  ];
  function registrarDeliberacao(origem, id, cap, d, extra = {}) {
    DELIB.n++; DELIB.porOrigem[origem] = (DELIB.porOrigem[origem] || 0) + 1; if (d.dilema) DELIB.dilemas++; if (d.ranking[0]?.fonte) DELIB.comFonte++;
    if (origem !== 'dialogo' || DELIB.porOrigem.dialogo <= 3 || d.dilema) { DELIB.ultimas.push({ origem, cap, quem: A[id]?.nome ?? id, escolha: d.escolha, explicacao: d.explicacao, sacrificio: d.sacrificio && d.sacrificio.descricao + ' (' + d.sacrificio.perdeu + ')', dilema: !!d.dilema, frase: lerDeliberacao({ ...d, quem: A[id]?.nome }), ...extra }); if (DELIB.ultimas.length > 15) DELIB.ultimas.shift(); }
    return d;
  }
  const fontesParaDeliberar = (id) => { const ag = A[id]; if (!ag?.motivacao) return []; return Object.entries(ag.motivacao.at || {}).filter(([, x]) => x && x.i > 0).map(([f, x]) => ({ fonte: f, intensidade: x.i, gatilho: x.gatilho ?? null, categorias: fontes[f]?.categorias || null })); };
  const ARCO_AGENTE = { // categoria (para dilemas e traços), o que o arco quer do estado do agente, traço que puxa
    treino: ['treino', (e) => ({ forca: '>=' + ((e.forca || 0) + 1) }), 'disciplina'], reino: ['treino', (e) => ({ forca: '>=' + ((e.forca || 0) + 1) }), 'ambicao'],
    investigacao: ['estudo', (e) => ({ saber: '>=' + ((e.saber || 0) + 1) }), 'curiosidade'],
    luta: ['violencia', (e) => ({ forca: '>=' + ((e.forca || 0) + 1) }), 'agressividade'], dano: ['violencia', (e) => ({ forca: '>=' + ((e.forca || 0) + 1) }), 'agressividade'], contencao: ['violencia', (e) => ({ forca: '>=' + ((e.forca || 0) + 1) }), 'lealdade'],
    conversa: ['social', () => ({ convivio: true }), 'sociabilidade'], aliado: ['social', () => ({ convivio: true }), 'empatia'],
    politica: ['politica', () => ({ convivio: true }), 'inteligencia'], ardil: ['engano', () => ({ convivio: true }), 'criatividade'],
  };
  const decisoesG = []; const NDG = { n: 0, mudou: 0, dilemas: 0, cenas: 0, cenasSemCaminho: 0 };
  function decidirArco(id, cap, cand, { peso = 0.6 } = {}) {
    const ag = A[id]; if (!ag || !cand.length) return cand[0]?.[0] ?? null;
    const t = ag.tracos; const nec = ag.necessidades;
    const util = cand.map(([tipo, u], i) => {
      const [cat, , traco] = ARCO_AGENTE[tipo] || ['social', () => ({}), 'adaptabilidade'];
      let v = u + peso * ((t[traco] ?? 0.5) - 0.5) * 2; // o traço que o arco pede, centrado em 0,5
      if (cat === 'violencia') v -= peso * Math.max(0, (nec.fisica ?? 0) - 0.55) * 2; // cansado/ferido evita a luta
      if (cat === 'social') v += peso * Math.max(0, (nec.social ?? 0) - 0.55) * 2;
      return { tipo, cat, u, v: +v.toFixed(3), ordem: i };
    });
    // P18-D-01: a ordem das opções vem do deliberador único: base = a utilidade de antes (pressão do enredo + traço +
    // necessidade); critérios com peso deliberadorCriterios (0 por padrão: só explicam). O GOAP confere o caminho depois.
    const d = deliberar(paraCriterios(id), util.map((c) => opcaoDoObjetivo({ categoria: c.cat, descricao: 'arco de ' + c.tipo })), { base: util.map((c) => c.v), pesoCriterios: deliberadorCriterios, fontes: fontesParaDeliberar(id), empate: 0.12 });
    const ordemD = d.ranking.map((r) => util[r.indice]); if (ordemD[0] !== [...util].sort((a, b) => b.v - a.v || a.ordem - b.ordem)[0]) DELIB.mudadasPelosCriterios++;
    util.splice(0, util.length, ...ordemD);
    let escolha = null;
    for (const c of util) { // o arco precisa ter caminho com as ações do protagonista
      const pred = (ARCO_AGENTE[c.tipo]?.[1] || (() => ({})))(ag.estado);
      const r = planejarGOAP(ag.estado, pred, ACOES_AGENTE, custoPara(id), { maxExpansoes: 200, cache: cacheGOAP, cacheChave: assinatura(id) + ':arco:' + c.tipo });
      if (r.plano) { escolha = { ...c, plano: r.plano }; break; }
    }
    escolha ||= util[0];
    const [x, y] = util; let dilema = null;
    if (y && x.v - y.v < 0.12 && opostos(x.cat, y.cat)) { dilema = { cap, agente: id, quem: ag.nome, opcoes: [x.tipo, y.tipo], categorias: [x.cat, y.cat], utilidades: [x.v, y.v], escolha: escolha.tipo, sacrificio: escolha.tipo === x.tipo ? y.tipo : x.tipo, hesitou: false, narrado: true, protagonista: true }; dilemas.push(dilema); }
    NDG.n++; if (escolha.tipo !== cand[0][0]) NDG.mudou++; if (dilema) NDG.dilemas++; decisoesG.push({ cap, escolha: escolha.tipo, urgente: cand[0][0], mudou: escolha.tipo !== cand[0][0], opcoes: util.slice(0, 4).map((c) => [c.tipo, c.v]), plano: escolha.plano || null, dilema: !!dilema });
    if (decisoesG.length > 20) decisoesG.shift();
    registrarDeliberacao('arco', id, cap, escolha.tipo === util[0].tipo ? d : { ...d, escolha: 'arco de ' + escolha.tipo, explicacao: d.explicacao + '; o primeiro não tinha caminho' }, { opcoes: d.ranking.slice(0, 4).map((r) => [r.descricao, r.pontos]) });
    trocarIntencao(id, { objetivo: 'arco:' + escolha.tipo, descricao: 'arco de ' + escolha.tipo, plano: [...(escolha.plano || [])], custo: 0, desde: cap, replanejamentos: 0 }, 'capítulo novo: o arco foi escolhido de novo', cap);
    registrarCiclo(id, { cap, desejos: util.slice(0, 3).map((c) => [c.tipo, c.v]), intencao: 'arco de ' + escolha.tipo, plano: escolha.plano || null, acao: 'arco:' + escolha.tipo, observacao: 'pressão do enredo: ' + cand[0][0] + (dilema ? ' · dilema' : '') });
    return escolha.tipo;
  }

  /** v4.23 · BUG-023: a cena que o protagonista vai viver passa pelo mesmo deliberador: o objetivo da cena vira intenção
   * dele, com plano GOAP pelas ações dele (o registro diz quando não há caminho). Não muda a cena: só uma opção chega aqui. */
  function deliberarCena(id, cap, tipo, descricao) {
    const ag = A[id]; if (!ag) return null; const pred = (ARCO_AGENTE[tipo]?.[1] || (() => ({ convivio: true })))(ag.estado);
    const r = planejarGOAP(ag.estado, pred, ACOES_AGENTE, custoPara(id), { maxExpansoes: 200, cache: cacheGOAP, cacheChave: assinatura(id) + ':cena:' + tipo });
    NDG.n++; NDG.cenas++; if (!r.plano) NDG.cenasSemCaminho++;
    const cat = ARCO_AGENTE[tipo]?.[0] || 'social'; registrarDeliberacao('cena', id, cap, deliberar(paraCriterios(id), [opcaoDoObjetivo({ categoria: cat, descricao: descricao || tipo }, { caminho: !!r.plano })], { fontes: fontesParaDeliberar(id), pesoCriterios: deliberadorCriterios }));
    trocarIntencao(id, { objetivo: 'cena:' + tipo, descricao: descricao || tipo, plano: [...(r.plano || [])], custo: r.custo ?? 0, desde: cap, replanejamentos: 0 }, 'a cena pediu um objetivo imediato', cap);
    registrarCiclo(id, { cap, desejos: [[descricao || tipo, 1]], intencao: descricao || tipo, plano: r.plano || null, acao: 'cena:' + tipo, observacao: r.plano ? 'em curso' : 'sem caminho' });
    return ag.intencao;
  }

  function exportar() {
    const ag = Object.values(A).map((x) => ({
      id: x.id, nome: x.nome, papel: x.papel, lod: x.lod, tracos: x.tracos,
      tracosMudados: Object.fromEntries(TRACOS.filter((k) => x.tracos[k] !== x.tracosBase[k]).map((k) => [k, [x.tracosBase[k], x.tracos[k]]])),
      ultimosCiclosBDI: (x.bdi || []).map((c) => ({ ...c })), trocasDeIntencao: (x.trocasDeIntencao || []).map((c) => ({ ...c })),
      necessidades: x.necessidades, estado: x.estado, intencao: x.intencao && { objetivo: x.intencao.descricao, plano: x.intencao.plano, custo: x.intencao.custo, desde: x.intencao.desde, replanejamentos: x.intencao.replanejamentos },
      objetivos: x.objetivos.map((o) => ({ descricao: o.descricao, estado: o.estado, falhas: o.falhas, encerradoEm: o.encerradoEm || null })),
      crencas: [...x.crencas].slice(-12).map(([f, c]) => ({ fato: f, ...c })), habilidades: x.habilidades, habitos: Object.keys(x.habitos), traumas: x.traumas, evolucao: x.evolucao.slice(-10),
      relacoes: Object.fromEntries(Object.entries(R[x.id] || {}).map(([b, r]) => [nomeDe(b), Object.fromEntries(Object.entries(r).filter(([, v]) => v))])),
      creQueSabem: Object.fromEntries(Object.entries(tom[x.id].sabe).map(([b, s]) => [nomeDe(b), [...s].slice(0, 8)])),
      creQueNaoSabem: Object.fromEntries(Object.entries(tom[x.id].naoSabe).map(([b, s]) => [nomeDe(b), [...s]])),
    }));
    const porTipo = (l, k) => l.reduce((m, x) => ((m[x[k]] = (m[x[k]] || 0) + 1), m), {});
    const soma = (a, b) => { const o = { ...a }; for (const [k, v] of Object.entries(b)) o[k] = (o[k] || 0) + v; return o; };
    return {
      agentes: ag, acoes: AF0.acoes + acoesLog.length, acoesPorTipo: soma(AF0.acoesPorTipo, porTipo(acoesLog, 'acao')), sucessoAcoes: +((AF0.sucesso + acoesLog.filter((x) => x.sucesso).length) / Math.max(1, AF0.acoes + acoesLog.length)).toFixed(2),
      bdi: { ciclos: BDI.ciclos, trocasDeIntencao: BDI.trocas, trocasPorRazao: { ...BDI.porRazao } },
      decisoesDoProtagonista: NDG.n, decisoesDeCena: NDG.cenas, cenasSemCaminho: NDG.cenasSemCaminho, decisoesQueMudaramOArco: NDG.mudou, dilemasDoProtagonista: NDG.dilemas, ultimasDecisoesDoProtagonista: decisoesG.slice(-10),
      porNivel: soma(AF0.porNivel, porTipo(acoesLog, 'lod')), ultimasAcoes: acoesLog.slice(-20), dilemas: dilemas.slice(-15), nDilemas: dilemas.length,
      aprendizados: aprendizados.slice(-30), aprendizadosPorTipo: soma(AF0.aprendizadosPorTipo, porTipo(aprendizados, 'tipo')), mudancasDeRelacao: AF0.mudancas + historicoRel.length, mudancasSemCausa: REP.semCausa, // v4.87 · P05-F-01
      reputacoes: Object.fromEntries(ids.filter((b) => fama[b] || ids.some((a) => R[a]?.[b]?.reputacao)).map((b) => { const vs = ids.filter((a) => a !== b && R[a]?.[b]?.reputacao).map((a) => [nomeDe(a), R[a][b].reputacao]); const media = vs.length ? +(vs.reduce((x, [, v]) => x + v, 0) / (ids.length - 1)).toFixed(2) : 0; const real = fama[b]?.soma || 0;
        return [nomeDe(b), { real, percebidaMedia: media, divergencia: +(media - real).toFixed(2), atos: fama[b]?.atos || 0, ultimosAtos: [...(fama[b]?.ultimos || [])], porQuem: Object.fromEntries(vs.sort((x, y) => Math.abs(y[1]) - Math.abs(x[1])).slice(0, 6)) }]; })),
      reavaliacoes: { total: REAV.n, trocas: REAV.trocas, mantidas: REAV.mantidas, retidasPeloCusto: REAV.retidasPeloCusto, custoNaDecisao: custoDeAbandonoLigado, porMotivo: { ...REAV.porMotivo }, ultimas: REAV.ultimas.slice(-10) }, /* P18-C-02 */
      cadeiasDeMotivos: { verificadas: PQ.verificadas, semCadeia: PQ.invalidas, ciclos: PQ.ciclos, profundidadeMedia: PQ.verificadas ? +(PQ.profundidade / PQ.verificadas).toFixed(2) : 0, porRaiz: { ...PQ.porRaiz }, porNivel: { ...PQ.porNivel }, agentesComSer: Object.keys(PQ.agentesComSer).sort(), perfisGerados: ids.filter((i) => perfis[i]?.gerado).map(nomeDe), exemplos: PQ.exemplos.slice(-5), erros: PQ.erros.slice() }, /* P18-B-01 */
      fontesMotivacionais: { catalogo: Object.keys(fontes), atribuicoes: MOT.atribuicoes, semMotivoMaior: MOT.semMotivoMaior, satisfeitas: MOT.satisfeitas, porFonte: { ...MOT.porFonte }, ativacoes: ids.reduce((s0, i) => s0 + (A[i].motivacao?.n || 0), 0), contraTraco: { aceitas: CT.aceitas, foraDoPersonagem: CT.fora, explicadasPor: { ...CT.porFonte }, ultimas: CT.ultimas.slice(-10) }, /* P18-A-03 */ ativasPorAgente: Object.fromEntries(ids.filter((i) => A[i].motivacao && Object.keys(A[i].motivacao.at).length).map((i) => [nomeDe(i), motiv(i).ativas(3)])) }, /* P18-A-01 */
      persuasao: { tentativas: PERS.tentativas, sucessos: PERS.sucessos, porTipo: JSON.parse(JSON.stringify(PERS.porTipo)), ultimas: PERS.ultimas.slice(-10) }, /* P18-F-03 */
      planos: { metasConcorrentes: planosDeMetas, total: PLN.planos, porGatilho: { ...PLN.porGatilho }, porMetodo: { ...PLN.porMetodo }, suspensos: PLN.suspensos, retomados: PLN.retomados, replanejadosAoRetomar: PLN.replanejadosAoRetomar, falhasQueReplanejaram: PLN.falhasQueReplanejaram, falhasQueMudaramOPlano: PLN.falhasQueMudaramOPlano, falhasQueInsistiram: PLN.falhasQueInsistiram, semPlano: PLN.semPlano, ultimos: PLN.ultimos.slice(-12) }, /* P18-D-04 */
      deveres: { porAgente: Object.fromEntries(ids.map((i) => [nomeDe(i), deveresDe(paraCriterios(i))]).filter(([, d]) => d.length)), barradas: DEV.barradas, todasFeriam: DEV.todasFeriam, porDever: { ...DEV.porDever }, ultimas: DEV.ultimas.slice(-10), empatesDeCriterios: DEV.empatesDeCriterios, dilemasDeCriterios: DEV.dilemasDeCriterios.slice(-10) }, /* P18-D-03 */
      psicologia: { peso: pesoPsique, conflitoNaGeracao, avaliacoes: PSI.avaliacoes, mudouEscolha: PSI.mudouEscolha, dilemas: PSI.dilemas, hesitacoes: PSI.hesitacoes, motivacaoVenceuHesitacao: PSI.motivacaoVenceu, sacrificios: PSI.sacrificios, valoresSacrificados: { ...PSI.valoresSacrificados }, ultimas: PSI.ultimas.slice(-10) }, /* P18-D-02 */
      deliberacao: { total: DELIB.n, porOrigem: { ...DELIB.porOrigem }, dilemas: DELIB.dilemas, comFonte: DELIB.comFonte, mudadasPelosCriterios: DELIB.mudadasPelosCriterios, pesoCriterios: deliberadorCriterios, ultimas: DELIB.ultimas.slice(-10) }, /* P18-D-01 */
      criteriosDeAvaliacao: { avaliacoes: AVAL.n, divergentes: AVAL.divergentes, criterioDecisivo: { ...AVAL.decisivo }, ultimas: AVAL.ultimas.slice(-12), criterios: Object.keys(criterios) }, /* P18-A-02 */
      atributos: { mudancas: RATR.n, porFamilia: { ...RATR.porFamilia }, semAcontecimento: RATR.ultimas.filter((x) => !x.acontecimento).length, recusadas: RATR.recusadas, ultimas: RATR.ultimas.map((x) => ({ ...x })) }, /* P18-I-03 */
      boatos: REP.boatos, atosPublicos: REP.atos, evolucao: { ...EVO, limiteGradual: LIMITE_GRADUAL, ultimosTransformadores: transformadosLog.slice(-10) }, /* v4.89 · P05-F-03 */
      percepcao: { ocultasPorCausa: Object.fromEntries(Object.entries(PERC.ocultas).sort((a, b) => b[1] - a[1]).slice(0, 12)), mudancas: PERC.mudancas, enganos: PERC.enganos, correcoes: PERC.correcoes, divergencias: divergencias().slice(0, 15), totalDivergencias: divergencias().length, ultimas: historicoPerc.slice(-15) }, /* v4.88 · P05-F-02 */ ultimasRelacoes: historicoRel.slice(-15),
      contraProtagonista: { emFila: filaG.length, agendadas: agenda.length }, crencasFalsasDe2aOrdem: ToM.falsas().slice(0, 12), suspeitas: Object.entries(tom).flatMap(([a, m]) => m.suspeita.map((s) => ({ quem: nomeDe(a), suspeita: `${nomeDe(s.de)} engana ${nomeDe(s.engana)}`, cap: s.cap }))).slice(0, 12),
    };
  }

  return exporEstado({ /** P18-I-03 */ mudarAtributo, registroDeAtributos: () => ({ n: RATR.n, porFamilia: { ...RATR.porFamilia }, recusadas: RATR.recusadas, ultimas: RATR.ultimas.map((x) => ({ ...x })) }),
    /** P12-A-01: o que a composição de situações precisa de um agente (objetivo atual, recursos, relação com G, fonte) */
    paraSituacao: (id) => { const ag = A[id]; if (!ag || ag.ativo === false) return null; const it = ag.intencao; const o = (it && ag.objetivos.find((x) => x.id === it.objetivo)) || ag.objetivos.find((x) => x.estado === 'ativo'); return { id, nome: ag.nome, papel: ag.papel, objetivo: o ? { descricao: o.descricao, categoria: o.categoria, origem: o.origem, alvo: o.alvo ?? null } : null, recursos: ag.estado.recursos || 0, relG: { ...(R[id]?.G || {}) }, fonte: o ? motiv(id).fonteDe(o.categoria, { meta: o.origem === 'meta' }) : null }; },
    porQue: (id, acao) => indicePQ().porQue(id, acao), paraQue: (id, chave, prof) => indicePQ().paraQue(id, chave, prof),
    /** por quê de um evento do núcleo (agir_fora_de_cena): a cadeia da ação daquele agente */ porQueEvento: (e) => { if (!e || e.tipo !== 'agir_fora_de_cena' || !e.agente) return null; const ag = A[e.agente] ? e.agente : String(nucleo?.entidadePorId?.(e.agente)?.chave || '').split(':').slice(1).join(':'); if (!A[ag]) return null; e = { ...e, agente: ag }; const acao = String(e.intencao || '').split(' · ')[0]; return acao ? indicePQ().porQue(e.agente, acao) : null; },
    /** P18-E-02: o que o agente acha de um acordo com `outro`: confiança pela relação, chance pela honestidade do outro
     * (ou pela dada), e as fontes que bastam sem troca. `termos`: { recebe, custa, prob? }. */
    perfilDe: (id) => (perfis[id] ? { padroes: { ...(perfis[id].padroes || {}) }, desejos: { ...(perfis[id].desejos || {}) } } : null), /* P18-H-02 */
    persuadir, chancePersuasao, TIPOS_PERSUASAO,
    /** v5.44 · P18-J-02: as ações de um capítulo (só leitura; cópia), para a exportação anotada. */
    acoesDoCapitulo: (cap) => acoesLog.filter((x) => x.cap === cap).map((x) => ({ ...x })),
    /** v5.44 · P18-J-02: cadeia de motivos da intenção corrente (pura: não conta nas estatísticas de porquês). */
    cadeiaDaIntencao: (id, acao = 'agir') => { const ag = A[id]; const it = ag?.intencao; if (!it?.descricao) return null; const cad = construirCadeia({ acao, objetivo: { id: it.objetivo, descricao: it.descricao, categoria: it.categoria, origem: it.origem }, fonte: it.fonte ? (typeof it.fonte === 'string' ? { fonte: it.fonte, gatilho: it.gatilho } : it.fonte) : motiv(id).fonteDe(it.categoria || 'meta', { meta: true }), agente: { nome: ag.nome, papel: ag.papel, ser: perfis[id]?.ser, serDaMeta: perfis[id]?.serDaMeta } }); return validarCadeia(cad).ok ? lerCadeia(cad) : null; },
    /** P18-G-03: uma cena preparada pelo narrador dá um motivo (acende a fonte com o gatilho). */
    motivar: (id, fonte, gatilho, cap, intensidade = null) => { const ag = A[id]; if (!ag || !fontes[fonte]) return false; const at = ((ag.motivacao ||= { at: {}, n: 0 }).at); at[fonte] = { i: Math.max(at[fonte]?.i || 0, intensidade ?? Math.max(0.6, fontes[fonte].intensidade ?? 0.6)), gatilho, desde: at[fonte]?.desde ?? cap, ultimo: cap }; marcarRelevante(id, 'algo mudou de vez: ' + gatilho, cap); return true; },
    perfilParaAcordo: (id, outro) => ({ confianca: +Math.max(0, Math.min(1, 0.5 + (R[id]?.[outro]?.confianca || 0) / 20)).toFixed(3), fontes: Object.fromEntries(FONTES_SEM_TROCA.map((f) => [f, motiv(id).ler(f)?.intensidade ?? 0])) }),
    avaliarAcordo: (id, outro, termos = {}) => { const pf = { confianca: +Math.max(0, Math.min(1, 0.5 + (R[id]?.[outro]?.confianca || 0) / 20)).toFixed(3), fontes: Object.fromEntries(FONTES_SEM_TROCA.map((f) => [f, motiv(id).ler(f)?.intensidade ?? 0])) }; return { ...avaliarAcordoVE({ ...termos, confianca: termos.confianca ?? pf.confianca, prob: termos.prob ?? +(0.3 + 0.6 * (A[outro]?.tracos.honestidade ?? 0.5)).toFixed(3), fontes: pf.fontes }), confianca: termos.confianca ?? pf.confianca }; },
    fonteDe: (id, categoria, opt) => motiv(id).fonteDe(categoria, opt), fontesAtivas: (id, k) => motiv(id).ativas(k), avaliar: (id, opcao) => avaliarOpcao(opcao, paraCriterios(id), { criterios }), comparar: (id, opcoes) => compararOpcoes(opcoes, paraCriterios(id), { criterios }), ultimaDecisaoArco: () => { const d = decisoesG[decisoesG.length - 1]; return d ? { cap: d.cap, escolha: d.escolha, urgente: d.urgente, mudou: d.mudou, opcoes: d.opcoes.map((x) => [...x]), plano: d.plano ? [...d.plano] : null, dilema: d.dilema } : null; }, compactar, FABRICAS, A, R, tom, ToM, simular, perceber, interferenciaPara, devolver, noticiaDe, tendenciaResposta, deEnredo, reputacao, fofocar, conviver, cicatriz, presenca, mudarPercepcao, divergencias, perc, historicoPerc, mudarRelacao, custoPara, probPara, planejar: (id, pred) => planejarGOAP(A[id].estado, pred, ACOES_AGENTE, custoPara(id), { cache: cacheGOAP, cacheChave: assinatura(id) }), exportar, decidirArco, deliberarCena, historicoRel, dilemas, aprendizados, acoes: acoesLog }, { A, R, historicoRel, AF0, tom, agenda, filaG, dilemas, aprendizados, acoesLog, cacheGOAP, presenca, idDe, decisoesG, NDG, BDI, fama, REP, perc, historicoPerc, PERC, gradual, cicatriz, EVO, transformadosLog, AVAL, MOT, CT, PQ, PQI, REAV, DELIB, PSI, DEV, vistosDev, PLN, PERS }, { lidos: [() => lidos, (x) => { lidos = x; }], rnd: escalarRng(rnd) });
}
