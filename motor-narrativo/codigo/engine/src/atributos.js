/**
 * Registro de atributos em famílias, declarado em dados (seção 152, P18-I-01).
 *
 * Os atributos estão em `dados/atributos.js`. Este módulo:
 *  - valida cada declaração (família conhecida, faixa ou valores, efeitos em decisão/fala/percepção/emoção, sonda);
 *  - roda a ABLAÇÃO de cada dimensão: a sonda mede o comportamento com a dimensão no neutro e no extremo (ou em outro
 *    valor, se categórica) usando as funções do próprio motor (pesos dos critérios, intensidade das fontes, voz da fala,
 *    crítico psicológico, chance de sucesso, frases das crenças, tema) — se nada muda, a dimensão é RECUSADA;
 *  - `estenderAtributos(extra)` acrescenta dimensões de um gênero, com a mesma validação e a mesma ablação.
 * Sem estado no módulo.
 */
import { ATRIBUTOS, SEM_EFEITO } from './dados/atributos.js';
import { pesosDoAgente, avaliarOpcao } from './criterios.js';
import { FONTES, criarFontesAgente, intensidadeBase } from './fontes.js';
import { perfilVoz } from './dialogo.js';
import { criticoPsicologico, criarPsique } from './psicologia.js';
import { personalidadeDe, chanceDeSucesso, TRACOS } from './agentes.js';
import { criarMotivos, gerarPerfil } from './motivos.js';
import { temasDoPerfil } from './temas.js';

export const FAMILIAS = Object.freeze(['tracos', 'valores', 'necessidades', 'desejos', 'medos', 'habitos', 'competencias', 'crencas', 'papeis', 'estilos']);
export const EFEITOS = Object.freeze(['decisao', 'fala', 'percepcao', 'emocao']);

const neutroTracos = () => Object.fromEntries(TRACOS.map((k) => [k, 0.5]));
const ctxFontes = (extra = {}) => ({ necessidades: { fisica: 0, material: 0, social: 0, intelectual: 0 }, tracos: neutroTracos(), desejos: {}, gostos: {}, padroes: {}, papel: 'aliado', metas: 0, rel: {}, nomes: { Y: 'Yara' }, feridos: [], ferido: false, fama: 0, repeticao: 0, acaoRepetida: null, habitos: [], dissonancias: 0, abalo: 0, ...extra });
const fontesDe = (ctx) => { const E = { at: {}, n: 0 }; criarFontesAgente(FONTES, E).atualizar(ctx, 1); return Object.fromEntries(Object.entries(E.at).map(([k, x]) => [k, [x.i, x.gatilho]])); };
const OPCAO_MORAL = (k) => ({ descricao: 'x', valores: { [k]: -1 } });

/** As sondas: (dimensão, valor) → o comportamento que a dimensão deveria mudar, separado por onde o efeito aparece
 * ({ decisao, fala, percepcao, emocao }); a ablação confere cada lugar declarado. */
export const SONDAS = Object.freeze({
  traco: (dim, x) => { const tr = { ...neutroTracos(), [dim.id]: x }; const ps = criarPsique({ tracos: { [dim.id]: x } });
    return { decisao: [pesosDoAgente({ tracos: tr }), Object.fromEntries(Object.entries(FONTES).map(([k, f]) => [k, intensidadeBase(f, tr)])), fontesDe(ctxFontes({ tracos: tr, necessidades: { fisica: 0.6, material: 0.6, social: 0.6, intelectual: 0.6 }, abalo: 1, rel: { Y: { medo: 5, afeto: 5, ressentimento: 5, lealdade: 5 } }, padroes: { tradicao: 8 } }))],
      fala: perfilVoz({ nome: 'x', papel: 'aliado', tracos: [] }, tr), emocao: criticoPsicologico(ps, { contra: { traco: dim.id } }, { motivacao: 0.4 }).ok }; },
  valor: (dim, x) => ({ decisao: [personalidadeDe({ tracos: [] }, { padroes: { [dim.id]: x }, desejos: {} }), avaliarOpcao(OPCAO_MORAL(dim.id), { tracos: neutroTracos(), padroes: { [dim.id]: x } }).criterios.moral.nota, fontesDe(ctxFontes({ padroes: { [dim.id]: x } }))] }),
  desejo: (dim, x) => ({ decisao: [personalidadeDe({ tracos: [] }, { desejos: { [dim.id]: x }, padroes: {} }), fontesDe(ctxFontes({ desejos: { [dim.id]: x } }))] }),
  necessidade: (dim, x) => ({ decisao: fontesDe(ctxFontes({ necessidades: { fisica: 0, material: 0, social: 0, intelectual: 0, [dim.id]: x } })) }),
  medo: (dim, x) => ({ decisao: fontesDe(ctxFontes({ rel: { Y: dim.alvo === 'autoridade' ? { autoridade: x, medo: 6 } : { [dim.alvo]: x } } })) }),
  habito: (dim, x) => { const ctx = ctxFontes(dim.id === 'repeticao' ? { repeticao: x, acaoRepetida: 'beber' } : dim.id === 'habitoFormado' ? { repeticao: 6, acaoRepetida: 'beber', habitos: x ? ['beber'] : [], dissonancias: 2 } : { repeticao: 6, acaoRepetida: 'beber', habitos: ['beber'], dissonancias: x });
    const E = { at: {}, n: 0 }; const F = criarFontesAgente(FONTES, E); F.atualizar(ctx, 1);
    return { decisao: Object.fromEntries(Object.entries(E.at).map(([k, y]) => [k, [y.i, y.gatilho]])), emocao: criticoPsicologico(criarPsique({ tracos: { disciplina: 0.9 } }), { contra: { traco: 'disciplina' } }, { fonte: F.ler('habito') }).ok }; },
  competencia: (dim, x) => ({ decisao: chanceDeSucesso(0.5, { s: 0, f: 0 }, x) }),
  crenca: (dim, x) => { const perfil = { desejos: {}, padroes: {}, ser: { a: 'viver' }, ferida: 'perdeu alguém', mentira: 'ninguém ajuda de graça', necessidade: 'aprender a viver em paz', [dim.id]: x };
    const MOT = criarMotivos({ G: { id: 'G', nome: 'G' } }, () => 0, (l) => l[0], () => null, { G: perfil }); return { fala: MOT.escolhaPelaCrenca('G', 'G'), percepcao: MOT.lerFerida('G', 'O', 'G'), emocao: MOT.revelacao('G', 'G'), decisao: temasDoPerfil(perfil) }; },
  papel: (dim, x) => ({ decisao: [fontesDe(ctxFontes({ papel: x })), gerarPerfil({ nome: 'Fulano', papel: x, metas: ['proteger a irmã'] })], fala: perfilVoz({ nome: 'x', papel: x, tracos: [] }, neutroTracos()).argumentacao }),
  estilo: (dim, x) => ({ fala: dim.id === 'voz' ? perfilVoz({ nome: 'x', papel: 'aliado', voz: x, tracos: [] }, neutroTracos()) : perfilVoz({ nome: 'x', papel: 'aliado', voz: 'seco', tracos: x ? ['irônico'] : [] }, neutroTracos()) }),
});

