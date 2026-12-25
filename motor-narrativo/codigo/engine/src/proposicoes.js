/**
 * Motor narrativo — MN-H01: compila um evento confirmado em proposições com polaridade, modalidade, tempo e foco, e
 * dá a leitura básica em português. A proposição principal diz o que foi feito (ou tentado, ou frustrado, ou negado);
 * as proposições de efeito (Fato do contrato MN) só existem quando a ação se realizou — tentativa e fracasso não viram
 * fato no mundo. Tempo é relativo ao ponto da narração (anterior, simultâneo, posterior). Foco escolhe quem abre a
 * frase: o agente (voz ativa) ou o paciente/objeto (voz passiva). Não altera o texto do motor.
 */
export const LEXICO_VERBOS = Object.freeze({
  pegar: { inf: 'pegar', pret: 'pegou', part: 'pego', fut: 'vai pegar' }, abrir: { inf: 'abrir', pret: 'abriu', part: 'aberto', fut: 'vai abrir' },
  atacar: { inf: 'atacar', pret: 'atacou', part: 'atacado', fut: 'vai atacar' }, matar: { inf: 'matar', pret: 'matou', part: 'morto', fut: 'vai matar' },
  contar: { inf: 'contar', pret: 'contou', part: 'contado', fut: 'vai contar' }, mover: { inf: 'ir', pret: 'foi', part: null, fut: 'vai', prep: 'a' },
  fugir: { inf: 'fugir', pret: 'fugiu', part: null, fut: 'vai fugir', prep: 'de' }, dar: { inf: 'dar', pret: 'deu', part: 'dado', fut: 'vai dar' },
});
const MODO = { sucesso: { polaridade: true, modalidade: 'realizado' }, tentativa: { polaridade: true, modalidade: 'tentado' }, falha: { polaridade: true, modalidade: 'frustrado' }, negado: { polaridade: false, modalidade: 'negado' },
  /* MN-Q01: modos que não acontecem no mundo — intenção e desejo (atitude), relato, sonho, hipótese, possibilidade, imaginação, proibição */
  intencao: { polaridade: true, modalidade: 'desejado', atitude: 'intencao' }, desejo: { polaridade: true, modalidade: 'desejado', atitude: 'desejo' }, relato: { polaridade: true, modalidade: 'dito' }, sonho: { polaridade: true, modalidade: 'sonhado' },
  hipotese: { polaridade: true, modalidade: 'hipotetico' }, possivel: { polaridade: true, modalidade: 'possivel' }, imaginado: { polaridade: true, modalidade: 'imaginado' }, proibido: { polaridade: true, modalidade: 'proibido' } };
export function compilarEvento(N, ev, { resultado = 'sucesso', narracao = null, foco = 'agente', generos = {}, fonte = null } = {}) {
  const m = MODO[resultado]; if (!m) throw new Error(`resultado desconhecido: ${resultado}`);
  const nome = (id) => (typeof id === 'string' && id.startsWith('ent_') ? N.entidadePorId(id)?.nome ?? id : id);
  const ref = narracao ?? ev.instante; const cmp = (a, b) => (a.cap - b.cap) || ((a.cena ?? 0) - (b.cena ?? 0)) || ((a.m ?? 0) - (b.m ?? 0));
  const c = cmp(ev.instante, ref); const tempo = { instante: ev.instante, relacao: c < 0 ? 'anterior' : c > 0 ? 'posterior' : 'simultaneo', aspecto: ev.tipo === 'mover' || ev.tipo === 'fugir' ? 'durativo' : 'pontual' };
  const paciente = ev.papeis.objeto ?? ev.papeis.paciente ?? null; const focoEf = foco === 'paciente' && paciente ? 'paciente' : 'agente';
  const principal = { predicado: ev.tipo, argumentos: Object.fromEntries(Object.entries(ev.papeis).map(([k, v]) => [k, nome(v)])), ...m, tempo, foco: focoEf, evento: ev.id, ...(fonte ? { fonte } : {}), generoPaciente: paciente ? (generos[nome(paciente)] ?? N.entidadePorId?.(paciente)?.genero ?? 'm') : null };
  const efeitos = m.modalidade !== 'realizado' ? [] : (ev.efeitos || []).map((f) => ({ sujeito: nome(f.sujeito), predicado: f.tipo, valor: nome(f.objeto ?? f.valor), polaridade: true, modalidade: 'realizado', fonte: ev.id, validade: { de: ev.instante.cap } }));
  return { principal, efeitos };
}
/** leitura básica: três modalidades de ação dão três frases distintas; foco no paciente usa a voz passiva quando há particípio */
export function lerProposicao(p, { lexico = LEXICO_VERBOS } = {}) {
  const v = lexico[p.predicado] ?? { inf: p.predicado, pret: `fez ${p.predicado}`, part: null, fut: `vai ${p.predicado}` }; const a = p.argumentos; const ag = a.agente; const obj = a.objeto ?? a.paciente ?? (a.local && v.prep ? `${v.prep} ${a.local}` : a.local) ?? '';
  const comObj = (s) => (obj ? `${s} ${obj}` : s); const cap = (s) => s[0].toUpperCase() + s.slice(1) + '.';
  if (p.foco === 'paciente' && v.part && (a.objeto ?? a.paciente)) { const pac = a.objeto ?? a.paciente; const part = p.generoPaciente === 'f' ? v.part.replace(/o$/, 'a') : v.part;
    if (p.modalidade === 'realizado') return cap(`${pac} ${p.tempo.relacao === 'posterior' ? 'vai ser' : 'foi'} ${part} por ${ag}`); if (p.modalidade === 'negado') return cap(`${pac} não foi ${part} por ${ag}`); }
  const subj = v.inf.replace(/ar$/, 'asse').replace(/er$/, 'esse').replace(/ir$/, 'isse');
  if (p.modalidade === 'desejado') return cap(comObj(`${ag} ${p.atitude === 'intencao' ? 'pretendia' : 'queria'} ${v.inf}`));
  if (p.modalidade === 'dito') return cap(comObj(`${p.fonte ?? 'alguém'} disse que ${ag} ${v.pret}`));
  if (p.modalidade === 'sonhado') return cap(comObj(`${ag} sonhou que ${v.pret}`));
  if (p.modalidade === 'hipotetico') return cap(comObj(`se ${ag} ${subj}`) + ', tudo mudaria');
  if (p.modalidade === 'possivel') return cap(comObj(`${ag} podia ${v.inf}`));
  if (p.modalidade === 'imaginado') return cap(comObj(`${ag} imaginou ${v.inf}`));
  if (p.modalidade === 'proibido') return cap(comObj(`${ag} não podia ${v.inf}`));
  if (p.modalidade === 'negado') return cap(comObj(`${ag} não ${p.tempo.relacao === 'posterior' ? v.fut : v.pret}`));
  if (p.modalidade === 'tentado') return cap(comObj(`${ag} ${p.tempo.relacao === 'posterior' ? 'vai tentar' : 'tentou'} ${v.inf}`));
  if (p.modalidade === 'frustrado') return cap(comObj(`${ag} tentou ${v.inf}`) + ', sem conseguir');
  return cap(comObj(`${ag} ${p.tempo.relacao === 'posterior' ? v.fut : v.pret}`));
}
