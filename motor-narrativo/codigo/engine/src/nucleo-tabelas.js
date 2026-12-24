/**
 * Motor narrativo — v5.47 · P15-A-01: nucleo-tabelas.js — declarações de nucleo.js que não dependem do resto do módulo
 * (tabelas e auxiliares), separadas para que nenhum arquivo do motor passe de 60 KB. Gerado por codemod; o
 * comportamento é o mesmo.
 */
import { exporEstado } from './serializacao.js';
import { aplicarColetivo, ACOES_COLETIVAS, checarColetivo } from './coletivos.js';
import { aplicarAcordo, ACOES_ACORDO, checarAcordo, acordosPendentes } from './acordos.js';
import { aplicarEspacoTempo, ACOES_ESPACO_TEMPO, prazosVencidos, dentroDe as dentroDeET, rota as rotaET, perceptores as perceptoresET } from './espaco-tempo.js';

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
  // MN-D02: relato de terceiro, previsão, negação e intenção também são registros do ouvinte ou do agente (provCre), nunca verdade
  relatar: { observavel: 'visivel', pre: [{ tipo: 'vivo', sujeito: '$agente' }], efe: [{ tipo: 'cre', sujeito: '$paciente', objeto: '$fato' }] },
  prever: { observavel: 'oculto', pre: [], efe: [{ tipo: 'cre', sujeito: '$agente', objeto: '$fato' }] },
  supor: { observavel: 'oculto', pre: [], efe: [{ tipo: 'cre', sujeito: '$agente', objeto: '$fato' }] },
  negar: { observavel: 'visivel', pre: [], efe: [{ tipo: 'cre', sujeito: '$paciente', objeto: '$fato' }] },
  pretender: { observavel: 'oculto', pre: [{ tipo: 'vivo', sujeito: '$agente' }], efe: [{ tipo: 'cre', sujeito: '$agente', objeto: '$fato' }] },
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
  contar: { pre: [{ tipo: 'vivo', sujeito: '$agente' }, { tipo: 'sabe_fato', sujeito: '$agente', objeto: '$fato' }], efe: [{ tipo: 'sabe', sujeito: '$agente', objeto: '$fato' }, { tipo: 'sabe', sujeito: '$paciente', objeto: '$fato' }] },
  // v4.34 · P05-I: progressão — habilidade (prática, ensino), dinheiro, posto e influência só mudam por evento
  praticar_habilidade: { pre: [{ tipo: 'vivo', sujeito: '$agente' }], efe: [{ tipo: 'habilidade', sujeito: '$agente', objeto: '$habilidade', valor: '$intensidade' }] },
  ensinar_habilidade: { pre: [{ tipo: 'vivo', sujeito: '$agente' }, { tipo: 'vivo', sujeito: '$paciente' }], efe: [{ tipo: 'ensino', sujeito: '$paciente', objeto: '$habilidade', valor: '$agente' }] },
  usar_tecnica: { pre: [{ tipo: 'vivo', sujeito: '$agente' }, { tipo: 'recurso', sujeito: '$agente', objeto: '$recurso', valor: '$custo' }], efe: [{ tipo: 'incrementa', sujeito: '$agente', objeto: '$recurso', valor: '$custo', fator: -1 }] }, // MN-D05: técnica com custo; sem recurso suficiente, falha com o motivo
  pagar: { pre: [{ tipo: 'vivo', sujeito: '$agente' }], efe: [{ tipo: 'incrementa', sujeito: '$agente', objeto: 'dinheiro', valor: '$valor', fator: -1 }, { tipo: 'incrementa', sujeito: '$paciente', objeto: 'dinheiro', valor: '$valor' }] },
  receber_renda: { pre: [], efe: [{ tipo: 'incrementa', sujeito: '$paciente', objeto: 'dinheiro', valor: '$valor' }] },
  mudar_posto: { pre: [], efe: [{ tipo: 'estado', sujeito: '$paciente', objeto: 'posto', valor: '$posto' }] },
  ganhar_influencia: { pre: [], efe: [{ tipo: 'incrementa', sujeito: '$paciente', objeto: 'influencia', valor: '$valor' }] },
};

export const CONDICOES = new Set(['vivo', 'ferido', 'livre_ou_dono', 'existe', 'cabe', 'portador', 'estado_igual', 'minimo', 'sabe', 'no_lugar', 'nao_ferido', 'maximo', 'lei', 'membro', 'caixa', 'apoio_faccao', 'saldo', 'parte_acordo', 'acordo_estado', 'recurso', 'sabe_fato']);

