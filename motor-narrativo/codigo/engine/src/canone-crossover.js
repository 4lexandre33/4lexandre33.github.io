/**
 * Motor narrativo — CA-G01 e CA-G02: compatibilidade entre sistemas de poder e compilação de crossover.
 *
 * `regraDeConversao(familias, origem, destino)` diz o que acontece com o poder de quem vem de uma franquia para outra:
 * converter (o destino tem sistema equivalente), enfraquecer (funciona com perda) ou proibir (o poder só existe pela lei do
 * mundo de origem). A tabela de famílias mora em canone/crossover/familias.json e é passada por quem chama.
 *
 * `compilarCrossover(mundos, { familias, viajante, modo })` corta cada franquia no seu ponto (relógio próprio), compila o pacote
 * de cada uma, junta elencos e lugares com o nome do mundo, coloca o viajante como protagonista com os poderes da origem
 * convertidos para cada destino e procura pontes canônicas: um gatilho G3/G4 de um mundo que, transposto, tem equivalente
 * no seguinte. O manifesto leva tudo isso em `crossover`. Módulo sem estado.
 */
import { compilarPacote } from './canone-compilar.js';
import { listaDe } from './canone-base.js';
import { criarCatalogoGatilhos } from './gatilhos.js';

const VIZINHAS = Object.freeze({ 'energia-interna': ['magia', 'biologico'], magia: ['energia-interna', 'artefato', 'contrato'], biologico: ['energia-interna', 'criaturas'], artefato: ['magia', 'contrato'], contrato: ['magia', 'artefato', 'criaturas'], criaturas: ['contrato', 'biologico'], tecnologia: ['artefato'], 'sem-poder': [] });
/* poderes que só existem pela regra do mundo de origem: o jogo do deus moribundo, o vínculo das Sekirei, a batalha dos mamodo */
const LEI_EXCLUSIVA = Object.freeze(['mirai-nikki', 'sekirei', 'zatch-bell']);

export function regraDeConversao(familias, origem, destino) {
  const fo = familias?.franquias?.[origem]; const fd = familias?.franquias?.[destino];
  if (!fo) throw new Error(`regraDeConversao: franquia sem família: ${origem}`); if (!fd) throw new Error(`regraDeConversao: franquia sem família: ${destino}`);
  const [fa, ba] = fo; const [fb] = fd;
  if (origem === destino) return { regra: 'converter', fator: 1, motivo: 'mesmo mundo' };
  if (fa === 'sem-poder') return { regra: 'converter', fator: 1, motivo: 'não há poder sobrenatural a converter; as habilidades comuns valem igual' };
  if (LEI_EXCLUSIVA.includes(origem)) return { regra: 'proibir', fator: 0, motivo: `o poder de ${origem} só existe pela regra daquele mundo` };
  if (fb === 'sem-poder') return { regra: 'enfraquecer', fator: 0.5, motivo: 'o destino não tem poderes sobrenaturais: o poder funciona fraco e chama atenção' };
  if (fa === fb) return { regra: 'converter', fator: 1, motivo: `mesma família (${fa}): o poder ganha a forma equivalente do destino` };
  if (ba === 'objeto') return VIZINHAS[fa].includes(fb) ? { regra: 'converter', fator: 0.9, motivo: 'o poder mora num objeto que viaja junto, e o destino tem um sistema vizinho' } : { regra: 'enfraquecer', fator: 0.6, motivo: 'o objeto viaja junto, mas o destino não tem nada parecido' };
  if (VIZINHAS[fa].includes(fb)) return { regra: 'enfraquecer', fator: 0.75, motivo: `${fa} e ${fb} são vizinhas: o poder se adapta com perda` };
  if (ba === 'parceiro' || ba === 'vinculo') return { regra: 'enfraquecer', fator: 0.5, motivo: 'o poder depende de um parceiro, que precisa vir junto' };
  return { regra: 'enfraquecer', fator: 0.5, motivo: `${fa} não tem equivalente em ${fb}: o poder funciona pela metade` };
}

/**
 * mundos: [{ F, apos, cont?, maxElenco? }] na ordem da viagem. viajante: { nome, genero, tracos, metas, poderes: [nomes] }.
 * O viajante vem do primeiro mundo (ou de fora, se `viajante.origem` não for uma das franquias).
 */
