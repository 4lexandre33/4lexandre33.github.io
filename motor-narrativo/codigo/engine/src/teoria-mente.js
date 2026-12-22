/**
 * Motor narrativo — v4.41 · P05-E: teoria da mente configurável (crenças sobre crenças, seção 50).
 *
 * Lê o histórico do núcleo e monta, para cada personagem, o que ele acredita que os outros sabem — só pelo que ele
 * mesmo viu ou ouviu. Uma crença é um caminho de mentes e uma proposição: [Ana] sabe F (1ª ordem); [Ana, Bia] = Ana
 * acredita que Bia sabe F (2ª ordem); [Ana, Bia, Ana] = Ana acredita que Bia acredita que Ana sabe F (3ª). A profundidade
 * é configurável (padrão 2) e o custo é limitado: caminhos mais fundos que o limite não são guardados.
 *
 * Como cada evento entra:
 *  - visível, com fato, e testemunhas T: cada um de T passa a saber; e, como se viram, cada um acredita que os outros de T
 *    sabem (e, com profundidade maior, que os outros acreditam que ele sabe);
 *  - 'saber' (oculto): só o agente passa a saber — ninguém mais sabe que ele sabe;
 *  - 'contar' (A conta a B): A e B sabem, cada um acredita que o outro sabe; testemunhas também;
 *  - 'mentir' (A diz a B o falso): B passa a crer no falso; A acredita que B crê no falso.
 * Com isso: `escolherFala` decide o que dizer (ocultar o que acha que o outro não sabe, mentir quando convém e o outro
 * não sabe a verdade, não repetir o que o outro já sabe), e `malEntendidos` acha as crenças falsas sobre crenças alheias
 * (Ana acha que Bia não sabe; Bia sabe) com o evento que as explica — matéria narrável.
 */

