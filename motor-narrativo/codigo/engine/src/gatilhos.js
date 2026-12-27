/**
 * Motor narrativo — CA-B01 e CA-B05: gatilhos em níveis, do abstrato ao concreto.
 *
 *  G0 primitivo (perda, ameaça, revelação…) → G1 situação arquetípica (morte do mentor) → G2 gênero ou tropo (o mestre se
 *  sacrifica, no shōnen) → G3 sistema de um universo (regra do sistema de poder) → G4 canônico (o acontecimento da obra)
 *  → G5 instância (o gatilho concreto numa obra gerada: quem, onde, quando).
 *
 * Um gatilho pode ter vários pais, sempre de nível menor; nenhum ciclo; todo gatilho de G1 a G4 chega a um G0. Os campos
 * de reação (avaliações, fontes, desejos, conflitos, desfechos, consequências) vêm dos G0 e são herdados para baixo; cada
 * nível acrescenta os seus (objetivos, gêneros, universo). G0 a G2 vêm embutidos (dados/gatilhos-*.js, gerados de
 * canone/gatilhos/); G3 e G4 entram com a franquia (`criarCatalogoGatilhos({ extras })`), com id "franquia:nome".
 *
 * Operações: generalizar (subir), concretizar (descer pelo que o universo tem), transpor (levar um gatilho de uma franquia
 * para outra subindo até onde ainda faz sentido e descendo no destino) e sugerir (o que um universo oferece a partir de
 * um primitivo ou de um tropo). Módulo sem estado: o catálogo é um objeto criado a cada chamada.
 */
import { GATILHOS_G0, GATILHOS_G1 } from './dados/gatilhos-g0g1.js';
import { GATILHOS_G2 } from './dados/gatilhos-g2.js';
import { DIMENSOES } from './causal.js';
import { FONTES } from './fontes.js';
import { DESEJOS } from './motivos.js';
import { DESFECHOS } from './cadeia-narrativa.js';

export const NIVEIS_GATILHO = Object.freeze([
  { nivel: 0, nome: 'primitivo', descricao: 'o tipo de mudança que mexe com qualquer ser que quer alguma coisa' },
  { nivel: 1, nome: 'situação arquetípica', descricao: 'uma situação humana que existe em qualquer história' },
  { nivel: 2, nome: 'gênero ou tropo', descricao: 'como um gênero costuma apresentar a situação' },
  { nivel: 3, nome: 'sistema do universo', descricao: 'a situação nos termos das regras de um mundo' },
  { nivel: 4, nome: 'canônico', descricao: 'o acontecimento específico da obra' },
  { nivel: 5, nome: 'instância', descricao: 'o gatilho concreto dentro da obra gerada' },
]);
const CAMPOS_G0 = ['avaliacoes', 'fontes', 'desejos', 'objetivos', 'conflitos', 'desfechos', 'consequencias'];
const HERDADOS = ['avaliacoes', 'fontes', 'desejos', 'conflitos', 'desfechos', 'consequencias'];
const uniq = (a) => [...new Set(a)];

/** Listas embutidas (G0, G1, G2) com o nível em cada gatilho. */
export function catalogoPadrao() {
  return [GATILHOS_G0, GATILHOS_G1, GATILHOS_G2].flatMap((L) => L.gatilhos.map((g) => ({ ...g, nivel: L.nivel })));
}

