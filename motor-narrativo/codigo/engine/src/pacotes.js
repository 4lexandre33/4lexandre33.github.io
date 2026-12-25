import { paraFormatoDoMotor } from './pacote-v2.js';
import { validarDimensao } from './atributos.js';
import { validarFonte } from './fontes.js';
/**
 * Motor narrativo — v4.0 · Pacotes de universo (Fase 8, seção 61).
 *
 * Um pacote é o conteúdo de um universo, separado do motor: manifesto, personagens, lugares, poderes, facções,
 * cronologia, regras, eventos canônicos, entidades e vocabulário (arquivos JSON em `universos/<id>/`). O motor só lê o
 * pacote carregado; nada do universo precisa estar no código.
 *
 * Enredo: um pacote pode reaproveitar o esqueleto de enredo do piloto (`"enredo": "piloto"`). Nesse caso ele declara
 * os sete papéis do piloto com os mesmos ids e gêneros, e o vocabulário diz como cada termo do piloto se diz no seu
 * universo ("clã" → "casa", "Infinito" → "Calmaria"). É uma analogia estrutural declarada: a trama tem a mesma forma, as
 * palavras, os lugares, as pessoas e os poderes são do pacote. O adaptador de vocabulário ajusta artigo, contração,
 * possessivo e adjetivo vizinho quando o gênero muda.
 *
 * Funções puras: validarPacote, carregarPacote, criarVocabulario (por obra).
 */
import { feminino } from './morfologia.js';

export const VERSAO_FORMATO_PACOTE = 1;
import { acoesDoPacote, validarOperador, OPERADORES } from './acoes.js';
import { CONDICOES } from './nucleo.js';
export const ARQUIVOS_PACOTE = ['manifesto', 'personagens', 'lugares', 'poderes', 'faccoes', 'cronologia', 'regras', 'eventos-canonicos', 'entidades', 'vocabulario', 'acoes', 'criterios', 'fontes', 'perfis', 'atributos'];
/** Papéis que o esqueleto de enredo do piloto usa (id → papel e gênero). */
export const PAPEIS_PILOTO = { G: ['protagonista', 'm'], M: ['mentor', 'm'], B: ['aliado', 'f'], B2: ['aliado', 'm'], A: ['antagonista', 'm'], A2: ['antagonista', 'm'], X: ['figurante', 'm'] };
export const AMBIENTES = ['casa', 'jardim', 'ruina', 'mato', 'escola', 'rua', 'campo'];
export const TIPOS_CENA_LUGAR = ['interior', 'treino', 'luta', 'investigacao', 'politica', 'segredo', 'cura', 'viagem', 'pausa', 'conversa', 'percepcao'];
/** Eixos de compatibilidade entre universos (seção 62). */
export const EIXOS_REGRAS = ['energia', 'magia', 'fisica', 'biologia', 'tecnologia', 'cosmologia', 'dimensoes', 'cronologia'];

const ehTexto = (x) => typeof x === 'string' && x.trim().length > 0;
const listaDeTextos = (x, min = 1) => Array.isArray(x) && x.length >= min && x.every(ehTexto);

/**
 * Valida um pacote (objeto com uma chave por arquivo). Devolve a lista de erros, cada um com arquivo, caminho e uma
 * mensagem que diz o que falta e como deve ser. Lista vazia = pacote válido.
 */
