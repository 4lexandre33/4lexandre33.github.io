/**
 * Motor narrativo — MN-P04: perfil editorial local, separado das leis do mundo, dos valores dos personagens e da
 * reputação. O perfil diz só COMO mostrar: para cada eixo (violencia, terror, linguagem, romanceAdulto) um teto de
 * intensidade (0 = não mostrar, 1 = sugerir, 2 = mostrar, 3 = mostrar com detalhe), mais `elipse` (o que passa do teto
 * vira corte de cena, em vez de atenuação) e `intensidade` geral (multiplica os tetos). Ele nunca emite evento, nunca
 * pune personagem, nunca mexe em reputação ou em lei: o acontecimento é o mesmo, muda a apresentação.
 */
export const EIXOS_EDITORIAIS = Object.freeze(['violencia', 'terror', 'linguagem', 'romanceAdulto']);
export function validarPerfilEditorial(p = {}) { const erros = []; for (const [k, v] of Object.entries(p)) { if (k === 'elipse') { if (typeof v !== 'boolean') erros.push('elipse: verdadeiro ou falso'); continue; } if (k === 'intensidade') { if (!(v >= 0 && v <= 1)) erros.push('intensidade: de 0 a 1'); continue; } if (!EIXOS_EDITORIAIS.includes(k)) erros.push(`eixo desconhecido: ${k}`); else if (![0, 1, 2, 3].includes(v)) erros.push(`${k}: 0, 1, 2 ou 3`); } return erros; }
/** trecho: { id, conteudo: { violencia?: 0..3, ... } } → { modo: 'mostrar'|'atenuar'|'elipse'|'omitir', eixos, motivo } */
export function decidirApresentacao(perfil, trecho) {
  const erros = validarPerfilEditorial(perfil); if (erros.length) throw new Error('perfil editorial inválido: ' + erros.join('; '));
  const k = perfil.intensidade ?? 1; const acima = []; let modo = 'mostrar';
  for (const e of EIXOS_EDITORIAIS) { const pede = trecho.conteudo?.[e] ?? 0; if (!pede) continue; const teto = Math.floor((perfil[e] ?? 3) * k); if (pede > teto) acima.push({ eixo: e, pede, teto }); }
  if (acima.length) { const zero = acima.some((x) => x.teto === 0); modo = zero ? (perfil.elipse ? 'elipse' : 'omitir') : perfil.elipse ? 'elipse' : 'atenuar'; }
  return { trecho: trecho.id, modo, eixos: acima, motivo: acima.length ? acima.map((x) => `${x.eixo} ${x.pede} acima do teto ${x.teto}`).join('; ') : 'dentro do perfil' };
}
