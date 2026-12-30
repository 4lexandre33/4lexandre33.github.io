/**
 * Motor procedural — programa EN: entidades narrativas além de personagens e lugares.
 *
 *   EN-A02 tipos        13 tipos, cada um com a letra da variável nos blocos, a regra de presença e as situações possíveis
 *   EN-B01 registro     entidades da ficha (tipo, nome, gênero, plural, lugar, dono, líder, descrição), validadas
 *   EN-B02 texto        "tipo: nome @ lugar (dono)", uma por linha, com sinônimos dos tipos
 *   EN-B03 estado       lugar, dono, situação, membros, quem conhece; efeitos e condições próprios
 *   EN-B04 presença     pelo lugar, pelo dono, pelo líder ou em toda parte
 *   EN-C01 classificador dos termos do glossário do cânone em tipos de entidade
 * Personagens continuam em E.pessoas (motor de blocos) e lugares em E.lugares; aqui ficam os outros onze tipos.
 * Tudo é puro: as funções devolvem cópias.
 */
import { generoDoNome } from '../blocos/estado.js';
import { CATALOGO_ENTIDADES } from './catalogo-entidades.js';

export const TIPOS_ENTIDADE = Object.freeze({
  personagem: { letra: null, nome: 'personagem', presenca: 'lugar', situacoes: ['vivo', 'ferido', 'morto'] },
  lugar: { letra: 'L', nome: 'lugar', presenca: 'mapa', situacoes: [] },
  objeto: { letra: 'X', nome: 'objeto', presenca: 'dono-ou-lugar', situacoes: ['inteiro', 'quebrado', 'perdido'] },
  veiculo: { letra: 'V', nome: 'veículo', presenca: 'dono-ou-lugar', situacoes: ['inteiro', 'avariado', 'afundado'] },
  criatura: { letra: 'K', nome: 'criatura', presenca: 'dono-ou-lugar', situacoes: ['selvagem', 'hostil', 'domada', 'longe', 'morta'] },
  especie: { letra: 'Q', nome: 'espécie', presenca: 'toda-parte', situacoes: [] },
  grupo: { letra: 'G', nome: 'grupo', presenca: 'lider-ou-lugar', situacoes: ['unido', 'dividido', 'desfeito'] },
  organizacao: { letra: 'R', nome: 'organização', presenca: 'toda-parte', situacoes: ['ativa', 'enfraquecida'] },
  entidade: { letra: 'N', nome: 'entidade sobrenatural', presenca: 'lugar-ou-toda-parte', situacoes: ['adormecida', 'manifesta', 'selada'] },
  tecnica: { letra: 'T', nome: 'técnica ou poder', presenca: 'dono', situacoes: ['desconhecida', 'conhecida', 'dominada', 'anulada'] },
  evento: { letra: 'E', nome: 'evento', presenca: 'lugar-ou-toda-parte', situacoes: ['anunciado', 'acontecendo', 'passado'] },
  titulo: { letra: 'Y', nome: 'título ou cargo', presenca: 'toda-parte', situacoes: ['vago', 'ocupado'] },
  recurso: { letra: 'M', nome: 'recurso', presenca: 'toda-parte', situacoes: [] },
});
/** Letra da variável → tipo (X objeto, V veículo, K criatura, Q espécie, G grupo, R organização, N entidade, T técnica, E evento, Y título, M recurso). */
export const LETRAS_ENTIDADE = Object.freeze(Object.fromEntries(Object.entries(TIPOS_ENTIDADE).filter(([t, x]) => x.letra && t !== 'lugar').map(([t, x]) => [x.letra, t])));
const SITUACAO_INICIAL = { objeto: 'inteiro', veiculo: 'inteiro', criatura: 'selvagem', grupo: 'unido', organizacao: 'ativa', entidade: 'adormecida', tecnica: 'conhecida', evento: 'anunciado', titulo: 'vago' };
/** Sinônimos aceitos ao ler o tipo (sem acento, minúsculo). */
const SINONIMOS = {
  objeto: ['objeto', 'item', 'artefato', 'arma', 'coisa', 'tesouro', 'reliquia'], veiculo: ['veiculo', 'navio', 'barco', 'nave', 'carro', 'trem', 'montaria'],
  criatura: ['criatura', 'monstro', 'animal', 'fera', 'besta', 'bicho'], especie: ['especie', 'raca', 'povo'],
  grupo: ['grupo', 'tripulacao', 'bando', 'time', 'equipe', 'familia', 'cla', 'gangue', 'trupe'], organizacao: ['organizacao', 'instituicao', 'ordem', 'governo', 'empresa', 'escola', 'academia', 'guilda', 'faccao', 'exercito'],
  entidade: ['entidade', 'deus', 'deusa', 'espirito', 'demonio', 'maldicao', 'divindade', 'fantasma', 'ser'], tecnica: ['tecnica', 'poder', 'habilidade', 'magia', 'golpe', 'feitico', 'estilo'],
  evento: ['evento', 'festival', 'cerimonia', 'torneio', 'festa', 'guerra'], titulo: ['titulo', 'cargo', 'posto', 'patente'], recurso: ['recurso', 'moeda', 'dinheiro', 'comida', 'suprimento', 'suprimentos'],
  lugar: ['lugar', 'local'], personagem: ['personagem', 'pessoa'],
};
const semAcento = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
export function tipoDe(t) { const s = semAcento(t); for (const [tipo, l] of Object.entries(SINONIMOS)) if (l.includes(s)) return tipo; return null; }
const slug = (s) => semAcento(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'entidade';
const PLURAIS = /^(piratas|sete|quatro|tres|cinco|nobres|irmaos|irmas|guardioes|cavaleiros|senhores|filhos|os|as)\b/i;
const SINGULAR_EM_S = /^(deus|pais|mes|lapis|onibus|virus|atlas|cais|tenis|gas|res|marques|portugues|ingles|frances|japones|chines|pires|simples|oasis|caos|cosmos|eros|olimpus|ares|zeus)$/;
const pluralDe = (nome) => { const w = semAcento(nome).split(/\s+/)[0]; return PLURAIS.test(w) || (w.length > 3 && /(os|as|es|ns)$/.test(w) && !SINGULAR_EM_S.test(w)); };
const generoDe = (nome, tipo) => {
  const w = semAcento(nome).split(/\s+/)[0];
  if (/^(ordem|guarda|marinha|escola|academia|familia|liga|igreja|sociedade|organizacao|tripulacao|espada|pedra|fruta|arca|chave|coroa|tecnica|mascara|joia|carta|festa|guerra|cerimonia|recompensa|maldicao|besta|fera|raca)$/.test(w)) return 'f';
  if (/^(navio|barco|anel|livro|mapa|diario|exercito|governo|conselho|bando|cla|grupo|time|festival|torneio|titulo|cargo|dragao|espirito|deus|demonio)$/.test(w)) return 'm';
  if (/(ã|ão|ção|dade|gem)$/.test(w)) return /ão$/.test(w) && !/ção$/.test(w) ? 'm' : 'f';
  return tipo === 'organizacao' && /a$/.test(w) ? 'f' : generoDoNome(nome);
};

/** EN-B01: valida e normaliza a lista de entidades da ficha. Devolve { entidades, erros }. */
export function registrarEntidades(lista = [], { pessoas = [], lugares = [] } = {}) {
  const erros = []; const out = []; const ids = new Set(); const nomesP = new Set(pessoas.map((p) => String(p).trim()));
  (lista || []).forEach((e0, i) => {
    const onde = `entidade ${i + 1}`; if (!e0 || typeof e0 !== 'object') { erros.push(`${onde}: formato inválido`); return; }
    const tipo = TIPOS_ENTIDADE[e0.tipo] ? e0.tipo : tipoDe(e0.tipo); const nome = String(e0.nome || '').trim();
    if (!nome) { erros.push(`${onde}: sem nome`); return; }
    if (!tipo) { erros.push(`${onde} (${nome}): tipo desconhecido "${e0.tipo}"`); return; }
    if (tipo === 'personagem' || tipo === 'lugar') { erros.push(`${onde} (${nome}): ${tipo} entra em personagens ou lugares da ficha`); return; }
    if (e0.dono && !nomesP.has(String(e0.dono).trim())) { erros.push(`${onde} (${nome}): o dono "${e0.dono}" não é personagem da ficha`); return; }
    if (e0.lider && !nomesP.has(String(e0.lider).trim())) { erros.push(`${onde} (${nome}): o líder "${e0.lider}" não é personagem da ficha`); return; }
    if (e0.lugar && lugares.length && !lugares.includes(String(e0.lugar).trim())) { erros.push(`${onde} (${nome}): o lugar "${e0.lugar}" não está na ficha`); return; }
    let id = `${tipo}:${slug(nome)}`; while (ids.has(id)) id += '-' + i; ids.add(id);
    out.push(Object.freeze({
      id, tipo, nome, genero: e0.genero === 'f' || e0.genero === 'm' ? e0.genero : generoDe(nome, tipo), plural: e0.plural ?? pluralDe(nome),
      lugar: e0.lugar ? String(e0.lugar).trim() : null, dono: e0.dono ? String(e0.dono).trim() : null, lider: e0.lider ? String(e0.lider).trim() : null,
      membros: Object.freeze([...(e0.membros || []), ...(e0.lider ? [String(e0.lider).trim()] : [])].filter((x, j, a) => a.indexOf(x) === j)),
      situacao: TIPOS_ENTIDADE[tipo].situacoes.includes(e0.situacao) ? e0.situacao : (tipo === 'criatura' && e0.dono ? 'domada' : SITUACAO_INICIAL[tipo] || null),
      quantidade: tipo === 'recurso' ? Math.max(0, Number(e0.quantidade ?? 1) || 0) : null, descricao: e0.descricao ? String(e0.descricao) : null,
      distante: !!e0.distante, origem: e0.origem || 'ficha', conhecida: !!e0.conhecida, procura: Object.freeze([]), pacto: null,
    }));
  });
  return { entidades: out, erros };
}

/** EN-B02: lê entidades em texto, uma por linha: "tipo: nome @ lugar (dono) [líder: nome] [situação]". Linhas vazias e com # são ignoradas. */
export function lerEntidadesTexto(texto) {
  const entidades = []; const erros = [];
  String(texto || '').split(/\r?\n/).forEach((l0, i) => {
    const l = l0.trim(); if (!l || l.startsWith('#')) return;
    const m = /^([^:]+):\s*(.+)$/.exec(l); if (!m) { erros.push(`linha ${i + 1}: falta "tipo: nome" (${l})`); return; }
    const tipo = tipoDe(m[1]); if (!tipo) { erros.push(`linha ${i + 1}: tipo desconhecido "${m[1].trim()}"`); return; }
    let resto = m[2]; const e = { tipo };
    resto = resto.replace(/\[\s*l[ií]der\s*:\s*([^\]]+)\]/i, (_, x) => { e.lider = x.trim(); return ''; });
    resto = resto.replace(/\[\s*([^\]:]+?)\s*\]/, (_, x) => { e.situacao = semAcento(x); return ''; });
    resto = resto.replace(/\(([^)]+)\)/, (_, x) => { e.dono = x.trim(); return ''; });
    resto = resto.replace(/@\s*([^@()[\]]+)$/, (_, x) => { e.lugar = x.trim(); return ''; });
    e.nome = resto.trim(); if (!e.nome) { erros.push(`linha ${i + 1}: sem nome`); return; }
    entidades.push(e);
  });
  return { entidades, erros };
}