/** Os valores contra os quais o neutro é comparado: os dois lados da faixa (ou os outros valores, ou outro texto). */
function extremos(dim) {
  if (dim.valores) return dim.valores.filter((x) => x !== dim.neutro);
  if (dim.tipo === 'texto') return ['é mais seguro não confiar em ninguém e ficar em paz sozinho'];
  return [...new Set(dim.faixa)].filter((x) => x !== dim.neutro);
}

/** Valida a declaração de uma dimensão (sem rodar a sonda). */
export function validarDimensao(dim) {
  const e = [];
  if (!dim || typeof dim !== 'object') return ['deve ser um objeto'];
  if (!dim.id || typeof dim.id !== 'string') e.push('falta "id"');
  if (!FAMILIAS.includes(dim.familia)) e.push(`família desconhecida: ${dim.familia}`);
  if (!SONDAS[dim.sonda]) e.push(`sonda desconhecida: ${dim.sonda}`);
  if (!dim.valores && dim.tipo !== 'texto' && !(Array.isArray(dim.faixa) && dim.faixa.length === 2 && dim.faixa[0] < dim.faixa[1])) e.push('falta "faixa" [mínimo, máximo] (ou "valores", ou tipo texto)');
  if (!Array.isArray(dim.efeitos) || !dim.efeitos.length) e.push('falta efeito causal declarado');
  else for (const x of dim.efeitos) { if (!EFEITOS.includes(x.em)) e.push(`efeito em lugar desconhecido: ${x.em}`); if (!x.via || !x.descricao) e.push('efeito sem "via" ou sem "descricao"'); }
  return e;
}

/**
 * Ablação de uma dimensão: o neutro contra cada extremo, pela sonda, em cada lugar onde a dimensão declara efeito.
 * { efeito: todos os lugares declarados mudaram, porLugar: { lugar: mudou }, neutro, extremos }.
 */
export function ablacao(dim) {
  const s = SONDAS[dim.sonda]; const base = s(dim, dim.neutro); const outros = extremos(dim).map((x) => s(dim, x));
  const porLugar = {}; for (const em of new Set(dim.efeitos.map((e) => e.em))) porLugar[em] = em in base && outros.some((o) => JSON.stringify(o[em]) !== JSON.stringify(base[em]));
  return { efeito: Object.values(porLugar).every(Boolean), porLugar, neutro: dim.neutro, extremos: extremos(dim) };
}

/**
 * Monta o registro: valida e faz a ablação de cada dimensão. As que passam entram; as outras ficam em `recusadas`,
 * com o motivo (declaração inválida, id repetido na família, ou "a ablação não mostrou efeito").
 */
export function montarRegistro(dimensoes = ATRIBUTOS) {
  const aceitas = []; const recusadas = []; const vistos = new Set();
  for (const dim of dimensoes) {
    const chave = `${dim?.familia}.${dim?.id}`; const erros = validarDimensao(dim);
    if (vistos.has(chave)) erros.push('dimensão repetida');
    if (erros.length) { recusadas.push({ chave, motivo: erros.join('; ') }); continue; }
    const ab = ablacao(dim); if (!ab.efeito) { const sem = Object.entries(ab.porLugar).filter(([, ok]) => !ok).map(([k]) => k); recusadas.push({ chave, motivo: `a ablação não mostrou efeito em ${sem.join(', ')} (${JSON.stringify(ab.neutro)} × ${ab.extremos.map((x) => JSON.stringify(x)).join(', ')} dão o mesmo)` }); continue; }
    vistos.add(chave); aceitas.push(Object.freeze({ ...dim, chave, ablacao: ab }));
  }
  const porFamilia = {}; for (const d of aceitas) porFamilia[d.familia] = (porFamilia[d.familia] || 0) + 1;
  return Object.freeze({ dimensoes: aceitas, recusadas, porFamilia, total: aceitas.length, semEfeito: SEM_EFEITO });
}

/** Acrescenta dimensões (de um gênero) ao registro: mesma validação, mesma ablação. */
export function estenderAtributos(extra = [], base = ATRIBUTOS) { return montarRegistro([...base, ...extra]); }
