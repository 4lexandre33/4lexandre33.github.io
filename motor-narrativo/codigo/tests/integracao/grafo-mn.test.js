// Programa MN (2026-12-24) · MN-A00: grafo importado de fontes/Grafo-Claude-Motor.json, conferido com as tabelas do
// prompt e reconciliado com a v5.47 e com o grafo legado.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { conferir, tarefasMN, ADICOES, LEGADO } from '../../tools/desenvolvimento/definicao-mn.mjs';
const G = JSON.parse(readFileSync('docs/desenvolvimento/GRAFO_TAREFAS.json', 'utf8'));
const R = JSON.parse(readFileSync('docs/desenvolvimento/REQUISITOS.json', 'utf8')).requisitos;
const por = new Map(G.tarefas.map((t) => [t.id, t]));
const MN = G.tarefas.filter((t) => t.programa === 'MN');

describe('grafo MN', () => {
  it('o grafo MN corresponde às tabelas do prompt', () => {
    const c = conferir();
    expect(c.erros).toEqual([]);
    expect(c.tarefas).toBe(141); expect(c.dependencias).toBe(266); expect(c.ondas).toBe(31);
    expect(c.prioridades).toEqual({ P0: 66, P1: 68, P2: 7 });
    expect(execFileSync('node', ['tools/desenvolvimento/definicao-mn.mjs', '--verificar'], { encoding: 'utf8' })).toMatch(/"erros":\[\]/);
  });
  it('as 149 tarefas MN estão no grafo combinado, sem ciclo, e o legado continua concluído', () => {
    expect(MN.length).toBe(141 + ADICOES.length);
    expect(JSON.parse(execFileSync('node', ['tools/desenvolvimento/validar-grafo.mjs'], { encoding: 'utf8' }).split('\n')[0]).erros).toBe(0);
    const legado = G.tarefas.filter((t) => t.programa === 'V6'); expect(legado.length).toBe(417);
    expect(legado.every((t) => t.estado === 'concluida')).toBe(true);
    // cada dependência aponta para uma onda anterior
    for (const t of MN) for (const d of t.dependencias) expect(por.get(d).onda, `${t.id} ← ${d}`).toBeLessThan(t.onda);
  });
  it('todo vínculo legado existe e nenhuma tarefa MN herda a conclusão do legado', () => {
    for (const t of MN) { expect(t.refPrompt in LEGADO, t.id).toBe(true); for (const l of t.legado) expect(por.has(l), `${t.id} → ${l}`).toBe(true); }
    // tarefa MN concluída tem evidência própria: um teste cujo nome começa pelo ID dela (A00: a conferência do grafo)
    for (const t of MN.filter((x) => x.estado === 'concluida')) expect(t.evidencias.some((e) => (e.ref.split(' › ')[1] || '').startsWith(t.id) || t.id === 'MN-A00'), t.id).toBe(true);
  });
  it('tarefas acrescentadas têm justificativa e entram nas dependências das entregas', () => {
    for (const [id, , , , , , entraEm, justificativa] of ADICOES) {
      expect(justificativa.length, id).toBeGreaterThan(30);
      for (const alvo of entraEm) expect(por.get('MN-' + alvo).dependencias, `${alvo} ← ${id}`).toContain('MN-' + id);
    }
    expect(tarefasMN().find((t) => t.refPrompt === 'L07').notas).toMatch(/518 ms/);
  });
  it('requisitos MN: um por fase e os oito critérios rígidos', () => {
    expect(R.filter((r) => /^REQ-MN-[A-S]$/.test(r.id)).length).toBe(19);
    expect(R.filter((r) => r.id.startsWith('REQ-MN-CR-')).length).toBe(8);
    expect(R.find((r) => r.id === 'REQ-SEC-155').tarefas).toEqual(['MN-S03']);
  });
});
