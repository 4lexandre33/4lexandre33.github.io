/**
 * Motor narrativo — MN-M06: snapshots incrementais de uma projeção sobre o diário, compactação e reconstrução.
 * Uma projeção é uma redução pura dos eventos do ramo (estado inicial + aplicar(estado, evento)). `snapshot` grava o
 * estado projetado até a última posição, com a posição; `projetar` parte do snapshot mais recente e aplica só os
 * eventos novos (deltas); `compactar` apaga snapshots antigos (dado derivado), nunca eventos; `reconstruir` refaz do
 * zero, para conferir. Os três caminhos (integral, snapshot + deltas, restauração de backup) têm de dar o mesmo estado.
 */
const pad = (n) => String(n).padStart(12, '0');
export function criarProjecao(D, { obra, ramo = 'principal', nome, inicial, aplicar }) {
  const reduzir = (ini, evs) => evs.reduce((s, e) => aplicar(s, e), structuredClone(ini));
  return {
    async reconstruir() { const evs = await D.eventos(obra, ramo); return { estado: reduzir(inicial, evs), ate: evs.at(-1)?.pos ?? 0, aplicados: evs.length }; },
    async snapshot() { const p = await this.projetar(); await D.gravarProjecao(obra, ramo, nome, 'snap:' + pad(p.ate), { ate: p.ate, estado: p.estado }); return { ate: p.ate }; },
    async projetar() { const ks = (await D.listarProjecoes(obra, ramo, nome)).filter((k) => k.startsWith('snap:')); const s = ks.length ? (await D.lerProjecao(obra, ramo, nome, ks.at(-1))).valor : { ate: 0, estado: inicial };
      const deltas = await D.eventos(obra, ramo, { de: s.ate + 1 }); return { estado: reduzir(s.estado, deltas), ate: deltas.at(-1)?.pos ?? s.ate, aplicados: deltas.length, doSnapshot: s.ate }; },
    async compactar({ manter = 1 } = {}) { const ks = (await D.listarProjecoes(obra, ramo, nome)).filter((k) => k.startsWith('snap:')); const fora = ks.slice(0, Math.max(0, ks.length - manter)); for (const k of fora) await D.apagarProjecao(obra, ramo, nome, k); return { apagados: fora.length, restam: ks.length - fora.length }; },
  };
}
