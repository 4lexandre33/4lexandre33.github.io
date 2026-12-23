import { opcaoDoObjetivo } from './criterios.js';
/**
 * Motor narrativo — v4.36 · P05-G: agentes coletivos (organizações, clãs, conselhos, facções).
 *
 * Tudo entra por eventos (o histórico reconstrói), num campo do estado criado só quando usado: E.orgs[nome].
 *  - G-01: a organização tem líder, membros com posto e peso, conselho e uma regra de decisão própria — 'lider' (decide
 *    o líder), 'voto' (maioria ponderada dos membros) ou 'conselho' (maioria do conselho; empate, decide o líder).
 *    `decidirColetivo` aplica a regra às opiniões e emite 'decisao_coletiva' com os votos.
 *  - G-02: recursos, territórios e reputação mudam só por operadores da organização. Contribuir tira do membro e põe no
 *    caixa (a soma membros + caixa se conserva); gastar sai do caixa com motivo.
 *  - G-03: membros formam facção em torno de alguém; com mais da metade do peso, a facção derruba o líder. Sem apoio, a
 *    tentativa é recusada pelo núcleo e registrada. A troca guarda as causas (os eventos que motivaram a facção).
 */

export const PESO_POSTO = { lider: 2, conselheiro: 1.5, membro: 1, recruta: 0.5 };
const org = (E, nome) => E.orgs?.[nome] || null;

/** Redutor: muda E.orgs conforme a operação do evento (efeito 'org'). Puro sobre E. */
export function aplicarColetivo(E, op, p, ev) {
  const O = (E.orgs ||= {}); const cap = ev.instante?.cap ?? null; const nome = p.organizacao;
  if (op === 'fundar') { O[nome] = { nome, regra: p.regra || 'lider', lider: p.agente, membros: { [p.agente]: { posto: 'lider', desde: cap, faccao: null } }, conselho: [], recursos: 0, territorios: [], reputacao: 0, faccoes: {}, lideres: [{ lider: p.agente, desde: cap, evento: ev.id, como: 'fundação' }], decisoes: 0 }; return; }
  const o = O[nome]; if (!o) return;
  switch (op) {
    case 'admitir': o.membros[p.paciente] = { posto: p.posto || 'membro', desde: cap, faccao: null }; break;
    case 'conselho': if (o.membros[p.paciente] && !o.conselho.includes(p.paciente)) { o.conselho.push(p.paciente); o.membros[p.paciente].posto = 'conselheiro'; } break;
    case 'sair': delete o.membros[p.paciente]; o.conselho = o.conselho.filter((x) => x !== p.paciente); break;
    case 'decisao': o.decisoes++; break;
    case 'contribuir': o.recursos = +(o.recursos + (Number(p.valor) || 0)).toFixed(4); break;
    case 'gastar': o.recursos = +(o.recursos - (Number(p.valor) || 0)).toFixed(4); break;
    case 'conquistar': if (!o.territorios.includes(p.local)) o.territorios.push(p.local); break;
    case 'perder': o.territorios = o.territorios.filter((x) => x !== p.local); break;
    case 'reputacao': o.reputacao = +(o.reputacao + (Number(p.valor) || 0)).toFixed(4); break;
    case 'faccao': o.faccoes[p.agente] = { lider: p.agente, motivo: p.motivo || null, desde: cap, evento: ev.id, causas: [...(ev.causas || [])] }; if (o.membros[p.agente]) o.membros[p.agente].faccao = p.agente; break;
    case 'aderir': if (o.membros[p.paciente] && o.faccoes[p.agente]) o.membros[p.paciente].faccao = p.agente; break;
    case 'derrubar': {
      const f = o.faccoes[p.agente]; const velho = o.lider;
      if (o.membros[velho]) o.membros[velho].posto = 'membro';
      o.lider = p.agente; o.membros[p.agente].posto = 'lider';
      o.lideres.push({ lider: p.agente, desde: cap, evento: ev.id, como: 'derrubada', derrubado: velho, motivo: f?.motivo || null, causas: [...new Set([...(f?.causas || []), f?.evento, ...(ev.causas || [])].filter(Boolean))] });
      delete o.faccoes[p.agente]; for (const m of Object.values(o.membros)) m.faccao = null; break;
    }
  }
}