export const EFEITOS = new Set(['esta_em', 'dono', 'estado', 'fisico', 'sabe', 'cre', 'revisa', 'refuta', 'relacao', 'objetivo', 'tentou', 'contido', 'proprietario', 'devolve', 'destruido', 'incrementa', 'tempo_corpo', 'et', 'segredo', 'habilidade', 'ensino', 'org', 'acordo']);

const congelar = (o) => { if (o && typeof o === 'object' && !Object.isFrozen(o)) { Object.freeze(o); for (const v of Object.values(o)) congelar(v); } return o; };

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

export const TIPOS_CRENCA = ['crenca', 'suspeita', 'hipotese', 'rumor', 'mentira', 'relato', 'previsao', 'negacao', 'intencao'];

export function registrarCrenca(E, s, o, ev) {
  const pp = ev.papeis || {}; const P = (E.provCre ||= {}); const tipo = pp.tipoCrenca || (ev.tipo === 'mentir' ? 'mentira' : ev.tipo === 'suspeitar' ? 'suspeita' : ev.tipo === 'rumor' ? 'rumor' : ev.tipo === 'relatar' ? 'relato' : ev.tipo === 'prever' ? 'previsao' : ev.tipo === 'negar' ? 'negacao' : ev.tipo === 'pretender' ? 'intencao' : ['deduzir', 'supor', 'hipotese'].includes(ev.tipo) ? 'hipotese' : 'crenca');
  let confianca = { crenca: 0.8, suspeita: 0.4, hipotese: 0.5, rumor: 0.5, mentira: 0.6, relato: 0.6, previsao: 0.5, negacao: 0.6, intencao: 1 }[tipo];
  if (tipo === 'rumor') { const a = pp.agente; const base = a == null ? 0.6 : P[a + '|' + o]?.confianca ?? (E.saber[o]?.includes(a) ? E.prov?.[a + '|' + o]?.confianca ?? 0.85 : 0.6); confianca = +(base * 0.7).toFixed(4); } // cada boca a mais tira 30%
  if (pp.confianca != null) confianca = Number(pp.confianca);
  const velho = P[s + '|' + o]; if (velho && velho.estado !== 'abandonada' && velho.confianca >= confianca) return;
  P[s + '|' + o] = { tipo, fonte: pp.agente ?? null, evidencia: pp.evidencia ?? ev.id ?? null, confianca, data: ev.instante?.cap ?? null, estado: 'ativa', ...(velho?.revisoes ? { revisoes: velho.revisoes } : {}) };
}

export function validarSaber(r) {
  const p = []; if (!r || typeof r !== 'object') return ['sem registro'];
  for (const k of ['fonte', 'evidencia', 'confianca', 'data', 'metodo']) if (!(k in r)) p.push('falta ' + k);
  if (!(typeof r.confianca === 'number' && r.confianca >= 0 && r.confianca <= 1)) p.push('confiança fora de [0, 1]');
  if (!METODOS_SABER.includes(r.metodo) && typeof r.metodo !== 'string') p.push('método inválido');
  if (r.evidencia == null) p.push('sem evidência');
  return p;
}

const projVazia = () => ({ lugarDe: {}, posse: {}, prop: {}, contido: {}, local: {}, fisico: {}, saber: {}, prov: {}, cre: {}, provCre: {}, refutado: {}, rel: {}, objetivos: {}, estado: {}, tentativas: 0 });

export const NIVEIS_HABILIDADE = [[0, 'novato'], [1, 'aprendiz'], [3, 'competente'], [6, 'experiente'], [10, 'mestre']];

export const FAMILIAS_HABILIDADE = { espada: 'lâmina', faca: 'lâmina', lança: 'haste', bastão: 'haste', arco: 'disparo', besta: 'disparo', infinito: 'técnica', azul: 'técnica', vermelho: 'técnica', cura: 'medicina', ervas: 'medicina' };

const ENSINO = 0.3, TRANSFERENCIA = 0.25, CARENCIA = 3, QUEDA = 0.95;

const nivelDe = (p) => { let n = NIVEIS_HABILIDADE[0][1]; for (const [m, nome] of NIVEIS_HABILIDADE) if (p >= m) n = nome; return n; };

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

export const ESTADOS_ACAO = ['proposta', 'candidata', 'validada', 'executada_temporariamente', 'confirmada', 'rejeitada', 'tentada', 'fracassada', 'interrompida', 'cancelada'];

const hashEstado = (t) => { let h = 0x811c9dc5; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, '0'); };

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

export { congelar, hashEstado, projVazia };
