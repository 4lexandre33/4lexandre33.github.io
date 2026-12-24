/**
 * Motor narrativo — v5.47 · P15-A-01: a base de agentes.js (tabelas e auxiliares do nível do módulo), separada
 * da fábrica criarAgentes para que nenhum arquivo do motor passe de 60 KB. Gerado por um codemod a partir de agentes.js; o
 * comportamento é o mesmo (texto idêntico pelos hashes).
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

export const DIMENSOES = ['afeto', 'confianca', 'respeito', 'medo', 'rivalidade', 'admiracao', 'gratidao', 'ressentimento', 'dependencia', 'obrigacao', 'intimidade', 'atracao', 'inveja', 'interesse', 'divida', 'autoridade', 'lealdade', 'hostilidade', 'reputacao'];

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

const DES = {
  poder: { ambicao: 1, competitividade: 0.5 }, independencia: { orgulho: 0.5, sociabilidade: -0.5 }, curiosidade: { curiosidade: 1 },
  aceitacao: { sociabilidade: 1 }, ordem: { disciplina: 1, prudencia: 0.5 }, poupanca: { prudencia: 1 }, honra: { honestidade: 0.5, orgulho: 0.5 },
  idealismo: { ambicao: 0.5 }, contato: { sociabilidade: 1 }, familia: { lealdade: 0.5, empatia: 0.5 }, status: { competitividade: 1, orgulho: 0.5 },
  vinganca: { agressividade: 1 }, exercicio: { disciplina: 0.5, risco: 0.5 }, tranquilidade: { risco: -1, prudencia: 0.5, agressividade: -0.5 },
};

const VAL = {
  lealdade: { lealdade: 1 }, justica: { honestidade: 0.5, empatia: 0.5 }, disciplina: { disciplina: 1 }, franqueza: { honestidade: 1 }, cuidado: { empatia: 1 },
  contrato: { honestidade: 0.5, disciplina: 0.5 }, piedade: { empatia: 1 }, protecaoDosFortes: { empatia: -0.5, ambicao: 0.5 }, tradicao: { adaptabilidade: -1 },
  obediencia: { disciplina: 0.5, adaptabilidade: -0.5 }, verdade: { honestidade: 1 }, liberdade: { adaptabilidade: 0.5 },
};

const lim = (x, a = 0.05, b = 0.95) => Math.max(a, Math.min(b, x));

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

const METAS = [
  [/contrato/, { confronto: true }, 'violencia'], [/controlar o herdeiro|herdeiro obediente/, { G_sem_apoio: true, conselho: true }, 'politica'],
  [/atrair|para o seu lado|trazer gojo/i, { G_simpatiza: '>=2' }, 'social'], [/mudar o mundo/, { seguidores: '>=3' }, 'ideal'],
  [/proteger a irmã|família/, { irma_segura: true }, 'cuidado'], [/curar/, { feridos_atendidos: '>=2' }, 'cuidado'],
  [/formar feiticeiros|alunos/, { alunos: '>=2' }, 'cuidado'], [/forte|dominar/, { forca: '>=2' }, 'treino'],
];

const NEC_OBJ = { fisica: [{ descansado: true }, 'descanso'], material: [{ recursos: '>=3' }, 'trabalho'], intelectual: [{ saber: '>=1' }, 'estudo'], social: [{ convivio: true }, 'social'] };

const OPOSTOS = [['violencia', 'cuidado'], ['engano', 'cuidado'], ['descanso', 'violencia'], ['descanso', 'politica'], ['descanso', 'treino'], ['social', 'violencia'], ['trabalho', 'ideal']];

const opostos = (a, b) => OPOSTOS.some(([x, y]) => (x === a && y === b) || (x === b && y === a));

const DERIVA = { fisica: 0.08, psicologica: 0.04, emocional: 0.05, social: 0.06, material: 0.05, intelectual: 0.04, existencial: 0.03, estrategica: 0.06 };

const DURA = { boato: 2, G_sem_apoio: 3, conselho: 5, armadilha: 4, confronto: 1, testou_G: 2, irma_segura: 3, convivio: 2, segredo_G: 99 };

const RENOVA = ['alunos', 'feridos_atendidos'];

const satisfaz = (estado, pred) => Object.entries(pred).every(([k, v]) => (typeof v === 'string' && v.startsWith('>=') ? (estado[k] || 0) >= +v.slice(2) : (estado[k] ?? false) === v));

const aplicarEfe = (estado, efe) => { const s = { ...estado }; for (const [k, v] of Object.entries(efe)) s[k] = typeof v === 'number' ? Math.max(0, Math.min(6, (s[k] || 0) + v)) : v; return s; };

const chave = (s) => Object.keys(s).sort().map((k) => k + '=' + s[k]).join(',');

const faltam = (s, pred) => Object.entries(pred).reduce((n, [k, v]) => n + (satisfaz(s, { [k]: v }) ? 0 : typeof v === 'string' ? Math.max(1, +v.slice(2) - (s[k] || 0)) : 1), 0);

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

export { DERIVA, DURA, FORA_DE_CENA, METAS, NEC_OBJ, RENOVA, aplicarEfe, avaliarOpcao, compararOpcoes, conflitoInterno, construirCadeia, criarFontesAgente, criarIndiceDePorques, criticoPsicologico, decidirPsique, deliberar, deveresDe, fabricar, lerCadeia, lerDeliberacao, lim, opcaoDoObjetivo, opostos, psiqueDoAgente, rndDe, satisfaz, validarCadeia, violacoesDe };