export function validarPacote(p) {
  const E = []; const err = (arquivo, caminho, mensagem) => E.push({ arquivo, caminho, mensagem });
  if (!p || typeof p !== 'object') return [{ arquivo: '-', caminho: '-', mensagem: 'o pacote precisa ser um objeto com um campo por arquivo (manifesto, personagens, lugares…)' }];
  for (const a of ['manifesto', 'personagens', 'lugares', 'poderes', 'regras', 'vocabulario']) if (p[a] == null && !(p.manifesto?.enredo === 'generico' && ['poderes', 'vocabulario'].includes(a))) err(a + '.json', '-', `arquivo obrigatório ausente: ${a}.json`);
  // v4.9 · P03-B-02: operadores do universo (opcional) passam pelo mesmo validador da linguagem de ações
  /* P18-I-01: dimensões de atributo próprias do gênero (atributos.json): mesma validação do registro (a ablação roda ao montar) */
  if (p.atributos != null) { if (!Array.isArray(p.atributos)) err('atributos.json', '-', 'deve ser uma lista de dimensões'); else p.atributos.forEach((d, i) => { for (const m of validarDimensao(d)) err('atributos.json', d?.id || String(i), m); }); }
  /* P18-B-02: perfis motivacionais do elenco (perfis.json): { id: { desejos, padroes, gostos, ser, ferida, mentira, necessidade, arco } } */
  if (p.perfis != null) { if (typeof p.perfis !== 'object' || Array.isArray(p.perfis)) err('perfis.json', '-', 'deve ser um objeto { id: perfil }'); else for (const [id, f] of Object.entries(p.perfis)) { if (!f || typeof f.desejos !== 'object' || Array.isArray(f.desejos)) err('perfis.json', id, 'falta "desejos" (objeto desejo → 0–10)'); if (!f?.ser || typeof f.ser !== 'object' || !Object.keys(f.ser).length) err('perfis.json', id, 'falta "ser" (ao menos uma identidade)'); if (f?.arco != null && !['positivo', 'negativo', 'plano'].includes(f.arco)) err('perfis.json', id + '.arco', 'deve ser positivo, negativo ou plano'); } }
  /* P18-A-01: fontes motivacionais próprias do universo (fontes.json) */
  if (p.fontes != null) { if (typeof p.fontes !== 'object' || Array.isArray(p.fontes)) err('fontes.json', '-', 'deve ser um objeto { id: fonte }'); else for (const [id, f] of Object.entries(p.fontes)) for (const m of validarFonte(f)) err('fontes.json', id, m); }
  /* P18-A-02: critérios de avaliação próprios do universo (criterios.json): cada um lê um campo da opção */
  if (p.criterios != null) { if (typeof p.criterios !== 'object' || Array.isArray(p.criterios)) err('criterios.json', '-', 'deve ser um objeto { id: critério }'); else for (const [id, c] of Object.entries(p.criterios)) { if (!c || typeof c.entrada !== 'string') err('criterios.json', id, 'falta "entrada" (o campo da opção que o critério lê)'); if (c?.peso != null && !(typeof c.peso === 'number' && c.peso > 0)) err('criterios.json', id + '.peso', 'deve ser um número > 0'); } }
  if (p.acoes != null) { const { operadores, realizacoes } = acoesDoPacote(p); operadores.forEach((o, k) => { for (const m of validarOperador(o)) err('acoes.json', `operadores[${k}]`, m); if (OPERADORES.some((g) => g.id === o.id)) err('acoes.json', `operadores[${k}].id`, `${o.id} já é um operador genérico; use outro id ou só "realizacoes"`); }); (p.acoes.leis || []).forEach((l, k) => { const todos = [...OPERADORES, ...operadores]; if (!/^[a-z_]{2,40}$/.test(l.id || '')) err('acoes.json', `leis[${k}].id`, 'id da lei: letras minúsculas e _'); for (const o of l.proibe || []) if (!todos.some((x) => x.id === o)) err('acoes.json', `leis[${k}].proibe`, `operador desconhecido: ${o}`); for (const [o, cs] of Object.entries(l.exige || {})) { if (!todos.some((x) => x.id === o)) err('acoes.json', `leis[${k}].exige.${o}`, `operador desconhecido: ${o}`); for (const c of cs) if (!CONDICOES.has(c.tipo)) err('acoes.json', `leis[${k}].exige.${o}`, `condição desconhecida: ${c.tipo}`); } }); const sis = p.acoes.sistema; if (sis && !operadores.some((o) => o.id === sis.operador)) err('acoes.json', 'sistema.operador', `operador do sistema de poder não declarado: ${sis.operador}`); for (const id of Object.keys(realizacoes)) if (!OPERADORES.some((g) => g.id === id) && !operadores.some((o) => o.id === id)) err('acoes.json', `realizacoes.${id}`, `operador desconhecido: ${id}`); }
  const m = p.manifesto || {};
  if (!/^[a-z0-9-]{2,40}$/.test(m.id || '')) err('manifesto.json', 'id', 'id obrigatório: letras minúsculas, números e hífen (ex.: "ilhas-de-sal")');
  if (!ehTexto(m.nome)) err('manifesto.json', 'nome', 'nome obrigatório (como o universo aparece para o leitor)');
  if (!/^\d+\.\d+\.\d+$/.test(m.versao || '')) err('manifesto.json', 'versao', 'versão no formato 1.0.0');
  if (m.formato !== VERSAO_FORMATO_PACOTE) err('manifesto.json', 'formato', `formato de pacote esperado: ${VERSAO_FORMATO_PACOTE}`);
  if (!['piloto', 'generico'].includes(m.enredo)) err('manifesto.json', 'enredo', 'enredo suportado: "piloto" (esqueleto do piloto com o vocabulário do pacote) ou "generico" (enredo por funções de cena, sem papéis fixos)');
  const GEN = m.enredo === 'generico'; // v4.45 · BUG-024: o enredo genérico não exige nada do piloto (papéis, ambientes, técnicas, vocabulário)
  if (!ehTexto(m.energia)) err('manifesto.json', 'energia', 'nome da energia do universo (ex.: "energia amaldiçoada", "mana")');
  const elenco = Array.isArray(p.personagens) ? p.personagens : [];
  if (!Array.isArray(p.personagens)) err('personagens.json', '-', 'personagens.json deve ser uma lista');
  const ids = new Set();
  elenco.forEach((x, i) => {
    const c = `[${i}]`;
    if (!ehTexto(x.id)) err('personagens.json', c + '.id', 'cada personagem precisa de id'); else if (ids.has(x.id)) err('personagens.json', c + '.id', `id repetido: ${x.id}`); else ids.add(x.id);
    if (!ehTexto(x.nome)) err('personagens.json', c + '.nome', 'cada personagem precisa de nome');
    if (!['m', 'f'].includes(x.genero)) err('personagens.json', c + '.genero', 'gênero "m" ou "f"');
    if (!ehTexto(x.papel)) err('personagens.json', c + '.papel', 'papel obrigatório (protagonista, mentor, aliado, antagonista, figurante)');
    if (!listaDeTextos(x.tracos)) err('personagens.json', c + '.tracos', 'pelo menos um traço');
    if (!listaDeTextos(x.metas)) err('personagens.json', c + '.metas', 'pelo menos uma meta');
    if (!ehTexto(x.voz)) err('personagens.json', c + '.voz', 'voz obrigatória (debochado, severo, seco, calmo, frio, formal…)');
  });
  if (GEN && !elenco.some((x) => x.papel === 'protagonista')) err('personagens.json', '-', 'o enredo "generico" precisa de pelo menos um personagem com papel "protagonista"');
  if (m.enredo === 'piloto') for (const [id, [papel, g]] of Object.entries(PAPEIS_PILOTO)) { const x = elenco.find((y) => y.id === id); if (!x) err('personagens.json', id, `o enredo "piloto" precisa do papel ${id} (${papel}, gênero ${g})`); else { if (x.papel !== papel) err('personagens.json', id + '.papel', `no enredo "piloto", ${id} é ${papel}`); if (x.genero !== g) err('personagens.json', id + '.genero', `no enredo "piloto", ${id} tem gênero ${g} (as falas e pronomes do esqueleto dependem disso)`); } }
  const lugares = Array.isArray(p.lugares) ? p.lugares : [];
  if (lugares.length < 3) err('lugares.json', '-', 'pelo menos 3 lugares');
  const nomesL = new Set();
  lugares.forEach((l, i) => {
    const c = `[${i}]`; if (!ehTexto(l.nome)) err('lugares.json', c + '.nome', 'lugar sem nome'); nomesL.add(l.nome);
    if (!Array.isArray(l.amb) || !l.amb.length || l.amb.some((a) => !(GEN ? ehTexto(a) : AMBIENTES.includes(a)))) err('lugares.json', c + '.amb', `ambiente entre: ${AMBIENTES.join(', ')}`);
    for (const k of ['som', 'cheiro', 'luz', 'tato']) if (!listaDeTextos(l[k])) err('lugares.json', `${c}.${k}`, `lugar "${l.nome}" sem ${k} (lista de frases curtas)`);
  });
  for (const a of AMBIENTES) if (!lugares.some((l) => l.amb?.includes(a)) && m.enredo === 'piloto') err('lugares.json', '-', `o enredo "piloto" usa um lugar de ambiente "${a}"`);
  const pod = p.poderes || {};
  if (GEN && p.poderes == null) { /* genérico: poderes opcionais */ } else if (!pod.tecnicas || typeof pod.tecnicas !== 'object') err('poderes.json', 'tecnicas', 'tecnicas: objeto com uma lista por id de personagem (e "inimigo")');
  else for (const [k, ts] of Object.entries(pod.tecnicas)) (ts || []).forEach((t, i) => { if (!ehTexto(t.nome) || !ehTexto(t.efeito) || !['ataque', 'defesa', 'percepcao', 'cura', 'movimento'].includes(t.tipo) || typeof t.custo !== 'number') err('poderes.json', `tecnicas.${k}[${i}]`, 'técnica precisa de nome, tipo (ataque, defesa, percepcao, cura, movimento), custo numérico e efeito'); if (t.sistema && !ehTexto(t.sistema)) err('poderes.json', `tecnicas.${k}[${i}].sistema`, 'sistema deve ser texto'); });
  if (m.enredo === 'piloto' && pod.tecnicas) { const g = pod.tecnicas.G || []; for (const t of ['defesa', 'percepcao']) if (!g.some((x) => x.tipo === t)) err('poderes.json', 'tecnicas.G', `o enredo "piloto" precisa de uma técnica de ${t} do protagonista`); if (!(pod.tecnicas.inimigo || []).length) err('poderes.json', 'tecnicas.inimigo', 'técnicas do inimigo genérico'); }
  if (!GEN && !listaDeTextos(pod.inimigoGenerico)) err('poderes.json', 'inimigoGenerico', 'lista de nomes do inimigo genérico ("a criatura"…)');
  const r = p.regras || {};
  for (const e of EIXOS_REGRAS) if (r[e] == null) err('regras.json', e, `regra ausente: ${e} (objeto com "tipo" e, se quiser, "tags")`); else if (!ehTexto(r[e].tipo)) err('regras.json', e + '.tipo', `regras.${e}.tipo deve ser texto (ex.: "energia interior")`);
  const v = p.vocabulario || {};
  if (v.termos && typeof v.termos !== 'object') err('vocabulario.json', 'termos', 'termos: objeto termo-do-piloto → { "t": termo, "g": "m"|"f" }');
  for (const [k, x] of Object.entries(v.termos || {})) if (!ehTexto(x?.t) || (x.g && !['m', 'f'].includes(x.g))) err('vocabulario.json', `termos["${k}"]`, 'cada termo precisa de "t" (texto) e, se mudar o gênero, "g"');
  if (!GEN && (!v.figurantes || AMBIENTES.some((a) => !listaDeTextos(v.figurantes[a])))) err('vocabulario.json', 'figurantes', `figurantes por ambiente (${AMBIENTES.join(', ')})`);
  if (GEN && !v.lugaresPorCena) { /* genérico: opcional */ } else if (!v.lugaresPorCena) err('vocabulario.json', 'lugaresPorCena', `lugares por tipo de cena (${TIPOS_CENA_LUGAR.join(', ')})`);
  else for (const t of TIPOS_CENA_LUGAR) { const l = v.lugaresPorCena[t]; if (!listaDeTextos(l)) err('vocabulario.json', `lugaresPorCena.${t}`, `lista de lugares para cenas de ${t}`); else for (const n of l) if (!nomesL.has(n)) err('vocabulario.json', `lugaresPorCena.${t}`, `lugar "${n}" não existe em lugares.json`); }
  if (v.nomes && (!listaDeTextos(v.nomes.silabas, 6) || !listaDeTextos(v.nomes.finais, 2))) err('vocabulario.json', 'nomes', 'nomes: { silabas: [≥6], finais: [≥2] } para gerar nomes no estilo do universo');
  (p['eventos-canonicos'] || []).forEach((e, i) => { if (!ehTexto(e.id) || !Number.isInteger(e.cap) || !ehTexto(e.descricao) || !ehTexto(e.cena)) err('eventos-canonicos.json', `[${i}]`, 'evento canônico precisa de id, cap (inteiro), cena (tipo de cena) e descricao'); });
  const cr = p.cronologia || {};
  if (cr.plano && (!Array.isArray(cr.plano) || cr.plano.some((x) => !ehTexto(x.titulo) || !Array.isArray(x.cenas)))) err('cronologia.json', 'plano', 'plano: lista de capítulos com titulo e cenas');
  return E;
}

