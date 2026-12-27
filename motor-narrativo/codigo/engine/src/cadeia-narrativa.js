/**
 * Motor narrativo — CA-A02 e CA-A03: a cadeia causal narrativa (análise em docs/desenvolvimento/ANALISE_CADEIA_CAUSAL.md).
 *
 * gatilho → percepção → avaliação → motivo → objetivo → [conflito antecipado] → plano → ação → [conflito encontrado]
 *   → desfecho → resultado → consequências → reação; cada consequência pode ser o gatilho de outra cadeia.
 *
 * `validarCadeia(cadeia)` confere a forma: etapas obrigatórias, ordem parcial, motivo com raiz na disposição (ninguém quer
 * algo do nada), desfecho de Swain, consequência com dimensão e prazo, e nenhuma cadeia sendo gatilho de si mesma.
 * `validarRede(cadeias)` confere as ligações entre cadeias (consequência de uma = gatilho de outra).
 * `explicarEvento(N, id, ctx)` monta a cadeia de um evento real do diário com o que o motor registrou; o que o diário não
 * registra entra como inferido (com a regra usada) ou ausente (com o motivo), nunca como fato. Módulo sem estado.
 */
import { RAIZES } from './porques.js';
import { DIMENSOES } from './causal.js';

export const ETAPAS = Object.freeze(['gatilho', 'percepcao', 'avaliacao', 'motivo', 'objetivo', 'conflito', 'plano', 'acao', 'desfecho', 'resultado', 'consequencias', 'reacao']);
export const ETAPAS_OBRIGATORIAS = Object.freeze(['gatilho', 'percepcao', 'avaliacao', 'motivo', 'objetivo', 'acao', 'desfecho', 'resultado']);
export const NOME_ETAPA = Object.freeze({ gatilho: 'gatilho', percepcao: 'percepção e crença', avaliacao: 'avaliação e emoção', motivo: 'motivo', objetivo: 'objetivo', conflito: 'conflito', plano: 'plano e escolha do meio', acao: 'ação', desfecho: 'desfecho', resultado: 'resultado', consequencias: 'consequências', reacao: 'reação e revisão' });
export const DESFECHOS = Object.freeze(['sim', 'nao', 'simMas', 'naoEPior']);
export const NIVEIS_OBJETIVO = Object.freeze(['ser', 'projeto', 'programa', 'sequencia']);
export const MOMENTOS_CONFLITO = Object.freeze(['antecipado', 'encontrado']);
export const TIPOS_CONFLITO = Object.freeze(['interno', 'pessoal', 'social', 'mundo']);
export const PRAZOS = Object.freeze(['imediato', 'adiado']);
export const REVISOES = Object.freeze(['manter', 'trocarMeio', 'adiar', 'desistir', 'mudarObjetivo', 'concluir']);
/* posição de cada etapa na ordem; o conflito antecipado fica entre objetivo e plano, o encontrado entre ação e desfecho */
const POS = { gatilho: 0, percepcao: 1, avaliacao: 2, motivo: 3, objetivo: 4, 'conflito:antecipado': 5, plano: 6, acao: 7, 'conflito:encontrado': 8, desfecho: 9, resultado: 10, consequencias: 11, reacao: 12 };
const chave = (n) => (n.etapa === 'conflito' ? 'conflito:' + n.momento : n.etapa);

