// P00-A/P00-B · o inventário e o grafo de tarefas existem, são válidos e cobrem 100% das seções da especificação
import { describe, it, expect } from 'vitest';
import { execFileSync } from 'node:child_process';
const rodar = (f) => execFileSync('node', ['tools/desenvolvimento/' + f], { encoding: 'utf8' });
describe('grafo de tarefas', () => {
  it('inventário dos módulos gera totais', () => { const t = JSON.parse(rodar('inventario.mjs')); expect(t.modulos).toBeGreaterThan(60); expect(t.foraDaGeracao).toBeInstanceOf(Array); });
  it('grafo sem ciclos, sem dependência inexistente e sem tarefa sem requisito', () => { const r = JSON.parse(rodar('validar-grafo.mjs').split('\n')[0]); expect(r.erros).toBe(0); expect(r.avisos).toBe(0); });
  it('cobertura documental de 100% das seções', () => { const c = JSON.parse(rodar('validar-cobertura.mjs')); expect(c.coberturaDocumental).toBe(100); expect(c.secoesSemRequisito).toEqual([]); });
  it('a ferramenta recusa concluir tarefa sem evidência', () => { expect(() => execFileSync('node', ['tools/desenvolvimento/atualizar-tarefa.mjs', 'P17-D', 'concluida'], { stdio: 'pipe' })).toThrow(); });
});
