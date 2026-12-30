/**
 * Motor procedural — programa UC: o universo de uma franquia da base canônica dentro da história procedural.
 *
 *   UC-C01 ponto de partida   entrada (reencarnação, transmigração, inserção...) → corte no cânone, era, lugar inicial
 *   UC-C02 atlas e rota       lugares em camadas (dentro), ligações de navegação (liga), itinerário até o arco escolhido
 *   UC-C03 presença           onde cada personagem canônico está no ponto de corte; elenco montado pelo cânone
 *   UC-C04 marcos             próximos acontecimentos do cânone; a divergência invalida o que dependia do marco (causas)
 *   UC-C05 conhecimento       lembrança da obra (marcos futuros válidos) separada das notícias (o que já aconteceu longe)
 *   UC-C06 regras             restrições do sistema de poder (quem come a fruta não nada) como condição do bloco
 *   UC-C07 vocabulário        valores {mundo} {regiao} {poder} {org} {marco} {noticia} {era} {ameaca}
 *   UC-D05 verificador        lugar, presença, regra e marco conferidos em cada bloco antes de entrar na história
 * Recebe a franquia já carregada (objeto com os módulos do cânone): nada aqui lê arquivo. Tudo é puro.
 */
import { listaDe, estadoNoPonto, eventosDaContinuidade } from '../canone-base.js';
import { classificarTermo } from './entidades-narrativas.js';

const INFORMATIVAS = new Set(['noticia', 'boato', 'carta', 'documento', 'memoria', 'conhecimentoDoFuturo', 'reconhecimentoDoCanone', 'lore', 'flashback', 'prenuncio', 'hierarquia', 'rota', 'pontoDeDivergencia', 'eventoAlterado', 'cenaCanonica', 'regraDoMundo', 'sistemaDePoder', 'testemunho']);
export const FUNCOES_INFORMATIVAS = Object.freeze([...INFORMATIVAS]);
const esc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const temNome = (texto, nome) => new RegExp(`(^|[^\\p{L}\\p{N}])${esc(nome)}(?=$|[^\\p{L}\\p{N}])`, 'u').test(texto);

/** Nome curto de um personagem canônico: o apelido entre parênteses, ou o nome sem o "D." do meio. */
export function nomeCurto(nome) {
  const s = String(nome || '').trim(); const p = /\(([^)]+)\)/.exec(s);
  if (p) return p[1].split(/[,;]/)[0].trim();
  if (/\sD\.\s/.test(s)) return s.split(/\s+/).at(-1);
  return s;
}
const generoDoLugar = (nome) => (/^(vila|ilha|cidade|aldeia|casa|escola|floresta|montanha|torre|base|terra|praia|baía|ponte)\b/i.test(nome) || /a$/i.test(nome) ? 'f' : 'm');

/** UC-C02: o atlas (camadas e ligações) de uma franquia. */
export function atlasDe(F) {
  const L = listaDe(F, 'lugares'); const por = new Map(L.map((l) => [l.id, l])); const viz = new Map(L.map((l) => [l.id, new Set()]));
  for (const l of L) for (const x of l.liga || []) if (por.has(x)) { viz.get(l.id).add(x); viz.get(x).add(l.id); }
  const temRotas = L.some((l) => (l.liga || []).length);
  if (!temRotas) { /* sem rotas na base: a ordem dos acontecimentos do cânone serve de caminho (cada lugar liga ao seguinte) */
    const seq = eventosDaContinuidade(F).map((e) => e.lugar).filter((x) => x && por.has(x) && !['mar', 'regiao'].includes(por.get(x).tipo));
    for (let i = 1; i < seq.length; i++) if (seq[i] !== seq[i - 1]) { viz.get(seq[i]).add(seq[i - 1]); viz.get(seq[i - 1]).add(seq[i]); }
  }
  const ancestrais = (id) => { const out = []; let c = por.get(id)?.dentro; const vistos = new Set(); while (c && por.has(c) && !vistos.has(c)) { vistos.add(c); out.push(c); c = por.get(c).dentro; } return out; };
  /** zona: o mar do lugar; dentro de um mar dividido (Grand Line), a metade (Paraíso, Novo Mundo). */
  const zona = (id) => {
    if (!por.has(id)) return null; const cad = [id, ...ancestrais(id)]; const topo = cad.at(-1);
    const sub = cad.find((x) => por.get(x).dentro === topo && por.get(x).tipo === 'regiao' && L.some((o) => o.dentro === x && o.tipo !== 'regiao' && o.tipo !== 'mar' && o.id !== x) && L.filter((o) => o.dentro === topo && o.tipo === 'regiao').length > 1);
    return sub || topo;
  };
  function rota(de, para) {
    if (!por.has(de) || !por.has(para)) return null; if (de === para) return [de];
    const ant = new Map([[de, null]]); const fila = [de];
    while (fila.length) { const u = fila.shift(); for (const v of viz.get(u)) if (!ant.has(v)) { ant.set(v, u); if (v === para) { const c = [v]; let x = u; while (x) { c.unshift(x); x = ant.get(x); } return c; } fila.push(v); } }
    return null;
  }
  return { por, viz, ancestrais, zona, rota, temRotas, nome: (id) => por.get(id)?.nome || id, tipo: (id) => por.get(id)?.tipo || null };
}