export function compilarCrossover(mundos, { familias, viajante = {}, maxElenco = 4, marcos = 3, grupos = [] } = {}) {
  if (!Array.isArray(mundos) || mundos.length < 2) throw new Error('compilarCrossover: são precisos pelo menos dois mundos');
  if (!familias) throw new Error('compilarCrossover: falta a tabela de famílias (canone/crossover/familias.json)');
  const ids = mundos.map((m) => m.F.franquia.id); if (new Set(ids).size !== ids.length) throw new Error('compilarCrossover: franquia repetida');
  const origem = viajante.origem || ids[0];
  const pacotes = mundos.map((m) => compilarPacote(m.F, { apos: m.apos, cont: m.cont || null, maxElenco: m.maxElenco || maxElenco, marcos }));
  const prefixo = (fid, id) => `${fid}--${id}`;
  const personagens = []; const lugares = []; const entidades = []; const tecnicas = {};
  pacotes.forEach((p, i) => {
    const fid = ids[i]; const nomeMundo = mundos[i].F.franquia.nome;
    for (const x of p.personagens) personagens.push({ ...x, id: prefixo(fid, x.id), papel: x.papel === 'protagonista' ? 'aliado' : x.papel, canone: { ...(x.canone || {}), franquia: fid } });
    for (const l of p.lugares) lugares.push({ ...l, nome: `${l.nome} (${nomeMundo})` });
    for (const e of p.entidades || []) entidades.push({ ...e, id: prefixo(fid, e.id) });
    for (const [pid, ts] of Object.entries(p.poderes?.tecnicas || {})) tecnicas[prefixo(fid, pid)] = ts;
  });
  /* o viajante e a conversão dos poderes dele para cada destino */
  const poderes = viajante.poderes || [];
  const conversoes = ids.filter((d) => d !== origem && familias.franquias[origem]).map((d) => ({ de: origem, para: d, ...regraDeConversao(familias, origem, d), poderes: poderes.slice() }));
  const v = { id: 'viajante', nome: viajante.nome || 'o viajante', genero: viajante.genero || 'm', papel: 'protagonista', tracos: viajante.tracos || ['deslocado', 'teimoso'], metas: viajante.metas || ['achar o caminho entre os mundos', 'proteger quem encontra'], voz: 'calmo' };
  personagens.unshift(v);
  if (poderes.length) tecnicas.viajante = poderes.slice(0, 4).map((n) => ({ nome: n, tipo: 'ataque', custo: 8, efeito: `${v.nome} usava ${n}`, sistema: familias.franquias[origem]?.[0] || 'poder' }));
  /* pontes canônicas: gatilho G3/G4 do mundo i que tem equivalente no mundo i+1 */
  const C = criarCatalogoGatilhos({ extras: mundos.flatMap((m) => listaDe(m.F, 'gatilhos')) });
  const pontes = [];
  for (let i = 0; i < mundos.length - 1; i++) {
    const a = ids[i]; const b = ids[i + 1]; const proprios = listaDe(mundos[i].F, 'gatilhos').filter((g) => g.nivel >= 3);
    for (const g of proprios) { let t; try { t = C.transpor(g.id, b); } catch { continue; } const alvo = (t.candidatos || []).find((c) => { try { return C.obter(c).nivel >= 3; } catch { return false; } }) || (t.candidatos || [])[0];
      if (alvo && alvo !== g.id) { pontes.push({ de: a, para: b, gatilho: g.id, via: t.via, nivelVia: t.nivelVia, equivalente: alvo }); break; } }
  }
  /* CB-A03: pontes canônicas declaradas num grupo de franquias (crossover oficial entre membros), para cada par vizinho da viagem */
  const pontesCanonicas = []; for (let i = 0; i < ids.length - 1; i++) for (const g of grupos) if (g.membros?.includes(ids[i]) && g.membros.includes(ids[i + 1])) for (const p of g.pontes || []) if ([p.de?.franquia, p.para?.franquia].sort().join('|') === [ids[i], ids[i + 1]].sort().join('|')) pontesCanonicas.push({ grupo: g.id, ...p });
  const relogios = pacotes.map((p, i) => ({ franquia: ids[i], apos: mundos[i].apos, continuidade: mundos[i].cont || null, era: p.manifesto.canone.era, arco: p.manifesto.canone.arco }));
  const marcosTodos = pacotes.flatMap((p, i) => p.manifesto.canone.marcos.map((m) => ({ ...m, franquia: ids[i], participantes: m.participantes.map((x) => prefixo(ids[i], x)) })));
  const base = pacotes[0];
  const regras = { ...base.regras, magia: { tipo: pacotes.map((p) => p.regras.magia.tipo).filter((x) => x && x !== 'nenhuma').join(' / ') || 'nenhuma', tags: [] }, cosmologia: { tipo: mundos.map((m) => m.F.franquia.nome).join(', '), tags: [] } };
  const manifesto = { id: `crossover-${ids.join('-')}`.slice(0, 40).replace(/-+$/, ''), nome: `Crossover: ${mundos.map((m) => m.F.franquia.nome).join(' × ')}`, versao: '1.0.0', formato: 1, enredo: 'generico', energia: base.manifesto.energia,
    canone: { franquia: ids[0], continuidade: mundos[0].cont || null, apos: mundos[0].apos, era: base.manifesto.canone.era, arco: base.manifesto.canone.arco, entrada: { modo: 'invocacao', alma: v.nome, sabeDoFuturo: [] }, marcos: marcosTodos.slice(0, 6) },
    crossover: { mundos: ids, origem, relogios, conversoes, pontes, ...(pontesCanonicas.length ? { pontesCanonicas } : {}) } };
  return { manifesto, personagens, lugares: lugares.slice(0, 10), regras, entidades, ...(Object.keys(tecnicas).length ? { poderes: { tecnicas } } : {}) };
}

