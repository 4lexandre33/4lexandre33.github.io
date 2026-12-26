// Programa MN · MN-S03 (encerrar o programa)
import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
const D = (f) => new URL('../../docs/desenvolvimento/' + f, import.meta.url); const J = (f) => JSON.parse(readFileSync(D(f)));
describe('MN-S03', () => {
  it('MN-S03 Todo ID, dependência e evidência reconciliados, marcos parciais publicados separadamente e nenhuma aprovação simulada', () => {
    const G = J('GRAFO_TAREFAS.json'); const MN = G.tarefas.filter((t) => t.programa === 'MN'); const por = new Map(G.tarefas.map((t) => [t.id, t]));
    /* todo ID num estado final: concluída com evidência, dispensada pelo dono ou não homologada pelo dono com relatório */
    expect(MN).toHaveLength(149);
    for (const t of MN) {
      if (t.id === 'MN-S03') continue;
      expect(['concluida', 'dispensada', 'falhou'], t.id).toContain(t.estado);
      if (t.estado === 'concluida') expect(t.evidencias.length, t.id).toBeGreaterThan(0);
      if (t.estado === 'dispensada') expect(t.dispensa?.por, t.id).toMatch(/dono/);
      if (t.estado === 'falhou') { expect(t.naoHomologada?.por, t.id).toMatch(/dono/); expect(t.evidencias.length, t.id).toBeGreaterThan(0); }
      /* dependências: toda dependência existe e está resolvida (concluída, ou dispensada/não homologada já fora da lista) */
      for (const d of t.dependencias) { expect(por.has(d), `${t.id} ← ${d}`).toBe(true); expect(por.get(d).estado, `${t.id} ← ${d}`).toBe('concluida'); }
    }
    /* evidências: cada uma aponta para um teste que existe */
    for (const t of MN) for (const e of t.evidencias || []) { const arq = (typeof e === 'string' ? e : e.ref).split(' › ')[0]; expect(existsSync(new URL('../../' + arq, import.meta.url)), `${t.id}: ${arq}`).toBe(true); }
    /* marcos parciais publicados à parte: a escala medida/projetada e a matriz final são relatórios separados */
    expect(existsSync(D('ESCALA_PARCIAL.md'))).toBe(true); expect(existsSync(D('MATRIZ_FINAL.md'))).toBe(true); expect(readFileSync(D('ESCALA_PARCIAL.md'), 'utf8')).toMatch(/não homologado/);
    /* nenhuma aprovação simulada: a leitura cega não tem respostas e o resultado diz "sem leitores" */
    expect(readdirSync(D('leitura-cega/respostas')).filter((f) => f.endsWith('.json'))).toEqual([]); expect(J('leitura-cega/resultado.json').estado).toBe('sem leitores');
    /* os números finais batem com a matriz */
    const prog = J('ESTADO_IMPLEMENTACAO.json').porPrograma.MN; expect(prog.tarefas).toBe(149); expect(prog.concluidas + (prog.dispensadas || 0) + (prog.naoHomologadas || 0)).toBe(149);
  });
});