/** UC-C03: onde cada personagem está no ponto de corte (último evento com lugar até o corte; senão o primeiro depois; senão a origem). */
function localizador(F, evs, ordemCorte, atlas, estado) {
  const comLugar = evs.filter((e) => e.lugar && atlas.por.has(e.lugar));
  const ilha = (l) => !['mar', 'regiao'].includes(atlas.tipo(l));
  return (id) => {
    const antes = comLugar.filter((e) => e.ordem <= ordemCorte && (e.participantes || []).includes(id));
    const depois = comLugar.filter((e) => e.ordem > ordemCorte && (e.participantes || []).includes(id));
    const ult = antes.findLast((e) => ilha(e.lugar)) || antes.at(-1); const prim = depois.find((e) => ilha(e.lugar)) || depois[0];
    if (ult && prim) return ordemCorte - ult.ordem <= prim.ordem - ordemCorte || !ilha(prim.lugar) ? ult.lugar : prim.lugar; /* o acontecimento mais próximo do corte */
    if (ult || prim) return (ult || prim).lugar;
    return estado.personagens[id]?.lugar || null;
  };
}

const ehVilao = (p) => /vil[ãa]o|antagonista/i.test(p?.papel || '');
const ehMentor = (p) => /mentor|her[óo]i|av[óo]|mestre|professor|capit/i.test(p?.papel || '');

/**
 * UC-C01: prepara o universo para escreverProcedural.
 * opcoes: { entrada, apos, protagonista: { nome, genero }, origem, poder, alvo (id de arco), maxElenco, cenas }
 */
