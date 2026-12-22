import { exporEstado } from './serializacao.js';
import { aplicarColetivo, ACOES_COLETIVAS, checarColetivo } from './coletivos.js';
import { aplicarAcordo, ACOES_ACORDO, checarAcordo, acordosPendentes } from './acordos.js';
import { aplicarEspacoTempo, ACOES_ESPACO_TEMPO, prazosVencidos, dentroDe as dentroDeET, rota as rotaET, perceptores as perceptoresET } from './espaco-tempo.js';
/**
 * Fase 2 da especificação v4 · núcleo semântico.
 *
 *  - Identidade (seção 10): toda entidade tem um ID estável que não depende do nome (dois objetos de mesmo nome em
 *    lugares diferentes são entidades diferentes; o personagem guarda nome e apelidos à parte).
 *  - Representação intermediária (6): cada acontecimento é um NarrativeEvent declarativo — tipo, agente, papéis,
 *    local, instante, pré-condições, efeitos, causas, testemunhas, intenção. Nada de expressão guardada em string.
 *  - Registro de eventos (8): o histórico confirmado é só de acréscimo e imutável (Object.freeze); o estado atual é
 *    uma projeção derivada dele e pode ser reconstruído até qualquer ponto a partir de snapshots.
 *  - Transação: eventos de uma frase candidata ficam pendentes; a frase aceita confirma, a rejeitada descarta.
 *  - Regras (9): cada tipo de ação declara pré-condições e efeitos; o núcleo valida o evento contra a projeção e
 *    registra violações (não bloqueia o texto que já saiu, mas conta e explica).
 *  - Grafo de conhecimento (7): os efeitos viram relações sujeito–predicado–objeto com origem, início, fim,
 *    confiança e quem conhece; índices por sujeito, predicado e objeto.
 *  - Inferência básica (53): testemunhas passam a saber; refutar uma mentira derruba a crença que dependia dela;
 *    quem morre deixa de possuir e de agir.
 *  - Consultas (7): quem possui, quem sabe, onde estava, por que aconteceu, promessas pendentes, o que depende de um fato.
 */

/** @typedef {{cap:number, cena:number, dia:number, m:number}} Instante */
/** @typedef {{tipo:string, sujeito?:string, objeto?:string, valor?:any}} Condicao */
/** @typedef {{id:string, seq:number, tipo:string, agente?:string, papeis:Object, local?:string, instante:Instante,
 *   precondicoes:Condicao[], efeitos:Condicao[], causas:string[], testemunhas:string[], intencao?:string, fonte?:string,
 *   violacoes?:string[]}} NarrativeEvent */
/** @typedef {{id:string, s:string, p:string, o:any, origem:string, inicio:Instante, fim:Instante|null, confianca:number, conhecidoPor:string[]}} Relacao */

// ───────── regras declarativas por tipo de ação (pré-condições e efeitos sobre a projeção) ─────────
// $agente, $paciente, $objeto, $local, $fato… são lidos dos papéis do evento
export const ACOES = {
  mover: { pre: [{ tipo: 'vivo', sujeito: '$agente' }], efe: [{ tipo: 'esta_em', sujeito: '$agente', objeto: '$local' }] },
  pegar: { pre: [{ tipo: 'vivo', sujeito: '$agente' }, { tipo: 'existe', sujeito: '$objeto' }, { tipo: 'livre_ou_dono', sujeito: '$agente', objeto: '$objeto' }], efe: [{ tipo: 'dono', sujeito: '$objeto', objeto: '$agente', valor: '$local' }] },
  largar: { pre: [{ tipo: 'vivo', sujeito: '$agente' }], efe: [{ tipo: 'dono', sujeito: '$objeto', objeto: null }] },
  acender: { pre: [{ tipo: 'vivo', sujeito: '$agente' }], efe: [{ tipo: 'estado', sujeito: '$objeto', objeto: 'aceso', valor: true }] },
  apagar: { pre: [{ tipo: 'vivo', sujeito: '$agente' }], efe: [{ tipo: 'estado', sujeito: '$objeto', objeto: 'aceso', valor: false }] },
  abrir: { pre: [{ tipo: 'vivo', sujeito: '$agente' }], efe: [{ tipo: 'estado', sujeito: '$objeto', objeto: 'aberto', valor: true }] },
  fechar: { pre: [{ tipo: 'vivo', sujeito: '$agente' }], efe: [{ tipo: 'estado', sujeito: '$objeto', objeto: 'aberto', valor: false }] },
  resolver_cena: { pre: [{ tipo: 'vivo', sujeito: '$agente' }], efe: [{ tipo: 'tentou', sujeito: '$agente', objeto: '$objetivo', valor: '$resultado' }] },
  ferir: { pre: [{ tipo: 'vivo', sujeito: '$paciente' }], efe: [{ tipo: 'fisico', sujeito: '$paciente', objeto: 'ferido', valor: true }] },
  curar: { pre: [{ tipo: 'ferido', sujeito: '$paciente' }], efe: [{ tipo: 'fisico', sujeito: '$paciente', objeto: 'ferido', valor: false }] },
  morrer: { pre: [{ tipo: 'vivo', sujeito: '$paciente' }], efe: [{ tipo: 'fisico', sujeito: '$paciente', objeto: 'vivo', valor: false }] },
  saber: { observavel: 'oculto', pre: [], efe: [{ tipo: 'sabe', sujeito: '$agente', objeto: '$fato' }] },
  mentir: { pre: [{ tipo: 'vivo', sujeito: '$agente' }], efe: [{ tipo: 'cre', sujeito: '$paciente', objeto: '$falso', valor: '$fato' }] },
  // v4.22 · P04-D-02/03: rumor (crença que chega de boca em boca, perdendo confiança) e evidência contrária (revisa a crença)
  iniciar_cena: { pre: [], efe: [] }, // v4.25 · BUG-036: a cena planejada, antes da primeira frase
  rumor: { observavel: 'oculto', pre: [], efe: [{ tipo: 'cre', sujeito: '$paciente', objeto: '$fato' }] },
  evidencia_contraria: { observavel: 'oculto', pre: [], efe: [{ tipo: 'revisa', sujeito: '$paciente', objeto: '$fato', valor: '$peso' }] },
  desmentir: { pre: [], efe: [{ tipo: 'refuta', sujeito: '$paciente', objeto: '$falso' }, { tipo: 'sabe', sujeito: '$paciente', objeto: '$fato' }] },
  mudar_relacao: { pre: [], efe: [{ tipo: 'relacao', sujeito: '$agente', objeto: '$paciente', valor: '$delta' }] },
  objetivo: { pre: [], efe: [{ tipo: 'objetivo', sujeito: '$objetivo', objeto: '$estado' }] },
  escolher: { pre: [{ tipo: 'vivo', sujeito: '$agente' }], efe: [] },
  consequencia: { pre: [], efe: [] },
  aposta: { pre: [], efe: [] },
  interferir: { pre: [{ tipo: 'vivo', sujeito: '$agente' }], efe: [] },
  pressao: { pre: [], efe: [] },
  agir_fora_de_cena: { pre: [{ tipo: 'vivo', sujeito: '$agente' }], efe: [] },
  mudar_estado: { pre: [], efe: [{ tipo: 'estado', sujeito: '$objeto', objeto: '$atributo', valor: '$valor' }] }, // v4.10 · P03-C-02: o mundo muda uma coisa sem agente (luz que falha, virada do capítulo); null = padrão
  // v4.2 · P01-D: inventário — propriedade legal × posse física × contenção × equipamento × destruição
  guardar: { pre: [{ tipo: 'vivo', sujeito: '$agente' }, { tipo: 'existe', sujeito: '$objeto' }, { tipo: 'existe', sujeito: '$recipiente' }, { tipo: 'cabe', sujeito: '$objeto', objeto: '$recipiente' }], efe: [{ tipo: 'contido', sujeito: '$objeto', objeto: '$recipiente' }] },
  retirar: { pre: [{ tipo: 'vivo', sujeito: '$agente' }, { tipo: 'existe', sujeito: '$objeto' }], efe: [{ tipo: 'contido', sujeito: '$objeto', objeto: null }, { tipo: 'dono', sujeito: '$objeto', objeto: '$agente' }] },
  emprestar: { pre: [{ tipo: 'vivo', sujeito: '$agente' }, { tipo: 'portador', sujeito: '$agente', objeto: '$objeto' }], efe: [{ tipo: 'dono', sujeito: '$objeto', objeto: '$paciente' }] },
  devolver: { pre: [{ tipo: 'vivo', sujeito: '$agente' }, { tipo: 'portador', sujeito: '$agente', objeto: '$objeto' }], efe: [{ tipo: 'devolve', sujeito: '$objeto' }] },
  transferir_propriedade: { pre: [{ tipo: 'vivo', sujeito: '$agente' }, { tipo: 'existe', sujeito: '$objeto' }], efe: [{ tipo: 'proprietario', sujeito: '$objeto', objeto: '$paciente' }, { tipo: 'dono', sujeito: '$objeto', objeto: '$paciente' }] },
  equipar: { pre: [{ tipo: 'vivo', sujeito: '$agente' }, { tipo: 'portador', sujeito: '$agente', objeto: '$objeto' }], efe: [{ tipo: 'estado', sujeito: '$objeto', objeto: 'equipado', valor: true }] },
  destruir: { pre: [{ tipo: 'existe', sujeito: '$objeto' }], efe: [{ tipo: 'destruido', sujeito: '$objeto' }] },
  // v4.27 · P02-C-04: segredo — quem guarda sabe; fica pendente enquanto só os guardiões sabem
  guardar_segredo: { observavel: 'oculto', pre: [], efe: [{ tipo: 'sabe', sujeito: '$agente', objeto: '$fato' }, { tipo: 'segredo', sujeito: '$agente', objeto: '$fato' }] },
  // v4.41 · P05-E: contar em voz alta — quem ouve passa a saber, e quem está junto também (testemunhas)
  contar: { pre: [{ tipo: 'vivo', sujeito: '$agente' }], efe: [{ tipo: 'sabe', sujeito: '$agente', objeto: '$fato' }, { tipo: 'sabe', sujeito: '$paciente', objeto: '$fato' }] },
  // v4.34 · P05-I: progressão — habilidade (prática, ensino), dinheiro, posto e influência só mudam por evento
  praticar_habilidade: { pre: [{ tipo: 'vivo', sujeito: '$agente' }], efe: [{ tipo: 'habilidade', sujeito: '$agente', objeto: '$habilidade', valor: '$intensidade' }] },
  ensinar_habilidade: { pre: [{ tipo: 'vivo', sujeito: '$agente' }, { tipo: 'vivo', sujeito: '$paciente' }], efe: [{ tipo: 'ensino', sujeito: '$paciente', objeto: '$habilidade', valor: '$agente' }] },
  pagar: { pre: [{ tipo: 'vivo', sujeito: '$agente' }], efe: [{ tipo: 'incrementa', sujeito: '$agente', objeto: 'dinheiro', valor: '$valor', fator: -1 }, { tipo: 'incrementa', sujeito: '$paciente', objeto: 'dinheiro', valor: '$valor' }] },
  receber_renda: { pre: [], efe: [{ tipo: 'incrementa', sujeito: '$paciente', objeto: 'dinheiro', valor: '$valor' }] },
  mudar_posto: { pre: [], efe: [{ tipo: 'estado', sujeito: '$paciente', objeto: 'posto', valor: '$posto' }] },
  ganhar_influencia: { pre: [], efe: [{ tipo: 'incrementa', sujeito: '$paciente', objeto: 'influencia', valor: '$valor' }] },
};
/** Tipos de condição que o núcleo sabe checar; um operador registrado só pode usar estes. */
export const CONDICOES = new Set(['vivo', 'ferido', 'livre_ou_dono', 'existe', 'cabe', 'portador', 'estado_igual', 'minimo', 'sabe', 'no_lugar', 'nao_ferido', 'maximo', 'lei', 'membro', 'caixa', 'apoio_faccao', 'saldo', 'parte_acordo', 'acordo_estado']); // v4.8 · P03-B: condições declarativas (v4.10: maximo)
export const EFEITOS = new Set(['esta_em', 'dono', 'estado', 'fisico', 'sabe', 'cre', 'revisa', 'refuta', 'relacao', 'objetivo', 'tentou', 'contido', 'proprietario', 'devolve', 'destruido', 'incrementa', 'tempo_corpo', 'et', 'segredo', 'habilidade', 'ensino', 'org', 'acordo']);

