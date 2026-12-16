/**
 * Motor narrativo — v4.49 · P08-A: separação entre fábula e discurso (seção 73).
 *
 * A fábula é o que aconteceu: os eventos do núcleo, na ordem cronológica, com a duração real (minutos entre um instante
 * e o seguinte). O discurso é como isso é contado. Um plano de discurso decide, sem tocar no núcleo:
 *  - a ordem narrativa (cronológica, in medias res, retrospectiva, reversa ou uma ordem dada) e marca as anacronias
 *    (analepse: volta ao passado; prolepse: salto ao futuro), cada uma com o seu marcador de tempo no texto;
 *  - a duração textual de cada evento: cena (o acontecimento por inteiro, com o que se via), sumário (comprimido),
 *    elipse (omitido, só o salto de tempo) ou pausa (o tempo da história para enquanto o narrador descreve);
 *  - a frequência de narração: um evento contado uma vez, ou de novo (repetitiva, "mais uma vez…"), ou vários eventos
 *    iguais contados de uma vez (iterativa, "três vezes…");
 *  - a focalização: o que o focalizador viveu ou testemunhou entra como visto; o que não viu entra só se ele soube
 *    depois ("ficaria sabendo"), senão fica de fora; e a distância (perto: com percepção; longe: só o fato).
 *
 * `realizarDiscurso` escreve o plano. Nada disso emite evento: a fábula, e o seu hash, ficam iguais em todas as versões.
 * As frases por tipo de evento são moldes curtos e próprios; ligar isto à obra muda o texto e exige A/B.
 */

/** A fábula: eventos do núcleo em ordem cronológica, com a duração real até o evento seguinte. */
export function fabulaDe(N, { de = 1, ate = Infinity, tipos = null } = {}) {
  const evs = (N.eventos || []).filter((e) => e.estadoAcao !== 'cancelada' && e.instante.cap >= de && e.instante.cap <= ate && (!tipos || tipos.includes(e.tipo)) && FRASES[e.tipo]);
  const t = (e) => (e.instante.dia || 0) * 1440 + (e.instante.m || 0);
  const ord = [...evs].sort((a, b) => t(a) - t(b) || a.seq - b.seq);
  return ord.map((e, i) => ({ id: e.id, tipo: e.tipo, instante: { ...e.instante }, minuto: t(e), duracaoReal: i + 1 < ord.length ? Math.max(0, t(ord[i + 1]) - t(e)) : 0 }));
}
/** Hash estável da fábula (o que aconteceu, na ordem em que aconteceu). */
export const hashFabula = (fab) => { let h = 2166136261; for (const ch of JSON.stringify(fab.map((e) => [e.id, e.tipo, e.minuto]))) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return (h >>> 0).toString(16); };

const ORDENS = {
  cronologica: (n) => [...Array(n).keys()],
  reversa: (n) => [...Array(n).keys()].reverse(),
  // começa no ponto mais tenso (o último terço) e volta ao começo
  in_medias_res: (n) => { const k = Math.floor((2 * n) / 3); return [k, ...[...Array(n).keys()].filter((i) => i !== k)]; },
  // começa pelo fim e conta o resto em retrospecto
  retrospectiva: (n) => (n ? [n - 1, ...[...Array(n - 1).keys()]] : []),
};

/**
 * Plano de discurso sobre uma fábula. opcoes: { ordem: nome | [índices], duracao: { idEvento: modo }, duracaoPadrao,
 * frequencia: { idEvento: vezes }, iterar: [tipos contados de uma vez], focalizador, distancia: 'perto'|'longe' }.
 */
