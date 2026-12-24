/**
 * Motor narrativo — v5.30 · P13-B-01: composição declarativa de universo + gênero + premissa + sistema (+ estilo).
 *
 * Quatro pastas na raiz do projeto guardam camadas em JSON, independentes do universo:
 * - generos/: o gênero narrativo, que dá as metas de dimensão do diretor;
 * - premissas/: o que o protagonista e o antagonista querem, e o tema;
 * - sistemas/: as regras de poder e de energia, que substituem os eixos correspondentes do universo;
 * - estilos/: o narrador e a distância narrativa.
 *
 * `comporUniverso` junta um pacote de universo com as camadas pedidas e devolve um pacote novo (validado por
 * validarPacote) mais as opções da obra. Também registra a origem de cada campo mudado. Nada muda no pacote original.
 */
import { validarPacote, EIXOS_REGRAS } from './pacotes.js';
import { METAS_GENERO } from './dimensoes.js';

export const TIPOS_CAMADA = Object.freeze(['generos', 'premissas', 'sistemas', 'estilos']);
const CAMPOS = {
  generos: { obrigatorios: ['id', 'nome', 'generoNarrativo'], opcionais: ['descricao'] },
  premissas: { obrigatorios: ['id', 'nome', 'metaDoProtagonista'], opcionais: ['descricao', 'metaDoAntagonista', 'tema'] },
  sistemas: { obrigatorios: ['id', 'nome', 'regras'], opcionais: ['descricao'] },
  estilos: { obrigatorios: ['id', 'nome'], opcionais: ['descricao', 'narrador', 'distanciaNarrativa'] },
};

/** Confere uma camada. → lista de erros (vazia = válida) */
export function validarCamada(tipo, c) {
  const C = CAMPOS[tipo]; if (!C) return [`tipo de camada desconhecido: ${tipo} (conhecidos: ${TIPOS_CAMADA.join(', ')})`];
  if (!c || typeof c !== 'object') return ['camada não é um objeto'];
  const erros = [];
  for (const k of C.obrigatorios) if (c[k] == null || c[k] === '') erros.push(`${k}: obrigatório`);
  for (const k of Object.keys(c)) if (!C.obrigatorios.includes(k) && !C.opcionais.includes(k)) erros.push(`${k}: campo desconhecido em ${tipo}`);
  if (c.id != null && !/^[a-z0-9-]+$/.test(c.id)) erros.push('id: só letras minúsculas, números e hífen');
  if (tipo === 'generos' && c.generoNarrativo && !METAS_GENERO[c.generoNarrativo]) erros.push(`generoNarrativo: desconhecido (${c.generoNarrativo}; conhecidos: ${Object.keys(METAS_GENERO).join(', ')})`);
  if (tipo === 'sistemas' && c.regras) for (const [k, v] of Object.entries(c.regras)) { if (!EIXOS_REGRAS.includes(k)) erros.push(`regras.${k}: eixo desconhecido`); else if (!v?.tipo || !Array.isArray(v.tags)) erros.push(`regras.${k}: precisa de tipo e tags`); }
  if (tipo === 'estilos') { if (c.narrador != null && !['onisciente', 'limitado'].includes(c.narrador)) erros.push('narrador: onisciente ou limitado'); if (c.distanciaNarrativa != null && !(c.distanciaNarrativa >= 0 && c.distanciaNarrativa <= 1)) erros.push('distanciaNarrativa: de 0 a 1'); }
  return erros;
}

/**
 * comporUniverso({ pacote, genero, premissa, sistema, estilo }, camadas) → { pacote, opcoes, origem, erros }
 * genero/premissa/sistema/estilo: ids das camadas (ou objetos). Com erros, `pacote` e `opcoes` vêm nulos.
 */