const congelar = (o) => { if (o && typeof o === 'object' && !Object.isFrozen(o)) { Object.freeze(o); for (const v of Object.values(o)) congelar(v); } return o; };
// v4.22 · P04-D-01: todo saber do núcleo nasce com proveniência — fonte (quem contou; null = o próprio), evidência (o evento),
// confiança, data (capítulo) e método. Papéis explícitos do evento (fonte, metodo, confianca, evidencia) têm precedência.
export const METODOS_SABER = ['testemunhou', 'ouviu de alguém', 'descobriu', 'deduziu', 'leu', 'soube'];
export function proveniencia(E, s, o, ev, forcado = null) {
  const pp = ev.papeis || {}; const it = String(ev.intencao || ''); let metodo, fonte = null, confianca;
  if (forcado) { metodo = forcado; confianca = 1; }
  else if (['explicar', 'transmitir', 'ensinar', 'contar', 'avisar', 'confessar'].includes(ev.tipo)) { metodo = 'ouviu de alguém'; fonte = pp.agente ?? null; confianca = 0.85; }
  else if (['descobrir', 'investigar', 'desmentir', 'deduzir'].includes(ev.tipo)) { metodo = ev.tipo === 'deduzir' ? 'deduziu' : 'descobriu'; confianca = ev.tipo === 'deduzir' ? 0.7 : 1; }
  else if (/viu|testemunh/.test(it)) { metodo = 'testemunhou'; confianca = 1; }
  else if (/\bde (.+)$/.test(it)) { metodo = 'ouviu de alguém'; fonte = it.match(/\bde (.+)$/)[1]; confianca = 0.85; }
  else if (/leu|carta|livro|bilhete/.test(it)) { metodo = 'leu'; confianca = 0.9; }
  else { metodo = 'soube'; confianca = 0.8; }
  if (pp.metodo) metodo = pp.metodo; if (pp.fonte !== undefined) fonte = pp.fonte; if (pp.confianca != null) confianca = Number(pp.confianca);
  (E.prov ||= {})[s + '|' + o] = { fonte, evidencia: pp.evidencia ?? ev.id ?? null, confianca, data: ev.instante?.cap ?? null, metodo };
}
// v4.22 · P04-D-02: crença, suspeita, hipótese, rumor e mentira são registros distintos — nenhum deles mexe em E.saber (a verdade)
export const TIPOS_CRENCA = ['crenca', 'suspeita', 'hipotese', 'rumor', 'mentira'];
export function registrarCrenca(E, s, o, ev) {
  const pp = ev.papeis || {}; const P = (E.provCre ||= {}); const tipo = pp.tipoCrenca || (ev.tipo === 'mentir' ? 'mentira' : ev.tipo === 'suspeitar' ? 'suspeita' : ev.tipo === 'rumor' ? 'rumor' : ['deduzir', 'supor', 'hipotese'].includes(ev.tipo) ? 'hipotese' : 'crenca');
  let confianca = { crenca: 0.8, suspeita: 0.4, hipotese: 0.5, rumor: 0.5, mentira: 0.6 }[tipo];
  if (tipo === 'rumor') { const a = pp.agente; const base = a == null ? 0.6 : P[a + '|' + o]?.confianca ?? (E.saber[o]?.includes(a) ? E.prov?.[a + '|' + o]?.confianca ?? 0.85 : 0.6); confianca = +(base * 0.7).toFixed(4); } // cada boca a mais tira 30%
  if (pp.confianca != null) confianca = Number(pp.confianca);
  const velho = P[s + '|' + o]; if (velho && velho.estado !== 'abandonada' && velho.confianca >= confianca) return;
  P[s + '|' + o] = { tipo, fonte: pp.agente ?? null, evidencia: pp.evidencia ?? ev.id ?? null, confianca, data: ev.instante?.cap ?? null, estado: 'ativa', ...(velho?.revisoes ? { revisoes: velho.revisoes } : {}) };
}
/** Problemas de um registro de saber (lista vazia = válido). */
export function validarSaber(r) {
  const p = []; if (!r || typeof r !== 'object') return ['sem registro'];
  for (const k of ['fonte', 'evidencia', 'confianca', 'data', 'metodo']) if (!(k in r)) p.push('falta ' + k);
  if (!(typeof r.confianca === 'number' && r.confianca >= 0 && r.confianca <= 1)) p.push('confiança fora de [0, 1]');
  if (!METODOS_SABER.includes(r.metodo) && typeof r.metodo !== 'string') p.push('método inválido');
  if (r.evidencia == null) p.push('sem evidência');
  return p;
}
const projVazia = () => ({ lugarDe: {}, posse: {}, prop: {}, contido: {}, local: {}, fisico: {}, saber: {}, prov: {}, cre: {}, provCre: {}, refutado: {}, rel: {}, objetivos: {}, estado: {}, tentativas: 0 });