export function planoDeDiscurso(fab, { ordem = 'cronologica', duracao = {}, duracaoPadrao = 'cena', frequencia = {}, iterar = [], focalizador = null, distancia = 'perto' } = {}) {
  const idx = Array.isArray(ordem) ? ordem : (ORDENS[ordem] || ORDENS.cronologica)(fab.length);
  if (new Set(idx).size !== fab.length || idx.some((i) => !(i in fab))) throw new Error('planoDeDiscurso: a ordem precisa conter cada evento da fábula uma vez');
  const unidades = []; let anterior = null; const iterados = new Set();
  for (const i of idx) {
    const e = fab[i]; if (iterados.has(i)) continue;
    let iguais = [i];
    if (iterar.includes(e.tipo)) { iguais = idx.filter((j) => fab[j].tipo === e.tipo); iguais.forEach((j) => iterados.add(j)); }
    const anacronia = anterior == null ? null : fab[i].minuto < fab[anterior].minuto ? 'analepse' : i > anterior + 1 && anterior === idx[0] && idx[0] !== 0 && fab[i].minuto < fab[idx[0]].minuto ? 'analepse' : null;
    const modo = duracao[e.id] || duracaoPadrao;
    unidades.push({ evento: e.id, tipo: e.tipo, indiceFabula: i, modo, anacronia, iteracao: iguais.length > 1 ? iguais.map((j) => fab[j].id) : null, vez: 1, focalizador, distancia });
    for (let v = 2; v <= (frequencia[e.id] || 1); v++) unidades.push({ evento: e.id, tipo: e.tipo, indiceFabula: i, modo: 'repeticao', anacronia: null, iteracao: null, vez: v, focalizador, distancia });
    anterior = i;
  }
  // prolepse: quando o discurso começa depois do primeiro evento da fábula e o segundo volta, o primeiro é um salto à frente
  if (unidades.length > 1 && unidades[0].indiceFabula > unidades[1].indiceFabula) unidades[0].anacronia = 'prolepse';
  return { unidades, ordem: Array.isArray(ordem) ? 'dada' : ordem, focalizador, distancia };
}

// ── moldes por tipo de evento (o sujeito é sempre quem age ou sofre) ──
const FRASES = {
  mover: (n) => `${n.agente} chegou a ${n.local}`,
  pegar: (n) => `${n.agente} pegou ${n.objeto}`,
  largar: (n) => `${n.agente} largou ${n.objeto}`,
  abrir: (n) => `${n.agente} abriu ${n.objeto}`,
  fechar: (n) => `${n.agente} fechou ${n.objeto}`,
  ferir: (n) => `${n.agente} feriu ${n.paciente}`,
  morrer: (n) => `${n.paciente || n.agente} morreu`,
  curar: (n) => `${n.agente} cuidou de ${n.paciente}`,
  saber: (n) => `${n.agente} soube que ${n.fato}`,
  contar: (n) => `${n.agente} contou a ${n.paciente} que ${n.fato}`,
  escolher: (n) => `${n.agente} tomou uma decisão`,
  mudar_relacao: (n) => `${n.agente} mudou com ${n.paciente}`,
  pressao: (n) => `${n.agente} pressionou ${n.paciente}`,
  resolver_cena: (n) => `${n.agente} resolveu o que estava em aberto`,
};
const RADICAL = { mover: ['cheg', 'foi a', 'veio'], pegar: ['peg', 'apanh'], largar: ['larg', 'solt', 'deix'], abrir: ['abri', 'abert'], fechar: ['fech'], ferir: ['feri', 'machuc'], morrer: ['morr', 'mort'], curar: ['cuid', 'cur'], saber: ['soub', 'sabi'], contar: ['cont', 'diss'], escolher: ['decid', 'escolh'], mudar_relacao: ['mud'], pressao: ['pression'], resolver_cena: ['resolv'] };
const MARCA_ANACRONIA = { analepse: ['Antes disso,', 'Horas antes,', 'Mais cedo,'], prolepse: ['Mais tarde,', 'Depois se saberia:', 'No fim,'] };
const cap1 = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const contrairSimples = (t) => t.replace(/\b([Dd])e o\b/g, '$1o').replace(/\b([Dd])e a\b/g, '$1a').replace(/\ba o\b/g, 'ao').replace(/\ba a\b/g, 'à').replace(/\b([Ee])m o\b/g, (m, e) => (e === 'E' ? 'No' : 'no')).replace(/\b([Ee])m a\b/g, (m, e) => (e === 'E' ? 'Na' : 'na'));

/** O que o focalizador sabe do evento: viveu/viu, soube depois, ou nada. */
function acesso(N, ev, foc, fab) {
  if (!foc) return 'visto';
  if (ev.agente === foc || Object.values(ev.papeis || {}).includes(foc) || (ev.testemunhas || []).includes(foc)) return 'visto';
  // soube depois: alguém contou a ele, ou ele soube por outro meio, um evento posterior de saber/contar que o menciona
  const nomeAg = N.entidadePorId?.(ev.agente)?.nome;
  const posterior = fab.filter((x) => x.minuto >= ((ev.instante.dia || 0) * 1440 + (ev.instante.m || 0))).map((x) => N.eventoPorId(x.id)).find((x) => x && ['contar', 'saber'].includes(x.tipo) && (x.papeis.paciente === foc || x.papeis.agente === foc) && nomeAg && String(x.papeis.fato || '').includes(nomeAg) && (RADICAL[ev.tipo] || []).some((r) => String(x.papeis.fato).toLowerCase().includes(r)));
  return posterior ? 'soube' : 'ignora'; // o fato contado precisa nomear quem fez e o que fez ("Rui tinha pegado a chave" fala do pegar, não do largar)
}