export function prepararUniverso(F, opcoes = {}) {
  if (!F || !F.franquia) throw new Error('prepararUniverso: franquia sem módulo franquia');
  const evs = eventosDaContinuidade(F); if (!evs.length) throw new Error('prepararUniverso: a franquia não tem eventos');
  const entradas = listaDe(F, 'entradas'); const entrada = opcoes.entrada ? entradas.find((e) => e.id === opcoes.entrada) : null;
  if (opcoes.entrada && !entrada) throw new Error(`entrada desconhecida: ${opcoes.entrada} (${entradas.map((e) => e.id).join(', ') || 'nenhuma'})`);
  const apos = opcoes.apos || entrada?.quando || (evs.find((e) => /obra/.test(String(F.cosmologia?.eras?.find((x) => x.id === e.era)?.ancora || ''))) || evs[0]).id;
  const estado = estadoNoPonto(F, { apos }); const corte = evs.find((e) => e.id === apos); const ordemCorte = corte.ordem;
  const atlas = atlasDe(F); const local = localizador(F, evs, ordemCorte, atlas, estado);
  const pers = new Map(listaDe(F, 'personagens').map((p) => [p.id, p])); const vivo = (id) => estado.personagens[id]?.existe && estado.personagens[id]?.vivo;
  const modo = entrada?.modos?.[0] || opcoes.modo || 'insercao';
  /* lugar inicial: o do corte (uma ilha dentro da região, se o corte cai numa região) */
  const ilhaDe = (l) => { if (!l || !atlas.por.has(l)) return null; if (!['mar', 'regiao'].includes(atlas.tipo(l))) return l; const filhos = [...atlas.por.values()].filter((x) => x.dentro === l || atlas.ancestrais(x.id).includes(l)).filter((x) => !['mar', 'regiao'].includes(x.tipo)); const comGente = filhos.find((x) => (corte.participantes || []).some((p) => local(p) === x.id || pers.get(p)?.origem === x.id)); return (comGente || filhos[0])?.id || null; };
  const inicio = ilhaDe(corte.lugar) || ilhaDe((corte.participantes || []).map(local).find(Boolean)) || ilhaDe(evs.find((e) => e.ordem > ordemCorte && e.lugar)?.lugar);
  if (!inicio) throw new Error('prepararUniverso: não achei um lugar inicial no cânone');
  /* UC-C04: marcos futuros, por arco */
  const futuros = evs.filter((e) => e.ordem > ordemCorte);
  const arcos = listaDe(F, 'arcos').slice().sort((a, b) => (a.ordem ?? 0) - (b.ordem ?? 0));
  const arcoAlvo = opcoes.alvo ? arcos.find((a) => a.id === opcoes.alvo) : arcos.find((a) => futuros.some((e) => e.arco === a.id && e.lugar && atlas.rota(inicio, ilhaDe(e.lugar) || e.lugar)));
  if (opcoes.alvo && !arcoAlvo) throw new Error(`arco desconhecido: ${opcoes.alvo}`);
  const evsAlvo = futuros.filter((e) => e.arco === (arcoAlvo?.id) && e.lugar && atlas.por.has(e.lugar));
  /* antagonista: vilão vivo do arco, que está num lugar alcançável; o lugar dele é o destino */
  const lugaresAlvo = new Set(evsAlvo.map((e) => e.lugar));
  const candAnt = [...new Set(evsAlvo.flatMap((e) => e.participantes || []))].filter((id) => vivo(id) && ehVilao(pers.get(id)) && lugaresAlvo.has(local(id)) && atlas.rota(inicio, local(id)) && id !== entrada?.corpo);
  const pesoAnt = (id) => evsAlvo.filter((e) => (e.participantes || []).includes(id)).length * 2 + (evsAlvo.at(-1)?.participantes?.includes(id) ? 3 : 0) + (local(id) === evsAlvo.at(-1)?.lugar ? 2 : 0);
  const antagonista0 = candAnt.sort((a, b) => pesoAnt(b) - pesoAnt(a) || a.localeCompare(b))[0] || null;
  const destino = antagonista0 ? local(antagonista0) : (ilhaDe(evsAlvo.at(-1)?.lugar) || inicio);
  const caminho = atlas.rota(inicio, destino) || [inicio];
  const destinoReal = caminho.at(-1); const antagonista = antagonista0 && local(antagonista0) === destinoReal ? antagonista0 : null;
  /* itinerário comprimido: começo, passagens obrigatórias, lugares com gente do arco e o destino; no máximo cenas + 1 */
  const max = Math.max(2, Math.min(caminho.length, (opcoes.cenas || 5) + 1));
  const obrig = new Set([caminho[0], caminho.at(-1), ...caminho.filter((x) => atlas.tipo(x) === 'passagem')]);
  const interesse = caminho.filter((x) => !obrig.has(x) && futuros.some((e) => e.lugar === x));
  const itin = caminho.filter((x) => obrig.has(x) || interesse.slice(0, Math.max(0, max - obrig.size)).includes(x));
  const itinerario = itin.length > 1 || caminho.length === 1 ? itin : caminho;
  /* UC-C03: elenco — quem está no começo, um nome de cada parada e o antagonista */
  const relev = (id) => futuros.slice(0, 25).filter((e) => (e.participantes || []).includes(id)).length + (corte.participantes || []).includes(id) * 3;
  const noLugar = (l) => [...pers.keys()].filter((id) => vivo(id) && local(id) === l && id !== antagonista && !ehVilao(pers.get(id))).sort((a, b) => relev(b) - relev(a) || a.localeCompare(b));
  const corpo = entrada?.corpo && pers.get(entrada.corpo) ? pers.get(entrada.corpo) : null; /* transmigração: a alma do protagonista no corpo de um personagem */
  const nomeProt = corpo ? nomeCurto(corpo.nome) : String(opcoes.protagonista?.nome || 'Kaito').trim(); const genProt = corpo ? corpo.genero : opcoes.protagonista?.genero === 'f' ? 'f' : 'm';
  const companheiros = new Set(['insercao', 'invocacao'].includes(modo) ? (corte.participantes || []).filter((id) => vivo(id) && /protagonista|aliad/i.test(pers.get(id)?.papel || '') && local(id) === inicio) : []);
  const maxElenco = Math.max(3, opcoes.maxElenco || 8);
  const ids = [];
  const porPerto = [...new Set([...noLugar(inicio), ...(corte.participantes || []).filter((id) => vivo(id) && !ehVilao(pers.get(id)) && atlas.zona(local(id) || '') === atlas.zona(inicio) && [inicio, ...atlas.ancestrais(inicio)].includes(local(id)) )])];
  for (const id of [...companheiros, ...porPerto].slice(0, 3)) ids.push(id);
  for (const l of itinerario.slice(1)) for (const id of noLugar(l).slice(0, 1)) if (!ids.includes(id)) ids.push(id);
  const elencoIds = [...new Set(ids)].filter((id) => id !== corpo?.id).slice(0, maxElenco - 1 - (antagonista ? 1 : 0));
  const mentor = elencoIds.find((id) => ehMentor(pers.get(id)) && local(id) === inicio);
  const elenco = [
    { canon: corpo?.id || null, nome: nomeProt, genero: genProt, papel: 'protagonista', lugar: inicio, companheiro: true },
    ...(antagonista ? [{ canon: antagonista, nome: nomeCurto(pers.get(antagonista).nome), genero: pers.get(antagonista).genero, papel: 'antagonista', lugar: local(antagonista) }] : []),
    ...elencoIds.map((id) => ({ canon: id, nome: nomeCurto(pers.get(id).nome), genero: pers.get(id).genero, papel: id === mentor ? 'mentor' : 'aliado', lugar: local(id), companheiro: companheiros.has(id) })),
  ].filter((p, i, a) => a.findIndex((q) => q.nome === p.nome) === i);
  /* UC-C06: regras e restrições */
  const sistemas = listaDe(F, 'sistemas'); const regras = listaDe(F, 'regras');
  const textoRegras = [...sistemas.flatMap((s) => [...(s.regras || []), ...(s.limites || [])]), ...regras.map((r) => r.resposta || '')].join(' | ');
  const poder = opcoes.poder ? String(opcoes.poder) : null;
  const restricoes = [];
  if (poder && /nad(ar|a)|n[ãa]o nadam|água do mar/i.test(textoRegras)) restricoes.push({ id: 'nao-nada', regra: 'quem tem o poder não consegue nadar', padrao: '(^|[^\\p{L}])(nad(ar|ou|ava|avam|ando|aram|ei|asse)|mergulh\\p{L}*)(?=$|[^\\p{L}])' });
  /* UC-C07: vocabulário */
  const orgs = listaDe(F, 'organizacoes'); const org = orgs.find((o) => /marinha|guarda|pol[ií]cia/i.test(o.id + ' ' + o.nome)) || orgs.find((o) => /governo|conselho|ordem|ex[eé]rcito|escola|cl[ãa]/i.test(o.id + ' ' + o.nome)) || orgs[0];
  const comArt = (n) => (!n ? null : /^(o|a|os|as) /i.test(n) ? n : `${/^(piratas|sete|quatro|tr[eê]s)\b/i.test(n) ? 'os' : /a$|^(marinha|guarda|ordem|escola|fam[ií]lia|liga|igreja|sociedade|organiza)/i.test(n.split(' ')[0]) ? 'a' : 'o'} ${n}`);
  const eras = F.cosmologia?.eras || []; const era = eras.find((e) => e.id === estado.era);
  const mundo = F.franquia.nome || F.franquia.titulo || F.franquia.id;
  /* EN-C02: entidades do cânone, cada uma com a regra de presença do seu tipo */
  const nomesElenco = new Map(elenco.filter((p) => p.canon).map((p) => [p.canon, p.nome]));
  const entidades = []; const nomeUsado = new Set(elenco.map((p) => p.nome));
  const add = (e) => { if (!e.nome || nomeUsado.has(e.nome) || entidades.length >= (opcoes.maxEntidades ?? 14)) return; nomeUsado.add(e.nome); entidades.push({ origem: 'canone', ...e }); };
  if (poder) add({ tipo: 'tecnica', nome: poder.replace(/^(a|o|as|os) /i, ''), dono: nomeProt });
  for (const p of elenco.filter((x) => x.canon)) for (const po of (pers.get(p.canon)?.poderes || []).slice(0, 1)) { const nomePoder = String(po.nome || po).replace(/\s*\([^)]*\)/g, '').trim(); if (nomePoder && nomePoder.length < 40) add({ tipo: 'tecnica', nome: nomePoder, dono: p.nome }); }
  /* afiliações válidas na época do corte (estadoNoPonto filtra por desde/até); antes da obra, o grupo do protagonista da obra ainda não existe */
  const antesDaObra = (F.cosmologia?.eras || []).find((x) => x.id === estado.era)?.ancora === 'antes-da-obra';
  const relevantesOrg = new Set(elenco.filter((p) => p.canon).flatMap((p) => estado.personagens[p.canon]?.afiliacoes || []));
  for (const o of orgs.filter((x) => relevantesOrg.has(x.id) || x === org).slice(0, 5)) {
    const lider = (o.lideres || []).map((l) => nomesElenco.get(l)).find(Boolean);
    const ehGrupo = /^(piratas|bando|tripula|time|equipe|fam[ií]lia|cl[ãa]|grupo|irmandade|grande frota|frota|quatro|sete|cinco|tr[eê]s)\b/i.test(o.nome);
    const doProtagonistaDaObra = (o.lideres || []).some((l) => /protagonista/i.test(pers.get(l)?.papel || ''));
    if (ehGrupo && antesDaObra && doProtagonistaDaObra) continue;
    const lideres = (o.lideres || []).map((l) => nomeCurto(pers.get(l)?.nome || l)); const sede = o.sede ? (atlas.por.get(o.sede)?.nome || o.sede) : null;
    if (ehGrupo) add({ tipo: 'grupo', nome: o.nome, lideres, ...(lider ? { lider } : { distante: true }) }); else add({ tipo: 'organizacao', nome: o.nome, lideres, sede });
  }
  const especiesElenco = new Set(elenco.filter((p) => p.canon).map((p) => pers.get(p.canon)?.especie).filter((x) => x && !/^humano/.test(x)));
  for (const e of listaDe(F, 'especies').filter((x) => especiesElenco.has(x.id)).slice(0, 2)) add({ tipo: 'especie', nome: e.nome });
  for (const t of listaDe(F, 'glossario')) { const tipo = classificarTermo(t); if (['objeto', 'veiculo', 'criatura', 'entidade', 'evento', 'titulo'].includes(tipo)) add({ tipo, nome: t.termo, distante: true, descricao: t.def }); }
  /* EN-C02: aviso quando o poder do protagonista já pertence a alguém do elenco (o cânone pode proibir: "uma fruta por pessoa") */
  const raiz = (x) => String(x || '').toLowerCase().replace(/^(a|o) /, '').split(/\s+/).slice(0, 2).join(' ');
  const avisos = []; if (poder) for (const e of entidades.filter((x) => x.tipo === 'tecnica' && x.dono !== nomeProt)) if (raiz(e.nome) === raiz(poder)) avisos.push(`o poder "${poder}" já é de ${e.dono} no cânone${/uma (fruta|técnica|poder) por pessoa/i.test(textoRegras) ? ' (o cânone diz: uma por pessoa)' : ''}`);
  return Object.freeze({
    entidades, avisos,
    formato: 'universo-procedural/1', franquia: F.franquia.id, mundo, modo, entrada: entrada?.id || null, apos, ordemCorte, era: era ? era.nome : estado.era,
    inicio, destino: destinoReal, caminho, itinerario, rotasImplicitas: !atlas.temRotas, arco: arcoAlvo ? { id: arcoAlvo.id, nome: arcoAlvo.nome } : null, antagonista,
    elenco, local: Object.fromEntries(elenco.filter((p) => p.canon).map((p) => [p.canon, p.lugar])),
    posicoes: Object.fromEntries([...pers.keys()].filter((id) => vivo(id) && local(id)).map((id) => [id, local(id)])),
    lugares: Object.fromEntries([...atlas.por.values()].map((l) => [l.id, { nome: l.nome, dentro: l.dentro || null, tipo: l.tipo || null, liga: [...atlas.viz.get(l.id)] }])),
    zonaDe: Object.fromEntries([...atlas.por.keys()].map((id) => [id, atlas.zona(id)])),
    nomesLugares: [...atlas.por.values()].map((l) => l.nome).filter((n) => n.length >= 4),
    nomesPersonagens: Object.fromEntries([...pers.values()].map((p) => [p.id, [...new Set([nomeCurto(p.nome), p.nome])].filter((n) => n.length >= 3)])),
    marcos: futuros.map((e) => ({ id: e.id, titulo: e.titulo, lugar: e.lugar || null, arco: e.arco || null, causas: e.causas || [] })),
    passado: evs.filter((e) => e.ordem <= ordemCorte && e.id !== apos).map((e) => ({ id: e.id, titulo: e.titulo, lugar: e.lugar || null })),
    poder, sistema: sistemas[0]?.nome || null, org: org ? comArt(org.nome) : null, restricoes, regras: textoRegras,
    origem: opcoes.origem ? String(opcoes.origem) : 'o mundo de antes',
  });
}

