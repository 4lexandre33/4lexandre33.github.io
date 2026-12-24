/**
 * Motor narrativo — v5.35 · P12-C-01: conceito novo integrado à ontologia e à memória.
 *
 * Um conceito novo (aqui, uma técnica) é descrito por um esquema declarativo, com:
 * - quem a tem e de que tipo é (ataque, defesa, percepção, cura, movimento);
 * - quanto custa, o efeito e o sistema de poder;
 * - limites: usos por capítulo, alcance e estados exigidos;
 * - regras ("quando X, então Y"), como dados.
 *
 * `integrarConceito` confere o esquema e:
 * - põe a técnica no pacote do universo (que continua passando por validarPacote);
 * - cria a entidade no núcleo (classe "conceito", com as marcas do tipo, do dono e dos limites), o que a põe no grafo;
 * - grava na memória do dono o episódio de ter aprendido a técnica.
 *
 * `podeUsar` aplica os limites e as regras a cada uso, com o motivo. Nada guarda estado no módulo.
 */
import { validarPacote } from './pacotes.js';

export const TIPOS_TECNICA = Object.freeze(['ataque', 'defesa', 'percepcao', 'cura', 'movimento']);
const ALCANCES = ['toque', 'curto', 'longo'];
const CAMPOS = new Set(['tipoConceito', 'nome', 'dono', 'tipo', 'custo', 'efeito', 'sistema', 'limites', 'regras']);

/** Confere o esquema de uma técnica nova. → lista de erros (vazia = válida) */
export function validarConceito(c) {
  const e = [];
  if (!c || typeof c !== 'object') return ['conceito não é um objeto'];
  for (const k of Object.keys(c)) if (!CAMPOS.has(k)) e.push(`${k}: campo desconhecido`);
  if (c.tipoConceito !== 'tecnica') e.push('tipoConceito: só "tecnica" é suportado');
  for (const k of ['nome', 'dono', 'efeito', 'sistema']) if (typeof c[k] !== 'string' || !c[k].trim()) e.push(`${k}: obrigatório (texto)`);
  if (!TIPOS_TECNICA.includes(c.tipo)) e.push(`tipo: um de ${TIPOS_TECNICA.join(', ')}`);
  if (!(Number.isFinite(c.custo) && c.custo > 0 && c.custo <= 100)) e.push('custo: número de 1 a 100');
  const L = c.limites;
  if (!L || typeof L !== 'object') e.push('limites: obrigatório (usosPorCapitulo, alcance)');
  else {
    if (!(Number.isInteger(L.usosPorCapitulo) && L.usosPorCapitulo >= 1)) e.push('limites.usosPorCapitulo: inteiro ≥ 1');
    if (!ALCANCES.includes(L.alcance)) e.push(`limites.alcance: um de ${ALCANCES.join(', ')}`);
    if (L.exige != null && !(Array.isArray(L.exige) && L.exige.every((x) => typeof x === 'string'))) e.push('limites.exige: lista de estados');
  }
  if (c.regras != null) { if (!Array.isArray(c.regras)) e.push('regras: lista'); else c.regras.forEach((r, i) => { if (!r?.quando || !r?.entao) e.push(`regras[${i}]: precisa de quando e entao`); }); }
  return e;
}

/**
 * integrarConceito(c, { pacote, nucleo, memoria, cap }) → { ok, erros, pacote, entidade, episodio }
 * O pacote devolvido é novo (o original não muda) e passa por validarPacote.
 */
export function integrarConceito(c, { pacote = null, nucleo = null, memoria = null, cap = 1 } = {}) {
  const erros = validarConceito(c); if (erros.length) return { ok: false, erros };
  let p2 = null;
  if (pacote) {
    if (!(pacote.personagens || []).some((x) => x.id === c.dono)) return { ok: false, erros: [`dono: ${c.dono} não é personagem do universo`] };
    p2 = JSON.parse(JSON.stringify(pacote)); p2.poderes ||= { tecnicas: {} }; p2.poderes.tecnicas ||= {};
    const lista = (p2.poderes.tecnicas[c.dono] ||= []); if (lista.some((t) => t.nome === c.nome)) return { ok: false, erros: [`nome: ${c.dono} já tem uma técnica chamada ${c.nome}`] };
    lista.push({ nome: c.nome, tipo: c.tipo, custo: c.custo, efeito: c.efeito, sistema: c.sistema });
    const ev = validarPacote(p2); if (ev.length) return { ok: false, erros: ev.map((x) => `${x.arquivo} › ${x.caminho}: ${x.mensagem}`) };
  }
  let entidade = null;
  if (nucleo) { entidade = nucleo.criarEntidade({ classe: 'conceito', nome: c.nome }); for (const m of ['tecnica', `tipo:${c.tipo}`, `dono:${c.dono}`, `usos:${c.limites.usosPorCapitulo}`, `alcance:${c.limites.alcance}`]) nucleo.marcar(entidade, m); }
  let episodio = null;
  if (memoria) { memoria.gravar(c.dono, { cap, oque: `aprendeu ${c.nome}: ${c.efeito}`, tema: 'tecnica', importancia: 0.8, conceito: c.nome }); episodio = { dono: c.dono, cap, conceito: c.nome }; }
  return { ok: true, erros: [], pacote: p2, entidade, episodio };
}

/**
 * podeUsar(c, { usosNoCapitulo, distancia: 'toque'|'curto'|'longo', estados: [..], energia }) → { pode, motivo, efeitos }
 * Limites: usos por capítulo, alcance (toque < curto < longo), estados exigidos, energia ≥ custo. Regras: as que valem
 * ("quando": um estado presente) acrescentam o "entao" aos efeitos.
 */
export function podeUsar(c, { usosNoCapitulo = 0, distancia = 'toque', estados = [], energia = Infinity } = {}) {
  const L = c.limites;
  if (usosNoCapitulo >= L.usosPorCapitulo) return { pode: false, motivo: `já usada ${usosNoCapitulo} vez(es) neste capítulo (limite ${L.usosPorCapitulo})` };
  if (ALCANCES.indexOf(distancia) > ALCANCES.indexOf(L.alcance)) return { pode: false, motivo: `alcance ${L.alcance} não chega a ${distancia}` };
  const falta = (L.exige || []).filter((x) => !estados.includes(x)); if (falta.length) return { pode: false, motivo: `exige ${falta.join(', ')}` };
  if (energia < c.custo) return { pode: false, motivo: `energia ${energia} abaixo do custo ${c.custo}` };
  const efeitos = (c.regras || []).filter((r) => estados.includes(r.quando)).map((r) => r.entao);
  return { pode: true, motivo: 'dentro dos limites', efeitos };
}