/** Escreve o plano. Devolve { texto, unidades: [{ ..., texto, palavras }], ordemNarrativa, duracaoTextual, frequencia }. */
export function realizarDiscurso(plano, N, { fabula = null } = {}) {
  const fab = fabula || fabulaDe(N); const nome = (id) => (id == null ? null : N.entidadePorId?.(id)?.nome ?? String(id)); const total0 = N.totalEventos?.();
  const foc = plano.focalizador ? (String(plano.focalizador).startsWith('ent_') ? plano.focalizador : N.acharEntidade(plano.focalizador)) : null;
  const out = []; let k = 0;
  for (const u of plano.unidades) {
    const ev = N.eventoPorId(u.evento); const ac = acesso(N, ev, foc, fab);
    if (ac === 'ignora') { out.push({ ...u, acesso: ac, texto: '', palavras: 0 }); continue; }
    const p = Object.fromEntries(Object.entries(ev.papeis || {}).map(([r, v]) => [r, typeof v === 'string' && v.startsWith('ent_') ? nome(v) : v]));
    if (!p.agente && ev.agente) p.agente = nome(ev.agente);
    let base = FRASES[ev.tipo](p); let t;
    if (u.modo === 'elipse') t = `${cap1(['o tempo passou', 'nada mais se disse sobre isso por um tempo', 'seguiu-se um silêncio'][k++ % 3])}.`;
    else if (u.modo === 'repeticao') t = `${cap1(['mais uma vez, voltava aquilo: ', 'de novo a mesma cena: ', 'não saía da cabeça: '][(u.vez + k++) % 3])}${base}.`;
    else if (u.iteracao) t = `${cap1(u.iteracao.length === 2 ? 'duas vezes' : u.iteracao.length === 3 ? 'três vezes' : `${u.iteracao.length} vezes`)}, ${base}.`;
    else if (u.modo === 'sumario') t = `${cap1(['logo, ', 'depois, ', 'enfim, '][k++ % 3])}${base}.`;
    else if (u.modo === 'pausa') t = `${cap1(base)}. Por um momento, tudo ficou parado: o lugar, o ar, as mãos.`;
    else { // cena: o acontecimento por inteiro, com o tempo e (perto) a percepção do focalizador
      const quando = ev.instante.m != null ? `Eram ${String(Math.floor((ev.instante.m % 1440) / 60)).padStart(2, '0')}h${String(ev.instante.m % 60).padStart(2, '0')}. ` : '';
      const ver = plano.distancia === 'perto' && foc && ac === 'visto' ? ` ${nome(foc)} viu tudo de perto, sem desviar os olhos.` : ' Tudo se passou ali mesmo, sem pressa.';
      t = `${quando}${cap1(base)}.${ver}`;
    }
    if (ac === 'soube') t = `${nome(foc)} só ficaria sabendo depois: ${base}.`;
    if (u.anacronia) { const m = MARCA_ANACRONIA[u.anacronia][k++ % 3]; t = `${m} ${t.charAt(0).toLowerCase()}${t.slice(1)}`; }
    t = contrairSimples(t);
    out.push({ ...u, acesso: ac, texto: t, palavras: (t.match(/\S+/g) || []).length });
  }
  if (N.totalEventos && N.totalEventos() !== total0) throw new Error('realizarDiscurso emitiu evento: o discurso não pode mudar a fábula');
  const narrados = out.filter((x) => x.texto);
  const duracaoTextual = {}; const frequencia = {}; for (const x of narrados) { duracaoTextual[x.evento] = (duracaoTextual[x.evento] || 0) + x.palavras; frequencia[x.evento] = (frequencia[x.evento] || 0) + 1; for (const y of x.iteracao || []) if (y !== x.evento) frequencia[y] = (frequencia[y] || 0) + 1; }
  return { texto: narrados.map((x) => x.texto).join(' '), unidades: out, ordemNarrativa: narrados.map((x) => x.indiceFabula), duracaoTextual, frequencia, omitidos: out.filter((x) => !x.texto).map((x) => x.evento) };
}