/** UC-C04: marcos invalidados por uma divergência (o marco e tudo o que depende dele pelas causas). */
export function invalidarMarcos(U, marco, jaInvalidos = []) {
  const inval = new Set(jaInvalidos); if (!marco) return [...inval]; inval.add(marco);
  for (let mudou = true; mudou;) { mudou = false; for (const m of U.marcos) if (!inval.has(m.id) && m.causas.some((c) => inval.has(c))) { inval.add(m.id); mudou = true; } }
  return [...inval];
}

/** Lugar (id) da posição i do itinerário e a zona dele. */
export const lugarDoItinerario = (U, i) => U.itinerario[Math.max(0, Math.min(U.itinerario.length - 1, i))];

/** UC-C05 e UC-C07: os valores do universo para o bloco, no estado da história. */
export function valoresDoUniverso(U, { lugarIdx = 0, invalidos = [], antagonistaNome = null, variante = 0 } = {}) {
  const aqui = lugarDoItinerario(U, lugarIdx); const zona = U.zonaDe[aqui]; const inval = new Set(invalidos);
  const marco = U.marcos.find((m) => !inval.has(m.id) && (!m.lugar || U.zonaDe[m.lugar] === zona)) || U.marcos.find((m) => !inval.has(m.id));
  const noticias = U.passado.filter((e) => !e.lugar || U.zonaDe[e.lugar] !== zona || e.lugar !== aqui);
  const noticia = noticias.at(-1 - (lugarIdx % Math.max(1, noticias.length))) || noticias.at(-1);
  const destinoNome = U.lugares[U.destino]?.nome || '';
  return {
    marcoId: marco ? marco.id : null, mundo: U.mundo, universo: `o mundo de ${U.mundo}`, origem: U.origem, regiao: U.lugares[zona]?.nome || U.mundo,
    poder: U.poder || U.sistema || 'o poder daquele mundo', org: U.org || 'as autoridades', era: U.era,
    marco: marco ? marco.titulo : 'o que estava para acontecer', noticia: noticia ? noticia.titulo : `a vida seguia em ${U.mundo}`,
    ameaca: (antagonistaNome ? [`${antagonistaNome}, que esperava em ${destinoNome}`, `${antagonistaNome}, dono de ${destinoNome}`, `${antagonistaNome} e o que ele fazia em ${destinoNome}`, `o domínio de ${antagonistaNome} sobre ${destinoNome}`] : [`o perigo que esperava em ${destinoNome}`, `o que estava acontecendo em ${destinoNome}`, `a sombra que pairava sobre ${destinoNome}`])[variante % (antagonistaNome ? 4 : 3)],
  };
}