/** Peso de um membro (posto). */
const peso = (m) => PESO_POSTO[m.posto] ?? 1;
/** Apoio da facção de `lider` na organização: fração do peso total dos membros. */
export function apoioDaFaccao(E, nome, lider) {
  const o = org(E, nome); if (!o) return 0; let total = 0, a = 0;
  for (const [id, m] of Object.entries(o.membros)) { if (id === o.lider) continue; total += peso(m); if (m.faccao === lider) a += peso(m); } // o líder atual não vota contra si
  return total ? +(a / total).toFixed(4) : 0;
}

/** Operadores do núcleo (registrados junto com as ações). */
export const ACOES_COLETIVAS = {
  fundar_organizacao: { pre: [{ tipo: 'vivo', sujeito: '$agente' }], efe: [{ tipo: 'org', objeto: 'fundar' }] },
  admitir_membro: { pre: [{ tipo: 'vivo', sujeito: '$paciente' }], efe: [{ tipo: 'org', objeto: 'admitir' }] },
  nomear_conselheiro: { pre: [{ tipo: 'membro', sujeito: '$paciente', objeto: '$organizacao' }], efe: [{ tipo: 'org', objeto: 'conselho' }] },
  deixar_organizacao: { pre: [], efe: [{ tipo: 'org', objeto: 'sair' }] },
  decisao_coletiva: { pre: [], efe: [{ tipo: 'org', objeto: 'decisao' }] },
  contribuir: { pre: [{ tipo: 'membro', sujeito: '$agente', objeto: '$organizacao' }, { tipo: 'saldo', sujeito: '$agente', valor: '$valor' }], efe: [{ tipo: 'incrementa', sujeito: '$agente', objeto: 'dinheiro', valor: '$valor', fator: -1 }, { tipo: 'org', objeto: 'contribuir' }] },
  gastar_recurso: { pre: [{ tipo: 'caixa', objeto: '$organizacao', valor: '$valor' }], efe: [{ tipo: 'org', objeto: 'gastar' }] },
  conquistar_territorio: { pre: [], efe: [{ tipo: 'org', objeto: 'conquistar' }] },
  perder_territorio: { pre: [], efe: [{ tipo: 'org', objeto: 'perder' }] },
  reputacao_organizacao: { pre: [], efe: [{ tipo: 'org', objeto: 'reputacao' }] },
  formar_faccao: { pre: [{ tipo: 'membro', sujeito: '$agente', objeto: '$organizacao' }], efe: [{ tipo: 'org', objeto: 'faccao' }] },
  aderir_faccao: { pre: [{ tipo: 'membro', sujeito: '$paciente', objeto: '$organizacao' }], efe: [{ tipo: 'org', objeto: 'aderir' }] },
  derrubar_lider: { pre: [{ tipo: 'apoio_faccao', sujeito: '$agente', objeto: '$organizacao' }], efe: [{ tipo: 'org', objeto: 'derrubar' }], falha: [] },
};

/** Condições novas (o núcleo chama com o estado já com o que está pendente). */
export function checarColetivo(E, tipo, s, o, valor) {
  if (tipo === 'membro') return !!org(E, o)?.membros?.[s];
  if (tipo === 'saldo') return (Number(E.estado?.[s]?.dinheiro) || 0) >= (Number(valor) || 0);
  if (tipo === 'caixa') return (org(E, o)?.recursos ?? 0) >= (Number(valor) || 0);
  if (tipo === 'apoio_faccao') return !!org(E, o)?.faccoes?.[s] && apoioDaFaccao(E, o, s) > 0.5;
  return true;
}

/**
 * G-01: a organização decide pela regra dela. opinioes: { chaveOuId: 'sim' | 'nao' }. Emite 'decisao_coletiva' com os votos
 * e devolve { resultado, regra, votos, placar, evento }.
 */