/** Erro de pacote inválido, com a lista de problemas legível. */
export class PacoteInvalido extends Error { constructor(id, erros) { super(`pacote "${id}" inválido:\n` + erros.map((e) => `  · ${e.arquivo} › ${e.caminho}: ${e.mensagem}`).join('\n')); this.erros = erros; } }

/** Converte um pacote válido no universo que o motor usa. */
export function carregarPacote(p) {
  if (p?.manifesto?.formato === 2) p = paraFormatoDoMotor(p); // MN-C08: o formato 2 (docs/modelos-json) gera direto
  const erros = validarPacote(p); if (erros.length) throw new PacoteInvalido(p?.manifesto?.id || '?', erros);
  const m = p.manifesto, v = p.vocabulario || {};
  return {
    id: m.id, nome: m.nome, versao: m.versao, enredo: m.enredo, energia: m.energia, descricao: m.descricao || '', generoNarrativo: m.generoNarrativo || null, metasDiretor: m.metasDiretor || null, // v4.76 · P07-B-02: gênero e metas do diretor (opcionais)
    inimigoGenerico: p.poderes?.inimigoGenerico ?? [], tecnicas: p.poderes?.tecnicas ?? {}, lugares: p.lugares, elenco: p.personagens,
    figurantes: v.figurantes, lugaresPorCena: v.lugaresPorCena, termos: v.termos || {}, familia: v.familia || null, nomesGerador: v.nomes || null,
    regras: p.regras, faccoes: p.faccoes || [], entidades: p.entidades || [], eventosCanonicos: p['eventos-canonicos'] || [], plano: p.cronologia?.plano || null,
    misterio: p.cronologia?.misterio || null, origem: p,
  };
}