/** Cadeia: { id?, nos: [{ etapa, texto, ...campos da etapa }] }. Devolve { ok, erros: [texto] }. */
export function validarCadeia(cadeia) {
  const erros = []; const nos = Array.isArray(cadeia?.nos) ? cadeia.nos : null;
  if (!nos) return { ok: false, erros: ['cadeia sem lista de nós'] };
  const vistas = new Set();
  nos.forEach((n, i) => {
    if (!ETAPAS.includes(n?.etapa)) { erros.push(`nó ${i}: etapa desconhecida "${n?.etapa}"`); return; }
    if (n.etapa !== 'consequencias' && !(typeof n.texto === 'string' && n.texto.trim())) erros.push(`nó ${i} (${n.etapa}): sem texto`);
    if (n.etapa === 'conflito' && !MOMENTOS_CONFLITO.includes(n.momento)) erros.push(`nó ${i}: conflito sem momento (antecipado ou encontrado)`);
    if (n.etapa === 'conflito' && n.tipo && !TIPOS_CONFLITO.includes(n.tipo)) erros.push(`nó ${i}: tipo de conflito desconhecido "${n.tipo}"`);
    const k = chave(n); if (vistas.has(k)) erros.push(`etapa repetida: ${k}`); vistas.add(k);
    if (n.etapa === 'motivo' && !RAIZES.includes(n.raiz)) erros.push(`motivo sem raiz na disposição (${RAIZES.join(', ')}): "${n.raiz ?? ''}"`);
    if (n.etapa === 'objetivo' && n.nivel && !NIVEIS_OBJETIVO.includes(n.nivel)) erros.push(`objetivo com nível desconhecido "${n.nivel}"`);
    if (n.etapa === 'desfecho' && !DESFECHOS.includes(n.valor)) erros.push(`desfecho fora de ${DESFECHOS.join(' / ')}: "${n.valor}"`);
    if (n.etapa === 'consequencias') {
      if (!Array.isArray(n.itens)) erros.push('consequências sem lista de itens');
      else n.itens.forEach((c, j) => {
        if (!(typeof c.texto === 'string' && c.texto.trim())) erros.push(`consequência ${j}: sem texto`);
        if (!DIMENSOES.includes(c.dimensao)) erros.push(`consequência ${j}: dimensão fora de ${DIMENSOES.join(', ')}`);
        if (!PRAZOS.includes(c.prazo)) erros.push(`consequência ${j}: prazo fora de ${PRAZOS.join(' / ')}`);
        if (c.gatilhoDe && cadeia.id && c.gatilhoDe === cadeia.id) erros.push(`consequência ${j}: a cadeia não pode ser gatilho de si mesma`);
      });
    }
    if (n.etapa === 'reacao' && n.revisao && !REVISOES.includes(n.revisao)) erros.push(`revisão desconhecida "${n.revisao}"`);
  });
  for (const e of ETAPAS_OBRIGATORIAS) if (!nos.some((n) => n.etapa === e)) erros.push(`falta a etapa obrigatória: ${NOME_ETAPA[e]}`);
  const ord = nos.filter((n) => ETAPAS.includes(n?.etapa)).map((n) => POS[chave(n)]).filter((p) => p != null);
  for (let i = 1; i < ord.length; i++) if (ord[i] < ord[i - 1]) { const a = nos[i - 1], b = nos[i]; erros.push(`ordem: ${NOME_ETAPA[b.etapa]} não pode vir depois de ${NOME_ETAPA[a.etapa]}`); break; }
  return { ok: erros.length === 0, erros };
}

/** Rede de cadeias ligadas por consequência → gatilho. Confere ids, alvos existentes e o gatilho do alvo apontando de volta. */
export function validarRede(cadeias) {
  const erros = []; const por = new Map();
  for (const c of cadeias || []) { if (!c?.id) { erros.push('cadeia sem id'); continue; } if (por.has(c.id)) erros.push(`id repetido: ${c.id}`); por.set(c.id, c); const v = validarCadeia(c); for (const e of v.erros) erros.push(`${c.id}: ${e}`); }
  for (const c of por.values()) for (const n of c.nos) if (n.etapa === 'consequencias') for (const it of n.itens || []) if (it.gatilhoDe) {
    const alvo = por.get(it.gatilhoDe); if (!alvo) { erros.push(`${c.id}: consequência aponta para cadeia inexistente ${it.gatilhoDe}`); continue; }
    const g = alvo.nos.find((x) => x.etapa === 'gatilho'); if (g?.vemDe !== c.id) erros.push(`${it.gatilhoDe}: o gatilho não diz que vem de ${c.id}`);
  }
  return { ok: erros.length === 0, erros };
}

/* tipo de objetivo do motor → primitivo (G0) mais provável, emoção típica e raiz do motivo; usado só como inferência marcada */
const POR_TIPO_OBJETIVO = {
  ameaca: { primitivo: 'ameaca', emocao: 'medo', raiz: 'pressao' }, promessa: { primitivo: 'obrigacao', emocao: 'compromisso', raiz: 'valor' },
  necessidade: { primitivo: 'privacao', emocao: 'aflição', raiz: 'necessidade' }, objetivo: { primitivo: 'oportunidade', emocao: 'esperança', raiz: 'identidade' },
};
const DESFECHO_DO_MOTOR = { sim: 'sim', nao: 'nao', simMas: 'simMas', 'sim, mas': 'simMas', naoEPior: 'naoEPior', 'não, e pior': 'naoEPior', 'nao, e pior': 'naoEPior' };
const REVISAO_DO_ESTADO = { frustrado: 'desistir', abandonado: 'desistir', substituido: 'mudarObjetivo', alterado: 'trocarMeio', concluido: 'concluir', cumprido: 'concluir', ativo: 'manter', andamento: 'manter', adiado: 'adiar' };
const ESCALA_NIVEL = { longo: 'projeto', medio: 'programa', curto: 'sequencia' };