/** Aplica os efeitos de um evento a uma projeção (função pura sobre a cópia que recebe). */
// v4.34 · P05-I: domínio de habilidade — pontos com níveis, esquecimento sem prática, ensino e transferência entre afins.
export const NIVEIS_HABILIDADE = [[0, 'novato'], [1, 'aprendiz'], [3, 'competente'], [6, 'experiente'], [10, 'mestre']];
export const FAMILIAS_HABILIDADE = { espada: 'lâmina', faca: 'lâmina', lança: 'haste', bastão: 'haste', arco: 'disparo', besta: 'disparo', infinito: 'técnica', azul: 'técnica', vermelho: 'técnica', cura: 'medicina', ervas: 'medicina' };
const ENSINO = 0.3, TRANSFERENCIA = 0.25, CARENCIA = 3, QUEDA = 0.95;
const nivelDe = (p) => { let n = NIVEIS_HABILIDADE[0][1]; for (const [m, nome] of NIVEIS_HABILIDADE) if (p >= m) n = nome; return n; };
/** Domínio no capítulo `cap`, com o esquecimento aplicado (sem mudar o estado). */
export function dominioEm(E, pers, hab, cap) {
  const x = E.habilidades?.[pers]?.[hab]; if (!x) return { pontos: 0, nivel: nivelDe(0) };
  const ocioso = Math.max(0, cap - x.ultimoCap - CARENCIA); const p = +(x.pontos * QUEDA ** ocioso).toFixed(3);
  return { pontos: p, nivel: nivelDe(p) };
}
function ganharHabilidade(E, pers, hab, delta, ev, como, transfere = true) {
  const cap = ev.instante?.cap ?? 0; const H = ((E.habilidades ||= {})[pers] ||= {});
  const x = (H[hab] ||= { pontos: 0, ultimoCap: cap, niveis: [], fontes: [], eventos: 0 });
  const antes = dominioEm(E, pers, hab, cap); // o esquecimento desde a última prática entra antes do ganho
  if (antes.nivel !== nivelDe(x.pontos)) x.niveis.push({ nivel: antes.nivel, cap, evento: null, como: 'esquecimento' });
  x.pontos = +(antes.pontos + delta).toFixed(3); x.ultimoCap = cap; x.eventos++;
  x.fontes.push({ evento: ev.id ?? null, cap, delta: +(+delta).toFixed(3), como }); if (x.fontes.length > 24) x.fontes.shift();
  const depois = nivelDe(x.pontos); if (depois !== antes.nivel) x.niveis.push({ nivel: depois, cap, evento: ev.id ?? null, como });
  if (transfere && FAMILIAS_HABILIDADE[hab]) for (const [h2, fam] of Object.entries(FAMILIAS_HABILIDADE)) if (h2 !== hab && fam === FAMILIAS_HABILIDADE[hab] && H[h2]) ganharHabilidade(E, pers, h2, +(delta * TRANSFERENCIA).toFixed(3), ev, 'transferência de ' + hab, false);
}
export function aplicarEvento(E, ev) {
  for (const f of ev.efeitos) {
    const s = f.sujeito, o = f.objeto;
    switch (f.tipo) {
      case 'esta_em': { const antes = E.local[s]; E.local[s] = o; if (antes !== o) { for (const [k, v] of Object.entries(E.posse)) if (v === s) E.lugarDe[k] = o; let mudou = true; while (mudou) { mudou = false; for (const [k, r] of Object.entries(E.contido || {})) if (E.lugarDe[r] === o && E.lugarDe[k] !== o && (E.posse[r] === s || E.contido[r])) { E.lugarDe[k] = o; mudou = true; } } } break; }
      case 'contido': if (o == null) delete E.contido[s]; else { E.contido[s] = o; delete E.posse[s]; if (E.lugarDe[o]) E.lugarDe[s] = E.lugarDe[o]; } break;
      case 'proprietario': E.prop[s] = o; break;
      case 'devolve': if (E.prop[s]) { E.posse[s] = E.prop[s]; if (E.local[E.prop[s]]) E.lugarDe[s] = E.local[E.prop[s]]; } else delete E.posse[s]; break;
      case 'destruido': (E.estado[s] ||= {}).destruido = true; delete E.posse[s]; delete E.contido[s]; for (const [k, r] of Object.entries(E.contido)) if (r === s) delete E.contido[k]; break; // v6 · BUG-007: o que ele carrega vai junto
      case 'dono': if (o == null) delete E.posse[s]; else { E.posse[s] = o; delete E.contido[s]; if (f.valor) E.lugarDe[s] = f.valor; else if (E.local[o]) E.lugarDe[s] = E.local[o]; for (const [k, r] of Object.entries(E.contido)) if (r === s && E.lugarDe[s]) E.lugarDe[k] = E.lugarDe[s]; } break; /* v4.17 · P16-A inv. 15: coisa pega sem lugar explícito acompanha o lugar do dono (e o que está dentro dela) */
      case 'estado': (E.estado[s] ||= {})[o] = f.valor; break;
      // v4.10 · P03-D-02: o corpo no tempo — fome e sono sobem com as horas; ferimento grave cura um grau por dia de repouso
      case 'tempo_corpo': { const x = (E.estado[s] ||= {}); const h = Number(f.valor) || 0; if (!f.rotina) { x.fome = (Number(x.fome) || 0) + h; x.sono = (Number(x.sono) || 0) + h; } /* rotina: comeu e dormiu como de costume (simulação agregada fora de cena) */
        if (x.gravidade > 0) { x.recuperacao = (Number(x.recuperacao) || 0) + h; while (x.recuperacao >= 24 && x.gravidade > 0) { x.recuperacao -= 24; x.gravidade--; } if (x.gravidade === 0) { delete x.recuperacao; if (E.fisico[s]?.ferido) E.fisico[s].ferido = false; } } break; }
      case 'et': aplicarEspacoTempo(E, o, ev.papeis || {}); break;
      case 'acordo': aplicarAcordo(E, o, ev.papeis || {}, ev); break; // P18-E-01
      case 'org': aplicarColetivo(E, o, ev.papeis || {}, ev); break; // v4.36 · P05-G // v4.24 · P03-E: espaço e tempo
      case 'incrementa': { const x = (E.estado[s] ||= {}); x[o] = (Number(x[o]) || 0) + (Number(f.valor) || 0) * (f.fator ?? 1); break; } // v4.8 · P03-B: atributo numérico (domínio, recurso, reputação)
      case 'fisico': (E.fisico[s] ||= { vivo: true, ferido: false })[o] = f.valor; if (o === 'vivo' && f.valor === false) for (const [k, v] of Object.entries(E.posse)) if (v === s) delete E.posse[k]; break; // inferência: quem morre deixa de possuir
      case 'sabe': if (!(E.saber[o] ||= []).includes(s)) { E.saber[o].push(s); proveniencia(E, s, o, ev); } break;
      case 'cre': (E.cre[o] ||= []).includes(s) || E.cre[o].push(s); registrarCrenca(E, s, o, ev); break;
      case 'revisa': { const r = E.provCre?.[s + '|' + o]; if (!r) break; const peso = Math.max(0, Math.min(1, Number(f.valor) || 0.5)); const antes = r.confianca; r.confianca = +(antes * (1 - peso)).toFixed(4);
        (r.revisoes ||= []).push({ data: ev.instante?.cap ?? null, evidencia: ev.papeis?.evidencia ?? ev.id ?? null, de: antes, para: r.confianca });
        if (r.confianca < 0.2) { r.estado = 'abandonada'; if (E.cre[o]) E.cre[o] = E.cre[o].filter((x) => x !== s); } break; }
      case 'refuta': E.refutado[o] = true; if (E.cre[o]) E.cre[o] = E.cre[o].filter((x) => x !== s); break; // a crença que dependia da mentira cai
      case 'relacao': { const k = s + '|' + o + '|' + (f.campo || 'afeto'); E.rel[k] = ev.papeis?.valor != null ? Number(ev.papeis.valor) : (E.rel[k] || 0) + (Number(f.valor) || 0); break; } // v4.7: com 'valor', a relação passa a valer isso (a fonte única dos personagens)
      case 'objetivo': E.objetivos[s] = o; break;
      case 'habilidade': ganharHabilidade(E, s, o, Number(f.valor) || 1, ev, 'prática'); break;
      case 'ensino': { const prof = f.valor; const dp = dominioEm(E, prof, o, ev.instante?.cap ?? 0).pontos; ganharHabilidade(E, s, o, +(dp * ENSINO).toFixed(3), ev, 'ensino de ' + prof); break; }
      case 'segredo': { const x = ((E.segredos ||= {})[o] ||= { guardioes: [], desde: ev.instante?.cap ?? null, evento: ev.id ?? null }); if (!x.guardioes.includes(s)) x.guardioes.push(s); break; }
      case 'tentou': E.tentativas++; break;
    }
  }
  // inferência: testemunhas passam a saber do fato do evento
  // v4.2 · BUG-021: presença não é percepção — testemunha só aprende o que é observável (um saber íntimo não é) e se está viva
  if (ev.papeis.fato && ev.testemunhas?.length && ev.tipo !== 'mentir' && ev.observavel !== 'oculto') for (const t of ev.testemunhas) if (E.fisico[t]?.vivo !== false && !(E.saber[ev.papeis.fato] ||= []).includes(t)) { E.saber[ev.papeis.fato].push(t); proveniencia(E, t, ev.papeis.fato, ev, 'testemunhou'); }
  return E;
}

