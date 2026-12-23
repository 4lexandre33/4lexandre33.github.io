/**
 * Ficha de agente em JSON (seção 152, P18-I-02): personagem, criatura, narrador e coletivo, validados por esquema, com
 * padrões por arquétipo. Uma ficha mínima ({ nome }) gera um agente completo; campo errado é recusado com o motivo.
 *
 * Os campos numéricos usam o registro de atributos (dados/atributos.js): os traços e valores são as dimensões que a
 * ablação provou mudar algo; o que falta vem do arquétipo, e o que o arquétipo não diz vem do neutro de cada dimensão.
 * Módulo sem estado.
 */
import { ATRIBUTOS } from './dados/atributos.js';
import { OBJETIVOS_DIRETOR, RESTRICOES_DIRETOR } from './diretor.js';

const DIM = (familia) => ATRIBUTOS.filter((d) => d.familia === familia);
const IDS = (familia) => DIM(familia).map((d) => d.id);
export const TIPOS_DE_FICHA = Object.freeze(['personagem', 'criatura', 'narrador', 'coletivo']);
export const PAPEIS_FICHA = Object.freeze(['protagonista', 'aliado', 'antagonista', 'mentor', 'rival', 'neutro', 'oponente']);
export const VOZES_FICHA = Object.freeze(['formal', 'seco', 'caloroso', 'ironico', 'nervoso', 'sabio', 'bruto']);

/** Arquétipos: os padrões que uma ficha herda (só o que o arquétipo muda; o resto é o neutro). */
export const ARQUETIPOS = Object.freeze({
  comum: { tipo: 'personagem', papel: 'neutro', tracos: {}, valores: {}, desejos: {} },
  heroi: { tipo: 'personagem', papel: 'protagonista', tracos: { risco: 0.7, lealdade: 0.75, empatia: 0.65, orgulho: 0.6 }, valores: { justica: 7, cuidado: 5 }, desejos: { honra: 7, idealismo: 6 }, voz: 'caloroso' },
  mentor: { tipo: 'personagem', papel: 'mentor', tracos: { paciencia: 0.8, inteligencia: 0.75, prudencia: 0.7, autocontrole: 0.75 }, valores: { disciplina: 7, tradicao: 5 }, desejos: { ordem: 6 }, voz: 'sabio' },
  rival: { tipo: 'personagem', papel: 'rival', tracos: { competitividade: 0.85, orgulho: 0.8, ambicao: 0.75 }, valores: { liberdade: 5 }, desejos: { status: 8, honra: 6 }, voz: 'seco' },
  vilao: { tipo: 'personagem', papel: 'antagonista', tracos: { ambicao: 0.85, empatia: 0.15, honestidade: 0.2, autocontrole: 0.7 }, valores: { obediencia: -4, piedade: -6 }, desejos: { poder: 9, status: 6 }, voz: 'formal' },
  curandeiro: { tipo: 'personagem', papel: 'aliado', tracos: { empatia: 0.9, paciencia: 0.7, agressividade: 0.1 }, valores: { cuidado: 9, piedade: 7 }, desejos: { familia: 5, tranquilidade: 6 }, voz: 'caloroso' },
  trapaceiro: { tipo: 'personagem', papel: 'neutro', tracos: { honestidade: 0.15, criatividade: 0.85, impulsividade: 0.65, sociabilidade: 0.7 }, valores: { verdade: -5, liberdade: 7 }, desejos: { independencia: 8, poupanca: 5 }, voz: 'ironico' },
  guardiao: { tipo: 'personagem', papel: 'aliado', tracos: { disciplina: 0.85, lealdade: 0.85, prudencia: 0.65 }, valores: { lealdade: 9, protecaoDosFortes: 6, obediencia: 6 }, desejos: { ordem: 7 }, voz: 'bruto' },
  predador: { tipo: 'criatura', tracos: { agressividade: 0.85, impulsividade: 0.7, risco: 0.7 }, valores: {}, desejos: { comer: 9 } },
  presa: { tipo: 'criatura', tracos: { prudencia: 0.9, risco: 0.1, impulsividade: 0.6 }, valores: {}, desejos: { comer: 7, tranquilidade: 6 } },
  narrador_classico: { tipo: 'narrador', prioridades: OBJETIVOS_DIRETOR.map((o) => o.id) },
  narrador_suspense: { tipo: 'narrador', prioridades: ['tensao', 'curiosidade', 'clareza', 'surpresaJusta', 'empatia', 'pagamento', 'tema', 'ritmo', 'voz'] },
  ordem_hierarquica: { tipo: 'coletivo', regra: 'lider', ideologia: { obediencia: 8, tradicao: 7 } },
  assembleia: { tipo: 'coletivo', regra: 'voto', ideologia: { justica: 7, liberdade: 6 } },
});