export function comporUniverso({ pacote, genero = null, premissa = null, sistema = null, estilo = null } = {}, camadas = {}) {
  const erros = []; const origem = {};
  if (!pacote?.manifesto) return { pacote: null, opcoes: null, origem, erros: ['pacote de universo ausente'] };
  const pegar = (tipo, x) => { if (x == null) return null; const c = typeof x === 'string' ? camadas[tipo]?.[x] : x; if (!c) { erros.push(`${tipo}: não existe "${x}" (disponíveis: ${Object.keys(camadas[tipo] || {}).join(', ') || 'nenhum'})`); return null; } const e = validarCamada(tipo, c); if (e.length) erros.push(...e.map((m) => `${tipo}/${c.id}: ${m}`)); return c; };
  const G = pegar('generos', genero), Pm = pegar('premissas', premissa), S = pegar('sistemas', sistema), E = pegar('estilos', estilo);
  if (erros.length) return { pacote: null, opcoes: null, origem, erros };
  const p = JSON.parse(JSON.stringify(pacote)); const opcoes = {};
  const id = [p.manifesto.id, G?.id, Pm?.id, S?.id, E?.id].filter(Boolean).join('+');
  p.manifesto = { ...p.manifesto, id: id.replace(/\+/g, '-').slice(0, 40).replace(/-+$/, ''), nome: `${p.manifesto.nome}${G ? ` · ${G.nome}` : ''}${Pm ? ` · ${Pm.nome}` : ''}${S ? ` · ${S.nome}` : ''}`, composicao: { universo: pacote.manifesto.id, genero: G?.id ?? null, premissa: Pm?.id ?? null, sistema: S?.id ?? null, estilo: E?.id ?? null } };
  if (G) { p.manifesto.generoNarrativo = G.generoNarrativo; opcoes.generoNarrativo = G.generoNarrativo; origem.generoNarrativo = `generos/${G.id}`; }
  if (Pm) {
    const pers = p.personagens || []; const prot = pers.find((x) => x.papel === 'protagonista') || pers.find((x) => x.id === 'G'); const ant = pers.find((x) => x.papel === 'antagonista');
    if (!prot) erros.push(`premissas/${Pm.id}: o universo não tem protagonista para receber a meta`);
    else { prot.metas = [Pm.metaDoProtagonista, ...(prot.metas || [])]; origem[`personagens.${prot.id}.metas[0]`] = `premissas/${Pm.id}`; }
    if (Pm.metaDoAntagonista && ant) { ant.metas = [Pm.metaDoAntagonista, ...(ant.metas || [])]; origem[`personagens.${ant.id}.metas[0]`] = `premissas/${Pm.id}`; }
    p.manifesto.premissa = Pm.descricao || Pm.nome;
  }
  if (S) { p.regras = { ...(p.regras || {}) }; for (const [k, v] of Object.entries(S.regras)) { p.regras[k] = { ...v }; origem[`regras.${k}`] = `sistemas/${S.id}`; } }
  if (E) { for (const k of ['narrador', 'distanciaNarrativa']) if (E[k] != null) { opcoes[k] = E[k]; origem[k] = `estilos/${E.id}`; } }
  if (erros.length) return { pacote: null, opcoes: null, origem, erros };
  const ev = validarPacote(p); if (ev.length) return { pacote: null, opcoes: null, origem, erros: ev.map((e) => `${e.arquivo} › ${e.caminho}: ${e.mensagem}`) };
  return { pacote: p, opcoes: { ...opcoes, pacote: p }, origem, erros: [] };
}

/**
 * v5.33 · P13-C-01: importa uma premissa escrita em JSON (texto ou objeto). Nunca lança: JSON inválido, campo
 * desconhecido ou obrigatório ausente voltam como erros, cada um apontando o campo. → { ok, premissa, erros }
 */
export function importarPremissa(texto) {
  let c; try { c = typeof texto === 'string' ? JSON.parse(texto) : texto; } catch (e) { return { ok: false, premissa: null, erros: [`JSON inválido: ${e.message}`] }; }
  const erros = validarCamada('premissas', c);
  for (const k of ['nome', 'descricao', 'metaDoProtagonista', 'metaDoAntagonista', 'tema']) if (c?.[k] != null && typeof c[k] !== 'string') erros.push(`${k}: deve ser texto`);
  return { ok: !erros.length, premissa: erros.length ? null : c, erros };
}
