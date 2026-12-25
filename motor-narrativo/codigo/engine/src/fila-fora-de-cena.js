/**
 * Motor narrativo — MN-O06: tempo fora de cena por fila, com atualização preguiçosa. Cada personagem fora de cena tem a
 * próxima ação marcada para um capítulo; a fila (ordenada por capítulo) só processa o que venceu quando alguém pergunta
 * (`atualizarAte`). Viajar entre lugares leva o tempo mínimo da rota (em capítulos) e custa recurso; sem recurso, a
 * viagem não sai. Um encontro pedido para o capítulo X só é aceito se os dois puderem estar no mesmo lugar até lá,
 * respeitando os eventos já processados, os recursos e o tempo mínimo de viagem.
 */
export function criarFilaForaDeCena({ rotas, custoPorCapitulo = 1 }) {
  const dist = (a, b) => (a === b ? 0 : rotas[`${a}>${b}`] ?? rotas[`${b}>${a}`] ?? Infinity); const P = new Map(); let fila = []; const log = []; let agora = 0;
  const agendar = (x) => { fila.push(x); fila.sort((a, b) => a.cap - b.cap || (a.quem < b.quem ? -1 : 1)); };
  return {
    criar(quem, { local, recursos = 0 }) { P.set(quem, { quem, local, recursos, emViagem: null }); },
    viajar(quem, para, { cap }) { const p = P.get(quem); const d = dist(p.local, para); if (!Number.isFinite(d)) return { ok: false, motivo: `sem rota de ${p.local} para ${para}` }; const c = d * custoPorCapitulo; if (p.recursos < c) return { ok: false, motivo: `faltam recursos: precisa de ${c}, tem ${p.recursos}` };
      p.recursos -= c; p.emViagem = { para, chega: cap + d }; agendar({ cap: cap + d, quem, tipo: 'chegar', para }); return { ok: true, chega: cap + d }; },
    agendar: (quem, cap, tipo, dados = {}) => agendar({ cap, quem, tipo, ...dados }),
    atualizarAte(cap) { let n = 0; while (fila.length && fila[0].cap <= cap) { const x = fila.shift(); const p = P.get(x.quem); if (x.tipo === 'chegar') { p.local = x.para; p.emViagem = null; } else if (x.tipo === 'ganhar') p.recursos += x.valor; log.push(x); n++; } agora = Math.max(agora, cap); return n; },
    onde(quem) { const p = P.get(quem); return { local: p.local, emViagem: p.emViagem, recursos: p.recursos }; },
    /** encontro em `lugar` no capítulo `cap`: cada um precisa já estar lá, ou conseguir chegar a tempo com os recursos que tem */
    encontro(a, b, { lugar, cap }) { this.atualizarAte(agora); const motivos = [];
      for (const q of [a, b]) { const p = P.get(q); const de = p.emViagem ? p.emViagem.para : p.local; const sai = p.emViagem ? p.emViagem.chega : agora; const d = dist(de, lugar);
        if (!Number.isFinite(d)) motivos.push(`${q}: sem rota até ${lugar}`); else if (sai + d > cap) motivos.push(`${q}: chega no capítulo ${sai + d}, depois do ${cap}`); else if (p.recursos < d * custoPorCapitulo) motivos.push(`${q}: sem recursos para a viagem`); }
      return motivos.length ? { ok: false, motivos } : { ok: true }; },
    get registro() { return log.map((x) => ({ ...x })); }, pendentes: () => fila.length,
  };
}