/** Cria o núcleo de uma obra. */
/** Estados de uma ação (seção 15). O histórico só guarda confirmadas e tentativas fracassadas; o resto fica em `rejeitados`. */
export const ESTADOS_ACAO = ['proposta', 'candidata', 'validada', 'executada_temporariamente', 'confirmada', 'rejeitada', 'tentada', 'fracassada', 'interrompida', 'cancelada'];
const hashEstado = (t) => { let h = 0x811c9dc5; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, '0'); };
/** Restaura um núcleo a partir de exportarEstado(), conferindo o hash; o núcleo restaurado continua de onde parou. */
export function restaurarNucleo(ck, opcoes = {}) {
  const { hash, ...corpo } = ck; if (hashEstado(JSON.stringify(corpo)) !== hash) throw new Error('checkpoint do núcleo corrompido (hash não confere)');
  if (corpo.versaoSchema !== 1) throw new Error(`versão de checkpoint não suportada: ${corpo.versaoSchema}`);
  const c = structuredClone(corpo); // o checkpoint de quem chamou não é congelado nem compartilhado
  return criarNucleo({ universo: c.universo, personagens: {}, excecoes: c.excecoes, ...opcoes, _restaurar: c });
}
export function criarNucleo({ universo = '', personagens = {}, intervaloSnapshot = 250, excecoes = [], _restaurar = null, frio = null } = {}) {
  const entidades = new Map(); // id → entidade
  const porChave = new Map(); // chave externa → id
  let nEnt = 0, nEv = 0, nRel = 0;
  const log = []; // eventos confirmados (imutáveis) — v4.3: só a janela em memória; log[0] é o evento absoluto nº baseLog
  let abertasFora = 0; // v4.4: relações permanentes (abertas) que já saíram da memória
  const MAX_SNAP = 4; const contaTipo = {}; let baseLog = 0; // eventos já paginados para fora da memória (BUG-031)
  let pend = []; // eventos da frase candidata
  let E = projVazia(); // projeção atual
  const snapshots = [{ seq: 0, E: structuredClone(E) }];
  const relacoes = new Map(); // v4.4 · BUG-031: nº da relação → relação (as encerradas há muito saem da memória)
  const idxS = new Map(), idxP = new Map(), idxO = new Map(); const abertaPor = new Map();
  const DURAS = new Set(['vivo', 'ferido', 'existe', 'portador', 'cabe', 'lei', 'membro', 'caixa', 'apoio_faccao', 'saldo']); // v4.36: coletivos // v4.10: lei do universo também é impossibilidade // impossibilidades físicas (posse alheia continua aviso)
  const violacoes = []; const rejeitados = []; const AUD = { violacoes: 0, rejeitados: 0, porTipo: {}, exemplos: [] }; const entidadesFora = new Map(); // id → nome das entidades arquivadas (objetivos encerrados) // v4.12 · BUG-031: o que já saiu da RAM (contagens e os primeiros exemplos) // tentativas recusadas pela autoridade do núcleo (não entram no histórico)
  const ops = new Map(Object.entries({ ...ACOES, ...ACOES_ESPACO_TEMPO, ...ACOES_COLETIVAS, ...ACOES_ACORDO })); // operadores conhecidos desta obra (BUG-009); v4.24: espaço e tempo
  let entTx = []; // entidades criadas pela transação aberta (BUG-005: descartar apaga)
  const LEITURA = { set() { throw new TypeError('histórico do núcleo é somente leitura'); }, deleteProperty() { throw new TypeError('histórico do núcleo é somente leitura'); }, defineProperty() { throw new TypeError('histórico do núcleo é somente leitura'); } };
  let instanteAtual = { cap: 0, cena: 0, dia: 0, m: 0 };
  const RO = new WeakMap(); const somenteLeitura = (o) => { if (!o || typeof o !== 'object') return o; let p = RO.get(o); if (!p) { p = new Proxy(o, { ...LEITURA, get: (t, k) => somenteLeitura(t[k]) }); RO.set(o, p); } return p; };
  // v4.2 · P02-C: índices por capítulo, por entidade e por id (consultas sem varrer o histórico)
  const idxCap = new Map(), idxEnt = new Map(), evPorId = new Map();
  // v4.27 · P02-C: índices persistentes. Na janela, causa → efeitos em memória; o que é paginado vai para o frio com
  // índice próprio (por id, por capítulo, por entidade em cadeia e por causa) — consultas leem só o que devolvem.
  const idxCausa = new Map(), ultCapEnt = new Map();
  const entsDe = (ev) => [...new Set([ev.agente, ...Object.values(ev.papeis)])].filter((v) => typeof v === 'string' && v.startsWith('ent_'));
  const indexarCausa = (ev) => { for (const c of ev.causas || []) (idxCausa.get(c) || idxCausa.set(c, []).get(c)).push(ev.id); };
  // v4.3 · visão do histórico com índice ABSOLUTO (o leitor incremental continua de onde parou mesmo com páginas fora da
  // memória); métodos de array (filter, find, iteração) percorrem só a janela em memória
  const logJanela = new Proxy(log, LEITURA);
  const logRO = new Proxy(log, { ...LEITURA, get: (t, k) => { if (k === 'length') return baseLog + t.length; if (typeof k === 'string' && /^\d+$/.test(k)) { const i = Number(k) - baseLog; return i >= 0 ? t[i] : undefined; } const v = t[k]; return typeof v === 'function' ? v.bind(logJanela) : v; } }); // BUG-010: ninguém de fora altera o histórico

  /** Seção 10: ID estável para uma chave externa (personagem 'G', lugar, objeto num lugar…). */
  function entidade(chave, dados = {}) {
    if (porChave.has(chave)) { const id = porChave.get(chave); if (dados.nome) Object.assign(entidades.get(id), dados); return id; }
    const id = 'ent_' + String(++nEnt).padStart(5, '0');
    if (pend.length || emitindoTx) entTx.push(id);
    entidades.set(id, { id, chave, classe: dados.classe || chave.split(':')[0], nome: dados.nome || chave.split(':').slice(1).join(':'), apelidos: dados.apelidos || [], universo: dados.universo || universo, prototipo: dados.prototipo || null, criadoEm: { ...instanteAtual }, ...(dados.tipoObjetivo ? { tipoObjetivo: dados.tipoObjetivo, dono: dados.dono ?? null } : {}) }); // v4.27: o tipo do objetivo desde o primeiro evento (antes só a partir do segundo)
    porChave.set(chave, id); return id;
  }
  let emitindoTx = false;
  // v4.2 · P01-C: identidade pela instância do mundo (o objeto), não pelo par lugar+nome — dois objetos iguais no mesmo
  // lugar são duas entidades; o mesmo objeto levado a outro lugar continua a mesma entidade
  const porInstancia = new Map(); // v4.3: Map (não WeakMap) para entrar no checkpoint completo
  // v4.7 · BUG-032: a entidade precisa ser desta instância — descartar uma transação devolve o número da entidade, e um
  // mapeamento velho passava a apontar para a entidade de outra coisa (o incenso virava o manuscrito)
  const instDe = new Map();
  const idDaInstancia = (v) => { let id = porInstancia.get(v.instancia); if (!id || !entidades.has(id) || instDe.get(id) !== v.instancia) { id = criarEntidade({ classe: 'objeto', nome: v.nome, lugar: v.lugar, prototipo: v.nome }); porInstancia.set(v.instancia, id); instDe.set(id, v.instancia); } return id; };
  // v6 · exceções declarativas do universo: { condicao: 'vivo', marca: 'morto-vivo', porque } — a entidade com a marca
  // fica dispensada daquela pré-condição; o evento registra a exceção usada (rastreável)
  const EXC = [...excecoes]; const excecaoPara = (cond, s) => EXC.find((x) => x.condicao === cond && (entidades.get(s)?.marcas || []).includes(x.marca)) || null;
  function marcar(id, marca) { const e = entidades.get(id); if (!e) throw new Error(`entidade inexistente: ${id}`); e.marcas = [...new Set([...(e.marcas || []), marca])]; }
  function registrarExcecao(x) { if (!CONDICOES.has(x?.condicao) || !x.marca) throw new Error('exceção precisa de condicao conhecida e marca'); EXC.push(x); }
  /** BUG-006: entidade nova sempre com ID novo, mesmo com nome e lugar iguais a outra (identidade ≠ nome ≠ lugar). */
  function criarEntidade(dados = {}) { const id = entidade(`inst:${nEnt + 1}`, { ...dados, nome: dados.nome || 'entidade' }); const e = entidades.get(id); if (dados.lugar) { e.lugarInicial = dados.lugar; e.local = entidade('lugar:' + dados.lugar, { classe: 'lugar', nome: dados.lugar }); } return id; }
  if (_restaurar) { const R = _restaurar; for (const e of R.entidades) entidades.set(e.id, e); for (const [k, id] of R.chaves) porChave.set(k, id); ({ nEnt, nEv, nRel } = R.contadores); baseLog = R.baseLog || 0; instanteAtual = { ...R.instante };
    if (R.contaTipo) Object.assign(contaTipo, R.contaTipo); else for (const ev of R.log) contaTipo[ev.tipo] = (contaTipo[ev.tipo] || 0) + 1;
    if (R.ultCapEnt) for (const [k, v] of R.ultCapEnt) ultCapEnt.set(k, v);
    for (const ev of R.log) { log.push(congelar(ev)); evPorId.set(ev.id, ev); indexarCausa(ev); (idxCap.get(ev.instante.cap) || idxCap.set(ev.instante.cap, []).get(ev.instante.cap)).push(ev.seq - 1); for (const v of new Set([ev.agente, ...Object.values(ev.papeis)])) if (typeof v === 'string' && v.startsWith('ent_')) (idxEnt.get(v) || idxEnt.set(v, []).get(v)).push(ev.seq - 1); }
    for (const r of R.relacoes) { relacoes.set(Number(r.id.slice(4)), r); indexar(r); } for (const [k, v] of R.abertaPor) abertaPor.set(k, v); violacoes.push(...R.violacoes); rejeitados.push(...R.rejeitados); E = R.E; snapshots.length = 0; snapshots.push(...R.snapshots); for (const [k, v] of R.operadores) ops.set(k, v); }
  for (const [k, p] of Object.entries(personagens)) entidade('pers:' + k, { classe: 'personagem', nome: p.nome, apelidos: p.apelidos || [] });
  const pers = (k) => (k == null ? null : porChave.get('pers:' + k) || entidade('pers:' + k, { classe: 'personagem', nome: personagens[k]?.nome || k }));

  const resolver = (v, papeis) => (typeof v === 'string' && v[0] === '$' ? papeis[v.slice(1)] ?? null : v);
  // v6 · transação: as ações da mesma transação enxergam os efeitos das anteriores (projeção temporária só das chaves lidas)
  function fisicoTx(s) { let f = E.fisico[s] ? { ...E.fisico[s] } : { vivo: true, ferido: false }; for (const ev of pend) for (const x of ev.efeitos) if (x.tipo === 'fisico' && x.sujeito === s) f[x.objeto] = x.valor; return f; }
  // v4.7 · BUG-032: valor de uma relação como o núcleo a vê agora (contando a transação aberta)
  function relTx(s, o, campo) { const k = s + '|' + o + '|' + campo; let v = E.rel[k] || 0; for (const ev of pend) for (const x of ev.efeitos) if (x.tipo === 'relacao' && x.sujeito === s && x.objeto === o && (x.campo || 'afeto') === campo) v = ev.papeis?.valor != null ? Number(ev.papeis.valor) : v + (Number(x.valor) || 0); return v; }
  function destruidoTx(s) { if (E.estado[s]?.destruido) return true; for (const ev of pend) for (const x of ev.efeitos) if (x.tipo === 'destruido' && x.sujeito === s) return true; return false; }
  function posseTx(o) { let d = E.posse[o]; for (const ev of pend) for (const x of ev.efeitos) { if (x.tipo === 'dono' && x.sujeito === o) d = x.objeto == null ? undefined : x.objeto; if (x.tipo === 'fisico' && x.objeto === 'vivo' && x.valor === false && d === x.sujeito) d = undefined; } return d; }
  function checar(c, papeis) {
    const s = resolver(c.sujeito, papeis), o = resolver(c.objeto, papeis);
    switch (c.tipo) {
      case 'vivo': return !s || fisicoTx(s).vivo !== false || !!excecaoPara('vivo', s);
      case 'ferido': return !!fisicoTx(s).ferido;
      case 'livre_ou_dono': { const d = posseTx(o); return !d || d === s; }
      case 'existe': return !s || !destruidoTx(s);
      case 'portador': return posseTx(o) === s;
      case 'cabe': { /* v4.17 · P16-A inv. 15: nada cabe dentro de si mesmo nem dentro do que está dentro dele */ for (let r = o, k = 0; r != null && k < 64; r = E.contido[r], k++) if (r === s) return false; const cap = entidades.get(o)?.capacidade; if (cap == null) return true; let n = 0; for (const [, r] of Object.entries(E.contido)) if (r === o) n++; for (const ev of pend) for (const x of ev.efeitos) if (x.tipo === 'contido' && x.objeto === o) n++; return n < cap; }
      // v4.8 · P03-B: condições declarativas da linguagem de ações (brandas: viram violação registrada, não recusa)
      case 'estado_igual': return estadoTx(s)[o] === c.valor;
      case 'membro': case 'caixa': case 'apoio_faccao': case 'saldo': return checarColetivo(E, c.tipo, s, o, resolver(c.valor, papeis));
      case 'parte_acordo': case 'acordo_estado': return checarAcordo(E, c.tipo, s, o, resolver(c.valor, papeis)); // P18-E-01 // v4.36 · P05-G
      case 'lei': return false; // v4.10 · P03-D-06: o universo proíbe o operador (a lei vem do pacote)
      case 'maximo': return (Number(estadoTx(s)[o]) || 0) <= Number(resolver(c.valor, papeis)); // v4.10 · P03-D-02: fome, sono… abaixo do limite
      case 'minimo': return (Number(estadoTx(s)[o]) || 0) >= Number(resolver(c.valor, papeis)); // v4.10: o mínimo pode vir de um papel ($custo)
      case 'sabe': return !!(E.saber[o] || []).includes(s) || pend.some((ev) => ev.efeitos.some((x) => x.tipo === 'sabe' && x.sujeito === s && x.objeto === o));
      case 'no_lugar': { const ls = localTx(s); const lo = entidades.get(o)?.classe === 'lugar' ? o : (localTx(o) || E.lugarDe[o]); return !ls || !lo || ls === lo; }
      case 'nao_ferido': return !fisicoTx(s).ferido;
      default: return true;
    }
  }
  function estadoTx(s) { const x = { ...(E.estado[s] || {}) }; for (const ev of pend) for (const f of ev.efeitos) if (f.sujeito === s) { if (f.tipo === 'estado') x[f.objeto] = f.valor; if (f.tipo === 'incrementa') x[f.objeto] = (Number(x[f.objeto]) || 0) + (Number(f.valor) || 0) * (f.fator ?? 1); } return x; }
  function localTx(s) { let l = E.local[s]; for (const ev of pend) for (const f of ev.efeitos) if (f.tipo === 'esta_em' && f.sujeito === s) l = f.objeto; return l; }
  function indexar(r) { for (const [idx, k] of [[idxS, r.s], [idxP, r.p], [idxO, String(r.o)]]) (idx.get(k) || idx.set(k, []).get(k)).push(r.id); }
  const FUNCIONAIS = new Set(['esta_em', 'dono', 'estado', 'fisico', 'objetivo']);
  function grafo(ev) {
    for (const f of ev.efeitos) {
      const p = f.tipo === 'estado' || f.tipo === 'fisico' ? `${f.tipo}.${f.objeto}` : f.tipo;
      const o = f.tipo === 'estado' || f.tipo === 'fisico' ? f.valor : f.objeto;
      const chaveF = f.sujeito + '|' + p;
      if (FUNCIONAIS.has(f.tipo) && abertaPor.has(chaveF)) { const ant = relacoes.get(abertaPor.get(chaveF) + 1); ant.fim = ev.instante; }
      const conhecidoPor = f.tipo === 'sabe' ? [f.sujeito] : f.tipo === 'cre' ? [f.sujeito] : [...new Set([ev.papeis.agente, ...(ev.testemunhas || [])].filter(Boolean))];
      const r = { id: 'rel_' + String(++nRel).padStart(6, '0'), s: f.sujeito, p, o, origem: ev.id, inicio: ev.instante, fim: null, confianca: f.tipo === 'cre' ? 0.6 : 1, conhecidoPor };
      relacoes.set(nRel, r); indexar(r); if (FUNCIONAIS.has(f.tipo)) abertaPor.set(chaveF, nRel - 1);
      if (f.tipo === 'refuta') for (const id of idxO.get(String(f.objeto)) || []) { const x = relacoes.get(Number(id.slice(4))); if (x && x.p === 'cre' && x.s === f.sujeito && !x.fim) { x.confianca = 0; x.fim = ev.instante; } } // v6 · BUG-008: só quem recebeu o desmentido // revisão de crença
    }
  }
  function confirmarEvento(ev) {
    ev.id = 'ev_' + String(++nEv).padStart(6, '0'); ev.seq = nEv; ev.estadoAcao ||= 'confirmada'; // ID e sequência só no histórico confirmado: sem buracos
    if (ev.violacoes) violacoes.push({ evento: ev.id, tipo: ev.tipo, falhas: ev.violacoes, instante: ev.instante });
    log.push(congelar(ev)); aplicarEvento(E, ev); grafo(ev); contaTipo[ev.tipo] = (contaTipo[ev.tipo] || 0) + 1;
    evPorId.set(ev.id, ev); indexarCausa(ev); (idxCap.get(ev.instante.cap) || idxCap.set(ev.instante.cap, []).get(ev.instante.cap)).push(ev.seq - 1);
    for (const v of new Set([ev.agente, ...Object.values(ev.papeis)])) if (typeof v === 'string' && v.startsWith('ent_')) (idxEnt.get(v) || idxEnt.set(v, []).get(v)).push(ev.seq - 1);
    if (ev.seq % intervaloSnapshot === 0) { snapshots.push({ seq: ev.seq, E: structuredClone(E) }); if (snapshots.length > MAX_SNAP) snapshots.splice(1, snapshots.length - MAX_SNAP); } // v4.3: snapshots limitados (o 1º, vazio, fica)
  }

  /**
   * Registra um acontecimento. papeis: { agente, paciente, objeto, local, fato, falso, objetivo, resultado, delta… } com
   * chaves externas ('G', nome do lugar…) — o núcleo troca por IDs. transacional: espera a frase ser aceita.
   */
  function emitir(tipo, papeis0 = {}, opcoesEv = {}) {
    const { causas = [], testemunhas = [], intencao = null, fonte = null, transacional = false, campo = null } = opcoesEv;
    const regra = ops.get(tipo);
    if (!regra) throw new Error(`evento desconhecido: "${tipo}". Registre o operador com registrarAcao(tipo, { pre, efe }) antes de emitir.`);
    emitindoTx = transacional; const papeis = normalizarPapeis(papeis0);
    const ev = { id: null, seq: null, tipo, agente: papeis.agente || null, papeis, local: papeis.local || E.local[papeis.agente] || null, instante: { ...instanteAtual },
      precondicoes: regra.pre.map((c) => ({ ...c, sujeito: resolver(c.sujeito, papeis), objeto: resolver(c.objeto, papeis) })),
      efeitos: regra.efe.map((c) => ({ ...c, sujeito: resolver(c.sujeito, papeis), objeto: resolver(c.objeto, papeis), valor: resolver(c.valor, papeis), ...(campo ? { campo } : {}) })),
      causas: causas.filter(Boolean), testemunhas: testemunhas.map((t) => (typeof t === 'string' && t.startsWith('ent_') && entidades.has(t) ? t : pers(t))).filter(Boolean), /* v4.24: aceita IDs (a percepção devolve IDs) */ intencao, fonte, observavel: regra.observavel || 'visivel' };
    if (papeis.objeto && entidades.get(papeis.objeto)?.local && !papeis.local) { papeis.local = entidades.get(papeis.objeto).local; ev.local ||= papeis.local; }
    const falhas = regra.pre.filter((c) => !checar(c, papeis)).map((c) => c.tipo);
    const usadas = regra.pre.filter((c) => c.tipo === 'vivo').map((c) => resolver(c.sujeito, papeis)).filter((x) => x && fisicoTx(x).vivo === false).map((x) => excecaoPara('vivo', x)).filter(Boolean);
    if (usadas.length) ev.excecoes = usadas.map((x) => ({ condicao: x.condicao, marca: x.marca, porque: x.porque || null }));
    emitindoTx = false;
    // tentativa (seção 15): a ação acontece como tentativa; se falhar, os efeitos de fracasso substituem os de sucesso
    if (opcoesEv.tentativa) { ev.estadoAcao = opcoesEv.fracassou || falhas.length ? 'fracassada' : 'tentada'; if (ev.estadoAcao === 'fracassada') { ev.efeitos = (regra.falha || []).map((c) => ({ ...c, sujeito: resolver(c.sujeito, papeis), objeto: resolver(c.objeto, papeis), valor: resolver(c.valor, papeis) })); delete ev.violacoes; if (transacional) { pend.push(ev); return null; } confirmarEvento(ev); return ev.id; } }
    if (falhas.length) ev.violacoes = falhas;
    if (transacional) { pend.push(ev); return null; }
    // v6 · P01-A: o núcleo é a autoridade — evento que viola restrição obrigatória não entra no histórico (vira tentativa recusada)
    if (falhas.some((f) => DURAS.has(f))) { rejeitados.push({ tipo, papeis, instante: ev.instante, falhas, estadoAcao: 'rejeitada' }); violacoes.push({ evento: null, tipo, falhas, instante: ev.instante, recusado: true }); return null; }
    confirmarEvento(ev);
    if (ev.efeitos.some((f) => f.tipo === 'et' && f.objeto === 'avancar')) for (const id of prazosVencidos(E)) emitir('prazo_vencido', { prazo: id }, { fonte: 'relógio', causas: [ev.id] }); // v4.24 · P03-E-05
    return ev.id;
  }
  const confirmar = () => { for (const ev of pend) { if (ev.violacoes?.some((f) => DURAS.has(f))) { rejeitados.push({ tipo: ev.tipo, papeis: ev.papeis, instante: ev.instante, falhas: ev.violacoes }); continue; } confirmarEvento(ev); } pend = []; entTx = []; };
  const desfazerEntidades = (ids) => { for (let k = ids.length - 1; k >= 0; k--) { const id = ids[k]; const e = entidades.get(id); if (!e) continue; const inst = instDe.get(id); if (inst !== undefined) { if (porInstancia.get(inst) === id) porInstancia.delete(inst); instDe.delete(id); } entidades.delete(id); porChave.delete(e.chave); if (Number(id.slice(4)) === nEnt) nEnt--; } };
  const descartar = () => { pend = []; desfazerEntidades(entTx); entTx = []; };
  // v4.44 · P03-G-03: marco dentro da transação — volta só o que foi emitido depois dele (texto montado e descartado antes de virar frase)
  const marco = () => ({ p: pend.length, e: entTx.length });
  const voltarAoMarco = (m) => { if (!m) return; if (pend.length > m.p) pend.length = m.p; if (entTx.length > m.e) { const extra = entTx.splice(m.e); desfazerEntidades(extra); } };
  function normalizarPapeis(papeis0) {
    const papeis = {};
    for (const [k, v] of Object.entries(papeis0)) {
      if (v == null) continue;
      papeis[k] = typeof v === 'string' && v.startsWith('ent_') && entidades.has(v) ? v : k === 'acordo' ? entidade('acordo:' + v, { classe: 'acordo', nome: String(v) }) : ['agente', 'paciente', 'destinatario'].includes(k) ? pers(v) : ['local', 'destino', 'origem', 'pai'].includes(k) ? entidade('lugar:' + v, { classe: 'lugar', nome: v }) : ['objeto', 'recipiente'].includes(k) && typeof v === 'object' && v.instancia ? (papeis.local = entidade('lugar:' + v.lugar, { classe: 'lugar', nome: v.lugar }), idDaInstancia(v)) : k === 'objeto' && typeof v === 'object' ? (papeis.local = entidade('lugar:' + v.lugar, { classe: 'lugar', nome: v.lugar }), entidade(`obj:${v.lugar}#${v.nome}`, { classe: 'objeto', nome: v.nome, prototipo: v.nome })) : k === 'objetivo' && typeof v === 'object' ? entidade('obj_' + v.id, { classe: 'objetivo', nome: v.descricao, tipoObjetivo: v.tipo || 'objetivo', dono: v.dono ? pers(v.dono) : null }) : v;
    }
    return papeis;
  }
  /** v4.8 · P03-B: quais pré-condições de um operador falhariam agora (sem emitir nada nem criar entidade fora da transação). */
  function previa(tipo, papeis0) { const regra = ops.get(tipo); if (!regra) return null; const marca = entTx.length, tx0 = emitindoTx; emitindoTx = true; const papeis = normalizarPapeis(papeis0); emitindoTx = tx0; const f = regra.pre.filter((c) => !checar(c, papeis)).map((c) => c.tipo); desfazerEntidades(entTx.splice(marca)); return f; }
  /** Registra um operador novo (validado): pré-condições e efeitos só com tipos que o núcleo conhece. */
  function registrarAcao(tipo, regra) {
    if (!/^[a-z_]{2,40}$/.test(tipo)) throw new Error(`nome de operador inválido: ${tipo}`);
    for (const c of regra?.pre || []) if (!CONDICOES.has(c.tipo)) throw new Error(`condição desconhecida em ${tipo}: ${c.tipo}`);
    for (const e of regra?.efe || []) if (!EFEITOS.has(e.tipo)) throw new Error(`efeito desconhecido em ${tipo}: ${e.tipo}`);
    for (const e of regra?.falha || []) if (!EFEITOS.has(e.tipo)) throw new Error(`efeito de fracasso desconhecido em ${tipo}: ${e.tipo}`);
    ops.set(tipo, { pre: regra.pre || [], efe: regra.efe || [], falha: regra.falha || [], observavel: regra.observavel || 'visivel' }); return tipo;
  }
  /** Restrição obrigatória (49): a frase candidata produziu evento que viola pré-condição? */
  // restrição obrigatória: morto não age, curar quem não está ferido; posse de outro fica como aviso (a cena já controla a posse local)
  const ultimoPendenteRecusado = () => !!pend[pend.length - 1]?.violacoes?.some((v) => DURAS.has(v)); // v4.7: o mundo pergunta antes de mudar
  const pendenteViolado = () => pend.find((ev) => ev.violacoes?.some((v) => DURAS.has(v))) || null;

  /** v4.2 · P02-D: checkpoint do núcleo — tudo o que é preciso para continuar sem reprocessar, com hash de integridade. */
  /** v4.3 · BUG-031: tira da memória os eventos dos capítulos ≤ ateCap (prefixo do histórico) e devolve-os para quem os
   * arquiva; índices por id/capítulo/entidade passam a cobrir só a janela. Nunca com transação aberta. */
  function paginar(ateCap) {
    if (pend.length) throw new Error('paginação com transação aberta');
    // v4.12 · BUG-031-05: auditoria (violações e recusas) sai com o histórico — ficam as contagens e os 8 primeiros exemplos;
    // snapshots anteriores à janela não servem mais à reconstrução (ela precisa do histórico desde o snapshot)
    let v = 0; while (v < violacoes.length && violacoes[v].instante.cap <= ateCap) v++;
    for (const x of violacoes.splice(0, v)) { AUD.violacoes++; for (const f of x.falhas) AUD.porTipo[f] = (AUD.porTipo[f] || 0) + 1; if (AUD.exemplos.length < 8) AUD.exemplos.push(x); }
    let r = 0; while (r < rejeitados.length && rejeitados[r].instante.cap <= ateCap) r++; AUD.rejeitados += r; rejeitados.splice(0, r);
    let n = 0; while (n < log.length && log[n].instante.cap <= ateCap) n++;
    if (n) { const limite = log[n - 1].seq; for (let k = snapshots.length - 1; k >= 1; k--) if (snapshots[k].seq < limite) snapshots.splice(k, 1); while (snapshots.length > 2) snapshots.splice(1, 1); } // com janela: o snapshot inicial e o último (cada um é uma cópia da projeção inteira)
    if (!n) return [];
    const saem = log.splice(0, n); baseLog += n;
    for (const ev of saem) { evPorId.delete(ev.id); idxCap.delete(ev.instante.cap); }
    for (const [k, l] of idxEnt) { let i = 0; while (i < l.length && l[i] < baseLog) i++; if (i === l.length) idxEnt.delete(k); else if (i) l.splice(0, i); }
    if (frio) { // v4.27 · P02-C: o que sai da janela continua consultável pelo índice no frio
      const porCap = new Map(), porEnt = new Map();
      for (const ev of saem) {
        frio.gravar('ev', ev.id, ev); (porCap.get(ev.instante.cap) || porCap.set(ev.instante.cap, []).get(ev.instante.cap)).push(ev.id);
        for (const e of entsDe(ev)) { const m = porEnt.get(e) || porEnt.set(e, new Map()).get(e); (m.get(ev.instante.cap) || m.set(ev.instante.cap, []).get(ev.instante.cap)).push(ev.id); }
        for (const c of ev.causas || []) frio.gravar('icausa', c, [...(frio.ler('icausa', c) || []), ev.id]);
      }
      for (const [cp, ids] of porCap) frio.gravar('icap', String(cp), [...(frio.ler('icap', String(cp)) || []), ...ids]);
      for (const [e, m] of porEnt) for (const [cp, ids] of [...m].sort((a, b) => a[0] - b[0])) {
        const ult = ultCapEnt.get(e); const chave = e + '@' + cp;
        if (ult === cp) { const r = frio.ler('ient', chave); frio.gravar('ient', chave, { ids: [...r.ids, ...ids], ant: r.ant }); }
        else { frio.gravar('ient', chave, { ids, ant: ult ?? null }); ultCapEnt.set(e, cp); }
      }
    }
    for (const ev of saem) for (const c of ev.causas || []) { const l = idxCausa.get(c); if (!l) continue; const i = l.indexOf(ev.id); if (i >= 0) l.splice(i, 1); if (!l.length) idxCausa.delete(c); }
    return saem;
  }
  /** v4.4 · BUG-031: saem da memória as relações encerradas em capítulos ≤ ateCap e as permanentes (saber, tentar, vínculo)
   * começadas até lá — só consultas de história as liam; ficam as funcionais abertas (podem ser encerradas) e as crenças
   * abertas (podem ser desmentidas). Devolve as que saíram, para quem as arquiva. */
  const OBJ_FINAIS = new Set(['concluido', 'frustrado', 'abandonado', 'impossivel', 'cumpridoPorOutro', 'substituido', 'alterado', 'cancelado', 'cumprido', 'expirado']);
  function paginarRelacoes(ateCap) {
    const saem = []; for (const [n, r] of relacoes) if (r.fim ? r.fim.cap <= ateCap : (r.inicio.cap <= ateCap && r.p !== 'cre' && !FUNCIONAIS.has(r.p.split('.')[0]))) { relacoes.delete(n); saem.push(r); if (!r.fim) abertasFora++; }
    // v4.12 · BUG-031-01: objetivo em estado final não muda mais — a relação aberta, a entrada da projeção e a ficha da entidade
    // saem da RAM (vão na página); fica só a chave → id, para quem citar o objetivo de novo achar a mesma identidade
    if (!pend.length) for (const [n, r] of relacoes) if (r.p === 'objetivo' && !r.fim && OBJ_FINAIS.has(r.o) && r.inicio.cap <= ateCap) { relacoes.delete(n); saem.push(r); abertasFora++; abertaPor.delete(r.s + '|objetivo'); const e = entidades.get(r.s); if (e) { if (frio) frio.gravar('entfora', r.s, e.nome); else entidadesFora.set(r.s, e.nome); entidades.delete(r.s); } delete E.objetivos[r.s]; }
    if (saem.length) { const fora = new Set(saem.map((r) => r.id)); for (const idx of [idxS, idxP, idxO]) for (const [k, l] of idx) { const f = l.filter((id) => !fora.has(id)); if (!f.length) idx.delete(k); else if (f.length !== l.length) idx.set(k, f); } }
    return saem;
  }
  function exportarEstado() {
    if (pend.length) throw new Error('checkpoint com transação aberta: confirme ou descarte antes');
    const corpo = { versaoSchema: 1, universo, contadores: { nEnt, nEv, nRel }, baseLog, contaTipo, instante: instanteAtual, entidades: [...entidades.values()], chaves: [...porChave.entries()], log, relacoes: [...relacoes.values()], abertaPor: [...abertaPor.entries()], violacoes, rejeitados, E, snapshots: snapshots.slice(-2), ...(ultCapEnt.size ? { ultCapEnt: [...ultCapEnt] } : {}), excecoes: EXC, operadores: [...ops.entries()].filter(([k]) => !ACOES[k]) };
    const json = JSON.stringify(corpo); return { ...JSON.parse(json), hash: hashEstado(json) };
  }
  /** Seção 8: reconstrói a projeção até uma sequência, a partir do snapshot anterior. */
  function reconstruir(ateSeq = Infinity) {
    const snap = [...snapshots].reverse().find((s) => s.seq <= ateSeq) || snapshots[0];
    if (snap.seq < baseLog) throw new Error(`reconstrução até ${ateSeq} precisa de eventos já paginados (em memória desde ${baseLog + 1})`);
    const R = structuredClone(snap.E);
    for (const ev of log) if (ev.seq > snap.seq && ev.seq <= ateSeq) aplicarEvento(R, ev);
    return R;
  }

  // ───────── consultas ─────────
  const foraNome = (id) => entidadesFora.get(id) ?? (frio ? frio.ler('entfora', id) : undefined); // v4.18 · BUG-031-01: com frio, o nome das entidades arquivadas fica nele
  const nomeDe = (id) => entidades.get(id)?.nome || foraNome(id) || id;
  const consultasHist = (id, limite = Infinity) => { const jan = (idxEnt.get(id) || []).map((i) => log[i - baseLog]).filter(Boolean); if (jan.length >= limite || !frio) return jan.slice(Math.max(0, jan.length - limite)); const ids = []; let cp = ultCapEnt.get(id); while (cp != null && ids.length + jan.length < limite) { const r = frio.ler('ient', id + '@' + cp); if (!r) break; ids.unshift(...r.ids); cp = r.ant; } const fora = ids.slice(Math.max(0, ids.length - (limite - jan.length))).map((x) => frio.ler('ev', x)); return [...fora, ...jan]; }; // v4.27 · P02-C-01 (usado também pela progressão)
  const C_pend = () => ({ promessas: Object.entries(E.objetivos).filter(([oid, est]) => !OBJ_FINAIS.has(est) && entidades.get(oid)?.tipoObjetivo === 'promessa').map(([oid, est]) => ({ id: oid, nome: nomeDe(oid), estado: est })),
      prazos: Object.entries(E.tempo?.prazos || {}).filter(([, x]) => x.estado === 'aberto').map(([pid, x]) => ({ id: pid, ...x })),
      segredos: Object.entries(E.segredos || {}).filter(([f, x]) => (E.saber[f] || []).every((q) => x.guardioes.includes(q))).map(([f, x]) => ({ fato: f, guardioes: x.guardioes.map(nomeDe), desde: x.desde })) }); // v4.27 · P02-C-04
  const acharEnt = (txt, classe) => { const t = String(txt).toLowerCase(); return [...entidades.values()].filter((e) => (!classe || e.classe === classe) && (e.nome.toLowerCase().includes(t) || e.apelidos.some((a) => a.toLowerCase().includes(t)))); };
  const consultas = {
    quemPossui: (obj) => acharEnt(obj, 'objeto').filter((e) => E.posse[e.id]).map((e) => ({ objeto: e.nome, onde: e.lugarInicial || (e.chave.startsWith('obj:') ? e.chave.split(':')[1].split('#')[0] : nomeDe(E.lugarDe[e.id])), dono: nomeDe(E.posse[e.id]) })),
    quemSabe: (fato) => Object.entries(E.saber).filter(([f]) => f.toLowerCase().includes(String(fato).toLowerCase())).map(([f, q]) => ({ fato: f, sabem: q.map(nomeDe), creemNaMentira: (E.cre[f] || []).map(nomeDe) })),
    ondeEstava: (pessoa, cap) => { const id = acharEnt(pessoa, 'personagem')[0]?.id; if (!id) return null; let onde = null; for (const r of relacoes.values()) if (r.s === id && r.p === 'esta_em' && r.inicio.cap <= cap) onde = r; return onde ? { pessoa: nomeDe(id), lugar: nomeDe(onde.o), desde: onde.inicio } : null; },
    porQue: (evId, prof = 4) => { const cad = []; let fila = [evId]; const visto = new Set(); while (fila.length && cad.length < 20 && prof-- > 0) { const prox = []; for (const id of fila) { if (visto.has(id)) continue; visto.add(id); const ev = evPorId.get(id) || log.find((x) => x.id === id); if (!ev) continue; cad.push({ id: ev.id, tipo: ev.tipo, cap: ev.instante.cap, intencao: ev.intencao, fonte: ev.fonte }); prox.push(...ev.causas); } fila = prox; } return cad; },
    acordosPendentes: (opt) => acordosPendentes({ estadoInterno: E, entidadePorId: (x) => entidades.get(x), acharEntidade: (k) => porChave.get(k) ?? null }, opt), /* P18-E-01 */
    promessasPendentes: () => Object.entries(E.objetivos).filter(([id, est]) => !['concluido', 'frustrado', 'abandonado', 'cancelado', 'cumprido'].includes(est) && entidades.get(id)?.tipoObjetivo === 'promessa').map(([id]) => nomeDe(id)),
    objetivosAtivos: (dono = null) => Object.entries(E.objetivos).filter(([id, est]) => !['concluido', 'frustrado', 'abandonado', 'cancelado', 'cumprido'].includes(est) && (!dono || entidades.get(id)?.dono === dono)).map(([id]) => ({ objetivo: nomeDe(id), tipo: entidades.get(id)?.tipoObjetivo })),
    dependentesDe: (fato) => log.filter((ev) => ev.papeis.fato && String(ev.papeis.fato).includes(fato)).map((ev) => ({ id: ev.id, tipo: ev.tipo, cap: ev.instante.cap })),
    historico: (nome) => { const ids = new Set(acharEnt(nome).map((e) => e.id)); return log.filter((ev) => Object.values(ev.papeis).some((v) => ids.has(v))).slice(-40).map((ev) => ({ id: ev.id, tipo: ev.tipo, cap: ev.instante.cap })); },
  };

  return exporEstado({
    entidadePorId: (id) => { if (entidades.has(id)) return entidades.get(id); const n = foraNome(id); return n != null ? { id, nome: n, classe: 'objetivo', arquivada: true } : undefined; }, pendenteViolado, ultimoPendenteRecusado,
    // v4.7 · BUG-032: estado físico de uma pessoa (vivo, ferido) como o núcleo o vê agora, contando a transação aberta
    fisicoDe: (k) => fisicoTx(typeof k === 'string' && k.startsWith('ent_') ? k : pers(k)),
    // v4.10 · P03-C-02: estado de uma coisa do mundo (pela instância), com a transação aberta; undefined se o núcleo não sabe
    estadoDeInstancia: (inst, k) => { const e = porInstancia.get(inst); if (!e || instDe.get(e) !== inst || !entidades.has(e)) return undefined; const x = estadoTx(e); return k in x ? x[k] : undefined; },
    entidadeDeInstancia: (inst) => { const e = porInstancia.get(inst); return e && instDe.get(e) === inst && entidades.has(e) ? e : null; },
    // v4.34 · P05-I: progressão
    habilidade: (k, hab, cap = instanteAtual.cap ?? 0) => { const e = typeof k === 'string' && k.startsWith('ent_') ? k : porChave.get('pers:' + k); const x = e ? E.habilidades?.[e]?.[hab] : null; if (!x) return null; const d = dominioEm(E, e, hab, cap); return { ...d, niveis: x.niveis.map((n) => ({ ...n })), fontes: x.fontes.map((f) => ({ ...f })), praticadoEm: x.ultimoCap, eventos: x.eventos }; },
    progressaoDe: (k, attr) => { const e = typeof k === 'string' && k.startsWith('ent_') ? k : porChave.get('pers:' + k); if (!e) return []; const out = []; for (const ev of consultasHist(e)) for (const f of ev.efeitos) if (f.sujeito === e && f.objeto === attr && ['incrementa', 'estado'].includes(f.tipo)) out.push({ evento: ev.id, tipo: ev.tipo, cap: ev.instante.cap, efeito: f.tipo, valor: f.tipo === 'incrementa' ? (Number(f.valor) || 0) * (f.fator ?? 1) : f.valor }); return out; },
    estadoDe: (k, attr) => { const e = typeof k === 'string' && k.startsWith('ent_') ? k : porChave.get('pers:' + k); if (!e) return undefined; const x = estadoTx(e); return attr in x ? x[attr] : undefined; }, // v4.10 · P03-C-03: atributo de estado (energia…) sem criar entidade
    // v4.10 · P03-C-01: conhecimento de um personagem, com a transação aberta; ler não cria entidade
    // v4.24 · P03-E: consultas de espaço e tempo (nomes de lugar ou IDs)
    lugarId: (nome) => (typeof nome === 'string' && nome.startsWith('ent_') ? nome : porChave.get('lugar:' + nome)),
    dentroDe: (quem, lugar) => { const q = typeof quem === 'string' && quem.startsWith('ent_') ? quem : porChave.get('pers:' + quem); const l = typeof lugar === 'string' && lugar.startsWith('ent_') ? lugar : porChave.get('lugar:' + lugar); return !!q && !!l && dentroDeET(E, q, l); },
    rota: (de, para, op = {}) => { const a = porChave.get('lugar:' + de) ?? de, b = porChave.get('lugar:' + para) ?? para; const r = rotaET(E, a, b, op); return r && { ...r, caminho: r.caminho.map((x) => nomeDe(x)) }; },
    perceptores: (lugar, op = {}) => perceptoresET(E, porChave.get('lugar:' + lugar) ?? lugar, op),
    relogio: () => E.tempo?.relogio ?? 0,
    prazo: (id) => (E.tempo?.prazos[id] ? { ...E.tempo.prazos[id] } : null),
    saberDe: (k, fato) => { const e = typeof k === 'string' && k.startsWith('ent_') ? k : porChave.get('pers:' + k); if (!e || !(E.saber[fato] || []).includes(e)) return null; const r = E.prov?.[e + '|' + fato]; return r ? { ...r } : null; }, // v4.22 · P04-D-01
    crencaDe: (k, fato) => { const e = typeof k === 'string' && k.startsWith('ent_') ? k : porChave.get('pers:' + k); const r = e && E.provCre?.[e + '|' + fato]; return r ? JSON.parse(JSON.stringify(r)) : null; }, // v4.22 · P04-D-02
    todosOsSaberes: () => Object.entries(E.saber).flatMap(([f, ids]) => ids.map((id) => ({ quem: id, fato: f, ...(E.prov?.[id + '|' + f] || {}) }))),
    sabe: (k, fato) => { const e = typeof k === 'string' && k.startsWith('ent_') ? k : porChave.get('pers:' + k); if (!e) return false; return (E.saber[fato] || []).includes(e) || pend.some((ev) => ev.efeitos.some((x) => x.tipo === 'sabe' && x.sujeito === e && x.objeto === fato)); },
    fatosDe: (k) => { const e = typeof k === 'string' && k.startsWith('ent_') ? k : porChave.get('pers:' + k); if (!e) return []; const r = Object.keys(E.saber).filter((f) => E.saber[f].includes(e)); for (const ev of pend) for (const x of ev.efeitos) if (x.tipo === 'sabe' && x.sujeito === e && !r.includes(x.objeto)) r.push(x.objeto); return r; },
    // v4.7 · BUG-032: quem carrega a instância do mundo, pelo nome (como o mundo a conhece); sem entidade, ninguém
    posseDeInstancia: (inst) => { const ent = porInstancia.get(inst); if (!ent) return null; const d = posseTx(ent); return d ? entidades.get(d)?.nome ?? null : null; }, /* pelo nome, como o mundo o registrava */
    relacaoDe: (a, b, campo) => { const ea = porChave.get('pers:' + a), eb = porChave.get('pers:' + b); return ea && eb ? relTx(ea, eb, campo) : 0; }, /* ler não cria entidade */ entidade, criarEntidade, registrarAcao, registrarExcecao, marcar, operadores: () => [...ops.keys()], get rejeitados() { return rejeitados; }, pers, emitir, confirmar, descartar, marco, voltarAoMarco, reconstruir, consultas,
    eventoPorId: (id) => evPorId.get(id) || null, previa, eventosDoCapitulo: (cap) => (idxCap.get(cap) || []).map((i) => log[i - baseLog]), eventosDaEntidade: (id, limite = Infinity) => { const l = idxEnt.get(id) || []; return l.slice(Math.max(0, l.length - limite)).map((i) => log[i - baseLog]).filter(Boolean); },
    exportarEstado, 
    // v4.27 · P02-C: consultas que atravessam a janela (o paginado vem do frio pelo índice; sem frio, só a janela)
    buscarEvento: (id) => evPorId.get(id) || (frio ? frio.ler('ev', id) ?? null : null),
    historicoDaEntidade: consultasHist,
    eventosEntre: (capA, capB) => { const out = []; for (let c = capA; c <= capB; c++) { if (idxCap.has(c)) { out.push(...idxCap.get(c).map((i) => log[i - baseLog])); continue; } const ids = frio?.ler('icap', String(c)); if (ids) out.push(...ids.map((x) => frio.ler('ev', x))); } return out; },
    efeitosDe: (id) => { const ids = [...(frio?.ler('icausa', id) || []), ...(idxCausa.get(id) || [])]; return ids.map((x) => evPorId.get(x) || frio?.ler('ev', x)).filter(Boolean); },
    pendencias: C_pend,
    indicesPersistentes: () => !!frio,
    // v4.31 · P04-B-02: procura sem criar — chave de personagem, id ou nome exato
    acharEntidade: (v) => { if (v == null) return null; const t = String(v); if (t.startsWith('ent_')) return entidades.has(t) ? t : null; if (t.includes(':') && porChave.has(t)) return porChave.get(t); const k = porChave.get('pers:' + t); if (k) return k; for (const e of entidades.values()) if (e.nome === t) return e.id; return null; }, capAtual: () => instanteAtual.cap ?? 0,
    // v4.29 · P15-F-02: retrato do mundo para o inspetor — cada personagem (lugar, vivo, ferido, o que carrega, estado) e as pendências
    retrato: (ids = null) => ({ instante: { ...instanteAtual }, personagens: (ids ? ids.map((k) => entidades.get(typeof k === 'string' && k.startsWith('ent_') ? k : porChave.get('pers:' + k))).filter(Boolean) : [...entidades.values()].filter((e) => e.classe === 'personagem').slice(0, 24)).map((e) => ({ id: e.id, nome: e.nome, lugar: E.local[e.id] ? nomeDe(E.local[e.id]) : null, vivo: E.fisico[e.id]?.vivo !== false, ferido: !!E.fisico[e.id]?.ferido, carrega: Object.entries(E.posse).filter(([, d]) => d === e.id).map(([o]) => nomeDe(o)).slice(0, 8), estado: Object.fromEntries(Object.entries(E.estado[e.id] || {}).filter(([, v]) => typeof v !== 'object').slice(0, 8)) })),
      pendencias: (({ promessas, prazos, segredos }) => ({ promessas: promessas.map((x) => x.nome), prazos: prazos.map((x) => x.descricao || x.id), segredos: segredos.length }))(C_pend()), eventos: baseLog + log.length }),
    totalEventos: () => baseLog + log.length, eventosDesde: (i) => log.slice(Math.max(0, i - baseLog)), primeiroEmMemoria: () => baseLog, paginar, paginarRelacoes, // leitura rápida sem passar pelo proxy (cópia rasa de eventos congelados)
    get estado() { return somenteLeitura(E); }, get estadoInterno() { return E; }, get eventos() { return logRO; }, get eventosEmMemoria() { return logJanela; }, get relacoes() { return Object.freeze([...relacoes.values()]); }, get violacoes() { return violacoes; },
    definirInstante(i) { instanteAtual = { ...instanteAtual, ...i }; },
    ultimo: () => log[log.length - 1]?.id || null,
    exportar() {
      const porTipo = { ...contaTipo };
      const porClasse = {}; for (const e of entidades.values()) porClasse[e.classe] = (porClasse[e.classe] || 0) + 1;
      return { entidades: entidades.size, porClasse, eventos: baseLog + log.length, eventosEmMemoria: log.length, porTipo, relacoes: nRel, relacoesEmMemoria: relacoes.size, relacoesAbertas: abertasFora + [...relacoes.values()].filter((r) => !r.fim).length, snapshots: snapshots.length, violacoes: AUD.violacoes + violacoes.length, violacoesPorTipo: violacoes.reduce((a, v) => { for (const f of v.falhas) a[f] = (a[f] || 0) + 1; return a; }, { ...AUD.porTipo }), exemplosViolacao: [...AUD.exemplos, ...violacoes].slice(0, 8),
        ultimosEventos: log.slice(-25).map((ev) => ({ id: ev.id, tipo: ev.tipo, cap: ev.instante.cap, agente: nomeDe(ev.agente), papeis: Object.fromEntries(Object.entries(ev.papeis).map(([k, v]) => [k, typeof v === 'string' && v.startsWith('ent_') ? nomeDe(v) : v])), causas: ev.causas, intencao: ev.intencao })) };
    },
  }, { entidades, porChave, log, contaTipo, snapshots, relacoes, idxS, idxP, idxO, abertaPor, violacoes, rejeitados, AUD, entidadesFora, ops, EXC, idxCap, idxEnt, evPorId, porInstancia, instDe, idxCausa, ultCapEnt }, {
    baseLog: [() => baseLog, (x) => { baseLog = x; }], abertasFora: [() => abertasFora, (x) => { abertasFora = x; }], nEnt: [() => nEnt, (x) => { nEnt = x; }], nEv: [() => nEv, (x) => { nEv = x; }], nRel: [() => nRel, (x) => { nRel = x; }],
    pend: [() => { if (pend.length) throw new Error('checkpoint com transação aberta no núcleo'); return 0; }, () => { pend = []; }],
    E: [() => E, (x) => { E = x; }], instanteAtual: [() => instanteAtual, (x) => { instanteAtual = x; }], entTx: [() => entTx, (x) => { entTx = x; }],
    emitindoTx: [() => emitindoTx, (x) => { emitindoTx = x; }], congelado: [() => 0, () => { for (const ev of log) congelar(ev); }] });
}