/**
 * v4.55 · P15-C-01: a história em ordem canônica. Dentro de uma cena, a ordem em que a prosa conta acontecimentos
 * independentes é escolha do discurso, não da história; a ordem entre acontecimentos que mexem nas mesmas coisas
 * (o mesmo objeto, a mesma pessoa além do foco da cena) é da história e fica. Ordenação topológica estável: entre os
 * acontecimentos livres, vai primeiro o de menor chave de conteúdo (tipo, intenção, papéis por nome — sem ids).
 */
// o que cada acontecimento lê ou escreve: dois acontecimentos só têm ordem de história entre si se mexem na mesma coisa
const chavesDeEstado = (tipo, p) => {
  if (tipo === 'saber') return new Set([`sabe:${p.agente}:${p.fato}`]);
  if (tipo === 'mudar_relacao') return new Set([`rel:${[p.agente, p.paciente].sort().join('~')}`]);
  if (tipo === 'mudar_estado') return new Set([`est:${p.objeto}:${p.atributo}`, `obj:${p.objeto}`]);
  if (p.objeto && ['pegar', 'largar', 'abrir', 'fechar', 'mover_objeto', 'dar', 'receber'].includes(tipo)) return new Set([`obj:${p.objeto}`]);
  return new Set(Object.entries(p).filter(([x]) => !['local', 'lugar', 'fato'].includes(x)).map(([, v]) => 'ent:' + v));
};
export function historiaCanonica(N, { de = 1, ate = Infinity } = {}) {
  const nome = (v) => (typeof v === 'string' && v.startsWith('ent_') ? N.entidadePorId?.(v)?.nome ?? v : Array.isArray(v) ? v.map(nome).join('+') : String(v));
  const caps = []; if (N.eventosDoCapitulo) { for (let c = de; c <= ate; c++) { const l = N.eventosDoCapitulo(c); if (!l || (!l.length && c > de && !N.eventosDoCapitulo(c + 1)?.length)) break; caps.push(...l); } } else caps.push(...(N.eventos || []).filter((e) => e.instante.cap >= de && e.instante.cap <= ate));
  const evs = caps.filter((e) => e.estadoAcao !== 'cancelada');
  const cenas = []; let atual = null;
  for (const e of evs) { const k = `${e.instante.cap}|${e.instante.cena}`; if (!atual || atual.k !== k) cenas.push((atual = { k, l: [] })); atual.l.push(e); }
  const out = [];
  for (const { k, l } of cenas) {
    const itens = l.map((e) => { const p = Object.entries(e.papeis || {}).map(([x, v]) => [x, nome(v)]).sort((a, b) => (a[0] < b[0] ? -1 : 1)); return { e, chave: `${e.tipo}:${e.intencao ?? ''}:${p.map(([x, v]) => x + '=' + v).join(',')}`, part: chavesDeEstado(e.tipo, Object.fromEntries(p)) }; });
    const freq = new Map(); for (const it of itens) for (const v of it.part) freq.set(v, (freq.get(v) || 0) + 1);
    const foco = new Set([...freq].filter(([v, n]) => v.startsWith('ent:') && n > itens.length / 2).map(([v]) => v)); // o foco da cena (quem aparece em quase tudo) não ordena nada sozinho
    const dep = itens.map(() => new Set()); // dep[j]: quem precisa vir antes de j
    for (let j = 0; j < itens.length; j++) for (let i = 0; i < j; i++) { if (itens[i].e.tipo === itens[j].e.tipo && itens[i].chave.split(':')[1] === itens[j].chave.split(':')[1] && itens[i].e.tipo === 'escolher') { dep[j].add(i); continue; } for (const v of itens[j].part) if (!foco.has(v) && itens[i].part.has(v)) { dep[j].add(i); break; } }
    const feito = new Set();
    while (feito.size < itens.length) { let m = -1; for (let j = 0; j < itens.length; j++) if (!feito.has(j) && [...dep[j]].every((i) => feito.has(i)) && (m < 0 || itens[j].chave < itens[m].chave)) m = j; feito.add(m); out.push(`${k}|${itens[m].chave}`); }
  }
  return out;
}
/** Hash da história em ordem canônica: igual quando acontece o mesmo, ainda que contado em outra ordem. */
export const hashHistoria = (N, op) => { let h = 2166136261; for (const ch of historiaCanonica(N, op).join('\n')) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return (h >>> 0).toString(16); };
