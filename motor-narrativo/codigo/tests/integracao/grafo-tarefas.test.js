import { readFileSync } from 'node:fs';
// P00-A/P00-B · o inventário e o grafo de tarefas existem, são válidos e cobrem 100% das seções da especificação
import { describe, it, expect } from 'vitest';
import { execFileSync } from 'node:child_process';
const rodar = (f) => execFileSync('node', ['tools/desenvolvimento/' + f], { encoding: 'utf8' });
describe('grafo de tarefas', () => {
  it('inventário dos módulos gera totais', () => { const t = JSON.parse(rodar('inventario.mjs')); expect(t.modulos).toBeGreaterThan(60); expect(t.foraDaGeracao).toBeInstanceOf(Array); });
  it('grafo sem ciclos, sem dependência inexistente e sem tarefa sem requisito', () => { const r = JSON.parse(rodar('validar-grafo.mjs').split('\n')[0]); expect(r.erros).toBe(0); expect(r.avisos).toBe(0); });
  it('cobertura documental de 100% das seções', () => { const c = JSON.parse(rodar('validar-cobertura.mjs')); expect(c.coberturaDocumental).toBe(100); expect(c.secoesSemRequisito).toEqual([]); });
  it('a ferramenta recusa concluir tarefa sem evidência', () => { expect(() => execFileSync('node', ['tools/desenvolvimento/atualizar-tarefa.mjs', 'P17-D', 'concluida'], { stdio: 'pipe' })).toThrow(); });
  it('decomposição completa: subtarefas existem (inclusive das macrotarefas já concluídas) e têm os campos da seção 6', () => {
    const G = JSON.parse(readFileSync(new URL('../../docs/desenvolvimento/GRAFO_TAREFAS.json', import.meta.url), 'utf8')); const por = new Map(G.tarefas.map((t) => [t.id, t]));
    for (const t of G.tarefas) for (const s of t.subtarefas || []) expect(por.has(s), `${t.id} → ${s}`).toBe(true);
    const campos = ['descricao', 'prioridade', 'requisitos', 'dependencias', 'invariantes', 'criteriosAceitacao', 'testesObrigatorios', 'riscos', 'migracao', 'rollback', 'estimativaComplexidade'];
    for (const t of G.tarefas) for (const c of campos) expect(t[c] !== undefined, `${t.id}.${c}`).toBe(true);
    expect(G.tarefas.filter((t) => t.tipo === 'subtarefa' && t.estado === 'concluida').length).toBeGreaterThan(10);
  });
});