/** Contexto de variável de uma entidade (para a linguagem dos blocos). */
export const ctxEntidade = (e) => ({ tipo: e.tipo, nome: e.nome, genero: e.genero === 'f' ? 'f' : 'm', plural: !!e.plural });

/**
 * EN-B04: a entidade está na cena? ctx: { lugar (nome do lugar atual), cadeia (nomes do lugar e das regiões que o contêm),
 * presentes (nomes de quem está na cena), foco (nome do protagonista) }.
 */
export function entidadePresente(e, ctx) {
  if (!e || e.distante) return false;
  if (['morta', 'longe', 'afundado', 'desfeito'].includes(e.situacao)) return false;
  const pres = new Set(ctx.presentes || []); const naCena = (l) => !l || (ctx.cadeia || [ctx.lugar]).includes(l);
  if (e.situacao === 'perdido') return !!e.lugar && naCena(e.lugar);
  if (e.dono) return pres.has(e.dono);
  switch (TIPOS_ENTIDADE[e.tipo]?.presenca) {
    case 'toda-parte': return true;
    case 'lider-ou-lugar': return e.membros.includes(ctx.foco) || (e.lider ? pres.has(e.lider) : naCena(e.lugar));
    case 'dono': return true; /* técnica sem dono: pode ser aprendida em qualquer lugar */
    default: return naCena(e.lugar);
  }
}

