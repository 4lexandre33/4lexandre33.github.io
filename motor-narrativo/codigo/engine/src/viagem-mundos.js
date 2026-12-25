/**
 * Motor narrativo — MN-P03: viagem de ida e volta entre mundos, cada um com o seu relógio. Cada mundo tem a razão do seu
 * tempo em relação a um tempo de referência (taxa: quantos dias locais passam por dia de referência). O viajante leva
 * itens (rastreados um a um: no destino, item sem regra fica inerte, nunca apagado), paga o custo da passagem no recurso
 * pedido e usa habilidades só pelas regras de conversão (MN-C05). Ao voltar, o mundo de origem avançou pelo próprio
 * relógio; o viajante envelheceu pelo tempo que viveu fora; os itens voltam com o que lhes aconteceu (consumidos ficam
 * consumidos). Tudo registrado por perna da viagem.
 */
export function criarViagemEntreMundos({ mundos, conversao, custo = null }) {
  const relogio = Object.fromEntries(Object.keys(mundos).map((m) => [m, 0])); const V = new Map(); const log = [];
  const passar = (diasRef) => { for (const m of Object.keys(mundos)) relogio[m] = +(relogio[m] + diasRef * mundos[m].taxa).toFixed(3); };
  return {
    relogio: () => ({ ...relogio }),
    criarViajante(id, { mundo, idade, itens = [], habilidades = [], recursos = {} }) { V.set(id, { id, mundo, idade, itens: itens.map((n) => ({ nome: n, origem: mundo, estado: 'ativo' })), habilidades, recursos: { ...recursos } }); },
    viajar(id, para) { const v = V.get(id); const de = v.mundo; if (custo) { if ((v.recursos[custo.recurso] ?? 0) < custo.valor) return { ok: false, motivo: `custo da passagem: precisa de ${custo.valor} ${custo.recurso}` }; v.recursos[custo.recurso] -= custo.valor; }
      v.mundo = para; for (const it of v.itens) it.estado = it.estado === 'consumido' ? 'consumido' : (it.origem === para || conversao.converter({ poderes: [`item:${it.nome}`] }, it.origem, para)[0].estado === 'disponivel') ? 'ativo' : 'inerte';
      const hab = conversao.converter({ poderes: v.habilidades }, de, para); log.push({ id, de, para, relogio: { ...relogio } }); return { ok: true, de, para, itens: v.itens.map((i) => ({ ...i })), habilidades: hab };
    },
    viver(id, diasLocais) { const v = V.get(id); const ref = diasLocais / mundos[v.mundo].taxa; passar(ref); v.idade = +(v.idade + diasLocais / 365).toFixed(4); },
    consumir(id, nome) { const it = V.get(id).itens.find((i) => i.nome === nome && i.estado === 'ativo'); if (!it) return { ok: false, motivo: `${nome} não está ativo aqui` }; it.estado = 'consumido'; return { ok: true }; },
    ver: (id) => structuredClone(V.get(id)), get registro() { return log.map((x) => ({ ...x })); },
  };
}