const CAMPOS = Object.freeze({
  comum: ['nome', 'tipo', 'arquetipo', 'id', 'descricao'],
  personagem: ['papel', 'tracos', 'valores', 'desejos', 'competencias', 'crencas', 'voz', 'ironia', 'deveres', 'medos', 'metas'],
  criatura: ['tracos', 'desejos', 'competencias', 'medos'],
  narrador: ['prioridades', 'restricoes', 'pessoa'],
  coletivo: ['membros', 'regra', 'lider', 'missao', 'interesse', 'ideologia', 'conselho'],
});

/** Valida uma ficha. Devolve a lista de erros, cada um com o campo e o motivo (vazia se a ficha é boa). */
export function validarFicha(f) {
  const erros = []; const err = (campo, motivo) => erros.push({ campo, motivo });
  if (!f || typeof f !== 'object' || Array.isArray(f)) return [{ campo: '(ficha)', motivo: 'a ficha deve ser um objeto JSON' }];
  if (typeof f.nome !== 'string' || !f.nome.trim()) err('nome', 'obrigatório: um texto');
  const arq = f.arquetipo != null ? ARQUETIPOS[f.arquetipo] : null; if (f.arquetipo != null && !arq) err('arquetipo', `desconhecido: ${f.arquetipo} (há ${Object.keys(ARQUETIPOS).join(', ')})`);
  const tipo = f.tipo ?? arq?.tipo ?? 'personagem'; if (!TIPOS_DE_FICHA.includes(tipo)) { err('tipo', `desconhecido: ${tipo} (há ${TIPOS_DE_FICHA.join(', ')})`); return erros; }
  if (arq && f.tipo && arq.tipo !== f.tipo) err('arquetipo', `${f.arquetipo} é um arquétipo de ${arq.tipo}, não de ${f.tipo}`);
  const ok = new Set([...CAMPOS.comum, ...CAMPOS[tipo]]); for (const k of Object.keys(f)) if (!ok.has(k)) err(k, `campo desconhecido para ${tipo}${Object.keys(CAMPOS).some((t) => CAMPOS[t].includes(k)) ? ` (é campo de ${Object.keys(CAMPOS).filter((t) => CAMPOS[t].includes(k)).join(' ou ')})` : ''}`);
  const mapa = (campo, familia, [lo, hi]) => { const v = f[campo]; if (v == null) return; if (typeof v !== 'object' || Array.isArray(v)) return err(campo, 'deve ser um objeto { dimensão: número }'); const ids = new Set(IDS(familia)); for (const [k, x] of Object.entries(v)) { if (!ids.has(k)) err(`${campo}.${k}`, `${familia === 'tracos' ? 'traço' : familia === 'valores' ? 'valor' : familia === 'desejos' ? 'desejo' : 'dimensão'} desconhecido (o registro de atributos não tem ${k})`); else if (typeof x !== 'number' || !Number.isFinite(x) || x < lo || x > hi) err(`${campo}.${k}`, `fora da faixa: ${JSON.stringify(x)} (de ${lo} a ${hi})`); } };
  if (tipo === 'personagem' || tipo === 'criatura') { mapa('tracos', 'tracos', [0, 1]); mapa('desejos', 'desejos', [0, 10]); if (f.competencias != null) { if (typeof f.competencias !== 'object' || Array.isArray(f.competencias)) err('competencias', 'deve ser um objeto { área: prática }'); else for (const [k, x] of Object.entries(f.competencias)) { if (!IDS('competencias').includes(k)) err(`competencias.${k}`, `área desconhecida (há ${IDS('competencias').join(', ')})`); else if (typeof x !== 'number' || x < 0 || x > 20) err(`competencias.${k}`, `fora da faixa: ${JSON.stringify(x)} (de 0 a 20)`); } } }
  if (tipo === 'personagem') {
    mapa('valores', 'valores', [-10, 10]);
    if (f.papel != null && !PAPEIS_FICHA.includes(f.papel)) err('papel', `desconhecido: ${f.papel} (há ${PAPEIS_FICHA.join(', ')})`);
    if (f.voz != null && !VOZES_FICHA.includes(f.voz)) err('voz', `desconhecida: ${f.voz} (há ${VOZES_FICHA.join(', ')})`);
    if (f.crencas != null) { if (typeof f.crencas !== 'object' || Array.isArray(f.crencas)) err('crencas', 'deve ser um objeto { mentira, ferida, necessidade }'); else for (const [k, x] of Object.entries(f.crencas)) { if (!IDS('crencas').includes(k)) err(`crencas.${k}`, `crença desconhecida (há ${IDS('crencas').join(', ')})`); else if (typeof x !== 'string') err(`crencas.${k}`, 'deve ser um texto'); } }
    if (f.deveres != null && (!Array.isArray(f.deveres) || f.deveres.some((x) => typeof x !== 'string'))) err('deveres', 'deve ser uma lista de textos');
    if (f.metas != null && (!Array.isArray(f.metas) || f.metas.some((x) => typeof x !== 'string'))) err('metas', 'deve ser uma lista de textos');
    if (f.ironia != null && (typeof f.ironia !== 'number' || f.ironia < 0 || f.ironia > 1)) err('ironia', 'fora da faixa (de 0 a 1)');
  }
  if (tipo === 'narrador') {
    if (f.prioridades != null) { if (!Array.isArray(f.prioridades)) err('prioridades', 'deve ser uma lista'); else for (const p of f.prioridades) if (!OBJETIVOS_DIRETOR.some((o) => o.id === p)) err('prioridades', `objetivo desconhecido: ${p} (há ${OBJETIVOS_DIRETOR.map((o) => o.id).join(', ')})`); }
    if (f.restricoes != null && (!Array.isArray(f.restricoes) || f.restricoes.some((r) => !RESTRICOES_DIRETOR.includes(r)))) err('restricoes', `só ${RESTRICOES_DIRETOR.join(' e ')} (o narrador não pode abrir mão delas)`);
    if (f.restricoes != null && Array.isArray(f.restricoes) && RESTRICOES_DIRETOR.some((r) => !f.restricoes.includes(r))) err('restricoes', 'as restrições de coerência não podem ser retiradas');
  }
  if (tipo === 'coletivo') {
    if (!Array.isArray(f.membros) || !f.membros.length) err('membros', 'obrigatório: uma lista com ao menos um membro');
    if (f.regra != null && !['lider', 'voto', 'conselho'].includes(f.regra)) err('regra', `desconhecida: ${f.regra} (há lider, voto, conselho)`);
    if (f.lider != null && Array.isArray(f.membros) && !f.membros.includes(f.lider)) err('lider', `${f.lider} não está entre os membros`);
    if (f.ideologia != null) mapa('ideologia', 'valores', [-10, 10]);
  }
  return erros;
}