/** EN-B03: condições de entidade. vinc: letra → id (entidade) ou id de pessoa; nomeDe(idPessoa) → nome. */
export function condicaoEntidade(c, ENT, vinc, nomeDe) {
  const [k] = Object.keys(c); const v = c[k]; const ent = (l) => ENT[vinc[l]]; const pes = (l) => nomeDe(vinc[l]);
  switch (k) {
    case 'dono': return !!ent(v[0]) && ent(v[0]).dono === pes(v[1]);
    case 'naoDono': return !!ent(v[0]) && ent(v[0]).dono !== pes(v[1]);
    case 'semDono': return !!ent(v) && !ent(v).dono;
    case 'situacao': return !!ent(v[0]) && v[1].includes(ent(v[0]).situacao);
    case 'naoSituacao': return !!ent(v[0]) && !v[1].includes(ent(v[0]).situacao);
    case 'membro': return !!ent(v[1]) && ent(v[1]).membros.includes(pes(v[0]));
    case 'naoMembro': return !!ent(v[1]) && !ent(v[1]).membros.includes(pes(v[0]));
    case 'conhecida': return !!ent(v)?.conhecida;
    case 'desconhecida': return !!ent(v) && !ent(v).conhecida;
    case 'quantidade': return !!ent(v[0]) && (v[1] === '>=' ? ent(v[0]).quantidade >= v[2] : ent(v[0]).quantidade <= v[2]);
    case 'pacto': return !!ent(v[1]) && ent(v[1]).pacto === pes(v[0]);
    case 'semPacto': return !!ent(v) && !ent(v).pacto;
    case 'procura': return !!ent(v[0]) && ent(v[0]).procura.includes(pes(v[1]));
    case 'naoProcura': return !!ent(v[0]) && !ent(v[0]).procura.includes(pes(v[1]));
    default: throw new Error(`condição de entidade desconhecida: ${k}`);
  }
}
export const condicoesEntidadeValem = (cs, ENT, vinc, nomeDe) => (cs || []).every((c) => condicaoEntidade(c, ENT, vinc, nomeDe));