export function decidirColetivo(N, nome, proposta, opinioes = {}, { causas = [] } = {}) {
  const E = N.estadoInterno; const o = org(E, nome); if (!o) throw new Error(`organização desconhecida: ${nome}`);
  const op = new Map(Object.entries(opinioes).map(([k, v]) => [N.acharEntidade(k) ?? k, v]));
  const nomeDe = (id) => N.entidadePorId(id)?.nome ?? id;
  let resultado, votos = [], placar = { sim: 0, nao: 0 };
  const votar = (ids, pesar) => { for (const id of ids) { const v = op.get(id); if (v !== 'sim' && v !== 'nao') continue; const w = pesar ? peso(o.membros[id]) : 1; placar[v] = +(placar[v] + w).toFixed(4); votos.push({ quem: nomeDe(id), voto: v, peso: w }); } };
  if (o.regra === 'lider') { resultado = op.get(o.lider) === 'sim' ? 'sim' : 'nao'; votos.push({ quem: nomeDe(o.lider), voto: resultado, peso: 1 }); placar[resultado] = 1; }
  else if (o.regra === 'voto') { votar(Object.keys(o.membros), true); resultado = placar.sim > placar.nao ? 'sim' : 'nao'; } // empate: fica como está
  else { votar(o.conselho, false); resultado = placar.sim > placar.nao ? 'sim' : placar.nao > placar.sim ? 'nao' : (op.get(o.lider) === 'sim' ? 'sim' : 'nao'); if (placar.sim === placar.nao) votos.push({ quem: nomeDe(o.lider), voto: resultado, peso: 0, desempate: true }); }
  const evento = N.emitir('decisao_coletiva', { organizacao: nome, proposta, resultado, regra: o.regra }, { causas, intencao: `${nome} decide: ${proposta} → ${resultado}` });
  return { resultado, regra: o.regra, votos, placar, evento };
}

/** Retrato de uma organização (nomes em vez de IDs). */
export function organizacao(N, nome) {
  const o = org(N.estadoInterno, nome); if (!o) return null; const n = (id) => N.entidadePorId(id)?.nome ?? id;
  return { nome, regra: o.regra, lider: n(o.lider), membros: Object.entries(o.membros).map(([id, m]) => ({ nome: n(id), posto: m.posto, peso: peso(m), faccao: m.faccao ? n(m.faccao) : null })), conselho: o.conselho.map(n), recursos: o.recursos, territorios: o.territorios.map(n), reputacao: o.reputacao, faccoes: Object.values(o.faccoes).map((f) => ({ lider: n(f.lider), motivo: f.motivo, apoio: apoioDaFaccao(N.estadoInterno, nome, f.lider) })), lideres: o.lideres.map((l) => ({ ...l, lider: n(l.lider), derrubado: l.derrubado ? n(l.derrubado) : undefined })), decisoes: o.decisoes };
}

// ───────── P18-H-01 (seção 151): coletivos decidindo na geração ─────────

/** A regra de decisão de cada tipo de coletivo (o universo pode dar a sua em `faccao.regra`). */
export const REGRA_DO_TIPO = Object.freeze({ família: 'lider', familia: 'lider', clã: 'lider', seita: 'lider', exército: 'lider', escola: 'conselho', conselho: 'conselho', guilda: 'voto', aldeia: 'voto', vila: 'voto', bando: 'voto' });
/** P18-H-02: a ideologia padrão de cada tipo (valores que o grupo preza, −10..10); o universo pode dar a sua em `faccao.ideologia`. */
export const IDEOLOGIA_DO_TIPO = Object.freeze({ família: { lealdade: 8, tradicao: 7 }, familia: { lealdade: 8, tradicao: 7 }, clã: { lealdade: 8, tradicao: 8, obediencia: 6 }, escola: { disciplina: 7, cuidado: 5 }, seita: { obediencia: 8, ideal: 9 }, guilda: { contrato: 8, prosperidade: 6 }, aldeia: { cuidado: 7, tradicao: 5 }, conselho: { justica: 7, tradicao: 6 } });

/**
 * Membro × grupo (seção 151): o membro age contra uma decisão do grupo só se o motivo dele for mais forte que o que o
 * prende ao grupo. Motivo do membro: o quanto ele acha a decisão pior que a alternativa (pela própria avaliação) e o
 * choque entre os valores dele e a ideologia do grupo. O que prende: a lealdade (ao grupo e ao líder), o dever e a
 * coerção do grupo (o medo do líder). Devolve { age, forcaMembro, forcaGrupo, motivo, partes }.
 */
export function membroContraGrupo({ desvantagem = 0, choqueIdeologico = 0, lealdade = 0, medoDoLider = 0, dever = 0 } = {}) {
  const c = (x) => Math.max(0, Math.min(1, x)); const r = (x) => +x.toFixed(3);
  const fm = r(c(desvantagem) * 0.7 + c(choqueIdeologico) * 0.5); const fg = r(0.25 + 0.35 * c(lealdade) + 0.2 * c(medoDoLider) + 0.2 * c(dever));
  const partes = { membro: { desvantagem: r(c(desvantagem) * 0.7), ideologia: r(c(choqueIdeologico) * 0.5) }, grupo: { base: 0.25, lealdade: r(0.35 * c(lealdade)), coercao: r(0.2 * c(medoDoLider)), dever: r(0.2 * c(dever)) } };
  const age = fm > fg;
  return { age, forcaMembro: fm, forcaGrupo: fg, partes, motivo: age ? `o motivo dele (${fm}) pesou mais que o que o prende ao grupo (${fg})` : `cumpriu: o que o prende ao grupo (${fg}) pesou mais que o motivo dele (${fm})` };
}