/**
 * CA-G04: planeja a viagem de um viajante por vários mundos, um depois do outro. Para cada mundo devolve o pacote (o viajante
 * entra invocado e é o protagonista) com o que ele carrega: memória (o que viveu nos mundos anteriores), inventário (o que
 * trouxe e o que achou) e poderes convertidos da origem para aquele mundo pela regra de compatibilidade (o proibido fica
 * selado e é dito). `aoTerminarMundo(i)` devolve o que entrou na memória e no inventário depois de gerar o mundo i.
 */
export function planejarViagem(mundos, { familias, viajante = {}, maxElenco = 4 } = {}) {
  if (!Array.isArray(mundos) || mundos.length < 2) throw new Error('planejarViagem: são precisos pelo menos dois mundos');
  if (!familias) throw new Error('planejarViagem: falta a tabela de famílias');
  const origem = viajante.origem || mundos[0].F.franquia.id; const poderes = viajante.poderes || [];
  const memoria = [...(viajante.memoria || [])]; const inventario = [...(viajante.inventario || [])];
  const pacoteDo = (i) => {
    const m = mundos[i]; const fid = m.F.franquia.id; const regra = fid === origem ? { regra: 'converter', fator: 1, motivo: 'mundo de origem' } : regraDeConversao(familias, origem, fid);
    const p = compilarPacote(m.F, { apos: m.apos, cont: m.cont || null, maxElenco, modo: 'invocacao', viajante: { nome: viajante.nome || 'o viajante', genero: viajante.genero || 'm', tracos: viajante.tracos || ['deslocado', 'teimoso'],
      metas: [memoria.length ? `não esquecer ${memoria.at(-1).oque}` : 'entender onde está', inventario.length ? `proteger ${inventario.at(-1).nome}` : 'achar o caminho de volta'], invocadoPor: m.invocadoPor } });
    const v = p.personagens.find((x) => x.id === 'viajante'); const nomeV = v.nome; const sistema = familias.franquias[fid]?.[0] || 'poder';
    const ativos = regra.regra === 'proibir' ? [] : poderes; const selados = regra.regra === 'proibir' ? poderes : [];
    if (ativos.length) { p.poderes = p.poderes || { tecnicas: {} }; p.poderes.tecnicas = p.poderes.tecnicas || {}; p.poderes.tecnicas.viajante = ativos.slice(0, 4).map((n) => ({ nome: n, tipo: 'ataque', custo: Math.round(8 / Math.max(regra.fator, 0.25)), efeito: `${nomeV} usava ${n}${regra.regra === 'enfraquecer' ? ', mais fraco que em casa' : ''}`, sistema })); }
    p.entidades = [...(p.entidades || []), ...inventario.map((it, k) => ({ id: `inventario-${k}`, nome: it.nome, tipo: 'objeto', origem: mundos.find((x) => x.F.franquia.id === it.origem)?.F.franquia.nome || it.origem, funcao: 'pista' }))];
    p.manifesto.canone.viagem = { indice: i, mundos: mundos.map((x) => x.F.franquia.id), memoria: memoria.slice(), inventario: inventario.slice(), poderes: { origem, regra: regra.regra, fator: regra.fator, motivo: regra.motivo, ativos, selados } };
    return p;
  };
  const aoTerminarMundo = (i, { marcosVistos = [] } = {}) => {
    const m = mundos[i]; const fid = m.F.franquia.id; const novos = marcosVistos.map((oque) => ({ mundo: fid, oque })); memoria.push(...(novos.length ? novos : [{ mundo: fid, oque: `o que viu em ${m.F.franquia.nome}` }]));
    const achado = listaDe(m.F, 'itens')[0] || listaDe(m.F, 'lugares')[0]; if (achado) inventario.push({ nome: achado.nome.startsWith('lembrança') ? achado.nome : (listaDe(m.F, 'itens')[0] ? achado.nome : `uma lembrança de ${achado.nome}`), origem: fid });
    return { memoria: memoria.slice(), inventario: inventario.slice() };
  };
  return { pacoteDo, aoTerminarMundo, mundos: mundos.map((m) => m.F.franquia.id) };
}