// ── vocabulário: termo do piloto → termo do universo, com concordância ──────────────────────────────
const DET_M2F = { o: 'a', os: 'as', um: 'uma', uns: 'umas', do: 'da', dos: 'das', no: 'na', nos: 'nas', ao: 'à', aos: 'às', pelo: 'pela', pelos: 'pelas', num: 'numa', dum: 'duma', este: 'esta', estes: 'estas', esse: 'essa', esses: 'essas', aquele: 'aquela', aqueles: 'aquelas', deste: 'desta', desse: 'dessa', daquele: 'daquela', neste: 'nesta', nesse: 'nessa', naquele: 'naquela', seu: 'sua', seus: 'suas', meu: 'minha', meus: 'minhas', teu: 'tua', nosso: 'nossa', nossos: 'nossas', todo: 'toda', todos: 'todas', outro: 'outra', outros: 'outras', algum: 'alguma', nenhum: 'nenhuma', próprio: 'própria', mesmo: 'mesma', velho: 'velha', novo: 'nova', antigo: 'antiga', primeiro: 'primeira', último: 'última', pequeno: 'pequena', único: 'única', cujo: 'cuja', qualquer: 'qualquer' };
const DET_F2M = Object.fromEntries(Object.entries(DET_M2F).map(([a, b]) => [b, a]));
const ADJ_DEPOIS = /^(inteir|tod|ric|poderos|antig|velh|nov|rival|própri|mesm|sozinh|vazi|chei|escur|fri|quiet|abandonad|amaldiçoad|assombrad|seguint|pequen|ocupad|preocupad|dividid|unid|reunid|aliad|inimig|fechad|abert)/;
const cap1 = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/**
 * Cria o adaptador de vocabulário de um universo. `adaptar(texto)` troca cada termo do piloto (do mais longo para o
 * mais curto, respeitando maiúscula inicial) pelo termo do universo; se o gênero muda, ajusta até duas palavras antes
 * (artigo, contração, possessivo, demonstrativo, "próprio", "todo") e o adjetivo logo depois.
 */
