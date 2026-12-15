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
