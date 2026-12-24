/**
 * Motor narrativo — MN-H05: diálogo por pergunta, conteúdo, objetivo, resposta ou evasão. Para uma pergunta de
 * localização ("onde está X?"), quem responde decide com o que sabe e o que quer:
 *  - não sabe: ignorância motivada ("nunca soube" ou, se só sabe um lugar antigo que já não vale, responde o que crê e
 *    isso fica marcado como crença desatualizada — nunca a verdade que ele não tem);
 *  - sabe e não confia em quem pergunta, ou quer proteger o alvo de alguém hostil a ele: recusa, ou evasão quando
 *    recusar abertamente seria arriscado (quem pergunta tem poder sobre ele);
 *  - sabe e não há motivo contra: responde o lugar conhecido.
 * O conhecimento vem do núcleo: fatos "onde:<alvo>:<lugar>" que ele sabe, ou ter visto o alvo onde ele mesmo está.
 */
export function responderPergunta(N, { pergunta, quemPergunta, quemResponde, alvo }, { fichas = {}, confianca = null, poder = {} } = {}) {
  if (pergunta !== 'onde') throw new Error(`pergunta não suportada: ${pergunta}`);
  const lugarNome = (id) => N.entidadePorId(id)?.nome ?? id; const E = N.estado; const idR = N.pers(quemResponde); const idA = N.pers(alvo);
  const vendo = E.local?.[idR] && E.local[idR] === E.local?.[idA] ? lugarNome(E.local[idA]) : null;
  const sabidos = (N.fatosDe(quemResponde) || []).filter((f) => f.startsWith(`onde:${alvo}:`)).map((f) => ({ lugar: f.split(':')[2], quando: N.saberDe(quemResponde, f)?.data ?? 0 })).sort((a, b) => b.quando - a.quando);
  const crê = vendo ?? sabidos[0]?.lugar ?? null; const verdade = E.local?.[idA] ? lugarNome(E.local[idA]) : null;
  const base = { pergunta, quemPergunta, quemResponde, alvo };
  if (!crê) return { ...base, modo: 'ignorancia', conteudo: null, porque: 'nunca soube onde está' };
  const afeto = (de, para) => Number(fichas[de]?.ler('relacionamentos')?.[para]?.afeto ?? 0); const conf = confianca ? confianca.de(quemResponde, quemPergunta) : 50;
  const protege = afeto(quemResponde, alvo) > 30 && afeto(alvo, quemPergunta) < -30 ? `protege ${alvo} de quem lhe é hostil` : afeto(quemResponde, alvo) > 30 && afeto(quemResponde, quemPergunta) < -30 ? `protege ${alvo} de quem não suporta` : null;
  const motivo = protege ?? (conf < 30 ? `não confia em ${quemPergunta} (${conf})` : null);
  if (motivo) { const arriscado = (poder[quemPergunta] ?? 0) > (poder[quemResponde] ?? 0); return { ...base, modo: arriscado ? 'evasao' : 'recusa', conteudo: null, sabe: crê, porque: motivo + (arriscado ? '; recusar abertamente seria arriscado' : '') }; }
  return { ...base, modo: 'resposta', conteudo: crê, porque: vendo ? 'está vendo o alvo' : 'soube antes', ...(verdade && verdade !== crê ? { crencaDesatualizada: true } : {}) };
}