/** EN-B03: efeitos de entidade. Devolve { entidades, mudancas } sem tocar nas recebidas. ctx: { lugar (nome atual) }. */
export function aplicarEfeitosEntidade(ENT, efeitos, vinc, nomeDe, ctx = {}) {
  const N = { ...ENT }; const mud = []; const ent = (l) => N[vinc[l]]; const pes = (l) => nomeDe(vinc[l]);
  const mudar = (l, campos, frase) => { const e = ent(l); if (!e) return; N[e.id] = Object.freeze({ ...e, ...campos }); mud.push(frase(e)); };
  for (const ef of efeitos || []) {
    const [k] = Object.keys(ef); const v = ef[k];
    switch (k) {
      case 'conhecer': mudar(v, { conhecida: true }, (e) => `${e.nome} entra na história`); break;
      case 'obter': mudar(v[1], { dono: pes(v[0]), situacao: ent(v[1])?.situacao === 'perdido' ? SITUACAO_INICIAL[ent(v[1]).tipo] : ent(v[1])?.situacao, conhecida: true }, (e) => `${e.nome} fica com ${pes(v[0])}`); break;
      case 'dar': case 'roubar': mudar(v[1], { dono: pes(v[0]) }, (e) => `${e.nome} passa para ${pes(v[0])}`); break;
      case 'perder': mudar(v, { dono: null, situacao: 'perdido', lugar: ctx.lugar || null }, (e) => `${e.nome} se perde`); break;
      case 'quebrar': mudar(v, { situacao: ent(v)?.tipo === 'veiculo' ? 'avariado' : 'quebrado' }, (e) => `${e.nome} ${e.tipo === 'veiculo' ? 'fica avariad' + (e.genero === 'f' ? 'a' : 'o') : 'se quebra'}`); break;
      case 'reparar': mudar(v, { situacao: 'inteiro' }, (e) => `${e.nome} volta a funcionar`); break;
      case 'afundar': mudar(v, { situacao: 'afundado', dono: null }, (e) => `${e.nome} afunda`); break;
      case 'embarcar': mudar(v[1], { dono: pes(v[0]), conhecida: true }, (e) => `${pes(v[0])} está a bordo ${e.genero === 'f' ? 'da' : 'do'} ${e.nome}`); break;
      case 'domar': mudar(v[1], { dono: pes(v[0]), situacao: 'domada' }, (e) => `${e.nome} passa a seguir ${pes(v[0])}`); break;
      case 'enfurecer': mudar(v, { situacao: 'hostil' }, (e) => `${e.nome} fica hostil`); break;
      case 'afastar': mudar(v, { situacao: 'longe', dono: null }, (e) => `${e.nome} vai embora`); break;
      case 'afiliar': mudar(v[1], { membros: Object.freeze([...new Set([...ent(v[1]).membros, pes(v[0])])]) }, (e) => `${pes(v[0])} entra ${e.genero === 'f' ? 'na' : 'no'} ${e.nome}`); break;
      case 'sair': mudar(v[1], { membros: Object.freeze(ent(v[1]).membros.filter((x) => x !== pes(v[0]))) }, (e) => `${pes(v[0])} deixa ${e.nome}`); break;
      case 'dividir': mudar(v, { situacao: 'dividido' }, (e) => `${e.nome} se divide`); break;
      case 'unir': mudar(v, { situacao: 'unido' }, (e) => `${e.nome} volta a se unir`); break;
      case 'manifestar': mudar(v, { situacao: 'manifesta', conhecida: true, lugar: ent(v)?.lugar || ctx.lugar || null }, (e) => `${e.nome} se manifesta`); break;
      case 'selar': mudar(v, { situacao: 'selada' }, (e) => `${e.nome} é selad${e.genero === 'f' ? 'a' : 'o'}`); break;
      case 'pacto': mudar(v[1], { pacto: pes(v[0]) }, (e) => `${pes(v[0])} faz um pacto com ${e.nome}`); break;
      case 'quitar': mudar(v, { pacto: null }, (e) => `o pacto com ${e.nome} é cobrado`); break;
      case 'aprender': mudar(v[1], { dono: pes(v[0]), situacao: 'conhecida', conhecida: true }, (e) => `${pes(v[0])} aprende ${e.nome}`); break;
      case 'dominar': mudar(v, { situacao: 'dominada' }, (e) => `${e.nome} fica dominad${e.genero === 'f' ? 'a' : 'o'}`); break;
      case 'anular': mudar(v, { situacao: 'anulada' }, (e) => `${e.nome} é anulad${e.genero === 'f' ? 'a' : 'o'}`); break;
      case 'titular': mudar(v[1], { dono: pes(v[0]), situacao: 'ocupado', conhecida: true }, (e) => `${pes(v[0])} recebe ${e.nome}`); break;
      case 'destituir': mudar(v, { dono: null, situacao: 'vago' }, (e) => `${e.nome} fica vag${e.genero === 'f' ? 'a' : 'o'}`); break;
      case 'ganhar': mudar(v[1], { quantidade: (ent(v[1])?.quantidade || 0) + 1, conhecida: true }, (e) => `${pes(v[0])} ganha ${e.nome}`); break;
      case 'gastar': mudar(v, { quantidade: Math.max(0, (ent(v)?.quantidade || 0) - 1) }, (e) => `${e.nome} diminui`); break;
      case 'anunciar': mudar(v, { situacao: 'acontecendo', conhecida: true }, (e) => `${e.nome} começa`); break;
      case 'encerrar': mudar(v, { situacao: 'passado' }, (e) => `${e.nome} termina`); break;
      case 'procurar': mudar(v[0], { procura: Object.freeze([...new Set([...ent(v[0]).procura, pes(v[1])])]) }, (e) => `${e.nome} passa a caçar ${pes(v[1])}`); break;
      case 'enfraquecer': mudar(v, { situacao: 'enfraquecida' }, (e) => `${e.nome} perde força`); break;
      default: throw new Error(`efeito de entidade desconhecido: ${k}`);
    }
  }
  return { entidades: Object.freeze(N), mudancas: mud };
}

