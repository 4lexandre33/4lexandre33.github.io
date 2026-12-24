/**
 * Motor narrativo — MN-E04: busca híbrida no diário com filtro de acesso. Junta quatro caminhos — texto (FTS5 com
 * sinônimos), papel (quem fez o quê: agente, paciente…), entidade (participante ou testemunha) e causa (o que um evento
 * causou) — e devolve cada evento uma vez, com a fonte (ramo, posição, ID) e os caminhos que o trouxeram. O filtro de
 * acesso vem antes da resposta: no modo autor, tudo do ramo; no modo personagem, só o que ele viveu ou testemunhou
 * (participante, agente ou testemunha). Nunca cruza ramos: tudo passa pela linhagem do ramo consultado.
 * O texto de cada evento precisa ter sido indexado com `indexarTextoDeEvento` (chave = ID do evento).
 */
export async function indexarTextoDeEvento(diario, obra, ramo, e) { await diario.indexarTexto(obra, ramo, e.id, [e.texto, e.descricao, e.tipo].filter(Boolean).join('. ')); }
const acessivel = (e, dono) => !dono || e.agente === dono || (e.participantes || []).some((p) => p.id === dono) || (e.testemunhas || []).includes(dono);
export async function buscaHibrida(diario, { obra, ramo = 'principal', modo = 'autor', dono = null, texto = null, sinonimos = {}, papel = null, entidade = null, causaDe = null, limite = 50 }) {
  if (modo === 'personagem' && !dono) throw new Error('busca no modo personagem precisa de dono (quem pergunta)');
  const achados = new Map(); const juntar = (e, caminho) => { const x = achados.get(e.id) || { evento: e, caminhos: [] }; if (!x.caminhos.includes(caminho)) x.caminhos.push(caminho); achados.set(e.id, x); };
  if (texto) { for (const id of await diario.buscarTexto(obra, ramo, texto, { sinonimos })) { const e = await diario.porId(obra, ramo, id); if (e) juntar(e, 'texto'); } }
  if (entidade) for (const e of [...await diario.porTermo(obra, ramo, 'ent:' + entidade), ...await diario.porTermo(obra, ramo, 'test:' + entidade)]) juntar(e, 'entidade');
  if (papel) { const [nome, quem] = papel; for (const e of await diario.porTermo(obra, ramo, 'ent:' + quem)) if ((e.participantes || []).some((p) => p.id === quem && p.papel === nome) || (nome === 'agente' && e.agente === quem)) juntar(e, 'papel'); }
  if (causaDe) for (const e of await diario.porTermo(obra, ramo, 'causa:' + causaDe)) juntar(e, 'causa');
  const dentro = [...achados.values()].filter((x) => modo === 'autor' || acessivel(x.evento, dono));
  return { ramo, modo, ocultos: achados.size - dentro.length, resultados: dentro.sort((a, b) => a.evento.pos - b.evento.pos).slice(0, limite).map((x) => ({ id: x.evento.id, fonte: { ramo, pos: x.evento.pos, id: x.evento.id }, caminhos: x.caminhos, evento: x.evento })) };
}