export function criarVocabulario(U) {
  const pares = [];
  for (const [k, x] of Object.entries(U?.termos || {})) pares.push({ de: k, para: x.t, g0: x.g0 || null, g: x.g || null });
  const ordem = pares.sort((a, b) => b.de.length - a.de.length);
  if (!ordem.length) return { adaptar: (t) => t, ativo: false, trocas: () => 0, termos: [] };
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`(?<![\\p{L}])(${ordem.map((x) => esc(x.de)).join('|')})(?![\\p{L}])`, 'giu');
  const porChave = new Map(ordem.map((x) => [x.de.toLowerCase(), x]));
  let n = 0;
  function adaptar(t) {
    if (!t) return t;
    const toks = []; let ult = 0;
    for (const mm of t.matchAll(re)) { toks.push(t.slice(ult, mm.index)); toks.push({ orig: mm[0], x: porChave.get(mm[0].toLowerCase()) }); ult = mm.index + mm[0].length; }
    if (!toks.length) return t; toks.push(t.slice(ult));
    for (let i = 0; i < toks.length; i++) {
      const k = toks[i]; if (typeof k === 'string') continue;
      // termo sensível a maiúscula: nomes próprios só casam com maiúscula; termos comuns casam com as duas
      if (/^\p{Lu}/u.test(k.x.de) && !/^\p{Lu}/u.test(k.orig)) { toks[i] = k.orig; continue; }
      n++; let novo = k.x.para; if (/^\p{Lu}/u.test(k.orig) && !/^\p{Lu}/u.test(k.x.de)) novo = cap1(novo);
      const muda = k.x.g && k.x.g0 && k.x.g !== k.x.g0 ? k.x.g : null;
      if (muda && typeof toks[i - 1] === 'string') { // até duas palavras antes
        const tab = muda === 'f' ? DET_M2F : DET_F2M;
        toks[i - 1] = toks[i - 1].replace(/((?:\p{L}+)\s+)?(\p{L}+)(\s+)$/u, (all, w1s, w2, sp) => {
          const tr = (w) => { const lw = w.toLowerCase(); const r = tab[lw]; return r ? (w[0] === w[0].toUpperCase() && w[0] !== w[0].toLowerCase() ? cap1(r) : r) : w; };
          let a = w1s || ''; if (a) { const w1 = a.trim(); const t1 = tr(w1); if (t1 !== w1 && tab[w2.toLowerCase()]) a = a.replace(w1, t1); }
          return a + tr(w2) + sp;
        });
      }
      if (muda && typeof toks[i + 1] === 'string') toks[i + 1] = toks[i + 1].replace(/^(\s+)(\p{L}+)/u, (all, sp, w) => (ADJ_DEPOIS.test(w.toLowerCase()) ? sp + (muda === 'f' ? (/os$/.test(w) ? feminino(w.slice(0, -1)) + 's' : /o$/.test(w) ? feminino(w) : w) : w.replace(/as$/, 'os').replace(/a$/, 'o')) : all));
      toks[i] = novo;
    }
    return toks.join('');
  }
  return { adaptar, ativo: true, trocas: () => n, termos: ordem.map((x) => x.de) };
}