/** Confere a forma do catálogo. Devolve { ok, erros }. */
export function validarCatalogoGatilhos(lista) {
  const erros = []; const por = new Map();
  for (const g of lista) { if (!g?.id) { erros.push('gatilho sem id'); continue; } if (por.has(g.id)) erros.push(`id repetido: ${g.id}`); por.set(g.id, g); }
  for (const g of por.values()) {
    if (!Number.isInteger(g.nivel) || g.nivel < 0 || g.nivel > 4) erros.push(`${g.id}: nível fora de 0 a 4 (o 5 é instância na obra)`);
    if (!(typeof g.nome === 'string' && g.nome) || !(typeof g.def === 'string' && g.def)) erros.push(`${g.id}: sem nome ou definição`);
    if (g.nivel === 0) {
      for (const c of CAMPOS_G0) if (!(Array.isArray(g[c]) ? g[c].length : g[c] && typeof g[c] === 'object')) erros.push(`${g.id}: primitivo sem ${c}`);
      for (const f of g.fontes || []) if (!FONTES[f]) erros.push(`${g.id}: fonte motivacional desconhecida ${f}`);
      for (const d of g.desejos || []) if (!DESEJOS[d]) erros.push(`${g.id}: desejo desconhecido ${d}`);
      for (const k of Object.keys(g.desfechos || {})) if (!DESFECHOS.includes(k)) erros.push(`${g.id}: desfecho desconhecido ${k}`);
      for (const c of g.consequencias || []) { if (!DIMENSOES.includes(c.dimensao)) erros.push(`${g.id}: consequência com dimensão desconhecida ${c.dimensao}`); if (c.gatilho && por.get(c.gatilho)?.nivel !== 0) erros.push(`${g.id}: consequência aponta para ${c.gatilho}, que não é primitivo`); }
      if ((g.pais || []).length) erros.push(`${g.id}: primitivo não tem pai`);
    } else {
      if (!(g.pais || []).length) erros.push(`${g.id}: nível ${g.nivel} sem pai`);
      for (const p of g.pais || []) { const pg = por.get(p); if (!pg) erros.push(`${g.id}: pai inexistente ${p}`); else if (!(pg.nivel < g.nivel)) erros.push(`${g.id}: pai ${p} não está num nível acima (G${pg.nivel} → G${g.nivel})`); }
      if (g.nivel === 2 && !(g.generos || []).length) erros.push(`${g.id}: tropo sem gênero`);
      if (g.nivel === 2 && !(g.pais || []).some((p) => por.get(p)?.nivel === 1)) erros.push(`${g.id}: tropo precisa de ao menos um pai G1`);
      if (g.nivel >= 3 && !g.universo) erros.push(`${g.id}: G${g.nivel} sem universo`);
      if (g.nivel >= 3 && g.universo && !g.id.startsWith(g.universo + ':')) erros.push(`${g.id}: id de G${g.nivel} precisa começar por "${g.universo}:"`);
    }
  }
  /* sem ciclos e todo gatilho chega a um primitivo */
  const estado = new Map(); const chega = new Map();
  const visitar = (id, pilha) => {
    if (estado.get(id) === 1) { erros.push(`ciclo: ${[...pilha, id].join(' → ')}`); return false; }
    if (estado.get(id) === 2) return chega.get(id);
    estado.set(id, 1); const g = por.get(id); let ok = g?.nivel === 0;
    for (const p of g?.pais || []) if (por.has(p) && visitar(p, [...pilha, id])) ok = true;
    estado.set(id, 2); chega.set(id, ok); return ok;
  };
  for (const id of por.keys()) if (!visitar(id, []) && por.get(id)?.nivel > 0) erros.push(`${id}: não chega a nenhum primitivo`);
  return { ok: erros.length === 0, erros: uniq(erros) };
}

/**
 * Catálogo com consultas. `extras`: gatilhos G3/G4 de franquias ({ id: 'franquia:nome', nivel, universo, pais, def, ... }).
 * Lança erro se o catálogo resultante for inválido.
 */
