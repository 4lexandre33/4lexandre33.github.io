/**
 * Motor narrativo — MN-E02: cinco visões separadas do mesmo fato.
 *  - mundo: a verdade registrada no núcleo (E.saber: quem sabe, por evento);
 *  - autor: a verdade mais o que só ele sabe (planos, reviravoltas futuras, segredos ainda não acontecidos);
 *  - personagem: o que aquele personagem sabe ou crê (crê pode ser falso);
 *  - narrador: o que a focalização permite (narrador limitado = o focal; onisciente = mundo, nunca o exclusivo do autor);
 *  - leitor: o que já foi contado ao leitor (revelações registradas), que pode ser mais do que um personagem sabe.
 * `filtrarParaNarracao` deixa passar só o que a visão do narrador permite. Cada instância vive com a obra.
 */
export const VISOES = Object.freeze(['mundo', 'autor', 'personagem', 'narrador', 'leitor']);
export function criarPerspectivas(N, { exclusivosDoAutor = [] } = {}) {
  const doAutor = new Set(exclusivosDoAutor); const leitor = new Set();
  const id = (p) => (typeof p === 'string' && p.startsWith('ent_') ? p : N.pers(p));
  function acesso(visao, fato, { quem = null, focalizacao = 'limitada' } = {}) {
    const verdade = (N.estado.saber?.[fato] || []).length > 0;
    switch (visao) {
      case 'mundo': return verdade ? { acessa: true, como: 'verdade' } : { acessa: false };
      case 'autor': return verdade || doAutor.has(fato) ? { acessa: true, como: doAutor.has(fato) ? 'exclusivo do autor' : 'verdade' } : { acessa: false };
      case 'personagem': { const q = id(quem); if (N.sabe(q, fato)) return { acessa: true, como: 'sabe' }; const c = N.crencaDe(q, fato); return c && c.estado !== 'abandonada' ? { acessa: true, como: 'crê', tipo: c.tipo } : { acessa: false }; }
      case 'narrador': if (doAutor.has(fato)) return { acessa: false, motivo: 'exclusivo do autor' }; return focalizacao === 'onisciente' ? acesso('mundo', fato) : acesso('personagem', fato, { quem });
      case 'leitor': return leitor.has(fato) ? { acessa: true, como: 'revelado' } : { acessa: false };
      default: throw new Error(`visão desconhecida: ${visao}`);
    }
  }
  return {
    acesso,
    reservarAoAutor(fato) { doAutor.add(fato); },
    liberarDoAutor(fato) { doAutor.delete(fato); }, // quando o fato acontece no mundo, deixa de ser exclusivo
    revelarAoLeitor(fato) { leitor.add(fato); },
    /** fatos que o narrador pode afirmar nesta cena (o resto fica fora do texto) */
    filtrarParaNarracao(fatos, { foco, focalizacao = 'limitada' } = {}) { const ok = [], fora = []; for (const f of fatos) { const a = acesso('narrador', f, { quem: foco, focalizacao }); (a.acessa ? ok : fora).push(a.acessa ? { fato: f, como: a.como } : { fato: f, motivo: a.motivo || 'fora da focalização' }); } return { ok, fora }; },
  };
}