/**
 * v4.72 · BUG-037: devolve uma CÓPIA de dados estruturados (objetos simples e listas) com cada texto passado pelo
 * vocabulário do universo. O estado vivo não muda (o enredo do piloto continua usando os seus termos por dentro).
 * Objetos compartilhados continuam compartilhados na cópia; Map, Set e instâncias de classe viram cópias adaptadas
 * (Map e Set) ou ficam como estão (outras classes). Identificadores em camelCase ("domInfinito") não casam com o
 * vocabulário, que exige fronteira de palavra, e por isso não mudam.
 */
export function adaptarDados(dados, adaptar) {
  if (typeof adaptar !== 'function') return dados;
  const visto = new Map();
  // listas de termos de busca vêm em minúsculas: um termo que é nome próprio do piloto ("infinito") troca pelo do universo
  const termo = (t) => { if (typeof t !== 'string' || !/^\p{Ll}+$/u.test(t)) return adaptar(t); const c = t[0].toUpperCase() + t.slice(1); const a = adaptar(c); return a !== c ? a.toLowerCase() : adaptar(t); };
  const termos = (l) => { const r = l.map(termo); visto.set(l, r); return r; };
  const ir = (v) => {
    if (typeof v === 'string') return adaptar(v);
    if (v == null || typeof v !== 'object') return v;
    if (visto.has(v)) return visto.get(v);
    if (Array.isArray(v)) { const r = new Array(v.length); visto.set(v, r); for (let i = 0; i < v.length; i++) r[i] = ir(v[i]); return r; }
    if (v instanceof Map) { const r = new Map(); visto.set(v, r); for (const [k, x] of v) r.set(ir(k), ir(x)); return r; }
    if (v instanceof Set) { const r = new Set(); visto.set(v, r); for (const x of v) r.add(ir(x)); return r; }
    const pr = Object.getPrototypeOf(v); if (pr !== Object.prototype && pr !== null) return v;
    const r = {}; visto.set(v, r);
    for (const k of Object.keys(v)) { const d = Object.getOwnPropertyDescriptor(v, k); const x = 'value' in d ? d.value : v[k];
      /* MN-Q08: chave que é nome do piloto ("Infinito", "proposta do Geto") também passa para o universo; se colidir, fica a original */
      const k2 = typeof k !== 'string' ? k : /\s|^\p{Lu}/u.test(k) ? adaptar(k) : /^\p{Ll}{3,}$/u.test(k) ? termo(k) : k; /* chave minúscula: como os termos de busca */ const kk = k2 !== k && !(k2 in r) && !Object.prototype.hasOwnProperty.call(v, k2) ? k2 : k;
      r[kk] = k === 'termos' && Array.isArray(x) && !visto.has(x) ? termos(x) : ir(x); }
    return r;
  };
  return ir(dados);
}

/** Termos do piloto que não deveriam aparecer num texto de outro universo (para medir vazamento). */
export function termosDoUniverso(U) {
  const s = new Set();
  for (const p of U.elenco || []) { s.add(p.nome); }
  for (const ts of Object.values(U.tecnicas || {})) for (const t of ts) s.add(t.nome.replace(/^(o|a|os|as|um|uma) /i, ''));
  for (const l of U.lugares || []) s.add(l.nome);
  if (U.familia) s.add(U.familia);
  for (const k of U.vazamento || []) s.add(k);
  return [...s].filter((x) => x && x.length > 2);
}