/** O que um coletivo costuma pôr em votação, por categoria do objetivo (o texto da proposta e a categoria da ação). */
export const PROPOSTAS_COLETIVAS = Object.freeze([
  { categoria: 'politica', texto: 'aumentar a influência sobre os outros' },
  { categoria: 'cuidado', texto: 'proteger os próprios membros' },
  { categoria: 'social', texto: 'trazer gente nova para o grupo' },
  { categoria: 'treino', texto: 'preparar os mais novos' },
  { categoria: 'investigar', texto: 'descobrir o que os rivais planejam' },
  { categoria: 'violencia', texto: 'agir contra quem ameaça o grupo' },
  { categoria: 'ideal', texto: 'avançar a causa do grupo' },
]);
const CATEGORIA_DO_OBJETIVO = (txt) => (/poder|influ|controlar|herdeiro|domin/i.test(txt) ? 'politica' : /formar|ensinar|treinar/i.test(txt) ? 'treino' : /mudar|causa|mundo|ideal/i.test(txt) ? 'ideal' : /proteger|cuidar/i.test(txt) ? 'cuidado' : 'social');

/**
 * Os coletivos de uma obra: fundados no núcleo a partir das facções do universo e decidindo a cada capítulo pela própria
 * regra (líder, voto ou conselho), com a opinião de cada membro dada pela avaliação dele (AG.avaliar: critérios e
 * pesos do próprio agente). Em cena quando membros estão presentes; fora de cena, senão. Cada decisão é um evento
 * `decisao_coletiva` com votos, placar e a causa (o objetivo do coletivo e, quando houver, o acontecimento que a pediu).
 * `aoDecidir(org, decisao, proposta, cap)` deixa quem chama transformar a decisão em consequência (experimento).
 */