/**
 * Da ficha ao agente completo. Recusa a ficha inválida (lança com os motivos). Devolve, por tipo:
 *  - personagem/criatura: { tipo, chave, P: entrada do elenco, perfil: perfil motivacional, tracos: todos os traços,
 *    competencias, origem: de onde veio cada campo (ficha, arquétipo, neutro) };
 *  - narrador: { tipo, nome, prioridades, restricoes } (o que criarDiretor recebe);
 *  - coletivo: { tipo, faccao } (o que criarColetivosNaObra recebe).
 */
export function fichaParaAgente(f, { chave = null } = {}) {
  const erros = validarFicha(f); if (erros.length) { const e = new Error('ficha inválida: ' + erros.map((x) => `${x.campo}: ${x.motivo}`).join('; ')); e.erros = erros; throw e; }
  const arqNome = f.arquetipo || (f.tipo === 'criatura' ? 'presa' : f.tipo === 'narrador' ? 'narrador_classico' : f.tipo === 'coletivo' ? 'assembleia' : 'comum');
  const arq = ARQUETIPOS[arqNome]; const tipo = f.tipo ?? arq.tipo ?? 'personagem'; const origem = {};
  const de = (campo, ficha, arquetipo, neutro) => { if (ficha !== undefined) { origem[campo] = 'ficha'; return ficha; } if (arquetipo !== undefined) { origem[campo] = 'arquétipo ' + arqNome; return arquetipo; } origem[campo] = 'neutro'; return neutro; };
  if (tipo === 'narrador') return { tipo, nome: f.nome, arquetipo: arqNome, prioridades: de('prioridades', f.prioridades, arq.prioridades, OBJETIVOS_DIRETOR.map((o) => o.id)), restricoes: [...RESTRICOES_DIRETOR], origem };
  if (tipo === 'coletivo') return { tipo, arquetipo: arqNome, faccao: { id: f.id || f.nome.toLowerCase().replace(/\s+/g, '-'), nome: f.nome, tipo: f.descricao || arqNome, membros: [...f.membros], regra: de('regra', f.regra, arq.regra, 'voto'), lider: f.lider ?? f.membros[0], objetivo: f.missao || '', missao: f.missao || '', interesse: f.interesse, ideologia: de('ideologia', f.ideologia, arq.ideologia, {}) }, origem };
  const tracos = {}; for (const d of DIM('tracos')) tracos[d.id] = de('tracos.' + d.id, f.tracos?.[d.id], arq.tracos?.[d.id], d.neutro);
  const padroes = tipo === 'criatura' ? {} : { ...(arq.valores || {}), ...(f.valores || {}) }; const desejos = { ...(arq.desejos || {}), ...(f.desejos || {}) };
  for (const k of Object.keys(padroes)) origem['valores.' + k] = f.valores?.[k] !== undefined ? 'ficha' : 'arquétipo ' + arqNome; for (const k of Object.keys(desejos)) origem['desejos.' + k] = f.desejos?.[k] !== undefined ? 'ficha' : 'arquétipo ' + arqNome;
  const competencias = Object.fromEntries(IDS('competencias').map((k) => [k, f.competencias?.[k] ?? 0]));
  const papel = tipo === 'criatura' ? 'neutro' : de('papel', f.papel, arq.papel, 'neutro'); const voz = tipo === 'criatura' ? null : de('voz', f.voz, arq.voz, 'seco');
  const k = chave || f.id || f.nome;
  const perfil = { padroes, desejos, ser: {}, ...(f.crencas || {}), ...(f.deveres ? { deveres: [...f.deveres] } : {}), ...(f.metas ? { metas: [...f.metas] } : {}) };
  return { tipo, chave: k, arquetipo: arqNome, P: { nome: f.nome, papel, voz, ...(f.ironia != null ? { ironia: f.ironia } : {}), metas: f.metas ? [...f.metas] : [], tracosNumericos: { ...tracos } }, perfil, tracos, competencias, origem };
}

/** Um elenco a partir de fichas: { P, perfis, tracos } prontos para criarAgentes (e as fichas de narrador e coletivos à parte). */
export function elencoDasFichas(fichas = []) {
  const P = {}; const perfis = {}; const tracos = {}; const competencias = {}; let narrador = null; const coletivos = []; const erros = [];
  for (const f of fichas) {
    const e = validarFicha(f); if (e.length) { erros.push({ ficha: f?.nome ?? '(sem nome)', erros: e }); continue; }
    const a = fichaParaAgente(f);
    if (a.tipo === 'narrador') narrador = a; else if (a.tipo === 'coletivo') coletivos.push(a.faccao); else { P[a.chave] = a.P; perfis[a.chave] = a.perfil; tracos[a.chave] = a.tracos; competencias[a.chave] = a.competencias; }
  }
  return { P, perfis, tracos, competencias, narrador, coletivos, erros };
}