/** EN-C01: regras do classificador de termos do glossário (a primeira que casar vence). */
export const REGRAS_CLASSIFICADOR = Object.freeze([
  ['titulo', /\b(t[íi]tulo|cargo|posto|patente|ranking|l[íi]der d[eoa]|chefe d[eoa]|grau)\b/i],
  ['lugar', /\b(continente|ilha|cidade|reino|port[õo]es|rota|regi[ãa]o|vila|pa[íi]s|mundo inferior|dimens[ãa]o|planeta|fortaleza|torre|templo|floresta|castelo|pris[ãa]o|base)\b/i],
  ['veiculo', /\b(navio|barco|nave|arca|trem|carro|dirigível|ve[íi]culo|submarino|caravela|montaria|moto)\b/i],
  ['entidade', /\b(deus|deusa|esp[íi]rito|dem[ôo]nio|maldi[çc][ãa]o|entidade|divindade|fantasma|anjo|kami|bijuu|besta com caudas?|ser primordial)\b/i],
  ['organizacao', /\b(organiza[çc][ãa]o|ag[êe]ncia|governo|ex[ée]rcito|for[çc]a militar|escola|academia|guilda|igreja|institui[çc][ãa]o|empresa|conselho|tribunal|pol[íi]cia|ordem secreta|sociedade secreta|corpora[çc][ãa]o)\b/i],
  ['grupo', /\b(piratas|bando|tripula[çc]|time|equipe|grupo|irmandade|gangue|esquadr[ãa]o|anci[ãa]os|nobres|imperadores|senhores da guerra|cl[ãa]|fam[íi]lia|descendentes|l[íi]deres|membros|guerreiros|cavaleiros)\b/i],
  ['tecnica', /\b(t[ée]cnica|golpe|estilo de|despertar|kata|jutsu|feiti[çc]o|magia de|habilidade|modo|transforma[çc][ãa]o|ataque especial|forma|olho|rajada|onda de energia|esfera de chakra|esfera feita)\b/i],
  ['evento', /\b(festival|torneio|cerim[ôo]nia|guerra|ataque naval|exame|elei[çc][ãa]o|ritual|batalha|invas[ãa]o|cúpula|reuni[ãa]o|prova|desafio|competi[çc][ãa]o|fase)\b/i],
  ['criatura', /\b(criatura|monstro|fera|drag[ãa]o|besta|animal|ciborgues?|rob[ôo]s?|hollows?|tit[ãa]s?|youkai|yokai|kaiju)\b/i],
  ['objeto', /\b(pedra|espada|anel|livro|mapa|fruta|arma|joia|cristal|amuleto|chave|artefato|objeto|caderno|tesouro|po[çc][ãa]o|item|selo|pergaminho|m[áa]scara|armadura|cajado|l[âa]mina|rel[íi]quia|esferas?|feij[ãa]o|dedos?|ins[íi]gnia)\b/i],
  ['titulo', /\b(t[íi]tulo|cargo|posto|patente|ranking|classe|grau|n[íi]vel)\b/i],
  ['especie', /\b(ra[çc]a|esp[ée]cie|povo)\b/i],
]);
/** Classifica um termo do glossário: devolve o tipo de entidade ou null (conceito, que não vira entidade). */
export function classificarTermo(t) {
  const def = `${t?.def || ''}`; const termo = `${t?.termo || ''}`;
  if (/^\s*((o |a |os |as )?(tipo|tipos|categoria|nome|conceito|estado|sentimento|ideia|energia|for[çc]a de vontade|doutrina|restri[çc][ãa]o|troca)\b|(um|uma) d[oa]s (tipos|formas)|quem\b|hospedeiro)/i.test(def)) return null; /* definição de categoria: conceito */
  const cabeca = def.split(/\s(?:que|com|em|onde|quando|usad[oa]s?|feit[oa]s?)\s|[,;:(]/)[0]; /* o núcleo da definição decide primeiro */
  /* em cada trecho, vence o tipo cuja palavra aparece primeiro ("o tesouro do Rei dos Piratas" é objeto, não grupo) */
  const primeiro = (txt) => { let melhor = null; for (const [tipo, rx] of REGRAS_CLASSIFICADOR) { const m = rx.exec(txt); if (m && (!melhor || m.index < melhor.i)) melhor = { tipo, i: m.index }; } return melhor?.tipo || null; };
  return primeiro(cabeca) || primeiro(def) || primeiro(termo);
  return null;
}

/** EN-E03: o que cada função não pode fazer com a entidade, conferido de novo pela auditoria (independente das condições). */
export const PROIBICOES_DE_SITUACAO = Object.freeze({
  usarObjeto: { X: ['quebrado', 'perdido'] }, objetoQuebrado: { X: ['quebrado', 'perdido'] }, darObjeto: { X: ['perdido'] }, perderObjeto: { X: ['perdido'] }, rouboDeObjeto: { X: ['perdido'] }, obterObjeto: { X: ['quebrado'] },
  navegacao: { V: ['avariado', 'afundado'] }, embarque: { V: ['avariado', 'afundado'] }, abordagem: { V: ['afundado'] },
  ataqueDeCriatura: { K: ['domada', 'longe', 'morta'] }, cacadaDeCriatura: { K: ['domada', 'longe', 'morta'] }, domarCriatura: { K: ['domada', 'longe', 'morta'] }, criaturaAliada: { K: ['selvagem', 'hostil', 'longe', 'morta'] },
  possessao: { N: ['selada', 'adormecida'] }, pactoComEntidade: { N: ['selada', 'adormecida'] }, cobrancaDoPacto: { N: [] }, profecia: { N: ['selada'] }, oferenda: { N: ['selada'] }, manifestacaoDaEntidade: { N: ['selada', 'manifesta'] }, invocacao: { N: ['manifesta'] }, selamento: { N: ['selada', 'adormecida'] },
  demonstracaoDeTecnica: { T: ['anulada'] }, limiteDaTecnica: { T: ['anulada'] }, tecnicaAnulada: { T: ['anulada'] },
  eventoPublico: { E: ['anunciado', 'passado'] }, festival: { E: ['acontecendo', 'passado'] }, promocao: { Y: ['ocupado'] },
  entradaNoGrupo: { G: ['desfeito'] },
});
const DO_FOCO = new Set(['usarObjeto', 'objetoQuebrado', 'darObjeto', 'perderObjeto', 'rouboDeObjeto', 'navegacao', 'avaria', 'consertoDoVeiculo', 'abordagem', 'naufragio', 'criaturaAliada', 'demonstracaoDeTecnica', 'evolucaoDaTecnica', 'limiteDaTecnica', 'tecnicaAnulada', 'perdaDoTitulo']);
/**
 * EN-E03: auditoria das entidades de uma história, a partir do rastro: entidade vinculada presente e já apresentada,
 * situação permitida para a função, dono certo e nenhuma entidade fora de cena citada (fora das funções informativas).
 */
export function auditarEntidades(r, { informativas = [] } = {}) {
  const v = []; if (!r?.entidades) return { violacoes: [], blocos: r?.blocos?.length || 0, usos: 0 };
  const info = new Set([...informativas, ...CATALOGO_ENTIDADES.filter((f) => f.informativa).map((f) => f.id)]); let usos = 0; const nomes = r.entidades.map((e) => e.nome).filter((n) => n.length >= 3 && /^\p{Lu}/u.test(n)); /* nomes próprios */
  for (const b of r.blocos) {
    const foco = b.papeis?.A;
    for (const [l, e] of Object.entries(b.entidades || {})) {
      usos++;
      if (!e.presente) v.push(`#${b.ordem} ${b.funcao}: ${e.nome} não estava na cena`);
      if (!e.conhecida && !/^(descobertaDeObjeto|embarque|avistamentoDeCriatura|naturezaDaEspecie|apresentacaoDoGrupo|hierarquiaDaOrganizacao|manifestacaoDaEntidade|oferenda|profecia|aprenderTecnica|demonstracaoDeTecnica|festival|promocao|recompensa)$/.test(b.funcao)) v.push(`#${b.ordem} ${b.funcao}: ${e.nome} usada antes de ser apresentada`);
      if ((PROIBICOES_DE_SITUACAO[b.funcao]?.[l] || []).includes(e.situacao)) v.push(`#${b.ordem} ${b.funcao}: ${e.nome} está ${e.situacao}`);
      if (DO_FOCO.has(b.funcao) && e.dono !== foco) v.push(`#${b.ordem} ${b.funcao}: ${e.nome} não é de ${foco}`);
    }
    if (!info.has(b.funcao) && b.entidadesPresentes) {
      let texto = b.texto; for (const m of [...(b.universo?.mencoes || []), ...(b.mencoes || [])].sort((x, y) => y.length - x.length)) texto = texto.split(m).join(' · ');
      for (const n of nomes) if (!b.entidadesPresentes.includes(n) && !Object.values(b.entidades || {}).some((e) => e.nome === n) && new RegExp(`(^|[^\\p{L}])${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?=$|[^\\p{L}])`, 'iu').test(texto)) v.push(`#${b.ordem} ${b.funcao}: cita ${n}, que não está na cena`);
    }
  }
  return { violacoes: v, blocos: r.blocos.length, usos };
}