/**
 * UC-D05: confere um bloco antes de entrar na história. ctx: { funcao, texto, lugarIdx, presentes (nomes), invalidos }.
 * Devolve a lista de motivos de recusa (vazia quando o bloco é coerente).
 */
export function conferirBloco(U, { funcao, texto: texto0, lugarIdx = 0, presentes = [], invalidos = [], protagonistaTemPoder = false, mencoes = [] }) {
  const motivos = []; const informativa = INFORMATIVAS.has(funcao);
  /* o que entrou por um valor (objetivo, ameaça, notícia, marco) é menção, não presença: sai da conferência de lugar e de personagem */
  let texto = String(texto0); for (const m of [...mencoes].filter((x) => typeof x === 'string' && x.length > 3).sort((a, b) => b.length - a.length)) { texto = texto.split(m).join(' · '); texto = texto.split(m[0].toLocaleUpperCase('pt-BR') + m.slice(1)).join(' · '); }
  const aqui = lugarDoItinerario(U, lugarIdx); const prox = lugarDoItinerario(U, lugarIdx + 1);
  const permitidos = new Set([aqui, prox, ...cadeia(U, aqui), ...cadeia(U, prox)].map((id) => U.lugares[id]?.nome).filter(Boolean));
  if (!informativa) for (const n of U.nomesLugares) if (!permitidos.has(n) && temNome(texto, n) && ![...permitidos].some((p) => p.includes(n))) motivos.push(`lugar fora do alcance: ${n}`);
  for (const n of [...permitidos].sort((a, b) => b.length - a.length)) texto = texto.split(n).join(' · '); /* nome de lugar permitido não conta como personagem (Arlong Park) */
  const pres = new Set(presentes);
  if (!informativa) for (const [id, nomes] of Object.entries(U.nomesPersonagens)) for (const n of nomes) if (!pres.has(n) && temNome(texto, n) && ![...pres].some((p) => p.includes(n) || n.includes(p))) { motivos.push(`personagem fora de cena: ${n} (${id})`); break; }
  if (protagonistaTemPoder) for (const r of U.restricoes) if (new RegExp(r.padrao, 'iu').test(texto0)) motivos.push(`regra do mundo: ${r.regra}`);
  const inval = new Set(invalidos); for (const m of U.marcos) if (inval.has(m.id) && String(texto0).includes(m.titulo)) motivos.push(`marco invalidado citado: ${m.id}`);
  return motivos;
}
function cadeia(U, id) { const out = []; let c = U.lugares[id]?.dentro; while (c && U.lugares[c] && !out.includes(c)) { out.push(c); c = U.lugares[c].dentro; } return out; }