export function criarColetivosNaObra(N, AG, faccoes = [], { aoDecidir = null, limiarSim = 0.5 } = {}) {
  const orgs = []; const registro = []; const conflitos = []; const cont = { decisoes: 0, emCena: 0, foraDeCena: 0, porRegra: {}, sim: 0, nao: 0 };
  function iniciar(cap = 1) {
    for (const f of faccoes || []) {
      const membros = (f.membros || []).filter((m) => AG.A[m]); if (!membros.length) continue;
      const regra = f.regra || REGRA_DO_TIPO[f.tipo] || 'voto'; const lider = f.lider && membros.includes(f.lider) ? f.lider : membros[0];
      N.emitir('fundar_organizacao', { agente: lider, organizacao: f.nome, regra }, { intencao: `${f.nome} (${f.tipo || 'grupo'}): ${f.objetivo || ''}` });
      for (const m of membros) if (m !== lider) N.emitir('admitir_membro', { paciente: m, organizacao: f.nome }, { intencao: `${f.nome} conta com mais um` });
      if (regra === 'conselho') for (const m of membros) N.emitir('nomear_conselheiro', { paciente: m, organizacao: f.nome }, { intencao: `conselho de ${f.nome}` });
      const categoria = CATEGORIA_DO_OBJETIVO(f.objetivo || ''); orgs.push({ id: f.id, nome: f.nome, tipo: f.tipo || 'grupo', objetivo: f.objetivo || '', membros, regra, lider, categoria, motivos: { missao: f.missao || f.objetivo || '', interesse: f.interesse || categoria, ideologia: { ...(f.ideologia || IDEOLOGIA_DO_TIPO[f.tipo] || {}) } } });
    }
    return orgs.length;
  }
  /** A proposta da vez: a que serve ao objetivo do coletivo, ou a que o acontecimento recente pede. */
  function propostaPara(o, pressao) {
    if (pressao?.categoria) return PROPOSTAS_COLETIVAS.find((p) => p.categoria === pressao.categoria) || PROPOSTAS_COLETIVAS[0];
    return PROPOSTAS_COLETIVAS.find((p) => p.categoria === o.categoria) || PROPOSTAS_COLETIVAS[0];
  }
  /** Cada coletivo decide uma vez por capítulo. `presentes`: quem está em cena; `pressoes`: { nomeDoColetivo: { categoria, causa, evento } }. */
  function decidir(cap, { presentes = [], pressoes = {} } = {}) {
    const out = [];
    for (const o of orgs) {
      const vivos = o.membros.filter((m) => AG.A[m] && N.consultas?.vivo?.(m) !== false); if (!vivos.length) continue;
      const pr = pressoes[o.nome] || null; const prop = propostaPara(o, pr);
      const opinioes = {}; const notas = {}; const desv = {};
      for (const m of vivos) { const av = AG.avaliar(m, { ...opcaoDoObjetivo({ categoria: prop.categoria, descricao: prop.texto }), envolvidos: vivos }); /* a opção leva os valores que a categoria toca: quem os preza vota sim */ const ficar = AG.avaliar(m, { descricao: 'deixar como está', categoria: 'descanso', beneficio: 0.15, custo: 0.05, chance: 0.9, risco: 0.25, reversivel: true, visivel: 0.3, reputacao: -0.1, valores: {}, envolvidos: vivos }); /* não agir também tem preço: o grupo fica para trás */ notas[m] = av.nota; desv[m] = +(ficar.nota - av.nota).toFixed(3); opinioes[m] = av.nota > ficar.nota + (limiarSim - 0.5) ? 'sim' : 'nao'; } /* vota sim quem acha a proposta melhor que deixar como está */
      const emCena = vivos.filter((m) => presentes.includes(m)).length >= Math.min(2, vivos.length);
      const d = decidirColetivo(N, o.nome, prop.texto, opinioes, { causas: pr?.evento ? [pr.evento] : [] });
      cont.decisoes++; cont[emCena ? 'emCena' : 'foraDeCena']++; cont.porRegra[o.regra] = (cont.porRegra[o.regra] || 0) + 1; cont[d.resultado]++;
      const r = { cap, coletivo: o.nome, regra: o.regra, proposta: prop.texto, categoria: prop.categoria, resultado: d.resultado, votos: d.votos, placar: d.placar, notas: Object.fromEntries(Object.entries(notas).map(([k, v]) => [AG.A[k]?.nome ?? k, v])), emCena, causa: pr?.causa || `o objetivo do grupo: ${o.objetivo}`, evento: d.evento };
      // P18-H-02: quem votou contra uma decisão aceita cumpre ou age contra o grupo — só com motivo mais forte que o que o prende
      if (d.resultado === 'sim') for (const m of vivos) {
        if (opinioes[m] !== 'nao' || m === o.lider) continue; const rl = AG.R?.[m]?.[o.lider] || {}; const pd = AG.perfilDe?.(m)?.padroes || {};
        const choque = Object.entries(o.motivos.ideologia).reduce((a, [v, w]) => a + (pd[v] != null && Math.sign(pd[v]) !== Math.sign(w) ? Math.min(Math.abs(pd[v]), Math.abs(w)) / 10 : 0), 0) / Math.max(1, Object.keys(o.motivos.ideologia).length) * 2;
        const mc = membroContraGrupo({ desvantagem: Math.max(0, (desv[m] || 0) * 8), choqueIdeologico: choque, lealdade: Math.max(0, ((rl.lealdade || 0) + (rl.afeto || 0)) / 15), medoDoLider: Math.max(0, (rl.medo || 0) / 10), dever: AG.A[m]?.motivacao?.at?.dever?.i || 0 });
        const c0 = { cap, coletivo: o.nome, membro: AG.A[m]?.nome ?? m, decisao: prop.texto, ...mc };
        if (mc.age) { cont.contra = (cont.contra || 0) + 1; c0.evento = N.emitir('formar_faccao', { agente: m, organizacao: o.nome, motivo: mc.motivo }, { causas: [d.evento], intencao: `${AG.A[m]?.nome ?? m} não aceitou: ${prop.texto}` }); }
        else cont.cumpriram = (cont.cumpriram || 0) + 1;
        conflitos.push(c0); if (conflitos.length > 30) conflitos.shift(); r.dissidencia = [...(r.dissidencia || []), { membro: c0.membro, age: mc.age, motivo: mc.motivo }];
      }
      registro.push(r); if (registro.length > 40) registro.shift(); out.push(r);
      if (aoDecidir) aoDecidir(o, r, prop, cap);
    }
    return out;
  }
  return { iniciar, decidir, get orgs() { return orgs.map((o) => ({ ...o, membros: [...o.membros] })); }, get registro() { return registro.map((r) => ({ ...r })); }, get conflitos() { return conflitos.map((c) => ({ ...c })); }, get contagem() { return JSON.parse(JSON.stringify(cont)); } };
}