/** Perguntas em português sobre o núcleo de uma obra (obra.nucleoAPI). */
export function consultarNucleo(N, pergunta) {
  if (!N) return ['núcleo indisponível'];
  const q = String(pergunta || '').toLowerCase().trim().replace(/\?$/, '');
  const C = N.consultas; let m;
  const lista = (r, f) => (r && r.length ? r.map(f) : ['nada registrado']);
  if ((m = q.match(/^quem (tem|possui|está com|esta com) (o |a |os |as )?(.+)$/))) return lista(C.quemPossui(m[3]), (x) => `${x.objeto} (${x.onde}): com ${x.dono}`);
  if ((m = q.match(/^quem sabe (de |do |da |sobre )?(.+)$/))) return lista(C.quemSabe(m[2]), (x) => `${x.fato}: sabem ${x.sabem.join(', ') || 'ninguém'}${x.creemNaMentira.length ? `; acreditam numa mentira: ${x.creemNaMentira.join(', ')}` : ''}`);
  if ((m = q.match(/^onde estava (o |a )?(.+?) no cap[ií]tulo (\d+)$/))) { const r = C.ondeEstava(m[2], +m[3]); return r ? [`${r.pessoa}: ${r.lugar} (desde o capítulo ${r.desde.cap}, dia ${r.desde.dia})`] : ['sem registro']; }
  if (/^(promessas|promessas pendentes)$/.test(q)) return lista(C.promessasPendentes(), (x) => x);
  if ((m = q.match(/^objetivos( de (.+))?$/))) { return lista(C.objetivosAtivos(m[2] ? [...N.eventos].find((ev) => ev.agente && N.entidadePorId(ev.agente)?.nome.toLowerCase().includes(m[2]))?.agente : null), (x) => `${x.objetivo} (${x.tipo})`); }
  if ((m = q.match(/^(hist[oó]rico|o que aconteceu com) (de |do |da )?(o |a )?(.+)$/))) return lista(C.historico(m[4]), (x) => `${x.id} · cap. ${x.cap} · ${x.tipo}`);
  if ((m = q.match(/^por que (.+)$/))) { const alvo = m[1]; const cands = [...N.eventos].reverse(); const ev = cands.find((e) => e.causas.length && (e.intencao?.toLowerCase().includes(alvo) || Object.values(e.papeis).some((v) => String(N.entidadePorId(v)?.nome || v).toLowerCase().includes(alvo)))) || cands.find((e) => e.intencao?.toLowerCase().includes(alvo) || Object.values(e.papeis).some((v) => String(N.entidadePorId(v)?.nome || v).toLowerCase().includes(alvo))); return ev ? C.porQue(ev.id).map((x) => `${x.id} · cap. ${x.cap} · ${x.tipo}${x.intencao ? ' — ' + x.intencao : ''}`) : ['sem registro']; }
  return ['perguntas: quem tem X · quem sabe X · onde estava X no capítulo N · promessas · objetivos de X · histórico de X · por que X'];
}