export function criarTeoriaDaMente(N, { profundidade = 2, limite = 50000 } = {}) {
  const crencas = new Map(); let lidos = 0; const custo = { guardadas: 0, descartadasPorProfundidade: 0, descartadasPorLimite: 0 };
  const chave = (caminho, prop) => caminho.join('>') + '|' + prop;
  const por = (k) => (k == null ? null : N.acharEntidade(k) ?? k);
  function guardar(caminho, prop, evento) {
    if (caminho.length > profundidade) { custo.descartadasPorProfundidade++; return; }
    const k = chave(caminho, prop); if (crencas.has(k)) return;
    if (crencas.size >= limite) { custo.descartadasPorLimite++; return; }
    crencas.set(k, { caminho: [...caminho], prop, evento }); custo.guardadas++;
  }
  /** Todos os que viram juntos: cada um sabe, acredita que os outros sabem, e (até a profundidade) que os outros acreditam nele. */
  function comum(grupo, prop, evento) {
    const g = [...new Set(grupo)].filter(Boolean);
    const andar = (caminho) => { guardar(caminho, prop, evento); if (caminho.length >= profundidade) return; for (const o of g) if (o !== caminho[caminho.length - 1]) andar([...caminho, o]); };
    for (const a of g) andar([a]);
  }
  function atualizar() {
    // P18-F-02: lê pelos índices globais (eventosDesde), para continuar certo quando o núcleo tira capítulos antigos da memória
    const evs = N.eventosDesde ? N.eventosDesde(lidos) : N.eventos.slice(lidos); const fim = N.totalEventos ? N.totalEventos() : N.eventos.length;
    for (let i = 0; i < evs.length; i++) {
      const e = evs[i]; const p = e.papeis || {}; const T = (e.testemunhas || []).filter((t) => N.estado.fisico?.[t]?.vivo !== false);
      if (e.tipo === 'saber' && p.fato) { guardar([e.agente ?? p.agente], 'sabe:' + p.fato, e.id); continue; }
      if (e.tipo === 'mentir' && p.falso) {
        const a = e.agente, b = p.paciente; guardar([b], 'cre:' + p.falso, e.id); guardar([a, b], 'cre:' + p.falso, e.id); guardar([a], 'sabe:' + (p.fato ?? ''), e.id); continue;
      }
      if (e.tipo === 'contar' && p.fato) { comum([e.agente, p.paciente, ...T], 'sabe:' + p.fato, e.id); continue; }
      if (p.fato && e.observavel !== 'oculto' && T.length) comum(T, 'sabe:' + p.fato, e.id);
    }
    lidos = fim;
  }
  const tem = (caminho, prop) => { atualizar(); return crencas.get(chave(caminho.map(por), prop)) || null; };
  /** O que `caminho` acredita sobre o fato: 'sabe', 'cre falso' (se `falso` dado e crido), ou 'não sabe' (do ponto de vista dele). */
  function cre(caminho, fato, falso = null) {
    if (caminho.length > profundidade) return { valor: 'fora da profundidade', profundidade };
    const s = tem(caminho, 'sabe:' + fato); if (s) return { valor: 'sabe', evento: s.evento };
    if (falso) { const c = tem(caminho, 'cre:' + falso); if (c) return { valor: 'cre falso', evento: c.evento }; }
    return { valor: 'não sabe' };
  }

  /**
   * P05-E-02: o que A diz a B sobre cada assunto. assuntos: [{ fato, interesse: 'revelar' | 'esconder' | 'enganar', falso }].
   * Decide pelo que A acredita que B sabe (2ª ordem), nunca pela verdade que A não tem como ver.
   */
  function escolherFala(A, B, assuntos) {
    return assuntos.map(({ fato, interesse = 'revelar', falso = null }) => {
      const bSabe = cre([A, B], fato).valor === 'sabe'; const aSabe = cre([A], fato).valor === 'sabe';
      if (!aSabe) return { fato, acao: 'nada a dizer', porque: `${nome(A)} não sabe disso` };
      if (interesse === 'esconder') return bSabe ? { fato, acao: 'não adianta esconder', porque: `${nome(A)} acha que ${nome(B)} já sabe` } : { fato, acao: 'ocultar', porque: `${nome(A)} acha que ${nome(B)} não sabe, e não lhe convém contar` };
      if (interesse === 'enganar') return bSabe ? { fato, acao: 'calar', porque: `a mentira seria pega: ${nome(A)} acha que ${nome(B)} sabe a verdade` } : { fato, acao: 'mentir', diz: falso, porque: `${nome(A)} acha que ${nome(B)} não sabe a verdade e lhe convém que creia em outra coisa` };
      return bSabe ? { fato, acao: 'não repetir', porque: `${nome(A)} acha que ${nome(B)} já sabe` } : { fato, acao: 'contar', porque: `${nome(A)} acha que ${nome(B)} não sabe` };
    });
  }
  const nome = (k) => N.entidadePorId(por(k))?.nome ?? k;

  /** P05-E-03: crenças falsas de 2ª ordem — A acha que B não sabe F, mas B sabe (ou o contrário), com o evento. */
  function malEntendidos(A, B, fatos) {
    const out = [];
    for (const f of fatos) {
      const pensa = cre([A, B], f).valor; const real = (N.estado.saber?.[f] || []).includes(por(B)); const ev = real ? N.eventos.find((e) => e.papeis?.fato === f && ((e.agente === por(B) && e.tipo === 'saber') || (e.testemunhas || []).includes(por(B)) || e.papeis?.paciente === por(B))) : null;
      if (pensa !== 'sabe' && real) out.push({ tipo: 'acha que não sabe', fato: f, quem: nome(A), sobre: nome(B), verdade: `${nome(B)} sabe`, desde: ev?.id ?? null, narracao: `${nome(A)} agia como se ${nome(B)} não soubesse que ${f}; ${nome(B)} sabia desde o capítulo ${ev?.instante?.cap ?? '?'}.` });
      if (pensa === 'sabe' && !real) out.push({ tipo: 'acha que sabe', fato: f, quem: nome(A), sobre: nome(B), verdade: `${nome(B)} não sabe`, narracao: `${nome(A)} achava que ${nome(B)} já sabia que ${f}, e não disse nada.` });
    }
    return out;
  }
  return { cre, escolherFala, malEntendidos, atualizar, custo, get tamanho() { atualizar(); return crencas.size; } };
}

/** A mentira encontra quem já sabe a verdade: o mal-entendido vira acontecimento (B percebe que A mentiu). */
export function mentiraDescoberta(N, tom, A, B, fato, falso) {
  const real = (N.estado.saber?.[fato] || []).includes(N.acharEntidade(B));
  const ev = N.emitir('mentir', { agente: A, paciente: B, fato, falso }, { intencao: `fazer ${B} crer que ${falso}` });
  if (!real) return { descoberta: false, evento: ev };
  const desc = N.emitir('mudar_relacao', { agente: B, paciente: A, delta: -3 }, { intencao: `percebeu a mentira: já sabia que ${fato}`, causas: [ev] });
  return { descoberta: true, evento: ev, reacao: desc, malEntendido: tom.malEntendidos(A, B, [fato])[0] || null };
}
