/**
 * Motor narrativo — v5.47 · P15-A-02: tipos formais da seção 120, em JSDoc, com validação de esquema.
 * Cada tipo tem um esquema mínimo: campo → tipo ('string' | 'number' | 'boolean' | 'object' | 'array' | 'function' |
 * 'any'), com '?' para opcional e '|' para alternativas. `validarTipo(nome, valor)` devolve { ok, erros }. Os testes
 * passam objetos reais do motor por estes esquemas. Nada fica guardado no módulo.
 *
 * @typedef {{ instante: object, personagens: object[], pendencias: any, eventos: (number|any[]) }} WorldState retrato do núcleo num instante
 * @typedef {{ entidades: number, porClasse: object, eventos: number }} WorldSnapshot resumo exportado do mundo
 * @typedef {{ id: string, tipo: string, agente: (string|null), papeis: object, instante: object, precondicoes: any[], efeitos: EventDelta[], causas: string[], testemunhas: string[] }} NarrativeEvent
 * @typedef {{ tipo: string, sujeito?: any, objeto?: any, valor?: any }} EventDelta
 * @typedef {{ lema: string, tempoDoModelo: string, constituintes: any[] }} SemanticFrame frame do modelo (gramática composicional)
 * @typedef {{ predicado: string, argumentos: (object|any[]), polaridade: boolean, modalidade: string }} Proposition
 * @typedef {{ id: string, nome: string, papel: string, tracos: object, necessidades: object, objetivos: any[] }} AgentState
 * @typedef {{ fato: any, confianca?: number }} AgentBelief
 * @typedef {{ id: string, estado: string, dono: string, descricao: string, tipo: string, prioridade: number }} AgentGoal
 * @typedef {{ plano: any[], custo: number, expansoes: number }} ActionPlan
 * @typedef {{ planos: any, metodos: any, replanejamentos: any }} NarrativePlan
 * @typedef {{ id: any, tipo: string, fase: string }} ArcState
 * @typedef {{ cap: number, cena: number, verbo: string, evento: string, quem: string }} ScenePlan
 * @typedef {{ moldes: string[] }} BeatPlan
 * @typedef {{ frases: string[], mudou: boolean, coesaoAntes: number, coesaoDepois: number, focos: any[] }} DiscoursePlan
 * @typedef {{ compromissos: any, obrigacoes: any, perguntas: any, historico: any[] }} DialogueState
 * @typedef {{ texto: string, tipo: string, funcao?: string }} LinguisticCandidate
 * @typedef {{ ok: boolean, erros: any[] }} ValidationResult
 * @typedef {{ ep: { cap: number, oque: string, importancia: number, dono: string }, R: number, comp: object }} MemoryRecord
 * @typedef {{ dono: string, contexto: { cap: number, texto?: string } }} MemoryQuery
 * @typedef {{ formato: string, versao: any, meta: { capitulo: number }, hash: string, dados: object }} StoryCheckpoint
 */
export const ESQUEMAS = Object.freeze({
  WorldState: { instante: 'object', personagens: 'array', pendencias: 'any', eventos: 'number|array' },
  WorldSnapshot: { entidades: 'number', porClasse: 'object', eventos: 'number' },
  NarrativeEvent: { id: 'string', tipo: 'string', agente: 'string|null', papeis: 'object', instante: 'object', precondicoes: 'array', efeitos: 'array', causas: 'array', testemunhas: 'array' },
  EventDelta: { tipo: 'string', sujeito: 'any?', objeto: 'any?', valor: 'any?' },
  SemanticFrame: { lema: 'string', tempoDoModelo: 'string', constituintes: 'array' },
  Proposition: { predicado: 'string', argumentos: 'object|array', polaridade: 'boolean', modalidade: 'string' },
  AgentState: { id: 'string', nome: 'string', papel: 'string', tracos: 'object', necessidades: 'object', objetivos: 'array' },
  AgentBelief: { fato: 'any', confianca: 'number?' },
  AgentGoal: { id: 'string', estado: 'string', dono: 'string', descricao: 'string', tipo: 'string', prioridade: 'number' },
  ActionPlan: { plano: 'array', custo: 'number', expansoes: 'number' },
  NarrativePlan: { planos: 'any', metodos: 'any', replanejamentos: 'any' },
  ArcState: { id: 'any', tipo: 'string', fase: 'string' },
  ScenePlan: { cap: 'number', cena: 'number', verbo: 'string', evento: 'string', quem: 'string' },
  BeatPlan: { moldes: 'array' },
  DiscoursePlan: { frases: 'array', mudou: 'boolean', coesaoAntes: 'number', coesaoDepois: 'number', focos: 'array' },
  DialogueState: { compromissos: 'any', obrigacoes: 'any', perguntas: 'any', historico: 'array' },
  LinguisticCandidate: { texto: 'string', tipo: 'string', funcao: 'string?' },
  ValidationResult: { ok: 'boolean', erros: 'array' },
  MemoryRecord: { ep: 'object', R: 'number', comp: 'object' },
  MemoryQuery: { dono: 'string', contexto: 'object' },
  StoryCheckpoint: { formato: 'string', versao: 'any', meta: 'object', hash: 'string', dados: 'object' },
});
export const TIPOS_FORMAIS = Object.freeze(Object.keys(ESQUEMAS));
const tipoDe = (v) => (v === null ? 'null' : Array.isArray(v) ? 'array' : typeof v);
export function validarTipo(nome, valor) {
  const esq = ESQUEMAS[nome]; if (!esq) return { ok: false, erros: [`tipo desconhecido: ${nome}`] };
  if (!valor || typeof valor !== 'object') return { ok: false, erros: [`${nome}: não é objeto`] };
  const erros = [];
  for (const [campo, spec] of Object.entries(esq)) {
    const opc = spec.endsWith('?'); const alts = spec.replace(/\?$/, '').split('|'); const v = valor[campo];
    if (v === undefined) { if (!opc) erros.push(`${nome}.${campo}: obrigatório`); continue; }
    if (!alts.includes('any') && !alts.includes(tipoDe(v))) erros.push(`${nome}.${campo}: esperado ${alts.join(' ou ')}, veio ${tipoDe(v)}`);
  }
  return { ok: erros.length === 0, erros };
}