/**
 * Cadeia de um evento do diário (núcleo N: eventos, entidadePorId). ctx: { objetivos: lista de objetivos da obra (opcional) }.
 * Cada nó traz `origem`: 'registrada' (vem do diário), 'inferida' (com `regra`) ou 'ausente' (com `motivo`).
 */
export function explicarEvento(N, id, { objetivos = [] } = {}) {
  const evs = N.eventos; const ev = evs.find((e) => e.id === id); if (!ev) throw new Error(`evento ${id} não existe`);
  const nome = (eid) => N.entidadePorId?.(eid)?.nome ?? eid;
  /* uma consequência é explicada pela ação que a causou */
  const acao = ev.tipo === 'consequencia' ? evs.find((e) => (ev.causas || []).includes(e.id) && e.papeis?.objetivo) || ev : ev;
  const objId = acao.papeis?.objetivo; const objEnt = objId ? N.entidadePorId?.(objId) : null;
  const objInfo = objEnt?.chave ? objetivos.find((o) => 'obj_' + o.id === objEnt.chave) : null;
  const tipoObj = objInfo?.tipo || 'objetivo'; const regraTipo = POR_TIPO_OBJETIVO[tipoObj] || POR_TIPO_OBJETIVO.objetivo;
  const criadoEm = objEnt?.criadoEm; const mesmaCena = (e) => criadoEm && e.instante.cap === criadoEm.cap && e.instante.cena === criadoEm.cena;
  const nos = [];
  /* o objetivo nasce no primeiro evento que o persegue; o gatilho é o último acontecimento da história antes disso que não
     seja o próprio plano de cena nem movimento do agente (chegada de alguém, notícia, relação que mudou, consequência…) */
  const persegue = (e) => objEnt && (e.papeis?.objetivo === objId || e.intencao === objEnt.nome);
  const nasce = evs.find(persegue)?.seq ?? acao.seq;
  const causasAcao = (acao.causas || []).map((c) => evs.find((e) => e.id === c)).filter(Boolean).sort((a, b) => a.seq - b.seq);
  const ehGatilho = (e) => e.seq < nasce && e.fonte !== 'plano de cena' && !(e.agente === acao.agente && ['mover', 'pegar', 'largar'].includes(e.tipo)) && e.tipo !== 'objetivo';
  const g = [...evs].reverse().find((e) => ehGatilho(e) && (!criadoEm || e.instante.cap === criadoEm.cap)) || causasAcao[0];
  const PRIM = { viver_fora_de_cena: 'encontro', iniciar_cena: 'encontro', saber: 'revelacao', mudar_relacao: 'mudancaDeStatus', consequencia: 'perda', resolver_cena: 'mudancaDeStatus', ferir: 'ameaca', morrer: 'perda', agir_fora_de_cena: 'ameaca', fundar_organizacao: 'mudancaDeStatus', admitir_membro: 'encontro', decisao_coletiva: 'obrigacao' };
  nos.push(g ? { etapa: 'gatilho', texto: (g.agente && g.agente !== acao.agente ? nome(g.agente) + ': ' : '') + (g.intencao || g.tipo), evento: g.id, agenteDoGatilho: g.agente ? nome(g.agente) : null, primitivo: PRIM[g.tipo] || regraTipo.primitivo, origem: 'registrada', regra: 'último acontecimento antes do objetivo nascer' }
    : { etapa: 'gatilho', texto: 'não registrado', origem: 'ausente', motivo: 'o diário não guarda o que levou ao objetivo' });
  const agente = acao.agente; const cenaComOutro = evs.find((e) => e.seq <= acao.seq && e.seq >= nasce && e.tipo === 'iniciar_cena' && (e.testemunhas || []).includes(agente));
  const viu = g && (g.agente === agente || (g.testemunhas || []).includes(agente) || (g.local && g.local === acao.local));
  nos.push(cenaComOutro ? { etapa: 'percepcao', texto: `${nome(agente)} está na cena com ${(cenaComOutro.testemunhas || []).filter((t) => t !== agente).map(nome).join(', ') || 'ninguém'}`, evento: cenaComOutro.id, origem: 'registrada' }
    : { etapa: 'percepcao', texto: viu ? `${nome(agente)} estava lá ou soube` : 'não registrado', origem: viu ? 'inferida' : 'ausente', ...(viu ? { regra: 'agente, testemunha ou mesmo lugar do gatilho' } : { motivo: 'nenhum registro de que o agente soube' }) });
  nos.push({ etapa: 'avaliacao', texto: regraTipo.emocao, origem: 'inferida', regra: `tipo de objetivo "${tipoObj}"` });
  /* motivo: o objetivo de cima na hierarquia (pai, avô…), que é o porquê registrado deste objetivo */
  const subir = []; for (let o2 = objInfo, k = 0; o2?.pai && k < 6; k++) { o2 = objetivos.find((x) => x.id === o2.pai); if (o2) subir.push(o2); }
  const topo = subir.at(-1); const raizTopo = POR_TIPO_OBJETIVO[topo?.tipo]?.raiz || regraTipo.raiz;
  nos.push(subir.length ? { etapa: 'motivo', texto: subir.map((x) => x.descricao).join(' ← '), raiz: raizTopo, origem: 'registrada', regra: `objetivos de cima registrados; raiz pelo tipo "${topo.tipo}"` }
    : { etapa: 'motivo', texto: objInfo?.chave ? `${objInfo.chave} (${tipoObj})` : `objetivo do tipo ${tipoObj}`, raiz: regraTipo.raiz, origem: 'inferida', regra: `raiz do tipo de objetivo "${tipoObj}"` });
  nos.push(objEnt ? { etapa: 'objetivo', texto: objEnt.nome, evento: evs.find((e) => e.tipo === 'objetivo' && e.papeis?.objetivo === objId)?.id ?? null, nivel: ESCALA_NIVEL[objInfo?.escala] || 'sequencia', origem: 'registrada' }
    : { etapa: 'objetivo', texto: acao.intencao || 'não registrado', origem: acao.intencao ? 'registrada' : 'ausente', ...(acao.intencao ? {} : { motivo: 'ação sem objetivo' }) });
  const plano = causasAcao.find((e) => e.tipo === 'escolher' && e.agente === agente);
  if (plano) nos.push({ etapa: 'plano', texto: `${plano.papeis.escolhida}${plano.papeis.descartada ? ' em vez de ' + plano.papeis.descartada : ''}`, evento: plano.id, origem: 'registrada' });
  nos.push({ etapa: 'acao', texto: acao.intencao || acao.tipo, evento: acao.id, origem: 'registrada' });
  const desf = DESFECHO_DO_MOTOR[acao.papeis?.resultado];
  if (desf && desf !== 'sim') nos.push({ etapa: 'conflito', momento: 'encontrado', tipo: (acao.testemunhas || []).length ? 'pessoal' : 'mundo', texto: 'a tentativa encontrou resistência', origem: 'inferida', regra: 'desfecho diferente de sim' });
  nos.push(desf ? { etapa: 'desfecho', valor: desf, texto: acao.papeis.resultado, origem: 'registrada' } : { etapa: 'desfecho', valor: 'sim', texto: 'ação confirmada', origem: 'inferida', regra: 'evento confirmado sem resultado declarado' });
  nos.push({ etapa: 'resultado', texto: (acao.efeitos || []).map((f) => `${f.tipo}${f.valor != null ? ' ' + f.valor : ''}`).join('; ') || 'sem efeito de estado', origem: 'registrada' });
  const filhos = evs.filter((e) => (e.causas || []).includes(acao.id));
  nos.push({ etapa: 'consequencias', itens: filhos.map((e) => ({ texto: `${e.tipo}${e.papeis?.papel ? ' (' + e.papeis.papel + ')' : ''}`, evento: e.id, dimensao: e.tipo === 'mudar_relacao' ? 'relacional' : e.tipo === 'saber' ? 'informacional' : 'narrativa', prazo: e.instante.cap === acao.instante.cap ? 'imediato' : 'adiado' })), origem: 'registrada' });
  const depois = objId ? evs.filter((e) => e.tipo === 'objetivo' && e.papeis?.objetivo === objId && e.seq > acao.seq).at(-1) : null;
  if (depois) nos.push({ etapa: 'reacao', texto: `objetivo ${depois.papeis.estado}`, revisao: REVISAO_DO_ESTADO[depois.papeis.estado] || 'manter', evento: depois.id, origem: 'registrada' });
  const cadeia = { id: 'cadeia:' + acao.id, evento: id, nos };
  const contagem = nos.reduce((a, n) => ((a[n.origem] = (a[n.origem] || 0) + 1), a), {});
  return { cadeia, validacao: validarCadeia(cadeia), contagem };
}

/** Texto de leitura da cadeia, uma etapa por linha. */
export function lerCadeiaNarrativa(cadeia) {
  return cadeia.nos.map((n) => `${NOME_ETAPA[n.etapa]}${n.etapa === 'conflito' ? ' (' + n.momento + ')' : ''}: ${n.etapa === 'consequencias' ? (n.itens.map((c) => c.texto).join(', ') || 'nenhuma') : n.texto}${n.origem && n.origem !== 'registrada' ? ` [${n.origem}]` : ''}`).join('\n');
}