export function criarCatalogoGatilhos({ base = catalogoPadrao(), extras = [] } = {}) {
  const lista = [...base, ...extras]; const v = validarCatalogoGatilhos(lista); if (!v.ok) throw new Error('catálogo de gatilhos inválido: ' + v.erros.slice(0, 5).join('; '));
  const por = new Map(lista.map((g) => [g.id, g])); const filhos = new Map();
  for (const g of lista) for (const p of g.pais || []) (filhos.get(p) || filhos.set(p, []).get(p)).push(g.id);
  const obter = (id) => { const g = por.get(id); if (!g) throw new Error(`gatilho desconhecido: ${id}`); return g; };
  /** Todos os ancestrais, do mais próximo ao mais distante, sem repetição. */
  const ancestrais = (id) => { const out = []; const fila = [...(obter(id).pais || [])]; while (fila.length) { const p = fila.shift(); if (out.includes(p)) continue; out.push(p); fila.push(...(por.get(p)?.pais || [])); } return out; };
  const descendentes = (id) => { const out = []; const fila = [...(filhos.get(id) || [])]; while (fila.length) { const f = fila.shift(); if (out.includes(f)) continue; out.push(f); fila.push(...(filhos.get(f) || [])); } return out; };
  const primitivos = (id) => (obter(id).nivel === 0 ? [id] : ancestrais(id).filter((a) => por.get(a).nivel === 0));
  /** O gatilho com os campos herdados dos ancestrais (os próprios têm prioridade; listas somam sem repetir). */
  function herdar(id) {
    const g = obter(id); const cadeia = [g, ...ancestrais(id).map((a) => por.get(a))]; const r = { ...g, primitivos: primitivos(id) };
    for (const c of HERDADOS) {
      if (c === 'desfechos') { r.desfechos = Object.assign({}, ...cadeia.slice().reverse().map((x) => x.desfechos || {})); continue; }
      const vals = cadeia.flatMap((x) => x[c] || []); r[c] = c === 'consequencias' ? vals.filter((x, i) => vals.findIndex((y) => y.texto === x.texto) === i) : uniq(vals);
    }
    r.objetivos = uniq(cadeia.flatMap((x) => x.objetivos || [])); return r;
  }
  /** Sobe até o nível pedido. Devolve os ancestrais nesse nível. */
  const generalizar = (id, nivel = null) => { const an = ancestrais(id); const alvo = nivel ?? Math.max(...an.map((a) => por.get(a).nivel), 0); return an.filter((a) => por.get(a).nivel === alvo); }; /* padrão: o nível imediatamente mais abstrato que existe acima dele */
  /** Compatível com o universo: G3/G4 só do próprio universo; G2 se algum gênero bate; requer ⊆ tags do universo. */
  const compativel = (g, u0) => {
    if (!u0) return true; const u = typeof u0 === 'string' ? { id: u0 } : u0; /* aceita o id da franquia ou o objeto { id, generos, tags } */
    if (g.nivel >= 3) return g.universo === u.id;
    if (g.nivel === 2 && u.generos?.length && !g.generos.some((x) => u.generos.includes(x))) return false;
    return (g.requer || []).every((t) => (u.tags || []).includes(t));
  };
  /** Desce de um gatilho até o nível pedido, só pelo que o universo tem. Ordem: mais concreto primeiro. */
  function concretizar(id, universo, { ate = 4 } = {}) {
    return descendentes(id).map((d) => por.get(d)).filter((g) => g.nivel <= ate && compativel(g, universo)).sort((a, b) => b.nivel - a.nivel || a.id.localeCompare(b.id)).map((g) => g.id);
  }
  /**
   * Leva um gatilho (de qualquer nível) para outro universo: sobe pelos ancestrais, do mais próximo, até achar um que tenha
   * descendentes compatíveis no destino, e desce. Devolve { via, nivelVia, candidatos (mais concretos primeiro) }.
   */
  function transpor(id, destino) {
    const orig = obter(id); if (compativel(orig, destino) && orig.nivel < 3) return { via: id, nivelVia: orig.nivel, candidatos: [id, ...concretizar(id, destino)] };
    const sobe = ancestrais(id).map((a) => por.get(a)).sort((a, b) => b.nivel - a.nivel);
    for (const a of sobe) { if (!compativel(a, destino)) continue; const c = concretizar(a.id, destino).filter((x) => x !== id); if (c.length) return { via: a.id, nivelVia: a.nivel, candidatos: c }; }
    const g0 = primitivos(id)[0]; return { via: g0, nivelVia: 0, candidatos: concretizar(g0, destino) };
  }
  /** O que o universo oferece a partir de um gatilho abstrato, agrupado por nível (do mais concreto ao mais geral). */
  function sugerir({ universo, a = null, limite = 12 } = {}) {
    const raiz = a ? [a] : lista.filter((g) => g.nivel === 0).map((g) => g.id);
    const ids = uniq(raiz.flatMap((r) => concretizar(r, universo))); const porNivel = {};
    for (const i of ids) (porNivel[por.get(i).nivel] ||= []).push(i);
    return Object.fromEntries(Object.entries(porNivel).sort((x, y) => y[0] - x[0]).map(([n, l]) => [n, l.slice(0, limite)]));
  }
  /** Gatilho G5 (instância na obra) a partir de um gatilho do catálogo. Não entra no catálogo: vai para o diário da obra. */
  function instanciar(id, { quem = [], onde = null, quando = null, causa = null, texto = null } = {}) {
    const g = herdar(id); return { nivel: 5, de: id, primitivos: g.primitivos, quem, onde, quando, causa, texto: texto || g.def };
  }
  const contagem = () => lista.reduce((a, g) => ((a['G' + g.nivel] = (a['G' + g.nivel] || 0) + 1), a), {});
  return { obter, herdar, ancestrais, descendentes, primitivos, generalizar, concretizar, transpor, sugerir, instanciar, contagem, lista: () => lista.slice() };
}
