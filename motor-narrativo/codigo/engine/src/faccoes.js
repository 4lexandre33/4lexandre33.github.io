/**
 * Motor narrativo — MN-O07: grupos, facções e instituições com metas e informação próprias. A facção sabe coisas (o
 * conhecimento institucional) que não são automaticamente de cada membro: cada segredo tem um nível, e só quem tem
 * acesso igual ou maior aprende (pelo núcleo, com o evento 'saber' e a facção como fonte). Entrar na facção não dá todos
 * os segredos. As decisões da facção usam as metas dela pesadas pelos valores do líder atual; trocar o líder (evento
 * registrado) muda as decisões dali em diante, sem reescrever as passadas.
 */
export function criarFaccoes(N) {
  const F = new Map();
  return {
    criar(id, { lider, metas = {}, membros = {} }) { F.set(id, { id, lider, metas: { ...metas }, membros: { ...membros, [lider]: 3 }, segredos: [], historico: [{ tipo: 'fundacao', lider }] }); },
    entrar(id, quem, nivel = 1) { const f = F.get(id); f.membros[quem] = nivel; for (const s of f.segredos) if (s.nivel <= nivel) N.emitir('saber', { agente: quem, fato: s.fato }, { intencao: `segredo da facção ${id}` }); },
    segredo(id, fato, nivel) { const f = F.get(id); f.segredos.push({ fato, nivel }); for (const [q, n] of Object.entries(f.membros)) if (n >= nivel) N.emitir('saber', { agente: q, fato }, { intencao: `segredo da facção ${id}` }); },
    faccaoSabe: (id, fato) => F.get(id).segredos.some((s) => s.fato === fato),
    trocarLider(id, novo, cap) { const f = F.get(id); const antigo = f.lider; f.membros[antigo] = Math.min(f.membros[antigo], 2); f.lider = novo; f.membros[novo] = 3; for (const s of f.segredos) if (!N.sabe(novo, s.fato)) N.emitir('saber', { agente: novo, fato: s.fato }, { intencao: `liderança da facção ${id}` }); f.historico.push({ tipo: 'lideranca', de: antigo, para: novo, cap }); },
    /** decide entre opções { nome, serve: { meta: peso }, exige: { valor: peso } } com metas da facção e valores do líder (fichas) */
    decidir(id, opcoes, fichas) { const f = F.get(id); const vals = fichas[f.lider]?.ler('valores') || {};
      const nota = (o) => Object.entries(o.serve || {}).reduce((s, [m, p]) => s + p * (f.metas[m] ?? 0), 0) + Object.entries(o.exige || {}).reduce((s, [v, p]) => s + p * ((vals[v] ?? 50) - 50) / 50, 0);
      const ord = opcoes.map((o) => ({ nome: o.nome, nota: +nota(o).toFixed(3) })).sort((a, b) => b.nota - a.nota); f.historico.push({ tipo: 'decisao', lider: f.lider, escolha: ord[0].nome }); return { escolha: ord[0].nome, lider: f.lider, notas: ord }; },
    ver: (id) => structuredClone(F.get(id)),
  };
}
