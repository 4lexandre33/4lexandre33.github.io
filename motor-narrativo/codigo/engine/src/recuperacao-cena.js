/**
 * Motor narrativo — MN-E03: recuperação para a cena em duas fases. Primeiro, as obrigações e fatos obrigatórios por
 * consulta exata (índice do diário): promessas e dívidas abertas que envolvem quem está na cena, com o prazo; nenhuma
 * nota de relevância, esquecimento ou limite as corta. Depois, as lembranças opcionais por relevância (termos em comum
 * com o contexto, preferindo as mais recentes) preenchem o que sobra do limite. Se as obrigatórias passam do limite,
 * todas entram e a relevância não entra.
 * Obrigação no diário: evento tipo 'prometer' (papeis devedor, credor, objeto, prazo); cumprimento: evento tipo
 * 'cumprir' que cita a promessa nas causas.
 */
const palavras = (t) => new Set(String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/[a-z0-9]{3,}/g) || []);
export async function obrigacoesAbertas(diario, obra, ramo, participantes) {
  const vistos = new Map();
  for (const p of participantes) for (const e of await diario.porTermo(obra, ramo, 'ent:' + p)) if (e.tipo === 'prometer') vistos.set(e.id, e);
  const abertas = [];
  for (const e of vistos.values()) { const cumpr = (await diario.porTermo(obra, ramo, 'causa:' + e.id)).filter((x) => x.tipo === 'cumprir'); if (!cumpr.length) abertas.push(e); }
  return abertas.sort((a, b) => a.pos - b.pos);
}
/** @returns {{ obrigatorias: object[], opcionais: object[], cortadas: number }} */
export async function recuperarParaCena(diario, { obra, ramo = 'principal', participantes = [], contexto = '', candidatos = [], limite = 8 }) {
  const obrigatorias = await obrigacoesAbertas(diario, obra, ramo, participantes);
  const ids = new Set(obrigatorias.map((e) => e.id)); const ctx = palavras(contexto);
  const pontuadas = candidatos.filter((e) => !ids.has(e.id)).map((e) => { const w = palavras(e.texto ?? e.descricao ?? e.tipo); let comum = 0; for (const x of w) if (ctx.has(x)) comum++; return { e, nota: comum + (e.pos || 0) * 1e-9 }; })
    .filter((x) => x.nota >= 1).sort((a, b) => b.nota - a.nota);
  const vagas = Math.max(0, limite - obrigatorias.length); const opcionais = pontuadas.slice(0, vagas).map((x) => x.e);
  return { obrigatorias, opcionais, cortadas: pontuadas.length - opcionais.length };
}