/** Os dois lugares (ids) são vizinhos na navegação, passando só por lugares que não são passagem obrigatória. */
export function trechoValido(U, a, b) {
  if (a === b) return true; const viz = (x) => new Set([...(U.lugares[x]?.liga || []), ...Object.entries(U.lugares).filter(([, l]) => l.liga.includes(x)).map(([k]) => k)]);
  const ant = new Map([[a, null]]); const fila = [a];
  while (fila.length) { const u = fila.shift(); for (const v of viz(u)) { if (ant.has(v)) continue; ant.set(v, u); if (v === b) return true; if (U.lugares[v]?.tipo !== 'passagem') fila.push(v); } }
  return false;
}

/**
 * UC-F01: auditoria independente de uma história escrita com universo, a partir do rastro.
 * Confere rota, presença, regra, marco invalidado e o lugar do clímax. Devolve { violacoes: [...], blocos }.
 */
export function auditarCoerencia(U, r) {
  const v = []; let ant = null;
  if (!r?.universo) return { violacoes: ['história sem universo'], blocos: 0 };
  for (const b of r.blocos) {
    const u = b.universo || {}; const id = u.lugar;
    if (!U.itinerario.includes(id)) v.push(`#${b.ordem}: lugar fora do itinerário (${id})`);
    if (ant != null && id !== ant) { const ia = U.itinerario.indexOf(ant), ib = U.itinerario.indexOf(id); if (ib !== ia + 1) v.push(`#${b.ordem}: salto de ${ant} para ${id}`); else if (!trechoValido(U, ant, id)) v.push(`#${b.ordem}: trecho sem rota de ${ant} para ${id}`); }
    for (const [p, nome] of Object.entries(b.papeis || {})) if (p !== 'A' && !(u.presentes || []).includes(nome)) v.push(`#${b.ordem}: ${nome} age fora do lugar`);
    for (const m of conferirBloco(U, { funcao: b.funcao, texto: b.texto, lugarIdx: U.itinerario.indexOf(id), presentes: u.presentes || [], invalidos: u.invalidos || [], protagonistaTemPoder: !!U.poder, mencoes: u.mencoes || [] })) v.push(`#${b.ordem}: ${m}`);
    if (b.funcao === 'climax' && id !== U.destino) v.push(`#${b.ordem}: clímax fora do lugar do antagonista`);
    ant = id;
  }
  return { violacoes: v, blocos: r.blocos.length };
}
